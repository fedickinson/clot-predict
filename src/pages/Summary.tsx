import { useNavigate, Navigate } from 'react-router-dom';
import { useWizard } from '../context/WizardContext';
import { getRecommendation } from '../utils/dataLoader';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { TimeTracker } from '../components/common/TimeTracker';
import { ClinicalImpactCard } from '../components/summary/ClinicalImpactCard';
import { FileText, Printer, RefreshCw } from 'lucide-react';

export const Summary = () => {
  const navigate = useNavigate();
  const { selectedPatient, resetWizard } = useWizard();

  if (!selectedPatient) return <Navigate to="/step/1" />;

  const recommendation = getRecommendation(selectedPatient.riskLevel);

  const handleBack = () => navigate('/step/4');
  const handlePrint = () => window.print();
  const handleNewAssessment = () => {
    resetWizard();
    navigate('/step/1');
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <FileText className="w-8 h-8 text-primary-700" />
          <h1 className="text-4xl font-bold text-gray-900">Assessment Summary</h1>
        </div>
        <TimeTracker />
      </div>

      {/* Patient Information */}
      <Card className="mb-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900">{selectedPatient.name}</h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-600">Age / Gender</p>
            <p className="font-medium text-gray-900">{selectedPatient.age} years / {selectedPatient.gender === 'M' ? 'Male' : 'Female'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Cancer Type</p>
            <p className="font-medium text-gray-900">{selectedPatient.cancerType} (Stage {selectedPatient.stage})</p>
          </div>
        </div>

        <div className="border-t pt-4 mt-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">ClotPredict Risk Score</p>
              <p className="text-5xl font-bold text-gray-900">{selectedPatient.riskScore}<span className="text-2xl text-gray-500">/100</span></p>
            </div>
            <Badge
              text={`${selectedPatient.riskLevel.toUpperCase()} RISK`}
              variant={selectedPatient.riskLevel}
            />
          </div>
        </div>
      </Card>

      {/* Recommended Treatment */}
      <Card className="mb-6">
        <h3 className="text-xl font-semibold mb-3 text-gray-900">Recommended Treatment</h3>
        <p className="text-gray-700 leading-relaxed">{recommendation.primary}</p>
      </Card>

      {/* Top Risk Factors */}
      <Card className="mb-6">
        <h3 className="text-xl font-semibold mb-3 text-gray-900">Key Risk Factors</h3>
        <ul className="space-y-2">
          {selectedPatient.riskFactors.slice(0, 3).map((factor, i) => (
            <li key={i} className="flex items-start">
              <span className="text-primary-600 font-semibold mr-2">{factor.contribution}%</span>
              <span className="text-gray-700">{factor.name}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Clinical Impact Card */}
      <div className="mb-6">
        <ClinicalImpactCard
          riskScore={selectedPatient.riskScore}
          riskLevel={selectedPatient.riskLevel}
        />
      </div>

      {/* Disclaimer */}
      <Card className="bg-gray-50 mb-6">
        <p className="text-sm text-gray-600">
          <strong className="text-gray-900">Disclaimer:</strong> This tool is intended to support clinical decision-making
          and does not replace physician judgment. Risk predictions are based on population-level
          data and individual outcomes may vary. Always consider patient-specific factors and clinical context.
        </p>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-between">
        <button onClick={handleBack} className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Back
        </button>
        <div className="space-x-4">
          <button onClick={handlePrint} className="flex items-center gap-2 px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Printer className="w-4 h-4" />
            Print Summary
          </button>
          <button onClick={handleNewAssessment} className="flex items-center gap-2 px-6 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 transition-colors">
            <RefreshCw className="w-4 h-4" />
            New Assessment
          </button>
        </div>
      </div>
    </div>
  );
};
