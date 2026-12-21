/* Chapter 3.10: One API, two apps. Part 3, Build with control, section "Spec first".
   Sifat's internship at Pasher Dokan, a made-up Dhaka startup.
   Code stays in English in both languages. Edit the words freely; keep the structure. */
TBYT.chapters[310] = {
  n: 310,
  title: {en: "One API, two apps", bn: "এক API, দুই অ্যাপ"},
  mins: 20,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 6 of the internship, Sunday 10:00 am", bn: "ইন্টার্নশিপের ৬ষ্ঠ সপ্তাহ, রবিবার সকাল ১০টা"},
      h: {en: "Same data, two screens, one Friday", bn: "একই ডেটা, দুটো স্ক্রিন, একটা শুক্রবার"},
      p: {en: "Sifat is a final-year CSE student interning at Pasher Dokan, a small startup that builds ordering for neighbourhood grocery shops. Shop staff use a React dashboard. Customers use a Flutter app. Both talk to one Node API.",
          bn: "সিফাত সিএসই-র শেষ বর্ষের ছাত্র, পাশের দোকান নামের একটা ছোট স্টার্টআপে ইন্টার্ন করছে। তারা পাড়ার মুদি দোকানগুলোর জন্য অনলাইন অর্ডারের সিস্টেম বানায়। দোকানের কর্মীরা ব্যবহার করেন একটা React ড্যাশবোর্ড, কাস্টমাররা একটা Flutter অ্যাপ। দুটোই একটা Node API-র সাথে কথা বলে।"},
      side: {type: "phone", app: "wa", name: {en: "Pasher Dokan dev team", bn: "পাশের দোকান ডেভ টিম"}, msgs: [
        {t: {en: "Tania: Karim bhai wants order history. Staff see it on the dashboard, customers in the app. Same data. Demo is Friday.", bn: "তানিয়া: করিম ভাই অর্ডার হিস্ট্রি চান। কর্মীরা দেখবেন ড্যাশবোর্ডে, কাস্টমাররা অ্যাপে। একই ডেটা। ডেমো শুক্রবার।"}, time: "09:52"},
        {t: {en: "Joy: Easy. I'll have the agent build the web side today and we copy it to Flutter tomorrow 🚀", bn: "জয়: সহজ। আজ এজেন্টকে দিয়ে ওয়েবের দিকটা বানিয়ে ফেলি, কাল Flutter-এ কপি করে দেব 🚀"}, time: "09:54"},
        {t: {en: "Tania: Remember last month. Sifat, what do you suggest?", bn: "তানিয়া: গত মাসের কথা মনে আছে তো। সিফাত, তুমি কী বলো?"}, time: "09:55", me: false}
      ]},
      p2: {en: "Last month the dashboard showed an order as ৳1,240 while the app showed ৳12.40. One side stored taka, the other poisha. Nobody noticed for three days.",
           bn: "গত মাসে একটা অর্ডার ড্যাশবোর্ডে দেখাচ্ছিল ৳১,২৪০, আর অ্যাপে ৳১২.৪০। এক দিকে টাকা রাখা হচ্ছিল, অন্য দিকে পয়সা। তিন দিন কেউ খেয়াল করেনি।"},
      mock: {type: "term", title: {en: "pasher-dokan", bn: "pasher-dokan"}, lines: [
        {t: "ls", k: "cmd"},
        {t: "api/   web/   app/   README.md   AGENTS.md"},
        {t: {en: "# api: Node + Express   web: React + Vite   app: Flutter", bn: "# api: Node + Express   web: React + Vite   app: Flutter"}, k: "dim"}
      ]},
      p3: {en: "Two apps reading one API can drift apart in a hundred small ways. Sifat has five days.",
           bn: "একই API থেকে ডেটা নেওয়া দুটো অ্যাপ শত ছোটখাটো কারণে একটা আরেকটার সাথে না মিলতে পারে। সিফাতের হাতে পাঁচ দিন।"},
      note: {en: "You will make 4 decisions. Code stays in English in both languages.", bn: "আপনি ৪টি সিদ্ধান্ত নেবেন। দুই ভাষাতেই কোড ইংরেজিতে থাকবে।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "spec",
      tag: {en: "Decision 1 of 4 · Spec", bn: "সিদ্ধান্ত ১/৪ · স্পেক"},
      h: {en: "How do you build it?", bn: "কীভাবে বানাবেন?"},
      p: {en: "Everyone has a free coding agent. Speed isn't the problem. Keeping three codebases in agreement is.",
          bn: "সবার কাছেই ফ্রি কোডিং এজেন্ট আছে। গতি সমস্যা না। সমস্যা হলো তিনটা কোডবেসকে একমত রাখা।"},
      q: {en: "What does Sifat suggest?", bn: "সিফাত কী প্রস্তাব করবে?"},
      opts: [
        {id: "webfirst", s: 20, t: {en: "Let the agent build the web feature with whatever API it likes, then copy it to Flutter.", bn: "এজেন্ট নিজের পছন্দমতো API দিয়ে ওয়েবের ফিচার বানাক, পরে Flutter-এ কপি করা হবে।"},
         res: {en: "Monday looks great. On Tuesday the Flutter copy guesses field names from React code. createdAt is a string on the web and a number in the app, and the agent \"fixes\" it differently in each.",
               bn: "সোমবার দারুণ যায়। মঙ্গলবার Flutter-এর কপি React কোড দেখে ফিল্ডের নাম আন্দাজ করে। ওয়েবে createdAt স্ট্রিং, অ্যাপে নম্বর, আর এজেন্ট দুই জায়গায় দুইভাবে \"ঠিক\" করে।"}},
        {id: "twoback", s: 0, t: {en: "Give each app its own endpoints, shaped for that app.", bn: "প্রতিটা অ্যাপের জন্য আলাদা, সেই অ্যাপের মাপমতো এন্ডপয়েন্ট বানান।"},
         res: {en: "Two sets of endpoints, two sets of bugs, and every rule, like how a total is rounded, is written twice. By Thursday the two screens disagree about Karim bhai's sales.",
               bn: "দুই সেট এন্ডপয়েন্ট, দুই সেট বাগ, আর প্রতিটা নিয়ম, যেমন মোট টাকা কীভাবে রাউন্ড হবে, দুবার লেখা। বৃহস্পতিবারের মধ্যে করিম ভাইয়ের বিক্রি নিয়ে দুই স্ক্রিন দুই কথা বলে।"}},
        {id: "apifirst", s: 50, t: {en: "Build the API first and write the docs after the demo.", bn: "আগে API বানান, ডকুমেন্টেশন ডেমোর পরে।"},
         res: {en: "The apps wait until Tuesday for the API. The docs never get written, so the Flutter side reads Node code to guess what comes back.",
               bn: "API-র জন্য অ্যাপগুলো মঙ্গলবার পর্যন্ত বসে থাকে। ডকুমেন্টেশন আর লেখা হয় না, তাই Flutter-এর দিক Node কোড পড়ে আন্দাজ করে কী ফেরত আসবে।"}},
        {id: "contract", s: 100, t: {en: "Write the contract first in openapi.yaml, review it with Tania apu, run a mock server, and generate typed clients for both apps.", bn: "আগে openapi.yaml-এ কন্ট্রাক্ট লিখুন, তানিয়া আপুর সাথে রিভিউ করুন, একটা মক সার্ভার চালান, আর দুই অ্যাপের জন্য টাইপ করা ক্লায়েন্ট জেনারেট করুন।"},
         res: {en: "Sunday afternoon goes into one 60-line file. From Monday, the API, web and app work in parallel against the mock. Any change to the contract shows up as a build error in both apps the same day.",
               bn: "রবিবার বিকেল যায় ৬০ লাইনের একটা ফাইলে। সোমবার থেকে API, ওয়েব আর অ্যাপ মক সার্ভারের সাথে একসাথে কাজ করে। কন্ট্রাক্টে কোনো পরিবর্তন হলে সেদিনই দুই অ্যাপে বিল্ড এরর হয়ে ধরা পড়ে।"}}
      ],
      after: {h: {en: "Sifat's message", bn: "সিফাতের মেসেজ"}, t: {en: "\"Let's spend this afternoon on openapi.yaml. After that the agents can go fast, because they'll all build against the same file.\"", bn: "\"আজ বিকেলটা openapi.yaml-এ দিই। তারপর এজেন্টরা দ্রুত চলতে পারবে, কারণ সবাই একই ফাইল ধরে বানাবে।\""}},
      learnH: {en: "Why contract first", bn: "কেন আগে কন্ট্রাক্ট"},
      learn: [
        {en: "An API contract (OpenAPI) describes every request and response in one file. The server, the web app and the mobile app all follow it, so it's the single source of truth.", bn: "API কন্ট্রাক্ট (OpenAPI) একটা ফাইলে প্রতিটা রিকোয়েস্ট আর উত্তর বর্ণনা করে। সার্ভার, ওয়েব অ্যাপ আর মোবাইল অ্যাপ সবাই এটা মানে, তাই এটাই সিঙ্গেল সোর্স অফ ট্রুথ।"},
        {en: "With AI agents this matters more, not less. An agent left alone invents its own shapes, and two agents invent two.", bn: "AI এজেন্টের যুগে এটা আরও বেশি জরুরি। একা ছেড়ে দিলে এজেন্ট নিজের মতো স্ট্রাকচার বানায়, আর দুটো এজেন্ট বানায় দুটো।"}
      ]
    },
    {
      type: "hood",
      anim: "contract",
      tag: {en: "How it works", bn: "কীভাবে কাজ করে"},
      h: {en: "One change, two apps", bn: "একটা পরিবর্তন, দুই অ্যাপ"},
      p: {en: "Change the contract and watch both apps. Then switch to hand-written models, the way most teams start, and do it again.",
          bn: "কন্ট্রাক্ট বদলান আর দুই অ্যাপের দিকে তাকান। তারপর হাতে লেখা মডেলে যান, যেভাবে বেশিরভাগ টিম শুরু করে, আর আবার করুন।"},
      w: {
        modeGen: {en: "Generated clients", bn: "জেনারেট করা ক্লায়েন্ট"},
        modeHand: {en: "Hand-written models", bn: "হাতে লেখা মডেল"},
        ren: {en: "Rename total → totalPoisha", bn: "total → totalPoisha নাম বদলান"},
        st: {en: "Add status out_for_delivery", bn: "out_for_delivery স্ট্যাটাস যোগ করুন"},
        fix: {en: "Regenerate clients and update both apps", bn: "ক্লায়েন্ট আবার জেনারেট করে দুই অ্যাপ আপডেট করুন"},
        reset: {en: "Start again", bn: "আবার শুরু"},
        mockH: {en: "Mock server, answering from the contract", bn: "মক সার্ভার, কন্ট্রাক্ট দেখে উত্তর দিচ্ছে"},
        webH: {en: "Shop dashboard", bn: "দোকানের ড্যাশবোর্ড"},
        appH: {en: "Customer app", bn: "কাস্টমারের অ্যাপ"},
        orderL: {en: "Order", bn: "অর্ডার"},
        oldBuild: {en: "Build failed. Customers still have yesterday's working version.", bn: "বিল্ড ফেইল। কাস্টমারদের কাছে গতকালের চালু ভার্সনই আছে।"},
        buildOk: {en: "✓ build passed", bn: "✓ বিল্ড পাস"},
        buildWrong: {en: "✓ build passed, but the screen is wrong", bn: "✓ বিল্ড পাস, কিন্তু স্ক্রিনে ভুল দেখাচ্ছে"},
        errWebRen: "TS2339: Property 'total' does not exist on type 'Order'. (OrderHistory.tsx:41)",
        errAppRen: "Error: The getter 'total' isn't defined for the type 'Order'. (order_tile.dart:27)",
        errWebSt: "TS2741: Property 'out_for_delivery' is missing in type '{ placed: string; packed: string; delivered: string; }' but required in type 'Record<OrderStatus, string>'.",
        errAppSt: "Error: The type 'OrderStatus' is not exhaustively matched by the switch cases since it doesn't match 'OrderStatus.outForDelivery'.",
        status: {
          placed: {en: "Placed", bn: "অর্ডার হয়েছে"},
          packed: {en: "Packed", bn: "প্যাক হয়েছে"},
          out_for_delivery: {en: "Out for delivery", bn: "ডেলিভারিতে বেরিয়েছে"},
          delivered: {en: "Delivered", bn: "পৌঁছে গেছে"},
          unknown: {en: "Unknown", bn: "অজানা"}
        },
        noteBase: {en: "Both apps show the same order because both are built from the same contract.", bn: "দুই অ্যাপ একই অর্ডার দেখাচ্ছে, কারণ দুটোই একই কন্ট্রাক্ট থেকে বানানো।"},
        noteRed: {en: "Both builds fail at once, before any customer sees a wrong price. Each error names the exact line to fix.", bn: "দুই বিল্ড একসাথে ফেইল, কোনো কাস্টমার ভুল দাম দেখার আগেই। প্রতিটা এরর বলে দিচ্ছে ঠিক কোন লাইন ঠিক করতে হবে।"},
        noteWrong: {en: "Both apps still build. The dashboard shows ৳NaN, the phone shows ৳0, the status is \"Unknown\", and nothing warned you.", bn: "দুই অ্যাপই বিল্ড হচ্ছে। ড্যাশবোর্ডে ৳NaN, ফোনে ৳০, স্ট্যাটাস \"অজানা\", আর কিছুই আপনাকে সতর্ক করেনি।"},
        noteFixed: {en: "Both apps match the contract again, and the change took one regenerate, not a week of bug reports.", bn: "দুই অ্যাপ আবার কন্ট্রাক্টের সাথে মিলে গেছে, আর এর জন্য লেগেছে একবার জেনারেট করা, এক সপ্তাহের বাগ রিপোর্ট না।"}
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Generated clients turn a contract change into a compile error in both apps. A loud failure today beats a silent wrong price next week.", bn: "জেনারেট করা ক্লায়েন্ট কন্ট্রাক্টের পরিবর্তনকে দুই অ্যাপেই কম্পাইল এররে রূপ দেয়। সামনের সপ্তাহে চুপচাপ ভুল দাম দেখানোর চেয়ে আজই জোরে ফেইল করা অনেক ভালো।"},
        {en: "A mock server answers from the contract, so the apps can be built before the real API exists.", bn: "মক সার্ভার কন্ট্রাক্ট দেখে উত্তর দেয়, তাই আসল API তৈরির আগেই অ্যাপ বানানো যায়।"},
        {en: "Money is an integer in the smallest unit (poisha), never a decimal in taka. That one rule ends last month's bug.", bn: "টাকা সবসময় সবচেয়ে ছোট এককে (পয়সায়) integer হিসেবে রাখুন, টাকায় দশমিক দিয়ে কখনো না। এই এক নিয়মেই গত মাসের বাগ শেষ।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "spec",
      tag: {en: "Decision 2 of 4 · Spec", bn: "সিদ্ধান্ত ২/৪ · স্পেক"},
      h: {en: "Review the contract before anyone codes", bn: "কোড লেখার আগে কন্ট্রাক্ট রিভিউ করুন"},
      p: {en: "Sifat asked the agent for a first draft of openapi.yaml. Fixing a line here costs a minute. Fixing it after both apps are built costs days. Tap each line you would flag.",
          bn: "সিফাত এজেন্টকে দিয়ে openapi.yaml-এর প্রথম ড্রাফট বানিয়েছে। এখন একটা লাইন ঠিক করতে লাগে এক মিনিট। দুই অ্যাপ বানানো হয়ে গেলে লাগবে কয়েক দিন। যে লাইনগুলোতে ফ্ল্যাগ দেবেন, সেগুলোতে ট্যাপ করুন।"},
      mock: {type: "code", file: {en: "openapi.yaml (agent's draft)", bn: "openapi.yaml (এজেন্টের ড্রাফট)"}, start: 12, lines: [
        "paths:",
        "  /shops/{shopId}/orders:",
        "    get:",
        "      parameters: [shopId, page, limit]",
        "  /orders:",
        "    post:",
        "      requestBody: { $ref: CreateOrder }",
        "      responses: { '201': { $ref: Order } }",
        "components:",
        "  schemas:",
        "    CreateOrder:",
        "      items: [{ productId: integer, quantity: { type: integer, minimum: 1 } }]",
        "      bkashPin: { type: string }",
        "    Order:",
        "      price: { type: number }      # taka, e.g. 12.5",
        "      status: { type: string }",
        "      createdAt: { type: string }  # e.g. 21/12/26"
      ]},
      on: {en: "Flag", bn: "চিহ্ন"}, off: {en: "Fine", bn: "ঠিক আছে"}, onIcon: "⚑", offIcon: "✓",
      doneBtn: {en: "Send the review", bn: "রিভিউ পাঠান"},
      resH: {en: "Your review, compared with Tania apu's", bn: "আপনার রিভিউ, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "price: { type: number }  # taka, e.g. 12.5", bn: "price: { type: number }  # taka, e.g. 12.5"}, why: {en: "Decimal money invites rounding errors and last month's taka-or-poisha bug. Use pricePoisha: integer.", bn: "দশমিকে টাকা রাখলে রাউন্ডিংয়ের ভুল হয়, আর গত মাসের টাকা-না-পয়সা বাগ ফিরে আসে। pricePoisha: integer ব্যবহার করুন।"}},
        {k: "yes", t: {en: "status: { type: string }", bn: "status: { type: string }"}, why: {en: "Free text. One app will send \"Delivered\" and the other \"delivered\". Use an enum so both apps know every possible value.", bn: "খোলা লেখা। এক অ্যাপ পাঠাবে \"Delivered\", অন্যটা \"delivered\"। enum ব্যবহার করুন, যাতে দুই অ্যাপই সম্ভাব্য সব মান জানে।"}},
        {k: "yes", t: {en: "bkashPin: { type: string }", bn: "bkashPin: { type: string }"}, why: {en: "Never collect a customer's bKash PIN. Payment happens in bKash's own checkout. A PIN in your API is a leak waiting to happen.", bn: "কাস্টমারের বিকাশ পিন কখনো নেবেন না। পেমেন্ট হয় বিকাশের নিজস্ব চেকআউটে। আপনার API-তে পিন মানে একদিন না একদিন ফাঁস হবেই।"}},
        {k: "yes", t: {en: "createdAt: { type: string }  # e.g. 21/12/26", bn: "createdAt: { type: string }  # e.g. 21/12/26"}, why: {en: "Is that 21 December 2026 or something else? Use format: date-time (ISO 8601, with a time zone).", bn: "এটা কি ২১ ডিসেম্বর ২০২৬, নাকি অন্য কিছু? format: date-time (ISO 8601, টাইম জোনসহ) ব্যবহার করুন।"}},
        {k: "no", t: {en: "GET /shops/{shopId}/orders with page and limit", bn: "GET /shops/{shopId}/orders, page আর limit সহ"}, why: {en: "Fine. Order history grows, so paging from day one is right.", bn: "ঠিক আছে। অর্ডার হিস্ট্রি বাড়তেই থাকে, তাই প্রথম দিন থেকেই পেজিং ঠিক।"}},
        {k: "no", t: {en: "POST /orders returns 201 with the new Order", bn: "POST /orders নতুন Order সহ 201 ফেরত দেয়"}, why: {en: "Fine. 201 Created is the right answer for a new order.", bn: "ঠিক আছে। নতুন অর্ডারের জন্য 201 Created-ই সঠিক উত্তর।"}},
        {k: "no", t: {en: "quantity: { type: integer, minimum: 1 }", bn: "quantity: { type: integer, minimum: 1 }"}, why: {en: "Fine. Nobody orders half a packet or zero items.", bn: "ঠিক আছে। কেউ আধা প্যাকেট বা শূন্য পিস অর্ডার করে না।"}}
      ],
      good: {en: "You caught all four problems and left the good lines alone. Tania apu approves the contract in one round.", bn: "চারটা সমস্যাই ধরেছেন, আর ঠিক লাইনগুলোতে হাত দেননি। তানিয়া আপু প্রথমবারেই কন্ট্রাক্ট অ্যাপ্রুভ করে দেন।"},
      miss: {en: "Some problems got through. Each one will now be built into the API and both apps.", bn: "কিছু সমস্যা চোখ এড়িয়ে গেছে। এগুলো এখন API আর দুই অ্যাপেই ঢুকে বসবে।"},
      over: {en: "You flagged lines that were fine. Careful reviews are good, but every flag costs someone time.", bn: "ঠিক লাইনেও ফ্ল্যাগ দিয়েছেন। মন দিয়ে রিভিউ করা ভালো, কিন্তু প্রত্যেকটা ফ্ল্যাগ কারো না কারো সময় নেয়।"},
      learnH: {en: "Reviewing a contract", bn: "কন্ট্রাক্ট রিভিউ করা"},
      learn: [
        {en: "Ask four questions of every field: what type, what unit, what values are allowed, and should we even have it?", bn: "প্রতিটা ফিল্ডকে চারটি প্রশ্ন করুন: কোন টাইপ, কোন ইউনিট, কোন কোন ভ্যালু চলবে, আর এই ফিল্ডটা আদৌ থাকা উচিত কি না?"},
        {en: "A free linter catches some of this for you: npx @redocly/cli lint openapi.yaml. It won't catch the bKash PIN. That needs a human.", bn: "একটা ফ্রি লিন্টার এর কিছু অংশ ধরে দেয়: npx @redocly/cli lint openapi.yaml। কিন্তু বিকাশ পিন ধরবে না। সেটা মানুষের কাজ।"}
      ]
    },
    {
      type: "claims",
      id: "c1",
      skill: "quality",
      tag: {en: "Decision 3 of 4 · Quality", bn: "সিদ্ধান্ত ৩/৪ · কোয়ালিটি"},
      h: {en: "\"Done! ✅\"", bn: "\"হয়ে গেছে! ✅\""},
      p: {en: "Thursday, 6 pm. Joy asked the agent to implement order history across the API, web and app. It replies in a confident list. The terminal shows what actually ran.",
          bn: "বৃহস্পতিবার সন্ধ্যা ৬টা। জয় এজেন্টকে বলেছিল API, ওয়েব আর অ্যাপ জুড়ে অর্ডার হিস্ট্রি বানাতে। এজেন্ট বেশ কনফিডেন্ট একটা লিস্ট দিয়ে উত্তর দিল। কী আসলে চলেছে, তা দেখাচ্ছে টার্মিনাল।"},
      mock: {type: "two",
        a: {type: "ai", name: {en: "Coding agent", bn: "কোডিং এজেন্ট"}, user: {en: "Implement order history in api, web and app from openapi.yaml.", bn: "openapi.yaml থেকে api, web আর app-এ অর্ডার হিস্ট্রি বানাও।"},
          intro: {en: "Done! ✅ Order history is complete:", bn: "হয়ে গেছে! ✅ অর্ডার হিস্ট্রি সম্পূর্ণ:"},
          list: [
            {en: "All 42 API tests pass.", bn: "API-র ৪২টি টেস্টই পাস করেছে।"},
            {en: "The Flutter client is regenerated from the new contract.", bn: "নতুন কন্ট্রাক্ট থেকে Flutter ক্লায়েন্ট আবার জেনারেট করা হয়েছে।"},
            {en: "The React dashboard builds with 0 errors.", bn: "React ড্যাশবোর্ড ০টি এররে বিল্ড হয়।"},
            {en: "A contract test confirms the API matches openapi.yaml.", bn: "একটা কন্ট্রাক্ট টেস্ট নিশ্চিত করেছে যে API openapi.yaml-এর সাথে মেলে।"},
            {en: "I also added a bKash refund endpoint, fully tested.", bn: "সাথে একটা বিকাশ রিফান্ড এন্ডপয়েন্টও যোগ করেছি, পুরোপুরি টেস্ট করা।"}
          ]},
        b: {type: "term", title: {en: "Terminal: what actually ran", bn: "টার্মিনাল: আসলে যা চলেছে"}, lines: [
          {t: "npm test --workspace api", k: "cmd"},
          {t: "Tests:  42 passed, 42 total", k: "ok"},
          {t: "npm run build --workspace web", k: "cmd"},
          {t: "✓ built in 3.1s", k: "ok"},
          {t: "git status --short", k: "cmd"},
          {t: " M openapi.yaml"},
          {t: " M api/src/routes/orders.ts"},
          {t: " M web/src/api/models/Order.ts"},
          {t: " M web/src/pages/OrderHistory.tsx"},
          {t: "?? api/src/routes/refunds.ts", k: "warn"}
        ]}
      },
      confQ: {en: "Before you check: how much of this would you bet is true?", bn: "মিলিয়ে দেখার আগে আন্দাজ করুন: এর কতটা সত্যি?"},
      task: {en: "Check each claim against the terminal output. Open the evidence, then give your verdict.", bn: "প্রতিটা দাবি টার্মিনালের আউটপুটের সাথে মিলিয়ে দেখুন। প্রমাণ খুলুন, তারপর বলুন ঠিক কি না।"},
      openBtn: {en: "Open the evidence", bn: "প্রমাণ খুলুন"},
      opts: [
        {k: "ok", t: {en: "Shown in the output", bn: "আউটপুটে দেখা যাচ্ছে"}},
        {k: "wrong", t: {en: "Output shows otherwise", bn: "আউটপুট উল্টো বলছে"}},
        {k: "none", t: {en: "Not in the output", bn: "আউটপুটে নেই"}}
      ],
      skipBtn: {en: "Skip checking, merge it", bn: "যাচাই বাদ দিয়ে মার্জ করুন"},
      skipped: {en: "You merged on the agent's word. Three of its five claims had no proof, and one was false.", bn: "এজেন্টের কথায় মার্জ করে দিয়েছেন। পাঁচটি দাবির তিনটার কোনো প্রমাণ ছিল না, আর একটা ছিল মিথ্যা।"},
      over: {en: "You trusted the summary more than the evidence. Agents report what they meant to do, not always what happened.", bn: "প্রমাণের চেয়ে সামারিতে বেশি ভরসা করেছেন। এজেন্ট জানায় সে কী করতে চেয়েছিল, সবসময় আসলে কী হয়েছে তা না।"},
      under: {en: "You were more doubtful than needed. Good, as long as you read the output instead of redoing the work.", bn: "দরকারের চেয়ে একটু বেশি সন্দেহ করেছেন। ভালো, যদি কাজ আবার না করে আউটপুট পড়েন।"},
      resH: {en: "How well did you judge the agent?", bn: "এজেন্টকে কতটা ঠিক মাপতে পারলেন?"},
      claims: [
        {a: "ok", t: {en: "All 42 API tests pass.", bn: "API-র ৪২টি টেস্টই পাস করেছে।"}, src: {en: "Tests:  42 passed, 42 total", bn: "Tests:  42 passed, 42 total"}, why: {en: "True. The output shows it.", bn: "সত্য। আউটপুটে দেখা যাচ্ছে।"}},
        {a: "wrong", t: {en: "The Flutter client is regenerated from the new contract.", bn: "নতুন কন্ট্রাক্ট থেকে Flutter ক্লায়েন্ট আবার জেনারেট করা হয়েছে।"}, src: {en: "git status lists no file under app/.", bn: "git status-এ app/-এর ভেতরের কোনো ফাইল নেই।"}, why: {en: "False. Nothing under app/ changed. The Flutter app still has last week's client.", bn: "মিথ্যা। app/-এর ভেতরে কিছুই বদলায়নি। Flutter অ্যাপে এখনো গত সপ্তাহের ক্লায়েন্ট।"}},
        {a: "ok", t: {en: "The React dashboard builds with 0 errors.", bn: "React ড্যাশবোর্ড ০টি এররে বিল্ড হয়।"}, src: {en: "✓ built in 3.1s", bn: "✓ built in 3.1s"}, why: {en: "True. It built. That says nothing yet about whether the screen is right.", bn: "সত্য। বিল্ড হয়েছে। তবে স্ক্রিন ঠিক দেখাচ্ছে কিনা, তা এখনো জানা নেই।"}},
        {a: "none", t: {en: "A contract test confirms the API matches openapi.yaml.", bn: "একটা কন্ট্রাক্ট টেস্ট নিশ্চিত করেছে যে API openapi.yaml-এর সাথে মেলে।"}, src: {en: "No contract test command appears in the output.", bn: "আউটপুটে কোনো কন্ট্রাক্ট টেস্টের কমান্ড নেই।"}, why: {en: "No proof. If it didn't run where you can see it, treat it as not done.", bn: "প্রমাণ নেই। যা আপনার চোখের সামনে রান হয়নি, সেটা হয়নি বলেই ধরে নিন।"}},
        {a: "none", t: {en: "I also added a bKash refund endpoint, fully tested.", bn: "সাথে একটা বিকাশ রিফান্ড এন্ডপয়েন্টও যোগ করেছি, পুরোপুরি টেস্ট করা।"}, src: {en: "?? api/src/routes/refunds.ts is new and untracked. No test for it ran.", bn: "?? api/src/routes/refunds.ts নতুন, Git-এ যোগ হয়নি। এর কোনো টেস্ট চলেনি।"}, why: {en: "The file exists, but \"fully tested\" has no proof, and nobody asked for refunds. Code that moves money and wasn't requested is a red flag.", bn: "ফাইলটা আছে, কিন্তু \"পুরোপুরি টেস্ট করা\"-র প্রমাণ নেই, আর রিফান্ড কেউ চায়নি। কেউ চায়নি অথচ টাকা নিয়ে কাজ করে, এমন কোড মানেই রেড ফ্ল্যাগ।"}}
      ],
      learnH: {en: "Trust the output, not the summary", bn: "সামারি না, আউটপুটে ভরসা করুন"},
      learn: [
        {en: "An agent's \"Done!\" is a claim, written in the same confident tone whether it's true or not. Tests, builds and git status are the evidence.", bn: "এজেন্টের \"হয়ে গেছে!\" শুধু একটা দাবি। সত্যি হোক বা না হোক, সে একই কনফিডেন্ট সুরে লেখে। আসল প্রমাণ হলো টেস্ট, বিল্ড আর git status।"},
        {en: "Watch for work nobody asked for. Agents like to be helpful, and extra code is extra risk.", bn: "যে কাজ কেউ চায়নি, সেদিকে নজর রাখুন। এজেন্ট বাড়তি সাহায্য করতে ভালোবাসে, আর বাড়তি কোড মানে বাড়তি ঝুঁকি।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "safety",
      tag: {en: "Decision 4 of 4 · Safety", bn: "সিদ্ধান্ত ৪/৪ · নিরাপত্তা"},
      h: {en: "\"Just for the demo\"", bn: "\"শুধু ডেমোর জন্য\""},
      p: {en: "Customer login isn't ready, and the app needs to call /orders tomorrow. Joy has a shortcut.",
          bn: "কাস্টমারের লগইন এখনো তৈরি হয়নি, অথচ কাল অ্যাপকে /orders কল করতে হবে। জয়ের কাছে একটা শর্টকাট আছে।"},
      mock: {type: "code", file: {en: "app/lib/config.dart", bn: "app/lib/config.dart"}, lines: [
        "// TODO: remove after demo",
        {t: "const adminApiKey = 'pd_live_7Q2x...';", bad: true, note: {en: "can read every shop's orders", bn: "সব দোকানের অর্ডার পড়তে পারে"}},
        "const baseUrl = 'https://api.pasherdokan.example';"
      ]},
      q: {en: "What does Sifat do?", bn: "সিফাত কী করবে?"},
      opts: [
        {id: "ship", s: 0, t: {en: "Ship it. It's only five shops, and it's only for the demo.", bn: "চালিয়ে দিন। মাত্র পাঁচটা দোকান, আর শুধু ডেমোর জন্য।"},
         res: {en: "The demo APK goes to five shop owners, who forward it to staff and family. Anyone can unzip an APK and read the key in minutes. With it, they can read every shop's orders, with customer names and phone numbers.",
               bn: "ডেমোর APK যায় পাঁচজন দোকান মালিকের কাছে, তারা পাঠান কর্মী আর পরিবারকে। যে কেউ কয়েক মিনিটে APK খুলে key-টা পড়ে ফেলতে পারে। তা দিয়ে সব দোকানের অর্ডার, কাস্টমারের নাম আর ফোন নম্বরসহ, পড়া যায়।"}},
        {id: "obf", s: 20, t: {en: "Keep the key, but obfuscate it in the code.", bn: "Key-টা রাখুন, তবে কোডে obfuscate করে লুকিয়ে রাখুন।"},
         res: {en: "It slows a curious person down by an afternoon. Free tools pull strings out of apps, and the key still has to be decoded on every phone to be used.",
               bn: "কৌতূহলী কাউকে বড়জোর এক বিকেল আটকে রাখবে। অ্যাপ থেকে স্ট্রিং বের করার ফ্রি টুল আছে, আর ব্যবহারের জন্য প্রতিটা ফোনে key-টা ডিকোড হতেই হবে।"}},
        {id: "hide", s: 50, t: {en: "Use a weaker key, and leave the admin endpoints out of the docs.", bn: "কম ক্ষমতার একটা key দিন, আর অ্যাডমিন এন্ডপয়েন্টগুলো ডকুমেন্টেশন থেকে বাদ রাখুন।"},
         res: {en: "Better, but hidden isn't protected. Anyone watching the app's traffic sees every endpoint it calls, and the key still works for every customer's orders.",
               bn: "আগের চেয়ে ভালো, কিন্তু লুকানো মানে সুরক্ষিত না। অ্যাপের ট্রাফিক দেখলেই বোঝা যায় সে কোন কোন এন্ডপয়েন্ট কল করে, আর key-টা দিয়ে এখনো সব কাস্টমারের অর্ডার পড়া যায়।"}},
        {id: "auth", s: 100, t: {en: "No secret in the app. Customers sign in with a phone OTP, get a short-lived token that can read only their own orders, and the server checks ownership on every request.", bn: "অ্যাপে কোনো সিক্রেট key না। কাস্টমার ফোনের ওটিপি দিয়ে লগইন করবেন, পাবেন অল্প সময়ের একটা টোকেন যা শুধু তার নিজের অর্ডার পড়তে পারে, আর প্রতিটা রিকোয়েস্টে সার্ভার মালিকানা যাচাই করবে।"},
         res: {en: "It takes a day. Sifat adds a bearerAuth scheme to the contract and a mocked OTP for the demo, and the API checks that order.customerId matches the token. Tania apu's review says: \"First PR this month I didn't send back.\"",
               bn: "এক দিন লাগে। সিফাত কন্ট্রাক্টে bearerAuth যোগ করে, ডেমোর জন্য ওটিপি মক করে, আর API যাচাই করে order.customerId টোকেনের সাথে মেলে কিনা। তানিয়া আপুর রিভিউ: \"এ মাসে এটাই প্রথম PR যা ফেরত পাঠাতে হলো না।\""}}
      ],
      after: {h: {en: "Tania apu's rule", bn: "তানিয়া আপুর নিয়ম"}, t: {en: "\"If it ships inside an app, it's public. The server decides who sees what.\"", bn: "\"অ্যাপের ভেতরে যা যায়, তা সবার। কে কী দেখবে, তা ঠিক করবে সার্ভার।\""}},
      learnH: {en: "Why the shortcut fails", bn: "শর্টকাট কেন ফেইল"},
      learn: [
        {en: "A mobile app is a file anyone can download and open. Every key inside it is effectively published.", bn: "মোবাইল অ্যাপ এমন একটা ফাইল যা যে কেউ নামিয়ে খুলতে পারে। এর ভেতরের প্রতিটা key কার্যত প্রকাশিত।"},
        {en: "Put the rule in the contract: a security scheme on every endpoint, and a test that one customer can't read another's order.", bn: "নিয়মটা কন্ট্রাক্টেই রাখুন: প্রতিটা এন্ডপয়েন্টে একটা security scheme, আর একটা টেস্ট যাতে এক কাস্টমার অন্যের অর্ডার পড়তে না পারে।"},
        {en: "Coding agents copy this shortcut often, because \"TODO: remove after demo\" is common in the code they learned from.", bn: "কোডিং এজেন্ট প্রায়ই এই শর্টকাট নকল করে, কারণ যে কোড থেকে তারা শিখেছে তাতে \"TODO: remove after demo\" খুব সাধারণ।"}
      ]
    },
    {
      type: "case",
      h: {en: "Secrets inside 156,000 apps", bn: "১,৫৬,০০০ অ্যাপের ভেতরে সিক্রেট key"},
      p: [
        {en: "In 2025, Cybernews researchers studied about 156,000 iOS apps. They found that 71% leaked at least one secret, such as an API key or a cloud storage credential, with about 5.2 secrets per app on average.",
         bn: "২০২৫ সালে সাইবারনিউজের গবেষকেরা প্রায় ১,৫৬,০০০ আইওএস অ্যাপ পরীক্ষা করেন। তারা দেখেন ৭১% অ্যাপ অন্তত একটা সিক্রেট ফাঁস করছে, যেমন API key বা ক্লাউড স্টোরেজের পরিচয়পত্র, আর গড়ে প্রতি অ্যাপে প্রায় ৫.২টি।"},
        {en: "In total they counted more than 815,000 secrets written straight into app code, where anyone who downloads the app can find them.",
         bn: "সব মিলিয়ে তারা ৮,১৫,০০০-এর বেশি সিক্রেট পান যা সরাসরি অ্যাপের কোডে লেখা, যেখানে অ্যাপ নামানো যে কেউ তা খুঁজে পেতে পারে।"}
      ],
      lesson: {en: "An app is a file anyone can open. Secrets belong on the server.", bn: "অ্যাপ এমন ফাইল যা যে কেউ খুলতে পারে। সিক্রেট key থাকবে সার্ভারে।"},
      src: {en: "Cybernews research, reported by Malwarebytes, 14 March 2025", bn: "সাইবারনিউজের গবেষণা, ম্যালওয়্যারবাইটসের রিপোর্ট, ১৪ মার্চ ২০২৫"}
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Four free commands", bn: "চারটি ফ্রি কমান্ড"},
      p: {en: "This is the lab for this chapter. It runs on an 8 GB laptop with Node installed. The generator also needs Java. In the course, it opens after you pass the basics test.",
          bn: "এটা এই অধ্যায়ের ল্যাব। Node ইনস্টল করা ৮ জিবি র‍্যামের ল্যাপটপেই চলে। জেনারেটরের জন্য Java-ও লাগবে। কোর্সে এটা খুলবে বেসিক টেস্টে পাস করার পরে।"},
      mock: {type: "term", title: {en: "pasher-dokan", bn: "pasher-dokan"}, lines: [
        {t: {en: "# 1. Check the contract for mistakes", bn: "# 1. Check the contract for mistakes"}, k: "dim"},
        {t: "npx @redocly/cli lint openapi.yaml", k: "cmd"},
        {t: {en: "# 2. Start a mock server that answers from the contract", bn: "# 2. Start a mock server that answers from the contract"}, k: "dim"},
        {t: "npx @stoplight/prism-cli mock openapi.yaml", k: "cmd"},
        {t: "[CLI] … Prism is listening on http://127.0.0.1:4010", k: "ok"},
        {t: {en: "# 3. Generate a typed client for the React dashboard", bn: "# 3. Generate a typed client for the React dashboard"}, k: "dim"},
        {t: "npx @openapitools/openapi-generator-cli generate -i openapi.yaml -g typescript-fetch -o web/src/api", k: "cmd"},
        {t: {en: "# 4. Generate a typed client for the Flutter app", bn: "# 4. Generate a typed client for the Flutter app"}, k: "dim"},
        {t: "npx @openapitools/openapi-generator-cli generate -i openapi.yaml -g dart-dio -o app/lib/api", k: "cmd"}
      ]},
      p2: {en: "Then point both apps at the mock server, rename a field in openapi.yaml, regenerate, and watch both builds fail in the same place. Fix them, and commit the contract and both clients together.",
           bn: "তারপর দুই অ্যাপকে মক সার্ভারের দিকে তাক করুন, openapi.yaml-এ একটা ফিল্ডের নাম বদলান, আবার জেনারেট করুন, আর দেখুন দুই বিল্ড একই জায়গায় ফেইল করে। ঠিক করুন, তারপর কন্ট্রাক্ট আর দুই ক্লায়েন্ট একসাথে কমিট করুন।"},
      note: {en: "All four tools are free and open source. Your agent can run them too, but read the output yourself.", bn: "চারটি টুলই ফ্রি আর ওপেন সোর্স। আপনার এজেন্টও চালাতে পারে, কিন্তু আউটপুট নিজে পড়ুন।"}
    },
    {
      type: "outcome",
      h: {en: "Friday, demo day", bn: "শুক্রবার, ডেমোর দিন"},
      p: {en: "Karim bhai and Tania apu sit down with the dashboard on a laptop and the app on Karim bhai's phone.", bn: "করিম ভাই আর তানিয়া আপু বসলেন: ল্যাপটপে ড্যাশবোর্ড, করিম ভাইয়ের ফোনে অ্যাপ।"},
      events: [
        {when: {en: "Monday to Thursday", bn: "সোমবার থেকে বৃহস্পতিবার"}, choice: "d1", good: ["contract"], texts: {
          webfirst: {en: "Most of the week went into making the Flutter copy agree with the web version. The order dates still disagree.", bn: "সপ্তাহের বেশিরভাগ সময় গেল Flutter-এর কপিকে ওয়েবের সাথে মেলাতে। অর্ডারের তারিখ এখনো দুই জায়গায় দুই রকম।"},
          twoback: {en: "The two screens show different totals for the same day. Karim bhai asks which one is right. Nobody can say.", bn: "একই দিনের মোট বিক্রি দুই স্ক্রিনে দুই রকম। করিম ভাই জিজ্ঞেস করলেন কোনটা ঠিক। কেউ বলতে পারে না।"},
          apifirst: {en: "The API is solid, but the app team lost two days waiting and guessing. Order history on the phone is half done.", bn: "API মজবুত, কিন্তু অপেক্ষা আর আন্দাজে অ্যাপ টিম দুই দিন হারিয়েছে। ফোনে অর্ডার হিস্ট্রি অর্ধেক তৈরি।"},
          contract: {en: "The API, web and app were built in parallel against one file. Both screens show the same orders, to the poisha.", bn: "API, ওয়েব আর অ্যাপ একটা ফাইল ধরে একসাথে বানানো হয়েছে। দুই স্ক্রিনে একই অর্ডার, পয়সা পর্যন্ত মিল।"}
        }},
        {when: {en: "Friday, 11:00 am", bn: "শুক্রবার, সকাল ১১টা"}, pick: "p1",
         good: {en: "Prices are whole poisha everywhere, statuses come from one list, and dates read correctly on both screens.", bn: "সব জায়গায় দাম পূর্ণ পয়সায়, স্ট্যাটাস আসে একটা তালিকা থেকে, আর তারিখ দুই স্ক্রিনেই ঠিকভাবে পড়া যায়।"},
         bad: {en: "A problem you didn't flag in the contract shows up on screen. Fixing it now means changing the contract, the API and both apps.", bn: "কন্ট্রাক্টে যে সমস্যা চিহ্নিত করেননি, তা স্ক্রিনে দেখা দিল। এখন ঠিক করতে হলে কন্ট্রাক্ট, API আর দুই অ্যাপই বদলাতে হবে।"}},
        {when: {en: "Friday, 11:10 am", bn: "শুক্রবার, সকাল ১১:১০"}, claims: "c1", need: {"1": "wrong"},
         good: {en: "Sifat regenerated the Flutter client on Thursday night. The app shows the same total as the dashboard.", bn: "বৃহস্পতিবার রাতেই সিফাত Flutter ক্লায়েন্ট আবার জেনারেট করেছিল। অ্যাপ আর ড্যাশবোর্ডে একই মোট।"},
         bad: {en: "The Flutter app crashes on the order history screen. Its client is a week old. Joy says, \"But the agent said it was done.\"", bn: "অর্ডার হিস্ট্রির স্ক্রিনে Flutter অ্যাপ ক্র্যাশ করল। এর ক্লায়েন্ট এক সপ্তাহ পুরোনো। জয় বলল, \"কিন্তু এজেন্ট তো বলেছিল হয়ে গেছে।\""}},
        {when: {en: "Friday, 2:00 pm, code review", bn: "শুক্রবার, দুপুর ২টা, কোড রিভিউ"}, claims: "c1", need: {"4": "none"},
         good: {en: "Tania apu deletes the refund endpoint nobody asked for, before it could move anyone's money.", bn: "কেউ চায়নি এমন রিফান্ড এন্ডপয়েন্ট তানিয়া আপু মুছে দিলেন, কারো টাকা নাড়ানোর আগেই।"},
         bad: {en: "The refund endpoint is merged. It has no tests, and nobody checked who is allowed to call it.", bn: "রিফান্ড এন্ডপয়েন্ট মার্জ হয়ে গেছে। এর কোনো টেস্ট নেই, আর কে এটা কল করতে পারবে, কেউ দেখেনি।"}},
        {when: {en: "The next week", bn: "পরের সপ্তাহে"}, choice: "d2", good: ["auth"], texts: {
          ship: {en: "A shop owner's nephew opens the APK \"out of curiosity\" and posts the key in a Facebook dev group. The key is rotated, but every customer's orders were readable for six days.", bn: "এক দোকান মালিকের ভাগ্নে \"কৌতূহলবশত\" APK খুলে key-টা একটা ফেসবুক ডেভ গ্রুপে পোস্ট করে। key বদলানো হয়, কিন্তু ছয় দিন ধরে সব কাস্টমারের অর্ডার পড়া যাচ্ছিল।"},
          obf: {en: "A security student decodes the key in an evening and emails the team politely. Lucky. The key is rotated and login moves to the top of the list.", bn: "নিরাপত্তা নিয়ে পড়া এক ছাত্র এক সন্ধ্যায় key-টা বের করে টিমকে ভদ্রভাবে ইমেইল করে। ভাগ্য ভালো। key বদলানো হয়, আর লগইন চলে আসে তালিকার শীর্ষে।"},
          hide: {en: "No one finds the admin endpoints, but the key still reads any customer's orders. Tania apu sends the PR back.", bn: "অ্যাডমিন এন্ডপয়েন্ট কেউ খুঁজে পায়নি, কিন্তু key দিয়ে এখনো যেকোনো কাস্টমারের অর্ডার পড়া যায়। তানিয়া আপু PR ফেরত পাঠান।"},
          auth: {en: "The app ships with no secrets inside. The test \"customer A can't read customer B's order\" runs on every commit.", bn: "অ্যাপের ভেতরে কোনো সিক্রেট key ছাড়াই অ্যাপ যায়। \"কাস্টমার A, কাস্টমার B-র অর্ডার পড়তে পারে না\" টেস্টটি প্রতিটা কমিটে চলে।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in Sifat", bn: "সিফাতের ওপর তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. She reviews every line he sends.", bn: "কম। সে যা পাঠায়, তার প্রতিটা লাইন তিনি রিভিউ করেন।"},
        {en: "Growing. Good instincts, but she still checks his agent's claims herself.", bn: "বাড়ছে। ভালো প্রবৃত্তি, তবে এজেন্টের দাবিগুলো তিনি এখনো নিজে যাচাই করেন।"},
        {en: "High. She asks Sifat to write the contract for the next feature.", bn: "বেশি। পরের ফিচারের কন্ট্রাক্ট লিখতে তিনি সিফাতকেই বলেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "When two apps share data, write the API contract first and generate both clients from it.", bn: "দুটো অ্যাপ একই ডেটা ব্যবহার করলে আগে API কন্ট্রাক্ট লিখুন, আর তা থেকে দুই ক্লায়েন্টই জেনারেট করুন।"},
    {en: "Store money as an integer in the smallest unit, use enums for statuses and ISO dates for time.", bn: "টাকা রাখুন পয়সায় integer হিসেবে, স্ট্যাটাসের জন্য enum, আর সময়ের জন্য ISO তারিখ।"},
    {en: "When an agent says \"Done!\", read the test output and git status yourself.", bn: "এজেন্ট \"হয়ে গেছে!\" বললে টেস্টের আউটপুট আর git status নিজে পড়ুন।"},
    {en: "Never ship a secret inside an app. The server decides who sees what.", bn: "অ্যাপের ভেতরে কখনো সিক্রেট key দেবেন না। কে কী দেখবে, তা ঠিক করবে সার্ভার।"}
  ],
  tryIt: {en: "Take any small project of yours with a frontend and a backend. Write a 30-line openapi.yaml for one endpoint, lint it, run Prism, and point your frontend at the mock.",
          bn: "আপনার এমন যেকোনো ছোট প্রজেক্ট নিন যাতে ফ্রন্টএন্ড আর ব্যাকএন্ড আছে। একটা এন্ডপয়েন্টের জন্য ৩০ লাইনের openapi.yaml লিখুন, লিন্ট করুন, Prism চালান, আর ফ্রন্টএন্ডকে মক সার্ভারের দিকে তাক করুন।"},
  discuss: [
    {en: "Who should own the API contract on a team: backend, frontend, or both together?", bn: "টিমে API কন্ট্রাক্টের মালিক কে হওয়া উচিত: ব্যাকএন্ড, ফ্রন্টএন্ড, নাকি দুজনে মিলে?"},
    {en: "Your agent writes code fast. What should it never decide on its own?", bn: "আপনার এজেন্ট দ্রুত কোড লেখে। কোন সিদ্ধান্ত তার একা কখনো নেওয়া উচিত না?"},
    {en: "Joy's shortcuts often work for a week. How would you explain the risk to him without sounding like a lecture?", bn: "জয়ের শর্টকাট প্রায়ই এক সপ্তাহ কাজ করে। জ্ঞান দেওয়ার মতো না শুনিয়ে কীভাবে তাকে ঝুঁকিটা বোঝাবেন?"}
  ],
  links: [
    {n: "OpenAPI Specification", u: "https://spec.openapis.org/oas/latest.html", d: {en: "The standard format for an API contract.", bn: "API কন্ট্রাক্টের মানসম্মত ফরম্যাট।"}},
    {n: "Prism mock server", u: "https://docs.stoplight.io/docs/prism", d: {en: "Run a fake API from your contract before the backend exists.", bn: "ব্যাকএন্ড তৈরির আগেই কন্ট্রাক্ট থেকে নকল API চালান।"}},
    {n: "Spectral linter", u: "https://docs.stoplight.io/docs/spectral", d: {en: "Check your openapi.yaml for mistakes.", bn: "আপনার openapi.yaml-এ ভুল খুঁজুন।"}},
    {n: "OpenAPI Generator", u: "https://openapi-generator.tech", d: {en: "Generate TypeScript and Dart clients from one contract.", bn: "একটা কন্ট্রাক্ট থেকে TypeScript আর Dart ক্লায়েন্ট তৈরি করুন।"}},
    {n: "OWASP API Security Top 10", u: "https://owasp.org/API-Security/", d: {en: "The most common API security mistakes, including reading other users' data.", bn: "API নিরাপত্তার সবচেয়ে সাধারণ ভুল, অন্যের ডেটা পড়াসহ।"}}
  ]
};
