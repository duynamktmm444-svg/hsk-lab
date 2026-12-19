import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Compass,
  FileText,
  Info,
  Languages,
  Lightbulb,
  ListChecks,
  MinusCircle,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { CategoryStat, GradeInfo, Question, QuestionResult, QuestionStatus } from '../types';
import { LEVEL_MAP, QUESTION_TYPE_LABELS, SKILL_LABELS, TEST_TYPE_MAP } from '../data/levels';
import { getTestById } from '../data/tests';
import { useAttempts } from '../context/AttemptsContext';
import { formatDateTime, formatDurationVi } from '../lib/utils';
import { ScoreRing } from '../components/ScoreRing';
import { PinyinText } from '../components/PinyinText';

const GRADE_COLORS: Record<GradeInfo['tone'], string> = {
  excellent: '#2E8060',
  good: '#3E9468',
  fair: '#C08A2E',
  pass: '#CE6A2C',
  fail: '#B5432F',
};

const STATUS_META: Record<QuestionStatus, { label: string; short: string; icon: typeof CheckCircle2 }> = {
  correct: { label: 'Trả lời đúng', short: 'Đúng', icon: CheckCircle2 },
  partial: { label: 'Đạt một phần', short: 'Một phần', icon: AlertCircle },
  incorrect: { label: 'Trả lời sai', short: 'Sai', icon: XCircle },
  blank: { label: 'Bỏ trống', short: 'Bỏ trống', icon: MinusCircle },
};

type ReviewFilter = 'all' | 'incorrect' | 'partial' | 'blank' | 'correct';

const CJK_RE = /[\u3400-\u4dbf\u4e00-\u9fff]/;

function hasCJK(text: string | undefined | null): boolean {
  return Boolean(text && CJK_RE.test(text));
}

function SmartText({ text, pinyin }: { text: string; pinyin: boolean }) {
  if (pinyin && hasCJK(text)) return <PinyinText text={text} />;
  return <>{text}</>;
}

function barColor(percent: number): string {
  if (percent >= 80) return 'var(--jade)';
  if (percent >= 60) return 'var(--gold)';
  return 'var(--vermilion)';
}

function letterOf(index: number): string {
  return String.fromCharCode(65 + index);
}

function formatUserAnswer(question: Question, result: QuestionResult): string {
  const ans = result.userAnswer;
  if (ans === null || ans === undefined) return '';
  if (question.type === 'single') {
    if (typeof ans !== 'number') return '';
    return `${letterOf(ans)}. ${question.options?.[ans] ?? ''}`;
  }
  if (question.type === 'order') {
    return Array.isArray(ans) ? ans.join('') : String(ans);
  }
  return String(ans);
}

function formatCorrectAnswer(question: Question, result: QuestionResult): string {
  if (question.type === 'single') {
    const idx = question.answer ?? 0;
    return `${letterOf(idx)}. ${result.correctAnswerText}`;
  }
  if (question.type === 'fill') {
    return (question.accepted ?? [result.correctAnswerText]).join('  /  ');
  }
  return result.correctAnswerText;
}

