"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function SurpriseVideo() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="w-full py-24 px-4 flex justify-center items-center">
      <div className="max-w-4xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-pink-600 dark:text-pink-300 mb-6">
            A Special Message For You Mom ❤️
          </h2>
          <p className="font-inter text-gray-600 dark:text-gray-400 mb-12">
            Just a little something to remind you how much you are loved.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative aspect-video rounded-3xl overflow-hidden glass shadow-2xl group"
        >
          {!isPlaying ? (
            <>
              <Image
                src="https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&auto=format&fit=crop&q=80"
                alt="Video Thumbnail"
                fill
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsPlaying(true)}
                  className="w-20 h-20 md:w-24 md:h-24 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-pink-500/80 transition-colors border-2 border-white/50"
                >
                  <Play className="w-10 h-10 ml-2" fill="currentColor" />
                </motion.button>
              </div>
            </>
          ) : (
            <div className="w-full h-full bg-black flex items-center justify-center">
              {/* Replace with actual video player or iframe */}
              <p className="text-white/70 font-inter">Video Placeholder - Add your real video here.</p>
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Surprise Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
