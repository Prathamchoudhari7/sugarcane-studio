"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  {
    image: "/images/hero1.jpg",
    title: "The Green Room",
    subtitle: "Great Ambience for Shoots • Set 01",

    // LEFT ➜ RIGHT
    start: "0% center",
    end: "100% center",
  },

  {
    image: "/images/hero2.jpg",
    title: "The Mustard Lounge",
    subtitle: "Vintage Telephone • Set 02",

    // LEFT ➜ RIGHT
    start: "0% center",
    end: "100% center",
  },

  {
    image: "/images/hero3.jpg",
    title: "SOFA STUDIO",
    subtitle: "SOFA ASTHETIC WALL • Set 03",

    // CENTER
    start: "50% center",
    end: "50% center",
  },

  {
    image: "/images/hero4.jpg",
    title: "ROYAL FRAMES",
    subtitle: "ROYAL FRAME WALL SETUP • Set 04",

    // CENTER
    start: "50% center",
    end: "50% center",
  },

  {
    image: "/images/hero5.jpg",
    title: "GREEN CREATIVE",
    subtitle: "GREEN CREATIVE WALL • Set 05",

    // CENTER
    start: "50% center",
    end: "50% center",
  },

  {
    image: "/images/hero6.jpg",
    title: "GLAM ATELIER",
    subtitle: "DEDICATED MAKEUP ROOM • Set 06",

    // CENTER
    start: "50% center",
    end: "50% center",
  },
];

export default function HeroSlider() {
  return (
    <section className="relative w-full overflow-hidden bg-black pt-[72px]">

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

            <div
              className="
                relative
                w-full
                h-[78vh]
                md:h-screen
                overflow-hidden
                bg-black
              "
            >

              {/* MAIN CINEMATIC IMAGE */}
              <motion.div
                initial={{
                  scale: 1.12,
                }}
                animate={{
                  scale: 1,
                }}
                transition={{
                  duration: 7,
                  ease: "easeOut",
                }}
                className="absolute inset-0"
              >

                {/* LEFT ➜ RIGHT MOTION */}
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

              {/* SOFT OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

              {/* LIGHT CINEMA GLOW */}
              <div className="absolute inset-0 bg-black/5 backdrop-blur-[0.5px]" />

              {/* CONTENT */}
              <div
                className="
                  absolute
                  bottom-24
                  left-0
                  z-10
                  w-full
                  px-6
                "
              >

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 1,
                  }}
                  className="
                    mb-3
                    text-xs
                    uppercase
                    tracking-[4px]
                    text-yellow-400
                  "
                >
                  {slide.subtitle}
                </motion.p>

                <motion.h1
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.2,
                  }}
                  className="
                    max-w-[290px]
                    text-4xl
                    md:text-6xl
                    font-bold
                    leading-tight
                    text-white
                    drop-shadow-xl
                  "
                >
                  {slide.title}
                </motion.h1>

              </div>

            </div>

          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}