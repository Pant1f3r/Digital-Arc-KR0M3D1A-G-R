
import React, { useState, useEffect } from 'react';
import { TrashIcon } from './icons/TrashIcon';
import { clearAppCache, CACHE_PREFIX } from '../services/dataService';
import { Toast } from '../services/types';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon';
import { RobotIcon } from './icons/RobotIcon';

const CACHE_DURATION_MS = 5 * 60 * 1000; // 5 minutes

interface CacheItem {
    key: string;
    timestamp: number;
    isExpired: boolean;
}

interface SystemToolsProps {
    addToast: (message: string, type: Toast['type'], duration?: number) => void;
}

export const SystemTools: React.FC<SystemToolsProps> = ({ addToast }) => {
    const [cacheItems, setCacheItems] = useState<CacheItem[]>([]);

    const scanCache = () => {
        const items: CacheItem[] = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key?.startsWith(CACHE_PREFIX)) {
                try {
                    const item = JSON.parse(localStorage.getItem(key)!);
                    if (item && item.timestamp) {
                        items.push({
                            key: key.replace(CACHE_PREFIX, ''),
                            timestamp: item.timestamp,
                            isExpired: Date.now() - item.timestamp > CACHE_DURATION_MS,
                        });
                    }
                } catch (e) {
                    console.error(`Failed to parse cache item: ${key}`, e);
                }
            }
        }
        setCacheItems(items.sort((a,b) => a.key.localeCompare(b.key)));
    };

    useEffect(() => {
        scanCache();
    }, []);

    const handlePurge = () => {
        try {
            clearAppCache();
            scanCache();
            addToast('Stagnant cache has been successfully purged.', 'success');
        } catch (e) {
            console.error("Cache clearing failed:", e);
            addToast('Failed to purge cache. See console for details.', 'error');
        }
    };

    return (
        <main className="mt-8">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center justify-center gap-3 text-glow-main-title">
                    <TrashIcon className="w-8 h-8 text-cyan-400" />
                    Cache Tray & System Tools
                </h2>
                <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Interface for the KR0M3D1A Cache Assist Bot. Monitor the status of cached data packets and purge stagnant entries to ensure optimal protocol performance and integrity.
                </p>
            </div>
            
            <div className="max-w-4xl mx-auto bg-gray-800 border border-gray-700 rounded-lg shadow-2xl p-6 space-y-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-600">
                    <div className="flex items-center gap-3">
                        <RobotIcon className="w-8 h-8 text-cyan-400"/>
                        <div>
                            <h3 className="font-semibold text-gray-200">Cache Assist Bot Status: Online</h3>
                            <p className="text-sm text-gray-400">Monitoring {cacheItems.length} cached data packets.</p>
                        </div>
                    </div>
                    <button 
                        onClick={handlePurge}
                        className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-md transition-colors"
                    >
                        <TrashIcon className="w-5 h-5"/>
                        Purge All Stagnant Cache
                    </button>
                </div>
                
                <div>
                    <h4 className="text-lg font-semibold text-gray-300 mb-2">Cached Data Manifest</h4>
                    <div className="overflow-auto max-h-96">
                        <table className="w-full text-sm text-left font-mono min-w-[600px]">
                            <thead className="text-xs text-gray-400 uppercase bg-gray-900/50 sticky top-0">
                                <tr>
                                    <th className="p-3">Cache Key</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Last Updated</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                {cacheItems.length > 0 ? cacheItems.map(item => (
                                    <tr key={item.key} className="animate-fade-in-right">
                                        <td className="p-3 text-gray-300">{item.key}</td>
                                        <td className="p-3">
                                            {item.isExpired ? (
                                                <span className="flex items-center gap-2 text-yellow-400"><ExclamationTriangleIcon className="w-4 h-4"/>Expired</span>
                                            ) : (
                                                <span className="flex items-center gap-2 text-green-400"><CheckCircleIcon className="w-4 h-4"/>Fresh</span>
                                            )}
                                        </td>
                                        <td className="p-3 text-gray-400">{new Date(item.timestamp).toLocaleString()}</td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={3} className="text-center p-8 text-gray-500">
                                            Cache Tray is empty.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    );
};