"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Sparkles } from "lucide-react";
import Image from "next/image";

const wishes = [
  { text: "You are my first teacher and forever hero ❤️", image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800&auto=format&fit=crop&q=60" },
  { text: "Your love is my greatest blessing.", image: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&auto=format&fit=crop&q=60" },
  { text: "Thank you for making life beautiful.", image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&auto=format&fit=crop&q=60" },
  { text: "I can never repay your sacrifices.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=60" },
  { text: "You are the heartbeat of our family.", image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&auto=format&fit=crop&q=60" },
  { text: "Every smile of mine begins with you.", image: "https://images.unsplash.com/photo-1550927312-32a5df1ab0b3?w=800&auto=format&fit=crop&q=60" }
];

export default function Wishes() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="w-full py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-playfair text-4xl md:text-6xl font-bold text-pink-600 dark:text-pink-300 mb-4">
          Wishes for You
        </h2>
        <p className="font-inter text-lg text-gray-600 dark:text-gray-400">
          A few words from my heart.
        </p>
      </div>

      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishes.map((wish, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 10px 30px -10px rgba(244, 63, 94, 0.4)",
              y: -5
            }}
            className="glass p-6 rounded-3xl relative overflow-hidden group flex flex-col items-center text-center h-full"
          >
            <div className="absolute -top-6 -right-6 text-pink-200 dark:text-pink-900/40 opacity-50 group-hover:animate-pulse z-0">
              <Sparkles className="w-24 h-24" />
            </div>
            
            <div className="w-full h-48 relative mb-6 rounded-2xl overflow-hidden shadow-inner z-10">
              <Image 
                src={wish.image} 
                alt="Beautiful Memory" 
                fill 
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            
            <p className="font-playfair text-xl md:text-2xl font-medium text-gray-800 dark:text-gray-100 z-10 flex-grow flex items-center">
              "{wish.text}"
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
