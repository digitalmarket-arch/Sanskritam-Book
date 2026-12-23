#!/usr/bin/env node
/**
 * updatePdfCurriculum.mjs — typeset Sanskritam-Curriculum.pdf from the book's data.
 *
 *   Usage:  node scripts/updatePdfCurriculum.mjs      (or: npm run pdf)
 *
 * Reads   src/data/generated/curriculum.ts  (written by scripts/importFromApp.mjs from SanskritamApp)
 *         src/utils/exerciseText.ts         (the web book's marker rule for memory lists, so the
 *                                            PDF numbers and bullets them exactly as the site does)
 * Writes  Sanskritam-Curriculum.pdf and public/Sanskritam-Curriculum.pdf (identical files)
 *         src/data/generated/pdfPageIndex.ts (the page each chapter, unit and lesson starts on;
 *         the site uses it for its "PDF p." references and page counts)
 * Leaves  archive/Sanskritam-Curriculum-Original-137p.pdf (the old Word export) untouched.
 *
 * The whole book — cover, contents and all chapters — is typeset from the data, with every
 * answer marked ✓. It is laid out twice: the first pass finds the page numbers, the second
 * prints them in the contents. The output is deterministic for the same data.
 *
 * Fonts are embedded (subset) from npm packages, so the script runs the same anywhere:
 *   Noto Sans (regular, bold, italic) — Latin, IAST diacritics and Devanagari (the Google
 *     Fonts build of Noto Sans includes Devanagari, shaped by fontkit: conjuncts, reph,
 *     pre-base ि, nukta and candrabindu all render correctly);
 *   Noto Sans Math, Noto Sans Symbols, Noto Sans Symbols 2 — fallbacks, chosen per
 *     character, for arrows, √, box rules, ⏑, ✓, ✦ and similar signs.
 * (The previous version embedded only Noto Sans Devanagari, which has no glyphs for most
 * Latin text, so every English word in the appended chapters printed as empty boxes.)
 * Colour emoji cannot be embedded in a PDF text font, so emoji are left out of the print
 * edition; the web book shows them.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import PDFDocument from 'pdfkit';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA_FILE = path.join(ROOT, 'src/data/generated/curriculum.ts');
const INDEX_FILE = path.join(ROOT, 'src/data/generated/pdfPageIndex.ts');
const TEXT_HELPERS_FILE = path.join(ROOT, 'src/utils/exerciseText.ts');
const OUTPUTS = [path.join(ROOT, 'Sanskritam-Curriculum.pdf'), path.join(ROOT, 'public/Sanskritam-Curriculum.pdf')];

// ─── Data ────────────────────────────────────────────────────────────────────

/** Transpile one of the book's dependency-free TS modules and return its exports. */
function loadTsModule(file) {
  const { outputText } = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const module = { exports: {} };
  vm.runInNewContext(outputText, { module, exports: module.exports }, { filename: file });
  return module.exports;
}

function loadGeneratedData() {
  if (!fs.existsSync(DATA_FILE)) {
    throw new Error(`${path.relative(ROOT, DATA_FILE)} is missing — run \`npm run import:app -- <path-to-SanskritamApp>\` first`);
  }
  const { GENERATED_CHAPTERS, GENERATED_SOURCE } = JSON.parse(JSON.stringify(loadTsModule(DATA_FILE)));
  return { chapters: GENERATED_CHAPTERS, source: GENERATED_SOURCE };
}

/** The marker (number, bullet or none) in front of a memory-list item, and whether the item is
 *  an indented line that belongs to the item above it — as the web book shows them. */
const { memorizeMarker, isIndentedItem } = loadTsModule(TEXT_HELPERS_FILE);

function countBook(chapters) {
  const units = chapters.flatMap((c) => c.units);
  const lessons = units.flatMap((u) => u.lessons);
  return { chapters: chapters.length, units: units.length, lessons: lessons.length, exercises: lessons.reduce((n, l) => n + l.exercises.length, 0) };
}

// ─── Fonts ───────────────────────────────────────────────────────────────────

