export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const apiKey = process.env.FINNHUB_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'FINNHUB_API_KEY environment variable is not set.' });
  }

  const { symbol, from, to } = req.query;
  if (!symbol) {
    return res.status(400).json({ error: 'Missing required query parameter: symbol' });
  }

  try {
    // Default dates: last 30 days of history to cover enough recent news
    const now = new Date();
    const defaultTo = now.toISOString().split('T')[0];
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const defaultFrom = thirtyDaysAgo.toISOString().split('T')[0];

    const finalFrom = from || defaultFrom;
    const finalTo = to || defaultTo;

    const url = `https://finnhub.io/api/v1/company-news?symbol=${encodeURIComponent(symbol.toUpperCase())}&from=${finalFrom}&to=${finalTo}&token=${apiKey}`;

    const response = await fetch(url);
    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({ error: `Finnhub error: ${errText}` });
    }

    const data = await response.json();

    // Cache at the Edge for 5 minutes (300 seconds)
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300, stale-while-revalidate=60');
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
