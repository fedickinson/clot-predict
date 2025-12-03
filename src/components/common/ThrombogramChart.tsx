import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { ThrombogramPoint } from '../../types';

interface ThrombogramChartProps {
  data: ThrombogramPoint[];
}

export const ThrombogramChart: React.FC<ThrombogramChartProps> = ({ data }) => (
  <ResponsiveContainer width="100%" height={400}>
    <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
      {/* Reference range shading (normal zone: 150-400 nM) */}
      <defs>
        <linearGradient id="normalZone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10b981" stopOpacity={0.1} />
          <stop offset="100%" stopColor="#10b981" stopOpacity={0.05} />
        </linearGradient>
      </defs>
      <XAxis
        dataKey="time"
        label={{ value: 'Time (min)', position: 'insideBottom', offset: -10, style: { fontSize: 14 } }}
        tick={{ fontSize: 12 }}
      />
      <YAxis
        label={{ value: 'Thrombin (nM)', angle: -90, position: 'insideLeft', style: { fontSize: 14 } }}
        tick={{ fontSize: 12 }}
      />
      <Tooltip
        contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
        labelStyle={{ fontWeight: 'bold' }}
      />
      <Line
        type="monotone"
        dataKey="thrombin"
        stroke="#003d82"
        strokeWidth={3}
        dot={false}
        animationDuration={1500}
      />
    </LineChart>
  </ResponsiveContainer>
);
