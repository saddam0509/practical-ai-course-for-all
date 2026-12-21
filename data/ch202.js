/* Chapter 2.2: Thinking out loud. Part 2, Think before you trust.
   Reasoning models and step-by-step answers, and how neat steps can hide a mistake. */
TBYT.chapters[202] = {
  n: 202,
  title: {en: "Thinking out loud", bn: "জোরে জোরে ভাবা"},
  mins: 15,
  screens: [
    {
      type: "scene",
      tag: {en: "Friday, 4:30 pm", bn: "শুক্রবার, বিকেল ৪:৩০"},
      h: {en: "\"Thought for 41 seconds\"", bn: "\"৪১ সেকেন্ড ভেবেছে\""},
      p: {en: "Rumana cooks lunch boxes from her kitchen in Dhanmondi and delivers them to offices nearby, Sunday to Thursday. Thirty-five regular customers want a monthly plan instead of paying daily. She needs a price that covers her costs and leaves her a 25% profit.",
          bn: "রুমানা ধানমন্ডির নিজের রান্নাঘর থেকে টিফিন রান্না করে আশপাশের অফিসে পৌঁছে দেন, রবিবার থেকে বৃহস্পতিবার। পঁয়ত্রিশজন রেগুলার কাস্টমার রোজ রোজ টাকা না দিয়ে একটা মাসিক প্ল্যান চান। তার এমন একটা দাম দরকার যাতে খরচ উঠে আসে আর ২৫% লাভ থাকে।"},
      p2: {en: "The quick answer from her AI chat was a single number with no working: \"3,000 taka a month.\" So she switches on the app's thinking mode and asks again. This time the AI thinks for 41 seconds and lays out neat steps.",
           bn: "AI চ্যাটের তাড়াতাড়ি দেওয়া উত্তরটা ছিল কোনো হিসাব ছাড়া একটা সংখ্যা: \"মাসে ৩,০০০ টাকা।\" তাই তিনি অ্যাপের থিংকিং মোড চালু করে আবার জিজ্ঞেস করলেন। এবার AI ৪১ সেকেন্ড ভেবে সুন্দর করে ধাপগুলো সাজিয়ে দিল।"},
      mock: {type: "ai", name: {en: "AI · thinking mode", bn: "AI · থিংকিং মোড"}, user: {en: "I cook lunch boxes Sunday to Thursday. Box costs 85 taka, delivery 15 taka a box. What should a monthly plan cost for 25% profit?", bn: "আমি রবিবার থেকে বৃহস্পতিবার টিফিন রান্না করি। প্রতি বক্সে খরচ ৮৫ টাকা, ডেলিভারি ১৫ টাকা। ২৫% লাভে মাসিক প্ল্যানের দাম কত হওয়া উচিত?"},
        intro: {en: "Thought for 41 seconds. Let's work through this step by step:", bn: "৪১ সেকেন্ড ভেবেছে। ধাপে ধাপে দেখা যাক:"},
        list: [
          {en: "Cost per box: 85 taka.", bn: "প্রতি বক্সের খরচ: ৮৫ টাকা।"},
          {en: "Delivery per box: 15 taka. Total per box: 100 taka.", bn: "প্রতি বক্সে ডেলিভারি: ১৫ টাকা। প্রতি বক্সে মোট: ১০০ টাকা।"},
          {en: "A month has 30 days, so cost per customer: 100 × 30 = 3,000 taka.", bn: "মাসে ৩০ দিন, তাই প্রতি কাস্টমারের খরচ: ১০০ × ৩০ = ৩,০০০ টাকা।"},
          {en: "Most tiffin services in Dhaka charge 3,500 to 4,000 taka a month.", bn: "ঢাকার বেশিরভাগ টিফিন সার্ভিস মাসে ৩,৫০০ থেকে ৪,০০০ টাকা নেয়।"},
          {en: "With 25% profit: 3,000 × 1.25 = 3,750 taka a month.", bn: "২৫% লাভসহ: ৩,০০০ × ১.২৫ = মাসে ৩,৭৫০ টাকা।"}
        ]},
      p3: {en: "It looks careful. Every line has a number and a reason. That's exactly why it's easy to stop checking.",
           bn: "দেখে মনে হয় খুব যত্ন নিয়ে করা। প্রতিটা লাইনে সংখ্যা আছে, কারণ আছে। ঠিক এই কারণেই যাচাই করা বাদ দিয়ে ফেলা সহজ।"},
      note: {en: "You will make 3 decisions. The prices are examples.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন। দামগুলো উদাহরণ।"}
    },
    {
      type: "claims",
      id: "c1",
      skill: "check",
      tag: {en: "Decision 1 of 3 · Checking", bn: "সিদ্ধান্ত ১/৩ · যাচাই করা"},
      h: {en: "Check the steps, not the length of the thinking", bn: "কতক্ষণ ভেবেছে সেটা না, ধাপগুলো যাচাই করুন"},
      p: {en: "Rumana has her own notebook: her costs, her rider's rate and her calendar. Check each step against it.", bn: "রুমানার নিজের খাতা আছে: তার খরচ, রাইডারের রেট আর ক্যালেন্ডার। প্রতিটা ধাপ খাতার সাথে মিলিয়ে দেখুন।"},
      mock: {type: "ai", name: {en: "AI · thinking mode", bn: "AI · থিংকিং মোড"}, intro: {en: "The five steps again:", bn: "আবার পাঁচটা ধাপ:"},
        list: [
          {en: "Cost per box: 85 taka.", bn: "প্রতি বক্সের খরচ: ৮৫ টাকা।"},
          {en: "Delivery: 15 taka per box.", bn: "ডেলিভারি: প্রতি বক্সে ১৫ টাকা।"},
          {en: "30 days a month, so 3,000 taka per customer.", bn: "মাসে ৩০ দিন, তাই প্রতি কাস্টমার ৩,০০০ টাকা।"},
          {en: "Most Dhaka tiffin services charge 3,500 to 4,000 taka.", bn: "ঢাকার বেশিরভাগ টিফিন সার্ভিস ৩,৫০০ থেকে ৪,০০০ টাকা নেয়।"},
          {en: "Add 25%: 3,750 taka.", bn: "২৫% যোগ: ৩,৭৫০ টাকা।"}
        ]},
      confQ: {en: "Before you check: how much of this would you bet is right?", bn: "মিলিয়ে দেখার আগে আন্দাজ করুন: এর কতগুলো ঠিক?"},
      task: {en: "Open her notebook for each step, then give your verdict.", bn: "প্রতিটা ধাপের জন্য তার খাতা খুলুন, তারপর বলুন ঠিক কি না।"},
      openBtn: {en: "Open her notebook", bn: "তার খাতা খুলুন"},
      opts: [
        {k: "ok", t: {en: "Correct", bn: "সঠিক"}},
        {k: "wrong", t: {en: "Wrong", bn: "ভুল"}},
        {k: "none", t: {en: "No source for it", bn: "এর কোনো সোর্স নেই"}}
      ],
      skipBtn: {en: "It thought for 41 seconds. Use 3,750.", bn: "৪১ সেকেন্ড ভেবেছে। ৩,৭৫০-ই নিয়ে নিন।"},
      skipped: {en: "She announced 3,750 taka. The plan costs more than paying daily, and nobody signs up.", bn: "তিনি ৩,৭৫০ টাকা ঘোষণা করলেন। প্ল্যানের দাম রোজ রোজ দেওয়ার চেয়েও বেশি পড়ল, তাই কেউ নিল না।"},
      over: {en: "You trusted the steps more than they deserved. Long thinking and tidy working don't make each step right.", bn: "ধাপগুলোকে যতটা বিশ্বাস করা উচিত, তার চেয়ে বেশি করেছেন। লম্বা ভাবনা আর গোছানো হিসাব থাকলেই প্রতিটা ধাপ ঠিক হয়ে যায় না।"},
      under: {en: "You were more doubtful than needed. Good, as long as you check step by step.", bn: "দরকারের চেয়ে একটু বেশি সন্দেহ করেছেন। সেটা ভালো, যদি ধাপে ধাপে মিলিয়ে দেখেন।"},
      resH: {en: "How well did you check the steps?", bn: "ধাপগুলো কতটা ভালোভাবে যাচাই করলেন?"},
      claims: [
        {a: "ok", t: {en: "Cost per box: 85 taka.", bn: "প্রতি বক্সের খরচ: ৮৫ টাকা।"}, src: {en: "Notebook: rice 40, curry and dal 35, box and bag 10 = 85.", bn: "খাতা: চাল ৪০, তরকারি আর ডাল ৩৫, বক্স আর ব্যাগ ১০ = ৮৫।"}, why: {en: "Correct. It's the number she gave.", bn: "ঠিক। তার নিজের দেওয়া সংখ্যাই।"}},
        {a: "ok", t: {en: "Delivery: 15 taka per box.", bn: "ডেলিভারি: প্রতি বক্সে ১৫ টাকা।"}, src: {en: "Notebook: rider 600 taka a day for about 40 boxes = 15.", bn: "খাতা: রাইডার দিনে ৬০০ টাকা, প্রায় ৪০ বক্স = ১৫।"}, why: {en: "Correct.", bn: "সঠিক।"}},
        {a: "wrong", t: {en: "30 days a month.", bn: "মাসে ৩০ দিন।"}, src: {en: "Calendar: Sunday to Thursday only. About 22 cooking days a month.", bn: "ক্যালেন্ডার: শুধু রবিবার থেকে বৃহস্পতিবার। মাসে মোটামুটি ২২ দিন রান্না।"}, why: {en: "Wrong, and she told it so. One wrong number in step 3 makes every later step wrong, however neat.", bn: "ভুল, আর তিনি এটা বলেও দিয়েছিলেন। ৩ নম্বর ধাপের একটা ভুল সংখ্যা পরের সব ধাপ ভুল করে দেয়, যত গোছানোই হোক।"}},
        {a: "none", t: {en: "Most Dhaka tiffin services charge 3,500 to 4,000 taka.", bn: "ঢাকার বেশিরভাগ টিফিন সার্ভিস ৩,৫০০ থেকে ৪,০০০ টাকা নেয়।"}, src: {en: "No search was run and no source given. Her notebook has nothing on competitors.", bn: "কোনো সার্চ হয়নি, কোনো সোর্সও নেই। তার খাতায় অন্য টিফিন সার্ভিসের দাম নিয়ে কিছুই নেই।"}, why: {en: "A confident claim with nothing behind it. It also happens to make 3,750 look reasonable.", bn: "পেছনে কোনো ভিত্তি নেই এমন কনফিডেন্ট দাবি। আর এটাই ৩,৭৫০-কে যুক্তিসঙ্গত দেখায়।"}},
        {a: "ok", t: {en: "Add 25%.", bn: "২৫% যোগ।"}, src: {en: "Notebook: \"Profit target 25%.\"", bn: "খাতা: \"লাভের লক্ষ্য ২৫%।\""}, why: {en: "The method is right. The number it's applied to isn't.", bn: "পদ্ধতি ঠিক। কিন্তু যে সংখ্যায় বসানো হলো, সেটা ঠিক না।"}}
      ],
      learnH: {en: "The right answer", bn: "সঠিক উত্তর"},
      learn: [
        {en: "100 taka × 22 days = 2,200 taka. Plus 25% = 2,750 taka a month. The thinking was long; the error was one word.", bn: "১০০ টাকা × ২২ দিন = ২,২০০ টাকা। ২৫% যোগ করলে মাসে ২,৭৫০ টাকা। ভাবনাটা ছিল লম্বা; ভুলটা ছিল একটা শব্দে।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "What thinking mode does, and doesn't do", bn: "থিংকিং মোড কী করে, আর কী করে না"},
      p: {en: "Reasoning models write out intermediate steps before the final answer. That helps with maths, logic and planning. Turn on each habit and see what changes.", bn: "রিজনিং মডেল ফাইনাল উত্তরের আগে মাঝের ধাপগুলো লিখে নেয়। অঙ্ক, যুক্তি আর প্ল্যানিংয়ে এতে কাজ হয়। একটা একটা অভ্যাস চালু করে দেখুন কী বদলায়।"},
      w: {
        toggles: [
          {id: "think", t: {en: "Thinking mode on", bn: "থিংকিং মোড চালু"}, on: false},
          {id: "facts", t: {en: "Every fact in the ask (22 days, her costs)", bn: "প্রম্পটে সব তথ্য (২২ দিন, তার খরচ)"}, on: false},
          {id: "trace", t: {en: "\"Say where each number came from\"", bn: "\"প্রতিটা সংখ্যা কোথা থেকে এল বলো\""}, on: false},
          {id: "redo", t: {en: "She redoes the key step herself", bn: "আসল ধাপটা তিনি নিজে আবার করেন"}, on: false}
        ],
        nodes: [
          {t: {en: "One number, no working, nothing to check", bn: "একটা সংখ্যা, কোনো হিসাব নেই, মিলিয়ে দেখার কিছু নেই"}, k: "bad", unless: "think"},
          {t: {en: "Working laid out step by step, and some slips get caught along the way", bn: "ধাপে ধাপে হিসাব, আর পথে কিছু ভুল ধরা পড়ে"}, k: "good", need: "think"},
          {t: {en: "Neat steps feel trustworthy, whether or not each one is right", bn: "গোছানো ধাপ দেখে বিশ্বাস হয়, প্রতিটা ঠিক হোক বা না হোক"}, k: "warn", need: "think"},
          {t: {en: "Where a fact is missing or vague, it fills the gap with the most common guess: 30 days", bn: "যেখানে তথ্য নেই বা ঝাপসা, সেখানে সবচেয়ে চলতি আন্দাজটা বসিয়ে দেয়: ৩০ দিন"}, k: "bad", unless: "facts"},
          {t: {en: "\"22 cooking days\" is in the ask, stated as a number", bn: "\"২২ দিন রান্না\" প্রম্পটেই আছে, সংখ্যায় লেখা"}, k: "good", need: "facts"},
          {t: {en: "Claims with no source blend in with the real ones", bn: "সোর্স ছাড়া দাবিগুলো আসলগুলোর সাথে মিশে যায়"}, k: "bad", unless: "trace"},
          {t: {en: "\"3,500 to 4,000: no source\" now stands out", bn: "\"৩,৫০০ থেকে ৪,০০০: সোর্স নেই\" এখন আলাদা করে চোখে পড়ে"}, k: "good", need: "trace"},
          {t: {en: "100 × 22 on her own calculator: 2,200. The answer is hers now.", bn: "নিজের ক্যালকুলেটরে ১০০ × ২২: ২,২০০। উত্তরটা এখন তার নিজের।"}, k: "good", need: "redo"},
          {t: {en: "2,750 taka: a plan people sign up for, and a profit she can count on", bn: "২,৭৫০ টাকা: এমন প্ল্যান যা মানুষ নেয়, আর এমন লাভ যার ওপর ভরসা করা যায়"}, k: "good", need: ["think", "facts", "trace", "redo"]}
        ],
        base: {en: "Thinking helps the model work through a problem. It doesn't give it facts it doesn't have, and the steps it shows may not be the whole story of how it got there.", bn: "ভাবলে মডেল সমস্যার ভেতর দিয়ে ধাপে ধাপে এগোতে পারে। কিন্তু যে তথ্য তার কাছে নেই সেটা পায় না, আর যে ধাপগুলো দেখায় সেগুলো সে কীভাবে উত্তরে পৌঁছাল তার পুরো গল্প নাও হতে পারে।"},
        notes: [
          {id: "think", t: {en: "Use it for maths, logic, planning and comparing options. It's slower, and many free plans limit how often you can use it.", bn: "অঙ্ক, যুক্তি, প্ল্যানিং আর অপশন তুলনা করায় ব্যবহার করুন। এটা ধীর, আর অনেক ফ্রি প্ল্যানে কতবার ব্যবহার করা যাবে তার লিমিট থাকে।"}},
          {id: "facts", t: {en: "Thinking longer about a wrong fact just gives a more detailed wrong answer.", bn: "ভুল তথ্য নিয়ে বেশি ভাবলে শুধু আরও বিস্তারিত একটা ভুল উত্তর আসে।"}},
          {id: "trace", t: {en: "Ask for each number's source: \"you said\", \"I assumed\" or \"I looked up\". Check every \"I assumed\".", bn: "প্রতিটা সংখ্যার সোর্স চান: \"আপনি বলেছেন\", \"আমি ধরে নিয়েছি\" নাকি \"আমি খুঁজে পেয়েছি\"। প্রতিটা \"ধরে নিয়েছি\" যাচাই করুন।"}},
          {id: "redo", t: {en: "You don't need to redo everything. Redo the step the answer depends on most.", bn: "সব আবার করতে হবে না। উত্তর যে ধাপের ওপর সবচেয়ে বেশি দাঁড়িয়ে আছে, শুধু সেটা আবার করুন।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Shown steps are useful because you can check them. They are not proof that the answer is right.", bn: "দেখানো ধাপ কাজের, কারণ সেগুলো মিলিয়ে দেখা যায়। কিন্তু উত্তর ঠিক হওয়ার প্রমাণ না।"}
      ]
    },
    {
      type: "case",
      tag: {en: "This really happened", bn: "এটা সত্যিই হয়েছিল"},
      h: {en: "The steps didn't mention the hint", bn: "ধাপগুলোতে হিন্টের কথা ছিল না"},
      p: {en: "In April 2025, Anthropic researchers slipped hints about the answer into questions and watched whether reasoning models admitted using them. Claude 3.7 Sonnet mentioned the hint 25% of the time and DeepSeek R1 39% of the time, on average. Most of the time, the written reasoning left out something that shaped the answer.",
          bn: "২০২৫ সালের এপ্রিলে অ্যানথ্রপিকের গবেষকেরা প্রশ্নের ভেতরে উত্তরের হিন্ট লুকিয়ে রেখে দেখেন, রিজনিং মডেলগুলো সেটা ব্যবহার করার কথা স্বীকার করে কিনা। গড়ে Claude 3.7 Sonnet ২৫% আর DeepSeek R1 ৩৯% সময় হিন্টের কথা বলেছে। বেশিরভাগ সময় লেখা যুক্তিতে এমন কিছু বাদ পড়েছে, যা আসলে উত্তরটাকে প্রভাবিত করেছিল।"},
      lesson: {en: "Read the steps as a draft to check, not as an honest diary of how the answer was made.", bn: "ধাপগুলোকে মিলিয়ে দেখার একটা ড্রাফট হিসেবে পড়ুন, উত্তর কীভাবে এল তার সৎ ডায়েরি হিসেবে না।"},
      src: {en: "Anthropic, \"Reasoning models don't always say what they think\", 3 April 2025", bn: "অ্যানথ্রপিক, \"Reasoning models don't always say what they think\", ৩ এপ্রিল ২০২৫"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "ask",
      tag: {en: "Decision 2 of 3 · Asking", bn: "সিদ্ধান্ত ২/৩ · জিজ্ঞেস করা"},
      h: {en: "Next month: a plan for three sizes", bn: "আগামী মাস: তিন মাপের প্ল্যান"},
      p: {en: "Customers ask for options: 10, 15 or 22 days a month. Rumana wants a price for each, and to know how many customers she needs to cover her rider's monthly fee.", bn: "কাস্টমাররা অপশন চান: মাসে ১০, ১৫ বা ২২ দিন। রুমানা প্রতিটার দাম জানতে চান, আর রাইডারের মাসিক খরচ উঠাতে কতজন কাস্টমার লাগবে সেটাও।"},
      q: {en: "How does she ask?", bn: "তিনি কীভাবে জিজ্ঞেস করবেন?"},
      opts: [
        {id: "short", s: 0, t: {en: "\"Price my tiffin plans.\"", bn: "\"আমার টিফিন প্ল্যানের দাম ঠিক করো।\""},
         res: {en: "Long thinking, three tidy prices, all built on guessed costs and a 30-day month again.", bn: "লম্বা ভাবনা, তিনটা গোছানো দাম, কিন্তু সবই আবার আন্দাজের খরচ আর ৩০ দিনের মাসের ওপর।"}},
        {id: "hard", s: 30, t: {en: "\"Think very carefully and be 100% accurate. Price my 10, 15 and 22-day plans.\"", bn: "\"খুব সাবধানে ভাবো আর ১০০% নির্ভুল হও। আমার ১০, ১৫ আর ২২ দিনের প্ল্যানের দাম ঠিক করো।\""},
         res: {en: "It thinks longer. It still has to guess her costs. Asking for accuracy doesn't supply the facts accuracy needs.", bn: "বেশিক্ষণ ভাবে। তবু তার খরচ আন্দাজ করতে হয়। নির্ভুল হতে বললেই নির্ভুল হওয়ার জন্য দরকারি তথ্য চলে আসে না।"}},
        {id: "full", s: 100, t: {en: "Give her costs, the day counts and the rider's fee. Ask for a small table, and: \"For every number, say whether I gave it or you assumed it.\"", bn: "নিজের খরচ, দিনের সংখ্যা আর রাইডারের খরচ দেওয়া। একটা ছোট টেবিল চাওয়া, আর বলা: \"প্রতিটা সংখ্যার পাশে লেখো আমি দিয়েছি নাকি তুমি ধরে নিয়েছ।\""},
         res: {en: "A three-row table. Only one number is marked \"assumed\": packaging for the 10-day plan. She checks that one.", bn: "তিন রো-এর টেবিল। শুধু একটা সংখ্যার পাশে লেখা \"ধরে নেওয়া\": ১০ দিনের প্ল্যানের প্যাকেজিং। তিনি শুধু সেটাই যাচাই করেন।"}},
        {id: "steps", s: 50, t: {en: "Give the facts and ask: \"Show your steps.\"", bn: "তথ্যগুলো দিয়ে বলা: \"তোমার ধাপগুলো দেখাও।\""},
         res: {en: "Good working, but she has to read every line to find what was assumed.", bn: "ভালো হিসাব, কিন্তু কোনটা ধরে নেওয়া তা খুঁজতে তাকে প্রতিটা লাইন পড়তে হয়।"}}
      ],
      after: {h: {en: "Facts first, then thinking", bn: "আগে তথ্য, তারপর ভাবনা"}, t: {en: "A reasoning model is only as good as the facts you give it. Ask it to label what it assumed, so you know where to look.", bn: "রিজনিং মডেল ততটাই ভালো, যতটা ভালো আপনার দেওয়া তথ্য। কোনটা ধরে নিয়েছে তা আলাদা করে লিখতে বলুন, যাতে জানেন কোথায় দেখতে হবে।"}},
      learnH: {en: "\"Think step by step\"", bn: "\"ধাপে ধাপে ভাবো\""},
      learn: [
        {en: "With older or quick models, asking for steps often improves maths. With reasoning models, it happens anyway. Labelling sources is the part that helps you.", bn: "পুরোনো বা ফাস্ট মডেলে ধাপ চাইলে প্রায়ই অঙ্ক ভালো হয়। রিজনিং মডেলে এটা এমনিতেই হয়। আপনার আসল কাজে লাগে সোর্স আলাদা করে লেখানো।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "decide",
      tag: {en: "Decision 3 of 3 · Deciding", bn: "সিদ্ধান্ত ৩/৩ · সিদ্ধান্ত নেওয়া"},
      h: {en: "Which job gets thinking mode?", bn: "কোন কাজে থিংকিং মোড?"},
      p: {en: "Her free plan allows only a few thinking-mode messages a day. She has four jobs this evening.", bn: "তার ফ্রি প্ল্যানে দিনে মাত্র কয়েকটা থিংকিং মোডের মেসেজ। আজ সন্ধ্যায় কাজ চারটা।"},
      q: {en: "Where should she spend it?", bn: "কোথায় খরচ করবেন?"},
      opts: [
        {id: "prices", s: 0, t: {en: "\"What's the price of onions at Karwan Bazar today?\"", bn: "\"আজ কারওয়ান বাজারে পেঁয়াজের দাম কত?\""},
         res: {en: "A thoughtful-sounding guess. Thinking can't find today's prices; only a search, a market app or a phone call can.", bn: "ভেবেচিন্তে বলা শোনায় এমন একটা আন্দাজ। ভেবে আজকের দাম জানা যায় না; জানা যায় সার্চ করে, বাজারের অ্যাপে বা একটা ফোন করে।"}},
        {id: "message", s: 30, t: {en: "A friendly WhatsApp message announcing the plans", bn: "প্ল্যান চালুর খবর দিয়ে একটা ফ্রেন্ডলি হোয়াটসঅ্যাপ মেসেজ"},
         res: {en: "A nice message, after a long wait. The quick mode would have written the same.", bn: "সুন্দর মেসেজ, লম্বা অপেক্ষার পর। ফাস্ট মোডও একই লিখত।"}},
        {id: "menu", s: 20, t: {en: "Translating the menu into English", bn: "মেনু ইংরেজিতে ট্রান্সলেট করা"},
         res: {en: "Fine, but no better than the quick mode, and it used up her limit.", bn: "ঠিক আছে, কিন্তু ফাস্ট মোডের চেয়ে ভালো না, আর লিমিট শেষ।"}},
        {id: "breakeven", s: 100, t: {en: "Working out how many customers she needs on each plan to cover the rider and still make 25%", bn: "রাইডারের খরচ মিটিয়ে ২৫% লাভ রাখতে প্রতিটা প্ল্যানে কতজন কাস্টমার লাগবে, সেটা হিসাব করা"},
         res: {en: "A multi-step problem with her own numbers: exactly what thinking mode is for. She checks the key step on her calculator.", bn: "তার নিজের সংখ্যা নিয়ে কয়েক ধাপের একটা সমস্যা: থিংকিং মোড ঠিক এর জন্যই। আসল ধাপটা তিনি ক্যালকুলেটরে মিলিয়ে নেন।"}}
      ],
      after: {h: {en: "Thinking is for problems, not lookups", bn: "ভাবনা সমস্যার জন্য, খোঁজার জন্য না"}, t: {en: "Use thinking mode for problems with several steps and facts you supply. For today's facts, search. For simple writing, the quick mode is enough.", bn: "আপনার দেওয়া তথ্যসহ কয়েক ধাপের সমস্যায় থিংকিং মোড। আজকের তথ্যের জন্য সার্চ। সহজ লেখার জন্য ফাস্ট মোডই যথেষ্ট।"}},
      learnH: {en: "Longer isn't always better", bn: "লম্বা মানেই ভালো না"},
      learn: [
        {en: "Waiting 40 seconds for a greeting message isn't care. It's a slower way to get the same answer.", bn: "একটা শুভেচ্ছার মেসেজের জন্য ৪০ সেকেন্ড অপেক্ষা মানে যত্ন না। একই উত্তর পাওয়ার একটা ধীর উপায় মাত্র।"}
      ]
    },
    {
      type: "outcome",
      h: {en: "How the plans went", bn: "প্ল্যানগুলো কেমন চলল"},
      p: {en: "This is what your three choices led to.", bn: "আপনার তিনটা সিদ্ধান্তের ফল এই।"},
      events: [
        {when: {en: "Launch week", bn: "চালু করার সপ্তাহ"}, claims: "c1", need: {"2": "wrong", "3": "none"},
         good: {en: "She launched at 2,750 taka. Twenty-six of the thirty-five signed up in three days.", bn: "তিনি ২,৭৫০ টাকায় চালু করলেন। তিন দিনে পঁয়ত্রিশজনের মধ্যে ছাব্বিশজন নিলেন।"},
         bad: {en: "At 3,750 taka the plan cost more than paying daily. Two people signed up, and one asked why.", bn: "৩,৭৫০ টাকায় প্ল্যানটা রোজ রোজ দেওয়ার চেয়েও দামি। দুজন নিলেন, আর একজন জানতে চাইলেন কেন এত দাম।"}},
        {when: {en: "Next month", bn: "পরের মাস"}, choice: "d1", good: ["full"], texts: {
          short: {en: "Three plans priced on guesses. The 10-day plan lost money.", bn: "আন্দাজের ওপর তিন প্ল্যানের দাম। ১০ দিনের প্ল্যানে লোকসান।"},
          hard: {en: "Careful-sounding prices on guessed costs. She found out at the end of the month.", bn: "আন্দাজের খরচে সাবধানী শোনানো দাম। মাস শেষে টের পেলেন।"},
          full: {en: "All three plans covered their costs, and she knew which number to watch.", bn: "তিনটা প্ল্যানেই খরচ উঠে এল, আর কোন সংখ্যার দিকে নজর রাখতে হবে তিনি জানতেন।"},
          steps: {en: "Right in the end, after an hour of reading every line.", bn: "শেষে ঠিক হলো, তবে প্রতিটা লাইন পড়তে এক ঘণ্টা লাগল।"}
        }},
        {when: {en: "That evening", bn: "সেই সন্ধ্যা"}, choice: "d2", good: ["breakeven"], texts: {
          prices: {en: "She bought onions on a guessed price, and her break-even sum waited until tomorrow.", bn: "আন্দাজের দামে পেঁয়াজ কিনলেন, আর লাভ-লোকসানের হিসাব পড়ে রইল কালকের জন্য।"},
          message: {en: "A lovely message, and no thinking left for the sum that mattered.", bn: "সুন্দর মেসেজ, কিন্তু জরুরি হিসাবের জন্য থিংকিং মোডের লিমিট শেষ।"},
          menu: {en: "A good menu, and no idea how many customers she needed.", bn: "ভালো মেনু, কিন্তু কতজন কাস্টমার লাগবে তার কোনো আইডিয়া নেই।"},
          breakeven: {en: "She knows she needs 18 customers on the 22-day plan. She has 26.", bn: "তিনি জানেন ২২ দিনের প্ল্যানে ১৮ জন কাস্টমার লাগবে। আছেন ২৬ জন।"}
        }}
      ],
      trust: {h: {en: "Rumana's trust in her own pricing", bn: "নিজের দাম ঠিক করা নিয়ে রুমানার ভরসা"}, l: [
        {en: "Low. She doesn't know whether to trust the AI or her notebook.", bn: "কম। AI নাকি নিজের খাতা, কাকে বিশ্বাস করবেন বুঝতে পারছেন না।"},
        {en: "Fair. She checks the big numbers.", bn: "মোটামুটি। বড় সংখ্যাগুলো মিলিয়ে দেখেন।"},
        {en: "High. She uses thinking mode for the hard sums and checks the step that matters.", bn: "বেশি। কঠিন হিসাবে থিংকিং মোড চালান আর জরুরি ধাপটা নিজে মিলিয়ে নেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Treat shown steps as a draft to check, not as proof.", bn: "দেখানো ধাপকে প্রমাণ না, মিলিয়ে দেখার ড্রাফট হিসেবে দেখুন।"},
    {en: "Give every fact; thinking longer can't replace a missing one.", bn: "সব তথ্য দিন; বেশি ভাবলেও যে তথ্য নেই তার অভাব মেটে না।"},
    {en: "Ask it to label each number: you gave it, it assumed it, or it looked it up.", bn: "প্রতিটা সংখ্যার পাশে লেখাতে বলুন: আপনি দিয়েছেন, সে ধরে নিয়েছে, নাকি খুঁজে পেয়েছে।"},
    {en: "Use thinking mode for multi-step problems, search for today's facts, quick mode for simple writing.", bn: "কয়েক ধাপের সমস্যায় থিংকিং মোড, আজকের তথ্যে সার্চ, সহজ লেখায় ফাস্ট মোড।"}
  ],
  tryIt: {en: "Give a reasoning model a small money problem from your own life, with all the numbers. Ask it to label every number as given, assumed or looked up, then redo the one step the answer depends on most.",
          bn: "নিজের জীবনের টাকা-পয়সার একটা ছোট সমস্যা সব সংখ্যাসহ একটা রিজনিং মডেলকে দিন। প্রতিটা সংখ্যা দেওয়া, ধরে নেওয়া নাকি খুঁজে পাওয়া তা লিখতে বলুন, তারপর উত্তর যে ধাপের ওপর সবচেয়ে বেশি দাঁড়িয়ে আছে সেটা নিজে আবার করুন।"},
  discuss: [
    {en: "Why do neat, numbered steps make us trust an answer more?", bn: "গোছানো, নম্বর দেওয়া ধাপ দেখলে কেন আমরা উত্তরে বেশি ভরসা করি?"},
    {en: "Which of your tasks really need a reasoning model?", bn: "আপনার কোন কাজে সত্যিই রিজনিং মডেল লাগে?"},
    {en: "If the shown reasoning isn't always the whole story, what is it still good for?", bn: "দেখানো যুক্তি যদি সবসময় পুরো গল্প না হয়, তবু এটা কী কাজে লাগে?"}
  ],
  links: [
    {n: "Anthropic: reasoning models don't always say what they think", u: "https://www.anthropic.com/research/reasoning-models-dont-say-think", d: {en: "The 2025 study on hidden hints in reasoning.", bn: "যুক্তিতে লুকানো হিন্ট নিয়ে ২০২৫ সালের গবেষণা।"}},
    {n: "OpenAI: reasoning models", u: "https://developers.openai.com/api/docs/guides/reasoning", d: {en: "What reasoning models are good at, from OpenAI.", bn: "রিজনিং মডেল কোন কাজে ভালো, OpenAI-এর ব্যাখ্যা।"}},
    {n: "Anthropic: adaptive thinking", u: "https://platform.claude.com/docs/en/build-with-claude/thinking/adaptive", d: {en: "How Claude's thinking mode works.", bn: "Claude-এর থিংকিং মোড কীভাবে কাজ করে।"}},
    {n: "Google: Gemini thinking", u: "https://ai.google.dev/gemini-api/docs/thinking", d: {en: "Gemini's thinking models and when to use them.", bn: "Gemini-র থিংকিং মডেল আর কখন ব্যবহার করবেন।"}}
  ]
};
