/* ==========================================================================
   EVERYTHING PERSONAL LIVES IN THIS FILE.
   To reuse the site for someone else, edit only this file (and the audio).
   Search for  ✎  to find the spots you still need to fill in.
   ========================================================================== */
window.BDAY_CONFIG = {

  /* ---------- Who is it for ---------- */
  name: "Gaurav Agrawal",
  firstName: "Gaurav",
  nickname: "Koh Samui ka Baap",      // used on the countdown screen
  fromName: "Koh Samui Baap ka Beta",  // signs the poem, the card and the final screen
  birthdayLabel: "14 December",         // shown on the birthday card

  /* Date of birth, used by the live age counter.
     Format: "YYYY-MM-DDTHH:MM:SS" in HER local time.
     (If you don't know the time of birth, keep T00:00:00.) */
  dob: "1995-12-14T00:00:00",

  /* ---------- When the site is open (India time, +05:30) ----------
     Before "open"  : a live countdown screen.
     Between        : the full experience.
     After "close"  : a polite "come back next year" screen.
     The check uses fixed moments, so her phone's timezone doesn't matter.
     allowPreview adds a little Countdown / Open / Closed switcher so you can test
     all three screens. Keep it FALSE for the version you send to her. */
  schedule: {
    open:  "2026-12-14T00:00:00+05:30",
    close: "2026-12-15T00:00:00+05:30",
    allowPreview: false,

    wait: {
      kicker: "Opens 14 December, 12:00 AM",
      title: "Abhi nahi, {nick}.",
      line: "Your surprise is still rolling. Estimated delivery: 14 December. Sawasdee, thoda sabr.",
      note: "Sabr ka phal meetha hota hai. Mai pen rai, bhai."
    },
    closed: {
      kicker: "Closed for the year",
      title: "Come back next year.",
      line: "Chai khatam, party khatam. The island is quiet, the leaf is rolled, and the Don is resting.",
      foot: "Happy Holidays & Happy New Year, Don. Sawasdee Pee Mai!"
    }
  },

  /* ---------- Scene 1: the question ---------- */
  quiz: {
    hostNickname: "Koh Samui Baap ka Beta",
    kicker: "Pehle ek sawaal…",
    question: "What does {host} call you?",
    hint: "Paanch guesses. Har ek ke baad enter dabao.",
    boxes: 5,
    placeholders: ["Guess 1", "Guess 2", "Guess 3", "Guess 4", "Guess 5"],
    successTitle: "Sab 5 sahi hain!",
    successLine: "Obviously. Chalo andar, Don, aage aur hai.",
    startLabel: "Tap to begin"
  },

  /* ---------- The Don on Mount Koh Samui (top of the next scene) ---------- */
  hero: {
    kicker: "Sawasdee, bhai",
    title: "Don of Koh Samui",
    sub: "Koh Samui ka Baap, on his rock throne."
  },

  /* ---------- Where the answers go: your email (Web3Forms) ----------
     The access key is not a secret. It only forwards submissions to your inbox.
     Leave accessKey "" to turn logging off (answers then stay on her phone). */
  logging: {
    accessKey: "6cee822d-3c0f-4f47-aa60-e31cf948f5d3",
    subject: "Birthday site: {first}’s answers"
  },

  /* ---------- Scene 2: about him (with the live age counter) ---------- */
  about: {
    kicker: "A little about you",
    title: "Meet {first}.",
    paragraphs: [
      "Friendly to everyone, jolly with everyone, and the easiest person to hang out with. Even when we work on different things, bhai, we still find a way to chill together. 🌿",
      "Lazy? Haan. But creative-lazy, which is a whole different level. Why do the hard way when one jugaad, one shortcut and a lot of smart tools can finish the work for you? Efficiency ka Baap. 😎",
      "Two trips so far, Thailand and Shimoga, and both times the vibe was the same: mai pen rai, no tension, sab chill."
    ],
    counterTitle: "You’ve been lighting up the world for",
    counterNote: "and this clock is ticking live, right now. Zyada soch mat, bas chill kar."
  },

  /* ---------- Scene 3: what he's been in my life ---------- */
  life: {
    kicker: "Aur meri life mein",
    title: "What you’ve been.",
    paragraphs: [],

    quote: {
      enLabel: "Hindi mein bolein toh:",
      en: "“Tu apna bhai hai, bhai.”",
      poLabel: "Thai-Hinglish poetry mein:",
      lines: [
        "You are my chill, my chai,",
        "my sawasdee, my yaar.",
        "The calm in my chaos,",
        "the green in my jar.",
        "Mai pen rai is your anthem,",
        "jugaad is your art.",
        "Thank you for being you, bhai,",
        "mere Koh Samui ke dil ka heart."
      ]
    },

    /* the Hindi / Thai card */
    duo: {
      kicker: "Our language lesson",
      hiTag: "In Hindi",
      hi: "बाप",
      thTag: "In Thai (por)",
      th: "พ่อ",
      line: "Two languages, one title: Koh Samui ka Baap. Unofficially Don."
    }
  },

  /* ---------- Scene 4: the poem ---------- */
  poem: {
    kicker: "Ek chhoti si kavita",
    sealHint: "Tap the leaf",
    title: "For {first}",
    /* One string per line. Use "" for a blank line between stanzas. */
    lines: [
      "Sawasdee, Gaurav, Don of the sand,",
      "Koh Samui ka Baap, king of the land.",
      "Kaam kal karenge, aaj bas chill,",
      "Deadlines get nervous, you’re just that still.",
      "",
      "Lazy by nature, creative by art,",
      "Ek jugaad, ek shortcut, and boom: tu hai smart.",
      "Thailand aur Shimoga, two trips so far,",
      "Next one’s a chai tapri, wherever we are.",
      "",
      "Mai pen rai, bhai, is your mantra of peace,",
      "One little green leaf, and your worries release.",
      "Another lap round the sun, now thirty-one,",
      "Still jolly, still chill, still number one.",
      "",
      "So happy birthday, Don, chok dee, mere yaar,",
      "Koh Samui ka Baap, our forever superstar."
    ],
    signoff: "-{from}",
    /* a little footnote under the signature */
    ps: "P.S. Yeh poem likhne mein do chai aur ek jugaad lagi. Zero leaves were harmed.",
    continueLabel: "Ek last cheez"
  },

  /* ---------- Scene 5: finale ---------- */
  finale: {
    envelopeHint: "Tap to open",
    cardTitle: "Janamdin Mubarak, Don",
    cardMessage: "Ek hi sawaal hai, Don:",
    teaQ: "Bhai, Thailand mein apni chai ki tapri kab shuru karein? 🍵",
    teaA: "Pehle ek chai, phir plan. Mai pen rai! 😎🌿",
    wishButton: "Make a wish",
    cakeHint: "Flames pe tap karo, phook maaro",
    micLabel: "ya mic mein phook maaro",
    afterBlow: "Har wish poori ho. Mai pen rai, bhai.",
    afterExtra: "Happy Holidays aur Happy New Year! Sawasdee Pee Mai 🌴",
    afterSign: "-{from}",
    candles: 3
  },

  /* ---------- Music ---------- */
  audio: {
    src: "assets/audio/song.mp3",       // ✎ add your own file here
    volume: 0.6
  },

  /* ---------- Desktop gate ---------- */
  gate: {
    title: "Yeh phone ke liye hai, bhai.",
    text: "This one was tailored to fit a pocket, not a monitor. Scan the code, chill, and let it unfold in your hands.",
    scanHint: "Point your phone’s camera here"
  },

  /* ---------- Colours (override the CSS variables if you like) ---------- */
  theme: {
    /* e.g.  "--accent": "#e8c987" */
  }
};
