/* Card payment through Sumit (Roni, 2026-12-22). Server: supabase/functions/sumit-pay; map: רוני המתכנת/Tools/sumit/README.md.
   Used by offer.html (subscription), chalom/buy/ (ידעני והחלום הגדול) and paid.html (the page Sumit returns to).

   PAY_LIVE: which sales pages send the buyer to the card payment page. false = the old flow (order -> WhatsApp -> "שילם N").
   The server charges the real account only for products listed in its SUMIT_LIVE secret (Tools/sumit/deploy.py --live).
   ?paytest=<key> on a page = a test payment on Sumit's test terminal (test cards, no money), for Roni and Avraham only. */

export const PAY_FN = "https://nuadpewhrhpdgznbbqbs.supabase.co/functions/v1/sumit-pay";
export const PAY_LIVE = { plan: true, dream: false }; // plan on 22.12 (Avraham: "כן" to card signup); dream still manual

// Texts that change on the subscription page once paying is by card (the old texts promise a WhatsApp message).
export const PLAN_CARD_TEXT = {
  sub: "משאירים טלפון ומייל, ומשלמים בכרטיס אשראי בדף תשלום מאובטח.",
  cta: "להמשך לתשלום",
  // {price} = ZKB_PLANS.full.price (offer.html fills it in)
  calm: "השבועיים הראשונים עולים 1 ₪. אחריהם המנוי מתחדש מעצמו בכל חודש ב-{price} ₪, עד שמבטלים. אפשר לבטל בכל עת באתר.",
  steps: [
    "אתם ממלאים טלפון ומייל.",
    "משלמים 1 ₪ בכרטיס אשראי, בדף תשלום מאובטח. הקבלה נשלחת למייל.",
    "האתר נפתח לכם מיד, עם המייל שמסרתם.",
  ],
};

// Texts on the dream sales page when paying is by card.
export const DREAM_CARD_TEXT = {
  cta: "להמשך לתשלום",
  note: "התשלום בכרטיס אשראי, בדף תשלום מאובטח. מיד אחריו נפתחים לכם כל 15 הפרקים.",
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
