/* Chapter 16: Will AI take my job?
   Theme: AI and work. Split a job into tasks, choose skills, and show AI skills honestly.
   People are made up. The WEF figures, the Harvard/BCG study and the Klarna case are real. */
TBYT.chapters[16] = {
  title: {en: "Will AI take my job?", bn: "AI কি আমার চাকরি নিয়ে নেবে?"},
  mins: 11,
  screens: [
    {
      type: "scene",
      tag: {en: "Friday night · Dhaka", bn: "শুক্রবার রাত · ঢাকা"},
      h: {en: "Two friends, one job, two mistakes", bn: "দুই বন্ধু, একই চাকরি, দুই ভুল"},
      p: [
        {en: "Nabila finishes her BBA next month. She has an offer as a junior marketing executive. Her two older friends, Sabbir and Lamia, started the same job at different companies last year.", bn: "নাবিলা আগামী মাসে বিবিএ শেষ করবে। জুনিয়র মার্কেটিং এক্সিকিউটিভ পদে অফার পেয়েছে। তার দুই সিনিয়র বন্ধু সাব্বির আর লামিয়া গত বছর আলাদা দুটো কোম্পানিতে একই চাকরি শুরু করেছে।"}
      ],
      side: {type: "phone", app: "wa", name: {en: "Old friends 🎓", bn: "পুরনো বন্ধুরা 🎓"}, sub: {en: "Sabbir, Lamia, Nabila", bn: "সাব্বির, লামিয়া, নাবিলা"}, msgs: [
        {t: {en: "Sabbir: I don't touch AI. Feels like cheating. But my boss says I'm the slowest on the team 😩", bn: "সাব্বির: আমি AI ছুঁয়েও দেখি না। চিটিং মনে হয়। কিন্তু বস বলেন টিমে আমিই সবচেয়ে স্লো 😩"}, time: "9:41"},
        {t: {en: "Lamia: I use AI for everything! Last week it put fake market numbers in a client report and I didn't check. Got a warning letter 🙃", bn: "লামিয়া: আমি সব কাজেই AI ব্যবহার করি! গত সপ্তাহে ও একটা ক্লায়েন্ট রিপোর্টে বানানো মার্কেটের সংখ্যা দিয়ে দিয়েছে, আমি যাচাই করিনি। ওয়ার্নিং লেটার খেয়েছি 🙃"}, time: "9:43"},
        {t: {en: "Nabila: So… will AI take our jobs or not?? What should I even learn?", bn: "নাবিলা: তাহলে… AI কি আমাদের চাকরি খাবে, নাকি খাবে না?? আমি আসলে কী শিখব?"}, time: "9:44"}
      ]},
      p2: {en: "One friend avoids AI and falls behind. The other trusts it blindly and gets burned. Nabila wants a third way.", bn: "এক বন্ধু AI এড়িয়ে চলে পিছিয়ে পড়ছে। আরেকজন চোখ বুজে ভরসা করে বিপদে পড়েছে। নাবিলা তৃতীয় একটা পথ খুঁজছে।"},
      note: {en: "Nabila, Sabbir and Lamia are made up. The research in this chapter is real and cited.", bn: "নাবিলা, সাব্বির আর লামিয়া কাল্পনিক চরিত্র। এই অধ্যায়ের গবেষণাগুলো সত্যি, সোর্সসহ দেওয়া।"}
    },
    {
      type: "pick", id: "p1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "A job is a bundle of tasks", bn: "একটা চাকরি আসলে অনেকগুলো কাজের সমষ্টি"},
      p: {en: "AI rarely does a whole job. It does some tasks well and others badly. Here are tasks from Nabila's new job. Tap the ones where AI can help a lot.", bn: "AI খুব কমই পুরো একটা চাকরি করে ফেলে। কিছু কাজ ভালো পারে, কিছু খারাপ। নিচে নাবিলার নতুন চাকরির কিছু কাজ দেওয়া। যেগুলোতে AI অনেক সাহায্য করতে পারে, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "AI helps a lot", bn: "AI অনেক সাহায্য করে"}, off: {en: "Mostly me", bn: "মূলত আমি"},
      onIcon: "🤖", offIcon: "🧑",
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "Where AI fits in this job", bn: "এই চাকরিতে AI কোথায় খাপ খায়"},
      items: [
        {k: "yes", t: {en: "First drafts of 20 social media posts", bn: "২০টা সোশ্যাল মিডিয়া পোস্টের প্রথম ড্রাফট"}, why: {en: "AI helps a lot. Drafts are cheap to fix, and she edits every one.", bn: "AI অনেক সাহায্য করে। ড্রাফট ঠিক করা সহজ, আর প্রতিটা সে নিজে এডিট করে।"}},
        {k: "yes", t: {en: "Summarising a 40-page industry report she will also skim", bn: "৪০ পাতার একটা ইন্ডাস্ট্রি রিপোর্টের সামারি, যেটা সে নিজেও একবার চোখ বুলিয়ে নেবে"}, why: {en: "AI helps a lot, as long as she checks the key numbers in the report itself.", bn: "AI অনেক সাহায্য করে, যদি সে মূল সংখ্যাগুলো রিপোর্টের সাথে মিলিয়ে নেয়।"}},
        {k: "yes", t: {en: "Brainstorming 30 names for a campaign", bn: "একটা ক্যাম্পেইনের জন্য ৩০টা নাম ভাবা"}, why: {en: "AI helps a lot. Quantity is the point, and she picks.", bn: "AI অনেক সাহায্য করে। এখানে যত বেশি তত ভালো, আর বাছাই করে সে নিজেই।"}},
        {k: "yes", t: {en: "Turning meeting notes into a tidy email", bn: "মিটিংয়ের নোট থেকে গুছিয়ে ইমেইল লেখা"}, why: {en: "AI helps a lot, and she reads it before sending.", bn: "AI অনেক সাহায্য করে, আর পাঠানোর আগে সে পড়ে নেয়।"}},
        {k: "no", t: {en: "Market-size numbers for a client report", bn: "ক্লায়েন্ট রিপোর্টের জন্য মার্কেট সাইজের সংখ্যা"}, why: {en: "Mostly her. AI may invent figures, as Lamia found. Numbers must come from a source she can name.", bn: "মূলত তার কাজ। লামিয়ার বেলায় যেমন হয়েছে, AI সংখ্যা বানিয়ে দিতে পারে। সংখ্যা আসতে হবে এমন সোর্স থেকে, যার নাম সে বলতে পারে।"}},
        {k: "no", t: {en: "Understanding what the client is really worried about", bn: "ক্লায়েন্ট আসলে কী নিয়ে চিন্তিত, সেটা বোঝা"}, why: {en: "Mostly her. It comes from listening, follow-up questions and trust.", bn: "মূলত তার কাজ। এটা আসে মন দিয়ে শোনা, পরের প্রশ্ন করা আর ভরসা তৈরি থেকে।"}},
        {k: "no", t: {en: "Judging if a joke in an ad will offend customers in Sylhet or Rajshahi", bn: "বিজ্ঞাপনের কোনো জোক সিলেট বা রাজশাহীর মানুষের মনে আঘাত দেবে কিনা, সেটা বিচার করা"}, why: {en: "Mostly her and local people. AI knows little about local feelings.", bn: "মূলত তার আর ওই এলাকার মানুষের কাজ। স্থানীয় অনুভূতি নিয়ে AI কম জানে।"}},
        {k: "no", t: {en: "Deciding how to split the budget between Facebook and TV", bn: "বাজেট ফেসবুক আর টিভিতে কীভাবে ভাগ হবে, সেটা ঠিক করা"}, why: {en: "Mostly her and her manager. AI can list options, but the decision and the responsibility are theirs.", bn: "মূলত তার আর ম্যানেজারের কাজ। AI অপশনের তালিকা দিতে পারে, কিন্তু সিদ্ধান্ত আর দায় তাঁদেরই।"}}
      ],
      good: {en: "That's the split: AI for drafts, summaries and ideas; people for facts that leave the company, judgement and relationships.", bn: "এটাই ভাগ: ড্রাফট, সামারি আর আইডিয়ার জন্য AI; আর কোম্পানির বাইরে যাওয়া তথ্য, বিচার আর সম্পর্কের জন্য মানুষ।"},
      miss: {en: "You handed AI a task that needs facts or judgement. That's exactly where Lamia got burned.", bn: "আপনি AI-কে এমন কাজ দিয়েছেন, যেখানে সঠিক তথ্য বা বিচার লাগে। লামিয়া ঠিক এখানেই বিপদে পড়েছিল।"},
      over: {en: "You kept tasks AI could speed up. That's Sabbir's problem: careful, but slow.", bn: "যে কাজ AI দ্রুত করে দিতে পারত, সেটা আপনি নিজের কাছে রেখেছেন। এটাই সাব্বিরের সমস্যা: সাবধানী, কিন্তু স্লো।"}
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "The jagged edge of what AI can do", bn: "AI-এর ক্ষমতার এবড়োখেবড়ো সীমানা"},
      p: {en: "In 2023, Harvard researchers worked with Boston Consulting Group to test GPT-4 on 758 of its consultants. They gave them realistic tasks. Some tasks were inside what AI does well, one was just outside. The results were very different.", bn: "২০২৩ সালে হার্ভার্ডের গবেষকরা বোস্টন কনসাল্টিং গ্রুপের সাথে মিলে তাদের ৭৫৮ জন কনসালট্যান্টকে নিয়ে GPT-4 টেস্ট করেন। তাঁদের বাস্তব ধরনের কাজ দেওয়া হয়। কিছু কাজ ছিল AI যা ভালো পারে তার ভেতরে, একটা ছিল ঠিক বাইরে। ফলাফল ছিল একদম আলাদা।"},
      w: {
        toggles: [
          {id: "know", t: {en: "Know which side of the edge a task is on", bn: "কোন কাজ সীমানার কোন পাশে, সেটা জানা"}, on: false}
        ],
        nodes: [
          {t: {en: "Same people, same AI", bn: "একই মানুষ, একই AI"}, d: {en: "Consultants used GPT-4 on tasks like ideas for a new product, writing and analysis.", bn: "কনসালট্যান্টরা নতুন প্রোডাক্টের আইডিয়া, লেখা আর বিশ্লেষণের মতো কাজে GPT-4 ব্যবহার করেন।"}},
          {t: {en: "Inside the edge: a big boost", bn: "সীমানার ভেতরে: অনেক বেশি ভালো"}, d: {en: "With AI they finished about 12% more tasks, about 25% faster, with about 40% higher quality.", bn: "AI নিয়ে তাঁরা প্রায় ১২% বেশি কাজ শেষ করেন, প্রায় ২৫% দ্রুত, আর মান প্রায় ৪০% ভালো।"}, k: "good"},
          {t: {en: "Just outside the edge: worse answers", bn: "সীমানার ঠিক বাইরে: উত্তর আরও খারাপ"}, d: {en: "On a tricky business problem that looked similar, AI users were 19 percentage points less likely to get the right answer than those without AI.", bn: "দেখতে প্রায় একই রকম একটা জটিল বিজনেস সমস্যায়, যাঁরা AI ব্যবহার করেছেন তাঁদের ঠিক উত্তর পাওয়ার সম্ভাবনা AI ছাড়া কাজ করাদের চেয়ে ১৯ পার্সেন্টেজ পয়েন্ট কম ছিল।"}, k: "bad"},
          {t: {en: "Why? The edge is invisible", bn: "কেন? সীমানাটা চোখে দেখা যায় না"}, d: {en: "The AI sounded just as sure on the task it got wrong. Many people trusted it there, too.", bn: "যে কাজে AI ভুল করেছে, সেখানেও তাকে একই রকম আত্মবিশ্বাসী শোনাচ্ছিল। অনেকে সেখানেও ভরসা করেছেন।"}, k: "warn", unless: "know"},
          {t: {en: "Your edge: knowing your field", bn: "আপনার সুবিধা: নিজের বিষয়টা জানা"}, d: {en: "People who know their work can feel when an answer is off, and check before using it. That judgement is the skill AI can't replace.", bn: "যাঁরা নিজের কাজ ভালো জানেন, তাঁরা টের পান কোন উত্তরটা গোলমেলে, আর ব্যবহারের আগে যাচাই করে নেন। এই বিচারবুদ্ধিই সেই দক্ষতা, যার জায়গা AI নিতে পারে না।"}, k: "good", need: "know"}
        ],
        base: {en: "AI is not \"good\" or \"bad\" at your job. It is very good at some tasks and quietly bad at others that look the same.", bn: "আপনার চাকরিতে AI পুরোপুরি \"ভালো\" বা \"খারাপ\" না। কিছু কাজে দারুণ, আর দেখতে একই রকম অন্য কাজে চুপচাপ খারাপ।"},
        notes: [
          {id: "know", t: {en: "Deep knowledge of your field is what lets you use AI safely. It is not made useless by AI. It becomes more valuable.", bn: "নিজের বিষয়ের গভীর জ্ঞান থাকলেই আপনি নিরাপদে AI ব্যবহার করতে পারবেন। AI আসায় এই জ্ঞান অকেজো হয়ে যায় না, বরং আরও দামি হয়।"}}
        ]
      },
      real: {t: {en: "Consultants using AI did better on most tasks, but on one tricky task they were 19 percentage points less likely to be right than colleagues without AI.", bn: "AI ব্যবহার করা কনসালট্যান্টরা বেশিরভাগ কাজে ভালো করেছেন, কিন্তু একটা জটিল কাজে তাঁদের ঠিক উত্তর দেওয়ার সম্ভাবনা AI ছাড়া কাজ করা সহকর্মীদের চেয়ে ১৯ পার্সেন্টেজ পয়েন্ট কম ছিল।"}, src: {en: "Dell'Acqua, McFowland, Mollick, Lakhani and others, \"Navigating the Jagged Technological Frontier\", Harvard Business School working paper, September 2023", bn: "Dell'Acqua, McFowland, Mollick, Lakhani ও অন্যান্য, \"Navigating the Jagged Technological Frontier\", হার্ভার্ড বিজনেস স্কুল ওয়ার্কিং পেপার, সেপ্টেম্বর ২০২৩"}},
      learnH: {en: "What this means for Nabila", bn: "নাবিলার জন্য এর মানে কী"},
      learn: [
        {en: "Sabbir misses the boost inside the edge. Lamia falls off the edge without noticing. The goal is to use AI a lot, and to know where to stop and check.", bn: "সাব্বির সীমানার ভেতরের সুবিধাটা হারায়। লামিয়া টেরই পায় না কখন সীমানার বাইরে চলে গেছে। লক্ষ্য হলো AI প্রচুর ব্যবহার করা, আর কোথায় থেমে যাচাই করতে হবে সেটা জানা।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Check the scary posts", bn: "ভয় দেখানো পোস্টগুলো যাচাই করুন"},
      p: {en: "Nabila's feed is full of claims about AI and jobs. She finds the World Economic Forum's Future of Jobs Report 2025, which surveyed over 1,000 large employers in 55 economies. Check each claim against what it says.", bn: "নাবিলার ফিড AI আর চাকরি নিয়ে নানা দাবিতে ভরা। সে খুঁজে পায় ওয়ার্ল্ড ইকোনমিক ফোরামের Future of Jobs Report 2025, যেখানে ৫৫টা অর্থনীতির ১,০০০-এর বেশি বড় এমপ্লয়ারের জরিপ আছে। প্রতিটা দাবি রিপোর্টের সাথে মিলিয়ে দেখুন।"},
      task: {en: "Open each claim and compare it with the report.", bn: "প্রতিটা দাবি খুলুন, আর রিপোর্টের সাথে মেলান।"},
      openBtn: {en: "Compare", bn: "মেলান"},
      conf: false,
      opts: [{k: "ok", t: {en: "Supported", bn: "সমর্থিত"}}, {k: "wrong", t: {en: "Twists it", bn: "বিকৃত করেছে"}}, {k: "none", t: {en: "Not in the report", bn: "রিপোর্টে নেই"}}],
      mock: {type: "search", q: {en: "Future of Jobs Report 2025 WEF key findings", bn: "Future of Jobs Report 2025 WEF key findings"}, results: [
        {site: "weforum.org", date: {en: "8 Jan 2025", bn: "৮ জানু ২০২৫"}, title: {en: "Future of Jobs Report 2025: 78 million new job opportunities by 2030 but urgent upskilling needed", bn: "Future of Jobs Report 2025: 78 million new job opportunities by 2030 but urgent upskilling needed"}, snip: {en: "170 million new roles set to be created and 92 million displaced… nearly 40% of skills required on the job set to change…", bn: "১৭ কোটি নতুন পদ তৈরি হবে আর ৯ কোটি ২০ লাখ সরে যাবে… কাজের প্রায় ৪০% দক্ষতা বদলে যাবে…"}}
      ]},
      resH: {en: "What the report actually says", bn: "রিপোর্টে আসলে কী আছে"},
      claims: [
        {a: "wrong", t: {en: "\"AI will wipe out 92 million jobs by 2030. There will be fewer jobs for us.\"", bn: "\"২০৩০ সালের মধ্যে AI ৯ কোটি ২০ লাখ চাকরি খেয়ে ফেলবে। আমাদের জন্য চাকরি কমে যাবে।\""}, src: {en: "Report: employers expect 170 million roles created and 92 million displaced by 2030, a net gain of 78 million. The causes include many trends, not only AI.", bn: "রিপোর্ট: এমপ্লয়াররা আশা করেন, ২০৩০ সালের মধ্যে ১৭ কোটি পদ তৈরি হবে আর ৯ কোটি ২০ লাখ সরে যাবে। মানে নিট বাড়বে ৭ কোটি ৮০ লাখ। আর কারণ শুধু AI না, আরও অনেক কিছু।"}, why: {en: "Twists it. It quotes the scary half of a number and drops the other half.", bn: "বিকৃত। একটা সংখ্যার ভয়ের অর্ধেকটা নিয়েছে, বাকি অর্ধেক বাদ দিয়েছে।"}},
        {a: "ok", t: {en: "\"Around 40% of the skills used at work are expected to change by 2030.\"", bn: "\"২০৩০ সালের মধ্যে কাজে লাগা দক্ষতার প্রায় ৪০% বদলে যাবে বলে ধারণা করা হচ্ছে।\""}, src: {en: "Report: workers can expect 39% of their existing skills to be transformed or become outdated over 2025 to 2030.", bn: "রিপোর্ট: ২০২৫ থেকে ২০৩০ সালের মধ্যে কর্মীদের এখনকার দক্ষতার ৩৯% বদলে যাবে বা পুরোনো হয়ে যাবে।"}, why: {en: "Supported. Note it says \"expected\": these are employers' forecasts, not facts yet.", bn: "রিপোর্টে আছে। তবে \"ধারণা\" শব্দটা খেয়াল করুন: এগুলো এমপ্লয়ারদের আন্দাজ, এখনো ঘটে যাওয়া কিছু না।"}},
        {a: "ok", t: {en: "\"Graphic designers are now on the list of fast-declining jobs.\"", bn: "\"গ্রাফিক ডিজাইনাররা এখন দ্রুত কমতে থাকা চাকরির তালিকায়।\""}, src: {en: "Report: cashiers and administrative assistants are among the fastest-declining roles, \"now joined by graphic designers\".", bn: "রিপোর্ট: দ্রুত কমতে থাকা পদের মধ্যে ক্যাশিয়ার আর প্রশাসনিক সহকারী, \"আর এখন তাদের সাথে যোগ হয়েছে গ্রাফিক ডিজাইনার\"।"}, why: {en: "Supported. A useful warning for creative fields: design that's only production is at risk; design with judgement and client work less so.", bn: "রিপোর্টে আছে। ক্রিয়েটিভ পেশার জন্য কাজের একটা সতর্কবার্তা: শুধু বানিয়ে দেওয়ার ডিজাইন ঝুঁকিতে; যে ডিজাইনে বিচার আর ক্লায়েন্টের সাথে কাজ আছে, সেখানে ঝুঁকি কম।"}},
        {a: "none", t: {en: "\"AI will take 60% of jobs in Bangladesh by 2027.\"", bn: "\"২০২৭ সালের মধ্যে AI বাংলাদেশের ৬০% চাকরি নিয়ে নেবে।\""}, src: {en: "The report gives no such figure for Bangladesh. The post names no source.", bn: "রিপোর্টে বাংলাদেশের জন্য এমন কোনো সংখ্যা নেই। পোস্টে কোনো সোর্সের নামও নেই।"}, why: {en: "Not in the report. A precise number with no source is a reason to doubt, not to panic.", bn: "রিপোর্টে নেই। সোর্স ছাড়া একদম নিখুঁত সংখ্যা দেখলে সন্দেহ করুন, আতঙ্কিত হবেন না।"}},
        {a: "ok", t: {en: "\"Many employers plan to train their staff, but some also plan to cut jobs where AI can do the work.\"", bn: "\"অনেক এমপ্লয়ার কর্মীদের ট্রেনিং দেওয়ার প্ল্যান করছেন, তবে কেউ কেউ যেখানে AI কাজটা করতে পারে সেখানে কর্মী কমানোরও প্ল্যান করছেন।\""}, src: {en: "Report: 85% of employers plan to prioritise upskilling their workforce; 40% expect to reduce staff where AI can automate tasks.", bn: "রিপোর্ট: ৮৫% এমপ্লয়ার কর্মীদের দক্ষতা বাড়ানোকে অগ্রাধিকার দেওয়ার প্ল্যান করছেন; ৪০% আশা করছেন, যেখানে AI কাজ অটোমেট করতে পারে সেখানে কর্মী কমাবেন।"}, why: {en: "Supported. Both are true at once. The risk is real, and so is the opportunity to grow.", bn: "রিপোর্টে আছে। দুটোই একসাথে সত্যি। ঝুঁকিও সত্যি, বেড়ে ওঠার সুযোগও সত্যি।"}}
      ],
      learnH: {en: "Reading job forecasts", bn: "চাকরির পূর্বাভাস কীভাবে পড়বেন"},
      learn: [
        {en: "Look for both sides of a number: created and lost. And remember forecasts are guesses by employers, not certainties.", bn: "সংখ্যার দুই দিকই দেখুন: কত তৈরি হবে আর কত হারাবে। আর মনে রাখুন, পূর্বাভাস হলো এমপ্লয়ারদের আন্দাজ, নিশ্চিত কিছু না।"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "Nabila has evenings free for one year. What should she build?", bn: "নাবিলার সামনে এক বছরের ফাঁকা সন্ধ্যা। সে কী গড়ে তুলবে?"},
      p: {en: "She can't learn everything. Pick the plan that would make her hardest to replace and most useful with AI.", bn: "সে সব শিখতে পারবে না। এমন প্ল্যান বেছে নিন, যাতে তার জায়গা নেওয়া সবচেয়ে কঠিন হয়, আর AI হাতে থাকলে সে সবচেয়ে কাজের হয়।"},
      q: {en: "This year, Nabila should…", bn: "এ বছর নাবিলার উচিত…"},
      opts: [
        {id: "prompts", s: 30, t: {en: "Collect \"secret prompts\" from social media and sell herself as a prompt expert.", bn: "সোশ্যাল মিডিয়া থেকে \"সিক্রেট প্রম্পট\" জোগাড় করে নিজেকে প্রম্পট এক্সপার্ট হিসেবে দেখানো।"},
          res: {en: "Tricks change with every new model. Six months later most of them don't work, and she still can't judge a good campaign.", bn: "প্রতিটা নতুন মডেলের সাথে কৌশল বদলায়। ছয় মাস পর বেশিরভাগই আর কাজ করে না, আর ভালো ক্যাম্পেইন চেনার দক্ষতাও তার তৈরি হয়নি।"}},
        {id: "avoid", s: 20, t: {en: "Avoid AI and master the job the old way, like Sabbir.", bn: "সাব্বিরের মতো AI এড়িয়ে পুরোনো পদ্ধতিতে কাজটা ভালো করে শেখা।"},
          res: {en: "She becomes good, but slow. Colleagues who use AI well deliver twice as much and get the bigger projects.", bn: "সে দক্ষ হয়, কিন্তু স্লো। যে সহকর্মীরা ভালোভাবে AI ব্যবহার করেন, তাঁরা দ্বিগুণ কাজ করেন আর বড় প্রজেক্টগুলো পান।"}},
        {id: "tshape", s: 100, t: {en: "Get deep in her own field (customers, data, writing), use AI every day with checking, and practise the human skills: listening, explaining, judgement.", bn: "নিজের বিষয়ে গভীর হওয়া (কাস্টমার, ডেটা, লেখা), যাচাই করে প্রতিদিন AI ব্যবহার করা, আর মানুষের দক্ষতাগুলো চর্চা করা: শোনা, বোঝানো, বিচার করা।"},
          res: {en: "Within a year she's the person who can tell when the AI is wrong about their customers. Her manager gives her the client meetings.", bn: "এক বছরের মধ্যে সে এমন একজন হয়ে ওঠে, যে বুঝতে পারে কখন AI তাদের কাস্টমারদের নিয়ে ভুল বলছে। ম্যানেজার তাকে ক্লায়েন্ট মিটিংগুলোর দায়িত্ব দেন।"}},
        {id: "switch", s: 40, t: {en: "Drop marketing and learn to build AI models from scratch.", bn: "মার্কেটিং ছেড়ে শূন্য থেকে AI মডেল বানানো শেখা।"},
          res: {en: "It's a fine career for some, but a one-year switch with no background is hard. She loses her head start in a field she likes.", bn: "কারো কারো জন্য এটা ভালো ক্যারিয়ার, কিন্তু আগে কোনো জ্ঞান ছাড়া এক বছরে পুরো পথ বদলানো কঠিন। যে বিষয়টা তার পছন্দ, সেখানে এগিয়ে থাকার সুবিধাটা সে হারায়।"}}
      ],
      after: {h: {en: "Deep in your field, fluent with AI", bn: "নিজের বিষয়ে গভীর, AI-তে স্বচ্ছন্দ"}, t: {en: "The WEF report lists AI and big-data skills among the fastest growing, next to analytical thinking, resilience and leadership. You need both kinds.", bn: "WEF রিপোর্টে দ্রুত চাহিদা বাড়া দক্ষতার তালিকায় AI আর বিগ ডেটার পাশেই আছে বিশ্লেষণী চিন্তা, ধাক্কা সামলে ওঠার ক্ষমতা আর নেতৃত্ব। দুই ধরনেরই দরকার।"}},
      learnH: {en: "Good to know", bn: "জেনে রাখা ভালো"},
      learn: [
        {en: "Learning AI tools is not one course. It's a habit: try a new use each week, and keep the ones you can check.", bn: "AI টুল শেখা একবারের কোর্স না, এটা একটা অভ্যাস: প্রতি সপ্তাহে নতুন একটা ব্যবহার ট্রাই করুন, আর যেগুলো যাচাই করা যায় সেগুলো রেখে দিন।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Ask AI to help write an honest CV line", bn: "সৎ একটা সিভি লাইন লিখতে AI-এর সাহায্য নিন"},
      p: {en: "During her internship, Nabila used AI to draft social posts for a shop. She edited every post, and followers grew. Write her request so the AI makes it sound good without making it false.", bn: "ইন্টার্নশিপের সময় নাবিলা একটা দোকানের সোশ্যাল মিডিয়া পোস্টের ড্রাফট লিখতে AI ব্যবহার করেছিল। প্রতিটা পোস্ট সে এডিট করেছে, আর ফলোয়ার বেড়েছে। তার প্রম্পটটা এমনভাবে লিখুন, যাতে AI এটা ভালোভাবে বলে, কিন্তু মিথ্যা কিছু না বানায়।"},
      weak: {en: "Weak: \"Write my CV so I look like an AI expert.\"", bn: "দুর্বল প্রম্পট: \"আমার সিভি এমনভাবে লেখো যাতে আমাকে AI এক্সপার্ট মনে হয়।\""},
      ph: {en: "Write the request here…", bn: "এখানে প্রম্পট লিখুন…"},
      resH: {en: "Your request, checked", bn: "আপনার প্রম্পট, যাচাই করে দেখা হলো"},
      parts: [
        {id: "did", n: {en: "What she did", bn: "সে কী করেছে"}, d: {en: "Describes the real task: drafting posts for a shop.", bn: "আসল কাজটা বলে দেয়: দোকানের জন্য পোস্টের ড্রাফট।"}, re: "post|social|facebook|instagram|shop|intern|draft|content|পোস্ট|সোশ্যাল|ফেসবুক|দোকান|ইন্টার্ন|খসড়া|কনটেন্ট"},
        {id: "tool", n: {en: "The tool, named", bn: "টুলের নাম"}, d: {en: "Says she used an AI tool, honestly.", bn: "সোজাসুজি বলে যে সে একটা AI টুল ব্যবহার করেছে।"}, re: "\\bai\\b|chatgpt|gemini|claude|copilot|chatbot|tool|এআই|চ্যাটবট|টুল"},
        {id: "role", n: {en: "Her own part", bn: "তার নিজের অংশ"}, d: {en: "Says what she did herself: edited, checked facts, chose.", bn: "সে নিজে কী করেছে সেটা বলে: এডিট করা, তথ্য যাচাই, বাছাই।"}, re: "edit|check|review|chose|choose|select|fact|rewrote|approved|সম্পাদনা|যাচাই|পর্যালোচনা|বাছাই|বেছে|তথ্য|নতুন করে লিখ"},
        {id: "result", n: {en: "A real result", bn: "আসল ফলাফল"}, d: {en: "Gives a result with a number she can prove.", bn: "প্রমাণ দেওয়া যায় এমন সংখ্যাসহ ফলাফল দেয়।"}, re: "\\d|[০-৯]|percent|%|grew|growth|increase|follower|engagement|result|বেড়|বৃদ্ধি|ফলোয়ার|শতাংশ|ফলাফল"},
        {id: "honest", n: {en: "No exaggeration", bn: "বাড়িয়ে বলা না"}, d: {en: "Tells the AI not to exaggerate or invent.", bn: "AI-কে বাড়িয়ে বলতে বা বানিয়ে কিছু লিখতে মানা করে।"}, re: "don'?t (exaggerat|invent|make up|add|overstate|call me)|do not (exaggerat|invent|make up|add|overstate)|honest|only what|true|accurate|not an expert|অতিরঞ্জ|বানিয়ে|বাড়িয়ে|সৎ|শুধু যা|সত্য|বিশেষজ্ঞ বলবে না|সঠিক"}
      ],
      strong: {en: "Help me write one line for my CV. During my internship at a clothing shop, I used ChatGPT to draft about 15 Facebook posts a week. I edited every post, checked prices and offers, and chose which ones to publish. Followers grew by 18% in three months. Make it clear and strong, but don't exaggerate, don't add anything I didn't do, and don't call me an AI expert.", bn: "আমার সিভির জন্য একটা লাইন লিখে দাও। একটা কাপড়ের দোকানে ইন্টার্নশিপের সময় আমি ChatGPT দিয়ে সপ্তাহে প্রায় ১৫টা ফেসবুক পোস্টের ড্রাফট লিখতাম। প্রতিটা পোস্ট এডিট করেছি, দাম আর অফার যাচাই করেছি, আর কোনগুলো পোস্ট হবে সেটা বেছে দিয়েছি। তিন মাসে ফলোয়ার ১৮% বেড়েছে। লাইনটা পরিষ্কার আর জোরালো করো, কিন্তু বাড়িয়ে বলবে না, আমি যা করিনি তা যোগ করবে না, আর আমাকে AI এক্সপার্ট বলবে না।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "Interviewers ask \"Tell me more about this line.\" Every word must be something she can explain.", bn: "ইন্টারভিউতে জিজ্ঞেস করা হবে, \"এই লাইনটা নিয়ে আরেকটু বলুন।\" প্রতিটা শব্দ এমন হতে হবে, যেটা সে ব্যাখ্যা করতে পারে।"},
        {en: "\"Used AI and checked it\" is a strong skill. Hiding AI, or pretending to be an expert, both backfire.", bn: "\"AI ব্যবহার করেছি, আর যাচাই করেছি\" একটা জোরালো দক্ষতা। AI-এর কথা লুকানো, বা এক্সপার্ট সাজা, দুটোতেই উল্টো ফল হয়।"}
      ]
    },
    {
      type: "case",
      h: {en: "The company that went \"AI first\", then hired people again", bn: "যে কোম্পানি \"আগে AI\" নীতি নিয়েছিল, তারপর আবার মানুষ নিয়োগ দেয়"},
      p: [
        {en: "In February 2024, the Swedish payments company Klarna said its new AI assistant had handled most of its customer service chats in its first month, about 2.3 million conversations, doing the work of about 700 agents. It had stopped most hiring, and its staff numbers fell, mostly by not replacing people who left.", bn: "২০২৪ সালের ফেব্রুয়ারিতে সুইডিশ পেমেন্ট কোম্পানি ক্লার্না জানায়, তাদের নতুন AI অ্যাসিস্ট্যান্ট প্রথম মাসেই কাস্টমার সার্ভিসের বেশিরভাগ চ্যাট সামলেছে, প্রায় ২৩ লাখ কথোপকথন, যা প্রায় ৭০০ এজেন্টের কাজের সমান। তারা বেশিরভাগ নিয়োগ বন্ধ রেখেছিল। কর্মী কমেছিল মূলত চলে যাওয়াদের জায়গায় নতুন লোক না নেওয়ায়।"},
        {en: "In May 2025, its chief executive, Sebastian Siemiatkowski, told Bloomberg that AI support was cheaper but gave \"lower quality\". Klarna began hiring human agents again, so that \"there will always be a human if you want\".", bn: "২০২৫ সালের মে মাসে এর সিইও সেবাস্টিয়ান সিমিয়াটকোস্কি ব্লুমবার্গকে বলেন, AI সার্ভিস সস্তা হলেও \"কম মানের\"। ক্লার্না আবার মানুষ এজেন্ট নিয়োগ শুরু করে, যাতে \"আপনি চাইলে সবসময় একজন মানুষ পান\"।"}
      ],
      lesson: {en: "AI changes jobs, but quality, trust and judgement still need people. The safest worker is the one who makes AI's work better.", bn: "AI চাকরি বদলে দেয়, কিন্তু মান, ভরসা আর বিচারের জন্য এখনো মানুষ লাগে। সবচেয়ে নিরাপদ সেই কর্মী, যিনি AI-এর কাজকে আরও ভালো করে তোলেন।"},
      src: {en: "Klarna press release, February 2024; Bloomberg interview, May 2025, as reported by Entrepreneur", bn: "ক্লার্নার প্রেস রিলিজ, ফেব্রুয়ারি ২০২৪; ব্লুমবার্গ সাক্ষাৎকার, মে ২০২৫, Entrepreneur-এর রিপোর্ট অনুযায়ী"}
    },
    {
      type: "outcome",
      h: {en: "One year later", bn: "এক বছর পর"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "At work", bn: "অফিসে"}, pick: "p1",
          good: {en: "Nabila drafts with AI and owns the facts and the client. She is fast and trusted.", bn: "নাবিলা AI দিয়ে ড্রাফট করে, আর তথ্য ও ক্লায়েন্টের দায়িত্ব নিজের হাতে রাখে। সে দ্রুতও, ভরসারও।"},
          bad: {en: "Nabila either crawls like Sabbir or slips like Lamia. Her first review says \"needs better judgement about tools\".", bn: "নাবিলা হয় সাব্বিরের মতো স্লো, নয়তো লামিয়ার মতো ভুল করে। প্রথম অ্যাপ্রেইজালে লেখা হয়, \"টুল ব্যবহারে আরও বিচারবুদ্ধি দরকার\"।"}},
        {when: {en: "In the news", bn: "খবরে"}, claims: "c1", need: {0: "wrong", 3: "none"},
          good: {en: "When a viral post says \"AI will take 60% of jobs\", Nabila checks the source and calms her worried younger brother.", bn: "একটা ভাইরাল পোস্ট বলে \"AI ৬০% চাকরি খেয়ে ফেলবে\"। নাবিলা সোর্স যাচাই করে, আর তার দুশ্চিন্তায় থাকা ছোট ভাইকে শান্ত করে।"},
          bad: {en: "Scared by viral numbers, Nabila nearly drops a field she's good at.", bn: "ভাইরাল সংখ্যা দেখে ভয় পেয়ে নাবিলা যে বিষয়ে সে দক্ষ, সেটাই প্রায় ছেড়ে দিচ্ছিল।"}},
        {when: {en: "Her year of learning", bn: "শেখার বছর"}, choice: "d1", good: ["tshape"], texts: {
          tshape: {en: "She leads her first client pitch. She used AI for the research drafts and her own judgement for the plan.", bn: "সে তার প্রথম ক্লায়েন্ট পিচে নেতৃত্ব দেয়। রিসার্চের ড্রাফটে AI, আর প্ল্যানে নিজের বিচারবুদ্ধি।"},
          prompts: {en: "Her prompt collection is out of date. She's still the junior on the team.", bn: "তার জমানো প্রম্পটগুলো পুরোনো হয়ে গেছে। টিমে সে এখনো জুনিয়রই।"},
          switch: {en: "Halfway through an AI coding course, she misses marketing, and has fallen behind there.", bn: "AI কোডিং কোর্সের মাঝপথে এসে সে মার্কেটিং মিস করে, আর সেখানেও পিছিয়ে পড়েছে।"},
          _: {en: "She's careful and skilled, but slower than everyone else. The big projects go to others.", bn: "সে সাবধানী আর দক্ষ, কিন্তু সবার চেয়ে স্লো। বড় প্রজেক্টগুলো অন্যরা পায়।"}}},
        {when: {en: "Job interview", bn: "চাকরির ইন্টারভিউ"}, write: "w1", min: 3,
          good: {en: "Asked about her CV line, she explains exactly what she did with AI and what she checked. The interviewer is impressed.", bn: "সিভির লাইনটা নিয়ে জিজ্ঞেস করলে সে ঠিক কী AI দিয়ে করেছে আর কী যাচাই করেছে, বুঝিয়ে বলে। ইন্টারভিউয়ার মুগ্ধ।"},
          bad: {en: "Her CV says \"AI expert\". One follow-up question, and the room goes quiet.", bn: "তার সিভিতে লেখা \"AI এক্সপার্ট\"। একটা পাল্টা প্রশ্নেই রুম চুপ।"}}
      ],
      trust: {h: {en: "How ready is Nabila for work with AI?", bn: "AI নিয়ে কাজের জন্য নাবিলা কতটা প্রস্তুত?"}, l: [
        {en: "Not ready. She's driven by fear or by hype.", bn: "প্রস্তুত না। সে চলছে ভয় বা হুজুগে।"},
        {en: "Getting there. Some good habits, some blind spots.", bn: "এগোচ্ছে। কিছু ভালো অভ্যাস, কিছু অন্ধ জায়গা।"},
        {en: "Ready. Deep in her field, fast with AI, honest about both.", bn: "প্রস্তুত। নিজের বিষয়ে গভীর, AI-তে দ্রুত, আর দুটো নিয়েই সৎ।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Think in tasks, not jobs: let AI speed up drafts and ideas, and keep facts, judgement and people for yourself.", bn: "পুরো চাকরি না, আলাদা আলাদা কাজ ধরে ভাবুন: ড্রাফট আর আইডিয়ায় AI দিয়ে গতি বাড়ান; তথ্য, বিচার আর মানুষের দিকটা নিজের হাতে রাখুন।"},
    {en: "Check job-loss headlines against the original report. Look for both sides of the number.", bn: "চাকরি হারানোর শিরোনাম আসল রিপোর্টের সাথে মিলিয়ে দেখুন। সংখ্যার দুই দিকই দেখুন।"},
    {en: "Be honest about AI on your CV: what you did, what the tool did, what you checked.", bn: "সিভিতে AI নিয়ে সৎ থাকুন: আপনি কী করেছেন, টুল কী করেছে, আর আপনি কী যাচাই করেছেন।"}
  ],
  tryIt: {en: "List ten tasks from your study or job. Mark each one: AI helps a lot, AI helps a little, or only me. Try AI on one task from the first group this week.", bn: "আপনার পড়াশোনা বা চাকরির দশটা কাজের তালিকা করুন। প্রতিটার পাশে লিখুন: AI অনেক সাহায্য করে, অল্প সাহায্য করে, নাকি শুধু আমি। এই সপ্তাহে প্রথম দলের একটা কাজে AI ট্রাই করুন।"},
  discuss: [
    {en: "Which tasks in your field are \"inside the edge\" for AI, and which only look like they are?", bn: "আপনার বিষয়ের কোন কাজগুলো AI-এর \"সীমানার ভেতরে\", আর কোনগুলো শুধু দেখতে সেরকম?"},
    {en: "Is using AI for a CV or assignment honest? Where is the line?", bn: "সিভি বা অ্যাসাইনমেন্টে AI ব্যবহার করা কি সৎ? সীমাটা কোথায়?"},
    {en: "What should universities in Bangladesh change so graduates are ready for work with AI?", bn: "গ্র্যাজুয়েটরা যাতে AI নিয়ে কাজের জন্য প্রস্তুত থাকে, সেজন্য বাংলাদেশের বিশ্ববিদ্যালয়গুলোতে কী বদলানো উচিত?"}
  ],
  links: [
    {n: "World Economic Forum: Future of Jobs 2025", u: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/", d: {en: "The report from this chapter.", bn: "এই অধ্যায়ের রিপোর্ট।"}},
    {n: "freeCodeCamp", u: "https://www.freecodecamp.org/", d: {en: "Free courses to learn new skills.", bn: "নতুন দক্ষতা শেখার ফ্রি কোর্স।"}}
  ]
};
