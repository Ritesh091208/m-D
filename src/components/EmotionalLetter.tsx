"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";

const letterText = `आई,

तुझ्या प्रेमाला आणि त्यागाला कोणतीच उपमा नाही.
तू माझ्या आयुष्यातील सर्वात मोठा आधार आहेस.

माझ्या प्रत्येक यशामागे तुझी मेहनत आहे.
आज मी जे काही आहे, ते फक्त तुझ्यामुळेच.

मी कदाचित नेहमी सांगू शकणार नाही,
पण तुझ्या निस्वार्थ प्रेमासाठी खूप खूप धन्यवाद.

माझे तुझ्यावर खूप प्रेम आहे! ❤️`;

export default function EmotionalLetter() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (inView) {
      const chars = Array.from(letterText);
      let i = 0;
      const typingInterval = setInterval(() => {
        if (i < chars.length) {
          setDisplayedText((prev) => prev + chars[i]);
          i++;
        } else {
          clearInterval(typingInterval);
        }
      }, 50); // Speed of typing

      return () => clearInterval(typingInterval);
    }
  }, [inView]);

  return (
    <section className="w-full py-24 px-4 flex justify-center items-center relative perspective-1000">
      <motion.div
        ref={ref}
        initial={{ rotateX: 20, opacity: 0, y: 50 }}
        animate={inView ? { rotateX: 0, opacity: 1, y: 0 } : { rotateX: 20, opacity: 0, y: 50 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative max-w-2xl w-full bg-[#fdfbf7] dark:bg-[#e6e2d8] p-8 md:p-14 rounded-sm shadow-2xl"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
        }}
      >
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-50">
          <div className="w-full h-px bg-blue-200 mt-16 mb-8" />
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className="w-full h-px bg-blue-100 mb-8" />
          ))}
        </div>

        <div className="relative z-10 font-[family-name:var(--font-kalam)] text-2xl md:text-3xl text-gray-800 leading-[2.5] md:leading-[2.5] whitespace-pre-wrap">
          {displayedText}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-1 h-8 bg-pink-500 ml-1 align-middle"
          />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={displayedText.length === letterText.length ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 2 }}
          className="mt-8 text-right font-[family-name:var(--font-kalam)] text-3xl text-pink-600"
        >
          - Ritesh
        </motion.div>
      </motion.div>
    </section>
  );
}
