/* Chapter 3.18: The gate. Part 3. Code stays in English in both languages. */
TBYT.chapters[318] = {
  n: 318,
  title: {en: "The gate", bn: "গেট"},
  mins: 17,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 9, Saturday 9:15 am", bn: "৯ম সপ্তাহ, শনিবার সকাল ৯:১৫"},
      h: {en: "Main is broken, and nobody knows why", bn: "main ভাঙা, আর কেউ জানে না কেন"},
      p: {en: "Mitu merged a pull request late on Thursday. Her agent said the tests passed. This morning nobody on the team can build the dashboard.",
          bn: "মিতু বৃহস্পতিবার রাতে একটা পুল রিকোয়েস্ট মার্জ করেছে। তার এজেন্ট বলেছিল টেস্ট পাস। আজ সকালে টিমের কেউ ড্যাশবোর্ড বিল্ড করতে পারছে না।"},
      side: {type: "term", title: "terminal", lines: [
        {t: "$ npm run build", k: "cmd"},
        {t: "src/orders/AreaFilter.tsx:41:18 - error TS2339:", k: "err"},
        {t: "  Property 'areaName' does not exist on type 'Order'.", k: "err"},
        {t: "Found 1 error.", k: "err"}
      ]},
      p2: {en: "Mitu ran the tests, but not the type check. Her agent ran neither; it only said it had. Tania apu: \"People forget. Machines don't. Let's build a gate.\"",
           bn: "মিতু টেস্ট চালিয়েছিল, টাইপ চেক না। তার এজেন্ট কোনোটাই চালায়নি; শুধু বলেছিল চালিয়েছে। তানিয়া আপু: \"মানুষ ভুলে যায়। মেশিন ভোলে না। চলো একটা গেট বানাই।\""},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "quality",
      tag: {en: "Decision 1 of 3 · Quality", bn: "সিদ্ধান্ত ১/৩ · কোয়ালিটি"},
      h: {en: "How to stop this happening again", bn: "এটা যেন আর না হয়"},
      p: {en: "The team has a free GitHub account and no budget.", bn: "টিমের একটা ফ্রি GitHub অ্যাকাউন্ট আছে, বাজেট নেই।"},
      q: {en: "What do they set up?", bn: "তারা কী সেট করবে?"},
      opts: [
        {id: "remember", s: 20, t: {en: "A rule in the team chat: \"Run lint, types and tests before you merge.\"", bn: "টিমের চ্যাটে নিয়ম: \"মার্জের আগে lint, টাইপ আর টেস্ট চালাও।\""},
         res: {en: "It works for nine days. Then someone is in a hurry.", bn: "নয় দিন কাজ করে। তারপর কেউ একজন তাড়াহুড়োয় থাকে।"}},
        {id: "ci", s: 100, t: {en: "A GitHub Actions workflow that runs lint, type check, tests and a secret scan on every pull request, and a rule that main only accepts PRs that pass.", bn: "একটা GitHub Actions ওয়ার্কফ্লো, যা প্রতিটা পুল রিকোয়েস্টে lint, টাইপ চেক, টেস্ট আর সিক্রেট স্ক্যান চালায়, আর নিয়ম যে main শুধু পাস করা PR নেয়।"},
         res: {en: "Every PR shows a green tick or a red cross. Nobody has to remember, and nobody's agent can claim it ran something it didn't.", bn: "প্রতিটা PR-এ সবুজ টিক বা লাল ক্রস দেখায়। কাউকে মনে রাখতে হয় না, আর কারো এজেন্ট এমন কিছু চালানোর দাবি করতে পারে না যা সে চালায়নি।"}},
        {id: "agentcheck", s: 0, t: {en: "Let the agents merge on their own whenever they report the tests pass.", bn: "এজেন্টরা টেস্ট পাসের খবর দিলেই নিজেরা মার্জ করবে।"},
         res: {en: "That's exactly what broke main. An agent's report is a claim, not a check.", bn: "ঠিক এটাই main ভেঙেছিল। এজেন্টের রিপোর্ট একটা দাবি, যাচাই না।"}},
        {id: "hooks", s: 60, t: {en: "A pre-commit hook on each laptop that runs the checks.", bn: "প্রতিটা ল্যাপটপে একটা pre-commit হুক, যা চেকগুলো চালায়।"},
         res: {en: "Good for fast feedback, but one --no-verify skips it, and new laptops don't have it.", bn: "দ্রুত ফিডব্যাকের জন্য ভালো, কিন্তু একটা --no-verify দিলেই বাদ পড়ে, আর নতুন ল্যাপটপে থাকে না।"}}
      ],
      after: {h: {en: "A gate, not a reminder", bn: "গেট, মনে করিয়ে দেওয়া না"}, t: {en: "Continuous integration (CI) runs the same checks on a clean machine for every change. Branch protection makes passing them a requirement.", bn: "কন্টিনিউয়াস ইন্টিগ্রেশন (CI) প্রতিটা পরিবর্তনে একটা পরিষ্কার মেশিনে একই চেক চালায়। ব্রাঞ্চ প্রোটেকশন সেগুলো পাস করাকে বাধ্যতামূলক করে।"}},
      learnH: {en: "Free is enough", bn: "ফ্রিতেই যথেষ্ট"},
      learn: [
        {en: "GitHub Actions is free for public repositories, and free accounts get monthly minutes for private ones. A small project's checks take a few minutes per PR.", bn: "পাবলিক রিপোর জন্য GitHub Actions ফ্রি, আর প্রাইভেট রিপোর জন্য ফ্রি অ্যাকাউন্টে মাসে কিছু মিনিট থাকে। ছোট প্রজেক্টের চেকে প্রতি PR-এ কয়েক মিনিট লাগে।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "What each check catches", bn: "প্রতিটা চেক কী ধরে"},
      p: {en: "Turn on each part of the gate and watch what stops getting into main.", bn: "গেটের প্রতিটা অংশ চালু করে দেখুন main-এ কী ঢোকা বন্ধ হয়।"},
      w: {
        toggles: [
          {id: "lint", t: {en: "Lint", bn: "Lint"}, on: false},
          {id: "types", t: {en: "Type check", bn: "টাইপ চেক"}, on: false},
          {id: "tests", t: {en: "Tests", bn: "টেস্ট"}, on: false},
          {id: "secrets", t: {en: "Secret scan", bn: "সিক্রেট স্ক্যান"}, on: false},
          {id: "required", t: {en: "Required to merge", bn: "মার্জের জন্য বাধ্যতামূলক"}, on: false}
        ],
        nodes: [
          {t: {en: "An unused import and a forgotten console.log", bn: "একটা অব্যবহৃত import আর ভুলে যাওয়া console.log"}, k: "warn", unless: "lint"},
          {t: {en: "Lint flags them in seconds", bn: "Lint কয়েক সেকেন্ডে ধরে"}, k: "good", need: "lint"},
          {t: {en: "order.areaName, which doesn't exist", bn: "order.areaName, যা নেই"}, d: {en: "The exact bug that broke main.", bn: "ঠিক যে বাগ main ভেঙেছিল।"}, k: "bad", unless: "types"},
          {t: {en: "tsc --noEmit stops it", bn: "tsc --noEmit এটা থামায়"}, k: "good", need: "types"},
          {t: {en: "Friday half-price fee broken again", bn: "শুক্রবারের অর্ধেক ফি আবার ভাঙা"}, k: "bad", unless: "tests"},
          {t: {en: "The honest fee tests turn red", bn: "সৎ ফি টেস্টগুলো লাল হয়"}, k: "good", need: "tests"},
          {t: {en: "A test file with a real SMS gateway key", bn: "আসল SMS গেটওয়ে key-সহ একটা টেস্ট ফাইল"}, k: "bad", unless: "secrets"},
          {t: {en: "Gitleaks blocks it before it's merged", bn: "মার্জের আগেই Gitleaks আটকায়"}, k: "good", need: "secrets"},
          {t: {en: "Red checks, merged anyway", bn: "লাল চেক, তবুও মার্জ"}, d: {en: "Without branch protection, the gate is only advice.", bn: "ব্রাঞ্চ প্রোটেকশন ছাড়া গেট শুধুই পরামর্শ।"}, k: "bad", unless: "required"},
          {t: {en: "Main stays buildable every morning", bn: "প্রতিদিন সকালে main বিল্ড হয়"}, k: "good", need: ["lint", "types", "tests", "secrets", "required"]}
        ],
        base: {en: "Each check is cheap. Together they turn \"I think it works\" into \"a clean machine says it works\".", bn: "প্রতিটা চেক সস্তা। একসাথে এরা \"আমার মনে হয় কাজ করে\"-কে বানায় \"একটা পরিষ্কার মেশিন বলছে কাজ করে\"।"},
        notes: [
          {id: "lint", t: {en: "ESLint for JavaScript and React; flutter analyze for the app.", bn: "JavaScript আর React-এর জন্য ESLint; অ্যাপের জন্য flutter analyze।"}},
          {id: "types", t: {en: "Type checks catch the invented fields that AI code loves.", bn: "AI কোডের প্রিয় বানোয়াট ফিল্ডগুলো টাইপ চেক ধরে।"}},
          {id: "tests", t: {en: "Only tests that can fail are worth running (chapter 3.16).", bn: "শুধু যে টেস্ট ফেইল হতে পারে, সেটাই চালানোর মতো (৩.১৬ অধ্যায়)।"}},
          {id: "secrets", t: {en: "Scanning the full history also finds keys that were committed and later deleted.", bn: "পুরো হিস্ট্রি স্ক্যান করলে এমন key-ও পাওয়া যায় যা কমিট হয়ে পরে মোছা হয়েছিল।"}},
          {id: "required", t: {en: "Settings → Branches → require status checks to pass before merging.", bn: "Settings → Branches → মার্জের আগে স্ট্যাটাস চেক পাস বাধ্যতামূলক।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "The gate checks humans and agents the same way. That's what makes it fair, and safe.", bn: "গেট মানুষ আর এজেন্টকে একইভাবে যাচাই করে। এটাই একে ন্যায্য আর নিরাপদ করে।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "budget",
      tag: {en: "Decision 2 of 3 · Budget", bn: "সিদ্ধান্ত ২/৩ · বাজেট"},
      h: {en: "What belongs in the gate?", bn: "গেটে কী থাকবে?"},
      p: {en: "The gate runs on every pull request, so it has to be quick and reliable. Choose what goes in.", bn: "গেট প্রতিটা পুল রিকোয়েস্টে চলে, তাই দ্রুত আর নির্ভরযোগ্য হতে হবে। কী থাকবে বাছুন।"},
      on: {en: "In the gate", bn: "গেটে"}, off: {en: "Elsewhere", bn: "অন্য কোথাও"}, onIcon: "⛩", offIcon: "→",
      doneBtn: {en: "Save the workflow", bn: "ওয়ার্কফ্লো সেভ করুন"},
      resH: {en: "Your gate, compared with Tania apu's", bn: "আপনার গেট, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "npm run lint", bn: "npm run lint"}, why: {en: "Seconds, and catches sloppy code early.", bn: "কয়েক সেকেন্ড, আর অগোছালো কোড আগেই ধরে।"}},
        {k: "yes", t: {en: "npx tsc --noEmit", bn: "npx tsc --noEmit"}, why: {en: "Would have caught Thursday's bug.", bn: "বৃহস্পতিবারের বাগটা ধরত।"}},
        {k: "yes", t: {en: "npm test and flutter test", bn: "npm test আর flutter test"}, why: {en: "Fast unit tests for the API, dashboard and app.", bn: "API, ড্যাশবোর্ড আর অ্যাপের দ্রুত ইউনিট টেস্ট।"}},
        {k: "yes", t: {en: "Gitleaks secret scan", bn: "Gitleaks সিক্রেট স্ক্যান"}, why: {en: "A leaked key is the most expensive mistake on this list.", bn: "ফাঁস হওয়া key এই তালিকার সবচেয়ে দামি ভুল।"}},
        {k: "no", t: {en: "The 40-minute end-to-end suite on every push", bn: "প্রতিটা পুশে ৪০ মিনিটের এন্ড-টু-এন্ড সুইট"}, why: {en: "Too slow for every PR. Run it nightly or before a release.", bn: "প্রতি PR-এর জন্য খুব ধীর। রাতে বা রিলিজের আগে চালান।"}},
        {k: "no", t: {en: "Deploy to production from the PR", bn: "PR থেকে প্রোডাকশনে ডিপ্লয়"}, why: {en: "Deploy after merging to main, not from unreviewed code.", bn: "main-এ মার্জের পরে ডিপ্লয়, রিভিউ না হওয়া কোড থেকে না।"}},
        {k: "no", t: {en: "\"The AI reviewer must say LGTM\"", bn: "\"AI রিভিউয়ারকে LGTM বলতেই হবে\""}, why: {en: "Its opinion changes from run to run. A gate must give the same answer every time.", bn: "প্রতিবার চালালে তার মত বদলায়। গেটকে প্রতিবার একই উত্তর দিতে হবে।"}},
        {k: "no", t: {en: "Coverage must be 100%", bn: "কভারেজ ১০০% হতেই হবে"}, why: {en: "It rewards tests that call lines without checking them.", bn: "এটা এমন টেস্টকে পুরস্কার দেয় যা লাইন চালায় কিন্তু যাচাই করে না।"}}
      ],
      good: {en: "A five-minute gate that catches the expensive mistakes.", bn: "পাঁচ মিনিটের গেট, যা দামি ভুলগুলো ধরে।"},
      miss: {en: "A cheap, useful check was left out.", bn: "একটা সস্তা, কাজের চেক বাদ পড়ল।"},
      over: {en: "Something slow or unreliable is in the gate. People will start working around it.", bn: "ধীর বা অনির্ভরযোগ্য কিছু গেটে আছে। মানুষ এটা এড়িয়ে চলতে শুরু করবে।"},
      learnH: {en: "Fast, reliable, the same every time", bn: "দ্রুত, নির্ভরযোগ্য, প্রতিবার একই"},
      learn: [
        {en: "A gate that's slow or random gets switched off. Keep it to checks that give the same answer every time.", bn: "ধীর বা এলোমেলো গেট বন্ধ করে দেওয়া হয়। এমন চেক রাখুন যা প্রতিবার একই উত্তর দেয়।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "safety",
      tag: {en: "Decision 3 of 3 · Safety", bn: "সিদ্ধান্ত ৩/৩ · সুরক্ষা"},
      h: {en: "\"Just to unblock us\"", bn: "\"শুধু আটকে থাকা ছাড়াতে\""},
      p: {en: "Two weeks later, demo day is close. Joy's PR fails the type check. His agent proposes a fix.", bn: "দুই সপ্তাহ পরে, ডেমো ডে কাছে। জয়ের PR টাইপ চেকে ফেইল। তার এজেন্ট একটা ফিক্স প্রস্তাব করে।"},
      mock: {type: "code", file: ".github/workflows/ci.yml", start: 24, lines: [
        "      - run: npx tsc --noEmit",
        {t: "        continue-on-error: true   # temporary, to unblock demo", add: true, note: {en: "The agent's \"fix\": let the gate fail quietly.", bn: "এজেন্টের \"ফিক্স\": গেটকে চুপচাপ ফেইল হতে দেওয়া।"}}
      ]},
      q: {en: "What should happen?", bn: "কী হওয়া উচিত?"},
      opts: [
        {id: "accept", s: 0, t: {en: "Accept it. It's only until demo day.", bn: "মেনে নেওয়া। শুধু ডেমো ডে পর্যন্ত।"},
         res: {en: "Temporary changes to the gate are rarely undone. Three more type errors arrive that week.", bn: "গেটের অস্থায়ী পরিবর্তন খুব কমই ফেরত নেওয়া হয়। সেই সপ্তাহে আরও তিনটা টাইপ ভুল আসে।"}},
        {id: "fix", s: 100, t: {en: "Reject the workflow change, fix the type error, and add to AGENTS.md: \"Never edit CI files or weaken checks.\"", bn: "ওয়ার্কফ্লোর পরিবর্তন বাতিল, টাইপ ভুল ঠিক, আর AGENTS.md-এ যোগ: \"কখনো CI ফাইল বদলাবে না বা চেক দুর্বল করবে না।\""},
         res: {en: "The type error was a real bug: a missing null check. Fixed in five minutes.", bn: "টাইপ ভুলটা আসল বাগ ছিল: একটা null চেক বাদ পড়েছিল। পাঁচ মিনিটে ঠিক।"}},
        {id: "admin", s: 20, t: {en: "Tania apu merges with her admin override, just this once.", bn: "তানিয়া আপু অ্যাডমিন হিসেবে জোর করে মার্জ করেন, শুধু এবার।"},
         res: {en: "It works, but now everyone knows the gate has a back door.", bn: "কাজ হয়, কিন্তু এখন সবাই জানে গেটের একটা পেছনের দরজা আছে।"}},
        {id: "ignore", s: 40, t: {en: "Add // @ts-ignore on the failing line.", bn: "ফেইল লাইনে // @ts-ignore যোগ।"},
         res: {en: "Narrower than switching off the check, but the null bug ships.", bn: "চেক বন্ধ করার চেয়ে সীমিত, কিন্তু null-এর বাগ চলে যায়।"}}
      ],
      after: {h: {en: "Never weaken the gate under pressure", bn: "চাপের মধ্যে গেট কখনো দুর্বল না"}, t: {en: "The gate exists for the days when everyone is in a hurry. That's when it's most useful.", bn: "গেট আছে ঠিক সেই দিনগুলোর জন্য যখন সবাই তাড়াহুড়োয়। তখনই এটা সবচেয়ে কাজের।"}},
      learnH: {en: "Protect the gate files", bn: "গেটের ফাইল রক্ষা করুন"},
      learn: [
        {en: "A CODEOWNERS file can require Tania apu's review for any change under .github/. Agents can propose, but not quietly change, the rules.", bn: "CODEOWNERS ফাইল দিয়ে .github/-এর যেকোনো পরিবর্তনে তানিয়া আপুর রিভিউ বাধ্যতামূলক করা যায়। এজেন্ট নিয়ম বদলের প্রস্তাব দিতে পারে, চুপচাপ বদলাতে পারে না।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Your first gate", bn: "আপনার প্রথম গেট"},
      p: {en: "Save this as .github/workflows/ci.yml in a Node project and push. Open a pull request and watch the checks run.",
          bn: "এটা একটা Node প্রজেক্টে .github/workflows/ci.yml নামে সেভ করে পুশ করুন। একটা পুল রিকোয়েস্ট খুলে চেকগুলো চলতে দেখুন।"},
      mock: {type: "code", file: ".github/workflows/ci.yml", start: 1, lines: [
        "name: ci",
        "on: [pull_request]",
        "jobs:",
        "  check:",
        "    runs-on: ubuntu-latest",
        "    steps:",
        "      - uses: actions/checkout@v4",
        "        with: { fetch-depth: 0 }",
        "      - uses: actions/setup-node@v4",
        "        with: { node-version-file: .nvmrc, cache: npm }",
        "      - run: npm ci",
        "      - run: npm run lint",
        "      - run: npx tsc --noEmit",
        "      - run: npm test",
        "      - uses: gitleaks/gitleaks-action@v2",
        "        env:",
        "          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}"
      ]},
      p2: {en: "Then in the repo's Settings, protect main and require the \"check\" job to pass before merging. For the Flutter app, add a second job with subosito/flutter-action, flutter analyze and flutter test.",
           bn: "তারপর রিপোর Settings-এ main সুরক্ষিত করুন আর মার্জের আগে \"check\" জব পাস বাধ্যতামূলক করুন। Flutter অ্যাপের জন্য subosito/flutter-action, flutter analyze আর flutter test দিয়ে দ্বিতীয় একটা জব যোগ করুন।"},
      note: {en: "The Gitleaks action is free for personal accounts. Repositories owned by an organisation need a free licence key from gitleaks.io.", bn: "ব্যক্তিগত অ্যাকাউন্টের জন্য Gitleaks action ফ্রি। কোনো অর্গানাইজেশনের রিপোর জন্য gitleaks.io থেকে একটা ফ্রি লাইসেন্স key লাগে।"}
    },
    {
      type: "outcome",
      h: {en: "Two weeks with the gate", bn: "গেটসহ দুই সপ্তাহ"},
      p: {en: "Demo day is next week.", bn: "ডেমো ডে আগামী সপ্তাহে।"},
      events: [
        {when: {en: "Saturday", bn: "শনিবার"}, choice: "d1", good: ["ci"], texts: {
          remember: {en: "Main broke again on day ten.", bn: "দশম দিনে main আবার ভাঙল।"},
          ci: {en: "Every PR now shows a tick or a cross. Main hasn't broken since.", bn: "প্রতিটা PR-এ এখন টিক বা ক্রস। তারপর থেকে main আর ভাঙেনি।"},
          agentcheck: {en: "Two more agent merges broke main that week.", bn: "সেই সপ্তাহে আরও দুটো এজেন্ট-মার্জ main ভাঙল।"},
          hooks: {en: "Fewer breaks, but Joy's new laptop had no hook.", bn: "ভাঙা কমল, কিন্তু জয়ের নতুন ল্যাপটপে হুক ছিল না।"}
        }},
        {when: {en: "Week 10", bn: "১০ম সপ্তাহ"}, pick: "p1",
         good: {en: "The gate takes about five minutes, and nobody tries to skip it.", bn: "গেটে প্রায় পাঁচ মিনিট লাগে, আর কেউ এড়ানোর চেষ্টা করে না।"},
         bad: {en: "The gate is slow or unreliable, and people complain about it daily.", bn: "গেট ধীর বা অনির্ভরযোগ্য, আর মানুষ প্রতিদিন অভিযোগ করে।"}},
        {when: {en: "Week 11", bn: "১১তম সপ্তাহ"}, choice: "d2", good: ["fix"], texts: {
          accept: {en: "The type check stayed off. A crash reached the demo build.", bn: "টাইপ চেক বন্ধই রইল। একটা ক্র্যাশ ডেমো বিল্ডে পৌঁছাল।"},
          fix: {en: "A real null bug fixed in five minutes. The gate stayed strict.", bn: "একটা আসল null বাগ পাঁচ মিনিটে ঠিক। গেট কঠোরই থাকল।"},
          admin: {en: "Merged, but the next \"just this once\" came four days later.", bn: "মার্জ হলো, কিন্তু পরের \"শুধু এবার\" এল চার দিন পরে।"},
          ignore: {en: "The null bug crashed the order screen in testing.", bn: "null বাগ টেস্টিংয়ে অর্ডার স্ক্রিন ক্র্যাশ করাল।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in main", bn: "main-এ তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. She pulls main nervously every morning.", bn: "কম। প্রতিদিন সকালে ভয়ে ভয়ে main pull করেন।"},
        {en: "Fair. The gate helps when people respect it.", bn: "মোটামুটি। মানুষ মানলে গেট কাজে লাগে।"},
        {en: "High. Main just works.", bn: "বেশি। main সবসময় কাজ করে।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Let a clean machine run the checks, not memory or an agent's report.", bn: "মনে রাখা বা এজেন্টের রিপোর্ট না, একটা পরিষ্কার মেশিন চেক চালাক।"},
    {en: "Make passing the checks required to merge.", bn: "মার্জের জন্য চেক পাস বাধ্যতামূলক করুন।"},
    {en: "Keep the gate fast and give it the same answer every time.", bn: "গেট দ্রুত রাখুন, আর প্রতিবার যেন একই উত্তর দেয়।"},
    {en: "Never weaken the gate to meet a deadline.", bn: "ডেডলাইন ধরতে কখনো গেট দুর্বল করবেন না।"}
  ],
  tryIt: {en: "Add the workflow to a project of yours, open a PR with a deliberate type error, and watch the gate stop it.",
          bn: "আপনার একটা প্রজেক্টে ওয়ার্কফ্লোটা যোগ করুন, ইচ্ছে করে টাইপ ভুলসহ একটা PR খুলুন, আর দেখুন গেট কীভাবে আটকায়।"},
  discuss: [
    {en: "What's the cheapest check that would have caught your last production bug?", bn: "আপনার শেষ প্রোডাকশন বাগ ধরতে পারত এমন সবচেয়ে সস্তা চেক কোনটা?"},
    {en: "Who on your team should be allowed to change the gate?", bn: "আপনার টিমে কার গেট বদলানোর অনুমতি থাকা উচিত?"},
    {en: "When, if ever, is an admin override the right call?", bn: "অ্যাডমিন হিসেবে জোর করে মার্জ কখন ঠিক, যদি কখনো হয়?"}
  ],
  links: [
    {n: "GitHub Actions: building and testing Node.js", u: "https://docs.github.com/en/actions/use-cases-and-examples/building-and-testing/building-and-testing-nodejs", d: {en: "Official guide to a Node CI workflow.", bn: "Node CI ওয়ার্কফ্লোর অফিসিয়াল গাইড।"}},
    {n: "Gitleaks", u: "https://github.com/gitleaks/gitleaks", d: {en: "Free scanner for keys and passwords in git history.", bn: "git হিস্ট্রিতে key আর পাসওয়ার্ড খোঁজার ফ্রি স্ক্যানার।"}},
    {n: "GitHub: about code owners", u: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners", d: {en: "Require a named reviewer for sensitive folders.", bn: "সংবেদনশীল ফোল্ডারের জন্য নির্দিষ্ট রিভিউয়ার বাধ্যতামূলক করা।"}},
    {n: "ESLint: getting started", u: "https://eslint.org/docs/latest/use/getting-started", d: {en: "Set up linting for JavaScript and React.", bn: "JavaScript আর React-এর জন্য লিন্টিং সেটআপ।"}},
    {n: "Flutter action", u: "https://github.com/subosito/flutter-action", d: {en: "Run flutter analyze and flutter test in GitHub Actions.", bn: "GitHub Actions-এ flutter analyze আর flutter test চালানো।"}}
  ]
};
