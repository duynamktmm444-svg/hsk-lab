import type { LevelNumber, MatchRule, OpenRubric, PatternRule, Question, SkillGroup } from '../../types';

export interface RawSingle {
  type?: 'single';
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
  hint?: string;
}

export interface RawFill {
  type: 'fill';
  prompt: string;
  accepted: string[];
  placeholder?: string;
  explanation: string;
  hint?: string;
}

export interface RawOrder {
  type: 'order';
  prompt: string;
  tokens: string[];
  explanation: string;
  hint?: string;
}

export type RawGrammar = RawSingle | RawFill | RawOrder;

export interface RawListening {
  audioText: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface RawReadQuestion {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface RawReadingSet {
  title?: string;
  passage: string;
  questions: RawReadQuestion[];
}

export interface RawTranslation {
  type: 'translation';
  prompt: string;
  keywords: MatchRule[];
  patterns?: PatternRule[];
  minChars: number;
  idealChars: number;
  sampleAnswer: string;
  explanation: string;
  hint?: string;
}

export interface RawEssay {
  type: 'writing';
  prompt: string;
  keywords: MatchRule[];
  patterns?: PatternRule[];
  connectors?: string[];
  minChars: number;
  idealChars: number;
  minSentences: number;
  sampleAnswer: string;
  explanation: string;
  hint?: string;
}

export type RawWriting = RawOrder | RawTranslation | RawEssay;

export interface RawLevelContent {
  vocab: RawSingle[];
  grammar: RawGrammar[];
  listening: RawListening[];
  reading: RawReadingSet[];
  writing: RawWriting[];
}

export const s = (
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
  hint?: string,
): RawSingle => ({ type: 'single', prompt, options, answer, explanation, hint });

export const fill = (
  prompt: string,
  accepted: string[],
  explanation: string,
  hint?: string,
): RawFill => ({ type: 'fill', prompt, accepted, placeholder: 'Nhập chữ Hán…', explanation, hint });

export const order = (
  prompt: string,
  tokens: string[],
  explanation: string,
  hint?: string,
): RawOrder => ({ type: 'order', prompt, tokens, explanation, hint });

export const listen = (
  audioText: string,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
): RawListening => ({ audioText, prompt, options, answer, explanation });

export const readSet = (
  title: string,
  passage: string,
  questions: RawReadQuestion[],
): RawReadingSet => ({ title, passage, questions });

export const translation = (item: Omit<RawTranslation, 'type'>): RawTranslation => ({
  type: 'translation',
  ...item,
});

export const essay = (item: Omit<RawEssay, 'type'>): RawEssay => ({
  type: 'writing',
  ...item,
});

function makeRubric(item: RawTranslation | RawEssay): OpenRubric {
  if (item.type === 'translation') {
    return {
      kind: 'translation',
      minChars: item.minChars,
      idealChars: item.idealChars,
      keywords: item.keywords,
      patterns: item.patterns,
    };
  }
  return {
    kind: 'writing',
    minChars: item.minChars,
    idealChars: item.idealChars,
    keywords: item.keywords,
    patterns: item.patterns,
    connectors: item.connectors,
    minSentences: item.minSentences,
  };
}

export function buildLevelQuestions(level: LevelNumber, content: RawLevelContent): Question[] {
  const out: Question[] = [];

  const pushSingle = (raw: RawSingle, id: string, group: SkillGroup, points = 5) => {
    out.push({
      id,
      level,
      group,
      type: 'single',
      points,
      prompt: raw.prompt,
      hint: raw.hint,
      options: raw.options,
      answer: raw.answer,
      explanation: raw.explanation,
    });
  };

  content.vocab.forEach((raw, i) => pushSingle(raw, `h${level}-v${i + 1}`, 'vocab'));

  let gIndex = 0;
  content.grammar.forEach((raw) => {
    gIndex += 1;
    const id = `h${level}-g${gIndex}`;
    if (raw.type === 'fill') {
      out.push({
        id,
        level,
        group: 'grammar',
        type: 'fill',
        points: 5,
        prompt: raw.prompt,
        hint: raw.hint,
        accepted: raw.accepted,
        placeholder: raw.placeholder ?? 'Nhập chữ Hán…',
        explanation: raw.explanation,
      });
    } else if (raw.type === 'order') {
      out.push({
        id,
        level,
        group: 'grammar',
        type: 'order',
        points: 10,
        prompt: raw.prompt,
        hint: raw.hint,
        tokens: raw.tokens,
        explanation: raw.explanation,
      });
    } else {
      pushSingle(raw, id, 'grammar');
    }
  });

  content.listening.forEach((raw, i) => {
    out.push({
      id: `h${level}-l${i + 1}`,
      level,
      group: 'listening',
      type: 'single',
      points: 5,
      prompt: raw.prompt,
      audioText: raw.audioText,
      options: raw.options,
      answer: raw.answer,
      explanation: raw.explanation,
    });
  });

  let rIndex = 0;
  content.reading.forEach((set) => {
    set.questions.forEach((q) => {
      rIndex += 1;
      out.push({
        id: `h${level}-r${rIndex}`,
        level,
        group: 'reading',
        type: 'single',
        points: 5,
        prompt: q.prompt,
        passageTitle: set.title,
        passage: set.passage,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
      });
    });
  });

  let wIndex = 0;
  content.writing.forEach((raw) => {
    wIndex += 1;
    const id = `h${level}-w${wIndex}`;
    if (raw.type === 'order') {
      out.push({
        id,
        level,
        group: 'writing',
        type: 'order',
        points: 10,
        prompt: raw.prompt,
        hint: raw.hint,
        tokens: raw.tokens,
        explanation: raw.explanation,
      });
    } else if (raw.type === 'translation') {
      out.push({
        id,
        level,
        group: 'writing',
        type: 'translation',
        points: 30,
        prompt: raw.prompt,
        hint: raw.hint,
        rubric: makeRubric(raw),
        sampleAnswer: raw.sampleAnswer,
        explanation: raw.explanation,
      });
    } else {
      out.push({
        id,
        level,
        group: 'writing',
        type: 'writing',
        points: level <= 3 ? 40 : 50,
        prompt: raw.prompt,
        hint: raw.hint,
        rubric: makeRubric(raw),
        sampleAnswer: raw.sampleAnswer,
        explanation: raw.explanation,
      });
    }
  });

  return out;
}
