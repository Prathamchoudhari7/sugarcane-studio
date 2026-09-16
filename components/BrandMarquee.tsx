"use client";

import { motion } from "framer-motion";

// Text wordmarks for now — swap to real logo image files whenever the
// client sends them (same infinite-strip pattern as MovingStrip).
const brands = [
  "RR Kabel",
  "Kissht Loans",
  "Seoul Ceuticals",
  "Finnovate",
  "Mango Films",
  "Hamleys",
  "Bornvita",
  "TVS",
  "Tat Restaurant",
  "BMC",
  "Isight Eye Care",
  "Life Shot Thane",
  "Waves India",
  "Aisensy",
];

export default function BrandMarquee() {
  return (
    <section className="overflow-hidden border-y border-gold-muted/15 bg-ink py-10 md:py-14">
      <p className="mb-8 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-gold-muted">
        Brands we&apos;ve worked with
      </p>

      <div className="relative overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex w-max whitespace-nowrap will-change-transform"
        >
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-10 pr-10 md:gap-16 md:pr-16">
              {brands.map((brand, index) => (
                <div key={index} className="flex items-center gap-10 md:gap-16">
                  <span className="font-display text-xl font-medium tracking-wide text-cream/50 md:text-3xl">
                    {brand}
                  </span>
                  <span className="text-gold text-xl md:text-3xl">•</span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
