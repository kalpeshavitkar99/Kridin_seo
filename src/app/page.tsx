"use client";

import React, { useState } from "react";
import Timeline from "@/components/ui/timeline";
import FaqCard from "@/components/ui/faqCard";
import StarsBackground from "@/components/ui/StarsBackground";
import { EventsN } from "@/components/types";
import { motion } from "framer-motion";
import Spiral from "@/components/ui/spiral";
import ServiceCards from "@/components/ui/tile";
import Testimonials from "@/components/ui/testimonials";
import PastProjects from "@/components/ui/pastProjects";
import HeroSection from "@/components/ui/hero";
import About from "@/components/ui/aboutUs";
import KridnifyBot from "@/chatbot/chatbot";

const cards = [
  {
    title: "Unified Product-Marketing Strategy",
    body: "Our integrated approach combines MVP development with digital marketing execution under one roof. This eliminates the traditional handoff delays between development and marketing teams, resulting in up to 30% higher conversion rates through cohesive user experience and messaging.",
  },
  {
    title: "Gen Z-Native Growth Expertise",
    body: "As a Gen Z-led team, we leverage authentic cultural insights and platform-specific strategies (memes, micro-content, viral mechanics) to drive organic reach. This native understanding translates into more effective audience engagement and cost-efficient user acquisition.",
  },
  {
    title: "Real-Time Performance Dashboard",
    body: "Our unified analytics platform tracks product metrics, ad performance, and SEO rankings in one view. This enables immediate pivots and optimizations rather than waiting for siloed monthly reports, ensuring your marketing spend and product iterations are always data-driven and efficient.",
  },
  {
    title: "Accelerated Time-to-Market with Built-In Growth Loops",
    body: "We compress the typical 8-12 week MVP timeline to 4-6 weeks through integrated development and marketing workflows. By building growth mechanisms into your product from day one, every feature release triggers SEO crawls, ad optimizations, and social media blasts—your MVP isn't just live; it's alive, constantly iterating for higher engagement.",
  },
  {
    title: "End-to-End Digital Solutions",
  },
];

const events: EventsN[] = [
  {
    title: "Discovery & Consulting",
    description:
      "We provide comprehensive eDiscovery services, including document review, production, and analysis. Our team of experts ensures compliance with legal standards and helps clients navigate complex data challenges.",
  },
  {
    title: "Product Development",
    description:
      "UI/UX design (wireframes, prototypes, user journey mapping), custom software development (frontend, backend, APIs, cloud deployment), QA and security testing.",
  },
  {
    title: "Launch & Scaling",
    description:
      "We handle everything from market research to product launch, ensuring your business gets off the ground quickly and efficiently. Our team provides strategic guidance and helps you scale your operations effectively.",
  },
  {
    title: "Digital Marketing & Growth",
    description:
      "SEO, paid ads, and social media strategy & management. Analytics and performance tracking.",
  },
  {
    title: "Post-Launch Support",
    description:
      "We offer ongoing support and maintenance to ensure your product continues to perform at its best. Our team provides technical assistance, updates, and enhancements to keep your business running smoothly.",
  },
];

