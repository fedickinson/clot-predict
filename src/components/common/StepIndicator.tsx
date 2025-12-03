import React from 'react';
import { useWizard } from '../../context/WizardContext';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const stepLabels = [
  'Select Patient',
  'Review Data',
  'Risk Assessment',
  'Recommendations',
  'Summary'
];

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, totalSteps }) => {
  const { goToStep, selectedPatient } = useWizard();

  const handleStepClick = (step: number) => {
    // Only allow navigation if patient is selected
    if (selectedPatient) {
      goToStep(step);
    }
  };

  return (
    <div className="flex items-center justify-center mb-8">
      {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => {
        const isClickable = selectedPatient !== null;
        const isCompleted = step < currentStep;
        const isCurrent = step === currentStep;

        return (
          <React.Fragment key={step}>
            <div className="flex flex-col items-center">
              <button
                onClick={() => handleStepClick(step)}
                disabled={!isClickable}
                className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold transition-all ${
                  isCurrent
                    ? 'bg-primary-600 text-white shadow-lg scale-110'
                    : isCompleted
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : 'bg-gray-300 text-gray-600'
                } ${isClickable && !isCurrent ? 'cursor-pointer hover:scale-105' : ''} ${
                  !isClickable ? 'cursor-not-allowed opacity-50' : ''
                }`}
                title={stepLabels[step - 1]}
              >
                {step}
              </button>
              <span className={`text-xs mt-1 ${isCurrent ? 'font-semibold text-gray-900' : 'text-gray-500'}`}>
                {stepLabels[step - 1]}
              </span>
            </div>
            {step < totalSteps && (
              <div className={`w-16 h-1 mb-6 transition-colors ${isCompleted ? 'bg-green-500' : 'bg-gray-300'}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
