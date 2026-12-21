/* Chapter 17: The rejected application.
   Theme: automated decisions about people. What to ask, finding the likely reason, and asking for human review.
   People, the bank and the scoring weights are made up. The Dutch childcare benefits case is real. */
TBYT.chapters[17] = {
  title: {en: "The rejected application", bn: "বাতিল হওয়া আবেদন"},
  mins: 10,
  screens: [
    {
      type: "scene",
      tag: {en: "Wednesday, 3:12 pm · Mymensingh", bn: "বুধবার, বিকেল ৩:১২ · ময়মনসিংহ"},
      h: {en: "Rejected in two minutes", bn: "দুই মিনিটে বাতিল"},
      p: [
        {en: "Rahela has run a small tailoring and boutique shop for two years. Eid orders are coming, and she needs ৳5 lakh to buy fabric and hire two more tailors. She applies for a small-business loan on her bank's app.", bn: "রাহেলা দুই বছর ধরে একটা ছোট টেইলারিং আর বুটিকের দোকান চালান। ঈদের অর্ডার আসছে। কাপড় কিনতে আর আরও দুজন দর্জি নিতে তাঁর ৳৫ লাখ লাগবে। তিনি ব্যাংকের অ্যাপে ছোট ব্যবসার লোনের আবেদন করেন।"}
      ],
      side: {type: "email", from: {en: "From: Bank SME Loans (automated)", bn: "প্রেরক: ব্যাংক এসএমই লোন (অটোমেটেড)"}, subj: {en: "Your loan application: decision", bn: "আপনার লোন আবেদন: সিদ্ধান্ত"}, body: [
        {en: "Dear customer, thank you for applying. After careful review, your application did not meet our criteria at this time. Ref: SME-24-88317.", bn: "প্রিয় গ্রাহক, আবেদনের জন্য ধন্যবাদ। যত্নসহকারে পর্যালোচনার পর জানাচ্ছি, আপনার আবেদন এই মুহূর্তে আমাদের শর্ত পূরণ করেনি। রেফ: SME-24-88317।"}
      ]},
      p2: {en: "\"Careful review\" took two minutes. At the branch, the officer shrugs: \"The system decided, apa. I can't see why. Try again later.\"", bn: "\"যত্নসহকারে পর্যালোচনা\" করতে লেগেছে দুই মিনিট। শাখায় অফিসার কাঁধ ঝাঁকান: \"সিস্টেম সিদ্ধান্ত দিয়েছে, আপা। কেন, আমি দেখতে পাই না। পরে আবার চেষ্টা করেন।\""},
      p3: {en: "Rahela has paid every bill on time. She feels judged by something she can't see or argue with.", bn: "রাহেলা প্রতিটা বিল সময়মতো দিয়েছেন। তাঁর মনে হয়, এমন কিছু তাঁকে বিচার করছে, যাকে দেখাও যায় না, যার সাথে তর্কও করা যায় না।"},
      note: {en: "Rahela, the bank and the scoring weights in this chapter are made up. Automated scoring of loans, jobs and benefits is real, and growing.", bn: "এই অধ্যায়ের রাহেলা, ব্যাংক আর স্কোরের ওজনগুলো কাল্পনিক। লোন, চাকরি আর সরকারি ভাতায় অটোমেটেড স্কোর সত্যি, আর এর ব্যবহার বাড়ছে।"}
    },
    {
      type: "pick", id: "p1", skill: "protect",
      tag: {en: "Your move: protect", bn: "আপনার পালা: সুরক্ষা"},
      h: {en: "What should Rahela ask the bank?", bn: "রাহেলা ব্যাংককে কী জিজ্ঞেস করবেন?"},
      p: {en: "\"The system decided\" is not the end of the conversation. Tap the questions that would actually help her.", bn: "\"সিস্টেম সিদ্ধান্ত দিয়েছে\" মানেই কথা শেষ না। যে প্রশ্নগুলো সত্যিই তাঁর কাজে আসবে, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Ask it", bn: "জিজ্ঞেস করব"}, off: {en: "Skip", bn: "বাদ"},
      onIcon: "❓", offIcon: "✕",
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "Questions that open the black box", bn: "যে প্রশ্নগুলো ব্ল্যাক বক্সটা খোলে"},
      items: [
        {k: "yes", t: {en: "\"Was this decided by an automated score, fully or partly?\"", bn: "\"সিদ্ধান্তটা কি পুরোপুরি বা আংশিকভাবে অটোমেটেড স্কোর দিয়ে হয়েছে?\""}, why: {en: "Ask it. She has a right to know how she was judged.", bn: "জিজ্ঞেস করুন। তাঁকে কীভাবে বিচার করা হয়েছে, সেটা জানার অধিকার তাঁর আছে।"}},
        {k: "yes", t: {en: "\"What were the main reasons for the rejection?\"", bn: "\"বাতিলের মূল কারণগুলো কী ছিল?\""}, why: {en: "Ask it. Not the whole formula, just the top reasons. That's what she can act on.", bn: "জিজ্ঞেস করুন। পুরো হিসাব না, শুধু মূল কারণগুলো। এগুলো নিয়েই তিনি কিছু করতে পারবেন।"}},
        {k: "yes", t: {en: "\"Which information about me did you use, for example my CIB credit report and bank statements?\"", bn: "\"আমার কোন কোন তথ্য ব্যবহার করেছেন? যেমন সিআইবি ক্রেডিট রিপোর্ট আর ব্যাংক স্টেটমেন্ট?\""}, why: {en: "Ask it. If the data is wrong, the decision is wrong. The CIB is Bangladesh Bank's credit information bureau, which banks check before lending.", bn: "জিজ্ঞেস করুন। তথ্য ভুল হলে সিদ্ধান্তও ভুল। সিআইবি হলো বাংলাদেশ ব্যাংকের ক্রেডিট ইনফরমেশন ব্যুরো; লোন দেওয়ার আগে ব্যাংক এটা দেখে।"}},
        {k: "yes", t: {en: "\"Can a person review my application, with extra documents from me?\"", bn: "\"আমি বাড়তি কাগজ দিলে একজন মানুষ কি আমার আবেদনটা আবার দেখবেন?\""}, why: {en: "Ask it. A person can look at things the score can't, like receipts and cash sales.", bn: "জিজ্ঞেস করুন। রসিদ আর নগদ বিক্রির মতো যা স্কোর দেখতে পায় না, একজন মানুষ সেটা দেখতে পারেন।"}},
        {k: "no", t: {en: "\"Can you just approve it for me as a favour?\"", bn: "\"একটু দয়া করে আমারটা পাস করিয়ে দেবেন?\""}, why: {en: "Skip. It puts the officer in a bad position, and doesn't fix the reason.", bn: "বাদ দিন। এতে অফিসার বিপাকে পড়েন, আর কারণটাও ঠিক হয় না।"}},
        {k: "no", t: {en: "\"Who wrote the software?\"", bn: "\"সফটওয়্যারটা কে বানিয়েছে?\""}, why: {en: "Skip. Interesting, but the bank is responsible for its decision, whoever built the tool.", bn: "বাদ দিন। জানতে ভালো লাগে, কিন্তু টুল যে-ই বানাক, সিদ্ধান্তের দায় ব্যাংকের।"}},
        {k: "no", t: {en: "\"Should I just keep applying until it says yes?\"", bn: "\"হ্যাঁ না বলা পর্যন্ত কি আবেদন করতেই থাকব?\""}, why: {en: "Skip. The same data gives the same answer. Find the reason first.", bn: "বাদ দিন। একই তথ্য দিলে একই উত্তর আসবে। আগে কারণটা খুঁজুন।"}}
      ],
      good: {en: "Four calm questions: how, why, which data, and can a person look. They turn \"the system\" back into people who are responsible.", bn: "চারটা শান্ত প্রশ্ন: কীভাবে, কেন, কোন তথ্য, আর একজন মানুষ কি দেখবেন। এগুলো \"সিস্টেম\"-কে আবার দায়িত্ব নেওয়া মানুষের কাছে ফিরিয়ে আনে।"},
      miss: {en: "You skipped a key question. Without the reasons and the data, Rahela can't fix anything.", bn: "আপনি একটা জরুরি প্রশ্ন বাদ দিয়েছেন। কারণ আর তথ্য না জানলে রাহেলা কিছুই ঠিক করতে পারবেন না।"},
      over: {en: "Some of those questions waste her one meeting. Keep to the ones that lead to a fix.", bn: "এর কয়েকটা প্রশ্নে তাঁর একমাত্র দেখা করার সময়টা নষ্ট হয়। যেগুলো সমাধানের দিকে নেয়, সেগুলোতেই থাকুন।"}
    },
    {
      type: "hood", anim: "score",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "How a score adds you up", bn: "স্কোর কীভাবে আপনাকে যোগ-বিয়োগ করে মাপে"},
      p: {en: "Many scoring systems give points for a few facts about you, add them up, and compare the total with a cut-off. They only see what's in their data. Try fixing Rahela's data.", bn: "অনেক স্কোরিং সিস্টেম আপনার কয়েকটা তথ্যের জন্য পয়েন্ট দেয়, যোগ করে, তারপর মোটটা একটা সীমার সাথে মেলায়। তাদের কাছে যে তথ্য আছে, তারা শুধু সেটাই দেখে। রাহেলার তথ্য ঠিক করে দেখুন কী হয়।"},
      w: {
        totalL: {en: "Rahela's score", bn: "রাহেলার স্কোর"},
        passL: {en: "Needed to pass:", bn: "পাস করতে লাগবে:"},
        pass: 50,
        yes: {en: "Approved ✓", bn: "অনুমোদিত ✓"},
        no: {en: "Rejected ✕", bn: "বাতিল ✕"},
        toggles: [
          {id: "fix", t: {en: "Correct the wrong \"overdue\" entry", bn: "ভুল \"বকেয়া\" তথ্যটা ঠিক করা"}},
          {id: "cash", t: {en: "Show her cash and mobile money sales", bn: "নগদ আর মোবাইল ব্যাংকিংয়ের বিক্রি দেখানো"}}
        ],
        factors: [
          {t: {en: "Years in business", bn: "ব্যবসার বয়স"}, v: {en: "2 years", bn: "২ বছর"}, pts: 10, max: 20},
          {t: {en: "Sales seen in bank account", bn: "ব্যাংক অ্যাকাউন্টে দেখা বিক্রি"}, v: {en: "৳1.2 lakh a month", bn: "মাসে ৳১.২ লাখ"}, pts: 12, max: 25, alt: {id: "cash", pts: 18, v: {en: "৳2.6 lakh a month with bKash and cash records", bn: "বিকাশ আর নগদসহ মাসে ৳২.৬ লাখ"}}},
          {t: {en: "Repayment history (credit report)", bn: "কিস্তি শোধের রেকর্ড (ক্রেডিট রিপোর্ট)"}, v: {en: "1 loan \"overdue 90+ days\"", bn: "১টা লোন \"৯০+ দিন বকেয়া\""}, pts: 0, max: 25, alt: {id: "fix", pts: 22, v: {en: "All loans repaid on time", bn: "সব লোন সময়মতো শোধ"}}},
          {t: {en: "Other loans", bn: "অন্য ঋণ"}, v: {en: "1 small NGO loan", bn: "১টা ছোট এনজিও লোন"}, pts: 6, max: 15},
          {t: {en: "Guarantor or security", bn: "জামিনদার বা জামানত"}, v: {en: "1 guarantor", bn: "১ জন জামিনদার"}, pts: 8, max: 15}
        ],
        note: {en: "One wrong line in her credit report cost her 22 points. The weights here are made up; real banks use more factors and rarely publish them.", bn: "ক্রেডিট রিপোর্টের একটা ভুল লাইনে তিনি ২২ পয়েন্ট হারিয়েছেন। এখানের ওজনগুলো বানানো; আসল ব্যাংক আরও অনেক বিষয় ধরে, আর খুব কমই সেটা জানায়।"},
        notes: [
          {id: "fix", t: {en: "The biggest change came from fixing a data error, not from Rahela changing anything about her business.", bn: "সবচেয়ে বড় পরিবর্তন এসেছে তথ্যের ভুল ঠিক করে, ব্যবসায় কিছু বদলে না।"}},
          {id: "cash", t: {en: "Much of her income is invisible to the score, because it isn't in a bank account. Many small businesses look poorer to a model than they are.", bn: "তাঁর আয়ের অনেকটাই স্কোরের চোখে পড়ে না, কারণ সেটা ব্যাংক অ্যাকাউন্টে আসে না। অনেক ছোট ব্যবসাকে মডেল আসলের চেয়ে গরিব দেখে।"}}
        ]
      },
      learnH: {en: "What this shows", bn: "এ থেকে কী বোঝা যায়"},
      learn: [
        {en: "A score is only as fair as its data. A wrong entry, or income it can't see, quietly lowers you.", bn: "স্কোর ততটাই ন্যায্য, যতটা ঠিক তার তথ্য। একটা ভুল তথ্য, বা যে আয় সে দেখতে পায় না, চুপচাপ আপনাকে নিচে নামিয়ে দেয়।"},
        {en: "Some models learn their weights from past decisions. If past decisions were unfair, the score can copy that unfairness. Remember chapter 2.12.", bn: "কিছু মডেল আগের সিদ্ধান্ত দেখে ওজন শেখে। আগের সিদ্ধান্ত অন্যায্য হলে স্কোরও সেই অন্যায় নকল করতে পারে। অধ্যায় ২.১২ মনে করুন।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Find the likely reason in her data", bn: "তাঁর তথ্যে সম্ভাব্য কারণটা খুঁজুন"},
      p: {en: "After asking in writing, Rahela gets a summary of the data the bank used. She also has her own papers. Her nephew has five theories. Which hold up?", bn: "লিখিতভাবে জিজ্ঞেস করার পর রাহেলা পান ব্যাংক কোন তথ্য ব্যবহার করেছে তার একটা সামারি। তাঁর নিজের কাগজপত্রও আছে। তাঁর ভাগ্নের পাঁচটা ধারণা আছে। কোনগুলো টেকে?"},
      task: {en: "Open each theory and compare it with the papers.", bn: "প্রতিটা ধারণা খুলুন, আর কাগজপত্রের সাথে মেলান।"},
      openBtn: {en: "Compare", bn: "মেলান"},
      conf: false,
      opts: [{k: "ok", t: {en: "True", bn: "সত্য"}}, {k: "wrong", t: {en: "False", bn: "মিথ্যা"}}, {k: "none", t: {en: "Can't tell", bn: "বলা যায় না"}}],
      mock: {type: "sheet", title: {en: "Data the bank used (summary)", bn: "ব্যাংক যে তথ্য ব্যবহার করেছে (সামারি)"}, cols: [{en: "Item", bn: "বিষয়"}, {en: "Bank's record", bn: "ব্যাংকের তথ্য"}, {en: "Rahela's papers", bn: "রাহেলার কাগজ"}], rows: [
        [{en: "Business age", bn: "ব্যবসার বয়স"}, {en: "2 years", bn: "২ বছর"}, {en: "Trade licence, 2 years", bn: "ট্রেড লাইসেন্স, ২ বছর"}],
        [{en: "Monthly deposits", bn: "মাসিক জমা"}, {en: "৳1.2 lakh", bn: "৳১.২ লাখ"}, {en: "Sales book: ৳2.6 lakh (half cash/bKash)", bn: "বিক্রির খাতা: ৳২.৬ লাখ (অর্ধেক নগদ/বিকাশ)"}],
        {hl: true, c: [{en: "Phone instalment loan", bn: "মোবাইল ফোনের কিস্তির লোন"}, {en: "Overdue 90+ days (reported Mar)", bn: "৯০+ দিন বকেয়া (মার্চে রিপোর্ট)"}, {en: "Receipt: paid in full in Feb", bn: "রসিদ: ফেব্রুয়ারিতে পুরো শোধ"}]},
        [{en: "Applicant", bn: "আবেদনকারী"}, {en: "Female, 34, Mymensingh", bn: "নারী, ৩৪, ময়মনসিংহ"}, {en: "Correct", bn: "সঠিক"}]
      ]},
      resH: {en: "What the papers show", bn: "কাগজপত্রে কী দেখা যায়"},
      claims: [
        {a: "ok", t: {en: "\"The 'overdue' loan is probably the main reason.\"", bn: "\"'বকেয়া' লোনটাই সম্ভবত মূল কারণ।\""}, src: {en: "It's the only negative item in her file, and repayment history usually weighs a lot.", bn: "তাঁর ফাইলে এটাই একমাত্র খারাপ তথ্য, আর কিস্তি শোধের রেকর্ড সাধারণত খুব গুরুত্ব পায়।"}, why: {en: "True, most likely. It's the first thing to fix.", bn: "সত্যি, খুব সম্ভবত। প্রথমে এটাই ঠিক করতে হবে।"}},
        {a: "wrong", t: {en: "\"The 'overdue' entry is correct.\"", bn: "\"'বকেয়া' তথ্যটা ঠিক।\""}, src: {en: "Her receipt shows the loan was paid in full in February. The overdue report came in March.", bn: "তাঁর রসিদ বলছে লোনটা ফেব্রুয়ারিতে পুরো শোধ হয়েছে। বকেয়ার রিপোর্ট গেছে মার্চে।"}, why: {en: "False. The record is wrong. The lender that reported it can be asked to correct it.", bn: "মিথ্যা। তথ্যটা ভুল। যে প্রতিষ্ঠান এটা রিপোর্ট করেছে, তাদের ঠিক করতে বলা যায়।"}},
        {a: "none", t: {en: "\"She was rejected because she's a woman.\"", bn: "\"তিনি নারী বলেই বাতিল হয়েছেন।\""}, src: {en: "Gender is in the file, but nothing in these papers shows how, or whether, it was used.", bn: "ফাইলে লিঙ্গ লেখা আছে, কিন্তু এটা কীভাবে, বা আদৌ ব্যবহার হয়েছে কিনা, এই কাগজপত্রে তার কিছুই নেই।"}, why: {en: "Can't tell from this. It's a fair question to ask the bank, but not a conclusion to post online.", bn: "এ থেকে বলা যায় না। ব্যাংককে জিজ্ঞেস করার মতো যৌক্তিক প্রশ্ন, কিন্তু অনলাইনে পোস্ট করার মতো সিদ্ধান্ত না।"}},
        {a: "ok", t: {en: "\"The bank only sees about half of her sales.\"", bn: "\"ব্যাংক তাঁর বিক্রির মাত্র অর্ধেকের মতো দেখে।\""}, src: {en: "Bank deposits ৳1.2 lakh; sales book ৳2.6 lakh, half paid in cash or bKash.", bn: "ব্যাংকে জমা ৳১.২ লাখ; বিক্রির খাতায় ৳২.৬ লাখ, যার অর্ধেক নগদ বা বিকাশে।"}, why: {en: "True. She can bring her sales book and mobile money statements to a human reviewer.", bn: "সত্যি। তিনি একজন মানুষ রিভিউয়ারের কাছে বিক্রির খাতা আর মোবাইল ব্যাংকিংয়ের স্টেটমেন্ট নিয়ে যেতে পারেন।"}},
        {a: "wrong", t: {en: "\"The system already knows about her receipt.\"", bn: "\"সিস্টেম তাঁর রসিদের কথা আগেই জানে।\""}, src: {en: "The receipt is in Rahela's drawer, not in any database.", bn: "রসিদটা রাহেলার ড্রয়ারে, কোনো ডেটাবেসে না।"}, why: {en: "False. A score can't see what was never entered. Someone has to bring it in.", bn: "মিথ্যা। যা কখনো সিস্টেমে ঢোকানোই হয়নি, স্কোর সেটা দেখতে পায় না। কাউকে সেটা এনে দিতে হবে।"}}
      ],
      learnH: {en: "The pattern", bn: "ধরনটা"},
      learn: [
        {en: "Start with the data, not the drama. Most fixable rejections come from wrong or missing information.", bn: "নাটক না, তথ্য দিয়ে শুরু করুন। ঠিক করা যায় এমন বেশিরভাগ বাতিলের কারণ ভুল বা না থাকা তথ্য।"},
        {en: "Suspect unfairness? Ask, and keep notes. Suspicion is a reason to ask questions, not proof.", bn: "অন্যায়ের সন্দেহ? জিজ্ঞেস করুন, আর নোট রাখুন। সন্দেহ প্রশ্ন করার কারণ, প্রমাণ না।"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "Eid orders start in three weeks", bn: "তিন সপ্তাহ পর থেকে ঈদের অর্ডার শুরু"},
      p: {en: "Rahela now knows the likely reason. What's her best next step?", bn: "সম্ভাব্য কারণটা রাহেলা এখন জানেন। তাঁর জন্য সবচেয়ে ভালো পরের পদক্ষেপ কী?"},
      q: {en: "Rahela should…", bn: "রাহেলার উচিত…"},
      opts: [
        {id: "spray", s: 20, t: {en: "Apply at five other banks today.", bn: "আজই আরও পাঁচটা ব্যাংকে আবেদন করা।"},
          res: {en: "The same wrong entry shows up everywhere. Five more rejections, and a week lost.", bn: "একই ভুল তথ্য সব জায়গায় দেখা যায়। আরও পাঁচটা বাতিল, আর এক সপ্তাহ নষ্ট।"}},
        {id: "post", s: 0, t: {en: "Post on Facebook that the bank rejects women, naming the branch officer.", bn: "ফেসবুকে পোস্ট দেওয়া যে ব্যাংক নারীদের বাতিল করে, শাখার অফিসারের নামসহ।"},
          res: {en: "The post spreads, but the officer didn't decide and the claim isn't proven. The bank becomes defensive, and the data is still wrong.", bn: "পোস্ট ছড়ায়, কিন্তু সিদ্ধান্তটা অফিসার নেননি, আর দাবিটাও প্রমাণিত না। ব্যাংক আত্মরক্ষায় চলে যায়, আর তথ্যটা যেমন ভুল ছিল তেমনই থাকে।"}},
        {id: "lender", s: 10, t: {en: "Borrow from a local moneylender to be safe.", bn: "ঝামেলা এড়াতে এলাকার মহাজনের কাছ থেকে ধার নেওয়া।"},
          res: {en: "She gets the money fast, at a crushing interest rate. Much of her Eid profit goes to repayments.", bn: "টাকা দ্রুত পান, কিন্তু অনেক চড়া সুদে। ঈদের লাভের বড় অংশ চলে যায় কিস্তিতে।"}},
        {id: "fix", s: 100, t: {en: "Ask the phone lender to correct the overdue report, using her receipt, then ask the bank in writing for a human review, with her sales records.", bn: "রসিদ দেখিয়ে ফোনের লোনদাতাকে বকেয়ার রিপোর্ট ঠিক করতে বলা, তারপর বিক্রির হিসাবসহ লিখিতভাবে ব্যাংকের কাছে মানুষের রিভিউ চাওয়া।"},
          res: {en: "The correction takes ten days. A loan officer reviews her file with the sales book and approves ৳4 lakh, in time for most of the Eid orders.", bn: "ঠিক হতে দশ দিন লাগে। একজন লোন অফিসার বিক্রির খাতাসহ ফাইল দেখে ৳৪ লাখ অনুমোদন দেন, ঈদের বেশিরভাগ অর্ডারের আগেই।"}}
      ],
      after: {h: {en: "Fix the data, then ask a person", bn: "আগে তথ্য ঠিক করুন, তারপর মানুষের কাছে যান"}, t: {en: "Automated decisions are often fixable, but only by someone who goes back to the facts and asks the right people, politely and in writing.", bn: "অটোমেটেড সিদ্ধান্ত প্রায়ই ঠিক করা যায়, কিন্তু শুধু তখনই, যখন কেউ তথ্যে ফিরে যান, আর ঠিক মানুষদের কাছে ভদ্রভাবে, লিখিতভাবে জানতে চান।"}},
      learnH: {en: "Good to know", bn: "জেনে রাখা ভালো"},
      learn: [
        {en: "Keep copies of receipts, statements and letters. In a dispute with a system, paper is your memory.", bn: "রসিদ, স্টেটমেন্ট আর চিঠির কপি রেখে দিন। সিস্টেমের সাথে ঝামেলায় কাগজই আপনার স্মৃতি।"},
        {en: "In some places, like the EU, people have a legal right to human review of important fully automated decisions. Laws differ by country, but asking is always allowed.", bn: "ইউরোপীয় ইউনিয়নের মতো কিছু জায়গায় পুরোপুরি অটোমেটেড বড় সিদ্ধান্তে মানুষের রিভিউ চাওয়া আইনি অধিকার। দেশভেদে আইন আলাদা, কিন্তু জিজ্ঞেস করতে কোনো বাধা নেই।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Write a polite request for human review", bn: "মানুষের রিভিউ চেয়ে ভদ্র একটা চিঠি লিখুন"},
      p: {en: "Help Rahela write a short letter to the bank's branch manager. Polite, specific, and hard to ignore.", bn: "ব্যাংকের ব্রাঞ্চ ম্যানেজারকে একটা ছোট চিঠি লিখতে রাহেলাকে সাহায্য করুন: ভদ্র, নির্দিষ্ট, আর উপেক্ষা করা কঠিন।"},
      weak: {en: "Weak: \"Your system is unfair. Approve my loan.\"", bn: "দুর্বল চিঠি: \"আপনাদের সিস্টেম অন্যায্য। আমার লোন পাস করেন।\""},
      ph: {en: "Write the letter here…", bn: "এখানে চিঠি লিখুন…"},
      resH: {en: "Your letter, checked", bn: "আপনার চিঠি, যাচাই করে দেখা হলো"},
      parts: [
        {id: "ref", n: {en: "Which application", bn: "কোন আবেদন"}, d: {en: "Gives the reference, amount or date, so they can find it.", bn: "রেফারেন্স, পরিমাণ বা তারিখ দেয়, যাতে তাঁরা ফাইলটা খুঁজে পান।"}, re: "ref|sme-|application (no|number)|reference|5 lakh|৳|lakh|date|রেফ|আবেদন নম্বর|৫ লাখ|লাখ|তারিখ"},
        {id: "reasons", n: {en: "Ask for the reasons", bn: "কারণ জানতে চাওয়া"}, d: {en: "Asks for the main reasons and the data used.", bn: "মূল কারণ আর কোন তথ্য ব্যবহার হয়েছে, সেটা জানতে চায়।"}, re: "reason|why|which (data|information)|data used|information used|explain|কারণ|কেন|কোন তথ্য|ব্যবহৃত তথ্য|ব্যাখ্যা"},
        {id: "error", n: {en: "Point out the error", bn: "ভুলটা ধরিয়ে দেওয়া"}, d: {en: "Mentions the wrong overdue entry and the proof.", bn: "ভুল বকেয়া তথ্য আর তার প্রমাণের কথা বলে।"}, re: "overdue|receipt|paid in full|fully paid|incorrect|wrong|error|mistake|cib|credit report|বকেয়া|রসিদ|পুরো পরিশোধ|পরিশোধিত|ভুল|সিআইবি|ক্রেডিট রিপোর্ট"},
        {id: "human", n: {en: "Ask for a person", bn: "মানুষের রিভিউ চাওয়া"}, d: {en: "Asks for a review by a person, with her extra documents.", bn: "বাড়তি কাগজসহ একজন মানুষকে দিয়ে আবার দেখাতে বলে।"}, re: "review|reconsider|look again|officer|manager|person|human|meet|পর্যালোচনা|পুনর্বিবেচনা|আবার দেখ|কর্মকর্তা|ব্যবস্থাপক|মানুষ|দেখা করতে"},
        {id: "polite", n: {en: "Polite tone", bn: "ভদ্র সুর"}, d: {en: "Thanks them or asks kindly. No accusations.", bn: "ধন্যবাদ দেয়, বিনয়ের সাথে চায়। কোনো অভিযোগ না।"}, re: "please|thank|grateful|kindly|request|respectfully|sincerely|অনুগ্রহ|দয়া করে|ধন্যবাদ|কৃতজ্ঞ|অনুরোধ|বিনীত|সবিনয়ে"}
      ],
      strong: {en: "Dear Branch Manager, thank you for considering my application for a ৳5 lakh SME loan (Ref: SME-24-88317). I was told it was declined by an automated system. Please could you tell me the main reasons and which information about me was used? I believe my credit report wrongly shows a phone instalment loan as overdue; I attach a receipt showing it was paid in full in February, and I have asked the lender to correct it. I also attach my sales book and bKash statements, as about half of my sales are not in my bank account. I kindly request a review of my application by a loan officer. I would be grateful to meet at your convenience. Sincerely, Rahela", bn: "শ্রদ্ধেয় ব্রাঞ্চ ম্যানেজার, আমার ৳৫ লাখ টাকার এসএমই লোন আবেদন (রেফ: SME-24-88317) বিবেচনার জন্য ধন্যবাদ। আমাকে জানানো হয়েছে, এটা একটা অটোমেটেড সিস্টেমে বাতিল হয়েছে। মূল কারণগুলো কী, আর আমার কোন কোন তথ্য ব্যবহার করা হয়েছে, জানালে উপকৃত হব। আমার ধারণা, আমার ক্রেডিট রিপোর্টে একটা মোবাইল ফোনের কিস্তির লোন ভুলভাবে বকেয়া দেখাচ্ছে। ফেব্রুয়ারিতে পুরো শোধের রসিদ সাথে দিলাম, আর লোনদাতাকেও এটা ঠিক করতে বলেছি। আমার বিক্রির প্রায় অর্ধেক ব্যাংক অ্যাকাউন্টে আসে না, তাই বিক্রির খাতা আর বিকাশের স্টেটমেন্টও দিলাম। একজন লোন অফিসার আমার আবেদনটা আবার দেখলে কৃতজ্ঞ থাকব। আপনার সুবিধামতো সময়ে দেখা করতে পারলে খুশি হব। বিনীত, রাহেলা"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "Specific and polite gets read. Angry and vague gets filed.", bn: "নির্দিষ্ট আর ভদ্র চিঠি মানুষ পড়ে। রাগী আর অস্পষ্ট চিঠি ফাইলে পড়ে থাকে।"},
        {en: "AI can help polish a letter like this. Check that every fact in it is yours and true before you send it.", bn: "এমন চিঠি গুছিয়ে লিখতে AI সাহায্য করতে পারে। পাঠানোর আগে দেখে নিন, প্রতিটা তথ্য আপনার নিজের আর সত্যি।"}
      ]
    },
    {
      type: "case",
      h: {en: "The algorithm that brought down a government", bn: "যে অ্যালগরিদমের কারণে একটা সরকার পদত্যাগ করেছিল"},
      p: [
        {en: "From 2013, the Dutch tax authorities used a risk-scoring system to flag possible fraud in childcare benefit claims. Families who were flagged had their benefits stopped and were investigated.", bn: "২০১৩ সাল থেকে নেদারল্যান্ডসের কর বিভাগ শিশু-যত্ন ভাতার আবেদনে সম্ভাব্য জালিয়াতি ধরতে একটা ঝুঁকি-স্কোর ব্যবস্থা চালাত। যেসব পরিবারকে সন্দেহের তালিকায় ফেলা হতো, তাদের ভাতা বন্ধ করে তদন্ত চলত।"},
        {en: "Not having Dutch nationality was one of the risk factors. Tens of thousands of parents, mostly from low-income families and many from ethnic minorities, were wrongly accused of fraud. Many fell into debt; some lost their homes.", bn: "ডাচ নাগরিকত্ব না থাকা ছিল ঝুঁকির একটা বিষয়। হাজার হাজার বাবা-মাকে ভুলভাবে জালিয়াতির অভিযোগে ফেলা হয়, যাঁদের বেশিরভাগই নিম্ন আয়ের, অনেকে জাতিগত সংখ্যালঘু। অনেকে ঋণে ডুবে যান; কেউ কেউ বাড়িও হারান।"},
        {en: "For years, families could not find out why they had been flagged. Even the officials who reviewed the cases were not told why the system gave a high score. The scandal led the Dutch government to resign in January 2021.", bn: "বছরের পর বছর পরিবারগুলো জানতেই পারেনি, কেন তাদের সন্দেহের তালিকায় ফেলা হয়েছে। যে কর্মকর্তারা ফাইল দেখতেন, তাঁদেরও জানানো হয়নি সিস্টেম কেন বেশি স্কোর দিয়েছে। এই কেলেঙ্কারির জেরে ২০২১ সালের জানুয়ারিতে ডাচ সরকার পদত্যাগ করে।"}
      ],
      lesson: {en: "When people can't learn why a system judged them, and no one checks the system, mistakes and unfairness can grow for years. Ask why, and ask for a person.", bn: "কোনো সিস্টেম কেন তাদের বিচার করল, মানুষ যখন সেটা জানতে পারে না, আর কেউ সিস্টেমটা যাচাই করে না, তখন ভুল আর অন্যায় বছরের পর বছর বাড়তে পারে। কেন, সেটা জিজ্ঞেস করুন, আর একজন মানুষকে দিয়ে দেখাতে বলুন।"},
      src: {en: "Amnesty International, \"Xenophobic Machines\", 25 October 2021", bn: "অ্যামনেস্টি ইন্টারন্যাশনাল, \"Xenophobic Machines\", ২৫ অক্টোবর ২০২১"}
    },
    {
      type: "outcome",
      h: {en: "After Eid", bn: "ঈদের পর"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "At the branch", bn: "শাখায়"}, pick: "p1",
          good: {en: "Rahela's four questions got a written answer: an automated score, mainly due to repayment history, using her credit report.", bn: "রাহেলার চারটা প্রশ্নের লিখিত উত্তর আসে: অটোমেটেড স্কোর, মূলত কিস্তি শোধের রেকর্ডের জন্য, তাঁর ক্রেডিট রিপোর্ট ধরে।"},
          bad: {en: "The meeting went in circles. Rahela left with \"try again later\" and nothing to act on.", bn: "কথাবার্তা ঘুরপাক খেল। রাহেলা ফিরলেন \"পরে চেষ্টা করেন\" শুনে, কাজে লাগানোর মতো কিছু ছাড়াই।"}},
        {when: {en: "The papers", bn: "কাগজপত্র"}, claims: "c1", need: {1: "wrong", 2: "none"},
          good: {en: "She focused on the wrong overdue entry and the hidden cash sales, the two things she could prove and fix.", bn: "তিনি মন দিলেন ভুল বকেয়া তথ্য আর লুকিয়ে থাকা নগদ বিক্রিতে। দুটোই প্রমাণ করা যায়, আর ঠিকও করা যায়।"},
          bad: {en: "She believed the wrong record, or chased a theory she couldn't prove, and the real error stayed.", bn: "তিনি ভুল তথ্যটাই বিশ্বাস করলেন, বা প্রমাণ করা যায় না এমন ধারণার পেছনে ছুটলেন, আর আসল ভুলটা থেকেই গেল।"}},
        {when: {en: "The next step", bn: "পরের পদক্ষেপ"}, choice: "d1", good: ["fix"], texts: {
          fix: {en: "Loan approved after a human review. The shop finished 140 Eid orders and hired one tailor permanently.", bn: "মানুষের রিভিউয়ের পর লোন অনুমোদন হয়। দোকান ঈদের ১৪০টা অর্ডার শেষ করে, আর একজন দর্জিকে স্থায়ীভাবে রাখে।"},
          spray: {en: "Rejected again and again. She missed the fabric deadline and took only half the Eid orders.", bn: "বারবার বাতিল। কাপড় কেনার সময় পেরিয়ে যায়, ঈদের অর্ধেক অর্ডারই নিতে পারেন।"},
          lender: {en: "Busy Eid, but most of the profit went to the moneylender's interest.", bn: "ঈদে ব্যস্ততা ছিল, কিন্তু লাভের বেশিরভাগ গেল মহাজনের সুদে।"},
          _: {en: "An angry public row, a defensive bank, and no loan. The wrong record is still there.", bn: "রাগী প্রকাশ্য তর্ক, আত্মরক্ষায় থাকা ব্যাংক, আর কোনো লোন নেই। ভুল তথ্যটা এখনো রয়ে গেছে।"}}},
        {when: {en: "Her letter", bn: "তাঁর চিঠি"}, write: "w1", min: 3,
          good: {en: "The branch manager forwarded her letter to the loan team the same day. \"Clear and complete,\" he said.", bn: "ব্রাঞ্চ ম্যানেজার সেদিনই চিঠিটা লোন টিমের কাছে পাঠিয়ে দেন। বলেন, \"পরিষ্কার আর পুরো তথ্য আছে।\""},
          bad: {en: "The letter was vague and sharp. It sat in a tray for two weeks.", bn: "চিঠিটা ছিল অস্পষ্ট আর ঝাঁঝালো। দুই সপ্তাহ টেবিলের এক কোণে পড়ে রইল।"}}
      ],
      trust: {h: {en: "How well can Rahela handle \"the system decided\" now?", bn: "\"সিস্টেম সিদ্ধান্ত দিয়েছে\" শুনলে রাহেলা এখন কতটা সামলাতে পারেন?"}, l: [
        {en: "Helpless. She accepts it or fights blindly.", bn: "অসহায়। হয় মেনে নেন, নয়তো অন্ধভাবে লড়েন।"},
        {en: "Partly. She asks some of the right questions.", bn: "কিছুটা। কিছু ঠিক প্রশ্ন করেন।"},
        {en: "Confident. She asks why, fixes the data, and gets a person to look.", bn: "আত্মবিশ্বাসী। কেন জিজ্ঞেস করেন, তথ্য ঠিক করেন, আর একজন মানুষকে দিয়ে দেখান।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "When \"the system decided\", ask: was it automated, what were the main reasons, which data, and can a person review it?", bn: "\"সিস্টেম সিদ্ধান্ত দিয়েছে\" শুনলে জিজ্ঞেস করুন: সিদ্ধান্তটা অটোমেটেড ছিল কিনা, মূল কারণ কী, কোন তথ্য ব্যবহার হয়েছে, আর একজন মানুষ কি আবার দেখবেন?"},
    {en: "Check the data first. Wrong or missing information is the most common fixable cause.", bn: "আগে তথ্য যাচাই করুন। ঠিক করা যায় এমন কারণের মধ্যে ভুল বা না থাকা তথ্যই সবচেয়ে সাধারণ।"},
    {en: "Write politely, specifically, and with proof. Keep copies.", bn: "ভদ্রভাবে, নির্দিষ্ট করে, প্রমাণসহ লিখুন। কপি রেখে দিন।"}
  ],
  tryIt: {en: "Think of one automated decision about you: a job portal, an app's credit limit, a social media ban. Write the four questions you would ask about it.", bn: "আপনাকে নিয়ে হওয়া একটা অটোমেটেড সিদ্ধান্তের কথা ভাবুন: চাকরির পোর্টাল, অ্যাপের ক্রেডিট লিমিট, সোশ্যাল মিডিয়ায় ব্যান। এটা নিয়ে যে চারটা প্রশ্ন করবেন, লিখে ফেলুন।"},
  discuss: [
    {en: "Should banks and government offices in Bangladesh have to explain automated decisions? What would that look like?", bn: "বাংলাদেশের ব্যাংক আর সরকারি অফিসগুলোর জন্য কি অটোমেটেড সিদ্ধান্তের ব্যাখ্যা দেওয়া বাধ্যতামূলক হওয়া উচিত? সেটা দেখতে কেমন হতে পারে?"},
    {en: "Many people earn in cash or mobile money. How could scoring systems avoid treating them unfairly?", bn: "অনেকে নগদে বা মোবাইল ব্যাংকিংয়ে আয় করেন। স্কোরিং সিস্টেম কীভাবে তাঁদের প্রতি অন্যায় এড়াতে পারে?"},
    {en: "If you built a scoring system at work, how would you let people question it?", bn: "কাজের জায়গায় আপনি একটা স্কোরিং সিস্টেম বানালে, মানুষ কীভাবে সেটা নিয়ে প্রশ্ন তুলতে পারত?"}
  ],
  links: [
    {n: "Amnesty: the Dutch childcare benefits scandal", u: "https://www.amnesty.org/en/latest/news/2021/10/xenophobic-machines-dutch-child-benefit-scandal/", d: {en: "The case from this chapter.", bn: "এই অধ্যায়ের ঘটনা।"}}
  ]
};
