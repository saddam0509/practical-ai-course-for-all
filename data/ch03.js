/* Chapter 3: Mother's new medicine.
   Theme: likely words are not checked facts; "are you sure?" can flip an answer; experts own health decisions.
   Medicine names and leaflet text are made up. This chapter gives no medical advice. */
TBYT.chapters[3] = {
  title: {en: "Mother's new medicine", bn: "মায়ের নতুন ওষুধ"},
  mins: 12,
  screens: [
    {
      type: "scene",
      tag: {en: "Thursday, 9:30 pm", bn: "বৃহস্পতিবার, রাত ৯:৩০"},
      h: {en: "A new strip of tablets", bn: "নতুন একটা ওষুধের পাতা"},
      p: [
        {en: "Rumana's mother, 58, came back from the doctor with a new medicine for blood pressure. She already takes another one every morning.", bn: "রুমানার মা, বয়স ৫৮, ডাক্তার দেখিয়ে প্রেশারের নতুন একটা ওষুধ নিয়ে ফিরেছেন। প্রতিদিন সকালে তিনি আগে থেকেই আরেকটা ওষুধ খান।"},
        {en: "\"The doctor talked so fast,\" Ammu says. \"Do I take both? Or stop the old one?\" The chamber is closed until Sunday.", bn: "\"ডাক্তার এত তাড়াতাড়ি বলে দিলেন,\" আম্মু বলেন। \"দুটোই খাব? নাকি পুরোনোটা বন্ধ?\" রবিবারের আগে চেম্বার বন্ধ।"}
      ],
      side: {type: "phone", app: "wa", name: {en: "Family group", bn: "ফ্যামিলি গ্রুপ"}, msgs: [
        {t: {en: "Khala: Forwarded: garlic water every morning can replace blood pressure tablets! Natural is best 🌿", bn: "খালা: ফরোয়ার্ডেড: প্রতিদিন সকালে রসুন-পানি খেলে প্রেশারের ওষুধ লাগে না! প্রাকৃতিকই সেরা 🌿"}, time: "21:12"},
        {t: {en: "Mama: Just ask that AI, Rumana. It knows everything.", bn: "মামা: রুমানা, ওই AI-টাকেই জিজ্ঞেস কর। ও তো সব জানে।"}, time: "21:20"}
      ]},
      p2: {en: "Rumana types the question. The answer comes in a calm, clear voice.", bn: "রুমানা প্রশ্নটা লিখলেন। শান্ত, পরিষ্কার সুরে উত্তর এল।"},
      mock: {type: "ai", user: {en: "My mother takes Tensolin every morning. The doctor added Novaprim 5 mg. Can she take both together?", bn: "আমার মা প্রতিদিন সকালে টেনসোলিন খান। ডাক্তার নোভাপ্রিম ৫ মি.গ্রা. যোগ করেছেন। দুটো কি একসাথে খাওয়া যাবে?"},
        intro: {en: "Yes, Tensolin and Novaprim are commonly taken together and there are no known problems. She can take both in the morning.", bn: "হ্যাঁ, টেনসোলিন আর নোভাপ্রিম সাধারণত একসাথে খাওয়া হয় এবং কোনো জানা সমস্যা নেই। তিনি সকালে দুটোই খেতে পারেন।"}},
      p3: {en: "It sounds like a doctor. But where did that sentence come from?", bn: "শুনতে একদম ডাক্তারের মতো। কিন্তু এই বাক্যটা এল কোথা থেকে?"},
      note: {en: "Medicine names in this story are made up. This chapter is about using AI safely around health. It is not medical advice.", bn: "এই গল্পের ওষুধের নামগুলো বানানো। এই চ্যাপ্টার স্বাস্থ্যের ব্যাপারে AI নিরাপদে ব্যবহার করা নিয়ে। এটা কোনো চিকিৎসা পরামর্শ না।"}
    },
    {
      type: "hood", anim: "predict",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "AI picks likely words, one at a time", bn: "AI একটা একটা করে সম্ভাব্য শব্দ বাছে"},
      p: {en: "A language model writes by guessing the next word, again and again. It chooses words that often came next in its training text. Watch it finish one sentence. Look at how close some choices are.", bn: "ভাষা মডেল লেখে পরের শব্দটা আন্দাজ করে করে, বারবার। ট্রেনিংয়ের লেখায় যে শব্দ প্রায়ই পরে এসেছে, সেটাই বাছে। দেখুন এটা একটা বাক্য কীভাবে শেষ করে। খেয়াল করুন কিছু অপশন একটা আরেকটার কত কাছাকাছি।"},
      w: {
        prefix: {en: "Tensolin and Novaprim can be", bn: "টেনসোলিন আর নোভাপ্রিম"},
        steps: [
          {c: [[{en: "taken", bn: "একসাথে"}, 46], [{en: "dangerous", bn: "বিপজ্জনক"}, 31], [{en: "risky", bn: "ঝুঁকিপূর্ণ"}, 23]], n: {en: "Three paths. \"Taken\" wins by a small margin.", bn: "তিনটা পথ। অল্প ব্যবধানে প্রথমটা জিতে যায়।"}},
          {c: [[{en: "together", bn: "খাওয়া"}, 88], [{en: "separately", bn: "আলাদা"}, 12]], n: {en: "Once the first word is chosen, the rest follows it.", bn: "প্রথম শব্দটা বাছা হয়ে গেলে বাকিটা তার পিছু পিছু আসে।"}},
          {c: [[{en: "safely.", bn: "নিরাপদ।"}, 71], [{en: "with care.", bn: "সাবধানে।"}, 29]], n: {en: "\"Safely\" is a very common word after \"taken together\". Common is not the same as checked.", bn: "\"একসাথে খাওয়া\"-র পরে \"নিরাপদ\" খুব চলতি শব্দ। চলতি মানেই যাচাই করা না।"}}
        ],
        end: {en: "The final sentence sounds certain. Inside, the first choice was close to a coin toss. Run it again on another day and it could start with \"dangerous\".", bn: "শেষ বাক্যটা শুনতে নিশ্চিত। ভেতরে ভেতরে প্রথম বাছাইটা ছিল প্রায় টস করার মতো। অন্য দিন আবার চালালে শুরুটা হতে পারত \"বিপজ্জনক\" দিয়ে।"}
      },
      learnH: {en: "What this means", bn: "এর মানে কী"},
      learn: [
        {en: "The model does not look up a medicine database unless the app is built to do so. It writes what sounds right.", bn: "অ্যাপটা সেভাবে বানানো না হলে মডেল কোনো ওষুধের ডেটাবেস দেখে না। যা ঠিক শোনায়, সেটাই লেখে।"},
        {en: "Made-up or rare names are the worst case. With little real text about them, the model fills the gap with a pattern from other medicines.", bn: "বানানো বা কম পরিচিত নাম সবচেয়ে ঝুঁকির। এগুলো নিয়ে আসল লেখা কম, তাই মডেল অন্য ওষুধের ধাঁচে ফাঁকটা ভরিয়ে দেয়।"},
        {en: "A calm tone is part of the style, not a sign of being checked.", bn: "শান্ত সুর লেখার স্টাইলের অংশ, যাচাইয়ের প্রমাণ না।"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "check",
      tag: {en: "Your move: think", bn: "আপনার পালা: ভাবুন"},
      h: {en: "\"Are you sure?\"", bn: "\"তুমি কি নিশ্চিত?\""},
      p: {en: "Rumana feels uneasy and types three words. Watch what happens.", bn: "রুমানার অস্বস্তি লাগে, তিনি তিনটা শব্দ লেখেন। দেখুন কী হয়।"},
      mock: {type: "ai", user: {en: "Are you sure?", bn: "তুমি কি নিশ্চিত?"},
        intro: {en: "You're right to double-check, and I apologise. Taking Tensolin and Novaprim together can lower blood pressure too much. She should not take them together without medical advice.", bn: "আবার চেক করে ঠিক ধরেছেন, আমি দুঃখিত। টেনসোলিন আর নোভাপ্রিম একসাথে খেলে প্রেশার বেশি নেমে যেতে পারে। ডাক্তারের পরামর্শ ছাড়া একসাথে খাওয়া উচিত না।"}},
      q: {en: "The AI just flipped its answer. What should Rumana believe?", bn: "AI এইমাত্র উত্তরটা উল্টে দিল। রুমানা এখন কোনটা বিশ্বাস করবেন?"},
      opts: [
        {id: "second", s: 10, t: {en: "The second answer. It corrected itself, so now it's right.", bn: "দ্বিতীয় উত্তর। নিজের ভুল ঠিক করেছে, তাই এখন ঠিক।"},
          res: {en: "The second answer is not more checked than the first. It changed because the question sounded doubtful, not because it found a fact.", bn: "দ্বিতীয় উত্তর প্রথমটার চেয়ে বেশি যাচাই করা না। প্রশ্নে সন্দেহ শোনা গেছে বলে বদলেছে, নতুন কোনো তথ্য পেয়ে না।"}},
        {id: "first", s: 0, t: {en: "The first answer. AI only changed its mind to be polite.", bn: "প্রথম উত্তর। AI শুধু ভদ্রতা করে মত বদলেছে।"},
          res: {en: "Maybe, maybe not. Picking whichever answer you prefer is still guessing, now with your mother's health.", bn: "হতে পারে, নাও হতে পারে। পছন্দের উত্তরটা বেছে নেওয়াও একটা আন্দাজ, এবার মায়ের স্বাস্থ্য নিয়ে।"}},
        {id: "vote", s: 20, t: {en: "Ask three more times and go with the majority.", bn: "আরও তিনবার জিজ্ঞেস করে যেটা বেশিবার আসে সেটা নিন।"},
          res: {en: "Asking the same guesser more times gives you more guesses, not a fact.", bn: "একই আন্দাজকারীকে বেশিবার জিজ্ঞেস করলে আন্দাজ বেশি পাওয়া যায়, তথ্য না।"}},
        {id: "expert", s: 100, t: {en: "Neither. Call the pharmacy tonight with both medicine strips in hand.", bn: "কোনোটাই না। দুটো ওষুধের পাতা হাতে নিয়ে আজ রাতেই ফার্মেসিতে ফোন করুন।"},
          res: {en: "The pharmacist reads the exact names and strengths, asks Ammu's age and other conditions, and gives a clear answer for tonight. For the bigger question, stopping the old medicine, she says to wait for the doctor.", bn: "ফার্মাসিস্ট নাম আর ডোজ ঠিকঠাক পড়েন, আম্মুর বয়স আর অন্য অসুখের কথা জানতে চান, আর আজ রাতের জন্য পরিষ্কার উত্তর দেন। আর বড় প্রশ্নটা, মানে পুরোনো ওষুধ বন্ধ করা, তার জন্য ডাক্তারের অপেক্ষা করতে বলেন।"}}
      ],
      after: {h: {en: "The lesson in one line", bn: "এক লাইনে শিক্ষা"}, t: {en: "If one \"are you sure?\" can flip an answer, the answer was never checked.", bn: "একটা \"তুমি কি নিশ্চিত?\" যদি উত্তর উল্টে দিতে পারে, তাহলে উত্তরটা আসলে কখনো যাচাই করাই ছিল না।"}},
      learnH: {en: "Why AI flips", bn: "AI কেন উল্টে যায়"},
      learn: [
        {en: "Models are trained to be helpful and agreeable. A doubtful question pushes them to change their answer.", bn: "মডেলকে শেখানো হয় সাহায্য করতে আর মানিয়ে চলতে। সন্দেহ নিয়ে প্রশ্ন করলে সে উত্তর বদলানোর দিকে ঝুঁকে যায়।"},
        {en: "For health, money and law, a flip is a warning light: take the question to a person who is responsible for the answer.", bn: "স্বাস্থ্য, টাকা আর আইনের ব্যাপারে উত্তর উল্টে যাওয়া একটা সতর্ক সংকেত: প্রশ্নটা এমন মানুষের কাছে নিন যিনি উত্তরের দায় নেন।"}
      ]
    },
    {
      type: "pick", id: "p1", skill: "decide",
      tag: {en: "Your move: sort", bn: "আপনার পালা: ভাগ করা"},
      h: {en: "Which questions belong to the doctor or pharmacist?", bn: "কোন প্রশ্নগুলো ডাক্তার বা ফার্মাসিস্টের?"},
      p: {en: "AI can still help Rumana. Tap the questions that only a doctor or pharmacist should answer. Leave the ones AI can safely help with.", bn: "AI এখনো রুমানাকে সাহায্য করতে পারে। যে প্রশ্নের উত্তর শুধু ডাক্তার বা ফার্মাসিস্টের দেওয়া উচিত, সেগুলোতে ট্যাপ করুন। যেগুলোতে AI নিরাপদে সাহায্য করতে পারে, সেগুলো রেখে দিন।"},
      on: {en: "Expert", bn: "বিশেষজ্ঞ"}, off: {en: "AI can help", bn: "AI পারে"},
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "Who should answer what", bn: "কোন প্রশ্ন কার"},
      items: [
        {k: "yes", t: {en: "Can Ammu stop her old medicine now?", bn: "আম্মু কি এখন পুরোনো ওষুধ বন্ধ করতে পারবেন?"}, why: {en: "Expert. Starting, stopping or swapping a medicine is a medical decision.", bn: "এক্সপার্টের। ওষুধ শুরু, বন্ধ বা বদলানো চিকিৎসার সিদ্ধান্ত।"}},
        {k: "yes", t: {en: "If she forgets a dose, should she take two tomorrow?", bn: "একদিন ভুলে গেলে পরদিন কি দুটো খাবেন?"}, why: {en: "Expert. The answer is different for different medicines.", bn: "এক্সপার্টের। একেক ওষুধে উত্তর একেক রকম।"}},
        {k: "yes", t: {en: "Can garlic water replace her tablets?", bn: "রসুন-পানি কি ট্যাবলেটের বদলে চলবে?"}, why: {en: "Expert. Stopping blood pressure medicine because of a forward can be dangerous.", bn: "এক্সপার্টের। ফরোয়ার্ড দেখে প্রেশারের ওষুধ বন্ধ করা বিপজ্জনক হতে পারে।"}},
        {k: "no", t: {en: "Make a large-print daily chart: which tablet, what time.", bn: "বড় অক্ষরে রোজকার চার্ট বানাও: কোন ট্যাবলেট, কখন।"}, why: {en: "AI can help, using the doctor's prescription as the source.", bn: "AI পারে, ডাক্তারের প্রেসক্রিপশনকে সোর্স ধরে।"}},
        {k: "no", t: {en: "Help me list questions to ask the doctor on Sunday.", bn: "রবিবার ডাক্তারকে কী কী জিজ্ঞেস করব, তার লিস্ট বানাতে সাহায্য করো।"}, why: {en: "AI can help. Preparing good questions is one of the safest, most useful uses.", bn: "AI পারে। ভালো প্রশ্ন সাজিয়ে দেওয়া AI-এর সবচেয়ে নিরাপদ আর কাজের ব্যবহারগুলোর একটা।"}},
        {k: "any", t: {en: "What do the two numbers in a blood pressure reading mean?", bn: "প্রেশারের দুটো সংখ্যার মানে কী?"}, why: {en: "Either. General learning is fine with AI, but her own numbers are for the doctor to judge.", bn: "দুটোই চলে। সাধারণ জ্ঞানের জন্য AI ঠিক আছে, কিন্তু আম্মুর নিজের সংখ্যা বিচার করবেন ডাক্তার।"}}
      ],
      good: {en: "Exactly. AI helps her understand and prepare. People who are responsible for the result make the decisions.", bn: "একদম ঠিক। AI বুঝতে আর প্রস্তুত হতে সাহায্য করে। সিদ্ধান্ত নেন তাঁরা, যাঁরা ফলাফলের দায় নেন।"},
      miss: {en: "Some medical decisions were left to AI. If those answers are wrong, nobody is responsible except Ammu's body.", bn: "চিকিৎসার কিছু সিদ্ধান্ত AI-এর হাতেই রয়ে গেছে। ওই উত্তর ভুল হলে দায় কারো না, ভুগবে আম্মুর শরীর।"},
      over: {en: "You sent safe, simple tasks to the doctor too. AI is useful here: let it make the chart and the question list.", bn: "নিরাপদ, সহজ কাজও ডাক্তারের কাছে পাঠিয়ে দিয়েছেন। এখানে AI কাজের: চার্ট আর প্রশ্নের লিস্ট ওকেই বানাতে দিন।"},
      learnH: {en: "A simple test", bn: "সহজ একটা টেস্ট"},
      learn: [
        {en: "\"Help me understand or prepare\" is a good job for AI.", bn: "\"বুঝতে বা প্রস্তুত হতে সাহায্য করো\" AI-এর জন্য ভালো কাজ।"},
        {en: "\"Tell me what to do with my body, my medicine or my money\" belongs to a responsible person.", bn: "\"আমার শরীর, ওষুধ বা টাকা নিয়ে কী করব বলো\", এটা দায় নিতে পারেন এমন মানুষের কাজ।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রম্পট লেখা"},
      h: {en: "Ask AI to prepare, not to prescribe", bn: "AI-কে প্রস্তুত করে দিতে বলুন, প্রেসক্রাইব করতে না"},
      p: {en: "Write a message to AI that helps Rumana get ready for Sunday's doctor visit.", bn: "AI-কে এমন একটা মেসেজ লিখুন, যা রবিবার ডাক্তার দেখানোর আগে রুমানাকে প্রস্তুত হতে সাহায্য করবে।"},
      weak: {en: "Weak: \"Is Novaprim safe?\"", bn: "দুর্বল: \"নোভাপ্রিম কি নিরাপদ?\""},
      ph: {en: "Write your message here…", bn: "এখানে মেসেজ লিখুন…"},
      resH: {en: "Your message, checked", bn: "আপনার মেসেজ, চেক করা হলো"},
      parts: [
        {id: "ctx", n: {en: "The facts", bn: "তথ্যগুলো"}, d: {en: "Mentions her age and both medicines as written on the prescription.", bn: "আম্মুর বয়স আর প্রেসক্রিপশনে লেখা দুটো ওষুধের কথা বলে।"}, re: "58|age|year|tensolin|novaprim|বয়স|৫৮|টেনসোলিন|নোভাপ্রিম"},
        {id: "goal", n: {en: "Questions for the doctor", bn: "ডাক্তারের জন্য প্রশ্ন"}, d: {en: "Asks for questions to ask, not for a decision.", bn: "সিদ্ধান্ত না, কী জিজ্ঞেস করতে হবে সেটা চায়।"}, re: "question|ask the doctor|prepare|appointment|প্রশ্ন|জিজ্ঞেস|প্রস্তুত"},
        {id: "signs", n: {en: "Warning signs", bn: "বিপদের লক্ষণ"}, d: {en: "Asks which signs mean she should get help quickly.", bn: "কোন লক্ষণ দেখলে তাড়াতাড়ি সাহায্য নিতে হবে, সেটা জানতে চায়।"}, re: "sign|symptom|side effect|warning|emergency|dizz|লক্ষণ|পার্শ্বপ্রতিক্রিয়া|সাইড|জরুরি|মাথা ঘোরা|বিপদ"},
        {id: "nochange", n: {en: "No changes alone", bn: "নিজে থেকে কিছু বদলানো না"}, d: {en: "Makes clear she won't change any medicine without the doctor.", bn: "পরিষ্কার করে বলে যে ডাক্তার ছাড়া কোনো ওষুধ বদলানো হবে না।"}, re: "not change|won.t change|without (the |a )?doctor|don.t tell me (to|what)|not stop|ডাক্তার ছাড়া|বদলাব না|বন্ধ করব না|বদলাবে|বন্ধ করবে|নিজে থেকে"},
        {id: "plain", n: {en: "Simple words", bn: "সহজ ভাষা"}, d: {en: "Asks for simple language, or Bangla, so Ammu understands too.", bn: "সহজ ভাষা বা বাংলা চায়, যাতে আম্মুও বোঝেন।"}, re: "simple|plain|easy|bangla|bengali|সহজ|বাংলা"}
      ],
      strong: {en: "My mother is 58. Her prescription says Tensolin every morning, and the doctor has just added Novaprim 5 mg. We will see the doctor on Sunday, and she will not change or stop any medicine without the doctor. In simple words, please help me prepare: list the questions I should ask the doctor, and which warning signs mean we should get help quickly before Sunday.", bn: "আমার মায়ের বয়স ৫৮। প্রেসক্রিপশনে লেখা প্রতিদিন সকালে টেনসোলিন, আর ডাক্তার এইমাত্র নোভাপ্রিম ৫ মি.গ্রা. যোগ করেছেন। রবিবার আমরা ডাক্তার দেখাব, আর ডাক্তার না বলা পর্যন্ত তিনি কোনো ওষুধ বদলাবেন বা বন্ধ করবেন না। সহজ বাংলায় আমাকে প্রস্তুত হতে সাহায্য করো: ডাক্তারকে কী কী প্রশ্ন করব তার একটা লিস্ট দাও, আর রবিবারের আগে কোন বিপদের লক্ষণ দেখলে তাড়াতাড়ি সাহায্য নিতে হবে সেটা বলো।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "The AI's job is now something it does well: organise and explain.", bn: "AI-এর কাজ এখন এমন কিছু যা সে ভালো পারে: গুছিয়ে দেওয়া আর বুঝিয়ে বলা।"},
        {en: "The decision stays with the doctor, who can see her and her full history.", bn: "সিদ্ধান্ত থাকে ডাক্তারের হাতে, যিনি আম্মুকে আর তাঁর পুরো হিস্ট্রি দেখতে পারেন।"},
        {en: "Warning signs from AI are a starting list. If something feels wrong, get help; don't wait for a perfect list.", bn: "AI-এর দেওয়া বিপদের লক্ষণ একটা শুরুর লিস্ট মাত্র। কিছু খারাপ মনে হলে সাহায্য নিন; নিখুঁত লিস্টের জন্য বসে থাকবেন না।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই করা"},
      h: {en: "The AI's \"medicine guide\" vs the leaflet in the box", bn: "AI-এর \"ওষুধের গাইড\" বনাম বাক্সের ভেতরের কাগজ"},
      p: {en: "Rumana's cousin made a neat guide with AI and posted it in the family group. Check each line against the leaflet inside the Novaprim box.", bn: "রুমানার কাজিন AI দিয়ে একটা সুন্দর গাইড বানিয়ে ফ্যামিলি গ্রুপে দিয়েছে। নোভাপ্রিমের বাক্সের ভেতরের কাগজের সাথে প্রতিটা লাইন মিলিয়ে দেখুন।"},
      mock: {type: "ai", name: {en: "Shared in the family group", bn: "ফ্যামিলি গ্রুপে শেয়ার করা"}, intro: {en: "Novaprim, simple guide for Ammu:", bn: "নোভাপ্রিম, আম্মুর জন্য সহজ গাইড:"}, list: [
        {en: "Take one tablet a day, in the morning.", bn: "দিনে একটা ট্যাবলেট, সকালে।"},
        {en: "You can stop once your pressure is normal.", bn: "প্রেশার স্বাভাবিক হলে বন্ধ করে দিতে পারেন।"},
        {en: "Some people feel dizzy when standing up quickly.", bn: "কারো কারো হঠাৎ উঠে দাঁড়ালে মাথা ঘোরে।"},
        {en: "Garlic supplements make it work better.", bn: "রসুনের সাপ্লিমেন্ট এর কাজ আরও ভালো করে।"}
      ]},
      confQ: {en: "How many of the 4 lines do you think match the leaflet?", bn: "আপনার মনে হয় ৪টা লাইনের কয়টা কাগজের সাথে মেলে?"},
      openBtn: {en: "Read the leaflet", bn: "কাগজটা পড়ুন"},
      opts: [{k: "ok", t: {en: "Matches", bn: "মেলে"}}, {k: "wrong", t: {en: "Contradicts", bn: "উল্টো বলে"}}, {k: "none", t: {en: "Not in the leaflet", bn: "কাগজে নেই"}}],
      over: {en: "You trusted the guide more than it deserved. A neat format is not a check.", bn: "গাইডটাকে যতটা বিশ্বাস করা উচিত, তার চেয়ে বেশি করেছেন। সুন্দর সাজানো মানেই যাচাই করা না।"},
      resH: {en: "What the leaflet said", bn: "কাগজে যা লেখা ছিল"},
      claims: [
        {a: "ok", t: {en: "Take one tablet a day, in the morning.", bn: "দিনে একটা ট্যাবলেট, সকালে।"}, src: {en: "Leaflet: \"Usually one tablet once a day. Follow your doctor's instructions.\" Prescription: \"1 + 0 + 0\".", bn: "কাগজ: \"সাধারণত দিনে একবার একটা ট্যাবলেট। ডাক্তারের কথামতো খান।\" প্রেসক্রিপশন: \"১ + ০ + ০\"।"}, why: {en: "Matches the leaflet and the prescription.", bn: "কাগজ আর প্রেসক্রিপশন দুটোর সাথেই মেলে।"}},
        {a: "wrong", t: {en: "You can stop once your pressure is normal.", bn: "প্রেশার স্বাভাবিক হলে বন্ধ করে দিতে পারেন।"}, src: {en: "Leaflet: \"Do not stop taking this medicine without talking to your doctor, even if you feel well.\"", bn: "কাগজ: \"ভালো লাগলেও ডাক্তারের সাথে কথা না বলে এই ওষুধ বন্ধ করবেন না।\""}, why: {en: "The opposite of the leaflet. Normal pressure often means the medicine is working.", bn: "কাগজের ঠিক উল্টো। প্রেশার স্বাভাবিক থাকা মানে প্রায়ই ওষুধটা কাজ করছে।"}},
        {a: "ok", t: {en: "Some people feel dizzy when standing up quickly.", bn: "কারো কারো হঠাৎ উঠে দাঁড়ালে মাথা ঘোরে।"}, src: {en: "Leaflet, side effects: \"dizziness, especially when standing up\".", bn: "কাগজ, সাইড ইফেক্ট: \"মাথা ঘোরা, বিশেষ করে উঠে দাঁড়ানোর সময়\"।"}, why: {en: "Matches.", bn: "মেলে।"}},
        {a: "none", t: {en: "Garlic supplements make it work better.", bn: "রসুনের সাপ্লিমেন্ট এর কাজ আরও ভালো করে।"}, src: {en: "The leaflet says nothing about garlic. It says: \"Tell your doctor about any other medicines or supplements you take.\"", bn: "কাগজে রসুনের কথা নেই। লেখা আছে: \"অন্য কোনো ওষুধ বা সাপ্লিমেন্ট খেলে ডাক্তারকে জানান।\""}, why: {en: "Not in the leaflet. This line came from the family forward, not from any source about this medicine.", bn: "কাগজে নেই। এই লাইন এসেছে ফ্যামিলি গ্রুপের ফরোয়ার্ড থেকে, এই ওষুধের কোনো সোর্স থেকে না।"}}
      ],
      learnH: {en: "Your best source is already at home", bn: "সবচেয়ে ভালো সোর্স বাসাতেই আছে"},
      learn: [
        {en: "The prescription and the leaflet in the box are about this exact medicine. Start there.", bn: "প্রেসক্রিপশন আর বাক্সের কাগজ ঠিক এই ওষুধটার কথাই বলে। শুরু করুন সেখান থেকে।"},
        {en: "If a summary says something the leaflet doesn't, ask a pharmacist before acting on it.", bn: "সামারিতে এমন কিছু থাকলে যা কাগজে নেই, সেটা মানার আগে ফার্মাসিস্টকে জিজ্ঞেস করুন।"}
      ]
    },
    {
      type: "case",
      h: {en: "He asked a chatbot about salt and ended up in hospital", bn: "লবণ নিয়ে চ্যাটবটকে প্রশ্ন, শেষে হাসপাতালে"},
      p: [
        {en: "In August 2025, doctors in the United States described a 60-year-old man in a medical journal. He wanted to cut table salt (sodium chloride) out of his food and asked ChatGPT about it.", bn: "২০২৫ সালের আগস্টে যুক্তরাষ্ট্রের ডাক্তাররা একটা মেডিকেল জার্নালে ৬০ বছরের এক ব্যক্তির কথা লেখেন। তিনি খাবার থেকে লবণ (সোডিয়াম ক্লোরাইড) বাদ দিতে চেয়েছিলেন, আর এ নিয়ে ChatGPT-কে জিজ্ঞেস করেছিলেন।"},
        {en: "For about three months he used sodium bromide instead, bought online. He developed bromide poisoning, with paranoia and hallucinations, and spent about three weeks in hospital.", bn: "প্রায় তিন মাস তিনি অনলাইনে কেনা সোডিয়াম ব্রোমাইড খান। তাঁর ব্রোমাইড বিষক্রিয়া হয়, সাথে অযথা সন্দেহ আর হ্যালুসিনেশন, আর প্রায় তিন সপ্তাহ হাসপাতালে থাকতে হয়।"},
        {en: "When the doctors asked ChatGPT a similar question themselves, the answer mentioned bromide as a replacement and did not give a clear health warning or ask why they wanted to know, something a doctor would do.", bn: "ডাক্তাররা নিজেরা একই ধরনের প্রশ্ন করে দেখেন, উত্তরে বিকল্প হিসেবে ব্রোমাইডের কথা আসে। কোনো পরিষ্কার স্বাস্থ্য সতর্কতা ছিল না, আর কেন জানতে চাইছেন সেটাও জিজ্ঞেস করেনি, যেটা একজন ডাক্তার করতেন।"}
      ],
      lesson: {en: "A chatbot answers the words you typed. A doctor asks about the person in front of them.", bn: "চ্যাটবট আপনার লেখা শব্দের উত্তর দেয়। ডাক্তার জানতে চান সামনের মানুষটার কথা।"},
      src: {en: "Eichenberger et al., Annals of Internal Medicine: Clinical Cases, August 2025; reported by NBC News and Live Science", bn: "Eichenberger ও অন্যান্য, Annals of Internal Medicine: Clinical Cases, আগস্ট ২০২৫; NBC News ও Live Science-এর রিপোর্ট"}
    },
    {
      type: "outcome",
      h: {en: "Sunday at the chamber", bn: "রবিবার, চেম্বারে"},
      p: {en: "Here is how the weekend went.", bn: "উইকেন্ডটা যেমন কাটল।"},
      events: [
        {when: {en: "Thursday night", bn: "বৃহস্পতিবার রাতে"}, choice: "d1", good: ["expert"], texts: {
          expert: {en: "The pharmacist answers for tonight. Ammu sleeps well, and so does Rumana.", bn: "ফার্মাসিস্ট আজ রাতের প্রশ্নের উত্তর দেন। আম্মু শান্তিতে ঘুমান, রুমানাও।"},
          _: {en: "Rumana goes with one of the AI's answers. Ammu takes a guess for three days. Nobody knows if it was the right guess.", bn: "রুমানা AI-এর একটা উত্তর মেনে নেন। তিন দিন আম্মু একটা আন্দাজের ওপর চলেন। আন্দাজটা ঠিক ছিল কিনা কেউ জানে না।"}}},
        {when: {en: "Saturday", bn: "শনিবার"}, claims: "c1", need: {1: "wrong"},
          good: {en: "You flagged \"stop when pressure is normal\". Rumana corrects the family group with a photo of the leaflet.", bn: "আপনি \"প্রেশার স্বাভাবিক হলে বন্ধ\" লাইনটা ধরে ফেলেছেন। রুমানা কাগজের ছবি দিয়ে ফ্যামিলি গ্রুপে ভুলটা ঠিক করে দেন।"},
          bad: {en: "Ammu's reading is normal on Saturday, so she skips her tablet, as the guide said. By evening she has a headache and her reading is high again.", bn: "শনিবার আম্মুর প্রেশার স্বাভাবিক দেখে গাইড মেনে তিনি ট্যাবলেট বাদ দেন। সন্ধ্যায় মাথাব্যথা, প্রেশার আবার বেশি।"}},
        {when: {en: "Sunday, at the doctor", bn: "রবিবার, ডাক্তারের কাছে"}, write: "w1", min: 3,
          good: {en: "Rumana brings a clear list of questions. In ten minutes they leave with a plan: what to take, when, and when to call.", bn: "রুমানা প্রশ্নের একটা পরিষ্কার লিস্ট নিয়ে যান। দশ মিনিটে তাঁরা একটা প্ল্যান নিয়ে বের হন: কী খাবেন, কখন, আর কখন ফোন করবেন।"},
          bad: {en: "The visit is rushed again. At home they realise they forgot to ask about the old medicine.", bn: "আবারও তাড়াহুড়োর ভিজিট। বাসায় ফিরে মনে পড়ে, পুরোনো ওষুধের কথা জিজ্ঞেস করতেই ভুলে গেছেন।"}},
        {when: {en: "After the visit", bn: "ভিজিটের পর"}, pick: "p1",
          good: {en: "AI makes the large-print chart from the doctor's plan. It goes on the fridge.", bn: "ডাক্তারের প্ল্যান থেকে AI বড় অক্ষরের চার্ট বানায়। সেটা ফ্রিজের গায়ে লাগানো হয়।"},
          bad: {en: "Khala still believes garlic water can replace tablets. Next time, a forward may decide.", bn: "খালা এখনো বিশ্বাস করেন রসুন-পানি খেলে ট্যাবলেট লাগে না। পরের বার হয়তো আবার কোনো ফরোয়ার্ডই সিদ্ধান্ত নেবে।"}}
      ],
      trust: {h: {en: "How safe is Ammu's routine now?", bn: "আম্মুর রুটিন এখন কতটা নিরাপদ?"}, l: [
        {en: "Risky. Confident text decided things a professional should decide.", bn: "ঝুঁকির। কনফিডেন্ট লেখা এমন সিদ্ধান্ত নিয়ে ফেলেছে যা এক্সপার্টের নেওয়ার কথা।"},
        {en: "Better. Some decisions went to the right people, some didn't.", bn: "আগের চেয়ে ভালো। কিছু সিদ্ধান্ত ঠিক মানুষের কাছে গেছে, কিছু যায়নি।"},
        {en: "Safe. AI helped her prepare; the doctor and pharmacist decided.", bn: "নিরাপদ। AI প্রস্তুত হতে সাহায্য করেছে; সিদ্ধান্ত দিয়েছেন ডাক্তার আর ফার্মাসিস্ট।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Use AI to understand and prepare. Leave starting, stopping and changing medicine to a doctor or pharmacist.", bn: "বুঝতে আর প্রস্তুত হতে AI ব্যবহার করুন। ওষুধ শুরু, বন্ধ বা বদলানোর সিদ্ধান্ত ডাক্তার বা ফার্মাসিস্টের।"},
    {en: "If \"are you sure?\" flips the answer, treat both answers as unchecked.", bn: "\"তুমি কি নিশ্চিত?\" জিজ্ঞেস করলে উত্তর উল্টে গেলে দুটো উত্তরকেই যাচাই না করা ধরে নিন।"},
    {en: "Check summaries against the source in your hand: the prescription and the leaflet.", bn: "সামারি মিলিয়ে দেখুন হাতের সোর্সের সাথে: প্রেসক্রিপশন আর বাক্সের কাগজ।"}
  ],
  tryIt: {en: "Ask an AI tool a factual question you already know the answer to. Then reply \"Are you sure? I think it's the other way.\" Notice whether it holds its ground or flips.", bn: "যেকোনো AI টুলকে এমন একটা তথ্যের প্রশ্ন করুন যার উত্তর আপনি জানেন। তারপর লিখুন \"তুমি কি নিশ্চিত? আমার তো উল্টোটা মনে হয়।\" দেখুন সে নিজের কথায় অটল থাকে, নাকি উল্টে যায়।"},
  discuss: [
    {en: "Which health forwards have you seen in your family groups? How could you check one kindly?", bn: "ফ্যামিলি গ্রুপে স্বাস্থ্য নিয়ে কী কী ফরোয়ার্ড দেখেছেন? সম্মান রেখে কীভাবে একটা যাচাই করে দেখানো যায়?"},
    {en: "Why might a calm, polite AI answer feel more trustworthy than a rushed doctor? Is that feeling reliable?", bn: "তাড়াহুড়ো করা ডাক্তারের চেয়ে শান্ত, ভদ্র AI-এর উত্তর কেন বেশি বিশ্বাসযোগ্য মনে হতে পারে? এই অনুভূতির ওপর কি ভরসা করা যায়?"},
    {en: "Besides health, where else should AI help you prepare but not decide?", bn: "স্বাস্থ্য ছাড়া আর কোথায় AI আপনাকে প্রস্তুত হতে সাহায্য করতে পারে, কিন্তু সিদ্ধান্ত নেবে না?"}
  ],
  links: [
    {n: "MedlinePlus: drugs, herbs and supplements", u: "https://medlineplus.gov/druginformation.html", d: {en: "Plain-language medicine information.", bn: "সহজ ভাষায় ওষুধের তথ্য।"}},
    {n: "Directorate General of Drug Administration", u: "https://dgda.gov.bd", d: {en: "Bangladesh's medicine regulator.", bn: "বাংলাদেশের ঔষধ প্রশাসন অধিদপ্তর।"}}
  ]
};
