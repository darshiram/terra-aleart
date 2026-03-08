import React, { useMemo } from 'react';
import { Doughnut, Line, Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS, ArcElement, Tooltip, Legend,
    CategoryScale, LinearScale, PointElement, LineElement,
    BarElement, Filler
} from 'chart.js';
import { Activity, TrendingUp, Globe, AlertTriangle, Waves, Flame, CloudLightning, Car } from 'lucide-react';

ChartJS.register(
    ArcElement, Tooltip, Legend,
    CategoryScale, LinearScale, PointElement, LineElement,
    BarElement, Filler
);

const TYPE_COLORS = {
    earthquake: { bg: 'rgba(239,68,68,0.8)', border: 'rgb(239,68,68)' },
    flood: { bg: 'rgba(59,130,246,0.8)', border: 'rgb(59,130,246)' },
    storm: { bg: 'rgba(234,179,8,0.8)', border: 'rgb(234,179,8)' },
    wildfire: { bg: 'rgba(249,115,22,0.8)', border: 'rgb(249,115,22)' },
    volcano: { bg: 'rgba(168,85,247,0.8)', border: 'rgb(168,85,247)' },
    road_accident: { bg: 'rgba(236,72,153,0.8)', border: 'rgb(236,72,153)' },
};

const CHART_OPTIONS_BASE = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false },
        tooltip: {
            backgroundColor: 'rgba(15,15,15,0.95)',
            titleFont: { family: 'Inter', weight: '600' },
            bodyFont: { family: 'Inter' },
            borderColor: 'rgba(255,255,255,0.1)',
            borderWidth: 1,
            cornerRadius: 8,
            padding: 12,
        }
    },
    scales: {
        x: {
            ticks: { color: '#71717a', font: { size: 10, family: 'Inter' } },
            grid: { color: 'rgba(255,255,255,0.04)' },
            border: { color: 'rgba(255,255,255,0.06)' },
        },
        y: {
            ticks: { color: '#71717a', font: { size: 10, family: 'Inter' } },
            grid: { color: 'rgba(255,255,255,0.04)' },
            border: { color: 'rgba(255,255,255,0.06)' },
        }
    }
};

