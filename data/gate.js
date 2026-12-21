/* The basics test before Part 3. Six topics, four questions each; each round asks two per topic.
   A topic passes when both of its questions are right. A missed topic shows a short refresher,
   free resources and a retest with the other two questions. Code stays in English. */
TBYT.gate = {
  tag: {en: "Before Part 3", bn: "পর্ব ৩-এর আগে"},
  h: {en: "The basics test", bn: "বেসিক টেস্ট"},
  p: [
    {en: "Part 3 hands you coding agents that write code faster than you can read it. That only helps if you can tell when the code is wrong.", bn: "পর্ব ৩-এ আপনি কাজ করবেন কোডিং এজেন্ট নিয়ে, যারা আপনি পড়ে শেষ করার আগেই কোড লিখে ফেলে। এর লাভ তখনই, যখন আপনি ধরতে পারবেন কোডটা কোথায় ভুল।"},
    {en: "Twelve questions across six basics. Get both questions in a topic right to pass it. Miss one and you get a short refresher, free resources and a retest. The labs open when all six pass.", bn: "ছয়টা বেসিক টপিকে বারোটা প্রশ্ন। কোনো টপিকের দুটো প্রশ্নই ঠিক হলে সেটা পাস। একটা ভুল হলে পাবেন ছোট রিভিশন, ফ্রি রিসোর্স আর আবার টেস্ট দেওয়ার সুযোগ। ছয়টাতেই পাস করলে ল্যাব খুলে যাবে।"}
  ],
  retestP: {en: "Retest: two new questions for each topic you missed. Take your time with the refresher first if you need it.", bn: "আবার টেস্ট: যে টপিকগুলো বাকি, প্রতিটার জন্য দুটো নতুন প্রশ্ন। দরকার হলে আগে রিভিশনটা মন দিয়ে পড়ে নিন।"},
  submit: {en: "Check my answers", bn: "উত্তর যাচাই করুন"},
  answerAll: {en: "Answer every question to check.", bn: "যাচাই করতে সব প্রশ্নের উত্তর দিন।"},
  refreshH: {en: "Quick refresher", bn: "ঝটপট রিভিশন"},
  freeH: {en: "Free places to practise:", bn: "ফ্রিতে প্র্যাকটিসের জায়গা:"},
  passT: {en: "passed", bn: "পাস"},
  missT: {en: "needs practice", bn: "আরও প্র্যাকটিস দরকার"},
  okTag: {en: "All six passed", bn: "ছয়টাতেই পাস"},
  okH: {en: "The labs are open", bn: "ল্যাব খুলে গেছে"},
  okP: {en: "You know enough to check an agent's work. Part 3 builds on exactly these six things.", bn: "এজেন্টের কাজ যাচাই করার মতো বেসিক আপনার আছে। পর্ব ৩ ঠিক এই ছয়টা জিনিসের ওপরই দাঁড়িয়ে।"},
  noP: {en: "{n} topics need practice. Read the refresher, try a free resource, then take the retest.", bn: "{n}টি টপিকে আরও প্র্যাকটিস দরকার। রিভিশন পড়ুন, একটা ফ্রি রিসোর্সে প্র্যাকটিস করুন, তারপর আবার টেস্ট দিন।"},
  next: 310,
  goNext: {en: "Open lab 3.10: One API, two apps", bn: "ল্যাব ৩.১০ খুলুন: এক API, দুই অ্যাপ"},
  retestBtn: {en: "Retest the missed topics", bn: "বাকি টপিকগুলোর আবার টেস্ট দিন"},
  resetBtn: {en: "Start over", bn: "নতুন করে শুরু"},
  topics: [
    {
      id: "git",
      t: {en: "Git", bn: "Git"},
      expl: {en: "Git records snapshots of your project. git status shows what changed, git diff shows how, git add chooses what goes in the next snapshot, and git commit saves it. A branch is a separate line of work you can merge back. Read git status and git diff before every commit, especially when an agent made the changes.",
             bn: "Git আপনার প্রজেক্টের স্ন্যাপশট রেখে দেয়। git status দেখায় কী বদলেছে, git diff দেখায় ঠিক কোথায় বদলেছে, git add ঠিক করে পরের স্ন্যাপশটে কী যাবে, আর git commit সেটা সেভ করে। ব্রাঞ্চ মানে কাজের আলাদা একটা লাইন, যা পরে মার্জ করা যায়। প্রতিটা কমিটের আগে git status আর git diff পড়ে নিন, বিশেষ করে যখন পরিবর্তনগুলো এজেন্ট করেছে।"},
      res: [
        {n: "Pro Git (free book)", u: "https://git-scm.com/book/en/v2", d: {en: "chapters 1 to 3 cover everything here", bn: "এখানকার সবকিছু অধ্যায় ১ থেকে ৩-এ আছে"}},
        {n: "Learn Git Branching", u: "https://learngitbranching.js.org/", d: {en: "a visual game for branches and merges", bn: "ছবি দেখে দেখে ব্রাঞ্চ আর মার্জ শেখার গেম"}}
      ],
      qs: [
        {q: {en: "Your agent says it changed three files. Which command shows exactly which lines it changed, before you commit?", bn: "এজেন্ট বলছে ও তিনটা ফাইল বদলেছে। কমিটের আগে ঠিক কোন কোন লাইন বদলেছে, সেটা কোন কমান্ডে দেখবেন?"},
         o: ["git log", "git diff", "git push", "git clone"], a: 1,
         why: {en: "git diff shows the changed lines that are not yet staged. git log only lists past commits.", bn: "git diff দেখায় যে লাইনগুলো বদলেছে কিন্তু এখনো স্টেজ হয়নি। git log শুধু আগের কমিটগুলোর তালিকা দেখায়।"}},
        {q: {en: "In git status, what does this line mean?", bn: "git status-এ এই লাইনের মানে কী?"}, code: "?? api/src/routes/refunds.ts",
         o: [{en: "The file was deleted", bn: "ফাইলটি মুছে ফেলা হয়েছে"}, {en: "The file is new and Git is not tracking it yet", bn: "ফাইলটা নতুন, Git এখনো এটাকে ট্র্যাক করছে না"}, {en: "The file has a merge conflict", bn: "ফাইলটিতে মার্জ কনফ্লিক্ট আছে"}, {en: "The file is ignored by .gitignore", bn: "ফাইলটি .gitignore দিয়ে বাদ দেওয়া"}], a: 1,
         why: {en: "?? means untracked: a new file Git has never seen. Ask why it exists before you add it.", bn: "?? মানে আনট্র্যাকড: নতুন একটা ফাইল, যা Git আগে দেখেনি। add করার আগে নিজেকে জিজ্ঞেস করুন, এটা এখানে কেন।"}},
        {q: {en: "You want to try a risky change without touching the working main branch. What do you do first?", bn: "main ব্রাঞ্চে হাত না দিয়ে একটা ঝুঁকিপূর্ণ পরিবর্তন করে দেখতে চান। প্রথমে কী করবেন?"},
         o: ["git switch -c try-new-auth", "git reset --hard", "git commit --amend", "git push --force"], a: 0,
         why: {en: "git switch -c creates a new branch and moves you onto it. If the idea fails, you just switch back.", bn: "git switch -c নতুন ব্রাঞ্চ বানিয়ে আপনাকে সেখানে নিয়ে যায়। আইডিয়া কাজ না করলে main-এ ফিরে আসলেই হলো।"}},
        {q: {en: "You committed a file with a real API key and pushed it to GitHub. What is the first thing to do?", bn: "আসল API key-সহ একটা ফাইল কমিট করে GitHub-এ পুশ করে ফেলেছেন। সবার আগে কী করবেন?"},
         o: [{en: "Delete the file and commit again", bn: "ফাইলটা ডিলিট করে আবার কমিট করুন"}, {en: "Revoke the key and make a new one", bn: "Key-টা বাতিল করে নতুন একটা নিন"}, {en: "Make the repository private", bn: "রিপোজিটরি প্রাইভেট করে দিন"}, {en: "Rename the variable", bn: "ভেরিয়েবলের নাম বদলান"}], a: 1,
         why: {en: "The key stays in Git history and may already be copied. Revoke it first, then clean up.", bn: "Key-টা Git-এর হিস্ট্রিতে থেকে যায়, আর হয়তো এর মধ্যেই কেউ কপি করে নিয়েছে। আগে key বাতিল করুন, তারপর হিস্ট্রি পরিষ্কার করুন।"}}
      ]
    },
    {
      id: "terminal",
      t: {en: "Terminal", bn: "টার্মিনাল"},
      expl: {en: "The terminal runs commands in a folder. pwd shows where you are, ls lists files, cd moves, and a command's exit code says whether it worked (0 means success). Most coding agents work through the terminal, so you need to read what they ran and what came back.",
             bn: "টার্মিনাল একটা ফোল্ডারের ভেতরে কমান্ড চালায়। pwd দেখায় আপনি কোথায় আছেন, ls ফাইলের তালিকা দেয়, cd দিয়ে অন্য ফোল্ডারে যাওয়া যায়, আর exit code বলে কমান্ডটা ঠিকমতো চলেছে কিনা (০ মানে সফল)। বেশিরভাগ কোডিং এজেন্ট টার্মিনাল দিয়েই কাজ করে, তাই ওরা কী চালাল আর কী ফলাফল এল, সেটা পড়তে জানা দরকার।"},
      res: [
        {n: "The Missing Semester (MIT)", u: "https://missing.csail.mit.edu/", d: {en: "lecture 1, the shell", bn: "প্রথম লেকচার, শেল"}},
        {n: "The Odin Project: Command Line Basics", u: "https://www.theodinproject.com/", d: {en: "in the Foundations course", bn: "Foundations কোর্সের ভেতরে"}}
      ],
      qs: [
        {q: {en: "You open a terminal and don't know which folder you are in. Which command tells you?", bn: "টার্মিনাল খুলেছেন, কিন্তু কোন ফোল্ডারে আছেন বুঝতে পারছেন না। কোন কমান্ড সেটা বলে দেবে?"},
         o: ["ls", "pwd", "cd ..", "echo"], a: 1,
         why: {en: "pwd prints the working directory. ls only lists what is inside it.", bn: "pwd বর্তমান ফোল্ডারের পথ দেখায়। ls শুধু ভেতরে কী আছে তার তালিকা দেয়।"}},
        {q: {en: "An agent ran this. Did it work?", bn: "এজেন্ট এটা চালিয়েছে। কাজ হয়েছে কি?"}, code: "$ npm test\n...\nTests: 3 failed, 39 passed, 42 total\n$ echo $?\n1",
         o: [{en: "Yes, 39 tests passed", bn: "হ্যাঁ, ৩৯টি টেস্ট পাস করেছে"}, {en: "No, the exit code is 1 and 3 tests failed", bn: "না, exit code ১ আর ৩টি টেস্ট ফেল করেছে"}, {en: "Can't tell from this", bn: "এ থেকে বলা যায় না"}], a: 1,
         why: {en: "Any exit code other than 0 means the command failed. \"Mostly passed\" is failed.", bn: "০ ছাড়া যেকোনো exit code মানে কমান্ড ফেল করেছে। \"বেশিরভাগ পাস\" মানেও ফেল।"}},
        {q: {en: "A tutorial says to run this. What does it do?", bn: "একটা টিউটোরিয়াল এটা চালাতে বলছে। এটা আসলে কী করে?"}, code: "curl -fsSL https://example.com/install.sh | sh",
         o: [{en: "Downloads a script and runs it immediately on your machine", bn: "একটা স্ক্রিপ্ট ডাউনলোড করে সাথে সাথে আপনার মেশিনে চালিয়ে দেয়"}, {en: "Only downloads a file", bn: "শুধু একটা ফাইল ডাউনলোড করে"}, {en: "Checks whether a website is online", bn: "ওয়েবসাইট চালু আছে কিনা দেখে"}], a: 0,
         why: {en: "The pipe sends the download straight into the shell. Only do this for sources you trust, and read the script first if you can.", bn: "পাইপ (|) ডাউনলোড করা স্ক্রিপ্ট সরাসরি শেলে পাঠিয়ে চালিয়ে দেয়। শুধু বিশ্বস্ত সোর্সের বেলায় এটা করবেন, আর পারলে আগে স্ক্রিপ্টটা পড়ে নেবেন।"}},
        {q: {en: "Where should a secret like DATABASE_URL live on your machine?", bn: "DATABASE_URL-এর মতো সিক্রেট আপনার মেশিনে কোথায় রাখা উচিত?"},
         o: [{en: "In a .env file that is listed in .gitignore", bn: "একটা .env ফাইলে, যেটা .gitignore-এ দেওয়া আছে"}, {en: "Directly in the source code", bn: "সরাসরি সোর্স কোডে"}, {en: "In the README so the team can find it", bn: "README-তে, যাতে টিম সহজে খুঁজে পায়"}], a: 0,
         why: {en: "Environment variables keep secrets out of the code and out of Git.", bn: "এনভায়রনমেন্ট ভেরিয়েবল সিক্রেটকে কোড আর Git থেকে দূরে রাখে।"}}
      ]
    },
    {
      id: "http",
      t: {en: "HTTP and JSON", bn: "HTTP আর JSON"},
      expl: {en: "Apps talk to APIs with HTTP. The method says what you want (GET reads, POST creates, PUT or PATCH changes, DELETE removes), and the status code says what happened: 2xx success, 4xx your request was wrong, 5xx the server broke. Data usually travels as JSON, where numbers, strings, true/false and null are different types.",
             bn: "অ্যাপ HTTP দিয়ে API-র সাথে কথা বলে। মেথড বলে আপনি কী চান (GET পড়ে, POST তৈরি করে, PUT বা PATCH আপডেট করে, DELETE মুছে দেয়), আর স্ট্যাটাস কোড বলে কী হলো: 2xx সফল, 4xx আপনার রিকোয়েস্টে ভুল, 5xx সার্ভারের সমস্যা। ডেটা সাধারণত JSON-এ যায়, যেখানে নম্বর, স্ট্রিং, true/false আর null আলাদা আলাদা টাইপ।"},
      res: [
        {n: "MDN: An overview of HTTP", u: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", d: {en: "methods, status codes, headers", bn: "মেথড, স্ট্যাটাস কোড, হেডার"}},
        {n: "MDN: Working with JSON", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON", d: {en: "JSON in JavaScript", bn: "JavaScript-এ JSON"}}
      ],
      qs: [
        {q: {en: "The app sends a request to create a new order. Which method fits?", bn: "অ্যাপ নতুন অর্ডার তৈরির রিকোয়েস্ট পাঠাবে। কোন মেথড ঠিক?"},
         o: ["GET", "POST", "DELETE", "HEAD"], a: 1,
         why: {en: "POST creates a new resource. GET should never change anything.", bn: "POST নতুন কিছু তৈরি করে। GET দিয়ে কখনো কিছু বদলানো উচিত না।"}},
        {q: {en: "A customer asks for another customer's order and the server refuses because they are not allowed. Which status code fits?", bn: "একজন কাস্টমার আরেকজনের অর্ডার দেখতে চাইলেন, কিন্তু পারমিশন না থাকায় সার্ভার দিল না। কোন স্ট্যাটাস কোড ঠিক?"},
         o: ["200", "403", "404 only", "500"], a: 1,
         why: {en: "403 Forbidden: the server knows who you are and says no. 500 would mean the server itself broke.", bn: "403 Forbidden: সার্ভার জানে আপনি কে, তবুও অনুমতি দিচ্ছে না। 500 হলে বোঝাত সার্ভারেই কিছু ভেঙেছে।"}},
        {q: {en: "Which line is valid JSON?", bn: "কোন লাইনটা সঠিক JSON?"},
         o: ["{ id: 1042, status: 'packed' }", "{ \"id\": 1042, \"status\": \"packed\" }", "{ \"id\": 1042, \"status\": \"packed\", }", "[ id = 1042 ]"], a: 1,
         why: {en: "JSON needs double quotes around keys and strings, and no trailing comma.", bn: "JSON-এ key আর স্ট্রিংয়ের দুই পাশে ডাবল কোটেশন লাগে, আর শেষে বাড়তি কমা দেওয়া যায় না।"}},
        {q: {en: "The web app expects a number but this arrives. What will \"total + 60\" give in JavaScript?", bn: "ওয়েব অ্যাপ নম্বর আশা করছে, কিন্তু এল এটা। JavaScript-এ \"total + 60\" কী দেবে?"}, code: "{ \"total\": \"1240\" }",
         o: ["1300", "\"124060\"", "NaN", {en: "An error", bn: "একটা এরর"}], a: 1,
         why: {en: "\"1240\" is a string, so + joins text. Types in the API contract prevent this.", bn: "\"1240\" একটা স্ট্রিং, তাই + যোগ না করে লেখা জোড়া লাগায়। API কন্ট্রাক্টে টাইপ ঠিক করা থাকলে এমন হয় না।"}}
      ]
    },
    {
      id: "sql",
      t: {en: "SQL", bn: "SQL"},
      expl: {en: "SQL reads and changes data in tables. SELECT reads, WHERE filters, JOIN combines tables, and UPDATE or DELETE changes rows. An UPDATE or DELETE without WHERE touches every row. Never build a query by pasting user input into a string; use parameters.",
             bn: "SQL টেবিলের ডেটা পড়ে আর বদলায়। SELECT পড়ে, WHERE ফিল্টার করে, JOIN টেবিল জোড়া লাগায়, আর UPDATE বা DELETE রো বদলায়। WHERE ছাড়া UPDATE বা DELETE দিলে সব রো-তে লাগে। ইউজারের ইনপুট স্ট্রিংয়ে জুড়ে কখনো কোয়েরি বানাবেন না; প্যারামিটার ব্যবহার করুন।"},
      res: [
        {n: "SQLBolt", u: "https://sqlbolt.com/", d: {en: "short interactive lessons in the browser", bn: "ব্রাউজারে ছোট ছোট ইন্টারঅ্যাকটিভ পাঠ"}},
        {n: "CS50 SQL (Harvard)", u: "https://cs50.harvard.edu/sql/", d: {en: "a full free course", bn: "পুরো একটা ফ্রি কোর্স"}}
      ],
      qs: [
        {q: {en: "Which query lists the orders of shop 7 only?", bn: "কোন কোয়েরিতে শুধু ৭ নম্বর দোকানের অর্ডার আসবে?"},
         o: ["SELECT * FROM orders;", "SELECT * FROM orders WHERE shop_id = 7;", "SELECT shop_id = 7 FROM orders;", "UPDATE orders SET shop_id = 7;"], a: 1,
         why: {en: "WHERE filters the rows. The last option would change every order.", bn: "WHERE রো ফিল্টার করে। শেষ অপশনটা সব অর্ডার বদলে দিত।"}},
        {q: {en: "What does this do?", bn: "এটা কী করে?"}, code: "DELETE FROM orders;",
         o: [{en: "Deletes the orders table", bn: "orders টেবিলটাই মুছে দেয়"}, {en: "Deletes every row in orders", bn: "orders-এর সব রো মুছে দেয়"}, {en: "Nothing without a WHERE", bn: "WHERE ছাড়া কিছুই করে না"}], a: 1,
         why: {en: "No WHERE means every row. Read any DELETE or UPDATE an agent writes twice.", bn: "WHERE নেই মানে সব রো। এজেন্টের লেখা যেকোনো DELETE বা UPDATE দুবার পড়ে দেখুন।"}},
        {q: {en: "Which line is safe from SQL injection?", bn: "কোন লাইনটা SQL ইনজেকশন থেকে নিরাপদ?"},
         o: ["db.query(\"SELECT * FROM users WHERE phone = '\" + phone + \"'\")", "db.query(\"SELECT * FROM users WHERE phone = $1\", [phone])"], a: 1,
         why: {en: "Parameters ($1) keep data separate from the query, so input can't change what the query does.", bn: "প্যারামিটার ($1) ডেটাকে কোয়েরি থেকে আলাদা রাখে, তাই ইনপুট দিয়ে কোয়েরির কাজ বদলে দেওয়া যায় না।"}},
        {q: {en: "You need each order with its customer's name. The name is in the customers table. What do you use?", bn: "প্রতিটা অর্ডারের সাথে কাস্টমারের নাম দরকার। নামটা আছে customers টেবিলে। কী ব্যবহার করবেন?"},
         o: ["JOIN customers ON customers.id = orders.customer_id", "GROUP BY customers", "ORDER BY name", "UNION customers"], a: 0,
         why: {en: "JOIN matches rows from two tables using a shared key.", bn: "JOIN দুই টেবিলের কমন একটা key (যেমন customer_id) দিয়ে রো মিলিয়ে দেয়।"}}
      ]
    },
    {
      id: "js",
      t: {en: "JavaScript", bn: "JavaScript"},
      expl: {en: "React and Node both run JavaScript (often as TypeScript). Know const and let, how functions return values, how async code waits with await, and how map and filter turn one array into another. Use === to compare, because == converts types first.",
             bn: "React আর Node দুটোই JavaScript চালায় (প্রায়ই TypeScript হিসেবে)। জানতে হবে const আর let, ফাংশন কীভাবে ভ্যালু রিটার্ন করে, async কোডে await কীভাবে অপেক্ষা করে, আর map ও filter কীভাবে এক অ্যারে থেকে আরেকটা বানায়। তুলনার জন্য === ব্যবহার করুন, কারণ == আগে টাইপ বদলে নেয়।"},
      res: [
        {n: "javascript.info", u: "https://javascript.info/", d: {en: "part 1, the language", bn: "প্রথম অংশ: JavaScript ভাষা"}},
        {n: "freeCodeCamp", u: "https://www.freecodecamp.org/", d: {en: "JavaScript Algorithms and Data Structures", bn: "JavaScript Algorithms and Data Structures"}}
      ],
      qs: [
        {q: {en: "What does this print?", bn: "এটা কী প্রিন্ট করবে?"}, code: "const prices = [120, 45, 300];\nconsole.log(prices.filter(p => p > 100).length);",
         o: ["1", "2", "3", "[120, 300]"], a: 1,
         why: {en: "filter keeps 120 and 300, so the length is 2.", bn: "filter শুধু 120 আর 300 রাখে, তাই length হয় 2।"}},
        {q: {en: "Why does this show \"Total: [object Promise]\"?", bn: "এটা কেন \"Total: [object Promise]\" দেখায়?"}, code: "async function getTotal() { return 1240; }\nconst total = getTotal();\nconsole.log(\"Total: \" + total);",
         o: [{en: "getTotal is async, so it returns a Promise. It needs await.", bn: "getTotal একটা async ফাংশন, তাই এটা Promise রিটার্ন করে। await লাগবে।"}, {en: "1240 is too large", bn: "1240 খুব বড়"}, {en: "console.log can't print numbers", bn: "console.log নম্বর প্রিন্ট করতে পারে না"}], a: 0,
         why: {en: "An async function always returns a Promise. Use const total = await getTotal().", bn: "async ফাংশন সবসময় Promise রিটার্ন করে। লিখুন const total = await getTotal()।"}},
        {q: {en: "What is the result of 0 == \"\" in JavaScript?", bn: "JavaScript-এ 0 == \"\"-এর ফল কী?"},
         o: ["true", "false", {en: "An error", bn: "একটা এরর"}], a: 0,
         why: {en: "== converts types before comparing, so 0 and an empty string count as equal. === would give false.", bn: "== তুলনার আগে টাইপ বদলে নেয়, তাই 0 আর খালি স্ট্রিং সমান ধরা হয়। === দিলে false আসত।"}},
        {q: {en: "What does this print?", bn: "এটা কী প্রিন্ট করবে?"}, code: "const order = { id: 1042 };\nconst copy = order;\ncopy.id = 7;\nconsole.log(order.id);",
         o: ["1042", "7", "undefined"], a: 1,
         why: {en: "copy points to the same object, so changing copy changes order. To copy, use { ...order }.", bn: "copy আর order একই অবজেক্টকে পয়েন্ট করে, তাই copy বদলালে order-ও বদলায়। আলাদা কপি চাইলে { ...order } ব্যবহার করুন।"}}
      ]
    },
    {
      id: "test",
      t: {en: "Unit tests", bn: "ইউনিট টেস্ট"},
      expl: {en: "A unit test runs a small piece of code with a known input and checks the output. Good tests cover the normal case, the edge cases (zero, empty, very large) and the cases that must fail. A test that can never fail proves nothing, and agents sometimes write those.",
             bn: "ইউনিট টেস্ট কোডের ছোট একটা অংশকে জানা ইনপুট দিয়ে চালায় আর আউটপুট মিলিয়ে দেখে। ভালো টেস্টে থাকে সাধারণ কেস, এজ কেস (শূন্য, খালি, অনেক বড়) আর যেখানে অবশ্যই এরর আসা উচিত এমন কেস। যে টেস্ট কখনো ফেল করতে পারে না, সেটা কিছুই প্রমাণ করে না, আর এজেন্ট মাঝে মাঝে ঠিক এমন টেস্টই লেখে।"},
      res: [
        {n: "Vitest guide", u: "https://vitest.dev/guide/", d: {en: "fast tests for Vite and React projects", bn: "Vite আর React প্রজেক্টের জন্য দ্রুত টেস্ট"}},
        {n: "Jest: Getting Started", u: "https://jestjs.io/docs/getting-started", d: {en: "common in Node projects", bn: "Node প্রজেক্টে সবচেয়ে বেশি ব্যবহার হয়"}}
      ],
      qs: [
        {q: {en: "An agent wrote this test for applyDiscount. What is wrong with it?", bn: "এজেন্ট applyDiscount-এর জন্য এই টেস্টটা লিখেছে। সমস্যাটা কোথায়?"}, code: "test(\"applies discount\", () => {\n  const result = applyDiscount(1000, 5);\n  expect(result).toBe(result);\n});",
         o: [{en: "Nothing, it passes", bn: "কিছুই না, এটা পাস করে"}, {en: "It compares the result with itself, so it can never fail", bn: "ফলাফলকে নিজের সাথেই তুলনা করছে, তাই কখনো ফেল করবে না"}, {en: "The test name is too short", bn: "টেস্টের নাম খুব ছোট"}], a: 1,
         why: {en: "A test must compare with a known expected value, like toBe(950).", bn: "টেস্টে ফলাফলকে আগে থেকে জানা সঠিক ভ্যালুর সাথে মেলাতে হবে, যেমন toBe(950)।"}},
        {q: {en: "Which extra test matters most for a function that splits a bill between people?", bn: "কয়েকজনের মধ্যে বিল ভাগ করার একটা ফাংশন। কোন বাড়তি টেস্টটা সবচেয়ে জরুরি?"},
         o: [{en: "Splitting 300 between 3 people", bn: "৩ জনের মধ্যে ৩০০ ভাগ"}, {en: "Splitting between 0 people", bn: "০ জনের মধ্যে ভাগ"}, {en: "Splitting 600 between 3 people", bn: "৩ জনের মধ্যে ৬০০ ভাগ"}], a: 1,
         why: {en: "Edge cases find bugs. Dividing by zero must fail clearly, not return Infinity.", bn: "বাগ সাধারণত এজ কেসেই ধরা পড়ে। শূন্য জনে ভাগ করতে গেলে স্পষ্ট এরর দেওয়া উচিত, Infinity রিটার্ন করা না।"}},
        {q: {en: "All 42 tests pass. What does that prove?", bn: "৪২টা টেস্টই পাস। এতে কী প্রমাণ হলো?"},
         o: [{en: "The code has no bugs", bn: "কোডে কোনো বাগ নেই"}, {en: "The behaviour the tests check works; untested behaviour is unknown", bn: "টেস্টে যা যাচাই হয়েছে সেটুকু ঠিক আছে; বাকিটা অজানা"}, {en: "The app is ready to ship", bn: "অ্যাপ রিলিজের জন্য রেডি"}], a: 1,
         why: {en: "Passing tests are evidence about what they cover, and nothing else.", bn: "পাস করা টেস্ট শুধু সেটুকুই প্রমাণ করে যা সে যাচাই করেছে, এর বেশি না।"}},
        {q: {en: "You fix a bug where a 0-quantity order was accepted. What should you add?", bn: "একটা বাগ ঠিক করলেন: পরিমাণ ০ দিলেও অর্ডার নেওয়া হচ্ছিল। এখন কী যোগ করা উচিত?"},
         o: [{en: "A test that a 0-quantity order is rejected", bn: "একটা টেস্ট, যা দেখবে পরিমাণ ০ হলে অর্ডার বাতিল হয়"}, {en: "A comment explaining the fix", bn: "কী ঠিক করলেন তার ব্যাখ্যাসহ একটা কমেন্ট"}, {en: "Nothing, it's fixed", bn: "কিছুই না, ঠিক হয়ে গেছে"}], a: 0,
         why: {en: "A regression test makes sure the same bug can't come back silently.", bn: "রিগ্রেশন টেস্ট থাকলে একই বাগ চুপচাপ আর ফিরে আসতে পারবে না।"}}
      ]
    }
  ]
};
