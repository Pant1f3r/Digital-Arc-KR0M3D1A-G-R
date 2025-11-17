import React, { useEffect } from 'react';
import { useApiKeyValidation, ApiKeyStatus } from './useApiKeyValidation';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

interface ApiKeyGateProps {
    children: React.ReactNode;
    externalError?: string; 
}

const StatusDisplay: React.FC<{ status: ApiKeyStatus; onSelectKey: () => void; error?: string }> = ({ status, onSelectKey, error }) => {
    if (status === 'checking' || status === 'validating') {
        return (
            <div className="text-center p-6 bg-gray-900/50 rounded-lg flex flex-col items-center justify-center min-h-[300px]">
                <div className="w-8 h-8 border-4 border-t-cyan-400 border-gray-600 rounded-full animate-spin"></div>
                <p className="mt-4 font-semibold text-gray-300">
                    {status === 'checking' ? 'Checking for API Key...' : 'Validating API Key...'}
                </p>
            </div>
        );
    }

    if (status === 'missing' || status === 'invalid') {
        return (
            <div className="text-center p-6 bg-gray-900/50 rounded-lg flex flex-col items-center justify-center min-h-[300px]">
                <ExclamationTriangleIcon className="w-12 h-12 text-yellow-400" />
                <h3 className="text-xl font-semibold text-yellow-400 mt-4">API Key Required</h3>
                <p className="text-gray-400 mt-2 max-w-md">
                    This feature requires a valid Google AI API key with billing enabled.
                </p>
                <p className="text-xs text-gray-500 mt-1">
                    For more information, see the <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline hover:text-cyan-400">billing documentation</a>.
                </p>
                {error && (
                    <p className="mt-4 text-red-400 text-sm bg-red-900/20 p-3 rounded-md border border-red-500/30">{error}</p>
                )}
                <button onClick={onSelectKey} className="mt-6 px-6 py-2 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg shadow-md transition-colors">
                    {status === 'invalid' ? 'Select a Different Key' : 'Select API Key'}
                </button>
            </div>
        );
    }
    
    return (
         <div className="flex items-center gap-2 p-2 bg-green-900/30 border border-green-500/30 rounded-md text-sm mb-4">
            <CheckCircleIcon className="w-5 h-5 text-green-400 flex-shrink-0" />
            <p className="text-green-300">API Key Active. Ready for generation.</p>
        </div>
    );
};


export const ApiKeyGate: React.FC<ApiKeyGateProps> = ({ children, externalError }) => {
    const { status, error, selectKey, reset } = useApiKeyValidation();

    useEffect(() => {
        if (externalError && externalError.includes('Requested entity was not found')) {
            reset();
        }
    }, [externalError, reset]);

    if (status === 'valid') {
        return (
            <>
                <StatusDisplay status="valid" onSelectKey={selectKey} />
                {children}
            </>
        );
    }

    return <StatusDisplay status={status} onSelectKey={selectKey} error={error} />;
};
