"use strict";
/* The English sales page for schools and Talmud Torahs (en/mosad/). Avraham 30.12.2026: "תתרגם גם את זה קרה באמת עבור בתי
   ספר את דף הנחיתה". The same page as mosad/ (Hebrew), in English, with English recordings only.
   Everything Avraham may ask to change is here: prices, the recordings that play, wording and questions. The code is in
   js/mosad.js, the map in mosad/PROJECT_MAP.md (section "English: en/mosad/").

   Prices: pricing.approved = false until he says so. While it is false, schools see "One month free" with no numbers.
   There are no dollar prices yet: with ?preview=1 he sees the plans with "Price to be set" in place of a number. */
window.ZKB_MOSAD_EN = {
  pricing: {
    approved: false,
    // what is shown while the prices wait for him (no numbers). The trial: one month (migration 0051), then the page
    // closes until payment is arranged with us on WhatsApp (Tools/school_stories/poll.py in Roni).
    pending: {
      title: "One month free",
      text: "Open a page for your school with no payment and no credit card. For one month, send stories to parents, play them in class, and see how many listened. Want to keep going? Message us on WhatsApp, and we'll set up payment based on the number of classes."
    },
    trial: "One month free on every plan. At the end of the month, your page shows how many of your parents listened, and you decide. Payment is arranged with us on WhatsApp.",
    // price: "" = no dollar price decided yet (shown only to him, with ?preview=1, as "Price to be set")
    plans: [
      { id: "class", name: "One class", price: "", unit: "per year", note: "A page of its own for the teacher, with the numbers for the parents in that class.", cta: "I want to try it in my class" },
      { id: "school", name: "The whole school", price: "", unit: "per year", note: "Every class and every teacher, playback in class and at lunch, and the numbers for all the parents.", cta: "I want to try it in my school", main: true, flag: "Best value" },
      { id: "network", name: "A network of schools", price: "Based on size", unit: "", note: "A page for each school, and one view of all of them.", cta: "I want a quote for our network" }
    ]
  },

  // The English video Bezalel is making for this page. While src is empty nothing is shown.
  // src: an mp4 address; poster: a picture shown before play; captions: a .vtt file (optional); title: the heading above it.
  video: { src: "", poster: "", captions: "", title: "" },

  // the real English recordings played on the page (zeh-kara-beemet-audio-en; the lighter copy through js/tier.js).
  // seconds = the taste, 0 = the whole recording. image: a path from the site root, or a full address.
  lesson: { slug: "baal-shem-tov-water", title: "Water in the Desert", section: "It Really Happened", image: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-mid-en/img/baal-shem-tov-water.jpeg.webp", audio: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/baal-shem-tov-water-sfx3.mp3", seconds: 75 },
  // lunch: three tastes in a row, as the classroom mode plays them on the principal's page.
  // Wonders of Creation: the Hebrew page plays the Komodo dragon, which has no English recording; the poison dart frogs instead.
  meal: [
    { title: "The Poison Dart Frogs", section: "Wonders of Creation", image: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-mid-en/img/en/poison-dart-frogs.jpeg.webp", audio: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/poison-dart-frogs-sfx4.mp3", seconds: 30 },
    { title: "Birkat Hamazon", section: "I've Got a Clue!", image: "assets/images/offer/birkat-hamazon.webp", audio: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/birkat-hamazon-sfx6.mp3", seconds: 30 },
    { title: "Parashat Bereishit", section: "This Week's Parsha", image: "assets/images/offer/parasha-bereishit.webp", audio: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/parasha-bereishit-sfx3.mp3", seconds: 30 }
  ],
  // The message parents get in the 19:30 scene is written in index.html: the real English share text of "A Debt of
  // Gratitude" (en/s/index.json), shortened to its opening. A different story from the lesson's, on purpose (Avraham 23.12).

  // a taste of every section. The Hebrew list (js/offer.samples.js) has recordings that do not exist in English
  // (the Komodo dragon, the magicians' tricks), so the English page keeps its own list. No jokes, as on the Hebrew page.
  samples: [
    { slug: "kol-nidrei-drunkard", section: "It Really Happened", color: "#f0812c", title: "The Drunkard of Kol Nidrei", image: "assets/images/offer/kol-nidrei-drunkard.webp", audio: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/kol-nidrei-drunkard-sfx3.mp3", seconds: 75, about: "A true story about tzaddikim" },
    { slug: "diamond-island-ch01", section: "Stories in Chapters", color: "#c98a2b", title: "A Family in the Cold Hut", image: "assets/images/offer/diamond-island-ch01.webp", audio: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/diamond-island-ch01-sfx3.mp3", seconds: 75, about: "A taste of the story Diamond Island" },
    { slug: "poison-dart-frogs", section: "Wonders of Creation", color: "#4caf6d", title: "The Poison Dart Frogs", image: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-mid-en/img/en/poison-dart-frogs.jpeg.webp", audio: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/poison-dart-frogs-sfx4.mp3", seconds: 75, about: "An audio tour of the natural world" },
    { slug: "birkat-hamazon", section: "I've Got a Clue!", color: "#22bcc7", title: "Birkat Hamazon", image: "assets/images/offer/birkat-hamazon.webp", audio: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/birkat-hamazon-sfx6.mp3", seconds: 75, about: "A halacha question for kids, with the answer" },
    { slug: "parasha-bereishit", section: "This Week's Parsha", color: "#3aa8e0", title: "Parashat Bereishit", image: "assets/images/offer/parasha-bereishit.webp", audio: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/parasha-bereishit-sfx3.mp3", seconds: 75, about: "The weekly parsha in simple words" },
    { slug: "parasha-idea-bereishit", section: "An Idea from the Parsha", color: "#f2c230", title: "A Thought on Parashat Bereishit", image: "assets/images/offer/parasha-idea-bereishit.webp", audio: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/parasha-idea-bereishit-sfx3.mp3", seconds: 75, about: "One idea from the parsha" },
    { slug: "how-phone-carries-voices", section: "A Spark of Knowledge", color: "#9b6fd1", title: "How Does a Phone Carry Our Voice?", image: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-mid-en/img/en/how-phone-carries-voices.jpeg.webp", audio: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/how-phone-carries-voices-sfx5.mp3", seconds: 75, about: "General knowledge and science" },
    { slug: "healthy-breakfast", section: "Healthy to Know", color: "#7cb342", title: "Why Breakfast Matters", image: "assets/images/offer/healthy-breakfast.webp", audio: "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/healthy-breakfast-sfx5.mp3", seconds: 75, about: "About the body, food and health" }
  ],

  faq: [
    { q: "Do we need a screen or a computer in the classroom?", a: "No. The teacher's phone is enough, plus a small speaker if the class is big. Choose how long and what to hear, and the stories play one after another." },
    { q: "What do parents need to do?", a: "Nothing. They get a WhatsApp message, tap the link, and the story plays. No app, no sign-up and no payment." },
    { q: "What does the principal see, and what isn't saved?", a: "The principal sees how many parents opened a story, how many pressed play and how many listened to the end: today, over the last week, and for each story. No details about parents are saved. Each phone is counted once, only as a number." },
    { q: "What kind of content is there?", a: "True stories about tzaddikim and great Torah leaders, the weekly parsha in simple words, halacha questions for kids with the answer, the wonders of creation, general knowledge and health. Every story is edited by an experienced educator and teaches children a value for their own lives. You can listen to any story before you send it or play it." },
    { q: "Is everything in English?", a: "Yes. Every story on your page is recorded in English, and the stories you send to parents open in English too." },
    { q: "Do parents get the stories the kids heard in class?", a: "Not necessarily. Usually you send home a different story, one that's new to the kids. And if you want what they learned in class to carry on at home, send parents the story they heard today, and the kids hear it again together with them." },
    { q: "Can each class have its own page?", a: "Yes. Send us the names of the classes, and we'll open a page for each teacher, with the numbers for the parents in that class." },
    { q: "What happens after the month?", a: "Your page is free for one month. At the end of the month it stops, and nothing renews or gets charged on its own. Want to keep going? Message us on WhatsApp to set up payment, and the page opens again with all the numbers. The stories you already sent to parents keep working in the meantime." }
  ],

  phone: "+972-55-918-6168",
  phoneWa: "972559186168"
};
