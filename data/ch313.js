/* Chapter 3.13: 335 lines for a date picker. Part 3. Code stays in English in both languages. */
TBYT.chapters[313] = {
  n: 313,
  title: {en: "335 lines for a date picker", bn: "একটা ডেট পিকারের জন্য ৩৩৫ লাইন"},
  mins: 14,
  screens: [
    {
      type: "scene",
      tag: {en: "Week 7, Sunday 2:00 pm", bn: "৭ম সপ্তাহ, রবিবার দুপুর ২টা"},
      h: {en: "Pick a delivery day", bn: "ডেলিভারির দিন বাছাই"},
      p: {en: "Shops want customers to choose a delivery day, up to 7 days ahead, never on Friday. Mitu asks the agent for a date picker in the React dashboard.",
          bn: "দোকানগুলো চায় কাস্টমাররা ডেলিভারির দিন বেছে নিক, ৭ দিন পর্যন্ত আগে, শুক্রবার কখনো না। মিতু এজেন্টের কাছে React ড্যাশবোর্ডের জন্য একটা ডেট পিকার চায়।"},
      side: {type: "ai", name: {en: "Coding agent", bn: "কোডিং এজেন্ট"}, user: {en: "Add a delivery date picker to the order form.", bn: "অর্ডার ফর্মে একটা ডেলিভারির তারিখ বাছার পিকার যোগ করো।"},
        intro: {en: "Here's a fully custom, accessible DatePicker component:", bn: "এই নিন সম্পূর্ণ নিজস্ব, সহজে ব্যবহারযোগ্য একটা DatePicker কম্পোনেন্ট:"},
        list: [{en: "DatePicker.tsx (335 lines): calendar grid, month navigation, keyboard support, styles", bn: "DatePicker.tsx (৩৩৫ লাইন): ক্যালেন্ডার গ্রিড, মাস বদলানো, কিবোর্ড সাপোর্ট, স্টাইল"}],
        outro: {en: "It works and looks great!", bn: "চলে, আর দেখতেও দারুণ!"}},
      p2: {en: "It does work. Mitu is pleased. Tania apu asks one question in review: \"Didn't we already have one?\"",
           bn: "আসলেই চলে। মিতু খুশি। রিভিউতে তানিয়া আপু একটাই প্রশ্ন করেন: \"আমাদের কি আগে থেকেই একটা ছিল না?\""},
      note: {en: "You will make 3 decisions.", bn: "আপনি ৩টা সিদ্ধান্ত নেবেন।"}
    },
    {
      type: "choice",
      id: "d1",
      skill: "quality",
      tag: {en: "Decision 1 of 3 · Quality", bn: "সিদ্ধান্ত ১/৩ · কোয়ালিটি"},
      h: {en: "Before merging", bn: "মার্জের আগে"},
      p: {en: "Mitu asks Sifat what to do with the 335 lines.", bn: "৩৩৫ লাইন দিয়ে কী করবে, মিতু সিফাতকে জিজ্ঞেস করে।"},
      q: {en: "What should she do?", bn: "তার কী করা উচিত?"},
      opts: [
        {id: "merge", s: 0, t: {en: "Merge it. It works.", bn: "মার্জ করে দেওয়া। চলছে তো।"},
         res: {en: "335 more lines to maintain. The next bug report is about Safari, and nobody knows the code.", bn: "রক্ষণাবেক্ষণের জন্য আরও ৩৩৫ লাইন। পরের বাগ রিপোর্ট Safari নিয়ে, আর কেউ কোডটা চেনে না।"}},
        {id: "search", s: 100, t: {en: "Ask: \"Before writing anything, check package.json, web/src/components and the browser's built-in inputs. What already does this?\"", bn: "জিজ্ঞেস করা: \"কিছু লেখার আগে package.json, web/src/components আর ব্রাউজারের নিজস্ব ইনপুট দেখো। কোনটা আগে থেকেই এটা করে?\""},
         res: {en: "The answer: the browser's own input type=\"date\" with min and max, plus date-fns, which is already installed. Twelve lines.", bn: "উত্তর: ব্রাউজারের নিজস্ব input type=\"date\", min আর max সহ, আর আগে থেকে ইনস্টল করা date-fns। বারো লাইন।"}},
        {id: "short", s: 30, t: {en: "Ask the agent to make it shorter.", bn: "এজেন্টকে ছোট করতে বলা।"},
         res: {en: "It becomes 210 lines of denser code. Still custom, now harder to read.", bn: "হয়ে যায় ২১০ লাইনের ঘন কোড। এখনো নিজস্ব, এখন পড়তে আরও কঠিন।"}},
        {id: "pkg", s: 20, t: {en: "Install the most popular date picker package instead.", bn: "বরং সবচেয়ে জনপ্রিয় ডেট পিকার প্যাকেজটা ইনস্টল করা।"},
         res: {en: "A third date library in the project, adding size to every page load.", bn: "প্রজেক্টে তৃতীয় তারিখের লাইব্রেরি, প্রতিটা পেজ লোডের আকার বাড়িয়ে।"}}
      ],
      after: {h: {en: "Reuse first", bn: "আগে পুনর্ব্যবহার"}, t: {en: "Agents write new code easily because that's what they're asked for. They rarely stop to check what you already have unless you ask.", bn: "এজেন্ট সহজেই নতুন কোড লেখে, কারণ তাদের কাছে সেটাই চাওয়া হয়। না বললে তারা খুব কমই থেমে দেখে আপনার কাছে আগে থেকে কী আছে।"}},
      learnH: {en: "Every line has a cost", bn: "প্রতিটা লাইনের একটা দাম আছে"},
      learn: [
        {en: "Code is cheap to write with AI and still costs the same to read, test, fix and change. Less code is less of all four.", bn: "AI দিয়ে কোড লেখা সস্তা, কিন্তু পড়া, টেস্ট, ঠিক আর বদলানোর খরচ একই থাকে। কম কোড মানে চারটারই কম খরচ।"}
      ]
    },
    {
      type: "hood", anim: "flow",
      tag: {en: "Under the hood", bn: "ভেতরের কথা"},
      h: {en: "Search before you write", bn: "লেখার আগে খুঁজুন"},
      p: {en: "Turn on each habit and see how big the change gets.", bn: "প্রতিটা অভ্যাস চালু করে দেখুন পরিবর্তন কতটা বড় হয়।"},
      w: {
        toggles: [
          {id: "search", t: {en: "Search what exists first", bn: "আগে যা আছে খোঁজা"}, on: false},
          {id: "rule", t: {en: "Rule in AGENTS.md", bn: "AGENTS.md-তে নিয়ম"}, on: false}
        ],
        nodes: [
          {t: {en: "Request: a delivery date picker", bn: "রিকোয়েস্ট: ডেলিভারির তারিখের পিকার"}},
          {t: {en: "Writes a calendar from scratch", bn: "শূন্য থেকে ক্যালেন্ডার লেখা"}, d: {en: "335 lines, its own styles, its own date maths.", bn: "৩৩৫ লাইন, নিজস্ব স্টাইল, নিজস্ব তারিখের হিসাব।"}, k: "bad", unless: "search"},
          {t: {en: "Finds input type=\"date\" and date-fns", bn: "input type=\"date\" আর date-fns খুঁজে পায়"}, d: {en: "Built into every modern browser; already a dependency.", bn: "সব আধুনিক ব্রাউজারে আছে; ইতিমধ্যেই ডিপেন্ডেন্সি।"}, k: "good", need: "search"},
          {t: {en: "Next week: same thing again for another form", bn: "পরের সপ্তাহে: আরেক ফর্মে আবার একই কাজ"}, d: {en: "A second custom picker appears in the returns page.", bn: "রিটার্ন পেজে দ্বিতীয় নিজস্ব পিকার হাজির।"}, k: "warn", unless: "rule"},
          {t: {en: "AGENTS.md: \"Prefer existing components and installed libraries. List what you reused.\"", bn: "AGENTS.md: \"আগে থেকে থাকা কম্পোনেন্ট আর ইনস্টল করা লাইব্রেরি আগে। কী পুনর্ব্যবহার করলে তার তালিকা দাও।\""}, d: {en: "Every chat, every teammate, starts with the search.", bn: "প্রতিটা চ্যাট, প্রতিটা সহকর্মী শুরু করে খোঁজ দিয়ে।"}, k: "good", need: "rule"},
          {t: {en: "12 lines, no new dependency, works on every phone", bn: "১২ লাইন, নতুন ডিপেন্ডেন্সি নেই, সব ফোনে চলে"}, k: "good", need: ["search", "rule"]}
        ],
        base: {en: "The best code for a problem is often code someone else already wrote, tested and maintains.", bn: "কোনো সমস্যার সেরা কোড প্রায়ই সেটা, যা অন্য কেউ আগেই লিখেছে, টেস্ট করেছে আর রক্ষণাবেক্ষণ করে।"},
        notes: [
          {id: "search", t: {en: "Native inputs also bring the phone's own calendar, in the user's language, for free.", bn: "নিজস্ব ইনপুট বিনা খরচে ফোনের নিজের ক্যালেন্ডারও দেয়, ইউজারের ভাষায়।"}},
          {id: "rule", t: {en: "Asking for a list of what was reused makes it easy to review.", bn: "কী পুনর্ব্যবহার করা হলো তার তালিকা চাইলে রিভিউ সহজ হয়।"}}
        ]
      },
      learnH: {en: "What you just saw", bn: "এইমাত্র যা দেখলেন"},
      learn: [
        {en: "Order of preference: the platform's built-in, then what's already installed, then a well-known small library, then your own code.", bn: "পছন্দের ক্রম: প্ল্যাটফর্মের নিজস্ব জিনিস, তারপর যা আগে থেকে ইনস্টল করা, তারপর পরিচিত ছোট লাইব্রেরি, তারপর নিজের কোড।"}
      ]
    },
    {
      type: "pick",
      id: "p1",
      skill: "quality",
      tag: {en: "Decision 2 of 3 · Quality", bn: "সিদ্ধান্ত ২/৩ · কোয়ালিটি"},
      h: {en: "Where to look first", bn: "আগে কোথায় দেখবেন"},
      p: {en: "Before any new component, what should Mitu or the agent check? Tap the useful places.", bn: "নতুন কোনো কম্পোনেন্টের আগে মিতু বা এজেন্টের কী দেখা উচিত? কাজের জায়গাগুলোতে চাপুন।"},
      on: {en: "Check", bn: "দেখো"}, off: {en: "Skip", bn: "বাদ"}, onIcon: "🔍", offIcon: "·",
      doneBtn: {en: "Done", bn: "শেষ"},
      resH: {en: "Your list, compared with Tania apu's", bn: "আপনার তালিকা, তানিয়া আপুর সাথে মিলিয়ে"},
      items: [
        {k: "yes", t: {en: "package.json: what's already installed", bn: "package.json: কী আগে থেকে ইনস্টল করা"}, why: {en: "date-fns was already there.", bn: "date-fns আগে থেকেই ছিল।"}},
        {k: "yes", t: {en: "web/src/components: what the team already built", bn: "web/src/components: টিম আগে কী বানিয়েছে"}, why: {en: "Matching what exists keeps the dashboard consistent.", bn: "যা আছে তার সাথে মিল রাখলে ড্যাশবোর্ড সামঞ্জস্যপূর্ণ থাকে।"}},
        {k: "yes", t: {en: "The platform's built-ins: HTML inputs, Flutter widgets", bn: "প্ল্যাটফর্মের নিজস্ব জিনিস: HTML ইনপুট, Flutter উইজেট"}, why: {en: "Maintained by browser and Flutter teams, not you.", bn: "রক্ষণাবেক্ষণ করে ব্রাউজার আর Flutter-এর টিম, আপনি নন।"}},
        {k: "no", t: {en: "A \"top 10 date pickers\" blog list", bn: "\"সেরা ১০টা ডেট পিকার\" ধরনের ব্লগ তালিকা"}, why: {en: "Ten new dependencies to choose from, before checking you need any.", bn: "কোনোটা লাগবে কিনা দেখার আগেই বাছাইয়ের জন্য দশটা নতুন ডিপেন্ডেন্সি।"}},
        {k: "no", t: {en: "Another company's open repo to copy from", bn: "নকল করার জন্য আরেক কোম্পানির খোলা রিপো"}, why: {en: "Licence questions, and still new code for you to own.", bn: "লাইসেন্সের প্রশ্ন, আর তবুও নিজের দায়িত্বে নতুন কোড।"}},
        {k: "no", t: {en: "Write tests for the 335 lines", bn: "৩৩৫ লাইনের জন্য টেস্ট লেখা"}, why: {en: "Polishing code you may not need.", bn: "যে কোড হয়তো দরকারই নেই, তা ঘষামাজা করা।"}}
      ],
      good: {en: "Three quick looks, and the 335 lines were never needed.", bn: "তিনটা দ্রুত দেখা, আর ৩৩৫ লাইনের কোনো দরকারই হলো না।"},
      miss: {en: "One of the best places to find existing code was skipped.", bn: "আগে থেকে থাকা কোড খোঁজার একটা সেরা জায়গা বাদ পড়ল।"},
      over: {en: "Some of your checks lead to more new code, not less.", bn: "আপনার কিছু খোঁজ কম না, আরও বেশি নতুন কোডের দিকে নিয়ে যায়।"},
      learnH: {en: "Ask the agent to show its search", bn: "এজেন্টকে তার খোঁজ দেখাতে বলুন"},
      learn: [
        {en: "\"Before you write code, list what in this repo and platform already solves part of this.\" Read the list, then decide.", bn: "\"কোড লেখার আগে এই রিপো আর প্ল্যাটফর্মে কী আগে থেকে এর কিছুটা সমাধান করে, তার তালিকা দাও।\" তালিকা পড়ুন, তারপর সিদ্ধান্ত নিন।"}
      ]
    },
    {
      type: "choice",
      id: "d2",
      skill: "quality",
      tag: {en: "Decision 3 of 3 · Quality", bn: "সিদ্ধান্ত ৩/৩ · কোয়ালিটি"},
      h: {en: "The Flutter app needs it too", bn: "Flutter অ্যাপেও দরকার"},
      p: {en: "Customers who order through the app also need to pick a day. Same rules: 7 days ahead, no Fridays.", bn: "যারা অ্যাপে অর্ডার দেন, তাদেরও দিন বাছতে হবে। একই নিয়ম: ৭ দিন পর্যন্ত, শুক্রবার না।"},
      q: {en: "How do they build it?", bn: "কীভাবে বানাবে?"},
      opts: [
        {id: "port", s: 0, t: {en: "Ask the agent to port the 335-line React picker to Dart.", bn: "এজেন্টকে ৩৩৫ লাইনের React পিকার Dart-এ রূপান্তর করতে বলা।"},
         res: {en: "Two custom calendars now, in two languages, slowly drifting apart.", bn: "এখন দুটো নিজস্ব ক্যালেন্ডার, দুই ভাষায়, ধীরে ধীরে আলাদা হয়ে যাচ্ছে।"}},
        {id: "native", s: 100, t: {en: "Use Flutter's built-in showDatePicker, and get the allowed days from the API so both apps follow one rule.", bn: "Flutter-এর নিজস্ব showDatePicker ব্যবহার করা, আর অনুমোদিত দিনগুলো API থেকে নেওয়া, যাতে দুই অ্যাপ একই নিয়ম মানে।"},
         res: {en: "About 15 lines in the app. When Karim bhai later adds a holiday, he changes it once, in the API.", bn: "অ্যাপে প্রায় ১৫ লাইন। পরে করিম ভাই ছুটি যোগ করলে একবারই বদলান, API-তে।"}},
        {id: "webview", s: 10, t: {en: "Show the React page inside the app in a web view.", bn: "অ্যাপের ভেতরে ওয়েব ভিউতে React পেজটা দেখানো।"},
         res: {en: "It loads slowly on 3G and doesn't look like the rest of the app.", bn: "৩জি-তে ধীরে খোলে, আর অ্যাপের বাকি অংশের মতো দেখায় না।"}},
        {id: "design", s: 30, t: {en: "Ask a designer for a custom calendar that matches the brand.", bn: "ব্র্যান্ডের সাথে মিলিয়ে একজন ডিজাইনারের কাছে নিজস্ব ক্যালেন্ডার চাওয়া।"},
         res: {en: "Nice, but two weeks of work for a feature the built-in already covers.", bn: "সুন্দর, কিন্তু নিজস্বটাই যা পারে, তার জন্য দুই সপ্তাহের কাজ।"}}
      ],
      after: {h: {en: "Rules in one place", bn: "নিয়ম এক জায়গায়"}, t: {en: "The picker is just a view. The rule about which days are allowed is business logic, and it belongs in the API, as in chapter 3.10.", bn: "পিকার শুধু দেখানোর জিনিস। কোন দিন অনুমোদিত, সেটা ব্যবসার নিয়ম, আর তার জায়গা API-তে, যেমন ৩.১০ অধ্যায়ে।"}},
      learnH: {en: "Don't translate code you shouldn't have", bn: "যে কোড থাকারই কথা না, তা অনুবাদ করবেন না"},
      learn: [
        {en: "Porting custom code between React and Flutter doubles the cost. Each platform's built-in is usually the better starting point.", bn: "React আর Flutter-এর মধ্যে নিজস্ব কোড রূপান্তর করলে খরচ দ্বিগুণ। সাধারণত প্রতিটা প্ল্যাটফর্মের নিজস্ব জিনিসই ভালো শুরু।"}
      ]
    },
    {
      type: "scene",
      tag: {en: "Try it for real", bn: "নিজে করে দেখুন"},
      h: {en: "Twelve lines and fifteen lines", bn: "বারো লাইন আর পনেরো লাইন"},
      p: {en: "Both pickers below get the allowed range from the API. Neither needs a new package.",
          bn: "নিচের দুটো পিকারই অনুমোদিত সময়সীমা API থেকে নেয়। কোনোটাতেই নতুন প্যাকেজ লাগে না।"},
      mock: {type: "two",
        a: {type: "code", file: "web/src/orders/DeliveryDate.tsx", start: 1, lines: [
          "import { format, getDay, parseISO } from 'date-fns';",
          "",
          "export function DeliveryDate({ range, value, onChange }) {",
          "  const isFriday = (s: string) => getDay(parseISO(s)) === 5;",
          "  return (",
          "    <input type=\"date\"",
          "      min={format(range.from, 'yyyy-MM-dd')}",
          "      max={format(range.to, 'yyyy-MM-dd')}",
          "      value={value}",
          "      onChange={e => !isFriday(e.target.value) && onChange(e.target.value)} />",
          "  );",
          "}"
        ]},
        b: {type: "code", file: "app/lib/orders/delivery_date.dart", start: 1, lines: [
          "Future<DateTime?> pickDeliveryDate(",
          "    BuildContext context, DeliveryRange range) {",
          "  return showDatePicker(",
          "    context: context,",
          "    firstDate: range.from,",
          "    lastDate: range.to,",
          "    initialDate: range.firstAllowed,",
          "    selectableDayPredicate: (d) =>",
          "        d.weekday != DateTime.friday,",
          "  );",
          "}"
        ]}
      },
      p2: {en: "Note that the web version still lets the user see Fridays; it just won't accept them. Ask yourself whether that's good enough, and check the API rejects Fridays too.",
           bn: "খেয়াল করুন, ওয়েব ভার্সনে ইউজার শুক্রবার দেখতে পায়; শুধু গ্রহণ করে না। নিজেকে জিজ্ঞেস করুন এটুকু যথেষ্ট কিনা, আর দেখুন API-ও শুক্রবার প্রত্যাখ্যান করে কিনা।"},
      note: {en: "initialDate must itself be allowed, or Flutter will throw. That's why the API sends firstAllowed.", bn: "initialDate নিজেও অনুমোদিত হতে হবে, নইলে Flutter এরর দেবে। এজন্যই API firstAllowed পাঠায়।"}
    },
    {
      type: "outcome",
      h: {en: "A month later", bn: "এক মাস পরে"},
      p: {en: "Karim bhai adds Victory Day, December 16, as a no-delivery day.", bn: "করিম ভাই বিজয় দিবস, ১৬ ডিসেম্বর, ডেলিভারি-বন্ধের দিন হিসেবে যোগ করেন।"},
      events: [
        {when: {en: "Sunday", bn: "রবিবার"}, choice: "d1", good: ["search"], texts: {
          merge: {en: "335 lines merged. A Safari bug arrived the next week.", bn: "৩৩৫ লাইন মার্জ হলো। পরের সপ্তাহেই এল Safari-র বাগ।"},
          search: {en: "Twelve lines with tools already in the project.", bn: "প্রজেক্টে আগে থেকেই থাকা টুল দিয়ে বারো লাইন।"},
          short: {en: "210 lines of clever code nobody wants to touch.", bn: "২১০ লাইনের চালাক কোড, যাতে কেউ হাত দিতে চায় না।"},
          pkg: {en: "A third date library, and a heavier dashboard.", bn: "তৃতীয় তারিখের লাইব্রেরি, আর ভারী ড্যাশবোর্ড।"}
        }},
        {when: {en: "Monday", bn: "সোমবার"}, pick: "p1",
         good: {en: "The team now checks what exists before writing anything new.", bn: "টিম এখন নতুন কিছু লেখার আগে দেখে কী আছে।"},
         bad: {en: "The search led to more new code, not less.", bn: "খোঁজ কম না, আরও বেশি নতুন কোডের দিকে নিয়ে গেল।"}},
        {when: {en: "December", bn: "ডিসেম্বর"}, choice: "d2", good: ["native"], texts: {
          port: {en: "The holiday had to be added in two custom calendars. The app's copy was missed.", bn: "ছুটিটা দুটো নিজস্ব ক্যালেন্ডারে যোগ করতে হলো। অ্যাপেরটা বাদ পড়ে গেল।"},
          native: {en: "One change in the API. Both apps skipped December 16.", bn: "API-তে একটা পরিবর্তন। দুই অ্যাপই ১৬ ডিসেম্বর বাদ দিল।"},
          webview: {en: "Customers on slow connections gave up on the date screen.", bn: "ধীর সংযোগের কাস্টমাররা তারিখের স্ক্রিনেই হাল ছেড়ে দিলেন।"},
          design: {en: "The custom calendar was still in design when the holiday came.", bn: "ছুটি চলে এল, নিজস্ব ক্যালেন্ডার তখনো ডিজাইনে।"}
        }}
      ],
      trust: {h: {en: "Tania apu's trust in the team's code size", bn: "টিমের কোডের আকার নিয়ে তানিয়া আপুর আস্থা"}, l: [
        {en: "Low. Every feature doubles the codebase.", bn: "কম। প্রতিটা ফিচার কোডবেস দ্বিগুণ করে।"},
        {en: "Fair. Some reuse, some sprawl.", bn: "মোটামুটি। কিছু পুনর্ব্যবহার, কিছু ছড়ানো।"},
        {en: "High. Small changes, using what's there.", bn: "বেশি। যা আছে তা দিয়েই ছোট পরিবর্তন।"}
      ]}
    },
    {type: "end"}
  ],
  habits: [
    {en: "Before new code, check built-ins, installed packages and your own components.", bn: "নতুন কোডের আগে দেখুন প্ল্যাটফর্মের নিজস্ব জিনিস, ইনস্টল করা প্যাকেজ আর নিজেদের কম্পোনেন্ট।"},
    {en: "Ask the agent to list what it reused.", bn: "এজেন্টকে বলুন কী পুনর্ব্যবহার করল তার তালিকা দিতে।"},
    {en: "Keep business rules in the API, not in each app's widget.", bn: "ব্যবসার নিয়ম প্রতিটা অ্যাপের উইজেটে না, API-তে রাখুন।"},
    {en: "Treat every line as something someone must maintain.", bn: "প্রতিটা লাইনকে এমন কিছু ভাবুন যা কাউকে রক্ষণাবেক্ষণ করতে হবে।"}
  ],
  tryIt: {en: "Find the biggest AI-written component in a project you know. Ask an agent: what built-in or installed library could replace it?",
          bn: "চেনা কোনো প্রজেক্টে AI-এর লেখা সবচেয়ে বড় কম্পোনেন্টটা খুঁজুন। এজেন্টকে জিজ্ঞেস করুন: কোন নিজস্ব জিনিস বা ইনস্টল করা লাইব্রেরি এটার জায়গা নিতে পারে?"},
  discuss: [
    {en: "When is writing your own component the right call?", bn: "কখন নিজস্ব কম্পোনেন্ট লেখাই সঠিক সিদ্ধান্ত?"},
    {en: "How would you measure how much code your team adds each month?", bn: "আপনার টিম প্রতি মাসে কত কোড যোগ করে, কীভাবে মাপবেন?"},
    {en: "Which business rules in your apps are copied in more than one place?", bn: "আপনার অ্যাপের কোন ব্যবসায়িক নিয়ম একাধিক জায়গায় কপি করা আছে?"}
  ],
  links: [
    {n: "MDN: <input type=\"date\">", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/date", d: {en: "The browser's own date picker, with min and max.", bn: "ব্রাউজারের নিজস্ব ডেট পিকার, min আর max সহ।"}},
    {n: "Flutter: showDatePicker", u: "https://api.flutter.dev/flutter/material/showDatePicker.html", d: {en: "Flutter's built-in date dialog.", bn: "Flutter-এর নিজস্ব তারিখের ডায়ালগ।"}},
    {n: "date-fns", u: "https://date-fns.org/", d: {en: "Small date functions you import one at a time.", bn: "ছোট ছোট তারিখের ফাংশন, একটা একটা করে ইমপোর্ট করা যায়।"}},
    {n: "Bundlephobia", u: "https://bundlephobia.com/", d: {en: "See how much a package adds to your page size before you install it.", bn: "ইনস্টল করার আগে দেখুন একটা প্যাকেজ পেজের আকার কতটা বাড়ায়।"}}
  ]
};
