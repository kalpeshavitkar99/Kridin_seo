"use client";
import { CheckIcon } from "lucide-react";
import React from "react";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "../../components/ui/card";
import { useRouter } from "next/navigation";

const PricingPage = () => {
  const router = useRouter();

  const handleRedirectToContact = () => {
    router.push("/contact");
  };

  const starterFeatures = [
    "Static Website with UI/UX Design",
    "Basic SEO + Analytics Setup",
    "SEM/PPC Setup",
    "Any 1 Social Media Ads Strategy",
    "Monthly Performance Reporting",
    "Basic A/B Testing (1–2 tests)",
  ];

  const proFeatures = [
    "Everything in Starter, plus:",
    "Semi-Dynamic Website",
    "Multi-Platform Social Media Strategy + Email Campaigns",
    "Weekly + Monthly Performance Reporting",
    "Full Customer Experience Funnel Audit",
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none" />
      
      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Heading Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-semibold mb-6 bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            Simple, easy pricing
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            We offer two simple packages with affordable marketing for startups
            that fit early‑stage budgets—no lock‑ins, just results:
          </p>
        </section>

          {/* Pricing Cards Section */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto mb-16">
            {/* Starter Card */}
            <div className="group h-full">
              <div className="rounded-[49px] p-[3px] bg-transparent cursor-pointer h-full
                hover:bg-gradient-to-r hover:from-cyan-400 hover:to-violet-500 transition-all duration-300">
                <Card className="w-full h-full bg-black rounded-[46px] border-none shadow-[0px_10px_20px_1px_#bfeeff73] hover:shadow-[0px_15px_30px_1px_#bfeeff90] transition-all duration-300 flex flex-col">
                  <CardHeader className="pt-6 sm:pt-8 md:pt-11 pb-0 px-4 sm:px-6 md:px-12">
                    <h3 className="text-sm sm:text-base font-semibold bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
                      starter
                    </h3>
                    <div className="text-white text-xl sm:text-2xl md:text-4xl mt-2">
                      Starting at Rs. 23,000
                    </div>
                    <div className="text-gray-400 text-xs sm:text-sm mt-2 sm:mt-4">
                      Ideal for MVP launch & initial traction.
                    </div>
                  </CardHeader>

                  <CardContent className="pt-4 sm:pt-6 md:pt-8 px-4 sm:px-6 md:px-12 flex-1">
                    <div className="w-full h-px bg-gradient-to-r from-cyan-400 to-violet-500 mb-3 sm:mb-5" />
                    <ul className="space-y-2 sm:space-y-3">
                      {starterFeatures.map((feature, index) => (
                        <li key={`starter-${index}`} className="flex items-start">
                          <CheckIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 text-cyan-400 mt-1 flex-shrink-0" />
                          <span className="text-gray-300 text-sm sm:text-base leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="pb-8 px-6 md:px-12 mt-auto pt-8">
                    <div className="w-full">
                      <div className="rounded-[5px] p-[2px] bg-gradient-to-r from-cyan-400 to-violet-500">
                        <Button
                          className="w-full h-16 rounded-[3px] bg-black text-white font-semibold text-base transition-all duration-300 ease-in-out hover:bg-gradient-to-r hover:from-cyan-400 hover:to-violet-500 hover:text-black"
                          onClick={handleRedirectToContact}
                        >
                          Get 14 Days Free Trial
                        </Button>
                      </div>
                    </div>
                  </CardFooter>
                </Card>
              </div>
            </div>

            {/* Pro Card */}
            <div className="group h-full">
              <div className="rounded-[52px] p-[3px] bg-transparent cursor-pointer h-full
                hover:bg-gradient-to-r hover:from-cyan-400 hover:to-violet-500 transition-all duration-300">
                <Card className="w-full h-full bg-black rounded-[49px] border-none shadow-[0px_10px_20px_1px_#f8fdff40] hover:shadow-[0px_15px_30px_1px_#f8fdff60] transition-all duration-300 relative overflow-hidden flex flex-col">
                  <CardHeader className="pt-6 sm:pt-8 md:pt-11 pb-0 px-4 sm:px-6 md:px-12">
                    <h3 className="text-sm sm:text-base font-semibold bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
                      Pro
                    </h3>
                    <div className="text-white text-xl sm:text-2xl md:text-4xl mt-2">
                      Starting at Rs. 40,000
                    </div>
                    <div className="text-gray-400 text-xs sm:text-sm mt-2 sm:mt-4">
                      Perfect for sustained growth & community building.
                    </div>
                  </CardHeader>

                  <CardContent className="pt-4 sm:pt-6 md:pt-8 px-4 sm:px-6 md:px-12 flex-1">
                    <div className="w-full h-px bg-gradient-to-r from-cyan-400 to-violet-500 mb-3 sm:mb-5" />
                    <ul className="space-y-2 sm:space-y-3">
                      {proFeatures.map((feature, index) => (
                        <li key={`pro-${index}`} className="flex items-start">
                          <CheckIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 text-cyan-400 mt-1 flex-shrink-0" />
                          <span className="text-gray-300 text-sm sm:text-base leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="pb-8 px-6 md:px-12 mt-auto">
                    <div className="w-full">
                      <div className="rounded-[5px] p-[2px] bg-gradient-to-r from-cyan-400 to-violet-500">
                        <Button
                          className="w-full h-16 rounded-[3px] bg-black text-white font-semibold text-base transition-all duration-300 ease-in-out hover:bg-gradient-to-r hover:from-cyan-400 hover:to-violet-500 hover:text-black"
                          onClick={handleRedirectToContact}
                        >
                          Get 14 Days Free Trial
                        </Button>
                      </div>
                    </div>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </div>

      </div>
  );
};

export default PricingPage;