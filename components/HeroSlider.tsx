"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";

import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  {
    image: "/images/hero1.jpg",
    titleMain: "Entrance",
    titleItalic: "",
    subtitle: "Where Every Story Begins • Set 01",
    start: "0% center",
    end: "100% center",
  },
  {
    image: "/images/hero2.jpg",
    titleMain: "White Pattern",
    titleItalic: "Wall.",
    subtitle: "Soft Pattern Backdrop • Set 02",
    start: "0% center",
    end: "100% center",
  },
  {
    image: "/images/hero3.jpg",
    titleMain: "Wooden texture",
    titleItalic: "Wall.",
    subtitle: "Wooden texture wall • Set 03",
    start: "50% center",
    end: "50% center",
  },
  {
    image: "/images/hero4.jpg",
    titleMain: "Curtains PURE WHITE",
    titleItalic: "CURTAIN.",
    subtitle: "Pure White Curtain Setup • Set 04",
    start: "50% center",
    end: "50% center",
  },
  {
    image: "/images/hero5.jpg",
    titleMain: "CURTAIN OLIVE GREEN",
    titleItalic: "CURTAIN.",
    subtitle: "Olive Green Curtain Setup • Set 05",
    start: "50% center",
    end: "50% center",
  },
  {
    image: "/images/hero6.jpg",
    titleMain: "CURTAIN Artistic BROWN",
    titleItalic: "CURTAIN.",
    subtitle: "Artistic Brown Curtain Setup • Set 06",
    start: "50% center",
    end: "50% center",
  },
];

// Fine film-grain texture, tiled as a background-image — keeps the stage
// from ever reading as a flat color block.
const GRAIN_URL =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='matrix' values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>";

export default function HeroSlider() {
  const sectionRef = useRef<HTMLElement>(null);

  // The whole stage fades and settles slightly as it scrolls out of view,
  // handing off to Welcome underneath.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  // Cursor-reactive parallax drift (desktop only — no pointermove on touch).
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const panX = useSpring(useTransform(mvX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 50,
    damping: 22,
  });
  const panY = useSpring(useTransform(mvY, [-0.5, 0.5], [-10, 10]), {
    stiffness: 50,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mvX.set((e.clientX - rect.left) / rect.width - 0.5);
    mvY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      style={{ opacity: heroOpacity, scale: heroScale }}
      className="relative w-full overflow-hidden bg-ink pt-[84px] selection:bg-gold selection:text-ink font-body"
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
        {slides.map((slide, index) => {
          const words = slide.titleMain.split(" ");

          return (
            <SwiperSlide key={index}>
              {({ isActive }) => (
                <div className="relative h-[86vh] w-full overflow-hidden bg-ink md:h-screen">

                  {/* PARALLAX IMAGE LAYER */}
                  <motion.div style={{ x: panX, y: panY }} className="absolute inset-[-5%]">
                    <motion.div
                      initial={{ scale: 1.14 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 7, ease: "easeOut" }}
                      className="h-full w-full"
                    >
                      <motion.div
                        className="h-full w-full"
                        style={{
                          backgroundImage: `url(${slide.image})`,
                          backgroundSize: "cover",
                          backgroundRepeat: "no-repeat",
                        }}
                        initial={{ backgroundPosition: slide.start, scale: 1 }}
                        animate={{ backgroundPosition: slide.end, scale: 1.06 }}
                        transition={{
                          duration: 9,
                          ease: "easeInOut",
                          repeat: Infinity,
                          repeatType: "reverse",
                        }}
                      />
                    </motion.div>
                  </motion.div>

                  {/* GRADIENT MESH */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent opacity-90" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(244,208,62,0.12),transparent_45%)] pointer-events-none" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_100%,rgba(82,122,61,0.4),transparent_55%)] pointer-events-none" />

                  {/* GRAIN */}
                  <div
                    className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
                    style={{ backgroundImage: `url("${GRAIN_URL}")` }}
                  />

                  {/* TYPOGRAPHY */}
                  <div className="absolute bottom-28 left-0 z-10 w-full px-8 md:px-16">
                    <div className="mx-auto max-w-5xl">
                      <motion.p
                        key={`sub-${isActive}-${index}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ duration: 1 }}
                        className="mb-6 text-[11px] font-bold uppercase tracking-[0.3em] text-gold md:text-xs"
                      >
                        {slide.subtitle}
                      </motion.p>

                      <h1 className="max-w-3xl font-display text-5xl font-normal leading-[1.15] tracking-tight text-cream drop-shadow-2xl sm:text-6xl md:text-7xl lg:text-[80px]">
                        {words.map((word, wi) => (
                          <motion.span
                            key={`${index}-${wi}-${isActive}`}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                            transition={{
                              duration: 0.8,
                              delay: 0.15 + wi * 0.08,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="mr-4 inline-block"
                          >
                            {word}
                          </motion.span>
                        ))}
                        <span className="block mt-3" />
                        <motion.span
                          initial={{ opacity: 0, y: 30 }}
                          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                          transition={{
                            duration: 0.8,
                            delay: 0.15 + words.length * 0.08,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="inline-block italic font-medium text-gold"
                        >
                          {slide.titleItalic}
                        </motion.span>
                      </h1>
                    </div>
                  </div>

                </div>
              )}
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* SCROLL CUE */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-cream/45">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-[1px] bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </motion.section>
  );
}
