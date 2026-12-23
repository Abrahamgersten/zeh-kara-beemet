/* Card payment through Sumit (Roni, 2026-12-22). Server: supabase/functions/sumit-pay; map: רוני המתכנת/Tools/sumit/README.md.
   Used by offer.html (subscription), chalom/buy/ (ידעני והחלום הגדול) and paid.html (the page Sumit returns to).

   PAY_LIVE: which sales pages send the buyer to the card payment page. false = the old flow (order -> WhatsApp -> "שילם N").
   The server charges the real account only for products listed in its SUMIT_LIVE secret (Tools/sumit/deploy.py --live).
   ?paytest=<key> on a page = a test payment on Sumit's test terminal (test cards, no money), for Roni and Avraham only. */

export const PAY_FN = "https://nuadpewhrhpdgznbbqbs.supabase.co/functions/v1/sumit-pay";
export const PAY_LIVE = { plan: true, dream: true }; // plan on 22.12 (Avraham: "כן" to card signup); dream on 23.12 ("תחבר גם את ידעני והחלום הגדול לסליקה")

// Texts that change on the subscription page once paying is by card (the old texts promise a WhatsApp message).
export const PLAN_CARD_TEXT = {
  sub: "משאירים שם, טלפון ומייל, ומשלמים בכרטיס אשראי בדף תשלום מאובטח.",
  cta: "להמשך לתשלום של 1 ₪", // 23.12: the trial price on the button too ("תדגיש יותר ששבועיים ראשונים זה בשקל")
  // {price} = ZKB_PLANS.full.price (offer.html fills it in)
  calm: "השבועיים הראשונים עולים 1 ₪. אחריהם המנוי מתחדש מעצמו בכל חודש ב-{price} ₪, עד שמבטלים. אפשר לבטל בכל עת באתר.",
  steps: [
    "אתם ממלאים שם, טלפון ומייל.",
    "משלמים 1 ₪ בכרטיס אשראי, בדף תשלום מאובטח. הקבלה נשלחת למייל.",
    "האתר נפתח לכם מיד, עם המייל שמסרתם.",
  ],
};

// Texts on the dream sales page when paying is by card.
// Sumit's payment page asks only for the card, so the form asks for the email the receipt goes to (23.12).
export const DREAM_CARD_TEXT = {
  cta: "להמשך לתשלום",
  note: "התשלום בכרטיס אשראי, בדף תשלום מאובטח. מיד אחריו נפתחים לכם כל 15 הפרקים.",
  lead: "השאירו שם, טלפון ומייל, ומשם עוברים לתשלום.",
  fine: "בטלפון הזה נכנסים לסדרה, ולמייל נשלחת הקבלה.",
  emailError: "נראה שחסר משהו בכתובת המייל. בדקו ונסו שוב, כי לשם נשלחת הקבלה.",
  // "איך זה עובד" on the page: [title, line]
  steps: [
    ["בוחרים מסלול ומשאירים פרטים", "שם, טלפון ומייל. זה לוקח חצי דקה."],
    ["משלמים בכרטיס אשראי", "בדף תשלום מאובטח, והקבלה נשלחת למייל."],
    ["כל הפרקים נפתחים מיד", "נכנסים עם הטלפון שמסרתם, ומתחילים להאזין."],
  ],
  // the answer to this question in ../chalom/js/offer.config.js (faq), when paying is by card
  faq: {
    q: "איך מקבלים את הפרקים אחרי ההזמנה?",
    a: "בוחרים מסלול, משאירים שם, טלפון ומייל, ומשלמים בכרטיס אשראי בדף תשלום מאובטח. מיד אחרי התשלום כל 15 הפרקים נפתחים, ונכנסים אליהם עם מספר הטלפון. הקבלה נשלחת למייל.",
  },
};

export function testKey() {
  try {
    const k = new URLSearchParams(location.search).get("paytest");
    if (k) sessionStorage.setItem("zkb_paytest", k);
    return k || sessionStorage.getItem("zkb_paytest") || "";
  } catch {
    return "";
  }
}

export function payOn(product) {
  return !!PAY_LIVE[product] || !!testKey();
}

async function call(body) {
  const r = await fetch(PAY_FN, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return r.json();
}

// Creates the order and returns {ok, url} (url = Sumit's payment page) or {ok:false, reason}.
export function startPayment(product, fields) {
  const key = testKey();
  return call({ action: "start", product, ...fields, ...(key ? { test_key: key } : {}) });
}

export function confirmPayment(product, order, payment) {
  return call({ action: "confirm", product, order, payment });
}

// The signed-in subscriber's own subscription (cancel.html, 22.12). token = the site session's access_token.
export function subscriptionStatus(token) {
  return call({ action: "status", token });
}

export function cancelSubscription(token, reason) {
  return call({ action: "cancel", token, reason: reason || "" });
}

// Avraham 23.12: "במקום חודש לועזי תכתוב תאריך עברי ובסוגריים תאריך לועזי" -> כ"ז בטבת (6 בינואר).
// Same rule as the subscriber emails (רוני המתכנת/Tools/daily_plan/welcome_mail.py, date_he).
export function hebDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return "";
  const parts = new Intl.DateTimeFormat("he-IL-u-ca-hebrew", { day: "numeric", month: "long" }).formatToParts(d);
  const n = Number((parts.find((p) => p.type === "day") || {}).value);
  const month = (parts.find((p) => p.type === "month") || {}).value || "";
  const ones = " אבגדהוזחט", tens = " יכל";
  let t = n === 15 ? "טו" : n === 16 ? "טז" : (tens[Math.floor(n / 10)] + ones[n % 10]).replace(/ /g, "");
  t = t.length === 1 ? t + "'" : t.slice(0, -1) + '"' + t.slice(-1);
  return `${t} ב${month} (${d.toLocaleDateString("he-IL", { day: "numeric", month: "long" })})`;
}
