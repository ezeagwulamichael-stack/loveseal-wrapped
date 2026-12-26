/* ------------------------------------------------------------------
   LOVESEAL WRAPPED: ALL THE WORDS AND NUMBERS LIVE HERE
   Change the text between the "quotes", save, and refresh the page.

   note:  a small label shown on a slide whose content is not real yet.
          When the real content is in, set it to "" and the label goes.
   clip:  a short video, e.g. "clips/service.mp4" (put the file in a
          folder called clips next to index.html). "" means no clip yet.
   img:   a picture, e.g. "images/media.jpg". Square works best.
   ask:   the question or prompt shown on that slide.
   The story runs in two parts: seven quick questions first, then twelve
   screens that use the answers, ending on the member's own card.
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
    hint:  "Tap the logo to open",
    ask:   "First things first. What do we call you?",
    skip:  "Skip the questions, show me Tolu's"
  },

  /* the made-up member behind the "skip the questions" link: option numbers count from 0 */
  sample: { name: "Tolu", services: 44, where: 1, word: 3, without: 3, saying: 2, relive: 3 },

  sundays: {
    title:  "How many Sundays did you make it?",
    button: "Lock it in"
  },

  cover: {
    dear: "Dear",
    line: "your LoveSeal Wrapped is here.",
    hint: "Swipe to open it",
    img:  "images/cover.jpg"
  },

  numbers: {
    title: "We didn't just go to church. We lived it.",
    note:  "Sample numbers",
    img:   "images/hall.jpg",
    list: [
      { n: 52,  label: "Sunday services" },
      { n: 50,  label: "Midweek services" },
      { n: 12,  label: "MSI Meetings" },
      { n: 340, label: "First-timers" },
      { n: 86,  label: "Brethren in MarketPlace" },
      { n: 1,   label: "Apostolic Prophetic Conclave" }
    ]
  },

  /* The tap-to-answer slides. Add, remove or reword any option.
     is:  which persona that answer points to (the "face" words below).
     img: the picture that fills the screen when it is picked. "art:ghost" uses one of our drawings.
     more: extra pictures to flick through after the first one (optional).
     credit: a small photo credit, for pictures that must carry one (optional). */
  where: {
    title: "It's 7:30 on Sunday morning. Where are you?",
    list: [
      { text: "On my seat, hearing Pst. Dayo's voice telling me to pray", is: "worship", img: "images/pray.jpg" },
      { text: "Running from the bus stop",                   is: "runner", img: "images/late1.jpg", more: ["images/late2.jpg", "images/late3.jpg"] },
      { text: "In the media room since 6",                   is: "ghost", img: "images/mediaroom.jpg" },
      { text: "At the mirror, adjusting my outfit",          is: "smile", img: "images/outfit.jpg" },
      { text: "Still in the toilet, I have to look good for the Lord", is: "runner", img: "images/toiletdoor.jpg" }
    ]
  },
  word: {
    title: "The word gets intense. What do you do?",
    list: [
      { text: "Lift both hands and stay there",      is: "worship", img: "images/wide.jpg" },
      { text: "Whisper \"what did I miss?\"",        is: "runner", img: "images/whisper.jpg" },
      { text: "Switch to camera two",                is: "ghost", img: "images/camera2.jpg" },
      { text: "Find that person a seat, quickly",    is: "smile", img: "images/ushers.jpg", credit: "Photo: Anita ginika, CC BY-SA 4.0, cropped" },
      { text: "Scream. Obviously.",                  is: "scream", img: "images/scream.jpg" }
    ]
  },
  without: {
    title: "What can't you do Thanksgiving Sunday without?",
    list: [
      { text: "Gele and make-\u2060up on fleek",  is: "smile",   img: "images/gele.jpg" },
      { text: "Davidic Dance...",           is: "scream",  img: "images/fists.jpg" },
      { text: "Hot crying tearful Worship", is: "worship", img: "images/tears.jpg" },
      { text: "Thanksgiving Pictures",      is: "ghost",   img: "images/twins.jpg" }
    ]
  },

  saying: { title: "Which saying lives in your head?" },    // the options are the sayings further down
  relive: { title: "Pick the moment you'd relive." },       // the options are the events further down

  personas: {         // worked out from the three questions above
    mine:   "you are",                   // after their name
    others: "You definitely know",       // when they tap another face
    /* img: the photo on this screen.  face: the drawing used on the member's card until they add their own photo */
    list: [
      { face: "worship", img: "images/p-worship.jpg", name: "The Front Row Worshipper", line: "Eyes closed, hand up, from first song to last." },
      { face: "runner", img: "images/p-runner.jpg",  name: "The 7:29am Runner",        line: "Service starts 7:30. You enter during opening prayer." },
      { face: "ghost", img: "images/p-ghost.jpg",   name: "The Media Room Ghost",     line: "Nobody sees you, but you run everything." },
      { face: "smile", img: "images/p-protocol.jpg",   name: "The Protocol Pro",         line: "Always smiling, always ushering." },
      { face: "scream", img: "images/p-scream.jpg",  name: "The Screamer",             line: "The word gets intense. So do you." }
    ]
  },

  moments: {
    title: "The moments we still talk about",
    note:  "",
    /* still: the picture shown while the video loads.   pos: which part of the video shows, "0%" is the top and "100%" the bottom.   silent: true means the video has no sound */
    list: [
      { name: "The most powerful service", clip: "clips/worship-s.mp4", still: "images/still-worship.jpg" },
      { name: "The best line from Pst Modupeola Thompson-Ehima", clip: "clips/bestline-s.mp4", still: "images/still-bestline.jpg", pos: "10%" },
      { name: "The message we kept replaying, by Pst. Thompson Ehima", clip: "clips/thompson-s.mp4", still: "images/still-thompson.jpg", pos: "52%" },
      { name: "The ministration that had everybody shouting", clip: "clips/rejoice-s.mp4", still: "images/still-rejoice.jpg" },
      { name: "The service we'll never forget", clip: "clips/neverforget-s.mp4", still: "images/still-neverforget.jpg", pos: "60%" }
    ]
  },

  sayings: {
    title: "Top 5 sayings you can't unhear",
    note:  "Two still to collect",
    list: [   // leave text "" for a saying that is still being collected.  img: beside the saying.  full: fills the screen when it is picked
      { text: "KalabradeZ", img: "images/kalabradez.jpg" },
      { text: "Arghhhhhhhhhhhhhh", img: "images/argh.jpg" },
      { text: "Mika Suka - who stole my bow tie", img: "images/mika.jpg", full: "images/bowtie.jpg" },
      { text: "" },
      { text: "" }
    ],
    empty: ["Yours, from the WhatsApp poll", "Yours, from the IG poll"],
    mine:  "Your favourite"
  },

  calendar: {           // card: a shorter name for the card, only needed when the full one is too long to fit
    title: "The year, lovingly recapped",
    note:  "Some pictures are stand-ins",
    ask:   "Yours is sealed. Tap any others you'd go back to.",
    list: [
      { img: "images/january.jpg", name: "January Fasting",              line: "We were hungry, but God fed us." },
      { img: "images/mustapha.jpg", name: "MSI Meetings",                 line: "\"Just a short meeting,\" they said." },
      { img: "images/notebook.jpg", name: "Apostolic Prophetic Conclave", card: "Apostolic Conclave", line: "Notebooks full. Phones on 2%." },
      { img: "images/smflx.jpg", name: "SMFLX Campmeeting",            line: "Slept little. Prayed plenty." },
      { img: "images/foreverone.jpg", name: "Family ForeverOne",            line: "Came as members, took photos like cousins." },
      { img: "images/worshipway26.jpg", name: "Worship Way",                  line: "Nobody needed their voice on Monday anyway." }
    ]
  },

  songs: {
    title: "One intro, and the whole church stands up",
    note:  "Sample songs",
    ask:   "Tap your favourites, best one first",
    own:   "Add another song",
    list: [
      { img: "images/lift.jpg", name: "Way Maker", why: "The intro that got everyone standing" },
      { img: "images/point.jpg", name: "Imela", why: "The one we sang again. And again." },
      { img: "images/weep.jpg", name: "Excess Love", why: "The one that made us cry" },
      { img: "images/dance.jpg", name: "You Are Great", why: "The one we danced to" },
      { img: "images/red.jpg", name: "Onise Iyanu", why: "The one still stuck in your head" }
    ]
  },

  teams: {
    title: "Thank you.",
    note:  "Some pictures are stand-ins",
    ask:   "The teams behind it",
    list: [
      { img: "images/media.jpg", name: "Media",              line: "0 missed Sundays, 1000+ photos" },
      { img: "images/point.jpg", name: "Worship",            line: "Carried us every Sunday" },
      { img: "images/raise.jpg", name: "Prayer Leaders",     line: "Stirred us up to fellowship with God" },
      { img: "images/lively26.jpg", name: "Lively Tribe",       line: "Real MVPs" },
      { img: "images/bass.jpg", name: "Sound & Production", line: "Made it sound like heaven" }
    ]
  },

  bloopers: {
    title: "The bloopers. We still love you.",
    mic:    "The mic that didn't work",
    lights: "The lights that went out",
    rug:    "The rugs that were torn",
    off:    "Do not press this switch",
    on:     "NEPA has brought light",
    end:    "Church still held. God still moved."
  },

  card: {
    title: "this one is yours.",         // after their name
    photo: "Add your photo",
    line:  "Press and hold the card to save it (right-click on a computer), then post it to your story."
  },

  closer: {
    big:  "You made this year feel like home.",
    wall: ["images/suits.jpg", "images/six.jpg", "images/friends.jpg", "images/lift.jpg", "images/couple.jpg", "images/lively26.jpg", "images/yellow.jpg", "images/twins.jpg", "images/gele.jpg", "images/smflx.jpg", "images/denim.jpg", "images/pair.jpg", "images/three.jpg", "images/fists.jpg", "images/raise.jpg"],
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
