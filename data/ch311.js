/* Chapter 3.11: Plan in phases. Part 3. Code stays in English in both languages. */
TBYT.chapters[311] = {
  n: 311,
  title: {en: "Plan in phases", bn: "ধাপে ধাপে প্ল্যান"},
  mins: 16,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 6, Monday 10:00 am", bn: "৬ষ্ঠ সপ্তাহ, সোমবার সকাল ১০টা"},
      h: {en: "One spec, three places", bn: "এক স্পেক, তিন জায়গা"},
      p: {en: "Karim bhai approved the loyalty spec: every 10th order, 50 taka off. It touches the Node API, the React dashboard and the printed receipt.",
          bn: "করিম ভাই লয়্যালটি স্পেক অনুমোদন করেছেন: প্রতি ১০ম অর্ডারে ৫০ টাকা ছাড়। এতে হাত পড়বে Node API, React ড্যাশবোর্ড আর ছাপা রসিদে।"},
      side: {type: "ai", name: {en: "Coding agent", bn: "কোডিং এজেন্ট"}, user: {en: "Implement docs/specs/loyalty.spec.md", bn: "docs/specs/loyalty.spec.md বাস্তবায়ন করো"},
        intro: {en: "On it! I'll update the database, services, routes, dashboard and receipts…", bn: "শুরু করছি! ডেটাবেস, সার্ভিস, রাউট, ড্যাশবোর্ড আর রসিদ আপডেট করছি…"},
        list: [{en: "41 files changed, 2,310 insertions", bn: "৪১টা ফাইল বদলেছে, ২,৩১০টা লাইন যোগ"}],
        outro: {en: "Done! Everything is implemented.", bn: "শেষ! সবকিছু বাস্তবায়ন করা হয়েছে।"}},
      p2: {en: "That was Joy's attempt last month on a different feature. It took Tania apu two days to review, and a bug still slipped through.",
           bn: "এটা ছিল গত মাসে আরেকটা ফিচারে জয়ের চেষ্টা। তানিয়া আপুর রিভিউ করতে দুই দিন লেগেছিল, তবুও একটা বাগ ফসকে গিয়েছিল।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "spec",
      tag: {en: "Decision 1 of 3 · Spec", bn: "সিদ্ধান্ত ১/৩ · স্পেক"},
      h: {en: "How does Sifat start?", bn: "সিফাত কীভাবে শুরু করবে?"},
      p: {en: "He has the spec and a free agent with a limited daily budget.", bn: "তার কাছে স্পেক আর সীমিত দৈনিক বাজেটের একটা ফ্রি এজেন্ট।"},
      q: {en: "Pick his start.", bn: "তার শুরুটা বাছুন।"},
      opts: [
        {id: "all", s: 20, t: {en: "\"Implement the spec.\" One go, like Joy.", bn: "\"স্পেকটা বাস্তবায়ন করো।\" এক টানে, জয়ের মতো।"},
         res: {en: "Thirty-five files change. It looks finished. Nobody can tell which part works.", bn: "পঁয়ত্রিশটা ফাইল বদলায়। দেখে শেষ মনে হয়। কোন অংশ কাজ করে, কেউ বলতে পারে না।"}},
        {id: "plan", s: 100, t: {en: "\"Read the spec and the code. Write PLAN.md: numbered tasks, each with the files it touches and the test that proves it. Don't write code yet.\"", bn: "\"স্পেক আর কোড পড়ো। PLAN.md লেখো: নম্বর দেওয়া কাজ, প্রতিটাতে কোন ফাইলে হাত পড়বে আর কোন টেস্ট তা প্রমাণ করবে। এখনই কোড না।\""},
         res: {en: "Five tasks come back. Sifat spots one problem: task 2 changes the receipt before the API knows the count. He swaps them.", bn: "পাঁচটা কাজ ফেরত আসে। সিফাত একটা সমস্যা ধরে: API গণনা জানার আগেই ২ নম্বর কাজ রসিদ বদলাচ্ছে। সে ক্রম উল্টে দেয়।"}},
        {id: "noreview", s: 40, t: {en: "Ask for a plan, then say \"looks good, go\" without reading it.", bn: "প্ল্যান চায়, তারপর না পড়েই বলে \"ঠিক আছে, শুরু করো\"।"},
         res: {en: "The plan had the wrong order. The agent follows it faithfully into the same wall.", bn: "প্ল্যানে ক্রম ভুল ছিল। এজেন্ট বিশ্বস্তভাবে তা মেনে একই দেয়ালে ধাক্কা খায়।"}},
        {id: "chat", s: 0, t: {en: "Keep one chat open all day and paste the spec again whenever the agent forgets it.", bn: "সারাদিন একটা চ্যাট খোলা রাখা, আর এজেন্ট ভুলে গেলেই আবার স্পেক পেস্ট করা।"},
         res: {en: "By 3 pm the chat is so long that the agent mixes up the old and new rules. The daily limit runs out at 4.", bn: "বিকেল ৩টার মধ্যে চ্যাট এত লম্বা যে এজেন্ট পুরোনো আর নতুন নিয়ম গুলিয়ে ফেলে। ৪টায় দৈনিক সীমা শেষ।"}}
      ],
      after: {h: {en: "Plan, then do", bn: "আগে প্ল্যান, তারপর কাজ"}, t: {en: "Reading a five-line plan takes two minutes. Reading 2,000 lines of code that followed a bad plan takes two days.", bn: "পাঁচ লাইনের প্ল্যান পড়তে দুই মিনিট লাগে। খারাপ প্ল্যান মেনে লেখা ২,০০০ লাইন কোড পড়তে লাগে দুই দিন।"}},
      learnH: {en: "Five phases", bn: "পাঁচটা ধাপ"},
      learn: [
        {en: "Discuss (what and why), plan (tasks and tests), execute (one task), verify (run the test, look at it), ship (commit). Then the next task.", bn: "আলোচনা (কী আর কেন), প্ল্যান (কাজ আর টেস্ট), কাজ (একটা কাজ), যাচাই (টেস্ট চালানো, নিজে দেখা), ডেলিভারি (কমিট)। তারপর পরের কাজ।"},
        {en: "Many tools have a plan mode that can read but not edit. Use it for the first two phases.", bn: "অনেক টুলে প্ল্যান মোড আছে, যেখানে পড়া যায় কিন্তু বদলানো যায় না। প্রথম দুই ধাপে সেটা ব্যবহার করুন।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Why small tasks in fresh chats work", bn: "নতুন চ্যাটে ছোট কাজ কেন কাজ করে"},
      p: {en: "Turn on the habits and follow the same feature through a day.", bn: "অভ্যাসগুলো চালু করুন, আর একই ফিচারকে সারাদিন অনুসরণ করুন।"},
      w: {
        toggles: [
          {id: "plan", t: {en: "Written plan with tests", bn: "টেস্টসহ লেখা প্ল্যান"}, on: false},
          {id: "fresh", t: {en: "Fresh chat per task", bn: "প্রতি কাজে নতুন চ্যাট"}, on: false},
          {id: "verify", t: {en: "Verify before the next task", bn: "পরের কাজের আগে যাচাই"}, on: false}
        ],
        nodes: [
          {t: {en: "The agent guesses the order of work", bn: "এজেন্ট কাজের ক্রম আন্দাজ করে"}, d: {en: "It starts with the part it has seen most often, not the part everything depends on.", bn: "যে অংশ সে সবচেয়ে বেশি দেখেছে তা দিয়ে শুরু করে, যার ওপর সব নির্ভর করে তা দিয়ে না।"}, k: "bad", unless: "plan"},
          {t: {en: "PLAN.md: 5 tasks, each with files and a test", bn: "PLAN.md: ৫টা কাজ, প্রতিটাতে ফাইল আর টেস্ট"}, d: {en: "Sifat reviews it in two minutes and fixes the order.", bn: "সিফাত দুই মিনিটে রিভিউ করে ক্রম ঠিক করে।"}, k: "good", need: "plan"},
          {t: {en: "One chat grows past 60,000 tokens", bn: "একটা চ্যাট ৬০,০০০ টোকেন ছাড়িয়ে যায়"}, d: {en: "Early instructions get lost in the middle. Each message costs more.", bn: "শুরুর ইনস্ট্রাকশন মাঝখানে হারিয়ে যায়। প্রতিটা মেসেজের খরচ বাড়ে।"}, k: "warn", unless: "fresh"},
          {t: {en: "Each task starts clean: spec, PLAN.md, the files it needs", bn: "প্রতিটা কাজ পরিষ্কারভাবে শুরু: স্পেক, PLAN.md, দরকারি ফাইল"}, d: {en: "About 6,000 tokens per task. The agent sees only what matters.", bn: "প্রতি কাজে প্রায় ৬,০০০ টোকেন। এজেন্ট শুধু দরকারি অংশ দেখে।"}, k: "good", need: "fresh"},
          {t: {en: "Task 3's bug is built on by tasks 4 and 5", bn: "৩ নম্বর কাজের বাগের ওপর ৪ আর ৫ নম্বর কাজ দাঁড়ায়"}, d: {en: "Found on Friday, in three places.", bn: "শুক্রবারে ধরা পড়ে, তিন জায়গায়।"}, k: "bad", unless: "verify"},
          {t: {en: "Task 3 fails its check and is fixed at once", bn: "৩ নম্বর কাজ যাচাইয়ে ফেইল, সাথে সাথে ঠিক"}, d: {en: "One small commit per task. Any of them can be undone.", bn: "প্রতি কাজে একটা ছোট কমিট। যেকোনোটা ফিরিয়ে নেওয়া যায়।"}, k: "good", need: "verify"},
          {t: {en: "Feature done on Wednesday, five clean commits", bn: "বুধবারে ফিচার শেষ, পাঁচটা পরিষ্কার কমিট"}, k: "good", need: ["plan", "fresh", "verify"]}
        ],
        base: {en: "The same agent can write all five tasks. The difference is whether a person checks the route and each stop.", bn: "একই এজেন্ট পাঁচটা কাজই লিখতে পারে। পার্থক্য হলো একজন মানুষ পথ আর প্রতিটা থামার জায়গা যাচাই করছে কিনা।"},
        notes: [
          {id: "plan", t: {en: "The plan is a file in the repo, so the next chat, and the next person, can read it.", bn: "প্ল্যান রিপোর একটা ফাইল, তাই পরের চ্যাট, আর পরের মানুষও তা পড়তে পারে।"}},
          {id: "fresh", t: {en: "Models use information at the start and end of a long input better than the middle. Short contexts avoid the problem.", bn: "লম্বা ইনপুটের মাঝখানের চেয়ে শুরু আর শেষের তথ্য মডেল ভালোভাবে ব্যবহার করে। ছোট কনটেক্সটে এই সমস্যা হয় না।"}},
          {id: "verify", t: {en: "Verify means run the test and look at the result yourself, not ask the agent if it worked.", bn: "যাচাই মানে টেস্ট চালানো আর নিজে ফল দেখা, এজেন্টকে জিজ্ঞেস করা না যে কাজ হয়েছে কিনা।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "A good task fits in one fresh chat, changes a few files, and ends with a test you can run.", bn: "ভালো কাজ একটা নতুন চ্যাটে ধরে যায়, কয়েকটা ফাইল বদলায়, আর এমন টেস্টে শেষ হয় যা আপনি চালাতে পারেন।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "spec",
      tag: {en: "Decision 2 of 3 · Spec", bn: "সিদ্ধান্ত ২/৩ · স্পেক"},
      h: {en: "Which tasks are the right size?", bn: "কোন কাজগুলো সঠিক আকারের?"},
      p: {en: "A draft plan has mixed task sizes. Keep the ones that fit in one fresh chat with a clear test.", bn: "ড্রাফট প্ল্যানে নানা আকারের কাজ। যেগুলো একটা নতুন চ্যাটে ধরে আর যার পরিষ্কার টেস্ট আছে, সেগুলো রাখুন।"},
      on: {en: "Keep", bn: "রাখো"}, off: {en: "Split", bn: "ভাঙো"}, onIcon: "✓", offIcon: "✂",
      doneBtn: {en: "Finish the plan", bn: "প্ল্যান শেষ করুন"},
      resH: {en: "Your plan, compared with Tania apu's", bn: "আপনার প্ল্যান, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "Count completed orders per phone number in OrderService, with a unit test", bn: "OrderService-এ ফোন নম্বর ধরে সম্পন্ন অর্ডার গোনা, ইউনিট টেস্টসহ"}, why: {en: "One service, one test, clear result.", bn: "একটা সার্ভিস, একটা টেস্ট, পরিষ্কার ফল।"}},
        {k: "yes", t: {en: "Apply 50 tk off on the 10th completed order, with the three tests from the spec", bn: "১০ম সম্পন্ন অর্ডারে ৫০ টাকা ছাড়, স্পেকের তিনটা টেস্টসহ"}, why: {en: "The heart of the feature, tested exactly as agreed.", bn: "ফিচারের মূল অংশ, ঠিক যেমন ঠিক হয়েছে তেমনভাবে টেস্ট করা।"}},
        {k: "yes", t: {en: "Show \"Order N of 10\" in the dashboard order screen, checked against the API", bn: "ড্যাশবোর্ডের অর্ডার স্ক্রিনে \"১০টার মধ্যে N নম্বর অর্ডার\" দেখানো, API-র সাথে মিলিয়ে যাচাই"}, why: {en: "One screen, one visible result.", bn: "একটা স্ক্রিন, একটা দৃশ্যমান ফল।"}},
        {k: "no", t: {en: "Implement loyalty", bn: "লয়্যালটি বাস্তবায়ন"}, why: {en: "That's the whole feature, not a task.", bn: "এটা পুরো ফিচার, কোনো কাজ না।"}},
        {k: "no", t: {en: "Update the API, dashboard and receipt for loyalty", bn: "লয়্যালটির জন্য API, ড্যাশবোর্ড আর রসিদ আপডেট"}, why: {en: "Three places in one task. When it breaks, you won't know which.", bn: "এক কাজে তিন জায়গা। ভাঙলে কোনটা, বুঝবেন না।"}},
        {k: "no", t: {en: "Clean up anything else in orders while you're there", bn: "যেহেতু আছেই, অর্ডারের বাকি সবকিছুও গুছিয়ে দেওয়া"}, why: {en: "No test, no end, not in the spec.", bn: "টেস্ট নেই, শেষ নেই, স্পেকেও নেই।"}}
      ],
      good: {en: "Each task is small enough to review in minutes and undo in seconds.", bn: "প্রতিটা কাজ এত ছোট যে কয়েক মিনিটে রিভিউ আর কয়েক সেকেন্ডে ফিরিয়ে নেওয়া যায়।"},
      miss: {en: "A real task is missing. The feature has a hole in the middle.", bn: "একটা আসল কাজ বাদ পড়েছে। ফিচারের মাঝখানে একটা ফাঁক।"},
      over: {en: "A task you kept is too big or has no finish line.", bn: "আপনার রাখা একটা কাজ খুব বড়, বা তার কোনো শেষ রেখা নেই।"},
      learnH: {en: "A sizing test", bn: "আকার মাপার টেস্ট"},
      learn: [
        {en: "Can you say in one sentence what the task changes and how you'll check it? If not, split it.", bn: "কাজটা কী বদলাবে আর কীভাবে যাচাই করবেন, এক বাক্যে বলতে পারেন? না পারলে ভাঙুন।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "quality",
      tag: {en: "Decision 3 of 3 · Quality", bn: "সিদ্ধান্ত ৩/৩ · কোয়ালিটি"},
      h: {en: "Task 3 says it's done", bn: "৩ নম্বর কাজ বলছে শেষ"},
      p: {en: "The agent reports task 3 complete and offers to start task 4. Sifat opens the dashboard.", bn: "এজেন্ট জানায় ৩ নম্বর কাজ শেষ, আর ৪ নম্বর শুরু করতে চায়। সিফাত ড্যাশবোর্ড খোলে।"},
      mock: {type: "term", title: "dashboard · order #4417", lines: [
        {t: "Customer 01711000000", k: "dim"},
        {t: "Order NaN of 10", k: "err"}
      ]},
      q: {en: "What now?", bn: "এখন কী?"},
      opts: [
        {id: "go", s: 0, t: {en: "Let it start task 4. Fix the display at the end.", bn: "৪ নম্বর শুরু করতে দেওয়া। শেষে ডিসপ্লে ঠিক করা।"},
         res: {en: "Task 4 reads the same broken value to print the receipt. Now the receipt shows the broken count too.", bn: "রসিদ ছাপতে ৪ নম্বর কাজ একই ভাঙা মান পড়ে। এখন রসিদেও ভাঙা সংখ্যা দেখায়।"}},
        {id: "fix", s: 100, t: {en: "Stop. Fix task 3 in a fresh chat with the screenshot and the API response, add the missing test, update PLAN.md. Then task 4.", bn: "থামা। স্ক্রিনশট আর API রেসপন্স নিয়ে নতুন চ্যাটে ৩ নম্বর ঠিক করা, বাদ পড়া টেস্ট যোগ করা, PLAN.md আপডেট। তারপর ৪ নম্বর।"},
         res: {en: "The API sends completedOrders, the dashboard reads completed_orders. Fixed in one line, with a test that would have caught it.", bn: "API পাঠায় completedOrders, ড্যাশবোর্ড পড়ে completed_orders। এক লাইনে ঠিক, সাথে এমন একটা টেস্ট যা এটা ধরে ফেলত।"}},
        {id: "redo", s: 20, t: {en: "Throw away all the work and start the plan again.", bn: "সব কাজ ফেলে দিয়ে আবার প্ল্যান থেকে শুরু।"},
         res: {en: "Tasks 1 and 2 were fine and tested. A day lost for nothing.", bn: "১ আর ২ নম্বর কাজ ঠিক ছিল, টেস্টও করা ছিল। অকারণে একটা দিন নষ্ট।"}},
        {id: "merge", s: 30, t: {en: "Ask the agent to fix task 3 and do task 4 in the same go.", bn: "এজেন্টকে একসাথে ৩ নম্বর ঠিক করতে আর ৪ নম্বর করতে বলা।"},
         res: {en: "It works, but the fix is buried in a big change. Tania apu can't see what the bug was.", bn: "কাজ হয়, কিন্তু ফিক্সটা একটা বড় পরিবর্তনে চাপা পড়ে। বাগটা কী ছিল, তানিয়া আপু দেখতে পান না।"}}
      ],
      after: {h: {en: "Don't build on a crack", bn: "ফাটলের ওপর বানাবেন না"}, t: {en: "A failed check stops the line. Fix it while it's small and fresh, then carry on.", bn: "যাচাই ফেইল করলে কাজ থামে। ছোট আর তাজা থাকতেই ঠিক করুন, তারপর এগোন।"}},
      learnH: {en: "\"Done\" is a claim", bn: "\"শেষ\" একটা দাবি"},
      learn: [
        {en: "Agents report success because finishing is what they're trained toward. Your check, not their message, decides.", bn: "এজেন্ট সফলতার খবর দেয়, কারণ কাজ শেষ করার দিকেই তাদের প্রশিক্ষণ। সিদ্ধান্ত নেয় আপনার যাচাই, তাদের মেসেজ না।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "A PLAN.md you can reuse", bn: "আবার ব্যবহারযোগ্য একটা PLAN.md"},
      p: {en: "Ask your agent, in plan mode if it has one, to fill this in from your spec. Review it before any code is written.",
          bn: "আপনার এজেন্টকে বলুন, প্ল্যান মোড থাকলে সেখানে, আপনার স্পেক থেকে এটা পূরণ করতে। কোনো কোড লেখার আগে রিভিউ করুন।"},
      mock: {type: "code", file: "PLAN.md", start: 1, lines: [
        "# Plan: loyalty (spec: docs/specs/loyalty.spec.md)",
        "",
        "| # | Task | Files | Proof | Status |",
        "|---|------|-------|-------|--------|",
        "| 1 | Count completed orders per phone | api/src/orders/service.ts | unit test | done |",
        "| 2 | 50 tk off on 10th order | api/src/orders/service.ts | 3 spec tests | done |",
        "| 3 | \"Order N of 10\" in dashboard | web/src/orders/OrderView.tsx | API contract test + screenshot | fixing |",
        "| 4 | Loyalty line on receipt | api/src/receipts/print.ts | snapshot test | todo |",
        "| 5 | Regulars-this-month number | api + web | query test | todo |",
        "",
        "## Notes for the next chat",
        "- API field is completedOrders (camelCase). Use the generated client."
      ]},
      p2: {en: "For each task, start a fresh chat: \"Read the spec and PLAN.md. Do task 4 only. Stop when its proof passes, and update the Status column.\"",
           bn: "প্রতিটা কাজে নতুন চ্যাট শুরু করুন: \"স্পেক আর PLAN.md পড়ো। শুধু ৪ নম্বর কাজ করো। প্রমাণ পাস করলে থামো, আর Status কলাম আপডেট করো।\""},
      note: {en: "The \"Notes for the next chat\" section is how one chat hands over to the next without a long history.", bn: "\"পরের চ্যাটের জন্য নোট\" অংশ দিয়েই এক চ্যাট লম্বা ইতিহাস ছাড়া পরের চ্যাটকে দায়িত্ব বুঝিয়ে দেয়।"}
    },
    {
      type: "outcome",
      h: {en: "Wednesday afternoon", bn: "বুধবার বিকেল"},
      p: {en: "Tania apu opens Sifat's pull request.", bn: "তানিয়া আপু সিফাতের পুল রিকোয়েস্ট খোলেন।"},
      events: [
        {when: {en: "Monday", bn: "সোমবার"}, choice: "d1", good: ["plan"], texts: {
          all: {en: "One huge change. Review was going to take days.", bn: "একটা বিশাল পরিবর্তন। রিভিউ করতে কয়েক দিন লাগত।"},
          plan: {en: "A five-line plan, corrected in two minutes before any code.", bn: "পাঁচ লাইনের প্ল্যান, কোডের আগেই দুই মিনিটে সংশোধিত।"},
          noreview: {en: "A plan nobody read led the agent into the wrong order.", bn: "কেউ না পড়া প্ল্যান এজেন্টকে ভুল ক্রমে নিয়ে গেল।"},
          chat: {en: "A day-long chat, a mixed-up agent, and no budget left by 4 pm.", bn: "সারাদিনের চ্যাট, গুলিয়ে ফেলা এজেন্ট, আর বিকেল ৪টায় বাজেট শূন্য।"}
        }},
        {when: {en: "Tuesday", bn: "মঙ্গলবার"}, pick: "p1",
         good: {en: "Each task had a clear proof and fitted in one chat.", bn: "প্রতিটা কাজের পরিষ্কার প্রমাণ ছিল, আর এক চ্যাটে ধরে গেল।"},
         bad: {en: "A vague task wandered across files and had no finish line.", bn: "একটা অস্পষ্ট কাজ ফাইলে ফাইলে ঘুরল, শেষ রেখা ছিল না।"}},
        {when: {en: "Wednesday", bn: "বুধবার"}, choice: "d2", good: ["fix"], texts: {
          go: {en: "A broken count on the dashboard and on receipts. Found by Karim bhai.", bn: "ড্যাশবোর্ডে আর রসিদে ভাঙা সংখ্যা। ধরলেন করিম ভাই।"},
          fix: {en: "Five small commits. Tania apu reviewed them over a cup of tea.", bn: "পাঁচটা ছোট কমিট। তানিয়া আপু এক কাপ চায়ের মধ্যেই রিভিউ করলেন।"},
          redo: {en: "Correct in the end, but a day late.", bn: "শেষে ঠিক, কিন্তু এক দিন দেরিতে।"},
          merge: {en: "It works, but the fix is hidden in a big commit nobody can learn from.", bn: "কাজ করে, কিন্তু ফিক্সটা একটা বড় কমিটে লুকানো, যা থেকে কেউ কিছু শিখতে পারে না।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in Sifat's pull requests", bn: "সিফাতের পুল রিকোয়েস্টে তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. She blocks an afternoon for each one.", bn: "কম। প্রতিটার জন্য একটা বিকেল আটকে রাখেন।"},
        {en: "Fair. Mostly readable.", bn: "মোটামুটি। বেশিরভাগ পড়া যায়।"},
        {en: "High. Small, ordered, proven.", bn: "বেশি। ছোট, গোছানো, প্রমাণসহ।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Ask for a written plan with a proof for each task before any code.", bn: "যেকোনো কোডের আগে প্রতিটা কাজের প্রমাণসহ লেখা প্ল্যান চান।"},
    {en: "Read the plan. Fixing the order of tasks is cheap now and expensive later.", bn: "প্ল্যান পড়ুন। কাজের ক্রম এখন ঠিক করা সস্তা, পরে দামি।"},
    {en: "One task per fresh chat. Hand over through PLAN.md, not a long history.", bn: "প্রতি নতুন চ্যাটে একটা কাজ। লম্বা ইতিহাস না, PLAN.md দিয়ে দায়িত্ব বুঝিয়ে দিন।"},
    {en: "Verify each task yourself before the next one starts.", bn: "পরেরটা শুরুর আগে প্রতিটা কাজ নিজে যাচাই করুন।"}
  ],
  tryIt: {en: "Take your one-page spec from chapter 3.9. Ask an agent in plan mode for PLAN.md, fix it, then do task 1 in a fresh chat.",
          bn: "৩.৯ অধ্যায়ের এক পাতার স্পেকটা নিন। প্ল্যান মোডে এজেন্টের কাছে PLAN.md চান, ঠিক করুন, তারপর নতুন চ্যাটে ১ নম্বর কাজ করুন।"},
  discuss: [
    {en: "How small is too small for a task?", bn: "একটা কাজ কতটা ছোট হলে খুব বেশি ছোট?"},
    {en: "Who should review the plan in your team: the author, or someone else?", bn: "আপনার টিমে প্ল্যান কে রিভিউ করবে: যে লিখেছে, নাকি অন্য কেউ?"},
    {en: "What would you put in \"Notes for the next chat\"?", bn: "\"পরের চ্যাটের জন্য নোট\"-এ আপনি কী লিখবেন?"}
  ],
  links: [
    {n: "Anthropic: Claude Code best practices", u: "https://www.anthropic.com/engineering/claude-code-best-practices", d: {en: "Explore, plan, code, commit: a workflow that applies to any agent.", bn: "খোঁজা, প্ল্যান, কোড, কমিট: যেকোনো এজেন্টে খাটে এমন একটা পদ্ধতি।"}},
    {n: "Aider: chat modes", u: "https://aider.chat/docs/usage/modes.html", d: {en: "A free, open-source agent with separate ask and architect modes.", bn: "আলাদা ask আর architect মোডসহ একটা ফ্রি, ওপেন-সোর্স এজেন্ট।"}},
    {n: "OpenCode: agents and plan mode", u: "https://opencode.ai/docs/agents/", d: {en: "A read-only planning agent you can switch to.", bn: "শুধু পড়তে পারে এমন একটা প্ল্যানিং এজেন্ট, দরকার হলে যেটায় সুইচ করা যায়।"}},
    {n: "Lost in the Middle", u: "https://arxiv.org/abs/2307.03172", d: {en: "Research on why long contexts lose information in the middle.", bn: "লম্বা কনটেক্সটে মাঝখানের তথ্য কেন হারায়, তা নিয়ে গবেষণা।"}}
  ]
};
