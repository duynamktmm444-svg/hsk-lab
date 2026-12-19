import { Link } from 'react-router-dom';
import { HeartHandshake, ShieldCheck } from 'lucide-react';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>
            Nền tảng luyện đề HSK 1–9 dành cho người học tiếng Trung: làm bài như thi thật, chấm điểm minh bạch và nhận
            đánh giá chi tiết để tiến bộ mỗi ngày.
          </p>
        </div>
        <div className="footer-col">
          <h3>Khám phá</h3>
          <Link to="/">Trang chủ</Link>
          <Link to="/library">Thư viện đề thi</Link>
          <Link to="/library?type=mock">Thi thử tổng hợp</Link>
          <Link to="/history">Lịch sử & tiến bộ</Link>
        </div>
        <div className="footer-col">
          <h3>Cấp độ</h3>
          <div className="footer-levels">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((level) => (
              <Link key={level} to={`/levels/${level}`}>
                HSK {level}
              </Link>
            ))}
          </div>
        </div>
        <div className="footer-col footer-notes">
          <h3>Lưu ý</h3>
          <p>
            <ShieldCheck size={17} aria-hidden="true" />
            Kết quả và tiến độ được lưu an toàn trên trình duyệt của bạn, không cần tài khoản.
          </p>
          <p>
            <HeartHandshake size={17} aria-hidden="true" />
            HSK Lab là công cụ luyện tập độc lập, không liên kết với đơn vị tổ chức thi HSK chính thức.
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} HSK Lab. Học tiếng Trung mỗi ngày.</span>
        <span className="footer-motto">学而时习之，不亦说乎。</span>
      </div>
    </footer>
  );
}