const require = createRequire(import.meta.url);
const fontFile = (pkg, file) => path.join(path.dirname(require.resolve(`${pkg}/package.json`)), file);
const FONT_FILES = {
  regular: fontFile('@expo-google-fonts/noto-sans', '400Regular/NotoSans_400Regular.ttf'),
  bold: fontFile('@expo-google-fonts/noto-sans', '700Bold/NotoSans_700Bold.ttf'),
  italic: fontFile('@expo-google-fonts/noto-sans', '400Regular_Italic/NotoSans_400Regular_Italic.ttf'),
  math: fontFile('@expo-google-fonts/noto-sans-math', '400Regular/NotoSansMath_400Regular.ttf'),
  symbols: fontFile('@expo-google-fonts/noto-sans-symbols', '400Regular/NotoSansSymbols_400Regular.ttf'),
  symbols2: fontFile('@expo-google-fonts/noto-sans-symbols-2', '400Regular/NotoSansSymbols2_400Regular.ttf'),
};
const FALLBACK_FONTS = ['math', 'symbols', 'symbols2'];
// Every embedded font gets Noto Sans's vertical metrics, so runs in different fonts
// share one baseline and line height (pdfkit positions each run by its own font's ascender).
const METRICS = { ascender: 1069, descender: -293, lineGap: 0 };

// ─── Text ────────────────────────────────────────────────────────────────────

/**
 * Emoji (supplementary-plane pictographs, default-emoji symbols, and any symbol written
 * with the emoji variation selector) plus their joiners and modifiers. Text symbols such
 * as → ↔ √ ✓ ✦ ♪ stay; they are printed from the fallback fonts.
 */
const EMOJI = /(?:[\u{1F000}-\u{1FAFF}]|\p{Emoji_Presentation}|\p{Extended_Pictographic}(?=️))[︎️⃣]*(?:‍(?:[\u{1F000}-\u{1FAFF}]|\p{Extended_Pictographic})[︎️]*)*[ \t]?/gu;

function clean(text) {
  return String(text ?? '')
    .normalize('NFC')
    .replace(/\t/g, '    ')
    .replace(EMOJI, '')
    .replace(/[︎️⃣]/g, '')
    .replace(/\(\s*\)/g, '')
    .replace(/[ \t]+$/u, '');
}

const SEPARATOR = /^[\s═─━]+$/u;

// ─── Layout constants ────────────────────────────────────────────────────────

const PAGE = { size: 'A4', margins: { top: 66, bottom: 62, left: 58, right: 58 } };
const COLORS = {
  ink: '#111827', body: '#1F2937', muted: '#4B5563', faint: '#6B7280', rule: '#E5E7EB',
  label: '#92400E', accent: '#0369A1', correct: '#065F46', memory: '#6D28D9',
};

