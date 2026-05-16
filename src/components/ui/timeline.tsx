"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EventsN } from "@/components/types";

interface TimeProps {
  sections: EventsN[];
}

const Timeline: React.FC<TimeProps> = ({ sections }) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <div
      ref={containerRef}
      className="relative max-w-7xl mx-auto py-10 md:py-20 px-4 md:px-0"
    >
      {/* Neon Vertical Line with purple-blue gradient */}
      <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-[2px] md:w-[4px] z-0 bg-gradient-to-b from-transparent via-indigo-500 to-transparent" />

      <div className="space-y-16 relative z-10 pl-8 md:pl-0">
        {sections.map((section, index) => {
          const delay = index * 0.2;
          const isEven = index % 2 === 0;

          return (
            <div
              key={index}
              className={`flex flex-col md:flex-row md:items-center md:justify-between ${
                isEven ? "" : "md:flex-row-reverse"
              }`}
            >
              {/* Mobile Dot */}
              <div className="md:hidden absolute -left-4 top-6 z-20">
                <motion.div
                  className="w-3 h-3 bg-gradient-to-tr from-purple-400 via-blue-400 to-blue-600 rounded-full shadow-[0_0_10px_3px_rgba(93,90,193,0.7)]"
                  initial={{ scale: 0 }}
                  animate={
                    isInView
                      ? {
                          scale: 1,
                          transition: { delay: delay + 0.1, type: "spring" },
                        }
                      : {}
                  }
                />
              </div>

              {/* Desktop Dot */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 z-20">
                <motion.div
                  className="w-5 h-5 bg-gradient-to-tr from-purple-400 via-blue-400 to-blue-600 rounded-full shadow-[0_0_16px_5px_rgba(93,90,193,0.7)]"
                  initial={{ scale: 0 }}
                  animate={
                    isInView
                      ? {
                          scale: 1,
                          transition: { delay: delay + 0.1, type: "spring" },
                        }
                      : {}
                  }
                />
              </div>

              {/* Title Card */}
              <motion.div
                className="w-full md:w-[45%] px-0 md:px-8 mb-4 md:mb-0"
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                animate={
                  isInView
                    ? {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.8, delay, ease: "easeOut" },
                      }
                    : {}
                }
              >
                <div
                  className="flex text-white h-auto md:h-[200px] p-4 md:p-6 rounded-lg text-left md:text-right items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(circle at center, rgba(93,90,193,0.2) 10%, #000 90%)",
                    boxShadow: "6px 6px 15px rgba(93,90,193,0.4)",
                  }}
                >
                  <h4 className="text-lg md:text-2xl font-semibold leading-tight">
                    {section.title}
                  </h4>
                </div>
              </motion.div>

              {/* Description Card */}
              <motion.div
                className="w-full md:w-[45%] px-0 md:px-8"
                initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                animate={
                  isInView
                    ? {
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: 0.8,
                          delay: delay + 0.2,
                          ease: "easeOut",
                        },
                      }
                    : {}
                }
              >
                <div className="text-white p-4 md:p-6 rounded-lg bg-transparent">
                  <p className="text-sm md:text-lg leading-relaxed">
                    {section.description}
                  </p>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
