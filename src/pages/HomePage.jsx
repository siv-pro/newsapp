import React from 'react';
import TopImpacting from '../components/news/TopImpacting';
import NewsFilters from '../components/news/NewsFilters';
import NewsFeed from '../components/news/NewsFeed';
import Sidebar from '../components/layout/Sidebar';

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row gap-8">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        {/* Top Impacting News */}
        <TopImpacting />

        {/* Filter bar */}
        <div className="pt-2 border-t border-slate-200/50 dark:border-slate-800/30">
          <NewsFilters />
        </div>

        {/* News Feed */}
        <NewsFeed />
      </div>

      {/* Sidebar with Navigation and Watchlist */}
      <div className="lg:w-64 shrink-0">
        <Sidebar />
      </div>
    </div>
  );
}
