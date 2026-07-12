import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-200/50 dark:border-slate-800/50 py-6 mt-12 bg-white/30 dark:bg-slate-900/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <div>
          &copy; {currentYear} MarketPulse. Built entirely on open web resources.
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>Data Sources:</span>
          <a
            href="https://currentsapi.services"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors underline decoration-slate-400"
          >
            Currents API
          </a>
          <span>&bull;</span>
          <a
            href="https://finnhub.io"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors underline decoration-slate-400"
          >
            Finnhub
          </a>
          <span>&bull;</span>
          <a
            href="https://economictimes.indiatimes.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors underline decoration-slate-400"
          >
            The Economic Times RSS
          </a>
        </div>
      </div>
    </footer>
  );
}
