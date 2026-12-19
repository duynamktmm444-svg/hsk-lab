import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock3,
  FileText,
  Flag,
  Info,
  LayoutGrid,
  Lightbulb,
  ListChecks,
  LogOut,
  Play,
  Send,
  ShieldCheck,
  Target,
  Timer,
  Trophy,
} from 'lucide-react';
import type { ActiveAttempt, AnswerValue, Question, TestDefinition } from '../types';
import { LEVEL_MAP, QUESTION_TYPE_LABELS, SKILL_LABELS, TEST_TYPE_MAP } from '../data/levels';
import { getTestById } from '../data/tests';
import { gradeAttempt, isAnswered } from '../lib/grading';
import { clearActive, getRemainingSec, loadActive, saveActive } from '../lib/storage';
import { stopSpeaking } from '../lib/speech';
import { cx, formatClock } from '../lib/utils';
import { useAttempts } from '../context/AttemptsContext';
import { Logo } from '../components/Logo';
import { Modal } from '../components/Modal';
import { ListeningPlayer } from '../components/exam/ListeningPlayer';
import { OrderInput } from '../components/exam/OrderInput';

const CJK_RE = /[\u3400-\u4dbf\u4e00-\u9fff]/;

function hasCJK(text: string): boolean {
  return CJK_RE.test(text);
}

function countCjk(text: string): number {
  return text.match(/[\u3400-\u4dbf\u4e00-\u9fff]/g)?.length ?? 0;
}

interface Bootstrap {
  resume: ActiveAttempt | null;
  expired: ActiveAttempt | null;
  other: ActiveAttempt | null;
}

function readBootstrap(testId: string): Bootstrap {
  const stored = loadActive();
  if (!stored) return { resume: null, expired: null, other: null };
  const remaining = getRemainingSec(stored);
  if (stored.testId === testId) {
    return remaining > 0
      ? { resume: stored, expired: null, other: null }
      : { resume: null, expired: stored, other: null };
  }
  return { resume: null, expired: null, other: remaining > 0 ? stored : null };
}

interface PaletteSection {
  key: string;
  label: string;
  items: Array<{ question: Question; index: number }>;
}

function buildSections(questions: Question[]): PaletteSection[] {
  const sections: PaletteSection[] = [];
  questions.forEach((question, index) => {
    const last = sections[sections.length - 1];
    if (last && last.key === question.group) {
      last.items.push({ question, index });
    } else {
      sections.push({ key: question.group, label: SKILL_LABELS[question.group], items: [{ question, index }] });
    }
  });
  return sections;
}

function renderPrompt(prompt: string): ReactNode[] {
  return prompt.split(/(_{2,})/g).map((part, index) =>
    /^_{2,}$/.test(part) ? <span key={index} className="prompt-blank" aria-label="chỗ trống" /> : <span key={index}>{part}</span>,
  );
}

const TYPE_INSTRUCTIONS: Record<Question['type'], string> = {
  single: 'Trắc nghiệm: chọn một đáp án đúng nhất. Có thể bấm phím A–D hoặc 1–4.',
  fill: 'Điền khuyết: gõ chữ Hán còn thiếu vào ô trống (không phân biệt dấu câu, khoảng trắng).',
  order: 'Sắp xếp câu: bấm lần lượt các từ / cụm từ theo đúng thứ tự để tạo câu hoàn chỉnh.',
  translation: 'Dịch Việt – Trung: dịch câu tiếng Việt sang tiếng Trung, chú ý cấu trúc và từ khóa quan trọng.',
  writing: 'Viết đoạn văn: viết bằng tiếng Trung theo đề bài, đủ ý, có mở – thân – kết và từ nối phù hợp.',
};

export function ExamPage() {
  const { testId } = useParams();
  const test = getTestById(testId);
  if (!test) {
    return (
      <div className="exam-missing">
        <Logo />
        <span className="eyebrow">Không tìm thấy đề</span>
        <h1>Đề thi này không tồn tại</h1>
        <p>Đường dẫn có thể đã sai hoặc đề đã bị xóa. Hãy quay lại thư viện để chọn đề khác.</p>
        <div className="exam-missing-actions">
          <Link to="/library" className="btn btn-primary">
            Về thư viện đề
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/" className="btn btn-ghost">
            Trang chủ
          </Link>
        </div>
      </div>
    );
  }
  return <ExamSession key={test.id} test={test} />;
}

