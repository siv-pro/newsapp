import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Calendar, User, Tag, X } from 'lucide-react';
import { formatRelativeTime } from '../../utils/formatters';
import Badge from '../ui/Badge';

// Common market tickers to auto-detect and highlight
const COMMON_TICKERS = [
  'RELIANCE', 'TCS', 'INFY', 'HDFC', 'ICICI', 'WIPRO', 'TATA', 'SBIN', 'ITC',
  'AAPL', 'TSLA', 'MSFT', 'AMZN', 'GOOG', 'NVDA', 'META', 'NFLX', 'AMD'
];

function detectTickers(title = '', description = '') {
  const text = `${title} ${description}`.toUpperCase();
  const found = new Set();
  COMMON_TICKERS.forEach(ticker => {
    const regex = new RegExp(`\\b${ticker}\\b`);
    if (regex.test(text)) {
      found.add(ticker);
    }
  });
  return Array.from(found);
}

export default function NewsCard({ article }) {
  const { title, description, url, author, image, published, impact } = article;
  const [isReaderOpen, setIsReaderOpen] = useState(false);
  const tickers = detectTickers(title, description);

  // Prevent background scrolling when reader modal is active
  useEffect(() => {
    if (isReaderOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isReaderOpen]);

  return (
    <>
      <article className="group flex flex-col md:flex-row gap-5 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1 hover:border-slate-300 dark:hover:border-slate-800 transition-all duration-300">
        {/* Article Image */}
        {image && (
          <div 
            onClick={() => setIsReaderOpen(true)}
            className="w-full md:w-40 h-28 md:shrink-0 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 relative cursor-pointer"
          >
            <img
              src={image}
              alt={title}
              loading="lazy"
              onError={(e) => { e.target.style.display = 'none'; }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent"></div>
          </div>
        )}

        {/* Content Area */}
        <div className="flex-1 flex flex-col justify-between gap-3 min-w-0">
          <div className="flex flex-col gap-2">
            {/* Metadata Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-medium">
              <div className="flex items-center gap-1.5 truncate max-w-[200px]">
                <User size={12} className="shrink-0" />
                <span className="truncate">{author || 'General Source'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar size={12} className="shrink-0" />
                <span>{formatRelativeTime(published)}</span>
              </div>
            </div>

            {/* Clickable Title opens internal reader */}
            <h2 
              onClick={() => setIsReaderOpen(true)}
              className="text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-500 transition-colors line-clamp-2 leading-snug tracking-tight cursor-pointer"
            >
              {title}
            </h2>

            {/* Short description */}
            {description && (
              <p 
                onClick={() => setIsReaderOpen(true)}
                className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed cursor-pointer"
              >
                {description}
              </p>
            )}
          </div>

          {/* Footer Actions & Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100/50 dark:border-slate-800/30">
            <div className="flex flex-wrap items-center gap-2">
              {impact && <Badge level={impact.level} />}
              
              {tickers.map(ticker => (
                <Link
                  key={ticker}
                  to={`/stock/${ticker}`}
                  className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-500/5 hover:bg-blue-500/10 text-blue-500 border border-blue-500/10 hover:border-blue-500/20 transition-all"
                >
                  <Tag size={10} />
                  <span>{ticker}</span>
                </Link>
              ))}
            </div>

            {/* Read Article Trigger button */}
            <button
              onClick={() => setIsReaderOpen(true)}
              className="flex items-center gap-1 text-xs font-semibold text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 group/link transition-colors cursor-pointer border-none bg-transparent outline-none"
            >
              <span>Read Article</span>
              <ExternalLink size={12} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </article>

      {/* Internal Reader Modal Overlay */}
      {isReaderOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm transition-all duration-300"
          onClick={() => setIsReaderOpen(false)}
        >
          <div 
            className="relative max-w-2xl w-full max-h-[85vh] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800/80">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 dark:text-slate-500 font-semibold">
                <User size={13} className="inline shrink-0" />
                <span>{author || 'General Source'}</span>
                <span>&bull;</span>
                <Calendar size={13} className="inline shrink-0" />
                <span>{new Date(published).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</span>
              </div>
              <button 
                onClick={() => setIsReaderOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5 no-scrollbar">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug tracking-tight">
                {title}
              </h1>

              <div className="flex flex-wrap items-center gap-2">
                {impact && <Badge level={impact.level} />}
                {tickers.map(ticker => (
                  <Link
                    key={ticker}
                    to={`/stock/${ticker}`}
                    onClick={() => setIsReaderOpen(false)}
                    className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-500/5 hover:bg-blue-500/10 text-blue-500 border border-blue-500/10 transition-all"
                  >
                    <Tag size={10} />
                    <span>{ticker}</span>
                  </Link>
                ))}
              </div>

              {image && (
                <div className="w-full h-48 sm:h-64 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                  <img src={image} alt={title} className="w-full h-full object-cover" />
                </div>
              )}

              <div className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-350 pr-1 select-text whitespace-pre-line">
                {article.content || description || "No expanded content body available for this news update."}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-4">
              <button
                onClick={() => setIsReaderOpen(false)}
                className="px-4 py-2 text-xs font-bold border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Close Reader
              </button>
              <a
                href={url}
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
    </>
  );
}
