import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="container page-empty not-found-page">
      <span className="not-found-code" aria-hidden="true">
        404
      </span>
      <span className="eyebrow">Lạc đường rồi!</span>
      <h1 className="page-title">Trang bạn tìm không tồn tại</h1>
      <p className="page-sub">
        Có thể đường dẫn đã thay đổi hoặc bị gõ nhầm. Đừng lo — hãy quay về trang chủ hoặc chọn một đề trong thư viện để tiếp
        tục luyện tập.
      </p>
      <div className="page-empty-actions">
        <Link to="/" className="btn btn-primary btn-lg">
          <Compass size={18} aria-hidden="true" />
          Về trang chủ
        </Link>
        <Link to="/library" className="btn btn-outline btn-lg">
          Xem thư viện đề
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
