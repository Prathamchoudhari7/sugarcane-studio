"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

const curtains = [
  { name: "Pure White Curtain", color: "#FAF8F3" },
  { name: "Olive Green Curtain", color: "#6B6B38" },
  { name: "Artistic Brown Curtain", color: "#6B4A2E" },
];

const backdrops = [
  { name: "Red", color: "#9B2C2C" },
  { name: "White", color: "#FAF8F3" },
  { name: "Beige", color: "#E4D4B8" },
];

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
    title: "Royal Frame wall",
    image: "/images/hero4.jpg",
  },
  {
    title: "Green Creative Corner",
    image: "/images/hero5.jpg",
  },
  {
    title: "Makeup Room",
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
        className="max-w-6xl font-display text-3xl font-semibold leading-[1.15] text-ink md:text-6xl"
      >
        <span className="block text-green-deep">One Studio.</span>
        <span className="italic text-ink font-normal md:whitespace-nowrap">Endless Ways To Tell Your Story.</span>
      </motion.h2>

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

      {/* CURTAINS & BACKDROPS AVAILABLE */}
      <div className="mt-16 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-2 md:gap-8">
        {/* CURTAINS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-md border border-cream-line bg-cream-deep p-6 shadow-card md:p-8"
        >
          <h3 className="font-display text-xl font-semibold text-green-deep md:text-2xl">
            Curtains Available
          </h3>
          <ul className="mt-5 space-y-4">
            {curtains.map((item) => (
              <li key={item.name} className="flex items-center gap-3">
                <span
                  className="h-5 w-5 shrink-0 rounded-full border border-ink/15 shadow-sm"
                  style={{ backgroundColor: item.color }}
                  aria-hidden
                />
                <span className="text-sm font-medium text-ink md:text-base">{item.name}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* BACKDROPS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="rounded-md border border-cream-line bg-cream-deep p-6 shadow-card md:p-8"
        >
          <h3 className="font-display text-xl font-semibold text-green-deep md:text-2xl">
            Backdrops Available
          </h3>
          <ul className="mt-5 space-y-4">
            {backdrops.map((item) => (
              <li key={item.name} className="flex items-center gap-3">
                <span
                  className="h-5 w-5 shrink-0 rounded-full border border-ink/15 shadow-sm"
                  style={{ backgroundColor: item.color }}
                  aria-hidden
                />
                <span className="text-sm font-medium text-ink md:text-base">{item.name}</span>
              </li>
            ))}
          </ul>
        </motion.div>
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
