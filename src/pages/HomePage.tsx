import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Clock3,
  FileCheck2,
  Lightbulb,
  LockKeyhole,
  Sparkles,
  Target,
  Timer,
  Trophy,
} from 'lucide-react';
import { LEVELS, TEST_TYPES } from '../data/levels';
import { TESTS, countByType } from '../data/tests';
import { useAttempts } from '../context/AttemptsContext';
import { levelStats, overallStats, recommendedLevel } from '../lib/stats';
import { LevelCard } from '../components/LevelCard';
import { TestTypeIcon } from '../components/TestTypeIcon';
import { ScoreRing } from '../components/ScoreRing';

const HERO_OPTIONS = [
  { key: 'A', text: '因为', state: 'idle' },
  { key: 'B', text: '但是', state: 'correct' },
  { key: 'C', text: '所以', state: 'idle' },
  { key: 'D', text: '而且', state: 'idle' },
];

export function HomePage() {
  const { attempts } = useAttempts();
  const overall = overallStats(attempts);
  const recLevel = recommendedLevel(attempts);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="hero-texture" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Luyện thi HSK 1–9 thông minh
            </span>
            <h1 className="hero-title">
              Làm đề HSK,
              <br />
              <em>tiến bộ</em> mỗi ngày.
            </h1>
            <p className="hero-lead">
              Từ câu chào hỏi đầu tiên ở HSK 1 đến những bài luận sắc sảo ở HSK 9 — mỗi cấp độ có 6 dạng đề riêng biệt,
              được chấm điểm tức thì và phân tích chi tiết để bạn biết mình cần cải thiện điều gì.
            </p>
            <div className="hero-actions">
              <a href="#cap-do" className="btn btn-primary btn-lg">
                Chọn cấp độ của bạn
                <ArrowDown size={18} aria-hidden="true" />
              </a>
              <Link to={`/exam/hsk${recLevel}-mock`} className="btn btn-ghost btn-lg">
                Thi thử tổng hợp
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <ul className="hero-points">
              <li>
                <span className="point-icon">
                  <Check size={14} aria-hidden="true" />
                </span>
                Chấm điểm ngay sau khi nộp
              </li>
              <li>
                <span className="point-icon">
                  <Check size={14} aria-hidden="true" />
                </span>
                Lời giải chi tiết từng câu
              </li>
              <li>
                <span className="point-icon">
                  <Check size={14} aria-hidden="true" />
                </span>
                Không cần đăng ký tài khoản
              </li>
            </ul>
          </div>

          <div className="hero-visual" aria-label="Minh họa giao diện làm bài và chấm điểm">
            <div className="hero-sun" aria-hidden="true" />
            <div className="hero-verse" aria-hidden="true">
              <span>学而时习之</span>
              <span>不亦说乎</span>
            </div>

            <div className="hero-paper">
              <div className="hero-paper-head">
                <span className="hero-paper-label">HSK 3 · Đọc hiểu</span>
                <span className="hero-paper-timer">
                  <Clock3 size={14} aria-hidden="true" />
                  08:42
                </span>
              </div>
              <div className="hero-paper-progress">
                <span style={{ width: '66%' }} />
              </div>
              <div className="hero-paper-qmeta">
                <span>Câu 4 / 6</span>
                <span>5 điểm</span>
              </div>
              <p className="hero-paper-question">
                他虽然很累，<span className="blank-inline" />还是坚持把工作做完了。
              </p>
              <div className="hero-paper-options">
                {HERO_OPTIONS.map((opt) => (
                  <div key={opt.key} className={`hero-option ${opt.state === 'correct' ? 'is-correct' : ''}`}>
                    <span className="hero-option-key">{opt.key}</span>
                    <span className="hero-option-text">{opt.text}</span>
                    {opt.state === 'correct' && <Check size={16} aria-hidden="true" />}
                  </div>
                ))}
              </div>
              <div className="hero-paper-foot">
                <span className="autosave-dot" />
                Đã lưu tự động
              </div>
            </div>

            <div className="hero-score-card">
              <ScoreRing value={86} size={86} stroke={8} color="var(--jade)" showValue />
              <div>
                <span className="hero-score-eyebrow">Kết quả HSK 3</span>
                <strong>Xếp loại Tốt</strong>
                <span className="hero-score-sub">+12 điểm so với lần trước</span>
              </div>
            </div>

            <div className="hero-tip-card">
              <span className="hero-tip-icon">
                <Lightbulb size={18} aria-hidden="true" />
              </span>
              <div>
                <strong>Gợi ý cho bạn</strong>
                <p>Luyện thêm dạng câu 把 và 被 để tăng điểm ngữ pháp.</p>
              </div>
            </div>

            <div className="hero-seal" aria-hidden="true">
              及
            </div>
          </div>
        </div>

        <div className="container">
          <div className="hero-stats" role="list">
            <div className="hero-stat" role="listitem">
              <span className="hero-stat-num">9</span>
              <span className="hero-stat-label">cấp độ HSK</span>
            </div>
            <div className="hero-stat" role="listitem">
              <span className="hero-stat-num">{TESTS.length}</span>
              <span className="hero-stat-label">đề luyện tập & thi thử</span>
            </div>
            <div className="hero-stat" role="listitem">
              <span className="hero-stat-num">288</span>
              <span className="hero-stat-label">câu hỏi biên soạn kỹ</span>
            </div>
            <div className="hero-stat" role="listitem">
              <span className="hero-stat-num">6</span>
              <span className="hero-stat-label">dạng đề mỗi cấp độ</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ LEVELS ============ */}
      <section className="section levels-section" id="cap-do">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Lộ trình 9 cấp độ
              </span>
              <h2 className="section-title">
                Từ những câu chào hỏi đầu tiên
                <br />
                đến <em>bậc thầy ngôn ngữ</em>.
              </h2>
            </div>
            <div className="section-head-side">
              {overall.attempts > 0 ? (
                <>
                  <p>
                    Bạn đã hoàn thành <strong>{overall.testsCompleted}</strong> đề với điểm trung bình{' '}
                    <strong>{overall.avgScore}/100</strong>.
                  </p>
                  <Link to="/history" className="text-link">
                    Xem toàn bộ tiến bộ
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </>
              ) : (
                <>
                  <p>
                    Mỗi cấp độ tương ứng một chặng đường: <strong>nghe – nói – đọc – viết</strong> được mở rộng dần theo
                    khung năng lực HSK 3.0.
                  </p>
                  <span className="section-hint">Chọn một cấp độ để xem 6 dạng đề</span>
                </>
              )}
            </div>
          </div>
          <div className="level-grid">
            {LEVELS.map((info) => {
              const stats = levelStats(attempts, info.level);
              return (
                <LevelCard
                  key={info.level}
                  info={info}
                  attemptCount={stats.attemptCount}
                  bestScore={stats.bestScore}
                  testsCompleted={stats.testsCompleted}
                  testCount={stats.testCount}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ TEST TYPES ============ */}
      <section className="section types-section">
        <div className="container">
          <div className="section-head section-head-center">
            <div>
              <span className="eyebrow eyebrow-center">
                <span className="eyebrow-dot" />
                Đa dạng dạng bài
              </span>
              <h2 className="section-title">
                Sáu dạng đề, <em>một lộ trình</em>.
              </h2>
              <p className="section-sub">
                Mỗi cấp độ đều có đủ 6 dạng đề để bạn luyện từng kỹ năng riêng lẻ hoặc làm bài thi thử tổng hợp dưới áp
                lực thời gian.
              </p>
            </div>
          </div>
          <div className="type-grid">
            {TEST_TYPES.map((type) => (
              <Link key={type.id} to={`/library?type=${type.id}`} className={`type-card type-card-${type.id}`}>
                <div className="type-card-head">
                  <span className={`type-icon type-icon-${type.id}`}>
                    <TestTypeIcon type={type.id} size={24} />
                  </span>
                  <span className="type-count">{countByType(type.id)} đề · 9 cấp độ</span>
                </div>
                <h3>{type.name}</h3>
                <p>{type.description}</p>
                <div className="type-card-foot">
                  <span>{type.durationNote}</span>
                  <span className="type-card-go">
                    Xem đề
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="section method-section">
        <div className="container method-grid">
          <div className="method-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Không chỉ là một bài kiểm tra
            </span>
            <h2 className="section-title">
              Mỗi lần làm đề là một lần
              <br />
              <em>hiểu rõ bản thân</em> hơn.
            </h2>
            <p className="section-sub align-left">
              HSK Lab không dừng lại ở một con số. Sau mỗi bài thi, bạn nhận được bức tranh rõ ràng về năng lực hiện tại,
              điểm mạnh cần phát huy và lộ trình ôn luyện tiếp theo.
            </p>
            <div className="method-steps">
              <div className="method-step">
                <span className="method-num">01</span>
                <div>
                  <h3>
                    <Timer size={19} aria-hidden="true" />
                    Làm bài như thi thật
                  </h3>
                  <p>
                    Đồng hồ đếm ngược, bảng câu hỏi, đánh dấu câu cần xem lại và tự động lưu bài. Hết giờ, hệ thống tự nộp
                    và chấm ngay.
                  </p>
                </div>
              </div>
              <div className="method-step">
                <span className="method-num">02</span>
                <div>
                  <h3>
                    <FileCheck2 size={19} aria-hidden="true" />
                    Chấm điểm minh bạch
                  </h3>
                  <p>
                    Trắc nghiệm và điền từ được chấm chính xác tuyệt đối. Câu dịch, câu viết được chấm theo bộ tiêu chí
                    công khai: nội dung, ngữ pháp, từ vựng, liên kết và dấu câu.
                  </p>
                </div>
              </div>
              <div className="method-step">
                <span className="method-num">03</span>
                <div>
                  <h3>
                    <Target size={19} aria-hidden="true" />
                    Đánh giá & gợi ý cá nhân hóa
                  </h3>
                  <p>
                    Phân tích theo kỹ năng và dạng câu hỏi, chỉ ra điểm yếu, nhận xét cách dùng thời gian và gợi ý chính xác
                    dạng đề nên luyện tiếp.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="method-visual">
            <div className="eval-card">
              <div className="eval-card-head">
                <div>
                  <span className="eval-eyebrow">Phiếu đánh giá năng lực</span>
                  <h3>HSK 4 · Thi thử tổng hợp</h3>
                </div>
                <span className="pill pill-jade">Đạt</span>
              </div>
              <div className="eval-card-score">
                <ScoreRing value={78} size={112} stroke={10} color="var(--vermilion)" />
                <div className="eval-card-score-copy">
                  <strong>Khá tốt — còn vài điểm nhỏ để hoàn hảo.</strong>
                  <p>
                    Bạn nắm tốt từ vựng và ngữ pháp. Kỹ năng nghe cần được ưu tiên luyện tập thêm.
                  </p>
                </div>
              </div>
              <div className="eval-bars">
                {[
                  { label: 'Từ vựng', value: 88, color: 'var(--jade)' },
                  { label: 'Ngữ pháp', value: 82, color: 'var(--jade)' },
                  { label: 'Đọc hiểu', value: 74, color: 'var(--gold)' },
                  { label: 'Nghe hiểu', value: 58, color: 'var(--vermilion)' },
                ].map((bar) => (
                  <div className="eval-bar-row" key={bar.label}>
                    <span className="eval-bar-label">{bar.label}</span>
                    <div className="eval-bar-track">
                      <span style={{ width: `${bar.value}%`, background: bar.color }} />
                    </div>
                    <span className="eval-bar-value">{bar.value}%</span>
                  </div>
                ))}
              </div>
              <div className="eval-recommend">
                <span className="eval-recommend-icon">
                  <Sparkles size={17} aria-hidden="true" />
                </span>
                <div>
                  <strong>Gợi ý tiếp theo</strong>
                  <p>Luyện lại “HSK 4 · Nghe hiểu”, sau đó thử sức với đề tổng hợp lần hai.</p>
                </div>
              </div>
              <div className="eval-card-foot">
                <span>
                  <BarChart3 size={15} aria-hidden="true" />
                  Phân tích theo 5 kỹ năng
                </span>
                <span>
                  <LockKeyhole size={15} aria-hidden="true" />
                  Lưu trên thiết bị của bạn
                </span>
              </div>
            </div>
            <div className="method-quote">
              <span className="method-quote-mark" aria-hidden="true">
                “
              </span>
              <p>Không có học sinh kém, chỉ có học sinh chưa tìm thấy cách học phù hợp với mình.</p>
              <div className="method-quote-foot">
                <Trophy size={16} aria-hidden="true" />
                Mỗi ngày một chút, mỗi cấp độ một bước tiến.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band-pattern" aria-hidden="true" />
            <div className="cta-band-copy">
              <span className="eyebrow eyebrow-light">
                <span className="eyebrow-dot" />
                Bắt đầu hôm nay
              </span>
              <h2>
                Sẵn sàng cho kỳ thi
                <br />
                tiếp theo của bạn?
              </h2>
              <p>
                Chọn một cấp độ, làm bài trong 10 phút và nhận ngay bản đánh giá năng lực đầu tiên. Hành trình nghìn dặm
                bắt đầu từ một bước chân.
              </p>
              <div className="cta-actions">
                <a href="#cap-do" className="btn btn-light btn-lg">
                  Chọn cấp độ
                  <ArrowDown size={18} aria-hidden="true" />
                </a>
                <Link to="/library" className="btn btn-outline-light btn-lg">
                  Xem tất cả đề thi
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cta-band-seal" aria-hidden="true">
              <span className="cta-seal-big">学</span>
              <span className="cta-seal-text">
                千里之行
                <br />
                始于足下
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
