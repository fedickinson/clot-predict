import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { FactorDetailModal } from './FactorDetailModal';
import type { RiskFactor } from '../../types';

interface FactorBreakdownChartProps {
  factors: RiskFactor[];
  onFactorClick?: (factor: RiskFactor) => void;
}

export const FactorBreakdownChart: React.FC<FactorBreakdownChartProps> = ({ factors, onFactorClick }) => {
  const [selectedFactor, setSelectedFactor] = useState<RiskFactor | null>(null);
  const sortedFactors = [...factors].sort((a, b) => b.contribution - a.contribution);

  // Color bars based on contribution level
  const getBarColor = (contribution: number) => {
    if (contribution >= 20) return '#ef4444'; // High - Red
    if (contribution >= 10) return '#f59e0b'; // Medium - Amber
    return '#10b981'; // Low - Green
  };

  const handleBarClick = (data: any) => {
    if (data && data.activePayload && data.activePayload[0]) {
      const factor = data.activePayload[0].payload;
      setSelectedFactor(factor);
      if (onFactorClick) {
        onFactorClick(factor);
      }
    }
  };

  return (
    <>
      <div className="relative group">
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={sortedFactors}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 160, bottom: 5 }}
            onClick={handleBarClick}
          >
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis
              dataKey="name"
              type="category"
              width={155}
              tick={{ fontSize: 12, cursor: 'pointer' }}
            />
            <Tooltip
              contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              formatter={(value: number) => [`${value}%`, 'Contribution']}
              cursor={{ fill: 'rgba(0, 61, 130, 0.1)' }}
            />
            <Bar dataKey="contribution" animationDuration={1200} cursor="pointer">
              {sortedFactors.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={getBarColor(entry.contribution)}
                  className="hover:opacity-80 transition-opacity"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="absolute bottom-2 right-2 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 px-2 py-1 rounded">
          Click on any bar to see details
        </div>
      </div>

      <FactorDetailModal
        isOpen={selectedFactor !== null}
        onClose={() => setSelectedFactor(null)}
        factor={selectedFactor || {
          name: '',
          contribution: 0,
          description: '',
        }}
      />
    </>
  );
};
