import React from 'react';
import { useFilterStore } from '../../store/filterStore';
import { Sparkles, Clock, Globe2 } from 'lucide-react';

export default function NewsFilters() {
  const { market, setMarket, sortBy, setSortBy } = useFilterStore();

  const markets = [
    { id: 'all', label: 'All Markets', icon: Globe2 },
    { id: 'indian', label: '🇮🇳 Indian Market', icon: null },
    { id: 'global', label: '🌍 Global Market', icon: null }
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between pb-2">
      {/* Market Selector Tabs */}
      <div className="flex bg-slate-100/80 dark:bg-slate-800/40 p-1 rounded-xl border border-slate-200/40 dark:border-slate-800/40">
        {markets.map((m) => {
          const isActive = market === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setMarket(m.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                isActive
                  ? 'bg-white dark:bg-slate-900 text-blue-500 shadow-sm border border-slate-200/50 dark:border-slate-800/50'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {m.icon && <m.icon size={14} />}
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sorting Control */}
      <div className="flex items-center gap-2 bg-slate-100/80 dark:bg-slate-800/40 p-1 rounded-xl border border-slate-200/40 dark:border-slate-800/40 shrink-0">
        <button
          onClick={() => setSortBy('latest')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            sortBy === 'latest'
              ? 'bg-white dark:bg-slate-900 text-blue-500 shadow-sm border border-slate-200/50 dark:border-slate-800/50'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Clock size={13} />
          <span>Latest</span>
        </button>
        <button
          onClick={() => setSortBy('impact')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
            sortBy === 'impact'
              ? 'bg-white dark:bg-slate-900 text-amber-500 shadow-sm border border-slate-200/50 dark:border-slate-800/50'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Sparkles size={13} />
          <span>Top Impact</span>
        </button>
      </div>
    </div>
  );
}
