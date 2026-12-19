import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AttemptsProvider } from './context/AttemptsContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { LevelPage } from './pages/LevelPage';
import { ExamPage } from './pages/ExamPage';
import { ResultPage } from './pages/ResultPage';
import { HistoryPage } from './pages/HistoryPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <AttemptsProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/levels/:level" element={<LevelPage />} />
            <Route path="/exam/:testId" element={<ExamPage />} />
            <Route path="/result/:attemptId" element={<ResultPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </AttemptsProvider>
    </BrowserRouter>
  );
}
