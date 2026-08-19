"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function WelcomeSection() {
  return (
    <section
      className="relative overflow-hidden bg-black px-6 py-36 text-white md:px-12 lg:px-24 selection:bg-yellow-400 selection:text-black font-sans"
      style={{ fontFamily: "var(--font-manrope), sans-serif" }}
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.05),transparent_60%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="text-left md:flex md:flex-col md:items-center md:text-center">
          
          {/* SMALL TEXT */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-8 text-[11px] uppercase tracking-[0.3em] text-yellow-400 font-bold"
          >
            Welcome to Sugarcane Films & Studios
          </motion.p>

          {/* HEADING USING PREMIUM SERIF FONT */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="
              max-w-3xl
              text-5xl
              font-medium
              leading-[1.2]
              tracking-tight
              text-neutral-100
              sm:text-6xl
              md:max-w-5xl
              lg:text-7xl
            "
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Where Creativity{" "}
            <span className="block mt-4 md:hidden" />
            <br className="hidden md:block" />
            <span className="italic font-normal text-yellow-400">tastes</span>{" "}
            sweeter.
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="
              mt-12
              md:mt-14
              max-w-xl
              text-[15px]
              font-normal
              tracking-wider
              leading-loose
              text-neutral-400
              md:max-w-3xl
              md:text-base
            "
          >
            Stories in frame. Crafted with sweetness. We are a cinematic photo + video studio in mumbai,
            creating premium visuals for brands, portraits, reels and commercial films.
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
            <a
              href="/portfolio"
              className="
                flex
                items-center
                gap-3
                rounded-full
                bg-yellow-400
                px-9
                py-4
                text-black
                transition-transform
                duration-300
                hover:scale-[1.03]
              "
            >
              See our work
              <ArrowUpRight size={16} strokeWidth={2.5} />
            </a>

            {/* BOOK SHOOT → WHATSAPP */}
            <a
              href="https://wa.me/919820904680"
              target="_blank"
              rel="noopener noreferrer"
              className="
                rounded-full
                border
                border-white/10
                bg-white/[0.03]
                px-9
                py-4
                text-white
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-yellow-400/30
                hover:text-yellow-400
              "
            >
              Book a shoot
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}