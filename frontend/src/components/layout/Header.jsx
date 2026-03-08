import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Settings, User, X } from 'lucide-react';

export default function Header({ onSearch, notificationCount }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const searchTimer = useRef(null);
 
    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchQuery(value);

        // Debounced search
        if (searchTimer.current) clearTimeout(searchTimer.current);
        searchTimer.current = setTimeout(() => {
            onSearch?.(value);
        }, 400);
    };

    const clearSearch = () => {
        setSearchQuery('');
        onSearch?.('');
    };

    return (
        <header className="h-16 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-50">
            <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold shadow-lg shadow-orange-500/20">
                    🌍
                </div>
                <h1 className="text-xl font-display font-bold text-white tracking-tight">
                    Terra<span className="text-orange-500">Alert</span>
                </h1>
                <span className="hidden md:inline text-[10px] text-zinc-600 uppercase tracking-widest ml-2 font-medium">Disaster Intelligence</span>
            </div>

            <div className="hidden md:flex flex-1 max-w-xl mx-8 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    placeholder="Search disasters, locations, regions..."
                    className={`w-full bg-zinc-900/60 border rounded-xl py-2.5 pl-10 pr-10 text-sm text-zinc-200 focus:outline-none transition-all ${isSearchFocused ? 'border-orange-500/40 shadow-lg shadow-orange-500/5' : 'border-zinc-800/50'
                        }`}
                />
                {searchQuery && (
                    <button
                        onClick={clearSearch}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>

            <div className="flex items-center gap-3 text-zinc-400">
                <button className="hover:text-white transition-colors relative p-2 rounded-lg hover:bg-zinc-800/50">
                    <Bell className="w-5 h-5" />
                    {notificationCount > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center px-1 animate-pulse">
                            {notificationCount > 9 ? '9+' : notificationCount}
                        </span>
                    )}
                </button>
                <button className="hover:text-white transition-colors p-2 rounded-lg hover:bg-zinc-800/50">
                    <Settings className="w-5 h-5" />
                </button>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 border border-zinc-600/50 flex items-center justify-center text-zinc-300">
                    <User className="w-4 h-4" />
                </div>
            </div>
        </header>
    );
}
