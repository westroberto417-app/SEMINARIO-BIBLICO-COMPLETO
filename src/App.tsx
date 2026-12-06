import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthGate } from './components/AuthGate';
import { DonationFab } from './components/DonationFab';
import { DonationModal } from './components/DonationModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ScrollToTop } from './components/ScrollToTop';
import { AuthProvider } from './context/AuthContext';
import { DonationProvider } from './context/DonationContext';
import { ProgressProvider } from './context/ProgressContext';
import { SpeechProvider } from './context/SpeechContext';
import { AdminPage } from './pages/AdminPage';
import { HomePage } from './pages/HomePage';
import { LessonPage } from './pages/LessonPage';
import { LevelPage } from './pages/LevelPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <AuthGate>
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
                        <Route path="/admin" element={<AdminPage />} />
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
          </AuthGate>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
