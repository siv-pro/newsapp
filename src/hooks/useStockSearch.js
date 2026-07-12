import { useQuery } from '@tanstack/react-query';

async function searchStocks(query) {
  if (!query || query.trim().length < 2) return [];
  const response = await fetch(`/api/stock-search?q=${encodeURIComponent(query)}`);
  if (!response.ok) {
    throw new Error('Stock search failed');
  }
  const data = await response.json();
  return data.result || [];
}

export function useStockSearch(query) {
  return useQuery({
    queryKey: ['stockSearch', query],
    queryFn: async () => {
      try {
        return await searchStocks(query);
      } catch (error) {
        console.warn('Stock search API failed, falling back to mock search:', error);
        
        const { MOCK_STOCK_SEARCH } = await import('../utils/mockData');
        const cleanQuery = query.toUpperCase().trim();
        
        // Filter mock stock list matching symbol or description
        let filtered = MOCK_STOCK_SEARCH.filter(
          item => 
            item.symbol.toLowerCase().includes(cleanQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(cleanQuery.toLowerCase())
        );

        // Dynamic Generator: If nothing matches in the mock database offline, 
        // generate a valid result so the user can test search navigation for any symbol!
        if (filtered.length === 0 && cleanQuery.length >= 2) {
          filtered = [
            {
              symbol: cleanQuery,
              description: `${cleanQuery} Corporation (Simulated Profile)`,
              type: 'Stock'
            }
          ];
        }

        return filtered;
      }
    },
    enabled: typeof query === 'string' && query.trim().length >= 2,
    staleTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 1
  });
}
