"use client";

import React, { useEffect, useRef, useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqCardProps {
  items: FaqItem[];
}

const FaqCard: React.FC<FaqCardProps> = ({ items }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect(); // animate once
          }
        });
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const cardBaseStyle =
    "text-white p-6 rounded-xl transition-all duration-700 ease-out hover:scale-[1.02] w-full max-w-[290px] md:w-[330px] h-[330px] md:h-[290px] flex flex-col shadow-xl mx-auto";

  const cardBG: React.CSSProperties = {
    background: "linear-gradient(135deg, rgba(91,33,182,0.3), rgba(33,150,243,0.3))",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.2)",
    borderRadius: "1rem",
  };

  return (
    <div
      ref={containerRef}
      className="relative px-4 sm:px-8 md:px-20 py-12 overflow-x-hidden"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 text-white">
        FAQs
      </h2>

      {/* ✅ Mobile layout - only show 3 items */}
      <div className="flex flex-col md:hidden gap-6 max-w-lg mx-auto">
        {items.slice(0, 3).map((item, index) => (
          <div
            key={index}
            className={`${cardBaseStyle} ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-[50px]"
            }`}
            style={{
              ...cardBG,
              transitionDelay: visible ? `${index * 100}ms` : "0ms",
            }}
          >
            <h3 className="text-md md:text-lg font-semibold mb-2">
              {item.question}
            </h3>
            <p className="text-sm text-white">{item.answer}</p>
          </div>
        ))}
      </div>

      {/* ✅ Desktop layout - all items in 3 columns */}
      <div className="hidden md:flex md:flex-row justify-center gap-8 lg:gap-20 max-w-7xl mx-auto">
        {[
          items.slice(0, 3),
          items.slice(3, 6),
          items.slice(6, 9)
        ].map((column, colIndex) => (
          <div
            key={colIndex}
            className={`flex flex-col gap-10 ${
              colIndex === 0 ? "md:mt-16" : colIndex === 2 ? "md:mt-24" : ""
            }`}
          >
            {column.map((item, index) => {
              const globalIndex =
                colIndex === 0
                  ? index
                  : colIndex === 1
                  ? 3 + index
                  : 6 + index;

              return (
                <div
                  key={globalIndex}
                  className={`${cardBaseStyle} ${
                    visible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-[100px]"
                  } m-6`}
                  style={{
                    ...cardBG,
                    transitionDelay: visible ? `${globalIndex * 150}ms` : "0ms",
                  }}
                >
                  <h3 className="text-lg font-semibold mb-2">
                    {item.question}
                  </h3>
                  <p className="text-sm text-white">{item.answer}</p>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FaqCard;
