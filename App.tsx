
import React from 'react';
import { useGameLogic } from './hooks/useGameLogic';
import GameWindow from './components/GameWindow';
import InputBar from './components/InputBar';
import StartScreen from './components/StartScreen';

const App: React.FC = () => {
  const {
    story,
    isLoading,
    error,
    gameStarted,
    startGame,
    sendAction,
  } = useGameLogic();

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-mono flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl h-[90vh] bg-black/50 rounded-lg shadow-2xl shadow-cyan-500/10 border border-gray-700 flex flex-col">
        <header className="p-4 border-b border-gray-700 text-center">
          <h1 className="text-2xl font-bold text-cyan-400 tracking-widest">GEMINI ADVENTURE</h1>
        </header>
        
        {!gameStarted ? (
          <StartScreen onStart={startGame} isLoading={isLoading} />
        ) : (
          <div className="flex flex-col flex-grow h-full overflow-hidden">
            <GameWindow story={story} />
            <div className="p-4 border-t border-gray-700">
              {error && <p className="text-red-400 mb-2 text-center">{error}</p>}
              <InputBar onSend={sendAction} isLoading={isLoading} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
