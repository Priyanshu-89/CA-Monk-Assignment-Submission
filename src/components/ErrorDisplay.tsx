import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorDisplayProps {
  message?: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message = 'An error occurred' }) => {
  return (
    <div className="flex items-center justify-center min-h-50">
      <div className="flex items-center gap-2 text-red-500">
        <AlertCircle className="h-6 w-6" />
        <span>{message}</span>
      </div>
    </div>
  );
};

export default ErrorDisplay;