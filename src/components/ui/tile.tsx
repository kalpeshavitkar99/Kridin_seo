"use client";

import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import StarsBackground from "@/components/ui/StarsBackground"; // Ensure this path is correct
import Link from "next/link"; // ✅ Added for navigation

type TileProps = {
  title: string;
  description: string;
  index?: number;
};

const Tile: React.FC<TileProps> = ({ title, description, index = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-200, 200], [10, -10]), {
    stiffness: 400,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-10, 10]), {
    stiffness: 400,
    damping: 30,
  });

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    mouseX.set(event.clientX - centerX);
    mouseY.set(event.clientY - centerY);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const ServiceIcon = () => {
    if (title.includes("Development")) {
      return (
        <motion.div
          className="relative"
          animate={{
            rotate: isHovered ? [0, 180, 360] : 0,
            scale: isHovered ? [1, 1.1, 1] : 1,
          }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
        </motion.div>
      );
    } else {
      return (
        <motion.div
          className="relative"
          animate={{
            y: isHovered ? [0, -5, 0] : 0,
            rotate: isHovered ? [0, 15, 0] : 0,
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </motion.div>
      );
    }
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative group cursor-pointer"
      style={{
        perspective: "1200px",
        transformStyle: "preserve-3d",
        zIndex: isHovered ? 40 : 10,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{
        opacity: 0,
        y: 100,
        rotateX: -20,
        rotateY: index % 2 === 0 ? 15 : -15,
        rotateZ: index % 2 === 0 ? -5 : 5,
      }}
      animate={{
        opacity: 1,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
      }}
      transition={{
        duration: 1.2,
        delay: index * 0.3,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      <motion.div
        className="w-full max-w-md h-auto py-8 relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/60 via-slate-800/50 to-slate-900/60 border border-slate-700/40 backdrop-blur-xl"
        style={{
          transformStyle: "preserve-3d",
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
        }}
        whileHover={{
          y: -20,
          scale: 1.05,
          borderColor: "rgba(148, 163, 184, 0.4)",
          boxShadow:
            "0 35px 70px -12px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(148, 163, 184, 0.1)",
        }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
        }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{
            background: isHovered
              ? index % 2 === 0
                ? "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(147,51,234,0.08))"
                : "linear-gradient(135deg, rgba(6,182,212,0.08), rgba(168,85,247,0.08))"
              : "transparent",
          }}
          transition={{ duration: 0.6 }}
        />

        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                background: index % 2 === 0 ? "#3b82f6" : "#06b6d4",
                left: `${20 + i * 15}%`,
                top: `${20 + i * 10}%`,
                opacity: 0.3,
              }}
              animate={{
                y: isHovered ? [0, -20, 0] : [0, -10, 0],
                opacity: isHovered ? [0.3, 0.8, 0.3] : [0.3, 0.5, 0.3],
                scale: isHovered ? [1, 1.5, 1] : [1, 1.2, 1],
              }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        <div className="relative z-20 p-8 h-full flex flex-col">
          <div className="flex items-start gap-5 mb-6">
            <motion.div
              className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-700/60 to-slate-800/60 border border-slate-600/40 flex items-center justify-center text-slate-300"
              animate={{
                backgroundColor: isHovered
                  ? index % 2 === 0
                    ? "rgba(59,130,246,0.15)"
                    : "rgba(6,182,212,0.15)"
                  : "rgba(51,65,85,0.6)",
                borderColor: isHovered
                  ? index % 2 === 0
                    ? "rgba(59,130,246,0.3)"
                    : "rgba(6,182,212,0.3)"
                  : "rgba(71,85,105,0.4)",
                color: isHovered
                  ? index % 2 === 0
                    ? "#60a5fa"
                    : "#22d3ee"
                  : "#cbd5e1",
              }}
              transition={{ duration: 0.4 }}
            >
              <ServiceIcon />
            </motion.div>

            <div className="flex-1">
              <motion.h3
                className="text-xl md:text-2xl font-bold text-slate-100 leading-tight mb-3"
                animate={{
                  color: isHovered ? "#f8fafc" : "#e2e8f0",
                  y: isHovered ? -2 : 0,
                }}
                transition={{ duration: 0.3 }}
              >
                {title}
              </motion.h3>

              <motion.div
                className="h-1 rounded-full"
                animate={{
                  width: isHovered ? "80px" : "40px",
                  background: isHovered
                    ? index % 2 === 0
                      ? "linear-gradient(90deg, #3b82f6, #8b5cf6)"
                      : "linear-gradient(90deg, #06b6d4, #8b5cf6)"
                    : "linear-gradient(90deg, #64748b, transparent)",
                }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <motion.p
            className="text-slate-400 text-base md:text-lg leading-relaxed flex-grow mb-6"
            animate={{
              color: isHovered ? "#94a3b8" : "#64748b",
              y: isHovered ? -3 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            {description}
          </motion.p>

          <div className="flex items-center justify-between">
            {/* ✅ Arrow redirects to contact page */}
            <Link href="/contact">
              <motion.button
                className="group/btn flex items-center gap-3 px-6 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-300 font-medium text-sm hover:bg-slate-700/50 transition-all duration-300"
                whileHover={{
                  scale: 1.02,
                  borderColor: index % 2 === 0 ? "#3b82f6" : "#06b6d4",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.svg
                  className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ x: isHovered ? 2 : 0 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 5l7 7-7 7"
                  />
                </motion.svg>
              </motion.button>
            </Link>

            <motion.div
              className="flex items-center gap-2"
              animate={{ opacity: isHovered ? 1 : 0.6 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-xs text-slate-500 font-mono">
                0{index + 1}
              </div>
              <motion.div
                className="w-2 h-2 rounded-full"
                animate={{
                  backgroundColor: isHovered
                    ? index % 2 === 0
                      ? "#3b82f6"
                      : "#06b6d4"
                    : "#475569",
                  scale: isHovered ? 1.3 : 1,
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ServiceCards = () => {
  const tiles = [
    {
      title: "Full-Stack Web Development",
      description:
        "From responsive landing pages to complex web apps, we build modern, agile, and scalable MVPs. Every line of code is optimized for performance, accessibility, and technical SEO so you rank higher from day one.",
    },
    {
      title: "Digital Marketing & Growth",
      description:
        "Not just reach, relevance. We craft data-driven SEO strategies, manage Google Ads and Meta Ads, and develop social media calendars tailored to Gen Z trends. Our community management and monthly analytics ensure you turn clicks into customers.",
    },
  ];

  return (
    <section className="relative min-h-[80vh] z-20 py-20 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <StarsBackground />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto">
        <motion.div
          className="max-w-6xl mx-auto mb-20"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.h2
            className="text-3xl md:text-5xl font-black text-white mb-8 tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            What We Do
          </motion.h2>
          <motion.p
            className="text-xl text-slate-400 leading-relaxed max-w-4xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            We specialize in{" "}
            <span className="text-blue-400 font-semibold">
              MVP development
            </span>
            , startup website design, and end-to-end digital marketing for Gen Z
            brands. Our combined approach turns your idea into a launch-ready
            product, then propels it with SEO, paid ads, and social media
            campaigns.
          </motion.p>
        </motion.div>

        <div className="flex flex-col sm:flex-col md:flex-col lg:flex-row items-stretch justify-center gap-8 md:gap-12 lg:gap-16">
          {tiles.map((tile, index) => (
            <Tile key={index} {...tile} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCards;
