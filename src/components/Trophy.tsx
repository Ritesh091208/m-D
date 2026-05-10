"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Award, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

export default function Trophy() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#FFA500', '#FF8C00']
    });
  };

  return (
    <section className="w-full py-32 px-4 flex justify-center items-center">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
        animate={inView ? { opacity: 1, scale: 1, rotateY: 0 } : { opacity: 0, scale: 0.5, rotateY: -180 }}
        transition={{ duration: 1.5, type: "spring", bounce: 0.4 }}
        onAnimationComplete={() => { if (inView) triggerConfetti(); }}
        className="glass max-w-md w-full p-10 rounded-3xl text-center relative border-4 border-yellow-400/50 shadow-[0_0_50px_rgba(255,215,0,0.3)] cursor-pointer"
        onClick={triggerConfetti}
        whileHover={{ scale: 1.05 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-200/20 to-transparent rounded-3xl" />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 scale-150 opacity-20"
            >
              <Sparkles className="w-full h-full text-yellow-500" />
            </motion.div>
            <Award className="w-32 h-32 text-yellow-400 drop-shadow-[0_0_15px_rgba(255,215,0,0.8)]" />
          </div>

          <h2 className="font-playfair text-3xl md:text-4xl font-black text-gray-800 dark:text-gray-100 mb-2 uppercase tracking-widest">
            World's Best Mom
          </h2>
          <p className="font-inter text-pink-600 dark:text-pink-400 font-bold tracking-widest mb-6">
            OFFICIAL AWARD
          </p>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent mb-6" />

          <p className="font-[family-name:var(--font-kalam)] text-xl text-gray-700 dark:text-gray-300">
            Presented with infinite love and gratitude for a lifetime of sacrifices, unconditional love, and endless patience.
          </p>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent my-6" />
          <p className="font-[family-name:var(--font-kalam)] text-lg text-pink-600 dark:text-pink-300 font-bold">
            "Today, I want to make a special promise to you: I will work my absolute hardest and score 95%+ marks in my Class 10 exams to make you the proudest mother in the world!"
          </p>
        </div>
      </motion.div>
    </section>
  );
}
