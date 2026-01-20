
import React, { useState } from 'react';
import { performMacroAnalysis } from './services/geminiService';
import { AnalysisResult } from './types';
import AnalysisCard from './components/AnalysisCard';
import ChatBot from './components/ChatBot';
import ImpactChart from './components/ImpactChart';

const App: React.FC = () => {
  const [segment, setSegment] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent, customSegment?: string) => {
    if (e) e.preventDefault();
    const targetSegment = customSegment || segment;
    if (!targetSegment.trim()) return;

    if (customSegment) setSegment(customSegment);

    setLoading(true);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const data = await performMacroAnalysis(targetSegment);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Ocorreu um erro ao realizar a busca. Verifique sua conexão ou tente outro segmento.");
    } finally {
      setLoading(false);
    }
  };

  const suggestionQuestions = [
    "Quais as maiores ameaças tecnológicas para este setor?",
    "Como o cenário econômico atual afeta as margens de lucro?",
    "Existem novas regulamentações previstas para 2025?"
  ];

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setResult(null)}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-100">
              M
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-800">
              MacroScope AI
            </h1>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-indigo-600 transition-colors">PESTEL Guide</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Sobre</a>
            <a href="#" className="hover:text-indigo-600 transition-colors text-indigo-600 font-bold border-b-2 border-indigo-600">Macro Analysis</a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-12">
        {/* Intro */}
        {!result && !loading && (
          <div className="text-center max-w-2xl mx-auto mb-12 animate-in fade-in duration-700">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Entenda o cenário macro do seu negócio em segundos
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Analise tendências políticas, econômicas e tecnológicas usando IA de última geração e dados em tempo real do Google Search.
            </p>
          </div>
        )}

        {/* Input Bar Main */}
        <div className={`max-w-2xl mx-auto transition-all duration-500 ${result ? 'mb-12 scale-95 opacity-50 hover:opacity-100' : 'mb-24'}`}>
          <form onSubmit={(e) => handleAnalyze(e)} className="relative group">
            <input
              type="text"
              value={segment}
              onChange={(e) => setSegment(e.target.value)}
              placeholder="Ex: Carros Elétricos no Brasil, Varejo de Luxo..."
              className="w-full pl-6 pr-32 py-5 bg-white border-2 border-slate-200 rounded-2xl shadow-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all text-lg placeholder:text-slate-400 group-hover:border-slate-300"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-3 top-3 bottom-3 bg-indigo-600 text-white px-6 rounded-xl font-bold hover:bg-indigo-700 transition-all active:scale-95 flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Analisar
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </>
              )}
            </button>
          </form>
          {error && <p className="mt-4 text-center text-red-500 text-sm font-medium">{error}</p>}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
              <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Consultando especialistas...</h3>
            <p className="text-slate-500 text-center max-w-sm">
              Estamos analisando dados do Google Search e cruzando tendências mundiais para o seu segmento.
            </p>
          </div>
        )}

        {/* Result State */}
        {result && !loading && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-700">
            {/* Summary */}
            <div className="bg-indigo-50 border border-indigo-100 p-8 rounded-3xl mb-12">
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Resumo Estratégico
                </span>
                <h2 className="text-2xl font-bold text-indigo-900">{result.segment}</h2>
              </div>
              <p className="text-indigo-800/80 text-lg leading-relaxed">
                {result.summary}
              </p>
            </div>

            {/* Visualizations */}
            <ImpactChart sections={result.sections} />

            {/* PESTEL Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {result.sections.map((section, idx) => (
                <AnalysisCard key={idx} section={section} />
              ))}
            </div>

            {/* Sources */}
            {result.sources && result.sources.length > 0 && (
              <div className="bg-slate-100 p-6 rounded-2xl mb-12">
                <h4 className="text-sm font-bold text-slate-500 mb-4 uppercase flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                  </svg>
                  Fontes de Grounding (Google Search)
                </h4>
                <div className="flex flex-wrap gap-3">
                  {result.sources.map((source, idx) => (
                    <a
                      key={idx}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white px-4 py-2 rounded-xl text-xs font-medium text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 transition-all flex items-center gap-2"
                    >
                      {source.title.slice(0, 40)}...
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* NEW: Bottom Search and Deep Dive Field */}
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <svg className="w-64 h-64 text-white" fill="currentColor" viewBox="0 0 24 24">
                   <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                </svg>
              </div>
              
              <div className="relative z-10 max-w-3xl mx-auto text-center">
                <h3 className="text-3xl font-bold mb-4">Aprofunde sua Visão Estratégica</h3>
                <p className="text-indigo-100 text-lg mb-10 opacity-90">
                  A análise macro é apenas o começo. Inicie uma nova busca ou use nosso chat para tirar dúvidas específicas sobre este setor.
                </p>

                <div className="mb-10">
                  <form onSubmit={(e) => handleAnalyze(e)} className="flex flex-col md:flex-row gap-3">
                    <input
                      type="text"
                      onChange={(e) => setSegment(e.target.value)}
                      placeholder="Analisar outro mercado ou nicho..."
                      className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur-sm transition-all"
                    />
                    <button 
                      type="submit"
                      disabled={loading}
                      className="bg-white text-indigo-900 px-8 py-4 rounded-2xl font-bold hover:bg-indigo-50 transition-colors active:scale-95 disabled:opacity-50"
                    >
                      {loading ? "Processando..." : "Nova Busca"}
                    </button>
                  </form>
                </div>

                <div className="pt-8 border-t border-white/10">
                  <h4 className="text-sm font-semibold text-white/50 uppercase tracking-widest mb-6">Sugestões de Perguntas para o Chat</h4>
                  <div className="flex flex-col md:flex-row gap-4 justify-center">
                    {suggestionQuestions.map((q, idx) => (
                      <button 
                        key={idx}
                        className="bg-white/5 border border-white/10 px-5 py-3 rounded-xl text-sm hover:bg-white/10 transition-colors text-left md:text-center"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <ChatBot />

      {/* Footer sticky message */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200 p-3 text-center text-xs text-slate-500 font-medium z-40">
        MacroScope AI © 2025 - Inteligência Competitiva de Alto Nível.
      </div>
    </div>
  );
};

export default App;
