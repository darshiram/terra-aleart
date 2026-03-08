import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col dark group/design-root overflow-x-hidden bg-background-dark text-slate-100 font-display selection:bg-primary/30">
            <div className="layout-container flex h-full grow flex-col">
                {/* Header */}
                <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 bg-background-dark/80 backdrop-blur-md px-6 md:px-16 py-4">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-3 text-primary">
                            <div className="size-8">
                                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z" fill="currentColor"></path>
                                    <path clipRule="evenodd" d="M39.998 12.236C39.9944 12.2537 39.9875 12.2845 39.9748 12.3294C39.9436 12.4399 39.8949 12.5741 39.8346 12.7175C39.8168 12.7597 39.7989 12.8007 39.7813 12.8398C38.5103 13.7113 35.9788 14.9393 33.7095 15.4811C30.9875 16.131 27.6413 16.5217 24 16.5217C20.3587 16.5217 17.0125 16.131 14.2905 15.4811C12.0012 14.9346 9.44505 13.6897 8.18538 12.8168C8.17384 12.7925 8.16216 12.767 8.15052 12.7408C8.09919 12.6249 8.05721 12.5114 8.02977 12.411C8.00356 12.3152 8.00039 12.2667 8.00004 12.2612C8.00004 12.261 8 12.2607 8.00004 12.2612C8.00004 12.2359 8.0104 11.9233 8.68485 11.3686C9.34546 10.8254 10.4222 10.2469 11.9291 9.72276C14.9242 8.68098 19.1919 8 24 8C28.8081 8 33.0758 8.68098 36.0709 9.72276C37.5778 10.2469 38.6545 10.8254 39.3151 11.3686C39.9006 11.8501 39.9857 12.1489 39.998 12.236ZM4.95178 15.2312L21.4543 41.6973C22.6288 43.5809 25.3712 43.5809 26.5457 41.6973L43.0534 15.223C43.0709 15.1948 43.0878 15.1662 43.104 15.1371L41.3563 14.1648C43.104 15.1371 43.1038 15.1374 43.104 15.1371L43.1051 15.135L43.1065 15.1325L43.1101 15.1261L43.1199 15.1082C43.1276 15.094 43.1377 15.0754 43.1497 15.0527C43.1738 15.0075 43.2062 14.9455 43.244 14.8701C43.319 14.7208 43.4196 14.511 43.5217 14.2683C43.6901 13.8679 44 13.0689 44 12.2609C44 10.5573 43.003 9.22254 41.8558 8.2791C40.6947 7.32427 39.1354 6.55361 37.385 5.94477C33.8654 4.72057 29.133 4 24 4C18.867 4 14.1346 4.72057 10.615 5.94478C8.86463 6.55361 7.30529 7.32428 6.14419 8.27911C4.99695 9.22255 3.99999 10.5573 3.99999 12.2609C3.99999 13.1275 4.29264 13.9078 4.49321 14.3607C4.60375 14.6102 4.71348 14.8196 4.79687 14.9689C4.83898 15.0444 4.87547 15.1065 4.9035 15.1529C4.91754 15.1762 4.92954 15.1957 4.93916 15.2111L4.94662 15.223L4.95178 15.2312ZM35.9868 18.996L24 38.22L12.0131 18.996C12.4661 19.1391 12.9179 19.2658 13.3617 19.3718C16.4281 20.1039 20.0901 20.5217 24 20.5217C27.9099 20.5217 31.5719 20.1039 34.6383 19.3718C35.082 19.2658 35.5339 19.1391 35.9868 18.996Z" fill="currentColor" fillRule="evenodd"></path>
                                </svg>
                            </div>
                            <h2 className="text-slate-100 text-xl font-bold leading-tight tracking-tight">TerraAlert</h2>
                        </div>
                        <nav className="hidden lg:flex items-center gap-8">
                            <a className="text-slate-300 hover:text-primary transition-colors text-sm font-medium" href="#">Live Map</a>
                            <a className="text-slate-300 hover:text-primary transition-colors text-sm font-medium" href="#">Analytics</a>
                            <a className="text-slate-300 hover:text-primary transition-colors text-sm font-medium" href="#">Alerts</a>
                            <a className="text-slate-300 hover:text-primary transition-colors text-sm font-medium" href="#">Resources</a>
                        </nav>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center bg-surface-dark border border-white/10 rounded-lg px-3 py-1.5 gap-2">
                            <span className="material-symbols-outlined text-slate-400 text-sm">search</span>
                            <input className="bg-transparent border-none focus:ring-0 text-sm w-40 text-slate-100 placeholder:text-slate-500" placeholder="Search coordinates..." type="text" />
                        </div>
                        <button onClick={() => navigate('/app')} className="bg-primary text-background-dark px-5 py-2 rounded-lg text-sm font-bold hover:brightness-110 transition-all">
                            Launch Dashboard
                        </button>
                    </div>
                </header>

                {/* Hero Section */}
                <main className="flex-1">
                    <section className="topo-bg relative overflow-hidden py-20 px-6 md:px-16 lg:py-32">
                        <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
                            <div className="flex flex-col gap-8 z-10">
                                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full w-fit">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                    </span>
                                    <span className="text-xs font-bold text-primary tracking-wider uppercase">Live Satellite Uplink Active</span>
                                </div>
                                <h1 className="text-slate-100 text-5xl md:text-7xl font-black leading-[1.1] tracking-tighter">
                                    Monitor Global Events <br /><span className="italic text-primary">In Real-Time</span>
                                </h1>
                                <p className="text-slate-400 text-lg md:text-xl max-w-xl leading-relaxed">
                                    A high-fidelity intelligence layer for global seismic, atmospheric, and transportation monitoring. Advanced disaster detection powered by 85,000+ IoT sensors.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <button onClick={() => navigate('/app')} className="bg-primary text-background-dark px-8 py-4 rounded-xl text-lg font-bold hover:shadow-[0_0_20px_rgba(13,242,242,0.4)] transition-all flex items-center gap-2">
                                        <span className="material-symbols-outlined">dashboard</span>
                                        Launch Dashboard
                                    </button>
                                    <button className="bg-white/5 border border-white/10 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/10 transition-all">
                                        View Map
                                    </button>
                                </div>
                            </div>
                            <div className="relative group">
                                <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full"></div>
                                <div className="relative aspect-square w-full max-w-[500px] mx-auto bg-background-dark/50 rounded-full border border-white/10 flex items-center justify-center p-4">
                                    <div className="w-full h-full rounded-full bg-cover bg-center border-4 border-primary/30" data-alt="3D digital glowing globe with data points" data-location="Global" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDe6z7o8e-tFMSTrYEX4FInE3vnLv5dp5rFj2xHlIBr2WteB8N6U98Ak08OFPLitWJODKG3Kh8oj2hPPZ_qaWF31vW-ivKlyby1bFcivqa9z2dwbcdDbLSxStGE45jwcHq0O5wVA-_UCigXHNTrC5O_NJt1gL49rU4WuJwPf7D19RgcZAtZHq4HKv9f023AujE4OoYO6K5EbJvhmcxdu22aVm9x3lblbbcqU0oCTu-0Io8mzuK269-s_3lJTD0-t6xObE2Ve9SoYQNE')" }}>
                                    </div>
                                    <div className="absolute -top-4 -right-4 bg-surface-dark border border-white/10 p-4 rounded-xl shadow-2xl animate-bounce">
                                        <div className="flex items-center gap-3">
                                            <span className="material-symbols-outlined text-accent-orange">warning</span>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">New Alert</p>
                                                <p className="text-sm font-bold">Mag 6.2 - Japan</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Stats Bar */}
                    <section className="px-6 md:px-16 py-12 -mt-16 relative z-20">
                        <div className="max-w-[1280px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="bg-surface-dark/80 backdrop-blur border border-white/10 p-6 rounded-2xl">
                                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Active Events</p>
                                <div className="flex items-end justify-between">
                                    <h3 className="text-3xl font-black text-white">124</h3>
                                    <span className="text-primary text-sm font-bold">+12.4% <span className="material-symbols-outlined text-xs align-middle">trending_up</span></span>
                                </div>
                            </div>
                            <div className="bg-surface-dark/80 backdrop-blur border border-white/10 p-6 rounded-2xl">
                                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Sensors Live</p>
                                <div className="flex items-end justify-between">
                                    <h3 className="text-3xl font-black text-white">85.2k</h3>
                                    <span className="text-primary text-sm font-bold">99.9% <span className="material-symbols-outlined text-xs align-middle">check_circle</span></span>
                                </div>
                            </div>
                            <div className="bg-surface-dark/80 backdrop-blur border border-white/10 p-6 rounded-2xl">
                                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Avg Global AQI</p>
                                <div className="flex items-end justify-between">
                                    <h3 className="text-3xl font-black text-white">42</h3>
                                    <span className="text-accent-orange text-sm font-bold">-2.1% <span className="material-symbols-outlined text-xs align-middle">trending_down</span></span>
                                </div>
                            </div>
                            <div className="bg-surface-dark/80 backdrop-blur border border-white/10 p-6 rounded-2xl">
                                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Active Flights</p>
                                <div className="flex items-end justify-between">
                                    <h3 className="text-3xl font-black text-white">18.4k</h3>
                                    <span className="text-primary text-sm font-bold">+8% <span className="material-symbols-outlined text-xs align-middle">flight_takeoff</span></span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Tracking */}
                    <section className="px-6 md:px-16 py-20">
                        <div className="max-w-[1280px] mx-auto">
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                                <div>
                                    <h2 className="text-3xl font-black text-white mb-4">Earthquake &amp; Storm Tracking</h2>
                                    <p className="text-slate-400 max-w-xl">Deep integration with USGS and NOAA satellites for sub-second disaster latency alerts and predictive modeling.</p>
                                </div>
                                <a className="text-primary font-bold flex items-center gap-2 hover:underline" href="#">
                                    View Historical Data <span className="material-symbols-outlined">arrow_forward</span>
                                </a>
                            </div>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="group relative aspect-video overflow-hidden rounded-3xl border border-white/10">
                                    <img className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" data-alt="Satellite thermal view of a tropical storm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8i3viZLgccWlIkFoANZHxdGWZ55QwhHSXs2ihk2z2SVY-pVVnkxnE46aJw64mfHCT9k31b9ryXffOVftNJjx5oMGuIoRMrFOFWs_o3qI67HY7Tqp61QSDyuWJ1Az_eaBqaQLFgmC6a0oz2-Oc4KJBH5Dn-21Rw-7wpkTOy007mmceXhIJEp8FnL0QMsZndV_rs8vHNfy_MsTUgYJVpzwoD8yyZludcSaFv_jpYZ42JLAxp4c9yFKew9Sdak75uSj19E51HN1ggdBh" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent"></div>
                                    <div className="absolute bottom-0 left-0 p-8">
                                        <span className="bg-accent-orange text-background-dark px-3 py-1 rounded text-xs font-bold uppercase mb-4 inline-block">Hurricane Tracker</span>
                                        <h3 className="text-2xl font-bold text-white mb-2">Tropical Storm 'Alpha'</h3>
                                        <p className="text-slate-300">Category 4 • Winds: 135mph • Location: Gulf Coast</p>
                                    </div>
                                </div>
                                <div className="group relative aspect-video overflow-hidden rounded-3xl border border-white/10">
                                    <img className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" data-alt="Seismic map of fault lines with pulse dots" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALIq0hBEzII6j9NisTPS4EYG_TCQ5WaSeucSFa5rQajzG6d8Z0gNY5W4DFkBpJc7yRVRicDXz312fCw5fvYdGaxAala6wltAGkNOopWw2vbRqBwLz96ZmCnnXPEeY-ObQDNJsizWuorBpMgwsniNIqBaAEnrHGpg8xKjwwrkkhWT_iF4jJWQwoYJnJ9iqWCwUIauD-MfSkzfOZMh05qoPJfOaQ7Q1oYnZg1z5ws9NSUvYXwceHqzM08eSAl4B6p3u5kTJrVSkFetri" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent"></div>
                                    <div className="absolute bottom-0 left-0 p-8">
                                        <span className="bg-primary text-background-dark px-3 py-1 rounded text-xs font-bold uppercase mb-4 inline-block">Seismic Activity</span>
                                        <h3 className="text-2xl font-bold text-white mb-2">Ring of Fire Monitor</h3>
                                        <p className="text-slate-300">Active Sensors: 12,403 • Current Risk Level: Elevated</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Environmental Analytics */}
                    <section className="py-24 px-6 md:px-16 border-y border-white/10">
                        <div className="max-w-[1280px] mx-auto">
                            <div className="text-center mb-20">
                                <h2 className="text-4xl font-black text-white mb-4">Environmental Analytics</h2>
                                <p className="text-slate-400 max-w-2xl mx-auto">Hyper-local air quality index (AQI) and temperature mapping powered by our decentralized sensor mesh.</p>
                            </div>
                            <div className="grid md:grid-cols-3 gap-12">
                                <div className="flex flex-col items-center text-center gap-6">
                                    <div className="size-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined text-4xl">air</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white">Global AQI Mesh</h3>
                                    <p className="text-slate-400">Real-time particle tracking (PM2.5, PM10) across major metropolitan areas with historical trending.</p>
                                </div>
                                <div className="flex flex-col items-center text-center gap-6">
                                    <div className="size-16 rounded-2xl bg-accent-orange/20 flex items-center justify-center text-accent-orange">
                                        <span className="material-symbols-outlined text-4xl">thermostat</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white">Thermal Anomalies</h3>
                                    <p className="text-slate-400">Satellite-based thermal imaging detecting heat islands, forest fires, and volcanic precursors.</p>
                                </div>
                                <div className="flex flex-col items-center text-center gap-6">
                                    <div className="size-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined text-4xl">water_drop</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white">Hydrology Mapping</h3>
                                    <p className="text-slate-400">Monitoring global water levels, ocean currents, and flood zone vulnerability in high resolution.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Transportation Intelligence */}
                    <section className="px-6 md:px-16 py-24">
                        <div className="max-w-[1280px] mx-auto">
                            <div className="flex flex-col lg:flex-row gap-16 items-center">
                                <div className="lg:w-1/2 flex flex-col gap-8">
                                    <h2 className="text-4xl font-black text-white">Transportation Intelligence</h2>
                                    <p className="text-slate-400 text-lg">Integrated ADS-B and AIS tracking systems allow for complete situational awareness of global logistics and transportation flows.</p>
                                    <div className="space-y-6">
                                        <div className="flex gap-4">
                                            <div className="bg-primary/10 p-2 rounded h-fit">
                                                <span className="material-symbols-outlined text-primary">flight</span>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-white mb-1">Global Air Traffic</h4>
                                                <p className="text-sm text-slate-500">Live flight paths, tail number identification, and emergency transponder squawk monitoring.</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="bg-primary/10 p-2 rounded h-fit">
                                                <span className="material-symbols-outlined text-primary">directions_boat</span>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-white mb-1">Maritime Surveillance</h4>
                                                <p className="text-sm text-slate-500">AIS tracking for cargo vessels, tanker routes, and congestion analysis in major shipping lanes.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="bg-white/5 border border-white/10 text-white px-6 py-3 rounded-lg font-bold w-fit hover:bg-white/10 transition-all">
                                        Exploration Features
                                    </button>
                                </div>
                                <div className="lg:w-1/2 w-full">
                                    <div className="bg-surface-dark border border-white/10 rounded-3xl p-4 overflow-hidden relative shadow-2xl">
                                        <div className="bg-background-dark rounded-2xl aspect-[4/3] overflow-hidden relative group">
                                            <img className="w-full h-full object-cover opacity-80 mix-blend-screen scale-110 group-hover:scale-125 transition-transform duration-[10s]" data-alt="Digital schematic map with moving flight icons" data-location="Singapore Strait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAIeagNDGHY7DqXP84mhK5yJr83OgEmLs8Z3Yd-lruV6i5M8OVcE3c4tAv7_GHQP2GCgZbuOBJwK90W_TBwG4m8VklSF46RAUQdTwFGmCmD1moFahNotPzNBa_7funFUtVIa9gVY9TVkmbMMN6WtUh-lylFjRGTz7VwIDugWx5mQaLvqJyNR67XGLOd4iQGgCuw__EduOtqI0TxVZVQhYaEZ5uXDV08qmpXDVTUCajhL4r-eQFsKQi9lTTyT6wKmbAmPbTfxzdkbDO" />
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="bg-background-dark/90 p-4 rounded-xl border border-primary/30 text-center">
                                                    <p className="text-xs text-primary font-bold uppercase tracking-widest mb-1">Demo View</p>
                                                    <p className="text-sm text-slate-300">Live Traffic Visualization</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* CTA */}
                    <section className="px-6 md:px-16 py-24 mb-20">
                        <div className="max-w-[1280px] mx-auto bg-gradient-to-br from-primary to-accent-orange p-[1px] rounded-3xl overflow-hidden">
                            <div className="bg-background-dark px-10 py-20 rounded-[23px] text-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-primary/5 blur-[120px]"></div>
                                <div className="relative z-10 flex flex-col items-center gap-8">
                                    <h2 className="text-4xl md:text-6xl font-black text-white max-w-3xl leading-tight">Ready to access the global intelligence layer?</h2>
                                    <p className="text-slate-400 text-xl max-w-xl">Join government agencies, NGOs, and logistics firms using TerraAlert for critical decision making.</p>
                                    <div className="flex flex-wrap justify-center gap-4">
                                        <button onClick={() => navigate('/app')} className="bg-primary text-background-dark px-10 py-5 rounded-2xl text-xl font-extrabold hover:scale-105 transition-all shadow-xl shadow-primary/20">
                                            Launch Live Dashboard
                                        </button>
                                        <button className="bg-transparent border-2 border-white/20 text-white px-10 py-5 rounded-2xl text-xl font-extrabold hover:bg-white/10 transition-all">
                                            Contact Enterprise
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </main> 

                {/* Footer */}
                <footer className="bg-background-dark border-t border-white/10 px-6 md:px-16 py-12">
                    <div className="max-w-[1280px] mx-auto grid md:grid-cols-4 gap-12">
                        <div className="flex flex-col gap-6">
                            <div className="flex items-center gap-3 text-primary">
                                <div className="size-6">
                                    <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z" fill="currentColor"></path>
                                    </svg>
                                </div>
                                <h2 className="text-slate-100 text-lg font-bold">TerraAlert</h2>
                            </div>
                            <p className="text-slate-500 text-sm leading-relaxed">The world's leading high-fidelity global monitoring platform for intelligence and disaster prevention.</p>
                            <div className="flex gap-4">
                                <span className="material-symbols-outlined text-slate-500 hover:text-primary cursor-pointer transition-colors">public</span>
                                <span className="material-symbols-outlined text-slate-500 hover:text-primary cursor-pointer transition-colors">groups</span>
                                <span className="material-symbols-outlined text-slate-500 hover:text-primary cursor-pointer transition-colors">shield</span>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-6">Product</h4>
                            <ul className="space-y-4 text-sm text-slate-500">
                                <li><a className="hover:text-primary transition-colors" href="#">Global Map</a></li>
                                <li><a className="hover:text-primary transition-colors" href="#">Alert Engine</a></li>
                                <li><a className="hover:text-primary transition-colors" href="#">API Documentation</a></li>
                                <li><a className="hover:text-primary transition-colors" href="#">Mobile App</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-6">Sectors</h4>
                            <ul className="space-y-4 text-sm text-slate-500">
                                <li><a className="hover:text-primary transition-colors" href="#">Government</a></li>
                                <li><a className="hover:text-primary transition-colors" href="#">Maritime</a></li>
                                <li><a className="hover:text-primary transition-colors" href="#">Aviation</a></li>
                                <li><a className="hover:text-primary transition-colors" href="#">Infrastructure</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-6">Stay Informed</h4>
                            <div className="bg-surface-dark border border-white/10 p-1 rounded-lg flex">
                                <input className="bg-transparent border-none focus:ring-0 text-sm flex-1 text-slate-100 pl-3" placeholder="Email Address" type="email" />
                                <button className="bg-primary text-background-dark p-2 rounded-md">
                                    <span className="material-symbols-outlined text-sm block">send</span>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="max-w-[1280px] mx-auto mt-20 pt-8 border-t border-white/5 text-center text-slate-600 text-xs">
                        © 2024 TerraAlert. All rights reserved. Precision tracking active.
                    </div>
                </footer>
            </div>
        </div>
    );
}
