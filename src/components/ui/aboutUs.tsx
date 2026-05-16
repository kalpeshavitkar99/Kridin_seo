import React, { useState, useEffect } from 'react';

const About = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640); // Tailwind's sm breakpoint
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const teamMembers = [
    {
      name: "Arpita Salve",
      image: '/Arpita.png',
      description: "All India top 9 in NEC (IITB) State-level Gymnast Finalist in USWC, DK",
      initialWidth: "w-1/3",
      hoverWidth: "w-1/2"
    },
    {
      name: "Kalpesha Vitkar",
      image: '/Kalpesha.png',
      description: "SIH Runner‑Up, USWC Denmark finalist, Student Council Technical Head.",
      initialWidth: "w-1/3",
      hoverWidth: "w-1/2"
    },
    {
      name: "Anjali Jha",
      image: '/Anjali.png',
      description: "GSoC Contributor @Aossie – Blockchain-based project as fullstack developer Top Contributor @ETCNova Hackathon – In Clowder alongside Stability Nexus organisation.",
      initialWidth: "w-1/3",
      hoverWidth: "w-1/2"
    }
  ];

  return (
    <div className="flex flex-col p-8 sm:p-16 lg:p-32 min-h-screen bg-transparent">
      
      {/* Header Section */}
      <div className="mb-12 sm:mb-16">
        <h1 className="text-3xl sm:text-5xl font-black mb-4 sm:mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          About Us
        </h1>
        <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mb-6 sm:mb-8 rounded-full"></div>
        <p className="text-base sm:text-xl text-gray-300 max-w-4xl leading-relaxed font-medium">
          Kridinify Tech was born from a Web3 platform designed to help sports players sustain their careers via NFTs, sponsorships, and brand deals. 
          As we developed landing pages for athletes and ran social campaigns to attract sponsors, we discovered the same challenge over and over:{" "}
          <span className="text-blue-400 font-semibold">tech and marketing belong together.</span>
        </p>
      </div>

      {/* Team Images Section */}
      <div className="flex gap-4 flex-col sm:flex-row h-auto sm:h-[500px] overflow-visible">
        {teamMembers.map((member, index) => (
          <div 
            key={index}
            className={`
              relative
              cursor-pointer
              group
              transition-all duration-700 ease-out
              overflow-hidden
              rounded-lg
              flex-shrink-0
              ${isMobile 
                ? 'w-full' 
                : hoveredIndex === null 
                  ? member.initialWidth 
                  : hoveredIndex === index 
                    ? member.hoverWidth 
                    : 'w-1/4'
              }
            `}
            onMouseEnter={() => !isMobile && setHoveredIndex(index)}
            onMouseLeave={() => !isMobile && setHoveredIndex(null)}
            onTouchStart={() => setHoveredIndex(index)}
            onTouchEnd={() => setHoveredIndex(null)}
          >
            {/* Vertical Name - Top Left */}
            <div className="absolute top-6 left-6 z-20">
              <p className="text-white text-lg sm:text-xl font-bold tracking-wider [writing-mode:vertical-rl] text-orientation-mixed rotate-180 drop-shadow-lg select-none">
                {member.name}
              </p>
            </div>

            {/* Image Container */}
            <div className="relative w-full h-[400px] sm:h-full bg-black rounded-lg overflow-hidden">
              <img 
                src={member.image} 
                alt={member.name}
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  !isMobile && hoveredIndex === index ? 'scale-105' : ''
                }`}
                loading="lazy"
              />

              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/80 transition-opacity duration-500 ${
                hoveredIndex === index ? 'opacity-100' : 'opacity-40'
              }`}></div>

              {/* Description - Bottom Left */}
              <div className={`absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white transform transition-all duration-500 ${
                isMobile || hoveredIndex === index ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}>
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3 sm:p-4">
                  <p className="text-xs sm:text-sm leading-relaxed font-medium">
                    {member.description}
                  </p>
                </div>
              </div>

              {/* Hover Border Effect (desktop only) */}
              {!isMobile && (
                <div className={`absolute inset-0 rounded-lg transition-all duration-300 ${
                  hoveredIndex === index ? 'ring-4 ring-white/30 ring-inset' : ''
                }`}></div>
              )}

              {/* Subtle Shine Effect on Hover (desktop only) */}
              {!isMobile && (
                <div className={`absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 transition-all duration-700 ${
                  hoveredIndex === index ? 'translate-x-full' : '-translate-x-full'
                }`}></div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
