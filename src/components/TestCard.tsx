import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, FileText, Trophy } from 'lucide-react';
import type { LevelInfo, TestDefinition } from '../types';
import { LEVEL_MAP, TEST_TYPE_MAP } from '../data/levels';
import { TestTypeIcon } from './TestTypeIcon';

interface TestCardProps {
  test: TestDefinition;
  attemptCount: number;
  bestScore: number | null;
  showLevel?: boolean;
}

export function TestCard({ test, attemptCount, bestScore, showLevel = false }: TestCardProps) {
  const typeMeta = TEST_TYPE_MAP[test.type];
  const levelInfo: LevelInfo = LEVEL_MAP[test.level];
  return (
    <Link
      to={`/exam/${test.id}`}
      className={`test-card test-card-${test.type} ${test.type === 'mock' ? 'test-card-featured' : ''}`}
      style={{ '--accent': levelInfo.accent } as React.CSSProperties}
    >
      <div className="test-card-top">
        <span className={`type-icon type-icon-${test.type}`}>
          <TestTypeIcon type={test.type} size={20} />
        </span>
        <div className="test-card-tags">
          <span className="pill pill-soft">{typeMeta.shortName}</span>
          {showLevel && <span className="pill pill-outline">{levelInfo.code}</span>}
        </div>
        {attemptCount > 0 && bestScore !== null && (
          <span className={`best-chip ${bestScore >= test.passScore ? 'is-pass' : 'is-fail'}`}>
            <Trophy size={13} aria-hidden="true" />
            {bestScore}
          </span>
        )}
      </div>
      <h3 className="test-card-title">{test.title}</h3>
      <p className="test-card-desc">{test.description}</p>
      <div className="test-card-meta">
        <span>
          <FileText size={15} aria-hidden="true" />
          {test.questions.length} câu
        </span>
        <span>
          <Clock3 size={15} aria-hidden="true" />
          {test.durationMin} phút
        </span>
        {attemptCount > 0 && <span className="meta-attempts">Đã làm {attemptCount} lần</span>}
      </div>
      <div className="test-card-foot">
        <span className="test-card-focus">{test.focus}</span>
        <span className="test-card-go">
          {test.type === 'mock' ? 'Vào thi thử' : 'Làm đề'}
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
