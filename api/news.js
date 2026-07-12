export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const apiKey = process.env.CURRENTS_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'CURRENTS_API_KEY environment variable is not set.' });
  }

  try {
    const { category, country, keywords, page } = req.query;
    
    // Choose endpoint based on if we are searching (keywords present) or listing latest
    const hasKeywords = keywords && keywords.trim() !== '';
    const baseUrl = hasKeywords 
      ? 'https://api.currentsapi.services/v1/search'
      : 'https://api.currentsapi.services/v1/latest-news';

    const url = new URL(baseUrl);
    url.searchParams.append('language', 'en');

    if (category && category !== 'all') {
      url.searchParams.append('category', category);
    }
    if (country && country !== 'all') {
      url.searchParams.append('country', country);
    }
    if (hasKeywords) {
      url.searchParams.append('keywords', keywords);
    }
    if (page) {
      url.searchParams.append('page_number', page);
    }

    const response = await fetch(url.toString(), {
      headers: {
        'Authorization': apiKey
      }
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({ error: `Currents API error: ${errText}` });
    }

    const data = await response.json();

    // Cache at the Edge for 10 minutes (600 seconds)
    res.setHeader('Cache-Control', 'public, max-age=600, s-maxage=600, stale-while-revalidate=120');
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
