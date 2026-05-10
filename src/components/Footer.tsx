"use client";

import { useTheme } from "next-themes";
import { Moon, Sun, Heart } from "lucide-react";
import { useEffect, useState } from "react";

export default function Footer() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <footer className="w-full py-8 border-t border-pink-200 dark:border-pink-900 bg-white/50 dark:bg-black/50 backdrop-blur-sm relative z-20">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-inter text-gray-600 dark:text-gray-400 flex items-center gap-2">
          Made with <Heart className="w-4 h-4 text-pink-500 fill-current animate-pulse" /> by Ritesh
        </p>
        
        {mounted && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full glass hover:bg-pink-100 dark:hover:bg-pink-900/50 transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-gray-700" />
            )}
          </button>
        )}
      </div>
    </footer>
  );
}
