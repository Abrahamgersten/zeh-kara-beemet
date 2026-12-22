"use strict";
/* The two subscription plans (Avraham, 2026-12-09). Prices and what each plan opens are written here only:
   offer.html (the sales page), js/plan.js (the site of a "new episode every day" subscriber) and admin.html read them. */
// 2026-12-16, Avraham: "במנוי החודשי אני רוצה להעלות מחירים ל-26 ול-29" (were 22 and 26).
// 2026-12-22, Avraham: one plan only, "אני רוצה שתעלה את המחירים ל-34 שקל למנוי חודשי". The sales page sells only "full";
// "daily" is no longer sold (nobody paid for it); it stays here for js/plan.js and admin.html, in case one is ever opened by hand.
window.ZKB_PLANS = {
  firstMonth: 1, // ₪, the first two weeks
  daily: { price: 26, days: 14, sold: false }, // a new episode every day in the subscribers' WhatsApp group + the last two weeks on the site
  full: { price: 34 }, // everything: the daily episode and joke in the subscribers' group + the whole site
  // the price next to "a falafel portion and a can" on the sales page (Avraham 22.12: "תציין וגם תציג את זה מבחינה ויזואלית")
  offerUrl: "offer.html",
  // The windows on the gift and status links that used to ask for a phone "for when the subscription opens" (js/guest.js,
  // js/gift.js). Avraham 22.12: "את כל החלונות הקופצים שמזמינים להשאיר פרטים צריך להפוך לממש יכולת להזמין".
  // The button opens the sales page at the plan card; {first} and {price} are filled in from above.
  join: {
    endText: "מהיום אפשר להצטרף למנוי: כל ההקלטות באתר פתוחות לכם, ובכל יום מראשון עד שישי מחכים לכם פרק חדש ובדיחה חדשה בקבוצת המנויים בוואטסאפ.",
    moreText: "כדי להאזין לפרק הזה ולכל הפרקים באתר, אפשר להצטרף למנוי. כל ההקלטות פתוחות לכם, מתי שרוצים וכמה שרוצים.",
    price: "השבועיים הראשונים עולים {first} ₪. אחריהם {price} ₪ לחודש לכל המשפחה, ואפשר לבטל בכל עת באתר.",
    button: "להצטרפות, שבועיים בשקל",
    anchor: "#plans",
    en: { endText: "You can now join the subscription: every recording on the site is open to you.", moreText: "To hear this episode and every episode on the site, you can join the subscription.", button: "Join the subscription" },
  },
  // The two buttons only Avraham and the admins see on every recording (js/staff.js, 2026-12-16): the message for the
  // subscribers' WhatsApp group. {title}, {description} and {link} are filled in; {link} opens the episode inside the site.
  subscribersGroup: {
    text: "*{title}*\n\n{description}\n\nההקלטה מחכה לכם כאן למטה 🎧\nוכל שאר התכנים שלכם מחכים באתר:\n{link}",
    messageButton: "לקבוצת המנויים",
    audioButton: "שליחת ההקלטה",
  },
};
