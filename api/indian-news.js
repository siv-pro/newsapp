import Parser from 'rss-parser';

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

  const parser = new Parser({
    customFields: {
      item: [
        ['image', 'image'],
        ['media:content', 'mediaContent'],
        ['description', 'description']
      ]
    }
  });

  // Economic Times RSS Feed urls
  const FEEDS = {
    markets: 'https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms',
    economy: 'https://economictimes.indiatimes.com/news/economy/rssfeeds/1373380680.cms',
    corporate: 'https://economictimes.indiatimes.com/news/company/rssfeeds/2143429022.cms',
    all: 'https://economictimes.indiatimes.com/rssfeedsdefault.cms'
  };

  const { category } = req.query;
  const feedUrl = FEEDS[category] || FEEDS.all;

  try {
    const feed = await parser.parseURL(feedUrl);
    
    const normalizedNews = feed.items.map((item, idx) => {
      // Extract image URL if present
      let imageUrl = null;
      if (item.enclosure && item.enclosure.url) {
        imageUrl = item.enclosure.url;
      } else if (item.mediaContent && item.mediaContent.$ && item.mediaContent.$.url) {
        imageUrl = item.mediaContent.$.url;
      } else if (item.image) {
        imageUrl = typeof item.image === 'string' ? item.image : (item.image.url || null);
      } else {
        // Try to match an img tag from description
        const imgRegex = /<img[^>]+src="([^">]+)"/;
        const match = item.description ? item.description.match(imgRegex) : null;
        if (match && match[1]) {
          imageUrl = match[1];
        }
      }

      // Strip HTML tags from description
      let cleanDesc = item.description || '';
      cleanDesc = cleanDesc.replace(/<[^>]*>/g, '').trim();

      return {
        id: item.guid || item.link || `rss-in-${idx}`,
        title: item.title,
        description: cleanDesc,
        url: item.link,
        author: item.creator || 'The Economic Times',
        image: imageUrl,
        language: 'en',
        category: [category || 'general'],
        published: item.isoDate || item.pubDate || new Date().toISOString()
      };
    });

    // Cache at the Edge for 5 minutes
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300, stale-while-revalidate=60');
    return res.status(200).json({ status: 'ok', news: normalizedNews });
  } catch (error) {
    console.error('Error fetching or parsing Indian news RSS:', error);
    return res.status(500).json({ error: `Failed to fetch Indian news: ${error.message}` });
  }
}
