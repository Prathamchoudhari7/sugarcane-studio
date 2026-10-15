"use client";

import { useRef, useSyncExternalStore } from "react";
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

import { PRELOADER_DONE_ATTR, PRELOADER_DONE_EVENT } from "./SugarcanePreloader";

function subscribePreloaderDone(callback: () => void) {
  window.addEventListener(PRELOADER_DONE_EVENT, callback);
  return () => window.removeEventListener(PRELOADER_DONE_EVENT, callback);
}

function getPreloaderDoneSnapshot() {
  return document.documentElement.hasAttribute(PRELOADER_DONE_ATTR);
}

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
    titleMain: "Wooden Texture",
    titleItalic: "Wall.",
    subtitle: "Wooden texture wall • Set 03",
    start: "50% center",
    end: "50% center",
  },
  {
    image: "/images/hero4.jpg",
    titleMain: "Royal Frame",
    titleItalic: "Wall.",
    subtitle: "Royal Frame wall • Set 04",
    start: "50% center",
    end: "50% center",
  },
  {
    image: "/images/hero5.jpg",
    titleMain: "Green Creative Corner",
    titleItalic: "Wall.",
    subtitle: "Green Creative Corner • Set 05",
    start: "50% center",
    end: "50% center",
  },
  {
    image: "/images/hero6.jpg",
    titleMain: "Makeup",
    titleItalic: "Room",
    subtitle: "Makeup room • Set 06",
    start: "50% center",
    end: "50% center",
  },
];

// Fine film-grain texture, tiled as a background-image  keeps the stage
// from ever reading as a flat color block.
const GRAIN_URL =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='matrix' values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>";

export default function HeroSlider() {
  const sectionRef = useRef<HTMLElement>(null);

  // Entrance text stays hidden until the preloader actually finishes —
  // subscribing to its "done" attribute via useSyncExternalStore rather
  // than an effect + setState, since the attribute is set by a sibling
  // component outside React's own state tree (a textbook external store).
  // getServerSnapshot returns false so server/first-client-paint agree.
  const heroReady = useSyncExternalStore(
    subscribePreloaderDone,
    getPreloaderDoneSnapshot,
    () => false
  );

  // The whole stage fades and settles slightly as it scrolls out of view,
  // handing off to Welcome underneath.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  // Cursor-reactive parallax drift (desktop only  no pointermove on touch).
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

                  {/* TYPOGRAPHY */}
                  <div className="absolute bottom-28 left-0 z-10 w-full px-8 md:px-16">
                    <div className="mx-auto max-w-5xl">
                      <motion.p
                        key={`sub-${isActive}-${index}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={isActive && heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
                            animate={isActive && heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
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
                          animate={isActive && heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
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

      {/* GRAIN — one shared overlay instead of one per slide (all 6 used to
          sit in the DOM at once via the fade effect, each a separate
          mix-blend-mode layer; that's real compositing cost for a texture
          that's identical on every slide anyway). */}
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: `url("${GRAIN_URL}")` }}
      />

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
