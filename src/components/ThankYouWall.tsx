"use client";

import { motion } from "framer-motion";

const notes = [
  { text: "Thank you for the warm hugs! 🤗", color: "bg-yellow-200", rotation: -5, x: -20, y: 10 },
  { text: "For the best food in the world 🥘", color: "bg-pink-200", rotation: 3, x: 20, y: -10 },
  { text: "For believing in me 🌟", color: "bg-blue-200", rotation: -2, x: 0, y: 20 },
  { text: "For your endless patience 🧘‍♀️", color: "bg-green-200", rotation: 6, x: -30, y: -20 },
  { text: "You are my hero 🦸‍♀️", color: "bg-purple-200", rotation: -4, x: 30, y: 30 },
  { text: "I love your smile 😊", color: "bg-orange-200", rotation: 2, x: 10, y: -30 }
];

export default function ThankYouWall() {
  return (
    <section className="w-full py-24 px-4 max-w-6xl mx-auto overflow-hidden">
      <div className="text-center mb-16">
        <h2 className="font-playfair text-4xl md:text-6xl font-bold text-pink-600 dark:text-pink-300 mb-4">
          The Thank You Wall 📝
        </h2>
        <p className="font-inter text-lg text-gray-600 dark:text-gray-400">
          Tiny notes of endless gratitude.
        </p>
      </div>

      <div className="relative w-full min-h-[500px] bg-[url('https://www.transparenttextures.com/patterns/cork-board.png')] bg-[#c59c71] rounded-3xl p-8 shadow-inner border-8 border-[#8b5a2b] flex flex-wrap justify-center items-center gap-6">
        {notes.map((note, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, type: "spring" }}
            drag
            dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
            whileHover={{ scale: 1.1, zIndex: 10 }}
            whileDrag={{ scale: 1.1, zIndex: 10, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
            className={`w-48 h-48 ${note.color} p-4 shadow-md flex items-center justify-center text-center cursor-grab active:cursor-grabbing relative`}
            style={{ 
              rotate: note.rotation,
              x: note.x,
              y: note.y
            }}
          >
            {/* Pin */}
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-red-500 shadow-[0_2px_2px_rgba(0,0,0,0.3)]">
              <div className="absolute top-0.5 left-0.5 w-1 h-1 rounded-full bg-white/50" />
            </div>
            <p className="font-[family-name:var(--font-kalam)] text-xl text-gray-800 font-bold leading-snug">
              {note.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
