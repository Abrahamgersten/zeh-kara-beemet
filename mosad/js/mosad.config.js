"use strict";
/* דף המכירה לבתי ספר ולתלמודי תורה (mosad/), אברהם 23.12: "תוסיף אפשרות להשמיע לתלמידים תוכן תורני ואיכותי בשיעורים
   או בזמן הארוחות או להכניס לבית - תכין לי דף מכירה ממיר בצורה מדהימה".
   כל מה שאברהם עשוי לבקש לשנות נמצא כאן: מחירים, דוגמאות, נוסחים ושאלות. הקוד ב-js/mosad.js. המפה: mosad/PROJECT_MAP.md.

   מחירים: pricing.approved = false עד מילה מפורשת שלו. כל עוד זה false, הדף מציג "מתחילים בחינם" בלי מספרים,
   ורק עם ?preview=1 בכתובת רואים את המחירים שהמלצתי (Docs/כללי שיווק לדף מכירה.md ברוני, סעיף 10). */
window.ZKB_MOSAD = {
  pricing: {
    approved: false,
    // what is shown while the prices wait for him (no numbers, and nothing that is not true today: the page is free)
    pending: {
      title: "מתחילים בחינם",
      text: "פותחים דף לבית הספר, בלי תשלום ובלי כרטיס אשראי. שולחים להורים, משמיעים בכיתה, ורואים כמה הקשיבו. את המחיר לשנה קובעים איתכם רק אחרי שראיתם שזה עובד, לפי מספר הכיתות."
    },
    trial: "החודש הראשון בחינם, לכל מסלול. אחרי חודש תראו בדף כמה הורים שלכם הקשיבו, ותחליטו.",
    plans: [
      { id: "class", name: "כיתה אחת", price: "390 ₪", unit: "לשנה", note: "דף משלה למורה, עם המספרים של ההורים בכיתה.", cta: "אני רוצה לנסות בכיתה שלי" },
      { id: "school", name: "כל בית הספר", price: "1,800 ₪", unit: "לשנה", per: "150 ₪ לחודש. משתלם כבר מ-5 כיתות.", note: "כל הכיתות והמורים, השמעה בכיתה ובארוחה, והמספרים של כל ההורים.", cta: "אני רוצה לנסות בכל בית הספר", main: true, flag: "הכי משתלם" },
      { id: "network", name: "רשת או כמה מוסדות", price: "לפי הגודל", unit: "", note: "דף לכל מוסד, ומבט אחד על כולם.", cta: "אני רוצה הצעה לרשת" }
    ],
    leaflet: "בית ספר שמקבל את עלון \"שבת אחים\": 990 ₪ לשנה, לכל בית הספר."
  },

  // the real recordings played on the page (the light copies, js/tier.js). seconds = the taste, 0 = the whole recording.
  lesson: { slug: "baal-shem-tov-water", title: "מים במדבר", section: "זה קרה באמת", image: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-mid-en/img/baal-shem-tov-water.jpeg.webp", audio: "assets/audio/baal-shem-tov-water-sfx5.mp3", seconds: 75 },
  // the meal: three tastes in a row, as the classroom mode plays them on the principal's page
  meal: [
    { title: "האם יש היום דרקונים?", section: "נפלאות הבריאה", image: "assets/images/offer/komodo-dragon.webp", audio: "assets/audio/komodo-dragon-sfx4.mp3", seconds: 30 },
    { title: "ברכת המזון", section: "יש לי מושג", image: "assets/images/offer/birkat-hamazon.webp", audio: "assets/audio/birkat-hamazon-sfx9.mp3", seconds: 30 },
    { title: "פרשת בראשית", section: "מה בפרשה", image: "assets/images/offer/parasha-bereishit.webp", audio: "assets/audio/parasha-bereishit-sfx5.mp3", seconds: 30 }
  ],
  // the message parents get (the real share text of "מים במדבר", s/index.json), shortened to its opening
  homeSlug: "baal-shem-tov-water",
  // pictures in the fan at the top
  fan: ["assets/images/offer/kol-nidrei-drunkard.webp", "assets/images/offer/komodo-dragon.webp", "assets/images/offer/parasha-bereishit.webp", "assets/images/offer/birkat-hamazon.webp"],
  // samples from js/offer.samples.js that are not offered to schools here
  sampleSkip: ["joke-27"],

  faq: [
    { q: "צריך מסך או מחשב בכיתה?", a: "לא. מספיק טלפון של המורה, ורמקול קטן אם הכיתה גדולה. בוחרים כמה זמן ומה לשמוע, והסיפורים מתנגנים אחד אחרי השני." },
    { q: "מה ההורים צריכים לעשות?", a: "כלום. הם מקבלים הודעה בוואטסאפ, לוחצים על הקישור, והסיפור מתנגן. בלי אפליקציה, בלי הרשמה ובלי תשלום." },
    { q: "מה המנהל רואה, ומה לא נשמר?", a: "המנהל רואה כמה הורים נכנסו, כמה לחצו נגן וכמה הקשיבו עד הסוף: היום, בשבוע האחרון, ולכל סיפור. לא נשמר שום פרט על ההורים. כל טלפון נספר פעם אחת, רק כמספר." },
    { q: "איזה תוכן יש שם?", a: "סיפורים אמיתיים על צדיקים וגדולי ישראל, פרשת השבוע בשפה פשוטה, שאלות בהלכה לילדים עם התשובה, נפלאות הבריאה, ידע כללי ובריאות. בכל שבוע נוספות הקלטות חדשות. אפשר להקשיב לכל סיפור לפני ששולחים או משמיעים." },
    { q: "אפשר דף נפרד לכל כיתה?", a: "כן. כתבו לנו את שמות הכיתות, ונפתח לכל מורה דף משלו, עם המספרים של ההורים בכיתה שלו." },
    { q: "ומה אחרי ההתנסות?", a: "שום דבר לא מתחדש לבד, ולא מבקשים כרטיס אשראי. אחרי שראיתם כמה הורים הקשיבו, נדבר ונחליט יחד." }
  ],

  phone: "055-918-6168",
  phoneWa: "972559186168"
};
