import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { SelectedWorkPage } from './pages/SelectedWorkPage';
import { InsightsToolsPage } from './pages/InsightsToolsPage';
import { AboutContactPage } from './pages/AboutContactPage';
import { ExecutiveDiagnosticModal } from './components/ExecutiveDiagnosticModal';
import { TargetOperatingFrameworkModal } from './components/TargetOperatingFrameworkModal';

export default function App() {
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);
  const [diagnosticTopic, setDiagnosticTopic] = useState<string | undefined>();
  const [frameworkOpen, setFrameworkOpen] = useState(false);

  const handleOpenDiagnostic = (topic?: string) => {
    setDiagnosticTopic(topic);
    setDiagnosticOpen(true);
  };

  const handleCloseDiagnostic = () => {
    setDiagnosticOpen(false);
    setDiagnosticTopic(undefined);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#FAFAFD] text-slate-900 flex flex-col font-sans selection:bg-purple-500/20 selection:text-purple-900">
        <ScrollToTop />

        {/* Global Multi-Page Header with Semantic Routing */}
        <Header onRequestDiagnostic={() => handleOpenDiagnostic()} />

        {/* Page Content Routes */}
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onRequestDiagnostic={() => handleOpenDiagnostic('Operational Diagnostic Request')}
                />
              }
            />
            <Route
              path="/services"
              element={
                <ServicesPage
                  onRequestDiagnostic={(topic) => handleOpenDiagnostic(topic)}
                  onOpenFramework={() => setFrameworkOpen(true)}
                />
              }
            />
            <Route
              path="/selected-work"
              element={
                <SelectedWorkPage
                  onRequestDiagnostic={(study) => handleOpenDiagnostic(study)}
                />
              }
            />
            <Route
              path="/insights-and-tools"
              element={
                <InsightsToolsPage
                  onRequestDiagnostic={(context) => handleOpenDiagnostic(context)}
                />
              }
            />
            <Route
              path="/about"
              element={
                <AboutContactPage
                  onRequestDiagnostic={(topic) => handleOpenDiagnostic(topic)}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Semantic Multi-Page Footer */}
        <Footer onRequestDiagnostic={() => handleOpenDiagnostic()} />

        {/* Executive Diagnostic Modal */}
        <ExecutiveDiagnosticModal
          isOpen={diagnosticOpen}
          onClose={handleCloseDiagnostic}
          initialTopic={diagnosticTopic}
        />

        {/* Target Operating Framework Modal */}
        <TargetOperatingFrameworkModal
          isOpen={frameworkOpen}
          onClose={() => setFrameworkOpen(false)}
          onRequestDiagnostic={() => handleOpenDiagnostic('Target Operating Framework Implementation')}
        />
      </div>
    </BrowserRouter>
  );
}
