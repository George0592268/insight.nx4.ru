import React from 'react';
import { Idea } from '../types';
import { ArrowRight, Activity, Zap } from 'lucide-react';

interface IdeaCardProps {
  idea: Idea;
  isSelected: boolean;
  onClick: () => void;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea, isSelected, onClick }) => {
  const priorityColor = {
    High: "bg-rose-100 text-rose-700 border-rose-200",
    Medium: "bg-amber-100 text-amber-700 border-amber-200",
    Low: "bg-emerald-100 text-emerald-700 border-emerald-200",
  }[idea.priority];

  return (
    <div
      onClick={onClick}
      className={`relative p-5 rounded-xl border transition-all duration-300 cursor-pointer group ${
        isSelected
          ? "border-blue-500 bg-blue-50/50 shadow-lg shadow-blue-500/10 ring-1 ring-blue-500"
          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide border ${priorityColor}`}>
          {idea.priority} Приоритет
        </span>
        <div className="flex items-center text-slate-400 text-xs gap-1">
          <Activity className="w-3 h-3" />
          <span>Влияние: {idea.estimatedImpact}/10</span>
        </div>
      </div>

      <h3 className="text-base font-bold text-slate-900 mb-2 leading-tight group-hover:text-blue-700 transition-colors">
        {idea.problem}
      </h3>
      
      <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed mb-4">
        {idea.solution}
      </p>

      <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
         <div className="flex gap-2">
            {idea.rootCauses.slice(0, 1).map((cause, i) => (
                <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded truncate max-w-[120px]">
                    {cause}
                </span>
            ))}
         </div>
         {idea.isAnalyzed ? (
            <div className="flex items-center text-xs font-medium text-emerald-600 gap-1">
                <Zap className="w-3 h-3 fill-current" />
                Готово
            </div>
         ) : (
            <ArrowRight className={`w-4 h-4 text-slate-300 group-hover:text-blue-500 transform group-hover:translate-x-1 transition-all`} />
         )}
      </div>
    </div>
  );
};

export default IdeaCard;