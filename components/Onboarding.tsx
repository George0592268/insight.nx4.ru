import React, { useState } from 'react';
import IndustryTree from './IndustryTree';
import { OnboardingData } from '../types';
import { Rocket, Sparkles, Briefcase, Key } from 'lucide-react';

interface OnboardingProps {
  onComplete: (data: OnboardingData) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  // Pre-filled key for user convenience
  const [apiKey, setApiKey] = useState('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');
  const [role, setRole] = useState('');
  const [context, setContext] = useState('');
  const [industries, setIndustries] = useState<string[]>([]);
  const [step, setStep] = useState(1);

  const handleNext = () => {
    if (step === 1 && role && context && apiKey) setStep(2);
    else if (step === 2 && industries.length > 0) {
      onComplete({ apiKey, role, context, industries });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-2xl w-full rounded-2xl shadow-xl border border-slate-100 overflow-hidden flex flex-col md:flex-row">
        
        {/* Left decoration */}
        <div className="bg-slate-900 p-8 flex flex-col justify-between md:w-1/3 min-h-[300px]">
           <div>
             <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                <Sparkles className="text-white w-6 h-6" />
             </div>
             <h1 className="text-2xl font-bold text-white mb-2">IdeaForge AI</h1>
             <p className="text-slate-400 text-sm">Превращаем идеи в работающие бизнес-стратегии.</p>
           </div>
           
           <div className="space-y-4 mt-8 md:mt-0">
             <div className={`flex items-center gap-3 text-sm ${step === 1 ? 'text-white' : 'text-slate-500'}`}>
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs ${step === 1 ? 'border-blue-500 bg-blue-500' : 'border-slate-600'}`}>1</div>
                Контекст
             </div>
             <div className={`flex items-center gap-3 text-sm ${step === 2 ? 'text-white' : 'text-slate-500'}`}>
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs ${step === 2 ? 'border-blue-500 bg-blue-500' : 'border-slate-600'}`}>2</div>
                Отрасли
             </div>
           </div>
        </div>

        {/* Right Form */}
        <div className="p-8 md:w-2/3 flex flex-col">
          <div className="flex-1">
            {step === 1 ? (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="text-xl font-bold text-slate-900">Начнем с основ</h2>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">OpenRouter API Key</label>
                  <div className="relative">
                      <Key className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                      <input
                      type="password"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="sk-or-..."
                      className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Ваша Роль</label>
                  <div className="relative">
                      <Briefcase className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                      <input
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="напр. Директор по продажам, Основатель"
                      className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Бизнес-контекст</label>
                  <textarea
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder="Опишите текущую ситуацию, доступные ресурсы или проблему, которую хотите решить..."
                    rows={4}
                    className="w-full p-4 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none text-sm"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="text-xl font-bold text-slate-900">Выберите целевые отрасли</h2>
                {/* Removed complex flex/height restrictions here to prevent button hiding */}
                <div className="max-h-[400px]">
                   <IndustryTree selected={industries} onChange={setIndustries} />
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex justify-end pt-4 border-t border-slate-50 md:border-none">
            <button
              onClick={handleNext}
              disabled={step === 1 ? (!role || !context || !apiKey) : (industries.length === 0)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {step === 1 ? 'Далее' : 'Сгенерировать'}
              <Rocket className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;