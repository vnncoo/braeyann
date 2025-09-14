import React from 'react';
import { Message } from '../types';
import { User } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  return (
    <div className={`flex gap-3 mb-6 ${message.isUser ? 'justify-end' : 'justify-start'}`}>
      {!message.isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full">
          <img src="/local/braeyann.jpg" alt="Brae Yann" className="w-8 h-8 rounded-full" />
        </div>
      )}
      
      <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${
        message.isUser
          ? 'bg-blue-500 text-white rounded-br-md'
          : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-md'
      }`}>
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        <p className={`text-xs mt-1 ${
          message.isUser ? 'text-blue-100' : 'text-gray-400'
        }`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>

      {message.isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
          <User className="w-4 h-4 text-white" />
        </div>
      )}
    </div>
  );
};