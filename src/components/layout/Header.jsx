import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';
import StockSearch from '../stock/StockSearch';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full glass-effect border-b border-slate-200/80 dark:border-slate-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20 group-hover:scale-105 transition-transform duration-300">
            <TrendingUp size={20} className="animate-pulse" />
          </div>
          <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-blue-400 dark:to-indigo-500 bg-clip-text text-transparent">
            MarketPulse
          </span>
        </Link>

        {/* Stock Search Autocomplete */}
        <div className="flex-1 max-w-md hidden md:block">
          <StockSearch />
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            to="/watchlist"
            className="md:hidden text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-500 border border-blue-500/20 hover:bg-blue-500/25 transition-colors"
          >
            Watchlist
          </Link>
        </div>
      </div>
      
      {/* Mobile search bar container below header on small screens */}
      <div className="px-4 pb-3 pt-1 md:hidden border-b border-slate-200/50 dark:border-slate-800/30 glass-effect">
        <StockSearch />
      </div>
    </header>
  );
}
