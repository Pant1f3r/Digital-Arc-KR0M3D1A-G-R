import { useState, useEffect, useCallback } from 'react';
import * as geminiService from '../services/geminiService';

export type ApiKeyStatus = 'checking' | 'missing' | 'validating' | 'valid' | 'invalid';

export const useApiKeyValidation = () => {
    const [status, setStatus] = useState<ApiKeyStatus>('checking');
    const [error, setError] = useState('');

    const validateKey = useCallback(async () => {
        setStatus('validating');
        setError('');
        try {
            const isValid = await geminiService.validateApiKey();
            if (isValid) {
                setStatus('valid');
            } else {
                setStatus('invalid');
                setError('The selected API key is invalid or lacks permissions for the Gemini API. Please select a different key.');
            }
        } catch (e: any) {
            setStatus('invalid');
            setError(e.message || 'An unexpected error occurred during API key validation.');
        }
    }, []);

    const checkAndValidate = useCallback(async () => {
        // @ts-ignore
        if (!window.aistudio || !window.aistudio.hasSelectedApiKey) {
            setStatus('invalid');
            setError('API key management is not available in this environment.');
            return;
        }

        setStatus('checking');
        // @ts-ignore
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (hasKey) {
            await validateKey();
        } else {
            setStatus('missing');
        }
    }, [validateKey]);

    useEffect(() => {
        checkAndValidate();
    }, [checkAndValidate]);

    const selectKey = async () => {
        // @ts-ignore
        if (window.aistudio && window.aistudio.openSelectKey) {
            // @ts-ignore
            await window.aistudio.openSelectKey();
            await validateKey();
        }
    };

    return { status, error, selectKey, reset: checkAndValidate };
};
