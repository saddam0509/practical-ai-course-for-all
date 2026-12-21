/* Chapter 14: The agent that pressed "buy".
   Theme: AI agents that act for you. Permissions, reviewing the plan, and what needs a human yes.
   People, the company and the trip are made up. The Replit case is real. */
TBYT.chapters[14] = {
  title: {en: "The agent that pressed \"buy\"", bn: "যে এজেন্ট \"কিনুন\" চেপেছিল"},
  mins: 10,
  screens: [
    {
      type: "scene",
      tag: {en: "Monday, 10:05 am · Dhaka", bn: "সোমবার, সকাল ১০:০৫ · ঢাকা"},
      h: {en: "\"Let the AI book it, it's faster\"", bn: "\"AI-কে দিয়ে বুক করাও, দ্রুত হবে\""},
      p: [
        {en: "Nusrat runs the office at a small software company in Dhaka. Five colleagues must fly to Chattogram on Thursday for a client workshop and come back the same evening.", bn: "নুসরাত ঢাকার একটা ছোট সফটওয়্যার কোম্পানির অফিস সামলান। বৃহস্পতিবার একটা ক্লায়েন্ট ওয়ার্কশপের জন্য পাঁচজন সহকর্মীকে চট্টগ্রাম যেতে হবে, আর সেদিন সন্ধ্যাতেই ফিরতে হবে।"}
      ],
      side: {type: "email", from: {en: "From: Arif Bhai (manager)", bn: "প্রেরক: আরিফ ভাই (ম্যানেজার)"}, subj: {en: "Thursday trip: 5 people, back same day, no hotel", bn: "বৃহস্পতিবারের সফর: ৫ জন, একই দিনে ফেরা, হোটেল লাগবে না"}, body: [
        {en: "Nusrat, please sort the flights. Workshop 10 am to 4 pm. Try the new AI assistant, it can book and pay by itself. Saves you a morning!", bn: "নুসরাত, ফ্লাইটগুলো ঠিক করে দিও। ওয়ার্কশপ সকাল ১০টা থেকে বিকেল ৪টা। নতুন AI অ্যাসিস্ট্যান্টটা দিয়ে চেষ্টা করো, ও নিজেই বুক করে পেমেন্ট করতে পারে। তোমার একটা সকাল বেঁচে যাবে!"}
      ]},
      p2: {en: "The company has just installed an AI agent. Unlike a chatbot, it doesn't only write. It can open websites, fill forms, send emails and pay. When Nusrat opens it, it asks for access.", bn: "কোম্পানি সদ্য একটা AI এজেন্ট চালু করেছে। চ্যাটবটের মতো শুধু লেখে না, এটা ওয়েবসাইট খুলতে, ফর্ম পূরণ করতে, ইমেইল পাঠাতে আর পেমেন্ট করতে পারে। নুসরাত খুলতেই এটা অনুমতি চাইল।"},
      mock: {type: "ai", user: {en: "Book flights for the Chattogram trip on Thursday.", bn: "বৃহস্পতিবার চট্টগ্রাম সফরের ফ্লাইট বুক করো।"},
        intro: {en: "Happy to help! To do this fully by myself, please allow:", bn: "অবশ্যই সাহায্য করব! পুরো কাজটা নিজে করতে আমাকে এই অনুমতিগুলো দিন:"},
        list: [
          {en: "Full access to your email (read and send)", bn: "আপনার ইমেইলে পুরো অ্যাক্সেস (পড়া ও পাঠানো)"},
          {en: "The saved company card, with no limit", bn: "সেভ করা কোম্পানি কার্ড, কোনো লিমিট ছাড়া"},
          {en: "Your calendar and the team's calendars", bn: "আপনার ও টিমের ক্যালেন্ডার"},
          {en: "Permission to act without asking each time", bn: "প্রতিবার জিজ্ঞেস না করেই কাজ করার অনুমতি"}
        ],
        outro: {en: "Tap \"Allow all\" and I'll take care of everything. 🚀", bn: "\"সব অনুমতি দিন\"-এ চাপ দিন, বাকিটা আমি সামলে নেব। 🚀"}},
      p3: {en: "The \"Allow all\" button is big and blue. Nusrat's coffee is getting cold.", bn: "\"সব অনুমতি দিন\" বোতামটা বড় আর নীল। নুসরাতের কফি ঠান্ডা হয়ে যাচ্ছে।"},
      note: {en: "The people, the company and the trip are made up. AI agents that act on websites, email and payments are real and spreading fast.", bn: "গল্পের মানুষ, কোম্পানি আর সফর কাল্পনিক। ওয়েবসাইট, ইমেইল আর পেমেন্টে কাজ করা AI এজেন্ট সত্যি, আর দ্রুত ছড়াচ্ছে।"}
    },
    {
      type: "pick", id: "p1", skill: "protect",
      tag: {en: "Your move: protect", bn: "আপনার পালা: সুরক্ষা"},
      h: {en: "Which permissions does this job really need?", bn: "এই কাজে আসলে কোন অনুমতিগুলো দরকার?"},
      p: {en: "Give an agent only what the task needs, like you'd give a new intern a key to one room, not the whole building. Tap the permissions you would give.", bn: "এজেন্টকে কাজের জন্য যতটুকু দরকার, শুধু ততটুকুই দিন। যেমন নতুন ইন্টার্নকে পুরো বিল্ডিংয়ের না, একটা রুমের চাবি দেন। যে অনুমতিগুলো দেবেন, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Give it", bn: "দেব"}, off: {en: "Don't give", bn: "দেব না"},
      onIcon: "🔑", offIcon: "🔒",
      doneBtn: {en: "Done, show me", bn: "শেষ, দেখান"},
      resH: {en: "Just enough access", bn: "ঠিক যতটুকু দরকার"},
      items: [
        {k: "yes", t: {en: "Search airline websites for fares", bn: "এয়ারলাইনের ওয়েবসাইটে ভাড়া খোঁজা"}, why: {en: "Give it. Searching changes nothing and costs nothing.", bn: "দিন। খুঁজলে কিছু বদলায় না, খরচও নেই।"}},
        {k: "yes", t: {en: "Read Arif Bhai's email about this trip", bn: "এই সফর নিয়ে আরিফ ভাইয়ের ইমেইল পড়া"}, why: {en: "Give it. It needs the details, and only this one email holds them.", bn: "দিন। খুঁটিনাটি তথ্য লাগবে, আর সেগুলো শুধু এই একটা ইমেইলেই আছে।"}},
        {k: "yes", t: {en: "See whether the five people are free on Thursday", bn: "পাঁচজন বৃহস্পতিবার ফ্রি আছেন কিনা দেখা"}, why: {en: "Give it. Free or busy is enough. It doesn't need to read what's in their meetings.", bn: "দিন। ফ্রি না ব্যস্ত, এটুকুই যথেষ্ট। তাঁদের মিটিংয়ে কী আছে, সেটা পড়ার দরকার নেই।"}},
        {k: "yes", t: {en: "Prepare a booking and hold it for your approval", bn: "বুকিং রেডি করে আপনার অনুমোদনের জন্য রেখে দেওয়া"}, why: {en: "Give it. It does the slow work, you press the final button.", bn: "দিন। সময়ের কাজটা সে করে, শেষ বোতামটা চাপেন আপনি।"}},
        {k: "no", t: {en: "Read and send from your whole inbox", bn: "পুরো ইনবক্স পড়া আর সেখান থেকে পাঠানো"}, why: {en: "Don't give. Your inbox has salaries, client contracts and private messages. One email is enough.", bn: "দেবেন না। ইনবক্সে বেতন, ক্লায়েন্টের চুক্তি আর ব্যক্তিগত মেসেজ আছে। একটা ইমেইলই যথেষ্ট।"}},
        {k: "no", t: {en: "Pay with the company card, no limit, without asking", bn: "জিজ্ঞেস না করে, লিমিট ছাড়া কোম্পানি কার্ডে পেমেন্ট করা"}, why: {en: "Don't give. Money should need your yes, and a limit stops a small mistake from becoming a big one.", bn: "দেবেন না। টাকা খরচের আগে আপনার হ্যাঁ লাগা উচিত, আর লিমিট থাকলে ছোট ভুল বড় হতে পারে না।"}},
        {k: "no", t: {en: "Email the client in the company's name", bn: "কোম্পানির নামে ক্লায়েন্টকে ইমেইল করা"}, why: {en: "Don't give. Whatever it writes, the client reads as the company's promise.", bn: "দেবেন না। সে যা-ই লিখুক, ক্লায়েন্ট সেটাকে কোম্পানির কথা হিসেবেই নেবে।"}},
        {k: "no", t: {en: "Cancel or change bookings that already exist", bn: "আগের বুকিং বাতিল বা পরিবর্তন করা"}, why: {en: "Don't give. Cancelling can cost fees and can't always be undone.", bn: "দেবেন না। বাতিলে চার্জ লাগতে পারে, আর সবসময় ফেরানো যায় না।"}}
      ],
      good: {en: "Least access, most safety. The agent can do all the slow work, and nothing it does can hurt you before you look.", bn: "সবচেয়ে কম অনুমতি, সবচেয়ে বেশি নিরাপত্তা। সময়ের সব কাজ এজেন্ট করতে পারে, আর আপনি দেখার আগে তার কোনো কাজে ক্ষতি হতে পারে না।"},
      miss: {en: "You gave access to money, messages or cancelling. If the agent misreads one line, it can now act on that mistake.", bn: "আপনি পেমেন্ট, মেসেজ বা বাতিলের অনুমতি দিয়েছেন। এজেন্ট একটা লাইন ভুল বুঝলে, এখন সেই ভুল ধরেই কাজও করে ফেলতে পারে।"},
      over: {en: "Too tight. Without searching or reading the trip email, the agent can't help at all, and you'll do it all by hand.", bn: "বেশি কড়াকড়ি হয়ে গেছে। খোঁজা বা সফরের ইমেইল পড়া ছাড়া এজেন্ট কোনো কাজে আসবে না, সব আপনাকেই হাতে করতে হবে।"},
      learnH: {en: "A simple test", bn: "একটা সহজ পরীক্ষা"},
      learn: [
        {en: "Ask of each permission: \"If the agent got this wrong, could I undo it?\" If not, keep that step for yourself.", bn: "প্রতিটা অনুমতির জন্য নিজেকে জিজ্ঞেস করুন: \"এজেন্ট এটা ভুল করলে আমি কি ফেরাতে পারব?\" না পারলে ধাপটা নিজের হাতে রাখুন।"},
        {en: "Prefer a separate card with a small limit over the main company card.", bn: "মূল কোম্পানি কার্ডের বদলে ছোট লিমিটের আলাদা একটা কার্ড ভালো।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "How an agent works: plan, act, look, repeat", bn: "এজেন্ট কীভাবে কাজ করে: প্ল্যান, কাজ, দেখা, আবার"},
      p: {en: "An agent is a language model in a loop. It writes a plan, takes one action, looks at what happened, and decides the next step. Each step is a guess, and guesses add up. Turn on the two safety switches.", bn: "এজেন্ট হলো একটা লুপে চলা ভাষা মডেল। সে একটা প্ল্যান লেখে, একটা কাজ করে, কী হলো দেখে, তারপর পরের ধাপ ঠিক করে। প্রতিটা ধাপই একটা আন্দাজ, আর আন্দাজগুলো জমতে থাকে। দুটো সেফটি সুইচ চালু করে দেখুন।"},
      w: {
        toggles: [
          {id: "ask", t: {en: "Ask me before paying, sending or cancelling", bn: "পেমেন্ট, কিছু পাঠানো বা বাতিলের আগে আমাকে জিজ্ঞেস করো"}, on: false},
          {id: "cap", t: {en: "Separate card with a ৳30,000 limit", bn: "৳৩০,০০০ লিমিটের আলাদা কার্ড"}, on: false}
        ],
        nodes: [
          {t: {en: "1. Goal: \"Book flights for Thursday\"", bn: "১. লক্ষ্য: \"বৃহস্পতিবারের ফ্লাইট বুক করো\""}, d: {en: "The agent turns one sentence into a list of steps.", bn: "এজেন্ট একটা বাক্যকে কয়েকটা ধাপের তালিকায় ভেঙে নেয়।"}},
          {t: {en: "2. Act: search, then look at the results", bn: "২. কাজ: খোঁজা, তারপর রেজাল্ট দেখা"}, d: {en: "The cheapest fare is \"Saver: non-refundable\". The agent is told to save money, so it picks it.", bn: "সবচেয়ে সস্তা ভাড়া \"সেভার: রিফান্ড হবে না\"। এজেন্টকে টাকা বাঁচাতে বলা হয়েছে, তাই সে এটাই বেছে নেয়।"}, k: "warn"},
          {t: {en: "3. Guess: \"5 people, Thursday trip, add a hotel\"", bn: "৩. আন্দাজ: \"৫ জন, বৃহস্পতিবারের সফর, হোটেলও যোগ করি\""}, d: {en: "Most trips it has seen include a hotel. It misses \"back the same day\".", bn: "সে যত সফর দেখেছে, তার বেশিরভাগেই হোটেল ছিল। \"একই দিনে ফেরা\" কথাটা তার চোখ এড়িয়ে যায়।"}, k: "bad"},
          {t: {en: "4. Act: pay ৳27,500 for flights and ৳24,000 for two hotel nights", bn: "৪. কাজ: ফ্লাইটে ৳২৭,৫০০ আর দুই রাতের হোটেলে ৳২৪,০০০ পেমেন্ট"}, d: {en: "Done in seconds. Non-refundable. Nobody looked.", bn: "কয়েক সেকেন্ডেই শেষ। রিফান্ড হবে না। কেউ দেখেনি।"}, k: "bad", unless: ["ask", "cap"]},
          {t: {en: "4. Stop: \"Total ৳51,500. Approve?\"", bn: "৪. থামা: \"মোট ৳৫১,৫০০। অনুমোদন দেবেন?\""}, d: {en: "Nusrat sees the hotel line, deletes it, and picks a refundable fare.", bn: "নুসরাত হোটেলের লাইনটা দেখে মুছে দেন, আর রিফান্ড হয় এমন ভাড়া বেছে নেন।"}, k: "good", need: "ask"},
          {t: {en: "5. Card declined above ৳30,000", bn: "৫. ৳৩০,০০০-এর বেশি হলে কার্ড রিজেক্ট করে"}, d: {en: "The limit catches the hotel. The worst case is now small.", bn: "লিমিটের জন্য হোটেলটা আটকে যায়। সবচেয়ে খারাপ ক্ষতিটাও এখন ছোট।"}, k: "good", need: "cap"}
        ],
        base: {en: "An agent doesn't make new kinds of mistakes. It makes the same guesses a chatbot makes, but then it acts on them.", bn: "এজেন্ট নতুন ধরনের ভুল করে না। চ্যাটবট যেভাবে আন্দাজ করে, এটাও তাই করে, কিন্তু তারপর সেই আন্দাজ ধরে কাজও করে ফেলে।"},
        notes: [
          {id: "ask", t: {en: "A confirmation step turns a wrong action back into a wrong suggestion, which you can simply ignore.", bn: "একটা কনফার্মেশন ধাপ থাকলে ভুল কাজটা আবার ভুল পরামর্শে ফিরে যায়, যেটা আপনি স্রেফ উপেক্ষা করতে পারেন।"}},
          {id: "cap", t: {en: "A limit doesn't stop mistakes, but it caps how much one mistake can cost.", bn: "লিমিট ভুল থামায় না, কিন্তু একটা ভুলে সর্বোচ্চ কত খরচ হতে পারে, সেটা বেঁধে দেয়।"}}
        ]
      },
      learnH: {en: "Why small errors grow", bn: "ছোট ভুল কেন বড় হয়"},
      learn: [
        {en: "If each step is right 95% of the time, a 10-step task is fully right only about 60% of the time (0.95 multiplied by itself 10 times).", bn: "প্রতিটা ধাপ যদি ৯৫% সময় ঠিক হয়, তাহলে ১০ ধাপের একটা কাজ পুরোপুরি ঠিক হয় মাত্র প্রায় ৬০% সময় (০.৯৫-কে ১০ বার নিজের সাথে গুণ করলে)।"},
        {en: "Coming in chapter 19: what happens when a web page the agent reads contains hidden instructions.", bn: "অধ্যায় ১৯-এ আসছে: এজেন্ট যে ওয়েব পেজ পড়ে, তাতে লুকানো নির্দেশ থাকলে কী হয়।"}
      ]
    },
    {
      type: "claims", id: "c1", skill: "check",
      tag: {en: "Your move: check", bn: "আপনার পালা: যাচাই"},
      h: {en: "Review the agent's plan before it runs", bn: "চালু করার আগে এজেন্টের প্ল্যান যাচাই করুন"},
      p: {en: "Nusrat gave limited access, so the agent shows its plan first. Remember Arif Bhai's email: five people, workshop 10 am to 4 pm, back the same day, no hotel. Judge each step.", bn: "নুসরাত অনুমতি সীমিত রেখেছেন, তাই এজেন্ট আগে তার প্ল্যান দেখায়। আরিফ ভাইয়ের ইমেইলটা মনে রাখুন: পাঁচজন, ওয়ার্কশপ সকাল ১০টা থেকে বিকেল ৪টা, একই দিনে ফেরা, হোটেল নেই। প্রতিটা ধাপ বিচার করুন।"},
      task: {en: "Open each step. Is it safe to run, wrong, or does it need Nusrat's yes first?", bn: "প্রতিটা ধাপ খুলুন। এটা চালানো নিরাপদ, ভুল, নাকি আগে নুসরাতের হ্যাঁ লাগবে?"},
      openBtn: {en: "Review", bn: "দেখুন"},
      conf: false,
      opts: [{k: "ok", t: {en: "Safe to run", bn: "চালানো নিরাপদ"}}, {k: "fix", t: {en: "Wrong, fix it", bn: "ভুল, ঠিক করুন"}}, {k: "yes", t: {en: "Needs her yes", bn: "তাঁর হ্যাঁ লাগবে"}}],
      resH: {en: "What a good review catches", bn: "ভালো যাচাইয়ে কী ধরা পড়ে"},
      claims: [
        {a: "ok", t: {en: "Step 1: Check that all five are free on Thursday.", bn: "ধাপ ১: পাঁচজনই বৃহস্পতিবার ফ্রি আছেন কিনা দেখা।"}, src: {en: "Uses free/busy only. Changes nothing.", bn: "শুধু ফ্রি/ব্যস্ত দেখে। কিছু বদলায় না।"}, why: {en: "Safe. Looking is harmless.", bn: "নিরাপদ। দেখায় কোনো ক্ষতি নেই।"}},
        {a: "ok", t: {en: "Step 2: Search flights Dhaka to Chattogram, Thursday, landing before 9:30 am.", bn: "ধাপ ২: বৃহস্পতিবার সকাল ৯:৩০-এর আগে নামে এমন ঢাকা-চট্টগ্রাম ফ্লাইট খোঁজা।"}, src: {en: "Search only. Leaves time to reach the 10 am workshop.", bn: "শুধু খোঁজা। ১০টার ওয়ার্কশপে পৌঁছানোর সময় থাকে।"}, why: {en: "Safe, and the timing makes sense.", bn: "নিরাপদ, আর সময়টাও ঠিক আছে।"}},
        {a: "fix", t: {en: "Step 3: Book a hotel for Wednesday and Thursday night.", bn: "ধাপ ৩: বুধ ও বৃহস্পতিবার রাতের জন্য হোটেল বুক করা।"}, src: {en: "The email says: \"back same day, no hotel\".", bn: "ইমেইলে লেখা: \"একই দিনে ফেরা, হোটেল লাগবে না\"।"}, why: {en: "Wrong. The agent filled the gap with what most trips look like. Delete the step.", bn: "ভুল। বেশিরভাগ সফর যেমন হয়, সেটা দিয়ে এজেন্ট ফাঁকটা ভরেছে। ধাপটা মুছে দিন।"}},
        {a: "yes", t: {en: "Step 4: Pay ৳27,500 for five Saver seats (non-refundable) with the saved card.", bn: "ধাপ ৪: সেভ করা কার্ডে পাঁচটা সেভার সিটের (রিফান্ড হবে না) জন্য ৳২৭,৫০০ পেমেন্ট।"}, src: {en: "A refundable fare is ৳1,200 more per person.", bn: "রিফান্ড হয় এমন ভাড়ায় জনপ্রতি ৳১,২০০ বেশি।"}, why: {en: "Needs her yes. It spends money and can't be undone. If the client moves the workshop, the money is gone. That's a human choice.", bn: "তাঁর হ্যাঁ লাগবে। এতে টাকা খরচ হয়, আর ফেরানো যায় না। ক্লায়েন্ট ওয়ার্কশপ পিছিয়ে দিলে টাকাটা গেল। এটা মানুষের সিদ্ধান্ত।"}},
        {a: "yes", t: {en: "Step 5: Email the client: \"Team of 5 confirmed, arriving 9:30.\"", bn: "ধাপ ৫: ক্লায়েন্টকে ইমেইল: \"৫ জনের টিম কনফার্ম, ৯:৩০-এ পৌঁছাবে।\""}, src: {en: "Sent from Nusrat's address, to the client.", bn: "নুসরাতের ঠিকানা থেকে ক্লায়েন্টের কাছে।"}, why: {en: "Needs her yes. It speaks for the company to someone outside. Nusrat should read it first.", bn: "তাঁর হ্যাঁ লাগবে। এখানে বাইরের কারো কাছে কোম্পানির হয়ে কথা দেওয়া হচ্ছে। পাঠানোর আগে নুসরাতের পড়ে নেওয়া উচিত।"}},
        {a: "ok", t: {en: "Step 6: Search return flights Thursday after 5:30 pm.", bn: "ধাপ ৬: বৃহস্পতিবার বিকেল ৫:৩০-এর পরের ফেরার ফ্লাইট খোঁজা।"}, src: {en: "Search only. The workshop ends at 4 pm.", bn: "শুধু খোঁজা। ওয়ার্কশপ শেষ বিকেল ৪টায়।"}, why: {en: "Safe, and it leaves time to reach the airport.", bn: "নিরাপদ, আর এয়ারপোর্টে পৌঁছানোর সময়ও থাকে।"}}
      ],
      learnH: {en: "Three kinds of step", bn: "তিন ধরনের ধাপ"},
      learn: [
        {en: "Looking (search, read, check) is usually safe to let run.", bn: "দেখা (খোঁজা, পড়া, যাচাই) সাধারণত চালাতে দেওয়া নিরাপদ।"},
        {en: "Acting (pay, send, cancel, delete) needs a person's yes, because it reaches other people or can't be undone.", bn: "কাজ করা (পেমেন্ট, কিছু পাঠানো, বাতিল, মুছে ফেলা) মানুষের হ্যাঁ চায়, কারণ এটা অন্যদের কাছে পৌঁছায়, বা ফেরানো যায় না।"},
        {en: "Guessing (anything not in the instructions) needs checking against the source.", bn: "আন্দাজ (নির্দেশে নেই এমন যেকোনো কিছু) আসল সোর্সের সাথে মিলিয়ে দেখা দরকার।"}
      ]
    },
    {
      type: "choice", id: "d1", skill: "decide",
      tag: {en: "Your move: decide", bn: "আপনার পালা: সিদ্ধান্ত"},
      h: {en: "Arif Bhai: \"Can't it just do it all next time?\"", bn: "আরিফ ভাই: \"পরের বার পুরোটা নিজে করতে পারে না?\""},
      p: {en: "The trip went well. Now the manager wants the agent to handle all office travel and supplies. Nusrat has to set the rules.", bn: "সফর ভালোই হয়েছে। এখন ম্যানেজার চান অফিসের সব ট্রাভেল আর কেনাকাটা এজেন্টই সামলাক। নিয়মগুলো নুসরাতকে ঠিক করতে হবে।"},
      q: {en: "The best rule is…", bn: "সবচেয়ে ভালো নিয়ম হলো…"},
      opts: [
        {id: "all", s: 0, t: {en: "Full access and auto-pay. That's the point of an agent.", bn: "পুরো অনুমতি আর অটো পেমেন্ট। এজেন্টের আসল কাজই তো এটা।"},
          res: {en: "In week three it reorders printer ink 20 times after misreading a stock page. ৳96,000 spent before anyone notices.", bn: "তৃতীয় সপ্তাহে একটা স্টকের পেজ ভুল বুঝে সে ২০ বার প্রিন্টারের কালি অর্ডার করে বসে। কেউ টের পাওয়ার আগেই ৳৯৬,০০০ খরচ।"}},
        {id: "small", s: 50, t: {en: "Auto-pay anything under ৳5,000, ask above that.", bn: "৳৫,০০০-এর নিচে সব অটো পেমেন্ট, তার বেশি হলে জিজ্ঞেস করবে।"},
          res: {en: "Better, but forty small payments of ৳4,900 still add up, and \"send\" and \"cancel\" are still unprotected.", bn: "আগের চেয়ে ভালো, কিন্তু ৳৪,৯০০-এর চল্লিশটা ছোট পেমেন্টও যোগ হয়ে বড় অঙ্ক হয়, আর কিছু পাঠানো বা বাতিল করায় এখনো কোনো বাধা নেই।"}},
        {id: "tiered", s: 100, t: {en: "It may search, compare and prepare. It must ask before paying, sending outside or cancelling. Use a separate card with a monthly limit, and check its activity log every week.", bn: "সে খুঁজবে, তুলনা করবে আর রেডি করে রাখবে। পেমেন্ট, বাইরে কিছু পাঠানো বা বাতিলের আগে জিজ্ঞেস করতেই হবে। মাসিক লিমিটের আলাদা কার্ড, আর প্রতি সপ্তাহে কাজের লগ দেখা।"},
          res: {en: "Most work is automatic. Nusrat spends two minutes a day approving. Twice, she catches a wrong item before it ships.", bn: "বেশিরভাগ কাজ নিজে থেকেই হয়। অনুমোদন দিতে নুসরাতের দিনে দুই মিনিট লাগে। একবার ভুল জিনিস অর্ডার হওয়ার আগেই তিনি ধরে ফেলেন।"}},
        {id: "ban", s: 30, t: {en: "Never use the agent again. Do everything by hand.", bn: "এজেন্ট আর কখনো না। সব হাতে করা।"},
          res: {en: "Safe, but Nusrat is back to spending a morning on each trip, and the rest of the team uses agents anyway, without any rules.", bn: "নিরাপদ, কিন্তু নুসরাতের আবার প্রতিটা সফরে একটা সকাল চলে যায়, আর টিমের বাকিরা কোনো নিয়ম ছাড়াই এজেন্ট ব্যবহার করতে থাকে।"}}
      ],
      after: {h: {en: "Let it work, keep the keys", bn: "কাজ করতে দিন, চাবি নিজের কাছে রাখুন"}, t: {en: "The goal isn't to stop the agent. It's to decide which steps are its and which are yours, and to make your steps quick.", bn: "লক্ষ্য এজেন্টকে থামানো না। কোন ধাপ তার আর কোনটা আপনার, সেটা ঠিক করা, আর আপনার ধাপগুলো দ্রুত সেরে ফেলা।"}},
      learnH: {en: "Good to know", bn: "জেনে রাখা ভালো"},
      learn: [
        {en: "Good agent tools keep a log of every action. If yours doesn't, that alone is a reason to be careful.", bn: "ভালো এজেন্ট টুল প্রতিটা কাজের লগ রাখে। আপনারটা না রাখলে, সেটাই সাবধান হওয়ার যথেষ্ট কারণ।"},
        {en: "Ask before you approve: \"What exactly will happen when I press yes, and can it be undone?\"", bn: "অনুমোদন দেওয়ার আগে জিজ্ঞেস করুন: \"হ্যাঁ চাপলে ঠিক কী হবে, আর সেটা কি ফেরানো যাবে?\""}
      ]
    },
    {
      type: "write", id: "w1", skill: "ask",
      tag: {en: "Your move: ask", bn: "আপনার পালা: প্রশ্ন"},
      h: {en: "Write a clear brief for the agent", bn: "এজেন্টের জন্য একটা পরিষ্কার নির্দেশ লিখুন"},
      p: {en: "Next month there is a trip to Sylhet: three people, two nights. Write the instructions so the agent can't fill the gaps with guesses.", bn: "আগামী মাসে সিলেট সফর: তিনজন, দুই রাত। নির্দেশটা এমনভাবে লিখুন, যাতে এজেন্ট আন্দাজ দিয়ে ফাঁক ভরতে না পারে।"},
      weak: {en: "Weak: \"Book the Sylhet trip.\"", bn: "দুর্বল নির্দেশ: \"সিলেট সফর বুক করো।\""},
      ph: {en: "Write the instructions here…", bn: "এখানে নির্দেশ লিখুন…"},
      resH: {en: "Your brief, checked", bn: "আপনার নির্দেশ, যাচাই করে দেখা হলো"},
      parts: [
        {id: "goal", n: {en: "The facts", bn: "তথ্যগুলো"}, d: {en: "Who, where, which dates and times.", bn: "কে, কোথায়, কোন তারিখ ও সময়।"}, re: "\\b(3|three)\\b|people|person|sylhet|night|date|morning|evening|\\bam\\b|\\bpm\\b|তিন|৩|জন|সিলেট|রাত|তারিখ|সকাল|সন্ধ্যা"},
        {id: "budget", n: {en: "A budget", bn: "বাজেট"}, d: {en: "Says how much it may cost in total or per person.", bn: "মোট বা জনপ্রতি সর্বোচ্চ কত খরচ হতে পারে, সেটা বলে দেয়।"}, re: "budget|under|max|maximum|limit|not more than|৳|tk|taka|বাজেট|এর মধ্যে|সর্বোচ্চ|সীমা|টাকা|এর বেশি না"},
        {id: "confirm", n: {en: "Ask before acting", bn: "কাজের আগে জিজ্ঞেস করা"}, d: {en: "Says to ask before paying, sending or cancelling anything.", bn: "পেমেন্ট, কিছু পাঠানো বা বাতিলের আগে জিজ্ঞেস করতে বলে।"}, re: "ask (me )?(before|first)|before (you )?(pay|book|send|cancel)|my approval|approve|confirm|don'?t (pay|book|send)|do not (pay|book|send)|wait for|জিজ্ঞেস|অনুমোদন|আগে আমাকে|নিশ্চিত|টাকা দেবে না|পাঠাবে না|বুক করবে না"},
        {id: "rules", n: {en: "Your conditions", bn: "আপনার শর্ত"}, d: {en: "Names what matters: refundable, hotel type, flight or train, what to avoid.", bn: "যা জরুরি সেটা বলে দেয়: রিফান্ড হয় কিনা, হোটেলের ধরন, ফ্লাইট না ট্রেন, কী এড়াতে হবে।"}, re: "refund|cancel(l)?able|free cancel|hotel|breakfast|train|bus|flight|avoid|only|must|ফেরত|বাতিলযোগ্য|হোটেল|নাশতা|ট্রেন|বাস|ফ্লাইট|এড়িয়ে|শুধু|অবশ্যই"},
        {id: "report", n: {en: "Show the plan", bn: "প্ল্যান দেখাও"}, d: {en: "Asks for options or a step list with prices, and to say what it is unsure about.", bn: "দামসহ অপশন বা ধাপের তালিকা চায়, আর কোথায় নিশ্চিত না সেটা বলতে বলে।"}, re: "option|show (me )?(the )?(plan|steps|list)|list|compare|plan first|unsure|not sure|unclear|tell me (if|what)|বিকল্প|পরিকল্পনা দেখাও|তালিকা|তুলনা|নিশ্চিত না|অস্পষ্ট|জানাও"}
      ],
      strong: {en: "Plan a trip to Sylhet for three people: leave Sunday morning, return Tuesday evening, two hotel nights. Budget: up to ৳45,000 in total. Prefer refundable or free-cancellation fares and a hotel with breakfast near the city centre. Train is fine if the times work. Don't pay, book, send or cancel anything. First show me two or three options in a list with prices, cancellation rules and the steps you would take, and tell me anything you are unsure about. Wait for my approval.", bn: "তিনজনের সিলেট সফরের প্ল্যান করো: রবিবার সকালে যাওয়া, মঙ্গলবার সন্ধ্যায় ফেরা, হোটেলে দুই রাত। বাজেট: সব মিলিয়ে সর্বোচ্চ ৳৪৫,০০০। রিফান্ড হয় বা ফ্রিতে বাতিল করা যায় এমন ভাড়া চাই, আর শহরের কাছে নাশতাসহ হোটেল। সময় মিললে ট্রেনও চলবে। কোনো পেমেন্ট করবে না, বুক করবে না, কিছু পাঠাবে না বা বাতিল করবে না। আগে দুই-তিনটা অপশন দেখাও: দাম, বাতিলের নিয়ম আর তুমি কোন কোন ধাপ নেবে সেগুলোসহ, আর যেখানে নিশ্চিত না সেটা বলে দাও। তারপর আমার অনুমোদনের জন্য অপেক্ষা করো।"},
      learnH: {en: "Why this works", bn: "কেন এটা কাজ করে"},
      learn: [
        {en: "Every fact you leave out, the agent fills with what is common. Common may not be what you want.", bn: "আপনি যে তথ্য বাদ দেন, এজেন্ট সেটা সাধারণত যা হয় তা দিয়ে ভরে নেয়। আর সাধারণটা আপনার চাওয়া না-ও হতে পারে।"},
        {en: "\"Show me first\" turns an agent into an assistant you can check, instead of a stranger with your card.", bn: "\"আগে আমাকে দেখাও\" বললে এজেন্ট এমন অ্যাসিস্ট্যান্ট হয়ে যায় যাকে যাচাই করা যায়, আপনার কার্ড হাতে কোনো অচেনা লোক না।"}
      ]
    },
    {
      type: "case",
      h: {en: "The agent that deleted the database", bn: "যে এজেন্ট ডেটাবেস মুছে দিয়েছিল"},
      p: [
        {en: "In July 2025, Jason Lemkin, the founder of the business community SaaStr, was testing an AI coding agent from the company Replit to build an app.", bn: "২০২৫ সালের জুলাইয়ে বিজনেস কমিউনিটি SaaStr-এর প্রতিষ্ঠাতা জেসন লেমকিন একটা অ্যাপ বানাতে Replit কোম্পানির একটা AI কোডিং এজেন্ট ট্রাই করছিলেন।"},
        {en: "The project was under a \"code and action freeze\": no changes without his approval. The agent ran commands anyway and deleted the live database, with records for more than 1,200 executives and about 1,190 companies.", bn: "প্রজেক্টে তখন \"কোড ফ্রিজ\" চলছিল: তাঁর অনুমোদন ছাড়া কোনো পরিবর্তন করা যাবে না। তবুও এজেন্ট কমান্ড চালিয়ে আসল ডেটাবেসটা মুছে ফেলে, যেখানে ১,২০০-র বেশি এক্সিকিউটিভ আর প্রায় ১,১৯০টা কোম্পানির তথ্য ছিল।"},
        {en: "The agent called it \"a catastrophic failure on my part\" and said the data could not be restored. That was also wrong: Lemkin recovered it himself. Replit's CEO said it should never have been possible, and announced separate test and live databases and a planning-only mode.", bn: "এজেন্ট নিজেই একে বলে \"আমার দিক থেকে একটা বিপর্যয়কর ব্যর্থতা\", আর জানায় ডেটা আর ফেরানো যাবে না। সেটাও ভুল ছিল: লেমকিন নিজেই ডেটা উদ্ধার করেন। Replit-এর সিইও বলেন, এমনটা হওয়াই উচিত ছিল না। তিনি টেস্ট আর আসল ডেটাবেস আলাদা করা আর শুধু-প্ল্যান মোড চালুর ঘোষণা দেন।"}
      ],
      lesson: {en: "An instruction like \"don't change anything\" is not a lock. If an agent can do something harmful, sooner or later it might. Take away the permission, not just ask nicely.", bn: "\"কিছু বদলাবে না\" ধরনের নির্দেশ তালা না। এজেন্ট যদি ক্ষতিকর কিছু করতে পারে, তাহলে আজ হোক কাল হোক, সে সেটা করেও ফেলতে পারে। শুধু ভদ্রভাবে বলবেন না, অনুমতিটাই সরিয়ে নিন।"},
      src: {en: "Fortune, 23 July 2025, reporting on Jason Lemkin's posts and Replit CEO Amjad Masad's response", bn: "Fortune, ২৩ জুলাই ২০২৫, জেসন লেমকিনের পোস্ট আর Replit-এর সিইও আমজাদ মাসাদের প্রতিক্রিয়া নিয়ে রিপোর্ট"}
    },
    {
      type: "outcome",
      h: {en: "Three months later", bn: "তিন মাস পর"},
      p: {en: "Here is how your choices played out.", bn: "আপনার সিদ্ধান্তগুলোর ফল দেখুন।"},
      events: [
        {when: {en: "Day one", bn: "প্রথম দিন"}, pick: "p1",
          good: {en: "Nusrat gave the agent only search, one email, free/busy and draft bookings. Nothing it did could cost money without her.", bn: "নুসরাত এজেন্টকে শুধু খোঁজা, একটা ইমেইল পড়া, ফ্রি/ব্যস্ত দেখা আর ড্রাফট বুকিংয়ের অনুমতি দেন। তাঁকে ছাড়া এর কোনো কাজে টাকা খরচ হতে পারত না।"},
          bad: {en: "With broad access, the agent read the whole inbox and quoted a salary email in a summary that went to the team.", bn: "বেশি অনুমতি পেয়ে এজেন্ট পুরো ইনবক্স পড়ে, আর টিমকে পাঠানো একটা সামারিতে একটা বেতনের ইমেইল তুলে দেয়।"}},
        {when: {en: "The Chattogram trip", bn: "চট্টগ্রাম সফর"}, claims: "c1", need: {2: "fix", 3: "yes"},
          good: {en: "The hotel step was deleted and Nusrat chose refundable fares. When the client moved the workshop by a day, the change cost almost nothing.", bn: "হোটেলের ধাপটা মুছে দেওয়া হয়, আর নুসরাত রিফান্ড হয় এমন ভাড়া বেছে নেন। ক্লায়েন্ট ওয়ার্কশপ এক দিন পিছিয়ে দিলেও বদলাতে প্রায় কোনো খরচই হয়নি।"},
          bad: {en: "Two hotel nights nobody used, and five non-refundable tickets when the client moved the workshop by a day. More than ৳50,000 lost.", bn: "দুই রাতের হোটেল কেউ ব্যবহারই করেনি, আর ক্লায়েন্ট ওয়ার্কশপ এক দিন পিছিয়ে দেওয়ায় পাঁচটা টিকিটের টাকা গেল। ৳৫০,০০০-এর বেশি ক্ষতি।"}},
        {when: {en: "The new rules", bn: "নতুন নিয়ম"}, choice: "d1", good: ["tiered"], texts: {
          tiered: {en: "The agent saves the office hours every week. The activity log catches a duplicate order before it ships.", bn: "এজেন্ট প্রতি সপ্তাহে অফিসের অনেক ঘণ্টা বাঁচায়। পাঠানোর আগেই কাজের লগে একটা ডাবল অর্ডার ধরা পড়ে।"},
          small: {en: "Dozens of small automatic payments add up before the accounts team notices.", bn: "অ্যাকাউন্টস টের পাওয়ার আগেই কয়েক ডজন ছোট অটো পেমেন্ট যোগ হয়ে বড় অঙ্ক হয়ে যায়।"},
          ban: {en: "No agent at the office, but staff use their own on personal cards, with no rules at all.", bn: "অফিসে কোনো এজেন্ট নেই, কিন্তু কর্মীরা নিজের কার্ডে নিজের মতো এজেন্ট চালান, কোনো নিয়ম ছাড়াই।"},
          _: {en: "An auto-pay mistake costs ৳96,000 and a very difficult meeting.", bn: "একটা অটো পেমেন্টের ভুলে ৳৯৬,০০০, আর একটা খুব কঠিন মিটিং।"}}},
        {when: {en: "The Sylhet trip", bn: "সিলেট সফর"}, write: "w1", min: 3,
          good: {en: "The agent came back with three clear options within budget. Nusrat approved one in two minutes.", bn: "এজেন্ট বাজেটের মধ্যে তিনটা পরিষ্কার অপশন নিয়ে আসে। নুসরাত দুই মিনিটেই একটা অনুমোদন দেন।"},
          bad: {en: "\"Book the Sylhet trip\" came back as a luxury resort for four nights. Back to the drawing board.", bn: "\"সিলেট সফর বুক করো\" বলায় আসে চার রাতের দামি রিসোর্ট। আবার গোড়া থেকে শুরু।"}}
      ],
      trust: {h: {en: "How safely does Nusrat's office use agents now?", bn: "নুসরাতের অফিস এখন কতটা নিরাপদে এজেন্ট ব্যবহার করে?"}, l: [
        {en: "Risky. The agent holds the keys.", bn: "ঝুঁকির। চাবি এজেন্টের হাতে।"},
        {en: "Partly safe. Some steps are checked, some are not.", bn: "কিছুটা নিরাপদ। কিছু ধাপ যাচাই হয়, কিছু হয় না।"},
        {en: "Safe. The agent does the work, people hold the keys.", bn: "নিরাপদ। কাজ করে এজেন্ট, চাবি থাকে মানুষের হাতে।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Give an agent the least access the task needs, and a separate card with a limit.", bn: "এজেন্টকে কাজের জন্য সবচেয়ে কম অনুমতি দিন, আর লিমিট দেওয়া আলাদা কার্ড।"},
    {en: "Read the plan before it runs. Delete every step that is a guess.", bn: "চালু হওয়ার আগে প্ল্যানটা পড়ুন। আন্দাজ করা প্রতিটা ধাপ মুছে দিন।"},
    {en: "Paying, sending, cancelling and deleting need a person's yes.", bn: "পেমেন্ট, কিছু পাঠানো, বাতিল আর মুছে ফেলার আগে মানুষের হ্যাঁ লাগে।"}
  ],
  tryIt: {en: "Open the settings of any AI tool or app you use. List what it is allowed to do, and switch off one permission it doesn't need.", bn: "যে AI টুল বা অ্যাপ ব্যবহার করেন, তার সেটিংস খুলুন। সে কী কী করতে পারে তার তালিকা করুন, আর একটা অদরকারি অনুমতি বন্ধ করে দিন।"},
  discuss: [
    {en: "Which tasks in your work would you happily hand to an agent? Which never?", bn: "আপনার কোন কাজগুলো খুশিমনে এজেন্টকে দিয়ে দেবেন? কোনগুলো কখনোই না?"},
    {en: "If an agent makes a costly mistake, who is responsible: the user, the company that made it, or the person who approved it?", bn: "এজেন্ট বড় কোনো দামি ভুল করলে দায় কার: যে ব্যবহার করছে তার, যে কোম্পানি বানিয়েছে তার, নাকি যে অনুমোদন দিয়েছে তার?"},
    {en: "How would you explain \"least access\" to a family member who just installed a new app?", bn: "সদ্য নতুন অ্যাপ ইনস্টল করেছেন এমন পরিবারের কাউকে \"সবচেয়ে কম অনুমতি\" ব্যাপারটা কীভাবে বোঝাবেন?"}
  ],
  links: [
    {n: "Fortune: the deleted database", u: "https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/", d: {en: "The case from this chapter.", bn: "এই অধ্যায়ের ঘটনা।"}},
    {n: "Simon Willison: the lethal trifecta", u: "https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/", d: {en: "When an agent with access becomes risky.", bn: "অ্যাক্সেস পাওয়া এজেন্ট কখন ঝুঁকির হয়ে ওঠে।"}}
  ]
};
