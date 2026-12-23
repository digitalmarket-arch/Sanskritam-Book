#!/usr/bin/env node
/**
 * importFromApp.mjs — rebuild the book's curriculum from a SanskritamApp checkout.
 *
 * The mobile app (SanskritamApp) is the fact-checked source of truth. This script
 * reads it and regenerates every chapter of the book, so the two never drift apart.
 * It is safe to re-run: it overwrites only the generated files listed below.
 *
 *   Usage:  node scripts/importFromApp.mjs <path-to-SanskritamApp>
 *           npm run import:app -- <path-to-SanskritamApp>
 *   Then:   npm run pdf     (re-typesets the PDF and its page index from the new data)
 *
 * Reads (from the app checkout):
 *   src/data/curriculum.ts    DATA: sections → units → lessons → exercises
 *   src/data/chandas.ts       meter scanner         ┐ copied verbatim for the
 *   src/data/pratyahara.ts    Maheśvara sūtras      │ book's study labs
 *   src/data/labReference.ts  verb classes, tables  ┘
 *
 * Writes (in this repo):
 *   src/data/generated/curriculum.ts   GENERATED_CHAPTERS (SourceChapter[]) + GENERATED_SOURCE
 *   src/data/app/*.ts                  verbatim copies of the three lab modules
 *   metadata.json, index.html          the description's chapter/unit/lesson/exercise counts
 *
 * Mapping (app → book):
 *   section "English / Sanskrit"   → chapter  (number = position 1…n, title / sanskritTitle, subtitle = sDesc)
 *   unit                           → unit     (number = u, title, subtitle = sub)
 *   lesson                         → lesson   (number = id, title, subtitle = desc)
 *   exercise:
 *     info        → info_card   first line → infoTitle, other non-empty lines → infoLines, audio → audioSample
 *     multi       → quiz        q → question, options, answer → correctIndex, audio → audioPlayed
 *     match       → match       q → matchPrompt, [left, right] pairs → { left, right }
 *     sequence    → order       title → orderPrompt, items (already in the right order) → orderItems, audio → audioSample
 *     letter_card → letter_card phonetic → pronunciationGuide, phHi → hindiExample, meaningNote → lore,
 *                               deityNote → deityLore, place → articulationPoint, placeNote → articulationDetail,
 *                               words → exampleWords; transliteration = IAST of the letter
 *     dhyan       → meditation  duration → durationSeconds, first line → sanskritPrompt,
 *                               lines without Latin letters → hindiPrompt, the rest → englishPrompt
 *     shruti      → listening   preText, audio → audioPlayed, revealText, q/options/answer
 *     smriti      → memory      showText: first line → memorizeTitle, other non-empty lines → memorizeItems
 *                               (indentation kept: an indented line belongs to the item above it),
 *                               showTime → memorizeSeconds, q/options/answer
 *     krama       → memory      title → memorizeTitle, sequence → memorizeItems (numbered), q/options/answer
 *     listen_pick → listening   prompt → question, tiles → options, correctIndex = index of the answer tile
 *   ids: ch-<n>, unit-<u>, lesson-<id with "-">, ex-<lesson id with "-">-<position> (stable across runs).
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const BOOK_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LAB_MODULES = ['chandas.ts', 'pratyahara.ts', 'labReference.ts'];

// ─── Loading the app's TypeScript ────────────────────────────────────────────

/** Transpile a dependency-free TS module and return plain (same-realm) data from its exports. */
function loadTsModule(file) {
  const source = fs.readFileSync(file, 'utf8');
  const { outputText } = ts.transpileModule(source, {
    fileName: file,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const module = { exports: {} };
  vm.runInNewContext(outputText, {
    module,
    exports: module.exports,
    require(id) {
      throw new Error(`${path.basename(file)} imports "${id}"; the importer only reads self-contained data modules`);
    },
    console,
  }, { filename: file });
  return module.exports;
}

/**
 * The last app commit that touched the files we read (not HEAD), so unrelated app
 * commits do not change the generated files; "-dirty" marks uncommitted edits.
 */
function gitInfo(appDir, files) {
  try {
    const git = (...args) => execFileSync('git', ['-C', appDir, ...args], { encoding: 'utf8' }).trim();
    const [commit, date] = git('log', '-1', '--format=%h %cI', '--', ...files).split(' ');
    const dirty = git('status', '--porcelain', '--', ...files) !== '';
    return { commit: commit ? `${commit}${dirty ? '-dirty' : ''}` : 'unknown', date: date ?? '' };
  } catch {
    return { commit: 'unknown', date: '' };
  }
}

// ─── Small helpers ───────────────────────────────────────────────────────────

const LABELS = {
  info: 'INFO CARD',
  multi: 'QUIZ — MULTIPLE CHOICE',
  match: 'MATCH THE PAIRS',
  sequence: 'TAP IN ORDER',
  letter_card: 'LETTER CARD',
  dhyan: 'MEDITATION (ध्यान)',
  shruti: 'LISTENING (श्रुति)',
  smriti: 'MEMORY QUIZ (स्मृति)',
  krama: 'SEQUENCE RECALL (क्रम)',
  listen_pick: 'LISTEN & PICK (श्रुति)',
};

/** IAST for the letters that have letter cards (consonants with their inherent a). */
const IAST = {
  'अ': 'a', 'आ': 'ā', 'इ': 'i', 'ई': 'ī', 'उ': 'u', 'ऊ': 'ū', 'ऋ': 'ṛ', 'ॠ': 'ṝ', 'ऌ': 'ḷ', 'ॡ': 'ḹ',
  'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'अं': 'aṃ', 'अः': 'aḥ',
  'क': 'ka', 'ख': 'kha', 'ग': 'ga', 'घ': 'gha', 'ङ': 'ṅa',
  'च': 'ca', 'छ': 'cha', 'ज': 'ja', 'झ': 'jha', 'ञ': 'ña',
  'ट': 'ṭa', 'ठ': 'ṭha', 'ड': 'ḍa', 'ढ': 'ḍha', 'ण': 'ṇa',
  'त': 'ta', 'थ': 'tha', 'द': 'da', 'ध': 'dha', 'न': 'na',
  'प': 'pa', 'फ': 'pha', 'ब': 'ba', 'भ': 'bha', 'म': 'ma',
  'य': 'ya', 'र': 'ra', 'ल': 'la', 'व': 'va',
  'श': 'śa', 'ष': 'ṣa', 'स': 'sa', 'ह': 'ha',
};

const lines = (text) => String(text ?? '').split('\n').map((l) => l.replace(/\s+$/u, ''));
const nonEmpty = (list) => list.filter((l) => l.trim().length > 0);
const filled = (v) => typeof v === 'string' && v.trim().length > 0;

class ImportError extends Error {}
function check(condition, where, message) {
  if (!condition) throw new ImportError(`${where}: ${message}`);
}

/** Split the first non-empty line off as a heading; keep the other non-empty lines. */
function headingAndBody(text) {
  const all = nonEmpty(lines(text));
  return { heading: (all[0] ?? '').trim(), body: all.slice(1) };
}

function choiceFields(ex, where) {
  check(filled(ex.q), where, 'missing question');
  check(Array.isArray(ex.options) && ex.options.length >= 2, where, 'needs at least two options');
  check(Number.isInteger(ex.answer) && ex.answer >= 0 && ex.answer < ex.options.length, where, `answer ${ex.answer} is not an option index`);
  return { question: ex.q, options: [...ex.options], correctIndex: ex.answer };
}

// ─── Exercise mapping ────────────────────────────────────────────────────────

function mapExercise(ex, lessonId, index) {
  const where = `lesson ${lessonId} #${index + 1} (${ex.type})`;
  check(ex.type in LABELS, where, 'unknown exercise type');
  const base = {
    id: `ex-${lessonId.replace(/\./g, '-')}-${index + 1}`,
    title: `EXERCISE ${index + 1} · ${LABELS[ex.type]}`,
  };

  switch (ex.type) {
    case 'info': {
      const { heading, body } = headingAndBody(ex.text);
      check(filled(heading), where, 'empty text');
      return { ...base, type: 'info_card', infoTitle: heading, infoLines: body, ...(filled(ex.audio) && { audioSample: ex.audio }) };
    }
    case 'multi':
      return { ...base, type: 'quiz', ...(filled(ex.audio) && { audioPlayed: ex.audio }), ...choiceFields(ex, where) };
    case 'match': {
      check(filled(ex.q), where, 'missing prompt');
      check(Array.isArray(ex.pairs) && ex.pairs.length >= 2, where, 'needs at least two pairs');
      const pairs = ex.pairs.map(([left, right]) => ({ left, right }));
      check(pairs.every((p) => filled(p.left) && filled(p.right)), where, 'empty tile');
      check(new Set(pairs.map((p) => p.left)).size === pairs.length && new Set(pairs.map((p) => p.right)).size === pairs.length, where, 'repeated tile');
      return { ...base, type: 'match', matchPrompt: ex.q, pairs };
    }
    case 'sequence': {
      check(filled(ex.title), where, 'missing title');
      check(Array.isArray(ex.items) && ex.items.length >= 2, where, 'needs at least two items');
      // The book's tap-in-order player removes picked tiles by value, so items must be distinct.
      check(new Set(ex.items).size === ex.items.length, where, 'repeated item');
      return { ...base, type: 'order', orderPrompt: ex.title, orderItems: [...ex.items], ...(filled(ex.audio) && { audioSample: ex.audio }) };
    }
    case 'letter_card': {
      const transliteration = IAST[ex.letter];
      check(transliteration, where, `no IAST known for letter ${ex.letter}`);
      for (const key of ['letter', 'phonetic', 'phHi', 'meaning', 'meaningNote', 'deity', 'deityNote', 'place', 'placeNote']) {
        check(filled(ex[key]), where, `missing ${key}`);
      }
      check(Array.isArray(ex.words) && ex.words.length > 0, where, 'missing example words');
      return {
        ...base,
        type: 'letter_card',
        letter: ex.letter,
        transliteration,
        pronunciationGuide: ex.phonetic,
        hindiExample: ex.phHi,
        meaning: ex.meaning,
        lore: ex.meaningNote,
        deity: ex.deity,
        deityLore: ex.deityNote,
        articulationPoint: ex.place,
        articulationDetail: ex.placeNote,
        exampleWords: ex.words.map((w) => ({ sanskrit: w.s, translit: w.p, meaning: w.m })),
      };
    }
    case 'dhyan': {
      const { heading, body } = headingAndBody(ex.text);
      check(filled(heading) && ex.duration > 0, where, 'needs text and a duration');
      const hindi = body.filter((l) => !/[A-Za-z]/.test(l)).map((l) => l.trim());
      const english = body.filter((l) => /[A-Za-z]/.test(l)).map((l) => l.trim());
      return {
        ...base,
        type: 'meditation',
        durationSeconds: ex.duration,
        sanskritPrompt: heading,
        hindiPrompt: hindi.join(' '),
        englishPrompt: english.join(' '),
      };
    }
    case 'shruti':
      check(filled(ex.audio), where, 'missing audio');
      return {
        ...base,
        type: 'listening',
        ...(filled(ex.preText) && { preText: ex.preText }),
        audioPlayed: ex.audio,
        ...(filled(ex.revealText) && { revealText: ex.revealText }),
        ...choiceFields(ex, where),
      };
    case 'smriti': {
      check(ex.showTime > 0, where, 'missing showTime');
      const { heading, body } = headingAndBody(ex.showText);
      // Body lines keep their leading spaces: the app shows showText verbatim, and an indented
      // line (a moral's Sanskrit, a rule's examples, a sūtra's translation) sits under its item.
      const items = body.length > 0 ? body : [heading];
      return {
        ...base,
        type: 'memory',
        ...(body.length > 0 && { memorizeTitle: heading }),
        memorizeItems: [...items],
        memorizeSeconds: ex.showTime,
        ...choiceFields(ex, where),
      };
    }
    case 'krama':
      check(Array.isArray(ex.sequence) && ex.sequence.length > 0, where, 'missing sequence');
      return {
        ...base,
        type: 'memory',
        ...(filled(ex.title) && { memorizeTitle: ex.title }),
        memorizeItems: [...ex.sequence],
        memorizeOrdered: true,
        // The app shows a krama list beside its question; the book's memory player hides
        // the list after a countdown, so give about two seconds per item (6–20 s).
        memorizeSeconds: Math.min(20, Math.max(6, ex.sequence.length * 2)),
        ...(filled(ex.audio) && { audioPlayed: ex.audio }),
        ...choiceFields(ex, where),
      };
    case 'listen_pick': {
      check(filled(ex.prompt) && filled(ex.audio), where, 'needs a prompt and audio');
      check(Array.isArray(ex.tiles) && ex.tiles.length >= 2, where, 'needs tiles');
      const correctIndex = ex.tiles.indexOf(ex.answer);
      check(correctIndex >= 0, where, 'answer is not one of the tiles');
      return { ...base, type: 'listening', audioPlayed: ex.audio, question: ex.prompt, options: [...ex.tiles], correctIndex };
    }
    default:
      throw new ImportError(`${where}: unhandled type`);
  }
}

// ─── Curriculum mapping ──────────────────────────────────────────────────────

function mapCurriculum(DATA) {
  check(Array.isArray(DATA) && DATA.length > 0, 'curriculum.ts', 'DATA is empty');
  const seenUnits = new Set();
  const seenLessons = new Set();
  return DATA.map((section, sIdx) => {
    const where = `section ${sIdx + 1} "${section.section}"`;
    const slash = section.section.indexOf(' / ');
    check(slash > 0, where, 'expected "English / Sanskrit"');
    const number = sIdx + 1;
    return {
      id: `ch-${number}`,
      number,
      title: section.section.slice(0, slash).trim(),
      sanskritTitle: section.section.slice(slash + 3).trim(),
      subtitle: section.sDesc,
      units: section.units.map((unit) => {
        check(Number.isInteger(unit.u) && !seenUnits.has(unit.u), where, `unit ${unit.u} is missing or repeated`);
        seenUnits.add(unit.u);
        return {
          id: `unit-${unit.u}`,
          number: unit.u,
          title: unit.title,
          subtitle: unit.sub,
          lessons: unit.lessons.map((lesson) => {
            check(filled(lesson.id) && !seenLessons.has(lesson.id), where, `lesson ${lesson.id} is missing or repeated`);
            seenLessons.add(lesson.id);
            check(filled(lesson.title) && Array.isArray(lesson.ex) && lesson.ex.length > 0, `lesson ${lesson.id}`, 'needs a title and exercises');
            return {
              id: `lesson-${lesson.id.replace(/\./g, '-')}`,
              number: lesson.id,
              title: lesson.title,
              subtitle: lesson.desc,
              exercises: lesson.ex.map((ex, i) => mapExercise(ex, lesson.id, i)),
            };
          }),
        };
      }),
    };
  });
}

function countCurriculum(chapters) {
  const units = chapters.flatMap((c) => c.units);
  const lessons = units.flatMap((u) => u.lessons);
  const exercises = lessons.flatMap((l) => l.exercises);
  const byType = {};
  for (const ex of exercises) byType[ex.type] = (byType[ex.type] ?? 0) + 1;
  return { chapters: chapters.length, units: units.length, lessons: lessons.length, exercises: exercises.length, byType };
}

// ─── Writing ─────────────────────────────────────────────────────────────────

function writeIfChanged(file, content) {
  const previous = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  if (previous === content) return false;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  return true;
}

function generatedHeader(sourceFile, source) {
  return [
    `// AUTO-GENERATED by scripts/importFromApp.mjs from SanskritamApp/${sourceFile}`,
    `// (app commit ${source.commit}). Do not edit by hand: change the app, then re-run`,
    '// `npm run import:app -- <path-to-SanskritamApp>`.',
    '',
  ].join('\n');
}

function describe(stats) {
  return `Interactive Sanskrit learning platform featuring all ${stats.chapters} chapters, ${stats.units} units, `
    + `${stats.lessons} lessons, and ${stats.exercises} exercises, from the Varnamala and Panini's Ashtadhyayi `
    + 'to Chandas prosody, Vedic hymns, philosophy, poetics, the sciences and the Dhatupatha.';
}

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function updateDescriptions(stats) {
  const description = describe(stats);
  const changed = [];
  const metaFile = path.join(BOOK_ROOT, 'metadata.json');
  const meta = fs.readFileSync(metaFile, 'utf8');
  const nextMeta = meta.replace(/("description":\s*)"(?:[^"\\]|\\.)*"/, (_, key) => `${key}${JSON.stringify(description)}`);
  if (writeIfChanged(metaFile, nextMeta)) changed.push('metadata.json');

  const htmlFile = path.join(BOOK_ROOT, 'index.html');
  const html = fs.readFileSync(htmlFile, 'utf8');
  const nextHtml = html.replace(
    /(<meta (?:name="description"|property="og:description") content=")[^"]*(")/g,
    (_, open, close) => `${open}${escapeAttr(description)}${close}`,
  );
  if (writeIfChanged(htmlFile, nextHtml)) changed.push('index.html');
  return changed;
}

function main() {
  const appArg = process.argv[2];
  if (!appArg || appArg === '--help' || appArg === '-h') {
    console.error('Usage: node scripts/importFromApp.mjs <path-to-SanskritamApp>');
    process.exit(appArg ? 0 : 1);
  }
  const appDir = path.resolve(appArg);
  const curriculumFile = path.join(appDir, 'src/data/curriculum.ts');
  if (!fs.existsSync(curriculumFile)) {
    console.error(`Not a SanskritamApp checkout (no src/data/curriculum.ts): ${appDir}`);
    process.exit(1);
  }

  const sourceFiles = ['src/data/curriculum.ts', ...LAB_MODULES.map((name) => `src/data/${name}`)];
  const source = { app: 'SanskritamApp', ...gitInfo(appDir, sourceFiles) };
  const { DATA } = loadTsModule(curriculumFile);
  const chapters = mapCurriculum(JSON.parse(JSON.stringify(DATA)));
  const stats = countCurriculum(chapters);

  const written = [];
  const curriculumTs = [
    generatedHeader('src/data/curriculum.ts', source),
    "import type { SourceChapter } from '../curriculumTypes';",
    '',
    `export const GENERATED_SOURCE = ${JSON.stringify(source)} as const;`,
    '',
    `export const GENERATED_CHAPTERS: SourceChapter[] = ${JSON.stringify(chapters, null, 2)};`,
    '',
  ].join('\n');
  if (writeIfChanged(path.join(BOOK_ROOT, 'src/data/generated/curriculum.ts'), curriculumTs)) {
    written.push('src/data/generated/curriculum.ts');
  }

  for (const name of LAB_MODULES) {
    const from = path.join(appDir, 'src/data', name);
    const content = fs.readFileSync(from, 'utf8');
    loadTsModule(from); // fails loudly if the module stopped being self-contained
    const to = path.join(BOOK_ROOT, 'src/data/app', name);
    if (writeIfChanged(to, generatedHeader(`src/data/${name}`, source) + content)) written.push(`src/data/app/${name}`);
  }

  written.push(...updateDescriptions(stats));

  console.log(`Imported SanskritamApp@${source.commit}: ${stats.chapters} chapters, ${stats.units} units, `
    + `${stats.lessons} lessons, ${stats.exercises} exercises`);
  console.log('Exercise types:', Object.entries(stats.byType).map(([t, n]) => `${t} ${n}`).join(' · '));
  console.log(written.length ? `Updated: ${written.join(', ')}` : 'Everything was already up to date.');
  if (written.includes('src/data/generated/curriculum.ts')) {
    console.log('Next: run `npm run pdf` to re-typeset the PDF and refresh its page index.');
  }
}

try {
  main();
} catch (err) {
  console.error(err instanceof ImportError ? `Import failed — ${err.message}` : err);
  process.exit(1);
}
