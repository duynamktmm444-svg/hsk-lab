import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  Clock3,
  Flame,
  History,
  Library,
  Target,
  Trash2,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import type { Attempt, LevelNumber } from '../types';
import { LEVELS, SKILL_LABELS, TEST_TYPE_MAP } from '../data/levels';
import { useAttempts } from '../context/AttemptsContext';
import { levelStats, overallStats } from '../lib/stats';
import { cx, formatDateTime, formatDurationVi, formatShortDate } from '../lib/utils';
import { Modal } from '../components/Modal';
import { TestTypeIcon } from '../components/TestTypeIcon';
import { ScoreRing } from '../components/ScoreRing';

const GRADE_COLORS: Record<Attempt['grade']['tone'], string> = {
  excellent: '#2E8060',
  good: '#3E9468',
  fair: '#C08A2E',
  pass: '#CE6A2C',
  fail: '#B5432F',
};

/* --------------------------------- CHART --------------------------------- */

function TrendChart({ attempts }: { attempts: Attempt[] }) {
  const points = useMemo(() => [...attempts].reverse().slice(-14), [attempts]);
  const width = 760;
  const height = 264;
  const pad = { left: 40, right: 24, top: 20, bottom: 40 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const xOf = (i: number) => (points.length === 1 ? pad.left + plotW / 2 : pad.left + (i / (points.length - 1)) * plotW);
  const yOf = (score: number) => pad.top + plotH - (Math.max(0, Math.min(100, score)) / 100) * plotH;

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i).toFixed(1)} ${yOf(p.score).toFixed(1)}`).join(' ');
  const areaPath =
    points.length > 0
      ? `${linePath} L ${xOf(points.length - 1).toFixed(1)} ${(pad.top + plotH).toFixed(1)} L ${xOf(0).toFixed(1)} ${(pad.top + plotH).toFixed(1)} Z`
      : '';
  const xLabelEvery = points.length > 8 ? 2 : 1;

  return (
    <div className="trend-chart">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Biểu đồ xu hướng điểm theo thời gian">
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--vermilion)" stopOpacity="0.24" />
            <stop offset="100%" stopColor="var(--vermilion)" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {[0, 20, 40, 60, 80, 100].map((tick) => (
          <g key={tick}>
            <line
              x1={pad.left}
              x2={width - pad.right}
              y1={yOf(tick)}
              y2={yOf(tick)}
              stroke={tick === 60 ? 'var(--jade)' : 'var(--border-soft)'}
              strokeDasharray={tick === 60 ? '5 5' : undefined}
              strokeWidth={tick === 60 ? 1.4 : 1}
            />
            <text x={pad.left - 10} y={yOf(tick) + 4} textAnchor="end" className="chart-axis-text">
              {tick}
            </text>
            {tick === 60 && (
              <text x={width - pad.right} y={yOf(tick) - 6} textAnchor="end" className="chart-pass-label">
                Ngưỡng đạt 60
              </text>
            )}
          </g>
        ))}
        {areaPath && <path d={areaPath} fill="url(#trendFill)" />}
        {linePath && <path d={linePath} fill="none" stroke="var(--vermilion)" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />}
        {points.map((p, i) => (
          <g key={p.id}>
            {i % xLabelEvery === 0 && (
              <text x={xOf(i)} y={height - 14} textAnchor="middle" className="chart-axis-text">
                {formatShortDate(p.submittedAt)}
              </text>
            )}
            <circle
              cx={xOf(i)}
              cy={yOf(p.score)}
              r={i === points.length - 1 ? 6 : 4.6}
              fill={p.passed ? 'var(--jade)' : 'var(--vermilion)'}
              stroke="#fffdf8"
              strokeWidth="2.2"
            >
              <title>
                {p.testTitle} — {p.score}/100 ({p.grade.label}) · {formatDateTime(p.submittedAt)}
              </title>
            </circle>
            {(i === points.length - 1 || p.score >= 90 || i === 0) && (
              <text x={xOf(i)} y={yOf(p.score) - 11} textAnchor="middle" className="chart-point-label">
                {p.score}
              </text>
            )}
          </g>
        ))}
      </svg>
      <div className="trend-legend">
        <span>
          <i className="legend-dot" style={{ background: 'var(--jade)' }} /> Đạt (≥ 60)
        </span>
        <span>
          <i className="legend-dot" style={{ background: 'var(--vermilion)' }} /> Chưa đạt (&lt; 60)
        </span>
        <span className="trend-legend-note">Hiển thị {points.length} lần làm gần nhất · di chuột lên điểm để xem chi tiết</span>
      </div>
    </div>
  );
}

/* ------------------------------- HISTORY PAGE ------------------------------ */

export function HistoryPage() {
  const { attempts, resetHistory } = useAttempts();
  const [levelFilter, setLevelFilter] = useState<'all' | LevelNumber>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const overall = overallStats(attempts);
  const touchedLevels = overall.levelsTouched;

  const sorted = useMemo(
    () => [...attempts].sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()),
    [attempts],
  );

  const filtered = levelFilter === 'all' ? sorted : sorted.filter((a) => a.level === levelFilter);

  const trendDelta = useMemo(() => {
    if (sorted.length < 2) return null;
    const chronological = [...sorted].reverse();
    return chronological[chronological.length - 1].score - chronological[0].score;
  }, [sorted]);

  const skillAverages = useMemo(() => {
    const map = new Map<string, { earned: number; max: number }>();
    sorted.forEach((attempt) => {
      attempt.categoryStats.forEach((stat) => {
        const entry = map.get(stat.key) ?? { earned: 0, max: 0 };
        entry.earned += stat.earned;
        entry.max += stat.max;
        map.set(stat.key, entry);
      });
    });
    return Array.from(map.entries()).map(([key, value]) => ({
      key,
      label: SKILL_LABELS[key] ?? key,
      percent: value.max > 0 ? Math.round((value.earned / value.max) * 100) : 0,
    }));
  }, [sorted]);

  if (attempts.length === 0) {
    return (
      <div className="history-page">
        <section className="page-hero page-hero-compact">
          <div className="page-hero-pattern" aria-hidden="true" />
          <div className="container">
            <nav className="breadcrumb breadcrumb-light" aria-label="Breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Lịch sử & tiến bộ</span>
            </nav>
            <span className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" /> Hồ sơ học tập
            </span>
            <h1>
              Lịch sử & <em>tiến bộ</em> của bạn.
            </h1>
            <p>
              Mọi bài làm được lưu tự động trên trình duyệt này. Hoàn thành bài đầu tiên để bắt đầu theo dõi hành trình của
              bạn.
            </p>
          </div>
        </section>
        <div className="container">
          <div className="empty-state history-empty">
            <span className="empty-icon">
              <BarChart3 size={28} aria-hidden="true" />
            </span>
            <h3>Chưa có bài làm nào được ghi lại</h3>
            <p>
              Hãy chọn một đề trong thư viện và hoàn thành bài làm đầu tiên. Sau khi nộp, điểm số, xếp loại và biểu đồ tiến bộ
              sẽ xuất hiện tại đây.
            </p>
            <div className="page-empty-actions">
              <Link to="/library" className="btn btn-primary btn-lg">
                <Library size={17} aria-hidden="true" />
                Chọn đề đầu tiên
              </Link>
              <Link to="/exam/hsk1-vocab" className="btn btn-ghost btn-lg">
                Thử HSK 1 · Từ vựng
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const strongest = [...skillAverages].sort((a, b) => b.percent - a.percent)[0];
  const weakest = [...skillAverages].sort((a, b) => a.percent - b.percent)[0];

  return (
    <div className="history-page">
      <section className="page-hero page-hero-compact">
        <div className="page-hero-pattern" aria-hidden="true" />
        <div className="container">
          <nav className="breadcrumb breadcrumb-light" aria-label="Breadcrumb">
            <Link to="/">Trang chủ</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Lịch sử & tiến bộ</span>
          </nav>
          <div className="page-hero-grid">
            <div>
              <span className="eyebrow eyebrow-light">
                <span className="eyebrow-dot" /> Hồ sơ học tập
              </span>
              <h1>
                Lịch sử & <em>tiến bộ</em> của bạn.
              </h1>
              <p>
                Theo dõi điểm số qua từng lần làm bài, nhận ra kỹ năng mạnh – yếu và chọn đúng đề cần luyện tiếp theo. Dữ liệu
                được lưu riêng trên trình duyệt của bạn.
              </p>
            </div>
            <div className="page-hero-facts">
              <div>
                <strong>{overall.attempts}</strong>
                <span>Lần làm bài</span>
              </div>
              <div>
                <strong>{overall.avgScore ?? '–'}</strong>
                <span>Điểm trung bình</span>
              </div>
              <div>
                <strong>{overall.bestScore ?? '–'}</strong>
                <span>Điểm cao nhất</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container history-body">
        {/* Overview cards */}
        <section className="overview-grid" aria-label="Tổng quan">
          <div className="overview-card">
            <span className="overview-icon overview-icon-vermilion">
              <History size={20} aria-hidden="true" />
            </span>
            <div>
              <span className="overview-label">Tổng số lần làm bài</span>
              <strong>{overall.attempts}</strong>
              <small>{overall.testsCompleted} đề khác nhau</small>
            </div>
          </div>
          <div className="overview-card">
            <span className="overview-icon overview-icon-jade">
              <Trophy size={20} aria-hidden="true" />
            </span>
            <div>
              <span className="overview-label">Điểm trung bình</span>
              <strong>{overall.avgScore ?? '–'}<small className="overview-unit">/100</small></strong>
              <small>
                Cao nhất {overall.bestScore ?? '–'} · {trendDelta === null ? 'chưa đủ dữ liệu xu hướng' : trendDelta >= 0 ? `tăng ${trendDelta} điểm so với lần đầu` : `giảm ${Math.abs(trendDelta)} điểm so với lần đầu`}
              </small>
            </div>
          </div>
          <div className="overview-card">
            <span className="overview-icon overview-icon-gold">
              <CheckCircle2 size={20} aria-hidden="true" />
            </span>
            <div>
              <span className="overview-label">Tỷ lệ đạt (≥ 60)</span>
              <strong>{overall.passRate ?? 0}<small className="overview-unit">%</small></strong>
              <small>
                {attempts.filter((a) => a.passed).length}/{attempts.length} bài đạt yêu cầu
              </small>
            </div>
          </div>
          <div className="overview-card">
            <span className="overview-icon overview-icon-blue">
              <Clock3 size={20} aria-hidden="true" />
            </span>
            <div>
              <span className="overview-label">Thời gian luyện tập</span>
              <strong>{overall.totalMinutes}<small className="overview-unit">phút</small></strong>
              <small>Trên {touchedLevels.length} cấp độ đã thử</small>
            </div>
          </div>
        </section>

        {/* Trend + skills */}
        <section className="trend-grid">
          <div className="panel-card trend-panel">
            <div className="panel-head">
              <div>
                <span className="card-eyebrow">Biểu đồ tiến bộ</span>
                <h2>Điểm số qua từng lần làm bài</h2>
              </div>
              <span className="panel-head-icon">
                <TrendingUp size={20} aria-hidden="true" />
              </span>
            </div>
            <TrendChart attempts={sorted} />
          </div>

          <div className="panel-card skill-panel">
            <div className="panel-head">
              <div>
                <span className="card-eyebrow">Năng lực tổng hợp</span>
                <h2>Điểm trung bình theo kỹ năng</h2>
              </div>
              <span className="panel-head-icon">
                <Target size={20} aria-hidden="true" />
              </span>
            </div>
            <div className="skill-avg-list">
              {skillAverages
                .sort((a, b) => b.percent - a.percent)
                .map((skill) => (
                  <div className="skill-avg-row" key={skill.key}>
                    <span className="skill-avg-label">{skill.label}</span>
                    <div className="stat-bar">
                      <span
                        style={{
                          width: `${skill.percent}%`,
                          background: skill.percent >= 80 ? 'var(--jade)' : skill.percent >= 60 ? 'var(--gold)' : 'var(--vermilion)',
                        }}
                      />
                    </div>
                    <span className="skill-avg-value">{skill.percent}%</span>
                  </div>
                ))}
            </div>
            {strongest && weakest && (
              <div className="skill-insight">
                <Award size={17} aria-hidden="true" />
                <p>
                  Kỹ năng mạnh nhất: <strong>{strongest.label}</strong> ({strongest.percent}%). Kỹ năng cần ưu tiên:{' '}
                  <strong>{weakest.label}</strong> ({weakest.percent}%).
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Level progress */}
        <section className="level-progress-section">
          <div className="panel-head">
            <div>
              <span className="card-eyebrow">Lộ trình 9 cấp độ</span>
              <h2>Tiến độ theo cấp độ</h2>
            </div>
          </div>
          <div className="level-progress-grid">
            {LEVELS.map((info) => {
              const stats = levelStats(attempts, info.level);
              return (
                <Link
                  key={info.level}
                  to={`/levels/${info.level}`}
                  className={cx('lp-card', stats.attemptCount === 0 && 'is-untouched')}
                  style={{ '--accent': info.accent } as React.CSSProperties}
                >
                  <div className="lp-head">
                    <span className="lp-code">{info.code}</span>
                    {stats.attemptCount > 0 ? (
                      <ScoreRing
                        value={stats.bestScore}
                        size={52}
                        stroke={5}
                        color={info.accent}
                        showValue={false}
                        trackColor="var(--border-soft)"
                      />
                    ) : (
                      <span className="lp-untouched-tag">Chưa làm</span>
                    )}
                  </div>
                  <strong className="lp-title">{info.title}</strong>
                  {stats.attemptCount > 0 ? (
                    <>
                      <div className="lp-bar">
                        <span style={{ width: `${Math.round((stats.testsCompleted / stats.testCount) * 100)}%` }} />
                      </div>
                      <span className="lp-meta">
                        {stats.testsCompleted}/{stats.testCount} dạng đề · TB {stats.avgScore} · Cao nhất {stats.bestScore}
                      </span>
                    </>
                  ) : (
                    <span className="lp-meta">6 dạng đề đang chờ bạn khám phá</span>
                  )}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Attempt list */}
        <section className="attempts-section">
          <div className="attempts-head">
            <div className="panel-head">
              <div>
                <span className="card-eyebrow">Nhật ký làm bài</span>
                <h2>Các lần làm gần đây</h2>
              </div>
            </div>
            <div className="attempts-tools">
              <div className="chip-row" role="group" aria-label="Lọc lịch sử theo cấp độ">
                <button
                  type="button"
                  className={cx('filter-chip filter-chip-sm', levelFilter === 'all' && 'is-active')}
                  onClick={() => setLevelFilter('all')}
                  aria-pressed={levelFilter === 'all'}
                >
                  Tất cả ({sorted.length})
                </button>
                {touchedLevels.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={cx('filter-chip filter-chip-sm', levelFilter === lvl && 'is-active')}
                    onClick={() => setLevelFilter(lvl)}
                    aria-pressed={levelFilter === lvl}
                  >
                    HSK {lvl} ({sorted.filter((a) => a.level === lvl).length})
                  </button>
                ))}
              </div>
              <button type="button" className="btn btn-ghost btn-sm btn-danger-ghost" onClick={() => setConfirmReset(true)}>
                <Trash2 size={15} aria-hidden="true" />
                Xóa lịch sử
              </button>
            </div>
          </div>

          <div className="attempt-list">
            {filtered.map((attempt, index) => {
              const meta = TEST_TYPE_MAP[attempt.testType];
              const color = GRADE_COLORS[attempt.grade.tone];
              return (
                <Link to={`/result/${attempt.id}`} key={attempt.id} className="attempt-row">
                  <span className={`type-icon type-icon-${attempt.testType}`}>
                    <TestTypeIcon type={attempt.testType} size={20} />
                  </span>
                  <div className="attempt-main">
                    <strong>
                      {attempt.testTitle}
                      {index === 0 && levelFilter === 'all' && <span className="pill pill-accent attempt-latest">Mới nhất</span>}
                    </strong>
                    <span className="attempt-sub">
                      {formatDateTime(attempt.submittedAt)} · {formatDurationVi(attempt.timeSpentSec)} · {meta.name}
                    </span>
                  </div>
                  <div className="attempt-tags">
                    <span className={`pill ${attempt.passed ? 'pill-jade' : 'pill-vermilion'}`}>
                      {attempt.passed ? 'Đạt' : 'Chưa đạt'}
                    </span>
                    <span className="pill pill-soft">{attempt.grade.label}</span>
                  </div>
                  <div className="attempt-score" style={{ color }}>
                    <strong>{attempt.score}</strong>
                    <small>/100</small>
                  </div>
                  <span className="attempt-go" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </Link>
              );
            })}
          </div>
          {filtered.length === 0 && (
            <div className="empty-state empty-state-sm">
              <h3>Chưa có bài làm nào ở cấp độ này</h3>
              <button type="button" className="btn btn-primary" onClick={() => setLevelFilter('all')}>
                Xem tất cả
              </button>
            </div>
          )}
          <p className="history-privacy">
            <Flame size={15} aria-hidden="true" />
            Lịch sử chỉ lưu trên trình duyệt hiện tại (tối đa 80 bài gần nhất). Xóa dữ liệu trình duyệt sẽ xóa cả lịch sử này.
          </p>
        </section>
      </div>

      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Xóa toàn bộ lịch sử?"
        tone="danger"
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmReset(false)}>
              Giữ lại
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                resetHistory();
                setConfirmReset(false);
                setLevelFilter('all');
              }}
            >
              <Trash2 size={16} aria-hidden="true" />
              Xóa vĩnh viễn
            </button>
          </>
        }
      >
        <p className="modal-lead">
          Toàn bộ <strong>{attempts.length}</strong> bài làm đã lưu trên trình duyệt này sẽ bị xóa vĩnh viễn. Hành động này
          không thể hoàn tác.
        </p>
        <p className="modal-muted">Các đề và câu hỏi trong thư viện không bị ảnh hưởng — bạn vẫn có thể làm lại bất cứ lúc nào.</p>
      </Modal>
    </div>
  );
}
