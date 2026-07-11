"use client";

import { motion, Variants } from "framer-motion";
import { Camera, Phone, ArrowUpRight } from "lucide-react";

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

const footerHeadlineVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function PhilosophySection() {
  return (
    <div
      className="bg-black text-white selection:bg-yellow-400 selection:text-black overflow-hidden font-sans"
      style={{ fontFamily: "var(--font-manrope), sans-serif" }}
    >
      {/* ========================================================
          PHILOSOPHY SECTION
         ======================================================== */}
      <section className="relative px-6 py-28 md:px-12 lg:px-20 xl:py-40">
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
            bg-yellow-400/10
            blur-[100px]
            md:h-[650px]
            md:w-[650px]
            md:blur-[160px]
            pointer-events-none
          "
        />

        {/* Content Wrapper */}
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          {/* Tagline */}
          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="
              mb-8
              text-[11px]
              font-bold
              uppercase
              tracking-[8px]
              text-yellow-400
              md:text-xs
            "
          >
            Beyond visuals
          </motion.p>

          {/* Core Manifesto Display Headline */}
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={headlineVariant}
            className="text-[44px] font-semibold leading-[1.15] tracking-tight md:text-7xl lg:text-[95px]"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            <span className="block mb-2">We don’t create</span>
            <span className="block mb-4">content.</span>
            <motion.span
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="
                block
                italic
                text-yellow-400
                font-normal
                mt-6
                md:mt-8
              "
            >
              We create atmosphere.
            </motion.span>
          </motion.h2>

          {/* Explanatory Body Copy */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2 }}
            className="
              mt-24
              flex
              flex-col
              items-center
              justify-center
              gap-8
              max-w-2xl
              mx-auto
              px-4
            "
          >
            <p className="text-[16px] leading-8 text-white/70 md:text-lg font-light tracking-wide">
              Every frame is designed to feel cinematic, emotional and memorable — 
              from natural light portraits to premium brand films.
            </p>

            <p className="text-[16px] leading-8 text-white/40 md:text-lg font-light tracking-wide">
              Sugarcane is a creative space built for storytellers, creators and 
              brands who want visuals that feel timeless instead of trendy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ========================================================
          FOOTER SECTION
         ======================================================== */}
      <footer
        className="
          relative
          border-t
          border-white/10
          px-6
          pt-28
          pb-20
          md:px-12
          md:pt-36
          md:pb-16
        "
      >
        {/* Footer Glow Background */}
        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[300px]
            w-[300px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-yellow-400/5
            blur-[130px]
            md:h-[550px]
            md:w-[550px]
            pointer-events-none
          "
        />

        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
          
          {/* Studio Brand Label */}
          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="
              mb-6
              text-[10px]
              font-bold
              uppercase
              tracking-[8px]
              text-yellow-400
              md:text-[11px]
            "
          >
            Sugarcane Films & Studios
          </motion.p>

          {/* Action Statement Headline */}
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={footerHeadlineVariant}
            className="text-4xl font-medium leading-[1.25] tracking-tight max-w-sm sm:max-w-xl md:max-w-4xl md:text-6xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Let’s create your next{" "}
            <span className="italic text-yellow-400 whitespace-nowrap block sm:inline">
              cinematic story.
            </span>
          </motion.h2>

          {/* Studio Focus Subtext */}
          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.1 }}
            className="
              mx-auto
              mt-8
              max-w-[360px]
              text-[14px]
              leading-7
              text-white/60
              md:max-w-xl
              md:text-base
              tracking-wide
              font-light
            "
          >
            Portraits, reels, fashion films, podcasts and premium cinematic visuals 
            crafted with sweetness.
          </motion.p>

          {/* Interactive Button Grid */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2 }}
            className="
              mt-14
              flex
              flex-col
              sm:flex-row
              items-center
              justify-center
              gap-4
              w-full
              sm:w-auto
            "
          >
            {/* Instagram Link */}
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              href="https://www.instagram.com/sugarcane.studios/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex
                w-full
                sm:w-auto
                items-center
                justify-center
                gap-2
                rounded-full
                border
                border-white/10
                bg-white/5
                px-8
                py-4
                text-sm
                font-medium
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-yellow-400
                hover:bg-yellow-400
                hover:text-black
              "
            >
              <Camera size={16} />
              Instagram
            </motion.a>

            {/* Direct Telephone Link */}
            <motion.a
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="tel:9820904680"
              className="
                flex
                w-full
                sm:w-auto
                items-center
                justify-center
                gap-2
                rounded-full
                bg-yellow-400
                px-8
                py-4
                text-sm
                font-semibold
                text-black
                transition-all
                duration-300
                hover:bg-yellow-300
                hover:shadow-[0_0_30px_rgba(250,204,21,0.3)]
              "
            >
              <Phone size={16} />
              9820904680
            </motion.a>
          </motion.div>

          {/* Bottom Copyright & Fine Print Bar */}
          <div
            className="
              mt-28
              flex
              w-full
              flex-col
              sm:flex-row
              items-center
              justify-between
              gap-4
              border-t
              border-white/10
              pt-8
              text-center
            "
          >
            <p className="text-xs text-white/40 font-light">
              © 2026 Sugarcane Films & Studios. All rights reserved.
            </p>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="
                flex
                items-center
                gap-1.5
                text-xs
                font-medium
                text-yellow-400/90
                transition-colors
                duration-300
                hover:text-yellow-400
                cursor-default
              "
            >
              <span>Crafted with sweetness</span>
              <ArrowUpRight size={14} />
            </motion.div>
          </div>

        </div>
      </footer>
    </div>
  );
}