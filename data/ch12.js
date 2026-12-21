/* Chapter 12: The leak.
   Theme: what happens to what you paste and share; getting help without giving data away.
   People and the company are made up. The Samsung and shared-link cases are real. */
TBYT.chapters[12] = {
  title: {en: "The leak", bn: "তথ্য ফাঁস"},
  mins: 10,
  screens: [
    {
      type: "scene",
      tag: {en: "Tuesday, 6:20 pm, payroll closes tomorrow", bn: "মঙ্গলবার, সন্ধ্যা ৬:২০, কাল বেতন ফাইনাল"},
      h: {en: "One broken formula", bn: "একটা ভাঙা ফর্মুলা"},
      p: [
        {en: "Tania works in HR at a garments buying house in Uttara. The Eid bonus sheet has 180 staff. Her bonus formula gives the wrong amount for anyone who joined this year.", bn: "তানিয়া উত্তরার একটা গার্মেন্টস বায়িং হাউসের এইচআর-এ কাজ করেন। ঈদ বোনাসের শিটে ১৮০ জন কর্মী। এ বছর যাঁরা জয়েন করেছেন, তাঁদের বেলায় তাঁর বোনাসের ফর্মুলা ভুল হিসাব দিচ্ছে।"}
      ],
      side: {type: "sheet", title: {en: "Eid bonus.xlsx", bn: "ঈদ বোনাস.xlsx"}, cols: [
        {en: "Name", bn: "নাম"}, {en: "Joined", bn: "যোগদান"}, {en: "Basic (৳)", bn: "মূল বেতন (টাকা)"}, {en: "NID", bn: "এনআইডি"}, {en: "Bank account", bn: "ব্যাংক অ্যাকাউন্ট"}, {en: "Bonus", bn: "বোনাস"}], rows: [
        [{en: "Shirin Akter", bn: "শিরিন আক্তার"}, {en: "2019", bn: "২০১৯"}, {en: "38,000", bn: "৩৮,০০০"}, {en: "19XX…", bn: "১৯XX…"}, {en: "02XX…", bn: "০২XX…"}, {en: "19,000", bn: "১৯,০০০"}],
        {hl: true, c: [{en: "Jamal Uddin", bn: "জামাল উদ্দিন"}, {en: "Jul 2026", bn: "জুলাই ২০২৬"}, {en: "30,000", bn: "৩০,০০০"}, {en: "19XX…", bn: "১৯XX…"}, {en: "02XX…", bn: "০২XX…"}, {en: "15,000 ✗", bn: "১৫,০০০ ✗"}]},
        [{en: "…178 more rows", bn: "…আরও ১৭৮টা সারি"}, "", "", "", "", ""]
      ]},
      p2: {en: "Her plan: copy the whole sheet into a free AI chat and type \"fix this\".", bn: "তাঁর প্ল্যান: পুরো শিটটা একটা ফ্রি AI চ্যাটে কপি করে লিখবেন \"ঠিক করে দাও\"।"},
      note: {en: "People and the company in this story are made up. Names and numbers in the sheet are fake.", bn: "গল্পের মানুষ আর প্রতিষ্ঠান কাল্পনিক। শিটের নাম আর নম্বরগুলোও বানানো।"}
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Where does a paste go?", bn: "পেস্ট করা লেখা কোথায় যায়?"},
      p: {en: "Text you paste into an AI chat leaves your computer. What happens next depends on the tool, your account and your settings. Try the switches.", bn: "AI চ্যাটে পেস্ট করা লেখা আপনার কম্পিউটার ছেড়ে বেরিয়ে যায়। তারপর কী হবে, তা নির্ভর করে টুল, অ্যাকাউন্ট আর সেটিংসের ওপর। সুইচগুলো টিপে দেখুন।"},
      w: {
        toggles: [
          {id: "fake", t: {en: "Use 5 rows of fake data", bn: "৫ সারি বানানো ডেটা ব্যবহার"}, on: false},
          {id: "work", t: {en: "Use the company-approved AI tool", bn: "অফিসের অনুমোদিত AI টুল ব্যবহার"}, on: false},
          {id: "share", t: {en: "Share the chat as a public link", bn: "চ্যাটটা পাবলিক লিংক হিসেবে শেয়ার"}, on: false}
        ],
        nodes: [
          {t: {en: "1. Paste all 180 rows", bn: "১. ১৮০টা সারিই পেস্ট করা হলো"}, d: {en: "Names, salaries, NID and bank numbers.", bn: "নাম, বেতন, এনআইডি আর ব্যাংক নম্বর।"}, k: "bad", unless: "fake"},
          {t: {en: "1. Paste 5 made-up rows", bn: "১. ৫টা বানানো সারি পেস্ট করা হলো"}, d: {en: "Same columns, fake people. The formula problem is identical.", bn: "একই কলাম, কিন্তু মানুষগুলো বানানো। ফর্মুলার সমস্যা হুবহু একই।"}, k: "good", need: "fake"},
          {t: {en: "2. Sent to the AI company's servers", bn: "২. AI কোম্পানির সার্ভারে চলে যায়"}, d: {en: "Saved in your chat history, often for a long time.", bn: "আপনার চ্যাট হিস্ট্রিতে থেকে যায়, প্রায়ই অনেক দিন।"}, k: "warn"},
          {t: {en: "3. May be used to train future models", bn: "৩. ভবিষ্যতের মডেলের ট্রেনিংয়ে ব্যবহার হতে পারে"}, d: {en: "On many free personal accounts, unless you turn it off.", bn: "অনেক ফ্রি পার্সোনাল অ্যাকাউন্টে এটাই হয়, যদি না আপনি নিজে বন্ধ করেন।"}, k: "warn", unless: "work"},
          {t: {en: "3. Covered by the company's agreement", bn: "৩. অফিসের চুক্তির আওতায় থাকে"}, d: {en: "Business plans usually promise not to train on your data. Your IT team knows the rules.", bn: "বিজনেস প্ল্যানে সাধারণত কথা দেওয়া থাকে যে আপনার ডেটা দিয়ে ট্রেনিং হবে না। নিয়মটা আপনার আইটি টিম জানে।"}, k: "good", need: "work"},
          {t: {en: "4. Anyone with the link can read it", bn: "৪. লিংক পেলে যে কেউ পড়তে পারে"}, d: {en: "Links get forwarded far beyond the first group.", bn: "লিংক প্রথম গ্রুপ ছাড়িয়ে অনেক দূর পর্যন্ত ফরোয়ার্ড হয়।"}, k: "bad", need: "share"},
          {t: {en: "5. Possibly found by search engines", bn: "৫. সার্চ ইঞ্জিনেও চলে আসতে পারে"}, d: {en: "This really happened with shared AI chats in 2025.", bn: "২০২৫ সালে শেয়ার করা AI চ্যাটের বেলায় সত্যিই এমন হয়েছে।"}, k: "bad", need: "share"}
        ],
        base: {en: "With no care at all, 180 people's private data now lives in places Tania can't control.", bn: "কোনো সাবধানতা না নেওয়ায় ১৮০ জনের ব্যক্তিগত তথ্য এখন এমন জায়গায়, যেটা তানিয়ার নিয়ন্ত্রণে নেই।"},
        notes: [
          {id: "fake", t: {en: "Fake rows solve the same problem and leak nothing.", bn: "বানানো সারি দিয়েও একই সমস্যার সমাধান হয়, আর কিছুই ফাঁস হয় না।"}},
          {id: "work", t: {en: "An approved tool lowers the risk, but even then, share only what the task needs.", bn: "অফিসের অনুমোদিত টুলে ঝুঁকি কম, তবু কাজের জন্য যতটুকু দরকার ততটুকুই দিন।"}},
          {id: "share", t: {en: "A shared link copies everything in the chat, including what you pasted.", bn: "শেয়ার করা লিংকে পুরো চ্যাটটাই যায়, যা পেস্ট করেছেন সেটাও।"}}
        ]
      },
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "Deleting a chat later may not remove every copy straight away.", bn: "পরে চ্যাট মুছে দিলেও সব কপি সাথে সাথে মুছে না-ও যেতে পারে।"},
        {en: "Your salary sheet is also other people's private data. They never agreed to share it.", bn: "আপনার বেতনের শিটে অন্য মানুষের ব্যক্তিগত তথ্য আছে। তাঁরা কখনো এটা শেয়ার করার অনুমতি দেননি।"}
      ]
    },
    {
      type: "pick", id: "p1", skill: "protect",
      tag: {en: "Your move: protect", bn: "আপনার পালা: সুরক্ষা"},
      h: {en: "What does the AI really need?", bn: "AI-এর আসলে কী দরকার?"},
      p: {en: "Tania makes a small sample to paste. Tap what she should remove or replace with fake values.", bn: "পেস্ট করার জন্য তানিয়া ছোট একটা নমুনা বানাচ্ছেন। কোনগুলো সরিয়ে ফেলা বা বানানো মান দিয়ে বদলানো উচিত? সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Remove", bn: "সরাব"}, off: {en: "Keep", bn: "রাখব"},
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "What to remove", bn: "কী সরাতে হবে"},
      items: [
        {k: "yes", t: {en: "Real staff names", bn: "কর্মীদের আসল নাম"}, why: {en: "Replace with Staff A, Staff B. A formula doesn't care who people are.", bn: "কর্মী A, কর্মী B দিয়ে বদলে দিন। কে কোন জন, ফর্মুলার সেটা জানার দরকার নেই।"}},
        {k: "yes", t: {en: "NID numbers", bn: "এনআইডি নম্বর"}, why: {en: "Delete the column. It has nothing to do with the bonus.", bn: "কলামটাই মুছে দিন। বোনাসের সাথে এর কোনো সম্পর্ক নেই।"}},
        {k: "yes", t: {en: "Bank account numbers", bn: "ব্যাংক অ্যাকাউন্ট নম্বর"}, why: {en: "Delete the column. Never needed to fix a formula.", bn: "কলামটাই মুছে দিন। ফর্মুলা ঠিক করতে এটা কখনো লাগে না।"}},
        {k: "yes", t: {en: "Real salary amounts", bn: "আসল বেতনের অঙ্ক"}, why: {en: "Use round fake numbers like 30,000. The maths works the same.", bn: "৩০,০০০-এর মতো গোল, বানানো সংখ্যা দিন। হিসাব একইভাবে চলে।"}},
        {k: "no", t: {en: "Column headings: Joined, Basic, Bonus", bn: "কলামের নাম: যোগদান, মূল বেতন, বোনাস"}, why: {en: "Keep. The AI needs the structure.", bn: "রাখুন। AI-এর শিটের গঠনটা জানা দরকার।"}},
        {k: "no", t: {en: "The current formula and the wrong result", bn: "এখনকার ফর্মুলা আর তার ভুল ফল"}, why: {en: "Keep. This is exactly what needs fixing.", bn: "রাখুন। ঠিক এটাই তো সারাতে হবে।"}},
        {k: "any", t: {en: "Department names", bn: "বিভাগের নাম"}, why: {en: "Either. Harmless on their own, but not needed.", bn: "দুটোই চলে। একা রাখলে ক্ষতি নেই, তবে দরকারও নেই।"}}
      ],
      good: {en: "Clean. The AI sees the problem, not the people.", bn: "একদম পরিষ্কার। AI সমস্যাটা দেখে, মানুষগুলোকে না।"},
      miss: {en: "Some personal data is still in the sample. None of it helps fix the formula.", bn: "নমুনায় এখনো কিছু ব্যক্তিগত তথ্য রয়ে গেছে। ফর্মুলা ঠিক করতে এর কোনোটাই লাগে না।"},
      over: {en: "You removed what the AI needs to understand the sheet. Remove people, keep the structure.", bn: "শিটটা বুঝতে AI-এর যা দরকার, সেটাও সরিয়ে দিয়েছেন। মানুষগুলো সরান, গঠনটা রাখুন।"}
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Ask for the formula the safe way", bn: "নিরাপদভাবে ফর্মুলা চান"},
      p: {en: "The rule: bonus is half of basic. People who joined this year get a share for the months they worked. Write Tania's request.", bn: "নিয়ম: বোনাস মূল বেতনের অর্ধেক। এ বছর যাঁরা জয়েন করেছেন, তাঁরা যত মাস কাজ করেছেন সেই হারে পাবেন। তানিয়ার প্রম্পটটা লিখুন।"},
      weak: {en: "Weak: [pastes 180 rows] \"fix this\"", bn: "দুর্বল প্রম্পট: [১৮০ সারি পেস্ট] \"ঠিক করো\""},
      ph: {en: "Write the request here…", bn: "এখানে প্রম্পট লিখুন…"},
      resH: {en: "Your request, checked", bn: "আপনার প্রম্পট, যাচাই করে দেখা হলো"},
      parts: [
        {id: "cols", n: {en: "The layout", bn: "শিটের গঠন"}, d: {en: "Says which columns hold what.", bn: "কোন কলামে কী আছে, সেটা বলে দেয়।"}, re: "column|col |cell|B2|C2|layout|কলাম|সেল"},
        {id: "rule", n: {en: "The rule", bn: "নিয়ম"}, d: {en: "Explains the bonus rule, including new joiners.", bn: "বোনাসের নিয়ম বলে দেয়, নতুনদের বেলায় কী হবে সেটাসহ।"}, re: "half|50|month|join|prorat|অর্ধেক|৫০|মাস|যোগ"},
        {id: "fake", n: {en: "Fake data", bn: "ভুয়া ডেটা"}, d: {en: "Uses or mentions sample or made-up data.", bn: "নমুনা বা বানানো ডেটা ব্যবহার করে, বা সেটা উল্লেখ করে।"}, re: "sample|fake|dummy|made.up|example data|নমুনা|ভুয়া|বানানো|উদাহরণ"},
        {id: "test", n: {en: "Test cases", bn: "টেস্টের উদাহরণ"}, d: {en: "Gives a known answer to check against, or asks for tests.", bn: "মিলিয়ে দেখার জন্য একটা জানা উত্তর দেয়, বা টেস্ট করতে বলে।"}, re: "should (be|give|get)|expect|test|check|e\\.g\\.|for example|হওয়া উচিত|পরীক্ষা|যাচাই|যেমন|উদাহরণ"},
        {id: "explain", n: {en: "Explain it", bn: "ব্যাখ্যা"}, d: {en: "Asks the AI to explain how the formula works.", bn: "ফর্মুলাটা কীভাবে কাজ করে, সেটা বুঝিয়ে বলতে বলে।"}, re: "explain|step|how it works|why|বুঝিয়ে|ব্যাখ্যা|ধাপে|কীভাবে কাজ"}
      ],
      strong: {en: "Excel help, using sample data only. Column B is join date, column C is basic salary, the bonus goes in column D. Rule: bonus is 50% of basic. If someone joined in 2026, they get it only for the full months worked by 31 December. Example: joined 1 July 2026 with basic 30,000 should give 7,500. Write the formula for D2, explain each part in simple steps, and tell me what happens with a blank join date.", bn: "এক্সেলে একটু সাহায্য দরকার, শুধু নমুনা ডেটা দিচ্ছি। কলাম B-তে যোগদানের তারিখ, কলাম C-তে মূল বেতন, বোনাস যাবে কলাম D-তে। নিয়ম: বোনাস মূল বেতনের ৫০%। কেউ ২০২৬ সালে জয়েন করলে ৩১ ডিসেম্বর পর্যন্ত যত পূর্ণ মাস কাজ করেছেন, শুধু সেই হারে পাবেন। উদাহরণ: ১ জুলাই ২০২৬-এ জয়েন করেছেন, মূল বেতন ৩০,০০০ হলে বোনাস হবে ৭,৫০০। D2-এর জন্য ফর্মুলা লিখে দাও, প্রতিটা অংশ সহজ ধাপে বুঝিয়ে বলো, আর যোগদানের তারিখ ফাঁকা থাকলে কী হবে সেটাও জানাও।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "A known answer (7,500) lets you test the formula in seconds.", bn: "একটা জানা উত্তর (৭,৫০০) থাকলে কয়েক সেকেন্ডেই ফর্মুলা টেস্ট করা যায়।"},
        {en: "Asking about blank cells catches the cases that break real sheets.", bn: "ফাঁকা সেলের কথা জিজ্ঞেস করলে সেই সমস্যাটা ধরা পড়ে, যেটা আসল শিটে গোলমাল বাধায়।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Test the new formula", bn: "নতুন ফর্মুলাটা টেস্ট করুন"},
      p: {en: "The AI gives a formula and says \"this handles all cases\". Tania tries it on four test rows and works each one out by hand.", bn: "AI একটা ফর্মুলা দিয়ে বলে, \"এটা সব ক্ষেত্রেই কাজ করবে\"। তানিয়া চারটা টেস্ট সারিতে চালিয়ে হাতে হিসাব করে মেলান।"},
      task: {en: "Open the hand calculation for each row. Is the formula's result correct?", bn: "প্রতিটা সারির হাতের হিসাব খুলে দেখুন। ফর্মুলার ফল কি ঠিক?"},
      openBtn: {en: "Work it out by hand", bn: "হাতে হিসাব করুন"},
      opts: [{k: "ok", t: {en: "Correct", bn: "ঠিক"}}, {k: "wrong", t: {en: "Wrong", bn: "ভুল"}}],
      over: {en: "You trusted \"this handles all cases\" more than it deserved. Test rows are how you find out.", bn: "\"এটা সব ক্ষেত্রেই কাজ করবে\" কথাটায় যতটা ভরসা করা যায়, তার চেয়ে বেশি করেছেন। টেস্ট সারি চালালেই আসল চিত্রটা বোঝা যায়।"},
      under: {en: "You expected more errors than there were. Good caution, and now you know which cases to fix.", bn: "যত ভুল ছিল, তার চেয়ে বেশি আন্দাজ করেছিলেন। এই সাবধানতা ভালো, আর এখন জানেন কোন জায়গাগুলো ঠিক করতে হবে।"},
      resH: {en: "What the test showed", bn: "টেস্টে যা পাওয়া গেল"},
      claims: [
        {a: "ok", t: {en: "Staff A: joined 2019, basic 38,000 → bonus 19,000", bn: "কর্মী A: জয়েন ২০১৯, মূল বেতন ৩৮,০০০ → বোনাস ১৯,০০০"}, src: {en: "Half of 38,000 is 19,000.", bn: "৩৮,০০০-এর অর্ধেক ১৯,০০০।"}, why: {en: "Correct.", bn: "ঠিক।"}},
        {a: "ok", t: {en: "Staff B: joined 1 July 2026, basic 30,000 → bonus 7,500", bn: "কর্মী B: জয়েন ১ জুলাই ২০২৬, মূল বেতন ৩০,০০০ → বোনাস ৭,৫০০"}, src: {en: "15,000 × 6 of 12 months = 7,500.", bn: "১৫,০০০ × (৬ ÷ ১২) = ৭,৫০০।"}, why: {en: "Correct, matching the example she gave.", bn: "ঠিক, তাঁর দেওয়া উদাহরণের সাথে মিলে যায়।"}},
        {a: "wrong", t: {en: "Staff C: joined 15 March 2026, basic 30,000 → bonus 12,500", bn: "কর্মী C: জয়েন ১৫ মার্চ ২০২৬, মূল বেতন ৩০,০০০ → বোনাস ১২,৫০০"}, src: {en: "Full months worked: April to December = 9. 15,000 × 9 ÷ 12 = 11,250.", bn: "পূর্ণ মাস: এপ্রিল থেকে ডিসেম্বর = ৯। ১৫,০০০ × ৯ ÷ ১২ = ১১,২৫০।"}, why: {en: "Wrong. The formula counted March too. People who join mid-month break it.", bn: "ভুল। ফর্মুলা মার্চকেও গুনেছে। মাসের মাঝখানে জয়েন করলে গোলমাল হয়।"}},
        {a: "wrong", t: {en: "Staff D: join date blank, basic 25,000 → bonus 12,500", bn: "কর্মী D: যোগদানের তারিখ ফাঁকা, মূল বেতন ২৫,০০০ → বোনাস ১২,৫০০"}, src: {en: "A blank date should be flagged for HR to check, not paid in full.", bn: "ফাঁকা তারিখ হলে এইচআর-কে দিয়ে যাচাই করানোর জন্য আলাদা করে দেখানো উচিত, পুরো টাকা দেওয়া না।"}, why: {en: "Wrong. Excel treats a blank date as a very old date, so it pays a full bonus.", bn: "ভুল। এক্সেল ফাঁকা তারিখকে অনেক পুরোনো তারিখ ধরে নেয়, তাই পুরো বোনাস দিয়ে দেয়।"}}
      ],
      learnH: {en: "Why test rows matter", bn: "টেস্ট সারি কেন জরুরি"},
      learn: [
        {en: "\"This handles all cases\" is a sentence, not a test. Try the normal case, the edge case and the empty case.", bn: "\"এটা সব ক্ষেত্রেই কাজ করবে\" একটা কথা মাত্র, প্রমাণ না। সাধারণ, সীমানার আর ফাঁকা, তিন রকম ক্ষেত্রেই চালিয়ে দেখুন।"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "Imran wants the fix too", bn: "ইমরানেরও সমাধানটা লাগবে"},
      p: {en: "Imran runs HR at the Chattogram branch. He messages the 60-person office WhatsApp group: \"Tania apu, can you share that AI chat here?\"", bn: "ইমরান চট্টগ্রাম শাখার এইচআর দেখেন। তিনি ৬০ জনের অফিস হোয়াটসঅ্যাপ গ্রুপে লেখেন: \"তানিয়া আপু, ওই AI চ্যাটটা এখানে শেয়ার করবেন?\""},
      q: {en: "Tania should…", bn: "তানিয়ার উচিত…"},
      opts: [
        {id: "link", s: 0, t: {en: "Post the shared chat link in the group.", bn: "গ্রুপে চ্যাটের শেয়ার লিংক দেওয়া।"},
          res: {en: "The link shows everything in that chat. If she pasted real data earlier, 60 people, and whoever they forward it to, can now read it.", bn: "লিংকে ওই চ্যাটের সবকিছু দেখা যায়। আগে আসল ডেটা পেস্ট করে থাকলে এখন ৬০ জন, আর তাঁরা যাকে যাকে ফরোয়ার্ড করবেন, সবাই সেটা পড়তে পারবেন।"}},
        {id: "shot", s: 20, t: {en: "Screenshot the whole chat and post it.", bn: "পুরো চ্যাটের স্ক্রিনশট নিয়ে পোস্ট করা।"},
          res: {en: "Screenshots spread just as easily, and the group can't copy the formula from a picture.", bn: "স্ক্রিনশটও একইভাবে ছড়ায়, আর ছবি থেকে গ্রুপের কেউ ফর্মুলাটা কপিও করতে পারে না।"}},
        {id: "sheet", s: 0, t: {en: "Send Imran the full bonus sheet so he can see it working.", bn: "কাজ করছে দেখাতে ইমরানকে পুরো বোনাসের শিটটা পাঠিয়ে দেওয়া।"},
          res: {en: "Imran doesn't need 180 colleagues' salaries and bank numbers. Now they sit in one more phone.", bn: "১৮০ জন সহকর্মীর বেতন আর ব্যাংক নম্বর ইমরানের দরকার নেই। এখন সেগুলো আরেকটা ফোনে চলে গেল।"}},
        {id: "formula", s: 100, t: {en: "Message Imran directly with just the tested formula, the rule, and the 4 test rows.", bn: "ইমরানকে সরাসরি শুধু টেস্ট করা ফর্মুলা, নিয়ম আর ৪টা টেস্ট সারি পাঠানো।"},
          res: {en: "Imran gets everything useful, including the tests to check his own sheet. Nothing private moves.", bn: "ইমরান দরকারি সবকিছু পান, নিজের শিট যাচাই করার টেস্টসহ। কোনো ব্যক্তিগত তথ্য কোথাও যায় না।"}}
      ],
      after: {h: {en: "Share the result, not the chat", bn: "চ্যাট না, ফলটা শেয়ার করুন"}, t: {en: "Copy out what's useful. A chat link carries everything you ever typed into it.", bn: "যা কাজের, সেটুকু আলাদা করে দিন। চ্যাটের লিংকে আপনার লেখা সবকিছুই থাকে।"}},
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "Before sharing any chat link, scroll to the top and read the whole chat as a stranger would.", bn: "কোনো চ্যাট লিংক শেয়ার করার আগে একদম ওপরে গিয়ে একজন অচেনা মানুষের চোখে পুরো চ্যাটটা পড়ে দেখুন।"}
      ]
    },
    {
      type: "case",
      h: {en: "Company code in a chatbot, and private chats in search results", bn: "চ্যাটবটে কোম্পানির কোড, আর সার্চে ব্যক্তিগত চ্যাট"},
      p: [
        {en: "In 2023, Samsung engineers pasted internal source code into ChatGPT to get help. In May 2023, Samsung banned staff from using generative AI tools on company devices.", bn: "২০২৩ সালে স্যামসাংয়ের ইঞ্জিনিয়াররা সাহায্য পেতে ChatGPT-তে কোম্পানির ভেতরের সোর্স কোড পেস্ট করেন। ২০২৩ সালের মে মাসে স্যামসাং কোম্পানির ডিভাইসে কর্মীদের জেনারেটিভ AI টুল ব্যবহার বন্ধ করে দেয়।"},
        {en: "In mid-2025, reporters found thousands of shared ChatGPT conversations showing up in Google search, some with personal details. Users had ticked an option to make the link discoverable. OpenAI then removed that option.", bn: "২০২৫ সালের মাঝামাঝি সাংবাদিকরা দেখেন, শেয়ার করা হাজার হাজার ChatGPT কথোপকথন গুগল সার্চে চলে আসছে, কিছুতে ব্যক্তিগত তথ্যও ছিল। ব্যবহারকারীরা লিংকটা সার্চে খুঁজে পাওয়ার একটা অপশনে টিক দিয়েছিলেন। এরপর OpenAI সেই অপশনটা তুলে দেয়।"}
      ],
      lesson: {en: "Assume anything you paste or share may travel further than you planned.", bn: "ধরে নিন, যা পেস্ট বা শেয়ার করেন, তা আপনার ধারণার চেয়েও দূরে যেতে পারে।"},
      src: {en: "Bloomberg, May 2023 (Samsung); Fast Company, July 2025, and OpenAI, August 2025 (shared links)", bn: "Bloomberg, মে ২০২৩ (স্যামসাং); Fast Company, জুলাই ২০২৫, এবং OpenAI, আগস্ট ২০২৫ (শেয়ার করা লিংক)"}
    },
    {
      type: "outcome",
      h: {en: "Eid bonus day", bn: "ঈদ বোনাসের দিন"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "The paste", bn: "পেস্ট"}, pick: "p1",
          good: {en: "Five fake rows went into the chat. No one's salary or bank number ever left the office.", bn: "চ্যাটে গেছে পাঁচটা বানানো সারি। কারো বেতন বা ব্যাংক নম্বর অফিসের বাইরে যায়নি।"},
          bad: {en: "Real salaries and ID numbers are now in a chat history on a personal account. IT later asks every team to report what they pasted.", bn: "আসল বেতন আর পরিচয় নম্বর এখন একটা পার্সোনাল অ্যাকাউন্টের চ্যাট হিস্ট্রিতে। পরে আইটি প্রতিটা টিমকে জানাতে বলে, কে কী পেস্ট করেছে।"}},
        {when: {en: "Payday", bn: "বেতনের দিন"}, claims: "c1", need: {2: "wrong", 3: "wrong"},
          good: {en: "Tania fixes the mid-month and blank-date cases first. All 180 bonuses are right.", bn: "মাসের মাঝখানে জয়েন করা আর ফাঁকা তারিখের সমস্যা তানিয়া আগেই ঠিক করেন। ১৮০ জনের বোনাসই ঠিকঠাক।"},
          bad: {en: "Eleven people get the wrong bonus. Two get paid in full with no join date on file. Fixing it takes a week of awkward conversations.", bn: "এগারো জন ভুল বোনাস পান। যোগদানের তারিখ নেই এমন দুজন পুরো টাকা পেয়ে যান। ঠিক করতে গিয়ে এক সপ্তাহ ধরে অস্বস্তিকর কথাবার্তা চলে।"}},
        {when: {en: "The group chat", bn: "গ্রুপ চ্যাট"}, choice: "d1", good: ["formula"], texts: {
          formula: {en: "Imran's sheet works first time. He asks Tania to teach the \"fake rows\" trick to the whole HR team.", bn: "ইমরানের শিট প্রথমবারেই ঠিকঠাক চলে। তিনি তানিয়াকে বলেন, পুরো এইচআর টিমকে \"বানানো সারি\"-র কৌশলটা শিখিয়ে দিতে।"},
          shot: {en: "The screenshot gets forwarded outside the company within a day.", bn: "এক দিনের মধ্যেই স্ক্রিনশটটা অফিসের বাইরে ফরোয়ার্ড হয়ে যায়।"},
          _: {en: "Private data now sits in more places than before, and the managing director hears about it.", bn: "ব্যক্তিগত তথ্য এখন আগের চেয়েও বেশি জায়গায় ছড়িয়েছে, আর খবরটা ম্যানেজিং ডিরেক্টরের কানেও যায়।"}}},
        {when: {en: "Next month", bn: "পরের মাসে"}, write: "w1", min: 3,
          good: {en: "Tania keeps her request as a template. Every new formula comes with a known answer to test.", bn: "তানিয়া প্রম্পটটা টেমপ্লেট হিসেবে রেখে দেন। প্রতিটা নতুন ফর্মুলার সাথে টেস্টের জন্য একটা জানা উত্তর থাকে।"},
          bad: {en: "\"Fix this\" works sometimes. Tania never knows which times.", bn: "\"ঠিক করো\" মাঝে মাঝে কাজ করে। কোনবার করবে, তানিয়া কখনো বুঝতে পারেন না।"}}
      ],
      trust: {h: {en: "How safe is the staff's data?", bn: "কর্মীদের তথ্য কতটা নিরাপদ?"}, l: [
        {en: "Exposed. Real data left the office, and the bonuses had errors.", bn: "অরক্ষিত। আসল তথ্য অফিসের বাইরে গেছে, বোনাসেও ভুল হয়েছে।"},
        {en: "Partly safe. Some good habits, some risky shortcuts.", bn: "কিছুটা নিরাপদ। কিছু ভালো অভ্যাস, কিছু ঝুঁকির শর্টকাট।"},
        {en: "Safe. Fake rows, tested formulas, and only the result shared.", bn: "নিরাপদ। বানানো সারি, টেস্ট করা ফর্মুলা, আর শুধু ফলটা শেয়ার করা।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Ask with fake data that has the same shape as the real data.", bn: "আসল ডেটার মতো গঠনের বানানো ডেটা দিয়ে প্রশ্ন করুন।"},
    {en: "At work, use the AI tool your company approves, and still share only what the task needs.", bn: "অফিসে কোম্পানির অনুমোদিত AI টুল ব্যবহার করুন, তবু কাজের জন্য যতটুকু দরকার, শুধু ততটুকুই দিন।"},
    {en: "Share the result, not the chat.", bn: "চ্যাট না, ফলটা শেয়ার করুন।"}
  ],
  tryIt: {en: "Open the settings of the AI tool you use most. Find out whether your chats are used for training, and how to turn it off.", bn: "যে AI টুল সবচেয়ে বেশি ব্যবহার করেন, তার সেটিংস খুলুন। দেখে নিন আপনার চ্যাট দিয়ে মডেলের ট্রেনিং হয় কিনা, আর কীভাবে সেটা বন্ধ করবেন।"},
  discuss: [
    {en: "Does your workplace have rules about AI tools? If not, what should the first rule be?", bn: "আপনার কাজের জায়গায় কি AI টুল নিয়ে কোনো নিয়ম আছে? না থাকলে প্রথম নিয়মটা কী হওয়া উচিত?"},
    {en: "What information about other people do you handle every week?", bn: "প্রতি সপ্তাহে অন্য মানুষের কী কী তথ্য আপনার হাত দিয়ে যায়?"},
    {en: "Have you ever shared a chat or screenshot that showed more than you meant to?", bn: "কখনো কি এমন চ্যাট বা স্ক্রিনশট শেয়ার করেছেন, যাতে আপনি যা দেখাতে চেয়েছিলেন তার চেয়ে বেশি কিছু দেখা গেছে?"}
  ],
  links: [
    {n: "OpenAI: data controls", u: "https://help.openai.com/en/articles/7730893-data-controls-faq", d: {en: "Turn off training and use temporary chats.", bn: "ট্রেনিং বন্ধ করুন আর টেম্পোরারি চ্যাট ব্যবহার করুন।"}},
    {n: "OpenAI: shared links", u: "https://help.openai.com/en/articles/7925741-chatgpt-shared-links-faq", d: {en: "What a shared chat link shows, and how to delete it.", bn: "শেয়ার করা চ্যাট লিংকে কী দেখা যায়, আর কীভাবে মুছবেন।"}}
  ]
};
