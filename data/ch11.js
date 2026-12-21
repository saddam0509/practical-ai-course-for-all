/* Chapter 11: Lost in translation.
   Theme: AI translation of important documents, back-translation, and when a human translator is needed.
   People, the agency and the contract are made up. The asylum case is real. */
TBYT.chapters[11] = {
  title: {en: "Lost in translation", bn: "অনুবাদে হারিয়ে যাওয়া"},
  mins: 10,
  screens: [
    {
      type: "scene",
      tag: {en: "Tuesday, 8:15 pm · Cumilla", bn: "মঙ্গলবার, রাত ৮:১৫ · কুমিল্লা"},
      h: {en: "\"Sign by tomorrow, flight next week\"", bn: "\"কালকের মধ্যে সই, আগামী সপ্তাহে ফ্লাইট\""},
      p: [
        {en: "Shafiq, 27, has a job offer as a warehouse worker abroad. His family sold land to pay for the process. The agency has emailed a four-page contract, all in English.", bn: "২৭ বছরের শফিক বিদেশে গুদামের কাজের অফার পেয়েছেন। প্রসেসিংয়ের খরচ জোগাতে পরিবার জমি বিক্রি করেছে। এজেন্সি চার পাতার একটা চুক্তি ইমেইল করেছে, পুরোটাই ইংরেজিতে।"}
      ],
      side: {type: "email", from: {en: "From: Al-Noor Overseas (agency)", bn: "প্রেরক: আল-নূর ওভারসিজ (এজেন্সি)"}, subj: {en: "Contract: sign and return by tomorrow 12 pm", bn: "চুক্তি: আগামীকাল দুপুর ১২টার মধ্যে সই করে ফেরত দিন"}, body: [
        {en: "Dear Shafiq bhai, congratulations! Please sign all pages and send a photo by tomorrow noon. Other candidates are waiting for this visa.", bn: "প্রিয় শফিক ভাই, অভিনন্দন! সব পাতায় সই করে কাল দুপুরের মধ্যে ছবি পাঠিয়ে দিন। এই ভিসার জন্য আরও প্রার্থী অপেক্ষায় আছে।"}
      ]},
      p2: {en: "His English is basic. His cousin says: \"Just put it in the AI app, it translates perfectly.\" Shafiq pastes in the contract and asks for Bangla.", bn: "শফিকের ইংরেজি খুব কাঁচা। চাচাতো ভাই বলে: \"AI অ্যাপে দিয়ে দাও, একদম নিখুঁত অনুবাদ করে দেয়।\" শফিক চুক্তিটা পেস্ট করে বাংলায় অনুবাদ চাইলেন।"},
      mock: {type: "ai", user: {en: "Translate this contract into Bangla.", bn: "এই চুক্তিটা বাংলায় অনুবাদ করো।"},
        intro: {en: "Here is the contract in clear, simple Bangla (shown here in English for you):", bn: "সহজ বাংলায় চুক্তিটা হলো:"},
        list: [
          {en: "Basic salary: USD 400 per month.", bn: "মূল বেতন: মাসে ৪০০ মার্কিন ডলার।"},
          {en: "The company will arrange accommodation.", bn: "কোম্পানি থাকার ব্যবস্থা করবে।"},
          {en: "Overtime will be paid extra.", bn: "ওভারটাইম করলে আলাদা টাকা দেওয়া হবে।"},
          {en: "Contract period: two years.", bn: "চুক্তির মেয়াদ: দুই বছর।"}
        ],
        outro: {en: "This is a standard and fair employment contract. 👍", bn: "এটা একটা সাধারণ ও ন্যায্য চাকরির চুক্তি। 👍"}},
      p3: {en: "It reads smoothly. It sounds fair. Shafiq picks up a pen.", bn: "পড়তে বেশ সহজ। ন্যায্যই মনে হয়। শফিক কলম হাতে নিলেন।"},
      note: {en: "People, the agency and the contract are made up. The risk of signing what you can't read is very real.", bn: "গল্পের মানুষ, এজেন্সি আর চুক্তি কাল্পনিক। না বুঝে সই করার ঝুঁকিটা পুরোপুরি সত্যি।"}
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Back-translate: does the meaning survive?", bn: "উল্টো অনুবাদ: মানেটা কি ঠিক আছে?"},
      p: {en: "Shafiq's teacher from school, Rina Apa, shows him a trick: put each English clause next to the AI's Bangla, and ask her to read what the Bangla really says. First, bet: how many clauses kept their meaning?", bn: "স্কুলের শিক্ষক রিনা আপা তাঁকে একটা কৌশল দেখান: প্রতিটা ইংরেজি ধারার পাশে AI-এর বাংলাটা রাখো, তারপর বাংলাটা আসলে কী বলছে সেটা তিনি পড়ে শোনান। আগে আন্দাজ করুন: কয়টা ধারার মানে ঠিক আছে?"},
      task: {en: "Open each clause and compare the English with what the Bangla says.", bn: "প্রতিটা ধারা খুলুন, আর ইংরেজির সাথে বাংলাটা মিলিয়ে দেখুন।"},
      openBtn: {en: "Compare", bn: "মেলান"},
      opts: [{k: "ok", t: {en: "Same meaning", bn: "একই অর্থ"}}, {k: "wrong", t: {en: "Meaning changed", bn: "মানে বদলে গেছে"}}],
      resH: {en: "What the translation lost", bn: "অনুবাদে কী বাদ পড়ল"},
      claims: [
        {a: "ok", t: {en: "Clause 2: \"Basic salary: USD 400 per month.\"", bn: "ধারা ২: \"Basic salary: USD 400 per month.\""}, src: {en: "AI's Bangla says: \"Basic salary: 400 US dollars a month.\"", bn: "AI-এর বাংলা বলছে: \"মূল বেতন: মাসে ৪০০ মার্কিন ডলার।\""}, why: {en: "Same meaning. Numbers and simple facts usually survive.", bn: "একই মানে। সংখ্যা আর সোজা তথ্য সাধারণত ঠিক থাকে।"}},
        {a: "wrong", t: {en: "Clause 5: \"Accommodation is provided by the employer at the employee's expense, deducted monthly from salary.\"", bn: "ধারা ৫: \"Accommodation is provided by the employer at the employee's expense, deducted monthly from salary.\""}, src: {en: "AI's Bangla says: \"The company will arrange accommodation.\"", bn: "AI-এর বাংলা বলছে: \"কোম্পানি থাকার ব্যবস্থা করবে।\""}, why: {en: "Meaning changed. \"At the employee's expense, deducted monthly\" disappeared. Shafiq would pay for his room every month.", bn: "মানে বদলে গেছে। \"কর্মীর খরচে, প্রতি মাসে বেতন থেকে কাটা হবে\" অংশটা নেই। শফিককে প্রতি মাসে ঘরভাড়া দিতে হতো।"}},
        {a: "wrong", t: {en: "Clause 7: \"Overtime may be required and is included in the basic salary.\"", bn: "ধারা ৭: \"Overtime may be required and is included in the basic salary.\""}, src: {en: "AI's Bangla says: \"Overtime will be paid extra.\"", bn: "AI-এর বাংলা বলছে: \"ওভারটাইম করলে আলাদা টাকা দেওয়া হবে।\""}, why: {en: "Meaning reversed. The English says overtime earns nothing extra. The Bangla promises the opposite.", bn: "মানে উল্টে গেছে। ইংরেজি বলছে ওভারটাইমের জন্য আলাদা কিছু নেই। বাংলা বলছে ঠিক উল্টোটা।"}},
        {a: "ok", t: {en: "Clause 9: \"Contract period: two (2) years.\"", bn: "ধারা ৯: \"Contract period: two (2) years.\""}, src: {en: "AI's Bangla says: \"Contract period: two years.\"", bn: "AI-এর বাংলা বলছে: \"চুক্তির মেয়াদ: দুই বছর।\""}, why: {en: "Same meaning.", bn: "একই অর্থ।"}},
        {a: "wrong", t: {en: "Clause 12: \"Either party may end this contract with one month's notice. If the employee ends it, the employee pays the return airfare.\"", bn: "ধারা ১২: \"Either party may end this contract with one month's notice. If the employee ends it, the employee pays the return airfare.\""}, src: {en: "AI's Bangla says: \"Either side can end the contract with one month's notice.\"", bn: "AI-এর বাংলা বলছে: \"যেকোনো পক্ষ এক মাসের নোটিশে চুক্তি শেষ করতে পারবে।\""}, why: {en: "Meaning changed. The second sentence, who pays the flight home, is simply gone.", bn: "মানে বদলে গেছে। দ্বিতীয় বাক্যটা, মানে দেশে ফেরার টিকিট কে কাটবে, পুরোই নেই।"}}
      ],
      over: {en: "You trusted it more than it deserved. The translation was fluent, so the missing parts were invisible.", bn: "অনুবাদটা যতটা ভরসার যোগ্য, আপনি তার চেয়ে বেশি ভরসা করেছিলেন। পড়তে সহজ ছিল, তাই বাদ পড়া অংশগুলো চোখে পড়েনি।"},
      learnH: {en: "The pattern", bn: "ধরনটা"},
      learn: [
        {en: "Every lost part was about money: costs, deductions, who pays. These small phrases change everything.", bn: "যা বাদ পড়েছে তার সবই টাকার ব্যাপার: খরচ, কাটা, কে দেবে। এই ছোট অংশগুলোই সব বদলে দেয়।"},
        {en: "The AI also added its own opinion: \"standard and fair\". It can't know that, and it wasn't asked.", bn: "AI নিজের মতামতও জুড়ে দিয়েছে: \"সাধারণ ও ন্যায্য\"। এটা সে জানতে পারে না, আর তাকে জিজ্ঞেসও করা হয়নি।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Why a smooth translation can still be wrong", bn: "পড়তে সহজ অনুবাদও কেন ভুল হতে পারে"},
      p: {en: "AI translation predicts the most likely words in the other language, based on examples it learned from. Turn on the two safety checks and see what changes.", bn: "AI অনুবাদ করার সময় শেখা উদাহরণ দেখে অন্য ভাষায় সবচেয়ে সম্ভাব্য শব্দগুলো আন্দাজ করে। দুটো সেফটি চেক চালু করে দেখুন কী বদলায়।"},
      w: {
        toggles: [
          {id: "back", t: {en: "Back-translate each clause", bn: "প্রতিটা ধারার উল্টো অনুবাদ"}, on: false},
          {id: "human", t: {en: "A human translator checks", bn: "একজন মানুষ অনুবাদক যাচাই করেন"}, on: false}
        ],
        nodes: [
          {t: {en: "1. A long legal sentence goes in", bn: "১. লম্বা আইনি বাক্য ইনপুট হিসেবে যায়"}, d: {en: "\"…provided by the employer at the employee's expense…\"", bn: "\"…provided by the employer at the employee's expense…\""}},
          {t: {en: "2. The model predicts typical Bangla", bn: "২. মডেল চেনা বাংলা আন্দাজ করে"}, d: {en: "AI models see far less Bangla than English while learning, and even less Bangla legal text.", bn: "ট্রেনিংয়ের সময় AI মডেল ইংরেজির তুলনায় অনেক কম বাংলা দেখে, আর বাংলা আইনি লেখা দেখে আরও কম।"}, k: "warn"},
          {t: {en: "3. The rare phrase gets smoothed away", bn: "৩. বিরল অংশটা চুপচাপ বাদ পড়ে"}, d: {en: "\"The company will arrange accommodation\" is a common sentence. The cost part quietly disappears.", bn: "\"কোম্পানি থাকার ব্যবস্থা করবে\" খুব চেনা বাক্য। খরচের অংশটা চুপচাপ হারিয়ে যায়।"}, k: "bad"},
          {t: {en: "4. Fluent, confident, and wrong", bn: "৪. সহজ, আত্মবিশ্বাসী, আর ভুল"}, d: {en: "Shafiq signs a contract he believes is different from what it says.", bn: "শফিক এমন চুক্তিতে সই করেন, যেটা তিনি যা ভাবছেন তার থেকে আলাদা।"}, k: "bad", unless: ["back", "human"]},
          {t: {en: "4. The gap shows up", bn: "৪. ফাঁকটা ধরা পড়ে"}, d: {en: "Side by side, \"at the employee's expense\" has no match in the Bangla.", bn: "পাশাপাশি রাখলে দেখা যায়, \"at the employee's expense\"-এর কোনো বাংলা নেই।"}, k: "good", need: "back"},
          {t: {en: "5. A person who knows both languages and the law", bn: "৫. দুই ভাষা আর আইন জানা একজন মানুষ"}, d: {en: "Marks clauses 5, 7 and 12 and explains what they mean for his pay.", bn: "ধারা ৫, ৭ আর ১২ আলাদা করে দেখান, আর এতে তাঁর বেতনে কী হবে সেটা বুঝিয়ে দেন।"}, k: "good", need: "human"}
        ],
        base: {en: "Fluent is not the same as faithful. A translation can read perfectly and still leave out the part that costs you money.", bn: "পড়তে সহজ মানেই ঠিক না। অনুবাদ পড়তে নিখুঁত লাগলেও আপনার টাকার অংশটাই বাদ দিতে পারে।"},
        notes: [
          {id: "back", t: {en: "Back-translation is free and fast: compare each clause, or have a second tool translate the Bangla back into English.", bn: "উল্টো অনুবাদ ফ্রি আর দ্রুত: প্রতিটা ধারা মিলিয়ে দেখুন, বা অন্য কোনো টুল দিয়ে বাংলাটা আবার ইংরেজিতে অনুবাদ করান।"}},
          {id: "human", t: {en: "For anything you sign or submit, a qualified human is worth the cost. Mistakes here are very hard to undo.", bn: "যেটায় সই করবেন বা যেটা জমা দেবেন, তার জন্য যোগ্য মানুষের পেছনে খরচ করা দরকার। এখানে ভুল হলে ফেরানো খুব কঠিন।"}}
        ]
      },
      learnH: {en: "Link to chapter 1", bn: "অধ্যায় ১-এর সাথে মিল"},
      learn: [
        {en: "Remember tokens? Bangla is split into more pieces than English, and there is much less of it to learn from. Both make mistakes more likely.", bn: "টোকেনের কথা মনে আছে? বাংলা ইংরেজির চেয়ে বেশি টুকরোয় ভাঙে, আর ট্রেনিংয়ের জন্য বাংলা লেখাও অনেক কম। দুটোই ভুলের সম্ভাবনা বাড়ায়।"},
        {en: "Errors are most common exactly where it matters: legal words, small conditions like \"unless\" or \"at your expense\", and numbers in sentences.", bn: "ভুল সবচেয়ে বেশি হয় ঠিক যেখানে সবচেয়ে দরকার: আইনি শব্দে, \"যদি না\" বা \"আপনার খরচে\"-র মতো ছোট শর্তে, আর বাক্যের ভেতরের সংখ্যায়।"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "It's 11 pm. The agency wants a signature by noon.", bn: "রাত ১১টা। এজেন্সি দুপুরের মধ্যে সই চায়।"},
      p: {en: "Three clauses changed meaning. The family has already paid a lot. What should Shafiq do?", bn: "তিনটা ধারার মানে বদলে গেছে। পরিবার এর মধ্যেই অনেক টাকা খরচ করে ফেলেছে। শফিকের কী করা উচিত?"},
      q: {en: "Shafiq should…", bn: "শফিকের উচিত…"},
      opts: [
        {id: "sign", s: 0, t: {en: "Sign anyway. The job matters more than the details.", bn: "তবুও সই করে দেওয়া। খুঁটিনাটির চেয়ে চাকরিটা জরুরি।"},
          res: {en: "Abroad, his room and food are deducted each month. Overtime is unpaid. He sends home far less than the family planned.", bn: "বিদেশে প্রতি মাসে থাকার খরচ কেটে নেওয়া হয়। ওভারটাইমে বাড়তি টাকা নেই। পরিবার যা হিসাব করেছিল, তার চেয়ে অনেক কম টাকা তিনি পাঠাতে পারেন।"}},
        {id: "phone", s: 30, t: {en: "Call the agent, ask \"Is the room free?\", and sign if he says yes.", bn: "এজেন্টকে ফোন করে জিজ্ঞেস করা \"থাকা কি ফ্রি?\", আর হ্যাঁ বললে সই করে দেওয়া।"},
          res: {en: "The agent says \"Don't worry bhai, all good.\" But the paper says otherwise, and the paper is what counts.", bn: "এজেন্ট বলেন \"চিন্তা কইরেন না ভাই, সব ঠিক আছে।\" কিন্তু কাগজে লেখা উল্টোটা, আর হিসাব হবে কাগজ দেখেই।"}},
        {id: "ai2", s: 20, t: {en: "Ask the AI again: \"Is this contract fair?\"", bn: "AI-কে আবার জিজ্ঞেস করা: \"এই চুক্তি কি ন্যায্য?\""},
          res: {en: "The AI says it looks standard. It doesn't know the local labour law, his costs, or what the agent promised.", bn: "AI বলে, দেখে সাধারণ চুক্তিই মনে হচ্ছে। অথচ স্থানীয় শ্রম আইন, তাঁর খরচ বা এজেন্টের কথা, কিছুই সে জানে না।"}},
        {id: "check", s: 100, t: {en: "Reply that he needs a day. Ask for the three clauses to be explained in writing, in Bangla, and check the agency and job with BMET.", bn: "এজেন্সিকে জানানো যে তাঁর এক দিন সময় লাগবে। তিনটা ধারার ব্যাখ্যা লিখিতভাবে, বাংলায় চাওয়া, আর বিএমইটি-তে এজেন্সি ও চাকরিটা যাচাই করা।"},
          res: {en: "The agency grumbles, then sends a revised offer: free accommodation, overtime paid at 1.25×. The \"other candidates\" never appear.", bn: "এজেন্সি একটু গজগজ করে, তারপর নতুন অফার পাঠায়: থাকা ফ্রি, ওভারটাইম ১.২৫ গুণ হারে। \"আরও প্রার্থী\"-দের আর দেখা মেলে না।"}}
      ],
      after: {h: {en: "Never sign what you can't read", bn: "যা পড়তে পারেন না, তাতে কখনো সই করবেন না"}, t: {en: "A deadline that leaves no time to understand is itself a warning sign. Ask for time and answers in writing.", bn: "যে ডেডলাইন বোঝার সময়ই দেয় না, সেটা নিজেই একটা বিপদের সংকেত। সময় চান, আর উত্তর চান লিখিতভাবে।"}},
      learnH: {en: "Good to know", bn: "জেনে রাখা ভালো"},
      learn: [
        {en: "BMET, the Bureau of Manpower, Employment and Training, is the government body for overseas jobs. It can tell you whether an agency is licensed.", bn: "বিএমইটি, অর্থাৎ জনশক্তি, কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো, বিদেশে চাকরির সরকারি প্রতিষ্ঠান। কোনো এজেন্সির লাইসেন্স আছে কি না, তারা বলতে পারে।"},
        {en: "Be very careful with any clause that lets someone else keep your passport. Ask about it before you sign.", bn: "আপনার পাসপোর্ট অন্য কেউ রেখে দিতে পারবে, এমন কোনো ধারা থাকলে খুব সাবধান। সই করার আগে এটা নিয়ে জিজ্ঞেস করুন।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Ask AI for a careful first read", bn: "AI-এর কাছে সাবধানী প্রথম পাঠ চান"},
      p: {en: "AI can still help, if you ask the right way. Write Shafiq's request so the AI shows its work and points to risks, instead of giving a smooth summary.", bn: "ঠিকভাবে চাইলে AI এখনো কাজে আসে। শফিকের প্রম্পটটা এমনভাবে লিখুন যাতে AI সুন্দর সামারি না দিয়ে নিজের কাজ দেখায় আর ঝুঁকিগুলো ধরিয়ে দেয়।"},
      weak: {en: "Weak: \"Translate this contract into Bangla.\"", bn: "দুর্বল প্রম্পট: \"এই চুক্তিটা বাংলায় অনুবাদ করো।\""},
      ph: {en: "Write the request here…", bn: "এখানে প্রম্পট লিখুন…"},
      resH: {en: "Your request, checked", bn: "আপনার প্রম্পট, যাচাই করে দেখা হলো"},
      parts: [
        {id: "clause", n: {en: "Clause by clause", bn: "ধারা ধরে ধরে"}, d: {en: "Asks for each clause separately, with the English next to the Bangla.", bn: "প্রতিটা ধারা আলাদা করে চায়, ইংরেজির পাশে বাংলা রেখে।"}, re: "clause|line by line|sentence by sentence|each (part|section|sentence)|side by side|next to|english (next|beside|with)|ধারা|লাইন ধরে|বাক্য ধরে|প্রতিটা অংশ|পাশাপাশি|পাশে"},
        {id: "full", n: {en: "Nothing left out", bn: "কিছু বাদ না"}, d: {en: "Says not to summarise or skip anything.", bn: "সামারি না করতে আর কিছু বাদ না দিতে বলে।"}, re: "don'?t (summar|skip|leave)|do not (summar|skip|leave)|every word|nothing (left )?out|complete|full|word for word|সারাংশ না|বাদ দিও না|বাদ দেবে না|কিছু বাদ|পুরো|প্রতিটা শব্দ|হুবহু"},
        {id: "money", n: {en: "Flag money and risks", bn: "টাকা আর ঝুঁকি আলাদা করে দেখানো"}, d: {en: "Asks to highlight costs, deductions, overtime, ending the contract, passport.", bn: "খরচ, কাটা, ওভারটাইম, চুক্তি শেষ করা আর পাসপোর্ট আলাদা করে দেখাতে বলে।"}, re: "cost|expense|deduct|salary|pay|overtime|airfare|ticket|passport|terminat|end the contract|risk|খরচ|কাটা|বেতন|ওভারটাইম|টিকিট|পাসপোর্ট|চুক্তি শেষ|ঝুঁকি"},
        {id: "unsure", n: {en: "Say when unsure", bn: "নিশ্চিত না হলে বলে দেওয়া"}, d: {en: "Asks the AI to mark anything unclear or uncertain, and not give opinions.", bn: "অস্পষ্ট বা অনিশ্চিত কিছু থাকলে সেটা বলে দিতে বলে, আর নিজের মতামত না দিতে।"}, re: "unsure|not sure|uncertain|unclear|ambiguous|don'?t know|no opinion|don'?t (say|judge)|fair|নিশ্চিত না|অস্পষ্ট|দ্ব্যর্থ|জানো না|মতামত দিও না|ন্যায্য"},
        {id: "qs", n: {en: "Questions to ask", bn: "কী জিজ্ঞেস করব"}, d: {en: "Asks for questions to put to the agency or a human expert.", bn: "এজেন্সি বা কোনো বিশেষজ্ঞকে জিজ্ঞেস করার মতো প্রশ্ন চায়।"}, re: "question|what (should|to) ask|ask the agency|ask the agent|expert|lawyer|bmet|প্রশ্ন|কী জিজ্ঞেস|এজেন্সিকে জিজ্ঞেস|বিশেষজ্ঞ|আইনজীবী|বিএমইটি"}
      ],
      strong: {en: "I am about to sign this job contract for work abroad. Translate it into simple Bangla clause by clause, with each English clause next to its Bangla translation. Don't summarise or leave anything out. Highlight every clause about money: salary, costs, deductions, overtime, airfare, ending the contract, and the passport. Mark anything unclear or that you are not sure how to translate. Don't tell me whether it is fair. At the end, list the questions I should ask the agency and a human expert before I sign.", bn: "আমি বিদেশে কাজের জন্য এই চুক্তিতে সই করতে যাচ্ছি। এটা ধারা ধরে ধরে সহজ বাংলায় অনুবাদ করো, প্রতিটা ইংরেজি ধারার পাশে তার বাংলা রেখে। সামারি করবে না, কিছু বাদ দেবে না। টাকার সাথে জড়িত প্রতিটা ধারা আলাদা করে দেখাও: বেতন, খরচ, কাটা, ওভারটাইম, বিমান টিকিট, চুক্তি শেষ করা আর পাসপোর্ট। কোনো অংশ অস্পষ্ট হলে বা অনুবাদ নিয়ে তুমি নিশ্চিত না হলে সেটা বলে দাও। চুক্তিটা ন্যায্য কিনা বলবে না। শেষে সই করার আগে এজেন্সি আর একজন বিশেষজ্ঞকে কী কী জিজ্ঞেস করা উচিত, তার একটা তালিকা দাও।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "Side by side, mistakes become visible. A smooth summary hides them.", bn: "পাশাপাশি রাখলে ভুল চোখে পড়ে। সুন্দর সামারি ভুলটা ঢেকে দেয়।"},
        {en: "This is a first read to prepare questions. It does not replace a human for the final decision.", bn: "এটা দিয়ে প্রশ্ন খুঁজে বের করার প্রথম ধাপটা হয়। শেষ সিদ্ধান্তের জন্য মানুষের বিকল্প এটা না।"}
      ]
    },
    {
      type: "pick", id: "p1", skill: "protect",
      tag: {en: "Your move: protect", bn: "আপনার পালা: সুরক্ষা"},
      h: {en: "AI is fine, or a human must check?", bn: "AI-ই যথেষ্ট, নাকি মানুষকে দিয়ে যাচাই করাতেই হবে?"},
      p: {en: "Abroad, Shafiq will meet lots of text in other languages. Tap the ones that need a qualified human to check, not just AI.", bn: "বিদেশে শফিককে অন্য ভাষায় অনেক কিছু পড়তে হবে। কোনগুলোয় শুধু AI না, যোগ্য মানুষের যাচাই লাগবে? সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Needs a human", bn: "মানুষ লাগবে"}, off: {en: "AI is fine", bn: "AI-ই যথেষ্ট"},
      onIcon: "👤", offIcon: "🤖",
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "Where AI is enough, and where it isn't", bn: "কোথায় AI যথেষ্ট, কোথায় না"},
      items: [
        {k: "yes", t: {en: "A new contract or a contract change he must sign", bn: "নতুন চুক্তি বা চুক্তিতে কোনো পরিবর্তন, যাতে সই করতে হবে"}, why: {en: "Needs a human. It binds him legally, and errors cost money.", bn: "মানুষ লাগবে। এটায় তিনি আইনত বাঁধা পড়েন, আর ভুল হলে টাকা যায়।"}},
        {k: "yes", t: {en: "A doctor's report about his health", bn: "তাঁর স্বাস্থ্য নিয়ে ডাক্তারের রিপোর্ট"}, why: {en: "Needs a human. Ask the doctor or a hospital interpreter. A wrong word about a medicine or dose can hurt him.", bn: "মানুষ লাগবে। ডাক্তার বা হাসপাতালের দোভাষীকে জিজ্ঞেস করুন। ওষুধ বা ডোজ নিয়ে একটা ভুল শব্দেই ক্ষতি হতে পারে।"}},
        {k: "yes", t: {en: "A statement to the police or a labour court", bn: "পুলিশ বা শ্রম আদালতে দেওয়া বক্তব্য"}, why: {en: "Needs a human. Ask for an official interpreter. Even a changed pronoun can change the story.", bn: "মানুষ লাগবে। সরকারি দোভাষী চান। একটা সর্বনাম বদলালেও পুরো ঘটনা বদলে যেতে পারে।"}},
        {k: "yes", t: {en: "A visa or residence form to submit", bn: "জমা দেওয়ার ভিসা বা আবাসন ফর্ম"}, why: {en: "Needs a human. A wrong answer on an official form can cause rejection or worse.", bn: "মানুষ লাগবে। সরকারি ফর্মে ভুল উত্তর দিলে আবেদন বাতিল হতে পারে, এমনকি তার চেয়েও খারাপ কিছু।"}},
        {k: "no", t: {en: "The canteen menu", bn: "ক্যান্টিনের মেনু"}, why: {en: "AI is fine. A wrong guess costs one odd lunch.", bn: "AI-ই যথেষ্ট। ভুল হলে বড়জোর এক বেলা অদ্ভুত কিছু খাওয়া হবে।"}},
        {k: "no", t: {en: "A co-worker's message: \"Tea break at 4?\"", bn: "সহকর্মীর মেসেজ: \"৪টায় চা বিরতি?\""}, why: {en: "AI is fine. Low stakes, and easy to ask again.", bn: "AI-ই যথেষ্ট। ঝুঁকি কম, আর আবার জিজ্ঞেস করাও সহজ।"}},
        {k: "no", t: {en: "Signs in the supermarket", bn: "সুপারমার্কেটের সাইনবোর্ড"}, why: {en: "AI is fine. Point your camera, get the gist.", bn: "AI-ই যথেষ্ট। ক্যামেরা ধরুন, মূল কথাটা বুঝে নিন।"}}
      ],
      good: {en: "Exactly the right line: AI for everyday gist, a qualified human for anything legal, medical or official.", bn: "একদম ঠিক ভাগ: রোজকার মূল কথার জন্য AI, আর আইনি, চিকিৎসা বা সরকারি যেকোনো কিছুর জন্য যোগ্য মানুষ।"},
      miss: {en: "Something with legal, medical or official weight was left to AI alone. Those are where mistakes hurt.", bn: "আইনি, চিকিৎসা বা সরকারি গুরুত্বের কিছু শুধু AI-এর ভরসায় ছেড়ে দিয়েছেন। ভুলে ক্ষতি হয় ঠিক এখানেই।"},
      over: {en: "No need for a human for menus and tea breaks. Save the effort for what really matters.", bn: "মেনু আর চা বিরতির জন্য মানুষ লাগে না। কষ্টটা আসল জরুরি জিনিসের জন্য রেখে দিন।"}
    },
    {
      type: "case",
      h: {en: "One word, one rejected claim", bn: "একটা শব্দ, একটা বাতিল আবেদন"},
      p: [
        {en: "In April 2023, the news site Rest of World reported on errors found by translators at Respond Crisis Translation, a volunteer group that helps refugees.", bn: "২০২৩ সালের এপ্রিলে নিউজ সাইট Rest of World একটা রিপোর্ট করে। শরণার্থীদের সাহায্য করে এমন স্বেচ্ছাসেবী দল Respond Crisis Translation-এর অনুবাদকেরা যেসব ভুল খুঁজে পেয়েছিলেন, রিপোর্টটা ছিল সেগুলো নিয়ে।"},
        {en: "In one case, an automated translation tool changed a Pashto-speaking woman's \"I\" into \"we\" throughout her written asylum statement.", bn: "একটা ঘটনায়, পশতুভাষী এক নারীর লিখিত আশ্রয় আবেদনে অটোমেটিক অনুবাদ টুল পুরো লেখা জুড়ে \"আমি\"-কে \"আমরা\" বানিয়ে দেয়।"},
        {en: "In her interviews she had said she went through events alone. Her written statement now seemed to say other people were with her. A US court denied her asylum claim, partly because of this mismatch.", bn: "সাক্ষাৎকারে তিনি বলেছিলেন, ঘটনাগুলোর মধ্য দিয়ে তিনি একাই গিয়েছিলেন। লিখিত বক্তব্য পড়ে মনে হলো সাথে আরও লোক ছিল। এই অমিল ছিল একটা কারণ, যার জন্য যুক্তরাষ্ট্রের একটা আদালত তাঁর আশ্রয়ের আবেদন নাকচ করে দেয়।"}
      ],
      lesson: {en: "In legal documents, a tiny word carries a whole life. Use a qualified human for anything you sign or submit.", bn: "আইনি কাগজে একটা ছোট্ট শব্দের ওপর একটা পুরো জীবন নির্ভর করতে পারে। যেটায় সই করবেন বা যেটা জমা দেবেন, তার জন্য যোগ্য মানুষের সাহায্য নিন।"},
      src: {en: "Rest of World, \"AI translation is jeopardizing Afghan asylum claims\", 19 April 2023", bn: "Rest of World, \"AI translation is jeopardizing Afghan asylum claims\", ১৯ এপ্রিল ২০২৩"}
    },
    {
      type: "outcome",
      h: {en: "Six months later", bn: "ছয় মাস পর"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "The contract", bn: "চুক্তি"}, choice: "d1", good: ["check"], texts: {
          check: {en: "Shafiq signed the revised contract. Free room, paid overtime. He sends home nearly what the family hoped.", bn: "শফিক নতুন চুক্তিতে সই করেন। থাকা ফ্রি, ওভারটাইমে টাকা আছে। পরিবার যেমন আশা করেছিল, প্রায় তেমন টাকাই তিনি পাঠান।"},
          phone: {en: "The agent's \"all good\" meant nothing abroad. Room and food come out of his salary every month.", bn: "এজেন্টের \"সব ঠিক আছে\" বিদেশে গিয়ে কোনো কাজে আসেনি। প্রতি মাসে থাকার খরচ বেতন থেকে কাটা যায়।"},
          ai2: {en: "The AI's \"looks standard\" didn't help. Deductions and unpaid overtime shrink every pay slip.", bn: "AI-এর \"সাধারণ চুক্তিই মনে হচ্ছে\" কোনো কাজে আসেনি। কাটা টাকা আর বিনা পয়সার ওভারটাইমে প্রতি মাসের বেতন কমে যায়।"},
          _: {en: "Deductions every month, unpaid overtime, and no money to fly home early. He feels trapped.", bn: "প্রতি মাসে কাটা, বিনা পয়সার ওভারটাইম, আর আগেভাগে দেশে ফেরার টাকাও নেই। তাঁর মনে হয় তিনি আটকে গেছেন।"}}},
        {when: {en: "Month 2", bn: "দ্বিতীয় মাস"}, claims: "c1", need: {1: "wrong", 4: "wrong"},
          good: {en: "A contract change arrives. Shafiq compares it clause by clause himself and spots a new deduction.", bn: "চুক্তিতে একটা পরিবর্তন আসে। শফিক নিজেই ধারা ধরে ধরে মিলিয়ে দেখেন, আর নতুন একটা কাটা ধরে ফেলেন।"},
          bad: {en: "A contract change arrives. It reads smoothly in Bangla, and he signs it.", bn: "চুক্তিতে একটা পরিবর্তন আসে। বাংলায় পড়তে সহজ লাগে, তাই তিনি সই করে দেন।"}},
        {when: {en: "Month 3", bn: "তৃতীয় মাস"}, write: "w1", min: 3,
          good: {en: "He helps a roommate read his contract with the same request. They take three questions to the embassy's labour wing.", bn: "একই প্রম্পট দিয়ে তিনি রুমমেটকে তার চুক্তি বুঝতে সাহায্য করেন। তিনটা প্রশ্ন নিয়ে দুজনে দূতাবাসের শ্রম শাখায় যান।"},
          bad: {en: "His roommate gets another smooth summary, and another nasty surprise on payday.", bn: "রুমমেট আরেকটা সুন্দর সামারি পায়, আর বেতনের দিন আরেকটা বাজে চমক।"}},
        {when: {en: "Month 5", bn: "পঞ্চম মাস"}, pick: "p1",
          good: {en: "After a work injury, he asks the hospital for an interpreter. His medicine instructions are clear.", bn: "কাজ করতে গিয়ে আঘাত পাওয়ার পর তিনি হাসপাতালে দোভাষী চান। ওষুধ কীভাবে খেতে হবে, সেটা তাঁর কাছে পরিষ্কার।"},
          bad: {en: "After a work injury, he translates the doctor's note with an app and takes the wrong dose for two days.", bn: "কাজ করতে গিয়ে আঘাত পাওয়ার পর তিনি অ্যাপ দিয়ে ডাক্তারের নোট অনুবাদ করেন, আর দুই দিন ভুল ডোজে ওষুধ খান।"}}
      ],
      trust: {h: {en: "How safe is Shafiq from translation traps now?", bn: "অনুবাদের ফাঁদ থেকে শফিক এখন কতটা নিরাপদ?"}, l: [
        {en: "Exposed. He signs what sounds fine.", bn: "অরক্ষিত। যা শুনতে ভালো লাগে, তাতেই সই করেন।"},
        {en: "Partly safe. He checks some things, not all.", bn: "কিছুটা নিরাপদ। কিছু জিনিস যাচাই করেন, সব না।"},
        {en: "Safe. He compares, asks in writing, and uses people for what matters.", bn: "নিরাপদ। মিলিয়ে দেখেন, লিখিত উত্তর চান, আর জরুরি কিছুতে মানুষের সাহায্য নেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Fluent is not faithful. Compare important text clause by clause.", bn: "পড়তে সহজ মানেই ঠিক না। জরুরি লেখা ধারা ধরে ধরে মিলিয়ে দেখুন।"},
    {en: "Watch the small words about money: costs, deductions, \"unless\", \"at your expense\".", bn: "টাকা নিয়ে ছোট শব্দগুলোর দিকে নজর রাখুন: খরচ, কাটা, \"যদি না\", \"আপনার খরচে\"।"},
    {en: "AI for the gist; a qualified human for anything you sign, submit or swallow.", bn: "মূল কথা বোঝার জন্য AI; যেটায় সই করবেন, যেটা জমা দেবেন বা যে ওষুধ খাবেন, তার জন্য যোগ্য মানুষ।"}
  ],
  tryIt: {en: "Take one paragraph you know well, translate it with AI into another language and back again. Note one thing that changed.", bn: "খুব ভালো করে জানেন এমন একটা অনুচ্ছেদ নিন। AI দিয়ে অন্য ভাষায় অনুবাদ করে আবার বাংলায় ফিরিয়ে আনুন। কী কী বদলে গেল, লিখে রাখুন।"},
  discuss: [
    {en: "Who in your family or village might sign something in a language they can't read? How could you help?", bn: "আপনার পরিবারে বা এলাকায় কে এমন ভাষায় লেখা কিছুতে সই করতে পারেন, যেটা তিনি পড়তে পারেন না? আপনি কীভাবে সাহায্য করতে পারেন?"},
    {en: "Should agencies be required to give contracts in the worker's own language?", bn: "কর্মীর নিজের ভাষায় চুক্তি দেওয়া কি এজেন্সিগুলোর জন্য বাধ্যতামূলক হওয়া উচিত?"},
    {en: "Where at work do you use AI translation today? Which of those uses would worry you now?", bn: "কাজের জায়গায় আজ কোথায় কোথায় AI অনুবাদ ব্যবহার করেন? এখন এর কোনগুলো নিয়ে আপনার চিন্তা হচ্ছে?"}
  ],
  links: [
    {n: "Rest of World: AI translation and asylum claims", u: "https://restofworld.org/2023/ai-translation-errors-afghan-refugees-asylum/", d: {en: "The case from this chapter.", bn: "এই অধ্যায়ের ঘটনা।"}},
    {n: "Google Translate", u: "https://translate.google.com", d: {en: "Useful for a first look. Have a person check anything you will sign.", bn: "প্রথম ধারণা পাওয়ার জন্য কাজের। যেটায় সই করবেন, সেটা মানুষকে দিয়ে যাচাই করান।"}}
  ]
};
