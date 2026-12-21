/* Chapter 6: The voice on the phone.
   Theme: voice cloning and deepfake scams; slowing down; calling back; a family safe word.
   People and numbers are made up. The Arup case is real. */
TBYT.chapters[6] = {
  title: {en: "The voice on the phone", bn: "ফোনের ওই কণ্ঠ"},
  mins: 10,
  screens: [
    {
      type: "scene",
      tag: {en: "Friday, 11:08 pm", bn: "শুক্রবার, রাত ১১:০৮"},
      h: {en: "\"Apu, please, it's me\"", bn: "\"আপু, প্লিজ, আমি\""},
      p: [
        {en: "Nusrat is getting ready for bed when an unknown number calls. She hears her younger brother Rafi. He is crying.", bn: "নুসরাত ঘুমাতে যাবেন, এমন সময় অচেনা নম্বর থেকে ফোন। ওপাশে ছোট ভাই রাফির গলা। সে কাঁদছে।"}
      ],
      mock: {type: "call", name: {en: "Unknown number", bn: "অচেনা নম্বর"}, sub: {en: "+880 1XXX-XXXXXX · 00:41", bn: "+৮৮০ ১XXX-XXXXXX · ০০:৪১"}, lines: [
        {en: "\"Apu, I had an accident on the bike. A man is hurt. The police are here.\"", bn: "\"আপু, বাইকে অ্যাক্সিডেন্ট হয়েছে। একজন লোক আহত। পুলিশ এসেছে।\""},
        {en: "\"They'll let me go if we pay ৳50,000 now. Send it to this bKash, please, in 10 minutes.\"", bn: "\"এখনই ৫০,০০০ টাকা দিলে ছেড়ে দেবে। এই বিকাশে পাঠাও, প্লিজ, ১০ মিনিটের মধ্যে।\""},
        {en: "\"Don't tell Abbu. Please. He'll kill me.\"", bn: "\"আব্বুকে বলো না। প্লিজ। আব্বু আমাকে মেরে ফেলবে।\""}
      ]},
      p2: {en: "It is his voice. His way of saying \"Apu\". Her hands are shaking.", bn: "এটা তো রাফিরই গলা। \"আপু\" ডাকার সেই চেনা ধরন। নুসরাতের হাত কাঁপছে।"},
      note: {en: "People and numbers in this story are made up. The technology is real.", bn: "গল্পের মানুষ আর নম্বর কাল্পনিক। প্রযুক্তিটা সত্যি।"}
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide, fast", bn: "আপনার পালা: দ্রুত সিদ্ধান্ত"},
      h: {en: "You have 10 minutes. What do you do?", bn: "হাতে ১০ মিনিট। কী করবেন?"},
      p: {en: "Go with your first instinct. That is what scammers count on.", bn: "প্রথমে যেটা মাথায় আসে সেটাই বেছে নিন। প্রতারকরা ঠিক এটার ওপরই ভরসা করে।"},
      q: {en: "Nusrat should…", bn: "নুসরাতের উচিত…"},
      opts: [
        {id: "send", s: 0, t: {en: "Send the money now. It's Rafi, there's no time.", bn: "এখনই টাকা পাঠানো। এটা রাফি, সময় নেই।"},
          res: {en: "৳50,000 goes out. Ten minutes later, \"Rafi\" calls again: the injured man needs ৳80,000 more for hospital.", bn: "৫০,০০০ টাকা চলে যায়। দশ মিনিট পর \"রাফি\" আবার ফোন দেয়: আহত লোকটার হাসপাতালের জন্য আরও ৮০,০০০ টাকা লাগবে।"}},
        {id: "quiz", s: 40, t: {en: "Ask the caller a question only Rafi would know.", bn: "ফোনের ওপাশের মানুষটাকে এমন কিছু জিজ্ঞেস করা যা শুধু রাফিই জানে।"},
          res: {en: "Better, but risky. She asks his best friend's name, and the caller knows it. It's on Rafi's public Facebook.", bn: "ভালো চিন্তা, তবে ঝুঁকি আছে। তিনি রাফির সবচেয়ে কাছের বন্ধুর নাম জিজ্ঞেস করেন, আর ওপাশের লোকটা সেটা বলে দেয়। রাফির পাবলিক ফেসবুকেই তো আছে।"}},
        {id: "half", s: 10, t: {en: "Send ৳10,000 to buy time, then check.", bn: "সময় কিনতে আপাতত ১০,০০০ টাকা পাঠানো, তারপর যাচাই করা।"},
          res: {en: "Paying a little tells the scammer the story works. The pressure doubles.", bn: "অল্প টাকা পাঠানো মানে প্রতারককে জানিয়ে দেওয়া যে গল্পটা কাজ করছে। তখন চাপ দ্বিগুণ হয়।"}},
        {id: "callback", s: 100, t: {en: "Hang up. Call Rafi on his saved number, then call Abbu.", bn: "ফোন কেটে দেওয়া। রাফির সেভ করা নম্বরে ফোন দেওয়া, তারপর আব্বুকে।"},
          res: {en: "Rafi answers on the second ring, from a friend's birthday party. He is fine. The \"police\" number is switched off within minutes.", bn: "দ্বিতীয় রিংয়েই রাফি ফোন ধরে, এক বন্ধুর জন্মদিনের পার্টি থেকে। সে একদম ঠিক আছে। কয়েক মিনিটের মধ্যে \"পুলিশ\"-এর নম্বর বন্ধ।"}}
      ],
      after: {h: {en: "The rule that beats any fake", bn: "যে নিয়মে যেকোনো নকল ধরা পড়ে"}, t: {en: "Hang up and call back on a number you already have.", bn: "ফোন কেটে দিন, আর আগে থেকে জানা নম্বরে ফিরতি ফোন দিন।"}},
      learnH: {en: "Why the scam works", bn: "প্রতারণাটা কেন কাজ করে"},
      learn: [
        {en: "Fear + hurry + secrecy shut down careful thinking. That is the design.", bn: "ভয় + তাড়া + গোপনীয়তা, এই তিনটা মিলে মাথা ঠান্ডা রেখে ভাবতে দেয় না। পুরো ফাঁদটাই এভাবে সাজানো।"},
        {en: "A familiar voice used to be proof. With AI voice cloning, it isn't any more.", bn: "একসময় চেনা গলাই ছিল প্রমাণ। AI দিয়ে গলা নকলের যুগে আর না।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "How a cloned-voice scam is built, and how it breaks", bn: "নকল গলার প্রতারণা কীভাবে সাজানো হয়, আর কীভাবে ধরা পড়ে"},
      p: {en: "Voice cloning tools can copy a voice from a short recording, sometimes less than a minute. Turn on the family's defences and watch what changes.", bn: "গলা নকলের টুল ছোট্ট একটা রেকর্ডিং থেকেই গলা নকল করতে পারে, কখনো এক মিনিটেরও কম রেকর্ডিং থেকে। পরিবারের সুরক্ষাগুলো চালু করে দেখুন কী বদলায়।"},
      w: {
        toggles: [
          {id: "word", t: {en: "Family safe word", bn: "পারিবারিক গোপন শব্দ"}, on: false},
          {id: "back", t: {en: "Call back on saved number", bn: "সেভ করা নম্বরে ফিরতি ফোন"}, on: false}
        ],
        nodes: [
          {t: {en: "1. A public video", bn: "১. একটা পাবলিক ভিডিও"}, d: {en: "Rafi talks for 2 minutes in a reel about his bike.", bn: "বাইক নিয়ে একটা রিলে রাফি ২ মিনিট কথা বলেছে।"}},
          {t: {en: "2. The voice is copied", bn: "২. গলা নকল হয়"}, d: {en: "A cloning tool learns his voice in minutes.", bn: "একটা টুল কয়েক মিনিটেই তার গলা শিখে ফেলে।"}, k: "warn"},
          {t: {en: "3. Details are gathered", bn: "৩. তথ্য জোগাড় হয়"}, d: {en: "Sister's name, \"Apu\", father, bike: all public.", bn: "বোনের নাম, \"আপু\" ডাক, বাবা, বাইক: সবই পাবলিক।"}, k: "warn"},
          {t: {en: "4. The panic call", bn: "৪. আতঙ্কের ফোন"}, d: {en: "Accident, police, money in 10 minutes, don't tell anyone.", bn: "অ্যাক্সিডেন্ট, পুলিশ, ১০ মিনিটে টাকা, কাউকে বলা যাবে না।"}, k: "bad"},
          {t: {en: "5. Money sent", bn: "৫. টাকা চলে যায়"}, d: {en: "Mobile money moves in seconds and is hard to get back.", bn: "মোবাইল ব্যাংকিংয়ে টাকা যায় সেকেন্ডে, ফেরত পাওয়া কঠিন।"}, k: "bad", unless: ["word", "back"]},
          {t: {en: "5. \"What's our word?\"", bn: "৫. \"আমাদের শব্দটা কী?\""}, d: {en: "The caller can't answer. Nusrat hangs up.", bn: "ওপাশের লোকটা উত্তর দিতে পারে না। নুসরাত ফোন কেটে দেন।"}, k: "good", need: "word"},
          {t: {en: "6. The real Rafi answers", bn: "৬. আসল রাফি ফোন ধরে"}, d: {en: "One call to his saved number ends the story.", bn: "সেভ করা নম্বরে একটা ফোনেই গল্প শেষ।"}, k: "good", need: "back"}
        ],
        base: {en: "With no defences, the only thing between the scammer and the money is panic.", bn: "কোনো সুরক্ষা না থাকলে প্রতারক আর টাকার মাঝখানে থাকে শুধু আতঙ্ক।"},
        notes: [
          {id: "word", t: {en: "A safe word is agreed face to face and never posted. A cloned voice can copy Rafi, but not a secret he never said online.", bn: "গোপন শব্দ ঠিক করা হয় সামনাসামনি, কোথাও পোস্ট করা হয় না। নকল গলা রাফির মতো শোনাতে পারে, কিন্তু যে কথা কখনো অনলাইনে বলা হয়নি সেটা জানতে পারে না।"}},
          {id: "back", t: {en: "Calling back on a number you already saved works against every version of this scam: voice, video or text.", bn: "আগে থেকে সেভ করা নম্বরে ফিরতি ফোন এই প্রতারণার সব রূপেই কাজ করে: গলা, ভিডিও বা টেক্সট।"}}
        ]
      },
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "Caller ID can be faked too. A known name on the screen is not proof.", bn: "কলার আইডিও নকল করা যায়। স্ক্রিনে চেনা নাম দেখলেই সেটা প্রমাণ না।"},
        {en: "Video calls can be faked as well. Treat any urgent money request the same way.", bn: "ভিডিও কলও নকল করা যায়। টাকার যেকোনো জরুরি অনুরোধকে একই চোখে দেখুন।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check", conf: false,
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Spot the warning signs", bn: "বিপদের সংকেতগুলো চিনুন"},
      p: {en: "Look closer at each part of the call. Is it a warning sign, or does it prove nothing either way?", bn: "ফোনের প্রতিটা অংশ ভালো করে দেখুন। এটা কি বিপদের সংকেত, নাকি কোনো দিকেই কিছু প্রমাণ করে না?"},
      task: {en: "Open each part and judge it.", bn: "প্রতিটা অংশ খুলে বিচার করুন।"},
      openBtn: {en: "Look closer", bn: "ভালো করে দেখুন"},
      trueKey: "sign",
      opts: [{k: "sign", t: {en: "Warning sign", bn: "সতর্ক সংকেত"}}, {k: "nothing", t: {en: "Proves nothing", bn: "কিছুই প্রমাণ করে না"}}],
      resH: {en: "How you read the call", bn: "ফোনটা আপনি কীভাবে বুঝলেন"},
      claims: [
        {a: "sign", t: {en: "\"Send it in 10 minutes.\"", bn: "\"১০ মিনিটের মধ্যে পাঠাও।\""}, src: {en: "A short, hard deadline leaves no time to call anyone.", bn: "ছোট আর কড়া সময়সীমা দিলে কাউকে ফোন করে জিজ্ঞেস করার সময়ই থাকে না।"}, why: {en: "Warning sign. Hurry is the scammer's main tool.", bn: "বিপদের সংকেত। তাড়া দেওয়াই প্রতারকের সবচেয়ে বড় হাতিয়ার।"}},
        {a: "sign", t: {en: "\"Don't tell Abbu.\"", bn: "\"আব্বুকে বলো না।\""}, src: {en: "Secrecy cuts you off from the people who could check.", bn: "গোপন রাখতে বললে, যারা যাচাই করতে পারত তাদের থেকেই আপনি আলাদা হয়ে যান।"}, why: {en: "Warning sign. Real emergencies get easier when more family know.", bn: "বিপদের সংকেত। সত্যিকারের বিপদে পরিবারের বেশি মানুষ জানলে কাজ বরং সহজ হয়।"}},
        {a: "sign", t: {en: "Payment to a personal bKash number", bn: "ব্যক্তিগত বিকাশ নম্বরে টাকা"}, src: {en: "Police and hospitals do not ask for cash by personal mobile money in a phone call.", bn: "পুলিশ বা হাসপাতাল ফোনে কারো ব্যক্তিগত মোবাইল ব্যাংকিং নম্বরে টাকা চায় না।"}, why: {en: "Warning sign. Fast, hard-to-reverse money.", bn: "বিপদের সংকেত। টাকা যায় দ্রুত, ফেরানো কঠিন।"}},
        {a: "nothing", t: {en: "It sounds exactly like Rafi.", bn: "গলা হুবহু রাফির মতো।"}, src: {en: "A cloned voice can sound exactly like him. A real Rafi would too.", bn: "নকল গলাও হুবহু রাফির মতো শোনাতে পারে। আসল রাফিও তো তেমনই শোনায়।"}, why: {en: "Proves nothing. The voice is no longer evidence, in either direction.", bn: "কিছুই প্রমাণ করে না। গলা এখন আর কোনো দিকেই প্রমাণ না।"}},
        {a: "sign", t: {en: "An unknown number", bn: "অচেনা নম্বর"}, src: {en: "\"My phone broke, I'm using the policeman's phone\" is a common line.", bn: "\"আমার ফোন ভেঙে গেছে, পুলিশের ফোন থেকে করছি\": খুব চেনা একটা অজুহাত।"}, why: {en: "Warning sign, mainly because it stops you from seeing his real number. Call that number back.", bn: "বিপদের সংকেত, বিশেষ করে কারণ এতে আপনি তার আসল নম্বরটা দেখতে পান না। ফিরতি ফোনটা দিন সেই আসল নম্বরেই।"}}
      ],
      learnH: {en: "The pattern", bn: "ধরনটা"},
      learn: [
        {en: "Fear, hurry, secrecy and hard-to-reverse money: when these come together, assume a scam until you have called back.", bn: "ভয়, তাড়া, গোপনীয়তা আর এমন টাকা যা ফেরানো কঠিন: এগুলো একসাথে এলে ফিরতি ফোন না দেওয়া পর্যন্ত ধরে নিন এটা প্রতারণা।"}
      ]
    },
    {
      type: "pick", id: "p1", skill: "protect",
      tag: {en: "Your move: protect", bn: "আপনার পালা: সুরক্ষা"},
      h: {en: "What makes the next scam easier?", bn: "কোন জিনিস পরের প্রতারণাটা সহজ করে দেয়?"},
      p: {en: "Rafi checks his own profile. Tap the posts he should hide, limit to friends, or delete.", bn: "রাফি নিজের প্রোফাইল ঘেঁটে দেখছে। যেসব পোস্ট লুকানো, শুধু বন্ধুদের জন্য রাখা বা মুছে ফেলা উচিত, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Limit", bn: "সীমিত"}, off: {en: "Fine", bn: "ঠিক আছে"},
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "What to limit", bn: "কী কী সীমিত করবেন"},
      items: [
        {k: "yes", t: {en: "Public reels where he talks for minutes", bn: "পাবলিক রিল যেখানে সে কয়েক মিনিট কথা বলে"}, why: {en: "Limit to friends. Long, clear speech is ideal material for cloning.", bn: "শুধু বন্ধুদের জন্য রাখুন। লম্বা, পরিষ্কার কথা বলা ভিডিও গলা নকলের জন্য একদম উপযুক্ত।"}},
        {k: "yes", t: {en: "Family members tagged with \"my Apu\", \"Abbu\"", bn: "\"আমার আপু\", \"আব্বু\" লিখে পরিবারের সদস্যদের ট্যাগ"}, why: {en: "Limit. It tells a scammer exactly who to call and what to say.", bn: "সীমিত করুন। এতে প্রতারক জেনে যায় কাকে ফোন দিতে হবে আর কী বলতে হবে।"}},
        {k: "yes", t: {en: "A family group chat named \"Our safe word: Kathal\"", bn: "\"আমাদের গোপন শব্দ: কাঁঠাল\" নামের পারিবারিক গ্রুপ চ্যাট"}, why: {en: "Delete and choose a new word. A safe word written down anywhere online is no longer safe.", bn: "মুছে ফেলে নতুন শব্দ ঠিক করুন। অনলাইনে কোথাও লেখা থাকলে গোপন শব্দ আর গোপন থাকে না।"}},
        {k: "no", t: {en: "A photo of a sunset from his trip, posted after he came home", bn: "ঘুরে আসার পরে পোস্ট করা সূর্যাস্তের ছবি"}, why: {en: "Fine. No voice, no family details, not live.", bn: "ঠিক আছে। এতে গলা নেই, পরিবারের তথ্য নেই, আর এটা লাইভও না।"}},
        {k: "any", t: {en: "\"Happy birthday, bro!\" on his public wall", bn: "পাবলিক ওয়ালে \"শুভ জন্মদিন, ভাই!\""}, why: {en: "Either. Small on its own, but many small details add up.", bn: "দুটোই চলে। একটা পোস্টে তথ্য সামান্য, তবে অনেক সামান্য তথ্য মিলে বড় ছবি তৈরি হয়।"}},
        {k: "yes", t: {en: "Live location: \"Riding to Cox's Bazar alone right now\"", bn: "লাইভ লোকেশন: \"এখন একা কক্সবাজার যাচ্ছি\""}, why: {en: "Limit. It tells scammers when an \"accident\" story will sound believable and when he's hard to reach.", bn: "সীমিত করুন। এতে প্রতারক জেনে যায় কখন \"অ্যাক্সিডেন্ট\"-এর গল্প বিশ্বাসযোগ্য শোনাবে, আর কখন রাফিকে ফোনে পাওয়া কঠিন।"}}
      ],
      good: {en: "Exactly. Less voice, fewer family details, no live trips, and a word that lives only offline.", bn: "একদম ঠিক। গলা কম, পরিবারের তথ্য কম, লাইভ ঘোরাঘুরির খবর নেই, আর গোপন শব্দটা থাকে শুধু অফলাইনে।"},
      miss: {en: "Some posts still hand scammers a script: the voice, the names or the timing.", bn: "কিছু পোস্ট এখনো প্রতারকের হাতে পুরো স্ক্রিপ্ট তুলে দিচ্ছে: গলা, নাম বা সময়।"},
      over: {en: "You hid harmless posts too. Safety doesn't mean disappearing; it means not handing out the script.", bn: "নিরীহ পোস্টও লুকিয়ে ফেলেছেন। নিরাপদ থাকা মানে অদৃশ্য হয়ে যাওয়া না; মানে প্রতারকের হাতে স্ক্রিপ্ট তুলে না দেওয়া।"}
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Ask AI to help write a family safety plan", bn: "পরিবারের নিরাপত্তা প্ল্যান লিখতে AI-এর সাহায্য নিন"},
      p: {en: "Nusrat wants a short, kind message for the family group, especially for Ammu and Abbu. Write her request to the AI.", bn: "নুসরাত পরিবারের গ্রুপে পাঠানোর জন্য ছোট, নরম একটা মেসেজ চান, বিশেষ করে আম্মু-আব্বুর জন্য। AI-কে তাঁর প্রম্পটটা লিখে দিন।"},
      weak: {en: "Weak: \"Write about scams.\"", bn: "দুর্বল প্রম্পট: \"প্রতারণা নিয়ে লেখো।\""},
      ph: {en: "Write the request here…", bn: "এখানে প্রম্পট লিখুন…"},
      resH: {en: "Your request, checked", bn: "আপনার প্রম্পট, যাচাই করে দেখা হলো"},
      parts: [
        {id: "aud", n: {en: "Who it's for", bn: "কার জন্য"}, d: {en: "Says it's for parents or family, in simple words or Bangla.", bn: "বলে দেয় যে মেসেজটা বাবা-মা বা পরিবারের জন্য, সহজ ভাষায় বা বাংলায়।"}, re: "parent|family|ammu|abbu|mother|father|simple|bangla|বাবা|মা|আম্মু|আব্বু|পরিবার|সহজ|বাংলা"},
        {id: "back", n: {en: "Call back", bn: "ফিরতি ফোন"}, d: {en: "Includes: hang up and call back on the saved number.", bn: "এটা থাকে: ফোন কেটে সেভ করা নম্বরে ফিরতি ফোন।"}, re: "call back|callback|saved number|hang up|ফিরতি|কল ব্যাক|সেভ করা|ফোন কেটে|কেটে দিয়ে"},
        {id: "word", n: {en: "Safe word", bn: "গোপন শব্দ"}, d: {en: "Includes a safe word agreed in person, never written online.", bn: "সামনাসামনি ঠিক করা গোপন শব্দের কথা থাকে, যেটা অনলাইনে কখনো লেখা হবে না।"}, re: "safe word|code word|password|secret word|গোপন শব্দ|কোড ওয়ার্ড|সংকেত শব্দ"},
        {id: "money", n: {en: "Money pause", bn: "টাকা পাঠাতে থামা"}, d: {en: "Says no money is sent during an urgent call before checking.", bn: "বলে দেয় যে যাচাইয়ের আগে জরুরি ফোনে কোনো টাকা পাঠানো হবে না।"}, re: "money|send|bkash|nagad|pay|টাকা|বিকাশ|নগদ|পাঠা"},
        {id: "short", n: {en: "Short and kind", bn: "ছোট আর নরম"}, d: {en: "Asks for a short message that doesn't scare people.", bn: "এমন ছোট মেসেজ চায় যা কাউকে ভয় পাইয়ে দেয় না।"}, re: "short|brief|kind|calm|gentle|not scar|few lines|ছোট|সংক্ষেপ|নরম|শান্ত|ভয় না|কয়েক লাইন"}
      ],
      strong: {en: "Help me write a short, calm message in simple Bangla for my family group, mainly for my parents. Explain that scammers can copy a family member's voice. Our plan: 1) if someone calls in a panic asking for money, hang up and call back on their saved number; 2) we agree a family safe word in person and never write it online; 3) never send money by bKash or Nagad during an urgent call before checking. Keep it kind, not scary.", bn: "আমাদের পরিবারের গ্রুপের জন্য, বিশেষ করে বাবা-মায়ের জন্য, সহজ বাংলায় একটা ছোট, শান্ত মেসেজ লিখে দাও। বুঝিয়ে বলো যে প্রতারকরা পরিবারের কারো গলা নকল করতে পারে। আমাদের প্ল্যান: ১) কেউ আতঙ্কে ফোন করে টাকা চাইলে ফোন কেটে দিয়ে তার সেভ করা নম্বরে ফিরতি ফোন দেব; ২) সামনাসামনি একটা পারিবারিক গোপন শব্দ ঠিক করব, আর সেটা অনলাইনে কখনো লিখব না; ৩) যাচাই না করে জরুরি ফোনে বিকাশ বা নগদে কখনো টাকা পাঠাব না। ভয় দেখিয়ে না, নরম সুরে লেখো।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "AI is very good at turning your plan into friendly words for a specific audience.", bn: "নির্দিষ্ট পাঠকের জন্য আপনার প্ল্যানকে বন্ধুর মতো সহজ ভাষায় সাজাতে AI খুব পটু।"},
        {en: "Notice: the safe word itself is NOT in the request. Never type it into any app.", bn: "খেয়াল করুন: গোপন শব্দটা প্রম্পটে নেই। কোনো অ্যাপে এটা কখনো লিখবেন না।"}
      ]
    },
    {
      type: "case",
      h: {en: "A video call full of fake colleagues", bn: "নকল সহকর্মীতে ভরা একটা ভিডিও কল"},
      p: [
        {en: "In early 2024, a finance employee at the Hong Kong office of Arup, a global engineering company, joined a video call with people who looked and sounded like the company's finance chief and other colleagues.", bn: "২০২৪ সালের শুরুতে আন্তর্জাতিক ইঞ্জিনিয়ারিং প্রতিষ্ঠান Arup-এর হংকং অফিসের ফিন্যান্স বিভাগের এক কর্মী একটা ভিডিও কলে যোগ দেন। কলে যাঁরা ছিলেন, তাঁদের দেখতে আর শুনতে একদম কোম্পানির চিফ ফিন্যান্সিয়াল অফিসার আর অন্য সহকর্মীদের মতো।"},
        {en: "They were deepfakes. Following their instructions, the employee made 15 transfers totalling HK$200 million, about US$25 million. Arup confirmed the fraud in May 2024.", bn: "তাঁরা সবাই ছিলেন ডিপফেক। তাঁদের কথামতো ওই কর্মী ১৫ বারে মোট ২০ কোটি হংকং ডলার পাঠিয়ে দেন, যা প্রায় আড়াই কোটি মার্কিন ডলার। ২০২৪ সালের মে মাসে Arup প্রতারণার কথা স্বীকার করে।"},
        {en: "The employee had doubts at first. Seeing familiar faces on video made those doubts go away.", bn: "শুরুতে ওই কর্মীর সন্দেহ হয়েছিল। ভিডিওতে চেনা মুখগুলো দেখে সেই সন্দেহ কেটে যায়।"}
      ],
      lesson: {en: "If faces on a live video can be faked, a voice on the phone can too. Check through a second channel you already trust.", bn: "লাইভ ভিডিওতেই যদি মুখ নকল করা যায়, তাহলে ফোনের গলাও যায়। আগে থেকে বিশ্বাস করেন এমন অন্য কোনো উপায়ে যাচাই করুন।"},
      src: {en: "CNN and The Guardian, February and May 2024; Arup statement, May 2024", bn: "CNN আর The Guardian, ফেব্রুয়ারি ও মে ২০২৪; Arup-এর বিবৃতি, মে ২০২৪"}
    },
    {
      type: "outcome",
      h: {en: "One month later", bn: "এক মাস পর"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "That night", bn: "সেই রাতে"}, choice: "d1", good: ["callback"], texts: {
          callback: {en: "One call to Rafi's saved number. No money lost. Nusrat reports the scam number to the police and the mobile money helpline.", bn: "রাফির সেভ করা নম্বরে একটা ফোন। এক টাকাও যায়নি। নুসরাত প্রতারকের নম্বরটা পুলিশ আর মোবাইল ব্যাংকিংয়ের হেল্পলাইনে জানিয়ে দেন।"},
          send: {en: "৳50,000 is gone, and almost another ৳80,000 before Abbu wakes up and calls Rafi.", bn: "৫০,০০০ টাকা চলে গেছে। আব্বু ঘুম থেকে উঠে রাফিকে ফোন করার আগে আরও প্রায় ৮০,০০০ টাকা যেতে বসেছিল।"},
          half: {en: "৳10,000 is gone, and the pressure only grew. Finally she calls Abbu.", bn: "১০,০০০ টাকা গেছে, চাপ শুধু বেড়েছে। শেষে তিনি আব্বুকে ফোন দেন।"},
          _: {en: "The caller passed her quiz using Rafi's public posts. She hesitates, then calls Abbu just in time.", bn: "রাফির পাবলিক পোস্ট দেখে ওপাশের লোকটা তাঁর প্রশ্নের উত্তর দিয়ে দেয়। তিনি দ্বিধায় পড়ে যান, তারপর ঠিক সময়ে আব্বুকে ফোন দেন।"}}},
        {when: {en: "Next week", bn: "পরের সপ্তাহে"}, write: "w1", min: 3,
          good: {en: "The family message lands well. Ammu even practises: \"Wait, let me call you back.\"", bn: "পরিবারের মেসেজটা সবাই ঠিকভাবে বোঝে। আম্মু তো প্র্যাকটিসও করে ফেলেন: \"দাঁড়াও, আমি তোমাকে ফিরতি ফোন দিচ্ছি।\""},
          bad: {en: "The message is long and scary. Ammu stops reading halfway.", bn: "মেসেজটা লম্বা আর ভয় ধরানো। আম্মু অর্ধেক পড়েই থেমে যান।"}},
        {when: {en: "Three weeks later", bn: "তিন সপ্তাহ পর"}, pick: "p1",
          good: {en: "Another \"Rafi\" call reaches Abbu. He asks for the safe word. The line goes dead.", bn: "আব্বুর কাছে আরেকটা \"রাফি\" ফোন আসে। তিনি গোপন শব্দটা জানতে চান। লাইন কেটে যায়।"},
          bad: {en: "Another \"Rafi\" call reaches Abbu. The caller knows the safe word; it was in the group's name.", bn: "আব্বুর কাছে আরেকটা \"রাফি\" ফোন আসে। ওপাশের লোকটা গোপন শব্দও জানে; সেটা যে গ্রুপের নামেই লেখা ছিল।"}},
        {when: {en: "Looking back", bn: "ফিরে দেখলে"}, claims: "c1", need: {3: "nothing"},
          good: {en: "Nusrat now explains it simply to friends: \"The voice proves nothing. Call back.\"", bn: "নুসরাত এখন বন্ধুদের সহজ করে বলেন: \"গলা শুনে কিছু প্রমাণ হয় না। ফিরতি ফোন দাও।\""},
          bad: {en: "Nusrat still believes she'd recognise a fake voice. Most people can't.", bn: "নুসরাত এখনো ভাবেন নকল গলা শুনলেই তিনি চিনে ফেলবেন। বেশিরভাগ মানুষই পারেন না।"}}
      ],
      trust: {h: {en: "How safe is the family now?", bn: "পরিবার এখন কতটা নিরাপদ?"}, l: [
        {en: "Exposed. Panic and public posts do the scammer's work.", bn: "অরক্ষিত। আতঙ্ক আর পাবলিক পোস্টই প্রতারকের কাজ করে দেয়।"},
        {en: "Partly protected. Some habits are in place, some gaps remain.", bn: "কিছুটা সুরক্ষিত। কিছু অভ্যাস তৈরি হয়েছে, কিছু ফাঁক রয়ে গেছে।"},
        {en: "Protected. Call back, a secret word, and fewer clues online.", bn: "সুরক্ষিত। ফিরতি ফোন, গোপন শব্দ, আর অনলাইনে কম তথ্য।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Urgent money request by phone? Hang up and call back on the number you already have.", bn: "ফোনে জরুরি টাকার অনুরোধ? ফোন কেটে আগে থেকে জানা নম্বরে ফিরতি ফোন দিন।"},
    {en: "Agree a family safe word in person. Never type it anywhere.", bn: "সামনাসামনি একটা পারিবারিক গোপন শব্দ ঠিক করুন। কোথাও কখনো লিখবেন না।"},
    {en: "Fear + hurry + secrecy = slow down. A familiar voice or face is no longer proof.", bn: "ভয় + তাড়া + গোপনীয়তা = থামুন। চেনা গলা বা চেনা মুখ এখন আর প্রমাণ না।"}
  ],
  tryIt: {en: "Tonight, agree a safe word with one family member, face to face. Practise once: \"What's our word?\"", bn: "আজ রাতেই পরিবারের একজনের সাথে সামনাসামনি একটা গোপন শব্দ ঠিক করুন। একবার প্র্যাকটিস করুন: \"আমাদের শব্দটা কী?\""},
  discuss: [
    {en: "Who in your family is most likely to be targeted? How would you explain this to them kindly?", bn: "আপনার পরিবারে কে সবচেয়ে সহজে প্রতারকের শিকার হতে পারেন? তাঁকে কীভাবে নরমভাবে বোঝাবেন?"},
    {en: "At work, what should the rule be when a \"boss\" asks for an urgent transfer by call or video?", bn: "অফিসে কোনো \"বস\" ফোনে বা ভিডিওতে জরুরি টাকা পাঠাতে বললে নিয়মটা কী হওয়া উচিত?"},
    {en: "How much of your voice is public online? Is that a choice you made on purpose?", bn: "অনলাইনে আপনার গলার কতটা পাবলিক? এটা কি আপনি ভেবেচিন্তে ঠিক করেছেন?"}
  ],
  links: [
    {n: "FTC: AI voice scams", u: "https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes", d: {en: "How cloned-voice family scams work.", bn: "নকল গলায় পরিবারের নাম করে প্রতারণা কীভাবে হয়।"}},
    {n: "Fortune: the Arup deepfake", u: "https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/", d: {en: "The case from this chapter.", bn: "এই অধ্যায়ের ঘটনাটা।"}}
  ]
};
