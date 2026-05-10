"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface FloatingHeartsProps {
  count?: number;
}

export default function FloatingHearts({ count = 20 }: FloatingHeartsProps) {
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number; duration: number; size: number }>>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 20,
      size: 10 + Math.random() * 30,
    }));
    setHearts(newHearts);
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ opacity: 0, y: "110vh", x: 0 }}
          animate={{ 
            opacity: [0, 0.6, 0], 
            y: "-10vh",
            x: Math.sin(heart.id) * 100
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute text-pink-300 dark:text-pink-700/50"
          style={{ 
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
