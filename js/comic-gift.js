// Which comic page a child gets as a gift on the question pages (q/, sheela/).
// Avraham, 31.12: "ושהאתר שמציג שאלה יתחיל מחוברות הקומיקס הבאות": every family starts with the new pages (26-34, not yet
// in any booklet), then booklets two to five (6-25), and only at the end booklet one (1-5), which the points and the bots
// give first. 33 is left out: it shows a woman. The count is kept on the device; kid_answer_submit() still returns its own
// number (1-25), used only when the browser keeps no storage.
// The pictures: wa-media/promo/comics/comic-NN.jpg (רוני המתכנת/Tools/daily_plan/kid_comics.py).
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
export const ORDER = [...range(26, 34).filter((n) => n !== 33), ...range(6, 25), ...range(1, 5)];
const KEY = "zk_kid_gifts";

// the same child on the same question (a fix, a second press) keeps the same page
export function giftFor(slug, name, serverComic) {
  const who = `${slug}|${String(name).trim().replace(/\s+/g, " ").toLowerCase()}`;
  try {
    const s = JSON.parse(localStorage.getItem(KEY)) || { next: 0, seen: {} };
    if (!s.seen[who]) {
      s.seen[who] = ORDER[s.next % ORDER.length];
      s.next += 1;
      localStorage.setItem(KEY, JSON.stringify(s));
    }
    return s.seen[who];
  } catch {
    return ORDER[((Number(serverComic) || 1) - 1) % ORDER.length];
  }
}
