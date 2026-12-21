/* Chapter 3.20: The .env file. Part 3. Code stays in English in both languages. */
TBYT.chapters[320] = {
  n: 320,
  title: {en: "The .env file", bn: ".env ফাইল"},
  mins: 17,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 10, Tuesday 11:40 pm", bn: "১০ম সপ্তাহ, মঙ্গলবার রাত ১১:৪০"},
      h: {en: "4,800 SMS nobody sent", bn: "৪,৮০০ SMS, যা কেউ পাঠায়নি"},
      p: {en: "Karim bhai calls Sifat late at night. The SMS gateway says the account's credit is gone: 4,800 messages since 9 pm, to numbers nobody knows.",
          bn: "রাতে করিম ভাই সিফাতকে ফোন করেন। SMS গেটওয়ে বলছে অ্যাকাউন্টের ক্রেডিট শেষ: রাত ৯টা থেকে ৪,৮০০ বার্তা, অচেনা সব নম্বরে।"},
      side: {type: "phone", app: "wa", name: {en: "Joy", bn: "জয়"}, msgs: [
        {time: "11:52 pm", t: {en: "bhai I think it's me 😞 this afternoon the agent printed the SMS key while debugging, I put it in scratch/sms-test.js to try it", bn: "ভাই মনে হয় আমার কারণে 😞 বিকেলে ডিবাগ করার সময় এজেন্ট SMS key প্রিন্ট করেছিল, আমি চেষ্টা করতে scratch/sms-test.js-এ রেখেছিলাম"}},
        {time: "11:53 pm", t: {en: "then I pushed my branch to my public GitHub to show a friend", bn: "তারপর এক বন্ধুকে দেখাতে আমার পাবলিক GitHub-এ ব্রাঞ্চটা পুশ করেছিলাম"}},
        {time: "11:53 pm", t: {en: "I just deleted the file and pushed again. it's fixed now right?", bn: "এইমাত্র ফাইলটা মুছে আবার পুশ করেছি। এখন তো ঠিক, তাই না?"}}
      ]},
      p2: {en: "Bots scan public GitHub for keys around the clock. The key was found within hours.",
           bn: "বটগুলো দিনরাত পাবলিক GitHub-এ API key খুঁজে বেড়ায়। কয়েক ঘণ্টার মধ্যেই key-টা ওদের হাতে চলে গেছে।"},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "protect",
      tag: {en: "Decision 1 of 3 · Protect", bn: "সিদ্ধান্ত ১/৩ · সুরক্ষা"},
      h: {en: "\"It's fixed now, right?\"", bn: "\"এখন তো ঠিক, তাই না?\""},
      p: {en: "The file is gone from the latest commit. The key is still in the history, and in every copy anyone made.", bn: "শেষ কমিট থেকে ফাইল গেছে। key এখনো হিস্ট্রিতে আছে, আর কেউ যত কপি বানিয়েছে সবগুলোতে।"},
      q: {en: "What first, tonight?", bn: "আজ রাতে প্রথমে কী?"},
      opts: [
        {id: "rotate", s: 100, t: {en: "Revoke the key at the gateway and create a new one, right now. Then put the new key on the server, check the gateway's logs, and clean the history afterwards.", bn: "গেটওয়েতে key বাতিল করে নতুন একটা বানানো, এখনই। তারপর সার্ভারে নতুন key বসানো, গেটওয়ের লগ দেখা, আর পরে হিস্ট্রি পরিষ্কার করা।"},
         res: {en: "The stolen key stops working at 11:58 pm. Nothing else can be sent with it, wherever it's been copied.", bn: "চুরি হওয়া key রাত ১১:৫৮-তে কাজ বন্ধ করে। যেখানেই কপি হোক, এটা দিয়ে আর কিছু পাঠানো যায় না।"}},
        {id: "history", s: 40, t: {en: "Rewrite the git history to remove the key, then force-push.", bn: "git হিস্ট্রি নতুন করে লিখে key সরানো, তারপর force-push।"},
         res: {en: "It takes an hour. Meanwhile the key still works, and the copies already made still have it.", bn: "এক ঘণ্টা লাগে। এর মধ্যে key তখনো কাজ করে, আর আগের কপিগুলোতে এখনো আছে।"}},
        {id: "private", s: 15, t: {en: "Make Joy's repo private.", bn: "জয়ের রিপো প্রাইভেট করা।"},
         res: {en: "No new readers. The bots that already have the key keep sending.", bn: "নতুন কেউ পড়বে না। যে বটগুলোর কাছে key আছে, তারা পাঠাতেই থাকে।"}},
        {id: "done", s: 0, t: {en: "\"Yes, it's fixed. Go to sleep.\"", bn: "\"হ্যাঁ, ঠিক আছে। ঘুমিয়ে পড়ো।\""},
         res: {en: "The messages keep going all night. By morning the gateway has blocked the account for spam.", bn: "সারা রাত বার্তা যেতে থাকে। সকালে গেটওয়ে স্প্যামের জন্য অ্যাকাউন্ট বন্ধ করে দেয়।"}}
      ],
      after: {h: {en: "Rotate first", bn: "আগে কী বদলান"}, t: {en: "Once a secret has been public, assume someone has it. Deleting can't take it back. Only revoking it at the source makes it useless.", bn: "একবার সিক্রেট পাবলিক হলে ধরে নিন কারো কাছে আছে। মুছে দিয়ে ফেরত আনা যায় না। শুধু উৎসে বাতিল করলেই এটা অকেজো হয়।"}},
      learnH: {en: "Keep this list ready", bn: "এই তালিকা তৈরি রাখুন"},
      learn: [
        {en: "For every key your project uses: where it's created, who can revoke it, and where the new one must go. At midnight, nobody wants to search for this.", bn: "প্রজেক্টের প্রতিটা key-র জন্য: কোথায় বানানো হয়, কে বাতিল করতে পারে, আর নতুনটা কোথায় বসাতে হবে। মাঝরাতে এটা কেউ খুঁজতে চায় না।"}
      ]
    },
    {
      type: "claims",
      id: "c1",
      skill: "check",
      tag: {en: "Decision 2 of 3 · Check", bn: "সিদ্ধান্ত ২/৩ · যাচাই"},
      h: {en: "\"It happens to everyone\"", bn: "\"সবারই হয়\""},
      p: {en: "Next morning Joy shares a chatbot's summary of a well-known report on leaked secrets. Tania apu asks Sifat to check it against the report itself before it goes in the team notes.", bn: "পরদিন সকালে জয় ফাঁস হওয়া সিক্রেট নিয়ে একটা পরিচিত রিপোর্টের চ্যাটবট সামারি শেয়ার করে। টিমের নোটে যাওয়ার আগে তানিয়া আপু সিফাতকে রিপোর্টের সাথেই মিলিয়ে দেখতে বলেন।"},
      mock: {type: "two",
        a: {type: "ai", name: {en: "Chatbot", bn: "চ্যাটবট"}, user: {en: "Summarise GitGuardian's State of Secrets Sprawl 2025.", bn: "GitGuardian-এর State of Secrets Sprawl 2025 সংক্ষেপে বলো।"},
          intro: {en: "Key points:", bn: "মূল কথা:"},
          list: [
            {en: "About 23.8 million new secrets were found on public GitHub in 2024.", bn: "২০২৪ সালে পাবলিক GitHub-এ প্রায় ২ কোটি ৩৮ লাখ নতুন সিক্রেট পাওয়া গেছে।"},
            {en: "Most leaked secrets are revoked within a day or two.", bn: "বেশিরভাগ ফাঁস হওয়া সিক্রেট এক-দুই দিনের মধ্যে বাতিল হয়।"},
            {en: "Private repositories are essentially safe from this problem.", bn: "প্রাইভেট রিপো এই সমস্যা থেকে মোটামুটি নিরাপদ।"},
            {en: "Deleting the commit makes a leaked secret harmless.", bn: "কমিট মুছে দিলে ফাঁস হওয়া সিক্রেট নিরীহ হয়ে যায়।"}
          ]},
        b: {type: "email", from: {en: "gitguardian.com · State of Secrets Sprawl 2025", bn: "gitguardian.com · State of Secrets Sprawl 2025"}, body: [
          {en: "23.8 million new credentials were detected on public GitHub in 2024, a 25% increase year over year.", bn: "২০২৪ সালে পাবলিক GitHub-এ ২ কোটি ৩৮ লাখ নতুন ক্রেডেনশিয়াল ধরা পড়েছে, আগের বছরের চেয়ে ২৫% বেশি।"},
          {en: "70% of secrets leaked in 2022 remain active today.", bn: "২০২২ সালে ফাঁস হওয়া সিক্রেটের ৭০% আজও সক্রিয়।"},
          {en: "35% of all private repositories scanned contained at least one plaintext secret.", bn: "স্ক্যান করা সব প্রাইভেট রিপোর ৩৫%-এ অন্তত একটা খোলা সিক্রেট ছিল।"}
        ]}
      },
      confQ: {en: "Before you check: how much of this would you bet is true?", bn: "মিলিয়ে দেখার আগে আন্দাজ করুন: এর কতটা সত্যি?"},
      task: {en: "Check each line of the summary against the report.", bn: "সামারির প্রতিটা লাইন রিপোর্টের সাথে মিলিয়ে দেখুন।"},
      openBtn: {en: "Open the report", bn: "রিপোর্ট খুলুন"},
      opts: [
        {k: "ok", t: {en: "The report says this", bn: "রিপোর্টে এটা আছে"}},
        {k: "wrong", t: {en: "The report says otherwise", bn: "রিপোর্ট উল্টো বলছে"}},
        {k: "none", t: {en: "Not in the report", bn: "রিপোর্টে নেই"}}
      ],
      skipBtn: {en: "Skip checking, paste it in the team notes", bn: "যাচাই বাদ দিয়ে টিমের নোটে পেস্ট"},
      skipped: {en: "The team notes now say private repos are safe and leaked keys get revoked anyway. Both are wrong.", bn: "টিমের নোটে এখন লেখা প্রাইভেট রিপো নিরাপদ আর ফাঁস হওয়া key এমনিতেই বাতিল হয়। দুটোই ভুল।"},
      over: {en: "You trusted the summary more than the report supports.", bn: "রিপোর্ট যতটা সমর্থন করে, তার চেয়ে বেশি সামারিতে ভরসা করেছেন।"},
      under: {en: "You doubted more than needed. The first line matches the report.", bn: "দরকারের চেয়ে বেশি সন্দেহ করেছেন। প্রথম লাইনটা রিপোর্টের সাথে মেলে।"},
      resH: {en: "How well did you judge the summary?", bn: "সামারিটা কতটা ঠিক মাপতে পারলেন?"},
      claims: [
        {a: "ok", t: {en: "About 23.8 million new secrets on public GitHub in 2024.", bn: "২০২৪ সালে পাবলিক GitHub-এ প্রায় ২ কোটি ৩৮ লাখ নতুন সিক্রেট।"}, src: {en: "\"23.8 million new credentials detected on public GitHub in 2024.\"", bn: "\"২০২৪ সালে পাবলিক GitHub-এ ২ কোটি ৩৮ লাখ নতুন ক্রেডেনশিয়াল।\""}, why: {en: "Matches the report.", bn: "রিপোর্টের সাথে মেলে।"}},
        {a: "wrong", t: {en: "Most leaked secrets are revoked within a day or two.", bn: "বেশিরভাগ ফাঁস হওয়া সিক্রেট এক-দুই দিনে বাতিল হয়।"}, src: {en: "\"70% of the valid secrets detected in 2022 were still valid in 2025.\"", bn: "\"২০২২ সালে ধরা পড়া বৈধ সিক্রেটের ৭০% ২০২৫ সালেও বৈধ ছিল।\""}, why: {en: "The opposite. Most were still active years later.", bn: "উল্টো। বেশিরভাগ বছরের পর বছর বৈধ থাকে।"}},
        {a: "wrong", t: {en: "Private repositories are essentially safe.", bn: "প্রাইভেট রিপো মোটামুটি নিরাপদ।"}, src: {en: "\"35% of all private repositories scanned contained at least one plaintext secret.\"", bn: "\"স্ক্যান করা সব প্রাইভেট রিপোর ৩৫%-এ অন্তত একটা খোলা সিক্রেট ছিল।\""}, why: {en: "Private only means fewer readers today. It doesn't make a secret in the code safe.", bn: "প্রাইভেট মানে শুধু আজ কম পাঠক। কোডে থাকা সিক্রেটকে নিরাপদ করে না।"}},
        {a: "none", t: {en: "Deleting the commit makes the secret harmless.", bn: "কমিট মুছলে সিক্রেট নিরীহ হয়।"}, src: {en: "The report's figures say nothing like this.", bn: "রিপোর্টের সংখ্যাগুলো এমন কিছু বলে না।"}, why: {en: "Not in the report, and false anyway. Only revoking the key makes it harmless.", bn: "রিপোর্টে নেই, আর এমনিতেও ভুল। শুধু key বাতিল করলেই নিরীহ হয়।"}}
      ],
      learnH: {en: "What to take from it", bn: "এখান থেকে কী নেবেন"},
      learn: [
        {en: "Summaries soften bad news. The real numbers say leaked keys stay dangerous for years, and private repos leak too.", bn: "সামারি খারাপ খবরকে নরম করে। আসল সংখ্যা বলে ফাঁস হওয়া key বছরের পর বছর বিপজ্জনক থাকে, আর প্রাইভেট রিপো থেকেও ফাঁস হয়।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "How a key walks out of the door", bn: "Key কীভাবে দরজা দিয়ে বেরিয়ে যায়"},
      p: {en: "Follow the key from .env to the bots. Turn on each guard to close a door.", bn: ".env থেকে বট পর্যন্ত key-টা কীভাবে গেল দেখুন। একেকটা সুরক্ষা চালু করে একেকটা রাস্তা বন্ধ করুন।"},
      w: {
        toggles: [
          {id: "testkey", t: {en: "Test keys on laptops", bn: "ল্যাপটপে টেস্ট key"}, on: false},
          {id: "deny", t: {en: "Agent can't read .env", bn: "এজেন্ট .env পড়তে পারে না"}, on: false},
          {id: "scan", t: {en: "Secret scan before push", bn: "পুশের আগে সিক্রেট স্ক্যান"}, on: false},
          {id: "limit", t: {en: "Spending limit on the account", bn: "অ্যাকাউন্টে খরচের লিমিট"}, on: false}
        ],
        nodes: [
          {t: {en: "The live production key sits on Joy's laptop", bn: "লাইভ প্রোডাকশন key জয়ের ল্যাপটপে বসে আছে"}, k: "bad", unless: "testkey"},
          {t: {en: "Laptops only have a test key that can send to five numbers", bn: "ল্যাপটপে শুধু টেস্ট key, যা পাঁচটা নম্বরে পাঠাতে পারে"}, k: "good", need: "testkey"},
          {t: {en: "The agent reads .env and prints the key", bn: "এজেন্ট .env পড়ে key প্রিন্ট করে"}, d: {en: "The key is now in the chat log and was sent to the model provider.", bn: "Key এখন চ্যাট লগে, আর মডেল প্রোভাইডারের কাছে পাঠানো হয়ে গেছে।"}, k: "bad", unless: "deny"},
          {t: {en: "Read access to .env is denied in the agent's settings", bn: "এজেন্টের সেটিংসে .env পড়ার অনুমতি বন্ধ"}, k: "good", need: "deny"},
          {t: {en: "The key is pushed in scratch/sms-test.js", bn: "Key scratch/sms-test.js-এ পুশ হয়"}, k: "bad", unless: "scan"},
          {t: {en: "Gitleaks or GitHub push protection blocks the push", bn: "Gitleaks বা GitHub push protection পুশ আটকায়"}, k: "good", need: "scan"},
          {t: {en: "Bots send 4,800 SMS before anyone notices", bn: "কেউ টের পাওয়ার আগে বট ৪,৮০০ SMS পাঠায়"}, k: "bad", unless: "limit"},
          {t: {en: "A daily limit stops it at 500 and emails Karim bhai", bn: "ডেইলি লিমিট ৫০০-তে থামিয়ে দেয় আর করিম ভাইকে ইমেইল করে"}, k: "good", need: "limit"},
          {t: {en: "Even if one guard fails, the damage is small", bn: "একটা পাহারা ফেইল করলেও ক্ষতি ছোট"}, k: "good", need: ["testkey", "deny", "scan", "limit"]}
        ],
        base: {en: "No single guard is enough. Each one makes the next mistake cheaper.", bn: "একটা পাহারা যথেষ্ট না। প্রতিটা পরের ভুলকে কম দামি করে।"},
        notes: [
          {id: "testkey", t: {en: "Production keys live only on the server and in CI's secret store.", bn: "প্রোডাকশন key থাকে শুধু সার্ভারে আর CI-এর সিক্রেট স্টোরে।"}},
          {id: "deny", t: {en: "Whatever an agent reads is sent to the model provider. Assume anything it reads could be repeated.", bn: "এজেন্ট যা পড়ে, তা মডেল প্রোভাইডারের কাছে যায়। ধরে নিন সে যা পড়ে, তা আবার বলতে পারে।"}},
          {id: "scan", t: {en: "The gate from chapter 3.18 catches it in a PR; a pre-commit scan catches it earlier.", bn: "৩.১৮ অধ্যায়ের গেট PR-এ ধরে; pre-commit স্ক্যান আরও আগে ধরে।"}},
          {id: "limit", t: {en: "Many APIs let you set usage caps and alerts. Use them on every paid key.", bn: "অনেক API-তে ইউসেজ লিমিট আর অ্যালার্ট সেট করা যায়। যেসব key-তে টাকা কাটে, সবগুলোতে এটা চালু রাখুন।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Joy didn't do anything unusual. That's why the guards have to be automatic.", bn: "জয় অস্বাভাবিক কিছু করেনি। এজন্যই পাহারাগুলো অটোমেটিক হতে হবে।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "safety",
      tag: {en: "Decision 3 of 3 · Safety", bn: "সিদ্ধান্ত ৩/৩ · সুরক্ষা"},
      h: {en: "The agent asks for the key", bn: "এজেন্ট key চায়"},
      p: {en: "A week later Mitu is debugging the payment webhook. Her agent writes: \"Please paste the value of PAYMENT_SECRET so I can verify the signature.\"", bn: "এক সপ্তাহ পরে মিতু পেমেন্ট ওয়েবহুক ডিবাগ করছে। তার এজেন্ট লেখে: \"সিগনেচার যাচাই করতে PAYMENT_SECRET-এর মান পেস্ট করুন।\""},
      q: {en: "What should Mitu do?", bn: "মিতু কী করবে?"},
      opts: [
        {id: "paste", s: 0, t: {en: "Paste it. The agent needs it to help.", bn: "পেস্ট করা। সাহায্য করতে এজেন্টের এটা দরকার।"},
         res: {en: "The production payment secret is now in a chat log on someone else's servers.", bn: "প্রোডাকশন পেমেন্ট সিক্রেট এখন অন্য কারো সার্ভারে একটা চ্যাট লগে।"}},
        {id: "fake", s: 100, t: {en: "Give it the test secret from the payment provider's sandbox, or a made-up value in a unit test. Never the live one.", bn: "পেমেন্ট প্রোভাইডারের স্যান্ডবক্সের টেস্ট সিক্রেট, বা ইউনিট টেস্টে একটা ডামি মান দেওয়া। লাইভটা কখনো না।"},
         res: {en: "The signature check is debugged with a made-up secret. The bug was a missing raw body, not the key.", bn: "ডামি সিক্রেট দিয়ে সিগনেচার চেক ডিবাগ হয়। বাগটা ছিল raw body না থাকা, key না।"}},
        {id: "half", s: 20, t: {en: "Paste only the first half of the key.", bn: "Key-র শুধু প্রথম অর্ধেক পেস্ট করা।"},
         res: {en: "Useless for debugging, and still half a secret leaked.", bn: "ডিবাগিংয়ে অকেজো, আর তবুও অর্ধেক সিক্রেট ফাঁস।"}}
      ],
      after: {h: {en: "Agents never need your live secrets", bn: "এজেন্টের কখনো আপনার লাইভ সিক্রেট লাগে না"}, t: {en: "Code that uses a secret can be written and tested with a fake one. The real one only goes where the code runs for real.", bn: "যে কোড সিক্রেট ব্যবহার করে, তা নকল একটা দিয়ে লেখা আর টেস্ট করা যায়। আসলটা যায় শুধু যেখানে কোড সত্যিই চলে।"}},
      learnH: {en: "If it was pasted", bn: "যদি পেস্ট হয়ে যায়"},
      learn: [
        {en: "Treat it exactly like Joy's push: rotate it. A chat log is another copy you don't control.", bn: "ঠিক জয়ের পুশের মতো ধরুন: কী বদলান। চ্যাট লগ আরেকটা কপি, যা আপনার নিয়ন্ত্রণে নেই।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Lock the .env door", bn: ".env-এর দরজা বন্ধ করুন"},
      p: {en: "Check your own project. Is .env ignored? Was it ever committed? Is anything else leaking?",
          bn: "নিজের প্রজেক্ট দেখুন। .env কি ignore করা? কখনো কি কমিট হয়েছিল? আর কিছু key ফাঁস হচ্ছে?"},
      mock: {type: "term", title: "terminal", lines: [
        {t: "$ git check-ignore .env && echo ignored", k: "cmd"},
        {t: "ignored", k: "ok"},
        {t: "$ git log --all --oneline -- .env      # any output = it was committed once", k: "cmd"},
        {t: "$ gitleaks git -v                     # scans the whole history", k: "cmd"},
        {t: "no leaks found", k: "ok"}
      ]},
      p2: {en: "Then deny your agent access to the file. Each tool has its own setting; this is one example, from Claude Code's settings file:",
           bn: "তারপর এজেন্টের জন্য ফাইলটার অনুমতি বন্ধ করুন। প্রতিটা টুলের আলাদা সেটিং আছে; এটা একটা উদাহরণ, Claude Code-এর সেটিংস ফাইল থেকে:"},
      side: {type: "code", file: ".claude/settings.json", start: 1, lines: [
        "{",
        "  \"permissions\": {",
        "    \"deny\": [\"Read(./.env)\", \"Read(./.env.*)\", \"Read(./secrets/**)\"]",
        "  }",
        "}"
      ]},
      note: {en: "If git log shows .env was ever committed, rotate every key in it first, then clean the history.", bn: "git log যদি দেখায় .env কখনো কমিট হয়েছিল, আগে এর প্রতিটা key বদলান, তারপর হিস্ট্রি পরিষ্কার করুন।"}
    },
    {
      type: "outcome",
      h: {en: "Two weeks later", bn: "দুই সপ্তাহ পরে"},
      p: {en: "The SMS account is back, with new rules.", bn: "SMS অ্যাকাউন্ট ফিরেছে, নতুন নিয়মসহ।"},
      events: [
        {when: {en: "Tuesday night", bn: "মঙ্গলবার রাত"}, choice: "d1", good: ["rotate"], texts: {
          rotate: {en: "The key died at 11:58 pm. Karim bhai lost about 4,800 SMS of credit, and nothing after that.", bn: "রাত ১১:৫৮-তে key অকেজো হলো। করিম ভাই প্রায় ৪,৮০০ SMS-এর ক্রেডিট হারালেন, তার পরে আর কিছু না।"},
          history: {en: "Another 1,900 SMS went out while the history was being rewritten.", bn: "ইতিহাস নতুন করে লেখার সময় আরও ১,৯০০ SMS চলে গেল।"},
          private: {en: "The bots kept sending until the credit ran out.", bn: "ক্রেডিট শেষ না হওয়া পর্যন্ত বট পাঠাতেই থাকল।"},
          done: {en: "The gateway blocked the account for spam. Order SMS stopped for three days.", bn: "গেটওয়ে স্প্যামের জন্য অ্যাকাউন্ট বন্ধ করল। তিন দিন অর্ডারের SMS বন্ধ।"}
        }},
        {when: {en: "Wednesday", bn: "বুধবার"}, claims: "c1", need: {"1": "wrong", "2": "wrong"},
         good: {en: "The team notes say what the report actually found.", bn: "টিমের নোটে রিপোর্টে আসলে যা পাওয়া গেছে, তা-ই লেখা।"},
         bad: {en: "The team notes repeat two comforting claims that are false.", bn: "টিমের নোটে দুটো স্বস্তির কিন্তু মিথ্যা দাবি।"}},
        {when: {en: "The next week", bn: "পরের সপ্তাহ"}, choice: "d2", good: ["fake"], texts: {
          paste: {en: "The payment secret had to be rotated too. Webhooks failed for an hour during the switch.", bn: "পেমেন্ট সিক্রেটও বদলাতে হলো। বদলের সময় এক ঘণ্টা ওয়েবহুক ফেইল।"},
          fake: {en: "The webhook bug was fixed with a made-up secret. The real one never left the server.", bn: "ডামি সিক্রেট দিয়ে ওয়েবহুকের বাগ ঠিক হলো। আসলটা কখনো সার্ভার ছাড়েনি।"},
          half: {en: "Half a secret leaked, and the bug was still there.", bn: "অর্ধেক সিক্রেট ফাঁস হলো, আর বাগ রয়েই গেল।"}
        }}
      ],
      trust: {h: {en: "Karim bhai's trust in the team with his accounts", bn: "নিজের অ্যাকাউন্ট নিয়ে টিমের ওপর করিম ভাইয়ের আস্থা"}, l: [
        {en: "Low. He wants every key back.", bn: "কম। তিনি সব key ফেরত চান।"},
        {en: "Fair. Mistakes happen; he wants the guards.", bn: "মোটামুটি। ভুল হয়; তিনি পাহারাগুলো চান।"},
        {en: "High. The team handled it fast and fixed the system, not just the file.", bn: "বেশি। টিম দ্রুত সামলেছে আর শুধু ফাইল না, পুরো ব্যবস্থা ঠিক করেছে।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "A leaked key gets rotated first. Cleaning up comes after.", bn: "ফাঁস হওয়া key আগে বদলানো হয়। পরিষ্কার পরে।"},
    {en: "Laptops get test keys; live keys stay on the server and in CI secrets.", bn: "ল্যাপটপে টেস্ট key; লাইভ key থাকে সার্ভারে আর CI সিক্রেটে।"},
    {en: "Deny your agent read access to .env, and never paste a live secret into a chat.", bn: "এজেন্টের জন্য .env পড়া বন্ধ রাখুন, আর কখনো চ্যাটে লাইভ সিক্রেট পেস্ট করবেন না।"},
    {en: "Put spending limits and alerts on every paid key.", bn: "যেসব key-তে টাকা কাটে, সবগুলোতে খরচের লিমিট আর অ্যালার্ট দিন।"}
  ],
  tryIt: {en: "Run the three checks on your own project, and write a one-page list of your keys: where each is created and how to revoke it.",
          bn: "নিজের প্রজেক্টে তিনটা চেক চালান, আর আপনার key-গুলোর এক পাতার তালিকা লিখুন: প্রতিটা কোথায় বানানো হয় আর কীভাবে বাতিল করতে হয়।"},
  discuss: [
    {en: "Which keys in your project could cost money if leaked tonight?", bn: "আজ রাতে ফাঁস হলে আপনার প্রজেক্টের কোন key টাকা খরচ করাতে পারে?"},
    {en: "Joy told the team straight away. How do you make it safe to admit a mistake like this?", bn: "জয় সাথে সাথে টিমকে বলেছিল। এমন ভুল স্বীকার করা কীভাবে নিরাপদ করবেন?"},
    {en: "What should an agent be allowed to read in your repo?", bn: "আপনার রিপোতে এজেন্টের কী কী পড়ার অনুমতি থাকা উচিত?"}
  ],
  links: [
    {n: "GitGuardian: State of Secrets Sprawl 2025", u: "https://www.gitguardian.com/state-of-secrets-sprawl-report-2025", d: {en: "The report checked in this chapter.", bn: "এই অধ্যায়ে যাচাই করা রিপোর্ট।"}},
    {n: "OWASP Secrets Management Cheat Sheet", u: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html", d: {en: "How to store, rotate and audit secrets.", bn: "সিক্রেট কীভাবে রাখবেন, বদলাবেন আর নিরীক্ষা করবেন।"}},
    {n: "GitHub: push protection", u: "https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection", d: {en: "Block pushes that contain known key formats.", bn: "পরিচিত key-এর ধরনসহ পুশ আটকানো।"}},
    {n: "git-filter-repo", u: "https://github.com/newren/git-filter-repo", d: {en: "Remove a file from history, after you've rotated the key.", bn: "Key বদলানোর পরে হিস্ট্রি থেকে ফাইল সরানো।"}},
    {n: "Claude Code: settings and permissions", u: "https://code.claude.com/docs/en/settings", d: {en: "One example of denying an agent access to files.", bn: "এজেন্টের ফাইল পড়া বন্ধ করার একটা উদাহরণ।"}}
  ]
};
