import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { LevelInfo } from '../types';
import { ScoreRing } from './ScoreRing';

interface LevelCardProps {
  info: LevelInfo;
  attemptCount: number;
  bestScore: number | null;
  testsCompleted: number;
  testCount: number;
}

export function LevelCard({ info, attemptCount, bestScore, testsCompleted, testCount }: LevelCardProps) {
  return (
    <Link
      to={`/levels/${info.level}`}
      className="level-card"
      style={{ '--accent': info.accent } as React.CSSProperties}
      aria-label={`Khám phá ${info.code}: ${info.title}`}
    >
      <div className="level-card-head">
        <div>
          <span className="level-stage">{info.stage}</span>
          <div className="level-code">
            <span className="level-code-prefix">HSK</span>
            <span className="level-code-number">{info.level}</span>
          </div>
        </div>
        <ScoreRing value={bestScore} size={72} stroke={6} color={info.accent} showValue label={bestScore === null ? 'Chưa thi' : 'Cao nhất'} />
      </div>
      <h3 className="level-card-title">{info.title}</h3>
      <p className="level-card-desc">{info.description}</p>
      <div className="level-card-meta">
        <span>
          <strong>{info.vocab}</strong> {info.vocabNote}
        </span>
        <span className="dot-sep">·</span>
        <span>CEFR {info.cefr}</span>
      </div>
      <div className="level-card-foot">
        {attemptCount > 0 ? (
          <span className="level-done">
            <CheckCircle2 size={15} aria-hidden="true" />
            {testsCompleted}/{testCount} dạng đề đã thử
          </span>
        ) : (
          <span className="level-new">6 dạng đề đang chờ bạn</span>
        )}
        <span className="level-arrow">
          <ArrowUpRight size={17} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
