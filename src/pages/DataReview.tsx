import { useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useWizard } from '../context/WizardContext';
import { EMRDataPanel } from '../components/data-review/EMRDataPanel';
import { CATAssayPanel } from '../components/data-review/CATAssayPanel';
import { NavigationButtons } from '../components/common/NavigationButtons';
import { LoadingState } from '../components/common/LoadingState';
import { Database } from 'lucide-react';

export const DataReview = () => {
  const navigate = useNavigate();
  const { selectedPatient } = useWizard();
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate data loading with progress
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsLoading(false), 300);
          return 100;
        }
        return prev + 20;
      });
    }, 600);

    return () => clearInterval(timer);
  }, []);

  if (!selectedPatient) return <Navigate to="/step/1" />;

  const handleBack = () => navigate('/step/1');
  const handleNext = () => navigate('/step/3');

  if (isLoading) {
    return (
      <LoadingState
        message="Retrieving Patient Data"
        submessage="Accessing electronic medical records and lab results..."
        progress={progress}
      />
    );
  }

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center gap-3 mb-3">
        <Database className="w-8 h-8 text-primary-700" />
        <h1 className="text-4xl font-bold text-gray-900">Data Review: {selectedPatient.name}</h1>
      </div>
      <p className="text-lg text-gray-600 mb-8">Review electronic medical record and CAT assay results</p>

      <div className="grid grid-cols-2 gap-6 mb-8">
        <EMRDataPanel data={selectedPatient.emrData} />
        <CATAssayPanel data={selectedPatient.catAssay} />
      </div>

      <NavigationButtons onBack={handleBack} onNext={handleNext} />
    </div>
  );
};
