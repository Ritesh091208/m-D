"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import MomIntro from "@/components/MomIntro";
import MemoryTimeline from "@/components/MemoryTimeline";
import EmotionalLetter from "@/components/EmotionalLetter";
import PhotoGallery from "@/components/PhotoGallery";
import Wishes from "@/components/Wishes";
import ReasonsWhy from "@/components/ReasonsWhy";
import SurpriseVideo from "@/components/SurpriseVideo";
import FinalCelebration from "@/components/FinalCelebration";
import ThreeBackground from "@/components/ThreeBackground";
import LettersThroughYears from "@/components/LettersThroughYears";
import AiMemoryGenerator from "@/components/AiMemoryGenerator";
import ThingsYouTaughtMe from "@/components/ThingsYouTaughtMe";
import Countdown from "@/components/Countdown";
import Trophy from "@/components/Trophy";
import ThankYouWall from "@/components/ThankYouWall";
import ChildhoodSlider from "@/components/ChildhoodSlider";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex flex-col items-center w-full min-h-screen">
      <ThreeBackground />
      <Hero />
      <MomIntro />
      <Countdown />
      <MemoryTimeline />
      <ThingsYouTaughtMe />
      <ChildhoodSlider />
      <ReasonsWhy />
      <LettersThroughYears />
      <AiMemoryGenerator />
      <EmotionalLetter />
      <ThankYouWall />
      <PhotoGallery />
      <SurpriseVideo />
      <Wishes />
      <Trophy />
      <FinalCelebration />
    </div>
  );
}
