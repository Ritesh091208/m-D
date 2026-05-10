"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Heart, Star, Baby, GraduationCap, Coffee, Smile } from "lucide-react";

const memories = [
  {
    id: 1,
    date: "Childhood",
    title: "Holding my hand",
    description: "You guided my first steps and never let me fall.",
    icon: <Baby className="w-6 h-6 text-white" />,
    color: "bg-pink-400"
  },
  {
    id: 2,
    date: "School Days",
    title: "Always supporting me",
    description: "Late nights helping with homework and packing my favorite lunches.",
    icon: <GraduationCap className="w-6 h-6 text-white" />,
    color: "bg-lavender-400"
  },
  {
    id: 3,
    date: "Hard Times",
    title: "Caring when I was sick",
    description: "Your healing touch and warm soup were the best medicine.",
    icon: <Heart className="w-6 h-6 text-white" />,
    color: "bg-rose-400"
  },
  {
    id: 4,
    date: "Every Day",
    title: "The small moments",
    description: "Our morning teas, shared laughter, and your beautiful smile.",
    icon: <Coffee className="w-6 h-6 text-white" />,
    color: "bg-amber-400"
  },
  {
    id: 5,
    date: "Life Lessons",
    title: "My biggest motivation",
    description: "Teaching me to be kind, strong, and to never give up on my dreams.",
    icon: <Star className="w-6 h-6 text-white" />,
    color: "bg-purple-400"
  },
  {
    id: 6,
    date: "Forever",
    title: "Unconditional Love",
    description: "No matter what, I know you will always be there for me.",
    icon: <Smile className="w-6 h-6 text-white" />,
    color: "bg-red-400"
  }
];

export default function MemoryTimeline() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="w-full py-24 px-4 relative max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-playfair text-4xl md:text-6xl font-bold text-pink-600 dark:text-pink-300 mb-4">
          A Lifetime of Memories
        </h2>
        <p className="font-inter text-lg text-gray-600 dark:text-gray-400">
          Every moment with you is a treasure.
        </p>
      </div>

      <div ref={ref} className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-pink-200 dark:bg-pink-900/50 transform md:-translate-x-1/2 rounded-full" />

        <div className="space-y-12">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className={`relative flex flex-col md:flex-row items-center ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline dot */}
              <div className={`absolute left-4 md:left-1/2 w-12 h-12 rounded-full ${memory.color} border-4 border-white dark:border-gray-900 shadow-lg flex items-center justify-center transform -translate-x-1/2 z-10`}>
                {memory.icon}
              </div>

              <div className="w-full md:w-1/2 pl-16 md:pl-0">
                <div className={`md:w-5/6 ${index % 2 === 0 ? "md:ml-auto md:pl-12" : "md:pr-12"}`}>
                  <motion.div 
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="glass p-6 rounded-2xl relative overflow-hidden group"
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-150 transition-transform duration-500">
                      {memory.icon}
                    </div>
                    <span className="text-sm font-semibold text-pink-500 dark:text-pink-400 block mb-2">
                      {memory.date}
                    </span>
                    <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-gray-100">
                      {memory.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {memory.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
