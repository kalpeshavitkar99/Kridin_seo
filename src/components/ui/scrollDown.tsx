"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

export const ScrollDownIndicator = () => {
  const controls = useAnimation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.5 });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);

  const handleScroll = () => {
    if (ref.current) {
      const { top, height } = ref.current.getBoundingClientRect();
      const scrollProgress = Math.min(1, Math.max(0, (-top / height) * 2));
      setProgress(scrollProgress);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={ref}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2"
    >
      <div className="h-16 w-px bg-white/30 relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-full h-full bg-white origin-top"
          initial={{ scaleY: 0 }}
          animate={controls}
          variants={{
            visible: { scaleY: 1 },
            hidden: { scaleY: 0 },
          }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{ scaleY: progress }}
        />
      </div>

      <motion.div
        className="overflow-hidden"
        initial={{ opacity: 0, y: 10 }}
        animate={controls}
        variants={{
          visible: { opacity: 1, y: 0 },
          hidden: { opacity: 0, y: 10 },
        }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <motion.span
          className="text-xs font-medium tracking-widest text-white/80 uppercase"
          initial={{ y: "100%" }}
          animate={controls}
          variants={{
            visible: { y: "0%" },
            hidden: { y: "100%" },
          }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          Scroll Down
        </motion.span>
      </motion.div>
    </div>
  );
};
