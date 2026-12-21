# Contributing to the Practical AI Course

Thank you for helping. This course is meant for people whose first language may not be English, and who may have never studied AI. Please keep that reader in mind in everything you add.

## Ways to help

- **Review the Bangla.** Native speakers, please read the chapters and fix anything that sounds translated, too formal or unclear. This is the most useful help right now.
- **Improve a chapter.** Better scenarios, clearer wording, new real cases with sources, and native-speaker Bangla review are all welcome. Chapter 2.17 (`data/ch18.js`) especially benefits from review by a counsellor.
- **Add a language.** See "Adding a language" below.
- **Fix bugs and accessibility issues.** Keyboard use, screen readers, colour contrast, small screens.
- **Check facts.** If a real case or number is out of date, open an issue with a newer source.

## The five rules

1. **Every real fact needs a source.** Each "This really happened" box needs a `src` that names the publisher and the month and year. Use the original source when you can, such as the court order, the research paper or the company's own statement. If two good sources disagree, leave the fact out.
2. **Everything in the story is made up.** People, companies, apps, rules and amounts in the story itself are invented. Say so in the scene's `note`. Never use a real private person.
3. **Simple English.** Short sentences. Common words. Explain any technical word the first time, or add it to the glossary. If a sentence needs to be read twice, rewrite it.
4. **Code stays in English.** In Part 3, code, commands and file names are the same in both languages. Only the story and explanations are translated.
5. **No advice that could hurt someone.** Stories about health, money or law teach readers to prepare questions and go to a professional. They never give a dose, a diagnosis or a legal opinion. Made-up medicine names are fine.

## How a chapter works

