/* Chapter 3.9: From "keep it simple" to a proposal. Part 3. Code stays in English in both languages. */
TBYT.chapters[309] = {
  n: 309,
  title: {en: "From \"keep it simple\" to a proposal", bn: "\"সহজ রাখো\" থেকে একটা প্রস্তাব"},
  mins: 18,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 5, Wednesday 8:15 pm", bn: "৫ম সপ্তাহ, বুধবার রাত ৮:১৫"},
      h: {en: "A voice note from Karim bhai", bn: "করিম ভাইয়ের ভয়েস মেসেজ"},
      p: {en: "Karim bhai has a worry: his regular customers have started buying at the new supermarket on the corner.",
          bn: "করিম ভাইয়ের একটা দুশ্চিন্তা: তার নিয়মিত কাস্টমাররা মোড়ের নতুন সুপারমার্কেটে কেনাকাটা শুরু করেছেন।"},
      side: {type: "phone", app: "wa", name: {en: "Karim bhai", bn: "করিম ভাই"}, msgs: [
        {t: {en: "🎤 0:42 \"Sifat, people who buy from me often should get something. Points or whatever. Keep it simple, ok? The old customers don't use apps much.\"", bn: "🎤 ০:৪২ \"সিফাত, যারা আমার কাছ থেকে নিয়মিত কেনে তারা যেন কিছু পায়। পয়েন্ট বা যা-ই হোক। সহজ রাখবা, ঠিক আছে? পুরোনো কাস্টমাররা অ্যাপ তেমন চালায় না।\""}, time: "20:15"}
      ]},
      p2: {en: "Sifat could type \"add a loyalty program\" into his agent right now. By midnight there would be a lot of code.",
           bn: "সিফাত এখনই এজেন্টে লিখে দিতে পারে \"একটা লয়্যালটি প্রোগ্রাম যোগ করো\"। মাঝরাতের মধ্যে অনেক কোড তৈরি হয়ে যাবে।"},
      p3: {en: "The question is whether it would be the right code.", bn: "প্রশ্ন হলো, সেটা সঠিক কোড হবে কিনা।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "spec",
      tag: {en: "Decision 1 of 3 · Spec", bn: "সিদ্ধান্ত ১/৩ · স্পেক"},
      h: {en: "What happens next?", bn: "এরপর কী?"},
      p: {en: "It's late, and Karim bhai said \"simple\".", bn: "রাত হয়ে গেছে, আর করিম ভাই বলেছেন \"সহজ\"।"},
      q: {en: "Pick Sifat's next step.", bn: "সিফাতের পরের পদক্ষেপ বাছুন।"},
      opts: [
        {id: "build", s: 0, t: {en: "Paste the voice note's text into the agent and let it build overnight.", bn: "ভয়েস মেসেজের লেখাটা এজেন্টে পেস্ট করে সারারাত বানাতে দেওয়া।"},
         res: {en: "By morning: points, three member tiers, expiry dates, referral codes and a new login screen. Nothing Karim bhai described.", bn: "সকালের মধ্যে: পয়েন্ট, তিন স্তরের সদস্যপদ, মেয়াদের তারিখ, রেফারেল কোড আর নতুন লগইন স্ক্রিন। করিম ভাই যা বলেছিলেন তার কিছুই না।"}},
        {id: "list", s: 30, t: {en: "Have the AI write 20 questions and send them all to Karim bhai on WhatsApp.", bn: "AI-কে দিয়ে ২০টা প্রশ্ন লিখিয়ে সবগুলো হোয়াটসঅ্যাপে করিম ভাইকে পাঠানো।"},
         res: {en: "Karim bhai answers three of them with \"you decide\". The rest he never reads.", bn: "করিম ভাই তিনটার উত্তর দেন \"তুমি ঠিক করো\"। বাকিগুলো কখনো পড়েনই না।"}},
        {id: "call", s: 100, t: {en: "Ask the AI for the five questions that would change the design most, then call Karim bhai for 15 minutes tomorrow.", bn: "AI-কে জিজ্ঞেস করা কোন পাঁচটা প্রশ্নের উত্তর ডিজাইন সবচেয়ে বেশি বদলাবে, তারপর কাল ১৫ মিনিট করিম ভাইকে ফোন করা।"},
         res: {en: "On the call: \"Every 10th order, 50 taka off. Customers know it by their phone number. No app needed.\" That's the whole idea.", bn: "ফোনে: \"প্রতি ১০ম অর্ডারে ৫০ টাকা ছাড়। কাস্টমাররা ফোন নম্বর দিয়েই চিনবে। অ্যাপ লাগবে না।\" পুরো ধারণা এটুকুই।"}},
        {id: "copy", s: 10, t: {en: "Copy the coin system from a big shopping app. It works for them.", bn: "বড় কোনো শপিং অ্যাপের কয়েন সিস্টেম নকল করা। ওদের তো কাজ করে।"},
         res: {en: "Built for millions of app users. Karim bhai's customers phone in their orders.", bn: "লাখো অ্যাপ ইউজারের জন্য বানানো। করিম ভাইয়ের কাস্টমাররা ফোনে অর্ডার দেন।"}}
      ],
      after: {h: {en: "The shortest path to the right thing", bn: "ঠিক জিনিসে পৌঁছানোর সবচেয়ে ছোট পথ"}, t: {en: "Fifteen minutes of talking saved days of building the wrong thing. AI was most useful for finding which questions mattered.", bn: "পনেরো মিনিটের কথা ভুল জিনিস বানানোর কয়েক দিন বাঁচিয়ে দিল। কোন প্রশ্নগুলো জরুরি, তা খুঁজতেই AI সবচেয়ে কাজে লাগল।"}},
      learnH: {en: "\"Simple\" is not a spec", bn: "\"সহজ\" কোনো স্পেক না"},
      learn: [
        {en: "Everyone means something different by simple. Ask what it looks like on a normal day for one real customer.", bn: "সহজ বলতে প্রত্যেকে আলাদা জিনিস বোঝায়। একজন সত্যিকারের কাস্টমারের সাধারণ একটা দিনে সেটা দেখতে কেমন, তা জিজ্ঞেস করুন।"},
        {en: "Agents fill gaps with the most common pattern they've seen. For loyalty programs that's points, tiers and expiry, the big-company version.", bn: "এজেন্ট ফাঁক ভরে তার দেখা সবচেয়ে প্রচলিত প্যাটার্ন দিয়ে। লয়্যালটি প্রোগ্রামে সেটা হলো পয়েন্ট, স্তর আর মেয়াদ, বড় কোম্পানির ভার্সন।"}
      ]
    },
    {
      type: "hood",
      anim: "builder",
      tag: {en: "How it works", bn: "কীভাবে কাজ করে"},
      h: {en: "What the agent builds from what you give it", bn: "যা দেন, তা দিয়ে এজেন্ট কী বানায়"},
      p: {en: "Add each part of a spec to Sifat's request and watch the plan change.", bn: "সিফাতের রিকোয়েস্টে স্পেকের প্রতিটা অংশ যোগ করুন, আর দেখুন প্ল্যান কীভাবে বদলায়।"},
      w: {
        promptL: {en: "Sifat's request to the agent", bn: "এজেন্টের কাছে সিফাতের রিকোয়েস্ট"},
        outL: {en: "The agent's build plan", bn: "এজেন্টের তৈরির প্ল্যান"},
        meterL: {en: "Could be any shop's app", bn: "যেকোনো দোকানের অ্যাপ হতে পারে"},
        base: {en: "Add a loyalty program. Keep it simple.", bn: "একটা লয়্যালটি প্রোগ্রাম যোগ করো। সহজ রাখো।"},
        reset: {en: "Start again", bn: "আবার শুরু"},
        chips: [
          {id: "who", t: {en: "Who", bn: "কার জন্য"}, add: {en: "Users: regular customers who order by phone or WhatsApp, and the shop owner who takes the order in our dashboard.", bn: "ইউজার: যে নিয়মিত কাস্টমাররা ফোন বা হোয়াটসঅ্যাপে অর্ডার দেন, আর যে দোকানমালিক আমাদের ড্যাশবোর্ডে অর্ডার নেন।"}},
          {id: "why", t: {en: "Why", bn: "কেন"}, add: {en: "Problem: regulars are moving to a supermarket. Success: more of them still order here after 2 months.", bn: "সমস্যা: নিয়মিত কাস্টমাররা সুপারমার্কেটে চলে যাচ্ছেন। সফলতা: ২ মাস পরেও তাদের বেশিরভাগ এখানেই অর্ডার দেন।"}},
          {id: "what", t: {en: "Scope", bn: "পরিধি"}, add: {en: "Scope: every 10th completed order gets 50 tk off, matched by phone number.", bn: "পরিধি: প্রতি ১০ম সম্পন্ন অর্ডারে ৫০ টাকা ছাড়, ফোন নম্বর দিয়ে মেলানো।"}},
          {id: "not", t: {en: "Not now", bn: "এখন না"}, add: {en: "Out of scope: customer app login, points, tiers, expiry, referrals.", bn: "পরিধির বাইরে: কাস্টমারের অ্যাপ লগইন, পয়েন্ট, স্তর, মেয়াদ, রেফারেল।"}},
          {id: "done", t: {en: "Done when", bn: "কখন শেষ"}, add: {en: "Done when: the acceptance tests in loyalty.spec.md pass.", bn: "শেষ যখন: loyalty.spec.md-এর গ্রহণযোগ্যতার টেস্টগুলো পাস করবে।"}}
        ],
        lines: [
          {need: "who", gen: {en: "1. New customer login screen with OTP", bn: "১. OTP সহ কাস্টমারের নতুন লগইন স্ক্রিন"},
           good: {en: "1. In the dashboard's order screen, show \"Order 7 of 10\" next to the phone number", bn: "১. ড্যাশবোর্ডের অর্ডার স্ক্রিনে ফোন নম্বরের পাশে দেখাও \"১০টার মধ্যে ৭ নম্বর অর্ডার\""}},
          {need: "what", gen: {en: "2. Points engine: 1 point per 10 tk, Silver, Gold and Platinum tiers", bn: "২. পয়েন্ট ইঞ্জিন: প্রতি ১০ টাকায় ১ পয়েন্ট, সিলভার, গোল্ড আর প্লাটিনাম স্তর"},
           good: {en: "2. On the 10th completed order, apply 50 tk off automatically and print it on the receipt", bn: "২. ১০ম সম্পন্ন অর্ডারে অটোমেটিক্যালি ৫০ টাকা ছাড় আর রসিদে তা ছাপা"}},
          {need: "not", gen: {en: "3. Points expire after 12 months, with reminder emails", bn: "৩. ১২ মাস পর পয়েন্টের মেয়াদ শেষ, রিমাইন্ডার ইমেইলসহ"}, good: null},
          {need: "not", gen: {en: "4. Referral codes and a share button", bn: "৪. রেফারেল কোড আর শেয়ার বাটন"}, good: null},
          {need: "why", gen: {en: "5. Analytics dashboard with 14 charts", bn: "৫. ১৪টা চার্টসহ অ্যানালিটিক্স ড্যাশবোর্ড"},
           good: {en: "3. One number for Karim bhai: how many regulars ordered this month versus last month", bn: "৩. করিম ভাইয়ের জন্য একটা সংখ্যা: এ মাসে আর গত মাসে কতজন নিয়মিত কাস্টমার অর্ডার দিয়েছেন"}},
          {need: "done", gen: {en: "Estimate: 3 weeks. Done when it feels complete.", bn: "আনুমানিক সময়: ৩ সপ্তাহ। শেষ হবে যখন সম্পূর্ণ মনে হবে।"},
           good: {en: "Estimate: 2 days. Done when the 6 acceptance tests pass.", bn: "আনুমানিক সময়: ২ দিন। শেষ হবে যখন ৬টা গ্রহণযোগ্যতার টেস্ট পাস করবে।"}}
        ],
        notes: {
          0: {en: "Nothing to go on, so the agent builds the loyalty program it has seen most often: a big app's.", bn: "কোনো তথ্য নেই, তাই এজেন্ট বানায় তার সবচেয়ে বেশি দেখা লয়্যালটি প্রোগ্রাম: বড় অ্যাপেরটা।"},
          5: {en: "Three tasks, two days, and a clear finish line. This is what Karim bhai meant by simple.", bn: "তিনটা কাজ, দুই দিন, আর পরিষ্কার শেষ রেখা। সহজ বলতে করিম ভাই এটাই বুঝিয়েছিলেন।"},
          _: {en: "Better. Whatever you haven't said is still filled with guesses.", bn: "আগের চেয়ে ভালো। যা বলেননি, সেখানে এখনো আন্দাজ বসানো।"}
        }
      },
      learnH: {en: "The idea", bn: "মূল কথা"},
      learn: [
        {en: "A one-page spec names who it's for, the problem, the scope, what's left out, and how you'll know it's done.", bn: "এক পাতার স্পেকে থাকে কার জন্য, সমস্যা কী, পরিধি, কী বাদ, আর কীভাবে বুঝবেন কাজ শেষ।"},
        {en: "\"Not now\" is the line that saves the most work. Agents never decide to build less on their own.", bn: "\"এখন না\" লাইনটাই সবচেয়ে বেশি কাজ বাঁচায়। এজেন্ট নিজে থেকে কখনো কম বানানোর সিদ্ধান্ত নেয় না।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "spec",
      tag: {en: "Decision 2 of 3 · Spec", bn: "সিদ্ধান্ত ২/৩ · স্পেক"},
      h: {en: "Which lines are testable?", bn: "কোন লাইনগুলো টেস্ট করা যায়?"},
      p: {en: "Sifat drafts acceptance criteria. Keep the ones a test could check with a clear yes or no.", bn: "সিফাত গ্রহণযোগ্যতার শর্তের ড্রাফট করে। যেগুলো একটা টেস্ট পরিষ্কার হ্যাঁ বা না দিয়ে যাচাই করতে পারে, সেগুলো রাখুন।"},
      on: {en: "Keep", bn: "রাখো"}, off: {en: "Rewrite", bn: "আবার লেখো"}, onIcon: "✓", offIcon: "✎",
      doneBtn: {en: "Finish the criteria", bn: "শর্তগুলো শেষ করুন"},
      resH: {en: "Your criteria, compared with Tania apu's", bn: "আপনার শর্ত, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "Given 9 completed orders from 01711000000, when the 10th is completed, then 50 tk is taken off it", bn: "ধরা যাক 01711000000 থেকে ৯টা সম্পন্ন অর্ডার আছে, যখন ১০ম অর্ডার সম্পন্ন হবে, তখন তা থেকে ৫০ টাকা কাটা হবে"}, why: {en: "Exact input, exact action, exact result.", bn: "নির্দিষ্ট ইনপুট, নির্দিষ্ট কাজ, নির্দিষ্ট ফল।"}},
        {k: "yes", t: {en: "Cancelled orders don't count toward the 10", bn: "বাতিল অর্ডার ১০-এর হিসাবে ধরা হবে না"}, why: {en: "A rule the agent would otherwise guess.", bn: "এমন নিয়ম যা নইলে এজেন্ট আন্দাজ করত।"}},
        {k: "yes", t: {en: "The discount line appears on the printed receipt and in the dashboard order view", bn: "ছাড়ের লাইনটা ছাপা রসিদে আর ড্যাশবোর্ডের অর্ডার ভিউতে দেখাবে"}, why: {en: "Easy to check, and it's what Karim bhai will look at.", bn: "যাচাই করা সহজ, আর করিম ভাই এটাই দেখবেন।"}},
        {k: "no", t: {en: "Customers should love it", bn: "কাস্টমাররা এটা পছন্দ করবেন"}, why: {en: "A hope, not a test. Put the 2-month goal in the problem section instead.", bn: "এটা আশা, টেস্ট না। বরং ২ মাসের লক্ষ্যটা সমস্যার অংশে লিখুন।"}},
        {k: "no", t: {en: "The design should be clean and modern", bn: "ডিজাইন পরিচ্ছন্ন আর আধুনিক হবে"}, why: {en: "Nobody can say yes or no to that. Name the screens and what they show.", bn: "এতে কেউ হ্যাঁ বা না বলতে পারে না। কোন স্ক্রিন, কী দেখাবে, তা লিখুন।"}},
        {k: "no", t: {en: "It should be fast", bn: "এটা দ্রুত হবে"}, why: {en: "Fast for whom, measured how? \"The order screen loads in under 1 second on a 4G phone\" would be testable.", bn: "কার জন্য দ্রুত, কীভাবে মাপা? \"৪জি ফোনে অর্ডার স্ক্রিন ১ সেকেন্ডের মধ্যে খোলে\" হলে টেস্ট করা যেত।"}}
      ],
      good: {en: "Every criterion can become a test, and the agent can't call the job done until they pass.", bn: "প্রতিটা শর্ত টেস্ট হতে পারে, আর সেগুলো পাস না করা পর্যন্ত এজেন্ট কাজ শেষ বলতে পারবে না।"},
      miss: {en: "A real rule is missing. The agent will guess it.", bn: "একটা আসল নিয়ম বাদ পড়েছে। এজেন্ট সেটা আন্দাজ করবে।"},
      over: {en: "Some kept lines are wishes. An agent will happily claim it met them.", bn: "রাখা কিছু লাইন আসলে ইচ্ছা। এজেন্ট খুশিমনে দাবি করবে সেগুলো পূরণ হয়েছে।"},
      learnH: {en: "Given, when, then", bn: "ধরা যাক, যখন, তখন"},
      learn: [
        {en: "Given a starting state, when something happens, then this exact result. The pattern turns wishes into tests.", bn: "একটা শুরুর অবস্থা ধরে, যখন কিছু ঘটে, তখন এই নির্দিষ্ট ফল। এই ধাঁচ ইচ্ছাকে টেস্টে বদলে দেয়।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "spec",
      tag: {en: "Decision 3 of 3 · Spec", bn: "সিদ্ধান্ত ৩/৩ · স্পেক"},
      h: {en: "The agent has an idea", bn: "এজেন্টের একটা আইডিয়া"},
      p: {en: "Karim bhai approves the one-page spec. Halfway through the build, the agent writes: \"Best practice: loyalty rewards should expire. Shall I add a 6-month expiry?\"", bn: "করিম ভাই এক পাতার স্পেক অনুমোদন করেন। কাজের মাঝপথে এজেন্ট লেখে: \"ভালো চর্চা হলো লয়্যালটি পুরস্কারের মেয়াদ থাকা। ৬ মাসের মেয়াদ যোগ করব?\""},
      q: {en: "What does Sifat do?", bn: "সিফাত কী করবে?"},
      opts: [
        {id: "yes", s: 0, t: {en: "\"Sure, add it.\"", bn: "\"অবশ্যই, যোগ করো।\""},
         res: {en: "A loyal customer loses her count after a long visit to her village. She hears about it from the shop, not from Karim bhai.", bn: "একজন নিয়মিত কাস্টমার গ্রামে লম্বা সময় থেকে ফিরে দেখেন তার হিসাব মুছে গেছে। তিনি জানলেন দোকান থেকে, করিম ভাইয়ের কাছ থেকে না।"}},
        {id: "flag", s: 20, t: {en: "Add it behind a hidden setting, switched off, just in case.", bn: "দরকার হতে পারে ভেবে লুকানো সেটিংয়ের পেছনে যোগ করা, বন্ধ অবস্থায়।"},
         res: {en: "Unused code that someone must test and maintain. Nobody remembers why it's there.", bn: "অব্যবহৃত কোড, যা কাউকে টেস্ট আর রক্ষণাবেক্ষণ করতে হবে। কেন আছে, কারো মনে নেই।"}},
        {id: "later", s: 100, t: {en: "\"Not in this spec.\" Add it to a Later list at the bottom and ask Karim bhai at the next check-in.", bn: "\"এই স্পেকে না।\" নিচে একটা পরে-করার তালিকায় লিখে রাখা, আর পরের আলাপে করিম ভাইকে জিজ্ঞেস করা।"},
         res: {en: "Karim bhai laughs: \"Expire? My customers have been coming for 20 years.\" Decided in one sentence, by the person who owns the shop.", bn: "করিম ভাই হাসেন: \"মেয়াদ? আমার কাস্টমাররা ২০ বছর ধরে আসছে।\" এক বাক্যে সিদ্ধান্ত, দোকানের মালিকের কাছ থেকেই।"}},
        {id: "ignore", s: 50, t: {en: "Ignore the suggestion and carry on.", bn: "প্রস্তাবটা উপেক্ষা করে কাজ চালিয়ে যাওয়া।"},
         res: {en: "Fine for now. But the agent will suggest it again tomorrow, and the next developer may say yes.", bn: "আপাতত ঠিক। কিন্তু এজেন্ট কাল আবার প্রস্তাব দেবে, আর পরের ডেভেলপার হয়তো হ্যাঁ বলবে।"}}
      ],
      after: {h: {en: "The spec is the boss", bn: "স্পেকই বস"}, t: {en: "Changes to scope go through the person who owns the problem, and get written down. A spec that quietly grows stops being a spec.", bn: "পরিধির পরিবর্তন যায় সমস্যার মালিকের কাছ দিয়ে, আর লিখে রাখা হয়। যে স্পেক চুপচাপ বড় হয়, সেটা আর স্পেক থাকে না।"}},
      learnH: {en: "Scope creep", bn: "পরিধির অনুপ্রবেশ"},
      learn: [
        {en: "Agents are trained on many large codebases, so they keep suggesting big-company features. Each one sounds reasonable on its own.", bn: "এজেন্ট অনেক বড় কোডবেস দেখে শিখেছে, তাই বারবার বড় কোম্পানির ফিচার প্রস্তাব করে। আলাদা করে প্রতিটাই যুক্তিসঙ্গত শোনায়।"},
        {en: "Put \"Do not add features outside the spec; list ideas under Later\" in your AGENTS.md.", bn: "আপনার AGENTS.md-তে লিখুন: \"স্পেকের বাইরে কোনো ফিচার যোগ করবে না; আইডিয়াগুলো পরে-করার তালিকায় লেখো।\""}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "A one-page spec template", bn: "এক পাতার স্পেক টেমপ্লেট"},
      p: {en: "Copy this into your repo as docs/specs/loyalty.spec.md, or use it for any small feature. Then give the agent this file instead of a one-line wish.",
          bn: "এটা আপনার রিপোতে docs/specs/loyalty.spec.md হিসেবে কপি করুন, বা যেকোনো ছোট ফিচারে ব্যবহার করুন। তারপর এক লাইনের ইচ্ছার বদলে এজেন্টকে এই ফাইলটা দিন।"},
      mock: {type: "code", file: "docs/specs/loyalty.spec.md", start: 1, lines: [
        "# Loyalty: every 10th order",
        "## Who",
        "Regular customers ordering by phone/WhatsApp; shop owner using the dashboard.",
        "## Problem and success",
        "Regulars are moving to a supermarket. Success: retention of regulars after 2 months.",
        "## Scope",
        "- Count completed orders per phone number",
        "- 10th completed order: 50 tk off, automatic",
        "- Show \"Order N of 10\" in the dashboard; discount line on receipt",
        "## Not now",
        "- Customer login, points, tiers, expiry, referrals",
        "## Acceptance",
        "- Given 9 completed orders, when the 10th completes, then total -= 50",
        "- Given a cancelled order, then it is not counted",
        "- Given the 10th order, then the receipt shows \"Loyalty -50 tk\"",
        "## Later (ask the owner first)",
        "- Expiry? (agent suggestion)"
      ]},
      p2: {en: "Then ask: \"Read loyalty.spec.md. List anything unclear before you start. Write the acceptance tests first, and stop when they pass.\"",
           bn: "তারপর বলুন: \"loyalty.spec.md পড়ো। শুরু করার আগে অস্পষ্ট কিছু থাকলে তালিকা দাও। আগে গ্রহণযোগ্যতার টেস্ট লেখো, আর সেগুলো পাস করলে থামো।\""},
      note: {en: "Keep it to one page. If it needs more, it's probably two features.", bn: "এক পাতায় রাখুন। এর বেশি লাগলে সম্ভবত সেটা দুটো ফিচার।"}
    },
    {
      type: "outcome",
      h: {en: "Two months later", bn: "দুই মাস পরে"},
      p: {en: "Karim bhai looks at the one number on his dashboard.", bn: "করিম ভাই ড্যাশবোর্ডে তার একটা সংখ্যার দিকে তাকান।"},
      events: [
        {when: {en: "Thursday", bn: "বৃহস্পতিবার"}, choice: "d1", good: ["call"], texts: {
          build: {en: "Three weeks of work that Karim bhai's customers couldn't use. Most of it was thrown away.", bn: "তিন সপ্তাহের কাজ, যা করিম ভাইয়ের কাস্টমাররা ব্যবহারই করতে পারলেন না। বেশিরভাগ ফেলে দেওয়া হলো।"},
          list: {en: "\"You decide\" turned into Sifat's guesses. Half were wrong.", bn: "\"তুমি ঠিক করো\" হয়ে গেল সিফাতের আন্দাজ। অর্ধেকই ভুল।"},
          call: {en: "A 15-minute call. The whole idea fit in one sentence.", bn: "১৫ মিনিটের ফোন। পুরো ধারণা এক বাক্যে ধরে গেল।"},
          copy: {en: "A coin system for an app nobody at the shop opens.", bn: "এমন অ্যাপের কয়েন সিস্টেম, যা দোকানে কেউ খোলেই না।"}
        }},
        {when: {en: "Friday", bn: "শুক্রবার"}, pick: "p1",
         good: {en: "Six tests, all passing. The agent stopped when they did.", bn: "ছয়টা টেস্ট, সব পাস। টেস্ট পাস করতেই এজেন্ট থেমে গেল।"},
         bad: {en: "\"Clean and modern\" passed in the agent's own opinion. A real rule was guessed wrong.", bn: "এজেন্টের নিজের মতে \"পরিচ্ছন্ন আর আধুনিক\" পাস করল। একটা আসল নিয়ম ভুল আন্দাজ হলো।"}},
        {when: {en: "Two months on", bn: "দুই মাস পর"}, choice: "d2", good: ["later"], texts: {
          yes: {en: "Three regulars lost their count and complained. Karim bhai had never asked for expiry.", bn: "তিনজন নিয়মিত কাস্টমারের হিসাব মুছে গেল, তারা অভিযোগ করলেন। করিম ভাই কখনো মেয়াদ চাননি।"},
          flag: {en: "The hidden expiry setting broke a test during an upgrade. Nobody knew what it was for.", bn: "আপগ্রেডের সময় লুকানো মেয়াদের সেটিং একটা টেস্ট ভেঙে দিল। কেউ জানত না এটা কীসের জন্য।"},
          later: {en: "More regulars are ordering than two months ago. The Later list has one line, answered \"no\".", bn: "দুই মাস আগের চেয়ে বেশি নিয়মিত কাস্টমার অর্ডার দিচ্ছেন। পরে-করার তালিকায় একটা লাইন, উত্তর \"না\"।"},
          ignore: {en: "It works. Expiry came up twice more in chats and was skipped twice more.", bn: "চলছে। চ্যাটে আরও দুবার মেয়াদের কথা উঠল, আরও দুবার বাদ দেওয়া হলো।"}
        }}
      ],
      trust: {h: {en: "Karim bhai's trust in the team", bn: "টিমের ওপর করিম ভাইয়ের আস্থা"}, l: [
        {en: "Low. \"They build what they like.\"", bn: "কম। \"ওরা যা পছন্দ তা-ই বানায়।\""},
        {en: "Fair. \"They listen, mostly.\"", bn: "মোটামুটি। \"বেশিরভাগ সময় শোনে।\""},
        {en: "High. \"They build what I asked for, in two days.\"", bn: "বেশি। \"আমি যা চেয়েছি, দুই দিনে বানিয়ে দেয়।\""}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Before building, ask the AI which questions would change the design most, then ask the owner.", bn: "বানানোর আগে AI-কে জিজ্ঞেস করুন কোন প্রশ্নগুলো ডিজাইন সবচেয়ে বেশি বদলাবে, তারপর মালিককে জিজ্ঞেস করুন।"},
    {en: "Write a one-page spec: who, problem, scope, not now, done when.", bn: "এক পাতার স্পেক লিখুন: কার জন্য, সমস্যা, পরিধি, এখন না, কখন শেষ।"},
    {en: "Write acceptance criteria as given, when, then.", bn: "গ্রহণযোগ্যতার শর্ত লিখুন ধরা যাক, যখন, তখন ধাঁচে।"},
    {en: "Send new ideas to a Later list and the owner, not into the code.", bn: "নতুন আইডিয়া কোডে না, পরে-করার তালিকায় আর মালিকের কাছে পাঠান।"}
  ],
  tryIt: {en: "Take a small feature you want to build. Write a one-page spec with the template, then give it to an agent and compare with what it builds from a one-line request.",
          bn: "যে ছোট ফিচারটা বানাতে চান, সেটা নিন। টেমপ্লেট দিয়ে এক পাতার স্পেক লিখুন, তারপর এজেন্টকে দিন, আর এক লাইনের রিকোয়েস্ট থেকে সে যা বানায় তার সাথে মিলিয়ে দেখুন।"},
  discuss: [
    {en: "Think of a time someone asked you for something \"simple\". What did they actually mean?", bn: "কখনো কেউ আপনার কাছে \"সহজ\" কিছু চেয়েছিল? আসলে তারা কী বোঝাতে চেয়েছিল?"},
    {en: "Who in your team should own the Later list?", bn: "আপনার টিমে পরে-করার তালিকার মালিক কে হওয়া উচিত?"},
    {en: "Which of your current tasks has no clear \"done when\"?", bn: "আপনার এখনকার কোন কাজে \"কখন শেষ\" স্পষ্ট না?"}
  ],
  links: [
    {n: "Gherkin: Given, When, Then", u: "https://cucumber.io/docs/gherkin/reference/", d: {en: "The standard way to write testable acceptance criteria.", bn: "টেস্ট করা যায় এমন গ্রহণযোগ্যতার শর্ত লেখার প্রচলিত পদ্ধতি।"}},
    {n: "Shape Up (free book)", u: "https://basecamp.com/shapeup", d: {en: "Decide how much time a feature deserves before you build it.", bn: "বানানোর আগে ঠিক করুন একটা ফিচার কতটা সময় পাওয়ার যোগ্য।"}},
    {n: "GitHub Spec Kit", u: "https://github.com/github/spec-kit", d: {en: "A free toolkit for spec-first work with AI agents.", bn: "AI এজেন্টের সাথে আগে-স্পেক কাজের জন্য একটা ফ্রি টুলকিট।"}},
    {n: "Atlassian: user stories", u: "https://www.atlassian.com/agile/project-management/user-stories", d: {en: "Short stories about who needs what, and why.", bn: "কার কী দরকার আর কেন, তা নিয়ে ছোট গল্প।"}}
  ]
};
