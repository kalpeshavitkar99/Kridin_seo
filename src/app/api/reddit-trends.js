// src/pages/api/reddit-trends.js
const axios = require('axios');

export default async function handler(req, res) {
    const { subreddit, limit } = req.query;

    if (!subreddit) {
        return res.status(400).json({ error: 'Subreddit is required.' });
    }

    const url = `https://www.reddit.com/r/${subreddit}/hot.json?limit=${limit || 25}`;
    const headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    };

    try {
        const response = await axios.get(url, { headers, timeout: 10000 });
        const posts = response.data.data.children;
        const trends = [];

        for (const post of posts) {
            const postData = post.data;
            const keywords = postData.title.toLowerCase().match(/\b[a-zA-Z]{3,}\b/g) || [];
            const filteredKeywords = keywords.filter(word => !['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at'].includes(word)).slice(0, 3);

            for (const keyword of filteredKeywords) {
                trends.push({
                    keyword: keyword,
                    volume: postData.score,
                    trendDirection: postData.score > 100 ? 'rising' : 'stable',
                    relatedQueries: [postData.title],
                    timestamp: new Date(postData.created_utc * 1000).toISOString(),
                    source: `reddit_r_${subreddit}`
                });
            }
        }
        res.status(200).json({ trends });
    } catch (error) {
        console.error(`Proxy Error fetching Reddit data:`, error.message);
        res.status(error.response?.status || 500).json({ error: 'Failed to fetch data from Reddit.' });
    }
}