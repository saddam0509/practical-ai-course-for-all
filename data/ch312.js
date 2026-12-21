/* Chapter 3.12: The agent that read everything. Part 3. Code stays in English in both languages. */
TBYT.chapters[312] = {
  n: 312,
  title: {en: "The agent that read everything", bn: "যে এজেন্ট সব পড়ে ফেলেছিল"},
  mins: 15,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 6, Thursday 9:05 am", bn: "৬ষ্ঠ সপ্তাহ, বৃহস্পতিবার সকাল ৯:০৫"},
      h: {en: "Four minutes to find one function", bn: "একটা ফাংশন খুঁজতে চার মিনিট"},
      p: {en: "Sifat asks the agent a small question: where is the receipt printed? It starts searching the whole repo.",
          bn: "সিফাত এজেন্টকে একটা ছোট প্রশ্ন করে: রসিদ কোথায় ছাপা হয়? সে পুরো রিপো খুঁজতে শুরু করে।"},
      side: {type: "term", title: "agent", lines: [
        {t: "Reading node_modules/… (31,204 files)", k: "dim"},
        {t: "Reading web/build/static/js/main.8f3a1c.js (2.1 MB)", k: "dim"},
        {t: "Reading exports/orders-2026-11.csv (48,000 rows)", k: "warn"},
        {t: "Reading archive/old-api-v1/…", k: "dim"},
        {t: "Daily limit: 71% used", k: "err"}
      ]},
      p2: {en: "The answer was in one file, api/src/receipts/print.ts. The agent also read a month of customer orders, with names and phone numbers.",
           bn: "উত্তরটা ছিল একটা ফাইলে, api/src/receipts/print.ts। এজেন্ট এক মাসের কাস্টমারের অর্ডারও পড়ে ফেলেছে, নাম আর ফোন নম্বরসহ।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "budget",
      tag: {en: "Decision 1 of 3 · Budget", bn: "সিদ্ধান্ত ১/৩ · বাজেট"},
      h: {en: "Stop the waste", bn: "অপচয় থামান"},
      p: {en: "This happens every morning. What's the lasting fix?", bn: "প্রতিদিন সকালে এটা হয়। স্থায়ী ফিক্স কী?"},
      q: {en: "Pick the fix.", bn: "ফিক্সটা বাছুন।"},
      opts: [
        {id: "zip", s: 0, t: {en: "Paste the whole repo into the chat each morning so it doesn't need to search.", bn: "প্রতিদিন সকালে পুরো রিপো চ্যাটে পেস্ট করা, যাতে খুঁজতে না হয়।"},
         res: {en: "It doesn't fit, and the parts that do fit include the customer export.", bn: "পুরোটা ধরেই না, আর যেটুকু ধরে তার মধ্যে কাস্টমারের এক্সপোর্টও আছে।"}},
        {id: "tell", s: 30, t: {en: "Type \"don't read big folders\" at the start of each chat.", bn: "প্রতিটা চ্যাটের শুরুতে লেখা \"বড় ফোল্ডার পড়বে না\"।"},
         res: {en: "It helps when he remembers. Joy and Mitu never do.", bn: "মনে থাকলে কাজে লাগে। জয় আর মিতুর কখনো মনে থাকে না।"}},
        {id: "ignore", s: 100, t: {en: "Add the noise to the ignore files the agent reads, and a short code map to AGENTS.md. Commit both.", bn: "এজেন্ট যে ইগনোর ফাইল পড়ে সেখানে অপ্রয়োজনীয় সব যোগ করা, আর AGENTS.md-তে একটা ছোট কোড ম্যাপ। দুটোই কমিট করা।"},
         res: {en: "The next search takes 6 seconds and reads 3 files. It works the same for everyone on the team.", bn: "পরের খোঁজে লাগে ৬ সেকেন্ড, পড়ে ৩টা ফাইল। টিমের সবার জন্য একইভাবে কাজ করে।"}},
        {id: "bigger", s: 20, t: {en: "Pay for a bigger plan with a higher limit.", bn: "বেশি সীমার বড় প্ল্যান কেনা।"},
         res: {en: "The limit lasts longer. The agent still reads customer data, and searches are still slow.", bn: "সীমা বেশিক্ষণ টেকে। এজেন্ট এখনো কাস্টমারের ডেটা পড়ে, আর খোঁজও ধীরই থাকে।"}}
      ],
      after: {h: {en: "Write it once, in the repo", bn: "একবার লিখুন, রিপোতে"}, t: {en: "Rules that live in files work for every chat and every person. Rules you type each morning work only when you remember.", bn: "ফাইলে থাকা নিয়ম প্রতিটা চ্যাট আর প্রতিটা মানুষের জন্য কাজ করে। প্রতিদিন সকালে টাইপ করা নিয়ম কাজ করে শুধু যখন মনে থাকে।"}},
      learnH: {en: "Why agents over-read", bn: "এজেন্ট কেন বেশি পড়ে"},
      learn: [
        {en: "An agent doesn't know your project's layout. Without a map, searching everything is its safest guess.", bn: "এজেন্ট আপনার প্রজেক্টের গঠন জানে না। ম্যাপ ছাড়া সবকিছু খোঁজাই তার সবচেয়ে নিরাপদ আন্দাজ।"},
        {en: "Most tools respect .gitignore. Some also read their own ignore file, such as .cursorignore or .aiderignore. Check your tool's docs.", bn: "বেশিরভাগ টুল .gitignore মানে। কিছু টুল নিজস্ব ইগনোর ফাইলও পড়ে, যেমন .cursorignore বা .aiderignore। আপনার টুলের ডকুমেন্টেশন দেখুন।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "The same question, three setups", bn: "একই প্রশ্ন, তিন রকম সেটআপ"},
      p: {en: "Turn on each piece and ask again: where is the receipt printed?", bn: "প্রতিটা অংশ চালু করে আবার জিজ্ঞেস করুন: রসিদ কোথায় ছাপা হয়?"},
      w: {
        toggles: [
          {id: "ignore", t: {en: "Ignore file", bn: "ইগনোর ফাইল"}, on: false},
          {id: "map", t: {en: "Code map in AGENTS.md", bn: "AGENTS.md-তে কোড ম্যাপ"}, on: false}
        ],
        nodes: [
          {t: {en: "Search starts", bn: "খোঁজ শুরু"}, d: {en: "\"receipt\" appears in 4,100 places.", bn: "\"receipt\" শব্দটা আছে ৪,১০০ জায়গায়।"}},
          {t: {en: "Reads libraries, build output and old code", bn: "লাইব্রেরি, বিল্ড আউটপুট আর পুরোনো কোড পড়া"}, d: {en: "Most matches are in code nobody on the team wrote.", bn: "বেশিরভাগ মিল এমন কোডে, যা টিমের কেউ লেখেনি।"}, k: "bad", unless: "ignore"},
          {t: {en: "Reads the customer export", bn: "কাস্টমারের এক্সপোর্ট পড়া"}, d: {en: "48,000 rows with phone numbers go to the AI provider.", bn: "ফোন নম্বরসহ ৪৮,০০০ রো যায় AI প্রোভাইডারের কাছে।"}, k: "bad", unless: "ignore"},
          {t: {en: "Only team code is searched", bn: "শুধু টিমের কোড খোঁজা হয়"}, d: {en: "11 matches left.", bn: "বাকি থাকে ১১টা মিল।"}, k: "good", need: "ignore"},
          {t: {en: "Opens five candidates to compare", bn: "তুলনার জন্য পাঁচটা সম্ভাব্য ফাইল খোলা"}, d: {en: "Reasonable, but slow.", bn: "যুক্তিসঙ্গত, তবে ধীর।"}, k: "warn", unless: "map"},
          {t: {en: "The map says: receipts live in api/src/receipts", bn: "ম্যাপ বলে: রসিদ থাকে api/src/receipts-এ"}, d: {en: "Goes straight there.", bn: "সোজা সেখানে যায়।"}, k: "good", need: "map"},
          {t: {en: "Answer in 6 seconds, 3 files read", bn: "৬ সেকেন্ডে উত্তর, ৩টা ফাইল পড়া"}, k: "good", need: ["ignore", "map"]}
        ],
        base: {en: "The agent didn't get smarter. It was told where not to look, and where to look first.", bn: "এজেন্ট বেশি বুদ্ধিমান হয়নি। তাকে বলা হয়েছে কোথায় দেখবে না, আর আগে কোথায় দেখবে।"},
        notes: [
          {id: "ignore", t: {en: "An ignore file changes what the agent reads by default. It is not a lock, as you'll see.", bn: "ইগনোর ফাইল বদলায় এজেন্ট স্বাভাবিকভাবে কী পড়বে। এটা তালা না, একটু পরেই দেখবেন।"}},
          {id: "map", t: {en: "A code map is ten lines: which folder holds what, and the commands to run tests.", bn: "কোড ম্যাপ দশ লাইনের: কোন ফোল্ডারে কী আছে, আর টেস্ট চালানোর কমান্ড।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Everything an agent reads is sent to the model provider, and counts against your limit. Less reading is cheaper, faster and safer.", bn: "এজেন্ট যা পড়ে সবই মডেল প্রোভাইডারের কাছে যায়, আর আপনার সীমা থেকে কাটা হয়। কম পড়া মানে সস্তা, দ্রুত আর নিরাপদ।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "protect",
      tag: {en: "Decision 2 of 3 · Protect", bn: "সিদ্ধান্ত ২/৩ · সুরক্ষা"},
      h: {en: "What goes in the ignore file?", bn: "ইগনোর ফাইলে কী যাবে?"},
      p: {en: "Tap each path the agent should skip by default.", bn: "যে পাথগুলো এজেন্টের স্বাভাবিকভাবে এড়িয়ে যাওয়া উচিত, সেগুলোতে চাপুন।"},
      on: {en: "Ignore", bn: "এড়াও"}, off: {en: "Keep", bn: "রাখো"}, onIcon: "🚫", offIcon: "·",
      doneBtn: {en: "Save the ignore file", bn: "ইগনোর ফাইল সেভ করুন"},
      resH: {en: "Your list, compared with Tania apu's", bn: "আপনার তালিকা, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "node_modules/", bn: "node_modules/"}, why: {en: "Other people's code. Thousands of files the agent never needs to search.", bn: "অন্যদের কোড। হাজার হাজার ফাইল, যা এজেন্টের কখনো খোঁজার দরকার নেই।"}},
        {k: "yes", t: {en: "web/build/ and other build output", bn: "web/build/ আর অন্যান্য বিল্ড আউটপুট"}, why: {en: "Generated from your source. Reading it twice wastes tokens and confuses search.", bn: "আপনার সোর্স থেকেই তৈরি। দুবার পড়লে টোকেন নষ্ট হয় আর খোঁজ গুলিয়ে যায়।"}},
        {k: "yes", t: {en: "exports/ (customer order files)", bn: "exports/ (কাস্টমারের অর্ডারের ফাইল)"}, why: {en: "Personal data. It should not be in the repo at all, but until it's moved, keep the agent out.", bn: "ব্যক্তিগত ডেটা। রিপোতেই থাকা উচিত না, তবে সরানো পর্যন্ত এজেন্টকে দূরে রাখুন।"}},
        {k: "yes", t: {en: ".env and .env.*", bn: ".env আর .env.*"}, why: {en: "Secrets. Keep .env.example readable instead.", bn: "সিক্রেট। বরং .env.example পড়ার মতো রাখুন।"}},
        {k: "no", t: {en: "api/src/ and web/src/", bn: "api/src/ আর web/src/"}, why: {en: "Your code. That's what the agent is for.", bn: "আপনার কোড। এজেন্ট তো এর জন্যই।"}},
        {k: "no", t: {en: "docs/specs/", bn: "docs/specs/"}, why: {en: "The specs tell the agent what to build.", bn: "স্পেক এজেন্টকে বলে কী বানাতে হবে।"}},
        {k: "no", t: {en: "package.json and the lockfile", bn: "package.json আর লকফাইল"}, why: {en: "Small, and they tell the agent which library versions you use.", bn: "ছোট, আর এজেন্টকে জানায় আপনি কোন লাইব্রেরির কোন ভার্সন ব্যবহার করেন।"}}
      ],
      good: {en: "Noise and private data out, everything the agent needs in.", bn: "অপ্রয়োজনীয় আর ব্যক্তিগত ডেটা বাইরে, এজেন্টের যা দরকার সব ভেতরে।"},
      miss: {en: "Something noisy or private is still in the agent's default view.", bn: "অপ্রয়োজনীয় বা ব্যক্তিগত কিছু এখনো এজেন্টের স্বাভাবিক দৃষ্টিতে আছে।"},
      over: {en: "You hid something the agent needs, like your source code or the versions you use.", bn: "আপনি এমন কিছু লুকিয়েছেন যা এজেন্টের দরকার, যেমন সোর্স কোড বা ভার্সনের তথ্য।"},
      learnH: {en: "A good rule of thumb", bn: "একটা কাজের নিয়ম"},
      learn: [
        {en: "If a file is generated, downloaded or personal, the agent probably shouldn't read it by default.", bn: "যে ফাইল তৈরি করা, ডাউনলোড করা বা ব্যক্তিগত, সম্ভবত এজেন্টের সেটা স্বাভাবিকভাবে পড়া উচিত না।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "protect",
      tag: {en: "Decision 3 of 3 · Protect", bn: "সিদ্ধান্ত ৩/৩ · সুরক্ষা"},
      h: {en: "\"It's ignored, so it's safe\"", bn: "\"ইগনোর করা আছে, তাই নিরাপদ\""},
      p: {en: "Joy says the customer export is fine now: it's in the ignore file. Then he asks the agent, \"How many orders did we get in November?\" and it offers to open exports/orders-2026-11.csv.", bn: "জয় বলে কাস্টমারের এক্সপোর্ট এখন ঠিক আছে: ইগনোর ফাইলে আছে। তারপর সে এজেন্টকে জিজ্ঞেস করে, \"নভেম্বরে কতগুলো অর্ডার পেয়েছি?\" আর এজেন্ট exports/orders-2026-11.csv খুলতে চায়।"},
      q: {en: "What's the real fix?", bn: "আসল ফিক্স কী?"},
      opts: [
        {id: "trust", s: 0, t: {en: "Nothing. The ignore file handles it.", bn: "কিছুই না। ইগনোর ফাইলই সামলাবে।"},
         res: {en: "An ignore file stops the agent searching a path. Many tools still open a file when someone asks for it by name.", bn: "ইগনোর ফাইল এজেন্টকে একটা পাথে খুঁজতে দেয় না। অনেক টুল তবুও ফাইল খোলে, যখন কেউ নাম ধরে চায়।"}},
        {id: "move", s: 100, t: {en: "Move customer exports out of the repo to the shared drive with access control, and remove them from git. Keep the ignore line as a second layer.", bn: "কাস্টমারের এক্সপোর্ট রিপো থেকে সরিয়ে অনুমতি-নিয়ন্ত্রিত শেয়ার্ড ড্রাইভে নেওয়া, আর git থেকেও মুছে ফেলা। দ্বিতীয় স্তর হিসেবে ইগনোরের লাইনটা রাখা।"},
         res: {en: "The agent can't read what isn't there. Counting orders now goes through a database query that returns only numbers.", bn: "যা নেই, এজেন্ট তা পড়তে পারে না। অর্ডার গোনা এখন হয় এমন ডেটাবেস কোয়েরিতে, যা শুধু সংখ্যা ফেরত দেয়।"}},
        {id: "two", s: 30, t: {en: "Add the path to a second ignore file too.", bn: "পাথটা আরেকটা ইগনোর ফাইলেও যোগ করা।"},
         res: {en: "Two signs saying \"please don't\". The file is still in the repo, and in every clone.", bn: "\"দয়া করে না\" লেখা দুটো সাইনবোর্ড। ফাইলটা এখনো রিপোতে, আর প্রতিটা ক্লোনে।"}},
        {id: "zip", s: 40, t: {en: "Put the export in a password-protected zip inside the repo.", bn: "এক্সপোর্টটা রিপোর ভেতরে পাসওয়ার্ড দেওয়া zip-এ রাখা।"},
         res: {en: "Better than plain text, but customer data still lives in git, and the password ends up in the team chat.", bn: "সাধারণ লেখার চেয়ে ভালো, কিন্তু কাস্টমারের ডেটা তবুও git-এ থাকে, আর পাসওয়ার্ড চলে যায় টিমের চ্যাটে।"}}
      ],
      after: {h: {en: "Ignore is a filter, not a lock", bn: "ইগনোর হলো ছাঁকনি, তালা না"}, t: {en: "Personal data and secrets don't belong in a repo an agent works in. Remove them; then the ignore file is just a safety net.", bn: "ব্যক্তিগত ডেটা আর সিক্রেট key এমন রিপোতে থাকা উচিত না যেখানে এজেন্ট কাজ করে। সরিয়ে ফেলুন; তখন ইগনোর ফাইল শুধু একটা নিরাপত্তা জাল।"}},
      learnH: {en: "Git remembers", bn: "Git মনে রাখে"},
      learn: [
        {en: "Deleting a file in a new commit doesn't remove it from history. If personal data was ever pushed, ask a senior how to clean the history, and tell whoever is responsible for data protection.", bn: "নতুন কমিটে ফাইল মুছলে ইতিহাস থেকে মোছে না। ব্যক্তিগত ডেটা কখনো পুশ হয়ে থাকলে ইতিহাস কীভাবে পরিষ্কার করবেন তা সিনিয়রকে জিজ্ঞেস করুন, আর ডেটা সুরক্ষার দায়িত্বে যিনি আছেন তাকে জানান।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "An ignore file and a ten-line map", bn: "একটা ইগনোর ফাইল আর দশ লাইনের ম্যাপ"},
      p: {en: "Add these to a project you work on. Use the ignore file name your tool supports; .gitignore covers most of it for most tools.",
          bn: "আপনার কোনো প্রজেক্টে এগুলো যোগ করুন। আপনার টুল যে ইগনোর ফাইলের নাম সমর্থন করে তা ব্যবহার করুন; বেশিরভাগ টুলে .gitignore দিয়েই বেশিরভাগ কাজ হয়।"},
      mock: {type: "two",
        a: {type: "code", file: ".gitignore", start: 1, lines: [
          "node_modules/",
          "build/",
          "dist/",
          "coverage/",
          ".env",
          ".env.*",
          "!.env.example",
          "exports/",
          "*.sqlite"
        ]},
        b: {type: "code", file: "AGENTS.md (code map)", start: 1, lines: [
          "## Where things live",
          "- api/src/orders     order logic, totals, loyalty",
          "- api/src/receipts   receipt printing",
          "- api/openapi.yaml   the API contract (source of truth)",
          "- web/src            React dashboard",
          "- app/lib            Flutter app",
          "## Commands",
          "- npm test -w api    run API tests",
          "- npm run gen:clients   regenerate typed clients",
          "## Never read: exports/, .env"
        ]}
      },
      p2: {en: "Then ask the agent the same question as Sifat. Count how many files it reads before and after.",
           bn: "তারপর এজেন্টকে সিফাতের প্রশ্নটাই করুন। আগে আর পরে কয়টা ফাইল পড়ে, গুনে দেখুন।"},
      note: {en: "Keep the map short and true. A wrong map is worse than none.", bn: "ম্যাপটা ছোট আর সঠিক রাখুন। ভুল ম্যাপ, ম্যাপ না থাকার চেয়েও খারাপ।"}
    },
    {
      type: "outcome",
      h: {en: "The next Monday", bn: "পরের সোমবার"},
      p: {en: "The whole team starts the week with the new files.", bn: "পুরো টিম নতুন ফাইলগুলো নিয়ে সপ্তাহ শুরু করে।"},
      events: [
        {when: {en: "Thursday", bn: "বৃহস্পতিবার"}, choice: "d1", good: ["ignore"], texts: {
          zip: {en: "Pasting the repo failed every morning. Customer data went along with it.", bn: "রিপো পেস্ট করা প্রতিদিন ফেইল হলো। সাথে চলে গেল কাস্টমারের ডেটা।"},
          tell: {en: "Sifat's chats were quick. Joy's and Mitu's still read everything.", bn: "সিফাতের চ্যাট দ্রুত হলো। জয় আর মিতুরগুলো এখনো সব পড়ে।"},
          ignore: {en: "Searches dropped from minutes to seconds, for everyone.", bn: "সবার জন্য খোঁজ মিনিট থেকে নেমে এল সেকেন্ডে।"},
          bigger: {en: "A bigger bill, the same slow searches.", bn: "বড় বিল, একই ধীর খোঁজ।"}
        }},
        {when: {en: "Friday", bn: "শুক্রবার"}, pick: "p1",
         good: {en: "The agent now reads only the team's code and specs.", bn: "এজেন্ট এখন পড়ে শুধু টিমের কোড আর স্পেক।"},
         bad: {en: "The ignore file either let noise through or hid what the agent needs.", bn: "ইগনোর ফাইল হয় অপ্রয়োজনীয় জিনিস ঢুকতে দিল, নয়তো দরকারি জিনিস লুকাল।"}},
        {when: {en: "Monday", bn: "সোমবার"}, choice: "d2", good: ["move"], texts: {
          trust: {en: "Joy's question sent a month of customer orders to the AI provider.", bn: "জয়ের প্রশ্নে এক মাসের কাস্টমারের অর্ডার চলে গেল AI প্রোভাইডারের কাছে।"},
          move: {en: "No customer files in the repo. Order counts come from a query that returns numbers only.", bn: "রিপোতে কোনো কাস্টমারের ফাইল নেই। অর্ডারের সংখ্যা আসে এমন কোয়েরি থেকে, যা শুধু সংখ্যা দেয়।"},
          two: {en: "Two ignore files, one export still in every clone.", bn: "দুটো ইগনোর ফাইল, একটা এক্সপোর্ট এখনো প্রতিটা ক্লোনে।"},
          zip: {en: "The zip password is pinned in the team chat.", bn: "zip-এর পাসওয়ার্ড টিমের চ্যাটে পিন করা।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in the team's setup", bn: "টিমের সেটআপে তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. Customer data leaks into chats.", bn: "কম। কাস্টমারের ডেটা চ্যাটে ফাঁস হয়।"},
        {en: "Fair. Fast, but data still sits in git.", bn: "মোটামুটি। দ্রুত, কিন্তু ডেটা এখনো git-এ।"},
        {en: "High. Fast, and nothing private to read.", bn: "বেশি। দ্রুত, আর পড়ার মতো কিছু ব্যক্তিগত নেই।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Keep libraries, build output, secrets and personal data out of the agent's default view.", bn: "লাইব্রেরি, বিল্ড আউটপুট, সিক্রেট key আর ব্যক্তিগত ডেটা এজেন্টের স্বাভাবিক দৃষ্টির বাইরে রাখুন।"},
    {en: "Write a ten-line code map in AGENTS.md: where things live and how to test.", bn: "AGENTS.md-তে দশ লাইনের কোড ম্যাপ লিখুন: কী কোথায় আছে আর কীভাবে টেস্ট করবেন।"},
    {en: "Treat ignore files as a filter, not a lock.", bn: "ইগনোর ফাইলকে ছাঁকনি ভাবুন, তালা না।"},
    {en: "Personal data doesn't belong in the repo. Move it out.", bn: "ব্যক্তিগত ডেটা রিপোতে থাকার কথা না। সরিয়ে ফেলুন।"}
  ],
  tryIt: {en: "Add an ignore file and a code map to one of your projects. Ask the same question before and after, and count the files read.",
          bn: "আপনার একটা প্রজেক্টে ইগনোর ফাইল আর কোড ম্যাপ যোগ করুন। আগে আর পরে একই প্রশ্ন করে পড়া ফাইলগুলো গুনুন।"},
  discuss: [
    {en: "What personal data is in your repos today, maybe in test fixtures or old exports?", bn: "আজ আপনার রিপোতে কী কী ব্যক্তিগত ডেটা আছে, হয়তো টেস্ট ফিক্সচার বা পুরোনো এক্সপোর্টে?"},
    {en: "Who keeps the code map true when folders move?", bn: "ফোল্ডার সরলে কোড ম্যাপ সঠিক রাখবে কে?"},
    {en: "How would you count orders for the agent without showing it any customer?", bn: "কোনো কাস্টমারের তথ্য না দেখিয়ে এজেন্টের জন্য অর্ডার কীভাবে গুনবেন?"}
  ],
  links: [
    {n: "gitignore", u: "https://git-scm.com/docs/gitignore", d: {en: "Official docs for ignore patterns.", bn: "ইগনোর প্যাটার্নের অফিসিয়াল ডকুমেন্টেশন।"}},
    {n: "Aider: options, including .aiderignore", u: "https://aider.chat/docs/config/options.html", d: {en: "How one coding tool keeps files away from its AI.", bn: "একটা কোডিং টুল কীভাবে তার AI থেকে ফাইল দূরে রাখে।"}},
    {n: "GitHub: removing sensitive data", u: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository", d: {en: "What to do when private data was pushed.", bn: "ব্যক্তিগত ডেটা পুশ হয়ে গেলে কী করবেন।"}},
    {n: "AGENTS.md", u: "https://agents.md/", d: {en: "The shared format for agent instructions.", bn: "এজেন্টের ইনস্ট্রাকশনের জন্য সর্বজনীন ফরম্যাট।"}}
  ]
};