Each chapter is one file, `data/chNN.js`, that adds an object to `TBYT.chapters` (the internal name is kept from the course's first version). Part 1 chapters use numbers from 101, Part 2 from 201 and Part 3 from 301, and each chapter is listed on the course map in `data/course.js`:

```js
TBYT.chapters[7] = {
  title: {en: "The viral photo", bn: "ভাইরাল ছবি"},
  mins: 10,
  screens: [ /* see below */ ],
  habits: [ {en: "...", bn: "..."} ],   // 3 short habits for the end screen
  tryIt: {en: "...", bn: "..."},        // one thing to try today
  discuss: [ {en: "...", bn: "..."} ]   // 3 questions for classes and workshops
};
```

Every piece of text the reader sees is an object with one key per language: `{en: "...", bn: "..."}`. Numbers inside Bangla text use Bangla digits (০১২৩৪৫৬৭৮৯).

Then add one line to `index.html`, just above `<!-- CHAPTERS -->`:

```html
<script src="data/ch07.js"></script>
```

If the chapter is new, also add it to the right part in `data/course.js` so it shows on the course map.

### A good chapter

Aim for about 9 screens and 10 to 12 minutes:

1. `scene`: a real-life moment with a problem and a deadline.
2. `hood`: an animation that shows why the AI behaves this way.
3. Four decision screens, one for each skill: `write` (ask), `claims` (check), `pick` (protect) and `choice` (decide). The order can change to fit the story.
4. `case`: a real event, with its source.
5. `outcome`: what each choice led to.
6. `end`: added automatically, with habits, try-it and discussion.

Look at `data/ch06.js` for a compact, complete example.

### Screen types

Most screens accept `tag` (the small label above the title), `h` (title), `p` (text, or a list of paragraphs), and `learnH` with `learn` (a "remember" box).

**scene**: sets the story.
- `p`, then an optional `side` mock shown next to it, then `p2`, `mock`, `p3`, and a `note`.
- Mocks have a `type`:
  - `ai` is a chat with `user`, `intro`, `list` and `outro`.
  - `phone` is a messaging app with `app`, `name`, `sub` and `msgs`.
  - `call` is a phone call with `name`, `sub` and `lines`.
  - `sheet` is a table with `title`, `cols` and `rows`. A row can be `{hl: true, c: [...]}` to highlight it. Use `{en, bn}` for every cell, so that numbers show in Bangla digits too.
  - There are also `search` and `mail` mocks. See `assets/engine.js`.

**hood**: an animation from `assets/anim.js`, set with `anim:` and its settings in `w:`.
- Available animations: `tokens`, `context`, `cutoff`, `predict`, `loan`, `syco`, `flow`, `detector` and `bias`, plus `builder` and `contract` in `assets/anim-build.js`.
- `flow` is the most flexible: a list of `nodes` and optional `toggles`. A node with `need: "id"` only shows when that toggle is on. A node with `unless: "id"` (or a list of ids) hides when any of them is on.
- Optional `real: {t, src}` adds a real-research box.

**write** (skill: ask): the reader writes a request to an AI.
- `parts` is a list of things a good request includes. Each part has `id`, `n` (name), `d` (description) and `re`, a regular expression tested on the reader's text, ignoring case. Include English and Bangla words in `re`.
- `strong` is an example answer. **It must match every part**, and the tests check this.
- `weak` is a short bad example, and `ph` is the placeholder text.

**claims** (skill: check): the reader opens a source for each claim and judges it.
- `opts` are the possible judgements, such as `[{k: "ok", ...}, {k: "wrong", ...}, {k: "none", ...}]`.
- Each item in `claims` has `a` (the right key), `t` (the claim), `src` (what the source says) and `why`.
- By default the reader first bets how much is correct. Set `conf: false` to skip the bet. `over` and `under` are messages for over- and under-trusting.
- Set `trueKey` if the "correct" key is not `ok`.

**pick** (skill: protect, or none): the reader taps items.
- Each item has `k`: `"yes"` (should be tapped), `"no"` (should not) or `"any"` (either is fine), plus `t` and `why`.
- `on` and `off` are the button labels, such as Remove and Keep. `onIcon` and `offIcon` are optional.
- `good`, `miss` and `over` are the result messages.

**choice** (skill: decide): one decision with several options.
- Each option has `id`, `s` (score 0 to 100), `t` and `res` (what happens).
- `after: {h, t}` is the lesson shown after choosing.

**case**: a real event, with `h`, `p`, `lesson` and `src`.

**outcome**: a timeline of results. Each event in `events` has `when` and one of:
- `choice: "d1"` with `good: [ids]` and `texts: {id: ..., _: default}`
- `claims: "c1"` with `need: {index: key}` (the claims that must be judged right), plus `good` and `bad`
- `pick: "p1"` with `good` and `bad`
- `write: "w1"` with `min` (parts needed), plus `good` and `bad`

`trust` has a heading `h` and three lines `l` for low, middle and high scores.

## Adding a language

1. Pick a short code, such as `hi` or `ur`.
2. Add that key next to `en` and `bn` in every text object, in `data/ui.js` and every chapter file.
3. Add the language to the switch in `assets/engine.js` (search for `lang`) and add a suitable font in `index.html`.
4. Run the tests. They list every text that is missing a language.

Partial translations are welcome in a pull request marked as draft.

## Before you open a pull request

- Run `npm install` once, then `npm test`. Every chapter should score 100 on the best path and 0 on the worst path, in every language, with "lint missing en/bn: 0". (Chapter 16's worst path scores 10 on one decision by design.)
- If you change a `write` screen's `strong` example, in either language, make sure it still matches every part's `re`.
- Play your chapter in a browser in both languages, on a phone-sized screen too.
- List your sources in the pull request description.
- Ask a native speaker to read the new Bangla text.

## License of contributions

By contributing, you agree that your code is released under the [MIT License](LICENSE) and your lesson text under [CC BY-SA 4.0](LICENSE-CONTENT.md), the same as the rest of the course.

## Code of conduct

Be kind and patient. Many people here are new to AI, to open source, or to English. Questions are welcome.
