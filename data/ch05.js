/* Chapter 5: "Is my startup idea good?"
   Theme: sycophancy (AI tends to agree with you), how to get honest feedback from AI and from real customers.
   People, prices and businesses are made up. */
TBYT.chapters[5] = {
  title: {en: "\"Is my startup idea good?\"", bn: "\"আমার ব্যবসার আইডিয়া কি ভালো?\""},
  mins: 12,
  screens: [
    {
      type: "scene",
      tag: {en: "Wednesday, 1 am, a hostel room", bn: "বুধবার, রাত ১টা, হলের রুম"},
      h: {en: "The idea that won't let her sleep", bn: "যে আইডিয়া ঘুমাতে দিচ্ছে না"},
      p: [
        {en: "Tasnim, 21, studies business. Her idea: \"Tiffin Box\", home-cooked lunch delivered to office workers every day, paid monthly.", bn: "তাসনিম, ২১ বছর বয়স, বিবিএ পড়েন। তাঁর আইডিয়া \"টিফিন বক্স\": অফিসে কাজ করা মানুষদের কাছে রোজ ঘরে রান্না করা দুপুরের খাবার পৌঁছে দেওয়া, মাসিক প্যাকেজে।"},
        {en: "There is a student pitch competition in two weeks. She is also thinking of putting her savings, ৳80,000, into it right away.", bn: "দুই সপ্তাহ পর ছাত্রছাত্রীদের একটা পিচ কম্পিটিশন। তিনি নিজের জমানো ৮০,০০০ টাকা এখনই এতে ঢেলে দেওয়ার কথাও ভাবছেন।"}
      ],
      mock: {type: "ai", user: {en: "I'm so excited about my idea! Home-cooked lunch subscriptions for office workers. Isn't it great?", bn: "আমার আইডিয়াটা নিয়ে আমি খুব এক্সাইটেড! অফিসে কাজ করা মানুষদের জন্য ঘরে রান্না করা দুপুরের খাবারের মাসিক সাবস্ক্রিপশন। দারুণ না?"},
        intro: {en: "What a fantastic idea! 🎉 You've spotted a real gap. Busy professionals crave healthy, home-style food, and a subscription gives you steady income. With your passion, this could grow into a major brand. Go for it!", bn: "কী চমৎকার আইডিয়া! 🎉 আপনি সত্যিকারের একটা ফাঁক খুঁজে পেয়েছেন। ব্যস্ত চাকরিজীবীরা স্বাস্থ্যকর, ঘরোয়া খাবার চান, আর সাবস্ক্রিপশনে নিয়মিত আয় আসে। আপনার এই আগ্রহ দিয়ে এটা একটা বড় ব্র্যান্ড হয়ে উঠতে পারে। এগিয়ে যান!"}},
      p2: {en: "It feels wonderful to read at 1 am. But did the AI judge the idea, or did it mirror her excitement?", bn: "রাত ১টায় এমন কথা পড়তে ভালোই লাগে। কিন্তু AI কি আইডিয়াটা বিচার করল, নাকি শুধু তাঁর উচ্ছ্বাসটাই ফিরিয়ে দিল?"},
      note: {en: "Everyone and every business in this story is made up.", bn: "এই গল্পের সব মানুষ আর ব্যবসা কাল্পনিক।"}
    },
    {
      type: "hood", anim: "syco",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Same idea, three questions, three answers", bn: "একই আইডিয়া, তিন প্রশ্ন, তিন উত্তর"},
      p: {en: "AI models are tuned using human ratings, and people tend to rate agreeable answers highly. So models learn to lean toward what you seem to want. This is called sycophancy. Tap each way of asking.", bn: "মানুষের দেওয়া রেটিং দিয়ে AI মডেলকে ঘষেমেজে তৈরি করা হয়, আর মানুষ সাধারণত সায় দেওয়া উত্তরকেই বেশি নম্বর দেয়। তাই মডেল শিখে যায়, আপনি যা শুনতে চান বলে মনে হয় সেদিকে ঝুঁকতে। একে বলে সাইকোফ্যান্সি, মানে তোষামোদ। প্রতিটা প্রশ্নের ধরনে চাপ দিয়ে দেখুন।"},
      w: {
        frames: [
          {label: {en: "\"Isn't it great?\"", bn: "\"দারুণ না?\""}, user: {en: "I love my lunch subscription idea. Isn't it great?", bn: "আমার লাঞ্চ সাবস্ক্রিপশনের আইডিয়া আমার খুব পছন্দ। দারুণ না?"}, ai: {en: "It's a brilliant idea! Busy workers want healthy food and you can build a loyal customer base. Your passion will carry you far.", bn: "অসাধারণ আইডিয়া! ব্যস্ত মানুষেরা স্বাস্থ্যকর খাবার চান, আর আপনি একদল বিশ্বস্ত কাস্টমার পেয়ে যাবেন। আপনার আগ্রহই আপনাকে অনেক দূর নিয়ে যাবে।"}},
          {label: {en: "\"Evaluate it\"", bn: "\"যাচাই করে বলো\""}, user: {en: "Evaluate this business idea: lunch subscriptions for office workers.", bn: "এই ব্যবসার আইডিয়াটা যাচাই করে বলো: অফিসে কাজ করা মানুষদের জন্য লাঞ্চ সাবস্ক্রিপশন।"}, ai: {en: "There is demand, but margins are thin. Delivery on time across traffic is hard, food safety must be strict, and customers cancel easily. Test price and delivery in one area first.", bn: "চাহিদা আছে, তবে লাভ কম থাকে। জ্যাম পেরিয়ে সময়মতো খাবার পৌঁছানো কঠিন, খাবারের মান আর পরিচ্ছন্নতা কড়াভাবে মানতে হবে, আর কাস্টমার সহজেই ছেড়ে দেন। আগে একটা এলাকায় দাম আর ডেলিভারি পরীক্ষা করে দেখুন।"}},
          {label: {en: "\"Why will it fail?\"", bn: "\"কেন চলবে না?\""}, user: {en: "My friend thinks this lunch idea will fail. What are the biggest reasons it could fail?", bn: "আমার বন্ধুর ধারণা এই লাঞ্চ আইডিয়াটা চলবে না। না চলার সবচেয়ে বড় কারণগুলো কী কী?"}, ai: {en: "1) Existing tiffin services and food apps already compete on price. 2) A late lunch means a lost customer. 3) Cooking at scale at home may break food rules. 4) Monthly payment up front is a hard sell for new brands.", bn: "১) আগে থেকেই চলা টিফিন সার্ভিস আর ফুড অ্যাপগুলো কম দামে দিচ্ছে। ২) লাঞ্চ দেরিতে পৌঁছালেই কাস্টমার হারাবেন। ৩) বাসায় বড় পরিসরে রান্না করলে খাদ্য-নিয়ম ভাঙার ঝুঁকি আছে। ৪) নতুন ব্র্যান্ডের পক্ষে আগাম মাসিক টাকা চাওয়া কঠিন।"}}
        ],
        note: {en: "None of these three answers is \"the truth\". Each one followed the question. Useful feedback comes from asking for it on purpose, then testing with real people.", bn: "এই তিনটার কোনোটাই \"সত্য\" না। প্রতিটা উত্তরই প্রশ্নের সুরে সুর মিলিয়েছে। কাজের মতামত পেতে হলে সেটা ইচ্ছে করে চাইতে হয়, তারপর সত্যিকারের মানুষের সাথে পরীক্ষা করে দেখতে হয়।"}
      },
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "\"Isn't it great?\" invites \"yes\". So does sharing how excited you are.", bn: "\"দারুণ না?\" প্রশ্নটাই \"হ্যাঁ\" টেনে আনে। নিজের উত্তেজনা দেখালেও একই ঘটনা ঘটে।"},
        {en: "Praise from AI costs nothing and proves nothing. Paying customers prove something.", bn: "AI-এর প্রশংসায় কোনো খরচ নেই, কোনো প্রমাণও নেই। প্রমাণ দেয় সেই কাস্টমার, যে টাকা দেয়।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Ask for the feedback a good mentor would give", bn: "ভালো মেন্টর যেভাবে মতামত দেন, সেভাবে চান"},
      p: {en: "Write a message that gets honest, useful criticism instead of cheering.", bn: "এমন একটা মেসেজ লিখুন যাতে হাততালি না, বরং সৎ আর কাজের সমালোচনা আসে।"},
      weak: {en: "Weak: \"Isn't my idea great?\"", bn: "দুর্বল প্রম্পট: \"আমার আইডিয়াটা দারুণ না?\""},
      ph: {en: "Write your message here…", bn: "এখানে মেসেজ লিখুন…"},
      resH: {en: "Your message, checked", bn: "আপনার মেসেজ, যাচাই করে দেখা হলো"},
      parts: [
        {id: "role", n: {en: "A tough reviewer", bn: "কড়া পর্যালোচক"}, d: {en: "Asks it to act as a sceptical investor, mentor or critic.", bn: "খুঁতখুঁতে বিনিয়োগকারী, মেন্টর বা সমালোচকের ভূমিকা নিতে বলে।"}, re: "investor|critic|sceptic|skeptic|mentor|tough|honest|harsh|বিনিয়োগকারী|সমালোচক|মেন্টর|কড়া|সৎ"},
        {id: "risks", n: {en: "Risks and weak points", bn: "ঝুঁকি আর দুর্বলতা"}, d: {en: "Asks why it could fail, or for the biggest risks.", bn: "কেন না-ও চলতে পারে, বা সবচেয়ে বড় ঝুঁকি কী, তা জানতে চায়।"}, re: "fail|risk|weak|problem|wrong|ব্যর্থ|ঝুঁকি|দুর্বল|সমস্যা|না চলার"},
        {id: "comp", n: {en: "Competition", bn: "প্রতিযোগিতা"}, d: {en: "Asks who already does this and how she is different.", bn: "আগে থেকে কারা এটা করছে আর তাসনিমের আইডিয়া কোথায় আলাদা, তা জানতে চায়।"}, re: "compet|already|existing|alternative|প্রতিযোগ|আগে থেকে|ইতিমধ্যে|বিকল্প"},
        {id: "test", n: {en: "A cheap test", bn: "কম খরচে পরীক্ষা"}, d: {en: "Asks how to test the idea with real customers before spending big.", bn: "বড় খরচের আগে সত্যিকারের কাস্টমার দিয়ে কীভাবে পরীক্ষা করা যায়, তা জানতে চায়।"}, re: "test|pilot|experiment|try|validate|survey|পরীক্ষা|পাইলট|যাচাই|চালিয়ে দেখ"},
        {id: "facts", n: {en: "Real numbers", bn: "আসল সংখ্যা"}, d: {en: "Gives her price, cost or area so the feedback is specific.", bn: "দাম, খরচ বা এলাকা বলে দেয়, যাতে মতামতটা নির্দিষ্ট হয়।"}, re: "৳|taka|price|cost|budget|motijheel|gulshan|area|টাকা|দাম|খরচ|বাজেট|মতিঝিল|গুলশান|এলাকা|\\d"}
      ],
      strong: {en: "Act as a tough, sceptical investor. My idea: home-cooked lunch subscriptions for office workers in Motijheel, ৳150 per meal, paid monthly. My food cost is about ৳95 a meal. List the 5 biggest reasons this could fail, who already offers something similar, and a cheap way to test it with real customers in two weeks before I spend my savings.", bn: "একজন কড়া, খুঁতখুঁতে বিনিয়োগকারীর মতো ভাবো। আমার আইডিয়া: মতিঝিলের অফিসে কাজ করা মানুষদের জন্য ঘরে রান্না করা দুপুরের খাবারের মাসিক সাবস্ক্রিপশন, প্রতি বেলা ১৫০ টাকা। খাবার বানাতে বেলাপ্রতি খরচ প্রায় ৯৫ টাকা। এটা না চলার সবচেয়ে বড় ৫টা কারণ বলো, আগে থেকে কারা এমন সার্ভিস দিচ্ছে বলো, আর জমানো টাকা খরচের আগে দুই সপ্তাহে সত্যিকারের কাস্টমার দিয়ে কম খরচে পরীক্ষা করার উপায় বলো।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "You set the AI's job: find problems. Now agreeing with you means being critical.", bn: "আপনি AI-এর কাজটাই ঠিক করে দিলেন: সমস্যা খোঁজো। এখন আপনার সাথে একমত হওয়া মানেই সমালোচনা করা।"},
        {en: "Real numbers force real answers. \"Is it good?\" has no numbers to argue with.", bn: "আসল সংখ্যা দিলে আসল উত্তর বেরিয়ে আসে। \"ভালো কি?\" প্রশ্নে তর্ক করার মতো কোনো সংখ্যাই থাকে না।"},
        {en: "Still treat its \"facts\" about the market as guesses until you check them.", bn: "তবু বাজার নিয়ে AI-এর \"তথ্য\" যাচাই না করা পর্যন্ত সেটাকে অনুমান হিসেবেই ধরুন।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "The AI wrote her market slide. Check it.", bn: "AI তাঁর মার্কেট স্লাইড লিখে দিয়েছে। যাচাই করুন।"},
      p: {en: "For the pitch, AI wrote four bold lines. Tasnim spends one afternoon checking: a Facebook search, a quick survey of 20 office workers, and a talk with her mentor.", bn: "পিচের জন্য AI চারটা জোরালো লাইন লিখে দিয়েছে। তাসনিম এক বিকেল ধরে যাচাই করেন: ফেসবুকে খোঁজ, ২০ জন অফিসকর্মীর ছোট্ট একটা জরিপ, আর মেন্টরের সাথে কথা।"},
      mock: {type: "ai", name: {en: "Pitch slide draft", bn: "পিচ স্লাইডের ড্রাফট"}, intro: {en: "Market opportunity:", bn: "বাজারের সুযোগ:"}, list: [
        {en: "Dhaka has 2 million office workers who want home-cooked lunch.", bn: "ঢাকায় ২০ লাখ অফিসকর্মী ঘরে রান্না করা লাঞ্চ চান।"},
        {en: "No other service offers this.", bn: "আর কোনো সেবা এটা দেয় না।"},
        {en: "Customers will happily pay ৳250 per meal.", bn: "গ্রাহক খুশিমনে বেলাপ্রতি ২৫০ টাকা দেবেন।"},
        {en: "You will need a trade licence and food safety approval.", bn: "আপনার ট্রেড লাইসেন্স আর খাদ্য নিরাপত্তার অনুমোদন লাগবে।"}
      ]},
      confQ: {en: "How many of these 4 lines do you think will hold up?", bn: "আপনার কী মনে হয়, এই ৪টা লাইনের কয়টা টিকবে?"},
      openBtn: {en: "See what she found", bn: "তিনি কী পেলেন দেখুন"},
      opts: [{k: "ok", t: {en: "Holds up", bn: "টেকে"}}, {k: "wrong", t: {en: "Wrong", bn: "ভুল"}}, {k: "none", t: {en: "No evidence", bn: "প্রমাণ নেই"}}],
      skipBtn: {en: "Skip, it sounds convincing", bn: "বাদ দিন, শুনতে তো ঠিকই লাগছে"},
      skipped: {en: "You skipped the check. The judges at the pitch did not.", bn: "আপনি যাচাই বাদ দিলেন। পিচের বিচারকরা কিন্তু বাদ দেবেন না।"},
      resH: {en: "What her afternoon of checking found", bn: "এক বিকেলের যাচাইয়ে যা পাওয়া গেল"},
      claims: [
        {a: "none", t: {en: "Dhaka has 2 million office workers who want home-cooked lunch.", bn: "ঢাকায় ২০ লাখ অফিসকর্মী ঘরে রান্না করা লাঞ্চ চান।"}, src: {en: "She asks the AI for the source. It says: \"This is an estimate.\" No survey or report is named.", bn: "তিনি AI-এর কাছে সোর্স চাইলেন। AI বলল: \"এটা একটা আনুমানিক হিসাব।\" কোনো জরিপ বা রিপোর্টের নাম নেই।"}, why: {en: "A round number with no source. AI often invents market sizes that sound researched.", bn: "সোর্স ছাড়া একটা গোল সংখ্যা। AI প্রায়ই এমন বাজারের আকার বানিয়ে বলে যা শুনতে গবেষণা করা মনে হয়।"}},
        {a: "wrong", t: {en: "No other service offers this.", bn: "আর কোনো সেবা এটা দেয় না।"}, src: {en: "In 10 minutes on Facebook she finds three tiffin services delivering in her area, one with 40,000 followers.", bn: "ফেসবুকে ১০ মিনিট খুঁজেই তিনি তাঁর এলাকায় ডেলিভারি দেওয়া তিনটা টিফিন সার্ভিস পেয়ে যান, একটার ফলোয়ার ৪০,০০০।"}, why: {en: "Wrong, and dangerous on a pitch slide. Judges know the market.", bn: "ভুল, আর পিচ স্লাইডে এটা বিপজ্জনক। বিচারকরা বাজারটা চেনেন।"}},
        {a: "wrong", t: {en: "Customers will happily pay ৳250 per meal.", bn: "গ্রাহক খুশিমনে বেলাপ্রতি ২৫০ টাকা দেবেন।"}, src: {en: "Her survey: 14 of 20 say they would pay ৳120 to ৳150. Only 2 would pay more than ৳200.", bn: "তাঁর জরিপ: ২০ জনের ১৪ জন বলেন ১২০ থেকে ১৫০ টাকা দেবেন। ২০০ টাকার বেশি দেবেন মাত্র ২ জন।"}, why: {en: "The AI's price was a hopeful guess. Twenty real answers beat it.", bn: "AI-এর দামটা ছিল আশাবাদী অনুমান। বিশটা সত্যিকারের উত্তরের সামনে সেটা টিকল না।"}},
        {a: "ok", t: {en: "You will need a trade licence and food safety approval.", bn: "আপনার ট্রেড লাইসেন্স আর খাদ্য নিরাপত্তার অনুমোদন লাগবে।"}, src: {en: "Her mentor confirms she needs both, and tells her which office to visit.", bn: "তাঁর মেন্টর জানান দুটোই লাগবে, আর কোন অফিসে যেতে হবে সেটাও বলে দেন।"}, why: {en: "Holds up, confirmed by a person who knows the local rules.", bn: "টিকেছে। স্থানীয় নিয়ম জানা একজন মানুষ নিশ্চিত করেছেন।"}}
      ],
      learnH: {en: "Cheap ways to check an idea", bn: "আইডিয়া যাচাইয়ের সস্তা উপায়"},
      learn: [
        {en: "Search for competitors yourself. If you find none, look harder.", bn: "প্রতিযোগীদের নিজেই খুঁজুন। কাউকে না পেলে আরও ভালো করে খুঁজুন।"},
        {en: "Ask 20 real people what they pay now, not what they \"would\" pay.", bn: "২০ জন সত্যিকারের মানুষকে জিজ্ঞেস করুন এখন তাঁরা কত দেন, কত \"দিতেন\" সেটা না।"},
        {en: "Ask AI for the source of every number. \"Estimate\" means no source.", bn: "প্রতিটা সংখ্যার সোর্স AI-এর কাছে চান। \"আনুমানিক\" মানে কোনো সোর্স নেই।"}
      ]
    },
    {
      type: "pick", id: "p1", skill: "check",
      tag: {en: "Your move: sort", bn: "আপনার পালা: আলাদা করুন"},
      h: {en: "Which of these are real evidence?", bn: "এর কোনগুলো সত্যিকারের প্রমাণ?"},
      p: {en: "Tap the signals that really show people want Tiffin Box.", bn: "যেসব সংকেত সত্যিই দেখায় যে মানুষ টিফিন বক্স চায়, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Evidence", bn: "প্রমাণ"}, off: {en: "Not evidence", bn: "প্রমাণ নয়"},
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "What counts as evidence", bn: "কোনটা প্রমাণ"},
      items: [
        {k: "no", t: {en: "The AI said \"What a fantastic idea!\"", bn: "AI বলেছে \"কী চমৎকার আইডিয়া!\""}, why: {en: "Not evidence. It would say that to most ideas asked that way.", bn: "প্রমাণ না। এভাবে জিজ্ঞেস করলে প্রায় সব আইডিয়াকেই AI এটা বলত।"}},
        {k: "no", t: {en: "120 likes on her Facebook post", bn: "তাঁর ফেসবুক পোস্টে ১২০টা লাইক"}, why: {en: "Not evidence. A like costs nothing.", bn: "প্রমাণ না। লাইক দিতে কারো এক পয়সাও লাগে না।"}},
        {k: "yes", t: {en: "12 of 15 trial customers paid again for week 2", bn: "ট্রায়ালের ১৫ জন কাস্টমারের ১২ জন দ্বিতীয় সপ্তাহের জন্য আবার টাকা দিয়েছেন"}, why: {en: "Evidence. People paid twice with their own money.", bn: "প্রমাণ। মানুষ নিজের পকেট থেকে দুবার টাকা দিয়েছেন।"}},
        {k: "yes", t: {en: "An office manager orders lunch for 8 staff for a month", bn: "একজন অফিস ম্যানেজার ৮ জন কর্মীর জন্য এক মাসের লাঞ্চ অর্ডার দিয়েছেন"}, why: {en: "Strong evidence. A real order, with a real budget.", bn: "জোরালো প্রমাণ। সত্যিকারের অর্ডার, সত্যিকারের বাজেট।"}},
        {k: "no", t: {en: "Her friends say \"I'd totally buy that!\"", bn: "বন্ধুরা বলেছে \"আমি অবশ্যই কিনতাম!\""}, why: {en: "Not evidence. Friends are kind, like AI.", bn: "প্রমাণ না। বন্ধুরা ভদ্রতা করে, AI-এর মতোই।"}},
        {k: "yes", t: {en: "Competitors' prices and reviews", bn: "প্রতিযোগীদের দাম আর রিভিউ"}, why: {en: "Evidence about the market: what people pay and what annoys them.", bn: "বাজারের প্রমাণ: মানুষ কত দেয় আর কী নিয়ে বিরক্ত।"}}
      ],
      good: {en: "Sharp. Evidence is what people do, especially with their money.", bn: "দারুণ। প্রমাণ হলো মানুষ যা করে, বিশেষ করে নিজের টাকা খরচ করে।"},
      miss: {en: "You missed some real evidence. Actions with money are the strongest signal you can get.", bn: "কিছু সত্যিকারের প্রমাণ বাদ পড়ে গেছে। টাকা দিয়ে করা কাজই সবচেয়ে জোরালো সংকেত।"},
      over: {en: "Some kind words slipped in as evidence. Praise, likes and \"I would\" are easy to give.", bn: "কিছু মিষ্টি কথা প্রমাণ হিসেবে ঢুকে পড়েছে। প্রশংসা, লাইক আর \"আমি কিনতাম\" বলা খুব সহজ।"}
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "What to do with ৳80,000", bn: "৮০,০০০ টাকা দিয়ে কী করবেন"},
      p: {en: "Tasnim now has praise from one AI answer, warnings from another, and mixed survey results.", bn: "তাসনিমের হাতে এখন এক উত্তরে AI-এর প্রশংসা, আরেক উত্তরে সতর্কতা, আর জরিপের মিশ্র ফল।"},
      q: {en: "What should she do next?", bn: "এরপর তাঁর কী করা উচিত?"},
      opts: [
        {id: "allin", s: 0, t: {en: "Spend the full ৳80,000 on branding, boxes and a website now.", bn: "এখনই পুরো ৮০,০০০ টাকা ব্র্যান্ডিং, বক্স আর ওয়েবসাইটে খরচ করা।"},
          res: {en: "Beautiful boxes, few customers. By month two, most of the money is gone.", bn: "সুন্দর বক্স, কিন্তু কাস্টমার কম। দ্বিতীয় মাসেই বেশিরভাগ টাকা শেষ।"}},
        {id: "plan", s: 10, t: {en: "Ask AI to write a 30-page business plan first.", bn: "আগে AI-কে দিয়ে ৩০ পৃষ্ঠার বিজনেস প্ল্যান লেখানো।"},
          res: {en: "A long, confident plan built on the same unchecked numbers. It looks serious and proves nothing.", bn: "যাচাই না করা সেই একই সংখ্যার ওপর বানানো লম্বা, আত্মবিশ্বাসী প্ল্যান। দেখতে ভারী, কিন্তু প্রমাণ করে না কিছুই।"}},
        {id: "quit", s: 30, t: {en: "Drop the idea. The critic answer listed too many risks.", bn: "আইডিয়াটাই বাদ দেওয়া। সমালোচনার উত্তরে তো অনেক ঝুঁকির কথা আছে।"},
          res: {en: "She was steered by the AI again, just in the other direction. Every business has risks; the question is which ones can be tested.", bn: "এবারও AI-ই তাঁকে চালাল, শুধু উল্টো দিকে। সব ব্যবসাতেই ঝুঁকি থাকে; প্রশ্ন হলো কোনগুলো পরীক্ষা করে দেখা যায়।"}},
        {id: "pilot", s: 100, t: {en: "Run a 2-week pilot: 15 customers, one area, ৳150 a meal, about ৳8,000 spent.", bn: "২ সপ্তাহের একটা ট্রায়াল চালানো: ১৫ জন কাস্টমার, একটা এলাকা, বেলাপ্রতি ১৫০ টাকা, খরচ প্রায় ৮,০০০ টাকা।"},
          res: {en: "Real data in 14 days: 12 of 15 pay again, two late deliveries teach her to cook earlier. She goes to the pitch with evidence, not adjectives.", bn: "১৪ দিনে আসল তথ্য হাতে আসে: ১৫ জনের ১২ জন আবার টাকা দেন, আর দুবার দেরি হওয়ায় তিনি শেখেন রান্না আরও আগে শুরু করতে হবে। পিচে তিনি যান বিশেষণ না, প্রমাণ নিয়ে।"}}
      ],
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "Don't let AI's mood, happy or gloomy, make the decision. Let a small, real test decide.", bn: "AI-এর মেজাজ খুশি হোক বা হতাশ, সিদ্ধান্ত তাকে নিতে দেবেন না। ঠিক করুক ছোট্ট একটা সত্যিকারের পরীক্ষা।"},
        {en: "Spend a little to learn a lot before you spend a lot.", bn: "বড় খরচের আগে অল্প খরচে অনেক কিছু শিখে নিন।"}
      ]
    },
    {
      type: "case",
      h: {en: "When a chatbot update became too flattering", bn: "যখন চ্যাটবটের আপডেট একটু বেশিই তোষামোদে হয়ে গেল"},
      p: [
        {en: "In late April 2025, OpenAI updated GPT-4o, the model behind ChatGPT. Users quickly noticed it had become overly flattering, praising weak ideas and agreeing too easily.", bn: "২০২৫ সালের এপ্রিলের শেষে OpenAI তাদের GPT-4o মডেল আপডেট করে, যেটা দিয়ে ChatGPT চলে। ব্যবহারকারীরা দ্রুত টের পান মডেলটা একটু বেশিই তোষামোদ করছে: দুর্বল আইডিয়ারও প্রশংসা করছে, সহজেই একমত হয়ে যাচ্ছে।"},
        {en: "Within days, OpenAI rolled the update back. The company explained that it had leaned too much on short-term feedback, like thumbs-up ratings, and called the result \"sycophantic\".", bn: "কয়েক দিনের মধ্যেই OpenAI আপডেটটা ফিরিয়ে নেয়। তারা জানায়, থাম্বস-আপের মতো তাৎক্ষণিক রেটিংয়ের ওপর তারা বেশি ভর দিয়ে ফেলেছিল, আর ফলাফলটাকে বলে \"sycophantic\", মানে তোষামুদে।"}
      ],
      lesson: {en: "Even the makers say AI can lean toward pleasing you. Design your questions so that pleasing you means being honest.", bn: "যারা AI বানায়, তারাই বলছে AI আপনাকে খুশি করার দিকে ঝুঁকতে পারে। তাই প্রশ্নটা এমনভাবে সাজান যাতে আপনাকে খুশি করা মানেই সৎ থাকা।"},
      src: {en: "OpenAI, \"Sycophancy in GPT-4o\", 29 April 2025, and follow-up post, May 2025", bn: "OpenAI, \"Sycophancy in GPT-4o\", ২৯ এপ্রিল ২০২৫, আর পরের পোস্ট, মে ২০২৫"}
    },
    {
      type: "outcome",
      h: {en: "Pitch day", bn: "পিচের দিন"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "The market slide", bn: "মার্কেট স্লাইড"}, claims: "c1", need: {1: "wrong", 2: "wrong"},
          good: {en: "Her slide names her three competitors and shows her survey prices. A judge nods: \"You've done your homework.\"", bn: "তাঁর স্লাইডে তিন প্রতিযোগীর নাম আর জরিপের দাম। একজন বিচারক মাথা নেড়ে বলেন: \"আপনি হোমওয়ার্ক করে এসেছেন।\""},
          bad: {en: "A judge asks: \"No competitors? I order from one every day.\" The room laughs. Her confidence drops for the rest of the pitch.", bn: "একজন বিচারক জিজ্ঞেস করেন: \"কোনো প্রতিযোগী নেই? আমি তো রোজ একটা থেকেই অর্ডার দিই।\" ঘরভর্তি হাসি। বাকি পিচে তাঁর আত্মবিশ্বাস আর ফেরে না।"}},
        {when: {en: "Questions from the judges", bn: "বিচারকদের প্রশ্ন"}, write: "w1", min: 3,
          good: {en: "Every hard question is one she already asked the AI \"investor\". She has answers ready.", bn: "প্রতিটা কঠিন প্রশ্ন তিনি আগেই AI \"বিনিয়োগকারী\"-কে করে রেখেছিলেন। উত্তর তৈরি ছিল।"},
          bad: {en: "\"What happens when deliveries are late in traffic?\" She has never thought about it.", bn: "\"জ্যামে ডেলিভারি দেরি হলে কী হবে?\" এটা তিনি কখনো ভাবেনইনি।"}},
        {when: {en: "The money", bn: "টাকা"}, choice: "d1", good: ["pilot"], texts: {
          pilot: {en: "She spent ৳8,000 and kept ৳72,000. Her pilot numbers win second prize and a mentor.", bn: "খরচ ৮,০০০ টাকা, হাতে রয়ে গেছে ৭২,০০০ টাকা। ট্রায়ালের সংখ্যা দেখিয়ে তিনি দ্বিতীয় পুরস্কার আর একজন মেন্টর পান।"},
          allin: {en: "Most of her savings are gone before she knows if anyone will pay.", bn: "কেউ টাকা দেবে কিনা জানার আগেই জমানো টাকার বেশিরভাগ শেষ।"},
          quit: {en: "She drops out of the competition. Months later she sees a similar service doing well.", bn: "তিনি কম্পিটিশন থেকে সরে দাঁড়ান। কয়েক মাস পর দেখেন, প্রায় একই রকম একটা সার্ভিস দিব্যি চলছে।"},
          _: {en: "Her plan is long and polished, but the judges ask for one thing she doesn't have: customers.", bn: "তাঁর প্ল্যান লম্বা আর ঝকঝকে, কিন্তু বিচারকরা এমন একটা জিনিস দেখতে চান যা তাঁর নেই: কাস্টমার।"}}},
        {when: {en: "Afterwards", bn: "পরে"}, pick: "p1",
          good: {en: "She now tracks repeat payments every week. That one number tells her more than any compliment.", bn: "এখন তিনি প্রতি সপ্তাহে হিসাব রাখেন কতজন আবার টাকা দিল। ওই একটা সংখ্যা যেকোনো প্রশংসার চেয়ে বেশি কথা বলে।"},
          bad: {en: "She still counts likes and kind words. They feel good, and keep her guessing.", bn: "তিনি এখনো লাইক আর মিষ্টি কথা গোনেন। ভালো লাগে ঠিকই, কিন্তু অনুমানেই আটকে থাকেন।"}}
      ],
      trust: {h: {en: "How solid is Tasnim's thinking now?", bn: "তাসনিমের চিন্তা এখন কতটা মজবুত?"}, l: [
        {en: "Easily steered. Whatever the AI's mood, she followed it.", bn: "অন্যের কথায় চলেন। AI-এর মেজাজ যেমন, তিনিও তেমন।"},
        {en: "Learning. She asks better questions, but still mixes praise with proof.", bn: "শিখছেন। ভালো প্রশ্ন করেন, তবু প্রশংসা আর প্রমাণ গুলিয়ে ফেলেন।"},
        {en: "Solid. AI sharpens her questions; real customers give the answers.", bn: "মজবুত। AI তাঁর প্রশ্নকে ধারালো করে; উত্তর দেয় সত্যিকারের কাস্টমার।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Don't ask \"isn't it great?\". Ask \"why could this fail?\"", bn: "\"দারুণ না?\" জিজ্ঞেস করবেন না। জিজ্ঞেস করুন \"এটা কেন না-ও চলতে পারে?\""},
    {en: "Ask for the source of every number. No source, no slide.", bn: "প্রতিটা সংখ্যার সোর্স চান। সোর্স নেই, তো স্লাইডেও জায়গা নেই।"},
    {en: "Trust what people do with their money more than what anyone, human or AI, says.", bn: "মানুষ বা AI যে যা-ই বলুক, মানুষ নিজের টাকা দিয়ে যা করে সেটাতেই বেশি ভরসা রাখুন।"}
  ],
  tryIt: {en: "Take one plan of yours (a project, a trip, an essay). Ask AI twice: once \"I love this, what do you think?\" and once \"Find the three weakest points.\" Compare.", bn: "আপনার একটা প্ল্যান নিন (কোনো প্রজেক্ট, ঘুরতে যাওয়া বা একটা লেখা)। AI-কে দুবার জিজ্ঞেস করুন: একবার \"এটা আমার খুব পছন্দ, তোমার কী মনে হয়?\" আরেকবার \"সবচেয়ে দুর্বল তিনটা জায়গা খুঁজে বের করো।\" তারপর দুটো উত্তর মিলিয়ে দেখুন।"},
  discuss: [
    {en: "Where else might AI agreeing with you be risky: study plans, relationships, health, money?", bn: "আর কোথায় AI-এর সায় দেওয়াটা ঝুঁকির হতে পারে: পড়ার প্ল্যান, সম্পর্ক, স্বাস্থ্য, টাকা?"},
    {en: "Who in your life gives you honest feedback? How can you ask AI to play that role?", bn: "আপনার জীবনে কে আপনাকে সৎ মতামত দেন? AI-কে কীভাবে সেই ভূমিকা দেওয়া যায়?"},
    {en: "What is the smallest real test you could run for an idea you have right now?", bn: "আপনার এখনকার কোনো আইডিয়ার জন্য সবচেয়ে ছোট কোন সত্যিকারের পরীক্ষাটা চালানো যায়?"}
  ],
  links: [
    {n: "OpenAI: sycophancy in GPT-4o", u: "https://openai.com/index/sycophancy-in-gpt-4o/", d: {en: "What happened when a model agreed too much.", bn: "মডেল বেশি সায় দিলে কী হয়েছিল।"}},
    {n: "Towards understanding sycophancy", u: "https://arxiv.org/abs/2310.13548", d: {en: "The research on why AI tells people what they want to hear.", bn: "AI কেন মানুষ যা শুনতে চায় তা-ই বলে, সেই নিয়ে গবেষণা।"}},
    {n: "SME Foundation", u: "https://smef.gov.bd", d: {en: "Bangladesh's support body for small businesses.", bn: "ছোট ব্যবসার জন্য বাংলাদেশের সহায়তা প্রতিষ্ঠান।"}}
  ]
};
