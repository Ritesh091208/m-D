"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import FloatingHearts from "./ui/FloatingHearts";

export default function Hero() {
  const scrollToNext = () => {
    const nextSection = document.getElementById("mom-intro");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <FloatingHearts count={30} />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10"
      >
        <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-glow gradient-text drop-shadow-xl">
          Happy Mother&apos;s Day Mom ❤️
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="font-inter text-lg md:text-2xl max-w-3xl mx-auto text-gray-800 dark:text-gray-200 mb-12"
        >
          Thank you for every sacrifice, every smile, every prayer, and every moment of love.
        </motion.p>
        
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(244, 63, 94, 0.5)" }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToNext}
          className="glass px-8 py-4 rounded-full text-xl font-medium text-pink-600 dark:text-pink-300 border border-pink-300 dark:border-pink-800 hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-all cursor-pointer flex items-center justify-center gap-2 mx-auto"
        >
          Open My Heart <ChevronDown className="animate-bounce mt-1" />
        </motion.button>
      </motion.div>
    </section>
  );
}
