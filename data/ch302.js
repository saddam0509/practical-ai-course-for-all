/* Chapter 3.2: Tokens are taka. Part 3, Build with control, section "Your setup".
   Code stays in English in both languages. Edit the words freely; keep the structure. */
TBYT.chapters[302] = {
  n: 302,
  title: {en: "Tokens are taka", bn: "টোকেন মানেই টাকা"},
  mins: 18,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 2, Thursday 3:10 pm", bn: "২য় সপ্তাহ, বৃহস্পতিবার বিকেল ৩:১০"},
      h: {en: "\"You've reached your daily limit\"", bn: "\"আজকের লিমিট শেষ\""},
      p: {en: "Sifat is halfway through the product search feature when his free assistant stops answering. The limit resets tomorrow morning. Joy's ran out at noon.",
          bn: "প্রোডাক্ট সার্চ ফিচারের অর্ধেক কাজ শেষ, এমন সময় সিফাতের ফ্রি অ্যাসিস্ট্যান্ট হঠাৎ উত্তর দেওয়া বন্ধ করে দিল। লিমিট আবার রিসেট হবে কাল সকালে। জয়েরটা শেষ হয়েছিল দুপুরেই।"},
      side: {type: "ai", name: {en: "Coding assistant", bn: "কোডিং অ্যাসিস্ট্যান্ট"}, user: {en: "ok now also add pagination to the search", bn: "ঠিক আছে, এবার সার্চে পেজিংও যোগ করো"},
        intro: {en: "You've used today's free requests for this model.", bn: "এই মডেলের আজকের ফ্রি রিকোয়েস্ট শেষ।"},
        list: [{en: "Limit resets at 6:00 am.", bn: "লিমিট রিসেট হবে সকাল ৬টায়।"}, {en: "Upgrade for more.", bn: "আরও পেতে আপগ্রেড করুন।"}]},
      p2: {en: "Free AI is metered in tokens, small pieces of text, roughly three-quarters of an English word each. Bangla usually takes several times more tokens for the same meaning. Every token you send and receive counts.",
           bn: "ফ্রি AI মাপা হয় টোকেনে, অর্থাৎ লেখার ছোট টুকরোয়, মোটামুটি একটা ইংরেজি শব্দের তিন-চতুর্থাংশ। একই অর্থে বাংলায় সাধারণত কয়েক গুণ বেশি টোকেন লাগে। আপনি যা পাঠান আর যা ফেরত পান, প্রতিটা টোকেন গোনা হয়।"},
      note: {en: "You will make 3 decisions. The numbers here are examples; check each provider's current limits.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন। এখানকার সংখ্যাগুলো উদাহরণ; প্রতিটা প্রোভাইডারের এখনকার লিমিট দেখে নিন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "budget",
      tag: {en: "Decision 1 of 3 · Budget", bn: "সিদ্ধান্ত ১/৩ · বাজেট"},
      h: {en: "Where did the tokens go?", bn: "টোকেনগুলো গেল কোথায়?"},
      p: {en: "Sifat opens his usage page. Since 9 am he has worked in one long chat. He pasted three files early on, and has sent 64 short messages since.",
          bn: "সিফাত তার ব্যবহারের পেজ খোলে। সকাল ৯টা থেকে সে একটাই লম্বা চ্যাটে কাজ করছে। শুরুতে তিনটা ফাইল পেস্ট করেছিল, তারপর ৬৪টা ছোট মেসেজ পাঠিয়েছে।"},
      mock: {type: "term", title: {en: "Usage today", bn: "আজকের ব্যবহার"}, lines: [
        {t: "messages: 64   input tokens: 1,380,000   output tokens: 41,000", k: "warn"},
        {t: "largest single message: 31,200 input tokens (message 64)", k: "dim"}
      ]},
      q: {en: "What should he change tomorrow?", bn: "কাল থেকে সে কী বদলাবে?"},
      opts: [
        {id: "short", s: 40, t: {en: "Ask the AI for shorter answers.", bn: "AI-কে ছোট উত্তর দিতে বলবে।"},
         res: {en: "Answers shrink a little, but the cost barely moves. Most of the tokens weren't in the answers.",
               bn: "উত্তর একটু ছোট হয়, কিন্তু খরচ প্রায় একই থাকে। বেশিরভাগ টোকেন উত্তরে ছিলই না।"}},
        {id: "fresh", s: 100, t: {en: "Start a fresh chat for each task, beginning with a short summary and only the files that task needs.", bn: "প্রতিটা কাজের জন্য নতুন চ্যাট শুরু করবে, একটা ছোট সামারি আর শুধু ওই কাজের দরকারি ফাইল দিয়ে।"},
         res: {en: "In a chat, every new message sends the whole conversation again. Message 64 carried the three files for the 64th time. Fresh chats cut his usage by more than half.",
               bn: "চ্যাটে প্রতিটা নতুন মেসেজ পুরো কথোপকথন আবার পাঠায়। ৬৪তম মেসেজও তিনটা ফাইল ৬৪তম বার বয়ে নিয়ে গেছে। নতুন চ্যাটে তার ব্যবহার অর্ধেকের বেশি কমে যায়।"}},
        {id: "biggest", s: 20, t: {en: "Use the biggest model so it gets everything right the first time.", bn: "সবচেয়ে বড় মডেল ব্যবহার করবে, যাতে প্রথমবারেই সব ঠিক হয়।"},
         res: {en: "Big models usually have the smallest free limits. He runs out before lunch.",
               bn: "বড় মডেলের ফ্রি লিমিট সাধারণত সবচেয়ে কম। দুপুরের আগেই শেষ।"}},
        {id: "accounts", s: 0, t: {en: "Make three more accounts with other emails.", bn: "অন্য ইমেইল দিয়ে আরও তিনটা অ্যাকাউন্ট খুলবে।"},
         res: {en: "Most providers forbid this in their terms and ban linked accounts. And his work is now spread over four chat histories.",
               bn: "বেশিরভাগ প্রোভাইডারের শর্তে এটা নিষেধ, আর যুক্ত অ্যাকাউন্টগুলো বন্ধ করে দেয়। তাছাড়া তার কাজ এখন চারটা চ্যাট ইতিহাসে ছড়িয়ে।"}}
      ],
      after: {h: {en: "Sifat's new habit", bn: "সিফাতের নতুন অভ্যাস"}, t: {en: "One task, one chat. Each chat starts with five lines: goal, stack, the files that matter, what's done, what's next.", bn: "এক কাজ, এক চ্যাট। প্রতিটা চ্যাট শুরু হয় পাঁচ লাইনে: লক্ষ্য, স্ট্যাক, দরকারি ফাইল, কী হয়েছে, এরপর কী।"}},
      learnH: {en: "Why long chats are expensive", bn: "লম্বা চ্যাট কেন দামি"},
      learn: [
        {en: "The model remembers nothing between messages. The app resends the whole conversation every time, and you pay for all of it again.", bn: "মডেল দুই মেসেজের মাঝে কিছুই মনে রাখে না। অ্যাপ প্রতিবার পুরো কথোপকথন আবার পাঠায়, আর আপনি প্রতিবার পুরোটার দাম দেন।"},
        {en: "Long chats also get worse, not just dearer: old mistakes and pasted files crowd out what matters now.", bn: "লম্বা চ্যাট শুধু দামি হয় না, খারাপও হয়: পুরোনো ভুল আর পেস্ট করা ফাইল এখনকার দরকারি অংশকে আড়াল করে দেয়।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "One day, two ways", bn: "একই দিন, দুইভাবে"},
      p: {en: "Turn on the two habits and see how the same day of work uses the budget.", bn: "দুটো অভ্যাস চালু করে দেখুন একই দিনের কাজে বাজেট কীভাবে খরচ হয়।"},
      w: {
        toggles: [
          {id: "fresh", t: {en: "Fresh chat per task", bn: "প্রতি কাজে নতুন চ্যাট"}, on: false},
          {id: "small", t: {en: "Small model for small jobs", bn: "ছোট কাজে ছোট মডেল"}, on: false}
        ],
        nodes: [
          {t: {en: "9:00 · Paste 3 files, about 9,000 tokens", bn: "৯:০০ · ৩টা ফাইল পেস্ট, প্রায় ৯,০০০ টোকেন"}, d: {en: "Fine once.", bn: "একবার ঠিক আছে।"}},
          {t: {en: "11:00 · Message 30 resends everything", bn: "১১:০০ · ৩০তম মেসেজ সব আবার পাঠায়"}, d: {en: "About 30,000 tokens in one message, for a one-line question.", bn: "এক লাইনের প্রশ্নে এক মেসেজেই প্রায় ৩০,০০০ টোকেন।"}, k: "bad", unless: "fresh"},
          {t: {en: "11:00 · New chat for the new task", bn: "১১:০০ · নতুন কাজে নতুন চ্যাট"}, d: {en: "Five-line summary plus one file: about 3,000 tokens.", bn: "পাঁচ লাইনের সামারি আর একটা ফাইল: প্রায় ৩,০০০ টোকেন।"}, k: "good", need: "fresh"},
          {t: {en: "13:00 · Commit messages and renames on the big model", bn: "১৩:০০ · কমিট মেসেজ আর নাম বদল বড় মডেলে"}, d: {en: "The strongest model's small quota goes on chores.", bn: "সবচেয়ে শক্তিশালী মডেলের ছোট কোটা খরচ হয় টুকিটাকি কাজে।"}, k: "warn", unless: "small"},
          {t: {en: "13:00 · Chores go to a small, fast model", bn: "১৩:০০ · টুকিটাকি কাজ যায় ছোট, দ্রুত মডেলে"}, d: {en: "The big model is saved for the hard design question at 4 pm.", bn: "বিকেল ৪টার কঠিন ডিজাইনের প্রশ্নের জন্য বড় মডেল বাঁচিয়ে রাখা হয়।"}, k: "good", need: "small"},
          {t: {en: "15:10 · Limit reached", bn: "১৫:১০ · লিমিট শেষ"}, k: "bad", unless: "fresh"},
          {t: {en: "18:00 · Work done, budget left over", bn: "১৮:০০ · কাজ শেষ, বাজেটও বাকি"}, k: "good", need: "fresh"}
        ],
        base: {en: "Same tasks, same person. The difference is how much text travels with each question.", bn: "একই কাজ, একই মানুষ। পার্থক্য হলো প্রতিটা প্রশ্নের সাথে কতটা লেখা যাচ্ছে।"},
        notes: [
          {id: "fresh", t: {en: "Fresh chats are the single biggest saving. They also give better answers.", bn: "নতুন চ্যাটই সবচেয়ে বড় সাশ্রয়। উত্তরও ভালো আসে।"}},
          {id: "small", t: {en: "Match the model to the job. Renaming a variable doesn't need deep reasoning.", bn: "কাজ বুঝে মডেল বাছুন। একটা ভেরিয়েবলের নাম বদলাতে গভীর চিন্তা লাগে না।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Input tokens, the text you send including history, are usually most of the bill on coding work.", bn: "কোডিংয়ের কাজে বিলের বেশিরভাগ সাধারণত ইনপুট টোকেন, অর্থাৎ ইতিহাসসহ আপনার পাঠানো লেখা।"},
        {en: "A token budget is like a mobile data pack. You don't stop using data; you stop streaming in the background.", bn: "টোকেন বাজেট মোবাইল ডেটা প্যাকের মতো। ডেটা ব্যবহার বন্ধ করেন না; পেছনে অকারণে চলা বন্ধ করেন।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "budget",
      tag: {en: "Decision 2 of 3 · Budget", bn: "সিদ্ধান্ত ২/৩ · বাজেট"},
      h: {en: "Which jobs need the strong model?", bn: "কোন কাজে শক্তিশালী মডেল লাগে?"},
      p: {en: "Sifat's list for tomorrow. Tap the jobs worth the strong reasoning model's small quota. Leave the rest for the small, fast one.",
          bn: "কালকের জন্য সিফাতের তালিকা। যে কাজগুলোতে শক্তিশালী রিজনিং মডেলের ছোট কোটা খরচ করা উচিত, সেগুলোতে চাপুন। বাকিগুলো ছোট, দ্রুত মডেলের জন্য রাখুন।"},
      on: {en: "Strong", bn: "শক্তিশালী"}, off: {en: "Small", bn: "ছোট"}, onIcon: "◆", offIcon: "·",
      doneBtn: {en: "Plan the day", bn: "দিনটা সাজান"},
      resH: {en: "Your plan, compared with Tania apu's", bn: "আপনার প্ল্যান, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "Design the database tables for monthly subscriptions", bn: "মাসিক সাবস্ক্রিপশনের জন্য ডেটাবেস টেবিল ডিজাইন"}, why: {en: "Many trade-offs and hard to change later. Worth the best model.", bn: "অনেক কিছু মেলাতে হয়, পরে বদলানো কঠিন। সেরা মডেলের যোগ্য।"}},
        {k: "yes", t: {en: "Find why two orders sometimes get the same invoice number", bn: "কেন মাঝে মাঝে দুটো অর্ডার একই ইনভয়েস নম্বর পায়, খুঁজে বের করা"}, why: {en: "Likely a race condition. Needs careful step-by-step reasoning.", bn: "সম্ভবত রেস কন্ডিশন। সাবধানে ধাপে ধাপে ভাবতে হয়।"}},
        {k: "yes", t: {en: "Plan moving login from sessions to tokens", bn: "লগইনকে সেশন থেকে টোকেনে সরানোর প্ল্যান"}, why: {en: "Security and many files involved. A cheap mistake here is expensive later.", bn: "নিরাপত্তা আর অনেক ফাইল জড়িত। এখানে সস্তা ভুলের দাম পরে অনেক।"}},
        {k: "no", t: {en: "Write a commit message for a small diff", bn: "ছোট একটা ডিফের জন্য কমিট মেসেজ লেখা"}, why: {en: "A small model does this well in a second.", bn: "ছোট মডেল এক সেকেন্ডেই ভালোভাবে পারে।"}},
        {k: "no", t: {en: "Turn this JSON into a TypeScript type", bn: "এই JSON থেকে একটা TypeScript টাইপ বানানো"}, why: {en: "Mechanical. Any model can do it, and the compiler checks it.", bn: "যান্ত্রিক কাজ। যেকোনো মডেল পারে, আর কম্পাইলার যাচাই করে।"}},
        {k: "no", t: {en: "Rename \"prod\" to \"product\" across one file", bn: "একটা ফাইলে \"prod\"-কে \"product\" নামে বদলানো"}, why: {en: "Your editor's rename does it for free, with no AI at all.", bn: "এডিটরের রিনেম বিনা খরচে করে দেয়, AI ছাড়াই।"}}
      ],
      good: {en: "Three hard jobs on the strong model, three chores on the small one. The quota lasts the whole day.", bn: "তিনটা কঠিন কাজ শক্তিশালী মডেলে, তিনটা টুকিটাকি ছোট মডেলে। কোটা সারা দিন চলে।"},
      miss: {en: "A hard job went to the small model. Expect a confident but shallow answer that you'll have to redo.", bn: "একটা কঠিন কাজ ছোট মডেলে গেছে। কনফিডেন্ট কিন্তু অগভীর উত্তর আশা করুন, যা আবার করতে হবে।"},
      over: {en: "Chores went to the strong model. They'll be done well, but the quota runs out before the hard work.", bn: "টুকিটাকি কাজ শক্তিশালী মডেলে গেছে। ভালোভাবেই হবে, কিন্তু কঠিন কাজের আগেই কোটা শেষ।"},
      learnH: {en: "A simple rule", bn: "একটা সহজ নিয়ম"},
      learn: [
        {en: "If a wrong answer would be obvious and cheap to fix, use the small model. If a wrong answer could hide and cost days, use the strong one.", bn: "ভুল উত্তর যদি সহজে চোখে পড়ে আর ঠিক করা সস্তা হয়, ছোট মডেল। ভুল উত্তর যদি লুকিয়ে থাকতে পারে আর কয়েক দিন খরচ করাতে পারে, শক্তিশালী মডেল।"},
        {en: "Some jobs need no model at all: rename, format and search are built into your editor.", bn: "কিছু কাজে কোনো মডেলই লাগে না: রিনেম, ফরম্যাট আর সার্চ আপনার এডিটরেই আছে।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "budget",
      tag: {en: "Decision 3 of 3 · Budget", bn: "সিদ্ধান্ত ৩/৩ · বাজেট"},
      h: {en: "Build a fallback chain", bn: "একটা ফলব্যাক চেইন বানান"},
      p: {en: "Tania apu wants the team to keep working when one free provider hits its limit or goes down. Sifat writes down the options.",
          bn: "তানিয়া আপু চান একটা ফ্রি প্রোভাইডারের লিমিট শেষ হলে বা বন্ধ থাকলেও টিম যেন কাজ চালিয়ে যেতে পারে। সিফাত উপায়গুলো লিখে ফেলে।"},
      q: {en: "Which plan does he propose?", bn: "সে কোন প্ল্যান প্রস্তাব করবে?"},
      opts: [
        {id: "one", s: 30, t: {en: "Stick to one provider and stop when it's out.", bn: "একটা প্রোভাইডারেই থাকা, শেষ হলে থেমে যাওয়া।"},
         res: {en: "Simple, but the whole team stops at the same hour, usually the busiest one.", bn: "সহজ, কিন্তু পুরো টিম একই সময়ে থেমে যায়, সাধারণত সবচেয়ে ব্যস্ত সময়ে।"}},
        {id: "chain", s: 100, t: {en: "An ordered chain: the editor's free quota, then a free API tier, then free models on a router, then a local model. Each step notes what data may go to it.", bn: "একটা ক্রমিক চেইন: এডিটরের ফ্রি কোটা, তারপর একটা ফ্রি API টিয়ার, তারপর রাউটারের ফ্রি মডেল, তারপর লোকাল মডেল। প্রতিটা ধাপে লেখা থাকে কোন ডেটা সেখানে যেতে পারে।"},
         res: {en: "When one step says \"429 Too Many Requests\", the next one takes over. Everyone knows that private code skips straight to the local model.", bn: "এক ধাপ \"429 Too Many Requests\" বললেই পরেরটা দায়িত্ব নেয়। সবাই জানে, ব্যক্তিগত কোড সরাসরি লোকাল মডেলে যায়।"}},
        {id: "any", s: 0, t: {en: "Use whichever free API turns up in a search, with the first key that works.", bn: "সার্চে যে ফ্রি API পাওয়া যায়, প্রথম যে key কাজ করে তা দিয়েই চালানো।"},
         res: {en: "One \"free API\" is an unknown proxy that logs every request. Company code now sits on a stranger's server.", bn: "একটা \"ফ্রি API\" আসলে অচেনা এক প্রক্সি, যা প্রতিটা রিকোয়েস্ট লগ করে রাখে। কোম্পানির কোড এখন অচেনা মানুষের সার্ভারে।"}},
        {id: "pay", s: 50, t: {en: "Ask Karim bhai to pay for one big plan for everyone.", bn: "সবার জন্য একটা বড় প্ল্যানের টাকা দিতে করিম ভাইকে বলা।"},
         res: {en: "Reasonable one day, but the startup has no budget now. And a paid plan still has limits and outages.", bn: "একদিন যুক্তিসংগত হবে, কিন্তু স্টার্টআপের এখন বাজেট নেই। আর পেইড প্ল্যানেরও লিমিট আছে, মাঝে মাঝে ডাউনও হয়।"}}
      ],
      after: {h: {en: "The chain in the README", bn: "README-তে চেইনটা"}, t: {en: "1. Editor free quota  2. Free API tier (no customer data)  3. Router free models (public code only)  4. Local model (anything private)", bn: "১. এডিটরের ফ্রি কোটা  ২. ফ্রি API টিয়ার (কাস্টমারের ডেটা না)  ৩. রাউটারের ফ্রি মডেল (শুধু পাবলিক কোড)  ৪. লোকাল মডেল (ব্যক্তিগত সবকিছু)"}},
      learnH: {en: "Order matters", bn: "ক্রম জরুরি"},
      learn: [
        {en: "Put the most trusted, best-quality option first and the most private one last. Every step has a written rule about what data may reach it.", bn: "সবচেয়ে ভরসাযোগ্য, ভালো কোয়ালিটির উপায় আগে, আর সবচেয়ে ব্যক্তিগতটা শেষে। প্রতিটা ধাপে কোন ডেটা যেতে পারবে, তার লেখা নিয়ম থাকে।"},
        {en: "Only use providers you can name and whose terms you've read. A random proxy is not a provider.", bn: "শুধু সেই প্রোভাইডার ব্যবহার করুন, যাদের নাম জানেন আর শর্ত পড়েছেন। অচেনা প্রক্সি কোনো প্রোভাইডার না।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Find free models, then fall back in code", bn: "ফ্রি মডেল খুঁজুন, তারপর কোডে ফলব্যাক"},
      p: {en: "The first command needs no key. It lists the models a public router currently offers for free. The code below tries each provider in order and moves on when one is out.",
          bn: "প্রথম কমান্ডে কোনো key লাগে না। একটা পাবলিক রাউটার এখন ফ্রিতে কোন মডেলগুলো দেয়, তার তালিকা দেখায়। নিচের কোড ক্রমানুসারে প্রতিটা প্রোভাইডার চেষ্টা করে, আর একটা শেষ হলে পরেরটায় যায়।"},
      mock: {type: "term", title: {en: "terminal", bn: "terminal"}, lines: [
        {t: "curl -s https://openrouter.ai/api/v1/models | jq -r '.data[].id | select(endswith(\":free\"))' | head", k: "cmd"},
        {t: "…/…:free", k: "ok"},
        {t: {en: "# Keys live in environment variables, never in code", bn: "# Keys live in environment variables, never in code"}, k: "dim"},
        {t: "export GEMINI_API_KEY=…   # from your own account's key page", k: "cmd"}
      ]},
      p2: {en: "Then write a small function: for each provider in your list, send the request; if the answer is 429 or a network error, try the next; log which one answered. Test it by giving the first provider a wrong URL.",
           bn: "তারপর একটা ছোট ফাংশন লিখুন: তালিকার প্রতিটা প্রোভাইডারে রিকোয়েস্ট পাঠাবে; উত্তর 429 বা নেটওয়ার্ক এরর হলে পরেরটা চেষ্টা করবে; কোনটা উত্তর দিল তা লগ করবে। প্রথম প্রোভাইডারকে ভুল URL দিয়ে টেস্ট করুন।"},
      p3: {en: "Many open-source agents, such as OpenCode, already let you add several providers and switch between them. Your own function teaches you what they do underneath.",
           bn: "OpenCode-এর মতো অনেক ওপেন সোর্স এজেন্ট আগে থেকেই একাধিক প্রোভাইডার যোগ করে এক থেকে আরেকটায় যেতে দেয়। নিজের ফাংশন লিখলে বোঝা যায় ভেতরে তারা কী করে।"},
      note: {en: "Never commit a key. Chapter 3.20 shows what happens when someone does.", bn: "কখনো কোনো key কমিট করবেন না। কেউ করলে কী হয়, তা দেখাবে অধ্যায় ৩.২০।"}
    },
    {
      type: "outcome",
      h: {en: "The next Thursday", bn: "পরের বৃহস্পতিবার"},
      p: {en: "Same feature load, same free plans. Tania apu checks how the week went.", bn: "একই পরিমাণ ফিচার, একই ফ্রি প্ল্যান। সপ্তাহটা কেমন গেল, তানিয়া আপু দেখেন।"},
      events: [
        {when: {en: "Every day", bn: "প্রতিদিন"}, choice: "d1", good: ["fresh"], texts: {
          short: {en: "Shorter answers saved a little. He still ran out by 4 pm most days.", bn: "ছোট উত্তরে সামান্য বেঁচেছে। বেশিরভাগ দিন বিকেল ৪টার মধ্যেই শেষ।"},
          fresh: {en: "One task, one chat. He finished every day with quota to spare, and the answers were sharper.", bn: "এক কাজ, এক চ্যাট। প্রতিদিন কোটা বাকি রেখে কাজ শেষ, আর উত্তরও আরও নিখুঁত।"},
          biggest: {en: "The big model was great until 11:30 am, every day.", bn: "বড় মডেল দারুণ ছিল, প্রতিদিন সকাল ১১:৩০ পর্যন্ত।"},
          accounts: {en: "Two of his extra accounts were suspended on Tuesday, along with the chats inside them.", bn: "মঙ্গলবার তার দুটো বাড়তি অ্যাকাউন্ট বন্ধ হয়ে গেল, ভেতরের চ্যাটসহ।"}
        }},
        {when: {en: "Wednesday", bn: "বুধবার"}, pick: "p1",
         good: {en: "The invoice race condition was found before lunch, with the strong model's full attention.", bn: "দুপুরের আগেই ইনভয়েসের রেস কন্ডিশন ধরা পড়ল, শক্তিশালী মডেলের পূর্ণ মনোযোগে।"},
         bad: {en: "The invoice bug got a quick, wrong answer, and a duplicate invoice reached a customer.", bn: "ইনভয়েস বাগের দ্রুত, ভুল উত্তর এলো, আর একজন কাস্টমারের কাছে ডুপ্লিকেট ইনভয়েস চলে গেল।"}},
        {when: {en: "Thursday, 2 pm", bn: "বৃহস্পতিবার, দুপুর ২টা"}, choice: "d2", good: ["chain"], texts: {
          one: {en: "The provider had an outage. The whole team waited two hours.", bn: "প্রোভাইডারে বিভ্রাট। পুরো টিম দুই ঘণ্টা বসে রইল।"},
          chain: {en: "The first provider failed at 2 pm. The chain moved on, and nobody noticed except the log.", bn: "দুপুর ২টায় প্রথম প্রোভাইডার ফেইল। চেইন পরেরটায় চলে গেল; লগ ছাড়া কেউ টেরও পেল না।"},
          any: {en: "Tania apu found the unknown proxy in the config and removed it. Every request through it had to be treated as leaked.", bn: "তানিয়া আপু কনফিগে অচেনা প্রক্সিটা পেয়ে সরিয়ে দিলেন। এর মধ্য দিয়ে যাওয়া প্রতিটা রিকোয়েস্টকে ফাঁস হয়েছে ধরে নিতে হলো।"},
          pay: {en: "Karim bhai said \"next quarter\". The team still had no plan for today.", bn: "করিম ভাই বললেন \"পরের কোয়ার্টারে\"। আজকের জন্য টিমের কোনো পরিকল্পনা রইল না।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in Sifat", bn: "সিফাতের ওপর তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. His tools stop when the team needs him most.", bn: "কম। টিমের সবচেয়ে দরকারের সময়ে তার টুল থেমে যায়।"},
        {en: "Growing. Good habits, a few weak links.", bn: "বাড়ছে। ভালো অভ্যাস, কয়েকটা দুর্বল জায়গা।"},
        {en: "High. His fallback chain becomes the team's standard.", bn: "বেশি। তার ফলব্যাক চেইন টিমের নিয়ম হয়ে যায়।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "One task, one chat. Start each chat with a five-line summary.", bn: "এক কাজ, এক চ্যাট। প্রতিটা চ্যাট শুরু করুন পাঁচ লাইনের সামারি দিয়ে।"},
    {en: "Strong models for hard, hidden problems. Small models or your editor for chores.", bn: "কঠিন, লুকানো সমস্যায় শক্তিশালী মডেল। টুকিটাকি কাজে ছোট মডেল বা আপনার এডিটর।"},
    {en: "Keep an ordered fallback chain, with a data rule for every step.", bn: "একটা ক্রমিক ফলব্যাক চেইন রাখুন, প্রতিটা ধাপের জন্য ডেটার নিয়মসহ।"},
    {en: "Only use providers you can name and whose terms you've read.", bn: "শুধু সেই প্রোভাইডার ব্যবহার করুন, যাদের নাম জানেন আর শর্ত পড়েছেন।"}
  ],
  tryIt: {en: "For one day, start a fresh chat for every task and note how far your free quota lasts. Compare with a normal day.",
          bn: "একদিন প্রতিটা কাজের জন্য নতুন চ্যাট শুরু করুন, আর দেখুন ফ্রি কোটা কতক্ষণ চলে। সাধারণ একটা দিনের সাথে তুলনা করুন।"},
  discuss: [
    {en: "Why do Bangla prompts usually cost more tokens than English ones? Does that change how you write them?", bn: "বাংলা প্রম্পটে সাধারণত ইংরেজির চেয়ে বেশি টোকেন লাগে কেন? এতে কি লেখার ধরন বদলাবেন?"},
    {en: "What's the right order for your own fallback chain, and why?", bn: "আপনার নিজের ফলব্যাক চেইনের সঠিক ক্রম কী, আর কেন?"},
    {en: "When is paying for a plan worth it for a small team?", bn: "ছোট টিমের জন্য কখন টাকা দিয়ে প্ল্যান নেওয়া লাভজনক?"}
  ],
  links: [
    {n: "OpenAI tokenizer", u: "https://platform.openai.com/tokenizer", d: {en: "See how text, including Bangla, splits into tokens.", bn: "বাংলাসহ লেখা কীভাবে টোকেনে ভাগ হয়, দেখুন।"}},
    {n: "Google AI Studio", u: "https://aistudio.google.com", d: {en: "Get a free API key for Gemini models.", bn: "Gemini মডেলের জন্য ফ্রি API key নিন।"}},
    {n: "OpenRouter models", u: "https://openrouter.ai/models", d: {en: "One API for many models, some of them free.", bn: "অনেক মডেলের জন্য একটা API, কিছু ফ্রিতে।"}},
    {n: "OpenCode", u: "https://opencode.ai", d: {en: "Open-source coding agent that works with many providers.", bn: "ওপেন সোর্স কোডিং এজেন্ট, অনেক প্রোভাইডারের সাথে চলে।"}},
    {n: "MDN: 429 Too Many Requests", u: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429", d: {en: "What a rate-limit answer means.", bn: "রেট-লিমিট উত্তরের মানে।"}}
  ]
};
