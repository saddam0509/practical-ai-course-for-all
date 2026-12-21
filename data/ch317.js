/* Chapter 3.17: Review like Tania apu. Part 3. Code stays in English in both languages. */
TBYT.chapters[317] = {
  n: 317,
  title: {en: "Review like Tania apu", bn: "তানিয়া আপুর মতো রিভিউ"},
  mins: 17,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 9, Sunday 11:00 am", bn: "৯ম সপ্তাহ, রবিবার সকাল ১১টা"},
      h: {en: "180 lines for one SMS", bn: "একটা SMS-এর জন্য ১৮০ লাইন"},
      p: {en: "The task was small: when an order is confirmed, send the shop owner one SMS. Joy's agent opened a pull request with 180 new lines. Tests pass. Joy asks Sifat to review it.",
          bn: "কাজটা ছোট ছিল: অর্ডার নিশ্চিত হলে দোকানমালিককে একটা SMS পাঠানো। জয়ের এজেন্ট ১৮০টা নতুন লাইনসহ একটা পুল রিকোয়েস্ট খুলেছে। টেস্ট পাস। জয় সিফাতকে রিভিউ করতে বলে।"},
      side: {type: "code", file: "api/src/notify/sms.js", start: 1, lines: [
        "import { Gateway } from 'sms-gateway-sdk';",
        "import { RetryQueue } from './retry-queue.js';   // new, 70 lines",
        "",
        "export async function notifyOrderConfirmed(order) {",
        "  const phone = toBdPhone(order.shopPhone);",
        "  await gateway.sendBulkAsync([{ to: phone, text: orderText(order) }]);",
        "}",
        "",
        "function formatOldPhone(p) { /* … 20 lines … */ }"
      ]},
      p2: {en: "Tania apu walks past. \"Before you read a single line, tell me how you'll read it.\"",
           bn: "তানিয়া আপু পাশ দিয়ে যাচ্ছিলেন। \"একটা লাইন পড়ার আগে বলো, কীভাবে পড়বে।\""},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "quality",
      tag: {en: "Decision 1 of 3 · Quality", bn: "সিদ্ধান্ত ১/৩ · কোয়ালিটি"},
      h: {en: "How to review an AI-written PR", bn: "AI-এর লেখা PR কীভাবে রিভিউ করবেন"},
      p: {en: "Sifat has about thirty minutes.", bn: "সিফাতের হাতে প্রায় ত্রিশ মিনিট।"},
      q: {en: "What's his plan?", bn: "তার প্ল্যান কী?"},
      opts: [
        {id: "approve", s: 0, t: {en: "Tests pass and the agent is good. Approve.", bn: "টেস্ট পাস, এজেন্টও ভালো। অনুমোদন।"},
         res: {en: "The code calls a function the SDK doesn't have. Tests passed because they mocked the gateway.", bn: "কোড এমন একটা ফাংশন ডাকে যা SDK-তে নেই। টেস্ট পাস করেছিল কারণ গেটওয়েটা মক করা ছিল।"}},
        {id: "plan", s: 100, t: {en: "Compare the PR with the task first, then check every import and call is real, then ask \"what happens when this fails?\", then run it once for real.", bn: "আগে কাজের সাথে PR মেলানো, তারপর প্রতিটা import আর কল আসল কিনা দেখা, তারপর জিজ্ঞেস \"এটা ফেইল করলে কী হবে?\", তারপর একবার সত্যি চালানো।"},
         res: {en: "Four questions, in order. Each one finds a different kind of problem.", bn: "চারটা প্রশ্ন, ক্রম অনুযায়ী। প্রতিটা আলাদা ধরনের সমস্যা খুঁজে পায়।"}},
        {id: "aireview", s: 30, t: {en: "Paste it into another chatbot: \"Review this.\" Approve if it's happy.", bn: "আরেকটা চ্যাটবটে পেস্ট: \"এটা রিভিউ করো।\" সে খুশি হলে অনুমোদন।"},
         res: {en: "It praises the retry queue and suggests more logging. It can't see the SDK's real API either.", bn: "সে রিট্রাই কিউর প্রশংসা করে আর আরও লগিং যোগ করতে বলে। SDK-এর আসল API সে-ও দেখতে পায় না।"}},
        {id: "skim", s: 15, t: {en: "Read it top to bottom and comment on style.", bn: "ওপর থেকে নিচে পড়ে স্টাইল নিয়ে মন্তব্য।"},
         res: {en: "Twelve comments about naming. None about the missing function.", bn: "নাম নিয়ে বারোটা মন্তব্য। হারানো ফাংশন নিয়ে একটাও না।"}}
      ],
      after: {h: {en: "AI code fails in its own ways", bn: "AI-এর কোড নিজের মতো করে ভুল হয়"}, t: {en: "A tired person makes typos. An AI writes confident, tidy code that calls things that don't exist and solves problems nobody asked about.", bn: "ক্লান্ত মানুষ টাইপো করে। AI লেখে কনফিডেন্ট, গোছানো কোড, যা নেই এমন জিনিস ডাকে আর এমন সমস্যা সমাধান করে যা কেউ চায়নি।"}},
      learnH: {en: "Another AI isn't a reviewer", bn: "আরেকটা AI রিভিউয়ার না"},
      learn: [
        {en: "An AI review can catch things, so use it as a first pass. But it shares the same blind spots, and you are the one who approves.", bn: "AI রিভিউ কিছু জিনিস ধরতে পারে, তাই প্রথম ধাপ হিসেবে ব্যবহার করুন। কিন্তু তার অন্ধ জায়গাগুলো একই, আর অনুমোদন দেন আপনি।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Four questions, four kinds of bug", bn: "চার প্রশ্ন, চার ধরনের বাগ"},
      p: {en: "Turn on each question and see what it catches in Joy's PR.", bn: "প্রতিটা প্রশ্ন চালু করে দেখুন জয়ের PR-এ কী ধরা পড়ে।"},
      w: {
        toggles: [
          {id: "scope", t: {en: "Is this what the task asked?", bn: "কাজে কি এটাই চাওয়া হয়েছিল?"}, on: false},
          {id: "real", t: {en: "Does every call really exist?", bn: "প্রতিটা কল কি সত্যিই আছে?"}, on: false},
          {id: "fail", t: {en: "What happens when it fails?", bn: "ফেইল করলে কী হবে?"}, on: false},
          {id: "dead", t: {en: "Is every line used?", bn: "প্রতিটা লাইন কি ব্যবহার হয়?"}, on: false}
        ],
        nodes: [
          {t: {en: "A 70-line retry queue nobody asked for", bn: "৭০ লাইনের রিট্রাই কিউ, যা কেউ চায়নি"}, d: {en: "More code to maintain, more places to break.", bn: "রক্ষণাবেক্ষণের জন্য বেশি কোড, ভাঙার বেশি জায়গা।"}, k: "warn", unless: "scope"},
          {t: {en: "Retry queue moved to the Later list", bn: "রিট্রাই কিউ \"পরে\" তালিকায় গেল"}, k: "good", need: "scope"},
          {t: {en: "gateway.sendBulkAsync() is called", bn: "gateway.sendBulkAsync() ডাকা হয়েছে"}, d: {en: "The SDK only has send(). Mocked tests can't tell.", bn: "SDK-তে শুধু send() আছে। মক করা টেস্ট এটা বুঝতে পারে না।"}, k: "bad", unless: "real"},
          {t: {en: "Checked the SDK docs: use gateway.send()", bn: "SDK ডকুমেন্টেশন দেখা হলো: gateway.send() ব্যবহার"}, k: "good", need: "real"},
          {t: {en: "If the SMS fails, the order confirmation fails too", bn: "SMS ফেইল করলে অর্ডার নিশ্চিতকরণও ফেইল করে"}, d: {en: "A gateway outage would stop all orders.", bn: "গেটওয়ে বন্ধ থাকলে সব অর্ডার থেমে যেত।"}, k: "bad", unless: "fail"},
          {t: {en: "SMS errors are logged; the order still goes through", bn: "SMS-এর ভুল লগ হয়; অর্ডার তবুও হয়"}, k: "good", need: "fail"},
          {t: {en: "formatOldPhone(): 20 lines, called from nowhere", bn: "formatOldPhone(): ২০ লাইন, কোথাও থেকে ডাকা হয় না"}, k: "warn", unless: "dead"},
          {t: {en: "Dead code removed", bn: "অব্যবহৃত কোড সরানো হলো"}, k: "good", need: "dead"},
          {t: {en: "28 lines that do exactly the task", bn: "২৮ লাইন, যা ঠিক কাজটাই করে"}, k: "good", need: ["scope", "real", "fail", "dead"]}
        ],
        base: {en: "Review isn't reading. It's asking the code questions it has to answer.", bn: "রিভিউ মানে শুধু পড়া না। কোডকে এমন প্রশ্ন করা, যার উত্তর তাকে দিতে হবে।"},
        notes: [
          {id: "scope", t: {en: "Over-building is the most common AI habit. Smaller is easier to trust.", bn: "দরকারের বেশি বানানো AI-এর সবচেয়ে সাধারণ অভ্যাস। ছোট হলে ভরসা করা সহজ।"}},
          {id: "real", t: {en: "Open the library's docs or its type definitions. Search, don't remember.", bn: "লাইব্রেরির ডকুমেন্টেশন বা টাইপ ডেফিনিশন খুলুন। মনে করবেন না, খুঁজুন।"}},
          {id: "fail", t: {en: "Look for every await and fetch. Ask what happens on a timeout or a 500.", bn: "প্রতিটা await আর fetch খুঁজুন। টাইমআউট বা ৫০০ হলে কী হবে জিজ্ঞেস করুন।"}},
          {id: "dead", t: {en: "Tools like knip find unused files and exports for you.", bn: "knip-এর মতো টুল অব্যবহৃত ফাইল আর export খুঁজে দেয়।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "The best review comment is often \"delete this\".", bn: "সবচেয়ে ভালো রিভিউ মন্তব্য প্রায়ই হয় \"এটা মুছে ফেলো\"।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "quality",
      tag: {en: "Decision 2 of 3 · Quality", bn: "সিদ্ধান্ত ২/৩ · কোয়ালিটি"},
      h: {en: "Which lines need a comment?", bn: "কোন লাইনে মন্তব্য দরকার?"},
      p: {en: "Mark the parts of Joy's PR that must change before it merges. Leave the fine parts alone.", bn: "জয়ের PR-এর যে অংশগুলো মার্জের আগে বদলাতে হবে, সেগুলো চিহ্নিত করুন। ঠিক অংশগুলোতে হাত দেবেন না।"},
      on: {en: "Must change", bn: "বদলাতে হবে"}, off: {en: "Fine", bn: "ঠিক আছে"}, onIcon: "!", offIcon: "✓",
      doneBtn: {en: "Submit review", bn: "রিভিউ জমা দিন"},
      resH: {en: "Your review, compared with Tania apu's", bn: "আপনার রিভিউ, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "gateway.sendBulkAsync([...])", bn: "gateway.sendBulkAsync([...])"}, why: {en: "Doesn't exist in the SDK. It would crash on the first real order.", bn: "SDK-তে নেই। প্রথম আসল অর্ডারেই ক্র্যাশ করত।"}},
        {k: "yes", t: {en: "await notifyOrderConfirmed(order) inside the confirm transaction", bn: "নিশ্চিতকরণ ট্রানজ্যাকশনের ভেতরে await notifyOrderConfirmed(order)"}, why: {en: "An SMS outage would block every order.", bn: "SMS বন্ধ থাকলে প্রতিটা অর্ডার আটকে যেত।"}},
        {k: "yes", t: {en: "retry-queue.js (70 lines, new)", bn: "retry-queue.js (৭০ লাইন, নতুন)"}, why: {en: "Not in the task. Propose it separately if it's needed.", bn: "কাজে ছিল না। দরকার হলে আলাদা প্রস্তাব দিন।"}},
        {k: "yes", t: {en: "function formatOldPhone(p) { … }", bn: "function formatOldPhone(p) { … }"}, why: {en: "Never called. Delete it.", bn: "কখনো ডাকা হয় না। মুছে দিন।"}},
        {k: "no", t: {en: "toBdPhone(): 01712… → +8801712…", bn: "toBdPhone(): 01712… → +8801712…"}, why: {en: "Matches the spec, and has tests.", bn: "স্পেকের সাথে মেলে, টেস্টও আছে।"}},
        {k: "no", t: {en: "const text = `Order #${id} confirmed: ${total} tk`", bn: "const text = `Order #${id} confirmed: ${total} tk`"}, why: {en: "Clear and short. Matches what Karim bhai approved.", bn: "স্পষ্ট আর ছোট। করিম ভাই যা অনুমোদন করেছেন তার সাথে মেলে।"}},
        {k: "no", t: {en: "logger.warn('sms failed', { orderId, err })", bn: "logger.warn('sms failed', { orderId, err })"}, why: {en: "Uses the existing logger and keeps no personal data.", bn: "আগের লগার ব্যবহার করে, কোনো ব্যক্তিগত ডেটা রাখে না।"}}
      ],
      good: {en: "Four real problems flagged, three fine parts left alone. A short, useful review.", bn: "চারটা আসল সমস্যা চিহ্নিত, তিনটা ঠিক অংশ অপরিবর্তিত। ছোট, কাজের রিভিউ।"},
      miss: {en: "A real problem got through. That's the one that reaches users.", bn: "একটা আসল সমস্যা পার হয়ে গেল। ওটাই ইউজারের কাছে পৌঁছায়।"},
      over: {en: "You asked to change code that was fine. Too many comments hide the important ones.", bn: "ঠিক থাকা কোড বদলাতে বলেছেন। বেশি মন্তব্য দরকারিগুলো লুকিয়ে ফেলে।"},
      learnH: {en: "Good comments", bn: "ভালো মন্তব্য"},
      learn: [
        {en: "Say what's wrong, why it matters, and what you'd do. \"sendBulkAsync isn't in the SDK (see docs). Use send().\"", bn: "কী ভুল, কেন গুরুত্বপূর্ণ, আর আপনি কী করতেন, তা বলুন। \"sendBulkAsync SDK-তে নেই (ডকুমেন্টেশন দেখো)। send() ব্যবহার করো।\""}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "check",
      tag: {en: "Decision 3 of 3 · Check", bn: "সিদ্ধান্ত ৩/৩ · যাচাই"},
      h: {en: "\"Fixed all review comments ✅\"", bn: "\"সব রিভিউ মন্তব্য ঠিক করা হয়েছে ✅\""},
      p: {en: "Joy pasted the review into his agent. Ten minutes later: a new commit and that message.", bn: "জয় রিভিউটা তার এজেন্টে পেস্ট করেছে। দশ মিনিট পরে: নতুন কমিট আর এই বার্তা।"},
      q: {en: "What does Sifat do?", bn: "সিফাত কী করবে?"},
      opts: [
        {id: "trust", s: 0, t: {en: "Approve. It said it fixed everything.", bn: "অনুমোদন। সে বলেছে সব ঠিক করেছে।"},
         res: {en: "It fixed three. The retry queue was \"simplified\" to 40 lines and is still there.", bn: "তিনটা ঠিক করেছে। রিট্রাই কিউ \"সহজ\" করে ৪০ লাইন করা হয়েছে, এখনো আছে।"}},
        {id: "reread", s: 100, t: {en: "Read only the new commit's diff, tick off each comment against it, and send a real SMS to his own phone in the test environment.", bn: "শুধু নতুন কমিটের ডিফ পড়া, প্রতিটা মন্তব্য তার সাথে মিলিয়ে টিক দেওয়া, আর টেস্ট এনভায়রনমেন্ট-এ নিজের ফোনে একটা আসল SMS পাঠানো।"},
         res: {en: "Three fixed, one not. One more comment, one more commit, then a real SMS arrives on his phone.", bn: "তিনটা ঠিক, একটা না। আরেকটা মন্তব্য, আরেকটা কমিট, তারপর তার ফোনে আসল SMS আসে।"}},
        {id: "restart", s: 40, t: {en: "Review the whole PR again from the top.", bn: "পুরো PR আবার শুরু থেকে রিভিউ।"},
         res: {en: "Thorough, but slow, and his attention is gone by line 120.", bn: "পুঙ্খানুপুঙ্খ, কিন্তু ধীর, আর ১২০ নম্বর লাইনে গিয়ে তার মনোযোগ শেষ।"}}
      ],
      after: {h: {en: "\"Fixed\" is a claim", bn: "\"ঠিক করা হয়েছে\" একটা দাবি"}, t: {en: "Check each comment against the new diff. Then see the feature work once with your own eyes.", bn: "নতুন ডিফের সাথে প্রতিটা মন্তব্য মিলিয়ে দেখুন। তারপর নিজের চোখে একবার ফিচারটা কাজ করতে দেখুন।"}},
      learnH: {en: "Review the change, not the file", bn: "ফাইল না, পরিবর্তন রিভিউ করুন"},
      learn: [
        {en: "GitHub can show only the changes since your last review. Use it.", bn: "GitHub আপনার শেষ রিভিউয়ের পরের পরিবর্তনগুলো আলাদা করে দেখাতে পারে। এটা ব্যবহার করুন।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Your review checklist", bn: "আপনার রিভিউ চেকলিস্ট"},
      p: {en: "Keep this file in your repo and walk through it for every PR, yours or an agent's.",
          bn: "এই ফাইলটা রিপোতে রাখুন আর প্রতিটা PR-এ, আপনার হোক বা এজেন্টের, এটা ধরে এগোন।"},
      mock: {type: "code", file: "REVIEW.md", start: 1, lines: [
        "# Review checklist",
        "1. Scope: does the diff do the task, and only the task?",
        "2. Real: does every import, function and option exist? (check docs or types)",
        "3. Failure: every await, fetch, file and DB call - what if it fails or times out?",
        "4. Dead code: anything added that nothing calls?",
        "5. Tests: could each new test fail? Were any tests changed or skipped?",
        "6. Secrets & data: keys, phone numbers, personal data in code or logs?",
        "7. Run it once for real."
      ]},
      p2: {en: "Two quick checks from the terminal: is the package really installed, and does the function exist in its types?",
           bn: "টার্মিনাল থেকে দুটো দ্রুত যাচাই: প্যাকেজটা কি সত্যিই ইনস্টল করা, আর ফাংশনটা কি তার টাইপে আছে?"},
      p3: {en: "npm ls sms-gateway-sdk   and   grep -rn \"sendBulkAsync\" node_modules/sms-gateway-sdk/",
           bn: "npm ls sms-gateway-sdk   আর   grep -rn \"sendBulkAsync\" node_modules/sms-gateway-sdk/"},
      note: {en: "npx knip lists unused files, exports and packages in a JavaScript or TypeScript project.", bn: "npx knip একটা JavaScript বা TypeScript প্রজেক্টের অব্যবহৃত ফাইল, export আর প্যাকেজের তালিকা দেয়।"}
    },
    {
      type: "outcome",
      h: {en: "End of week 9", bn: "৯ম সপ্তাহের শেষ"},
      p: {en: "Order SMS goes live.", bn: "অর্ডারের SMS চালু হয়।"},
      events: [
        {when: {en: "Sunday", bn: "রবিবার"}, choice: "d1", good: ["plan"], texts: {
          approve: {en: "The first real order crashed the confirm step. Rolled back in twenty minutes.", bn: "প্রথম আসল অর্ডারেই নিশ্চিতকরণ ধাপ ক্র্যাশ করল। বিশ মিনিটে ফেরত নেওয়া হলো।"},
          plan: {en: "Four questions found four problems before anyone was affected.", bn: "চার প্রশ্নে চারটা সমস্যা ধরা পড়ল, কারো ক্ষতির আগেই।"},
          aireview: {en: "The missing function got through. Found in testing on Monday.", bn: "হারানো ফাংশন পার হয়ে গেল। সোমবার টেস্টিংয়ে ধরা পড়ল।"},
          skim: {en: "Nicely named code that crashed on Monday.", bn: "সুন্দর নামের কোড, যা সোমবার ক্র্যাশ করল।"}
        }},
        {when: {en: "Monday", bn: "সোমবার"}, pick: "p1",
         good: {en: "Joy's PR shrank from 180 lines to 28.", bn: "জয়ের PR ১৮০ লাইন থেকে ২৮ লাইনে নামল।"},
         bad: {en: "One real problem slipped through review.", bn: "একটা আসল সমস্যা রিভিউ পার হয়ে গেল।"}},
        {when: {en: "Tuesday", bn: "মঙ্গলবার"}, choice: "d2", good: ["reread"], texts: {
          trust: {en: "A 40-line retry queue nobody understands is now in production.", bn: "৪০ লাইনের এমন রিট্রাই কিউ এখন প্রোডাকশনে, যা কেউ বোঝে না।"},
          reread: {en: "A real SMS arrived on Sifat's phone. Karim bhai got his on Tuesday's first order.", bn: "সিফাতের ফোনে আসল SMS এল। মঙ্গলবারের প্রথম অর্ডারে করিম ভাইও পেলেন।"},
          restart: {en: "Merged a day late, but correct.", bn: "এক দিন দেরিতে মার্জ, তবে ঠিকঠাক।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in your reviews", bn: "আপনার রিভিউতে তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. She reviews your reviews.", bn: "কম। তিনি আপনার রিভিউ রিভিউ করেন।"},
        {en: "Fair. You catch most things.", bn: "মোটামুটি। আপনি বেশিরভাগ জিনিস ধরেন।"},
        {en: "High. Joy now asks for your review first.", bn: "বেশি। জয় এখন আগে আপনার রিভিউ চায়।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Check the diff against the task before reading details.", bn: "খুঁটিনাটি পড়ার আগে কাজের সাথে ডিফ মেলান।"},
    {en: "Confirm every library call exists in the docs or types.", bn: "প্রতিটা লাইব্রেরি কল ডকুমেন্টেশন বা টাইপে আছে কিনা নিশ্চিত করুন।"},
    {en: "Ask what happens when each outside call fails.", bn: "প্রতিটা বাইরের কল ফেইল করলে কী হবে জিজ্ঞেস করুন।"},
    {en: "Delete what nobody asked for and nothing calls.", bn: "যা কেউ চায়নি আর কিছুই ডাকে না, তা মুছে ফেলুন।"}
  ],
  tryIt: {en: "Take the last AI-written change in your project and walk it through REVIEW.md. Count what you find.",
          bn: "আপনার প্রজেক্টে AI-এর লেখা শেষ পরিবর্তনটা নিন আর REVIEW.md ধরে এগোন। কী কী পেলেন গুনে দেখুন।"},
  discuss: [
    {en: "Why does AI-written code tend to be longer than needed?", bn: "AI-এর লেখা কোড কেন দরকারের চেয়ে লম্বা হয়?"},
    {en: "Which item on the checklist would have caught your last bug?", bn: "চেকলিস্টের কোন পয়েন্ট আপনার শেষ বাগটা ধরত?"},
    {en: "How do you give a review comment that a teammate is glad to get?", bn: "এমন রিভিউ মন্তব্য কীভাবে দেবেন যা পেয়ে সহকর্মী খুশি হয়?"}
  ],
  links: [
    {n: "Google: how to do a code review", u: "https://google.github.io/eng-practices/review/reviewer/", d: {en: "Google's public guide for reviewers.", bn: "রিভিউয়ারদের জন্য Google-এর পাবলিক গাইড।"}},
    {n: "GitHub: reviewing pull requests", u: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews", d: {en: "Comments, suggestions and reviewing only new changes.", bn: "মন্তব্য, পরামর্শ আর শুধু নতুন পরিবর্তন রিভিউ করা।"}},
    {n: "knip", u: "https://knip.dev/", d: {en: "Finds unused files, exports and dependencies.", bn: "অব্যবহৃত ফাইল, export আর ডিপেনডেন্সি খুঁজে দেয়।"}},
    {n: "OWASP Code Review Guide", u: "https://owasp.org/www-project-code-review-guide/", d: {en: "What to look for in a security review.", bn: "নিরাপত্তা রিভিউয়ে কী খুঁজবেন।"}}
  ]
};
