import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Loader2 } from 'lucide-react';
import { useStockSearch } from '../../hooks/useStockSearch';

export default function StockSearch() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // Debounce search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(handler);
  }, [query]);

  const { data: results = [], isLoading } = useStockSearch(debouncedQuery);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (symbol, description) => {
    setQuery('');
    setIsOpen(false);
    navigate(`/stock/${symbol}`);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search stock symbol, e.g., RELIANCE, AAPL..."
          className="w-full pl-10 pr-10 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-slate-800 dark:text-slate-100 transition-all placeholder:text-slate-400"
        />
        <div className="absolute left-3 top-2.5 text-slate-400">
          <Search size={18} />
        </div>
        {isLoading && (
          <div className="absolute right-3 top-2.5 text-slate-400 animate-spin">
            <Loader2 size={18} />
          </div>
        )}
      </div>

      {isOpen && query.trim().length >= 2 && (
        <div className="absolute top-full left-0 right-0 mt-2 rounded-xl shadow-2xl glass-effect border border-slate-200 dark:border-slate-800 overflow-hidden z-50 max-h-60 overflow-y-auto no-scrollbar">
          {results.length > 0 ? (
            results.slice(0, 8).map((item) => (
              <button
                key={item.symbol}
                onClick={() => handleSelect(item.symbol, item.description)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-slate-100 dark:hover:bg-slate-800/60 cursor-pointer border-b border-slate-100/20 dark:border-slate-800/10 transition-colors"
              >
                <div className="flex flex-col">
                  <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">
                    {item.symbol}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[250px]">
                    {item.description}
                  </span>
                </div>
                {item.displaySymbol && (
                  <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-700/50">
                    {item.type || 'Stock'}
                  </span>
                )}
              </button>
            ))
          ) : (
            <div className="px-4 py-4 text-center text-xs text-slate-500 dark:text-slate-400">
              {isLoading ? 'Searching...' : 'No stocks found'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
