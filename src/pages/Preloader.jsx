import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf } from "lucide-react";

const PremiumPreloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete?.();
          }, 800); // Slightly tightened for snappier premium performance
          return 100;
        }

        const step =
          prev > 80
            ? Math.floor(Math.random() * 2) + 1
            : Math.floor(Math.random() * 6) + 4;

        return Math.min(prev + step, 100);
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{
          y: "-100%",
          transition: {
            duration: 1.2,
            ease: [0.85, 0, 0.15, 1], // Custom ultra-smooth luxury curve
          },
        }}
        className="fixed inset-0 z-[9999] bg-[#FAF6F0] flex flex-col justify-between p-8 md:p-16 select-none"
      >
        {/* TOP BAR BRANDING */}
        <div className="flex justify-between items-center w-full">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.6, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#0f341d]"
          >
            Krishna Bhog
          </motion.span>
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.4, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="hidden sm:block text-[10px] uppercase tracking-[0.4em] text-[#0f341d]"
          >
            Estd. 2026 — Indore
          </motion.span>
        </div>

        {/* CENTER CENTRAL TYPOGRAPHY & ICON */}
        <div className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#e15a25]"
          >
            <Leaf className="w-8 h-8 animate-pulse duration-1000" />
          </motion.div>

          <div className="overflow-hidden py-2">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="text-4xl md:text-7xl font-light text-[#0f341d] leading-[1.15]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Crafted For <br />
              <span className="italic text-[#e15a25]">Conscious Living</span>
            </motion.h1>
          </div>
        </div>

        {/* BOTTOM METRICS & TRACK */}
        <div className="w-full max-w-[1200px] mx-auto space-y-6">
          <div className="flex justify-between items-end">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              className="text-[10px] uppercase tracking-[0.3em] text-[#0f341d] font-semibold"
            >
              Preparing Experience
            </motion.p>
            
            {/* REMOVED Framer Motion from this text block to fix the jitter/vibration bug */}
            <span className="text-5xl md:text-7xl font-extralight text-[#0f341d] tracking-tighter tabular-nums font-serif">
              {String(progress).padStart(3, "0")}
            </span>
          </div>

          {/* SOLID ARCHITECTURAL PROGRESS BAR */}
          <div className="w-full h-[1px] bg-[#0f341d]/10 relative">
            <motion.div
              className="absolute top-0 left-0 h-full bg-[#0f341d]"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeInOut" }}
            />
          </div>

          {/* EDITORIAL FOOTER OVERLAY */}
          <div className="flex justify-between items-center text-[9px] uppercase tracking-[0.3em] text-[#0f341d]/40 pt-2">
            <span>Luxury Culinary Studio</span>
            <span>Pure Hygiene Guaranteed</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PremiumPreloader;