import React from 'react';
import { useFilterStore } from '../../store/filterStore';
import { useNews } from '../../hooks/useNews';
import NewsCard from './NewsCard';
import NewsCardSkeleton from './NewsCardSkeleton';
import { AlertCircle, RotateCw } from 'lucide-react';

export default function NewsFeed() {
  const { market, category, sortBy, searchQuery } = useFilterStore();
  const { data: articles = [], isLoading, isError, error, refetch } = useNews(
    market,
    category,
    sortBy,
    searchQuery
  );

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 6 }).map((_, idx) => (
          <NewsCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-red-500/10 bg-red-500/5 p-6 text-center flex flex-col items-center justify-center gap-3">
        <AlertCircle className="text-red-500 w-8 h-8" />
        <div>
          <h3 className="font-bold text-slate-800 dark:text-slate-200">Failed to load news</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {error?.message || 'Please check your connection and API keys.'}
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 cursor-pointer"
        >
          <RotateCw size={14} />
          <span>Try Again</span>
        </button>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200/50 dark:border-slate-800/50 border-dashed p-12 text-center flex flex-col items-center justify-center gap-2">
        <AlertCircle className="text-slate-300 dark:text-slate-700 w-8 h-8 stroke-[1.5]" />
        <h3 className="font-semibold text-slate-700 dark:text-slate-300">No news articles found</h3>
        <p className="text-xs text-slate-500 dark:text-slate-500 max-w-xs mt-1">
          We couldn't find any articles matching your search query or filters. Try adjusting your settings.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {articles.map((article) => (
        <NewsCard key={article.id} article={article} />
      ))}
    </div>
  );
}
