/* ============================================================
   CONFIG — everything person-specific lives here.
   To make a new love story for someone else: duplicate this file,
   change the values below, point index.html at the new file.
   Nothing in index.html, style.css, or script.js needs to change
   for a normal order — only this file.
   ============================================================ */

window.LOVE_STORY_CONFIG = {

  // ---- basics ----
  name: "Jannah",
  madeWithText: "made with love",

  // ---- optional theme override (leave null to use the default palette in style.css) ----
  theme: null,
  /* example override:
  theme: {
    cream:      "#FDF8F5",
    warmWhite:  "#FFFCFA",
    dustyRose:  "#E9D7D1",
    softBrown:  "#A68A7C",
    charcoal:   "#2D2D2D",
    gold:       "#C9A66B"
  },
  */

  // ---- screen 2: hero ----
  heroPhoto: "assets/images/a5deaad1-aa46-4b12-aaee-36a980ec8342.jpg",

  // ---- screen 3/4: baby -> grown morph ----
  morph: {
    babyPhoto: "assets/images/c63cfa0f-8c2f-4274-b0a0-46a9411f1a16.jpg",
    grownPhoto: "assets/images/711b6289-793b-45a6-96e8-f6fc1225c7ce.jpg",
    introLine: "Before I met you,<br>someone else loved you first.",
    caption: "My baby is all grown up🥹."
  },

  // ---- screen 5: envelope letter ----
  letter: {
    sealInitial: "J",
    lines: [
      "There are so many things<br>I wish I could tell you.",
      "Like how your laugh is the best<br>sound I know.",
      "Or how you make hard days<br>feel a little softer.",
      "I don't say it enough,<br>so I'm saying it here.",
      "I'm endlessly grateful<br>for you."
    ]
  },

  // ---- screen 6: featured video ----
  featuredVideo: {
    src: "assets/videos/0f0d389f-b24d-4531-9198-c7aae9e5716c.mp4",
    caption: "One of my favorite moments."
  },

  // ---- screen 7: quote ----
  quote: {
    photo: "assets/images/6ef68fbc-134d-47f8-a22f-d5045d1aee30.jpg",
    text: "You make ordinary days<br>feel unforgettable."
  },

  // ---- screen 8: story swipe (mix images/videos) ----
  storySwipe: [
    { type: "image", src: "assets/images/2d093626-4383-4f63-8bd6-7e6e5c954929.jpg", caption: "A picture that lives rent free in my head" },
    { type: "image", src: "assets/images/7ef8f8d0-7f59-4a40-b1b3-23613c6238d5.jpg", caption: "calls that somehow never felt long enough" },
    { type: "image", src: "assets/images/1e105953-9ff9-444b-a66a-e84b2f367055.jpg", caption: "your favorite spot" },
    { type: "image", src: "assets/images/b673a467-0ab8-4c04-b1d3-ba0fe62fb88b.jpg", caption: "that smile" },
    { type: "image", src: "assets/images/e1c79535-5c13-4379-96e5-b6f3a2325d5e.jpg", caption: "just us" }
  ],

  // ---- screen 9: yes/no game ----
  game: {
    question: "Do you know<br>how amazing you are?",
    dodgeLines: ["nice try 😌", "nope!", "keep trying", "almost!", "so close"],
    yesLine: "good. don't forget it. 💛"
  },

  // ---- screen 10: now playing ----
  nowPlaying: {
    trackName: "Love.",
    artistName: "for Jannah",
    albumArt: "https://picsum.photos/seed/jannah-album/500/500",
    musicSrc: "assets/audio/song.mp3"
  },

  // ---- screen 11: scrapbook (early) ----
  scrapbook1: [
    { src: "https://picsum.photos/seed/jannah-p1/400/400", caption: "✨ that day" },
    { src: "https://picsum.photos/seed/jannah-p2/400/400", caption: "us :)" },
    { src: "https://picsum.photos/seed/jannah-p3/400/400", caption: "forever" },
    { src: "https://picsum.photos/seed/jannah-p4/400/400", caption: "my favorite" }
  ],

  // ---- screen 12: little things ----
  littleThings: [
    { front: "Your smile", back: "It changes the whole room." },
    { front: "Your laugh", back: "Loud, real, impossible not to love." },
    { front: "Your kindness", back: "Even when no one's watching." },
    { front: "The way you care", back: "You remember what matters to people." },
    { front: "The way you look at people", back: "Like they matter. Because they do." },
    { front: "Your random voice notes", back: "I keep every single one." }
  ],

  // ---- screen 13: vertical video feed ----
  reels: [
    { src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", caption: "this one gets me every time" },
    { src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", caption: "your laugh at 0:07" },
    { src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", caption: "i replay this one a lot" }
  ],

  // ---- screen 14: reasons ----
  reasons: [
    "You make people feel safe.",
    "You're beautiful, inside first.",
    "You never realize how amazing you are.",
    "You remember the little things.",
    "You're just... you. And that's enough."
  ],

  // ---- screen 15: star map ----
  starMessages: [
    "I prayed for you today.",
    "I miss you.",
    "You're enough.",
    "Thank you for being you.",
    "You make hard days lighter.",
    "I'm proud of you.",
    "You're stronger than you know.",
    "I noticed the little things you did today."
  ],

  // ---- screen 16: voice note ----
  voiceNote: {
    src: "assets/audio/voice-note.mp3",
    displayDuration: "0:27"
  },

  // ---- screen 17: scrapbook (full) ----
  scrapbook2: [
    { src: "https://picsum.photos/seed/jannah-q1/400/400", caption: "day one" },
    { src: "https://picsum.photos/seed/jannah-q2/400/400", caption: "summer" },
    { src: "https://picsum.photos/seed/jannah-q3/400/400", caption: "home" },
    { src: "https://picsum.photos/seed/jannah-q4/400/400", caption: "us again" },
    { src: "https://picsum.photos/seed/jannah-q5/400/400", caption: "that night" },
    { src: "https://picsum.photos/seed/jannah-q6/400/400", caption: "always" }
  ],

  // ---- final screen ----
  final: {
    photo: "https://picsum.photos/seed/jannah-final/500/500",
    line1: "If I had to choose again,<br>I'd still choose you.",
    line2: "Every single time."
  }

};