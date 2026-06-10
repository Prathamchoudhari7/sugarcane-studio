"use client";

import { motion } from "framer-motion";

export default function PhilosophySection() {
  return (
    <section
      className="
        relative
        overflow-hidden

        bg-black

        px-6
        py-28

        text-white

        md:px-12
        lg:px-20 
      "
    >

      {/* BACKGROUND LIGHT */}
      <div
        className="
          absolute
          left-1/2
          top-1/2

          h-[500px]
          w-[500px]

          -translate-x-1/2
          -translate-y-1/2

          rounded-full

          bg-yellow-400/10

          blur-[140px]
        "
      />

      {/* CONTENT */}
      <div
        className="
          relative
          z-10

          mx-auto
          max-w-6xl
        "
      >

        {/* SMALL TEXT */}
        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            mb-6

            text-[10px]
            uppercase

            tracking-[6px]

            text-yellow-400
          "
        >
          Beyond visuals
        </motion.p>

        {/* BIG TEXT */}
        <motion.h2
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="
            text-[42px]
            font-semibold
            leading-[1.05]

            md:text-7xl
            lg:text-[95px]
          "
        >
          We don’t create
          <br />

          content.

          <span
            className="
              block
              italic
              text-yellow-400
            "
          >
            We create atmosphere.
          </span>
        </motion.h2>

        {/* DESCRIPTION */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
          className="
            mt-12

            grid
            gap-8

            md:grid-cols-2
          "
        >

          <p
            className="
              text-[15px]
              leading-8

              text-white/60

              md:text-lg
            "
          >
            Every frame is designed to feel cinematic,
            emotional and memorable — from natural
            light portraits to premium brand films.
          </p>

          <p
            className="
              text-[15px]
              leading-8

              text-white/40

              md:text-lg
            "
          >
            Sugarcane is a creative space built for
            storytellers, creators and brands who
            want visuals that feel timeless instead
            of trendy.
          </p>

        </motion.div>

      </div>

    </section>
  );
}