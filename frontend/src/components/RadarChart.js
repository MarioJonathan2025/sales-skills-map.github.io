import React from 'react';
import { RadarChart as RechartsRadar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

const RadarChart = ({ person, skills }) => {
  if (!person || !skills || skills.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 text-gray-500">
        No hay datos disponibles
      </div>
    );
  }

  const data = skills.map(skill => ({
    skill: skill.name,
    value: person.ratings[skill.id] || 0,
    fullMark: 10
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-800">{payload[0].payload.skill}</p>
          <p className="text-emerald-600 font-bold">{payload[0].value}/10</p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={500}>
      <RechartsRadar data={data}>
        <PolarGrid stroke="#cbd5e1" strokeWidth={1.5} />
        <PolarAngleAxis 
          dataKey="skill" 
          tick={{ fill: '#475569', fontSize: 14, fontWeight: 600 }}
        />
        <PolarRadiusAxis 
          angle={90} 
          domain={[0, 10]} 
          tick={{ fill: '#64748b', fontSize: 12 }}
        />
        <Radar 
          name={person.name}
          dataKey="value" 
          stroke="#10b981" 
          fill="#10b981" 
          fillOpacity={0.6}
          strokeWidth={2}
        />
        <Tooltip content={<CustomTooltip />} />
      </RechartsRadar>
    </ResponsiveContainer>
  );
};

export default RadarChart;
