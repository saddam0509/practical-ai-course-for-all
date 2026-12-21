/* Chapter 3.14: Small diffs win. Part 3. Code stays in English in both languages. */
TBYT.chapters[314] = {
  n: 314,
  title: {en: "Small diffs win", bn: "ছোট পরিবর্তনই জেতে"},
  mins: 17,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 7, Tuesday 5:40 pm", bn: "৭ম সপ্তাহ, মঙ্গলবার বিকেল ৫:৪০"},
      h: {en: "Something broke, somewhere", bn: "কিছু একটা ভেঙেছে, কোথাও"},
      p: {en: "Joy spent the day with an agent on the main branch. Search, filters, a new menu, \"small tidy-ups\". Now the login page is blank.",
          bn: "জয় সারাদিন main ব্রাঞ্চে এজেন্টের সাথে কাজ করেছে। সার্চ, ফিল্টার, নতুন মেনু, \"ছোটখাটো গোছানো\"। এখন লগইন পেজ ফাঁকা।"},
      side: {type: "term", title: "terminal", lines: [
        {t: "$ git status", k: "cmd"},
        {t: "On branch main", k: "dim"},
        {t: "Changes not staged for commit:", k: "dim"},
        {t: "  modified: 38 files", k: "warn"},
        {t: "$ git log --oneline -1", k: "cmd"},
        {t: "7c1e0a2 (yesterday) fix typo", k: "dim"}
      ]},
      p2: {en: "No commits since yesterday. Thirty-eight changed files, and no way to know which change broke login.",
           bn: "গতকালের পর কোনো কমিট নেই। আটত্রিশটা বদলানো ফাইল, আর কোন পরিবর্তনে লগইন ভাঙল, জানার উপায় নেই।"},
      p3: {en: "Joy: \"But I was so fast today.\"", bn: "জয়: \"কিন্তু আজ তো আমি অনেক দ্রুত কাজ করেছি।\""},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "quality",
      tag: {en: "Decision 1 of 3 · Quality", bn: "সিদ্ধান্ত ১/৩ · কোয়ালিটি"},
      h: {en: "Sifat's next morning", bn: "সিফাতের পরের সকাল"},
      p: {en: "Sifat starts the search feature with an agent. How does he set up?", bn: "সিফাত এজেন্ট নিয়ে সার্চ ফিচার শুরু করে। কীভাবে সাজাবে?"},
      q: {en: "Pick his setup.", bn: "তার সেটআপ বাছুন।"},
      opts: [
        {id: "main", s: 0, t: {en: "Work on main, like Joy. Commit at the end.", bn: "জয়ের মতো main-এ কাজ। শেষে কমিট।"},
         res: {en: "By lunch there are 19 changed files and one strange bug. Same as Joy's day.", bn: "দুপুরের মধ্যে ১৯টা বদলানো ফাইল আর একটা অদ্ভুত বাগ। জয়ের দিনের মতোই।"}},
        {id: "branch", s: 100, t: {en: "A branch for the feature. After each task: read the diff, run the tests, commit with a clear message.", bn: "ফিচারের জন্য একটা ব্রাঞ্চ। প্রতিটা কাজের পর: ডিফ পড়া, টেস্ট চালানো, পরিষ্কার মেসেজসহ কমিট।"},
         res: {en: "Six small commits by evening. When commit 4 breaks sorting, he sees it in the diff before he moves on.", bn: "সন্ধ্যার মধ্যে ছয়টা ছোট কমিট। ৪ নম্বর কমিট সর্টিং ভাঙলে, এগোনোর আগেই ডিফে দেখে ফেলে।"}},
        {id: "auto", s: 40, t: {en: "Let the agent auto-commit everything as it goes, with \"wip\" messages.", bn: "এজেন্টকে কাজের সাথে সাথে সব নিজে কমিট করতে দেওয়া, \"wip\" মেসেজে।"},
         res: {en: "Forty commits called \"wip\". He can go back, but can't tell where to.", bn: "\"wip\" নামে চল্লিশটা কমিট। পেছনে যাওয়া যায়, কিন্তু কোথায় যাবে বোঝা যায় না।"}},
        {id: "daily", s: 30, t: {en: "A branch, with one commit at the end of the day.", bn: "একটা ব্রাঞ্চ, দিনের শেষে একটা কমিট।"},
         res: {en: "Main is safe. Inside the branch, it's still one big lump.", bn: "main নিরাপদ। ব্রাঞ্চের ভেতরে তবুও একটা বড় দলা।"}}
      ],
      after: {h: {en: "Save points", bn: "সেভ পয়েন্ট"}, t: {en: "A commit is a save point in a game. Small ones mean a mistake costs you minutes, not a day.", bn: "কমিট হলো গেমের সেভ পয়েন্ট। ছোট হলে একটা ভুলের দাম কয়েক মিনিট, পুরো দিন না।"}},
      learnH: {en: "Why this matters more with AI", bn: "AI-এর সাথে কেন এটা আরও জরুরি"},
      learn: [
        {en: "Agents change many files quickly. A human writes a bug in one place; an agent can spread one across ten.", bn: "এজেন্ট দ্রুত অনেক ফাইল বদলায়। মানুষ এক জায়গায় বাগ লেখে; এজেন্ট একটা বাগ দশ জায়গায় ছড়াতে পারে।"},
        {en: "Read every diff before you commit it. If it's too big to read, the task was too big.", bn: "কমিটের আগে প্রতিটা ডিফ পড়ুন। পড়ার জন্য খুব বড় হলে, কাজটাই খুব বড় ছিল।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "One bug, two histories", bn: "এক বাগ, দুই ইতিহাস"},
      p: {en: "Turn on each habit and see how long it takes to undo the bad change.", bn: "প্রতিটা অভ্যাস চালু করে দেখুন খারাপ পরিবর্তনটা ফিরিয়ে নিতে কত সময় লাগে।"},
      w: {
        toggles: [
          {id: "branch", t: {en: "Feature branch", bn: "ফিচার ব্রাঞ্চ"}, on: false},
          {id: "small", t: {en: "One task per commit", bn: "প্রতি কমিটে একটা কাজ"}, on: false},
          {id: "read", t: {en: "Read each diff", bn: "প্রতিটা ডিফ পড়া"}, on: false}
        ],
        nodes: [
          {t: {en: "Everyone's work lands on main", bn: "সবার কাজ সরাসরি main-এ"}, d: {en: "A broken change blocks the whole team.", bn: "একটা ভাঙা পরিবর্তন পুরো টিমকে আটকে দেয়।"}, k: "bad", unless: "branch"},
          {t: {en: "Work happens on feature/search", bn: "কাজ হয় feature/search-এ"}, d: {en: "Main keeps working while you experiment.", bn: "আপনি পরীক্ষা করার সময়ও main চলতে থাকে।"}, k: "good", need: "branch"},
          {t: {en: "One commit with 38 files", bn: "৩৮টা ফাইলসহ একটা কমিট"}, d: {en: "Undo means losing the good work too.", bn: "ফিরিয়ে নেওয়া মানে ভালো কাজটাও হারানো।"}, k: "bad", unless: "small"},
          {t: {en: "Six commits, one task each", bn: "ছয়টা কমিট, প্রতিটাতে একটা কাজ"}, d: {en: "git revert removes just the bad one.", bn: "git revert শুধু খারাপটা সরিয়ে দেয়।"}, k: "good", need: "small"},
          {t: {en: "Bug found by Karim bhai, two days later", bn: "দুই দিন পর বাগ ধরেন করিম ভাই"}, k: "warn", unless: "read"},
          {t: {en: "Bug spotted in the diff, before commit", bn: "কমিটের আগেই ডিফে বাগ ধরা পড়ে"}, d: {en: "The agent removed a null check \"to simplify\".", bn: "এজেন্ট \"সহজ করতে\" একটা null চেক মুছে দিয়েছিল।"}, k: "good", need: "read"},
          {t: {en: "Fixed in five minutes, nobody else affected", bn: "পাঁচ মিনিটে ঠিক, আর কেউ ক্ষতিগ্রস্ত না"}, k: "good", need: ["branch", "small", "read"]}
        ],
        base: {en: "None of this is new. It was good practice before AI. With agents writing more code faster, it matters more.", bn: "এর কিছুই নতুন না। AI-এর আগেও এটাই ভালো চর্চা ছিল। এজেন্ট দ্রুত বেশি কোড লেখায় এখন এর গুরুত্ব আরও বেশি।"},
        notes: [
          {id: "branch", t: {en: "git switch -c feature/search creates and moves to a new branch.", bn: "git switch -c feature/search নতুন ব্রাঞ্চ বানায় আর সেখানে নিয়ে যায়।"}},
          {id: "small", t: {en: "A good commit message says what and why: \"search: match Bangla product names\".", bn: "ভালো কমিট মেসেজ বলে কী আর কেন: \"search: match Bangla product names\"।"}},
          {id: "read", t: {en: "git diff --staged shows exactly what you're about to commit.", bn: "git diff --staged ঠিক দেখায় আপনি কী কমিট করতে যাচ্ছেন।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "git revert makes a new commit that undoes an old one. It's safe on shared branches because it doesn't rewrite history.", bn: "git revert একটা নতুন কমিট বানায় যা পুরোনো একটাকে উল্টে দেয়। ইতিহাস না বদলানোয় শেয়ার্ড ব্রাঞ্চে এটা নিরাপদ।"}
      ]
    },
    {
      type: "claims",
      id: "c1",
      skill: "check",
      tag: {en: "Decision 2 of 3 · Check", bn: "সিদ্ধান্ত ২/৩ · যাচাই"},
      h: {en: "\"Feeling fast\"", bn: "\"দ্রুত লাগা\""},
      p: {en: "Joy defends himself with a summary an AI chatbot gave him. Sifat opens the study's own page to check.", bn: "জয় নিজের পক্ষে একটা AI চ্যাটবটের দেওয়া সামারি দেখায়। যাচাই করতে সিফাত গবেষণার নিজের পেজ খোলে।"},
      mock: {type: "two",
        a: {type: "ai", name: {en: "Chatbot", bn: "চ্যাটবট"}, user: {en: "Summarise the METR study on AI and developer speed.", bn: "AI আর ডেভেলপারের গতি নিয়ে METR-এর গবেষণাটা সংক্ষেপে বলো।"},
          intro: {en: "Here are the key findings:", bn: "মূল ফলাফল:"},
          list: [
            {en: "In 2025, experienced developers took about 19% longer with AI tools.", bn: "২০২৫ সালে অভিজ্ঞ ডেভেলপাররা AI টুল নিয়ে প্রায় ১৯% বেশি সময় নিয়েছেন।"},
            {en: "Afterwards, the developers believed AI had made them faster.", bn: "পরে ডেভেলপাররা বিশ্বাস করেছেন AI তাদের দ্রুত করেছে।"},
            {en: "So AI tools slow down all developers.", bn: "অতএব AI টুল সব ডেভেলপারকে ধীর করে।"},
            {en: "The study followed about 1,000 developers.", bn: "গবেষণায় প্রায় ১,০০০ ডেভেলপারকে দেখা হয়েছে।"}
          ]},
        b: {type: "email", from: {en: "metr.org · study page, July 2025", bn: "metr.org · গবেষণার পেজ, জুলাই ২০২৫"}, body: [
          {en: "16 experienced open-source developers, 246 real tasks in their own repositories, randomly assigned to allow or forbid AI tools.", bn: "১৬ জন অভিজ্ঞ ওপেন-সোর্স ডেভেলপার, নিজেদের রিপোতে ২৪৬টা আসল কাজ, এলোমেলোভাবে AI টুল অনুমতি বা নিষেধের ভাগে।"},
          {en: "With AI tools allowed, tasks took 19% longer.", bn: "AI টুলের অনুমতি থাকলে কাজে ১৯% বেশি সময় লেগেছে।"},
          {en: "Developers expected a 24% speed-up, and afterwards still estimated AI had sped them up by 20%.", bn: "ডেভেলপাররা ২৪% দ্রুত হওয়ার আশা করেছিলেন, আর পরেও অনুমান করেছেন AI তাদের ২০% দ্রুত করেছে।"},
          {en: "The authors caution against generalising: the results apply to this setting, not to all developers or all tools.", bn: "লেখকেরা সাধারণীকরণ না করতে সতর্ক করেছেন: ফলাফল এই পরিস্থিতির জন্য, সব ডেভেলপার বা সব টুলের জন্য না।"}
        ]}
      },
      confQ: {en: "Before you check: how much of this would you bet is true?", bn: "মিলিয়ে দেখার আগে আন্দাজ করুন: এর কতটা সত্যি?"},
      task: {en: "Check each line of the summary against the study's own page.", bn: "সামারির প্রতিটা লাইন গবেষণার নিজের পেজের সাথে মিলিয়ে দেখুন।"},
      openBtn: {en: "Open the study page", bn: "গবেষণার পেজ খুলুন"},
      opts: [
        {k: "ok", t: {en: "The page says this", bn: "পেজে এটা আছে"}},
        {k: "wrong", t: {en: "The page says otherwise", bn: "পেজ উল্টো বলছে"}},
        {k: "none", t: {en: "Not on the page", bn: "পেজে নেই"}}
      ],
      skipBtn: {en: "Skip checking, quote it in the team chat", bn: "যাচাই বাদ দিয়ে টিমের চ্যাটে উদ্ধৃত করুন"},
      skipped: {en: "Joy posts \"AI slows all developers, says study of 1,000\" in the team chat. Tania apu replies with the link.", bn: "জয় টিমের চ্যাটে লেখে \"১,০০০ জনের গবেষণা বলছে AI সব ডেভেলপারকে ধীর করে\"। তানিয়া আপু উত্তরে লিংকটা দেন।"},
      over: {en: "You trusted the summary more than the page supports.", bn: "পেজ যতটা সমর্থন করে, তার চেয়ে বেশি সামারিতে ভরসা করেছেন।"},
      under: {en: "You doubted more than needed. Two lines match the page.", bn: "দরকারের চেয়ে বেশি সন্দেহ করেছেন। দুটো লাইন পেজের সাথে মেলে।"},
      resH: {en: "How well did you judge the summary?", bn: "সামারিটা কতটা ঠিক মাপতে পারলেন?"},
      claims: [
        {a: "ok", t: {en: "Experienced developers took about 19% longer with AI tools.", bn: "অভিজ্ঞ ডেভেলপাররা AI টুল নিয়ে প্রায় ১৯% বেশি সময় নিয়েছেন।"}, src: {en: "\"With AI tools allowed, tasks took 19% longer.\"", bn: "\"AI টুলের অনুমতি থাকলে কাজে ১৯% বেশি সময় লেগেছে।\""}, why: {en: "Matches the page.", bn: "পেজের সাথে মেলে।"}},
        {a: "ok", t: {en: "Afterwards, they believed AI had made them faster.", bn: "পরে তারা বিশ্বাস করেছেন AI তাদের দ্রুত করেছে।"}, src: {en: "\"Afterwards still estimated AI had sped them up by 20%.\"", bn: "\"পরেও অনুমান করেছেন AI তাদের ২০% দ্রুত করেছে।\""}, why: {en: "Matches. Feeling fast and being fast were different things.", bn: "মেলে। দ্রুত লাগা আর দ্রুত হওয়া দুটো আলাদা জিনিস ছিল।"}},
        {a: "wrong", t: {en: "So AI tools slow down all developers.", bn: "অতএব AI টুল সব ডেভেলপারকে ধীর করে।"}, src: {en: "\"The authors caution against generalising.\"", bn: "\"লেখকেরা সাধারণীকরণ না করতে সতর্ক করেছেন।\""}, why: {en: "The page says the opposite. One setting, one time, sixteen people.", bn: "পেজ উল্টো বলে। একটা পরিস্থিতি, একটা সময়, ষোলো জন মানুষ।"}},
        {a: "wrong", t: {en: "The study followed about 1,000 developers.", bn: "গবেষণায় প্রায় ১,০০০ ডেভেলপারকে দেখা হয়েছে।"}, src: {en: "\"16 experienced open-source developers.\"", bn: "\"১৬ জন অভিজ্ঞ ওপেন-সোর্স ডেভেলপার।\""}, why: {en: "Sixteen. Summaries often inflate numbers.", bn: "ষোলো। সামারিতে প্রায়ই সংখ্যা ফুলিয়ে দেওয়া হয়।"}}
      ],
      learnH: {en: "What to take from it", bn: "এখান থেকে কী নেবেন"},
      learn: [
        {en: "Not \"AI is slow\", but \"how fast you feel isn't evidence\". Small commits, tests and reading diffs show what you actually got done.", bn: "\"AI ধীর\" না, বরং \"কতটা দ্রুত লাগছে তা প্রমাণ না\"। ছোট কমিট, টেস্ট আর ডিফ পড়া দেখায় আসলে কতটা কাজ হলো।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "quality",
      tag: {en: "Decision 3 of 3 · Quality", bn: "সিদ্ধান্ত ৩/৩ · কোয়ালিটি"},
      h: {en: "Commit 4 broke sorting", bn: "৪ নম্বর কমিট সর্টিং ভেঙেছে"},
      p: {en: "Sifat's branch has six commits. Commit 4, \"search: rank by popularity\", broke price sorting. Commits 5 and 6 are fine.", bn: "সিফাতের ব্রাঞ্চে ছয়টা কমিট। ৪ নম্বর, \"search: rank by popularity\", দামের সর্টিং ভেঙে দিয়েছে। ৫ আর ৬ ঠিক আছে।"},
      q: {en: "How does he undo it?", bn: "কীভাবে ফিরিয়ে নেবে?"},
      opts: [
        {id: "reset", s: 20, t: {en: "git reset --hard to commit 3 and redo 5 and 6.", bn: "git reset --hard দিয়ে ৩ নম্বরে ফিরে ৫ আর ৬ আবার করা।"},
         res: {en: "It works, but he loses an hour of good work, and the branch was already pushed, so Joy's copy now disagrees.", bn: "কাজ হয়, কিন্তু এক ঘণ্টার ভালো কাজ হারায়, আর ব্রাঞ্চ আগেই পুশ করা ছিল, তাই জয়ের কপির সাথে এখন মেলে না।"}},
        {id: "revert", s: 100, t: {en: "git revert commit 4, run the tests, then redo ranking as a new small commit with a sorting test.", bn: "৪ নম্বর কমিট git revert, টেস্ট চালানো, তারপর সর্টিং টেস্টসহ নতুন ছোট কমিটে র‍্যাংকিং আবার করা।"},
         res: {en: "One command removes the bad change and keeps everything else. The history shows exactly what happened.", bn: "এক কমান্ডে খারাপ পরিবর্তন সরে যায়, বাকি সব থাকে। ইতিহাসে ঠিক দেখা যায় কী ঘটেছিল।"}},
        {id: "patch", s: 30, t: {en: "Ask the agent to fix sorting on top of everything.", bn: "সবকিছুর ওপরেই এজেন্টকে সর্টিং ঠিক করতে বলা।"},
         res: {en: "It adds a special case for price. Popularity ranking is still subtly wrong.", bn: "দামের জন্য একটা বিশেষ ক্ষেত্র যোগ করে। জনপ্রিয়তার র‍্যাংকিং এখনো সূক্ষ্মভাবে ভুল।"}},
        {id: "new", s: 0, t: {en: "Delete the branch and start the feature again.", bn: "ব্রাঞ্চ মুছে আবার ফিচার শুরু করা।"},
         res: {en: "Five good commits thrown away for one bad one.", bn: "একটা খারাপ কমিটের জন্য পাঁচটা ভালো কমিট ফেলে দেওয়া।"}}
      ],
      after: {h: {en: "Small commits pay off here", bn: "ছোট কমিটের লাভ এখানেই"}, t: {en: "Because commit 4 did one thing, undoing it is one clean step.", bn: "৪ নম্বর কমিট একটাই কাজ করেছিল, তাই ফিরিয়ে নেওয়াও এক পরিষ্কার ধাপ।"}},
      learnH: {en: "reset or revert?", bn: "reset নাকি revert?"},
      learn: [
        {en: "reset rewrites history: fine on your own unpushed work. revert adds an undo commit: safe once others have your commits.", bn: "reset ইতিহাস বদলে দেয়: নিজের পুশ না করা কাজে ঠিক আছে। revert একটা উল্টো কমিট যোগ করে: অন্যদের কাছে আপনার কমিট পৌঁছে গেলেও নিরাপদ।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "The small-diff loop", bn: "ছোট ডিফের চক্র"},
      p: {en: "Use this loop for every agent task. It takes a minute and saves hours.",
          bn: "এজেন্টের প্রতিটা কাজে এই চক্র ব্যবহার করুন। এক মিনিট লাগে, ঘণ্টার পর ঘণ্টা বাঁচায়।"},
      mock: {type: "term", title: "terminal", lines: [
        {t: "$ git switch -c feature/search", k: "cmd"},
        {t: "# … agent does ONE task …", k: "dim"},
        {t: "$ git diff --stat", k: "cmd"},
        {t: " api/src/search/service.ts | 24 ++++++---", k: "dim"},
        {t: " api/src/search/service.test.ts | 31 +++++++++", k: "dim"},
        {t: "$ git diff            # read every line", k: "cmd"},
        {t: "$ npm test -w api", k: "cmd"},
        {t: "✓ 48 passed", k: "ok"},
        {t: "$ git commit -am \"search: match Bangla product names\"", k: "cmd"},
        {t: "$ git revert 3b9f2c1    # if a commit turns out bad", k: "cmd"}
      ]},
      p2: {en: "Try it once on purpose: make a bad commit, then revert it. Knowing the undo is easy makes you braver with agents, in a safe way.",
           bn: "একবার ইচ্ছে করে চেষ্টা করুন: একটা খারাপ কমিট করুন, তারপর revert করুন। ফিরিয়ে নেওয়া সহজ জানলে এজেন্টের সাথে নিরাপদভাবে সাহসী হওয়া যায়।"},
      note: {en: "If git diff --stat shows more than about ten files for one task, stop and ask why.", bn: "এক কাজে git diff --stat যদি দশটার মতো ফাইলের বেশি দেখায়, থামুন আর জিজ্ঞেস করুন কেন।"}
    },
    {
      type: "outcome",
      h: {en: "Friday", bn: "শুক্রবার"},
      p: {en: "Search goes live. Joy's login bug is still being untangled.", bn: "সার্চ চালু হয়। জয়ের লগইনের বাগ এখনো খোলা হচ্ছে।"},
      events: [
        {when: {en: "Wednesday", bn: "বুধবার"}, choice: "d1", good: ["branch"], texts: {
          main: {en: "Sifat's changes mixed with Joy's on main. Two broken features, one tangled history.", bn: "main-এ সিফাতের পরিবর্তন জয়েরগুলোর সাথে মিশে গেল। দুটো ভাঙা ফিচার, একটা জট পাকানো ইতিহাস।"},
          branch: {en: "Six readable commits, each one tested.", bn: "ছয়টা পড়ার মতো কমিট, প্রতিটা টেস্ট করা।"},
          auto: {en: "Forty \"wip\" commits. Reviewing them was guesswork.", bn: "চল্লিশটা \"wip\" কমিট। রিভিউ করা হলো আন্দাজে।"},
          daily: {en: "Main stayed safe, but the branch was one lump to review.", bn: "main নিরাপদ রইল, কিন্তু রিভিউয়ের জন্য ব্রাঞ্চ একটা দলা।"}
        }},
        {when: {en: "Wednesday evening", bn: "বুধবার সন্ধ্যা"}, claims: "c1", need: {"2": "wrong", "3": "wrong"},
         good: {en: "Sifat shared the real numbers. The team talked about measuring, not feelings.", bn: "সিফাত আসল সংখ্যাগুলো জানাল। টিম অনুভূতি না, মাপজোক নিয়ে কথা বলল।"},
         bad: {en: "A wrong summary spread in the team chat and started an argument.", bn: "একটা ভুল সামারি টিমের চ্যাটে ছড়াল আর তর্ক শুরু হলো।"}},
        {when: {en: "Thursday", bn: "বৃহস্পতিবার"}, choice: "d2", good: ["revert"], texts: {
          reset: {en: "History rewritten after a push. Joy spent an hour fixing his copy.", bn: "পুশের পর ইতিহাস বদলানো। জয় এক ঘণ্টা তার কপি ঠিক করল।"},
          revert: {en: "One revert, one new commit, sorting tested. Done before lunch.", bn: "একটা revert, একটা নতুন কমিট, সর্টিং টেস্ট করা। দুপুরের আগেই শেষ।"},
          patch: {en: "Price sorting works. Popularity is quietly wrong.", bn: "দামের সর্টিং চলে। জনপ্রিয়তা চুপচাপ ভুল।"},
          new: {en: "The feature started over and slipped a week.", bn: "ফিচার আবার শুরু, এক সপ্তাহ পিছিয়ে গেল।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in the team's history", bn: "টিমের ইতিহাসে তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. Nobody can tell what changed when.", bn: "কম। কখন কী বদলেছে, কেউ বলতে পারে না।"},
        {en: "Fair. Safe, but hard to read.", bn: "মোটামুটি। নিরাপদ, কিন্তু পড়া কঠিন।"},
        {en: "High. Every change is small, named and undoable.", bn: "বেশি। প্রতিটা পরিবর্তন ছোট, নামসহ আর ফেরানো যায়।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Work on a branch. Keep main working.", bn: "ব্রাঞ্চে কাজ করুন। main চালু রাখুন।"},
    {en: "One task per commit, with a message that says what and why.", bn: "প্রতি কমিটে একটা কাজ, এমন মেসেজসহ যা বলে কী আর কেন।"},
    {en: "Read every diff before you commit. Too big to read means too big a task.", bn: "কমিটের আগে প্রতিটা ডিফ পড়ুন। পড়ার জন্য বড় মানে কাজটাই বড়।"},
    {en: "Undo with git revert once commits are shared.", bn: "কমিট শেয়ার হয়ে গেলে git revert দিয়ে ফেরান।"}
  ],
  tryIt: {en: "Do one agent task with the small-diff loop. Then make a deliberately bad commit and undo it with git revert.",
          bn: "ছোট ডিফের চক্র দিয়ে এজেন্টের একটা কাজ করুন। তারপর ইচ্ছে করে একটা খারাপ কমিট করে git revert দিয়ে ফেরান।"},
  discuss: [
    {en: "Have you ever felt fast with AI and later found the work needed redoing?", bn: "কখনো AI নিয়ে দ্রুত লেগেছে, আর পরে দেখেছেন কাজটা আবার করতে হচ্ছে?"},
    {en: "How would you measure whether AI tools actually help your team?", bn: "AI টুল আসলেই আপনার টিমকে সাহায্য করছে কিনা, কীভাবে মাপবেন?"},
    {en: "What's the largest diff you'd accept for one task?", bn: "এক কাজের জন্য সর্বোচ্চ কত বড় ডিফ আপনি মেনে নেবেন?"}
  ],
  links: [
    {n: "METR study (July 2025)", u: "https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/", d: {en: "The study page itself, with its limits.", bn: "গবেষণার নিজের পেজ, তার সীমাবদ্ধতাসহ।"}},
    {n: "git revert", u: "https://git-scm.com/docs/git-revert", d: {en: "Official docs for undoing a commit safely.", bn: "নিরাপদে কমিট ফেরানোর অফিসিয়াল ডকুমেন্টেশন।"}},
    {n: "Learn Git Branching", u: "https://learngitbranching.js.org/", d: {en: "Free, visual, interactive git practice.", bn: "ফ্রি, ছবিসহ, ইন্টারঅ্যাকটিভ git অনুশীলন।"}},
    {n: "Conventional Commits", u: "https://www.conventionalcommits.org/en/v1.0.0/", d: {en: "A simple format for clear commit messages.", bn: "পরিষ্কার কমিট মেসেজের একটা সহজ ফরম্যাট।"}}
  ]
};