/** Lay out the whole book. With `knownIndex` (from a previous pass) the contents get real page numbers. */
function typeset({ chapters, source }, knownIndex) {
  const doc = new PDFDocument({
    size: PAGE.size,
    margins: PAGE.margins,
    autoFirstPage: false,
    bufferPages: true,
    lang: 'en',
    displayTitle: true,
    info: {
      Title: 'Sanskritam — Complete Curriculum',
      Author: 'Sanskritam',
      Subject: (() => {
        const n = countBook(chapters);
        return `${n.chapters} chapters, ${n.units} units, ${n.lessons} lessons and ${n.exercises} exercises, typeset from SanskritamApp@${source.commit}`;
      })(),
      Keywords: 'Sanskrit, Devanagari, Varnamala, Panini, Ashtadhyayi, Chandas, Dhatupatha, curriculum',
      CreationDate: source.date ? new Date(source.date) : new Date(0),
      ModDate: source.date ? new Date(source.date) : new Date(0),
    },
  });

  // Fonts, coverage and unified metrics.
  const covers = {};
  for (const [name, file] of Object.entries(FONT_FILES)) {
    doc.registerFont(name, file);
    doc.font(name);
    Object.assign(doc._font, METRICS);
    const face = doc._font.font;
    // fontkit caches one glyph object per glyph id, with the code points of its first use.
    // Noto Sans builds ऐ from the े glyph, so laying out ऐ first would leave the cached े
    // without a code point, and every later े + ं / ः would shape as a broken cluster (◌).
    // Creating each mapped glyph from its own code point first keeps the cache correct.
    for (const cp of face.characterSet) face.glyphForCodePoint(cp);
    covers[name] = (cp) => face.hasGlyphForCodePoint(cp);
  }
  const missing = new Map();
  const fallbackUse = new Map();

  /** Split text into runs that one font can render; the style's Noto Sans first, then fallbacks. */
  function runsOf(text, style) {
    const runs = [];
    for (const ch of text) {
      const cp = ch.codePointAt(0);
      let font = covers[style](cp) ? style : null;
      // Combining marks and joiners stay with the run they modify.
      if (!font && runs.length && /[\p{M}‌‍]/u.test(ch)) font = runs[runs.length - 1].font;
      if (!font) font = FALLBACK_FONTS.find((f) => covers[f](cp)) ?? null;
      if (!font) {
        missing.set(ch, (missing.get(ch) ?? 0) + 1);
        continue;
      }
      if (font !== style) fallbackUse.set(ch, font);
      const last = runs[runs.length - 1];
      if (last && last.font === font) last.text += ch;
      else runs.push({ font, text: ch });
    }
    return runs;
  }

  const left = PAGE.margins.left;
  const contentWidth = () => doc.page.width - PAGE.margins.left - PAGE.margins.right;
  const bottom = () => doc.page.height - PAGE.margins.bottom;

  /** A wrapped paragraph of mixed-script text. Returns false when there was nothing to print. */
  function para(text, { style = 'regular', size = 9.5, color = COLORS.body, indent = 0, gap = 1.8, after = 0.25, goTo } = {}) {
    const cleaned = clean(text);
    const leading = cleaned.match(/^ */)[0].length;
    const runs = runsOf(cleaned.trimStart(), style);
    if (runs.length === 0) return false;
    const inset = indent + Math.min(leading, 12) * 2.6;
    const width = contentWidth() - inset;
    doc.x = left + inset;
    runs.forEach((run, i) => {
      doc.font(run.font).fontSize(size).fillColor(color);
      doc.text(run.text, { width, continued: i < runs.length - 1, lineGap: gap, ...(goTo && { goTo }) });
    });
    doc.x = left;
    if (after) doc.moveDown(after);
    return true;
  }

  /** Mixed-script text on one line at a fixed position (headers, footers, contents numbers). */
  function lineAt(text, x, y, { style = 'regular', size = 8.5, color = COLORS.faint, align = 'left', width } = {}) {
    const { x: savedX, y: savedY } = doc;
    const runs = runsOf(clean(text), style);
    const widths = runs.map((r) => doc.font(r.font).fontSize(size).widthOfString(r.text));
    const total = widths.reduce((a, b) => a + b, 0);
    let cx = align === 'right' ? x + width - total : align === 'center' ? x + (width - total) / 2 : x;
    runs.forEach((run, i) => {
      doc.font(run.font).fontSize(size).fillColor(color).text(run.text, cx, y, { lineBreak: false });
      cx += widths[i];
    });
    doc.x = savedX;
    doc.y = savedY;
  }

  function rule(color = COLORS.rule, width = 0.6, inset = 0) {
    const y = doc.y + 2;
    doc.moveTo(left + inset, y).lineTo(left + contentWidth(), y).lineWidth(width).strokeColor(color).stroke();
    doc.y = y + 5;
  }

  function ensureSpace(height) {
    if (doc.y + height > bottom()) doc.addPage();
  }

  // ── Page bookkeeping ──
  let pageNumber = 0;
  let runningHead = '';
  const heads = [];
  doc.on('pageAdded', () => {
    pageNumber += 1;
    heads[pageNumber] = runningHead;
  });
  const index = { totalPages: 0, contentsPage: 0, chapters: {}, units: {}, lessons: {} };
  const pageOf = (map, key) => (knownIndex ? String(knownIndex[map][key]) : '000');

  // ── Cover ──
  const stats = countBook(chapters);
  doc.addPage();
  doc.y = 210;
  para('संस्कृतम् · Sanskritam', { style: 'bold', size: 34, color: COLORS.ink, after: 0.2 });
  para('Complete Curriculum', { size: 18, color: COLORS.muted, after: 1.2 });
  para(`${stats.chapters} chapters · ${stats.units} units · ${stats.lessons} lessons · ${stats.exercises} exercises`, { style: 'bold', size: 12, color: COLORS.accent, after: 0.6 });
  para('From the Varṇamālā and first words to Pāṇini’s Aṣṭādhyāyī, Chandas, Vedic Sanskrit, Darśana, poetics, the sciences and the Dhātupāṭha.', { size: 11, color: COLORS.body, after: 2.2 });
  para(`Typeset from the SanskritamApp curriculum (commit ${source.commit}${source.date ? `, ${source.date.slice(0, 10)}` : ''}), the same data as the interactive book. Correct answers are marked ✓; emoji used as icons in the app are omitted here.`, { size: 9, color: COLORS.faint });

  // ── Contents ──
  runningHead = 'Contents';
  doc.addPage();
  index.contentsPage = pageNumber;
  para('Contents', { style: 'bold', size: 20, color: COLORS.ink, after: 0.6 });
  const numberWidth = 34;
  const tocLine = (text, page, { style, size, color, indent, before = 0, goTo }) => {
    if (before) doc.moveDown(before);
    ensureSpace(size * 3.4); // room for an entry that wraps onto a second line
    const y = doc.y;
    const startPage = pageNumber;
    const x0 = left + indent;
    const width = contentWidth() - indent - numberWidth - 8;
    const runs = runsOf(clean(text), style);
    doc.x = x0;
    runs.forEach((run, i) => {
      doc.font(run.font).fontSize(size).fillColor(color);
      doc.text(run.text, { width, continued: i < runs.length - 1, lineGap: 1.2, goTo });
    });
    if (pageNumber === startPage) {
      lineAt(page, left + contentWidth() - numberWidth, y, { style, size, color, align: 'right', width: numberWidth });
    }
    doc.x = left;
  };
  for (const ch of chapters) {
    tocLine(`Chapter ${ch.number} · ${ch.title} / ${ch.sanskritTitle}`, pageOf('chapters', ch.number), { style: 'bold', size: 10.5, color: COLORS.ink, indent: 0, before: 0.45, goTo: `ch-${ch.number}` });
    for (const u of ch.units) {
      tocLine(`Unit ${u.number} · ${u.title}`, pageOf('units', u.number), { style: 'regular', size: 9.2, color: COLORS.body, indent: 14, goTo: `unit-${u.number}` });
      for (const l of u.lessons) {
        tocLine(`${l.number}  ${l.title}`, pageOf('lessons', l.number), { style: 'regular', size: 8.2, color: COLORS.faint, indent: 30, goTo: `lesson-${l.number}` });
      }
    }
  }

  // ── Exercises ──
  const label = (text, color = COLORS.label) => para(text, { style: 'bold', size: 7.8, color, after: 0.15 });
  const field = (name, value, opts = {}) => para(`${name}: ${value}`, { after: 0.15, ...opts });
  const multiline = (text, opts) => {
    for (const line of String(text ?? '').split('\n')) {
      if (line.trim()) para(line, { after: 0, ...opts });
      else doc.moveDown(0.25);
    }
    doc.moveDown(0.25);
  };
  const options = (ex) => {
    (ex.options ?? []).forEach((opt, i) => {
      const correct = i === ex.correctIndex;
      para(`${String.fromCharCode(65 + i)}. ${opt}${correct ? '  ✓' : ''}`, {
        style: correct ? 'bold' : 'regular', color: correct ? COLORS.correct : COLORS.body, indent: 10, after: 0.05,
      });
    });
    doc.moveDown(0.2);
  };

  function exercise(ex) {
    ensureSpace(64);
    rule();
    label(ex.title);
    switch (ex.type) {
      case 'meditation':
        para(ex.sanskritPrompt, { style: 'bold', size: 10.5, color: COLORS.ink, after: 0.1 });
        para(`Duration: ${ex.durationSeconds} seconds`, { size: 8.5, color: COLORS.faint, after: 0.15 });
        para(ex.hindiPrompt);
        para(ex.englishPrompt, { color: COLORS.muted });
        break;
      case 'letter_card':
        para(`${ex.letter}   ${ex.transliteration} · ${ex.pronunciationGuide} · ${ex.hindiExample}`, { style: 'bold', size: 15, color: COLORS.ink, after: 0.2 });
        field('Meaning', ex.meaning, { style: 'bold' });
        para(ex.lore, { style: 'italic', color: COLORS.muted });
        field('Deity (traditional association)', ex.deity, { style: 'bold' });
        para(ex.deityLore, { color: COLORS.muted });
        field('Articulation', ex.articulationPoint, { style: 'bold' });
        para(ex.articulationDetail, { color: COLORS.muted });
        field('Example words', (ex.exampleWords ?? []).map((w) => `${w.sanskrit} (${w.translit}) — ${w.meaning}`).join(' · '));
        break;
      case 'info_card':
        para(ex.infoTitle, { style: 'bold', size: 10.5, color: COLORS.ink, after: 0.2 });
        for (const line of ex.infoLines ?? []) {
          if (SEPARATOR.test(line)) rule('#CBD5E1', 0.5);
          else para(line, { after: 0.05 });
        }
        doc.moveDown(0.2);
        break;
      case 'listening':
      case 'quiz':
      case 'memory':
        if (ex.preText) multiline(ex.preText, { size: 8.8, color: COLORS.muted });
        if (ex.audioPlayed) para(`♪ Listen: ${ex.audioPlayed}`, { size: 8.8, color: COLORS.accent, after: 0.15 });
        if (ex.memorizeItems?.length) {
          label(`MEMORIZE (${ex.memorizeSeconds} s)`, COLORS.memory);
          if (ex.memorizeTitle) para(ex.memorizeTitle, { style: 'bold', indent: 10, after: 0.1 });
          ex.memorizeItems.forEach((item, i) => {
            const marker = memorizeMarker(item, i, ex.memorizeOrdered);
            if (isIndentedItem(item)) para(item.trim(), { indent: 28, after: 0.02 });
            else para(marker ? `${marker} ${item}` : item, { indent: 10, after: 0.02 });
          });
          doc.moveDown(0.25);
        }
        if (ex.revealText) multiline(ex.revealText, { size: 9, color: COLORS.muted, indent: 10 });
        para(`Question: ${ex.question}`, { style: 'bold', color: COLORS.ink, after: 0.15 });
        options(ex);
        break;
      case 'match':
        para(`Prompt: ${ex.matchPrompt}`, { style: 'bold', color: COLORS.ink, after: 0.15 });
        for (const p of ex.pairs ?? []) para(`• ${p.left}  →  ${p.right}`, { indent: 10, after: 0.05 });
        doc.moveDown(0.2);
        break;
      case 'order':
        para(ex.orderPrompt, { style: 'bold', color: COLORS.ink, after: 0.15 });
        (ex.orderItems ?? []).forEach((item, i) => para(`${i + 1}. ${item}`, { indent: 10, after: 0.05 }));
        doc.moveDown(0.2);
        break;
      default:
        throw new Error(`Unknown exercise type ${ex.type} (${ex.id})`);
    }
  }

  // ── Chapters ──
  for (const ch of chapters) {
    const chUnits = ch.units;
    const chLessons = chUnits.flatMap((u) => u.lessons);
    runningHead = `Chapter ${ch.number} · ${ch.title} / ${ch.sanskritTitle}`;
    doc.addPage();
    index.chapters[ch.number] = pageNumber;
    doc.addNamedDestination(`ch-${ch.number}`);
    const chapterOutline = doc.outline.addItem(`Chapter ${ch.number} — ${ch.title} / ${ch.sanskritTitle}`);
    label(`CHAPTER ${ch.number} OF ${chapters.length}`, COLORS.accent);
    para(`${ch.title} / ${ch.sanskritTitle}`, { style: 'bold', size: 22, color: COLORS.ink, after: 0.2 });
    para(ch.subtitle, { size: 11, color: COLORS.muted, after: 0.3 });
    para(`Units ${chUnits.map((u) => u.number).join(', ')} · ${chLessons.length} lessons · ${chLessons.reduce((n, l) => n + l.exercises.length, 0)} exercises`, { size: 8.8, color: COLORS.faint, after: 0.8 });

    for (const u of chUnits) {
      ensureSpace(130);
      index.units[u.number] = pageNumber;
      doc.addNamedDestination(`unit-${u.number}`);
      const unitOutline = chapterOutline.addItem(`Unit ${u.number} — ${u.title}`);
      rule('#94A3B8', 0.9);
      label(`UNIT ${u.number}`, COLORS.accent);
      para(u.title, { style: 'bold', size: 14.5, color: COLORS.ink, after: 0.1 });
      para(u.subtitle, { style: 'italic', size: 10, color: COLORS.muted, after: 0.6 });

      for (const l of u.lessons) {
        ensureSpace(100);
        index.lessons[l.number] = pageNumber;
        doc.addNamedDestination(`lesson-${l.number}`);
        unitOutline.addItem(`Lesson ${l.number} — ${l.title}`);
        para(`Lesson ${l.number} — ${l.title}`, { style: 'bold', size: 12, color: COLORS.ink, after: 0.1 });
        para(l.subtitle, { size: 9.2, color: COLORS.faint, after: 0.45 });
        for (const ex of l.exercises) exercise(ex);
        doc.moveDown(0.5);
      }
    }
  }

  // ── Running heads and folios ──
  index.totalPages = pageNumber;
  const range = doc.bufferedPageRange();
  for (let i = range.start; i < range.start + range.count; i++) {
    const n = i - range.start + 1;
    if (n === 1) continue; // cover
    doc.switchToPage(i);
    const width = contentWidth();
    lineAt(heads[n] ?? '', left, 30, { size: 8, color: COLORS.faint, width });
    lineAt('Sanskritam — Complete Curriculum', left, 30, { size: 8, color: COLORS.faint, align: 'right', width });
    doc.moveTo(left, 44).lineTo(left + width, 44).lineWidth(0.5).strokeColor(COLORS.rule).stroke();
    lineAt(`Page ${n} of ${pageNumber}`, left, doc.page.height - 38, { size: 8, color: COLORS.faint, align: 'center', width });
  }
  if (doc.bufferedPageRange().count !== pageNumber) throw new Error('Decorating pages added pages');
  return { doc, index, missing, fallbackUse };
}

