import React from 'react';
import { Card } from '../common/Card';
import { ThrombogramChart } from '../common/ThrombogramChart';
import { FlaskConical, Activity, AlertCircle } from 'lucide-react';
import type { CATAssayData } from '../../types';

interface CATAssayPanelProps {
  data: CATAssayData;
}

const MetricCard = ({ label, value, unit, isAbnormal = false, reference }: {
  label: string;
  value: string;
  unit: string;
  isAbnormal?: boolean;
  reference: string;
}) => (
  <div className={`p-4 rounded-lg ${isAbnormal ? 'bg-red-50 border border-red-200' : 'bg-gray-50'}`}>
    <div className="flex items-center justify-between mb-1">
      <div className="text-sm text-gray-600">{label}</div>
      {isAbnormal && <AlertCircle className="w-4 h-4 text-red-600" />}
    </div>
    <div className="text-3xl font-bold text-gray-900 mb-1">
      {value} <span className="text-sm font-normal text-gray-600">{unit}</span>
    </div>
    <div className="text-xs text-gray-500">
      Ref: {reference}
    </div>
  </div>
);

export const CATAssayPanel: React.FC<CATAssayPanelProps> = ({ data }) => (
  <Card>
    <div className="flex items-center gap-2 mb-4">
      <FlaskConical className="w-6 h-6 text-primary-700" />
      <h3 className="text-xl font-semibold text-gray-900">CAT Assay Results</h3>
    </div>
    <div className="grid grid-cols-2 gap-4 mb-6">
      <MetricCard
        label="Lag Time"
        value={data.lagTime.toFixed(1)}
        unit="min"
        reference="2.0-4.0 min"
        isAbnormal={data.lagTime < 2.0 || data.lagTime > 4.0}
      />
      <MetricCard
        label="Peak Thrombin"
        value={data.peakThrombin.toFixed(0)}
        unit="nM"
        reference="150-400 nM"
        isAbnormal={data.peakThrombin > 400}
      />
      <MetricCard
        label="Time to Peak"
        value={data.timeToPeak.toFixed(1)}
        unit="min"
        reference="4.0-8.0 min"
        isAbnormal={data.timeToPeak < 4.0 || data.timeToPeak > 8.0}
      />
      <MetricCard
        label="ETP"
        value={data.etp.toFixed(0)}
        unit="nM·min"
        reference="1000-2000"
        isAbnormal={data.etp > 2000}
      />
    </div>
    <div className="mt-6">
      <div className="flex items-center gap-2 mb-3">
        <Activity className="w-5 h-5 text-primary-600" />
        <h4 className="text-sm font-semibold text-gray-700">Thrombogram</h4>
      </div>
      <ThrombogramChart data={data.thrombogram} />
    </div>
  </Card>
);
