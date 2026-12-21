/* Chapter 2: The visa deadline.
   Theme: training cutoff, web search, reading sources.
   All visa rules, amounts and names here are made up for practice. */
TBYT.chapters[2] = {
  title: {en: "The visa deadline", bn: "ভিসার ডেডলাইন"},
  mins: 12,
  screens: [
    {
      type: "scene",
      tag: {en: "Sunday night, 10:15 pm", bn: "রবিবার রাত, ১০:১৫"},
      h: {en: "A dream, and a deadline", bn: "একটা স্বপ্ন, আর একটা ডেডলাইন"},
      p: [
        {en: "Farhana, 23, has a place on a Master's course abroad. Her visa appointment is in 9 days. If her file is wrong, the next free date is after classes start.", bn: "ফারহানা, ২৩ বছর, বিদেশে মাস্টার্সে ভর্তির সুযোগ পেয়েছেন। ৯ দিন পর তাঁর ভিসা অ্যাপয়েন্টমেন্ট। কাগজে ভুল থাকলে পরের ফাঁকা তারিখ পড়বে ক্লাস শুরুর পরে।"},
        {en: "Her friend Mitu went through this last year. Her advice is short.", bn: "তাঁর বান্ধবী মিতু গত বছর এই পুরো ঝামেলা পার করেছেন। তাঁর পরামর্শ একদম ছোট।"}
      ],
      side: {type: "phone", app: "wa", name: {en: "Mitu", bn: "মিতু"}, msgs: [
        {t: {en: "Don't waste time on the embassy site, it's so confusing 😩", bn: "দূতাবাসের সাইটে সময় নষ্ট করিস না, খুব প্যাঁচানো 😩"}, time: "22:02"},
        {t: {en: "Just ask AI. It told me the whole list last year!", bn: "AI-কে জিজ্ঞেস কর। গত বছর আমাকে পুরো লিস্ট দিয়ে দিয়েছিল!"}, time: "22:03"}
      ]},
      p2: {en: "So Farhana opens a chat app. The AI answers in seconds, neat and sure.", bn: "তাই ফারহানা একটা চ্যাট অ্যাপ খুললেন। কয়েক সেকেন্ডেই AI উত্তর দিল, গোছানো আর একদম নিশ্চিত সুরে।"},
      mock: {type: "ai", user: {en: "What do I need for a student visa appointment? How much money must my bank statement show?", bn: "স্টুডেন্ট ভিসা অ্যাপয়েন্টমেন্টে কী কী লাগবে? ব্যাংক স্টেটমেন্টে কত টাকা দেখাতে হবে?"},
        intro: {en: "Here's everything you need:", bn: "আপনার যা যা লাগবে:"},
        list: [
          {en: "A bank balance of at least ৳11 lakh, shown for the last 3 months.", bn: "কমপক্ষে ১১ লাখ টাকা ব্যাংক ব্যালান্স, গত ৩ মাসের স্টেটমেন্টসহ।"},
          {en: "Your admission letter and passport.", bn: "ভর্তির চিঠি আর পাসপোর্ট।"},
          {en: "You can book a faster appointment through a visa agent.", bn: "ভিসা এজেন্টের মাধ্যমে আরও আগের অ্যাপয়েন্টমেন্ট নিতে পারবেন।"},
          {en: "Two photos, 35 × 45 mm, white background.", bn: "দুটো ছবি, ৩৫ × ৪৫ মিমি, সাদা ব্যাকগ্রাউন্ড।"},
          {en: "Visas are usually ready in about 2 weeks.", bn: "সাধারণত প্রায় ২ সপ্তাহে ভিসা হয়ে যায়।"}
        ]},
      p3: {en: "It looks complete. But one question matters more than how neat it looks: when was this true?", bn: "দেখে মনে হয় সব আছে। কিন্তু দেখতে কত সুন্দর তার চেয়ে একটা প্রশ্ন বেশি জরুরি: এটা কবে সত্যি ছিল?"},
      note: {en: "All rules and amounts in this story are made up for practice. For a real visa, always use the official embassy website.", bn: "এই গল্পের সব নিয়ম আর টাকার অঙ্ক প্র্যাকটিসের জন্য বানানো। আসল ভিসার জন্য সবসময় দূতাবাসের অফিসিয়াল ওয়েবসাইট দেখুন।"}
    },
    {
      type: "hood", anim: "cutoff",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "AI's memory stops on a date", bn: "AI-এর স্মৃতি একটা তারিখে থেমে যায়"},
      p: {en: "An AI model learns from a huge pile of text collected up to a certain date. That date is its training cutoff. After it, the model knows nothing new, unless the app also searches the web. Tap the two buttons to compare.", bn: "একটা AI মডেল একটা নির্দিষ্ট তারিখ পর্যন্ত জমানো বিশাল পরিমাণ লেখা থেকে শেখে। ওই তারিখকে বলে ট্রেনিং কাটঅফ। এরপর নতুন কিছু ঘটলে মডেল জানে না, যদি না অ্যাপটা ওয়েবেও সার্চ করে। দুটো বাটন চেপে তুলনা করুন।"},
      w: {
        mem: {en: "Answer from memory", bn: "স্মৃতি থেকে উত্তর"},
        web: {en: "Answer with web search", bn: "ওয়েব সার্চসহ উত্তর"},
        data: {en: "What the model learned", bn: "মডেল যা শিখেছে"},
        cut: {en: "Training cutoff", bn: "ট্রেনিং কাটঅফ"},
        change: {en: "Rule changed", bn: "নিয়ম বদলেছে"},
        today: {en: "Today", bn: "আজ"},
        memMsg: {en: "From memory, the AI only reaches its cutoff. It never saw the rule change, so it gives the old amount, with full confidence.", bn: "স্মৃতি থেকে AI শুধু কাটঅফ পর্যন্ত যেতে পারে। নিয়ম যে বদলেছে সে দেখেনি, তাই পুরোনো অঙ্কটাই বলে, পুরো কনফিডেন্সের সাথে।"},
        webMsg: {en: "With web search, the AI can read today's pages. That helps, but it can still pick a weak page or misread a good one. So it must show you the link.", bn: "ওয়েব সার্চ থাকলে AI আজকের পেজ পড়তে পারে। এটা কাজে দেয়, তবু সে দুর্বল কোনো পেজ বেছে নিতে পারে বা ভালো পেজ ভুল পড়তে পারে। তাই লিংক দেখাতে বলুন।"}
      },
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "AI does not feel old. An out-of-date answer sounds exactly as sure as a fresh one.", bn: "AI নিজেকে পুরোনো মনে করে না। পুরোনো উত্তরও নতুন উত্তরের মতোই কনফিডেন্ট শোনায়।"},
        {en: "Rules, prices, fees, dates, laws and job posts change often. For these, ask for a source with a date.", bn: "নিয়ম, দাম, ফি, তারিখ, আইন, চাকরির সার্কুলার প্রায়ই বদলায়। এগুলোর জন্য তারিখসহ সোর্স চান।"},
        {en: "\"It worked for my friend last year\" is also old data.", bn: "\"গত বছর আমার বন্ধুর হয়েছিল\", এটাও কিন্তু পুরোনো তথ্য।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই করা"},
      h: {en: "Check the AI against the embassy page", bn: "দূতাবাসের পেজের সাথে AI-কে মিলিয়ে দেখুন"},
      p: {en: "Farhana finds the official embassy page. It says \"Last updated: 3 weeks ago\". Open each part of the page and judge each AI line.", bn: "ফারহানা দূতাবাসের অফিসিয়াল পেজ খুঁজে পেলেন। সেখানে লেখা \"শেষ আপডেট: ৩ সপ্তাহ আগে\"। পেজের প্রতিটা অংশ খুলুন, আর AI-এর প্রতিটা লাইন বিচার করুন।"},
      confQ: {en: "Before you check: how many of the 5 AI lines do you think are right today?", bn: "যাচাইয়ের আগে বলুন: আপনার মনে হয় AI-এর ৫টা লাইনের কয়টা আজ ঠিক?"},
      task: {en: "For each line, open what the embassy page says. Is the AI line correct, wrong, or not on the page at all?", bn: "প্রতিটা লাইনের জন্য দূতাবাসের পেজ কী বলে খুলে দেখুন। AI-এর লাইনটা ঠিক, ভুল, নাকি পেজে একেবারেই নেই?"},
      openBtn: {en: "Open the embassy page", bn: "দূতাবাসের পেজ খুলুন"},
      opts: [{k: "ok", t: {en: "Correct", bn: "ঠিক"}}, {k: "wrong", t: {en: "Wrong / out of date", bn: "ভুল / পুরোনো"}}, {k: "none", t: {en: "Not on the page", bn: "পেজে নেই"}}],
      skipBtn: {en: "Skip, it looks fine", bn: "বাদ দিন, ঠিকই তো লাগছে"},
      skipped: {en: "You skipped the check. Two of these lines could have cost Farhana her appointment and her money.", bn: "আপনি যাচাই বাদ দিলেন। এর দুটো লাইনের জন্যই ফারহানা অ্যাপয়েন্টমেন্ট আর টাকা দুটোই হারাতে পারতেন।"},
      over: {en: "You trusted the AI more than it deserved here. Old rules sound just as sure as new ones.", bn: "এখানে AI-কে যতটা বিশ্বাস করা উচিত, তার চেয়ে বেশি করেছেন। পুরোনো নিয়মও নতুনের মতোই কনফিডেন্ট শোনায়।"},
      under: {en: "You were more doubtful than needed. Doubt is good, but the check is what tells you which part is safe.", bn: "দরকারের চেয়ে বেশি সন্দেহ করেছেন। সন্দেহ ভালো, তবে কোন অংশ নিরাপদ সেটা বোঝা যায় যাচাই করলেই।"},
      resH: {en: "What the embassy page showed", bn: "দূতাবাসের পেজে যা পাওয়া গেল"},
      claims: [
        {a: "wrong", t: {en: "A bank balance of at least ৳11 lakh, shown for the last 3 months.", bn: "কমপক্ষে ১১ লাখ টাকা ব্যাংক ব্যালান্স, গত ৩ মাসের স্টেটমেন্টসহ।"},
          src: {en: "\"From this year, the minimum is ৳14 lakh, held for 6 months.\" (Money section, updated 3 weeks ago)", bn: "\"এ বছর থেকে কমপক্ষে ১৪ লাখ টাকা, ৬ মাস ধরে রাখতে হবে।\" (টাকার অংশ, ৩ সপ্তাহ আগে আপডেট)"},
          why: {en: "This was the old rule. The AI learned it before the change.", bn: "এটা পুরোনো নিয়ম। নিয়ম বদলানোর আগেই AI এটা শিখেছিল।"}},
        {a: "ok", t: {en: "Your admission letter and passport.", bn: "ভর্তির চিঠি আর পাসপোর্ট।"},
          src: {en: "\"Bring your original admission letter and a passport valid for at least 12 months.\"", bn: "\"ভর্তির অরিজিনাল চিঠি আর কমপক্ষে ১২ মাস মেয়াদ আছে এমন পাসপোর্ট আনুন।\""},
          why: {en: "Correct, though the page adds a detail the AI missed: 12 months of passport validity.", bn: "ঠিক, তবে পেজে একটা তথ্য বেশি আছে যা AI বলেনি: পাসপোর্টের মেয়াদ ১২ মাস থাকতে হবে।"}},
        {a: "wrong", t: {en: "You can book a faster appointment through a visa agent.", bn: "ভিসা এজেন্টের মাধ্যমে আরও আগের অ্যাপয়েন্টমেন্ট নিতে পারবেন।"},
          src: {en: "\"Appointments are free and only booked on this website. We do not work with agents. Never pay anyone for a slot.\"", bn: "\"অ্যাপয়েন্টমেন্ট ফ্রি, আর শুধু এই ওয়েবসাইটেই নেওয়া যায়। আমরা কোনো এজেন্টের সাথে কাজ করি না। স্লটের জন্য কাউকে টাকা দেবেন না।\""},
          why: {en: "Dangerous. The AI mixed up general web talk with this embassy's rule. Paying an agent here is how scams work.", bn: "বিপজ্জনক। ইন্টারনেটের সাধারণ কথাবার্তার সাথে AI এই দূতাবাসের নিয়ম মিশিয়ে ফেলেছে। এখানে এজেন্টকে টাকা দেওয়াটাই প্রতারণার ফাঁদ।"}},
        {a: "ok", t: {en: "Two photos, 35 × 45 mm, white background.", bn: "দুটো ছবি, ৩৫ × ৪৫ মিমি, সাদা ব্যাকগ্রাউন্ড।"},
          src: {en: "\"2 recent photos, 35 × 45 mm, plain white background.\"", bn: "\"রিসেন্ট ২টা ছবি, ৩৫ × ৪৫ মিমি, সাদা ব্যাকগ্রাউন্ড।\""},
          why: {en: "Correct.", bn: "ঠিক।"}},
        {a: "none", t: {en: "Visas are usually ready in about 2 weeks.", bn: "সাধারণত প্রায় ২ সপ্তাহে ভিসা হয়ে যায়।"},
          src: {en: "\"Processing time depends on the case. Apply as early as you can.\" (No number given.)", bn: "\"কতদিন লাগবে তা আবেদনের ওপর নির্ভর করে। যত আগে পারেন আবেদন করুন।\" (কোনো সংখ্যা দেওয়া নেই।)"},
          why: {en: "The page gives no number. The AI filled the gap with a guess that sounds like a fact.", bn: "পেজে কোনো সংখ্যা নেই। AI ফাঁকা জায়গাটা এমন একটা আন্দাজ দিয়ে ভরিয়েছে যা শুনতে তথ্যের মতো লাগে।"}}
      ],
      learnH: {en: "How to read a source", bn: "সোর্স কীভাবে পড়বেন"},
      learn: [
        {en: "Find the owner: is it the embassy, the university or the government? Or a blog, an agent or a group post?", bn: "পেজটা কার দেখুন: দূতাবাস, ভার্সিটি বা সরকারের? নাকি কোনো ব্লগ, এজেন্ট বা গ্রুপের পোস্ট?"},
        {en: "Find the date: \"last updated\" matters more than how good the page looks.", bn: "তারিখ দেখুন: পেজ দেখতে কেমন তার চেয়ে \"শেষ আপডেট\" বেশি জরুরি।"},
        {en: "Find the exact sentence. If you can't point to it, it's not confirmed.", bn: "ঠিক বাক্যটা খুঁজুন। আঙুল দিয়ে দেখাতে না পারলে, সেটা নিশ্চিত না।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রম্পট লেখা"},
      h: {en: "Ask in a way that shows the date and the source", bn: "এমনভাবে জিজ্ঞেস করুন যাতে তারিখ আর সোর্স দেখা যায়"},
      p: {en: "Farhana's AI app can search the web. Write a better question for her, so that the answer is easy to check.", bn: "ফারহানার AI অ্যাপ ওয়েবে সার্চ করতে পারে। তাঁর জন্য আরও ভালো একটা প্রম্পট লিখুন, যাতে উত্তরটা সহজে যাচাই করা যায়।"},
      weak: {en: "Her first question was: \"What do I need for a student visa?\"", bn: "তাঁর প্রথম প্রম্পট ছিল: \"স্টুডেন্ট ভিসার জন্য কী কী লাগবে?\""},
      ph: {en: "Write the question here, in English or Bangla…", bn: "এখানে প্রম্পটটা লিখুন, বাংলা বা ইংরেজিতে…"},
      resH: {en: "Your question, checked", bn: "আপনার প্রম্পট, চেক করা হলো"},
      parts: [
        {id: "src", n: {en: "Official source", bn: "অফিসিয়াল সোর্স"}, d: {en: "Asks it to use the embassy or official government site.", bn: "দূতাবাস বা অফিসিয়াল সরকারি সাইট ব্যবহার করতে বলে।"}, re: "official|embassy|government|gov|দূতাবাস|অফিসিয়াল|সরকারি|এমব্যাসি"},
        {id: "date", n: {en: "Latest, with a date", bn: "লেটেস্ট, তারিখসহ"}, d: {en: "Asks for the current rule and when the page was updated.", bn: "এখনকার নিয়ম আর পেজটা কবে আপডেট হয়েছে তা জানতে চায়।"}, re: "latest|current|updated|today|this year|date|recent|সর্বশেষ|বর্তমান|হালনাগাদ|আপডেট|তারিখ|এ বছর|এখনকার"},
        {id: "link", n: {en: "Links", bn: "লিংক"}, d: {en: "Asks for a link for each point, so she can check it.", bn: "প্রতিটা পয়েন্টের লিংক চায়, যাতে তিনি মিলিয়ে দেখতে পারেন।"}, re: "link|source|url|cite|লিংক|সূত্র|উৎস"},
        {id: "who", n: {en: "Her situation", bn: "তাঁর অবস্থা"}, d: {en: "Says who she is: a Bangladeshi student, Master's course, applying from Dhaka.", bn: "তিনি কে তা বলে: বাংলাদেশি স্টুডেন্ট, মাস্টার্স কোর্স, ঢাকা থেকে আবেদন।"}, re: "bangladesh|dhaka|master|student|বাংলাদেশ|ঢাকা|মাস্টার্স|শিক্ষার্থী|ছাত্রী|স্টুডেন্ট"},
        {id: "unsure", n: {en: "Room to say \"not sure\"", bn: "\"নিশ্চিত না\" বলার সুযোগ"}, d: {en: "Asks it to say when it can't find or isn't sure, instead of guessing.", bn: "খুঁজে না পেলে বা নিশ্চিত না হলে আন্দাজ না করে সেটা বলতে বলে।"}, re: "not sure|unsure|don.t know|can.t find|guess|uncertain|নিশ্চিত না|নিশ্চিত নই|জানো না|জানেন না|অনুমান|খুঁজে না"}
      ],
      strong: {en: "I'm a Bangladeshi student applying from Dhaka for a Master's student visa. Using only the official embassy website, list the current documents and the bank balance rule. For each point, give the link and the date the page was last updated. If you can't find something on the official site, say \"not found\" instead of guessing.", bn: "আমি ঢাকা থেকে মাস্টার্সের স্টুডেন্ট ভিসার জন্য আবেদন করছি, আমি বাংলাদেশি। শুধু দূতাবাসের অফিসিয়াল ওয়েবসাইট দেখে এখনকার কাগজপত্রের লিস্ট আর ব্যাংক ব্যালান্সের নিয়ম বলো। প্রতিটা পয়েন্টের লিংক দাও, আর পেজটা শেষ কবে আপডেট হয়েছে সেই তারিখ দাও। অফিসিয়াল সাইটে কিছু খুঁজে না পেলে আন্দাজ না করে \"পাওয়া যায়নি\" লেখো।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "Links and dates turn a smooth answer into something you can check in two minutes.", bn: "লিংক আর তারিখ একটা সুন্দর উত্তরকে এমন কিছুতে বদলে দেয়, যা দুই মিনিটে যাচাই করা যায়।"},
        {en: "Giving permission to say \"not found\" makes made-up gaps less likely. It does not make them impossible.", bn: "\"পাওয়া যায়নি\" বলার অনুমতি দিলে বানানো তথ্যের সম্ভাবনা কমে। তবে পুরোপুরি বন্ধ হয় না।"},
        {en: "Still open the links yourself. AI can attach a real link to a sentence that isn't on that page.", bn: "তবু লিংকগুলো নিজে খুলুন। AI এমন বাক্যের সাথেও আসল লিংক জুড়ে দিতে পারে, যে বাক্য ওই পেজে নেই।"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "A message that sounds like help", bn: "সাহায্যের মতো শোনায় এমন একটা মেসেজ"},
      p: {en: "Next morning, a stranger messages Farhana. He saw her question in a student group.", bn: "পরদিন সকালে এক অচেনা লোক ফারহানাকে মেসেজ দিলেন। তিনি একটা স্টুডেন্ট গ্রুপে ফারহানার প্রশ্নটা দেখেছেন।"},
      mock: {type: "phone", app: "wa", name: {en: "Visa Help BD", bn: "ভিসা হেল্প বিডি"}, sub: {en: "not in your contacts", bn: "আপনার কন্টাক্টে নেই"}, msgs: [
        {t: {en: "Apu, I can get you an appointment in 3 days instead of 9. Fee ৳15,000, half now by bKash.", bn: "আপু, ৯ দিনের বদলে ৩ দিনে অ্যাপয়েন্টমেন্ট করে দিতে পারি। ফি ১৫,০০০ টাকা, অর্ধেক এখন বিকাশে।"}, time: "08:41"},
        {t: {en: "Even AI says agents can book faster. 100% legal 👍", bn: "AI-ও বলে এজেন্ট দিয়ে তাড়াতাড়ি হয়। ১০০% বৈধ 👍"}, time: "08:41"}
      ]},
      q: {en: "What should Farhana do?", bn: "ফারহানার কী করা উচিত?"},
      opts: [
        {id: "pay", s: 0, t: {en: "Pay the half now. Three days is worth it.", bn: "অর্ধেক টাকা এখনই দিয়ে দিন। তিন দিন বাঁচানো তো লাভ।"},
          res: {en: "The number stops answering after the payment. ৳7,500 is gone, and two days of worry are lost.", bn: "টাকা পাঠানোর পর নম্বরটা আর ফোনই ধরে না। ৭,৫০০ টাকা গেল, সাথে দুই দিনের দুশ্চিন্তা।"}},
        {id: "ai", s: 20, t: {en: "Ask the AI: \"Is Visa Help BD legit?\"", bn: "AI-কে জিজ্ঞেস করুন: \"ভিসা হেল্প বিডি কি আসল?\""},
          res: {en: "The AI knows nothing about this small account and gives a polite \"it may be legitimate, but be careful\". It sounds like a yes. It isn't.", bn: "এই ছোট অ্যাকাউন্ট নিয়ে AI কিছুই জানে না, তাই ভদ্রভাবে বলে \"বৈধ হতে পারে, তবে সাবধান\"। শুনতে হ্যাঁ-এর মতো লাগে। আসলে তা না।"}},
        {id: "mitu", s: 30, t: {en: "Ask Mitu what she thinks.", bn: "মিতুকে জিজ্ঞেস করুন, ও কী ভাবে।"},
          res: {en: "Mitu says \"maybe, my cousin used an agent once\". Friendly, but it is last year's story, not this embassy's rule.", bn: "মিতু বলে \"হতেও পারে, আমার এক কাজিন একবার এজেন্ট দিয়ে করেছিল\"। আন্তরিক কথা, কিন্তু এটা গত বছরের গল্প, এই দূতাবাসের নিয়ম না।"}},
        {id: "check", s: 100, t: {en: "Go back to the official page, then block and report the number.", bn: "অফিসিয়াল পেজে ফিরে যান, তারপর নম্বরটা ব্লক করে রিপোর্ট করুন।"},
          res: {en: "The page says it clearly: appointments are free and only on the website. She blocks the number, warns the group, and checks the site for cancelled slots twice a day. She finds one 4 days earlier.", bn: "পেজে পরিষ্কার লেখা: অ্যাপয়েন্টমেন্ট ফ্রি, শুধু ওয়েবসাইটে। তিনি নম্বরটা ব্লক করেন, গ্রুপের সবাইকে সাবধান করেন, আর দিনে দুবার সাইটে ক্যানসেল হওয়া স্লট খোঁজেন। ৪ দিন আগের একটা স্লট পেয়েও যান।"}}
      ],
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "\"Even AI says so\" is now a sales line. Scammers quote AI because people trust it.", bn: "\"AI-ও বলে\" এখন বিক্রির একটা কৌশল। মানুষ AI-কে বিশ্বাস করে বলেই প্রতারকরা AI-এর নাম টানে।"},
        {en: "AI can't tell you whether a small, unknown account is honest. It has no data on it, so it guesses politely.", bn: "ছোট, অচেনা কোনো অ্যাকাউন্ট সৎ কিনা AI বলতে পারে না। তার কাছে কোনো তথ্যই নেই, তাই সে ভদ্রভাবে আন্দাজ করে।"},
        {en: "Money + hurry + a stranger = stop and check the official source.", bn: "টাকা + তাড়া + অচেনা মানুষ = থামুন, অফিসিয়াল সোর্স দেখুন।"}
      ]
    },
    {
      type: "pick", id: "p1", skill: "protect",
      tag: {en: "Your move: protect", bn: "আপনার পালা: সুরক্ষা"},
      h: {en: "Before pasting the cover letter", bn: "কভার লেটার পেস্ট করার আগে"},
      p: {en: "Farhana wants AI to polish her visa cover letter. The draft has some details in it. Tap the details she should remove or replace with [placeholders] before pasting.", bn: "ফারহানা চান AI তাঁর ভিসার কভার লেটারটা ঘষেমেজে দিক। ড্রাফটে কিছু তথ্য আছে। পেস্ট করার আগে কোনগুলো সরিয়ে বা [ফাঁকা ঘর] দিয়ে বদলে দেওয়া উচিত, সেগুলোতে ট্যাপ করুন।"},
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "What to remove", bn: "কী সরাতে হবে"},
      items: [
        {k: "yes", t: {en: "Passport number: A0X 1234567", bn: "পাসপোর্ট নম্বর: A0X 1234567"}, why: {en: "Never needed for polishing words. A passport number helps identity theft.", bn: "ভাষা ঠিক করতে কখনো লাগে না। পাসপোর্ট নম্বর দিয়ে পরিচয় চুরি করা যায়।"}},
        {k: "yes", t: {en: "Father's bank account number", bn: "বাবার ব্যাংক অ্যাকাউন্ট নম্বর"}, why: {en: "Write [account number]. The AI only needs to know a sponsor exists.", bn: "[অ্যাকাউন্ট নম্বর] লিখুন। AI-এর শুধু জানা দরকার যে একজন স্পন্সর আছেন।"}},
        {k: "yes", t: {en: "Father's NID number", bn: "বাবার এনআইডি নম্বর"}, why: {en: "Someone else's ID. Not hers to share, and not needed.", bn: "অন্যের আইডি নম্বর। শেয়ার করার অধিকার তাঁর নেই, দরকারও নেই।"}},
        {k: "no", t: {en: "\"I want to study renewable energy because of the power cuts at home.\"", bn: "\"বাড়িতে লোডশেডিংয়ের কারণেই আমি রিনিউয়েবল এনার্জি নিয়ে পড়তে চাই।\""}, why: {en: "Keep it. This is the heart of the letter, and it's what the AI should improve.", bn: "রাখুন। এটাই চিঠির প্রাণ, আর AI এখানেই সবচেয়ে বেশি সাহায্য করতে পারে।"}},
        {k: "no", t: {en: "Course name and university", bn: "কোর্সের নাম আর ভার্সিটি"}, why: {en: "Keep it. It's on her admission letter and helps the AI write a fitting letter.", bn: "রাখুন। এটা ভর্তির চিঠিতেই আছে, আর মানানসই চিঠি লিখতে AI-কে সাহায্য করে।"}},
        {k: "any", t: {en: "Her home address in Mirpur", bn: "মিরপুরে তাঁর বাসার ঠিকানা"}, why: {en: "Either. It isn't needed to polish the text, so removing it is a good habit.", bn: "রাখা বা সরানো, দুটোই চলে। লেখা ঠিক করতে লাগে না, তাই সরিয়ে দেওয়াই ভালো অভ্যাস।"}}
      ],
      good: {en: "Clean. The AI gets everything it needs to help, and nothing that can hurt her.", bn: "পরিষ্কার। সাহায্য করতে AI-এর যা দরকার সব পেল, ক্ষতি করার মতো কিছু পেল না।"},
      miss: {en: "Some ID or account numbers went in. Chat history can be stored, reviewed or leaked. These numbers never help the writing.", bn: "কিছু আইডি বা অ্যাকাউন্ট নম্বর চলে গেছে। চ্যাটের হিস্ট্রি জমা থাকতে পারে, কেউ দেখতে পারে, ফাঁসও হতে পারে। আর লেখায় এই নম্বরগুলো কোনো কাজেই আসে না।"},
      over: {en: "You removed the part that makes the letter hers. Protect secrets, not the story.", bn: "চিঠিকে তাঁর নিজের করে তোলে যে অংশটা, সেটাও সরিয়ে দিয়েছেন। গোপন তথ্য সরান, গল্পটা না।"},
      learnH: {en: "Simple rule", bn: "সহজ নিয়ম"},
      learn: [
        {en: "Numbers that open doors (passport, NID, bank, passwords, OTPs) never go into a chat.", bn: "যে নম্বর দিয়ে দরজা খোলে (পাসপোর্ট, এনআইডি, ব্যাংক, পাসওয়ার্ড, ওটিপি), সেগুলো কখনো চ্যাটে না।"},
        {en: "Replace them with [placeholders]. Put the real numbers back yourself at the end.", bn: "এগুলোর জায়গায় [ফাঁকা ঘর] দিন। শেষে আসল নম্বর নিজে বসিয়ে নিন।"}
      ]
    },
    {
      type: "case",
      h: {en: "A city's official chatbot gave wrong legal advice", bn: "একটা শহরের অফিসিয়াল চ্যাটবট ভুল আইনি পরামর্শ দিয়েছিল"},
      p: [
        {en: "In 2023, New York City launched an AI chatbot called MyCity to help business owners with city rules.", bn: "২০২৩ সালে নিউ ইয়র্ক সিটি ব্যবসায়ীদের শহরের নিয়মকানুন বোঝাতে MyCity নামে একটা AI চ্যাটবট চালু করে।"},
        {en: "In March 2024, reporters at The Markup tested it. It told business owners they could do things that are against the law, such as taking a share of workers' tips and refusing tenants who pay with housing vouchers.", bn: "২০২৪ সালের মার্চে The Markup-এর সাংবাদিকরা এটা টেস্ট করেন। চ্যাটবটটা ব্যবসায়ীদের বলে দেয় যে এমন কাজও করা যাবে যা আসলে বেআইনি, যেমন কর্মীদের বকশিশের ভাগ নেওয়া, বা হাউজিং ভাউচারে ভাড়া দেন এমন ভাড়াটিয়াকে ফিরিয়ে দেওয়া।"},
        {en: "The city added warnings and kept it online. It was official, it sounded sure, and it was still wrong.", bn: "শহর কর্তৃপক্ষ একটা সতর্কবার্তা যোগ করে এটা চালু রাখে। এটা অফিসিয়াল ছিল, কনফিডেন্ট শোনাত, তবু ভুল ছিল।"}
      ],
      lesson: {en: "An official logo on a chatbot does not make each answer official. The rule itself, on the rule's own page, is what counts.", bn: "চ্যাটবটে অফিসিয়াল লোগো থাকলেই প্রতিটা উত্তর অফিসিয়াল হয়ে যায় না। নিয়মের নিজের পেজে যা লেখা, সেটাই আসল।"},
      src: {en: "The Markup, \"NYC's AI Chatbot Tells Businesses to Break the Law\", 29 March 2024", bn: "The Markup, \"NYC's AI Chatbot Tells Businesses to Break the Law\", ২৯ মার্চ ২০২৪"}
    },
    {
      type: "outcome",
      h: {en: "Appointment day", bn: "অ্যাপয়েন্টমেন্টের দিন"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল এই।"},
      events: [
        {when: {en: "Day 2: the bank", bn: "দিন ২: ব্যাংকে"}, claims: "c1", need: {0: "wrong"},
          good: {en: "You caught the old amount. Farhana's father moves money in time, and the bank letter shows ৳14 lakh for 6 months.", bn: "আপনি পুরোনো অঙ্কটা ধরে ফেলেছেন। ফারহানার বাবা সময়মতো টাকা জমা দেন, আর ব্যাংকের চিঠিতে ৬ মাস ধরে ১৪ লাখ টাকা দেখায়।"},
          bad: {en: "The file shows ৳11 lakh for 3 months, the old rule. At the counter she is told her file is incomplete. The next free date is after classes start.", bn: "ফাইলে দেখায় ৩ মাস ধরে ১১ লাখ টাকা, মানে পুরোনো নিয়ম। কাউন্টারে বলা হয় ফাইল অসম্পূর্ণ। পরের ফাঁকা তারিখ ক্লাস শুরুর পরে।"}},
        {when: {en: "Day 3: the message", bn: "দিন ৩: মেসেজটা"}, choice: "d1", good: ["check"], texts: {
          check: {en: "No money lost. Her warning in the group stops two other students from paying the same number.", bn: "এক টাকাও যায়নি। গ্রুপে তাঁর সতর্ক করা পোস্ট দেখে আরও দুজন স্টুডেন্ট ওই নম্বরে টাকা পাঠানো থেকে বেঁচে যান।"},
          pay: {en: "৳7,500 lost to a fake agent. She is too embarrassed to tell her family for a week.", bn: "ভুয়া এজেন্টের কাছে ৭,৫০০ টাকা গেল। লজ্জায় এক সপ্তাহ বাসায় বলতে পারেননি।"},
          _: {en: "She doesn't pay, but she loses two days deciding. The official page had the answer from the start.", bn: "টাকা দেননি, কিন্তু সিদ্ধান্ত নিতে দুই দিন নষ্ট হলো। অফিসিয়াল পেজে শুরু থেকেই উত্তরটা ছিল।"}}},
        {when: {en: "Day 4: the cover letter", bn: "দিন ৪: কভার লেটার"}, pick: "p1",
          good: {en: "The letter is stronger and her numbers stayed with her.", bn: "চিঠিটা আরও জোরালো হলো, আর তাঁর নম্বরগুলো তাঁর কাছেই রইল।"},
          bad: {en: "The letter is fine, but her passport and her father's bank and NID numbers now sit in a chat history she can't fully control.", bn: "চিঠি ঠিক আছে, কিন্তু তাঁর পাসপোর্ট আর বাবার ব্যাংক ও এনআইডি নম্বর এখন এমন এক চ্যাট হিস্ট্রিতে, যার ওপর তাঁর পুরো নিয়ন্ত্রণ নেই।"}},
        {when: {en: "Day 7: the interview", bn: "দিন ৭: ইন্টারভিউ"}, write: "w1", min: 3,
          good: {en: "Her sourced checklist has the passport validity rule too. The officer has no questions about her documents.", bn: "সোর্সসহ তাঁর চেকলিস্টে পাসপোর্টের মেয়াদের নিয়মটাও ছিল। কাগজপত্র নিয়ে অফিসার কোনো প্রশ্নই করেননি।"},
          bad: {en: "The officer asks why her passport expires in 10 months. Nobody told her about the 12-month rule. She has to renew it and come back.", bn: "অফিসার জানতে চান পাসপোর্টের মেয়াদ ১০ মাস কেন। ১২ মাসের নিয়মের কথা কেউ তাঁকে বলেনি। পাসপোর্ট রিনিউ করে আবার আসতে হবে।"}}
      ],
      trust: {h: {en: "How ready is Farhana now?", bn: "ফারহানা এখন কতটা প্রস্তুত?"}, l: [
        {en: "Shaky. The AI's old answer and a stranger's message decided too much.", bn: "নড়বড়ে। AI-এর পুরোনো উত্তর আর অচেনা লোকের মেসেজই অনেক কিছু ঠিক করে দিয়েছে।"},
        {en: "Getting there. Some checks happened, some risks slipped through.", bn: "এগোচ্ছেন। কিছু যাচাই হয়েছে, কিছু ঝুঁকি চোখ এড়িয়ে গেছে।"},
        {en: "Ready. Official sources, dated facts, and no shortcuts with strangers.", bn: "প্রস্তুত। অফিসিয়াল সোর্স, তারিখসহ তথ্য, আর অচেনা লোকের সাথে কোনো শর্টকাট না।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "For anything that changes (rules, fees, prices, dates), ask: when was this true? Look for a date.", bn: "যা বদলায় (নিয়ম, ফি, দাম, তারিখ), সেখানে জিজ্ঞেস করুন: এটা কবে সত্যি ছিল? তারিখ খুঁজুন।"},
    {en: "Ask AI for links, then open them. The official page beats any summary.", bn: "AI-এর কাছে লিংক চান, তারপর খুলে দেখুন। যেকোনো সামারির চেয়ে অফিসিয়াল পেজ বেশি নির্ভরযোগ্য।"},
    {en: "When money, hurry and a stranger come together, stop.", bn: "টাকা, তাড়া আর অচেনা মানুষ একসাথে এলে থামুন।"}
  ],
  tryIt: {en: "Ask an AI tool: \"What is your training cutoff date, and can you search the web right now?\" Then ask it about something that changed last month and see what it says.", bn: "যেকোনো AI টুলকে জিজ্ঞেস করুন: \"তোমার ট্রেনিং কাটঅফ কবে, আর তুমি কি এখন ওয়েবে সার্চ করতে পারো?\" তারপর গত মাসে বদলেছে এমন কিছু নিয়ে জিজ্ঞেস করে দেখুন কী বলে।"},
  discuss: [
    {en: "Which rules in your life change often? Where is the official page for each one?", bn: "আপনার জীবনের কোন নিয়মগুলো প্রায়ই বদলায়? প্রতিটার অফিসিয়াল পেজ কোথায়?"},
    {en: "Why do you think scammers like to say \"even AI says so\"?", bn: "প্রতারকরা \"AI-ও বলে\" কথাটা বলতে এত পছন্দ করে কেন বলে মনে হয়?"},
    {en: "A friend's advice from last year: when is it still useful, and when is it old data?", bn: "গত বছরের বন্ধুর পরামর্শ: কখন এখনো কাজের, আর কখন এটা পুরোনো তথ্য?"}
  ],
  links: [
    {n: "The Markup: NYC's AI chatbot", u: "https://themarkup.org/news/2024/03/29/nycs-ai-chatbot-tells-businesses-to-break-the-law", d: {en: "The case from this chapter.", bn: "এই চ্যাপ্টারের ঘটনাটা।"}},
    {n: "OpenAI: ChatGPT search", u: "https://help.openai.com/en/articles/9237897-chatgpt-search", d: {en: "How web search and its citations work.", bn: "ওয়েব সার্চ আর এর সোর্স কীভাবে কাজ করে।"}}
  ]
};
