import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { WizardProvider } from './context/WizardContext';
import { StepIndicator } from './components/common/StepIndicator';
import { PatientSelection } from './pages/PatientSelection';
import { DataReview } from './pages/DataReview';
import { RiskAssessment } from './pages/RiskAssessment';
import { TreatmentRecommendations } from './pages/TreatmentRecommendations';
import { Summary } from './pages/Summary';
import { About } from './pages/About';
import { Home } from './pages/Home';

// Helper to get current step from URL
const getCurrentStep = (pathname: string): number => {
  const match = pathname.match(/\/step\/(\d)/);
  return match ? parseInt(match[1]) : 1;
};

function AppContent() {
  const location = useLocation();
  const currentStep = getCurrentStep(location.pathname);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center mb-3">
            {/* Logo Icon - Blood Drop */}
            <div className="relative mr-4">
              <svg width="48" height="48" viewBox="0 0 48 48" className="drop-shadow-lg">
                {/* Blood drop shape */}
                <path
                  d="M24 4 C24 4, 14 16, 14 26 C14 32.6 18.5 38 24 38 C29.5 38 34 32.6 34 26 C34 16, 24 4, 24 4 Z"
                  fill="url(#bloodGradient)"
                />
                {/* Gradient definition */}
                <defs>
                  <linearGradient id="bloodGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#dc2626', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#7f1d1d', stopOpacity: 1 }} />
                  </linearGradient>
                </defs>
                {/* Highlight for depth */}
                <ellipse cx="20" cy="18" rx="4" ry="6" fill="white" opacity="0.3" />
              </svg>
            </div>
            {/* Logo Text */}
            <h1 className="text-5xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
              ClotPredict
            </h1>
          </div>
          <p className="text-lg text-gray-600">Clinical Decision Support for VTE Risk Assessment</p>
        </div>

        {/* Navigation Links */}
        <div className="flex justify-center gap-6 mb-6">
          <Link
            to="/"
            className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
          >
            Home
          </Link>
          <span className="text-gray-300">|</span>
          <Link
            to="/step/1"
            className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
          >
            Demo
          </Link>
          <span className="text-gray-300">|</span>
          <Link
            to="/about"
            className="text-gray-600 hover:text-primary-600 transition-colors font-medium"
          >
            About
          </Link>
        </div>

        {/* Step Indicator */}
        {!location.pathname.includes('/about') && location.pathname !== '/' && (
          <StepIndicator currentStep={currentStep} totalSteps={5} />
        )}

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-xl p-10 animate-fadeIn">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/step/1" element={<PatientSelection />} />
            <Route path="/step/2" element={<DataReview />} />
            <Route path="/step/3" element={<RiskAssessment />} />
            <Route path="/step/4" element={<TreatmentRecommendations />} />
            <Route path="/step/5" element={<Summary />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Cornell Tech Product Studio 2025 - Team 22</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <WizardProvider>
        <AppContent />
      </WizardProvider>
    </BrowserRouter>
  );
}

export default App;
