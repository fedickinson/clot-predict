import React, { useState, useEffect } from 'react';

interface RiskGaugeProps {
  score: number;  // 0-100
  riskLevel: 'low' | 'moderate' | 'high';
  confidenceInterval?: number;  // Optional: ± range (e.g., 8 for ±8%)
}

const colorMap = {
  low: '#10b981',
  moderate: '#f59e0b',
  high: '#ef4444',
};

export const RiskGauge: React.FC<RiskGaugeProps> = ({ score, riskLevel, confidenceInterval = 8 }) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const color = colorMap[riskLevel];
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  // Animate score count-up
  useEffect(() => {
    let start = 0;
    const duration = 1500; // 1.5 seconds
    const increment = score / (duration / 16); // ~60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [score]);

  return (
    <div className={`relative flex flex-col items-center ${riskLevel === 'high' ? 'animate-pulse-slow' : ''}`}>
      <svg width="280" height="280" className="transform -rotate-90">
        {/* Background circle */}
        <circle cx="140" cy="140" r={radius} fill="none" stroke="#e5e7eb" strokeWidth="16" />

        {/* Progress circle with animation */}
        <circle
          cx="140"
          cy="140"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="16"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 1.5s ease-out',
          }}
        />

        {/* Glow effect for high risk */}
        {riskLevel === 'high' && (
          <circle
            cx="140"
            cy="140"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="16"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            opacity="0.3"
            style={{
              filter: 'blur(8px)',
              transition: 'stroke-dashoffset 1.5s ease-out',
            }}
          />
        )}
      </svg>

      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="text-7xl font-bold text-gray-900 animate-countUp">
          {animatedScore}
        </div>
        <div className="text-base text-gray-500 mt-1">/ 100</div>
        <div className="text-sm text-gray-400 mt-2">Risk Score</div>
        {confidenceInterval && (
          <div className="text-xs text-gray-500 mt-2 bg-white/90 px-2 py-1 rounded">
            ± {confidenceInterval}% CI
          </div>
        )}
      </div>
    </div>
  );
};
