/* Chapter 3.7: Think longer or answer fast. Part 3. Code stays in English in both languages. */
TBYT.chapters[307] = {
  n: 307,
  title: {en: "Think longer or answer fast", bn: "বেশি ভাববে, না দ্রুত উত্তর দেবে"},
  mins: 16,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 4, Wednesday 11:00 am", bn: "৪র্থ সপ্তাহ, বুধবার সকাল ১১টা"},
      h: {en: "The delivery fee rules", bn: "ডেলিভারি চার্জের নিয়ম"},
      p: {en: "Karim bhai sends the new delivery rules on WhatsApp. Sifat has to turn them into one function that the API, the React site and the Flutter app all trust.",
          bn: "করিম ভাই হোয়াটসঅ্যাপে নতুন ডেলিভারি নিয়ম পাঠান। সিফাতকে এগুলো দিয়ে একটা ফাংশন বানাতে হবে, যার ওপর API, React সাইট আর Flutter অ্যাপ সবাই ভরসা করবে।"},
      side: {type: "phone", app: "wa", name: {en: "Karim bhai", bn: "করিম ভাই"}, msgs: [
        {time: "10:41", t: {en: "Inside Dhaka 60 tk, outside 120 tk.", bn: "ঢাকার ভেতরে ৬০ টাকা, বাইরে ১২০ টাকা।"}},
        {time: "10:41", t: {en: "Orders of 1000 tk or more: free delivery inside Dhaka.", bn: "১০০০ টাকা বা তার বেশি অর্ডারে ঢাকার ভেতরে ফ্রি ডেলিভারি।"}},
        {time: "10:42", t: {en: "Friday after 6 pm: half delivery charge everywhere.", bn: "শুক্রবার সন্ধ্যা ৬টার পর সব জায়গায় অর্ধেক চার্জ।"}},
        {time: "10:42", t: {en: "Over 5 kg: plus 20 tk per extra kg.", bn: "৫ কেজির বেশি হলে প্রতি বাড়তি কেজিতে ২০ টাকা।"}}
      ]},
      p2: {en: "His AI tool has two modes: a fast one, and one that \"thinks\" for a while before answering. The thinking mode is slower and uses more of his budget.",
           bn: "তার AI টুলে দুটো মোড আছে: একটা দ্রুত, আরেকটা উত্তর দেওয়ার আগে কিছুক্ষণ \"ভাবে\"। ভাবার মোড ধীর, আর বাজেটও বেশি খরচ করে।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "spec",
      tag: {en: "Decision 1 of 3 · Spec", bn: "সিদ্ধান্ত ১/৩ · স্পেক"},
      h: {en: "How should he ask?", bn: "কীভাবে জিজ্ঞেস করবে?"},
      p: {en: "Four rules that interact. The money goes to real riders.", bn: "চারটা নিয়ম, যেগুলো একটা আরেকটাকে প্রভাবিত করে। টাকা যাবে সত্যিকারের রাইডারদের কাছে।"},
      q: {en: "Pick his approach.", bn: "তার পদ্ধতি বাছুন।"},
      opts: [
        {id: "fast", s: 0, t: {en: "Fast mode: \"Write deliveryFee() with these rules.\"", bn: "দ্রুত মোড: \"এই নিয়মগুলো দিয়ে deliveryFee() লেখো।\""},
         res: {en: "Clean code in 8 seconds. It uses > 1000 instead of >= 1000, and applies the Friday half before the weight charge.", bn: "৮ সেকেন্ডে পরিষ্কার কোড। এতে >= 1000 এর বদলে > 1000, আর ওজনের চার্জের আগেই শুক্রবারের অর্ধেক ধরা হয়েছে।"}},
        {id: "think", s: 50, t: {en: "Thinking mode, same one-line prompt.", bn: "ভাবার মোড, একই এক লাইনের প্রম্পট।"},
         res: {en: "Better: it gets >= 1000 right. But it silently decides the Friday discount also halves the weight charge. Nobody asked Karim bhai.", bn: "আগের চেয়ে ভালো: >= 1000 ঠিক হয়। কিন্তু চুপচাপ ধরে নেয় শুক্রবারের ছাড়ে ওজনের চার্জও অর্ধেক হবে। করিম ভাইকে কেউ জিজ্ঞেস করেনি।"}},
        {id: "plan", s: 100, t: {en: "Thinking mode: \"Before any code, list every unclear case and every place the rules overlap. Then propose test cases. No code yet.\"", bn: "ভাবার মোড: \"কোড লেখার আগে সব অস্পষ্ট ক্ষেত্র আর নিয়মগুলো যেখানে মিলে যায় তার তালিকা দাও। তারপর টেস্ট কেস প্রস্তাব করো। এখনই কোড না।\""},
         res: {en: "Six questions come back, including: does the half price apply to the weight charge? Is 6 pm Dhaka time? Sifat sends two of them to Karim bhai.", bn: "ছয়টা প্রশ্ন ফেরত আসে, যেমন: অর্ধেক দাম কি ওজনের চার্জেও? সন্ধ্যা ৬টা কি ঢাকার সময়? সিফাত দুটো প্রশ্ন করিম ভাইকে পাঠায়।"}},
        {id: "self", s: 20, t: {en: "Write it himself without AI, to be safe.", bn: "নিরাপদ থাকতে AI ছাড়া নিজেই লেখা।"},
         res: {en: "He makes the same >= mistake the fast model made, and finds it a week later.", bn: "দ্রুত মডেলের মতোই >= ভুলটা সে নিজেও করে, আর এক সপ্তাহ পরে খুঁজে পায়।"}}
      ],
      after: {h: {en: "Thinking is a tool, not a guarantee", bn: "ভাবা একটা হাতিয়ার, নিশ্চয়তা না"}, t: {en: "More thinking helps with logic. It can't invent a business rule nobody wrote down. Use the extra thinking to find the questions.", bn: "বেশি ভাবা যুক্তির কাজে সাহায্য করে। কেউ না লেখা ব্যবসায়িক নিয়ম সে বানাতে পারে না। বাড়তি ভাবনা ব্যবহার করুন প্রশ্নগুলো খুঁজে বের করতে।"}},
      learnH: {en: "When thinking pays", bn: "কখন ভাবা কাজে লাগে"},
      learn: [
        {en: "Reasoning modes help most on problems with many steps or interacting rules: money, dates, permissions, migrations.", bn: "অনেক ধাপের বা পরস্পর জড়িত নিয়মের সমস্যায় রিজনিং মোড সবচেয়ে বেশি কাজে লাগে: টাকা, তারিখ, পারমিশন, মাইগ্রেশন।"},
        {en: "Ask it to plan and question first. Code is cheap to regenerate once the rules are clear.", bn: "আগে প্ল্যান আর প্রশ্ন করতে বলুন। নিয়ম স্পষ্ট হলে কোড আবার বানানো সহজ।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "What extra thinking does", bn: "বাড়তি ভাবনা কী করে"},
      p: {en: "Turn the two settings on and watch where the mistakes get caught.", bn: "দুটো সেটিং চালু করে দেখুন ভুলগুলো কোথায় ধরা পড়ে।"},
      w: {
        toggles: [
          {id: "think", t: {en: "Thinking mode", bn: "ভাবার মোড"}, on: false},
          {id: "ask", t: {en: "Ask for unclear cases first", bn: "আগে অস্পষ্ট ক্ষেত্র জানতে চাওয়া"}, on: false}
        ],
        nodes: [
          {t: {en: "Read the four rules", bn: "চারটা নিয়ম পড়া"}, d: {en: "Same input either way.", bn: "দুই ক্ষেত্রেই একই ইনপুট।"}},
          {t: {en: "Jump straight to code", bn: "সরাসরি কোডে চলে যাওয়া"}, d: {en: "The first likely pattern wins: > instead of >=.", bn: "প্রথম সম্ভাব্য প্যাটার্নটাই জেতে: >= এর বদলে >।"}, k: "bad", unless: "think"},
          {t: {en: "Work through steps privately", bn: "ভেতরে ভেতরে ধাপে ধাপে ভাবা"}, d: {en: "Checks the boundary at exactly 1000 and the order of the rules.", bn: "ঠিক ১০০০-এর সীমা আর নিয়মগুলোর ক্রম যাচাই করে।"}, k: "good", need: "think"},
          {t: {en: "Fill the gap with a guess", bn: "ফাঁকটা আন্দাজ দিয়ে ভরা"}, d: {en: "Decides the Friday rule covers the weight charge. Sounds reasonable. Might be wrong.", bn: "ধরে নেয় শুক্রবারের নিয়ম ওজনের চার্জেও খাটে। যুক্তিসঙ্গত শোনায়। ভুলও হতে পারে।"}, k: "warn", unless: "ask"},
          {t: {en: "Return the gap as a question", bn: "ফাঁকটা প্রশ্ন হিসেবে ফেরত দেওয়া"}, d: {en: "\"Does the half price apply to the weight charge?\" Karim bhai answers: no.", bn: "\"অর্ধেক দাম কি ওজনের চার্জেও?\" করিম ভাই উত্তর দেন: না।"}, k: "good", need: "ask"},
          {t: {en: "Tests pass and match the owner's answer", bn: "টেস্ট পাস, মালিকের উত্তরের সাথেও মেলে"}, k: "good", need: ["think", "ask"]}
        ],
        base: {en: "Thinking fixes reasoning errors. Asking fixes missing information. You usually need both.", bn: "ভাবা যুক্তির ভুল ঠিক করে। জিজ্ঞেস করা হারানো তথ্যের সমস্যা ঠিক করে। সাধারণত দুটোই লাগে।"},
        notes: [
          {id: "think", t: {en: "The model spends extra tokens working through the problem before it answers. You pay for those tokens.", bn: "উত্তর দেওয়ার আগে মডেল সমস্যাটা নিয়ে কাজ করতে বাড়তি টোকেন খরচ করে। সেই টোকেনের দাম আপনিই দেন।"}},
          {id: "ask", t: {en: "No amount of thinking can know what Karim bhai meant. Only Karim bhai can.", bn: "যত ভাবনাই হোক, করিম ভাই কী বুঝিয়েছেন তা জানা যায় না। জানেন শুধু করিম ভাই।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Reasoning models are trained to work through a problem step by step before giving the final answer. That helps with maths and logic, and it costs time and tokens.", bn: "রিজনিং মডেলকে চূড়ান্ত উত্তরের আগে ধাপে ধাপে সমস্যা নিয়ে কাজ করতে শেখানো হয়। এতে গণিত আর যুক্তিতে সুবিধা হয়, আর সময় ও টোকেন খরচ হয়।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "budget",
      tag: {en: "Decision 2 of 3 · Budget", bn: "সিদ্ধান্ত ২/৩ · বাজেট"},
      h: {en: "Which jobs get thinking mode?", bn: "কোন কাজে ভাবার মোড?"},
      p: {en: "This is Sifat's list for the afternoon. Tap the jobs that deserve the slow, costly mode.", bn: "বিকেলের জন্য সিফাতের তালিকা। যে কাজগুলো ধীর, দামি মোডের যোগ্য, সেগুলোতে চাপুন।"},
      on: {en: "Think", bn: "ভাবো"}, off: {en: "Fast", bn: "দ্রুত"}, onIcon: "🧠", offIcon: "⚡",
      doneBtn: {en: "Plan the afternoon", bn: "বিকেলের প্ল্যান"},
      resH: {en: "Your plan, compared with Tania apu's", bn: "আপনার প্ল্যান, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "Database migration that splits one address column into area and district", bn: "ডেটাবেস মাইগ্রেশন, যেখানে একটা ঠিকানার কলাম ভেঙে এলাকা আর জেলা হবে"}, why: {en: "Live data, many edge cases, hard to undo.", bn: "লাইভ ডেটা, অনেক ব্যতিক্রম, ফিরিয়ে আনা কঠিন।"}},
        {k: "yes", t: {en: "Why two riders sometimes get the same order", bn: "দুজন রাইডার কেন মাঝে মাঝে একই অর্ডার পায়"}, why: {en: "A timing bug. Needs careful step-by-step reasoning.", bn: "সময়ের বাগ। সাবধানে ধাপে ধাপে ভাবতে হয়।"}},
        {k: "yes", t: {en: "Who can see which shop's sales report", bn: "কে কোন দোকানের বিক্রির রিপোর্ট দেখতে পারবে"}, why: {en: "Permissions: one mistake leaks another shop's numbers.", bn: "পারমিশনের ব্যাপার: একটা ভুলে আরেক দোকানের হিসাব ফাঁস।"}},
        {k: "no", t: {en: "Rename orderList to orders everywhere", bn: "সব জায়গায় orderList-কে orders নাম দেওয়া"}, why: {en: "Mechanical. Your editor's rename does it for free.", bn: "যান্ত্রিক কাজ। এডিটরের rename বিনা খরচে করে দেয়।"}},
        {k: "no", t: {en: "Write a commit message", bn: "একটা কমিট মেসেজ লেখা"}, why: {en: "Short, low risk, easy to fix.", bn: "ছোট, ঝুঁকি কম, ঠিক করা সহজ।"}},
        {k: "no", t: {en: "Turn a JSON sample into a TypeScript type", bn: "একটা JSON নমুনা থেকে TypeScript টাইপ বানানো"}, why: {en: "A pattern task. Fast mode handles it well.", bn: "প্যাটার্নের কাজ। দ্রুত মোড ভালোই পারে।"}}
      ],
      good: {en: "The hard three got deep thinking. The rest took seconds. Budget left for tomorrow.", bn: "কঠিন তিনটা গভীর ভাবনা পেল। বাকিগুলো কয়েক সেকেন্ডে শেষ। কালকের জন্য বাজেট রইল।"},
      miss: {en: "A risky job went through fast mode. That's where the next bug comes from.", bn: "একটা ঝুঁকির কাজ দ্রুত মোডে গেল। পরের বাগটা আসবে ওখান থেকেই।"},
      over: {en: "Thinking mode on chores burns the budget and makes simple jobs slow.", bn: "টুকিটাকি কাজে ভাবার মোড বাজেট পোড়ায় আর সহজ কাজ ধীর করে।"},
      learnH: {en: "A quick rule", bn: "একটা সহজ নিয়ম"},
      learn: [
        {en: "Think when a mistake is expensive or hard to see: money, data, security, timing. Go fast when the result is obvious at a glance.", bn: "ভুলের দাম বেশি বা চোখে পড়া কঠিন হলে ভাবুন: টাকা, ডেটা, নিরাপত্তা, সময়। এক নজরে ফল বোঝা গেলে দ্রুত চলুন।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "quality",
      tag: {en: "Decision 3 of 3 · Quality", bn: "সিদ্ধান্ত ৩/৩ · কোয়ালিটি"},
      h: {en: "A long, confident answer", bn: "লম্বা, কনফিডেন্ট উত্তর"},
      p: {en: "After Karim bhai's answers, the thinking model returns deliveryFee() with two pages of reasoning. It says: \"I have carefully verified all cases.\"", bn: "করিম ভাইয়ের উত্তরের পর ভাবার মডেল দুই পাতা যুক্তিসহ deliveryFee() ফেরত দেয়। বলে: \"আমি সব ক্ষেত্র সাবধানে যাচাই করেছি।\""},
      q: {en: "What does Sifat do with it?", bn: "সিফাত এটা দিয়ে কী করবে?"},
      opts: [
        {id: "trust", s: 0, t: {en: "Merge it. It thought for 90 seconds.", bn: "মার্জ করে দেয়। ৯০ সেকেন্ড ভেবেছে তো।"},
         res: {en: "The reasoning said Dhaka time. The code used the server's clock, which is UTC. Friday's discount starts at midnight.", bn: "যুক্তিতে ঢাকার সময় লেখা ছিল। কোডে ব্যবহার হয়েছে সার্ভারের ঘড়ি, যা UTC। শুক্রবারের ছাড় শুরু হয় রাত ১২টায়।"}},
        {id: "read", s: 40, t: {en: "Read all of the reasoning carefully.", bn: "পুরো যুক্তিটা মন দিয়ে পড়ে।"},
         res: {en: "The reasoning is correct. The code doesn't match it. Reading the explanation isn't the same as checking the code.", bn: "যুক্তিটা ঠিক। কোড তার সাথে মেলে না। ব্যাখ্যা পড়া আর কোড যাচাই এক জিনিস না।"}},
        {id: "tests", s: 100, t: {en: "Turn the agreed cases into a table of tests, including 999, 1000 and Friday 5:59 pm and 6:00 pm, and run them.", bn: "একমত হওয়া ক্ষেত্রগুলো দিয়ে টেস্টের টেবিল বানায়, যেখানে ৯৯৯, ১০০০, আর শুক্রবার বিকেল ৫:৫৯ ও সন্ধ্যা ৬:০০ আছে, তারপর চালায়।"},
         res: {en: "The 6:00 pm test fails. The time-zone bug is fixed before anyone pays the wrong fee.", bn: "সন্ধ্যা ৬:০০-র টেস্ট ফেইল করে। কেউ ভুল চার্জ দেওয়ার আগেই টাইম-জোনের বাগ ঠিক হয়ে যায়।"}},
        {id: "longer", s: 20, t: {en: "Ask it to think even longer and double-check.", bn: "আরও বেশি ভেবে আবার যাচাই করতে বলে।"},
         res: {en: "Another two pages. \"Verified again.\" The bug is still there.", bn: "আরও দুই পাতা। \"আবার যাচাই করা হলো।\" বাগ রয়েই গেছে।"}}
      ],
      after: {h: {en: "Explanations can be wrong", bn: "ব্যাখ্যাও ভুল হতে পারে"}, t: {en: "Research on reasoning models has found the written reasoning doesn't always reflect what actually produced the answer. Tests check the result itself.", bn: "রিজনিং মডেল নিয়ে গবেষণায় দেখা গেছে, লেখা যুক্তি সবসময় আসলে কী থেকে উত্তর এল তা দেখায় না। টেস্ট ফলাফলটাকেই সরাসরি যাচাই করে।"}},
      learnH: {en: "Boundaries first", bn: "আগে সীমার মানগুলো"},
      learn: [
        {en: "Most money bugs live at the edges: exactly 1000, one minute before 6 pm, exactly 5 kg. Test those first.", bn: "টাকার বেশিরভাগ বাগ থাকে কিনারায়: ঠিক ১০০০, সন্ধ্যা ৬টার এক মিনিট আগে, ঠিক ৫ কেজি। আগে এগুলো টেস্ট করুন।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "A table of tests", bn: "টেস্টের একটা টেবিল"},
      p: {en: "Write the tests before you trust any version of the function, from any model. Here is a start, using Node's built-in test runner. No install needed.",
          bn: "যেকোনো মডেলের যেকোনো ভার্সনের ফাংশনে ভরসা করার আগে টেস্ট লিখুন। এই নিন শুরুটা, Node-এর নিজস্ব টেস্ট রানার দিয়ে। কিছু ইনস্টল করতে হবে না।"},
      mock: {type: "code", file: "deliveryFee.test.js", start: 1, lines: [
        "import { test } from 'node:test';",
        "import assert from 'node:assert/strict';",
        "import { deliveryFee } from './deliveryFee.js';",
        "",
        "const cases = [",
        "  // [total, area, kg, local time (Dhaka), expected]",
        "  [999,  'dhaka',   1, '2027-01-06T10:00', 60],",
        {t: "  [1000, 'dhaka',   1, '2027-01-06T10:00', 0],", hl: true, note: {en: "the boundary", bn: "সীমার মান"}},
        "  [500,  'outside', 1, '2027-01-08T17:59', 120],",
        {t: "  [500,  'outside', 1, '2027-01-08T18:00', 60],", hl: true, note: {en: "Friday 6 pm", bn: "শুক্রবার সন্ধ্যা ৬টা"}},
        "  [500,  'dhaka',   7, '2027-01-08T18:00', 70],  // 30 + 40, weight not halved",
        "];",
        "",
        "for (const [total, area, kg, at, want] of cases) {",
        "  test(`${total} ${area} ${kg}kg ${at}`, () => {",
        "    assert.equal(deliveryFee({ total, area, kg, at }), want);",
        "  });",
        "}"
      ]},
      p2: {en: "Run it with: node --test. Then ask both the fast mode and the thinking mode to write deliveryFee(), and run the same tests on each. Which one passed first time?",
           bn: "চালান: node --test দিয়ে। তারপর দ্রুত মোড আর ভাবার মোড দুটোকেই deliveryFee() লিখতে বলুন, আর প্রতিটাতে একই টেস্ট চালান। কোনটা প্রথমবারেই পাস করল?"},
      note: {en: "January 8, 2027 is a Friday. Check the dates you use in tests, too.", bn: "৮ জানুয়ারি ২০২৭ শুক্রবার। টেস্টে যে তারিখ ব্যবহার করেন, সেগুলোও যাচাই করুন।"}
    },
    {
      type: "outcome",
      h: {en: "The first Friday", bn: "প্রথম শুক্রবার"},
      p: {en: "The new fees go live. Riders and customers notice every taka.", bn: "নতুন চার্জ চালু হয়। রাইডার আর কাস্টমাররা প্রতিটা টাকা খেয়াল করেন।"},
      events: [
        {when: {en: "Wednesday", bn: "বুধবার"}, choice: "d1", good: ["plan"], texts: {
          fast: {en: "Customers ordering exactly 1000 tk paid 60 tk for delivery. Karim bhai got the complaints.", bn: "ঠিক ১০০০ টাকার অর্ডারে কাস্টমাররা ৬০ টাকা চার্জ দিলেন। অভিযোগ গেল করিম ভাইয়ের কাছে।"},
          think: {en: "Heavy orders on Friday were undercharged. The rule was a guess.", bn: "শুক্রবারে ভারী অর্ডারে কম চার্জ নেওয়া হলো। নিয়মটা ছিল আন্দাজ।"},
          plan: {en: "Karim bhai answered two questions in a minute. The rules were clear before any code.", bn: "করিম ভাই এক মিনিটে দুটো প্রশ্নের উত্তর দিলেন। কোডের আগেই নিয়ম স্পষ্ট।"},
          self: {en: "Hand-written, with the same boundary bug. No faster, no safer.", bn: "হাতে লেখা, একই সীমার বাগসহ। দ্রুতও না, নিরাপদও না।"}
        }},
        {when: {en: "Wednesday afternoon", bn: "বুধবার বিকেল"}, pick: "p1",
         good: {en: "The migration and the rider bug got careful thought. Chores flew by.", bn: "মাইগ্রেশন আর রাইডারের বাগ সাবধানী ভাবনা পেল। টুকিটাকি কাজ দ্রুত শেষ।"},
         bad: {en: "The budget ran out at 4 pm, before the permission work was done.", bn: "পারমিশনের কাজ শেষ হওয়ার আগেই বিকেল ৪টায় বাজেট শেষ।"}},
        {when: {en: "Friday 6 pm", bn: "শুক্রবার সন্ধ্যা ৬টা"}, choice: "d2", good: ["tests"], texts: {
          trust: {en: "The discount started at midnight. Six hours of half-price deliveries on Karim bhai's money.", bn: "ছাড় শুরু হলো রাত ১২টায়। করিম ভাইয়ের টাকায় ছয় ঘণ্টা অর্ধেক দামে ডেলিভারি।"},
          read: {en: "The reasoning looked right. The time-zone bug went live anyway.", bn: "যুক্তি ঠিকই দেখাচ্ছিল। টাইম-জোনের বাগ তবুও চালু হয়ে গেল।"},
          tests: {en: "Half price started at exactly 6 pm Dhaka time. Nobody noticed anything, which is the point.", bn: "ঠিক ঢাকার সময় সন্ধ্যা ৬টায় অর্ধেক দাম শুরু। কেউ কিছু টেরই পেল না, আর সেটাই উদ্দেশ্য।"},
          longer: {en: "Four pages of reasoning, one wrong clock.", bn: "চার পাতা যুক্তি, একটা ভুল ঘড়ি।"}
        }}
      ],
      trust: {h: {en: "Karim bhai's trust in the new fees", bn: "নতুন চার্জে করিম ভাইয়ের আস্থা"}, l: [
        {en: "Low. He checks every bill by hand.", bn: "কম। প্রতিটা বিল হাতে মিলিয়ে দেখেন।"},
        {en: "Shaky. One complaint a day.", bn: "নড়বড়ে। দিনে একটা করে অভিযোগ।"},
        {en: "High. He stopped checking.", bn: "বেশি। মিলিয়ে দেখা বন্ধ করে দিয়েছেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Use thinking mode for logic, money, data and security. Use fast mode for chores.", bn: "যুক্তি, টাকা, ডেটা আর নিরাপত্তার কাজে ভাবার মোড। টুকিটাকি কাজে দ্রুত মোড।"},
    {en: "Ask the model to list unclear cases and questions before it writes code.", bn: "কোড লেখার আগে মডেলকে অস্পষ্ট ক্ষেত্র আর প্রশ্নের তালিকা দিতে বলুন।"},
    {en: "Send business questions to the business owner, not the model.", bn: "ব্যবসার প্রশ্ন মডেলকে না, ব্যবসার মালিককে পাঠান।"},
    {en: "Test the boundaries. Long reasoning is not proof.", bn: "সীমার মান টেস্ট করুন। লম্বা যুক্তি প্রমাণ না।"}
  ],
  tryIt: {en: "Write the test table above, then have two different modes or models write deliveryFee(). Run both against your tests.",
          bn: "ওপরের টেস্ট টেবিলটা লিখুন, তারপর দুটো আলাদা মোড বা মডেলকে দিয়ে deliveryFee() লেখান। দুটোতেই আপনার টেস্ট চালান।"},
  discuss: [
    {en: "Which tasks in your own work deserve the slow, careful mode?", bn: "আপনার নিজের কাজে কোন কাজগুলো ধীর, সাবধানী মোডের যোগ্য?"},
    {en: "Why can't more thinking answer \"does the discount cover the weight charge?\"", bn: "\"ছাড় কি ওজনের চার্জেও খাটে?\" এর উত্তর বেশি ভেবে কেন পাওয়া যায় না?"},
    {en: "Have you ever trusted an explanation more than a test? What happened?", bn: "কখনো টেস্টের চেয়ে ব্যাখ্যায় বেশি ভরসা করেছেন? কী হয়েছিল?"}
  ],
  links: [
    {n: "Node.js test runner", u: "https://nodejs.org/api/test.html", d: {en: "Built-in testing, no install needed.", bn: "নিজস্ব টেস্টিং, কিছু ইনস্টল লাগে না।"}},
    {n: "Anthropic: adaptive thinking", u: "https://platform.claude.com/docs/en/build-with-claude/thinking/adaptive", d: {en: "How one provider's thinking mode works and what it costs.", bn: "একটা প্রোভাইডারের ভাবার মোড কীভাবে কাজ করে আর কত খরচ।"}},
    {n: "OpenAI: reasoning models", u: "https://developers.openai.com/api/docs/guides/reasoning", d: {en: "Another provider's guide to reasoning effort.", bn: "রিজনিং কতটা গভীর হবে, তা নিয়ে আরেক প্রোভাইডারের গাইড।"}},
    {n: "Boundary value analysis", u: "https://en.wikipedia.org/wiki/Boundary-value_analysis", d: {en: "Why bugs gather at the edges, and how to test them.", bn: "বাগ কেন কিনারায় জমে, আর কীভাবে টেস্ট করবেন।"}}
  ]
};
