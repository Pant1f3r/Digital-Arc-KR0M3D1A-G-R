import React from 'react';
import { GuardrailProposal, AnalysisEntry } from '../services/types';
import { XCircleIcon } from './icons/XCircleIcon';
import { BeakerIcon } from './icons/BeakerIcon';
import { GavelIcon } from './icons/GavelIcon';
import { UsersIcon } from './icons/UsersIcon';
import { ChartBarIcon } from './icons/ChartBarIcon';
import { RssIcon } from './icons/RssIcon';

interface ImpactAnalysisModalProps {
    proposal: GuardrailProposal;
    analysisEntries: AnalysisEntry[] | null;
    isLoading: boolean;
    onClose: () => void;
}

const AgentIcon: React.FC<{ agent: string }> = ({ agent }) => {
    switch (agent) {
        case 'AI Safety Researcher':
            return <BeakerIcon className="w-6 h-6 text-cyan-400" />;
        case 'Legal Counsel':
            return <GavelIcon className="w-6 h-6 text-yellow-400" />;
        case 'Open-Source Advocate':
            return <UsersIcon className="w-6 h-6 text-green-400" />;
        case 'Economic Impact Analyst':
            return <ChartBarIcon className="w-6 h-6 text-purple-400" />;
        default:
            return <RssIcon className="w-6 h-6 text-gray-400" />;
    }
};

const AnalysisEntryCard: React.FC<{ entry: AnalysisEntry }> = ({ entry }) => (
    <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/50 animate-fade-in-right">
        <div className="flex items-center gap-3">
            <AgentIcon agent={entry.agent} />
            <div>
                <h4 className="font-semibold text-gray-200">{entry.agent}</h4>
                <p className="text-xs text-gray-500">{new Date(entry.timestamp).toLocaleString()}</p>
            </div>
        </div>
        <p className="mt-3 text-sm text-gray-300 whitespace-pre-wrap">{entry.analysis}</p>
    </div>
);

const LoadingSkeleton: React.FC = () => (
    <div className="space-y-4 animate-pulse">
        {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/50">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-700"></div>
                    <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-700 rounded w-1/3"></div>
                        <div className="h-3 bg-gray-700 rounded w-1/4"></div>
                    </div>
                </div>
                <div className="mt-4 space-y-2">
                    <div className="h-3 bg-gray-700 rounded w-full"></div>
                    <div className="h-3 bg-gray-700 rounded w-5/6"></div>
                    <div className="h-3 bg-gray-700 rounded w-full"></div>
                </div>
            </div>
        ))}
    </div>
);

export const ImpactAnalysisModal: React.FC<ImpactAnalysisModalProps> = ({ proposal, analysisEntries, isLoading, onClose }) => {
    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="analysis-modal-title"
        >
            <div 
                className="bg-gray-800 border border-cyan-500/30 rounded-lg shadow-2xl w-full max-w-3xl h-[90vh] flex flex-col animate-fade-in-right"
                onClick={e => e.stopPropagation()}
            >
                <header className="flex justify-between items-center p-4 border-b border-gray-700">
                    <div>
                        <h2 id="analysis-modal-title" className="text-xl font-bold text-gray-100">{proposal.title}</h2>
                        <p className="text-sm text-gray-400">Multi-Perspective Impact Analysis</p>
                    </div>
                    <button onClick={onClose} className="p-1 text-gray-400 hover:text-white rounded-full hover:bg-gray-700">
                        <XCircleIcon className="w-6 h-6"/>
                    </button>
                </header>
                <main className="flex-grow p-6 overflow-y-auto">
                    <div className="space-y-4">
                        {isLoading && <LoadingSkeleton />}
                        {analysisEntries?.map(entry => (
                            <AnalysisEntryCard key={entry.agent} entry={entry} />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};