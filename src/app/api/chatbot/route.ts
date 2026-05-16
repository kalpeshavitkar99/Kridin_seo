// src/app/api/chatbot/route.ts

import { NextResponse } from 'next/server';
import OpenAI from 'openai';

// Load API key from environment variables
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

const companyDescription = `Kridnify is a next-generation website development platform specifically designed for Gen Z brands and creators. We specialize in creating websites that automatically stay current with internet trends through our AI-powered TrendSync Engine. Our platform combines full-stack web development, digital marketing services, and AI-powered content updating in one comprehensive solution. We help brands stay viral-ready by monitoring trending topics, slang, and aesthetics across social platforms like TikTok, Instagram, Reddit, and Twitter, then automatically updating website content to remain relevant and engaging for Gen Z audiences.`;

const faqKnowledge = {
  // Core Platform
  "what is kridnify": "Kridnify is a next-generation website development platform tailored for Gen Z-driven brands and creators. We deliver dynamic, trend-responsive websites that evolve with the internet through our AI-powered TrendSync Engine and Social-Native Aesthetic Pages, all delivered through a subscription model.",
  
  "how does kridnify work": "Our TrendSync Engine monitors trending topics, slang, keywords, and aesthetics across TikTok, Reddit, Instagram, and other platforms. It then automatically updates your website's text, product descriptions, and visuals weekly to keep everything current and engaging.",
  
  "how different from traditional website builders": "Unlike static templates or disconnected services, Kridnify creates websites that automatically stay current with trends. Traditional builders give you a website that gets outdated quickly - we give you one that evolves and stays viral-ready without manual updates.",
  
  "who is kridnify designed for": "We're built for Gen Z brands, content creators, influencers, small businesses, and anyone who wants their website to stay relevant with current trends and social media culture.",
  
  // Services
  "what services does kridnify offer": "We provide full-stack web development (MVPs, landing pages, web apps), digital marketing services (SEO, paid ads, social media strategy), and our signature AI-powered content updating system. It's an end-to-end solution from concept to launch-ready product.",
  
  "web development services": "We provide full-stack web app development, landing pages with lead capture, CMS-based blogs and portfolio websites, mobile optimization and Core Web Vitals tuning, and technical SEO setup. Every project is built modern, agile, and SEO-ready from day one.",
  
  "mvp development": "Yes! We turn your concept into a fully functional, mobile-optimized MVP that ranks in search results and delights users. Our agile approach gets you from idea to launch-ready product quickly.",
  
  "digital marketing services": "We offer SEO strategy and on-page optimization, paid ads management (Google Ads, Instagram, Meta), social media strategy and scheduling, community engagement and influencer partnerships, plus analytics and monthly growth reports.",
  
  "social media marketing": "We develop social media calendars tailored to Gen Z trends, handle community management, and create content that's shareable and engaging. We also facilitate influencer partnerships and track engagement analytics.",
  
  // TrendSync Engine
  "what is trendsync engine": "TrendSync is an AI-powered backend module that integrates directly with your website's CMS. It scans real-time data from Google Trends, TikTok, Reddit, X (Twitter), and Instagram to identify emerging trends in your niche, then automatically updates your content weekly.",
  
  "what content does trendsync update": "The engine updates headings and promotional banners, product descriptions, CTA language and microcopy, blog suggestions or auto-generated snippets, and visual accents (colors, emojis, layout elements) aligned with current aesthetics.",
  
  "how does ai analyze trends": "TrendSync uses NLP and sentiment analysis to extract relevant keywords, themes, slang, and visual trends from social platforms. It then employs large language models (like GPT-4) to rewrite content in a tone optimized for Gen Z users.",
  
  "trendsync integration": "We use headless CMS systems (like Sanity or Strapi) with scheduled automation. The system pushes content updates through APIs without requiring manual intervention or disrupting your site's functionality.",
  
  // Social-Native Pages
  "what are social native aesthetic pages": "These are custom-designed pages optimized for sharing across TikTok, Instagram, and other Gen Z-dominant platforms. They feature fast loading, TikTok-style visuals, interactive elements, and layouts that look great as screenshots or stories.",
  
  "customize aesthetic style": "Absolutely! Choose from trending aesthetics like Y2K, dark academia, streetwear, clean girl, cottagecore, or create a custom style that matches your brand.",
  
  // Technical
  "will trendsync slow down website": "No, our updates happen in the background and we use lightweight, optimized code. Most clients see improved load times thanks to our performance-focused development and Core Web Vitals optimization.",
  
  "data security": "We use enterprise-grade security and never store sensitive business information. We only analyze public trend data and your approved content preferences. Your website data remains fully secure.",
  
  "revert updates": "You can revert any change instantly from your dashboard, and you'll always get preview notifications before major updates go live. You have full control over what gets published.",
  
  "pause automatic updates": "Yes, you can pause TrendSync anytime and resume when you're ready. You'll keep access to your Social-Native pages and dashboard during the pause.",
  
  // Results
  "how quickly see results": "For TrendSync updates, most clients notice increased engagement within 2-3 weeks. For new web development projects, we deliver MVPs typically within 4-6 weeks. Digital marketing campaigns show initial results within the first month.",
  
  "what results expect": "Clients typically see 40-60% increases in social shares, improved search ranking for trending terms, higher engagement rates from Gen Z audiences, and better conversion rates from our optimized landing pages and technical SEO.",
  
  "measure success": "We provide monthly analytics and growth reports tracking website performance, social engagement, search rankings, ad campaign ROI, and trend alignment scores. Every metric is tied to actual business growth.",
  
  "guarantee viral": "While we can't guarantee virality, we significantly increase your chances by keeping content aligned with current trends, optimizing for social sharing, and using data-driven marketing strategies that resonate with Gen Z audiences."
};

