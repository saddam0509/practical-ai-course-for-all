# Practical AI Course

**▶ Start the course: [practical-ai-course-for-all.hossain-saddam.workers.dev](https://practical-ai-course-for-all.hossain-saddam.workers.dev)**

A free, interactive course in English and Bangla (প্র্যাকটিক্যাল AI কোর্স) on using AI well: how to ask it clearly, how to check what it tells you, and, if you write code, how to build real software with AI while you stay in control.

No lectures. Every chapter is a short real-life story where you make the calls and see what happens: you write prompts, check claims against sources, decide what to share and choose what to do next.

## Who it's for

- **Parts 1 and 2:** anyone who uses AI chat tools for study, work or daily life. No technical background needed.
- **Part 3:** students and professionals who write code and want to work with coding agents without losing control of quality, safety or cost.
- **Teachers and trainers:** every chapter has discussion questions, and there is a workshop mode and a facilitator guide.

## What's inside

One course in three parts, about 15 to 20 minutes per story:

1. **Ask well:** giving AI the goal, the reader, the facts, the format and the limits; examples and templates; working in rounds; files, search and memory; instructions that last.
2. **Think it through:** why AI sounds sure when it is wrong, checking claims and sources, privacy, scams and deepfakes, bias, reasoning models, and when to let AI act for you.
3. **Build with control:** a basics test first, then 24 chapters following Sifat, a junior developer, building one Node API shared by a React web dashboard and a Flutter app. Specs, context, tests, code review, secrets, dependencies, permissions and budgets.

The course text is in English and Bangla. Code stays in English in both languages. All people and companies in the stories are made up; the "This really happened" boxes are real events with their sources.

## Run it locally

It is a static site with no build step.

- Open `index.html` in a browser, or
- run `npm start` and open the address it prints (needs Node.js).

Progress is saved in the browser's local storage, so nothing leaves the learner's device.

## Hosting

The site is hosted on Cloudflare (a Worker that serves static files), deployed from the `main` branch. `wrangler.jsonc` holds the settings, and `.assetsignore` keeps the tests, package files and docs off the live site. There is no build step.

## Run the tests

```
npm install
npm test
```

The tests play every chapter on its best and worst path in both languages, check every view for broken text, and check the animations and the basics test.

## Project layout

- `index.html`: loads the course. To add a chapter, add one `<script>` line above `<!-- CHAPTERS -->`.
- `assets/`: the engine, the animations and the styles.
- `data/course.js`: the course map, the three parts and the eight skills.
- `data/ui.js`: interface text and the glossary.
- `data/chNN.js`: one file per chapter. `ch01` to `ch20` are the original stories, placed in Parts 1 and 2 (the course map in `data/course.js` gives each one its number), `ch102` to `ch109` are the rest of Part 1, `ch202` is chapter 2.2, and `ch301` to `ch324` are Part 3.
- `data/gate.js`: the basics test before Part 3.
- `tests/`: automated checks (run with Node.js and jsdom).

## Contributing

Help is very welcome, especially native-speaker review of the Bangla, fact checks, accessibility fixes and new chapters. Read [CONTRIBUTING.md](CONTRIBUTING.md) before you open a pull request.

## License

- **Code** (`index.html`, `assets/`, `tests/` and the structure of the files in `data/`): [MIT](LICENSE).
- **Lesson content** (the stories, explanations, questions and translations in `data/`): [CC BY-SA 4.0](LICENSE-CONTENT.md). You can share and adapt it, even commercially, as long as you credit the course and share your changes under the same license.

Quoted news reports, research findings and the names of real tools belong to their owners and are used for teaching, with sources given in each chapter. Fonts load from Google Fonts under their own open licenses.

## Author

Made by Md Saddam Hossain (Sadi). [LinkedIn](https://www.linkedin.com/in/md-saddam-hossain-05091991/)
