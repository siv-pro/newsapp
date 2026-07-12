import { useQuery } from '@tanstack/react-query';
import { scoreArticleImpact } from '../utils/impactScorer';

// Map app categories to Currents API categories
const CURRENTS_CATEGORY_MAP = {
  all: 'all',
  economy: 'business',
  politics: 'politics',
  technology: 'technology',
  science: 'science',
  lifestyle: 'lifestyle'
};

// Map app categories to Economic Times RSS categories
const ET_CATEGORY_MAP = {
  all: 'all',
  economy: 'economy',
  politics: 'markets',
  technology: 'corporate',
  science: 'all',
  lifestyle: 'all'
};

async function fetchGlobalNews(category) {
  const mappedCategory = CURRENTS_CATEGORY_MAP[category] || 'all';
  const url = `/api/news?category=${mappedCategory}`;
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch global news');
  }
  const data = await response.json();
  return data.news || [];
}

async function fetchIndianNews(category) {
  const mappedCategory = ET_CATEGORY_MAP[category] || 'all';
  const url = `/api/indian-news?category=${mappedCategory}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch Indian news');
  }
  const data = await response.json();
  return data.news || [];
}

export function useNews(market, category, sortBy, searchQuery) {
  return useQuery({
    queryKey: ['news', market, category, searchQuery],
    queryFn: async () => {
      let articles = [];
      let fetchFailed = false;

      try {
        if (market === 'indian') {
          articles = await fetchIndianNews(category);
        } else if (market === 'global') {
          articles = await fetchGlobalNews(category);
        } else {
          // Fetch both concurrently
          const [indian, global] = await Promise.allSettled([
            fetchIndianNews(category),
            fetchGlobalNews(category)
          ]);
          
          const indianArticles = indian.status === 'fulfilled' ? indian.value : [];
          const globalArticles = global.status === 'fulfilled' ? global.value : [];
          
          articles = [...indianArticles, ...globalArticles];
          
          // If both queries rejected, count as failure to trigger mock fallback
          if (indian.status === 'rejected' && global.status === 'rejected') {
            fetchFailed = true;
          }
        }
      } catch (error) {
        console.warn('News API fetch failed, using fallback mock data:', error);
        fetchFailed = true;
      }

      // Fallback to high-quality mock data if API fails, is empty, or serverless function is offline
      if (fetchFailed || articles.length === 0) {
        const { MOCK_NEWS } = await import('../utils/mockData');
        articles = category === 'all'
          ? MOCK_NEWS
          : MOCK_NEWS.filter(art => art.category.includes(category));
          
        // Filter by market in mock data to make filters feel fully functional offline
        if (market === 'indian') {
          articles = articles.filter(art => art.author.includes('Economic Times'));
        } else if (market === 'global') {
          articles = articles.filter(art => !art.author.includes('Economic Times'));
        }
      }

      // Deduplicate articles by URL
      const seenUrls = new Set();
      let uniqueArticles = articles.filter(article => {
        if (!article.url) return false;
        if (seenUrls.has(article.url)) return false;
        seenUrls.add(article.url);
        return true;
      });

      // Enrich with impact scoring
      uniqueArticles = uniqueArticles.map(article => {
        const impact = scoreArticleImpact(article.title, article.description);
        return {
          ...article,
          impact
        };
      });

      // Filter by searchQuery if present (client-side text filter)
      if (searchQuery && searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        uniqueArticles = uniqueArticles.filter(
          article => 
            (article.title && article.title.toLowerCase().includes(query)) ||
            (article.description && article.description.toLowerCase().includes(query))
        );
      }

      return uniqueArticles;
    },
    select: (data) => {
      const sorted = [...data];
      if (sortBy === 'impact') {
        sorted.sort((a, b) => b.impact.score - a.impact.score);
      } else {
        sorted.sort((a, b) => new Date(b.published) - new Date(a.published));
      }
      return sorted;
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false
  });
}
