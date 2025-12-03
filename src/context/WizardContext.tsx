import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Patient } from '../types';

interface WizardContextType {
  currentStep: number;
  selectedPatient: Patient | null;
  viewMode: 'quick' | 'detailed';
  startTime: number | null;
  elapsedTime: number;
  setSelectedPatient: (patient: Patient) => void;
  setViewMode: (mode: 'quick' | 'detailed') => void;
  goToStep: (step: number) => void;
  nextStep: () => void;
  previousStep: () => void;
  resetWizard: () => void;
}

const WizardContext = createContext<WizardContextType | undefined>(undefined);

export const WizardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [viewMode, setViewMode] = useState<'quick' | 'detailed'>('quick');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Start timer when patient is selected
  useEffect(() => {
    if (selectedPatient && !startTime) {
      setStartTime(Date.now());
    }
  }, [selectedPatient, startTime]);

  // Update elapsed time every second
  useEffect(() => {
    if (!startTime) return;

    const interval = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  const goToStep = (step: number) => {
    if (step >= 1 && step <= 5) setCurrentStep(step);
  };

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(prev => prev + 1);
  };

  const previousStep = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  const resetWizard = () => {
    setCurrentStep(1);
    setSelectedPatient(null);
    setViewMode('quick');
    setStartTime(null);
    setElapsedTime(0);
  };

  return (
    <WizardContext.Provider value={{
      currentStep,
      selectedPatient,
      viewMode,
      startTime,
      elapsedTime,
      setSelectedPatient,
      setViewMode,
      goToStep,
      nextStep,
      previousStep,
      resetWizard,
    }}>
      {children}
    </WizardContext.Provider>
  );
};

export const useWizard = () => {
  const context = useContext(WizardContext);
  if (!context) throw new Error('useWizard must be used within WizardProvider');
  return context;
};
