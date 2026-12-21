/* Chapter 3.5: The function that doesn't exist. Part 3, Build with control, section "Trust the output?".
   Code stays in English in both languages. Edit the words freely; keep the structure. */
TBYT.chapters[305] = {
  n: 305,
  title: {en: "The function that doesn't exist", bn: "যে ফাংশনের অস্তিত্ব নেই"},
  mins: 18,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 4, Sunday 2:30 pm", bn: "৪র্থ সপ্তাহ, রবিবার দুপুর ২:৩০"},
      h: {en: "Code that looks perfect and doesn't build", bn: "দেখতে নিখুঁত, কিন্তু বিল্ড হয় না"},
      p: {en: "Sifat asks the agent to send shop staff back to the order list after they save an order. The code looks clean and confident. The build fails at once.",
          bn: "সিফাত এজেন্টকে বলে, অর্ডার সেভ করার পর দোকানের কর্মীদের যেন অর্ডারের তালিকায় ফেরত পাঠানো হয়। কোডটা দেখতে পরিচ্ছন্ন আর কনফিডেন্ট। বিল্ড সাথে সাথে ফেইল।"},
      side: {type: "code", file: {en: "web/src/pages/EditOrder.tsx", bn: "web/src/pages/EditOrder.tsx"}, start: 1, lines: [
        {t: "import { useHistory } from 'react-router-dom';", bad: true, note: {en: "error", bn: "এরর"}},
        "",
        "export function EditOrder() {",
        "  const history = useHistory();",
        "  async function onSave() {",
        "    await saveOrder();",
        "    history.push('/orders');",
        "  }"
      ]},
      p2: {en: "The terminal says: export 'useHistory' (imported as 'useHistory') was not found in 'react-router-dom'.",
           bn: "টার্মিনাল বলছে: export 'useHistory' (imported as 'useHistory') was not found in 'react-router-dom'."},
      p3: {en: "AI models learned from years of code written for many versions of every library. They don't know which version you have unless you tell them.",
           bn: "AI মডেল শিখেছে বহু বছরের কোড থেকে, প্রতিটা লাইব্রেরির অনেক ভার্সনের জন্য লেখা। আপনার কোন ভার্সন, আপনি না বললে তারা জানে না।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "check",
      tag: {en: "Decision 1 of 3 · Check", bn: "সিদ্ধান্ত ১/৩ · যাচাই"},
      h: {en: "What does Sifat do next?", bn: "সিফাত এরপর কী করবে?"},
      p: {en: "Joy says the agent will figure it out. Tania apu is in a meeting.", bn: "জয় বলছে এজেন্টই বুঝে নেবে। তানিয়া আপু মিটিংয়ে।"},
      q: {en: "Pick his next step.", bn: "তার পরের পদক্ষেপ বাছুন।"},
      opts: [
        {id: "loop", s: 30, t: {en: "Paste the error back and ask the agent to fix it, until it builds.", bn: "এররটা আবার পেস্ট করে এজেন্টকে ঠিক করতে বলবে, যতক্ষণ না বিল্ড হয়।"},
         res: {en: "Round two: the agent switches to a different import that also doesn't exist. Round three works, by luck, after twenty minutes.", bn: "দ্বিতীয় দফা: এজেন্ট আরেকটা ইমপোর্টে যায়, যেটারও অস্তিত্ব নেই। তৃতীয় দফায় ভাগ্যক্রমে কাজ করে, বিশ মিনিট পরে।"}},
        {id: "downgrade", s: 0, t: {en: "Install the old version of the library, so the code works.", bn: "লাইব্রেরির পুরোনো ভার্সন ইনস্টল করবে, যাতে কোডটা চলে।"},
         res: {en: "The page builds, and twelve other pages break. He has rolled the whole app back years to fit one AI answer.", bn: "পেজটা বিল্ড হয়, আর বারোটা অন্য পেজ ভেঙে যায়। একটা AI উত্তরের মাপে সে পুরো অ্যাপকে কয়েক বছর পিছিয়ে দিয়েছে।"}},
        {id: "docs", s: 100, t: {en: "Check package.json for the version, read the official docs for that version, and tell the agent.", bn: "package.json-এ ভার্সন দেখবে, সেই ভার্সনের অফিশিয়াল ডকুমেন্টেশন পড়বে, আর এজেন্টকে জানাবে।"},
         res: {en: "The project uses a recent version, where useHistory was replaced by useNavigate years ago. Two minutes in the docs, one-line fix, and he knows why.", bn: "প্রজেক্টে নতুন ভার্সন, যেখানে বহু বছর আগে useHistory-এর জায়গায় useNavigate এসেছে। ডকুমেন্টেশনে দুই মিনিট, এক লাইনের ফিক্স, আর কারণটাও সে জানে।"}},
        {id: "forum", s: 20, t: {en: "Copy the top forum answer for the error message.", bn: "এরর মেসেজের জন্য ফোরামের সবচেয়ে ওপরের উত্তর কপি করবে।"},
         res: {en: "The top answer is from 2019 and has the same problem. Old answers have the most votes.", bn: "সবচেয়ে ওপরের উত্তর ২০১৯ সালের, একই সমস্যাসহ। পুরোনো উত্তরেই সবচেয়ে বেশি ভোট থাকে।"}}
      ],
      after: {h: {en: "The fix", bn: "ফিক্স"}, t: {en: "const navigate = useNavigate();  …  navigate('/orders');", bn: "const navigate = useNavigate();  …  navigate('/orders');"}},
      learnH: {en: "Version first", bn: "আগে ভার্সন"},
      learn: [
        {en: "When AI code uses something that \"doesn't exist\", the first question is: which version do I have, and what do its docs say?", bn: "AI-র কোড যখন এমন কিছু ব্যবহার করে যার \"অস্তিত্ব নেই\", প্রথম প্রশ্ন: আমার কাছে কোন ভার্সন, আর তার ডকুমেন্টেশন কী বলে?"},
        {en: "Pasting the error back without new facts often just gets you a different guess.", bn: "নতুন তথ্য ছাড়া এরর আবার পেস্ট করলে প্রায়ই শুধু আরেকটা আন্দাজ পাওয়া যায়।"}
      ]
    },
    {
      type: "hood", anim: "predict",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Why the old name won", bn: "পুরোনো নাম কেন জিতল"},
      p: {en: "A model writes code one token at a time, picking what was most common after similar text in its training data. Watch it write the import.", bn: "মডেল একবারে একটা টোকেন করে কোড লেখে, প্রশিক্ষণের ডেটায় এমন লেখার পরে যা সবচেয়ে বেশি এসেছে তা বেছে। দেখুন সে ইমপোর্টটা কীভাবে লেখে।"},
      w: {
        prefix: {en: "import {", bn: "import {"},
        steps: [
          {c: [[{en: "useHistory", bn: "useHistory"}, 51], [{en: "useNavigate", bn: "useNavigate"}, 42], [{en: "Link", bn: "Link"}, 7]], n: {en: "Years of older tutorials use useHistory. The newer name has had less time to pile up.", bn: "বহু বছরের পুরোনো টিউটোরিয়ালে useHistory। নতুন নামটা জমে ওঠার সময় কম পেয়েছে।"}},
          {c: [[{en: "} from 'react-router-dom';", bn: "} from 'react-router-dom';"}, 96], [{en: "} from 'history';", bn: "} from 'history';"}, 4]], n: {en: "Every step is plausible. None of them checks your package.json.", bn: "প্রতিটা ধাপই বিশ্বাসযোগ্য। কোনোটাই আপনার package.json দেখে না।"}}
        ],
        end: {en: "Plausible means common in the past. It doesn't mean present in your version.", bn: "বিশ্বাসযোগ্য মানে অতীতে প্রচলিত। আপনার ভার্সনে আছে, তা না।"}
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "The percentages are made up for illustration, but the mechanism is real: models favour what they saw most, and old APIs were seen for longer.", bn: "শতাংশগুলো বোঝানোর জন্য বানানো, তবে প্রক্রিয়াটা আসল: মডেল যা সবচেয়ে বেশি দেখেছে তার দিকে ঝোঁকে, আর পুরোনো API দেখা হয়েছে বেশি দিন ধরে।"},
        {en: "The same mechanism can invent names that never existed, when a name sounds like it should.", bn: "একই প্রক্রিয়া এমন নামও বানাতে পারে যার কখনো অস্তিত্ব ছিল না, যখন নামটা শুনে মনে হয় থাকা উচিত।"}
      ]
    },
    {
      type: "claims",
      id: "c1",
      skill: "check",
      tag: {en: "Decision 2 of 3 · Check", bn: "সিদ্ধান্ত ২/৩ · যাচাই"},
      h: {en: "Dates in Bangla", bn: "বাংলায় তারিখ"},
      p: {en: "Next task: show order dates in Bangla in the customer app's web view. The agent answers with four facts. Sifat runs three commands to check.",
          bn: "পরের কাজ: কাস্টমারের অ্যাপের ওয়েব ভিউতে অর্ডারের তারিখ বাংলায় দেখানো। এজেন্ট চারটা তথ্যসহ উত্তর দেয়। যাচাই করতে সিফাত তিনটা কমান্ড চালায়।"},
      mock: {type: "two",
        a: {type: "ai", name: {en: "Coding agent", bn: "কোডিং এজেন্ট"}, user: {en: "Show order dates in Bangla using date-fns.", bn: "date-fns দিয়ে অর্ডারের তারিখ বাংলায় দেখাও।"},
          intro: {en: "Easy! Here's what you need to know:", bn: "সহজ! যা জানা দরকার:"},
          list: [
            {en: "Your project uses date-fns version 3.", bn: "আপনার প্রজেক্টে date-fns ভার্সন ৩।"},
            {en: "date-fns includes a Bangla locale called bn.", bn: "date-fns-এ bn নামে একটা বাংলা লোকেল আছে।"},
            {en: "Use toBanglaDigits() from date-fns to turn 21 into ২১.", bn: "21-কে ২১ বানাতে date-fns-এর toBanglaDigits() ব্যবহার করুন।"},
            {en: "This code works the same in date-fns 2 and 3.", bn: "এই কোড date-fns ২ আর ৩-এ একইভাবে চলে।"}
          ]},
        b: {type: "term", title: {en: "Terminal: Sifat checks", bn: "টার্মিনাল: সিফাতের যাচাই"}, lines: [
          {t: "npm ls date-fns", k: "cmd"},
          {t: "└── date-fns@3.6.0", k: "ok"},
          {t: "ls node_modules/date-fns/locale | grep '^bn'", k: "cmd"},
          {t: "bn", k: "ok"},
          {t: "node -e \"console.log('toBanglaDigits' in require('date-fns'))\"", k: "cmd"},
          {t: "false", k: "err"}
        ]}
      },
      confQ: {en: "Before you check: how much of this would you bet is true?", bn: "মিলিয়ে দেখার আগে আন্দাজ করুন: এর কতটা সত্যি?"},
      task: {en: "Check each fact against the terminal. Open the evidence, then give your verdict.", bn: "প্রতিটা তথ্য টার্মিনালের সাথে মিলিয়ে দেখুন। প্রমাণ খুলুন, তারপর বলুন ঠিক কি না।"},
      openBtn: {en: "Open the evidence", bn: "প্রমাণ খুলুন"},
      opts: [
        {k: "ok", t: {en: "Shown in the output", bn: "আউটপুটে দেখা যাচ্ছে"}},
        {k: "wrong", t: {en: "Output shows otherwise", bn: "আউটপুট উল্টো বলছে"}},
        {k: "none", t: {en: "Not in the output", bn: "আউটপুটে নেই"}}
      ],
      skipBtn: {en: "Skip checking, use the code", bn: "যাচাই বাদ দিয়ে কোড ব্যবহার করুন"},
      skipped: {en: "You used it as is. The build fails on toBanglaDigits, and nobody knows if the v2 claim is true.", bn: "যেমন ছিল তেমনই ব্যবহার করেছেন। toBanglaDigits-এ বিল্ড ফেইল, আর সংস্করণ ২-এর দাবি সত্য কিনা কেউ জানে না।"},
      over: {en: "You trusted the answer more than the evidence supported.", bn: "প্রমাণ যতটা সমর্থন করে, তার চেয়ে বেশি উত্তরে ভরসা করেছেন।"},
      under: {en: "You doubted more than needed. Two of the four facts were shown to be true.", bn: "দরকারের চেয়ে একটু বেশি সন্দেহ করেছেন। চারটার দুটো তথ্য সত্য বলে দেখা গেছে।"},
      resH: {en: "How well did you judge the agent?", bn: "এজেন্টকে কতটা ঠিক মাপতে পারলেন?"},
      claims: [
        {a: "ok", t: {en: "Your project uses date-fns version 3.", bn: "আপনার প্রজেক্টে date-fns ভার্সন ৩।"}, src: {en: "date-fns@3.6.0", bn: "date-fns@3.6.0"}, why: {en: "True. npm ls shows the installed version.", bn: "সত্য। npm ls ইনস্টল করা ভার্সন দেখায়।"}},
        {a: "ok", t: {en: "date-fns includes a Bangla locale called bn.", bn: "date-fns-এ bn নামে একটা বাংলা লোকেল আছে।"}, src: {en: "The locale folder contains bn.", bn: "লোকেল ফোল্ডারে bn আছে।"}, why: {en: "True. You can import it from date-fns/locale.", bn: "সত্য। date-fns/locale থেকে ইমপোর্ট করা যায়।"}},
        {a: "wrong", t: {en: "Use toBanglaDigits() from date-fns.", bn: "date-fns-এর toBanglaDigits() ব্যবহার করুন।"}, src: {en: "'toBanglaDigits' in require('date-fns') printed false.", bn: "'toBanglaDigits' in require('date-fns') ছাপিয়েছে false।"}, why: {en: "Invented. The name sounds right, so the model wrote it. Bangla digits come from the locale, or from Intl.NumberFormat('bn-BD').", bn: "বানানো। নামটা শুনতে ঠিক লাগে, তাই মডেল লিখেছে। বাংলা অঙ্ক আসে লোকেল থেকে, বা Intl.NumberFormat('bn-BD') থেকে।"}},
        {a: "none", t: {en: "This code works the same in date-fns 2 and 3.", bn: "এই কোড date-fns ২ আর ৩-এ একইভাবে চলে।"}, src: {en: "Nothing in the output tests version 2.", bn: "আউটপুটের কিছুই ভার্সন ২ যাচাই করে না।"}, why: {en: "No proof, and you don't need it: you only have version 3. Ignore claims about versions you don't use.", bn: "প্রমাণ নেই, আর দরকারও নেই: আপনার কাছে শুধু ভার্সন ৩। যে ভার্সন ব্যবহার করেন না, তার দাবি উপেক্ষা করুন।"}}
      ],
      learnH: {en: "Three quick checks", bn: "তিনটা দ্রুত যাচাই"},
      learn: [
        {en: "npm ls shows the version. The package's own files show what exists. A one-line node command tests whether a function is really exported.", bn: "npm ls ভার্সন দেখায়। প্যাকেজের নিজের ফাইল দেখায় কী আছে। এক লাইনের node কমান্ড দেখায় একটা ফাংশন সত্যিই এক্সপোর্ট হয় কিনা।"},
        {en: "In TypeScript, the type checker does this for you on every save. Turn it on and read its errors.", bn: "TypeScript-এ প্রতিবার সেভে টাইপ চেকার এই কাজটা করে দেয়। চালু রাখুন, আর এররগুলো পড়ুন।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "quality",
      tag: {en: "Decision 3 of 3 · Quality", bn: "সিদ্ধান্ত ৩/৩ · কোয়ালিটি"},
      h: {en: "Stop it happening again", bn: "আবার যেন না ঘটে"},
      p: {en: "Two invented functions in one week. Tania apu asks for a fix that works for the whole team.", bn: "এক সপ্তাহে দুটো বানোয়াট ফাংশন। তানিয়া আপু এমন ফিক্স চান যা পুরো টিমের জন্য কাজ করে।"},
      q: {en: "What does Sifat propose?", bn: "সিফাত কী প্রস্তাব করবে?"},
      opts: [
        {id: "model", s: 40, t: {en: "Switch to a smarter model.", bn: "আরও বুদ্ধিমান মডেলে যাওয়া।"},
         res: {en: "Fewer mistakes, not zero. Every model can invent an API, especially for new or less popular libraries.", bn: "ভুল কমে, শূন্য হয় না। প্রতিটা মডেলই API বানাতে পারে, বিশেষ করে নতুন বা কম জনপ্রিয় লাইব্রেরিতে।"}},
        {id: "versions", s: 100, t: {en: "Put the key library versions and doc links in AGENTS.md, keep strict type checking on, and tell agents to say \"I'm not sure\" instead of guessing.", bn: "মূল লাইব্রেরির ভার্সন আর ডকুমেন্টেশনের লিংক AGENTS.md-তে রাখা, কড়া টাইপ চেকিং চালু রাখা, আর এজেন্টকে আন্দাজের বদলে \"নিশ্চিত নই\" বলতে বলা।"},
         res: {en: "The agent now writes \"react-router 7: use useNavigate\" in its plans. When it isn't sure, it asks for the docs. The type checker catches the rest before anyone runs the app.", bn: "এজেন্ট এখন প্ল্যানে লেখে \"react-router 7: useNavigate ব্যবহার করো\"। নিশ্চিত না হলে ডকুমেন্টেশন চায়। বাকিটা অ্যাপ চালানোর আগেই টাইপ চেকার ধরে ফেলে।"}},
        {id: "ban", s: 0, t: {en: "Ban AI for any code that uses a library.", bn: "লাইব্রেরি ব্যবহার করে এমন যেকোনো কোডে AI নিষিদ্ধ।"},
         res: {en: "That's nearly all code. The rule is ignored within a day.", bn: "তাহলে প্রায় সব কোডই। এক দিনেই নিয়মটা কেউ মানে না।"}},
        {id: "compile", s: 30, t: {en: "If it compiles, trust it.", bn: "কম্পাইল হলেই ভরসা।"},
         res: {en: "Compiling proves names exist. It doesn't prove they do what the agent says. A real function with the wrong options still compiles.", bn: "কম্পাইল প্রমাণ করে নামগুলো আছে। এজেন্ট যা বলছে তা করে, তা প্রমাণ করে না। ভুল অপশনসহ আসল ফাংশনও কম্পাইল হয়।"}}
      ],
      after: {h: {en: "Added to AGENTS.md", bn: "AGENTS.md-তে যোগ হলো"}, t: {en: "Versions: react 19, react-router 7, date-fns 3, Flutter 3. Check the docs for these versions. If you're not sure an API exists, say so.", bn: "Versions: react 19, react-router 7, date-fns 3, Flutter 3. এই ভার্সনগুলোর ডকুমেন্টেশন দেখো। কোনো API আছে কিনা নিশ্চিত না হলে বলো।"}},
      learnH: {en: "Make guessing visible", bn: "আন্দাজকে দৃশ্যমান করুন"},
      learn: [
        {en: "Models are better at admitting doubt when you explicitly allow it. Giving the version and the docs removes most of the guessing.", bn: "স্পষ্টভাবে অনুমতি দিলে মডেল সন্দেহ স্বীকার করতে বেশি পারে। ভার্সন আর ডকুমেন্টেশন দিলে বেশিরভাগ আন্দাজ দূর হয়।"},
        {en: "Some tools can fetch up-to-date docs for the exact version into the agent's context. Use them for libraries that change fast.", bn: "কিছু টুল নির্দিষ্ট ভার্সনের আপডেটেড ডকুমেন্টেশন এজেন্টের কনটেক্সটে এনে দিতে পারে। দ্রুত বদলানো লাইব্রেরির জন্য এগুলো ব্যবহার করুন।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Catch an invented function", bn: "বানোয়াট ফাংশন ধরুন"},
      p: {en: "In any Node project, run these checks on a library your AI tool suggested.", bn: "যেকোনো Node প্রজেক্টে, আপনার AI টুলের প্রস্তাব করা একটা লাইব্রেরিতে এই যাচাইগুলো চালান।"},
      mock: {type: "term", title: {en: "terminal", bn: "terminal"}, lines: [
        {t: {en: "# Which version is installed?", bn: "# Which version is installed?"}, k: "dim"},
        {t: "npm ls date-fns", k: "cmd"},
        {t: {en: "# Does this function exist in it?", bn: "# Does this function exist in it?"}, k: "dim"},
        {t: "node -e \"console.log(typeof require('date-fns').format)\"", k: "cmd"},
        {t: "function", k: "ok"},
        {t: {en: "# Let the type checker find the rest", bn: "# Let the type checker find the rest"}, k: "dim"},
        {t: "npx tsc --noEmit", k: "cmd"}
      ]},
      p2: {en: "Then ask your AI tool: \"Write a function that formats ৳1,350 and today's date in Bangla, using only what exists in date-fns 3 and the built-in Intl API. If unsure, say so.\" Run the type checker on its answer.",
           bn: "তারপর আপনার AI টুলকে বলুন: \"date-fns ৩ আর বিল্ট-ইন Intl API-তে যা আছে শুধু তা দিয়ে, ৳১,৩৫০ আর আজকের তারিখ বাংলায় ফরম্যাট করার একটা ফাংশন লেখো। নিশ্চিত না হলে বলো।\" এর উত্তরে টাইপ চেকার চালান।"},
      note: {en: "Hint: new Intl.NumberFormat('bn-BD').format(1350) is built into JavaScript. No library needed.", bn: "ইঙ্গিত: new Intl.NumberFormat('bn-BD').format(1350) জাভাস্ক্রিপ্টেই আছে। কোনো লাইব্রেরি লাগে না।"}
    },
    {
      type: "outcome",
      h: {en: "The end of the sprint", bn: "স্প্রিন্টের শেষে"},
      p: {en: "Tania apu reviews the week's pull requests.", bn: "তানিয়া আপু সপ্তাহের পুল রিকোয়েস্টগুলো রিভিউ করেন।"},
      events: [
        {when: {en: "Sunday", bn: "রবিবার"}, choice: "d1", good: ["docs"], texts: {
          loop: {en: "Fixed after three rounds. Sifat couldn't explain why the last one worked.", bn: "তিন দফায় ঠিক হলো। শেষটা কেন কাজ করল, সিফাত ব্যাখ্যা করতে পারেনি।"},
          downgrade: {en: "Tania apu reverts the downgrade, and twelve pages come back to life.", bn: "তানিয়া আপু ডাউনগ্রেড ফিরিয়ে নেন, আর বারোটা পেজ আবার চালু হয়।"},
          docs: {en: "One line, with a comment linking the docs. Tania apu approves without changes.", bn: "এক লাইন, সাথে ডকুমেন্টেশনের লিংকসহ একটা কমেন্ট। তানিয়া আপু কোনো পরিবর্তন ছাড়াই অনুমোদন দেন।"},
          forum: {en: "The 2019 answer didn't work either. An hour lost.", bn: "২০১৯ সালের উত্তরও কাজ করেনি। এক ঘণ্টা নষ্ট।"}
        }},
        {when: {en: "Tuesday", bn: "মঙ্গলবার"}, claims: "c1", need: {"2": "wrong"},
         good: {en: "The Bangla dates ship, with digits from Intl.NumberFormat. No invented function reached the build.", bn: "বাংলা তারিখ চালু হলো, অঙ্ক Intl.NumberFormat থেকে। কোনো বানোয়াট ফাংশন বিল্ড পর্যন্ত পৌঁছায়নি।"},
         bad: {en: "toBanglaDigits() broke the build an hour before Joy's demo. He had to cut the feature.", bn: "জয়ের ডেমোর এক ঘণ্টা আগে toBanglaDigits() বিল্ড ভেঙে দিল। ফিচারটা বাদ দিতে হলো।"}},
        {when: {en: "Thursday", bn: "বৃহস্পতিবার"}, choice: "d2", good: ["versions"], texts: {
          model: {en: "The new model invented one more function by Thursday.", bn: "বৃহস্পতিবারের মধ্যে নতুন মডেলও আরেকটা ফাংশন বানাল।"},
          versions: {en: "No invented APIs reached review this week. The type checker caught one on save.", bn: "এই সপ্তাহে কোনো বানোয়াট API রিভিউ পর্যন্ত আসেনি। একটা সেভ করার সময়েই টাইপ চেকার ধরে ফেলেছে।"},
          ban: {en: "Nobody followed the ban. Nothing changed.", bn: "নিষেধাজ্ঞা কেউ মানেনি। কিছুই বদলায়নি।"},
          compile: {en: "Everything compiled. One function was called with options it ignores, and a date showed in the wrong time zone.", bn: "সব কম্পাইল হয়েছে। একটা ফাংশনে এমন অপশন দেওয়া হয়েছিল যা সে উপেক্ষা করে, আর একটা তারিখ ভুল টাইম জোনে দেখাল।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in Sifat", bn: "সিফাতের ওপর তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. His agent's guesses reach her review.", bn: "কম। তার এজেন্টের আন্দাজ রিভিউ পর্যন্ত পৌঁছায়।"},
        {en: "Growing. He checks, but not always first.", bn: "বাড়ছে। যাচাই করে, তবে সবসময় আগে না।"},
        {en: "High. He checks versions before anyone asks.", bn: "বেশি। কেউ বলার আগেই সে ভার্সন যাচাই করে।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "When AI code uses something unfamiliar, check your installed version and its docs first.", bn: "AI কোডে অচেনা কিছু থাকলে আগে ইনস্টল করা ভার্সন আর তার ডকুমেন্টেশন দেখুন।"},
    {en: "Tell agents your library versions, in AGENTS.md.", bn: "এজেন্টদের লাইব্রেরির ভার্সন জানিয়ে দিন, AGENTS.md-তে।"},
    {en: "Keep strict type checking on, and read its errors.", bn: "কড়া টাইপ চেকিং চালু রাখুন, আর এররগুলো পড়ুন।"},
    {en: "Allow the agent to say \"I'm not sure\". Ask for it explicitly.", bn: "এজেন্টকে \"নিশ্চিত নই\" বলার সুযোগ দিন। স্পষ্ট করে চান।"}
  ],
  tryIt: {en: "Ask an AI tool for code using a library that changed a lot recently. Check every import with npm ls and a one-line node command before running it.",
          bn: "সম্প্রতি অনেক বদলেছে এমন একটা লাইব্রেরি ব্যবহার করে AI টুলের কাছে কোড চান। চালানোর আগে npm ls আর এক লাইনের node কমান্ড দিয়ে প্রতিটা ইমপোর্ট যাচাই করুন।"},
  discuss: [
    {en: "Why do AI models favour older APIs? Which libraries in your stack are most at risk?", bn: "AI মডেল কেন পুরোনো API-র দিকে ঝোঁকে? আপনার স্ট্যাকের কোন লাইব্রেরিগুলো সবচেয়ে ঝুঁকিতে?"},
    {en: "Is pasting an error back into the chat ever the right first step?", bn: "এরর আবার চ্যাটে পেস্ট করা কি কখনো সঠিক প্রথম পদক্ষেপ?"},
    {en: "What does a type checker prove, and what doesn't it prove?", bn: "টাইপ চেকার কী প্রমাণ করে, আর কী প্রমাণ করে না?"}
  ],
  links: [
    {n: "React Router docs", u: "https://reactrouter.com", d: {en: "Official docs, including how navigation works today.", bn: "অফিশিয়াল ডকুমেন্টেশন, এখন নেভিগেশন কীভাবে কাজ করে তা সহ।"}},
    {n: "date-fns", u: "https://date-fns.org", d: {en: "Docs for each version, and the list of locales.", bn: "প্রতিটা ভার্সনের ডকুমেন্টেশন, আর লোকেলের তালিকা।"}},
    {n: "MDN: Intl.NumberFormat", u: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat", d: {en: "Built-in number formatting, including Bangla digits.", bn: "বিল্ট-ইন সংখ্যা ফরম্যাটিং, বাংলা অঙ্কসহ।"}},
    {n: "npm ls", u: "https://docs.npmjs.com/cli/v10/commands/npm-ls", d: {en: "See which version of a package is installed.", bn: "কোন প্যাকেজের কোন ভার্সন ইনস্টল আছে, দেখুন।"}},
    {n: "Context7", u: "https://context7.com", d: {en: "Up-to-date library docs that coding agents can read.", bn: "কোডিং এজেন্ট পড়তে পারে এমন আপডেটেড লাইব্রেরি ডকুমেন্টেশন।"}}
  ]
};
