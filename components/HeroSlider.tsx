"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  {
    image: "/images/hero1.jpg",
    titleMain: "The Green",
    titleItalic: "Room.",
    subtitle: "Great Ambience for Shoots • Set 01",
    start: "0% center",
    end: "100% center",
  },
  {
    image: "/images/hero2.jpg",
    titleMain: "Podcast Setup",
    titleItalic: "Wall.",
    subtitle: "Vintage Telephone • Set 02",
    start: "0% center",
    end: "100% center",
  },
  {
    image: "/images/hero3.jpg",
    titleMain: "Brown Aesthetic",
    titleItalic: "Wall.",
    subtitle: "SOFA AESTHETIC WALL • Set 03",
    start: "50% center",
    end: "50% center",
  },
  {
    image: "/images/hero4.jpg",
    titleMain: "Royal Frames",
    titleItalic: "Wall.",
    subtitle: "ROYAL FRAME WALL SETUP • Set 04",
    start: "50% center",
    end: "50% center",
  },
  {
    image: "/images/hero5.jpg",
    titleMain: "Green Creative",
    titleItalic: "Wall.",
    subtitle: "GREEN CREATIVE WALL • Set 05",
    start: "50% center",
    end: "50% center",
  },
  {
    image: "/images/hero6.jpg",
    titleMain: "Glam",
    titleItalic: "Atelier.",
    subtitle: "DEDICATED MAKEUP ROOM • Set 06",
    start: "50% center",
    end: "50% center",
  },
];

export default function HeroSlider() {
  return (
    <section 
      className="relative w-full overflow-hidden bg-black pt-[88px] selection:bg-yellow-400 selection:text-black font-sans"
      style={{ fontFamily: "var(--font-manrope), sans-serif" }}
    >
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        loop={true}
        speed={1600}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        className="w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            {({ isActive }) => (
              <div
                className="
                  relative
                  w-full
                  h-[82vh]
                  md:h-screen
                  overflow-hidden
                  bg-black
                "
              >
                {/* MAIN CINEMATIC IMAGE CONTAINER */}
                <motion.div
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 7, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  {/* BACKDROP PANNING MOTION */}
                  <motion.div
                    className="h-full w-full"
                    style={{
                      backgroundImage: `url(${slide.image})`,
                      backgroundSize: "cover",
                      backgroundRepeat: "no-repeat",
                    }}
                    initial={{
                      backgroundPosition: slide.start,
                      scale: 1,
                    }}
                    animate={{
                      backgroundPosition: slide.end,
                      scale: 1.06,
                    }}
                    transition={{
                      duration: 9,
                      ease: "easeInOut",
                      repeat: Infinity,
                      repeatType: "reverse",
                    }}
                  />
                </motion.div>

                {/* GRADIENT OVERLAYS */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-85" />
                <div className="absolute inset-0 bg-black/5 backdrop-blur-[0.5px]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.04),transparent_45%)] pointer-events-none" />

                {/* TYPOGRAPHY CONTENT CONTAINER */}
                <div
                  className="
                    absolute
                    bottom-28
                    left-0
                    z-10
                    w-full
                    px-8
                    md:px-16
                  "
                >
                  <div className="mx-auto max-w-5xl">
                    {/* Subtitle / Meta Tag line */}
                    <motion.p
                      key={`sub-${isActive}-${index}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 1 }}
                      className="
                        mb-6
                        text-[11px]
                        font-bold
                        uppercase
                        tracking-[0.3em]
                        text-yellow-400
                        md:text-xs
                      "
                    >
                      {slide.subtitle}
                    </motion.p>

                    {/* Title / Headline */}
                    <motion.h1
                      key={`title-${isActive}-${index}`}
                      initial={{ opacity: 0, y: 35 }}
                      animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="
                        max-w-3xl
                        text-5xl
                        sm:text-6xl
                        md:text-7xl
                        lg:text-[80px]
                        font-medium
                        leading-[1.15]
                        tracking-tight
                        text-neutral-100
                        drop-shadow-2xl
                      "
                      style={{ fontFamily: "var(--font-playfair), serif" }}
                    >
                      {slide.titleMain}
                      <span className="block mt-3" />
                      <span className="italic font-normal text-yellow-400">
                        {slide.titleItalic}
                      </span>
                    </motion.h1>
                  </div>
                </div>

              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}