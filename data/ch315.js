/* Chapter 3.15: Three agents, one repo. Part 3. Code stays in English in both languages. */
TBYT.chapters[315] = {
  n: 315,
  title: {en: "Three agents, one repo", bn: "তিন এজেন্ট, এক রিপো"},
  mins: 16,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 8, Monday 10:00 am", bn: "৮ম সপ্তাহ, সোমবার সকাল ১০টা"},
      h: {en: "Three terminals, one folder", bn: "তিনটা টার্মিনাল, একটা ফোল্ডার"},
      p: {en: "Demo day is in two weeks. Sifat has three jobs: API search tests, a dashboard filter and the app's delivery-date screen. He opens three terminals and starts three agents in the same folder.",
          bn: "ডেমো ডে দুই সপ্তাহ পরে। সিফাতের তিনটা কাজ: API সার্চের টেস্ট, ড্যাশবোর্ডের ফিল্টার আর অ্যাপের ডেলিভারি-তারিখের স্ক্রিন। সে তিনটা টার্মিনাল খুলে একই ফোল্ডারে তিনটা এজেন্ট চালু করে।"},
      side: {type: "term", title: "terminal 2", lines: [
        {t: "agent-2: running npm install to add a date library…", k: "dim"},
        {t: "agent-1: tests failing: package-lock.json changed underneath me", k: "err"},
        {t: "agent-3: \"cleaning up unrelated changes\": git checkout -- web/", k: "warn"},
        {t: "agent-2: my filter component disappeared?", k: "err"}
      ]},
      p2: {en: "Each agent thinks it's alone. Each one is tidying up after the others.",
           bn: "প্রতিটা এজেন্ট ভাবে সে একা। প্রত্যেকে অন্যদের কাজ \"গুছিয়ে\" দিচ্ছে।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "spec",
      tag: {en: "Decision 1 of 3 · Spec", bn: "সিদ্ধান্ত ১/৩ · স্পেক"},
      h: {en: "How to run them side by side", bn: "পাশাপাশি কীভাবে চালাবেন"},
      p: {en: "Sifat stops all three. How should he restart?", bn: "সিফাত তিনটাই থামায়। আবার কীভাবে শুরু করবে?"},
      q: {en: "Pick the setup.", bn: "সেটআপ বাছুন।"},
      opts: [
        {id: "same", s: 0, t: {en: "Same folder, but tell each agent \"don't touch the others' files\".", bn: "একই ফোল্ডার, কিন্তু প্রতিটা এজেন্টকে বলা \"অন্যদের ফাইলে হাত দেবে না\"।"},
         res: {en: "They still share one lockfile, one build folder and one git index. The next collision comes within the hour.", bn: "তবুও তারা একটা লকফাইল, একটা বিল্ড ফোল্ডার আর একটা git ইনডেক্স ভাগ করে। এক ঘণ্টার মধ্যে পরের সংঘর্ষ।"}},
        {id: "worktree", s: 100, t: {en: "One git worktree per agent, each on its own branch, each told which folders it owns.", bn: "প্রতিটা এজেন্টের জন্য একটা করে git worktree, প্রতিটা নিজের ব্রাঞ্চে, প্রত্যেককে বলা কোন ফোল্ডার তার।"},
         res: {en: "Three folders that share one history. Nobody steps on anybody. Each branch merges when it's ready.", bn: "তিনটা ফোল্ডার, ইতিহাস একটাই। কেউ কারো পায়ে পা দেয় না। প্রতিটা ব্রাঞ্চ তৈরি হলে মার্জ হয়।"}},
        {id: "clones", s: 50, t: {en: "Three separate clones of the repo.", bn: "রিপোর তিনটা আলাদা ক্লোন।"},
         res: {en: "Safe, but three copies of node_modules on an 8 GB laptop, and remembering to pull in each one.", bn: "নিরাপদ, কিন্তু ৮ জিবির ল্যাপটপে node_modules-এর তিনটা কপি, আর প্রতিটাতে pull করার কথা মনে রাখা।"}},
        {id: "serial", s: 50, t: {en: "Forget parallel. One agent, one task at a time.", bn: "সমান্তরাল বাদ। একটা এজেন্ট, একবারে একটা কাজ।"},
         res: {en: "Safe and simple. Slower, but often the right choice for a beginner.", bn: "নিরাপদ আর সহজ। ধীর, তবে নতুনদের জন্য প্রায়ই সঠিক সিদ্ধান্ত।"}}
      ],
      after: {h: {en: "Separate desks", bn: "আলাদা টেবিল"}, t: {en: "A worktree is a second working folder for the same repo. Each agent gets its own desk, and git keeps the shared history.", bn: "worktree হলো একই রিপোর দ্বিতীয় কাজের ফোল্ডার। প্রতিটা এজেন্ট পায় নিজের টেবিল, আর git রাখে যৌথ ইতিহাস।"}},
      learnH: {en: "Parallel isn't free", bn: "সমান্তরাল বিনা খরচে না"},
      learn: [
        {en: "Three agents means three diffs to read and three budgets spent. Only run in parallel what you can review in parallel.", bn: "তিনটা এজেন্ট মানে পড়ার জন্য তিনটা ডিফ, আর তিনটা বাজেট খরচ। যতটা একসাথে রিভিউ করতে পারবেন, ততটাই সমান্তরালে চালান।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "What keeps parallel agents apart", bn: "সমান্তরাল এজেন্টদের কী আলাদা রাখে"},
      p: {en: "Turn on each safeguard and watch the collisions disappear.", bn: "প্রতিটা সুরক্ষা চালু করে দেখুন সংঘর্ষগুলো কীভাবে মিলিয়ে যায়।"},
      w: {
        toggles: [
          {id: "wt", t: {en: "Worktree per agent", bn: "এজেন্টপ্রতি worktree"}, on: false},
          {id: "own", t: {en: "Clear folder ownership", bn: "ফোল্ডারের স্পষ্ট মালিকানা"}, on: false},
          {id: "contract", t: {en: "Shared contract changed first", bn: "যৌথ কন্ট্রাক্ট আগে বদলানো"}, on: false}
        ],
        nodes: [
          {t: {en: "Agents share one working folder", bn: "এজেন্টরা একটা কাজের ফোল্ডার ভাগ করে"}, d: {en: "One npm install or git checkout hits everyone.", bn: "একটা npm install বা git checkout সবার ওপর পড়ে।"}, k: "bad", unless: "wt"},
          {t: {en: "Three folders, three branches", bn: "তিনটা ফোল্ডার, তিনটা ব্রাঞ্চ"}, k: "good", need: "wt"},
          {t: {en: "Two agents both \"improve\" the shared types file", bn: "দুই এজেন্টই যৌথ টাইপ ফাইল \"উন্নত\" করে"}, d: {en: "A merge conflict waits at the end.", bn: "শেষে একটা মার্জ কনফ্লিক্ট অপেক্ষা করছে।"}, k: "warn", unless: "own"},
          {t: {en: "Each prompt says: you may edit only app/lib/delivery", bn: "প্রতিটা প্রম্পটে লেখা: তুমি শুধু app/lib/delivery বদলাতে পারো"}, d: {en: "Anything outside gets proposed, not changed.", bn: "বাইরের কিছু হলে প্রস্তাব, বদল না।"}, k: "good", need: "own"},
          {t: {en: "The dashboard and app guess the new API field differently", bn: "ড্যাশবোর্ড আর অ্যাপ নতুন API ফিল্ড আলাদাভাবে আন্দাজ করে"}, k: "bad", unless: "contract"},
          {t: {en: "openapi.yaml changes first, alone; both clients are regenerated", bn: "আগে একা openapi.yaml বদলায়; দুই ক্লায়েন্ট আবার জেনারেট হয়"}, d: {en: "Then the parallel work starts from the same truth.", bn: "তারপর সমান্তরাল কাজ শুরু হয় একই সত্য থেকে।"}, k: "good", need: "contract"},
          {t: {en: "Three branches merge cleanly before lunch", bn: "দুপুরের আগে তিনটা ব্রাঞ্চ পরিষ্কারভাবে মার্জ"}, k: "good", need: ["wt", "own", "contract"]}
        ],
        base: {en: "Parallel work is a planning problem first. The tools only help once the work is split well.", bn: "সমান্তরাল কাজ আগে প্ল্যানের সমস্যা। কাজ ভালোভাবে ভাগ হলে তবেই টুল সাহায্য করে।"},
        notes: [
          {id: "wt", t: {en: "git worktree add ../pd-search -b feature/search creates a new folder on a new branch.", bn: "git worktree add ../pd-search -b feature/search নতুন ব্রাঞ্চে একটা নতুন ফোল্ডার বানায়।"}},
          {id: "own", t: {en: "Ownership by folder is simplest. Shared files get one owner.", bn: "ফোল্ডার ধরে মালিকানা সবচেয়ে সহজ। যৌথ ফাইলের একজনই মালিক।"}},
          {id: "contract", t: {en: "This is chapter 3.10 again: the contract is the shared truth.", bn: "এটা আবার ৩.১০ অধ্যায়: কন্ট্রাক্টই যৌথ সত্য।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Independent tasks run well in parallel. Tasks that change shared things run first and alone.", bn: "স্বাধীন কাজ সমান্তরালে ভালো চলে। যৌথ জিনিস বদলানোর কাজ চলে আগে আর একা।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "spec",
      tag: {en: "Decision 2 of 3 · Spec", bn: "সিদ্ধান্ত ২/৩ · স্পেক"},
      h: {en: "Which tasks can run side by side?", bn: "কোন কাজগুলো পাশাপাশি চলতে পারে?"},
      p: {en: "Tap the tasks that are safe to run in parallel worktrees.", bn: "যে কাজগুলো সমান্তরাল worktree-তে চালানো নিরাপদ, সেগুলোতে চাপুন।"},
      on: {en: "Parallel", bn: "সমান্তরাল"}, off: {en: "Alone", bn: "একা"}, onIcon: "⫴", offIcon: "1",
      doneBtn: {en: "Plan the week", bn: "সপ্তাহের প্ল্যান"},
      resH: {en: "Your plan, compared with Tania apu's", bn: "আপনার প্ল্যান, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "Flutter delivery-date screen (only app/lib/delivery)", bn: "Flutter ডেলিভারি-তারিখের স্ক্রিন (শুধু app/lib/delivery)"}, why: {en: "Its own folder, uses an existing API.", bn: "নিজের ফোল্ডার, আগে থেকে থাকা API ব্যবহার করে।"}},
        {k: "yes", t: {en: "Dashboard filter by area (only web/src/orders)", bn: "এলাকা ধরে ড্যাশবোর্ড ফিল্টার (শুধু web/src/orders)"}, why: {en: "Its own folder, no shared files.", bn: "নিজের ফোল্ডার, কোনো যৌথ ফাইল নেই।"}},
        {k: "yes", t: {en: "More tests for search ranking (only api/src/search)", bn: "সার্চ র‍্যাংকিংয়ের আরও টেস্ট (শুধু api/src/search)"}, why: {en: "Adds tests, touches nothing else.", bn: "টেস্ট যোগ করে, আর কিছুতে হাত দেয় না।"}},
        {k: "no", t: {en: "Rename the order status values everywhere", bn: "সব জায়গায় অর্ডারের স্ট্যাটাসের মানগুলোর নাম বদলানো"}, why: {en: "Touches every part of the code. Do it alone, then rebase the others.", bn: "কোডের সব অংশে হাত দেয়। একা করুন, তারপর বাকিগুলো rebase করুন।"}},
        {k: "no", t: {en: "Upgrade Node and all packages", bn: "Node আর সব প্যাকেজ আপগ্রেড"}, why: {en: "Changes the lockfile every branch depends on.", bn: "যে লকফাইলের ওপর প্রতিটা ব্রাঞ্চ নির্ভর করে, তা বদলায়।"}},
        {k: "no", t: {en: "Add a field to the orders API contract", bn: "অর্ডার API কন্ট্রাক্টে একটা ফিল্ড যোগ"}, why: {en: "Both clients depend on it. Change it first, alone.", bn: "দুই ক্লায়েন্টই এর ওপর নির্ভর করে। আগে, একা বদলান।"}}
      ],
      good: {en: "Three independent tasks in parallel; shared changes first and alone.", bn: "তিনটা স্বাধীন কাজ সমান্তরালে; যৌথ পরিবর্তন আগে আর একা।"},
      miss: {en: "A safe parallel task was held back. Not harmful, just slower.", bn: "একটা নিরাপদ সমান্তরাল কাজ আটকে রাখা হলো। ক্ষতি নেই, শুধু ধীর।"},
      over: {en: "A task that changes shared things is running beside others. Expect conflicts.", bn: "যৌথ জিনিস বদলানোর একটা কাজ অন্যদের পাশে চলছে। কনফ্লিক্টের জন্য তৈরি থাকুন।"},
      learnH: {en: "The test", bn: "টেস্টটা"},
      learn: [
        {en: "If two tasks could change the same file, they don't run in parallel.", bn: "দুটো কাজ যদি একই ফাইল বদলাতে পারে, তাহলে সেগুলো সমান্তরালে চলে না।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "quality",
      tag: {en: "Decision 3 of 3 · Quality", bn: "সিদ্ধান্ত ৩/৩ · কোয়ালিটি"},
      h: {en: "A merge conflict anyway", bn: "তবুও মার্জ কনফ্লিক্ট"},
      p: {en: "Joy ran his own agent on the contract while Sifat's branches were open. Now openapi.yaml conflicts.", bn: "সিফাতের ব্রাঞ্চগুলো খোলা থাকতেই জয় নিজের এজেন্ট দিয়ে কন্ট্রাক্টে কাজ করেছে। এখন openapi.yaml-এ কনফ্লিক্ট।"},
      mock: {type: "code", file: "api/openapi.yaml", start: 88, lines: [
        {t: "<<<<<<< feature/filter", hl: true},
        "        area: { type: string }",
        {t: "=======", hl: true},
        "        areaId: { type: integer }",
        {t: ">>>>>>> feature/joy-areas", hl: true}
      ]},
      q: {en: "How is it resolved?", bn: "কীভাবে সমাধান হবে?"},
      opts: [
        {id: "agent", s: 30, t: {en: "Let an agent pick a side and accept its result.", bn: "এজেন্টকে একটা পক্ষ বেছে নিতে দেওয়া আর ফল মেনে নেওয়া।"},
         res: {en: "It keeps area. Joy's app code, which expects areaId, now fails at runtime, not at build time.", bn: "area রাখে। জয়ের অ্যাপ কোড, যা areaId আশা করে, এখন বিল্ডের সময় না, চলার সময় ফেইল করে।"}},
        {id: "talk", s: 100, t: {en: "Sifat and Joy decide together (areaId), fix the YAML by hand, regenerate both clients, and run every test.", bn: "সিফাত আর জয় একসাথে ঠিক করে (areaId), হাতে YAML ঠিক করে, দুই ক্লায়েন্ট আবার জেনারেট করে, আর সব টেস্ট চালায়।"},
         res: {en: "The generated clients make the dashboard filter fail to build. Two lines fix it. Nothing reaches a shop owner broken.", bn: "জেনারেট করা ক্লায়েন্টের কারণে ড্যাশবোর্ডের ফিল্টার বিল্ডে ফেইল করে। দুই লাইনে ঠিক। ভাঙা অবস্থায় কিছুই দোকানমালিকের কাছে পৌঁছায় না।"}},
        {id: "first", s: 20, t: {en: "Keep whichever branch merged first and throw the other away.", bn: "যে ব্রাঞ্চ আগে মার্জ হয়েছে সেটা রেখে অন্যটা ফেলে দেওয়া।"},
         res: {en: "Joy loses a day's work for a naming choice nobody discussed.", bn: "কেউ আলোচনা করেনি এমন একটা নামের সিদ্ধান্তের জন্য জয় এক দিনের কাজ হারায়।"}},
        {id: "force", s: 0, t: {en: "git push --force to make the conflict go away.", bn: "কনফ্লিক্ট দূর করতে git push --force।"},
         res: {en: "Joy's commits vanish from the shared branch. Tania apu spends the evening recovering them.", bn: "যৌথ ব্রাঞ্চ থেকে জয়ের কমিটগুলো উধাও। তানিয়া আপু সন্ধ্যা কাটান সেগুলো উদ্ধার করে।"}}
      ],
      after: {h: {en: "Conflicts are conversations", bn: "কনফ্লিক্ট মানে আলাপ"}, t: {en: "A conflict means two people, or two agents, made different decisions. A person decides which one is right, then tests prove it.", bn: "কনফ্লিক্ট মানে দুজন মানুষ, বা দুটো এজেন্ট, আলাদা সিদ্ধান্ত নিয়েছে। কোনটা ঠিক তা একজন মানুষ ঠিক করে, তারপর টেস্ট প্রমাণ করে।"}},
      learnH: {en: "Never force-push shared branches", bn: "যৌথ ব্রাঞ্চে কখনো force-push না"},
      learn: [
        {en: "Force-pushing rewrites what others already have. Many teams block it on main. Agents should never be allowed to do it.", bn: "force-push অন্যদের হাতে থাকা জিনিস বদলে দেয়। অনেক টিম main-এ এটা বন্ধ রাখে। এজেন্টকে কখনো এর অনুমতি দেওয়া উচিত না।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Worktrees in four commands", bn: "চার কমান্ডে worktree"},
      p: {en: "From your repo's folder, create one worktree per task. Each is a normal folder; open an agent in it.",
          bn: "রিপোর ফোল্ডার থেকে প্রতিটা কাজের জন্য একটা worktree বানান। প্রতিটা সাধারণ ফোল্ডার; তার ভেতরে এজেন্ট খুলুন।"},
      mock: {type: "term", title: "terminal", lines: [
        {t: "$ git worktree add ../pd-filter -b feature/filter", k: "cmd"},
        {t: "$ git worktree add ../pd-delivery -b feature/delivery", k: "cmd"},
        {t: "$ git worktree list", k: "cmd"},
        {t: "~/pasher-dokan        7c1e0a2 [main]", k: "dim"},
        {t: "~/pd-filter           7c1e0a2 [feature/filter]", k: "dim"},
        {t: "~/pd-delivery         7c1e0a2 [feature/delivery]", k: "dim"},
        {t: "$ git worktree remove ../pd-filter    # after merging", k: "cmd"}
      ]},
      p2: {en: "Start each agent with its owned folders in the first line: \"You may edit only web/src/orders. Propose anything else.\"",
           bn: "প্রতিটা এজেন্ট শুরু করুন প্রথম লাইনে তার ফোল্ডারগুলো বলে: \"তুমি শুধু web/src/orders বদলাতে পারো। বাকি কিছু হলে প্রস্তাব দাও।\""},
      note: {en: "On an 8 GB laptop, two agents at once is usually the practical limit, especially with local models.", bn: "৮ জিবির ল্যাপটপে সাধারণত একসাথে দুটো এজেন্টই বাস্তব সীমা, বিশেষ করে লোকাল মডেলে।"}
    },
    {
      type: "outcome",
      h: {en: "End of week 8", bn: "৮ম সপ্তাহের শেষ"},
      p: {en: "Three features are ready for demo day.", bn: "ডেমো ডে-র জন্য তিনটা ফিচার তৈরি।"},
      events: [
        {when: {en: "Monday", bn: "সোমবার"}, choice: "d1", good: ["worktree"], texts: {
          same: {en: "Another collision by noon. A lost filter component had to be rewritten.", bn: "দুপুরের মধ্যে আরেকটা সংঘর্ষ। হারানো ফিল্টার কম্পোনেন্ট আবার লিখতে হলো।"},
          worktree: {en: "Three agents, three folders, no collisions.", bn: "তিনটা এজেন্ট, তিনটা ফোল্ডার, কোনো সংঘর্ষ নেই।"},
          clones: {en: "Safe, but the laptop ran out of disk space on Wednesday.", bn: "নিরাপদ, কিন্তু বুধবার ল্যাপটপের ডিস্ক ভরে গেল।"},
          serial: {en: "Slow and steady. Everything got done, one by one.", bn: "ধীর কিন্তু স্থির। একে একে সব শেষ হলো।"}
        }},
        {when: {en: "Tuesday", bn: "মঙ্গলবার"}, pick: "p1",
         good: {en: "Parallel where safe, alone where shared. Merges were boring, which is good.", bn: "যেখানে নিরাপদ সেখানে সমান্তরাল, যেখানে যৌথ সেখানে একা। মার্জ ছিল একঘেয়ে, আর সেটাই ভালো।"},
         bad: {en: "A shared change ran beside the others and caused a day of conflicts.", bn: "একটা যৌথ পরিবর্তন অন্যদের পাশে চলল আর এক দিনের কনফ্লিক্ট বাঁধাল।"}},
        {when: {en: "Thursday", bn: "বৃহস্পতিবার"}, choice: "d2", good: ["talk"], texts: {
          agent: {en: "The app crashed on the area screen in testing. Found just in time.", bn: "টেস্টিংয়ে এলাকার স্ক্রিনে অ্যাপ ক্র্যাশ করল। ঠিক সময়ে ধরা পড়ল।"},
          talk: {en: "One decision, two regenerated clients, every test green.", bn: "একটা সিদ্ধান্ত, দুটো আবার জেনারেট করা ক্লায়েন্ট, সব টেস্ট সবুজ।"},
          first: {en: "Joy redid his work, and was not happy about it.", bn: "জয় তার কাজ আবার করল, আর খুশি হলো না।"},
          force: {en: "An evening of recovery. Force-push is now blocked on shared branches.", bn: "উদ্ধারে একটা সন্ধ্যা। যৌথ ব্রাঞ্চে এখন force-push বন্ধ।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in parallel work", bn: "সমান্তরাল কাজে তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. \"One agent at a time, please.\"", bn: "কম। \"দয়া করে একবারে একটা এজেন্ট।\""},
        {en: "Fair. It works when it's planned.", bn: "মোটামুটি। প্ল্যান থাকলে কাজ করে।"},
        {en: "High. Split well, merged calmly.", bn: "বেশি। ভালোভাবে ভাগ, শান্তভাবে মার্জ।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "One worktree and one branch per parallel agent.", bn: "প্রতিটা সমান্তরাল এজেন্টের জন্য একটা worktree আর একটা ব্রাঞ্চ।"},
    {en: "Tell each agent which folders it owns. Shared files get one owner.", bn: "প্রতিটা এজেন্টকে বলুন কোন ফোল্ডার তার। যৌথ ফাইলের একজনই মালিক।"},
    {en: "Change shared contracts first and alone.", bn: "যৌথ কন্ট্রাক্ট আগে আর একা বদলান।"},
    {en: "Resolve conflicts with people and tests, never with force-push.", bn: "কনফ্লিক্টের সমাধান মানুষ আর টেস্ট দিয়ে, force-push দিয়ে কখনো না।"}
  ],
  tryIt: {en: "Create two worktrees in a practice repo, run a small agent task in each, and merge both branches.",
          bn: "একটা অনুশীলনের রিপোতে দুটো worktree বানান, প্রতিটাতে এজেন্টের একটা ছোট কাজ চালান, আর দুটো ব্রাঞ্চই মার্জ করুন।"},
  discuss: [
    {en: "How many agents can you review at once without losing track?", bn: "খেই না হারিয়ে একসাথে কয়টা এজেন্টের কাজ রিভিউ করতে পারবেন?"},
    {en: "Which files in your project are shared by everyone?", bn: "আপনার প্রজেক্টে কোন ফাইলগুলো সবাই ভাগ করে?"},
    {en: "Should agents be allowed to push at all? Who decides?", bn: "এজেন্টের কি পুশ করার অনুমতি থাকা উচিত? কে ঠিক করবে?"}
  ],
  links: [
    {n: "git worktree", u: "https://git-scm.com/docs/git-worktree", d: {en: "Official docs for multiple working folders.", bn: "একাধিক কাজের ফোল্ডারের অফিসিয়াল ডকুমেন্টেশন।"}},
    {n: "Pro Git: basic merge conflicts", u: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging", d: {en: "Free book chapter on branching and resolving conflicts.", bn: "ব্রাঞ্চিং আর কনফ্লিক্ট সমাধান নিয়ে ফ্রি বইয়ের অধ্যায়।"}},
    {n: "GitHub: protected branches", u: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches", d: {en: "Block force-pushes and require reviews on main.", bn: "main-এ force-push বন্ধ আর রিভিউ বাধ্যতামূলক করা।"}},
    {n: "Learn Git Branching", u: "https://learngitbranching.js.org/", d: {en: "Practise merges and rebases visually, for free.", bn: "ছবিসহ মার্জ আর rebase অনুশীলন, ফ্রিতে।"}}
  ]
};
