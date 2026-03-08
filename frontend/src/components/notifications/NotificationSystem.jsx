import React, { useEffect, useCallback } from 'react';
import { AlertTriangle, X, Waves, Flame, CloudLightning, Mountain, Car } from 'lucide-react';

const TYPE_ICONS = {
    earthquake: Waves,
    flood: Waves,
    wildfire: Flame,
    storm: CloudLightning,
    volcano: Mountain,
    road_accident: Car,
    landslide: Mountain,
};
 
const SEVERITY_COLORS = {
    low: { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-400', bar: 'bg-green-500' },
    medium: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400', bar: 'bg-yellow-500' },
    high: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400', bar: 'bg-orange-500' },
    critical: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', bar: 'bg-red-500' },
};

export default function NotificationSystem({ notifications, onDismiss }) {
    // Auto-dismiss after 6 seconds
    useEffect(() => {
        if (!notifications || notifications.length === 0) return;
        const timers = notifications.map(n =>
            setTimeout(() => onDismiss(n.id), 6000)
        );
        return () => timers.forEach(clearTimeout);
    }, [notifications, onDismiss]);

    // Play alert sound for critical
    const playAlertSound = useCallback(() => {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = 880;
            osc.type = 'sine';
            gain.gain.value = 0.1;
            osc.start();
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
            osc.stop(ctx.currentTime + 0.3);
        } catch (e) { /* ignore audio errors */ }
    }, []);

    useEffect(() => {
        const critical = notifications?.find(n => n.severity === 'critical');
        if (critical) playAlertSound();
    }, [notifications?.length]);

    if (!notifications || notifications.length === 0) return null;

    return (
        <div className="fixed top-20 right-6 z-[100] flex flex-col gap-3 w-96 pointer-events-none">
            {notifications.slice(0, 5).map((notif, i) => {
                const Icon = TYPE_ICONS[notif.type] || AlertTriangle;
                const sev = SEVERITY_COLORS[notif.severity] || SEVERITY_COLORS.medium;

                return (
                    <div
                        key={notif.id}
                        className={`pointer-events-auto ${sev.bg} border ${sev.border} rounded-xl p-4 backdrop-blur-xl shadow-2xl animate-slide-in`}
                        style={{
                            animation: `slideIn 0.3s ease-out ${i * 0.05}s both`,
                        }}
                    >
                        {/* Progress bar */}
                        <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl overflow-hidden">
                            <div
                                className={`h-full ${sev.bar} animate-shrink`}
                                style={{ animation: 'shrink 6s linear forwards' }}
                            />
                        </div>

                        <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg ${sev.bg} ${sev.text}`}>
                                <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className={`text-[10px] font-bold uppercase tracking-widest ${sev.text}`}>
                                        {notif.severity} alert
                                    </span>
                                    <span className="text-zinc-600 text-[10px]">•</span>
                                    <span className="text-zinc-500 text-[10px] uppercase tracking-wider">
                                        {notif.type?.replace('_', ' ')}
                                    </span>
                                </div>
                                <p className="text-sm font-semibold text-white truncate">{notif.title}</p>
                                {notif.region && (
                                    <p className="text-xs text-zinc-400 mt-0.5">{notif.region}</p>
                                )}
                            </div>
                            <button
                                onClick={() => onDismiss(notif.id)}
                                className="text-zinc-500 hover:text-white transition-colors shrink-0"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
