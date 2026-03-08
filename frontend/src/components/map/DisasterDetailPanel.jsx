import React from 'react';
import { X, MapPin, Clock, AlertTriangle, Radio, ExternalLink, Waves, Flame, CloudLightning, Mountain, Car } from 'lucide-react';

const TYPE_CONFIG = {
    earthquake: { icon: Waves, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', label: 'Earthquake' },
    flood: { icon: Waves, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', label: 'Flood' },
    wildfire: { icon: Flame, color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', label: 'Wildfire' },
    storm: { icon: CloudLightning, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', label: 'Storm' },
    volcano: { icon: Mountain, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20', label: 'Volcano' },
    road_accident: { icon: Car, color: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/20', label: 'Road Accident' },
    landslide: { icon: Mountain, color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20', label: 'Landslide' },
};

const SEVERITY_STYLES = {
    low: 'bg-green-500/20 text-green-400 border-green-500/30',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    critical: 'bg-red-500/20 text-red-400 border-red-500/30 animate-pulse',
};

export default function DisasterDetailPanel({ disaster, onClose }) {
    if (!disaster) return null;

    const config = TYPE_CONFIG[disaster.type] || TYPE_CONFIG.earthquake;
    const Icon = config.icon;
    const coords = disaster.location?.coordinates || [0, 0];

    const formatTime = (ts) => {
        try {
            const d = new Date(ts);
            return d.toLocaleString('en-US', {
                month: 'short', day: 'numeric', year: 'numeric',
                hour: '2-digit', minute: '2-digit', timeZoneName: 'short'
            });
        } catch { return ts; }
    };

    return (
        <div className="absolute top-0 right-0 h-full w-96 z-40 flex">
            {/* Backdrop blur edge */}
            <div className="w-4 bg-gradient-to-r from-transparent to-zinc-950/80" />

            {/* Panel */}
            <div className="flex-1 bg-zinc-950/95 backdrop-blur-xl border-l border-zinc-800/50 overflow-y-auto custom-scrollbar flex flex-col">
                {/* Header */}
                <div className={`p-5 ${config.bg} border-b ${config.border}`}>
                    <div className="flex items-start justify-between mb-3">
                        <div className={`flex items-center gap-2 ${config.color}`}>
                            <Icon className="w-5 h-5" />
                            <span className="text-xs font-bold uppercase tracking-widest">{config.label}</span>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-8 h-8 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                    <h2 className="text-lg font-bold text-white leading-tight">{disaster.title}</h2>
                </div>

                {/* Severity Badge */}
                <div className="px-5 py-3 border-b border-zinc-800/50">
                    <div className="flex items-center gap-3">
                        <span className={`px-3 py-1.5 rounded-lg border text-xs font-bold uppercase tracking-wider ${SEVERITY_STYLES[disaster.severity] || SEVERITY_STYLES.medium}`}>
                            <AlertTriangle className="w-3 h-3 inline mr-1.5 -mt-0.5" />
                            {disaster.severity}
                        </span>
                        {disaster.magnitude && (
                            <span className="bg-zinc-800 text-zinc-200 px-3 py-1.5 rounded-lg text-xs font-bold border border-zinc-700">
                                M {disaster.magnitude}
                            </span>
                        )}
                    </div>
                </div>

                {/* Details Grid */}
                <div className="p-5 space-y-4 flex-1">
                    <DetailRow icon={MapPin} label="Coordinates" value={`${coords[1]?.toFixed(4)}° N, ${coords[0]?.toFixed(4)}° E`} />
                    <DetailRow icon={Clock} label="Time Detected" value={formatTime(disaster.timestamp)} />
                    <DetailRow icon={Radio} label="Source API" value={disaster.source?.toUpperCase() || 'N/A'} />
                    {disaster.region && <DetailRow icon={MapPin} label="Region" value={disaster.region} />}

                    {/* Description */}
                    {disaster.description && (
                        <div className="mt-4 p-4 rounded-xl bg-zinc-900/80 border border-zinc-800/50">
                            <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Description</h4>
                            <p className="text-sm text-zinc-300 leading-relaxed">{disaster.description}</p>
                        </div>
                    )}

                    {/* Metadata */}
                    {disaster.metadata && Object.keys(disaster.metadata).length > 0 && (
                        <div className="mt-4 p-4 rounded-xl bg-zinc-900/80 border border-zinc-800/50">
                            <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Additional Data</h4>
                            <div className="space-y-2">
                                {Object.entries(disaster.metadata).map(([key, value]) => {
                                    if (value === null || value === undefined || key === 'url') return null;
                                    if (typeof value === 'object') return null;
                                    return (
                                        <div key={key} className="flex justify-between text-sm">
                                            <span className="text-zinc-500 capitalize">{key.replace(/_/g, ' ')}</span>
                                            <span className="text-zinc-300 font-medium">{String(value)}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* External Link */}
                    {(disaster.metadata?.url) && (
                        <a
                            href={disaster.metadata.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-sm font-medium transition-colors border border-zinc-700/50"
                        >
                            <ExternalLink className="w-4 h-4" />
                            View Source
                        </a>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-zinc-800/50 bg-zinc-900/50">
                    <div className="text-xs text-zinc-500 text-center">
                        ID: {disaster.id || disaster.source_id || 'N/A'}
                    </div>
                </div>
            </div>
        </div>
    );
}

function DetailRow({ icon: Icon, label, value }) {
    return (
        <div className="flex items-start gap-3">
            <Icon className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0" />
            <div className="flex-1">
                <div className="text-xs text-zinc-500 uppercase tracking-wider font-medium">{label}</div>
                <div className="text-sm text-zinc-200 font-medium mt-0.5">{value}</div>
            </div>
        </div>
    );
}
