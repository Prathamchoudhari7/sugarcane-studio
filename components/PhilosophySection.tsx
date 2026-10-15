"use client";

import { motion, Variants } from "framer-motion";
import { Camera, Phone, ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic";

// Framer Motion Variants
const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1.0] },
  },
};

const headlineVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
  },
};

// Manifesto + footer, merged into one short beat instead of two stacked
// sections that both wound up saying "sweet/stories/together" back to back.
export default function PhilosophySection() {
  return (
    <footer className="relative overflow-hidden bg-green-deep px-6 py-28 text-cream selection:bg-gold selection:text-ink font-body md:px-12 md:py-36">
      {/* Ambient Background Glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="
          absolute
          left-1/2
          top-1/2
          h-[350px]
          w-[350px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-gold/10
          blur-[100px]
          md:h-[600px]
          md:w-[600px]
          md:blur-[160px]
          pointer-events-none
        "
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.7, delay: 0.2 }}
        className="
          absolute
          right-0
          bottom-0
          h-[280px]
          w-[280px]
          translate-x-1/3
          translate-y-1/3
          rounded-full
          bg-ink/35
          blur-[110px]
          pointer-events-none
        "
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">

        {/* Tagline */}
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mb-6 text-[11px] font-bold uppercase tracking-[8px] text-gold-muted md:text-xs"
        >
          Beyond Visuals
        </motion.p>

        {/* Headline */}
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={headlineVariant}
          className="font-display text-4xl font-medium leading-[1.2] tracking-tight max-w-sm sm:max-w-xl md:max-w-4xl md:text-7xl"
        >
          Let’s Create Something{" "}
          <span className="italic text-gold whitespace-nowrap block sm:inline">
            Sweet Together.
          </span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-8 max-w-[360px] text-[14px] leading-7 tracking-wide text-cream/70 font-light md:max-w-xl md:text-base"
        >
          A cinematic studio and complete production space for brands, creators
          and storytellers.
        </motion.p>

        {/* Interactive Button Grid */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.2 }}
          className="mt-14 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          {/* Instagram Link */}
          <Magnetic className="w-full sm:w-auto">
            <motion.a
              whileTap={{ scale: 0.98 }}
              href="https://www.instagram.com/sugarcane.studios/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-gold-muted/30 bg-cream/5 px-8 py-4 text-sm font-medium backdrop-blur-xl transition-all duration-300 hover:border-gold hover:bg-gold hover:text-ink sm:w-auto"
            >
              <Camera size={16} />
              Instagram
            </motion.a>
          </Magnetic>

          {/* Direct Telephone Link */}
          <Magnetic className="w-full sm:w-auto">
            <motion.a
              whileTap={{ scale: 0.98 }}
              href="tel:9820904680"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-ink shadow-soft transition-all duration-300 hover:bg-gold-muted hover:text-cream sm:w-auto"
            >
              <Phone size={16} />
              9820904680
            </motion.a>
          </Magnetic>
        </motion.div>

        {/* Bottom Copyright & Fine Print Bar */}
        <div className="mt-24 flex w-full flex-col items-center justify-between gap-4 border-t border-gold-muted/15 pt-8 text-center sm:flex-row">
          <p className="text-xs text-cream/50 font-light">
            © 2026 Sugarcane Films & Studios. All rights reserved.
          </p>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-1.5 text-xs font-medium text-gold-muted transition-colors duration-300 hover:text-gold cursor-default"
          >
            <span>Crafted with sweetness</span>
            <ArrowUpRight size={14} />
          </motion.div>
        </div>

      </div>
    </footer>
  );
}
