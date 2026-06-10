"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState("photos");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Couple Shoot",
    "Food Shoot",
    "Maternity Shoot",
    "Model Shoot",
    "Podcast",
  ];

  const photos = [
    { src: "/images/CoupleShoot1.jpeg", category: "Couple Shoot" },
    { src: "/images/CoupleShoot2.jpeg", category: "Couple Shoot" },
    { src: "/images/CoupleShoot3.jpeg", category: "Couple Shoot" },
    { src: "/images/CoupleShoot4.jpeg", category: "Couple Shoot" },
    { src: "/images/CoupleShoot5.jpeg", category: "Couple Shoot" },
    { src: "/images/CoupleShoot6.jpeg", category: "Couple Shoot" },

    { src: "/images/Food1.jpeg", category: "Food Shoot" },
    { src: "/images/Food2.jpeg", category: "Food Shoot" },

    { src: "/images/MaternityShoot1.jpeg", category: "Maternity Shoot" },
    { src: "/images/MaternityShoot2.jpeg", category: "Maternity Shoot" },
    { src: "/images/MaternityShoot3.jpeg", category: "Maternity Shoot" },
    { src: "/images/MaternityShoot4.jpeg", category: "Maternity Shoot" },

    { src: "/images/ModelShoot1.jpeg", category: "Model Shoot" },
    { src: "/images/ModelShoot2.jpeg", category: "Model Shoot" },
    { src: "/images/ModelShoot3.jpeg", category: "Model Shoot" },
    { src: "/images/ModelShoot4.jpeg", category: "Model Shoot" },
    { src: "/images/ModelShoot5.jpeg", category: "Model Shoot" },
    { src: "/images/ModelShoot6.jpeg", category: "Model Shoot" },

    { src: "/images/Podcast1.jpeg", category: "Podcast" },
    { src: "/images/Podcast2.jpeg", category: "Podcast" },
    { src: "/images/Podcast3.jpeg", category: "Podcast" },
    { src: "/images/Podcast4.jpeg", category: "Podcast" },

  ];

  const filteredPhotos =
    selectedCategory === "All"
      ? photos
      : photos.filter(
          (photo) => photo.category === selectedCategory
        );

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="h-[90px]" />

      <section className="px-5 pb-28">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-4 text-[11px] uppercase tracking-[5px] text-yellow-400/70"
        >
          Sugarcane Portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="max-w-xl text-4xl font-semibold leading-tight md:text-6xl"
        >
          Crafted frames.
          <br />
          Cinematic stories.
        </motion.h1>

        <div className="mt-10 flex items-center gap-10 border-b border-white/10 pb-4">
          <button
            onClick={() => setActiveTab("photos")}
            className={`relative text-lg font-medium transition-all duration-300 ${
              activeTab === "photos"
                ? "text-yellow-400"
                : "text-white/40 hover:text-white"
            }`}
          >
            Photos

            {activeTab === "photos" && (
              <div className="absolute -bottom-4 left-0 h-[2px] w-full bg-yellow-400" />
            )}
          </button>

          <button
            onClick={() => setActiveTab("videos")}
            className={`relative text-lg font-medium transition-all duration-300 ${
              activeTab === "videos"
                ? "text-yellow-400"
                : "text-white/40 hover:text-white"
            }`}
          >
            Videos

            {activeTab === "videos" && (
              <div className="absolute -bottom-4 left-0 h-[2px] w-full bg-yellow-400" />
            )}
          </button>
        </div>

        {activeTab === "photos" && (
          <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-yellow-400 text-black"
                    : "border border-white/10 bg-white/5 text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-10"
        >
          {activeTab === "photos" ? (
            <div className="columns-2 gap-4 md:columns-3">
              {filteredPhotos.map((photo, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="mb-4 overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.02]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.category}
                    width={800}
                    height={1200}
                    className="h-auto w-full object-cover transition duration-500 hover:scale-105"
                  />

                  <div className="p-3">
                    <p className="text-xs uppercase tracking-[2px] text-yellow-400">
                      {photo.category}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[32px] border border-white/10 bg-white/[0.03] text-center">
              <div className="text-5xl">🎬</div>

              <h2 className="mt-6 text-2xl font-semibold">
                Videos Coming Soon
              </h2>

              <p className="mt-4 max-w-md text-white/50">
                Commercial films, podcasts, reels and cinematic productions
                will appear here.
              </p>
            </div>
          )}
        </motion.div>
      </section>
    </main>
  );
} 