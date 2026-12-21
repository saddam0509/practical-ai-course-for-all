/* Chapter 3.4: Write it once. Part 3, Build with control, section "Context".
   Code stays in English in both languages. Edit the words freely; keep the structure. */
TBYT.chapters[304] = {
  n: 304,
  title: {en: "Write it once", bn: "একবার লিখুন"},
  mins: 16,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 3, Tuesday 10:15 am", bn: "৩য় সপ্তাহ, মঙ্গলবার সকাল ১০:১৫"},
      h: {en: "The same five rules, every morning", bn: "একই পাঁচটা নিয়ম, প্রতিদিন সকালে"},
      p: {en: "Sifat counts. This week he has typed \"we use pnpm, not npm\" eleven times. The agent keeps storing money as decimals, ignores the test command, and edits generated files by hand.",
          bn: "সিফাত গুনে দেখে। এই সপ্তাহে সে \"আমরা npm না, pnpm ব্যবহার করি\" লিখেছে এগারো বার। এজেন্ট বারবার টাকা দশমিকে রাখে, টেস্টের কমান্ড মানে না, আর জেনারেট করা ফাইল হাতে বদলায়।"},
      side: {type: "term", title: {en: "agent's last run", bn: "এজেন্টের শেষ রান"}, lines: [
        {t: "npm install date-fns", k: "cmd"},
        {t: "npm warn: package-lock.json created; this project uses pnpm-lock.yaml", k: "warn"},
        {t: "edit api/generated/Order.ts", k: "cmd"},
        {t: "price: number // taka", k: "err"}
      ]},
      p2: {en: "Every new chat or agent session starts from zero. Anything you want it to know, you either type again, or write down once where the agent will read it.",
           bn: "প্রতিটা নতুন চ্যাট বা এজেন্ট সেশন শূন্য থেকে শুরু হয়। আপনি যা চান সে জানুক, হয় আবার টাইপ করবেন, নয়তো একবার লিখে রাখবেন যেখানে এজেন্ট পড়বে।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "spec",
      tag: {en: "Decision 1 of 3 · Spec", bn: "সিদ্ধান্ত ১/৩ · স্পেক"},
      h: {en: "Where do the team's rules live?", bn: "টিমের নিয়মগুলো থাকবে কোথায়?"},
      p: {en: "Three people and four different AI tools work on this repo.", bn: "এই রিপোতে কাজ করে তিনজন মানুষ আর চার রকম AI টুল।"},
      q: {en: "What does Sifat propose?", bn: "সিফাত কী প্রস্তাব করবে?"},
      opts: [
        {id: "memory", s: 30, t: {en: "Everyone saves the rules in their own AI tool's memory.", bn: "সবাই নিজের AI টুলের মেমরিতে নিয়মগুলো রেখে দেবে।"},
         res: {en: "Three copies drift apart within a week. Joy's still says npm. Nobody can see anyone else's.", bn: "এক সপ্তাহেই তিনটা কপি আলাদা হয়ে যায়। জয়েরটায় এখনো npm। কেউ অন্যেরটা দেখতে পায় না।"}},
        {id: "wiki", s: 20, t: {en: "Paste the whole team wiki, 600 lines, into a file for the agent.", bn: "পুরো টিম উইকি, ৬০০ লাইন, এজেন্টের জন্য একটা ফাইলে পেস্ট করবে।"},
         res: {en: "The agent reads it every time, which costs tokens, and the five rules that matter are buried among meeting notes from last year.", bn: "এজেন্ট প্রতিবার পড়ে, তাতে টোকেন খরচ হয়, আর জরুরি পাঁচটা নিয়ম চাপা পড়ে গত বছরের মিটিংয়ের নোটের নিচে।"}},
        {id: "agents", s: 100, t: {en: "A short AGENTS.md in the repo: commands, conventions and don'ts, about 40 lines, reviewed like code.", bn: "রিপোতে একটা ছোট AGENTS.md: কমান্ড, নিয়মকানুন আর নিষেধ, প্রায় ৪০ লাইন, কোডের মতোই রিভিউ করা।"},
         res: {en: "Every agent that opens the repo reads the same 40 lines. When a rule changes, it changes in one commit, for everyone.", bn: "রিপো খোলা প্রতিটা এজেন্ট একই ৪০ লাইন পড়ে। নিয়ম বদলালে এক কমিটেই সবার জন্য বদলায়।"}},
        {id: "review", s: 0, t: {en: "Nothing written. Catch it in code review.", bn: "কিছু লেখা না। কোড রিভিউতে ধরা হবে।"},
         res: {en: "Tania apu spends her reviews writing \"use pnpm\" and \"money in poisha\" again and again.", bn: "তানিয়া আপুর রিভিউর সময় যায় বারবার \"pnpm ব্যবহার করো\" আর \"টাকা পয়সায়\" লিখতে।"}}
      ],
      after: {h: {en: "What AGENTS.md is", bn: "AGENTS.md কী"}, t: {en: "A plain Markdown file at the root of the repo, a README for agents. A growing number of coding agents read it automatically; others use their own file name, which can simply point to it.", bn: "রিপোর রুটে একটা সাধারণ Markdown ফাইল, এজেন্টদের জন্য README। ক্রমশ বেশি কোডিং এজেন্ট এটা নিজে থেকেই পড়ে; কিছু নিজস্ব ফাইলের নাম ব্যবহার করে, যা শুধু এটার দিকে ইঙ্গিত করতে পারে।"}},
      learnH: {en: "Why in the repo", bn: "কেন রিপোতে"},
      learn: [
        {en: "Rules in the repo are versioned, reviewed and shared. Rules in someone's chat memory are invisible and drift.", bn: "রিপোর নিয়ম ভার্সন করা, রিভিউ করা আর সবার সাথে ভাগ করা। কারো চ্যাট মেমরির নিয়ম অদৃশ্য, আর সরে যায়।"},
        {en: "Short beats complete. Every line is read on every task, so each one has to earn its place.", bn: "পূর্ণাঙ্গের চেয়ে ছোটটাই ভালো। প্রতিটা কাজে প্রতিটা লাইন পড়া হয়, তাই প্রতিটা লাইনকে নিজের জায়গা অর্জন করতে হয়।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "What a fresh agent knows", bn: "নতুন এজেন্ট কী জানে"},
      p: {en: "Turn on the two files and see what the agent does on its first task.", bn: "দুটো ফাইল চালু করে দেখুন প্রথম কাজে এজেন্ট কী করে।"},
      w: {
        toggles: [
          {id: "agents", t: {en: "AGENTS.md in the repo", bn: "রিপোতে AGENTS.md"}, on: false},
          {id: "tpl", t: {en: "Prompt templates in prompts/", bn: "prompts/-এ প্রম্পট টেমপ্লেট"}, on: false}
        ],
        nodes: [
          {t: {en: "Task: \"Add a date filter to order history\"", bn: "কাজ: \"অর্ডার হিস্ট্রিতে তারিখের ফিল্টার যোগ করো\""}},
          {t: {en: "Guesses the tools", bn: "টুল আন্দাজ করে"}, d: {en: "Sees package.json, runs npm install, creates a second lock file.", bn: "package.json দেখে npm install চালায়, দ্বিতীয় একটা লক ফাইল বানায়।"}, k: "bad", unless: "agents"},
          {t: {en: "Reads AGENTS.md first", bn: "আগে AGENTS.md পড়ে"}, d: {en: "pnpm, Vitest, money in poisha, never edit api/generated.", bn: "pnpm, Vitest, পয়সায় টাকা, api/generated কখনো হাতে বদলাবে না।"}, k: "good", need: "agents"},
          {t: {en: "The request is vague", bn: "রিকোয়েস্টটা অস্পষ্ট"}, d: {en: "Which dates? From and to? Default range? The agent picks for you.", bn: "কোন তারিখ? শুরু আর শেষ? ডিফল্ট সময়সীমা? এজেন্ট আপনার হয়ে বেছে নেয়।"}, k: "warn", unless: "tpl"},
          {t: {en: "prompts/feature.md asks the questions", bn: "prompts/feature.md প্রশ্নগুলো করায়"}, d: {en: "Goal, inputs, edge cases, acceptance checks, files to touch. Sifat fills it in two minutes.", bn: "লক্ষ্য, ইনপুট, ব্যতিক্রম, গ্রহণযোগ্যতার শর্ত, কোন ফাইলে হাত দেবে। সিফাত দুই মিনিটে পূরণ করে।"}, k: "good", need: "tpl"},
          {t: {en: "Result", bn: "ফলাফল"}, d: {en: "Works on the first try and passes the team's checks.", bn: "প্রথম চেষ্টাতেই কাজ করে, টিমের যাচাইও পার হয়।"}, k: "good", need: "agents"}
        ],
        base: {en: "Agents are new hires every single time. AGENTS.md is their onboarding page.", bn: "এজেন্ট প্রতিবারই নতুন কর্মী। AGENTS.md তার অনবোর্ডিং পেজ।"},
        notes: [
          {id: "agents", t: {en: "Put commands first. \"How do I run the tests?\" is what agents get wrong most.", bn: "কমান্ড আগে রাখুন। \"টেস্ট কীভাবে চালাব?\" এজেন্টরা সবচেয়ে বেশি ভুল করে এখানেই।"}},
          {id: "tpl", t: {en: "Templates in git mean the whole team asks good questions, not just the person who wrote them.", bn: "Git-এ টেমপ্লেট থাকলে শুধু যিনি লিখেছেন তিনি নন, পুরো দলই ভালো প্রশ্ন করে।"}}
        ]
      },
      learnH: {en: "Skills and templates", bn: "স্কিল আর টেমপ্লেট"},
      learn: [
        {en: "Some tools also support skills: a folder with instructions and scripts for one job, loaded only when needed. Same idea: write it once, version it, review it.", bn: "কিছু টুল স্কিলও সমর্থন করে: একটা কাজের জন্য ইনস্ট্রাকশন আর স্ক্রিপ্টসহ একটা ফোল্ডার, দরকার হলেই লোড হয়। একই ধারণা: একবার লিখুন, ভার্সন রাখুন, রিভিউ করুন।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "spec",
      tag: {en: "Decision 2 of 3 · Spec", bn: "সিদ্ধান্ত ২/৩ · স্পেক"},
      h: {en: "Review Joy's AGENTS.md", bn: "জয়ের AGENTS.md রিভিউ করুন"},
      p: {en: "Joy wrote a first draft. Tap each line that should be cut or fixed before it's merged.", bn: "জয় প্রথম ড্রাফট লিখেছে। মার্জের আগে যে লাইনগুলো বাদ দেওয়া বা ঠিক করা উচিত, সেগুলোতে চাপুন।"},
      mock: {type: "code", file: {en: "AGENTS.md (Joy's draft)", bn: "AGENTS.md (জয়ের ড্রাফট)"}, start: 1, lines: [
        "# Pasher Dokan",
        "You are a 10x senior engineer.",
        "## Commands",
        "- Install: pnpm install   Test: pnpm test   Lint: pnpm lint",
        "## Rules",
        "- Write clean, high-quality code.",
        "- Money is an integer in poisha (pricePoisha), never a float.",
        "- Never edit api/generated/. Run pnpm gen:api instead.",
        "- Always upgrade packages to the latest version.",
        "- Test key: BKASH_KEY=sk_live_8f2…"
      ]},
      on: {en: "Fix", bn: "ঠিক"}, off: {en: "Keep", bn: "রাখুন"}, onIcon: "✎", offIcon: "✓",
      doneBtn: {en: "Send the review", bn: "রিভিউ পাঠান"},
      resH: {en: "Your review, compared with Tania apu's", bn: "আপনার রিভিউ, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "\"You are a 10x senior engineer.\"", bn: "\"You are a 10x senior engineer.\""}, why: {en: "Flattery adds nothing the agent can act on. Cut it.", bn: "তোষামোদে এমন কিছু যোগ হয় না যা এজেন্ট কাজে লাগাতে পারে। বাদ দিন।"}},
        {k: "yes", t: {en: "\"Write clean, high-quality code.\"", bn: "\"Write clean, high-quality code.\""}, why: {en: "Too vague to follow or check. Replace with a concrete rule, like \"run pnpm lint before saying done\".", bn: "মানা বা যাচাই করার মতো স্পষ্ট না। বদলে দিন সুনির্দিষ্ট নিয়মে, যেমন \"হয়ে গেছে বলার আগে pnpm lint চালাও\"।"}},
        {k: "yes", t: {en: "\"Always upgrade packages to the latest version.\"", bn: "\"Always upgrade packages to the latest version.\""}, why: {en: "Dangerous. Upgrades break things. Say the opposite: don't add or upgrade packages without asking.", bn: "বিপজ্জনক। আপগ্রেডে জিনিস ভাঙে। উল্টোটা লিখুন: জিজ্ঞেস না করে প্যাকেজ যোগ বা আপগ্রেড না।"}},
        {k: "yes", t: {en: "\"Test key: BKASH_KEY=sk_live_…\"", bn: "\"Test key: BKASH_KEY=sk_live_…\""}, why: {en: "A live secret in a committed file. Remove it, and rotate the key, because it's in git history now.", bn: "কমিট করা ফাইলে একটা আসল সিক্রেট। মুছে ফেলুন, আর key বদলান, কারণ এটা এখন Git-এর হিস্ট্রিতে।"}},
        {k: "no", t: {en: "\"Install: pnpm install  Test: pnpm test  Lint: pnpm lint\"", bn: "\"Install: pnpm install  Test: pnpm test  Lint: pnpm lint\""}, why: {en: "Exactly what agents need. Keep it at the top.", bn: "এজেন্টের ঠিক এটাই দরকার। ওপরে রাখুন।"}},
        {k: "no", t: {en: "\"Money is an integer in poisha…\"", bn: "\"Money is an integer in poisha…\""}, why: {en: "Concrete, checkable, and it prevents last month's bug.", bn: "সুনির্দিষ্ট, যাচাইযোগ্য, আর গত মাসের বাগ ঠেকায়।"}},
        {k: "no", t: {en: "\"Never edit api/generated/. Run pnpm gen:api instead.\"", bn: "\"Never edit api/generated/. Run pnpm gen:api instead.\""}, why: {en: "A don't with the do next to it. Perfect.", bn: "একটা নিষেধ, পাশে কী করতে হবে তাও লেখা। একদম ঠিক।"}}
      ],
      good: {en: "Four lines out or fixed, three kept. The file is now short, concrete and safe to commit.", bn: "চারটা লাইন বাদ বা ঠিক, তিনটা রাখা। ফাইলটা এখন ছোট, সুনির্দিষ্ট আর কমিট করার মতো নিরাপদ।"},
      miss: {en: "A bad line made it in. Every agent will now follow it, on every task.", bn: "একটা খারাপ লাইন ঢুকে গেছে। এখন প্রতিটা এজেন্ট প্রতিটা কাজে সেটা মানবে।"},
      over: {en: "You cut lines that were doing real work. Keep concrete commands and rules.", bn: "যে লাইনগুলো আসল কাজ করছিল, সেগুলোও কেটেছেন। সুনির্দিষ্ট কমান্ড আর নিয়ম রাখুন।"},
      learnH: {en: "What a good line looks like", bn: "ভালো লাইন দেখতে কেমন"},
      learn: [
        {en: "Specific (\"pnpm test\"), checkable (\"integer in poisha\") and paired with what to do instead.", bn: "সুনির্দিষ্ট (\"pnpm test\"), যাচাইযোগ্য (\"পয়সায় integer\") আর তার বদলে কী করতে হবে তার সাথে জোড়া।"},
        {en: "No secrets, ever. AGENTS.md is read by tools that send it to providers.", bn: "সিক্রেট কখনো না। AGENTS.md এমন টুল পড়ে যা এটা প্রোভাইডারের কাছে পাঠায়।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "quality",
      tag: {en: "Decision 3 of 3 · Quality", bn: "সিদ্ধান্ত ৩/৩ · কোয়ালিটি"},
      h: {en: "Does it actually work?", bn: "এটা কি আসলেই কাজ করে?"},
      p: {en: "AGENTS.md is merged. Tania apu asks how they'll know the agents follow it.", bn: "AGENTS.md মার্জ হয়েছে। তানিয়া আপু জিজ্ঞেস করেন, এজেন্টরা যে এটা মানছে, তা কীভাবে বোঝা যাবে।"},
      q: {en: "What does Sifat suggest?", bn: "সিফাত কী প্রস্তাব করবে?"},
      opts: [
        {id: "trust", s: 20, t: {en: "It's written down, so the agents will follow it.", bn: "লেখা আছে, তাই এজেন্টরা মানবে।"},
         res: {en: "Mostly. Two weeks later an agent adds a float price in a new file, and nobody notices for days.", bn: "বেশিরভাগ সময়। দুই সপ্তাহ পরে এক এজেন্ট নতুন একটা ফাইলে দশমিক দাম যোগ করে, আর কয়েক দিন কেউ খেয়াল করে না।"}},
        {id: "test", s: 100, t: {en: "Test it: give a fresh agent three small tasks, check each rule, and fix any line it ignored. Repeat when the file changes.", bn: "টেস্ট করা: নতুন একটা এজেন্টকে তিনটা ছোট কাজ দেওয়া, প্রতিটা নিয়ম মিলিয়ে দেখা, আর যে লাইন মানেনি তা ঠিক করা। ফাইল বদলালে আবার।"},
         res: {en: "The agent ignores \"never edit api/generated\" once. Sifat moves the line up and adds the reason. Next run it's followed. A lint rule now checks money fields too.", bn: "এজেন্ট একবার \"api/generated কখনো হাতে বদলাবে না\" মানে না। সিফাত লাইনটা ওপরে তোলে আর কারণ লিখে দেয়। পরের বার মানে। এখন একটা লিন্ট নিয়মও টাকার ফিল্ড যাচাই করে।"}},
        {id: "pile", s: 30, t: {en: "Add a new rule every time something goes wrong.", bn: "কিছু ভুল হলেই নতুন একটা নিয়ম যোগ করা।"},
         res: {en: "After two months the file has 180 lines, some contradicting each other. Agents follow the newest ones and forget the rest.", bn: "দুই মাস পরে ফাইলে ১৮০ লাইন, কিছু একে অপরের বিরোধী। এজেন্টরা নতুনগুলো মানে, বাকিগুলো ভুলে যায়।"}},
        {id: "private", s: 0, t: {en: "Keep it out of git so it can be changed freely.", bn: "Git-এর বাইরে রাখা, যাতে ইচ্ছেমতো বদলানো যায়।"},
         res: {en: "Each laptop now has a different version, and nobody knows which one is right.", bn: "এখন প্রতিটা ল্যাপটপে আলাদা ভার্সন, আর কোনটা ঠিক কেউ জানে না।"}}
      ],
      after: {h: {en: "The rule about rules", bn: "নিয়মের নিয়ম"}, t: {en: "Anything that can be checked by a tool, like lint, types or tests, goes into a tool. AGENTS.md is for what tools can't check.", bn: "যা টুল দিয়ে যাচাই করা যায়, যেমন লিন্ট, টাইপ বা টেস্ট, তা টুলে যায়। টুল যা যাচাই করতে পারে না, তার জন্য AGENTS.md।"}},
      learnH: {en: "Instructions are code", bn: "ইনস্ট্রাকশনও কোড"},
      learn: [
        {en: "Treat AGENTS.md like code: small, reviewed, tested, and pruned when lines stop earning their place.", bn: "AGENTS.md-কে কোডের মতো দেখুন: ছোট, রিভিউ করা, টেস্ট করা, আর যে লাইন কাজে আসে না তা ছেঁটে ফেলা।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Your first AGENTS.md", bn: "আপনার প্রথম AGENTS.md"},
      p: {en: "Create these two files in a project of yours. Keep AGENTS.md under 50 lines.", bn: "আপনার কোনো প্রজেক্টে এই দুটো ফাইল বানান। AGENTS.md ৫০ লাইনের মধ্যে রাখুন।"},
      mock: {type: "code", file: {en: "AGENTS.md", bn: "AGENTS.md"}, start: 1, lines: [
        "# Project: <name>",
        "## Commands",
        "- Install: pnpm install",
        "- Test: pnpm test   (must pass before you say done)",
        "- Lint: pnpm lint",
        "## Conventions",
        "- TypeScript strict. No `any`.",
        "- Money: integer poisha. Dates: ISO 8601 with time zone.",
        "## Don't",
        "- Don't add or upgrade packages without asking.",
        "- Don't edit api/generated/. Run pnpm gen:api.",
        "- Don't read or print .env."
      ]},
      p2: {en: "Then add prompts/bug-report.md with the four-part bug report from chapter 3.3. Open a brand-new agent session, give it a small task, and check every rule. Commit both files.",
           bn: "তারপর অধ্যায় ৩.৩-এর চার অংশের বাগ রিপোর্ট দিয়ে prompts/bug-report.md যোগ করুন। একদম নতুন এজেন্ট সেশন খুলুন, একটা ছোট কাজ দিন, আর প্রতিটা নিয়ম মিলিয়ে দেখুন। দুটো ফাইলই কমিট করুন।"},
      note: {en: "If your tool uses a different file name, make that file one line: \"Read AGENTS.md.\"", bn: "আপনার টুল যদি অন্য নামের ফাইল ব্যবহার করে, সেই ফাইলে এক লাইন লিখুন: \"Read AGENTS.md.\""}
    },
    {
      type: "outcome",
      h: {en: "One month later", bn: "এক মাস পরে"},
      p: {en: "Tania apu counts how many review comments repeat the same rule.", bn: "তানিয়া আপু গোনেন কতগুলো রিভিউ কমেন্টে একই নিয়ম বারবার লেখা।"},
      events: [
        {when: {en: "Week 4", bn: "৪র্থ সপ্তাহ"}, choice: "d1", good: ["agents"], texts: {
          memory: {en: "Joy's agent still uses npm. The lock files fight in every pull request.", bn: "জয়ের এজেন্ট এখনো npm ব্যবহার করে। প্রতিটা পুল রিকোয়েস্টে লক ফাইলগুলোর মধ্যে লড়াই।"},
          wiki: {en: "Agents are slower and still miss the poisha rule, buried on line 412.", bn: "এজেন্টরা ধীর, আর ৪১২ নম্বর লাইনে চাপা পড়া পয়সার নিয়ম এখনো মিস করে।"},
          agents: {en: "Repeated review comments drop from 23 a week to 3.", bn: "একই রিভিউ কমেন্ট সপ্তাহে ২৩ থেকে নেমে ৩।"},
          review: {en: "Tania apu wrote \"use pnpm\" 19 times this month.", bn: "এই মাসে তানিয়া আপু \"pnpm ব্যবহার করো\" লিখেছেন ১৯ বার।"}
        }},
        {when: {en: "Week 4", bn: "৪র্থ সপ্তাহ"}, pick: "p1",
         good: {en: "The file is clean. Nothing in it needs to be secret.", bn: "ফাইলটা পরিচ্ছন্ন। এতে গোপন রাখার মতো কিছু নেই।"},
         bad: {en: "A bad line from the draft is still being followed, or the live key had to be rotated after it was found in history.", bn: "ড্রাফটের একটা খারাপ লাইন এখনো মানা হচ্ছে, অথবা ইতিহাসে পাওয়া আসল key-টা বদলাতে হয়েছে।"}},
        {when: {en: "Week 5", bn: "৫ম সপ্তাহ"}, choice: "d2", good: ["test"], texts: {
          trust: {en: "A float price slipped in. Found by a customer, not a check.", bn: "একটা দশমিক দাম ঢুকে পড়েছিল। ধরলেন একজন কাস্টমার, কোনো যাচাই না।"},
          test: {en: "Every rule is tested, and the money rule is enforced by lint. Agents follow the file.", bn: "প্রতিটা নিয়ম পরীক্ষিত, আর টাকার নিয়ম লিন্ট দিয়ে বাধ্যতামূলক। এজেন্টরা ফাইলটা মানে।"},
          pile: {en: "The file is 180 lines and contradicts itself. Sifat spends a day pruning it.", bn: "ফাইলে ১৮০ লাইন, নিজের সাথেই বিরোধ। ছাঁটতে সিফাতের একটা দিন যায়।"},
          private: {en: "Four versions on four laptops. The team starts over.", bn: "চার ল্যাপটপে চারটা ভার্সন। টিম নতুন করে শুরু করে।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in Sifat", bn: "সিফাতের ওপর তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. The agents still don't know the basics.", bn: "কম। এজেন্টরা এখনো মৌলিক বিষয়গুলো জানে না।"},
        {en: "Growing. The file helps, but needs care.", bn: "বাড়ছে। ফাইলটা কাজে লাগে, তবে যত্ন দরকার।"},
        {en: "High. He owns AGENTS.md for the team.", bn: "বেশি। টিমের হয়ে AGENTS.md-এর দায়িত্ব তার।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "If you've typed it three times, put it in AGENTS.md.", bn: "তিনবার টাইপ করে থাকলে AGENTS.md-তে রাখুন।"},
    {en: "Commands first, then concrete conventions, then don'ts with what to do instead.", bn: "আগে কমান্ড, তারপর সুনির্দিষ্ট নিয়মকানুন, তারপর নিষেধ আর তার বদলে কী করতে হবে।"},
    {en: "Test the file with a fresh agent, and prune it like code.", bn: "নতুন এজেন্ট দিয়ে ফাইলটা টেস্ট করুন, আর কোডের মতো ছাঁটুন।"},
    {en: "Never put a secret in AGENTS.md, prompts or templates.", bn: "AGENTS.md, প্রম্পট বা টেমপ্লেটে কখনো সিক্রেট রাখবেন না।"}
  ],
  tryIt: {en: "Write a 30-line AGENTS.md for one of your projects, then ask a fresh agent to add a tiny feature. Did it run the right test command without being told?",
          bn: "আপনার কোনো প্রজেক্টের জন্য ৩০ লাইনের AGENTS.md লিখুন, তারপর নতুন একটা এজেন্টকে ছোট একটা ফিচার যোগ করতে বলুন। না বলে দিলেও সে কি সঠিক টেস্ট কমান্ড চালাল?"},
  discuss: [
    {en: "Which rules belong in AGENTS.md, and which belong in a linter or test?", bn: "কোন নিয়ম AGENTS.md-তে যায়, আর কোনটা লিন্টার বা টেস্টে?"},
    {en: "Who on a team should be allowed to change AGENTS.md?", bn: "টিমে কার AGENTS.md বদলানোর অনুমতি থাকা উচিত?"},
    {en: "Why does flattery like \"you are an expert\" rarely help coding agents?", bn: "\"তুমি একজন বিশেষজ্ঞ\" ধরনের তোষামোদ কোডিং এজেন্টকে কেন খুব কম সাহায্য করে?"}
  ],
  links: [
    {n: "AGENTS.md", u: "https://agents.md", d: {en: "The open format, with examples and the tools that read it.", bn: "খোলা ফরম্যাট, উদাহরণ আর যে টুলগুলো এটা পড়ে।"}},
    {n: "GitHub Copilot: repository custom instructions", u: "https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions", d: {en: "How Copilot reads instructions stored in a repo.", bn: "রিপোতে রাখা ইনস্ট্রাকশন Copilot কীভাবে পড়ে।"}},
    {n: "OpenCode: rules", u: "https://opencode.ai/docs/rules/", d: {en: "How an open-source agent uses AGENTS.md.", bn: "একটা ওপেন সোর্স এজেন্ট কীভাবে AGENTS.md ব্যবহার করে।"}},
    {n: "pnpm", u: "https://pnpm.io", d: {en: "The package manager used in the story.", bn: "গল্পে ব্যবহৃত প্যাকেজ ম্যানেজার।"}}
  ]
};
