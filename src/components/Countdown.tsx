"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export default function Countdown() {
  const [timeLived, setTimeLived] = useState({ years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // User's actual birth date
    const birthDate = new Date("2008-12-09T00:00:00").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = now - birthDate;

      // Approximate calculations
      const years = Math.floor(difference / (1000 * 60 * 60 * 24 * 365.25));
      const months = Math.floor((difference % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24 * 30.44));
      const days = Math.floor((difference % (1000 * 60 * 60 * 24 * 30.44)) / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLived({ years, months, days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: "Years", value: timeLived.years },
    { label: "Months", value: timeLived.months },
    { label: "Days", value: timeLived.days },
    { label: "Hours", value: timeLived.hours },
    { label: "Minutes", value: timeLived.minutes },
    { label: "Seconds", value: timeLived.seconds }
  ];

  return (
    <section className="w-full py-24 px-4 bg-gradient-to-b from-transparent to-pink-50/50 dark:to-pink-950/20">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-12 rounded-3xl border border-pink-200"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-pink-100 dark:bg-pink-900/50 rounded-full text-pink-500 animate-pulse">
              <Clock className="w-10 h-10" />
            </div>
          </div>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-pink-600 dark:text-pink-300 mb-8">
            You have loved me for... ⏳
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {timeBlocks.map((block, index) => (
              <motion.div
                key={block.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                className="bg-white/50 dark:bg-black/40 backdrop-blur-md py-6 px-2 rounded-2xl border border-pink-100 dark:border-pink-900/50 flex flex-col items-center"
              >
                <span className="font-inter font-black text-4xl md:text-5xl text-gray-800 dark:text-gray-100 tabular-nums">
                  {block.value.toString().padStart(2, '0')}
                </span>
                <span className="text-sm font-medium uppercase tracking-wider text-pink-500 mt-2">
                  {block.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