const findBestMatch = (userInput: string) => {
  const input = userInput.toLowerCase();
  let bestMatch = null;
  let bestScore = 0;

  for (const [key, answer] of Object.entries(faqKnowledge)) {
    const keywords = key.split(' ');
    let score = 0;
    if (input.includes(key)) {
      score += 10;
    }
    keywords.forEach(keyword => {
      if (input.includes(keyword)) {
        score += 1;
      }
    });

    const boostTerms = {
      'trendsync': 3, 'trend': 2, 'ai': 2, 'price': 3, 'cost': 3,
      'mvp': 3, 'marketing': 2, 'seo': 2, 'gen z': 3, 'security': 2,
      'results': 2, 'viral': 3, 'social': 2, 'website': 1, 'development': 1
    };

    for (const [term, boost] of Object.entries(boostTerms)) {
      if (input.includes(term)) {
        score += boost;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = answer;
    }
  }
  return { answer: bestMatch, score: bestScore };
};

const rephraseWithAI = async (originalAnswer: string, userQuestion: string) => {
  const client = new OpenAI({
    apiKey: OPENROUTER_API_KEY,
    baseURL: 'https://openrouter.ai/api/v1',
  });

  try {
    const response = await client.chat.completions.create({
      model: 'anthropic/claude-3-haiku',
      messages: [
        {
          role: 'system',
          content: `You are a helpful assistant for Kridnify, a Gen Z-focused website development platform. Your job is to rephrase FAQ answers to be more conversational and natural while keeping the core information intact. Always maintain a friendly, helpful tone that appeals to Gen Z users. CRITICAL: Keep responses under 50 words maximum. Be concise and direct.`
        },
        {
          role: 'user',
          content: `User asked: "${userQuestion}"\n\nOriginal FAQ answer: "${originalAnswer}"\n\nPlease rephrase this answer to be more conversational and natural while keeping all the important information. Make it sound like you're explaining it to a friend, but stay professional. IMPORTANT: Keep response under 50 words maximum.`
        }
      ],
      max_tokens: 100,
      temperature: 0.7
    });
    return response.choices[0].message.content;
  } catch (error) {
    console.error('OpenRouter API error:', error);
    return originalAnswer;
  }
};

const handleUnknownQuestion = async (userQuestion: string) => {
  const client = new OpenAI({
    apiKey: OPENROUTER_API_KEY,
    baseURL: 'https://openrouter.ai/api/v1',
  });

  try {
    const response = await client.chat.completions.create({
      model: 'anthropic/claude-3-haiku',
      messages: [
        {
          role: 'system',
          content: `You are a helpful customer service assistant for Kridnify. Here's what Kridnify does: ${companyDescription}
          Key services:
          - TrendSync Engine (AI-powered content updates)
          - Full-stack web development (MVPs, landing pages)
          - Digital marketing (SEO, paid ads, social media)
          - Social-Native Aesthetic Pages
          Answer questions helpfully based on this information. If you don't have specific details, be honest but offer to connect them with the team. CRITICAL: Keep responses under 50 words maximum. Be concise, friendly, and Gen Z-appropriate.`
        },
        {
          role: 'user',
          content: userQuestion
        }
      ],
      max_tokens: 100,
      temperature: 0.7
    });
    return response.choices[0].message.content;
  } catch (error) {
    console.error('AI response generation failed:', error);
    return "Great question! I don't have specific details on that, but our team would love to help. Reach out directly for the perfect answer! 🚀";
  }
};

export async function POST(req: Request) {
  if (!OPENROUTER_API_KEY) {
    return NextResponse.json({
      error: "API key is not configured.",
      message: "API key is not configured. Please set NEXT_PUBLIC_OPENROUTER_API_KEY in your environment variables."
    }, { status: 500 });
  }

  try {
    const { message } = await req.json();
    const input = message.toLowerCase();

    // Handle greetings
    if (input.match(/^(hi|hello|hey|sup|yo|hola)\b/)) {
      const greetings = [
        "Hey! 🎉 Ready to make your brand viral-ready? What can I help with?",
        "Hi! Here to chat about keeping your website trending. What's up?",
        "Hello! Let's talk about our AI-powered platform. Fire away!",
        "Hey! Excited to share how TrendSync works. What interests you?"
      ];
      return NextResponse.json({ text: greetings[Math.floor(Math.random() * greetings.length)] });
    }

    const match = findBestMatch(message);
    let aiResponse;

    if (match.score >= 2) {
      aiResponse = await rephraseWithAI(match.answer, message);
    } else {
      aiResponse = await handleUnknownQuestion(message);
    }

    return NextResponse.json({ text: aiResponse });
  } catch (error) {
    console.error("Failed to generate response:", error);
    return NextResponse.json({
      error: "Failed to generate response.",
      message: "Sorry, I'm having trouble processing that right now. Could you try rephrasing your question?"
    }, { status: 500 });
  }
}