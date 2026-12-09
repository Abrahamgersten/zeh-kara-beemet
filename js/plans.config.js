"use strict";
/* The two subscription plans (Avraham, 2026-12-09). Prices and what each plan opens are written here only:
   offer.html (the sales page), js/plan.js (the site of a "new episode every day" subscriber) and admin.html read them. */
window.ZKB_PLANS = {
  firstMonth: 1, // ₪, both plans
  daily: { price: 22, days: 14 }, // a new episode every day in the subscribers' WhatsApp group + the last two weeks on the site
  full: { price: 26 }, // everything
  offerUrl: "offer.html",
};
