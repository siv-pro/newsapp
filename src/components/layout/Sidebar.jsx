import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  Newspaper, Briefcase, Globe, Cpu, FlaskConical, Heart, 
  Trash2, Star, ChevronRight
} from 'lucide-react';
import { useFilterStore } from '../../store/filterStore';
import { useWatchlist } from '../../hooks/useWatchlist';

export default function Sidebar() {
  const { category, setCategory } = useFilterStore();
  const { watchlist, removeFromWatchlist } = useWatchlist();
  const navigate = useNavigate();

  const categories = [
    { id: 'all', name: 'All News', icon: Newspaper },
    { id: 'economy', name: 'Economy & Business', icon: Briefcase },
    { id: 'politics', name: 'Politics', icon: Globe },
    { id: 'technology', name: 'Technology', icon: Cpu },
    { id: 'science', name: 'Science', icon: FlaskConical },
    { id: 'lifestyle', name: 'Lifestyle & Trends', icon: Heart }
  ];

  return (
    <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-6">
      {/* Category Selection Card */}
      <div className="glass-effect rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800/80">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 px-2">
          Categories
        </h3>
        <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setCategory(cat.id);
                  navigate('/'); // redirect to homepage to show category filter
                }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer whitespace-nowrap lg:whitespace-normal shrink-0 ${
                  isActive
                    ? 'bg-blue-500/10 text-blue-500 border border-blue-500/10'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/40 border border-transparent'
                }`}
              >
                <Icon size={18} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Local Watchlist Card */}
      <div className="glass-effect rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800/80 flex-1 min-h-[300px] flex flex-col">
        <div className="flex items-center gap-2 mb-3 px-2">
          <Star size={16} className="text-amber-500 fill-amber-500/25" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            My Watchlist
          </h3>
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 ml-auto">
            {watchlist.length}/20
          </span>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar max-h-[350px] lg:max-h-none flex flex-col gap-2">
          {watchlist.length > 0 ? (
            watchlist.map((item) => (
              <div
                key={item.symbol}
                className="group flex items-center justify-between p-2.5 rounded-xl border border-slate-100/50 dark:border-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800/40 hover:border-slate-200/80 dark:hover:border-slate-800/80 transition-all"
              >
                <Link
                  to={`/stock/${item.symbol}`}
                  className="flex-1 min-w-0 pr-2 flex items-center justify-between"
                >
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 tracking-tight">
                      {item.symbol}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 truncate max-w-[120px]">
                      {item.description || 'Stock Profile'}
                    </span>
                  </div>
                  <ChevronRight size={14} className="text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </Link>
                <button
                  onClick={() => removeFromWatchlist(item.symbol)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                  title="Remove from watchlist"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-8 px-4 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
              <Star size={24} className="text-slate-300 dark:text-slate-700 mb-2 stroke-[1.5]" />
              <p className="text-xs text-slate-400 dark:text-slate-500 leading-normal">
                Your watchlist is empty.
              </p>
              <p className="text-[10px] text-slate-400/80 dark:text-slate-500/80 mt-1 max-w-[150px]">
                Search stock symbols to add them here.
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
