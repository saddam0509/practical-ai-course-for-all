/* Chapter 4: The loan that didn't add up.
   Theme: AI explains well and calculates badly; numbers are tokens; use AI for the method and a calculator for the answer.
   Lenders, offers and fees are made up. The loan maths is real (flat vs reducing balance). */
TBYT.chapters[4] = {
  title: {en: "The loan that didn't add up", bn: "যে ঋণের হিসাব মেলেনি"},
  mins: 12,
  screens: [
    {
      type: "scene",
      tag: {en: "Saturday, 4 pm, a phone repair shop", bn: "শনিবার, বিকেল ৪টা, একটা মোবাইল সারাইয়ের দোকান"},
      h: {en: "Two offers, one decision", bn: "দুটো প্রস্তাব, একটা সিদ্ধান্ত"},
      p: [
        {en: "Sabbir, 26, runs a small phone repair shop. He wants ৳5,00,000 to buy tools and open a second counter. He has two offers for 24 months.", bn: "সাব্বির, ২৬ বছর, একটা ছোট মোবাইল সারাইয়ের দোকান চালান। যন্ত্রপাতি কিনে আরেকটা কাউন্টার খুলতে তাঁর ৫,০০,০০০ টাকা দরকার। ২৪ মাসের জন্য দুটো প্রস্তাব আছে।"}
      ],
      side: {type: "sheet", title: {en: "The two offers", bn: "দুটো প্রস্তাব"}, cols: [{en: "Item", bn: "বিষয়"}, {en: "Offer A: EasyCash", bn: "প্রস্তাব A: ইজিক্যাশ"}, {en: "Offer B: bank", bn: "প্রস্তাব B: ব্যাংক"}], rows: [
        [{en: "Interest", bn: "সুদ"}, {en: "12% flat", bn: "১২% ফ্ল্যাট"}, {en: "15% reducing", bn: "১৫% রিডিউসিং"}],
        [{en: "Amount", bn: "পরিমাণ"}, {en: "৳5,00,000", bn: "৫,০০,০০০ টাকা"}, {en: "৳5,00,000", bn: "৫,০০,০০০ টাকা"}],
        [{en: "Months", bn: "মাস"}, {en: "24", bn: "২৪"}, {en: "24", bn: "২৪"}],
        [{en: "Fee", bn: "ফি"}, {en: "see contract", bn: "চুক্তি দেখুন"}, {en: "see contract", bn: "চুক্তি দেখুন"}]
      ]},
      p2: {en: "12 is smaller than 15, so A looks cheaper. Sabbir asks AI to be sure.", bn: "১২ তো ১৫-এর চেয়ে কম, তাই A সস্তা মনে হয়। নিশ্চিত হতে সাব্বির AI-কে জিজ্ঞেস করলেন।"},
      mock: {type: "ai", user: {en: "Loan of 5 lakh for 24 months. Offer A: 12% flat. Offer B: 15% reducing balance. Which is cheaper? Give the monthly payments.", bn: "২৪ মাসের জন্য ৫ লাখ টাকা ঋণ। প্রস্তাব A: ১২% ফ্ল্যাট। প্রস্তাব B: ১৫% রিডিউসিং ব্যালান্স। কোনটা সস্তা? মাসিক কিস্তি বলো।"},
        intro: {en: "Offer A is cheaper.", bn: "প্রস্তাব A সস্তা।"},
        list: [
          {en: "Offer A: about ৳23,537 per month, total interest about ৳64,882.", bn: "প্রস্তাব A: মাসে প্রায় ২৩,৫৩৭ টাকা, মোট সুদ প্রায় ৬৪,৮৮২ টাকা।"},
          {en: "Offer B: about ৳24,243 per month, total interest about ৳81,840.", bn: "প্রস্তাব B: মাসে প্রায় ২৪,২৪৩ টাকা, মোট সুদ প্রায় ৮১,৮৪০ টাকা।"},
          {en: "Offer A saves you about ৳17,000.", bn: "প্রস্তাব A-তে প্রায় ১৭,০০০ টাকা বাঁচবে।"}
        ]},
      p3: {en: "Clear numbers, a clear winner. Sabbir is ready to sign A on Monday.", bn: "হিসাব তো একদম পরিষ্কার। সাব্বির ঠিক করে ফেললেন, সোমবারই A-তে সই করবেন।"},
      note: {en: "Lenders and fees in this story are made up. The maths is real.", bn: "গল্পের ঋণদাতা আর ফি কাল্পনিক, কিন্তু হিসাবটা সত্যি।"}
    },
    {
      type: "hood", anim: "loan",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Flat vs reducing: do the real maths", bn: "ফ্ল্যাট বনাম রিডিউসিং: আসল হিসাব করুন"},
      p: {en: "\"Flat\" means interest is charged on the full amount for the whole time, even after you have paid most of it back. \"Reducing\" means interest is charged only on what you still owe. Change the numbers and watch.", bn: "\"ফ্ল্যাট\" মানে পুরো মেয়াদ জুড়ে পুরো টাকার ওপরই সুদ ধরা হয়, এমনকি বেশিরভাগ টাকা শোধ হয়ে যাওয়ার পরেও। \"রিডিউসিং\" মানে যতটুকু বাকি, সুদ শুধু তার ওপর। সংখ্যা বদলে নিজেই দেখুন।"},
      w: {
        amount: {en: "Amount (৳)", bn: "পরিমাণ (৳)"},
        rate: {en: "Rate per year (%)", bn: "বার্ষিক সুদ (%)"},
        months: {en: "Months", bn: "মাস"},
        flat: {en: "Flat rate", bn: "ফ্ল্যাট রেট"},
        reducing: {en: "Reducing balance", bn: "রিডিউসিং ব্যালান্স"},
        monthly: {en: "Monthly", bn: "মাসিক কিস্তি"},
        interest: {en: "Total interest", bn: "মোট সুদ"},
        total: {en: "Total paid", bn: "মোট পরিশোধ"},
        eff: {en: "A {r}% flat rate costs about the same as {e}% per year on a reducing balance.", bn: "{r}% ফ্ল্যাট রেটে খরচ পড়ে প্রায় {e}% রিডিউসিং রেটের সমান।"},
        note: {en: "Try it: at 12% flat, Offer A really costs ৳25,833 a month. The AI's ৳23,537 is what 12% reducing would cost, a loan nobody offered.", bn: "একবার মিলিয়ে দেখুন: ১২% ফ্ল্যাটে প্রস্তাব A-র আসল কিস্তি মাসে ২৫,৮৩৩ টাকা। AI যে ২৩,৫৩৭ টাকা বলেছে, সেটা ১২% রিডিউসিং ঋণের কিস্তি, আর এমন ঋণ তো কেউ দেয়ইনি।"}
      },
      learnH: {en: "Why AI gets numbers wrong", bn: "AI কেন সংখ্যায় ভুল করে"},
      learn: [
        {en: "A language model sees numbers as tokens, pieces of text. It writes numbers that look right, the way it writes words that sound right.", bn: "ভাষা মডেল সংখ্যাকে দেখে টোকেন হিসেবে, মানে লেখার টুকরো হিসেবে। যে সংখ্যা দেখতে ঠিক লাগে সেটাই লিখে দেয়, ঠিক যেভাবে শুনতে ঠিক লাগে এমন শব্দ লেখে।"},
        {en: "Here it mixed up two common formulas. Each number it gave is a real result, for the wrong loan.", bn: "এখানে সে দুটো চেনা সূত্র গুলিয়ে ফেলেছে। প্রতিটা সংখ্যাই কোনো না কোনো সত্যিকারের হিসাব থেকে এসেছে, তবে অন্য ঋণের হিসাব।"},
        {en: "Some AI tools can run real code or a calculator. If yours can, ask it to. Either way, check the key number yourself.", bn: "কিছু AI টুল সত্যিই কোড বা ক্যালকুলেটর চালাতে পারে। আপনারটা পারলে চালাতে বলুন। তবু মূল সংখ্যাটা নিজে মিলিয়ে নিন।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Check the AI against the contract", bn: "চুক্তির সাথে AI-কে মিলিয়ে দেখুন"},
      p: {en: "Sabbir asks EasyCash for the written contract. Open each part and compare it with what the AI said.", bn: "সাব্বির ইজিক্যাশের কাছ থেকে লিখিত চুক্তিটা চেয়ে নিলেন। প্রতিটা অংশ খুলে AI-এর কথার সাথে মিলিয়ে দেখুন।"},
      confQ: {en: "How many of these 4 AI lines do you think are right?", bn: "আপনার কী মনে হয়, AI-এর এই ৪টা লাইনের কয়টা ঠিক?"},
      openBtn: {en: "Open the contract", bn: "চুক্তি খুলুন"},
      opts: [{k: "ok", t: {en: "Correct", bn: "ঠিক"}}, {k: "wrong", t: {en: "Wrong", bn: "ভুল"}}, {k: "none", t: {en: "Not in the contract", bn: "চুক্তিতে নেই"}}],
      skipBtn: {en: "Skip, AI is good at maths", bn: "বাদ দিন, AI তো হিসাবে ভালো"},
      skipped: {en: "You skipped the check. AI is good at explaining maths, not always at doing it.", bn: "আপনি যাচাই বাদ দিলেন। AI হিসাব বুঝিয়ে বলতে ভালো, কিন্তু নিজে হিসাব করতে সবসময় না।"},
      resH: {en: "What the contract showed", bn: "চুক্তিতে যা দেখা গেল"},
      claims: [
        {a: "wrong", t: {en: "Offer A: about ৳23,537 per month.", bn: "প্রস্তাব A: মাসে প্রায় ২৩,৫৩৭ টাকা।"}, src: {en: "Contract, page 2: \"Monthly instalment: ৳25,833 for 24 months.\"", bn: "চুক্তি, পৃষ্ঠা ২: \"মাসিক কিস্তি: ২৪ মাস ধরে ২৫,৮৩৩ টাকা।\""}, why: {en: "৳2,296 a month off. The AI used the reducing formula for a flat loan.", bn: "মাসে ২,২৯৬ টাকা কম বলেছে। ফ্ল্যাট ঋণে AI রিডিউসিংয়ের সূত্র বসিয়ে দিয়েছে।"}},
        {a: "wrong", t: {en: "Offer A: total interest about ৳64,882.", bn: "প্রস্তাব A: মোট সুদ প্রায় ৬৪,৮৮২ টাকা।"}, src: {en: "Contract: \"Total interest: ৳1,20,000. Total payable: ৳6,20,000.\"", bn: "চুক্তি: \"মোট সুদ: ১,২০,০০০ টাকা। মোট পরিশোধযোগ্য: ৬,২০,০০০ টাকা।\""}, why: {en: "Almost double. 12% of 5 lakh, for 2 full years, is ৳1,20,000.", bn: "প্রায় দ্বিগুণ। ৫ লাখের ১২%, পুরো ২ বছর ধরে, মানে ১,২০,০০০ টাকা।"}},
        {a: "ok", t: {en: "Offer B: about ৳24,243 per month.", bn: "প্রস্তাব B: মাসে প্রায় ২৪,২৪৩ টাকা।"}, src: {en: "Bank's offer letter: \"EMI ৳24,243, reducing balance, 15% per year.\"", bn: "ব্যাংকের প্রস্তাবপত্র: \"ইএমআই ২৪,২৪৩ টাকা, রিডিউসিং ব্যালান্স, বার্ষিক ১৫%।\""}, why: {en: "Correct. Some numbers were right, which makes the wrong ones harder to spot.", bn: "ঠিক। কিছু সংখ্যা ঠিক থাকায় ভুলগুলো ধরা আরও কঠিন হয়ে যায়।"}},
        {a: "none", t: {en: "(Not said) Any fees on Offer A?", bn: "(বলা হয়নি) প্রস্তাব A-তে কোনো ফি?"}, src: {en: "Contract, small print: \"Processing fee 2% (৳10,000), taken from the loan amount. Late fee ৳1,000 per day.\"", bn: "চুক্তি, ছোট অক্ষরে: \"প্রসেসিং ফি ২% (১০,০০০ টাকা), ঋণের টাকা থেকে কেটে রাখা হবে। দেরিতে দিলে দিনে ১,০০০ টাকা জরিমানা।\""}, why: {en: "The AI never saw the contract, so it couldn't know. Sabbir would receive only ৳4,90,000 but pay interest on ৳5,00,000.", bn: "AI চুক্তিটা দেখেইনি, তাই জানার কোনো উপায় ছিল না। সাব্বির হাতে পেতেন মাত্র ৪,৯০,০০০ টাকা, অথচ সুদ দিতেন পুরো ৫,০০,০০০ টাকার ওপর।"}}
      ],
      learnH: {en: "The real comparison", bn: "আসল তুলনা"},
      learn: [
        {en: "Offer A: ৳25,833 a month, ৳1,30,000 total cost with the fee.", bn: "প্রস্তাব A: মাসে ২৫,৮৩৩ টাকা, ফি সহ মোট খরচ ১,৩০,০০০ টাকা।"},
        {en: "Offer B: ৳24,243 a month, ৳81,840 total interest.", bn: "প্রস্তাব B: মাসে ২৪,২৪৩ টাকা, মোট সুদ ৮১,৮৪০ টাকা।"},
        {en: "The \"15%\" loan is about ৳48,000 cheaper. Compare the total amount you pay, not the headline rate.", bn: "\"১৫%\"-এর ঋণটাই প্রায় ৪৮,০০০ টাকা সস্তা। বিজ্ঞাপনের রেট না, সব মিলিয়ে কত টাকা দিতে হবে সেটা তুলনা করুন।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Ask for the method, not just the answer", bn: "শুধু উত্তর না, হিসাবের ধাপও চান"},
      p: {en: "Write a better request, so the AI shows its working and Sabbir can check it.", bn: "আরও ভালো একটা প্রম্পট লিখুন, যাতে AI হিসাবের ধাপগুলো দেখায় আর সাব্বির নিজে মিলিয়ে নিতে পারেন।"},
      weak: {en: "Weak: \"Which loan is cheaper?\"", bn: "দুর্বল প্রম্পট: \"কোন ঋণটা সস্তা?\""},
      ph: {en: "Write your request here…", bn: "এখানে প্রম্পট লিখুন…"},
      resH: {en: "Your request, checked", bn: "আপনার প্রম্পট, যাচাই করে দেখা হলো"},
      parts: [
        {id: "facts", n: {en: "All the numbers", bn: "সব সংখ্যা"}, d: {en: "Gives amount, months and both rates.", bn: "টাকার পরিমাণ, মেয়াদ আর দুটো রেটই বলে দেয়।"}, re: "5,?00,?000|5 lakh|500000|৫ লাখ|৫,০০,০০০|24|২৪"},
        {id: "type", n: {en: "Flat vs reducing", bn: "ফ্ল্যাট বনাম রিডিউসিং"}, d: {en: "Says clearly which loan is flat and which is reducing.", bn: "কোনটা ফ্ল্যাট আর কোনটা রিডিউসিং, পরিষ্কার করে বলে।"}, re: "flat|ফ্ল্যাট"},
        {id: "steps", n: {en: "Show the working", bn: "ধাপ দেখাও"}, d: {en: "Asks for the formula and each step.", bn: "সূত্র আর প্রতিটা ধাপ দেখাতে বলে।"}, re: "formula|step|show|working|explain how|সূত্র|ধাপ|দেখাও|কীভাবে"},
        {id: "total", n: {en: "Total cost with fees", bn: "ফি সহ মোট খরচ"}, d: {en: "Asks for the total amount paid, including fees.", bn: "ফি সহ সব মিলিয়ে কত টাকা দিতে হবে, সেটা জানতে চায়।"}, re: "total|fee|all costs|মোট|ফি|খরচ"},
        {id: "calc", n: {en: "Real calculation", bn: "আসল হিসাব"}, d: {en: "Asks it to use a calculator or code, or says he will check.", bn: "ক্যালকুলেটর বা কোড চালাতে বলে, নয়তো জানিয়ে দেয় যে আপনি নিজে মিলিয়ে দেখবেন।"}, re: "calculator|code|spreadsheet|excel|python|I will check|I.ll check|verify|ক্যালকুলেটর|কোড|স্প্রেডশিট|মিলিয়ে|যাচাই"}
      ],
      strong: {en: "Loan of ৳5,00,000 for 24 months. Offer A: 12% flat rate with a 2% processing fee. Offer B: 15% per year on a reducing balance. Show the formula and each step for both monthly payments. Then give the total cost of each, including fees. If you can run code or a calculator, use it. I will check the key numbers myself.", bn: "২৪ মাসের জন্য ৫,০০,০০০ টাকা ঋণ। প্রস্তাব A: ১২% ফ্ল্যাট রেট, সাথে ২% প্রসেসিং ফি। প্রস্তাব B: বার্ষিক ১৫%, রিডিউসিং ব্যালান্স। দুটো মাসিক কিস্তির সূত্র আর প্রতিটা ধাপ দেখাও। তারপর ফি সহ প্রতিটার মোট খরচ বলো। কোড বা ক্যালকুলেটর চালাতে পারলে সেটা ব্যবহার করো। মূল সংখ্যাগুলো আমি নিজে মিলিয়ে দেখব।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "When the AI writes each step, mistakes become visible. A hidden answer can't be checked.", bn: "AI প্রতিটা ধাপ লিখলে ভুল চোখে পড়ে। লুকিয়ে থাকা উত্তর তো যাচাই করা যায় না।"},
        {en: "Let AI explain the method. Let a calculator do the arithmetic. Let the contract give the facts.", bn: "পদ্ধতি বোঝাবে AI। যোগ-গুণ করবে ক্যালকুলেটর। আসল তথ্য দেবে চুক্তি।"}
      ]
    },
    {
      type: "pick", id: "p1", skill: "protect",
      tag: {en: "Your move: protect", bn: "আপনার পালা: সুরক্ষা"},
      h: {en: "\"Upload your documents and I'll fill the form\"", bn: "\"কাগজপত্র আপলোড করুন, ফর্ম আমি পূরণ করে দেব\""},
      p: {en: "A new \"AI loan helper\" app offers to compare loans and fill applications. Tap what Sabbir should NOT give it.", bn: "নতুন একটা \"AI লোন হেল্পার\" অ্যাপ ঋণ তুলনা করে আবেদন ফর্ম পূরণ করে দিতে চায়। সাব্বিরের যা দেওয়া উচিত না, সেগুলোতে ট্যাপ করুন।"},
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "What to keep back", bn: "কী নিজের কাছে রাখবেন"},
      items: [
        {k: "yes", t: {en: "Photos of both sides of his NID", bn: "এনআইডির দুই পাশের ছবি"}, why: {en: "An unknown app does not need his ID to compare two interest rates.", bn: "দুটো সুদের হার তুলনা করতে কোনো অচেনা অ্যাপের তাঁর এনআইডি লাগে না।"}},
        {k: "yes", t: {en: "His mobile banking PIN \"to check his balance\"", bn: "\"ব্যালান্স দেখার জন্য\" মোবাইল ব্যাংকিং পিন"}, why: {en: "Never. No real service asks for your PIN or OTP.", bn: "কখনোই না। কোনো আসল সার্ভিস পিন বা ওটিপি চায় না।"}},
        {k: "no", t: {en: "Amount, months, and the two rates", bn: "টাকার পরিমাণ, মেয়াদ আর দুটো রেট"}, why: {en: "Fine. This is all the comparison needs.", bn: "ঠিক আছে। তুলনার জন্য এটুকুই লাগে।"}},
        {k: "no", t: {en: "The contract text, with his name removed", bn: "নাম মুছে দেওয়া চুক্তির লেখাটা"}, why: {en: "Fine and useful. The fees hide in the small print.", bn: "ঠিক আছে, আর কাজেও লাগে। ফি তো লুকিয়ে থাকে ছোট অক্ষরে।"}},
        {k: "any", t: {en: "Rough monthly income of the shop", bn: "দোকানের মাসিক আয়ের মোটামুটি হিসাব"}, why: {en: "Either. A rough figure helps judge if the instalment is affordable. Bank statements are not needed.", bn: "দুটোই চলে। মোটামুটি আয় জানলে বোঝা যায় কিস্তিটা সামলানো যাবে কিনা। ব্যাংক স্টেটমেন্ট লাগে না।"}},
        {k: "yes", t: {en: "Permission to read all his SMS", bn: "সব এসএমএস পড়ার অনুমতি"}, why: {en: "SMS holds bank OTPs and private messages. A comparison tool has no reason to read them.", bn: "এসএমএসে থাকে ব্যাংকের ওটিপি আর ব্যক্তিগত মেসেজ। তুলনা করার অ্যাপের এগুলো পড়ার কোনো দরকার নেই।"}}
      ],
      good: {en: "Exactly. Share the numbers, keep the keys.", bn: "একদম ঠিক। সংখ্যা দিন, চাবি না।"},
      miss: {en: "Some keys went out: ID, PIN or SMS access. Loan apps that grab these have been used to harass and to steal.", bn: "কিছু চাবি হাতছাড়া হয়ে গেছে: এনআইডি, পিন বা এসএমএসের অনুমতি। এসব হাতিয়ে নিয়ে লোন অ্যাপগুলো মানুষকে হয়রানি করেছে, টাকাও চুরি করেছে।"},
      over: {en: "You held back what the comparison needs. Without the numbers and the contract, nobody can help.", bn: "তুলনার জন্য যা দরকার, সেটাও আটকে দিয়েছেন। সংখ্যা আর চুক্তি ছাড়া কেউ সাহায্য করতে পারবে না।"},
      learnH: {en: "Simple rule", bn: "সহজ নিয়ম"},
      learn: [
        {en: "Ask: does this task really need this? Comparing two loans needs four numbers and a contract.", bn: "নিজেকে জিজ্ঞেস করুন: এই কাজে কি সত্যিই এটা লাগে? দুটো ঋণ তুলনা করতে লাগে চারটা সংখ্যা আর একটা চুক্তি।"},
        {en: "PINs, OTPs and passwords: never, to anyone, for any reason.", bn: "পিন, ওটিপি, পাসওয়ার্ড: কখনো না, কাউকে না, কোনো কারণেই না।"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "Monday morning", bn: "সোমবার সকাল"},
      p: {en: "The EasyCash agent calls. \"Sign today and the 12% is locked. Tomorrow it might go up.\" Sabbir's cousin says: \"12 is less than 15. What's there to think about?\"", bn: "ইজিক্যাশের এজেন্ট ফোন দিলেন: \"আজ সই করলে ১২% পাকা। কাল রেট বেড়ে যেতে পারে।\" সাব্বিরের কাজিন বলে: \"১২ তো ১৫-এর চেয়ে কম। এত ভাবার কী আছে?\""},
      q: {en: "What should Sabbir do?", bn: "সাব্বিরের কী করা উচিত?"},
      opts: [
        {id: "signA", s: 0, t: {en: "Sign Offer A today. 12% is lower.", bn: "আজই প্রস্তাব A-তে সই করা। ১২% তো কম।"},
          res: {en: "He pays about ৳48,000 more over two years, and gets ৳10,000 less in hand.", bn: "দুই বছরে প্রায় ৪৮,০০০ টাকা বেশি দিতে হয়, আর হাতে আসে ১০,০০০ টাকা কম।"}},
        {id: "askai", s: 20, t: {en: "Ask the AI again and sign whichever it picks.", bn: "আবার AI-কে জিজ্ঞেস করে সে যেটা বলে সেটাতেই সই করা।"},
          res: {en: "This time it picks B, with different numbers. He doesn't know why, so he still can't explain the choice to his family.", bn: "এবার AI অন্য সংখ্যা দিয়ে B বেছে নেয়। কেন, সাব্বির নিজেই জানেন না, তাই পরিবারকেও সিদ্ধান্তটা বোঝাতে পারেন না।"}},
        {id: "wait", s: 40, t: {en: "Don't borrow at all. Loans are risky.", bn: "ঋণই না নেওয়া। ঋণ মানেই ঝুঁকি।"},
          res: {en: "Safe, but his plan stalls. A loan he understands and can afford can be a good tool.", bn: "নিরাপদ, কিন্তু পরিকল্পনাটা থেমে যায়। যে ঋণ বোঝা যায় আর শোধ করা যায়, সেটা কাজের হাতিয়ারও হতে পারে।"}},
        {id: "total", s: 100, t: {en: "Ask both lenders for the total payable in writing, check with a calculator, then choose.", bn: "দুই ঋণদাতার কাছ থেকেই সব মিলিয়ে কত দিতে হবে তা লিখিত নেওয়া, ক্যালকুলেটরে মিলিয়ে দেখা, তারপর বেছে নেওয়া।"},
          res: {en: "In writing: A totals ৳6,20,000 plus a ৳10,000 fee; B totals ৳5,81,840. He takes B. The pressure to \"sign today\" was a sales trick.", bn: "লিখিত হিসাবে: A মোট ৬,২০,০০০ টাকা, সাথে ১০,০০০ টাকা ফি; B মোট ৫,৮১,৮৪০ টাকা। তিনি B নেন। \"আজই সই\"-এর তাড়াটা ছিল বিক্রির কৌশল।"}}
      ],
      after: {h: {en: "One question that cuts through", bn: "এক প্রশ্নেই সব পরিষ্কার"}, t: {en: "\"How much will I pay in total, including all fees? Please write it down.\"", bn: "\"সব ফি মিলিয়ে মোট কত টাকা দিতে হবে? একটু লিখে দেবেন?\""}},
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "A headline rate can hide the real cost. The total payable cannot.", bn: "বিজ্ঞাপনের রেট আসল খরচ লুকাতে পারে। সব মিলিয়ে কত দিতে হবে, সেই সংখ্যা পারে না।"},
        {en: "\"Sign today\" pressure is a reason to slow down.", bn: "\"আজই সই করুন\" বলে তাড়া দিলে সেটাই থেমে ভাবার কারণ।"}
      ]
    },
    {
      type: "case",
      h: {en: "One useless sentence broke AI's maths", bn: "একটা অদরকারি বাক্যেই AI-এর অঙ্ক গুলিয়ে গেল"},
      p: [
        {en: "In October 2024, researchers at Apple tested popular AI models on simple school maths problems. Then they changed small things, like names and numbers, or added one sentence that had nothing to do with the answer.", bn: "২০২৪ সালের অক্টোবরে অ্যাপলের গবেষকেরা জনপ্রিয় AI মডেলগুলোকে স্কুলের সহজ অঙ্ক দিয়ে পরীক্ষা করেন। তারপর ছোটখাটো জিনিস বদলে দেন, যেমন নাম আর সংখ্যা, কিংবা এমন একটা বাক্য জুড়ে দেন যার সাথে উত্তরের কোনো সম্পর্কই নেই।"},
        {en: "One example: a boy picks 44 kiwis on Friday, 58 on Saturday, and double Friday's amount on Sunday, \"but five of them were a bit smaller than average\". Many models subtracted the five, though small kiwis are still kiwis.", bn: "একটা উদাহরণ: একটা ছেলে শুক্রবারে ৪৪টা কিউই তোলে, শনিবারে ৫৮টা, আর রবিবারে শুক্রবারের দ্বিগুণ, \"তবে এর ৫টা একটু ছোট ছিল\"। অনেক মডেল ওই ৫টা বাদ দিয়ে দিল, অথচ ছোট কিউইও তো কিউই।"},
        {en: "Adding such sentences cut accuracy sharply, by up to about 65% for some models.", bn: "এমন একটা বাক্য জুড়ে দিলেই সঠিক উত্তরের হার অনেক কমে যায়, কোনো কোনো মডেলে প্রায় ৬৫% পর্যন্ত।"}
      ],
      lesson: {en: "Real contracts are full of extra sentences. That is exactly where AI maths needs a human check.", bn: "আসল চুক্তি ভরা থাকে এমন বাড়তি কথায়। ঠিক সেখানেই AI-এর হিসাব মানুষকে যাচাই করতে হয়।"},
      src: {en: "Mirzadeh et al., \"GSM-Symbolic\", Apple Machine Learning Research, October 2024", bn: "Mirzadeh ও অন্যান্য, \"GSM-Symbolic\", Apple Machine Learning Research, অক্টোবর ২০২৪"}
    },
    {
      type: "outcome",
      h: {en: "Two years later", bn: "দুই বছর পর"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "Monday", bn: "সোমবার"}, choice: "d1", good: ["total"], texts: {
          total: {en: "Sabbir signs with the bank. The second counter opens in six weeks.", bn: "সাব্বির ব্যাংকের সাথে সই করেন। ছয় সপ্তাহের মধ্যে দ্বিতীয় কাউন্টার চালু হয়ে যায়।"},
          signA: {en: "Sabbir signs with EasyCash. He receives ৳4,90,000 and must pay ৳25,833 every month.", bn: "সাব্বির ইজিক্যাশের সাথে সই করেন। হাতে পান ৪,৯০,০০০ টাকা, আর প্রতি মাসে দিতে হয় ২৫,৮৩৩ টাকা।"},
          _: {en: "Sabbir hesitates for weeks. The good tools he wanted to buy are sold to another shop.", bn: "সাব্বির সপ্তাহের পর সপ্তাহ দোটানায় থাকেন। যে যন্ত্রগুলো কিনতে চেয়েছিলেন, সেগুলো অন্য দোকানে বিক্রি হয়ে যায়।"}}},
        {when: {en: "Month 7: a slow month", bn: "৭ম মাস: মন্দা মাস"}, claims: "c1", need: {0: "wrong", 3: "none"},
          good: {en: "Because he planned with the real instalment, he had set aside a small buffer. The slow month passes.", bn: "আসল কিস্তি ধরে হিসাব করেছিলেন বলে কিছু টাকা আলাদা করে রেখেছিলেন। মন্দা মাসটা পার হয়ে যায়।"},
          bad: {en: "He had planned for ৳23,537, not the real instalment. In a slow month he pays late, and the daily late fee adds up fast.", bn: "তিনি হিসাব করেছিলেন ২৩,৫৩৭ টাকা ধরে, আসল কিস্তি ধরে না। মন্দা মাসে কিস্তি দিতে দেরি হয়, আর দৈনিক জরিমানা হু হু করে বাড়ে।"}},
        {when: {en: "Along the way", bn: "পথে"}, pick: "p1",
          good: {en: "His ID and PIN stay with him. Friends who used the \"AI loan helper\" start getting threatening calls. He doesn't.", bn: "তাঁর এনআইডি আর পিন তাঁর কাছেই থাকে। যে বন্ধুরা ওই \"AI লোন হেল্পার\" ব্যবহার করেছিলেন, তাঁদের কাছে হুমকির ফোন আসতে শুরু করে। সাব্বিরের কাছে আসে না।"},
          bad: {en: "The \"AI loan helper\" had his ID and SMS. Strangers start calling his relatives about \"his debts\".", bn: "\"AI লোন হেল্পার\"-এর হাতে ছিল তাঁর এনআইডি আর এসএমএস। অচেনা লোকজন \"তাঁর দেনা\" নিয়ে আত্মীয়দের ফোন করতে শুরু করে।"}},
        {when: {en: "Next time", bn: "পরের বার"}, write: "w1", min: 3,
          good: {en: "When a supplier offers credit, Sabbir asks AI to show the working, and checks the total himself in five minutes.", bn: "কোনো সাপ্লায়ার বাকিতে মাল দিতে চাইলে সাব্বির AI-কে ধাপগুলো দেখাতে বলেন, আর পাঁচ মিনিটে নিজেই মোট হিসাব মিলিয়ে নেন।"},
          bad: {en: "Next time he again asks \"which is cheaper?\", and again gets an answer he can't check.", bn: "পরের বারও তিনি জিজ্ঞেস করেন \"কোনটা সস্তা?\", আর আবারও এমন উত্তর পান যা যাচাই করার উপায় নেই।"}}
      ],
      trust: {h: {en: "How strong is Sabbir's money sense now?", bn: "টাকার হিসাবে সাব্বির এখন কতটা পাকা?"}, l: [
        {en: "Fragile. A confident number and a pushy agent decided.", bn: "নড়বড়ে। আত্মবিশ্বাসী সংখ্যা আর তাড়া দেওয়া এজেন্টই সিদ্ধান্তটা নিয়ে ফেলেছে।"},
        {en: "Improving. He checks some numbers, but not the ones that matter most.", bn: "উন্নতি হচ্ছে। কিছু সংখ্যা মেলান, কিন্তু সবচেয়ে জরুরিগুলো না।"},
        {en: "Strong. AI explains, the calculator counts, the contract decides.", bn: "পাকা। AI বোঝায়, ক্যালকুলেটর গোনে, আর চুক্তি দেয় আসল তথ্য।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Use AI for the method, a calculator for the answer, and the document for the facts.", bn: "পদ্ধতির জন্য AI, উত্তরের জন্য ক্যালকুলেটর, আর তথ্যের জন্য কাগজপত্র।"},
    {en: "Ask it to show each step. A number you can't trace is a number you can't trust.", bn: "প্রতিটা ধাপ দেখাতে বলুন। যে সংখ্যা কোথা থেকে এল বোঝা যায় না, তাকে বিশ্বাস করা যায় না।"},
    {en: "Compare the total you will pay, including fees, not the headline rate.", bn: "বিজ্ঞাপনের রেট না, ফি সহ সব মিলিয়ে কত দিতে হবে সেটা তুলনা করুন।"}
  ],
  tryIt: {en: "Give an AI tool a simple sum with one useless extra sentence (\"…and three of the apples were green\"). See if it gets confused. Then ask it to solve the same sum using code.", bn: "যেকোনো AI টুলকে একটা সহজ অঙ্ক দিন, সাথে একটা অদরকারি বাক্য জুড়ে দিন (\"…আর ৩টা আপেল সবুজ ছিল\")। দেখুন সে গুলিয়ে ফেলে কিনা। তারপর একই অঙ্ক কোড চালিয়ে করতে বলুন।"},
  discuss: [
    {en: "Have you or your family ever been surprised by the real cost of a loan, an EMI or a phone package?", bn: "আপনি বা আপনার পরিবার কি কখনো কোনো ঋণ, ইএমআই বা মোবাইল প্যাকেজের আসল খরচ দেখে অবাক হয়েছেন?"},
    {en: "Why is a partly-right answer more dangerous than a fully wrong one?", bn: "পুরো ভুল উত্তরের চেয়ে আধা-ঠিক উত্তর কেন বেশি বিপজ্জনক?"},
    {en: "Which numbers in your work or study should never come straight from AI without a check?", bn: "আপনার কাজ বা পড়াশোনায় কোন সংখ্যাগুলো যাচাই না করে কখনোই সরাসরি AI থেকে নেওয়া উচিত না?"}
  ],
  links: [
    {n: "Apple: GSM-Symbolic", u: "https://machinelearning.apple.com/research/gsm-symbolic", d: {en: "The study from this chapter on AI and maths.", bn: "AI আর অঙ্ক নিয়ে এই অধ্যায়ের গবেষণা।"}},
    {n: "Bangladesh Bank", u: "https://www.bb.org.bd/", d: {en: "Official rules and notices for bank loans.", bn: "ব্যাংক ঋণের অফিসিয়াল নিয়ম আর নোটিশ।"}}
  ]
};
