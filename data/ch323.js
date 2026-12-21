/* Chapter 3.23: Demo day. Part 3. Code stays in English in both languages. */
TBYT.chapters[323] = {
  n: 323,
  title: {en: "Demo day", bn: "ডেমো ডে"},
  mins: 17,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 12, Thursday 4:00 pm", bn: "১২তম সপ্তাহ, বৃহস্পতিবার বিকেল ৪টা"},
      h: {en: "Five shop owners, one projector", bn: "পাঁচজন দোকানমালিক, একটা প্রজেক্টর"},
      p: {en: "Karim bhai has invited four other shop owners: Rupa apa from the pharmacy, Hasan bhai from the hardware shop, Nasrin apa who sells fabric, and Babul bhai from the tea stall wholesale. They'll decide whether to try Pasher Dokan.",
          bn: "করিম ভাই আরও চারজন দোকানমালিককে ডেকেছেন: ফার্মেসির রুপা আপা, হার্ডওয়্যারের দোকানের হাসান ভাই, কাপড় বিক্রেতা নাসরিন আপা, আর চায়ের দোকানের পাইকারি বাবুল ভাই। তারা ঠিক করবেন পাশের দোকান চেষ্টা করবেন কিনা।"},
      side: {type: "phone", app: "wa", name: {en: "Karim bhai", bn: "করিম ভাই"}, msgs: [
        {time: "9:10 am", t: {en: "Sifat, keep it simple today. They don't care about code. They care about Friday evenings and fewer phone calls.", bn: "সিফাত, আজ সহজ রেখো। ওরা কোড নিয়ে ভাবে না। ওরা ভাবে শুক্রবার সন্ধ্যা আর কম ফোন কল নিয়ে।"}}
      ]},
      p2: {en: "Twelve weeks of decisions are about to meet real users. Some of them will show today.",
           bn: "বারো সপ্তাহের সিদ্ধান্ত এখন আসল ইউজারের সামনে। কিছু আজই দেখা যাবে।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "spec",
      tag: {en: "Decision 1 of 3 · Spec", bn: "সিদ্ধান্ত ১/৩ · স্পেক"},
      h: {en: "What to show", bn: "কী দেখাবেন"},
      p: {en: "Sifat has twenty minutes.", bn: "সিফাতের হাতে বিশ মিনিট।"},
      q: {en: "Pick the demo plan.", bn: "ডেমোর প্ল্যান বাছুন।"},
      opts: [
        {id: "tasks", s: 100, t: {en: "Three real jobs an owner does every day, done start to finish on a real phone, with made-up test data, and a recorded backup in case the internet fails.", bn: "একজন মালিক প্রতিদিন করেন এমন তিনটা আসল কাজ, একটা আসল ফোনে শুরু থেকে শেষ, ডামি টেস্ট ডেটা দিয়ে, আর ইন্টারনেট গেলে রেকর্ড করা ব্যাকআপ।"},
         res: {en: "Take an order, see Friday's half-price fee, get the SMS. The owners recognise their own day.", bn: "অর্ডার নেওয়া, শুক্রবারের অর্ধেক ফি দেখা, SMS পাওয়া। মালিকেরা নিজেদের দিনটা চিনতে পারেন।"}},
        {id: "features", s: 40, t: {en: "Every feature, one by one, so they see how much was built.", bn: "প্রতিটা ফিচার, একটা একটা করে, যাতে তারা দেখেন কত কিছু বানানো হয়েছে।"},
         res: {en: "By feature nine, Babul bhai is on his phone. Nobody remembers the delivery fee.", bn: "নয় নম্বর ফিচারে বাবুল ভাই ফোনে ব্যস্ত। ডেলিভারি ফি কারো মনে নেই।"}},
        {id: "live", s: 0, t: {en: "Use Karim bhai's real account so the numbers look real.", bn: "করিম ভাইয়ের আসল অ্যাকাউন্ট ব্যবহার, যাতে সংখ্যাগুলো আসল দেখায়।"},
         res: {en: "His customers' names and phone numbers appear on a projector in front of four other shop owners.", bn: "তার কাস্টমারদের নাম আর ফোন নম্বর চারজন অন্য দোকানমালিকের সামনে প্রজেক্টরে ভেসে ওঠে।"}},
        {id: "agent", s: 10, t: {en: "Let the AI agent build a new feature live, to show how fast it is.", bn: "দ্রুততা দেখাতে AI এজেন্টকে লাইভে নতুন ফিচার বানাতে দেওয়া।"},
         res: {en: "It takes eleven minutes, the build fails once, and the owners still don't know what Pasher Dokan does for them.", bn: "এগারো মিনিট লাগে, বিল্ড একবার ফেইল করে, আর মালিকেরা এখনো জানেন না পাশের দোকান তাদের জন্য কী করে।"}}
      ],
      after: {h: {en: "Show their day, not your work", bn: "আপনার কাজ না, তাদের দিন দেখান"}, t: {en: "Users judge software by whether it fits a job they already do. The build story is for your team.", bn: "ইউজার সফটওয়্যার বিচার করেন, এটা তাদের আগে থেকে করা কাজে খাপ খায় কিনা দিয়ে। বানানোর গল্প আপনার টিমের জন্য।"}},
      learnH: {en: "Rehearse once on the real setup", bn: "আসল সেটআপে একবার মহড়া দিন"},
      learn: [
        {en: "Same phone, same Wi-Fi, same projector, the day before. Most demo failures are cables and passwords.", bn: "একই ফোন, একই ওয়াই-ফাই, একই প্রজেক্টর, আগের দিন। বেশিরভাগ ডেমো ফেইল করে তার আর পাসওয়ার্ডের ঝামেলায়।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Twelve weeks, showing up on one afternoon", bn: "বারো সপ্তাহ, এক বিকেলে হাজির"},
      p: {en: "Each habit from this part of the course protects the demo in a different way. Turn them on.", bn: "কোর্সের এই অংশের প্রতিটা অভ্যাস ডেমোকে আলাদাভাবে রক্ষা করে। চালু করুন।"},
      w: {
        toggles: [
          {id: "gate", t: {en: "The gate (3.18)", bn: "গেট (৩.১৮)"}, on: false},
          {id: "setup", t: {en: "One-command setup (3.19)", bn: "এক কমান্ডে সেটআপ (৩.১৯)"}, on: false},
          {id: "freeze", t: {en: "No deploys on demo day", bn: "ডেমো ডে-তে কোনো ডিপ্লয় না"}, on: false},
          {id: "seed", t: {en: "Made-up demo data", bn: "ডামি ডেমো ডেটা"}, on: false}
        ],
        nodes: [
          {t: {en: "A last-minute PR with a type error reaches the demo build", bn: "শেষ মুহূর্তের একটা PR টাইপ ভুলসহ ডেমো বিল্ডে পৌঁছায়"}, k: "bad", unless: "gate"},
          {t: {en: "Main is green; the demo build is the same as yesterday's rehearsal", bn: "main সবুজ; ডেমো বিল্ড গতকালের মহড়ার মতোই"}, k: "good", need: "gate"},
          {t: {en: "Sifat's laptop dies; nobody else can run the API", bn: "সিফাতের ল্যাপটপ বন্ধ; আর কেউ API চালাতে পারে না"}, k: "bad", unless: "setup"},
          {t: {en: "Mitu runs it on hers in five minutes", bn: "মিতু নিজেরটায় পাঁচ মিনিটে চালায়"}, k: "good", need: "setup"},
          {t: {en: "Joy deploys a \"small fix\" at 3:45 pm", bn: "জয় বিকেল ৩:৪৫-এ একটা \"ছোট ফিক্স\" ডিপ্লয় করে"}, k: "bad", unless: "freeze"},
          {t: {en: "Nothing changes after the rehearsal", bn: "মহড়ার পরে কিছুই বদলায় না"}, k: "good", need: "freeze"},
          {t: {en: "Real customers' numbers on the projector", bn: "প্রজেক্টরে আসল কাস্টমারদের নম্বর"}, k: "bad", unless: "seed"},
          {t: {en: "\"Rahim Store, 01700-000001\", clearly fake", bn: "\"রহিম স্টোর, 01700-000001\", স্পষ্টতই নকল"}, k: "good", need: "seed"},
          {t: {en: "A calm twenty minutes about the owners' day", bn: "মালিকদের দিন নিয়ে শান্ত বিশ মিনিট"}, k: "good", need: ["gate", "setup", "freeze", "seed"]}
        ],
        base: {en: "A calm demo is the result of boring habits.", bn: "শান্ত ডেমো একঘেয়ে অভ্যাসেরই ফল।"},
        notes: [
          {id: "gate", t: {en: "The gate doesn't stop for demo day. That's why it works on demo day.", bn: "ডেমো ডে-র জন্য গেট থামে না। এজন্যই ডেমো ডে-তে কাজ করে।"}},
          {id: "setup", t: {en: "Two people who can run the demo is the minimum.", bn: "ডেমো চালাতে পারে এমন দুজন হলো সর্বনিম্ন।"}},
          {id: "freeze", t: {en: "Pick a time after which nothing is deployed until the demo ends.", bn: "একটা সময় ঠিক করুন, যার পরে ডেমো শেষ না হওয়া পর্যন্ত কিছু ডিপ্লয় হবে না।"}},
          {id: "seed", t: {en: "A seed script with made-up shops and numbers. Libraries like Faker help.", bn: "ডামি দোকান আর নম্বরসহ একটা seed স্ক্রিপ্ট। Faker-এর মতো লাইব্রেরি সাহায্য করে।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "None of these are about AI. They're about shipping. AI just makes it faster to make the mistakes they prevent.", bn: "এর কোনোটাই AI নিয়ে না। এগুলো সফটওয়্যার পৌঁছে দেওয়া নিয়ে। AI শুধু যে ভুলগুলো এরা ঠেকায়, সেগুলো দ্রুত করে ফেলে।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "decide",
      tag: {en: "Decision 2 of 3 · Decide", bn: "সিদ্ধান্ত ২/৩ · সিদ্ধান্ত"},
      h: {en: "Seven requests, two weeks", bn: "সাতটা রিকোয়েস্ট, দুই সপ্তাহ"},
      p: {en: "After the demo, the owners ask for things. Choose what goes into the next two weeks. The rest goes on the Later list.", bn: "ডেমোর পরে মালিকেরা নানা কিছু চান। আগামী দুই সপ্তাহে কী যাবে বাছুন। বাকিটা \"পরে\" তালিকায়।"},
      on: {en: "Next 2 weeks", bn: "আগামী ২ সপ্তাহ"}, off: {en: "Later", bn: "পরে"}, onIcon: "▶", offIcon: "⏸",
      doneBtn: {en: "Plan the sprint", bn: "স্প্রিন্ট প্ল্যান"},
      resH: {en: "Your plan, compared with Tania apu's", bn: "আপনার প্ল্যান, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "Order SMS in Bangla, not English (all five asked)", bn: "অর্ডারের SMS ইংরেজি না, বাংলায় (পাঁচজনই চেয়েছেন)"}, why: {en: "Small, and every user wants it.", bn: "ছোট, আর প্রত্যেক ইউজার চান।"}},
        {k: "yes", t: {en: "The app keeps working when the internet drops for a minute", bn: "এক মিনিটের জন্য ইন্টারনেট গেলেও অ্যাপ চলতে থাকে"}, why: {en: "Rupa apa lost an order during the demo when the Wi-Fi dropped.", bn: "ডেমোর সময় ওয়াই-ফাই যাওয়ায় রুপা আপার একটা অর্ডার হারিয়েছিল।"}},
        {k: "yes", t: {en: "A larger font option", bn: "বড় ফন্টের অপশন"}, why: {en: "Hasan bhai couldn't read the totals. A day's work.", bn: "হাসান ভাই মোট টাকা পড়তে পারেননি। এক দিনের কাজ।"}},
        {k: "no", t: {en: "Pay with bKash inside the app", bn: "অ্যাপের ভেতরে bKash দিয়ে পেমেন্ট"}, why: {en: "Needs a merchant agreement and a security review first. Start the paperwork now.", bn: "আগে মার্চেন্ট কন্ট্রাক্ট আর নিরাপত্তা রিভিউ লাগবে। কাগজপত্র এখনই শুরু করুন।"}},
        {k: "no", t: {en: "Print receipts on a Bluetooth printer", bn: "ব্লুটুথ প্রিন্টারে রসিদ প্রিন্ট"}, why: {en: "Only one owner has a printer. Ask the others first.", bn: "শুধু একজন মালিকের প্রিন্টার আছে। আগে অন্যদের জিজ্ঞেস করুন।"}},
        {k: "no", t: {en: "An AI chatbot that answers customers", bn: "কাস্টমারদের উত্তর দেয় এমন AI চ্যাটবট"}, why: {en: "Exciting, but nobody described a problem it solves.", bn: "উত্তেজনাপূর্ণ, কিন্তু এটা কোন সমস্যার সমাধান করে তা কেউ বলেননি।"}},
        {k: "no", t: {en: "Dark mode", bn: "ডার্ক মোড"}, why: {en: "Nice, not needed yet.", bn: "ভালো, এখনো দরকার নেই।"}}
      ],
      good: {en: "Three small things every owner felt today. The big ones are on the Later list with a first step.", bn: "আজ প্রত্যেক মালিক যা টের পেয়েছেন এমন তিনটা ছোট জিনিস। বড়গুলো প্রথম ধাপসহ \"পরে\" তালিকায়।"},
      miss: {en: "Something every owner needed got pushed to later.", bn: "প্রত্যেক মালিকের দরকারি একটা জিনিস পরে ঠেলে দেওয়া হলো।"},
      over: {en: "A big or unasked-for feature is in the next two weeks. The small fixes will wait.", bn: "একটা বড় বা অচাওয়া ফিচার আগামী দুই সপ্তাহে। ছোট ফিক্সগুলো অপেক্ষা করবে।"},
      learnH: {en: "Listen for problems, not features", bn: "ফিচার না, সমস্যা শুনুন"},
      learn: [
        {en: "\"I lost an order when the Wi-Fi dropped\" is worth more than \"add a chatbot\". Ask \"what happened that made you want this?\"", bn: "\"ওয়াই-ফাই যাওয়ায় একটা অর্ডার হারিয়েছি\"-এর মূল্য \"একটা চ্যাটবট যোগ করো\"-এর চেয়ে বেশি। জিজ্ঞেস করুন \"কী হয়েছিল যে এটা চাইলেন?\""}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "protect",
      tag: {en: "Decision 3 of 3 · Protect", bn: "সিদ্ধান্ত ৩/৩ · সুরক্ষা"},
      h: {en: "\"Is my customers' data safe?\"", bn: "\"আমার কাস্টমারদের ডেটা কি নিরাপদ?\""},
      p: {en: "Hasan bhai asks the last question. The room goes quiet.", bn: "শেষ প্রশ্নটা করেন হাসান ভাই। ঘর চুপ হয়ে যায়।"},
      q: {en: "What does Sifat say?", bn: "সিফাত কী বলবে?"},
      opts: [
        {id: "promise", s: 0, t: {en: "\"Completely safe, 100%. Nothing can go wrong.\"", bn: "\"পুরোপুরি নিরাপদ, ১০০%। কিছুই ভুল হতে পারে না।\""},
         res: {en: "Hasan bhai has been in business for twenty years. He stops listening.", bn: "হাসান ভাই বিশ বছর ধরে ব্যবসায়। তিনি শোনা বন্ধ করে দেন।"}},
        {id: "honest", s: 100, t: {en: "\"We store names, phone numbers and orders. Only two of us can see them. Keys are locked down and checked automatically. Backups run daily. We still need to test restoring them, and I'll tell you when that's done.\"", bn: "\"আমরা নাম, ফোন নম্বর আর অর্ডার রাখি। শুধু আমরা দুজন দেখতে পারি। key-গুলো সুরক্ষিত আর অটোমেটিক্যালি যাচাই করা হয়। প্রতিদিন ব্যাকআপ হয়। সেগুলো ফেরত আনা এখনো টেস্ট করা বাকি, শেষ হলে জানাব।\""},
         res: {en: "Hasan bhai nods. \"You told me what isn't done. Now I believe the rest.\" He signs up for the trial.", bn: "হাসান ভাই মাথা নাড়েন। \"কী বাকি আছে বললে। এখন বাকিটা বিশ্বাস করি।\" তিনি ট্রায়ালে নাম লেখান।"}},
        {id: "ai", s: 10, t: {en: "\"Our AI checks the code for security problems.\"", bn: "\"আমাদের AI কোডে নিরাপত্তার সমস্যা খোঁজে।\""},
         res: {en: "It answers a different question and sounds like a sales line.", bn: "এটা অন্য প্রশ্নের উত্তর, আর বিক্রির কথার মতো শোনায়।"}},
        {id: "later", s: 40, t: {en: "\"Good question. Let me get back to you with details.\"", bn: "\"ভালো প্রশ্ন। বিস্তারিত পরে জানাচ্ছি।\""},
         res: {en: "Honest, but he leaves unsure. You had the answer; you just hadn't practised it.", bn: "সৎ, কিন্তু তিনি অনিশ্চিত হয়ে যান। উত্তরটা আপনার কাছে ছিল; শুধু অনুশীলন করা হয়নি।"}}
      ],
      after: {h: {en: "Say what's done and what isn't", bn: "কী হয়েছে আর কী হয়নি, বলুন"}, t: {en: "Trust comes from specific, checkable answers, including the gaps. \"100% safe\" is never true, and experienced people know it.", bn: "আস্থা আসে নির্দিষ্ট, যাচাইযোগ্য উত্তর থেকে, ফাঁকগুলোসহ। \"১০০% নিরাপদ\" কখনো সত্য না, আর অভিজ্ঞ মানুষ তা জানেন।"}},
      learnH: {en: "This is calibration again", bn: "এটা আবার ক্যালিব্রেশন"},
      learn: [
        {en: "Part 2 asked you to judge how confident an AI should be. Here, you're the one being judged. Claim exactly as much as you can show.", bn: "পার্ট ২-এ আপনি বিচার করেছিলেন একটা AI কতটা কনফিডেন্ট হওয়া উচিত। এখানে বিচার হচ্ছে আপনার। যতটা দেখাতে পারবেন, ঠিক ততটাই দাবি করুন।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Your demo checklist", bn: "আপনার ডেমো চেকলিস্ট"},
      p: {en: "Use this for any demo: a class project, a client meeting, a job interview.",
          bn: "যেকোনো ডেমোতে এটা ব্যবহার করুন: ক্লাস প্রজেক্ট, ক্লায়েন্ট মিটিং, চাকরির ইন্টারভিউ।"},
      mock: {type: "code", file: "DEMO.md", start: 1, lines: [
        "# Demo checklist",
        "- Audience: who, and which 3 jobs from their day will I show?",
        "- Data: made-up seed data only. No real names or numbers on screen.",
        "- Freeze: no deploys after rehearsal.",
        "- Rehearse: same device, same network, same screen, the day before.",
        "- Backup: a screen recording of all 3 jobs.",
        "- Two people can run it.",
        "- Honest answers ready: what's stored, who sees it, what isn't done yet.",
        "- Capture feedback as problems: \"what happened that made you want this?\""
      ]},
      p2: {en: "To show a phone on a projector, scrcpy mirrors an Android phone to your laptop for free. OBS Studio records the backup.",
           bn: "প্রজেক্টরে ফোন দেখাতে scrcpy ফ্রিতে Android ফোনকে ল্যাপটপে মিরর করে। OBS Studio ব্যাকআপ রেকর্ড করে।"},
      note: {en: "After the demo, write down every question you couldn't answer well. That's your next sprint's homework.", bn: "ডেমোর পরে যে প্রশ্নের ভালো উত্তর দিতে পারেননি, সব লিখে রাখুন। ওটাই পরের স্প্রিন্টের বাড়ির কাজ।"}
    },
    {
      type: "outcome",
      h: {en: "The week after demo day", bn: "ডেমো ডে-র পরের সপ্তাহ"},
      p: {en: "Some of the shop owners decide.", bn: "কয়েকজন দোকানমালিক সিদ্ধান্ত নেন।"},
      events: [
        {when: {en: "Demo day", bn: "ডেমো ডে"}, choice: "d1", good: ["tasks"], texts: {
          tasks: {en: "Three jobs, twenty minutes. Rupa apa asked when she could start.", bn: "তিনটা কাজ, বিশ মিনিট। রুপা আপা জিজ্ঞেস করলেন কবে শুরু করতে পারবেন।"},
          features: {en: "Impressive, and forgettable. Two owners said they'd think about it.", bn: "চমকপ্রদ, আর ভুলে যাওয়ার মতো। দুজন মালিক বললেন ভেবে দেখবেন।"},
          live: {en: "Karim bhai had to apologise to his customers. The demo ended early.", bn: "করিম ভাইকে কাস্টমারদের কাছে ক্ষমা চাইতে হলো। ডেমো তাড়াতাড়ি শেষ হলো।"},
          agent: {en: "The owners watched a progress bar for eleven minutes.", bn: "মালিকেরা এগারো মিনিট একটা প্রগ্রেস বার দেখলেন।"}
        }},
        {when: {en: "Next Sunday", bn: "পরের রবিবার"}, pick: "p1",
         good: {en: "Bangla SMS, offline orders and larger text shipped in two weeks.", bn: "দুই সপ্তাহে বাংলা SMS, অফলাইন অর্ডার আর বড় লেখা চালু হলো।"},
         bad: {en: "A big feature took the sprint. The small fixes are still waiting.", bn: "একটা বড় ফিচার পুরো স্প্রিন্ট নিল। ছোট ফিক্সগুলো এখনো অপেক্ষায়।"}},
        {when: {en: "Two weeks later", bn: "দুই সপ্তাহ পরে"}, choice: "d2", good: ["honest"], texts: {
          promise: {en: "Hasan bhai didn't sign up.", bn: "হাসান ভাই নাম লেখাননি।"},
          honest: {en: "Hasan bhai signed up, and asked to be told when restores were tested. They were, a week later.", bn: "হাসান ভাই নাম লেখালেন, আর ব্যাকআপ ফেরত আনা টেস্ট হলে জানাতে বললেন। এক সপ্তাহ পরে হলো।"},
          ai: {en: "Hasan bhai asked Karim bhai privately whether these boys could be trusted.", bn: "হাসান ভাই করিম ভাইকে আলাদা করে জিজ্ঞেস করলেন এই ছেলেদের বিশ্বাস করা যায় কিনা।"},
          later: {en: "Sifat sent a clear answer the next day. Hasan bhai signed up a week later.", bn: "সিফাত পরদিন একটা স্পষ্ট উত্তর পাঠাল। এক সপ্তাহ পরে হাসান ভাই নাম লেখালেন।"}
        }}
      ],
      trust: {h: {en: "The shop owners' trust in Pasher Dokan", bn: "পাশের দোকানে দোকানমালিকদের আস্থা"}, l: [
        {en: "Low. \"Come back when it's ready.\"", bn: "কম। \"তৈরি হলে আবার এসো।\""},
        {en: "Fair. Two of them will try it.", bn: "মোটামুটি। দুজন চেষ্টা করবেন।"},
        {en: "High. Four of five start the trial.", bn: "বেশি। পাঁচজনের চারজন ট্রায়াল শুরু করেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Show the user's day, not your build.", bn: "আপনার বানানো না, ইউজারের দিন দেখান।"},
    {en: "Rehearse on the real setup, freeze deploys, and keep a backup recording.", bn: "আসল সেটআপে মহড়া দিন, ডিপ্লয় বন্ধ রাখুন, আর ব্যাকআপ রেকর্ডিং রাখুন।"},
    {en: "Turn feature requests into problems before you plan.", bn: "প্ল্যানের আগে ফিচারের রিকোয়েস্টকে সমস্যায় রূপান্তর করুন।"},
    {en: "Answer safety questions with what's done and what isn't.", bn: "নিরাপত্তার প্রশ্নের উত্তর দিন, কী হয়েছে আর কী হয়নি তা বলে।"}
  ],
  tryIt: {en: "Plan a ten-minute demo of something you built, using DEMO.md. Rehearse it once for a friend who doesn't code.",
          bn: "DEMO.md ধরে নিজের বানানো কিছুর দশ মিনিটের ডেমো প্ল্যান করুন। কোড করে না এমন এক বন্ধুর সামনে একবার মহড়া দিন।"},
  discuss: [
    {en: "Which three jobs from your user's day would you show?", bn: "আপনার ইউজারের দিনের কোন তিনটা কাজ দেখাবেন?"},
    {en: "How do you say \"not done yet\" without losing the room?", bn: "শ্রোতা না হারিয়ে \"এখনো হয়নি\" কীভাবে বলবেন?"},
    {en: "Which request from the demo would you have built first, and why?", bn: "ডেমোর কোন রিকোয়েস্টটা আপনি আগে বানাতেন, আর কেন?"}
  ],
  links: [
    {n: "Nielsen Norman Group: thinking aloud", u: "https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/", d: {en: "The simplest way to learn from users watching your app.", bn: "আপনার অ্যাপ দেখা ইউজারদের কাছ থেকে শেখার সবচেয়ে সহজ উপায়।"}},
    {n: "Faker", u: "https://fakerjs.dev/", d: {en: "Generate realistic made-up demo data.", bn: "বাস্তবসম্মত ডামি ডেমো ডেটা তৈরি করুন।"}},
    {n: "scrcpy", u: "https://github.com/Genymobile/scrcpy", d: {en: "Free tool to show an Android phone's screen on your laptop.", bn: "Android ফোনের স্ক্রিন ল্যাপটপে দেখানোর ফ্রি টুল।"}},
    {n: "OBS Studio", u: "https://obsproject.com/", d: {en: "Free screen recording for your backup video.", bn: "ব্যাকআপ ভিডিওর জন্য ফ্রি স্ক্রিন রেকর্ডিং।"}}
  ]
};
