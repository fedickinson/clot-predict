import React from 'react';
import { Card } from '../common/Card';

interface KhoranaComparisonProps {
  khoranaScore: number;
  catScore: number;
  riskLevel: string;
}

const getRiskLevelText = (khoranaScore: number): string => {
  if (khoranaScore === 0) return 'Low Risk';
  if (khoranaScore >= 3) return 'High Risk';
  return 'Intermediate Risk';
};

export const KhoranaComparison: React.FC<KhoranaComparisonProps> = ({
  khoranaScore,
  catScore,
  riskLevel
}) => {
  const khoranaRiskLevel = getRiskLevelText(khoranaScore);

  return (
    <Card className="bg-blue-50 border border-blue-200">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">Model Comparison</h3>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <div className="text-sm text-gray-600 mb-1">Khorana Score</div>
          <div className="text-4xl font-bold text-gray-900 mb-1">{khoranaScore}<span className="text-2xl text-gray-500">/6</span></div>
          <div className="text-sm text-amber-600 font-medium">{khoranaRiskLevel}</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-gray-600 mb-1">ClotPredict Score</div>
          <div className="text-4xl font-bold text-gray-900 mb-1">{catScore}<span className="text-2xl text-gray-500">/100</span></div>
          <div className={`text-sm font-medium capitalize ${
            riskLevel === 'high' ? 'text-red-600' : riskLevel === 'moderate' ? 'text-amber-600' : 'text-green-600'
          }`}>
            {riskLevel} Risk
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-700 bg-white p-3 rounded">
        <strong>Key Insight:</strong> CAT-enhanced prediction identifies elevated risk that may be missed by traditional scoring systems.
      </p>
    </Card>
  );
};
