const OpenAI = require('openai');

class MaharashtraContentRequest {
    constructor(contentType, topic, targetAudience, tone, length, 
                keywords = [], localKeywords = [], additionalContext = '') {
        this.contentType = contentType;
        this.topic = topic;
        this.targetAudience = targetAudience;
        this.tone = tone;
        this.length = length;
        this.keywords = keywords;
        this.localKeywords = localKeywords;
        this.additionalContext = additionalContext;
        this.location = 'Maharashtra';
    }
}

class LocalizedGeneratedContent {
    constructor(content, title, metaDescription, keywordsUsed, 
                localKeywordsUsed, contentType, location, 
                generatedAt, modelUsed, tokenCount) {
        this.content = content;
        this.title = title;
        this.metaDescription = metaDescription;
        this.keywordsUsed = keywordsUsed;
        this.localKeywordsUsed = localKeywordsUsed;
        this.contentType = contentType;
        this.location = location;
        this.generatedAt = generatedAt;
        this.modelUsed = modelUsed;
        this.tokenCount = tokenCount;
    }
}

class MaharashtraContentGenerator {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseURL = 'https://openrouter.ai/api/v1';
        this.client = new OpenAI({
            apiKey: apiKey,
            baseURL: this.baseURL,
            dangerouslyAllowBrowser: true,
        });
        this.lastRequestTime = 0;
        this.minRequestInterval = 2000;
        
