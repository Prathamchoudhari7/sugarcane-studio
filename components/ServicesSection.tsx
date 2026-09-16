"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

const services = [
  {
    title: "Entrance",
    image: "/images/hero1.jpg",
  },
  {
    title: "White Pattern wall",
    image: "/images/hero2.jpg",
  },
  {
    title: "Wooden texture wall",
    image: "/images/hero3.jpg",
  },
  {
    title: "Curtains PURE WHITE CURTAIN",
    image: "/images/hero4.jpg",
  },
  {
    title: "CURTAIN OLIVE GREEN CURTAIN",
    image: "/images/hero5.jpg",
  },
  {
    title: "Glam Atelier (CURTAIN Artistic BROWN CURTAIN)",
    image: "/images/hero6.jpg",
  },
];

export default function ServicesSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="bg-cream px-4 pt-6 pb-24 text-ink md:px-12 lg:px-20 md:pb-32 font-body">
      {/* SMALL TEXT */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-3 text-[10px] uppercase tracking-[5px] text-gold-muted font-bold"
      >
        Our Sets
      </motion.p>

      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-3xl font-display text-3xl font-semibold leading-[1.15] text-ink md:text-6xl"
      >
        One studio.{" "}
        <span className="italic text-green-deep font-normal">Endless ways to tell your story.</span>.
      </motion.h2>

      {/* TAGLINE */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="mt-5 max-w-xl text-sm font-medium tracking-wide text-ink/55 md:text-base"
      >
    
      </motion.p>

      {/* GRID */}
      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-2 lg:grid-cols-3 md:gap-6">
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
            className="group relative h-[240px] md:h-[420px] cursor-pointer overflow-hidden rounded-md border border-cream-line bg-cream-deep shadow-card"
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
            <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/35 to-transparent" />

            {/* TITLE */}
            <div className="absolute bottom-5 left-5 right-5 z-10">
              <h3 className="font-display text-lg font-medium tracking-wide text-cream group-hover:text-gold transition-colors duration-300 md:text-3xl truncate">
                {service.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* FULLSCREEN MODAL */}
      {selectedImage && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-ink/95 backdrop-blur-xl">
          {/* CLOSE BUTTON */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-5 top-5 rounded-full bg-cream/10 p-3 text-cream hover:bg-cream/20 transition-colors duration-200"
          >
            <X size={22} />
          </button>

          {/* IMAGE CONTAINER */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="relative h-[82vh] w-[94%] overflow-hidden rounded-lg"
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
