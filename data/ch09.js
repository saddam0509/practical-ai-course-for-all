/* Chapter 9: The thesis.
   Theme: invented references, unreliable AI detectors, research participants' data, owning your work.
   People, references and the university are made up. Mata v. Avianca and Liang et al. are real. */
TBYT.chapters[9] = {
  title: {en: "The thesis", bn: "থিসিস"},
  mins: 11,
  screens: [
    {
      type: "scene",
      tag: {en: "Thursday, 1:40 am, 3 days before submission", bn: "বৃহস্পতিবার, রাত ১:৪০, জমার ৩ দিন আগে"},
      h: {en: "Twelve perfect references", bn: "বারোটা নিখুঁত রেফারেন্স"},
      p: [
        {en: "Arif is a final-year business student. His thesis is about how small shops in Dhaka use mobile payments. The literature review is still empty.", bn: "আরিফ বিবিএ শেষ বর্ষের ছাত্র। তাঁর থিসিসের বিষয়: ঢাকার ছোট দোকানগুলো কীভাবে মোবাইল পেমেন্ট ব্যবহার করে। লিটারেচার রিভিউয়ের অংশটা এখনো ফাঁকা।"}
      ],
      mock: {type: "ai",
        user: {en: "Give me 12 academic references about mobile payment adoption by small shops in Bangladesh, with a one-line finding for each.", bn: "বাংলাদেশের ছোট দোকানে মোবাইল পেমেন্ট চালু হওয়া নিয়ে ১২টা একাডেমিক রেফারেন্স দাও, প্রতিটার মূল ফলাফল এক লাইনে।"},
        intro: {en: "Here are 12 peer-reviewed sources:", bn: "এই নিন ১২টা পিয়ার-রিভিউড সোর্স:"},
        list: [
          {en: "Rahman, M. & Karim, S. (2021). Journal of Emerging Market Finance, 20(3), 211–234. \"78% of small retailers adopted mobile payments after 2020.\"", bn: "Rahman, M. & Karim, S. (2021). Journal of Emerging Market Finance, 20(3), 211–234. \"২০২০-এর পর ৭৮% ছোট দোকানদার মোবাইল পেমেন্ট নেওয়া শুরু করেছেন।\""},
          {en: "Hossain, T. (2019). Asian Journal of Digital Commerce, 7(2), 45–61. \"Trust is the strongest predictor of adoption.\"", bn: "Hossain, T. (2019). Asian Journal of Digital Commerce, 7(2), 45–61. \"মোবাইল পেমেন্ট নেওয়ার পেছনে সবচেয়ে বড় কারণ আস্থা।\""},
          {en: "…and 10 more, all neatly formatted.", bn: "…আরও ১০টা, সব সুন্দর করে সাজানো।"}
        ],
        outro: {en: "Let me know if you'd like these in APA format.", bn: "APA ফরম্যাটে লাগলে বলবেন।"}},
      p2: {en: "Authors, journals, volume numbers, page numbers. It looks exactly like a real reference list.", bn: "লেখক, জার্নাল, ভলিউম নম্বর, পৃষ্ঠা নম্বর। দেখতে হুবহু আসল রেফারেন্স লিস্টের মতো।"},
      note: {en: "People, references and the university in this story are made up. The two real cases later are real.", bn: "গল্পের মানুষ, রেফারেন্স আর বিশ্ববিদ্যালয় কাল্পনিক। পরের দুটো ঘটনা সত্যি।"}
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Search for each reference", bn: "প্রতিটা রেফারেন্স খুঁজুন"},
      p: {en: "Arif checks five of them in the university library search and Google Scholar.", bn: "আরিফ এর মধ্যে পাঁচটা রেফারেন্স বিশ্ববিদ্যালয়ের লাইব্রেরি সার্চ আর Google Scholar-এ খুঁজে দেখেন।"},
      task: {en: "Open each search result. Is the reference real and saying this, real but saying something else, or not found at all?", bn: "প্রতিটা সার্চের ফলাফল খুলুন। রেফারেন্সটা কি আসল আর এটাই বলে, আসল কিন্তু অন্য কথা বলে, নাকি কোথাও নেই?"},
      openBtn: {en: "Search for it", bn: "খুঁজে দেখুন"},
      opts: [{k: "ok", t: {en: "Real, says this", bn: "আসল, এটাই বলে"}}, {k: "wrong", t: {en: "Real, says something else", bn: "আসল, অন্য কথা বলে"}}, {k: "none", t: {en: "Not found", bn: "পাওয়া যায়নি"}}],
      over: {en: "You trusted the list more than it deserved. Invented references look just as tidy as real ones.", bn: "লিস্টটাকে যতটা ভরসা করা উচিত, তার চেয়ে বেশি করেছেন। বানানো রেফারেন্সও আসলের মতোই গোছানো দেখায়।"},
      under: {en: "You were more doubtful than needed. Some were real. Checking tells you which ones you can keep.", bn: "দরকারের চেয়ে বেশি সন্দেহ করেছেন। কয়েকটা আসল ছিল। কোনগুলো রাখা যাবে, সেটা যাচাই করলেই বোঝা যায়।"},
      resH: {en: "What the search showed", bn: "সার্চে যা পাওয়া গেল"},
      claims: [
        {a: "none", t: {en: "Rahman & Karim (2021), \"78% of small retailers adopted mobile payments\"", bn: "Rahman আর Karim (২০২১), \"৭৮% ছোট দোকানদার মোবাইল পেমেন্ট নেওয়া শুরু করেছেন\""},
          src: {en: "No match in the library or Google Scholar. The journal exists, but volume 20 issue 3 has no such article.", bn: "লাইব্রেরি বা Google Scholar-এ কিছুই মেলেনি। জার্নালটা আছে, কিন্তু ভলিউম ২০, সংখ্যা ৩-এ এমন কোনো লেখা নেই।"},
          why: {en: "Invented. A real journal name makes a fake reference more convincing.", bn: "বানানো। আসল জার্নালের নাম থাকায় ভুয়া রেফারেন্সটা আরও বিশ্বাসযোগ্য লাগে।"}},
        {a: "wrong", t: {en: "Hossain (2019), \"Trust is the strongest predictor of adoption\"", bn: "Hossain (২০১৯), \"সবচেয়ে বড় কারণ আস্থা\""},
          src: {en: "Found. The abstract says: \"Transaction cost, not trust, was the strongest predictor.\"", bn: "পাওয়া গেছে। অ্যাবস্ট্রাক্টে লেখা: \"আস্থা না, লেনদেনের খরচই ছিল সবচেয়ে বড় কারণ।\""},
          why: {en: "Real paper, wrong finding. This is the hardest mistake to catch, because the reference checks out.", bn: "আসল লেখা, ভুল ফলাফল। এটাই ধরা সবচেয়ে কঠিন, কারণ রেফারেন্সটা তো মিলে যায়।"}},
        {a: "ok", t: {en: "Begum & Alam (2022), \"Shop owners worry about cash-out fees\"", bn: "Begum আর Alam (২০২২), \"দোকান মালিকরা ক্যাশ-আউট ফি নিয়ে চিন্তিত\""},
          src: {en: "Found, with full text. Section 4 reports exactly this.", bn: "পাওয়া গেছে, পুরো লেখাসহ। অংশ ৪-এ ঠিক এটাই আছে।"},
          why: {en: "Real and correct. Keep it, and cite the page you actually read.", bn: "আসল আর সঠিক। রাখুন, আর যে পৃষ্ঠাটা আসলে পড়েছেন সেটা উল্লেখ করুন।"}},
        {a: "none", t: {en: "Chowdhury, R. (2023), a PhD thesis from \"Dhaka School of Economics\"", bn: "Chowdhury, R. (২০২৩), \"ঢাকা স্কুল অফ ইকোনমিক্স\"-এর একটা পিএইচডি থিসিস"},
          src: {en: "No thesis by this name in any repository. The DOI link opens an unrelated chemistry paper.", bn: "কোনো আর্কাইভে এই নামে থিসিস নেই। DOI লিংকটা খুললে সম্পর্কহীন একটা কেমিস্ট্রির লেখা আসে।"},
          why: {en: "Invented. A DOI that works is not proof. Check that it opens the same paper.", bn: "বানানো। DOI লিংক কাজ করলেই সেটা প্রমাণ না। দেখুন সেটা একই লেখা খোলে কিনা।"}},
        {a: "ok", t: {en: "A 2020 World Bank report on digital payments", bn: "ডিজিটাল পেমেন্ট নিয়ে বিশ্বব্যাংকের ২০২০ সালের একটা রিপোর্ট"},
          src: {en: "Found on the publisher's own site. The figure Arif wants is in chapter 2.", bn: "প্রকাশকের নিজের সাইটেই পাওয়া গেছে। আরিফের দরকারি তথ্যটা অধ্যায় ২-এ আছে।"},
          why: {en: "Real and correct, found at the source itself.", bn: "আসল আর সঠিক, সরাসরি মূল সোর্সেই পাওয়া।"}}
      ],
      learnH: {en: "Why AI invents references", bn: "AI কেন রেফারেন্স বানায়"},
      learn: [
        {en: "A language model predicts what a reference usually looks like. It does not look anything up unless the tool searches.", bn: "ভাষা মডেল আন্দাজ করে একটা রেফারেন্স সাধারণত দেখতে কেমন হয়। টুলটা যদি সার্চ না করে, তাহলে সে আসলে কিছুই খুঁজে দেখে না।"},
        {en: "Even when the paper is real, read the part you cite. AI can match a real title to a finding it never had.", bn: "লেখাটা আসল হলেও যে অংশটা উল্লেখ করছেন, সেটা নিজে পড়ুন। AI আসল শিরোনামের সাথে এমন ফলাফল জুড়ে দিতে পারে যা লেখাটায় নেই।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Use AI to search better, not to cite for you", bn: "AI দিয়ে রেফারেন্স বানাবেন না, ভালো করে খোঁজার কাজে লাগান"},
      p: {en: "Arif starts again. Write a request that makes AI a research helper, not a reference factory.", bn: "আরিফ নতুন করে শুরু করেন। এমন একটা প্রম্পট লিখুন যাতে AI হয় গবেষণার সহকারী, রেফারেন্স বানানোর কারখানা না।"},
      weak: {en: "Weak: \"Give me 12 references.\"", bn: "দুর্বল প্রম্পট: \"১২টা রেফারেন্স দাও।\""},
      ph: {en: "Write the request here…", bn: "এখানে প্রম্পট লিখুন…"},
      resH: {en: "Your request, checked", bn: "আপনার প্রম্পট, যাচাই করে দেখা হলো"},
      parts: [
        {id: "topic", n: {en: "Exact topic", bn: "নির্দিষ্ট বিষয়"}, d: {en: "Names the topic, place or field clearly.", bn: "বিষয়, জায়গা বা ক্ষেত্রটা পরিষ্কার করে বলে।"}, re: "mobile pay|bkash|nagad|small shop|retail|bangladesh|dhaka|মোবাইল পেমেন্ট|বিকাশ|নগদ|দোকান|বাংলাদেশ|ঢাকা"},
        {id: "terms", n: {en: "Search terms", bn: "সার্চের শব্দ"}, d: {en: "Asks for keywords, authors or databases to search.", bn: "খোঁজার জন্য কিওয়ার্ড, লেখক বা ডেটাবেসের নাম চায়।"}, re: "keyword|search term|database|scholar|where to search|author|কিওয়ার্ড|সার্চের শব্দ|ডেটাবেস|স্কলার|কোথায় খুঁজ|লেখক"},
        {id: "noinv", n: {en: "No invented sources", bn: "সোর্স বানানো চলবে না"}, d: {en: "Tells it not to make up references.", bn: "রেফারেন্স বানিয়ে দিতে মানা করে।"}, re: "don'?t (make|invent)|do not (make|invent)|not (make|invent)|no (fake|invented|made)|real only|only real|বানাবে না|বানিও না|বানানো নয়|ভুয়া নয়|আসল ছাড়া"},
        {id: "unsure", n: {en: "Say when unsure", bn: "নিশ্চিত না হলে বলা"}, d: {en: "Asks it to say when it is not sure a source exists.", bn: "কোনো সোর্স আছে কিনা নিশ্চিত না হলে সেটা জানাতে বলে।"}, re: "unsure|not sure|uncertain|don'?t know|confiden|নিশ্চিত না|জানো না|অনিশ্চিত|সন্দেহ"},
        {id: "verify", n: {en: "You will verify", bn: "আপনি যাচাই করবেন"}, d: {en: "Says you will check every source yourself.", bn: "বলে দেয় যে প্রতিটা সোর্স আপনি নিজে যাচাই করবেন।"}, re: "verify|check|i will read|i'll read|myself|যাচাই|নিজে|পড়ে দেখব|খুঁজে দেখব"}
      ],
      strong: {en: "I'm writing a thesis on mobile payment use (bKash, Nagad) by small shops in Bangladesh. Don't give me a reference list and don't invent any sources. Instead: 1) suggest search terms and databases I should use; 2) name researchers or organisations known for this topic, and say clearly when you are not sure; 3) list the main debates I should look for. I will find and read every source myself.", bn: "আমি বাংলাদেশের ছোট দোকানে মোবাইল পেমেন্ট (বিকাশ, নগদ) ব্যবহার নিয়ে থিসিস লিখছি। রেফারেন্সের লিস্ট দেবে না, কোনো সোর্সও বানাবে না। বরং: ১) কোন কিওয়ার্ড আর কোন ডেটাবেসে খুঁজব সেটা বলো; ২) এই বিষয়ে পরিচিত গবেষক বা প্রতিষ্ঠানের নাম বলো, আর নিশ্চিত না হলে সেটা পরিষ্কার করে বলো; ৩) কোন কোন বিতর্ক খুঁজে দেখা উচিত সেটা বলো। প্রতিটা সোর্স আমি নিজে খুঁজে পড়ব।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "AI is good at maps (what to look for). Libraries are good at the territory (what exists).", bn: "কোথায় খুঁজবেন, সেই রাস্তা দেখাতে AI ভালো। কী আসলে আছে, সেটা দেখাতে ভালো লাইব্রেরি।"},
        {en: "Tools that search the web and show links are better, but still open every link.", bn: "যে টুল ওয়েবে খুঁজে লিংক দেখায় সেগুলো ভালো, তবু প্রতিটা লিংক নিজে খুলে দেখুন।"}
      ]
    },
    {
      type: "hood", anim: "detector",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Can a tool tell if AI wrote something?", bn: "কোনো টুল কি বলতে পারে লেখাটা AI-এর কিনা?"},
      p: {en: "Many \"AI detectors\" guess by how predictable the words are. Simple, common words look \"predictable\", and that is exactly how many people write in a second language. Play the example.", bn: "অনেক \"AI ডিটেক্টর\" শব্দগুলো কতটা অনুমান করা যায় সেটা দেখে আন্দাজ করে। সহজ, চলতি শব্দকে \"অনুমেয়\" ধরা হয়, আর ইংরেজি যাদের দ্বিতীয় ভাষা তারা অনেকেই ঠিক এভাবেই লেখেন। উদাহরণটা চালিয়ে দেখুন।"},
      w: {
        h: {en: "\"Chance this was written by AI\" (illustration)", bn: "\"এটা AI-এর লেখা হওয়ার সম্ভাবনা\" (উদাহরণ)"},
        rows: [
          {t: {en: "Essay by a native English speaker, no AI", bn: "ইংরেজি যাঁর মাতৃভাষা, তাঁর লেখা, AI ছাড়া"}, v: 8, tag: {en: "correct", bn: "সঠিক"}, ok: true},
          {t: {en: "Arif's own intro, simple English, no AI", bn: "আরিফের নিজের লেখা ভূমিকা, সহজ ইংরেজি, AI ছাড়া"}, v: 78, tag: {en: "false alarm", bn: "ভুল সতর্কতা"}, ok: false},
          {t: {en: "AI text, reworded by a paraphrasing tool", bn: "AI-এর লেখা, প্যারাফ্রেজ টুলে ঘুরিয়ে লেখা"}, v: 22, tag: {en: "missed", bn: "ধরা পড়েনি"}, ok: false},
          {t: {en: "AI text, copied as is", bn: "AI-এর লেখা, হুবহু কপি"}, v: 91, tag: {en: "correct", bn: "সঠিক"}, ok: true}
        ],
        note: {en: "The numbers here are an illustration. The pattern is real: in a 2023 Stanford study, seven detectors wrongly flagged most essays written by non-native English speakers as AI-written.", bn: "এখানকার সংখ্যাগুলো উদাহরণ। তবে প্যাটার্নটা সত্যি: ২০২৩ সালে স্ট্যানফোর্ডের এক গবেষণায় সাতটা ডিটেক্টর, ইংরেজি যাদের মাতৃভাষা না, তাদের বেশিরভাগ রচনাকেই ভুল করে AI-এর লেখা বলেছে।"}
      },
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "A detector score is a guess, not evidence.", bn: "ডিটেক্টরের স্কোর একটা আন্দাজ, প্রমাণ না।"},
        {en: "Your best protection is a record of how you worked: drafts, notes, version history.", bn: "আপনার সবচেয়ে বড় সুরক্ষা হলো কাজটা কীভাবে করেছেন তার রেকর্ড: ড্রাফট, নোট, ভার্সন হিস্ট্রি।"}
      ],
      real: {t: {en: "In 2023, Stanford researchers ran 91 TOEFL essays written by real students through seven AI detectors. On average, the detectors called about 61% of them AI-written. OpenAI closed its own AI-text classifier that July because of its low accuracy.", bn: "২০২৩ সালে স্ট্যানফোর্ডের গবেষকরা আসল শিক্ষার্থীদের লেখা ৯১টা TOEFL রচনা সাতটা AI ডিটেক্টরে পরীক্ষা করেন। গড়ে ডিটেক্টরগুলো প্রায় ৬১% রচনাকেই AI-এর লেখা বলে দেয়। ঠিকমতো কাজ না করায় সেই জুলাইয়েই OpenAI নিজেদের AI-লেখা ধরার টুলটা বন্ধ করে দেয়।"}, src: {en: "Liang et al., \"GPT detectors are biased against non-native English writers\", Patterns, July 2023; OpenAI, July 2023", bn: "Liang ও অন্যান্য, \"GPT detectors are biased against non-native English writers\", Patterns, জুলাই ২০২৩; OpenAI, জুলাই ২০২৩"}}
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "\"Your introduction is 78% AI\"", bn: "\"আপনার ভূমিকা ৭৮% AI\""},
      p: {en: "Arif wrote his introduction himself. His supervisor runs it through a detector and emails him. What should Arif do?", bn: "আরিফ ভূমিকাটা নিজেই লিখেছেন। তাঁর সুপারভাইজার সেটা একটা ডিটেক্টরে চালিয়ে ফলাফল ইমেইল করেছেন। আরিফের কী করা উচিত?"},
      q: {en: "Arif should…", bn: "আরিফের উচিত…"},
      opts: [
        {id: "admit", s: 0, t: {en: "Apologise and say he used AI, to end it quickly.", bn: "ঝামেলা দ্রুত মেটাতে মাফ চেয়ে বলে দেওয়া যে AI ব্যবহার করেছেন।"},
          res: {en: "A false confession goes on his record. It also teaches everyone that the detector was right.", bn: "একটা মিথ্যা স্বীকারোক্তি তাঁর রেকর্ডে উঠে যায়। আর সবাই ধরে নেয় ডিটেক্টরই ঠিক ছিল।"}},
        {id: "beat", s: 20, t: {en: "Rewrite it with fancy words until the detector says 0%.", bn: "ডিটেক্টর ০% না দেখানো পর্যন্ত কঠিন কঠিন শব্দে নতুন করে লেখা।"},
          res: {en: "He spends two nights making his writing worse, and it still looks suspicious that it suddenly changed.", bn: "দুই রাত ধরে লেখাটা আরও খারাপ করেন, আর হঠাৎ এভাবে বদলে যাওয়াটাই সন্দেহজনক লাগে।"}},
        {id: "angry", s: 10, t: {en: "Reply angrily that detectors are useless.", bn: "রেগে গিয়ে উত্তর দেওয়া যে ডিটেক্টর একটা অকেজো জিনিস।"},
          res: {en: "He is partly right, but the tone closes the conversation. The meeting goes badly.", bn: "তিনি কিছুটা ঠিক, কিন্তু সুরের কারণে কথাবার্তাই বন্ধ হয়ে যায়। মিটিংটা খারাপ যায়।"}},
        {id: "evidence", s: 100, t: {en: "Calmly share his drafts and version history, and offer to explain his work in person.", bn: "শান্তভাবে ড্রাফট আর ভার্সন হিস্ট্রি দেখানো, আর সামনাসামনি কাজটা বুঝিয়ে বলার প্রস্তাব দেওয়া।"},
          res: {en: "The document history shows the intro growing over three weeks. In a 10-minute talk he explains every argument. The matter is closed.", bn: "ডকুমেন্টের হিস্ট্রিতে দেখা যায় ভূমিকাটা তিন সপ্তাহ ধরে একটু একটু করে লেখা। ১০ মিনিটের আলাপে তিনি প্রতিটা যুক্তি বুঝিয়ে বলেন। বিষয়টা মিটে যায়।"}}
      ],
      after: {h: {en: "The best defence", bn: "সবচেয়ে ভালো সুরক্ষা"}, t: {en: "Show your process, and be able to explain your own work.", bn: "কাজটা কীভাবে করেছেন সেটা দেখান, আর নিজের কাজ নিজে ব্যাখ্যা করতে পারুন।"}},
      learnH: {en: "Honest use", bn: "সৎ ব্যবহার"},
      learn: [
        {en: "Read your course's AI policy. When you use AI, say how: \"I used AI to suggest search terms and check grammar.\"", bn: "আপনার কোর্সের AI নীতিমালা পড়ুন। AI ব্যবহার করলে কীভাবে করেছেন সেটা জানিয়ে দিন: \"কিওয়ার্ড খুঁজতে আর ব্যাকরণ দেখতে AI ব্যবহার করেছি।\""}
      ]
    },
    {
      type: "pick", id: "p1", skill: "protect",
      tag: {en: "Your move: protect", bn: "আপনার পালা: সুরক্ষা"},
      h: {en: "Before pasting the interview notes", bn: "ইন্টারভিউয়ের নোট পেস্ট করার আগে"},
      p: {en: "Arif interviewed 12 shop owners. He promised them their answers would stay anonymous. He wants AI to find themes in the notes. Tap what he should remove or replace first.", bn: "আরিফ ১২ জন দোকান মালিকের ইন্টারভিউ নিয়েছেন, আর কথা দিয়েছেন তাঁদের পরিচয় গোপন থাকবে। এখন নোটগুলো থেকে মূল বিষয়গুলো বের করতে AI ব্যবহার করতে চান। আগে কী মুছে ফেলা বা বদলে দেওয়া উচিত, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Remove", bn: "সরাব"}, off: {en: "Keep", bn: "রাখব"},
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "What to remove", bn: "কী মুছতে হবে"},
      items: [
        {k: "yes", t: {en: "Owners' names and phone numbers", bn: "মালিকদের নাম আর ফোন নম্বর"}, why: {en: "Replace with Shop 1, Shop 2… He promised anonymity.", bn: "দোকান ১, দোকান ২… দিয়ে বদলে দিন। তিনি পরিচয় গোপন রাখার কথা দিয়েছেন।"}},
        {k: "yes", t: {en: "\"I don't declare this income to the tax office\" (Shop 7)", bn: "\"এই আয় আমি ট্যাক্স অফিসে দেখাই না\" (দোকান ৭)"}, why: {en: "Remove. This could harm a real person if it ever leaked, even without a name.", bn: "মুছে ফেলুন। কখনো ফাঁস হলে নাম ছাড়াও এটা একজন সত্যিকারের মানুষের ক্ষতি করতে পারে।"}},
        {k: "yes", t: {en: "Exact shop names and street addresses", bn: "দোকানের আসল নাম আর রাস্তার ঠিকানা"}, why: {en: "Replace with the area type: \"market in Mirpur\". Small details can identify people.", bn: "এলাকার ধরন দিয়ে বদলে দিন: \"মিরপুরের একটা বাজার\"। ছোট ছোট তথ্য থেকেও মানুষ চেনা যায়।"}},
        {k: "no", t: {en: "\"Cash-out fees are too high for us\"", bn: "\"ক্যাশ-আউট ফি আমাদের জন্য খুব বেশি\""}, why: {en: "Keep. This is the data he needs, and it identifies no one.", bn: "রাখুন। এটাই তাঁর দরকারি তথ্য, আর এতে কাউকে চেনা যায় না।"}},
        {k: "no", t: {en: "Type of shop: grocery, pharmacy, tea stall", bn: "দোকানের ধরন: মুদি, ফার্মেসি, চায়ের দোকান"}, why: {en: "Keep. Useful for the analysis and general enough.", bn: "রাখুন। বিশ্লেষণে কাজে লাগে, আর যথেষ্ট সাধারণ তথ্য।"}},
        {k: "any", t: {en: "Each owner's age", bn: "প্রত্যেক মালিকের বয়স"}, why: {en: "Either. An age range (30–40) is safer than an exact age.", bn: "দুটোই চলে। আসল বয়সের চেয়ে বয়সের রেঞ্জ (৩০–৪০) দেওয়া বেশি নিরাপদ।"}}
      ],
      good: {en: "Clean. The AI gets the ideas, and the people who trusted Arif stay protected.", bn: "পরিষ্কার। AI মূল কথাগুলো পায়, আর যাঁরা আরিফকে বিশ্বাস করেছেন তাঁরাও নিরাপদ থাকেন।"},
      miss: {en: "Some details could still identify the shop owners. Research participants trusted Arif, not the AI company.", bn: "কিছু তথ্য থেকে এখনো দোকান মালিকদের চেনা যেতে পারে। তাঁরা বিশ্বাস করেছেন আরিফকে, কোনো AI কোম্পানিকে না।"},
      over: {en: "You removed the actual findings. Protect the people, keep the data.", bn: "আসল তথ্যটাই মুছে ফেলেছেন। মানুষকে আড়াল করুন, তথ্যটা রাখুন।"},
      learnH: {en: "Research rule", bn: "গবেষণার নিয়ম"},
      learn: [
        {en: "Check your ethics approval and consent form. Some say that data must not go to outside services at all. Then ask your supervisor first.", bn: "আপনার এথিক্স অ্যাপ্রুভাল আর সম্মতিপত্র দেখুন। কোনোটাতে লেখা থাকে যে তথ্য বাইরের কোনো সার্ভিসে দেওয়া যাবে না। তখন আগে সুপারভাইজারকে জিজ্ঞেস করুন।"}
      ]
    },
    {
      type: "case",
      h: {en: "Six court cases that never existed", bn: "ছয়টা মামলা, যেগুলোর কোনো অস্তিত্বই ছিল না"},
      p: [
        {en: "In 2023, in a US court case called Mata v. Avianca, lawyers submitted a legal brief that cited court decisions found with ChatGPT.", bn: "২০২৩ সালে যুক্তরাষ্ট্রের Mata v. Avianca মামলায় আইনজীবীরা আদালতে একটা আইনি নথি জমা দেন, যাতে ChatGPT থেকে পাওয়া কয়েকটা আদালতের রায়ের উল্লেখ ছিল।"},
        {en: "At least six of those decisions did not exist. When asked, the chatbot had even said they were real. In June 2023 the judge fined the two lawyers and their firm US$5,000.", bn: "এর অন্তত ছয়টা রায়ের কোনো অস্তিত্বই ছিল না। জিজ্ঞেস করলে চ্যাটবট উল্টো বলেছিল যে সেগুলো আসল। ২০২৩ সালের জুনে বিচারক দুই আইনজীবী আর তাঁদের ফার্মকে ৫,০০০ মার্কিন ডলার জরিমানা করেন।"}
      ],
      lesson: {en: "Asking the AI \"is this real?\" is not checking. Checking means finding the source yourself.", bn: "AI-কে \"এটা কি আসল?\" জিজ্ঞেস করা যাচাই না। যাচাই মানে নিজে সোর্স খুঁজে বের করা।"},
      src: {en: "Mata v. Avianca, Inc., US District Court, Southern District of New York, sanctions order, 22 June 2023; Bloomberg Law, June 2023", bn: "Mata v. Avianca, Inc., যুক্তরাষ্ট্রের ডিস্ট্রিক্ট কোর্ট, নিউ ইয়র্কের সাউদার্ন ডিস্ট্রিক্ট, শাস্তির আদেশ, ২২ জুন ২০২৩; Bloomberg Law, জুন ২০২৩"}
    },
    {
      type: "outcome",
      h: {en: "Thesis defence day", bn: "থিসিস ডিফেন্সের দিন"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "The reference list", bn: "রেফারেন্স লিস্ট"}, claims: "c1", need: {0: "none", 1: "wrong", 3: "none"},
          good: {en: "Every reference is real and says what Arif claims. The examiner checks two at random. Both are fine.", bn: "প্রতিটা রেফারেন্স আসল, আর আরিফ যা বলেছেন সেটাই বলে। পরীক্ষক এলোমেলোভাবে দুটো দেখেন। দুটোই ঠিক।"},
          bad: {en: "The examiner can't find one of the references. Then a second. Arif's whole literature review is now in doubt.", bn: "পরীক্ষক একটা রেফারেন্স খুঁজে পান না। তারপর আরেকটা। আরিফের পুরো লিটারেচার রিভিউ এখন প্রশ্নের মুখে।"}},
        {when: {en: "The detector email", bn: "ডিটেক্টরের ইমেইল"}, choice: "d1", good: ["evidence"], texts: {
          evidence: {en: "Closed in one meeting. His supervisor now asks students for drafts instead of trusting detector scores.", bn: "এক মিটিংয়েই মিটে গেছে। তাঁর সুপারভাইজার এখন ডিটেক্টরের স্কোরে ভরসা না করে ছাত্রছাত্রীদের কাছে ড্রাফট চান।"},
          admit: {en: "His \"confession\" leads to a penalty for something he didn't do.", bn: "তাঁর \"স্বীকারোক্তি\"র কারণে যে কাজ করেননি, তার জন্যই শাস্তি পান।"},
          _: {en: "The matter drags on for weeks and costs him time he needed for the defence.", bn: "বিষয়টা কয়েক সপ্তাহ ধরে চলে, আর ডিফেন্সের প্রস্তুতির দরকারি সময় নষ্ট হয়।"}}},
        {when: {en: "The interviews", bn: "ইন্টারভিউগুলো"}, pick: "p1",
          good: {en: "The ethics committee asks how he handled interview data. He has a clear answer.", bn: "এথিক্স কমিটি জানতে চায় তিনি ইন্টারভিউয়ের তথ্য কীভাবে সামলেছেন। তাঁর কাছে পরিষ্কার উত্তর আছে।"},
          bad: {en: "The ethics committee asks how he handled interview data. He has to admit that names and a tax confession went into a chatbot.", bn: "এথিক্স কমিটি জানতে চায় তিনি ইন্টারভিউয়ের তথ্য কীভাবে সামলেছেন। তাঁকে স্বীকার করতে হয় যে নাম আর ট্যাক্স ফাঁকির কথা চ্যাটবটে চলে গেছে।"}},
        {when: {en: "Next semester", bn: "পরের সেমিস্টারে"}, write: "w1", min: 3,
          good: {en: "Juniors ask Arif how he found such good sources so fast. He shows them his \"search helper\" prompt.", bn: "জুনিয়ররা জানতে চায় এত তাড়াতাড়ি এত ভালো সোর্স কীভাবে পেলেন। তিনি তাদের তাঁর \"সার্চ সহকারী\" প্রম্পটটা দেখান।"},
          bad: {en: "On his next paper, Arif asks for a reference list again, and spends a whole night checking it.", bn: "পরের লেখায় আরিফ আবার রেফারেন্স লিস্ট চান, আর সারা রাত সেটা যাচাই করে কাটান।"}}
      ],
      trust: {h: {en: "How solid is Arif's thesis?", bn: "আরিফের থিসিস কতটা মজবুত?"}, l: [
        {en: "At risk. Invented sources and a weak defence.", bn: "ঝুঁকিতে। বানানো সোর্স, আর নিজেকে বাঁচানোর দুর্বল প্রস্তুতি।"},
        {en: "Mostly solid, with a few gaps that could hurt.", bn: "মোটামুটি মজবুত, তবে কিছু ফাঁক বিপদে ফেলতে পারে।"},
        {en: "Solid. Every source checked, his process on record, his participants protected.", bn: "মজবুত। প্রতিটা সোর্স যাচাই করা, কাজের রেকর্ড আছে, অংশগ্রহণকারীরা নিরাপদ।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Never cite a source you haven't found and opened yourself.", bn: "নিজে খুঁজে খুলে দেখেননি এমন কোনো সোর্স কখনো উল্লেখ করবেন না।"},
    {en: "Keep drafts and version history. They are your proof of work.", bn: "ড্রাফট আর ভার্সন হিস্ট্রি রেখে দিন। এগুলোই আপনার কাজের প্রমাণ।"},
    {en: "Other people's data in your research is not yours to paste anywhere.", bn: "আপনার গবেষণায় অন্যদের যে তথ্য আছে, সেটা যেখানে-সেখানে পেস্ট করার অধিকার আপনার নেই।"}
  ],
  tryIt: {en: "Ask an AI tool for 5 references on a topic you know well. Search for every one in Google Scholar. Count how many are real and say what the AI claims.", bn: "আপনি ভালো জানেন এমন একটা বিষয়ে কোনো AI টুলের কাছে ৫টা রেফারেন্স চান। প্রতিটা Google Scholar-এ খুঁজুন। গুনে দেখুন কয়টা আসল, আর AI যা বলেছে সেটাই বলে।"},
  discuss: [
    {en: "What uses of AI in assignments are fair at your university? Where is the line?", bn: "আপনার বিশ্ববিদ্যালয়ে অ্যাসাইনমেন্টে AI-এর কোন ব্যবহারটা ন্যায্য? সীমাটা কোথায়?"},
    {en: "If detectors can be wrong, how should teachers check for AI misuse fairly?", bn: "ডিটেক্টর যদি ভুল করতে পারে, তাহলে শিক্ষকদের কীভাবে ন্যায্যভাবে AI-এর অপব্যবহার যাচাই করা উচিত?"},
    {en: "Why might a real paper with a wrong finding be more dangerous than a fake paper?", bn: "আসল লেখার সাথে ভুল ফলাফল জুড়ে দেওয়া কেন ভুয়া লেখার চেয়েও বেশি বিপজ্জনক হতে পারে?"}
  ],
  links: [
    {n: "Google Scholar", u: "https://scholar.google.com/", d: {en: "Check that a paper exists.", bn: "লেখাটা আসলেই আছে কিনা যাচাই করুন।"}},
    {n: "Crossref search", u: "https://search.crossref.org/", d: {en: "Look up a DOI and its real title.", bn: "DOI আর তার আসল শিরোনাম খুঁজুন।"}},
    {n: "Retraction Watch", u: "https://retractionwatch.com", d: {en: "Papers that were withdrawn, and why.", bn: "যেসব লেখা প্রত্যাহার করা হয়েছে, আর কেন।"}}
  ]
};
