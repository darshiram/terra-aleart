import React, { useState, useMemo, useCallback } from 'react';
import DeckGL from '@deck.gl/react';
import { MapView, COORDINATE_SYSTEM } from '@deck.gl/core';
import { ScatterplotLayer, IconLayer, TextLayer } from '@deck.gl/layers';
import { HeatmapLayer } from '@deck.gl/aggregation-layers';
import Map from 'react-map-gl/maplibre';

const INITIAL_VIEW_STATE = {
    longitude: 30,
    latitude: 20,
    zoom: 2.5,
    minZoom: 1.5,
    maxZoom: 18,
    pitch: 45,
    bearing: -15,
};

// Dark terrain style from free providers
const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

const TYPE_COLORS = {
    earthquake: [239, 68, 68],     // Red
    flood: [59, 130, 246],         // Blue
    wildfire: [249, 115, 22],      // Orange
    storm: [234, 179, 8],          // Yellow
    volcano: [168, 85, 247],       // Purple
    road_accident: [236, 72, 153], // Pink
    landslide: [139, 92, 246],     // Violet
};

const TYPE_GLOW_COLORS = {
    earthquake: [239, 68, 68, 80],
    flood: [59, 130, 246, 80],
    wildfire: [249, 115, 22, 80],
    storm: [234, 179, 8, 80],
    volcano: [168, 85, 247, 80],
    road_accident: [236, 72, 153, 80],
    landslide: [139, 92, 246, 80],
};

const SEVERITY_RADIUS = {
    low: 3,
    medium: 5,
    high: 8,
    critical: 12,
};

