import { useNavigate } from 'react-router-dom';
import { useWizard } from '../context/WizardContext';
import { getPatients } from '../utils/dataLoader';
import { PatientCard } from '../components/patient-selection/PatientCard';
import { NavigationButtons } from '../components/common/NavigationButtons';
import { Users } from 'lucide-react';

export const PatientSelection = () => {
  const navigate = useNavigate();
  const { selectedPatient, setSelectedPatient } = useWizard();
  const patients = getPatients();

  const handleNext = () => {
    navigate('/step/2');
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center gap-3 mb-3">
        <Users className="w-8 h-8 text-primary-700" />
        <h1 className="text-4xl font-bold text-gray-900">Select Patient</h1>
      </div>
      <p className="text-lg text-gray-600 mb-8">Choose a patient to begin VTE risk assessment</p>

      <div className="grid grid-cols-2 gap-6 mb-8">
        {patients.map(patient => (
          <PatientCard
            key={patient.id}
            patient={patient}
            isSelected={selectedPatient?.id === patient.id}
            onClick={() => setSelectedPatient(patient)}
          />
        ))}
      </div>

      <NavigationButtons
        onNext={handleNext}
        nextDisabled={!selectedPatient}
      />
    </div>
  );
};
