"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, MailOpen, X } from "lucide-react";

const letters = [
  {
    id: 1,
    title: "From Me at Age 5",
    content: "Dear Mommy, thank you for making my favorite food and playing with me. I love you to the moon and back!",
    color: "bg-pink-200 text-pink-900"
  },
  {
    id: 2,
    title: "From Me at Age 10",
    content: "Mom, you are the best. Thank you for helping me with my homework and always cheering for me at school. You are my superhero.",
    color: "bg-blue-200 text-blue-900"
  },
  {
    id: 3,
    title: "From Me Today",
    content: "Mom, as I grew older, I realized all the sacrifices you made. You are my strength, my safe place, and my greatest blessing. \n\nToday, I want to make a special promise to you: I will work my absolute hardest and score 95%+ marks in my Class 10 exams to make you the proudest mother in the world! \n\nThank you for everything. I love you forever.",
    color: "bg-lavender-200 text-purple-900"
  }
];

export default function LettersThroughYears() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeLetter, setActiveLetter] = useState<number | null>(null);

  return (
    <section className="w-full py-24 px-4 max-w-6xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        ref={ref}
      >
        <h2 className="font-playfair text-4xl md:text-6xl font-bold text-pink-600 dark:text-pink-300 mb-4">
          Letters Through The Years 💌
        </h2>
        <p className="font-inter text-lg text-gray-600 dark:text-gray-400 mb-16">
          My feelings for you, from childhood to today.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          {letters.map((letter, index) => (
            <motion.div
              key={letter.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: index * 0.2 }}
              className="relative cursor-pointer group w-64 h-48"
              onClick={() => setActiveLetter(letter.id)}
            >
              {/* Envelope closed state */}
              <motion.div
                whileHover={{ y: -10, rotate: index % 2 === 0 ? 5 : -5 }}
                className="w-full h-full glass rounded-xl flex flex-col items-center justify-center p-6 shadow-xl border border-pink-200/50 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-pink-100/50 to-white/20" />
                <Mail className="w-16 h-16 text-pink-400 mb-4 relative z-10 group-hover:scale-110 transition-transform" />
                <h3 className="font-playfair font-bold text-xl text-gray-800 dark:text-gray-200 relative z-10">
                  {letter.title}
                </h3>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Letter Modal */}
      <AnimatePresence>
        {activeLetter !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setActiveLetter(null)}
          >
            <motion.div
              initial={{ scale: 0.8, rotateX: 90 }}
              animate={{ scale: 1, rotateX: 0 }}
              exit={{ scale: 0.8, rotateX: 90, opacity: 0 }}
              transition={{ type: "spring", damping: 15 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative max-w-lg w-full p-10 rounded-lg shadow-2xl ${
                letters.find((l) => l.id === activeLetter)?.color
              }`}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
              }}
            >
              <button
                onClick={() => setActiveLetter(null)}
                className="absolute top-4 right-4 p-2 bg-black/10 rounded-full hover:bg-black/20 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <MailOpen className="w-12 h-12 mb-6 opacity-80" />
              <h3 className="font-playfair text-2xl font-bold mb-6 border-b border-black/10 pb-4">
                {letters.find((l) => l.id === activeLetter)?.title}
              </h3>
              <p className="font-[family-name:var(--font-kalam)] text-2xl leading-relaxed whitespace-pre-wrap">
                {letters.find((l) => l.id === activeLetter)?.content}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
