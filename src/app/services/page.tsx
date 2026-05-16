"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";

const Page = () => {
  // Web development service cards - simplified structure
  const webDevCards = [
    {
      title: "Landing Pages & Lead Capture",
      image: "/LPLC.png",
    },
    {
      title: "Full‑Stack Web App Development",
      image: "/FSWAP.png",
    },
    {
      title: "CMS‑Based Blogs & Portfolio Websites",
      image: "/CBBPW.png",
    },
    {
      title: "Mobile Optimization & Core Web Vitals Tuning",
      image: "/MOCWPT.png",
    },
    {
      title: "Technical SEO Setup",
      image: "/TSEOS.png",
    },
  ];

  // Digital marketing service cards - simplified structure
  const marketingCards = [
    {
      title: "SEO Strategy & On‑Page Optimization",
      image: "/SEO.png",
    },
    {
      title: "Paid Ads Management (Google Ads, Instagram, Meta)",
      image: "/PAM.png",
    },
    {
      title: "Social Media Strategy & Scheduling",
      image: "/SMSS.png",
    },
    {
      title: "Analytics & Monthly Growth Reports",
      image: "/AMGR.png",
    },
  ];

  return (
    <div className="bg-black min-h-screen">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Services Header Section */}
        <div className="relative h-[150px] sm:h-[180px] md:h-[220px] lg:h-[280px] xl:h-[350px] mb-6 sm:mb-8 md:mb-12 lg:mb-16 flex items-center justify-center">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-b from-[#0a0a0a] via-[#122e4d] to-[#0a0a0a] opacity-80 blur-xl"></div>
          </div>
          <div className="relative z-10 w-full px-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-white text-center leading-tight">
              Our Services
            </h1>
          </div>
        </div>

        {/* Web Development Services Description */}
        <div className="text-left mb-6 sm:mb-8 md:mb-12 lg:mb-16 px-4 sm:px-6 md:px-8 lg:px-12 max-w-4xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-medium text-white mb-2 sm:mb-3 md:mb-4 leading-tight">
            Web Development Services
          </h2>
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-medium text-white mb-2 sm:mb-3 md:mb-4 leading-tight">
            Modern, Agile, SEO‑Ready
          </h3>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl font-medium text-white leading-relaxed">
            We turn your concept into a fully functional, mobile‑optimized MVP
            that ranks in search results and delights users.
          </p>
        </div>

        {/* Web Development Cards */}
        <div className="mb-8 sm:mb-12 md:mb-16 lg:mb-20 flex flex-col space-y-4 sm:space-y-6 md:space-y-8">
          {webDevCards.map((card, index) => (
            <div
              key={index}
              className={`w-full flex ${
                index % 2 === 0
                  ? "justify-start px-2 sm:px-4 md:px-6 lg:px-8 xl:px-12"
                  : "justify-end px-2 sm:px-4 md:px-6 lg:px-8 xl:px-12"
              }`}
            >
              <Card
                className="w-full sm:w-[90%] md:w-[75%] lg:w-[65%] xl:w-[60%] bg-[#000102] rounded-3xl p-2 sm:p-4 md:p-6 shadow-2xl transition-all duration-500 ease-in-out hover:scale-[1.02] hover:shadow-[0_0_20px_5px_rgba(105,187,255,0.4)]"
              >
                <CardContent className="p-0">
                  <div className={`flex flex-col lg:flex-row items-center gap-3 sm:gap-4 md:gap-6 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                    <div className="w-full lg:w-2/3 relative h-60 flex items-center justify-center">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full max-h-40 object-contain rounded-lg"
                      />
                    </div>
                    <div className="w-full lg:w-1/3 p-4">
                      <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-medium text-white leading-tight">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Digital Marketing Services Description */}
        <div className="text-left mb-6 sm:mb-8 md:mb-12 lg:mb-16 px-4 sm:px-6 md:px-8 lg:px-12 max-w-4xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-medium text-white mb-2 sm:mb-3 md:mb-4 leading-tight">
            Digital Marketing Services
          </h2>
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-medium text-white mb-2 sm:mb-3 md:mb-4 leading-tight">
            Growth Strategies for Gen Z Brands
          </h3>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl font-medium text-white leading-relaxed">
            From search to social, we ensure your brand is discoverable,
            relatable, and shareable.
          </p>
        </div>

        {/* Digital Marketing Cards */}
        <div className="mb-8 sm:mb-12 md:mb-16 lg:mb-20 flex flex-col space-y-4 sm:space-y-6 md:space-y-8">
          {marketingCards.map((card, index) => (
            <div
              key={index}
              className={`w-full flex ${
                index % 2 === 0
                  ? "justify-start px-2 sm:px-4 md:px-6 lg:px-8 xl:px-12"
                  : "justify-end px-2 sm:px-4 md:px-6 lg:px-8 xl:px-12"
              }`}
            >
              <Card
                className="w-full sm:w-[90%] md:w-[75%] lg:w-[65%] xl:w-[60%] bg-[#000102] rounded-3xl p-2 sm:p-4 md:p-6 shadow-2xl transition-all duration-500 ease-in-out hover:scale-[1.02] hover:shadow-[0_0_20px_5px_rgba(105,187,255,0.4)]"
              >
                <CardContent className="p-0">
                  <div className={`flex flex-col lg:flex-row items-center gap-3 sm:gap-4 md:gap-6 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                    <div className="w-full lg:w-1/2 relative h-48 flex items-center justify-center p-4">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-auto h-full max-h-40 object-contain rounded-lg"
                      />
                    </div>
                    <div className="w-full lg:w-1/2 p-4">
                      <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-medium text-white leading-tight">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
