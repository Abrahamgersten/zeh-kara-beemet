"use strict";
/* The two subscription plans (Avraham, 2026-12-09). Prices and what each plan opens are written here only:
   offer.html (the sales page), js/plan.js (the site of a "new episode every day" subscriber) and admin.html read them. */
// 2026-12-16, Avraham: "במנוי החודשי אני רוצה להעלות מחירים ל-26 ול-29" (were 22 and 26).
window.ZKB_PLANS = {
  firstMonth: 1, // ₪, both plans
  daily: { price: 26, days: 14 }, // a new episode every day in the subscribers' WhatsApp group + the last two weeks on the site
  full: { price: 29 }, // everything
  offerUrl: "offer.html",
};
