"use client";

import React from "react";

const Spiral = ({ cards }: { cards: any[] }) => {
  if (cards.length < 5) {
    console.warn("The spiral layout expects at least 5 card items.");
    return null;
  }

  return (
    <div className="p-4 md:p-8 text-white">
      {/* ✅ Mobile Layout (Stacked, Center Card First) */}
      <div className="md:hidden space-y-4">
        {/* Center card (5th) first */}
        <div className="p-4 rounded-xl shadow-md bg-gradient-to-br from-purple-900 via-blue-800 to-indigo-900">
          <h2 className="text-base font-semibold">{cards[4].title}</h2>
          <p className="text-xs mt-1">{cards[4].body}</p>
        </div>

        {/* Then the rest */}
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className={`p-4 rounded-lg shadow-md text-sm ${
              index === 0
                ? "bg-gradient-to-br from-slate-800 to-blue-900"
                : index === 1
                ? "bg-gradient-to-bl from-blue-900 to-cyan-700"
                : index === 2
                ? "bg-gradient-to-br from-blue-900 to-blue-600"
                : "bg-gradient-to-tr from-gray-900 to-teal-800"
            }`}
          >
            <h2 className="text-base font-semibold">{cards[index].title}</h2>
            <p className="text-xs mt-1">{cards[index].body}</p>
          </div>
        ))}
      </div>

      {/* 🌀 Desktop Layout (Spiral) */}
      <div className="hidden md:block relative w-full max-w-[950px] mx-auto aspect-[950/720] min-h-[500px]">
        {/* Top Left */}
        <div className="absolute top-0 left-0 w-[63%] h-[33%] bg-gradient-to-br from-black to-[#2873D5] p-4 md:p-6 shadow-md rounded-[20px]">
          <h2 className="text-lg md:text-xl font-bold">{cards[0].title}</h2>
          <p className="text-xs md:text-sm mt-2">{cards[0].body}</p>
        </div>

        {/* Top Right */}
        <div className="absolute top-0 right-0 w-[35%] h-[64%] bg-[url('/spiral-bg.png')] bg-cover bg-center p-4 md:p-6 shadow-md rounded-[20px]">
          <h2 className="text-lg md:text-xl font-bold">{cards[1].title}</h2>
          <p className="text-xs md:text-sm mt-2">{cards[1].body}</p>
        </div>

        {/* Bottom Right */}
        <div className="absolute bottom-0 right-0 w-[63%] h-[33%] bg-gradient-to-br from-[#2873D5] to-black p-4 md:p-6 shadow-md rounded-[20px]">
          <h2 className="text-lg md:text-xl font-bold">{cards[2].title}</h2>
          <p className="text-xs md:text-sm mt-2">{cards[2].body}</p>
        </div>

        {/* Bottom Left */}
        <div className="absolute bottom-0 left-0 w-[35%] h-[64%] bg-[url('/spiral-bg.png')] bg-cover bg-center p-4 md:p-6 shadow-md rounded-[20px]">
          <h2 className="text-lg md:text-xl font-bold">{cards[3].title}</h2>
          <p className="text-xs md:text-sm mt-2">{cards[3].body}</p>
        </div>

        {/* Center Box */}
        <div
          className="absolute top-1/2 left-1/2 w-[25%] h-[28%] -translate-x-1/2 -translate-y-1/2 z-10 shadow-lg flex items-center justify-center text-white text-center font-semibold p-2 md:p-4 rounded-[20px]"
          style={{
            background:
              "radial-gradient(circle at center, #7e22ce 0%, #1E3A8A 60%, #000000 100%)",
          }}
        >
          <div>
            <h2 className="text-base md:text-lg font-bold">{cards[4].title}</h2>
            <p className="text-xs mt-1 md:mt-2">{cards[4].body}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Spiral;
