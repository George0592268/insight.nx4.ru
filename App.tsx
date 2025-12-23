import React, { useState } from 'react';
import Onboarding from './components/Onboarding';
import IdeaCard from './components/IdeaCard';
import IdeaDetail from './components/IdeaDetail';
import { OnboardingData, Idea, TabType } from './types';
import { generateIdeas, generateDeepAnalysis, generateLandingPageCopy } from './services/geminiService';
import { Sparkles, LayoutGrid, AlertCircle, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<Idea | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('audit');
  const [analyzingIds, setAnalyzingIds] = useState<Set<string>>(new Set());
  const [landingLoading, setLandingLoading] = useState(false);

  const handleOnboardingComplete = async (data: OnboardingData) => {
    setOnboardingData(data);
    setLoading(true);
    setLoadingMessage('Консультируемся с оракулом...');
    setError('');

    try {
      const generatedIdeas = await generateIdeas(data.apiKey, data.role, data.context, data.industries);
      setIdeas(generatedIdeas);
    } catch (err: any) {
      setError(err.message || 'Что-то пошло не так.');
    } finally {
      setLoading(false);
    }
  };

  const handleIdeaSelect = async (idea: Idea) => {
    setSelectedIdea(idea);
    
    // Auto-analyze if not done yet
    if (!idea.isAnalyzed && !analyzingIds.has(idea.id) && onboardingData?.apiKey) {
      setAnalyzingIds(prev => new Set(prev).add(idea.id));
      
      try {
        const analysis = await generateDeepAnalysis(onboardingData.apiKey, idea);
        const updatedIdea = { ...idea, analysis, isAnalyzed: true };
        
        // Update list
        setIdeas(prev => prev.map(i => i.id === idea.id ? updatedIdea : i));
        // Update selected if still selected
        setSelectedIdea(current => current?.id === idea.id ? updatedIdea : current);
      } catch (err) {
        console.error(err);
      } finally {
        setAnalyzingIds(prev => {
            const next = new Set(prev);
            next.delete(idea.id);
            return next;
        });
      }
    }
  };

  const handleGenerateLanding = async () => {
    if (!selectedIdea || !onboardingData?.apiKey) return;
    setLandingLoading(true);
    try {
        const copy = await generateLandingPageCopy(onboardingData.apiKey, selectedIdea);
        console.log(copy);
        alert("Лендинг сгенерирован! Проверьте консоль браузера для полного Markdown текста.");
    } catch(e) {
        alert("Не удалось сгенерировать лендинг.");
    } finally {
        setLandingLoading(false);
    }
  };

  if (!onboardingData) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-20">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <Sparkles className="text-white w-4 h-4" />
           </div>
           <div>
               <h1 className="font-bold text-slate-900 text-lg leading-none">IdeaForge</h1>
               <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Powered by OpenRouter</p>
           </div>
        </div>
        <button 
            onClick={() => window.location.reload()}
            className="text-sm text-slate-500 hover:text-slate-900 flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-slate-100 transition-colors"
        >
            <RefreshCw className="w-4 h-4" />
            Заново
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Sidebar - Idea List */}
        <aside className="w-[400px] border-r border-slate-200 bg-white flex flex-col shrink-0 z-10">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
               <div className="flex items-center gap-2 text-slate-700 font-semibold">
                  <LayoutGrid className="w-4 h-4" />
                  Сгенерированные идеи ({ideas.length})
               </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                {loading && (
                    <div className="flex flex-col items-center justify-center h-40 text-slate-400 animate-pulse">
                        <Sparkles className="w-8 h-8 mb-2 text-blue-400" />
                        <span className="text-sm">{loadingMessage}</span>
                    </div>
                )}
                
                {error && (
                    <div className="p-4 bg-rose-50 text-rose-600 rounded-lg text-sm flex gap-2 items-start">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        {error}
                    </div>
                )}

                {ideas.map(idea => (
                    <div key={idea.id} className="relative">
                        <IdeaCard 
                            idea={idea} 
                            isSelected={selectedIdea?.id === idea.id}
                            onClick={() => handleIdeaSelect(idea)}
                        />
                        {analyzingIds.has(idea.id) && (
                            <div className="absolute top-2 right-2">
                                <span className="flex h-2 w-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </aside>

        {/* Main Panel - Details */}
        <main className="flex-1 p-6 bg-slate-50 overflow-hidden relative">
            {selectedIdea ? (
                selectedIdea.isAnalyzed ? (
                    <IdeaDetail 
                        idea={selectedIdea} 
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                        onGenerateLanding={handleGenerateLanding}
                        isGeneratingLanding={landingLoading}
                    />
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400">
                        <div className="w-16 h-16 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin mb-6"></div>
                        <h3 className="text-xl font-semibold text-slate-700 mb-2">Анализируем стратегию...</h3>
                        <p className="max-w-md text-center">ИИ проводит глубокий аудит, составляет финансовый прогноз и дорожную карту.</p>
                    </div>
                )
            ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-400">
                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                        <LayoutGrid className="w-10 h-10 text-slate-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-600">Идея не выбрана</h3>
                    <p>Выберите идею из списка слева для просмотра детального анализа.</p>
                </div>
            )}
        </main>
      </div>
    </div>
  );
};

export default App;