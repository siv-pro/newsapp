const HIGH_KEYWORDS = [
  'crash', 'surge', 'recession', 'rate hike', 'rate cut', 'default', 'sanctions', 
  'war', 'ban', 'scam', 'fraud', 'bankruptcy', 'rbi', 'fed', 'federal reserve', 
  'gdp', 'inflation', 'cpi', 'emergency', 'circuit breaker', 'tariff', 'collapse',
  'acquisition', 'bailout', 'restructure', 'takeover'
];

const MEDIUM_KEYWORDS = [
  'earnings', 'ipo', 'merger', 'partnership', 'regulation', 'policy', 
  'forecast', 'upgrade', 'downgrade', 'dividend', 'buyback', 'quarterly', 
  'results', 'profit', 'revenue', 'loss', 'deal', 'funding', 'investment'
];

const LOW_KEYWORDS = [
  'appointment', 'expansion', 'launch', 'report', 'analysis', 'outlook', 
  'market update', 'sector', 'trends', 'hiring', 'award', 'review', 'comment'
];

/**
 * Calculates the impact score and level of a news article based on keywords.
 * @param {string} title 
 * @param {string} description 
 * @returns {{ level: 'HIGH' | 'MEDIUM' | 'LOW', score: number, keywords: string[] }}
 */
export function scoreArticleImpact(title = '', description = '') {
  const cleanTitle = title.toLowerCase();
  const cleanDesc = description.toLowerCase();
  
  let score = 0;
  const matchedKeywords = new Set();

  // Helper to score text with a weight
  const evaluateText = (text, weight) => {
    HIGH_KEYWORDS.forEach(kw => {
      if (text.includes(kw)) {
        score += 3 * weight;
        matchedKeywords.add(kw);
      }
    });

    MEDIUM_KEYWORDS.forEach(kw => {
      if (text.includes(kw)) {
        score += 2 * weight;
        matchedKeywords.add(kw);
      }
    });

    LOW_KEYWORDS.forEach(kw => {
      if (text.includes(kw)) {
        score += 1 * weight;
        matchedKeywords.add(kw);
      }
    });
  };

  // Title has double weight
  evaluateText(cleanTitle, 2);
  evaluateText(cleanDesc, 1);

  // Return level based on final score
  let level = 'LOW';
  if (score >= 6) {
    level = 'HIGH';
  } else if (score >= 2) {
    level = 'MEDIUM';
  }

  return {
    level,
    score,
    keywords: Array.from(matchedKeywords)
  };
}
