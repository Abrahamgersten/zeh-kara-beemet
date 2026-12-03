"use strict";

/* ---------------------------------------------------------------
   Content data
   ---------------------------------------------------------------
   כל קטגוריה מכילה episodes. הפרקים כאן הם תוכן לדוגמה בלבד
   (sample: true) - להמחשת המבנה. כדי להוסיף תוכן אמיתי: מחליפים
   title / description / image / audio באובייקט המתאים, ומורידים
   את sample: true.

   image: נתיב לתמונת שער, או null להצגת placeholder עם אייקון הקטגוריה.
   audio: נתיב לקובץ mp3, או null להצגת תווית "בקרוב".
   pdf: (אופציונלי) נתיב לקובץ PDF להורדה/הדפסה, או null אם עוד אין.
   pointsItemKey: (אופציונלי) מקשר את הפרק לפריט "דיווח" במערכת הנקודות
     (js/points.js) - כשקיים, מוצגת תחת הפרק תיבת דיווח-קריאה לכל ילד.
     חייב להיות זהה בדיוק לערך המקביל ב-en/js/app.js לאותו פרק.
--------------------------------------------------------------- */
const CATEGORIES = [
  {
    id: "tzadikim",
    name: "זה קרה באמת",
    icon: "🕯️",
    color: "#f0812c",
    type: "audio",
    tagline: "סיפורים מהחיים, מפי מספרים, על גדולי ישראל וצדיקי הדורות - אמונה, מידות טובות ואהבת ישראל.",
    episodes: [
      {
        title: "השיכור של כל נדרי",
        description: "סיפור אמיתי על האדמו\"ר הזקן, רבי שניאור זלמן מלאדי, ועל רבי שמואל - יהודי שעשה דבר יוצא דופן בערב יום כיפור כדי להציל משפחה יהודית מבית הסוהר, ולמה הרבי אמר שליבו כבר הגיע לשמחת תורה.",
        image: "assets/images/kol-nidrei-drunkard.jpeg",
        audio: "assets/audio/kol-nidrei-drunkard-sfx4.mp3",
      },
      {
        title: "חוב של הכרת הטוב",
        description: "סיפור אמיתי על רבי איסר זלמן מלצר, ראש ישיבת עץ חיים בירושלים - ועל הסיבה שבזקנתו טיפס במדרגות קשות לבר מצווה של משפחה פשוטה, כדי להודות להם על מתנה שלא ידעו שנתנו לו.",
        image: "assets/images/isser-zalman-gratitude.jpeg",
        audio: "assets/audio/isser-zalman-gratitude-sfx4.mp3",
      },
      {
        title: "הבן איש חי",
        description: "סיפור אמיתי על רבי יוסף חיים מבגדד, המכונה \"הבן איש חי\", ועל תלמיד סקרן שניסה יום אחד לרוץ במעלה המדרגות כדי לחזות באליהו הנביא - ומה הוא למד במקום זה על הדרך האמיתית להגיע לגדלות.",
        image: "assets/images/ben-ish-chai.jpeg",
        audio: "assets/audio/ben-ish-chai-sfx4.mp3",
      },
      {
        title: "טעות בחישוב",
        description: "סיפור אמיתי על החזון איש, רבי אברהם ישעיהו קרליץ, מגדולי פוסקי ההלכה בדור האחרון - ועל הלילה שתלמידו מצא אותו שוכב על הרצפה, ומה הוא סיפר לו שהשתבש.",
        image: "assets/images/chazon-ish-calculation.jpeg",
        audio: "assets/audio/chazon-ish-calculation-sfx4.mp3",
      },
      {
        title: "לכל אחד יש מה לתת",
        description: "סיפור אמיתי על רבי שמואל הלוי ווזנר, שביקר חולה סובל בבית החולים וסיפר לו סיפור מנעוריו - על חולה אחר שגילה שגם לו, כשנדמה שאין לו כלום לתת, עדיין יש מה לתת.",
        image: "assets/images/something-to-give.jpeg",
        audio: "assets/audio/something-to-give-sfx4.mp3",
      },
      {
        title: "מים במדבר",
        description: "סיפור אמיתי על הבעל שם טוב הקדוש ועל תלמיד צמא שלמד, באמצע המדבר, עד כמה ההשגחה העליונה רואה רחוק לפנינו.",
        image: "assets/images/baal-shem-tov-water.jpeg",
        audio: "assets/audio/baal-shem-tov-water-sfx4.mp3",
      },
      {
        title: "חלק בגן עדן",
        description: "סיפור אמיתי על רבי לוי יצחק מברדיטשוב, סנגורם של ישראל, ועל חולה שייסר אותו עברו - ועל המתנה היוצאת דופן שהרבי הציע לו ברגעיו האחרונים.",
        image: "assets/images/share-in-heaven.jpeg",
        audio: "assets/audio/share-in-heaven-sfx4.mp3",
      },
      {
        title: "הקצין המאמין",
        description: "סיפור אמיתי שסיפר קצין חילוני לרבי שלמה קרליבך במלחמת יום הכיפורים - על בקשתו האחרונה של חבר פצוע, ועל הרגע ששתי מילים שינו הכול.",
        image: "assets/images/believing-officer.jpeg",
        audio: "assets/audio/believing-officer-sfx4.mp3",
      },
      {
        title: "הבבא סלי מלמד על כבוד חכמים",
        description: "סיפור אמיתי על הבבא סלי, רבי ישראל אבוחצירא, ועל אדם שכתב ספר שבו חלק על האור החיים הקדוש - ומה קרה כשהגיע לביתו של הבבא סלי בנטיבות, ומה אפשר ללמוד מזה על היחס לדברי חכמים.",
        image: "assets/images/baba-sali-respect.jpeg",
        audio: "assets/audio/baba-sali-respect-sfx4.mp3",
      },
      {
        title: "ורחמיו על כל מעשיו",
        description: "סיפור אמיתי על האר\"י הקדוש ועל זוג טוב לב, מכניסי אורחים, שחיכו שנים לילדים - ועל דבר קטן מהעבר שהאר\"י עזר להם להבין.",
        image: "assets/images/ari-kindness-to-animals.jpeg",
        audio: "assets/audio/ari-kindness-to-animals-sfx4.mp3",
      },
      {
        title: "הבעל שם טוב והנער המאמין",
        description: "סיפור אמיתי על הבעל שם טוב ועל נער כפרי פשוט שלא ידע להתפלל ולא ללמוד תורה - ומה עשה כדי להראות כמה הוא אוהב את ה'.",
        image: "assets/images/besht-flute-boy.jpeg",
        audio: "assets/audio/besht-flute-boy-sfx4.mp3",
      },
      {
        title: "הרב מרדכי אליהו והחתול",
        description: "יום עמוס ומלא אנשים בבית הרב הראשי לישראל, ובדיוק כשהוא צריך לצאת - שאלה אחת ממתינה לו. לא שאלה הלכתית גדולה, אלא שאלה על חתול שלא אוכל. איך רואים גדלות אמיתית מתוך הדברים ה\"קטנים\"?",
        image: "assets/images/mordechai-eliyahu-cat.jpeg",
        audio: "assets/audio/mordechai-eliyahu-cat-sfx4.mp3",
      },
      {
        title: "השם לא חייב לנו כלום",
        social_title: "מה אמר לה רבי שלמה זלמן? סיפור אמיתי",
        description: "סיפור אמיתי שסיפרה אישה שחיכתה שנים רבות לילדים, ועל הברכה שקיבלה מגדול הדור - רבי שלמה זלמן אויערבך. מה הוא אמר לה שליווה אותה מאז בכל יום מחדש?",
        image: "assets/images/hashem-not-obligated.jpeg",
        audio: "assets/audio/hashem-not-obligated-sfx5.mp3",
      },
      {
        title: "כוחה של מצווה אחת",
        description: "סיפור אמיתי על הרבי מלובביץ' ועל ילדה שמיום היוולדה לא אמרה מילה. ההורים כבר התייאשו, עד שחבר שלח אותם אל הרבי, ומצווה אחת שהיא קיבלה על עצמה שינתה הכול.",
        image: "assets/images/power-of-one-mitzvah-rebbe.jpeg",
        audio: "assets/audio/power-of-one-mitzvah-sfx5.mp3",
      },
      {
        title: "כעמידה בפני מלך",
        description: "סיפור אמיתי על רבי דוד פיינשטיין, סבא רבא של רבי משה פיינשטיין, שעבד אצל איכר גוי והתפלל בכוונה כזאת, שאפילו יריית רובה מעל ראשו לא הוציאה אותו מהתפילה.",
        image: "assets/images/standing-before-a-king.jpeg",
        audio: "assets/audio/standing-before-a-king-sfx5.mp3",
      },
      {
        title: "כבוד תלמידי חכמים",
        description: "סיפור אמיתי על רבי שמואל סלנט, רבה של ירושלים, ועל נדבן עשיר מאמריקה שלא הבין למה הרב מכבד כל כך אברך עני בבגדים קרועים, עד שהציץ בלילה דרך החלון של ביתו.",
        image: "assets/images/honor-torah-scholars.jpeg",
        audio: "assets/audio/honor-torah-scholars-sfx4.mp3",
      },
      {
        title: "הכתב סופר והמטבע שנעלמה",
        description: "סיפור אמיתי על הכתב סופר: בכינוס חגיגי של גדולי הונגריה הוא מעביר בין המסובים מטבע נדיר מזמן בית המקדש, ופתאום המטבע נעלם. מדוע תלמיד חכם זקן מבקש שוב ושוב לחכות עוד רבע שעה, ומה למדו כולם על לדון לכף זכות?",
        image: "assets/images/ktav-sofer-lost-coin.jpeg",
        audio: "assets/audio/ktav-sofer-lost-coin-sfx5.mp3",
      },
      {
        title: "חסד בלי גבולות",
        description: "שלושה סיפורים אמיתיים על רבי אריה לוין, הצדיק הירושלמי: למה הקפיד לבקר אלמנות דווקא בחול המועד, איך הפך ל'קרוב משפחה' של חולה בודד שאף אחד לא שמר עליו, ולמה סירב בזקנותו למכונית שתסיע אותו לביקור חולים.",
        image: "assets/images/chesed-without-limits.jpeg",
        audio: "assets/audio/chesed-without-limits-sfx4.mp3",
      },
      {
        title: "מי ישלם לחייט?",
        description: "סיפור אמיתי על רבי זושה מאניפולי: הרבנית מעניקה לחייט עני את השמלה החדשה שלה, לכבוד החתונה של בתו. רבי זושה מתפעל מהחסד, אבל שואל אותה שאלה אחת קטנה. מה הוא שאל, ומה הוא לימד אותנו על חסד אמיתי?",
        image: "assets/images/who-pays-the-tailor.jpeg",
        audio: "assets/audio/who-pays-the-tailor-sfx4.mp3",
      },
      {
        title: "המלאך של מנדלה שואב המים",
        description: "סיפור אמיתי על החפץ חיים כשהיה ילד בן תשע: ילדי העיירה השובבים ממלאים בכל ערב את הדליים של מנדלה שואב המים, כדי שיקפאו בקור של הלילה. אבל בבוקר המים לא קפואים. מי יוצא בכל לילה בסתר לשפוך אותם?",
        image: "assets/images/water-carrier-angel.jpeg",
        audio: "assets/audio/water-carrier-angel-sfx4.mp3",
      },
    ],
  },
  {
    id: "serials",
    name: "סיפורים בהמשכים",
    icon: "📜",
    color: "#c98a2b",
    type: "audio",
    tagline: "סיפור אחד ארוך, פרק אחרי פרק. בוחרים סיפור, פותחים אותו, ומאזינים מההתחלה ועד הסוף.",
    // סיפורים בהמשכים (אברהם, 2026-11-11): serial = הפרקים מוצגים לפי הסדר שבו הם כתובים כאן (פרק 1 ראשון), וכל סיפור הוא
    // כרטיסייה שנפתחת בלחיצה, כמו הנישות של "יש לי מושג". סיפור חדש = שורה ב-niches (theme = העיצוב שלו ב-css) ופרקים עם niche שלו.
    serial: true,
    niches: [
      { id: "diamond-island", name: "אי היהלומים", icon: "💎", theme: "island", image: "assets/images/serials/diamond-island.jpg", blurb: "משה, אבא עני, מפליג לאי רחוק שכולו יהלומים, ושם מגלה מה באמת שווה בחיים. סיפור הרפתקאות בשנים-עשר פרקים." },
      { id: "hidden-power", name: "הכוח הנסתר", icon: "💪", theme: "power", image: "assets/images/serials/hidden-power-v2.jpg", blurb: "משה וצילה חיכו שנים לילד. כשאמיץ נולד, הוא נראה כמו כל תינוק, עד שרעשן ממתכת התעקם לו בידיים. סיפור מצחיק ומפתיע על ילד עם כוח עצום. כל שמונת הפרקים כבר כאן." },
      { id: "lazy-sleeper", name: "העצלן שרצה רק לישון", icon: "😴", theme: "field", image: "assets/images/serials/lazy-sleeper.jpg", blurb: "ברוך אוהב לנוח יותר מכל דבר אחר, עד שאבא שלו מציע לו עסקה: שדה חיטה שלם, שכולו שלו. סיפור מצחיק בארבעה פרקים, על מי שזרע ולא קצר." },
      { id: "wondrous-map", name: "המפה המופלאה", icon: "🗺️", theme: "map", image: "assets/images/serials/wondrous-map.jpg", blurb: "מלך טוב לב, ילד סקרן בשם פרדינן, ומפה אחת ענקית שנעלמת ברגע אחד. משל של רבי נחמן מברסלב, בעשרה פרקים." },
    ],
    episodes: [
      {
        niche: "diamond-island",
        eyebrow: "אי היהלומים · פרק 1",
        title: "פרק 1: משפחה בצריף הקר",
        description: "משפחתו הענייה של משה מתמודדת עם עוד לילה קשה, ומשה מחליט שמחר הכול עומד להשתנות.",
        image: "assets/images/diamond-island-ch01.jpg",
        audio: "assets/audio/diamond-island-ch01-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "אי היהלומים · פרק 2",
        title: "פרק 2: יום בשוק",
        description: "משה מחפש עבודה בשוק הסואן, ופתאום שומע שמועה מוזרה שתשנה לו את החיים.",
        image: "assets/images/diamond-island-ch02.jpg",
        audio: "assets/audio/diamond-island-ch02-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "אי היהלומים · פרק 3",
        title: "פרק 3: השמועה על אי היהלומים",
        description: "אי רחוק, שכולו עשוי יהלומים? ספינה אחת בלבד מפליגה אליו, והיא יוצאת לדרך כבר מחר.",
        image: "assets/images/diamond-island-ch03.jpg",
        audio: "assets/audio/diamond-island-ch03-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "אי היהלומים · פרק 4",
        title: "פרק 4: הדרך לנמל",
        description: "משה נפרד ביד כבדה ממשפחתו, ויוצא להרפתקה הגדולה של חייו.",
        image: "assets/images/diamond-island-ch04.jpg",
        audio: "assets/audio/diamond-island-ch04-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "אי היהלומים · פרק 5",
        title: "פרק 5: ההפלגה הארוכה",
        description: "חודשיים בלב ים, גלים, מחלת ים, וציפייה ענקית לרגע שבו סוף־סוף יראה את האי.",
        image: "assets/images/diamond-island-ch05.jpg",
        audio: "assets/audio/diamond-island-ch05-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "אי היהלומים · פרק 6",
        title: "פרק 6: חוף היהלומים",
        description: "החוף כולו נוצץ באלפי יהלומים אמיתיים! אבל משה עומד לגלות שהוא לגמרי לבד באי.",
        image: "assets/images/diamond-island-ch06.jpg",
        audio: "assets/audio/diamond-island-ch06-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "אי היהלומים · פרק 7",
        title: "פרק 7: אל תוך הג'ונגל",
        description: "מעבר לג'ונגל הסבוך מחכה הפתעה גדולה: כפר שלם, עם רחוב מרוצף ביהלומים.",
        image: "assets/images/diamond-island-ch07.jpg",
        audio: "assets/audio/diamond-island-ch07-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "אי היהלומים · פרק 8",
        title: "פרק 8: מסעדת גפילטע פיש",
        description: "משה מגלה משהו מוזר מאוד: באי הזה, יהלומים לא שווים כלום.",
        image: "assets/images/diamond-island-ch08.jpg",
        audio: "assets/audio/diamond-island-ch08-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "אי היהלומים · פרק 9",
        title: "פרק 9: כשהמטבח הופך לבמה",
        description: "שטיפת כלים רגילה הופכת פתאום למופע שכולם עוצרים כדי לצפות בו.",
        image: "assets/images/diamond-island-ch09.jpg",
        audio: "assets/audio/diamond-island-ch09-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "אי היהלומים · פרק 10",
        title: "פרק 10: כששטיפת כלים הופכת למופע מצליח",
        description: "אמרגן מפורסם מציע למשה הצעה שתשנה הכול.",
        image: "assets/images/diamond-island-ch10.jpg",
        audio: "assets/audio/diamond-island-ch10-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "אי היהלומים · פרק 11",
        title: "פרק 11: חצי שנה של הצלחה, ורגע אחד של געגוע",
        description: "משה הופך לכוכב הגדול של האי, אבל לבו נמשך הביתה, אל מי שהכי אוהב.",
        image: "assets/images/diamond-island-ch11.jpg",
        audio: "assets/audio/diamond-island-ch11-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "אי היהלומים · פרק 12",
        title: "פרק 12: הפרידה מהאי",
        description: "משה חוזר סוף־סוף הביתה. אבל האם הביא איתו את הדבר הכי חשוב באמת?",
        image: "assets/images/diamond-island-ch12.jpg",
        audio: "assets/audio/diamond-island-ch12-sfx3.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "הכוח הנסתר · פרק 1",
        title: "פרק 1: הילד שחיכו לו",
        description: "משה וצילה חיכו שנים לילד, והרופאים אמרו שזה לא יקרה. הם לא הפסיקו להתפלל, ויום אחד נולד להם בן: אמיצור, שכולם קוראים לו אמיץ. הוא נראה כמו כל תינוק, אבל בגוף הקטן שלו מסתתר סוד.",
        image: "assets/images/hidden-power-ch01-v2.jpeg",
        audio: "assets/audio/hidden-power-ch01-sfx5.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "הכוח הנסתר · פרק 2",
        title: "פרק 2: הצעצוע המוזר",
        description: "רעשן ממתכת מתעקם לגמרי, ונשכן מגומי קשה חוזר עם ביס חסר. המוכר בחנות לא מבין איך זה קרה, ומשה וצילה מתחילים לחשוד: שני הצעצועים התקלקלו בדיוק אחרי שאמיץ שיחק בהם.",
        image: "assets/images/hidden-power-ch02-v2.jpeg",
        audio: "assets/audio/hidden-power-ch02-sfx5.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "הכוח הנסתר · פרק 3",
        title: "פרק 3: לוקחים את אמיץ לרופא",
        description: "אמיץ יוצא מהלול דרך סורגי מתכת עקומים, וההורים לוקחים אותו לד\"ר ולדימיר, רופא ילדים ידוע. הבדיקה מסתיימת במקלון שבור, בכלי מתכת מעוקם וברופא כועס אחד.",
        image: "assets/images/hidden-power-ch03-v2.jpeg",
        audio: "assets/audio/hidden-power-ch03-sfx4.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "הכוח הנסתר · פרק 4",
        title: "פרק 4: הילד החזק בעולם",
        description: "אמיץ גדל, ורק רוצה לשחק כמו כולם. אבל טפיחה על הכתף מעיפה את יוסי לערמת חול, בעיטה אחת שולחת את הכדור אל העננים, ועץ שלם שוקע באדמה. ההורים מבינים שצריך למצוא מי שילמד אותו להיות עדין.",
        image: "assets/images/hidden-power-ch04-v2.jpeg",
        audio: "assets/audio/hidden-power-ch04-sfx5.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "הכוח הנסתר · פרק 5",
        title: "פרק 5: ללמוד להיות עדין",
        description: "משה וצילה מוצאים מאמנת מיוחדת, גברת רחל, והיא נותנת לאמיץ משימות שנשמעות קלות: להחזיק ביצה, להרים כוס מים, לפתוח דלת. אחרי הרבה ביצים שבורות אמיץ לומד להיות עדין, עד כדי כך שהוא שוכח שיש לו כוח מיוחד.",
        image: "assets/images/hidden-power-ch05.jpeg",
        audio: "assets/audio/hidden-power-ch05-sfx5.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "הכוח הנסתר · פרק 6",
        title: "פרק 6: האדמה רועדת",
        description: "אמיץ כבר בן שמונה עשרה, בחור רגיל לגמרי. יום אחד האדמה רועדת, בית קורס, ומשפחה אחת מגלה שהבן שלה, חיים, נשאר במקלט שמתחת להריסות. אמיץ מביט בידיים שלו ונזכר בילד שהיה פעם.",
        image: "assets/images/hidden-power-ch06.jpeg",
        audio: "assets/audio/hidden-power-ch06-sfx4.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "הכוח הנסתר · פרק 7",
        title: "פרק 7: הכוח חוזר",
        description: "מול עיני השכנים הנדהמים אמיץ מרים קורת בטון ענקית ומפנה את הדרך למקלט. הוא משלשל חבל לחיים, מושך, והילד עף החוצה כמעט כמו טיל. אבל ההפתעה הגדולה ביותר עדיין לפנינו.",
        image: "assets/images/hidden-power-ch07.jpeg",
        audio: "assets/audio/hidden-power-ch07-sfx5.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "הכוח הנסתר · פרק 8",
        title: "פרק 8: הכוח שנמצא אצל כולנו",
        description: "אמיץ נולד עם כוח עצום בידיים. אבל מה אם גם לכם יש כוח נסתר, כוח עצום שאתם אפילו לא יודעים עליו? לא בידיים, אלא בפה: כוח הדיבור והתפילה. מה מלמדת אותנו התולעת הקטנה, ואיך שומרים על הכוח הזה ומשתמשים בו לדברים טובים?",
        image: "assets/images/hidden-power-ch08-v2.jpeg",
        audio: "assets/audio/hidden-power-ch08-sfx4.mp3",
      },
      {
        niche: "lazy-sleeper",
        eyebrow: "העצלן שרצה רק לישון · פרק 1 מתוך 4",
        title: "פרק 1: ברוך העצלן",
        description: "יעקב האיכר קם כל בוקר לפני התרנגולים, ואילו הבן שלו, ברוך, היה זוכה במקום הראשון בתחרות עולמית בעצלנות. ערב אחד יעקב אומר לו שמחר הם צריכים לדבר על משהו חשוב מאוד.",
        image: "assets/images/lazy-sleeper-ch01.jpeg",
        audio: "assets/audio/lazy-sleeper-ch01-sfx5.mp3",
      },
      {
        niche: "lazy-sleeper",
        eyebrow: "העצלן שרצה רק לישון · פרק 2 מתוך 4",
        title: "פרק 2: העסקה הגדולה",
        description: "יעקב מציע לברוך עסקה: השדה והרווחים יהיו שלו. יש רק דבר אחד קטן, הוא יצטרך לעבוד. ברוך חורש, זורע, משקה ומתלונן, עד שהשדה כולו הופך לים זהוב.",
        image: "assets/images/lazy-sleeper-ch02.jpeg",
        audio: "assets/audio/lazy-sleeper-ch02-sfx6.mp3",
      },
      {
        niche: "lazy-sleeper",
        eyebrow: "העצלן שרצה רק לישון · פרק 3 מתוך 4",
        title: "פרק 3: המאמץ האחרון",
        description: "הגיע היום הגדול, ונשאר רק לקצור. אבל ברוך שוכב במיטה ומודיע שהוא גמר עם השדה: אם החיטים רוצות להיקצר, שיקצרו את עצמן לבד.",
        image: "assets/images/lazy-sleeper-ch03.jpeg",
        audio: "assets/audio/lazy-sleeper-ch03-sfx5.mp3",
      },
      {
        niche: "lazy-sleeper",
        eyebrow: "העצלן שרצה רק לישון · פרק 4 מתוך 4",
        title: "פרק 4: הקציר שלא נקצר",
        description: "יעקב יוצא לבדו לשדה, קוצר, אוסף ומוכר, וחוזר עם שק מלא מטבעות. ומה עם ברוך, שעבד כל השנה? סוף הסיפור והנמשל: מה צריך לעשות כדי לא להפסיד את כל מה שלמדנו.",
        image: "assets/images/lazy-sleeper-ch04.jpeg",
        audio: "assets/audio/lazy-sleeper-ch04-sfx5.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "המפה המופלאה · פרק 1 מתוך 10",
        title: "פרק 1: המלך שהיה לו הכול (חוץ מדבר אחד)",
        description: "למלך טוב הלב יש ארמון, גנים ואוצרות, ורק דבר אחד חסר לו. הרופאים שמגיעים לעזור מביאים איתם עצות מוזרות מאוד, ושום דבר לא עובד.",
        image: "assets/images/wondrous-map-ch01.jpeg",
        audio: "assets/audio/wondrous-map-ch01-sfx4.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "המפה המופלאה · פרק 2 מתוך 10",
        title: "פרק 2: האורח שלא היה אמור להיכנס",
        description: "עני עייף ורעב עומד בשער הארמון, והשומרים רוצים לגרש אותו. המלך מחליט אחרת, והאורח נפרד ממנו בברכה שהמלך עוד לא יודע כמה היא שווה.",
        image: "assets/images/wondrous-map-ch02.jpeg",
        audio: "assets/audio/wondrous-map-ch02-sfx5.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "המפה המופלאה · פרק 3 מתוך 10",
        title: "פרק 3: פרדינן",
        description: "שמחה גדולה בארמון: למלך נולד בן, ושמו פרדינן. ילד סקרן ותמים שמשחק בקוביות על מדרגות כיסא המלכות ושואל שאלות על הכול.",
        image: "assets/images/wondrous-map-ch03.jpeg",
        audio: "assets/audio/wondrous-map-ch03-sfx4.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "המפה המופלאה · פרק 4 מתוך 10",
        title: "פרק 4: ממלכה בלי תמונה ברורה",
        description: "המלך יודע כמה זהב יש באוצר וכמה חיילים יש בצבא, אבל הוא לא יודע איך הממלכה שלו באמת נראית. ואיך מגינים על ממלכה כשלא יודעים איפה הנהר הצפוני?",
        image: "assets/images/wondrous-map-ch04.jpeg",
        audio: "assets/audio/wondrous-map-ch04-sfx5.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "המפה המופלאה · פרק 5 מתוך 10",
        title: "פרק 5: הרעיון המבריק",
        description: "היועץ הזקן, שכמעט אף פעם לא מדבר, קם ומציע רעיון אחד: מפה. שמונה שנים של מדידות בהרים ובנהרות, עד שהמפה הגדולה נתלית מאחורי כס המלכות.",
        image: "assets/images/wondrous-map-ch05.jpeg",
        audio: "assets/audio/wondrous-map-ch05-sfx6.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "המפה המופלאה · פרק 6 מתוך 10",
        title: "פרק 6: משחק קטן, בעיה גדולה",
        description: "שליח פורץ לאולם, המלך והשרים ממהרים לחדר המלחמה, ופרדינן נשאר לבד עם הצבעים שלו. הוא מחפש דף לצייר עליו, ואז מרים את הראש.",
        image: "assets/images/wondrous-map-ch06.jpeg",
        audio: "assets/audio/wondrous-map-ch06-sfx6.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "המפה המופלאה · פרק 7 מתוך 10",
        title: "פרק 7: המשחק שהסתבך",
        description: "פרדינן מצייר על הצד הריק של המפה אדם עם כובע גדול, ואחר כך עולה לו רעיון חדש: להכין ממנה פאזל. ובדיוק אז נשמעים צעדים במסדרון.",
        image: "assets/images/wondrous-map-ch07.jpeg",
        audio: "assets/audio/wondrous-map-ch07-sfx6.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "המפה המופלאה · פרק 8 מתוך 10",
        title: "פרק 8: איפה המפה?",
        description: "המלך חוזר וצריך את המפה מיד, אבל הקיר ריק, ועל הרצפה פזורות עשרות חתיכות קטנות. איך אפשר לחבר מפה שבה הכול נראה אותו דבר?",
        image: "assets/images/wondrous-map-ch08.jpeg",
        audio: "assets/audio/wondrous-map-ch08-sfx6.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "המפה המופלאה · פרק 9 מתוך 10",
        title: "פרק 9: הפתרון המפתיע",
        description: "המלך והיועצים יושבים בלי פתרון, ואז נשמעת דפיקה קלה בדלת. פרדינן נכנס עם יריעה מגולגלת ביד, וסוד קטן שמסתתר בצד השני שלה.",
        image: "assets/images/wondrous-map-ch09.jpeg",
        audio: "assets/audio/wondrous-map-ch09-sfx5.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "המפה המופלאה · פרק 10 מתוך 10",
        title: "פרק 10: איך מתקנים את העולם?",
        description: "מה הסיפור על המלך, על המפה ועל פרדינן מלמד אותנו? המשל והנמשל: איך מתקנים עולם שלם, ומאיפה מתחילים.",
        image: "assets/images/wondrous-map-ch10.jpeg",
        audio: "assets/audio/wondrous-map-ch10-sfx5.mp3",
      },
    ],
  },
  {
    id: "what-to-do",
    name: "יש לי מושג",
    icon: "🙋‍♂️",
    color: "#22bcc7",
    type: "audio",
    tagline: "שאלה הלכתית לילדים, עם התשובה - הכול מוקרא יחד בהקלטה אחת.",
    // נישות הלכתיות (אברהם, 2026-11-04: "כל פעם הולך להוסיף נישות הלכתיות שונות"): פרק עם niche: "<id>" מוצג תחת
    // הכותרת של הנישה; פרק בלי נישה, תחת "עוד שאלות". נישה חדשה = שורה כאן ו-niche בפרקים שלה.
    niches: [
      { id: "brachot", name: "ברכות", icon: "🍎", image: "assets/images/niches/brachot.jpg", blurb: "למה מברכים, על מה מברכים קודם, עיקר וטפל, מה מברכים על פיצה ומה עושים כשהשוקו נשפך. ובכל פרק אפשר לבדוק את עצמכם 📖" },
    ],
    episodes: [
      {
        title: "ברכת המזון",
        description: "ידעני והחברים גמרו לאכול כריכים בגינה ורצים לשחק כדורגל, אבל הרב קורא להם מהספסל: ומה עם ברכת המזון? למה מברכים אחרי האוכל, מי באמת נותן לנו את הלחם, ומה יש בארבע הברכות.",
        image: "assets/images/birkat-hamazon.jpeg",
        audio: "assets/audio/birkat-hamazon-sfx7.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["bread", "plate", "sparkles"],
            question: "מכמה ברכות מורכבת ברכת המזון?",
            options: ["משתי ברכות", "מארבע ברכות", "משבע ברכות", "תלוי כמה משולשי פיצה אכלתי 🍕"],
            answer: 1,
            funny: 3,
            explain: "ברכת הזן, ברכת הארץ, ברכת ירושלים, והטוב והמטיב.",
            audio: "assets/audio/quiz/birkat-hamazon-q1-ask-2.mp3",
            cues: [12.06, 14.75, 17.52, 20.29, 23.74],
            audioOk: "assets/audio/quiz/birkat-hamazon-q1-ok.mp3",
          },
          {
            art: ["synagogue", "bread", "cake"],
            question: "מה אנחנו מזכירים בברכה השלישית של ברכת המזון?",
            options: ["את ירושלים, ומתפללים על בנייתה", "ארץ ישראל", "את כל הברואים שהשם נותן להם מזון", "את הקינוח, שעוד לא הגיע 🍰"],
            answer: 0,
            funny: 3,
            explain: "הברכה השלישית היא ברכת ירושלים: מזכירים את ירושלים ומתפללים על בנייתה.",
            audio: "assets/audio/quiz/birkat-hamazon-q2-ask-2.mp3",
            cues: [11.61, 15.96, 18.49, 22.79, 25.46],
            audioOk: "assets/audio/quiz/birkat-hamazon-q2-ok.mp3",
          },
          {
            art: ["wheat", "bread", "sun"],
            question: "מי באמת נותן לנו את הלחם?",
            options: ["האופה שאפה אותו", "החקלאי שגידל את החיטה", "הטוסטר, כמובן 🍞", "השם יתברך"],
            answer: 3,
            funny: 2,
            explain: "הרבה אנשים עבדו בשביל הלחם, אבל את האדמה, הגשם והשמש נתן לנו השם.",
            audio: "assets/audio/quiz/birkat-hamazon-q3-ask-2.mp3",
            cues: [8.47, 11.43, 14.59, 17.18, 18.92],
            audioOk: "assets/audio/quiz/birkat-hamazon-q3-ok.mp3",
          },
        ],
      },
      {
        title: "פרשת השבוע",
        description: "למה קוראים בכל שבת פרשה אחרת בתורה, מה זה קשור אלינו אחרי אלפי שנים, ואיך אפשר להקשיב לקריאה ולשאול: מה הפרשה הזאת רוצה ללמד אותי?",
        image: "assets/images/parasha-of-the-week.jpeg",
        audio: "assets/audio/parasha-of-the-week-sfx5.mp3",
        hidden: true,   // אברהם, 2026-11-10: להסתיר לעת עתה, כי הוא פרק יחיד מחוץ לנישה. להחזרה: למחוק את השורה
      },
      {
        title: "למה מברכים?",
        description: "ידעני \"רק טועם\" פירור מעוגייה בקונדיטוריה, והרב רואה אותו. למה מברכים לפני שאוכלים, האם מברכים גם על פירור קטן, ואולי אפשר פשוט לברך \"שהכל\" על הכול?",
        image: "assets/images/why-we-bless.jpeg",
        audio: "assets/audio/why-we-bless-sfx7.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["cookie", "magnifier"],
            question: "כמה צריך לאכול כדי שנהיה חייבים לברך לפני האכילה?",
            options: ["לפחות פרוסה שלמה", "אפילו פירור אחד קטן", "רק כשממש ממש רעבים", "רק אם העוגייה ממש טעימה 🍪"],
            answer: 1,
            funny: 3,
            explain: "אין כמות קטנה מדי לברכה, אפילו גרגיר אחד.",
            audio: "assets/audio/quiz/why-we-bless-q1-ask-2.mp3",
            cues: [15.5, 18.8, 22.77, 26.76, 29.94],
            audioOk: "assets/audio/quiz/why-we-bless-q1-ok.mp3",
          },
          {
            art: ["candy", "cup", "lollipop"],
            question: "מישהו בירך בטעות 'שהכל' על מאכל שיש לו ברכה אחרת. מה הדין?",
            options: ["צריך לבקש סליחה מהמאכל 🙇", "חייב לברך שוב את הברכה הנכונה", "יצא ידי חובה, אבל רק בדיעבד", "אסור לו לאכול מהמאכל הזה לעולם"],
            answer: 2,
            funny: 0,
            explain: "יצא ידי חובה בדיעבד, אבל לכתחילה לומדים איזו ברכה מתאימה לכל מאכל.",
            audio: "assets/audio/quiz/why-we-bless-q2-ask-2.mp3",
            cues: [11.35, 16.28, 20.54, 24.76, 28.17],
            audioOk: "assets/audio/quiz/why-we-bless-q2-ok.mp3",
          },
          {
            art: ["cookie", "chocolate", "magnifier"],
            question: "נגיד שאנחנו לא יודעים איזו ברכה מברכים על מאכל, ניסינו לברר ולא הצלחנו. מה עושים?",
            options: ["אוכלים בלי ברכה", "מברכים את כל הברכות שאני מכיר, ליתר ביטחון", "מברכים 'שהכל נהיה בדברו'", "שואלים את המאכל מה הוא מעדיף שנברך עליו 🤔"],
            answer: 2,
            funny: 3,
            explain: "כשבאמת ניסינו לברר ולא הצלחנו, מברכים 'שהכל נהיה בדברו'. אבל עדיף לאכול אותו בתוך הסעודה, ששם בירכנו על הלחם.",
            audio: "assets/audio/quiz/why-we-bless-q3-ask-2.mp3",
            cues: [17.43, 20.82, 25.27, 28.21, 33.06],
            audioOk: "assets/audio/quiz/why-we-bless-q3-ok.mp3",
          },
        ],
      },
      {
        title: "כמה זמן מותר לחכות בין הברכה לאכילה?",
        description: "ידעני בירך על תפוח בהפסקה, ראה את הרב והתחיל לספר לו על הטיול השנתי. רק אז נזכר שעוד לא אכל אפילו ביס! מתי צריך לברך שוב, ומתי מותר להתעכב בין הברכה לאכילה.",
        image: "assets/images/bracha-to-eating-gap.jpeg",
        audio: "assets/audio/bracha-to-eating-gap-sfx7.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["apple", "speech"],
            question: "בירכתם על תפוח, ואז סיפרתם לחבר מה קרה בהפסקה. מה עושים לפני שאוכלים?",
            options: ["אוכלים בכל זאת, הברכה עדיין בתוקף", "מחכים חמש דקות ואז אוכלים", "מבקשים מהתפוח סליחה יפה 🍎", "מברכים שוב"],
            answer: 3,
            funny: 2,
            explain: "דיברנו על משהו שלא קשור לאכילה, ולכן מברכים שוב.",
            audio: "assets/audio/quiz/bracha-to-eating-gap-q1-ask-2.mp3",
            cues: [11.45, 16.18, 20.42, 24.64, 26.63],
            audioOk: "assets/audio/quiz/bracha-to-eating-gap-q1-ok.mp3",
          },
          {
            art: ["green-apple", "hourglass"],
            question: "בירכתם על תפוח וחיכיתם קצת בשקט, בלי לדבר. צריך לברך שוב?",
            options: ["לא, אין צורך לברך שוב", "כן, תמיד מברכים שוב", "רק אם התפוח התחיל להשתעמם 🍏", "רק אם עברה יותר מדקה"],
            answer: 0,
            funny: 2,
            explain: "אם לא דיברנו, אין צורך לברך שוב. אבל לכתחילה אוכלים מיד אחרי הברכה.",
            audio: "assets/audio/quiz/bracha-to-eating-gap-q2-ask-2.mp3",
            cues: [15.5, 18.94, 22.75, 26.3, 29.01],
            audioOk: "assets/audio/quiz/bracha-to-eating-gap-q2-ok.mp3",
          },
          {
            art: ["apple", "knife"],
            question: "אתם מחזיקים תפוח גדול ורוצים לחתוך אותו לפני שתאכלו אותו. מתי עדיף לברך?",
            options: ["אחרי שחותכים, על החתיכות", "באמצע החיתוך", "רק כשהתפוח מסכים שיחתכו אותו 🍎", "לפני שחותכים, על הפרי השלם"],
            answer: 3,
            funny: 2,
            explain: "עדיף לברך על הפרי השלם, וכך מכבדים יותר את הברכה. מותר לחתוך אחרי הברכה, כי זה חלק מהכנת האוכל.",
            audio: "assets/audio/quiz/bracha-to-eating-gap-q3-ask-2.mp3",
            cues: [15.59, 18.7, 21.57, 25.15, 28.57],
          },
        ],
      },
      {
        title: "מה מברכים על תרופות?",
        description: "ידעני חולה, והרב בא לבקר אותו. מברכים על תרופה? ועל המים ששותים כדי לבלוע אותה? ומה עושים כשנזכרים באמצע העוגייה ששכחנו לברך?",
        image: "assets/images/bracha-on-medicine.jpeg",
        audio: "assets/audio/bracha-on-medicine-sfx7.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["pill", "drop"],
            question: "שתיתם מים רק כדי לבלוע תרופה, ולא כי הייתם צמאים. האם מברכים על המים?",
            options: ["כן, על מים תמיד מברכים", "לא מברכים", "מברכים רק אם המים ממש קרים", "רק אם הכוס מחייכת אליי 🥤"],
            answer: 1,
            funny: 3,
            explain: "על מים ששותים רק כדי לבלוע תרופה לא מברכים, כי לא שותים אותם מצמא.",
            audio: "assets/audio/quiz/bracha-on-medicine-q1-ask-2.mp3",
            cues: [18.78, 22.14, 24.71, 28.83, 31.46],
            audioOk: "assets/audio/quiz/bracha-on-medicine-q1-ok.mp3",
          },
          {
            art: ["pill", "spoon", "strawberry"],
            question: "יש לי תרופה עם טעם טוב. מה מברכים עליה?",
            options: ["לא מברכים על תרופה אף פעם", "שהכל נהיה בדברו", "בורא פרי העץ", "שואלים את התרופה אם היא טעימה 😋"],
            answer: 1,
            funny: 3,
            explain: "על תרופה עם טעם טוב מברכים 'שהכל'. על תרופה שהטעם שלה לא טוב, לא מברכים.",
            audio: "assets/audio/quiz/bracha-on-medicine-q2-ask-2.mp3",
            cues: [7.58, 11.22, 14.03, 16.64, 20.18],
            audioOk: "assets/audio/quiz/bracha-on-medicine-q2-ok.mp3",
          },
          {
            art: ["cookie", "sandwich"],
            question: "נזכרתם באמצע האוכל ששכחתם לברך, והפה שלכם מלא. מה עושים?",
            options: ["מסמנים לאוכל לחכות רגע 🤫", "מברכים עם הפה מלא, העיקר לברך", "יורקים את הכול החוצה", "מזיזים את האוכל לצד של הפה, מברכים וממשיכים"],
            answer: 3,
            funny: 0,
            explain: "אסור לברך כשהפה מלא. מזיזים את האוכל לצד של הפה, מברכים, וממשיכים לאכול.",
            audio: "assets/audio/quiz/bracha-on-medicine-q3-ask-2.mp3",
            cues: [12.66, 16.22, 20.51, 23.59, 28.51],
            audioOk: "assets/audio/quiz/bracha-on-medicine-q3-ok.mp3",
          },
        ],
      },
      {
        title: "עיקר וטפל בברכות",
        description: "בקידוש של בר המצווה ידעני בונה מגדל טונה על קרקר אחד. צריך לברך גם על הקרקר? הרב מסביר מה זה עיקר וטפל, ולמה לא מברכים על המים ששותים אחרי פלפל חריף.",
        image: "assets/images/bracha-ikar-tafel.jpeg",
        audio: "assets/audio/bracha-ikar-tafel-sfx7.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["fish", "cracker", "can"],
            question: "אוכלים ממרח טונה על קרקר, ואת הקרקר אוכלים רק כדי שיהיה נוח לאכול את הטונה. על מה מברכים?",
            options: ["'מזונות' על הקרקר וגם 'שהכל' על הטונה", "רק 'שהכל' על הטונה", "רק 'מזונות' על הקרקר", "מברכים את הקרקר שיהיה חזק ולא יישבר 🍘"],
            answer: 1,
            funny: 3,
            explain: "הטונה היא העיקר והקרקר הוא הטפל, ולכן הברכה על הטונה פוטרת גם את הקרקר.",
            audio: "assets/audio/quiz/bracha-ikar-tafel-q1-ask-2.mp3",
            cues: [17.8, 22.66, 26.12, 29.24, 33.22],
            audioOk: "assets/audio/quiz/bracha-ikar-tafel-q1-ok.mp3",
          },
          {
            art: ["pepper", "fire", "drop"],
            question: "ילד אכל פלפל חריף, ושתה קצת מים רק כדי להקל על החריפות. מברכים על המים?",
            options: ["כן, על מים תמיד מברכים", "רק אם המים קרים מאוד", "לא, המים טפלים לפלפל", "מברכים על הפלפל שיירגע קצת 🌶️"],
            answer: 2,
            funny: 3,
            explain: "המים באו רק כדי להעביר את החריפות, ולכן הם טפלים לפלפל ואין צורך לברך עליהם. וגם לחם שאוכלים רק כדי להקל על החריפות, לא מברכים עליו.",
            audio: "assets/audio/quiz/bracha-ikar-tafel-q2-ask-2.mp3",
            cues: [14.31, 18.29, 21.72, 25.13, 28.86],
            audioOk: "assets/audio/quiz/bracha-ikar-tafel-q2-ok.mp3",
          },
          {
            art: ["can", "cracker"],
            question: "בירכתם 'שהכל' על הטונה, ורק אחר כך החלטתם להוסיף קרקר שלא חשבתם עליו קודם. מה עושים?",
            options: ["מברכים גם על הקרקר", "לא מברכים, הברכה על הטונה פוטרת הכול", "מוותרים ולא אוכלים את הטונה", "מוותרים על הקרקר"],
            answer: 0,
            funny: null,
            explain: "הטפל נפטר רק אם כבר בזמן הברכה התכוונו לאכול אותו עם העיקר, או שרגילים תמיד לאכול אותם יחד.",
            audio: "assets/audio/quiz/bracha-ikar-tafel-q3-ask-2.mp3",
            cues: [12.39, 15.63, 20.89, 24.41, 26.5],
            audioOk: "assets/audio/quiz/bracha-ikar-tafel-q3-ok.mp3",
          },
        ],
      },
      {
        title: "סדר קדימה בברכות",
        description: "ידעני מגיע לחנוכת הבית של הרב ומוצא צלחת ענקית: עוגיות, ענבים, תמרים, תפוחים ומלפפונים. על מה מברכים קודם? הסימן מגע\"ש, הפרי שהכי אוהבים ושבעת המינים.",
        image: "assets/images/bracha-precedence.jpeg",
        audio: "assets/audio/bracha-precedence-sfx9.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["cookie", "apple"],
            question: "על השולחן עוגייה ותפוח. על מה מברכים קודם?",
            options: ["על התפוח, כי הוא בריא יותר", "על העוגייה, כי 'מזונות' באה לפני 'העץ'", "על מה שהכי קרוב לצלחת שלי", "על מי שצועק הכי חזק 'תאכל אותי קודם!' 🍪"],
            answer: 1,
            funny: 3,
            explain: "לפי הסימן מגע\"ש: מזונות, גפן, עץ, אדמה ושהכל. לכן 'מזונות' לפני 'העץ'.",
            audio: "assets/audio/quiz/bracha-precedence-q1-ask-2.mp3",
            cues: [15.21, 18.44, 24.14, 27.29, 32.07],
            audioOk: "assets/audio/quiz/bracha-precedence-q1-ok.mp3",
          },
          {
            art: ["apple", "palm"],
            question: "לפניכם תפוח ותמר, ואתם אוהבים את שניהם באותה מידה. על איזה מהם מברכים?",
            options: ["על התמר, כי הוא משבעת המינים", "על התפוח, כי הוא גדול יותר", "מגרילים לפי ספירת גרעינים 🍎", "על מה שנחתך ראשון"],
            answer: 0,
            funny: 2,
            explain: "כשאוהבים את שניהם באותה מידה, מקדימים את הפרי משבעת המינים.",
            audio: "assets/audio/quiz/bracha-precedence-q2-ask-2.mp3",
            cues: [9.21, 12.82, 15.61, 19.71, 22.66],
            audioOk: "assets/audio/quiz/bracha-precedence-q2-ok.mp3",
          },
          {
            art: ["grapes", "palm"],
            question: "לפניכם ענבים ותמרים, ואתם אוהבים את שניהם באותה מידה. על איזה מהם מברכים?",
            options: ["על הענבים", "על מה שמתוק יותר", "על התמרים, כי הם קרובים יותר למילה 'ארץ'", "על מה שאחי עוד לא הספיק לחטוף 😋"],
            answer: 2,
            funny: 3,
            explain: "התמרים מוזכרים במקום השני אחרי 'ארץ' השנייה, והענבים במקום השלישי אחרי 'ארץ' הראשונה.",
            audio: "assets/audio/quiz/bracha-precedence-q3-ask-2.mp3",
            cues: [13.65, 15.71, 17.79, 21.49, 25.06],
            audioOk: "assets/audio/quiz/bracha-precedence-q3-ok.mp3",
          },
        ],
      },
      {
        title: "מה עושים כשהשוקו נשפך?",
        description: "ידעני בירך על כוס שוקו, והחתולה שפכה אותה. צריך לברך שוב על הכוס החדשה? ומה עושים עם תפוז שנפל על הרצפה מיד אחרי הברכה? שיחה בין ידעני לרב.",
        image: "assets/images/spilled-chocolate-milk.jpeg",
        audio: "assets/audio/spilled-chocolate-milk-sfx9.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["milk", "chocolate", "cat"],
            question: "בירכתם 'שהכל' על כוס שוקו, והיא נשפכה לפני ששתיתם. אמא הכינה כוס חדשה. מה עושים?",
            options: ["מברכים שוב על הכוס החדשה", "לא מברכים, הברכה הראשונה עדיין בתוקף", "מבקשים מהחתולה לברך הפעם במקומנו 🐱", "שותים בלי ברכה, כי כבר בירכנו היום"],
            answer: 0,
            funny: 2,
            explain: "הברכה הייתה על הכוס שנשפכה, ולכן על הכוס החדשה מברכים שוב.",
            audio: "assets/audio/quiz/spilled-chocolate-milk-q1-ask-2.mp3",
            cues: [16.17, 19.34, 24.86, 28.4, 32.63],
            audioOk: "assets/audio/quiz/spilled-chocolate-milk-q1-ok.mp3",
          },
          {
            art: ["milk", "cup"],
            question: "ומה אם הכוס השנייה כבר עמדה לפניכם כשבירכתם על הראשונה?",
            options: ["אז לא צריך לברך עליה", "צריך לברך עליה מחדש, כי בזמן הברכה לא התכוונתם לשתות ממנה", "מברכים רק חצי ברכה", "שותים את שתיהן ביחד, ליתר ביטחון 🥤"],
            answer: 1,
            funny: 3,
            explain: "בזמן הברכה התכוונתם לשתות רק מהכוס הראשונה, ולכן הברכה לא פוטרת את השנייה.",
            audio: "assets/audio/quiz/spilled-chocolate-milk-q2-ask-2.mp3",
            cues: [6.29, 8.74, 15.26, 18.16, 21.49],
            audioOk: "assets/audio/quiz/spilled-chocolate-milk-q2-ok.mp3",
          },
          {
            art: ["orange", "sparkles"],
            question: "בירכתם על תפוז, והוא נפל על הרצפה והתלכלך. מה עדיף לעשות?",
            options: ["חייבים לאכול את כולו, גם אם הוא מלוכלך", "לוותר עליו בלי לחשוב פעמיים", "אם אפשר, לטעום ממנו מעט, כדי שהברכה לא תהיה לבטלה", "להגיד לתפוז 'לא נורא, זה קורה לכולם' 🍊"],
            answer: 2,
            funny: 3,
            explain: "לא חייבים להכריח את עצמנו לאכול מאכל שלא טעים לנו, אבל אם אפשר, עדיף לטעום ממנו מעט, כדי שהברכה לא תהיה לבטלה.",
            audio: "assets/audio/quiz/spilled-chocolate-milk-q3-ask-2.mp3",
            cues: [17.42, 22.0, 25.06, 31.41, 35.14],
            audioOk: "assets/audio/quiz/spilled-chocolate-milk-q3-ok.mp3",
          },
        ],
      },
      {
        title: "מה מברכים על פיצה?",
        description: "ידעני עולה אל הרב עם שאלה: נכון שעל משולש אחד מברכים מזונות ועל שניים המוציא? מה נוהגים בני ספרד ובני אשכנז, ולמה הכמות שאוכלים יכולה לשנות את הברכה.",
        image: "assets/images/bracha-on-pizza.jpeg",
        audio: "assets/audio/bracha-on-pizza-sfx8.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["pizza", "cheese"],
            question: "מה נוהגים בני ספרד לברך על משולש אחד של פיצה?",
            options: ["המוציא", "מזונות", "שהכל", "'בורא פרי הגבינה' 🍕"],
            answer: 0,
            funny: 3,
            explain: "בני ספרד נוהגים לברך המוציא אפילו על משולש אחד של פיצה.",
            audio: "assets/audio/quiz/bracha-on-pizza-q1-ask-2.mp3",
            cues: [10.33, 12.07, 13.68, 15.23, 16.87],
            audioOk: "assets/audio/quiz/bracha-on-pizza-q1-ok.mp3",
          },
          {
            art: ["pizza", "tap", "baguette"],
            question: "אשכנזי מתכוון לאכול שני משולשי פיצה או יותר. מה הוא מברך?",
            options: ["מזונות, כמו על משולש אחד", "נוטל ידיים ומברך המוציא", "מזונות פעמיים, פעם לכל משולש", "שואל את שליח הפיצה 🛵"],
            answer: 1,
            funny: 3,
            explain: "כשאוכלים כמות שאדם רגיל עושה ממנה ארוחה ושובע, המאפה נחשב כמו לחם: נוטלים ידיים ומברכים המוציא.",
            audio: "assets/audio/quiz/bracha-on-pizza-q2-ask-2.mp3",
            cues: [13.4, 16.54, 19.95, 23.99, 26.52],
            audioOk: "assets/audio/quiz/bracha-on-pizza-q2-ok.mp3",
          },
          {
            art: ["plate", "pizza", "clock"],
            question: "לפי מה קובעים כמה אוכל זו 'ארוחה של ממש'?",
            options: ["לפי גודל הקופסה של הפיצה", "לפי כמה שאני רגיל לאכול", "לפי כמה הבטן שלי מקרקרת 😋", "לפי כמה שאדם ממוצע אוכל בארוחת צהריים או ערב כדי לשבוע"],
            answer: 3,
            funny: 2,
            explain: "לא לפי מה שכל אחד רגיל לאכול, אלא לפי הכמות שאדם ממוצע אוכל בארוחה כדי לשבוע.",
            audio: "assets/audio/quiz/bracha-on-pizza-q3-ask-2.mp3",
            cues: [10.32, 13.34, 15.7, 18.79, 24.22],
            audioOk: "assets/audio/quiz/bracha-on-pizza-q3-ok.mp3",
          },
        ],
      },
      {
        title: "מה מברכים כשרק טועמים?",
        description: "אמא מבקשת מידעני לטעום מהמרק של שבת ולבדוק אם חסר מלח, ובדיוק אז הרב דופק בדלת. צריך לברך על טעימה? מה עושים כשרוצים גם לטעום וגם לבלוע, ומה מברכים כשאוכלים או שותים רק כדי לבלוע משהו שנתקע בגרון?",
        image: "assets/images/bracha-when-tasting.jpeg",
        audio: "assets/audio/bracha-when-tasting-sfx4.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["spoon", "magnifier"],
            question: "טעמתי תבשיל כדי לבדוק אם חסר בו מלח. לא בלעתי, אלא הוצאתי את מה שהכנסתי לפה. האם אני צריך לברך?",
            options: ["כן, מברכים על כל טעימה", "לא צריך לברך", "מברכים רק אם באמת חסר מלח", "מברכים רק אם אמא מסתכלת 👀"],
            answer: 1,
            funny: 3,
            explain: "מי שטועם תבשיל ולא בולע, אלא מוציא את מה שהכניס לפיו, לא צריך לברך.",
            audio: "assets/audio/quiz/bracha-when-tasting-q1-ask.mp3",
            cues: [21.22, 26.75, 28.75, 33.12, 36.93],
            audioOk: "assets/audio/quiz/bracha-when-tasting-q1-ok.mp3",
          },
          {
            art: ["spoon", "cat", "sparkles"],
            question: "אני רוצה לטעום את התבשיל וגם לבלוע. מה הפתרון הפשוט?",
            options: ["לבלוע מהר, בלי לחשוב על כלום", "לברך רק אחרי שגומרים לטעום", "לבקש מהחתול שיטעם במקומי 🐱", "לכוון לפני שמכניסים את המאכל לפה שאני מעוניין לאכול אותו, בלי קשר לטעם שלו, ואז לברך ולבלוע"],
            answer: 3,
            funny: 2,
            explain: "מכוונים לפני שמכניסים את המאכל לפה שמעוניינים לאכול אותו, בלי קשר לטעם שלו. במצב כזה בוודאי שאפשר לברך ולבלוע.",
            audio: "assets/audio/quiz/bracha-when-tasting-q2-ask.mp3",
            cues: [8.47, 11.55, 15.64, 19.61, 29.76],
            audioOk: "assets/audio/quiz/bracha-when-tasting-q2-ok.mp3",
          },
          {
            art: ["tap", "bread", "drop"],
            question: "נתקע לי משהו בגרון, ושתיתי מים רק כדי לבלוע אותו, לא בגלל שהייתי צמא. האם אני צריך לברך על המים?",
            options: ["לא מברכים. במים יש הנאה רק כששותים אותם לצמא", "כן, על המים מברכים תמיד", "מברכים רק אם ממש השתעלתי 😮‍💨", "מברכים רק על הכוס השנייה"],
            answer: 0,
            funny: 2,
            explain: "על מים ששותים לא מצמא, אלא כדי לבלוע משהו שנכנס לגרון, לא מברכים. אבל על משקה שאינו מים, או על דבר מאכל, צריך לברך.",
            audio: "assets/audio/quiz/bracha-when-tasting-q3-ask.mp3",
            cues: [12.23, 17.51, 22.3, 26.32, 29.1],
            audioOk: "assets/audio/quiz/bracha-when-tasting-q3-ok.mp3",
          },
        ],
      },
      {
        title: "מה מברכים על לימון?",
        description: "ידעני פתח דוכן ליד הבית, ובינתיים הקונה היחיד הוא הוא עצמו. כשהרב עובר שם, ידעני שואל: מה מברכים על לימון, ומה משתנה כשמפזרים עליו סוכר? וגם: מה מברכים על פופקורן ועל בננה, ומה עושים כשלא זוכרים אם בירכנו.",
        image: "assets/images/bracha-on-lemon.jpeg",
        audio: "assets/audio/bracha-on-lemon-sfx4.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["lemon", "sparkles"],
            question: "יש לי לימון חמוץ מאוד, שבני אדם לא מסוגלים לאכול אותו בכלל. אני דווקא אוהב אותו. מה מברכים עליו?",
            options: ["בורא פרי העץ", "שהכול נהיה בדברו", "לא מברכים עליו", "מברכים רק אם מצליחים לא לעשות פרצוף חמוץ 🍋"],
            answer: 2,
            funny: 3,
            explain: "על לימון חמוץ מאוד, שבני אדם לא מסוגלים לאכול אותו בכלל, לא מברכים, גם אם לך הוא טעים.",
            audio: "assets/audio/quiz/bracha-on-lemon-q1-ask.mp3",
            cues: [20.8, 23.65, 26.65, 28.71, 34.0],
            audioOk: "assets/audio/quiz/bracha-on-lemon-q1-ok.mp3",
          },
          {
            art: ["popcorn", "fire"],
            question: "מה מברכים על פופקורן?",
            options: ["בורא פרי האדמה", "בורא פרי העץ", "לא מברכים, כי הוא קופץ מהסיר לפני שמספיקים לברך עליו 🍿", "בורא מיני מזונות"],
            answer: 0,
            funny: 2,
            explain: "על פופקורן מברכים בורא פרי האדמה. ומי שבירך שהכול נהיה בדברו, יצא ידי חובה.",
            audio: "assets/audio/quiz/bracha-on-lemon-q2-ask.mp3",
            cues: [8.38, 11.05, 13.28, 19.48, 22.74],
            audioOk: "assets/audio/quiz/bracha-on-lemon-q2-ok.mp3",
          },
          {
            art: ["cake", "magnifier"],
            question: "הייתי באמצע לאכול עוגה, ופתאום לא זכרתי אם בירכתי או לא. מה עושים?",
            options: ["מברכים שוב, ליתר ביטחון", "שואלים את העוגה אם היא זוכרת אם בירכתי עליה או לא 🍰", "מפסיקים מיד לאכול את העוגה", "ממשיכים לאכול, ולא מברכים שוב"],
            answer: 3,
            funny: 1,
            explain: "מי שמסתפק אם בירך או לא, לא מברך שוב, ומותר לו להמשיך לאכול. ואם אפשר לשמוע את הברכה ממישהו אחר, או להרהר אותה בלב, מומלץ לעשות כך.",
            audio: "assets/audio/quiz/bracha-on-lemon-q3-ask.mp3",
            cues: [8.49, 11.36, 16.59, 20.02, 23.41],
            audioOk: "assets/audio/quiz/bracha-on-lemon-q3-ok.mp3",
          },
        ],
      },
      {
        title: "איך אפשר לצאת ידי חובה בברכה של חבר?",
        description: "במסיבה בכיתה ידעני שומע את שמוליק מברך על העוגייה שלו, וחושב שעכשיו הוא יכול לאכול בלי לברך. הרב עוצר אותו רגע לפני הביס ומסביר: מתי יוצאים ידי חובה בברכה של מישהו אחר, אילו ארבעה פרטים צריך להכיר, ומה מיוחד בברכה אחרונה.",
        image: "assets/images/bracha-from-another.jpeg",
        audio: "assets/audio/bracha-from-another-sfx4.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["cookie", "speech"],
            question: "חבר מברך כדי להוציא אותי ידי חובה. האם הוא עצמו צריך לאכול או לשתות?",
            options: ["לא, מספיק שהוא מברך", "כן, הוא צריך לאכול או לשתות גם כן מהדבר שעליו הוא מברך", "רק אם אני משאיר לו משהו 😋", "רק אם הוא רעב מאוד"],
            answer: 1,
            funny: 2,
            explain: "מי שמברך צריך גם הוא לאכול או לשתות מהדבר שעליו הוא מברך. הוא לא יכול לברך רק כדי להוציא את האחר.",
            audio: "assets/audio/quiz/bracha-from-another-q1-ask.mp3",
            cues: [16.08, 19.7, 26.57, 29.92, 32.43],
            audioOk: "assets/audio/quiz/bracha-from-another-q1-ok.mp3",
          },
          {
            art: ["speech", "hourglass"],
            question: "חבר בירך, ואני התחלתי להקשיב רק מאמצע הברכה. האם יצאתי ידי חובה?",
            options: ["כן, העיקר ששמעתי את הסוף", "כן, אם החבר מבטיח לספר לי מה היה בהתחלה 🤝", "לא. יוצאים רק כששומעים את הברכה מתחילתה ועד סופה ועונים אמן", "כן, אם אני עונה אמן בקול רם ממש"],
            answer: 2,
            funny: 1,
            explain: "לא יוצאים ידי חובה בברכה של אדם אחר, אלא אם כן שמענו אותה מתחילתה ועד סופה וענינו אמן.",
            audio: "assets/audio/quiz/bracha-from-another-q2-ask.mp3",
            cues: [10.6, 15.1, 20.78, 27.49, 30.62],
            audioOk: "assets/audio/quiz/bracha-from-another-q2-ok.mp3",
          },
          {
            art: ["cake", "speech", "sparkles"],
            question: "אני לא יודע את הברכה האחרונה בעל פה, ואין לי ברכון. מה עדיף לעשות?",
            options: ["לומר את הברכה יחד עם המברך, מילה במילה", "רק להקשיב ולענות אמן", "לחכות שהברכון יגיע אליי לבד 📖", "לוותר על הברכה"],
            answer: 0,
            funny: 2,
            explain: "בברכה אחרונה, חוץ מברכת המזון, לכתחילה לא יוצאים ידי חובה בשמיעה מאדם אחר. לכן עדיף לומר אותה יחד עם המברך, מילה במילה.",
            audio: "assets/audio/quiz/bracha-from-another-q3-ask.mp3",
            cues: [8.76, 13.25, 17.21, 21.38, 23.67],
            audioOk: "assets/audio/quiz/bracha-from-another-q3-ok.mp3",
          },
        ],
      },
      {
        title: "שומע כעונה",
        description: "בהפסקה שמוליק מברך על העוגיות ומוציא את ידעני ידי חובה, ואז ידעני מגלה בעוגייה נקודות כהות ומתחרט. מותר לו לא לאכול? הרב מסביר מה פירוש 'שומע כעונה', מתי זו ברכה לבטלה, ומה עושים כששוכחים בברכה את המילים 'מלך העולם'.",
        image: "assets/images/shomea-keoneh.jpeg",
        audio: "assets/audio/shomea-keoneh-sfx4.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["speech", "sparkles"],
            question: "מה פירוש הכלל 'שומע כעונה'?",
            options: ["מי ששומע ברכה צריך לברך אותה שוב בעצמו", "מי ששומע שאמא קוראת לו חייב לענות: אני בא! 🏃", "מי ששמע ברכה מחברו והתכוון לצאת ידי חובה, נחשב כאילו בירך בעצמו", "מי ששומע ברכה צריך לענות בקול רם"],
            answer: 2,
            funny: 1,
            explain: "אדם ששמע ברכה מחברו והתכוון לצאת ידי חובה, זה ממש נחשב כאילו הוא עצמו בירך את הברכה.",
            audio: "assets/audio/quiz/shomea-keoneh-q1-ask.mp3",
            cues: [23.92, 29.72, 35.74, 43.35, 47.63],
            audioOk: "assets/audio/quiz/shomea-keoneh-q1-ok.mp3",
          },
          {
            art: ["cookie", "chocolate"],
            question: "חבר בירך על עוגיות והוציא אותי ידי חובה, ועניתי אמן. אחר כך החלטתי לא לאכול. האם יש בזה בעיה?",
            options: ["כן, זו ברכה לבטלה, כי זה נחשב כאילו בירכתי בעצמי", "אין בעיה, תמיד אפשר לחזור בי", "אין בעיה, העוגייה תחכה לי עד מחר 🍪", "הבעיה היא רק שהחבר ייעלב"],
            answer: 0,
            funny: 2,
            explain: "אם ענית אמן אחרי הברכה של החבר, זה נחשב כאילו בירכת בעצמך, ואם לא תאכל, זו תהיה ברכה לבטלה. אבל אם לא ענית אמן, אפשר לחזור בך.",
            audio: "assets/audio/quiz/shomea-keoneh-q2-ask.mp3",
            cues: [12.9, 18.93, 23.06, 27.81, 31.17],
            audioOk: "assets/audio/quiz/shomea-keoneh-q2-ok.mp3",
          },
          {
            art: ["apple", "speech"],
            question: "בירכתי, ובטעות לא הזכרתי את המילים 'מלך העולם'. מה עושים?",
            options: ["לא צריך לעשות כלום, יצאתי ידי חובה", "לוחשים 'מלך העולם' לתפוח 🍎", "אוכלים מהר, לפני שמישהו שם לב", "לא יצאתי ידי חובה, וצריך לחזור ולברך"],
            answer: 3,
            funny: 1,
            explain: "מי שבירך ובטעות לא הזכיר את שם ה', או את המילים 'מלך העולם', לא יצא ידי חובת הברכה, וצריך לחזור ולברך.",
            audio: "assets/audio/quiz/shomea-keoneh-q3-ask.mp3",
            cues: [8.47, 13.43, 17.49, 22.27, 26.6],
            audioOk: "assets/audio/quiz/shomea-keoneh-q3-ok.mp3",
          },
        ],
      },
    ],
  },
  {
    id: "wonders",
    name: "נפלאות הבריאה",
    icon: "🦋",
    color: "#4caf6d",
    type: "audio",
    tagline: "סיורים קוליים בעולם הטבע - בעלי חיים, צמחים ותופעות מדהימות, שמראות איך הכול נברא בחוכמה.",
    episodes: [
      {
        title: "העטלף המופלא",
        description: "איך עטלף מצליח לעוף בלילה, בחשכה מוחלטת, בלי להתנגש בשום דבר? גלו את הסוד המדהים של היונק היחיד בעולם שיכול לעוף.",
        images: ["assets/images/amazing-bat-main.jpeg", "assets/images/amazing-bat.jpeg"],
        audio: "assets/audio/amazing-bat-sfx7.mp3",
      },
      {
        title: "הברווזן",
        description: "בעל חיים עם פרווה של יונק, מקור של ברווז וקרומי שחייה - שמטיל ביצים! הכירו את הברווזן, אחד מבעלי החיים המוזרים והמפתיעים ביותר בעולם.",
        images: ["assets/images/platypus-main.jpeg", "assets/images/platypus.jpeg"],
        audio: "assets/audio/platypus-sfx7.mp3",
      },
      {
        title: "הבונה החכם",
        description: "יצור שכורת עצים שלמים בשיניים שלו, ובונה לעצמו בית בתוך המים. למה דווקא שם? הכירו את הבונה, אחד הבנאים המוכשרים ביותר בטבע.",
        image: "assets/images/wise-builder.jpeg",
        audio: "assets/audio/wise-builder-sfx7.mp3",
      },
      {
        title: "צפרדעי החצים המורעלים",
        description: "צפרדעים קטנטנות, צבעוניות ומבריקות, שנחשבות לבעלי החיים הארסיים ביותר בעולם. למה קוראים להן צפרדעי החצים, ואיך הן הופכות לרעילות כשהן בכלל לא נולדות כך?",
        image: "assets/images/poison-dart-frogs.jpeg",
        audio: "assets/audio/poison-dart-frogs-sfx7.mp3",
      },
      {
        title: "ברלה ברלה צא החוצה",
        description: "חלזונות הים הם לא כמו החלזונות שבגינה: יש ביניהם בכל צבעי הקשת, כאלה שמשנים צורה וזוהרים בחושך, ואפילו כאלה שמצמיחים לעצמם גוף חדש מהראש בלבד!",
        image: "assets/images/berele-come-out.jpeg",
        audio: "assets/audio/berele-come-out-sfx7.mp3",
      },
      {
        title: "איך עף יונק הדבש?",
        description: "ציפור זעירה שמנפנפת בכנפיה עשרות פעמים בשנייה, עפה קדימה, אחורה, לצדדים ואפילו מרחפת במקום, ואוכלת כל יום יותר ממשקל גופה. ויונק הדבש בעצמו קופץ לפרק, אם רק יהיה לו רגע פנוי.",
        image: "assets/images/hummingbird.jpeg",
        audio: "assets/audio/hummingbird-sfx4.mp3",
      },
      {
        title: "התמנון החכם",
        description: "שלושה לבבות, תשעה מוחות, דם כחול, ויכולת להחליף צבע וצורה בשבריר שנייה. מאיפה בא השם תמנון, איך הוא מתחבא כמעט בכל מקום, ומה התמנון עצמו חושב על כל זה?",
        image: "assets/images/octopus.jpeg",
        audio: "assets/audio/octopus-sfx4.mp3",
      },
      {
        title: "שורדים בכל מצב: דובוני המים",
        description: "יצורים באורך מילימטר שנראים כמו דובונים קטנים, אבל שורדים בפסגות ההימלאיה, בקרקעית האוקיינוס, בקור קיצוני, בחום לוהט ואפילו בחלל. ודובון המים בעצמו בא להגיד לכם שזה ממש לא מרשים אותו.",
        image: "assets/images/tardigrades.jpeg",
        audio: "assets/audio/tardigrades-sfx4.mp3",
      },
      {
        title: "המדוזה שלא מתה לעולם",
        description: "כל בעלי החיים נולדים, מתבגרים ובסוף מתים. כמעט כולם. מדוזה זעירה, בגודל חצי סנטימטר, שכשהיא נפצעת או מזדקנת חוזרת להיות צעירה ומתחילה את חייה מחדש. ומתושלח המדוזה מצטרף לפרק כדי לספר על זה בעצמו.",
        image: "assets/images/immortal-jellyfish.jpeg",
        audio: "assets/audio/immortal-jellyfish-sfx4.mp3",
      },
      {
        title: "הדיבור של הדולפינים",
        description: "לכל דולפין יש שריקה משלו, שהיא כמו השם הפרטי שלו. איך הדולפינים מדברים, איך הם יודעים מה יש מסביב בלי להסתכל, ואיך הם תופסים דגים כצוות? ודודו הדולפין בא לומר לכם שלום בשפת הדולפינים.",
        image: "assets/images/dolphins.jpeg",
        audio: "assets/audio/dolphins-sfx4.mp3",
      },
      {
        title: "איך השממית מטיילת על התקרה?",
        description: "לטאה קטנה שאנחנו רואים בבית הולכת על התקרה הפוך ולא נופלת, ומטפסת על קיר כשהיא סוחבת פי שלושים מהמשקל שלה. מה הסוד שבכפות הרגליים שלה, ואיזה דבק המציאו בזכותה? ושמעון השממית מספר בעצמו, מלמעלה.",
        image: "assets/images/gecko.jpeg",
        audio: "assets/audio/gecko-sfx4.mp3",
      },
      {
        title: "מיהו האקסולוטל?",
        description: "יצור מהאגמים של מקסיקו, עם פה שתמיד מחייך, שנשאר ראשן כל החיים. ואם נחתכת לו רגל, צומחת לו רגל חדשה. ואקסל האקסולוטל מצטרף לפרק, אם רק תצליחו להגיד את השם שלו.",
        image: "assets/images/axolotl.jpeg",
        audio: "assets/audio/axolotl-sfx4.mp3",
      },
    ],
  },
  {
    id: "parasha-what",
    name: "מה בפרשה",
    icon: "📜",
    color: "#3aa8e0",
    type: "audio",
    tagline: "סיפור פרשת השבוע בשפה פשוטה וברורה - פרק קצר שאפשר להקשיב לו בדרך לבית הספר.",
    episodes: [
      {
        title: "פרשת בראשית",
        parasha: "בראשית",
        description: "ששת ימי הבריאה, אדם וחווה בגן עדן וסיפור קין והבל - והמסר הגדול של הפרשה על היכולת לבחור בכל יום מחדש.",
        image: "assets/images/parasha-bereishit.jpeg",
        audio: "assets/audio/parasha-bereishit-sfx4.mp3",
      },
      {
        title: "פרשת נח",
        parasha: "נח",
        description: "המבול שכיסה את העולם, תיבת נח ובעלי החיים שנכנסו זוג-זוג, ועד מגדל בבל - ומסר חשוב: גם כשכולם סביבנו הולכים בכיוון מסוים, אנחנו יכולים לבחור בדרך שלנו.",
        image: "assets/images/parasha-noach.jpeg",
        audio: "assets/audio/parasha-noach-sfx4.mp3",
      },
      {
        title: "פרשת לך לך",
        parasha: "לך לך",
        description: "אברהם אבינו עוזב את ביתו ואת כל מה שמכיר, יוצא למסע אל ארץ לא נודעת, ועומד במבחנים קשים - ובסופם זוכה לברית מיוחדת עם השם. מסע של אמונה שמתחיל בשתי מילים: לך לך.",
        image: "assets/images/parasha-lechlecha.jpeg",
        audio: "assets/audio/parasha-lechlecha-sfx4.mp3",
      },
      {
        title: "פרשת וירא",
        parasha: "וירא",
        description: "אברהם אבינו מכניס אורחים בפתח האוהל, מתפלל על סדום, שמח בלידת יצחק ועומד בניסיון העקדה - ומה אנחנו לומדים ממסירות הנפש שלו.",
        image: "assets/images/parasha-vayera.jpeg",
        audio: "assets/audio/parasha-vayera-sfx4.mp3",
      },
      {
        title: "פרשת חיי שרה",
        parasha: "חיי שרה",
        description: "שרה אמנו נפטרת, אברהם אבינו קונה את מערת המכפלה ושולח את אליעזר עבדו לחרן למצוא אישה ליצחק. מה קרה ליד באר המים, ומה אנחנו לומדים מרבקה אמנו, שלא חיכתה שיבקשו ממנה לעזור.",
        image: "assets/images/parasha-chayei-sarah.jpeg",
        audio: "assets/audio/parasha-chayei-sarah-sfx5.mp3",
      },
      {
        title: "פרשת תולדות",
        parasha: "תולדות",
        description: "יעקב ועשו נולדים, ומהר מאוד מתברר כמה הם שונים. נזיד העדשים ומכירת הבכורה, הברכות שיעקב מקבל מיצחק אביו, והבריחה הגדולה לחרן.",
        image: "assets/images/parasha-toldot.jpeg",
        audio: "assets/audio/parasha-toldot-sfx4.mp3",
      },
      {
        title: "פרשת ויצא",
        parasha: "ויצא",
        description: "יעקב בורח מעשו ויוצא לחרן. חלום הסולם, שבע שנים בשביל רחל ותרמית לבן, י\"ב השבטים, הצאן הנקודים והטלואים, והבריחה הביתה עם לבן שרודף אחריו.",
        image: "assets/images/parasha-vayetze.jpeg",
        audio: "assets/audio/parasha-vayetze-sfx4.mp3",
      },
      {
        title: "פרשת וישלח",
        parasha: "וישלח",
        description: "יעקב חוזר לארץ ישראל ונערך לפגישה עם עשו: תפילה, הכנה למלחמה ומתנות. הפגישה שמסתיימת בחיבוק, המעשה בשכם, השם החדש ישראל, ופטירת רחל בדרך אפרתה.",
        image: "assets/images/parasha-vayishlach-v3.jpeg",
        audio: "assets/audio/parasha-vayishlach-sfx4.mp3",
      },
      {
        title: "פרשת וישב",
        parasha: "וישב",
        description: "יוסף וכתונת הפסים, החלומות וקנאת האחים, המכירה למצרים, הניסיון בבית פוטיפר, ובית הסוהר עם שר המשקים ושר האופים. ומה יוסף הצדיק מלמד אותנו על המבחן האמיתי של האדם.",
        image: "assets/images/parasha-vayeshev-v3.jpeg",
        audio: "assets/audio/parasha-vayeshev-sfx4.mp3",
      },
    ],
  },
  {
    id: "parasha-idea",
    name: "רעיון בפרשה",
    icon: "💡",
    color: "#f2c230",
    type: "audio",
    tagline: "רעיון אחד, עמוק ומעשי, שיוצא היישר מתוך פרשת השבוע.",
    episodes: [
      {
        title: "רעיון לפרשת בראשית",
        parasha: "בראשית",
        description: "מה זה אומר שהאדם נברא \"בצלם אלוקים\"? ולמה לכל יהודי, גם הפשוט ביותר, יש כוח עצום להשפיע לטובה על כל העולם - כי כולנו בני מלך.",
        image: "assets/images/parasha-idea-bereishit.jpeg",
        audio: "assets/audio/parasha-idea-bereishit-sfx6.mp3",
        pdf: "assets/pdf/parasha-idea-bereishit.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "רעיון לפרשת נח",
        parasha: "נח",
        description: "למה גם בעלי החיים נשטפו במבול, הרי אין להם בחירה בין טוב לרע? רעיון עמוק על הכוח העצום שיש לבחירות שלנו להשפיע - לטובה ולרעה - על כל מה שסביבנו.",
        image: "assets/images/parasha-idea-noach.jpeg",
        audio: "assets/audio/parasha-idea-noach-sfx6.mp3",
        pdf: "assets/pdf/parasha-idea-noach.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "רעיון לפרשת לך לך",
        parasha: "לך לך",
        description: "אברהם אבינו ולוט עומדים שניהם בפני בחירה. אחד בוחר לפי מה שנראה טוב ונוח, והשני בוחר לפי מה שנכון. איזו בחירה אנחנו עושים בעצמנו, כל יום מחדש?",
        image: "assets/images/parasha-idea-lechlecha.jpeg",
        audio: "assets/audio/parasha-idea-lechlecha-sfx10.mp3",
        pdf: "assets/pdf/parasha-idea-lechlecha.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "רעיון לפרשת וירא",
        parasha: "וירא",
        description: "למה אברהם אבינו מתחיל לבקש על חמישים צדיקים, ולא ישר על עשרה? רעיון על הדרך להגיע רחוק - צעד אחר צעד, עד שגם מה שנראה בלתי אפשרי נעשה אפשרי.",
        image: "assets/images/parasha-idea-vayera.jpeg",
        audio: "assets/audio/parasha-idea-vayera-sfx7.mp3",
        pdf: "assets/pdf/parasha-idea-vayera.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "רעיון לפרשת חיי שרה",
        parasha: "חיי שרה",
        description: "למה ליצחק אסור לצאת מארץ ישראל, ויעקב בנו כן יורד לחרן? רעיון על התפקיד האישי של כל אחד מאיתנו - ולמה לא כדאי לחיות כמו שאחרים חיים.",
        image: "assets/images/parasha-idea-chayei-sarah.jpeg",
        audio: "assets/audio/parasha-idea-chayei-sarah-sfx7.mp3",
        pdf: "assets/pdf/parasha-idea-chayei-sarah.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "רעיון לפרשת ויצא",
        parasha: "ויצא",
        description: "למה דווקא יעקב, איש האמת, פוגש כל חייו שקרים ורמאויות? רעיון על הניסיונות שלנו - ולמה דווקא במקום שהכי קשה לנו, שם אנחנו מגלים כמה כוח יש בתוכנו.",
        image: "assets/images/parasha-idea-vayetze.jpeg",
        audio: "assets/audio/parasha-idea-vayetze-sfx7.mp3",
        pdf: "assets/pdf/parasha-idea-vayetze.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "רעיון לפרשת וישלח",
        parasha: "וישלח",
        description: "עשו אומר \"יש לי רב\", ויעקב אומר \"יש לי כל\". מה ההבדל? ליד שולחן השבת, עם קופסת העוגיות של סבתא, ידעני ואבא מגלים מה הערך האמיתי של הכסף, ואיך שמחים במה שיש.",
        image: "assets/images/parasha-idea-vayishlach-v2.jpeg",
        audio: "assets/audio/parasha-idea-vayishlach-sfx6.mp3",
        pdf: "assets/pdf/parasha-idea-vayishlach.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "רעיון לפרשת וישב",
        parasha: "וישב",
        description: "\"והבור רק, אין בו מים\". אם הבור ריק, למה התורה כותבת גם שאין בו מים? ידעני, שהחליט לא לעשות כלום, לומד מאבא שאין דבר כזה בור ריק, ושמעט אור דוחה הרבה חושך.",
        image: "assets/images/parasha-idea-vayeshev-v2.jpeg",
        audio: "assets/audio/parasha-idea-vayeshev-sfx6.mp3",
        pdf: "assets/pdf/parasha-idea-vayeshev.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "רעיון לפרשת מקץ",
        parasha: "מקץ",
        description: "ידעני ניצח בחידון על פרשת השבוע, ומספר על זה שוב ושוב. אבא מספר לו מה ענה יוסף לפרעה, כשיכול היה להגיד שהוא הכי חכם במצרים: \"בלעדי\", החכמה לא שלי. ומה חנוכה מלמד אותנו על מי שנותן לנו את הכוח להצליח?",
        image: "assets/images/parasha-idea-miketz.jpeg",
        audio: "assets/audio/parasha-idea-miketz-sfx6.mp3",
        pdf: "assets/pdf/parasha-idea-miketz.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
    ],
  },
  {
    id: "enlightenment",
    name: "אור בהשכלה",
    icon: "📚",
    color: "#9b6fd1",
    type: "audio",
    tagline: "ידע כללי ומדע, מוגשים בטוב טעם, כדי להרחיב אופקים בלי לאבד את הזהות.",
    episodes: [
      {
        title: "המצאת הכתב",
        description: "איך שמרו בני האדם על הידע שלהם לפני שהומצא הכתב? מסע מרתק מכתב היתדות של בבל והכתב המצרי הקדום, ועד למקלדת ולמסך של היום.",
        image: "assets/images/invention-of-writing.jpeg",
        audio: "assets/audio/invention-of-writing-sfx5.mp3",
      },
      {
        title: "מסע אל מעמקי האוקינוס",
        description: "צוללת יורדת אל תוך האוקיינוס, האור נעלם וההרפתקה רק מתחילה - הכירו את דג החכאי עם הפנס המסתורי, תולעי-הענק שחיות ליד הרי געש תת-ימיים, ואת המדוזה הענקית עם הזרועות שמגיעות ל-30 מטר.",
        image: "assets/images/ocean-depths-journey.jpeg",
        audio: "assets/audio/ocean-depths-journey-sfx5.mp3",
      },
      {
        title: "איך הטלפון מעביר קולות?",
        description: "מדברים עם חבר בצד השני של העולם, והוא שומע אותנו תוך רגע. המסע המופלא של הקול שלנו: גלי קול, מיקרופון, אותות חשמליים, גלי רדיו ורמקול.",
        image: "assets/images/how-phone-carries-voices.jpeg",
        audio: "assets/audio/how-phone-carries-voices-sfx6.mp3",
      },
      {
        title: "סיפורו של הפלסטיק",
        description: "איך נולד הפלסטיק, למה הוא כבש את העולם, ומה הבעיה הגדולה שהתגלתה אחר כך? מסע מהנפט שבעומק האדמה ועד פח המיחזור, ומה כל אחד מאיתנו יכול לעשות.",
        image: "assets/images/story-of-plastic.jpeg",
        audio: "assets/audio/story-of-plastic-sfx5.mp3",
      },
      {
        title: "מי הזיז את השעון?",
        description: "למה אנחנו מזיזים את השעון פעמיים בשנה? מהנרות של בנג'מין פרנקלין, דרך מלחמת העולם הראשונה ועד שעון הקיץ בישראל - הסיפור של שעה אחת שזזה.",
        image: "assets/images/who-moved-the-clock.jpeg",
        audio: "assets/audio/who-moved-the-clock-sfx6.mp3",
      },
      {
        title: "איך עובדים הטריקים של הקוסמים?",
        description: "קוסם גורם למטבע להיעלם, ואתם שואלים: איך הוא עשה את זה? קסמים הם לא כוחות על-טבעיים, אלא אמנות של אשליה: הסחת דעת, זריזות ידיים וחשיבה יצירתית. ופייבל הקוסם מצטרף לפרק, עם טריקים שלא תמיד מצליחים לו.",
        image: "assets/images/how-magic-tricks-work.jpeg",
        audio: "assets/audio/how-magic-tricks-work-sfx4.mp3",
      },
      {
        title: "סיפורה של נורת החשמל: מאדיסון ועד היום",
        description: "לוחצים על המתג, והחדר מתמלא באור. איך תומס אדיסון הצליח ב-1879 ליצור נורה שדולקת שעות, איך הנורות החליפו את הנרות ואת פנסי הגז, ומה מיוחד בנורות הלד של היום? ולייזר החשמלאי מצטרף לפרק.",
        image: "assets/images/light-bulb-story.jpeg",
        audio: "assets/audio/light-bulb-story-sfx4.mp3",
      },
      {
        title: "המהפכה התעשייתית",
        description: "במשך רוב ההיסטוריה בני האדם יצרו הכול בידיים. ואז, באנגליה, הגיעו נול האריגה, מנועי הקיטור והרכבות, ושינו את הדרך שבה אנשים חיים, עובדים ומייצרים. והרשל החייט, שתופר הכול ביד, מצטרף לפרק.",
        image: "assets/images/industrial-revolution.jpeg",
        audio: "assets/audio/industrial-revolution-sfx4.mp3",
      },
      {
        title: "המצאת המטוס: מהאחים רייט ועד היום",
        description: "מאז ומעולם בני האדם חלמו לעוף. איך שני אחים הצליחו כשכל מי שניסה לפניהם נכשל, כמה זמן נמשכה הטיסה הראשונה, ואיך הגענו למטוסי הסילון? ושמריל העגלון, שכל חייו נסע בעגלה עם שני סוסים, מחליט לטוס בפעם הראשונה.",
        image: "assets/images/airplane-invention.jpeg",
        audio: "assets/audio/airplane-invention-sfx4.mp3",
      },
      {
        title: "המצאות מפתיעות שהתגלו במקרה",
        description: "מה משותף לתרופה חשובה, לצ'יפס, לסלוטייפ ולמיקרוגל? כולם התגלו במקרה: עובש בצלחת של מדען, לקוח שהתלונן שוב ושוב, צבעים שהתקשו לצבוע מכוניות ושוקולד שנמס בכיס. ושמשון הממציא, שאצלו כל יום משהו נשפך או נשרף, עוד מחכה להמצאה הגדולה שלו.",
        image: "assets/images/accidental-inventions.jpeg",
        audio: "assets/audio/accidental-inventions-sfx4.mp3",
      },
      {
        title: "למה האוכל שלנו מתקלקל, ואיך זה מציל את העולם?",
        description: "תפוח שאף אחד לא נגע בו מתקלקל בכל זאת. מי האשמים? ולמה בלי החיידקים והפטריות לא היו יכולים להיות חיים בעולם? ונפתלי החקלאי, ששומר כל קליפה כמו אוצר, מסביר למה הוא בכלל לא אומר איכס.",
        image: "assets/images/food-spoilage-v2.jpeg",
        audio: "assets/audio/food-spoilage-sfx5.mp3",
      },
    ],
  },
  {
    id: "spot-diff",
    name: "מצא את ההבדלים",
    icon: "🔍",
    color: "#f26d7d",
    type: "spot-diff",
    tagline: "משחק תמונות - השוו בין שתי התמונות ומצאו את כל ההבדלים ביניהן.",
    episodes: [
      {
        title: "גן העדן",
        parasha: "בראשית",
        description: "ציור של פרשת בראשית: גן העדן עם עץ התפוחים, הנהר והדגים, החיות, השמש, הירח והכוכבים. השוו בין שתי התמונות ומצאו את 10 ההבדלים. לחצו על \"הצג פתרון\" כדי לראות איפה הם מסתתרים.",
        imageA: "assets/images/spot-diff-bereishit-color-a.jpg",
        imageB: "assets/images/spot-diff-bereishit-color-b.jpg",
        coloringPage: "assets/images/coloring/bereishit.jpg",
        diffCount: 10,
        spots: [
          { x: 91.8, y: 24.9 },
          { x: 54.2, y: 86.1 },
          { x: 6.8, y: 32.6 },
          { x: 50.8, y: 12.8 },
          { x: 63.5, y: 63.3 },
          { x: 91.5, y: 65.3 },
          { x: 33.6, y: 8.2 },
          { x: 61.6, y: 54.7 },
          { x: 43.8, y: 78.4 },
          { x: 24.4, y: 23.3 },
        ],
      },
      {
        title: "תיבת נח והקשת",
        parasha: "נח",
        description: "ציור של פרשת נח: החיות יורדות מהתיבה אל היבשה, וקשת בשמיים. השוו בין שתי התמונות ומצאו את 10 ההבדלים. לחצו על \"הצג פתרון\" כדי לראות איפה הם מסתתרים.",
        imageA: "assets/images/spot-diff-noach-color-a.jpg",
        imageB: "assets/images/spot-diff-noach-color-b.jpg",
        coloringPage: "assets/images/coloring/noach.jpg",
        diffCount: 10,
        spots: [
          { x: 14.4, y: 32.1 },
          { x: 57.5, y: 57.3 },
          { x: 18.2, y: 57.1 },
          { x: 61.7, y: 78.7 },
          { x: 71.0, y: 13.6 },
          { x: 74.0, y: 90.3 },
          { x: 39.8, y: 54.6 },
          { x: 67.2, y: 28.8 },
          { x: 15.5, y: 87.6 },
          { x: 37.0, y: 79.0 },
        ],
      },
      {
        title: "שיירת לך לך",
        parasha: "לך לך",
        description: "ציור של פרשת לך לך: שיירת גמלים בדרך לארץ כנען, אוהלים, באר ומזבח, וכוכבים בשמיים. השוו בין שתי התמונות ומצאו את 10 ההבדלים. לחצו על \"הצג פתרון\" כדי לראות איפה הם מסתתרים.",
        imageA: "assets/images/spot-diff-lechlecha-color-a.jpg",
        imageB: "assets/images/spot-diff-lechlecha-color-b.jpg",
        coloringPage: "assets/images/coloring/lechlecha.jpg",
        diffCount: 10,
        spots: [
          { x: 79.1, y: 18.9 },
          { x: 50.8, y: 67.3 },
          { x: 32.6, y: 62.1 },
          { x: 87.1, y: 55.3 },
          { x: 11.1, y: 72.3 },
          { x: 74.6, y: 76.5 },
          { x: 42.0, y: 17.9 },
          { x: 94.5, y: 6.1 },
          { x: 33.6, y: 93.8 },
          { x: 54.6, y: 51.5 },
        ],
      },
      {
        title: "האוהל של אברהם אבינו",
        parasha: "וירא",
        description: "ציור של פרשת וירא: האוהל של אברהם אבינו, הפתוח לכל הצדדים, מתחת לעץ האשל, שולחן ערוך לאורחים, באר, חמור עם עצים והאיל שנאחז בסבך. השוו בין שתי התמונות ומצאו את 10 ההבדלים. לחצו על \"הצג פתרון\" כדי לראות איפה הם מסתתרים.",
        imageA: "assets/images/spot-diff-vayera-color-a.jpg",
        imageB: "assets/images/spot-diff-vayera-color-b.jpg",
        coloringPage: "assets/images/coloring/vayera.jpg",
        diffCount: 10,
        spots: [
          { x: 4.7, y: 83.0 },
          { x: 83.3, y: 79.1 },
          { x: 93.1, y: 20.4 },
          { x: 62.6, y: 54.7 },
          { x: 79.2, y: 42.2 },
          { x: 91.5, y: 10.6 },
          { x: 68.3, y: 31.0 },
          { x: 55.5, y: 85.5 },
          { x: 75.4, y: 78.6 },
          { x: 66.1, y: 8.5 },
        ],
      },
      {
        title: "הבאר שליד העיר",
        parasha: "חיי שרה",
        description: "ציור של פרשת חיי שרה: הבאר שליד העיר, גמלים שנחים ושותים מהשוקת, כד מים ותיבה עם צמידים, עצי דקל, ובשדה שעל הגבעה מערה. השוו בין שתי התמונות ומצאו את 10 ההבדלים. לחצו על \"הצג פתרון\" כדי לראות איפה הם מסתתרים.",
        imageA: "assets/images/spot-diff-chayei-sarah-color-a.jpg",
        imageB: "assets/images/spot-diff-chayei-sarah-color-b.jpg",
        coloringPage: "assets/images/coloring/chayei-sarah.jpg",
        diffCount: 10,
        spots: [
          { x: 16.4, y: 52.2 },
          { x: 80.0, y: 30.2 },
          { x: 54.9, y: 53.5 },
          { x: 3.8, y: 29.0 },
          { x: 96.6, y: 60.6 },
          { x: 9.5, y: 22.0 },
          { x: 58.8, y: 74.5 },
          { x: 38.7, y: 15.4 },
          { x: 79.8, y: 10.4 },
          { x: 47.1, y: 88.3 },
        ],
      },
      {
        title: "הבאר של הרועים",
        parasha: "ויצא",
        description: "ציור של פרשת ויצא: הבאר שהאבן הגדולה על פיה, צאן נקודים וטלואים ליד השוקת, מקלות מקולפים, אוהלי הרועים, ועל הגבעה גל אבנים עם מצבה וכד שמן. השוו בין שתי התמונות ומצאו את 10 ההבדלים. לחצו על \"הצג פתרון\" כדי לראות איפה הם מסתתרים.",
        imageA: "assets/images/spot-diff-vayetze-color-a.jpg",
        imageB: "assets/images/spot-diff-vayetze-color-b.jpg",
        coloringPage: "assets/images/coloring/vayetze.jpg",
        diffCount: 10,
        spots: [
          { x: 11.0, y: 64.0 },
          { x: 77.5, y: 72.0 },
          { x: 42.8, y: 45.5 },
          { x: 22.1, y: 6.6 },
          { x: 50.9, y: 36.9 },
          { x: 76.2, y: 26.8 },
          { x: 28.5, y: 12.8 },
          { x: 37.1, y: 78.6 },
          { x: 73.5, y: 13.7 },
          { x: 53.4, y: 79.3 },
        ],
      },
      {
        title: "האוהל והשדה",
        parasha: "תולדות",
        description: "ציור של פרשת תולדות: האוהל של יעקב ונזיד העדשים על האש, השדה של יצחק עם אלומות החיטה, בארות המים, שני גדיי עזים, ועל העץ הקשת והאשפה של עשו הצייד. השוו בין שתי התמונות ומצאו את 10 ההבדלים. לחצו על \"הצג פתרון\" כדי לראות איפה הם מסתתרים.",
        imageA: "assets/images/spot-diff-toldot-color-a.jpg",
        imageB: "assets/images/spot-diff-toldot-color-b.jpg",
        coloringPage: "assets/images/coloring/toldot.jpg",
        diffCount: 10,
        spots: [
          { x: 10.7, y: 6.1 },
          { x: 93.0, y: 32.5 },
          { x: 25.6, y: 61.5 },
          { x: 50.5, y: 70.5 },
          { x: 43.2, y: 28.0 },
          { x: 14.6, y: 38.1 },
          { x: 83.1, y: 26.4 },
          { x: 50.1, y: 45.8 },
          { x: 82.3, y: 80.5 },
          { x: 57.2, y: 6.0 },
        ],
      },
      {
        title: "המנחה לעשו",
        parasha: "וישלח",
        description: "ציור של פרשת וישלח: העדרים שיעקב שולח לעשו הולכים ליד נחל יבוק, עדר אחרי עדר ורווח ביניהם: עזים, כבשים, גמלים, פרות וחמורים עם עיר קטן. השמש זורחת, ומעבר לנחל הסוכות למקנה. השוו בין שתי התמונות ומצאו את 10 ההבדלים. לחצו על \"הצג פתרון\" כדי לראות איפה הם מסתתרים.",
        imageA: "assets/images/spot-diff-vayishlach-color-a.jpg",
        imageB: "assets/images/spot-diff-vayishlach-color-b.jpg",
        coloringPage: "assets/images/coloring/vayishlach.jpg",
        diffCount: 10,
        spots: [
          { x: 32.1, y: 18.6 },
          { x: 26.9, y: 72.8 },
          { x: 75.9, y: 58.5 },
          { x: 8.6, y: 29.6 },
          { x: 49.6, y: 90.4 },
          { x: 63.2, y: 35.3 },
          { x: 15.8, y: 46.2 },
          { x: 90.3, y: 36.4 },
          { x: 64.4, y: 11.0 },
          { x: 6.0, y: 63.9 },
        ],
      },
      {
        title: "הבור בשדה",
        parasha: "וישב",
        description: "ציור של פרשת וישב: הבור במדבר, כתונת הפסים של יוסף, חמור עם שק, עץ תמר, צאן ורימונים. השוו בין שתי התמונות ומצאו את 8 ההבדלים. לחצו על \"הצג פתרון\" כדי לראות איפה הם מסתתרים.",
        imageA: "assets/images/spot-diff-vayeshev2-color-a.jpg",
        imageB: "assets/images/spot-diff-vayeshev2-color-b.jpg",
        coloringPage: "assets/images/coloring/vayeshev2.jpg",
        diffCount: 8,
        spots: [
          { x: 35.2, y: 21.9 },
          { x: 25.0, y: 30.5 },
          { x: 48.5, y: 27.4 },
          { x: 84.9, y: 43.9 },
          { x: 56.3, y: 65.6 },
          { x: 31.2, y: 52.7 },
          { x: 77.9, y: 77.5 },
          { x: 50.7, y: 88.1 },
        ],
      },
    ],
  },
  {
    id: "healthy-to-know",
    name: "בריא לדעת",
    icon: "🍎",
    color: "#7cb342",
    type: "audio",
    tagline: "כל מה שכדאי לדעת על הגוף, על התזונה ועל הבריאות - בשפה פשוטה וברורה, כדי לגדול בריאים וחזקים.",
    episodes: [
      {
        title: "חשיבות ארוחת הבוקר",
        description: "למה כדאי לא לדלג על ארוחת הבוקר? איך היא נותנת לגוף ולמוח דלק לכל היום, מה כוללת ארוחת בוקר מאוזנת, ואתגר קטן לשבוע הקרוב.",
        image: "assets/images/healthy-breakfast.jpeg",
        audio: "assets/audio/healthy-breakfast-sfx6.mp3",
      },
      {
        title: "יתרונות הקריאה",
        description: "קריאה מחזקת את המוח, מפתחת דמיון, מרגיעה ואפילו עוזרת להירדם. למה כדאי לקחת ספר בכל יום, ומה אפשר לגלות בין הדפים.",
        image: "assets/images/benefits-of-reading.jpeg",
        audio: "assets/audio/benefits-of-reading-sfx6.mp3",
      },
      {
        title: "בריאות השיניים - למה זה כל כך חשוב?",
        description: "למה חשוב כל כך לצחצח שיניים? מה עושים החיידקים שבפה, איך השיניים משפיעות על הבריאות של כל הגוף, ואילו הרגלים קטנים שומרים על חיוך בריא לאורך שנים.",
        image: "assets/images/teeth-health.jpeg",
        audio: "assets/audio/teeth-health-sfx6.mp3",
      },
      {
        title: "איך חברים עוזרים לנו להיות בריאים?",
        description: "האם ידעתם שחברים טובים עוזרים לנו להיות בריאים, בנפש ובגוף? למה חבר טוב משנה יום לא מוצלח, איך חברות מעודדת אותנו לזוז ולשחק בחוץ, ומה עושים כשרוצים להכיר חברים חדשים.",
        image: "assets/images/friends-keep-us-healthy.jpeg",
        audio: "assets/audio/friends-keep-us-healthy-sfx6.mp3",
      },
      {
        title: "מדיטציה וטכניקות הרגעה",
        description: "ידעני רץ לחוץ: מחר מבחן, אחר כך משחק, והכול בבת אחת. נחום הדייג מושיב אותו על סלע ליד האגם ומלמד אותו מה זו מדיטציה, איך נושמים לאט, ולמה כמה דקות של שקט עושות הבדל גדול.",
        image: "assets/images/meditation-calming-v2.jpeg",
        audio: "assets/audio/meditation-calming-sfx6.mp3",
      },
      {
        title: "הרגלי ישיבה נכונים",
        description: "ידעני מביא למנדל הנגר כיסא \"מקולקל\", כי כואב לו הגב. אבל מתברר שהכיסא בסדר, והישיבה מקולקלת. ארבעה צעדים פשוטים לישיבה נכונה, שמונעת כאבים ושומרת על גב חזק ובריא.",
        image: "assets/images/sitting-habits-v2.jpeg",
        audio: "assets/audio/sitting-habits-sfx6.mp3",
      },
      {
        title: "למה חשוב לשטוף ידיים?",
        description: "ידעני רץ לאכול אחרי משחק בחצר, וטוביה הטבח עוצר אותו. למה ידיים שנראות נקיות מלאות בחיידקים, למה מים לבד לא מספיקים, כמה זמן משפשפים, ומתי חייבים לשטוף.",
        image: "assets/images/hand-washing-v2.jpeg",
        audio: "assets/audio/hand-washing-sfx6.mp3",
      },
      {
        title: "איך לשמור על חום הגוף כשקר?",
        description: "בוקר חורפי, וידעני רועד בדרך לבית הספר. פישל הדוור, שנמצא בחוץ כל היום, מגלה לו איך הגוף מחמם את עצמו, למה עדיף כמה שכבות דקות ממעיל אחד עבה, ולמה כדאי לנשום דרך האף. ומה עושים עם אף אדום?",
        image: "assets/images/keeping-warm.jpeg",
        audio: "assets/audio/keeping-warm-sfx6.mp3",
      },
      {
        title: "יתרונות השינה הטובה",
        description: "ידעני מחליט להישאר ער כל הלילה עם ספר ההרפתקאות החדש שלו, כמו יענקל, שומר הלילה. אבל יענקל מסביר לו מה קורה לגוף ולמוח בזמן השינה, למה מי שישן מספיק כועס פחות וחולה פחות, ואיך נרדמים מהר. וידעני מנסה להיות שומר לילה, רק לדקה אחת.",
        image: "assets/images/good-sleep.jpeg",
        audio: "assets/audio/good-sleep-sfx6.mp3",
      },
    ],
  },
  {
    id: "dream",
    name: "ללמוד לחלום, ללמוד להגשים",
    icon: "🌟",
    color: "#3f6fb5",
    type: "audio",
    tagline: "ידעני והחלום הגדול: סיפור בהמשכים על ילד בן עשר שהחליט לסיים שישה סדרי משנה עד הבר מצווה, ועל הסודות שסבא מלמד אותו בדרך. בסוף כל פרק מחכים לכם מסר קטן, אתגר, ושלוש שאלות של סבא. כל חמישה עשר הפרקים כאן, ואחרי הפרק האחרון מחכה לכם הפנקס של ידעני, להדפסה.",
    // ללמוד לחלום, ללמוד להגשים (אברהם, 2026-12-02): מדור משלו, לפני הבדיחות. serial = הפרקים לפי הסדר שבו הם כתובים כאן (פרק 1 ראשון).
    // כל קובץ שמע הוא הפרק ואחריו הסיומת שלו (מסר ואתגר לילדים) עם מנגינת ההזמנות. פרק חדש = בלוק נוסף בסוף, ולעדכן את המספר ב-tagline.
    serial: true,
    episodes: [
      {
        eyebrow: "ידעני והחלום הגדול · פרק 1",
        title: "פרק 1: המתנה של סבא",
        description: "ביום הולדתו העשירי ידעני מקבל מסבא שישה סדרי משנה, ומכריז שיסיים את כולם עד הבר מצווה. כולם צוחקים, ובלילה גם הוא כבר לא מאמין בזה. ואז נופל מתוך הספרים פנקס ישן, ובו הזמנה מסתורית מסבא.",
        image: "assets/images/dream-ch01.jpeg",
        audio: "assets/audio/dream-ch01-sfx7.mp3",
        quiz: [
          {
            host: "sava",
            art: ["cake", "books", "gift"],
            question: "מה הכריז ידעני ליד השולחן, ביום ההולדת העשירי שלו?",
            options: ["שהוא יסדר את החדר שלו כל יום", "שהוא יסיים את כל ששת סדרי המשנה עד הבר מצווה", "שהוא ילמד לרכוב על אופניים", "שהוא יאכל לבד את כל עוגת השוקולד"],
            answer: 1,
            funny: 3,
            explain: "ידעני אמר שהוא יסיים את כל ששת סדרי המשנה, עד הבר מצווה שלו.",
            audio: "assets/audio/quiz/dream-ch01-q1-ask.mp3",
            cues: [10.99, 16.17, 21.63, 24.93, 28.34],
            audioOk: "assets/audio/quiz/dream-ch01-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["thought", "star", "sparkles"],
            question: "נפתלי צחק על ידעני, ובלילה ידעני כבר חשב שהחלום הזה לא בשבילו. מה חשוב לזכור ברגע כזה?",
            options: ["שמי שצוחק עלינו, תמיד צודק", "שעדיף לא לחלום בכלל", "שהשם שם בכל אחד מאיתנו כוח גדול, הרבה יותר ממה שאנחנו חושבים", "שצריך לצחוק על נפתלי בחזרה, אבל יותר חזק"],
            answer: 2,
            funny: 3,
            explain: "בתוך כל אחד ואחת מכם, השם שם כוח גדול מאוד. הרבה יותר גדול ממה שאתם חושבים.",
            audio: "assets/audio/quiz/dream-ch01-q2-ask.mp3",
            cues: [12.32, 16.21, 19.43, 27.31, 31.95],
            audioOk: "assets/audio/quiz/dream-ch01-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["moon", "thought", "zzz"],
            question: "יש לכם חלום, שעוד לא סיפרתם עליו לאף אחד. מה המשימה הקטנה שלכם להלילה?",
            options: ["לספר אותו מחר לכל הכיתה", "לצעוק אותו מהחלון, עד שכל השכנים יתעוררו", "לשכוח ממנו, עד שתהיו גדולים", "ללחוש אותו לעצמכם, לפני השינה"],
            answer: 3,
            funny: 1,
            explain: "הלילה, לפני השינה, לוחשים את החלום. רק לעצמכם. אף אחד לא צריך לשמוע.",
            audio: "assets/audio/quiz/dream-ch01-q3-ask.mp3",
            cues: [11.7, 15.57, 20.3, 24.14, 27.36],
            audioOk: "assets/audio/quiz/dream-ch01-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 2",
        title: "פרק 2: המסננת שבראש",
        description: "אלף פעמים ידעני עבר ליד המכולת של זלמן, ואף פעם לא ראה מה מצויר על השלט. סבא מגלה לו את הסוד הראשון: בראש של כל אחד יש מסננת, ומה שאנחנו מאמינים שהוא שלנו, אנחנו מתחילים לראות.",
        image: "assets/images/dream-ch02.jpeg",
        audio: "assets/audio/dream-ch02-sfx7.mp3",
        quiz: [
          {
            host: "sava",
            art: ["basket", "bread", "magnifier"],
            question: "ידעני עבר ליד המכולת של זלמן אלף פעמים. מה היה מצויר שם על השלט, שהוא אף פעם לא ראה?",
            options: ["פרה", "סל קניות, עם חלה ענקית", "בקבוק", "סבא, אוכל ארטיק"],
            answer: 1,
            funny: 3,
            explain: "סל קניות, שמתוכו מציצה חלה ענקית. וידעני אוהב חלה יותר מכל דבר בעולם.",
            audio: "assets/audio/quiz/dream-ch02-q1-ask.mp3",
            cues: [8.08, 15.28, 18.42, 20.33, 22.6],
            audioOk: "assets/audio/quiz/dream-ch02-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["brain", "eye", "magnifier"],
            question: "מה עושה המסננת שהשם שם לנו בראש?",
            options: ["היא משאירה בפנים את מה שנוגע אלינו, וכל השאר נשפך החוצה", "היא זוכרת כל דבר שראינו אי פעם", "היא מסננת את האטריות של ארוחת הצהריים", "היא עובדת רק כשאנחנו ישנים"],
            answer: 0,
            funny: 2,
            explain: "המסננת משאירה בפנים רק את מה שקשור אלינו. מה שאנחנו מאמינים שהוא שייך אלינו, אנחנו מתחילים לראות.",
            audio: "assets/audio/quiz/dream-ch02-q2-ask.mp3",
            cues: [6.05, 13.61, 18.02, 22.71, 25.88],
            audioOk: "assets/audio/quiz/dream-ch02-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["palette", "crayon", "sparkles"],
            question: "ילד רוצה מאוד ללמוד לצייר יפה, אבל הוא אומר לעצמו: זה לא בשבילי. מה כדאי לו לעשות?",
            options: ["לחכות שמישהו יגלה שהוא צייר", "לצייר רק בחושך, שאף אחד לא יראה", "להגיד בלב: אני מסוגל, ואז לפתוח את העיניים ולחפש הזדמנויות שהשם שולח לו להצליח", "לוותר, כי מי שלא נולד צייר, לא יהיה צייר"],
            answer: 2,
            funny: 1,
            explain: "אומרים בלב: אני מסוגל, ופותחים את העיניים לחפש הזדמנויות שהשם שולח לנו. כבר ציירתם מהזיכרון את הלוגו של תנובה? לכו לבדוק מה באמת יש עליו.",
            audio: "assets/audio/quiz/dream-ch02-q3-ask.mp3",
            cues: [13.37, 16.81, 22.14, 32.4, 37.61],
            audioOk: "assets/audio/quiz/dream-ch02-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 3",
        title: "פרק 3: הצנצנת של סבא",
        description: "איך מאמינים שאני מסוגל? סבא מעמיד על השולחן צנצנת ריקה ומודיע: היום אתה מכין מלפפונים חמוצים, ואני לא מגלה איך. ידעני לומד להשיג ידע: לקרוא, לשאול, ולמצוא את מי שיודע.",
        image: "assets/images/dream-ch03.jpeg",
        audio: "assets/audio/dream-ch03-sfx8.mp3",
        quiz: [
          {
            host: "sava",
            art: ["cucumber", "jar", "sparkles"],
            question: "למה דומה ההרגשה שאומרת: אני מסוגל?",
            options: ["לשריר, שצריך לאמן אותו", "לצנצנת, שצריך לסגור חזק", "לשן חלב, שנופלת מעצמה", "למלפפון, שצריך להחמיץ שבוע שלם"],
            answer: 0,
            funny: 3,
            explain: "ההרגשה של תחושת המסוגלות היא כמו שריר. מאמנים אותה בדברים קטנים, שלא עשינו אף פעם.",
            audio: "assets/audio/quiz/dream-ch03-q1-ask.mp3",
            cues: [10.97, 14.31, 18.15, 21.86, 25.4],
            audioOk: "assets/audio/quiz/dream-ch03-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["books", "speech", "bulb"],
            question: "ידעני לא ידע איך מכינים מלפפונים חמוצים. מה הוא עשה?",
            options: ["הוא ויתר, והלך לשחק", "הוא חיכה שסבא יכין במקומו", "הוא שם את המלפפונים במקפיא, וקיווה לטוב", "הוא קרא בספר, שאל חבר, והגיע אל מי שיודע"],
            answer: 3,
            funny: 2,
            explain: "הדבר הראשון שתחושת מסוגלות צריכה, זה היכולת להשיג ידע. ידעני השיג ידע, כי הוא קרא, הוא שאל, והוא מצא את מי שיודע. תזכרו: הכלי הראשון לתחושת מסוגלות הוא ידע.",
            audio: "assets/audio/quiz/dream-ch03-q2-ask.mp3",
            cues: [8.17, 11.05, 15.48, 20.24, 25.24],
            audioOk: "assets/audio/quiz/dream-ch03-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["salad", "lemon", "knife"],
            question: "איזה דבר מתאים לאתגר של השבוע הזה?",
            options: ["דבר שאתם כבר עושים כל יום", "דבר קטן שלא עשיתם אף פעם, כמו להכין סלט לבד, או לימון כבוש", "דבר מסוכן, לעשות אותו בלי לספר לאבא ואמא", "ללמד את החתול להכין מלפפונים חמוצים"],
            answer: 1,
            funny: 3,
            explain: "בוחרים דבר קטן אחד, שלא עשיתם אף פעם, ועושים אותו. ואם יש בו סכין או אש, עושים אותו רק יחד עם אבא או אמא.",
            audio: "assets/audio/quiz/dream-ch03-q3-ask.mp3",
            cues: [8.29, 11.84, 19.51, 24.29, 28.69],
            audioOk: "assets/audio/quiz/dream-ch03-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 4",
        title: "פרק 4: הספה בקומה השנייה",
        description: "ספה ענקית תקועה במדרגות, ושכן חדש שלא מצליח להזיז אותה. ידעני מגלה שלא צריך לעשות הכול לבד, ושמי שבא לעזור יוצא לפעמים עם תשובה שלא ציפה לה. וגם: מה קרה למלפפונים?",
        image: "assets/images/dream-ch04-b.jpeg",
        audio: "assets/audio/dream-ch04-sfx7.mp3",
        quiz: [
          {
            host: "sava",
            art: ["couch", "question", "sparkles"],
            question: "רבי בנימין ידע איך מרימים ספה. אז מה היה חסר לו?",
            options: ["היה חסר לו עוד ידע", "היו חסרות לו ידיים, כלומר אנשים שיעזרו", "היו חסרות לו עוד ידיים בגוף, כלומר הוא היה צריך לחכות שיצמחו לו עוד חמש ידיים מהבטן", "הייתה חסרה לו מעלית מיוחדת לספות"],
            answer: 1,
            funny: 3,
            explain: "הייתה חסרה לו עזרה. ידעני לא הרים את הספה, הוא אסף את האנשים שהרימו אותה.",
            audio: "assets/audio/quiz/dream-ch04-q1-ask.mp3",
            cues: [9.37, 12.51, 18.01, 26.19, 29.9],
            audioOk: "assets/audio/quiz/dream-ch04-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["jar", "cucumber", "drop"],
            question: "המים בצנצנת של ידעני נהיו לבנים ועכורים. מה התברר בסוף?",
            options: ["שהמלפפונים התקלקלו", "ששלוימי שפך לצנצנת כוס חלב", "שמים עכורים הם בדיוק הסימן שזה מצליח", "שצריך להחליף את המים כל יום"],
            answer: 2,
            funny: 1,
            explain: "מים עכורים הם הסימן שזה מצליח. וידעני קיבל את התשובה הזאת, דווקא כשבא לעזור למישהו אחר.",
            audio: "assets/audio/quiz/dream-ch04-q2-ask.mp3",
            cues: [7.81, 11.04, 15.08, 19.75, 23.07],
            audioOk: "assets/audio/quiz/dream-ch04-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["heart", "speech", "rocket"],
            question: "מה נכון לומר על ילד שמבקש עזרה?",
            options: ["שהוא ילד חלשלוש", "שהוא חייב לכל מי שעזר לו מלפפון חמוץ", "שהוא לא מוכשר מספיק", "שהוא יגיע רחוק יותר ממי שמנסה לעשות הכול לבד"],
            answer: 3,
            funny: 1,
            explain: "מי שיודע לבקש עזרה, מגיע הרבה יותר רחוק. אז השבוע, תבקשו עזרה מאדם אחד, ותעזרו לאדם אחר.",
            audio: "assets/audio/quiz/dream-ch04-q3-ask.mp3",
            cues: [9.44, 12.49, 17.63, 20.71, 25.91],
            audioOk: "assets/audio/quiz/dream-ch04-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 5",
        title: "פרק 5: יום חמישי",
        description: "ידעני וגדי נבחנים על הפרק הראשון מול כל הכיתה, ופתאום כל המילים נעלמות. ידעני מחביא את הספרים של סבא במדף הכי גבוה. אבל אבא שולח אותו עם כיסא שבור אל מנדל הנגר, ושם מחכה מגירה מוזרה מאוד.",
        image: "assets/images/dream-ch05.jpeg",
        audio: "assets/audio/dream-ch05-sfx7.mp3",
        quiz: [
          {
            host: "sava",
            art: ["memo", "school", "question"],
            question: "מה קרה לידעני במבחן, מול כל הכיתה?",
            options: ["הוא ידע את כל הפרק בעל פה", "הוא ענה על הכול בניגון של יום הולדת", "הוא שכח את המשנה השנייה, והמילים פשוט נעלמו לו", "הוא בכלל לא הגיע למבחן"],
            answer: 2,
            funny: 1,
            explain: "המשנה השנייה נעלמה לו מהראש, וכל הכיתה ראתה שזה קרה.",
            audio: "assets/audio/quiz/dream-ch05-q1-ask.mp3",
            cues: [8.67, 12.26, 16.35, 21.12, 24.03],
            audioOk: "assets/audio/quiz/dream-ch05-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["books", "ladder"],
            question: "מה עשה ידעני עם ספרי המשנה, כשחזר הביתה?",
            options: ["הוא החביא אותם במדף הכי גבוה, מאחורי השמיכות של החורף", "הוא ישב ולמד בהם שוב", "הוא נתן אותם לשלוימי במתנה", "הוא אכל אותם, כי הם היו עשויים משוקולד"],
            answer: 0,
            funny: 3,
            explain: "הוא החביא אותם, כי הוא חשב שהם כבר לא בשבילו. בפרק הבא נגלה אם הוא צדק.",
            audio: "assets/audio/quiz/dream-ch05-q2-ask.mp3",
            cues: [6.2, 11.81, 14.32, 18.45, 22.15],
            audioOk: "assets/audio/quiz/dream-ch05-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["cucumber", "heart", "speech"],
            question: "למי לדעתכם קורה, שמשהו לא מצליח לו?",
            options: ["זה קורה רק לילדים קטנים", "זה קורה רק למי שלא מתאמץ", "זה קורה לכולם, גם לגדולים", "זה קורה רק למי שאכל שבעה מלפפונים חמוצים ברצף, בלי לנשום בין לבין"],
            answer: 2,
            funny: 3,
            explain: "זה קורה לכולם. גם לגדולים, וגם לי. ספרו על פעם כזאת לאבא או לאמא, ותבקשו מהם לספר לכם סיפור, שהם ניסו משהו שלא הצליח להם.",
            audio: "assets/audio/quiz/dream-ch05-q3-ask.mp3",
            cues: [10.54, 13.87, 17.08, 20.95, 27.06],
            audioOk: "assets/audio/quiz/dream-ch05-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 6",
        title: "פרק 6: מגירת הכישלונות",
        description: "למה מנדל הנגר שומר מגירה מלאה ברגליים עקומות ובקופסאות שלא נסגרות, וקורא לה האוצר שלו? ומה נשאר לו אחרי שכל הנגרייה נשרפה? ידעני מגלה מה הוא יודע היום שלא ידע לפני המבחן, וחוזר הביתה עם אוצר קטן משלו.",
        image: "assets/images/dream-ch06.jpeg",
        audio: "assets/audio/dream-ch06-sfx7.mp3",
        quiz: [
          {
            host: "sava",
            art: ["hammer", "wood", "gem"],
            question: "מה יש במגירה, שמנדל הנגר קורא לה: האוצר שלי?",
            options: ["מטבעות של זהב", "הכלים הכי יקרים שלו", "סנדוויצ'ים לשבוע שלם", "חתיכות עץ שלא הצליחו לו, ושמהן הוא למד"],
            answer: 3,
            funny: 2,
            explain: "חתיכות עץ שלא הצליחו לו. כל חתיכה כזאת היא מורה שלו.",
            audio: "assets/audio/quiz/dream-ch06-q1-ask.mp3",
            cues: [11.93, 14.74, 17.8, 21.01, 25.82],
            audioOk: "assets/audio/quiz/dream-ch06-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["fire", "brain", "hammer"],
            question: "הנגרייה של מנדל נשרפה, ואחרי שנה הייתה לו נגרייה חדשה, טובה יותר. איך זה קרה?",
            options: ["האש לא יכלה לשרוף את הידע ואת הניסיון, שנמצאים בתוך מנדל", "הוא מצא אוצר מתחת לרצפה", "השכן נתן לו נגרייה שלמה במתנה", "הפטיש של השכן היה פטיש קסמים"],
            answer: 0,
            funny: 3,
            explain: "האש שרפה רק את מה שהיה לו בידיים. ידע וניסיון הם האוצר האמיתי של אדם, ואותם אף אחד לא יכול לקחת.",
            audio: "assets/audio/quiz/dream-ch06-q2-ask.mp3",
            cues: [10.46, 17.48, 22.4, 26.86, 30.51],
            audioOk: "assets/audio/quiz/dream-ch06-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["question", "bulb", "cat"],
            question: "משהו לא הצליח לכם. איזו שאלה כדאי לשאול את עצמכם?",
            options: ["מי אשם בזה?", "האם אפשר להאשים את החתול?", "מה אני יודע עכשיו, שלא ידעתי קודם? איזה ידע וניסיון רכשתי?", "למה זה קורה רק לי?"],
            answer: 2,
            funny: 1,
            explain: "שואלים: מה אני יודע עכשיו, שלא ידעתי קודם? כתבו את התשובה על דף, ושמרו אותו במגירה. זה האוצר שלכם.",
            audio: "assets/audio/quiz/dream-ch06-q3-ask.mp3",
            cues: [9.22, 11.86, 15.33, 22.43, 24.98],
            audioOk: "assets/audio/quiz/dream-ch06-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 7",
        title: "פרק 7: מרוץ המשוכות",
        description: "ידעני בטוח שמעכשיו הוא כבר לא ייכשל אף פעם. אבא לוקח אותו מוקדם בבוקר למסלול ריצה מלא בגדרות לבנות, ומגלה לו מה עושים כשנופלים. וביום חמישי ידעני מרים את היד, ומבקש דבר שאף אחד בכיתה לא ציפה לו.",
        image: "assets/images/dream-ch07-b.jpeg",
        audio: "assets/audio/dream-ch07-sfx6.mp3",
        quiz: [
          {
            host: "sava",
            art: ["shoe", "trophy"],
            question: "מה הסביר אבא לידעני על המשוכות שבמסלול?",
            options: ["שמישהו שם אותן שם בטעות", "שהן לא חוסמות את המסלול, הן בעצמן המסלול", "שצריך לעקוף אותן מהצד", "שהן שם כדי שהרצים יוכלו לשבת ולנוח"],
            answer: 1,
            funny: 3,
            explain: "המשוכות לא חוסמות את המסלול. הן בעצמן המסלול.",
            audio: "assets/audio/quiz/dream-ch07-q1-ask.mp3",
            cues: [12.5, 15.86, 20.98, 24.5, 28.2],
            audioOk: "assets/audio/quiz/dream-ch07-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["shoe", "stopwatch", "trophy"],
            question: "מה עושה רץ אמיתי, כשהוא מגיע אל המשוכה?",
            options: ["הוא נעצר ונעלב, וצועק: מי שם את זה פה?", "הוא מבקש מהמשוכה לזוז הצידה, בנימוס", "הוא לא מופתע. הוא קופץ, וממשיך", "הוא חוזר הביתה"],
            answer: 2,
            funny: 1,
            explain: "רץ אמיתי יודע מראש שיש משוכות. הוא לא מופתע. הוא מגיע, קופץ, וממשיך. וגם אנחנו צריכים לדעת שיהיו לנו מכשולים בחיים, ואתגרים שנצטרך לגבור עליהם.",
            audio: "assets/audio/quiz/dream-ch07-q2-ask.mp3",
            cues: [7.17, 12.27, 16.64, 20.57, 22.5],
            audioOk: "assets/audio/quiz/dream-ch07-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["bicycle", "shoe", "sparkles"],
            question: "ניסיתם לרכוב על אופניים בלי גלגלי עזר, ונפלתם. מה אתם צריכים להגיד לעצמכם?",
            options: ["אני לא יכול", "מהיום אני נוסע רק באוטובוס", "האופניים האלה מקולקלים", "זאת רק משוכה, ננסה שוב"],
            answer: 3,
            funny: 1,
            explain: "אומרים בקול: זאת רק משוכה, ואחר כך קופצים. אז השבוע, נסו שוב דבר אחד שהפסקתם לנסות בעבר.",
            audio: "assets/audio/quiz/dream-ch07-q3-ask.mp3",
            cues: [12.03, 15.05, 18.55, 21.73, 25.38],
            audioOk: "assets/audio/quiz/dream-ch07-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 8",
        title: "פרק 8: השמיים הם הגבול",
        description: "על הגג, מתחת לכוכב הראשון, סבא מוציא דף משבצות ומפתיע את ידעני: החלום שלך קטן מדי. למה ההתחלה תמיד איטית, מי צייר לנו את המשבצות, ומה ידעני באמת רוצה להיות כשיגדל?",
        image: "assets/images/dream-ch08.jpeg",
        audio: "assets/audio/dream-ch08-sfx5.mp3",
        quiz: [
          {
            host: "sava",
            art: ["books", "calendar", "rocket"],
            question: "הפרק הראשון לקח לידעני שבועיים, השני חמישה ימים, והשלישי שלושה ימים. מה לומדים מזה?",
            options: ["שהפרקים נעשו קצרים יותר", "שככל שלומדים יותר, מסוגלים ללמוד יותר", "שהשעון של ידעני מקולקל", "שידעני התחיל לדלג"],
            answer: 1,
            funny: 2,
            explain: "ככל שלומדים יותר, מסוגלים ללמוד יותר. ולכן אף אחד לא יכול לדעת מראש, כמה רחוק הוא יגיע.",
            audio: "assets/audio/quiz/dream-ch08-q1-ask.mp3",
            cues: [15.64, 18.78, 23.96, 27.53, 30.02],
            audioOk: "assets/audio/quiz/dream-ch08-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["star", "telescope", "moon"],
            question: "למה החלום של ידעני היה קטן מדי?",
            options: ["כי לסיים שישה סדרי משנה זה קלי קלות", "כי ידעני עוד קטן מדי", "כי חלום צריך כוכב רחוק, שממשיך גם אחרי שמגשימים את החלום הקטן", "כי רציתי שהוא ילמד גם לבשל"],
            answer: 2,
            funny: 3,
            explain: "חלום צריך כוכב רחוק. ושישה סדרי משנה הם התחנה הגדולה הראשונה, בדרך אל הכוכב הזה.",
            audio: "assets/audio/quiz/dream-ch08-q2-ask.mp3",
            cues: [8.47, 13.06, 16.41, 24.75, 28.12],
            audioOk: "assets/audio/quiz/dream-ch08-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["books", "ladder", "star"],
            question: "אומרים שהשמיים הם הגבול. ומה מגביה את השמיים?",
            options: ["סולם ארוך מאוד מאוד", "לעשות מה שכולם עושים", "לישון הרבה", "ספרים, שקוראים מהכריכה עד הכריכה"],
            answer: 3,
            funny: 0,
            explain: "ספרים מגביהים את השמיים. אז תבחרו השבוע ספר אחד טוב, ותקראו אותו. ואל תשכחו את הפתק על החלום שלכם.",
            audio: "assets/audio/quiz/dream-ch08-q3-ask.mp3",
            cues: [7.12, 10.85, 14.03, 16.72, 20.4],
            audioOk: "assets/audio/quiz/dream-ch08-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 9",
        title: "פרק 9: הסוכרייה שעל השולחן",
        description: "רבי שמחה מניח סוכריית טופי על כל שולחן ויוצא מהכיתה. מי שיחכה ולא ייגע בה, יקבל שתיים. ידעני מגלה איך מחכים בלי להשתגע, ומה הקשר בין הסוכרייה לבין הכדור שמחכה לו כל יום בחצר.",
        image: "assets/images/dream-ch09-b.jpeg",
        audio: "assets/audio/dream-ch09-sfx5.mp3",
        quiz: [
          {
            host: "sava",
            art: ["lollipop", "candy", "clock"],
            question: "מה הבטיח הרב שמחה לילד שיחכה, ולא ייגע בסוכרייה?",
            options: ["סוכרייה שנייה", "הפסקה ארוכה במיוחד", "שק שלם של סוכריות, ורופא שיניים במתנה", "ציון טוב בתעודה"],
            answer: 0,
            funny: 2,
            explain: "מי שחיכה, קיבל סוכרייה שנייה. אבל זה בכלל לא היה שיעור על סוכריות. זה היה שיעור על הכוח לחכות.",
            audio: "assets/audio/quiz/dream-ch09-q1-ask.mp3",
            cues: [11.53, 13.39, 17.51, 22.65, 24.97],
            audioOk: "assets/audio/quiz/dream-ch09-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["lollipop", "eye", "hourglass"],
            question: "איך הצליחו הילדים שחיכו?",
            options: ["הם בהו בסוכרייה כל הזמן", "הם ליקקו רק את הנייר", "הם ביקשו מהסוכרייה שתפסיק להסתכל עליהם", "הם הזיזו אותה מהעיניים, וחשבו על משהו אחר"],
            answer: 3,
            funny: 2,
            explain: "חכם הוא לא מי שנלחם בסוכרייה כל הזמן. חכם הוא מי שמזיז אותה מהעיניים.",
            audio: "assets/audio/quiz/dream-ch09-q2-ask.mp3",
            cues: [6.24, 9.66, 12.83, 17.2, 21.44],
            audioOk: "assets/audio/quiz/dream-ch09-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["clock", "check", "candy"],
            question: "חזרתם הביתה, ואתם רוצים מאוד לשחק. מה אתגר הסוכרייה שלכם?",
            options: ["לשחק מיד, ולשכוח מכל השאר", "לחכות עשר דקות, לעשות קודם דבר אחד חשוב, ורק אחר כך לשחק", "לא לשחק אף פעם", "לאכול סוכרייה אחת כל עשר דקות"],
            answer: 1,
            funny: 3,
            explain: "מחכים עשר דקות, עושים קודם דבר אחד חשוב, ורק אחר כך הכיף. ותבדקו אם הכיף לא יוצא מתוק יותר.",
            audio: "assets/audio/quiz/dream-ch09-q3-ask.mp3",
            cues: [10.41, 14.02, 21.99, 25.23, 29.33],
            audioOk: "assets/audio/quiz/dream-ch09-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 10",
        title: "פרק 10: זה לא הם, זה אני",
        description: "שלוימי תופף על סיר, גדי איחר, וירד גשם. ידעני בטוח שזה באמת לא תלוי בו. רבי שמחה מספר לו סיפור על עצמו, מהשנה הראשונה שלו בתור מלמד, וידעני חוזר הביתה עם משפט אחד חדש ועם מטרייה.",
        image: "assets/images/dream-ch10.jpeg",
        audio: "assets/audio/dream-ch10-sfx5.mp3",
        quiz: [
          {
            host: "sava",
            art: ["rain", "drum", "cucumber"],
            question: "את מי האשים ידעני, כשלא הספיק ללמוד את המשניות שלו?",
            options: ["הוא האשים רק את עצמו", "הוא האשים את שלוימי, את גדי, ואפילו את הגשם", "הוא האשים את המלפפונים החמוצים", "הוא האשים את הרב שמחה"],
            answer: 1,
            funny: 2,
            explain: "את שלוימי שתופף על סיר, את גדי שאיחר, ואפילו את הגשם.",
            audio: "assets/audio/quiz/dream-ch10-q1-ask2.mp3",
            cues: [9.45, 12.75, 16.8, 20.59, 23.08],
            audioOk: "assets/audio/quiz/dream-ch10-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["school", "zzz", "candy"],
            question: "הרב שמחה ראה את אותם ילדים בדיוק, יושבים בשקט אצל המלמד הקבוע. מה הוא הבין?",
            options: ["שהילדים ישבו בשקט כי הם פשוט נרדמו", "שהמלמד הקבוע מחלק סוכריות", "שזה לא היה בגלל הילדים. זה היה תלוי בו", "שהילדים השתנו בחודשיים שהוא לימד אותם"],
            answer: 2,
            funny: 0,
            explain: "הוא הבין שזה לא הם, זה הוא. ומאותו יום הוא הפסיק לחכות שהילדים ישתנו, והתחיל ללמוד בעצמו איך מלמדים.",
            audio: "assets/audio/quiz/dream-ch10-q2-ask.mp3",
            cues: [10.52, 14.7, 18.17, 22.36, 26.16],
            audioOk: "assets/audio/quiz/dream-ch10-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["question", "bulb", "check"],
            question: "האח הקטן שלכם מרעיש, בדיוק כשאתם מכינים שיעורי בית. איזו שאלה אתם צריכים לשאול את עצמכם?",
            options: ["למה הוא תמיד מפריע לי?", "כמה עולה, ואיפה אפשר לקנות, אח חדש ושקט?", "מי אשם בזה שאח שלי כל כך רועש?", "ומה אני יכול לעשות?"],
            answer: 3,
            funny: 1,
            explain: "שואלים: ומה אני יכול לעשות? נסו יום אחד שלם, בלי להאשים אף אחד, ותגלו כמה כוח יש לכם.",
            audio: "assets/audio/quiz/dream-ch10-q3-ask.mp3",
            cues: [12.09, 14.72, 20.93, 26.5, 29.68],
            audioOk: "assets/audio/quiz/dream-ch10-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 11",
        title: "פרק 11: המפה והלווייתן",
        description: "אבא פורש על הרצפה גליל נייר ענקי ומוציא מחשבון. איך מחלקים חלום גבוה לתחנות, כמה משניות צריך ללמוד כל יום, ומה אוכל הלווייתן הכחול, החיה הכי גדולה בעולם, כדי להיות ענק כזה?",
        image: "assets/images/dream-ch11-b.jpeg",
        audio: "assets/audio/dream-ch11-sfx4.mp3",
        quiz: [
          {
            host: "sava",
            art: ["books", "calendar", "hundred"],
            question: "כמה משניות ביום צריך ידעני ללמוד, כדי לסיים עד הבר מצווה?",
            options: ["מאה משניות ביום", "ארבעים משניות ביום", "ארבע משניות ביום", "משנה אחת, אבל ארוכה מאוד מאוד מאוד"],
            answer: 2,
            funny: 3,
            explain: "ארבע משניות ביום, וחזרה על המשניות של אתמול. זה הכול.",
            audio: "assets/audio/quiz/dream-ch11-q1-ask.mp3",
            cues: [18.19, 21.12, 23.59, 26.5, 30.3],
            audioOk: "assets/audio/quiz/dream-ch11-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["whale", "shark", "ship"],
            question: "מה אוכל הלווייתן הכחול, החיה הכי גדולה בעולם?",
            options: ["יצורים זעירים, והמון מהם, כל יום", "כרישים ענקיים", "ספינות קטנות, עם קטשופ", "המון המון סוכריות מרשמלו"],
            answer: 0,
            funny: 2,
            explain: "יצורים זעירים, כל יום, בלי להפסיק. ככה נהיים ענקיים: בהמון ביסים קטנים, יום אחרי יום.",
            audio: "assets/audio/quiz/dream-ch11-q2-ask.mp3",
            cues: [9.49, 14.6, 17.18, 19.93, 23.28],
            audioOk: "assets/audio/quiz/dream-ch11-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["whale", "clock", "check"],
            question: "אתם רוצים להצליח בדבר גדול. מה הדרך הכי טובה?",
            options: ["להשקיע יום אחד ארוך של מאמץ, פעם בחודש", "לבקש מהלווייתן שיעשה את זה במקומכם", "לחכות ליום שיהיה לכם חשק", "חמש דקות, כל יום"],
            answer: 3,
            funny: 1,
            explain: "ביס קטן של חמש דקות, כל יום. ציירו שבע משבצות, וצבעו משבצת אחת בכל יום שעשיתם את הביס שלכם.",
            audio: "assets/audio/quiz/dream-ch11-q3-ask.mp3",
            cues: [8.83, 13.54, 17.67, 21.15, 23.7],
            audioOk: "assets/audio/quiz/dream-ch11-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 12",
        title: "פרק 12: לוח השעם",
        description: "ידעני יודע בדיוק מה צריך לעשות, ובכל זאת הוא דוחה למחר. סבא ואבא לוקחים אותו לנסיעה קצרה, וחוזרים עם לוח שעם, קופסת נעצים ושלוש שאלות לפני השינה. ומה עושים כשפתאום בא פחד?",
        image: "assets/images/dream-ch12.jpeg",
        audio: "assets/audio/dream-ch12-sfx4.mp3",
        quiz: [
          {
            host: "sava",
            art: ["clock", "heart", "question"],
            question: "ידעני ידע בדיוק מה הוא צריך לעשות, ובכל זאת הוא לא עשה. מה היה חסר לו?",
            options: ["היה חסר לו ידע", "היה חסר לו שהחלום יישב עמוק עמוק בפנים", "היה חסר לו עוד זמן", "היה חסר לו עוד שעון מעורר, רועש במיוחד, וששלוימי יקפוץ לו על הבטן"],
            answer: 1,
            funny: 3,
            explain: "לא היה חסר לו ידע. כשהמקום שרוצים להגיע אליו יושב עמוק בפנים, הדרך אליו נוסעת כמעט מעצמה.",
            audio: "assets/audio/quiz/dream-ch12-q1-ask.mp3",
            cues: [14.28, 17.13, 22.12, 25.58, 32.33],
            audioOk: "assets/audio/quiz/dream-ch12-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["pushpin", "moon", "question"],
            question: "מה עשה ידעני כל ערב, לפני השינה?",
            options: ["הוא ספר את המשבצות הלבנות, ונהיה מאוד עצוב", "הוא נעץ נעצים בכרית", "הוא הסתכל על לוח השעם, ושאל את עצמו שלוש שאלות", "הוא למד שמונה משניות"],
            answer: 2,
            funny: 1,
            explain: "הוא הסתכל על הלוח ושאל: איך ארגיש כשאגשים את החלום? איך ישתנו החיים שלי? ואיך אני איראה באותו יום?",
            audio: "assets/audio/quiz/dream-ch12-q2-ask.mp3",
            cues: [5.5, 10.67, 14.26, 20.37, 22.97],
            audioOk: "assets/audio/quiz/dream-ch12-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["thought", "heart", "footprints"],
            question: "אתם מדמיינים את החלום שלכם, ופתאום בא פחד. מה עושים?",
            options: ["נותנים לפחד יד, וממשיכים ללכת", "מוותרים על החלום", "מפחידים את הפחד בחזרה", "עושים כאילו הוא לא שם"],
            answer: 0,
            funny: 2,
            explain: "מותר לפחד. נותנים לפחד יד, וממשיכים ללכת. ציירו את החלום שלכם, ותלו אותו ליד המיטה.",
            audio: "assets/audio/quiz/dream-ch12-q3-ask.mp3",
            cues: [12.32, 16.72, 19.36, 22.96, 26.02],
            audioOk: "assets/audio/quiz/dream-ch12-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 13",
        title: "פרק 13: מי שכבר הלך בדרך",
        description: "אחרי שבועיים של מחלה יש לידעני חוב גדול של משניות, וחמש שיטות שהמציא ולא עבדו. סבא שואל למה להמציא את הגלגל מחדש, ורבי שמחה שולח אותו אל אלחנן, בחור שכבר סיים את כל ששת הסדרים. וגדי מספר שהוא עובר לעיר אחרת.",
        image: "assets/images/dream-ch13-b.jpeg",
        audio: "assets/audio/dream-ch13-sfx4.mp3",
        quiz: [
          {
            host: "sava",
            art: ["wheel", "bulb"],
            question: "ידעני המציא שיטה אחרי שיטה, ושום דבר לא עבד. מה אמרתי לו?",
            options: ["שימציא עוד חמש שיטות", "שיפסיק ללמוד", "שינסה ללמוד בעמידה על רגל אחת", "שלא ממציאים את הגלגל מחדש. מחפשים את מי שכבר הלך בדרך, והגיע"],
            answer: 3,
            funny: 2,
            explain: "לא ממציאים את הגלגל מחדש. מחפשים את מי שכבר הלך בדרך והגיע, ולומדים ממנו.",
            audio: "assets/audio/quiz/dream-ch13-q1-ask.mp3",
            cues: [14.16, 17.42, 19.97, 23.89, 30.03],
            audioOk: "assets/audio/quiz/dream-ch13-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["books", "calendar"],
            question: "איך מחזירים חוב של משניות, לפי אלחנן?",
            options: ["לומדים את הכול ביום אחד", "מוסיפים רק משנה אחת ביום", "מבקשים משלוימי שילמד במקומכם", "מדלגים, ומשלימים בקיץ"],
            answer: 1,
            funny: 2,
            explain: "חוב לא מחזירים בבת אחת. מוסיפים רק משנה אחת ביום, ותוך חודשיים החוב נעלם.",
            audio: "assets/audio/quiz/dream-ch13-q2-ask.mp3",
            cues: [5.67, 9.47, 13.28, 17.33, 19.93],
            audioOk: "assets/audio/quiz/dream-ch13-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["wheel", "speech", "question"],
            question: "אתם רוצים ללמוד משהו ממש טוב. מה הצעד הראשון?",
            options: ["להמציא הכול לבד", "לחכות שהגלגל ימציא את עצמו", "למצוא מישהו שכבר יודע, ולשאול אותו: איך עשית את זה?", "להתבייש בעצמנו, ולא לשאול אף אחד"],
            answer: 2,
            funny: 1,
            explain: "ניגשים אל מי שכבר יודע, ושואלים: איך עשית את זה? ואל תתביישו. אנשים אוהבים מאוד שלומדים מהם.",
            audio: "assets/audio/quiz/dream-ch13-q3-ask.mp3",
            cues: [9.32, 12.32, 16.41, 22.3, 26.14],
            audioOk: "assets/audio/quiz/dream-ch13-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 14",
        title: "פרק 14: הפינה השקטה",
        description: "גדי נסע, מסכת כלאים קשה מדי, וידעני תקוע ולבד. על הגג, מתחת לכוכבים, סבא מגלה לו את הסוד שהוא שמר לסוף, הגדול מכולם. ולמחרת בערב, מישהו דופק על הדלת.",
        image: "assets/images/dream-ch14.jpeg",
        audio: "assets/audio/dream-ch14-sfx4.mp3",
        quiz: [
          {
            host: "sava",
            art: ["star", "ladder", "heart"],
            question: "מהו הסוד השנים עשר, הגדול מכולם?",
            options: ["ללמוד עוד יותר שעות", "לעשות את כל מה שתלוי בנו, ולבקש מהשם שיעזור", "לעלות לגג כל ערב, ולספור כוכבים", "למצוא חברותא חדשה"],
            answer: 1,
            funny: 2,
            explain: "אנחנו עושים את כל מה שתלוי בנו, אבל ההצלחה באה מהשם, ולכן אנחנו צריכים לבקש ממנו.",
            audio: "assets/audio/quiz/dream-ch14-q1-ask.mp3",
            cues: [12.46, 16.09, 22.09, 26.62, 29.02],
            audioOk: "assets/audio/quiz/dream-ch14-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["speech", "phone", "heart"],
            question: "איך מדברים עם השם, בפינה השקטה?",
            options: ["רק במילים ספרותיות במיוחד, או שמגיעות מהתנ\"ך", "רק בטלפון, ורק אחרי שמונה בערב", "רק בקול רם במיוחד", "במילים שלנו, כמו שמדברים עם אבא, או עם חבר טוב"],
            answer: 3,
            funny: 1,
            explain: "במילים שלכם. מספרים לו מה אתם רוצים, ומה לא הולך, ומבקשים שיעזור.",
            audio: "assets/audio/quiz/dream-ch14-q2-ask.mp3",
            cues: [6.54, 13.48, 17.88, 21.24, 26.28],
            audioOk: "assets/audio/quiz/dream-ch14-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["door", "couch", "grapes"],
            question: "מי דפק על הדלת של ידעני, ערב אחד אחרי שביקש מהשם עזרה?",
            options: ["רבי בנימין, האיש של הספה", "גדי, שחזר מהעיר האחרת", "מלפפון חמוץ ענק", "נפתלי, בן הדוד"],
            answer: 0,
            funny: 2,
            explain: "רבי בנימין, שגדל בין שדות וכרמים. מצאו היום פינה שקטה לשתי דקות, ספרו להשם מה אתם רוצים, ואל תשכחו להגיד גם תודה.",
            audio: "assets/audio/quiz/dream-ch14-q3-ask.mp3",
            cues: [7.89, 11.83, 14.75, 18.61, 20.61],
            audioOk: "assets/audio/quiz/dream-ch14-q3-ok.mp3",
          },
        ],
      },
      {
        eyebrow: "ידעני והחלום הגדול · פרק 15",
        title: "פרק 15: הסיום",
        description: "עברו שלוש שנים, ועל המפה נשארה משבצת אחת לבנה. בערב הבר מצווה בית הכנסת מלא, וכולם שם. ידעני קורא את המשנה האחרונה, וכותב בפנקס את הסוד השלושה עשר. ובסוף הפרק מחכה לכם הפנקס של ידעני, להדפסה.",
        image: "assets/images/dream-ch15-b.jpeg",
        audio: "assets/audio/dream-ch15-sfx4.mp3",
        quiz: [
          {
            host: "sava",
            art: ["books", "trophy", "cucumber"],
            question: "מה אמר ידעני לכולם, בסיום של ששת הסדרים?",
            options: ["הוא אמר שהוא גאון", "שהכול בזכות המלפפונים החמוצים", "שהוא לא גאון. הוא למד ארבע משניות ביום, וביקש מהשם שיעזור", "שזה היה קלי קלות"],
            answer: 2,
            funny: 1,
            explain: "הוא לא גאון. הוא למד ארבע משניות ביום, היו לו מורים וחברים טובים, והוא ביקש מהשם שיעזור.",
            audio: "assets/audio/quiz/dream-ch15-q1-ask.mp3",
            cues: [18.03, 20.91, 25.36, 32.34, 34.71],
            audioOk: "assets/audio/quiz/dream-ch15-q1-ok.mp3",
          },
          {
            host: "sava",
            art: ["cake", "books", "speech"],
            question: "מה ביקש נפתלי מידעני, שלוש שנים אחרי שצחק עליו?",
            options: ["שידעני ילמד אותו איך עושים את זה", "עוד פרוסה של עוגה", "את הפנקס הישן", "את המתכון הסודי של המלפפונים"],
            answer: 0,
            funny: 3,
            explain: "נפתלי אמר: טעיתי. וביקש מידעני שילמד אותו איך עושים את זה.",
            audio: "assets/audio/quiz/dream-ch15-q2-ask.mp3",
            cues: [7.33, 11.78, 14.62, 16.45, 20.04],
            audioOk: "assets/audio/quiz/dream-ch15-q2-ok.mp3",
          },
          {
            host: "sava",
            art: ["star", "rocket", "notebook"],
            question: "מהו הסוד השלושה עשר?",
            options: ["שחלום אחד מספיק לכל החיים", "שאחרי חלום גדול, מגיעה שינה גדולה", "שרק גאונים מגשימים חלומות", "שמי שלמד להגשים חלום אחד, יודע להגשים גם את החלום הבא"],
            answer: 3,
            funny: 1,
            explain: "מי שלמד להגשים חלום אחד, יודע להגשים גם את הבא. ועכשיו תורכם. בחרו חלום אחד, ומחר, עשו את הצעד הקטן הראשון.",
            audio: "assets/audio/quiz/dream-ch15-q3-ask.mp3",
            cues: [7.43, 11.52, 16.49, 20.27, 26.31],
            audioOk: "assets/audio/quiz/dream-ch15-q3-ok.mp3",
          },
        ],
        printable: { href: "assets/pdf/pinkas-yedani-2.pdf", label: "📔 הורידו את הפנקס של ידעני להדפסה" },
      },
    ],
  },
  {
    id: "jokes",
    name: "מלתא דבדיחותא",
    icon: "😂",
    color: "#ffa000",
    type: "audio",
    tagline: "בדיחה טובה לכל המשפחה, עם חיוך גדול בסוף.",
    episodes: [
      {
        title: "נמלה עם כפכפים · קו 53 · הכפית בתה · הכיתה כמו גן חיות · שתי נקניקיות",
        description: "",
        image: "assets/images/jokes/joke-27.jpg",
        audio: "assets/audio/jokes/joke-27.mp3",
        video: "assets/video/jokes/joke-27.mp4",
      },
      {
        title: "השאלה בכיתה · שוב דרכתי על חיפושית · שני אפסים ושמונה",
        description: "",
        image: "assets/images/jokes/joke-26.jpg",
        audio: "assets/audio/jokes/joke-26.mp3",
        video: "assets/video/jokes/joke-26.mp4",
      },
      {
        title: "האויב המר · משחה על המדרגה · הבא בתור",
        description: "",
        image: "assets/images/jokes/joke-25.jpg",
        audio: "assets/audio/jokes/joke-25.mp3",
        video: "assets/video/jokes/joke-25.mp4",
      },
      {
        title: "שמן תינוקות · מתנה ליום הולדת",
        description: "",
        image: "assets/images/jokes/joke-24.jpg",
        audio: "assets/audio/jokes/joke-24.mp3",
        video: "assets/video/jokes/joke-24.mp4",
      },
      {
        title: "צב בלי שריון · גלידה של קמצן · קריית שמונה · אסיר תודה",
        description: "",
        image: "assets/images/jokes/joke-23.jpg",
        audio: "assets/audio/jokes/joke-23.mp3",
        video: "assets/video/jokes/joke-23.mp4",
      },
      {
        title: "הדלת במדבר · השכנה מנופפת · טוב בלישון",
        description: "",
        image: "assets/images/jokes/joke-22.jpg",
        audio: "assets/audio/jokes/joke-22-sfx2.mp3",
        video: "assets/video/jokes/joke-22-sfx2.mp4",
      },
      {
        title: "הרעמים של חנה וברטה · דוד עזר למנחם",
        description: "",
        image: "assets/images/jokes/joke-21.jpg",
        audio: "assets/audio/jokes/joke-21-sfx2.mp3",
        video: "assets/video/jokes/joke-21-sfx2.mp4",
      },
      {
        title: "רק שאלה אחת · הידד לך מרגרינה? · המורה אף פעם לא טועה",
        description: "",
        image: "assets/images/jokes/joke-20.jpg",
        audio: "assets/audio/jokes/joke-20-sfx2.mp3",
        video: "assets/video/jokes/joke-20-sfx2.mp4",
      },
      {
        title: "הרשל'ה והעז · מדבר עם אדם חכם",
        description: "",
        image: "assets/images/jokes/joke-19.jpg",
        audio: "assets/audio/jokes/joke-19-sfx2.mp3",
        video: "assets/video/jokes/joke-19-sfx2.mp4",
      },
      {
        title: "האוזן של ברל · הנחש הקטן",
        description: "",
        image: "assets/images/jokes/joke-18.jpg",
        audio: "assets/audio/jokes/joke-18-sfx2.mp3",
        video: "assets/video/jokes/joke-18-sfx2.mp4",
      },
      {
        title: "משה לא רוצה לקום · קור כלבים",
        description: "",
        image: "assets/images/jokes/joke-17.jpg",
        audio: "assets/audio/jokes/joke-17-sfx2.mp3",
        video: "assets/video/jokes/joke-17-sfx2.mp4",
      },
      {
        title: "בן שמונה, נקודה · דלקת ריאות",
        description: "",
        image: "assets/images/jokes/joke-16.jpg",
        audio: "assets/audio/jokes/joke-16-sfx3.mp3",
        video: "assets/video/jokes/joke-16-sfx3.mp4",
      },
      {
        title: "הפינגווין והשוטר · מה מזג האוויר?",
        description: "",
        image: "assets/images/jokes/joke-15.jpg",
        audio: "assets/audio/jokes/joke-15-sfx3.mp3",
        video: "assets/video/jokes/joke-15-sfx3.mp4",
      },
      {
        title: "שתי כוסות ליד המיטה · הפאזל של הגאונה",
        description: "",
        image: "assets/images/jokes/joke-14.jpg",
        audio: "assets/audio/jokes/joke-14-sfx2.mp3",
        video: "assets/video/jokes/joke-14-sfx2.mp4",
      },
      {
        title: "הפרה הלבנה והפרה השחורה",
        description: "",
        image: "assets/images/jokes/joke-13.jpg",
        audio: "assets/audio/jokes/joke-13-sfx3.mp3",
        video: "assets/video/jokes/joke-13-sfx3.mp4",
      },
      {
        title: "שמעון והזאבים",
        description: "",
        image: "assets/images/jokes/joke-12.jpg",
        audio: "assets/audio/jokes/joke-12-sfx2.mp3",
        video: "assets/video/jokes/joke-12-sfx2.mp4",
      },
      {
        title: "שמונים פלפלים חריפים",
        description: "",
        image: "assets/images/jokes/joke-11.jpg",
        audio: "assets/audio/jokes/joke-11-sfx2.mp3",
        video: "assets/video/jokes/joke-11-sfx2.mp4",
      },
      {
        title: "כרטיסיית ילדים · הנהג שכולם רוצים · זקן וגנב",
        description: "",
        image: "assets/images/jokes/joke-10.jpg",
        audio: "assets/audio/jokes/joke-10.mp3",
        video: "assets/video/jokes/joke-10.mp4",
      },
      {
        title: "האבק בסלון · המחלה של הפרות · נמלות במעלית",
        description: "",
        image: "assets/images/jokes/joke-09.jpg",
        audio: "assets/audio/jokes/joke-09.mp3",
        video: "assets/video/jokes/joke-09.mp4",
      },
      {
        title: "המזגן של הקמצן · השכנים בשתיים בלילה",
        description: "",
        image: "assets/images/jokes/joke-08.jpg",
        audio: "assets/audio/jokes/joke-08.mp3",
        video: "assets/video/jokes/joke-08.mp4",
      },
      {
        title: "שני כיסים · מאז שהייתי גור",
        description: "",
        image: "assets/images/jokes/joke-07.jpg",
        audio: "assets/audio/jokes/joke-07.mp3",
        video: "assets/video/jokes/joke-07.mp4",
      },
      {
        title: "החתול השחור · הזריקה · הנמלה שלקחה ברצינות",
        description: "",
        image: "assets/images/jokes/joke-05.jpg",
        audio: "assets/audio/jokes/joke-05.mp3",
        video: "assets/video/jokes/joke-05.mp4",
      },
      {
        title: "הדיאטה של הרופא · הווייז והחילזון",
        description: "",
        image: "assets/images/jokes/joke-04.jpg",
        audio: "assets/audio/jokes/joke-04.mp3",
        video: "assets/video/jokes/joke-04.mp4",
      },
      {
        title: "הרשלי והמאפייה",
        description: "",
        image: "assets/images/jokes/joke-03.jpg",
        audio: "assets/audio/jokes/joke-03-sfx2.mp3",
        video: "assets/video/jokes/joke-03-sfx2.mp4",
      },
      {
        title: "הפרה שלומדת שפה · האבא הכי נמוך",
        description: "",
        image: "assets/images/jokes/joke-02.jpg",
        audio: "assets/audio/jokes/joke-02.mp3",
        video: "assets/video/jokes/joke-02.mp4",
      },
      {
        title: "אלפי מנשה",
        description: "",
        image: "assets/images/jokes/joke-01.jpg",
        audio: "assets/audio/jokes/joke-01-sfx2.mp3",
        video: "assets/video/jokes/joke-01-sfx2.mp4",
      },
    ],
  },
];

// פרק עם hidden: true לא מוצג באתר (דף הסיפור שלו ב-s/ נשאר, כדי שקישורים שכבר נשלחו ימשיכו לעבוד)
CATEGORIES.forEach((cat) => { cat.episodes = cat.episodes.filter((ep) => !ep.hidden); });

/* ---------------------------------------------------------------
   Utilities
--------------------------------------------------------------- */
function formatTime(sec) {
  if (!isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function safeStorage() {
  try {
    const k = "__zkb_test__";
    localStorage.setItem(k, "1");
    localStorage.removeItem(k);
    return localStorage;
  } catch (e) {
    return null;
  }
}
const storage = safeStorage();

function safeSessionStorage() {
  try {
    const k = "__zkb_test__";
    sessionStorage.setItem(k, "1");
    sessionStorage.removeItem(k);
    return sessionStorage;
  } catch (e) {
    return null;
  }
}
const sessionStore = safeSessionStorage();

/* ---------------------------------------------------------------
   Render: category quick-nav grid
--------------------------------------------------------------- */
function renderCatNav() {
  const grid = document.getElementById("cat-nav-grid");
  grid.innerHTML = CATEGORIES.map(
    (cat) => `
    <a class="cat-pill" href="#cat-${cat.id}">
      <span class="cat-pill__icon" aria-hidden="true" style="background:${cat.color}">${cat.icon}</span>
      <span>
        <span class="cat-pill__title">${cat.name}</span>
        <p class="cat-pill__desc">${cat.episodes.length} תכנים</p>
      </span>
    </a>`
  ).join("");
}

/* ---------------------------------------------------------------
   Render: episode / content cards per type
--------------------------------------------------------------- */
function mediaHTML(cat, ep, idx) {
  const badge = ep.sample ? `<span class="content-card__badge">תוכן לדוגמה</span>` : "";
  // ep.images: [main, thumb] - שני איורים לפרק (בהשראת "אי היהלומים"): הראשי מוצג גדול, השני כתמונה קטנה
  // שמחליפה מקום עם הראשי בלחיצה. ep.image (יחיד) ממשיך לעבוד בדיוק כמו קודם - זה רק תוספת אופציונלית.
  const [main, thumb] = ep.images || (ep.image ? [ep.image] : []);
  if (main) {
    const thumbHTML = thumb
      ? `<button class="content-card__thumb" type="button" data-swap aria-label="החלף לתמונה השנייה">
           <img src="${thumb}" alt="${ep.title}" loading="lazy">
         </button>`
      : "";
    return `
      <div class="content-card__media">
        ${badge}
        <img class="content-card__main-img" src="${main}" alt="${ep.title}" loading="lazy" data-full="${main}">
        ${thumbHTML}
      </div>`;
  }
  return `
      <div class="content-card__media">
        ${badge}
        <div class="cover-placeholder" style="background: linear-gradient(150deg, color-mix(in srgb, ${cat.color} 65%, white), ${cat.color})"><span aria-hidden="true">${cat.icon}</span></div>
      </div>`;
}

// "נגן ברצף" (רוני, 2026-10-08 - בדוי קודם ואושר ב"אי היהלומים", מועבר לכאן):
// בדיוק כמו שם, אבל כל שרשרת מוגבלת למדור שבו היא התחילה (אברהם: "לא יהיה
// רצף של האזנות בין מדור למדור אלא לאפשר רצף של האזנה באותו המדור") - audioIdx/
// audioTotal הם המיקום/הכמות של הפרק בתוך *פרקי האודיו של המדור הזה בלבד*
// (לא כל פרקי המדור - חלקם עשויים להיות "תעלה בקרוב" בלי אודיו כלל).
const CONTINUOUS_CHEVRON_SVG = `<svg class="continuous-dd__chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;

function continuousSelectHTML(ep, audioIdx, audioTotal) {
  const remaining = audioTotal - audioIdx; // פרקי-אודיו מכאן ועד סוף המדור, כולל זה
  if (remaining <= 1) return ""; // הפרק האחרון במדור - אין לאן להמשיך
  const fixedOptions = [2, 3, 5].filter((n) => n < remaining);
  const choices = [{ value: "1", label: "פרק זה בלבד" }]
    .concat(fixedOptions.map((n) => ({ value: String(n), label: `${n} פרקים` })))
    .concat([{ value: "all", label: `כל ${remaining} הפרקים מכאן` }]);
  const items = choices
    .map(
      (c, i) =>
        `<li class="continuous-dd__option${i === 0 ? " is-selected" : ""}" role="option" data-value="${c.value}" aria-selected="${i === 0}" tabindex="-1">${c.label}</li>`
    )
    .join("");
  return `
      <div class="player-continuous">
        <span class="player-continuous__text">נגן ברצף:</span>
        <div class="continuous-dd" data-value="1">
          <button type="button" class="continuous-dd__btn" aria-haspopup="listbox" aria-expanded="false">
            <span class="continuous-dd__value">פרק זה בלבד</span>
            ${CONTINUOUS_CHEVRON_SVG}
          </button>
          <ul class="continuous-dd__list" role="listbox" aria-label="כמה פרקים לנגן ברצף במדור, מתחילים מ${ep.title}" hidden>${items}</ul>
        </div>
      </div>`;
}

function playerHTML(ep, audioIdx, audioTotal) {
  if (ep.audio) {
    return `
      <div class="player-wrap">
        <div class="player" data-src="${ep.audio}">
          <button class="player__btn" type="button" aria-label="הפעל הקראה">▶</button>
          <div class="player__body">
            <input class="player__seek" type="range" min="0" max="100" value="0" step="0.1" aria-label="התקדמות ההקראה">
            <div class="player__times">
              <span class="player__current">0:00</span>
              <span class="player__duration">--:--</span>
            </div>
          </div>
        </div>
        ${continuousSelectHTML(ep, audioIdx, audioTotal)}
      </div>`;
  }
  return `
      <div class="player player--soon">
        <span class="player__soon-icon" aria-hidden="true">🎙️</span>
        <span class="player__soon-label">ההקלטה תעלה בקרוב</span>
      </div>`;
}

// כרטיס "דבר תורה" להדפסה + דיווח-קריאה לכל ילד (מערכת הנקודות, js/points.js) -
// מוצג רק כשלפרק יש pointsItemKey. תיבת הדיווח עצמה נבנית ע"י points.js (לא כאן -
// app.js לא מודע ל-Supabase), רק ה-div הריק עם data-report-item-key מוזרק כאן.
function pdfReportHTML(ep) {
  if (!ep.pointsItemKey) return "";
  const dl = ep.pdf
    ? `<a class="btn btn--outline content-card__pdf-btn" href="${ep.pdf}" target="_blank" download>📄 הורידו את דף "דבר תורה" להדפסה</a>`
    : `<span class="player player--soon"><span class="player__soon-icon" aria-hidden="true">🖨️</span><span class="player__soon-label">דף ה-PDF יעלה בקרוב</span></span>`;
  return `
    <div class="content-card__pdf">
      ${dl}
      <div class="content-card__report" data-report-item-key="${ep.pointsItemKey}"></div>
    </div>`;
}

function audioCardHTML(cat, ep, idx, audioIdx, audioTotal) {
  const reverseClass = idx % 2 === 1 ? " content-card--reverse" : "";
  return `
  <article class="content-card${reverseClass}">
    ${mediaHTML(cat, ep, idx)}
    <div class="content-card__body">
      <span class="content-card__eyebrow">${ep.eyebrow || cat.name}</span>
      <h3 class="content-card__title">${ep.title}</h3>
      ${ep.description ? `<p class="content-card__desc"><strong>על הפרק: </strong>${ep.description}</p>` : ""}
      ${playerHTML(ep, audioIdx, audioTotal)}
      ${ep.quiz ? `<div class="content-card__quiz"><button class="btn btn--primary content-card__quiz-btn" type="button" data-quiz-slug="${storySlug(ep.audio)}">📖 בדוק את עצמך</button></div>` : ""}
      ${shareButtonHTML(cat, ep)}
      ${ep.printable ? `<div class="content-card__pdf"><a class="btn btn--outline content-card__pdf-btn" href="${ep.printable.href}" target="_blank" download>${ep.printable.label}</a></div>` : ""}
      ${pdfReportHTML(ep)}
    </div>
  </article>`;
}

function spotDiffCardHTML(cat, ep, idx) {
  const badge = ep.sample ? `<span class="content-card__badge--inline">תוכן לדוגמה</span>` : "";
  const markers = (ep.spots || [])
    .map((p) => `<span class="spot-card__marker" style="left:${p.x}%; top:${p.y}%"></span>`)
    .join("");
  return `
  <article class="content-card content-card--full spot-card" data-cat-name="${cat.name}">
    <div class="content-card__body">
      <div class="content-card__head-row">
        <span class="content-card__eyebrow">${ep.parasha ? `פרשת ${ep.parasha}` : cat.name}</span>
        ${badge}
      </div>
      <h3 class="content-card__title">${ep.title}</h3>
      <p class="content-card__desc">${ep.description}</p>
      <div class="spot-card__images">
        <div class="spot-card__item">
          <span class="spot-card__label">תמונה א</span>
          <div class="spot-card__frame">
          <img src="${ep.imageA}" alt="תמונה א להשוואה" width="1264" height="848" loading="lazy" decoding="async">
          ${markers}
          </div>
        </div>
        <div class="spot-card__item">
          <span class="spot-card__label">תמונה ב</span>
          <div class="spot-card__frame">
          <img src="${ep.imageB}" alt="תמונה ב להשוואה" width="1264" height="848" loading="lazy" decoding="async">
          ${markers}
          </div>
        </div>
      </div>
      <div class="spot-card__actions">
        <button class="btn btn--primary" type="button" data-spot-toggle>הצג פתרון (${ep.diffCount} הבדלים)</button>
        ${ep.coloringPage ? `<a class="btn btn--outline spot-card__coloring" href="${ep.coloringPage}" download="דף צביעה - ${ep.parasha ? `פרשת ${ep.parasha}` : ep.title}.jpg">🖍️ הורדת דף צביעה</a>` : ""}
      </div>
    </div>
  </article>`;
}

/* ---------------------------------------------------------------
   "שיתוף" on every recording card (Avraham, 2026-10-18): shares this one recording the way the weekly WhatsApp
   message does - the teaser, a listening link to its own page (s/<slug>/) and the group invitation. The text is
   the story page's own (s/index.json -> shareText, written by tools/build_story_pages.mjs from ברלה's files).
   Android: with the episode's picture as a file. iPhone: text only (WhatsApp there drops the text of a shared
   file, and the invitation would be lost). Computer: WhatsApp with the message ready.
--------------------------------------------------------------- */
const STORY_PAGE_BASE = "https://abrahamgersten.github.io/zeh-kara-beemet/s/";

function storySlug(audioPath) {
  const name = audioPath.split("/").pop();
  return name.includes("-sfx") ? name.slice(0, name.lastIndexOf("-sfx")) : name.replace(/\.[^.]+$/, "");
}

function shareButtonHTML(cat, ep) {
  if (!ep.audio) return "";
  const label = cat.id === "tzadikim" ? "שיתוף הסיפור" : cat.serial ? "שיתוף הפרק" : cat.id === "jokes" ? "שיתוף הבדיחה" : "שיתוף ההקלטה";
  // a joke is shared as a video (its picture with its recording, Avraham 2026-11-03): data-share-video
  const video = ep.video ? ` data-share-video="${ep.video}"` : "";
  return `
      <div class="content-card__share">
        <button class="btn btn--outline content-card__share-btn" type="button" data-share-slug="${storySlug(ep.audio)}" data-share-kind="${cat.id === "tzadikim" || cat.serial ? "story" : "recording"}"${video} aria-label="שיתוף בוואטסאפ: ${ep.title}">📤 ${label}</button>
      </div>`;
}

/* The jokes (Avraham, 2026-11-03): the share invitation at the end of a joke only once in 10 jokes played to the end on this
   device (the same count on the joke pages, js/story.js). Without storage (private browsing) the invitation is not shown. */
function zkbJokeInviteDue() {
  try {
    const n = (parseInt(localStorage.getItem("zkb_jokes_finished") || "0", 10) || 0) + 1;
    localStorage.setItem("zkb_jokes_finished", String(n));
    return n % 10 === 0;
  } catch (e) {
    return false;
  }
}

function setupStoryShare() {
  const host = document.getElementById("category-sections");
  if (!host) return;
  let texts = null;
  let statuses = {}; // stories that can also be shared to WhatsApp status (tools/status_shares.json, js/share-sheet.js)
  // Where people share to status from (Avraham, 2026-10-28: the app, the story pages or the bot - bots.html): the app's
  // share sheet is counted like the story pages (log_story_event, js/story.js) under the campaign "app" - "popup" = the
  // invitation after an episode offered the status, "status" = they pressed "share to status". Its status text links
  // with c=app-status, so arrivals from statuses shared in the app are counted apart from the story pages' site-status.
  const STATUS_COUNTER = "https://nuadpewhrhpdgznbbqbs.supabase.co/rest/v1/rpc/log_story_event";
  const STATUS_KEY = "sb_publishable_AcpmlZnxKM4yJxr1OsoSjw_CG6Kt2pz";
  const STATUS_LANG = document.documentElement.lang === "en" ? "en" : "he";
  const appStatus = (slug) => (statuses[slug] ? { ...statuses[slug], text: statuses[slug].text.replace(/([?&]c=)site-status/g, "$1app-status") } : null);
  function statusVisitor() {
    try {
      let v = localStorage.getItem("zkb_story_visitor"); // the same browser number as the story pages (js/story.js)
      if (!v) {
        v = typeof crypto.randomUUID === "function" ? crypto.randomUUID()
          : Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
        localStorage.setItem("zkb_story_visitor", v);
      }
      return v;
    } catch (e) {
      return null;
    }
  }
  function trackStatus(slug, event) {
    // only on the live site, and not Avraham's tests (&t=1, migration 0019)
    if (location.hostname !== "abrahamgersten.github.io" || new URLSearchParams(location.search).get("t") === "1") return;
    try {
      fetch(STATUS_COUNTER, {
        method: "POST",
        keepalive: true,
        headers: { apikey: STATUS_KEY, Authorization: "Bearer " + STATUS_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ p_slug: slug, p_lang: STATUS_LANG, p_event: event, p_visitor: statusVisitor(), p_campaign: "app" }),
      }).catch(() => {});
    } catch (e) {
      // never affects the app
    }
  }
  fetch("s/index.json")
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      const stories = (j && j.stories) || [];
      texts = j ? Object.fromEntries(stories.map((s) => [s.slug, s.shareText])) : null;
      statuses = Object.fromEntries(stories.filter((s) => s.status).map((s) => [s.slug, s.status]));
    })
    .catch(() => {});
  const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function pictureFile(card, slug) {
    const img = card && card.querySelector(".content-card__main-img");
    if (!img || isApple || typeof navigator.canShare !== "function" || typeof File !== "function") return Promise.resolve(null);
    const load = fetch(img.currentSrc || img.src)
      .then((r) => (r.ok ? r.blob() : null))
      .then((blob) => {
        if (!blob) return null;
        const type = blob.type || "image/jpeg";
        const file = new File([blob], slug + (type === "image/png" ? ".png" : ".jpg"), { type });
        return navigator.canShare({ files: [file] }) ? file : null;
      })
      .catch(() => null);
    // the picture is already on screen (and cached); if it is slow, share the text without it
    return Promise.race([load, new Promise((res) => setTimeout(() => res(null), 1500))]);
  }

  // "check yourself" (Avraham, 2026-11-04): the question of the episode, from its card or at its end; after a right
  // answer the dialog offers to share the recording, so the end-of-episode share stays one tap away
  const quizzes = {};
  // up to three questions an episode (2026-11-05): quiz is a list; one question alone still works
  CATEGORIES.forEach((c) => c.episodes.forEach((ep) => { if (ep.quiz && ep.audio) quizzes[storySlug(ep.audio)] = [].concat(ep.quiz); }));
  window.zkbOpenQuiz = (card, autoplay) => {
    const btn = card && card.querySelector("[data-quiz-slug]");
    if (!btn || !window.ZkbQuiz) return;
    const titleEl = card.querySelector(".content-card__title");
    const share = card.querySelector("[data-share-slug]");
    window.ZkbQuiz.open({ title: titleEl ? titleEl.textContent : "", quiz: quizzes[btn.dataset.quizSlug], autoplay,
      onShare: share ? () => share.click() : null });
  };
  host.addEventListener("click", (e) => {
    const q = e.target.closest("[data-quiz-slug]");
    if (q) window.zkbOpenQuiz(q.closest(".content-card"), true);
  });

  // with a status picture: ask first - as a message (below) or to status (js/share-sheet.js)
  host.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-share-slug]");
    if (!btn) return;
    const slug = btn.dataset.shareSlug;
    const card = btn.closest(".content-card");
    if (statuses[slug] && window.ZkbShareSheet) {
      const titleEl = card && card.querySelector(".content-card__title");
      window.ZkbShareSheet.choose({ title: titleEl ? titleEl.textContent : "", slug, status: appStatus(slug), track: (ev) => trackStatus(slug, ev), onMessage: () => shareAsMessage(card, slug) });
      return;
    }
    shareAsMessage(card, slug);
  });

  // the popup at the end of an episode (called by the player): the same two choices, after EVERY playback - Avraham,
  // 2026-10-21: "I want it to pop up after every listen" (no once-per-load, no skipping what was already shared)
  // inRow = the episode was played in "play in a row" (Avraham, 2026-12-03: no questions at the end of each episode,
  // so it keeps playing; only when an episode is played on its own). In a row, also at its last episode, the questions
  // wait on the card's button; the share invite, which makes no sound, still shows.
  window.zkbInviteShare = (playerEl, inRow) => {
    const card = playerEl && playerEl.closest(".content-card");
    const btn = card && card.querySelector("[data-share-slug]");
    if (!btn || !window.ZkbShareSheet) return;
    if (card.closest("#cat-jokes") && !zkbJokeInviteDue()) return; // a joke: once in 10 jokes
    if (!inRow && card.querySelector("[data-quiz-slug]") && window.zkbOpenQuiz) { // Avraham, 2026-11-04: the "check yourself" question
      window.zkbOpenQuiz(card, false);
      return;
    }
    const slug = btn.dataset.shareSlug;
    const titleEl = card.querySelector(".content-card__title");
    if (statuses[slug]) trackStatus(slug, "popup");
    window.ZkbShareSheet.invite({ title: titleEl ? titleEl.textContent : "", slug, status: appStatus(slug), track: (ev) => trackStatus(slug, ev),
      isStory: btn.dataset.shareKind !== "recording", onMessage: () => shareAsMessage(card, slug) });
  };

  async function shareAsMessage(card, slug) {
    const title = card && card.querySelector(".content-card__title") ? card.querySelector(".content-card__title").textContent : "";
    const text = (texts && texts[slug]) || `${title} - זה קרה באמת\n${STORY_PAGE_BASE}${slug}/`;
    const videoBtn = card && card.querySelector("[data-share-video]");
    if (videoBtn && window.ZkbShareSheet && window.ZkbShareSheet.shareVideo) {
      // a joke: the video with his text (js/share-sheet.js). A computer cannot attach it: the text and a listening link.
      const img = card.querySelector(".content-card__main-img");
      window.ZkbShareSheet.shareVideo({ title, slug, video: videoBtn.dataset.shareVideo, poster: img ? img.currentSrc || img.src : "", text,
        onFallback: () => window.open("https://wa.me/?text=" + encodeURIComponent(`${window.ZkbShareSheet.withGroupLink(text)}\n\nלהאזנה לבדיחה: ${STORY_PAGE_BASE}${slug}/`), "_blank", "noopener") });
      return;
    }
    const whatsappUrl = "https://wa.me/?text=" + encodeURIComponent(text);
    if (typeof navigator.share !== "function") {
      window.open(whatsappUrl, "_blank", "noopener");
      return;
    }
    // Avraham 2026-12-02: from his wife's phone the share sent only the picture, without the text and the link. Some
    // Android phones drop the text when a file goes with it, so a message is the text alone (as iPhones always got);
    // WhatsApp shows the episode's picture by itself, from the link.
    for (const data of [{ text }]) {
      try {
        await navigator.share(data);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return; // closed the share menu
      }
    }
    location.href = whatsappUrl;
  }
}

/* ---------------------------------------------------------------
   "חדש מאז הביקור האחרון" (Avraham, 2026-10-23): a small tag on a recording this browser has not seen before - for a
   week, or until it is played (js/progress.js, ZkbNew). The first visit tags nothing.
--------------------------------------------------------------- */
function setupNewTags() {
  if (!window.ZkbNew) return;
  const lang = document.documentElement.lang === "en" ? "en" : "he";
  const buttons = Array.from(document.querySelectorAll("[data-share-slug]"));
  const fresh = window.ZkbNew.check(lang, buttons.map((b) => b.dataset.shareSlug));
  buttons.forEach((b) => {
    if (!fresh.has(b.dataset.shareSlug)) return;
    const media = b.closest(".content-card")?.querySelector(".content-card__media");
    if (media && !media.querySelector(".content-card__new")) {
      media.insertAdjacentHTML("beforeend", '<span class="content-card__new">חדש</span>');
    }
  });
}

/* #ep-<slug> (the link of a "new story" notification): open that episode's card and bring it into view */
function setupEpisodeLink() {
  const go = () => {
    const m = /^#ep-([a-z0-9-]+)$/.exec(location.hash);
    if (!m) return;
    const btn = document.querySelector(`[data-share-slug="${m[1]}"]`);
    const card = btn && btn.closest(".content-card");
    if (!card) return;
    openNiche(card.closest(".niche__body"));
    card.hidden = false;
    card.removeAttribute("data-overflow-card");
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("content-card--flash");
    setTimeout(() => card.classList.remove("content-card--flash"), 2600);
    // pictures above it that finish loading push it down: put it back in view once they have
    setTimeout(() => {
      const r = card.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) card.scrollIntoView({ block: "center" });
    }, 1600);
  };
  setTimeout(go, 300);
  window.addEventListener("hashchange", go);
}

const INITIAL_VISIBLE_EPISODES = 4;
const PARASHA_CATEGORY_IDS = ["parasha-what", "parasha-idea", "spot-diff"];

function renderCategorySections() {
  const host = document.getElementById("category-sections");
  host.innerHTML = CATEGORIES.map((cat) => {
    // הפרק שנוסף אחרון מוצג ראשון, בלי קשר לסדר בו הוא נוסף למערך הנתונים.
    // a serial story (cat.serial, "סיפורים בהמשכים", Avraham 2026-11-11) is listed from chapter 1 on, as written
    let episodesNewestFirst = cat.serial ? [...cat.episodes] : [...cat.episodes].reverse();
    // מדורי הפרשה: הפרשה של השבת הקרובה בראש, ואחריה הבאות בתור (js/parasha-order.js).
    if (PARASHA_CATEGORY_IDS.includes(cat.id) && typeof orderEpisodesByParasha === "function") {
      episodesNewestFirst = orderEpisodesByParasha(episodesNewestFirst);
    }
    const hasSample = cat.episodes.some((ep) => ep.sample);
    const overflowCount = Math.max(0, episodesNewestFirst.length - INITIAL_VISIBLE_EPISODES);
    // רק פרקים עם אודיו בפועל נספרים לצורך "נגן ברצף" - פרק "תעלה בקרוב" לא בר-המשך.
    const audioEpisodes = episodesNewestFirst.filter((ep) => ep.audio);

    const groups = nicheGroups(cat, episodesNewestFirst);
    if (groups) return nicheSectionHTML(cat, groups);
    const cardsHTML = episodesNewestFirst
      .map((ep, idx) => {
        const hiddenAttr = idx >= INITIAL_VISIBLE_EPISODES ? ' hidden data-overflow-card="true"' : "";
        const audioIdx = ep.audio ? audioEpisodes.indexOf(ep) : -1;
        const card = cat.type === "spot-diff" ? spotDiffCardHTML(cat, ep, idx) : audioCardHTML(cat, ep, idx, audioIdx, audioEpisodes.length);
        return card.replace("<article ", `<article${hiddenAttr} `);
      })
      .join("");

    const noteHTML = hasSample
      ? `<span class="category-section__note">🧩 התכנים שלהלן הם דוגמה למבנה בלבד - הם יוחלפו בהקלטות ובתכנים אמיתיים</span>`
      : "";
    const showMoreHTML = overflowCount > 0
      ? showMoreButtonHTML(`cat-${cat.id}`, overflowCount)
      : "";

    return `
    <section class="category-section" id="cat-${cat.id}">
      <div class="category-section__inner">
        <div class="category-section__head">
          <span class="category-section__icon" aria-hidden="true" style="background:${cat.color}">${cat.icon}</span>
          <h2 class="category-section__title">${cat.name}</h2>
        </div>
        <p class="category-section__tagline">${cat.tagline}</p>
        ${noteHTML}
        <div class="cards-list">${cardsHTML}</div>
        ${showMoreHTML}
      </div>
    </section>`;
  }).join("");
}

/* Halachic niches inside a category (Avraham, 2026-11-04): each niche is a folder of its own (2026-11-05: "a tab or a
   library of its own, and when you tap it the episodes of that topic come in"), with its own "show more"; the episodes
   without a niche follow, open, under "עוד שאלות". "Play in a row" goes in this order and opens a folder it plays from. */
function nicheGroups(cat, episodes) {
  if (!cat.niches || !cat.niches.length) return null;
  const groups = cat.niches
    .map((n) => ({ ...n, episodes: episodes.filter((ep) => ep.niche === n.id) }))
    .filter((g) => g.episodes.length);
  const rest = episodes.filter((ep) => !cat.niches.some((n) => n.id === ep.niche));
  if (rest.length) groups.push({ id: "other", name: "עוד שאלות", icon: "💡", episodes: rest });
  return groups;
}

function nicheSectionHTML(cat, groups) {
  const audioEpisodes = groups.flatMap((g) => g.episodes).filter((ep) => ep.audio);
  const groupsHTML = groups.map((g) => {
    const cards = g.episodes.map((ep, idx) => {
      // the chapters of a serial story are all shown once its folder is open
      const hiddenAttr = !cat.serial && idx >= INITIAL_VISIBLE_EPISODES ? ' hidden data-overflow-card="true"' : "";
      const audioIdx = ep.audio ? audioEpisodes.indexOf(ep) : -1;
      return audioCardHTML(cat, ep, idx, audioIdx, audioEpisodes.length).replace("<article ", `<article${hiddenAttr} `);
    }).join("");
    const more = !cat.serial && g.episodes.length > INITIAL_VISIBLE_EPISODES
      ? showMoreButtonHTML(`cat-${cat.id}-${g.id}`, g.episodes.length - INITIAL_VISIBLE_EPISODES)
      : "";
    if (g.id === "other") {
      return `
        <div class="niche" id="cat-${cat.id}-${g.id}">
          <h3 class="niche__title"><span class="niche__icon" aria-hidden="true">${g.icon}</span>${g.name}</h3>
          <div class="cards-list">${cards}</div>
          ${more}
        </div>`;
    }
    const count = g.episodes.length === 1 ? "פרק אחד" : `${g.episodes.length} פרקים`;
    // the folder as an inviting tile (Avraham, 2026-11-05: "bigger and more inviting, maybe with a picture"); its picture is
    // one image of its own (niche.image: "one picture, made from the WhatsApp profile picture"), not a mosaic of the episodes
    const mosaic = g.image ? `<span class="niche__pic" aria-hidden="true"><img src="${g.image}" alt="" width="512" height="512" loading="lazy"></span>` : "";
    return `
        <div class="niche niche--folder${g.theme ? ` niche--${g.theme}` : ""}" id="cat-${cat.id}-${g.id}">
          <h3 class="niche__heading">
            <button class="niche__folder${g.image ? "" : " niche__folder--plain"}" type="button" aria-expanded="false" aria-controls="niche-body-${cat.id}-${g.id}" data-niche-toggle>
              ${mosaic}
              <span class="niche__text">
                <span class="niche__name"><span class="niche__icon" aria-hidden="true">${g.icon}</span>${g.name}</span>
                ${g.blurb ? `<span class="niche__blurb">${g.blurb}</span>` : ""}
                <span class="niche__count">${count}</span>
                ${cat.serial ? `<span class="niche__trail" aria-hidden="true">${g.episodes.map(() => "<i></i>").join("")}</span>` : ""}
                <span class="niche__cta"><span class="niche__cta-open">לפרקים</span><span class="niche__cta-close">סגירה</span><span class="niche__chevron" aria-hidden="true"></span></span>
              </span>
            </button>
          </h3>
          <div class="niche__body" id="niche-body-${cat.id}-${g.id}" hidden>
            <div class="cards-list">${cards}</div>
            ${more}
          </div>
        </div>`;
  }).join("");
  return `
    <section class="category-section" id="cat-${cat.id}">
      <div class="category-section__inner">
        <div class="category-section__head">
          <span class="category-section__icon" aria-hidden="true" style="background:${cat.color}">${cat.icon}</span>
          <h2 class="category-section__title">${cat.name}</h2>
        </div>
        <p class="category-section__tagline">${cat.tagline}</p>
        ${groupsHTML}
      </div>
    </section>`;
}

// opens (or with toggle, flips) the folder of a niche; used by its button, by "play in a row" and by #ep- links
function openNiche(body, toggle) {
  const btn = body && document.querySelector(`[aria-controls="${body.id}"]`);
  if (!btn) return;
  const open = toggle ? body.hidden : true;
  body.hidden = !open;
  btn.setAttribute("aria-expanded", String(open));
}

// "הצג עוד פרקים" (Avraham, 2026-11-17: "much more prominent, and maybe a small animation"): the gold of the site's main
// buttons, with how many episodes are behind it and a down arrow that nudges twice when the button first comes into view
function showMoreButtonHTML(target, n) {
  const text = n === 1 ? "הצג עוד פרק אחד" : `הצג עוד ${n} פרקים`;
  return `<button class="btn category-section__more" type="button" data-show-more="${target}"><span>${text}</span>` +
    `<span class="category-section__more-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false">` +
    `<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>`;
}

function setupShowMore() {
  const host = document.getElementById("category-sections");
  host.addEventListener("click", (e) => {
    const folder = e.target.closest("[data-niche-toggle]");
    if (folder) openNiche(document.getElementById(folder.getAttribute("aria-controls")), true);
  });
  host.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-show-more]");
    if (!btn) return;
    const section = document.getElementById(btn.dataset.showMore);
    const cards = [...section.querySelectorAll('[data-overflow-card="true"]')];
    cards.forEach((card, i) => {
      card.hidden = false;
      card.style.animationDelay = `${Math.min(i, 5) * 60}ms`; // one after another, the first six; the rest together
      card.classList.add("is-revealing");
      const done = (e) => { // only the card's own animation (a badge inside it has its own animationend, which bubbles)
        if (e.target !== card) return;
        card.classList.remove("is-revealing");
        card.style.animationDelay = "";
        card.removeEventListener("animationend", done);
      };
      card.addEventListener("animationend", done);
    });
    btn.remove();
    // the button is gone: keyboard and screen-reader users continue at the first new episode
    if (cards[0]) {
      cards[0].setAttribute("tabindex", "-1");
      cards[0].focus({ preventScroll: true });
    }
  });
  // the arrow nudges twice, once, when a button first comes into view (no endless motion; none with reduced motion, in css)
  if ("IntersectionObserver" in window) {
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-seen");
        seen.unobserve(en.target);
      });
    }, { threshold: 0.8 });
    host.querySelectorAll(".category-section__more").forEach((b) => seen.observe(b));
  }
}

/* ---------------------------------------------------------------
   Image lightbox
--------------------------------------------------------------- */
function setupMediaInteractions() {
  const host = document.getElementById("category-sections");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  host.addEventListener("click", (e) => {
    const swapBtn = e.target.closest("[data-swap]");
    if (swapBtn) {
      const media = swapBtn.closest(".content-card__media");
      const mainImg = media.querySelector(".content-card__main-img");
      const thumbImg = swapBtn.querySelector("img");
      const tmpSrc = mainImg.src;
      mainImg.style.opacity = "0";
      setTimeout(() => {
        mainImg.src = thumbImg.src;
        mainImg.dataset.full = thumbImg.src;
        thumbImg.src = tmpSrc;
        mainImg.style.opacity = "1";
      }, 120);
      return;
    }

    const mainImg = e.target.closest(".content-card__main-img");
    if (mainImg) {
      lightboxImg.src = mainImg.dataset.full || mainImg.src;
      lightboxImg.alt = mainImg.alt;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    }
  });

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}

/* ---------------------------------------------------------------
   Spot-the-difference reveal
--------------------------------------------------------------- */
function setupSpotDiff() {
  const host = document.getElementById("category-sections");
  host.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-spot-toggle]");
    if (!btn) return;
    const card = btn.closest(".spot-card");
    const solved = card.classList.toggle("is-solved");
    btn.textContent = solved
      ? "הסתר פתרון"
      : `הצג פתרון (${card.querySelectorAll(".spot-card__item:first-child .spot-card__marker").length} הבדלים)`;
    if (solved) {
      // the eyebrow shows the parasha (2026-10-21); the usage log keeps the category's own name
      const catEl = card.querySelector(".content-card__eyebrow");
      const titleEl = card.querySelector(".content-card__title");
      window.zkbLogEvent && window.zkbLogEvent("spot_diff_solved", card.dataset.catName || (catEl ? catEl.textContent : null), titleEl ? titleEl.textContent : null);
    }
  });
}

/* ---------------------------------------------------------------
   מעקב-שימוש קליל (ראו js/analytics.js) - קליק על צ'יפ קטגוריה בניווט
   המהיר. לא-חוסם, לא נוגע בניווט (href="#cat-..." ממשיך לעבוד רגיל).
--------------------------------------------------------------- */
function setupCatNavTracking() {
  const grid = document.getElementById("cat-nav-grid");
  if (!grid) return;
  grid.addEventListener("click", (e) => {
    const pill = e.target.closest(".cat-pill");
    if (!pill) return;
    const titleEl = pill.querySelector(".cat-pill__title");
    window.zkbLogEvent && window.zkbLogEvent("category_nav_click", titleEl ? titleEl.textContent : null, null);
  });
}

/* ---------------------------------------------------------------
   Audio players
--------------------------------------------------------------- */
// תפריט נפתח מותאם-אישית ל"נגן ברצף" - זהה במלואו לגרסה שאושרה ונבדקה
// ב"אי היהלומים" (כולל שני תיקונים שאברהם ביקש שם): רשימת ה-<select> הפתוחה
// היא chrome של מערכת ההפעלה שאי-אפשר לעצב, אז זה כפתור+רשימה-צפה שנבנו
// מאפס; וכל כרטיס (.content-card) הוא overflow:hidden (כדי לחתוך את התמונה
// לפי הפינות המעוגלות), שהיה חותך גם רשימה שנפתחת קרוב לתחתית הכרטיס - לכן
// כל רשימה עוברת ל-<body> וממוקמת לפי מיקום הכפתור בפועל על המסך (fixed).
function setupContinuousDropdowns() {
  const entries = Array.from(document.querySelectorAll(".continuous-dd")).map((dd) => {
    const btn = dd.querySelector(".continuous-dd__btn");
    const list = dd.querySelector(".continuous-dd__list");
    document.body.appendChild(list);
    return { dd, btn, list, options: Array.from(list.querySelectorAll(".continuous-dd__option")) };
  });
  const isRtl = document.documentElement.dir === "rtl";

  function positionList(entry) {
    const r = entry.btn.getBoundingClientRect();
    entry.list.style.top = `${r.bottom + 6}px`;
    entry.list.style.minWidth = `${r.width}px`;
    if (isRtl) {
      entry.list.style.right = `${window.innerWidth - r.right}px`;
      entry.list.style.left = "auto";
    } else {
      entry.list.style.left = `${r.left}px`;
      entry.list.style.right = "auto";
    }
  }
  function closeDropdown(entry) {
    entry.list.hidden = true;
    entry.btn.setAttribute("aria-expanded", "false");
  }
  function closeAll(except) {
    entries.forEach((entry) => { if (entry !== except) closeDropdown(entry); });
  }
  function openDropdown(entry) {
    closeAll(entry);
    positionList(entry);
    entry.list.hidden = false;
    entry.btn.setAttribute("aria-expanded", "true");
  }
  function selectOption(entry, li) {
    const valueEl = entry.btn.querySelector(".continuous-dd__value");
    entry.options.forEach((o) => {
      o.classList.toggle("is-selected", o === li);
      o.setAttribute("aria-selected", o === li ? "true" : "false");
    });
    entry.dd.dataset.value = li.dataset.value;
    valueEl.textContent = li.textContent;
  }

  entries.forEach((entry) => {
    const { btn, options } = entry;

    btn.addEventListener("click", () => {
      if (entry.list.hidden) {
        openDropdown(entry);
        (options.find((o) => o.classList.contains("is-selected")) || options[0]).focus();
      } else {
        closeDropdown(entry);
      }
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDropdown(entry);
        (options.find((o) => o.classList.contains("is-selected")) || options[0]).focus();
      }
    });

    options.forEach((li, i) => {
      li.addEventListener("click", () => { selectOption(entry, li); closeDropdown(entry); btn.focus(); });
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectOption(entry, li);
          closeDropdown(entry);
          btn.focus();
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          (options[i + 1] || options[0]).focus();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          (options[i - 1] || options[options.length - 1]).focus();
        } else if (e.key === "Escape") {
          e.preventDefault();
          closeDropdown(entry);
          btn.focus();
        } else if (e.key === "Tab") {
          closeDropdown(entry);
        }
      });
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".continuous-dd") && !e.target.closest(".continuous-dd__list")) closeAll();
  });
  window.addEventListener("scroll", () => closeAll(), { passive: true, capture: true });
  window.addEventListener("resize", () => closeAll());
}

function setupPlayers() {
  const players = Array.from(document.querySelectorAll(".player:not(.player--soon)"));
  // "Play in a row" stays inside the section it started in (Avraham, 2026-10-08) - each episode knows its section's
  // list. Since 2026-10-15 (Avraham: "it plays 2 or 3 in a row and then stops, even if I asked for more" - on this
  // site and on "אי היהלומים"):
  // 1. Only the page's own pause button cancels the chain. Before, any pause cancelled it - a WhatsApp notification
  //    sound, a phone call or the lock screen pauses the media for a moment, the episode carries on, and at its end
  //    the chain was already gone (reproduced: one such pause stopped a 4-episode chain after the first).
  // 2. One media element plays every episode (like a podcast app). With a separate element per episode, a phone
  //    with the screen locked may refuse to start the next one without a tap; switching the file on the element
  //    that is already playing is allowed.
  const audio = new Audio();
  audio.preload = "none";
  // the "check yourself" question (js/quiz.js) stops the episode while it is read, and a chain with it
  window.zkbPauseMain = () => {
    continuousPlan = null;
    if (!audio.paused) audio.pause();
  };
  let active = null; // the episode whose file is loaded in the shared element
  let pendingSeek = 0; // where to start an episode that was resumed or scrubbed before its file loaded
  let continuousPlan = null; // { remaining } while a chain is in progress

  const sectionLists = new Map();
  const episodes = players.map((el) => {
    const section = el.closest(".category-section");
    if (!sectionLists.has(section)) sectionLists.set(section, []);
    const list = sectionLists.get(section);
    const ep = {
      el,
      list,
      pos: 0,
      posInList: list.length,
      src: el.dataset.src,
      btn: el.querySelector(".player__btn"),
      seek: el.querySelector(".player__seek"),
      current: el.querySelector(".player__current"),
      duration: el.querySelector(".player__duration"),
      dd: el.closest(".player-wrap")?.querySelector(".continuous-dd"),
      playLabel: el.querySelector(".player__btn").getAttribute("aria-label"),
      seeking: false,
      loggedPlay: false,
      slug: storySlug(el.dataset.src),
      session: null, // this playback, for the drop-off chart (js/progress.js)
      savedAt: -1,
    };
    list.push(ep);
    return ep;
  });

  // "continue where you stopped" (Avraham, 2026-10-23): the bar and the time show the saved place, and play starts there
  const lang = document.documentElement.lang === "en" ? "en" : "he";
  if (window.ZkbResume) {
    episodes.forEach((ep) => {
      const saved = window.ZkbResume.get(lang, ep.slug);
      if (!saved) return;
      ep.pos = saved.t;
      ep.seek.max = saved.d;
      ep.seek.value = saved.t;
      ep.current.textContent = formatTime(saved.t);
      ep.duration.textContent = formatTime(saved.d);
      ep.el.classList.add("player--resume");
      showPlaying(ep, false);
    });
  }
  function savePlace(ep, force) {
    if (!window.ZkbResume || !ep || !(audio.duration > 0)) return;
    if (!force && Math.abs(audio.currentTime - ep.savedAt) < 5) return;
    ep.savedAt = audio.currentTime;
    window.ZkbResume.set(lang, ep.slug, audio.currentTime, audio.duration);
  }
  function closeSession(ep) {
    if (ep && ep.session) {
      ep.session.flush();
      ep.session = null;
    }
  }
  // leaving the page (or locking it away): keep the place, send the last listening point
  const leave = () => {
    if (!active) return;
    savePlace(active, true);
    if (active.session) active.session.flush();
  };
  window.addEventListener("pagehide", leave);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") leave();
  });

  function showPlaying(ep, playing) {
    ep.btn.textContent = playing ? "⏸" : "▶";
    ep.btn.classList.toggle("is-playing", playing);
    ep.btn.setAttribute("aria-label", playing ? "השהה" : ep.pos > 0 ? "המשך הקראה" : ep.playLabel);
  }

  function load(ep) {
    if (active === ep) return;
    if (active) {
      active.pos = audio.currentTime || active.pos;
      showPlaying(active, false);
      savePlace(active, true);
      closeSession(active);
      release(active);
    }
    active = ep;
    pendingSeek = ep.pos;
    audio.src = ep.ready || ep.src;
  }

  /* "Play in a row" with the screen off (Avraham, 2026-11-23: "it still often stops after a few episodes, especially
     when the screen is off"). Until now the next file started downloading only when the episode ended: with the screen
     off the phone puts a page that plays nothing to sleep within moments, so the download stalled and the row died in
     the silence between two episodes. Now the next episode of a row is downloaded whole WHILE the current one plays
     (the page is awake then) and is started from memory the instant the episode ends: no network, no silence.
     "?row=1": sw.js leaves these requests alone. If the download is not ready in time, the old way (ep.src) is used. */
  function release(ep) {
    if (ep.ready) URL.revokeObjectURL(ep.ready);
    ep.ready = null;
  }
  function prepareNext() {
    if (!continuousPlan || continuousPlan.remaining <= 0 || !active) return;
    const next = active.list[active.posInList + 1];
    if (!next || next.ready || next.fetching || Date.now() - (next.failedAt || 0) < 20000) return;
    next.fetching = true;
    const u = new URL(next.src, document.baseURI);
    u.searchParams.set("row", "1");
    fetch(u.href)
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error("http " + r.status))))
      .then((b) => {
        next.fetching = false;
        next.ready = URL.createObjectURL(/^audio\//.test(b.type) ? b : new Blob([b], { type: "audio/mpeg" }));
      })
      .catch(() => {
        next.fetching = false;
        next.failedAt = Date.now();
      });
  }
  // a row whose next episode the phone refused to start in the background goes on when the page is seen again
  let heldBack = null;
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible" || !heldBack) return;
    const ep = heldBack;
    heldBack = null;
    if (ep === active && audio.paused && continuousPlan) audio.play().catch(() => showPlaying(ep, false));
  });
  // the lock screen's own buttons: play, pause, and the next or previous episode of the section
  if ("mediaSession" in navigator) {
    const on = (action, f) => {
      try {
        navigator.mediaSession.setActionHandler(action, f);
      } catch (e) {
        // an action this phone does not know
      }
    };
    const jump = (d) => {
      if (!active || clip || (window.ZkbGift && window.ZkbGift.active())) return;
      const to = active.list[active.posInList + d];
      if (!to) return;
      to.pos = 0;
      start(to);
    };
    on("play", () => {
      if (active || clip) audio.play().catch(() => {});
    });
    on("pause", () => audio.pause());
    on("nexttrack", () => jump(1));
    on("previoustrack", () => jump(-1));
  }

  function start(ep) {
    if (clip) { // another episode starts while an invitation plays: the invitation is dropped
      clip.ep.seek.disabled = false;
      showPlaying(clip.ep, false);
      clip = null;
    }
    load(ep);
    heldBack = null;
    audio.play().catch((e) => {
      showPlaying(ep, false);
      if (continuousPlan && e && e.name === "NotAllowedError") heldBack = ep;
    });
  }

  /* The gift link's A/B (Avraham, 2026-11-17; js/guest.js decides): his invitation to the subscription is a short
     recording of its own, played on this same element before the gift episode (a) or after it (b). While it plays no
     episode is "active", so the bar, the saved place and the listening measure stay the episode's own. */
  let clip = null; // { kind: "intro" | "outro", ep }
  function playClip(kind, ep, src) {
    if (active) {
      active.pos = audio.currentTime || active.pos;
      showPlaying(active, false);
      savePlace(active, true);
      closeSession(active);
      active = null;
    }
    clip = { kind, ep };
    ep.seek.disabled = true;
    audio.src = src;
    audio.play().catch((e) => {
      if (e && e.name !== "AbortError") endClip(false);
    });
  }
  function endClip(played) {
    if (!clip) return;
    const c = clip;
    clip = null;
    c.ep.seek.disabled = false;
    showPlaying(c.ep, false);
    const G = window.ZkbGift;
    if (G && G.clipDone) G.clipDone(c.kind, c.ep.slug, played);
    if (c.kind === "intro") start(c.ep);
    else if (c.ep.afterClip) {
      const f = c.ep.afterClip;
      c.ep.afterClip = null;
      f();
    }
  }
  function giftStart(ep) {
    const G = window.ZkbGift;
    const src = !ep.introPlayed && !(ep.pos > 0) && G && G.clip ? G.clip("intro", ep.slug) : null;
    if (!src) {
      start(ep);
      return;
    }
    ep.introPlayed = true; // once in a visit; an episode that was already started goes on from its place
    playClip("intro", ep, src);
  }
  audio.addEventListener("error", () => {
    if (clip) {
      endClip(false); // the invitation did not load: on with the episode
      return;
    }
    // a file that did not load or broke off (a phone that lost its connection for a moment; Avraham, 2026-11-18, "play
    // in a row" stopping): twice more from the same place, then a row goes on to the next episode instead of stopping
    const ep = active;
    if (!ep || !audio.error || audio.error.code === 1) return; // 1: aborted, another file was set
    ep.retries = (ep.retries || 0) + 1;
    const at = audio.currentTime || ep.pos;
    if (ep.retries <= 2) {
      setTimeout(() => {
        if (active !== ep) return;
        pendingSeek = at;
        audio.src = ep.src;
        audio.play().catch(() => showPlaying(ep, false));
      }, 1500 * ep.retries);
      return;
    }
    ep.retries = 0;
    showPlaying(ep, false);
    continueChainFrom(ep);
  });

  function setMediaSession(ep) {
    if (!("mediaSession" in navigator) || typeof MediaMetadata !== "function") return;
    const card = ep.el.closest(".content-card");
    const img = card?.querySelector(".content-card__main-img");
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: card?.querySelector(".content-card__title")?.textContent || document.title,
        artist: card?.querySelector(".content-card__eyebrow")?.textContent || "זה קרה באמת",
        artwork: img ? [{ src: img.currentSrc || img.src }] : [],
      });
    } catch (e) {
      // lock-screen details are a nicety only
    }
  }

  audio.addEventListener("loadedmetadata", () => {
    if (!active) return;
    active.seek.max = audio.duration || 0;
    active.duration.textContent = formatTime(audio.duration);
    if (pendingSeek > 0 && pendingSeek < audio.duration) audio.currentTime = pendingSeek;
    pendingSeek = 0;
  });
  audio.addEventListener("timeupdate", () => {
    if (!active || active.seeking) return;
    active.seek.value = audio.currentTime;
    active.current.textContent = formatTime(audio.currentTime);
    savePlace(active, false);
    if (active.session) active.session.time(audio.currentTime, audio.duration);
    if (audio.currentTime > 8) prepareNext(); // the next episode of a row, once this one is well on its way
  });
  audio.addEventListener("play", () => {
    if (clip) showPlaying(clip.ep, true);
    if (!active) return;
    showPlaying(active, true);
    setMediaSession(active);
    if (!active.session && window.ZkbListen) active.session = window.ZkbListen.session(active.slug, lang, "site");
    if (window.ZkbNew) window.ZkbNew.seen(lang, active.slug);
    openNiche(active.el.closest(".niche__body")); // "play in a row" reached an episode inside a closed folder
    // a joke that is playing: its share video starts downloading now, so "share" opens the menu right away
    const videoBtn = active.el.closest(".content-card")?.querySelector("[data-share-video]");
    if (videoBtn && window.ZkbShareSheet && window.ZkbShareSheet.warmVideo) window.ZkbShareSheet.warmVideo(videoBtn.dataset.shareVideo, videoBtn.dataset.shareSlug);
    const newTag = active.el.closest(".content-card")?.querySelector(".content-card__new");
    if (newTag) newTag.remove();
    // usage tracking (non-blocking, see js/analytics.js) - only on the first play of an episode in a page load
    if (!active.loggedPlay) {
      active.loggedPlay = true;
      const card = active.el.closest(".content-card");
      const catEl = card && card.querySelector(".content-card__eyebrow");
      const titleEl = card && card.querySelector(".content-card__title");
      window.zkbLogEvent && window.zkbLogEvent("audio_play", catEl ? catEl.textContent : null, titleEl ? titleEl.textContent : null);
    }
  });
  audio.addEventListener("pause", () => {
    // no plan change here: this also fires for pauses the user did not make (notifications, calls, lock screen)
    if (clip && !audio.ended) showPlaying(clip.ep, false);
    if (active && !audio.ended) {
      active.pos = audio.currentTime;
      showPlaying(active, false);
      savePlace(active, true);
      if (active.session) active.session.flush();
    }
  });
  audio.addEventListener("ended", () => {
    if (clip) {
      endClip(true);
      return;
    }
    if (!active) return;
    const ep = active;
    ep.pos = 0;
    ep.savedAt = -1;
    ep.retries = 0;
    ep.el.classList.remove("player--resume");
    if (ep.session) {
      ep.session.end();
      ep.session = null;
    }
    if (window.ZkbResume) window.ZkbResume.clear(lang, ep.slug);
    showPlaying(ep, false);
    ep.seek.value = 0;
    ep.current.textContent = "0:00";
    // an episode of a row, the last one too: no questions pop up (Avraham, 2026-12-03)
    const inRow = continuousPlan !== null;
    continueChainFrom(ep);
    // the gift link (Avraham, 2026-11-17): b hears the invitation to the subscription now, and js/guest.js brings up
    // its window ("leave your details"). An episode with "check yourself": the question first - after the invitation,
    // so they do not talk over each other - and the window when the questions are closed.
    const G = window.ZkbGift;
    if (G && G.active() && G.ended) {
      const out = G.clip ? G.clip("outro", ep.slug) : null;
      const hasQuiz = !!ep.el.closest(".content-card")?.querySelector("[data-quiz-slug]") && !!window.zkbOpenQuiz;
      const windows = () => {
        if (hasQuiz && window.zkbInviteShare) window.zkbInviteShare(ep.el);
        G.ended({ slug: ep.slug, quiz: hasQuiz });
      };
      if (out) {
        if (hasQuiz) ep.afterClip = windows;
        active = null;
        playClip("outro", ep, out);
        if (!hasQuiz) windows();
      } else windows();
      return;
    }
    // at the end of every episode: "enjoyed it? share it" - as a message or to status (Avraham, 2026-10-21);
    // a continuing chain keeps playing underneath
    if (window.zkbInviteShare) window.zkbInviteShare(ep.el, inRow);
  });

  episodes.forEach((ep) => {
    ep.btn.addEventListener("click", () => {
      if (clip && clip.ep === ep) { // the invitation of this episode is playing (or paused): the button stops and resumes it
        if (audio.paused) audio.play().catch(() => {});
        else audio.pause();
        return;
      }
      if (active === ep && !audio.paused) {
        continuousPlan = null; // the user's own pause: the chain stops here
        audio.pause();
        return;
      }
      // the gift link (js/gift.js, Avraham 2026-11-10): one episode, chosen once a day - no chain, and the gift decides
      if (window.ZkbGift && window.ZkbGift.active()) {
        continuousPlan = null;
        const titleEl = ep.el.closest(".content-card")?.querySelector(".content-card__title");
        window.ZkbGift.play({
          slug: ep.slug,
          title: titleEl ? titleEl.textContent : "",
          start: () => giftStart(ep),
          stop: () => { if (active === ep || (clip && clip.ep === ep)) audio.pause(); },
          audio, // js/guest.js stops the taste on it
          src: new URL(ep.src, document.baseURI).href, // the episode's own file (the element may be playing the invitation)
        });
        return;
      }
      const choice = ep.dd ? ep.dd.dataset.value : "1";
      continuousPlan = choice === "1" ? null : { remaining: choice === "all" ? Infinity : Number(choice) - 1 };
      start(ep);
    });

    ep.seek.addEventListener("input", () => {
      ep.seeking = true;
      ep.current.textContent = formatTime(Number(ep.seek.value));
    });
    ep.seek.addEventListener("change", () => {
      const t = Number(ep.seek.value);
      if (active === ep && audio.readyState > 0) audio.currentTime = t;
      else if (active === ep) pendingSeek = t;
      else ep.pos = t;
      ep.seeking = false;
    });
  });

  // true when the row goes on (the next episode is starting)
  function continueChainFrom(ep) {
    if (window.ZkbGift && window.ZkbGift.active()) continuousPlan = null; // the gift is one episode
    if (!continuousPlan || continuousPlan.remaining <= 0) { continuousPlan = null; return false; }
    const next = ep.list[ep.posInList + 1];
    if (!next) { continuousPlan = null; return false; }
    continuousPlan.remaining -= 1;
    // if the next episode is still under "show more", reveal it - otherwise the audio plays with no card on screen
    const hiddenCard = next.el.closest(".content-card[hidden]");
    if (hiddenCard) { hiddenCard.hidden = false; hiddenCard.removeAttribute("data-overflow-card"); }
    next.pos = 0;
    start(next);
    (next.el.closest(".content-card") || next.el).scrollIntoView({ behavior: "smooth", block: "center" });
    return true;
  }
}

/* ---------------------------------------------------------------
   Hero: כוכבים מנצנצים (כמו ב"אי היהלומים") + ירח שמופיע מדי פעם
--------------------------------------------------------------- */
function setupSparkles() {
  const wrap = document.querySelector(".hero__sparkles");
  if (!wrap) return;
  // הכמות לפי שטח ההירו, לא מספר קבוע: ב"אי היהלומים" יש 16 כוכבים על ~830,000 פיקסלים רבועים
  // (כוכב לכל ~52,000). ההירו כאן נמוך יותר, אז מספר קבוע נראה צפוף יותר - כאן כוכב לכל ~55,000, בין 8 ל-14.
  const box = wrap.getBoundingClientRect();
  const count = Math.max(8, Math.min(14, Math.round((box.width * box.height) / 55000)));
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";
    s.textContent = Math.random() > 0.5 ? "✦" : "✧";
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.fontSize = `${7 + Math.random() * 12}px`;
    s.style.animationDelay = `${Math.random() * 3.6}s`;
    s.style.animationDuration = `${3 + Math.random() * 2.5}s`;
    wrap.appendChild(s);
  }
}

function setupMoon() {
  const wrap = document.querySelector(".hero__sparkles");
  if (!wrap) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function showMoon() {
    // לא יוצרים ירח בטאב מוסתר (האנימציה לא רצה שם והצומת היה נשאר תלוי)
    if (!document.hidden) {
      const size = 34 + Math.random() * 22;
      const moon = document.createElement("span");
      moon.className = "hero__moon";
      moon.style.width = moon.style.height = `${size}px`;
      // שוליים בלבד (שליש שמאלי/ימני) ורצועה עליונה - כדי שהירח לא יסתיר את הכותרת והטקסט במרכז
      moon.style.left = `${Math.random() < 0.5 ? 4 + Math.random() * 20 : 74 + Math.random() * 18}%`;
      moon.style.top = `${3 + Math.random() * 9}%`;
      // סהר = צל פנימי מוסט על עיגול שקוף; העובי יחסי לגודל כדי שכל הירחים ייראו אותו דבר
      moon.style.boxShadow = `inset -${(size * 0.3).toFixed(1)}px -${(size * 0.07).toFixed(1)}px 0 0 #fff1c2`;
      moon.addEventListener("animationend", () => moon.remove());
      wrap.appendChild(moon);
    }
    setTimeout(showMoon, 22000 + Math.random() * 26000);
  }
  setTimeout(showMoon, 4000 + Math.random() * 4000);
}

/* ---------------------------------------------------------------
   Scroll reveal
--------------------------------------------------------------- */
function setupScrollReveal() {
  const cards = document.querySelectorAll(".content-card");
  if (!("IntersectionObserver" in window)) {
    cards.forEach((c) => c.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
  );
  cards.forEach((c) => io.observe(c));
}

/* ---------------------------------------------------------------
   Mobile "install the app" banner (PWA)
--------------------------------------------------------------- */
function setupInstallBanner() {
  const banner = document.getElementById("install-banner");
  const actionBtn = document.getElementById("install-banner-action");
  const closeBtn = document.getElementById("install-banner-close");
  const subEl = document.getElementById("install-banner-sub");

  const ua = navigator.userAgent || "";
  const isIOS =
    /iPhone|iPad|iPod/.test(ua) ||
    (ua.includes("Macintosh") && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/.test(ua);
  const isMobileUA = isIOS || isAndroid || /Mobi/i.test(ua);

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  // 2026-09-23: היה localStorage (זכירה לצמיתות, גם אם האפליקציה הוסרה
  // מהמכשיר) - לבקשת אברהם הוחלף ל-sessionStorage: סגירה משתיקה רק את
  // הביקור הנוכחי, לא לצמיתות - כך שאם האפליקציה עדיין לא מותקנת, הרצועה
  // תופיע שוב בביקור הבא (ולא רק אם ננקה ידנית את האחסון).
  const dismissKey = "zkb-install-dismissed";
  const alreadyDismissedThisVisit = sessionStore && sessionStore.getItem(dismissKey) === "1";

  if (!isMobileUA || isStandalone || alreadyDismissedThisVisit) return;

  let deferredPrompt = null;

  function showBanner() {
    banner.hidden = false;
  }

  function hideBanner() {
    banner.hidden = true;
  }

  function dismiss() {
    hideBanner();
    if (sessionStore) sessionStore.setItem(dismissKey, "1");
    closeInstructions();
  }

  closeBtn.addEventListener("click", dismiss);

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    subEl.textContent = "גשו לכל התכנים בלחיצה אחת, ישר מהמסך הראשי";
    showBanner();
  });

  window.addEventListener("appinstalled", () => {
    dismiss();
  });

  const instructions = document.createElement("div");
  instructions.className = "install-steps";
  instructions.innerHTML = isIOS
    ? `<button class="install-steps__close" type="button" aria-label="סגירה">✕</button>
       <h3>איך מתקינים באייפון?</h3>
       <ol>
         <li>הקישו על כפתור השיתוף ⬆️ בסרגל הכלים של Safari</li>
         <li>גללו ובחרו "הוסף למסך הבית" (Add to Home Screen)</li>
         <li>הקישו "הוספה" - וזהו, האפליקציה מוכנה!</li>
       </ol>`
    : `<button class="install-steps__close" type="button" aria-label="סגירה">✕</button>
       <h3>איך מתקינים?</h3>
       <ol>
         <li>פתחו את התפריט (שלוש הנקודות) בדפדפן</li>
         <li>בחרו "התקן אפליקציה" או "הוסף למסך הבית"</li>
         <li>אשרו - וזהו, האפליקציה מוכנה!</li>
       </ol>`;
  document.body.appendChild(instructions);

  function openInstructions() {
    instructions.classList.add("is-open");
  }
  function closeInstructions() {
    instructions.classList.remove("is-open");
  }
  instructions.querySelector(".install-steps__close").addEventListener("click", closeInstructions);

  actionBtn.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice.catch(() => null);
      deferredPrompt = null;
      if (choice && choice.outcome === "accepted") dismiss();
    } else {
      openInstructions();
    }
  });

  if (isIOS) {
    subEl.textContent = "הוסיפו למסך הבית וקבלו אפליקציה אמיתית לטלפון";
    showBanner();
  } else {
    setTimeout(() => {
      if (!deferredPrompt && banner.hidden) {
        subEl.textContent = "הוסיפו את האפליקציה למסך הבית שלכם";
        showBanner();
      }
    }, 2500);
  }
}

/* ---------------------------------------------------------------
   Service worker
--------------------------------------------------------------- */
function setupServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
}

/* ---------------------------------------------------------------
   מרווח דביק אמיתי בראש הדף (--banner-h, --header-h) - .install-banner
   ו-.site-header שתיהן position:sticky/top:0; כששתיהן קיימות (הרצועה
   מוצגת) הן היו נערמות זו על זו באותו top:0 ומכסות זו את זו, כי אף אחת לא
   "יודעת" כמה מקום השנייה תופסת. --banner-h (0 כשהרצועה מוסתרת) הוא ה-top
   שה-header מקבל בפועל (ב-css: .site-header{top:var(--banner-h)}) כדי לשבת
   מתחתיה ולא עליה; --header-h הוא סכום שתיהן - המרווח הכולל התפוס למעלה,
   שקישורי-העוגן (נחיתה על מדור, "על הפרויקט", "כל הקטגוריות") מתחשבים בו
   (css: scroll-margin-top: calc(var(--header-h) + 10px)). גם גובה ה-header
   עצמו משתנה (שורה אחת בדסקטופ מול שתיים כשה-nav עובר לשורה נוספת במסכים
   צרים) - ResizeObserver על שני האלמנטים מתעדכן אוטומטית בכל שינוי כזה
   (כולל הופעה/היעלמות של הרצועה - ראו גם ה-MutationObserver על [hidden]
   כגיבוי, ליתר ביטחון בין דפדפנים).
--------------------------------------------------------------- */
function setupHeaderOffsetTracking() {
  const banner = document.getElementById("install-banner");
  const header = document.querySelector(".site-header");
  if (!header) return;
  const update = () => {
    const bannerH = banner && !banner.hidden ? Math.ceil(banner.getBoundingClientRect().height) : 0;
    const headerH = Math.ceil(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--banner-h", `${bannerH}px`);
    document.documentElement.style.setProperty("--header-h", `${bannerH + headerH}px`);
  };
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(update);
    ro.observe(header);
    if (banner) ro.observe(banner);
  }
  if (banner && typeof MutationObserver !== "undefined") {
    new MutationObserver(update).observe(banner, { attributes: true, attributeFilter: ["hidden"] });
  }
  update();
}

/* ---------------------------------------------------------------
   תיקון-נחיתה אחרי טעינת גופנים (נוסף 2026-09-28) - הסיבה האמיתית ל"קליק על
   קטגוריה נוחת קצת מעל היעד" שנשארה גם אחרי תיקוני ה-sticky: הגופנים
   (Suez One/Heebo, נטענים עם display=swap) מוחלפים מגופן-גיבוי לגופן האמיתי
   *אחרי* שהדף כבר נבנה - ומדדתי בפועל שזה משנה את הגובה הכולל של הדף בכ-250
   פיקסל (המון כותרות עם Suez One, כל אחת קצת שונה בגובה מהגיבוי). אם
   המשתמש לוחץ על קטגוריה **לפני** שההחלפה הזאת הושלמה (סביר בביקור ראשון/
   רשת איטית - בביקור חוזר הגופנים כבר בקאש והבעיה לא קיימת בכלל), הדפדפן
   מחשב את מיקום הגלילה לפי הפריסה הקצרה-יותר של גופן-הגיבוי; ברגע שהגופן
   מוחלף בפועל כל מה שמעל היעד "תופח", והיעד זז מטה בלי שהגלילה עוקבת אחריו -
   בדיוק "נוחת על הקטגוריה שמעל". התיקון: ברגע שהגופנים באמת התייצבו
   (document.fonts.ready) - אם עדיין יש #hash בכתובת שמצביע על אלמנט קיים,
   מיישרים אליו מחדש (scrollIntoView מכבד scroll-margin-top כמו ניווט-עוגן
   רגיל). גם ב-window load (אחרי כל התמונות) כרשת-ביטחון נוספת, זולה וכללית.
--------------------------------------------------------------- */
function setupHashCorrection() {
  const resnap = () => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView({ block: "start" });
  };
  // 2026-09-28, סבב שני: תיקון-יישור בודד שתלוי ב-document.fonts.ready לא הספיק
  // בפועל (אושש: אנדרואיד כרום, "רק בלחיצה הראשונה אחרי רענון") - הפונטים
  // יכולים להתייצב *לפני* שהמשתמש בכלל הספיק ללחוץ על קטגוריה, ואז ה-promise
  // החד-פעמי כבר "נשרף" בלי טעם (מצא hash ריק) ואין יותר מי שיתקן את הלחיצה
  // שבאה אחר כך. הפתרון החזק יותר: **כל** לחיצה על קישור-עוגן (או hashchange
  // ישיר) מפעילה כמה תיקונים עוקבים ומדורגים בזמן (לא רק אחד), כך שלא משנה
  // מתי בדיוק הפונט/תמונה/כל דבר אחר שמזיז תוכן מתייצב ביחס ללחיצה - אחד
  // מהתיקונים המדורגים תמיד יתפוס את המצב הסופי.
  let timers = [];
  const scheduleCorrections = () => {
    timers.forEach(clearTimeout);
    timers = [100, 400, 900, 1600].map((ms) => setTimeout(resnap, ms));
  };
  document.addEventListener("click", (e) => {
    if (e.target.closest('a[href^="#"]')) scheduleCorrections();
  });
  window.addEventListener("hashchange", scheduleCorrections);
  if (location.hash) scheduleCorrections(); // קישור ישיר עם #hash כבר בכתובת (לא דרך לחיצה)
}

/* ---------------------------------------------------------------
   Init
--------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderCatNav();
  renderCategorySections();
  setupMediaInteractions();
  setupSpotDiff();
  setupShowMore();
  setupContinuousDropdowns();
  setupPlayers();
  setupNewTags();
  setupEpisodeLink();
  setupStoryShare();
  setupCatNavTracking();
  setupSparkles();
  setupMoon();
  setupScrollReveal();
  setupInstallBanner();
  setupHeaderOffsetTracking();
  setupHashCorrection();
  setupServiceWorker();
});
