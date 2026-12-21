/* Chapter 1.2: The first real ask. Part 1, Ask well. A real-life story about giving AI
   the goal, the reader, the facts, the format and the limits.
   Edit the words freely; keep the structure. */
TBYT.chapters[102] = {
  n: 102,
  title: {en: "The first real ask", bn: "প্রথম আসল প্রম্পট"},
  mins: 15,
  screens: [
    {
      type: "scene",
      tag: {en: "Monday, 8:10 pm", bn: "সোমবার, রাত ৮:১০"},
      h: {en: "\"Make it nice\"", bn: "\"সুন্দর করে লিখিস\""},
      p: {en: "Mitu is a second-year student. Her father runs Karim Store near the Mirpur 10 roundabout, and the whole area calls him Karim bhai. Mitu looks after the shop's Facebook page. Tonight her phone buzzes.",
          bn: "মিতু দ্বিতীয় বর্ষের ছাত্রী। তার বাবা মিরপুর ১০ গোলচত্বরের কাছে করিম স্টোর চালান, পুরো এলাকা তাকে করিম ভাই বলে ডাকে। দোকানের ফেসবুক পেজ মিতুই দেখে। আজ রাতে তার ফোন বেজে উঠল।"},
      side: {type: "phone", app: "wa", name: {en: "Abbu", bn: "আব্বু"}, msgs: [
        {t: {en: "Mitu, we start home delivery from Wednesday.", bn: "মিতু, বুধবার থেকে আমরা হোম ডেলিভারি শুরু করছি।"}, time: "20:04"},
        {t: {en: "Put a post on Facebook tonight. Make it nice.", bn: "আজ রাতেই ফেসবুকে একটা পোস্ট দে। সুন্দর করে লিখিস।"}, time: "20:05"},
        {t: {en: "I wrote the details on the back of the rice bill. It's on the counter.", bn: "খুঁটিনাটি চালের বিলের পেছনে লিখে রেখেছি। কাউন্টারে আছে।"}, time: "20:06"}
      ]},
      p2: {en: "Mitu has an exam tomorrow. She opens a free AI chat and types one line, the way most people do. The answer comes back in four seconds.",
           bn: "কাল মিতুর পরীক্ষা। সে একটা ফ্রি AI চ্যাট খুলে এক লাইন লিখে দিল, বেশিরভাগ মানুষ যেমন লেখে। চার সেকেন্ডেই উত্তর হাজির।"},
      mock: {type: "ai", user: {en: "Write a Facebook post about our new home delivery.", bn: "আমাদের নতুন হোম ডেলিভারি নিয়ে একটা ফেসবুক পোস্ট লিখে দাও।"},
        intro: {en: "🛒 Exciting news! 🛒\nWe're thrilled to announce HOME DELIVERY! Fresh, top-quality groceries delivered right to your doorstep, fast and free! Download our app and order now. Experience the convenience today!\n#HomeDelivery #FreshGroceries #ShopLocal #Convenience",
                bn: "🛒 দারুণ খবর! 🛒\nআমরা আনন্দের সাথে জানাচ্ছি, হোম ডেলিভারি চালু! টাটকা, সেরা কোয়ালিটির বাজার এখন আপনার দোরগোড়ায়, দ্রুত আর ফ্রি! আমাদের অ্যাপ ডাউনলোড করে এখনই অর্ডার করুন। আজই উপভোগ করুন স্বাচ্ছন্দ্য!\n#হোমডেলিভারি #টাটকাবাজার #লোকালশপ"}},
      p3: {en: "It sounds like an advert. But it could be any shop on earth. No area, no fee, no hours, not even the shop's name. And Karim Store has no app, and delivery isn't free for every order.",
           bn: "শুনতে বিজ্ঞাপনের মতোই। কিন্তু এটা দুনিয়ার যেকোনো দোকানের পোস্ট হতে পারে। এলাকা নেই, ডেলিভারি চার্জ নেই, সময় নেই, এমনকি দোকানের নামও নেই। তার ওপর করিম স্টোরের কোনো অ্যাপই নেই, আর সব অর্ডারে ডেলিভারি ফ্রিও না।"},
      note: {en: "You will make 4 decisions. Each one builds one skill.", bn: "আপনাকে ৪টা সিদ্ধান্ত নিতে হবে। প্রত্যেকটায় একটা করে স্কিল তৈরি হবে।"}
    },
    {
      type: "hood",
      anim: "builder",
      tag: {en: "How it works", bn: "কীভাবে কাজ করে"},
      h: {en: "AI fills every gap with the most common guess", bn: "AI প্রতিটি ফাঁক ভরে দেয় সবচেয়ে প্রচলিত অনুমান দিয়ে"},
      p: {en: "AI gives you exactly what you ask for, and guesses the rest. Add each ingredient to Mitu's ask and watch what changes in the post.",
          bn: "আপনি যতটুকু বলবেন, AI ঠিক ততটুকুই মানবে, বাকিটা নিজে আন্দাজ করে নেবে। মিতুর প্রম্পটে একটা একটা করে জিনিস যোগ করুন, আর দেখুন পোস্টে কী বদলায়।"},
      w: {
        promptL: {en: "Mitu's ask", bn: "মিতুর প্রম্পট"},
        outL: {en: "The post it writes", bn: "AI যে পোস্ট লেখে"},
        meterL: {en: "Could be any shop on earth", bn: "পৃথিবীর যেকোনো দোকানের হতে পারে"},
        base: {en: "Write a Facebook post about our new home delivery.", bn: "আমাদের নতুন হোম ডেলিভারি নিয়ে একটা ফেসবুক পোস্ট লিখে দাও।"},
        reset: {en: "Start again", bn: "আবার শুরু"},
        chips: [
          {id: "goal", t: {en: "Goal", bn: "লক্ষ্য"}, add: {en: "The goal: get neighbours to place their first delivery order this week.", bn: "লক্ষ্য: প্রতিবেশীরা যেন এই সপ্তাহেই প্রথম ডেলিভারি অর্ডার দেন।"}},
          {id: "reader", t: {en: "Reader", bn: "পাঠক"}, add: {en: "Readers are families living near the shop. Many are older and prefer to phone.", bn: "পাঠক দোকানের আশপাশের পরিবার। অনেকে বয়স্ক, ফোনে অর্ডার দিতে পছন্দ করেন।"}},
          {id: "facts", t: {en: "Facts", bn: "তথ্য"}, add: {en: "Facts: within 1 km of the Mirpur 10 roundabout. Free over ৳1,000, otherwise ৳30. Order by phone or WhatsApp, 8 am to 9 pm. Cash or bKash. 5% off the first order until Thursday.", bn: "তথ্য: মিরপুর ১০ গোলচত্বরের ১ কিমির মধ্যে। ৳১,০০০-এর বেশি হলে ফ্রি, নইলে ৳৩০। ফোন বা হোয়াটসঅ্যাপে অর্ডার, সকাল ৮টা থেকে রাত ৯টা। ক্যাশ বা বিকাশ। বৃহস্পতিবার পর্যন্ত প্রথম অর্ডারে ৫% ছাড়।"}},
          {id: "format", t: {en: "Format", bn: "ফরম্যাট"}, add: {en: "Format: in Bangla, under 80 words, phone number on the last line.", bn: "ফরম্যাট: বাংলায়, ৮০ শব্দের মধ্যে, শেষ লাইনে ফোন নম্বর।"}},
          {id: "limits", t: {en: "Limits", bn: "সীমা"}, add: {en: "Use only these facts. No claims like \"best\" or \"cheapest\". No hashtags.", bn: "শুধু এই তথ্যগুলো ব্যবহার করো। \"সেরা\" বা \"সবচেয়ে সস্তা\" ধরনের দাবি নয়। হ্যাশট্যাগ নয়।"}}
        ],
        lines: [
          {need: "goal", gen: {en: "🛒 Exciting news! Home delivery is here!", bn: "🛒 দারুণ খবর! হোম ডেলিভারি চালু!"},
           good: {en: "Karim Store now delivers to your door from Wednesday. Order this week and get 5% off your first order (until Thursday).", bn: "বুধবার থেকে করিম স্টোর আপনার দরজায় বাজার পৌঁছে দেবে। এই সপ্তাহে প্রথম অর্ডারে ৫% ছাড় (বৃহস্পতিবার পর্যন্ত)।"}},
          {need: "facts", gen: {en: "Fast and FREE delivery, anywhere, anytime!", bn: "দ্রুত আর ফ্রি ডেলিভারি, যেকোনো জায়গায়, যেকোনো সময়!"},
           good: {en: "We deliver within 1 km of the Mirpur 10 roundabout, 8 am to 9 pm. Free over ৳1,000, otherwise ৳30. Pay cash or bKash.", bn: "মিরপুর ১০ গোলচত্বরের ১ কিমির মধ্যে, সকাল ৮টা থেকে রাত ৯টা। ৳১,০০০-এর বেশি হলে ফ্রি, নইলে ৳৩০। ক্যাশ বা বিকাশে টাকা দিন।"}},
          {need: "reader", gen: {en: "Download our app today and order in seconds!", bn: "আজই আমাদের অ্যাপ ডাউনলোড করুন, সেকেন্ডেই অর্ডার করুন!"},
           good: {en: "No app needed. Just call or WhatsApp your list, and Karim bhai or Mitu will take it.", bn: "অ্যাপ লাগবে না। ফোন বা হোয়াটসঅ্যাপে আপনার তালিকা পাঠান, করিম ভাই বা মিতু নিয়ে নেবেন।"}},
          {need: "limits", gen: {en: "The freshest, cheapest groceries in all of Dhaka!", bn: "পুরো ঢাকার সবচেয়ে টাটকা আর সস্তা বাজার!"}, good: null},
          {need: "format", gen: {en: "#HomeDelivery #FreshGroceries #ShopLocal #Convenience", bn: "#হোমডেলিভারি #টাটকাবাজার #লোকালশপ #স্বাচ্ছন্দ্য"},
           good: {en: "📞 017XX-XXXXXX (call or WhatsApp)", bn: "📞 ০১৭XX-XXXXXX (ফোন বা হোয়াটসঅ্যাপ)"}}
        ],
        notes: {
          0: {en: "Nothing to go on, so every line is the most common thing shops say. Two lines are false for Karim Store.", bn: "কোনো তথ্য নেই, তাই প্রতিটি লাইন দোকানগুলো সবচেয়ে বেশি যা বলে তা-ই। দুটি লাইন করিম স্টোরের জন্য মিথ্যা।"},
          5: {en: "Every line now belongs to this shop, and nothing is promised that Karim bhai can't deliver.", bn: "এখন প্রতিটি লাইন এই দোকানেরই, আর এমন কিছুর প্রতিশ্রুতি নেই যা করিম ভাই দিতে পারবেন না।"},
          _: {en: "Better. The lines you haven't covered are still filled with guesses.", bn: "আগের চেয়ে ভালো। যে অংশ বলেননি, সেখানে এখনো আন্দাজ বসানো।"}
        }
      },
      learnH: {en: "The idea", bn: "মূল কথা"},
      learn: [
        {en: "A one-line ask names the outcome. A good ask also names who it's for, what's true, what shape you want, and what to leave out.", bn: "এক লাইনের প্রম্পটে শুধু কী চাই সেটা থাকে। ভালো প্রম্পটে আরও থাকে: কার জন্য, কোন তথ্যগুলো সত্যি, কোন ফরম্যাটে চান, আর কী বাদ দিতে হবে।"},
        {en: "Limits are the circle you draw around the answer. Without one, AI wanders to the most typical text it has seen, hype included.", bn: "সীমা মানে উত্তরের চারপাশে একটা দাগ টেনে দেওয়া। দাগ না থাকলে AI সবচেয়ে চেনা ধাঁচের লেখায় চলে যায়, বাড়াবাড়ি প্রশংসাসহ।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "ask",
      tag: {en: "Decision 1 of 4 · Asking", bn: "সিদ্ধান্ত ১/৪ · প্রম্পট লেখা"},
      h: {en: "What goes into the ask?", bn: "প্রম্পটে কী কী দেবেন?"},
      p: {en: "Mitu finds the rice bill. On the back, Karim bhai has written everything he could think of. Tap each line you would give the AI.",
          bn: "মিতু চালের বিলটা খুঁজে পেল। পেছনে করিম ভাই যা মনে এসেছে সব লিখে রেখেছেন। যে লাইনগুলো AI-কে দেবেন, সেগুলোতে চাপুন।"},
      on: {en: "Give it", bn: "দেব"}, off: {en: "Leave out", bn: "বাদ"}, onIcon: "+", offIcon: "–",
      doneBtn: {en: "Done, write the ask", bn: "হয়ে গেছে, এবার প্রম্পট লিখি"},
      resH: {en: "What the AI needed, and what it didn't", bn: "AI-এর কী দরকার ছিল, আর কী ছিল না"},
      items: [
        {k: "yes", t: {en: "Area: within 1 km of the Mirpur 10 roundabout", bn: "এলাকা: মিরপুর ১০ গোলচত্বরের ১ কিমির মধ্যে"}, why: {en: "Without it, AI writes \"anywhere\", and orders come from places you can't reach.", bn: "এটা না দিলে AI লিখবে \"যেকোনো জায়গায়\", আর এমন জায়গা থেকে অর্ডার আসবে যেখানে পৌঁছানো যায় না।"}},
        {k: "yes", t: {en: "Free over ৳1,000, otherwise ৳30", bn: "৳১,০০০-এর বেশি হলে ফ্রি, নইলে ৳৩০"}, why: {en: "The first thing every customer asks. Leave it out and AI may write \"free delivery\".", bn: "প্রত্যেক কাস্টমার প্রথমে এটাই জিজ্ঞেস করেন। না দিলে AI লিখে দিতে পারে \"ফ্রি ডেলিভারি\"।"}},
        {k: "yes", t: {en: "Order by phone or WhatsApp, 8 am to 9 pm", bn: "ফোন বা হোয়াটসঅ্যাপে অর্ডার, সকাল ৮টা থেকে রাত ৯টা"}, why: {en: "How and when to order. Without it, AI invents an app or \"24/7\".", bn: "কীভাবে আর কখন অর্ডার করবেন। না দিলে AI অ্যাপ বা \"২৪ ঘণ্টা\" বানিয়ে নেয়।"}},
        {k: "yes", t: {en: "Cash or bKash on delivery", bn: "ডেলিভারির সময় ক্যাশ বা বিকাশ"}, why: {en: "A small fact that saves many questions in the comments.", bn: "ছোট তথ্য, কিন্তু কমেন্টে অনেক প্রশ্ন বাঁচায়।"}},
        {k: "yes", t: {en: "5% off the first order, until Thursday", bn: "বৃহস্পতিবার পর্যন্ত প্রথম অর্ডারে ৫% ছাড়"}, why: {en: "This is the reason to order now, which is the post's goal.", bn: "এখনই অর্ডার করার কারণ এটাই, আর পোস্টের লক্ষ্যও তাই।"}},
        {k: "no", t: {en: "The phone numbers of our 60 regular customers, \"so it can make the post personal\"", bn: "নিয়মিত ৬০ জন কাস্টমারের ফোন নম্বর, \"যাতে পোস্টটা ব্যক্তিগত করা যায়\""}, why: {en: "A public post doesn't need anyone's number. Never paste other people's private data into an AI tool.", bn: "পাবলিক পোস্টে কারো ফোন নম্বর লাগে না। অন্যের ব্যক্তিগত তথ্য কখনোই AI টুলে পেস্ট করবেন না।"}},
        {k: "no", t: {en: "\"Tell them we're the cheapest in Mirpur\"", bn: "\"লিখে দিস আমরা মিরপুরে সবচেয়ে সস্তা\""}, why: {en: "Nobody has checked the other shops' prices. An unchecked claim you give AI comes back louder.", bn: "অন্য দোকানের দাম কেউ যাচাই করেনি। যাচাই না করা দাবি AI-কে দিলে তা আরও জোরে ফিরে আসে।"}},
        {k: "any", t: {en: "The shop started in 1998 as a small tea stall", bn: "১৯৯৮ সালে দোকানটা শুরু হয়েছিল ছোট একটা চায়ের দোকান হিসেবে"}, why: {en: "Optional. A nice story for another post, but this one is about delivery.", bn: "ঐচ্ছিক। আরেকটা পোস্টের জন্য সুন্দর গল্প, কিন্তু এই পোস্ট ডেলিভারি নিয়ে।"}}
      ],
      good: {en: "You gave every fact a customer needs, and kept out private data and an unchecked claim.", bn: "কাস্টমারের যা যা জানা দরকার, সব দিয়েছেন, আর অন্যের ব্যক্তিগত তথ্য আর যাচাই না করা দাবি বাদ রেখেছেন।"},
      miss: {en: "Some facts are missing. Whatever you leave out, AI will fill with a guess.", bn: "কিছু তথ্য বাদ পড়েছে। যা বাদ রাখবেন, AI তা আন্দাজ দিয়ে ভরবে।"},
      over: {en: "You gave the AI something it shouldn't have: private numbers or a claim nobody checked.", bn: "AI-কে এমন কিছু দিয়েছেন যা দেওয়া উচিত ছিল না: ব্যক্তিগত নম্বর, বা এমন দাবি যা কেউ যাচাই করেনি।"},
      learnH: {en: "Why it matters", bn: "কেন এটা জরুরি"},
      learn: [
        {en: "Facts are the part of an ask that AI can't guess. Give them all, in plain words.", bn: "প্রম্পটের যে অংশ AI কোনোভাবেই আন্দাজ করতে পারে না, সেটা হলো আসল তথ্য। সব তথ্য দিন, সহজ ভাষায়।"},
        {en: "Today you can also attach a photo of the price list or the handwritten note. Check what the AI read from it before you trust it.", bn: "এখন চাইলে দামের তালিকা বা হাতে লেখা নোটের ছবিও দিতে পারেন। তবে ভরসার আগে দেখুন AI ছবি থেকে কী পড়েছে।"}
      ]
    },
    {
      type: "write",
      id: "w1",
      skill: "ask",
      tag: {en: "Decision 2 of 4 · Asking", bn: "সিদ্ধান্ত ২/৪ · প্রম্পট লেখা"},
      h: {en: "Write the ask", bn: "প্রম্পটটা লিখুন"},
      p: {en: "Now write what Mitu should type. Use the facts you chose. English, Bangla or a mix is fine.",
          bn: "এবার মিতু কী টাইপ করবে, সেটা লিখুন। যে তথ্যগুলো বেছেছেন, সেগুলো কাজে লাগান। ইংরেজি, বাংলা বা মিশিয়ে, যেভাবে আপনার সুবিধা।"},
      weak: {en: "Most people type: \"Write a Facebook post about home delivery.\"", bn: "বেশিরভাগ মানুষ লেখেন: \"হোম ডেলিভারি নিয়ে একটা ফেসবুক পোস্ট লিখে দাও।\""},
      ph: {en: "Type the ask here...", bn: "এখানে প্রম্পটটা লিখুন..."},
      checkBtn: {en: "Check my ask", bn: "আমার প্রম্পট চেক করুন"},
      resH: {en: "Your ask, checked", bn: "আপনার প্রম্পট চেক করা হলো"},
      parts: [
        {id: "goal", n: {en: "Goal", bn: "লক্ষ্য"}, d: {en: "Say what the post must achieve: first orders, this week.", bn: "পোস্টের কাজ কী বলুন: এই সপ্তাহে প্রথম অর্ডার।"},
         re: "(first order|place (an |their )?order|get (more )?orders|this week|announce|launch|new service|start(ing)? (home )?delivery|অর্ডার দ|প্রথম অর্ডার|ঘোষণা|এই সপ্তাহ|চালু|শুরু)"},
        {id: "reader", n: {en: "Reader", bn: "পাঠক"}, d: {en: "Say who reads it: neighbouring families, many older, who like to phone.", bn: "কে পড়বে বলুন: আশপাশের পরিবার, অনেকে বয়স্ক, যারা ফোন করতে পছন্দ করেন।"},
         re: "(neighbo|famil|local|people (in|near|around|living)|resident|older|elder|aunt|uncle|nearby|প্রতিবেশী|পরিবার|এলাকার|আশপাশ|আশেপাশে|বাসিন্দা|বয়স্ক|মুরুব্বি)"},
        {id: "facts", n: {en: "Facts", bn: "তথ্য"}, d: {en: "Give the area, fee, hours, payment and offer.", bn: "এলাকা, খরচ, সময়, পেমেন্ট আর ছাড় দিন।"},
         re: "(1 ?km|৳|taka|\\btk\\b|1,?000|\\b30\\b|bkash|cash|8 ?am|9 ?pm|whatsapp|5 ?%|টাকা|বিকাশ|ক্যাশ|হোয়াটসঅ্যাপ|কিমি|১,?০০০|৩০|৫ ?%)"},
        {id: "format", n: {en: "Format", bn: "ফরম্যাট"}, d: {en: "Say the shape: language, length, where the phone number goes.", bn: "আকার বলুন: ভাষা, দৈর্ঘ্য, ফোন নম্বর কোথায় থাকবে।"},
         re: "(\\d+\\s*(word|line|sentence)|short|brief|in bangla|in bengali|in english|emoji|bullet|last line|শব্দ|লাইন|ছোট|সংক্ষেপ|বাংলায়|ইংরেজিতে|ইমোজি)"},
        {id: "limits", n: {en: "Limits", bn: "সীমা"}, d: {en: "Say what to leave out: only these facts, no \"best\" or \"cheapest\", no invented promises.", bn: "কী বাদ দেবে বলুন: শুধু এই তথ্য, \"সেরা\" বা \"সবচেয়ে সস্তা\" নয়, বানানো প্রতিশ্রুতি নয়।"},
         re: "(only|don'?t (add|invent|make|promise|say|use|exaggerat)|do not|no (claim|promise|hashtag|exaggerat|hype)|nothing (else|extra)|stick to|avoid|শুধু|বানাবে না|বানিও না|যোগ কোরো না|করবে না|কোরো না|দাবি নয়|বাড়িয়ে)"}
      ],
      strong: {en: "Write a Facebook post for Karim Store, my father's grocery shop near the Mirpur 10 roundabout. Goal: get neighbours to place their first home delivery order this week. Readers: families living nearby; many are older and prefer to phone. Facts: delivery starts Wednesday, within 1 km of the roundabout, 8 am to 9 pm. Free over ৳1,000, otherwise ৳30. Order by phone or WhatsApp. Pay cash or bKash. 5% off the first order until Thursday. Format: in Bangla, under 80 words, phone number on the last line. Use only these facts. No \"best\" or \"cheapest\" claims, no health claims, no hashtags. Before you write, ask me if anything is unclear.",
               bn: "করিম স্টোরের জন্য একটা ফেসবুক পোস্ট লিখে দাও। এটা মিরপুর ১০ গোলচত্বরের কাছে আমার বাবার মুদি দোকান। লক্ষ্য: প্রতিবেশীরা যেন এই সপ্তাহেই প্রথম হোম ডেলিভারি অর্ডার দেন। পাঠক: আশপাশের পরিবার; অনেকে বয়স্ক, ফোনে অর্ডার দিতে পছন্দ করেন। তথ্য: বুধবার থেকে ডেলিভারি, গোলচত্বরের ১ কিমির মধ্যে, সকাল ৮টা থেকে রাত ৯টা। ৳১,০০০-এর বেশি হলে ফ্রি, নইলে ৳৩০। ফোন বা হোয়াটসঅ্যাপে অর্ডার। ক্যাশ বা বিকাশে পেমেন্ট। বৃহস্পতিবার পর্যন্ত প্রথম অর্ডারে ৫% ছাড়। ফরম্যাট: বাংলায়, ৮০ শব্দের মধ্যে, শেষ লাইনে ফোন নম্বর। শুধু এই তথ্যগুলো ব্যবহার করো। \"সেরা\" বা \"সবচেয়ে সস্তা\" ধরনের দাবি নয়, স্বাস্থ্য নিয়ে দাবি নয়, হ্যাশট্যাগ নয়। লেখার আগে কিছু অস্পষ্ট থাকলে আমাকে জিজ্ঞেস করো।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "Goal, reader, facts, format and limits: five short sentences turn a generic one-liner into a post only this shop could write.", bn: "লক্ষ্য, পাঠক, তথ্য, ফরম্যাট আর সীমা: মাত্র পাঁচটা ছোট বাক্যে গৎবাঁধা এক লাইনের পোস্ট হয়ে যায় একদম এই দোকানের নিজের পোস্ট।"},
        {en: "The last line, \"ask me if anything is unclear\", lets the AI ask you questions first. Modern chat tools are good at this, and it catches gaps you didn't notice.", bn: "শেষ লাইনটা, \"কিছু অস্পষ্ট থাকলে জিজ্ঞেস করো\", AI-কে লেখার আগে আপনাকে প্রশ্ন করার সুযোগ দেয়। এখনকার চ্যাট টুল এটা ভালোই পারে, আর আপনার চোখ এড়িয়ে যাওয়া ফাঁকগুলোও ধরা পড়ে।"}
      ]
    },
    {
      type: "claims",
      id: "c1",
      skill: "check",
      tag: {en: "Decision 3 of 4 · Checking", bn: "সিদ্ধান্ত ৩/৪ · যাচাই করা"},
      h: {en: "The new post is ready", bn: "নতুন পোস্ট তৈরি"},
      p: {en: "It's 9:30 pm. The post is far better. Mitu is tired and almost presses Post. But a better ask doesn't make every line true.",
          bn: "রাত ৯:৩০। পোস্টটা আগের চেয়ে অনেক ভালো। মিতু ক্লান্ত, প্রায় Post বাটন চেপেই দিচ্ছিল। কিন্তু প্রম্পট ভালো হলেই যে প্রত্যেকটা লাইন সত্যি হবে, তা নয়।"},
      mock: {type: "ai", user: "@write:w1",
        intro: {en: "Here's your post:", bn: "আপনার পোস্ট:"},
        list: [
          {en: "🛵 Karim Store now delivers! Free on orders over ৳1,000, ৳30 below that.", bn: "🛵 করিম স্টোর এখন হোম ডেলিভারি দেয়! ৳১,০০০-এর বেশি অর্ডারে ফ্রি, তার কম হলে ৳৩০।"},
          {en: "We deliver all over Mirpur.", bn: "পুরো মিরপুরে আমরা ডেলিভারি দিই।"},
          {en: "New customers get 5% off their first order this week.", bn: "নতুন কাস্টমাররা এই সপ্তাহে প্রথম অর্ডারে ৫% ছাড় পাবেন।"},
          {en: "All our vegetables are organic, fresh from our own farm.", bn: "আমাদের সব সবজি অর্গানিক, সরাসরি আমাদের নিজস্ব খামার থেকে।"},
          {en: "Order any time, 24/7, by phone or WhatsApp.", bn: "ফোন বা হোয়াটসঅ্যাপে অর্ডার করুন যেকোনো সময়, ২৪ ঘণ্টা।"}
        ]},
      confQ: {en: "Before you check: how much of this would you bet is correct?", bn: "মিলিয়ে দেখার আগে আন্দাজ করুন: এর কতটা ঠিক?"},
      task: {en: "Now check each line against Karim bhai's note. Open the note, then give your verdict.", bn: "এবার প্রত্যেকটা লাইন করিম ভাইয়ের নোটের সাথে মিলিয়ে দেখুন। আগে নোট খুলুন, তারপর বলুন লাইনটা ঠিক কি না।"},
      openBtn: {en: "Open the note", bn: "নোট খুলুন"},
      opts: [
        {k: "ok", t: {en: "Matches the note", bn: "নোটের সাথে মেলে"}},
        {k: "wrong", t: {en: "Contradicts the note", bn: "নোটের উল্টো"}},
        {k: "none", t: {en: "Not in the note", bn: "নোটে নেই"}}
      ],
      skipBtn: {en: "Skip checking, post it", bn: "যাচাই বাদ দিয়ে পোস্ট করুন"},
      skipped: {en: "You posted without checking. Three of the five lines are wrong or made up, and 600 neighbours follow the page.", bn: "আপনি যাচাই না করেই পোস্ট করেছেন। পাঁচটির মধ্যে তিনটি লাইন ভুল বা বানানো, আর পেজটি ৬০০ প্রতিবেশী ফলো করেন।"},
      over: {en: "You trusted it more than it deserved. A good ask makes a better post, but AI still fills small gaps with likely words.", bn: "আপনি দরকারের চেয়ে বেশি ভরসা করেছেন। ভালো প্রম্পটে পোস্ট ভালো হয়, কিন্তু ছোট ছোট ফাঁকগুলো AI তবুও আন্দাজের শব্দ দিয়ে ভরে দেয়।"},
      under: {en: "You were more doubtful than needed. Good instinct, as long as you check rather than start over.", bn: "আপনি দরকারের চেয়ে একটু বেশি সন্দেহ করেছেন। সেটা খারাপ না, যদি পুরোটা ফেলে না দিয়ে লাইন ধরে ধরে মিলিয়ে নেন।"},
      resH: {en: "How well did you judge the post?", bn: "পোস্টটা কতটা ঠিক মাপতে পারলেন?"},
      claims: [
        {a: "ok", t: {en: "Free on orders over ৳1,000, ৳30 below that.", bn: "৳১,০০০-এর বেশি অর্ডারে ফ্রি, তার কম হলে ৳৩০।"}, src: {en: "Note: \"Free above 1000 tk. Below that 30 tk.\"", bn: "নোট: \"১০০০ টাকার উপরে ফ্রি। তার নিচে ৩০ টাকা।\""}, why: {en: "Correct. It matches the note exactly.", bn: "ঠিক। নোটের সাথে হুবহু মেলে।"}},
        {a: "wrong", t: {en: "We deliver all over Mirpur.", bn: "পুরো মিরপুরে আমরা ডেলিভারি দিই।"}, src: {en: "Note: \"Only 1 km from the golchottor. Rubel has one bicycle.\"", bn: "নোট: \"গোলচত্বর থেকে শুধু ১ কিমি। রুবেলের একটাই সাইকেল।\""}, why: {en: "Wrong. Mirpur is large. \"All over Mirpur\" is a common phrase, so AI widened the area.", bn: "ভুল। মিরপুর অনেক বড়। \"পুরো মিরপুরে\" খুব প্রচলিত কথা, তাই AI এলাকাটা বাড়িয়ে দিয়েছে।"}},
        {a: "ok", t: {en: "New customers get 5% off their first order this week.", bn: "নতুন কাস্টমাররা এই সপ্তাহে প্রথম অর্ডারে ৫% ছাড় পাবেন।"}, src: {en: "Note: \"5% off first order, till Thursday.\"", bn: "নোট: \"প্রথম অর্ডারে ৫% ছাড়, বৃহস্পতিবার পর্যন্ত।\""}, why: {en: "Correct, since it's Monday. \"Until Thursday\" would be clearer, so Mitu edits it.", bn: "ঠিক, কারণ আজ সোমবার। তবে \"বৃহস্পতিবার পর্যন্ত\" লিখলে আরও পরিষ্কার, তাই মিতু এটা বদলে দেয়।"}},
        {a: "none", t: {en: "All our vegetables are organic, fresh from our own farm.", bn: "আমাদের সব সবজি অর্গানিক, সরাসরি আমাদের নিজস্ব খামার থেকে।"}, src: {en: "The note says nothing about vegetables or a farm. Karim bhai buys vegetables from Kawran Bazar.", bn: "নোটে সবজি বা খামারের কথা নেই। করিম ভাই সবজি কেনেন কারওয়ান বাজার থেকে।"}, why: {en: "Made up. Grocery posts often say this, so the words came easily. Karim Store has no farm.", bn: "বানানো। মুদি দোকানের পোস্টে প্রায়ই এ কথা থাকে, তাই শব্দগুলো সহজে চলে এসেছে। করিম স্টোরের কোনো খামার নেই।"}},
        {a: "wrong", t: {en: "Order any time, 24/7, by phone or WhatsApp.", bn: "ফোন বা হোয়াটসঅ্যাপে অর্ডার করুন যেকোনো সময়, ২৪ ঘণ্টা।"}, src: {en: "Note: \"Orders 8 am to 9 pm. After that I'm asleep!\"", bn: "নোট: \"অর্ডার সকাল ৮টা থেকে রাত ৯টা। তারপর আমি ঘুমাই!\""}, why: {en: "Wrong. The hours were in the ask, but \"24/7\" is what delivery posts usually say.", bn: "ভুল। সময়টা প্রম্পটে ছিল, কিন্তু ডেলিভারির পোস্টে সাধারণত \"২৪ ঘণ্টা\" লেখা থাকে, তাই AI সেটাই লিখেছে।"}}
      ],
      learnH: {en: "Why a good ask still needs checking", bn: "ভালো প্রম্পটের পরেও কেন মিলিয়ে দেখতে হয়"},
      learn: [
        {en: "A clear ask makes mistakes rarer, not impossible. AI still writes the most likely words, and \"all over\", \"24/7\" and \"our own farm\" are very likely in this kind of post.", bn: "স্পষ্ট প্রম্পটে ভুল কমে, কিন্তু একদম শূন্য হয় না। AI তবুও সবচেয়ে সম্ভাব্য শব্দটাই লেখে, আর এ ধরনের পোস্টে \"পুরো\", \"২৪ ঘণ্টা\", \"নিজস্ব খামার\" খুব কমন কথা।"},
        {en: "Check every line a customer will act on: where, when, how much.", bn: "যে লাইন দেখে কাস্টমার কিছু করবেন, সেগুলো প্রত্যেকটা মিলিয়ে নিন: কোথায়, কখন, কত টাকা।"}
      ]
    },
    {
      type: "hood",
      anim: "predict",
      tag: {en: "How it works", bn: "কীভাবে কাজ করে"},
      h: {en: "Where did the farm come from?", bn: "খামারটা এল কোথা থেকে?"},
      p: {en: "Nobody told the AI about a farm. Watch how it gets there, one likely word at a time.",
          bn: "AI-কে কেউ খামারের কথা বলেনি। দেখুন, একবারে একটি সম্ভাব্য শব্দ বেছে বেছে কীভাবে সে সেখানে পৌঁছায়।"},
      w: {
        prefix: {en: "Karim Store brings you", bn: "করিম স্টোর আপনার দরজায় আনছে"},
        steps: [
          {c: [[{en: "fresh", bn: "টাটকা"}, 52], [{en: "quality", bn: "মানসম্মত"}, 27], [{en: "daily", bn: "প্রতিদিনের"}, 21]], n: {en: "\"Fresh\" is the most common word after this start in shop posts.", bn: "দোকানের পোস্টে এই শুরুর পরে সবচেয়ে বেশি আসে \"টাটকা\"।"}},
          {c: [[{en: "vegetables", bn: "সবজি"}, 61], [{en: "groceries", bn: "বাজার"}, 39]]},
          {c: [[{en: "straight", bn: "সরাসরি"}, 48], [{en: "every", bn: "প্রতিদিন"}, 30], [{en: "at", bn: "সাশ্রয়ী"}, 22]], n: {en: "Each word only has to fit the words before it, not the truth about this shop.", bn: "প্রতিটি শব্দকে শুধু আগের শব্দগুলোর সাথে মানাতে হয়, এই দোকানের সত্যের সাথে নয়।"}},
          {c: [[{en: "from", bn: "আমাদের"}, 90], [{en: "to", bn: "বাজারের"}, 10]]},
          {c: [[{en: "our", bn: "নিজস্ব"}, 71], [{en: "the", bn: "স্থানীয়"}, 29]]},
          {c: [[{en: "own", bn: "খামার"}, 66], [{en: "local", bn: "বাগান"}, 34]]},
          {c: [[{en: "farm.", bn: "থেকে।"}, 73], [{en: "garden.", bn: "দিয়ে।"}, 27]]}
        ],
        end: {en: "Every word was likely after the ones before it. Together they make a claim nobody checked: Karim Store has no farm.", bn: "প্রতিটি শব্দ আগের শব্দগুলোর পরে সম্ভাব্য ছিল। সব মিলে এমন একটি দাবি তৈরি হলো যা কেউ যাচাই করেনি: করিম স্টোরের কোনো খামার নেই।"}
      },
      learnH: {en: "What this means for you", bn: "আপনার জন্য এর মানে"},
      learn: [
        {en: "AI doesn't look up facts about your shop. It continues text in the way similar text usually continues.", bn: "AI আপনার দোকানের তথ্য খুঁজে দেখে না। একই রকম লেখা সাধারণত যেভাবে এগোয়, সে সেভাবে লেখা চালিয়ে যায়।"},
        {en: "\"Use only these facts\" helps a lot. It doesn't replace reading every line before you post.", bn: "\"শুধু এই তথ্যগুলো ব্যবহার করো\" লিখলে অনেক কাজ হয়। কিন্তু পোস্ট করার আগে নিজে প্রত্যেকটা লাইন পড়ার কোনো বিকল্প নেই।"}
      ]
    },
    {
      type: "choice",
      id: "d1",
      skill: "decide",
      tag: {en: "Decision 4 of 4 · Deciding", bn: "সিদ্ধান্ত ৪/৪ · সিদ্ধান্ত নেওয়া"},
      h: {en: "Friday: \"make it more exciting\"", bn: "শুক্রবার: \"আরও জমিয়ে লেখো\""},
      p: {en: "Delivery is going well. On Friday a supplier brings 20 jars of Sundarbans honey. Karim bhai wants a post. Mitu asks the AI to \"make it more exciting\". This is what comes back.",
          bn: "ডেলিভারি ভালোই চলছে। শুক্রবার এক সরবরাহকারী ২০ বয়াম সুন্দরবনের মধু দিয়ে গেলেন। করিম ভাই একটা পোস্ট চান। মিতু AI-কে বলল \"আরও জমিয়ে লেখো\"। উত্তর এল এই রকম।"},
      mock: {type: "email", subj: {en: "Draft post · Karim Store page", bn: "খসড়া পোস্ট · করিম স্টোর পেজ"}, body: [
        {t: {en: "🍯 Just arrived: Sundarbans honey at Karim Store!", bn: "🍯 এইমাত্র এল: করিম স্টোরে সুন্দরবনের মধু!"}, flag: false},
        {t: {en: "100% pure and natural, guaranteed.", bn: "১০০% খাঁটি ও প্রাকৃতিক, গ্যারান্টিসহ।"}, flag: true},
        {t: {en: "Boosts immunity. Doctors recommend a spoon a day.", bn: "রোগ প্রতিরোধ ক্ষমতা বাড়ায়। ডাক্তাররা প্রতিদিন এক চামচ খেতে বলেন।"}, flag: true},
        {t: {en: "Only 5 jars left! Order in the next hour!", bn: "আর মাত্র ৫টি বয়াম! পরের এক ঘণ্টার মধ্যে অর্ডার করুন!"}, flag: true},
        {t: {en: "৳850 per 500 g. Call or WhatsApp 017XX-XXXXXX.", bn: "৫০০ গ্রাম ৳৮৫০। ফোন বা হোয়াটসঅ্যাপ ০১৭XX-XXXXXX।"}, flag: false}
      ]},
      q: {en: "What does Mitu do?", bn: "মিতু কী করবে?"},
      opts: [
        {id: "post", s: 0, t: {en: "Post it. Exciting posts get more likes.", bn: "পোস্ট করে দিন। জমানো পোস্টে লাইক বেশি পড়ে।"},
         res: {en: "The post gets 40 shares by evening. Then a neighbour who is a doctor comments: \"Which doctors?\" Someone asks for a purity test. The supplier has none. Karim bhai deletes the post, but screenshots are already in the Mirpur 10 residents' group.",
               bn: "সন্ধ্যার মধ্যে ৪০টি শেয়ার। তারপর এক প্রতিবেশী, যিনি ডাক্তার, কমেন্ট করলেন: \"কোন ডাক্তাররা?\" কেউ খাঁটিত্বের টেস্টের কাগজ চাইলেন। সরবরাহকারীর কাছে কোনো কাগজ নেই। করিম ভাই পোস্ট মুছে দিলেন, কিন্তু স্ক্রিনশট ততক্ষণে মিরপুর ১০-এর বাসিন্দাদের গ্রুপে।"}},
        {id: "ask", s: 20, t: {en: "Ask the AI: \"Are these claims true?\"", bn: "AI-কে জিজ্ঞেস করুন: \"এই দাবিগুলো কি সত্য?\""},
         res: {en: "The AI says honey is \"widely known to support immunity\" and Sundarbans honey is \"trusted by many\". It sounds like a yes. It says nothing about these 20 jars, and it can't.",
               bn: "AI বলল মধু \"রোগ প্রতিরোধে সহায়ক বলে ব্যাপকভাবে পরিচিত\" আর সুন্দরবনের মধু \"অনেকের আস্থার\"। শুনতে হ্যাঁ-এর মতো। কিন্তু এই ২০টি বয়াম নিয়ে কিছুই বলে না, বলতে পারেও না।"}},
        {id: "soften", s: 50, t: {en: "Change \"doctors recommend\" to \"many people say\", and keep the rest.", bn: "\"ডাক্তাররা বলেন\" বদলে \"অনেকে বলেন\" লিখুন, বাকিটা রেখে দিন।"},
         res: {en: "Softer words, same promises. \"100% pure\" is still unchecked, and \"only 5 jars left\" is still made up: there are 20.",
               bn: "শব্দ নরম হলো, প্রতিশ্রুতি একই। \"১০০% খাঁটি\" এখনো যাচাই হয়নি, আর \"আর মাত্র ৫টি\" এখনো বানানো: বয়াম আছে ২০টি।"}},
        {id: "cut", s: 100, t: {en: "Keep the honey news, cut the purity, health and countdown lines, and ask Karim bhai what he can prove.", bn: "মধুর খবর রাখুন, খাঁটিত্ব, স্বাস্থ্য আর তাড়াহুড়োর লাইন বাদ দিন, আর করিম ভাইকে জিজ্ঞেস করুন তিনি কী প্রমাণ দিতে পারবেন।"},
         res: {en: "The post says: \"Sundarbans honey from our regular supplier, ৳850 per 500 g. Come and taste it at the counter.\" Karim bhai calls the supplier, who admits there is no purity test. Fewer likes. Zero complaints. Twelve jars sold by Sunday.",
               bn: "পোস্টে লেখা হলো: \"আমাদের নিয়মিত সরবরাহকারীর সুন্দরবনের মধু, ৫০০ গ্রাম ৳৮৫০। কাউন্টারে এসে চেখে দেখুন।\" করিম ভাই সরবরাহকারীকে ফোন করলেন, তিনি স্বীকার করলেন খাঁটিত্বের কোনো টেস্ট নেই। লাইক কম। অভিযোগ শূন্য। রবিবারের মধ্যে ১২টি বয়াম বিক্রি।"}}
      ],
      after: {h: {en: "Mitu's rule for the page", bn: "পেজের জন্য মিতুর নিয়ম"}, t: {en: "Only post what Abbu would say to a customer's face, across the counter.", bn: "শুধু সেটাই পোস্ট করব যা আব্বু কাউন্টারে দাঁড়িয়ে কাস্টমারের মুখের ওপর বলতে পারতেন।"}},
      learnH: {en: "Why the AI added hype", bn: "AI কেন অতিরঞ্জন যোগ করল"},
      learn: [
        {en: "\"More exciting\" pulls AI toward the most exciting posts it has seen, and those are full of \"100%\", health promises and countdowns.", bn: "\"আরও জমিয়ে\" বললে AI চলে যায় তার দেখা সবচেয়ে জমজমাট পোস্টগুলোর দিকে, আর সেগুলো ভরা থাকে \"১০০%\", স্বাস্থ্যের প্রতিশ্রুতি আর তাড়াহুড়োয়।"},
        {en: "Health claims and fake urgency can mislead people, and the shop's name is on them. The person who posts is responsible, not the AI.", bn: "স্বাস্থ্যের দাবি আর বানানো তাড়াহুড়ো মানুষকে বিভ্রান্ত করতে পারে, আর তাতে দোকানের নাম জড়িয়ে থাকে। দায় যে পোস্ট করে তার, AI-এর নয়।"}
      ]
    },
    {
      type: "case",
      h: {en: "\"I'm sorry but I cannot fulfill this request\"", bn: "\"দুঃখিত, আমি এই রিকোয়েস্ট পূরণ করতে পারছি না\""},
      p: [
        {en: "In January 2024, shoppers found Amazon listings with titles like \"I'm sorry but I cannot fulfill this request it goes against OpenAI use policy\". One was a dresser. Others were a recliner and a garden hose.",
         bn: "২০২৪ সালের জানুয়ারিতে কাস্টমাররা অ্যামাজনে এমন পণ্যের তালিকা দেখতে পান, যার শিরোনাম ছিল \"I'm sorry but I cannot fulfill this request it goes against OpenAI use policy\" (দুঃখিত, এই রিকোয়েস্ট OpenAI-এর নীতির বিরুদ্ধে)। একটি ছিল ড্রেসার। অন্যগুলোর মধ্যে ছিল একটি রিক্লাইনার চেয়ার আর একটি বাগানের পাইপ।"},
        {en: "Sellers had asked AI to write product names and posted whatever came back, without reading it. Amazon removed the listings and said it was improving its systems.",
         bn: "বিক্রেতারা AI দিয়ে পণ্যের নাম লিখিয়ে, না পড়েই যা এসেছে তা-ই পোস্ট করেছিলেন। অ্যামাজন তালিকাগুলো সরিয়ে দেয় এবং জানায় যে তারা নিজেদের ব্যবস্থা আরও উন্নত করছে।"}
      ],
      lesson: {en: "Read every word before you post. If you don't, your customers will.", bn: "পোস্টের আগে প্রতিটি শব্দ পড়ুন। আপনি না পড়লে আপনার কাস্টমাররা পড়বেন।"},
      src: {en: "Futurism, 12 January 2024", bn: "ফিউচারিজম, ১২ জানুয়ারি ২০২৪"}
    },
    {
      type: "outcome",
      h: {en: "How the first week went", bn: "প্রথম সপ্তাহ কেমন গেল"},
      p: {en: "This is what your four choices led to.", bn: "আপনার চারটি সিদ্ধান্তের ফল এটা।"},
      spread: {
        nodes: [{en: "AI draft", bn: "AI খসড়া"}, {en: "Mitu", bn: "মিতু"}, {en: "Shop page", bn: "দোকানের পেজ"}, {en: "Neighbours", bn: "প্রতিবেশীরা"}],
        rule: {claims: "c1", need: {"1": "wrong"}},
        good: {en: "You stopped \"all over Mirpur\" before it reached 600 neighbours.", bn: "\"পুরো মিরপুরে\" কথাটা ৬০০ প্রতিবেশীর কাছে পৌঁছানোর আগেই আপনি থামিয়েছেন।"},
        bad: {en: "Watch one wrong line travel: from the AI, past Mitu, onto the page, into 600 neighbours' feeds.", bn: "দেখুন একটি ভুল লাইন কীভাবে ছড়ায়: AI থেকে, মিতুর চোখ এড়িয়ে, পেজে, তারপর ৬০০ প্রতিবেশীর ফিডে।"}
      },
      events: [
        {when: {en: "Tuesday morning", bn: "মঙ্গলবার সকাল"}, pick: "p1",
         good: {en: "The comments are thank-yous. Every question a customer might ask was already answered in the post.", bn: "কমেন্টে শুধু ধন্যবাদ। কাস্টমারের যা যা প্রশ্ন থাকতে পারে, সবই পোস্টে ছিল।"},
         bad: {en: "Twelve comments ask the same things: how much is delivery, until what time, can I pay by bKash? Mitu answers them between exam questions.", bn: "বারোটি কমেন্টে একই প্রশ্ন: ডেলিভারি খরচ কত, কয়টা পর্যন্ত, বিকাশে দেওয়া যাবে? মিতু পরীক্ষার প্রশ্নের ফাঁকে ফাঁকে উত্তর দেয়।"}},
        {when: {en: "Wednesday", bn: "বুধবার"}, claims: "c1", need: {"1": "wrong"},
         good: {en: "Orders come from the right streets. Rubel delivers them by bicycle before lunch.", bn: "ঠিক এলাকা থেকেই অর্ডার আসে। রুবেল দুপুরের আগেই সাইকেলে পৌঁছে দেয়।"},
         bad: {en: "Orders arrive from Pallabi and Mirpur 1, four kilometres away. Karim bhai has to cancel nine of them, and two customers leave angry reviews.", bn: "চার কিলোমিটার দূরের পল্লবী আর মিরপুর ১ থেকে অর্ডার আসে। করিম ভাইকে নয়টি বাতিল করতে হয়, আর দুজন রাগী রিভিউ দেন।"}},
        {when: {en: "Wednesday night, 11:40 pm", bn: "বুধবার রাত ১১:৪০"}, claims: "c1", need: {"4": "wrong"},
         good: {en: "The shop is quiet. Orders came in between 8 am and 9 pm, as the post said.", bn: "দোকান চুপচাপ। পোস্টে যেমন লেখা, অর্ডার এসেছে সকাল ৮টা থেকে রাত ৯টার মধ্যে।"},
         bad: {en: "A customer calls three times for a \"24/7\" order. Karim bhai is asleep. She leaves a one-star review: \"False advertising.\"", bn: "এক কাস্টমার \"২৪ ঘণ্টা\" দেখে তিনবার ফোন করেন। করিম ভাই ঘুমিয়ে। তিনি এক তারা রিভিউ দেন: \"মিথ্যা বিজ্ঞাপন।\""}},
        {when: {en: "Thursday", bn: "বৃহস্পতিবার"}, claims: "c1", need: {"3": "none"},
         good: {en: "A customer asks where the vegetables come from. Karim bhai says \"Kawran Bazar, every morning at six\", and she likes the honest answer.", bn: "এক কাস্টমার জানতে চাইলেন সবজি কোথা থেকে আসে। করিম ভাই বললেন \"প্রতিদিন ভোর ছয়টায় কারওয়ান বাজার থেকে\", আর সৎ উত্তরটা তার ভালো লাগল।"},
         bad: {en: "A mother asks if her son's class can visit \"your farm\" for a school project. Karim bhai has to explain there is no farm.", bn: "এক মা জিজ্ঞেস করলেন তার ছেলের ক্লাস স্কুলের প্রজেক্টের জন্য \"আপনাদের খামার\" দেখতে আসতে পারে কিনা। করিম ভাইকে বোঝাতে হলো যে কোনো খামার নেই।"}},
        {when: {en: "The next Friday", bn: "পরের শুক্রবার"}, choice: "d1", good: ["cut"], texts: {
          post: {en: "The honey post is still being shared in the residents' group, with the doctor's comment. Two regular customers stop ordering.", bn: "মধুর পোস্ট ডাক্তারের কমেন্টসহ এখনো বাসিন্দাদের গ্রুপে ঘুরছে। দুজন নিয়মিত কাস্টমার অর্ডার দেওয়া বন্ধ করেন।"},
          ask: {en: "Mitu almost posted the honey claims because the AI said they were \"widely known\". She now knows that's not a check.", bn: "AI \"ব্যাপকভাবে পরিচিত\" বলায় মিতু প্রায় মধুর দাবিগুলো পোস্ট করে ফেলছিল। এখন সে জানে, ওটা যাচাই নয়।"},
          soften: {en: "A customer orders 6 jars because \"only 5 were left\", then sees 14 on the shelf. She laughs, but she remembers.", bn: "\"আর মাত্র ৫টি\" দেখে এক কাস্টমার ৬টি বয়াম অর্ডার দিলেন, তারপর তাকে দেখলেন ১৪টি। তিনি হাসলেন, কিন্তু মনে রাখলেন।"},
          cut: {en: "The honey sells steadily. Karim bhai asks Mitu to write every post this way, and to show him before it goes up.", bn: "মধু ধীরে ধীরে বিক্রি হচ্ছে। করিম ভাই মিতুকে বললেন সব পোস্ট এভাবেই লিখতে, আর দেওয়ার আগে তাকে দেখাতে।"}
        }}
      ],
      trust: {h: {en: "Neighbours' trust in Karim Store", bn: "করিম স্টোরের ওপর প্রতিবেশীদের আস্থা"}, l: [
        {en: "Low. People now ask \"is this true?\" under every post.", bn: "কম। এখন প্রতিটি পোস্টের নিচে মানুষ জিজ্ঞেস করে \"এটা কি সত্যি?\""},
        {en: "Mixed. Orders are coming, but a few promises didn't match what people got.", bn: "মিশ্র। অর্ডার আসছে, কিন্তু কয়েকটি প্রতিশ্রুতি বাস্তবের সাথে মেলেনি।"},
        {en: "High. The page says exactly what the shop does, and neighbours share it for that reason.", bn: "বেশি। দোকান যা করে, পেজে ঠিক তা-ই লেখা, আর সেজন্যই প্রতিবেশীরা শেয়ার করেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Before you ask, write down the goal, the reader, the facts, the format and the limits.", bn: "প্রশ্ন করার আগে লক্ষ্য, পাঠক, তথ্য, ফরম্যাট আর সীমা লিখে ফেলুন।"},
    {en: "Give AI every fact a customer will act on. Leave out private data and claims nobody checked.", bn: "কাস্টমার যে তথ্য দেখে অর্ডার দেবেন, তার সবটা AI-কে দিন। অন্যের ব্যক্তিগত তথ্য আর যাচাই না করা দাবি বাদ দিন।"},
    {en: "Add \"use only these facts\" and \"ask me if anything is unclear\".", bn: "যোগ করুন \"শুধু এই তথ্য ব্যবহার করো\" আর \"কিছু অস্পষ্ট থাকলে জিজ্ঞেস করো\"।"},
    {en: "Read every line before it goes public. Cut anything you couldn't say to a customer's face.", bn: "পাবলিক হওয়ার আগে প্রতিটি লাইন পড়ুন। যা কাস্টমারের মুখের ওপর বলতে পারতেন না, তা বাদ দিন।"}
  ],
  tryIt: {en: "Pick one real message you need to write this week: a post, a notice or an email. Ask AI once with one line, then again with goal, reader, facts, format and limits. Compare the two, and mark every line the AI invented.",
          bn: "এই সপ্তাহে আপনার লিখতে হবে এমন একটি আসল লেখা বেছে নিন: পোস্ট, নোটিশ বা ইমেইল। একবার এক লাইনে AI-কে বলুন, তারপর আবার লক্ষ্য, পাঠক, তথ্য, ফরম্যাট আর সীমা দিয়ে বলুন। দুটো মিলিয়ে দেখুন, আর AI যা বানিয়েছে তার প্রতিটি লাইনে দাগ দিন।"},
  discuss: [
    {en: "What is the \"24/7\" in your field: the phrase AI adds because it's common, not because it's true?", bn: "আপনার কাজের ক্ষেত্রে \"২৪ ঘণ্টা\" কোনটা: যে কথা AI যোগ করে কারণ তা প্রচলিত, সত্য বলে নয়?"},
    {en: "Who should approve a post before it goes public at a small shop, a club or a company?", bn: "ছোট দোকান, ক্লাব বা কোম্পানিতে পোস্ট পাবলিক হওয়ার আগে কার অনুমোদন নেওয়া উচিত?"},
    {en: "When is a little excitement fine in a post, and when does it become a false promise?", bn: "পোস্টে একটু উচ্ছ্বাস কখন ঠিক আছে, আর কখন তা মিথ্যা প্রতিশ্রুতি হয়ে যায়?"}
  ],
  links: [
    {n: "Anthropic: prompting best practices", u: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", d: {en: "Why context, audience and format make answers better.", bn: "প্রসঙ্গ, পাঠক আর ফরম্যাট কেন উত্তর ভালো করে।"}},
    {n: "OpenAI: prompt engineering best practices", u: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api", d: {en: "Short rules with before-and-after examples.", bn: "আগে-পরের উদাহরণসহ ছোট নিয়ম।"}},
    {n: "Google: prompt design strategies", u: "https://ai.google.dev/gemini-api/docs/prompting-strategies", d: {en: "Google's guide to clear instructions and constraints.", bn: "স্পষ্ট নির্দেশ আর সীমা নিয়ে গুগলের গাইড।"}},
    {n: "Directorate of National Consumer Rights Protection", u: "https://dncrp.gov.bd", d: {en: "Bangladesh's consumer rights office: why false promises in ads matter.", bn: "বাংলাদেশের ভোক্তা অধিকার অধিদপ্তর: বিজ্ঞাপনে মিথ্যা প্রতিশ্রুতি কেন গুরুত্বপূর্ণ।"}}
  ]
};
