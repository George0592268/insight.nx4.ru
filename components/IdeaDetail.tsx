import React from 'react';
import { Idea, TabType } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { FileText, Layers, Map as MapIcon, DollarSign, Download, ArrowRightCircle, Target, CheckCircle } from 'lucide-react';

interface IdeaDetailProps {
  idea: Idea;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onGenerateLanding: () => void;
  isGeneratingLanding: boolean;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const IdeaDetail: React.FC<IdeaDetailProps> = ({ 
  idea, 
  activeTab, 
  setActiveTab, 
  onGenerateLanding,
  isGeneratingLanding 
}) => {
  if (!idea.analysis) return null;

  const { audit, modules, roadmap, investor, marketData } = idea.analysis;

  const renderContent = () => {
    switch (activeTab) {
      case 'audit':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-rose-600 uppercase tracking-wider flex items-center gap-2">
                  <Target className="w-4 h-4" /> Ключевые проблемы
                </h4>
                {audit.problems.map((p, i) => (
                  <div key={i} className="bg-rose-50 p-4 rounded-lg border border-rose-100">
                    <h5 className="font-bold text-rose-900 text-sm mb-1">{p.title}</h5>
                    <p className="text-sm text-rose-800 mb-2">{p.description}</p>
                    <div className="text-xs text-rose-600 font-medium">Корень проблемы: {p.rootCause}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-emerald-600 uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Решения
                </h4>
                {audit.solutions.map((s, i) => (
                  <div key={i} className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
                    <h5 className="font-bold text-emerald-900 text-sm mb-1">{s.title}</h5>
                    <p className="text-sm text-emerald-800">{s.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'modules':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Модуль</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Часы</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Кост ($)</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Важность</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {modules.map((m, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{m.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{m.hours}ч</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">${m.cost.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          m.priority === 'High' ? 'bg-rose-100 text-rose-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {m.priority}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="h-64 mt-6 bg-white p-4 rounded-xl border border-slate-200 flex flex-col">
              <h4 className="text-sm font-medium text-slate-500 mb-4 shrink-0">Распределение затрат</h4>
              <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={modules}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{fontSize: 10}} interval={0} />
                    <YAxis tick={{fontSize: 10}} />
                    <Tooltip 
                      contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                      formatter={(value: number) => [`$${value}`, 'Стоимость']}
                    />
                    <Bar dataKey="cost" radius={[4, 4, 0, 0]}>
                      {modules.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );

      case 'roadmap':
        return (
          <div className="space-y-8 animate-fadeIn">
             <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200"></div>
                {roadmap.map((phase, i) => (
                  <div key={i} className="relative pl-12 pb-8 last:pb-0 group">
                    <div className="absolute left-1.5 top-2 w-5 h-5 -ml-px bg-white border-2 border-blue-500 rounded-full z-10 group-hover:scale-110 transition-transform"></div>
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-lg font-bold text-slate-900">{phase.phase}</h4>
                        <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-600">{phase.duration}</span>
                      </div>
                      <ul className="space-y-2">
                        {phase.tasks.map((task, tIdx) => (
                          <li key={tIdx} className="flex items-start gap-2 text-sm text-slate-600">
                            <ArrowRightCircle className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        );

      case 'investor':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-indigo-50 p-6 rounded-xl text-center border border-indigo-100">
                <div className="text-xs text-indigo-500 font-bold uppercase mb-1">Оценка</div>
                <div className="text-2xl font-black text-indigo-900">{investor.value}</div>
              </div>
              <div className="bg-emerald-50 p-6 rounded-xl text-center border border-emerald-100">
                <div className="text-xs text-emerald-500 font-bold uppercase mb-1">Ожид. ROI</div>
                <div className="text-2xl font-black text-emerald-900">{investor.roi}</div>
              </div>
              <div className="bg-amber-50 p-6 rounded-xl text-center border border-amber-100">
                <div className="text-xs text-amber-500 font-bold uppercase mb-1">Объем рынка</div>
                <div className="text-2xl font-black text-amber-900">{investor.marketSize}</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 flex flex-col">
              <h4 className="text-sm font-medium text-slate-500 mb-6 shrink-0">Анализ рыночного потенциала</h4>
              <div className="h-64 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={marketData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {marketData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{borderRadius: '8px', border: 'none'}}
                        formatter={(value: number, name: string) => [value, name]}
                      />
                    </PieChart>
                 </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 mt-4 flex-wrap shrink-0">
                  {marketData.map((entry, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs">
                       <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                       <span className="text-slate-600">{entry.name}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-start">
        <div>
           <h2 className="text-2xl font-bold text-slate-900">{idea.problem}</h2>
           <p className="text-slate-500 text-sm mt-1 max-w-2xl">{idea.solution}</p>
        </div>
        <button 
          onClick={onGenerateLanding}
          disabled={isGeneratingLanding}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-70"
        >
          {isGeneratingLanding ? (
             <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
             <div className="flex items-center gap-2">
                 <Download className="w-4 h-4" />
             </div>
          )}
          {isGeneratingLanding ? "Генерация..." : "Создать Лендинг"}
        </button>
      </div>

      <div className="flex border-b border-slate-200 px-6 gap-6 overflow-x-auto">
        {[
            { id: 'audit', icon: FileText, label: 'Аудит' },
            { id: 'modules', icon: Layers, label: 'Модули' },
            { id: 'roadmap', icon: MapIcon, label: 'Роадмап' },
            { id: 'investor', icon: DollarSign, label: 'Инвестор' }
        ].map(tab => (
            <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex items-center gap-2 py-4 text-sm font-medium border-b-2 transition-all ${
                    activeTab === tab.id 
                    ? 'border-blue-600 text-blue-600' 
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
                }`}
            >
                <tab.icon className="w-4 h-4" />
                {tab.label}
            </button>
        ))}
      </div>

      <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
        {renderContent()}
      </div>
    </div>
  );
};

export default IdeaDetail;