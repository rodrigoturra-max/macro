
import React from 'react';
import { PestelSection } from '../types';

interface AnalysisCardProps {
  section: PestelSection;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ section }) => {
  const getIcon = (category: string) => {
    switch (category) {
      case 'Political': return '🏛️';
      case 'Economic': return '📈';
      case 'Social': return '👥';
      case 'Technological': return '💻';
      case 'Environmental': return '🌿';
      case 'Legal': return '⚖️';
      default: return '📍';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'bg-red-100 text-red-700 border-red-200';
    if (score >= 5) return 'bg-amber-100 text-amber-700 border-amber-200';
    return 'bg-emerald-100 text-emerald-700 border-emerald-200';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-5 border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getIcon(section.category)}</span>
          <h3 className="font-bold text-slate-800 text-lg">{section.title}</h3>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getScoreColor(section.impactScore)}`}>
          Impacto: {section.impactScore}/10
        </div>
      </div>
      <div className="p-5">
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          {section.content}
        </p>
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Principais Tendências</h4>
          <ul className="space-y-1">
            {section.keyTrends.map((trend, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="text-emerald-500 mt-1">•</span>
                {trend}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AnalysisCard;