function ExamSession({ test }: { test: TestDefinition }) {
  const navigate = useNavigate();
  const { addAttempt } = useAttempts();
  const levelInfo = LEVEL_MAP[test.level];
  const typeMeta = TEST_TYPE_MAP[test.type];

  const bootstrap = useMemo(() => readBootstrap(test.id), [test.id]);
  const activeRef = useRef<ActiveAttempt | null>(bootstrap.resume);
  const [active, setActive] = useState<ActiveAttempt | null>(bootstrap.resume);
  const [now, setNow] = useState(() => Date.now());
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const submittingRef = useRef(false);

  const sections = useMemo(() => buildSections(test.questions), [test.questions]);
  const total = test.questions.length;
  const hasOpenQuestion = test.questions.some((q) => q.type === 'translation' || q.type === 'writing');
  const usedTypes = useMemo(() => Array.from(new Set(test.questions.map((q) => q.type))), [test.questions]);
  const maxPoints = useMemo(() => test.questions.reduce((sum, q) => sum + q.points, 0), [test.questions]);

  const finalize = useCallback(
    (state: ActiveAttempt, auto: boolean) => {
      if (submittingRef.current) return;
      submittingRef.current = true;
      stopSpeaking();
      const attempt = gradeAttempt(test, state.answers, {
        startedAt: new Date(state.startedAt).toISOString(),
        submittedAt: new Date().toISOString(),
        autoSubmitted: auto,
      });
      addAttempt(attempt);
      clearActive();
      activeRef.current = null;
      navigate(`/result/${attempt.id}`, { replace: true, state: { fresh: true } });
    },
    [addAttempt, navigate, test],
  );

  // If a stored attempt for this test ran out of time while the learner was away, grade it now.
  useEffect(() => {
    if (bootstrap.expired) finalize(bootstrap.expired, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyActive = useCallback((updater: (prev: ActiveAttempt) => ActiveAttempt) => {
    const prev = activeRef.current;
    if (!prev) return;
    const next = { ...updater(prev), updatedAt: Date.now() };
    activeRef.current = next;
    saveActive(next);
    setActive(next);
  }, []);

  const remaining = active ? getRemainingSec(active, now) : test.durationMin * 60;

  useEffect(() => {
    if (!active) return;
    const tick = () => {
      const t = Date.now();
      setNow(t);
      const current = activeRef.current;
      if (current && getRemainingSec(current, t) <= 0) finalize(current, true);
    };
    tick();
    const timer = window.setInterval(tick, 500);
    return () => window.clearInterval(timer);
  }, [active, finalize]);

  const startNew = () => {
    submittingRef.current = false;
    const fresh: ActiveAttempt = {
      testId: test.id,
      startedAt: Date.now(),
      timeLimitSec: test.durationMin * 60,
      answers: {},
      flagged: [],
      currentIndex: 0,
      updatedAt: Date.now(),
    };
    activeRef.current = fresh;
    saveActive(fresh);
    setNow(Date.now());
    setActive(fresh);
  };

  const setAnswer = useCallback(
    (questionId: string, value: AnswerValue) => {
      applyActive((prev) => ({ ...prev, answers: { ...prev.answers, [questionId]: value } }));
    },
    [applyActive],
  );

  const toggleFlag = useCallback(
    (questionId: string) => {
      applyActive((prev) => ({
        ...prev,
        flagged: prev.flagged.includes(questionId)
          ? prev.flagged.filter((id) => id !== questionId)
          : [...prev.flagged, questionId],
      }));
    },
    [applyActive],
  );

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(total - 1, index));
      applyActive((prev) => ({ ...prev, currentIndex: clamped }));
      setPaletteOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [applyActive, total],
  );

  const currentIndex = active ? Math.max(0, Math.min(total - 1, active.currentIndex)) : 0;
  const currentQuestion = test.questions[currentIndex];
  const answeredCount = active ? test.questions.filter((q) => isAnswered(active.answers[q.id])).length : 0;
  const flaggedCount = active ? active.flagged.length : 0;

  // Keyboard shortcuts for single-choice questions.
  useEffect(() => {
    if (!active || !currentQuestion || currentQuestion.type !== 'single' || confirmSubmit || confirmExit) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const el = document.activeElement;
      if (el && ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)) return;
      const key = event.key.toUpperCase();
      let idx = -1;
      if (['A', 'B', 'C', 'D'].includes(key)) idx = key.charCodeAt(0) - 65;
      else if (['1', '2', '3', '4'].includes(key)) idx = Number(key) - 1;
      if (idx >= 0 && idx < (currentQuestion.options?.length ?? 0)) {
        event.preventDefault();
        setAnswer(currentQuestion.id, idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, currentQuestion, confirmSubmit, confirmExit, setAnswer]);

  const handleExitSave = () => {
    stopSpeaking();
    if (activeRef.current) saveActive(activeRef.current);
    navigate(`/levels/${test.level}`);
  };

  const handleExitDiscard = () => {
    stopSpeaking();
    clearActive();
    activeRef.current = null;
    setActive(null);
    navigate(`/levels/${test.level}`);
  };

  /* ------------------------------- INTRO VIEW ------------------------------- */
  if (!active) {
    const otherTest = bootstrap.other ? getTestById(bootstrap.other.testId) : undefined;
    const otherRemaining = bootstrap.other ? Math.ceil(getRemainingSec(bootstrap.other) / 60) : 0;

    return (
      <div className="exam-intro-page" style={{ '--accent': levelInfo.accent } as React.CSSProperties}>
        <header className="exam-simple-header">
          <div className="container exam-simple-header-inner">
            <Logo />
            <Link to={`/levels/${test.level}`} className="btn btn-ghost btn-sm">
              <ArrowLeft size={16} aria-hidden="true" />
              Về trang {levelInfo.code}
            </Link>
          </div>
        </header>

        <div className="container exam-intro-wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb" style={{ color: 'var(--ink-soft)' }}>
            <Link to="/">Trang chủ</Link>
            <span aria-hidden="true">/</span>
            <Link to="/library">Thư viện đề</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/levels/${test.level}`}>{levelInfo.code}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{typeMeta.name}</span>
          </nav>

          {bootstrap.expired && (
            <div className="inline-alert inline-alert-warn" role="status">
              <Info size={17} aria-hidden="true" />
              Bài làm trước của bạn đã hết giờ. Hệ thống đang chấm điểm và chuyển tới trang kết quả…
            </div>
          )}

          {otherTest && bootstrap.other && (
            <div className="inline-alert inline-alert-info" role="status">
              <Info size={17} aria-hidden="true" />
              <span>
                Bạn đang có bài làm dở <strong>{otherTest.title}</strong> (còn khoảng {otherRemaining} phút). Nếu bắt đầu đề
                này, bài làm dở đó sẽ bị thay thế.{' '}
                <Link to={`/exam/${otherTest.id}`} className="inline-alert-link">
                  Tiếp tục bài đang làm
                </Link>
              </span>
            </div>
          )}

          <div className="exam-intro-card">
            <div className="exam-intro-main">
              <div className="exam-intro-tags">
                <span className={`type-icon type-icon-${test.type}`}>
                  <ClipboardList size={20} aria-hidden="true" />
                </span>
                <span className="pill pill-accent">{levelInfo.code}</span>
                <span className="pill pill-soft">{typeMeta.name}</span>
              </div>
              <h1>{test.title}</h1>
              <p className="exam-intro-desc">{test.description}</p>

              <div className="exam-intro-stats">
                <div>
                  <FileText size={18} aria-hidden="true" />
                  <strong>{total} câu hỏi</strong>
                  <span>{maxPoints} điểm thô</span>
                </div>
                <div>
                  <Clock3 size={18} aria-hidden="true" />
                  <strong>{test.durationMin} phút</strong>
                  <span>đồng hồ đếm ngược</span>
                </div>
                <div>
                  <Trophy size={18} aria-hidden="true" />
                  <strong>Đạt từ {test.passScore}/100</strong>
                  <span>thang điểm 100</span>
                </div>
              </div>

              <h2 className="exam-intro-h2">Hướng dẫn làm bài</h2>
              <ul className="exam-instruction-list">
                {usedTypes.map((type) => (
                  <li key={type}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>
                      <strong>{QUESTION_TYPE_LABELS[type]}:</strong> {TYPE_INSTRUCTIONS[type]}
                    </span>
                  </li>
                ))}
                <li>
                  <ShieldCheck size={17} aria-hidden="true" />
                  <span>
                    <strong>Tự động lưu:</strong> mỗi câu trả lời được lưu ngay trên trình duyệt. Nếu vô tình rời trang, bạn có
                    thể quay lại làm tiếp trong thời gian còn lại.
                  </span>
                </li>
                <li>
                  <Timer size={17} aria-hidden="true" />
                  <span>
                    <strong>Hết giờ tự nộp:</strong> khi đồng hồ về 00:00, bài làm được nộp và chấm tự động.
                  </span>
                </li>
              </ul>

              {hasOpenQuestion && (
                <div className="exam-note">
                  <Lightbulb size={18} aria-hidden="true" />
                  <p>
                    Phần dịch và viết được <strong>chấm tự động theo bộ tiêu chí minh bạch</strong> (nội dung, ngữ pháp, từ
                    vựng, liên kết, dấu câu). Sau khi nộp, bạn sẽ thấy điểm từng tiêu chí, nhận xét cụ thể và bài mẫu để đối
                    chiếu.
                  </p>
                </div>
              )}

              <div className="exam-intro-actions">
                <button type="button" className="btn btn-accent btn-lg" onClick={startNew}>
                  <Play size={18} aria-hidden="true" />
                  Bắt đầu làm bài
                </button>
                <Link to={`/levels/${test.level}`} className="btn btn-ghost btn-lg">
                  Chọn đề khác
                </Link>
              </div>
            </div>

            <aside className="exam-intro-side">
              <span className="card-eyebrow">Điểm đạt & xếp loại</span>
              <h3>Bạn sẽ được đánh giá thế nào?</h3>
              <ul className="grade-scale">
                <li>
                  <span className="grade-dot grade-dot-excellent" /> 90–100 <strong>Xuất sắc</strong>
                </li>
                <li>
                  <span className="grade-dot grade-dot-good" /> 80–89 <strong>Tốt</strong>
                </li>
                <li>
                  <span className="grade-dot grade-dot-fair" /> 70–79 <strong>Khá</strong>
                </li>
                <li>
                  <span className="grade-dot grade-dot-pass" /> 60–69 <strong>Đạt</strong>
                </li>
                <li>
                  <span className="grade-dot grade-dot-fail" /> Dưới 60 <strong>Chưa đạt</strong>
                </li>
              </ul>
              <div className="exam-intro-side-divider" />
              <span className="card-eyebrow">Trọng tâm đề này</span>
              <p className="exam-intro-focus">
                <Target size={16} aria-hidden="true" />
                {test.focus}
              </p>
              <p className="exam-intro-skills">
                <ListChecks size={16} aria-hidden="true" />
                {usedTypes.map((t) => QUESTION_TYPE_LABELS[t]).join(' · ')}
              </p>
            </aside>
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------ RUNNING VIEW ------------------------------ */
  const answer = active.answers[currentQuestion.id];
  const isFlagged = active.flagged.includes(currentQuestion.id);
  const urgent = remaining <= 60;
  const warn = remaining <= 300;
  const unansweredNumbers = test.questions
    .map((q, i) => (isAnswered(active.answers[q.id]) ? null : i + 1))
    .filter((n): n is number => n !== null);
  const flaggedNumbers = test.questions
    .map((q, i) => (active.flagged.includes(q.id) ? i + 1 : null))
    .filter((n): n is number => n !== null);

  return (
    <div className="exam-shell" style={{ '--accent': levelInfo.accent } as React.CSSProperties}>
      <header className="exam-topbar">
        <div className="container exam-topbar-inner">
          <Logo compact />
          <div className="exam-topbar-title">
            <span className="exam-topbar-dot" style={{ background: levelInfo.accent }} aria-hidden="true" />
            <div>
              <strong>{test.title}</strong>
              <span>
                Đã trả lời {answeredCount}/{total} câu
              </span>
            </div>
          </div>
          <div className="exam-topbar-right">
            <div
              className={cx('exam-timer', urgent && 'is-urgent', !urgent && warn && 'is-warn')}
              role="timer"
              aria-live={urgent ? 'assertive' : 'off'}
            >
              <Clock3 size={18} aria-hidden="true" />
              <div className="exam-timer-copy">
                <span className="timer-value">{formatClock(remaining)}</span>
                <span className="timer-label">còn lại</span>
              </div>
            </div>
            <button type="button" className="btn btn-ghost btn-sm exam-exit-btn" onClick={() => setConfirmExit(true)}>
              <LogOut size={16} aria-hidden="true" />
              <span>Thoát</span>
            </button>
          </div>
        </div>
        <div className="exam-progress-track" aria-hidden="true">
          <span style={{ width: `${(answeredCount / total) * 100}%` }} />
        </div>
      </header>

      <div className="container exam-layout">
        <section className="exam-main" aria-label="Nội dung câu hỏi">
          <div className="exam-mobile-palette">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setPaletteOpen((v) => !v)}
              aria-expanded={paletteOpen}
            >
              <LayoutGrid size={16} aria-hidden="true" />
              Bảng câu hỏi · {answeredCount}/{total}
            </button>
            {flaggedCount > 0 && (
              <span className="exam-mobile-flag">
                <Flag size={14} aria-hidden="true" />
                {flaggedCount} câu đánh dấu
              </span>
            )}
          </div>

          <article className="question-card">
            <div className="question-head">
              <div className="question-head-left">
                <span className="question-number">
                  Câu {currentIndex + 1}
                  <small>/{total}</small>
                </span>
                <span className="pill pill-soft">{SKILL_LABELS[currentQuestion.group]}</span>
                <span className="pill pill-outline">{QUESTION_TYPE_LABELS[currentQuestion.type]}</span>
              </div>
              <span className="question-points">{currentQuestion.points} điểm</span>
            </div>

            {currentQuestion.group === 'listening' && currentQuestion.audioText && (
              <ListeningPlayer key={currentQuestion.id} audioText={currentQuestion.audioText} />
            )}

            {currentQuestion.group === 'reading' && currentQuestion.passage && (
              <div className="passage-card">
                <div className="passage-head">
                  <span className="passage-kicker">Đoạn văn</span>
                  {currentQuestion.passageTitle && <span className="passage-title">{currentQuestion.passageTitle}</span>}
                </div>
                <div className="passage-text cn-text">
                  {currentQuestion.passage.split('\n').map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            )}

            <div className={cx('question-prompt', hasCJK(currentQuestion.prompt) && 'cn-text')}>
              {renderPrompt(currentQuestion.prompt)}
            </div>

            {currentQuestion.hint && (
              <div className="hint-box">
                <Lightbulb size={17} aria-hidden="true" />
                <span>{currentQuestion.hint}</span>
              </div>
            )}

            <div className="question-answer">
              {currentQuestion.type === 'single' && (
                <div className="option-list" role="radiogroup" aria-label="Các lựa chọn">
                  {(currentQuestion.options ?? []).map((option, index) => {
                    const selected = answer === index;
                    const letter = String.fromCharCode(65 + index);
                    return (
                      <button
                        key={index}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        className={cx('option-item', selected && 'is-selected')}
                        onClick={() => setAnswer(currentQuestion.id, index)}
                      >
                        <span className="option-letter">{letter}</span>
                        <span className={cx('option-text', hasCJK(option) && 'cn-text')}>{option}</span>
                        <span className="option-check" aria-hidden="true">
                          {selected && <Check size={16} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {currentQuestion.type === 'fill' && (
                <div className="fill-area">
                  <label className="fill-label" htmlFor={`fill-${currentQuestion.id}`}>
                    Chữ Hán còn thiếu
                  </label>
                  <input
                    id={`fill-${currentQuestion.id}`}
                    type="text"
                    className="fill-input cn-text"
                    value={typeof answer === 'string' ? answer : ''}
                    onChange={(event) => setAnswer(currentQuestion.id, event.target.value)}
                    placeholder={currentQuestion.placeholder ?? 'Nhập chữ Hán…'}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    lang="zh-CN"
                  />
                  <p className="fill-note">Không phân biệt chữ hoa / thường, khoảng trắng hay dấu câu khi chấm.</p>
                </div>
              )}

              {currentQuestion.type === 'order' && (
                <OrderInput
                  key={currentQuestion.id}
                  tokens={currentQuestion.tokens ?? []}
                  value={Array.isArray(answer) ? answer : undefined}
                  onChange={(next) => setAnswer(currentQuestion.id, next)}
                  seed={`${test.id}-${currentQuestion.id}`}
                />
              )}

              {(currentQuestion.type === 'translation' || currentQuestion.type === 'writing') && (
                <OpenAnswer
                  key={currentQuestion.id}
                  question={currentQuestion}
                  value={typeof answer === 'string' ? answer : ''}
                  onChange={(next) => setAnswer(currentQuestion.id, next)}
                />
              )}
            </div>
          </article>

          <nav className="exam-nav" aria-label="Điều hướng câu hỏi">
            <button
              type="button"
              className="btn btn-outline exam-nav-prev"
              onClick={() => goTo(currentIndex - 1)}
              disabled={currentIndex === 0}
            >
              <ChevronLeft size={18} aria-hidden="true" />
              Câu trước
            </button>
            <button
              type="button"
              className={cx('btn exam-nav-flag', isFlagged ? 'btn-flag-active' : 'btn-ghost')}
              onClick={() => toggleFlag(currentQuestion.id)}
              aria-pressed={isFlagged}
            >
              {isFlagged ? <BookmarkCheck size={18} aria-hidden="true" /> : <Bookmark size={18} aria-hidden="true" />}
              {isFlagged ? 'Đã đánh dấu' : 'Đánh dấu xem lại'}
            </button>
            {currentIndex < total - 1 ? (
              <button type="button" className="btn btn-primary exam-nav-next" onClick={() => goTo(currentIndex + 1)}>
                Câu tiếp theo
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            ) : (
              <button type="button" className="btn btn-accent exam-nav-next" onClick={() => setConfirmSubmit(true)}>
                <Send size={17} aria-hidden="true" />
                Nộp bài
              </button>
            )}
          </nav>
        </section>

        <aside className={cx('exam-sidebar', paletteOpen && 'is-open')} aria-label="Bảng câu hỏi">
          <div className="palette-card">
            <div className="palette-head">
              <h2>Bảng câu hỏi</h2>
              <span className="palette-count">
                {answeredCount}/{total}
              </span>
            </div>
            <div className="palette-progress" aria-hidden="true">
              <span style={{ width: `${(answeredCount / total) * 100}%` }} />
            </div>
            <div className="palette-body">
              {sections.map((section) => (
                <div key={section.key} className="palette-section">
                  {sections.length > 1 && <span className="palette-section-label">{section.label}</span>}
                  <div className="palette-grid">
                    {section.items.map(({ question, index }) => {
                      const done = isAnswered(active.answers[question.id]);
                      const flagged = active.flagged.includes(question.id);
                      return (
                        <button
                          key={question.id}
                          type="button"
                          className={cx(
                            'palette-btn',
                            done && 'is-done',
                            flagged && 'is-flagged',
                            index === currentIndex && 'is-current',
                          )}
                          onClick={() => goTo(index)}
                          aria-label={`Câu ${index + 1}${done ? ', đã trả lời' : ', chưa trả lời'}${flagged ? ', đã đánh dấu' : ''}`}
                          aria-current={index === currentIndex ? 'true' : undefined}
                        >
                          {index + 1}
                          {flagged && <span className="palette-flag-dot" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="palette-legend">
              <span>
                <i className="legend-dot legend-done" /> Đã làm
              </span>
              <span>
                <i className="legend-dot legend-current" /> Đang xem
              </span>
              <span>
                <i className="legend-dot legend-flag" /> Đánh dấu
              </span>
            </div>
            <button type="button" className="btn btn-accent btn-block palette-submit" onClick={() => setConfirmSubmit(true)}>
              <Send size={17} aria-hidden="true" />
              Nộp bài & chấm điểm
            </button>
            <p className="palette-note">
              {unansweredNumbers.length === 0
                ? 'Bạn đã trả lời tất cả câu hỏi. Hãy rà soát lại các câu đánh dấu trước khi nộp.'
                : `Còn ${unansweredNumbers.length} câu chưa trả lời.`}
            </p>
          </div>
        </aside>
      </div>

      <Modal
        open={confirmSubmit}
        onClose={() => setConfirmSubmit(false)}
        title="Nộp bài và chấm điểm?"
        size="md"
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmSubmit(false)}>
              Làm tiếp
            </button>
            <button
              type="button"
              className="btn btn-accent"
              onClick={() => {
                setConfirmSubmit(false);
                const current = activeRef.current;
                if (current) finalize(current, false);
              }}
            >
              <Send size={17} aria-hidden="true" />
              Nộp bài ngay
            </button>
          </>
        }
      >
        <p className="modal-lead">
          Bạn đã trả lời <strong>{answeredCount}/{total}</strong> câu và dùng {formatClock(test.durationMin * 60 - remaining)} /{' '}
          {formatClock(test.durationMin * 60)}. Sau khi nộp, bạn không thể sửa câu trả lời.
        </p>
        {unansweredNumbers.length > 0 ? (
          <div className="modal-warn">
            <AlertTriangle size={18} aria-hidden="true" />
            <div>
              <strong>Còn {unansweredNumbers.length} câu chưa trả lời:</strong>
              <p>Câu {unansweredNumbers.join(', ')}. Những câu bỏ trống sẽ tính 0 điểm.</p>
            </div>
          </div>
        ) : (
          <div className="modal-ok">
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>Bạn đã trả lời tất cả {total} câu hỏi.</span>
          </div>
        )}
        {flaggedNumbers.length > 0 && (
          <p className="modal-flag-note">
            <Flag size={15} aria-hidden="true" />
            Bạn đã đánh dấu xem lại {flaggedNumbers.length} câu: câu {flaggedNumbers.join(', ')}.
          </p>
        )}
      </Modal>

      <Modal
        open={confirmExit}
        onClose={() => setConfirmExit(false)}
        title="Thoát khỏi bài làm?"
        size="md"
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmExit(false)}>
              Ở lại làm tiếp
            </button>
            <button type="button" className="btn btn-outline btn-danger-outline" onClick={handleExitDiscard}>
              Hủy bài làm
            </button>
            <button type="button" className="btn btn-primary" onClick={handleExitSave}>
              <LogOut size={16} aria-hidden="true" />
              Lưu & thoát
            </button>
          </>
        }
      >
        <p className="modal-lead">
          Bài làm đã được lưu tự động. Nếu chọn <strong>Lưu & thoát</strong>, bạn có thể quay lại đề này để làm tiếp — nhưng
          đồng hồ <strong>vẫn tiếp tục chạy</strong> cho đến khi bạn nộp bài hoặc quay lại.
        </p>
        <p className="modal-muted">
          Nếu chọn <strong>Hủy bài làm</strong>, toàn bộ câu trả lời của lượt này sẽ bị xóa và không được tính vào lịch sử.
        </p>
        <div className="modal-timer-now">
          <Clock3 size={16} aria-hidden="true" />
          Thời gian còn lại: <strong>{formatClock(remaining)}</strong>
        </div>
      </Modal>
    </div>
  );
}

/* ----------------------------- OPEN ANSWER INPUT ---------------------------- */

interface OpenAnswerProps {
  question: Question;
  value: string;
  onChange: (next: string) => void;
}

function OpenAnswer({ question, value, onChange }: OpenAnswerProps) {
  const rubric = question.rubric;
  const cjk = countCjk(value);
  const isTranslation = question.type === 'translation';
  const minChars = rubric?.minChars ?? 0;
  const idealChars = rubric?.idealChars ?? 0;
  const rows = isTranslation ? 5 : 12;
  const criteriaSummary = isTranslation
    ? 'Nội dung & ý nghĩa 40% · Ngữ pháp & cấu trúc 30% · Từ vựng 20% · Dấu câu & chữ Hán 10%'
    : 'Nội dung & đủ ý 35% · Ngữ pháp 25% · Từ vựng 20% · Liên kết & mạch lạc 10% · Dấu câu & chữ Hán 10%';
  const metMin = cjk >= minChars;

  return (
    <div className="open-answer">
      <div className="open-editor">
        <div className="open-editor-head">
          <label htmlFor={`open-${question.id}`} className="open-editor-label">
            {isTranslation ? 'Bản dịch tiếng Trung của bạn' : 'Bài viết tiếng Trung của bạn'}
          </label>
          <span className={cx('open-counter', metMin && 'is-met')}>
            {cjk} chữ Hán
            {minChars > 0 && (
              <>
                {' '}
                / tối thiểu {minChars}
                {metMin && <Check size={13} aria-hidden="true" />}
              </>
            )}
          </span>
        </div>
        <textarea
          id={`open-${question.id}`}
          className="open-textarea cn-text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={rows}
          placeholder={
            isTranslation
              ? 'Nhập bản dịch tiếng Trung tại đây… (gợi ý khoảng ' + idealChars + ' chữ Hán)'
              : 'Nhập đoạn văn tiếng Trung tại đây… (gợi ý khoảng ' + idealChars + ' chữ Hán)'
          }
          lang="zh-CN"
          spellCheck={false}
          autoComplete="off"
        />
        <div className="open-editor-foot">
          <span>
            {isTranslation
              ? `Gợi ý độ dài: ${minChars}–${idealChars} chữ Hán.`
              : `Gợi ý độ dài: ${minChars}–${idealChars} chữ Hán · ít nhất ${rubric?.minSentences ?? 3} câu.`}
          </span>
          <span>Mẹo: dùng bộ gõ Pinyin/Trung trên thiết bị để nhập chữ Hán.</span>
        </div>
      </div>

      {rubric && (
        <details className="rubric-preview">
          <summary>
            <Info size={16} aria-hidden="true" />
            Cách chấm tự luận & tiêu chí
          </summary>
          <div className="rubric-preview-body">
            <p className="rubric-preview-note">
              Bài được chấm tự động theo bộ tiêu chí dưới đây, mang tính tham khảo để tự học. Sau khi nộp, bạn sẽ thấy điểm
              từng tiêu chí, nhận xét và bài mẫu.
            </p>
            <ul className="rubric-weight-list">
              {criteriaSummary.split(' · ').map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {rubric.patterns && rubric.patterns.length > 0 && (
              <div className="rubric-group">
                <strong>Cấu trúc trọng tâm nên dùng:</strong>
                <div className="rubric-tags">
                  {rubric.patterns.map((pattern) => (
                    <span key={pattern.label} className="rubric-tag">
                      {pattern.label}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div className="rubric-group">
              <strong>Các ý / từ khóa quan trọng cần thể hiện:</strong>
              <div className="rubric-tags">
                {rubric.keywords.map((kw) => (
                  <span key={kw.label} className="rubric-tag rubric-tag-soft">
                    {kw.label}
                  </span>
                ))}
              </div>
            </div>
            {rubric.connectors && rubric.connectors.length > 0 && (
              <p className="rubric-connectors">
                <strong>Từ nối gợi ý:</strong> {rubric.connectors.slice(0, 8).join(', ')}…
              </p>
            )}
          </div>
        </details>
      )}
    </div>
  );
}
