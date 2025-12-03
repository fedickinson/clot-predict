import { useState } from 'react';
import { ChevronDown, ChevronUp, Shield, Award, Database, TrendingUp } from 'lucide-react';
import { Card } from '../common/Card';
import modelValidation from '../../data/model-validation.json';

export const ModelInfoPanel = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card className="border-blue-200 bg-blue-50/50">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-blue-100/50 transition-colors rounded-lg"
      >
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-blue-600" />
          <div className="text-left">
            <h3 className="text-sm font-semibold text-gray-900">
              Model Validation Information
            </h3>
            <p className="text-xs text-gray-600">
              Clinical validation and performance metrics
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 space-y-4 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {/* Training Data */}
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <Database className="w-4 h-4 text-blue-600" />
                <h4 className="font-semibold text-sm text-gray-900">Training Data</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Patient Cohort:</span>
                  <span className="font-medium text-gray-900">
                    {modelValidation.trainingData.patientCount} patients
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Institution:</span>
                  <span className="font-medium text-gray-900">
                    {modelValidation.trainingData.institution}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Study Period:</span>
                  <span className="font-medium text-gray-900">
                    {modelValidation.trainingData.dateRange}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">VTE Events:</span>
                  <span className="font-medium text-gray-900">
                    {modelValidation.trainingData.vteEvents} events
                  </span>
                </div>
              </div>
            </div>

            {/* Model Performance */}
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <h4 className="font-semibold text-sm text-gray-900">Model Performance</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">AUC (ClotPredict):</span>
                  <span className="font-bold text-green-600">
                    {modelValidation.modelPerformance.auc.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">AUC (Khorana):</span>
                  <span className="font-medium text-gray-700">
                    {modelValidation.modelPerformance.khoranaAuc.toFixed(2)}
                  </span>
                </div>
                <div className="h-px bg-gray-200 my-2"></div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sensitivity:</span>
                  <span className="font-medium text-gray-900">
                    {(modelValidation.modelPerformance.sensitivity * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Specificity:</span>
                  <span className="font-medium text-gray-900">
                    {(modelValidation.modelPerformance.specificity * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Clinical Validation Status */}
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-4 h-4 text-amber-600" />
              <h4 className="font-semibold text-sm text-gray-900">Clinical Validation</h4>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <span className="text-gray-600">Status:</span>
                <span className="font-medium text-amber-600">
                  {modelValidation.validation.status}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-gray-600">Institutions:</span>
                <div className="flex-1">
                  {modelValidation.validation.institutions.map((inst, idx) => (
                    <div key={idx} className="font-medium text-gray-900">
                      • {inst}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Publications:</span>
                <span className="font-medium text-gray-900">
                  {modelValidation.validation.publicationsCount} peer-reviewed studies
                </span>
              </div>
            </div>
          </div>

          {/* Key Insight */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-900">
              <span className="font-semibold">Key Insight:</span> ClotPredict achieves{' '}
              {((modelValidation.modelPerformance.auc - modelValidation.modelPerformance.khoranaAuc) * 100).toFixed(0)}%{' '}
              better AUC than the Khorana score by incorporating CAT assay data and advanced machine learning,
              providing more accurate VTE risk stratification for cancer patients.
            </p>
          </div>
        </div>
      )}
    </Card>
  );
};
