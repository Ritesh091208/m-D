"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import confetti from "canvas-confetti";
import { useEffect } from "react";

export default function FinalCelebration() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });

  useEffect(() => {
    if (inView) {
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#fecdd3', '#f43f5e', '#fde047']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#fecdd3', '#f43f5e', '#fde047']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      
      frame();
    }
  }, [inView]);

  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center py-24 px-4 relative overflow-hidden text-center">
      <div ref={ref} className="z-10 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
          className="text-8xl md:text-9xl mb-8"
        >
          💖
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-glow gradient-text drop-shadow-2xl mb-8"
        >
          Mom, you are the greatest gift in my life.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="font-inter text-2xl md:text-4xl text-gray-800 dark:text-gray-200 font-medium mb-4"
        >
          Thank you for everything.
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="font-great-vibes text-5xl md:text-7xl text-pink-500 mt-8"
        >
          Happy Mother's Day ❤️
        </motion.p>
      </div>

      {/* Floating background elements specifically for the final section */}
      {inView && Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            y: "100vh", 
            x: Math.random() * window.innerWidth - window.innerWidth / 2 
          }}
          animate={{ 
            opacity: [0, 1, 0], 
            y: "-10vh",
            x: Math.random() * window.innerWidth - window.innerWidth / 2 
          }}
          transition={{ 
            duration: 5 + Math.random() * 5, 
            repeat: Infinity, 
            delay: Math.random() * 5 
          }}
          className="absolute text-3xl opacity-30 pointer-events-none"
        >
          {['❤️', '✨', '🌸', '💖'][Math.floor(Math.random() * 4)]}
        </motion.div>
      ))}
    </section>
  );
}
