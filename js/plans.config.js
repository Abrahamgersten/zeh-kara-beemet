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
    anchor: "#plans", // Hebrew only: the English site keeps its phone window until en/offer.html can take payment
  },
  /* The week before a trial cohort (Avraham, 31.12: "בכל הסיפורים שיוצגו השבוע עד יום ראשון (חוץ מסיפורים באתר של
     המנויים) שבסוף הסיפור יכנס האודיו הבא... ושהחלון שקופץ יהיה זה שמזמין לקבוצת הווצאפ של השבועיים התנסות. ושבוע הבא
     שהאודיו שיצורף יחזור להיות כמו השבוע"). Until `until`, wherever the subscription invitation (sub-join) plays after
     a story (the story pages s/<slug>/ and the gift/status links, js/story.js + js/guest.js), `clip` plays instead and
     the window invites to the trial WhatsApp group. After `until` everything is as before, by itself. The recording
     says "ביום ראשון הקרוב", so it stops when that Sunday begins. A next cohort: a new recording (build_invites.py),
     new dates here. ?mode=trial on a story page shows it after the date, ?mode=sub shows the usual one before it. */
  trialInvite: {
    until: "2027-01-03T00:00:00+02:00",
    clip: "assets/audio/invites/trial-join-1.mp3",
    group: "https://chat.whatsapp.com/INbNom3KTQF61iCtllv0vg",
    title: "נהניתם מהסיפור? דמיינו שבכל יום מחכה לכם סיפור חדש!",
    text: "ביום ראשון, 3.1, מתחילים שבועיים של התנסות חינם בתוכנית המנויים של \"זה קרה באמת\": שבועיים מלאים בסיפורים, הפתעות ומתנות.",
    text2: "כדי להשתתף מצטרפים לקבוצת הוואטסאפ של ההתנסות.",
    button: "להצטרפות לקבוצת ההתנסות",
  },
  /* The limited public site for search, sipurim/ (tools/build_open_site.mjs + js/public.js; Avraham 31.12, and 2.1.2027:
     "שהאתר יראה ממש כמו האתר הרגיל רק עם ... מה לא זמין וסימון שזה זמין למנויים"). The site itself, without login: two
     episodes of every section are open, every other one carries the chip. {price} and {first} are filled in from above. */
  publicSite: {
    chip: "פתוח למנויים",
    title: "הפרק הזה פתוח למנויים",
    text: "במנוי פתוחים לכם כל הפרקים באתר, מכל המדורים: {price} ₪ לחודש לכל המשפחה, והשבועיים הראשונים ב-{first} ₪.",
    button: "לפרטים על המנוי",
    offer: "offer.html?c=seo#plans",
    ribbonTitle: "כאן מאזינים בחינם לשני פרקים מכל מדור",
    ribbonText: "כל שאר הפרקים פתוחים למנויים: {price} ₪ לחודש לכל המשפחה, והשבועיים הראשונים ב-{first} ₪.",
    login: "כבר מנויים? כניסה",
    all: "לכל המדורים",
  },
  // The two buttons only Avraham and the admins see on every recording (js/staff.js, 2026-12-16): the message for the
  // subscribers' WhatsApp group. {title}, {description} and {link} are filled in; {link} is the site;
  // {row} (Avraham 2.1.2027) is the link that opens this episode with three in a row chosen (js/app.js rowLinkCard).
  subscribersGroup: {
    text: "*{title}*\n\n{description}\n\nההקלטה מחכה לכם כאן למטה 🎧\n\nרוצים עוד? שלושה סיפורים ברצף מהמדור הזה, בלחיצה אחת:\n{row}\n\nוכל שאר התכנים שלכם מחכים באתר:\n{link}",
    messageButton: "לקבוצת המנויים",
    audioButton: "שליחת ההקלטה",
  },
};