export default function AnalyticsDashboard({ analyticsData, disasters }) {
    const data = analyticsData;
    if (!data) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-zinc-500 text-sm animate-pulse">Loading analytics...</div>
            </div>
        );
    }

    // Doughnut: disaster count by type
    const doughnutData = useMemo(() => ({
        labels: Object.keys(data.by_type || {}).map(t => t.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())),
        datasets: [{
            data: Object.values(data.by_type || {}),
            backgroundColor: Object.keys(data.by_type || {}).map(t => TYPE_COLORS[t]?.bg || 'rgba(150,150,150,0.8)'),
            borderColor: Object.keys(data.by_type || {}).map(t => TYPE_COLORS[t]?.border || 'rgb(150,150,150)'),
            borderWidth: 2,
            hoverOffset: 8,
        }]
    }), [data]);

    // Bar: distribution by region (top 10)
    const regionData = useMemo(() => ({
        labels: Object.keys(data.by_region || {}).slice(0, 10),
        datasets: [{
            label: 'Events',
            data: Object.values(data.by_region || {}).slice(0, 10),
            backgroundColor: 'rgba(249,115,22,0.6)',
            borderColor: 'rgb(249,115,22)',
            borderWidth: 1,
            borderRadius: 6,
            barThickness: 18,
        }]
    }), [data]);

    // Bar: by source
    const sourceData = useMemo(() => ({
        labels: Object.keys(data.by_source || {}).map(s => s.toUpperCase()),
        datasets: [{
            label: 'Events',
            data: Object.values(data.by_source || {}),
            backgroundColor: ['rgba(59,130,246,0.6)', 'rgba(239,68,68,0.6)', 'rgba(236,72,153,0.6)', 'rgba(249,115,22,0.6)'],
            borderColor: ['rgb(59,130,246)', 'rgb(239,68,68)', 'rgb(236,72,153)', 'rgb(249,115,22)'],
            borderWidth: 1,
            borderRadius: 6,
            barThickness: 30,
        }]
    }), [data]);

    const sevData = useMemo(() => ({
        labels: ['Low', 'Medium', 'High', 'Critical'],
        datasets: [{
            data: [
                data.by_severity?.low || 0,
                data.by_severity?.medium || 0,
                data.by_severity?.high || 0,
                data.by_severity?.critical || 0
            ],
            backgroundColor: [
                'rgba(34,197,94,0.7)',
                'rgba(234,179,8,0.7)',
                'rgba(249,115,22,0.7)',
                'rgba(239,68,68,0.7)',
            ],
            borderColor: [
                'rgb(34,197,94)',
                'rgb(234,179,8)',
                'rgb(249,115,22)',
                'rgb(239,68,68)',
            ],
            borderWidth: 2,
            hoverOffset: 8,
        }]
    }), [data]);

    const statCards = [
        { label: 'Total Events', value: data.total?.toLocaleString() || '0', icon: Activity, color: 'text-blue-400', bgColor: 'bg-blue-500/10' },
        { label: 'Active Events', value: data.active?.toLocaleString() || '0', icon: TrendingUp, color: 'text-green-400', bgColor: 'bg-green-500/10' },
        { label: 'Last 24h', value: data.last_24h_total?.toLocaleString() || '0', icon: Globe, color: 'text-orange-400', bgColor: 'bg-orange-500/10' },
        { label: 'Critical', value: (data.by_severity?.critical || 0).toLocaleString(), icon: AlertTriangle, color: 'text-red-400', bgColor: 'bg-red-500/10' },
    ];

    return (
        <div className="h-full overflow-y-auto custom-scrollbar p-6 space-y-6">
            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map(({ label, value, icon: Icon, color, bgColor }) => (
                    <div key={label} className="bg-zinc-900/60 border border-zinc-800/50 rounded-2xl p-5 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">{label}</span>
                            <div className={`p-2 rounded-lg ${bgColor}`}>
                                <Icon className={`w-4 h-4 ${color}`} />
                            </div>
                        </div>
                        <div className="text-3xl font-black text-white">{value}</div>
                    </div>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Disaster by Type */}
                <div className="bg-zinc-900/60 border border-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm">
                    <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider mb-6">Events by Type</h3>
                    <div className="h-64 flex items-center justify-center">
                        <Doughnut
                            data={doughnutData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                cutout: '65%',
                                plugins: {
                                    legend: { display: false },
                                    tooltip: CHART_OPTIONS_BASE.plugins.tooltip,
                                },
                            }}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-6">
                        {Object.entries(data.by_type || {}).map(([type, count]) => (
                            <div key={type} className="flex items-center justify-between text-xs px-2 py-1.5 rounded-lg bg-zinc-800/30">
                                <span className="text-zinc-400 capitalize">{type.replace('_', ' ')}</span>
                                <span className="text-zinc-200 font-bold">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* By Severity */}
                <div className="bg-zinc-900/60 border border-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm">
                    <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider mb-6">Severity Distribution</h3>
                    <div className="h-64 flex items-center justify-center">
                        <Doughnut
                            data={sevData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                cutout: '65%',
                                plugins: {
                                    legend: { display: false },
                                    tooltip: CHART_OPTIONS_BASE.plugins.tooltip,
                                },
                            }}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-6">
                        {['low', 'medium', 'high', 'critical'].map(sev => (
                            <div key={sev} className="flex items-center justify-between text-xs px-2 py-1.5 rounded-lg bg-zinc-800/30">
                                <span className="text-zinc-400 capitalize">{sev}</span>
                                <span className="text-zinc-200 font-bold">{data.by_severity?.[sev] || 0}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* By Region */}
                <div className="bg-zinc-900/60 border border-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm">
                    <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider mb-6">Top Regions</h3>
                    <div className="h-72">
                        <Bar
                            data={regionData}
                            options={{
                                ...CHART_OPTIONS_BASE,
                                indexAxis: 'y',
                                scales: {
                                    ...CHART_OPTIONS_BASE.scales,
                                    x: { ...CHART_OPTIONS_BASE.scales.x, beginAtZero: true },
                                    y: { ...CHART_OPTIONS_BASE.scales.y, ticks: { ...CHART_OPTIONS_BASE.scales.y.ticks, autoSkip: false } },
                                }
                            }}
                        />
                    </div>
                </div>

                {/* By Source */}
                <div className="bg-zinc-900/60 border border-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm">
                    <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider mb-6">Events by Source API</h3>
                    <div className="h-72">
                        <Bar
                            data={sourceData}
                            options={{
                                ...CHART_OPTIONS_BASE,
                                scales: {
                                    ...CHART_OPTIONS_BASE.scales,
                                    x: { ...CHART_OPTIONS_BASE.scales.x },
                                    y: { ...CHART_OPTIONS_BASE.scales.y, beginAtZero: true },
                                }
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Last 24h by type */}
            {data.last_24h_by_type && Object.keys(data.last_24h_by_type).length > 0 && (
                <div className="bg-zinc-900/60 border border-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm">
                    <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider mb-6">Last 24 Hours Activity</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                        {Object.entries(data.last_24h_by_type).map(([type, count]) => {
                            const tc = TYPE_COLORS[type];
                            return (
                                <div key={type} className="text-center p-4 rounded-xl bg-zinc-800/30 border border-zinc-700/30">
                                    <div className="text-2xl font-black text-white mb-1">{count}</div>
                                    <div className="text-xs text-zinc-500 capitalize">{type.replace('_', ' ')}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
