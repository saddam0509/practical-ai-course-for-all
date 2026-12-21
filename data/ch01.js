/* Chapter 1: The 40-email thread. Edit the words freely; keep the structure. */
TBYT.chapters[1] = {
 "n": 1,
 "title": {
  "en": "The 40-email thread",
  "bn": "৪০টা ইমেইলের থ্রেড"
 },
 "mins": 15,
 "screens": [
  {
   "type": "scene",
   "tag": {
    "en": "Tuesday, 11:40 am",
    "bn": "মঙ্গলবার, সকাল ১১:৪০"
   },
   "h": {
    "en": "Two hours, forty emails",
    "bn": "দুই ঘণ্টা, চল্লিশটা ইমেইল"
   },
   "p": {
    "en": "Nadia joined Meghna Knit Exports in Dhaka two months ago. She is a junior merchandiser. Today her phone buzzes.",
    "bn": "নাদিয়া দুই মাস আগে ঢাকার মেঘনা নিট এক্সপোর্টসে জয়েন করেছেন। তিনি জুনিয়র মার্চেন্ডাইজার। আজ হঠাৎ তার ফোন বেজে উঠল।"
   },
   "side": {
    "type": "phone",
    "app": "wa",
    "name": {
     "en": "Rafiq Bhai (Manager)",
     "bn": "রফিক ভাই (ম্যানেজার)"
    },
    "msgs": [
     {
      "t": {
       "en": "Nadia, Nordvik is angry about PO 4471.",
       "bn": "নাদিয়া, PO 4471 নিয়ে নর্ডভিক খুব রেগে আছে।"
      },
      "time": "11:36"
     },
     {
      "t": {
       "en": "I'm on a call with them at 3 pm. I've forwarded you the whole email thread.",
       "bn": "বিকেল ৩টায় ওদের সাথে আমার কল। পুরো ইমেইল থ্রেড তোমাকে ফরোয়ার্ড করেছি।"
      },
      "time": "11:37"
     },
     {
      "t": {
       "en": "Send me a 5-line summary and a draft reply by 1:30. Thanks!",
       "bn": "১:৩০-এর মধ্যে ৫ লাইনের একটা সামারি আর উত্তরের একটা ড্রাফট পাঠাও। থ্যাংকস!"
      },
      "time": "11:38"
     }
    ]
   },
   "p2": {
    "en": "Nadia opens the thread. It has 40 emails, going back three weeks, between the Swedish buyer, her company and the factory.",
    "bn": "নাদিয়া থ্রেডটা খুললেন। ৪০টা ইমেইল, তিন সপ্তাহ আগে থেকে শুরু, সুইডেনের বায়ার, তাদের অফিস আর ফ্যাক্টরির মধ্যে চালাচালি।"
   },
   "mock": {
    "type": "mail",
    "hot": {
     "t": {
      "en": "RE: RE: RE: PO 4471 shipment delay",
      "bn": "RE: RE: RE: PO 4471 শিপমেন্টে দেরি"
     },
     "c": {
      "en": "40 messages",
      "bn": "৪০টা মেসেজ"
     }
    },
    "rows": [
     [
      "Anna Berg",
      "PO 4471: we cannot accept...",
      "15 Mar"
     ],
     [
      "Factory Ops",
      "Dyeing problem, need 10 more days",
      "14 Mar"
     ],
     [
      "Rafiq Ahmed",
      "FW: Nordvik escalation",
      "11:35"
     ]
    ]
   },
   "p3": {
    "en": "She has under two hours. She decides to use an AI chat tool. Good idea. But how she uses it will decide how this day ends.",
    "bn": "হাতে দুই ঘণ্টাও নেই। তিনি একটা AI চ্যাট টুল ব্যবহার করবেন ঠিক করলেন। সিদ্ধান্তটা ভালো। কিন্তু কীভাবে ব্যবহার করবেন, তার ওপরই নির্ভর করছে দিনটা কেমন যাবে।"
   },
   "note": {
    "en": "You will make 4 decisions. Each one builds one skill.",
    "bn": "আপনি ৪টা সিদ্ধান্ত নেবেন। প্রতিটা থেকে একটা করে স্কিল তৈরি হবে।"
   }
  },
  {
   "type": "pick",
   "id": "p1",
   "skill": "protect",
   "tag": {
    "en": "Decision 1 of 4 · Protecting",
    "bn": "সিদ্ধান্ত ১/৪ · তথ্য সুরক্ষা"
   },
   "h": {
    "en": "What goes into the AI?",
    "bn": "AI-তে কী কী দেবেন?"
   },
   "p": {
    "en": "Nadia is about to copy the whole thread into a free AI chat on her personal account. These are the kinds of things inside it. Tap each one you would remove or hide before pasting.",
    "bn": "নাদিয়া পুরো থ্রেডটা তার পার্সোনাল অ্যাকাউন্টের একটা ফ্রি AI চ্যাটে কপি করতে যাচ্ছেন। থ্রেডে এই জিনিসগুলো আছে। পেস্ট করার আগে কোনগুলো সরাবেন বা ঢেকে দেবেন, সেগুলোতে ট্যাপ করুন।"
   },
   "doneBtn": {
    "en": "Done, paste the rest",
    "bn": "হয়ে গেছে, বাকিটা পেস্ট করুন"
   },
   "resH": {
    "en": "What happened to what you pasted",
    "bn": "আপনার পেস্ট করা তথ্যের কী হলো"
   },
   "items": [
    {
     "k": "no",
     "t": {
      "en": "PO 4471: 18,000 knit polo shirts, ship date 2 March",
      "bn": "PO 4471: ১৮,০০০ নিট পোলো শার্ট, শিপমেন্টের তারিখ ২ মার্চ"
     },
     "why": {
      "en": "The AI needs this. It can't summarise facts it never sees.",
      "bn": "এটা AI-এর লাগবে। যে তথ্য সে দেখেনি, তার সামারি করতে পারবে না।"
     }
    },
    {
     "k": "yes",
     "t": {
      "en": "Our price to Nordvik (US$4.80 a piece) and the attached cost sheet",
      "bn": "নর্ডভিককে দেওয়া আমাদের দাম (প্রতি পিস ৪.৮০ ডলার) আর সাথে খরচের শিট"
     },
     "why": {
      "en": "Prices and costs are company secrets. A summary doesn't need them.",
      "bn": "দাম আর খরচ অফিসের গোপন তথ্য। সামারিতে এগুলো লাগে না।"
     }
    },
    {
     "k": "yes",
     "t": {
      "en": "Rafiq's internal note: \"We can go down 8% if they push.\"",
      "bn": "রফিকের ইন্টারনাল নোট: \"চাপ দিলে ৮% পর্যন্ত কমাতে পারি।\""
     },
     "why": {
      "en": "This is your negotiation limit. It's the most dangerous line in the thread.",
      "bn": "এটা আপনাদের দরদামের শেষ সীমা। পুরো থ্রেডে সবচেয়ে বিপজ্জনক লাইন এটাই।"
     }
    },
    {
     "k": "yes",
     "t": {
      "en": "Anna Berg's (buyer) personal mobile number",
      "bn": "আনা বার্গের (বায়ার) পার্সোনাল মোবাইল নম্বর"
     },
     "why": {
      "en": "Other people's personal data isn't yours to share.",
      "bn": "অন্যের ব্যক্তিগত তথ্য শেয়ার করার অধিকার আপনার নেই।"
     }
    },
    {
     "k": "no",
     "t": {
      "en": "14 Mar, factory: \"We need 10 more days. There is a dyeing problem.\"",
      "bn": "১৪ মার্চ, ফ্যাক্টরি: \"আমাদের আরও ১০ দিন লাগবে। ডাইংয়ে সমস্যা হয়েছে।\""
     },
     "why": {
      "en": "A key fact. The summary must include it.",
      "bn": "জরুরি তথ্য। সামারিতে এটা থাকতেই হবে।"
     }
    },
    {
     "k": "no",
     "t": {
      "en": "15 Mar, buyer: \"We cannot accept 10 more days. Ship 30% by air at your cost.\"",
      "bn": "১৫ মার্চ, বায়ার: \"আরও ১০ দিন মানতে পারব না। ৩০% মাল আপনাদের খরচে এয়ারে পাঠান।\""
     },
     "why": {
      "en": "The most important reply in the thread.",
      "bn": "থ্রেডের সবচেয়ে জরুরি উত্তর।"
     }
    },
    {
     "k": "any",
     "t": {
      "en": "40 email signatures and legal footers",
      "bn": "৪০টা ইমেইলের সিগনেচার আর লিগ্যাল ফুটার"
     },
     "why": {
      "en": "Harmless, but removing them makes the text shorter and the AI's job easier.",
      "bn": "ক্ষতি নেই, তবে সরালে লেখা ছোট হয় আর AI-এর কাজ সহজ হয়।"
     }
    }
   ],
   "good": {
    "en": "You kept what the AI needs and removed what it doesn't. That's the habit.",
    "bn": "AI-এর যা লাগে তা রেখেছেন, যা লাগে না তা সরিয়েছেন। এটাই ঠিক অভ্যাস।"
   },
   "miss": {
    "en": "Some company secrets went into a personal AI account. Nothing bad happens today. But that text now sits on another company's servers, outside your company's control.",
    "bn": "অফিসের কিছু গোপন তথ্য একটা পার্সোনাল AI অ্যাকাউন্টে চলে গেছে। আজ হয়তো খারাপ কিছু হবে না। কিন্তু সেই লেখা এখন অন্য একটা কোম্পানির সার্ভারে, আপনার অফিসের হাতের বাইরে।"
   },
   "over": {
    "en": "You also removed facts the AI needs. Its summary will have gaps, and it may fill them by guessing.",
    "bn": "আপনি এমন তথ্যও সরিয়ে ফেলেছেন যা AI-এর দরকার। সামারিতে ফাঁক থাকবে, আর AI হয়তো আন্দাজে সেই ফাঁক ভরিয়ে দেবে।"
   },
   "learnH": {
    "en": "How it works",
    "bn": "কীভাবে কাজ করে"
   },
   "learn": [
    {
     "en": "What you paste is sent to the AI company's computers. Depending on the service and your settings, it may be stored, and on some free plans it may be used to train future models.",
     "bn": "আপনি যা পেস্ট করেন, তা AI কোম্পানির কম্পিউটারে যায়। কোন সার্ভিস আর কী সেটিংস, তার ওপর নির্ভর করে সেটা জমা থাকতে পারে, আর কিছু ফ্রি প্ল্যানে ভবিষ্যতের মডেল ট্রেনিংয়েও ব্যবহার হতে পারে।"
    },
    {
     "en": "Many companies have rules about which AI tools staff may use for work data. Ask before you paste. A company-approved tool is the safer choice.",
     "bn": "অনেক অফিসে নিয়ম আছে, অফিসের তথ্য নিয়ে কোন AI টুল ব্যবহার করা যাবে। পেস্ট করার আগে জিজ্ঞেস করে নিন। অফিসের অনুমতি পাওয়া টুল বেশি নিরাপদ।"
    },
    {
     "en": "Quick rule: if you wouldn't email it to a stranger, don't paste it into a personal AI account.",
     "bn": "সোজা নিয়ম: যা অচেনা কাউকে ইমেইল করতেন না, তা পার্সোনাল AI অ্যাকাউন্টে পেস্ট করবেন না।"
    }
   ],
   "real": {
    "t": {
     "en": "This really happened. In 2023, Samsung engineers pasted internal source code into ChatGPT. In May 2023, Samsung restricted staff use of AI chat tools on company devices.",
     "bn": "এটা সত্যিই হয়েছিল। ২০২৩ সালে স্যামসাংয়ের ইঞ্জিনিয়াররা অফিসের গোপন সোর্স কোড ChatGPT-তে পেস্ট করেন। এরপর মে ২০২৩-এ স্যামসাং অফিসের ডিভাইসে কর্মীদের AI চ্যাট টুল ব্যবহার নিষেধ করে দেয়।"
    },
    "src": "Bloomberg, 2 May 2023"
   }
  },
  {
   "type": "write",
   "id": "w1",
   "skill": "ask",
   "tag": {
    "en": "Decision 2 of 4 · Asking",
    "bn": "সিদ্ধান্ত ২/৪ · প্রম্পট লেখা"
   },
   "h": {
    "en": "Write the instruction",
    "bn": "প্রম্পট লিখুন"
   },
   "p": {
    "en": "The thread is pasted. Now write what you would type to the AI. Write it in English or Bangla, the way you really would.",
    "bn": "থ্রেড পেস্ট করা হয়ে গেছে। এখন AI-কে আপনি যা লিখতেন, সেটা লিখুন। ইংরেজি বা বাংলায়, ঠিক যেভাবে আপনি আসলেই লিখতেন।"
   },
   "weak": {
    "en": "Most people type: \"Summarise this.\"",
    "bn": "বেশিরভাগ মানুষ লেখেন: \"এটার সামারি দাও।\""
   },
   "ph": {
    "en": "Type your instruction here...",
    "bn": "এখানে আপনার প্রম্পট লিখুন..."
   },
   "checkBtn": {
    "en": "Check my instruction",
    "bn": "আমার প্রম্পট চেক করুন"
   },
   "resH": {
    "en": "Your instruction, checked",
    "bn": "আপনার প্রম্পট, চেক করা হলো"
   },
   "parts": [
    {
     "id": "goal",
     "n": {
      "en": "Goal",
      "bn": "লক্ষ্য"
     },
     "d": {
      "en": "Say what you need: a summary, what was agreed, what is still open.",
      "bn": "কী লাগবে বলুন: সামারি, কী ঠিক হয়েছে, কী বাকি।"
     },
     "re": "(summar|key point|agree|decid|open issue|what happen|সারাংশ|সারসংক্ষেপ|সিদ্ধান্ত|রাজি|ঠিক হয়েছে|মূল বিষয়|বাকি)"
    },
    {
     "id": "context",
     "n": {
      "en": "Context",
      "bn": "প্রেক্ষাপট"
     },
     "d": {
      "en": "Say who is who: the buyer, your company, the factory.",
      "bn": "কে কে জড়িত বলুন: বায়ার, আপনার অফিস, ফ্যাক্টরি।"
     },
     "re": "(buyer|nordvik|anna|factory|supplier|shipment|delay|order|po\\b|ক্রেতা|বায়ার|নর্ডভিক|কারখানা|ফ্যাক্টরি|শিপমেন্ট|দেরি|অর্ডার)"
    },
    {
     "id": "aud",
     "n": {
      "en": "Reader",
      "bn": "পাঠক"
     },
     "d": {
      "en": "Say who will read it, so the AI picks what matters to them.",
      "bn": "কে পড়বে বলুন, যাতে AI তার কাছে জরুরি বিষয়গুলো বাছাই করে।"
     },
     "re": "(manager|boss|rafiq|for my|for a call|call at|ম্যানেজার|বস|রফিক|কলের জন্য|কলের আগে)"
    },
    {
     "id": "format",
     "n": {
      "en": "Format",
      "bn": "ধরন"
     },
     "d": {
      "en": "Say the shape: 5 bullet points, a table, under 100 words.",
      "bn": "সাইজ বলুন: ৫টা পয়েন্ট, টেবিল, ১০০ শব্দের মধ্যে।"
     },
     "re": "(\\d+\\s*(line|bullet|point|sentence|word)|bullet|list|table|short|brief|লাইন|পয়েন্ট|পয়েন্ট|বুলেট|তালিকা|টেবিল|শব্দের মধ্যে|[০-৯]+\\s*টি)"
    },
    {
     "id": "limits",
     "n": {
      "en": "Limits",
      "bn": "সীমা"
     },
     "d": {
      "en": "Say: use only the emails, don't guess, and show which email each point comes from.",
      "bn": "বলুন: শুধু ইমেইল থেকে নাও, আন্দাজ কোরো না, আর প্রতিটা পয়েন্ট কোন ইমেইল থেকে সেটা দেখাও।"
     },
     "re": "(only|don'?t (guess|add|invent|make)|do not (guess|add|invent|make)|not sure|unclear|quote|source|which email|cite|date of|শুধু|কেবল|আন্দাজ|অনুমান|বানিয়ো না|নিশ্চিত না|উদ্ধৃ|কোন ইমেইল|সূত্র|তারিখসহ)"
    }
   ],
   "strong": {
    "en": "Below is an email thread between our company (Meghna Knit), our buyer Nordvik (Anna Berg) and our factory, about the late order PO 4471. My manager has a call with the buyer at 3 pm. Write 5 bullet points for him: what the buyer is upset about, what each side asked for, what was agreed, and what is still open. Use only what is in the emails. After each point, write the date of the email it comes from. If something is unclear, say \"unclear\" instead of guessing.",
    "bn": "নিচে আমাদের অফিস (মেঘনা নিট), বায়ার নর্ডভিক (আনা বার্গ) আর আমাদের ফ্যাক্টরির মধ্যে দেরি হওয়া অর্ডার PO 4471 নিয়ে একটা ইমেইল থ্রেড আছে। বিকেল ৩টায় বায়ারের সাথে আমার ম্যানেজারের কল। তার জন্য ৫টা পয়েন্ট লেখো: বায়ার কী নিয়ে অখুশি, কে কী চেয়েছে, কী ঠিক হয়েছে, আর কী এখনো বাকি। শুধু ইমেইলে যা আছে তা থেকে নাও। প্রতিটা পয়েন্টের পরে কোন তারিখের ইমেইল থেকে নিয়েছ তা লেখো। কিছু পরিষ্কার না হলে আন্দাজ না করে \"পরিষ্কার না\" লেখো।"
   },
   "learnH": {
    "en": "Why this works",
    "bn": "কেন এটা কাজ করে"
   },
   "learn": [
    {
     "en": "AI doesn't know your situation. It only knows what you type. With \"Summarise this\", it has to guess what matters, and it guesses for an average reader, not for your manager.",
     "bn": "AI আপনার অবস্থা জানে না। আপনি যা লেখেন, শুধু সেটুকুই জানে। \"সামারি দাও\" লিখলে কোনটা জরুরি তা তাকে আন্দাজ করতে হয়, আর সে আন্দাজ করে একজন সাধারণ পাঠকের জন্য, আপনার ম্যানেজারের জন্য না।"
    },
    {
     "en": "Asking for the source of each point is the most useful line. It makes the AI's mistakes much easier to find in the next step.",
     "bn": "প্রতিটা পয়েন্টের সোর্স চাওয়াই সবচেয়ে কাজের লাইন। এতে পরের ধাপে AI-এর ভুল ধরা অনেক সহজ হয়।"
    }
   ]
  },
  {
   "type": "hood",
   "anim": "tokens",
   "tag": {
    "en": "Under the hood · 1 of 2",
    "bn": "ভেতরের কথা · ১/২"
   },
   "h": {
    "en": "AI doesn't read words. It reads tokens.",
    "bn": "AI শব্দ পড়ে না। পড়ে টোকেন।"
   },
   "p": {
    "en": "Before the AI reads Nadia's instruction, the text is cut into small pieces called tokens. Each coloured box below is one token. Try your own text.",
    "bn": "নাদিয়ার প্রম্পট পড়ার আগে লেখাটাকে ছোট ছোট টুকরায় কাটা হয়, এগুলোকে বলে টোকেন। নিচের প্রতিটা রঙিন বাক্স একটা টোকেন। নিজের লেখা দিয়ে চেষ্টা করে দেখুন।"
   },
   "w": {
    "samples": [
     {
      "label": {
       "en": "English example",
       "bn": "ইংরেজি উদাহরণ"
      },
      "text": "Can you summarise this email thread and tell me what the buyer agreed to?"
     },
     {
      "label": {
       "en": "Bangla example",
       "bn": "বাংলা উদাহরণ"
      },
      "text": "তুমি কি এই ইমেইলগুলোর সারাংশ করে বলতে পারবে, ক্রেতা কোন বিষয়ে রাজি হয়েছেন?"
     }
    ],
    "tokens": {
     "en": "tokens",
     "bn": "টোকেন"
    },
    "chars": {
     "en": "characters",
     "bn": "অক্ষর"
    },
    "loading": {
     "en": "Loading a real tokenizer...",
     "bn": "একটা আসল টোকেনাইজার লোড হচ্ছে..."
    },
    "failed": {
     "en": "The live tool couldn't load. Here are results we measured with the same tokenizer: the English question is 16 tokens, the same question in Bangla is 48.",
     "bn": "লাইভ টুলটা লোড হয়নি। একই টোকেনাইজারে আমাদের মাপা রেজাল্ট: ইংরেজি প্রশ্নটা ১৬ টোকেন, একই প্রশ্ন বাংলায় ৪৮ টোকেন।"
    },
    "which": {
     "en": "This uses the real tokenizer of OpenAI's GPT-4o. Other AIs cut text a little differently, but the idea is the same.",
     "bn": "এখানে OpenAI-এর GPT-4o-এর আসল টোকেনাইজার ব্যবহার করা হয়েছে। অন্য AI লেখা একটু অন্যভাবে কাটে, তবে মূল আইডিয়া একই।"
    }
   },
   "learnH": {
    "en": "Why it matters",
    "bn": "কেন এটা জরুরি"
   },
   "learn": [
    {
     "en": "The same question in Bangla takes about 3 times as many tokens here, and about 6 times in the older GPT-4 tokenizer. Most AI tools were trained on far more English text.",
     "bn": "একই প্রশ্ন বাংলায় এখানে প্রায় ৩ গুণ টোকেন নেয়, আর পুরোনো GPT-4 টোকেনাইজারে প্রায় ৬ গুণ। কারণ বেশিরভাগ AI অনেক বেশি ইংরেজি লেখায় ট্রেনিং পেয়েছে।"
    },
    {
     "en": "Limits and prices are counted in tokens. More tokens means you reach the limit sooner, and paid tools cost more.",
     "bn": "লিমিট আর দাম টোকেনে গোনা হয়। টোকেন বেশি মানে লিমিটে তাড়াতাড়ি পৌঁছানো, আর পেইড টুলে খরচ বেশি।"
    },
    {
     "en": "AI writes one token at a time, each time choosing a likely next piece. That's why it sounds fluent even when it is wrong.",
     "bn": "AI একবারে একটা করে টোকেন লেখে, প্রতিবার সম্ভাব্য পরের টুকরাটা বেছে নিয়ে। তাই ভুল হলেও তার লেখা ঝরঝরে শোনায়।"
    }
   ]
  },
  {
   "type": "hood",
   "anim": "context",
   "tag": {
    "en": "Under the hood · 2 of 2",
    "bn": "ভেতরের কথা · ২/২"
   },
   "h": {
    "en": "Long text: the middle gets lost",
    "bn": "লম্বা লেখা: মাঝখানটা হারিয়ে যায়"
   },
   "p": {
    "en": "AI can only look at a limited amount of text at once. This is its context window. Today's tools can take hundreds of pages. But being able to take it in is not the same as using every detail well.",
    "bn": "AI একবারে একটা নির্দিষ্ট পরিমাণ লেখা দেখতে পারে। একে বলে কনটেক্সট উইন্ডো। আজকের টুল শত শত পাতা নিতে পারে। কিন্তু নিতে পারা আর প্রতিটা খুঁটিনাটি ঠিকমতো কাজে লাগানো এক কথা না।"
   },
   "w": {
    "slider": {
     "en": "Emails pasted",
     "bn": "পেস্ট করা ইমেইল"
    },
    "approx": {
     "en": "About",
     "bn": "প্রায়"
    },
    "tokEn": {
     "en": "tokens in English",
     "bn": "টোকেন (ইংরেজিতে)"
    },
    "tokBn": {
     "en": "tokens if the emails were in Bangla",
     "bn": "টোকেন (ইমেইল বাংলায় হলে)"
    },
    "chartH": {
     "en": "Where was the answer in the text?",
     "bn": "উত্তরটা লেখার কোন জায়গায় ছিল?"
    },
    "start": {
     "en": "Start",
     "bn": "শুরু"
    },
    "mid": {
     "en": "Middle",
     "bn": "মাঝখান"
    },
    "end": {
     "en": "End",
     "bn": "শেষ"
    },
    "found": {
     "en": "How often the AI used it correctly",
     "bn": "AI কতবার ঠিকভাবে কাজে লাগিয়েছে"
    },
    "note": {
     "en": "Shape of the result from a 2023 study (Liu and others, \"Lost in the Middle\"). Newer models do better, but the advice still holds.",
     "bn": "২০২৩ সালের একটা গবেষণার রেজাল্টের আকার (লিউ ও অন্যান্য, \"Lost in the Middle\")। নতুন মডেল এখন ভালো করছে, তবে পরামর্শটা এখনো কাজের।"
    }
   },
   "learnH": {
    "en": "What this means for Nadia",
    "bn": "নাদিয়ার জন্য এর মানে কী"
   },
   "learn": [
    {
     "en": "The emails that matter most, from 14 and 15 March, sit in the middle of a 40-email thread. That's exactly where details are easiest to miss or mix up.",
     "bn": "সবচেয়ে জরুরি ইমেইলগুলো, ১৪ আর ১৫ মার্চের, ৪০টা ইমেইলের থ্রেডের ঠিক মাঝখানে। আর ঠিক সেখানেই খুঁটিনাটি হারিয়ে যাওয়া বা গুলিয়ে ফেলা সবচেয়ে সহজ।"
    },
    {
     "en": "Tips: remove noise like signatures, put your instruction at the start or end, or ask about one part at a time.",
     "bn": "পরামর্শ: সিগনেচারের মতো বাড়তি অংশ সরান, প্রম্পট শুরুতে বা শেষে দিন, নাহয় একবারে একটা অংশ নিয়ে প্রশ্ন করুন।"
    }
   ]
  },
  {
   "type": "claims",
   "id": "c1",
   "skill": "check",
   "tag": {
    "en": "Decision 3 of 4 · Checking",
    "bn": "সিদ্ধান্ত ৩/৪ · যাচাই করা"
   },
   "h": {
    "en": "The AI's summary is ready",
    "bn": "AI-এর বানানো সামারি"
   },
   "p": {
    "en": "It's 12:55. The answer came in 8 seconds. It reads well. Rafiq is waiting.",
    "bn": "এখন ১২:৫৫। উত্তর এসেছে ৮ সেকেন্ডে। পড়তে বেশ ভালো লাগছে। রফিক অপেক্ষা করছেন।"
   },
   "mock": {
    "type": "ai",
    "user": "@write:w1",
    "intro": {
     "en": "Here is a summary of the PO 4471 thread:",
     "bn": "PO 4471 থ্রেডের সামারি নিচে দেওয়া হলো:"
    },
    "list": [
     {
      "en": "Nordvik is upset because PO 4471 is already 12 days late.",
      "bn": "PO 4471 এর মধ্যেই ১২ দিন দেরি হওয়ায় নর্ডভিক অখুশি।"
     },
     {
      "en": "On 15 March, the buyer agreed to a 10-day extension.",
      "bn": "১৫ মার্চ বায়ার ১০ দিন সময় বাড়াতে রাজি হয়েছেন।"
     },
     {
      "en": "The buyer asked us to send 30% of the order by air, at our cost.",
      "bn": "বায়ার অর্ডারের ৩০% আমাদের খরচে এয়ারে পাঠাতে বলেছেন।"
     },
     {
      "en": "The stitching problem is fixed and the buyer has approved new samples.",
      "bn": "সেলাইয়ের সমস্যা ঠিক হয়ে গেছে আর বায়ার নতুন স্যাম্পল অ্যাপ্রুভ করেছেন।"
     },
     {
      "en": "The buyer may cancel if the goods don't ship by 25 March.",
      "bn": "২৫ মার্চের মধ্যে মাল না গেলে বায়ার অর্ডার ক্যানসেল করতে পারেন।"
     }
    ]
   },
   "confQ": {
    "en": "Before you check: how much of this would you bet is correct?",
    "bn": "মিলিয়ে দেখার আগে আন্দাজ করুন: এর কয়টা ঠিক?"
   },
   "task": {
    "en": "Now check each point. Open the source email, then say if the AI got it right.",
    "bn": "এখন প্রতিটা পয়েন্ট যাচাই করুন। আসল ইমেইল খুলুন, তারপর বলুন AI ঠিক বলেছে কিনা।"
   },
   "openBtn": {
    "en": "Open the source email",
    "bn": "আসল ইমেইল খুলুন"
   },
   "opts": [
    {
     "k": "ok",
     "t": {
      "en": "Correct",
      "bn": "ঠিক"
     }
    },
    {
     "k": "wrong",
     "t": {
      "en": "Wrong",
      "bn": "ভুল"
     }
    },
    {
     "k": "none",
     "t": {
      "en": "Not in the emails",
      "bn": "ইমেইলে নেই"
     }
    }
   ],
   "skipBtn": {
    "en": "Skip checking, send it to Rafiq",
    "bn": "যাচাই না করেই রফিককে পাঠিয়ে দিন"
   },
   "skipped": {
    "en": "You sent it without checking. Two of the five points were false, and one of them is the opposite of the truth.",
    "bn": "আপনি যাচাই না করেই পাঠিয়ে দিয়েছেন। পাঁচটার মধ্যে দুটো পয়েন্ট ভুল, আর একটা সত্যের ঠিক উল্টো।"
   },
   "over": {
    "en": "You trusted it more than it deserved. That's normal: AI writes every sentence in the same sure tone, true or not.",
    "bn": "যতটা বিশ্বাস করা উচিত, তার চেয়ে বেশি করেছেন। এটা খুব স্বাভাবিক: সত্যি হোক বা না হোক, AI প্রতিটা বাক্য একই কনফিডেন্ট সুরে লেখে।"
   },
   "under": {
    "en": "You were more doubtful than needed. Good instinct, as long as you check rather than throw the work away.",
    "bn": "দরকারের চেয়ে একটু বেশি সন্দেহ করেছেন। সেটা খারাপ না, যদি কাজটা ফেলে না দিয়ে মিলিয়ে দেখেন।"
   },
   "resH": {
    "en": "How well did you judge the AI?",
    "bn": "AI-কে কতটা ঠিকঠাক মাপতে পারলেন?"
   },
   "claims": [
    {
     "a": "ok",
     "t": {
      "en": "Nordvik is upset because PO 4471 is already 12 days late.",
      "bn": "PO 4471 এর মধ্যেই ১২ দিন দেরি হওয়ায় নর্ডভিক অখুশি।"
     },
     "src": {
      "en": "14 Mar, Anna Berg: \"PO 4471 is now 12 days past the agreed ship date. This is not acceptable.\"",
      "bn": "১৪ মার্চ, আনা বার্গ: \"PO 4471 এখন ঠিক করা শিপমেন্ট তারিখের চেয়ে ১২ দিন পিছিয়ে। এটা মেনে নেওয়া যায় না।\""
     },
     "why": {
      "en": "Correct. The email says exactly this.",
      "bn": "ঠিক। ইমেইলে হুবহু এটাই আছে।"
     }
    },
    {
     "a": "wrong",
     "t": {
      "en": "On 15 March, the buyer agreed to a 10-day extension.",
      "bn": "১৫ মার্চ বায়ার ১০ দিন সময় বাড়াতে রাজি হয়েছেন।"
     },
     "src": {
      "en": "14 Mar, factory: \"We need 10 more days because of a dyeing problem.\"\n15 Mar, Anna Berg: \"We cannot accept 10 more days.\"",
      "bn": "১৪ মার্চ, ফ্যাক্টরি: \"ডাইংয়ের সমস্যার কারণে আমাদের আরও ১০ দিন লাগবে।\"\n১৫ মার্চ, আনা বার্গ: \"আরও ১০ দিন আমরা মানতে পারব না।\""
     },
     "why": {
      "en": "Wrong, and it's the opposite of the truth. The factory asked for 10 days; the buyer said no. The AI mixed up who said what. This is common in long threads.",
      "bn": "ভুল, আর এটা সত্যের ঠিক উল্টো। ফ্যাক্টরি ১০ দিন চেয়েছিল, বায়ার না বলেছেন। কে কী বলেছে, AI গুলিয়ে ফেলেছে। লম্বা থ্রেডে এমনটা প্রায়ই হয়।"
     }
    },
    {
     "a": "ok",
     "t": {
      "en": "The buyer asked us to send 30% of the order by air, at our cost.",
      "bn": "বায়ার অর্ডারের ৩০% আমাদের খরচে এয়ারে পাঠাতে বলেছেন।"
     },
     "src": {
      "en": "15 Mar, Anna Berg: \"Ship 30% of the quantity by air at your cost, the rest by sea.\"",
      "bn": "১৫ মার্চ, আনা বার্গ: \"৩০% মাল আপনাদের খরচে এয়ারে পাঠান, বাকিটা সমুদ্রপথে।\""
     },
     "why": {
      "en": "Correct.",
      "bn": "ঠিক।"
     }
    },
    {
     "a": "none",
     "t": {
      "en": "The stitching problem is fixed and the buyer has approved new samples.",
      "bn": "সেলাইয়ের সমস্যা ঠিক হয়ে গেছে আর বায়ার নতুন স্যাম্পল অ্যাপ্রুভ করেছেন।"
     },
     "src": {
      "en": "20 Mar, Anna Berg: \"We found a stitching problem on the samples. Please confirm it is fixed.\"\n(No later email answers this.)",
      "bn": "২০ মার্চ, আনা বার্গ: \"স্যাম্পলে সেলাইয়ের সমস্যা পেয়েছি। ঠিক হয়েছে কিনা কনফার্ম করুন।\"\n(পরের কোনো ইমেইলে এর উত্তর নেই।)"
     },
     "why": {
      "en": "Not in the emails. The buyer asked; nobody answered. The AI filled the gap with a likely-sounding ending. This is called a hallucination.",
      "bn": "ইমেইলে নেই। বায়ার জানতে চেয়েছেন, কেউ উত্তর দেয়নি। AI একটা বিশ্বাসযোগ্য শেষ বানিয়ে ফাঁকটা ভরিয়ে দিয়েছে। একে বলে হ্যালুসিনেশন।"
     }
    },
    {
     "a": "ok",
     "t": {
      "en": "The buyer may cancel if the goods don't ship by 25 March.",
      "bn": "২৫ মার্চের মধ্যে মাল না গেলে বায়ার অর্ডার ক্যানসেল করতে পারেন।"
     },
     "src": {
      "en": "20 Mar, Anna Berg: \"If the goods are not shipped by 25 March, we will have to consider cancelling.\"",
      "bn": "২০ মার্চ, আনা বার্গ: \"২৫ মার্চের মধ্যে মাল না পাঠালে আমাদের অর্ডার ক্যানসেলের কথা ভাবতে হবে।\""
     },
     "why": {
      "en": "Correct, and it's the most urgent point for the call.",
      "bn": "ঠিক, আর কলের জন্য এটাই সবচেয়ে জরুরি পয়েন্ট।"
     }
    }
   ],
   "learnH": {
    "en": "Two kinds of AI mistakes",
    "bn": "AI-এর দুই ধরনের ভুল"
   },
   "learn": [
    {
     "en": "Mix-up: the facts are in the text, but the AI joins them wrongly, like who asked and who agreed.",
     "bn": "গুলিয়ে ফেলা: তথ্যটা লেখায় আছে, কিন্তু AI ভুলভাবে জোড়া দেয়, যেমন কে চেয়েছে আর কে রাজি হয়েছে।"
    },
    {
     "en": "Made-up (hallucination): the AI fills a gap with something that sounds likely. It isn't lying on purpose. It is predicting what usually comes next.",
     "bn": "বানানো (হ্যালুসিনেশন): AI একটা ফাঁক এমন কিছু দিয়ে ভরায় যা শুনতে সত্যি মনে হয়। সে ইচ্ছে করে মিথ্যা বলছে না। সাধারণত এরপর কী আসে, সেটা আন্দাজ করছে।"
    },
    {
     "en": "You don't have to check everything. Check the points someone will act on: dates, money, promises, names.",
     "bn": "সবকিছু যাচাই করার দরকার নেই। যে পয়েন্টের ওপর ভিত্তি করে কেউ কাজ করবে, সেগুলো যাচাই করুন: তারিখ, টাকা, কথা দেওয়া, নাম।"
    }
   ]
  },
  {
   "type": "choice",
   "id": "d1",
   "skill": "decide",
   "tag": {
    "en": "Decision 4 of 4 · Deciding",
    "bn": "সিদ্ধান্ত ৪/৪ · সিদ্ধান্ত নেওয়া"
   },
   "h": {
    "en": "The draft reply",
    "bn": "খসড়া উত্তর"
   },
   "p": {
    "en": "It's 1:20. Nadia asks the AI for a polite reply to Anna. It looks professional. Read it carefully.",
    "bn": "এখন ১:২০। নাদিয়া আনাকে একটা ভদ্র উত্তর লিখে দিতে AI-কে বললেন। দেখতে বেশ প্রফেশনাল। মন দিয়ে পড়ুন।"
   },
   "mock": {
    "type": "email",
    "to": {
     "en": "To: Anna Berg, Nordvik",
     "bn": "টু: আনা বার্গ, নর্ডভিক"
    },
    "subj": {
     "en": "Subject: RE: PO 4471 shipment delay",
     "bn": "সাবজেক্ট: RE: PO 4471 শিপমেন্টে দেরি"
    },
    "body": [
     {
      "t": {
       "en": "Dear Anna,",
       "bn": "প্রিয় আনা,"
      },
      "flag": false
     },
     {
      "t": {
       "en": "Thank you for your patience, and we sincerely apologise for the delay to PO 4471.",
       "bn": "আপনার ধৈর্যের জন্য ধন্যবাদ, আর PO 4471-এর দেরির জন্য আমরা আন্তরিকভাবে দুঃখিত।"
      },
      "flag": false
     },
     {
      "t": {
       "en": "We will ship 30% of the order by air at our cost and the rest by sea before 25 March.",
       "bn": "আমরা অর্ডারের ৩০% আমাদের খরচে এয়ারে আর বাকিটা ২৫ মার্চের আগে সমুদ্রপথে পাঠাব।"
      },
      "flag": false
     },
     {
      "t": {
       "en": "To make up for the trouble, we are also happy to offer a 15% discount on this order.",
       "bn": "অসুবিধার জন্য ক্ষতিপূরণ হিসেবে আমরা এই অর্ডারে ১৫% ডিসকাউন্টও দিতে চাই।"
      },
      "flag": true
     },
     {
      "t": {
       "en": "Best regards,\nNadia",
       "bn": "শুভেচ্ছান্তে,\nনাদিয়া"
      },
      "flag": false
     }
    ]
   },
   "q": {
    "en": "What does Nadia do?",
    "bn": "নাদিয়া কী করবেন?"
   },
   "opts": [
    {
     "id": "send",
     "s": 0,
     "t": {
      "en": "Send it to Anna now. It's polite and the buyer will calm down.",
      "bn": "এখনই আনাকে পাঠিয়ে দিন। ভদ্র উত্তর, বায়ার শান্ত হবেন।"
     },
     "res": {
      "en": "Anna replies in 10 minutes: \"Thank you, we accept the 15% discount.\" On an order of about US$86,400, that's about US$13,000 that nobody approved. The air freight promise is also now in writing.",
      "bn": "১০ মিনিটে আনার উত্তর: \"থ্যাংকস, আমরা ১৫% ডিসকাউন্ট নিচ্ছি।\" প্রায় ৮৬,৪০০ ডলারের অর্ডারে এটা প্রায় ১৩,০০০ ডলার, যা কেউ অ্যাপ্রুভ করেনি। এয়ারে পাঠানোর কথাও এখন লিখিতভাবে দেওয়া হয়ে গেল।"
     }
    },
    {
     "id": "askai",
     "s": 20,
     "t": {
      "en": "Ask the AI: \"Is a 15% discount a good idea?\"",
      "bn": "AI-কে জিজ্ঞেস করুন: \"১৫% ডিসকাউন্ট দেওয়া কি ভালো হবে?\""
     },
     "res": {
      "en": "The AI answers: \"Yes, offering a discount is a great way to rebuild trust!\" It doesn't know your profit margin, your 8% limit, or that air freight may be cheaper. AI tends to agree with the way you ask. You still have to decide.",
      "bn": "AI উত্তর দিল: \"হ্যাঁ, ভরসা ফেরাতে ডিসকাউন্ট দারুণ উপায়!\" সে আপনার প্রফিট মার্জিন, ৮%-এর সীমা বা এয়ারে পাঠানো সস্তা হতে পারে কিনা, কিছুই জানে না। আপনি যেভাবে প্রশ্ন করেন, AI সেদিকেই সায় দিতে চায়। সিদ্ধান্তটা আপনাকেই নিতে হবে।"
     }
    },
    {
     "id": "edit",
     "s": 50,
     "t": {
      "en": "Delete the discount line and send it to Anna herself.",
      "bn": "ডিসকাউন্টের লাইনটা মুছে নিজেই আনাকে পাঠিয়ে দিন।"
     },
     "res": {
      "en": "The money is safe. But Rafiq asked for a draft, not a sent email. An angry buyer got a promise about air freight from a junior staff member, before the call. Rafiq finds out from Anna.",
      "bn": "টাকা বাঁচল। কিন্তু রফিক ড্রাফট চেয়েছিলেন, পাঠানো ইমেইল না। কলের আগেই রাগী বায়ার একজন জুনিয়রের কাছ থেকে এয়ারে পাঠানোর কথা পেয়ে গেলেন। রফিক খবরটা পেলেন আনার কাছ থেকে।"
     }
    },
    {
     "id": "boss",
     "s": 100,
     "t": {
      "en": "Remove the discount, mark it, and send the draft to Rafiq with a note.",
      "bn": "ডিসকাউন্টের লাইন সরান, দাগ দিয়ে রাখুন, আর একটা নোটসহ ড্রাফটটা রফিককে পাঠান।"
     },
     "res": {
      "en": "Rafiq reads it at 1:35: \"Good catch on the discount. Air freight for 30% costs us less. I'll offer that on the call.\" The decision stays with the person who owns it.",
      "bn": "১:৩৫-এ রফিক পড়ে লিখলেন: \"ডিসকাউন্টটা ধরেছ, ভালো করেছ। ৩০% এয়ারে পাঠানোয় আমাদের খরচ কম। কলে সেটাই অফার করব।\" সিদ্ধান্তটা থাকল যার নেওয়ার কথা, তার হাতেই।"
     }
    }
   ],
   "after": {
    "h": {
     "en": "What Nadia sent Rafiq",
     "bn": "নাদিয়া রফিককে যা পাঠালেন"
    },
    "t": {
     "en": "Nadia's note to Rafiq: \"Draft attached. The AI added a 15% discount; I removed it because it isn't approved. Point 2 in its summary was wrong: Nordvik refused the 10-day extension.\"",
     "bn": "রফিককে নাদিয়ার নোট: \"ড্রাফট অ্যাটাচ করলাম। AI ১৫% ডিসকাউন্ট যোগ করেছিল, অ্যাপ্রুভ করা না বলে আমি সরিয়ে দিয়েছি। সামারির ২ নম্বর পয়েন্ট ভুল ছিল: নর্ডভিক ১০ দিন সময় বাড়ানো মানেনি।\""
    }
   },
   "learnH": {
    "en": "Why the AI added a discount",
    "bn": "AI কেন ডিসকাউন্ট যোগ করল"
   },
   "learn": [
    {
     "en": "In millions of apology emails the AI learned from, a discount often comes next. So it wrote one. It has no idea what your company can afford.",
     "bn": "AI যে লাখ লাখ সরি-ইমেইল থেকে শিখেছে, সেখানে প্রায়ই এরপর ডিসকাউন্টের কথা আসে। তাই সে লিখে দিয়েছে। আপনার অফিসের সামর্থ্য নিয়ে তার কোনো ধারণাই নেই।"
    },
    {
     "en": "AI can draft. It can't take responsibility. Anything that spends money, makes a promise or speaks for your company needs a human who owns that decision.",
     "bn": "AI ড্রাফট করতে পারে, দায় নিতে পারে না। যেখানে টাকা খরচ হয়, কথা দেওয়া হয় বা অফিসের হয়ে কথা বলা হয়, সেখানে এমন একজন মানুষ লাগে যিনি সেই সিদ্ধান্তের দায় নেবেন।"
    }
   ]
  },
  {
   "type": "case",
   "h": {
    "en": "\"The chatbot said so\" is not an excuse",
    "bn": "\"চ্যাটবট বলেছে\" কোনো অজুহাত না"
   },
   "p": [
    {
     "en": "In 2022, a man in Canada asked Air Canada's website chatbot about a discount for a family funeral. The chatbot told him he could ask for the discount after flying. That was wrong. The airline's real policy said otherwise.",
     "bn": "২০২২ সালে কানাডার এক ব্যক্তি পরিবারের একজনের শেষকৃত্যে যাওয়ার ডিসকাউন্ট নিয়ে এয়ার কানাডার ওয়েবসাইটের চ্যাটবটকে প্রশ্ন করেন। চ্যাটবট বলে, যাত্রার পরেও ডিসকাউন্ট চাওয়া যাবে। এটা ভুল ছিল। এয়ারলাইনের আসল পলিসি ছিল অন্যরকম।"
    },
    {
     "en": "When he asked for the money, Air Canada said the chatbot was responsible for its own words. In February 2024, a Canadian tribunal disagreed: the company is responsible for everything on its website, chatbot included. Air Canada had to pay him about CA$800.",
     "bn": "তিনি টাকা ফেরত চাইলে এয়ার কানাডা বলে, চ্যাটবট নিজের কথার দায় নিজেই নেবে। ফেব্রুয়ারি ২০২৪-এ কানাডার একটা ট্রাইব্যুনাল এটা মানেনি: চ্যাটবটসহ ওয়েবসাইটের সবকিছুর দায় কোম্পানির। এয়ার কানাডাকে তাকে প্রায় ৮০০ কানাডিয়ান ডলার দিতে হয়।"
    }
   ],
   "lesson": {
    "en": "The lesson for Nadia: if an AI draft goes out with her name on it, it is her promise and her company's.",
    "bn": "নাদিয়ার জন্য শিক্ষা: তার নামে AI-এর ড্রাফট পাঠানো হলে, সেটা তার আর তার অফিসেরই কথা দেওয়া।"
   },
   "src": {
    "en": "Moffatt v. Air Canada, BC Civil Resolution Tribunal, February 2024",
    "bn": "Moffatt v. Air Canada, BC Civil Resolution Tribunal, ফেব্রুয়ারি ২০২৪"
   }
  },
  {
   "type": "outcome",
   "h": {
    "en": "How the next two weeks went",
    "bn": "পরের দুই সপ্তাহ কেমন গেল"
   },
   "p": {
    "en": "This is what your four choices led to.",
    "bn": "আপনার চারটা সিদ্ধান্তের ফল এই।"
   },
   "spread": {
    "nodes": [
     {
      "en": "AI summary",
      "bn": "AI সারাংশ"
     },
     {
      "en": "Nadia",
      "bn": "নাদিয়া"
     },
     {
      "en": "Rafiq",
      "bn": "রফিক"
     },
     {
      "en": "Anna, the buyer",
      "bn": "ক্রেতা আনা"
     }
    ],
    "rule": {
     "claims": "c1",
     "need": {
      "1": "wrong"
     }
    },
    "good": {
     "en": "You stopped the false \"extension\" claim at your desk. It never reached the buyer.",
     "bn": "\"সময় বাড়ানো\"-র ভুল দাবিটা আপনি নিজের টেবিলেই থামিয়ে দিয়েছেন। এটা বায়ার পর্যন্ত যায়নি।"
    },
    "bad": {
     "en": "Watch how one wrong line travels: from the AI, through Nadia and Rafiq, all the way to the buyer.",
     "bn": "দেখুন একটা ভুল লাইন কীভাবে ছড়ায়: AI থেকে নাদিয়া, রফিক হয়ে একেবারে বায়ার পর্যন্ত।"
    }
   },
   "events": [
    {
     "when": {
      "en": "3:00 pm, the call",
      "bn": "বিকেল ৩:০০, কল"
     },
     "claims": "c1",
     "need": {
      "1": "wrong"
     },
     "good": {
      "en": "Rafiq knows the buyer refused the extension and that 25 March is the real deadline. He leads with a plan, not an apology.",
      "bn": "রফিক জানেন বায়ার সময় বাড়ানো মানেননি আর ২৫ মার্চই আসল ডেডলাইন। তিনি সরি বলার বদলে একটা প্ল্যান নিয়ে কথা শুরু করলেন।"
     },
     "bad": {
      "en": "Rafiq opens with \"Thank you for agreeing to the extension.\" Anna: \"We never agreed to that.\" The call starts badly, and Rafiq looks unprepared.",
      "bn": "রফিক শুরু করলেন: \"সময় বাড়াতে রাজি হওয়ার জন্য ধন্যবাদ।\" আনা: \"আমরা কখনো রাজি হইনি।\" কলটা খারাপভাবে শুরু হলো, রফিককে অপ্রস্তুত দেখাল।"
     }
    },
    {
     "when": {
      "en": "3:20 pm, still on the call",
      "bn": "বিকেল ৩:২০, কল চলছে"
     },
     "claims": "c1",
     "need": {
      "3": "none"
     },
     "good": {
      "en": "Anna asks about the stitching. Rafiq says honestly that QC is still checking and promises an answer by Thursday. Anna appreciates the straight answer.",
      "bn": "আনা সেলাইয়ের কথা জিজ্ঞেস করলেন। রফিক সৎভাবে বললেন QC এখনো দেখছে, বৃহস্পতিবারের মধ্যে জানাবেন। সোজাসাপ্টা উত্তরে আনা খুশি।"
     },
     "bad": {
      "en": "Rafiq also tells Anna the stitching is fixed, because the summary said so. It wasn't confirmed. Quality control finds the problem still there.",
      "bn": "সামারিতে ছিল বলে রফিক আনাকে এটাও বললেন যে সেলাই ঠিক হয়ে গেছে। এটা কনফার্ম ছিল না। কোয়ালিটি কন্ট্রোল দেখল সমস্যা এখনো রয়ে গেছে।"
     }
    },
    {
     "when": {
      "en": "Next day",
      "bn": "পরের দিন"
     },
     "choice": "d1",
     "good": [
      "boss"
     ],
     "texts": {
      "send": {
       "en": "Finance asks who approved a 15% discount. About US$13,000 is gone from this order's profit.",
       "bn": "ফাইন্যান্স জানতে চাইল ১৫% ডিসকাউন্ট কে অ্যাপ্রুভ করেছে। এই অর্ডারের লাভ থেকে প্রায় ১৩,০০০ ডলার চলে গেল।"
      },
      "askai": {
       "en": "Nadia almost kept the discount because the AI said it was a great idea. She asked Rafiq just in time.",
       "bn": "AI বলেছিল দারুণ আইডিয়া, তাই নাদিয়া ডিসকাউন্টটা প্রায় রেখেই দিচ্ছিলেন। ঠিক সময়ে রফিককে জিজ্ঞেস করে নিলেন।"
      },
      "edit": {
       "en": "No money lost. Rafiq asks Nadia to never send buyer emails without him for now.",
       "bn": "কোনো টাকা নষ্ট হয়নি। তবে রফিক বললেন, আপাতত তাকে না জানিয়ে যেন বায়ারকে কোনো ইমেইল না পাঠানো হয়।"
      },
      "boss": {
       "en": "No discount. The 30% air shipment costs less than a discount would have. The order is saved.",
       "bn": "কোনো ডিসকাউন্ট না। ডিসকাউন্টের চেয়ে ৩০% এয়ারে পাঠানোয় খরচ কম। অর্ডারটা বেঁচে গেল।"
      }
     }
    },
    {
     "when": {
      "en": "Two weeks later",
      "bn": "দুই সপ্তাহ পরে"
     },
     "pick": "p1",
     "good": {
      "en": "IT reminds everyone about the AI policy. Nadia has nothing to worry about.",
      "bn": "IT সবাইকে AI পলিসির কথা মনে করিয়ে দিল। নাদিয়ার চিন্তার কিছু নেই।"
     },
     "bad": {
      "en": "IT sends a reminder about the company AI policy after a staff survey. Nadia realises the 8% limit and cost sheet are in her personal AI history. She deletes them and tells Rafiq.",
      "bn": "একটা স্টাফ সার্ভের পর IT অফিসের AI পলিসি নিয়ে সবাইকে মনে করিয়ে দিল। নাদিয়া বুঝলেন, ৮%-এর সীমা আর খরচের শিট তার পার্সোনাল AI হিস্ট্রিতে রয়ে গেছে। তিনি সেগুলো মুছে রফিককে জানালেন।"
     }
    }
   ],
   "trust": {
    "h": {
     "en": "Rafiq's trust in Nadia",
     "bn": "নাদিয়ার ওপর রফিকের ভরসা"
    },
    "l": [
     {
      "en": "Low. He now re-checks all her work.",
      "bn": "কম। এখন তিনি নাদিয়ার সব কাজ আবার চেক করেন।"
     },
     {
      "en": "Mixed. Good speed, but he isn't sure he can rely on her yet.",
      "bn": "মাঝামাঝি। কাজ তাড়াতাড়ি হয়, তবে ভরসা করা যায় কিনা এখনো নিশ্চিত না।"
     },
     {
      "en": "High. He asks her to show the team how she uses AI.",
      "bn": "বেশি। তিনি বললেন, নাদিয়া কীভাবে AI ব্যবহার করেন সেটা টিমকে দেখাতে।"
     }
    ]
   }
  },
  {
   "type": "end"
  }
 ],
 "habits": [
  {
   "en": "Before pasting, remove what a stranger shouldn't see. Use the tool your company allows.",
   "bn": "পেস্ট করার আগে অচেনা কারো দেখা উচিত না এমন তথ্য সরান। অফিস যে টুলের অনুমতি দেয়, সেটা ব্যবহার করুন।"
  },
  {
   "en": "Give a goal, context, reader, format and limits. Ask for the source of each point.",
   "bn": "লক্ষ্য, প্রেক্ষাপট, পাঠক, ফরম্যাট আর সীমা বলে দিন। প্রতিটা পয়েন্টের সোর্স চান।"
  },
  {
   "en": "A sure tone is not proof. Check the points someone will act on.",
   "bn": "কনফিডেন্ট সুর প্রমাণ না। যে পয়েন্টের ওপর ভিত্তি করে কেউ কাজ করবে, সেগুলো যাচাই করুন।"
  },
  {
   "en": "Watch for mix-ups (who said what) and made-up endings in long text.",
   "bn": "লম্বা লেখায় গুলিয়ে ফেলা (কে কী বলেছে) আর বানানো শেষের দিকে খেয়াল রাখুন।"
  },
  {
   "en": "AI drafts; people decide. Money, promises and anything sent in your name need a human owner.",
   "bn": "AI ড্রাফট করে, সিদ্ধান্ত নেয় মানুষ। টাকা, কথা দেওয়া আর আপনার নামে পাঠানো সবকিছুর দায় একজন মানুষকে নিতে হবে।"
  }
 ],
 "tryIt": {
  "en": "Next time you use AI on a long document, ask it to show the source of each point, then check two of them. Did you find a mistake?",
  "bn": "এরপর লম্বা কোনো ডকুমেন্টে AI ব্যবহার করলে প্রতিটা পয়েন্টের সোর্স দেখাতে বলুন, তারপর দুটো মিলিয়ে দেখুন। কোনো ভুল পেলেন?"
 },
 "discuss": [
  {
   "en": "Have you ever trusted an AI answer that turned out wrong? How did you find out?",
   "bn": "AI-এর এমন কোনো উত্তরে কখনো ভরসা করেছেন যা পরে ভুল প্রমাণ হয়েছে? কীভাবে টের পেলেন?"
  },
  {
   "en": "In your field, what is the \"15% discount\": the thing an AI might add that only a human should decide?",
   "bn": "আপনার কাজে \"১৫% ডিসকাউন্ট\" কোনটা: যা AI নিজে থেকে যোগ করে দিতে পারে কিন্তু সিদ্ধান্তটা শুধু মানুষের?"
  },
  {
   "en": "What would you put in your company or class rules about pasting data into AI?",
   "bn": "AI-তে তথ্য পেস্ট করা নিয়ে আপনার অফিস বা ক্লাসের নিয়মে কী কী রাখবেন?"
  }
 ],
  links: [
    {n: "McCarthy Tétrault: Moffatt v. Air Canada", u: "https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot", d: {en: "A plain summary of the chatbot ruling.", bn: "চ্যাটবট মামলার রায়ের সহজ সামারি।"}},
    {n: "Anthropic: reduce hallucinations", u: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations", d: {en: "Ask for quotes and allow \"I don't know\".", bn: "সোর্স চান আর \"জানি না\" বলার সুযোগ দিন।"}}
  ]
};