export default function MapContainer({ disasters, onSelectDisaster, activeTypes, selectedDisaster }) {
    const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);
    const [hoverInfo, setHoverInfo] = useState(null);

    const filteredDisasters = useMemo(() => {
        if (!disasters || !activeTypes) return disasters || [];
        return disasters.filter(d => activeTypes.includes(d.type));
    }, [disasters, activeTypes]);

    const onHover = useCallback((info) => {
        if (info.object && !info.object.properties) {
            setHoverInfo(info);
        } else {
            setHoverInfo(null);
        }
    }, []);

    const onClick = useCallback((info) => {
        if (info.object && !info.object.properties && onSelectDisaster) {
            onSelectDisaster(info.object);
        }
    }, [onSelectDisaster]);

    const layers = useMemo(() => {
        const result = [];

        // Outer glow layer for critical events
        const criticalEvents = filteredDisasters.filter(d => d.severity === 'critical' || d.severity === 'high');
        result.push(
            new ScatterplotLayer({
                id: 'disaster-glow',
                data: criticalEvents,
                pickable: false,
                opacity: 0.3,
                stroked: false,
                filled: true,
                radiusScale: 1,
                radiusMinPixels: 12,
                radiusMaxPixels: 60,
                getPosition: d => d.location?.coordinates || [0, 0],
                getFillColor: d => TYPE_GLOW_COLORS[d.type] || [255, 255, 255, 60],
                getRadius: d => (SEVERITY_RADIUS[d.severity] || 5) * 25000,
                transitions: {
                    getRadius: { duration: 1000, easing: t => t },
                },
            })
        );

        // Main disaster markers
        result.push(
            new ScatterplotLayer({
                id: 'disaster-markers',
                data: filteredDisasters,
                pickable: true,
                opacity: 0.9,
                stroked: true,
                filled: true,
                radiusScale: 1,
                radiusMinPixels: 4,
                radiusMaxPixels: 25,
                lineWidthMinPixels: 1,
                getPosition: d => d.location?.coordinates || [0, 0],
                getFillColor: d => TYPE_COLORS[d.type] || [255, 255, 255],
                getLineColor: d => {
                    const c = TYPE_COLORS[d.type] || [255, 255, 255];
                    return [...c, 200];
                },
                getRadius: d => {
                    const base = SEVERITY_RADIUS[d.severity] || 5;
                    const magBoost = d.magnitude ? d.magnitude * 2 : 0;
                    return (base + magBoost) * 12000;
                },
                updateTriggers: {
                    getFillColor: [filteredDisasters],
                },
            })
        );

        // Selected marker highlight
        if (selectedDisaster) {
            result.push(
                new ScatterplotLayer({
                    id: 'selected-marker',
                    data: [selectedDisaster],
                    pickable: false,
                    opacity: 0.6,
                    stroked: true,
                    filled: false,
                    radiusScale: 1,
                    radiusMinPixels: 20,
                    radiusMaxPixels: 50,
                    lineWidthMinPixels: 3,
                    getPosition: d => d.location?.coordinates || [0, 0],
                    getLineColor: [255, 255, 255, 200],
                    getRadius: 80000,
                })
            );
        }

        return result;
    }, [filteredDisasters, selectedDisaster]);

    const getTooltip = useCallback(({ object }) => {
        if (!object || object.properties) return null;
        const mag = object.magnitude ? ` | M${object.magnitude}` : '';
        return {
            html: `
                <div style="
                    background: rgba(15,15,15,0.95);
                    border: 1px solid rgba(255,255,255,0.15);
                    border-radius: 10px;
                    padding: 12px 16px;
                    color: #fff;
                    font-family: 'Inter', sans-serif;
                    min-width: 200px;
                    backdrop-filter: blur(12px);
                    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
                ">
                    <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                        <span style="
                            width:10px;height:10px;border-radius:50%;
                            background:rgb(${(TYPE_COLORS[object.type] || [255, 255, 255]).join(',')});
                            box-shadow: 0 0 8px rgb(${(TYPE_COLORS[object.type] || [255, 255, 255]).join(',')});
                        "></span>
                        <span style="font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:1px;color:rgb(${(TYPE_COLORS[object.type] || [255, 255, 255]).join(',')})">
                            ${object.type?.replace('_', ' ')}
                        </span>
                    </div>
                    <div style="font-weight:600;font-size:14px;margin-bottom:4px;">${object.title}</div>
                    <div style="color:#999;font-size:11px;">
                        Severity: <span style="color:${object.severity === 'critical' ? '#ef4444' : object.severity === 'high' ? '#f97316' : '#eab308'};font-weight:600">${object.severity?.toUpperCase()}</span>${mag}
                    </div>
                    <div style="color:#666;font-size:10px;margin-top:4px;">
                        Source: ${object.source?.toUpperCase() || 'N/A'}
                    </div>
                </div>
            `,
            style: {
                backgroundColor: 'transparent',
                border: 'none',
                padding: 0,
            }
        };
    }, []);

    return (
        <div className="absolute inset-0 w-full h-full">
            <DeckGL
                viewState={viewState}
                onViewStateChange={({ viewState: vs }) => setViewState(vs)}
                views={[new MapView({ id: 'main-view', repeat: false })]}
                controller={{
                    dragRotate: true,
                    touchRotate: true,
                    keyboard: true,
                }}
                layers={layers}
                onHover={onHover}
                onClick={onClick}
                getTooltip={getTooltip}
                getCursor={({ isHovering }) => isHovering ? 'pointer' : 'grab'}
            >
                <Map
                    mapStyle={MAP_STYLE}
                    attributionControl={false}
                />
            </DeckGL>

            {/* Map Controls Overlay */}
            <div className="absolute bottom-6 right-6 z-10 flex flex-col gap-2">
                <button
                    onClick={() => setViewState(v => ({ ...v, zoom: Math.min(v.zoom + 1, 18) }))}
                    className="w-10 h-10 rounded-lg bg-zinc-900/80 border border-zinc-700/50 text-white flex items-center justify-center hover:bg-zinc-800 transition-colors backdrop-blur-md text-lg font-bold"
                >+</button>
                <button
                    onClick={() => setViewState(v => ({ ...v, zoom: Math.max(v.zoom - 1, 1.5) }))}
                    className="w-10 h-10 rounded-lg bg-zinc-900/80 border border-zinc-700/50 text-white flex items-center justify-center hover:bg-zinc-800 transition-colors backdrop-blur-md text-lg font-bold"
                >−</button>
                <button
                    onClick={() => setViewState(v => ({ ...v, pitch: v.pitch > 0 ? 0 : 45, bearing: v.bearing !== 0 ? 0 : -15 }))}
                    className="w-10 h-10 rounded-lg bg-zinc-900/80 border border-zinc-700/50 text-white flex items-center justify-center hover:bg-zinc-800 transition-colors backdrop-blur-md text-xs font-bold"
                >3D</button>
                <button
                    onClick={() => setViewState(INITIAL_VIEW_STATE)}
                    className="w-10 h-10 rounded-lg bg-zinc-900/80 border border-zinc-700/50 text-white flex items-center justify-center hover:bg-zinc-800 transition-colors backdrop-blur-md"
                >
                    <span className="material-symbols-outlined text-sm">my_location</span>
                </button>
            </div>

            {/* Event count overlay */}
            <div className="absolute bottom-6 left-6 z-10 bg-zinc-900/80 backdrop-blur-md border border-zinc-700/50 rounded-xl px-4 py-3">
                <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Active Events</div>
                <div className="text-2xl font-black text-white">{filteredDisasters.length.toLocaleString()}</div>
            </div>
        </div>
    );
}
