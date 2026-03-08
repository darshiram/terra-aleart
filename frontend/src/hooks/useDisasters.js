import { useState, useEffect, useCallback, useRef } from 'react';

const API_BASE = 'http://127.0.0.1:8000/api/disasters';
const WS_URL = 'ws://127.0.0.1:8000/api/disasters/ws';

export function useDisasters() {
    const [disasters, setDisasters] = useState([]);
    const [isConnected, setIsConnected] = useState(false);
    const [selectedDisaster, setSelectedDisaster] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const [analyticsData, setAnalyticsData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        types: ['earthquake', 'flood', 'storm', 'wildfire', 'volcano', 'road_accident'],
        severity: null,
        search: '',
        dateFrom: null,
        dateTo: null,
        minMagnitude: null,
        region: null,
    });

    const wsRef = useRef(null);

    // Fetch disasters from API with filters
    const fetchDisasters = useCallback(async () => {
        try {
            const params = new URLSearchParams();
            if (filters.types && filters.types.length < 6) {
                params.set('type', filters.types.join(','));
            }
            if (filters.severity) params.set('severity', filters.severity);
            if (filters.search) params.set('search', filters.search);
            if (filters.dateFrom) params.set('date_from', filters.dateFrom);
            if (filters.dateTo) params.set('date_to', filters.dateTo);
            if (filters.minMagnitude) params.set('min_magnitude', filters.minMagnitude);
            if (filters.region) params.set('region', filters.region);
            params.set('limit', '1000');

            const url = `${API_BASE}?${params.toString()}`;
            const res = await fetch(url);
            const data = await res.json();
            if (data.status === 'success') {
                setDisasters(data.data);
            }
        } catch (err) {
            console.error("Failed to fetch disasters:", err);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    // Fetch analytics
    const fetchAnalytics = useCallback(async () => {
        try {
            const res = await fetch(`${API_BASE}/analytics/summary`);
            const data = await res.json();
            if (data.status === 'success') {
                setAnalyticsData(data.data);
            }
        } catch (err) {
            console.error("Failed to fetch analytics:", err);
        }
    }, []);

    // Search disasters
    const searchDisasters = useCallback(async (query) => {
        if (!query || query.length < 2) {
            fetchDisasters();
            return;
        }
        try {
            const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}&limit=100`);
            const data = await res.json();
            if (data.status === 'success') {
                setDisasters(data.data);
            }
        } catch (err) {
            console.error("Search failed:", err);
        }
    }, [fetchDisasters]);

    // Add notification
    const addNotification = useCallback((event) => {
        const notification = {
            id: Date.now() + Math.random(),
            ...event,
            createdAt: Date.now(),
        };
        setNotifications(prev => [notification, ...prev].slice(0, 20));
    }, []);

    // Dismiss notification
    const dismissNotification = useCallback((id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    // Toggle type filter
    const toggleTypeFilter = useCallback((type) => {
        setFilters(prev => {
            const types = prev.types.includes(type)
                ? prev.types.filter(t => t !== type)
                : [...prev.types, type];
            return { ...prev, types };
        });
    }, []);

    // Initial fetch
    useEffect(() => {
        fetchDisasters();
        fetchAnalytics();
    }, [fetchDisasters, fetchAnalytics]);

    // WebSocket connection
    useEffect(() => {
        const ws = new WebSocket(WS_URL);
        wsRef.current = ws;

        ws.onopen = () => setIsConnected(true);

        ws.onmessage = (event) => {
            try {
                const newDisaster = JSON.parse(event.data);
                setDisasters(prev => [newDisaster, ...prev].slice(0, 1500));

                // Notify for high/critical events
                if (newDisaster.severity === 'critical' || newDisaster.severity === 'high') {
                    addNotification(newDisaster);
                }
            } catch (e) {
                console.error("WS parse error:", e);
            }
        };

        ws.onclose = () => setIsConnected(false);
        ws.onerror = () => setIsConnected(false);

        return () => ws.close();
    }, [addNotification]);

    // Refresh analytics every 60s
    useEffect(() => {
        const interval = setInterval(fetchAnalytics, 60000);
        return () => clearInterval(interval);
    }, [fetchAnalytics]);

    return {
        disasters,
        isConnected,
        loading,
        selectedDisaster,
        setSelectedDisaster,
        notifications,
        dismissNotification,
        analyticsData,
        filters,
        setFilters,
        toggleTypeFilter,
        searchDisasters,
        fetchDisasters,
        fetchAnalytics,
    };
}
