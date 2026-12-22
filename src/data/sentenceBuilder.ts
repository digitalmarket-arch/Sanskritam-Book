// The sentence builder of the Paradigms page: subject (1st case) + object (2nd case) + a verb
// that agrees with the subject, as Lesson 12.7 teaches.

export type PersonNumber = '3sg' | '1sg' | '2sg' | '3pl';

export interface Subject {
  sanskrit: string;
  label: string;
  english: string;
  person: PersonNumber;
}

export interface SentenceObject {
  sanskrit: string;
  label: string;
  english: string;
}

export interface SentenceVerb {
  label: string;
  /** [he/she …, I/you/they …] */
  english: [string, string];
  forms: Record<PersonNumber, string>;
}

export interface ComposedSentence {
  /** Word by word, with anusvāra for a final म्. */
  sentence: string;
  /** The same with visarga sandhi, when it changes anything. */
  joined: string | null;
  english: string;
}

export const SUBJECTS: Subject[] = [
  { sanskrit: 'रामः', label: 'रामः (Rāma · 3rd Sg)', english: 'Rāma', person: '3sg' },
  { sanskrit: 'सीता', label: 'सीता (Sītā · 3rd Sg)', english: 'Sītā', person: '3sg' },
  { sanskrit: 'अहम्', label: 'अहम् (I · 1st Sg)', english: 'I', person: '1sg' },
  { sanskrit: 'त्वम्', label: 'त्वम् (You · 2nd Sg)', english: 'You', person: '2sg' },
  { sanskrit: 'छात्राः', label: 'छात्राः (Students · 3rd Pl)', english: 'The students', person: '3pl' },
];

export const OBJECTS: SentenceObject[] = [
  { sanskrit: 'पुस्तकम्', label: 'पुस्तकम् (a book · 2nd case)', english: 'a book' },
  { sanskrit: 'ग्रामम्', label: 'ग्रामम् (the village · 2nd case)', english: 'the village' },
  { sanskrit: 'वेदम्', label: 'वेदम् (the Veda · 2nd case)', english: 'the Veda' },
  { sanskrit: 'फलम्', label: 'फलम् (a fruit · 2nd case)', english: 'a fruit' },
];

export const VERBS: SentenceVerb[] = [
  { label: '√पठ् (reads)', english: ['reads', 'read'], forms: { '3sg': 'पठति', '1sg': 'पठामि', '2sg': 'पठसि', '3pl': 'पठन्ति' } },
  { label: '√गम् (goes to)', english: ['goes to', 'go to'], forms: { '3sg': 'गच्छति', '1sg': 'गच्छामि', '2sg': 'गच्छसि', '3pl': 'गच्छन्ति' } },
  { label: '√दृश्/पश्य (sees)', english: ['sees', 'see'], forms: { '3sg': 'पश्यति', '1sg': 'पश्यामि', '2sg': 'पश्यसि', '3pl': 'पश्यन्ति' } },
  { label: '√खाद् (eats)', english: ['eats', 'eat'], forms: { '3sg': 'खादति', '1sg': 'खादामि', '2sg': 'खादसि', '3pl': 'खादन्ति' } },
];

/** म् at the end of a word becomes anusvāra before a consonant (8.3.23); every next word here starts with one. */
const withAnusvara = (word: string) => word.replace(/म्$/u, 'ं');

/** Voiced consonants, before which a visarga changes. */
const VOICED = /^[गघङजझञडढणदधनबभमयरलवह]/u;

/** अः → ओ (6.1.114 with 6.1.87) and आः → आ (8.3.17, 8.3.22) before a voiced consonant. */
const joinVisarga = (word: string, next: string) => {
  if (!word.endsWith('ः') || !VOICED.test(next)) return word;
  return word.endsWith('ाः') ? word.slice(0, -1) : `${word.slice(0, -1)}ो`;
};

export function composeSentence(subject: Subject, object: SentenceObject, verb: SentenceVerb): ComposedSentence {
  const first = withAnusvara(subject.sanskrit);
  const rest = `${withAnusvara(object.sanskrit)} ${verb.forms[subject.person]}।`;
  const joinedFirst = joinVisarga(first, object.sanskrit);
  return {
    sentence: `${first} ${rest}`,
    joined: joinedFirst === first ? null : `${joinedFirst} ${rest}`,
    english: `${subject.english} ${verb.english[subject.person === '3sg' ? 0 : 1]} ${object.english}.`,
  };
}
