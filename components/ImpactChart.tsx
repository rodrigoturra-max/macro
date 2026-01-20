
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { PestelSection } from '../types';

interface ImpactChartProps {
  sections: PestelSection[];
}

const ImpactChart: React.FC<ImpactChartProps> = ({ sections }) => {
  const data = sections.map(s => ({
    name: s.title,
    score: s.impactScore,
    full: 10
  }));

  const colors = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-[350px]">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="text-indigo-500">📊</span> Distribuição de Impacto (PESTEL)
        </h3>
        <ResponsiveContainer width="100%" height="90%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
            <Radar
              name="Impacto"
              dataKey="score"
              stroke="#4f46e5"
              fill="#4f46e5"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-[350px]">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="text-indigo-500">📉</span> Intensidade por Categoria
        </h3>
        <ResponsiveContainer width="100%" height="90%">
          <BarChart data={data} layout="vertical" margin={{ left: 10, right: 30 }}>
            <XAxis type="number" domain={[0, 10]} hide />
            <YAxis dataKey="name" type="category" width={80} tick={{ fill: '#64748b', fontSize: 11 }} />
            <Tooltip 
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="score" radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ImpactChart;
