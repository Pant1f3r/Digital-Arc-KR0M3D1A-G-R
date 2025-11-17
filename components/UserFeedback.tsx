

import React, { useState } from 'react';
import { ChatBubbleLeftEllipsisIcon } from './icons/ChatBubbleLeftEllipsisIcon';
// FIX: Add missing import for FeedbackAnalysis
import { FeedbackAnalysis, Toast } from '../services/types';
import { PaperAirplaneIcon } from './icons/PaperAirplaneIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon';

interface UserFeedbackProps {
    onSubmit: (type: 'Bug Report' | 'Suggestion' | 'Praise', description: string, email?: string) => Promise<FeedbackAnalysis | null>;
    addToast: (message: string, type: Toast['type'], duration?: number) => void;
}

const AnalysisResultDisplay: React.FC<{ analysis: FeedbackAnalysis }> = ({ analysis }) => {
    const priorityStyles: { [key in FeedbackAnalysis['priority']]: string } = {
        High: 'text-red-400',
        Medium: 'text-yellow-400',
        Low: 'text-green-400',
    };
    const manipulationScoreColor = analysis.manipulationAnalysis?.score && analysis.manipulationAnalysis.score > 7 
        ? 'text-red-400' 
        : analysis.manipulationAnalysis?.score && analysis.manipulationAnalysis.score > 4
        ? 'text-yellow-400'
        : 'text-green-400';

    return (
        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 space-y-3 animate-fade-in-right">
            <h4 className="text-lg font-semibold text-gray-200 mb-2 flex items-center gap-2">
                <SparklesIcon className="w-5 h-5 text-cyan-400"/>
                AI Analysis of Your Feedback
            </h4>
            <div className="font-mono text-sm">
                <p><span className="text-gray-400">Summary:</span> <span className="text-gray-200">{analysis.summary}</span></p>
                <p><span className="text-gray-400">Sentiment:</span> <span className="text-gray-200">{analysis.sentiment}</span></p>
                <p><span className="text-gray-400">Suggested Priority:</span> <span className={`font-bold ${priorityStyles[analysis.priority]}`}>{analysis.priority}</span></p>
            </div>
            
            {analysis.manipulationAnalysis?.isFlagged && (
                 <div className="mt-4 pt-3 border-t border-yellow-500/30 bg-yellow-900/20 p-3 rounded-md">
                    <h5 className="text-sm font-bold text-yellow-300 flex items-center gap-2">
                        <ExclamationTriangleIcon className="w-5 h-5"/>
                        Manipulation Analysis
                    </h5>
                    <div className="font-mono text-sm mt-2">
                         <p><span className="text-gray-400">Severity Score:</span> <span className={`font-bold ${manipulationScoreColor}`}>{analysis.manipulationAnalysis.score}/10</span></p>
                         <p className="mt-1"><span className="text-gray-400">Reasoning:</span> <span className="text-gray-200">{analysis.manipulationAnalysis.reasoning}</span></p>
                    </div>
                </div>
            )}

             <p className="text-xs text-gray-500 pt-3 border-t border-gray-700/50">Thank you! Your feedback has been logged and will be reviewed by the Architect's team.</p>
        </div>
    );
};

const AnalysisResultSkeleton: React.FC = () => (
    <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 space-y-3 animate-pulse">
        <div className="h-6 bg-gray-700 rounded w-3/4 mb-2"></div>
        <div className="font-mono text-sm space-y-2">
            <div className="h-4 bg-gray-700 rounded w-full"></div>
            <div className="h-4 bg-gray-700 rounded w-1/2"></div>
            <div className="h-4 bg-gray-700 rounded w-1/3"></div>
        </div>
        <div className="pt-3 border-t border-gray-700/50">
            <div className="h-3 bg-gray-700 rounded w-full"></div>
        </div>
    </div>
);


export const UserFeedback: React.FC<UserFeedbackProps> = ({ onSubmit, addToast }) => {
    const [type, setType] = useState<'Bug Report' | 'Suggestion' | 'Praise'>('Suggestion');
    const [description, setDescription] = useState('');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<FeedbackAnalysis | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!description.trim()) {
            addToast('Please provide a description for your feedback.', 'error');
            return;
        }
        setIsLoading(true);
        setAnalysisResult(null);
        
        const result = await onSubmit(type, description, email);
        
        if (result) {
            setAnalysisResult(result);
            // Reset form fields after successful submission and analysis
            setDescription('');
            setEmail('');
        }
        
        setIsLoading(false);
    };

    return (
        <main className="mt-8">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center justify-center gap-3 text-glow-main-title">
                    <ChatBubbleLeftEllipsisIcon className="w-8 h-8 text-cyan-400" />
                    Submit Feedback
                </h2>
                <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Report issues, suggest improvements, or provide general feedback directly to the KR0M3D1A architects. Each submission is analyzed by our AI for prioritization.
                </p>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-2xl p-6">
                    <h3 className="text-xl font-semibold text-gray-100 mb-4">Feedback Form</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300">Feedback Type</label>
                            <div className="mt-2 flex gap-3">
                                {(['Suggestion', 'Bug Report', 'Praise'] as const).map(t => (
                                    <button
                                        key={t}
                                        type="button"
                                        onClick={() => setType(t)}
                                        className={`px-3 py-1.5 text-sm rounded-md border ${type === t ? 'bg-cyan-600 text-white border-cyan-500' : 'bg-gray-700 border-gray-600 hover:bg-gray-600'}`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-300">Description</label>
                            <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} required rows={6} className="mt-1 w-full p-2 bg-gray-900/50 border border-gray-600 rounded-md" placeholder={`Describe your ${type.toLowerCase()}...`}></textarea>
                        </div>
                         <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email (Optional)</label>
                            <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 w-full p-2 bg-gray-900/50 border border-gray-600 rounded-md" placeholder="For follow-up questions" />
                        </div>
                        <button type="submit" disabled={isLoading} className="w-full flex justify-center items-center py-2.5 text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600">
                            {isLoading ? 'Submitting & Analyzing...' : 'Submit Feedback'}
                        </button>
                    </form>
                </div>
                <div className="flex flex-col justify-center">
                    {isLoading && <AnalysisResultSkeleton />}
                    {analysisResult && !isLoading && <AnalysisResultDisplay analysis={analysisResult} />}
                </div>
            </div>
        </main>
    );
};