"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic";

export default function WelcomeSection() {
  return (
    <section className="relative overflow-hidden bg-cream px-6 py-32 text-ink md:px-12 lg:px-24 md:py-40 selection:bg-gold selection:text-ink font-body">
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(58,92,42,0.06),transparent_60%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="text-left md:flex md:flex-col md:items-center md:text-center">

          {/* SMALL TEXT */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-8 text-[11px] uppercase tracking-[0.3em] text-gold-muted font-bold"
          >
            Welcome to Sugarcane Films & Studios
          </motion.p>

          {/* HEADING */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="max-w-3xl font-display text-5xl font-normal leading-[1.2] tracking-tight text-ink sm:text-6xl md:max-w-5xl lg:text-7xl"
          >
            Where Creativity{" "}
            <span className="block mt-4 md:hidden" />
            <br className="hidden md:block" />
            <span className="italic font-medium text-green-deep">Tastes</span>{" "}
            <span className="text-green-deep">Sweeter.</span>
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mt-12 md:mt-14 max-w-xl text-[15px] font-normal tracking-wide leading-loose text-ink/60 md:max-w-3xl md:text-base"
          >
            A cinematic photo + video studio in Mumbai (Wadala) for rentals, photography,
            videography &amp; editing  delivering complete production for brands, creators,
            portraits, reels, podcasts and commercial films.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-14 flex flex-wrap gap-5 md:justify-center text-xs tracking-widest uppercase font-bold"
          >
            {/* SEE OUR WORK → PORTFOLIO */}
            <Magnetic>
              <a
                href="/portfolio"
                className="flex items-center gap-3 rounded-full bg-gold px-9 py-4 text-ink shadow-soft transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_18px_34px_-10px_rgba(244,208,62,0.55)]"
              >
                See our work
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </a>
            </Magnetic>

            {/* BOOK SHOOT → WHATSAPP */}
            <Magnetic>
              <a
                href="https://wa.me/919820904680"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-full border-2 border-green-deep px-9 py-3.5 text-green-deep transition-all duration-300 hover:scale-[1.03] hover:bg-green-deep hover:text-cream hover:shadow-[0_18px_34px_-10px_rgba(58,92,42,0.45)]"
              >
                Book a shoot
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
