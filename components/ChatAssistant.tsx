
import React, { useState, useRef, useEffect } from 'react';
import { Phase } from '../types';
import { ChatMessage } from '../types';
import { getStrategicAdvice } from '../services/geminiService';
import { SendIcon } from './icons/Icons';

interface ChatAssistantProps {
  phase: Phase;
}

const ChatAssistant: React.FC<ChatAssistantProps> = ({ phase }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
      setMessages([{
          sender: 'ai',
          text: `You are in the **${phase}** phase. How can I help you with your strategy? Ask me anything about your challenges, goals, or key actions.`
      }]);
  }, [phase]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const chatHistory = messages.map(m => `${m.sender}: ${m.text}`).join('\n');

    try {
      const aiResponse = await getStrategicAdvice(phase, input, chatHistory);
      const aiMessage: ChatMessage = { sender: 'ai', text: aiResponse };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = { sender: 'ai', text: 'Sorry, I encountered an error. Please try again.' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const formatText = (text: string) => {
    const bolded = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    const listed = bolded.replace(/\* (.*?)(?=\n\*|\n\n|$)/g, '<li>$1</li>').replace(/(\n<li>.*<\/li>)/g, '<ul>$1</ul>');
    return <div dangerouslySetInnerHTML={{ __html: listed.replace(/\n/g, '<br />') }} />;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-md mt-8">
      <h3 className="text-xl font-bold text-gray-800 p-4 border-b">Strategic Assistant</h3>
      <div className="h-96 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
             {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-emerald-500 flex-shrink-0"></div>
             )}
            <div className={`max-w-md p-3 rounded-lg ${msg.sender === 'user' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
              {formatText(msg.text)}
            </div>
          </div>
        ))}
         {isLoading && (
            <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-500 flex-shrink-0"></div>
                <div className="max-w-md p-3 rounded-lg bg-gray-100 text-gray-700">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                    </div>
                </div>
            </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <div className="p-4 border-t flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={`Ask about the ${phase} phase...`}
          className="flex-grow p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={isLoading}
          className="bg-emerald-600 text-white p-2 rounded-lg hover:bg-emerald-700 disabled:bg-emerald-300 transition-colors"
        >
          <SendIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default ChatAssistant;
