/* ------------------------------------------------------------------
   LOVESEAL WRAPPED: ALL THE WORDS AND NUMBERS LIVE HERE
   Change the text between the "quotes", save, and refresh the page.

   note:  a small label shown on a slide whose content is not real yet.
          When the real content is in, set it to "" and the label goes.
   clip:  a short video, e.g. "clips/service.mp4" (put the file in a
          folder called clips next to index.html). "" means no clip yet.
   img:   a picture, e.g. "images/media.jpg". Square works best.
   ask:   the question or prompt shown on that slide.
   The story runs in two parts: twelve quick questions first, then twenty-two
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
    white:   "#FFFFFF",
    brick:   "#A52824",   // these three colour the questions and answers about the messages
    amber:   "#F5B84D",
    cocoa:   "#1C0A0A"
  },

  opener: {
    hello: "Dear LoveSeal Tribe,",
    line:  "Your 2026 Wrapped is here.",
    hint:  "Tap the logo to open",
    ask:   "First things first. What do we call you?",
    skip:  "See a friend's Wrapped"
  },

  /* looking up a friend. {name} becomes the name they typed */
  find: {
    title: "Whose Wrapped do you want to see?",
    line:  "Type their first name, the way they'd type it.",
    ask:   "Your friend's first name",
    button: "Show me",
    wait:  "Looking...",
    none:  "{name} hasn't shared theirs yet.",
    noneLine: "Give them a nudge, or try another friend.",
    many:  "We found more than one {name}.",
    manyLine: "Which one is yours?",
    error: "We couldn't look that up.",
    errorLine: "Check your internet and try again.",
    away:  "You can look up friends on the main site.",          // on claude.ai, where lookups are not allowed
    back:  "Do mine instead",
    other: "See another friend",
    mine:  "Do my own",
    /* the switch on the card screen */
    share: "Let friends find my Wrapped",
    off:   "Off. Only you can see it.",
    on:    "On. Anyone who types \"{name}\" can see your answers and the names you added.",
    fail:  "That didn't save. Check your internet and try again.",
    site:  "https://loveseal-wrapped.vercel.app"
  },

  sundays: {
    title:  "How many Sundays did you make it?",
    start:  "Slide to your number",   // shown until they choose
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
    note:  "",
    img:   "images/lively26.jpg",
    /* n: "" hides that line until the real number is typed in, e.g. n: 48 */
    list: [
      { n: 52,  label: "Sunday services" },
      { n: "",  label: "Midweek services" },
      { n: "",  label: "MSI Meetings" },
      { n: "",  label: "First-timers" },
      { n: "",  label: "Brethren in MarketPlace" },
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
      { text: "\"That's a line, I need to write that down.\"", is: "smile", img: "images/notebook.jpg" },
      { text: "Scream. Obviously.",                  is: "scream", img: "images/scream.jpg" }
    ]
  },
  without: {
    title: "On Thanksgiving Sunday, which one were you?",
    list: [
      { text: "Gele and make-\u2060up on fleek",  is: "smile",   img: "images/gele.jpg" },
      { text: "Davidic Dance...",           is: "scream",  img: "images/dance.jpg" },
      { text: "Hot crying tearful Worship", is: "worship", img: "images/tears.jpg" },
      { text: "Thanksgiving Pictures",      is: "ghost",   img: "images/twins.jpg" }
    ]
  },

  saying: { title: "Which saying lives in your head?" },    // the options are the sayings further down
  relive: { title: "Pick the moment you'd relive." },       // the options are the events further down

  /* the questions about the broadcasts, meetings and messages. grew is answered from the series further down, pass from the themes */
  guess: {
    title:  "Roughly how many times did we go live this year?",
    max:    300,                      // the highest number on the slider
    unit:   "broadcasts, roughly",
    start:  "Slide to your guess",    // shown until they choose
    done:   "Hold that thought. We'll come back to it.",
    img:    "images/p-ghost.jpg",
    button: "That's my guess"
  },
  turned: {
    title: "Which series, meeting or conference caused you to majorly turn and change inwardly this year?",
    list: [
      { text: "Apostolic Prophetic Conclave", img: "images/listening.jpg" },
      { text: "Family ForeverONE'26", img: "images/foreverone.jpg" },
      { text: "SMFLX Campmeeting", img: "images/smflx.jpg" },
      { text: "WOTH Camp Meeting", img: "images/yellow.jpg" },
      { text: "The Worship Way", img: "images/worshipway26.jpg" },
      { text: "The Tabernacle of David", img: "images/wide.jpg" },
      { text: "The Great Harvest", img: "images/raise.jpg" }
    ],
    own:   "Or type another one"
  },
  grew: {
    title: "What series or message in 2026 is accountable for your level of growth today?",
    own:   "Or type the message"
  },
  pass: {
    title: "Which one 2026 message must more people hear in 2027?",
    own:   "Or type the message"
  },
  how: {
    title:   "And how will you get it to them?",
    list: [
      { text: "Send them the link", img: "images/sendlink.jpg" },
      { text: "Post it on my status", img: "images/status.jpg" },
      { text: "Listen to it with a friend", img: "images/listenfriend.jpg", full: "images/listenfriend-full.jpg" },
      { text: "Play it at home", img: "images/playhome.jpg" },
      { text: "Tell it in my own words", img: "images/denim.jpg" }
    ],
    own:     "Or type your own way"
  },

  personas: {         // worked out from the three questions above
    mine:   "that's you!",               // under the persona, after their name
    others: "You definitely know this one",   // when they tap another face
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
      { name: "The most powerful service", clip: "clips/powerful-s.mp4", still: "images/still-powerful.jpg", pos: "50%", silent: true },
      { name: "The best line from Pst Modupeola Thompson-Ehima", clip: "clips/bestline-s.mp4", still: "images/still-bestline.jpg", pos: "10%" },
      { name: "The message we kept replaying, by Pst. Thompson Ehima", clip: "clips/thompson-s.mp4", still: "images/still-thompson.jpg", pos: "52%" },
      { name: "The ministration that had everybody shouting", clip: "clips/rejoice-s.mp4", still: "images/still-rejoice.jpg" },
      { name: "The service we'll never forget", clip: "clips/neverforget-s.mp4", still: "images/still-neverforget.jpg", pos: "60%" }
    ]
  },

  sayings: {
    title: "Sayings you can't unhear",
    note:  "",
    list: [   // add a line for each new saying.  img: beside the saying.  full: fills the screen when it is picked
      { text: "KalabradeZ", img: "images/kalabradez.jpg" },
      { text: "Arghhhhhhhhhhhhhh", img: "images/argh.jpg" },
      { text: "Mika Suka - who stole my bow tie", img: "images/mika.jpg", full: "images/bowtie.jpg" }
    ],
    mine:  "Your favourite"
  },

  calendar: {           // card: a shorter name for the card, only needed when the full one is too long to fit
    title: "The year, lovingly recapped",
    note:  "Some pictures are stand-ins",
    ask:   "Yours is sealed. Tap any others you'd go back to.",
    list: [
      { img: "images/january.jpg", name: "January Fasting" },
      { img: "images/friends.jpg", name: "MSI Meetings" },
      { img: "images/listening.jpg", name: "Apostolic Prophetic Conclave", card: "Apostolic Conclave" },
      { img: "images/smflx.jpg", name: "SMFLX Campmeeting" },
      { img: "images/foreverone.jpg", name: "Family ForeverOne" },
      { img: "images/worshipway26.jpg", name: "Worship Way" }
    ]
  },

  songs: {
    title: "One intro, and the whole church stands up",
    note:  "",
    ask:   "Tap your favourites, best one first",
    own:   "Add another song",
    list: [
      { img: "images/lift.jpg", name: "Hagiazo", by: "Dunsin Oyekan" },
      { img: "images/point.jpg", name: "Mercy Conversations", by: "Cleft" },
      { img: "images/weep.jpg", name: "Godiya", by: "Kaestrings" },
      { img: "images/braids.jpg", name: "Breathe", by: "Dunsin Oyekan" },
      { img: "images/red.jpg", name: "I Choose Life", by: "Cleft" }
    ]
  },

  teams: {
    title: "Thank you.",
    note:  "Some pictures are stand-ins",
    ask:   "The teams behind it",
    list: [
      { img: "images/media.jpg", name: "Media",              line: "0 missed Sundays, 1000+ photos" },
      { img: "images/point.jpg", name: "Worship",            line: "Carried us every Sunday" },
      { img: "images/mustapha.jpg", name: "Prayer Leaders",     line: "Stirred us up to fellowship with God" },
      { img: "images/lively26.jpg", name: "Lively Tribe",       line: "Real MVPs" },
      { img: "images/mixer.jpg", name: "Sound & Production", line: "Made it sound like heaven" }
    ]
  },

  bloopers: {
    title: "A few things tried us. Church still held.",
    mic:    "The mic that didn't work",
    lights: "The lights that went out",
    rug:    "The rugs that were torn",
    off:    "Do not press this switch",
    on:     "NEPA has brought light",
    end:    "Remember the new generator Daddy spoke about? Let's sow towards it.",
    give:   ""          // how to give, e.g. the account name and number. "" shows nothing
  },

  /* the answers to the four message questions */
  count: {
    n:     192,        // live broadcasts on YouTube this year. If it is "", the screen shows only the member's guess
    title: "We kept the word on air",
    img:   "images/hall.jpg",
    unit:  "live broadcasts this year",
    wait:  "That's your guess. The real count is on its way.",
    rows:  [{ n: "626", label: "hours on air" }, { n: "197K", label: "views on YouTube" }]
  },
  themes: {
    title: "The themes that held the most Sundays",
    note:  "",
    mine:  "Your pick",
    line:  "Counted by Sundays that carried the theme in the broadcast title.",
    list: [            // n: how many Sundays
      { n: 7, name: "The Tabernacle of David", img: "images/pte-smile.jpg",   line: "A people who worship in spirit and truth. October and November." },
      { n: 6, name: "The Whole Duty of Man", img: "images/pte-point.jpg",     line: "My Father's business, and the heavenly vision. May to August." },
      { n: 5, name: "Awake in His Likeness", img: "images/pte-kneel.jpg",     line: "The theme that opened the year. January and February." },
      { n: 4, name: "Ascending Higher", img: "images/word-mic.jpg",          line: "The climb through Easter. March and April." },
      { n: 3, name: "Appearing of Jesus Christ", img: "images/pte-teach.jpg", line: "September, after the Conclave." }
    ]
  },
  series: {
    title: "The series we sat with longest",
    note:  "",
    mine:  "Your pick",
    line:  "Messages in each YouTube playlist.",
    list: [            // n: how many messages
      { n: 15, name: "The Great Harvest", img: "images/pte-shout.jpg",               line: "The Church and the household of faith" },
      { n: 11, name: "Full of the Holy Ghost and Fire", img: "images/word-mustapha.jpg", line: "Spirit, mind, emotions and body" },
      { n: 9,  name: "Living the Miraculous", img: "images/word-listen.jpg",           line: "Abounding in grace, faith and love" },
      { n: 7,  name: "Vision of the Harvest", img: "images/pte-seat.jpg",           line: "Reaching the unsaved in the latter times" },
      { n: 5,  name: "A Call to Discipleship", img: "images/bible.jpg",          line: "Raising God's own kind" }
    ]
  },
  /* pick: the wording of the matching answer in "turned", when it is not the same as the name */
  meet1: {
    title: "Major meetings, Jan to July",
    img:   "images/smflx.jpg",
    mine:  "Your pick",
    list: [
      { when: "5–31 Jan", name: "Fasting and Prayer Call Up",       line: "A month of early morning devotion" },
      { when: "5–30 Jan", name: "Visions of God",                   line: "20 weekday unveilings of God's heart" },
      { when: "15 Feb",   name: "Abba Father's Blessing",           line: "Held again on 29 March and 15 November" },
      { when: "28 Feb",   name: "Marriageable Singles' Ingathering", line: "Seven and a half hours together" },
      { when: "5 Apr",    name: "Easter Special Service",           line: "Ascending unto God and Father" },
      { when: "3 May",    name: "WOTH Camp Meeting finale",         line: "My Father's Business: Whole Duty of Man", pick: "WOTH Camp Meeting" },
      { when: "21 Jun",   name: "Celebrating Fathers",              line: "With a Lively Men evening exclusive" },
      { when: "19 Jul",   name: "RKO's Diamond Jubilee",            line: "Rev. Kayode Oyegoke at 60" }
    ]
  },
  meet2: {
    title: "Major meetings, Aug to Dec",
    img:   "images/six.jpg",
    mine:  "Your pick",
    list: [
      { when: "Aug",       name: "BECON'26 season",              line: "Special midweek services before and after" },
      { when: "2–4 Sep",   name: "Apostolic Prophetic Conclave", line: "Pst. Tosin Gabriel on day one" },
      { when: "21–25 Oct", name: "Family ForeverONE'26",         line: "Together: Covenant Bond of One" },
      { when: "31 Oct",    name: "Bridal Grooming and Blessings", line: "The most watched stream of the year" },
      { when: "5 Dec",     name: "The Worship Way",              line: "Jesus, the Refiner" },
      { when: "13 Dec",    name: "Grand Year-End Thanksgiving",  line: "More than seven hours of thanks" },
      { when: "24 Dec",    name: "Christmas Carol Special",      line: "Followed by a Christmas Day broadcast" },
      { when: "28–30 Dec", name: "TEKOA'26 Prophetic Ingathering", line: "The House of David" }
    ]
  },
  streams: {
    title: "The streams everyone showed up for",
    img:   "images/three.jpg",
    list: [            // n: views on YouTube
      { n: "6.1K", name: "Bridal Grooming and Blessings",         line: "31 October" },
      { n: "4.5K", name: "RKO's Diamond Jubilee",                 line: "19 July" },
      { n: "4.2K", name: "Grand Year-End Thanksgiving",           line: "13 December" },
      { n: "3.9K", name: "Apostolic Prophetic Conclave, day one", line: "2 September" },
      { n: "3.9K", name: "Family ForeverONE'26, day two",         line: "22 October" }
    ],
    long: { label: "Longest stream", n: "11 hrs 51 mins", line: "RKO's Diamond Jubilee, 19 July" }
  },
  kept: {
    title: "What the word kept saying",
    img:   "images/attentive.jpg",
    list: [
      { name: "Know your redemption",   line: "Salvation is more than escaping hell. It frees you, restores fellowship and sets you up to grow." },
      { name: "Grow after new birth",   line: "Being born again starts the harvest. God is still working on the field." },
      { name: "Find your true purpose", line: "God wants people who hold the truth and carry light in a dark world." },
      { name: "Turn truth into wisdom", line: "Knowledge has to become the way you live, judge and respond." },
      { name: "Guard your gates",       line: "What you keep seeing and hearing shapes what you want and believe." }
    ]
  },
  emphasis: {
    top:   "The number one emphasis",
    title: "The Tabernacle of David",
    img:   "images/still-thompson.jpg",
    line:  "Pst. Thompson Ehima taught David's tent as God's pattern for the last-days church: people from every background who come to God Himself.",
    list:  ["David kept only the Ark in his tent, and came before it daily.", "God builds with outsiders, the distressed and the discontented.", "Worship goes further than singing. It asks for reverence and hunger."],
    verses: "Amos 9:11 · Acts 15:16 · John 4:23"
  },
  growth: {
    title:  "Look what the word did in you",
    img:    "images/p-worship.jpg",   // beside an answer the member typed
    turned: "What turned you",
    grew:   "What grew you",
    pass:   "What you're taking to 2027"
  },

  card: {
    title: "this one is yours.",         // after their name
    photo: "Add your photo",
    line:  "Press and hold the card to save it, then post it."
  },

  closer: {
    big:  "You made this year feel like home.",
    wall: ["images/suits.jpg", "images/six.jpg", "images/friends.jpg", "images/lift.jpg", "images/couple.jpg", "images/lively26.jpg", "images/yellow.jpg", "images/twins.jpg", "images/gele.jpg", "images/smflx.jpg", "images/denim.jpg", "images/pair.jpg", "images/three.jpg", "images/fists.jpg", "images/raise.jpg"],
    line: "Thank you, Tribe. See you in 2027."
  },

  /* the names screen, then the spotlight on those names */
  cta: {
    title:   "Tag someone who made your LoveSeal year.",
    line:    "The ones who prayed with you, saved you a seat and called to check on you.",
    empty:   "Their names go here",
    ask:     "Type a name",
    full:    "Full! Tap × to swap",   // after six names
    button:  "Celebrate them",
    sendTo:  "",   // media team WhatsApp number, digits only with country code, e.g. "2348012345678". "" lets people pick a chat.
    caption: "We didn't just go to church this year. We lived it. This one is for you, because you made my LoveSeal year. #LoveSealWrapped"
  },
  loved: {
    title: "My year was sweeter because of you.",
    all:   ["The whole", "LoveSeal", "Tribe"],   // when no name was added
    from:  "With love,"                  // the member's name follows
  }
};
