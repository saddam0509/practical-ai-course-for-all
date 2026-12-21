/* Chapter 3.19: It works on my machine. Part 3. Code stays in English in both languages. */
TBYT.chapters[319] = {
  n: 319,
  title: {en: "It works on my machine", bn: "আমার মেশিনে তো চলে"},
  mins: 16,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 10, Sunday 10:00 am", bn: "১০ম সপ্তাহ, রবিবার সকাল ১০টা"},
      h: {en: "Mitu's first morning on the API", bn: "API-তে মিতুর প্রথম সকাল"},
      p: {en: "Mitu is moving from the dashboard to help with the API. She clones the repo, runs npm install and npm start. It crashes before it prints a single line.",
          bn: "মিতু ড্যাশবোর্ড থেকে API-তে সাহায্য করতে আসছে। সে রিপো ক্লোন করে, npm install আর npm start চালায়। একটা লাইনও প্রিন্ট করার আগে ক্র্যাশ।"},
      side: {type: "term", title: "Mitu's laptop", lines: [
        {t: "$ npm start", k: "cmd"},
        {t: "src/orders/list.js:18", k: "dim"},
        {t: "TypeError: orders.toSorted is not a function", k: "err"}
      ]},
      p2: {en: "Sifat runs the same commit on his laptop. It works. \"It works on my machine\" is true, and it doesn't help Mitu at all.",
           bn: "সিফাত নিজের ল্যাপটপে একই কমিট চালায়। চলে। \"আমার মেশিনে তো চলে\" কথাটা সত্য, কিন্তু মিতুর কোনো কাজে আসে না।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "check",
      tag: {en: "Decision 1 of 3 · Check", bn: "সিদ্ধান্ত ১/৩ · যাচাই"},
      h: {en: "Same code, different result", bn: "একই কোড, আলাদা ফল"},
      p: {en: "The code is identical. Something else isn't.", bn: "কোড হুবহু এক। অন্য কিছু এক না।"},
      q: {en: "What does Sifat do first?", bn: "সিফাত প্রথমে কী করবে?"},
      opts: [
        {id: "compare", s: 100, t: {en: "Compare the two machines: node -v on both. Then pin the version in the repo so everyone uses the same one.", bn: "দুটো মেশিন মিলিয়ে দেখা: দুটোতেই node -v। তারপর রিপোতে ভার্সন বেঁধে দেওয়া যাতে সবাই একই ব্যবহার করে।"},
         res: {en: "Sifat has Node 22. Mitu has Node 18, and toSorted() only arrived in Node 20. A file named .nvmrc fixes it for everyone.", bn: "সিফাতের Node 22। মিতুর Node 18, আর toSorted() এসেছে Node 20-এ। .nvmrc নামে একটা ফাইল সবার জন্য এটা ঠিক করে।"}},
        {id: "rewrite", s: 40, t: {en: "Ask the agent to rewrite the code without toSorted().", bn: "এজেন্টকে toSorted() ছাড়া কোড আবার লিখতে বলা।"},
         res: {en: "This crash goes away. The next difference between the two laptops is still waiting.", bn: "এই ক্র্যাশ চলে যায়। দুই ল্যাপটপের পরের পার্থক্যটা এখনো অপেক্ষা করছে।"}},
        {id: "reinstall", s: 20, t: {en: "Delete node_modules on Mitu's laptop and reinstall.", bn: "মিতুর ল্যাপটপে node_modules মুছে আবার ইনস্টল।"},
         res: {en: "Ten minutes later, the same error.", bn: "দশ মিনিট পরে, একই ভুল।"}},
        {id: "mine", s: 0, t: {en: "\"Use my laptop for now, I'll look at it later.\"", bn: "\"আপাতত আমার ল্যাপটপ ব্যবহার করো, পরে দেখব।\""},
         res: {en: "Now two people share one laptop, and the problem waits for the next person who joins.", bn: "এখন দুজন একটা ল্যাপটপ ভাগ করে, আর সমস্যাটা পরের নতুন মানুষের জন্য অপেক্ষা করে।"}}
      ],
      after: {h: {en: "Find the difference", bn: "পার্থক্যটা খুঁজুন"}, t: {en: "When the same code behaves differently, list what differs: runtime version, package versions, environment variables, time zone, operating system, data.", bn: "একই কোড আলাদা আচরণ করলে, কী কী আলাদা তার তালিকা করুন: রানটাইম ভার্সন, প্যাকেজের ভার্সন, এনভায়রনমেন্ট ভেরিয়েবল, টাইম জোন, অপারেটিং সিস্টেম, ডেটা।"}},
      learnH: {en: "Agents have this problem too", bn: "এজেন্টেরও এই সমস্যা আছে"},
      learn: [
        {en: "An AI writes code for whatever Node it learned about. Tell it your version in AGENTS.md, and pin it in the repo.", bn: "AI যে Node সম্পর্কে শিখেছে, সেটার জন্য কোড লেখে। AGENTS.md-এ আপনার ভার্সন বলুন, আর রিপোতে বেঁধে দিন।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Four things that differ between machines", bn: "মেশিনে মেশিনে চারটা পার্থক্য"},
      p: {en: "Turn on each fix and see which differences disappear.", bn: "প্রতিটা ফিক্স চালু করে দেখুন কোন পার্থক্যগুলো মিলিয়ে যায়।"},
      w: {
        toggles: [
          {id: "node", t: {en: ".nvmrc and \"engines\"", bn: ".nvmrc আর \"engines\""}, on: false},
          {id: "lock", t: {en: "Lockfile committed, npm ci", bn: "লকফাইল কমিট, npm ci"}, on: false},
          {id: "env", t: {en: ".env.example and a startup check", bn: ".env.example আর স্টার্টআপ চেক"}, on: false},
          {id: "tz", t: {en: "Time zone set in code", bn: "কোডে টাইম জোন নির্দিষ্ট"}, on: false}
        ],
        nodes: [
          {t: {en: "Node 18 on one laptop, Node 22 on another", bn: "এক ল্যাপটপে Node 18, আরেকটায় Node 22"}, k: "bad", unless: "node"},
          {t: {en: "Everyone runs nvm use and gets Node 22", bn: "সবাই nvm use চালায় আর Node 22 পায়"}, k: "good", need: "node"},
          {t: {en: "npm install picks a newer date library on Mitu's laptop", bn: "মিতুর ল্যাপটপে npm install নতুন একটা ডেট লাইব্রেরি নেয়"}, d: {en: "Same package.json, different code installed.", bn: "একই package.json, আলাদা কোড ইনস্টল।"}, k: "warn", unless: "lock"},
          {t: {en: "npm ci installs exactly what package-lock.json says", bn: "npm ci ঠিক package-lock.json যা বলে তা-ই ইনস্টল করে"}, k: "good", need: "lock"},
          {t: {en: "SMS_API_URL is missing, so SMS fails silently", bn: "SMS_API_URL নেই, তাই SMS চুপচাপ ফেইল"}, k: "bad", unless: "env"},
          {t: {en: "The server refuses to start and names the missing variable", bn: "সার্ভার চালু হতে অস্বীকার করে আর হারানো ভেরিয়েবলের নাম বলে"}, k: "good", need: "env"},
          {t: {en: "Friday evening is calculated in UTC on the server", bn: "সার্ভারে শুক্রবার সন্ধ্যা হিসাব হয় UTC-তে"}, d: {en: "6 pm in Dhaka is noon in UTC.", bn: "ঢাকার সন্ধ্যা ৬টা UTC-তে দুপুর ১২টা।"}, k: "bad", unless: "tz"},
          {t: {en: "The code asks for the hour in Asia/Dhaka", bn: "কোড Asia/Dhaka-র ঘণ্টা জিজ্ঞেস করে"}, k: "good", need: "tz"},
          {t: {en: "A new teammate is running the API in 15 minutes", bn: "নতুন সহকর্মী ১৫ মিনিটে API চালাচ্ছে"}, k: "good", need: ["node", "lock", "env", "tz"]}
        ],
        base: {en: "Everything your code depends on, other than the code, should be written down in the repo.", bn: "কোড ছাড়া কোড যার ওপর নির্ভর করে, তার সবকিছু রিপোতে লেখা থাকা উচিত।"},
        notes: [
          {id: "node", t: {en: "On Windows, nvm-windows or fnm read the same file.", bn: "Windows-এ nvm-windows বা fnm একই ফাইল পড়ে।"}},
          {id: "lock", t: {en: "npm install may update the lockfile. npm ci never does; it fails instead.", bn: "npm install লকফাইল আপডেট করতে পারে। npm ci কখনো করে না; বরং ফেইল করে।"}},
          {id: "env", t: {en: ".env.example has the names and fake values. The real .env stays out of git (chapter 3.20).", bn: ".env.example-এ থাকে নাম আর নকল মান। আসল .env থাকে git-এর বাইরে (৩.২০ অধ্যায়)।"}},
          {id: "tz", t: {en: "Never rely on the machine's time zone for a business rule.", bn: "ব্যবসার নিয়মের জন্য কখনো মেশিনের টাইম জোনের ওপর নির্ভর করবেন না।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "A project that only runs on one laptop isn't finished. Setup is part of the code.", bn: "যে প্রজেক্ট শুধু একটা ল্যাপটপে চলে, তা শেষ হয়নি। সেটআপও কোডের অংশ।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "protect",
      tag: {en: "Decision 2 of 3 · Protect", bn: "সিদ্ধান্ত ২/৩ · সুরক্ষা"},
      h: {en: "What goes in the repo?", bn: "রিপোতে কী যাবে?"},
      p: {en: "Sifat is writing down the setup. Choose what belongs in git.", bn: "সিফাত সেটআপ লিখে রাখছে। git-এ কী থাকবে বাছুন।"},
      on: {en: "Commit", bn: "কমিট"}, off: {en: "Keep out", bn: "বাইরে রাখুন"}, onIcon: "+", offIcon: "✕",
      doneBtn: {en: "Commit the setup", bn: "সেটআপ কমিট করুন"},
      resH: {en: "Your choices, compared with Tania apu's", bn: "আপনার বাছাই, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: ".nvmrc containing 22", bn: "22 লেখা .nvmrc"}, why: {en: "Everyone gets the same Node.", bn: "সবাই একই Node পায়।"}},
        {k: "yes", t: {en: "package-lock.json", bn: "package-lock.json"}, why: {en: "Everyone gets the same packages.", bn: "সবাই একই প্যাকেজ পায়।"}},
        {k: "yes", t: {en: ".env.example with variable names and fake values", bn: "ভেরিয়েবলের নাম আর নকল মানসহ .env.example"}, why: {en: "Shows what's needed without sharing secrets.", bn: "সিক্রেট না দিয়ে দেখায় কী দরকার।"}},
        {k: "yes", t: {en: "docker-compose.yml that starts Postgres", bn: "Postgres চালু করার docker-compose.yml"}, why: {en: "Same database version for everyone, one command.", bn: "সবার জন্য একই ডেটাবেস ভার্সন, এক কমান্ডে।"}},
        {k: "no", t: {en: ".env with the real SMS key", bn: "আসল SMS key-সহ .env"}, why: {en: "Secrets never go into git.", bn: "সিক্রেট কখনো git-এ যায় না।"}},
        {k: "no", t: {en: "node_modules/", bn: "node_modules/"}, why: {en: "Huge, and rebuilt from the lockfile anyway.", bn: "বিশাল, আর লকফাইল থেকে আবার বানানো যায়।"}},
        {k: "no", t: {en: "A database dump with real shop owners' phone numbers", bn: "আসল দোকানমালিকদের ফোন নম্বরসহ ডেটাবেস ডাম্প"}, why: {en: "Personal data. Use a small seed script with made-up data.", bn: "ব্যক্তিগত ডেটা। ডামি ডেটা দিয়ে ছোট seed স্ক্রিপ্ট ব্যবহার করুন।"}}
      ],
      good: {en: "Everything needed to run, nothing secret or personal.", bn: "চালানোর জন্য যা দরকার সব, গোপন বা ব্যক্তিগত কিছু না।"},
      miss: {en: "Something needed for setup was left out. The next person will hit the same wall.", bn: "সেটআপের জন্য দরকারি কিছু বাদ পড়ল। পরের মানুষ একই দেয়ালে ধাক্কা খাবে।"},
      over: {en: "Something secret or personal would be committed. Once it's in git history, it's very hard to remove.", bn: "গোপন বা ব্যক্তিগত কিছু কমিট হয়ে যেত। git হিস্ট্রিতে একবার ঢুকলে সরানো খুব কঠিন।"},
      learnH: {en: "The rule", bn: "নিয়মটা"},
      learn: [
        {en: "Commit how to build it. Never commit what lets someone in.", bn: "কীভাবে বানাতে হয় তা কমিট করুন। যা দিয়ে কেউ ঢুকতে পারে, তা কখনো না।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "quality",
      tag: {en: "Decision 3 of 3 · Quality", bn: "সিদ্ধান্ত ৩/৩ · কোয়ালিটি"},
      h: {en: "Green at home, red in CI", bn: "বাড়িতে সবুজ, CI-তে লাল"},
      p: {en: "The Friday half-price test passes on every laptop in Dhaka and fails in the CI gate, which runs in UTC.", bn: "শুক্রবারের অর্ধেক দামের টেস্ট ঢাকার সব ল্যাপটপে পাস করে আর CI গেটে ফেইল করে, যা চলে UTC-তে।"},
      mock: {type: "code", file: "api/src/fee.js", start: 8, lines: [
        {t: "const d = new Date(now);", del: true},
        {t: "const hour = d.getHours();   // whatever time zone the machine has", del: true},
        {t: "const parts = new Intl.DateTimeFormat('en-GB', {", add: true},
        {t: "  timeZone: 'Asia/Dhaka', weekday: 'short', hour: 'numeric', hourCycle: 'h23',", add: true},
        {t: "}).formatToParts(now);", add: true},
        {t: "const hour = Number(parts.find((p) => p.type === 'hour').value);", add: true, note: {en: "The hour in Dhaka, on any machine.", bn: "যেকোনো মেশিনে ঢাকার ঘণ্টা।"}}
      ]},
      q: {en: "What's the right fix?", bn: "ঠিক ফিক্স কোনটা?"},
      opts: [
        {id: "skip", s: 0, t: {en: "Skip the test in CI. It passes locally.", bn: "CI-তে টেস্টটা স্কিপ। লোকালি তো পাস করে।"},
         res: {en: "The production server also runs in UTC. Half price starts at midnight Dhaka time.", bn: "প্রোডাকশন সার্ভারও UTC-তে চলে। অর্ধেক দাম শুরু হয় ঢাকার সময় মাঝরাতে।"}},
        {id: "cienv", s: 30, t: {en: "Set TZ=Asia/Dhaka in the CI workflow.", bn: "CI ওয়ার্কফ্লোতে TZ=Asia/Dhaka সেট।"},
         res: {en: "CI goes green, but the production server is still in UTC. The bug is hidden, not fixed.", bn: "CI সবুজ হয়, কিন্তু প্রোডাকশন সার্ভার এখনো UTC-তে। বাগ লুকানো হলো, ঠিক হলো না।"}},
        {id: "explicit", s: 100, t: {en: "Make the code ask for the hour in Asia/Dhaka, and make the tests pass in a fixed timestamp instead of using the clock.", bn: "কোড যেন Asia/Dhaka-র ঘণ্টা জিজ্ঞেস করে, আর টেস্ট ঘড়ি ব্যবহারের বদলে একটা নির্দিষ্ট সময় পাঠায়।"},
         res: {en: "Same answer on every laptop, in CI and on the server. The tests no longer depend on when you run them.", bn: "প্রতিটা ল্যাপটপে, CI-তে আর সার্ভারে একই উত্তর। কখন চালাচ্ছেন তার ওপর টেস্ট আর নির্ভর করে না।"}}
      ],
      after: {h: {en: "CI just found a production bug", bn: "CI এইমাত্র একটা প্রোডাকশন বাগ ধরল"}, t: {en: "The CI machine is more like the server than your laptop is. When they disagree, believe CI first.", bn: "আপনার ল্যাপটপের চেয়ে CI মেশিন সার্ভারের বেশি কাছাকাছি। দুটো না মিললে আগে CI-কে বিশ্বাস করুন।"}},
      learnH: {en: "Time is input", bn: "সময়ও ইনপুট"},
      learn: [
        {en: "Pass the time into functions like deliveryFee(order, now) instead of reading the clock inside. Tests become simple and repeatable.", bn: "ফাংশনের ভেতরে ঘড়ি না পড়ে deliveryFee(order, now)-এর মতো করে সময় পাঠান। টেস্ট সহজ আর বারবার একই হয়।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Setup in one go", bn: "এক দফায় সেটআপ"},
      p: {en: "Aim for this: a new teammate clones the repo and runs these commands, and nothing else.",
          bn: "লক্ষ্য এটা: নতুন সহকর্মী রিপো ক্লোন করে এই কমান্ডগুলো চালাবে, আর কিছু না।"},
      mock: {type: "term", title: "terminal", lines: [
        {t: "$ nvm use                 # reads .nvmrc", k: "cmd"},
        {t: "Now using node v22", k: "ok"},
        {t: "$ npm ci", k: "cmd"},
        {t: "$ cp .env.example .env    # then fill in test keys", k: "cmd"},
        {t: "$ docker compose up -d db", k: "cmd"},
        {t: "$ npm run seed && npm start", k: "cmd"},
        {t: "API listening on :3000", k: "ok"}
      ]},
      p2: {en: "Add a startup check so a missing variable fails loudly instead of quietly:",
           bn: "একটা স্টার্টআপ চেক যোগ করুন, যাতে হারানো ভেরিয়েবল চুপচাপ না, জোরে ফেইল করে:"},
      side: {type: "code", file: "api/src/config.js", start: 1, lines: [
        "const required = ['DATABASE_URL', 'SMS_API_URL', 'SMS_API_KEY'];",
        "const missing = required.filter((k) => !process.env[k]);",
        "if (missing.length) {",
        "  console.error('Missing env vars: ' + missing.join(', ') + '. See .env.example');",
        "  process.exit(1);",
        "}"
      ]},
      note: {en: "Ask Mitu, or anyone new, to follow the README on a clean machine. Every question they ask is a missing line.", bn: "মিতুকে, বা নতুন যে কাউকে, একটা পরিষ্কার মেশিনে README মেনে চলতে বলুন। তাদের প্রতিটা প্রশ্ন একটা বাদ পড়া লাইন।"}
    },
    {
      type: "outcome",
      h: {en: "End of week 10", bn: "১০ম সপ্তাহের শেষ"},
      p: {en: "Mitu is shipping API changes.", bn: "মিতু API-র পরিবর্তন পাঠাচ্ছে।"},
      events: [
        {when: {en: "Sunday", bn: "রবিবার"}, choice: "d1", good: ["compare"], texts: {
          compare: {en: "One file, .nvmrc, and Mitu was running the API before lunch.", bn: "একটা ফাইল, .nvmrc, আর দুপুরের আগেই মিতু API চালাচ্ছিল।"},
          rewrite: {en: "That crash went away. A package difference broke dates on Tuesday.", bn: "ওই ক্র্যাশ গেল। মঙ্গলবার একটা প্যাকেজের পার্থক্য তারিখ ভাঙল।"},
          reinstall: {en: "An hour of reinstalling, then the same error.", bn: "এক ঘণ্টা আবার ইনস্টল, তারপর একই ভুল।"},
          mine: {en: "Mitu lost two days, and the next new person will too.", bn: "মিতু দুই দিন হারাল, আর পরের নতুন মানুষও হারাবে।"}
        }},
        {when: {en: "Monday", bn: "সোমবার"}, pick: "p1",
         good: {en: "The setup is in the repo, and nothing secret is.", bn: "সেটআপ রিপোতে আছে, আর গোপন কিছু নেই।"},
         bad: {en: "Either the setup is incomplete, or something private went into git.", bn: "হয় সেটআপ অসম্পূর্ণ, নয়তো ব্যক্তিগত কিছু git-এ ঢুকেছে।"}},
        {when: {en: "Friday evening", bn: "শুক্রবার সন্ধ্যা"}, choice: "d2", good: ["explicit"], texts: {
          skip: {en: "Half price started at midnight. Karim bhai's phone rang all evening.", bn: "অর্ধেক দাম শুরু হলো মাঝরাতে। করিম ভাইয়ের ফোন সারা সন্ধ্যা বাজল।"},
          cienv: {en: "CI was green, but the server still started half price at midnight.", bn: "CI সবুজ ছিল, কিন্তু সার্ভার তবুও মাঝরাতে অর্ধেক দাম শুরু করল।"},
          explicit: {en: "Half price started at 6 pm Dhaka time, on the dot.", bn: "অর্ধেক দাম শুরু হলো ঢাকার সময় ঠিক সন্ধ্যা ৬টায়।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in your setup", bn: "আপনার সেটআপে তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. New people need a day with you to start.", bn: "কম। নতুনদের শুরু করতে আপনার সাথে একটা দিন লাগে।"},
        {en: "Fair. Most of it is written down.", bn: "মোটামুটি। বেশিরভাগই লেখা আছে।"},
        {en: "High. Clone, five commands, done.", bn: "বেশি। ক্লোন, পাঁচটা কমান্ড, শেষ।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "When the same code behaves differently, list what differs.", bn: "একই কোড আলাদা আচরণ করলে, কী কী আলাদা তার তালিকা করুন।"},
    {en: "Pin the runtime and commit the lockfile; install with npm ci.", bn: "রানটাইম বেঁধে দিন আর লকফাইল কমিট করুন; npm ci দিয়ে ইনস্টল করুন।"},
    {en: "Ship .env.example and fail loudly on missing variables.", bn: ".env.example দিন, আর হারানো ভেরিয়েবলে জোরে ফেইল হোক।"},
    {en: "Never let a business rule depend on the machine's time zone.", bn: "ব্যবসার নিয়ম কখনো মেশিনের টাইম জোনের ওপর নির্ভর করতে দেবেন না।"}
  ],
  tryIt: {en: "Clone your own project into a new folder and set it up from the README alone. Write down every step that was missing.",
          bn: "নিজের প্রজেক্ট একটা নতুন ফোল্ডারে ক্লোন করে শুধু README দেখে সেটআপ করুন। বাদ পড়া প্রতিটা ধাপ লিখে রাখুন।"},
  discuss: [
    {en: "How long does it take a new person to run your project today?", bn: "আজ আপনার প্রজেক্ট চালাতে একজন নতুন মানুষের কত সময় লাগে?"},
    {en: "Which differences between machines have bitten you before?", bn: "মেশিনে মেশিনে কোন পার্থক্য আগে আপনাকে ভুগিয়েছে?"},
    {en: "When is Docker worth it for a small team, and when is it too much?", bn: "ছোট টিমের জন্য Docker কখন কাজের, আর কখন বেশি?"}
  ],
  links: [
    {n: "nvm", u: "https://github.com/nvm-sh/nvm", d: {en: "Switch Node versions per project on macOS and Linux.", bn: "macOS আর Linux-এ প্রজেক্ট অনুযায়ী Node ভার্সন বদলানো।"}},
    {n: "fnm", u: "https://github.com/Schniz/fnm", d: {en: "Fast Node version manager that also works on Windows.", bn: "দ্রুত Node ভার্সন ম্যানেজার, Windows-এও চলে।"}},
    {n: "npm ci", u: "https://docs.npmjs.com/cli/v10/commands/npm-ci", d: {en: "Install exactly what the lockfile says.", bn: "লকফাইল যা বলে ঠিক তা-ই ইনস্টল।"}},
    {n: "The Twelve-Factor App: config", u: "https://12factor.net/config", d: {en: "Why settings live in environment variables.", bn: "সেটিংস কেন এনভায়রনমেন্ট ভেরিয়েবলে থাকে।"}},
    {n: "Docker Compose", u: "https://docs.docker.com/compose/", d: {en: "Start the database and other services with one command.", bn: "এক কমান্ডে ডেটাবেস আর অন্যান্য সার্ভিস চালু।"}},
    {n: "Dev Containers", u: "https://containers.dev/", d: {en: "A whole development setup in a container, for VS Code and others.", bn: "পুরো ডেভেলপমেন্ট সেটআপ একটা কন্টেইনারে, VS Code আর অন্যদের জন্য।"}}
  ]
};
