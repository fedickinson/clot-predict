import { useNavigate, Navigate } from 'react-router-dom';
import { useWizard } from '../context/WizardContext';
import { getRecommendation } from '../utils/dataLoader';
import { RecommendationCard } from '../components/treatment/RecommendationCard';
import { NavigationButtons } from '../components/common/NavigationButtons';
import { Pill } from 'lucide-react';

export const TreatmentRecommendations = () => {
  const navigate = useNavigate();
  const { selectedPatient } = useWizard();

  if (!selectedPatient) return <Navigate to="/step/1" />;

  const recommendation = getRecommendation(selectedPatient.riskLevel);

  const handleBack = () => navigate('/step/3');
  const handleNext = () => navigate('/step/5');

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center gap-3 mb-3">
        <Pill className="w-8 h-8 text-primary-700" />
        <h1 className="text-4xl font-bold text-gray-900">Treatment Recommendations</h1>
      </div>
      <p className="text-lg text-gray-600 mb-8">
        Based on <span className="font-semibold text-gray-900">{selectedPatient.riskLevel.toUpperCase()} RISK</span> assessment for {selectedPatient.name}
      </p>

      <RecommendationCard recommendation={recommendation} />

      <NavigationButtons
        onBack={handleBack}
        onNext={handleNext}
        nextLabel="View Summary"
      />
    </div>
  );
};
