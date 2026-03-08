import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

export default function DashboardLayout({
    children,
    disasters,
    activeTypes,
    onToggleType,
    onNavigate,
    currentView,
    onSearch,
    notificationCount,
}) {
    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-body selection:bg-orange-500/30">
            <Header onSearch={onSearch} notificationCount={notificationCount} />
            <div className="flex flex-1 overflow-hidden relative">
                <Sidebar
                    disasters={disasters}
                    activeTypes={activeTypes}
                    onToggleType={onToggleType}
                    onNavigate={onNavigate}
                    currentView={currentView}
                />
                <main className="flex-1 relative bg-black">
                    {children}
                </main>
            </div>
        </div>
    );
}
