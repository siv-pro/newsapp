import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Trash2, ArrowLeft, ChevronRight } from 'lucide-react';
import { useWatchlist } from '../hooks/useWatchlist';
import Sidebar from '../components/layout/Sidebar';

export default function WatchlistPage() {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row gap-8">
      {/* Main Watchlist Manager */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        {/* Header */}
        <div className="glass-effect rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800/80 flex flex-col gap-2">
          <Link
            to="/"
            className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-blue-500 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Dashboard</span>
          </Link>
          <div className="flex items-center gap-2 mt-1">
            <Star className="text-amber-500 fill-amber-500/25 w-6 h-6" />
            <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight m-0">
              Watchlist Manager
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Track custom stocks, indices, or digital assets saved locally on your device.
          </p>
        </div>

        {/* Watchlist Grid */}
        {watchlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {watchlist.map((item) => (
              <div
                key={item.symbol}
                className="group flex items-center justify-between p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900 hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300"
              >
                <Link
                  to={`/stock/${item.symbol}`}
                  className="flex-1 min-w-0 pr-3 flex items-center justify-between"
                >
                  <div className="flex flex-col min-w-0">
                    <span className="text-base font-bold text-slate-800 dark:text-slate-200 tracking-tight">
                      {item.symbol}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500 truncate max-w-[200px]">
                      {item.description || 'Stock Profile'}
                    </span>
                  </div>
                  <ChevronRight size={16} className="text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </Link>

                <button
                  onClick={() => removeFromWatchlist(item.symbol)}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer border border-transparent hover:border-red-500/20"
                  title="Remove from watchlist"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-200/50 dark:border-slate-800/50 border-dashed p-16 text-center flex flex-col items-center justify-center gap-3">
            <div className="p-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">
              <Star size={36} className="stroke-[1.5]" />
            </div>
            <h3 className="font-bold text-slate-700 dark:text-slate-300 mt-2">Your watchlist is empty</h3>
            <p className="text-xs text-slate-500 dark:text-slate-500 max-w-xs mt-1 leading-normal">
              There are no stock tickers in your watchlist. Use the search bar above to look up stock symbols and click the star to add them.
            </p>
            <Link
              to="/"
              className="text-xs font-semibold px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/10 mt-2"
            >
              Go to Dashboard
            </Link>
          </div>
        )}
      </div>

      {/* Sidebar navigation */}
      <div className="lg:w-64 shrink-0 hidden lg:block">
        <Sidebar />
      </div>
    </div>
  );
}
