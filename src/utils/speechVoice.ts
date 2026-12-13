/** The parts of a browser voice (SpeechSynthesisVoice) that choosing one needs. */
export interface VoiceInfo {
  name: string;
  lang: string;
  localService: boolean;
}

const isIndic = (voice: VoiceInfo) => {
  const lang = voice.lang.toLowerCase();
  return lang.includes('sa') || lang.includes('hi') || lang.includes('mr');
};

/**
 * The voice to read Sanskrit with: a Sanskrit, Hindi or Marathi voice, preferring one that
 * runs on this device. An online voice (Chrome's "Google …" voices, Edge's "Online" voices)
 * sends the text to the browser maker to be spoken. Undefined when the browser has none.
 */
export const pickIndicVoice = <V extends VoiceInfo>(voices: readonly V[]): V | undefined =>
  voices.find((voice) => isIndic(voice) && voice.localService) ?? voices.find(isIndic);