        // Updated free models for stability and performance
        this.freeModels = {
            'default': 'deepseek/deepseek-r1-0528-qwen3-8b:free',
            'longform': 'mistralai/mistral-small-3.2-24b-instruct:free',
            'creative': 'perplexity/pplx-7b-chat:free'
        };
    }

    async _rateLimit() {
        const currentTime = Date.now();
        const timeSinceLast = currentTime - this.lastRequestTime;
        if (timeSinceLast < this.minRequestInterval) {
            await this._sleep(this.minRequestInterval - timeSinceLast);
        }
        this.lastRequestTime = Date.now();
    }

    _sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    _createLocalizedSystemPrompt(contentType, tone, location) {
        const basePrompts = {
            'blog_post': `You are an expert content writer specializing in ${location}-focused content. 
                         Create comprehensive, SEO-optimized blog posts in a ${tone} tone that resonates with local audiences.
                         
                         IMPORTANT: Always structure your response with:
                         1. A compelling title on the first line
                         2. Well-organized content with proper headings using # symbols
                         3. Include specific examples from ${location}
                         4. Make the content informative and engaging`,
                         
            'website_copy': `You are a conversion-focused copywriter for ${location} businesses. 
                            Create compelling, locally-relevant website copy in a ${tone} tone.`,
                            
            'local_guide': `You are a ${location} content specialist. Create authentic, locally-flavored content 
                          that highlights regional aspects while maintaining a ${tone} tone.`,
                          
            'social_media': `You are a ${location} social media expert. Create engaging posts that 
                            incorporate local trends and culture in a ${tone} tone.`
        };
        return basePrompts[contentType] || basePrompts['blog_post'];
    }

    _createLocalizedContentPrompt(request, trendsData = null) {
        const lengthMap = {
            'short': '300-500 words',
            'medium': '600-900 words', 
            'long': '900-1200 words'
        };

        let prompt = `
Write a comprehensive ${request.contentType} about "${request.topic}" specifically for ${request.location}.

REQUIREMENTS:
- Target Audience: ${request.targetAudience}
- Tone: ${request.tone}
- Length: ${lengthMap[request.length] || 'medium length'}
- Include these keywords naturally: ${request.keywords.join(', ')}
- Include these local keywords: ${request.localKeywords.join(', ')}
- Additional Context: ${request.additionalContext}

STRUCTURE REQUIREMENTS:
1. Start with an engaging title
2. Write an introduction that hooks the reader
3. Use headings (with # symbols) to organize content
4. Include specific examples from Maharashtra cities like Mumbai, Pune, Nashik, etc.
5. End with a strong conclusion
6. Write in a ${request.tone} tone throughout

`;

        if (trendsData && trendsData.length > 0) {
            prompt += `\nCURRENT LOCAL TRENDS TO INCORPORATE:\n`;
            trendsData.slice(0, 3).forEach((trend, i) => {
                prompt += `${i + 1}. ${trend.keyword || trend.title || trend}\n`;
            });
        }

        // Add content-type specific guidelines
        if (request.contentType === 'blog_post') {
            prompt += `
BLOG POST SPECIFIC REQUIREMENTS:
- Write 5-7 substantial paragraphs
- Include 2-3 subheadings using ## format
- Add practical examples and actionable insights
- Reference current developments in ${request.location}
- Make it informative yet engaging for business professionals`;
        }

        prompt += `\n\nIMPORTANT: Write complete, substantial content. Do not use placeholders or shortened examples.`;

        return prompt;
    }

    async generateLocalizedContent(request, trendsData = null) {
        console.log('🤖 Starting AI content generation...');
        
        await this._rateLimit();
        
        if (!this.apiKey || this.apiKey.length < 5) {
            throw new Error('Invalid or missing OpenRouter API key. Please set a valid OPENROUTER_API_KEY environment variable.');
        }

        let modelToUse = this.freeModels.default;
        if (request.contentType === 'blog_post' || request.length === 'long') {
            modelToUse = this.freeModels.longform;
        } else if (request.contentType === 'social_media') {
            modelToUse = this.freeModels.creative;
        }

        console.log('🎯 Using model:', modelToUse);

        try {
            const systemPrompt = this._createLocalizedSystemPrompt(
                request.contentType, 
                request.tone, 
                request.location
            );
            
            const contentPrompt = this._createLocalizedContentPrompt(request, trendsData);

            console.log('📤 Sending request to OpenRouter...');

            const maxTokens = request.length === 'long' ? 1200 : 
                             request.length === 'medium' ? 800 : 400;

            const response = await this.client.chat.completions.create({
                model: modelToUse,
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: contentPrompt }
                ],
                max_tokens: maxTokens,
                temperature: 0.8,
                top_p: 0.9,
                frequency_penalty: 0.1,
                presence_penalty: 0.1
            });

            if (!response || !response.choices || !response.choices[0]) {
                throw new Error('Invalid response from OpenRouter API');
            }

            const generatedText = response.choices[0].message.content;
            const tokenCount = response.usage?.total_tokens || 0;

            console.log('✅ Content generated:', {
                length: generatedText?.length || 0,
                tokens: tokenCount,
                model: modelToUse
            });

            if (!generatedText || generatedText.trim().length < 100) {
                throw new Error('Generated content is too short or empty');
            }

            const parsedContent = this._parseGeneratedContent(generatedText, request.contentType);

            return new LocalizedGeneratedContent(
                parsedContent.content,
                parsedContent.title,
                parsedContent.metaDescription,
                request.keywords,
                request.localKeywords,
                request.contentType,
                request.location,
                new Date().toISOString(),
                modelToUse,
                tokenCount
            );

        } catch (error) {
            console.error('❌ Content generation failed:', error);
            
            if (error.status === 401 || error.message.includes('401')) {
                throw new Error('API key authentication failed. Please check your OpenRouter API key.');
            }
            
            if (error.status === 429 || error.message.includes('429')) {
                throw new Error('Rate limit exceeded. Please wait a moment before trying again.');
            }
            
            if (error.status === 402 || error.message.includes('402')) {
                throw new Error('Insufficient credits. Please check your OpenRouter account balance.');
            }
            
            if (error.message.includes('timeout') || error.code === 'ENOTFOUND') {
                throw new Error('Network connection issue. Please check your internet connection.');
            }
            
            throw new Error(`Content generation failed: ${error.message}`);
        }
    }

    _parseGeneratedContent(generatedText, contentType) {
        if (!generatedText || typeof generatedText !== 'string') {
            throw new Error('Invalid generated content');
        }

        const lines = generatedText.split('\n').map(line => line.trim()).filter(Boolean);
        const parsed = { 
            content: generatedText, 
            title: '', 
            metaDescription: '' 
        };

        for (let i = 0; i < Math.min(5, lines.length); i++) {
            const line = lines[i].trim();
            const cleanLine = line.replace(/^#+\s*/, '').trim();
            
            if (cleanLine && cleanLine.length > 10 && cleanLine.length < 120) {
                parsed.title = cleanLine;
                break;
            }
        }

        if (!parsed.title) {
            const firstSentence = generatedText.split(/[.!?]/)[0];
            if (firstSentence && firstSentence.length > 10) {
                parsed.title = firstSentence.trim();
            }
        }

        const paragraphs = generatedText.split('\n\n').filter(p => p.trim());
        for (const para of paragraphs) {
            const cleanPara = para.replace(/^#+\s*/, '').replace(/<[^>]*>/g, '').trim();
            if (cleanPara.length > 50 && cleanPara.length <= 160 && !cleanPara.includes('#')) {
                parsed.metaDescription = cleanPara;
                break;
            }
        }

        if (!parsed.metaDescription && generatedText.length > 160) {
            const clean = generatedText.replace(/<[^>]*>/g, '').replace(/#+\s*/g, '').trim();
            parsed.metaDescription = clean.substring(0, 157) + '...';
        }

        console.log('📝 Parsed content:', {
            titleLength: parsed.title?.length || 0,
            metaDescLength: parsed.metaDescription?.length || 0,
            contentLength: parsed.content?.length || 0
        });

        return parsed;
    }

    async generateBatchLocalizedContent(requests, trendsData = null, maxConcurrent = 1) {
        const results = [];
        for (const request of requests) {
            try {
                console.log(`🔄 Processing batch request ${requests.indexOf(request) + 1}/${requests.length}`);
                const result = await this.generateLocalizedContent(request, trendsData);
                results.push(result);
            } catch (error) {
                console.error(`❌ Error in batch request:`, error.message);
                results.push(null);
            }
        }
        return results.filter(r => r !== null);
    }

    async optimizeForLocalTrends(baseContent, trendsData, optimizationGoal = 'local_seo') {
        await this._rateLimit();
        const optimizationPrompts = {
            'local_seo': `Optimize this content for Maharashtra local SEO by naturally incorporating location-specific keywords. Keep the core message but enhance local relevance.`,
            'local_engagement': `Enhance this content for local engagement by adding specific Maharashtra examples and cultural references.`,
            'local_conversion': `Optimize this content for conversions by adding local social proof and Maharashtra-specific call-to-actions.`
        };
        const prompt = `
${optimizationPrompts[optimizationGoal] || optimizationPrompts['local_seo']}

ORIGINAL CONTENT:
${baseContent.substring(0, 1500)}

TRENDS TO INCORPORATE:
${trendsData ? JSON.stringify(trendsData.slice(0, 3), null, 2) : 'No trend data available'}

Provide the optimized version with natural integration of trends and local elements:
`;
        try {
            const response = await this.client.chat.completions.create({
                model: this.freeModels.default,
                messages: [
                    { role: 'system', content: 'You are a content optimization expert specializing in local SEO and engagement.' },
                    { role: 'user', content: prompt }
                ],
                max_tokens: 600,
                temperature: 0.6
            });
            return response.choices[0].message.content || baseContent;
        } catch (error) {
            console.error('❌ Optimization failed:', error.message);
            return baseContent;
        }
    }
}

class Semaphore {
    constructor(count) {
        this.count = count;
        this.waiting = [];
    }

    async acquire() {
        return new Promise((resolve) => {
            if (this.count > 0) {
                this.count--;
                resolve();
            } else {
                this.waiting.push(resolve);
            }
        });
    }

    release() {
        if (this.waiting.length > 0) {
            const resolve = this.waiting.shift();
            resolve();
        } else {
            this.count++;
        }
    }
}

module.exports = {
    MaharashtraContentRequest,
    LocalizedGeneratedContent,
    MaharashtraContentGenerator
};