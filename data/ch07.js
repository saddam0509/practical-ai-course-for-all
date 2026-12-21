/* Chapter 7: The viral photo.
   Theme: AI-made images, checking before sharing, and donation scams that ride on them.
   People, numbers and the photo are made up. The Pentagon image case is real. */
TBYT.chapters[7] = {
  title: {en: "The viral photo", bn: "ভাইরাল ছবি"},
  mins: 10,
  screens: [
    {
      type: "scene",
      tag: {en: "Sunday, 9:40 pm", bn: "রবিবার, রাত ৯:৪০"},
      h: {en: "\"Forward to everyone!\"", bn: "\"সবাইকে ফরোয়ার্ড করো!\""},
      p: [
        {en: "There has been heavy flooding in the north-east for three days. Mitu, a second-year student in Sylhet, opens the family WhatsApp group.", bn: "তিন দিন ধরে উত্তর-পূর্বে ভয়াবহ বন্যা। সিলেটের এক বিশ্ববিদ্যালয়ের দ্বিতীয় বর্ষের ছাত্রী মিতু পরিবারের হোয়াটসঅ্যাপ গ্রুপটা খুললেন।"}
      ],
      mock: {type: "phone", app: "wa", name: {en: "Chowdhury Family", bn: "চৌধুরী পরিবার"}, sub: {en: "14 members", bn: "১৪ জন সদস্য"}, msgs: [
        {t: {en: "Boro Khala: [Photo] A little girl holding her baby brother on a tin roof, brown water all around, rain falling.", bn: "বড় খালা: [ছবি] টিনের চালে ছোট্ট একটা মেয়ে, কোলে তার ছোট ভাই, চারপাশে ঘোলা পানি, বৃষ্টি পড়ছে।"}, time: "21:31"},
        {t: {en: "Boro Khala: Forwarded many times: \"Sunamganj right now. These children have been on the roof for 2 days. No boat has come. Send whatever you can to 01XXX-XXXXXX (bKash). Forward to everyone!! 🙏😭\"", bn: "বড় খালা: অনেকবার ফরোয়ার্ড করা: \"এই মুহূর্তে সুনামগঞ্জ। এই বাচ্চারা ২ দিন ধরে চালে। কোনো নৌকা আসেনি। যা পারেন ০১XXX-XXXXXX (বিকাশ) নম্বরে পাঠান। সবাইকে ফরোয়ার্ড করুন!! 🙏😭\""}, time: "21:31"},
        {t: {en: "Chachi: Sent ৳2,000. May Allah help them 🤲", bn: "চাচি: ২,০০০ টাকা পাঠালাম। আল্লাহ ওদের সাহায্য করুন 🤲"}, time: "21:36"},
        {t: {en: "Mama: Forwarded to my office group too.", bn: "মামা: আমার অফিসের গ্রুপেও ফরোয়ার্ড করলাম।"}, time: "21:38"}
      ]},
      p2: {en: "The photo is heartbreaking. The flood is real; Mitu's own friends from Sunamganj are posting about it. But something about the picture feels too perfect.", bn: "ছবিটা দেখলে বুক ফেটে যায়। বন্যাটা সত্যি; সুনামগঞ্জের বন্ধুরাও এ নিয়ে পোস্ট দিচ্ছে। কিন্তু ছবিটা কেমন যেন একটু বেশিই নিখুঁত।"},
      note: {en: "People, numbers and the photo in this story are made up. The technology, and the trick, are real.", bn: "গল্পের মানুষ, নম্বর আর ছবি কাল্পনিক। প্রযুক্তি আর কৌশলটা সত্যি।"}
    },
    {
      type: "pick", id: "p1", skill: "check",
      tag: {en: "Your move: look closely", bn: "আপনার পালা: ভালো করে দেখুন"},
      h: {en: "Which details are worth a second look?", bn: "কোন খুঁটিনাটি আবার দেখার মতো?"},
      p: {en: "Mitu zooms in. Tap the details that are real warning signs. Leave the ones that prove nothing.", bn: "মিতু ছবিটা জুম করে দেখলেন। যেগুলো সত্যিকারের বিপদের সংকেত, সেগুলোতে ট্যাপ করুন। যেগুলো কিছুই প্রমাণ করে না, সেগুলো বাদ রাখুন।"},
      on: {en: "Warning sign", bn: "সতর্ক সংকেত"}, off: {en: "Proves nothing", bn: "কিছু প্রমাণ করে না"},
      onIcon: "⚠", offIcon: "·",
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "What the details tell you", bn: "খুঁটিনাটিগুলো কী বলে"},
      items: [
        {k: "yes", t: {en: "The girl's hand around her brother seems to have six fingers.", bn: "ভাইকে জড়িয়ে ধরা মেয়েটার হাতে যেন ছয়টা আঙুল।"}, why: {en: "Warning sign. Image tools have often got hands wrong. Newer tools make this mistake less, though.", bn: "বিপদের সংকেত। ছবি বানানোর টুল প্রায়ই হাত ভুল আঁকে। তবে নতুন টুলে এই ভুল কমে আসছে।"}},
        {k: "yes", t: {en: "The sign on the shop behind them has letters that look like Bangla but aren't real words.", bn: "পেছনের দোকানের সাইনবোর্ডের অক্ষরগুলো দেখতে বাংলার মতো, কিন্তু কোনো আসল শব্দ না।"}, why: {en: "Warning sign. Garbled writing in the background is a common slip, especially in Bangla.", bn: "বিপদের সংকেত। পেছনের লেখা জগাখিচুড়ি হয়ে যাওয়া খুব সাধারণ ভুল, বিশেষ করে বাংলায়।"}},
        {k: "yes", t: {en: "It is raining hard, but the children's faces are dry and the light is soft, like a studio.", bn: "ঝুম বৃষ্টি হচ্ছে, অথচ বাচ্চাদের মুখ শুকনো, আলোটাও নরম, যেন স্টুডিওতে তোলা।"}, why: {en: "Warning sign. Light and weather that don't match each other are worth noticing.", bn: "বিপদের সংকেত। আলো আর আবহাওয়া না মিললে খেয়াল করা দরকার।"}},
        {k: "no", t: {en: "The photo is a bit blurry and grainy.", bn: "ছবিটা একটু ঝাপসা আর দানাদার।"}, why: {en: "Proves nothing. WhatsApp shrinks photos every time they are forwarded. Real photos get blurry too.", bn: "কিছু প্রমাণ করে না। প্রতিবার ফরোয়ার্ডে হোয়াটসঅ্যাপ ছবি ছোট করে ফেলে। আসল ছবিও ঝাপসা হয়।"}},
        {k: "no", t: {en: "Boro Khala, who never lies, shared it.", bn: "বড় খালা শেয়ার করেছেন, যিনি কখনো মিথ্যা বলেন না।"}, why: {en: "Proves nothing about the photo. Khala is honest, but she did not take it. She is passing on what reached her.", bn: "ছবিটা নিয়ে কিছু প্রমাণ করে না। খালা সৎ মানুষ, কিন্তু ছবিটা তো তিনি তোলেননি। তাঁর কাছে যা এসেছে, সেটাই পাঠিয়েছেন।"}},
        {k: "no", t: {en: "It says \"Forwarded many times\".", bn: "লেখা আছে \"অনেকবার ফরোয়ার্ড করা\"।"}, why: {en: "Proves nothing by itself. It only means the original source is now far away. That's a reason to check, not proof it's fake.", bn: "এটা একা কিছু প্রমাণ করে না। শুধু বোঝায় যে আসল সোর্স এখন অনেক দূরে। এটা যাচাই করার কারণ, নকলের প্রমাণ না।"}}
      ],
      good: {en: "Sharp eyes. You found the slips and didn't blame the blur or the sender.", bn: "তীক্ষ্ণ চোখ। ভুলগুলো ধরেছেন, আবার ঝাপসা ভাব বা যিনি পাঠিয়েছেন তাঁকে দোষও দেননি।"},
      miss: {en: "Some slips got past you: hands, writing, and light that doesn't match the weather are classic places to look.", bn: "কিছু ভুল চোখ এড়িয়ে গেছে: হাত, লেখা আর আবহাওয়ার সাথে না মেলা আলো, এগুলোই আগে দেখার জায়গা।"},
      over: {en: "Careful: blur, a forward label or a trusted sender doesn't make a photo fake. Calling real photos fake hurts real victims.", bn: "সাবধান: ঝাপসা ভাব, ফরোয়ার্ড লেবেল বা বিশ্বস্ত কেউ পাঠালেই ছবি নকল হয়ে যায় না। আসল ছবিকে নকল বললে সত্যিকারের বিপদে পড়া মানুষগুলোর ক্ষতি হয়।"},
      learnH: {en: "The bigger lesson", bn: "বড় শিক্ষা"},
      learn: [
        {en: "Spotting slips helps today, but each new tool makes fewer of them. No visible mistakes does NOT mean real.", bn: "ভুল ধরার কৌশল আজ কাজে দেয়, কিন্তু প্রতিটা নতুন টুল আরও কম ভুল করে। চোখে কোনো ভুল না পড়লেই ছবি আসল, এমন না।"},
        {en: "So the stronger habit is to check where a photo came from, not only how it looks.", bn: "তাই বেশি কাজের অভ্যাস হলো ছবিটা কোথা থেকে এসেছে সেটা দেখা, শুধু দেখতে কেমন সেটা না।"}
      ]
    },
    {
      type: "hood", anim: "noise",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "How an image generator turns noise into a \"photo\"", bn: "ছবি বানানোর AI কীভাবে এলোমেলো দানা থেকে \"ছবি\" বানায়"},
      p: {en: "Many image tools start from pure random noise. Step by step, they remove a little noise, guided by the words you typed, until a picture appears. No camera, no place, no moment in time.", bn: "অনেক ছবি বানানোর টুল শুরু করে পুরোপুরি এলোমেলো দানা থেকে। আপনার লেখা শব্দ দেখে ধাপে ধাপে একটু একটু করে দানা সরায়, যতক্ষণ না একটা ছবি ফুটে ওঠে। এখানে কোনো ক্যামেরা নেই, কোনো জায়গা নেই, কোনো মুহূর্ত নেই।"},
      w: {
        stepLabel: {en: "Step {n} of {t}", bn: "ধাপ {n} / {t}"},
        steps: [
          {en: "Start: pure random noise. Prompt: \"children on a roof in a flood, rain, photo\"", bn: "শুরু: পুরোপুরি এলোমেলো দানা। প্রম্পট: \"বন্যায় চালের ওপর বাচ্চারা, বৃষ্টি, ছবি\""},
          {en: "The model guesses which noise to remove, based on millions of photos it learned from.", bn: "লাখ লাখ ছবি দেখে যা শিখেছে, তার ভিত্তিতে মডেল আন্দাজ করে কোন দানা সরাতে হবে।"},
          {en: "Rough shapes appear: sky on top, water below.", bn: "মোটা দাগে আকার ফুটে ওঠে: ওপরে আকাশ, নিচে পানি।"},
          {en: "A roof and a house take shape, because floods in its training data often had them.", bn: "চাল আর ঘরের আকার আসে, কারণ শেখার সময় দেখা বন্যার ছবিতে প্রায়ই এগুলো ছিল।"},
          {en: "Details fill in. This is where hands and writing can go wrong.", bn: "খুঁটিনাটি ভরে ওঠে। হাত আর লেখায় ভুল হয় ঠিক এই ধাপেই।"},
          {en: "Done: a believable \"photo\" of a moment that never happened.", bn: "শেষ: যে মুহূর্ত কখনো ঘটেনি, তার একটা বিশ্বাসযোগ্য \"ছবি\"।"}
        ],
        note: {en: "A simplified picture. Real tools use many more steps and millions of tiny dots, and finish in seconds.", bn: "এটা সহজ করে দেখানো। আসল টুল অনেক বেশি ধাপ আর লাখ লাখ ছোট বিন্দু নিয়ে কাজ করে, আর কয়েক সেকেন্ডেই শেষ করে।"}
      },
      learnH: {en: "Remember", bn: "মনে রাখুন"},
      learn: [
        {en: "The model makes what is typical, not what is true. It has never seen this flood.", bn: "মডেল বানায় সাধারণত যেমন হয় তেমন ছবি, যা সত্যি তেমন না। এই বন্যা সে কখনো দেখেইনি।"},
        {en: "Anyone can make such an image in seconds, for free. That is why a dramatic picture alone is no longer evidence.", bn: "যে কেউ কয়েক সেকেন্ডে, বিনা পয়সায় এমন ছবি বানাতে পারে। তাই একটা নাটকীয় ছবি একা আর কোনো প্রমাণ না।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check", conf: false,
      tag: {en: "Your move: check the source", bn: "আপনার পালা: সোর্স যাচাই"},
      h: {en: "Mitu runs a reverse image search", bn: "মিতু ছবি দিয়ে উল্টো সার্চ করলেন"},
      p: {en: "She long-presses the photo and searches with it (Google Lens works on most phones). Here is what comes back. For each clue: what does it tell you about THIS photo?", bn: "তিনি ছবিতে চেপে ধরে ছবিটা দিয়েই সার্চ করলেন (বেশিরভাগ ফোনে গুগল লেন্স কাজ করে)। ফলাফল এল। প্রতিটা ফলাফল দেখে ভাবুন: এটা এই ছবিটা নিয়ে কী বলে?"},
      mock: {type: "search", q: {en: "[Search by image]", bn: "[ছবি দিয়ে সার্চ]"}, results: [
        {site: {en: "Instagram · @dreamlens.art", bn: "ইনস্টাগ্রাম · @dreamlens.art"}, date: {en: "5 days ago", bn: "৫ দিন আগে"}, title: {en: "\"Hope above water\" 🌧️ #aiart #midnightprompts", bn: "\"পানির ওপরে আশা\" 🌧️ #aiart #midnightprompts"}, snip: {en: "Same image, sharper. Bio: \"Digital dreams. All images made with AI.\"", bn: "একই ছবি, আরও পরিষ্কার। বায়োতে লেখা: \"ডিজিটাল স্বপ্ন। সব ছবি AI দিয়ে বানানো।\""}},
        {site: {en: "Facebook", bn: "ফেসবুক"}, date: {en: "2 days ago", bn: "২ দিন আগে"}, title: {en: "\"Sunamganj now!! Donate!!\" · 12K shares", bn: "\"এখন সুনামগঞ্জ!! দান করুন!!\" · ১২ হাজার শেয়ার"}, snip: {en: "Cropped to hide the corner. A bKash number added in red.", bn: "কোণাটা কেটে ফেলা। ওপরে লাল রঙে একটা বিকাশ নম্বর বসানো।"}},
        {site: {en: "News sites", bn: "সংবাদ সাইট"}, date: {en: "today", bn: "আজ"}, title: {en: "Flood: thousands stranded in Sunamganj, Sylhet", bn: "বন্যা: সুনামগঞ্জ, সিলেটে হাজারো মানুষ আটকে"}, snip: {en: "Many real photos from reporters. This photo is not among them.", bn: "সাংবাদিকদের তোলা অনেক আসল ছবি। এই ছবিটা সেগুলোর মধ্যে নেই।"}}
      ]},
      task: {en: "Open each clue and judge it.", bn: "প্রতিটা ফলাফল খুলে বিচার করুন।"},
      openBtn: {en: "Look closer", bn: "ভালো করে দেখুন"},
      trueKey: "real",
      opts: [{k: "ai", t: {en: "Points to AI-made", bn: "AI দিয়ে বানানোর দিকে ইঙ্গিত দেয়"}}, {k: "real", t: {en: "Points to a real photo", bn: "আসল ছবির দিকে ইঙ্গিত দেয়"}}, {k: "none", t: {en: "Says nothing about this photo", bn: "এই ছবি নিয়ে কিছু বলে না"}}],
      resH: {en: "How you read the clues", bn: "ফলাফলগুলো আপনি কীভাবে বুঝলেন"},
      claims: [
        {a: "ai", t: {en: "The earliest copy was posted 5 days ago, before the flood began, by an account that says all its images are made with AI.", bn: "সবচেয়ে পুরোনো কপিটা পোস্ট হয়েছে ৫ দিন আগে, বন্যা শুরুর আগেই, এমন একটা অ্যাকাউন্ট থেকে যারা নিজেরাই বলে তাদের সব ছবি AI দিয়ে বানানো।"}, src: {en: "The search results are sorted by date. The art account's post is the oldest and the sharpest.", bn: "সার্চের ফলাফল তারিখ ধরে সাজানো। আর্ট অ্যাকাউন্টের পোস্টটাই সবচেয়ে পুরোনো আর সবচেয়ে পরিষ্কার।"}, why: {en: "This is the strongest clue. A photo can't show a flood that hadn't started yet.", bn: "এটাই সবচেয়ে শক্ত সূত্র। যে বন্যা তখনো শুরুই হয়নি, এটা তার ছবি হতে পারে না।"}},
        {a: "none", t: {en: "The photo has been shared 12,000 times on Facebook.", bn: "ছবিটা ফেসবুকে ১২,০০০ বার শেয়ার হয়েছে।"}, src: {en: "Most shares come from pages that also post prize giveaways.", bn: "বেশিরভাগ শেয়ার এসেছে এমন পেজ থেকে, যারা গিভঅ্যাওয়ের পোস্টও দেয়।"}, why: {en: "Shares measure how strongly people feel, not whether it's true.", bn: "শেয়ারের সংখ্যা বোঝায় মানুষ কতটা আবেগে ভেসেছে, ছবিটা সত্যি কিনা সেটা না।"}},
        {a: "ai", t: {en: "The Facebook version is cropped, and a bKash number was added on top.", bn: "ফেসবুকের কপিটা কাটা, আর ওপরে একটা বিকাশ নম্বর বসানো।"}, src: {en: "Put side by side, the corner of the original shows a small \"dreamlens\" watermark. The Facebook copy cuts exactly that corner off.", bn: "পাশাপাশি রাখলে আসল ছবির কোণায় ছোট্ট একটা \"dreamlens\" ওয়াটারমার্ক দেখা যায়। ফেসবুকের কপিতে ঠিক ওই কোণাটাই কেটে ফেলা হয়েছে।"}, why: {en: "Someone hid where it came from on purpose. That is a sign of a scam built on top of an AI image.", bn: "কেউ ইচ্ছে করে সোর্সটা লুকিয়েছে। AI ছবি দিয়ে প্রতারণার এটা একটা চেনা লক্ষণ।"}},
        {a: "none", t: {en: "News sites confirm a real, serious flood in Sunamganj today.", bn: "নিউজ সাইটগুলো জানাচ্ছে আজ সুনামগঞ্জে সত্যিই ভয়াবহ বন্যা।"}, src: {en: "Many reports with reporters' own photos. This photo isn't one of them.", bn: "সাংবাদিকদের নিজেদের তোলা ছবিসহ অনেক রিপোর্ট। এই ছবিটা সেগুলোর একটা না।"}, why: {en: "The trap. The flood is real, but that doesn't make this photo real. Scams love real disasters.", bn: "ফাঁদটা এখানেই। বন্যা সত্যি, কিন্তু তাতে এই ছবি সত্যি হয়ে যায় না। প্রতারকরা সত্যিকারের দুর্যোগকেই কাজে লাগায়।"}},
        {a: "none", t: {en: "A reply under the Facebook post says: \"I'm from Sunamganj, I know this family!\"", bn: "ফেসবুক পোস্টের নিচে একটা কমেন্ট: \"আমি সুনামগঞ্জের, এই পরিবারকে চিনি!\""}, src: {en: "The account was created last week and has no friends or other posts.", bn: "অ্যাকাউন্টটা খোলা হয়েছে গত সপ্তাহে, কোনো বন্ধু নেই, অন্য কোনো পোস্টও নেই।"}, why: {en: "Says nothing reliable. Anyone can comment anything, and scammers often add fake \"witnesses\".", bn: "ভরসা করার মতো কিছু বলে না। যে কেউ যা খুশি কমেন্ট করতে পারে, আর প্রতারকরা প্রায়ই নকল \"সাক্ষী\" জুড়ে দেয়।"}}
      ],
      learnH: {en: "Check the source, not just the picture", bn: "শুধু ছবি না, সোর্স যাচাই করুন"},
      learn: [
        {en: "Reverse image search: find the earliest copy and who posted it. Dates are powerful.", bn: "ছবি দিয়ে উল্টো সার্চ করুন: সবচেয়ে পুরোনো কপি আর কে পোস্ট করেছে সেটা খুঁজুন। তারিখ খুব শক্ত সূত্র।"},
        {en: "Real news photos usually come with a photographer's name or an agency. Ask: who took this, and where was it first published?", bn: "আসল খবরের ছবিতে সাধারণত ফটোগ্রাফার বা সংবাদ সংস্থার নাম থাকে। জিজ্ঞেস করুন: কে তুলেছে, প্রথম কোথায় ছাপা হয়েছে?"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "What does Mitu do in the family group?", bn: "পরিবারের গ্রুপে মিতু কী করবেন?"},
      p: {en: "Chachi already sent ৳2,000. Mama forwarded it to his office. Khala means well.", bn: "চাচি এর মধ্যেই ২,০০০ টাকা পাঠিয়ে দিয়েছেন। মামা অফিসের গ্রুপে ফরোয়ার্ড করেছেন। খালার মনটা ভালো।"},
      q: {en: "Mitu should…", bn: "মিতুর উচিত…"},
      opts: [
        {id: "fwd", s: 0, t: {en: "Forward it to her university group too. Even if it's not this exact family, the flood is real.", bn: "বিশ্ববিদ্যালয়ের গ্রুপেও ফরোয়ার্ড করা। এই পরিবার না হলেও বন্যা তো সত্যি।"},
          res: {en: "Forty more people see it. Three of her classmates send money to the scammer's number.", bn: "আরও চল্লিশজন দেখে। তাঁর তিন সহপাঠী প্রতারকের নম্বরে টাকা পাঠায়।"}},
        {id: "quiet", s: 30, t: {en: "Say nothing. It's awkward to correct an elder.", bn: "কিছু না বলা। বড়দের ভুল ধরাটা অস্বস্তির।"},
          res: {en: "No arguments, but by morning two more relatives have sent money, and the photo is in five more groups.", bn: "কোনো তর্ক হয় না, কিন্তু সকালের মধ্যে আরও দুই আত্মীয় টাকা পাঠান, আর ছবিটা আরও পাঁচটা গ্রুপে ছড়িয়ে পড়ে।"}},
        {id: "shout", s: 40, t: {en: "Reply: \"FAKE!!! This is AI. Don't you people check anything?\"", bn: "উত্তর: \"ভুয়া!!! এটা AI। আপনারা কি কিছুই যাচাই করেন না?\""},
          res: {en: "She's right about the photo, but Khala feels insulted and leaves the group. Mama replies: \"Then send proof.\" The thread becomes a fight.", bn: "ছবি নিয়ে তিনি ঠিক, কিন্তু খালা অপমানিত হয়ে গ্রুপ ছেড়ে দেন। মামা লেখেন: \"তাহলে প্রমাণ দাও।\" কথাবার্তা ঝগড়ায় গিয়ে ঠেকে।"}},
        {id: "kind", s: 100, t: {en: "Reply kindly with what she found, the original post, and a trusted way to help flood victims.", bn: "নরমভাবে জানানো তিনি কী পেয়েছেন, আসল পোস্টটা দেখানো, আর বন্যার্তদের সাহায্য করার একটা বিশ্বস্ত উপায় বলে দেওয়া।"},
          res: {en: "Khala replies: \"Oh no, I didn't know. Thank you, ma.\" Chachi calls bKash's helpline about her payment. Mama posts a correction in his office group.", bn: "খালা লেখেন: \"হায় হায়, জানতাম না। ধন্যবাদ মা।\" চাচি তাঁর পাঠানো টাকা নিয়ে বিকাশের হেল্পলাইনে ফোন দেন। মামা অফিসের গ্রুপে ভুলটা শুধরে দেন।"}}
      ],
      after: {h: {en: "Correct the photo, protect the person", bn: "ছবি শুধরে দিন, মানুষটাকে আগলে রাখুন"}, t: {en: "Show what you found, thank them for caring, and give the good feeling somewhere real to go.", bn: "যা পেয়েছেন দেখান, তাঁদের মমতার জন্য ধন্যবাদ দিন, আর সাহায্যের ইচ্ছাটাকে সত্যিকারের কোনো পথে নিয়ে যান।"}},
      learnH: {en: "Why the kind reply works", bn: "নরম উত্তর কেন কাজ করে"},
      learn: [
        {en: "People defend themselves when they feel stupid. They change their minds when they feel respected.", bn: "নিজেকে বোকা মনে হলে মানুষ নিজেকে আড়াল করতে চায়। সম্মান পেলে মত বদলায়।"},
        {en: "The urge to help is good. Don't kill it; redirect it to a real relief organisation.", bn: "সাহায্যের ইচ্ছাটা ভালো। সেটা নষ্ট করবেন না; কোনো আসল ত্রাণ সংস্থার দিকে ঘুরিয়ে দিন।"}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Ask AI to help word the reply", bn: "উত্তরটা সাজাতে AI-এর সাহায্য নিন"},
      p: {en: "Mitu wants a reply that is gentle with Khala but clear for everyone. Write her request to an AI chat.", bn: "মিতু এমন একটা উত্তর চান যা খালার প্রতি নরম, কিন্তু সবার কাছে পরিষ্কার। AI চ্যাটে তাঁর প্রম্পটটা লিখে দিন।"},
      weak: {en: "Weak: \"Tell my family the photo is fake.\"", bn: "দুর্বল প্রম্পট: \"পরিবারকে বলো ছবিটা ভুয়া।\""},
      ph: {en: "Write the request here…", bn: "এখানে প্রম্পট লিখুন…"},
      resH: {en: "Your request, checked", bn: "আপনার প্রম্পট, যাচাই করে দেখা হলো"},
      parts: [
        {id: "tone", n: {en: "Respectful tone", bn: "সম্মানের সুর"}, d: {en: "Asks for a kind, respectful message that doesn't embarrass anyone.", bn: "এমন নরম, সম্মান রেখে লেখা মেসেজ চায় যাতে কেউ লজ্জা না পায়।"}, re: "kind|respect|polite|gentle|not embarrass|don't embarrass|not blame|warm|নরম|সম্মান|ভদ্র|লজ্জা|দোষ না|আদব"},
        {id: "who", n: {en: "Audience", bn: "পাঠক"}, d: {en: "Says it's for a family group with elders, in simple Bangla.", bn: "বলে দেয় এটা বড়দের নিয়ে পরিবারের গ্রুপের জন্য, সহজ বাংলায়।"}, re: "family|khala|aunt|elder|relative|bangla|simple|পরিবার|খালা|বড়|আত্মীয়|বাংলা|সহজ"},
        {id: "proof", n: {en: "The evidence", bn: "প্রমাণ"}, d: {en: "Includes what she found: earliest post by an AI art account, before the flood.", bn: "যা পাওয়া গেছে তা থাকে: বন্যার আগেই AI আর্ট অ্যাকাউন্টের সবচেয়ে পুরোনো পোস্ট।"}, re: "reverse|search|earliest|original|first post|ai art|account|before the flood|5 days|watermark|সার্চ|পুরোনো|মূল|প্রথম|অ্যাকাউন্ট|বন্যার আগে|জলছাপ"},
        {id: "help", n: {en: "A real way to help", bn: "সাহায্যের আসল পথ"}, d: {en: "Asks to point people to a trusted, registered relief organisation.", bn: "বিশ্বস্ত, নিবন্ধিত ত্রাণ সংস্থার কথা বলে দিতে বলে।"}, re: "relief|charity|organi[sz]ation|official|registered|trusted|donate|red crescent|ত্রাণ|সংস্থা|অফিশিয়াল|নিবন্ধিত|বিশ্বস্ত|দান"},
        {id: "money", n: {en: "Those who paid", bn: "যাঁরা টাকা দিয়েছেন"}, d: {en: "Mentions what to do if someone already sent money.", bn: "কেউ টাকা পাঠিয়ে থাকলে কী করতে হবে, সেটা বলে।"}, re: "already sent|already paid|sent money|helpline|report|bkash|chachi|refund|টাকা পাঠি|হেল্পলাইন|রিপোর্ট|বিকাশ|চাচি"}
      ],
      strong: {en: "Help me write a short, kind WhatsApp reply in simple Bangla for my family group. My aunt (Khala), whom I respect a lot, shared a flood photo asking for bKash donations. A reverse image search shows the earliest copy was posted 5 days ago, before the flood started, by an Instagram account that makes AI art, and the donation post cut off its watermark. Please: thank her for caring, explain gently that this photo is AI-made and the number is not a relief fund, suggest donating through a trusted, registered relief organisation's official page instead, and say that anyone who already sent money should call the bKash helpline and report the number. Don't blame or embarrass anyone. Keep it under 80 words.", bn: "আমাদের পরিবারের গ্রুপের জন্য সহজ বাংলায় একটা ছোট, নরম হোয়াটসঅ্যাপ উত্তর লিখে দাও। আমার খালা, যাঁকে আমি খুব সম্মান করি, বিকাশে দান চেয়ে একটা বন্যার ছবি শেয়ার করেছেন। ছবি দিয়ে সার্চ করে দেখেছি, সবচেয়ে পুরোনো কপিটা ৫ দিন আগে, বন্যা শুরুর আগেই, AI ছবি বানায় এমন একটা ইনস্টাগ্রাম অ্যাকাউন্ট থেকে পোস্ট হয়েছে, আর দানের পোস্টে তাদের ওয়াটারমার্ক কেটে ফেলা হয়েছে। খালার মমতার জন্য ধন্যবাদ দাও, নরমভাবে বলো ছবিটা AI দিয়ে বানানো আর নম্বরটা কোনো ত্রাণ তহবিলের না, তার বদলে কোনো বিশ্বস্ত, নিবন্ধিত ত্রাণ সংস্থার অফিশিয়াল পেজে দান করার কথা বলো, আর যাঁরা এর মধ্যেই টাকা পাঠিয়েছেন তাঁদের বিকাশ হেল্পলাইনে ফোন করে নম্বরটা রিপোর্ট করতে বলো। কাউকে দোষ দেবে না, লজ্জাও দেবে না। ৮০ শব্দের মধ্যে রাখো।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "You give the AI the facts you checked. It helps with the tone, which is the hard part in a family group.", bn: "যাচাই করা তথ্য আপনি নিজেই AI-কে দিচ্ছেন। AI শুধু সুরটা ঠিক রাখতে সাহায্য করছে, আর পরিবারের গ্রুপে ওটাই সবচেয়ে কঠিন কাজ।"},
        {en: "Don't ask the AI \"is this photo fake?\" and trust the answer. AI tools can't reliably tell either. Your search is the evidence.", bn: "AI-কে \"এই ছবি কি নকল?\" জিজ্ঞেস করে উত্তরটায় ভরসা করবেন না। AI টুলও এটা নির্ভরযোগ্যভাবে বলতে পারে না। আপনার সার্চটাই প্রমাণ।"}
      ]
    },
    {
      type: "pick", id: "p2", skill: "protect",
      tag: {en: "Your move: protect", bn: "আপনার পালা: সুরক্ষা"},
      h: {en: "Before you give to any appeal", bn: "যেকোনো আবেদনে দান করার আগে"},
      p: {en: "Mitu writes a short checklist for her family's next flood appeal. Tap the checks that really protect your money.", bn: "পরের বন্যার আবেদনের জন্য মিতু পরিবারের সবার জন্য একটা ছোট চেকলিস্ট বানাচ্ছেন। যেসব যাচাই সত্যিই আপনার টাকা বাঁচায়, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Keep it", bn: "রাখুন"}, off: {en: "Doesn't help", bn: "কাজে আসে না"},
      onIcon: "✓", offIcon: "✕",
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "A checklist that protects", bn: "যে চেকলিস্ট টাকা বাঁচায়"},
      items: [
        {k: "yes", t: {en: "Give through an organisation you can look up yourself, on its own website or official page.", bn: "এমন সংস্থার মাধ্যমে দিন যাকে আপনি নিজে খুঁজে বের করেছেন, তাদের নিজস্ব ওয়েবসাইট বা অফিশিয়াল পেজ থেকে।"}, why: {en: "Yes. You find the payment details yourself, instead of trusting a number that came to you.", bn: "হ্যাঁ। যে নম্বর আপনার কাছে এসেছে তাতে ভরসা না করে আপনি নিজেই পেমেন্টের তথ্য খুঁজে নিচ্ছেন।"}},
        {k: "yes", t: {en: "Be careful with personal mobile numbers in forwarded appeals.", bn: "ফরোয়ার্ড করা আবেদনে কারো ব্যক্তিগত মোবাইল নম্বর দেখলে সাবধান হন।"}, why: {en: "Yes. Real relief groups usually publish their payment details on their own channels. If it's a person you know, call them first.", bn: "হ্যাঁ। আসল ত্রাণ দল সাধারণত নিজেদের অফিশিয়াল জায়গায় পেমেন্টের তথ্য দেয়। পরিচিত কেউ হলে আগে তাঁকে ফোন দিন।"}},
        {k: "yes", t: {en: "Pause when a message says \"right now\" or \"forward to everyone\".", bn: "মেসেজে \"এখনই\" বা \"সবাইকে ফরোয়ার্ড করুন\" দেখলে থামুন।"}, why: {en: "Yes. Pressure is a tool. Real needs are still real an hour later, after you've checked.", bn: "হ্যাঁ। তাড়া দেওয়াটা একটা কৌশল। যাচাই করতে এক ঘণ্টা লাগলেও সত্যিকারের প্রয়োজন সত্যিই থাকে।"}},
        {k: "yes", t: {en: "If you already paid a scam number, call your mobile money helpline and report the number quickly.", bn: "প্রতারকের নম্বরে টাকা পাঠিয়ে ফেললে দ্রুত মোবাইল ব্যাংকিংয়ের হেল্পলাইনে ফোন দিয়ে নম্বরটা রিপোর্ট করুন।"}, why: {en: "Yes. Acting fast gives the best chance, and reporting can protect the next person.", bn: "হ্যাঁ। দ্রুত ব্যবস্থা নিলে টাকা ফেরানোর সম্ভাবনা সবচেয়ে বেশি, আর রিপোর্ট করলে পরের মানুষটা বেঁচে যেতে পারে।"}},
        {k: "no", t: {en: "Check that the photo looks real and emotional.", bn: "দেখুন ছবিটা আসল আর আবেগময় লাগে কিনা।"}, why: {en: "Doesn't help. AI images look real and are made to be emotional.", bn: "কাজে আসে না। AI ছবি আসলের মতোই লাগে, আর ইচ্ছে করেই আবেগময় করে বানানো হয়।"}},
        {k: "no", t: {en: "Check that many people have already shared it.", bn: "দেখুন এর মধ্যেই অনেকে শেয়ার করেছে কিনা।"}, why: {en: "Doesn't help. Scams spread exactly because people share before checking.", bn: "কাজে আসে না। মানুষ যাচাই না করে শেয়ার করে বলেই প্রতারণা ছড়ায়।"}}
      ],
      good: {en: "A checklist the whole family can use. The money goes where it should.", bn: "পুরো পরিবার কাজে লাগাতে পারবে এমন চেকলিস্ট। টাকা যাবে ঠিক জায়গায়।"},
      miss: {en: "You skipped a check that really protects money: finding the organisation yourself, doubting personal numbers, pausing, or reporting fast.", bn: "সত্যিই টাকা বাঁচায় এমন একটা যাচাই বাদ পড়েছে: নিজে সংস্থা খোঁজা, ব্যক্তিগত নম্বরে সন্দেহ, থেমে ভাবা, বা দ্রুত রিপোর্ট।"},
      over: {en: "How a photo looks, or how many shared it, can't protect you. Scammers control both.", bn: "ছবি দেখতে কেমন বা কতজন শেয়ার করেছে, এসব আপনাকে বাঁচাতে পারে না। দুটোই প্রতারকের হাতে।"}
    },
    {
      type: "case",
      h: {en: "The \"explosion\" that never happened", bn: "যে \"বিস্ফোরণ\" কখনো ঘটেনি"},
      p: [
        {en: "On 22 May 2023, an image of black smoke rising near the Pentagon, the US defence headquarters, spread fast on Twitter. Some accounts with blue \"verified\" ticks shared it as breaking news.", bn: "২০২৩ সালের ২২ মে যুক্তরাষ্ট্রের প্রতিরক্ষা সদর দপ্তর পেন্টাগনের কাছে কালো ধোঁয়া ওঠার একটা ছবি টুইটারে হু হু করে ছড়িয়ে পড়ে। নীল \"ভেরিফায়েড\" ব্যাজওয়ালা কিছু অ্যাকাউন্ট এটাকে ব্রেকিং নিউজ হিসেবে শেয়ার করে।"},
        {en: "There was no explosion. The local fire department said so publicly, and experts pointed to signs that the image was likely made with AI, such as a fence that melted into the pavement.", bn: "কোনো বিস্ফোরণই হয়নি। স্থানীয় ফায়ার সার্ভিস প্রকাশ্যে সেটা জানায়, আর বিশেষজ্ঞরা দেখান ছবিটা সম্ভবত AI দিয়ে বানানো, যেমন একটা বেড়া ফুটপাতের সাথে গলে মিশে গেছে।"},
        {en: "In the minutes it spread, US stock markets dipped briefly before recovering.", bn: "যে কয়েক মিনিট ছবিটা ছড়াচ্ছিল, তার মধ্যে মার্কিন শেয়ারবাজার অল্প সময়ের জন্য পড়ে যায়, তারপর আবার ঠিক হয়।"}
      ],
      lesson: {en: "One fake image moved markets for a few minutes. A blue tick, or a trusted relative, is not a source. Check who first published it.", bn: "একটা নকল ছবি কয়েক মিনিটের জন্য বাজার নাড়িয়ে দিয়েছিল। নীল ব্যাজ বা বিশ্বস্ত আত্মীয় কোনো সোর্স না। কে প্রথম প্রকাশ করেছে, সেটা যাচাই করুন।"},
      src: {en: "NPR and Bloomberg, 22 May 2023", bn: "NPR আর Bloomberg, ২২ মে ২০২৩"}
    },
    {
      type: "outcome",
      h: {en: "One week later", bn: "এক সপ্তাহ পর"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "That night", bn: "সেই রাতে"}, choice: "d1", good: ["kind"], texts: {
          kind: {en: "The family thread calms down. Khala even forwards Mitu's message to her own friends' group.", bn: "পরিবারের গ্রুপ শান্ত হয়। খালা নিজেই মিতুর মেসেজটা তাঁর বান্ধবীদের গ্রুপে ফরোয়ার্ড করেন।"},
          fwd: {en: "The scam number collects money from Mitu's classmates. One of them later finds out and is upset with her.", bn: "প্রতারকের নম্বরে মিতুর সহপাঠীদের টাকা চলে যায়। পরে একজন জানতে পেরে তাঁর ওপর মন খারাপ করে।"},
          shout: {en: "The photo is stopped, but Khala stays out of the family group for a week. Mitu apologises for her tone.", bn: "ছবি ছড়ানো থামে, কিন্তু খালা এক সপ্তাহ পরিবারের গ্রুপের বাইরে থাকেন। মিতু তাঁর কড়া সুরের জন্য মাফ চান।"},
          _: {en: "The photo keeps travelling. Mitu wishes she had said something, kindly, that first night.", bn: "ছবিটা ছড়াতেই থাকে। মিতুর মনে হয়, সেই প্রথম রাতেই যদি নরম করে কিছু বলতেন।"}}},
        {when: {en: "Next day", bn: "পরদিন"}, claims: "c1", need: {3: "none"},
          good: {en: "When cousins say \"but the flood is real!\", Mitu can explain: \"Yes, and that's exactly why scammers used it.\"", bn: "চাচাতো ভাইবোনেরা যখন বলে \"কিন্তু বন্যা তো সত্যি!\", মিতু বুঝিয়ে বলতে পারেন: \"হ্যাঁ, আর ঠিক এজন্যই প্রতারকরা এটা কাজে লাগিয়েছে।\""},
          bad: {en: "A cousin says \"but the flood is real!\", and Mitu isn't sure how to answer. The real flood made the fake photo convincing.", bn: "এক চাচাতো ভাই বলে \"কিন্তু বন্যা তো সত্যি!\", আর মিতু কী উত্তর দেবেন বুঝতে পারেন না। সত্যিকারের বন্যাই নকল ছবিটাকে বিশ্বাসযোগ্য করে তুলেছিল।"}},
        {when: {en: "A few days later", bn: "কয়েক দিন পর"}, write: "w1", min: 3,
          good: {en: "Mitu's message is short and warm. Two relatives ask her to show them how to search with a photo.", bn: "মিতুর মেসেজ ছোট আর আন্তরিক। দুই আত্মীয় তাঁর কাছে ছবি দিয়ে সার্চ করা শিখতে চান।"},
          bad: {en: "The AI's reply sounded like a lecture. Mama says, \"Thanks, Professor,\" and nobody reads to the end.", bn: "AI-এর উত্তরটা শোনায় বক্তৃতার মতো। মামা লেখেন, \"ধন্যবাদ, প্রফেসর,\" আর কেউ শেষ পর্যন্ত পড়েই না।"}},
        {when: {en: "Next appeal", bn: "পরের আবেদন"}, pick: "p2",
          good: {en: "The family gives ৳6,000 together through a relief organisation they looked up themselves. They get a receipt.", bn: "পরিবার মিলে নিজেরা খুঁজে বের করা এক ত্রাণ সংস্থার মাধ্যমে ৬,০০০ টাকা দেয়। রসিদও পায়।"},
          bad: {en: "A new appeal arrives with a new photo and a new number. The checklist doesn't catch it.", bn: "নতুন ছবি আর নতুন নম্বর নিয়ে আরেকটা আবেদন আসে। চেকলিস্টে সেটা ধরা পড়ে না।"}}
      ],
      trust: {h: {en: "How well does the family check now?", bn: "পরিবার এখন কতটা যাচাই করে?"}, l: [
        {en: "Easily fooled. Emotion decides what gets forwarded.", bn: "সহজেই ঠকে। কী ফরোয়ার্ড হবে, সেটা ঠিক করে আবেগ।"},
        {en: "Getting there. Some checks happen, some appeals still slip through.", bn: "এগোচ্ছে। কিছু যাচাই হয়, কিছু আবেদন এখনো ফসকে যায়।"},
        {en: "Careful and kind. They check the source and give through real channels.", bn: "সতর্ক, আবার সহৃদয়ও। সোর্স যাচাই করে, আর ঠিক পথে দান করে।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "A dramatic photo is not evidence. Ask: who took it, and where was it first published?", bn: "নাটকীয় ছবি প্রমাণ না। জিজ্ঞেস করুন: কে তুলেছে, প্রথম কোথায় ছাপা হয়েছে?"},
    {en: "Search with the photo itself. The earliest copy and its date tell the story.", bn: "ছবি দিয়েই সার্চ করুন। সবচেয়ে পুরোনো কপি আর তার তারিখই আসল গল্পটা বলে।"},
    {en: "Correct the photo, not the person. Then give the urge to help a real place to go.", bn: "মানুষটাকে না, ছবিটাকে শুধরে দিন। তারপর সাহায্যের ইচ্ছাটাকে সত্যিকারের পথ দেখান।"}
  ],
  tryIt: {en: "Take any photo from your feed today and search with it (Google Lens or another reverse image search). Find the earliest copy you can.", bn: "আজ আপনার ফিড থেকে যেকোনো একটা ছবি নিয়ে সেটা দিয়ে সার্চ করুন (গুগল লেন্স বা অন্য কোনো রিভার্স ইমেজ সার্চ)। সবচেয়ে পুরোনো কপিটা খুঁজে বের করুন।"},
  discuss: [
    {en: "Have you ever shared something that turned out to be false? How did you find out, and how did it feel?", bn: "কখনো এমন কিছু শেয়ার করেছেন যা পরে মিথ্যা প্রমাণিত হয়েছে? কীভাবে জানলেন, আর কেমন লেগেছিল?"},
    {en: "How would you correct an elder in your family without embarrassing them?", bn: "পরিবারের কোনো মুরুব্বিকে লজ্জা না দিয়ে কীভাবে শুধরে দেবেন?"},
    {en: "If AI images keep getting better, what will we trust in five years? Whose job is it to label them?", bn: "AI ছবি যদি আরও ভালো হতে থাকে, পাঁচ বছর পর আমরা কীসে ভরসা করব? এসব ছবিতে লেবেল দেওয়ার দায়িত্ব কার?"}
  ],
  links: [
    {n: "NPR: the fake Pentagon photo", u: "https://www.npr.org/2023/05/22/1177590231/fake-viral-images-of-an-explosion-at-the-pentagon-were-probably-created-by-ai", d: {en: "The case from this chapter.", bn: "এই অধ্যায়ের ঘটনাটা।"}},
    {n: "TinEye reverse image search", u: "https://tineye.com", d: {en: "Find where a photo first appeared.", bn: "ছবিটা প্রথম কোথায় এসেছিল খুঁজুন।"}},
    {n: "Rumor Scanner", u: "https://rumorscanner.com", d: {en: "A Bangladeshi fact-checking site.", bn: "বাংলাদেশের একটা ফ্যাক্ট-চেকিং সাইট।"}}
  ]
};
