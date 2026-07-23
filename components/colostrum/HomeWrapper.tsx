"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IntroExperience } from "./IntroExperience";

export function HomeWrapper({ children }: { children: React.ReactNode }) {
  const [videoFinished, setVideoFinished] = useState(false);

  // Lock body scroll while intro is playing
  useEffect(() => {
    if (!videoFinished) {
      document.body.style.overflow = "hidden";
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [videoFinished]);

  return (
    <>
      <AnimatePresence mode="wait">
        {!videoFinished && (
          <IntroExperience key="intro" onComplete={() => setVideoFinished(true)} />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ y: "100vh" }}
        animate={videoFinished ? { y: 0 } : { y: "100vh" }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        className="w-full bg-[var(--cp-bg)]"
      >
        {children}
      </motion.div>
    </>
  );
}
