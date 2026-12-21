/* Chapter 13: The hiring shortlist.
   Theme: AI learns bias from past data; keeping decisions about people fair and human.
   People and the company are made up. The Amazon case is real. */
TBYT.chapters[13] = {
  title: {en: "The hiring shortlist", bn: "চাকরির শর্টলিস্ট"},
  mins: 11,
  screens: [
    {
      type: "scene",
      tag: {en: "Sunday, 10:00 am", bn: "রবিবার, সকাল ১০:০০"},
      h: {en: "300 CVs, 10 names", bn: "৩০০ সিভি, ১০টা নাম"},
      p: [
        {en: "Nabila leads hiring at PayDhara, a fintech startup in Dhaka. They need 4 field sales executives. 300 people applied.", bn: "নাবিলা ঢাকার ফিনটেক স্টার্টআপ পেধারা-তে রিক্রুটমেন্ট দেখেন। ৪ জন ফিল্ড সেলস এক্সিকিউটিভ লাগবে। আবেদন করেছেন ৩০০ জন।"},
        {en: "A new AI screening tool, trained on the company's last 5 years of hiring, ranks everyone in two minutes.", bn: "কোম্পানির গত ৫ বছরের নিয়োগ দেখে শেখা একটা নতুন AI স্ক্রিনিং টুল দুই মিনিটেই সবাইকে র‍্যাঙ্ক করে দেয়।"}
      ],
      side: {type: "sheet", title: {en: "AI shortlist: top 10", bn: "AI শর্টলিস্ট: সেরা ১০"}, cols: [
        {en: "Rank", bn: "ক্রম"}, {en: "Candidate", bn: "প্রার্থী"}, {en: "University", bn: "বিশ্ববিদ্যালয়"}, {en: "Score", bn: "স্কোর"}], rows: [
        [{en: "1", bn: "১"}, {en: "Rakib H.", bn: "রাকিব হা."}, {en: "University X", bn: "বিশ্ববিদ্যালয় X"}, {en: "94", bn: "৯৪"}],
        [{en: "2", bn: "২"}, {en: "Tanvir A.", bn: "তানভীর আ."}, {en: "University Y", bn: "বিশ্ববিদ্যালয় Y"}, {en: "93", bn: "৯৩"}],
        [{en: "3", bn: "৩"}, {en: "Sajid M.", bn: "সাজিদ ম."}, {en: "University X", bn: "বিশ্ববিদ্যালয় X"}, {en: "91", bn: "৯১"}],
        [{en: "…", bn: "…"}, {en: "…", bn: "…"}, {en: "…", bn: "…"}, {en: "…", bn: "…"}],
        {hl: true, c: [{en: "47", bn: "৪৭"}, {en: "Mariam K.", bn: "মরিয়ম ক."}, {en: "University Z", bn: "বিশ্ববিদ্যালয় Z"}, {en: "52", bn: "৫২"}]}
      ]},
      p2: {en: "The top 10: nine men, all from the same three universities. Mariam, ranked 47, was the top seller at her last job for two years.", bn: "সেরা ১০ জনের নয়জনই পুরুষ, সবাই একই তিনটা বিশ্ববিদ্যালয়ের। আগের চাকরিতে দুই বছর টানা সেরা সেলসপারসন ছিলেন মরিয়ম, অথচ তিনি আছেন ৪৭ নম্বরে।"},
      note: {en: "People and the company in this story are made up.", bn: "গল্পের মানুষ আর প্রতিষ্ঠান কাল্পনিক।"}
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Check what the tool claims", bn: "টুলের দাবিগুলো যাচাই করুন"},
      p: {en: "The vendor's sales page and the tool's own report make five claims. Nabila asks for the details behind each one.", bn: "বিক্রেতার সেলস পেজ আর টুলের নিজের রিপোর্টে পাঁচটা দাবি আছে। নাবিলা প্রতিটার পেছনের বিস্তারিত চেয়ে নেন।"},
      task: {en: "Open the details. Does each claim hold up?", bn: "বিস্তারিত খুলুন। প্রতিটা দাবি কি টেকে?"},
      openBtn: {en: "See the details", bn: "বিস্তারিত দেখুন"},
      opts: [{k: "ok", t: {en: "Holds up", bn: "টেকে"}}, {k: "wrong", t: {en: "Doesn't hold up", bn: "টেকে না"}}],
      over: {en: "You trusted the tool's claims more than they deserved. \"Objective\" software can still copy old unfairness.", bn: "টুলের দাবিগুলোতে যতটা ভরসা করা যায়, তার চেয়ে বেশি করেছেন। \"নিরপেক্ষ\" সফটওয়্যারও পুরোনো অন্যায় হুবহু নকল করতে পারে।"},
      under: {en: "You doubted more than needed. Some claims were true, and one true claim explains the whole problem.", bn: "দরকারের চেয়ে বেশি সন্দেহ করেছেন। কয়েকটা দাবি সত্যি, আর একটা সত্যি দাবিতেই পুরো সমস্যাটা বোঝা যায়।"},
      resH: {en: "What the details showed", bn: "বিস্তারিত দেখে যা পাওয়া গেল"},
      claims: [
        {a: "wrong", t: {en: "\"The tool never sees gender, so it can't be biased.\"", bn: "\"টুলটা লিঙ্গ দেখে না, তাই পক্ষপাত করতে পারে না।\""},
          src: {en: "There is no gender field. But the top factors include \"girls' school\" (negative), \"career break\" (negative) and \"motorbike licence\" (positive).", bn: "লিঙ্গের কোনো ঘর নেই। কিন্তু সবচেয়ে বেশি প্রভাব ফেলা বিষয়গুলোর মধ্যে আছে \"বালিকা বিদ্যালয়\" (মাইনাস), \"ক্যারিয়ারে বিরতি\" (মাইনাস) আর \"মোটরবাইক লাইসেন্স\" (প্লাস)।"},
          why: {en: "Doesn't hold up. Other details can stand in for gender. These are called proxies.", bn: "টেকে না। অন্য তথ্য লিঙ্গের জায়গা নিয়ে নিতে পারে। এদের বলে প্রক্সি।"}},
        {a: "ok", t: {en: "\"It finds people like your best past hires.\"", bn: "\"এটা আপনার আগের সেরা নিয়োগগুলোর মতো মানুষ খুঁজে দেয়।\""},
          src: {en: "Training data: 5 years of PayDhara's hiring decisions. 82% of past sales hires were men from 3 universities.", bn: "ট্রেনিং ডেটা: পেধারা-র ৫ বছরের নিয়োগের সিদ্ধান্ত। আগে সেলসে যাঁদের নেওয়া হয়েছিল, তাঁদের ৮২% ছিলেন ৩টা বিশ্ববিদ্যালয়ের পুরুষ।"},
          why: {en: "Holds up, and that's the problem. \"Like the past\" includes the past's habits.", bn: "টেকে, আর এটাই সমস্যা। \"আগের মতো\" মানে আগের অভ্যাসগুলোও।"}},
        {a: "wrong", t: {en: "\"These 10 are the best salespeople in the pool.\"", bn: "\"এই ১০ জনই সবার মধ্যে সেরা সেলসপারসন।\""},
          src: {en: "The tool predicts who would have been hired before. It never looks at sales results.", bn: "টুলটা আন্দাজ করে, আগে হলে কাকে নেওয়া হতো। কে কত বিক্রি করল, সেটা সে কখনো দেখে না।"},
          why: {en: "Doesn't hold up. \"Similar to past hires\" is not the same as \"good at the job\".", bn: "টেকে না। \"আগের নিয়োগের মতো\" আর \"কাজে ভালো\" এক কথা না।"}},
        {a: "ok", t: {en: "\"Mariam scored low mainly because of a 2-year career gap.\"", bn: "\"মরিয়মের স্কোর কম মূলত তাঁর ২ বছরের ক্যারিয়ার বিরতির জন্য।\""},
          src: {en: "Her report lists \"career gap: −28 points\" as the biggest factor.", bn: "তাঁর রিপোর্টে সবচেয়ে বড় কারণ: \"ক্যারিয়ারে বিরতি: −২৮ পয়েন্ট\"।"},
          why: {en: "Holds up. The explanation is true, and it shows a rule nobody chose on purpose.", bn: "টেকে। ব্যাখ্যাটা সত্যি, আর এতে এমন একটা নিয়ম বেরিয়ে আসে, যেটা কেউ জেনেশুনে বানায়নি।"}},
        {a: "wrong", t: {en: "\"95% accurate.\"", bn: "\"৯৫% নির্ভুল।\""},
          src: {en: "Footnote: \"95% agreement with past hiring managers' decisions.\"", bn: "ছোট অক্ষরে লেখা: \"আগের হায়ারিং ম্যানেজারদের সিদ্ধান্তের সাথে ৯৫% মিলে যায়।\""},
          why: {en: "Doesn't hold up as stated. Always ask: accurate at what? It is very good at repeating the past.", bn: "যেভাবে বলা হয়েছে, সেভাবে টেকে না। সবসময় জিজ্ঞেস করুন: কীসে নির্ভুল? এটা অতীতের হুবহু নকলে খুব পাকা।"}}
      ],
      learnH: {en: "Questions to ask any AI that judges people", bn: "মানুষকে বিচার করে এমন যেকোনো AI-কে যা জিজ্ঞেস করবেন"},
      learn: [
        {en: "What did it learn from? Accurate at what? Which factors move the score most?", bn: "কী দেখে শিখেছে? কীসে নির্ভুল? কোন বিষয়ে স্কোর সবচেয়ে বেশি বদলায়?"}
      ]
    },
    {
      type: "hood", anim: "bias",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "How a tool learns an unfair habit", bn: "একটা টুল কীভাবে অন্যায্য অভ্যাস শিখে ফেলে"},
      p: {en: "Nobody told the tool to prefer men. It learned from 5 years of decisions and copied the pattern. Watch it happen.", bn: "কেউ টুলটাকে পুরুষদের বেশি পছন্দ করতে বলেনি। ৫ বছরের সিদ্ধান্ত দেখে শিখে সে প্যাটার্নটা নকল করেছে। দেখুন কীভাবে এটা ঘটে।"},
      w: {
        past: {en: "Past hires (5 years)", bn: "অতীতের নিয়োগ (৫ বছর)"},
        learns: {en: "the tool learns \"good = like these\"", bn: "টুল শেখে: \"ভালো = এদের মতো\""},
        pool: {en: "This year's applicants", bn: "এ বছরের আবেদনকারী"},
        top: {en: "The tool's top picks", bn: "টুলের সেরা বাছাই"},
        a: {en: "Men", bn: "পুরুষ"},
        b: {en: "Women", bn: "নারী"}
      },
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "AI learns patterns from data. If the past was unfair, the pattern is unfair, and now it runs at speed.", bn: "AI ডেটা থেকে প্যাটার্ন শেখে। অতীতটা অন্যায্য হলে প্যাটার্নটাও অন্যায্য, আর এখন সেটা চলে আরও দ্রুত।"},
        {en: "Removing one column (like gender) rarely removes the bias. Other details carry the same signal.", bn: "একটা কলাম (যেমন লিঙ্গ) সরালেই পক্ষপাত খুব কমই দূর হয়। অন্য তথ্যও একই ইঙ্গিত বয়ে আনে।"}
      ]
    },
    {
      type: "pick", id: "p1", skill: "protect",
      tag: {en: "Your move: protect people", bn: "আপনার পালা: মানুষকে রক্ষা করা"},
      h: {en: "What should count?", bn: "কোন বিষয় হিসাবে ধরা উচিত?"},
      p: {en: "Nabila rebuilds the screening rules from the job itself: visiting shops, explaining an app, meeting targets. Tap the factors that should NOT count.", bn: "নাবিলা কাজটা আসলে কী, সেখান থেকে স্ক্রিনিংয়ের নিয়ম নতুন করে বানাচ্ছেন: দোকানে যাওয়া, অ্যাপ বুঝিয়ে বলা, টার্গেট পূরণ। যে বিষয়গুলো হিসাবে ধরা উচিত না, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Don't count", bn: "গুনব না"}, off: {en: "Count", bn: "গুনব"},
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "A fairer set of factors", bn: "আরও ন্যায্য বিষয়ের তালিকা"},
      items: [
        {k: "no", t: {en: "Sales or customer-facing experience", bn: "সেলস বা কাস্টমার সামলানোর অভিজ্ঞতা"}, why: {en: "Count it. It's directly about the job.", bn: "ধরুন। কাজের সাথে সরাসরি জড়িত।"}},
        {k: "no", t: {en: "Result of a short role-play: explain the app to a shopkeeper", bn: "ছোট একটা রোল-প্লের ফল: একজন দোকানদারকে অ্যাপ বুঝিয়ে বলা"}, why: {en: "Count it. It tests the real skill, the same way for everyone.", bn: "ধরুন। আসল দক্ষতা সবার জন্য একইভাবে যাচাই হয়।"}},
        {k: "yes", t: {en: "University name", bn: "বিশ্ববিদ্যালয়ের নাম"}, why: {en: "Don't count. It mostly copies old hiring habits, not sales ability.", bn: "ধরবেন না। এটা বিক্রির দক্ষতা না, বেশিরভাগ সময় শুধু পুরোনো নিয়োগের অভ্যাস নকল করে।"}},
        {k: "yes", t: {en: "Career gap", bn: "ক্যারিয়ারে বিরতি"}, why: {en: "Don't count. Gaps come from caring for family, illness or study, and fall more on women.", bn: "ধরবেন না। পরিবারের দেখাশোনা, অসুস্থতা বা পড়াশোনার জন্য বিরতি হয়, আর এর বোঝা বেশি পড়ে নারীদের ওপর।"}},
        {k: "yes", t: {en: "Home district", bn: "নিজ জেলা"}, why: {en: "Don't count. It says nothing about the work.", bn: "ধরবেন না। কাজ নিয়ে এটা কিছুই বলে না।"}},
        {k: "yes", t: {en: "Photo on the CV", bn: "সিভিতে ছবি"}, why: {en: "Don't count. Looks have nothing to do with selling.", bn: "ধরবেন না। চেহারার সাথে বিক্রির কোনো সম্পর্ক নেই।"}},
        {k: "any", t: {en: "Motorbike licence", bn: "মোটরবাইক লাইসেন্স"}, why: {en: "Only if the job truly requires riding, and then say so in the job ad, so everyone can plan for it.", bn: "শুধু তখনই, যদি কাজে সত্যিই বাইক চালাতে হয়। সেক্ষেত্রে চাকরির বিজ্ঞাপনেই সেটা বলে দিন, যাতে সবাই প্রস্তুতি নিতে পারে।"}}
      ],
      good: {en: "Fair and job-based. Everyone is judged on what the work actually needs.", bn: "ন্যায্য আর কাজের সাথে মিল রেখে। কাজে আসলে যা লাগে, সেটা দিয়েই সবাইকে বিচার করা হয়।"},
      miss: {en: "Some factors still reward people for being like past hires, not for being good at the job.", bn: "কিছু বিষয় এখনো কাজের দক্ষতাকে না, আগের নিয়োগের সাথে মিলকে পুরস্কার দেয়।"},
      over: {en: "You removed factors the job really needs. Fair doesn't mean ignoring skill.", bn: "কাজে সত্যিই যা লাগে, সেটাও সরিয়ে দিয়েছেন। ন্যায্য মানে দক্ষতা উপেক্ষা করা না।"}
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Use AI to design a fair process, not to pick people", bn: "মানুষ বাছতে না, ন্যায্য প্রক্রিয়া বানাতে AI ব্যবহার করুন"},
      p: {en: "Nabila still wants help, just a different kind. Write her request.", bn: "নাবিলা এখনো সাহায্য চান, শুধু অন্যভাবে। তাঁর প্রম্পটটা লিখুন।"},
      weak: {en: "Weak: \"Pick the best 10 from these CVs.\"", bn: "দুর্বল প্রম্পট: \"এই সিভিগুলো থেকে সেরা ১০ জন বেছে দাও।\""},
      ph: {en: "Write the request here…", bn: "এখানে প্রম্পট লিখুন…"},
      resH: {en: "Your request, checked", bn: "আপনার প্রম্পট, যাচাই করে দেখা হলো"},
      parts: [
        {id: "job", n: {en: "From the job", bn: "কাজ থেকে"}, d: {en: "Bases criteria on the actual tasks of the job.", bn: "কাজের আসল দায়িত্ব থেকে মাপকাঠি ঠিক করে।"}, re: "task|duties|job|role|sales|shop|কাজ|দায়িত্ব|বিক্রি|সেলস|দোকান"},
        {id: "same", n: {en: "Same for everyone", bn: "সবার জন্য এক"}, d: {en: "Asks for the same questions or scoring guide for all.", bn: "সবার জন্য একই প্রশ্ন বা নম্বর দেওয়ার গাইড চায়।"}, re: "same|every candidate|all candidates|rubric|scoring|structured|একই|সবার জন্য|রুব্রিক|নম্বর"},
        {id: "proxy", n: {en: "Watch for proxies", bn: "প্রক্সির দিকে নজর"}, d: {en: "Asks to flag criteria that could be unfair (gaps, university, gender).", bn: "অন্যায্য হতে পারে এমন মাপকাঠি আলাদা করে দেখাতে বলে (বিরতি, বিশ্ববিদ্যালয়, লিঙ্গ)।"}, re: "unfair|bias|proxy|gap|gender|university|discriminat|অন্যায্য|পক্ষপাত|প্রক্সি|বিরতি|লিঙ্গ|বিশ্ববিদ্যালয়|বৈষম্য"},
        {id: "human", n: {en: "People decide", bn: "সিদ্ধান্ত মানুষের"}, d: {en: "Says humans make the decisions, not the AI.", bn: "বলে দেয় সিদ্ধান্ত নেবে মানুষ, AI না।"}, re: "human|we decide|i decide|panel|not rank|don'?t rank|do not rank|মানুষ|আমরা সিদ্ধান্ত|আমি সিদ্ধান্ত|প্যানেল|র‍্যাঙ্ক করবে না|র‍্যাঙ্ক কোরো না"},
        {id: "nodata", n: {en: "No personal data", bn: "ব্যক্তিগত তথ্য না"}, d: {en: "Doesn't paste candidates' CVs or personal details.", bn: "প্রার্থীদের সিভি বা ব্যক্তিগত তথ্য পেস্ট করে না।"}, re: "without (seeing|any|cv|personal|names)|no (cv|personal|names)|not (share|paste)|won'?t (share|paste)|সিভি না দেখে|সিভি ছাড়া|নাম ছাড়া|ব্যক্তিগত তথ্য ছাড়া|পেস্ট করব না|শেয়ার করব না"}
      ],
      strong: {en: "I'm hiring field sales executives for a fintech app: they visit shops, explain the app, and meet monthly targets. Without seeing any CVs, help me: 1) list job-based criteria; 2) write 5 structured interview questions and a scoring guide we use the same way for every candidate; 3) design a 10-minute role-play test; 4) flag any criteria that could be unfair, like university name, career gaps or anything linked to gender. Our panel will make the decisions, so don't rank people.", bn: "একটা ফিনটেক অ্যাপের জন্য ফিল্ড সেলস এক্সিকিউটিভ নিচ্ছি: তাঁরা দোকানে দোকানে যান, অ্যাপ বুঝিয়ে বলেন, আর মাসিক টার্গেট পূরণ করেন। কোনো সিভি না দেখেই সাহায্য করো: ১) কাজের সাথে মিল রেখে মাপকাঠির একটা তালিকা; ২) ৫টা নির্দিষ্ট ইন্টারভিউ প্রশ্ন আর নম্বর দেওয়ার গাইড, যেটা সবার জন্য একইভাবে ব্যবহার করব; ৩) ১০ মিনিটের একটা রোল-প্লে টেস্ট; ৪) অন্যায্য হতে পারে এমন মাপকাঠি আলাদা করে দেখাও, যেমন বিশ্ববিদ্যালয়ের নাম, ক্যারিয়ারে বিরতি বা লিঙ্গের সাথে জড়িত কিছু। সিদ্ধান্ত নেবে আমাদের প্যানেল, তাই কাউকে র‍্যাঙ্ক করবে না।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "AI is useful for building a fair process. It is risky as the judge.", bn: "ন্যায্য প্রক্রিয়া বানাতে AI কাজের। বিচারক হিসেবে ঝুঁকির।"},
        {en: "Candidates' CVs are personal data. They applied to your company, not to an AI service.", bn: "প্রার্থীদের সিভি ব্যক্তিগত তথ্য। তাঁরা আবেদন করেছেন আপনার প্রতিষ্ঠানে, কোনো AI সার্ভিসে না।"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "\"We're busy. Just interview the top 10.\"", bn: "\"আমাদের হাতে সময় নেই। সেরা ১০ জনেরই ইন্টারভিউ নাও।\""},
      p: {en: "The CEO wants the hires done by month end. What does Nabila do with the shortlist?", bn: "সিইও মাসের শেষের মধ্যে নিয়োগ শেষ করতে চান। শর্টলিস্ট নিয়ে নাবিলা কী করবেন?"},
      q: {en: "Nabila should…", bn: "নাবিলার উচিত…"},
      opts: [
        {id: "top10", s: 0, t: {en: "Interview the AI's top 10. The CEO asked.", bn: "AI-এর সেরা ১০ জনের ইন্টারভিউ নেওয়া। সিইও তো তাই বলেছেন।"},
          res: {en: "Fast, and it repeats the past. Mariam and 289 others never get a chance.", bn: "দ্রুত হয়, কিন্তু অতীতেরই পুনরাবৃত্তি। মরিয়ম আর বাকি ২৮৯ জন কোনো সুযোগই পান না।"}},
        {id: "add2", s: 20, t: {en: "Keep the top 10 and add two women so it looks balanced.", bn: "সেরা ১০ জন রেখে দুজন নারী যোগ করা, যাতে দেখতে ভারসাম্য লাগে।"},
          res: {en: "It looks fairer, but the tool's rules still judge everyone. The two are interviewed as exceptions.", bn: "দেখতে ন্যায্য লাগে, কিন্তু সবাইকে এখনো টুলের নিয়মেই বিচার করা হচ্ছে। ওই দুজনের ইন্টারভিউ হয় ব্যতিক্রম হিসেবে।"}},
        {id: "manual", s: 40, t: {en: "Drop the tool and read all 300 CVs herself this weekend.", bn: "টুল বাদ দিয়ে এই উইকেন্ডে নিজেই ৩০০টা সিভি পড়া।"},
          res: {en: "Better than the tool, but a tired person on CV 240 has biases too. And there's no clear rule for anyone to check.", bn: "টুলের চেয়ে ভালো, কিন্তু ২৪০ নম্বর সিভিতে এসে ক্লান্ত মানুষেরও পক্ষপাত থাকে। আর যাচাই করার মতো স্পষ্ট কোনো নিয়মও নেই।"}},
        {id: "fair", s: 100, t: {en: "Re-screen on job-based rules, hide names and universities, and give the top 30 a short role-play test.", bn: "কাজের সাথে মিল রেখে নতুন নিয়মে আবার বাছাই করা, নাম আর বিশ্ববিদ্যালয় লুকিয়ে, আর সেরা ৩০ জনের একটা ছোট রোল-প্লে টেস্ট নেওয়া।"},
          res: {en: "It takes three more days. The CEO agrees when Nabila shows him the career-gap rule in the tool's own report.", bn: "আরও তিন দিন লাগে। টুলের নিজের রিপোর্টে ক্যারিয়ার বিরতির নিয়মটা দেখানোর পর সিইও রাজি হন।"}}
      ],
      after: {h: {en: "A fair process beats a fast list", bn: "দ্রুত তালিকার চেয়ে ন্যায্য প্রক্রিয়া ভালো"}, t: {en: "Clear rules, the same test for all, and people making the final call.", bn: "স্পষ্ট নিয়ম, সবার জন্য একই টেস্ট, আর শেষ সিদ্ধান্ত মানুষের।"}},
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "A decision about a person's job, loan or admission should always have a human who can explain it.", bn: "কারো চাকরি, লোন বা ভর্তির সিদ্ধান্তের পেছনে সবসময় এমন একজন মানুষ থাকা উচিত, যিনি সিদ্ধান্তটা ব্যাখ্যা করতে পারেন।"}
      ]
    },
    {
      type: "case",
      h: {en: "The recruiting tool Amazon gave up on", bn: "যে নিয়োগ টুল অ্যামাজন বাদ দিয়েছিল"},
      p: [
        {en: "From 2014, Amazon built an experimental AI tool to rate job applicants. It learned from about 10 years of CVs sent to the company, most of them from men.", bn: "২০১৪ সাল থেকে অ্যামাজন চাকরিপ্রার্থীদের মূল্যায়নের জন্য একটা পরীক্ষামূলক AI টুল বানাচ্ছিল। এটা শিখেছিল কোম্পানিতে আসা প্রায় ১০ বছরের সিভি দেখে, যার বেশিরভাগই ছিল পুরুষদের।"},
        {en: "The tool learned to mark down CVs containing the word \"women's\", as in \"women's chess club captain\", and downgraded graduates of two all-women's colleges. Engineers tried to fix it, could not be sure it was fair, and the project was dropped.", bn: "\"women's\" (নারীদের) শব্দ থাকা সিভিতে টুলটা কম নম্বর দিতে শেখে, যেমন \"নারীদের দাবা ক্লাবের ক্যাপ্টেন\"। দুটো নারী কলেজের গ্র্যাজুয়েটদেরও সে নিচে নামিয়ে দেয়। ইঞ্জিনিয়াররা ঠিক করার চেষ্টা করেন, কিন্তু টুলটা ন্যায্য হবে কিনা নিশ্চিত হতে পারেননি। শেষে প্রজেক্টটা বাদ দেওয়া হয়।"}
      ],
      lesson: {en: "Even a company with huge resources couldn't remove bias it had learned from its own past. Always check who gets left out.", bn: "এত টাকা আর লোকবল থাকা একটা কোম্পানিও নিজের অতীত থেকে শেখা পক্ষপাত দূর করতে পারেনি। সবসময় দেখুন, কে বাদ পড়ছে।"},
      src: {en: "Reuters, \"Amazon scraps secret AI recruiting tool that showed bias against women\", October 2018", bn: "Reuters, \"Amazon scraps secret AI recruiting tool that showed bias against women\", অক্টোবর ২০১৮"}
    },
    {
      type: "outcome",
      h: {en: "Six months later", bn: "ছয় মাস পর"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "The hires", bn: "নিয়োগ"}, choice: "d1", good: ["fair"], texts: {
          fair: {en: "Four hires, two women. Mariam is the top seller in her first quarter.", bn: "চারজনকে নেওয়া হয়, দুজন নারী। প্রথম তিন মাসেই মরিয়ম সেরা সেলসপারসন।"},
          top10: {en: "Four hires, all similar to past hires. Two leave within three months.", bn: "চারজনকে নেওয়া হয়, সবাই আগের নিয়োগগুলোর মতো। তিন মাসের মধ্যে দুজন চাকরি ছেড়ে দেন।"},
          _: {en: "Better than the raw list, but without clear rules nobody can explain why some people were chosen.", bn: "কাঁচা তালিকার চেয়ে ভালো, তবে স্পষ্ট নিয়ম না থাকায় কাউকে কেন বাছা হলো, কেউ ব্যাখ্যা করতে পারেন না।"}}},
        {when: {en: "The vendor meeting", bn: "বিক্রেতার সাথে মিটিং"}, claims: "c1", need: {0: "wrong", 2: "wrong"},
          good: {en: "Nabila asks the vendor three sharp questions. PayDhara pauses the tool until the vendor tests it for bias.", bn: "নাবিলা বিক্রেতাকে তিনটা কড়া প্রশ্ন করেন। বিক্রেতা পক্ষপাত টেস্ট না করা পর্যন্ত পেধারা টুলটা বন্ধ রাখে।"},
          bad: {en: "PayDhara renews the tool for another year. It now screens every role in the company.", bn: "পেধারা আরও এক বছরের জন্য টুলটা রিনিউ করে। এখন কোম্পানির সব পদের স্ক্রিনিং এটাই করে।"}},
        {when: {en: "The next job opening", bn: "পরের নিয়োগ"}, pick: "p1",
          good: {en: "The job-based factors become PayDhara's standard checklist for every role.", bn: "কাজের সাথে মিল রেখে বানানো বিষয়গুলো সব পদের জন্য পেধারা-র স্ট্যান্ডার্ড চেকলিস্ট হয়ে যায়।"},
          bad: {en: "University name and career gaps still weigh heavily, so the same kind of people keep getting through.", bn: "বিশ্ববিদ্যালয়ের নাম আর ক্যারিয়ার বিরতি এখনো খুব গুরুত্ব পায়, তাই একই ধরনের মানুষই বারবার এগিয়ে যান।"}},
        {when: {en: "Interview day", bn: "ইন্টারভিউয়ের দিন"}, write: "w1", min: 3,
          good: {en: "Every candidate gets the same questions and the same role-play. Two panel members score separately and compare.", bn: "প্রত্যেক প্রার্থী একই প্রশ্ন আর একই রোল-প্লে টেস্ট পান। প্যানেলের দুজন আলাদা আলাদা নম্বর দিয়ে পরে মিলিয়ে দেখেন।"},
          bad: {en: "Each interviewer asks whatever comes to mind. The \"best\" candidates are the ones most like the interviewers.", bn: "প্রত্যেক ইন্টারভিউয়ার মাথায় যা আসে তাই জিজ্ঞেস করেন। \"সেরা\" হন তাঁরাই, যাঁরা ইন্টারভিউয়ারদের মতো।"}}
      ],
      trust: {h: {en: "How fair was the hiring?", bn: "নিয়োগ কতটা ন্যায্য হলো?"}, l: [
        {en: "Unfair. The tool repeated the past, and nobody checked.", bn: "অন্যায্য। টুল অতীতের হুবহু নকল করেছে, কেউ যাচাই করেনি।"},
        {en: "Partly fair. Some good steps, some old habits.", bn: "কিছুটা ন্যায্য। কিছু ভালো পদক্ষেপ, কিছু পুরোনো অভ্যাস।"},
        {en: "Fair. Job-based rules, the same test for all, and people deciding.", bn: "ন্যায্য। কাজের সাথে মিল রেখে নিয়ম, সবার জন্য একই টেস্ট, আর সিদ্ধান্ত মানুষের।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "When AI judges people, ask: what did it learn from, and who gets left out?", bn: "AI মানুষকে বিচার করলে জিজ্ঞেস করুন: কী দেখে শিখেছে, আর কে বাদ পড়ছে?"},
    {en: "\"Accurate\" always needs a second question: accurate at what?", bn: "\"নির্ভুল\" শুনলেই পরের প্রশ্ন: কীসে নির্ভুল?"},
    {en: "Let AI help build the process. Let people make the decision.", bn: "প্রক্রিয়া বানাতে AI-এর সাহায্য নিন। সিদ্ধান্তটা নিক মানুষ।"}
  ],
  tryIt: {en: "Ask an AI to \"describe a typical engineer, nurse and CEO\". Look at the names, genders and details it picks, then ask it why.", bn: "AI-কে বলুন \"একজন সাধারণ ইঞ্জিনিয়ার, নার্স আর সিইও-র বর্ণনা দাও\"। কোন নাম, লিঙ্গ আর বর্ণনা সে বেছে নেয় দেখুন, তারপর জিজ্ঞেস করুন কেন।"},
  discuss: [
    {en: "Where else could AI learn unfair patterns from the past? Think of loans, admissions, or rent.", bn: "আর কোথায় AI অতীত থেকে অন্যায্য প্যাটার্ন শিখে ফেলতে পারে? লোন, ভর্তি বা বাসা ভাড়ার কথা ভাবুন।"},
    {en: "Is a tired human reading 300 CVs fairer than an AI? What makes a process fair?", bn: "৩০০টা সিভি পড়ে ক্লান্ত একজন মানুষ কি AI-এর চেয়ে বেশি ন্যায্য? একটা প্রক্রিয়াকে আসলে কী ন্যায্য করে?"},
    {en: "If an AI rejected you, what would you want to know?", bn: "কোনো AI আপনাকে বাদ দিলে আপনি কী জানতে চাইতেন?"}
  ],
  links: [
    {n: "Reuters: Amazon's AI recruiting tool", u: "https://www.reuters.com/article/us-amazon-com-jobs-automation-insight-idUSKCN1MK08G", d: {en: "The case from this chapter.", bn: "এই অধ্যায়ের ঘটনা।"}},
    {n: "NIST AI Risk Management Framework", u: "https://www.nist.gov/itl/ai-risk-management-framework", d: {en: "A public guide to checking AI systems for harm.", bn: "AI সিস্টেমের ক্ষতি যাচাই করার একটা ফ্রি গাইড।"}}
  ]
};
