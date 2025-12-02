import React, { useState } from 'react';
import Header from './components/Header';
import TokenForm from './components/TokenForm';
import TokenDisplay from './components/TokenDisplay';
import TokenHistory from './components/TokenHistory';
import { TokenOptions, GenerationState, TokenHistoryItem } from './types';
import { generateTokenImage } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<GenerationState>({
    isLoading: false,
    image: null,
    error: null,
    currentId: null,
  });

  const [history, setHistory] = useState<TokenHistoryItem[]>([]);

  const handleGenerate = async (options: TokenOptions) => {
    setState({ isLoading: true, image: null, error: null, currentId: null });

    try {
      const imageUrl = await generateTokenImage(options);
      
      const newItem: TokenHistoryItem = {
        id: Date.now().toString(),
        image: imageUrl,
        timestamp: Date.now(),
        options: { ...options }
      };

      setHistory(prev => [newItem, ...prev]);

      setState({
        isLoading: false,
        image: imageUrl,
        error: null,
        currentId: newItem.id,
      });
    } catch (error: any) {
      setState({
        isLoading: false,
        image: null,
        error: error.message || "Ocorreu um erro inesperado.",
        currentId: null,
      });
    }
  };

  const handleSelectHistory = (item: TokenHistoryItem) => {
    setState(prev => ({
      ...prev,
      image: item.image,
      error: null,
      currentId: item.id,
      isLoading: false
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-rpg-accent selection:text-white">
      <Header />

      <main className="max-w-7xl mx-auto p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input Form */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
             <div className="lg:sticky lg:top-6 space-y-6">
                <div className="prose prose-invert">
                  <h3 className="text-xl font-serif text-slate-300">Criação de Personagem</h3>
                  <p className="text-slate-500 text-sm">
                    Descreva seu herói ou vilão para gerar um token único com vista isométrica.
                  </p>
                </div>
                <TokenForm onSubmit={handleGenerate} isLoading={state.isLoading} />
             </div>
          </div>

          {/* Right Column: Preview & Result */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col">
            <div className="flex-grow">
              <TokenDisplay 
                image={state.image} 
                error={state.error} 
                isLoading={state.isLoading} 
              />
            </div>
            
            {/* History Section */}
            <TokenHistory 
              history={history} 
              onSelect={handleSelectHistory} 
              selectedId={state.currentId} 
            />
          </div>

        </div>
      </main>

      <footer className="mt-12 py-8 border-t border-slate-800 text-center text-slate-600 text-sm">
        <p>© {new Date().getFullYear()} TokenForge RPG. Desenvolvido com Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;
