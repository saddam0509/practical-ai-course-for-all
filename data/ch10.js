/* Chapter 10: The exam crutch.
   Theme: using AI as a tutor, not an answer machine; retrieval practice; checking worked solutions.
   People and marks are made up. The two studies are real. */
TBYT.chapters[10] = {
  title: {en: "The exam crutch", bn: "পরীক্ষার ক্রাচ"},
  mins: 10,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 7 of the semester", bn: "সেমিস্টারের ৭ম সপ্তাহ"},
      h: {en: "Perfect homework, blank exam", bn: "নিখুঁত হোমওয়ার্ক, ফাঁকা খাতা"},
      p: [
        {en: "Tahmid is a first-year electrical engineering student. Circuits is his hardest course. Since week 1, he has pasted every problem set into an AI chat.", bn: "তাহমিদ ইলেকট্রিক্যাল ইঞ্জিনিয়ারিংয়ের প্রথম বর্ষের ছাত্র। সার্কিট তার সবচেয়ে কঠিন কোর্স। প্রথম সপ্তাহ থেকেই সে প্রতিটা প্রবলেম সেট AI চ্যাটে পেস্ট করে দেয়।"}
      ],
      side: {type: "phone", app: "wa", name: {en: "Nafis", bn: "নাফিস"}, msgs: [
        {t: {en: "Bro why are you still stuck on Q3 😂 paste it into AI, done in 2 minutes", bn: "ভাই এখনো Q3-তে আটকে আছিস কেন 😂 AI-তে পেস্ট কর, ২ মিনিটে শেষ"}, time: "01:12"},
        {t: {en: "The answers are always right. Sleep is also important 😴", bn: "উত্তর সবসময় ঠিক থাকে। ঘুমও তো জরুরি 😴"}, time: "01:12"}
      ]},
      p2: {en: "It works. His homework marks are perfect. Then comes the closed-book midterm: no phone, no AI, three circuit problems.", bn: "কাজও হয়। হোমওয়ার্কে ফুল মার্কস। তারপর আসে বই ছাড়া মিডটার্ম: ফোন নেই, AI নেই, তিনটা সার্কিটের অঙ্ক।"},
      mock: {type: "sheet", title: {en: "Circuits I · Tahmid's marks", bn: "সার্কিট ১ · তাহমিদের নম্বর"}, cols: [{en: "Item", bn: "বিষয়"}, {en: "Marks", bn: "নম্বর"}], rows: [
        [{en: "Problem set 1", bn: "প্রবলেম সেট ১"}, {en: "10 / 10", bn: "১০ / ১০"}],
        [{en: "Problem set 2", bn: "প্রবলেম সেট ২"}, {en: "10 / 10", bn: "১০ / ১০"}],
        [{en: "Problem set 3", bn: "প্রবলেম সেট ৩"}, {en: "10 / 10", bn: "১০ / ১০"}],
        {hl: true, c: [{en: "Midterm (closed book)", bn: "মিডটার্ম (বই ছাড়া)"}, {en: "9 / 30", bn: "৯ / ৩০"}]}
      ]},
      p3: {en: "\"I understood every solution when I read it,\" he tells Nafis. \"So why couldn't I start a single one?\"", bn: "\"প্রতিটা সমাধান পড়ার সময় তো বুঝেছিলাম,\" সে নাফিসকে বলে। \"তাহলে একটাও শুরুই করতে পারলাম না কেন?\""},
      note: {en: "People and marks in this story are made up. The research later in the chapter is real.", bn: "গল্পের মানুষ আর নম্বর কাল্পনিক। অধ্যায়ের পরের গবেষণাগুলো সত্যি।"}
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "The next hard problem", bn: "পরের কঠিন অঙ্কটা"},
      p: {en: "It's problem set 4. Q2 is hard. Tahmid has AI open. How should he use it?", bn: "প্রবলেম সেট ৪। Q2-টা কঠিন। তাহমিদের সামনে AI খোলা। কীভাবে ব্যবহার করা উচিত?"},
      q: {en: "Tahmid should…", bn: "তাহমিদের উচিত…"},
      opts: [
        {id: "copy", s: 0, t: {en: "Paste the problem, copy the answer, move on.", bn: "অঙ্কটা পেস্ট করা, উত্তর কপি করা, পরেরটায় চলে যাওয়া।"},
          res: {en: "Two minutes. Full marks. Nothing stays in his head by Thursday.", bn: "দুই মিনিট। ফুল মার্কস। বৃহস্পতিবারের মধ্যে মাথায় কিছুই থাকে না।"}},
        {id: "read", s: 30, t: {en: "Ask for the full solution and read it carefully until it makes sense.", bn: "পুরো সমাধান চেয়ে নেওয়া, আর না বোঝা পর্যন্ত মন দিয়ে পড়া।"},
          res: {en: "It feels like learning. But following someone's steps is not the same as finding them yourself.", bn: "শেখার মতোই মনে হয়। কিন্তু অন্যের ধাপ দেখে দেখে এগোনো আর নিজে ধাপ খুঁজে বের করা এক জিনিস না।"}},
        {id: "hint", s: 70, t: {en: "Ask only for a hint, then try again himself.", bn: "শুধু একটা হিন্ট চাওয়া, তারপর নিজে আবার চেষ্টা করা।"},
          res: {en: "Much better. He solves it with one hint. He still hasn't tested whether he could do a similar one alone.", bn: "অনেক ভালো। এক হিন্টেই সে অঙ্কটা মিলিয়ে ফেলে। তবে একই রকম আরেকটা একা পারবে কিনা, সেটা এখনো যাচাই হয়নি।"}},
        {id: "tutor", s: 100, t: {en: "Try for 15 minutes first. Then ask AI for one hint at a time, and finish with a similar problem, solved alone.", bn: "আগে ১৫ মিনিট নিজে চেষ্টা। তারপর AI-এর কাছে একবারে একটা করে হিন্ট, আর শেষে একই রকম আরেকটা অঙ্ক একা করা।"},
          res: {en: "It takes 40 minutes instead of 2. The struggle is the point: that's when the method moves into his own memory.", bn: "২ মিনিটের জায়গায় ৪০ মিনিট লাগে। কষ্টটাই আসল লাভ: তখনই পদ্ধতিটা তার নিজের মাথায় ঢোকে।"}}
      ],
      after: {h: {en: "Use AI like a coach, not a crutch", bn: "AI-কে ক্রাচ না, কোচ হিসেবে ব্যবহার করুন"}, t: {en: "Try first. Ask for hints, not answers. Prove it to yourself with a fresh problem.", bn: "আগে নিজে চেষ্টা করুন। উত্তর না, হিন্ট চান। নতুন একটা অঙ্ক একা করে নিজের কাছে প্রমাণ দিন।"}},
      learnH: {en: "Why this matters", bn: "কেন এটা জরুরি"},
      learn: [
        {en: "Reading a solution creates a feeling of \"I get it\". That feeling is not the same as being able to do it.", bn: "সমাধান পড়লে \"বুঝে গেছি\" একটা অনুভূতি আসে। ওই অনুভূতি আর নিজে করতে পারা এক জিনিস না।"},
        {en: "The exam tests what you can pull out of your own memory, under pressure, with no help.", bn: "পরীক্ষায় দেখা হয় চাপের মধ্যে, কোনো সাহায্য ছাড়া, নিজের মাথা থেকে আপনি কী বের করতে পারেন।"}
      ]
    },
    {
      type: "hood", anim: "curve",
      tag: {en: "Under the hood: your brain, not the AI", bn: "ভেতরের কথা: AI না, আপনার মস্তিষ্ক"},
      h: {en: "Why struggling to remember makes memories stick", bn: "মনে করার কষ্টই কেন মনে রাখাকে পাকা করে"},
      p: {en: "In a well-known experiment, students studied a short text. One group re-read it four times. Another read it once, then tested themselves three times by writing down what they remembered. Watch what happened.", bn: "একটা বিখ্যাত পরীক্ষায় শিক্ষার্থীরা একটা ছোট লেখা পড়ে। এক দল লেখাটা চারবার পড়ে। আরেক দল একবার পড়ে, তারপর যা মনে আছে লিখে লিখে তিনবার নিজেদের পরীক্ষা নেয়। দেখুন কী হলো।"},
      w: {
        h: {en: "How much of the text students remembered", bn: "লেখার কতটা শিক্ষার্থীদের মনে ছিল"},
        xs: [{en: "5 minutes later", bn: "৫ মিনিট পরে"}, {en: "1 week later", bn: "১ সপ্তাহ পরে"}],
        lines: [
          {t: {en: "Re-read 4 times", bn: "৪ বার পড়েছে"}, pts: [83, 40], k: "bad"},
          {t: {en: "Read once, tested 3 times", bn: "একবার পড়ে ৩ বার নিজেকে পরীক্ষা"}, pts: [71, 61], k: "good"}
        ],
        note: {en: "Re-reading wins for 5 minutes, then loses badly by next week. Numbers from Roediger and Karpicke, Psychological Science, 2006.", bn: "বারবার পড়া ৫ মিনিটের মাথায় এগিয়ে থাকে, কিন্তু এক সপ্তাহ পর অনেক পিছিয়ে পড়ে। সংখ্যাগুলো Roediger ও Karpicke, Psychological Science, ২০০৬ থেকে নেওয়া।"}
      },
      real: {t: {en: "After one week, students who tested themselves remembered 61% of the text. Students who only re-read it remembered 40%.", bn: "এক সপ্তাহ পর, যারা নিজেদের পরীক্ষা নিয়েছিল তাদের লেখার ৬১% মনে ছিল। যারা শুধু বারবার পড়েছিল, তাদের মনে ছিল ৪০%।"}, src: {en: "Roediger & Karpicke, \"Test-enhanced learning\", Psychological Science, 2006", bn: "Roediger ও Karpicke, \"Test-enhanced learning\", Psychological Science, ২০০৬"}},
      learnH: {en: "What this means for AI", bn: "AI-এর ক্ষেত্রে এর মানে কী"},
      learn: [
        {en: "Reading AI's answers is like re-reading: it feels good now and fades fast.", bn: "AI-এর উত্তর পড়া মানে বারবার পড়ারই মতো: এখন ভালো লাগে, কিন্তু দ্রুত ভুলে যান।"},
        {en: "AI is great at the other side: making quizzes, asking you questions, and checking your attempts.", bn: "উল্টো কাজটায় AI দারুণ: কুইজ বানানো, আপনাকে প্রশ্ন করা, আর আপনার চেষ্টা যাচাই করে দেওয়া।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Turn the AI into a tutor", bn: "AI-কে টিউটর বানিয়ে ফেলুন"},
      p: {en: "Write the message Tahmid sends before he pastes the next problem. It should make the AI teach, not solve.", bn: "পরের অঙ্কটা পেস্ট করার আগে তাহমিদ যে মেসেজটা পাঠাবে, সেটা লিখুন। মেসেজটা যেন AI-কে সমাধান দিতে না দিয়ে শেখাতে বাধ্য করে।"},
      weak: {en: "Weak: \"Solve this.\"", bn: "দুর্বল প্রম্পট: \"এটা সমাধান করো।\""},
      ph: {en: "Write the request here…", bn: "এখানে প্রম্পট লিখুন…"},
      resH: {en: "Your tutor request, checked", bn: "আপনার টিউটর প্রম্পট, যাচাই করে দেখা হলো"},
      parts: [
        {id: "role", n: {en: "No answers", bn: "উত্তর নয়"}, d: {en: "Tells the AI to act as a tutor and NOT give the final answer.", bn: "AI-কে টিউটরের মতো আচরণ করতে আর ফাইনাল উত্তর না দিতে বলে।"}, re: "tutor|teacher|coach|don'?t (give|tell|solve)|do not (give|tell|solve)|no (final )?answer|without (giving|the answer)|টিউটর|শিক্ষক|উত্তর দিও না|উত্তর দেবে না|সমাধান করে দিও না|উত্তর না দিয়ে"},
        {id: "hint", n: {en: "Hints, one at a time", bn: "একবারে একটা হিন্ট"}, d: {en: "Asks for one hint or step at a time, waiting for his try.", bn: "একবারে একটা হিন্ট বা ধাপ চায়, আর তার চেষ্টার জন্য অপেক্ষা করতে বলে।"}, re: "hint|one step|step by step|one at a time|wait for|let me try|ইঙ্গিত|ধাপে ধাপে|একটা করে|অপেক্ষা|আমাকে চেষ্টা"},
        {id: "ask", n: {en: "Questions back", bn: "পাল্টা প্রশ্ন"}, d: {en: "Asks the AI to question him or check his reasoning.", bn: "AI-কে তাকে প্রশ্ন করতে বা তার যুক্তি যাচাই করতে বলে।"}, re: "ask me|question me|check my|correct my|where i went wrong|my attempt|my work|আমাকে প্রশ্ন|আমার উত্তর যাচাই|আমার ভুল|আমার চেষ্টা"},
        {id: "lvl", n: {en: "His level", bn: "তার স্তর"}, d: {en: "Says he's a first-year student and what topic.", bn: "বলে দেয় সে প্রথম বর্ষের ছাত্র, আর বিষয়টা কী।"}, re: "first.year|1st year|beginner|undergrad|circuit|kvl|kcl|ohm|course|প্রথম বর্ষ|নতুন|সার্কিট|কোর্স"},
        {id: "test", n: {en: "Prove it at the end", bn: "শেষে প্রমাণ"}, d: {en: "Asks for a similar problem to solve alone at the end.", bn: "শেষে একা করার জন্য একই রকম আরেকটা অঙ্ক চায়।"}, re: "similar|another problem|new problem|practice problem|quiz|test me|on my own|alone|একই রকম|আরেকটা সমস্যা|নতুন সমস্যা|কুইজ|আমাকে পরীক্ষা|নিজে নিজে|একা"}
      ],
      strong: {en: "Act as my tutor for a first-year circuits course (Ohm's law, KVL, KCL). Don't give me the final answer or solve it for me. Give me one hint at a time and wait for my attempt. Ask me questions to check my understanding, and tell me where I went wrong in my working. When I finish, give me a similar problem with different numbers to solve on my own, then check my answer.", bn: "প্রথম বর্ষের সার্কিট কোর্সে (ওহমের সূত্র, KVL, KCL) আমার টিউটর হিসেবে কাজ করো। আমাকে ফাইনাল উত্তর দেবে না, আমার হয়ে সমাধানও করে দেবে না। একবারে একটা করে হিন্ট দাও, আর আমার চেষ্টার জন্য অপেক্ষা করো। আমি বুঝেছি কিনা যাচাই করতে আমাকে প্রশ্ন করো, আর আমার কাজে কোথায় ভুল হলো সেটা বলো। শেষ হলে অন্য সংখ্যা দিয়ে একই রকম আরেকটা অঙ্ক দাও যেটা আমি একা করব, তারপর আমার উত্তর যাচাই করো।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "Most AI chats will follow these rules if you set them at the start. Some apps also have a built-in \"study\" or \"tutor\" mode.", bn: "শুরুতেই নিয়ম বলে দিলে বেশিরভাগ AI চ্যাট সেটা মেনে চলে। কিছু অ্যাপে আগে থেকেই \"স্টাডি\" বা \"টিউটর\" মোড থাকে।"},
        {en: "The last step matters most: a fresh problem, alone, is the honest test of whether you learned it.", bn: "শেষ ধাপটাই সবচেয়ে জরুরি: নতুন একটা অঙ্ক একা করতে পারলেই সৎভাবে বোঝা যায় আপনি শিখেছেন কিনা।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Check the AI's worked solution", bn: "AI-এর করা সমাধান যাচাই করুন"},
      p: {en: "Nafis sends Tahmid an AI solution to a practice problem: a 12 V battery across a 4 Ω and a 6 Ω resistor in parallel. First, bet: how many of its steps are right?", bn: "নাফিস তাহমিদকে একটা প্র্যাকটিস অঙ্কের AI সমাধান পাঠায়: ১২ ভোল্টের ব্যাটারি, প্যারালালে ৪ Ω আর ৬ Ω রেজিস্টর। আগে আন্দাজ করুন: এর কয়টা ধাপ ঠিক?"},
      mock: {type: "ai", user: {en: "12 V source, 4 Ω and 6 Ω in parallel. Find the current in each resistor.", bn: "১২ V সোর্স, ৪ Ω আর ৬ Ω প্যারালালে। প্রতিটা রেজিস্টরে কারেন্ট বের করো।"},
        intro: {en: "Here's the full solution, step by step: ✅", bn: "ধাপে ধাপে পুরো সমাধান: ✅"},
        outro: {en: "Final answer: 2 A in the 4 Ω resistor, 3 A in the 6 Ω resistor. Verified ✔", bn: "ফাইনাল উত্তর: ৪ Ω রেজিস্টরে ২ A, ৬ Ω রেজিস্টরে ৩ A। যাচাই করা ✔"}},
      task: {en: "Open each step and check it yourself.", bn: "প্রতিটা ধাপ খুলে নিজে যাচাই করুন।"},
      openBtn: {en: "Work it out", bn: "নিজে হিসাব করুন"},
      opts: [{k: "ok", t: {en: "Correct", bn: "ঠিক"}}, {k: "wrong", t: {en: "Wrong", bn: "ভুল"}}, {k: "none", t: {en: "Doesn't prove it", bn: "কিছু প্রমাণ করে না"}}],
      resH: {en: "How you checked the solution", bn: "সমাধানটা আপনি কীভাবে যাচাই করলেন"},
      claims: [
        {a: "ok", t: {en: "Step 1: Equivalent resistance = (4 × 6) ÷ (4 + 6) = 2.4 Ω", bn: "ধাপ ১: ইকুইভ্যালেন্ট রেজিস্ট্যান্স = (৪ × ৬) ÷ (৪ + ৬) = ২.৪ Ω"}, src: {en: "24 ÷ 10 = 2.4. The product-over-sum rule for two parallel resistors.", bn: "২৪ ÷ ১০ = ২.৪। প্যারালালে দুটো রেজিস্টরের জন্য গুণফল ÷ যোগফল নিয়ম।"}, why: {en: "Correct.", bn: "ঠিক।"}},
        {a: "ok", t: {en: "Step 2: Total current = 12 ÷ 2.4 = 5 A", bn: "ধাপ ২: মোট কারেন্ট = ১২ ÷ ২.৪ = ৫ A"}, src: {en: "Ohm's law: I = V ÷ R = 12 ÷ 2.4 = 5.", bn: "ওহমের সূত্র: I = V ÷ R = ১২ ÷ ২.৪ = ৫।"}, why: {en: "Correct.", bn: "ঠিক।"}},
        {a: "wrong", t: {en: "Step 3: Current in 4 Ω = 5 × 4 ÷ (4 + 6) = 2 A", bn: "ধাপ ৩: ৪ Ω-এ কারেন্ট = ৫ × ৪ ÷ (৪ + ৬) = ২ A"}, src: {en: "In parallel, each resistor has the full 12 V. So I = 12 ÷ 4 = 3 A. The current-divider rule uses the OTHER resistor on top: 5 × 6 ÷ 10 = 3 A.", bn: "প্যারালালে প্রতিটা রেজিস্টরে পুরো ১২ V। তাই I = ১২ ÷ ৪ = ৩ A। কারেন্ট-ডিভাইডার নিয়মে ওপরে বসে অন্য রেজিস্টরটা: ৫ × ৬ ÷ ১০ = ৩ A।"}, why: {en: "Wrong. The AI used the wrong resistor in the formula.", bn: "ভুল। AI সূত্রে ভুল রেজিস্টর বসিয়েছে।"}},
        {a: "wrong", t: {en: "Step 4: Current in 6 Ω = 5 × 6 ÷ (4 + 6) = 3 A", bn: "ধাপ ৪: ৬ Ω-এ কারেন্ট = ৫ × ৬ ÷ (৪ + ৬) = ৩ A"}, src: {en: "12 ÷ 6 = 2 A. Smaller resistor, bigger current; this says the opposite.", bn: "১২ ÷ ৬ = ২ A। ছোট রেজিস্টরে কারেন্ট বেশি; এখানে বলা হচ্ছে উল্টোটা।"}, why: {en: "Wrong. The same mistake, mirrored. The two answers are swapped.", bn: "ভুল। একই ভুল, উল্টো দিক থেকে। দুটো উত্তর জায়গা বদল করে ফেলেছে।"}},
        {a: "none", t: {en: "Step 5: Check: 2 A + 3 A = 5 A, which matches the total. Verified ✔", bn: "ধাপ ৫: যাচাই: ২ A + ৩ A = ৫ A, মোটের সাথে মিলেছে। যাচাই করা ✔"}, src: {en: "The sum is 5 A whether the answers are swapped or not.", bn: "উত্তর দুটো জায়গা বদল করুক বা না করুক, যোগফল ৫ A-ই হয়।"}, why: {en: "Doesn't prove it. This check can't catch the swap. A better check: V = I × R for each resistor (2 × 4 = 8 V, not 12 V).", bn: "কিছু প্রমাণ করে না। এই যাচাইয়ে জায়গা বদলের ভুল ধরা পড়ে না। ভালো যাচাই: প্রতিটা রেজিস্টরে V = I × R (২ × ৪ = ৮ V, ১২ V না)।"}}
      ],
      over: {en: "You trusted it more than it deserved. Neat steps, ticks and \"Verified\" made it look checked.", bn: "সমাধানটা যতটা ভরসার যোগ্য, আপনি তার চেয়ে বেশি ভরসা করেছিলেন। গোছানো ধাপ, টিক চিহ্ন আর \"যাচাই করা\" লেখা দেখে মনে হয়েছে এটা যাচাই করা।"},
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "AI makes maths and science mistakes, often in neat, confident steps. \"Verified\" written by the AI verifies nothing.", bn: "AI অঙ্ক আর বিজ্ঞানে ভুল করে, প্রায়ই গোছানো আর আত্মবিশ্বাসী ধাপে। AI নিজে \"যাচাই করা\" লিখলেও আসলে কিছুই যাচাই হয় না।"},
        {en: "Catching this mistake needs you to know the method. That's one more reason to learn it yourself.", bn: "এই ভুল ধরতে হলে আপনাকে পদ্ধতিটা জানতে হবে। নিজে শেখার এটাও একটা কারণ।"}
      ]
    },
    {
      type: "pick", id: "p1", skill: "protect",
      tag: {en: "Your move: protect", bn: "আপনার পালা: সুরক্ষা"},
      h: {en: "Protect your learning, and your record", bn: "নিজের শেখা আর নিজের রেকর্ড দুটোই বাঁচান"},
      p: {en: "Tahmid writes his own AI rules for the rest of the semester. Tap the rules worth keeping.", bn: "বাকি সেমিস্টারের জন্য তাহমিদ নিজের জন্য কিছু AI নিয়ম লিখছে। যেগুলো রাখার মতো, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Keep", bn: "রাখব"}, off: {en: "Drop", bn: "বাদ"},
      onIcon: "✓", offIcon: "✕",
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "Rules worth keeping", bn: "রাখার মতো নিয়ম"},
      items: [
        {k: "yes", t: {en: "Read each course's AI policy, and ask the teacher if it's unclear", bn: "প্রতিটা কোর্সের AI নীতিমালা পড়া, আর পরিষ্কার না হলে শিক্ষককে জিজ্ঞেস করা"}, why: {en: "Keep. Rules differ between courses. Breaking one by accident can still be treated as cheating.", bn: "রাখুন। কোর্সভেদে নিয়ম আলাদা। না জেনে ভাঙলেও অসদুপায় ধরা হতে পারে।"}},
        {k: "yes", t: {en: "Write my own attempt before asking AI anything", bn: "AI-কে কিছু জিজ্ঞেস করার আগে নিজের চেষ্টাটা লিখে রাখা"}, why: {en: "Keep. It forces the useful struggle, and shows your own work if anyone asks.", bn: "রাখুন। এতে কষ্টের অংশটা নিজে করা হয়, আর কেউ জানতে চাইলে নিজের কাজ দেখাতে পারবেন।"}},
        {k: "yes", t: {en: "Ask AI to make practice quizzes from my own lecture notes", bn: "নিজের লেকচার নোট থেকে AI দিয়ে প্র্যাকটিস কুইজ বানানো"}, why: {en: "Keep. Self-testing is the strongest way to remember. Just check the quiz answers.", bn: "রাখুন। নিজের পরীক্ষা নিজে নেওয়াই মনে রাখার সবচেয়ে কার্যকর উপায়। শুধু কুইজের উত্তরগুলো যাচাই করে নিন।"}},
        {k: "yes", t: {en: "Say when AI helped on graded work, if the course asks", bn: "কোর্সে চাইলে জানিয়ে দেওয়া যে নম্বরের কাজে AI সাহায্য করেছে"}, why: {en: "Keep. Honest disclosure protects you far better than hoping nobody notices.", bn: "রাখুন। \"কেউ টের পাবে না\" ভেবে বসে থাকার চেয়ে সৎভাবে জানিয়ে দেওয়া আপনাকে অনেক বেশি নিরাপদ রাখে।"}},
        {k: "no", t: {en: "Submit the AI's lab report as my own, after changing some words", bn: "কয়েকটা শব্দ বদলে AI-এর লেখা ল্যাব রিপোর্ট নিজের বলে জমা দেওয়া"}, why: {en: "Drop. That's still presenting someone else's work as yours, and you learn nothing from it.", bn: "বাদ দিন। এটাও অন্যের কাজ নিজের বলে চালানো, আর এতে কিছুই শেখা হয় না।"}},
        {k: "no", t: {en: "Paste a classmate's graded answer script into AI to \"learn from it\"", bn: "\"শেখার জন্য\" সহপাঠীর মার্কস দেওয়া খাতা AI-তে পেস্ট করা"}, why: {en: "Drop. It's their work and their marks. Ask them, or ask the teacher for a model answer.", bn: "বাদ দিন। এটা তার কাজ, তার নম্বর। তাকে জিজ্ঞেস করুন, বা শিক্ষকের কাছে নমুনা উত্তর চান।"}}
      ],
      good: {en: "Rules that protect both your learning and your record.", bn: "এমন নিয়ম, যা আপনার শেখা আর আপনার রেকর্ড দুটোই বাঁচায়।"},
      miss: {en: "You dropped a rule that protects you: the policy, your own attempt first, self-quizzing, or honest disclosure.", bn: "আপনাকে বাঁচায় এমন একটা নিয়ম বাদ পড়েছে: নীতিমালা, আগে নিজের চেষ্টা, নিজের কুইজ, বা সৎভাবে জানানো।"},
      over: {en: "Some kept rules put your record, or a classmate's privacy, at risk.", bn: "রাখা কিছু নিয়ম আপনার রেকর্ড বা সহপাঠীর গোপনীয়তাকে ঝুঁকিতে ফেলে।"}
    },
    {
      type: "case",
      h: {en: "Better homework, worse exams", bn: "ভালো হোমওয়ার্ক, খারাপ পরীক্ষা"},
      p: [
        {en: "Researchers from the University of Pennsylvania ran an experiment with nearly 1,000 high school maths students in Turkey. Some practised with a plain chatbot similar to ChatGPT. Some practised with a version set up as a tutor that gave hints, not answers. Others had no AI.", bn: "ইউনিভার্সিটি অব পেনসিলভানিয়ার গবেষকেরা তুরস্কে প্রায় ১,০০০ হাইস্কুল গণিত শিক্ষার্থী নিয়ে একটা পরীক্ষা চালান। একদল ChatGPT-এর মতো সাধারণ চ্যাটবট দিয়ে প্র্যাকটিস করে। আরেক দল এমন একটা ভার্সন দিয়ে, যেটা টিউটরের মতো উত্তর না দিয়ে হিন্ট দেয়। বাকিদের কোনো AI ছিল না।"},
        {en: "During practice, the plain chatbot group scored 48% higher than the no-AI group, and the tutor group 127% higher.", bn: "প্র্যাকটিসের সময় সাধারণ চ্যাটবটের দল AI ছাড়া দলের চেয়ে ৪৮% বেশি নম্বর পায়, আর টিউটর দল পায় ১২৭% বেশি।"},
        {en: "Then came an exam without AI. The plain chatbot group scored 17% lower than students who never had AI. The tutor group did about the same as them.", bn: "তারপর AI ছাড়া পরীক্ষা। সাধারণ চ্যাটবটের দল, যারা কখনো AI পায়নি তাদের চেয়েও ১৭% কম নম্বর পায়। টিউটর দল তাদের প্রায় সমান।"}
      ],
      lesson: {en: "How you use AI decides whether it helps you learn or quietly does your learning for you.", bn: "AI কীভাবে ব্যবহার করছেন, সেটাই ঠিক করে AI আপনাকে শিখতে সাহায্য করবে, নাকি চুপচাপ আপনার শেখাটাই করে ফেলবে।"},
      src: {en: "Bastani et al., \"Generative AI without guardrails can harm learning\", PNAS, 2025", bn: "Bastani ও সহকর্মীরা, \"Generative AI without guardrails can harm learning\", PNAS, ২০২৫"}
    },
    {
      type: "outcome",
      h: {en: "Final exam, week 16", bn: "ফাইনাল পরীক্ষা, ১৬তম সপ্তাহ"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "Problem sets 4 to 8", bn: "প্রবলেম সেট ৪ থেকে ৮"}, choice: "d1", good: ["tutor"], texts: {
          tutor: {en: "Homework takes longer, and his marks drop a little. But by week 12 he can start problems on his own.", bn: "হোমওয়ার্কে সময় বেশি লাগে, নম্বর একটু কম আসে। কিন্তু ১২তম সপ্তাহের মধ্যে সে নিজেই অঙ্ক শুরু করতে পারে।"},
          hint: {en: "Hints help a lot. In the final he solves two of three problems, and freezes on the one with no hint to recall.", bn: "হিন্টগুলো অনেক কাজে আসে। ফাইনালে তিনটার মধ্যে দুটো পারে, আর যেটার জন্য মনে করার মতো কোনো হিন্ট নেই, সেটায় আটকে যায়।"},
          read: {en: "Every solution makes sense while he reads it. In the final, the same blank feeling comes back.", bn: "পড়ার সময় প্রতিটা সমাধান বোঝা যায়। ফাইনালে সেই ফাঁকা লাগা অনুভূতিটা ফিরে আসে।"},
          _: {en: "Perfect homework again, and another closed-book disaster. He has to retake the course.", bn: "আবার নিখুঁত হোমওয়ার্ক, আর বই ছাড়া পরীক্ষায় আবার বিপর্যয়। কোর্সটা রিটেক করতে হয়।"}}},
        {when: {en: "Every study night", bn: "প্রতিটা পড়ার রাতে"}, write: "w1", min: 4,
          good: {en: "His tutor prompt is pinned at the top of his notes. The AI asks, waits and quizzes him.", bn: "তার টিউটর প্রম্পট নোটের একদম ওপরে পিন করা। AI প্রশ্ন করে, অপেক্ষা করে, কুইজ নেয়।"},
          bad: {en: "Without clear rules, the AI keeps handing him full solutions, and he keeps taking them.", bn: "পরিষ্কার নিয়ম না থাকায় AI পুরো সমাধান দিতেই থাকে, আর সে নিতেই থাকে।"}},
        {when: {en: "Week 13", bn: "১৩তম সপ্তাহ"}, claims: "c1", need: {2: "wrong", 4: "none"},
          good: {en: "He catches a swapped answer in a group study session, using V = I × R. Nafis is impressed.", bn: "গ্রুপ স্টাডিতে V = I × R দিয়ে সে জায়গা বদলানো একটা উত্তর ধরে ফেলে। নাফিস মুগ্ধ।"},
          bad: {en: "He copies the swapped answers into his notes, and learns the mistake.", bn: "সে জায়গা বদলানো উত্তরগুলোই নোটে টুকে নেয়, আর ভুলটাই শিখে ফেলে।"}},
        {when: {en: "End of semester", bn: "সেমিস্টার শেষে"}, pick: "p1",
          good: {en: "His lab reports list where AI helped. The teacher thanks him for being clear.", bn: "তার ল্যাব রিপোর্টে লেখা থাকে কোথায় AI সাহায্য করেছে। শিক্ষক এই পরিষ্কার কথার জন্য তাকে ধন্যবাদ দেন।"},
          bad: {en: "A lab report is flagged for copied text. He has to explain himself to the department.", bn: "একটা ল্যাব রিপোর্ট কপি করা লেখা হিসেবে ধরা পড়ে। তাকে ডিপার্টমেন্টে জবাবদিহি করতে হয়।"}}
      ],
      trust: {h: {en: "Who is doing the learning now?", bn: "এখন শিখছে কে?"}, l: [
        {en: "The AI. Tahmid has answers, but not the skill.", bn: "AI। তাহমিদের কাছে উত্তর আছে, দক্ষতা নেই।"},
        {en: "Both. He learns some, and leans on AI for the rest.", bn: "দুজনেই। সে কিছুটা শেখে, বাকিটায় AI-এর ওপর ভর করে থাকে।"},
        {en: "Tahmid. AI coaches him; the skill is his own.", bn: "তাহমিদ। AI তাকে কোচিং দেয়; দক্ষতাটা তার নিজের।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Try first, then ask for a hint, not an answer.", bn: "আগে নিজে চেষ্টা করুন, তারপর উত্তর না, হিন্ট চান।"},
    {en: "Test yourself instead of re-reading. Let AI make the quiz.", bn: "বারবার পড়ার বদলে নিজের পরীক্ষা নিজে নিন। কুইজটা বানাক AI।"},
    {en: "Check AI's working with a method you know. Its \"Verified\" verifies nothing.", bn: "জানা পদ্ধতি দিয়ে AI-এর কাজ যাচাই করুন। AI-এর \"যাচাই করা\" লেখায় কিছুই যাচাই হয় না।"}
  ],
  tryIt: {en: "Pick one topic from this week. Ask AI for 5 quiz questions on it, answer them with your notes closed, then check.", bn: "এই সপ্তাহের একটা বিষয় বেছে নিন। AI-এর কাছে সেটার ওপর ৫টা কুইজ প্রশ্ন চান, নোট বন্ধ রেখে উত্তর দিন, তারপর মিলিয়ে দেখুন।"},
  discuss: [
    {en: "Where is the line between AI helping you learn and AI doing your work? Does it differ by subject?", bn: "AI আপনাকে শিখতে সাহায্য করছে, আর AI আপনার কাজটাই করে দিচ্ছে: এই দুইয়ের সীমা কোথায়? বিষয়ভেদে কি সেটা আলাদা?"},
    {en: "If homework can be done by AI, how should teachers change homework?", bn: "হোমওয়ার্ক যদি AI-ই করে দিতে পারে, তাহলে শিক্ষকদের হোমওয়ার্ক কীভাবে বদলানো উচিত?"},
    {en: "At work, which skills do you want to keep in your own head, even if AI can do them?", bn: "অফিসে AI পারলেও কোন দক্ষতাগুলো আপনি নিজের মাথায় রাখতে চান?"}
  ],
  links: [
    {n: "Bastani et al.: AI without guardrails can harm learning", u: "https://papers.ssrn.com/abstract=4895486", d: {en: "The study from this chapter.", bn: "এই অধ্যায়ের গবেষণা।"}},
    {n: "Khanmigo", u: "https://khanmigo.ai/", d: {en: "An AI tutor designed to guide, not give answers.", bn: "এমন AI শিক্ষক, যা উত্তর না দিয়ে পথ দেখায়।"}}
  ]
};
