
import React, { useRef, useEffect } from 'react';
import { Message, Sender } from '../types';

interface GameWindowProps {
  story: Message[];
}

const GameWindow: React.FC<GameWindowProps> = ({ story }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [story]);

  const renderMessage = (msg: Message) => {
    switch (msg.sender) {
      case Sender.User:
        return (
          <p className="text-green-400">
            <span className="text-green-600 mr-2">{'>'}</span>{msg.text}
          </p>
        );
      case Sender.Gemini:
        // Use dangerouslySetInnerHTML to render newlines as <br>
        const formattedText = msg.text.replace(/\n/g, '<br />');
        return <p className="text-gray-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: formattedText }} />;
      case Sender.System:
        return <p className="text-red-500 italic">{msg.text}</p>;
      default:
        return null;
    }
  };

  return (
    <div className="flex-grow p-6 overflow-y-auto custom-scrollbar">
      <div className="space-y-6">
        {story.map((msg) => (
          <div key={msg.id}>
            {renderMessage(msg)}
          </div>
        ))}
        <div ref={endOfMessagesRef} />
      </div>
    </div>
  );
};

export default GameWindow;
