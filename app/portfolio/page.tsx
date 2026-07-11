"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
// Importing premium fonts via next/font/google to ensure clean performance loading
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

  const videos = [
    {
      title: "A-Z Money Magic Brand Reel",
      embedUrl: "https://www.youtube.com/embed/GaPwo9tfSnc",
    },
    {
      title: "Tool Kit Brand Video",
      embedUrl: "https://www.youtube.com/embed/8Sb3fAFbpkw",
    },
    {
      title: "Joy Brand Reel FT. Shrutik",
      embedUrl: "https://www.youtube.com/embed/XCs3g1sYb4A",
    },
    {
      title: "LAKME LIPSTICK brand reel",
      embedUrl: "https://www.youtube.com/embed/t7fyk_82fO0",
    },
    {
      title: "Bonito Designs Reel",
      embedUrl: "https://www.youtube.com/embed/AkDUfY4_TjM",
    },
    {
      title: "Diwali Hamper",
      embedUrl: "https://www.youtube.com/embed/MTXIwFe5GV4",
    },
    {
      title: "Sound Healing Event",
      embedUrl: "https://www.youtube.com/embed/10k7MugjfCo",
    },
    {
      title: "Linda Lebheirr Fridge FT. Linda",
      embedUrl: "https://www.youtube.com/embed/SwXPPG4BlxY",
    },
    {
      title: "Tat Reel",
      embedUrl: "https://www.youtube.com/embed/8Zowsjrlcns",
    },
    {
      title: "DHARAVI VOTING VIDEO",
      embedUrl: "https://www.youtube.com/embed/pW_8-IFoceM",
    }
  ];

  const filteredPhotos =
    selectedCategory === "All"
      ? photos
      : photos.filter((photo) => photo.category === selectedCategory);

  return (
    <main className={`min-h-screen bg-black text-white antialiased ${inter.className}`}>
      <div className="h-[90px]" />

      <section className="px-4 pb-32 md:px-10 lg:px-20 mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-4 text-[10px] uppercase tracking-[0.25em] text-yellow-400/80 font-bold"
        >
          Sugarcane Portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className={`max-w-2xl text-4xl font-bold tracking-tight leading-[1.1] md:text-6xl text-neutral-100 ${cormorant.className}`}
        >
          Crafted frames.
          <br />
          Cinematic stories.
          <br />
          <span className="italic font-normal text-yellow-400">
            Sharp frames.
          </span>
        </motion.h1>

        {/* ================= TABS SELECTION ================= */}
        <div className="mt-12 flex items-center gap-10 border-b border-neutral-900 pb-4">
          <button
            onClick={() => setActiveTab("photos")}
            className={`relative text-lg font-semibold tracking-wide transition-all duration-300 ${
              activeTab === "photos" ? "text-yellow-400" : "text-white/40 hover:text-white"
            }`}
          >
            Photos
            {activeTab === "photos" && (
              <div className="absolute -bottom-4 left-0 h-[2px] w-full bg-yellow-400" />
            )}
          </button>

          <button
            onClick={() => setActiveTab("videos")}
            className={`relative text-lg font-semibold tracking-wide transition-all duration-300 ${
              activeTab === "videos" ? "text-yellow-400" : "text-white/40 hover:text-white"
            }`}
          >
            Videos
            {activeTab === "videos" && (
              <div className="absolute -bottom-4 left-0 h-[2px] w-full bg-yellow-400" />
            )}
          </button>
        </div>

        {/* ================= FILTER CATEGORIES ================= */}
        {activeTab === "photos" && (
          <div className="mt-8 flex gap-3 overflow-x-auto no-scrollbar pb-2 mask-image">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`
                  rounded-full px-5 py-2.5 text-[10px] font-bold tracking-[0.15em] whitespace-nowrap uppercase transition-all duration-300 border
                  ${selectedCategory === category 
                    ? "bg-yellow-400 border-yellow-400 text-black" 
                    : "bg-neutral-950/40 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
                  }
                `}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* ================= GALLERY MATRIX / VIDEO DISPLAY ================= */}
        <motion.div
          key={activeTab === "photos" ? selectedCategory : "videos"}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-10"
        >
          {activeTab === "photos" ? (
            <div className="columns-2 gap-4 md:columns-3 md:gap-5">
              {filteredPhotos.map((photo, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.02, duration: 0.6 }}
                  className="mb-4 break-inside-avoid overflow-hidden rounded-[16px] md:rounded-[24px] border border-neutral-900 bg-neutral-950/50 group"
                >
                  <div className="overflow-hidden relative w-full h-full">
                    <Image
                      src={photo.src}
                      alt={photo.category}
                      width={800}
                      height={1200}
                      className="h-auto w-full object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="p-3 md:p-4 bg-black/40 backdrop-blur-sm border-t border-neutral-950">
                    <p className="text-[9px] md:text-[10px] uppercase tracking-[0.15em] font-bold text-yellow-400 truncate">
                      {photo.category}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            /* grid-cols-2 guarantees 2 items remain perfectly side-by-side on mobile viewports */
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-8">
              {videos.map((video, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.6 }}
                  className="overflow-hidden rounded-[16px] md:rounded-[24px] border border-neutral-900 bg-neutral-950/40 group"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
                    <iframe
                      src={video.embedUrl}
                      title={video.title}
                      className="absolute inset-0 h-full w-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                  <div className="p-3 md:p-5 bg-neutral-950/80 border-t border-neutral-900">
                    <h3 className="text-[10px] md:text-sm font-semibold tracking-wide text-neutral-200 uppercase group-hover:text-yellow-400 transition-colors duration-300 line-clamp-1 md:line-clamp-none">
                      {video.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </section>
    </main>
  );
}