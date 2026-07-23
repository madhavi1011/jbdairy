"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export function IntroExperience({ onComplete }: { onComplete?: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Attempt to play the video programmatically just in case autoPlay is restricted
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.error("Auto-play was prevented:", error);
        // If autoplay fails, we might want to just complete it immediately so the user isn't stuck
        if (onComplete) onComplete();
      });
    }
  }, [onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100vh" }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[999] bg-black flex items-center justify-center overflow-hidden"
    >
      <video
        ref={videoRef}
        src="/loadvid.mp4"
        autoPlay
        muted
        playsInline
        onEnded={onComplete}
        className="w-full h-full object-cover"
      />
    </motion.div>
  );
}
