/* ------------------------------------------------------------------
   LOVESEAL WRAPPED: ALL THE WORDS AND NUMBERS LIVE HERE
   Change the text between the "quotes", save, and refresh the page.

   note:  a small label shown on a slide whose content is not real yet.
          When the real content is in, set it to "" and the label goes.
   clip:  a short video, e.g. "clips/service.mp4" (put the file in a
          folder called clips next to index.html). "" means no clip yet.
   img:   a picture, e.g. "images/media.jpg". Square works best.
   ask:   the question members answer on that slide. Their answers fill
          in their personal card at the end.
   Easiest swap: replace a file in images/ or clips/ with the real one
   and keep the same file name. Nothing here needs to change.
------------------------------------------------------------------- */
window.WRAP = {
  year: 2026,

  colours: {            // swap these for the official LoveSeal colours
    coral:   "#EF6650",
    grape:   "#3A0A72",
    mint:    "#5FD0A5",
    mustard: "#DDB93A",
    lilac:   "#B3ADFF",
    pink:    "#FFB5D2",
    night:   "#0F0620",
    lemon:   "#F4FF52",
    royal:   "#3B2BFF",
    white:   "#FFFFFF"
  },

  opener: {
    hello: "Dear LoveSeal Tribe,",
    line:  "Your 2026 Wrapped is here.",
    hint:  "Tap the seal to open",
    ask:   "First, who is this for?"
  },

  numbers: {
    title: "We didn't just go to church. We lived it.",
    note:  "Sample numbers",
    ask:   "And you? How many Sundays did you make it?",   // the slider stops at the first number below
    list: [
      { n: 52,  label: "Sunday services", img: "images/services.jpg" },
      { n: 50,  label: "Midweek services", img: "images/midweek.jpg" },
      { n: 12,  label: "MSI Meetings", img: "images/msi.jpg" },
      { n: 340, label: "First-timers", img: "images/first.jpg" },
      { n: 86,  label: "Brethren in MarketPlace", img: "images/market.jpg" },
      { n: 1,   label: "Apostolic Prophetic Conclave", img: "images/conclave.jpg" }
    ]
  },

  /* The tap-to-answer slides. Add, remove or reword any option.
     is: which persona that answer points to (the "face" words below). */
  where: {
    title: "It's 7:30 on Sunday morning. Where are you?",
    list: [
      { text: "On my seat, hearing Pst. Dayo's voice telling me to pray", is: "worship" },
      { text: "Running from the bus stop",                   is: "runner" },
      { text: "In the media room since 6",                   is: "ghost" },
      { text: "At the mirror, adjusting my outfit",          is: "smile" },
      { text: "Still in the toilet, I have to look good for the Lord", is: "scream" }
    ]
  },
  word: {
    title: "The word gets intense. What do you do?",
    list: [
      { text: "Lift both hands and stay there",      is: "worship" },
      { text: "Whisper \"what did I miss?\"",        is: "runner" },
      { text: "Switch to camera two",                is: "ghost" },
      { text: "Find that person a seat, quickly",    is: "smile" },
      { text: "Scream. Obviously.",                  is: "scream" }
    ]
  },
  without: {
    title: "What can't you do Thanksgiving Sunday without?",
    list: [
      { text: "Gele and make-up on fleek" },
      { text: "Davidic Dance..." },
      { text: "Hot crying tearful Worship" },
      { text: "Thanksgiving Pictures" }
    ]
  },

  personas: {
    title: "Which one are you?",
    guess: "We think this is you",      // shown once they have answered the two questions before it
    ask:   "That's me",
    list: [
      { face: "worship", name: "The Front Row Worshipper", line: "Eyes closed, hand up, from first song to last." },
      { face: "runner",  name: "The 7:29am Runner",        line: "Service starts 7:30. You enter during opening prayer." },
      { face: "ghost",   name: "The Media Room Ghost",     line: "Nobody sees you, but you run everything." },
      { face: "smile",   name: "The Protocol Pro",         line: "Always smiling, always ushering." },
      { face: "scream",  name: "The Screamer",             line: "The word gets intense. So do you." }
    ]
  },

  moments: {
    title: "The moments we still talk about",
    note:  "Placeholder clips",
    ask:   "Or tell us your own moment",
    list: [   // detail: the date, the quote or the message title
      { name: "The most powerful service",                          detail: "Sunday 12 April", clip: "clips/service.mp4" },
      { name: "The best line from Pst Modupeola Thompson-Ehima",    detail: "Quote goes here", clip: "clips/line.mp4" },
      { name: "The message we kept replaying, by Pst. Thompson Ehima", detail: "Message title goes here", clip: "clips/message.mp4" },
      { name: "The ministration that had everybody shouting",       detail: "Sunday 16 August", clip: "clips/shout.mp4" },
      { name: "The service we'll never forget",                     detail: "Sunday 25 October", clip: "clips/forget.mp4" }
    ]
  },

  sayings: {
    title: "Top 5 sayings you can't unhear",
    note:  "Two still to collect",
    list: [   // leave "" for a saying that is still being collected
      "KalabradeZ",
      "Arghhhhhhhhhhhhhh",
      "Mika Suka - who stole my bow tie",
      "",
      ""
    ],
    empty: "Still open. Could be yours.",
    ask:   "What phrase did you hear the most?"
  },

  calendar: {           // card: a shorter name for the card, only needed when the full one is too long to fit
    title: "The year, lovingly recapped",
    note:  "Sample pictures",
    ask:   "Tap the ones you'd relive, best one first",
    list: [
      { img: "images/fasting.jpg", name: "January Fasting",              line: "We were hungry, but God fed us." },
      { img: "images/msi.jpg", name: "MSI Meetings",                 line: "\"Just a short meeting,\" they said." },
      { img: "images/conclave.jpg", name: "Apostolic Prophetic Conclave", card: "Apostolic Conclave", line: "Notebooks full. Phones on 2%." },
      { img: "images/camp.jpg", name: "SMFLX Campmeeting",            line: "Slept little. Prayed plenty." },
      { img: "images/family.jpg", name: "Family ForeverOne",            line: "Came as members, took photos like cousins." },
      { img: "images/way.jpg", name: "Worship Way",                  line: "Nobody needed their voice on Monday anyway." }
    ]
  },

  songs: {
    title: "One intro, and the whole church stands up",
    note:  "Sample songs",
    ask:   "Tap your favourites, best one first",
    own:   "Add another song",
    list: [
      { img: "images/song1.jpg", name: "Way Maker",     by: "Sinach" },
      { img: "images/song2.jpg", name: "Imela",         by: "Nathaniel Bassey" },
      { img: "images/song3.jpg", name: "Excess Love",   by: "Mercy Chinwo" },
      { img: "images/song4.jpg", name: "You Are Great", by: "Steve Crown" },
      { img: "images/song5.jpg", name: "Onise Iyanu",   by: "Nathaniel Bassey" }
    ]
  },

  teams: {
    title: "The teams behind it",
    note:  "Placeholder pictures",
    ask:   "Pick a team, then send some love",
    list: [
      { img: "images/media.jpg", name: "Media",              line: "0 missed Sundays, 1000+ photos" },
      { img: "images/worship.jpg", name: "Worship",            line: "Carried us every Sunday" },
      { img: "images/prayer.jpg", name: "Prayer Leaders",     line: "Stirred us up to fellowship with God" },
      { img: "images/lively.jpg", name: "Lively Tribe",       line: "Real MVPs" },
      { img: "images/sound.jpg", name: "Sound & Production", line: "Made it sound like heaven" }
    ]
  },

  bloopers: {
    title: "And then there was...",
    mic:    "The mic that didn't work",
    lights: "The lights that went out",
    rug:    "The rugs that were torn",
    end:    "Church still held. God still moved.",
    ask:    "What's the funniest thing that happened in church this year?"
  },

  yours: {
    title: "Now make it yours",
    line:  "Tap any white word to change it.",
    button: "Show me my card"
  },

  closer: {
    big:  "You made this year feel like home.",
    note: "Placeholder picture",
    img:  "images/tribe.jpg",
    line: "Thank you, Tribe. See you in 2027."
  },

  cta: {
    big:     "Tag someone who made your LoveSeal year.",
    line:    "Share to your story if you were there.",
    ask:     "Who made your year?",
    sendTo:  "",   // media team WhatsApp number, digits only with country code, e.g. "2348012345678". "" lets people pick a chat.
    caption: "We didn't just go to church this year. We lived it. This one is for you, because you made my LoveSeal year. #LoveSealWrapped"
  }
};
