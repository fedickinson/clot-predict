import React from 'react';
import { Card } from '../common/Card';
import type { TreatmentRecommendation } from '../../types';

interface RecommendationCardProps {
  recommendation: TreatmentRecommendation;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation }) => (
  <div className="space-y-4">
    {/* Primary Recommendation */}
    <Card className="border-2 border-primary-600">
      <div className="flex items-center mb-3">
        <span className="bg-primary-600 text-white px-3 py-1 rounded text-sm font-medium">
          RECOMMENDED
        </span>
      </div>
      <h3 className="text-lg font-semibold mb-2 text-gray-900">Primary Recommendation</h3>
      <p className="text-gray-700 leading-relaxed">{recommendation.primary}</p>
    </Card>

    {/* Alternative Options */}
    {recommendation.alternatives.length > 0 && (
      <Card>
        <h3 className="text-lg font-semibold mb-3 text-gray-900">Alternative Options</h3>
        <ul className="list-disc list-inside space-y-2">
          {recommendation.alternatives.map((alt, i) => (
            <li key={i} className="text-gray-700 leading-relaxed">{alt}</li>
          ))}
        </ul>
      </Card>
    )}

    {/* Monitoring Plan */}
    <Card>
      <h3 className="text-lg font-semibold mb-3 text-gray-900">Monitoring Plan</h3>
      <ul className="list-disc list-inside space-y-2">
        {recommendation.monitoring.map((item, i) => (
          <li key={i} className="text-gray-700 leading-relaxed">{item}</li>
        ))}
      </ul>
    </Card>

    {/* Contraindications */}
    {recommendation.contraindications.length > 0 && (
      <Card className="bg-red-50 border border-red-200">
        <h3 className="text-lg font-semibold mb-3 text-red-800">Contraindications</h3>
        <ul className="list-disc list-inside space-y-2">
          {recommendation.contraindications.map((item, i) => (
            <li key={i} className="text-red-700 leading-relaxed">{item}</li>
          ))}
        </ul>
      </Card>
    )}
  </div>
);
