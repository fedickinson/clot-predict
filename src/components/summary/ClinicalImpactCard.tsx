import { useState } from 'react';
import { DollarSign, TrendingDown, Shield, ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from '../common/Card';
import modelValidation from '../../data/model-validation.json';

interface ClinicalImpactCardProps {
  riskScore: number;
  riskLevel: string;
}

export const ClinicalImpactCard = ({ riskLevel }: ClinicalImpactCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Get baseline VTE risk based on risk level
  const getBaselineRisk = () => {
    if (riskLevel === 'high') return modelValidation.clinicalEvidence.withoutProphylaxis.highRisk;
    if (riskLevel === 'moderate') return modelValidation.clinicalEvidence.withoutProphylaxis.moderateRisk;
    return modelValidation.clinicalEvidence.withoutProphylaxis.lowRisk;
  };

  // Get risk with prophylaxis
  const getRiskWithProphylaxis = () => {
    if (riskLevel === 'high') return modelValidation.clinicalEvidence.withProphylaxis.highRisk;
    if (riskLevel === 'moderate') return modelValidation.clinicalEvidence.withProphylaxis.moderateRisk;
    return modelValidation.clinicalEvidence.withProphylaxis.lowRisk;
  };

  const baselineRisk = getBaselineRisk();
  const riskWithProphylaxis = getRiskWithProphylaxis();
  const absoluteRiskReduction = baselineRisk - riskWithProphylaxis;

  const potentialSavings = Math.round(
    absoluteRiskReduction * modelValidation.economicImpact.vteEventCost
  );

  return (
    <Card className="border-green-200 bg-green-50/30">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-green-100/30 transition-colors rounded-lg"
      >
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-green-600" />
          <div className="text-left">
            <h3 className="text-sm font-semibold text-gray-900">
              Clinical & Economic Impact
            </h3>
            <p className="text-xs text-gray-600">
              Estimated outcomes and cost savings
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
          {/* Clinical Outcomes */}
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center gap-2 mb-3">
              <TrendingDown className="w-4 h-4 text-blue-600" />
              <h4 className="font-semibold text-sm text-gray-900">Clinical Outcomes</h4>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Without Prophylaxis:</span>
                <span className="font-bold text-red-600">
                  {(baselineRisk * 100).toFixed(0)}% VTE Risk
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">With Recommended Prophylaxis:</span>
                <span className="font-bold text-green-600">
                  {(riskWithProphylaxis * 100).toFixed(0)}% VTE Risk
                </span>
              </div>
              <div className="h-px bg-gray-200 my-2"></div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">Absolute Risk Reduction:</span>
                <span className="font-bold text-blue-600">
                  {(absoluteRiskReduction * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          </div>

          {/* Economic Impact */}
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center gap-2 mb-3">
              <DollarSign className="w-4 h-4 text-green-600" />
              <h4 className="font-semibold text-sm text-gray-900">Economic Impact</h4>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Cost of VTE Event:</span>
                <span className="font-medium text-gray-900">
                  ${modelValidation.economicImpact.vteEventCost.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Thrombogram + AI Analysis:</span>
                <span className="font-medium text-gray-900">
                  ${modelValidation.economicImpact.totalTestCost}
                </span>
              </div>
              <div className="h-px bg-gray-200 my-2"></div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">Potential Savings per Patient:</span>
                <span className="font-bold text-green-600 text-lg">
                  ${potentialSavings.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* ROI Calculation */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-900">
              <span className="font-semibold">ROI Analysis:</span> For every ${modelValidation.economicImpact.totalTestCost} invested in thrombogram testing and AI analysis,
              the potential healthcare cost savings from preventing VTE events is ${potentialSavings.toLocaleString()},
              representing a {Math.round(potentialSavings / modelValidation.economicImpact.totalTestCost)}x return on investment
              for {riskLevel}-risk patients.
            </p>
          </div>

          {/* Clinical Note */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-xs text-amber-900">
              <span className="font-semibold">Note:</span> These estimates are based on population-level data from clinical studies.
              Individual patient outcomes may vary. Cost savings calculations assume prevention of VTE events through appropriate prophylaxis.
            </p>
          </div>
        </div>
      )}
    </Card>
  );
};