const faqData = [
  {
    question: "What is Kridnify?",
    answer:
      "Kridnify is a next-generation website development platform tailored for Gen Z-driven brands and creators. We deliver dynamic, trend-responsive websites that evolve with the internet through our AI-powered TrendSync Engine and Social-Native Aesthetic Pages, all delivered through a subscription model.",
  },
  {
    question: "How is Kridnify different from traditional website builders?",
    answer:
      "Unlike static templates or disconnected services, Kridnify creates websites that automatically stay current with trends. Traditional builders give you a website that gets outdated quickly - we give you one that evolves and stays viral-ready without manual updates.",
  },
  {
    question: "What services does Kridnify offer?",
    answer:
      "We provide full-stack web development (MVPs, landing pages, web apps), digital marketing services (SEO, paid ads, social media strategy), and our signature AI-powered content updating system. It's an end-to-end solution from concept to launch-ready product.",
  },
  {
    question: "Who is Kridnify designed for?",
    answer:
      "We're built for Gen Z brands, content creators, influencers, small businesses, and anyone who wants their website to stay relevant with current trends and social media culture.",
  },
  {
    question: "What is the TrendSync Engine?",
    answer:
      "TrendSync is an AI-powered backend module that integrates directly with your website's CMS. It scans real-time data from Google Trends, TikTok, Reddit, X (Twitter), and Instagram to identify emerging trends in your niche, then automatically updates your content weekly.",
  },
  {
    question: "What content does TrendSync update?",
    answer:
      "The engine updates headings and promotional banners, product descriptions, CTA language and microcopy, blog suggestions or auto-generated snippets, and visual accents (colors, emojis, layout elements) aligned with current aesthetics.",
  },
  {
    question: "How does the AI analyze trends?",
    answer:
      "TrendSync uses NLP and sentiment analysis to extract relevant keywords, themes, slang, and visual trends from social platforms. It then employs large language models (like GPT-4) to rewrite content in a tone optimized for Gen Z users.",
  },
  {
    question: "How does it integrate with my existing website?",
    answer:
      "We use headless CMS systems (like Sanity or Strapi) with scheduled automation. The system pushes content updates through APIs without requiring manual intervention or disrupting your site's functionality.",
  },
  {
    question: "What web development services do you offer?",
    answer:
      "We provide full-stack web app development, landing pages with lead capture, CMS-based blogs and portfolio websites, mobile optimization and Core Web Vitals tuning, and technical SEO setup. Every project is built modern, agile, and SEO-ready from day one.",
  },
  {
    question: "Do you specialize in MVP development?",
    answer:
      "Yes! We turn your concept into a fully functional, mobile-optimized MVP that ranks in search results and delights users. Our agile approach gets you from idea to launch-ready product quickly.",
  },
  {
    question: "What platforms and technologies do you use?",
    answer:
      "We work with modern web technologies and specialize in platforms like Webflow, headless CMS systems, and responsive frameworks. Every line of code is optimized for performance, accessibility, and technical SEO.",
  },
  {
    question: "How do you ensure my website will rank in search results?",
    answer:
      "We build technical SEO directly into every website from the ground up - proper site structure, Core Web Vitals optimization, mobile responsiveness, and clean code that search engines love.",
  },
  {
    question: "What digital marketing services do you provide?",
    answer:
      "We offer SEO strategy and on-page optimization, paid ads management (Google Ads, Instagram, Meta), social media strategy and scheduling, community engagement and influencer partnerships, plus analytics and monthly growth reports.",
  },
  {
    question: "Do you understand Gen Z marketing?",
    answer:
      "Absolutely! We specialize in growth strategies specifically for Gen Z brands. Our campaigns focus on relevance and relatability, using trends, authentic engagement, and platforms where Gen Z actually spends time.",
  },
  {
    question: "How do you manage social media for brands?",
    answer:
      "We develop social media calendars tailored to Gen Z trends, handle community management, and create content that's shareable and engaging. We also facilitate influencer partnerships and track engagement analytics.",
  },
  {
    question: "What's included in your paid ads management?",
    answer:
      "We manage Google Ads, Instagram ads, and Meta ads with data-driven strategies. This includes campaign setup, audience targeting, creative development, ongoing optimization, and detailed performance reporting.",
  },
  {
    question: "What are Social-Native Aesthetic Pages?",
    answer:
      "These are custom-designed pages optimized for sharing across TikTok, Instagram, and other Gen Z-dominant platforms. They feature fast loading, TikTok-style visuals, interactive elements, and layouts that look great as screenshots or stories.",
  },
  {
    question: "Can I customize the aesthetic style?",
    answer:
      "Absolutely! Choose from trending aesthetics like Y2K, dark academia, streetwear, clean girl, cottagecore, or create a custom style that matches your brand.",
  },
  {
    question: "Do these pages work on mobile?",
    answer:
      "Yes, all pages are mobile-first and optimized for the way Gen Z actually browses - fast, visual, and thumb-friendly.",
  },
  {
    question: "Can I add my own interactive elements?",
    answer:
      "Yes, you can add custom polls, quizzes, countdown timers, and other engagement features that encourage sharing and interaction.",
  },
  {
    question: "How does the headless CMS integration work?",
    answer:
      "We use headless CMS systems like Sanity or Strapi with scheduled automation (cron jobs or workflows). The TrendSync Engine pushes content updates through APIs without disrupting your site's functionality or requiring manual intervention.",
  },
  {
    question: "Will TrendSync slow down my website?",
    answer:
      "No, our updates happen in the background and we use lightweight, optimized code. Most clients see improved load times thanks to our performance-focused development and Core Web Vitals optimization.",
  },
  {
    question: "What if I don't like an automatic update?",
    answer:
      "You can revert any change instantly from your dashboard, and you'll always get preview notifications before major updates go live. You have full control over what gets published.",
  },
  {
    question: "Can I pause the automatic updates?",
    answer:
      "Yes, you can pause TrendSync anytime and resume when you're ready. You'll keep access to your Social-Native pages and dashboard during the pause.",
  },
  {
    question: "How secure is my data?",
    answer:
      "We use enterprise-grade security and never store sensitive business information. We only analyze public trend data and your approved content preferences. Your website data remains fully secure.",
  },
  {
    question: "How does your pricing work?",
    answer:
      "We offer subscription-based pricing that includes ongoing TrendSync updates, plus project-based pricing for web development and digital marketing services. This hybrid model ensures your website stays current while providing full-service development and marketing support.",
  },
  {
    question: "Is there a free trial or consultation?",
    answer:
      "Yes! We offer initial consultations to discuss your project needs and can provide demos of how TrendSync would work for your specific niche and brand.",
  },
  {
    question: "What's included in the subscription?",
    answer:
      "The subscription covers TrendSync Engine updates (weekly or bi-weekly cycles), Social-Native page maintenance, content monitoring and updates, and basic support. Development and marketing services are priced separately based on project scope.",
  },
  {
    question: "Do you work with startups and small businesses?",
    answer:
      "Absolutely! We specialize in MVP development and startup website design. Our services are designed to be accessible for growing brands while providing enterprise-level AI-powered features.",
  },
  {
    question: "How quickly will I see results?",
    answer:
      "For TrendSync updates, most clients notice increased engagement within 2-3 weeks. For new web development projects, we deliver MVPs typically within 4-6 weeks. Digital marketing campaigns show initial results within the first month.",
  },
  {
    question: "What kind of results can I expect?",
    answer:
      "Clients typically see 40-60% increases in social shares, improved search ranking for trending terms, higher engagement rates from Gen Z audiences, and better conversion rates from our optimized landing pages and technical SEO.",
  },
  {
    question: "How do you measure success?",
    answer:
      "We provide monthly analytics and growth reports tracking website performance, social engagement, search rankings, ad campaign ROI, and trend alignment scores. Every metric is tied to actual business growth.",
  },
  {
    question: "Can you guarantee my content will go viral?",
    answer:
      "While we can't guarantee virality, we significantly increase your chances by keeping content aligned with current trends, optimizing for social sharing, and using data-driven marketing strategies that resonate with Gen Z audiences.",
  },
];


