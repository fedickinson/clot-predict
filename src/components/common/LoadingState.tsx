import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message: string;
  progress?: number;
  submessage?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ message, progress, submessage }) => (
  <div className="flex flex-col items-center justify-center py-20 animate-fadeIn">
    <div className="relative mb-6">
      <Loader2 className="w-16 h-16 text-primary-600 animate-spin" />
    </div>

    <h3 className="text-2xl font-semibold text-gray-900 mb-2">{message}</h3>

    {submessage && (
      <p className="text-gray-600 mb-6">{submessage}</p>
    )}

    {progress !== undefined && (
      <div className="w-96 mt-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Processing...</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-primary-600 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    )}

    <div className="mt-8 flex flex-col items-center gap-2 text-sm text-gray-500">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span>Connected to EMR system</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
        <span>Lab results synchronized</span>
      </div>
    </div>
  </div>
);
