/* Chapter 3.8: The bug hunt. Part 3. Code stays in English in both languages. */
TBYT.chapters[308] = {
  n: 308,
  title: {en: "The bug hunt", bn: "বাগ শিকার"},
  mins: 18,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 5, Monday 9:30 am", bn: "৫ম সপ্তাহ, সোমবার সকাল ৯:৩০"},
      h: {en: "The app closes by itself", bn: "অ্যাপ নিজে নিজে বন্ধ হয়ে যায়"},
      p: {en: "Three shop owners call before ten. When they open Order history, the Flutter app closes. Not for everyone. Not every time.",
          bn: "দশটার আগেই তিনজন দোকানমালিক ফোন করেন। অর্ডার হিস্ট্রি খুললেই Flutter অ্যাপ বন্ধ হয়ে যায়। সবার না। প্রতিবারও না।"},
      side: {type: "term", title: "flutter logs", lines: [
        {t: "E/flutter: Unhandled Exception: type 'Null' is not a subtype of type 'num' in type cast", k: "err"},
        {t: "#0  Order.fromJson (package:pasher_dokan/models/order.dart:24:31)", k: "dim"},
        {t: "#1  OrderApi.history.<anonymous closure> (package:pasher_dokan/api/order_api.dart:41:18)", k: "dim"},
        {t: "#2  MappedListIterable.elementAt (dart:_internal/iterable.dart:415:31)", k: "dim"}
      ]},
      p2: {en: "Tania apu says one thing before her meeting: \"Find the cause, not just the crash.\"",
           bn: "মিটিংয়ে যাওয়ার আগে তানিয়া আপু শুধু একটা কথা বলেন: \"শুধু ক্র্যাশ না, কারণটা খোঁজো।\""},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "check",
      tag: {en: "Decision 1 of 3 · Check", bn: "সিদ্ধান্ত ১/৩ · যাচাই"},
      h: {en: "The first move", bn: "প্রথম পদক্ষেপ"},
      p: {en: "Sifat has the agent open in the repo. What does he ask it to do first?", bn: "রিপোতে সিফাতের এজেন্ট খোলা। প্রথমে তাকে কী করতে বলবে?"},
      q: {en: "Pick the first move.", bn: "প্রথম পদক্ষেপ বাছুন।"},
      opts: [
        {id: "fix", s: 30, t: {en: "Paste the log and say \"fix this crash\".", bn: "লগ পেস্ট করে বলে \"এই ক্র্যাশটা ঠিক করো\"।"},
         res: {en: "It changes line 24 to (json['total'] ?? 0). The crash stops. Now some orders show a total of 0 tk.", bn: "২৪ নম্বর লাইন বদলে (json['total'] ?? 0) করে দেয়। ক্র্যাশ থামে। এখন কিছু অর্ডারে মোট দেখায় ০ টাকা।"}},
        {id: "catch", s: 0, t: {en: "Ask it to wrap the whole history screen in try/catch.", bn: "পুরো ইতিহাসের স্ক্রিন try/catch-এ মুড়ে দিতে বলে।"},
         res: {en: "No more crashes. Also no more orders: the list is empty for those shops, and nobody knows why.", bn: "আর ক্র্যাশ নেই। অর্ডারও নেই: ওই দোকানগুলোর তালিকা খালি, আর কেউ জানে না কেন।"}},
        {id: "repro", s: 100, t: {en: "\"Don't change code yet. Find which API response makes total null, and write a failing test with that exact JSON.\"", bn: "\"এখনই কোড বদলাবে না। কোন API রেসপন্সে total null হয় খুঁজে বের করো, আর ঠিক সেই JSON দিয়ে একটা ফেইল টেস্ট লেখো।\""},
         res: {en: "It finds it in ten minutes: orders where every item was cancelled come back with \"total\": null. The test fails, as it should.", bn: "দশ মিনিটে খুঁজে পায়: যে অর্ডারের সব আইটেম বাতিল হয়েছে, সেগুলোতে \"total\": null আসে। টেস্ট ফেইল করে, যেমন হওয়ার কথা।"}},
        {id: "reinstall", s: 10, t: {en: "Tell the shop owners to reinstall the app.", bn: "দোকানমালিকদের অ্যাপ আবার ইনস্টল করতে বলে।"},
         res: {en: "They do. It still closes. Now they're annoyed twice.", bn: "তারা করেন। তবুও বন্ধ হয়। এখন তারা দ্বিগুণ বিরক্ত।"}}
      ],
      after: {h: {en: "Reproduce before you repair", bn: "সারানোর আগে ঘটিয়ে দেখুন"}, t: {en: "A bug you can trigger on purpose is half solved. A failing test also tells you, later, that the fix really worked.", bn: "যে বাগ ইচ্ছে করে ঘটানো যায়, তার অর্ধেক ফিক্স হয়ে গেছে। ফেইল টেস্ট পরে এটাও জানায় যে ফিক্স আসলেই কাজ করেছে।"}},
      learnH: {en: "Symptom versus cause", bn: "লক্ষণ বনাম কারণ"},
      learn: [
        {en: "The crash is the symptom. A null total is closer. Why the server sends null is the cause.", bn: "ক্র্যাশ হলো লক্ষণ। null total কারণের কাছাকাছি। সার্ভার কেন null পাঠায়, সেটাই আসল কারণ।"},
        {en: "AI agents love to fix symptoms because it's fast and the error message goes away. Ask for the cause by name.", bn: "AI এজেন্ট লক্ষণ সারাতে পছন্দ করে, কারণ তা দ্রুত আর এরর মেসেজ চলে যায়। নাম ধরে কারণ জানতে চান।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Two ways through the same bug", bn: "একই বাগের দুই পথ"},
      p: {en: "Turn on each habit and watch what the agent finds.", bn: "প্রতিটা অভ্যাস চালু করে দেখুন এজেন্ট কী খুঁজে পায়।"},
      w: {
        toggles: [
          {id: "repro", t: {en: "Reproduce with a failing test", bn: "ফেইল টেস্ট দিয়ে ঘটিয়ে দেখা"}, on: false},
          {id: "bisect", t: {en: "Find the commit where it started", bn: "কোন কমিট থেকে শুরু, খুঁজে বের করা"}, on: false}
        ],
        nodes: [
          {t: {en: "Read the stack trace", bn: "স্ট্যাক ট্রেস পড়া"}, d: {en: "order.dart line 24: total is null.", bn: "order.dart ২৪ নম্বর লাইন: total null।"}},
          {t: {en: "Patch line 24 with ?? 0", bn: "২৪ নম্বর লাইনে ?? 0 বসানো"}, d: {en: "The crash is gone. Wrong totals appear instead.", bn: "ক্র্যাশ নেই। বদলে ভুল মোট দেখায়।"}, k: "bad", unless: "repro"},
          {t: {en: "Failing test with the real JSON", bn: "আসল JSON দিয়ে ফেইল টেস্ট"}, d: {en: "Every item cancelled, total null. Now the bug is on demand.", bn: "সব আইটেম বাতিল, total null। এখন বাগটা চাইলেই ঘটানো যায়।"}, k: "good", need: "repro"},
          {t: {en: "Guess which server change did it", bn: "কোন সার্ভার পরিবর্তনে হলো, আন্দাজ করা"}, d: {en: "Three plausible suspects. An hour of reading.", bn: "তিনটা সম্ভাব্য সন্দেহভাজন। এক ঘণ্টা পড়া।"}, k: "warn", unless: "bisect"},
          {t: {en: "git bisect finds commit a3f9e1", bn: "git bisect খুঁজে পায় কমিট a3f9e1"}, d: {en: "\"Add cancelled items\" changed SUM() so it returns NULL when no rows match.", bn: "\"বাতিল আইটেম যোগ\" কমিট SUM() এমনভাবে বদলেছে যে কোনো রো না মিললে NULL ফেরত দেয়।"}, k: "good", need: "bisect"},
          {t: {en: "Fix at the source: COALESCE(SUM(...), 0)", bn: "উৎসেই ফিক্স: COALESCE(SUM(...), 0)"}, d: {en: "The test passes. The app also handles null safely, as a second guard.", bn: "টেস্ট পাস। দ্বিতীয় সুরক্ষা হিসেবে অ্যাপও null নিরাপদে সামলায়।"}, k: "good", need: ["repro", "bisect"]}
        ],
        base: {en: "Same agent, same codebase. The difference is what you ask it to prove before it changes anything.", bn: "একই এজেন্ট, একই কোডবেস। পার্থক্য হলো কিছু বদলানোর আগে তাকে কী প্রমাণ করতে বলছেন।"},
        notes: [
          {id: "repro", t: {en: "A test that fails now and passes after the fix is your proof. Keep it forever as a regression test.", bn: "যে টেস্ট এখন ফেইল আর ফিক্স-এর পরে পাস, সেটাই আপনার প্রমাণ। রিগ্রেশন টেস্ট হিসেবে চিরকাল রেখে দিন।"}},
          {id: "bisect", t: {en: "git bisect does a binary search through history. 100 commits take about 7 checks.", bn: "git bisect ইতিহাসে বাইনারি সার্চ করে। ১০০টা কমিটে প্রায় ৭ বার যাচাই লাগে।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "In SQL, SUM over zero rows gives NULL, not 0. That surprise is behind many real bugs.", bn: "SQL-এ শূন্য রো-এর SUM দেয় NULL, ০ না। অনেক সত্যিকারের বাগের পেছনে আছে এই চমক।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "protect",
      tag: {en: "Decision 2 of 3 · Protect", bn: "সিদ্ধান্ত ২/৩ · সুরক্ষা"},
      h: {en: "What goes to the agent?", bn: "এজেন্টের কাছে কী যাবে?"},
      p: {en: "Sifat collects evidence. Tap what he should give the agent.", bn: "সিফাত প্রমাণ জোগাড় করে। এজেন্টকে কী দেওয়া উচিত, সেগুলোতে চাপুন।"},
      on: {en: "Give", bn: "দাও"}, off: {en: "Keep", bn: "রাখো"}, onIcon: "📎", offIcon: "·",
      doneBtn: {en: "Send the evidence", bn: "প্রমাণ পাঠান"},
      resH: {en: "Your evidence, compared with Tania apu's", bn: "আপনার প্রমাণ, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "The full stack trace", bn: "পুরো স্ট্যাক ট্রেস"}, why: {en: "It points to the exact file and line.", bn: "ঠিক কোন ফাইলের কোন লাইন, তা দেখিয়ে দেয়।"}},
        {k: "yes", t: {en: "One failing API response, with names and phones replaced by fake ones", bn: "একটা ফেইল API রেসপন্স, নাম আর ফোন নম্বর নকল দিয়ে বদলানো"}, why: {en: "The exact shape that breaks, without customers' personal data.", bn: "ঠিক যে আকারে ভাঙে, কাস্টমারদের ব্যক্তিগত ডেটা ছাড়া।"}},
        {k: "yes", t: {en: "\"Worked on Friday, broken since Monday's deploy\"", bn: "\"শুক্রবার চলছিল, সোমবারের ডিপ্লয় থেকে নষ্ট\""}, why: {en: "Narrows the search to a few commits.", bn: "খোঁজটা কয়েকটা কমিটে সীমিত করে দেয়।"}},
        {k: "no", t: {en: "A copy of the production database", bn: "প্রোডাকশন ডেটাবেসের একটা কপি"}, why: {en: "Every customer's data, for one bug. Never.", bn: "একটা বাগের জন্য সব কাস্টমারের ডেটা। কখনো না।"}},
        {k: "no", t: {en: "The production database password, \"to check directly\"", bn: "প্রোডাকশন ডেটাবেসের পাসওয়ার্ড, \"সরাসরি দেখার জন্য\""}, why: {en: "An agent with live write access can do real damage. Use a local copy with fake data.", bn: "লাইভে লেখার অনুমতি পাওয়া এজেন্ট সত্যিকারের ক্ষতি করতে পারে। নকল ডেটাসহ লোকাল কপি ব্যবহার করুন।"}},
        {k: "no", t: {en: "\"Karim bhai is very angry, hurry\"", bn: "\"করিম ভাই খুব রেগে আছেন, তাড়াতাড়ি\""}, why: {en: "Pressure in the prompt pushes the model toward quick patches, not causes.", bn: "প্রম্পটে চাপ দিলে মডেল কারণ খোঁজার বদলে দ্রুত জোড়াতালির দিকে যায়।"}}
      ],
      good: {en: "The agent had exactly what it needed, and no customer's phone number left the building.", bn: "এজেন্ট ঠিক যা দরকার তা-ই পেল, আর কোনো কাস্টমারের ফোন নম্বর বাইরে গেল না।"},
      miss: {en: "Without a key clue, the agent guessed for an hour.", bn: "একটা মূল সূত্র না থাকায় এজেন্ট এক ঘণ্টা আন্দাজ করল।"},
      over: {en: "Some of what you sent was customer data or access the agent didn't need.", bn: "আপনি যা পাঠালেন তার কিছু ছিল কাস্টমারের ডেটা বা এমন অনুমতি যা এজেন্টের দরকার ছিল না।"},
      learnH: {en: "Minimum evidence, maximum signal", bn: "কম প্রমাণ, বেশি সংকেত"},
      learn: [
        {en: "One real example with fake personal details beats a thousand rows of real data.", bn: "নকল ব্যক্তিগত ডেটাসহ একটা আসল উদাহরণ হাজারটা আসল রো-এর চেয়ে ভালো।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "quality",
      tag: {en: "Decision 3 of 3 · Quality", bn: "সিদ্ধান্ত ৩/৩ · কোয়ালিটি"},
      h: {en: "Which fix ships?", bn: "কোন ফিক্স যাবে?"},
      p: {en: "The cause is clear. The agent offers fixes.", bn: "কারণ পরিষ্কার। এজেন্ট কয়েকটা ফিক্স প্রস্তাব করে।"},
      mock: {type: "code", file: "orders.sql", start: 12, lines: [
        {t: "-  SUM(i.price * i.qty) AS total", del: true},
        {t: "+  COALESCE(SUM(i.price * i.qty), 0) AS total", add: true, note: {en: "0 when every item is cancelled", bn: "সব আইটেম বাতিল হলে ০"}}
      ]},
      q: {en: "What ships today?", bn: "আজ কী যাবে?"},
      opts: [
        {id: "app", s: 30, t: {en: "Only the app fix: treat null as 0 in Flutter.", bn: "শুধু অ্যাপের ফিক্স: Flutter-এ null-কে ০ ধরা।"},
         res: {en: "The app is fine. The React site and the reports still get null and show \"NaN tk\".", bn: "অ্যাপ ঠিক। React সাইট আর রিপোর্ট এখনো null পায় আর দেখায় \"NaN টাকা\"।"}},
        {id: "both", s: 100, t: {en: "The SQL fix, the failing test now passing, plus a safe null check in the app. One small pull request.", bn: "SQL-এর ফিক্স, আগের ফেইল টেস্ট এখন পাস, আর অ্যাপে নিরাপদ null চেক। একটা ছোট পুল রিকোয়েস্ট।"},
         res: {en: "Every client gets 0 from the server. The test guards it. The app won't crash even if another null slips through.", bn: "সার্ভার থেকে প্রতিটা ক্লায়েন্ট ০ পায়। টেস্ট পাহারা দেয়। আরেকটা null এলেও অ্যাপ ক্র্যাশ করবে না।"}},
        {id: "revert", s: 40, t: {en: "Revert the whole \"cancelled items\" feature.", bn: "পুরো \"বাতিল আইটেম\" ফিচার ফিরিয়ে নেওয়া।"},
         res: {en: "The crash goes away, and so does a feature Karim bhai asked for. A fair emergency move, but not the fix.", bn: "ক্র্যাশ চলে যায়, সাথে করিম ভাইয়ের চাওয়া একটা ফিচারও। জরুরি অবস্থায় চলে, কিন্তু এটা ফিক্স না।"}},
        {id: "rewrite", s: 0, t: {en: "Accept the agent's offer to \"modernise\" the whole orders module while it's there.", bn: "এজেন্টের প্রস্তাব মেনে নেওয়া, \"যেহেতু আছেই\" পুরো অর্ডার মডিউল \"আধুনিক\" করে দেওয়া।"},
         res: {en: "A 1,400-line change for a one-line bug. Two new bugs arrive with it.", bn: "এক লাইনের বাগে ১,৪০০ লাইনের পরিবর্তন। সাথে আসে দুটো নতুন বাগ।"}}
      ],
      after: {h: {en: "Fix it where it starts", bn: "যেখানে শুরু, সেখানেই ঠিক করুন"}, t: {en: "One API, three clients. A fix in the API fixes all three. A guard in each client is a second layer, not a replacement.", bn: "একটা API, তিনটা ক্লায়েন্ট। API-তে ফিক্স করলে তিনটাই ঠিক। প্রতিটা ক্লায়েন্টে সুরক্ষা হলো দ্বিতীয় স্তর, বিকল্প না।"}},
      learnH: {en: "Keep the fix small", bn: "ফিক্স ছোট রাখুন"},
      learn: [
        {en: "A bug fix should be easy to review and easy to undo. Refactoring is a separate pull request, on a calmer day.", bn: "বাগের ফিক্স রিভিউ করা আর ফিরিয়ে নেওয়া সহজ হওয়া উচিত। রিফ্যাক্টরিং আলাদা পুল রিকোয়েস্ট, শান্ত কোনো দিনে।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "git bisect in five minutes", bn: "পাঁচ মিনিটে git bisect"},
      p: {en: "Pick any repo with some history. Mark a commit you know is good and the current one as bad. Git checks out the middle; you test and say good or bad.",
          bn: "কিছু ইতিহাসসহ যেকোনো রিপো নিন। যে কমিট ঠিক ছিল জানেন সেটাকে good আর বর্তমানটাকে bad বলুন। Git মাঝেরটা খোলে; আপনি টেস্ট করে good বা bad বলেন।"},
      mock: {type: "term", title: "terminal", lines: [
        {t: "$ git bisect start", k: "cmd"},
        {t: "$ git bisect bad", k: "cmd"},
        {t: "$ git bisect good v1.4.0", k: "cmd"},
        {t: "Bisecting: 23 revisions left to test after this (roughly 5 steps)", k: "dim"},
        {t: "$ git bisect run npm test -- orders", k: "cmd"},
        {t: "a3f9e1c is the first bad commit", k: "warn"},
        {t: "    Add cancelled items to order totals", k: "dim"},
        {t: "$ git bisect reset", k: "cmd"}
      ]},
      p2: {en: "With git bisect run, git runs your test at each step by itself. This is where the failing test from Decision 1 pays off twice.",
           bn: "git bisect run দিলে git প্রতিটা ধাপে নিজেই আপনার টেস্ট চালায়। এখানেই সিদ্ধান্ত ১-এর ফেইল টেস্ট দুবার কাজে লাগে।"},
      note: {en: "You can ask an agent to run bisect for you. Read the commit it names before you believe the story it tells about it.", bn: "এজেন্টকে দিয়েও bisect চালাতে পারেন। সে কোন কমিটের নাম বলছে, তা নিয়ে তার গল্প বিশ্বাস করার আগে কমিটটা পড়ুন।"}
    },
    {
      type: "outcome",
      h: {en: "Monday evening", bn: "সোমবার সন্ধ্যা"},
      p: {en: "Karim bhai checks the order history on his own phone.", bn: "করিম ভাই নিজের ফোনে অর্ডার হিস্ট্রি দেখেন।"},
      events: [
        {when: {en: "Morning", bn: "সকাল"}, choice: "d1", good: ["repro"], texts: {
          fix: {en: "The crash stopped, but 0 tk totals confused two shops until lunch.", bn: "ক্র্যাশ থামল, কিন্তু ০ টাকার মোট দুপুর পর্যন্ত দুটো দোকানকে বিভ্রান্ত করল।"},
          catch: {en: "Empty order lists for half the day. Owners thought their data was deleted.", bn: "অর্ধেক দিন অর্ডারের তালিকা খালি। মালিকেরা ভাবলেন তাদের ডেটা মুছে গেছে।"},
          repro: {en: "By 10 am the bug could be triggered on demand, with a test.", bn: "সকাল ১০টার মধ্যেই টেস্টসহ বাগটা চাইলেই ঘটানো যাচ্ছিল।"},
          reinstall: {en: "Three reinstalls, three angry calls, no progress.", bn: "তিনবার রিইনস্টল, তিনটা রাগী ফোন, কোনো অগ্রগতি নেই।"}
        }},
        {when: {en: "Midday", bn: "দুপুর"}, pick: "p1",
         good: {en: "The agent worked from fake data and a clear timeline. No customer data was shared.", bn: "এজেন্ট কাজ করল নকল ডেটা আর পরিষ্কার সময়রেখা দিয়ে। কোনো কাস্টমারের ডেটা শেয়ার হয়নি।"},
         bad: {en: "Customer details or live access went to a tool that didn't need them.", bn: "কাস্টমারের তথ্য বা লাইভ অনুমতি এমন টুলে গেল যার দরকার ছিল না।"}},
        {when: {en: "Evening", bn: "সন্ধ্যা"}, choice: "d2", good: ["both"], texts: {
          app: {en: "The app works. The website shows \"NaN tk\" on cancelled orders.", bn: "অ্যাপ চলে। ওয়েবসাইটে বাতিল অর্ডারে দেখায় \"NaN টাকা\"।"},
          both: {en: "Every screen shows 0 tk for fully cancelled orders. The test runs on every push.", bn: "সব স্ক্রিনে পুরো বাতিল অর্ডারে ০ টাকা দেখায়। প্রতিটা পুশে টেস্ট চলে।"},
          revert: {en: "Stable again, but cancelled items are gone until next week.", bn: "আবার স্থির, কিন্তু বাতিল আইটেম আগামী সপ্তাহ পর্যন্ত নেই।"},
          rewrite: {en: "Tania apu sends the 1,400-line pull request back unread.", bn: "তানিয়া আপু ১,৪০০ লাইনের পুল রিকোয়েস্ট না পড়েই ফেরত পাঠান।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in Sifat's fixes", bn: "সিফাতের সমাধানে তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. His fixes hide bugs.", bn: "কম। তার ফিক্স বাগ লুকায়।"},
        {en: "Growing. He finds causes, sometimes.", bn: "বাড়ছে। মাঝে মাঝে কারণ খুঁজে পায়।"},
        {en: "High. Every fix comes with a test that proves it.", bn: "বেশি। প্রতিটা ফিক্স-এর সাথে আসে প্রমাণসহ টেস্ট।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Reproduce first. Ask the agent for a failing test before any fix.", bn: "আগে ঘটিয়ে দেখুন। কোনো ফিক্স-এর আগে এজেন্টের কাছে ফেইল টেস্ট চান।"},
    {en: "Ask for the cause by name: \"why is it null?\", not \"stop the crash\".", bn: "নাম ধরে কারণ জানতে চান: \"null কেন?\", \"ক্র্যাশ থামাও\" না।"},
    {en: "Give evidence, not customer data. Fake the personal details.", bn: "প্রমাণ দিন, কাস্টমারের ডেটা না। ব্যক্তিগত ডেটা নকল করে দিন।"},
    {en: "Fix at the source, keep the change small, keep the test forever.", bn: "উৎসে ফিক্স করুন, পরিবর্তন ছোট রাখুন, টেস্টটা চিরকাল রাখুন।"}
  ],
  tryIt: {en: "Run git bisect on a repo you know, even with a fake bug you add yourself. Then try git bisect run with a test.",
          bn: "চেনা কোনো রিপোতে git bisect চালান, নিজে বসানো নকল বাগ দিয়ে হলেও। তারপর টেস্টসহ git bisect run চেষ্টা করুন।"},
  discuss: [
    {en: "When is a quick patch the right call? What must follow it?", bn: "কখন দ্রুত জোড়াতালিই সঠিক সিদ্ধান্ত? তার পরে কী অবশ্যই করতে হবে?"},
    {en: "What customer data do you see in your error logs today?", bn: "আজ আপনার এরর লগে কাস্টমারের কী কী ডেটা দেখা যায়?"},
    {en: "Why do agents prefer try/catch? How would you stop that in your project rules?", bn: "এজেন্ট কেন try/catch পছন্দ করে? প্রজেক্টের নিয়মে কীভাবে তা আটকাবেন?"}
  ],
  links: [
    {n: "git bisect", u: "https://git-scm.com/docs/git-bisect", d: {en: "Official docs, including bisect run.", bn: "অফিসিয়াল ডকুমেন্টেশন, bisect run সহ।"}},
    {n: "PostgreSQL: COALESCE", u: "https://www.postgresql.org/docs/current/functions-conditional.html", d: {en: "Turn NULL into a default value.", bn: "NULL-কে একটা ডিফল্ট মানে বদলানো।"}},
    {n: "Dart: sound null safety", u: "https://dart.dev/null-safety", d: {en: "How Flutter apps handle missing values.", bn: "Flutter অ্যাপ কীভাবে অনুপস্থিত মান সামলায়।"}},
    {n: "Flutter: debugging", u: "https://docs.flutter.dev/testing/debugging", d: {en: "Reading logs and stack traces.", bn: "লগ আর স্ট্যাক ট্রেস পড়া।"}},
    {n: "The Missing Semester: version control", u: "https://missing.csail.mit.edu/2020/version-control/", d: {en: "Free MIT lecture on how git really works.", bn: "git আসলে কীভাবে কাজ করে, MIT-র ফ্রি লেকচার।"}}
  ]
};
