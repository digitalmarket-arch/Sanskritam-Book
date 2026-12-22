# Sanskritam — Complete Interactive Curriculum

The web book and printable PDF for the Sanskritam course: 17 chapters, 60
units, 101 lessons and 545 exercises. The course runs from the alphabet
(Varṇamālā) and Pāṇini's grammar to metre (chandas), Vedic hymns, philosophy,
poetics, the sciences and the list of verb roots (Dhātupāṭha).

It has three parts:

- **The web book** (`src/`) lets you read every lesson and play its
  exercises. It also has study labs: a phonetics lab, a Pāṇini derivation
  engine, a metre scanner, verb-table explorers and a PDF reader.
- **The PDF** (`Sanskritam-Curriculum.pdf`) is the whole course typeset as a
  book, with every answer marked ✓.
- **Two scripts** (`scripts/`) rebuild both from the mobile app.

## Where the lessons come from

The mobile app, [SanskritamApp](https://github.com/digitalmarket-arch/SanskritamApp),
holds the fact-checked lessons and is the only place to edit them. This repo
copies them from the app with a script, so the book and the app always match.

Do not edit these files by hand. The next import overwrites them:

| File | Made by |
| --- | --- |
| `src/data/generated/curriculum.ts` | `npm run import:app` |
| `src/data/app/*.ts` (lab data) | `npm run import:app` |
| The counts in `metadata.json` and `index.html` | `npm run import:app` |
| `Sanskritam-Curriculum.pdf` and `public/Sanskritam-Curriculum.pdf` | `npm run pdf` |
| `src/data/generated/pdfPageIndex.ts` (PDF page numbers) | `npm run pdf` |

`archive/Sanskritam-Curriculum-Original-137p.pdf` is the old Word export,
kept for reference only, and nothing changes it. It is out of date: it was
written before the app's lessons were fact-checked, so some of its statements
are wrong. It is not part of the website: only the files in `public/` are
published.

## Run the web book on your computer

You need [Node.js](https://nodejs.org) version **22.18 or later**. The tests
use a feature that older versions lack.

Install the packages with **one** of these commands:

- `bun install` installs the exact versions recorded in `bun.lock`, the
  lockfile this project came with from Google AI Studio. Use it before you
  re-typeset the PDF, so the pages come out the same. It needs
  [Bun](https://bun.sh).
- `npm install` also works, but npm does not read `bun.lock`, so it may pick
  newer versions of some packages. That is fine for running and building the
  site, but a newer font or PDF package can move line breaks in the PDF.

Then start the site:

```bash
npm run dev
```

Then open <http://localhost:3000>.

## Update the book after the app's lessons change

1. Get a copy of SanskritamApp next to this folder, then import its lessons:

   ```bash
   npm run import:app -- ../SanskritamApp
   ```

2. Re-typeset the PDF. The page numbers in the web book are updated at the same time:

   ```bash
   npm run pdf
   ```

3. Run the checks (next section), then commit.

## Checks

```bash
npm test
```

```bash
npm run lint
```

```bash
npm run build
```

- `npm test` runs the tests in `src/**/*.test.ts`. They cover the
  exercise-text rules, the alphabet data, the lab headings, the sentence
  builder, saved progress and the choice of reading voice.
- `npm run lint` checks the TypeScript types.
- `npm run build` makes the site in `dist/`.

## Privacy

The web book has no accounts and no server of its own.

- **Your place in the book, the exercises you finished, your bookmarks and the
  units you opened lately** are saved in your browser, on your device only.
- **Fonts** load from Google Fonts. So when the page opens, Google sees your
  IP address, as with any website that uses Google Fonts.
- **Reading aloud** (the Listen buttons, choosing a letter in the Phonetics
  Lab) uses your browser's own text-to-speech. The web book prefers a voice
  that runs on your device. If the browser has only an online voice for Hindi
  or Sanskrit (for example Chrome's "Google" voices or Edge's "Online" voices),
  the text being read is sent to the browser maker to be spoken. That text is
  lesson content, not anything about you.
- **The microphone** is used only after you press the voice-command button.
  Voice commands use your browser's own speech recognition. In Chrome, that
  sends the audio to Google to turn it into text. If you never press the
  button, no audio is used.
