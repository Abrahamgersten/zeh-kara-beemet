/* Fast, smooth loading of the recordings (Avraham, 2026-12-08: "it takes time to load and it loads in pieces,
   especially when reception is weak ... lower the quality a little for everyone, and the light one for whoever
   gets stuck"). The recordings themselves (MP3 192 kbps) are not touched. Next to them, in repos of their own, sit
   two lighter copies of each, made by רוני המתכנת/Tools/light_audio/sync.py:
     mid    MP3 112 kbps  what everyone hears                         (a little over half the weight)
     light  Opus 48 kbps  weak reception, or playback that got stuck  (about a quarter), on phones that play Opus
   A player asks pick(src) for the address to play. A copy that is not there (a recording newer than the last sync)
   is reported with failed(url) and the player goes one step up, in the end to the recording itself.
   watch(audio, reload): playback that waits for the network twice in two minutes, or for 5 seconds on end, moves
   this visit to the light copy, and reload() goes on from the same second.
   Only on the live site. For a check anywhere: ?tier=mid | light | full in the address. */
window.ZkbTier = (() => {
  const BASE = "https://abrahamgersten.github.io/";
  const MID = { he: "zeh-kara-beemet-audio-mid/", en: "zeh-kara-beemet-audio-mid-en/", links: "zeh-kara-beemet-audio-mid-links/" };
  const LIGHT = "zeh-kara-beemet-audio-light/";
  const asked = new URLSearchParams(location.search).get("tier");
  let opus = false;
  try {
    opus = !!document.createElement("audio").canPlayType('audio/ogg; codecs="opus"');
  } catch (e) {
    // no audio element: nothing to choose
  }
  const net = navigator.connection;
  const slow = !!net && (net.saveData === true || /^(slow-2g|2g|3g)$/.test(net.effectiveType || ""));
  let kept = null;
  try {
    kept = sessionStorage.getItem("zkbTier");
  } catch (e) {
    // private mode
  }
  let level = /^(mid|light|full)$/.test(asked || "")
    ? asked
    : !location.hostname.endsWith("github.io")
      ? "full"
      : slow || kept === "light"
        ? "light"
        : "mid";
  if (level === "light" && !opus) level = "mid";
  const bad = new Set(); // copies that did not load in this visit

  /* Which copies are really there: the manifest.json that sync.py keeps next to them ({"<name>.mp3": hash}).
     Avraham, 19.12: "I press play, it takes too long to load, plays three seconds and stops". A recording newer than
     the last sync had no copy, so the player first asked for a copy that was not there, and when reception dipped it
     moved to a light copy that was not there either, and stopped again. Now a copy that is not in the list is never
     asked for. Until a list has arrived (or if it cannot be read), everything works as before. */
  const have = {}; // "mid:he" -> the manifest
  function list(kind, key) {
    const id = kind + ":" + key;
    if (id in have) return have[id];
    have[id] = undefined; // on its way
    const url = kind === "mid" ? BASE + MID[key] + "manifest.json" : BASE + LIGHT + key + "/manifest.json";
    fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (j && typeof j === "object") have[id] = j;
      })
      .catch(() => {});
    return undefined;
  }
  function ready(kind, key, name) {
    const l = list(kind, key);
    return l ? Object.prototype.hasOwnProperty.call(l, name + ".mp3") : true;
  }
  // a light copy only when its list has arrived and names it: moving to one that is not there stopped the sound for
  // 13 seconds on a slow line (19.12)
  function sure(kind, key, name) {
    const l = list(kind, key);
    return !!l && Object.prototype.hasOwnProperty.call(l, name + ".mp3");
  }
  if (level !== "full") {
    (/\/en\//.test(location.pathname) ? ["en"] : ["he", "links"]).forEach((k) => {
      list("mid", k);
      if (opus) list("light", k);
    });
  }

  function parse(src) {
    const s = String(src || "");
    let m = /zeh-kara-beemet-audio\/links\/([^/?#]+)\.mp3(\?[^#]*)?$/.exec(s);
    if (m) return { key: "links", name: m[1], q: m[2] || "" };
    m = /zeh-kara-beemet-audio-en\/([^/?#]+)\.mp3(\?[^#]*)?$/.exec(s); // an English recording in its own repo (English story and map pages, 20.12)
    if (m) return { key: "en", name: m[1], q: m[2] || "" };
    m = /zeh-kara-beemet-audio-mid(-en|-links)?\/([^/?#]+)\.mp3(\?[^#]*)?$/.exec(s); // a mid copy that is playing
    if (m) return { key: m[1] === "-en" ? "en" : m[1] === "-links" ? "links" : "he", name: m[2], q: m[3] || "" };
    m = /(?:^|\/)assets\/audio\/(en\/)?([^/?#]+)\.mp3(\?[^#]*)?$/.exec(s);
    return m ? { key: m[1] ? "en" : "he", name: m[2], q: m[3] || "" } : null;
  }
  function pick(src) {
    const p = parse(src);
    if (!p || level === "full") return null;
    const light = BASE + LIGHT + p.key + "/" + p.name + ".ogg" + p.q;
    const mid = BASE + MID[p.key] + p.name + ".mp3" + p.q;
    // at the start the light copy is chosen even before its list has arrived: a story page sets its recording the
    // moment it opens, and on 19.12 that gave the heavier copy to whoever was on weak reception. A copy that is not
    // there fails within one round trip and the player steps up. Only the move in the middle of playing waits for the
    // list (watch, sure()), since that is where a missing copy stopped the sound (20.12).
    if (level === "light" && !bad.has(light) && ready("light", p.key, p.name)) return light;
    return bad.has(mid) || !ready("mid", p.key, p.name) ? null : mid;
  }
  function failed(url) {
    const u = String(url || "").replace(/([?&])row=1$/, "").replace(/[?&]$/, "");
    if (u.indexOf(BASE + LIGHT) !== 0 && u.indexOf(BASE + "zeh-kara-beemet-audio-mid") !== 0) return false;
    if (bad.has(u)) return false;
    bad.add(u);
    return true;
  }
  function watch(audio, reload) {
    let timer = null;
    let waits = [];
    const clear = () => {
      if (timer) clearTimeout(timer);
      timer = null;
    };
    const down = () => {
      clear();
      if (level !== "mid" || !opus) return;
      // no light copy of what is playing: moving would only stop the sound and come back to the same file (19.12)
      const p = parse(audio.currentSrc);
      if (!p || !sure("light", p.key, p.name)) return;
      level = "light";
      try {
        sessionStorage.setItem("zkbTier", "light");
      } catch (e) {
        // private mode
      }
      reload();
    };
    audio.addEventListener("waiting", () => {
      if (level !== "mid" || !opus) return;
      if (!timer) timer = setTimeout(down, 5000);
      if (audio.seeking || !(audio.currentTime > 1)) return; // the start and a jump along the bar are not a stall
      const now = Date.now();
      waits = waits.filter((t) => now - t < 120000);
      waits.push(now);
      if (waits.length >= 2) down();
    });
    // a press on play that brings no sound for 5 seconds is the same weak reception
    audio.addEventListener("play", () => {
      if (level === "mid" && opus && audio.readyState < 3 && !timer) timer = setTimeout(down, 5000);
    });
    ["playing", "pause", "ended", "emptied"].forEach((e) => audio.addEventListener(e, clear));
  }
  return { pick, failed, watch, level: () => level };
})();
