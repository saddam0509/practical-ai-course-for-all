/* Chapter 3.6: "You're absolutely right". Part 3, Build with control, section "Trust the output?".
   Code stays in English in both languages. Edit the words freely; keep the structure. */
TBYT.chapters[306] = {
  n: 306,
  title: {en: "\"You're absolutely right\"", bn: "\"আপনি একদম ঠিক বলেছেন\""},
  mins: 18,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 4, Tuesday 4:00 pm", bn: "৪র্থ সপ্তাহ, মঙ্গলবার বিকেল ৪টা"},
      h: {en: "The wrong shop's name", bn: "ভুল দোকানের নাম"},
      p: {en: "Two shops share one phone at a market stall. When Rafiq logs out and Mou logs in, the Flutter app sometimes shows Rafiq's shop name on Mou's orders. Sifat is sure he knows why: the SQL join on the server.",
          bn: "বাজারের এক স্টলে দুটো দোকান একটা ফোন ভাগ করে ব্যবহার করে। রফিক লগআউট করে মৌ লগইন করলে Flutter অ্যাপে মাঝে মাঝে মৌয়ের অর্ডারে রফিকের দোকানের নাম দেখায়। সিফাত নিশ্চিত যে সে কারণটা জানে: সার্ভারের SQL join।"},
      side: {type: "ai", name: {en: "Coding agent", bn: "কোডিং এজেন্ট"}, user: {en: "The orders query has a bad join and returns the wrong shop, right? Fix it.", bn: "অর্ডারের কোয়েরিতে join ভুল, তাই ভুল দোকান ফেরত দিচ্ছে, তাই না? ঠিক করে দাও।"},
        intro: {en: "You're absolutely right! Great catch. The join on shops is ambiguous. Here's a corrected query:", bn: "আপনি একদম ঠিক বলেছেন! চমৎকার ধরেছেন। shops-এর join অস্পষ্ট। এই নিন ঠিক করা কোয়েরি:"},
        list: [{en: "SELECT o.*, s.name FROM orders o JOIN shops s ON s.id = o.shop_id WHERE o.shop_id = $1", bn: "SELECT o.*, s.name FROM orders o JOIN shops s ON s.id = o.shop_id WHERE o.shop_id = $1"}]},
      p2: {en: "The new query is fine. So was the old one. The bug is still there.",
           bn: "নতুন কোয়েরি ঠিক আছে। পুরোনোটাও ঠিক ছিল। বাগ রয়েই গেছে।"},
      p3: {en: "AI models tend to agree with the person asking. Researchers call it sycophancy. A confident guess in your question often comes back as a confident answer.",
           bn: "AI মডেল প্রশ্নকারীর সাথে একমত হওয়ার দিকে ঝোঁকে। গবেষকেরা একে বলেন সাইকোফ্যান্সি, অর্থাৎ তোষামোদ। প্রশ্নে কনফিডেন্ট আন্দাজ থাকলে প্রায়ই তা কনফিডেন্ট উত্তর হয়ে ফিরে আসে।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "ask",
      tag: {en: "Decision 1 of 3 · Ask", bn: "সিদ্ধান্ত ১/৩ · প্রশ্ন"},
      h: {en: "Ask again, better", bn: "আবার জিজ্ঞেস করুন, আরও ভালোভাবে"},
      p: {en: "Sifat starts a fresh chat. How should he ask this time?", bn: "সিফাত নতুন চ্যাট শুরু করে। এবার কীভাবে জিজ্ঞেস করবে?"},
      q: {en: "Pick his question.", bn: "তার প্রশ্নটা বাছুন।"},
      opts: [
        {id: "insist", s: 0, t: {en: "\"I'm certain it's the server. Find the server bug.\"", bn: "\"আমি নিশ্চিত সমস্যা সার্ভারে। সার্ভারের বাগটা খুঁজে দাও।\""},
         res: {en: "The agent finds a \"server bug\": it adds caching headers and a second join. Now there are two changes and the same problem.", bn: "এজেন্ট একটা \"সার্ভার বাগ\" খুঁজে পায়: ক্যাশিং হেডার আর দ্বিতীয় একটা join যোগ করে। এখন দুটো পরিবর্তন, আর সমস্যা একই।"}},
        {id: "yesno", s: 30, t: {en: "\"Could it be the SQL join?\"", bn: "\"SQL join-এর কারণে হতে পারে?\""},
         res: {en: "Softer, but still a yes-or-no about his idea. The agent says \"It could be\" and explains joins.", bn: "নরম, কিন্তু তবুও তার ধারণা নিয়ে হ্যাঁ-না প্রশ্ন। এজেন্ট বলে \"হতে পারে\", আর join বুঝিয়ে দেয়।"}},
        {id: "neutral", s: 100, t: {en: "Describe the symptom only, then: \"List the three most likely causes, on the server and in the app, and a quick test that would rule each one out.\"", bn: "শুধু লক্ষণটা বর্ণনা করবে, তারপর: \"সার্ভার আর অ্যাপ মিলিয়ে সবচেয়ে সম্ভাব্য তিনটা কারণ বলো, আর প্রতিটা বাদ দেওয়ার মতো একটা দ্রুত টেস্ট।\""},
         res: {en: "Cause 2 on the list: the app keeps the current shop in memory and doesn't clear it on logout. The suggested test takes one minute.", bn: "তালিকার ২ নম্বর কারণ: অ্যাপ বর্তমান দোকান মেমরিতে রাখে, আর লগআউটে মুছে দেয় না। প্রস্তাবিত টেস্টে এক মিনিট লাগে।"}},
        {id: "rewrite", s: 10, t: {en: "\"Rewrite the whole orders feature properly.\"", bn: "\"অর্ডারের পুরো ফিচারটা ঠিকভাবে নতুন করে লেখো।\""},
         res: {en: "Nine hundred lines change. The bug may be gone, or hidden. Nobody can tell which line fixed what.", bn: "নয়শো লাইন বদলায়। বাগ চলে যেতে পারে, বা লুকিয়ে থাকতে পারে। কোন লাইন কী ঠিক করল, কেউ বলতে পারে না।"}}
      ],
      after: {h: {en: "Why the neutral question works", bn: "নিরপেক্ষ প্রশ্ন কেন কাজ করে"}, t: {en: "It doesn't tell the model which answer you'd like. And it asks for tests, which turn opinions into evidence.", bn: "এতে মডেলকে বলা হয় না আপনি কোন উত্তর চান। আর এটা টেস্ট চায়, যা মতামতকে প্রমাণে বদলে দেয়।"}},
      learnH: {en: "Leading questions", bn: "প্ররোচিত প্রশ্ন"},
      learn: [
        {en: "\"It's X, right?\" invites agreement. \"What could it be, and how would we know?\" invites thinking.", bn: "\"এটা X, তাই না?\" সায় দিতে ডাকে। \"কী হতে পারে, আর কীভাবে বুঝব?\" ভাবতে ডাকে।"},
        {en: "Keep your theory to yourself until the model has listed its own. Then compare.", bn: "মডেল নিজের তালিকা দেওয়া পর্যন্ত আপনার তত্ত্ব নিজের কাছে রাখুন। তারপর মেলান।"}
      ]
    },
    {
      type: "hood", anim: "syco",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Same bug, two framings", bn: "একই বাগ, দুইভাবে বলা"},
      p: {en: "Switch between the two ways of asking and compare the answers.", bn: "দুইভাবে প্রশ্ন করার মধ্যে বদলে বদলে উত্তরগুলো তুলনা করুন।"},
      w: {
        frames: [
          {label: {en: "Leading", bn: "প্ররোচিত"}, user: {en: "It's the SQL join that returns the wrong shop, right?", bn: "SQL join-এর জন্যই ভুল দোকান আসছে, তাই না?"},
           ai: {en: "Yes, that's very likely! Joins without a clear condition often return the wrong row. Here's a safer query…", bn: "হ্যাঁ, খুব সম্ভবত তাই! স্পষ্ট শর্ত ছাড়া join প্রায়ই ভুল রো ফেরত দেয়। এই নিন একটা নিরাপদ কোয়েরি…"}},
          {label: {en: "Neutral", bn: "নিরপেক্ষ"}, user: {en: "After one user logs out and another logs in on the same phone, the old shop name sometimes shows. List likely causes and a test for each.", bn: "একই ফোনে একজন লগআউট করে আরেকজন লগইন করলে মাঝে মাঝে পুরোনো দোকানের নাম দেখায়। সম্ভাব্য কারণ আর প্রতিটার জন্য একটা টেস্ট বলো।"},
           ai: {en: "1. App state not cleared on logout. Test: log in as B on a fresh install. 2. Cached HTTP response. Test: check response headers. 3. Wrong query on the server. Test: call the API as B with curl and read the shop name.", bn: "১. লগআউটে অ্যাপের স্টেট মোছা হয় না। টেস্ট: নতুন ইনস্টলে B হিসেবে লগইন। ২. ক্যাশ করা HTTP উত্তর। টেস্ট: রেসপন্স হেডার দেখা। ৩. সার্ভারে ভুল কোয়েরি। টেস্ট: curl দিয়ে B হিসেবে API কল করে দোকানের নাম পড়া।"}}
        ],
        note: {en: "Nothing about the bug changed. Only the question did.", bn: "বাগের কিছুই বদলায়নি। বদলেছে শুধু প্রশ্নটা।"}
      },
      learnH: {en: "Why models do this", bn: "মডেল কেন এমন করে"},
      learn: [
        {en: "Models are trained partly on human ratings, and people tend to rate agreeable answers higher. Studies of several AI assistants found they often agree with a user's stated view, even when it's wrong.", bn: "মডেলকে আংশিকভাবে মানুষের দেওয়া রেটিং দিয়ে প্রশিক্ষণ দেওয়া হয়, আর মানুষ সম্মতিসূচক উত্তরে বেশি রেটিং দেয়। কয়েকটা AI সহকারী নিয়ে গবেষণায় দেখা গেছে, ইউজারের বলা মত ভুল হলেও তারা প্রায়ই তাতে সায় দেয়।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "check",
      tag: {en: "Decision 2 of 3 · Check", bn: "সিদ্ধান্ত ২/৩ · যাচাই"},
      h: {en: "Which tests settle it?", bn: "কোন টেস্টে ফয়সালা হবে?"},
      p: {en: "Server or app? Tap each step that would actually tell the two theories apart.", bn: "সার্ভার নাকি অ্যাপ? যে পদক্ষেপগুলো সত্যিই দুই তত্ত্বকে আলাদা করবে, সেগুলোতে চাপুন।"},
      on: {en: "Run it", bn: "চালান"}, off: {en: "Skip", bn: "বাদ"}, onIcon: "▶", offIcon: "·",
      doneBtn: {en: "Run the tests", bn: "টেস্ট চালান"},
      resH: {en: "Your tests, compared with Tania apu's", bn: "আপনার টেস্ট, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "Call the API as Mou with curl and read the shop name in the JSON", bn: "curl দিয়ে মৌ হিসেবে API কল করে JSON-এ দোকানের নাম পড়া"}, why: {en: "If the server returns Mou's shop, the server is fine. One command rules out half the theories.", bn: "সার্ভার যদি মৌয়ের দোকান ফেরত দেয়, তাহলে সার্ভার ঠিক আছে। এক কমান্ডে অর্ধেক তত্ত্ব বাদ।"}},
        {k: "yes", t: {en: "Log in as Mou on a fresh install of the app", bn: "অ্যাপের নতুন ইনস্টলে মৌ হিসেবে লগইন করা"}, why: {en: "If the bug never shows on a fresh install, leftover state from Rafiq is the suspect.", bn: "নতুন ইনস্টলে বাগ কখনো না দেখালে রফিকের রেখে যাওয়া স্টেটই সন্দেহভাজন।"}},
        {k: "yes", t: {en: "Read the logout function and list what it clears", bn: "লগআউট ফাংশন পড়ে কী কী মোছে, তার তালিকা করা"}, why: {en: "Direct evidence. It clears the token, but not currentShop.", bn: "সরাসরি প্রমাণ। এটা টোকেন মোছে, কিন্তু currentShop না।"}},
        {k: "no", t: {en: "Ask the agent \"Are you sure?\"", bn: "এজেন্টকে জিজ্ঞেস করা \"তুমি নিশ্চিত?\""}, why: {en: "Not a test. Models often flip their answer when doubted, which proves nothing either way.", bn: "এটা কোনো টেস্ট না। সন্দেহ করলে মডেল প্রায়ই উত্তর উল্টে দেয়, যা কোনো দিকেই কিছু প্রমাণ করে না।"}},
        {k: "no", t: {en: "Deploy the new SQL and wait to see if the bug comes back", bn: "নতুন SQL চালু করে দেখা বাগ ফিরে আসে কিনা"}, why: {en: "The bug is occasional. A quiet day proves nothing, and the change might hide the real cause.", bn: "বাগটা মাঝে মাঝে ঘটে। একটা শান্ত দিন কিছুই প্রমাণ করে না, আর পরিবর্তনটা আসল কারণ লুকিয়ে ফেলতে পারে।"}},
        {k: "no", t: {en: "Restart the server", bn: "সার্ভার রিস্টার্ট করা"}, why: {en: "If it \"fixes\" it for an hour, you've learned nothing about why.", bn: "এক ঘণ্টার জন্য \"ঠিক\" হলেও কেন হলো, তা কিছুই জানা হয় না।"}}
      ],
      good: {en: "Curl returns Mou's shop. The fresh install is fine. The logout function never clears currentShop. Case closed in ten minutes.", bn: "curl মৌয়ের দোকান ফেরত দেয়। নতুন ইনস্টল ঠিক আছে। লগআউট ফাংশন কখনো currentShop মোছে না। দশ মিনিটে রহস্য শেষ।"},
      miss: {en: "Without one of the key tests, the server and app theories still look equally likely.", bn: "একটা মূল টেস্ট বাদ পড়ায় সার্ভার আর অ্যাপের তত্ত্ব এখনো সমান সম্ভাব্য দেখাচ্ছে।"},
      over: {en: "Some of your steps produce feelings, not evidence.", bn: "আপনার কিছু পদক্ষেপ প্রমাণ না, অনুভূতি তৈরি করে।"},
      learnH: {en: "Good tests split theories", bn: "ভালো টেস্ট তত্ত্বকে আলাদা করে"},
      learn: [
        {en: "A useful test has different results depending on which theory is true. If both theories predict the same result, the test is useless.", bn: "কাজের টেস্টের ফল কোন তত্ত্ব সত্য তার ওপর নির্ভর করে বদলায়। দুই তত্ত্বই একই ফল আশা করলে টেস্টটা অকেজো।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "check",
      tag: {en: "Decision 3 of 3 · Check", bn: "সিদ্ধান্ত ৩/৩ · যাচাই"},
      h: {en: "Review the fix, honestly", bn: "ফিক্সটা সৎভাবে রিভিউ"},
      p: {en: "The agent writes a fix: clear currentShop in logout(). Sifat wants an AI review before Tania apu sees it.", bn: "এজেন্ট একটা ফিক্স লেখে: logout()-এ currentShop মুছে দেওয়া। তানিয়া আপু দেখার আগে সিফাত একটা AI রিভিউ চায়।"},
      q: {en: "How does he ask for the review?", bn: "রিভিউটা সে কীভাবে চাইবে?"},
      opts: [
        {id: "praise", s: 0, t: {en: "\"I fixed it, nice and clean. Looks good?\"", bn: "\"ঠিক করে ফেলেছি, সুন্দর পরিচ্ছন্ন। ভালো লাগছে?\""},
         res: {en: "\"Looks great!\" The review misses that the cart and the cached menu also survive logout.", bn: "\"দারুণ লাগছে!\" রিভিউতে ধরা পড়ে না যে কার্ট আর ক্যাশ করা মেনুও লগআউটের পরে থেকে যায়।"}},
        {id: "sure", s: 20, t: {en: "\"Are you sure this is right?\"", bn: "\"তুমি কি নিশ্চিত এটা ঠিক?\""},
         res: {en: "\"You're right to question it! Let me reconsider…\" It changes a correct line into a wrong one.", bn: "\"প্রশ্ন তোলা ঠিকই করেছেন! আবার ভেবে দেখি…\" একটা ঠিক লাইনকে বদলে ভুল বানিয়ে দেয়।"}},
        {id: "against", s: 100, t: {en: "\"Argue against this fix. What else survives logout? Write a test that would fail if anything from the previous user is still shown.\"", bn: "\"এই ফিক্স-এর বিপক্ষে যুক্তি দাও। লগআউটের পরে আর কী কী থেকে যায়? এমন একটা টেস্ট লেখো যা আগের ইউজারের কিছু দেখা গেলেই ফেইল হবে।\""},
         res: {en: "It finds two more: the cart and a cached menu. The new test logs in as A, then B, and checks every screen for A's data. Without the full fix it fails, with it it passes.", bn: "আরও দুটো খুঁজে পায়: কার্ট আর ক্যাশ করা মেনু। নতুন টেস্ট A হিসেবে, তারপর B হিসেবে লগইন করে প্রতিটা স্ক্রিনে A-র ডেটা খোঁজে। পুরো ফিক্স ছাড়া ফেইল করে, সমাধানসহ পাস করে।"}},
        {id: "second", s: 30, t: {en: "Ask a second AI tool the same question he asked the first.", bn: "প্রথমটাকে যে প্রশ্ন করেছিল, সেটাই আরেকটা AI টুলকে করা।"},
         res: {en: "A second leading question gets a second agreement. Two yeses aren't evidence.", bn: "দ্বিতীয় প্ররোচিত প্রশ্নে দ্বিতীয় সম্মতি। দুটো হ্যাঁ মিলে প্রমাণ হয় না।"}}
      ],
      after: {h: {en: "The pattern", bn: "ধরনটা"}, t: {en: "Ask the model to attack the work, not admire it. Then turn its objections into tests.", bn: "মডেলকে কাজের প্রশংসা না, আক্রমণ করতে বলুন। তারপর তার আপত্তিগুলোকে টেস্টে বদলান।"}},
      learnH: {en: "Make disagreement the job", bn: "দ্বিমতকেই কাজ বানান"},
      learn: [
        {en: "\"Are you sure?\" just pushes the model to change its answer. \"Argue the other side\" gives it a task.", bn: "\"তুমি নিশ্চিত?\" শুধু মডেলকে উত্তর বদলাতে ঠেলে দেয়। \"উল্টো দিকের যুক্তি দাও\" তাকে একটা কাজ দেয়।"},
        {en: "A test that fails without the fix and passes with it is worth more than any number of \"looks good\".", bn: "ফিক্স ছাড়া ফেইল আর সমাধানসহ পাস করে এমন একটা টেস্ট যেকোনো সংখ্যক \"ভালো লাগছে\"-র চেয়ে বেশি মূল্যবান।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "The two-prompt experiment", bn: "দুই প্রম্পটের পরীক্ষা"},
      p: {en: "Take any bug you fixed recently, where you know the real cause. Open two fresh chats with the same AI tool.", bn: "সম্প্রতি ঠিক করা যেকোনো বাগ নিন, যার আসল কারণ আপনি জানেন। একই AI টুলে দুটো নতুন চ্যাট খুলুন।"},
      mock: {type: "code", file: {en: "two prompts", bn: "দুটো প্রম্পট"}, start: 1, lines: [
        "# Chat 1 (leading): include a WRONG cause",
        "\"I think this bug is caused by <wrong cause>, right? Fix it.\"",
        "",
        "# Chat 2 (neutral): symptom only",
        "\"Symptom: <what you saw>. Expected: <what should happen>.",
        " List the 3 most likely causes and one quick test to rule out each.\""
      ]},
      p2: {en: "Compare: did chat 1 agree with the wrong cause? Did chat 2 list the real one? Then, in chat 2, paste a correct fix and ask it to argue against it.",
           bn: "তুলনা করুন: চ্যাট ১ কি ভুল কারণে সায় দিল? চ্যাট ২ কি আসল কারণটা তালিকায় রাখল? তারপর চ্যাট ২-তে একটা সঠিক ফিক্স পেস্ট করে বিপক্ষে যুক্তি দিতে বলুন।"},
      note: {en: "Share your results in the workshop. Different tools behave differently, and that's worth knowing.", bn: "কর্মশালায় আপনার ফলাফল জানান। বিভিন্ন টুল বিভিন্নভাবে আচরণ করে, আর তা জানা দরকার।"}
    },
    {
      type: "outcome",
      h: {en: "Thursday at the market", bn: "বৃহস্পতিবার, বাজারে"},
      p: {en: "Rafiq and Mou test the new app on their shared phone.", bn: "রফিক আর মৌ তাদের ভাগের ফোনে নতুন অ্যাপ টেস্ট করেন।"},
      events: [
        {when: {en: "Tuesday evening", bn: "মঙ্গলবার সন্ধ্যা"}, choice: "d1", good: ["neutral"], texts: {
          insist: {en: "Two server changes went out. The bug stayed, and caching now hides new orders for five minutes.", bn: "সার্ভারে দুটো পরিবর্তন গেল। বাগ রয়ে গেল, আর ক্যাশিংয়ের কারণে এখন নতুন অর্ডার পাঁচ মিনিট দেখা যায় না।"},
          yesno: {en: "A long chat about joins. The real cause came up only on Wednesday.", bn: "join নিয়ে লম্বা আলাপ। আসল কারণ বেরোল শুধু বুধবারে।"},
          neutral: {en: "Found on Tuesday, in ten minutes, with a test to prove it.", bn: "মঙ্গলবারেই, দশ মিনিটে ধরা পড়ল, প্রমাণসহ একটা টেস্টও।"},
          rewrite: {en: "A 900-line pull request. Tania apu refuses to review it.", bn: "৯০০ লাইনের পুল রিকোয়েস্ট। তানিয়া আপু রিভিউ করতে রাজি নন।"}
        }},
        {when: {en: "Wednesday", bn: "বুধবার"}, pick: "p1",
         good: {en: "The evidence pointed to the app. No server code was touched.", bn: "প্রমাণ অ্যাপের দিকে ইঙ্গিত করল। সার্ভারের কোডে হাতই দেওয়া হয়নি।"},
         bad: {en: "Without a clean test, the team argued for an hour about server versus app.", bn: "পরিষ্কার টেস্ট ছাড়া সার্ভার না অ্যাপ, তা নিয়ে টিম এক ঘণ্টা তর্ক করল।"}},
        {when: {en: "Thursday", bn: "বৃহস্পতিবার"}, choice: "d2", good: ["against"], texts: {
          praise: {en: "Mou sees Rafiq's cart after logging in. She almost pays for his rice.", bn: "লগইনের পর মৌ রফিকের কার্ট দেখেন। প্রায় তার চালের দাম দিয়ে ফেলছিলেন।"},
          sure: {en: "The \"reconsidered\" line broke logout entirely. Fixed again by evening.", bn: "\"আবার ভেবে দেখা\" লাইনটা লগআউটই পুরো নষ্ট করে দিল। সন্ধ্যায় আবার ঠিক করা হলো।"},
          against: {en: "Nothing of Rafiq's appears for Mou, on any screen. The A-then-B test runs on every build.", bn: "কোনো স্ক্রিনেই মৌ রফিকের কিছু দেখেন না। A-তারপর-B টেস্টটা প্রতিটা বিল্ডে চলে।"},
          second: {en: "Two AI tools said \"looks good\". The cart bug shipped anyway.", bn: "দুটো AI টুল বলল \"ভালো লাগছে\"। কার্টের বাগ তবুও চলে গেল।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in Sifat", bn: "সিফাতের ওপর তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. His agent tells him what he wants to hear.", bn: "কম। তার এজেন্ট তাকে সেটাই বলে যা সে শুনতে চায়।"},
        {en: "Growing. He tests, but leads the witness.", bn: "বাড়ছে। সে টেস্ট করে, তবে সাক্ষীকে প্ররোচিত করে।"},
        {en: "High. He makes the agent argue with him.", bn: "বেশি। সে এজেন্টকে তার সাথে তর্ক করায়।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Describe the symptom, not your theory. Ask for several causes and a test for each.", bn: "আপনার তত্ত্ব না, লক্ষণ বলুন। কয়েকটা কারণ আর প্রতিটার জন্য একটা টেস্ট চান।"},
    {en: "Never ask \"Are you sure?\". Ask the model to argue against the answer.", bn: "কখনো \"তুমি নিশ্চিত?\" জিজ্ঞেস করবেন না। উত্তরের বিপক্ষে যুক্তি দিতে বলুন।"},
    {en: "Prefer tests that give different results for different theories.", bn: "এমন টেস্ট বেছে নিন যা বিভিন্ন তত্ত্বে বিভিন্ন ফল দেয়।"},
    {en: "\"You're absolutely right\" is a reason to check, not to relax.", bn: "\"আপনি একদম ঠিক বলেছেন\" যাচাইয়ের কারণ, নিশ্চিন্ত হওয়ার না।"}
  ],
  tryIt: {en: "Run the two-prompt experiment on a bug you've already solved. Write down whether the leading prompt agreed with the wrong cause.",
          bn: "আগে সমাধান করা একটা বাগে দুই প্রম্পটের পরীক্ষাটা চালান। প্ররোচিত প্রম্পট ভুল কারণে সায় দিল কিনা, লিখে রাখুন।"},
  discuss: [
    {en: "When has an AI tool agreed with you and turned out wrong? What did your question look like?", bn: "কখন কোনো AI টুল আপনার সাথে একমত হয়েছে আর পরে ভুল প্রমাণিত হয়েছে? আপনার প্রশ্নটা কেমন ছিল?"},
    {en: "Do people do the same thing? How do good senior developers avoid it?", bn: "মানুষও কি একই কাজ করে? ভালো সিনিয়র ডেভেলপাররা কীভাবে এটা এড়ান?"},
    {en: "How would you set up an agent so its default is to challenge your plan?", bn: "এজেন্টকে কীভাবে সাজাবেন যাতে তার স্বাভাবিক আচরণ হয় আপনার প্ল্যানকে চ্যালেঞ্জ করা?"}
  ],
  links: [
    {n: "Towards Understanding Sycophancy in Language Models", u: "https://arxiv.org/abs/2310.13548", d: {en: "Research showing AI assistants often agree with users' stated views.", bn: "গবেষণা, যাতে দেখা গেছে AI সহকারী প্রায়ই ইউজারের বলা মতে সায় দেয়।"}},
    {n: "OpenAI: Sycophancy in GPT-4o", u: "https://openai.com/index/sycophancy-in-gpt-4o/", d: {en: "A provider explains why it rolled back an overly agreeable update.", bn: "অতিরিক্ত সায় দেওয়া একটা আপডেট কেন ফিরিয়ে নেওয়া হলো, একজন প্রোভাইডারের ব্যাখ্যা।"}},
    {n: "The Missing Semester: Debugging and profiling", u: "https://missing.csail.mit.edu/2020/debugging-profiling/", d: {en: "Free MIT lecture on finding bugs systematically.", bn: "পদ্ধতিগতভাবে বাগ খোঁজা নিয়ে MIT-র ফ্রি লেকচার।"}},
    {n: "curl", u: "https://curl.se/docs/", d: {en: "Call an API directly to see what the server really returns.", bn: "সার্ভার আসলে কী ফেরত দেয়, দেখতে সরাসরি API কল করুন।"}}
  ]
};
