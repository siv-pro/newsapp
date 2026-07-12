import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useFilterStore } from '../../store/filterStore';
import { useNews } from '../../hooks/useNews';
import { Sparkles, Calendar, User, Tag, X, ExternalLink } from 'lucide-react';
import { formatRelativeTime } from '../../utils/formatters';
import Badge from '../ui/Badge';

export default function TopImpacting() {
  const { market, category, searchQuery } = useFilterStore();
  const [activeArticle, setActiveArticle] = useState(null);

  const { data: articles = [], isLoading, isError } = useNews(
    market,
    category,
    'latest',
    searchQuery
  );

  // Body scroll lock when modal reader is open
  useEffect(() => {
    if (activeArticle) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeArticle]);

  if (isLoading || isError || articles.length === 0) return null;

  const topArticles = [...articles]
    .sort((a, b) => b.impact.score - a.impact.score)
    .slice(0, 3);

  if (topArticles[0]?.impact.score < 2) return null;

  const [hero, ...secondary] = topArticles;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2 px-1">
        <Sparkles size={16} className="text-amber-500 fill-amber-500/20" />
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Top Impacting Market News
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Large Hero Card */}
        {hero && (
          <div
            onClick={() => setActiveArticle(hero)}
            className="lg:col-span-2 group flex flex-col justify-end relative h-72 sm:h-96 rounded-3xl overflow-hidden border border-slate-200/50 dark:border-slate-800/80 shadow-lg hover:shadow-2xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 cursor-pointer"
          >
            {/* Background Image */}
            <div className="absolute inset-0 bg-slate-900">
              {hero.image ? (
                <img
                  src={hero.image}
                  alt={hero.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 opacity-80"></div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
            </div>

            {/* Content overlay */}
            <div className="relative p-6 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Badge level={hero.impact.level} />
                <span className="text-[10px] font-semibold tracking-wide uppercase text-slate-300 bg-black/40 px-2 py-0.5 rounded-full border border-white/10">
                  {hero.author || 'Market Intelligence'}
                </span>
              </div>
              <h3 className="text-lg sm:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors leading-snug tracking-tight line-clamp-2">
                {hero.title}
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-slate-300/80">
                <Calendar size={13} />
                <span>{formatRelativeTime(hero.published)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Secondary Stack Cards */}
        <div className="flex flex-col gap-4">
          {secondary.map((article) => (
            <div
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="flex-1 group flex flex-col justify-center p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900 hover:shadow-xl hover:-translate-y-0.5 hover:border-slate-300 dark:hover:border-slate-800 transition-all duration-300 cursor-pointer"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge level={article.impact.level} />
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                    {formatRelativeTime(article.published)}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-500 transition-colors line-clamp-3 leading-snug tracking-tight">
                  {article.title}
                </h4>
                <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                  By {article.author || 'General News'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reader Modal Overlay */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm transition-all duration-300"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[85vh] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800/80">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 dark:text-slate-500 font-semibold">
                <User size={13} className="inline shrink-0" />
                <span>{activeArticle.author || 'General Source'}</span>
                <span>&bull;</span>
                <Calendar size={13} className="inline shrink-0" />
                <span>{new Date(activeArticle.published).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</span>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5 no-scrollbar">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug tracking-tight">
                {activeArticle.title}
              </h1>

              <div className="flex flex-wrap items-center gap-2">
                <Badge level={activeArticle.impact.level} />
              </div>

              {activeArticle.image && (
                <div className="w-full h-48 sm:h-64 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                  <img src={activeArticle.image} alt={activeArticle.title} className="w-full h-full object-cover" />
                </div>
              )}

              <div className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-350 pr-1 select-text whitespace-pre-line">
                {activeArticle.content || activeArticle.description || "No expanded content body available for this news update."}
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-4">
              <button
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 text-xs font-bold border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Close Reader
              </button>
              <a
                href={activeArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-all shadow-lg shadow-blue-500/10 cursor-pointer"
              >
                <span>Go to Source Website</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
