"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState("photos");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedVideoCategory, setSelectedVideoCategory] = useState("All");

  // Full taxonomy per client's brief — categories with no photos yet show a
  // "coming soon" placeholder instead of disappearing, since these are on
  // the roadmap, not cut.
  const categories = [
    "All",
    "Model Shoot",
    "Maternity Shoot",
    "Podcast Shoot",
    "Product Shoot",
    "Food & Beverages Shoot",
    "Events Shoot",
    "Wedding & Engagement Shoot",
    "Corporate Shoots",
    "Real Estate Photos",
  ];

  const photos = [
    // previously "Couple Shoot" — remapped, no dedicated category in the new list
    { src: "/images/CoupleShoot1.jpeg", category: "Wedding & Engagement Shoot" },
    { src: "/images/CoupleShoot2.jpeg", category: "Wedding & Engagement Shoot" },
    { src: "/images/CoupleShoot3.jpeg", category: "Wedding & Engagement Shoot" },
    { src: "/images/CoupleShoot4.jpeg", category: "Wedding & Engagement Shoot" },
    { src: "/images/CoupleShoot5.jpeg", category: "Wedding & Engagement Shoot" },
    { src: "/images/CoupleShoot6.jpeg", category: "Wedding & Engagement Shoot" },

    { src: "/images/Food1.jpeg", category: "Food & Beverages Shoot" },
    { src: "/images/Food2.jpeg", category: "Food & Beverages Shoot" },

    { src: "/images/MaternityShoot1.jpeg", category: "Maternity Shoot" },
    { src: "/images/MaternityShoot2.jpeg", category: "Maternity Shoot" },
    { src: "/images/MaternityShoot3.jpeg", category: "Maternity Shoot" },

    { src: "/images/ModelShoot1.jpeg", category: "Model Shoot" },
    { src: "/images/ModelShoot2.jpeg", category: "Model Shoot" },
    { src: "/images/ModelShoot3.jpeg", category: "Model Shoot" },
    { src: "/images/ModelShoot4.jpeg", category: "Model Shoot" },
    { src: "/images/ModelShoot5.jpeg", category: "Model Shoot" },
    { src: "/images/ModelShoot6.jpeg", category: "Model Shoot" },

    { src: "/images/Podcast1.jpeg", category: "Podcast Shoot" },
    { src: "/images/Podcast2.jpeg", category: "Podcast Shoot" },
    { src: "/images/Podcast3.jpeg", category: "Podcast Shoot" },
    { src: "/images/Podcast4.jpeg", category: "Podcast Shoot" },

    { src: "/images/Product1.png", category: "Product Shoot" },
  ];

  // Best-guess category per video, inferred from its title — flag any of
  // these for correction, they weren't specified in the brief.
  const videos = [
    {
      title: "A-Z Money Magic Brand Reel",
      embedUrl: "https://www.youtube.com/embed/GaPwo9tfSnc",
      category: "Brand Videos",
    },
    {
      title: "Tool Kit Brand Video",
      embedUrl: "https://www.youtube.com/embed/8Sb3fAFbpkw",
      category: "Brand Videos",
    },
    {
      title: "Joy Brand Reel FT. Shrutik",
      embedUrl: "https://www.youtube.com/embed/XCs3g1sYb4A",
      category: "Brand Videos",
    },
    {
      title: "LAKME LIPSTICK brand reel",
      embedUrl: "https://www.youtube.com/embed/t7fyk_82fO0",
      category: "Brand Videos",
    },
    {
      title: "Bonito Designs Reel",
      embedUrl: "https://www.youtube.com/embed/AkDUfY4_TjM",
      category: "Brand Videos",
    },
    {
      title: "Diwali Hamper",
      embedUrl: "https://www.youtube.com/embed/MTXIwFe5GV4",
      category: "UGC Videos",
    },
    {
      title: "Sound Healing Event",
      embedUrl: "https://www.youtube.com/embed/10k7MugjfCo",
      category: "Event Videos",
    },
    {
      title: "Linda Lebheirr Fridge FT. Linda",
      embedUrl: "https://www.youtube.com/embed/SwXPPG4BlxY",
      category: "UGC Videos",
    },
    {
      title: "Tat Reel",
      embedUrl: "https://www.youtube.com/embed/8Zowsjrlcns",
      category: "Brand Videos",
    },
    {
      title: "DHARAVI VOTING VIDEO",
      embedUrl: "https://www.youtube.com/embed/pW_8-IFoceM",
      category: "Social Cause Event Videos",
    },
  ];

  const videoCategories = [
    "All",
    "P2C Videos",
    "Brand Videos",
    "UGC Videos",
    "Podcast",
    "Event Videos",
    "Food Videos",
    "Corporate Videos",
    "Doctor Informative Videos",
    "Social Cause Event Videos",
    "Real Estate Videos",
    "Wedding & Engagement",
    "Music Video",
  ];

  const filteredPhotos =
    selectedCategory === "All"
      ? photos
      : photos.filter((photo) => photo.category === selectedCategory);

  const filteredVideos =
    selectedVideoCategory === "All"
      ? videos
      : videos.filter((video) => video.category === selectedVideoCategory);

  return (
    <main className="min-h-screen bg-green-deep text-cream antialiased font-body">
      <div className="h-[90px]" />

      <section className="px-4 pb-32 md:px-10 lg:px-20 mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-4 text-[10px] uppercase tracking-[0.25em] text-gold-muted font-bold"
        >
          Sugarcane Portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="max-w-2xl font-display text-4xl font-bold tracking-tight leading-[1.1] md:text-6xl text-cream"
        >
          Crafted frames.
          <br />
          Cinematic stories.
          <br />
          <span className="italic font-medium text-gold">
            Sharp frames.
          </span>
        </motion.h1>

        {/* ================= TABS SELECTION ================= */}
        <div className="mt-12 flex items-center gap-10 border-b border-gold-muted/15 pb-4">
          <button
            onClick={() => setActiveTab("photos")}
            className={`relative text-lg font-semibold tracking-wide transition-all duration-300 ${
              activeTab === "photos" ? "text-gold" : "text-cream/50 hover:text-cream"
            }`}
          >
            Photos
            {activeTab === "photos" && (
              <div className="absolute -bottom-4 left-0 h-[2px] w-full bg-gold" />
            )}
          </button>

          <button
            onClick={() => setActiveTab("videos")}
            className={`relative text-lg font-semibold tracking-wide transition-all duration-300 ${
              activeTab === "videos" ? "text-gold" : "text-cream/50 hover:text-cream"
            }`}
          >
            Videos
            {activeTab === "videos" && (
              <div className="absolute -bottom-4 left-0 h-[2px] w-full bg-gold" />
            )}
          </button>
        </div>

        {/* ================= FILTER CATEGORIES ================= */}
        {activeTab === "photos" ? (
          <div className="mt-8 flex gap-3 overflow-x-auto no-scrollbar pb-2 mask-image">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`
                  rounded-full px-5 py-2.5 text-[10px] font-bold tracking-[0.15em] whitespace-nowrap uppercase transition-all duration-300 border
                  ${selectedCategory === category
                    ? "bg-gold border-gold text-ink"
                    : "bg-cream/[0.04] border-gold-muted/20 text-cream/60 hover:text-cream hover:border-gold-muted/40"
                  }
                `}
              >
                {category}
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-8 flex gap-3 overflow-x-auto no-scrollbar pb-2 mask-image">
            {videoCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedVideoCategory(category)}
                className={`
                  rounded-full px-5 py-2.5 text-[10px] font-bold tracking-[0.15em] whitespace-nowrap uppercase transition-all duration-300 border
                  ${selectedVideoCategory === category
                    ? "bg-gold border-gold text-ink"
                    : "bg-cream/[0.04] border-gold-muted/20 text-cream/60 hover:text-cream hover:border-gold-muted/40"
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
          key={activeTab === "photos" ? selectedCategory : selectedVideoCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-10"
        >
          {activeTab === "photos" && filteredPhotos.length === 0 && (
            <p className="py-20 text-center text-sm font-medium tracking-wide text-cream/55">
              New {selectedCategory} photos coming soon.
            </p>
          )}

          {activeTab === "videos" && filteredVideos.length === 0 && (
            <p className="py-20 text-center text-sm font-medium tracking-wide text-cream/55">
              New {selectedVideoCategory} coming soon.
            </p>
          )}

          {activeTab === "photos" ? (
            <div className="columns-2 gap-4 md:columns-3 md:gap-5">
              {filteredPhotos.map((photo, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.02, duration: 0.6 }}
                  className="mb-4 break-inside-avoid overflow-hidden rounded-md border border-gold-muted/15 bg-cream/[0.02] group"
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

                  <div className="p-3 md:p-4 bg-ink/60 backdrop-blur-sm border-t border-gold-muted/10">
                    <p className="text-[9px] md:text-[10px] uppercase tracking-[0.15em] font-bold text-gold truncate">
                      {photo.category}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            /* grid-cols-2 guarantees 2 items remain perfectly side-by-side on mobile viewports */
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-8">
              {filteredVideos.map((video, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.6 }}
                  className="overflow-hidden rounded-md border border-gold-muted/15 bg-cream/[0.02] group"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-ink-soft">
                    <iframe
                      src={video.embedUrl}
                      title={video.title}
                      className="absolute inset-0 h-full w-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                  <div className="p-3 md:p-5 bg-ink/70 border-t border-gold-muted/10">
                    <h3 className="text-[10px] md:text-sm font-semibold tracking-wide text-cream/85 uppercase group-hover:text-gold transition-colors duration-300 line-clamp-1 md:line-clamp-none">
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
