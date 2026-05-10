import type { Metadata } from "next";
import { Playfair_Display, Inter, Great_Vibes, Kalam } from "next/font/google";
import "./globals.css";
import LoadingScreen from "@/components/LoadingScreen";
import MusicPlayer from "@/components/MusicPlayer";
import { ThemeProvider } from "@/components/ThemeProvider";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const greatVibes = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-great-vibes" });
const kalam = Kalam({ weight: ["400"], subsets: ["devanagari", "latin"], variable: "--font-kalam" });

export const metadata: Metadata = {
  title: "Happy Mother's Day ❤️",
  description: "A celebration of the most beautiful person in the world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} ${greatVibes.variable} ${kalam.variable} font-sans antialiased bg-pink-50 transition-colors duration-1000 dark:bg-[#1a0110]`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LoadingScreen />
          <MusicPlayer />
          <main className="relative z-10 w-full overflow-hidden">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
