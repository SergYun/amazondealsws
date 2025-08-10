import express from 'express';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const SERP_API_KEY = process.env.SERP_API_KEY;

if (!SERP_API_KEY) {
  console.error('ERROR: SERP_API_KEY is not set in environment variables.');
  process.exit(1);
}

app.get('/api/deals', async (req, res) => {
  try {
    const q = req.query.q || 'deals';
    const url = new URL('https://serpapi.com/search.json');
    url.searchParams.set('engine', 'amazon');
    url.searchParams.set('amazon_domain', 'amazon.ca');
    url.searchParams.set('q', q);
    url.searchParams.set('api_key', SERP_API_KEY);

    const response = await fetch(url.toString());
    if (!response.ok) {
      return res.status(502).json({ error: 'Failed to fetch from SerpApi' });
    }

    const data = await response.json();
    const rawItems = data?.organic_results || [];
    const items = rawItems.map((it, idx) => ({
      id: it.asin || idx,
      title: it.title || '',
      description: it.snippet || '',
      currentPrice: it.price ? parseFloat(String(it.price).replace(/[^0-9.]/g, '')) : 0,
      originalPrice: it.listing_price || null,
      discount: it.savings_percent || 0,
      rating: it.rating || 0,
      reviewCount: it.reviews || 0,
      category: it.category || '',
      image: it.thumbnail || '',
      amazonLink: it.link || ''
    }));

    res.json({ items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
