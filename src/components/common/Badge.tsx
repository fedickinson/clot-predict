import React from 'react';

interface BadgeProps {
  text: string;
  variant: 'low' | 'moderate' | 'high';
}

const colorMap = {
  low: 'bg-green-100 text-green-800',
  moderate: 'bg-amber-100 text-amber-800',
  high: 'bg-red-100 text-red-800',
};

export const Badge: React.FC<BadgeProps> = ({ text, variant }) => (
  <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorMap[variant]}`}>
    {text}
  </span>
);
