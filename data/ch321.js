/* Chapter 3.21: The package that didn't exist. Part 3. Code stays in English in both languages. */
TBYT.chapters[321] = {
  n: 321,
  title: {en: "The package that didn't exist", bn: "যে প্যাকেজের অস্তিত্ব ছিল না"},
  mins: 16,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 11, Monday 3:00 pm", bn: "১১তম সপ্তাহ, সোমবার বিকেল ৩টা"},
      h: {en: "Amounts in words, in Bangla", bn: "টাকার অঙ্ক কথায়, বাংলায়"},
      p: {en: "Karim bhai wants invoices to show the total in words: 1,250 tk becomes \"এক হাজার দুইশো পঞ্চাশ টাকা\". Sifat asks his agent.",
          bn: "করিম ভাই চান ইনভয়েসে মোট টাকা কথায় লেখা থাকুক: ১,২৫০ টাকা হবে \"এক হাজার দুইশো পঞ্চাশ টাকা\"। সিফাত এজেন্টকে জিজ্ঞেস করে।"},
      side: {type: "ai", name: {en: "Agent", bn: "এজেন্ট"}, user: {en: "Convert invoice totals to Bangla words.", bn: "ইনভয়েসের মোট টাকা বাংলা কথায় রূপান্তর করো।"},
        intro: {en: "Easy. Install this package:", bn: "সহজ। এই প্যাকেজটা ইনস্টল করুন:"},
        list: [
          {en: "npm install bangla-number-words-converter", bn: "npm install bangla-number-words-converter"},
          {en: "import { toWords } from 'bangla-number-words-converter';", bn: "import { toWords } from 'bangla-number-words-converter';"}
        ],
        outro: {en: "It's widely used and well maintained.", bn: "এটা ব্যাপকভাবে ব্যবহৃত আর ভালোভাবে রক্ষণাবেক্ষণ করা।"}},
      p2: {en: "Sifat looks it up on npm. It exists. Published three weeks ago, one version, 41 downloads, no source code link, and a postinstall script.",
           bn: "সিফাত npm-এ খোঁজে। আছে। তিন সপ্তাহ আগে প্রকাশিত, একটা ভার্সন, ৪১ বার ডাউনলোড, সোর্স কোডের কোনো লিংক নেই, আর একটা postinstall স্ক্রিপ্ট।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "safety",
      tag: {en: "Decision 1 of 3 · Safety", bn: "সিদ্ধান্ত ১/৩ · সুরক্ষা"},
      h: {en: "\"Widely used and well maintained\"", bn: "\"ব্যাপকভাবে ব্যবহৃত আর ভালোভাবে রক্ষণাবেক্ষণ করা\""},
      p: {en: "The agent's description doesn't match what npm shows.", bn: "এজেন্টের বর্ণনা npm যা দেখায় তার সাথে মেলে না।"},
      q: {en: "What does Sifat do?", bn: "সিফাত কী করবে?"},
      opts: [
        {id: "install", s: 0, t: {en: "Install it. The agent recommended it, and it exists.", bn: "ইনস্টল। এজেন্ট সুপারিশ করেছে, আর এটা আছে।"},
         res: {en: "The postinstall script runs on his laptop with his permissions. It reads files in his home folder and sends them to an unknown server.", bn: "postinstall স্ক্রিপ্ট তার ল্যাপটপে তার পারমিশন নিয়ে চলে। হোম ফোল্ডারের ফাইল পড়ে অচেনা একটা সার্ভারে পাঠায়।"}},
        {id: "write", s: 100, t: {en: "Don't install it. Write a small toBanglaWords() function in the project, with tests for 0, 15, 1,250, 1,00,000 and 25,50,000.", bn: "ইনস্টল না করা। প্রজেক্টে একটা ছোট toBanglaWords() ফাংশন লেখা, ০, ১৫, ১,২৫০, ১,০০,০০০ আর ২৫,৫০,০০০-এর টেস্টসহ।"},
         res: {en: "About 50 lines he can read, with tests he trusts. Karim bhai checks the wording himself.", bn: "প্রায় ৫০ লাইন যা সে পড়তে পারে, এমন টেস্টসহ যাতে সে ভরসা করে। শব্দগুলো করিম ভাই নিজে মিলিয়ে দেখেন।"}},
        {id: "noscripts", s: 30, t: {en: "Install it with --ignore-scripts so the postinstall can't run.", bn: "--ignore-scripts দিয়ে ইনস্টল, যাতে postinstall চলতে না পারে।"},
         res: {en: "Safer at install time, but the package's own code still runs inside the API every time an invoice is made.", bn: "ইনস্টলের সময় নিরাপদ, কিন্তু প্রতিবার ইনভয়েস বানানোর সময় প্যাকেজের নিজের কোড API-র ভেতরে চলে।"}},
        {id: "askai", s: 10, t: {en: "Ask the agent: \"Are you sure this package is safe?\"", bn: "এজেন্টকে জিজ্ঞেস: \"তুমি কি নিশ্চিত প্যাকেজটা নিরাপদ?\""},
         res: {en: "\"Yes, it's a popular and trusted package.\" It has no way to know.", bn: "\"হ্যাঁ, এটা জনপ্রিয় আর বিশ্বস্ত প্যাকেজ।\" তার জানার কোনো উপায় নেই।"}}
      ],
      after: {h: {en: "Invented, then registered", bn: "আগে বানানো, পরে নিবন্ধিত"}, t: {en: "AI tools invent package names. Some names get invented again and again, so attackers publish packages with those names and wait. This is sometimes called slopsquatting.", bn: "AI টুল প্যাকেজের নাম বানায়। কিছু নাম বারবার বানানো হয়, তাই হামলাকারীরা সেই নামে প্যাকেজ প্রকাশ করে অপেক্ষা করে। একে কখনো কখনো স্লপস্কোয়াটিং বলা হয়।"}},
      learnH: {en: "How often?", bn: "কতবার?"},
      learn: [
        {en: "A study at USENIX Security 2025 generated 576,000 code samples with 16 models. About 19.7% of the packages they recommended didn't exist: 205,474 different invented names.", bn: "USENIX Security 2025-এর একটা গবেষণা ১৬টা মডেল দিয়ে ৫,৭৬,০০০ কোড নমুনা বানিয়েছে। তাদের সুপারিশ করা প্যাকেজের প্রায় ১৯.৭%-এর অস্তিত্ব ছিল না: ২,০৫,৪৭৪টা আলাদা বানোয়াট নাম।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "From an invented name to your laptop", bn: "বানোয়াট নাম থেকে আপনার ল্যাপটপে"},
      p: {en: "Turn on each check and see where the attack stops.", bn: "প্রতিটা যাচাই চালু করে দেখুন হামলা কোথায় থামে।"},
      w: {
        toggles: [
          {id: "look", t: {en: "Look before installing", bn: "ইনস্টলের আগে দেখা"}, on: false},
          {id: "scripts", t: {en: "Install scripts off by default", bn: "ইনস্টল স্ক্রিপ্ট ডিফল্টভাবে বন্ধ"}, on: false},
          {id: "small", t: {en: "Write small things yourself", bn: "ছোট জিনিস নিজে লেখা"}, on: false}
        ],
        nodes: [
          {t: {en: "The agent invents bangla-number-words-converter", bn: "এজেন্ট bangla-number-words-converter নাম বানায়"}, k: "warn"},
          {t: {en: "An attacker has already published that name", bn: "একজন হামলাকারী আগেই সেই নামে প্রকাশ করেছে"}, k: "bad"},
          {t: {en: "npm install runs without a look", bn: "না দেখেই npm install চলে"}, k: "bad", unless: "look"},
          {t: {en: "npm view shows: 3 weeks old, 41 downloads, no repository", bn: "npm view দেখায়: ৩ সপ্তাহ বয়স, ৪১ ডাউনলোড, রিপোজিটরি নেই"}, d: {en: "Three warning signs in one command.", bn: "এক কমান্ডে তিনটা সতর্ক সংকেত।"}, k: "good", need: "look"},
          {t: {en: "postinstall runs with your permissions", bn: "postinstall আপনার পারমিশন নিয়ে চলে"}, k: "bad", unless: "scripts"},
          {t: {en: "Scripts don't run unless you allow them for a package", bn: "কোনো প্যাকেজের জন্য অনুমতি না দিলে স্ক্রিপ্ট চলে না"}, k: "good", need: "scripts"},
          {t: {en: "A new dependency for 50 lines of work", bn: "৫০ লাইনের কাজের জন্য নতুন ডিপেনডেন্সি"}, k: "warn", unless: "small"},
          {t: {en: "toBanglaWords() lives in the repo, with tests", bn: "toBanglaWords() রিপোতেই, টেস্টসহ"}, k: "good", need: "small"},
          {t: {en: "The invented name never reaches a laptop", bn: "বানোয়াট নামটা কোনো ল্যাপটপে পৌঁছায় না"}, k: "good", need: ["look", "scripts", "small"]}
        ],
        base: {en: "\"It exists on npm\" proves only that someone published it. Anyone can publish.", bn: "\"npm-এ আছে\" প্রমাণ করে শুধু যে কেউ এটা প্রকাশ করেছে। যে কেউ প্রকাশ করতে পারে।"},
        notes: [
          {id: "look", t: {en: "Check age, weekly downloads, source repository, maintainers, and whether the README matches the code.", bn: "বয়স, সাপ্তাহিক ডাউনলোড, সোর্স রিপোজিটরি, মেইনটেইনার, আর README কোডের সাথে মেলে কিনা দেখুন।"}},
          {id: "scripts", t: {en: "npm config set ignore-scripts true, then allow scripts only for packages that need them.", bn: "npm config set ignore-scripts true, তারপর শুধু যে প্যাকেজের দরকার তাদের স্ক্রিপ্ট চালু।"}},
          {id: "small", t: {en: "Every dependency is code you didn't read running with your permissions.", bn: "প্রতিটা ডিপেনডেন্সি এমন কোড, যা আপনি পড়েননি আর যা আপনার পারমিশন নিয়ে চলে।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "The same applies on pub.dev for Flutter and PyPI for Python. Check the publisher, not just the name.", bn: "Flutter-এর pub.dev আর Python-এর PyPI-তেও একই কথা। শুধু নাম না, প্রকাশককে দেখুন।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "check",
      tag: {en: "Decision 2 of 3 · Check", bn: "সিদ্ধান্ত ২/৩ · যাচাই"},
      h: {en: "Which signs are warnings?", bn: "কোন চিহ্নগুলো সতর্ক সংকেত?"},
      p: {en: "Mark the things on a package page that should make you stop and look harder.", bn: "প্যাকেজ পেজের যে জিনিসগুলো দেখলে থেমে আরও ভালো করে দেখা উচিত, সেগুলো চিহ্নিত করুন।"},
      on: {en: "Warning", bn: "সতর্কতা"}, off: {en: "Normal", bn: "স্বাভাবিক"}, onIcon: "⚠", offIcon: "·",
      doneBtn: {en: "Check my judgement", bn: "আমার বিচার মিলিয়ে দেখুন"},
      resH: {en: "Your judgement, compared with Tania apu's", bn: "আপনার বিচার, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "First published three weeks ago", bn: "প্রথম প্রকাশ তিন সপ্তাহ আগে"}, why: {en: "New isn't bad, but new plus an AI suggestion is a classic pattern.", bn: "নতুন মানেই খারাপ না, কিন্তু নতুন আর সাথে AI-এর সুপারিশ, এটা পরিচিত ধরন।"}},
        {k: "yes", t: {en: "A postinstall script that downloads a file", bn: "একটা postinstall স্ক্রিপ্ট যা একটা ফাইল ডাউনলোড করে"}, why: {en: "Code that runs before you've used the package at all.", bn: "প্যাকেজ ব্যবহারের আগেই চলে এমন কোড।"}},
        {k: "yes", t: {en: "Named \"expresss\", one letter off a famous package", bn: "নাম \"expresss\", বিখ্যাত প্যাকেজ থেকে এক অক্ষর আলাদা"}, why: {en: "Typosquatting: waiting for a typo.", bn: "টাইপোস্কোয়াটিং: একটা টাইপোর অপেক্ষা।"}},
        {k: "yes", t: {en: "No link to any source repository", bn: "কোনো সোর্স রিপোজিটরির লিংক নেই"}, why: {en: "You can't see who wrote it or how it changed.", bn: "কে লিখেছে বা কীভাবে বদলেছে দেখা যায় না।"}},
        {k: "no", t: {en: "Not updated in two years, but 2 million weekly downloads", bn: "দুই বছর আপডেট নেই, কিন্তু সাপ্তাহিক ২০ লাখ ডাউনলোড"}, why: {en: "Small, finished libraries often don't need updates.", bn: "ছোট, সম্পূর্ণ লাইব্রেরির প্রায়ই আপডেট লাগে না।"}},
        {k: "no", t: {en: "MIT licence", bn: "MIT লাইসেন্স"}, why: {en: "A common open-source licence.", bn: "একটা সাধারণ ওপেন-সোর্স লাইসেন্স।"}},
        {k: "no", t: {en: "300 open issues on a popular project", bn: "জনপ্রিয় প্রজেক্টে ৩০০টা খোলা ইস্যু"}, why: {en: "Normal for something many people use.", bn: "অনেকে ব্যবহার করে এমন জিনিসের জন্য স্বাভাবিক।"}}
      ],
      good: {en: "You spotted the four warning signs and left the normal ones alone.", bn: "চারটা সতর্ক সংকেত ধরেছেন আর স্বাভাবিকগুলো বাদ দিয়েছেন।"},
      miss: {en: "A real warning sign slipped past.", bn: "একটা আসল সতর্ক সংকেত চোখ এড়িয়ে গেল।"},
      over: {en: "You flagged something normal. Too much suspicion makes every package look dangerous.", bn: "স্বাভাবিক কিছু চিহ্নিত করেছেন। বেশি সন্দেহে সব প্যাকেজই বিপজ্জনক দেখায়।"},
      learnH: {en: "Signs, not proof", bn: "সংকেত, প্রমাণ না"},
      learn: [
        {en: "One sign means look closer. Two or three together means don't install it.", bn: "একটা সংকেত মানে আরও কাছ থেকে দেখুন। দুই-তিনটা একসাথে মানে ইনস্টল করবেন না।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "spec",
      tag: {en: "Decision 3 of 3 · Spec", bn: "সিদ্ধান্ত ৩/৩ · স্পেক"},
      h: {en: "A rule for the team", bn: "টিমের জন্য একটা নিয়ম"},
      p: {en: "Tania apu wants a rule so this doesn't depend on someone noticing.", bn: "তানিয়া আপু একটা নিয়ম চান, যাতে কারো খেয়াল করার ওপর এটা নির্ভর না করে।"},
      q: {en: "Which rule?", bn: "কোন নিয়ম?"},
      opts: [
        {id: "tests", s: 0, t: {en: "Any package the agent installs is fine if the tests pass.", bn: "টেস্ট পাস করলে এজেন্ট যে প্যাকেজই ইনস্টল করুক, ঠিক আছে।"},
         res: {en: "A malicious package can pass every test. It just does its real work quietly.", bn: "একটা ক্ষতিকর প্যাকেজ সব টেস্ট পাস করতে পারে। আসল কাজটা চুপচাপ করে।"}},
        {id: "rule", s: 100, t: {en: "Agents may not add dependencies; they propose them. Each new one is named in the PR with why it's needed and what was checked, and CI fails if package.json changes without that.", bn: "এজেন্ট ডিপেনডেন্সি যোগ করতে পারবে না; প্রস্তাব দেবে। প্রতিটা নতুনটার নাম PR-এ থাকবে, কেন দরকার আর কী যাচাই হয়েছে সহ, আর তা ছাড়া package.json বদলালে CI ফেইল হবে।"},
         res: {en: "New dependencies become a short, visible decision. Most turn out to be unnecessary.", bn: "নতুন ডিপেনডেন্সি হয়ে যায় একটা ছোট, দৃশ্যমান সিদ্ধান্ত। বেশিরভাগই অপ্রয়োজনীয় প্রমাণিত হয়।"}},
        {id: "stars", s: 30, t: {en: "Only packages with more than 1,000 GitHub stars.", bn: "শুধু ১,০০০-এর বেশি GitHub স্টারওয়ালা প্যাকেজ।"},
         res: {en: "Stars can be bought, and the repo a package links to may not be the code it ships.", bn: "স্টার কেনা যায়, আর প্যাকেজ যে রিপোর লিংক দেয়, সেটা তার পাঠানো কোড নাও হতে পারে।"}},
        {id: "none", s: 20, t: {en: "No new packages, ever.", bn: "নতুন প্যাকেজ, কখনোই না।"},
         res: {en: "Safe for a week. Then someone needs a date library and copies one in by hand.", bn: "এক সপ্তাহ নিরাপদ। তারপর কারো ডেট লাইব্রেরি লাগে আর সে হাতে কপি করে আনে।"}}
      ],
      after: {h: {en: "Make it a decision, not an accident", bn: "দুর্ঘটনা না, সিদ্ধান্ত বানান"}, t: {en: "The goal isn't zero dependencies. It's that every one was chosen by a person who looked.", bn: "লক্ষ্য শূন্য ডিপেনডেন্সি না। লক্ষ্য হলো প্রতিটা এমন একজন মানুষ বেছেছে, যে দেখেছে।"}},
      learnH: {en: "Put it in AGENTS.md", bn: "AGENTS.md-এ লিখুন"},
      learn: [
        {en: "\"Never run npm install, pip install or flutter pub add. If you need a package, stop and explain why.\"", bn: "\"কখনো npm install, pip install বা flutter pub add চালাবে না। প্যাকেজ লাগলে থেমে কারণ ব্যাখ্যা করো।\""}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Check a package in one minute", bn: "এক মিনিটে প্যাকেজ যাচাই"},
      p: {en: "Before installing anything an AI suggested, run these. Look for age, publisher, source and scripts.",
          bn: "AI-এর সুপারিশ করা কিছু ইনস্টলের আগে এগুলো চালান। বয়স, প্রকাশক, সোর্স আর স্ক্রিপ্ট দেখুন।"},
      mock: {type: "term", title: "terminal", lines: [
        {t: "$ npm view date-fns time.created repository.url maintainers", k: "cmd"},
        {t: "time.created = '2014-…'   repository.url = 'git+https://github.com/date-fns/date-fns.git'", k: "dim"},
        {t: "$ npm view date-fns scripts.postinstall", k: "cmd"},
        {t: "(no output: no postinstall script)", k: "ok"},
        {t: "$ npm config set ignore-scripts true      # in this project's .npmrc", k: "cmd"},
        {t: "$ npm audit signatures                     # checks package signatures from the registry", k: "cmd"}
      ]},
      p2: {en: "deps.dev shows a package's dependencies, versions and OpenSSF Scorecard in a browser. For Flutter, prefer pub.dev packages with a verified publisher badge.",
           bn: "deps.dev ব্রাউজারে একটা প্যাকেজের ডিপেনডেন্সি, ভার্সন আর OpenSSF Scorecard দেখায়। Flutter-এর জন্য pub.dev-এ ভেরিফায়েড পাবলিশার ব্যাজওয়ালা প্যাকেজ বেছে নিন।"},
      note: {en: "With ignore-scripts on, a few packages that build native code need their scripts allowed. Do that on purpose, one package at a time.", bn: "ignore-scripts চালু থাকলে নেটিভ কোড বানায় এমন কিছু প্যাকেজের স্ক্রিপ্ট চালু করতে হয়। সেটা ইচ্ছে করে, একটা একটা করে করুন।"}
    },
    {
      type: "outcome",
      h: {en: "End of week 11", bn: "১১তম সপ্তাহের শেষ"},
      p: {en: "Invoices now show the total in Bangla words.", bn: "ইনভয়েসে এখন মোট টাকা বাংলা কথায় দেখায়।"},
      events: [
        {when: {en: "Monday", bn: "সোমবার"}, choice: "d1", good: ["write"], texts: {
          install: {en: "Sifat's laptop had to be wiped. Every key on it was rotated.", bn: "সিফাতের ল্যাপটপ মুছে ফেলতে হলো। এর সব key বদলানো হলো।"},
          write: {en: "Fifty lines, five tests, and Karim bhai approved the wording.", bn: "পঞ্চাশ লাইন, পাঁচটা টেস্ট, আর করিম ভাই শব্দগুলো অনুমোদন করলেন।"},
          noscripts: {en: "Nothing ran at install, but nobody knows what the package does in the API.", bn: "ইনস্টলে কিছু চলেনি, কিন্তু API-তে প্যাকেজটা কী করে কেউ জানে না।"},
          askai: {en: "It said the package was trusted. Luckily Tania apu saw the PR.", bn: "সে বলল প্যাকেজটা বিশ্বস্ত। ভাগ্যিস তানিয়া আপু PR-টা দেখেছিলেন।"}
        }},
        {when: {en: "Wednesday", bn: "বুধবার"}, pick: "p1",
         good: {en: "Sifat showed the team the four warning signs in ten minutes.", bn: "সিফাত দশ মিনিটে টিমকে চারটা সতর্ক সংকেত দেখাল।"},
         bad: {en: "One warning sign was missed in a later review.", bn: "পরের একটা রিভিউয়ে একটা সতর্ক সংকেত বাদ পড়ল।"}},
        {when: {en: "Thursday", bn: "বৃহস্পতিবার"}, choice: "d2", good: ["rule"], texts: {
          tests: {en: "Two more unknown packages arrived that week.", bn: "সেই সপ্তাহে আরও দুটো অচেনা প্যাকেজ এল।"},
          rule: {en: "Three dependencies were proposed that week. Two weren't needed.", bn: "সেই সপ্তাহে তিনটা ডিপেনডেন্সির প্রস্তাব এল। দুটো দরকার ছিল না।"},
          stars: {en: "A package with bought stars got through.", bn: "কেনা স্টারওয়ালা একটা প্যাকেজ পার হয়ে গেল।"},
          none: {en: "Joy copied a library into the repo by hand. Nobody reviews it.", bn: "জয় হাতে একটা লাইব্রেরি রিপোতে কপি করল। কেউ এটা রিভিউ করে না।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in your dependencies", bn: "আপনার ডিপেনডেন্সিতে তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. She checks package.json in every PR.", bn: "কম। তিনি প্রতিটা PR-এ package.json দেখেন।"},
        {en: "Fair. You look before you install.", bn: "মোটামুটি। আপনি ইনস্টলের আগে দেখেন।"},
        {en: "High. Every package has a reason and a check.", bn: "বেশি। প্রতিটা প্যাকেজের একটা কারণ আর একটা যাচাই আছে।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Treat every package name from an AI as unverified.", bn: "AI-এর দেওয়া প্রতিটা প্যাকেজের নাম অযাচাইকৃত ধরে নিন।"},
    {en: "Check age, publisher, source and install scripts before installing.", bn: "ইনস্টলের আগে বয়স, প্রকাশক, সোর্স আর ইনস্টল স্ক্রিপ্ট দেখুন।"},
    {en: "Write small things yourself, with tests.", bn: "ছোট জিনিস নিজে লিখুন, টেস্টসহ।"},
    {en: "Agents propose dependencies; people add them.", bn: "এজেন্ট ডিপেনডেন্সির প্রস্তাব দেয়; মানুষ যোগ করে।"}
  ],
  tryIt: {en: "Ask an AI for three packages for a small task in your field. Check each one with npm view before trusting any of them.",
          bn: "আপনার ক্ষেত্রের একটা ছোট কাজের জন্য AI-এর কাছে তিনটা প্যাকেজ চান। কোনোটায় ভরসার আগে প্রতিটা npm view দিয়ে যাচাই করুন।"},
  discuss: [
    {en: "How many dependencies does your project have? How many did someone choose on purpose?", bn: "আপনার প্রজেক্টে কয়টা ডিপেনডেন্সি? কয়টা কেউ ইচ্ছে করে বেছেছে?"},
    {en: "When is it better to write 50 lines than to add a package?", bn: "প্যাকেজ যোগের চেয়ে ৫০ লাইন লেখা কখন ভালো?"},
    {en: "Why would an AI recommend a package that doesn't exist?", bn: "AI কেন এমন প্যাকেজ সুপারিশ করবে যার অস্তিত্ব নেই?"}
  ],
  links: [
    {n: "We Have a Package for You! (USENIX Security 2025)", u: "https://arxiv.org/abs/2406.10279", d: {en: "The study on package hallucinations by code models.", bn: "কোড মডেলের প্যাকেজ হ্যালুসিনেশন নিয়ে গবেষণা।"}},
    {n: "npm: ignore-scripts", u: "https://docs.npmjs.com/cli/v10/using-npm/config#ignore-scripts", d: {en: "Stop install scripts from running.", bn: "ইনস্টল স্ক্রিপ্ট চলা বন্ধ করুন।"}},
    {n: "deps.dev", u: "https://deps.dev/", d: {en: "Free view of a package's dependencies, versions and security signals.", bn: "প্যাকেজের ডিপেনডেন্সি, ভার্সন আর নিরাপত্তা সংকেত ফ্রিতে দেখুন।"}},
    {n: "OpenSSF Scorecard", u: "https://scorecard.dev/", d: {en: "Scores open-source projects on security practices.", bn: "নিরাপত্তা চর্চা অনুযায়ী ওপেন-সোর্স প্রজেক্টের স্কোর।"}},
    {n: "pub.dev: verified publishers", u: "https://dart.dev/tools/pub/verified-publishers", d: {en: "How Flutter packages show who published them.", bn: "Flutter প্যাকেজ কীভাবে দেখায় কে প্রকাশ করেছে।"}}
  ]
};
