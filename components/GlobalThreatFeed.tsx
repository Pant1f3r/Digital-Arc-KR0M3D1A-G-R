
import React from 'react';
import { ThreatFeedItem, ThreatSeverity } from '../services/types';
import { SignalIcon } from './icons/SignalIcon';

const ThreatItem: React.FC<{ item: ThreatFeedItem }> = ({ item }) => {
    const severityStyles: { [key in ThreatSeverity]: string } = {
        'Critical': 'border-red-500/80 bg-red-900/30',
        'High': 'border-orange-500/80 bg-orange-900/30',
        'Medium': 'border-yellow-500/80 bg-yellow-900/30',
        'Low': 'border-cyan-500/80 bg-cyan-900/30',
        'Informational': 'border-gray-600/80 bg-gray-800/30',
    };
    
    return (
        <div className={`p-3 border-l-4 ${severityStyles[item.severity]} animate-fade-in-right`}>
            <p className="text-sm text-gray-200 leading-snug">{item.message}</p>
            <div className="flex justify-between items-center mt-2 text-xs text-gray-500 font-mono">
                <span>{item.source}</span>
                <span>{new Date(item.timestamp).toLocaleTimeString()}</span>
            </div>
        </div>
    );
};

interface GlobalThreatFeedProps {
    items: ThreatFeedItem[];
}

export const GlobalThreatFeed: React.FC<GlobalThreatFeedProps> = ({ items }) => {
    return (
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg h-full flex flex-col">
            <h2 className="text-sm font-semibold uppercase text-gray-500 tracking-wider p-4 border-b border-gray-700 flex items-center gap-2">
                <SignalIcon className="w-5 h-5 text-cyan-400" />
                Global Threat Feed
            </h2>
            <div className="flex-grow overflow-y-auto p-2 space-y-2">
                {items.map(item => (
                    <ThreatItem key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
};
