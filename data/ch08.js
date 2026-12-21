/* Chapter 8: The forwarded news.
   Theme: AI-written fake notices and news sites, checking official sources, and how feeds reward shock.
   People, the notice and the website are made up. The NewsGuard figures are real. */
TBYT.chapters[8] = {
  title: {en: "The forwarded news", bn: "ফরোয়ার্ড করা খবর"},
  mins: 10,
  screens: [
    {
      type: "scene",
      tag: {en: "Monday, 11:52 pm · 3 days before the exam", bn: "সোমবার, রাত ১১:৫২ · পরীক্ষার ৩ দিন আগে"},
      h: {en: "\"Exam postponed!! 🎉\"", bn: "\"পরীক্ষা পিছিয়েছে!! 🎉\""},
      p: [
        {en: "Imran is an HSC candidate. His first exam is on Thursday. He is revising physics when his cousin Tanvir posts in the class group.", bn: "ইমরান এবার এইচএসসি দিচ্ছে। বৃহস্পতিবার তার প্রথম পরীক্ষা। সে ফিজিক্স রিভিশন দিচ্ছিল, এমন সময় চাচাতো ভাই তানভীর ক্লাসের গ্রুপে একটা পোস্ট দেয়।"}
      ],
      mock: {type: "phone", app: "wa", name: {en: "HSC Batch '27 (Science)", bn: "এইচএসসি ব্যাচ '২৭ (বিজ্ঞান)"}, sub: {en: "212 members", bn: "২১২ জন সদস্য"}, msgs: [
        {t: {en: "Tanvir: [Image] A notice on Education Board letterhead, with a seal, a memo number and a signature: \"All HSC exams scheduled from Thursday are postponed by two weeks. A revised routine will follow.\"", bn: "তানভীর: [ছবি] শিক্ষা বোর্ডের প্যাডে একটা নোটিশ, সিল, স্মারক নম্বর আর স্বাক্ষরসহ: \"বৃহস্পতিবার থেকে শুরু হওয়া সব এইচএসসি পরীক্ষা দুই সপ্তাহ পিছানো হলো। সংশোধিত রুটিন পরে জানানো হবে।\""}, time: "23:47"},
        {t: {en: "Tanvir: LEAKED from the board office, official announcement tomorrow. Also on the news: bdnews-24live.com/hsc-postponed", bn: "তানভীর: বোর্ড অফিস থেকে ফাঁস, অফিশিয়াল ঘোষণা আগামীকাল। খবরেও এসেছে: bdnews-24live.com/hsc-postponed"}, time: "23:48"},
        {t: {en: "Riya: OMG finally 😭😭 sleeping tonight", bn: "রিয়া: আল্লাহ অবশেষে 😭😭 আজ রাতে ঘুমাব"}, time: "23:50"},
        {t: {en: "Sabbir: Forwarded to the commerce group too 🔥", bn: "সাব্বির: কমার্স গ্রুপেও ফরোয়ার্ড করলাম 🔥"}, time: "23:51"}
      ]},
      p2: {en: "Imran opens the link. It looks like a real news site, with a clean design, a reporter's name and a long article. Part of him really wants it to be true.", bn: "ইমরান লিংকটা খোলে। দেখতে একদম আসল নিউজ সাইটের মতো: পরিচ্ছন্ন ডিজাইন, রিপোর্টারের নাম, লম্বা একটা লেখা। মনের একটা কোণ সত্যিই চাইছে খবরটা সত্যি হোক।"},
      note: {en: "People, the notice and the website in this story are made up. Fake notices and AI-written news sites are real.", bn: "গল্পের মানুষ, নোটিশ আর ওয়েবসাইট কাল্পনিক। তবে নকল নোটিশ আর AI দিয়ে লেখা নিউজ সাইট বাস্তবে সত্যিই আছে।"}
    },
    {
      type: "pick", id: "p1", skill: "check",
      tag: {en: "Your move: look closely", bn: "আপনার পালা: ভালো করে দেখুন"},
      h: {en: "Looks official, or proves it?", bn: "শুধু অফিশিয়াল দেখায়, নাকি সত্যিই প্রমাণ করে?"},
      p: {en: "Sort the clues. Tap the ones that only make it LOOK official. Leave the ones that would actually prove it.", bn: "সূত্রগুলো আলাদা করুন। যেগুলো শুধু অফিশিয়াল দেখায়, সেগুলোতে ট্যাপ করুন। যেগুলো সত্যিই প্রমাণ করত, সেগুলো বাদ রাখুন।"},
      on: {en: "Just looks official", bn: "শুধু অফিশিয়াল দেখায়"}, off: {en: "Would prove it", bn: "প্রমাণ করত"},
      onIcon: "🎭", offIcon: "✓",
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "Looks vs proof", bn: "দেখতে কেমন বনাম আসলে কী প্রমাণ করে"},
      items: [
        {k: "yes", t: {en: "The board's logo, seal and letterhead", bn: "বোর্ডের লোগো, সিল আর প্যাড"}, why: {en: "Just looks official. Logos can be copied from any old notice in a minute.", bn: "শুধু অফিশিয়াল দেখায়। যেকোনো পুরোনো নোটিশ থেকে এক মিনিটেই লোগো কপি করা যায়।"}},
        {k: "yes", t: {en: "Formal language: \"It is hereby notified for the information of all concerned…\"", bn: "দাপ্তরিক ভাষা: \"এতদ্বারা সংশ্লিষ্ট সকলের অবগতির জন্য জানানো যাচ্ছে যে…\""}, why: {en: "Just looks official. Chatbots write perfect official language in seconds.", bn: "শুধু অফিশিয়াল দেখায়। চ্যাটবট কয়েক সেকেন্ডেই নিখুঁত দাপ্তরিক ভাষা লিখে দেয়।"}},
        {k: "yes", t: {en: "A memo number, a date and a signature", bn: "স্মারক নম্বর, তারিখ আর স্বাক্ষর"}, why: {en: "Just looks official. Numbers and signatures are easy to invent or copy.", bn: "শুধু অফিশিয়াল দেখায়। নম্বর আর স্বাক্ষর বানানো বা কপি করা সহজ।"}},
        {k: "yes", t: {en: "\"Leaked, official announcement tomorrow\"", bn: "\"ফাঁস হয়েছে, অফিশিয়াল ঘোষণা আগামীকাল\""}, why: {en: "Worse than looks: it's a ready-made excuse for why you can't find it anywhere official.", bn: "শুধু দেখানোর চেয়েও খারাপ: কেন অফিশিয়াল কোথাও খবরটা নেই, তার অজুহাত আগে থেকেই বানিয়ে রাখা।"}},
        {k: "yes", t: {en: "A news site with a name close to a well-known one, and a reporter's name", bn: "নামকরা কোনো সাইটের নামের কাছাকাছি নামের একটা নিউজ সাইট, সাথে রিপোর্টারের নাম"}, why: {en: "Just looks official. Look-alike names are a classic trick, and AI can fill a whole site with articles.", bn: "শুধু অফিশিয়াল দেখায়। কাছাকাছি নাম রাখা পুরোনো কৌশল, আর AI একটা পুরো সাইট লেখায় ভরে দিতে পারে।"}},
        {k: "no", t: {en: "The same notice is on the education board's own website", bn: "একই নোটিশ শিক্ষা বোর্ডের নিজস্ব ওয়েবসাইটে আছে"}, why: {en: "Would prove it. The board's own site is the source. Type its address yourself; don't follow a forwarded link.", bn: "এটা প্রমাণ করত। বোর্ডের নিজের সাইটই আসল সোর্স। ঠিকানাটা নিজে টাইপ করুন; ফরোয়ার্ড করা লিংকে ঢুকবেন না।"}},
        {k: "no", t: {en: "Several major newspapers report it, quoting a named board official", bn: "কয়েকটা বড় পত্রিকা খবরটা ছেপেছে, বোর্ডের কোনো কর্মকর্তার নাম আর বক্তব্যসহ"}, why: {en: "Would prove it, mostly. Several independent, known outlets with a named source are strong evidence.", bn: "এটা মোটামুটি প্রমাণ করত। নাম জানা সোর্সসহ কয়েকটা আলাদা, পরিচিত সংবাদমাধ্যম মানে শক্ত প্রমাণ।"}}
      ],
      good: {en: "Exactly. Looking official costs nothing now. Proof lives at the source.", bn: "একদম ঠিক। অফিশিয়াল দেখানো এখন খুব সস্তা। প্রমাণ থাকে সোর্সে।"},
      miss: {en: "Some clues only dress the notice up. Logos, formal words, numbers and \"leaked\" can all be faked or written by AI.", bn: "কিছু সূত্র শুধু নোটিশটাকে সাজিয়েছে। লোগো, দাপ্তরিক শব্দ, নম্বর আর \"ফাঁস\", সবই নকল করা বা AI দিয়ে লেখা যায়।"},
      over: {en: "The board's own website and several named reports would be real proof. Don't dismiss real sources too.", bn: "বোর্ডের নিজের ওয়েবসাইট আর নাম জানা সোর্সসহ কয়েকটা রিপোর্ট সত্যিকারের প্রমাণ হতো। আসল সোর্সকেও উড়িয়ে দেবেন না।"}
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Why the fake reached you before the truth", bn: "সত্যের আগে নকলটা কেন আপনার কাছে পৌঁছাল"},
      p: {en: "Feeds and groups don't know what is true. Feeds learn from what makes people stop, react and share. Try the two habits and watch the loop change.", bn: "ফিড বা গ্রুপ জানে না কোনটা সত্যি। ফিড শেখে কোন পোস্টে মানুষ থামে, রিঅ্যাক্ট দেয় আর শেয়ার করে। দুটো অভ্যাস চালু করে দেখুন চক্রটা কীভাবে বদলায়।"},
      w: {
        toggles: [
          {id: "pause", t: {en: "Pause before reacting", bn: "রিঅ্যাক্ট দেওয়ার আগে থামুন"}, on: false},
          {id: "follow", t: {en: "Follow official sources", bn: "অফিশিয়াল সোর্স ফলো করুন"}, on: false}
        ],
        nodes: [
          {t: {en: "1. A shocking post appears", bn: "১. চমকে দেওয়া একটা পোস্ট আসে"}, d: {en: "\"Exams postponed!\" Good news you badly want.", bn: "\"পরীক্ষা পিছিয়েছে!\" ঠিক সেই খুশির খবর, যেটা আপনি মনেপ্রাণে চান।"}},
          {t: {en: "2. You stop, react 😮 and share", bn: "২. আপনি থামেন, 😮 দেন আর শেয়ার করেন"}, d: {en: "It takes two seconds. Checking would take two minutes.", bn: "লাগে দুই সেকেন্ড। যাচাই করতে লাগত দুই মিনিট।"}, k: "bad", unless: "pause"},
          {t: {en: "3. The feed learns", bn: "৩. ফিড শেখে"}, d: {en: "\"Posts like this keep people here.\" It shows them to more people.", bn: "\"এমন পোস্টে মানুষ আটকে থাকে।\" তাই পোস্টটা আরও বেশি মানুষকে দেখায়।"}, k: "warn", unless: "pause"},
          {t: {en: "4. More of the same, for everyone", bn: "৪. সবার সামনে একই রকম আরও পোস্ট"}, d: {en: "Your friends see it too, and the loop spins faster.", bn: "আপনার বন্ধুরাও দেখে, আর চক্রটা আরও জোরে ঘোরে।"}, k: "bad", unless: "pause"},
          {t: {en: "2. You pause and check the source", bn: "২. আপনি থেমে সোর্স যাচাই করেন"}, d: {en: "No share, no reaction. The post gets nothing from you.", bn: "শেয়ার নেই, রিঅ্যাক্ট নেই। পোস্টটা আপনার কাছ থেকে কিছুই পায় না।"}, k: "good", need: "pause"},
          {t: {en: "3. Official news reaches you first", bn: "৩. অফিশিয়াল খবর আগে পৌঁছায়"}, d: {en: "You see the board's own notice in your feed: \"Exams as scheduled. Ignore rumours.\"", bn: "ফিডে বোর্ডের নিজের নোটিশ দেখেন: \"পরীক্ষা নির্ধারিত সময়েই হবে। গুজবে কান দেবেন না।\""}, k: "good", need: "follow"}
        ],
        base: {en: "Nothing in this loop checks whether the post is true. Only you can add that step.", bn: "এই চক্রের কোথাও যাচাই হয় না যে পোস্টটা সত্যি কিনা। ওই ধাপটা শুধু আপনিই যোগ করতে পারেন।"},
        notes: [
          {id: "pause", t: {en: "Every share you don't make slows the loop for everyone in your groups.", bn: "আপনি যে শেয়ারটা করেন না, সেটা আপনার গ্রুপের সবার জন্য চক্রটাকে ধীর করে দেয়।"}},
          {id: "follow", t: {en: "Following the real source means the truth has a way to reach you, not just the rumour.", bn: "আসল সোর্স ফলো করলে শুধু গুজব না, সত্যটাও আপনার কাছে পৌঁছানোর পথ পায়।"}}
        ]
      },
      learnH: {en: "Where AI comes in", bn: "AI কোথায় আসে"},
      learn: [
        {en: "AI makes fakes cheap: a notice, a news article, even a whole website, in minutes.", bn: "AI নকল বানানো সস্তা করে দিয়েছে: একটা নোটিশ, একটা খবর, এমনকি পুরো একটা ওয়েবসাইট, কয়েক মিনিটে।"},
        {en: "Fakes that match what we hope for, or fear, spread fastest. Wanting it to be true is a signal to slow down.", bn: "আমরা যা আশা করি বা যাকে ভয় পাই, তার সাথে মিলে যাওয়া নকলই সবচেয়ে দ্রুত ছড়ায়। মন চাইছে খবরটা সত্যি হোক? তাহলেই থামুন।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Check the article against the source", bn: "লেখাটা সোর্সের সাথে মিলিয়ে দেখুন"},
      p: {en: "Imran types the education board's web address himself and opens its notice page. Now check each line of the bdnews-24live article. First, bet: how much of it is true?", bn: "ইমরান নিজে শিক্ষা বোর্ডের ওয়েব ঠিকানা টাইপ করে নোটিশের পাতা খোলে। এবার bdnews-24live-এর লেখার প্রতিটা লাইন যাচাই করুন। আগে আন্দাজ করুন: এর কতটা সত্যি?"},
      mock: {type: "two", a: {type: "email", from: {en: "bdnews-24live.com", bn: "bdnews-24live.com"}, body: [
        {en: "\"HSC exams postponed by two weeks, says board chairman\"", bn: "\"এইচএসসি পরীক্ষা দুই সপ্তাহ পিছাল, বললেন বোর্ড চেয়ারম্যান\""},
        {en: "By staff reporter · 4 min read · 18K shares", bn: "নিজস্ব প্রতিবেদক · পড়তে ৪ মিনিট · ১৮ হাজার শেয়ার"}
      ]}, b: {type: "email", from: {en: "Education board website · Notices", bn: "শিক্ষা বোর্ড ওয়েবসাইট · নোটিশ"}, body: [
        {en: "Today: \"HSC exams will be held as per the published routine. Do not trust rumours spread on social media.\"", bn: "আজ: \"প্রকাশিত রুটিন অনুযায়ীই এইচএসসি পরীক্ষা অনুষ্ঠিত হবে। সামাজিক যোগাযোগমাধ্যমে ছড়ানো গুজবে বিশ্বাস করবেন না।\""},
        {en: "Last week: \"Admit cards are available from colleges.\"", bn: "গত সপ্তাহে: \"প্রবেশপত্র কলেজ থেকে সংগ্রহ করা যাবে।\""}
      ]}},
      task: {en: "Open each line of the article and judge it against the board's page.", bn: "লেখার প্রতিটা লাইন খুলে বোর্ডের পাতার সাথে মিলিয়ে বিচার করুন।"},
      openBtn: {en: "Check against the board", bn: "বোর্ডের সাথে মিলিয়ে দেখুন"},
      resH: {en: "How the article held up", bn: "লেখাটা কতটা টিকল"},
      claims: [
        {a: "ok", t: {en: "\"The HSC exams were scheduled to begin this Thursday.\"", bn: "\"এই বৃহস্পতিবার এইচএসসি পরীক্ষা শুরু হওয়ার কথা ছিল।\""}, src: {en: "The published routine on the board's site: first exam on Thursday.", bn: "বোর্ডের সাইটে প্রকাশিত রুটিন: প্রথম পরীক্ষা বৃহস্পতিবার।"}, why: {en: "True. Fakes mix in real details so the false part feels real too.", bn: "সত্যি। নকল লেখায় আসল তথ্য মিশিয়ে দেওয়া হয়, যাতে মিথ্যা অংশটাও সত্যি মনে হয়।"}},
        {a: "wrong", t: {en: "\"The board chairman said all exams will move by two weeks.\"", bn: "\"বোর্ড চেয়ারম্যান বলেছেন সব পরীক্ষা দুই সপ্তাহ পিছাবে।\""}, src: {en: "Today's board notice: exams will be held as per the published routine.", bn: "বোর্ডের আজকের নোটিশ: প্রকাশিত রুটিন অনুযায়ীই পরীক্ষা হবে।"}, why: {en: "Contradicted by the source. The heart of the story is false.", bn: "সোর্সের সাথে মেলে না। পুরো খবরের মূল কথাটাই মিথ্যা।"}},
        {a: "ok", t: {en: "\"Admit cards issued last week are being collected from colleges.\"", bn: "\"গত সপ্তাহে দেওয়া প্রবেশপত্র কলেজ থেকে সংগ্রহ করা হচ্ছে।\""}, src: {en: "Last week's board notice says the same.", bn: "বোর্ডের গত সপ্তাহের নোটিশেও একই কথা।"}, why: {en: "True, and copied from a real notice. Another real detail used as cover.", bn: "সত্যি, আসল নোটিশ থেকে নেওয়া। আরেকটা আসল তথ্যকে ঢাল হিসেবে ব্যবহার করা হয়েছে।"}},
        {a: "none", t: {en: "\"Officials said 40% of exam centres are not ready.\"", bn: "\"কর্মকর্তারা বলেছেন ৪০% পরীক্ষাকেন্দ্র প্রস্তুত নয়।\""}, src: {en: "No such figure on the board's site, or in any major newspaper. No official is named.", bn: "বোর্ডের সাইটে বা কোনো বড় পত্রিকায় এমন কোনো সংখ্যা নেই। কোনো কর্মকর্তার নামও নেই।"}, why: {en: "Not in any source. A precise number with no name behind it is a classic made-up detail.", bn: "কোনো সোর্সে নেই। পেছনে কারো নাম ছাড়া একদম নির্দিষ্ট একটা সংখ্যা, এটা বানানো তথ্যের পুরোনো লক্ষণ।"}},
        {a: "none", t: {en: "\"A revised routine will be published on the board's website tomorrow.\"", bn: "\"সংশোধিত রুটিন আগামীকাল বোর্ডের ওয়েবসাইটে প্রকাশ করা হবে।\""}, src: {en: "Nothing on the board's site about a revised routine.", bn: "সংশোধিত রুটিন নিয়ে বোর্ডের সাইটে কিছুই নেই।"}, why: {en: "Not in any source. A promise about tomorrow keeps you waiting instead of checking today.", bn: "কোনো সোর্সে নেই। \"আগামীকাল\"-এর কথা দিয়ে আপনাকে আজ যাচাই না করে বসিয়ে রাখা হয়।"}}
      ],
      over: {en: "You trusted it more than it deserved. Two true details made the whole article feel true.", bn: "লেখাটা যতটা ভরসার যোগ্য, আপনি তার চেয়ে বেশি ভরসা করেছিলেন। দুটো সত্যি তথ্য পুরো লেখাটাকেই সত্যি মনে করিয়েছে।"},
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "Mostly true is not true. A story can get three things right and the one thing that matters wrong.", bn: "বেশিরভাগ সত্যি মানেই সত্যি না। একটা খবর তিনটা জিনিস ঠিক বলে, আর আসল জিনিসটাই ভুল বলতে পারে।"},
        {en: "Go to the source yourself: the board's site, the ministry's verified page, or fact-checkers such as Rumor Scanner in Bangladesh.", bn: "নিজেই সোর্সে যান: বোর্ডের সাইট, মন্ত্রণালয়ের ভেরিফায়েড পেজ, বা রিউমর স্ক্যানারের মতো বাংলাদেশি ফ্যাক্ট-চেকার।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Ask AI to help you check, not to decide", bn: "রায় না, যাচাইয়ে সাহায্য চান AI-এর কাছে"},
      p: {en: "Riya asks a chatbot: \"Is the HSC exam postponed?\" It answers confidently, from a search that found the fake site. Write a better request that makes the AI help you check.", bn: "রিয়া চ্যাটবটকে জিজ্ঞেস করে: \"এইচএসসি পরীক্ষা কি পিছিয়েছে?\" চ্যাটবট সার্চ করে নকল সাইটটাই খুঁজে পায়, আর সেখান থেকে আত্মবিশ্বাসের সাথে উত্তর দেয়। এমন একটা ভালো প্রম্পট লিখুন যাতে AI যাচাই করতে সাহায্য করে।"},
      weak: {en: "Weak: \"Is the HSC exam postponed?\"", bn: "দুর্বল প্রম্পট: \"এইচএসসি পরীক্ষা কি পিছিয়েছে?\""},
      ph: {en: "Write the request here…", bn: "এখানে প্রম্পট লিখুন…"},
      resH: {en: "Your request, checked", bn: "আপনার প্রম্পট, যাচাই করে দেখা হলো"},
      parts: [
        {id: "paste", n: {en: "Gives the claim", bn: "দাবিটা দেয়"}, d: {en: "Pastes or describes the notice and where it came from.", bn: "নোটিশটা পেস্ট করে বা বর্ণনা দেয়, আর কোথা থেকে এসেছে সেটা বলে।"}, re: "notice|forward|whatsapp|group|leaked|this text|here is|pasted|নোটিশ|ফরোয়ার্ড|হোয়াটসঅ্যাপ|গ্রুপ|ফাঁস|এই লেখা|পেস্ট"},
        {id: "src", n: {en: "Official sources", bn: "অফিশিয়াল উৎস"}, d: {en: "Asks where official exam notices are published.", bn: "জিজ্ঞেস করে পরীক্ষার অফিশিয়াল নোটিশ কোথায় দেওয়া হয়।"}, re: "official|board|ministry|government|where.*publish|source|অফিশিয়াল|বোর্ড|মন্ত্রণালয়|সরকার|কোথায়|উৎস"},
        {id: "list", n: {en: "What to verify", bn: "কী যাচাই করব"}, d: {en: "Asks for the details to check, or the warning signs.", bn: "কোন তথ্যগুলো যাচাই করতে হবে, বা বিপদের সংকেতগুলো কী, সেটা জানতে চায়।"}, re: "what to check|which details|verify|red flag|warning|signs|list|steps|যাচাই|কী দেখব|সতর্ক|লক্ষণ|তালিকা|ধাপ"},
        {id: "noguess", n: {en: "No guessing", bn: "আন্দাজ নয়"}, d: {en: "Tells the AI not to guess, and to say if it finds nothing official.", bn: "AI-কে আন্দাজে কিছু না বলতে বলে, আর অফিশিয়াল কিছু না পেলে সেটা জানাতে বলে।"}, re: "don'?t guess|do not guess|not from memory|if you (can'?t|cannot) find|say (so|if)|unsure|not sure|nothing official|আন্দাজ|অনুমান|নিশ্চিত না|না পেলে|বলে দাও"},
        {id: "cite", n: {en: "Show sources", bn: "উৎস দেখাও"}, d: {en: "Asks it to name or link the sources, and ignore unknown sites.", bn: "সোর্সের নাম বা লিংক দিতে বলে, আর অচেনা সাইট বাদ দিতে বলে।"}, re: "cite|link|name the source|which site|unknown site|ignore|only use|newspaper|লিংক|উৎসের নাম|কোন সাইট|অচেনা|বাদ দাও|শুধু|পত্রিকা"}
      ],
      strong: {en: "My cousin forwarded this notice in a WhatsApp group, saying it was leaked: \"[pasted text]\". Don't tell me from memory whether it's true, and don't guess. Instead: 1) tell me where the education board officially publishes exam notices; 2) list the details in this notice I should verify, and any warning signs; 3) if you search the web, only use the board's own website or major national newspapers, link every source, and ignore sites you don't recognise. If you can't find anything official, say so clearly.", bn: "আমার চাচাতো ভাই হোয়াটসঅ্যাপ গ্রুপে এই নোটিশটা ফরোয়ার্ড করেছে, বলছে এটা ফাঁস হওয়া নোটিশ: \"[পেস্ট করা লেখা]\"। এটা সত্যি কিনা মুখস্থ থেকে বা আন্দাজে বলবে না। বরং: ১) শিক্ষা বোর্ড পরীক্ষার অফিশিয়াল নোটিশ কোথায় দেয়, সেটা বলো; ২) এই নোটিশের কোন তথ্যগুলো আমার যাচাই করা উচিত আর কী কী বিপদের সংকেত আছে, তার একটা লিস্ট দাও; ৩) ওয়েবে সার্চ করলে শুধু বোর্ডের নিজের ওয়েবসাইট বা বড় জাতীয় পত্রিকা দেখবে, প্রতিটা সোর্সের লিংক দেবে, আর অচেনা সাইট বাদ দেবে। অফিশিয়াল কিছু না পেলে সেটা পরিষ্কার করে বলবে।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "An AI that searches the web can repeat a fake site as if it were news. Asking for named sources lets you see where each claim came from.", bn: "যে AI ওয়েবে সার্চ করে, সে নকল সাইটকেও খবর হিসেবে চালিয়ে দিতে পারে। সোর্সের নাম চাইলে আপনি দেখতে পান প্রতিটা দাবি কোথা থেকে এল।"},
        {en: "You stay the judge. The AI helps you find where to look and what to look for.", bn: "বিচারক আপনিই। AI শুধু কোথায় আর কী দেখতে হবে, সেটা খুঁজে দিতে সাহায্য করে।"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "What does Imran do now?", bn: "ইমরান এখন কী করবে?"},
      p: {en: "It's past midnight. 212 classmates, many of them about to stop studying.", bn: "রাত বারোটা পেরিয়ে গেছে। ২১২ জন সহপাঠী, অনেকে পড়া বন্ধ করে দেওয়ার পথে।"},
      q: {en: "Imran should…", bn: "ইমরানের উচিত…"},
      opts: [
        {id: "relax", s: 0, t: {en: "Close the books. If it's fake, he'll find out tomorrow.", bn: "বই বন্ধ করে দেওয়া। নকল হলে কাল তো জানাই যাবে।"},
          res: {en: "He sleeps late and loses a full day of revision. On Wednesday morning, the board confirms: exams as scheduled.", bn: "সে অনেক রাতে ঘুমায়, রিভিশনের পুরো একটা দিন নষ্ট হয়। বুধবার সকালে বোর্ড জানায়: পরীক্ষা নির্ধারিত সময়েই।"}},
        {id: "ask", s: 40, t: {en: "Forward it to two other groups asking \"Is this true??\"", bn: "আরও দুটো গ্রুপে \"এটা কি সত্যি??\" লিখে ফরোয়ার্ড করা।"},
          res: {en: "Asking feels responsible, but the forward spreads the fake to 300 more people. Most of them don't read the question.", bn: "জিজ্ঞেস করাটা দায়িত্বশীল মনে হয়, কিন্তু ফরোয়ার্ডের কারণে নকলটা আরও ৩০০ জনের কাছে পৌঁছে যায়। বেশিরভাগ মানুষ প্রশ্নটা পড়েই না।"}},
        {id: "silent", s: 30, t: {en: "Keep studying and say nothing in the group.", bn: "পড়া চালিয়ে যাওয়া, গ্রুপে কিছু না বলা।"},
          res: {en: "Imran is fine. Riya and many others lose a day of revision before the truth reaches them.", bn: "ইমরানের কোনো ক্ষতি হয় না। কিন্তু সত্যিটা পৌঁছানোর আগে রিয়াসহ অনেকের রিভিশনের একটা দিন নষ্ট হয়।"}},
        {id: "correct", s: 100, t: {en: "Post a screenshot of the board's own notice in the group, say where to find it, and keep studying.", bn: "গ্রুপে বোর্ডের নিজের নোটিশের স্ক্রিনশট দেওয়া, কোথায় পাওয়া যাবে সেটা বলা, আর পড়া চালিয়ে যাওয়া।"},
          res: {en: "\"Checked the board's website myself: exams on Thursday as scheduled 👇 Don't trust the leak.\" Tanvir deletes his post. Riya opens her books again.", bn: "\"বোর্ডের ওয়েবসাইট নিজে দেখলাম: পরীক্ষা বৃহস্পতিবারই, রুটিন অনুযায়ী 👇 ফাঁসের খবরে ভরসা করো না।\" তানভীর তার পোস্ট মুছে দেয়। রিয়া আবার বই খোলে।"}}
      ],
      after: {h: {en: "Answer a rumour with the source", bn: "গুজবের জবাব দিন সোর্স দিয়ে"}, t: {en: "Don't spread a question. Spread the answer, with where you found it.", bn: "প্রশ্ন ছড়াবেন না। উত্তর ছড়ান, কোথায় পেয়েছেন সেটা সহ।"}}
    },
    {
      type: "pick", id: "p2", skill: "protect",
      tag: {en: "Your move: protect", bn: "আপনার পালা: সুরক্ষা"},
      h: {en: "Set up your news before exam week", bn: "পরীক্ষার সপ্তাহের আগেই খবরের সোর্স ঠিক করে রাখুন"},
      p: {en: "Imran wants fewer surprises next time. Tap the steps that really protect his time and his peace of mind.", bn: "ইমরান চায় পরের বার এমন চমক কম আসুক। যেসব কাজ সত্যিই তার সময় আর মনের শান্তি বাঁচায়, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Do it", bn: "করব"}, off: {en: "Skip", bn: "বাদ"},
      onIcon: "✓", offIcon: "✕",
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "A calmer news setup", bn: "শান্তিতে খবর পাওয়ার ব্যবস্থা"},
      items: [
        {k: "yes", t: {en: "Bookmark the education board's notice page, typed in himself", bn: "নিজে ঠিকানা টাইপ করে শিক্ষা বোর্ডের নোটিশের পাতা বুকমার্ক করা"}, why: {en: "Yes. One tap to the real source, and no look-alike links.", bn: "হ্যাঁ। এক ট্যাপেই আসল সোর্স, কোনো নকল লিংক না।"}},
        {k: "yes", t: {en: "Follow one or two fact-checkers", bn: "এক বা দুটো ফ্যাক্ট-চেকার ফলো করা"}, why: {en: "Yes. They often debunk exam rumours within hours.", bn: "হ্যাঁ। পরীক্ষার গুজব তারা প্রায়ই কয়েক ঘণ্টার মধ্যেই ভুল প্রমাণ করে দেয়।"}},
        {k: "yes", t: {en: "Mute the noisiest groups during exam week", bn: "পরীক্ষার সপ্তাহে সবচেয়ে হইচইয়ের গ্রুপগুলো মিউট করে রাখা"}, why: {en: "Yes. Less noise, fewer late-night panics, more sleep.", bn: "হ্যাঁ। কম হইচই, কম মাঝরাতের আতঙ্ক, বেশি ঘুম।"}},
        {k: "yes", t: {en: "Agree a group rule: post the source with any news", bn: "গ্রুপে একটা নিয়ম ঠিক করা: যেকোনো খবরের সাথে উৎস দেওয়া"}, why: {en: "Yes. A small rule that makes the whole group smarter.", bn: "হ্যাঁ। ছোট্ট একটা নিয়ম, যা পুরো গ্রুপকে আরও সচেতন করে তোলে।"}},
        {k: "no", t: {en: "Follow \"exam leaks\" pages to hear news first", bn: "আগে আগে খবর পেতে \"প্রশ্ন ফাঁস\" পেজগুলো ফলো করা"}, why: {en: "Skip. These pages live on rumours and scams, and some sell fake questions.", bn: "বাদ দিন। এসব পেজ চলেই গুজব আর প্রতারণায়, কিছু পেজ তো নকল প্রশ্নও বিক্রি করে।"}},
        {k: "no", t: {en: "Ask a chatbot each morning \"any exam news?\" and trust the answer", bn: "প্রতিদিন সকালে চ্যাটবটকে \"পরীক্ষার কোনো খবর?\" জিজ্ঞেস করে উত্তরটায় ভরসা করা"}, why: {en: "Skip. It may be out of date or repeat a fake site. Go to the board's page instead.", bn: "বাদ দিন। উত্তরটা পুরোনো হতে পারে, বা নকল সাইটের কথা বলতে পারে। তার চেয়ে বোর্ডের পাতায় যান।"}}
      ],
      good: {en: "A setup where the truth reaches you first, and the noise can wait.", bn: "এমন ব্যবস্থা, যেখানে সত্যিটা আগে পৌঁছায় আর হইচই অপেক্ষা করে।"},
      miss: {en: "Some simple protections are missing: the real source, fact-checkers, muting noise, or a group rule.", bn: "কিছু সহজ সুরক্ষা বাদ পড়েছে: আসল সোর্স, ফ্যাক্ট-চেকার, হইচই মিউট করা, বা গ্রুপের নিয়ম।"},
      over: {en: "Leak pages and an unchecked chatbot answer bring rumours closer, not the truth.", bn: "ফাঁসের পেজ আর যাচাই না করা চ্যাটবটের উত্তর সত্যিটা না, গুজবটাকেই কাছে আনে।"}
    },
    {
      type: "case",
      h: {en: "News sites with no journalists", bn: "সাংবাদিক ছাড়াই নিউজ সাইট"},
      p: [
        {en: "In May 2023, NewsGuard, a company that rates news websites, reported finding 49 sites that looked like news outlets but were written almost entirely by AI, with little or no human oversight.", bn: "২০২৩ সালের মে মাসে নিউজ ওয়েবসাইটের মান যাচাই করে এমন প্রতিষ্ঠান NewsGuard জানায়, তারা ৪৯টা এমন সাইট পেয়েছে যেগুলো দেখতে নিউজ সাইটের মতো, কিন্তু প্রায় পুরোটাই AI দিয়ে লেখা, মানুষ প্রায় কিছুই দেখে না।"},
        {en: "One of these sites published a false story that the US president had died.", bn: "এমন একটা সাইট মিথ্যা খবর ছেপেছিল যে যুক্তরাষ্ট্রের প্রেসিডেন্ট মারা গেছেন।"},
        {en: "NewsGuard kept counting. By December 2026, its tracker listed more than 6,000 such AI content farm sites in 16 languages.", bn: "NewsGuard গোনা থামায়নি। ২০২৬ সালের ডিসেম্বরের মধ্যে তাদের লিস্টে ১৬টা ভাষায় এমন ৬,০০০-এর বেশি AI দিয়ে চালানো সাইট উঠে আসে।"}
      ],
      lesson: {en: "A site that looks like news is not news. Check who is behind it, and whether known outlets report the same thing.", bn: "নিউজ সাইটের মতো দেখতে হলেই সেটা নিউজ না। দেখুন সাইটটা কে চালায়, আর পরিচিত সংবাদমাধ্যমও একই খবর দিচ্ছে কিনা।"},
      src: {en: "NewsGuard, \"Rise of the Newsbots\", May 2023; NewsGuard AI Tracking Center, updated December 2026", bn: "NewsGuard, \"Rise of the Newsbots\", মে ২০২৩; NewsGuard AI Tracking Center, ডিসেম্বর ২০২৬-এ আপডেট করা"}
    },
    {
      type: "outcome",
      h: {en: "Exam week", bn: "পরীক্ষার সপ্তাহ"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "That night", bn: "সেই রাতে"}, choice: "d1", good: ["correct"], texts: {
          correct: {en: "Imran sleeps on time. The group thanks him. On Thursday, everyone who believed him is ready.", bn: "ইমরান সময়মতো ঘুমাতে যায়। গ্রুপের সবাই তাকে ধন্যবাদ দেয়। বৃহস্পতিবার যারা তার কথায় ভরসা করেছিল, সবাই প্রস্তুত।"},
          relax: {en: "Imran walks into Thursday's physics exam a day behind. He remembers the chapter he skipped.", bn: "এক দিন পিছিয়ে থেকে ইমরান বৃহস্পতিবারের ফিজিক্স পরীক্ষায় বসে। বাদ দেওয়া অধ্যায়টা তখন মনে পড়ে।"},
          ask: {en: "The fake reached three more groups through Imran's forward. Some of those students lost a day.", bn: "ইমরানের ফরোয়ার্ডে নকলটা আরও তিনটা গ্রুপে পৌঁছায়। সেই গ্রুপগুলোর কিছু শিক্ষার্থীর একটা দিন নষ্ট হয়।"},
          _: {en: "Imran is ready, but half the group isn't. He wonders if one message from him would have helped.", bn: "ইমরান প্রস্তুত, কিন্তু গ্রুপের অর্ধেক না। তার মনে হয়, তার একটা মেসেজ হয়তো কাজে আসত।"}}},
        {when: {en: "Wednesday", bn: "বুধবার"}, claims: "c1", need: {1: "wrong", 3: "none"},
          good: {en: "A second fake arrives: \"Practical exams cancelled\". Imran checks it line by line in two minutes.", bn: "দ্বিতীয় একটা নকল আসে: \"প্র্যাকটিক্যাল পরীক্ষা বাতিল\"। ইমরান দুই মিনিটেই লাইন ধরে ধরে যাচাই করে ফেলে।"},
          bad: {en: "A second fake arrives with real details mixed in. Imran almost believes it.", bn: "আসল তথ্য মেশানো দ্বিতীয় একটা নকল আসে। ইমরান প্রায় বিশ্বাস করে ফেলেছিল।"}},
        {when: {en: "After the exams", bn: "পরীক্ষার পরে"}, write: "w1", min: 3,
          good: {en: "Riya uses Imran's way of asking. The AI points her to the board's page, and says when it can't find anything official.", bn: "রিয়া ইমরানের মতো করে প্রম্পট লেখে। AI তাকে বোর্ডের পাতা দেখিয়ে দেয়, আর অফিশিয়াল কিছু না পেলে সেটা জানায়।"},
          bad: {en: "Riya asks the chatbot again, short and simple. It repeats another rumour with confidence.", bn: "রিয়া আবার ছোট করে চ্যাটবটকে জিজ্ঞেস করে। চ্যাটবট আত্মবিশ্বাসের সাথে আরেকটা গুজব বলে দেয়।"}},
        {when: {en: "Next term", bn: "পরের টার্মে"}, pick: "p2",
          good: {en: "The group rule sticks: no source, no forward. The group is quieter and calmer.", bn: "গ্রুপের নিয়মটা টিকে যায়: সোর্স নেই তো ফরোয়ার্ড নেই। গ্রুপ এখন শান্ত।"},
          bad: {en: "The leak pages are still in Imran's feed, and so is the late-night panic.", bn: "ফাঁসের পেজগুলো এখনো ইমরানের ফিডে আছে, সাথে আছে মাঝরাতের আতঙ্কও।"}}
      ],
      trust: {h: {en: "How well does Imran's circle handle rumours?", bn: "ইমরানের চারপাশের মানুষ গুজব কতটা সামলাতে পারে?"}, l: [
        {en: "Easily swept along. Rumours decide how they spend their time.", bn: "সহজেই ভেসে যায়। সময় কীভাবে কাটবে, সেটা ঠিক করে গুজব।"},
        {en: "Getting there. Some check, some still forward first.", bn: "এগোচ্ছে। কেউ যাচাই করে, কেউ এখনো আগে ফরোয়ার্ড করে ফেলে।"},
        {en: "Steady. They go to the source and share answers, not rumours.", bn: "স্থির। তারা সোর্সে যায়, আর গুজব না, উত্তর শেয়ার করে।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Looking official is cheap now. Proof lives at the source: type the official address yourself.", bn: "অফিশিয়াল দেখানো এখন সস্তা। প্রমাণ থাকে সোর্সে: অফিশিয়াল ঠিকানা নিজে টাইপ করুন।"},
    {en: "If you badly want it to be true, slow down. That's when fakes work best.", bn: "মন খুব করে চাইছে খবরটা সত্যি হোক? তাহলে থামুন। নকল ঠিক তখনই সবচেয়ে ভালো কাজ করে।"},
    {en: "Don't forward a question. Forward the answer, with its source.", bn: "প্রশ্ন ফরোয়ার্ড করবেন না। উত্তর ফরোয়ার্ড করুন, সোর্সসহ।"}
  ],
  tryIt: {en: "Find and bookmark the official notice page of one organisation that matters to you: your board, university, or employer. Type the address yourself.", bn: "আপনার কাছে গুরুত্বপূর্ণ একটা প্রতিষ্ঠানের অফিশিয়াল নোটিশের পাতা খুঁজে বুকমার্ক করুন: আপনার বোর্ড, বিশ্ববিদ্যালয় বা অফিস। ঠিকানাটা নিজে টাইপ করুন।"},
  discuss: [
    {en: "What rumour spread fastest in your class or office this year? Why do you think it spread?", bn: "এ বছর আপনার ক্লাসে বা অফিসে কোন গুজবটা সবচেয়ে দ্রুত ছড়িয়েছিল? কেন ছড়াল বলে মনে হয়?"},
    {en: "Should group admins have rules about forwarding? What rule would actually work?", bn: "গ্রুপ অ্যাডমিনদের কি ফরোয়ার্ড নিয়ে নিয়ম রাখা উচিত? কোন নিয়ম সত্যিই কাজ করবে?"},
    {en: "If AI can make a whole fake news site in minutes, how should we decide which news to trust?", bn: "AI যদি কয়েক মিনিটে পুরো একটা নকল নিউজ সাইট বানাতে পারে, তাহলে কোন খবরে ভরসা করব সেটা কীভাবে ঠিক করা উচিত?"}
  ],
  links: [
    {n: "NewsGuard AI Tracking Center", u: "https://www.newsguardtech.com/special-reports/ai-tracking-center/", d: {en: "Tracking AI-made news sites.", bn: "AI দিয়ে বানানো নিউজ সাইটের হিসাব।"}},
    {n: "Rumor Scanner", u: "https://rumorscanner.com", d: {en: "Check a viral claim before you forward it.", bn: "ফরোয়ার্ড করার আগে ভাইরাল দাবি যাচাই করুন।"}}
  ]
};
