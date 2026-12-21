/* Chapter 1.3: The right kind of ask. Part 1, Ask well.
   A teacher builds a class quiz: instruction, question, role or step by step. */
TBYT.chapters[103] = {
  n: 103,
  title: {en: "The right kind of ask", bn: "ঠিক ধরনের প্রম্পট"},
  mins: 15,
  screens: [
    {
      type: "scene",
      tag: {en: "Sunday, 9:20 pm", bn: "রবিবার, রাত ৯:২০"},
      h: {en: "A quiz for tomorrow", bn: "কালকের জন্য একটা কুইজ"},
      p: {en: "Shirin apa teaches science to class 8 at a school in Tongi. Tomorrow's first period is a ten-minute quiz on photosynthesis. She has 52 students, two sections and a pile of copies still to mark.",
          bn: "শিরিন আপা টঙ্গীর একটা স্কুলে ক্লাস এইটে বিজ্ঞান পড়ান। কাল ফার্স্ট পিরিয়ডে সালোকসংশ্লেষণের ওপর দশ মিনিটের কুইজ। ৫২ জন ছাত্রছাত্রী, দুইটা সেকশন, আর এখনো একগাদা খাতা দেখা বাকি।"},
      side: {type: "phone", app: "wa", name: {en: "Head sir", bn: "হেড স্যার"}, msgs: [
        {time: "20:55", t: {en: "Shirin apa, please keep the quiz short and from the book. Parents complained last term about questions from outside the syllabus.", bn: "শিরিন আপা, কুইজটা ছোট আর বই থেকে রাখবেন। গত টার্মে সিলেবাসের বাইরের প্রশ্ন নিয়ে অভিভাবকরা অভিযোগ করেছিলেন।"}}
      ]},
      p2: {en: "She opens a free AI chat and types what anyone would type.", bn: "তিনি একটা ফ্রি AI চ্যাট খুলে সবাই যা লেখে, তা-ই লিখলেন।"},
      mock: {type: "ai", user: {en: "Make a quiz on photosynthesis.", bn: "সালোকসংশ্লেষণ নিয়ে একটা কুইজ বানাও।"},
        intro: {en: "Here is a quiz on photosynthesis:", bn: "সালোকসংশ্লেষণ নিয়ে একটি কুইজ:"},
        list: [
          {en: "Explain the role of RuBisCO in the Calvin cycle.", bn: "ক্যালভিন চক্রে রুবিস্কো-র ভূমিকা ব্যাখ্যা করো।"},
          {en: "Compare C3 and C4 plants with examples.", bn: "উদাহরণসহ C3 আর C4 উদ্ভিদের তুলনা করো।"},
          {en: "Describe the light-dependent reactions in detail.", bn: "আলোক-নির্ভর বিক্রিয়াগুলো বিস্তারিত বর্ণনা করো।"},
          {en: "Why are leaves green?", bn: "পাতা সবুজ কেন?"},
          {en: "Write the balanced chemical equation of photosynthesis.", bn: "সালোকসংশ্লেষণের সমতাকৃত রাসায়নিক সমীকরণ লেখো।"}
        ]},
      p3: {en: "Five essay questions, three of them at university level, and no answer key. She needed ten multiple-choice questions a 13-year-old can do in ten minutes. The AI didn't fail. It answered the ask she typed, not the one in her head.",
           bn: "পাঁচটা রচনামূলক প্রশ্ন, তার তিনটা ভার্সিটি লেভেলের, আর কোনো উত্তরমালা নেই। অথচ তার দরকার ছিল দশটা MCQ, যা ১৩ বছরের একজন শিক্ষার্থী দশ মিনিটে পারবে। AI ভুল কিছু করেনি। তিনি যা লিখেছেন সেটারই উত্তর দিয়েছে, মাথায় যা ভাবছিলেন সেটার না।"},
      note: {en: "You will make 3 decisions about how to ask, check and reuse.", bn: "কীভাবে চাইবেন, কীভাবে যাচাই করবেন আর কীভাবে আবার কাজে লাগাবেন, এই নিয়ে ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "ask",
      tag: {en: "Decision 1 of 3 · Asking", bn: "সিদ্ধান্ত ১/৩ · জিজ্ঞেস করা"},
      h: {en: "Ask again, but how?", bn: "আবার জিজ্ঞেস করবেন, কিন্তু কীভাবে?"},
      p: {en: "It's getting late. She has one good try left before she gives up and writes the quiz by hand.", bn: "রাত বাড়ছে। হাল ছেড়ে হাতে লিখতে বসার আগে আর একবার ভালো করে চেষ্টা করা যায়।"},
      q: {en: "Which ask does she send?", bn: "তিনি কোন প্রম্পটটা পাঠাবেন?"},
      opts: [
        {id: "again", s: 0, t: {en: "Press \"regenerate\" until a better quiz turns up.", bn: "ভালো কুইজ না আসা পর্যন্ত বারবার \"regenerate\" চাপা।"},
         res: {en: "Six tries, six different quizzes, all still essays. Nothing in the ask changed, so nothing important in the answer changed either.", bn: "ছয়বার চেষ্টা, ছয়টা আলাদা কুইজ, সবগুলোই রচনামূলক। প্রম্পটে কিছুই বদলায়নি, তাই উত্তরেও আসল কিছু বদলায়নি।"}},
        {id: "role", s: 30, t: {en: "\"You are the best science teacher in the world. Make a perfect quiz.\"", bn: "\"তুমি পৃথিবীর সেরা বিজ্ঞান শিক্ষক। একটা নিখুঁত কুইজ বানাও।\""},
         res: {en: "The tone gets friendlier, but the AI still doesn't know the class, the length or the format. A role sets the voice. It doesn't supply the facts.", bn: "ভাষাটা একটু মিষ্টি হলো, কিন্তু AI এখনো জানে না কোন ক্লাস, কয়টা প্রশ্ন, কী ফরম্যাট। রোল দিলে ভাষার ধরন বদলায়, তথ্য আসে না।"}},
        {id: "question", s: 20, t: {en: "\"What would be a good quiz on photosynthesis?\"", bn: "\"সালোকসংশ্লেষণ নিয়ে ভালো কুইজ কেমন হতে পারে?\""},
         res: {en: "She gets three paragraphs about what makes quizzes effective. A question invites a discussion. She needed a finished quiz.", bn: "তিনি পেলেন ভালো কুইজ কেমন হয় তা নিয়ে তিন প্যারাগ্রাফ লেকচার। প্রশ্ন করলে আলোচনা আসে। অথচ তার দরকার ছিল রেডি কুইজ।"}},
        {id: "instruct", s: 100, t: {en: "An instruction: \"Write 10 multiple-choice questions on photosynthesis for class 8 in Bangladesh, using only the chapter text I paste below. Four options each, one correct. Then an answer key with one line on why.\"", bn: "একটা নির্দেশ: \"নিচে যে অধ্যায়টা পেস্ট করছি, শুধু সেখান থেকে বাংলাদেশের ক্লাস এইটের জন্য সালোকসংশ্লেষণের ওপর ১০টা MCQ লেখো। প্রতিটায় চারটা অপশন, একটা সঠিক। তারপর উত্তরমালা, প্রতিটার পাশে এক লাইনে কেন।\""},
         res: {en: "Ten clear questions in the book's own words, with a key. It's not perfect yet, but now it's worth checking.", bn: "বইয়ের ভাষাতেই দশটা পরিষ্কার প্রশ্ন, সাথে উত্তরমালা। এখনো নিখুঁত না, তবে এবার যাচাই করার মতো।"}}
      ],
      after: {h: {en: "Match the ask to the job", bn: "কাজ বুঝে প্রম্পট দিন"}, t: {en: "When you want something made, give an instruction with the details. Ask a question when you want to understand or explore.", bn: "কিছু বানিয়ে নিতে চাইলে খুঁটিনাটিসহ নির্দেশ দিন। কিছু বুঝতে বা জানতে চাইলে প্রশ্ন করুন।"}},
      learnH: {en: "Pasting the chapter", bn: "অধ্যায় পেস্ট করা"},
      learn: [
        {en: "\"Only from this text\" keeps the AI inside the syllabus, which is exactly what the head sir asked for.", bn: "\"শুধু এই লেখা থেকে\" বললে AI সিলেবাসের বাইরে যায় না, হেড স্যার ঠিক এটাই চেয়েছিলেন।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Four kinds of ask, and what each adds", bn: "চার ধরনের প্রম্পট, আর প্রতিটি কী যোগ করে"},
      p: {en: "Turn each kind on and watch the quiz change. Each one fixes a different problem.", bn: "একেকটা ধরন চালু করে দেখুন কুইজ কীভাবে বদলায়। প্রতিটা আলাদা একটা সমস্যা ঠিক করে।"},
      w: {
        toggles: [
          {id: "instr", t: {en: "Instruction: say exactly what to make", bn: "নির্দেশ: ঠিক কী বানাতে হবে বলুন"}, on: false},
          {id: "ques", t: {en: "Question: \"What do students usually confuse here?\"", bn: "প্রশ্ন: \"এই টপিকে ছাত্ররা সাধারণত কোথায় গুলিয়ে ফেলে?\""}, on: false},
          {id: "role", t: {en: "Role: \"Write as a class 8 teacher in Bangladesh\"", bn: "রোল: \"বাংলাদেশের ক্লাস এইটের শিক্ষক হিসেবে লেখো\""}, on: false},
          {id: "steps", t: {en: "Step by step: first list the facts, wait, then write questions", bn: "ধাপে ধাপে: আগে তথ্যগুলোর লিস্ট দাও, থামো, তারপর প্রশ্ন লেখো"}, on: false}
        ],
        nodes: [
          {t: {en: "Five essay questions at university level", bn: "ভার্সিটি লেভেলের পাঁচটা রচনামূলক প্রশ্ন"}, k: "bad", unless: "instr"},
          {t: {en: "Ten multiple-choice questions with an answer key", bn: "উত্তরমালাসহ দশটা MCQ"}, k: "good", need: "instr"},
          {t: {en: "The wrong options are silly, so anyone can guess", bn: "ভুল অপশনগুলো হাস্যকর, যে কেউ আন্দাজে পারবে"}, k: "warn", unless: "ques"},
          {t: {en: "Wrong options use real mix-ups: oxygen or carbon dioxide, root or leaf", bn: "ভুল অপশনে আসল গুলিয়ে ফেলার জায়গা: অক্সিজেন না কার্বন ডাই-অক্সাইড, মূল না পাতা"}, k: "good", need: "ques"},
          {t: {en: "The words sound like a textbook from abroad", bn: "শব্দগুলো যেন বিদেশি টেক্সটবুকের"}, k: "warn", unless: "role"},
          {t: {en: "Short sentences, the terms her students already know", bn: "ছোট বাক্য, ছাত্রদের চেনা শব্দ"}, k: "good", need: "role"},
          {t: {en: "Two questions test facts that aren't in the chapter", bn: "দুইটা প্রশ্নে এমন তথ্য, যা অধ্যায়ে নেই"}, k: "bad", unless: "steps"},
          {t: {en: "She approves ten facts first, so every question rests on a fact she checked", bn: "তিনি আগে দশটা তথ্য দেখে ওকে করেন, তাই প্রতিটা প্রশ্ন যাচাই করা তথ্যের ওপর দাঁড়ানো"}, k: "good", need: "steps"},
          {t: {en: "A quiz she can print after fifteen minutes of checking", bn: "পনেরো মিনিট মিলিয়ে দেখার পর প্রিন্ট করার মতো কুইজ"}, k: "good", need: ["instr", "ques", "role", "steps"]}
        ],
        base: {en: "Most good asks mix kinds: an instruction for the job, a question to bring in what you don't know, a role for the voice, and steps when it's big enough to go wrong.", bn: "বেশিরভাগ ভালো প্রম্পটে কয়েক ধরন মেশানো থাকে: কাজটার জন্য নির্দেশ, যা জানেন না তা জানতে প্রশ্ন, ভাষার ধরনের জন্য রোল, আর কাজটা বড় হলে ধাপে ধাপে।"},
        notes: [
          {id: "instr", t: {en: "Use an instruction when you know what you want made: a list, a letter, a table, a quiz.", bn: "কী বানাতে চান জানা থাকলে নির্দেশ দিন: লিস্ট, চিঠি, টেবিল, কুইজ।"}},
          {id: "ques", t: {en: "Use a question to bring in knowledge you don't have, then feed the answer into your instruction.", bn: "যা আপনার জানা নেই তা জানতে প্রশ্ন করুন, তারপর সেই উত্তর নির্দেশে জুড়ে দিন।"}},
          {id: "role", t: {en: "A role changes the tone and level. It adds no facts, so never use it instead of details.", bn: "রোল দিলে ভাষা আর লেভেল বদলায়, কিন্তু কোনো তথ্য যোগ হয় না। তাই খুঁটিনাটির বদলে কখনো শুধু রোল দেবেন না।"}},
          {id: "steps", t: {en: "Steps let you catch a mistake early, before it spreads into ten questions.", bn: "ধাপে ধাপে করলে ভুলটা শুরুতেই ধরা পড়ে, দশটা প্রশ্নে ছড়িয়ে পড়ার আগে।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "There's no magic sentence. Each kind of ask does one job, and you choose the ones this task needs.", bn: "কোনো জাদুর লাইন নেই। প্রতিটা ধরন একটা কাজ করে, আর এই কাজে কোনগুলো লাগবে, সেটা আপনি বেছে নেন।"}
      ]
    },
    {
      type: "claims",
      id: "c1",
      skill: "check",
      tag: {en: "Decision 2 of 3 · Checking", bn: "সিদ্ধান্ত ২/৩ · যাচাই করা"},
      h: {en: "The answer key", bn: "উত্তরপত্র"},
      p: {en: "It's 10:05 pm. The quiz looks good. She'll mark 52 papers with this key, so a wrong line here becomes 52 wrong marks.", bn: "রাত ১০:০৫। কুইজটা ভালোই দেখাচ্ছে। এই উত্তরমালা দিয়ে তিনি ৫২টা খাতা দেখবেন, তাই এখানে একটা লাইন ভুল মানে ৫২টা ভুল নম্বর।"},
      mock: {type: "ai", user: {en: "Now the answer key, one line on why for each.", bn: "এবার উত্তরমালা দাও, প্রতিটার পাশে এক লাইনে কেন।"},
        intro: {en: "Answer key (selected):", bn: "উত্তরমালা (কয়েকটা):"},
        list: [
          {en: "Q1 (b): During photosynthesis plants take in carbon dioxide and give out oxygen.", bn: "প্র১ (খ): সালোকসংশ্লেষণে উদ্ভিদ কার্বন ডাই-অক্সাইড গ্রহণ করে আর অক্সিজেন ত্যাগ করে।"},
          {en: "Q3 (c): Photosynthesis takes place in the mitochondria of leaf cells.", bn: "প্র৩ (গ): সালোকসংশ্লেষণ ঘটে পাতার কোষের মাইটোকন্ড্রিয়ায়।"},
          {en: "Q5 (a): The food a plant makes in photosynthesis is glucose.", bn: "প্র৫ (ক): সালোকসংশ্লেষণে উদ্ভিদ যে খাদ্য তৈরি করে তা হলো গ্লুকোজ।"},
          {en: "Q7 (d): Photosynthesis is fastest at night, when leaves are cool.", bn: "প্র৭ (ঘ): রাতে পাতা ঠান্ডা থাকে বলে তখন সালোকসংশ্লেষণ সবচেয়ে দ্রুত হয়।"},
          {en: "Q9 (b): This question comes from page 54 of your class 8 textbook.", bn: "প্র৯ (খ): এই প্রশ্নটি আপনার অষ্টম শ্রেণির বইয়ের ৫৪ পৃষ্ঠা থেকে।"}
        ]},
      confQ: {en: "Before you check: how much of this key would you trust?", bn: "মিলিয়ে দেখার আগে আন্দাজ করুন: এই উত্তরমালার কতটা আপনি বিশ্বাস করবেন?"},
      task: {en: "Check each line against the chapter she pasted. Open the chapter, then give your verdict.", bn: "প্রতিটা লাইন তার পেস্ট করা অধ্যায়ের সাথে মিলিয়ে দেখুন। অধ্যায়টা খুলুন, তারপর বলুন ঠিক কি না।"},
      openBtn: {en: "Open the chapter", bn: "অধ্যায় খুলুন"},
      opts: [
        {k: "ok", t: {en: "Matches the chapter", bn: "অধ্যায়ের সাথে মেলে"}},
        {k: "wrong", t: {en: "Contradicts it", bn: "অধ্যায়ের উল্টো"}},
        {k: "none", t: {en: "Can't be checked", bn: "যাচাই করা যায় না"}}
      ],
      skipBtn: {en: "Skip checking and print", bn: "যাচাই না করে প্রিন্ট করে ফেলা"},
      skipped: {en: "She printed without checking. Two answers in the key are wrong, and she'll mark correct students wrong.", bn: "তিনি যাচাই না করেই প্রিন্ট করলেন। উত্তরমালার দুটো উত্তর ভুল, তাই যারা ঠিক লিখেছে তাদেরই তিনি কেটে দেবেন।"},
      over: {en: "You trusted the key more than it deserved. Neat formatting made the wrong lines look as sure as the right ones.", bn: "উত্তরমালাকে যতটা বিশ্বাস করা উচিত, তার চেয়ে বেশি করেছেন। সুন্দর ফরম্যাটের কারণে ভুল লাইনগুলোও ঠিকগুলোর মতোই কনফিডেন্ট দেখায়।"},
      under: {en: "You were more doubtful than needed. Fine, as long as doubt turns into checking.", bn: "দরকারের চেয়ে একটু বেশি সন্দেহ করেছেন। সমস্যা নেই, যদি সন্দেহ থেকে যাচাই করেন।"},
      resH: {en: "How well did you check the key?", bn: "উত্তরমালা কতটা ভালোভাবে যাচাই করলেন?"},
      claims: [
        {a: "ok", t: {en: "Plants take in carbon dioxide and give out oxygen.", bn: "উদ্ভিদ কার্বন ডাই-অক্সাইড গ্রহণ করে আর অক্সিজেন ত্যাগ করে।"}, src: {en: "Chapter: \"Green plants take in carbon dioxide from the air and release oxygen.\"", bn: "অধ্যায়: \"সবুজ উদ্ভিদ বাতাস থেকে কার্বন ডাই-অক্সাইড গ্রহণ করে এবং অক্সিজেন ত্যাগ করে।\""}, why: {en: "Correct, in the book's own words.", bn: "ঠিক, বইয়ের নিজের ভাষাতেই।"}},
        {a: "wrong", t: {en: "Photosynthesis takes place in the mitochondria.", bn: "সালোকসংশ্লেষণ মাইটোকন্ড্রিয়ায় ঘটে।"}, src: {en: "Chapter: \"Photosynthesis takes place in the chloroplasts, which contain chlorophyll.\"", bn: "অধ্যায়: \"সালোকসংশ্লেষণ ঘটে ক্লোরোপ্লাস্টে, যেখানে ক্লোরোফিল থাকে।\""}, why: {en: "Wrong. It's the chloroplast. Mitochondria are a classic mix-up, which is why it makes a good wrong option, not a good answer.", bn: "ভুল। হবে ক্লোরোপ্লাস্ট। মাইটোকন্ড্রিয়া নিয়ে ছাত্ররা প্রায়ই গুলিয়ে ফেলে, তাই এটা ভালো ভুল অপশন হতে পারে, কিন্তু সঠিক উত্তর না।"}},
        {a: "ok", t: {en: "The food made is glucose.", bn: "তৈরি হওয়া খাদ্য গ্লুকোজ।"}, src: {en: "Chapter: \"Plants use light energy to make glucose from carbon dioxide and water.\"", bn: "অধ্যায়: \"উদ্ভিদ আলোক শক্তি ব্যবহার করে কার্বন ডাই-অক্সাইড আর পানি থেকে গ্লুকোজ তৈরি করে।\""}, why: {en: "Correct.", bn: "ঠিক।"}},
        {a: "wrong", t: {en: "Photosynthesis is fastest at night.", bn: "রাতে সালোকসংশ্লেষণ সবচেয়ে দ্রুত হয়।"}, src: {en: "Chapter: \"Photosynthesis needs light. It happens in daylight.\"", bn: "অধ্যায়: \"সালোকসংশ্লেষণের জন্য আলো দরকার। এটি দিনের আলোয় ঘটে।\""}, why: {en: "Wrong, and the made-up reason (\"leaves are cool\") makes it sound convincing.", bn: "ভুল, আর বানানো কারণটা (\"পাতা ঠান্ডা থাকে\") শুনতে বেশ বিশ্বাসযোগ্য লাগে।"}},
        {a: "none", t: {en: "This comes from page 54 of the textbook.", bn: "এটা বইয়ের ৫৪ পৃষ্ঠা থেকে।"}, src: {en: "She pasted the chapter text with no page numbers. The AI never saw the book.", bn: "তিনি পৃষ্ঠা নম্বর ছাড়া শুধু অধ্যায়ের লেখাটা পেস্ট করেছিলেন। AI বইটা কখনো দেখেইনি।"}, why: {en: "Can't be checked from what she gave it, so it was invented. Cut page numbers unless you supplied them.", bn: "তিনি যা দিয়েছেন তা দিয়ে মেলানো যায় না, মানে এটা বানানো। নিজে না দিলে পৃষ্ঠা নম্বর কেটে দিন।"}}
      ],
      learnH: {en: "Check the key, not just the questions", bn: "শুধু প্রশ্ন না, উত্তরমালাও যাচাই করুন"},
      learn: [
        {en: "A wrong question confuses students for a minute. A wrong answer key gives them the wrong mark, and teaches them the wrong fact.", bn: "প্রশ্ন ভুল হলে ছাত্ররা এক মিনিট কনফিউজড থাকে। উত্তরমালা ভুল হলে ভুল নম্বর পায়, আর ভুল তথ্য শিখে যায়।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "decide",
      tag: {en: "Decision 3 of 3 · Deciding", bn: "সিদ্ধান্ত ৩/৩ · সিদ্ধান্ত নেওয়া"},
      h: {en: "Section B needs a different version", bn: "সেকশন বি-এর জন্য আলাদা ভার্সন"},
      p: {en: "Monday, 7:30 am. Section B sits the quiz after section A, and students talk in the corridor. She needs version B in twenty minutes.", bn: "সোমবার, সকাল ৭:৩০। সেকশন এ-র পরে সেকশন বি কুইজ দেবে, আর ছাত্ররা বারান্দায় বলাবলি করে। বিশ মিনিটের মধ্যে ভার্সন বি লাগবে।"},
      q: {en: "What does she do?", bn: "তিনি কী করবেন?"},
      opts: [
        {id: "trust", s: 0, t: {en: "Ask for version B and print it. She already checked version A.", bn: "ভার্সন বি চেয়ে নিয়ে প্রিন্ট করা। ভার্সন এ তো আগেই যাচাই করা হয়েছে।"},
         res: {en: "Version B is a new answer. The night-time error is back in question 4, with a new reason.", bn: "ভার্সন বি একদম নতুন উত্তর। রাতের সেই ভুলটা ৪ নম্বর প্রশ্নে ফিরে এসেছে, এবার নতুন কারণসহ।"}},
        {id: "newchat", s: 20, t: {en: "Open a new chat: \"Make another photosynthesis quiz.\"", bn: "নতুন চ্যাট খুলে: \"সালোকসংশ্লেষণের আরেকটা কুইজ বানাও।\""},
         res: {en: "The new chat has none of last night's details or corrections. She's back to essay questions.", bn: "নতুন চ্যাটে গত রাতের কোনো খুঁটিনাটি বা সংশোধন নেই। আবার সেই রচনামূলক প্রশ্ন।"}},
        {id: "shuffle", s: 60, t: {en: "Shuffle the order of the questions and options herself.", bn: "নিজেই প্রশ্ন আর অপশনের ক্রম উল্টেপাল্টে দেওয়া।"},
         res: {en: "Safe and checked, but students who heard \"the answer to the photosynthesis one is glucose\" still have it.", bn: "নিরাপদ আর যাচাই করা, কিন্তু যারা শুনে ফেলেছে \"সালোকসংশ্লেষণের প্রশ্নটার উত্তর গ্লুকোজ\", তারা তো জেনেই গেছে।"}},
        {id: "variant", s: 100, t: {en: "In the same chat: \"Using my corrected key, write version B on the same facts with new wording and options.\" Then check version B's key against the chapter.", bn: "একই চ্যাটে: \"আমার ঠিক করা উত্তরমালা ধরে, একই তথ্য নিয়ে নতুন ভাষা আর নতুন অপশনে ভার্সন বি লেখো।\" তারপর ভার্সন বি-এর উত্তরমালা অধ্যায়ের সাথে মিলিয়ে দেখা।"},
         res: {en: "Same facts, new questions. She checks ten answers in six minutes, because she knows exactly what to look for now.", bn: "একই তথ্য, নতুন প্রশ্ন। ছয় মিনিটে তিনি দশটা উত্তর মিলিয়ে ফেলেন, কারণ এখন জানেন ঠিক কী দেখতে হবে।"}}
      ],
      after: {h: {en: "Every new answer is new", bn: "প্রতিটা নতুন উত্তরই নতুন করে যাচাই করুন"}, t: {en: "Checking version A doesn't check version B. Reuse what you learned (the details, the corrections) and check again, faster.", bn: "ভার্সন এ যাচাই করলেই ভার্সন বি যাচাই হয়ে যায় না। যা শিখেছেন (খুঁটিনাটি, সংশোধন) আবার কাজে লাগান, আর আবার যাচাই করুন, এবার আরও দ্রুত।"}},
      learnH: {en: "Keep your best ask", bn: "সেরা প্রম্পটটা রেখে দিন"},
      learn: [
        {en: "Save the instruction that worked in a note. Next month's quiz on respiration starts from it, not from zero.", bn: "যে নির্দেশটা কাজ করেছে সেটা একটা নোটে সেভ করে রাখুন। আগামী মাসে শ্বসনের কুইজ শুরু হবে সেখান থেকে, শূন্য থেকে না।"}
      ]
    },
    {
      type: "outcome",
      h: {en: "How Monday went", bn: "সোমবার কেমন গেল"},
      p: {en: "This is what your three choices led to.", bn: "আপনার তিনটা সিদ্ধান্তের ফল এই।"},
      events: [
        {when: {en: "Sunday, 10:30 pm", bn: "রবিবার, রাত ১০:৩০"}, choice: "d1", good: ["instruct"], texts: {
          again: {en: "She gave up at 11 pm and wrote the quiz by hand until midnight.", bn: "রাত ১১টায় হাল ছেড়ে মাঝরাত পর্যন্ত হাতে কুইজ লিখলেন।"},
          role: {en: "A friendlier quiz, still full of essay questions. She rewrote most of it.", bn: "একটু মিষ্টি ভাষার কুইজ, কিন্তু রচনামূলক প্রশ্নে ভরা। বেশিরভাগই আবার লিখতে হলো।"},
          question: {en: "Good advice about quizzes, and no quiz. She made one herself after midnight.", bn: "কুইজ নিয়ে ভালো পরামর্শ, কিন্তু কুইজ নেই। মাঝরাতের পর নিজেই বানাতে বসলেন।"},
          instruct: {en: "Ten questions from the book were ready by 10:15 pm.", bn: "রাত ১০:১৫-র মধ্যেই বই থেকে দশটা প্রশ্ন রেডি।"}
        }},
        {when: {en: "Monday, marking", bn: "সোমবার, খাতা দেখা"}, claims: "c1", need: {"1": "wrong", "3": "wrong"},
         good: {en: "The key was right. Marks went up on the board by lunch, and nobody argued.", bn: "উত্তরমালা ঠিক ছিল। দুপুরের মধ্যে নম্বর বোর্ডে উঠে গেল, কেউ আপত্তি করেনি।"},
         bad: {en: "Rakib wrote \"chloroplast\" and was marked wrong. His mother showed the book to the head sir.", bn: "রাকিব \"ক্লোরোপ্লাস্ট\" লিখে নম্বর কাটা খেল। তার মা হেড স্যারকে বইটা খুলে দেখালেন।"}},
        {when: {en: "Monday, section B", bn: "সোমবার, সেকশন বি"}, choice: "d2", good: ["variant"], texts: {
          trust: {en: "Version B taught 26 students that photosynthesis is fastest at night.", bn: "ভার্সন বি ২৬ জন ছাত্রকে শিখিয়ে দিল যে রাতেই সালোকসংশ্লেষণ সবচেয়ে দ্রুত হয়।"},
          newchat: {en: "No usable version B. Section B got the same paper, with answers already going round.", bn: "কাজে লাগার মতো ভার্সন বি নেই। সেকশন বি একই প্রশ্ন পেল, ততক্ষণে উত্তর ছড়িয়ে গেছে।"},
          shuffle: {en: "A fair test, mostly. A few students knew the answers already.", bn: "মোটামুটি ঠিকঠাক পরীক্ষা। কয়েকজন আগেই উত্তর জেনে গিয়েছিল।"},
          variant: {en: "A fair, checked version B. Section B's scores looked like section A's.", bn: "ঠিকঠাক, যাচাই করা ভার্সন বি। সেকশন বি-র নম্বরও সেকশন এ-র মতোই এল।"}
        }}
      ],
      trust: {h: {en: "The head sir's trust in Shirin apa's AI quizzes", bn: "শিরিন আপার AI কুইজের ওপর হেড স্যারের ভরসা"}, l: [
        {en: "Low. He asks to see every quiz before it's printed.", bn: "কম। ছাপানোর আগে প্রতিটি কুইজ দেখতে চান।"},
        {en: "Fair. He spot-checks now and then.", bn: "মোটামুটি। মাঝেমধ্যে মিলিয়ে দেখেন।"},
        {en: "High. He asks her to show the other teachers how she does it.", bn: "অনেক। অন্য শিক্ষকদের শিখিয়ে দিতে বলেন তিনি কীভাবে করেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "To get something made, give an instruction with the details. To understand, ask a question.", bn: "কিছু বানাতে চাইলে খুঁটিনাটিসহ নির্দেশ দিন। কিছু বুঝতে চাইলে প্রশ্ন করুন।"},
    {en: "A role sets the voice. It never replaces the facts.", bn: "রোল ভাষার ধরন ঠিক করে, কিন্তু কখনো তথ্যের বদলি হয় না।"},
    {en: "For anything with many parts, go step by step and approve the first step.", bn: "কাজটা বড় হলে ধাপে ধাপে যান, আর প্রথম ধাপটা নিজে দেখে ওকে করুন।"},
    {en: "Check every new version, even when you checked the last one.", bn: "আগেরটা যাচাই করে থাকলেও প্রতিটা নতুন ভার্সন আবার যাচাই করুন।"}
  ],
  tryIt: {en: "Pick something you make often: a quiz, a report, a notice. Write one instruction for it with the details, ask one question that brings in something you don't know, and save the version that works.",
          bn: "যা আপনি প্রায়ই বানান তার একটা বেছে নিন: কুইজ, রিপোর্ট, নোটিশ। খুঁটিনাটিসহ একটা নির্দেশ লিখুন, এমন একটা প্রশ্ন করুন যাতে আপনার অজানা কিছু উঠে আসে, আর যে ভার্সনটা কাজ করে সেটা সেভ করে রাখুন।"},
  discuss: [
    {en: "When did a role (\"act as a lawyer\") help you, and when did it only change the tone?", bn: "কখন একটা রোল (\"আইনজীবীর মতো উত্তর দাও\") আসলেই কাজে লেগেছে, আর কখন শুধু ভাষা বদলেছে?"},
    {en: "Which of your tasks are big enough to need steps?", bn: "আপনার কোন কাজগুলো এত বড় যে ধাপে ধাপে করা উচিত?"},
    {en: "How would you check an answer key in a subject you don't teach?", bn: "যে বিষয় আপনি পড়ান না, তার উত্তরমালা কীভাবে যাচাই করবেন?"}
  ],
  links: [
    {n: "Anthropic: prompt engineering overview", u: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview", d: {en: "Clear instructions, examples, roles and step by step, with samples.", bn: "পরিষ্কার নির্দেশ, উদাহরণ, রোল আর ধাপে ধাপে কাজ, নমুনাসহ।"}},
    {n: "OpenAI: prompt engineering guide", u: "https://developers.openai.com/api/docs/guides/prompt-engineering", d: {en: "Another official guide to writing clear asks.", bn: "পরিষ্কার প্রম্পট লেখার আরেকটা অফিশিয়াল গাইড।"}},
    {n: "Google: prompt design strategies", u: "https://ai.google.dev/gemini-api/docs/prompting-strategies", d: {en: "Google's own advice, with before-and-after examples.", bn: "আগে-পরের উদাহরণসহ গুগলের নিজের টিপস।"}},
    {n: "NCTB textbooks", u: "https://nctb.gov.bd/", d: {en: "The official textbooks, so the AI works from your syllabus.", bn: "অফিশিয়াল পাঠ্যবই, যাতে AI আপনার সিলেবাস থেকেই কাজ করে।"}}
  ]
};
