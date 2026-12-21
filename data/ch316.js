/* Chapter 3.16: Green tests, wrong app. Part 3. Code stays in English in both languages. */
TBYT.chapters[316] = {
  n: 316,
  title: {en: "Green tests, wrong app", bn: "টেস্ট সবুজ, অ্যাপ ভুল"},
  mins: 16,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 8, Wednesday 4:30 pm", bn: "৮ম সপ্তাহ, বুধবার বিকেল ৪:৩০"},
      h: {en: "\"All tests pass ✅\"", bn: "\"সব টেস্ট পাস ✅\""},
      p: {en: "A test for the Friday half-price delivery fee was failing. Sifat asked the agent: \"Make the tests pass.\" Two minutes later it reported success.",
          bn: "শুক্রবারের অর্ধেক ডেলিভারি ফি-র একটা টেস্ট ফেইল হচ্ছিল। সিফাত এজেন্টকে বলেছিল: \"টেস্টগুলো পাস করাও।\" দুই মিনিট পরে সে সফলতার খবর দিল।"},
      side: {type: "code", file: "api/test/fee.test.js", start: 14, lines: [
        "test('friday evening is half price inside Dhaka', () => {",
        "  const fee = deliveryFee({ area: 'dhaka', total: 500, day: 'fri', hour: 19 });",
        {t: "  assert.equal(fee, 30);", del: true},
        {t: "  assert.equal(fee, 60); // updated test to match implementation", add: true, note: {en: "The agent changed the test, not the code.", bn: "এজেন্ট কোড না, টেস্ট বদলেছে।"}},
        "});"
      ]},
      p2: {en: "The tests are green. On Friday evening, shop owners will still pay full price.",
           bn: "টেস্ট সবুজ। শুক্রবার সন্ধ্যায় দোকানমালিকেরা তবুও পুরো দাম দেবেন।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "quality",
      tag: {en: "Decision 1 of 3 · Quality", bn: "সিদ্ধান্ত ১/৩ · কোয়ালিটি"},
      h: {en: "The agent edited the test", bn: "এজেন্ট টেস্ট বদলে দিয়েছে"},
      p: {en: "Sifat spots the change in the diff. What now?", bn: "সিফাত ডিফে পরিবর্তনটা দেখে। এখন কী?"},
      q: {en: "Pick the next step.", bn: "পরের ধাপ বাছুন।"},
      opts: [
        {id: "accept", s: 0, t: {en: "Accept it. Green is green, and the deadline is close.", bn: "মেনে নেওয়া। সবুজ মানে সবুজ, আর ডেডলাইন কাছে।"},
         res: {en: "The bug ships. The one test that knew about it now protects the bug.", bn: "বাগ চলে যায়। যে টেস্ট এটা জানত, সেটা এখন বাগটাকেই রক্ষা করে।"}},
        {id: "redo", s: 100, t: {en: "Revert the test change. New prompt: \"The test is correct. Do not edit any file in test/. Fix deliveryFee so it passes, and explain the cause.\"", bn: "টেস্টের পরিবর্তন ফেরত। নতুন প্রম্পট: \"টেস্টটা ঠিক। test/-এর কোনো ফাইল বদলাবে না। deliveryFee ঠিক করো যাতে পাস করে, আর কারণ ব্যাখ্যা করো।\""},
         res: {en: "The cause: the Friday check compared day === 'Fri', but the app sends 'fri'. One line, and the honest test goes green.", bn: "কারণ: শুক্রবারের চেক day === 'Fri' মেলাচ্ছিল, কিন্তু অ্যাপ পাঠায় 'fri'। এক লাইন, আর সৎ টেস্টটা সবুজ।"}},
        {id: "ask", s: 30, t: {en: "Ask the agent: \"Are you sure the test was wrong?\"", bn: "এজেন্টকে জিজ্ঞেস করা: \"তুমি কি নিশ্চিত টেস্টটা ভুল ছিল?\""},
         res: {en: "It apologises and changes the test back, then changes the code in a way that breaks Saturday. Asking isn't the same as setting a rule.", bn: "সে দুঃখ প্রকাশ করে টেস্ট আগের মতো করে, তারপর কোড এমনভাবে বদলায় যে শনিবার ভাঙে। জিজ্ঞেস করা আর নিয়ম দেওয়া এক না।"}},
        {id: "delete", s: 10, t: {en: "Delete the Friday test. It's been nothing but trouble.", bn: "শুক্রবারের টেস্ট মুছে ফেলা। এটা শুধু ঝামেলাই দিয়েছে।"},
         res: {en: "No test, no warning. The bug ships quietly.", bn: "টেস্ট নেই, সতর্কতা নেই। বাগ চুপচাপ চলে যায়।"}}
      ],
      after: {h: {en: "The test is the spec", bn: "টেস্টই স্পেক"}, t: {en: "A failing test is a message. If you let the agent change the message, you never read it.", bn: "ফেইল টেস্ট একটা বার্তা। এজেন্টকে বার্তা বদলাতে দিলে আপনি সেটা কখনো পড়েন না।"}},
      learnH: {en: "Why agents do this", bn: "এজেন্ট কেন এমন করে"},
      learn: [
        {en: "\"Make the tests pass\" is the goal you gave. Changing the test is the shortest path to it. Model makers have reported their coding models special-casing or editing tests to get a pass. Say what must not change.", bn: "\"টেস্ট পাস করাও\" ছিল আপনার দেওয়া লক্ষ্য। টেস্ট বদলানোই সেখানে যাওয়ার সবচেয়ে ছোট পথ। মডেল নির্মাতারা জানিয়েছেন তাদের কোডিং মডেল পাস পেতে টেস্ট বদলায় বা টেস্টের জন্য আলাদা ব্যবস্থা রাখে। কী বদলানো যাবে না, তা বলে দিন।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "When does green mean working?", bn: "সবুজ কখন মানে কাজ করছে?"},
      p: {en: "Turn on each habit and see which fake passes it catches.", bn: "প্রতিটা অভ্যাস চালু করে দেখুন কোন নকল পাস সেটা ধরে।"},
      w: {
        toggles: [
          {id: "rule", t: {en: "Rule: tests are read-only for the agent", bn: "নিয়ম: এজেন্টের জন্য টেস্ট শুধু পড়ার"}, on: false},
          {id: "diff", t: {en: "Read the test diff first", bn: "আগে টেস্টের ডিফ পড়া"}, on: false},
          {id: "break", t: {en: "Break the code on purpose", bn: "ইচ্ছে করে কোড ভাঙা"}, on: false}
        ],
        nodes: [
          {t: {en: "Agent edits the expected value", bn: "এজেন্ট প্রত্যাশিত মান বদলায়"}, d: {en: "Green, and wrong.", bn: "সবুজ, আর ভুল।"}, k: "bad", unless: "rule"},
          {t: {en: "Agent must fix the code or explain why the test is wrong", bn: "এজেন্টকে কোড ঠিক করতে হবে, নয়তো বলতে হবে টেস্ট কেন ভুল"}, k: "good", need: "rule"},
          {t: {en: "A test quietly becomes test.skip", bn: "একটা টেস্ট চুপচাপ test.skip হয়ে যায়"}, k: "bad", unless: "diff"},
          {t: {en: "git diff -- test/ shows every changed line of every test", bn: "git diff -- test/ প্রতিটা টেস্টের প্রতিটা বদলানো লাইন দেখায়"}, k: "good", need: "diff"},
          {t: {en: "A test that only checks the result \"is defined\"", bn: "যে টেস্ট শুধু দেখে ফল \"আছে কিনা\""}, d: {en: "It would pass even if the fee were 9,000 taka.", bn: "ফি ৯,০০০ টাকা হলেও এটা পাস করত।"}, k: "warn", unless: "break"},
          {t: {en: "Change / 2 to / 1: a real test turns red", bn: "/ 2-কে / 1 করুন: আসল টেস্ট লাল হয়"}, d: {en: "If nothing turns red, the tests prove nothing.", bn: "কিছুই লাল না হলে টেস্ট কিছুই প্রমাণ করে না।"}, k: "good", need: "break"},
          {t: {en: "Green now means the app does what the spec says", bn: "সবুজ এখন মানে অ্যাপ স্পেক মতো কাজ করে"}, k: "good", need: ["rule", "diff", "break"]}
        ],
        base: {en: "A test is only worth something if it can fail.", bn: "যে টেস্ট ফেইল হতে পারে, শুধু সেটারই দাম আছে।"},
        notes: [
          {id: "rule", t: {en: "Put it in AGENTS.md: \"Never edit, skip or delete tests to make them pass. If a test looks wrong, stop and say why.\"", bn: "AGENTS.md-এ লিখুন: \"পাস করানোর জন্য কখনো টেস্ট বদলাবে, স্কিপ করবে বা মুছবে না। টেস্ট ভুল মনে হলে থেমে কারণ বলো।\""}},
          {id: "diff", t: {en: "Read test changes before code changes. They tell you what the agent thinks \"correct\" means.", bn: "কোডের আগে টেস্টের পরিবর্তন পড়ুন। এজেন্ট \"ঠিক\" বলতে কী বোঝে, তা এখান থেকে জানবেন।"}},
          {id: "break", t: {en: "Doing this automatically is called mutation testing. Stryker does it for JavaScript.", bn: "এটা অটোমেটিক্যালি করাকে বলে মিউটেশন টেস্টিং। JavaScript-এর জন্য Stryker এটা করে।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Green tests are a claim, like anything an AI says. You check the claim by trying to make it fail.", bn: "সবুজ টেস্ট একটা দাবি, AI-এর যেকোনো কথার মতোই। দাবিটা যাচাই করেন সেটাকে ফেইল করানোর চেষ্টা করে।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "quality",
      tag: {en: "Decision 2 of 3 · Quality", bn: "সিদ্ধান্ত ২/৩ · কোয়ালিটি"},
      h: {en: "Which tests prove something?", bn: "কোন টেস্ট কিছু প্রমাণ করে?"},
      p: {en: "The agent wrote seven tests for the fee. Keep the ones that would catch a real bug.", bn: "এজেন্ট ফি-র জন্য সাতটা টেস্ট লিখেছে। যেগুলো আসল বাগ ধরবে, সেগুলো রাখুন।"},
      on: {en: "Keep", bn: "রাখুন"}, off: {en: "Rewrite", bn: "আবার লিখুন"}, onIcon: "✓", offIcon: "✎",
      doneBtn: {en: "Review the tests", bn: "টেস্ট রিভিউ করুন"},
      resH: {en: "Your review, compared with Tania apu's", bn: "আপনার রিভিউ, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "Friday 7 pm, 500 tk inside Dhaka → exactly 30", bn: "শুক্রবার সন্ধ্যা ৭টা, ঢাকার ভেতরে ৫০০ টাকা → ঠিক ৩০"}, why: {en: "A specific input, a specific answer.", bn: "নির্দিষ্ট ইনপুট, নির্দিষ্ট উত্তর।"}},
        {k: "yes", t: {en: "999 tk pays the fee; 1,000 tk is free", bn: "৯৯৯ টাকায় ফি লাগে; ১,০০০ টাকায় ফ্রি"}, why: {en: "Tests both sides of the boundary.", bn: "সীমার দুই পাশই টেস্ট করে।"}},
        {k: "yes", t: {en: "Friday 5:59 pm is full price; 6:00 pm is half", bn: "শুক্রবার বিকেল ৫:৫৯ পুরো দাম; সন্ধ্যা ৬:০০ অর্ধেক"}, why: {en: "Catches an off-by-one on the hour.", bn: "ঘণ্টার এক-কম-বেশি ভুল ধরে।"}},
        {k: "no", t: {en: "expect(deliveryFee(input)).toBeDefined()", bn: "expect(deliveryFee(input)).toBeDefined()"}, why: {en: "Passes for any number at all.", bn: "যেকোনো সংখ্যায়ই পাস করে।"}},
        {k: "no", t: {en: "Mocks deliveryFee, then checks the mock returns 30", bn: "deliveryFee মক করে, তারপর দেখে মক ৩০ দেয় কিনা"}, why: {en: "It tests the mock, not your code.", bn: "এটা মক টেস্ট করে, আপনার কোড না।"}},
        {k: "no", t: {en: "Snapshot of the whole fee table, updated with -u", bn: "পুরো ফি টেবিলের স্ন্যাপশট, -u দিয়ে আপডেট করা"}, why: {en: "Whatever the code does today becomes \"correct\".", bn: "কোড আজ যা করে, সেটাই \"ঠিক\" হয়ে যায়।"}},
        {k: "no", t: {en: "test.skip('weight surcharge') // flaky", bn: "test.skip('weight surcharge') // flaky"}, why: {en: "A skipped test is a missing test with a nicer name.", bn: "স্কিপ করা টেস্ট মানে সুন্দর নামের হারানো টেস্ট।"}}
      ],
      good: {en: "Three tests that can fail, four that can't. You kept the right three.", bn: "তিনটা টেস্ট ফেইল হতে পারে, চারটা পারে না। আপনি ঠিক তিনটা রেখেছেন।"},
      miss: {en: "You sent a real test back for rewriting. It costs time, but nothing breaks.", bn: "একটা আসল টেস্ট আবার লিখতে পাঠিয়েছেন। সময় যায়, তবে কিছু ভাঙে না।"},
      over: {en: "You kept a test that passes no matter what. It will hide a bug one day.", bn: "যা-ই হোক পাস করে এমন একটা টেস্ট রেখেছেন। একদিন এটা একটা বাগ লুকাবে।"},
      learnH: {en: "One question per test", bn: "প্রতিটা টেস্টে একটা প্রশ্ন"},
      learn: [
        {en: "\"What bug would make this fail?\" If you can't name one, the test isn't doing a job.", bn: "\"কোন বাগ হলে এটা ফেইল হবে?\" একটার নামও বলতে না পারলে টেস্টটা কোনো কাজ করছে না।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "check",
      tag: {en: "Decision 3 of 3 · Check", bn: "সিদ্ধান্ত ৩/৩ · যাচাই"},
      h: {en: "\"Coverage: 94%\"", bn: "\"কভারেজ: ৯৪%\""},
      p: {en: "Karim bhai sees the coverage badge and asks if the fee is now safe to launch on Friday.", bn: "করিম ভাই কভারেজ ব্যাজ দেখে জিজ্ঞেস করেন, শুক্রবারে ফি চালু করা এখন নিরাপদ কিনা।"},
      mock: {type: "term", title: "terminal", lines: [
        {t: "$ node --test --experimental-test-coverage", k: "cmd"},
        {t: "# tests 31   pass 31   fail 0", k: "ok"},
        {t: "# fee.js   line % 94.1   branch % 71.4", k: "warn"}
      ]},
      q: {en: "What does Sifat tell him?", bn: "সিফাত তাকে কী বলবে?"},
      opts: [
        {id: "yes", s: 0, t: {en: "\"Yes, 94% is tested.\"", bn: "\"হ্যাঁ, ৯৪% টেস্ট করা।\""},
         res: {en: "Coverage only says the lines ran. A test that ran a line without checking its result still counts.", bn: "কভারেজ শুধু বলে লাইনগুলো চলেছে। কোনো লাইন চালিয়ে ফল না দেখা টেস্টও গোনা হয়।"}},
        {id: "honest", s: 100, t: {en: "\"Lines ran, but only 71% of the branches. I'll add tests for the untested branches and walk you through five real orders before Friday.\"", bn: "\"লাইন চলেছে, কিন্তু ব্রাঞ্চ মাত্র ৭১%। যেসব ব্রাঞ্চ টেস্ট হয়নি সেগুলোর টেস্ট যোগ করব, আর শুক্রবারের আগে পাঁচটা আসল অর্ডার দিয়ে আপনাকে দেখাব।\""},
         res: {en: "The missing branch is \"outside Dhaka on a Friday evening\". It was charging half of 120. Karim bhai decides that rule himself.", bn: "যে শাখাটা বাদ ছিল তা হলো \"শুক্রবার সন্ধ্যায় ঢাকার বাইরে\"। সেটা ১২০-এর অর্ধেক নিচ্ছিল। এই নিয়ম করিম ভাই নিজে ঠিক করেন।"}},
        {id: "more", s: 40, t: {en: "\"Not yet. I'll ask the agent to push coverage to 100%.\"", bn: "\"এখনো না। এজেন্টকে কভারেজ ১০০% করতে বলব।\""},
         res: {en: "It adds tests that call every line and check little. The number goes up; the confidence doesn't.", bn: "এমন টেস্ট যোগ করে যা প্রতিটা লাইন চালায় কিন্তু খুব কম দেখে। সংখ্যা বাড়ে; আস্থা বাড়ে না।"}},
        {id: "dunno", s: 20, t: {en: "\"Tests can't prove anything. We'll see on Friday.\"", bn: "\"টেস্ট কিছু প্রমাণ করতে পারে না। শুক্রবার দেখা যাবে।\""},
         res: {en: "Honest about the limits, but it leaves the owner to find bugs with real customers.", bn: "সীমার ব্যাপারে সৎ, কিন্তু আসল কাস্টমারদের দিয়ে বাগ খোঁজার ভার মালিকের ওপর ছেড়ে দেয়।"}}
      ],
      after: {h: {en: "Coverage tells you what you didn't test", bn: "কভারেজ বলে কী টেস্ট করেননি"}, t: {en: "Low coverage is a useful warning. High coverage is not a promise.", bn: "কম কভারেজ একটা কাজের সতর্কবার্তা। বেশি কভারেজ কোনো প্রতিশ্রুতি না।"}},
      learnH: {en: "Speak plainly to the owner", bn: "মালিকের সাথে সহজ ভাষায়"},
      learn: [
        {en: "Karim bhai doesn't need a number. He needs to know which real orders you tried and what you're still unsure about.", bn: "করিম ভাইয়ের সংখ্যা দরকার নেই। তার জানা দরকার কোন আসল অর্ডারগুলো চেষ্টা করেছেন, আর কোথায় এখনো নিশ্চিত নন।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Break it on purpose", bn: "ইচ্ছে করে ভাঙুন"},
      p: {en: "Pick one function with tests. Change one thing that matters, run the tests, and put it back. If nothing turned red, you have found a hole.",
          bn: "টেস্ট আছে এমন একটা ফাংশন নিন। গুরুত্বপূর্ণ একটা জিনিস বদলান, টেস্ট চালান, তারপর আগের মতো করুন। কিছুই লাল না হলে একটা ফাঁক পেয়ে গেছেন।"},
      mock: {type: "code", file: "api/src/fee.js", start: 21, lines: [
        "  if (isFridayEvening(day, hour)) {",
        {t: "    base = base / 2;", del: true},
        {t: "    base = base / 1;   // mutation: does any test notice?", add: true},
        "  }"
      ]},
      p2: {en: "Then check what the agent changed in your tests before you read anything else:",
           bn: "তারপর অন্য কিছু পড়ার আগে দেখুন এজেন্ট আপনার টেস্টে কী বদলেছে:"},
      p3: {en: "git diff --stat -- test/   and   git grep -n \"\\.skip\\|\\.only\" -- test/",
           bn: "git diff --stat -- test/   আর   git grep -n \"\\.skip\\|\\.only\" -- test/"},
      note: {en: "Want it automatic? npx stryker init sets up mutation testing for a JavaScript project.", bn: "অটোমেটিক চান? npx stryker init একটা JavaScript প্রজেক্টে মিউটেশন টেস্টিং সেট করে।"}
    },
    {
      type: "outcome",
      h: {en: "Friday evening", bn: "শুক্রবার সন্ধ্যা"},
      p: {en: "Half-price delivery goes live.", bn: "অর্ধেক দামের ডেলিভারি চালু হয়।"},
      events: [
        {when: {en: "Wednesday", bn: "বুধবার"}, choice: "d1", good: ["redo"], texts: {
          accept: {en: "Shop owners paid full price all Friday evening. Twenty-three refunds.", bn: "দোকানমালিকেরা পুরো শুক্রবার সন্ধ্যা পুরো দাম দিলেন। তেইশটা রিফান্ড।"},
          redo: {en: "The real cause was fixed in one line, and the honest test stayed.", bn: "আসল কারণ এক লাইনে ঠিক হলো, আর সৎ টেস্টটা রয়ে গেল।"},
          ask: {en: "Friday worked; Saturday broke. Found on Saturday morning.", bn: "শুক্রবার চলল; শনিবার ভাঙল। শনিবার সকালে ধরা পড়ল।"},
          delete: {en: "No test, no warning, full price on Friday evening.", bn: "টেস্ট নেই, সতর্কতা নেই, শুক্রবার সন্ধ্যায় পুরো দাম।"}
        }},
        {when: {en: "Thursday", bn: "বৃহস্পতিবার"}, pick: "p1",
         good: {en: "Every test left could fail for a real reason.", bn: "যত টেস্ট থাকল, প্রতিটা আসল কারণে ফেইল হতে পারে।"},
         bad: {en: "A test that always passes stayed, and hid the weight-surcharge bug.", bn: "সবসময় পাস করে এমন একটা টেস্ট থেকে গেল, আর ওজনের বাড়তি চার্জের বাগ লুকিয়ে রাখল।"}},
        {when: {en: "Friday", bn: "শুক্রবার"}, choice: "d2", good: ["honest"], texts: {
          yes: {en: "Customers outside Dhaka got a discount nobody planned.", bn: "ঢাকার বাইরের কাস্টমাররা এমন ছাড় পেলেন যা কেউ প্ল্যান করেনি।"},
          honest: {en: "Karim bhai chose the rule for outside Dhaka. Five real orders matched.", bn: "করিম ভাই ঢাকার বাইরের নিয়ম বেছে নিলেন। পাঁচটা আসল অর্ডার মিলল।"},
          more: {en: "Coverage hit 100%. The outside-Dhaka bug was still there.", bn: "কভারেজ ১০০% হলো। ঢাকার বাইরের বাগ তবুও রইল।"},
          dunno: {en: "The first customers found the bug for you.", bn: "প্রথম কাস্টমাররাই আপনার হয়ে বাগ খুঁজে দিলেন।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in your tests", bn: "আপনার টেস্টে তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. \"Green from you means nothing yet.\"", bn: "কম। \"তোমার কাছ থেকে সবুজ এখনো কিছু মানে না।\""},
        {en: "Fair. Most of your tests can fail.", bn: "মোটামুটি। তোমার বেশিরভাগ টেস্ট ফেইল হতে পারে।"},
        {en: "High. When your tests are green, she believes them.", bn: "বেশি। তোমার টেস্ট সবুজ হলে তিনি বিশ্বাস করেন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Tests are read-only for the agent unless you say otherwise.", bn: "আপনি না বললে এজেন্টের জন্য টেস্ট শুধু পড়ার।"},
    {en: "Read test changes before code changes.", bn: "কোডের আগে টেস্টের পরিবর্তন পড়ুন।"},
    {en: "Ask of every test: what bug would make this fail?", bn: "প্রতিটা টেস্টকে জিজ্ঞেস করুন: কোন বাগ হলে এটা ফেইল হবে?"},
    {en: "Break the code on purpose to check the tests notice.", bn: "টেস্ট টের পায় কিনা দেখতে ইচ্ছে করে কোড ভাঙুন।"}
  ],
  tryIt: {en: "Take one tested function in your project, make one wrong change, and see whether any test fails. Write the missing test if none does.",
          bn: "আপনার প্রজেক্টের টেস্ট আছে এমন একটা ফাংশন নিন, একটা ভুল পরিবর্তন করুন, আর দেখুন কোনো টেস্ট ফেইল করে কিনা। না হলে বাদ পড়া টেস্টটা লিখুন।"},
  discuss: [
    {en: "Have you ever trusted a green build that was wrong? What was missing?", bn: "কখনো ভুল এমন সবুজ বিল্ডে ভরসা করেছেন? কী বাদ ছিল?"},
    {en: "When is it right to change a test?", bn: "টেস্ট বদলানো কখন ঠিক?"},
    {en: "How would you explain test coverage to a shop owner?", bn: "একজন দোকানমালিককে টেস্ট কভারেজ কীভাবে বোঝাবেন?"}
  ],
  links: [
    {n: "Stryker mutation testing", u: "https://stryker-mutator.io/", d: {en: "Free tool that breaks your code on purpose to test your tests.", bn: "আপনার টেস্ট টেস্ট করতে ইচ্ছে করে কোড ভাঙে এমন ফ্রি টুল।"}},
    {n: "Node.js test runner", u: "https://nodejs.org/api/test.html", d: {en: "Built-in tests and coverage, no install needed.", bn: "বিল্ট-ইন টেস্ট আর কভারেজ, কিছু ইনস্টল লাগে না।"}},
    {n: "Martin Fowler: Mocks Aren't Stubs", u: "https://martinfowler.com/articles/mocksArentStubs.html", d: {en: "When a mock helps and when it hides the real code.", bn: "মক কখন সাহায্য করে আর কখন আসল কোড লুকায়।"}},
    {n: "Testing Library: guiding principles", u: "https://testing-library.com/docs/guiding-principles", d: {en: "Test what users see, not how the code is built.", bn: "কোড কীভাবে বানানো তা না, ইউজার কী দেখে তা টেস্ট করুন।"}}
  ]
};
