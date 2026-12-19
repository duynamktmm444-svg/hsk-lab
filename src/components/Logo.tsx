import { Link } from 'react-router-dom';

interface LogoProps {
  compact?: boolean;
  light?: boolean;
}

export function Logo({ compact = false, light = false }: LogoProps) {
  return (
    <Link to="/" className={`logo ${light ? 'logo-light' : ''}`} aria-label="HSK Lab — Trang chủ">
      <span className="logo-seal" aria-hidden="true">
        考
      </span>
      {!compact && (
        <span className="logo-text">
          <span className="logo-name">HSK Lab</span>
          <span className="logo-tag">Luyện đề · Chấm điểm · Tiến bộ</span>
        </span>
      )}
    </Link>
  );
}