export default function Home() {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div className="relative flex flex-col font-sans text-white bg-black">
      <main className="flex-grow relative">
        {/* Hero Section */}
        <section className="w-full h-screen relative z-10">
          <HeroSection/>
        </section>

        {/* Service Cards Section */}
        <section className="relative z-20">
          <ServiceCards />
        </section>

        {/* Spiral Cards Section */}
        <section className="py-20 px-6 sm:px-8 md:px-12 lg:px-16 xl:px-24 w-full relative z-20">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Why choose us?
              </h2>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl">
                Did you know the average time from idea to MVP launch is 8–12 weeks? We cut that in half. Here's how:
              </p>
            </div>
            <Spiral cards={cards} />
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20 px-6 sm:px-8 md:px-12 lg:px-16 xl:px-24  relative z-20">
          <div className="max-w-7xl mx-auto">
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            >
              How We Work
            </motion.h1>
            <Timeline sections={events} />
          </div>
        </section>


        {/* About us section */}
        <section className="relative z-30 ">
          <About/>
        </section>


        {/* Past projects */}
        <section id="pastProjects" className="py-20 px-6 sm:px-8 md:px-12 lg:px-16 xl:px-24 relative z-50 ">
          <PastProjects />
        </section>

        {/* FAQ Section with starry background */}
        <section
          className="py-20 px-6 sm:px-8 md:px-12 lg:px-16 xl:px-24 relative overflow-hidden bg-black z-10"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="absolute inset-0 z-0 pointer-events-none">
            <StarsBackground />
          </div>
          <div
            className={`absolute inset-0 transition-opacity duration-1000 z-10 pointer-events-none ${
              isHovering ? "opacity-30" : "opacity-0"
            }`}
            style={{
              background:
                "radial-gradient(circle at center, rgba(138, 43, 226, 0.2) 0%, rgba(0, 0, 0, 0) 70%)",
            }}
          />
          <div className="max-w-7xl mx-auto relative z-20">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            >
              <FaqCard items={faqData} />
            </motion.div>
          </div>
        </section>
        <KridnifyBot/>
      </main>
    </div>
  );
}