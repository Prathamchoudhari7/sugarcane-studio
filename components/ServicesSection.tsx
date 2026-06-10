"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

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
      className="
        bg-black
        px-4
        pt-6
        pb-20
        text-white
        md:px-12
        lg:px-20
      "
    >

      {/* SMALL TEXT */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="
          mb-3
          text-[10px]
          uppercase
          tracking-[5px]
          text-yellow-400
        "
      >
        Our Sets
      </motion.p>

      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="
          max-w-3xl
          text-3xl
          font-semibold
          leading-tight
          md:text-6xl
        "
      >
        Cinematic studio spaces crafted for storytelling.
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

            {/* IMAGE */}
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
            </motion.div>

            {/* OVERLAY */}
            <div className="
              absolute inset-0
              bg-gradient-to-t
              from-black
              via-black/10
              to-transparent
            " />

            {/* TITLE */}
            <div className="absolute bottom-4 left-4 z-10">
              <h3 className="
                text-sm
                font-medium
                md:text-2xl
                md:font-semibold
              ">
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
            "
          >
            <X size={22} />
          </button>

          {/* IMAGE */}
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
              alt="Studio Image"
              fill
              className="object-contain"
            />
          </motion.div>

        </div>
      )}

    </section>
  );
}