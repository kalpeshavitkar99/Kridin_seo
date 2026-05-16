'use client';
import React from 'react';
import { USP } from '../../components/ui/usp';
import { Hologram } from '@/components/ui/usp_hologram';
import { useRouter } from 'next/navigation';

const Page = () => {
  const router = useRouter();

  const handleButtonClick = () => {
    router.push('/contact');
  };

  return (
    <div className="relative flex flex-col items-center justify-start min-h-screen bg-black text-white ">
      {/* Hero Section */}
      <div className="relative w-full h-screen flex flex-col items-center justify-center text-center px-4">
        {/* Background image with opacity */}
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-[url('/usp_galaxy.png')] bg-cover bg-center opacity-30" />
        </div>

        {/* Foreground content */}
        <div className="relative z-10 max-w-4xl space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            We Keep Up With AI <br /> So You Don't Have To
          </h2>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto">
            Your website gets the newest AI-powered features, fresh designs, and trend-ready marketing every week without you lifting a finger.
          </p>

          <div className="mx-auto w-full max-w-md">
            <div className="w-full py-4 bg-[radial-gradient(ellipse_42.95%_1465.54%_at_53.37%_58.33%,_rgba(35,68,153,0.6)_0%,_rgba(55,20,92,0.6)_100%)] rounded-[30px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.25)]">
              <button
                onClick={handleButtonClick}
                className="w-full text-xl font-semibold text-white"
              >
                Transform Your Website
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* USP Section */}
      <div className="w-full mt-20">
        <USP />
      </div>
      {/* Hologram Section */}
      <div className="w-full justify-center flex items-center">
        <Hologram />
      </div>
    </div>
  );
};

export default Page;
