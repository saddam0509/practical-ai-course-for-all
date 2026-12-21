/* Chapter 3.1: The 8 GB laptop. Part 3, Build with control, section "Your setup".
   Sifat's first week at Pasher Dokan, a made-up Dhaka startup.
   Code stays in English in both languages. Edit the words freely; keep the structure. */
TBYT.chapters[301] = {
  n: 301,
  title: {en: "The 8 GB laptop", bn: "৮ জিবি র‍্যামের ল্যাপটপ"},
  mins: 18,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 1 of the internship, Sunday 9:30 am", bn: "ইন্টার্নশিপের ১ম সপ্তাহ, রবিবার সকাল ৯:৩০"},
      h: {en: "No budget, one old laptop, real code", bn: "বাজেট নেই, একটা পুরোনো ল্যাপটপ, আসল কোড"},
      p: {en: "Sifat starts his internship at Pasher Dokan today. His laptop has 8 GB of RAM and a cracked screen corner. He has no money for paid AI plans, and he will be working on code that belongs to the company.",
          bn: "আজ পাশের দোকানে সিফাতের ইন্টার্নশিপের প্রথম দিন। ল্যাপটপে ৮ জিবি র‍্যাম, স্ক্রিনের এক কোণা ফাটা। পেইড AI প্ল্যান কেনার টাকা নেই, আর সে কাজ করবে কোম্পানির নিজস্ব কোডে।"},
      side: {type: "phone", app: "wa", name: {en: "Pasher Dokan dev team", bn: "পাশের দোকান ডেভ টিম"}, msgs: [
        {t: {en: "Tania: Welcome Sifat! Set up your AI tools today. We don't pay for any yet.", bn: "তানিয়া: স্বাগতম সিফাত! আজ তোমার AI টুলগুলো সেট করে নাও। আমরা এখনো কোনোটার জন্য টাকা দিই না।"}, time: "09:20"},
        {t: {en: "Joy: There's a Facebook group selling shared premium logins for ৳300 a month 😎", bn: "জয়: একটা ফেসবুক গ্রুপে ৳৩০০ মাসে শেয়ার করা প্রিমিয়াম লগইন বিক্রি হয় 😎"}, time: "09:22"},
        {t: {en: "Tania: One rule: customer data never goes into any AI tool.", bn: "তানিয়া: নিয়ম একটাই, কাস্টমারের ডেটা কখনো কোনো AI টুলে যাবে না।"}, time: "09:23"}
      ]},
      p2: {en: "There are many honest ways to get good AI help for free in 2026. The trick is knowing what each one costs you in privacy, speed and limits.",
           bn: "২০২৬ সালে টাকা ছাড়াই ভালো AI সাহায্য পাওয়ার অনেক সৎ উপায় আছে। আসল কথা হলো জানা, কোন টুল আপনার প্রাইভেসি, স্পিড আর লিমিটের দিক থেকে কী দাম নেয়।"},
      note: {en: "You will make 3 decisions. Free plans and their limits change often, so always check the official page.", bn: "আপনাকে ৩টা সিদ্ধান্ত নিতে হবে। ফ্রি প্ল্যান আর তার লিমিট প্রায়ই বদলায়, তাই সবসময় অফিশিয়াল পেজ দেখে নিন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "decide",
      tag: {en: "Decision 1 of 3 · Decide", bn: "সিদ্ধান্ত ১/৩ · বেছে নেওয়া"},
      h: {en: "Which setup does Sifat build?", bn: "সিফাত কোন সেটআপ বানাবে?"},
      p: {en: "He has one morning to set up. Each option is something real interns try.", bn: "সেটআপের জন্য হাতে শুধু একটা সকাল। নিচের প্রত্যেকটা উপায় আসল ইন্টার্নরা সত্যিই চেষ্টা করে।"},
      q: {en: "What does he choose?", bn: "সে কী বেছে নেবে?"},
      opts: [
        {id: "shared", s: 0, t: {en: "Buy Joy's shared premium login for ৳300 a month.", bn: "জয়ের কথামতো মাসে ৳৩০০ দিয়ে শেয়ার করা প্রিমিয়াম লগইন কিনবে।"},
         res: {en: "It works for nine days, then the account is banned for breaking the provider's terms. Worse, a stranger who owns the login can read every chat, including Pasher Dokan's code.",
               bn: "নয় দিন চলে, তারপর প্রোভাইডারের নিয়ম ভাঙার দায়ে অ্যাকাউন্ট ব্যান হয়ে যায়। তার চেয়েও খারাপ ব্যাপার: লগইনটার মালিক একজন অচেনা লোক, আর তিনি পাশের দোকানের কোডসহ সব চ্যাট পড়তে পারেন।"}},
        {id: "chat", s: 40, t: {en: "Use only the free web chat and paste code into it.", bn: "শুধু ফ্রি ওয়েব চ্যাট ব্যবহার করবে, আর সেখানে কোড পেস্ট করবে।"},
         res: {en: "It helps, but copying files back and forth is slow, the chat can't run anything, and it's easy to paste a file with a secret in it.",
               bn: "কাজ চলে, কিন্তু বারবার ফাইল কপি-পেস্ট করতে সময় যায়, চ্যাট নিজে কিছু রান করতে পারে না, আর ভুল করে সিক্রেটওয়ালা ফাইল পেস্ট করে ফেলা খুব সহজ।"}},
        {id: "big", s: 20, t: {en: "Download the biggest open model he can find and run everything locally.", bn: "সবচেয়ে বড় যে ওপেন মডেল পাওয়া যায়, সেটা ডাউনলোড করে সব লোকালি রান করবে।"},
         res: {en: "A 32-billion-parameter model needs about 20 GB of memory. On 8 GB the laptop swaps to disk, the fan screams, and one answer takes four minutes.",
               bn: "৩২ বিলিয়ন প্যারামিটারের মডেল চালাতে প্রায় ২০ জিবি মেমরি লাগে। ৮ জিবিতে ল্যাপটপ ডিস্কে সোয়াপ করতে থাকে, ফ্যান গোঁ গোঁ করে, আর একটা উত্তর আসতে চার মিনিট লাগে।"}},
        {id: "layers", s: 100, t: {en: "Build layers: official free tiers and the student pack for everyday help, plus a small local model for anything sensitive.", bn: "কয়েকটা টুল মিলিয়ে সেটআপ করবে: রোজকার কাজে অফিশিয়াল ফ্রি টিয়ার আর স্টুডেন্ট প্যাক, আর সেনসিটিভ কিছুর জন্য একটা ছোট লোকাল মডেল।"},
         res: {en: "By lunch he has an editor assistant on a free plan, the student offer applied with his university email, and a 3B coding model running offline. Each one has a job.",
               bn: "দুপুরের মধ্যেই সব রেডি: ফ্রি প্ল্যানে এডিটরের AI অ্যাসিস্ট্যান্ট, ভার্সিটির ইমেইল দিয়ে নেওয়া স্টুডেন্ট অফার, আর অফলাইনে চলা একটা ৩B কোডিং মডেল। প্রত্যেকটার কাজ আলাদা।"}}
      ],
      after: {h: {en: "Sifat's plan", bn: "সিফাতের প্ল্যান"}, t: {en: "\"Cloud tools for public knowledge and everyday code. The local model when I'm not sure something should leave my laptop.\"", bn: "\"সবাই জানে এমন জিনিস আর রোজকার কোডের জন্য ক্লাউড টুল। কোনো কিছু ল্যাপটপের বাইরে যাওয়া ঠিক কি না, শিওর না হলে লোকাল মডেল।\""}},
      learnH: {en: "Free, honestly", bn: "ফ্রিতে, কিন্তু সৎ পথে"},
      learn: [
        {en: "Most big providers have an official free tier, and several offer free plans to verified students. They have limits, but they're legal, stable and yours.", bn: "বেশিরভাগ বড় প্রোভাইডারের অফিশিয়াল ফ্রি টিয়ার আছে, আর কয়েকটা স্টুডেন্ট ভেরিফাই করলে ফ্রি প্ল্যান দেয়। লিমিট আছে ঠিকই, কিন্তু এগুলো লিগ্যাল, হঠাৎ বন্ধ হয় না, আর অ্যাকাউন্টটা আপনার নিজের।"},
        {en: "A shared or cracked account isn't just against the rules. Whoever controls it can read what you send.", bn: "শেয়ার করা বা ক্র্যাক করা অ্যাকাউন্ট শুধু নিয়ম ভাঙা না। অ্যাকাউন্টটা যার হাতে, তিনি আপনার পাঠানো সবকিছু পড়তে পারেন।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Where does your code go?", bn: "আপনার কোড কোথায় যায়?"},
      p: {en: "When you ask an AI tool about code, the code has to reach the model. Turn on the two switches and watch the path change.", bn: "কোড নিয়ে AI টুলকে কিছু জিজ্ঞেস করলে কোডটাকে মডেল পর্যন্ত যেতে হয়। দুটো সুইচ অন করে দেখুন রাস্তাটা কীভাবে বদলায়।"},
      w: {
        toggles: [
          {id: "local", t: {en: "Use a local model on the laptop", bn: "ল্যাপটপে লোকাল মডেল ব্যবহার"}, on: false},
          {id: "terms", t: {en: "Read the free plan's data terms", bn: "ফ্রি প্ল্যানের ডেটা পলিসি পড়া"}, on: false}
        ],
        nodes: [
          {t: {en: "1. Sifat asks about a function", bn: "১. সিফাত একটা ফাংশন নিয়ে প্রশ্ন করে"}, d: {en: "The editor attaches the open file and nearby files as context.", bn: "এডিটর খোলা ফাইল আর পাশের ফাইলগুলো কনটেক্সট হিসেবে জুড়ে দেয়।"}},
          {t: {en: "2. It travels to the provider's servers", bn: "২. তা প্রোভাইডারের সার্ভারে যায়"}, d: {en: "Over the internet, to a data centre in another country.", bn: "ইন্টারনেট দিয়ে, অন্য দেশের কোনো ডেটা সেন্টারে।"}, k: "warn", unless: "local"},
          {t: {en: "3. Free plans may keep it", bn: "৩. ফ্রি প্ল্যান তা রেখে দিতে পারে"}, d: {en: "Some free tiers may store prompts or use them to improve models, unless you opt out.", bn: "কিছু ফ্রি টিয়ার আপনার প্রম্পট সেভ করে রাখতে পারে, বা মডেল ট্রেনিংয়ে ব্যবহার করতে পারে, যদি না আপনি সেটা অফ করেন।"}, k: "bad", unless: ["local", "terms"]},
          {t: {en: "3. You know the rules and set them", bn: "৩. আপনি নিয়ম জানেন আর সেট করেছেন"}, d: {en: "Training opt-out turned on where offered. Company code only in tools the team approved.", bn: "যেখানে অপশন আছে, ট্রেনিং অফ করা। কোম্পানির কোড যাবে শুধু টিমের অনুমোদন দেওয়া টুলে।"}, k: "good", need: "terms", unless: "local"},
          {t: {en: "2. It stays on the laptop", bn: "২. তা ল্যাপটপেই থাকে"}, d: {en: "Ollama runs the model in local memory. No internet needed.", bn: "Ollama মডেলটা লোকাল মেমরিতে চালায়। ইন্টারনেট লাগে না।"}, k: "good", need: "local"},
          {t: {en: "3. Smaller model, slower answer", bn: "৩. ছোট মডেল, ধীর উত্তর"}, d: {en: "On 8 GB, a 1.5B to 3B model is comfortable. It's weaker than cloud models, so use it for private snippets, not big designs.", bn: "৮ জিবিতে ১.৫B থেকে ৩B মডেল আরামে চলে। তবে এটা ক্লাউড মডেলের চেয়ে দুর্বল, তাই প্রাইভেট ছোট কোডের জন্য ব্যবহার করুন, বড় ডিজাইনের জন্য না।"}, k: "warn", need: "local"}
        ],
        base: {en: "Every cloud AI tool is someone else's computer. That's fine for most code, as long as you know which code.", bn: "যেকোনো ক্লাউড AI টুল মানে আসলে অন্য কারো কম্পিউটার। বেশিরভাগ কোডের জন্য এতে সমস্যা নেই, শুধু জানতে হবে কোন কোড পাঠাচ্ছেন।"},
        notes: [
          {id: "local", t: {en: "Local models trade quality for privacy. A good split: local for anything with real data, cloud for everything else.", bn: "লোকাল মডেলে কোয়ালিটি একটু কম, কিন্তু প্রাইভেসি বেশি। ভালো নিয়ম: আসল ডেটা আছে এমন কিছু লোকালে, বাকি সব ক্লাউডে।"}},
          {id: "terms", t: {en: "Look for two things in the terms: whether prompts are used for training, and whether humans may review them.", bn: "শর্তে দুটো জিনিস খুঁজুন: প্রম্পট ট্রেনিংয়ে ব্যবহার হয় কিনা, আর মানুষ সেগুলো রিভিউ করতে পারে কিনা।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Model size decides memory. Roughly, a 4-bit model needs a bit more than half a gigabyte per billion parameters, plus room for your editor and browser.", bn: "মডেল যত বড়, মেমরি তত বেশি লাগে। মোটামুটি হিসাব: ৪-বিট মডেলে প্রতি বিলিয়ন প্যারামিটারে আধা জিবির একটু বেশি, তার ওপর এডিটর আর ব্রাউজারের জন্য জায়গা রাখতে হয়।"},
        {en: "The question isn't \"cloud or local?\" It's \"which work goes where?\"", bn: "প্রশ্নটা \"ক্লাউড নাকি লোকাল?\" না। প্রশ্ন হলো \"কোন কাজ কোথায় যাবে?\""}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "protect",
      tag: {en: "Decision 2 of 3 · Protect", bn: "সিদ্ধান্ত ২/৩ · সুরক্ষা"},
      h: {en: "Read the small print", bn: "ছোট লেখাগুলো পড়ুন"},
      p: {en: "Before using a free AI plan on company code, Sifat reads its terms. These lines are typical of real free plans. Tap each line he should take to Tania apu before using the tool at work.",
          bn: "কোম্পানির কোডে ফ্রি AI প্ল্যান ব্যবহার করার আগে সিফাত টার্মসগুলো পড়ে। আসল ফ্রি প্ল্যানে ঠিক এমন লাইনই থাকে। অফিসের কাজে টুলটা ব্যবহারের আগে কোন লাইনগুলো তানিয়া আপুকে দেখানো উচিত, সেগুলোতে ট্যাপ করুন।"},
      on: {en: "Ask first", bn: "আগে জিজ্ঞেস"}, off: {en: "Fine", bn: "ঠিক আছে"}, onIcon: "⚑", offIcon: "✓",
      doneBtn: {en: "Done reading", bn: "পড়া শেষ"},
      resH: {en: "Your notes, compared with Tania apu's", bn: "আপনার নোট, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "\"We may use your prompts and code to improve our models.\"", bn: "\"আমাদের মডেল উন্নত করতে আমরা আপনার প্রম্পট আর কোড ব্যবহার করতে পারি।\""}, why: {en: "Company code could become training data. Check for an opt-out, and ask whether the team allows it.", bn: "কোম্পানির কোড ট্রেনিং ডেটা হয়ে যেতে পারে। অফ করার অপশন আছে কি না দেখুন, আর টিম এটা অ্যালাউ করে কি না জিজ্ঞেস করুন।"}},
        {k: "yes", t: {en: "\"Conversations may be reviewed by trained reviewers.\"", bn: "\"প্রশিক্ষিত রিভিউয়াররা কথোপকথন রিভিউ করতে পারেন।\""}, why: {en: "A human outside the company may read what you paste. Never paste customer data or keys.", bn: "কোম্পানির বাইরের কোনো মানুষ আপনার পেস্ট করা জিনিস পড়তে পারেন। কাস্টমারের ডেটা বা key কখনো পেস্ট করবেন না।"}},
        {k: "yes", t: {en: "\"This plan is for personal, non-commercial use.\"", bn: "\"এই প্ল্যান ব্যক্তিগত, নন-কমার্শিয়াল ব্যবহারের জন্য।\""}, why: {en: "Work for a company is commercial. Using it there may break the terms, even if nobody notices.", bn: "কোম্পানির কাজ মানেই কমার্শিয়াল কাজ। সেখানে এই প্ল্যান ব্যবহার করলে টার্মস ভাঙা হতে পারে, কেউ টের না পেলেও।"}},
        {k: "no", t: {en: "\"Usage limits reset every day.\"", bn: "\"ব্যবহারের সীমা প্রতিদিন নতুন করে শুরু হয়।\""}, why: {en: "Fine. Annoying, but it's a limit, not a risk.", bn: "ঠিক আছে। বিরক্তিকর, তবে এটা সীমা, ঝুঁকি না।"}},
        {k: "no", t: {en: "\"Responses may be inaccurate. Review before use.\"", bn: "\"উত্তর ভুল হতে পারে। ব্যবহারের আগে যাচাই করুন।\""}, why: {en: "Fine. True of every AI tool, free or paid. You'll review anyway.", bn: "ঠিক আছে। ফ্রি বা পেইড, সব AI টুলের ক্ষেত্রেই সত্য। আপনি তো যাচাই করবেনই।"}},
        {k: "no", t: {en: "\"Free plan includes a smaller, faster model.\"", bn: "\"ফ্রি প্ল্যানে একটা ছোট, দ্রুত মডেল আছে।\""}, why: {en: "Fine. Good to know for hard tasks, but not a reason to ask permission.", bn: "ঠিক আছে। কঠিন কাজে জানা দরকার, তবে পারমিশন চাওয়ার কারণ না।"}}
      ],
      good: {en: "You caught the three lines about data and use. Tania apu decides which tool the team allows, and writes it in the README.", bn: "ডেটা আর ব্যবহার নিয়ে তিনটা লাইনই ধরেছেন। টিম কোন টুল ব্যবহার করবে, সেটা তানিয়া আপু ঠিক করেন আর README-তে লিখে রাখেন।"},
      miss: {en: "A line about your data slipped past. That's exactly the line that matters when the code isn't yours.", bn: "আপনার ডেটা নিয়ে একটা লাইন চোখ এড়িয়ে গেছে। কোডটা যখন আপনার না, তখন ঠিক সেই লাইনটাই জরুরি।"},
      over: {en: "You flagged ordinary limits. Save the questions for lines about data and permission.", bn: "সাধারণ লিমিটের লাইনেও দাগ দিয়েছেন। প্রশ্নগুলো জমিয়ে রাখুন ডেটা আর পারমিশনের লাইনগুলোর জন্য।"},
      learnH: {en: "The three questions", bn: "তিনটা প্রশ্ন"},
      learn: [
        {en: "Before any AI tool touches work code, answer three things: is my input used for training, can a human read it, and am I allowed to use this plan for work?", bn: "অফিসের কোডে কোনো AI টুল ব্যবহারের আগে তিনটা প্রশ্নের উত্তর জেনে নিন: আমার ইনপুট কি ট্রেনিংয়ে যায়? কোনো মানুষ কি এটা পড়তে পারে? এই প্ল্যান কি অফিসের কাজে ব্যবহার করা যায়?"},
        {en: "The answers differ by provider and change over time. Read the current page, not last year's blog post.", bn: "প্রোভাইডারভেদে উত্তর আলাদা, আর সময়ের সাথে বদলায়। গত বছরের ব্লগ পোস্ট না, এখনকার পেজটা পড়ুন।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "protect",
      tag: {en: "Decision 3 of 3 · Protect", bn: "সিদ্ধান্ত ৩/৩ · সুরক্ষা"},
      h: {en: "A bug in the delivery fee", bn: "ডেলিভারি চার্জে একটা বাগ"},
      p: {en: "Wednesday. The delivery fee is wrong for some orders. To see why, Sifat needs the function and a few real orders that failed. The orders include customers' names, phone numbers and addresses.",
          bn: "বুধবার। কিছু অর্ডারে ডেলিভারি চার্জ ভুল আসছে। কারণ খুঁজতে সিফাতের লাগবে ফাংশনটা আর যেসব আসল অর্ডারে চার্জ ভুল এসেছে, সেগুলো। ওই অর্ডারগুলোতে কাস্টমারের নাম, ফোন নম্বর আর ঠিকানা আছে।"},
      mock: {type: "code", file: {en: "orders-sample.csv (first rows)", bn: "orders-sample.csv (প্রথম রোগুলো)"}, start: 1, lines: [
        "orderId,name,phone,address,distanceKm,totalPoisha,feePoisha",
        "A1042,Rahima Begum,01711xxxxxx,House 12 Road 4 Mirpur 10,0.9,98000,3000",
        "A1043,Kamal Uddin,01819xxxxxx,Flat 3B Shewrapara,1.0,120000,0",
        {t: "A1044,Nasrin Akter,01912xxxxxx,Kazipara,1.0,100000,3000", hl: true, note: {en: "should be free", bn: "ফ্রি হওয়ার কথা"}}
      ]},
      q: {en: "What does Sifat send to the AI?", bn: "সিফাত AI-কে কী পাঠাবে?"},
      opts: [
        {id: "all", s: 0, t: {en: "The function and the whole CSV, to the free cloud chat. Faster to debug with real data.", bn: "ফাংশন আর পুরো CSV, ফ্রি ক্লাউড চ্যাটে। আসল ডেটা দিয়ে ডিবাগ দ্রুত হয়।"},
         res: {en: "Forty customers' names, phones and home addresses are now on a free plan whose terms allow human review. That breaks the team's one rule.",
               bn: "চল্লিশজন কাস্টমারের নাম, ফোন নম্বর আর বাসার ঠিকানা এখন এমন এক ফ্রি প্ল্যানে চলে গেছে, যেখানে মানুষ চ্যাট রিভিউ করতে পারে। টিমের একমাত্র নিয়মটাই ভাঙা হয়ে গেল।"}},
        {id: "blur", s: 50, t: {en: "Paste the CSV but replace names with \"X\".", bn: "CSV পেস্ট করবে, তবে নামের জায়গায় \"X\" বসিয়ে।"},
         res: {en: "Better, but the phone numbers and addresses still identify people. Hiding one column isn't the same as removing personal data.",
               bn: "আগের চেয়ে ভালো, কিন্তু ফোন নম্বর আর ঠিকানা দেখেই মানুষ চেনা যায়। একটা কলাম লুকানো আর পার্সোনাল ডেটা সরানো এক জিনিস না।"}},
        {id: "min", s: 100, t: {en: "Send only the function and three made-up rows with the same distances and totals.", bn: "শুধু ফাংশনটা আর তিনটা ডামি রো পাঠাবে, যেখানে দূরত্ব আর মোট টাকা আসলগুলোর মতোই।"},
         res: {en: "The bug needs only distance and total. With fake rows the AI spots it at once: the code checks total > 100000 when the rule says \"৳1,000 or more\".",
               bn: "বাগটা ধরতে শুধু দূরত্ব আর মোট টাকাই লাগে। ডামি রো দিয়েই AI সাথে সাথে ধরে ফেলে: কোড চেক করছে total > 100000, অথচ নিয়ম হলো \"৳১,০০০ বা তার বেশি\"।"}},
        {id: "none", s: 30, t: {en: "Don't use AI at all for anything near customer data.", bn: "কাস্টমারের ডেটার কাছাকাছি কোনো কাজে AI-ই ব্যবহার করবে না।"},
         res: {en: "Safe, but he spends the afternoon on a one-character bug. The data never needed to leave; the code could have.",
               bn: "সেফ ঠিকই, কিন্তু এক ক্যারেক্টারের একটা বাগের পেছনে পুরো বিকেল চলে গেল। ডেটা বাইরে পাঠানোর দরকার ছিল না, কিন্তু কোডটা পাঠানোই যেত।"}}
      ],
      after: {h: {en: "The fix", bn: "ফিক্স"}, t: {en: "total > 100000 becomes total >= 100000. One character, found with zero real customers in the prompt.", bn: "total > 100000 হয়ে যায় total >= 100000। এক অক্ষর, আর প্রম্পটে একজন আসল কাস্টমারও ছিল না।"}},
      learnH: {en: "Send the shape, not the people", bn: "মানুষের ডেটা না, স্ট্রাকচার পাঠান"},
      learn: [
        {en: "Most bugs depend on the shape of the data, not on who it belongs to. Made-up rows with the same numbers usually reproduce the bug.", bn: "বেশিরভাগ বাগ ডেটার স্ট্রাকচারের ওপর নির্ভর করে, ডেটাটা কার সেটার ওপর না। একই সংখ্যা দিয়ে ডামি রো দিলেই সাধারণত বাগটা রিপ্রোডিউস করা যায়।"},
        {en: "If the real data truly matters, use the local model, or ask your lead first.", bn: "আসল ডেটা সত্যিই দরকার হলে লোকাল মডেল ব্যবহার করুন, বা আগে টিম লিডকে জিজ্ঞেস করুন।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "A local coding model in ten minutes", bn: "দশ মিনিটে একটা লোকাল কোডিং মডেল"},
      p: {en: "This lab runs on an 8 GB laptop on Windows, macOS or Linux. Install Ollama from its official site first. The model download is about 1 GB.",
          bn: "এই ল্যাব ৮ জিবি র‍্যামের ল্যাপটপে উইন্ডোজ, ম্যাকওএস বা লিনাক্সে চলে। আগে অফিশিয়াল সাইট থেকে Ollama ইনস্টল করুন। মডেল নামাতে প্রায় ১ জিবি লাগে।"},
      mock: {type: "term", title: {en: "terminal", bn: "terminal"}, lines: [
        {t: {en: "# 1. Download and chat with a small coding model", bn: "# 1. Download and chat with a small coding model"}, k: "dim"},
        {t: "ollama run qwen2.5-coder:1.5b", k: "cmd"},
        {t: ">>> Write a JS function: free delivery when total is 1000 taka or more", k: "dim"},
        {t: {en: "# 2. See how much memory it uses", bn: "# 2. See how much memory it uses"}, k: "dim"},
        {t: "ollama ps", k: "cmd"},
        {t: "NAME                 SIZE     PROCESSOR", k: "dim"},
        {t: "qwen2.5-coder:1.5b   1.6 GB   100% CPU", k: "ok"},
        {t: {en: "# 3. Unplug the internet and ask again. It still answers.", bn: "# 3. Unplug the internet and ask again. It still answers."}, k: "dim"}
      ]},
      p2: {en: "Then try the 3B version and compare speed and quality on the same question. Finally, connect it to a free, open-source coding tool such as OpenCode, and apply for your student offers with your university email.",
           bn: "তারপর একই প্রশ্নে ৩B ভার্সন চালিয়ে গতি আর কোয়ালিটি তুলনা করুন। শেষে OpenCode-এর মতো একটা ফ্রি, ওপেন সোর্স কোডিং টুলের সাথে যুক্ত করুন, আর বিশ্ববিদ্যালয়ের ইমেইল দিয়ে স্টুডেন্ট অফারগুলোর জন্য আবেদন করুন।"},
      note: {en: "Write down in a note what each tool is for. That note becomes part of your team's README in chapter 3.4.", bn: "কোন টুল কিসের জন্য, একটা নোটে লিখে রাখুন। অধ্যায় ৩.৪-এ সেই নোট আপনার টিমের README-র অংশ হবে।"}
    },
    {
      type: "outcome",
      h: {en: "End of week one", bn: "প্রথম সপ্তাহের শেষে"},
      p: {en: "Tania apu asks each new intern to show their setup on Thursday afternoon.", bn: "বৃহস্পতিবার বিকেলে তানিয়া আপু প্রত্যেক নতুন ইন্টার্নকে নিজের সেটআপ দেখাতে বলেন।"},
      events: [
        {when: {en: "Monday to Thursday", bn: "সোমবার থেকে বৃহস্পতিবার"}, choice: "d1", good: ["layers"], texts: {
          shared: {en: "The shared account was banned on day nine. Sifat has to explain why company code was in a stranger's chat history.", bn: "নবম দিনে শেয়ার করা অ্যাকাউন্টটা ব্যান হয়ে গেল। কোম্পানির কোড কেন এক অচেনা লোকের চ্যাট হিস্ট্রিতে, সেটা এখন সিফাতকে বুঝিয়ে বলতে হবে।"},
          chat: {en: "He got answers, but spent hours copying files. He nearly pasted the .env file twice.", bn: "উত্তর পেয়েছে, কিন্তু ফাইল কপি করতে ঘণ্টার পর ঘণ্টা গেছে। দুবার প্রায় .env ফাইল পেস্ট করে ফেলেছিল।"},
          big: {en: "The giant model made the laptop unusable. He deleted it on Tuesday and lost a day.", bn: "বিশাল মডেলটা ল্যাপটপকে একদম অচল করে দিল। মঙ্গলবার ডিলিট করল, মাঝখানে একটা দিন নষ্ট।"},
          layers: {en: "Three tools, each with a clear job. Tania apu asks him to show the others how he set up the local model.", bn: "তিনটা টুল, প্রত্যেকটার কাজ পরিষ্কার। লোকাল মডেল কীভাবে সেটআপ করেছে, সেটা বাকিদের দেখাতে তানিয়া আপু তাকেই বলেন।"}
        }},
        {when: {en: "Tuesday", bn: "মঙ্গলবার"}, pick: "p1",
         good: {en: "The team agrees on one approved assistant, with training turned off, written in the README.", bn: "টিম একটা AI অ্যাসিস্ট্যান্টে একমত হয়, ট্রেনিং অফ রেখে, আর সেটা README-তে লিখে রাখা হয়।"},
         bad: {en: "A month later the team learns their free plan allowed human review of prompts. Nobody can say what was pasted.", bn: "এক মাস পর টিম জানতে পারে, তাদের ফ্রি প্ল্যানে প্রম্পট মানুষও রিভিউ করতে পারে। এতদিন কী কী পেস্ট হয়েছে, কেউ বলতে পারে না।"}},
        {when: {en: "Wednesday", bn: "বুধবার"}, choice: "d2", good: ["min"], texts: {
          all: {en: "Tania apu finds the CSV in his chat history. He writes an apology to the team, and the rule goes on the wall.", bn: "তানিয়া আপু সিফাতের চ্যাট হিস্ট্রিতে CSV-টা খুঁজে পান। সিফাত টিমের কাছে সরি বলে লেখে, আর নিয়মটা দেয়ালে টাঙিয়ে দেওয়া হয়।"},
          blur: {en: "Tania apu points out the phone numbers. No harm done, but she checks his prompts for a week.", bn: "তানিয়া আপু ফোন নম্বরগুলো ধরিয়ে দেন। বড় ক্ষতি হয়নি, তবে পরের এক সপ্তাহ তিনি সিফাতের প্রম্পট চেক করেন।"},
          min: {en: "The fee bug is fixed with fake rows and a new test. No customer left the building.", bn: "ডামি রো আর একটা নতুন টেস্ট দিয়ে চার্জের বাগ ঠিক হলো। কোনো কাস্টমারের তথ্য অফিসের বাইরে যায়নি।"},
          none: {en: "The bug is fixed on Thursday. Safe, but slow, and the AI could have helped without seeing anyone.", bn: "বাগটা ঠিক হলো বৃহস্পতিবার। সেফ, কিন্তু ধীর। কারো ডেটা না দেখেই AI সাহায্য করতে পারত।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in Sifat", bn: "সিফাতের ওপর তানিয়া আপুর ভরসা"}, l: [
        {en: "Low. She checks what he sends to any AI tool.", bn: "কম। সিফাত কোন AI টুলে কী পাঠায়, তিনি নিজে দেখেন।"},
        {en: "Growing. Good setup, a few careless moments.", bn: "বাড়ছে। সেটআপ ভালো, তবে কয়েকবার অসাবধান হয়েছে।"},
        {en: "High. She asks him to write the team's tool guide.", bn: "বেশি। টিমের টুল গাইড লেখার দায়িত্ব তিনি সিফাতকেই দেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Use official free tiers and student offers. Never shared or cracked accounts.", bn: "অফিশিয়াল ফ্রি টিয়ার আর স্টুডেন্ট অফার ব্যবহার করুন। শেয়ার করা বা ক্র্যাক করা অ্যাকাউন্ট কখনো না।"},
    {en: "Before using a tool at work, check training, human review and commercial use in its terms.", bn: "অফিসের কাজে কোনো টুল ধরার আগে টার্মসে তিনটা জিনিস দেখুন: ট্রেনিং, মানুষের রিভিউ, আর কমার্শিয়াল ব্যবহার।"},
    {en: "Send the shape of the data, not the people in it. Made-up rows find most bugs.", bn: "আসল মানুষের ডেটা না, শুধু স্ট্রাকচারটা পাঠান। ডামি রো দিয়েই বেশিরভাগ বাগ ধরা পড়ে।"},
    {en: "Keep a small local model for anything you're not sure should leave your laptop.", bn: "যেটা ল্যাপটপের বাইরে যাওয়া ঠিক কি না শিওর না, তার জন্য একটা ছোট লোকাল মডেল রেখে দিন।"}
  ],
  tryIt: {en: "Install Ollama, run a 1.5B coding model, and ask it to explain one function from your own project. Then write one line for each AI tool you use: what it's for and what must never go into it.",
          bn: "Ollama ইনস্টল করুন, ১.৫B কোডিং মডেলটা রান করুন, আর নিজের প্রজেক্টের একটা ফাংশন বুঝিয়ে বলতে বলুন। তারপর যে AI টুলগুলো ব্যবহার করেন, প্রত্যেকটার জন্য এক লাইন লিখুন: এটা কিসের জন্য, আর কী কখনোই এতে যাবে না।"},
  discuss: [
    {en: "Is it ever fine to use a personal free plan for company work? Who should decide?", bn: "কোম্পানির কাজে ব্যক্তিগত ফ্রি প্ল্যান ব্যবহার করা কি কখনো ঠিক? কে ঠিক করবে?"},
    {en: "What kinds of data in your projects should never reach a cloud AI tool?", bn: "আপনার প্রজেক্টের কোন ধরনের ডেটা কখনো ক্লাউড AI টুলে যাওয়া উচিত না?"},
    {en: "A friend offers you a shared premium login. How do you explain the risk in one sentence?", bn: "এক বন্ধু আপনাকে শেয়ার করা প্রিমিয়াম লগইন দিতে চাইছে। এক লাইনে ঝুঁকিটা কীভাবে বোঝাবেন?"}
  ],
  links: [
    {n: {en: "GitHub Student Developer Pack", bn: "GitHub Student Developer Pack"}, u: "https://education.github.com/pack", d: {en: "Free tools for verified students, including coding AI offers.", bn: "ভেরিফাই করা স্টুডেন্টদের জন্য ফ্রি টুল, কোডিং AI অফারসহ।"}},
    {n: {en: "GitHub Copilot plans", bn: "GitHub Copilot প্ল্যান"}, u: "https://github.com/features/copilot/plans", d: {en: "The current free plan and its limits.", bn: "এখনকার ফ্রি প্ল্যান আর তার সীমা।"}},
    {n: {en: "Google Antigravity", bn: "Google Antigravity"}, u: "https://antigravity.google/", d: {en: "Google's agent-first coding tool, listed at no charge for developers. Check the current limits.", bn: "গুগলের এজেন্টভিত্তিক কোডিং টুল, ডেভেলপারদের জন্য ফ্রিতে দেওয়া। বর্তমান সীমা দেখে নিন।"}},
    {n: {en: "Ollama", bn: "Ollama"}, u: "https://ollama.com", d: {en: "Run open models on your own computer.", bn: "নিজের কম্পিউটারে ওপেন মডেল চালান।"}},
    {n: {en: "OpenCode", bn: "OpenCode"}, u: "https://opencode.ai/docs/providers/", d: {en: "Free, open-source coding tool that can use local Ollama models or cloud models.", bn: "ফ্রি, ওপেন সোর্স কোডিং টুল, যা লোকাল Ollama মডেল বা ক্লাউড মডেল ব্যবহার করতে পারে।"}}
  ]
};
