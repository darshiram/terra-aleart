import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import MapContainer from './components/map/MapContainer';
import DisasterDetailPanel from './components/map/DisasterDetailPanel';
import AnalyticsDashboard from './components/analytics/AnalyticsDashboard';
import NotificationSystem from './components/notifications/NotificationSystem';
import LandingPage from './components/layout/LandingPage';
import { useDisasters } from './hooks/useDisasters';

function Dashboard() {
  const {
    disasters,
    isConnected,
    loading,
    selectedDisaster,
    setSelectedDisaster,
    notifications,
    dismissNotification,
    analyticsData,
    filters,
    toggleTypeFilter,
    searchDisasters,
    fetchAnalytics,
  } = useDisasters();

  const [currentView, setCurrentView] = useState('map');

  const handleNavigate = (view) => {
    setCurrentView(view);
    if (view === 'analytics') {
      fetchAnalytics();
    }
  };

  return (
    <DashboardLayout
      disasters={disasters}
      activeTypes={filters.types}
      onToggleType={toggleTypeFilter}
      onNavigate={handleNavigate}
      currentView={currentView}
      onSearch={searchDisasters}
      notificationCount={notifications.length}
    >
      {/* Connection Status Badge */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
        <div className={`px-4 py-1.5 rounded-full flex items-center gap-2 text-xs font-medium border backdrop-blur-xl pointer-events-auto shadow-xl ${isConnected
            ? 'bg-green-500/10 text-green-400 border-green-500/20'
            : 'bg-red-500/10 text-red-400 border-red-500/20'
          }`}>
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 glow-pulse' : 'bg-red-500 animate-pulse'}`} />
          {isConnected ? 'LIVE FEED ACTIVE' : 'RECONNECTING...'}
        </div>
      </div>

      {/* Main Content */}
      {currentView === 'map' && (
        <>
          <MapContainer
            disasters={disasters}
            onSelectDisaster={setSelectedDisaster}
            activeTypes={filters.types}
            selectedDisaster={selectedDisaster}
          />
          <DisasterDetailPanel
            disaster={selectedDisaster}
            onClose={() => setSelectedDisaster(null)}
          />
        </>
      )}

      {currentView === 'analytics' && (
        <AnalyticsDashboard
          analyticsData={analyticsData}
          disasters={disasters}
        />
      )}

      {/* Notification Toasts */}
      <NotificationSystem
        notifications={notifications}
        onDismiss={dismissNotification}
      />
    </DashboardLayout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
