import React from 'react';
import { Card } from '../common/Card';
import { FileText, AlertCircle } from 'lucide-react';
import type { EMRData } from '../../types';

interface EMRDataPanelProps {
  data: EMRData;
}

const DataRow = ({ label, value, unit = '', isAbnormal = false }: {
  label: string;
  value: string | number;
  unit?: string;
  isAbnormal?: boolean;
}) => (
  <div className="flex justify-between py-2 border-b border-gray-200 last:border-0">
    <span className="font-medium text-gray-700">{label}</span>
    <span className={`font-medium ${isAbnormal ? 'text-red-600 flex items-center gap-1' : 'text-gray-900'}`}>
      {isAbnormal && <AlertCircle className="w-4 h-4" />}
      {value} {unit}
    </span>
  </div>
);

export const EMRDataPanel: React.FC<EMRDataPanelProps> = ({ data }) => (
  <Card>
    <div className="flex items-center gap-2 mb-4">
      <FileText className="w-6 h-6 text-primary-700" />
      <h3 className="text-xl font-semibold text-gray-900">Electronic Medical Record</h3>
    </div>
    <div className="space-y-2">
      <DataRow label="BMI" value={data.bmi.toFixed(1)} unit="kg/m²" isAbnormal={data.bmi > 30} />
      <DataRow
        label="Platelet Count"
        value={data.plateletCount.toLocaleString()}
        unit="/μL"
        isAbnormal={data.plateletCount > 350000}
      />
      <DataRow
        label="Hemoglobin"
        value={data.hemoglobin.toFixed(1)}
        unit="g/dL"
        isAbnormal={data.hemoglobin < 10}
      />
      <DataRow
        label="D-dimer"
        value={data.dDimer.toFixed(1)}
        unit="μg/mL"
        isAbnormal={data.dDimer > 1.5}
      />
      <DataRow label="Recent Chemotherapy" value={data.recentChemo ? 'Yes' : 'No'} />
      <DataRow label="Mobility" value={data.mobility.charAt(0).toUpperCase() + data.mobility.slice(1)} />
    </div>
    <div className="mt-4 pt-4 border-t border-gray-200">
      <p className="text-xs text-gray-500">
        <span className="font-medium">Note:</span> Abnormal values flagged in red
      </p>
    </div>
  </Card>
);
