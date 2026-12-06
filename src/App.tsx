import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { DonationFab } from './components/DonationFab';
import { DonationModal } from './components/DonationModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ScrollToTop } from './components/ScrollToTop';
import { DonationProvider } from './context/DonationContext';
import { ProgressProvider } from './context/ProgressContext';
import { SpeechProvider } from './context/SpeechContext';
import { HomePage } from './pages/HomePage';
import { LessonPage } from './pages/LessonPage';
import { LevelPage } from './pages/LevelPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <ProgressProvider>
        <SpeechProvider>
          <DonationProvider>
            <ScrollToTop />
            <div className="relative flex min-h-screen flex-col text-slate-900">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/nivel/:id" element={<LevelPage />} />
                  <Route
                    path="/nivel/:id/leccion/:leccionId"
                    element={<LessonPage />}
                  />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </main>
              <Footer />
              <OfflineIndicator />
              <DonationFab />
              <DonationModal />
            </div>
          </DonationProvider>
        </SpeechProvider>
      </ProgressProvider>
    </BrowserRouter>
  );
}
