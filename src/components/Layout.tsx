import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const isExam = location.pathname.startsWith('/exam/');

  return (
    <div className="app-shell">
      <ScrollToTop />
      <a className="skip-link" href="#main-content">
        Bỏ qua điều hướng
      </a>
      {!isExam && <Header />}
      <main id="main-content" className={isExam ? 'main-exam' : 'main-site'}>
        {children}
      </main>
      {!isExam && <Footer />}
    </div>
  );
}
