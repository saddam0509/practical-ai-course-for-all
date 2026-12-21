/* Chapter 1.6: Give it your files. Part 1, Ask well.
   A freelancer asks about today's exchange rate: training data, web search, files, memory and tools. */
TBYT.chapters[106] = {
  n: 106,
  title: {en: "Give it your files", bn: "আপনার ফাইল দিন"},
  mins: 15,
  screens: [
    {
      type: "scene",
      tag: {en: "Thursday, 3:05 pm", bn: "বৃহস্পতিবার, বিকেল ৩:০৫"},
      h: {en: "\"As of today\"", bn: "\"আজকের হিসেবে\""},
      p: {en: "Tanzila is a freelance designer in Rajshahi. A new client abroad wants a logo and a set of social media templates, and asks for a quote in US dollars by tonight. Tanzila works out that the job is worth 60,000 taka of her time.",
          bn: "তানজিলা রাজশাহীর একজন ফ্রিল্যান্স ডিজাইনার। বিদেশের এক নতুন ক্লায়েন্ট একটা লোগো আর সোশ্যাল মিডিয়ার কয়েকটা টেমপ্লেট চান, আর আজ রাতের মধ্যেই ডলারে দাম জানতে চান। তানজিলার হিসাবে কাজটায় তার ৬০,০০০ টাকার সময় লাগবে।"},
      p2: {en: "She asks her AI chat the obvious question.", bn: "সে তার AI চ্যাটে সোজা প্রশ্নটা করল।"},
      mock: {type: "ai", user: {en: "What's today's US dollar to taka rate?", bn: "আজ ডলারের রেট কত টাকা?"},
        intro: {en: "As of today, 1 US dollar is about 110 Bangladeshi taka. So 60,000 taka is about $545.", bn: "আজকের হিসেবে ১ মার্কিন ডলার প্রায় ১১০ বাংলাদেশি টাকা। তাহলে ৬০,০০০ টাকা মানে প্রায় ৫৪৫ ডলার।"}},
      p3: {en: "\"As of today\" sounds certain. But this chat has no web search turned on. The number came from what the AI learned during training, which ended months or years ago. It can't know today's rate, and it said \"today\" anyway.",
           bn: "\"আজকের হিসেবে\" শুনতে খুব নিশ্চিত। কিন্তু এই চ্যাটে ওয়েব সার্চ চালু নেই। সংখ্যাটা এসেছে ট্রেনিংয়ের সময় AI যা শিখেছিল সেখান থেকে, আর সেই ট্রেনিং থেমেছে কয়েক মাস বা বছর আগে। আজকের রেট জানার কোনো উপায় তার নেই, তবু সে \"আজ\" বলল।"},
      note: {en: "Rates in this story are examples, not real rates for any day.", bn: "এই গল্পের রেটগুলো উদাহরণ, কোনো দিনের আসল রেট না।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "check",
      tag: {en: "Decision 1 of 3 · Checking", bn: "সিদ্ধান্ত ১/৩ · যাচাই করা"},
      h: {en: "Which rate does she use?", bn: "সে কোন রেট ব্যবহার করবে?"},
      p: {en: "The quote has to go out tonight, and the rate decides whether she earns what the job is worth.", bn: "আজ রাতেই দাম পাঠাতে হবে, আর রেটের ওপরই নির্ভর করছে কাজের ন্যায্য টাকাটা সে পাবে কিনা।"},
      q: {en: "What does she do?", bn: "সে কী করবে?"},
      opts: [
        {id: "use", s: 0, t: {en: "Use 110. It said \"as of today\".", bn: "১১০ ধরে নেওয়া। \"আজকের হিসেবে\" তো বলেছেই।"},
         res: {en: "The rate she's actually paid at is quite different, and every quote she sends this month is off.", bn: "যে রেটে সে আসলে টাকা পায় সেটা বেশ আলাদা, তাই এ মাসে পাঠানো প্রতিটা দামই ভুল।"}},
        {id: "sure", s: 20, t: {en: "Ask: \"Are you sure that's today's rate?\"", bn: "জিজ্ঞেস করা: \"তুমি কি নিশ্চিত এটা আজকের রেট?\""},
         res: {en: "\"You're right to check! The rate may be around 112.\" A second guess isn't a check.", bn: "\"যাচাই করাটা ভালো! রেট সম্ভবত ১১২-এর কাছাকাছি।\" দ্বিতীয় আন্দাজ মানে যাচাই না।"}},
        {id: "search", s: 60, t: {en: "Turn on web search, ask again, and use the number it finds.", bn: "ওয়েব সার্চ চালু করে আবার জিজ্ঞেস করা, আর যে সংখ্যা আসে সেটাই নেওয়া।"},
         res: {en: "Much better: a dated number with a link. But it's the mid-market rate from a currency site, not the rate her payment service and bank will give her.", bn: "অনেক ভালো: তারিখ আর লিংকসহ একটা সংখ্যা। তবে এটা একটা কারেন্সি সাইটের মাঝামাঝি রেট, তার পেমেন্ট সার্ভিস বা ব্যাংক যে রেট দেবে সেটা না।"}},
        {id: "source", s: 100, t: {en: "Open her payment service and her bank's own pages for today's rate, and use the rate she'll actually receive.", bn: "আজকের রেট দেখতে তার পেমেন্ট সার্ভিস আর ব্যাংকের নিজের পেজ খোলা, আর যে রেটে সে আসলে টাকা পাবে সেটাই নেওয়া।"},
         res: {en: "Two minutes, two pages, one number she can rely on, because it's the one that lands in her account.", bn: "দুই মিনিট, দুটো পেজ, আর একটা ভরসার সংখ্যা, কারণ এই রেটেই টাকা তার অ্যাকাউন্টে ঢোকে।"}}
      ],
      after: {h: {en: "Know what the AI can see", bn: "জানুন AI আসলে কী দেখতে পায়"}, t: {en: "Without search, AI has no today. With search, it reads someone's page. For money, read the page that pays you.", bn: "সার্চ ছাড়া AI-এর কাছে \"আজ\" বলে কিছু নেই। সার্চ চালু থাকলে সে কারো একটা পেজ পড়ে। টাকার ব্যাপারে সেই পেজটা পড়ুন, যেখান থেকে আপনি আসলে টাকা পান।"}},
      learnH: {en: "\"Today\" is a warning sign", bn: "\"আজ\" শব্দটা একটা সতর্ক সংকেত"},
      learn: [
        {en: "Prices, rates, laws, schedules and news change. If the AI didn't show where it read the answer, treat it as a memory from training.", bn: "দাম, রেট, আইন, শিডিউল আর খবর বদলায়। উত্তরটা কোথায় পড়েছে AI তা না দেখালে ধরে নিন এটা ট্রেনিংয়ের স্মৃতি।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "What the AI can see", bn: "AI কী দেখতে পায়"},
      p: {en: "On its own, the AI only has what it learned in training. Each feature lets it see one more thing. Turn them on for Tanzila's quote.", bn: "নিজে থেকে AI-এর কাছে আছে শুধু ট্রেনিংয়ে শেখা জিনিস। প্রতিটা ফিচার তাকে আরেকটু বেশি দেখায়। তানজিলার দামের জন্য সেগুলো চালু করুন।"},
      w: {
        toggles: [
          {id: "search", t: {en: "Web search", bn: "ওয়েব সার্চ"}, on: false},
          {id: "file", t: {en: "Her invoice file", bn: "তার ইনভয়েসের ফাইল"}, on: false},
          {id: "memory", t: {en: "Memory", bn: "মেমরি"}, on: false},
          {id: "calc", t: {en: "A calculator or code tool", bn: "ক্যালকুলেটর বা কোড টুল"}, on: false}
        ],
        nodes: [
          {t: {en: "Answers from training data that stopped months or years ago", bn: "কয়েক মাস বা বছর আগে থেমে যাওয়া ট্রেনিং ডেটা থেকে উত্তর"}, k: "bad", unless: "search"},
          {t: {en: "Reads today's pages and links to them, so she can open them", bn: "আজকের পেজ পড়ে আর লিংক দেয়, যাতে সে নিজে খুলে দেখতে পারে"}, k: "good", need: "search"},
          {t: {en: "Has never seen her past jobs, so it guesses \"typical\" design fees", bn: "তার আগের কাজ কখনো দেখেনি, তাই \"সাধারণত\" ডিজাইনের ফি কত হয় তা আন্দাজ করে"}, k: "warn", unless: "file"},
          {t: {en: "Reads her last eight invoices: hours, fees and how long each job took", bn: "তার শেষ আটটা ইনভয়েস পড়ে: ঘণ্টা, ফি, আর কোন কাজে কত সময় লেগেছে"}, k: "good", need: "file"},
          {t: {en: "Every new chat starts from zero: \"I'm a freelancer in Rajshahi...\" again", bn: "প্রতিটা নতুন চ্যাট শূন্য থেকে শুরু: আবার \"আমি রাজশাহীর একজন ফ্রিল্যান্সার...\""}, k: "warn", unless: "memory"},
          {t: {en: "Remembers she quotes in US dollars and adds a buffer for fees", bn: "মনে রাখে সে ডলারে দাম বলে আর ফি-এর জন্য একটু বাড়তি রাখে"}, k: "good", need: "memory"},
          {t: {en: "Divides in its head and gets a number slightly off", bn: "মনে মনে ভাগ করে, আর সংখ্যা একটু এদিক-ওদিক হয়ে যায়"}, k: "bad", unless: "calc"},
          {t: {en: "Runs the division with a tool and shows the working", bn: "টুল দিয়ে ভাগ করে আর হিসাব দেখায়"}, k: "good", need: "calc"},
          {t: {en: "A quote built on her own data, today's rate and correct maths", bn: "তার নিজের ডেটা, আজকের রেট আর ঠিকঠাক হিসাবের ওপর দাঁড়ানো একটা দাম"}, k: "good", need: ["search", "file", "memory", "calc"]}
        ],
        base: {en: "Each feature lets AI see more, and each one still needs checking: pages can be wrong, files are only what you upload, memory can keep the wrong thing.", bn: "প্রতিটা ফিচার AI-কে আরও বেশি দেখায়, আর প্রতিটাই যাচাই চায়: পেজ ভুল হতে পারে, ফাইল মানে শুধু যেটা আপলোড করেছেন, আর মেমরি ভুল জিনিসও মনে রাখতে পারে।"},
        notes: [
          {id: "search", t: {en: "Search answers are only as good as the page found. Open the link and check the date.", bn: "সার্চের উত্তর ততটাই ভালো, যতটা ভালো সেই পেজ। লিংক খুলে তারিখটা দেখুন।"}},
          {id: "file", t: {en: "Upload only what the task needs. A file you upload goes to the AI provider, like anything you type.", bn: "শুধু কাজে লাগে এমন ফাইল দিন। আপলোড করা ফাইল AI কোম্পানির কাছে যায়, টাইপ করা লেখার মতোই।"}},
          {id: "memory", t: {en: "Look at what it remembers now and then. Correct or delete anything wrong or private.", bn: "মাঝে মাঝে দেখুন সে কী মনে রেখেছে। ভুল বা ব্যক্তিগত কিছু থাকলে ঠিক করুন বা মুছে দিন।"}},
          {id: "calc", t: {en: "For any sum that matters, ask it to calculate with a tool, or do it yourself.", bn: "জরুরি যেকোনো হিসাব টুল দিয়ে করাতে বলুন, নাহয় নিজে করুন।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Before you trust an answer, ask yourself what the AI could actually see when it wrote it.", bn: "উত্তরে ভরসা করার আগে নিজেকে জিজ্ঞেস করুন: লেখার সময় AI আসলে কী কী দেখতে পাচ্ছিল?"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "protect",
      tag: {en: "Decision 2 of 3 · Protecting", bn: "সিদ্ধান্ত ২/৩ · সুরক্ষা"},
      h: {en: "Which files go in?", bn: "কোন ফাইল দেবেন?"},
      p: {en: "Tanzila wants the AI to help price the job from her own history. Mark what she should upload.", bn: "তানজিলা চায় AI তার নিজের কাজের হিস্ট্রি দেখে দাম ঠিক করতে সাহায্য করুক। কোনগুলো আপলোড করা উচিত, বেছে নিন।"},
      on: {en: "Upload", bn: "আপলোড"}, off: {en: "Keep out", bn: "বাইরে রাখুন"}, onIcon: "⬆", offIcon: "✕",
      doneBtn: {en: "Upload these", bn: "এগুলো আপলোড করুন"},
      resH: {en: "What you shared", bn: "আপনি যা দিলেন"},
      items: [
        {k: "yes", t: {en: "Her invoice list: dates, job type, hours, fees (client names removed)", bn: "তার ইনভয়েসের তালিকা: তারিখ, কাজের ধরন, ঘণ্টা, ফি (ক্লায়েন্টের নাম বাদে)"}, why: {en: "Exactly what's needed to price by past work.", bn: "আগের কাজ দেখে দাম ঠিক করতে ঠিক এটাই লাগে।"}},
        {k: "yes", t: {en: "The new client's brief", bn: "নতুন ক্লায়েন্টের ব্রিফ"}, why: {en: "The AI needs the scope to estimate hours.", bn: "কত ঘণ্টা লাগবে আন্দাজ করতে কাজের স্কোপ জানা লাগে।"}},
        {k: "yes", t: {en: "Her own rate card", bn: "তার নিজের রেট কার্ড"}, why: {en: "Her rates, in her words.", bn: "তার রেট, তার নিজের ভাষায়।"}},
        {k: "no", t: {en: "A screenshot of her bank app, with the account number showing", bn: "ব্যাংক অ্যাপের স্ক্রিনশট, অ্যাকাউন্ট নম্বরসহ"}, why: {en: "The rate is on the bank's public page. The account number helps nobody here.", bn: "রেট তো ব্যাংকের পাবলিক পেজেই আছে। অ্যাকাউন্ট নম্বর এখানে কারো কোনো কাজে লাগে না।"}},
        {k: "no", t: {en: "A past client's brief, marked confidential", bn: "আগের এক ক্লায়েন্টের ব্রিফ, \"গোপনীয়\" লেখা"}, why: {en: "Not hers to share. Her invoice already says how long that job took.", bn: "এটা শেয়ার করার অধিকার তার নেই। ওই কাজে কত সময় লেগেছিল, সেটা তার ইনভয়েসেই আছে।"}},
        {k: "no", t: {en: "A photo of her NID, \"so the AI knows who she is\"", bn: "এনআইডির ছবি, \"যাতে AI জানে সে কে\""}, why: {en: "No pricing task needs an ID card.", bn: "দাম ঠিক করতে কোনো আইডি কার্ড লাগে না।"}}
      ],
      good: {en: "Her own work data went in, and nothing that belongs to her clients or her bank account.", bn: "গেল তার নিজের কাজের ডেটা, ক্লায়েন্টের বা ব্যাংক অ্যাকাউন্টের কিছু না।"},
      miss: {en: "She left out something the AI needed, so it went back to guessing.", bn: "AI-এর দরকারি একটা জিনিস বাদ পড়ল, তাই সে আবার আন্দাজে ফিরে গেল।"},
      over: {en: "Something private or confidential went into the chat with no benefit.", bn: "কোনো লাভ ছাড়াই ব্যক্তিগত বা গোপন জিনিস চ্যাটে চলে গেল।"},
      learnH: {en: "Share what the task needs", bn: "যতটুকু লাগে, ততটুকুই দিন"},
      learn: [
        {en: "Ask: would the answer be worse without this file? If not, keep it out.", bn: "নিজেকে জিজ্ঞেস করুন: এই ফাইল না দিলে কি উত্তর খারাপ হবে? না হলে বাইরে রাখুন।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "decide",
      tag: {en: "Decision 3 of 3 · Deciding", bn: "সিদ্ধান্ত ৩/৩ · সিদ্ধান্ত নেওয়া"},
      h: {en: "The number in the quote", bn: "দামের সংখ্যা"},
      p: {en: "With the real rate, her invoices and a calculator, the AI shows that 60,000 taka comes to about $493 today. Payment fees and a falling rate could both eat into it before the money arrives.", bn: "আসল রেট, ইনভয়েস আর ক্যালকুলেটর দিয়ে AI দেখায়, ৬০,০০০ টাকা আজ প্রায় ৪৯৩ ডলার। টাকা হাতে আসার আগে পেমেন্টের ফি আর রেট কমে যাওয়া, দুটোই এখান থেকে কিছু কেটে নিতে পারে।"},
      q: {en: "What does she quote?", bn: "সে কত দাম বলবে?"},
      opts: [
        {id: "ai", s: 0, t: {en: "Ask the AI for \"the market rate for a logo\" and quote that.", bn: "AI-কে \"লোগোর বাজারদর\" জিজ্ঞেস করে সেটাই বলে দেওয়া।"},
         res: {en: "It says \"$1,500 to $5,000 for a professional logo\", a range from no source about nobody's work. The client never replies.", bn: "সে বলে \"প্রফেশনাল লোগোর জন্য ১,৫০০ থেকে ৫,০০০ ডলার\", কোনো সোর্স ছাড়া, কারো আসল কাজের ভিত্তিতে না। ক্লায়েন্ট আর উত্তরই দেন না।"}},
        {id: "old", s: 20, t: {en: "$450, the same as her last job, so she doesn't lose the client.", bn: "৪৫০ ডলার, আগের কাজের মতোই, যাতে ক্লায়েন্ট হাতছাড়া না হয়।"},
         res: {en: "This job is bigger. After fees, she works for less than her own floor.", bn: "এই কাজটা বড়। ফি কাটার পর সে নিজের সবচেয়ে কম দামের চেয়েও কমে কাজ করে।"}},
        {id: "exact", s: 40, t: {en: "$493, exactly 60,000 taka at today's rate.", bn: "৪৯৩ ডলার, আজকের রেটে ঠিক ৬০,০০০ টাকা।"},
         res: {en: "Correct today. By the time the money lands, fees and the rate have taken a few thousand taka.", bn: "আজকের হিসেবে ঠিক। কিন্তু টাকা আসতে আসতে ফি আর রেট মিলে কয়েক হাজার টাকা কেটে নেয়।"}},
        {id: "buffer", s: 100, t: {en: "$520: today's rate, plus fees and a little room for the rate moving. The quote says USD and who pays the transfer fees.", bn: "৫২০ ডলার: আজকের রেট, সাথে ফি আর রেট ওঠানামার জন্য একটু জায়গা। দামের সাথে লেখা থাকে যে দাম ডলারে, আর ট্রান্সফার ফি কে দেবেন।"},
         res: {en: "The client accepts. When the money arrives, she has a little over 60,000 taka, as planned.", bn: "ক্লায়েন্ট রাজি। টাকা এলে তার হাতে থাকে ৬০,০০০ টাকার একটু বেশি, ঠিক যেমন প্ল্যান ছিল।"}}
      ],
      after: {h: {en: "The AI did the maths; she made the call", bn: "হিসাব করল AI, সিদ্ধান্ত নিল সে"}, t: {en: "Facts from the right sources, maths from a tool, and the judgement about risk and price from the person who carries it.", bn: "ঠিক সোর্স থেকে তথ্য, টুল দিয়ে হিসাব, আর ঝুঁকি আর দামের বিচারটা সেই মানুষের, দায়টা যার।"}},
      learnH: {en: "Ranges without sources", bn: "সোর্স ছাড়া একটা রেঞ্জ"},
      learn: [
        {en: "\"The market rate is...\" with no source is a guess dressed as a fact. Her own invoices are better data than any average.", bn: "সোর্স ছাড়া \"বাজারদর হলো...\" মানে ডেটার জামা পরা আন্দাজ। যেকোনো গড়ের চেয়ে তার নিজের ইনভয়েস অনেক ভালো ডেটা।"}
      ]
    },
    {
      type: "outcome",
      h: {en: "How the quote went", bn: "দামের প্রস্তাব কেমন গেল"},
      p: {en: "This is what your three choices led to.", bn: "আপনার তিনটা সিদ্ধান্তের ফল এই।"},
      events: [
        {when: {en: "Thursday evening", bn: "বৃহস্পতিবার সন্ধ্যা"}, choice: "d1", good: ["source"], texts: {
          use: {en: "She priced the job, and two others that week, with a rate that was simply out of date.", bn: "সে এই কাজ আর সে সপ্তাহের আরও দুটো কাজের দাম ঠিক করল এমন রেটে, যেটা আসলে পুরোনো।"},
          sure: {en: "A second guessed number. She noticed only when the payment arrived.", bn: "আরেকটা আন্দাজের সংখ্যা। টাকা আসার পরেই সে ব্যাপারটা টের পেল।"},
          search: {en: "Close, but the rate she was paid at was lower than the one she used.", bn: "কাছাকাছি, তবে যে রেটে টাকা পেল সেটা তার ধরা রেটের চেয়ে কম।"},
          source: {en: "She used the rate her own payment service showed that day.", bn: "সেদিন তার নিজের পেমেন্ট সার্ভিস যে রেট দেখাল, সেটাই নিল।"}
        }},
        {when: {en: "Thursday night", bn: "বৃহস্পতিবার রাত"}, pick: "p1",
         good: {en: "The estimate matched her past jobs, and nothing private sat in the chat.", bn: "আন্দাজটা তার আগের কাজের সাথে মিলল, আর চ্যাটে ব্যক্তিগত কিছু থাকল না।"},
         bad: {en: "Either the estimate was a guess, or her account number and a client's confidential brief now sit in a chat log.", bn: "হয় আন্দাজটা ভাসা ভাসা, নয়তো তার অ্যাকাউন্ট নম্বর আর এক ক্লায়েন্টের গোপন ব্রিফ এখন চ্যাটের হিস্ট্রিতে।"}},
        {when: {en: "Two weeks later", bn: "দুই সপ্তাহ পরে"}, choice: "d2", good: ["buffer"], texts: {
          ai: {en: "No reply from the client, and no idea why.", bn: "ক্লায়েন্টের কোনো উত্তর নেই, কেন তাও জানা নেই।"},
          old: {en: "She finished the job and earned less per hour than ever.", bn: "কাজ শেষ করল, কিন্তু ঘণ্টাপ্রতি আয় হলো সবচেয়ে কম।"},
          exact: {en: "About 57,000 taka arrived for a 60,000-taka job.", bn: "৬০,০০০ টাকার কাজে এল প্রায় ৫৭,০০০ টাকা।"},
          buffer: {en: "The money arrived, slightly above her 60,000-taka target.", bn: "টাকা এল, তার ৬০,০০০ টাকার লক্ষ্যের একটু ওপরে।"}
        }}
      ],
      trust: {h: {en: "Tanzila's trust in her own numbers", bn: "নিজের হিসাবের ওপর তানজিলার ভরসা"}, l: [
        {en: "Low. She's not sure which numbers to believe any more.", bn: "কম। কোন সংখ্যা বিশ্বাস করবে, এখন আর বুঝতে পারে না।"},
        {en: "Fair. She checks the rate but guesses the rest.", bn: "মোটামুটি। রেটটা যাচাই করে, বাকিটা আন্দাজে।"},
        {en: "High. She has a pricing routine she can repeat for every client.", bn: "বেশি। প্রতিটা ক্লায়েন্টের দাম ঠিক করার একটা নিজস্ব পদ্ধতি এখন তার আছে।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "For anything that changes (rates, prices, news), check that the AI searched, and open the source.", bn: "যা বদলায় (রেট, দাম, খবর), সেখানে দেখুন AI সার্চ করেছে কিনা, আর সোর্সটা খুলুন।"},
    {en: "For money, use the number from the source that actually pays you.", bn: "টাকার ব্যাপারে সেই সোর্সের সংখ্যা নিন, যেখান থেকে আপনি আসলে টাকা পান।"},
    {en: "Upload your own data when it helps, and keep out what isn't yours or isn't needed.", bn: "কাজে লাগলে নিজের ডেটা দিন, আর যা আপনার না বা লাগে না সেটা বাইরে রাখুন।"},
    {en: "Let a tool do the maths, and check it once.", bn: "হিসাবটা টুলকে করতে দিন, আর একবার মিলিয়ে নিন।"}
  ],
  tryIt: {en: "Ask your AI chat about something that changed this week, once with search off and once with it on. Compare the answers, then open the source it gives and check the date.",
          bn: "এ সপ্তাহে বদলেছে এমন কিছু নিয়ে আপনার AI চ্যাটে জিজ্ঞেস করুন, একবার সার্চ বন্ধ রেখে, একবার চালু করে। উত্তর দুটো মিলিয়ে দেখুন, তারপর যে সোর্স দেয় সেটা খুলে তারিখ দেখুন।"},
  discuss: [
    {en: "Which AI features (search, files, memory, tools) do you have, and do you know when each is on?", bn: "আপনার AI-তে কোন কোন ফিচার আছে (সার্চ, ফাইল, মেমরি, টুল), আর কখন কোনটা চালু থাকে, জানেন কি?"},
    {en: "What should never go into a memory feature?", bn: "মেমরিতে কী কখনোই যাওয়া উচিত না?"},
    {en: "Where else does \"today\" hide in an AI answer?", bn: "AI-এর উত্তরে আর কোথায় কোথায় \"আজ\" লুকিয়ে থাকে?"}
  ],
  links: [
    {n: "Bangladesh Bank: exchange rates", u: "https://www.bb.org.bd/en/index.php/econdata/exchangerate", d: {en: "The central bank's official rates.", bn: "কেন্দ্রীয় ব্যাংকের অফিশিয়াল রেট।"}},
    {n: "OpenAI: ChatGPT search", u: "https://help.openai.com/en/articles/9237897-chatgpt-search", d: {en: "How search works in ChatGPT and how to see its sources.", bn: "ChatGPT-তে সার্চ কীভাবে কাজ করে আর সোর্স কীভাবে দেখবেন।"}},
    {n: "OpenAI: what is memory", u: "https://help.openai.com/en/articles/8983136-what-is-memory", d: {en: "What memory keeps, and how to see, edit or turn it off.", bn: "মেমরি কী মনে রাখে, আর কীভাবে দেখবেন, বদলাবেন বা বন্ধ করবেন।"}},
    {n: "Google: Gemini Apps Privacy Hub", u: "https://support.google.com/gemini/answer/13594961", d: {en: "What happens to the files and chats you give Gemini.", bn: "Gemini-কে দেওয়া ফাইল আর চ্যাটের কী হয়।"}}
  ]
};
