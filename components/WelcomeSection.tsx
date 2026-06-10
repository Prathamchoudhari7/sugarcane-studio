"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function WelcomeSection() {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-black
        px-6
        py-20
        text-white
        md:px-12
        lg:px-20
      "
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
          absolute
          left-1/2
          top-1/2
          hidden
          h-[500px]
          w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-yellow-400/5
          blur-3xl
          md:block
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        <div className="text-left md:flex md:flex-col md:items-center md:text-center">

          {/* SMALL TEXT */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-5 text-[11px] uppercase tracking-[6px] text-yellow-400"
          >
            Welcome to Sugarcane
          </motion.p>

          {/* HEADING */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="
              max-w-md
              text-4xl
              font-semibold
              leading-tight
              md:max-w-5xl
              md:text-6xl
              lg:text-7xl
            "
          >
            A studio that{" "}
            <span className="italic text-yellow-400">tastes</span>{" "}
            like your favourite scene.
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="
              mt-6
              max-w-xl
              text-[15px]
              leading-7
              text-white/70
              md:max-w-2xl
              md:text-lg
              md:leading-8
            "
          >
            Stories in frame. Crafted with sweetness. We are a cinematic photo + video studio in Pune,
            creating premium visuals for brands, portraits, reels and commercial films.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4 md:justify-center"
          >

            {/* SEE OUR WORK → PORTFOLIO */}
            <a
              href="/portfolio"
              className="
                flex
                items-center
                gap-2
                rounded-full
                bg-yellow-400
                px-6
                py-4
                text-black
                font-semibold
                transition-all
                duration-300
                hover:scale-105
                hover:shadow-[0_0_40px_rgba(250,204,21,0.4)]
              "
            >
              See our work
              <ArrowUpRight size={18} />
            </a>

            {/* BOOK SHOOT → WHATSAPP */}
            <a
              href="https://wa.me/919820904680"
              target="_blank"
              rel="noopener noreferrer"
              className="
                rounded-full
                border
                border-yellow-400/20
                bg-white/5
                px-6
                py-4
                text-white
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-yellow-400
                hover:bg-yellow-400
                hover:text-black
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