/* Chapter 1.9: Instructions that last. Part 1, Ask well.
   A manager retypes the same rules every morning: custom instructions, saved assistants and keeping them current. */
TBYT.chapters[109] = {
  n: 109,
  title: {en: "Instructions that last", bn: "যে ইনস্ট্রাকশন টিকে থাকে"},
  mins: 15,
  screens: [
    {
      type: "scene",
      tag: {en: "Tuesday, 9:05 am", bn: "মঙ্গলবার, সকাল ৯:০৫"},
      h: {en: "The same fourteen lines", bn: "একই চৌদ্দ লাইন"},
      p: {en: "Mahbub bhai runs operations for a courier company with three hubs in Dhaka. Every morning he pastes the rider sheet into an AI chat and asks for a short report for head office. And every morning, before that, he pastes the same fourteen lines of rules.",
          bn: "মাহবুব ভাই ঢাকায় তিনটা হাবওয়ালা একটা কুরিয়ার কোম্পানির অপারেশনস দেখেন। প্রতিদিন সকালে রাইডারদের শিট একটা AI চ্যাটে পেস্ট করে হেড অফিসের জন্য ছোট একটা রিপোর্ট বানান। আর প্রতিদিন তার আগে সেই একই চৌদ্দ লাইনের নিয়ম পেস্ট করেন।"},
      mock: {type: "email", subj: {en: "Phone notes: report rules", bn: "ফোনের নোট: রিপোর্টের নিয়ম"}, body: [
        {t: {en: "Write in Bangla. Under 150 words.", bn: "বাংলায় লেখো। ১৫০ শব্দের মধ্যে।"}},
        {t: {en: "Hubs: Mirpur, Uttara, Motijheel.", bn: "হাব: মিরপুর, উত্তরা, মতিঝিল।"}},
        {t: {en: "A delivery is late if it arrives after 6 pm on the promised day.", bn: "কথা দেওয়া দিনে সন্ধ্যা ৬টার পরে পৌঁছালে ডেলিভারি দেরি।"}},
        {t: {en: "Never name riders in reports to head office. Use hub totals.", bn: "হেড অফিসের রিপোর্টে কখনো রাইডারের নাম না। হাবের মোট দাও।"}},
        {t: {en: "Show: delivered, late, returned, cash collected. (...and nine more lines)", bn: "দেখাও: ডেলিভারি, দেরি, রিটার্ন, ক্যাশ কালেকশন। (...আরও নয় লাইন)"}}
      ]},
      p2: {en: "Yesterday he was in a hurry and forgot to paste them. The report went to head office naming a rider who was late twice, because of a flooded road. The rider heard about it by lunch.",
           bn: "গতকাল তাড়াহুড়ায় পেস্ট করতে ভুলে গিয়েছিলেন। রিপোর্টে দুবার দেরি করা এক রাইডারের নাম চলে গেল হেড অফিসে, অথচ দেরির কারণ ছিল পানিতে ডোবা রাস্তা। দুপুরের মধ্যেই রাইডার জেনে গেলেন।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "decide",
      tag: {en: "Decision 1 of 3 · Deciding", bn: "সিদ্ধান্ত ১/৩ · সিদ্ধান্ত নেওয়া"},
      h: {en: "Where should the rules live?", bn: "নিয়মগুলো কোথায় থাকবে?"},
      p: {en: "Most AI chat apps let you save instructions: custom instructions for every chat, and saved assistants or projects for one kind of task. Names differ (GPTs, Projects, Gems), but the idea is the same.", bn: "বেশিরভাগ AI চ্যাট অ্যাপে ইনস্ট্রাকশন সেভ করে রাখা যায়: সব চ্যাটের জন্য কাস্টম ইনস্ট্রাকশন, আর এক ধরনের কাজের জন্য সেভ করা অ্যাসিস্ট্যান্ট বা প্রজেক্ট। নাম আলাদা (GPTs, Projects, Gems), আইডিয়া একই।"},
      q: {en: "What does he set up?", bn: "তিনি কী সেট আপ করবেন?"},
      opts: [
        {id: "remember", s: 0, t: {en: "Type \"Remember all my rules from now on\" in today's chat and trust that it did.", bn: "আজকের চ্যাটে লেখা \"এখন থেকে আমার সব নিয়ম মনে রাখো\" আর ধরে নেওয়া যে রেখেছে।"},
         res: {en: "It saved \"User is an operations manager at a courier company.\" Nothing about rider names. He never checked.", bn: "সে সেভ করল \"ইউজার একটা কুরিয়ার কোম্পানির অপারেশনস ম্যানেজার।\" রাইডারের নাম নিয়ে কিছুই না। তিনি কখনো খুলে দেখেননি।"}},
        {id: "paste", s: 20, t: {en: "Keep pasting, and set a reminder so he doesn't forget.", bn: "পেস্ট করতেই থাকা, আর ভুল না হতে একটা রিমাইন্ডার রাখা।"},
         res: {en: "It works until the next busy morning. A rule that depends on remembering will be forgotten.", bn: "পরের ব্যস্ত সকাল পর্যন্ত চলে। যে নিয়ম মনে রাখার ওপর ভর করে থাকে, সেটা একদিন না একদিন ভুল হবেই।"}},
        {id: "everything", s: 40, t: {en: "Put all fourteen lines into custom instructions, so they apply to every chat.", bn: "চৌদ্দ লাইনই কাস্টম ইনস্ট্রাকশনে দিয়ে দেওয়া, যাতে সব চ্যাটে খাটে।"},
         res: {en: "The reports are right. But his daughter's homework help now comes in under 150 words with hub totals.", bn: "রিপোর্ট ঠিক হলো। কিন্তু মেয়ের হোমওয়ার্কের উত্তরও এখন ১৫০ শব্দের মধ্যে, হাবের মোটসহ।"}},
        {id: "split", s: 100, t: {en: "General preferences (Bangla, short answers) in custom instructions. The report rules, a template and an example go into a saved assistant used only for the daily report.", bn: "সাধারণ পছন্দ (বাংলা, ছোট উত্তর) যায় কাস্টম ইনস্ট্রাকশনে। রিপোর্টের নিয়ম, একটা টেমপ্লেট আর একটা উদাহরণ যায় একটা সেভ করা অ্যাসিস্ট্যান্টে, যেটা শুধু দৈনিক রিপোর্টের জন্য।"},
         res: {en: "Each morning he opens the report assistant and pastes only the sheet. The rules are always there, and only there.", bn: "প্রতিদিন সকালে রিপোর্ট অ্যাসিস্ট্যান্ট খুলে শুধু শিটটা পেস্ট করেন। নিয়মগুলো সবসময় সেখানে থাকে, আর শুধু সেখানেই থাকে।"}}
      ],
      after: {h: {en: "Save the ask, not just the answer", bn: "শুধু উত্তর না, প্রম্পটটাও সেভ করুন"}, t: {en: "Anything you type more than three times belongs somewhere it's saved: general habits for every chat, task rules for one task.", bn: "যা তিনবারের বেশি টাইপ করেন, সেটা কোথাও সেভ থাকা উচিত: সব চ্যাটের জন্য সাধারণ অভ্যাস, আর এক কাজের জন্য সেই কাজের নিয়ম।"}},
      learnH: {en: "Check what's saved", bn: "কী সেভ হলো, খুলে দেখুন"},
      learn: [
        {en: "If you ask an AI to remember something, open its memory or settings and read what it actually kept.", bn: "AI-কে কিছু মনে রাখতে বললে তার মেমরি বা সেটিংস খুলে পড়ুন, আসলে কী রেখেছে।"}
      ]
    },
    {
      type: "hood",
      anim: "builder",
      tag: {en: "How it works", bn: "কীভাবে কাজ করে"},
      h: {en: "Build the report assistant", bn: "রিপোর্ট অ্যাসিস্ট্যান্ট বানান"},
      p: {en: "Add each part to the assistant's instructions and watch today's report change. He'll only paste the rider sheet.", bn: "অ্যাসিস্ট্যান্টের ইনস্ট্রাকশনে একটা একটা অংশ যোগ করুন, আর দেখুন আজকের রিপোর্ট কীভাবে বদলায়। তিনি শুধু রাইডারদের শিট পেস্ট করবেন।"},
      w: {
        promptL: {en: "The assistant's saved instructions", bn: "অ্যাসিস্ট্যান্টের সেভ করা ইনস্ট্রাকশন"},
        outL: {en: "Today's report", bn: "আজকের রিপোর্ট"},
        meterL: {en: "Lines he has to fix", bn: "যে লাইনগুলো তাকে হাতে ঠিক করতে হয়"},
        base: {en: "You write the daily operations report.", bn: "তুমি দৈনিক অপারেশনস রিপোর্ট লেখো।"},
        reset: {en: "Start again", bn: "আবার শুরু"},
        chips: [
          {id: "defs", t: {en: "Definitions", bn: "সংজ্ঞা"}, add: {en: "Hubs: Mirpur, Uttara, Motijheel. Late = after 6 pm on the promised day. Returned = sent back to the seller.", bn: "হাব: মিরপুর, উত্তরা, মতিঝিল। দেরি = কথা দেওয়া দিনে সন্ধ্যা ৬টার পরে। রিটার্ন = সেলারের কাছে ফেরত পাঠানো।"}},
          {id: "privacy", t: {en: "Privacy rule", bn: "প্রাইভেসির নিয়ম"}, add: {en: "Never name riders or customers. Report hub totals only.", bn: "কখনো রাইডার বা কাস্টমারের নাম না। শুধু হাবের মোট।"}},
          {id: "template", t: {en: "Template", bn: "টেমপ্লেট"}, add: {en: "Use this layout: one line per hub (delivered / late / returned / cash), then one line on anything unusual.", bn: "এই ফরম্যাটে লেখো: প্রতি হাবে এক লাইন (ডেলিভারি / দেরি / রিটার্ন / ক্যাশ), তারপর অস্বাভাবিক কিছু থাকলে এক লাইন।"}},
          {id: "numbers", t: {en: "Numbers rule", bn: "সংখ্যার নিয়ম"}, add: {en: "Count from the sheet only. If a total doesn't add up, say so instead of fixing it.", bn: "শুধু শিট থেকে গোনো। মোট না মিললে নিজে ঠিক না করে আমাকে জানাও।"}},
          {id: "date", t: {en: "Version line", bn: "ভার্সন লাইন"}, add: {en: "Rules last updated: 3 March, by Mahbub. Tell me if anything in the sheet doesn't fit these rules.", bn: "নিয়ম শেষ আপডেট: ৩ মার্চ, মাহবুব। শিটের কিছু এই নিয়মে না মিললে আমাকে জানাও।"}}
        ],
        lines: [
          {need: "defs", gen: {en: "Uttara: 14 late deliveries (counted after 5 pm)", bn: "উত্তরা: ১৪টা দেরি (বিকেল ৫টার পর থেকে গোনা)"},
           good: {en: "Uttara: 212 delivered / 9 late / 6 returned / 3,41,500 taka", bn: "উত্তরা: ২১২ ডেলিভারি / ৯ দেরি / ৬ ফেরত / ৩,৪১,৫০০ টাকা"}},
          {need: "privacy", gen: {en: "Rider Jamal was late 4 times and should be warned.", bn: "রাইডার জামাল ৪ বার দেরি করেছেন, তাকে সতর্ক করা উচিত।"}, good: null},
          {need: "template", gen: {en: "Overall, it was a productive day with strong performance across most hubs...", bn: "সব মিলিয়ে, বেশিরভাগ হাবে ভালো পারফরম্যান্স নিয়ে একটা দারুণ দিন..."},
           good: {en: "Mirpur and Motijheel lines in the same layout", bn: "মিরপুর আর মতিঝিলের লাইন একই ফরম্যাটে"}},
          {need: "numbers", gen: {en: "Cash collected: about 9.5 lakh taka", bn: "ক্যাশ কালেকশন: প্রায় ৯.৫ লাখ টাকা"},
           good: {en: "Note: Motijheel's cash column is 2,000 taka short of its delivery total.", bn: "নোট: মতিঝিলের ক্যাশ কলাম ডেলিভারির মোটের চেয়ে ২,০০০ টাকা কম।"}},
          {need: "date", gen: {en: "(Nothing tells him when the rules were last checked.)", bn: "(নিয়মগুলো শেষ কবে দেখা হয়েছে, কোথাও লেখা নেই।)"},
           good: {en: "Flag: 3 rows have no promised date, so lateness can't be judged.", bn: "খেয়াল করুন: ৩টা রো-তে কথা দেওয়া তারিখ নেই, তাই দেরি কিনা বোঝা যাচ্ছে না।"}}
        ],
        notes: {
          0: {en: "With nothing saved, every report is a fresh guess about what head office wants.", bn: "কিছুই সেভ না থাকায় প্রতিটা রিপোর্টই হেড অফিস কী চায় তা নিয়ে নতুন করে আন্দাজ।"},
          5: {en: "Paste the sheet, read eight lines, send. The rules travel with the task, not with his memory.", bn: "শিট পেস্ট, আট লাইন পড়া, পাঠানো। নিয়মগুলো থাকে কাজের সাথে, তার স্মৃতির ওপর না।"},
          _: {en: "Better. Every rule left out is still something he must remember.", bn: "আগের চেয়ে ভালো। যে নিয়মগুলো বাদ পড়ল, সেগুলো এখনো তাকেই মনে রাখতে হবে।"}
        }
      },
      learnH: {en: "Instructions are requests", bn: "ইনস্ট্রাকশন আসলে অনুরোধ"},
      learn: [
        {en: "Saved instructions are followed most of the time, not every time. He still reads the report before it goes, especially for the privacy rule.", bn: "সেভ করা ইনস্ট্রাকশন বেশিরভাগ সময় মানা হয়, প্রতিবার না। রিপোর্ট পাঠানোর আগে তিনি এখনো একবার পড়ে নেন, বিশেষ করে প্রাইভেসির নিয়মটার জন্য।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "protect",
      tag: {en: "Decision 2 of 3 · Protecting", bn: "সিদ্ধান্ত ২/৩ · সুরক্ষা"},
      h: {en: "Sharing it with the hub supervisors", bn: "হাব সুপারভাইজারদের সাথে শেয়ার"},
      p: {en: "The three hub supervisors want to use the assistant too. Anyone who can use a shared assistant can often get it to show its instructions and attached files. Mark what can go in.", bn: "তিন হাবের সুপারভাইজাররাও অ্যাসিস্ট্যান্টটা ব্যবহার করতে চান। শেয়ার করা অ্যাসিস্ট্যান্ট যে ব্যবহার করে, সে প্রায়ই তার ইনস্ট্রাকশন আর সাথে দেওয়া ফাইল বের করে নিতে পারে। কী রাখা যাবে, বেছে নিন।"},
      on: {en: "Include", bn: "রাখুন"}, off: {en: "Leave out", bn: "বাদ দিন"}, onIcon: "✓", offIcon: "✕",
      doneBtn: {en: "Share the assistant", bn: "অ্যাসিস্ট্যান্ট শেয়ার করুন"},
      resH: {en: "What's inside the shared assistant", bn: "শেয়ার করা অ্যাসিস্ট্যান্টে যা আছে"},
      items: [
        {k: "yes", t: {en: "The report template and one example report", bn: "রিপোর্টের টেমপ্লেট আর একটা উদাহরণ রিপোর্ট"}, why: {en: "Everyone needs them, and they hold nothing private.", bn: "সবার লাগে, আর এতে ব্যক্তিগত কিছু নেই।"}},
        {k: "yes", t: {en: "The definitions of late and returned", bn: "দেরি আর রিটার্নের মানে"}, why: {en: "Same rules at every hub.", bn: "সব হাবে একই নিয়ম।"}},
        {k: "yes", t: {en: "The rule: never name riders or customers", bn: "নিয়ম: কখনো রাইডার বা কাস্টমারের নাম না"}, why: {en: "The most important line to share.", bn: "শেয়ার করার মধ্যে সবচেয়ে জরুরি লাইন।"}},
        {k: "no", t: {en: "The HR file with riders' salaries and phone numbers", bn: "রাইডারদের বেতন আর ফোন নম্বরসহ এইচআর ফাইল"}, why: {en: "The report doesn't need it, and supervisors could pull it out of the assistant.", bn: "রিপোর্টে লাগে না, আর সুপারভাইজাররা অ্যাসিস্ট্যান্ট থেকে এটা বের করে নিতে পারেন।"}},
        {k: "no", t: {en: "The company's delivery-system password, \"so it can fetch the sheet\"", bn: "কোম্পানির ডেলিভারি সিস্টেমের পাসওয়ার্ড, \"যাতে শিট নিজে এনে নেয়\""}, why: {en: "A password in instructions can be read by anyone who uses it. Never put one there.", bn: "ইনস্ট্রাকশনে পাসওয়ার্ড থাকলে যে ব্যবহার করে সে-ই পড়তে পারে। কখনো সেখানে রাখবেন না।"}},
        {k: "no", t: {en: "Last month's complaint letter about one rider", bn: "এক রাইডারকে নিয়ে গত মাসের কমপ্লেইন লেটার"}, why: {en: "A private HR matter. It has nothing to do with daily totals.", bn: "ব্যক্তিগত এইচআর বিষয়। দৈনিক মোটের সাথে এর কোনো সম্পর্ক নেই।"}}
      ],
      good: {en: "The supervisors get the rules and the format, and nothing they shouldn't see.", bn: "সুপারভাইজাররা পেলেন নিয়ম আর ফরম্যাট, আর তাদের যা দেখার কথা না, তার কিছুই না।"},
      miss: {en: "A rule everyone needed was left out, so each hub writes its own way again.", bn: "সবার দরকারি একটা নিয়ম বাদ পড়ল, তাই প্রতিটা হাব আবার নিজের মতো করে লেখে।"},
      over: {en: "Something private went into an assistant other people can question.", bn: "ব্যক্তিগত কিছু এমন অ্যাসিস্ট্যান্টে চলে গেল, যাকে অন্যরাও প্রশ্ন করতে পারেন।"},
      learnH: {en: "Treat shared instructions as readable", bn: "শেয়ার করা ইনস্ট্রাকশন যে কেউ পড়তে পারে, এটা ধরে নিন"},
      learn: [
        {en: "Put nothing in a shared assistant that you wouldn't email to everyone who uses it.", bn: "যা আপনি সবাইকে ইমেইল করে পাঠাতেন না, তা শেয়ার করা অ্যাসিস্ট্যান্টে রাখবেন না।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "check",
      tag: {en: "Decision 3 of 3 · Checking", bn: "সিদ্ধান্ত ৩/৩ · যাচাই করা"},
      h: {en: "One month later", bn: "এক মাস পরে"},
      p: {en: "Head office changed the rule last week: a delivery now counts as late after 8 pm, not 6 pm. The assistant still uses 6 pm. Late numbers look worse than they are.", bn: "গত সপ্তাহে হেড অফিস নিয়ম বদলেছে: এখন রাত ৮টার পরে দেরি ধরা হবে, সন্ধ্যা ৬টার পরে না। অ্যাসিস্ট্যান্ট এখনো ৬টা ধরছে। ফলে দেরির সংখ্যা আসলের চেয়ে খারাপ দেখাচ্ছে।"},
      q: {en: "What does he do?", bn: "তিনি কী করবেন?"},
      opts: [
        {id: "trust", s: 0, t: {en: "Nothing. It has been right for a month.", bn: "কিছুই না। এক মাস তো ঠিকই ছিল।"},
         res: {en: "A week of reports overstate late deliveries. Head office asks the Uttara hub to explain numbers that were never true.", bn: "এক সপ্তাহের রিপোর্টে দেরি বাড়িয়ে দেখানো হলো। হেড অফিস উত্তরা হাবের কাছে এমন সংখ্যার ব্যাখ্যা চাইল, যা কখনো সত্যি ছিল না।"}},
        {id: "tell", s: 30, t: {en: "Type \"late is 8 pm now\" in each day's chat.", bn: "প্রতিদিনের চ্যাটে আলাদা করে লেখা \"দেরি এখন রাত ৮টা\"।"},
         res: {en: "Back to remembering every morning, and the supervisors don't know to do it.", bn: "আবার প্রতিদিন সকালে মনে রাখার ঝামেলা, আর সুপারভাইজাররা জানেনই না যে এটা করতে হবে।"}},
        {id: "restart", s: 20, t: {en: "Delete the assistant and go back to pasting rules.", bn: "অ্যাসিস্ট্যান্ট মুছে দিয়ে আবার নিয়ম পেস্ট করায় ফিরে যাওয়া।"},
         res: {en: "One out-of-date rule, and he threw away a month of setup that worked.", bn: "একটা পুরোনো নিয়মের জন্য এক মাস ধরে ভালো চলা সেটআপটাই ফেলে দিলেন।"}},
        {id: "update", s: 100, t: {en: "Update the rule and the version line in the shared assistant, tell the supervisors, and check one report against the sheet by hand.", bn: "শেয়ার করা অ্যাসিস্ট্যান্টে নিয়ম আর ভার্সন লাইন আপডেট করা, সুপারভাইজারদের জানানো, আর একটা রিপোর্ট শিটের সাথে হাতে মিলিয়ে দেখা।"},
         res: {en: "Five minutes. All three hubs get the new rule at once, and the check confirms it.", bn: "পাঁচ মিনিট। তিন হাবই একসাথে নতুন নিয়ম পেল, আর মিলিয়ে দেখে নিশ্চিত হওয়া গেল।"}}
      ],
      after: {h: {en: "Saved instructions go stale", bn: "সেভ করা ইনস্ট্রাকশনও পুরোনো হয়"}, t: {en: "Rules change. Put a date on your instructions, and review them whenever the real rules change.", bn: "নিয়ম বদলায়। ইনস্ট্রাকশনে তারিখ দিন, আর আসল নিয়ম বদলালেই সেগুলো আবার দেখুন।"}},
      learnH: {en: "One place to change", bn: "বদলানোর একটাই জায়গা"},
      learn: [
        {en: "Because the rules live in one shared assistant, one edit fixes every hub. That's the real gain over pasting.", bn: "নিয়মগুলো একটা শেয়ার করা অ্যাসিস্ট্যান্টে থাকায় এক এডিটেই সব হাব ঠিক হয়ে যায়। পেস্ট করার চেয়ে এটাই আসল লাভ।"}
      ]
    },
    {
      type: "outcome",
      h: {en: "The next month", bn: "পরের মাস"},
      p: {en: "This is what your three choices led to.", bn: "আপনার তিনটা সিদ্ধান্তের ফল এই।"},
      events: [
        {when: {en: "Every morning", bn: "প্রতিদিন সকাল"}, choice: "d1", good: ["split"], texts: {
          remember: {en: "Two weeks later, another rider's name reached head office.", bn: "দুই সপ্তাহ পরে আরেক রাইডারের নাম হেড অফিসে পৌঁছাল।"},
          paste: {en: "He forgot once more, on the busiest day of the month.", bn: "মাসের সবচেয়ে ব্যস্ত দিনে আবার ভুলে গেলেন।"},
          everything: {en: "Reports were right, and every other chat was strangely short.", bn: "রিপোর্ট ঠিক হলো, কিন্তু বাকি সব চ্যাটের উত্তর কেমন যেন ছোট ছোট।"},
          split: {en: "Ten minutes a day saved, and no names in any report.", bn: "দিনে দশ মিনিট বাঁচল, আর কোনো রিপোর্টে কারো নাম নেই।"}
        }},
        {when: {en: "Week two", bn: "দ্বিতীয় সপ্তাহ"}, pick: "p1",
         good: {en: "A supervisor tried asking the assistant for riders' phone numbers, half as a joke. It had none to give.", bn: "এক সুপারভাইজার আধা মজা করে অ্যাসিস্ট্যান্টের কাছে রাইডারদের ফোন নম্বর চাইলেন। দেওয়ার মতো কিছুই সেখানে ছিল না।"},
         bad: {en: "A supervisor asked the assistant what files it had, and opened the salary sheet.", bn: "এক সুপারভাইজার অ্যাসিস্ট্যান্টকে জিজ্ঞেস করলেন তার কাছে কী কী ফাইল আছে, আর বেতনের শিটটাই খুলে ফেললেন।"}},
        {when: {en: "After the rule change", bn: "নিয়ম বদলের পর"}, choice: "d2", good: ["update"], texts: {
          trust: {en: "A week of wrong late numbers, and an awkward meeting.", bn: "এক সপ্তাহ ভুল দেরির সংখ্যা, আর একটা অস্বস্তিকর মিটিং।"},
          tell: {en: "His reports were right. The supervisors' were not.", bn: "তার নিজের রিপোর্ট ঠিক ছিল। সুপারভাইজারদেরটা না।"},
          restart: {en: "Back to fourteen lines a morning.", bn: "আবার প্রতিদিন সকালে চৌদ্দ লাইন।"},
          update: {en: "All three hubs reported with the new rule the next morning.", bn: "পরদিন সকাল থেকেই তিন হাব নতুন নিয়মে রিপোর্ট দিল।"}
        }}
      ],
      trust: {h: {en: "Head office's trust in the daily report", bn: "দৈনিক রিপোর্টের ওপর হেড অফিসের ভরসা"}, l: [
        {en: "Low. They ask for the raw sheet as well.", bn: "কম। সাথে কাঁচা শিটও চেয়ে পাঠায়।"},
        {en: "Fair. They read it but double-check odd numbers.", bn: "মোটামুটি। পড়ে, তবে অদ্ভুত সংখ্যা দেখলে আবার মিলিয়ে দেখে।"},
        {en: "High. They ask other cities to copy the format.", bn: "বেশি। অন্য শহরগুলোকেও একই ফরম্যাট নিতে বলে।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Anything you type more than three times, save as instructions.", bn: "যা তিনবারের বেশি টাইপ করেন, তা ইনস্ট্রাকশন হিসেবে সেভ করুন।"},
    {en: "General habits in custom instructions; task rules in a saved assistant for that task.", bn: "সাধারণ অভ্যাস কাস্টম ইনস্ট্রাকশনে; কাজের নিয়ম সেই কাজের সেভ করা অ্যাসিস্ট্যান্টে।"},
    {en: "Put nothing in a shared assistant you wouldn't send to everyone who uses it.", bn: "যা আপনি সবাইকে পাঠাতেন না, তা শেয়ার করা অ্যাসিস্ট্যান্টে রাখবেন না।"},
    {en: "Date your instructions and update them when the real rules change.", bn: "ইনস্ট্রাকশনে তারিখ দিন, আর আসল নিয়ম বদলালে আপডেট করুন।"}
  ],
  tryIt: {en: "Find the thing you paste most often into AI chats. Split it into general preferences and task rules, save each in the right place in the app you use, and read what got saved.",
          bn: "AI চ্যাটে সবচেয়ে বেশি যা পেস্ট করেন, সেটা খুঁজে বের করুন। সেটাকে সাধারণ পছন্দ আর কাজের নিয়মে ভাগ করুন, আপনার অ্যাপে প্রতিটা ঠিক জায়গায় সেভ করুন, আর খুলে দেখুন কী সেভ হলো।"},
  discuss: [
    {en: "Which of your instructions are general, and which belong to one task?", bn: "আপনার কোন ইনস্ট্রাকশনগুলো সাধারণ, আর কোনগুলো এক কাজের?"},
    {en: "Who else could see an assistant you share at work?", bn: "অফিসে শেয়ার করা অ্যাসিস্ট্যান্ট আর কে কে দেখতে পারেন?"},
    {en: "How would you notice that a saved rule has gone out of date?", bn: "সেভ করা কোনো নিয়ম পুরোনো হয়ে গেছে, সেটা কীভাবে টের পাবেন?"}
  ],
  links: [
    {n: "OpenAI: custom instructions", u: "https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt", d: {en: "Set preferences that apply to every ChatGPT chat.", bn: "এমন পছন্দ সেট করুন যা ChatGPT-এর প্রতিটা চ্যাটে খাটে।"}},
    {n: "OpenAI: creating a GPT", u: "https://help.openai.com/en/articles/8554397-creating-a-gpt", d: {en: "Save instructions and files for one task.", bn: "এক কাজের জন্য ইনস্ট্রাকশন আর ফাইল সেভ করুন।"}},
    {n: "Anthropic: what are Projects?", u: "https://support.claude.com/en/articles/9517075-what-are-projects", d: {en: "Claude's way to keep instructions and files for one piece of work.", bn: "এক কাজের ইনস্ট্রাকশন আর ফাইল রাখার জন্য Claude-এর ব্যবস্থা।"}},
    {n: "Google: Gems in Gemini", u: "https://support.google.com/gemini/answer/15236321", d: {en: "Gemini's saved assistants for repeated tasks.", bn: "বারবার করা কাজের জন্য Gemini-র সেভ করা অ্যাসিস্ট্যান্ট।"}}
  ]
};
