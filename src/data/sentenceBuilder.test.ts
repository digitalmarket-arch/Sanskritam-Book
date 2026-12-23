import { test } from 'node:test';
import assert from 'node:assert/strict';
import { OBJECTS, SUBJECTS, VERBS, composeSentence } from './sentenceBuilder.ts';

const compose = (subject: string, object: string, verb: string) => {
  const s = SUBJECTS.find((x) => x.sanskrit === subject);
  const o = OBJECTS.find((x) => x.sanskrit === object);
  const v = VERBS.find((x) => x.forms['3sg'] === verb);
  assert.ok(s && o && v, `${subject} ${object} ${verb}`);
  return composeSentence(s, o, v);
};

test('the examples of Lesson 12.7 come out as the lesson gives them', () => {
  assert.equal(compose('रामः', 'पुस्तकम्', 'पठति').sentence, 'रामः पुस्तकं पठति।');
  assert.equal(compose('अहम्', 'ग्रामम्', 'गच्छति').sentence, 'अहं ग्रामं गच्छामि।');
});

test('the verb agrees with its subject, and the English says what the Sanskrit says', () => {
  assert.deepEqual(compose('त्वम्', 'फलम्', 'खादति'), { sentence: 'त्वं फलं खादसि।', joined: null, english: 'You eat a fruit.' });
  assert.equal(compose('सीता', 'वेदम्', 'पठति').english, 'Sītā reads the Veda.');
  assert.equal(compose('छात्राः', 'ग्रामम्', 'गच्छति').english, 'The students go to the village.');
  assert.equal(compose('अहम्', 'पुस्तकम्', 'पश्यति').english, 'I see a book.');
});

test('before a voiced consonant रामः becomes रामो and छात्राः becomes छात्रा (Lesson 11.3)', () => {
  assert.equal(compose('रामः', 'ग्रामम्', 'गच्छति').joined, 'रामो ग्रामं गच्छति।');
  assert.equal(compose('रामः', 'वेदम्', 'पठति').joined, 'रामो वेदं पठति।');
  assert.equal(compose('छात्राः', 'वेदम्', 'पठति').joined, 'छात्रा वेदं पठन्ति।');
  // प and फ are unvoiced: the visarga stays.
  assert.equal(compose('रामः', 'फलम्', 'खादति').joined, null);
  assert.equal(compose('छात्राः', 'पुस्तकम्', 'पठति').joined, null);
});
