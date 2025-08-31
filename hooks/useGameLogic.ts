
import { useState, useCallback } from 'react';
import type { Chat } from '@google/genai';
import { createChatSession } from '../services/geminiService';
import { Message, Sender } from '../types';

export const useGameLogic = () => {
  const [story, setStory] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [chat, setChat] = useState<Chat | null>(null);

  const startGame = useCallback(async (genre: string) => {
    setIsLoading(true);
    setError(null);
    setStory([]);

    try {
      if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
      }
      const newChat = createChatSession(process.env.API_KEY, genre);
      setChat(newChat);

      const response = await newChat.sendMessage({ message: "Begin the adventure." });

      const initialMessage: Message = {
        id: Date.now().toString(),
        sender: Sender.Gemini,
        text: response.text,
      };

      setStory([initialMessage]);
      setGameStarted(true);
    } catch (e) {
      console.error(e);
      setError("Failed to start the game. Please check your API key and try again.");
      setGameStarted(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const sendAction = useCallback(async (action: string) => {
    if (!chat || isLoading) return;

    setIsLoading(true);
    setError(null);

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: Sender.User,
      text: action,
    };
    setStory(prevStory => [...prevStory, userMessage]);

    try {
      const response = await chat.sendMessage({ message: action });
      const geminiMessage: Message = {
        id: `gemini-${Date.now()}`,
        sender: Sender.Gemini,
        text: response.text,
      };
      setStory(prevStory => [...prevStory, geminiMessage]);
    } catch (e) {
      console.error(e);
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        sender: Sender.System,
        text: "An error occurred. The story cannot continue. Please refresh and start a new game.",
      };
      setStory(prevStory => [...prevStory, errorMessage]);
      setError("An unexpected error occurred while processing your action.");
    } finally {
      setIsLoading(false);
    }
  }, [chat, isLoading]);

  return { story, isLoading, error, gameStarted, startGame, sendAction };
};
