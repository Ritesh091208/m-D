"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCcw } from "lucide-react";

const memories = [
  { emoji: "😂", type: "Funny", text: "When I tried to cook for you the first time and burnt the toast, but you ate it anyway and said it was crunchy." },
  { emoji: "🥺", type: "Emotional", text: "When you stayed awake all night holding my hand when I was sick." },
  { emoji: "🧸", type: "Childhood", text: "When you surprised me with that toy I had been asking for months." },
  { emoji: "👨‍👩‍👦", type: "Family", text: "Our family trips where you made sure everyone was happy, putting yourself last." },
  { emoji: "🌟", type: "Inspiration", text: "When I failed and wanted to give up, but you told me you believed in me." }
];

export default function AiMemoryGenerator() {
  const [activeMemory, setActiveMemory] = useState<typeof memories[0] | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateMemory = () => {
    setIsGenerating(true);
    setActiveMemory(null);
    
    setTimeout(() => {
      const random = memories[Math.floor(Math.random() * memories.length)];
      setActiveMemory(random);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <section className="w-full py-24 px-4 flex flex-col items-center justify-center">
      <div className="text-center mb-12">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-pink-600 dark:text-pink-300 mb-4 flex items-center justify-center gap-3">
          Memory Generator <Sparkles className="text-yellow-400" />
        </h2>
        <p className="font-inter text-gray-600 dark:text-gray-400">
          Click the button to recall a random beautiful moment we share.
        </p>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={generateMemory}
        disabled={isGenerating}
        className="glass px-8 py-4 rounded-full text-xl font-medium text-pink-600 dark:text-pink-300 border-2 border-pink-300 flex items-center gap-3 hover:bg-pink-100 dark:hover:bg-pink-900/40 transition-all disabled:opacity-50 relative z-20 cursor-pointer"
      >
        <RefreshCcw className={`w-6 h-6 ${isGenerating ? 'animate-spin' : ''}`} />
        {isGenerating ? "Finding a memory..." : "Reveal a Memory"}
      </motion.button>

      <div className="mt-12 h-64 w-full max-w-2xl flex items-center justify-center relative z-10">
        <AnimatePresence mode="wait">
          {activeMemory && !isGenerating && (
            <motion.div
              key={activeMemory.text + Date.now()}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              transition={{ type: "spring", bounce: 0.4 }}
              className="glass w-full p-8 rounded-3xl border border-pink-200/50 shadow-2xl relative overflow-hidden text-center"
            >
              <div className="absolute top-0 right-0 p-6 text-6xl opacity-20 transform rotate-12">
                {activeMemory.emoji}
              </div>
              <span className="inline-block px-4 py-1 rounded-full bg-pink-100 dark:bg-pink-900/50 text-pink-600 dark:text-pink-300 text-sm font-bold mb-6 tracking-wider uppercase">
                {activeMemory.type} Moment
              </span>
              <p className="font-playfair text-2xl md:text-3xl text-gray-800 dark:text-gray-200 leading-relaxed relative z-10">
                "{activeMemory.text}"
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
