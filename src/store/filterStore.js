import { create } from 'zustand';

export const useFilterStore = create((set) => ({
  market: 'all', // 'all' | 'indian' | 'global'
  category: 'all', // 'all' | 'business' | 'politics' | 'technology' | 'entertainment' | 'sports' | 'science'
  sortBy: 'latest', // 'latest' | 'impact'
  searchQuery: '',

  setMarket: (market) => set({ market }),
  setCategory: (category) => set({ category }),
  setSortBy: (sortBy) => set({ sortBy }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  resetFilters: () => set({ market: 'all', category: 'all', sortBy: 'latest', searchQuery: '' }),
}));
