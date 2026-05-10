"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Heart, Star, Shield, Sun, CheckCircle, Smile } from "lucide-react";

const teachings = [
  { id: 1, title: "Respect", icon: <Star className="w-10 h-10" />, desc: "To treat everyone with kindness.", color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-900/30" },
  { id: 2, title: "Hard Work", icon: <Shield className="w-10 h-10" />, desc: "To never give up on my dreams.", color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30" },
  { id: 3, title: "Patience", icon: <CheckCircle className="w-10 h-10" />, desc: "Good things take time to grow.", color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/30" },
  { id: 4, title: "Love", icon: <Heart className="w-10 h-10" />, desc: "To love without expecting anything in return.", color: "text-pink-500", bg: "bg-pink-100 dark:bg-pink-900/30" },
  { id: 5, title: "Kindness", icon: <Smile className="w-10 h-10" />, desc: "To be the reason someone smiles today.", color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-900/30" },
  { id: 6, title: "Discipline", icon: <Sun className="w-10 h-10" />, desc: "Consistency is the key to success.", color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-900/30" }
];

export default function ThingsYouTaughtMe() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="w-full py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-playfair text-4xl md:text-6xl font-bold text-pink-600 dark:text-pink-300 mb-4">
          Things You Taught Me 🌸
        </h2>
        <p className="font-inter text-lg text-gray-600 dark:text-gray-400">
          The lessons that shaped who I am today.
        </p>
      </div>

      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachings.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className={`glass p-8 rounded-3xl relative overflow-hidden group flex flex-col items-center text-center`}
          >
            {/* Glowing Icon */}
            <div className={`p-6 rounded-full ${item.bg} ${item.color} mb-6 relative group-hover:scale-110 transition-transform duration-500`}>
              <div className={`absolute inset-0 rounded-full blur-xl opacity-50 ${item.bg} group-hover:opacity-100 transition-opacity`} />
              <div className="relative z-10">{item.icon}</div>
            </div>

            <h3 className="font-playfair text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
