"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Cormorant_Garamond, Inter } from "next/font/google";
import {
  Camera,
  Video,
  Clapperboard,
  Building2,
  Sparkles,
  Lightbulb,
  Wifi,
  Speaker,
  Brush,
  Shirt,
  Check,
  Clock3,
  ArrowUpRight,
  ShieldAlert,
  ChevronDown,
  BriefcaseBusiness,
  X,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

// Premium Fonts Configuration
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const packages = [
  { title: "Maternity Session Portrait", tag: "Fine Art Print Concept", image: "/images/plans/plan1.jpeg" },
  { title: "Model Editorial Campaign", tag: "High Fashion Production", image: "/images/plans/plan2.jpeg" },
  { title: "3 Angles / 1 Podcast Shoot", tag: "Multi-Cam Broadcast", image: "/images/plans/plan3.jpeg" },
  { title: "3 Angles / 2 Podcast Shoot", tag: "Multi-Cam Broadcast", image: "/images/plans/plan4.jpeg" },
  { title: "2 Angles / 2 Podcast Shoot", tag: "Multi-Cam Broadcast", image: "/images/plans/plan5.jpeg" },
  { title: "2 Angles / 1 Podcast Shoot", tag: "Standard Broadcast", image: "/images/plans/plan6.jpeg" },
  { title: "1 Angle / 1 Podcast Shoot", tag: "Minimal Setup Studio", image: "/images/plans/plan7.jpeg" },
  { title: "1 Angle / 2 Podcast Shoot", tag: "Minimal Setup Studio", image: "/images/plans/plan8.jpeg" },
  { title: "3 Angles / 1 Podcast Shoot with Edit", tag: "Full-Scale Turnkey Production", image: "/images/plans/plan9.jpeg" },
  { title: "2 Angles / 1 Podcast Shoot with Edit", tag: "Standard Turnkey Production", image: "/images/plans/plan10.jpeg" },
];

export default function ServicesPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth * 0.6 : scrollLeft + clientWidth * 0.6;
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <main className={`min-h-screen bg-black text-white antialiased overflow-hidden selection:bg-yellow-400 selection:text-black ${inter.className}`}>

      {/* TOP GRADIENT */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.08),transparent_45%)] pointer-events-none" />

      {/* MAIN CONTAINER */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pt-28 pb-32 md:px-10 lg:px-16">

        {/* ================= HERO ================= */}
        <div className="grid gap-14 lg:grid-cols-[1fr_520px] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-yellow-400">
              Sugarcane Portfolio • Est. 2023
            </p>

            <h1
              className={`
                max-w-2xl
                text-5xl
                font-medium
                leading-[1.1]
                tracking-tight
                text-neutral-100
                sm:text-6xl
                lg:text-7xl
                ${cormorant.className}
              `}
            >
              Studio tiers.
              <br />
              <span className="italic font-normal text-yellow-400">
                Curated plans.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-[15px] font-normal tracking-wide leading-relaxed text-neutral-400 md:text-base">
              A cohesive content architecture tailored seamlessly for premium podcasts, 
              high-fashion editorials, complex multi-cam configurations, and cinema broadcast environments.
            </p>
          </motion.div>
          
          <div className="hidden lg:block h-2" />
        </div>

        {/* ================= LUXURY SCROLL LOOKBOOK TRACK ================= */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-28"
        >
          <div className="flex flex-col gap-12 lg:flex-row lg:items-start">
            
            <div className="w-full pr-5 lg:sticky lg:top-36 lg:w-[340px] lg:shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-yellow-400">
                01 / Production Modules
              </span>
              <h2 className={`mt-5 mb-5 text-4xl font-light tracking-tight leading-tight text-neutral-100 md:text-6xl ${cormorant.className}`}>
                Signature <br />
                <span className="italic font-normal text-yellow-400">Layouts.</span>
              </h2>
              <p className="text-sm font-normal tracking-wide leading-relaxed text-neutral-400">
                Swipe or drag dynamically to assess our 10 production tiers. Fully outfitted spaces built meticulously for complex editorial alignment, acoustic balance, and raw lighting control.
              </p>

              <div className="mt-10 flex items-center gap-4">
                <button 
                  onClick={() => scroll("left")} 
                  className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-neutral-400 transition-all duration-300 hover:border-yellow-400/30 hover:text-yellow-400"
                  aria-label="Scroll Left"
                >
                  <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
                </button>
                <button 
                  onClick={() => scroll("right")} 
                  className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-neutral-400 transition-all duration-300 hover:border-yellow-400/30 hover:text-yellow-400"
                  aria-label="Scroll Right"
                >
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            <div 
              ref={scrollContainerRef}
              className="no-scrollbar flex w-full gap-6 overflow-x-auto snap-x snap-mandatory pb-8 pr-5 active:cursor-grabbing scroll-smooth"
              style={{ scrollbarWidth: 'none' }}
            >
              {packages.map((pkg, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedImage(pkg.image)}
                  className="w-[290px] shrink-0 snap-start group cursor-zoom-in md:w-[400px]"
                >
                  <div className="relative w-full overflow-hidden border aspect-[3/4] rounded-[28px] border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-500 hover:border-yellow-400/30">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      sizes="(max-w-7xl) 400px, 100vw"
                      className="object-cover transition-transform duration-[1.4s] group-hover:scale-[1.02]"
                      style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-85 transition-all duration-500 group-hover:opacity-95" />
                    
                    <div className="absolute top-4 right-4 border backdrop-blur-md px-3 py-1 text-[10px] font-semibold tracking-[0.15em] text-white/60 rounded-full border-white/5 bg-black/50">
                      {(index + 1).toString().padStart(2, '0')}
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 z-10">
                      <span className="block mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-yellow-400">
                        {pkg.tag}
                      </span>
                      <h3 className={`text-xl font-light tracking-tight text-white/95 leading-snug md:text-2xl ${cormorant.className}`}>
                        {pkg.title}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ================= OFFER CARD ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-28 relative overflow-hidden border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 rounded-[34px] md:p-12"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-yellow-400">
            Seasonal Studio Provision
          </p>

          <div className="mt-6 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-end gap-2">
                <h2 className="text-6xl font-bold tracking-tight text-yellow-400 md:text-7xl">₹999</h2>
                <span className="mb-2 text-sm font-medium tracking-wide text-white/40 md:text-base">/ hourly flat</span>
              </div>
              <p className="mt-5 max-w-xl text-[14px] font-normal tracking-wide leading-relaxed text-white/60">
                Complete infrastructural access to bespoke modular sets, optimized high-output natural light fields, professional vanity zones, and comprehensive acoustic padding.
              </p>
            </div>

            <a
              href="https://wa.me/919820904680"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center gap-2.5 bg-yellow-400 px-8 py-4 text-sm font-bold tracking-wide text-black rounded-full transition-transform duration-300 hover:scale-[1.03]"
            >
              Initiative Booking
              <ArrowUpRight size={16} strokeWidth={2.5} />
            </a>
          </div>
        </motion.div>

        {/* ================= RENTAL PACKAGES BUNDLES ================= */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-28"
        >
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-yellow-400">Production Matrix</p>
              <h2 className={`mt-4 text-4xl font-light tracking-tight text-neutral-100 md:text-6xl ${cormorant.className}`}>
                Tiered{" "}
                <span className="italic font-normal text-yellow-400">packages.</span>
              </h2>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">5 Fixed Windows</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[
              { hour: "2 HOURS", price: "₹1,999", desc: "Express dynamic portrait blocks" },
              { hour: "4 HOURS", price: "₹3,999", desc: "Mid-tier custom content / talkshow capture" },
              { hour: "6 HOURS", price: "₹5,999", desc: "Advanced fashion & premium commercial runtime" },
              { hour: "8 HOURS", price: "₹7,999", desc: "Full calendar creative block production", popular: true },
              { hour: "10 HOURS", price: "₹9,999", desc: "Cinema-grade commercial campaign duration" },
            ].map((item, index) => (
              <div
                key={index}
                className={`relative overflow-hidden border p-8 rounded-[28px] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 ${
                  item.popular 
                    ? "border-yellow-400 bg-yellow-400 text-black" 
                    : "border-white/10 bg-white/[0.03] hover:border-yellow-400/30"
                }`}
              >
                {item.popular && (
                  <div className="absolute top-5 right-5 bg-black px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-yellow-400 rounded-full">
                    Optimal Choice
                  </div>
                )}
                <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${item.popular ? "text-black/60" : "text-yellow-400"}`}>
                  {item.hour}
                </p>
                <h3 className="mt-5 text-5xl font-extrabold tracking-tight">{item.price}</h3>
                <p className={`mt-5 text-[13px] font-normal leading-relaxed ${item.popular ? "text-black/80" : "text-white/55"}`}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= WHAT WE DO ================= */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-28"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-yellow-400">Capabilities</p>
          <h2 className={`mt-4 text-4xl font-light tracking-tight text-neutral-100 md:text-6xl ${cormorant.className}`}>
            Operational{" "}
            <span className="italic font-normal text-yellow-400">spectrum.</span>
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              { icon: Camera, title: "High Portraiture & Fashion", desc: "Fine-art maternity, lookbooks, structural beauty arrays and high-contrast luxury commercial imaging." },
              { icon: Video, title: "Multi-Cam Broadcast Reels", desc: "Flawless technical execution for digital broadcasts, spatial podcasts, and high-fidelity video essays." },
              { icon: Clapperboard, title: "Creative Direction & Design", desc: "End-to-end framework assembly, technical spatial prep, moodboarding and visual asset choreography." },
              { icon: Building2, title: "Architectural Studio Space", desc: "Private access to our sound-isolated structure fitted directly with studio rigging systems and props." },
            ].map((service, index) => (
              <div
                key={index}
                className="border backdrop-blur-xl p-8 rounded-[28px] border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-2 hover:border-yellow-400/30"
              >
                <div className="flex h-12 w-12 items-center justify-center text-black rounded-full bg-yellow-400 font-bold text-sm">
                  <service.icon size={20} strokeWidth={2} />
                </div>
                <h3 className={`mt-6 text-2xl font-light tracking-tight text-neutral-100 ${cormorant.className}`}>{service.title}</h3>
                <p className="mt-4 text-[14px] font-normal tracking-wide leading-relaxed text-white/55">{service.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= INSIDE STUDIO ================= */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-28"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-yellow-400">Amenities</p>
          <h2 className={`mt-4 text-4xl font-light tracking-tight text-neutral-100 md:text-6xl ${cormorant.className}`}>
            Technical{" "}
            <span className="italic font-normal text-yellow-400">infrastructure.</span>
          </h2>

          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { icon: Sparkles, text: "400 sq.ft spatial volume" },
              { icon: Lightbulb, text: "Unobstructed window lumens" },
              { icon: Wifi, text: "Gigabit-tier pipeline network" },
              { icon: Speaker, text: "Acoustic monitoring matrix" },
              { icon: Brush, text: "High-spec vanity lounge" },
              { icon: Shirt, text: "Wardrobe alteration suite" },
              { icon: Check, text: "Bespoke studio backdrop array" },
              { icon: BriefcaseBusiness, text: "Industrial hardware support" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3.5 border p-5 rounded-2xl border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:border-yellow-400/20">
                <div className="p-2.5 text-yellow-400 shrink-0 rounded-xl bg-yellow-400/10">
                  <item.icon size={16} />
                </div>
                <p className="text-sm font-normal tracking-wide leading-tight text-white/65">{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= BOOKING INFO ================= */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-28 border p-8 rounded-[34px] border-white/10 bg-white/[0.03] backdrop-blur-xl md:p-12"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-yellow-400">Terms & Compliance</p>
              <h2 className={`mt-4 text-4xl font-light tracking-tight text-neutral-100 md:text-6xl ${cormorant.className}`}>
                Booking{" "}
                <span className="italic font-normal text-yellow-400">framework.</span>
              </h2>
            </div>
            <ChevronDown size={22} className="text-white/30" />
          </div>

          <div className="mt-12 space-y-4">
            {[
              "Minimum base operational schedule: 2 Hours",
              "50% initial escrow retainer required to anchor slots",
              "Pro-rata incremental calculation for overages",
              "Standard structural liability guidelines enforced during production",
              "Catering & outside crew integrations permitted under request",
              "Complimentary base hardware configurations included in rental",
            ].map((rule, index) => (
              <div key={index} className="flex items-start gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0">
                <div className="mt-1 text-yellow-400/80 shrink-0">
                  <ShieldAlert size={15} />
                </div>
                <p className="text-[14px] font-normal tracking-wide leading-relaxed text-white/60">{rule}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ================= CTA ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-28 relative overflow-hidden bg-yellow-400 px-8 py-16 text-center text-black rounded-[40px] md:px-16 md:py-24"
        >
          <div className="absolute right-0 top-0 w-60 h-60 rounded-full bg-white/20 blur-3xl pointer-events-none" />
          <Clock3 size={28} className="mx-auto" />
          <h2 className={`mt-6 text-4xl font-light tracking-tight text-black leading-none md:text-6xl ${cormorant.className}`}>
            Cross into <span className="italic font-normal">Sugarcane.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[14px] font-normal tracking-wide leading-relaxed text-black/80">
            Secure your designated production calendar allocation today and capture state-of-the-art visuals inside our premium architectural framework.
          </p>

          <a
            href="https://wa.me/919820904680"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto mt-10 flex w-fit items-center gap-2.5 bg-black px-9 py-4 text-sm font-bold tracking-wide text-white rounded-full transition-transform duration-300 hover:scale-[1.03]"
          >
            Request Floor Slot
            <ArrowUpRight size={16} />
          </a>

          <div className="mt-14 flex flex-col items-center justify-center gap-4 text-[11px] font-bold tracking-wider text-black/60 md:flex-row">
            <span>+91 9820904680</span>
            <span className="hidden text-black/30 md:block">•</span>
            <span>SUGARCUBEFILMSANDSTUDIOS@GMAIL.COM</span>
          </div>
        </motion.div>

      </section>

      {/* ================= EDITORIAL LIGHTBOX INTERACTION ================= */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/99 backdrop-blur-3xl cursor-zoom-out"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-3.5 text-white/50 bg-white/5 rounded-full transition-all hover:text-white hover:bg-white/10"
            >
              <X size={18} />
            </button>

            <motion.div
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ type: "spring", damping: 35, stiffness: 220 }}
              className="relative h-[82vh] w-[90vw] overflow-hidden md:w-[75vw]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Studio Framework Premium Visual Capture"
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}