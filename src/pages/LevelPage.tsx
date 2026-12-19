import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Compass,
  FileText,
  GraduationCap,
  Lightbulb,
  ListChecks,
  Trophy,
} from 'lucide-react';
import { LEVELS } from '../data/levels';
import { TESTS_BY_LEVEL } from '../data/tests';
import { useAttempts } from '../context/AttemptsContext';
import { levelStats, testStats } from '../lib/stats';
import { ScoreRing } from '../components/ScoreRing';
import { TestCard } from '../components/TestCard';
import { TestTypeIcon } from '../components/TestTypeIcon';
import type { LevelNumber } from '../types';

export function LevelPage() {
  const { level } = useParams();
  const { attempts } = useAttempts();
  const levelNumber = Number(level);
  const info = LEVELS.find((l) => l.level === levelNumber);

  if (!info) {
    return (
      <div className="container page-empty">
        <span className="eyebrow">Không tìm thấy cấp độ</span>
        <h1 className="page-title">Cấp độ này không tồn tại</h1>
        <p className="page-sub">HSK Lab hiện có lộ trình từ HSK 1 đến HSK 9.</p>
        <Link to="/library" className="btn btn-primary">
          Xem thư viện đề
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const lvl = info.level as LevelNumber;
  const tests = TESTS_BY_LEVEL[lvl];
  const practiceTests = tests.filter((t) => t.type !== 'mock');
  const mockTest = tests.find((t) => t.type === 'mock');
  const stats = levelStats(attempts, lvl);
  const prev = LEVELS.find((l) => l.level === lvl - 1);
  const next = LEVELS.find((l) => l.level === lvl + 1);
  const baseExamDuration = practiceTests.reduce((sum, t) => sum + t.durationMin, 0);

  return (
    <div className="level-page" style={{ '--accent': info.accent } as React.CSSProperties}>
      <section className="level-hero">
        <div className="level-hero-pattern" aria-hidden="true">
          {info.level}
        </div>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Trang chủ</Link>
            <span aria-hidden="true">/</span>
            <Link to="/library">Thư viện đề</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{info.code}</span>
          </nav>
          <div className="level-hero-grid">
            <div className="level-hero-copy">
              <span className="eyebrow eyebrow-on-accent">
                <span className="eyebrow-dot" />
                {info.stage} · CEFR {info.cefr} (tham khảo)
              </span>
              <div className="level-hero-code">
                <span>HSK</span>
                <strong>{info.level}</strong>
              </div>
              <h1>{info.title}</h1>
              <p className="level-hero-desc">{info.description}</p>
              <div className="level-hero-facts">
                <div className="level-fact">
                  <BookOpen size={18} aria-hidden="true" />
                  <div>
                    <strong>{info.vocab}</strong>
                    <span>{info.vocabNote}</span>
                  </div>
                </div>
                <div className="level-fact">
                  <FileText size={18} aria-hidden="true" />
                  <div>
                    <strong>6 dạng đề</strong>
                    <span>{tests.length} đề luyện tập</span>
                  </div>
                </div>
                <div className="level-fact">
                  <Clock3 size={18} aria-hidden="true" />
                  <div>
                    <strong>{baseExamDuration + (mockTest?.durationMin ?? 0)} phút</strong>
                    <span>trọn bộ luyện tập</span>
                  </div>
                </div>
              </div>
            </div>

            <aside className="level-progress-card">
              <div className="level-progress-head">
                <div>
                  <span className="card-eyebrow">Tiến độ của bạn</span>
                  <h2>{stats.attemptCount > 0 ? 'Hành trình tại cấp độ này' : 'Sẵn sàng bắt đầu?'}</h2>
                </div>
                <ScoreRing
                  value={stats.bestScore}
                  size={96}
                  stroke={8}
                  color={info.accent}
                  label={stats.bestScore === null ? 'Chưa thi' : 'Cao nhất'}
                />
              </div>
              <div className="level-progress-stats">
                <div>
                  <strong>{stats.testsCompleted}</strong>
                  <span>dạng đề đã thử</span>
                </div>
                <div>
                  <strong>{stats.attemptCount}</strong>
                  <span>lần làm bài</span>
                </div>
                <div>
                  <strong>{stats.avgScore ?? '–'}</strong>
                  <span>điểm trung bình</span>
                </div>
              </div>
              <div className="level-progress-bar" aria-hidden="true">
                <span style={{ width: `${(stats.testsCompleted / stats.testCount) * 100}%` }} />
              </div>
              {stats.attemptCount > 0 ? (
                <Link to="/history" className="text-link">
                  Xem lịch sử & biểu đồ tiến bộ
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              ) : (
                <p className="level-progress-note">Bắt đầu với dạng bài bạn thấy tự tin nhất, sau đó thử đề tổng hợp.</p>
              )}
            </aside>
          </div>
        </div>
      </section>

      <section className="section level-tests-section">
        <div className="container">
          <div className="level-focus-grid">
            <div className="level-focus-card">
              <div className="card-heading">
                <span className="card-heading-icon">
                  <Compass size={19} aria-hidden="true" />
                </span>
                <div>
                  <span className="card-eyebrow">Trọng tâm cấp độ</span>
                  <h2>Những gì bạn sẽ được kiểm tra</h2>
                </div>
              </div>
              <ul className="focus-list">
                {info.focusPoints.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="level-tip-card">
              <div className="card-heading">
                <span className="card-heading-icon card-heading-icon-gold">
                  <Lightbulb size={19} aria-hidden="true" />
                </span>
                <div>
                  <span className="card-eyebrow">Mẹo học tập</span>
                  <h2>Lời khuyên cho {info.code}</h2>
                </div>
              </div>
              <p className="level-tip-text">“{info.tip}”</p>
              <Link to="/library" className="text-link">
                Khám phá tất cả dạng đề
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="section-head section-head-tight">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Luyện theo từng kỹ năng
              </span>
              <h2 className="section-title section-title-md">
                5 dạng đề <em>luyện tập</em>
              </h2>
            </div>
            <p className="section-head-note">
              <ListChecks size={17} aria-hidden="true" />
              Làm từng dạng để xây nền tảng vững chắc. Mỗi đề có hướng dẫn, đồng hồ và chấm điểm riêng.
            </p>
          </div>

          <div className="test-grid">
            {practiceTests.map((test) => {
              const stat = testStats(attempts, test.id);
              return <TestCard key={test.id} test={test} attemptCount={stat.count} bestScore={stat.best} />;
            })}
          </div>

          {mockTest && (
            <>
              <div className="section-head section-head-tight mock-heading">
                <div>
                  <span className="eyebrow">
                    <span className="eyebrow-dot" />
                    Kiểm tra tổng lực
                  </span>
                  <h2 className="section-title section-title-md">
                    Đề <em>thi thử tổng hợp</em>
                  </h2>
                </div>
                <p className="section-head-note">
                  <GraduationCap size={17} aria-hidden="true" />
                  Mô phỏng một kỳ thi thu nhỏ: đủ 5 kỹ năng, 20 câu, giới hạn thời gian {mockTest.durationMin} phút.
                </p>
              </div>
              <div className="mock-wrap">
                <div className="mock-side">
                  <div className="mock-side-icon">
                    <TestTypeIcon type="mock" size={26} />
                  </div>
                  <span className="card-eyebrow">Đề tổng hợp</span>
                  <h3>
                    {info.code} <em>Mock Test</em>
                  </h3>
                  <p>
                    5 từ vựng · 5 ngữ pháp · 4 nghe hiểu · 4 đọc hiểu · 1 sắp xếp câu · 1 dịch Việt – Trung. Điểm đạt tối
                    thiểu 60/100.
                  </p>
                  <div className="mock-side-stats">
                    <span>
                      <FileText size={15} aria-hidden="true" /> 20 câu hỏi
                    </span>
                    <span>
                      <Clock3 size={15} aria-hidden="true" /> {mockTest.durationMin} phút
                    </span>
                    <span>
                      <Trophy size={15} aria-hidden="true" /> Chấm & đánh giá toàn diện
                    </span>
                  </div>
                  <Link to={`/exam/${mockTest.id}`} className="btn btn-accent btn-lg mock-side-btn">
                    Vào thi thử {info.code}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  {testStats(attempts, mockTest.id).count > 0 && (
                    <span className="mock-best">
                      Điểm cao nhất của bạn: <strong>{testStats(attempts, mockTest.id).best}/100</strong>
                    </span>
                  )}
                </div>
                <div className="mock-preview">
                  <TestCard
                    test={mockTest}
                    attemptCount={testStats(attempts, mockTest.id).count}
                    bestScore={testStats(attempts, mockTest.id).best}
                  />
                </div>
              </div>
            </>
          )}

          <nav className="level-pager" aria-label="Chuyển cấp độ">
            {prev ? (
              <Link to={`/levels/${prev.level}`} className="pager-card pager-prev">
                <ArrowLeft size={18} aria-hidden="true" />
                <div>
                  <span>Cấp độ trước</span>
                  <strong>
                    {prev.code} · {prev.title}
                  </strong>
                </div>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={`/levels/${next.level}`} className="pager-card pager-next">
                <div>
                  <span>Cấp độ tiếp theo</span>
                  <strong>
                    {next.code} · {next.title}
                  </strong>
                </div>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ) : (
              <Link to="/library" className="pager-card pager-next">
                <div>
                  <span>Khám phá thêm</span>
                  <strong>Toàn bộ thư viện đề thi</strong>
                </div>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
          </nav>
        </div>
      </section>
    </div>
  );
}
