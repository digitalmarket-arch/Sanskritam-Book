// Tests for choosing the browser voice that reads Sanskrit aloud.
// Run with `npm test` (node:test; Node strips the TypeScript types itself).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickIndicVoice } from './speechVoice.ts';

const voice = (name: string, lang: string, localService: boolean) => ({ name, lang, localService });

test('pickIndicVoice: a voice on this device comes before an online one', () => {
  // Edge lists its online voices first; an online voice sends the text to the browser maker.
  const voices = [
    voice('Microsoft Swara Online (Natural) - Hindi (India)', 'hi-IN', false),
    voice('Microsoft Kalpana - Hindi (India)', 'hi-IN', true),
  ];
  assert.equal(pickIndicVoice(voices)?.name, 'Microsoft Kalpana - Hindi (India)');
});

test('pickIndicVoice: with only online Indic voices, the first one is used', () => {
  const voices = [voice('Google US English', 'en-US', false), voice('Google हिन्दी', 'hi-IN', false)];
  assert.equal(pickIndicVoice(voices)?.name, 'Google हिन्दी');
});

test('pickIndicVoice: Sanskrit, Hindi and Marathi voices count; others do not', () => {
  assert.equal(pickIndicVoice([voice('Lekha', 'hi-IN', true)])?.name, 'Lekha');
  assert.equal(pickIndicVoice([voice('Marathi', 'mr-IN', true)])?.name, 'Marathi');
  assert.equal(pickIndicVoice([voice('Sanskrit', 'sa-IN', true)])?.name, 'Sanskrit');
  assert.equal(pickIndicVoice([voice('Samantha', 'en-US', true), voice('Thomas', 'fr-FR', true)]), undefined);
  assert.equal(pickIndicVoice([]), undefined);
});
