"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export const Hologram = () => {
  const [hoveredCard, setHoveredCard] = useState(1); // Center card default
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // ✅ Only runs on client
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 640);
    };

    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cards = [
    {
      id: 0,
      title: "AI Marketing Agent",
      subtitle:
        "Intelligent marketing automation that handles strategy, social media growth, content suggestions, and trend scanning while designing data-driven strategies using AI insights.",
      features: [
        "Strategy + social media growth automation",
        "Smart content suggestions and creation",
        "Continuous trend scanning and adaptation",
        "Data-driven marketing strategy design",
      ],
      gradient:
        "bg-[radial-gradient(ellipse_50.00%_50.00%_at_50.13%_50.00%,_rgba(101.53,_162.72,_242.74,_0.35)_0%,_rgba(18.15,_6.22,_53.94,_0.35)_100%)]",
    },
    {
      id: 1,
      title: "TrendSync- your AI CMS tool",
      subtitle:
        "In a world where decisions are based on AI search results, visibility matters beyond Google. Our AI CMS tool auto-updates based on real-time trends, ensuring your content ranks on ChatGPT, Gemini, and Perplexity.",
      features: [
        "Always-evolving sites that grow & adapt weekly",
        "Real-time trend analysis and implementation",
        "AI search engine optimization",
        "Zero manual intervention required",
      ],
      gradient:
        "bg-[radial-gradient(ellipse_50.00%_50.00%_at_50.13%_50.00%,_rgba(101.53,_162.72,_242.74,_0.80)_0%,_rgba(18.15,_6.22,_53.94,_0.80)_100%)]",
    },
    {
      id: 2,
      title: "Co-Creation Approach",
      subtitle:
        "Perfect blend of AI efficiency and human creativity. Give us your AI-generated UI designs or ideas, and we'll transform them into fully functional websites with optimized performance.",
      features: [
        "AI + Human collaboration model",
        "Fast execution to scale ideas into content",
        "Transform concepts into product experiences",
        "Measurable growth optimization",
      ],
      gradient:
        "bg-[radial-gradient(ellipse_50.00%_50.00%_at_50.13%_50.00%,_rgba(101.53,_162.72,_242.74,_0.50)_0%,_rgba(18.15,_6.22,_53.94,_0.50)_100%)]",
    },
  ];

  const getCardPosition = (cardId: number) => {
    const mobilePositions = [
      { x: 0, y: -150, scale: 0.9, z: 2, opacity: 0.7 },
      { x: 0, y: 0, scale: 1.1, z: 4, opacity: 1 },
      { x: 0, y: 150, scale: 0.9, z: 2, opacity: 0.7 },
    ];

    const desktopPositions = [
      { x: -420, y: 100, scale: 0.85, z: 2, opacity: 0.7 },
      { x: 0, y: 0, scale: 1.1, z: 4, opacity: 1 },
      { x: 420, y: 100, scale: 0.85, z: 2, opacity: 0.7 },
    ];

    let positionIndex;
    if (hoveredCard === 0) {
      positionIndex = cardId === 0 ? 1 : cardId === 1 ? 2 : 0;
    } else if (hoveredCard === 1) {
      positionIndex = cardId;
    } else {
      positionIndex = cardId === 0 ? 2 : cardId === 1 ? 0 : 1;
    }

    return isDesktop
      ? desktopPositions[positionIndex]
      : mobilePositions[positionIndex];
  };

  return (
    <div className="w-full max-w-[1293px] h-auto min-h-[700px] lg:min-h-[1086px] relative bg-black overflow-hidden mx-auto">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float-${i % 3} ${3 + Math.random() * 4}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* Central hologram effect */}
      <div className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[466px] lg:h-[466px] left-1/2 top-[60%] sm:top-[60%] lg:top-[550px] absolute z-0 transform -translate-x-1/2">
        <Image
          src="/usp_hl_effect.png"
          alt="Hologram effect background"
          width={466}
          height={466}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Glow orbs */}
      <div className="w-[500px] h-[500px] sm:w-[600px] sm:h-[600px] lg:w-[796px] lg:h-[796px] left-1/2 top-[40%] sm:top-[40%] lg:top-[290px] absolute animate-pulse z-0 transform -translate-x-1/2">
        <div className="w-full h-full bg-gradient-radial from-blue-400/20 via-cyan-400/10 to-transparent rounded-full animate-spin-slow" />
        <div className="w-full h-full bg-gradient-radial from-purple-400/15 via-blue-400/5 to-transparent rounded-full absolute inset-0 animate-reverse-spin" />
      </div>

      {/* Interactive Card System */}
      <div className="absolute left-1/2 top-[20%] sm:top-[20%] lg:top-[150px] w-full max-w-[320px] sm:max-w-[500px] h-[400px] sm:h-[500px] lg:h-[600px] transform -translate-x-1/2">
        {cards.map((card) => {
          const position = getCardPosition(card.id);
          return (
            <div
              key={card.id}
              className={`absolute w-full sm:w-[320px] sm:h-[400px] lg:w-[400px] lg:h-[500px] ${card.gradient} rounded-[20px] sm:rounded-[30px] lg:rounded-[40px] shadow-[inset_2px_4px_30px_2px_rgba(211,254,255,0.44)] border-2 border-slate-500 backdrop-blur-sm cursor-pointer transition-all duration-700 ease-in-out`}
              style={{
                transform: `translate(${position.x * 0.6}px, ${
                  position.y * 0.6
                }px) scale(${position.scale * 0.8})`,
                zIndex: position.z,
                opacity: position.opacity,
              }}
              onMouseEnter={() => setHoveredCard(card.id)}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 rounded-[20px] sm:rounded-[30px] lg:rounded-[40px] bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />

              {/* Card content */}
              <div className="p-4 sm:p-6 lg:p-8 h-full flex flex-col">
                <h2 className="text-white text-lg sm:text-xl lg:text-2xl font-extrabold font-['Inter'] mb-3 sm:mb-4 lg:mb-6 leading-tight">
                  {card.title}
                </h2>

                <p className="text-white text-xs sm:text-sm lg:text-base font-medium font-['Inter'] mb-4 sm:mb-6 lg:mb-8 leading-relaxed opacity-90">
                  {card.subtitle}
                </p>

                <div className="space-y-2 sm:space-y-3 flex-1">
                  {card.features.map((feature, index) => (
                    <div
                      key={index}
                      className="text-white text-xs sm:text-sm lg:text-base font-semibold font-['Inter'] flex items-start"
                    >
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-400 rounded-full mr-2 sm:mr-3 mt-1.5 sm:mt-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes float-0 {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(180deg);
          }
        }
        @keyframes float-1 {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(90deg);
          }
        }
        @keyframes float-2 {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-8px) rotate(270deg);
          }
        }
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes reverse-spin {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-reverse-spin {
          animation: reverse-spin 15s linear infinite;
        }
        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Hologram;
