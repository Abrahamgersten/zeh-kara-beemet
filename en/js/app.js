"use strict";

/* ---------------------------------------------------------------
   Content data (English)
   ---------------------------------------------------------------
   Every category holds episodes. The episodes here are sample
   content only (sample: true) to demonstrate the layout. To add
   real content: fill in title / description / image / audio on
   the matching object, and remove sample: true.

   image: path to a cover image, or null to show a placeholder with
          the category icon.
   audio: path to an mp3 file, or null to show a "coming soon" label.
   pdf: (optional) path to a downloadable/printable PDF file, or null.
   pointsItemKey: (optional) links the episode to a "report" item in the
     points system (js/points.js) - when present, a per-child reading
     report checklist is shown below the episode. Must match the
     equivalent value in js/app.js (Hebrew) for the same episode exactly.
--------------------------------------------------------------- */
const CATEGORIES = [
  {
    id: "tzadikim",
    name: "It Really Happened",
    icon: "🕯️",
    color: "#f0812c",
    type: "audio",
    tagline: "Stories from real life, told by storytellers, about the great sages and tzaddikim of the generations - faith, good character, and love of Israel.",
    episodes: [
      {
        title: "The Drunkard of Kol Nidrei",
        description: "A true story about the Alter Rebbe, Rabbi Schneur Zalman of Liadi, and Reb Shmuel - a man who did something extraordinary on the eve of Yom Kippur to save a Jewish family from jail, and why the Rebbe said his heart had already reached the joy of Simchat Torah.",
        image: "../assets/images/en/kol-nidrei-drunkard.jpeg",
        audio: "../assets/audio/en/kol-nidrei-drunkard-sfx3.mp3",
      },
      {
        title: "A Debt of Gratitude",
        description: "A true story about Rabbi Isser Zalman Meltzer, the great head of the Etz Chaim Yeshiva in Jerusalem - and why, in his old age, he made the difficult climb to a simple family's bar mitzvah to personally thank them for a gift they never knew they'd given him.",
        image: "../assets/images/en/isser-zalman-gratitude.jpeg",
        audio: "../assets/audio/en/isser-zalman-gratitude-sfx3.mp3",
      },
      {
        title: "Step by Step",
        description: "A true story about Rabbi Yosef Chaim of Baghdad, known as the Ben Ish Chai - and about a curious student who once tried to race up the stairs for a glimpse of Eliyahu HaNavi, and what he learned instead about the real way to reach greatness.",
        image: "../assets/images/en/ben-ish-chai.jpeg",
        audio: "../assets/audio/en/ben-ish-chai-sfx3.mp3",
      },
      {
        title: "A Mistake in the Math",
        description: "A true story about the Chazon Ish, Rabbi Avraham Yeshayahu Karelitz, one of the greatest rabbis of recent times - and about the night his student found him collapsed on the floor, and what he said had gone wrong.",
        image: "../assets/images/en/chazon-ish-calculation.jpeg",
        audio: "../assets/audio/en/chazon-ish-calculation-sfx3.mp3",
      },
      {
        title: "Everyone Has Something to Give",
        description: "A true story about Rabbi Shmuel HaLevi Wozner visiting a suffering patient in the hospital - and the story he told him about a sick man from his own youth who found he still had one thing left to give.",
        image: "../assets/images/en/something-to-give.jpeg",
        audio: "../assets/audio/en/something-to-give-sfx3.mp3",
      },
      {
        title: "Water in the Desert",
        description: "A true story about the holy Baal Shem Tov and a thirsty student who learned, in the middle of the desert, that Hashem takes care of us long before we even know we need help.",
        image: "../assets/images/en/baal-shem-tov-water.jpeg",
        audio: "../assets/audio/en/baal-shem-tov-water-sfx3.mp3",
      },
      {
        title: "A Share in Heaven",
        description: "A true story about Rabbi Levi Yitzchak of Berditchev, the defender of the Jewish people, and a dying man tormented by his past - and the extraordinary gift the Rabbi offered him in his final moments.",
        image: "../assets/images/en/share-in-heaven.jpeg",
        audio: "../assets/audio/en/share-in-heaven-sfx3.mp3",
      },
      {
        title: "The Believing Officer",
        description: "A true story told to Rabbi Shlomo Carlebach by a secular officer during the Yom Kippur War - about a wounded friend's final request, and the moment two words changed everything he believed.",
        image: "../assets/images/en/believing-officer.jpeg",
        audio: "../assets/audio/en/believing-officer-sfx3.mp3",
      },
      {
        title: "Respect for the Sages",
        description: "A true story about the Baba Sali, Rabbi Yisrael Abuhatzeira, and a man who wrote a book challenging the holy Ohr HaChaim - what happened when he came to the Baba Sali's home in Netivot, and what it teaches us about how to approach the words of our great sages.",
        image: "../assets/images/en/baba-sali-respect.jpeg",
        audio: "../assets/audio/en/baba-sali-respect-sfx3.mp3",
      },
      {
        title: "Kindness to Every Creature",
        description: "A true story about the holy Ari and a kind, welcoming couple who waited years for children - and the small thing from long ago that the Ari helped them understand.",
        image: "../assets/images/en/ari-kindness-to-animals.jpeg",
        audio: "../assets/audio/en/ari-kindness-to-animals-sfx3.mp3",
      },
      {
        title: "The Boy and the Flute",
        description: "A true story about the Baal Shem Tov and a simple village boy who didn't know how to pray or learn Torah - and what he did to show Hashem how much he loved Him.",
        image: "../assets/images/en/besht-flute-boy.jpeg",
        audio: "../assets/audio/en/besht-flute-boy-sfx3.mp3",
      },
      {
        title: "Rabbi Mordechai Eliyahu and the Cat",
        description: "A busy, crowded day at the home of the Chief Rabbi of Israel, and right as he's about to leave - one question is waiting for him. Not a great halachic question, but one about a cat that won't eat. How do we see real greatness in the \"small\" things?",
        image: "../assets/images/en/mordechai-eliyahu-cat.jpeg",
        audio: "../assets/audio/en/mordechai-eliyahu-cat-sfx3.mp3",
      },
      {
        title: "Hashem Doesn't Owe Us Anything",
        social_title: "What did Rabbi Shlomo Zalman say? A true story",
        description: "A true story told by a woman who waited many years for children, and about the blessing she received from a leading rabbi of the generation - Rabbi Shlomo Zalman Auerbach. What did he tell her that stayed with her every single day since?",
        image: "../assets/images/en/hashem-not-obligated.jpeg",
        audio: "../assets/audio/en/hashem-not-obligated-sfx3.mp3",
      },
      {
        title: "The Power of One Mitzvah",
        description: "A true story about the Lubavitcher Rebbe and a girl who had never said a word since the day she was born. Her parents had given up hope, until a friend sent them to the Rebbe - and one mitzvah she took upon herself changed everything.",
        image: "../assets/images/en/power-of-one-mitzvah-rebbe.jpeg",
        audio: "../assets/audio/en/power-of-one-mitzvah-sfx4.mp3",
      },
      {
        title: "Like Standing Before a King",
        description: "A true story about Rabbi Dovid Feinstein, the great-grandfather of Rabbi Moshe Feinstein, who worked for a gentile farmer and prayed with such kavanah that even a rifle shot over his head could not pull him out of his prayer.",
        image: "../assets/images/en/standing-before-a-king.jpeg",
        audio: "../assets/audio/en/standing-before-a-king-sfx4.mp3",
      },
      {
        title: "Honoring Torah Scholars",
        description: "A true story about Rabbi Shmuel Salant, the rabbi of Yerushalayim, and a wealthy donor from America who couldn't understand why the Rav gave so much honor to a poor avrech in torn clothes, until he peeked through the window of his home one night.",
        image: "../assets/images/en/honor-torah-scholars.jpeg",
        audio: "../assets/audio/en/honor-torah-scholars-sfx3.mp3",
      },
      {
        title: "The Ksav Sofer and the Coin That Disappeared",
        description: "A true story about the Ksav Sofer: at a festive gathering of the great rabbis of Hungary he passes around a rare coin from the time of the Beis Hamikdash, and suddenly the coin is gone. Why does an old Torah scholar keep asking to wait another quarter of an hour, and what did everyone learn about judging others favorably?",
        image: "../assets/images/en/ktav-sofer-lost-coin.jpeg",
        audio: "../assets/audio/en/ktav-sofer-lost-coin-sfx3.mp3",
      },
      {
        title: "Kindness Without Limits",
        description: "Three true stories about Rabbi Aryeh Levin, the tzaddik of Jerusalem: why he made a point of visiting widows on Chol Hamoed, how he became the 'relative' of a lonely patient nobody was looking out for, and why, in his old age, he refused a car that would drive him to visit the sick.",
        image: "../assets/images/en/chesed-without-limits.jpeg",
        audio: "../assets/audio/en/chesed-without-limits-sfx3.mp3",
      },
    ],
  },
  {
    id: "serials",
    name: "Stories in Chapters",
    icon: "📜",
    color: "#c98a2b",
    type: "audio",
    tagline: "One long story, chapter after chapter. Pick a story, open it, and listen from beginning to end.",
    // serial stories (as in the Hebrew js/app.js, Avraham 2026-11-11): serial = the chapters are listed in the order written
    // here (chapter 1 first), and every story is a folder that opens on a tap (a row in niches + chapters with its niche)
    serial: true,
    niches: [
      { id: "diamond-island", name: "Diamond Island", icon: "💎", theme: "island", image: "../assets/images/serials/diamond-island.jpg", blurb: "Moshe, a poor father, sails to a faraway island made entirely of diamonds, and there he discovers what is truly worth something in life. An adventure in twelve chapters." },
      { id: "hidden-power", name: "The Hidden Power", icon: "💪", theme: "power", image: "../assets/images/serials/hidden-power-v2.jpg", blurb: "Moshe and Tzila waited years for a child. When Amitz was born he looked like any other baby, until a metal rattle got bent in his hands. A funny, surprising story about a boy with enormous strength. Seven chapters are here, and the last one is on the way." },
      { id: "lazy-sleeper", name: "The Lazy Boy Who Only Wanted to Sleep", icon: "😴", theme: "field", image: "../assets/images/serials/lazy-sleeper.jpg", blurb: "Baruch loves resting more than anything else, until his father offers him a deal: a whole field of wheat, all his own. A funny story in four chapters, about the one who planted and did not harvest." },
      { id: "wondrous-map", name: "The Wondrous Map", icon: "🗺️", theme: "map", image: "../assets/images/serials/wondrous-map.jpg", blurb: "A kindhearted king, a curious boy named Ferdinand, and one giant map that disappears in a single moment. A parable of Rabbi Nachman of Breslov, in ten chapters." },
    ],
    episodes: [
      {
        niche: "diamond-island",
        eyebrow: "Diamond Island · Chapter 1",
        title: "Chapter 1: A Family in the Cold Hut",
        description: "Moshe's poor family faces yet another hard night, and Moshe decides tomorrow, everything is going to change.",
        image: "../assets/images/diamond-island-ch01.jpg",
        audio: "../assets/audio/en/diamond-island-ch01-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "Diamond Island · Chapter 2",
        title: "Chapter 2: A Day at the Market",
        description: "Moshe searches for work in the bustling market, and suddenly overhears a strange rumor that will change his life.",
        image: "../assets/images/diamond-island-ch02.jpg",
        audio: "../assets/audio/en/diamond-island-ch02-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "Diamond Island · Chapter 3",
        title: "Chapter 3: The Rumor About Diamond Island",
        description: "A faraway island, made entirely of diamonds? Only one ship sails there, and it leaves tomorrow.",
        image: "../assets/images/diamond-island-ch03.jpg",
        audio: "../assets/audio/en/diamond-island-ch03-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "Diamond Island · Chapter 4",
        title: "Chapter 4: The Road to the Harbor",
        description: "Moshe says a heavy goodbye to his family, and sets off on the greatest adventure of his life.",
        image: "../assets/images/diamond-island-ch04.jpg",
        audio: "../assets/audio/en/diamond-island-ch04-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "Diamond Island · Chapter 5",
        title: "Chapter 5: The Long Voyage",
        description: "Two months at sea, waves, seasickness, and huge anticipation for the moment he'll finally see the island.",
        image: "../assets/images/diamond-island-ch05.jpg",
        audio: "../assets/audio/en/diamond-island-ch05-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "Diamond Island · Chapter 6",
        title: "Chapter 6: Diamond Beach",
        description: "The beach sparkles with thousands of real diamonds! But Moshe is about to discover he's completely alone on the island.",
        image: "../assets/images/diamond-island-ch06.jpg",
        audio: "../assets/audio/en/diamond-island-ch06-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "Diamond Island · Chapter 7",
        title: "Chapter 7: Into the Jungle",
        description: "Beyond the tangled jungle waits a big surprise: a whole village, with a street paved in diamonds.",
        image: "../assets/images/diamond-island-ch07.jpg",
        audio: "../assets/audio/en/diamond-island-ch07-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "Diamond Island · Chapter 8",
        title: "Chapter 8: The Gefilte Fish Restaurant",
        description: "Moshe discovers something very strange: on this island, diamonds are worth nothing at all.",
        image: "../assets/images/diamond-island-ch08.jpg",
        audio: "../assets/audio/en/diamond-island-ch08-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "Diamond Island · Chapter 9",
        title: "Chapter 9: When the Kitchen Becomes a Stage",
        description: "Ordinary dishwashing suddenly turns into a show everyone stops to watch.",
        image: "../assets/images/diamond-island-ch09.jpg",
        audio: "../assets/audio/en/diamond-island-ch09-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "Diamond Island · Chapter 10",
        title: "Chapter 10: When Dishwashing Becomes a Hit Show",
        description: "A famous promoter offers Moshe a deal that will change everything.",
        image: "../assets/images/diamond-island-ch10.jpg",
        audio: "../assets/audio/en/diamond-island-ch10-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "Diamond Island · Chapter 11",
        title: "Chapter 11: Six Months of Success, and One Moment of Longing",
        description: "Moshe becomes the island's biggest star, but his heart is pulled home, to the one he loves most.",
        image: "../assets/images/diamond-island-ch11.jpg",
        audio: "../assets/audio/en/diamond-island-ch11-sfx3.mp3",
      },
      {
        niche: "diamond-island",
        eyebrow: "Diamond Island · Chapter 12",
        title: "Chapter 12: Farewell to the Island",
        description: "Moshe finally returns home. But did he bring back the thing that truly matters most?",
        image: "../assets/images/diamond-island-ch12.jpg",
        audio: "../assets/audio/en/diamond-island-ch12-sfx3.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "The Hidden Power · Chapter 1",
        title: "Chapter 1: The Child They Waited For",
        description: "Moshe and Tzila waited years for a child, and the doctors said it would never happen. They never stopped davening, and one day a son was born to them: Amitzur, whom everyone calls Amitz. He looks like any other baby, but a secret is hiding inside his little body.",
        image: "../assets/images/hidden-power-ch01-v2.jpeg",
        audio: "../assets/audio/en/hidden-power-ch01-sfx3.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "The Hidden Power · Chapter 2",
        title: "Chapter 2: The Strange Toy",
        description: "A metal rattle gets completely bent, and a hard rubber teething ring comes back with a bite missing. The shopkeeper can't understand how it happened, and Moshe and Tzila begin to wonder: both toys were ruined right after Amitz played with them.",
        image: "../assets/images/hidden-power-ch02-v2.jpeg",
        audio: "../assets/audio/en/hidden-power-ch02-sfx3.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "The Hidden Power · Chapter 3",
        title: "Chapter 3: Taking Amitz to the Doctor",
        description: "Amitz gets out of his playpen through bent metal bars, and his parents take him to Doctor Vladimir, a well-known children's doctor. The checkup ends with a snapped wooden stick, a bent metal instrument and one very angry doctor.",
        image: "../assets/images/hidden-power-ch03-v2.jpeg",
        audio: "../assets/audio/en/hidden-power-ch03-sfx3.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "The Hidden Power · Chapter 4",
        title: "Chapter 4: The Strongest Boy in the World",
        description: "Amitz grows up and only wants to play like everyone else. But a pat on the shoulder sends Yossi flying onto a pile of sand, one kick sends the ball up into the clouds, and a whole tree sinks into the ground. His parents understand they must find someone to teach him to be gentle.",
        image: "../assets/images/hidden-power-ch04-v2.jpeg",
        audio: "../assets/audio/en/hidden-power-ch04-sfx3.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "The Hidden Power · Chapter 5",
        title: "Chapter 5: Learning to Be Gentle",
        description: "Moshe and Tzila find a special trainer, Mrs. Rachel, and she gives Amitz tasks that sound easy: hold an egg, lift a cup of water, open a door. After a lot of broken eggs Amitz learns to be gentle, so gentle that he forgets he has a special power at all.",
        image: "../assets/images/hidden-power-ch05.jpeg",
        audio: "../assets/audio/en/hidden-power-ch05-sfx3.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "The Hidden Power · Chapter 6",
        title: "Chapter 6: The Ground Shakes",
        description: "Amitz is eighteen now, a perfectly ordinary young man. One day the ground shakes, a house collapses, and one family discovers that their son Chaim is still in the shelter under the rubble. Amitz looks at his hands and remembers the boy he used to be.",
        image: "../assets/images/hidden-power-ch06.jpeg",
        audio: "../assets/audio/en/hidden-power-ch06-sfx3.mp3",
      },
      {
        niche: "hidden-power",
        eyebrow: "The Hidden Power · Chapter 7",
        title: "Chapter 7: The Power Returns",
        description: "In front of the astonished neighbors Amitz lifts a huge concrete beam and clears the way to the shelter. He lowers a rope to Chaim, pulls, and the boy flies out almost like a rocket. But the biggest surprise is still ahead.",
        image: "../assets/images/hidden-power-ch07.jpeg",
        audio: "../assets/audio/en/hidden-power-ch07-sfx3.mp3",
      },
      {
        niche: "lazy-sleeper",
        eyebrow: "The Lazy Boy Who Only Wanted to Sleep · Chapter 1 of 4",
        title: "Chapter 1: Baruch the Lazy One",
        description: "Yaakov the farmer gets up every morning before the roosters, while his son Baruch would win first place in a world championship of laziness. One evening Yaakov tells him that tomorrow they need to talk about something very important.",
        image: "../assets/images/lazy-sleeper-ch01.jpeg",
        audio: "../assets/audio/en/lazy-sleeper-ch01-sfx3.mp3",
      },
      {
        niche: "lazy-sleeper",
        eyebrow: "The Lazy Boy Who Only Wanted to Sleep · Chapter 2 of 4",
        title: "Chapter 2: The Big Deal",
        description: "Yaakov offers Baruch a deal: the field and everything it earns will be his. There's just one small thing - he will have to work. Baruch plows, plants, waters and complains, until the whole field turns into a golden sea.",
        image: "../assets/images/lazy-sleeper-ch02.jpeg",
        audio: "../assets/audio/en/lazy-sleeper-ch02-sfx3.mp3",
      },
      {
        niche: "lazy-sleeper",
        eyebrow: "The Lazy Boy Who Only Wanted to Sleep · Chapter 3 of 4",
        title: "Chapter 3: The Last Effort",
        description: "The big day is here, and all that's left is the harvest. But Baruch lies in bed and announces that he is done with the field: if the wheat wants to be harvested, let it harvest itself.",
        image: "../assets/images/lazy-sleeper-ch03.jpeg",
        audio: "../assets/audio/en/lazy-sleeper-ch03-sfx3.mp3",
      },
      {
        niche: "lazy-sleeper",
        eyebrow: "The Lazy Boy Who Only Wanted to Sleep · Chapter 4 of 4",
        title: "Chapter 4: The Harvest That Was Not Harvested",
        description: "Yaakov goes out to the field alone, harvests, gathers and sells, and comes back with a sack full of coins. And what about Baruch, who worked all year? The end of the story and its lesson: what we need to do so we don't lose everything we learned.",
        image: "../assets/images/lazy-sleeper-ch04.jpeg",
        audio: "../assets/audio/en/lazy-sleeper-ch04-sfx3.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "The Wondrous Map · Chapter 1 of 10",
        title: "Chapter 1: The King Who Had Everything (Except One Thing)",
        description: "The kindhearted king has a palace, gardens, and treasures, and only one thing is missing. The doctors who come to help bring some very strange advice, and nothing works.",
        image: "../assets/images/wondrous-map-ch01.jpeg",
        audio: "../assets/audio/en/wondrous-map-ch01-sfx3.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "The Wondrous Map · Chapter 2 of 10",
        title: "Chapter 2: The Guest Who Wasn't Supposed to Come In",
        description: "A tired, hungry poor man stands at the palace gate, and the guards want to send him away. The king decides otherwise, and the guest leaves him with a blessing the king doesn't yet know the worth of.",
        image: "../assets/images/wondrous-map-ch02.jpeg",
        audio: "../assets/audio/en/wondrous-map-ch02-sfx3.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "The Wondrous Map · Chapter 3 of 10",
        title: "Chapter 3: Ferdinand",
        description: "Great joy in the palace: the king has a son, and his name is Ferdinand. A curious, innocent boy who plays with blocks on the steps of the throne and asks questions about everything.",
        image: "../assets/images/wondrous-map-ch03.jpeg",
        audio: "../assets/audio/en/wondrous-map-ch03-sfx3.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "The Wondrous Map · Chapter 4 of 10",
        title: "Chapter 4: A Kingdom Without a Clear Picture",
        description: "The king knows how much gold is in the treasury and how many soldiers are in the army, but he doesn't know what his kingdom really looks like. And how do you protect a kingdom when you don't know where the northern river is?",
        image: "../assets/images/wondrous-map-ch04.jpeg",
        audio: "../assets/audio/en/wondrous-map-ch04-sfx3.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "The Wondrous Map · Chapter 5 of 10",
        title: "Chapter 5: The Brilliant Idea",
        description: "The old adviser, who almost never speaks, stands up and offers one idea: a map. Eight years of measuring mountains and rivers, until the great map is hung behind the royal throne.",
        image: "../assets/images/wondrous-map-ch05.jpeg",
        audio: "../assets/audio/en/wondrous-map-ch05-sfx3.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "The Wondrous Map · Chapter 6 of 10",
        title: "Chapter 6: A Small Game, a Big Problem",
        description: "A messenger bursts into the hall, the king and the ministers hurry to the war room, and Ferdinand is left alone with his colors. He looks for a sheet of paper to draw on, and then he lifts his head.",
        image: "../assets/images/wondrous-map-ch06.jpeg",
        audio: "../assets/audio/en/wondrous-map-ch06-sfx3.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "The Wondrous Map · Chapter 7 of 10",
        title: "Chapter 7: The Game That Got Complicated",
        description: "On the empty side of the map, Ferdinand draws a man with a big hat, and then he gets a new idea: to make a puzzle out of it. And just then, footsteps are heard in the hallway.",
        image: "../assets/images/wondrous-map-ch07.jpeg",
        audio: "../assets/audio/en/wondrous-map-ch07-sfx3.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "The Wondrous Map · Chapter 8 of 10",
        title: "Chapter 8: Where Is the Map?",
        description: "The king comes back and needs the map right away, but the wall is empty, and dozens of little pieces are scattered on the floor. How can you put together a map where everything looks the same?",
        image: "../assets/images/wondrous-map-ch08.jpeg",
        audio: "../assets/audio/en/wondrous-map-ch08-sfx3.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "The Wondrous Map · Chapter 9 of 10",
        title: "Chapter 9: The Surprising Solution",
        description: "The king and his advisers sit without a solution, and then there's a light knock at the door. Ferdinand comes in with a rolled-up sheet in his hand, and a little secret hiding on its other side.",
        image: "../assets/images/wondrous-map-ch09.jpeg",
        audio: "../assets/audio/en/wondrous-map-ch09-sfx3.mp3",
      },
      {
        niche: "wondrous-map",
        eyebrow: "The Wondrous Map · Chapter 10 of 10",
        title: "Chapter 10: How Do You Fix the World?",
        description: "What does the story of the king, the map, and Ferdinand teach us? The parable and its meaning: how to fix a whole world, and where to begin.",
        image: "../assets/images/wondrous-map-ch10.jpeg",
        audio: "../assets/audio/en/wondrous-map-ch10-sfx3.mp3",
      },
    ],
  },
  {
    id: "what-to-do",
    oldestFirst: true, // Avraham 16.12: this section is listed from the first episode to the newest
    name: "I've Got a Clue!",
    icon: "🙋‍♂️",
    color: "#22bcc7",
    type: "audio",
    tagline: "A halachic question for kids, with the answer - all read together in one recording.",
    // halachic niches (as in the Hebrew js/app.js): an episode with niche: "<id>" sits in that niche's folder
    niches: [
      { id: "brachot", name: "Brachos", icon: "🍎", image: "../assets/images/niches/brachot.jpg", blurb: "Why we make a bracha, which bracha comes first, the main food and the side food, what bracha we make on pizza, and what to do when the chocolate milk spills. And in every episode you can check yourself 📖" },
    ],
    // halachic niches (as in the Hebrew js/app.js): an episode with niche: "<id>" sits in that niche's folder
    // halachic niches (as in the Hebrew js/app.js): an episode with niche: "<id>" sits in that niche's folder
    episodes: [
      {
        title: "Birkat Hamazon",
        description: "Yedani and his friends finish their sandwiches in the park and run off to play soccer, but the Rav calls to them from the bench: what about Birkat Hamazon? Why we say a blessing after we eat, who really gives us our bread, and what the four blessings are.",
        image: "../assets/images/en/birkat-hamazon.jpeg",
        audio: "../assets/audio/en/birkat-hamazon-sfx6.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["bread", "plate", "sparkles"],
            question: "How many blessings make up Birkat Hamazon?",
            options: ["Two blessings", "Four blessings", "Seven blessings", "Depends how many slices of pizza I ate 🍕"],
            answer: 1,
            funny: 3,
            explain: "Birkat Hazan, Birkat Haaretz, Bonei Yerushalayim, and Hatov Vehametiv.",
            audio: "../assets/audio/quiz/en/birkat-hamazon-q1-ask.mp3",
            cues: [9.53, 12.67, 16.48, 19.87, 24.24],
            audioOk: "../assets/audio/quiz/en/birkat-hamazon-q1-ok.mp3",
          },
          {
            art: ["synagogue", "bread", "cake"],
            question: "What do we mention in the third blessing of Birkat Hamazon?",
            options: ["Jerusalem, and we pray for its rebuilding", "The Land of Israel", "All the creatures Hashem gives food to", "Dessert, which still hasn't arrived 🍰"],
            answer: 0,
            funny: 3,
            explain: "The third blessing is Bonei Yerushalayim: we mention Jerusalem and pray for its rebuilding.",
            audio: "../assets/audio/quiz/en/birkat-hamazon-q2-ask.mp3",
            cues: [11.02, 16.41, 20.47, 25.7, 30.31],
            audioOk: "../assets/audio/quiz/en/birkat-hamazon-q2-ok.mp3",
          },
          {
            art: ["wheat", "bread", "sun"],
            question: "Who really gives us our bread?",
            options: ["The baker who baked it", "The farmer who grew the wheat", "The toaster, of course 🍞", "Hashem"],
            answer: 3,
            funny: 2,
            explain: "Many people worked hard for our bread, but Hashem gave us the earth, the rain and the sun.",
            audio: "../assets/audio/quiz/en/birkat-hamazon-q3-ask.mp3",
            cues: [8.33, 12.31, 16.63, 20.64, 22.91],
            audioOk: "../assets/audio/quiz/en/birkat-hamazon-q3-ok.mp3",
          },
        ],
      },
      {
        title: "The Weekly Torah Portion",
        description: "Why do we read a different portion of the Torah every Shabbat, and what does it have to do with us thousands of years later? How to listen to the Torah reading and ask: what does this portion want to teach me?",
        image: "../assets/images/en/parasha-of-the-week.jpeg",
        audio: "../assets/audio/en/parasha-of-the-week-sfx4.mp3",
        hidden: true,   // as in Hebrew (Avraham, 2026-11-10): the only episode outside the niche; delete this line to bring it back
      },
      {
        title: "Why Do We Make a Bracha?",
        description: "Yedani \"just tastes\" a crumb of a cookie at the bakery, and the Rav sees him. Why do we make a bracha before we eat, do we need one even for a tiny crumb, and can't we just say Shehakol on everything?",
        image: "../assets/images/en/why-we-bless.jpeg",
        audio: "../assets/audio/en/why-we-bless-sfx6.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["cookie", "magnifier"],
            question: "How much do we have to eat before we need to make a bracha?",
            options: ["At least a whole slice", "Even one tiny crumb", "Only when we're really, really hungry", "Only if the cookie is really yummy 🍪"],
            answer: 1,
            funny: 3,
            explain: "No amount is too small for a bracha, not even a single grain.",
            audio: "../assets/audio/quiz/en/why-we-bless-q1-ask.mp3",
            cues: [10.17, 14.47, 18.66, 24.16, 28.81],
            audioOk: "../assets/audio/quiz/en/why-we-bless-q1-ok.mp3",
          },
          {
            art: ["candy", "cup", "lollipop"],
            question: "Someone said Shehakol by mistake on a food that has a different bracha. What's the halacha?",
            options: ["He has to say sorry to the food 🙇", "He must make the right bracha again", "It counts, but only after the fact", "He may never eat that food again"],
            answer: 2,
            funny: 0,
            explain: "It counts after the fact, but from the start we learn which bracha fits each food.",
            audio: "../assets/audio/quiz/en/why-we-bless-q2-ask.mp3",
            cues: [12.31, 16.61, 21.14, 25.68, 29.91],
            audioOk: "../assets/audio/quiz/en/why-we-bless-q2-ok.mp3",
          },
          {
            art: ["cookie", "chocolate", "magnifier"],
            question: "Let's say we don't know which bracha to make on a food. We tried to find out and couldn't. What do we do?",
            options: ["Eat it without a bracha", "Say every bracha I know, just to be safe", "Say Shehakol", "Ask the food which bracha it likes best 🤔"],
            answer: 2,
            funny: 3,
            explain: "When we really tried to find out and couldn't, we say Shehakol. But it's even better to eat it during a meal, where we already made a bracha on the bread.",
            audio: "../assets/audio/quiz/en/why-we-bless-q3-ask.mp3",
            cues: [13.62, 17.6, 23.1, 26.65, 31.32],
            audioOk: "../assets/audio/quiz/en/why-we-bless-q3-ok.mp3",
          },
        ],
      },
      {
        title: "How Long May We Wait Between the Bracha and Eating?",
        description: "Yedani made a bracha on an apple at recess, saw the Rav, and started telling him all about the class trip. Only then did he remember that he hadn't taken a single bite! When do we need to make the bracha again, and when is it okay to pause?",
        image: "../assets/images/en/bracha-to-eating-gap.jpeg",
        audio: "../assets/audio/en/bracha-to-eating-gap-sfx6.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["apple", "speech"],
            question: "You made a bracha on an apple, and then told a friend what happened at recess. What do you do before you eat?",
            options: ["Eat anyway, the bracha still counts", "Wait five minutes and then eat", "Ask the apple nicely to forgive you 🍎", "Make the bracha again"],
            answer: 3,
            funny: 2,
            explain: "We talked about something that has nothing to do with the food, so we make the bracha again.",
            audio: "../assets/audio/quiz/en/bracha-to-eating-gap-q1-ask.mp3",
            cues: [14.74, 19.38, 23.72, 28.37, 31.36],
            audioOk: "../assets/audio/quiz/en/bracha-to-eating-gap-q1-ok.mp3",
          },
          {
            art: ["green-apple", "hourglass"],
            question: "You made a bracha on an apple and waited a little, quietly, without talking. Do you need to make the bracha again?",
            options: ["No, there's no need to make it again", "Yes, we always make it again", "Only if the apple started to get bored 🍏", "Only if more than a minute went by"],
            answer: 0,
            funny: 2,
            explain: "If we didn't talk, there's no need to make the bracha again. But ideally, we eat right after the bracha.",
            audio: "../assets/audio/quiz/en/bracha-to-eating-gap-q2-ask.mp3",
            cues: [13.92, 18.26, 22.45, 26.86, 30.17],
            audioOk: "../assets/audio/quiz/en/bracha-to-eating-gap-q2-ok.mp3",
          },
          {
            art: ["apple", "knife"],
            question: "You're holding a big apple and want to cut it up before you eat it. When is it better to make the bracha?",
            options: ["After cutting, on the pieces", "In the middle of cutting", "Only when the apple agrees to be cut 🍎", "Before cutting, on the whole fruit"],
            answer: 3,
            funny: 2,
            explain: "It's better to make the bracha on the whole fruit, because that shows more respect for the bracha. We may cut it after the bracha, because that's part of getting the food ready.",
            audio: "../assets/audio/quiz/en/bracha-to-eating-gap-q3-ask.mp3",
            cues: [13.85, 18.28, 21.6, 26.92, 31.75],
            audioOk: "../assets/audio/quiz/en/bracha-to-eating-gap-q3-ok.mp3",
          },
        ],
      },
      {
        title: "What Bracha Do We Make on Medicine?",
        description: "Yedani is sick, and the Rav comes to visit him. Do we make a bracha on medicine? On the water we drink to swallow it? And what do we do if we remember in the middle of a cookie that we forgot to make a bracha?",
        image: "../assets/images/en/bracha-on-medicine.jpeg",
        audio: "../assets/audio/en/bracha-on-medicine-sfx7.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["pill", "drop"],
            question: "You drank water only to swallow medicine, not because you were thirsty. Do you make a bracha on the water?",
            options: ["Yes, we always make a bracha on water", "No, we don't make a bracha", "Only if the water is really cold", "Only if the cup smiles at me 🥤"],
            answer: 1,
            funny: 3,
            explain: "We don't make a bracha on water we drink only to swallow medicine, because we're not drinking it out of thirst.",
            audio: "../assets/audio/quiz/en/bracha-on-medicine-q1-ask.mp3",
            cues: [13.73, 18.63, 22.51, 27.25, 30.86],
            audioOk: "../assets/audio/quiz/en/bracha-on-medicine-q1-ok.mp3",
          },
          {
            art: ["pill", "spoon", "strawberry"],
            question: "I have medicine that tastes good. Which bracha do I make on it?",
            options: ["We never make a bracha on medicine", "Shehakol", "Borei pri ha'etz", "Ask the medicine if it's yummy 😋"],
            answer: 1,
            funny: 3,
            explain: "On medicine that tastes good we say Shehakol. On medicine that doesn't taste good, we don't make a bracha.",
            audio: "../assets/audio/quiz/en/bracha-on-medicine-q2-ask.mp3",
            cues: [13.83, 19.25, 22.43, 26.38, 29.82],
            audioOk: "../assets/audio/quiz/en/bracha-on-medicine-q2-ok.mp3",
          },
          {
            art: ["cookie", "sandwich"],
            question: "In the middle of eating you remember that you forgot to make a bracha, and your mouth is full. What do you do?",
            options: ["Signal the food to wait a second 🤫", "Make the bracha with a full mouth, the main thing is to say it", "Spit everything out", "Move the food to the side of your mouth, make the bracha, and keep eating"],
            answer: 3,
            funny: 0,
            explain: "We may not make a bracha with a full mouth. We move the food to the side of the mouth, make the bracha, and keep eating.",
            audio: "../assets/audio/quiz/en/bracha-on-medicine-q3-ask.mp3",
            cues: [15.6, 20.24, 27.48, 31.49, 38.63],
            audioOk: "../assets/audio/quiz/en/bracha-on-medicine-q3-ok.mp3",
          },
        ],
      },
      {
        title: "The Main Food and the Side Food",
        description: "At his cousin's bar mitzvah kiddush, Yedani builds a tower of tuna on one cracker. Does the cracker need a bracha too? The Rav explains what ikar and tafel mean, and why we don't make a bracha on the water we drink after a hot pepper.",
        image: "../assets/images/en/bracha-ikar-tafel.jpeg",
        audio: "../assets/audio/en/bracha-ikar-tafel-sfx6.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["fish", "cracker", "can"],
            question: "You're eating tuna spread on a cracker, and the cracker is only there to make the tuna easier to eat. Which bracha do you make?",
            options: ["Mezonos on the cracker and also Shehakol on the tuna", "Only Shehakol on the tuna", "Only Mezonos on the cracker", "Bless the cracker to be strong and not break 🍘"],
            answer: 1,
            funny: 3,
            explain: "The tuna is the main food and the cracker is the side food, so the bracha on the tuna covers the cracker too.",
            audio: "../assets/audio/quiz/en/bracha-ikar-tafel-q1-ask.mp3",
            cues: [15.97, 23.24, 27.5, 31.86, 36.68],
            audioOk: "../assets/audio/quiz/en/bracha-ikar-tafel-q1-ok.mp3",
          },
          {
            art: ["pepper", "fire", "drop"],
            question: "A boy ate a hot pepper, and drank a little water just to cool the burning. Does he make a bracha on the water?",
            options: ["Yes, we always make a bracha on water", "Only if the water is very cold", "No, the water is a side food to the pepper", "Make a bracha on the pepper so it calms down a little 🌶️"],
            answer: 2,
            funny: 3,
            explain: "The water was only there to take away the spiciness, so it's a side food to the pepper and needs no bracha. The same goes for bread we eat only to take away the spiciness.",
            audio: "../assets/audio/quiz/en/bracha-ikar-tafel-q2-ask.mp3",
            cues: [15.78, 21.74, 26.96, 32.8, 38.05],
            audioOk: "../assets/audio/quiz/en/bracha-ikar-tafel-q2-ok.mp3",
          },
          {
            art: ["can", "cracker"],
            question: "You made Shehakol on the tuna, and only afterward decided to add a cracker you hadn't thought of before. What do you do?",
            options: ["Make a bracha on the cracker too", "No bracha, the bracha on the tuna covers everything", "Give up and don't eat the tuna", "Give up on the cracker"],
            answer: 0,
            funny: null,
            explain: "The side food is covered only if we already planned to eat it with the main food when we made the bracha, or if we're always used to eating them together.",
            audio: "../assets/audio/quiz/en/bracha-ikar-tafel-q3-ask.mp3",
            cues: [15, 19.25, 25.81, 30.27, 33.03],
            audioOk: "../assets/audio/quiz/en/bracha-ikar-tafel-q3-ok.mp3",
          },
        ],
      },
      {
        title: "Which Bracha Comes First?",
        description: "Yedani comes to the Rav's housewarming and finds a giant plate: cookies, grapes, dates, apples and cucumbers. Which bracha comes first? The memory sign MaGA'Sh, the fruit we love most, and the Seven Species.",
        image: "../assets/images/en/bracha-precedence.jpeg",
        audio: "../assets/audio/en/bracha-precedence-sfx9.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["cookie", "apple"],
            question: "There's a cookie and an apple on the table. Which bracha comes first?",
            options: ["The apple, because it's healthier", "The cookie, because Mezonos comes before Ha'etz", "Whatever is closest to my plate", "Whichever one shouts the loudest, 'Eat me first!' 🍪"],
            answer: 1,
            funny: 3,
            explain: "By the memory sign MaGA'Sh: Mezonos, Hagafen, Ha'etz, Ha'adamah, Shehakol. So Mezonos comes before Ha'etz.",
            audio: "../assets/audio/quiz/en/bracha-precedence-q1-ask.mp3",
            cues: [12.12, 16.34, 22.86, 27.44, 32.43],
            audioOk: "../assets/audio/quiz/en/bracha-precedence-q1-ok.mp3",
          },
          {
            art: ["apple", "palm"],
            question: "You have an apple and a date in front of you, and you love them both the same. Which one do you make the bracha on?",
            options: ["The date, because it's one of the Seven Species", "The apple, because it's bigger", "Count the seeds and let them decide 🍎", "Whichever was cut first"],
            answer: 0,
            funny: 2,
            explain: "When we love them both the same, the fruit from the Seven Species comes first.",
            audio: "../assets/audio/quiz/en/bracha-precedence-q2-ask.mp3",
            cues: [15.12, 20.6, 25.22, 30.24, 33.55],
            audioOk: "../assets/audio/quiz/en/bracha-precedence-q2-ok.mp3",
          },
          {
            art: ["grapes", "palm"],
            question: "You have grapes and dates in front of you, and you love them both the same. Which one do you make the bracha on?",
            options: ["The grapes", "Whichever is sweeter", "The dates, because they're closer to the word 'land'", "Whichever my brother hasn't grabbed yet 😋"],
            answer: 2,
            funny: 3,
            explain: "The dates are mentioned second after the second 'land', and the grapes third after the first 'land'.",
            audio: "../assets/audio/quiz/en/bracha-precedence-q3-ask.mp3",
            cues: [13.13, 15.82, 19.11, 24.61, 28.4],
            audioOk: "../assets/audio/quiz/en/bracha-precedence-q3-ok.mp3",
          },
        ],
      },
      {
        title: "What If the Chocolate Milk Spills?",
        description: "Yedani made a bracha on a cup of chocolate milk, and the cat spilled it. Does he need a new bracha on the next cup? And what about an orange that fell on the floor right after the bracha? A conversation between Yedani and the Rav.",
        image: "../assets/images/en/spilled-chocolate-milk.jpeg",
        audio: "../assets/audio/en/spilled-chocolate-milk-sfx7.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["milk", "chocolate", "cat"],
            question: "You made Shehakol on a cup of chocolate milk, and it spilled before you drank. Mommy made a new cup. What do you do?",
            options: ["Make the bracha again on the new cup", "No bracha, the first one still counts", "Ask the cat to make the bracha for us this time 🐱", "Drink without a bracha, since we already made one today"],
            answer: 0,
            funny: 2,
            explain: "The bracha was on the cup that spilled, so we make a new bracha on the new cup.",
            audio: "../assets/audio/quiz/en/spilled-chocolate-milk-q1-ask.mp3",
            cues: [15.52, 20.58, 25.95, 31.49, 37.36],
            audioOk: "../assets/audio/quiz/en/spilled-chocolate-milk-q1-ok.mp3",
          },
          {
            art: ["milk", "cup"],
            question: "And what if the second cup was already in front of you when you made the bracha on the first one?",
            options: ["Then it doesn't need a bracha", "It needs a new bracha, because when you made the bracha you didn't plan to drink from it", "We make only half a bracha", "Drink both at once, just to be safe 🥤"],
            answer: 1,
            funny: 3,
            explain: "When you made the bracha you meant to drink only from the first cup, so the bracha doesn't cover the second one.",
            audio: "../assets/audio/quiz/en/spilled-chocolate-milk-q2-ask.mp3",
            cues: [14.12, 18.57, 28.09, 32.72, 37.63],
            audioOk: "../assets/audio/quiz/en/spilled-chocolate-milk-q2-ok.mp3",
          },
          {
            art: ["orange", "sparkles"],
            question: "You made a bracha on an orange, and it fell on the floor and got dirty. What's the best thing to do?",
            options: ["You must eat all of it, even if it's dirty", "Skip it without a second thought", "If you can, taste a little of it, so the bracha won't be for nothing", "Tell the orange, 'It's okay, it happens to everyone' 🍊"],
            answer: 2,
            funny: 3,
            explain: "We don't have to force ourselves to eat food that doesn't taste good to us, but if we can, it's better to taste a little, so the bracha won't be for nothing.",
            audio: "../assets/audio/quiz/en/spilled-chocolate-milk-q3-ask.mp3",
            cues: [12.88, 18.41, 22.53, 30.36, 35.8],
            audioOk: "../assets/audio/quiz/en/spilled-chocolate-milk-q3-ok.mp3",
          },
        ],
      },
      {
        title: "What Bracha Do We Make on Pizza?",
        description: "Yedani goes up to the Rav with a question: is it true that one slice of pizza is Mezonos and two slices are HaMotzi? What Sephardim and Ashkenazim do, and why the amount we eat can change the bracha.",
        image: "../assets/images/en/bracha-on-pizza.jpeg",
        audio: "../assets/audio/en/bracha-on-pizza-sfx7.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["pizza", "cheese"],
            question: "Which bracha do Sephardim make on one slice of pizza?",
            options: ["HaMotzi", "Mezonos", "Shehakol", "'Borei pri ha-cheese' 🍕"],
            answer: 0,
            funny: 3,
            explain: "Sephardim make HaMotzi even on one slice of pizza.",
            audio: "../assets/audio/quiz/en/bracha-on-pizza-q1-ask.mp3",
            cues: [10.66, 13.59, 16.43, 19.34, 22.56],
            audioOk: "../assets/audio/quiz/en/bracha-on-pizza-q1-ok.mp3",
          },
          {
            art: ["pizza", "tap", "baguette"],
            question: "An Ashkenazi plans to eat two or more slices of pizza. Which bracha does he make?",
            options: ["Mezonos, just like on one slice", "He washes his hands and makes HaMotzi", "Mezonos twice, once for each slice", "He asks the pizza delivery guy 🛵"],
            answer: 1,
            funny: 3,
            explain: "When we eat an amount that a regular person would make a real, filling meal of, the food counts like bread: we wash our hands and make HaMotzi.",
            audio: "../assets/audio/quiz/en/bracha-on-pizza-q2-ask.mp3",
            cues: [13.21, 18.42, 23.94, 30.07, 33.44],
            audioOk: "../assets/audio/quiz/en/bracha-on-pizza-q2-ok.mp3",
          },
          {
            art: ["plate", "pizza", "clock"],
            question: "How do we decide how much food is 'a real meal'?",
            options: ["By the size of the pizza box", "By how much I'm used to eating", "By how loudly my tummy is growling 😋", "By how much an average person eats at lunch or supper to feel full"],
            answer: 3,
            funny: 2,
            explain: "Not by what each of us is used to eating, but by the amount an average person eats at a meal to feel full.",
            audio: "../assets/audio/quiz/en/bracha-on-pizza-q3-ask.mp3",
            cues: [10.55, 14.87, 19.65, 25.37, 33.42],
            audioOk: "../assets/audio/quiz/en/bracha-on-pizza-q3-ok.mp3",
          },
        ],
      },
      {
        title: "What Bracha Do We Make When We Only Taste?",
        description: "Ima asks Yedani to taste the Shabbos soup and check if it needs salt, and right then the Rav knocks on the door. Do we make a bracha on a taste? What do we do when we want to taste and swallow, too, and what bracha do we make when we eat or drink only to help something that got stuck in our throat go down?",
        image: "../assets/images/en/bracha-when-tasting.jpeg",
        audio: "../assets/audio/en/bracha-when-tasting-sfx3.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["spoon", "magnifier"],
            question: "I tasted a food to check if it needs salt. I didn't swallow it, I took out what I put in my mouth. Do I need to make a bracha?",
            options: ["Yes, we make a bracha on every taste", "No bracha is needed", "Only if it really needs salt", "Only if Ima is watching 👀"],
            answer: 1,
            funny: 3,
            explain: "A person who tastes a food and doesn't swallow it, but takes out what he put in his mouth, does not need to make a bracha.",
            audio: "../assets/audio/quiz/en/bracha-when-tasting-q1-ask.mp3",
            cues: [18.8, 24.44, 28.25, 33.46, 37.32],
            audioOk: "../assets/audio/quiz/en/bracha-when-tasting-q1-ok.mp3",
          },
          {
            art: ["spoon", "cat", "sparkles"],
            question: "I want to taste the food and swallow it, too. What is the simple solution?",
            options: ["Swallow fast, without thinking about anything", "Make the bracha only after I finish tasting", "Ask the cat to taste it for me 🐱", "Before putting the food in my mouth, have in mind that I want to eat it, no matter how it tastes, and then make a bracha and swallow"],
            answer: 3,
            funny: 2,
            explain: "Before we put the food into our mouth, we have in mind that we want to eat it, no matter how it tastes. In that case we can certainly make a bracha and swallow.",
            audio: "../assets/audio/quiz/en/bracha-when-tasting-q2-ask.mp3",
            cues: [12.01, 17.5, 23.33, 28.41, 40.98],
            audioOk: "../assets/audio/quiz/en/bracha-when-tasting-q2-ok.mp3",
          },
          {
            art: ["tap", "bread", "drop"],
            question: "Something got stuck in my throat, and I drank water only to help it go down, not because I was thirsty. Do I need to make a bracha on the water?",
            options: ["No bracha. We make a bracha on water only when we drink it because we are thirsty", "Yes, we always make a bracha on water", "Only if I coughed really hard 😮‍💨", "Only on the second cup"],
            answer: 0,
            funny: 2,
            explain: "On water that we drink not because we are thirsty, but to help something go down, we don't make a bracha. But on a drink that is not water, or on any food, we do.",
            audio: "../assets/audio/quiz/en/bracha-when-tasting-q3-ask.mp3",
            cues: [15.57, 23.8, 29, 33.2, 36.31],
            audioOk: "../assets/audio/quiz/en/bracha-when-tasting-q3-ok.mp3",
          },
        ],
      },
      {
        title: "What Bracha Do We Make on a Lemon?",
        description: "Yedani opened a stand next to his house, and so far the only customer is Yedani himself. When the Rav walks by, Yedani asks: what bracha do we make on a lemon, and what changes when we sprinkle sugar on it? Also: the bracha on popcorn and on a banana, and what to do when we can't remember if we made a bracha.",
        image: "../assets/images/en/bracha-on-lemon.jpeg",
        audio: "../assets/audio/en/bracha-on-lemon-sfx3.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["lemon", "sparkles"],
            question: "I have a very sour lemon, so sour that people are not able to eat it at all. I happen to love it. What bracha do we make on it?",
            options: ["Borei pri ha'etz", "Shehakol", "We don't make a bracha on it", "Only if I manage not to make a sour face 🍋"],
            answer: 2,
            funny: 3,
            explain: "On a very sour lemon, one that people are not able to eat at all, we don't make a bracha, even if you think it's tasty.",
            audio: "../assets/audio/quiz/en/bracha-on-lemon-q1-ask.mp3",
            cues: [17.66, 20.81, 23.62, 27.4, 32.35],
            audioOk: "../assets/audio/quiz/en/bracha-on-lemon-q1-ok.mp3",
          },
          {
            art: ["popcorn", "fire"],
            question: "What bracha do we make on popcorn?",
            options: ["Borei pri ha'adamah", "Borei pri ha'etz", "No bracha, because it pops out of the pot before we get a chance 🍿", "Mezonos"],
            answer: 0,
            funny: 2,
            explain: "On popcorn we make Borei pri ha'adamah. And someone who made Shehakol has also fulfilled his obligation.",
            audio: "../assets/audio/quiz/en/bracha-on-lemon-q2-ask.mp3",
            cues: [9.06, 12.68, 16.65, 23.93, 26.11],
            audioOk: "../assets/audio/quiz/en/bracha-on-lemon-q2-ok.mp3",
          },
          {
            art: ["cake", "magnifier"],
            question: "I was in the middle of eating cake, and suddenly I couldn't remember if I made a bracha or not. What do we do?",
            options: ["Make the bracha again, just to be safe", "Ask the cake if it remembers 🍰", "Stop eating the cake right away", "Keep eating, and don't make the bracha again"],
            answer: 3,
            funny: 1,
            explain: "Someone who isn't sure if he made a bracha does not make it again, and he may keep eating. And if he can hear the bracha from someone else, or think it in his heart, it is a good idea to do so.",
            audio: "../assets/audio/quiz/en/bracha-on-lemon-q3-ask.mp3",
            cues: [15.52, 20.79, 25.2, 30.62, 35.27],
            audioOk: "../assets/audio/quiz/en/bracha-on-lemon-q3-ok.mp3",
          },
        ],
      },
      {
        title: "Can a Friend's Bracha Count for Me?",
        description: "At a class party Yedani hears Shmulik make a bracha on his cookie, and thinks that now he can eat without a bracha of his own. The Rav stops him just before the bite and explains: when does someone else's bracha count for us, the four details we need to know, and what is special about the bracha after eating.",
        image: "../assets/images/en/bracha-from-another.jpeg",
        audio: "../assets/audio/en/bracha-from-another-sfx3.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["cookie", "speech"],
            question: "A friend makes a bracha so that it will count for me, too. Does he himself need to eat or drink?",
            options: ["No, it's enough that he makes the bracha", "Yes, he also needs to eat or drink from the thing he is making the bracha on", "Only if I leave some for him 😋", "Only if he is very hungry"],
            answer: 1,
            funny: 2,
            explain: "The one who makes the bracha also needs to eat or drink from the thing he is making the bracha on. He can't make a bracha only for someone else.",
            audio: "../assets/audio/quiz/en/bracha-from-another-q1-ask.mp3",
            cues: [13.1, 18.62, 26.95, 31.21, 34.78],
            audioOk: "../assets/audio/quiz/en/bracha-from-another-q1-ok.mp3",
          },
          {
            art: ["speech", "hourglass"],
            question: "A friend made a bracha, and I started listening only from the middle. Did it count for me?",
            options: ["Yes, the main thing is that I heard the end", "Yes, if my friend promises to tell me how it started 🤝", "No. It counts only when we hear the bracha from beginning to end, and answer Amen", "Yes, if I answer Amen really loudly"],
            answer: 2,
            funny: 1,
            explain: "Someone else's bracha counts for us only if we heard it from beginning to end, and answered Amen.",
            audio: "../assets/audio/quiz/en/bracha-from-another-q2-ask.mp3",
            cues: [12.58, 18.04, 23.43, 32.99, 37.88],
            audioOk: "../assets/audio/quiz/en/bracha-from-another-q2-ok.mp3",
          },
          {
            art: ["cake", "speech", "sparkles"],
            question: "I don't know the bracha after eating by heart, and I don't have a bencher. What is the best thing to do?",
            options: ["Say the bracha together with the one who is saying it, word by word", "Just listen and answer Amen", "Wait for the bencher to come to me by itself 📖", "Skip the bracha"],
            answer: 0,
            funny: 2,
            explain: "With a bracha after eating, except for Birkat Hamazon, we should not rely on hearing it from someone else. So it is best to say it together with him, word by word.",
            audio: "../assets/audio/quiz/en/bracha-from-another-q3-ask.mp3",
            cues: [13.9, 21.04, 25.81, 31.6, 34.33],
            audioOk: "../assets/audio/quiz/en/bracha-from-another-q3-ok.mp3",
          },
        ],
      },
      {
        title: "Shomea Ke'oneh: One Who Hears Is Like One Who Says",
        description: "At recess Shmulik makes a bracha on the cookies for Yedani, too, and then Yedani finds dark dots in his cookie and changes his mind. May he decide not to eat? The Rav explains what 'Shomea ke'oneh' means, when a bracha is said for nothing, and what to do when we leave out the words 'Melech ha'olam'.",
        image: "../assets/images/en/shomea-keoneh.jpeg",
        audio: "../assets/audio/en/shomea-keoneh-sfx3.mp3",
        niche: "brachot",
        quiz: [
          {
            art: ["speech", "sparkles"],
            question: "What does the rule 'Shomea ke'oneh' mean?",
            options: ["Someone who hears a bracha has to make it again himself", "Someone who hears his mother calling has to answer: I'm coming! 🏃", "Someone who heard a bracha from his friend, and had in mind that it should count for him, is considered as if he made the bracha himself", "Someone who hears a bracha has to answer out loud"],
            answer: 2,
            funny: 1,
            explain: "A person who heard a bracha from his friend, and had in mind that it should count for him, is really considered as if he made the bracha himself.",
            audio: "../assets/audio/quiz/en/shomea-keoneh-q1-ask.mp3",
            cues: [9.7, 16.11, 22.93, 34.88, 40.28],
            audioOk: "../assets/audio/quiz/en/shomea-keoneh-q1-ok.mp3",
          },
          {
            art: ["cookie", "chocolate"],
            question: "A friend made a bracha on cookies for me, too, and I answered Amen. Then I decided not to eat. Is there a problem with that?",
            options: ["Yes, it is a bracha said for nothing, because it is considered as if I made the bracha myself", "No problem, I can always change my mind", "No problem, the cookie will wait for me until tomorrow 🍪", "The only problem is that my friend will be insulted"],
            answer: 0,
            funny: 2,
            explain: "If you answered Amen after your friend's bracha, it is considered as if you made the bracha yourself, and if you don't eat, it is a bracha said for nothing. But if you did not answer Amen, you may change your mind.",
            audio: "../assets/audio/quiz/en/shomea-keoneh-q2-ask.mp3",
            cues: [16.34, 25.4, 30.5, 36, 40.41],
            audioOk: "../assets/audio/quiz/en/shomea-keoneh-q2-ok.mp3",
          },
          {
            art: ["apple", "speech"],
            question: "I made a bracha, and by mistake I left out the words 'Melech ha'olam'. What do we do?",
            options: ["Nothing, the bracha counts", "Whisper 'Melech ha'olam' to the apple 🍎", "Eat fast, before anyone notices", "The bracha does not count, and I need to go back and make it again"],
            answer: 3,
            funny: 1,
            explain: "Someone who made a bracha and by mistake left out Hashem's name, or the words 'Melech ha'olam', has not fulfilled the obligation, and needs to make the bracha again.",
            audio: "../assets/audio/quiz/en/shomea-keoneh-q3-ask.mp3",
            cues: [12.53, 17.62, 22.47, 27.37, 33.57],
            audioOk: "../assets/audio/quiz/en/shomea-keoneh-q3-ok.mp3",
          },
        ],
      },
    ],
  },
  {
    id: "wonders",
    name: "Wonders of Creation",
    icon: "🦋",
    color: "#4caf6d",
    type: "audio",
    tagline: "Audio tours through the natural world - animals, plants, and amazing phenomena that show how everything was created with wisdom.",
    episodes: [
      {
        title: "The Amazing Bat",
        description: "How can a bat fly at night, in total darkness, without crashing into anything? Discover the amazing secret of the only mammal in the world that can really fly.",
        images: ["../assets/images/en/amazing-bat-main.jpeg", "../assets/images/en/amazing-bat.jpeg"],
        audio: "../assets/audio/en/amazing-bat-sfx4.mp3",
      },
      {
        title: "The Platypus",
        description: "An animal with fur like a mammal, a bill like a duck, and webbed feet - that lays eggs! Meet the platypus, one of the strangest and most surprising animals in the world.",
        images: ["../assets/images/en/platypus-main.jpeg", "../assets/images/en/platypus.jpeg"],
        audio: "../assets/audio/en/platypus-sfx4.mp3",
      },
      {
        title: "The Wise Builder",
        description: "A creature that can cut down whole trees with its teeth, and build its own house inside the water. Why there, of all places? Meet the beaver, one of the most talented builders in all of nature.",
        image: "../assets/images/en/wise-builder.jpeg",
        images: ["../assets/images/en/wise-builder.jpeg", "../assets/images/en/wise-builder-photo.jpeg"],
        audio: "../assets/audio/en/wise-builder-sfx4.mp3",
      },
      {
        title: "The Poison Dart Frogs",
        description: "Tiny, colorful, shiny frogs that are considered some of the most poisonous animals in the world. Why are they called poison dart frogs, and how do they become poisonous when they aren't even born that way?",
        image: "../assets/images/en/poison-dart-frogs.jpeg",
        images: ["../assets/images/en/poison-dart-frogs.jpeg", "../assets/images/en/poison-dart-frogs-photo.jpeg"],
        audio: "../assets/audio/en/poison-dart-frogs-sfx4.mp3",
      },
      {
        title: "The Amazing Sea Snails",
        description: "Sea snails aren't like the snails in the garden: some come in all the colors of the rainbow, some change shape and glow in the dark, and some can even grow a whole new body from just their head!",
        image: "../assets/images/en/berele-come-out.jpeg",
        images: ["../assets/images/en/berele-come-out.jpeg", "../assets/images/en/berele-come-out-photo.jpeg"],
        audio: "../assets/audio/en/berele-come-out-sfx4.mp3",
      },
    ],
  },
  {
    id: "parasha-what",
    name: "This Week's Parsha",
    icon: "📜",
    color: "#3aa8e0",
    type: "audio",
    tagline: "The story of the weekly Torah portion in simple, clear language - a short episode you can listen to on the way to school.",
    episodes: [
      {
        title: "Parashat Bereishit",
        parasha: "בראשית",
        description: "The six days of creation, Adam and Eve in the Garden of Eden, and the story of Cain and Abel - and the big lesson of the parsha about the power to choose, every single day.",
        image: "../assets/images/en/parasha-bereishit.jpeg",
        audio: "../assets/audio/en/parasha-bereishit-sfx3.mp3",
      },
      {
        title: "Parashat Noach",
        parasha: "נח",
        description: "The flood, Noah's ark and the animals that entered two by two, all the way to the Tower of Babel - and an important message: even when everyone around us is heading in one direction, we can still choose our own path.",
        image: "../assets/images/en/parasha-noach.jpeg",
        audio: "../assets/audio/en/parasha-noach-sfx3.mp3",
      },
      {
        title: "Parashat Lech Lecha",
        parasha: "לך לך",
        description: "Avraham Avinu leaves his home and everything he knows, sets out on a journey to an unfamiliar land, faces difficult tests - and in the end is given a special covenant with Hashem. A journey of faith that begins with two words: Lech Lecha.",
        image: "../assets/images/en/parasha-lechlecha.jpeg",
        audio: "../assets/audio/en/parasha-lechlecha-sfx3.mp3",
      },
      {
        title: "Parashat Vayera",
        parasha: "וירא",
        description: "Avraham Avinu welcomes guests at the entrance of his tent, prays for Sodom, rejoices at Yitzchak's birth and stands up to the test of the Akeidah - and what we learn from his total devotion.",
        image: "../assets/images/en/parasha-vayera.jpeg",
        audio: "../assets/audio/en/parasha-vayera-sfx3.mp3",
      },
      {
        title: "Parashat Chayei Sarah",
        parasha: "חיי שרה",
        description: "Sarah Imeinu passes away, and Avraham Avinu buys the Cave of Machpelah and sends his servant Eliezer to Charan to find a wife for Yitzchak. What happened at the well, and what we learn from Rivka Imeinu, who didn't wait to be asked before she helped.",
        image: "../assets/images/en/parasha-chayei-sarah.jpeg",
        audio: "../assets/audio/en/parasha-chayei-sarah-sfx3.mp3",
      },
      {
        title: "Parashat Toldot",
        parasha: "תולדות",
        description: "Yaakov and Esav are born, and very soon it's clear how different they are. The lentil stew and the sale of the firstborn rights, the blessings Yaakov receives from his father Yitzchak, and the great escape to Charan.",
        image: "../assets/images/en/parasha-toldot.jpeg",
        audio: "../assets/audio/en/parasha-toldot-sfx3.mp3",
      },
      {
        title: "Parashat Vayetze",
        parasha: "ויצא",
        description: "Yaakov runs away from Esav and goes out to Charan. The dream of the ladder, seven years for Rachel and Lavan's trick, the twelve tribes, the spotted and speckled sheep, and the escape home with Lavan chasing after him.",
        image: "../assets/images/en/parasha-vayetze.jpeg",
        audio: "../assets/audio/en/parasha-vayetze-sfx3.mp3",
      },
      {
        title: "Parashat Vayishlach",
        parasha: "וישלח",
        description: "Yaakov returns to Eretz Yisrael and prepares to meet Esav: prayer, getting ready for war, and gifts. The meeting that ends in a hug, what happened in Shechem, the new name Yisrael, and the passing of Rachel on the way to Efras.",
        image: "../assets/images/en/parasha-vayishlach-v3.jpeg",
        audio: "../assets/audio/en/parasha-vayishlach-sfx3.mp3",
      },
      {
        title: "Parashat Vayeshev",
        parasha: "וישב",
        description: "Yosef and the striped coat, the dreams and the brothers' jealousy, the sale to Egypt, the test in Potifar's house, and the prison with the chief wine butler and the chief baker.",
        image: "../assets/images/en/parasha-vayeshev-v3.jpeg",
        audio: "../assets/audio/en/parasha-vayeshev-sfx4.mp3",
      },
      {
        title: "Parashat Miketz",
        parasha: "מקץ",
        description: "Pharaoh dreams two strange dreams, and Yosef is brought out of prison to explain them. Yosef becomes second to the king of Egypt, the seven years of plenty and the seven years of famine come, the brothers go down to Egypt to buy food and do not recognize him, and the silver goblet is found in Binyamin's sack.",
        image: "../assets/images/en/parasha-miketz.jpeg",
        audio: "../assets/audio/en/parasha-miketz-sfx3.mp3",
      },
      {
        title: "Parashat Vayigash",
        parasha: "ויגש",
        description: "Yehuda steps up to Yosef and offers to stay in Egypt as a slave in place of Binyamin. Yosef tells his brothers who he really is and calms them down, the wagons he sends bring Yaakov's spirit back to life, and Yaakov and his whole family, seventy people, go down to Egypt and settle in the land of Goshen.",
        image: "../assets/images/en/parasha-vayigash.jpeg",
        audio: "../assets/audio/en/parasha-vayigash-sfx3.mp3",
      },
      {
        title: "Parashat Vayechi",
        parasha: "ויחי",
        description: "Yaakov Avinu blesses Efraim and Menashe with the words \"May Hashem make you like Efraim and Menashe\", blesses all of his sons before he passes away, and is buried in the Cave of Machpelah as he asked. Yosef calms his brothers' fears, and here the book of Bereishit comes to an end.",
        image: "../assets/images/en/parasha-vayechi.jpeg",
        audio: "../assets/audio/en/parasha-vayechi-sfx3.mp3",
      },
      {
        title: "Parashat Shemot",
        parasha: "שמות",
        description: "The children of Israel are made slaves in Egypt, and baby Moshe is hidden in a basket among the reeds and saved by Pharaoh's daughter. Moshe runs away to Midian and meets Yitro, Hashem calls to him from the burning bush and sends him to take the children of Israel out of Egypt, and Pharaoh refuses to let them go.",
        image: "../assets/images/en/parasha-shemot.jpeg",
        audio: "../assets/audio/en/parasha-shemot-sfx3.mp3",
      },
    ],
  },
  {
    id: "parasha-idea",
    name: "An Idea from the Parsha",
    icon: "💡",
    color: "#f2c230",
    type: "audio",
    tagline: "One deep, practical idea, straight from the weekly Torah portion.",
    episodes: [
      {
        title: "A Thought on Parashat Bereishit",
        parasha: "בראשית",
        description: "What does it mean that man was created \"in the image of Hashem\"? An idea about the tremendous power that every single Jew holds - and why we should never take it for granted.",
        image: "../assets/images/en/parasha-idea-bereishit.jpeg",
        audio: "../assets/audio/en/parasha-idea-bereishit-sfx3.mp3",
        pdf: "../assets/pdf/parasha-idea-bereishit-en.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "A Thought on Parashat Noach",
        parasha: "נח",
        description: "Why were the animals swept away in the flood too, when they can't choose between good and evil? A deep idea about how much power our choices have to influence everything around us - for good, and for bad.",
        image: "../assets/images/en/parasha-idea-noach.jpeg",
        audio: "../assets/audio/en/parasha-idea-noach-sfx3.mp3",
        pdf: "../assets/pdf/parasha-idea-noach-en.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "A Thought on Parashat Lech Lecha",
        parasha: "לך לך",
        description: "Avraham Avinu and Lot both face an important choice. One chooses based on what looks good, and the other chooses based on what's right. Which kind of choice do we make, every single day?",
        image: "../assets/images/en/parasha-idea-lechlecha.jpeg",
        audio: "../assets/audio/en/parasha-idea-lechlecha-sfx7.mp3",
        pdf: "../assets/pdf/parasha-idea-lechlecha-en.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "A Thought on Parashat Vayera",
        parasha: "וירא",
        description: "Why does Avraham Avinu start by asking for fifty righteous people, and not right away for ten? A thought about how to go far - step by step, until even what seems impossible becomes possible.",
        image: "../assets/images/en/parasha-idea-vayera.jpeg",
        audio: "../assets/audio/en/parasha-idea-vayera-sfx5.mp3",
        pdf: "../assets/pdf/parasha-idea-vayera-en.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "A Thought on Parashat Chayei Sarah",
        parasha: "חיי שרה",
        description: "Why may Yitzchak not leave Eretz Yisrael, while his son Yaakov does go down to Charan? A thought about the personal role of each one of us - and why we shouldn't just live the way others live.",
        image: "../assets/images/en/parasha-idea-chayei-sarah.jpeg",
        audio: "../assets/audio/en/parasha-idea-chayei-sarah-sfx5.mp3",
        pdf: "../assets/pdf/parasha-idea-chayei-sarah-en.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
      {
        title: "A Thought on Parashat Vayetze",
        parasha: "ויצא",
        description: "Why does Yaakov, the man of truth, meet lies and tricks all his life? A thought about our own tests - and why, exactly where things are hardest for us, we discover how much strength we have inside.",
        image: "../assets/images/en/parasha-idea-vayetze.jpeg",
        audio: "../assets/audio/en/parasha-idea-vayetze-sfx5.mp3",
        pdf: "../assets/pdf/parasha-idea-vayetze-en.pdf",
        pointsItemKey: "parasha-report-weekly",
      },
    ],
  },
  {
    id: "enlightenment",
    name: "A Spark of Knowledge",
    icon: "📚",
    color: "#9b6fd1",
    type: "audio",
    tagline: "General knowledge and science, presented tastefully, to broaden horizons without losing our identity.",
    episodes: [
      {
        title: "The Invention of Writing",
        description: "Five thousand years ago, knowledge could only be passed down by memory. How writing began with clay tablets and symbols - and how it changed human life forever.",
        image: "../assets/images/en/invention-of-writing.jpeg",
        audio: "../assets/audio/en/invention-of-writing-sfx4.mp3",
      },
      {
        title: "Journey to the Ocean Depths",
        description: "A submarine sinks into the ocean, the light fades, and the adventure begins - meet the anglerfish with its mysterious flashlight, giant tube worms living by underwater volcanoes, and a giant jellyfish with tentacles up to thirty meters long.",
        image: "../assets/images/en/ocean-depths-journey.jpeg",
        audio: "../assets/audio/en/ocean-depths-journey-sfx4.mp3",
      },
      {
        title: "How Does a Phone Carry Our Voice?",
        description: "We talk to a friend on the other side of the world, and they hear us in an instant. The amazing journey of our voice: sound waves, a microphone, electrical signals, radio waves and a speaker.",
        image: "../assets/images/en/how-phone-carries-voices.jpeg",
        audio: "../assets/audio/en/how-phone-carries-voices-sfx5.mp3",
      },
      {
        title: "The Story of Plastic",
        description: "How was plastic born, why did it take over the world, and what big problem was discovered later? A journey from the oil deep underground to the recycling bin - and what each of us can do.",
        image: "../assets/images/en/story-of-plastic.jpeg",
        audio: "../assets/audio/en/story-of-plastic-sfx4.mp3",
      },
      {
        title: "Who Moved the Clock?",
        description: "Why do we move the clock twice a year? From Benjamin Franklin's candles, through the First World War, all the way to summer time in Israel - the story of one hour that moved.",
        image: "../assets/images/en/who-moved-the-clock.jpeg",
        audio: "../assets/audio/en/who-moved-the-clock-sfx5.mp3",
      },
    ],
  },
  {
    id: "spot-diff",
    name: "Spot the Difference",
    icon: "🔍",
    color: "#f26d7d",
    type: "spot-diff",
    tagline: "A picture game - compare the two pictures and find all the differences between them.",
    episodes: [
      {
        title: "The Garden of Eden",
        parasha: "בראשית",
        parashaEn: "Parashat Bereishit",
        description: "A Parashat Bereishit picture: the Garden of Eden with the apple tree, the river and its fish, the animals, the sun, the moon and the stars. Compare the two pictures and find the 10 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-bereishit-color-a.jpg",
        imageB: "../assets/images/spot-diff-bereishit-color-b.jpg",
        coloringPage: "../assets/images/coloring/bereishit.jpg",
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
        title: "Noah's Ark and the Rainbow",
        parasha: "נח",
        parashaEn: "Parashat Noach",
        description: "A Parashat Noach picture: the animals walk down from the ark onto dry land, with a rainbow in the sky. Compare the two pictures and find the 10 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-noach-color-a.jpg",
        imageB: "../assets/images/spot-diff-noach-color-b.jpg",
        coloringPage: "../assets/images/coloring/noach.jpg",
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
        title: "Avraham's Caravan",
        parasha: "לך לך",
        parashaEn: "Parashat Lech Lecha",
        description: "A Parashat Lech Lecha picture: a caravan of camels on the journey to the Land of Canaan, tents, a well and an altar, with stars in the sky. Compare the two pictures and find the 10 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-lechlecha-color-a.jpg",
        imageB: "../assets/images/spot-diff-lechlecha-color-b.jpg",
        coloringPage: "../assets/images/coloring/lechlecha.jpg",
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
        title: "Avraham's Open Tent",
        parasha: "וירא",
        parashaEn: "Parashat Vayera",
        description: "A Parashat Vayera picture: Avraham's tent, open on all sides under the tamarisk tree, a table set for guests, a well, a donkey carrying wood, and the ram caught in the thicket. Compare the two pictures and find the 10 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-vayera-color-a.jpg",
        imageB: "../assets/images/spot-diff-vayera-color-b.jpg",
        coloringPage: "../assets/images/coloring/vayera.jpg",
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
        title: "The Well Outside the City",
        parasha: "חיי שרה",
        parashaEn: "Parashat Chayei Sarah",
        description: "A Parashat Chayei Sarah picture: the well outside the city, camels resting and drinking from the trough, a water jug and a chest of bracelets, palm trees, and a cave in the field on the hill. Compare the two pictures and find the 10 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-chayei-sarah-color-a.jpg",
        imageB: "../assets/images/spot-diff-chayei-sarah-color-b.jpg",
        coloringPage: "../assets/images/coloring/chayei-sarah.jpg",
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
        title: "The Shepherds' Well",
        parasha: "ויצא",
        parashaEn: "Parashat Vayetze",
        description: "A Parashat Vayetze picture: the well with the big stone over its mouth, spotted and striped sheep and goats by the trough, peeled sticks, the shepherds' tents, and on the hill a heap of stones with a standing stone and a jug of oil. Compare the two pictures and find the 10 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-vayetze-color-a.jpg",
        imageB: "../assets/images/spot-diff-vayetze-color-b.jpg",
        coloringPage: "../assets/images/coloring/vayetze.jpg",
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
        title: "The Tent and the Field",
        parasha: "תולדות",
        parashaEn: "Parashat Toldot",
        description: "A Parashat Toldot picture: Yaakov's tent and the lentil stew on the fire, Yitzchak's field with its sheaves of wheat, the wells, two young goats, and Esav's bow and quiver hanging on the tree. Compare the two pictures and find the 10 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-toldot-color-a.jpg",
        imageB: "../assets/images/spot-diff-toldot-color-b.jpg",
        coloringPage: "../assets/images/coloring/toldot.jpg",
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
        title: "The Gift for Esav",
        parasha: "וישלח",
        parashaEn: "Parashat Vayishlach",
        description: "A Parashat Vayishlach picture: the flocks Yaakov sends to Esav walk beside the Yabok stream, one drove after another with space between them: goats, sheep, camels, cows, and donkeys with a little foal. The sun is rising, and across the stream are the shelters for the animals. Compare the two pictures and find the 10 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-vayishlach-color-a.jpg",
        imageB: "../assets/images/spot-diff-vayishlach-color-b.jpg",
        coloringPage: "../assets/images/coloring/vayishlach.jpg",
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
        title: "The Well in the Desert",
        parasha: "וישב",
        parashaEn: "Parashat Vayeshev",
        description: "A Parashat Vayeshev picture: the well in the desert, Joseph's coat of many colors, a donkey with a sack, a palm tree, sheep and pomegranates. Compare the two pictures and find the 8 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-vayeshev2-color-a.jpg",
        imageB: "../assets/images/spot-diff-vayeshev2-color-b.jpg",
        coloringPage: "../assets/images/coloring/vayeshev2.jpg",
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
      {
        title: "Pharaoh's Dream",
        parasha: "מקץ",
        parashaEn: "Parashat Miketz",
        description: "A Parashat Miketz picture: healthy, fat cows come up out of the Nile, and beside them thin cows. In the middle are full ears of grain and thin ones, and behind them the storehouses Yosef filled with grain, donkeys carrying sacks, and Yosef's goblet peeking out of a sack. Compare the two pictures and find the 10 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-miketz-color-a.jpg",
        imageB: "../assets/images/spot-diff-miketz-color-b.jpg",
        coloringPage: "../assets/images/coloring/miketz.jpg",
        diffCount: 10,
        spots: [
          { x: 23.7, y: 62.6 },
          { x: 47.7, y: 92.7 },
          { x: 24.2, y: 81.4 },
          { x: 70.7, y: 32.0 },
          { x: 6.9, y: 17.5 },
          { x: 97.3, y: 71.1 },
          { x: 18.0, y: 6.5 },
          { x: 92.4, y: 15.7 },
          { x: 46.1, y: 8.5 },
          { x: 17.0, y: 85.6 },
        ],
      },
      {
        title: "The Convoy from Canaan",
        parasha: "ויגש",
        parashaEn: "Parashat Vayigash",
        description: "A Parashat Vayigash picture: a convoy of wagons and donkeys on the road from Egypt to Canaan, loaded with sacks of grain and clay jars. Beside them date palms, pomegranate bushes, and a flock of sheep on the hillside. Compare the two pictures and find the 10 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-vayigash-color-a.jpg",
        imageB: "../assets/images/spot-diff-vayigash-color-b.jpg",
        coloringPage: "../assets/images/coloring/vayigash.jpg",
        diffCount: 10,
        spots: [
          { x: 69.5, y: 7.8 },
          { x: 77.8, y: 10.9 },
          { x: 76.7, y: 14.0 },
          { x: 10.7, y: 28.3 },
          { x: 65.7, y: 27.9 },
          { x: 81.8, y: 51.1 },
          { x: 24.1, y: 50.9 },
          { x: 8.4, y: 58.4 },
          { x: 13.1, y: 79.0 },
          { x: 39.3, y: 81.1 },
        ],
      },
      {
        title: "Yaakov's Blessings",
        parasha: "ויחי",
        parashaEn: "Parashat Vayechi",
        description: "A Parashat Vayechi picture: a landscape of Yaakov's blessings to his sons. A lion resting on a rock, a donkey tied to a vine, a ship by the seashore, a leaping deer, an olive tree, a field of wheat, and a vine climbing over a wall beside a spring. Compare the two pictures and find the 10 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-vayechi-color-a.jpg",
        imageB: "../assets/images/spot-diff-vayechi-color-b.jpg",
        coloringPage: "../assets/images/coloring/vayechi.jpg",
        diffCount: 10,
        spots: [
          { x: 85.2, y: 84.1 },
          { x: 52.6, y: 9.6 },
          { x: 22.7, y: 86.7 },
          { x: 39.8, y: 52.7 },
          { x: 75.0, y: 19.6 },
          { x: 53.4, y: 40.3 },
          { x: 66.9, y: 43.9 },
          { x: 8.6, y: 44.6 },
          { x: 82.8, y: 25.2 },
          { x: 55.0, y: 89.1 },
        ],
      },
      {
        title: "The Basket Among the Reeds",
        parasha: "שמות",
        parashaEn: "Parashat Shemot",
        description: "A Parashat Shemot picture: baby Moshe's basket floats on the Nile among the reeds. Around it are ducks, a water bird, a leaping fish, lotus flowers, date palms, and a flock of sheep on the hill. Compare the two pictures and find the 10 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-shemot-color-a.jpg",
        imageB: "../assets/images/spot-diff-shemot-color-b.jpg",
        coloringPage: "../assets/images/coloring/shemot.jpg",
        diffCount: 10,
        spots: [
          { x: 47.6, y: 89.0 },
          { x: 68.2, y: 78.4 },
          { x: 24.8, y: 53.9 },
          { x: 87.5, y: 35.6 },
          { x: 57.1, y: 91.7 },
          { x: 66.3, y: 55.5 },
          { x: 44.8, y: 13.1 },
          { x: 30.7, y: 18.1 },
          { x: 24.7, y: 38.9 },
          { x: 87.3, y: 53.7 },
        ],
      },
      {
        title: "Frogs Everywhere",
        parasha: "וארא",
        parashaEn: "Parashat Vaera",
        description: "A Parashat Vaera picture, the plague of frogs: frogs jump out of the Nile into the courtyard, onto the well, into the dough bowl, the bread basket, the oven, and even the bed. Compare the two pictures and find the 9 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-vaera-color-a.jpg",
        imageB: "../assets/images/spot-diff-vaera-color-b.jpg",
        coloringPage: "../assets/images/coloring/vaera.jpg",
        diffCount: 9,
        spots: [
          { x: 68.4, y: 56.4 },
          { x: 44.0, y: 14.6 },
          { x: 49.6, y: 31.9 },
          { x: 78.7, y: 9.0 },
          { x: 5.7, y: 23.2 },
          { x: 83.1, y: 35.7 },
          { x: 15.3, y: 46.8 },
          { x: 68.2, y: 70.8 },
          { x: 16.4, y: 73.0 },
        ],
      },
      {
        title: "The Night of the Exodus",
        parasha: "בא",
        parashaEn: "Parashat Bo",
        description: "A Parashat Bo picture: the night before leaving Egypt. The lamb is tied beside the house, matzot and maror are on the table, the bundles are packed, the staffs and sandals wait by the door, and a lamp burns in the window. Compare the two pictures and find the 8 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-bo-color-a.jpg",
        imageB: "../assets/images/spot-diff-bo-color-b.jpg",
        coloringPage: "../assets/images/coloring/bo.jpg",
        diffCount: 8,
        spots: [
          { x: 25.0, y: 72.0 },
          { x: 73.4, y: 49.3 },
          { x: 48.5, y: 71.8 },
          { x: 86.0, y: 62.6 },
          { x: 30.6, y: 25.4 },
          { x: 81.1, y: 82.5 },
          { x: 54.7, y: 77.9 },
          { x: 53.0, y: 33.3 },
        ],
      },
      {
        title: "The Splitting of the Sea",
        parasha: "בשלח",
        parashaEn: "Parashat Beshalach",
        description: "A Parashat Beshalach picture: the sea splits, and a dry path opens between the walls of water. Inside the water swim an octopus, fish, a sea turtle, and a seahorse, and on the sand there is a crab and seashells. Compare the two pictures and find the 9 differences. Click \"Show Solution\" to see where they are hiding.",
        imageA: "../assets/images/spot-diff-beshalach-color-a.jpg",
        imageB: "../assets/images/spot-diff-beshalach-color-b.jpg",
        coloringPage: "../assets/images/coloring/beshalach.jpg",
        diffCount: 9,
        spots: [
          { x: 80.7, y: 64.2 },
          { x: 10.2, y: 13.3 },
          { x: 56.4, y: 17.3 },
          { x: 45.5, y: 75.1 },
          { x: 22.0, y: 59.8 },
          { x: 46.3, y: 36.3 },
          { x: 5.5, y: 62.9 },
          { x: 67.9, y: 93.7 },
          { x: 89.6, y: 45.7 },
        ],
      },
    ],
  },
  {
    id: "healthy-to-know",
    name: "Healthy to Know",
    icon: "🍎",
    color: "#7cb342",
    type: "audio",
    tagline: "Everything worth knowing about our bodies, nutrition, and health - in simple, clear language, so we can grow up healthy and strong.",
    episodes: [
      {
        title: "Why Breakfast Matters",
        description: "Why shouldn't we skip breakfast? How it gives our body and brain fuel for the whole day, what a balanced breakfast includes, and a small challenge for the coming week.",
        image: "../assets/images/en/healthy-breakfast.jpeg",
        audio: "../assets/audio/en/healthy-breakfast-sfx5.mp3",
      },
      {
        title: "The Benefits of Reading",
        description: "Reading strengthens the brain, sparks the imagination, calms us down, and even helps us fall asleep. Why it's worth picking up a book every day - and what you can discover between the pages.",
        image: "../assets/images/en/benefits-of-reading.jpeg",
        audio: "../assets/audio/en/benefits-of-reading-sfx5.mp3",
      },
      {
        title: "Healthy Teeth: Why Does It Matter So Much?",
        description: "Why is brushing so important? What do the germs in our mouths do, how do our teeth affect the health of our whole body, and which small habits keep a healthy smile for years?",
        image: "../assets/images/en/teeth-health.jpeg",
        audio: "../assets/audio/en/teeth-health-sfx5.mp3",
      },
      {
        title: "How Do Friends Help Us Stay Healthy?",
        description: "Did you know that good friends help us stay healthy, in our feelings and in our bodies? Why a good friend can change a bad day, how friendship gets us moving and playing outside, and what to do when you want to make new friends.",
        image: "../assets/images/en/friends-keep-us-healthy.jpeg",
        audio: "../assets/audio/en/friends-keep-us-healthy-sfx5.mp3",
      },
    ],
  },
  {
    id: "jokes",
    name: "Just for Laughs",
    icon: "😂",
    color: "#ffa000",
    type: "audio",
    tagline: "A good joke for the whole family, with a big smile at the end.",
    episodes: [
      {
        title: "The Car Door in the Desert · The Waving Neighbor",
        description: "",
        image: "../assets/images/jokes/joke-22.jpg",
        audio: "../assets/audio/jokes/en/joke-20-sfx2.mp3",
      },
      {
        title: "Chana, Berta and the Thunder · David Helped Menachem",
        description: "",
        image: "../assets/images/jokes/joke-21.jpg",
        audio: "../assets/audio/jokes/en/joke-19-sfx2.mp3",
      },
      {
        title: "Just One Question · The Teacher Is Never Wrong",
        description: "",
        image: "../assets/images/jokes/joke-20.jpg",
        audio: "../assets/audio/jokes/en/joke-18-sfx2.mp3",
      },
      {
        title: "Hershele and the Goat · Talking to a Smart Man",
        description: "",
        image: "../assets/images/jokes/joke-19.jpg",
        audio: "../assets/audio/jokes/en/joke-17-sfx2.mp3",
      },
      {
        title: "Berel's Ear · The Little Snake",
        description: "",
        image: "../assets/images/jokes/joke-18.jpg",
        audio: "../assets/audio/jokes/en/joke-16-sfx2.mp3",
      },
      {
        title: "Moshe Doesn't Want to Get Up · Good at Sleeping",
        description: "",
        image: "../assets/images/jokes/joke-17.jpg",
        audio: "../assets/audio/jokes/en/joke-15-sfx2.mp3",
      },
      {
        title: "Eight Years Old, Period · Pneumonia",
        description: "",
        image: "../assets/images/jokes/joke-16.jpg",
        audio: "../assets/audio/jokes/en/joke-14-sfx3.mp3",
      },
      {
        title: "The Penguin and the Police Officer · What's the Weather Like?",
        description: "",
        image: "../assets/images/jokes/joke-15.jpg",
        audio: "../assets/audio/jokes/en/joke-13-sfx2.mp3",
      },
      {
        title: "Two Glasses by the Bed · The Puzzle Genius",
        description: "",
        image: "../assets/images/jokes/joke-14.jpg",
        audio: "../assets/audio/jokes/en/joke-12-sfx2.mp3",
      },
      {
        title: "The White Cow and the Black Cow",
        description: "",
        image: "../assets/images/jokes/joke-13.jpg",
        audio: "../assets/audio/jokes/en/joke-11-sfx2.mp3",
      },
      {
        title: "Shimon and the Wolves",
        description: "",
        image: "../assets/images/jokes/joke-12.jpg",
        audio: "../assets/audio/jokes/en/joke-10-sfx2.mp3",
      },
      {
        title: "Eighty Hot Peppers",
        description: "",
        image: "../assets/images/jokes/joke-11.jpg",
        audio: "../assets/audio/jokes/en/joke-09-sfx2.mp3",
      },
      {
        title: "The Dust in the Living Room · Mad Cow · Ants in the Elevator",
        description: "",
        image: "../assets/images/jokes/joke-09.jpg",
        audio: "../assets/audio/jokes/en/joke-08.mp3",
      },
      {
        title: "The Stingy Man's Air Conditioner · The Neighbors at Two in the Morning",
        description: "",
        image: "../assets/images/jokes/joke-08.jpg",
        audio: "../assets/audio/jokes/en/joke-07.mp3",
      },
      {
        title: "Two Pockets · Since I Was a Puppy · The Driver Everyone Wants to Be",
        description: "",
        image: "../assets/images/jokes/joke-07.jpg",
        audio: "../assets/audio/jokes/en/joke-06.mp3",
      },
      {
        title: "The Black Cat · The Shot · The Ant Who Took It Seriously",
        description: "",
        image: "../assets/images/jokes/joke-05.jpg",
        audio: "../assets/audio/jokes/en/joke-04.mp3",
      },
      {
        title: "The Doctor's Diet · Waze and the Snail",
        description: "",
        image: "../assets/images/jokes/joke-04.jpg",
        audio: "../assets/audio/jokes/en/joke-03.mp3",
      },
      {
        title: "Hershele and the Bakery",
        description: "",
        image: "../assets/images/jokes/joke-03.jpg",
        audio: "../assets/audio/jokes/en/joke-02-sfx2.mp3",
      },
      {
        title: "The Cow Learning a Language · The Shortest Dad",
        description: "",
        image: "../assets/images/jokes/joke-02.jpg",
        audio: "../assets/audio/jokes/en/joke-01.mp3",
      },
    ],
  },
];

// an episode with hidden: true is not shown on the site (its story page under s/ stays, so links already sent keep working)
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
        <p class="cat-pill__desc">${cat.episodes.length} episodes</p>
      </span>
    </a>`
  ).join("");
}

/* ---------------------------------------------------------------
   Render: episode / content cards per type
--------------------------------------------------------------- */
// a light copy of each picture (WebP, 800 wide) sits in the copies repo; if it is missing the browser falls back to the original (19.12)
const IMG_COPY = "https://abrahamgersten.github.io/zeh-kara-beemet-audio-mid-en/img/";
function imgSrc(src) {
  const m = /(?:^|\/)assets\/images\/((?:serials\/|en\/|jokes\/)?[^\/?#"']+\.(?:jpe?g|png))$/i.exec(src || "");
  return m ? `src="${IMG_COPY}${m[1]}.webp" onerror="this.onerror=null;this.src='${src}'"` : `src="${src}"`;
}
function mediaHTML(cat, ep, idx) {
  const badge = ep.sample ? `<span class="content-card__badge">Sample content</span>` : "";
  // ep.images: [main, thumb] - a second illustration per episode (same pattern as the "Diamond Island" site): the
  // main one shows large, the second is a small thumb that swaps places with it on click. ep.image (single) still
  // works exactly as before - this is purely an optional addition.
  const [main, thumb] = ep.images || (ep.image ? [ep.image] : []);
  if (main) {
    const thumbHTML = thumb
      ? `<button class="content-card__thumb" type="button" data-swap aria-label="Switch to the second image">
           <img ${imgSrc(thumb)} data-full="${thumb}" alt="${ep.title}" loading="lazy">
         </button>`
      : "";
    return `
      <div class="content-card__media">
        ${badge}
        <img class="content-card__main-img" ${imgSrc(main)} alt="${ep.title}" loading="lazy" data-full="${main}">
        ${thumbHTML}
      </div>`;
  }
  return `
      <div class="content-card__media">
        ${badge}
        <div class="cover-placeholder" style="background: linear-gradient(150deg, color-mix(in srgb, ${cat.color} 65%, white), ${cat.color})"><span aria-hidden="true">${cat.icon}</span></div>
      </div>`;
}

// "Play in a row" - built and approved first on the Diamond Island site, ported
// here per Avraham's request (2026-10-08): the chain must stay inside the
// category it started in, never spill into the next one. audioIdx/audioTotal
// are this episode's position/count among *this category's audio episodes
// only* (some episodes may be "coming soon" with no audio at all).
const CONTINUOUS_CHEVRON_SVG = `<svg class="continuous-dd__chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;

function continuousSelectHTML(ep, audioIdx, audioTotal) {
  const remaining = audioTotal - audioIdx; // audio episodes from here to the end of this category, including this one
  if (remaining <= 1) return ""; // last episode in the category - nothing to chain to
  const fixedOptions = [2, 3, 5].filter((n) => n < remaining);
  const choices = [{ value: "1", label: "This episode only" }]
    .concat(fixedOptions.map((n) => ({ value: String(n), label: `${n} episodes` })))
    .concat([{ value: "all", label: `All ${remaining} episodes from here` }]);
  const items = choices
    .map(
      (c, i) =>
        `<li class="continuous-dd__option${i === 0 ? " is-selected" : ""}" role="option" data-value="${c.value}" aria-selected="${i === 0}" tabindex="-1">${c.label}</li>`
    )
    .join("");
  return `
      <div class="player-continuous">
        <span class="player-continuous__text">Play in a row:</span>
        <div class="continuous-dd" data-value="1">
          <button type="button" class="continuous-dd__btn" aria-haspopup="listbox" aria-expanded="false">
            <span class="continuous-dd__value">This episode only</span>
            ${CONTINUOUS_CHEVRON_SVG}
          </button>
          <ul class="continuous-dd__list" role="listbox" aria-label="How many episodes to play in a row, starting from ${ep.title}" hidden>${items}</ul>
        </div>
      </div>`;
}

function playerHTML(ep, audioIdx, audioTotal) {
  if (ep.audio) {
    return `
      <div class="player-wrap">
        <div class="player" data-src="${ep.audio}">
          <button class="player__btn" type="button" aria-label="Play narration">▶</button>
          <div class="player__body">
            <input class="player__seek" type="range" min="0" max="100" value="0" step="0.1" aria-label="Playback progress">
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
        <span class="player__soon-label">Recording coming soon</span>
      </div>`;
}

// Printable "dvar Torah" card + per-child reading report (points system,
// js/points.js) - shown only when the episode has a pointsItemKey. The
// report checklist itself is built by points.js (not here - app.js has no
// Supabase awareness), only the empty div with data-report-item-key is emitted.
function pdfReportHTML(ep) {
  if (!ep.pointsItemKey) return "";
  const dl = ep.pdf
    ? `<a class="btn btn--outline content-card__pdf-btn" href="${ep.pdf}" target="_blank" download>📄 Download the printable "dvar Torah" page</a>`
    : `<span class="player player--soon"><span class="player__soon-icon" aria-hidden="true">🖨️</span><span class="player__soon-label">The PDF is coming soon</span></span>`;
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
      ${ep.description ? `<p class="content-card__desc"><strong>About this episode: </strong>${ep.description}</p>` : ""}
      ${playerHTML(ep, audioIdx, audioTotal)}
      ${ep.quiz ? `<div class="content-card__quiz"><button class="btn btn--primary content-card__quiz-btn" type="button" data-quiz-slug="${storySlug(ep.audio)}">📖 Check yourself</button></div>` : ""}
      ${shareButtonHTML(cat, ep)}
      ${pdfReportHTML(ep)}
    </div>
  </article>`;
}

function spotDiffCardHTML(cat, ep, idx) {
  const badge = ep.sample ? `<span class="content-card__badge--inline">Sample content</span>` : "";
  const markers = (ep.spots || [])
    .map((p) => `<span class="spot-card__marker" style="left:${p.x}%; top:${p.y}%"></span>`)
    .join("");
  return `
  <article class="content-card content-card--full spot-card" data-cat-name="${cat.name}">
    <div class="content-card__body">
      <div class="content-card__head-row">
        <span class="content-card__eyebrow">${ep.parashaEn || cat.name}</span>
        ${badge}
      </div>
      <h3 class="content-card__title">${ep.title}</h3>
      <p class="content-card__desc">${ep.description}</p>
      <div class="spot-card__images">
        <div class="spot-card__item">
          <span class="spot-card__label">Image A</span>
          <div class="spot-card__frame">
          <img src="${ep.imageA}" alt="Image A for comparison" width="1264" height="848" loading="lazy" decoding="async">
          ${markers}
          </div>
        </div>
        <div class="spot-card__item">
          <span class="spot-card__label">Image B</span>
          <div class="spot-card__frame">
          <img src="${ep.imageB}" alt="Image B for comparison" width="1264" height="848" loading="lazy" decoding="async">
          ${markers}
          </div>
        </div>
      </div>
      <div class="spot-card__actions">
        <button class="btn btn--primary" type="button" data-spot-toggle>Show Solution (${ep.diffCount} differences)</button>
        ${ep.coloringPage ? `<a class="btn btn--outline spot-card__coloring" href="${ep.coloringPage}" download="Coloring page - ${ep.parashaEn || ep.title}.jpg">🖍️ Download a coloring page</a>` : ""}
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
const STORY_PAGE_BASE = "https://abrahamgersten.github.io/zeh-kara-beemet/en/s/";

function storySlug(audioPath) {
  const name = audioPath.split("/").pop();
  return name.includes("-sfx") ? name.slice(0, name.lastIndexOf("-sfx")) : name.replace(/\.[^.]+$/, "");
}

function shareButtonHTML(cat, ep) {
  if (!ep.audio) return "";
  const label = cat.id === "tzadikim" ? "Share the story" : cat.serial ? "Share this chapter" : cat.id === "jokes" ? "Share the joke" : "Share this recording";
  return `
      <div class="content-card__share">
        <button class="btn btn--outline content-card__share-btn" type="button" data-share-slug="${storySlug(ep.audio)}" data-share-kind="${cat.id === "tzadikim" || cat.serial ? "story" : "recording"}" aria-label="Share on WhatsApp: ${ep.title}">📤 ${label}</button>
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
    return Promise.race([load, new Promise((res) => setTimeout(() => res(null), 3000))]);
  }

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

  // inRow = the episode was played in "play in a row" (Avraham, 2026-12-03: no questions at the end of each episode,
  // so it keeps playing; only when an episode is played on its own). In a row, also at its last episode, the questions
  // wait on the card's button; the share invite, which makes no sound, still shows.
  window.zkbInviteShare = (playerEl, inRow) => {
    const card = playerEl && playerEl.closest(".content-card");
    const btn = card && card.querySelector("[data-share-slug]");
    if (!btn || !window.ZkbShareSheet) return;
    if (card.closest("#cat-jokes") && !zkbJokeInviteDue()) return; // a joke: once in 10 jokes
    if (!inRow && card.querySelector("[data-quiz-slug]") && window.zkbOpenQuiz) { window.zkbOpenQuiz(card, false); return; }
    // Avraham 2026-12-09: on the site the invitation to share shows after every FIVE listens, not after each one (on
    // the story pages that go out in WhatsApp it still shows after every listen: js/story.js). A joke keeps its own count.
    if (!card.closest("#cat-jokes") && !zkbShareInviteDue()) return;
    const slug = btn.dataset.shareSlug;
    const titleEl = card.querySelector(".content-card__title");
    if (statuses[slug]) trackStatus(slug, "popup");
    window.ZkbShareSheet.invite({ title: titleEl ? titleEl.textContent : "", slug, status: appStatus(slug), track: (ev) => trackStatus(slug, ev),
      isStory: btn.dataset.shareKind !== "recording", onMessage: () => shareAsMessage(card, slug) });
  };

  // one more finished listen on this phone; true on every fifth
  function zkbShareInviteDue() {
    try {
      const n = (parseInt(localStorage.getItem("zkb_listens_done"), 10) || 0) + 1;
      localStorage.setItem("zkb_listens_done", String(n));
      return n % 5 === 0;
    } catch (e) {
      return false;
    }
  }

  async function shareAsMessage(card, slug) {
    const title = card && card.querySelector(".content-card__title") ? card.querySelector(".content-card__title").textContent : "";
    const text = (texts && texts[slug]) || `${title} - It Really Happened\n${STORY_PAGE_BASE}${slug}/`;
    const whatsappUrl = "https://wa.me/?text=" + encodeURIComponent(text);
    if (typeof navigator.share !== "function") {
      window.open(whatsappUrl, "_blank", "noopener");
      return;
    }
    // the story's picture goes with the text again (Avraham 2026-12-09); a phone that loses the text when a file goes
    // with it (his wife's, 2026-12-02) is switched to the text alone by one tap: js/share-sheet.js, shareMessage
    if (window.ZkbShareSheet && window.ZkbShareSheet.shareMessage) {
      window.ZkbShareSheet.shareMessage({ text, file: pictureFile(card, slug), url: whatsappUrl });
      return;
    }
    try {
      await navigator.share({ text });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return; // closed the share menu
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
      media.insertAdjacentHTML("beforeend", '<span class="content-card__new">New</span>');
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
    let episodesNewestFirst = cat.serial || cat.oldestFirst ? [...cat.episodes] : [...cat.episodes].reverse();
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
      ? `<span class="category-section__note">🧩 The items below are structural examples only - they'll be replaced with real recordings and content</span>`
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
   without a niche follow, open, under "More questions". "Play in a row" goes in this order and opens a folder it plays from. */
function nicheGroups(cat, episodes) {
  if (!cat.niches || !cat.niches.length) return null;
  const groups = cat.niches
    .map((n) => ({ ...n, episodes: episodes.filter((ep) => ep.niche === n.id) }))
    .filter((g) => g.episodes.length);
  const rest = episodes.filter((ep) => !cat.niches.some((n) => n.id === ep.niche));
  if (rest.length) groups.push({ id: "other", name: "More questions", icon: "💡", episodes: rest });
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
    const count = g.episodes.length === 1 ? "1 episode" : `${g.episodes.length} episodes`;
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
                <span class="niche__cta"><span class="niche__cta-open">Episodes</span><span class="niche__cta-close">Close</span><span class="niche__chevron" aria-hidden="true"></span></span>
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
  const text = n === 1 ? "Show 1 more episode" : `Show ${n} more episodes`;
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
      const tmpSrc = mainImg.src, tmpFull = mainImg.dataset.full;
      mainImg.style.opacity = "0";
      setTimeout(() => {
        mainImg.src = thumbImg.src;
        mainImg.dataset.full = thumbImg.dataset.full || thumbImg.src;
        thumbImg.src = tmpSrc;
        if (tmpFull) thumbImg.dataset.full = tmpFull;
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
      ? "Hide Solution"
      : `Show Solution (${card.querySelectorAll(".spot-card__item:first-child .spot-card__marker").length} differences)`;
    if (solved) {
      // the eyebrow shows the parasha (2026-10-21); the usage log keeps the category's own name
      const catEl = card.querySelector(".content-card__eyebrow");
      const titleEl = card.querySelector(".content-card__title");
      window.zkbLogEvent && window.zkbLogEvent("spot_diff_solved", card.dataset.catName || (catEl ? catEl.textContent : null), titleEl ? titleEl.textContent : null);
    }
  });
}

/* ---------------------------------------------------------------
   Lightweight usage tracking (see js/analytics.js) - category chip click
   in the quick-nav grid. Non-blocking, doesn't affect navigation
   (href="#cat-..." keeps working exactly as before).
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
// Custom "play in a row" dropdown - identical to the version approved and
// tested on Diamond Island (including two fixes Avraham asked for there): a
// native <select>'s open option list is OS chrome that can't be restyled, so
// this is a button + floating listbox built from scratch; and every card
// (.content-card) is overflow:hidden (to clip its image to the rounded
// corners), which was silently clipping a list that opened near the card's
// bottom edge - so every list is moved to <body> and positioned from the
// trigger button's own on-screen position (fixed).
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

// The English recordings live in a repo of their own since 2026-11-10 (the site passed GitHub Pages' 1 GB limit):
// zeh-kara-beemet-audio-en, same file names. On the live site they play from there; on Avraham's computer
// assets/audio/en is a junction to that repo's folder, so the relative path still works.
const AUDIO_EN_BASE = "https://abrahamgersten.github.io/zeh-kara-beemet-audio-en/";
function audioUrl(src) {
  const m = /^\.\.\/assets\/audio\/en\/([^/]+)$/.exec(src || "");
  return m && location.hostname.endsWith("github.io") ? AUDIO_EN_BASE + m[1] : src;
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
  // the lighter copy of a recording when there is one (js/tier.js), otherwise the recording itself
  const tierUrl = (src) => (window.ZkbTier && window.ZkbTier.pick(src)) || audioUrl(src);
  // the "check yourself" question (js/quiz.js) stops the episode while it is read, and a chain with it
  window.zkbPauseMain = () => {
    continuousPlan = null;
    if (!audio.paused) audio.pause();
  };
  let active = null; // the episode whose file is loaded in the shared element
  let pendingSeek = 0; // where to start an episode that was resumed or scrubbed before its file loaded
  let continuousPlan = null; // { remaining } while a chain is in progress
  let held = null; // the plan of the episode the user paused, until it is continued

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
    ep.btn.setAttribute("aria-label", playing ? "Pause" : ep.pos > 0 ? "Resume narration" : ep.playLabel);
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
    audio.src = ep.ready || tierUrl(ep.src);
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
  // the next episode of a row; a plan that opens only some of the episodes (js/plan.js) skips the closed ones
  function nextInRow(ep) {
    let i = ep.posInList + 1;
    while (ep.list[i] && window.ZkbPlan && window.ZkbPlan.locked(ep.list[i].el)) i += 1;
    return ep.list[i];
  }
  function prepareNext() {
    if (!continuousPlan || continuousPlan.remaining <= 0 || !active) return;
    const next = nextInRow(active);
    if (!next || next.ready || next.fetching || Date.now() - (next.failedAt || 0) < 20000) return;
    next.fetching = true;
    const from = tierUrl(next.src);
    const u = new URL(from, document.baseURI);
    u.searchParams.set("row", "1");
    fetch(u.href)
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error("http " + r.status))))
      .then((b) => {
        next.fetching = false;
        next.ready = URL.createObjectURL(/^audio\//.test(b.type) ? b : new Blob([b], { type: "audio/mpeg" }));
      })
      .catch(() => {
        next.fetching = false;
        // a lighter copy that is not there: the next try takes the recording itself, at once
        next.failedAt = window.ZkbTier && window.ZkbTier.failed(from) ? 0 : Date.now();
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
      if (!active || (window.ZkbGift && window.ZkbGift.active())) return;
      const to = active.list[active.posInList + d];
      if (!to) return;
      to.pos = 0;
      start(to);
    };
    on("play", () => {
      if (active) audio.play().catch(() => {});
    });
    on("pause", () => audio.pause());
    on("nexttrack", () => jump(1));
    on("previoustrack", () => jump(-1));
  }

  function start(ep) {
    // the "new episode every day" plan (js/plan.js): an episode outside the last two weeks invites to the full plan
    if (window.ZkbPlan && window.ZkbPlan.locked(ep.el)) {
      continuousPlan = null;
      window.ZkbPlan.invite();
      return;
    }
    load(ep);
    heldBack = null;
    audio.play().catch((e) => {
      showPlaying(ep, false);
      if (continuousPlan && e && e.name === "NotAllowedError") heldBack = ep;
    });
  }

  // playback that keeps waiting for the network moves to the light copy, from the same second (js/tier.js)
  if (window.ZkbTier) {
    window.ZkbTier.watch(audio, () => {
      const ep = active;
      if (!ep || clip || (ep.ready && audio.currentSrc === ep.ready)) return;
      const going = !audio.paused;
      pendingSeek = audio.currentTime || ep.pos;
      audio.src = tierUrl(ep.src);
      if (going) audio.play().catch(() => showPlaying(ep, false));
    });
  }

  function setMediaSession(ep) {
    if (!("mediaSession" in navigator) || typeof MediaMetadata !== "function") return;
    const card = ep.el.closest(".content-card");
    const img = card?.querySelector(".content-card__main-img");
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: card?.querySelector(".content-card__title")?.textContent || document.title,
        artist: card?.querySelector(".content-card__eyebrow")?.textContent || "It Really Happened",
        artwork: img ? [{ src: img.currentSrc || img.src }] : [],
      });
    } catch (e) {
      // lock-screen details are a nicety only
    }
  }

  // a file that did not load or broke off (a phone that lost its connection for a moment; Avraham, 2026-11-18, "play
  // in a row" stopping): twice more from the same place, then a row goes on to the next episode instead of stopping
  audio.addEventListener("error", () => {
    const ep = active;
    if (!ep || !audio.error || audio.error.code === 1) return; // 1: aborted, another file was set
    const at = audio.currentTime || ep.pos;
    // a lighter copy that is missing or does not play on this phone: one step up, from the same place
    if (audio.error.code >= 3 && window.ZkbTier && window.ZkbTier.failed(audio.currentSrc)) {
      pendingSeek = at;
      audio.src = tierUrl(ep.src);
      audio.play().catch(() => showPlaying(ep, false));
      return;
    }
    ep.retries = (ep.retries || 0) + 1;
    if (ep.retries <= 2) {
      setTimeout(() => {
        if (active !== ep) return;
        pendingSeek = at;
        audio.src = tierUrl(ep.src);
        audio.play().catch(() => showPlaying(ep, false));
      }, 1500 * ep.retries);
      return;
    }
    ep.retries = 0;
    showPlaying(ep, false);
    continueChainFrom(ep);
  });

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
    if (!active) return;
    showPlaying(active, true);
    setMediaSession(active);
    if (!active.session && window.ZkbListen) active.session = window.ZkbListen.session(active.slug, lang, "site");
    if (window.ZkbNew) window.ZkbNew.seen(lang, active.slug);
    openNiche(active.el.closest(".niche__body")); // "play in a row" reached an episode inside a closed folder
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
    if (active && !audio.ended) {
      active.pos = audio.currentTime;
      showPlaying(active, false);
      savePlace(active, true);
      if (active.session) active.session.flush();
    }
  });
  audio.addEventListener("ended", () => {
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
    // the gift link (Avraham, 2026-11-17, as on the Hebrew site): js/guest.js brings up its window ("leave your
    // details") at the end of the gift episode; with "check yourself", when the questions are closed. His recorded
    // invitations are Hebrew, so nothing is played before or after the episode here.
    const G = window.ZkbGift;
    if (G && G.active() && G.ended) {
      const hasQuiz = !!ep.el.closest(".content-card")?.querySelector("[data-quiz-slug]") && !!window.zkbOpenQuiz;
      if (hasQuiz && window.zkbInviteShare) window.zkbInviteShare(ep.el);
      G.ended({ slug: ep.slug, quiz: hasQuiz });
      return;
    }
    // at the end of every episode: "enjoyed it? share it" - as a message or to status (Avraham, 2026-10-21);
    // a continuing chain keeps playing underneath
    if (window.zkbInviteShare) window.zkbInviteShare(ep.el, inRow);
  });

  episodes.forEach((ep) => {
    ep.btn.addEventListener("click", () => {
      if (active === ep && !audio.paused) {
        // the user's own pause: the chain stops here, and is kept for "continue" on the same episode (2026-12-05:
        // an episode of a row that was paused and continued became an episode on its own, and the row ended there)
        held = { ep, plan: continuousPlan, choice: ep.dd ? ep.dd.dataset.value : "1" };
        continuousPlan = null;
        audio.pause();
        return;
      }
      // the gift link (js/gift.js, Avraham 2026-11-10) and the open site for guests (js/guest.js, 2026-11-12):
      // one episode, chosen once a day - no chain, and the gift decides
      if (window.ZkbGift && window.ZkbGift.active()) {
        continuousPlan = null;
        const titleEl = ep.el.closest(".content-card")?.querySelector(".content-card__title");
        window.ZkbGift.play({
          slug: ep.slug,
          title: titleEl ? titleEl.textContent : "",
          start: () => start(ep),
          stop: () => { if (active === ep) audio.pause(); },
          audio, // js/guest.js stops the taste on it
        });
        return;
      }
      const choice = ep.dd ? ep.dd.dataset.value : "1";
      const back = held && held.ep === ep && active === ep && held.choice === choice ? held : null;
      held = null;
      continuousPlan = back ? back.plan : choice === "1" ? null : { remaining: choice === "all" ? Infinity : Number(choice) - 1 };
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
    const next = nextInRow(ep);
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
   Hero: twinkling stars (same effect as "Diamond Island") + an occasional moon
--------------------------------------------------------------- */
function setupSparkles() {
  const wrap = document.querySelector(".hero__sparkles");
  if (!wrap) return;
  // Count scales with the hero's area instead of being fixed: "Diamond Island" has 16 stars over ~830,000 px²
  // (one per ~52,000). This hero is shorter, so a fixed count looked denser - here one per ~55,000, clamped to 8-14.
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
    // No moon in a hidden tab (its animation doesn't run there, so the node would linger)
    if (!document.hidden) {
      const size = 34 + Math.random() * 22;
      const moon = document.createElement("span");
      moon.className = "hero__moon";
      moon.style.width = moon.style.height = `${size}px`;
      // Side margins only (left/right thirds) and the top band, so the moon never covers the centered title/text
      moon.style.left = `${Math.random() < 0.5 ? 4 + Math.random() * 20 : 74 + Math.random() * 18}%`;
      moon.style.top = `${3 + Math.random() * 9}%`;
      // Crescent = offset inner shadow on a transparent circle; thickness scales with size so every moon looks alike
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

  // 2026-09-23: was localStorage (remembered forever, even after the app was
  // uninstalled) - changed to sessionStorage per Avraham's request: closing
  // it only quiets the current visit, not forever - so if the app still
  // isn't installed, the strip reappears on the next visit.
  const dismissKey = "zkb-install-dismissed-en";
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
    subEl.textContent = "Get to everything with one tap, right from your home screen";
    showBanner();
  });

  window.addEventListener("appinstalled", () => {
    dismiss();
  });

  const instructions = document.createElement("div");
  instructions.className = "install-steps";
  instructions.innerHTML = isIOS
    ? `<button class="install-steps__close" type="button" aria-label="Close">✕</button>
       <h3>How to install on iPhone?</h3>
       <ol>
         <li>Tap the Share button ⬆️ in Safari's toolbar</li>
         <li>Scroll down and choose "Add to Home Screen"</li>
         <li>Tap "Add" - and that's it, the app is ready!</li>
       </ol>`
    : `<button class="install-steps__close" type="button" aria-label="Close">✕</button>
       <h3>How to install?</h3>
       <ol>
         <li>Open the browser menu (three dots)</li>
         <li>Choose "Install app" or "Add to Home Screen"</li>
         <li>Confirm - and that's it, the app is ready!</li>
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
    subEl.textContent = "Add it to your home screen and get a real app on your phone";
    showBanner();
  } else {
    setTimeout(() => {
      if (!deferredPrompt && banner.hidden) {
        subEl.textContent = "Add the app to your home screen";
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
      navigator.serviceWorker.register("../sw.js").catch(() => {});
    });
  }
}

/* ---------------------------------------------------------------
   Real sticky offset at the top of the page (--banner-h, --header-h).
   .install-banner and .site-header are both position:sticky/top:0; when the
   banner is shown, both would stack at the same top:0 and cover each other,
   since neither "knows" how much room the other takes. --banner-h (0 when
   the banner is hidden) is the top offset the header actually gets (in CSS:
   .site-header{top:var(--banner-h)}) so it sits below the banner instead of
   on top of it; --header-h is the sum of both - the total space occupied at
   the top, which anchor links (landing on a category, "About"/"All
   categories") account for (CSS: scroll-margin-top: calc(var(--header-h) +
   10px)). The header's own height also changes (one line on desktop vs. two
   once the nav wraps on narrow screens) - ResizeObserver on both elements
   keeps this updated automatically (including the banner appearing/
   disappearing - see also the MutationObserver on [hidden] as a fallback,
   for cross-browser safety).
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
   Post-font-load re-snap (added 2026-09-28) - the real remaining cause of
   "clicking a category lands a bit above the target", still happening after
   the sticky-header fixes: the fonts (Suez One/Heebo, loaded with
   display=swap) swap from the fallback font to the real one *after* the
   page is already built - measured this in practice as ~250px of total page
   height change (many headings set in Suez One, each a little taller/
   shorter than the fallback). If the user clicks a category link *before*
   that swap finishes (likely on a first visit / slow connection - on a
   repeat visit the fonts are already cached and this never happens at all),
   the browser computes the scroll target using the shorter fallback layout;
   the moment the font actually swaps, everything above the target "grows"
   and the target moves down without the scroll position following it -
   exactly "lands on the category above". Fix: once the fonts have actually
   settled (document.fonts.ready), if the URL still has a #hash pointing at
   an existing element, re-align to it (scrollIntoView honors scroll-margin-
   top just like normal anchor navigation). Also on window load (after every
   image) as a second, cheap, general-purpose safety net.
--------------------------------------------------------------- */
function setupHashCorrection() {
  const resnap = () => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView({ block: "start" });
  };
  // 2026-09-28, round two: a single document.fonts.ready-based correction wasn't
  // enough in practice (confirmed: Android Chrome, "only on the first click after
  // a refresh") - fonts can settle *before* the user even clicks a category, at
  // which point the one-shot promise already fired as a no-op (empty hash) and
  // nothing is left to correct the click that comes after. More robust fix: every
  // click on an anchor link (or a direct hashchange) schedules several staggered
  // follow-up corrections, so no matter exactly when the font/image/anything-else
  // that shifts content settles relative to the click, one of them will catch the
  // final state.
  let timers = [];
  const scheduleCorrections = () => {
    timers.forEach(clearTimeout);
    timers = [100, 400, 900, 1600].map((ms) => setTimeout(resnap, ms));
  };
  document.addEventListener("click", (e) => {
    if (e.target.closest('a[href^="#"]')) scheduleCorrections();
  });
  window.addEventListener("hashchange", scheduleCorrections);
  if (location.hash) scheduleCorrections(); // a direct link with a #hash already in the URL (not via a click)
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
