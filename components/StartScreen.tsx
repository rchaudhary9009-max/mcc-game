
import React, { useState } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface StartScreenProps {
  onStart: (genre: string) => void;
  isLoading: boolean;
}

const genres = ['Fantasy', 'Sci-Fi', 'Cyberpunk', 'Mystery', 'Horror'];

const GenreButton: React.FC<{ genre: string, onClick: () => void }> = ({ genre, onClick }) => (
    <button
      onClick={onClick}
      className="px-6 py-3 bg-gray-800 border border-cyan-400 text-cyan-400 rounded-md hover:bg-cyan-400 hover:text-gray-900 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 transform hover:scale-105"
    >
      {genre}
    </button>
);


const StartScreen: React.FC<StartScreenProps> = ({ onStart, isLoading }) => {

  const handleStart = (genre: string) => {
    if (!isLoading) {
        onStart(genre);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center flex-grow p-8 text-center">
      {isLoading ? (
        <div className="flex flex-col items-center">
            <LoadingSpinner />
            <p className="mt-4 text-lg text-cyan-400 animate-pulse">Summoning the world...</p>
        </div>
      ) : (
        <>
            <h2 className="text-3xl font-bold mb-4 text-white">Choose Your Adventure</h2>
            <p className="mb-8 max-w-lg text-gray-400">
            Select a genre to begin your unique, AI-generated journey. Every choice you make will craft a new story.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
                {genres.map(genre => (
                    <GenreButton key={genre} genre={genre} onClick={() => handleStart(genre)} />
                ))}
            </div>
        </>
      )}
    </div>
  );
};

export default StartScreen;
