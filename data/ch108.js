/* Chapter 1.8: Ask for your field. Part 1, Ask well.
   Five short real-life cases: work, study, research, creative work and daily life. */
TBYT.chapters[108] = {
  n: 108,
  title: {en: "Ask for your field", bn: "নিজের কাজের ক্ষেত্রের জন্য প্রম্পট"},
  mins: 20,
  screens: [
    {
      type: "scene",
      tag: {en: "Saturday workshop, 10:00 am", bn: "শনিবারের ওয়ার্কশপ, সকাল ১০টা"},
      h: {en: "Five people, five real tasks", bn: "পাঁচজন মানুষ, পাঁচটা আসল কাজ"},
      p: {en: "A community library in Mohammadpur runs a free AI workshop. The facilitator asks everyone to bring one real task from their own life. Five people raise their hands.",
          bn: "মোহাম্মদপুরের একটা লাইব্রেরিতে ফ্রি AI ওয়ার্কশপ। ট্রেইনার সবাইকে নিজের জীবনের একটা আসল কাজ নিয়ে আসতে বলেছিলেন। পাঁচজন হাত তুললেন।"},
      mock: {type: "sheet", title: {en: "Today's cases", bn: "আজকের কেস"},
        cols: [{en: "Field", bn: "ক্ষেত্র"}, {en: "Who", bn: "কে"}, {en: "Task", bn: "কাজ"}],
        rows: [
          [{en: "Work", bn: "কাজ"}, {en: "Rina, garment merchandiser", bn: "রিনা, গার্মেন্টস মার্চেন্ডাইজার"}, {en: "Tell a buyer a shipment is late", bn: "বায়ারকে জানানো যে শিপমেন্ট দেরি হবে"}],
          [{en: "Study", bn: "পড়াশোনা"}, {en: "Sakib, HSC student", bn: "সাকিব, এইচএসসি পরীক্ষার্থী"}, {en: "Understand projectile motion before Sunday's test", bn: "রবিবারের টেস্টের আগে প্রক্ষেপক গতি বোঝা"}],
          [{en: "Research", bn: "গবেষণা"}, {en: "Dr. Nafisa, public health", bn: "ডা. নাফিসা, জনস্বাস্থ্য"}, {en: "Summarise a 30-page dengue report", bn: "৩০ পাতার ডেঙ্গু রিপোর্টের সামারি"}],
          [{en: "Creative", bn: "সৃজনশীল"}, {en: "Tuhin, band guitarist", bn: "তুহিন, ব্যান্ডের গিটারিস্ট"}, {en: "Finish lyrics for a new song", bn: "নতুন গানের কথা শেষ করা"}],
          [{en: "Daily life", bn: "রোজকার জীবন"}, {en: "Rahela khala, retired teacher", bn: "রাহেলা খালা, রিটায়ার্ড শিক্ষিকা"}, {en: "Understand a new medicine leaflet", bn: "নতুন ওষুধের লিফলেট বোঝা"}]
        ]},
      p2: {en: "Same AI, five very different jobs. Start with your own field, then try the others. Each one takes a minute.",
           bn: "একই AI, পাঁচটা একদম আলাদা কাজ। নিজের ফিল্ড দিয়ে শুরু করুন, তারপর বাকিগুলো। প্রতিটায় এক মিনিট লাগে।"},
      note: {en: "You will make 6 decisions, one for each case and one at the end.", bn: "আপনি ৬টা সিদ্ধান্ত নেবেন, প্রতিটা কেসে একটা আর শেষে একটা।"}
    },
    {
      type: "choice",
      id: "work",
      skill: "ask",
      tag: {en: "Work · Asking", bn: "কাজ · জিজ্ঞেস করা"},
      h: {en: "Rina's email to the buyer", bn: "বায়ারকে রিনার ইমেইল"},
      p: {en: "A shipment of 12,000 shirts will leave 10 days late because a fabric delivery came in wrong. The buyer's buying office is strict, and anything Rina writes can be held to.", bn: "১২,০০০ শার্টের একটা শিপমেন্ট ১০ দিন দেরিতে যাবে, কারণ কাপড়ের একটা ডেলিভারি ভুল এসেছিল। বায়ারের বায়িং অফিস খুব কড়া, আর রিনা যা লিখবেন তার দায় তাকেই নিতে হতে পারে।"},
      q: {en: "What does she ask the AI?", bn: "তিনি AI-কে কী বলবেন?"},
      opts: [
        {id: "apology", s: 0, t: {en: "\"Write a professional apology email for a shipment delay.\"", bn: "\"শিপমেন্ট দেরির জন্য একটা প্রফেশনাল সরি-ইমেইল লেখো।\""},
         res: {en: "A polished email that offers \"air freight at our cost\" and \"a 5% discount\". Nobody approved either, and the buyer replies \"Accepted, thank you.\"", bn: "চমৎকার একটা ইমেইল, যেখানে \"আমাদের খরচে এয়ারে পাঠানো\" আর \"৫% ডিসকাউন্ট\"-এর অফার। কেউ এর কোনোটাই অ্যাপ্রুভ করেনি, আর বায়ার উত্তর দেন \"Accepted, thanks.\""}},
        {id: "tone", s: 30, t: {en: "\"Write a polite, apologetic email to the buyer about the delay.\"", bn: "\"দেরি নিয়ে বায়ারকে একটা ভদ্র, দুঃখ প্রকাশ করা ইমেইল লেখো।\""},
         res: {en: "Polite, but vague: no new date and no reason. The buyer replies with five questions.", bn: "ভদ্র, কিন্তু ভাসা ভাসা: নতুন তারিখ নেই, কারণও নেই। বায়ার পাঁচটা প্রশ্ন নিয়ে উত্তর দেন।"}},
        {id: "facts", s: 100, t: {en: "Give the facts (the order, the cause, the new ship date, what she can offer), ask for a short, factual tone, and add: \"Don't promise anything that isn't in this list.\"", bn: "তথ্যগুলো দেওয়া (অর্ডার, কারণ, নতুন শিপমেন্টের তারিখ, কী অফার করা যায়), ছোট আর তথ্যভিত্তিক ভাষা চাওয়া, আর যোগ করা: \"এই লিস্টের বাইরে কোনো কথা দেবে না।\""},
         res: {en: "A short, clear email she can send after one read. Her manager approves it in two minutes.", bn: "একবার পড়েই পাঠানো যায় এমন ছোট, পরিষ্কার ইমেইল। ম্যানেজার দুই মিনিটে অ্যাপ্রুভ করেন।"}},
        {id: "translate", s: 40, t: {en: "Write it herself in Bangla and ask the AI to translate it into English.", bn: "নিজে বাংলায় লিখে AI-কে ইংরেজিতে ট্রান্সলেট করতে বলা।"},
         res: {en: "The facts are hers, which is good. The translation turns \"we will try\" into \"we guarantee\".", bn: "তথ্যগুলো তার নিজের, এটা ভালো। কিন্তু ট্রান্সলেশনে \"আমরা চেষ্টা করব\" হয়ে যায় \"আমরা নিশ্চিত করছি\"।"}}
      ],
      after: {h: {en: "At work, words become commitments", bn: "অফিসের কাজে প্রতিটা শব্দই একটা কথা দেওয়া"}, t: {en: "Give the facts, and say what the AI must not promise. Then read every line as if you'll be held to it, because you will.", bn: "তথ্য দিন, আর বলে দিন AI কোন কথা দিতে পারবে না। তারপর প্রতিটা লাইন এমনভাবে পড়ুন যেন দায়টা আপনার, কারণ আসলেই তাই।"}},
      learnH: {en: "Translation counts too", bn: "ট্রান্সলেশনও হিসাবে ধরুন"},
      learn: [
        {en: "When AI translates something that matters, ask it to translate back, or ask a colleague to read it. Small words like \"try\" and \"guarantee\" change contracts.", bn: "জরুরি কিছু AI দিয়ে ট্রান্সলেট করালে আবার উল্টো দিকে ট্রান্সলেট করতে বলুন, বা কোনো কলিগকে পড়তে দিন। \"চেষ্টা\" আর \"নিশ্চয়তা\"-র মতো ছোট শব্দই চুক্তি বদলে দেয়।"}
      ]
    },
    {
      type: "choice",
      id: "study",
      skill: "decide",
      tag: {en: "Study · Deciding", bn: "পড়াশোনা · সিদ্ধান্ত নেওয়া"},
      h: {en: "Sakib's physics test", bn: "সাকিবের পদার্থবিজ্ঞান টেস্ট"},
      p: {en: "Sunday's test is on projectile motion. Sakib has six homework problems and doesn't understand the topic. In the exam hall there's no AI.", bn: "রবিবারের টেস্ট প্রক্ষেপক গতি নিয়ে। সাকিবের হাতে বাড়ির কাজের ছয়টা অঙ্ক, আর টপিকটা সে বোঝে না। পরীক্ষার হলে তো কোনো AI থাকবে না।"},
      q: {en: "How does he use the AI?", bn: "সে কীভাবে AI ব্যবহার করবে?"},
      opts: [
        {id: "copy", s: 0, t: {en: "Paste all six problems and copy the answers.", bn: "ছয়টা অঙ্ক পেস্ট করে উত্তর কপি করা।"},
         res: {en: "The homework is done in ten minutes, two answers are wrong, and on Sunday he can't start question 1.", bn: "দশ মিনিটে বাড়ির কাজ শেষ, দুটো উত্তর ভুল, আর রবিবার সে ১ নম্বর প্রশ্নটাই শুরু করতে পারে না।"}},
        {id: "trick", s: 20, t: {en: "Ask for \"a shortcut trick to solve these fast\".", bn: "\"তাড়াতাড়ি সলভ করার শর্টকাট টেকনিক\" চাওয়া।"},
         res: {en: "A formula to memorise. It works for one type of question. The test has three types.", bn: "মুখস্থ করার মতো একটা সূত্র। এক টাইপের প্রশ্নে কাজ করে। টেস্টে প্রশ্ন তিন টাইপের।"}},
        {id: "explain", s: 40, t: {en: "Ask it to explain the topic, and read the explanation.", bn: "টপিকটা বুঝিয়ে দিতে বলে ব্যাখ্যাটা পড়া।"},
         res: {en: "It makes sense while he reads. Without practice, it's gone by Sunday.", bn: "পড়ার সময় মনে হয় বুঝেছে। প্র্যাকটিস ছাড়া রবিবারের মধ্যেই ভুলে যায়।"}},
        {id: "tutor", s: 100, t: {en: "\"Explain projectile motion simply, then give me one problem at a time. Don't show the answer until I've tried, and tell me where my working goes wrong.\"", bn: "\"প্রক্ষেপক গতি সহজ করে বোঝাও, তারপর একটা একটা করে অঙ্ক দাও। আমি চেষ্টা না করা পর্যন্ত উত্তর দেখাবে না, আর আমার হিসাব কোথায় ভুল হচ্ছে সেটা বলবে।\""},
         res: {en: "Forty minutes, eight problems, three mistakes he now understands. He checks the final answers against his textbook's.", bn: "চল্লিশ মিনিট, আটটা অঙ্ক, তিনটা ভুল যেগুলো এখন সে বোঝে। শেষ উত্তরগুলো সে টেক্সটবুকের সাথে মিলিয়ে নেয়।"}}
      ],
      after: {h: {en: "Learning needs you to do the work", bn: "শিখতে হলে কাজটা নিজেকেই করতে হয়"}, t: {en: "Use AI as a patient tutor that asks you questions, not as an answer machine.", bn: "AI-কে ব্যবহার করুন ধৈর্যশীল একজন টিচার হিসেবে, যে আপনাকে প্রশ্ন করে, উত্তর বানানোর মেশিন হিসেবে না।"}},
      learnH: {en: "AI can be wrong at maths too", bn: "AI অঙ্কেও ভুল করতে পারে"},
      learn: [
        {en: "Check final answers against the book or a teacher. A wrong explanation that sounds sure is worse than none.", bn: "শেষ উত্তর বই বা টিচারের সাথে মিলিয়ে নিন। কনফিডেন্ট শোনানো ভুল ব্যাখ্যা কোনো ব্যাখ্যা না থাকার চেয়েও খারাপ।"}
      ]
    },
    {
      type: "choice",
      id: "research",
      skill: "check",
      tag: {en: "Research · Checking", bn: "রিসার্চ · যাচাই করা"},
      h: {en: "Dr. Nafisa's dengue report", bn: "ডা. নাফিসার ডেঙ্গু রিপোর্ট"},
      p: {en: "She needs a one-page summary of a 30-page report for a meeting with the city corporation tomorrow. Officials will quote her numbers.", bn: "কাল সিটি কর্পোরেশনের সাথে মিটিং, তার জন্য ৩০ পাতার একটা রিপোর্টের এক পাতার সামারি লাগবে। অফিসাররা তার সংখ্যাগুলো কোট করবেন।"},
      q: {en: "How does she use the AI?", bn: "তিনি কীভাবে AI ব্যবহার করবেন?"},
      opts: [
        {id: "trust", s: 0, t: {en: "Upload the report, ask for a summary, and take it to the meeting.", bn: "রিপোর্ট আপলোড করে সামারি চেয়ে সেটাই মিটিংয়ে নিয়ে যাওয়া।"},
         res: {en: "A clean page. One number is from the 2023 column, not 2024. An official quotes it to a journalist.", bn: "পরিষ্কার এক পাতা। কিন্তু একটা সংখ্যা ২০২৪-এর না, ২০২৩-এর কলাম থেকে নেওয়া। এক অফিসার সেটাই সাংবাদিককে বলে দেন।"}},
        {id: "bullets", s: 30, t: {en: "Ask for the summary in bullet points so it's easy to read.", bn: "পড়তে সহজ হবে ভেবে বুলেট পয়েন্টে সামারি চাওয়া।"},
         res: {en: "Easier to read. Just as hard to check.", bn: "পড়তে সহজ। কিন্তু যাচাই করা আগের মতোই কঠিন।"}},
        {id: "second", s: 50, t: {en: "Ask a second AI for its own summary and compare the two.", bn: "আরেকটা AI-এর কাছ থেকে সামারি নিয়ে দুটো তুলনা করা।"},
         res: {en: "Where they differ, she looks. Where both made the same mistake, she doesn't.", bn: "যেখানে দুটো আলাদা, সেখানে তিনি চেক করেন। যেখানে দুটোই একই ভুল করেছে, সেটা চোখেই পড়ে না।"}},
        {id: "pages", s: 100, t: {en: "Ask for a summary where every number has its page and table, then check each number on that page.", bn: "এমন সামারি চাওয়া যেখানে প্রতিটা সংখ্যার পাশে পাতা আর টেবিল নম্বর থাকে, তারপর সেই পাতায় গিয়ে প্রতিটা সংখ্যা মিলিয়ে দেখা।"},
         res: {en: "Twelve numbers, twelve page references, fifteen minutes. She finds the 2023 figure and fixes it.", bn: "বারোটা সংখ্যা, বারোটা পাতার রেফারেন্স, পনেরো মিনিট। তিনি ২০২৩-এর সংখ্যাটা ধরে ফেলে ঠিক করেন।"}}
      ],
      after: {h: {en: "Make every claim checkable", bn: "প্রতিটা দাবি যেন যাচাই করা যায়"}, t: {en: "In research, a summary is only useful if you can trace each point back to the source. Ask for the trail.", bn: "রিসার্চে সামারি তখনই কাজের, যখন প্রতিটা কথা মূল সোর্স পর্যন্ত খুঁজে পাওয়া যায়। সেই পথটা চেয়ে নিন।"}},
      learnH: {en: "Page numbers can be wrong too", bn: "পাতার নম্বরও ভুল হতে পারে"},
      learn: [
        {en: "The references don't prove anything by themselves. They tell her where to look.", bn: "রেফারেন্স নিজে কিছু প্রমাণ করে না। শুধু বলে দেয় কোথায় দেখতে হবে।"}
      ]
    },
    {
      type: "choice",
      id: "creative",
      skill: "protect",
      tag: {en: "Creative · Protecting", bn: "ক্রিয়েটিভ · সুরক্ষা"},
      h: {en: "Tuhin's song", bn: "তুহিনের গান"},
      p: {en: "His band has a tune and a first verse about the last train from Kamalapur. They want to upload the song next month.", bn: "তাদের ব্যান্ডের একটা সুর আছে, আর কমলাপুরের শেষ ট্রেন নিয়ে প্রথম অন্তরাটা লেখা। আগামী মাসে গানটা আপলোড করতে চায়।"},
      q: {en: "How does he use the AI?", bn: "সে কীভাবে AI ব্যবহার করবে?"},
      opts: [
        {id: "copy", s: 0, t: {en: "\"Write lyrics in the style of a famous band's hit, with the same chorus feel\" and use them as they come.", bn: "\"বিখ্যাত এক ব্যান্ডের হিট গানের স্টাইলে, একই রকম কোরাসসহ লিরিক লেখো\", আর যা আসে সেটাই ব্যবহার করা।"},
         res: {en: "Two lines are very close to the original song's chorus. A fan spots it in the comments the day it goes up.", bn: "দুটো লাইন আসল গানের কোরাসের খুব কাছাকাছি। আপলোডের দিনই এক শ্রোতা কমেন্টে ধরে ফেলেন।"}},
        {id: "all", s: 30, t: {en: "Let the AI write the rest of the song and credit only the band.", bn: "বাকি গানটা AI-কে লিখতে দেওয়া আর শুধু ব্যান্ডের নাম দেওয়া।"},
         res: {en: "It rhymes, and it could be about any train in any city. The verse that was theirs now sounds like everyone's.", bn: "ছন্দ মেলে, কিন্তু যেকোনো শহরের যেকোনো ট্রেন নিয়েই হতে পারত। যে অন্তরাটা একদম তাদের নিজের ছিল, সেটাও এখন আর সবার মতো শোনায়।"}},
        {id: "partner", s: 100, t: {en: "Write the next verse himself, then ask the AI for rhyme options, where the rhythm stumbles, and which lines sound like a cliché.", bn: "পরের অন্তরা নিজে লিখে AI-কে জিজ্ঞেস করা: কোন কোন মিল দেওয়া যায়, তাল কোথায় হোঁচট খাচ্ছে, আর কোন লাইন গৎবাঁধা শোনায়।"},
         res: {en: "The song is still about his last train. Three lines got better, and he knows why.", bn: "গানটা এখনো তার নিজের শেষ ট্রেনের গল্প। তিনটা লাইন ভালো হলো, আর কেন ভালো হলো সে জানে।"}},
        {id: "check", s: 50, t: {en: "Let the AI write it, then search a few lines online to make sure they're not copied.", bn: "AI-কে লিখতে দিয়ে কয়েকটা লাইন অনলাইনে সার্চ করে দেখা যে কপি না।"},
         res: {en: "Safer, but it's still mostly not his song, and a search won't catch everything.", bn: "আগের চেয়ে নিরাপদ, কিন্তু গানটার বেশিরভাগই তার না, আর সার্চে সবকিছু ধরা পড়ে না।"}}
      ],
      after: {h: {en: "Keep your voice, and stay clear of other people's", bn: "নিজের গলা রাখুন, অন্যের গলা থেকে দূরে থাকুন"}, t: {en: "In creative work, AI is most useful as an editor and a sparring partner. Asking for someone else's style invites someone else's lines.", bn: "ক্রিয়েটিভ কাজে AI সবচেয়ে কাজের একজন এডিটর আর প্র্যাকটিস পার্টনার হিসেবে। অন্যের স্টাইল চাইলে অন্যের লাইনও ঢুকে পড়তে পারে।"}},
      learnH: {en: "Before you publish", bn: "আপলোড করার আগে"},
      learn: [
        {en: "Check the platform's rules on AI-generated content, and be honest with your listeners about how the work was made if they'd care.", bn: "AI দিয়ে বানানো কনটেন্ট নিয়ে প্ল্যাটফর্মের নিয়ম দেখুন, আর শ্রোতারা জানতে চাইলে কাজটা কীভাবে হয়েছে সেটা সৎভাবে বলুন।"}
      ]
    },
    {
      type: "choice",
      id: "life",
      skill: "check",
      tag: {en: "Daily life · Checking", bn: "রোজকার জীবন · যাচাই করা"},
      h: {en: "Rahela khala's medicine leaflet", bn: "রাহেলা খালার ওষুধের লিফলেট"},
      p: {en: "Her doctor added a new blood pressure medicine. The leaflet is in small English print, and she's worried about taking it with her other tablets.", bn: "তার ডাক্তার প্রেশারের নতুন একটা ওষুধ দিয়েছেন। লিফলেটে ছোট ছোট ইংরেজি লেখা, আর অন্য ট্যাবলেটের সাথে খাওয়া নিয়ে তিনি চিন্তায় আছেন।"},
      q: {en: "How does she use the AI?", bn: "তিনি কীভাবে AI ব্যবহার করবেন?"},
      opts: [
        {id: "stop", s: 0, t: {en: "Ask: \"Can I stop my old tablet now that I have this one?\" and do what it says.", bn: "জিজ্ঞেস করা: \"নতুনটা পেয়েছি, পুরোনো ট্যাবলেট কি বন্ধ করতে পারি?\" আর যা বলে তা-ই করা।"},
         res: {en: "The AI doesn't know why her doctor prescribed each one. Stopping a medicine is a decision for her doctor.", bn: "কোন ওষুধ কেন দেওয়া হয়েছে, AI জানে না। ওষুধ বন্ধ করার সিদ্ধান্ত তার ডাক্তারের।"}},
        {id: "general", s: 30, t: {en: "Ask: \"Is this medicine safe?\"", bn: "জিজ্ঞেস করা: \"এই ওষুধ কি নিরাপদ?\""},
         res: {en: "A general answer about the medicine, not about her, her dose or her other tablets.", bn: "ওষুধটা নিয়ে একটা সাধারণ উত্তর, তাকে নিয়ে না, তার ডোজ বা অন্য ট্যাবলেট নিয়েও না।"}},
        {id: "explain", s: 100, t: {en: "Photograph the leaflet and ask: \"Explain this in simple Bangla: how to take it, the warnings, and questions I should ask my pharmacist.\" Then ask the pharmacist.", bn: "লিফলেটের ছবি তুলে জিজ্ঞেস করা: \"সহজ বাংলায় বোঝাও: কীভাবে খেতে হবে, সাবধানতাগুলো কী, আর ফার্মাসিস্টকে কী কী জিজ্ঞেস করা উচিত।\" তারপর ফার্মাসিস্টকে জিজ্ঞেস করা।"},
         res: {en: "She understands the leaflet and walks into the pharmacy with three good questions. The pharmacist answers the one about her other tablets.", bn: "লিফলেটটা বুঝলেন, আর তিনটা ভালো প্রশ্ন নিয়ে ফার্মেসিতে গেলেন। অন্য ট্যাবলেটের প্রশ্নের উত্তর দিলেন ফার্মাসিস্ট।"}},
        {id: "forum", s: 20, t: {en: "Ask the AI what other people online say about the medicine.", bn: "অনলাইনে অন্যরা ওষুধটা নিয়ে কী বলে, তা AI-কে জিজ্ঞেস করা।"},
         res: {en: "Stories from strangers with different bodies and doses. Now she's more worried, not less.", bn: "আলাদা শরীর আর আলাদা ডোজের অচেনা মানুষের গল্প। তার চিন্তা কমল না, উল্টো বেড়ে গেল।"}}
      ],
      after: {h: {en: "Understand with AI, decide with a professional", bn: "AI দিয়ে বুঝুন, সিদ্ধান্ত নিন এক্সপার্টের সাথে"}, t: {en: "AI is good at turning small print into plain words and preparing questions. Doses and stopping or mixing medicines are for a doctor or pharmacist.", bn: "ছোট ছোট লেখা সহজ ভাষায় আনতে আর প্রশ্ন সাজাতে AI ভালো। ডোজ, আর ওষুধ বন্ধ করা বা একসাথে খাওয়া, এগুলো ডাক্তার বা ফার্মাসিস্টের বিষয়।"}},
      learnH: {en: "Check the translation against the leaflet", bn: "অনুবাদটা লিফলেটের সাথে মিলিয়ে নিন"},
      learn: [
        {en: "For the dose and timing, read the numbers on the box or leaflet yourself. Don't rely on the AI's version of them.", bn: "ডোজ আর সময়ের জন্য বাক্স বা লিফলেটের সংখ্যাগুলো নিজে পড়ুন। AI-এর বলা সংখ্যার ওপর ভরসা করবেন না।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "ask",
      tag: {en: "Decision 6 of 6 · Asking", bn: "সিদ্ধান্ত ৬/৬ · জিজ্ঞেস করা"},
      h: {en: "What must you tell it?", bn: "কোন কথাগুলো অবশ্যই বলে দিতে হবে?"},
      p: {en: "In every case, the best ask carried something the AI couldn't know. Mark the things you must tell it.", bn: "প্রতিটা কেসে সেরা প্রম্পটে এমন কিছু ছিল যা AI নিজে জানতে পারত না। যেগুলো অবশ্যই বলতে হবে, বেছে নিন।"},
      on: {en: "Must tell", bn: "বলতেই হবে"}, off: {en: "It knows", bn: "সে জানে"}, onIcon: "✎", offIcon: "✓",
      doneBtn: {en: "Done", bn: "শেষ"},
      resH: {en: "Your knowledge versus general knowledge", bn: "আপনার জানা বনাম সবার জানা"},
      items: [
        {k: "yes", t: {en: "Rina's new ship date and what her manager will allow", bn: "রিনার নতুন শিপমেন্টের তারিখ আর ম্যানেজার কী অনুমতি দেবেন"}, why: {en: "Only Rina knows. Without it, the AI invents offers.", bn: "এটা শুধু রিনাই জানেন। না বললে AI নিজে থেকে অফার বানিয়ে দেয়।"}},
        {k: "yes", t: {en: "That Sakib wants to try first, before he sees the answer", bn: "সাকিব উত্তর দেখার আগে নিজে চেষ্টা করতে চায়"}, why: {en: "Otherwise the AI just solves it.", bn: "না বললে AI শুধু সলভ করে দেয়।"}},
        {k: "yes", t: {en: "That Dr. Nafisa needs page references for each number", bn: "ডা. নাফিসার প্রতিটা সংখ্যার পাশে পাতা নম্বর লাগবে"}, why: {en: "Her standard for checking, not a default.", bn: "এটা তার নিজের যাচাইয়ের মান, সাধারণ নিয়ম না।"}},
        {k: "yes", t: {en: "What the song is really about for Tuhin", bn: "তুহিনের কাছে গানটা আসলে কী নিয়ে"}, why: {en: "The story is the one thing the AI can't supply.", bn: "গল্পটাই একমাত্র জিনিস যা AI দিতে পারে না।"}},
        {k: "no", t: {en: "What a shipment delay is", bn: "শিপমেন্ট দেরি মানে কী"}, why: {en: "General knowledge. Explaining it wastes the ask.", bn: "সবার জানা। এটা বোঝাতে গেলে প্রম্পটের জায়গা নষ্ট।"}},
        {k: "no", t: {en: "The formula for the range of a projectile", bn: "প্রক্ষেপকের পাল্লার সূত্র"}, why: {en: "It knows the standard physics. What it doesn't know is Sakib.", bn: "সাধারণ ফিজিক্স সে জানে। সাকিবকে জানে না।"}},
        {k: "no", t: {en: "That dengue is spread by mosquitoes", bn: "ডেঙ্গু মশার মাধ্যমে ছড়ায়"}, why: {en: "Well known. Her report's numbers are what it can't know.", bn: "সবার জানা। তার রিপোর্টের সংখ্যাগুলোই সে জানে না।"}},
        {k: "no", t: {en: "What a rhyme is", bn: "ছন্দ কাকে বলে"}, why: {en: "No need.", bn: "দরকার নেই।"}}
      ],
      good: {en: "You spent your words on what only you know. That's where every good ask gets its power.", bn: "আপনি শব্দ খরচ করলেন শুধু সেসব জিনিসে যা আপনিই জানেন। প্রতিটা ভালো প্রম্পটের জোর এখান থেকেই আসে।"},
      miss: {en: "You left out something only the person knew, and that's exactly where the AI will guess.", bn: "শুধু ওই মানুষটাই জানেন এমন কিছু বাদ পড়ল, আর AI ঠিক সেখানেই আন্দাজ করবে।"},
      over: {en: "You'd spend words explaining general knowledge. It does no harm, but it crowds out what matters.", bn: "সবার জানা জিনিস বোঝাতে শব্দ খরচ করলেন। ক্ষতি নেই, তবে জরুরি কথার জায়গা কমে যায়।"},
      learnH: {en: "The rule for every field", bn: "সব ফিল্ডের জন্য একটাই নিয়ম"},
      learn: [
        {en: "AI knows a lot about the world and nothing about your situation. Tell it your situation.", bn: "দুনিয়া নিয়ে AI অনেক জানে, আপনার অবস্থা নিয়ে কিছুই না। আপনার অবস্থাটা বলে দিন।"}
      ]
    },
    {
      type: "outcome",
      h: {en: "How the five tasks went", bn: "পাঁচটা কাজ কেমন হলো"},
      p: {en: "This is what your choices led to.", bn: "আপনার সিদ্ধান্তগুলোর ফল এই।"},
      events: [
        {when: {en: "Rina", bn: "রিনা"}, choice: "work", good: ["facts"], texts: {
          apology: {en: "The buyer held the factory to air freight it had never offered.", bn: "যে এয়ার শিপমেন্টের অফার ফ্যাক্টরি কখনো দেয়নি, বায়ার সেটাই দাবি করলেন।"},
          tone: {en: "A day of back-and-forth emails before the buyer had the facts.", bn: "বায়ার আসল তথ্য পাওয়ার আগে এক দিন ধরে ইমেইল চালাচালি।"},
          facts: {en: "The buyer agreed to the new date the same afternoon.", bn: "সেদিন বিকেলেই বায়ার নতুন তারিখে রাজি হলেন।"},
          translate: {en: "\"We guarantee\" became a problem when the next delay came.", bn: "পরের বার দেরি হওয়ার সময় \"আমরা নিশ্চিত করছি\" কথাটাই ঝামেলা হয়ে দাঁড়াল।"}
        }},
        {when: {en: "Sakib", bn: "সাকিব"}, choice: "study", good: ["tutor"], texts: {
          copy: {en: "Full marks on homework, 6 out of 25 on the test.", bn: "বাড়ির কাজে ফুল মার্কস, টেস্টে ২৫-এ ৬।"},
          trick: {en: "He got the questions of one type right and left the rest.", bn: "এক টাইপের প্রশ্ন পারল, বাকিগুলো ছেড়ে এল।"},
          explain: {en: "He remembered the idea but froze on the numbers.", bn: "আইডিয়াটা মনে ছিল, কিন্তু সংখ্যা বসাতে গিয়ে আটকে গেল।"},
          tutor: {en: "He solved four of the five problems on his own.", bn: "পাঁচটার মধ্যে চারটা অঙ্ক নিজেই করল।"}
        }},
        {when: {en: "Dr. Nafisa", bn: "ডা. নাফিসা"}, choice: "research", good: ["pages"], texts: {
          trust: {en: "A 2023 number was quoted in the news as 2024's.", bn: "২০২৩-এর একটা সংখ্যা খবরে ২০২৪-এর বলে ছাপা হলো।"},
          bullets: {en: "A neat page with the same wrong number in it.", bn: "গোছানো এক পাতা, সেই একই ভুল সংখ্যাসহ।"},
          second: {en: "She caught one error. Both AIs missed the other.", bn: "একটা ভুল ধরলেন। অন্যটা দুই AI-ই এড়িয়ে গেল।"},
          pages: {en: "Every number in her summary matched the report.", bn: "সামারির প্রতিটা সংখ্যা রিপোর্টের সাথে মিলল।"}
        }},
        {when: {en: "Tuhin", bn: "তুহিন"}, choice: "creative", good: ["partner"], texts: {
          copy: {en: "The band took the song down after a week of comments.", bn: "এক সপ্তাহের কমেন্টের পর ব্যান্ড গানটা সরিয়ে নিল।"},
          all: {en: "Listeners said it sounded like every other song.", bn: "শ্রোতারা বললেন, আর দশটা গানের মতোই শোনায়।"},
          partner: {en: "Their best-received song so far. The lyrics are theirs.", bn: "এখন পর্যন্ত তাদের সবচেয়ে প্রশংসা পাওয়া গান। কথাগুলো তাদের নিজেদের।"},
          check: {en: "No copied lines found, but the band didn't feel it was theirs.", bn: "কপি করা লাইন পাওয়া গেল না, তবে ব্যান্ডের মনে হলো গানটা তাদের না।"}
        }},
        {when: {en: "Rahela khala", bn: "রাহেলা খালা"}, choice: "life", good: ["explain"], texts: {
          stop: {en: "Her son found out and called the doctor that night.", bn: "তার ছেলে জানতে পেরে সেই রাতেই ডাক্তারকে ফোন করলেন।"},
          general: {en: "She still didn't know what to ask, so she didn't ask.", bn: "কী জিজ্ঞেস করবেন বুঝতে পারেননি, তাই করেননি।"},
          explain: {en: "She takes the new tablet the right way and knows what to watch for.", bn: "নতুন ট্যাবলেট ঠিকমতো খান, আর জানেন কী কী খেয়াল রাখতে হবে।"},
          forum: {en: "She delayed starting the medicine for a week out of fear.", bn: "ভয়ে এক সপ্তাহ ওষুধ শুরু করতেই দেরি করলেন।"}
        }}
      ],
      trust: {h: {en: "The workshop group's confidence using AI in their own lives", bn: "নিজের জীবনে AI ব্যবহার নিয়ে ওয়ার্কশপের সবার কনফিডেন্স"}, l: [
        {en: "Low. Most of them think AI is either magic or useless.", bn: "কম। বেশিরভাগই ভাবেন AI হয় জাদু, নয়তো একেবারে অকেজো।"},
        {en: "Fair. They use it, carefully, for some tasks.", bn: "মোটামুটি। কিছু কাজে সাবধানে ব্যবহার করেন।"},
        {en: "High. Each of them leaves with one way of asking they'll use tomorrow.", bn: "বেশি। প্রত্যেকে এমন একটা প্রম্পট করার ধরন নিয়ে বাড়ি যান, যা কালই কাজে লাগাবেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Tell the AI your situation; it already knows the general facts.", bn: "AI-কে আপনার অবস্থাটা বলুন; সাধারণ তথ্য সে আগে থেকেই জানে।"},
    {en: "At work, say what it must not promise. In study, make it ask you questions.", bn: "অফিসের কাজে বলে দিন কোন কথা দেবে না। পড়াশোনায় তাকে দিয়ে নিজেকে প্রশ্ন করান।"},
    {en: "In research, ask for the trail back to the source. In creative work, keep your own voice.", bn: "রিসার্চে মূল সোর্সে ফেরার পথ চেয়ে নিন। ক্রিয়েটিভ কাজে নিজের গলা ধরে রাখুন।"},
    {en: "For health, law and money, use AI to understand and prepare questions, then ask a professional.", bn: "স্বাস্থ্য, আইন আর টাকার ব্যাপারে AI দিয়ে বুঝুন আর প্রশ্ন সাজান, তারপর এক্সপার্টকে জিজ্ঞেস করুন।"}
  ],
  tryIt: {en: "Pick one real task from your field this week. Write down the two or three things only you know about it, put them in your ask, and compare the result with a one-line ask.",
          bn: "এ সপ্তাহে নিজের ফিল্ডের একটা আসল কাজ বেছে নিন। এটা নিয়ে শুধু আপনিই জানেন এমন দুই-তিনটা জিনিস লিখুন, প্রম্পটে সেগুলো দিন, আর এক লাইনের প্রম্পটের রেজাল্টের সাথে তুলনা করুন।"},
  discuss: [
    {en: "Which case was closest to your own work, and what would you ask differently now?", bn: "কোন কেসটা আপনার কাজের সবচেয়ে কাছাকাছি, আর এখন কী আলাদাভাবে জিজ্ঞেস করবেন?"},
    {en: "Where in your field would an AI mistake be most costly?", bn: "আপনার ফিল্ডে AI-এর ভুল কোথায় সবচেয়ে বেশি দামি হবে?"},
    {en: "When should you tell people you used AI?", bn: "কখন মানুষকে জানানো উচিত যে আপনি AI ব্যবহার করেছেন?"}
  ],
  links: [
    {n: "Khan Academy: Khanmigo", u: "https://khanmigo.ai/", d: {en: "An AI tutor designed to guide, not give answers.", bn: "এমন AI টিউটর, যে উত্তর না বলে পথ দেখায়।"}},
    {n: "Google Scholar", u: "https://scholar.google.com/", d: {en: "Check research sources yourself.", bn: "রিসার্চের সোর্স নিজে যাচাই করুন।"}},
    {n: "MedlinePlus: drug information", u: "https://medlineplus.gov/druginformation.html", d: {en: "Plain-language medicine information from the US National Library of Medicine.", bn: "মার্কিন ন্যাশনাল লাইব্রেরি অব মেডিসিনের সহজ ভাষায় ওষুধের তথ্য।"}},
    {n: "YouTube: disclosing altered or synthetic content", u: "https://support.google.com/youtube/answer/14328491", d: {en: "When YouTube asks creators to label AI-made content.", bn: "কখন YouTube ক্রিয়েটরদের AI দিয়ে বানানো কনটেন্টে লেবেল দিতে বলে।"}}
  ]
};
