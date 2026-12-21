/* Chapter 15: The spreadsheet nobody checked.
   Theme: AI-written formulas and code. "It runs" is not "it's right". Test with known cases, ask for an explanation, decide who signs off.
   People, the company and the numbers are made up. The Reinhart and Rogoff spreadsheet error is real. */
TBYT.chapters[15] = {
  title: {en: "The spreadsheet nobody checked", bn: "যে স্প্রেডশিট কেউ যাচাই করেনি"},
  mins: 10,
  screens: [
    {
      type: "scene",
      tag: {en: "Six months ago · Gazipur", bn: "ছয় মাস আগে · গাজীপুর"},
      h: {en: "\"Make the total grow by itself\"", bn: "\"মোট যোগফল যেন নিজে থেকেই আপডেট হয়\""},
      p: [
        {en: "Rumana is a junior accountant at a company that supplies buttons and zips to garment factories. Every month she reports how much money buyers still owe the company.", bn: "রুমানা একটা কোম্পানির জুনিয়র অ্যাকাউন্ট্যান্ট। কোম্পানিটা গার্মেন্টস কারখানায় বোতাম আর চেইন সাপ্লাই দেয়। প্রতি মাসে তিনি রিপোর্ট করেন, বায়ারদের কাছে কোম্পানির কত টাকা পাওনা।"}
      ],
      side: {type: "sheet", title: {en: "Unpaid invoices", bn: "বকেয়া ইনভয়েস"}, cols: [{en: "Buyer", bn: "বায়ার"}, {en: "Invoice", bn: "ইনভয়েস"}, {en: "Amount (৳)", bn: "পরিমাণ (৳)"}], rows: [
        [{en: "Factory A", bn: "কারখানা ক"}, "INV-0412", "1,20,000"],
        [{en: "Factory B", bn: "কারখানা খ"}, "INV-0415", "85,000"],
        [{en: "Factory C", bn: "কারখানা গ"}, "INV-0419", "2,40,000"],
        {hl: true, c: [{en: "Total", bn: "মোট"}, "", "4,45,000"]}
      ]},
      p2: {en: "New invoices arrive every week, and she's tired of fixing the total by hand. She asks an AI chatbot for a formula.", bn: "প্রতি সপ্তাহে নতুন ইনভয়েস আসে, আর হাতে হাতে যোগফল ঠিক করতে করতে তিনি ক্লান্ত। তাই একটা AI চ্যাটবটের কাছে ফর্মুলা চান।"},
      mock: {type: "ai", user: {en: "Give me an Excel formula that totals column D and grows automatically when I add new invoices.", bn: "এমন একটা এক্সেল ফর্মুলা দাও যেটা D কলামের যোগফল বের করবে, আর নতুন ইনভয়েস যোগ করলে নিজে থেকেই আপডেট হবে।"},
        intro: {en: "Sure! Use this dynamic formula:", bn: "অবশ্যই! এই ডাইনামিক ফর্মুলাটা ব্যবহার করুন:"},
        list: [
          {en: "=SUM(OFFSET(D2,0,0,COUNTA(D:D)-1,1))", bn: "=SUM(OFFSET(D2,0,0,COUNTA(D:D)-1,1))"},
          {en: "It counts your invoices and adds exactly that many rows.", bn: "এটা আপনার ইনভয়েসগুলো গোনে, আর ঠিক ততগুলো সারি যোগ করে।"}
        ],
        outro: {en: "This will always include every new invoice automatically. ✅", bn: "এটা সবসময় প্রতিটা নতুন ইনভয়েস নিজে থেকেই যোগ করে নেবে। ✅"}},
      p3: {en: "She pastes it in. The total matches. It looks clever. For six months, it goes into the report sent to the director and the bank.", bn: "তিনি পেস্ট করেন। যোগফল মিলে যায়। দেখতেও বেশ স্মার্ট লাগে। ছয় মাস ধরে এই হিসাবই ডিরেক্টর আর ব্যাংকের রিপোর্টে যায়।"},
      note: {en: "The people, company and numbers are made up. The formula is real, and so is the problem you're about to find.", bn: "গল্পের মানুষ, কোম্পানি আর সংখ্যা কাল্পনিক। ফর্মুলাটা সত্যি, আর যে সমস্যাটা আপনি খুঁজে পাবেন সেটাও।"}
    },
    {
      type: "pick", id: "p1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Which tests would actually catch a problem?", bn: "কোন টেস্টগুলো আসলেই সমস্যা ধরবে?"},
      p: {en: "A formula that runs without an error message can still give the wrong number. Tap the tests that really prove it works.", bn: "যে ফর্মুলা কোনো এরর ছাড়া চলে, সেটাও ভুল সংখ্যা দিতে পারে। যে টেস্টগুলো সত্যিই প্রমাণ করে এটা কাজ করে, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Real test", bn: "আসল পরীক্ষা"}, off: {en: "Not a test", bn: "পরীক্ষা নয়"},
      onIcon: "🧪", offIcon: "🙈",
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "Tests with known answers", bn: "জানা উত্তর দিয়ে টেস্ট"},
      items: [
        {k: "yes", t: {en: "Try it on a tiny copy with three invoices you can add in your head", bn: "তিনটা ইনভয়েসের ছোট্ট একটা কপিতে চালিয়ে দেখা, যেটা মনে মনেই যোগ করা যায়"}, why: {en: "Real test. You know the right answer before you look.", bn: "আসল টেস্ট। দেখার আগেই আপনি ঠিক উত্তরটা জানেন।"}},
        {k: "yes", t: {en: "Insert a blank row in the middle and see if the total changes", bn: "মাঝখানে একটা খালি সারি ঢুকিয়ে দেখা, যোগফল বদলায় কিনা"}, why: {en: "Real test. People add blank rows all the time. A good formula ignores them.", bn: "আসল টেস্ট। মানুষ হরহামেশাই খালি সারি দেয়। ভালো ফর্মুলা সেগুলো ধরে না।"}},
        {k: "yes", t: {en: "Add one invoice at the bottom and check the total grows by exactly that amount", bn: "নিচে একটা ইনভয়েস যোগ করে দেখা, যোগফল ঠিক ততটুকুই বাড়ল কিনা"}, why: {en: "Real test. It checks the one promise the AI made.", bn: "আসল টেস্ট। AI যে কথাটা দিয়েছিল, এটা ঠিক সেটাই যাচাই করে।"}},
        {k: "yes", t: {en: "Compare one month's total with the accounting software or the ledger", bn: "এক মাসের যোগফল অ্যাকাউন্টিং সফটওয়্যার বা লেজারের সাথে মেলানো"}, why: {en: "Real test. A second, independent source should agree.", bn: "আসল টেস্ট। আলাদা আরেকটা সোর্সের সাথে মিল থাকা উচিত।"}},
        {k: "no", t: {en: "Check that there's no #ERROR message", bn: "দেখা যে কোনো #ERROR আসছে না"}, why: {en: "Not a test. Wrong formulas usually run perfectly. No error only means it ran.", bn: "টেস্ট না। ভুল ফর্মুলাও সাধারণত দিব্যি চলে। এরর না আসা মানে শুধু এটা চলছে।"}},
        {k: "no", t: {en: "Ask the AI \"Are you sure this is correct?\"", bn: "AI-কে জিজ্ঞেস করা, \"তুমি কি নিশ্চিত এটা ঠিক?\""}, why: {en: "Not a test. It will usually say yes. Remember chapter 2.5: it tends to agree.", bn: "টেস্ট না। সাধারণত সে হ্যাঁই বলবে। অধ্যায় ২.৫ মনে আছে? সে আপনার সাথে একমত হতে চায়।"}},
        {k: "no", t: {en: "See whether the total \"looks about right\"", bn: "দেখা যে যোগফলটা \"মোটামুটি ঠিক লাগছে\" কিনা"}, why: {en: "Not a test. A total that's ৳2 lakh short of ৳40 lakh still looks about right.", bn: "টেস্ট না। ৳৪০ লাখের মধ্যে ৳২ লাখ কম হলেও যোগফলটা মোটামুটি ঠিকই লাগে।"}},
        {k: "no", t: {en: "Trust it because the formula is long and clever", bn: "ফর্মুলাটা লম্বা আর স্মার্ট বলে ভরসা করা"}, why: {en: "Not a test. Clever formulas have more places to hide a mistake.", bn: "টেস্ট না। স্মার্ট ফর্মুলায় ভুল লুকানোর জায়গা বেশি।"}}
      ],
      good: {en: "Every real test has an answer you already know. That's what makes it a test.", bn: "প্রতিটা আসল টেস্টের উত্তর আপনি আগে থেকেই জানেন। এটাই একে টেস্ট বানায়।"},
      miss: {en: "Some of your \"tests\" can't fail. A check that always passes tells you nothing.", bn: "আপনার কিছু \"টেস্ট\" কখনো ফেল করতেই পারে না। যে যাচাই সবসময় পাস করে, সেটা আপনাকে কিছুই জানায় না।"},
      over: {en: "You skipped a test that would have caught the problem. The blank-row test is the one that matters here.", bn: "এমন একটা টেস্ট বাদ দিয়েছেন, যেটা সমস্যাটা ধরতে পারত। এখানে খালি সারির টেস্টটাই আসল।"},
      learnH: {en: "Rule of thumb", bn: "সহজ নিয়ম"},
      learn: [
        {en: "Before trusting any formula or code from AI, run it on at least three cases where you know the answer, including one awkward case (blank, zero, text, a very large number).", bn: "AI-এর দেওয়া যেকোনো ফর্মুলা বা কোডে ভরসা করার আগে অন্তত তিনটা এমন ক্ষেত্রে চালান, যার উত্তর আপনি জানেন। এর মধ্যে একটা যেন ঝামেলার ক্ষেত্র হয় (খালি, শূন্য, লেখা, অনেক বড় সংখ্যা)।"}
      ]
    },
    {
      type: "hood", anim: "rows",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Watch the formula skip rows", bn: "দেখুন ফর্মুলা কীভাবে সারি বাদ দেয়"},
      p: {en: "Over four months, a colleague started putting a blank row between months to make the sheet easier to read. Press the button to add those blank rows and watch both totals.", bn: "চার মাস ধরে এক সহকর্মী শিটটা সহজে পড়ার জন্য মাসগুলোর মাঝে একটা করে খালি সারি দিতে শুরু করেন। বোতাম চেপে খালি সারিগুলো যোগ করুন, আর দুটো যোগফলই দেখুন।"},
      w: {
        formula: "=SUM(OFFSET(D2,0,0,COUNTA(D:D)-1,1))",
        sheetSays: {en: "The formula says", bn: "ফর্মুলার হিসাব"},
        truth: {en: "The real total", bn: "আসল যোগফল"},
        add: {en: "Insert a blank row", bn: "একটা খালি সারি ঢোকান"},
        reset: {en: "Reset", bn: "আগের মতো"},
        skipped: {en: "not counted", bn: "গোনা হয়নি"},
        blank: {en: "blank", bn: "খালি"},
        same: {en: "The totals match. So far, so good.", bn: "যোগফল মিলছে। এখন পর্যন্ত সব ঠিক।"},
        diff: {en: "৳{d} is missing from the report, and nothing on the screen warns you.", bn: "রিপোর্ট থেকে ৳{d} হারিয়ে গেছে, আর স্ক্রিনে কোনো সতর্কবার্তাও নেই।"},
        blankAt: [3, 6, 9],
        rows: [
          {t: {en: "Factory A", bn: "কারখানা ক"}, v: 120000},
          {t: {en: "Factory B", bn: "কারখানা খ"}, v: 85000},
          {t: {en: "Factory C", bn: "কারখানা গ"}, v: 240000},
          {t: {en: "Factory D", bn: "কারখানা ঘ"}, v: 60000},
          {t: {en: "Factory A", bn: "কারখানা ক"}, v: 175000},
          {t: {en: "Factory E", bn: "কারখানা ঙ"}, v: 90000},
          {t: {en: "Factory B", bn: "কারখানা খ"}, v: 130000},
          {t: {en: "Factory F", bn: "কারখানা চ"}, v: 210000},
          {t: {en: "Factory C", bn: "কারখানা গ"}, v: 155000},
          {t: {en: "Factory D", bn: "কারখানা ঘ"}, v: 95000},
          {t: {en: "Factory A", bn: "কারখানা ক"}, v: 140000},
          {t: {en: "Factory G", bn: "কারখানা ছ"}, v: 120000}
        ],
        note: {en: "COUNTA counts cells that are not empty. Each blank row makes the count one smaller, so the formula stops one row early, and the newest invoices fall off the bottom.", bn: "COUNTA শুধু খালি না এমন ঘর গোনে। প্রতিটা খালি সারি গোনাটা এক কমিয়ে দেয়, ফলে ফর্মুলা এক সারি আগেই থেমে যায়, আর একদম নতুন ইনভয়েসগুলো নিচ থেকে বাদ পড়ে।"}
      },
      learnH: {en: "Code that runs is not code that's right", bn: "যে কোড চলে, সেটাই ঠিক কোড না"},
      learn: [
        {en: "The AI's formula was not nonsense. It worked on the sheet it imagined, one with no gaps. Your real sheet was different.", bn: "AI-এর ফর্মুলা আজগুবি ছিল না। সে যে শিট কল্পনা করেছিল, অর্থাৎ ফাঁক ছাড়া, সেখানে এটা ঠিকই চলত। আপনার আসল শিটটা ছিল আলাদা।"},
        {en: "A simpler formula, =SUM(D:D) or an Excel Table total, has fewer hidden assumptions. Simple is easier to check.", bn: "=SUM(D:D) বা এক্সেল টেবিলের টোটালের মতো সহজ ফর্মুলায় লুকানো ধরে নেওয়া জিনিস কম। সহজটা যাচাই করাও সহজ।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Make the AI explain before you trust", bn: "ভরসা করার আগে AI-কে বুঝিয়ে বলতে বলুন"},
      p: {en: "Rumana goes back to the chatbot. Write the request that makes it explain the formula and admit where it could break.", bn: "রুমানা আবার চ্যাটবটের কাছে যান। এমন একটা প্রম্পট লিখুন, যাতে সে ফর্মুলাটা বুঝিয়ে বলে, আর কোথায় এটা ভেঙে যেতে পারে সেটা স্বীকার করে।"},
      weak: {en: "Weak: \"Is this formula correct?\"", bn: "দুর্বল প্রম্পট: \"এই ফর্মুলাটা কি ঠিক?\""},
      ph: {en: "Write the request here…", bn: "এখানে প্রম্পট লিখুন…"},
      resH: {en: "Your request, checked", bn: "আপনার প্রম্পট, যাচাই করে দেখা হলো"},
      parts: [
        {id: "explain", n: {en: "Part by part", bn: "অংশ ধরে ধরে"}, d: {en: "Asks it to explain each part of the formula in plain words.", bn: "ফর্মুলার প্রতিটা অংশ সহজ ভাষায় বুঝিয়ে বলতে বলে।"}, re: "explain|each part|step by step|line by line|piece by piece|what (does|each)|plain|simple words|ব্যাখ্যা|প্রতিটা অংশ|ধাপে ধাপে|লাইন ধরে|অংশ ধরে|সহজ ভাষায়|কী করে"},
        {id: "break", n: {en: "When it breaks", bn: "কখন ভাঙে"}, d: {en: "Asks in which situations it gives a wrong answer: blanks, text, new rows.", bn: "কোন অবস্থায় ভুল উত্তর দেয়, সেটা জিজ্ঞেস করে: খালি ঘর, লেখা, নতুন সারি।"}, re: "break|fail|wrong answer|go wrong|blank|empty|gap|text|edge case|when (would|does|will) it|limitation|ভাঙ|ব্যর্থ|ভুল উত্তর|খালি|ফাঁকা|লেখা থাকলে|সীমাবদ্ধ|কখন ভুল"},
        {id: "tests", n: {en: "Test cases", bn: "টেস্টের উদাহরণ"}, d: {en: "Asks for small examples with the expected answer, to try by hand.", bn: "হাতে করে দেখার জন্য প্রত্যাশিত উত্তরসহ ছোট উদাহরণ চায়।"}, re: "test|example|expected|known answer|try it|check (it )?(with|on)|sample|পরীক্ষা|উদাহরণ|প্রত্যাশিত|জানা উত্তর|চেষ্টা করে|নমুনা"},
        {id: "simple", n: {en: "A simpler option", bn: "সহজ বিকল্প"}, d: {en: "Asks whether a simpler, easier-to-check formula would do.", bn: "যাচাই করা সহজ এমন কোনো সহজ ফর্মুলা চলবে কিনা, জিজ্ঞেস করে।"}, re: "simpl|easier|alternative|another way|better way|table|সহজ|বিকল্প|অন্য উপায়|ভালো উপায়|টেবিল"},
        {id: "context", n: {en: "Your real sheet", bn: "আপনার আসল শিট"}, d: {en: "Describes the real sheet: header row, blank rows, who edits it.", bn: "আসল শিটটা কেমন, বলে দেয়: হেডার সারি, খালি সারি, কে কে এডিট করেন।"}, re: "header|my sheet|our sheet|colleague|other people|blank rows between|between months|month|শিরোনাম|আমার শিট|আমাদের শিট|সহকর্মী|অন্যরা|মাসের মাঝে|মাস"}
      ],
      strong: {en: "Here is my sheet: row 1 is a header, column D has invoice amounts, and colleagues sometimes add blank rows between months. Explain each part of this formula in plain words: =SUM(OFFSET(D2,0,0,COUNTA(D:D)-1,1)). Tell me when it would give a wrong answer, for example with blank rows, text, or new rows. Give me three small test examples with the expected total so I can check it by hand. Is there a simpler formula that is easier to check?", bn: "আমার শিটটা এমন: ১ নম্বর সারিতে হেডার, D কলামে ইনভয়েসের পরিমাণ, আর সহকর্মীরা মাঝে মাঝে মাসগুলোর মাঝে খালি সারি দেন। এই ফর্মুলার প্রতিটা অংশ সহজ ভাষায় বুঝিয়ে বলো: =SUM(OFFSET(D2,0,0,COUNTA(D:D)-1,1))। কখন এটা ভুল উত্তর দেবে, বলো: যেমন খালি সারি, লেখা বা নতুন সারি থাকলে। হাতে যাচাই করার জন্য প্রত্যাশিত যোগফলসহ তিনটা ছোট টেস্টের উদাহরণ দাও। যাচাই করা সহজ এমন কোনো সহজ ফর্মুলা আছে কি?"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "\"Is it correct?\" invites a yes. \"When does it break?\" invites the truth.", bn: "\"এটা কি ঠিক?\" প্রশ্নটা হ্যাঁ শুনতে চায়। \"কখন এটা ভাঙে?\" প্রশ্নটা সত্যিটা শুনতে চায়।"},
        {en: "Describing your real sheet lets the AI spot the clash between its guess and your data.", bn: "আসল শিটটা কেমন বলে দিলে AI তার ধরে নেওয়া জিনিস আর আপনার ডেটার অমিলটা ধরতে পারে।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Check the AI's explanation", bn: "AI-এর ব্যাখ্যা যাচাই করুন"},
      p: {en: "The chatbot explains its formula in five sentences. Some are right, some are confidently wrong. Use what you just saw. First, bet: how many are true?", bn: "চ্যাটবট পাঁচ বাক্যে তার ফর্মুলাটা বুঝিয়ে বলে। কিছু ঠিক, কিছু আত্মবিশ্বাসের সাথে ভুল। এইমাত্র যা দেখলেন, সেটা কাজে লাগান। আগে আন্দাজ করুন: কয়টা সত্যি?"},
      task: {en: "Open each sentence and test it against what happened in the sheet.", bn: "প্রতিটা বাক্য খুলুন, আর শিটে যা ঘটেছে তার সাথে মিলিয়ে দেখুন।"},
      openBtn: {en: "Test it", bn: "যাচাই করুন"},
      opts: [{k: "ok", t: {en: "True", bn: "সত্য"}}, {k: "wrong", t: {en: "False", bn: "মিথ্যা"}}],
      resH: {en: "What the explanation got wrong", bn: "ব্যাখ্যায় কী ভুল ছিল"},
      claims: [
        {a: "ok", t: {en: "\"OFFSET(D2,…) starts the range at cell D2, just under the header.\"", bn: "\"OFFSET(D2,…) রেঞ্জটা শিরোনামের ঠিক নিচে D2 ঘর থেকে শুরু করে।\""}, src: {en: "Check: the first invoice is in D2.", bn: "যাচাই: প্রথম ইনভয়েস D2-তে।"}, why: {en: "True.", bn: "সত্য।"}},
        {a: "wrong", t: {en: "\"COUNTA(D:D) counts every row in column D.\"", bn: "\"COUNTA(D:D) D কলামের প্রতিটা সারি গোনে।\""}, src: {en: "Check: with 12 invoices and 3 blank rows, COUNTA gives 13 (12 invoices plus the header), not 16.", bn: "যাচাই: ১২টা ইনভয়েস আর ৩টা খালি সারিতে COUNTA দেয় ১৩ (১২টা ইনভয়েস আর হেডার), ১৬ না।"}, why: {en: "False. It counts only cells that are not empty. That's exactly the bug.", bn: "মিথ্যা। এটা শুধু খালি না এমন ঘর গোনে। ভুলটা ঠিক এখানেই।"}},
        {a: "ok", t: {en: "\"The -1 removes the header from the count.\"", bn: "\"-1 গোনা থেকে হেডারটা বাদ দেয়।\""}, src: {en: "Check: the header \"Amount\" is a non-empty cell in column D.", bn: "যাচাই: হেডার \"পরিমাণ\" D কলামের একটা খালি না এমন ঘর।"}, why: {en: "True.", bn: "সত্য।"}},
        {a: "wrong", t: {en: "\"Blank rows don't matter. The formula still adds every invoice.\"", bn: "\"খালি সারিতে কিছু যায় আসে না। ফর্মুলা তবুও প্রতিটা ইনভয়েস যোগ করে।\""}, src: {en: "Check: with three blank rows, the last three invoices were not counted.", bn: "যাচাই: তিনটা খালি সারি থাকায় শেষ তিনটা ইনভয়েস গোনাই হয়নি।"}, why: {en: "False. Each blank row drops one invoice from the bottom.", bn: "মিথ্যা। প্রতিটা খালি সারি নিচ থেকে একটা করে ইনভয়েস বাদ দেয়।"}},
        {a: "ok", t: {en: "\"If there are no gaps, a new invoice at the bottom is added automatically.\"", bn: "\"কোনো ফাঁক না থাকলে নিচের নতুন ইনভয়েস নিজে থেকেই যোগ হয়।\""}, src: {en: "Check: with no blank rows, both totals matched.", bn: "যাচাই: কোনো খালি সারি না থাকলে দুটো যোগফলই মিলেছিল।"}, why: {en: "True, but only on a sheet with no gaps. A true sentence can still hide a big \"only if\".", bn: "সত্যি, কিন্তু শুধু ফাঁক ছাড়া শিটে। সত্যি বাক্যও একটা বড় \"শুধু যদি\" লুকিয়ে রাখতে পারে।"}}
      ],
      over: {en: "The explanation sounded expert, so it was easy to accept. Two sentences were wrong, and they were the ones about your data.", bn: "ব্যাখ্যাটা এক্সপার্টের মতো শোনাচ্ছিল, তাই মেনে নেওয়া সহজ ছিল। দুটো বাক্য ভুল ছিল, আর ঠিক সেই দুটোই ছিল আপনার ডেটা নিয়ে।"},
      learnH: {en: "The pattern", bn: "ধরনটা"},
      learn: [
        {en: "AI explanations of code can be wrong in the same way as the code. Test the explanation, too.", bn: "কোডের AI ব্যাখ্যাও কোডের মতোই ভুল হতে পারে। ব্যাখ্যাটাও যাচাই করুন।"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "The report goes to the bank on Thursday", bn: "বৃহস্পতিবার রিপোর্ট ব্যাংকে যাবে"},
      p: {en: "Rumana has fixed the formula. The company uses this report to apply for working capital. Who should sign it off from now on?", bn: "রুমানা ফর্মুলা ঠিক করেছেন। ওয়ার্কিং ক্যাপিটালের লোনের আবেদনে কোম্পানি এই রিপোর্ট ব্যবহার করে। এখন থেকে এটা ফাইনাল অনুমোদন দেবেন কে?"},
      q: {en: "The best process is…", bn: "সবচেয়ে ভালো প্রক্রিয়া হলো…"},
      opts: [
        {id: "ai", s: 0, t: {en: "Ask the AI to double-check every month. It's faster than a person.", bn: "প্রতি মাসে AI-কে দিয়ে আবার যাচাই করানো। মানুষের চেয়ে দ্রুত।"},
          res: {en: "The AI says \"looks correct\" every month. It never sees the sheet change, and nobody else looks.", bn: "প্রতি মাসে AI বলে \"ঠিক আছে মনে হচ্ছে\"। শিট কীভাবে বদলায়, সে কখনো দেখে না, আর অন্য কেউও দেখে না।"}},
        {id: "self", s: 30, t: {en: "Rumana signs it herself. She found the bug, so she knows it best.", bn: "রুমানা নিজেই অনুমোদন দেন। ভুলটা তিনিই ধরেছেন, তাই তিনিই সবচেয়ে ভালো জানেন।"},
          res: {en: "Better, but no one checks the checker. When Rumana is on leave, a colleague changes the sheet again.", bn: "আগের চেয়ে ভালো, কিন্তু যিনি যাচাই করেন, তাঁকে কেউ যাচাই করে না। রুমানা ছুটিতে থাকলে এক সহকর্মী আবার শিট বদলে ফেলেন।"}},
        {id: "review", s: 100, t: {en: "Rumana writes a short note on how the formula works and how she tested it. A senior accountant checks the total against the ledger before it is sent.", bn: "ফর্মুলা কীভাবে কাজ করে আর কীভাবে টেস্ট করেছেন, রুমানা সেটা নিয়ে একটা ছোট নোট লেখেন। পাঠানোর আগে একজন সিনিয়র অ্যাকাউন্ট্যান্ট লেজারের সাথে যোগফল মিলিয়ে দেখেন।"},
          res: {en: "Ten extra minutes a month. Two months later, the ledger check catches a duplicated invoice before it reaches the bank.", bn: "মাসে বাড়তি দশ মিনিট। দুই মাস পর লেজার মেলাতে গিয়ে ব্যাংকে যাওয়ার আগেই একটা ডাবল ইনভয়েস ধরা পড়ে।"}},
        {id: "manual", s: 40, t: {en: "Stop using formulas. Add everything with a calculator.", bn: "ফর্মুলা বাদ। সব ক্যালকুলেটরে যোগ করা।"},
          res: {en: "Slow, and people make typing mistakes too. Still nobody checks the final number.", bn: "সময় বেশি লাগে, আর মানুষও টাইপে ভুল করে। শেষ সংখ্যাটা এখনো কেউ যাচাই করে না।"}}
      ],
      after: {h: {en: "Two people, one independent check", bn: "দুজন মানুষ, আলাদা একটা যাচাই"}, t: {en: "Whoever builds a number shouldn't be the only one to check it. Check it against a source that was made a different way.", bn: "যিনি সংখ্যাটা বানান, শুধু তিনিই যেন যাচাই না করেন। অন্যভাবে বানানো আরেকটা সোর্সের সাথে মিলিয়ে দেখুন।"}},
      learnH: {en: "Good to know", bn: "জেনে রাখা ভালো"},
      learn: [
        {en: "Write down which cells come from AI-written formulas. Whoever inherits the sheet will thank you.", bn: "কোন ঘরগুলো AI-এর লেখা ফর্মুলা থেকে আসে, লিখে রাখুন। পরে যিনি শিটটা হাতে পাবেন, তিনি খুশি হবেন।"}
      ]
    },
    {
      type: "case",
      h: {en: "The spreadsheet that shaped world policy", bn: "যে স্প্রেডশিট পুরো দুনিয়ার নীতিতে প্রভাব ফেলেছিল"},
      p: [
        {en: "In 2010, two famous Harvard economists, Carmen Reinhart and Kenneth Rogoff, published a paper suggesting that countries with very high government debt grow much more slowly. Politicians around the world quoted it to argue for spending cuts.", bn: "২০১০ সালে হার্ভার্ডের দুই নামকরা অর্থনীতিবিদ কারমেন রাইনহার্ট আর কেনেথ রগফ একটা গবেষণাপত্র প্রকাশ করেন। তাতে বলা হয়, সরকারের ঋণ খুব বেশি হলে দেশের প্রবৃদ্ধি অনেক কমে যায়। খরচ কমানোর পক্ষে সারা দুনিয়ার রাজনীতিবিদরা এই গবেষণার কথা বলতেন।"},
        {en: "In 2013, Thomas Herndon, a student at the University of Massachusetts Amherst, tried to reproduce the result for a class assignment, with his professors Michael Ash and Robert Pollin. He couldn't, until he got the original spreadsheet.", bn: "২০১৩ সালে ইউনিভার্সিটি অব ম্যাসাচুসেটস আমহার্স্টের ছাত্র থমাস হার্নডন একটা ক্লাসের কাজে, অধ্যাপক মাইকেল অ্যাশ আর রবার্ট পোলিনের সাথে মিলে, ফলাফলটা আবার বের করার চেষ্টা করেন। কিছুতেই মেলাতে পারছিলেন না, যতক্ষণ না আসল স্প্রেডশিটটা হাতে পান।"},
        {en: "The averaging formula stopped five rows short, leaving five countries out. Fixing that alone moved average growth in high-debt years from −0.1% to +0.2%. The authors accepted the spreadsheet error but disputed the team's other criticisms.", bn: "গড় বের করার ফর্মুলা পাঁচ সারি আগেই থেমে গিয়েছিল, ফলে পাঁচটা দেশ বাদ পড়ে যায়। শুধু সেটা ঠিক করলেই বেশি ঋণের বছরগুলোর গড় প্রবৃদ্ধি −০.১% থেকে +০.২% হয়ে যায়। লেখকরা স্প্রেডশিটের ভুলটা মেনে নেন, তবে দলটার অন্য সমালোচনাগুলোর সাথে একমত হননি।"}
      ],
      lesson: {en: "Even experts miss a range that stops too early. The error was found only because someone tried to reproduce the number with a source they could check.", bn: "এক্সপার্টরাও আগে থেমে যাওয়া রেঞ্জ মিস করেন। ভুলটা ধরা পড়েছিল শুধু এজন্য যে, কেউ একজন যাচাই করার মতো সোর্স হাতে নিয়ে সংখ্যাটা আবার বের করার চেষ্টা করেছিলেন।"},
      src: {en: "Herndon, Ash and Pollin, \"Does High Public Debt Consistently Stifle Economic Growth?\", PERI, University of Massachusetts Amherst, April 2013; New Statesman, April 2013", bn: "Herndon, Ash ও Pollin, \"Does High Public Debt Consistently Stifle Economic Growth?\", PERI, ম্যাসাচুসেটস আমহার্স্ট বিশ্ববিদ্যালয়, এপ্রিল ২০১৩; New Statesman, এপ্রিল ২০১৩"}
    },
    {
      type: "outcome",
      h: {en: "At the year-end audit", bn: "বছর শেষের অডিটে"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "Testing", bn: "পরীক্ষা"}, pick: "p1",
          good: {en: "The blank-row test catches the problem on day one. The newest month, three invoices worth ৳3,55,000, go back into the report.", bn: "প্রথম দিনেই খালি সারির টেস্টে সমস্যাটা ধরা পড়ে। একদম নতুন মাসের ৳৩,৫৫,০০০-এর তিনটা ইনভয়েস আবার রিপোর্টে ফিরে আসে।"},
          bad: {en: "No test fails, because none of them could. The missing invoices stay hidden for months, and one buyer's overdue bill is never chased.", bn: "কোনো টেস্টই ফেল করে না, কারণ কোনোটার ফেল করার সুযোগই ছিল না। হারানো ইনভয়েসগুলো মাসের পর মাস লুকিয়ে থাকে, আর এক বায়ারের কাছে বকেয়া টাকার তাগাদা কখনো যায় না।"}},
        {when: {en: "The explanation", bn: "ব্যাখ্যা"}, claims: "c1", need: {1: "wrong", 3: "wrong"},
          good: {en: "Rumana spots the false claims and switches to a simple Excel Table total that blank rows can't break.", bn: "রুমানা মিথ্যা দাবিগুলো ধরে ফেলেন, আর এমন সহজ এক্সেল টেবিলের টোটালে চলে যান, যেটা খালি সারিতে ভাঙে না।"},
          bad: {en: "The confident explanation is believed. The formula stays, and so does the gap.", bn: "আত্মবিশ্বাসী ব্যাখ্যাটাই সবাই বিশ্বাস করে। ফর্মুলা থেকে যায়, ফাঁকটাও।"}},
        {when: {en: "New formulas", bn: "নতুন ফর্মুলা"}, write: "w1", min: 3,
          good: {en: "Every new AI formula now comes with an explanation and three test cases. The team trusts the sheet again.", bn: "এখন প্রতিটা নতুন AI ফর্মুলার সাথে ব্যাখ্যা আর তিনটা টেস্টের উদাহরণ থাকে। টিম আবার শিটে ভরসা করে।"},
          bad: {en: "\"Is it correct?\" \"Yes!\" Another clever formula goes in without anyone understanding it.", bn: "\"এটা কি ঠিক?\" \"হ্যাঁ!\" আরেকটা স্মার্ট ফর্মুলা ঢুকে পড়ে, কেউ না বুঝেই।"}},
        {when: {en: "The audit", bn: "অডিট"}, choice: "d1", good: ["review"], texts: {
          review: {en: "The auditor finds a written note, tests, and a monthly ledger check. \"This is how it should be done.\"", bn: "অডিটর পান একটা লিখিত নোট, টেস্ট, আর প্রতি মাসে লেজার মেলানোর প্রমাণ। \"এভাবেই করা উচিত।\""},
          self: {en: "The auditor asks who reviewed the numbers. The answer is \"the person who made them\".", bn: "অডিটর জিজ্ঞেস করেন, সংখ্যাগুলো কে রিভিউ করেছেন। উত্তর: \"যিনি বানিয়েছেন, তিনিই।\""},
          manual: {en: "The calculator totals have two typing mistakes. Nobody caught them either.", bn: "ক্যালকুলেটরের যোগফলে দুটো টাইপের ভুল। সেগুলোও কেউ ধরেনি।"},
          _: {en: "The auditor finds the report never matched the ledger. The bank asks the company to restate six months of figures.", bn: "অডিটর দেখেন, রিপোর্ট কখনো লেজারের সাথে মেলানো হয়নি। ব্যাংক কোম্পানিকে ছয় মাসের হিসাব নতুন করে জমা দিতে বলে।"}}}
      ],
      trust: {h: {en: "How reliable are the company's numbers now?", bn: "কোম্পানির সংখ্যাগুলো এখন কতটা ভরসার?"}, l: [
        {en: "Shaky. They run, so everyone assumes they're right.", bn: "নড়বড়ে। চলছে বলে সবাই ধরে নেয় ঠিক আছে।"},
        {en: "Better. Some checks, but gaps remain.", bn: "আগের চেয়ে ভালো। কিছু যাচাই হয়, তবে ফাঁক রয়ে গেছে।"},
        {en: "Solid. Tested, explained, and checked by a second person.", bn: "মজবুত। টেস্ট করা, ব্যাখ্যা করা, আর দ্বিতীয় একজন যাচাই করেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "\"It runs\" is not \"it's right\". Test AI formulas and code on cases where you know the answer.", bn: "\"চলে\" মানেই \"ঠিক\" না। জানা উত্তর দিয়ে AI-এর ফর্মুলা আর কোড টেস্ট করুন।"},
    {en: "Ask \"when does this break?\", not \"is this correct?\".", bn: "\"এটা কি ঠিক?\" না, জিজ্ঞেস করুন \"এটা কখন ভাঙে?\""},
    {en: "Numbers that leave the team need a second person and a second source.", bn: "যে সংখ্যা টিমের বাইরে যায়, তার জন্য দ্বিতীয় একজন মানুষ আর আলাদা একটা সোর্স লাগে।"}
  ],
  tryIt: {en: "Take one formula or script you got from AI. Make up three small inputs, work out the answers by hand, and run them. Did all three match?", bn: "AI থেকে পাওয়া একটা ফর্মুলা বা স্ক্রিপ্ট নিন। তিনটা ছোট ইনপুট বানান, হাতে উত্তর বের করুন, তারপর চালান। তিনটাই কি মিলল?"},
  discuss: [
    {en: "Which numbers in your work or studies come from a sheet nobody has checked in months?", bn: "আপনার কাজ বা পড়াশোনার কোন সংখ্যাগুলো এমন শিট থেকে আসে, যেটা মাসের পর মাস কেউ যাচাই করেনি?"},
    {en: "If an AI formula causes a loss, who is responsible: the person who pasted it, the reviewer, or the AI company?", bn: "AI-এর ফর্মুলায় ক্ষতি হলে দায় কার: যিনি পেস্ট করেছেন, যিনি রিভিউ করেছেন, নাকি AI কোম্পানির?"},
    {en: "Why did it take a student to find an error that experts had missed for three years?", bn: "এক্সপার্টরা তিন বছর যে ভুল ধরতে পারেননি, সেটা একজন ছাত্রকে কেন খুঁজে বের করতে হলো?"}
  ],
  links: [
    {n: "EuSpRIG: spreadsheet horror stories", u: "https://www.eusprig.org/horror-stories.htm", d: {en: "Real spreadsheet mistakes and what they cost.", bn: "স্প্রেডশিটের সত্যিকারের ভুল আর তার মাশুল।"}}
  ]
};