function StatBars({ stats, title, icon }: { stats: CategoryStat[]; title: string; icon: React.ReactNode }) {
  return (
    <div className="stat-card">
      <div className="stat-card-head">
        <span className="stat-card-icon">{icon}</span>
        <h3>{title}</h3>
      </div>
      <div className="stat-rows">
        {stats.map((stat) => (
          <div className="stat-row" key={stat.key}>
            <div className="stat-row-top">
              <span className="stat-row-label">
                {stat.label}
                <small>{stat.count} câu</small>
              </span>
              <span className="stat-row-value">
                {stat.earned}/{stat.max} điểm
                <strong style={{ color: barColor(stat.percent) }}>{stat.percent}%</strong>
              </span>
            </div>
            <div className="stat-bar">
              <span style={{ width: `${stat.percent}%`, background: barColor(stat.percent) }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReviewItem({
  index,
  question,
  result,
  pinyin,
}: {
  index: number;
  question: Question;
  result: QuestionResult;
  pinyin: boolean;
}) {
  const meta = STATUS_META[result.status];
  const StatusIcon = meta.icon;
  const isOpen = question.type === 'translation' || question.type === 'writing';
  const userText = formatUserAnswer(question, result);
  const correctText = formatCorrectAnswer(question, result);
  const [passageOpen, setPassageOpen] = useState(false);

  return (
    <article className={`review-item review-${result.status}`}>
      <header className="review-head">
        <div className="review-head-left">
          <span className={`review-num review-num-${result.status}`}>{index + 1}</span>
          <span className="pill pill-soft">{SKILL_LABELS[question.group]}</span>
          <span className="pill pill-outline">{QUESTION_TYPE_LABELS[question.type]}</span>
        </div>
        <div className="review-head-right">
          <span className={`status-chip status-${result.status}`}>
            <StatusIcon size={15} aria-hidden="true" />
            {meta.label}
          </span>
          <span className="review-points">
            <strong>{result.earned}</strong>/{result.max} điểm
          </span>
        </div>
      </header>

      {question.group === 'listening' && question.audioText && (
        <div className="review-audio">
          <button type="button" className="review-collapse-btn" onClick={() => setPassageOpen((v) => !v)} aria-expanded={passageOpen}>
            <span>
              <ListChecks size={16} aria-hidden="true" />
              Lời thoại bài nghe
            </span>
            <ChevronDown size={16} aria-hidden="true" className={passageOpen ? 'is-open' : ''} />
          </button>
          {passageOpen && (
            <div className="review-audio-body">
              {question.audioText.split('\n').map((line, i) => (
                <p key={i} className={hasCJK(line) ? 'cn-text' : ''}>
                  <SmartText text={line} pinyin={pinyin} />
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {question.group === 'reading' && question.passage && (
        <div className="review-passage">
          <button type="button" className="review-collapse-btn" onClick={() => setPassageOpen((v) => !v)} aria-expanded={passageOpen}>
            <span>
              <FileText size={16} aria-hidden="true" />
              Đọc lại đoạn văn{question.passageTitle ? `: ${question.passageTitle}` : ''}
            </span>
            <ChevronDown size={16} aria-hidden="true" className={passageOpen ? 'is-open' : ''} />
          </button>
          {passageOpen && (
            <div className="review-passage-body cn-text">
              {question.passage.split('\n').map((para, i) => (
                <p key={i}>
                  <SmartText text={para} pinyin={pinyin} />
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      <div className={`review-prompt ${hasCJK(question.prompt) ? 'cn-text' : ''}`}>
        <SmartText text={question.prompt} pinyin={pinyin} />
      </div>

      {!isOpen && (
        <>
          {question.type === 'single' && (
            <div className="review-options" role="list">
              {(question.options ?? []).map((option, i) => {
                const isCorrect = i === question.answer;
                const isPicked = result.userAnswer === i;
                return (
                  <div
                    key={i}
                    role="listitem"
                    className={`review-option ${isCorrect ? 'is-correct' : ''} ${isPicked && !isCorrect ? 'is-wrong' : ''}`}
                  >
                    <span className="option-letter">{letterOf(i)}</span>
                    <span className={`option-text ${hasCJK(option) ? 'cn-text' : ''}`}>
                      <SmartText text={option} pinyin={pinyin} />
                    </span>
                    {isCorrect && (
                      <span className="option-mark option-mark-correct">
                        <CheckCircle2 size={15} aria-hidden="true" /> Đáp án đúng
                      </span>
                    )}
                    {isPicked && !isCorrect && (
                      <span className="option-mark option-mark-wrong">
                        <XCircle size={15} aria-hidden="true" /> Bạn chọn
                      </span>
                    )}
                    {isPicked && isCorrect && (
                      <span className="option-mark option-mark-you">
                        <CheckCircle2 size={15} aria-hidden="true" /> Bạn chọn
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {question.type !== 'single' && (
            <div className="review-compare">
              <div className={`compare-box ${result.status === 'correct' ? 'compare-ok' : 'compare-bad'}`}>
                <span className="compare-label">Câu trả lời của bạn</span>
                {userText ? (
                  <p className={hasCJK(userText) ? 'cn-text' : ''}>
                    <SmartText text={userText} pinyin={pinyin} />
                  </p>
                ) : (
                  <p className="compare-empty">Chưa trả lời</p>
                )}
              </div>
              <div className="compare-box compare-good">
                <span className="compare-label">Đáp án đúng</span>
                <p className={hasCJK(correctText) ? 'cn-text' : ''}>
                  <SmartText text={correctText} pinyin={pinyin} />
                </p>
              </div>
            </div>
          )}
        </>
      )}

      {isOpen && (
        <div className="review-open">
          <div className="review-open-grid">
            <div className={`open-box ${result.status === 'correct' ? 'open-box-good' : result.status === 'partial' ? 'open-box-partial' : 'open-box-bad'}`}>
              <span className="compare-label">Bài làm của bạn</span>
              {userText ? (
                <p className="open-box-text cn-text" style={{ whiteSpace: 'pre-wrap' }}>
                  <SmartText text={userText} pinyin={pinyin} />
                </p>
              ) : (
                <p className="compare-empty">Chưa trả lời</p>
              )}
            </div>
            <div className="open-box open-box-sample">
              <span className="compare-label">
                <Sparkles size={14} aria-hidden="true" /> Bài mẫu tham khảo
              </span>
              <p className="open-box-text cn-text">
                <SmartText text={result.correctAnswerText} pinyin={pinyin} />
              </p>
            </div>
          </div>

          {result.criteria && result.criteria.length > 0 && (
            <div className="criteria-panel">
              <div className="criteria-head">
                <span className="criteria-title">
                  <ListChecks size={16} aria-hidden="true" />
                  Chấm theo tiêu chí
                </span>
                {result.feedback && <p className="criteria-feedback">{result.feedback}</p>}
              </div>
              <div className="criteria-list">
                {result.criteria.map((criterion) => {
                  const pct = criterion.max > 0 ? Math.round((criterion.earned / criterion.max) * 100) : 0;
                  return (
                    <div className="criterion" key={criterion.label}>
                      <div className="criterion-top">
                        <strong>{criterion.label}</strong>
                        <span className="criterion-score" style={{ color: barColor(pct) }}>
                          {criterion.earned}/{criterion.max} điểm · {pct}%
                        </span>
                      </div>
                      <div className="criterion-bar">
                        <span style={{ width: `${pct}%`, background: barColor(pct) }} />
                      </div>
                      <p className="criterion-feedback">{criterion.feedback}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="review-explain">
        <span className="review-explain-icon">
          <Lightbulb size={16} aria-hidden="true" />
        </span>
        <div>
          <strong>{isOpen ? 'Gợi ý cách diễn đạt' : 'Giải thích đáp án'}</strong>
          <p className={hasCJK(result.explanation) && pinyin ? '' : ''}>
            <SmartText text={result.explanation} pinyin={false} />
          </p>
        </div>
      </div>
    </article>
  );
}

export function ResultPage() {
  const { attemptId } = useParams();
  const { getAttempt } = useAttempts();
  const attempt = getAttempt(attemptId);
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [pinyin, setPinyin] = useState(false);

  const test = attempt ? getTestById(attempt.testId) : undefined;
  const questionMap = useMemo(() => {
    const map = new Map<string, { question: Question; index: number }>();
    test?.questions.forEach((q, i) => map.set(q.id, { question: q, index: i }));
    return map;
  }, [test]);

  if (!attempt) {
    return (
      <div className="container page-empty">
        <span className="eyebrow">Không tìm thấy kết quả</span>
        <h1 className="page-title">Bài làm này không còn trong lịch sử</h1>
        <p className="page-sub">
          Kết quả được lưu trên trình duyệt hiện tại. Nếu bạn đã xóa lịch sử hoặc mở liên kết trên thiết bị khác, bài làm sẽ
          không hiển thị.
        </p>
        <div className="page-empty-actions">
          <Link to="/library" className="btn btn-primary">
            Làm đề mới
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/history" className="btn btn-ghost">
            Xem lịch sử
          </Link>
        </div>
      </div>
    );
  }

  const levelInfo = LEVEL_MAP[attempt.level];
  const gradeColor = GRADE_COLORS[attempt.grade.tone];
  const reviewable = attempt.results
    .map((result) => ({ result, entry: questionMap.get(result.questionId) }))
    .filter((item): item is { result: QuestionResult; entry: { question: Question; index: number } } => Boolean(item.entry));

  const counts: Record<ReviewFilter, number> = {
    all: reviewable.length,
    incorrect: reviewable.filter((r) => r.result.status === 'incorrect').length,
    partial: reviewable.filter((r) => r.result.status === 'partial').length,
    blank: reviewable.filter((r) => r.result.status === 'blank').length,
    correct: reviewable.filter((r) => r.result.status === 'correct').length,
  };

  const filterTabs: Array<{ key: ReviewFilter; label: string }> = [
    { key: 'all', label: 'Tất cả' },
    { key: 'incorrect', label: 'Sai' },
    { key: 'partial', label: 'Đạt một phần' },
    { key: 'blank', label: 'Bỏ trống' },
    { key: 'correct', label: 'Đúng' },
  ];

  const filtered = reviewable.filter(({ result }) => filter === 'all' || result.status === filter);
  const evaluation = attempt.evaluation;
  const typeMeta = TEST_TYPE_MAP[attempt.testType];
  const showTypeStats = attempt.typeStats.length > 1;

  return (
    <div
      className="result-page"
      style={{ '--accent': levelInfo.accent, '--grade-color': gradeColor } as React.CSSProperties}
    >
      {/* ------------------------------- HERO ------------------------------- */}
      <section className="result-hero">
        <div className="result-hero-pattern" aria-hidden="true" />
        <div className="container">
          <nav className="breadcrumb breadcrumb-light" aria-label="Breadcrumb">
            <Link to="/">Trang chủ</Link>
            <span aria-hidden="true">/</span>
            <Link to="/history">Lịch sử</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Kết quả</span>
          </nav>

          <div className="result-hero-grid">
            <div className="result-hero-main">
              <span className="eyebrow eyebrow-light">
                <span className="eyebrow-dot" /> Kết quả bài làm
              </span>
              <h1>{attempt.testTitle}</h1>
              <div className="result-hero-meta">
                <span>
                  <CalendarDays size={15} aria-hidden="true" />
                  Nộp lúc {formatDateTime(attempt.submittedAt)}
                </span>
                <span>
                  <Clock3 size={15} aria-hidden="true" />
                  {formatDurationVi(attempt.timeSpentSec)} / {Math.round(attempt.timeLimitSec / 60)} phút
                </span>
                <span>
                  <FileText size={15} aria-hidden="true" />
                  {typeMeta.name} · {attempt.level && `HSK ${attempt.level}`}
                </span>
              </div>
              <div className="result-hero-chips">
                <span className={`result-chip ${attempt.passed ? 'is-pass' : 'is-fail'}`}>
                  {attempt.passed ? <CheckCircle2 size={16} aria-hidden="true" /> : <AlertCircle size={16} aria-hidden="true" />}
                  {attempt.passed ? 'Đạt yêu cầu' : 'Chưa đạt'} (ngưỡng 60)
                </span>
                <span className="result-chip result-chip-soft">Xếp loại: {attempt.grade.label}</span>
                {attempt.autoSubmitted && (
                  <span className="result-chip result-chip-soft">
                    <Clock3 size={15} aria-hidden="true" /> Hết giờ — tự động nộp
                  </span>
                )}
              </div>
              <div className="result-hero-actions">
                <Link to={`/exam/${attempt.testId}`} className="btn btn-light">
                  <RotateCcw size={16} aria-hidden="true" />
                  Làm lại đề này
                </Link>
                <Link to={`/levels/${attempt.level}`} className="btn btn-outline-light">
                  Đề khác ở {levelInfo.code}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/library" className="btn btn-outline-light">
                  Thư viện đề
                </Link>
              </div>
            </div>

            <div className="result-score-panel">
              <ScoreRing
                value={attempt.score}
                size={196}
                stroke={14}
                color={gradeColor}
                showValue
                textColor="#fffdf8"
                trackColor="rgba(255,255,255,0.18)"
              />
              <div className="result-score-copy">
                <span className="result-score-eyebrow">Xếp loại</span>
                <strong className="result-grade-name">{attempt.grade.label}</strong>
                <p>{attempt.grade.message}</p>
                <span className="result-raw">
                  Điểm thô: {attempt.rawEarned}/{attempt.rawMax}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container result-body">
        {attempt.autoSubmitted && (
          <div className="inline-alert inline-alert-warn" role="status">
            <Clock3 size={17} aria-hidden="true" />
            <span>
              <strong>Hết giờ làm bài.</strong> Hệ thống đã tự động nộp và chấm điểm những câu bạn đã trả lời. Hãy xem lại các
              câu bỏ trống bên dưới để rút kinh nghiệm về phân bổ thời gian.
            </span>
          </div>
        )}

        {/* ---------------------------- EVALUATION ---------------------------- */}
        <section className="result-section" aria-labelledby="eval-title">
          <div className="result-section-head">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" /> Nhận xét & đánh giá
              </span>
              <h2 className="section-title section-title-md" id="eval-title">
                {evaluation.headline}
              </h2>
            </div>
          </div>

          <div className="eval-layout">
            <div className="eval-main-card">
              <p className="eval-summary">{evaluation.summary}</p>

              <div className="eval-two-col">
                <div className="eval-block eval-block-good">
                  <h3>
                    <TrendingUp size={18} aria-hidden="true" />
                    Điểm mạnh
                  </h3>
                  <ul>
                    {evaluation.strengths.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="eval-block eval-block-focus">
                  <h3>
                    <Target size={18} aria-hidden="true" />
                    Cần tập trung cải thiện
                  </h3>
                  <ul>
                    {evaluation.focus.map((item) => (
                      <li key={item}>
                        <AlertCircle size={16} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="eval-time">
                <span className="eval-time-icon">
                  <Clock3 size={18} aria-hidden="true" />
                </span>
                <div>
                  <strong>Về thời gian làm bài</strong>
                  <p>{evaluation.timeNote}</p>
                </div>
              </div>

              {evaluation.openNote && (
                <div className="eval-open-note">
                  <Info size={17} aria-hidden="true" />
                  <p>{evaluation.openNote}</p>
                </div>
              )}
            </div>

            <aside className="eval-next-card">
              <div className="eval-next-head">
                <span className="eval-next-icon">
                  <Compass size={20} aria-hidden="true" />
                </span>
                <div>
                  <span className="card-eyebrow">Lộ trình tiếp theo</span>
                  <h3>Bạn nên làm gì tiếp?</h3>
                </div>
              </div>
              <ol className="next-steps">
                {evaluation.nextSteps.map((step, index) => (
                  <li key={step.title}>
                    <span className="next-step-num">{index + 1}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.text}</p>
                      {step.href && (
                        <Link to={step.href} className="text-link">
                          Bắt đầu ngay
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
              <div className="eval-next-note">
                <Trophy size={15} aria-hidden="true" />
                Mỗi lần chữa đề kỹ lưỡng còn giá trị hơn làm thêm ba đề mới.
              </div>
            </aside>
          </div>
        </section>

        {/* ----------------------------- BREAKDOWN ---------------------------- */}
        <section className="result-section" aria-labelledby="stats-title">
          <div className="result-section-head">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" /> Phân tích năng lực
              </span>
              <h2 className="section-title section-title-md" id="stats-title">
                Bạn mạnh và yếu ở <em>phần nào?</em>
              </h2>
            </div>
          </div>
          <div className={showTypeStats ? 'stat-grid stat-grid-2' : 'stat-grid'}>
            <StatBars stats={attempt.categoryStats} title="Theo kỹ năng" icon={<Target size={19} aria-hidden="true" />} />
            {showTypeStats && (
              <StatBars stats={attempt.typeStats} title="Theo dạng câu hỏi" icon={<ListChecks size={19} aria-hidden="true" />} />
            )}
          </div>
        </section>

        {/* ------------------------------ REVIEW ------------------------------ */}
        <section className="result-section review-section" aria-labelledby="review-title">
          <div className="result-section-head review-head-bar">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" /> Xem lại bài làm
              </span>
              <h2 className="section-title section-title-md" id="review-title">
                Chi tiết từng câu & lời giải
              </h2>
            </div>
            <button
              type="button"
              className={`btn btn-sm ${pinyin ? 'btn-primary' : 'btn-outline'} pinyin-toggle`}
              onClick={() => setPinyin((v) => !v)}
              aria-pressed={pinyin}
            >
              <Languages size={16} aria-hidden="true" />
              {pinyin ? 'Đang hiện phiên âm' : 'Hiện phiên âm Pinyin'}
            </button>
          </div>

          <div className="review-tabs" role="tablist" aria-label="Lọc câu hỏi khi xem lại">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={filter === tab.key}
                className={`review-tab review-tab-${tab.key} ${filter === tab.key ? 'is-active' : ''}`}
                onClick={() => setFilter(tab.key)}
              >
                {tab.label}
                <span className="review-tab-count">{counts[tab.key]}</span>
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state empty-state-sm">
              <span className="empty-icon">
                <CheckCircle2 size={26} aria-hidden="true" />
              </span>
              <h3>
                {filter === 'incorrect' && 'Tuyệt vời — không có câu nào sai!'}
                {filter === 'blank' && 'Bạn không bỏ trống câu nào.'}
                {filter === 'partial' && 'Không có câu nào chỉ đạt một phần.'}
                {filter === 'correct' && 'Chưa có câu nào đúng hoàn toàn — hãy xem lại phần giải thích nhé.'}
                {filter === 'all' && 'Không có câu hỏi để hiển thị.'}
              </h3>
              <button type="button" className="btn btn-primary" onClick={() => setFilter('all')}>
                Xem tất cả câu hỏi
              </button>
            </div>
          ) : (
            <div className="review-list">
              {filtered.map(({ result, entry }) => (
                <ReviewItem
                  key={result.questionId}
                  index={entry.index}
                  question={entry.question}
                  result={result}
                  pinyin={pinyin}
                />
              ))}
            </div>
          )}

          <div className="result-bottom-actions">
            <Link to={`/exam/${attempt.testId}`} className="btn btn-primary btn-lg">
              <RotateCcw size={17} aria-hidden="true" />
              Làm lại đề này
            </Link>
            <Link to="/history" className="btn btn-outline btn-lg">
              Xem lịch sử & tiến bộ
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to={`/levels/${attempt.level}`} className="btn btn-ghost btn-lg">
              <ArrowLeft size={17} aria-hidden="true" />
              Về {levelInfo.code}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
