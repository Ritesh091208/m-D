"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";

export default function MomIntro() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="mom-intro" className="w-full py-24 px-4 flex justify-center relative">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="glass max-w-4xl w-full rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12"
      >
        <div className="relative w-64 h-64 md:w-80 md:h-80 flex-shrink-0">
          <motion.div 
            className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 to-lavender-400 blur-xl opacity-70"
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 90, 0]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <div className="relative w-full h-full rounded-full border-4 border-white/50 overflow-hidden shadow-2xl z-10">
            {/* Using a placeholder for now, user can replace it */}
            <Image
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&auto=format&fit=crop&q=60"
              alt="My Beautiful Mom"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 256px, 320px"
            />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-playfair text-4xl md:text-5xl font-bold mb-4 text-pink-600 dark:text-pink-300"
          >
            To My Beautiful Mom
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="font-inter text-lg md:text-xl text-gray-700 dark:text-gray-300 space-y-4 leading-relaxed"
          >
            <p>
              My mother is the strongest, kindest, and most loving person in my life.
            </p>
            <p>
              She sacrificed her dreams to build mine.
            </p>
            <p>
              Everything I am today is because of her endless love and patience.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
