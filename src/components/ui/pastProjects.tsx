'use client';
import React, { useState, useRef } from 'react';

const projects = [
  {
    title: "Prosper Developers",
    description:
      "At Prosper Developers, 'Land to Legacies' is more than a vision—it's a commitment to crafting timeless investments that transcend generations. We transformed this philosophy into a digital experience, helping Prosper Developers showcase their real estate legacy through a website built on cutting-edge technology, inspired design, and uncompromising transparency. The platform reflects their unwavering dedication to quality and trust, setting a new benchmark in real estate where prosperity isn't just built—it's secured for a lifetime.",
    link: "https://prosperdevelopers.com/",
    videoUrl: "/prosper_developer.mp4", // Replace with your video URL
  }
];

const PastProjects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const project = projects[currentIndex];

  // Play video when flipped, pause when not
  React.useEffect(() => {
    if (videoRef.current) {
      if (isFlipped) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isFlipped, currentIndex]);

  const handleMouseEnter = () => setIsFlipped(true);
  const handleMouseLeave = () => setIsFlipped(false);

  const handleClick = () => {
    window.open(project.link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative w-full px-4 py-12 text-white overflow-hidden text-center">
      <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-8">Past Projects</h2>

      {/* Flip Card Container */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        className="relative mt-8 md:mt-16 w-full max-w-4xl h-[500px] md:h-[400px] mx-auto perspective cursor-pointer outline-none"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleMouseEnter}
        onBlur={handleMouseLeave}
        aria-label={`Open project: ${project.title}`}
      >
        <div
          className={`relative w-full h-full duration-700 transform-style-preserve-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
          style={{ transformStyle: 'preserve-3d', transition: 'transform 0.7s' }}
        >
          {/* Front Side */}
          <div className="absolute w-full h-full backface-hidden rounded-lg shadow-[8px_8px_16px_rgba(96,165,250,0.5)] bg-gradient-to-b from-blue-400 via-slate-700 to-slate-900 flex flex-col justify-center items-center p-4 md:p-8 text-center overflow-hidden">
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 md:mb-4 px-2">{project.title}</h3>
            <div className="flex-1 overflow-y-auto px-2 py-1 mb-2 md:mb-4 custom-scrollbar">
              <p className="text-xs md:text-sm leading-relaxed">
                {project.description}
              </p>
            </div>
            {/* Removed the inner anchor tag to avoid nested clickable elements */}
            <span className="text-white text-sm md:text-lg underline hover:text-blue-300 transition-colors duration-300 cursor-pointer mt-2 md:mt-0">
              Visit Project
            </span>
          </div>

          {/* Back Side */}
          <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-lg overflow-hidden shadow-[8px_8px_16px_rgba(96,165,250,0.5)]">
            <video
              ref={videoRef}
              src={project.videoUrl}
              className="w-full h-full object-cover"
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>
        </div>
      </div>

      {/* Dots Navigation */}
      <div className="flex justify-center items-center gap-3 mt-6">
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              setIsFlipped(false); // reset flip on project change
            }}
            className={`w-3 h-3 rounded-full ${
              currentIndex === index ? 'bg-blue-400 scale-110' : 'bg-gray-400'
            } transition duration-300`}
            aria-label={`Go to project ${index + 1}`}
          />
        ))}
      </div>

      <style jsx>{`
        .perspective {
          perspective: 1000px;
        }
        .transform-style-preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(96, 165, 250, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(96, 165, 250, 0.8);
        }
      `}</style>
    </div>
  );
};

export default PastProjects;