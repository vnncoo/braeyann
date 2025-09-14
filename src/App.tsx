import React, { useState, useCallback, useRef, useEffect } from 'react';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { TypingIndicator } from './components/TypingIndicator';
import { ErrorMessage } from './components/ErrorMessage';
import { geminiService } from './services/gemini';
import { Message, ChatState } from './types';

const HARDCODED_CONTEXT = `Brae Yann is a filipino 22 year old tattoo artist who lives in Sariaya.

Brae Yann is a currently in love with Janelle.

He loves playing mobile legends and codm.
`;

function App() {
  const [chatState, setChatState] = useState<ChatState>({
    messages: [
      {
        id: 'initial-message',
        content: 'Hello! I am Brae Yann. How can I date you today?',
        isUser: false,
        timestamp: new Date(),
      },
    ],
    isLoading: false,
    error: null,
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const lastUserMessageRef = useRef<string>('');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatState.messages, chatState.isLoading]);

  const addMessage = useCallback((content: string, isUser: boolean) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      isUser,
      timestamp: new Date(),
    };

    setChatState(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage],
      error: null,
    }));
  }, []);

  const handleSendMessage = useCallback(async (content: string) => {
    lastUserMessageRef.current = content;
    addMessage(content, true);
    
    setChatState(prev => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    try {
      const prompt = `You are Brae Yann. Here is some information about you:
${HARDCODED_CONTEXT}

Now, answer the user's question as Brae Yann. Do not include any actions or emotions in asterisks (e.g., *smiles*): ${content}`;
      const response = await geminiService.generateResponse(prompt);
      addMessage(response, false);
    } catch (error) {
      setChatState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      }));
    } finally {
      setChatState(prev => ({
        ...prev,
        isLoading: false,
      }));
    }
  }, [addMessage]);

  const handleRetry = useCallback(() => {
    if (lastUserMessageRef.current) {
      handleSendMessage(lastUserMessageRef.current);
    }
  }, [handleSendMessage]);

  const clearChat = () => {
    setChatState({
      messages: [],
      isLoading: false,
      error: null,
    });
  };

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center">
              <img src="/local/braeyann.jpg" alt="Brae Yann" className="w-8 h-8 rounded-lg" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">Brae Yann</h1>
              <p className="text-xs text-gray-500">Powered by Kilig</p>
            </div>
          </div>
          
          {chatState.messages.length > 1 && (
            <button
              onClick={clearChat}
              className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Clear Chat
            </button>
          )}
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {chatState.messages.length === 1 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <img src="/local/braeyann.jpg" alt="Brae Yann" className="w-16 h-16 rounded-full" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Hello! I'm Brae Yann</h2>
                <p className="text-gray-600 mb-6 max-w-md">
                  I'm here to help you with questions, creative writing, analysis, math, coding, and more. What would you like to explore together?
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {[ 
                    'Tell me a joke',
                    'Explain quantum physics',
                    'Write a story',
                    'Help me code',
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => handleSendMessage(suggestion)}
                      className="px-4 py-2 bg-white hover:bg-gray-50 border border-gray-200 rounded-full text-sm text-gray-700 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {chatState.messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {chatState.isLoading && <TypingIndicator />}
              {chatState.error && (
                <ErrorMessage message={chatState.error} onRetry={handleRetry} />
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </div>

      {/* Input */}
      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={chatState.isLoading}
      />
    </div>
  );
}

export default App;
