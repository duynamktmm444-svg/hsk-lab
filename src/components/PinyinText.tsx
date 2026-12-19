import { useMemo, Fragment } from 'react';
import { pinyin } from 'pinyin-pro';

interface PinyinChar {
  origin: string;
  pinyin: string;
  isZh: boolean;
}

interface PinyinTextProps {
  text: string;
  className?: string;
}

/** Renders Chinese text with ruby pinyin annotations. Non-Chinese characters stay inline. */
export function PinyinText({ text, className }: PinyinTextProps) {
  const chars = useMemo(() => {
    try {
      return pinyin(text, { toneType: 'symbol', type: 'all' }) as unknown as PinyinChar[];
    } catch {
      return [] as PinyinChar[];
    }
  }, [text]);

  if (chars.length === 0) return <span className={className}>{text}</span>;

  return (
    <span className={className ? `pinyin-text ${className}` : 'pinyin-text'}>
      {chars.map((char, index) => {
        if (char.origin === '\n') return <br key={index} />;
        if (char.isZh && char.pinyin) {
          return (
            <ruby key={index}>
              {char.origin}
              <rt>{char.pinyin}</rt>
            </ruby>
          );
        }
        return <Fragment key={index}>{char.origin}</Fragment>;
      })}
    </span>
  );
}
