import { useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useWizard } from '../context/WizardContext';
import { RiskGauge } from '../components/common/RiskGauge';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { FactorBreakdownChart } from '../components/common/FactorBreakdownChart';
import { KhoranaComparison } from '../components/risk-assessment/KhoranaComparison';
import { QuickViewToggle } from '../components/risk-assessment/QuickViewToggle';
import { ModelInfoPanel } from '../components/risk-assessment/ModelInfoPanel';
import { TimeTracker } from '../components/common/TimeTracker';
import { NavigationButtons } from '../components/common/NavigationButtons';
import { LoadingState } from '../components/common/LoadingState';
import { TrendingUp } from 'lucide-react';

export const RiskAssessment = () => {
  const navigate = useNavigate();
  const { selectedPatient, viewMode } = useWizard();
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate AI model processing with progress
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsLoading(false), 300);
          return 100;
        }
        return prev + 15;
      });
    }, 500);

    return () => clearInterval(timer);
  }, []);

  if (!selectedPatient) return <Navigate to="/step/1" />;

  const handleBack = () => navigate('/step/2');
  const handleNext = () => navigate('/step/4');

  if (isLoading) {
    return (
      <LoadingState
        message="Running AI Risk Model"
        submessage="Analyzing thrombin generation patterns and clinical factors..."
        progress={progress}
      />
    );
  }

  // Quick View: show only essential information
  const renderQuickView = () => (
    <div className="animate-fadeIn space-y-6">
      {/* Risk Gauge - Center */}
      <div className="flex justify-center">
        <RiskGauge score={selectedPatient.riskScore} riskLevel={selectedPatient.riskLevel} />
      </div>

      {/* Risk Level Badge */}
      <div className="flex justify-center">
        <Badge
          text={`${selectedPatient.riskLevel.toUpperCase()} RISK`}
          variant={selectedPatient.riskLevel}
        />
      </div>

      {/* Top 3 Risk Factors */}
      <Card>
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Top Risk Factors</h3>
        <div className="space-y-3">
          {selectedPatient.riskFactors.slice(0, 3).map((factor, i) => (
            <div key={i} className="text-sm border-b border-gray-100 pb-3 last:border-0">
              <span className="font-semibold text-gray-900">{factor.name}</span>
              <span className="text-primary-600 ml-2 font-medium">({factor.contribution}%)</span>
              <p className="text-gray-600 mt-1 text-sm">{factor.description}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Khorana Comparison - Compact */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Khorana Score</p>
            <p className="text-2xl font-bold text-gray-700">{selectedPatient.khoranaScore}/6</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">vs</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">ClotPredict Score</p>
            <p className="text-2xl font-bold text-primary-600">{selectedPatient.riskScore}/100</p>
          </div>
        </div>
      </Card>
    </div>
  );

  // Detailed View: show all information
  const renderDetailedView = () => (
    <div className="space-y-6">
      {/* Risk Gauge - Center */}
      <div className="flex justify-center">
        <RiskGauge score={selectedPatient.riskScore} riskLevel={selectedPatient.riskLevel} />
      </div>

      {/* Risk Level Badge */}
      <div className="flex justify-center">
        <Badge
          text={`${selectedPatient.riskLevel.toUpperCase()} RISK`}
          variant={selectedPatient.riskLevel}
        />
      </div>

      {/* Model Info Panel */}
      <ModelInfoPanel />

      <div className="grid grid-cols-2 gap-6">
        {/* Factor Breakdown */}
        <Card>
          <h3 className="text-xl font-semibold mb-4 text-gray-900">Risk Factor Contributions</h3>
          <FactorBreakdownChart factors={selectedPatient.riskFactors} />
          <div className="mt-6 space-y-3">
            {selectedPatient.riskFactors.map((factor, i) => (
              <div key={i} className="text-sm border-b border-gray-100 pb-3 last:border-0">
                <span className="font-semibold text-gray-900">{factor.name}</span>
                <span className="text-primary-600 ml-2 font-medium">({factor.contribution}%)</span>
                <p className="text-gray-600 mt-1 text-sm">{factor.description}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Khorana Comparison */}
        <div>
          <KhoranaComparison
            khoranaScore={selectedPatient.khoranaScore}
            catScore={selectedPatient.riskScore}
            riskLevel={selectedPatient.riskLevel}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="animate-fadeIn">
      {/* Header with Time Tracker */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-8 h-8 text-primary-700" />
          <h1 className="text-4xl font-bold text-gray-900">Risk Assessment: {selectedPatient.name}</h1>
        </div>
        <TimeTracker />
      </div>
      <p className="text-lg text-gray-600 mb-6">CAT-enhanced VTE risk prediction</p>

      {/* Quick View Toggle */}
      <div className="mb-6">
        <QuickViewToggle />
      </div>

      {/* Render appropriate view based on mode */}
      {viewMode === 'quick' ? renderQuickView() : renderDetailedView()}

      <div className="mt-8">
        <NavigationButtons
          onBack={handleBack}
          onNext={handleNext}
          nextLabel="View Treatment Options"
        />
      </div>
    </div>
  );
};
