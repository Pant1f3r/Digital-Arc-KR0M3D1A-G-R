




import React, { ErrorInfo, ReactNode } from 'react';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon';
import { clearAppCache } from '../services/dataService';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  // FIX: Initialize state as a class property to ensure 'this' is correctly bound.
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // In a real app, you'd log this to a service like Sentry, LogRocket, etc.
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  // FIX: Converted to an arrow function to correctly bind `this` and allow access to `setState`. This also resolves the related error about `this.props` not existing.
  public handleReset = () => {
    this.setState({ hasError: false, error: null });
  };
  
  // FIX: Converted to an arrow function to correctly bind `this`.
  public handlePurgeAndReset = () => {
    try {
        clearAppCache();
    } catch(e) {
        console.error("Failed to clear app cache:", e);
    }
    window.location.reload();
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="mt-8 p-6 bg-gray-800 border-2 border-red-500/50 rounded-lg error-boundary-glow-border text-gray-200 animate-fade-in-right">
          <div className="flex flex-col items-center text-center">
            <ExclamationTriangleIcon className="w-16 h-16 text-red-400" />
            <h2 className="mt-4 text-2xl font-bold text-red-400 threatscape-glitch">[ COMPONENT FAILURE DETECTED ]</h2>
            <p className="mt-2 text-gray-400 max-w-md">
              A critical error occurred in this module, causing a temporary instability. The core KR0M3D1A protocol remains operational. You can attempt to reboot the module or purge the system cache if the problem persists.
            </p>
            
            <details className="mt-4 w-full max-w-lg text-left bg-gray-900/50 p-3 rounded-md">
              <summary className="cursor-pointer font-semibold text-gray-300">
                Error Transmission Details
              </summary>
              <pre className="mt-2 text-xs text-red-300 whitespace-pre-wrap font-mono overflow-auto">
                {this.state.error?.toString()}
              </pre>
            </details>
            
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={this.handleReset}
                  className="px-6 py-2 text-sm font-semibold rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-red-500 transition-colors"
                >
                  Attempt to Reboot Module
                </button>
                 <button
                  onClick={this.handlePurgeAndReset}
                  className="px-6 py-2 text-sm font-semibold rounded-md text-yellow-800 bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-yellow-500 transition-colors"
                >
                  Purge Cache & Full Reboot
                </button>
            </div>
          </div>
        </div>
      );
    }

    // FIX: 'this.props' is now correctly accessed because `this` is properly bound in other methods.
    return this.props.children;
  }
}