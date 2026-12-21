/* Chapter 3.3: What the AI can see. Part 3, Build with control, section "Context".
   Code stays in English in both languages. Edit the words freely; keep the structure. */
TBYT.chapters[303] = {
  n: 303,
  title: {en: "What the AI can see", bn: "AI কী দেখতে পায়"},
  mins: 18,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 3, Monday 11:40 am", bn: "৩য় সপ্তাহ, সোমবার সকাল ১১:৪০"},
      h: {en: "The cart page is blank", bn: "কার্ট পেজ ফাঁকা"},
      p: {en: "After Sifat's last change, the cart page in the React dashboard shows nothing. The browser console has a red error. Joy leans over: \"Just tell the agent it's broken.\"",
          bn: "সিফাতের শেষ পরিবর্তনের পর React ড্যাশবোর্ডের কার্ট পেজে কিছুই দেখাচ্ছে না। ব্রাউজারের কনসোলে লাল একটা এরর। জয় পাশ থেকে বলল: \"এজেন্টকে শুধু বলো যে নষ্ট হয়ে গেছে।\""},
      side: {type: "term", title: {en: "Browser console", bn: "ব্রাউজার কনসোল"}, lines: [
        {t: "Uncaught TypeError: Cannot read properties of undefined (reading 'map')", k: "err"},
        {t: "    at CartPage (CartPage.tsx:24:31)", k: "dim"},
        {t: "    at renderWithHooks (react-dom.development.js:16305:18)", k: "dim"}
      ]},
      p2: {en: "An AI model sees only what reaches it: your words, the files you or your tool attach, and nothing else. It can't see your screen, your browser or what you changed this morning unless you show it.",
           bn: "AI মডেল শুধু সেটুকুই দেখে যা তার কাছে পৌঁছায়: আপনার কথা, আপনি বা আপনার টুল যে ফাইল জুড়ে দেয়, আর কিছু না। আপনি না দেখালে সে আপনার স্ক্রিন, ব্রাউজার বা আজ সকালে কী বদলেছেন, কিছুই দেখে না।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "ask",
      tag: {en: "Decision 1 of 3 · Ask", bn: "সিদ্ধান্ত ১/৩ · প্রশ্ন"},
      h: {en: "What does Sifat give the agent?", bn: "সিফাত এজেন্টকে কী দেবে?"},
      p: {en: "His agent can read files in the project if he lets it. What goes into the first message decides how good the first answer is.",
          bn: "অনুমতি দিলে তার এজেন্ট প্রজেক্টের ফাইল পড়তে পারে। প্রথম মেসেজে কী যায়, তার ওপরই প্রথম উত্তরের মান নির্ভর করে।"},
      q: {en: "What's his first message?", bn: "তার প্রথম মেসেজ কী হবে?"},
      opts: [
        {id: "broken", s: 0, t: {en: "\"The cart page is broken, fix it.\"", bn: "\"কার্ট পেজ নষ্ট, ঠিক করো।\""},
         res: {en: "The agent guesses. It rewrites the cart's CSS, adds a loading spinner and changes three files. The error is still there.",
               bn: "এজেন্ট আন্দাজ করে। কার্টের CSS নতুন করে লেখে, একটা লোডিং স্পিনার যোগ করে, তিনটা ফাইল বদলায়। এররটা রয়েই যায়।"}},
        {id: "whole", s: 30, t: {en: "\"Read the whole project and find the bug.\"", bn: "\"পুরো প্রজেক্ট পড়ো আর বাগটা খুঁজে বের করো।\""},
         res: {en: "The agent reads 140 files, runs out of room, and its answer is about a different page. Half his daily quota is gone.",
               bn: "এজেন্ট ১৪০টা ফাইল পড়ে, জায়গা ফুরিয়ে যায়, আর উত্তর আসে অন্য একটা পেজ নিয়ে। দৈনিক কোটার অর্ধেক শেষ।"}},
        {id: "shot", s: 20, t: {en: "A screenshot of the blank page.", bn: "ফাঁকা পেজের একটা স্ক্রিনশট।"},
         res: {en: "A picture of nothing. The agent asks what the console says.", bn: "কিছুই না-এর একটা ছবি। এজেন্ট জিজ্ঞেস করে কনসোলে কী লেখা।"}},
        {id: "exact", s: 100, t: {en: "The exact error with its stack trace, CartPage.tsx and useCart.ts, what he expected to see, and his last change.", bn: "হুবহু এরর আর তার স্ট্যাক ট্রেস, CartPage.tsx আর useCart.ts, সে কী দেখবে আশা করেছিল, আর তার শেষ পরিবর্তন।"},
         res: {en: "The agent points to line 24: items has no value while the cart loads, because his change removed the default empty list. One-line fix.",
               bn: "এজেন্ট দেখিয়ে দেয় লাইন ২৪: কার্ট লোড হওয়ার সময় items-এর কোনো মান থাকে না, কারণ তার পরিবর্তনে ডিফল্ট খালি তালিকাটা মুছে গেছে। এক লাইনের ফিক্স।"}}
      ],
      after: {h: {en: "The fix", bn: "ফিক্স"}, t: {en: "const { items = [] } = useCart();", bn: "const { items = [] } = useCart();"}},
      learnH: {en: "The four things a bug report needs", bn: "বাগ রিপোর্টে যে চারটা জিনিস লাগে"},
      learn: [
        {en: "The exact error, copied as text. Where it happens, as file and line. What you expected. What changed just before.", bn: "হুবহু এরর, লেখা হিসেবে কপি করা। কোথায় ঘটছে, ফাইল আর লাইনসহ। আপনি কী আশা করেছিলেন। ঠিক আগে কী বদলেছেন।"},
        {en: "That's the same report a senior developer would want. AI just reads it faster.", bn: "একজন সিনিয়র ডেভেলপারও ঠিক এই রিপোর্টই চাইতেন। AI শুধু দ্রুত পড়ে।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "A context window is a small desk", bn: "কনটেক্সট উইন্ডো একটা ছোট টেবিল"},
      p: {en: "Everything the model reads has to fit on one desk at once. Turn on the two habits and see what lands on it.", bn: "মডেল যা পড়ে, সব একসাথে একটা টেবিলে আঁটতে হয়। দুটো অভ্যাস চালু করে দেখুন টেবিলে কী ওঠে।"},
      w: {
        toggles: [
          {id: "exact", t: {en: "Paste the exact error", bn: "হুবহু এরর পেস্ট"}, on: false},
          {id: "few", t: {en: "Attach only related files", bn: "শুধু সংশ্লিষ্ট ফাইল জুড়ে দেওয়া"}, on: false}
        ],
        nodes: [
          {t: {en: "Your message", bn: "আপনার মেসেজ"}, d: {en: "\"The cart page is broken.\"", bn: "\"কার্ট পেজ নষ্ট।\""}, unless: "exact"},
          {t: {en: "Your message, with evidence", bn: "প্রমাণসহ আপনার মেসেজ"}, d: {en: "TypeError … reading 'map' at CartPage.tsx:24", bn: "TypeError … reading 'map' at CartPage.tsx:24"}, k: "good", need: "exact"},
          {t: {en: "140 files, 210,000 tokens", bn: "১৪০টা ফাইল, ২,১০,০০০ টোকেন"}, d: {en: "Tests, styles, old migrations, a lock file. The two files that matter are somewhere in the middle, where models pay the least attention.", bn: "টেস্ট, স্টাইল, পুরোনো মাইগ্রেশন, একটা লক ফাইল। দরকারি দুটো ফাইল মাঝখানে কোথাও, যেখানে মডেল সবচেয়ে কম মনোযোগ দেয়।"}, k: "bad", unless: "few"},
          {t: {en: "2 files, 1,900 tokens", bn: "২টা ফাইল, ১,৯০০ টোকেন"}, d: {en: "CartPage.tsx and useCart.ts. Nothing to get lost in.", bn: "CartPage.tsx আর useCart.ts। হারিয়ে যাওয়ার কিছু নেই।"}, k: "good", need: "few"},
          {t: {en: "Answer: a guess", bn: "উত্তর: আন্দাজ"}, d: {en: "Without the error, the model fills the gap with the most common cart bugs.", bn: "এরর ছাড়া মডেল ফাঁকটা ভরে সবচেয়ে সাধারণ কার্ট-বাগ দিয়ে।"}, k: "bad", unless: "exact"},
          {t: {en: "Answer: line 24", bn: "উত্তর: লাইন ২৪"}, d: {en: "The error names the line; the file shows why.", bn: "এরর লাইনটা বলে দেয়; ফাইল দেখায় কেন।"}, k: "good", need: "exact"}
        ],
        base: {en: "More context isn't better context. The model needs the right pages open, not the whole library.", bn: "বেশি কনটেক্সট মানেই ভালো কনটেক্সট না। মডেলের দরকার ঠিক পাতাগুলো খোলা, পুরো লাইব্রেরি না।"},
        notes: [
          {id: "exact", t: {en: "Copy errors as text, never retype them. One wrong character sends the model somewhere else.", bn: "এরর লেখা হিসেবে কপি করুন, নিজে টাইপ করবেন না। একটা ভুল অক্ষর মডেলকে অন্য দিকে নিয়ে যায়।"}},
          {id: "few", t: {en: "Research on long inputs finds models use information at the start and end better than in the middle.", bn: "লম্বা ইনপুট নিয়ে গবেষণায় দেখা গেছে, মডেল মাঝখানের চেয়ে শুরু আর শেষের তথ্য ভালো ব্যবহার করে।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Agents can read files on their own, but they choose by guessing. You choosing first saves tokens and mistakes.", bn: "এজেন্ট নিজেই ফাইল পড়তে পারে, কিন্তু বাছাই করে আন্দাজে। আপনি আগে বেছে দিলে টোকেন আর ভুল দুটোই বাঁচে।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "ask",
      tag: {en: "Decision 2 of 3 · Ask", bn: "সিদ্ধান্ত ২/৩ · প্রশ্ন"},
      h: {en: "Pack the context", bn: "কনটেক্সট গুছিয়ে দিন"},
      p: {en: "A second bug: the cart total is wrong when a discount code is used. Tap each thing Sifat should attach for the agent.",
          bn: "দ্বিতীয় বাগ: ডিসকাউন্ট কোড দিলে কার্টের মোট টাকা ভুল আসে। এজেন্টের জন্য সিফাতের যা যা জুড়ে দেওয়া উচিত, সেগুলোতে চাপুন।"},
      on: {en: "Attach", bn: "জুড়ুন"}, off: {en: "Leave out", bn: "বাদ"}, onIcon: "📎", offIcon: "·",
      doneBtn: {en: "Send to the agent", bn: "এজেন্টকে পাঠান"},
      resH: {en: "Your context, compared with Tania apu's", bn: "আপনার কনটেক্সট, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "cartTotal.ts, the function that applies discounts", bn: "cartTotal.ts, যে ফাংশন ডিসকাউন্ট বসায়"}, why: {en: "Where the bug most likely lives.", bn: "বাগটা সম্ভবত এখানেই।"}},
        {k: "yes", t: {en: "One failing example: 3 items, code EID10, expected ৳1,350, got ৳1,215", bn: "একটা ফেইল উদাহরণ: ৩টা জিনিস, কোড EID10, প্রত্যাশিত ৳১,৩৫০, এসেছে ৳১,২১৫"}, why: {en: "Expected and actual numbers turn a vague bug into a checkable one.", bn: "প্রত্যাশিত আর আসল সংখ্যা অস্পষ্ট বাগকে যাচাইযোগ্য বানায়।"}},
        {k: "yes", t: {en: "The discount rule from the spec: \"10% off, once per order\"", bn: "স্পেক থেকে ডিসকাউন্টের নিয়ম: \"১০% ছাড়, প্রতি অর্ডারে একবার\""}, why: {en: "Without the rule, the agent can't know which number is right.", bn: "নিয়ম ছাড়া এজেন্ট জানতে পারবে না কোন সংখ্যা ঠিক।"}},
        {k: "no", t: {en: ".env with the database password", bn: "ডেটাবেস পাসওয়ার্ডসহ .env"}, why: {en: "Has nothing to do with the bug, and must never leave your laptop.", bn: "বাগের সাথে এর কোনো সম্পর্ক নেই, আর এটা কখনো ল্যাপটপের বাইরে যাবে না।"}},
        {k: "no", t: {en: "package-lock.json (9,000 lines)", bn: "package-lock.json (৯,০০০ লাইন)"}, why: {en: "Thousands of tokens about dependency versions. Not this bug.", bn: "ডিপেনডেন্সির ভার্সন নিয়ে হাজার হাজার টোকেন। এই বাগের সাথে সম্পর্ক নেই।"}},
        {k: "no", t: {en: "The whole web/src folder", bn: "পুরো web/src ফোল্ডার"}, why: {en: "Buries the one file that matters.", bn: "দরকারি একটা ফাইলকে চাপা দিয়ে দেয়।"}},
        {k: "no", t: {en: "A screenshot of the cart page", bn: "কার্ট পেজের একটা স্ক্রিনশট"}, why: {en: "The numbers are already in your example, as text.", bn: "সংখ্যাগুলো আপনার উদাহরণেই আছে, লেখা হিসেবে।"}}
      ],
      good: {en: "Three pieces, under 2,000 tokens. The agent finds that the 10% is taken off twice: once in the cart and again at checkout.", bn: "তিনটা অংশ, ২,০০০ টোকেনের কম। এজেন্ট ধরে ফেলে যে ১০% দুবার কাটা হচ্ছে: একবার কার্টে, আরেকবার চেকআউটে।"},
      miss: {en: "Something important was left out. The agent asks for it, or worse, guesses.", bn: "জরুরি কিছু বাদ পড়েছে। এজেন্ট সেটা চায়, অথবা আরও খারাপ, আন্দাজ করে।"},
      over: {en: "You attached things that don't help, and at least one that should never be sent.", bn: "এমন জিনিস জুড়েছেন যা কাজে আসে না, আর অন্তত একটা যা কখনো পাঠানো উচিত না।"},
      learnH: {en: "Rule of thumb", bn: "সহজ নিয়ম"},
      learn: [
        {en: "Attach the code that runs, one example that fails, and the rule that says what's right.", bn: "যে কোড চলে, একটা ফেইল উদাহরণ, আর কোনটা ঠিক তা বলে দেওয়া নিয়ম, এই তিনটে জুড়ুন।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "protect",
      tag: {en: "Decision 3 of 3 · Protect", bn: "সিদ্ধান্ত ৩/৩ · সুরক্ষা"},
      h: {en: "\"Allow reading .env?\"", bn: "\".env পড়ার অনুমতি দেবেন?\""},
      p: {en: "Later, the agent is fixing a database connection error. It asks for permission.",
          bn: "পরে এজেন্ট একটা ডেটাবেস কানেকশন এরর ঠিক করছে। সে পারমিশন চায়।"},
      mock: {type: "ai", name: {en: "Coding agent", bn: "কোডিং এজেন্ট"}, user: {en: "Fix the database connection error.", bn: "ডেটাবেস কানেকশনের এররটা ঠিক করো।"},
        intro: {en: "To understand the configuration I need to read .env. Allow? [Yes] [Yes, always] [No]", bn: "কনফিগারেশন বুঝতে আমার .env পড়া দরকার। অনুমতি দেবেন? [হ্যাঁ] [হ্যাঁ, সবসময়] [না]"}},
      q: {en: "What does Sifat do?", bn: "সিফাত কী করবে?"},
      opts: [
        {id: "always", s: 0, t: {en: "\"Yes, always.\" It's just config.", bn: "\"হ্যাঁ, সবসময়।\" এটা তো শুধু কনফিগ।"},
         res: {en: "The production database password, the bKash merchant secret and the SMS key are now in the provider's logs, and will be sent again in every later request.",
               bn: "প্রোডাকশন ডেটাবেসের পাসওয়ার্ড, বিকাশ মার্চেন্টের সিক্রেট আর SMS key এখন প্রোভাইডারের লগে, আর পরের প্রতিটা রিকোয়েস্টে আবার যাবে।"}},
        {id: "once", s: 20, t: {en: "\"Yes\" just this once.", bn: "শুধু এবারের জন্য \"হ্যাঁ\"।"},
         res: {en: "Once is enough. Every secret in the file has left the laptop.", bn: "একবারই যথেষ্ট। ফাইলের প্রতিটা সিক্রেট ল্যাপটপের বাইরে চলে গেছে।"}},
        {id: "example", s: 100, t: {en: "\"No.\" Then give it .env.example: the same variable names with fake values, and the error message.", bn: "\"না।\" তারপর দেবে .env.example: একই ভেরিয়েবলের নাম, ডামি মানসহ, আর এরর মেসেজটা।"},
         res: {en: "The agent sees DB_HOST=localhost and DB_PORT=5432 in the example, and the error says port 5433. The typo is in his real .env, which he fixes himself.",
               bn: "এজেন্ট উদাহরণে দেখে DB_HOST=localhost আর DB_PORT=5432, অথচ এরর বলছে পোর্ট 5433। টাইপোটা তার আসল .env-এ, যা সে নিজেই ঠিক করে।"}},
        {id: "delete", s: 30, t: {en: "Delete .env so the agent can't read it.", bn: ".env মুছে দেবে, যাতে এজেন্ট পড়তে না পারে।"},
         res: {en: "Now nothing runs at all, and he has to ask Tania apu for every key again.", bn: "এখন কিছুই চলে না, আর প্রতিটা key আবার তানিয়া আপুর কাছে চাইতে হবে।"}}
      ],
      after: {h: {en: "In the agent's settings", bn: "এজেন্টের সেটিংসে"}, t: {en: "Sifat adds .env and *.pem to the agent's ignore list, so it won't even ask next time.", bn: "সিফাত .env আর *.pem এজেন্টের ইগনোর তালিকায় যোগ করে, যাতে পরের বার সে জিজ্ঞেসও না করে।"}},
      learnH: {en: "Names, not values", bn: "মান না, নাম"},
      learn: [
        {en: "An agent almost never needs a secret's value. It needs the name of the variable and the error.", bn: "এজেন্টের প্রায় কখনো সিক্রেটের মান লাগে না। তার দরকার ভেরিয়েবলের নাম আর এররটা।"},
        {en: "\"Always allow\" buttons are convenient, and they're how secrets leak.", bn: "\"সবসময় অনুমতি\" বোতাম সুবিধাজনক, আর এভাবেই সিক্রেট ফাঁস হয়।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Build a good bug report in three commands", bn: "তিন কমান্ডে একটা ভালো বাগ রিপোর্ট"},
      p: {en: "Run these in any project of yours. They collect the error, the recent change, and a safe copy of your config.",
          bn: "আপনার যেকোনো প্রজেক্টে এগুলো চালান। এরা এরর, সাম্প্রতিক পরিবর্তন, আর কনফিগের একটা নিরাপদ কপি জোগাড় করে।"},
      mock: {type: "term", title: {en: "terminal", bn: "terminal"}, lines: [
        {t: {en: "# 1. Save the full error as text", bn: "# 1. Save the full error as text"}, k: "dim"},
        {t: "npm test 2>&1 | tee error.log", k: "cmd"},
        {t: {en: "# 2. What changed since the last commit?", bn: "# 2. What changed since the last commit?"}, k: "dim"},
        {t: "git diff --stat && git diff > change.diff", k: "cmd"},
        {t: {en: "# 3. A safe copy of .env: names only, values removed", bn: "# 3. A safe copy of .env: names only, values removed"}, k: "dim"},
        {t: "sed 's/=.*/=/' .env > .env.example", k: "cmd"},
        {t: "DB_HOST=\nDB_PORT=\nBKASH_SECRET=", k: "ok"}
      ]},
      p2: {en: "Now write the message: one line of what you expected, then error.log, change.diff and the one or two files the error names. Compare the answer with what you get from \"it's broken\".",
           bn: "এবার মেসেজ লিখুন: আপনি কী আশা করেছিলেন তার এক লাইন, তারপর error.log, change.diff আর এরর যে এক-দুটো ফাইলের নাম বলছে সেগুলো। \"নষ্ট হয়ে গেছে\" লিখে যা পান, তার সাথে উত্তরটা মিলিয়ে দেখুন।"},
      note: {en: "Commit .env.example. Never commit .env. Check that .gitignore lists it.", bn: ".env.example কমিট করুন। .env কখনো না। .gitignore-এ এটা আছে কিনা দেখে নিন।"}
    },
    {
      type: "outcome",
      h: {en: "End of the week", bn: "সপ্তাহের শেষে"},
      p: {en: "Three bugs, one week. Tania apu looks at how each one went.", bn: "তিনটা বাগ, এক সপ্তাহ। প্রতিটা কেমন গেল, তানিয়া আপু দেখেন।"},
      events: [
        {when: {en: "Monday", bn: "সোমবার"}, choice: "d1", good: ["exact"], texts: {
          broken: {en: "Three files changed, the bug still there. Tania apu reverts all of it.", bn: "তিনটা ফাইল বদলেছে, বাগ রয়েই গেছে। তানিয়া আপু সব রিভার্ট করেন।"},
          whole: {en: "Fixed by evening, after half the day's quota and an unrelated change he had to undo.", bn: "সন্ধ্যার মধ্যে ঠিক হলো, অর্ধেক দিনের কোটা আর একটা অপ্রাসঙ্গিক পরিবর্তন ফেরানোর পর।"},
          shot: {en: "A long back-and-forth before the agent got the real error. Fixed after lunch.", bn: "এজেন্ট আসল এরর পাওয়ার আগে অনেক আসা-যাওয়া। দুপুরের পরে ঠিক হলো।"},
          exact: {en: "Fixed in five minutes, with a test so it can't come back.", bn: "পাঁচ মিনিটে ঠিক, সাথে একটা টেস্ট, যাতে আর ফিরে না আসে।"}
        }},
        {when: {en: "Wednesday", bn: "বুধবার"}, pick: "p1",
         good: {en: "The discount bug is fixed before Eid orders start. Customers pay the right price.", bn: "ঈদের অর্ডার শুরুর আগেই ডিসকাউন্ট বাগ ঠিক। কাস্টমাররা সঠিক দাম দেন।"},
         bad: {en: "The first fix was wrong because the agent didn't have the rule. Two customers were undercharged before it was caught.", bn: "নিয়ম না থাকায় প্রথম ফিক্স ভুল ছিল। ধরা পড়ার আগে দুজন কাস্টমারের কাছ থেকে কম টাকা নেওয়া হয়েছে।"}},
        {when: {en: "Thursday", bn: "বৃহস্পতিবার"}, choice: "d2", good: ["example"], texts: {
          always: {en: "Tania apu has to rotate the database password, the bKash secret and the SMS key on a Thursday night.", bn: "বৃহস্পতিবার রাতে তানিয়া আপুকে ডেটাবেস পাসওয়ার্ড, বিকাশ সিক্রেট আর SMS key বদলাতে হয়।"},
          once: {en: "The keys are rotated as a precaution. Two hours of the team's evening.", bn: "সাবধানতার জন্য কিগুলো বদলানো হয়। টিমের দুই ঘণ্টার সন্ধ্যা।"},
          example: {en: "The port typo was fixed, no secret left the laptop, and .env.example is now in the repo for everyone.", bn: "পোর্টের টাইপো ঠিক হলো, কোনো সিক্রেট ল্যাপটপ ছাড়েনি, আর .env.example এখন সবার জন্য রিপোতে।"},
          delete: {en: "Half a day lost collecting keys again.", bn: "আবার key জোগাড় করতে অর্ধেক দিন গেল।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in Sifat", bn: "সিফাতের ওপর তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. His agent sessions make more work than they save.", bn: "কম। তার এজেন্ট সেশন যত কাজ বাঁচায়, তার চেয়ে বেশি বাড়ায়।"},
        {en: "Growing. Good bug reports, careless with permissions.", bn: "বাড়ছে। ভালো বাগ রিপোর্ট, পারমিশনের ব্যাপারে অসতর্ক।"},
        {en: "High. She forwards his bug reports to the team as examples.", bn: "বেশি। তার বাগ রিপোর্ট তিনি উদাহরণ হিসেবে টিমকে পাঠান।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Give the exact error as text, the file and line, what you expected and what changed.", bn: "হুবহু এরর লেখা হিসেবে দিন, ফাইল আর লাইন, আপনি কী আশা করেছিলেন আর কী বদলেছে।"},
    {en: "Attach the code that runs, one failing example and the rule. Leave the rest out.", bn: "যে কোড চলে, একটা ফেইল উদাহরণ আর নিয়মটা জুড়ুন। বাকিটা বাদ।"},
    {en: "Agents get variable names from .env.example, never values from .env.", bn: "এজেন্ট ভেরিয়েবলের নাম পায় .env.example থেকে, .env থেকে মান কখনো না।"},
    {en: "Say no to \"always allow\" for files that hold secrets.", bn: "সিক্রেট আছে এমন ফাইলের জন্য \"সবসময় অনুমতি\"-তে না বলুন।"}
  ],
  tryIt: {en: "Next time something breaks, write the four-part report before you open any AI tool: error, location, expected, last change. Often you'll spot the bug while writing it.",
          bn: "এরপর কিছু নষ্ট হলে, কোনো AI টুল খোলার আগে চার অংশের রিপোর্টটা লিখুন: এরর, জায়গা, প্রত্যাশা, শেষ পরিবর্তন। প্রায়ই লিখতে লিখতেই বাগটা চোখে পড়বে।"},
  discuss: [
    {en: "Why might an agent that reads the whole project give a worse answer than one that reads two files?", bn: "পুরো প্রজেক্ট পড়া এজেন্ট কেন দুই ফাইল পড়া এজেন্টের চেয়ে খারাপ উত্তর দিতে পারে?"},
    {en: "Which files in your projects should an agent never be allowed to read?", bn: "আপনার প্রজেক্টের কোন ফাইলগুলো পড়ার অনুমতি এজেন্টকে কখনো দেওয়া উচিত না?"},
    {en: "Is a screenshot ever better than text when asking AI about a bug?", bn: "বাগ নিয়ে AI-কে জিজ্ঞেস করার সময় কখনো কি স্ক্রিনশট লেখার চেয়ে ভালো?"}
  ],
  links: [
    {n: "How to create a minimal, reproducible example", u: "https://stackoverflow.com/help/minimal-reproducible-example", d: {en: "The classic guide to a good bug report.", bn: "ভালো বাগ রিপোর্ট লেখার পুরোনো, প্রমাণিত গাইড।"}},
    {n: "MDN: JavaScript error reference", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors", d: {en: "What common JavaScript errors mean.", bn: "সাধারণ JavaScript এররগুলোর মানে।"}},
    {n: "git diff", u: "https://git-scm.com/docs/git-diff", d: {en: "See exactly what changed.", bn: "ঠিক কী বদলেছে, দেখুন।"}},
    {n: "The Twelve-Factor App: Config", u: "https://12factor.net/config", d: {en: "Why config and secrets live in the environment, not the code.", bn: "কেন কনফিগ আর সিক্রেট কোডে না, এনভায়রনমেন্টে থাকে।"}},
    {n: "Lost in the Middle (research paper)", u: "https://arxiv.org/abs/2307.03172", d: {en: "How models use information at different places in long inputs.", bn: "লম্বা ইনপুটের বিভিন্ন জায়গার তথ্য মডেল কীভাবে ব্যবহার করে।"}}
  ]
};
