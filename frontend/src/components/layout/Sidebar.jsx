import React, { useState } from 'react';
import { Activity, Map as MapIcon, BarChart3, Layers, Waves, Flame, CloudLightning, Mountain, Car, ChevronDown } from 'lucide-react';

const TYPE_CONFIG = [
    { id: 'earthquake', label: 'Earthquakes', icon: Waves, color: 'bg-red-500', accent: 'accent-red-500', textColor: 'text-red-400' },
    { id: 'wildfire', label: 'Wildfires', icon: Flame, color: 'bg-orange-500', accent: 'accent-orange-500', textColor: 'text-orange-400' },
    { id: 'flood', label: 'Floods', icon: Waves, color: 'bg-blue-500', accent: 'accent-blue-500', textColor: 'text-blue-400' },
    { id: 'storm', label: 'Storms', icon: CloudLightning, color: 'bg-yellow-500', accent: 'accent-yellow-500', textColor: 'text-yellow-400' },
    { id: 'volcano', label: 'Volcanoes', icon: Mountain, color: 'bg-purple-500', accent: 'accent-purple-500', textColor: 'text-purple-400' },
    { id: 'road_accident', label: 'Road Accidents', icon: Car, color: 'bg-pink-500', accent: 'accent-pink-500', textColor: 'text-pink-400' },
];

export default function Sidebar({ disasters, activeTypes, onToggleType, onNavigate, currentView }) {
    const [showFeed, setShowFeed] = useState(false);

    const typeCounts = {};
    (disasters || []).forEach(d => {
        typeCounts[d.type] = (typeCounts[d.type] || 0) + 1;
    });

    const recentEvents = (disasters || []).slice(0, 15);

    return (
        <aside className="w-72 border-r border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl h-[calc(100vh-4rem)] overflow-y-auto custom-scrollbar flex flex-col">
            {/* Navigation */}
            <div className="p-4 border-b border-zinc-800/50">
                <h2 className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] mb-3">Navigation</h2>
                <nav className="space-y-1">
                    <button
                        onClick={() => onNavigate?.('map')}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left transition-all ${currentView === 'map'
                                ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                                : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                            }`}
                    >
                        <MapIcon className="w-4 h-4" />
                        <span className="text-sm font-medium">Live Map</span>
                    </button>
                    <button
                        onClick={() => setShowFeed(!showFeed)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-all w-full text-left"
                    >
                        <Activity className="w-4 h-4" />
                        <span className="text-sm font-medium">Event Feed</span>
                        <span className="ml-auto text-[10px] bg-zinc-800 px-2 py-0.5 rounded-full font-bold">{disasters?.length || 0}</span>
                        <ChevronDown className={`w-3 h-3 transition-transform ${showFeed ? 'rotate-180' : ''}`} />
                    </button>
                    <button
                        onClick={() => onNavigate?.('analytics')}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left transition-all ${currentView === 'analytics'
                                ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                                : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                            }`}
                    >
                        <BarChart3 className="w-4 h-4" />
                        <span className="text-sm font-medium">Analytics</span>
                    </button>
                </nav>
            </div>

            {/* Event Feed (collapsible) */}
            {showFeed && (
                <div className="p-3 border-b border-zinc-800/50 max-h-60 overflow-y-auto custom-scrollbar">
                    {recentEvents.length > 0 ? recentEvents.map((event, i) => {
                        const tc = TYPE_CONFIG.find(t => t.id === event.type);
                        return (
                            <div key={event.id || event.source_id || i} className="flex items-start gap-2.5 px-2 py-2 hover:bg-zinc-800/30 rounded-lg cursor-pointer transition-colors group">
                                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${tc?.color || 'bg-zinc-500'} ${event.severity === 'critical' ? 'animate-pulse' : ''}`} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-medium text-zinc-300 truncate group-hover:text-white transition-colors">{event.title}</p>
                                    <p className="text-[10px] text-zinc-600 mt-0.5">{event.source?.toUpperCase()} • {event.severity}</p>
                                </div>
                            </div>
                        );
                    }) : (
                        <p className="text-xs text-zinc-600 text-center py-4">No events yet...</p>
                    )}
                </div>
            )}

            {/* Active Layers */}
            <div className="p-4 flex-1">
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em]">Active Layers</h2>
                    <Layers className="w-3.5 h-3.5 text-zinc-600" />
                </div>

                <div className="space-y-1.5">
                    {TYPE_CONFIG.map(({ id, label, icon: Icon, color, accent, textColor }) => {
                        const isActive = activeTypes?.includes(id);
                        const count = typeCounts[id] || 0;
                        return (
                            <label key={id} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border cursor-pointer transition-all ${isActive
                                    ? 'border-zinc-700/50 bg-zinc-900/50 hover:border-zinc-600/50'
                                    : 'border-transparent bg-zinc-900/20 opacity-50 hover:opacity-70'
                                }`}>
                                <input
                                    type="checkbox"
                                    checked={isActive}
                                    onChange={() => onToggleType?.(id)}
                                    className={`${accent} w-3.5 h-3.5 rounded`}
                                />
                                <div className="flex items-center gap-2 flex-1">
                                    <span className={`w-2 h-2 rounded-full ${color} ${isActive ? 'glow-pulse' : ''}`} />
                                    <span className="text-xs text-zinc-300 font-medium">{label}</span>
                                </div>
                                <span className="text-[10px] text-zinc-600 font-bold">{count}</span>
                            </label>
                        );
                    })}
                </div>
            </div>

            {/* Source Status */}
            <div className="p-4 border-t border-zinc-800/50">
                <h2 className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] mb-3">Data Sources</h2>
                <div className="space-y-2">
                    {['USGS', 'NASA EONET', 'GDELT'].map(src => (
                        <div key={src} className="flex items-center gap-2 text-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 glow-pulse" />
                            <span className="text-zinc-400">{src}</span>
                            <span className="ml-auto text-zinc-600">LIVE</span>
                        </div>
                    ))}
                </div>
            </div>
        </aside>
    );
}
