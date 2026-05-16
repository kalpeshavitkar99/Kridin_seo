import { MaharashtraContentRequest, MaharashtraContentGenerator } from './services/aiContentGenerator';
import { MaharashtraTrendAnalyzer, TrendData } from './services/trendAnaysisModule';
import { db, firebaseConfig } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';

interface BlogContent {
  title: string;
  content: string;
  metaDescription: string;
  keywords: string[];
  localKeywords: string[];
  author: string;
  category: string;
  tags: string[];
  readTime: number;
  slug: string;
  trendAnalysis?: any;
  createdAt: string;
  generatedAt: string;
}

const blogTopics = [
  { topic: 'Tech Startup Ecosystem in Maharashtra', keywords: ['startups', 'funding', 'innovation'], localKeywords: ['Pune', 'Mumbai', 'Maharashtra'], category: 'Technology' },
  { topic: 'Digital Marketing Trends in Mumbai', keywords: ['digital marketing', 'SEO', 'social media'], localKeywords: ['Mumbai', 'Thane', 'Navi Mumbai'], category: 'Marketing' },
  { topic: 'E-commerce Growth in Maharashtra', keywords: ['e-commerce', 'online business', 'retail'], localKeywords: ['Maharashtra', 'Pune', 'Nashik'], category: 'Business' },
  { topic: 'IT Industry in Pune', keywords: ['IT', 'software', 'technology'], localKeywords: ['Pune', 'Hinjewadi', 'Kharadi'], category: 'Technology' },
  { topic: 'Maharashtra Tourism and Digital Presence', keywords: ['tourism', 'travel', 'hospitality'], localKeywords: ['Maharashtra', 'Mumbai', 'Aurangabad'], category: 'Tourism' }
];

function calculateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

function generateSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function formatBlogContent(content: string): string {
  if (!content || typeof content !== 'string') {
    return '<p>Content unavailable</p>';
  }
  const paragraphs = content.split('\n\n').filter(p => p.trim());
  let formattedContent = '';
  paragraphs.forEach(paragraph => {
    const trimmedPara = paragraph.trim();
    if (trimmedPara.startsWith('#')) {
      const level = trimmedPara.match(/^#+/)?.[0].length || 1;
      const headingText = trimmedPara.replace(/^#+\s*/, '');
      formattedContent += `<h${Math.min(level + 1, 6)}>${headingText}</h${Math.min(level + 1, 6)}>\n\n`;
    } else if (trimmedPara.match(/^[\*\-•]\s/m) || trimmedPara.match(/^\d+\.\s/m)) {
      const isOrdered = trimmedPara.match(/^\d+\.\s/m);
      const listTag = isOrdered ? 'ol' : 'ul';
      const listItems = trimmedPara.split('\n').filter(item => item.trim());
      formattedContent += `<${listTag}>\n`;
      listItems.forEach(item => {
        const itemText = item.replace(/^[\*\-•\d+\.]\s*/, '').trim();
        formattedContent += `  <li>${itemText}</li>\n`;
      });
      formattedContent += `</${listTag}>\n\n`;
    } else if (trimmedPara) {
      formattedContent += `<p>${trimmedPara}</p>\n\n`;
    }
  });
  return formattedContent.trim() || '<p>No content available</p>';
}

function generateFallbackContent(): BlogContent {
  const fallbackTopic = blogTopics[0];
  const title = 'Maharashtra: The Emerging Tech Hub of India';
  const now = new Date().toISOString();
  
  const content = `
    <p>Maharashtra continues to establish itself as one of India's premier technology and business destinations. With cities like Mumbai, Pune, and Nashik leading the charge, the state has become a magnet for startups, established tech companies, and innovative entrepreneurs.</p>
    <h2>The Mumbai Advantage</h2>
    <p>Mumbai, the financial capital of India, offers unique advantages for businesses. The city's robust infrastructure, access to funding, and diverse talent pool make it an ideal location for companies looking to scale rapidly.</p>
    <h2>Pune's IT Corridor</h2>
    <p>Pune has emerged as a major IT hub, with areas like Hinjewadi, Kharadi, and Magarpatta hosting offices of global tech giants. The city's pleasant climate and educational institutions attract companies and professionals.</p>
  `;

  return {
    title,
    content,
    metaDescription: 'Explore how Maharashtra is emerging as India\'s premier technology and business hub, with Mumbai and Pune leading the digital transformation.',
    keywords: fallbackTopic.keywords,
    localKeywords: fallbackTopic.localKeywords,
    author: 'AI Content Generator',
    category: fallbackTopic.category,
    tags: [...fallbackTopic.keywords, ...fallbackTopic.localKeywords],
    readTime: calculateReadTime(content),
    slug: generateSlug(title),
    createdAt: now,
    generatedAt: now
  };
}

// Helper function to convert a TrendData object to a plain object
// This function is now more robust against missing data
function formatTrendDataForFirestore(trend) {
    if (!trend || typeof trend !== 'object') {
        return null;
    }
    return {
        keyword: trend.keyword || null,
        volume: trend.volume || null,
        trendDirection: trend.trendDirection || null,
        relatedQueries: Array.isArray(trend.relatedQueries) ? trend.relatedQueries : [],
        timestamp: trend.timestamp || new Date().toISOString(),
        source: trend.source || null,
        location: trend.location || null,
    };
}

export async function generateBlogContent(): Promise<BlogContent> {
  console.log('🚀 Starting blog generation process...');
  
  try {
    const selectedTopic = blogTopics[Math.floor(Math.random() * blogTopics.length)];
    const trendAnalyzer = new MaharashtraTrendAnalyzer(null, firebaseConfig);
    const trendResults = await trendAnalyzer.analyzeLocalTrends({ includeTwitter: false });
    
    // Convert custom TrendData objects to plain objects
    const formattedTrendResults = {
      ...trendResults,
      allTrends: trendResults.allTrends.map(formatTrendDataForFirestore).filter(t => t !== null),
      summary: {
        ...trendResults.summary,
        localTrends: trendResults.summary.localTrends.map(formatTrendDataForFirestore).filter(t => t !== null),
        topLocalKeywords: trendResults.summary.topLocalKeywords.map(formatTrendDataForFirestore).filter(t => t !== null),
      }
    };
    
    // Get the API key from environment variables
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      throw new Error("OPENROUTER_API_KEY is not set in environment variables.");
    }
    const contentGenerator = new MaharashtraContentGenerator(apiKey);
    
    const contentRequest = new MaharashtraContentRequest(
      'blog_post', selectedTopic.topic, 'Maharashtra-based professionals and business owners', 
      'professional', 'medium', selectedTopic.keywords, selectedTopic.localKeywords, 
      'Focus on recent developments and local insights'
    );

    const generatedContent = await contentGenerator.generateLocalizedContent(
      contentRequest, formattedTrendResults.summary.localTrends?.slice(0, 5) || null
    );

    const formattedContent = formatBlogContent(generatedContent.content);
    const now = new Date().toISOString();

    const blogData: BlogContent = {
      ...generatedContent,
      content: formattedContent,
      readTime: calculateReadTime(formattedContent),
      slug: generateSlug(generatedContent.title),
      trendAnalysis: formattedTrendResults,
      createdAt: now,
      generatedAt: now
    };
    
    console.log('📄 Generated Blog Content:', JSON.stringify(blogData, null, 2));

    return blogData;
  } catch (error) {
    console.error('💥 Error in blog generation:', error.message);
    throw error;
  }
}

export async function saveBlogToFirestore(blogData: BlogContent): Promise<string> {
  try {
    const blogRef = doc(db, 'blogDrafts', blogData.slug);
    await setDoc(blogRef, blogData);
    return blogData.slug;
  } catch (error) {
    console.error('❌ Error saving blog to Firestore:', error);
    throw new Error('Failed to save blog to database');
  }
}

export async function refreshBlogContent(existingBlog: any): Promise<BlogContent> {
  console.log('🔄 Refreshing blog content for:', existingBlog.title);
  const newBlog = await generateBlogContent();
  return {
    ...newBlog,
    id: existingBlog.id,
    slug: existingBlog.slug,
    createdAt: existingBlog.createdAt,
    updatedAt: new Date().toISOString()
  };
}