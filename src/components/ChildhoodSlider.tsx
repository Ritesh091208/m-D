"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const images = [
  "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1550927312-32a5df1ab0b3?w=800&auto=format&fit=crop&q=60"
];

export default function ChildhoodSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full py-24 px-4 overflow-hidden bg-black/5 dark:bg-white/5">
      <div className="text-center mb-12">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-pink-600 dark:text-pink-300 mb-4">
          Nostalgic Moments 🧸
        </h2>
      </div>

      <div className="max-w-4xl mx-auto relative aspect-video rounded-xl overflow-hidden shadow-2xl border-8 border-white dark:border-gray-800">
        {/* Old film effect overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none mix-blend-overlay opacity-30" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
        
        <div className="absolute inset-0 flex transition-transform duration-1000 ease-in-out" style={{ transform: `translateX(-${index * 100}%)` }}>
          {images.map((src, i) => (
            <div key={i} className="min-w-full h-full relative sepia-[.3] contrast-125">
              <Image src={src} alt="Memory" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 1024px" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
