"use client";

import {
  Camera,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import { motion } from "framer-motion";

export default function FooterSection() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        border-t
        border-white/10
        bg-black

        px-6

        pt-14
        pb-40

        md:px-12
        md:pt-20
        md:pb-24

        text-white
      "
    >

      {/* GLOW */}
      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[280px]
          w-[280px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-yellow-400/10
          blur-3xl
        "
      />

      {/* CONTENT */}
      <div
        className="
          relative
          z-10
          mx-auto
          flex
          max-w-5xl
          flex-col
          items-center
          text-center
        "
      >

        {/* SMALL TEXT */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            mb-4
            text-center
            text-[10px]
            uppercase
            tracking-[6px]
            text-yellow-400

            md:text-[11px]
          "
        >
          Sugarcane Studio
        </motion.p>

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="
            mx-auto
            max-w-[320px]

            text-center
            text-4xl
            font-semibold
            leading-tight

            md:max-w-4xl
            md:text-6xl
          "
        >
          Let’s create your next{" "}
          <span className="italic text-yellow-400">
            cinematic story.
          </span>
        </motion.h2>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="
            mx-auto
            mt-6
            max-w-[320px]

            text-center
            text-[14px]
            leading-7
            text-white/60

            md:max-w-2xl
            md:text-lg
          "
        >
          Portraits, reels, fashion films,
          podcasts and premium cinematic visuals
          crafted with sweetness.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="
            mt-10
            flex
            flex-wrap
            items-center
            justify-center
            gap-4
          "
        >

          {/* INSTAGRAM */}
          <a
            href="https://www.instagram.com/sugarcane.studios/"
            target="_blank"
            className="
              flex
              items-center
              gap-2
              rounded-full
              border
              border-white/10
              bg-white/5
              px-6
              py-4
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-yellow-400
              hover:bg-yellow-400
              hover:text-black
            "
          >
            <Camera size={18} />

            Instagram
          </a>

          {/* PHONE */}
          <a
            href="tel:9820904680"
            className="
              flex
              items-center
              gap-2
              rounded-full
              bg-yellow-400
              px-6
              py-4
              font-semibold
              text-black
              transition-all
              duration-300
              hover:scale-105
            "
          >
            <Phone size={18} />

            9820904680
          </a>

        </motion.div>

        {/* BOTTOM */}
        <div
          className="
            mt-14
            flex
            w-full
            flex-col
            items-center
            gap-3
            border-t
            border-white/10
            pt-8
            text-center
          "
        >

          <p className="text-sm text-white/40">
            © 2026 Sugarcane Studio
          </p>

          <div
            className="
              flex
              items-center
              gap-2
              text-sm
              text-yellow-400
            "
          >
            Crafted with sweetness

            <ArrowUpRight size={16} />
          </div>

        </div>

      </div>

    </footer>
  );
}