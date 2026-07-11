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
    <section
      className="
        overflow-hidden
        bg-black
        pt-2
        pb-10
        md:pt-4
        md:pb-16
      "
    >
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
          className="
            flex
            w-max
            whitespace-nowrap
            will-change-transform
          "
        >
          {/* REPEAT MULTIPLE TIMES FOR SEAMLESS INFINITE LOOP */}
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="
                flex
                items-center
                gap-6
                md:gap-10
                pr-6
                md:pr-10
              "
            >
              {items.map((item, index) => (
                <div
                  key={index}
                  className="
                    flex
                    items-center
                    gap-6
                    md:gap-10
                  "
                >
                  {/* Applied Premium Global Playfair Font token */}
                  <span
                    className="
                      text-[28px]
                      md:text-7xl
                      font-medium
                      tracking-wide
                      text-white/80
                    "
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                  >
                    {item}
                  </span>

                  <span
                    className="
                      text-yellow-400
                      text-[28px]
                      md:text-7xl
                    "
                  >
                    •
                  </span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}