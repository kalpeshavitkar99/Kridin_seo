import React from 'react';
import Image from 'next/image';

export const USP = () => {
  return (
    <div className="flex justify-center w-full bg-black px-4">  
      {/* Mobile Layout Container */}
      <div className="flex flex-col lg:hidden w-full max-w-md">
        {/* Top section - Left side elements (mobile) */}
        <div className="w-full mb-8">
          <div className="w-full h-48 mb-6 bg-slate-900 rounded-3xl shadow-[inset_6px_1px_6px_4px_rgba(255,253,253,0.7)] p-4 flex items-center justify-center transition-all duration-500 hover:shadow-[inset_8px_2px_8px_6px_rgba(255,253,253,0.8)] hover:scale-[1.02]">
            <div className="text-white text-xl font-extrabold text-center">
              Custom Looks – Built for your brand&apos;s vibe
            </div>
          </div>
          
          <div className="w-full h-32 mb-6 bg-slate-900 rounded-2xl shadow-[inset_6px_1px_6px_4px_rgba(255,253,253,0.7)] p-4 transition-all duration-500 hover:shadow-[inset_8px_2px_8px_6px_rgba(255,253,253,0.8)] hover:scale-[1.02] overflow-hidden">
            <Image 
              src="/usp_tl.png" 
              alt="Top left feature"
              width={400}
              height={200}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>

        {/* Center section - Main content (mobile) */}
        <div className="w-full mb-8">
          {/* Top center card */}
          <div className="w-full h-32 mb-6 bg-violet-950 rounded-3xl shadow-[inset_5px_5px_60px_5px_rgba(255,255,255,0.25)] outline outline-[1.50px] outline-sky-200/80 transition-all duration-500 hover:shadow-[inset_5px_5px_80px_8px_rgba(255,255,255,0.35)] hover:scale-[1.02] flex items-center justify-center p-4">
            <div className="text-white text-xl font-extrabold text-center">
              Always Current – Latest AI tools & updates
            </div>
          </div>
          
          {/* Center circle image */}
          <div className="w-64 h-64 mx-auto my-6 rounded-full transition-all duration-700 hover:scale-105 hover:rotate-[15deg] cursor-pointer overflow-hidden border-4 border-sky-200/30">
            <Image 
              src="/circle.png" 
              alt="Center circle"
              width={256}
              height={256}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Bottom center card */}
          <div className="w-full h-32 mt-6 bg-violet-950 rounded-3xl shadow-[inset_5px_5px_60px_5px_rgba(255,255,255,0.38)] outline outline-[1.50px] outline-sky-200/80 transition-all duration-500 hover:shadow-[inset_5px_5px_80px_8px_rgba(255,255,255,0.48)] hover:scale-[1.02] flex items-center justify-center p-4">
            <div className="text-white text-xl font-extrabold text-center">
              Simple Subscription – Affordable & hassle-free
            </div>
          </div>
        </div>

        {/* Bottom section - Right side elements (mobile) */}
        <div className="w-full">
          <div className="w-full h-48 mb-6 bg-slate-900 rounded-3xl shadow-[inset_6px_1px_6px_4px_rgba(255,253,253,0.7)] p-4 flex items-center justify-center transition-all duration-500 hover:shadow-[inset_8px_2px_8px_6px_rgba(255,253,253,0.8)] hover:scale-[1.02]">
            <div className="text-white text-xl font-extrabold text-center">
              Social-First – Perfect for Insta
            </div>
          </div>
          
          <div className="w-full h-32 bg-slate-900 rounded-2xl shadow-[inset_6px_1px_6px_4px_rgba(255,253,253,0.7)] p-4 transition-all duration-500 hover:shadow-[inset_8px_2px_8px_6px_rgba(255,253,253,0.8)] hover:scale-[1.02] overflow-hidden">
            <Image 
              src="/usp_rb.png" 
              alt="Right bottom feature"
              width={400}
              height={200}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>
      </div>

      {/* Desktop Layout (original) */}
      <div className="hidden lg:block w-full max-w-[1441px] aspect-[1441/1084] relative scale-[0.15] sm:scale-[0.25] md:scale-[0.35] lg:scale-[0.45] xl:scale-[0.55] 2xl:scale-[0.7] origin-top">
        
        {/* Top center card */}
        <div className="w-[640px] h-108 left-[423px] top-0 absolute bg-violet-950 rounded-[46px] shadow-[inset_5px_5px_100px_10px_rgba(255,255,255,0.25)] outline outline-[2.50px] outline-sky-200/80 transition-all duration-500 hover:shadow-[inset_5px_5px_120px_15px_rgba(255,255,255,0.35)] hover:scale-105" />
        
        {/* Right side cards */}
        <div className="w-96 h-[621px] left-[1084px] top-[269px] absolute bg-slate-900 rounded-[40px] shadow-[inset_6px_1px_6px_4px_rgba(255,253,253,1.00)] shadow-[inset_1px_4px_4px_0px_rgba(0,0,0,0.25)] transition-all duration-500 hover:shadow-[inset_8px_2px_8px_6px_rgba(255,253,253,1.00)] hover:scale-105" />
        
        {/* Bottom left main card */}
        <div className="w-96 h-[621px] left-[402px] top-[618px] absolute origin-top-left rotate-180 bg-slate-900 rounded-[40px] shadow-[inset_6px_1px_6px_4px_rgba(255,253,253,1.00)] shadow-[inset_1px_4px_4px_0px_rgba(0,0,0,0.25)] border border-black transition-all duration-500 hover:shadow-[inset_8px_2px_8px_6px_rgba(255,253,253,1.00)] hover:scale-105" />
        
        {/* Bottom left small card */}
        <div className="w-96 h-60 left-[401px] top-[872px] absolute origin-top-left rotate-180 bg-slate-900 rounded-[20px] shadow-[inset_6px_1px_6px_4px_rgba(255,253,253,1.00)] shadow-[inset_1px_4px_4px_0px_rgba(0,0,0,0.25)] border border-black transition-all duration-500 hover:shadow-[inset_8px_2px_8px_6px_rgba(255,253,253,1.00)] hover:scale-105" />
        
        {/* Top right small card */}
        <div className="w-96 h-60 left-[1468px] top-[242px] absolute origin-top-left rotate-180 bg-slate-900 rounded-[20px] shadow-[inset_6px_1px_6px_4px_rgba(255,253,253,1.00)] shadow-[inset_1px_4px_4px_0px_rgba(0,0,0,0.25)] border border-black transition-all duration-500 hover:shadow-[inset_8px_2px_8px_6px_rgba(255,253,253,1.00)] hover:scale-105" />
        
        {/* Bottom center card */}
        <div className="w-[640px] h-108 left-[423px] top-[452px] absolute bg-violet-950 rounded-[35px] shadow-[inset_5px_5px_100px_10px_rgba(255,255,255,0.38)] outline outline-[2.50px] outline-sky-200/80 transition-all duration-500 hover:shadow-[inset_5px_5px_120px_15px_rgba(255,255,255,0.48)] hover:scale-105" />
        
        {/* Center circle image */}
        <div className="w-[480px] h-[480px] left-[503px] top-[212px] absolute rounded-[368px] transition-all duration-700 hover:scale-110 hover:rotate-[360deg] cursor-pointer overflow-hidden">
          <Image 
            src="/circle.png" 
            alt="Center circle"
            width={480}
            height={480}
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Text Elements with Enhanced Typography */}
        <div className="w-[609px] h-80 left-[438px] top-[53px] absolute text-center justify-start text-white text-4xl font-extrabold font-['Poppins'] transition-all duration-500 hover:text-sky-200 hover:scale-105">
          Always Current – Latest AI tools & updates
        </div>
        
        <div className="w-80 h-80 left-[74px] top-[53px] absolute justify-start text-white text-4xl font-extrabold font-['Inter'] transition-all duration-500 hover:text-sky-200 hover:scale-105">
          Custom Looks – Built for your brand&apos;s vibe
        </div>
        
        <div className="w-[552px] h-80 left-[468px] top-[750px] absolute text-center justify-start text-white text-4xl font-extrabold font-['Inter'] transition-all duration-500 hover:text-sky-200 hover:scale-105">
          Simple Subscription – Affordable & hassle-free
        </div>
        
        <div className="w-60 h-80 left-[1108px] top-[10px] absolute justify-start text-white text-3xl font-extrabold font-['Inter'] transition-all duration-500 hover:text-sky-200 hover:scale-105">
          Social-First – Perfect for Insta
        </div>
        
        {/* Image Elements with Hover Effects */}
        <div className="w-96 h-96 left-[1076px] top-[297px] absolute transition-all duration-500 hover:scale-110 hover:rotate-3 overflow-hidden rounded-2xl">
          <Image 
            src="/usp_rb.png" 
            alt="Right bottom feature"
            width={384}
            height={384}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="w-[468px] h-80 top-[254px] absolute origin-top-left transition-all duration-500 hover:scale-110 hover:-rotate-2 overflow-hidden rounded-2xl">
          <Image 
            src="/usp_tl.png" 
            alt="Top left feature"
            width={468}
            height={320}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="w-64 h-64 left-[93px] top-[628px] absolute transition-all duration-500 hover:scale-110 hover:rotate-6 overflow-hidden rounded-2xl">
          <Image 
            src="/usp_lb.png" 
            alt="Left bottom feature"
            width={256}
            height={256}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="w-52 h-40 left-[1225px] top-[75px] absolute transition-all duration-500 hover:scale-110 hover:-rotate-3 overflow-hidden rounded-2xl">
          <Image 
            src="/usp_tr.png" 
            alt="Top right feature"
            width={208}
            height={160}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Animated background effects */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Floating particles */}
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-sky-400 rounded-full opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float-particle ${4 + Math.random() * 6}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
          
          {/* Glow effects */}
          <div className="absolute left-[423px] top-0 w-[640px] h-96 bg-gradient-to-r from-violet-600/20 via-sky-400/20 to-violet-600/20 rounded-[46px] blur-xl animate-pulse" />
          <div className="absolute left-[503px] top-[212px] w-[480px] h-[480px] bg-gradient-to-r from-sky-400/20 via-violet-400/20 to-sky-400/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
      </div>

      <style jsx>{`
        @keyframes float-particle {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
            opacity: 0.2;
          }
          33% { 
            transform: translateY(-20px) rotate(120deg); 
            opacity: 0.4;
          }
          66% { 
            transform: translateY(-10px) rotate(240deg); 
            opacity: 0.3;
          }
        }
      `}</style>
    </div>
  );
}