import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, StarOff, Calendar, AlertCircle } from 'lucide-react';
import { useStockNews } from '../hooks/useStockNews';
import { useWatchlist } from '../hooks/useWatchlist';
import NewsCard from '../components/news/NewsCard';
import NewsCardSkeleton from '../components/news/NewsCardSkeleton';
import Sidebar from '../components/layout/Sidebar';

export default function StockPage() {
  const { symbol } = useParams();
  const { isWatched, addToWatchlist, removeFromWatchlist } = useWatchlist();
  
  const cleanSymbol = symbol ? symbol.toUpperCase() : '';
  const watched = isWatched(cleanSymbol);

  const { data: articles = [], isLoading, isError, error } = useStockNews(cleanSymbol);

  const handleWatchToggle = () => {
    if (watched) {
      removeFromWatchlist(cleanSymbol);
    } else {
      addToWatchlist(cleanSymbol, `${cleanSymbol} Company Profile`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row gap-8">
      {/* Main Stock News Feed */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        {/* Stock Page Header */}
        <div className="glass-effect rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-2">
            <Link
              to="/"
              className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-blue-500 transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to Dashboard</span>
            </Link>
            <div className="flex items-baseline gap-3 mt-1">
              <h1 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight m-0">
                {cleanSymbol}
              </h1>
              <span className="text-xs uppercase font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-700/50">
                Stock Profile
              </span>
            </div>
          </div>

          <button
            onClick={handleWatchToggle}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md cursor-pointer border ${
              watched
                ? 'bg-amber-500/10 text-amber-500 border-amber-500/30 hover:bg-amber-500/20'
                : 'bg-blue-500 text-white border-transparent hover:bg-blue-600 shadow-blue-500/10'
            }`}
          >
            {watched ? (
              <>
                <StarOff size={16} />
                <span>Remove Watchlist</span>
              </>
            ) : (
              <>
                <Star size={16} className="fill-current" />
                <span>Add to Watchlist</span>
              </>
            )}
          </button>
        </div>

        {/* Stock News Title */}
        <div className="px-1">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Recent News for {cleanSymbol}
          </h2>
        </div>

        {/* Feed List */}
        {isLoading ? (
          <div className="flex flex-col gap-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <NewsCardSkeleton key={idx} />
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-red-500/10 bg-red-500/5 p-6 text-center flex flex-col items-center justify-center gap-2">
            <AlertCircle className="text-red-500 w-8 h-8" />
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Failed to load stock news</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {error?.message || 'Check your connections or API key limits.'}
            </p>
          </div>
        ) : articles.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/50 dark:border-slate-800/50 border-dashed p-12 text-center flex flex-col items-center justify-center gap-2">
            <Calendar className="text-slate-300 dark:text-slate-700 w-8 h-8 stroke-[1.5]" />
            <h3 className="font-semibold text-slate-700 dark:text-slate-300">No stock news found</h3>
            <p className="text-xs text-slate-500 dark:text-slate-500 max-w-xs mt-1">
              There is no recent news available for this symbol on the free tier database.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {articles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>

      {/* Sidebar navigation */}
      <div className="lg:w-64 shrink-0">
        <Sidebar />
      </div>
    </div>
  );
}
