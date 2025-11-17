import React from 'react';
import { BugReport, ThreatDataSource } from '../services/types';
import { BugIcon } from './icons/BugIcon';
import { LinkIcon } from './icons/LinkIcon';

interface ThreatIntelligenceProps {
  reports: BugReport[];
  dataSources: ThreatDataSource[];
}

const SeverityBadge: React.FC<{ severity: BugReport['severity'] }> = ({ severity }) => {
    const styles = {
        Critical: 'bg-red-600 text-red-100 border-red-500',
        High: 'bg-orange-600 text-orange-100 border-orange-500',
        Medium: 'bg-yellow-600 text-yellow-100 border-yellow-500',
        Low: 'bg-blue-600 text-blue-100 border-blue-500',
    };
    return (
        <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border ${styles[severity] || styles['Medium']}`}>
            {severity}
        </span>
    );
};

const StatusBadge: React.FC<{ status: BugReport['status'] }> = ({ status }) => {
    const styles = {
        Unpatched: 'text-red-400',
        Investigating: 'text-yellow-400',
        Patched: 'text-green-400',
    };
     const icons = {
        Unpatched: '●',
        Investigating: '…',
        Patched: '✓',
    }
    return (
        <span className={`font-mono text-sm font-semibold flex items-center gap-2 ${styles[status]}`}>
            <span>{icons[status]}</span>
            {status}
        </span>
    );
};

const DataSourceCard: React.FC<{ source: ThreatDataSource }> = ({ source }) => {
    const categoryStyles: { [key in ThreatDataSource['category']]: string } = {
        'Internal': 'border-cyan-500/50 text-cyan-400',
        'Dark Web': 'border-purple-500/50 text-purple-400',
        'OSINT': 'border-blue-500/50 text-blue-400',
        'Academic': 'border-green-500/50 text-green-400',
    };
    
    return (
        <div className="bg-gray-800/70 border border-gray-700 rounded-lg p-4 animate-fade-in-right transition-all hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10">
            <div className="flex justify-between items-start gap-3">
                <div>
                    <h4 className="font-semibold text-gray-200">{source.name}</h4>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-mono truncate">
                        <LinkIcon className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{source.url}</span>
                    </a>
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md border ${categoryStyles[source.category]}`}>
                    {source.category}
                </span>
            </div>
            <p className="mt-3 text-sm text-gray-400">{source.description}</p>
        </div>
    );
};


export const ThreatIntelligence: React.FC<ThreatIntelligenceProps> = ({ reports, dataSources }) => {
    return (
        <main className="mt-8">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center justify-center gap-3">
                    <BugIcon className="w-8 h-8 text-orange-500" />
                    Kubernetics Threat Intelligence Codex
                </h2>
                <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    A live feed of identified system vulnerabilities and integrated data sources, managed under the DEJA' VU protocol's proactive threat assessment mandate.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Bug Reports Section */}
                <div>
                    <h3 className="text-2xl font-bold text-gray-200 mb-4">Identified Bugs</h3>
                    <div className="bg-gray-900/50 border border-gray-700 rounded-lg shadow-2xl p-4 md:p-6 space-y-4 max-h-[600px] overflow-y-auto">
                        {reports.map((report) => (
                            <div key={report.id} className="bg-gray-800/70 border border-gray-700 rounded-lg p-4 animate-fade-in-right transition-all hover:border-orange-500/50">
                                <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 mb-3">
                                    <h3 className="text-lg font-semibold text-cyan-400 font-mono break-all">{report.guardrail}: <span className="text-gray-200">{report.component}</span></h3>
                                    <SeverityBadge severity={report.severity} />
                                </div>
                                <p className="text-gray-300 text-sm mb-4">
                                    {report.description}
                                </p>
                                <div className="flex justify-end items-center border-t border-gray-700 pt-3">
                                <StatusBadge status={report.status} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* Data Sources Section */}
                <div>
                    <h3 className="text-2xl font-bold text-gray-200 mb-4">Integrated Data Sources</h3>
                    <div className="bg-gray-900/50 border border-gray-700 rounded-lg shadow-2xl p-4 md:p-6 space-y-4 max-h-[600px] overflow-y-auto">
                        {dataSources.map(source => (
                            <DataSourceCard key={source.id} source={source} />
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
};