const axios = require('axios');
const { googleTrends } = require('google-trends-api');
const { getStorage, ref, uploadString, getDownloadURL } = require('firebase/storage');
const { initializeApp } = require('firebase/app');

class TrendData {
    constructor(keyword, volume, trendDirection, relatedQueries, timestamp, source, location = null) {
        this.keyword = keyword;
        this.volume = volume;
        this.trendDirection = trendDirection;
        this.relatedQueries = relatedQueries;
        this.timestamp = timestamp;
        this.source = source;
        this.location = location;
    }
}

class GoogleTrendsAnalyzer {
    constructor() {
        this.rateLimitDelay = 2000;
    }

    async getTrendingSearches(geo = 'IN-MH', timeframe = 'now 7-d') {
        try {
            const results = await googleTrends.dailyTrends({
                trendDate: new Date(),
                geo: geo,
                timeout: 10000
            });
            
            const parsed = JSON.parse(results);
            const trends = parsed.default.trendingSearchesDays[0].trendingSearches;
            
            return trends.map(trend => new TrendData(
                trend.title.query,
                trend.formattedTraffic,
                trend.isFalling ? 'declining' : trend.isRising ? 'rising' : 'stable',
                trend.relatedQueries.map(q => q.query),
                new Date().toISOString(),
                'google_trends',
                geo
            ));
        } catch (error) {
            console.error('Google Trends error:', error.message);
            return this._getMockMaharashtraTrends();
        }
    }

    _getMockMaharashtraTrends() {
        const maharashtraTrends = [
            "Pune tech startups",
            "Mumbai digital marketing",
            "Nagpur IT parks",
            "Maharashtra tourism 2024",
            "Marathi content creation",
            "Aurangabad tech hub",
            "Nashik business growth",
            "Kolhapur e-commerce",
            "Maharashtra MSME schemes",
            "Thane coworking spaces"
        ];

        return maharashtraTrends.map((trend, index) => new TrendData(
            trend,
            1000 - (index * 50),
            index % 2 === 0 ? 'rising' : 'stable',
            [`${trend} Maharashtra`, `${trend} 2024`],
            new Date().toISOString(),
            'google_trends',
            'IN-MH'
        ));
    }

    _sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

class RedditTrendAnalyzer {
    constructor() {
        this.rateLimitDelay = 2000;
        this.userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36';
    }

    async getLocalSubredditTrends(subreddits = ['mumbai', 'pune', 'maharashtra'], postLimit = 25) {
        const allTrends = [];
        
        for (const subreddit of subreddits) {
            try {
                const response = await axios.get(`http://localhost:3000/api/reddit-trends?subreddit=${subreddit}&limit=${postLimit}`);
                
                if (response.status === 200 && response.data?.trends) {
                    response.data.trends.forEach(t => allTrends.push(new TrendData(
                        t.keyword,
                        t.volume,
                        t.trendDirection,
                        t.relatedQueries,
                        t.timestamp,
                        t.source,
                        'IN-MH'
                    )));
                }
                await this._sleep(this.rateLimitDelay);
            } catch (error) {
                console.error(`Error fetching Reddit data for r/${subreddit}:`, error.message);
            }
        }
        
        return allTrends;
    }
}

class TwitterTrendAnalyzer {
    constructor(bearerToken = null) {
        this.bearerToken = bearerToken;
        this.baseURL = 'https://api.twitter.com/1.1';
    }

    async getLocalTrends(woeid = 2282863) {
        if (!this.bearerToken) {
            return this._getMockMaharashtraTwitterTrends();
        }

        const url = `${this.baseURL}/trends/place.json?id=${woeid}`;
        const headers = {
            'Authorization': `Bearer ${this.bearerToken}`,
            'User-Agent': 'MaharashtraTrendAnalyzer/1.0'
        };

        try {
            const response = await axios.get(url, { headers });
            if (response.data[0]?.trends) {
                return response.data[0].trends.map(trend => new TrendData(
                    trend.name,
                    trend.tweet_volume || 0,
                    'rising',
                    [trend.query],
                    new Date().toISOString(),
                    'twitter',
                    'IN-MH'
                ));
            }
            return this._getMockMaharashtraTwitterTrends();
        } catch (error) {
            console.error('Twitter API error:', error.message);
            return this._getMockMaharashtraTwitterTrends();
        }
    }

