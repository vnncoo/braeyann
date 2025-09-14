import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="flex gap-3 mb-6">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
        <AlertCircle className="w-4 h-4 text-white" />
      </div>
      
      <div className="bg-red-50 text-red-800 border border-red-200 rounded-2xl rounded-bl-md px-4 py-3 max-w-[75%]">
        <p className="text-sm leading-relaxed mb-2">{message}</p>
        <button
          onClick={onRetry}
          className="flex items-center gap-2 text-xs text-red-600 hover:text-red-700 transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
          Try again
        </button>
      </div>
    </div>
  );
};