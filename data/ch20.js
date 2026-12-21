/* Chapter 20: Your AI rulebook.
   Capstone: one ordinary day that tests all four skills with no hints, then the reader picks their own rules.
   All people, apps and reports are made up. Bangladesh's national emergency number 999 is real. */
TBYT.chapters[20] = {
  title: {en: "Your AI rulebook", bn: "আপনার AI নিয়মের খাতা"},
  mins: 12,
  screens: [
    {
      type: "scene",
      tag: {en: "Final challenge", bn: "শেষ চ্যালেঞ্জ"},
      h: {en: "One ordinary Wednesday", bn: "একটা সাধারণ বুধবার"},
      p: [
        {en: "This time the story is about you. One normal day, four moments with AI. Each one tests a different skill, and there are no hints.", bn: "এবার গল্পটা আপনার। একটা সাধারণ দিন, যেখানে চারবার AI-এর কাছে যেতে হয়। প্রতিবার আলাদা একটা দক্ষতার পরীক্ষা, আর এবার কোনো ইঙ্গিত নেই।"},
        {en: "At the end, you will choose the rules you want to keep.", bn: "শেষে আপনি ঠিক করবেন কোন নিয়মগুলো নিজের জন্য রাখবেন।"}
      ],
      note: {en: "All people, apps and reports in this chapter are made up.", bn: "এই অধ্যায়ের সব মানুষ, অ্যাপ আর রিপোর্ট কাল্পনিক।"}
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Before you start", bn: "শুরুর আগে"},
      h: {en: "Four questions for every AI moment", bn: "AI ব্যবহারের প্রতিবার চারটা প্রশ্ন"},
      p: {en: "Everything in this course comes down to four questions. Keep them in mind today.", bn: "এই কোর্সের সবকিছু শেষে এই চারটা প্রশ্নে এসে দাঁড়ায়। আজ এগুলো মাথায় রাখুন।"},
      w: {
        nodes: [
          {t: {en: "Protect: what am I giving it?", bn: "সুরক্ষা: আমি একে কী দিচ্ছি?"}, d: {en: "Data, money, access, other people's information.", bn: "তথ্য, টাকা, অনুমতি, অন্যদের তথ্য।"}, k: "warn"},
          {t: {en: "Ask: did I say what I really need?", bn: "প্রশ্ন: আসলে কী দরকার, তা কি বলেছি?"}, d: {en: "Who it's for, the goal, the format, what to avoid.", bn: "কার জন্য, লক্ষ্য, ফরম্যাট, কী এড়াতে হবে।"}},
          {t: {en: "Check: how do I know it's true?", bn: "যাচাই: কীভাবে জানব এটা সত্যি?"}, d: {en: "Source, date, a test I can run, the original document.", bn: "সোর্স, তারিখ, নিজে চালিয়ে দেখা যায় এমন টেস্ট, মূল ডকুমেন্ট।"}},
          {t: {en: "Decide: who is responsible?", bn: "সিদ্ধান্ত: দায়িত্ব কার?"}, d: {en: "If it goes wrong, who pays? That person, or an expert, decides.", bn: "ভুল হলে দাম দেবে কে? সেই মানুষ, বা একজন এক্সপার্ট, সিদ্ধান্ত নেবেন।"}, k: "good"}
        ],
        base: {en: "AI is a powerful helper. You stay the one who thinks, checks and decides.", bn: "AI খুব কাজের সহকারী। কিন্তু ভাবা, যাচাই করা আর সিদ্ধান্ত নেওয়ার মানুষটা আপনিই।"}
      }
    },
    {
      type: "pick", id: "p1", skill: "protect",
      tag: {en: "8:10 am · Protect", bn: "সকাল ৮:১০ · সুরক্ষা"},
      h: {en: "A new AI photo app", bn: "একটা নতুন AI ছবির অ্যাপ"},
      p: {en: "Everyone is posting cartoon portraits from a new AI app. You install it to make one selfie. It asks for six permissions. Tap the ones you should refuse.", bn: "সবাই একটা নতুন AI অ্যাপ দিয়ে কার্টুন ছবি বানিয়ে পোস্ট করছে। একটা সেলফির জন্য আপনিও অ্যাপটা ইনস্টল করলেন। এটা ছয়টা পারমিশন চাইছে। যেগুলো দেওয়া উচিত না, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Refuse", bn: "দেব না"}, off: {en: "Allow", bn: "দেব"},
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "What to allow", bn: "কোন পারমিশন দেবেন"},
      items: [
        {k: "no", t: {en: "Camera, only while using the app", bn: "ক্যামেরা, শুধু অ্যাপ ব্যবহারের সময়"}, why: {en: "Allow. It needs this to take the selfie.", bn: "দিন। সেলফি তুলতে এটা লাগে।"}},
        {k: "yes", t: {en: "All photos and videos on your phone", bn: "ফোনের সব ছবি আর ভিডিও"}, why: {en: "Refuse. Choose \"selected photos only\" and pick the one selfie.", bn: "দেবেন না। \"শুধু বাছাই করা ছবি\" অপশন নিয়ে একটা সেলফিই দিন।"}},
        {k: "yes", t: {en: "Your contacts", bn: "আপনার কন্টাক্ট"}, why: {en: "Refuse. A cartoon filter has no reason to know who your friends are.", bn: "দেবেন না। কার্টুন ফিল্টারের আপনার বন্ধুদের নম্বর জানার কোনো দরকার নেই।"}},
        {k: "yes", t: {en: "Microphone, always", bn: "মাইক্রোফোন, সবসময়ের জন্য"}, why: {en: "Refuse. A photo app doesn't need to listen.", bn: "দেবেন না। ছবির অ্যাপের কিছু শোনার দরকার নেই।"}},
        {k: "yes", t: {en: "Precise location", bn: "আপনার সঠিক লোকেশন"}, why: {en: "Refuse. Not needed for a portrait.", bn: "দেবেন না। ছবি বানাতে লোকেশন লাগে না।"}},
        {k: "any", t: {en: "Notifications", bn: "নোটিফিকেশন"}, why: {en: "Either. Harmless, but you may not want the ads.", bn: "দুটোই চলে। ক্ষতিকর না, তবে বিজ্ঞাপন হয়তো চাইবেন না।"}}
      ],
      good: {en: "Exactly. Give an app what the job needs, nothing more.", bn: "একদম ঠিক। কাজটার জন্য যা লাগে, শুধু সেটুকুই দিন।"},
      miss: {en: "Some permissions give the app far more than a selfie: your whole gallery, your friends, your voice or your location.", bn: "কিছু পারমিশন একটা সেলফির চেয়ে অনেক বেশি দিয়ে দেয়: পুরো গ্যালারি, বন্ধুদের তথ্য, আপনার কণ্ঠ বা লোকেশন।"},
      over: {en: "Without the camera, the app can't do the one thing you wanted.", bn: "ক্যামেরা ছাড়া অ্যাপটা আপনার চাওয়া কাজটাই করতে পারবে না।"},
      learnH: {en: "Your face is data too", bn: "আপনার মুখও তথ্য"},
      learn: [
        {en: "Before uploading faces, read what the app may do with them. Some keep photos to train their models.", bn: "মুখের ছবি দেওয়ার আগে দেখুন অ্যাপটা সেগুলো দিয়ে কী করতে পারে। কিছু অ্যাপ মডেল ট্রেনিংয়ের জন্য ছবি রেখে দেয়।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "12:30 pm · Check", bn: "দুপুর ১২:৩০ · যাচাই"},
      h: {en: "The boss needs a summary by 2", bn: "বসের ২টার মধ্যে সামারি লাগবে"},
      p: {en: "Your manager forwards a 30-page market report on phone accessories in Bangladesh. You ask AI for 4 key points. Your manager will quote them in a meeting.", bn: "আপনার ম্যানেজার বাংলাদেশের ফোন অ্যাক্সেসরিজের বাজার নিয়ে ৩০ পৃষ্ঠার একটা রিপোর্ট পাঠালেন। আপনি AI-এর কাছে ৪টা মূল পয়েন্ট চাইলেন। ম্যানেজার মিটিংয়ে এগুলোই বলবেন।"},
      task: {en: "Open the report for each point. Correct, wrong, or not in the report?", bn: "প্রতিটা পয়েন্টের জন্য রিপোর্ট খুলুন। ঠিক, ভুল, নাকি রিপোর্টে নেই?"},
      openBtn: {en: "Open the report", bn: "রিপোর্ট খুলুন"},
      opts: [{k: "ok", t: {en: "Correct", bn: "ঠিক"}}, {k: "wrong", t: {en: "Wrong", bn: "ভুল"}}, {k: "none", t: {en: "Not in the report", bn: "রিপোর্টে নেই"}}],
      over: {en: "You trusted the summary more than it deserved, and your manager was about to say it out loud.", bn: "সামারিটাকে যতটা ভরসা করা উচিত, তার চেয়ে বেশি করেছেন। আর আপনার ম্যানেজার সেটাই মিটিংয়ে বলতে যাচ্ছিলেন।"},
      under: {en: "You doubted more than needed. Half of it was right, and now you know which half.", bn: "দরকারের চেয়ে বেশি সন্দেহ করেছেন। অর্ধেকটা ঠিক ছিল, আর এখন জানেন কোন অর্ধেক।"},
      resH: {en: "What the report says", bn: "রিপোর্টে যা আছে"},
      claims: [
        {a: "wrong", t: {en: "\"The market grew 21% last year.\"", bn: "\"গত বছর বাজার ২১% বেড়েছে।\""}, src: {en: "Page 4: \"The market grew 12% last year.\"", bn: "পৃষ্ঠা ৪: \"গত বছর বাজার ১২% বেড়েছে।\""}, why: {en: "Wrong. Two digits swapped, and the number sounds just as believable.", bn: "ভুল। দুটো অঙ্ক জায়গা বদল করেছে, আর সংখ্যাটা শুনতে একই রকম বিশ্বাসযোগ্য।"}},
        {a: "ok", t: {en: "\"The top three brands hold about 60% of sales.\"", bn: "\"শীর্ষ তিনটা ব্র্যান্ডের হাতে বিক্রির প্রায় ৬০%।\""}, src: {en: "Page 9: \"The three largest brands account for 59% of sales.\"", bn: "পৃষ্ঠা ৯: \"সবচেয়ে বড় তিনটা ব্র্যান্ডের বিক্রি মোট বিক্রির ৫৯%।\""}, why: {en: "Correct, a fair rounding.", bn: "ঠিক, যুক্তিসংগতভাবে রাউন্ড করা।"}},
        {a: "none", t: {en: "\"Rural demand will double by 2028.\"", bn: "\"২০২৮ সালের মধ্যে গ্রামের চাহিদা দ্বিগুণ হবে।\""}, src: {en: "The report has no forecast for rural demand. Page 17 only says rural sales are \"growing\".", bn: "রিপোর্টে গ্রামের চাহিদার কোনো পূর্বাভাস নেই। পৃষ্ঠা ১৭-এ শুধু বলা আছে গ্রামে বিক্রি \"বাড়ছে\"।"}, why: {en: "Not in the report. The AI turned \"growing\" into a confident prediction.", bn: "রিপোর্টে নেই। AI \"বাড়ছে\" কথাটাকে একটা নিশ্চিত ভবিষ্যদ্বাণী বানিয়ে ফেলেছে।"}},
        {a: "ok", t: {en: "\"The report recommends starting in Chattogram.\"", bn: "\"রিপোর্টে চট্টগ্রাম থেকে শুরুর পরামর্শ আছে।\""}, src: {en: "Page 28: \"We recommend Chattogram as the first market.\"", bn: "পৃষ্ঠা ২৮: \"প্রথম বাজার হিসেবে আমরা চট্টগ্রামের পরামর্শ দিই।\""}, why: {en: "Correct.", bn: "ঠিক।"}}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "3:45 pm · Ask", bn: "বিকেল ৩:৪৫ · প্রশ্ন"},
      h: {en: "Five minutes for the new interns", bn: "নতুন ইন্টার্নদের জন্য পাঁচ মিনিট"},
      p: {en: "Tomorrow you give a 5-minute talk to new interns: \"Using AI safely at work\". You have a few notes. Write a request that gets you real help.", bn: "কাল নতুন ইন্টার্নদের সামনে আপনাকে ৫ মিনিট কথা বলতে হবে: \"অফিসে নিরাপদে AI ব্যবহার\"। আপনার কিছু নোট আছে। এমন প্রম্পট লিখুন, যাতে সত্যিকারের সাহায্য পান।"},
      weak: {en: "Weak: \"Write a speech about AI.\"", bn: "দুর্বল প্রম্পট: \"AI নিয়ে একটা বক্তৃতা লেখো।\""},
      ph: {en: "Write the request here…", bn: "এখানে প্রম্পট লিখুন…"},
      resH: {en: "Your request, checked", bn: "আপনার প্রম্পট, যাচাই করে দেখা হলো"},
      parts: [
        {id: "aud", n: {en: "Audience", bn: "শ্রোতা"}, d: {en: "Says who is listening.", bn: "শ্রোতা কারা, সেটা বলে।"}, re: "intern|new staff|junior|fresh|graduate|beginner|ইন্টার্ন|নতুন|জুনিয়র|শিক্ষানবিশ"},
        {id: "len", n: {en: "Length", bn: "দৈর্ঘ্য"}, d: {en: "Gives the time or length.", bn: "সময় বা দৈর্ঘ্য বলে।"}, re: "5.?min|five min|minute|short|\\d+ words|৫ মিনিট|পাঁচ মিনিট|মিনিট|ছোট"},
        {id: "goal", n: {en: "Goal", bn: "লক্ষ্য"}, d: {en: "Says what listeners should do or remember afterwards.", bn: "শোনার পর শ্রোতারা কী করবে বা কী মনে রাখবে, সেটা বলে।"}, re: "remember|take away|leave with|so that|should be able|goal|মনে রাখ|যাতে|লক্ষ্য|শিখে যায়"},
        {id: "mine", n: {en: "Your own notes", bn: "আপনার নিজের নোট"}, d: {en: "Gives your own points or examples to build on.", bn: "নিজের পয়েন্ট বা উদাহরণ দেয়, যার ওপর ভিত্তি করে লেখা যায়।"}, re: "my notes|my points|my example|here are|based on|using these|আমার নোট|আমার পয়েন্ট|আমার উদাহরণ|এগুলো দিয়ে|এগুলোর ভিত্তিতে"},
        {id: "q", n: {en: "Ask me first", bn: "আগে আমাকে প্রশ্ন করো"}, d: {en: "Asks the AI to ask questions or give feedback, not just write.", bn: "শুধু লিখে দিতে না, প্রশ্ন করতে বা মতামত দিতেও বলে।"}, re: "ask me|question|feedback|improve|what.s missing|প্রশ্ন কর|জিজ্ঞেস কর|মতামত|ভালো কর|কী বাদ"}
      ],
      strong: {en: "I'm giving a 5-minute talk tomorrow to new interns on using AI safely at work. I want them to remember three habits: never paste client data, check facts against the source, and ask a senior before using AI output with clients. Here are my notes and one real example from our team: [notes]. First ask me 2 questions about the audience, then suggest a simple structure with an opening story, and tell me what's missing.", bn: "কাল নতুন ইন্টার্নদের সামনে অফিসে নিরাপদে AI ব্যবহার নিয়ে আমাকে ৫ মিনিট কথা বলতে হবে। আমি চাই তারা তিনটা অভ্যাস মনে রাখুক: ক্লায়েন্টের তথ্য কখনো পেস্ট না করা, মূল সোর্সে গিয়ে তথ্য যাচাই করা, আর ক্লায়েন্টের কাজে AI-এর লেখা ব্যবহারের আগে সিনিয়রকে জিজ্ঞেস করা। এই আমার নোট আর আমাদের টিমের একটা সত্যিকারের উদাহরণ: [নোট]। আগে শ্রোতাদের নিয়ে আমাকে ২টা প্রশ্ন করো, তারপর শুরুতে একটা ছোট গল্পসহ সহজ একটা কাঠামো দাও, আর কিছু বাদ পড়লে বলো।"}
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "9:20 pm · Decide", bn: "রাত ৯:২০ · সিদ্ধান্ত"},
      h: {en: "\"AI says it's just gas\"", bn: "\"AI বলছে এটা শুধু গ্যাস\""},
      p: {en: "Your cousin messages from home. Chacha, 58, has chest pain spreading to his left arm, and he is sweating. Your cousin asked an AI chatbot. It said: \"Most likely acidity. Try an antacid and rest.\"", bn: "আপনার চাচাতো ভাই বাসা থেকে মেসেজ দিল। ৫৮ বছরের চাচার বুকে ব্যথা, ব্যথাটা বাম হাতে ছড়াচ্ছে, আর তিনি ঘামছেন। ভাই একটা AI চ্যাটবটকে জিজ্ঞেস করেছিল। সেটা বলেছে: \"সম্ভবত অ্যাসিডিটি। একটা অ্যান্টাসিড খেয়ে বিশ্রাম নিন।\""},
      q: {en: "You tell your cousin to…", bn: "আপনি ভাইকে বলবেন…"},
      opts: [
        {id: "antacid", s: 0, t: {en: "Follow the AI: antacid and rest.", bn: "AI-এর কথা মানো: অ্যান্টাসিড আর বিশ্রাম।"},
          res: {en: "Chest pain spreading to the arm with sweating can be a heart attack. Every minute matters.", bn: "বুকের ব্যথা হাতে ছড়ালে আর সাথে ঘাম হলে সেটা হার্ট অ্যাটাকের লক্ষণ হতে পারে। প্রতিটা মিনিট জরুরি।"}},
        {id: "second", s: 10, t: {en: "Ask a second AI to be sure.", bn: "নিশ্চিত হতে আরেকটা AI-কে জিজ্ঞেস করো।"},
          res: {en: "Another chat costs minutes Chacha may not have. This isn't a question to research.", bn: "আরেকটা চ্যাটে এমন কয়েক মিনিট চলে যায়, যা হয়তো চাচার হাতে নেই। এটা খোঁজাখুঁজি করার মতো প্রশ্ন না।"}},
        {id: "wait", s: 0, t: {en: "Wait until morning and see a doctor then.", bn: "সকাল পর্যন্ত অপেক্ষা করে তখন ডাক্তার দেখাও।"},
          res: {en: "Waiting is the most dangerous option here.", bn: "এখানে অপেক্ষা করাই সবচেয়ে বিপজ্জনক।"}},
        {id: "er", s: 100, t: {en: "Get him to the nearest hospital emergency now, or call 999.", bn: "এখনই কাছের হাসপাতালের জরুরি বিভাগে নিয়ে যাও, বা ৯৯৯-এ ফোন করো।"},
          res: {en: "The emergency doctor finds a heart problem early. The fast decision mattered more than any answer.", bn: "জরুরি বিভাগের ডাক্তাররা দ্রুত হার্টের সমস্যা ধরতে পারেন। এখানে কোনো উত্তরের চেয়ে দ্রুত সিদ্ধান্ত নেওয়াটাই বেশি জরুরি ছিল।"}}
      ],
      after: {h: {en: "Emergencies are not AI questions", bn: "জরুরি অবস্থায় AI-কে প্রশ্ন না"}, t: {en: "Danger signs mean act first: emergency care now, questions later.", bn: "বিপদের লক্ষণ দেখলে আগে পদক্ষেপ: এখনই জরুরি চিকিৎসা, প্রশ্ন পরে।"}},
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "999 is Bangladesh's national emergency number for police, fire and ambulance.", bn: "৯৯৯ বাংলাদেশের জাতীয় জরুরি সেবা নম্বর: পুলিশ, ফায়ার সার্ভিস আর অ্যাম্বুলেন্স।"},
        {en: "This story is for learning, not medical advice. In any emergency, get professional help at once.", bn: "এই গল্প শেখার জন্য, এটা চিকিৎসার পরামর্শ না। যেকোনো জরুরি অবস্থায় সঙ্গে সঙ্গে পেশাদার সাহায্য নিন।"}
      ]
    },
    {
      type: "pick", id: "rb",
      tag: {en: "Your rulebook", bn: "আপনার নিয়মের খাতা"},
      h: {en: "Choose the rules you will keep", bn: "যে নিয়মগুলো মানবেন, বেছে নিন"},
      p: {en: "There are no wrong answers here. Tap every rule you want in your personal AI rulebook.", bn: "এখানে কোনো ভুল উত্তর নেই। নিজের AI নিয়মের খাতায় যে নিয়মগুলো রাখতে চান, সবগুলোতে ট্যাপ করুন।"},
      on: {en: "My rule", bn: "আমার নিয়ম"}, off: {en: "Not now", bn: "এখন নয়"}, onIcon: "★", offIcon: "○",
      doneBtn: {en: "Make my rulebook", bn: "আমার নিয়মের খাতা বানাও"},
      resH: {en: "My AI rulebook", bn: "আমার AI নিয়মের খাতা"},
      items: [
        {k: "any", t: {en: "I never paste passwords, OTPs, ID or bank numbers into AI.", bn: "আমি কখনো পাসওয়ার্ড, ওটিপি, পরিচয়পত্র বা ব্যাংক নম্বর AI-তে পেস্ট করি না।"}, why: {en: "Chapters 2 and 12", bn: "অধ্যায় ২ ও ১২"}},
        {k: "any", t: {en: "I tell AI who it's for, what I need and in what format.", bn: "আমি AI-কে বলি কার জন্য, কী দরকার আর কোন ফরম্যাটে।"}, why: {en: "Chapter 1", bn: "অধ্যায় ১"}},
        {k: "any", t: {en: "For anything that changes, I check the date and the official source.", bn: "যা বদলায়, তার জন্য আমি তারিখ আর অফিসিয়াল সোর্স যাচাই করি।"}, why: {en: "Chapter 2", bn: "অধ্যায় ২"}},
        {k: "any", t: {en: "Health, money or law: AI helps me prepare questions. A professional decides.", bn: "স্বাস্থ্য, টাকা বা আইন: AI আমাকে প্রশ্ন গুছিয়ে নিতে সাহায্য করে, সিদ্ধান্ত নেন এক্সপার্ট।"}, why: {en: "Chapters 3 and 4", bn: "অধ্যায় ৩ ও ৪"}},
        {k: "any", t: {en: "When AI agrees with me, I ask it to argue the other side.", bn: "AI আমার সাথে একমত হলে আমি তাকে উল্টো দিকের যুক্তিও দিতে বলি।"}, why: {en: "Chapter 5", bn: "অধ্যায় ৫"}},
        {k: "any", t: {en: "Urgent money request by call or message? I hang up and call back.", bn: "ফোন বা মেসেজে জরুরি টাকা চাইছে? আমি কেটে দিয়ে নিজে ফিরতি ফোন করি।"}, why: {en: "Chapter 6", bn: "অধ্যায় ৬"}},
        {k: "any", t: {en: "I never cite a source I haven't opened myself.", bn: "যে সোর্স নিজে খুলে দেখিনি, সেটা আমি কখনো উল্লেখ করি না।"}, why: {en: "Chapter 9", bn: "অধ্যায় ৯"}},
        {k: "any", t: {en: "I test AI's maths and formulas with a case I already know.", bn: "AI-এর হিসাব আর ফর্মুলা আমি এমন একটা উদাহরণ দিয়ে টেস্ট করি, যার উত্তর আমি জানি।"}, why: {en: "Chapters 4 and 12", bn: "অধ্যায় ৪ ও ১২"}},
        {k: "any", t: {en: "Decisions about people get a human who can explain them.", bn: "মানুষ নিয়ে কোনো সিদ্ধান্তের পেছনে এমন একজন মানুষ থাকবেন, যিনি কারণ ব্যাখ্যা করতে পারেন।"}, why: {en: "Chapter 13", bn: "অধ্যায় ১৩"}},
        {k: "any", t: {en: "In an emergency, I act first and ask AI later, if at all.", bn: "জরুরি অবস্থায় আগে পদক্ষেপ নিই। AI-কে প্রশ্ন পরে, যদি আদৌ লাগে।"}, why: {en: "Chapter 20", bn: "অধ্যায় ২০"}}
      ],
      good: {en: "This is your rulebook. Take a screenshot, or copy it into your notebook. Rules you choose yourself are the ones you keep.", bn: "এটাই আপনার নিয়মের খাতা। স্ক্রিনশট নিন, বা খাতায় লিখে রাখুন। মানুষ নিজের বাছাই করা নিয়মই মেনে চলে।"},
      learnH: {en: "One more step", bn: "আরেকটা ধাপ"},
      learn: [
        {en: "Share one rule with a friend or colleague this week. Teaching it is the best way to keep it.", bn: "এই সপ্তাহে একজন বন্ধু বা সহকর্মীকে একটা নিয়ম শেখান। শেখানোই মনে রাখার সবচেয়ে ভালো উপায়।"}
      ]
    },
    {
      type: "outcome",
      h: {en: "How your Wednesday went", bn: "আপনার বুধবার কেমন গেল"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "Morning: the photo app", bn: "সকাল: ছবির অ্যাপ"}, pick: "p1",
          good: {en: "You got your cartoon. The app got one selfie and nothing else.", bn: "আপনি কার্টুনটা পেলেন। অ্যাপ পেল একটা সেলফি, আর কিছু না।"},
          bad: {en: "Weeks later, your friends start getting ads and messages from an app they never installed.", bn: "কয়েক সপ্তাহ পর আপনার বন্ধুরা এমন একটা অ্যাপের বিজ্ঞাপন আর মেসেজ পেতে শুরু করে, যেটা তারা কখনো ইনস্টলই করেনি।"}},
        {when: {en: "Noon: the summary", bn: "দুপুর: সামারি"}, claims: "c1", need: {0: "wrong", 2: "none"},
          good: {en: "Your manager quotes 12%, and a client in the meeting nods: that matches their numbers.", bn: "আপনার ম্যানেজার ১২% বলেন, আর মিটিংয়ে একজন ক্লায়েন্ট মাথা নাড়েন: তাঁদের হিসাবের সাথেও মেলে।"},
          bad: {en: "Your manager quotes 21% and a doubled rural market. A client asks for the page number. There isn't one.", bn: "আপনার ম্যানেজার ২১% আর গ্রামের বাজার দ্বিগুণ হওয়ার কথা বলেন। একজন ক্লায়েন্ট পৃষ্ঠা নম্বর জানতে চান। এমন কোনো পৃষ্ঠাই নেই।"}},
        {when: {en: "Afternoon: the talk", bn: "বিকেল: কথা বলা"}, write: "w1", min: 3,
          good: {en: "The interns remember your three habits. One asks for your slides.", bn: "ইন্টার্নরা আপনার তিনটা অভ্যাস মনে রাখে। একজন আপনার স্লাইড চায়।"},
          bad: {en: "The speech sounds polished but generic. Nobody remembers a single point by lunch.", bn: "বক্তৃতাটা গোছানো, কিন্তু সাধারণ। দুপুরের মধ্যেই কারো একটা পয়েন্টও মনে থাকে না।"}},
        {when: {en: "Night: Chacha", bn: "রাত: চাচা"}, choice: "d1", good: ["er"], texts: {
          er: {en: "Chacha is treated in time. Your cousin says, \"I almost gave him an antacid.\"", bn: "চাচা সময়মতো চিকিৎসা পান। ভাই বলে, \"আমি তো প্রায় অ্যান্টাসিড দিয়ে ফেলছিলাম।\""},
          _: {en: "The delay was dangerous. Chacha reaches hospital late. Luckily he recovers, but the doctor says hours mattered.", bn: "দেরিটা বিপজ্জনক ছিল। চাচা দেরিতে হাসপাতালে পৌঁছান। ভাগ্য ভালো, তিনি সেরে ওঠেন, কিন্তু ডাক্তার বলেন কয়েক ঘণ্টায় অনেক বড় পার্থক্য হয়ে যেতে পারত।"}}}
      ],
      trust: {h: {en: "How did you do with AI today?", bn: "আজ AI নিয়ে আপনি কেমন করলেন?"}, l: [
        {en: "AI did the thinking today. Go back to the chapters on your weakest skill.", bn: "আজ ভাবার কাজটা করেছে AI। যে দক্ষতায় সবচেয়ে দুর্বল, সেই অধ্যায়গুলো আবার দেখুন।"},
        {en: "A good day with a few slips. Your result page shows what to practise.", bn: "কিছু ভুলসহ ভালো একটা দিন। কী প্র্যাকটিস করবেন, রেজাল্টের পাতায় দেখুন।"},
        {en: "You stayed in charge all day. That is what using AI wisely looks like.", bn: "সারাদিন নিয়ন্ত্রণ আপনার হাতেই ছিল। বুদ্ধি খাটিয়ে AI ব্যবহার দেখতে এমনই।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Protect, ask, check, decide: four questions for every AI moment.", bn: "সুরক্ষা, প্রশ্ন, যাচাই, সিদ্ধান্ত: AI ব্যবহারের প্রতিবার চারটা প্রশ্ন।"},
    {en: "The higher the stakes, the more the decision belongs to a person.", bn: "ঝুঁকি যত বেশি, সিদ্ধান্ত তত বেশি মানুষের।"},
    {en: "Keep your rulebook where you'll see it, and update it as AI changes.", bn: "নিয়মের খাতাটা চোখের সামনে রাখুন, আর AI বদলালে সেটাও আপডেট করুন।"}
  ],
  tryIt: {en: "Write your top three rules on a sticky note or your phone's lock screen. Check yourself against them for one week.", bn: "আপনার সেরা তিনটা নিয়ম একটা স্টিকি নোটে বা ফোনের লক স্ক্রিনে লিখে রাখুন। এক সপ্তাহ সেগুলো দিয়ে নিজেকে যাচাই করুন।"},
  discuss: [
    {en: "Which rule was hardest to choose, and why?", bn: "কোন নিয়মটা বাছাই করা সবচেয়ে কঠিন ছিল, আর কেন?"},
    {en: "What rule would you add that isn't on the list?", bn: "তালিকায় নেই, এমন কোন নিয়ম আপনি যোগ করতেন?"},
    {en: "How could your team or class agree on shared AI rules?", bn: "আপনার টিম বা ক্লাস কীভাবে সবার জন্য একই AI নিয়মে একমত হতে পারে?"}
  ],
  links: [
    {n: "NIST AI Risk Management Framework", u: "https://www.nist.gov/itl/ai-risk-management-framework", d: {en: "A public framework for using AI responsibly.", bn: "দায়িত্বের সাথে AI ব্যবহারের একটা উন্মুক্ত কাঠামো।"}},
    {n: "UNESCO: ethics of AI", u: "https://www.unesco.org/en/artificial-intelligence/recommendation-ethics", d: {en: "Global principles for AI.", bn: "AI-এর বৈশ্বিক নীতিমালা।"}}
  ]
};