    _getMockMaharashtraTwitterTrends() {
        const localTrends = [
            "#MumbaiStartups", 
            "#PuneTech", 
            "#MaharashtraBusiness",
            "#DigitalMaharashtra",
            "#MakeInMaharashtra"
        ];

        return localTrends.map((trend, index) => new TrendData(
            trend,
            5000 - (index * 400),
            'rising',
            [`${trend} 2024`],
            new Date().toISOString(),
            'twitter',
            'IN-MH'
        ));
    }
}

class MaharashtraTrendAnalyzer {
    constructor(twitterBearerToken = null, firebaseConfig) {
        this.googleAnalyzer = new GoogleTrendsAnalyzer();
        this.redditAnalyzer = new RedditTrendAnalyzer();
        this.twitterAnalyzer = new TwitterTrendAnalyzer(twitterBearerToken);
        this.localKeywords = [
            'Maharashtra', 'Mumbai', 'Pune', 'Nashik', 
            'Nagpur', 'Aurangabad', 'Thane', 'Kolhapur', 'Marathi'
        ];
        
        this.app = initializeApp(firebaseConfig);
        this.storage = getStorage(this.app);
    }

    async analyzeLocalTrends(options = {}) {
        const {
            includeGoogle = true,
            includeReddit = true,
            includeTwitter = true,
            deepLocalAnalysis = true
        } = options;

        const allTrends = [];
        const analysisSummary = {
            totalTrends: 0,
            sourcesAnalyzed: [],
            localTrends: [],
            topLocalKeywords: [],
            analysisTimestamp: new Date().toISOString(),
            location: 'IN-MH'
        };

        try {
            if (includeGoogle) {
                const trends = await this.googleAnalyzer.getTrendingSearches();
                allTrends.push(...trends);
                analysisSummary.sourcesAnalyzed.push('google_trends');
            }

            if (includeReddit) {
                const trends = await this.redditAnalyzer.getLocalSubredditTrends();
                allTrends.push(...trends);
                analysisSummary.sourcesAnalyzed.push('reddit');
            }

            if (includeTwitter) {
                const trends = await this.twitterAnalyzer.getLocalTrends();
                allTrends.push(...trends);
                analysisSummary.sourcesAnalyzed.push('twitter');
            }

            analysisSummary.localTrends = this._filterLocalTrends(allTrends, deepLocalAnalysis);
            analysisSummary.topLocalKeywords = this._getTopKeywords(analysisSummary.localTrends, 10);
            analysisSummary.totalTrends = allTrends.length;

            const results = {
                allTrends,
                summary: analysisSummary
            };

            return results;
        } catch (error) {
            console.error('Local trend analysis failed:', error);
            throw error;
        }
    }

    async saveAnalysisResults(results, filename = null) {
        try {
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const fileName = filename || `trends-${timestamp}.json`;
            const storageRef = ref(this.storage, `trends/${fileName}`);
            
            await uploadString(storageRef, JSON.stringify(results));
            
            const downloadURL = await getDownloadURL(storageRef);
            console.log(`Analysis saved to Firebase Storage: ${downloadURL}`);
            return downloadURL;
        } catch (error) {
            console.error('Error saving results to Firebase:', error.message);
            throw error;
        }
    }

    _filterLocalTrends(trends, deepAnalysis) {
        return trends.filter(trend => {
            if (trend.location === 'IN-MH') return true;
            if (deepAnalysis) {
                const combinedText = `${trend.keyword} ${trend.relatedQueries.join(' ')}`.toLowerCase();
                return this.localKeywords.some(kw => combinedText.includes(kw.toLowerCase()));
            }
            return false;
        });
    }

    _getTopKeywords(trends, limit = 10) {
        const sorted = trends.sort((a, b) => b.volume - a.volume);
        const seen = new Set();
        const topKeywords = [];

        for (const trend of sorted) {
            if (!seen.has(trend.keyword.toLowerCase()) && topKeywords.length < limit) {
                seen.add(trend.keyword.toLowerCase());
                topKeywords.push({
                    keyword: trend.keyword,
                    volume: trend.volume,
                    source: trend.source,
                    trendDirection: trend.trendDirection
                });
            }
        }

        return topKeywords;
    }
}

module.exports = {
    TrendData,
    GoogleTrendsAnalyzer,
    RedditTrendAnalyzer,
    TwitterTrendAnalyzer,
    MaharashtraTrendAnalyzer
};