
import React, { useState } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface InputBarProps {
  onSend: (text: string) => void;
  isLoading: boolean;
}

const InputBar: React.FC<InputBarProps> = ({ onSend, isLoading }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSend(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-4">
      <span className="text-green-400 text-xl font-bold">{'>'}</span>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={isLoading ? 'Awaiting fate...' : 'What do you do?'}
        disabled={isLoading}
        className="flex-grow bg-transparent border-none focus:ring-0 text-gray-200 placeholder-gray-500 disabled:opacity-50 transition-opacity"
        autoFocus
      />
      <button
        type="submit"
        disabled={isLoading || !inputValue.trim()}
        className="px-4 py-2 bg-gray-700 text-cyan-400 rounded-md border border-gray-600 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed transition-all"
      >
        {isLoading ? <LoadingSpinner /> : 'Send'}
      </button>
    </form>
  );
};

export default InputBar;
