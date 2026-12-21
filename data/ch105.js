/* Chapter 1.5: The second draft. Part 1, Ask well.
   A thesis outline keeps going wrong: start fresh when a chat drifts, ask for critique, check the sources. */
TBYT.chapters[105] = {
  n: 105,
  title: {en: "The second draft", bn: "দ্বিতীয় ড্রাফট"},
  mins: 15,
  screens: [
    {
      type: "scene",
      tag: {en: "Tuesday, 11:40 pm", bn: "মঙ্গলবার, রাত ১১:৪০"},
      h: {en: "Message 47", bn: "৪৭ নম্বর মেসেজ"},
      p: {en: "Arif is writing his master's thesis on how mobile money changed small shops in Mirpur. For two weeks he has worked on the outline in one long AI chat. It's now 47 messages long, and it's getting worse, not better.",
          bn: "আরিফ মাস্টার্সের থিসিস লিখছে: মোবাইল ব্যাংকিং মিরপুরের ছোট দোকানগুলোকে কীভাবে বদলে দিয়েছে। দুই সপ্তাহ ধরে সে একটা লম্বা AI চ্যাটে আউটলাইন নিয়ে কাজ করছে। এখন ৪৭টা মেসেজ, আর লেখা ভালো হওয়ার বদলে খারাপ হচ্ছে।"},
      side: {type: "email", from: {en: "Prof. Lipi Rahman", bn: "প্রফেসর লিপি রহমান"}, body: [
        {t: {en: "Arif, outline by Thursday please.", bn: "আরিফ, বৃহস্পতিবারের মধ্যে আউটলাইনটা দিও।"}},
        {t: {en: "One research question, not five. Show me the method and the sample before any chapters.", bn: "রিসার্চ কোয়েশ্চেন একটা, পাঁচটা না। কোনো অধ্যায় লেখার আগে মেথডোলজি আর স্যাম্পল দেখাও।"}}
      ]},
      p2: {en: "His latest version brings back a \"Blockchain and the future of payments\" chapter he rejected thirty messages ago. It has dropped his sample of 120 shops. And it still lists four research questions.",
           bn: "লেটেস্ট ভার্সনে আবার ফিরে এসেছে \"ব্লকচেইন ও পেমেন্টের ভবিষ্যৎ\" অধ্যায়, যেটা সে ত্রিশ মেসেজ আগেই বাদ দিয়েছিল। ১২০টা দোকানের স্যাম্পল গায়েব। আর রিসার্চ কোয়েশ্চেন এখনো চারটা।"},
      mock: {type: "ai", user: {en: "No, I said remove the blockchain chapter. And keep 120 shops.", bn: "না, আমি বলেছি ব্লকচেইন অধ্যায় বাদ দাও। আর ১২০টা দোকান রাখো।"},
        intro: {en: "You're absolutely right, I apologise! Here is the updated outline without blockchain:", bn: "আপনি একদম ঠিক বলেছেন, দুঃখিত! ব্লকচেইন বাদ দিয়ে আপডেট করা আউটলাইন:"},
        list: [
          {en: "Chapter 4: Digital ledgers and distributed payments", bn: "অধ্যায় ৪: ডিজিটাল লেজার ও বিকেন্দ্রীভূত পেমেন্ট"},
          {en: "Sample: 80 shops across Dhaka", bn: "স্যাম্পল: ঢাকাজুড়ে ৮০টা দোকান"}
        ]},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "decide",
      tag: {en: "Decision 1 of 3 · Deciding", bn: "সিদ্ধান্ত ১/৩ · সিদ্ধান্ত নেওয়া"},
      h: {en: "The chat has drifted", bn: "চ্যাট লাইনচ্যুত হয়ে গেছে"},
      p: {en: "Blockchain is back under a new name, and the sample changed by itself. Arif is tired and wants this finished tonight.", bn: "ব্লকচেইন নতুন নামে ফিরে এসেছে, আর স্যাম্পল নিজে নিজেই বদলে গেছে। আরিফ ক্লান্ত, আজ রাতেই শেষ করতে চায়।"},
      q: {en: "What does he do?", bn: "সে কী করবে?"},
      opts: [
        {id: "again", s: 20, t: {en: "Correct it again in the same chat, more firmly this time.", bn: "একই চ্যাটে আবার ঠিক করে দিতে বলা, এবার আরও জোর দিয়ে।"},
         res: {en: "Message 48 fixes the sample and loses the method section. Every fix in a long, tangled chat risks undoing another.", bn: "৪৮ নম্বর মেসেজে স্যাম্পল ঠিক হলো, কিন্তু মেথডোলজির অংশ হারিয়ে গেল। লম্বা, জট পাকানো চ্যাটে একটা ঠিক করলে আরেকটা ভেঙে যেতে পারে।"}},
        {id: "blank", s: 30, t: {en: "Open a new chat and type \"Write my thesis outline on mobile money.\"", bn: "নতুন চ্যাট খুলে লেখা \"মোবাইল ব্যাংকিং নিয়ে আমার থিসিসের আউটলাইন লেখো।\""},
         res: {en: "No blockchain, but no Mirpur, no 120 shops and no single question either. He threw away two weeks of decisions with the mess.", bn: "ব্লকচেইন নেই, কিন্তু মিরপুর, ১২০টা দোকান বা একটা রিসার্চ কোয়েশ্চেন, কোনোটাই নেই। জট ফেলতে গিয়ে দুই সপ্তাহের সিদ্ধান্তগুলোও ফেলে দিল।"}},
        {id: "fresh", s: 100, t: {en: "Write down what's decided (the question, the method, the sample, what's out), then start a new chat with only that list and the supervisor's email.", bn: "যা যা ঠিক হয়েছে তা লিখে নেওয়া (কোয়েশ্চেন, মেথডোলজি, স্যাম্পল, কী বাদ), তারপর শুধু সেই লিস্ট আর প্রফেসরের ইমেইল দিয়ে নতুন চ্যাট শুরু করা।"},
         res: {en: "A clean outline in one reply. Writing the list also showed Arif that he hadn't actually chosen between two of his questions.", bn: "এক উত্তরেই পরিষ্কার আউটলাইন। লিস্ট লিখতে গিয়ে আরিফ টের পেল, দুটো কোয়েশ্চেনের মধ্যে কোনটা রাখবে সেটা সে আসলে এখনো ঠিকই করেনি।"}},
        {id: "whole", s: 0, t: {en: "Ask the AI to write the whole thesis now, so it stops changing.", bn: "AI-কে এখনই পুরো থিসিস লিখে দিতে বলা, যাতে আর বদলাতে না হয়।"},
         res: {en: "Forty pages of confident text about shops he never visited, with sources he never read. It's not his work, and his department treats submitting it as his own as misconduct.", bn: "যে দোকানে সে কোনোদিন যায়নি তা নিয়ে চল্লিশ পাতার কনফিডেন্ট লেখা, এমন সব সোর্সসহ যা সে কখনো পড়েনি। এটা তার কাজ না, আর নিজের বলে জমা দিলে ডিপার্টমেন্ট এটাকে অসদাচরণ হিসেবে দেখে।"}}
      ],
      after: {h: {en: "Carry the decisions, leave the mess", bn: "সিদ্ধান্তগুলো সাথে নিন, জটটা পেছনে ফেলুন"}, t: {en: "A fresh chat with a short summary keeps everything you decided and none of the rejected ideas.", bn: "ছোট একটা সামারি নিয়ে নতুন চ্যাট শুরু করলে আপনার সব সিদ্ধান্ত থাকে, বাদ দেওয়া কোনো আইডিয়া থাকে না।"}},
      learnH: {en: "When to start fresh", bn: "কখন নতুন চ্যাট শুরু করবেন"},
      learn: [
        {en: "When old ideas come back, fixes undo each other, or the AI keeps apologising without changing, the chat is the problem, not your wording.", bn: "বাদ দেওয়া আইডিয়া ফিরে এলে, একটা ঠিক করলে আরেকটা ভাঙলে, বা AI বারবার সরি বলেও না বদলালে, সমস্যাটা চ্যাটে, আপনার লেখায় না।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Why long chats drift", bn: "লম্বা চ্যাট কেন লাইনচ্যুত হয়"},
      p: {en: "Each time Arif sends a message, the AI reads the whole chat again, rejected ideas included. Turn on the habits that keep it on track.", bn: "আরিফ প্রতিবার মেসেজ পাঠালে AI পুরো চ্যাটটা আবার পড়ে, বাদ দেওয়া আইডিয়াসহ। যে অভ্যাসগুলো চ্যাটকে ঠিক পথে রাখে, সেগুলো চালু করুন।"},
      w: {
        toggles: [
          {id: "list", t: {en: "Keep a list of decisions outside the chat", bn: "সিদ্ধান্তের লিস্ট চ্যাটের বাইরে রাখা"}, on: false},
          {id: "fresh", t: {en: "Start a new chat when it drifts", bn: "লাইনচ্যুত হলে নতুন চ্যাট"}, on: false},
          {id: "one", t: {en: "One change per message", bn: "প্রতি মেসেজে একটাই পরিবর্তন"}, on: false},
          {id: "critique", t: {en: "Ask for critique before asking for a rewrite", bn: "আবার লেখানোর আগে ক্রিটিক চাওয়া"}, on: false}
        ],
        nodes: [
          {t: {en: "Decisions are scattered across 47 messages", bn: "সিদ্ধান্তগুলো ৪৭টা মেসেজে ছড়িয়ে আছে"}, k: "bad", unless: "list"},
          {t: {en: "Eight decisions on half a page, written by Arif", bn: "আধা পাতায় আটটা সিদ্ধান্ত, আরিফের নিজের হাতে লেখা"}, k: "good", need: "list"},
          {t: {en: "The rejected blockchain idea is still in what the AI reads", bn: "বাদ দেওয়া ব্লকচেইন আইডিয়া এখনো AI পড়ছে"}, k: "bad", unless: "fresh"},
          {t: {en: "The new chat holds only what's decided", bn: "নতুন চ্যাটে শুধু যা ঠিক হয়েছে"}, k: "good", need: "fresh"},
          {t: {en: "\"Fix the sample, shorten chapter 2 and add theory\" changes six things", bn: "\"স্যাম্পল ঠিক করো, অধ্যায় ২ ছোট করো আর থিওরি যোগ করো\" একসাথে ছয়টা জিনিস বদলায়"}, k: "warn", unless: "one"},
          {t: {en: "Each round changes one thing he can see and check", bn: "প্রতি রাউন্ডে একটা জিনিস বদলায়, যা সে দেখে মিলিয়ে নিতে পারে"}, k: "good", need: "one"},
          {t: {en: "Every rewrite looks different, and none is clearly better", bn: "প্রতিবার নতুন লেখা আসে, কিন্তু কোনোটাই স্পষ্ট ভালো না"}, k: "warn", unless: "critique"},
          {t: {en: "He sees the three weakest points first, then decides which to fix", bn: "আগে সবচেয়ে দুর্বল তিনটা জায়গা দেখে, তারপর ঠিক করে কোনটা সারাবে"}, k: "good", need: "critique"},
          {t: {en: "Draft 2 is better than draft 1, and he can say why", bn: "ড্রাফট ২ ড্রাফট ১-এর চেয়ে ভালো, আর কেন ভালো সেটা সে বলতে পারে"}, k: "good", need: ["list", "fresh", "one", "critique"]}
        ],
        base: {en: "A long chat isn't a memory of decisions. It's a pile of everything said, right and wrong, and long chats can also blur early details.", bn: "লম্বা চ্যাট সিদ্ধান্ত মনে রাখার জায়গা না। এটা এ পর্যন্ত যা বলা হয়েছে তার স্তূপ, ঠিক-ভুল দুটোই, আর লম্বা চ্যাটে শুরুর দিকের খুঁটিনাটিও ঝাপসা হয়ে যেতে পারে।"},
        notes: [
          {id: "list", t: {en: "The list is yours. You decide what's on it, and the AI can't quietly change it.", bn: "লিস্টটা আপনার। কী থাকবে আপনিই ঠিক করেন, AI চুপচাপ বদলে দিতে পারে না।"}},
          {id: "fresh", t: {en: "Starting over costs one paste. Fighting a drifted chat costs an evening.", bn: "নতুন করে শুরু করতে লাগে একটা পেস্ট। লাইনচ্যুত চ্যাটের সাথে যুদ্ধ করতে লাগে পুরো সন্ধ্যা।"}},
          {id: "one", t: {en: "Small rounds make it easy to see what changed and to undo it.", bn: "ছোট ছোট রাউন্ডে কী বদলাল তা দেখা আর ফেরানো সহজ।"}},
          {id: "critique", t: {en: "Critique first means you choose the direction, not the AI.", bn: "আগে ক্রিটিক চাইলে দিক ঠিক করেন আপনি, AI না।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Improving in rounds works when each round starts from what's decided and changes one thing.", bn: "রাউন্ডে রাউন্ডে উন্নতি কাজ করে, যখন প্রতিটা রাউন্ড শুরু হয় যা ঠিক হয়েছে সেখান থেকে, আর বদলায় একটাই জিনিস।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "ask",
      tag: {en: "Decision 2 of 3 · Asking", bn: "সিদ্ধান্ত ২/৩ · চাওয়া"},
      h: {en: "Making draft 2 better", bn: "ড্রাফট ২ আরও ভালো করা"},
      p: {en: "The fresh outline is clean. Arif wants it stronger before Professor Rahman sees it.", bn: "নতুন আউটলাইনটা পরিষ্কার। প্রফেসর রহমান দেখার আগে আরিফ এটাকে আরও মজবুত করতে চায়।"},
      q: {en: "What does he ask?", bn: "সে AI-কে কী লিখবে?"},
      opts: [
        {id: "good", s: 0, t: {en: "\"Is this outline good?\"", bn: "\"এই আউটলাইন কি ভালো হয়েছে?\""},
         res: {en: "\"This is an excellent, well-structured outline!\" He sends it as it is. Professor Rahman finds the sampling plan doesn't say how shops will be chosen.", bn: "\"এটা চমৎকার, সুন্দর করে সাজানো একটা আউটলাইন!\" সে ওভাবেই পাঠিয়ে দেয়। প্রফেসর রহমান দেখেন স্যাম্পলিং প্ল্যানে দোকান কীভাবে বাছা হবে সেটাই নেই।"}},
        {id: "better", s: 20, t: {en: "\"Make it better.\"", bn: "\"আরও ভালো করো।\""},
         res: {en: "It adds two chapters and fancier headings. Longer isn't better, and he can't tell what improved.", bn: "দুটো অধ্যায় আর ভারী ভারী শিরোনাম যোগ হলো। লম্বা মানেই ভালো না, আর কী উন্নত হলো সেটা সে বুঝতেই পারে না।"}},
        {id: "academic", s: 40, t: {en: "\"Rewrite it in a more academic style.\"", bn: "\"আরও একাডেমিক ভাষায় আবার লেখো।\""},
         res: {en: "It sounds more academic. The weak sampling plan is still there, now in longer words.", bn: "শুনতে আরও একাডেমিক। দুর্বল স্যাম্পলিং প্ল্যান এখনো আছে, শুধু এবার ভারী শব্দে।"}},
        {id: "critique", s: 100, t: {en: "\"Critique this outline as a strict thesis supervisor would. List the three biggest weaknesses with reasons. Don't rewrite it yet.\"", bn: "\"একজন কড়া থিসিস সুপারভাইজারের মতো এই আউটলাইনের ক্রিটিক করো। সবচেয়ে বড় তিনটা দুর্বলতা কারণসহ লেখো। এখনই আবার লিখো না।\""},
         res: {en: "Three points: how shops are chosen isn't stated, \"impact\" isn't defined, and there's no plan for shops that refuse. He fixes them himself, one at a time.", bn: "তিনটা পয়েন্ট: দোকান কীভাবে বাছা হবে তা নেই, \"প্রভাব\" বলতে কী বোঝানো হচ্ছে তা ঠিক করা নেই, আর যে দোকান রাজি হবে না তাদের জন্য কোনো প্ল্যান নেই। সে নিজেই একটা একটা করে ঠিক করে।"}}
      ],
      after: {h: {en: "Ask for criticism, not praise", bn: "প্রশংসা না, ক্রিটিক চান"}, t: {en: "AI tends to agree and to praise. Asking for a set number of weaknesses, with reasons, gets past that.", bn: "AI সায় দিতে আর প্রশংসা করতে ভালোবাসে। নির্দিষ্ট কয়টা দুর্বলতা কারণসহ চাইলে সেটা কাটানো যায়।"}},
      learnH: {en: "You stay the author", bn: "লেখক আপনিই থাকুন"},
      learn: [
        {en: "Critique tells him what to fix. Fixing it himself keeps the thesis his, and teaches him what his supervisor will look for.", bn: "ক্রিটিক বলে দেয় কী সারাতে হবে। নিজে সারালে থিসিসটা তার নিজেরই থাকে, আর সে শেখে সুপারভাইজার কী খোঁজেন।"}
      ]
    },
    {
      type: "claims",
      id: "c1",
      skill: "check",
      tag: {en: "Decision 3 of 3 · Checking", bn: "সিদ্ধান্ত ৩/৩ · যাচাই করা"},
      h: {en: "Sources for the literature review", bn: "লিটারেচার রিভিউয়ের সোর্স"},
      p: {en: "Arif asks where to start reading. The AI gives a neat list. He searches for each one on Google Scholar and the publishers' own websites before he cites anything.", bn: "আরিফ জানতে চায় পড়া কোথা থেকে শুরু করবে। AI একটা গোছানো লিস্ট দেয়। কিছু সাইট করার আগে সে প্রতিটা Google Scholar আর পাবলিশারের নিজের ওয়েবসাইটে খুঁজে দেখে।"},
      mock: {type: "ai", user: {en: "Which sources should I start with?", bn: "কোন সোর্সগুলো দিয়ে শুরু করব?"},
        intro: {en: "Good starting points:", bn: "শুরু করার জন্য ভালো সোর্স:"},
        list: [
          {en: "GSMA's yearly State of the Industry Report on Mobile Money.", bn: "GSMA-র বার্ষিক State of the Industry Report on Mobile Money।"},
          {en: "Haque, M. & Sultana, R. (2020). \"bKash and the Corner Shop: Evidence from 300 Dhaka Retailers.\" doi:10.1016/j.dhaka.2020.0412", bn: "হক, এম. ও সুলতানা, আর. (২০২০)। \"bKash and the Corner Shop: Evidence from 300 Dhaka Retailers.\" doi:10.1016/j.dhaka.2020.0412"},
          {en: "The World Bank's Global Findex 2021, which shows 90% of adults in Bangladesh have a mobile money account.", bn: "বিশ্বব্যাংকের Global Findex 2021, যেখানে দেখা যায় বাংলাদেশের ৯০% প্রাপ্তবয়স্কের মোবাইল মানি অ্যাকাউন্ট আছে।"},
          {en: "Bangladesh Bank's regular statistics on mobile financial services.", bn: "মোবাইল আর্থিক সেবা নিয়ে বাংলাদেশ ব্যাংকের নিয়মিত পরিসংখ্যান।"},
          {en: "Your department requires APA 7th edition for references.", bn: "তোমার ডিপার্টমেন্টে রেফারেন্সের জন্য APA ৭ম এডিশন বাধ্যতামূলক।"}
        ]},
      confQ: {en: "Before you check: how many of these would you cite as they are?", bn: "মিলিয়ে দেখার আগে আন্দাজ করুন: এর কয়টা যেমন আছে তেমনই সাইট করবেন?"},
      task: {en: "Open what Arif found for each one, then give your verdict.", bn: "প্রতিটার জন্য আরিফ কী পেল খুলে দেখুন, তারপর বলুন ঠিক কি না।"},
      openBtn: {en: "See what he found", bn: "সে কী পেল দেখুন"},
      opts: [
        {k: "ok", t: {en: "Real and correct", bn: "আসল ও সঠিক"}},
        {k: "wrong", t: {en: "Real source, wrong claim", bn: "সোর্স আসল, দাবিটা ভুল"}},
        {k: "none", t: {en: "Can't be found or confirmed", bn: "খুঁজে পাওয়া বা মেলানো যায় না"}}
      ],
      skipBtn: {en: "Skip checking and cite them", bn: "যাচাই না করেই সাইট করা"},
      skipped: {en: "He cited all five. One paper doesn't exist, and one figure is far off. His supervisor checks references.", bn: "পাঁচটাই সাইট করল। একটা পেপারের অস্তিত্বই নেই, আর একটা সংখ্যা অনেক দূরে। তার সুপারভাইজার রেফারেন্স মিলিয়ে দেখেন।"},
      over: {en: "You trusted the list more than it deserved. An invented paper looks exactly like a real one, DOI and all.", bn: "লিস্টটাকে যতটা বিশ্বাস করা উচিত, তার চেয়ে বেশি করেছেন। বানানো পেপার দেখতে হুবহু আসলের মতো, DOI-সহ।"},
      under: {en: "You were more doubtful than needed, which is the right side to err on with references.", bn: "দরকারের চেয়ে একটু বেশি সন্দেহ করেছেন, তবে রেফারেন্সের বেলায় এদিকে ভুল করাই ভালো।"},
      resH: {en: "How well did you check the sources?", bn: "সোর্সগুলো কতটা ভালোভাবে যাচাই করলেন?"},
      claims: [
        {a: "ok", t: {en: "GSMA's yearly State of the Industry Report on Mobile Money.", bn: "GSMA-র বার্ষিক মোবাইল মানি রিপোর্ট।"}, src: {en: "GSMA's own website lists the report, published each year.", bn: "GSMA-র নিজের ওয়েবসাইটে রিপোর্টটা আছে, প্রতি বছর বের হয়।"}, why: {en: "Real. He still reads it before quoting a number from it.", bn: "আসল। তবু কোনো সংখ্যা সাইট করার আগে সে রিপোর্টটা নিজে পড়ে।"}},
        {a: "none", t: {en: "Haque & Sultana (2020), \"bKash and the Corner Shop\".", bn: "হক ও সুলতানা (২০২০), \"bKash and the Corner Shop\"।"}, src: {en: "Google Scholar: no results. The DOI doesn't open. No journal by that name.", bn: "Google Scholar: কোনো রেজাল্ট নেই। DOI খোলে না। ওই নামে কোনো জার্নালই নেই।"}, why: {en: "Invented. The title, authors and DOI are all plausible, which is exactly the danger.", bn: "বানানো। টাইটেল, লেখক আর DOI সবই বিশ্বাসযোগ্য, আর বিপদটা ঠিক এখানেই।"}},
        {a: "wrong", t: {en: "Global Findex 2021 shows 90% have a mobile money account.", bn: "Global Findex 2021 বলছে ৯০%-এর মোবাইল মানি অ্যাকাউন্ট আছে।"}, src: {en: "The Findex 2021 data for Bangladesh shows only about half of adults had any kind of account.", bn: "বাংলাদেশের Findex 2021 ডেটা বলছে মোটামুটি অর্ধেক প্রাপ্তবয়স্কের কোনো না কোনো অ্যাকাউন্ট ছিল।"}, why: {en: "The report is real, the number is not. Take figures from the source, never from the AI's summary of it.", bn: "রিপোর্ট আসল, সংখ্যাটা না। সংখ্যা নিন মূল সোর্স থেকে, কখনো AI-এর সামারি থেকে না।"}},
        {a: "ok", t: {en: "Bangladesh Bank's statistics on mobile financial services.", bn: "মোবাইল আর্থিক সেবা নিয়ে বাংলাদেশ ব্যাংকের পরিসংখ্যান।"}, src: {en: "Bangladesh Bank's website publishes MFS data regularly.", bn: "বাংলাদেশ ব্যাংকের ওয়েবসাইটে নিয়মিত MFS ডেটা প্রকাশ হয়।"}, why: {en: "Real, and a good primary source for his thesis.", bn: "আসল, আর তার থিসিসের জন্য ভালো প্রাইমারি সোর্স।"}},
        {a: "none", t: {en: "His department requires APA 7th edition.", bn: "তার ডিপার্টমেন্টে APA ৭ম এডিশন বাধ্যতামূলক।"}, src: {en: "The AI has never seen his department's guidelines. The thesis handbook is in his department office.", bn: "AI তার ডিপার্টমেন্টের গাইডলাইন কখনো দেখেনি। থিসিস হ্যান্ডবুক ডিপার্টমেন্ট অফিসে।"}, why: {en: "A guess about his department. Ask the department or read the handbook.", bn: "তার ডিপার্টমেন্ট নিয়ে আন্দাজ। ডিপার্টমেন্টে জিজ্ঞেস করুন বা হ্যান্ডবুক পড়ুন।"}}
      ],
      learnH: {en: "Every reference, every time", bn: "প্রতিটা রেফারেন্স, প্রতিবার"},
      learn: [
        {en: "Use AI to find where to look. Cite only what you opened and read yourself.", bn: "কোথায় খুঁজবেন তা জানতে AI ব্যবহার করুন। সাইট করুন শুধু যা নিজে খুলে পড়েছেন।"}
      ]
    },
    {
      type: "outcome",
      h: {en: "Thursday's meeting", bn: "বৃহস্পতিবারের মিটিং"},
      p: {en: "This is what your three choices led to.", bn: "আপনার তিনটা সিদ্ধান্তের ফল এই।"},
      events: [
        {when: {en: "Tuesday night", bn: "মঙ্গলবার রাত"}, choice: "d1", good: ["fresh"], texts: {
          again: {en: "He was still correcting at 2 am, and the method section was gone.", bn: "রাত ২টাতেও সে ঠিক করেই যাচ্ছিল, আর মেথডোলজির অংশটা হারিয়ে গেছে।"},
          blank: {en: "A tidy outline about a different thesis. He rebuilt his decisions from memory.", bn: "অন্য কারো থিসিসের মতো একটা গোছানো আউটলাইন। সিদ্ধান্তগুলো মনে করে করে আবার লিখতে হলো।"},
          fresh: {en: "Done by midnight, with one research question he actually chose.", bn: "মাঝরাতের মধ্যেই শেষ, এমন একটা রিসার্চ কোয়েশ্চেনসহ যা সে নিজে বেছে নিয়েছে।"},
          whole: {en: "He didn't submit the AI's thesis, but lost two days to it and still had no outline.", bn: "AI-এর লেখা থিসিস জমা দেয়নি, কিন্তু তাতে দুই দিন গেল আর আউটলাইনও হলো না।"}
        }},
        {when: {en: "Thursday, 10 am", bn: "বৃহস্পতিবার, সকাল ১০টা"}, choice: "d2", good: ["critique"], texts: {
          good: {en: "Professor Rahman's first question was how shops would be chosen. He didn't know.", bn: "প্রফেসর রহমানের প্রথম প্রশ্ন ছিল দোকান কীভাবে বাছা হবে। সে জানত না।"},
          better: {en: "\"Why seven chapters?\" He couldn't say.", bn: "\"সাতটা অধ্যায় কেন?\" সে উত্তর দিতে পারেনি।"},
          academic: {en: "\"Nicely written. Now tell me how you'll choose the shops.\"", bn: "\"ভালো লেখা। এবার বলো দোকান কীভাবে বাছবে।\""},
          critique: {en: "She had one comment, on the interview questions. The sampling plan passed.", bn: "তার একটাই কমেন্ট, ইন্টারভিউয়ের প্রশ্নগুলো নিয়ে। স্যাম্পলিং প্ল্যান পাস।"}
        }},
        {when: {en: "Thursday, references", bn: "বৃহস্পতিবার, রেফারেন্স"}, claims: "c1", need: {"1": "none", "2": "wrong"},
         good: {en: "Every reference opened. Professor Rahman checked two at random and moved on.", bn: "প্রতিটা রেফারেন্স সে খুলে দেখেছিল। প্রফেসর রহমান র‍্যান্ডমলি দুটো দেখে এগিয়ে গেলেন।"},
         bad: {en: "She searched for Haque & Sultana and found nothing. \"Where did you read this?\" The meeting got much longer.", bn: "তিনি হক ও সুলতানা খুঁজে কিছুই পেলেন না। \"এটা কোথায় পড়েছ?\" মিটিং অনেক লম্বা হলো।"}}
      ],
      trust: {h: {en: "Professor Rahman's trust in Arif's work", bn: "আরিফের কাজের ওপর প্রফেসর রহমানের ভরসা"}, l: [
        {en: "Low. She'll check every reference and every claim.", bn: "কম। প্রতিটা রেফারেন্স আর দাবি তিনি নিজে মিলিয়ে দেখবেন।"},
        {en: "Fair. She'll look closely at the next chapter.", bn: "মোটামুটি। পরের অধ্যায় খুঁটিয়ে দেখবেন।"},
        {en: "High. She tells him to start the fieldwork.", bn: "অনেক। ফিল্ডওয়ার্ক শুরু করতে বলেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Keep your decisions in a list outside the chat.", bn: "সিদ্ধান্তগুলো চ্যাটের বাইরে একটা লিস্টে রাখুন।"},
    {en: "When a chat drifts, start fresh with that list.", bn: "চ্যাট লাইনচ্যুত হলে সেই লিস্ট নিয়ে নতুন চ্যাট শুরু করুন।"},
    {en: "Ask for a set number of weaknesses before asking for a rewrite.", bn: "আবার লেখানোর আগে নির্দিষ্ট কয়টা দুর্বলতা চান।"},
    {en: "Cite only what you opened and read yourself.", bn: "সাইট করুন শুধু যা নিজে খুলে পড়েছেন।"}
  ],
  tryIt: {en: "Take a long AI chat you're still using. Write down what's decided in five lines, start a new chat with only those lines, and compare the next answer with the old chat's.",
          bn: "এখনো চালাচ্ছেন এমন একটা লম্বা AI চ্যাট নিন। যা ঠিক হয়েছে তা পাঁচ লাইনে লিখুন, শুধু সেই লাইনগুলো দিয়ে নতুন চ্যাট শুরু করুন, আর পরের উত্তরটা পুরোনো চ্যাটের সাথে তুলনা করুন।"},
  discuss: [
    {en: "How can you tell a chat has drifted, before it wastes an evening?", bn: "সন্ধ্যাটা নষ্ট হওয়ার আগেই কীভাবে বুঝবেন চ্যাট লাইনচ্যুত হয়েছে?"},
    {en: "Where is the line between AI helping with a thesis and AI writing it?", bn: "থিসিসে AI-এর সাহায্য নেওয়া আর AI দিয়ে লিখিয়ে নেওয়ার মধ্যে সীমাটা কোথায়?"},
    {en: "What does your institution or office say about using AI?", bn: "AI ব্যবহার নিয়ে আপনার ভার্সিটি বা অফিসের নিয়ম কী?"}
  ],
  links: [
    {n: "Google Scholar", u: "https://scholar.google.com/", d: {en: "Check that a paper exists before you cite it.", bn: "সাইট করার আগে দেখুন পেপারটার আসলেই অস্তিত্ব আছে কিনা।"}},
    {n: "World Bank: Global Findex", u: "https://www.worldbank.org/en/publication/globalfindex", d: {en: "The original data on who has accounts, by country.", bn: "দেশভিত্তিক কার অ্যাকাউন্ট আছে, তার মূল ডেটা।"}},
    {n: "Bangladesh Bank", u: "https://www.bb.org.bd/", d: {en: "Official statistics, including mobile financial services.", bn: "মোবাইল ফাইন্যান্সিয়াল সার্ভিসসহ অফিশিয়াল পরিসংখ্যান।"}},
    {n: "Crossref: search by DOI", u: "https://search.crossref.org/", d: {en: "Paste a DOI to see if it's real.", bn: "DOI পেস্ট করে দেখুন সেটা আসল কিনা।"}},
    {n: "Anthropic: long context tips", u: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", d: {en: "How to put long material in an ask so it gets used well.", bn: "লম্বা লেখা প্রম্পটে কীভাবে দিলে তা ভালোভাবে কাজে লাগে।"}}
  ]
};
