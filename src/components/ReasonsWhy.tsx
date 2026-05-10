"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Heart, Sun, Shield, Gift, Anchor, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const reasons = [
  { id: 1, title: "Her kindness", icon: <Heart className="w-8 h-8" /> },
  { id: 2, title: "Her sacrifices", icon: <Gift className="w-8 h-8" /> },
  { id: 3, title: "Her support", icon: <Anchor className="w-8 h-8" /> },
  { id: 4, title: "Her smile", icon: <Sun className="w-8 h-8" /> },
  { id: 5, title: "Her strength", icon: <Shield className="w-8 h-8" /> },
  { id: 6, title: "Her unconditional love", icon: <Sparkles className="w-8 h-8" /> },
];

function Counter({ end, suffix = "", inView }: { end: number, suffix?: string, inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [end, inView]);

  return <span className="font-bold text-4xl md:text-5xl text-pink-500">{count}{suffix}</span>;
}

export default function ReasonsWhy() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="w-full py-24 px-4 bg-white/30 dark:bg-black/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-pink-600 dark:text-pink-300 mb-4">
            A Million Reasons to Love You
          </h2>
          <div ref={ref} className="flex justify-center items-baseline gap-2 mt-8 mb-12">
            <Counter end={1000000} suffix="+" inView={inView} />
            <span className="text-xl text-gray-600 dark:text-gray-300 font-medium">reasons why you're the best</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: index * 0.1, duration: 0.5, type: "spring" }}
              whileHover={{ y: -10 }}
              className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-4 group hover:bg-pink-50 dark:hover:bg-pink-900/20 transition-colors"
            >
              <div className="p-4 rounded-full bg-pink-100 dark:bg-pink-900/50 text-pink-500 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                {reason.icon}
              </div>
              <h3 className="font-playfair text-xl font-bold text-gray-800 dark:text-gray-100">
                {reason.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
