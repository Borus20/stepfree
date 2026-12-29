# Stepfree

Checks a website for people who use a keyboard, a screen reader or large text, and writes a report that a
website owner can read and a developer can work from.

Most checkers read the code of a page. Stepfree also uses the page: it presses the Tab key from the first link
to the last, looks whether the focus can be seen, notices when it gets stuck or lands behind a cookie banner, and
draws the way it went on a picture of the page.

![The way of the Tab key, drawn on a page](docs/way.webp)

## Run it

You need Node 24 or newer and Chrome, Edge or Chromium. Nothing has to be installed besides that.

```
node src/cli.ts example.org
node src/cli.ts example.org --pages 20 --lang de --out report.html
```

| Option         | Meaning                                                              |
| -------------- | -------------------------------------------------------------------- |
| `--pages <n>`  | follow links on the same website until n pages are checked (1)       |
| `--lang`       | language of the report (en)                                          |
| `--out <file>` | where to write the report (report.html)                              |
| `--json`       | the findings as data                                                 |
| `--tabs <n>`   | stop walking a page after n presses of the Tab key (150)             |
| `--allow <n>`  | number of different faults that are accepted, for use in a build (0) |

The program ends with code 1 when there are more faults than accepted, so it can stop a build. `BROWSER_PATH`
names the browser if it is not found by itself.

The report is a single HTML file. Its languages are English, Spanish, Portuguese, French, German, Italian, Russian,
Turkish, Chinese, Japanese, Korean, Hindi, Indonesian and Arabic.

## What it checks

- **Keyboard:** traps, elements that only react to the mouse or are passed by, focus that cannot be seen, is covered or
  goes to hidden things.
- **Names:** buttons, links, fields, embedded pages and pictures that a screen reader cannot announce, and references to
  ids that do not exist.
- **Contrast:** measured on the pixels behind each text, so photos, gradients and see-through layers count as they look.
  For plain backgrounds the report gives the nearest colour that is enough.
- **Layout:** a window 320 pixels wide, wider letter and line spacing, small targets that stand close together, forbidden
  zoom.
- **Movement and sound:** endless animations in spite of the system setting for less motion, sound that starts by itself.
- **The page itself:** language, title, headings, main part.

Each finding names the rule of WCAG 2.2 and links to its explanation at W3C.

## What it does not do

A program finds a part of the problems. It cannot tell whether an alternative text is true, whether the order makes sense
or how the page sounds. The report says so, and it is not a certificate of conformity. Pages behind a sign-in, menus
that open on a click and the inside of embedded pages from other websites are not checked.

## How it works

`src/browser.ts` talks to the browser through its DevTools protocol, without a library in between. Every check gets a
fresh copy of the page. Whether focus or contrast is visible is decided on screenshots, which `src/png.ts` decodes.

## Tests

```
npm install
npm test
```

The pages in `test/pages` state their own faults in `data-expect`. A test fails when one is missed, and also when
anything else is reported. The report has to pass its own check in all languages.
