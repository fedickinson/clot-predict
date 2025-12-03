import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { User, Activity } from 'lucide-react';
import type { Patient } from '../../types';

interface PatientCardProps {
  patient: Patient;
  isSelected: boolean;
  onClick: () => void;
}

export const PatientCard: React.FC<PatientCardProps> = ({ patient, isSelected, onClick }) => {
  const borderColor = {
    low: 'border-l-4 border-l-green-500',
    moderate: 'border-l-4 border-l-amber-500',
    high: 'border-l-4 border-l-red-500',
  };

  return (
    <Card
      className={`cursor-pointer hover:shadow-xl transition-all ${borderColor[patient.riskLevel]} ${
        isSelected ? 'ring-2 ring-primary-700 shadow-xl scale-[1.02]' : ''
      }`}
      onClick={onClick}
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="bg-primary-100 p-2 rounded-full">
          <User className="w-6 h-6 text-primary-700" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-semibold text-gray-900">{patient.name}</h3>
            <Badge text={patient.riskLevel.toUpperCase()} variant={patient.riskLevel} />
          </div>
        </div>
      </div>
      <div className="text-sm text-gray-600 space-y-2 ml-11">
        <p className="flex items-center gap-2">
          <span className="font-medium text-gray-700">Age:</span> {patient.age} | {patient.gender === 'M' ? 'Male' : 'Female'}
        </p>
        <p className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary-600" />
          <span className="font-medium text-gray-700">Cancer:</span> {patient.cancerType}
        </p>
        <p><span className="font-medium text-gray-700">Stage:</span> {patient.stage}</p>
        <p><span className="font-medium text-gray-700">Khorana Score:</span> {patient.khoranaScore}/6</p>
      </div>
    </Card>
  );
};
