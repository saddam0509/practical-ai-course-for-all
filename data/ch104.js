/* Chapter 1.4: Show, don't describe. Part 1, Ask well.
   An HR officer turns 40 CVs into one table: examples, templates, output formats, and what not to paste. */
TBYT.chapters[104] = {
  n: 104,
  title: {en: "Show, don't describe", bn: "শুধু বলবেন না, দেখিয়ে দিন"},
  mins: 15,
  screens: [
    {
      type: "scene",
      tag: {en: "Wednesday, 4:15 pm", bn: "বুধবার, বিকেল ৪:১৫"},
      h: {en: "Forty CVs by eleven", bn: "এগারোটার মধ্যে চল্লিশটা সিভি"},
      p: {en: "Nusrat is the HR officer at a logistics company in Uttara. They're hiring a junior accountant. Forty CVs came in, as PDFs and Word files in every layout you can imagine.",
          bn: "নুসরাত উত্তরার একটা লজিস্টিকস কোম্পানির এইচআর অফিসার। ওরা একজন জুনিয়র অ্যাকাউন্ট্যান্ট নেবে। চল্লিশটা সিভি এসেছে, পিডিএফ আর ওয়ার্ড ফাইলে, যত রকমের লেআউট হতে পারে সব।"},
      side: {type: "phone", app: "wa", name: {en: "Farhan bhai (Finance)", bn: "ফারহান ভাই (ফাইন্যান্স)"}, msgs: [
        {time: "16:02", t: {en: "Can I get all 40 in one sheet by 11 tomorrow? Must have: B.Com or BBA in accounting, Tally, at least 1 year. Nice to have: VAT returns.", bn: "কাল ১১টার মধ্যে ৪০টা সিভি এক শিটে পাব? মাস্ট: অ্যাকাউন্টিংয়ে বি.কম বা বিবিএ, ট্যালি, অন্তত ১ বছরের অভিজ্ঞতা। থাকলে ভালো: ভ্যাট রিটার্ন।"}}
      ]},
      p2: {en: "She tries five CVs first.", bn: "তিনি প্রথমে পাঁচটা সিভি দিয়ে ট্রাই করলেন।"},
      mock: {type: "sheet", title: {en: "\"Summarise these CVs in a table.\"", bn: "\"এই সিভিগুলো একটা টেবিলে সামারি করো।\""},
        cols: [{en: "Name", bn: "নাম"}, {en: "Education", bn: "শিক্ষা"}, {en: "Experience", bn: "অভিজ্ঞতা"}, {en: "Summary", bn: "সামারি"}],
        rows: [
          [{en: "Candidate 1", bn: "প্রার্থী ১"}, {en: "BBA", bn: "বিবিএ"}, {en: "Extensive", bn: "বিস্তৃত"}, {en: "Excellent candidate!", bn: "চমৎকার প্রার্থী!"}],
          [{en: "Candidate 2", bn: "প্রার্থী ২"}, {en: "Bachelor of Commerce (Accounting), 2022", bn: "ব্যাচেলর অব কমার্স (হিসাববিজ্ঞান), ২০২২"}, {en: "2 yrs", bn: "২ বছর"}, {en: "Hardworking team player", bn: "পরিশ্রমী, টিমে কাজ করেন"}],
          {hl: true, c: [{en: "Candidate 3", bn: "প্রার্থী ৩"}, {en: "—", bn: "—"}, {en: "Tally, Excel", bn: "ট্যালি, এক্সেল"}, {en: "Strong accounting skills", bn: "হিসাবে দক্ষ"}]}
        ]},
      p3: {en: "Every row is shaped differently. \"Extensive\" isn't a number. Candidate 3's skills ended up in the experience column, and \"Excellent candidate!\" is an opinion nobody asked for. Forty rows like this would take longer to fix than to type.",
           bn: "প্রতিটা রো একেক রকম। \"বিস্তৃত\" কোনো সংখ্যা না। প্রার্থী ৩-এর স্কিলগুলো গিয়ে বসেছে অভিজ্ঞতার কলামে, আর \"চমৎকার প্রার্থী!\" এমন মতামত যা কেউ চায়নি। এরকম চল্লিশটা রো ঠিক করতে নিজে টাইপ করার চেয়েও বেশি সময় লাগবে।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "ask",
      tag: {en: "Decision 1 of 3 · Asking", bn: "সিদ্ধান্ত ১/৩ · চাওয়া"},
      h: {en: "How does she get forty matching rows?", bn: "চল্লিশটা একই রকম রো কীভাবে পাবেন?"},
      p: {en: "The problem isn't the AI's reading. It's that she never showed it what a good row looks like.", bn: "AI পড়তে পারছে না, ব্যাপারটা তা না। ভালো রো দেখতে কেমন, সেটা তিনি কখনো দেখাননি।"},
      q: {en: "What does she send next?", bn: "এরপর তিনি কী পাঠাবেন?"},
      opts: [
        {id: "adjectives", s: 20, t: {en: "\"Make it more professional, detailed and consistent.\"", bn: "\"আরও প্রফেশনাল, ডিটেইলড আর কনসিস্টেন্ট করো।\""},
         res: {en: "Longer cells, more adjectives, and still a different shape for every CV. Words like \"consistent\" don't say consistent with what.", bn: "ঘরগুলো আরও লম্বা, আরও বিশেষণ, তবু প্রতিটা সিভি একেক রকম। \"কনসিস্টেন্ট\" বললে বোঝা যায় না, কিসের সাথে।"}},
        {id: "choose", s: 30, t: {en: "\"Choose the best columns for an accountant shortlist.\"", bn: "\"অ্যাকাউন্ট্যান্ট বাছাইয়ের জন্য সবচেয়ে ভালো কলামগুলো তুমিই ঠিক করো।\""},
         res: {en: "Twelve columns, including \"Leadership\" and \"Hobbies\", and none for Tally or VAT returns. It guessed what an accountant shortlist usually has, not what Farhan bhai asked for.", bn: "বারোটা কলাম, তার মধ্যে \"লিডারশিপ\" আর \"শখ\"ও আছে, অথচ ট্যালি বা ভ্যাট রিটার্নের কোনো কলাম নেই। সাধারণত যা থাকে তা আন্দাজ করেছে, ফারহান ভাই যা চেয়েছেন তা না।"}},
        {id: "show", s: 100, t: {en: "Give the exact columns, one row she filled in herself from a real CV as an example, and two rules: numbers for years, and \"not stated\" when the CV doesn't say.", bn: "ঠিক কোন কলাম লাগবে, একটা আসল সিভি থেকে নিজে পূরণ করা একটা উদাহরণ রো, আর দুইটা নিয়ম: বছর লিখবে সংখ্যায়, আর সিভিতে না থাকলে লিখবে \"উল্লেখ নেই\"।"},
         res: {en: "Rows that look like her example, every time. Candidate 3 now reads: Education \"not stated\", Tally \"yes\", Years \"not stated\".", bn: "প্রতিবার তার উদাহরণের মতো রো। প্রার্থী ৩ এখন: শিক্ষা \"উল্লেখ নেই\", ট্যালি \"হ্যাঁ\", বছর \"উল্লেখ নেই\"।"}},
        {id: "dump", s: 0, t: {en: "Paste all forty CVs at once and ask: \"Who should we hire?\"", bn: "চল্লিশটা সিভি একসাথে পেস্ট করে জিজ্ঞেস করা: \"কাকে নেব?\""},
         res: {en: "The chat cuts off after CV 23 and recommends someone it describes with skills that aren't in their CV. The decision was never the AI's to make.", bn: "২৩ নম্বর সিভির পর চ্যাট কেটে যায়, আর AI এমন একজনকে সাজেস্ট করে যার বর্ণনায় এমন স্কিল, যা তার সিভিতেই নেই। সিদ্ধান্তটা কখনোই AI-এর নেওয়ার কথা ছিল না।"}}
      ],
      after: {h: {en: "One example beats ten adjectives", bn: "দশটা বিশেষণের চেয়ে একটা উদাহরণ বেশি কাজের"}, t: {en: "\"Consistent\", \"professional\" and \"detailed\" mean different things to everyone. A filled-in example means one thing.", bn: "\"কনসিস্টেন্ট\", \"প্রফেশনাল\" আর \"ডিটেইলড\" একেকজনের কাছে একেক মানে। একটা পূরণ করা উদাহরণের মানে একটাই।"}},
      learnH: {en: "Why the \"not stated\" rule matters", bn: "\"উল্লেখ নেই\" নিয়মটা কেন জরুরি"},
      learn: [
        {en: "Without it, the AI fills empty cells with something likely. With it, a gap stays a gap, and Nusrat can ask the candidate.", bn: "এটা না থাকলে AI খালি ঘরে সম্ভাব্য কিছু একটা বসিয়ে দেয়। থাকলে ফাঁকা ঘর ফাঁকাই থাকে, আর নুসরাত প্রার্থীকে ফোন করে জেনে নিতে পারেন।"}
      ]
    },
    {
      type: "hood",
      anim: "builder",
      tag: {en: "How it works", bn: "কীভাবে কাজ করে"},
      h: {en: "Build the ask, watch the row", bn: "প্রম্পট সাজান, রো দেখুন"},
      p: {en: "Add each part to Nusrat's ask and watch how the AI writes the row for one CV.", bn: "নুসরাতের প্রম্পটে একেকটা অংশ যোগ করুন, আর দেখুন একটা সিভির রো AI কীভাবে লেখে।"},
      w: {
        promptL: {en: "Nusrat's ask", bn: "নুসরাতের প্রম্পট"},
        outL: {en: "The row for CV 17", bn: "১৭ নম্বর সিভির রো"},
        meterL: {en: "Rows that need fixing by hand", bn: "যে রো হাতে ঠিক করতে হবে"},
        base: {en: "Summarise this CV in a table.", bn: "এই সিভিটা একটা টেবিলে সামারি করো।"},
        reset: {en: "Start again", bn: "আবার শুরু"},
        chips: [
          {id: "cols", t: {en: "Columns", bn: "কলাম"}, add: {en: "Columns, in this order: ID | Degree | Subject | Year | Years of accounting work | Tally | VAT returns | Notice period", bn: "কলাম, এই সিরিয়ালে: আইডি | ডিগ্রি | বিষয় | সাল | অ্যাকাউন্টিংয়ে কত বছর | ট্যালি | ভ্যাট রিটার্ন | নোটিশ পিরিয়ড"}},
          {id: "example", t: {en: "Example row", bn: "উদাহরণ রো"}, add: {en: "Example: C-04 | BBA | Accounting | 2021 | 2 | yes | no | 1 month", bn: "উদাহরণ: C-04 | বিবিএ | হিসাববিজ্ঞান | ২০২১ | ২ | হ্যাঁ | না | ১ মাস"}},
          {id: "missing", t: {en: "Missing info", bn: "না থাকা তথ্য"}, add: {en: "If the CV doesn't say, write \"not stated\". Never guess.", bn: "সিভিতে না থাকলে লেখো \"উল্লেখ নেই\"। কখনো আন্দাজ করবে না।"}},
          {id: "facts", t: {en: "Facts only", bn: "শুধু তথ্য"}, add: {en: "Facts from the CV only. No opinions, scores or rankings.", bn: "শুধু সিভিতে যা আছে। কোনো মতামত, স্কোর বা র‍্যাংকিং না।"}},
          {id: "format", t: {en: "Format", bn: "ফরম্যাট"}, add: {en: "Reply with one line per CV, separated by |, and nothing else, so I can paste it into Google Sheets.", bn: "প্রতি সিভিতে এক লাইন, | দিয়ে আলাদা, আর কিছু না, যাতে Google Sheets-এ সরাসরি পেস্ট করতে পারি।"}}
        ],
        lines: [
          {need: "cols", gen: {en: "Name: Tanvir Ahmed · Education: Graduate · Skills: computer literate", bn: "নাম: তানভীর আহমেদ · শিক্ষা: স্নাতক · দক্ষতা: কম্পিউটারে পারদর্শী"},
           good: {en: "C-17 | B.Com | Accounting | 2020 | ...", bn: "C-17 | বি.কম | হিসাববিজ্ঞান | ২০২০ | ..."}},
          {need: "example", gen: {en: "Experience: \"several years in finance\"", bn: "অভিজ্ঞতা: \"ফাইন্যান্সে কয়েক বছর\""},
           good: {en: "... | 3 | yes | yes | ...", bn: "... | ৩ | হ্যাঁ | হ্যাঁ | ..."}},
          {need: "missing", gen: {en: "Notice period: 1 month (the CV doesn't say; the AI guessed the most common answer)", bn: "নোটিশ পিরিয়ড: ১ মাস (সিভিতে নেই; AI সবচেয়ে কমন উত্তরটা আন্দাজ করেছে)"},
           good: {en: "... | not stated", bn: "... | উল্লেখ নেই"}},
          {need: "facts", gen: {en: "Verdict: A strong, confident candidate. Recommended!", bn: "মূল্যায়ন: শক্তিশালী, কনফিডেন্ট প্রার্থী। রিকমেন্ড করা হলো!"}, good: null},
          {need: "format", gen: {en: "\"Sure! Here's a summary of this impressive candidate...\" (three paragraphs before the table)", bn: "\"অবশ্যই! এই চমৎকার প্রার্থীর সামারি...\" (টেবিলের আগে তিন প্যারাগ্রাফ)"},
           good: {en: "One clean line that pastes straight into the sheet", bn: "একটা পরিষ্কার লাইন, সরাসরি শিটে পেস্ট হয়ে যায়"}}
        ],
        notes: {
          0: {en: "With nothing to copy, the AI invents a new shape for every CV.", bn: "দেখে শেখার মতো কিছু না থাকায় AI প্রতিটা সিভির জন্য নতুন স্টাইল বানায়।"},
          5: {en: "Forty rows in one shape, ready to filter. The work now is checking, not retyping.", bn: "এক স্টাইলে চল্লিশটা রো, ফিল্টার করার জন্য রেডি। এখন কাজ শুধু যাচাই, আবার টাইপ করা না।"},
          _: {en: "Better. Each part you add takes away one kind of guessing.", bn: "আগের চেয়ে ভালো। প্রতিটা অংশ একটা করে আন্দাজের জায়গা বন্ধ করে।"}
        }
      },
      learnH: {en: "Show the shape you want", bn: "যেমন চান, তেমন একটা দেখিয়ে দিন"},
      learn: [
        {en: "A template plus one example is the fastest way to get many outputs that look the same.", bn: "একটা টেমপ্লেট আর একটা উদাহরণ, অনেকগুলো একই রকম আউটপুট পাওয়ার সবচেয়ে দ্রুত উপায়।"},
        {en: "Ask for a format your next tool can read: | or comma separated for a sheet, bullet points for a message.", bn: "এমন ফরম্যাট চান যা পরের টুল পড়তে পারে: শিটের জন্য | বা কমা, মেসেজের জন্য বুলেট।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "protect",
      tag: {en: "Decision 2 of 3 · Protecting", bn: "সিদ্ধান্ত ২/৩ · সুরক্ষা"},
      h: {en: "What comes out before the CVs go in?", bn: "সিভি দেওয়ার আগে কী কী বাদ দেবেন?"},
      p: {en: "She's using a free AI chat on her own account. These are forty people who sent their details to the company, not to an AI service. Mark what she should remove first.", bn: "তিনি নিজের অ্যাকাউন্টে একটা ফ্রি AI চ্যাট ব্যবহার করছেন। এই চল্লিশজন তাদের তথ্য পাঠিয়েছেন কোম্পানিকে, কোনো AI সার্ভিসকে না। আগে কী কী বাদ দেওয়া উচিত, মার্ক করুন।"},
      on: {en: "Remove", bn: "বাদ"}, off: {en: "Keep", bn: "রাখুন"}, onIcon: "✂", offIcon: "✓",
      doneBtn: {en: "Prepare the CVs", bn: "সিভি রেডি করুন"},
      resH: {en: "What you removed", bn: "আপনি যা বাদ দিলেন"},
      items: [
        {k: "yes", t: {en: "Phone numbers and email addresses", bn: "ফোন নম্বর আর ইমেইল ঠিকানা"}, why: {en: "Not needed to compare skills. Use an ID like C-17 instead.", bn: "স্কিল তুলনা করতে এগুলো লাগে না। বদলে C-17 এর মতো আইডি ব্যবহার করুন।"}},
        {k: "yes", t: {en: "NID numbers", bn: "এনআইডি নম্বর"}, why: {en: "Never needed for a shortlist, and hard to take back once shared.", bn: "বাছাইয়ে কখনো লাগে না, আর একবার দিয়ে ফেললে ফেরত আনা কঠিন।"}},
        {k: "yes", t: {en: "Home addresses", bn: "বাসার ঠিকানা"}, why: {en: "Private, and nothing to do with accounting skills.", bn: "ব্যক্তিগত, আর অ্যাকাউন্টিং স্কিলের সাথে এর কোনো সম্পর্ক নেই।"}},
        {k: "yes", t: {en: "Photos, date of birth and marital status", bn: "ছবি, জন্মতারিখ আর বৈবাহিক অবস্থা"}, why: {en: "Not needed, and they invite unfair judgements, from people and from AI.", bn: "লাগে না, আর অন্যায্য বিচারের সুযোগ তৈরি করে, মানুষের দিক থেকেও, AI-এর দিক থেকেও।"}},
        {k: "no", t: {en: "Degree, subject and year", bn: "ডিগ্রি, বিষয় আর সাল"}, why: {en: "A must-have on Farhan bhai's list.", bn: "ফারহান ভাইয়ের মাস্ট লিস্টে আছে।"}},
        {k: "no", t: {en: "Accounting jobs and how long each lasted", bn: "অ্যাকাউন্টিংয়ের চাকরিগুলো, আর কোনটা কতদিনের"}, why: {en: "Needed for \"at least 1 year\".", bn: "\"অন্তত ১ বছর\"-এর জন্য দরকার।"}},
        {k: "no", t: {en: "Software: Tally, Excel, QuickBooks", bn: "সফটওয়্যার: ট্যালি, এক্সেল, কুইকবুকস"}, why: {en: "Tally is a must-have.", bn: "ট্যালি মাস্ট।"}},
        {k: "no", t: {en: "VAT return experience", bn: "ভ্যাট রিটার্নের অভিজ্ঞতা"}, why: {en: "On the nice-to-have list.", bn: "থাকলে-ভালো লিস্টে আছে।"}}
      ],
      good: {en: "Only what the decision needs goes in. Everyone is an ID, and nobody's phone number is in a chat log.", bn: "সিদ্ধান্তে যা লাগে, শুধু তা-ই গেল। প্রত্যেকে একটা আইডি, আর কারো ফোন নম্বর চ্যাট লগে নেই।"},
      miss: {en: "Personal details went into a free AI chat that didn't need them.", bn: "যে ব্যক্তিগত তথ্য লাগত না, সেটাও ফ্রি AI চ্যাটে চলে গেল।"},
      over: {en: "You removed something the shortlist needs. Now the table can't answer Farhan bhai's question.", bn: "বাছাইয়ে লাগে এমন জিনিসও বাদ দিয়ে ফেলেছেন। এখন টেবিল দিয়ে ফারহান ভাইয়ের প্রশ্নের উত্তর দেওয়া যাবে না।"},
      learnH: {en: "Before you paste other people's data", bn: "অন্যের ডেটা পেস্ট করার আগে"},
      learn: [
        {en: "Free chat tools may keep what you paste, and some use it to improve their models unless you turn that off. Check your company's rules and the tool's data settings first.", bn: "ফ্রি চ্যাট টুল আপনার পেস্ট করা জিনিস রেখে দিতে পারে, আর কিছু টুল আপনি বন্ধ না করলে তা দিয়ে মডেল ট্রেইন করে। আগে কোম্পানির নিয়ম আর টুলের ডেটা সেটিংস দেখে নিন।"}
      ]
    },
    {
      type: "case",
      tag: {en: "This really happened", bn: "এটা সত্যি ঘটেছিল"},
      h: {en: "The hiring tool that learned the wrong lesson", bn: "যে হায়ারিং টুল ভুল জিনিস শিখেছিল"},
      p: {en: "In 2018, Reuters reported that Amazon had dropped an experimental AI tool for rating job applicants. It had learned from ten years of past CVs, mostly from men, and it marked down CVs that included the word \"women's\", as in \"women's chess club captain\". Amazon said the tool was never used to make hiring decisions.",
          bn: "২০১৮ সালে রয়টার্স জানায়, আমাজন চাকরিপ্রার্থী বাছাইয়ের একটা পরীক্ষামূলক AI টুল বন্ধ করে দিয়েছে। টুলটা শিখেছিল দশ বছরের পুরোনো সিভি থেকে, যার বেশিরভাগই ছিল পুরুষদের। তাই যে সিভিতে \"women's\" শব্দটা থাকত (যেমন \"মহিলা দাবা ক্লাবের ক্যাপ্টেন\"), সেগুলোর নম্বর কমিয়ে দিত। আমাজনের ভাষ্য, নিয়োগের সিদ্ধান্তে টুলটা কখনো ব্যবহার হয়নি।"},
      lesson: {en: "A score looks neutral. It carries whatever patterns were in the data behind it.", bn: "স্কোর দেখতে নিরপেক্ষ লাগে। কিন্তু পেছনের ডেটায় যে প্যাটার্ন থাকে, স্কোরও সেটাই বয়ে আনে।"},
      src: {en: "Reuters, 10 October 2018", bn: "রয়টার্স, ১০ অক্টোবর ২০১৮"}
    },
    {
      type: "choice",
      id: "d2",
      skill: "decide",
      tag: {en: "Decision 3 of 3 · Deciding", bn: "সিদ্ধান্ত ৩/৩ · সিদ্ধান্ত নেওয়া"},
      h: {en: "The AI added a score", bn: "AI নিজে থেকে একটা স্কোর জুড়ে দিয়েছে"},
      p: {en: "In one batch, the AI ignored the facts-only rule and added a \"Fit (1-10)\" column, sorted from 9 down to 3. It's 10:20 am, forty minutes before the deadline.", bn: "এক রাউন্ডে AI \"শুধু তথ্য\" নিয়ম না মেনে \"উপযুক্ততা (১-১০)\" নামে একটা কলাম যোগ করেছে, আর ৯ থেকে ৩ পর্যন্ত সাজিয়ে দিয়েছে। সকাল ১০:২০, ডেডলাইনের চল্লিশ মিনিট আগে।"},
      q: {en: "What does she send Farhan bhai?", bn: "ফারহান ভাইকে তিনি কী পাঠাবেন?"},
      opts: [
        {id: "top10", s: 0, t: {en: "The top ten by fit score. It's sorted already.", bn: "স্কোর অনুযায়ী প্রথম দশজন। সাজানো তো আছেই।"},
         res: {en: "Two of the top ten don't have Tally at all. Three people who meet every must-have scored 5 and were left out.", bn: "প্রথম দশজনের দুজনের ট্যালিই নেই। সব শর্ত পূরণ করা তিনজন ৫ পেয়ে বাদ পড়ে গেছেন।"}},
        {id: "explain", s: 30, t: {en: "Ask the AI to explain each score, then send the top ten.", bn: "AI-কে প্রতিটা স্কোরের কারণ লিখতে বলে প্রথম দশজনকে পাঠানো।"},
         res: {en: "The explanations sound reasonable, and they were written after the scores. An explanation isn't a check.", bn: "কারণগুলো শুনতে যুক্তিসঙ্গত, কিন্তু লেখা হয়েছে স্কোর দেওয়ার পরে। কারণ লিখে দেওয়া আর যাচাই করা এক জিনিস না।"}},
        {id: "spot", s: 40, t: {en: "Keep the score, but open the top three CVs to make sure.", bn: "স্কোর রেখে দেওয়া, তবে শিওর হতে প্রথম তিনটা সিভি খুলে দেখা।"},
         res: {en: "The top three are fine. The problem is further down, where good people were scored low.", bn: "প্রথম তিনজন ঠিকই আছেন। সমস্যা নিচের দিকে, যেখানে যোগ্য মানুষ কম স্কোর পেয়েছেন।"}},
        {id: "filter", s: 100, t: {en: "Delete the score column, filter on Farhan bhai's three must-haves in the sheet, and open every CV that passes to check its row.", bn: "স্কোরের কলাম ডিলিট করে, শিটে ফারহান ভাইয়ের তিনটা মাস্ট শর্ত দিয়ে ফিল্টার, তারপর যারা টিকলেন তাদের প্রতিটা সিভি খুলে রো মিলিয়ে দেখা।"},
         res: {en: "Eleven people pass. She checks eleven rows against eleven CVs and finds one wrong year. The list is short, fair and hers.", bn: "এগারোজন টিকলেন। এগারোটা রো এগারোটা সিভির সাথে মিলিয়ে একটা ভুল সাল পেলেন। লিস্ট ছোট, ন্যায্য, আর পুরোপুরি তার নিজের।"}}
      ],
      after: {h: {en: "AI sorts information; people make the decision", bn: "AI তথ্য গোছায়; সিদ্ধান্ত নেয় মানুষ"}, t: {en: "Use AI to turn forty CVs into forty comparable rows. Make the shortlist with rules you can explain to every candidate.", bn: "চল্লিশটা সিভিকে চল্লিশটা তুলনা করার মতো রো বানাতে AI ব্যবহার করুন। বাছাই করুন এমন নিয়মে, যা প্রত্যেক প্রার্থীকে বুঝিয়ে বলতে পারবেন।"}},
      learnH: {en: "Check where it matters", bn: "যেখানে দরকার, সেখানে যাচাই"},
      learn: [
        {en: "She can't check forty CVs line by line by eleven. She can check the eleven that pass, because those are the ones that will get a call.", bn: "এগারোটার মধ্যে চল্লিশটা সিভি লাইন ধরে যাচাই করা সম্ভব না। কিন্তু যে এগারোজন টিকলেন তাদেরটা সম্ভব, আর ফোনটা তো যাবে তাদের কাছেই।"}
      ]
    },
    {
      type: "outcome",
      h: {en: "How the shortlist went", bn: "বাছাই কেমন হলো"},
      p: {en: "This is what your three choices led to.", bn: "আপনার তিনটা সিদ্ধান্তের ফল এই।"},
      events: [
        {when: {en: "Wednesday night", bn: "বুধবার রাত"}, choice: "d1", good: ["show"], texts: {
          adjectives: {en: "She fixed forty rows by hand until 1 am.", bn: "রাত ১টা পর্যন্ত বসে চল্লিশটা রো হাতে ঠিক করলেন।"},
          choose: {en: "The sheet had twelve columns and none of the ones Farhan bhai needed.", bn: "শিটে বারোটা কলাম, অথচ ফারহান ভাইয়ের দরকারি একটাও নেই।"},
          show: {en: "Forty matching rows were in Google Sheets by 7 pm.", bn: "সন্ধ্যা ৭টার মধ্যেই Google Sheets-এ চল্লিশটা একই রকম রো।"},
          dump: {en: "Half the CVs were never read, and the \"recommended\" candidate didn't have Tally.", bn: "অর্ধেক সিভি পড়াই হয়নি, আর \"রিকমেন্ডেড\" প্রার্থীর ট্যালিই নেই।"}
        }},
        {when: {en: "Thursday", bn: "বৃহস্পতিবার"}, pick: "p1",
         good: {en: "When the company's IT team asked how she used AI, she could show that no personal details left the building.", bn: "কোম্পানির আইটি টিম জানতে চাইলে তিনি দেখাতে পারলেন, কোনো ব্যক্তিগত তথ্য বাইরে যায়নি।"},
         bad: {en: "IT found forty phone numbers and NID numbers in her chat history. She had to report it to her manager.", bn: "আইটি তার চ্যাট হিস্ট্রিতে চল্লিশটা ফোন আর এনআইডি নম্বর পেল। ম্যানেজারকে জানাতে হলো।"}},
        {when: {en: "Thursday, 11 am", bn: "বৃহস্পতিবার, সকাল ১১টা"}, choice: "d2", good: ["filter"], texts: {
          top10: {en: "Farhan bhai interviewed two people without Tally and asked who made the list.", bn: "ট্যালি জানেন না এমন দুজনের ইন্টারভিউ নিয়ে ফারহান ভাই জানতে চাইলেন লিস্টটা কে বানিয়েছে।"},
          explain: {en: "The list sounded well argued. It still missed three strong candidates.", bn: "লিস্টের যুক্তি শুনতে ভালো লাগল। তবু তিনজন যোগ্য প্রার্থী বাদ পড়ে গেলেন।"},
          spot: {en: "The top of the list was fine. A strong candidate at number 19 never got a call.", bn: "লিস্টের ওপরের দিক ঠিক ছিল। কিন্তু ১৯ নম্বরে থাকা একজন যোগ্য প্রার্থী ফোনই পেলেন না।"},
          filter: {en: "Farhan bhai hired the candidate from row 31, who scored 5 in the deleted column.", bn: "ফারহান ভাই ৩১ নম্বর রো-এর প্রার্থীকে নিলেন, ডিলিট করা কলামে যিনি পেয়েছিলেন ৫।"}
        }}
      ],
      trust: {h: {en: "Farhan bhai's trust in Nusrat's shortlists", bn: "নুসরাতের বাছাইয়ের ওপর ফারহান ভাইয়ের ভরসা"}, l: [
        {en: "Low. He'll read all the CVs himself next time.", bn: "কম। এরপর সব সিভি নিজেই পড়বেন।"},
        {en: "Fair. He double-checks the list.", bn: "মোটামুটি। লিস্টটা আবার মিলিয়ে দেখেন।"},
        {en: "High. He asks her to set up the same sheet for every hire.", bn: "অনেক। প্রতিটা নিয়োগে এই শিটটাই বানাতে বলেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Show one filled-in example instead of describing what you want.", bn: "কী চান তা শুধু বর্ণনা না করে একটা পূরণ করা উদাহরণ দেখান।"},
    {en: "Give exact columns and a rule for missing information.", bn: "ঠিক কোন কলাম, আর তথ্য না থাকলে কী লিখবে, সেই নিয়ম দিন।"},
    {en: "Remove personal details the task doesn't need before you paste.", bn: "পেস্ট করার আগে যে ব্যক্তিগত তথ্য কাজে লাগবে না, তা বাদ দিন।"},
    {en: "Let AI organise information, and make people decisions with rules you can explain.", bn: "তথ্য গোছাতে AI ব্যবহার করুন, আর মানুষের ব্যাপারে সিদ্ধান্ত নিন এমন নিয়মে যা বুঝিয়ে বলা যায়।"}
  ],
  tryIt: {en: "Take ten similar things you have to compare (quotes, products, flats to rent). Write the columns, fill one row yourself, add a \"not stated\" rule, and ask for the rest in a format you can paste into a sheet.",
          bn: "তুলনা করতে হবে এমন দশটা একই ধরনের জিনিস নিন (কোটেশন, প্রোডাক্ট, ভাড়ার ফ্ল্যাট)। কলামগুলো লিখুন, একটা রো নিজে পূরণ করুন, \"উল্লেখ নেই\" নিয়মটা দিন, আর বাকিগুলো চান এমন ফরম্যাটে যা শিটে পেস্ট করা যায়।"},
  discuss: [
    {en: "What other personal data do people paste into AI chats without thinking?", bn: "না ভেবেই মানুষ আর কোন কোন ব্যক্তিগত ডেটা AI চ্যাটে পেস্ট করে?"},
    {en: "Where else would a score hide a bias you can't see?", bn: "আর কোথায় একটা স্কোর চোখের আড়ালে পক্ষপাত লুকিয়ে রাখতে পারে?"},
    {en: "Which of your regular tasks would one good example fix?", bn: "আপনার কোন নিয়মিত কাজ শুধু একটা ভালো উদাহরণ দিলেই ঠিক হয়ে যাবে?"}
  ],
  links: [
    {n: "Anthropic: use examples", u: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", d: {en: "Why a few good examples steer the output.", bn: "কয়েকটা ভালো উদাহরণ কেন আউটপুটকে ঠিক পথে রাখে।"}},
    {n: "Reuters: Amazon's recruiting tool", u: "https://www.reuters.com/article/us-amazon-com-jobs-automation-insight-idUSKCN1MK08G", d: {en: "The 2018 report on the biased hiring tool.", bn: "পক্ষপাতদুষ্ট হায়ারিং টুল নিয়ে ২০১৮ সালের রিপোর্ট।"}},
    {n: "OpenAI: data controls FAQ", u: "https://help.openai.com/en/articles/7730893-data-controls-faq", d: {en: "How to turn off training on your chats in ChatGPT.", bn: "ChatGPT-তে আপনার চ্যাট দিয়ে ট্রেইনিং কীভাবে বন্ধ করবেন।"}},
    {n: "Google Sheets: split text into columns", u: "https://support.google.com/docs/answer/6325535", d: {en: "Turn pasted lines into columns.", bn: "পেস্ট করা লাইনকে কলামে ভাগ করুন।"}}
  ]
};
