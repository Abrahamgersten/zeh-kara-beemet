"use strict";
/* דף המכירה לבתי ספר ולתלמודי תורה (mosad/), אברהם 23.12: "תוסיף אפשרות להשמיע לתלמידים תוכן תורני ואיכותי בשיעורים
   או בזמן הארוחות או להכניס לבית - תכין לי דף מכירה ממיר בצורה מדהימה".
   כל מה שאברהם עשוי לבקש לשנות נמצא כאן: מחירים, דוגמאות, נוסחים ושאלות. הקוד ב-js/mosad.js. המפה: mosad/PROJECT_MAP.md.

   מחירים: pricing.approved = false עד מילה מפורשת שלו. כל עוד זה false, הדף מציג "מתחילים בחינם" בלי מספרים,
   ורק עם ?preview=1 בכתובת רואים את המחירים שהמלצתי (Docs/כללי שיווק לדף מכירה.md ברוני, סעיף 10). */
window.ZKB_MOSAD = {
  pricing: {
    approved: false,
    // what is shown while the prices wait for him (no numbers). The trial: two weeks, then the page closes until the
    // payment is arranged with us on WhatsApp (Avraham 23.12; migration 0048, Tools/school_stories/poll.py in Roni).
    pending: {
      title: "שבועיים בחינם",
      text: "פותחים דף לבית הספר, בלי תשלום ובלי כרטיס אשראי. במשך שבועיים שולחים להורים, משמיעים בכיתה, ורואים כמה הקשיבו. רוצים להמשיך? כותבים לנו בוואטסאפ, ומסדרים את התשלום לפי מספר הכיתות."
    },
    trial: "שבועיים בחינם, לכל מסלול. בסוף השבועיים תראו בדף כמה הורים שלכם הקשיבו, ותחליטו. את התשלום מסדרים איתנו בוואטסאפ.",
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
  // the message parents get in the 19:30 scene is written in index.html (the real share text of "המלאך של מנדלה שואב המים",
  // s/index.json, shortened to its opening). A different story from the lesson's, on purpose (Avraham 23.12: the stories that go
  // home are not the ones heard in class, unless the school wants to carry the learning home).
  // pictures in the fan at the top
  fan: ["assets/images/offer/kol-nidrei-drunkard.webp", "assets/images/offer/komodo-dragon.webp", "assets/images/offer/parasha-bereishit.webp", "assets/images/offer/birkat-hamazon.webp"],
  // samples from js/offer.samples.js that are not offered to schools here
  sampleSkip: ["joke-27"],

  faq: [
    { q: "צריך מסך או מחשב בכיתה?", a: "לא. מספיק טלפון של המורה, ורמקול קטן אם הכיתה גדולה. בוחרים כמה זמן ומה לשמוע, והסיפורים מתנגנים אחד אחרי השני." },
    { q: "מה ההורים צריכים לעשות?", a: "כלום. הם מקבלים הודעה בוואטסאפ, לוחצים על הקישור, והסיפור מתנגן. בלי אפליקציה, בלי הרשמה ובלי תשלום." },
    { q: "מה המנהל רואה, ומה לא נשמר?", a: "המנהל רואה כמה הורים נכנסו, כמה לחצו נגן וכמה הקשיבו עד הסוף: היום, בשבוע האחרון, ולכל סיפור. לא נשמר שום פרט על ההורים. כל טלפון נספר פעם אחת, רק כמספר." },
    { q: "איזה תוכן יש שם?", a: "סיפורים אמיתיים על צדיקים וגדולי ישראל, פרשת השבוע בשפה פשוטה, שאלות בהלכה לילדים עם התשובה, נפלאות הבריאה, ידע כללי ובריאות. כל סיפור נערך על ידי מחנך מנוסה, ומלמד את הילדים ערך לחיים שלהם. בכל שבוע נוספות הקלטות חדשות, ואפשר להקשיב לכל סיפור לפני ששולחים או משמיעים." },
    { q: "ההורים מקבלים את הסיפורים ששמעו בכיתה?", a: "לא בהכרח. לבית שולחים בדרך כלל סיפור אחר, חדש לילדים. ואם רוצים שהלימוד מהכיתה ימשיך גם בבית, שולחים להורים את הסיפור ששמעו היום, והילדים חווים אותו שוב יחד איתם." },
    { q: "אפשר דף נפרד לכל כיתה?", a: "כן. כתבו לנו את שמות הכיתות, ונפתח לכל מורה דף משלו, עם המספרים של ההורים בכיתה שלו." },
    { q: "מה קורה אחרי השבועיים?", a: "הדף פתוח לכם שבועיים בחינם. בסופם הוא נעצר, ושום דבר לא מתחדש לבד ולא מחויב. רוצים להמשיך? כותבים לנו בוואטסאפ ומסדרים את התשלום, והדף נפתח שוב עם כל המספרים. הסיפורים ששלחתם להורים ממשיכים לעבוד גם בינתיים." }
  ],

  phone: "055-918-6168",
  phoneWa: "972559186168"
};