function render(doc) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
    doc.end();
  });
}

function writeIndex(index, source) {
  const body = [
    '// AUTO-GENERATED by scripts/updatePdfCurriculum.mjs — do not edit by hand.',
    `// Pages of Sanskritam-Curriculum.pdf (typeset from SanskritamApp@${source.commit}).`,
    '',
    'export interface PdfPageIndex {',
    '  totalPages: number;',
    '  contentsPage: number;',
    '  chapters: Record<number, number>;',
    '  units: Record<number, number>;',
    '  lessons: Record<string, number>;',
    '}',
    '',
    `export const PDF_PAGE_INDEX: PdfPageIndex = ${JSON.stringify(index, null, 2)};`,
    '',
  ].join('\n');
  fs.mkdirSync(path.dirname(INDEX_FILE), { recursive: true });
  fs.writeFileSync(INDEX_FILE, body);
}

async function main() {
  const data = loadGeneratedData();
  const first = typeset(data, null);
  await render(first.doc);
  const second = typeset(data, first.index);
  const bytes = await render(second.doc);
  if (JSON.stringify(first.index) !== JSON.stringify(second.index)) {
    throw new Error('Page numbers moved between the two layout passes');
  }

  const units = data.chapters.flatMap((c) => c.units);
  const lessons = units.flatMap((u) => u.lessons);
  const unindexed = [
    ...units.filter((u) => !second.index.units[u.number]).map((u) => `unit ${u.number}`),
    ...lessons.filter((l) => !second.index.lessons[l.number]).map((l) => `lesson ${l.number}`),
  ];
  if (unindexed.length) throw new Error(`Not placed in the PDF: ${unindexed.join(', ')}`);

  for (const file of OUTPUTS) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, bytes);
  }
  writeIndex(second.index, data.source);

  const stats = countBook(data.chapters);
  console.log(`Typeset ${stats.chapters} chapters, ${stats.units} units, ${stats.lessons} lessons, ${stats.exercises} exercises `
    + `→ ${second.index.totalPages} pages (${(bytes.length / 1024 / 1024).toFixed(2)} MB)`);
  console.log(`Wrote ${OUTPUTS.map((f) => path.relative(ROOT, f)).join(', ')} and ${path.relative(ROOT, INDEX_FILE)}`);
  if (second.fallbackUse.size) {
    const byFont = {};
    for (const [ch, font] of second.fallbackUse) (byFont[font] ??= []).push(ch);
    console.log('Signs set from fallback fonts:', Object.entries(byFont).map(([f, chs]) => `${f} ${chs.join('')}`).join(' · '));
  }
  if (second.missing.size) {
    console.warn('WARNING — no embedded font has these characters; they were left out:',
      [...second.missing].map(([ch, n]) => `${ch} U+${ch.codePointAt(0).toString(16).toUpperCase()} ×${n}`).join(', '));
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
