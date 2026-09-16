"use client";

import { motion } from "framer-motion";

const items = [
  "BRAND FILMS",
  "PORTRAITS",
  "FASHION",
  "PODCASTS",
  "COMMERCIALS",
  "WEDDINGS",
  "REELS",
];

export default function MovingStrip() {
  return (
    <section className="relative overflow-hidden bg-green-deep py-8 md:py-12">
      {/* subtle depth so the band doesn't read as a flat color block */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/25 via-transparent to-ink/25 pointer-events-none" />

      <div className="relative overflow-hidden">
        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 55,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex w-max whitespace-nowrap will-change-transform font-display"
        >
          {/* REPEAT MULTIPLE TIMES FOR SEAMLESS INFINITE LOOP */}
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-6 md:gap-10 pr-6 md:pr-10">
              {items.map((item, index) => (
                <div key={index} className="flex items-center gap-6 md:gap-10">
                  <span className="text-[28px] md:text-7xl font-medium tracking-wide text-cream/85">
                    {item}
                  </span>
                  <span className="text-gold text-[28px] md:text-7xl">•</span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
