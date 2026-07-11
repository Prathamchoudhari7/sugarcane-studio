"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
// Importing premium fonts via next/font/google to keep styling consistent everywhere
import { Cormorant_Garamond, Inter } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const services = [
  {
    title: "Green Room",
    image: "/images/hero1.jpg",
  },
  {
    title: "Vintage Telephone Set",
    image: "/images/hero2.jpg",
  },
  {
    title: "Sofa Aesthetic Wall",
    image: "/images/hero3.jpg",
  },
  {
    title: "Royal Frame Wall",
    image: "/images/hero4.jpg",
  },
  {
    title: "Green Creative Wall",
    image: "/images/hero5.jpg",
  },
  {
    title: "Glam Atelier (Makeup Room)",
    image: "/images/hero6.jpg",
  },
];

export default function ServicesSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section
      className={`bg-black px-4 pt-6 pb-20 text-white md:px-12 lg:px-20 ${inter.className}`}
    >
      {/* SMALL TEXT */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-3 text-[10px] uppercase tracking-[5px] text-yellow-400 font-bold"
      >
        Our Sets
      </motion.p>

      {/* TITLE USING PREMIUM SERIF FONT & HIGHLIGHT COLOR */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className={`max-w-3xl text-3xl font-semibold leading-[1.15] md:text-6xl ${cormorant.className}`}
      >
        Cinematic studio spaces crafted for <span className="italic text-yellow-400 font-normal">storytelling</span>.
      </motion.h2>

      {/* GRID */}
      <div
        className="
          mt-8
          grid
          grid-cols-2
          gap-3
          md:grid-cols-2
          lg:grid-cols-3
          md:gap-5
        "
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: index * 0.08,
            }}
            whileHover={{ y: -5 }}
            onClick={() => setSelectedImage(service.image)}
            className="
              group
              relative
              h-[240px]
              md:h-[420px]
              cursor-pointer
              overflow-hidden
              rounded-[24px]
              border
              border-white/10
              bg-white/5
            "
          >
            {/* IMAGE CONTROLLER */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0 h-full w-full"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
                priority={index < 2}
              />
            </motion.div>

            {/* OVERLAY */}
            <div className="
              absolute inset-0
              bg-gradient-to-t
              from-black/95
              via-black/30
              to-transparent
            " />

            {/* TITLE - NOW CHANGED TO THE PREMIUM SERIF FONT */}
            <div className="absolute bottom-5 left-5 right-5 z-10">
              <h3 className={`
                text-lg
                font-medium
                tracking-wide
                text-neutral-100
                group-hover:text-yellow-400
                transition-colors
                duration-300
                md:text-3xl
                truncate
                ${cormorant.className}
              `}>
                {service.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* FULLSCREEN MODAL */}
      {selectedImage && (
        <div
          className="
            fixed inset-0 z-[999]
            flex items-center justify-center
            bg-black/95 backdrop-blur-xl
          "
        >
          {/* CLOSE BUTTON */}
          <button
            onClick={() => setSelectedImage(null)}
            className="
              absolute right-5 top-5
              rounded-full
              bg-white/10
              p-3
              text-white
              hover:bg-white/20
              transition-colors
              duration-200
            "
          >
            <X size={22} />
          </button>

          {/* IMAGE CONTAINER */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="
              relative
              h-[82vh]
              w-[94%]
              overflow-hidden
              rounded-3xl
            "
          >
            <Image
              src={selectedImage}
              alt="Studio Interior Frame"
              fill
              sizes="94vw"
              className="object-contain"
            />
          </motion.div>
        </div>
      )}
    </section>
  );
}