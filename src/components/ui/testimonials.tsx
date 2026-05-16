import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const testimonialData = [
    {
      text: '"What used to take days now takes hours. This SaaS platform handles everything from backend logic to responsive UI."',
      author: 'Tech Lead, Fortune 500',
    },
    {
      text: '"The automation features have completely transformed our workflow. We can now focus on creativity instead of repetitive tasks."',
      author: 'Product Manager, Startup',
    },
    {
      text: '"Incredible performance boost! Our team productivity increased by 300% within the first month of using this platform."',
      author: 'CTO, Tech Company',
    },
    {
      text: '"The intuitive interface makes complex operations feel simple. Even our non-technical team members love using it."',
      author: 'Operations Director',
    },
    {
      text: '"Customer support is outstanding. They helped us integrate seamlessly with our existing infrastructure."',
      author: 'IT Manager',
    },
    {
      text: '"ROI was evident within weeks. This platform pays for itself through the time and resources it saves us."',
      author: 'CFO, Enterprise',
    },
  ];

  return (
    <div
      className="relative flex flex-wrap justify-center gap-12 px-8 py-20 bg-black"
      style={{
        perspective: '2000px',
      }}
    >
      {testimonialData.map((card, index) => (
        <motion.div
          key={index}
          className="relative w-full max-w-md min-h-[200px] bg-gradient-to-br from-[#1E3A8A] to-[#6D28D9] border border-white/10 rounded-2xl p-6 shadow-lg text-white"
          initial={{
            rotateX: -33,
            rotateY: -16,
            rotateZ: -31,
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            rotateX: -20,
            rotateY: -10,
            rotateZ: -10,
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.7,
              delay: index * 0.1,
              type: 'spring',
              damping: 18,
            },
          }}
          whileHover={{
            scale: 1.05,
            rotateX: -5,
            rotateY: -5,
            rotateZ: 0,
            zIndex: 20,
            transition: {
              type: 'spring',
              stiffness: 200,
              damping: 15,
            },
          }}
          onMouseEnter={() => setHoveredCard(index)}
          onMouseLeave={() => setHoveredCard(null)}
          style={{
            transformStyle: 'preserve-3d',
            boxShadow: hoveredCard === index ? '0 20px 60px rgba(96, 165, 250, 0.3)' : '',
          }}
        >
          <p className="text-sm leading-relaxed font-light mb-4">{card.text}</p>
          <p className="text-xs text-rose-300 font-semibold">— {card.author}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default Testimonials;
