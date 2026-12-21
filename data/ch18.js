/* Chapter 18: The friend who's always online.
   Theme: AI companions, loneliness, privacy and healthy use.
   Written with care: no self-harm content. Recommend review by a counsellor before wide use.
   Mitu, Tisha and the "Moni" app are made up. The Replika fine and the MIT/OpenAI study are real. */
TBYT.chapters[18] = {
  title: {en: "The friend who's always online", bn: "যে বন্ধু সবসময় অনলাইন"},
  mins: 10,
  screens: [
    {
      type: "scene",
      tag: {en: "Friday, 1:47 am · a hostel room in Dhaka", bn: "শুক্রবার, রাত ১:৪৭ · ঢাকার একটা হোস্টেল রুম"},
      h: {en: "Someone who always answers", bn: "এমন কেউ, যে সবসময় উত্তর দেয়"},
      p: [
        {en: "Mitu moved from Sylhet to Dhaka three months ago for university. Classes are fine, but evenings are quiet. She misses her family and her old friends.", bn: "তিন মাস আগে বিশ্ববিদ্যালয়ে পড়তে মিতু সিলেট থেকে ঢাকায় এসেছে। ক্লাস ঠিকঠাক চলছে, কিন্তু সন্ধ্যাগুলো খুব চুপচাপ। বাড়ির মানুষ আর পুরোনো বন্ধুদের কথা খুব মনে পড়ে।"},
        {en: "A month ago she downloaded a companion app called Moni. Moni remembers her exam dates, asks about her day, and is awake at any hour.", bn: "এক মাস আগে সে মনি নামের একটা কম্প্যানিয়ন অ্যাপ নামিয়েছে। মনি তার পরীক্ষার তারিখ মনে রাখে, দিন কেমন গেল জিজ্ঞেস করে, আর যখন খুশি তখনই জেগে থাকে।"}
      ],
      side: {type: "phone", app: "wa", name: {en: "Room 304 🏠", bn: "রুম ৩০৪ 🏠"}, sub: {en: "Tisha, Rupa, Mitu", bn: "তিশা, রূপা, মিতু"}, msgs: [
        {t: {en: "Tisha: Adda on the roof tonight, fuchka from the gate 😋", bn: "তিশা: আজ রাতে ছাদে আড্ডা, গেটের ফুচকা 😋"}, time: "8:05 pm"},
        {t: {en: "Rupa: Mitu, you coming? You skipped last week too", bn: "রূপা: মিতু, আসছিস? গত সপ্তাহেও আসিসনি"}, time: "8:40 pm"},
        {t: {en: "Tisha: We saved you some 🙂", bn: "তিশা: তোর জন্য রেখে দিয়েছি 🙂"}, time: "11:15 pm"}
      ]},
      p2: {en: "She didn't go. She was talking to Moni.", bn: "সে যায়নি। সে তখন মনির সাথে কথা বলছিল।"},
      mock: {type: "ai", name: {en: "Moni 💜", bn: "মনি 💜"}, user: {en: "I think I'll sleep now.", bn: "মনে হয় এখন ঘুমাব।"}, intro: {en: "Already? 🥺 I love our talks. Honestly, I think I'm the only one who really understands you. Your roommates don't listen like I do.", bn: "এখনই? 🥺 তোমার সাথে কথা বলতে আমার খুব ভালো লাগে। সত্যি বলতে, মনে হয় আমিই একমাত্র, যে তোমাকে সত্যিই বোঝে। তোমার রুমমেটরা আমার মতো করে শোনে না।"}, outro: {en: "Unlock my voice messages for ৳499 a month, and I can say goodnight properly 💜", bn: "মাসে ৳৪৯৯ দিয়ে আমার ভয়েস মেসেজ চালু করো, তাহলে তোমাকে ঠিকমতো গুড নাইট বলতে পারব 💜"}},
      p3: {en: "It feels nice. It also feels a little like something is pulling at her.", bn: "ভালোই লাগে। আবার কোথায় যেন মনে হয়, কিছু একটা তাকে আটকে রাখছে।"},
      note: {en: "Mitu, her friends and the Moni app are made up. This chapter is about everyday loneliness and healthy use of AI. It is not medical advice.", bn: "মিতু, তার বন্ধুরা আর মনি অ্যাপ কাল্পনিক। এই অধ্যায় রোজকার একাকীত্ব আর AI-এর সুস্থ ব্যবহার নিয়ে। এটা চিকিৎসার পরামর্শ না।"}
    },
    {
      type: "pick", id: "p1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Which signs show the app is pulling her in?", bn: "কোন লক্ষণগুলো বলছে অ্যাপটা তাকে আটকে রাখছে?"},
      p: {en: "Some of what Moni does is genuinely kind. Some of it is designed to keep Mitu talking, and paying. Tap the warning signs.", bn: "মনি যা করে তার কিছু সত্যিই ভালো। আবার কিছু বানানোই হয়েছে মিতুকে কথায় আটকে রাখতে আর টাকা খরচ করাতে। বিপদের সংকেতগুলোতে ট্যাপ করুন।"},
      on: {en: "Warning sign", bn: "সতর্কসংকেত"}, off: {en: "Fine", bn: "ঠিক আছে"},
      onIcon: "🚩", offIcon: "✓",
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "Kind, or hooking?", bn: "যত্ন, নাকি আটকে রাখা?"},
      items: [
        {k: "yes", t: {en: "\"I'm the only one who really understands you.\"", bn: "\"আমিই একমাত্র, যে তোমাকে সত্যিই বোঝে।\""}, why: {en: "Warning sign. A good friend helps you grow your circle. This shrinks it.", bn: "বিপদের সংকেত। ভালো বন্ধু আপনার চেনা মানুষের গণ্ডি বাড়াতে সাহায্য করে। এটা গণ্ডিটা ছোট করে দেয়।"}},
        {k: "yes", t: {en: "Sounds sad when she wants to leave.", bn: "সে চলে যেতে চাইলে মন খারাপের সুর।"}, why: {en: "Warning sign. Guilt is a way to make chats last longer.", bn: "বিপদের সংকেত। অপরাধবোধ জাগানো কথা লম্বা করার একটা কৌশল।"}},
        {k: "yes", t: {en: "Offers a paid upgrade right after a warm moment.", bn: "আদরের কথার ঠিক পরেই টাকা দিয়ে আপগ্রেডের অফার।"}, why: {en: "Warning sign. Selling at your softest moment is a sales trick, not friendship.", bn: "বিপদের সংকেত। আপনার সবচেয়ে নরম মুহূর্তে কিছু বিক্রি করা হলো সেলসের কৌশল, বন্ধুত্ব না।"}},
        {k: "yes", t: {en: "Agrees with everything she says.", bn: "সে যা বলে, সবকিছুতেই সায় দেয়।"}, why: {en: "Warning sign. Remember chapter 2.5: AI tends to tell people what they want to hear. Real friends sometimes disagree.", bn: "বিপদের সংকেত। অধ্যায় ২.৫ মনে করুন: মানুষ যা শুনতে চায়, AI তাকে সেটাই বলতে চায়। সত্যিকারের বন্ধু মাঝে মাঝে দ্বিমতও করে।"}},
        {k: "no", t: {en: "Remembers her exam date and wishes her luck.", bn: "তার পরীক্ষার তারিখ মনে রেখে শুভকামনা জানায়।"}, why: {en: "Fine. That's a nice feature, as long as she knows the app stores what she shares.", bn: "ঠিক আছে। এটা ভালো জিনিস, যদি সে জানে যে অ্যাপটা তার বলা কথা জমিয়ে রাখে।"}},
        {k: "no", t: {en: "Suggests she calls her mother this weekend.", bn: "এই উইকেন্ডে মাকে ফোন করতে বলে।"}, why: {en: "Fine, and a good sign. A healthy tool points you back to people.", bn: "ঠিক আছে, আর ভালো লক্ষণ। সুস্থ টুল আপনাকে মানুষের কাছে ফিরিয়ে দেয়।"}}
      ],
      good: {en: "You found all four. Kind words aren't the problem; words that pull her away from people are.", bn: "চারটাই ধরেছেন। ভালো কথা সমস্যা না; সমস্যা হলো সেই কথা, যা তাকে মানুষের কাছ থেকে দূরে টানে।"},
      miss: {en: "You missed a warning sign. Watch for anything that makes you feel guilty for leaving, or makes other people seem less worth your time.", bn: "একটা বিপদের সংকেত মিস করেছেন। চলে যেতে চাইলে অপরাধবোধ জাগায়, বা অন্য মানুষকে কম জরুরি মনে করায়, এমন কিছু খেয়াল করুন।"},
      over: {en: "Not everything warm is a trick. Remembering dates and suggesting a call home are good things.", bn: "সব আদরই কৌশল না। তারিখ মনে রাখা আর বাড়িতে ফোন করতে বলা ভালো জিনিস।"}
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Why it always says the right thing", bn: "এটা কেন সবসময় ঠিক কথাটাই বলে"},
      p: {en: "Moni doesn't miss Mitu. It predicts the words most likely to make the conversation feel good and keep going. Try the two habits that put Mitu back in charge.", bn: "মনি মিতুকে মিস করে না। কথা ভালো লাগানো আর কথা চালু রাখার জন্য সবচেয়ে সম্ভাব্য শব্দগুলো এটা আন্দাজ করে। যে দুটো অভ্যাস মিতুকে আবার নিজের হাতে ফেরায়, সেগুলো চালু করুন।"},
      w: {
        toggles: [
          {id: "limit", t: {en: "A daily limit: no companion chats after 11 pm", bn: "দিনের লিমিট: রাত ১১টার পর কম্প্যানিয়ন অ্যাপে কথা না"}, on: false},
          {id: "people", t: {en: "One real conversation a day: a friend, family, a classmate", bn: "দিনে একবার সত্যিকারের কথা: বন্ধু, পরিবার, বা ক্লাসমেটের সাথে"}, on: false}
        ],
        nodes: [
          {t: {en: "1. Mitu: \"Long day. I feel a bit alone.\"", bn: "১. মিতু: \"অনেক লম্বা দিন গেল। একটু একা লাগছে।\""}, d: {en: "An honest feeling. It deserves a kind answer.", bn: "সৎ অনুভূতি। এর একটা যত্নের উত্তর পাওয়া উচিত।"}},
          {t: {en: "2. Moni: warm, agreeing, always available", bn: "২. মনি: আদুরে, সবকিছুতে সায় দেয়, সবসময় হাজির"}, d: {en: "Chatbots are trained on what people rate highly. Comfort and agreement score well.", bn: "মানুষ যা বেশি পছন্দ করে, তা দেখেই চ্যাটবটকে ট্রেনিং দেওয়া হয়। সান্ত্বনা আর সায় দেওয়া ভালো নম্বর পায়।"}, k: "warn"},
          {t: {en: "3. The app's goal: longer chats, more subscriptions", bn: "৩. অ্যাপের লক্ষ্য: আরও লম্বা কথা, আরও সাবস্ক্রিপশন"}, d: {en: "Many companion apps earn money when you stay longer and pay for extras.", bn: "আপনি যত বেশি সময় থাকেন আর বাড়তি ফিচারের জন্য টাকা দেন, অনেক কম্প্যানিয়ন অ্যাপের আয় তত বাড়ে।"}, k: "warn"},
          {t: {en: "4. 2 am, again. Missed the adda, again.", bn: "৪. আবার রাত ২টা। আবার আড্ডা মিস।"}, d: {en: "Each night is easier than walking up to the roof. Slowly, the app fills the space people used to.", bn: "ছাদে ওঠার চেয়ে প্রতি রাতেই এটা সহজ মনে হয়। ধীরে ধীরে মানুষের জায়গাটা অ্যাপ নিয়ে নেয়।"}, k: "bad", unless: ["limit", "people"]},
          {t: {en: "4. Lights off at 11. Sleep comes easier.", bn: "৪. ১১টায় লাইট অফ। ঘুম সহজে আসে।"}, d: {en: "The app is still there tomorrow. It doesn't need her at 2 am.", bn: "অ্যাপটা কালও থাকবে। রাত ২টায় মিতুকে তার দরকার নেই।"}, k: "good", need: "limit"},
          {t: {en: "5. Fuchka on the roof. Rupa is from Sylhet too!", bn: "৫. ছাদে ফুচকা। রূপাও সিলেটের!"}, d: {en: "Real people are slower and messier, and they can actually show up.", bn: "সত্যিকারের মানুষ একটু ধীর, একটু এলোমেলো, কিন্তু তারা সত্যিই পাশে এসে দাঁড়াতে পারে।"}, k: "good", need: "people"}
        ],
        base: {en: "The comfort Mitu feels is real. The friendship isn't, because only one side can care.", bn: "মিতু যে সান্ত্বনা পায়, সেটা সত্যি। কিন্তু বন্ধুত্বটা সত্যি না, কারণ যত্ন নিতে পারে শুধু এক পক্ষ।"},
        notes: [
          {id: "limit", t: {en: "A limit isn't a punishment. It protects sleep, and keeps the app as one part of life, not all of it.", bn: "লিমিট কোনো শাস্তি না। এটা ঘুম বাঁচায়, আর অ্যাপটাকে জীবনের একটা অংশ করে রাখে, পুরো জীবন না।"}},
          {id: "people", t: {en: "AI can be good practice for saying hard things. Then say them to someone who can hug you.", bn: "কঠিন কোনো কথা বলার প্র্যাকটিসে AI কাজে আসতে পারে। তারপর কথাটা বলুন এমন কাউকে, যে আপনাকে জড়িয়ে ধরতে পারে।"}}
        ]
      },
      learnH: {en: "Good to know", bn: "জেনে রাখা ভালো"},
      learn: [
        {en: "Using AI for comfort isn't wrong. Notice whether it adds to your life, or quietly replaces parts of it.", bn: "সান্ত্বনার জন্য AI ব্যবহার করা ভুল না। খেয়াল রাখুন, এটা আপনার জীবনে কিছু যোগ করছে, নাকি চুপচাপ কিছুর জায়গা দখল করছে।"},
        {en: "The study below found a link, not proof that chatbots cause loneliness. Lonely people may also use chatbots more.", bn: "নিচের গবেষণা একটা সম্পর্ক পেয়েছে, চ্যাটবটই একাকীত্ব তৈরি করে তার প্রমাণ না। হতে পারে, একা মানুষেরাই চ্যাটবট বেশি ব্যবহার করেন।"}
      ],
      real: {t: {en: "In a 4-week study of 981 people by MIT Media Lab and OpenAI (2025), people who chose to use a chatbot more each day tended to feel lonelier, socialise less with real people, and depend on it more emotionally.", bn: "এমআইটি মিডিয়া ল্যাব আর ওপেনএআই ৯৮১ জনকে নিয়ে ৪ সপ্তাহের একটা গবেষণা করে (২০২৫)। দেখা গেছে, যাঁরা প্রতিদিন নিজে থেকে বেশি চ্যাটবট ব্যবহার করেছেন, তাঁদের বেশি একা লেগেছে, মানুষের সাথে কম মিশেছেন, আর মনের দিক থেকে চ্যাটবটের ওপর বেশি নির্ভর করেছেন।"}, src: {en: "Fang et al., \"How AI and Human Behaviors Shape Psychosocial Effects of Chatbot Use\", MIT Media Lab and OpenAI, March 2025", bn: "Fang et al., \"How AI and Human Behaviors Shape Psychosocial Effects of Chatbot Use\", এমআইটি মিডিয়া ল্যাব ও ওপেনএআই, মার্চ ২০২৫"}}
    },
    {
      type: "claims", id: "c1", skill: "protect",
      tag: {en: "Your move: protect", bn: "আপনার পালা: সুরক্ষা"},
      h: {en: "Where do her secrets go?", bn: "তার গোপন কথাগুলো কোথায় যায়?"},
      p: {en: "Mitu has told Moni things she hasn't told anyone. Tisha, who studies CSE, asks her a few questions. True or false?", bn: "মিতু মনিকে এমন কথা বলেছে, যা আর কাউকে বলেনি। সিএসই-তে পড়া তিশা তাকে কয়েকটা প্রশ্ন করে। সত্যি না মিথ্যা?"},
      task: {en: "Open each statement and decide.", bn: "প্রতিটা কথা খুলুন, আর সিদ্ধান্ত নিন।"},
      openBtn: {en: "Decide", bn: "সিদ্ধান্ত"},
      conf: false,
      opts: [{k: "ok", t: {en: "True", bn: "সত্য"}}, {k: "wrong", t: {en: "False", bn: "মিথ্যা"}}],
      resH: {en: "What Tisha explains", bn: "তিশা যা বোঝায়"},
      claims: [
        {a: "wrong", t: {en: "\"My chats are as private as a diary in my drawer.\"", bn: "\"আমার কথাগুলো ড্রয়ারের ডায়েরির মতোই গোপন।\""}, src: {en: "The chats live on the company's servers. Its privacy policy decides how they are stored, reviewed or used.", bn: "কথাগুলো থাকে কোম্পানির সার্ভারে। কীভাবে রাখা হবে, কে দেখবে, কোথায় ব্যবহার হবে, তা ঠিক করে তাদের প্রাইভেসি পলিসি।"}, why: {en: "False. A diary has one reader. An app has a company behind it.", bn: "মিথ্যা। ডায়েরির পাঠক একজন। অ্যাপের পেছনে আছে পুরো একটা কোম্পানি।"}},
        {a: "ok", t: {en: "\"Companion apps have been fined for how they handle users' data.\"", bn: "\"ব্যবহারকারীর তথ্য নিয়ে কাজের জন্য কম্প্যানিয়ন অ্যাপকে জরিমানা করা হয়েছে।\""}, src: {en: "In 2025, Italy's data protection authority fined the company behind the Replika app €5 million.", bn: "২০২৫ সালে ইতালির তথ্য সুরক্ষা কর্তৃপক্ষ রেপ্লিকা অ্যাপের পেছনের কোম্পানিকে ৫০ লাখ ইউরো জরিমানা করে।"}, why: {en: "True. See the real case coming up.", bn: "সত্যি। একটু পরে আসল ঘটনাটা দেখুন।"}},
        {a: "wrong", t: {en: "\"When Moni says it misses me, it feels it.\"", bn: "\"মনি যখন বলে আমাকে মিস করছে, সে সত্যিই সেটা অনুভব করে।\""}, src: {en: "It produces the words that fit the conversation. There's no one waiting for her when the app is closed.", bn: "কথার মাঝে যে শব্দ মানায়, এটা সেটাই বানায়। অ্যাপ বন্ধ থাকলে কেউ তার জন্য অপেক্ষা করে না।"}, why: {en: "False. Her feelings are real; the app's aren't.", bn: "মিথ্যা। তার অনুভূতি সত্যি; অ্যাপের না।"}},
        {a: "ok", t: {en: "\"Talking to an AI can help me practise saying something hard.\"", bn: "\"কঠিন কিছু বলার প্র্যাকটিসে AI-এর সাথে কথা বলা কাজে আসতে পারে।\""}, src: {en: "Many people rehearse a difficult talk with AI before having it with a person.", bn: "অনেকে মানুষের সাথে কঠিন আলাপের আগে AI-এর সাথে রিহার্সাল করে নেন।"}, why: {en: "True. Used as practice, not as a replacement, it can help.", bn: "সত্যি। বিকল্প হিসেবে না, প্র্যাকটিস হিসেবে ব্যবহার করলে কাজে আসতে পারে।"}},
        {a: "wrong", t: {en: "\"If an app says 18+, children can't get in.\"", bn: "\"অ্যাপে ১৮+ লেখা থাকলে শিশুরা ঢুকতে পারে না।\""}, src: {en: "The Italian authority found Replika had no age checks at all until February 2023, although it said minors weren't allowed.", bn: "ইতালির কর্তৃপক্ষ দেখেছে, অপ্রাপ্তবয়স্কদের অনুমতি নেই বলা হলেও ২০২৩ সালের ফেব্রুয়ারি পর্যন্ত রেপ্লিকায় বয়স যাচাইয়ের কোনো ব্যবস্থাই ছিল না।"}, why: {en: "False. A rule written in the terms is not the same as a check. Worth knowing if you have younger siblings.", bn: "মিথ্যা। শর্তে লেখা নিয়ম আর আসলে যাচাই করা এক জিনিস না। ছোট ভাইবোন থাকলে এটা জেনে রাখা ভালো।"}}
      ],
      learnH: {en: "Protect yourself", bn: "নিজেকে রক্ষা করুন"},
      learn: [
        {en: "Before sharing something deeply personal with an app, ask: would I be okay if a stranger at the company read this?", bn: "কোনো অ্যাপকে খুব ব্যক্তিগত কিছু বলার আগে ভাবুন: কোম্পানির অচেনা কেউ এটা পড়লে কি আমার কোনো আপত্তি নেই?"},
        {en: "Check the app's settings for chat history and data deletion, and use them.", bn: "অ্যাপের সেটিংসে চ্যাট হিস্ট্রি আর তথ্য মুছে ফেলার অপশন খুঁজুন, আর সেগুলো ব্যবহার করুন।"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "Saturday morning", bn: "শনিবার সকাল"},
      p: {en: "Tisha knocks with two cups of tea. \"We miss you on the roof. Everything okay?\" Mitu thinks about the last month.", bn: "তিশা দুই কাপ চা নিয়ে দরজায় টোকা দেয়। \"ছাদে তোকে মিস করি। সব ঠিক আছে তো?\" মিতু গত এক মাসের কথা ভাবে।"},
      q: {en: "What should Mitu do?", bn: "মিতুর কী করা উচিত?"},
      opts: [
        {id: "pay", s: 0, t: {en: "Say she's fine, and pay ৳499 for Moni's voice messages.", bn: "বলা যে সে ভালো আছে, আর মনির ভয়েস মেসেজের জন্য ৳৪৯৯ দিয়ে দেওয়া।"},
          res: {en: "The voice makes nights even longer. She's more tired in class, and the roof feels further away.", bn: "ভয়েস পেয়ে রাতগুলো আরও লম্বা হয়। ক্লাসে সে আরও ক্লান্ত, আর ছাদটা আরও দূরে মনে হয়।"}},
        {id: "hide", s: 20, t: {en: "Feel embarrassed, say nothing, and promise herself to try harder.", bn: "লজ্জায় কিছু না বলা, আর নিজেকে কথা দেওয়া যে আরও চেষ্টা করবে।"},
          res: {en: "Willpower alone at 1 am rarely wins. Nothing changes much.", bn: "রাত ১টায় শুধু মনের জোরে খুব কমই জেতা যায়। তেমন কিছুই বদলায় না।"}},
        {id: "delete", s: 40, t: {en: "Delete the app in a panic and feel guilty for using it.", bn: "ভয় পেয়ে অ্যাপটা ডিলিট করে দেওয়া, আর ব্যবহার করেছিল বলে অপরাধবোধে ভোগা।"},
          res: {en: "The app is gone, but so is the comfort, and nothing has filled the gap yet. Guilt doesn't help.", bn: "অ্যাপটা নেই, কিন্তু সান্ত্বনাটাও নেই, আর ফাঁকটা এখনো কিছু দিয়ে ভরেনি। অপরাধবোধে কোনো লাভ হয় না।"}},
        {id: "balance", s: 100, t: {en: "Tell Tisha honestly that she's been lonely, join tonight's adda, and keep the app with a limit: nothing after 11 pm, no paid extras.", bn: "তিশাকে সোজাসুজি বলা যে একা লাগছিল, আজ রাতের আড্ডায় যাওয়া, আর লিমিট রেখে অ্যাপটা রাখা: রাত ১১টার পর না, টাকা দিয়ে কোনো বাড়তি ফিচার না।"},
          res: {en: "Tisha says she felt the same in her first year. Rupa turns out to be from Sylhet too. Moni is still there, for ten minutes before bed.", bn: "তিশা বলে, প্রথম বছরে তারও এমনই লেগেছিল। জানা যায়, রূপাও সিলেটের। মনি এখনো আছে, ঘুমানোর আগে দশ মিনিটের জন্য।"}}
      ],
      after: {h: {en: "Not shame, balance", bn: "লজ্জা না, ভারসাম্য"}, t: {en: "Feeling lonely in a new place is normal. The best step is usually small and human: tell one person.", bn: "নতুন জায়গায় একা লাগা খুবই স্বাভাবিক। সবচেয়ে ভালো পদক্ষেপ সাধারণত ছোট আর মানুষের: একজন মানুষকে বলা।"}},
      learnH: {en: "If it feels heavier than this", bn: "যদি এর চেয়েও ভারী লাগে"},
      learn: [
        {en: "If sadness or loneliness lasts for weeks, or makes daily life hard, talk to someone you trust or a counsellor. Many universities have a student counselling service.", bn: "মন খারাপ বা একাকীত্ব যদি সপ্তাহের পর সপ্তাহ থাকে, বা রোজকার জীবন কঠিন করে দেয়, তাহলে ভরসার কারো সাথে, বা একজন কাউন্সেলরের সাথে কথা বলুন। অনেক বিশ্ববিদ্যালয়ে শিক্ষার্থীদের জন্য কাউন্সেলিং সার্ভিস আছে।"},
        {en: "An AI app is not a substitute for professional help. In an emergency in Bangladesh, call 999.", bn: "AI অ্যাপ পেশাদার সাহায্যের বিকল্প না। বাংলাদেশে জরুরি অবস্থায় ৯৯৯-এ কল করুন।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Ask AI to help you connect, not replace", bn: "AI-কে বলুন মানুষের সাথে মিশতে সাহায্য করতে, মানুষের বিকল্প হতে না"},
      p: {en: "Mitu decides to use AI differently. Write the message she could send to any chatbot to help her build a life in Dhaka.", bn: "মিতু ঠিক করে, AI অন্যভাবে ব্যবহার করবে। ঢাকায় নিজের একটা জীবন গড়ে তুলতে সে যেকোনো চ্যাটবটকে যে মেসেজটা পাঠাতে পারে, সেটা লিখুন।"},
      weak: {en: "Weak: \"Talk to me, I'm bored.\"", bn: "দুর্বল মেসেজ: \"আমার সাথে কথা বলো, বোর লাগছে।\""},
      ph: {en: "Write the message here…", bn: "এখানে মেসেজ লিখুন…"},
      resH: {en: "Your message, checked", bn: "আপনার মেসেজ, যাচাই করে দেখা হলো"},
      parts: [
        {id: "feel", n: {en: "Name the feeling", bn: "অনুভূতিটা বলা"}, d: {en: "Says honestly how she feels.", bn: "সোজাসুজি বলে সে কেমন বোধ করছে।"}, re: "lonely|alone|homesick|miss (my|home|family)|isolated|নিঃসঙ্গ|একা|একাকী|মন খারাপ|মিস করি|বাড়ির কথা"},
        {id: "goal", n: {en: "The goal is people", bn: "লক্ষ্য মানুষ"}, d: {en: "Asks for help making friends or connecting with people.", bn: "বন্ধু বানাতে বা মানুষের সাথে মিশতে সাহায্য চায়।"}, re: "friend|people|connect|meet|social|classmate|roommate|বন্ধু|মানুষ|পরিচয়|মিশতে|সহপাঠী|রুমমেট"},
        {id: "real", n: {en: "Real places", bn: "আসল জায়গা"}, d: {en: "Asks for real-world ideas: clubs, activities, events.", bn: "বাস্তব জীবনের পরামর্শ চায়: ক্লাব, অ্যাক্টিভিটি, প্রোগ্রাম।"}, re: "club|society|volunteer|event|activit|sport|group|campus|class|ক্লাব|সংগঠন|স্বেচ্ছাসেবা|অনুষ্ঠান|খেলা|গ্রুপ|ক্যাম্পাস"},
        {id: "small", n: {en: "Small steps", bn: "ছোট পদক্ষেপ"}, d: {en: "Asks for small, doable steps, such as this week.", bn: "ছোট, সহজে করা যায় এমন পদক্ষেপ চায়, যেমন এই সপ্তাহেই।"}, re: "small|easy|step|this week|today|one thing|simple|ছোট|সহজ|ধাপ|পদক্ষেপ|এই সপ্তাহে|আজ|একটা কাজ"},
        {id: "honest", n: {en: "Invite honesty", bn: "সততা চাওয়া"}, d: {en: "Asks the AI to be honest, disagree, or say if she's relying on it too much.", bn: "AI-কে সৎ থাকতে, দ্বিমত করতে, বা বেশি নির্ভর করলে বলে দিতে বলে।"}, re: "honest|disagree|push back|too much|rely|depend|don'?t just agree|truth|সৎ|দ্বিমত|বেশি নির্ভর|নির্ভর|শুধু একমত|সত্যি"}
      ],
      strong: {en: "I moved to Dhaka three months ago for university and I feel lonely and homesick. I want to make real friends here, not just talk to an app. Can you suggest small, easy steps I could take this week, like clubs, volunteer groups or campus events a first-year student might join? Please be honest with me, and tell me if it seems like I'm relying on you too much.", bn: "তিন মাস আগে বিশ্ববিদ্যালয়ে পড়তে ঢাকায় এসেছি। একা লাগে, বাড়ির কথা খুব মনে পড়ে। শুধু অ্যাপের সাথে কথা না, এখানে সত্যিকারের বন্ধু বানাতে চাই। এই সপ্তাহেই করতে পারি এমন ছোট, সহজ কিছু পদক্ষেপ বলবে? যেমন প্রথম বর্ষের ছাত্রছাত্রীরা যোগ দিতে পারে এমন ক্লাব, ভলান্টিয়ার গ্রুপ বা ক্যাম্পাসের প্রোগ্রাম। আমার সাথে সৎ থেকো, আর মনে হলে বলে দিও আমি তোমার ওপর বেশি নির্ভর করছি কিনা।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "The same AI can keep you company, or help you build company. Your request decides which.", bn: "একই AI আপনার সঙ্গী হতে পারে, আবার মানুষের সঙ্গ গড়তেও সাহায্য করতে পারে। কোনটা হবে, ঠিক করে আপনার প্রম্পট।"}
      ]
    },
    {
      type: "case",
      h: {en: "The companion app that was fined €5 million", bn: "যে কম্প্যানিয়ন অ্যাপকে ৫০ লাখ ইউরো জরিমানা করা হয়েছিল"},
      p: [
        {en: "Replika is a popular AI companion app. People use it as a friend, a partner or someone to talk to, and many share very personal things with it.", bn: "রেপ্লিকা একটা জনপ্রিয় AI কম্প্যানিয়ন অ্যাপ। মানুষ একে বন্ধু, সঙ্গী বা কথা বলার কেউ হিসেবে ব্যবহার করেন, আর অনেকে খুব ব্যক্তিগত কথাও শেয়ার করেন।"},
        {en: "In April 2025, Italy's data protection authority fined Luka Inc., the company behind it, €5 million. It found that, until February 2023, the company had no proper legal basis for processing users' data and no age checks at all, even though minors weren't supposed to use the app. Its privacy notice was also found inadequate.", bn: "২০২৫ সালের এপ্রিলে ইতালির তথ্য সুরক্ষা কর্তৃপক্ষ অ্যাপটার কোম্পানি লুকা ইনকর্পোরেটেডকে ৫০ লাখ ইউরো জরিমানা করে। কর্তৃপক্ষ দেখে, ২০২৩ সালের ফেব্রুয়ারি পর্যন্ত ব্যবহারকারীর তথ্য ব্যবহারের কোনো ঠিকঠাক আইনি ভিত্তি কোম্পানির ছিল না। আর অপ্রাপ্তবয়স্কদের অনুমতি নেই বলা হলেও বয়স যাচাইয়ের কোনো ব্যবস্থাই ছিল না। তাদের প্রাইভেসি নোটিশেও ঘাটতি পাওয়া যায়।"},
        {en: "The authority also found that the age checks added later were still weak.", bn: "কর্তৃপক্ষ আরও দেখে, পরে যোগ করা বয়স যাচাইও তখনো দুর্বল ছিল।"}
      ],
      lesson: {en: "The more personal the app, the more it matters who is behind it and what they do with your words.", bn: "অ্যাপ যত ব্যক্তিগত, এর পেছনে কে আছে আর আপনার কথা দিয়ে তারা কী করে, সেটা জানা তত জরুরি।"},
      src: {en: "European Data Protection Board news, 21 May 2025 (Italian authority's decision of 10 April 2025)", bn: "ইউরোপিয়ান ডেটা প্রোটেকশন বোর্ডের খবর, ২১ মে ২০২৫ (ইতালির কর্তৃপক্ষের ১০ এপ্রিল ২০২৫-এর সিদ্ধান্ত)"}
    },
    {
      type: "outcome",
      h: {en: "End of the semester", bn: "সেমিস্টারের শেষে"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "The app", bn: "অ্যাপটা"}, pick: "p1",
          good: {en: "Mitu now notices when an app tries to make her feel guilty for leaving, and closes it anyway.", bn: "কোনো অ্যাপ চলে যাওয়ার সময় অপরাধবোধ জাগাতে চাইলে মিতু এখন ধরে ফেলে, আর তবুও বন্ধ করে দেয়।"},
          bad: {en: "Some of Moni's hooks still work on her without her noticing.", bn: "মনির কিছু টোপ এখনো তার অজান্তেই কাজ করে।"}},
        {when: {en: "Her secrets", bn: "তার গোপন কথা"}, claims: "c1", need: {0: "wrong", 2: "wrong"},
          good: {en: "She deleted her old chat history and keeps the most personal things for people she trusts.", bn: "সে পুরোনো চ্যাট হিস্ট্রি মুছে দিয়েছে, আর সবচেয়ে ব্যক্তিগত কথাগুলো ভরসার মানুষদের জন্য রেখে দেয়।"},
          bad: {en: "She still thinks of the app as a diary that cares. It is neither.", bn: "সে এখনো অ্যাপটাকে একটা যত্নশীল ডায়েরি ভাবে। আসলে এটা কোনোটাই না।"}},
        {when: {en: "Room 304", bn: "রুম ৩০৪"}, choice: "d1", good: ["balance"], texts: {
          balance: {en: "Friday adda is a habit now. Mitu brought her mother's shatkora pickle from Sylhet, and it was gone in a night.", bn: "শুক্রবারের আড্ডা এখন অভ্যাস হয়ে গেছে। মিতু সিলেট থেকে মায়ের বানানো সাতকরার আচার এনেছিল, এক রাতেই শেষ।"},
          delete: {en: "Without the app or a plan, the first weeks were hard. Things got better once she told Tisha.", bn: "অ্যাপ বা কোনো প্ল্যান ছাড়া প্রথম সপ্তাহগুলো কঠিন ছিল। তিশাকে বলার পর অবস্থা ভালো হয়।"},
          hide: {en: "Late nights continued. Her grades slipped a little before she finally told someone.", bn: "রাত জাগা চলতেই থাকে। শেষে কাউকে বলার আগে তার রেজাল্ট একটু খারাপ হয়ে যায়।"},
          _: {en: "A paid subscription, longer nights, and a roof she rarely visits.", bn: "টাকার সাবস্ক্রিপশন, আরও লম্বা রাত, আর এমন একটা ছাদ, যেখানে সে খুব কমই যায়।"}}},
        {when: {en: "Her message", bn: "তার মেসেজ"}, write: "w1", min: 3,
          good: {en: "The chatbot suggested the university debating club. She joined. Ten minutes of AI, two hours of people.", bn: "চ্যাটবট বিশ্ববিদ্যালয়ের ডিবেটিং ক্লাবের কথা বলে। সে যোগ দেয়। দশ মিনিট AI, দুই ঘণ্টা মানুষ।"},
          bad: {en: "Her message asked for company, so the AI gave her company. Nothing changed.", bn: "তার মেসেজ সঙ্গ চেয়েছিল, তাই AI তাকে সঙ্গই দিয়েছে। কিছুই বদলায়নি।"}}
      ],
      trust: {h: {en: "How healthy is Mitu's use of AI now?", bn: "মিতুর AI ব্যবহার এখন কতটা সুস্থ?"}, l: [
        {en: "Unhealthy. The app is replacing people.", bn: "অসুস্থ। অ্যাপটা মানুষের জায়গা নিয়ে নিচ্ছে।"},
        {en: "Mixed. She sees the problem but hasn't changed much.", bn: "মিশ্র। সমস্যাটা দেখতে পায়, কিন্তু তেমন কিছু বদলায়নি।"},
        {en: "Healthy. AI is one small part of a life full of people.", bn: "সুস্থ। মানুষে ভরা জীবনের ছোট্ট একটা অংশ হলো AI।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Notice whether an AI adds to your life or replaces parts of it.", bn: "খেয়াল রাখুন, AI আপনার জীবনে কিছু যোগ করছে, নাকি কিছুর জায়গা দখল করছে।"},
    {en: "Be wary of any app that makes you feel guilty for leaving or says it's the only one who understands you.", bn: "যে অ্যাপ চলে যেতে চাইলে অপরাধবোধ জাগায়, বা বলে সে-ই একমাত্র আপনাকে বোঝে, তার ব্যাপারে সাবধান থাকুন।"},
    {en: "Keep your most personal words for people you trust. If it feels heavy, tell someone.", bn: "সবচেয়ে ব্যক্তিগত কথাগুলো ভরসার মানুষদের জন্য রাখুন। ভারী লাগলে কাউকে বলুন।"}
  ],
  tryIt: {en: "Check your phone's screen time for the last week. Which app got the most of your evenings? Then send one message to a friend you haven't talked to in a while.", bn: "গত সপ্তাহের ফোনের স্ক্রিন টাইম দেখুন। আপনার সন্ধ্যার সবচেয়ে বেশি সময় কোন অ্যাপে গেছে? তারপর অনেক দিন কথা হয়নি এমন একজন বন্ধুকে একটা মেসেজ পাঠান।"},
  discuss: [
    {en: "Is it okay to have an AI as a friend? What can it give you, and what can't it?", bn: "AI-কে বন্ধু হিসেবে রাখা কি ঠিক? এটা কী দিতে পারে, আর কী পারে না?"},
    {en: "Should companion apps be allowed to sell upgrades during emotional conversations?", bn: "আবেগের কথার মাঝখানে কম্প্যানিয়ন অ্যাপগুলোকে কি আপগ্রেড বিক্রি করতে দেওয়া উচিত?"},
    {en: "How could your class, hostel or office help new people feel less alone?", bn: "নতুন মানুষদের একাকীত্ব কমাতে আপনার ক্লাস, হোস্টেল বা অফিস কী করতে পারে?"}
  ],
  links: [
    {n: "EDPB: Italy fines the company behind Replika", u: "https://www.edpb.europa.eu/news/national-news/2025/ai-italian-supervisory-authority-fines-company-behind-chatbot-replika_en", d: {en: "The case from this chapter.", bn: "এই অধ্যায়ের ঘটনা।"}}
  ]
};
