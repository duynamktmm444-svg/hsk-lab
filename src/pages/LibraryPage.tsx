import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Filter, Layers, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { LEVELS, LEVEL_MAP, TEST_TYPES, TEST_TYPE_MAP, TYPE_ORDER } from '../data/levels';
import { TESTS } from '../data/tests';
import type { LevelNumber, TestTypeId } from '../types';
import { useAttempts } from '../context/AttemptsContext';
import { testStats } from '../lib/stats';
import { cx } from '../lib/utils';
import { TestCard } from '../components/TestCard';

function loose(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function parseLevel(value: string | null): 'all' | LevelNumber {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 9 ? (n as LevelNumber) : 'all';
}

function parseType(value: string | null): 'all' | TestTypeId {
  return value && TYPE_ORDER.includes(value as TestTypeId) ? (value as TestTypeId) : 'all';
}

export function LibraryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { attempts } = useAttempts();
  const levelFilter = parseLevel(searchParams.get('level'));
  const typeFilter = parseType(searchParams.get('type'));
  const [query, setQuery] = useState('');

  const updateFilter = (key: 'level' | 'type', value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const hasFilters = levelFilter !== 'all' || typeFilter !== 'all' || query.trim().length > 0;

  const clearFilters = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('level');
    next.delete('type');
    setSearchParams(next, { replace: true });
    setQuery('');
  };

  const filtered = useMemo(() => {
    const q = loose(query.trim());
    return TESTS.filter((test) => {
      if (levelFilter !== 'all' && test.level !== levelFilter) return false;
      if (typeFilter !== 'all' && test.type !== typeFilter) return false;
      if (!q) return true;
      const haystack = loose(
        `${test.title} ${test.description} ${test.focus} ${TEST_TYPE_MAP[test.type].name} ${LEVEL_MAP[test.level].code}`,
      );
      return haystack.includes(q);
    });
  }, [levelFilter, typeFilter, query]);

  const lastAttempt = attempts[0];
  const suggestion: { to: string; level: LevelNumber; title: string; text: string } = lastAttempt
    ? {
        to: `/exam/hsk${lastAttempt.level}-mock`,
        level: lastAttempt.level,
        title: `Tiếp tục với ${LEVEL_MAP[lastAttempt.level].code} · Thi thử tổng hợp`,
        text: `Lần gần nhất bạn làm “${lastAttempt.testTitle}” được ${lastAttempt.score}/100. Một đề tổng hợp sẽ giúp kiểm tra toàn bộ 5 kỹ năng.`,
      }
    : {
        to: '/exam/hsk1-vocab',
        level: 1,
        title: 'Người mới bắt đầu? Thử HSK 1 · Từ vựng',
        text: 'Một đề ngắn 8 câu trong 8 phút để làm quen với cách làm bài và bảng đánh giá của HSK Lab.',
      };

  return (
    <div className="library-page">
      <section className="page-hero">
        <div className="page-hero-pattern" aria-hidden="true" />
        <div className="container">
          <nav className="breadcrumb breadcrumb-light" aria-label="Breadcrumb">
            <Link to="/">Trang chủ</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Thư viện đề</span>
          </nav>
          <div className="page-hero-grid">
            <div>
              <span className="eyebrow eyebrow-light">
                <span className="eyebrow-dot" /> Thư viện đề thi
              </span>
              <h1>
                {TESTS.length} đề luyện tập,
                <br />
                <em>9 cấp độ</em> HSK.
              </h1>
              <p>
                Lọc theo cấp độ và dạng bài để tìm đề phù hợp với mục tiêu hôm nay. Mỗi đề có hướng dẫn rõ ràng, đồng hồ
                làm bài và bảng đánh giá chi tiết sau khi nộp.
              </p>
            </div>
            <div className="page-hero-facts">
              <div>
                <strong>9</strong>
                <span>Cấp độ HSK</span>
              </div>
              <div>
                <strong>6</strong>
                <span>Dạng đề / cấp độ</span>
              </div>
              <div>
                <strong>288</strong>
                <span>Câu hỏi biên soạn</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section library-section">
        <div className="container">
          <div className="suggest-band" style={{ '--accent': LEVEL_MAP[suggestion.level].accent } as React.CSSProperties}>
            <span className="suggest-icon">
              <Sparkles size={20} aria-hidden="true" />
            </span>
            <div className="suggest-copy">
              <strong>{suggestion.title}</strong>
              <p>{suggestion.text}</p>
            </div>
            <Link to={suggestion.to} className="btn btn-primary">
              {lastAttempt ? 'Làm đề tổng hợp' : 'Bắt đầu ngay'}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="filter-panel">
            <div className="filter-row">
              <span className="filter-label">
                <Layers size={16} aria-hidden="true" />
                Cấp độ
              </span>
              <div className="chip-row" role="group" aria-label="Lọc theo cấp độ">
                <button
                  type="button"
                  className={cx('filter-chip', levelFilter === 'all' && 'is-active')}
                  onClick={() => updateFilter('level', 'all')}
                  aria-pressed={levelFilter === 'all'}
                >
                  Tất cả
                </button>
                {LEVELS.map((level) => (
                  <button
                    key={level.level}
                    type="button"
                    className={cx('filter-chip filter-chip-level', levelFilter === level.level && 'is-active')}
                    style={{ '--accent': level.accent } as React.CSSProperties}
                    onClick={() => updateFilter('level', String(level.level))}
                    aria-pressed={levelFilter === level.level}
                  >
                    <span className="chip-dot" aria-hidden="true" />
                    {level.code}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-row">
              <span className="filter-label">
                <Filter size={16} aria-hidden="true" />
                Dạng đề
              </span>
              <div className="chip-row" role="group" aria-label="Lọc theo dạng đề">
                <button
                  type="button"
                  className={cx('filter-chip', typeFilter === 'all' && 'is-active')}
                  onClick={() => updateFilter('type', 'all')}
                  aria-pressed={typeFilter === 'all'}
                >
                  Tất cả
                </button>
                {TEST_TYPES.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    className={cx('filter-chip', typeFilter === type.id && 'is-active')}
                    onClick={() => updateFilter('type', type.id)}
                    aria-pressed={typeFilter === type.id}
                  >
                    {type.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-search">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Tìm theo tên đề, kỹ năng… (ví dụ: nghe, HSK 4, thành ngữ)"
                aria-label="Tìm kiếm đề thi"
              />
              {query && (
                <button type="button" className="icon-btn icon-btn-sm" onClick={() => setQuery('')} aria-label="Xóa tìm kiếm">
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="results-head">
            <p className="results-count">
              Hiển thị <strong>{filtered.length}</strong> / {TESTS.length} đề
              {levelFilter !== 'all' && (
                <>
                  {' '}
                  · cấp độ <strong>{LEVEL_MAP[levelFilter].code}</strong>
                </>
              )}
              {typeFilter !== 'all' && (
                <>
                  {' '}
                  · dạng <strong>{TEST_TYPE_MAP[typeFilter].name}</strong>
                </>
              )}
            </p>
            {hasFilters && (
              <button type="button" className="text-link text-link-btn" onClick={clearFilters}>
                <RotateCcw size={15} aria-hidden="true" />
                Xóa bộ lọc
              </button>
            )}
          </div>

          {filtered.length > 0 ? (
            <div className="test-grid">
              {filtered.map((test) => {
                const stat = testStats(attempts, test.id);
                return (
                  <TestCard key={test.id} test={test} attemptCount={stat.count} bestScore={stat.best} showLevel />
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-icon">
                <Search size={26} aria-hidden="true" />
              </span>
              <h3>Không tìm thấy đề phù hợp</h3>
              <p>Thử bỏ bớt bộ lọc hoặc tìm bằng từ khóa khác — ví dụ “nghe”, “tổng hợp” hoặc “HSK 5”.</p>
              <button type="button" className="btn btn-primary" onClick={clearFilters}>
                <RotateCcw size={16} aria-hidden="true" />
                Xóa bộ lọc
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
