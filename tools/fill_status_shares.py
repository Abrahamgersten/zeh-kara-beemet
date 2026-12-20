"""Every recording can be shared to a WhatsApp status (Avraham, 2026-12-09: "the share button always offers the story
that is playing both as a message and to status"). tools/status_shares.json holds a hand-written entry for part of the
recordings; this script adds an entry for every other one (Hebrew and English), made from the episode's own title
and description on the site, so the words are his. Jokes are left out: a joke is shared as its video.

An entry made here carries "auto": true. A hand-written entry is never touched; to improve an automatic one, edit it
in status_shares.json and remove "auto".

Usage (from the site folder), after adding an episode:
    python tools/fill_status_shares.py            add what is missing, print the slugs
    python tools/build_status_images.py <slugs>   the pictures
    node tools/build_story_pages.mjs              the pages and s/index.json
"""
import json
import re
import subprocess
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parents[1]
CONF_PATH = SITE / "tools" / "status_shares.json"
HOOK_MAX = 135  # letters of the description printed on the picture (a longer hook does not fit the safe area)

CATALOG_JS = """
const fs = require("fs"), vm = require("vm");
const src = fs.readFileSync(process.argv[1], "utf8");
const a = src.indexOf("const CATEGORIES = ["), b = src.indexOf("\\n];", a);
const cats = vm.runInNewContext("(" + src.slice(a + "const CATEGORIES = ".length, b + 2) + ")", {});
const out = [];
for (const c of cats) for (const e of c.episodes || []) {
  // no picture yet (17.12: an episode can go up before its picture): no status entry, it is shared as a message only;
  // the entry is added on the first run after the picture is in
  if (!e.audio || e.sample || !(e.images || e.image)) continue;
  const n = e.audio.split("/").pop();
  const slug = n.includes("-sfx") ? n.slice(0, n.lastIndexOf("-sfx")) : n.replace(/[.][^.]+$/, "");
  out.push({ slug, cat: c.id, niche: e.niche || "", title: e.title, description: e.description || "", eyebrow: e.eyebrow || "" });
}
process.stdout.write(JSON.stringify(out));
"""

WORDS = {
    "he": dict(app="js/app.js", listen="🎧 להאזנה, גם עם הילדים:", family="להאזנה עם כל המשפחה",
               lead={"tzadikim": "סיפור אמיתי ומפתיע ✨", "serials": "סיפור בהמשכים לילדים ✨", "what-to-do": "הקלטה לילדים על ברכות ✨", "what-to-do/shabbat": "הקלטה לילדים על הלכות שבת ✨",
                     "parasha-what": "מה בפרשת השבוע? ✨"}, other="הקלטה מרתקת לילדים ✨"),
    "en": dict(app="en/js/app.js", listen="🎧 Listen with the kids:", family="Listen together as a family",
               lead={"tzadikim": "A true and surprising story ✨", "serials": "A story in chapters for kids ✨", "what-to-do": "A listen for kids about brachot ✨", "what-to-do/shabbat": "A listen for kids about the halachos of Shabbos ✨",
                     "parasha-what": "What's in this week's parsha? ✨"}, other="A fascinating listen for kids ✨"),
}


def catalog(lang):
    raw = subprocess.run(["node", "-e", CATALOG_JS, str(SITE / WORDS[lang]["app"])], capture_output=True, text=True, encoding="utf-8", check=True).stdout
    return json.loads(raw)


def sentences(text):
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+", text.strip()) if s.strip()]


def hook_of(description):
    """Whole sentences from the start of the description, as many as fit; the second line is the last of them."""
    picked = []
    for s in sentences(description):
        if len(" ".join(picked + [s])) > HOOK_MAX:
            break
        picked.append(s)
    if not picked:  # the first sentence alone is too long: up to its last comma that fits
        first = sentences(description)[0] if description.strip() else ""
        cut = first[:HOOK_MAX]
        at = max(cut.rfind(","), cut.rfind(":"), cut.rfind(" - "))
        picked = [(cut[:at] if at > 40 else cut[:cut.rfind(" ")]).rstrip(" ,:-") + "…"] if first else []
    if len(picked) > 1:
        return " ".join(picked[:-1]) + "\n" + picked[-1]
    return picked[0] if picked else ""


def entry(lang, ep):
    W = WORDS[lang]
    serial = ep["eyebrow"].split("·")[0].strip() if ep["cat"] == "serials" else ""
    name = f"{serial}, {ep['title']}" if serial else ep["title"]
    body = ep["description"].strip()
    out = {"hook": hook_of(body) or ep["title"], "caption": f"{W['lead'].get(ep['cat'] + '/' + ep.get('niche', ''), W['lead'].get(ep['cat'], W['other']))}\n{name}\n{body}\n{W['listen']}\n{{url}}",
           "popup": True, "auto": True}
    if serial:
        out["pill"] = serial
    elif ep["cat"] != "tzadikim":
        out["pill"] = W["family"]
    return out


def main():
    conf = json.loads(CONF_PATH.read_text(encoding="utf-8"))
    added = []
    for lang in WORDS:
        for ep in catalog(lang):
            if ep["cat"] == "jokes" or lang in conf.get(ep["slug"], {}):
                continue
            conf.setdefault(ep["slug"], {})[lang] = entry(lang, ep)
            added.append(ep["slug"])
    if added:
        CONF_PATH.write_bytes((json.dumps(conf, ensure_ascii=False, indent=2) + "\n").encode("utf-8"))  # LF, as the file is kept
    slugs = sorted(set(added))
    print(" ".join(slugs) if slugs else "nothing to add")


if __name__ == "__main__":
    sys.exit(main())
