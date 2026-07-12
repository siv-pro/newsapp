import { useState, useEffect } from 'react';

const WATCHLIST_KEY = 'marketpulse_watchlist';

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const item = localStorage.getItem(WATCHLIST_KEY);
      return item ? JSON.parse(item) : [];
    } catch (e) {
      return [];
    }
  });

  // Sync state between tabs
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === WATCHLIST_KEY) {
        try {
          setWatchlist(e.newValue ? JSON.parse(e.newValue) : []);
        } catch (err) {}
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const saveWatchlist = (newWatchlist) => {
    setWatchlist(newWatchlist);
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(newWatchlist));
    // Trigger custom event for same-tab updates if multiple instances of hook are active
    window.dispatchEvent(new Event('watchlist-updated'));
  };

  useEffect(() => {
    const handleLocalUpdate = () => {
      try {
        const item = localStorage.getItem(WATCHLIST_KEY);
        setWatchlist(item ? JSON.parse(item) : []);
      } catch (err) {}
    };
    window.addEventListener('watchlist-updated', handleLocalUpdate);
    return () => window.removeEventListener('watchlist-updated', handleLocalUpdate);
  }, []);

  const addToWatchlist = (symbol, description) => {
    if (!symbol) return;
    const cleanSymbol = symbol.toUpperCase();
    
    // Max limit of 20 items to prevent localStorage bloat
    if (watchlist.length >= 20) {
      alert("Watchlist limit reached. Please remove some stocks before adding more.");
      return;
    }

    if (watchlist.some(item => item.symbol === cleanSymbol)) return;
    
    const newWatchlist = [...watchlist, { symbol: cleanSymbol, description: description || '' }];
    saveWatchlist(newWatchlist);
  };

  const removeFromWatchlist = (symbol) => {
    if (!symbol) return;
    const cleanSymbol = symbol.toUpperCase();
    const newWatchlist = watchlist.filter(item => item.symbol !== cleanSymbol);
    saveWatchlist(newWatchlist);
  };

  const isWatched = (symbol) => {
    if (!symbol) return false;
    return watchlist.some(item => item.symbol === symbol.toUpperCase());
  };

  return {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isWatched
  };
}
