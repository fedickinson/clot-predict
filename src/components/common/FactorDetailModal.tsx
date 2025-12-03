import { X, TrendingUp, Activity, Database } from 'lucide-react';

interface FactorDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  factor: {
    name: string;
    contribution: number;
    description: string;
    value?: string;
    normalRange?: string;
    dataSource?: 'EMR' | 'CAT Assay' | 'Clinical';
    clinicalContext?: string;
  };
}

export const FactorDetailModal = ({ isOpen, onClose, factor }: FactorDetailModalProps) => {
  if (!isOpen) return null;

  const getDataSourceIcon = () => {
    switch (factor.dataSource) {
      case 'EMR':
        return <Database className="w-4 h-4 text-blue-600" />;
      case 'CAT Assay':
        return <Activity className="w-4 h-4 text-purple-600" />;
      default:
        return <TrendingUp className="w-4 h-4 text-green-600" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {getDataSourceIcon()}
            <h2 className="text-2xl font-bold text-gray-900">{factor.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          {/* Contribution Badge */}
          <div className="flex items-center gap-4">
            <div className="bg-primary-50 border-2 border-primary-200 rounded-lg px-4 py-3">
              <p className="text-sm text-gray-600">Risk Contribution</p>
              <p className="text-3xl font-bold text-primary-600">{factor.contribution}%</p>
            </div>
            <div className="flex-1">
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-600 rounded-full transition-all"
                  style={{ width: `${factor.contribution}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Relative contribution to overall VTE risk score
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">What is this factor?</h3>
            <p className="text-gray-700 leading-relaxed">{factor.description}</p>
          </div>

          {/* Patient Value vs Normal Range */}
          {factor.value && factor.normalRange && (
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Patient Value</h3>
                <p className="text-2xl font-bold text-blue-700">{factor.value}</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-900 mb-2">Normal Range</h3>
                <p className="text-2xl font-bold text-green-700">{factor.normalRange}</p>
              </div>
            </div>
          )}

          {/* Clinical Context */}
          {factor.clinicalContext && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h3 className="font-semibold text-amber-900 mb-2">
                Why does this increase VTE risk?
              </h3>
              <p className="text-gray-700 leading-relaxed">{factor.clinicalContext}</p>
            </div>
          )}

          {/* Data Source */}
          {factor.dataSource && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              {getDataSourceIcon()}
              <span>Data Source: <span className="font-semibold">{factor.dataSource}</span></span>
            </div>
          )}

          {/* SHAP Explanation */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h3 className="font-semibold text-purple-900 mb-2">How we calculated this</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              This contribution percentage is calculated using SHAP (SHapley Additive exPlanations) values,
              which measure how much this specific factor increases or decreases the predicted VTE risk
              compared to the average patient. Higher percentages indicate stronger influence on the final risk score.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
