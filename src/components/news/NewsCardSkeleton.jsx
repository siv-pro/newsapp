import React from 'react';

export default function NewsCardSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 p-5 bg-white dark:bg-slate-900 flex flex-col gap-4">
      {/* Header Info */}
      <div className="flex items-center justify-between gap-4">
        <div className="h-4 w-24 rounded skeleton-shimmer"></div>
        <div className="h-6 w-20 rounded-full skeleton-shimmer"></div>
      </div>

      {/* Title */}
      <div className="flex flex-col gap-2">
        <div className="h-5 w-full rounded skeleton-shimmer"></div>
        <div className="h-5 w-4/5 rounded skeleton-shimmer"></div>
      </div>

      {/* Description */}
      <div className="flex flex-col gap-1.5 mt-1">
        <div className="h-3 w-full rounded skeleton-shimmer"></div>
        <div className="h-3 w-11/12 rounded skeleton-shimmer"></div>
        <div className="h-3 w-3/4 rounded skeleton-shimmer"></div>
      </div>

      {/* Footer Link */}
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100/50 dark:border-slate-800/30">
        <div className="h-4 w-16 rounded skeleton-shimmer"></div>
        <div className="h-4 w-20 rounded skeleton-shimmer"></div>
      </div>
    </div>
  );
}
