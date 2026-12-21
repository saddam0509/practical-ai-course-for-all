<div align="center">

<img src="assets/icon.svg" width="96" alt="The course icon: a chat bubble with a check mark">

# Practical AI Course · প্র্যাকটিক্যাল AI কোর্স

**Ask well. Check what you get. Stay in control.**
A free, interactive course in English and Bangla on using AI well: how to ask it clearly, how to check what it tells you, and, if you write code, how to build real software with AI while you stay in control.

Story-based chapters · English and বাংলা · No sign-up · Works on a phone · For classrooms and workshops too

**▶ Start the course: [practical-ai-course-for-all.pages.dev](https://practical-ai-course-for-all.pages.dev/)**

[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)
[![Lessons: CC BY-SA 4.0](https://img.shields.io/badge/lessons-CC%20BY--SA%204.0-lightgrey.svg)](LICENSE-CONTENT.md)
![No build step](https://img.shields.io/badge/build-none-brightgreen.svg)

<img src="docs/screenshots/home.png" alt="Course home page with the title, the start buttons and an animation of AI picking the next word" width="860">

</div>

## What it is

No lectures. Every chapter is a short real-life story where you make the calls and see what happens: you write prompts, check claims against sources, decide what to share and choose what to do next.

It's a static site with no build step and no accounts. Progress is saved only in the learner's own browser.

## Screenshots

| A real-life story to start | Build the prompt piece by piece |
|---|---|
| <img src="docs/screenshots/story.png" alt="Chapter 1.2: Mitu's father asks for a Facebook post, and AI writes a generic one"> | <img src="docs/screenshots/prompt-lab.png" alt="Prompt lab: adding the goal and the facts to an ask and watching the answer change"> |
| **See what your choice leads to** | **Part 3: one API, two apps** |
| <img src="docs/screenshots/feedback.png" alt="Feedback after a decision, marking what the AI needed and what it didn't"> | <img src="docs/screenshots/part3.png" alt="Chapter 3.10: a team chat and a terminal showing the same data on two screens"> |
| **The basics test** before Part 3 | **On a phone, in Bangla** |
| <img src="docs/screenshots/basics-test.png" alt="The basics test with topic chips and a Git question"> | <img src="docs/screenshots/mobile.png" alt="The course home page in Bangla on a narrow phone screen" width="300"> |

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

The live site is on Cloudflare Pages at [practical-ai-course-for-all.pages.dev](https://practical-ai-course-for-all.pages.dev/), deployed from the `main` branch. There is no build step: the repository root is the site. `wrangler.jsonc` and `.assetsignore` hold the settings for a Cloudflare Worker deploy, and `.assetsignore` keeps the tests, package files and docs off it.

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
- `docs/screenshots/`: the pictures in this README.

## Contributing

Help is very welcome, especially native-speaker review of the Bangla, fact checks, accessibility fixes and new chapters. Read [CONTRIBUTING.md](CONTRIBUTING.md) before you open a pull request.

## License

- **Code** (`index.html`, `assets/`, `tests/` and the structure of the files in `data/`): [MIT](LICENSE).
- **Lesson content** (the stories, explanations, questions and translations in `data/`): [CC BY-SA 4.0](LICENSE-CONTENT.md). You can share and adapt it, even commercially, as long as you credit the course and share your changes under the same license.

Quoted news reports, research findings and the names of real tools belong to their owners and are used for teaching, with sources given in each chapter. Fonts load from Google Fonts under their own open licenses.

## Author

Made by Md Saddam Hossain (Sadi). [LinkedIn](https://www.linkedin.com/in/md-saddam-hossain-05091991/)
