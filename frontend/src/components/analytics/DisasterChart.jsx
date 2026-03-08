import React, { useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DisasterChart({ disasters = [] }) {
    const chartData = useMemo(() => {
        const counts = { earthquake: 0, flood: 0, storm: 0, wildfire: 0 };
        disasters.forEach(d => {
            if (counts[d.type] !== undefined) counts[d.type]++;
        });

        return {
            labels: ['Earthquakes', 'Floods', 'Storms', 'Wildfires'],
            datasets: [
                {
                    data: [counts.earthquake, counts.flood, counts.storm, counts.wildfire],
                    backgroundColor: [
                        'rgb(239, 68, 68)',
                        'rgb(59, 130, 246)',
                        'rgb(234, 179, 8)',
                        'rgb(249, 115, 22)'
                    ],
                    borderWidth: 0,
                },
            ],
        };
    }, [disasters]);

    return (
        <div className="mt-4 p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Event Distribution</h3>
            {disasters.length > 0 ? (
                <div className="w-full aspect-square max-h-48 mx-auto">
                    <Doughnut data={chartData} options={{ plugins: { legend: { display: false } }, maintainAspectRatio: false }} />
                </div>
            ) : (
                <p className="text-sm text-zinc-400">Loading data...</p>
            )}
            <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-medium">
                <div className="flex justify-between"><span className="text-red-500">Earthquake</span> <span>{chartData.datasets[0].data[0]}</span></div>
                <div className="flex justify-between"><span className="text-blue-500">Flood</span> <span>{chartData.datasets[0].data[1]}</span></div>
                <div className="flex justify-between"><span className="text-yellow-500">Storm</span> <span>{chartData.datasets[0].data[2]}</span></div>
                <div className="flex justify-between"><span className="text-orange-500">Wildfire</span> <span>{chartData.datasets[0].data[3]}</span></div>
            </div>
        </div>
    );
}
