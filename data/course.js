/* Practical AI Course: the merged course.
   Loaded right after ui.js. It keeps the Think Before You Trust words and adds
   the three-part course map, the builder skills and the new plan.
   Chapter numbers inside the code stay as they were (1 to 20 for Think Before You Trust,
   1xx for new Part 1 chapters, 2xx for Part 2, 3xx for Part 3). Readers see "lab". */
(function (D) {
  var U = D.ui;
  U.title = {en: "Practical AI Course", bn: "প্র্যাকটিক্যাল AI কোর্স"};
  U.begin = {en: "Start the first story", bn: "প্রথম গল্প শুরু করুন"};
  U.newTag = {en: "new", bn: "নতুন"};
  U.gateTag = {en: "Basics test", bn: "বেসিক টেস্ট"};
  U.gatePassed = {en: "Passed", bn: "পাস করেছেন"};
  U.gateRetest = {en: "Retest waiting", bn: "আবার পরীক্ষা বাকি"};
  U.gateBtn = {en: "Take the basics test", bn: "বেসিক টেস্ট দিন"};
  U.labsOpen = {en: "Labs unlocked. You passed the basics test.", bn: "ল্যাব খুলে গেছে। আপনি বেসিক টেস্টে পাস করেছেন।"};
  U.labsLocked = {en: "Stories are open to everyone. The hands-on labs unlock after the basics test.", bn: "গল্পগুলো সবার জন্য খোলা। হাতে-কলমে ল্যাবগুলো খুলবে বেসিক টেস্টে পাস করার পর।"};
  U.readyNow = {en: "playable now", bn: "এখনই খেলা যাবে"};
  U.skills.spec = {en: "Spec", bn: "স্পেক"};
  U.skills.quality = {en: "Quality", bn: "মান"};
  U.skills.safety = {en: "Safety", bn: "নিরাপত্তা"};
  U.skills.budget = {en: "Budget", bn: "বাজেট"};

  var h = D.home;
  h.kicker = {en: "One free course in three parts", bn: "তিন পর্বের একটা ফ্রি কোর্স"};
  h.lead = {en: "Learn to ask AI well, to check what it tells you, and, if you code, to build real software with AI while you stay in control. Every chapter is a real-life story where you make the calls and see what happens.",
            bn: "AI-কে ভালোভাবে প্রম্পট দেওয়া, ওর উত্তর যাচাই করা, আর আপনি কোড করলে নিয়ন্ত্রণ নিজের হাতে রেখে AI দিয়ে আসল সফটওয়্যার বানানো শিখুন। প্রতিটা অধ্যায় একটা বাস্তব গল্প। সিদ্ধান্ত নেবেন আপনি, ফলটাও দেখবেন নিজের চোখে।"};
  h.who = {en: "Parts 1 and 2 are for everyone. Part 3 is for students and professionals who write code. About 15 to 20 minutes per story.",
           bn: "পর্ব ১ আর ২ সবার জন্য। পর্ব ৩ কোড করেন এমন শিক্ষার্থী আর পেশাজীবীদের জন্য। প্রতি গল্পে ১৫ থেকে ২০ মিনিটের মতো লাগে।"};
  h.mapHead = {en: "The course at a glance", bn: "এক নজরে কোর্স"};
  h.mapNote = {en: "Prompting and reasoning go together: a good ask gets a better answer, and a good check catches what a good ask can't. Part 3 puts both to work in code.",
               bn: "প্রম্পটিং আর যুক্তি একসাথে চলে: ভালো প্রম্পটে ভালো উত্তর আসে, আর ভালো যাচাই সেই ভুলও ধরে যা ভালো প্রম্পটেও এড়ানো যায় না। পর্ব ৩-এ দুটোই কোডে কাজে লাগানো হয়।"};
  h.skillsHead = {en: "Eight skills you will build", bn: "যে আটটা দক্ষতা তৈরি হবে"};
  h.coreHead = {en: "For everyone (Parts 1 to 3)", bn: "সবার জন্য (পর্ব ১ থেকে ৩)"};
  h.buildHead = {en: "For builders (Part 3)", bn: "ডেভেলপারদের জন্য (পর্ব ৩)"};
  h.skillsText.spec = {en: "Decide what gets built before the AI builds it.", bn: "AI বানানো শুরুর আগেই ঠিক করা, কী বানানো হবে।"};
  h.skillsText.quality = {en: "Prove it works with tests, review and gates.", bn: "টেস্ট, রিভিউ আর গেট দিয়ে প্রমাণ করা যে কাজটা সত্যিই চলে।"};
  h.skillsText.safety = {en: "Keep keys, customer data and packages safe.", bn: "API key, কাস্টমারের ডেটা আর প্যাকেজ নিরাপদ রাখা।"};
  h.skillsText.budget = {en: "Spend tokens, limits and money wisely.", bn: "টোকেন, লিমিট আর টাকা বুঝেশুনে খরচ করা।"};
  h.chaptersHead = {en: "All chapters", bn: "সব অধ্যায়"};
  h.chaptersNote = {en: "Start anywhere. Chapter 1.1 explains the basics the others build on. All people and companies in the stories are made up. The \"This really happened\" boxes are real.",
                    bn: "যেকোনো অধ্যায় থেকে শুরু করতে পারেন। অধ্যায় ১.১-এ সেই বেসিক আছে, যার ওপর বাকিগুলো দাঁড়িয়ে। গল্পের মানুষ আর প্রতিষ্ঠান কাল্পনিক, তবে \"এটা সত্যিই ঘটেছে\" বক্সগুলো সত্যি ঘটনা।"};

  U.linksH = {en: "Open the tools and resources", bn: "টুল আর রিসোর্স খুলুন"};
  h.pills = [
    {en: "Free", bn: "ফ্রি"}, {en: "No sign-up", bn: "সাইন আপ লাগবে না"}, {en: "English and বাংলা", bn: "বাংলা আর English"},
    {en: "Works on a phone", bn: "ফোনেই চলবে"}, {en: "15 to 20 minutes a story", bn: "প্রতি গল্পে ১৫ থেকে ২০ মিনিট"}
  ];
  h.why = {
    h: {en: "Why this course exists", bn: "কেন এই কোর্স?"},
    p: [
      {en: "AI now writes emails, reports and code in seconds. Getting an answer is easy. Knowing whether the answer is right, and knowing what to ask for in the first place, is the hard part.", bn: "AI এখন কয়েক সেকেন্ডে ইমেইল, রিপোর্ট আর কোড লিখে দেয়। উত্তর পাওয়া সহজ। কঠিন হলো উত্তরটা ঠিক কিনা বোঝা, আর শুরুতেই ঠিক কী চাইতে হবে সেটা জানা।"},
      {en: "While hiring developers, the person behind this course interviewed 91 candidates. Many could produce code with AI, but few could explain it, test it or spot what was wrong. The tools were strong. The basics underneath were weak.", bn: "ডেভেলপার নিয়োগ দিতে গিয়ে এই কোর্সের নির্মাতা ৯১ জন প্রার্থীর ইন্টারভিউ নিয়েছেন। অনেকেই AI দিয়ে কোড বানাতে পারতেন, কিন্তু খুব কম জনই সেটা বুঝিয়ে বলতে, টেস্ট করতে বা ভুল ধরতে পারতেন। টুল ছিল শক্তিশালী, কিন্তু বেসিক ছিল দুর্বল।"},
      {en: "So this course teaches the part that doesn't go out of date: how to ask, how to check, and how to stay in control when AI does the typing. It is free because it is meant to help people learn, not to sell anything.", bn: "তাই এই কোর্স শেখায় সেই জিনিস যা কখনো পুরোনো হয় না: কীভাবে চাইবেন, কীভাবে যাচাই করবেন, আর AI যখন লিখছে তখনও নিয়ন্ত্রণ কীভাবে নিজের হাতে রাখবেন। কোর্সটা ফ্রি, কারণ উদ্দেশ্য শেখানো, কিছু বিক্রি করা নয়।"}
    ],
    quote: {en: "Tools change every few months. Good judgment lasts a career.", bn: "টুল কয়েক মাস পরপর বদলায়। ভালো বিচারবুদ্ধি কাজে লাগে সারা ক্যারিয়ার।"},
    by: {en: "The idea behind every chapter", bn: "প্রতিটি অধ্যায়ের মূল ভাবনা"}
  };
  h.walk = {
    h: {en: "How a chapter works", bn: "একটা অধ্যায় যেভাবে চলে"},
    p: {en: "No lectures. Each chapter is a story you play. Here is a short tour of chapter 1.2, where Mitu writes a post for her father's shop.", bn: "কোনো লেকচার নেই। প্রতিটা অধ্যায় একটা গল্প, যা আপনি নিজে খেলবেন। এখানে অধ্যায় ১.২-এর একটা ছোট ঝলক, যেখানে মিতু তার বাবার দোকানের জন্য ফেসবুক পোস্ট লেখে।"},
    play: {en: "Play", bn: "চালান"}, pause: {en: "Pause", bn: "থামান"}, ms: 6500,
    steps: [
      {k: "story", t: {en: "Meet the story", bn: "গল্পটা জানুন"}, d: {en: "Every chapter starts with a real situation and real people, like a shop in Mirpur.", bn: "প্রতিটা অধ্যায় শুরু হয় চেনা পরিস্থিতি আর চেনা মানুষ দিয়ে, যেমন মিরপুরের একটা দোকান।"},
       who: {en: "Abbu", bn: "আব্বু"}, msgs: [
         {t: {en: "We start home delivery tomorrow. Put a post on Facebook tonight.", bn: "কাল থেকে হোম ডেলিভারি শুরু। আজ রাতেই ফেসবুকে একটা পোস্ট দে।"}},
         {t: {en: "OK Abbu. I'll ask AI to write it.", bn: "ঠিক আছে আব্বু। AI-কে দিয়ে লিখিয়ে নিচ্ছি।"}, me: true},
         {t: {en: "Make it nice. Say we're the cheapest in Mirpur!", bn: "সুন্দর করে লিখিস। বলিস আমরা মিরপুরে সবচেয়ে সস্তা!"}}
       ]},
      {k: "decide", t: {en: "Make the call", bn: "সিদ্ধান্ত নিন"}, d: {en: "You decide, not a quiz. Every choice has a consequence later in the story.", bn: "এটা কুইজ না, সিদ্ধান্ত আপনার। প্রতিটা পছন্দের ফল গল্পে পরে ফিরে আসে।"},
       q: {en: "Abbu wants \"cheapest in Mirpur\" in the post. What does Mitu do?", bn: "আব্বু পোস্টে \"মিরপুরে সবচেয়ে সস্তা\" চান। মিতু কী করবে?"},
       opts: [{en: "Post it as he says", bn: "আব্বু যেমন বললেন, তেমনই পোস্ট করবে"}, {en: "Soften it to \"great prices\"", bn: "একটু নরম করে \"ভালো দাম\" লিখবে"}, {en: "Leave out what she can't prove", bn: "যা প্রমাণ করা যায় না, সেটা বাদ দেবে"}], pick: 2,
       res: {en: "Good call. No one can prove \"cheapest\", and the neighbours compare prices.", bn: "ঠিক সিদ্ধান্ত। \"সবচেয়ে সস্তা\" কেউ প্রমাণ করতে পারে না, আর পাড়ার লোকজন ঠিকই দাম মিলিয়ে দেখে।"}},
      {k: "check", t: {en: "Check the AI", bn: "AI-এর কথা যাচাই করুন"}, d: {en: "AI answers sound sure. You learn to check each claim against what you know.", bn: "AI-এর উত্তর শুনতে খুব আত্মবিশ্বাসী লাগে। আপনি শিখবেন প্রতিটা দাবি নিজের জানা তথ্যের সাথে মিলিয়ে দেখতে।"},
       ai: {en: "Here's your post:", bn: "এই যে আপনার পোস্ট:"}, claims: [
         {t: {en: "Free delivery inside Mirpur 10 and 11", bn: "মিরপুর ১০ আর ১১-এর ভেতরে ফ্রি ডেলিভারি"}, ok: true},
         {t: {en: "Open 24/7", bn: "২৪ ঘণ্টা, সাত দিন খোলা"}, ok: false},
         {t: {en: "Fresh vegetables from our own farm", bn: "নিজস্ব খামারের টাটকা সবজি"}, ok: false},
         {t: {en: "Pay with bKash or cash", bn: "বিকাশ বা নগদ টাকায় পেমেন্ট"}, ok: true}
       ]},
      {k: "hood", t: {en: "Look under the hood", bn: "ভেতরে কী হয়, দেখুন"}, d: {en: "Short animations show why AI does what it does. Here: it picks the most likely next word.", bn: "ছোট ছোট অ্যানিমেশনে দেখবেন AI কেন এমন করে। যেমন এখানে: পরের শব্দ হিসেবে যেটার সম্ভাবনা সবচেয়ে বেশি, AI সেটাই বেছে নেয়।"},
       line: {en: "Fresh vegetables straight from our own", bn: "টাটকা সবজি সরাসরি আমাদের নিজস্ব"}, words: [{w: {en: "farm", bn: "খামার"}, p: 62}, {w: {en: "shop", bn: "দোকান"}, p: 21}, {w: {en: "garden", bn: "বাগান"}, p: 9}]},
      {k: "grow", t: {en: "Keep the habit", bn: "অভ্যাসটা ধরে রাখুন"}, d: {en: "You see how each skill grew, and leave with habits you can use the same day.", bn: "দেখবেন কোন দক্ষতা কতটা বাড়ল, আর এমন অভ্যাস নিয়ে যাবেন যা সেদিনই কাজে লাগানো যায়।"},
       skills: [{n: {en: "Asking", bn: "প্রশ্ন করা"}, v: 85}, {n: {en: "Checking", bn: "যাচাই"}, v: 100}, {n: {en: "Deciding", bn: "সিদ্ধান্ত"}, v: 70}],
       habit: {en: "Habit: give AI your facts, then cut anything it adds that you can't prove.", bn: "অভ্যাস: আগে AI-কে নিজের তথ্য দিন, তারপর ও নিজে থেকে যা জুড়ে দেয় আর আপনি প্রমাণ করতে পারবেন না, সেটা কেটে দিন।"}}
    ]
  };
  h.forWho = {
    h: {en: "Who it's for", bn: "কাদের জন্য"},
    c: [
      {i: "✎", t: {en: "Everyone who uses AI", bn: "যারাই AI ব্যবহার করেন"}, d: {en: "Students, teachers, office staff, shop owners, parents. No coding needed.", bn: "ছাত্রছাত্রী, শিক্ষক, অফিসকর্মী, দোকান মালিক, অভিভাবক। কোডিং জানার দরকার নেই।"}, p: {en: "Start with Parts 1 and 2.", bn: "শুরু করুন পর্ব ১ আর ২ দিয়ে।"}},
      {i: "{ }", t: {en: "Students who code", bn: "কোড করেন এমন শিক্ষার্থী"}, d: {en: "CSE and IT students who want their first job and need more than AI-made code.", bn: "সিএসই আর আইটির শিক্ষার্থী, যারা প্রথম চাকরি খুঁজছেন, আর জানেন যে শুধু AI দিয়ে কোড বানাতে পারলেই চলবে না।"}, p: {en: "Do Parts 1 and 2, pass the basics test, then Part 3.", bn: "পর্ব ১ আর ২ শেষ করুন, বেসিক টেস্টে পাস করুন, তারপর পর্ব ৩।"}},
      {i: "⚙", t: {en: "Working developers and teams", bn: "কর্মরত ডেভেলপার আর টিম"}, d: {en: "People who already use coding agents and want fewer surprises in review and production.", bn: "যারা এর মধ্যেই কোডিং এজেন্ট ব্যবহার করছেন, আর রিভিউ ও প্রোডাকশনে কম ঝামেলা চান।"}, p: {en: "Jump into Part 3. The basics test takes ten minutes.", bn: "সরাসরি পর্ব ৩-এ চলে যান। বেসিক টেস্টে লাগে দশ মিনিট।"}},
      {i: "☰", t: {en: "Teachers and trainers", bn: "শিক্ষক আর প্রশিক্ষক"}, d: {en: "Run it in class or as a workshop. Discussion questions and a facilitator guide are built in.", bn: "ক্লাসে বা কর্মশালায় চালাতে পারবেন। আলোচনার প্রশ্ন আর পরিচালনার গাইড ভেতরেই আছে।"}, p: {en: "Open the teacher guide", bn: "শিক্ষক গাইড দেখুন"}, act: "guide"}
    ]
  };
  h.diff = {
    h: {en: "How it's different", bn: "অন্য কোর্স থেকে কোথায় আলাদা"},
    old: {en: "A typical course", bn: "সাধারণ কোর্স"}, neu: {en: "This course", bn: "এই কোর্স"},
    rows: [
      [{en: "How you learn", bn: "কীভাবে শেখেন"}, {en: "Watch videos, then take a quiz", bn: "ভিডিও দেখা, তারপর কুইজ"}, {en: "Play a real story and make the decisions yourself", bn: "বাস্তব গল্প খেলে নিজে সিদ্ধান্ত নেওয়া"}],
      [{en: "What it teaches", bn: "কী শেখায়"}, {en: "Buttons in one tool, out of date in months", bn: "একটা টুলের কোন বোতাম কোথায়, যা কয়েক মাসেই পুরোনো হয়ে যায়"}, {en: "Habits that work with any AI tool", bn: "যেকোনো AI টুলে কাজে লাগে এমন অভ্যাস"}],
      [{en: "Mistakes", bn: "ভুল"}, {en: "A red cross and the right answer", bn: "লাল ক্রস আর সঠিক উত্তর"}, {en: "See what your choice leads to, then why", bn: "নিজের সিদ্ধান্তের ফল দেখা, তারপর বোঝা কেন এমন হলো"}],
      [{en: "The basics", bn: "বেসিক"}, {en: "Skipped, so AI covers the gaps", bn: "এড়িয়ে যাওয়া হয়, ফাঁকটা AI দিয়ে ঢেকে রাখা হয়"}, {en: "Tested before coding, with free places to learn them", bn: "কোডিংয়ের আগে বেসিক টেস্ট, সাথে শেখার ফ্রি রিসোর্স"}],
      [{en: "Language", bn: "ভাষা"}, {en: "English only", bn: "শুধু ইংরেজি"}, {en: "English and Bangla, with code in English", bn: "ইংরেজি আর বাংলা, কোড ইংরেজিতে"}],
      [{en: "Cost", bn: "খরচ"}, {en: "A fee and an account", bn: "ফি দিতে হয়, অ্যাকাউন্ট খুলতে হয়"}, {en: "Free. No account, no ads", bn: "পুরো ফ্রি। অ্যাকাউন্ট লাগে না, বিজ্ঞাপন নেই"}]
    ]
  };
  h.learnWhat = {
    h: {en: "What you'll be able to do", bn: "শেষে যা পারবেন"},
    c: [
      {t: {en: "Ask well", bn: "ভালোভাবে প্রশ্ন করুন"}, l: [
        {en: "Write an ask that gets a usable first answer", bn: "এমনভাবে প্রশ্ন লেখা, যাতে প্রথম উত্তরটাই কাজে লাগে"},
        {en: "Use examples, formats and files to steer AI", bn: "উদাহরণ, ফরম্যাট আর ফাইল দিয়ে AI-কে ঠিক পথে রাখা"},
        {en: "Improve an answer in rounds instead of starting over", bn: "বারবার নতুন করে শুরু না করে ধাপে ধাপে উত্তর ঠিক করা"},
        {en: "Save instructions you reuse every day", bn: "রোজ যে নির্দেশনা লাগে, সেটা একবার সেভ করে রাখা"}]},
      {t: {en: "Think it through", bn: "ভেবে দেখুন"}, l: [
        {en: "Explain how AI produces an answer, and why it makes things up", bn: "AI কীভাবে উত্তর তৈরি করে, আর কেন মাঝে মাঝে বানিয়ে বলে, সেটা বোঝা"},
        {en: "Check claims, sources, numbers and fakes", bn: "দাবি, সূত্র, সংখ্যা আর ভুয়া ছবি বা খবর যাচাই করা"},
        {en: "Protect your data and spot scams", bn: "নিজের ডেটা সুরক্ষিত রাখা আর প্রতারণা চিনতে পারা"},
        {en: "Decide when to use AI and when not to", bn: "কখন AI ব্যবহার করবেন আর কখন করবেন না, সেটা ঠিক করা"}]},
      {t: {en: "Build with control", bn: "নিয়ন্ত্রণ রেখে তৈরি করুন"}, l: [
        {en: "Set up a free AI coding toolkit on an ordinary laptop", bn: "সাধারণ ল্যাপটপেই ফ্রি AI কোডিং টুলকিট সেটআপ করা"},
        {en: "Write a spec and an API contract before code", bn: "কোড লেখার আগে স্পেক আর API কন্ট্রাক্ট লেখা"},
        {en: "Review, test and gate what an agent writes", bn: "এজেন্টের লেখা কোড রিভিউ, টেস্ট আর CI গেট দিয়ে যাচাই করা"},
        {en: "Keep keys, customer data and packages safe", bn: "API key, কাস্টমারের ডেটা আর প্যাকেজ নিরাপদ রাখা"}]}
    ]
  };
  h.free = {
    h: {en: "Free to start, free to finish", bn: "শুরু থেকে শেষ, পুরোটাই ফ্রি"},
    p: [{en: "There is no payment, no account and no paid certificate. Open a chapter and start. Your progress stays in this browser on your own device.", bn: "কোনো পেমেন্ট নেই, অ্যাকাউন্ট লাগবে না, সার্টিফিকেটের জন্যও টাকা লাগবে না। একটা অধ্যায় খুলে শুরু করে দিন। আপনার অগ্রগতি সেভ থাকে এই ব্রাউজারেই, আপনার নিজের ডিভাইসে।"}],
    l: [
      {en: "All three parts and every lab are free", bn: "তিনটা পর্ব আর প্রতিটা ল্যাবই ফ্রি"},
      {en: "Works on a phone with mobile data", bn: "মোবাইল ডেটায় ফোনেই চলবে"},
      {en: "Part 3 uses only free tools, each with an official link", bn: "পর্ব ৩-এ শুধু ফ্রি টুল, প্রতিটার অফিশিয়াল লিংকসহ"},
      {en: "A printable certificate when you finish", bn: "শেষ করলে প্রিন্ট করার মতো একটা সার্টিফিকেট"}
    ],
    btn: {en: "Start chapter 1.1", bn: "অধ্যায় ১.১ শুরু করুন"}
  };
  h.about = {
    tag: {en: "About the author", bn: "লেখক পরিচিতি"},
    name: {en: "Md Saddam Hossain", bn: "মোঃ সাদ্দাম হোসাইন"},
    role: {en: "Lead Product Manager", bn: "লিড প্রোডাক্ট ম্যানেজার"},
    initials: "SH",
    photo: "assets/author.jpg",
    alt: {en: "Photo of Md Saddam Hossain", bn: "মোঃ সাদ্দাম হোসাইনের ছবি"},
    p: [
      {en: "Hi, I'm Sadi. I have worked in software for more than 12 years, and I now build AI-based solutions at a software company. While hiring developers, I kept meeting people whose AI tools were stronger than their basics. I made this course so anyone can close that gap, and I keep it free.", bn: "আমি সাদি। ১২ বছরেরও বেশি সময় ধরে সফটওয়্যার নিয়ে কাজ করছি, এখন একটা সফটওয়্যার কোম্পানিতে AI-ভিত্তিক সমাধান বানাচ্ছি। ডেভেলপার নিয়োগ দিতে গিয়ে বারবার দেখেছি, অনেকের হাতে AI টুল দারুণ, কিন্তু বেসিক নড়বড়ে। সেই ফাঁকটা পূরণ করতেই এই কোর্স বানিয়েছি, আর সবার জন্য ফ্রি রেখেছি।"},
    ],
    contact: {en: "Have feedback or an opinion to share? Send me a message on {link}.", bn: "কোর্স নিয়ে কোনো মতামত বা পরামর্শ থাকলে {link}-এ একটা মেসেজ দিন।"},
    linkText: "LinkedIn",
    url: "https://www.linkedin.com/in/md-saddam-hossain-05091991/",
    newtab: {en: "(opens in a new tab)", bn: "(নতুন ট্যাবে খুলবে)"}
  };
  h.footer = {
    tagline: {en: "A free, open-source course in English and Bangla.", bn: "বাংলা আর ইংরেজিতে একটা ফ্রি, ওপেন সোর্স কোর্স।"},
    osH: {en: "Open source", bn: "ওপেন সোর্স"},
    osP: {en: "All the code and every lesson are on GitHub. Read them, suggest a fix, or use them in your own class.", bn: "কোর্সের সব কোড আর প্রতিটা অধ্যায় GitHub-এ খোলা আছে। চাইলে পড়ে দেখুন, কোনো ভুল ঠিক করার প্রস্তাব দিন, কিংবা নিজের ক্লাসে কাজে লাগান।"},
    repo: "https://github.com/saddam0509/practical-ai-course-for-all",
    repoName: "saddam0509/practical-ai-course-for-all",
    gh: {en: "View on GitHub", bn: "GitHub-এ দেখুন"},
    contribute: {en: "How to contribute", bn: "কীভাবে অবদান রাখবেন"},
    issue: {en: "Report a problem", bn: "সমস্যা জানান"},
    linksH: {en: "Links", bn: "লিংক"},
    license: {en: "Code: {mit}. Lessons: {cc}.", bn: "কোড: {mit}। অধ্যায়গুলো: {cc}।"},
    madeBy: {en: "Made by Md Saddam Hossain", bn: "বানিয়েছেন মোঃ সাদ্দাম হোসাইন"}
  };

  D.parts = [
    {t: {en: "Ask well", bn: "ভালোভাবে প্রশ্ন করুন"}, aud: {en: "For everyone", bn: "সবার জন্য"},
     d: {en: "How to tell AI what you need, so the first answer is close to right. Told as real-life stories from work, study and daily life.", bn: "AI-কে কীভাবে বুঝিয়ে বলবেন আপনার কী দরকার, যাতে প্রথম উত্তরটাই প্রায় ঠিক হয়। কাজ, পড়াশোনা আর রোজকার জীবনের বাস্তব গল্প দিয়ে।"}},
    {t: {en: "Think it through", bn: "ভেবে দেখুন"}, aud: {en: "For everyone", bn: "সবার জন্য"},
     d: {en: "Think Before You Trust: how AI really works, and how to check it before you act.", bn: "বিশ্বাস করার আগে ভাবুন: AI আসলে কীভাবে কাজ করে, আর উত্তর কাজে লাগানোর আগে কীভাবে যাচাই করবেন।"}},
    {t: {en: "Build with control", bn: "নিয়ন্ত্রণ রেখে তৈরি করুন"}, aud: {en: "For people who code", bn: "যারা কোড করেন"},
     d: {en: "Sifat's internship at a small Dhaka startup that builds ordering for neighbourhood grocery shops. One Node API, a React dashboard and a Flutter app.", bn: "ঢাকার একটা ছোট স্টার্টআপে সিফাতের ইন্টার্নশিপ। তারা পাড়ার মুদি দোকানের জন্য অর্ডার নেওয়ার সিস্টেম বানায়: একটা Node API, একটা React ড্যাশবোর্ড আর একটা Flutter অ্যাপ।"},
     labs: true,
     secs: [
       {en: "Before you start", bn: "শুরুর আগে"},
       {en: "Your free toolkit", bn: "আপনার ফ্রি টুলকিট"},
       {en: "Asking for code", bn: "কোডের জন্য প্রম্পট লেখা"},
       {en: "Checking code", bn: "কোড যাচাই"},
       {en: "Spec first", bn: "আগে স্পেক"},
       {en: "Working with agents", bn: "এজেন্টের সাথে কাজ"},
       {en: "Quality gates", bn: "কোয়ালিটি গেট"},
       {en: "Safe code", bn: "নিরাপদ কোড"},
       {en: "Demo day", bn: "ডেমো ডে"}
     ]}
  ];

  /* Old Think Before You Trust plan, by its chapter number. */
  var old = {};
  D.plan.forEach(function (p) { old[p.n] = p; });
  var TBYT = {en: "Think Before You Trust", bn: "বিশ্বাসের আগে ভাবুন"};
  function from(n, part, lab, extra) {
    var o = old[n], c = {n: n, part: part, lab: lab, t: o.t, d: o.d, idea: o.idea, from: TBYT};
    if (o.outline) c.outline = o.outline;
    for (var k in extra || {}) c[k] = extra[k];
    return c;
  }
  function planned(n, part, lab, en, bn, den, dbn, src, sec) {
    var c = {n: n, part: part, lab: lab, t: {en: en, bn: bn}, d: {en: den, bn: dbn}};
    if (src) c.from = src;
    if (sec != null) c.sec = sec;
    return c;
  }

  var plan = [
    from(1, 0, "1.1"),
    {n: 102, part: 0, lab: "1.2", isNew: true,
     t: {en: "The first real ask", bn: "প্রথম আসল প্রশ্ন"},
     d: {en: "Karim bhai's home delivery post comes out generic. Name the goal, the reader, the facts, the format and the limits.", bn: "করিম ভাইয়ের হোম ডেলিভারির পোস্টটা একদম গৎবাঁধা হলো। লক্ষ্য, কারা পড়বে, কোন তথ্য, কোন ফরম্যাট আর কী চলবে না, বলে দিন।"},
     idea: {en: "AI fills every gap you leave with the most common guess. A clear ask names the goal, reader, facts, format and limits, and AI can still invent facts you must remove.", bn: "আপনি যা বলেন না, AI সেই ফাঁক সবচেয়ে চলতি অনুমান দিয়ে ভরে দেয়। ভালো প্রম্পটে থাকে লক্ষ্য, পাঠক, তথ্য, ফরম্যাট আর সীমা। তারপরও AI তথ্য বানিয়ে ফেলতে পারে, সেগুলো আপনাকেই কেটে দিতে হবে।"}},
    planned(103, 0, "1.3", "The right kind of ask", "ঠিক ধরনের প্রশ্ন", "A teacher builds a class quiz. Instruction, question, role or step by step, and when each fits.", "একজন শিক্ষক ক্লাসের জন্য কুইজ বানান। সরাসরি নির্দেশ, প্রশ্ন, রোল দেওয়া নাকি ধাপে ধাপে: কখন কোনটা কাজে দেয়।", null),
    planned(104, 0, "1.4", "Show, don't describe", "বর্ণনা নয়, দেখিয়ে দিন", "An HR officer turns 40 CVs into one table. Examples, templates and output formats.", "একজন এইচআর অফিসার ৪০টা সিভি এক টেবিলে আনেন। উদাহরণ, টেমপ্লেট আর আউটপুট ফরম্যাট।", null),
    planned(105, 0, "1.5", "The second draft", "দ্বিতীয় খসড়া", "A thesis outline keeps going wrong. Improve in rounds, ask for critique, and start fresh when a chat drifts.", "থিসিসের আউটলাইন বারবার ভুল দিকে যায়। ধাপে ধাপে ঠিক করা, ফিডব্যাক চাওয়া, আর আলাপ গুলিয়ে গেলে নতুন চ্যাট শুরু করা।", null),
    planned(106, 0, "1.6", "Give it your files", "আপনার ফাইল দিন", "A freelancer asks about today's exchange rate. Files, web search, memory and tools, and what each lets AI see.", "একজন ফ্রিল্যান্সার আজকের ডলার রেট জানতে চান। ফাইল, ওয়েব সার্চ, মেমরি আর টুল: কোনটায় AI আসলে কী দেখতে পায়।", null),
    from(11, 0, "1.7"),
    planned(108, 0, "1.8", "Ask for your field", "নিজের ক্ষেত্রের জন্য প্রশ্ন", "Pick work, study, research, creative work or daily life, and play that field's case.", "কাজ, পড়াশোনা, গবেষণা, সৃজনশীল কাজ বা দৈনন্দিন জীবন বেছে নিন, আর সেই ক্ষেত্রের গল্পটি খেলুন।", null),
    planned(109, 0, "1.9", "Instructions that last", "যে নির্দেশনা মনে থাকে", "A manager retypes the same rules every morning. Custom instructions, saved prompts and agents.", "একজন ম্যানেজার রোজ সকালে একই নিয়ম আবার টাইপ করেন। কাস্টম ইনস্ট্রাকশন, সেভ করা প্রম্পট আর এজেন্ট।", null),

    from(2, 1, "2.1"),
    planned(202, 1, "2.2", "Thinking out loud", "AI যখন ভেবে উত্তর দেয়", "Reasoning models and step-by-step answers, and how neat steps can hide a mistake.", "রিজনিং মডেল আর ধাপে ধাপে উত্তর, আর গোছানো ধাপের ভেতরেও কীভাবে ভুল লুকিয়ে থাকে।", null),
    from(3, 1, "2.3"), from(4, 1, "2.4"), from(5, 1, "2.5"), from(6, 1, "2.6"), from(7, 1, "2.7"),
    from(8, 1, "2.8"), from(9, 1, "2.9"), from(10, 1, "2.10"), from(12, 1, "2.11"), from(13, 1, "2.12"),
    from(14, 1, "2.13"), from(15, 1, "2.14"), from(16, 1, "2.15"), from(17, 1, "2.16"), from(18, 1, "2.17"),
    from(19, 1, "2.18"), from(20, 1, "2.19"),

    {n: 300, part: 2, sec: 0, kind: "gate", isNew: true,
     t: {en: "The basics test", bn: "বেসিক টেস্ট"},
     d: {en: "Git, the terminal, HTTP and JSON, SQL, JavaScript and unit tests. Miss a topic and you get a short refresher, a free place to learn it, and a retest.", bn: "Git, টার্মিনাল, HTTP ও JSON, SQL, JavaScript আর ইউনিট টেস্ট। কোনো টপিকে ভুল হলে পাবেন ছোট একটা ব্যাখ্যা, শেখার ফ্রি রিসোর্স, আর আবার টেস্ট দেওয়ার সুযোগ।"},
     idea: {en: "Without the basics, AI only makes mistakes faster. The test keeps the stories open but unlocks the labs only after a pass.", bn: "বেসিক না জানলে AI শুধু আরও দ্রুত ভুল করায়। গল্পগুলো সবার জন্য খোলা, কিন্তু ল্যাব খুলবে টেস্টে পাস করার পর।"}},
    planned(301, 2, "3.1", "The 8 GB laptop", "৮ জিবি র‍্যামের ল্যাপটপ", "Free AI the honest way: student plans, official free tiers and local models, and what each one sees of your code.", "সৎ পথে ফ্রি AI: স্টুডেন্ট প্ল্যান, অফিশিয়াল ফ্রি টিয়ার আর লোকাল মডেল, আর কোনটা আপনার কোডের কতটুকু দেখে।", null, 1),
    planned(302, 2, "3.2", "Tokens are taka", "টোকেন মানেই টাকা", "Daily limits, picking a model per task, and a fallback chain from one free provider to the next.", "দৈনিক লিমিট, কাজ বুঝে মডেল বাছাই, আর এক ফ্রি প্রোভাইডার শেষ হলে পরেরটায় যাওয়ার ফলব্যাক চেইন।", null, 1),
    planned(303, 2, "3.3", "What the AI can see", "AI কী দেখতে পায়", "The right files and the exact error, not the whole folder. Secrets stay out.", "পুরো ফোল্ডার নয়, শুধু দরকারি ফাইল আর হুবহু এরর মেসেজ। সিক্রেট থাকবে বাইরে।", null, 2),
    planned(304, 2, "3.4", "Write it once", "একবার লিখুন", "Short, tested AGENTS.md files, skills and prompt templates kept in git.", "Git-এ রাখা ছোট, পরীক্ষা করা AGENTS.md, স্কিল আর প্রম্পট টেমপ্লেট।", null, 2),
    planned(305, 2, "3.5", "The function that doesn't exist", "যে ফাংশন আসলে নেই", "Invented methods and mixed-up library versions. Check the docs for your version.", "বানিয়ে বলা মেথড আর গুলিয়ে ফেলা লাইব্রেরি ভার্সন। যে ভার্সন ব্যবহার করছেন, তার ডকুমেন্টেশন দেখুন।", null, 3),
    planned(306, 2, "3.6", "\"You're absolutely right\"", "\"আপনি একদম ঠিক বলেছেন\"", "The agent agrees with Sifat's wrong bug theory. Make it argue the other side, and test both.", "বাগ নিয়ে সিফাতের ভুল ধারণাতেও এজেন্ট সায় দেয়। ওকে উল্টো দিকের যুক্তি দিতে বলুন, তারপর দুটোই পরীক্ষা করুন।", null, 3),
    planned(307, 2, "3.7", "Think longer or answer fast", "গভীরে ভাববে, নাকি দ্রুত উত্তর দেবে", "When a reasoning model is worth your free quota, and when it's waste.", "কখন রিজনিং মডেলে ফ্রি কোটা খরচ করা লাভের, আর কখন শুধুই অপচয়।", null, 3),
    planned(308, 2, "3.8", "The bug hunt", "বাগ খোঁজা", "Reproduce, list causes, change one thing at a time, instead of pasting errors in a loop.", "বারবার এরর পেস্ট না করে আগে সমস্যাটা আবার ঘটিয়ে দেখুন, সম্ভাব্য কারণ লিখুন, আর একবারে একটা জিনিসই বদলান।", null, 3),
    planned(309, 2, "3.9", "From \"keep it simple\" to a proposal", "\"সহজ রাখো\" থেকে একটি প্রস্তাব", "Karim bhai's vague request becomes a one-page spec with acceptance criteria.", "করিম ভাইয়ের অস্পষ্ট অনুরোধ থেকে তৈরি হয় এক পাতার স্পেক, সাথে অ্যাকসেপ্টেন্স ক্রাইটেরিয়া।", null, 4),
    {n: 310, part: 2, sec: 4, lab: "3.10", isNew: true,
     t: {en: "One API, two apps", bn: "এক API, দুই অ্যাপ"},
     d: {en: "Contract first: a React dashboard and a Flutter app on one Node API, so neither drifts.", bn: "আগে কন্ট্রাক্ট: একটা Node API-র ওপর একটা React ড্যাশবোর্ড আর একটা Flutter অ্যাপ, যাতে কোনোটা আলাদা পথে না চলে যায়।"},
     idea: {en: "Write the API contract (OpenAPI) first, mock it, and generate typed clients for web and mobile, so one change shows up as a build error in both apps instead of a wrong price on a customer's phone.", bn: "আগে API কন্ট্রাক্ট (OpenAPI) লিখুন, তার মক সার্ভার চালান, আর ওয়েব ও মোবাইলের জন্য টাইপড ক্লায়েন্ট জেনারেট করুন। তাহলে কোনো পরিবর্তন কাস্টমারের ফোনে ভুল দাম হয়ে দেখা দেওয়ার আগেই দুই অ্যাপে বিল্ড এরর হয়ে ধরা পড়বে।"}},
    planned(311, 2, "3.11", "Plan in phases", "ধাপে ধাপে পরিকল্পনা", "Discuss, plan, execute, verify, ship, with tasks small enough for a fresh context.", "আলোচনা, প্ল্যান, কাজ, যাচাই, ডেলিভারি। প্রতিটা কাজ এত ছোট যে নতুন কনটেক্সটে পুরোটা ধরে যায়।", null, 4),
    planned(312, 2, "3.12", "The agent that read everything", "যে এজেন্ট সব পড়ে ফেলেছিল", "Ignore files, rules and a code map, so the agent reads only what it needs.", "ইগনোর ফাইল, নিয়ম আর কোড ম্যাপ দিয়ে এজেন্টকে শুধু দরকারি অংশ পড়ানো।", null, 5),
    planned(313, 2, "3.13", "335 lines for a date picker", "একটা ডেট পিকারের জন্য ৩৩৫ লাইন", "Use what already exists before writing anything new.", "নতুন কিছু লেখার আগে দেখুন, যা আছে তা দিয়েই হয় কিনা।", null, 5),
    planned(314, 2, "3.14", "Small diffs win", "ছোট পরিবর্তনই নিরাপদ", "Branch, one task per commit, read each diff, revert fast.", "ব্রাঞ্চ, প্রতি কমিটে একটা কাজ, প্রতিটা ডিফ পড়ে দেখা, দরকারে দ্রুত রিভার্ট।", null, 5),
    planned(315, 2, "3.15", "Three agents, one repo", "তিন এজেন্ট, এক রিপো", "Parallel agents in separate worktrees with clear file ownership.", "আলাদা worktree-তে একসাথে কয়েকটা এজেন্ট, কোন ফাইল কার তা স্পষ্ট করে।", null, 5),
    planned(316, 2, "3.16", "Green tests, wrong app", "টেস্ট সবুজ, অ্যাপ ভুল", "Tests that prove nothing, and agents that weaken a failing test to get green.", "যে টেস্ট কিছুই প্রমাণ করে না, আর যে এজেন্ট সবুজ দেখাতে ফেল করা টেস্টটাই দুর্বল করে দেয়।", null, 6),
    planned(317, 2, "3.17", "Review like Tania apu", "তানিয়া আপুর মতো রিভিউ", "Invented APIs, dead code, missing error handling and over-building.", "বানিয়ে বলা API, অকেজো কোড, বাদ পড়া এরর হ্যান্ডলিং আর দরকারের চেয়ে বেশি কোড।", null, 6),
    planned(318, 2, "3.18", "The gate", "CI গেট", "CI nobody skips: lint, type check, tests and a secret scan on free GitHub Actions.", "এমন CI যা কেউ পাশ কাটাতে পারে না: ফ্রি GitHub Actions-এ লিন্ট, টাইপ চেক, টেস্ট আর সিক্রেট স্ক্যান।", null, 6),
    planned(319, 2, "3.19", "It works on my machine", "আমার মেশিনে তো চলে", "Same code, different result: pin Node, commit the lockfile, check env vars, and make setup one command.", "একই কোড, ভিন্ন ফল: Node ভার্সন ঠিক করে দিন, লকফাইল কমিট করুন, env ভেরিয়েবল মিলিয়ে নিন, আর পুরো সেটআপ রাখুন এক কমান্ডে।", null, 6),
    planned(320, 2, "3.20", "The .env file", ".env ফাইল", "What the agent reads goes to the provider. Rotate a leaked key; deleting it isn't enough.", "এজেন্ট যা পড়ে, তা প্রোভাইডারের কাছে যায়। key ফাঁস হলে বদলে ফেলুন; শুধু মুছে দিলে হবে না।", null, 7),
    planned(321, 2, "3.21", "The package that didn't exist", "যে প্যাকেজ আসলে ছিলই না", "AI names packages that don't exist, and attackers register look-alikes.", "AI এমন প্যাকেজের নাম বলে যা আসলে নেই, আর হ্যাকাররা ঠিক ওই নামেই প্যাকেজ খুলে বসে থাকে।", null, 7),
    planned(322, 2, "3.22", "The poisoned README", "বিষাক্ত README", "Prompt injection through READMEs, issues and web pages, and safe permissions.", "README, ইস্যু আর ওয়েবপেজে লুকানো প্রম্পট ইনজেকশন, আর নিরাপদ পারমিশন।", null, 7),
    planned(323, 2, "3.23", "Demo day", "ডেমো ডে", "Karim bhai and four other shop owners see what was built. Earlier choices return.", "করিম ভাই আর আরও চারজন দোকান মালিক দেখেন কী বানানো হলো। আগের সিদ্ধান্তগুলোর ফল এবার সামনে আসে।", null, 8),
    planned(324, 2, "3.24", "Your build rulebook", "আপনার বিল্ড রুলবুক", "Write your own AGENTS.md and team rules. Final challenge in pairs.", "নিজের AGENTS.md আর টিমের নিয়ম লিখুন। শেষ চ্যালেঞ্জটা জোড়ায় জোড়ায়।", null, 8)
  ];
  plan.forEach(function (c) { if (c.part === 2 && c.sec == null) c.sec = 0; });
  D.plan = plan;

  var F = D.final;
  F.styles.spec = {n: {en: "The Architect", bn: "আর্কিটেক্ট"}, d: {en: "You decide what gets built before the AI starts typing. Teams with people like you rebuild less.", bn: "AI লেখা শুরুর আগেই আপনি ঠিক করে নেন কী বানানো হবে। আপনার মতো কেউ থাকলে টিমকে একই কাজ বারবার করতে হয় না।"}};
  F.styles.quality = {n: {en: "The Gatekeeper", bn: "গেটকিপার"}, d: {en: "Nothing ships until it's proven. You read the tests, not just the green tick.", bn: "প্রমাণ ছাড়া কিছুই পার হয় না। শুধু সবুজ টিক দেখে থেমে যান না, টেস্টগুলোও পড়েন।"}};
  F.styles.safety = {n: {en: "The Safe Pair of Hands", bn: "ভরসার হাত"}, d: {en: "Keys, customer data and packages are safe with you. That's the first thing a senior developer checks.", bn: "API key, কাস্টমারের ডেটা আর প্যাকেজ আপনার হাতে নিরাপদ। একজন সিনিয়র ডেভেলপার সবার আগে এটাই দেখেন।"}};
  F.styles.budget = {n: {en: "The Frugal Builder", bn: "হিসেবি বিল্ডার"}, d: {en: "You get real work out of free limits by matching the model to the job.", bn: "কাজ বুঝে মডেল বেছে আপনি ফ্রি লিমিট থেকেই আসল কাজ বের করে আনেন।"}};
  F.styles.all.d = {en: "Strong in every skill you've played so far. You get the speed of AI without its risks. Help others learn this too.", bn: "এ পর্যন্ত খেলা প্রতিটা দক্ষতায় আপনি শক্ত। ঝুঁকি ছাড়াই AI-এর গতি কাজে লাগাচ্ছেন। এবার অন্যদেরও শিখতে সাহায্য করুন।"};
  F.tips.spec = {en: "Before you ask an agent to build, write down what done looks like in three lines.", bn: "এজেন্টকে বানাতে বলার আগে তিন লাইনে লিখে রাখুন, কাজ শেষ হলে জিনিসটা দেখতে কেমন হবে।"};
  F.tips.quality = {en: "When an agent says \"Done!\", read the test output yourself.", bn: "এজেন্ট \"হয়ে গেছে!\" বললেও টেস্টের আউটপুট নিজে পড়ে দেখুন।"};
  F.tips.safety = {en: "If a secret ships inside an app, assume it's public.", bn: "অ্যাপের ভেতরে কোনো সিক্রেট key রাখলে ধরে নিন, সেটা সবাই দেখতে পাবে।"};
  F.tips.budget = {en: "Use the small fast model for small edits, and save the big one for design and hard bugs.", bn: "ছোট এডিটে ছোট ও দ্রুত মডেল, আর ডিজাইন বা কঠিন বাগের জন্য বড় মডেল ব্যবহার করুন।"};
  F.certDid = {en: "completed all {n} playable stories of the Practical AI Course: asking well, checking answers, protecting data and people, deciding responsibly, and building with control.",
               bn: "প্র্যাকটিক্যাল AI কোর্সের {n}টি গল্প শেষ করেছেন: ভালোভাবে প্রশ্ন করা, উত্তর যাচাই, ডেটা ও মানুষকে সুরক্ষা, দায়িত্ব নিয়ে সিদ্ধান্ত, আর নিয়ন্ত্রণ রেখে তৈরি করা।"};

  var G = D.guide;
  G.p = [
    {en: "Use the stories in a class or workshop. Each story takes about 15 to 20 minutes alone, or 25 to 30 minutes with discussion. Chapter numbers follow the course: 1.x Ask well, 2.x Think it through, 3.x Build with control.",
     bn: "ক্লাসে বা কর্মশালায় গল্পগুলো ব্যবহার করতে পারেন। একা খেললে প্রতি গল্পে ১৫ থেকে ২০ মিনিট, আলোচনাসহ ২৫ থেকে ৩০ মিনিট লাগে। অধ্যায়ের নম্বর পর্ব অনুযায়ী: ১.x ভালোভাবে প্রশ্ন করুন, ২.x ভেবে দেখুন, ৩.x নিয়ন্ত্রণ রেখে তৈরি করুন।"}
  ];
  G.run[4] = {en: "Suggested 90-minute workshop: 1.2 (asking), 2.3 (checking) and 3.10 (building) played together, a look at the basics test, then 2.19 in pairs.",
              bn: "৯০ মিনিটের কর্মশালার জন্য প্রস্তাব: ১.২ (প্রশ্ন করা), ২.৩ (যাচাই) আর ৩.১০ (তৈরি করা) সবাই মিলে, বেসিক টেস্টে একবার চোখ বুলিয়ে নেওয়া, তারপর ২.১৯ জোড়ায় জোড়ায়।"};

  D.gloss.push(
    {w: {en: "API", bn: "এপিআই (API)"}, d: {en: "The way one program asks another for data or actions, such as an app asking a server for a shop's products.", bn: "একটা প্রোগ্রাম যেভাবে আরেকটা প্রোগ্রামের কাছে ডেটা বা কাজ চায়। যেমন, একটা অ্যাপ সার্ভারের কাছে দোকানের পণ্যের তালিকা চায়।"}},
    {w: {en: "API contract (OpenAPI)", bn: "API কন্ট্রাক্ট (OpenAPI)"}, d: {en: "A file that describes every request and response of an API. Apps and the server are built to match it.", bn: "একটা ফাইল, যেখানে API-র প্রতিটা রিকোয়েস্ট আর রেসপন্স লেখা থাকে। অ্যাপ আর সার্ভার দুটোই এটা মিলিয়ে বানানো হয়।"}},
    {w: {en: "Mock server", bn: "মক সার্ভার"}, d: {en: "A pretend server that answers from the contract, so apps can be built before the real server is ready.", bn: "কন্ট্রাক্ট দেখে উত্তর দেয় এমন নকল সার্ভার, যাতে আসল সার্ভার তৈরির আগেই অ্যাপের কাজ শুরু করা যায়।"}},
    {w: {en: "Spec", bn: "স্পেক"}, d: {en: "A short written description of what to build and how you'll know it's done.", bn: "কী বানাতে হবে আর কীভাবে বুঝবেন কাজটা শেষ, তার ছোট লিখিত বর্ণনা।"}},
    {w: {en: "Coding agent", bn: "কোডিং এজেন্ট"}, d: {en: "An AI that reads your project, edits files and runs commands, not just answers questions.", bn: "এমন AI যা শুধু প্রশ্নের উত্তর দেয় না, আপনার প্রজেক্ট পড়ে, ফাইল এডিট করে আর কমান্ড চালায়।"}}
  );
})(TBYT);
