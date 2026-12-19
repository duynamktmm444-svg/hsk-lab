export interface SpeakOptions {
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (reason: 'unsupported' | 'no-voice' | 'error') => void;
}

let playbackToken = 0;
let activeUtterances: SpeechSynthesisUtterance[] = [];

function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

function waitForVoices(timeoutMs = 1500): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (!speechSupported()) {
      resolve([]);
      return;
    }
    const synth = window.speechSynthesis;
    const existing = synth.getVoices();
    if (existing.length > 0) {
      resolve(existing);
      return;
    }
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      synth.removeEventListener('voiceschanged', finish);
      resolve(synth.getVoices());
    };
    synth.addEventListener('voiceschanged', finish);
    window.setTimeout(finish, timeoutMs);
  });
}

function chineseVoices(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  return voices.filter((v) => /^zh([-_]|$)/i.test(v.lang) || /chinese|中文|普通话/i.test(v.name));
}

function pickVoice(voices: SpeechSynthesisVoice[], line: string): SpeechSynthesisVoice | undefined {
  const femaleHint = /^(女|甲|F|W)[：:]/;
  const maleHint = /^(男|乙|M)[：:]/;
  const femaleNames = /xiaoxiao|xiaoyi|huihui|yaoyao|tingting|meijia|hanhan|female|女/i;
  const maleNames = /yunxi|yunyang|yunjian|kangkang|zhiwei|male|男/i;
  if (femaleHint.test(line)) {
    return voices.find((v) => femaleNames.test(v.name)) ?? voices[0];
  }
  if (maleHint.test(line)) {
    return voices.find((v) => maleNames.test(v.name)) ?? voices[voices.length - 1] ?? voices[0];
  }
  return voices[0];
}

export async function speakChinese(text: string, options: SpeakOptions = {}): Promise<boolean> {
  if (!speechSupported()) {
    options.onError?.('unsupported');
    return false;
  }
  const synth = window.speechSynthesis;
  const token = ++playbackToken;
  synth.cancel();
  activeUtterances = [];

  const voices = await waitForVoices();
  if (token !== playbackToken) return false;

  const zhVoices = chineseVoices(voices);
  if (zhVoices.length === 0) {
    options.onError?.('no-voice');
    return false;
  }

  const lines = text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  let started = false;
  lines.forEach((line, index) => {
    const clean = line.replace(/^(男|女|甲|乙|A|B|M|F)[：:]\s*/i, '');
    if (!clean) return;
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = 'zh-CN';
    utterance.rate = options.rate ?? 0.9;
    utterance.pitch = /^(男|乙|M)[：:]/i.test(line) ? 0.9 : /^(女|甲|F|W)[：:]/i.test(line) ? 1.08 : 1;
    const voice = pickVoice(zhVoices, line);
    if (voice) utterance.voice = voice;
    utterance.onstart = () => {
      if (token !== playbackToken) return;
      if (!started) {
        started = true;
        options.onStart?.();
      }
    };
    utterance.onerror = (event) => {
      if (token !== playbackToken) return;
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      options.onError?.('error');
    };
    if (index === lines.length - 1) {
      utterance.onend = () => {
        if (token !== playbackToken) return;
        options.onEnd?.();
      };
    }
    activeUtterances.push(utterance);
    synth.speak(utterance);
  });

  if (activeUtterances.length === 0) {
    options.onError?.('error');
    return false;
  }
  return true;
}

export function stopSpeaking(): void {
  playbackToken += 1;
  activeUtterances = [];
  if (speechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export async function hasChineseVoice(): Promise<boolean> {
  if (!speechSupported()) return false;
  const voices = await waitForVoices(800);
  return chineseVoices(voices).length > 0;
}
