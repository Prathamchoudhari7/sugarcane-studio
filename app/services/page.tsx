"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Camera,
  Mic,
  Smartphone,
  Video,
  Briefcase,
  Package,
  Heart,
  Sparkles,
  Users,
  Layers,
  Music,
  Lightbulb,
  Wifi,
  Bluetooth,
  Brush,
  Shirt,
  Ruler,
  Sun,
  Droplet,
  Clock3,
  ArrowUpRight,
  ShieldAlert,
  ChevronDown,
} from "lucide-react";
import Magnetic from "@/components/Magnetic";

const shootTypes = [
  { icon: Camera, text: "Model Shoot" },
  { icon: Mic, text: "Podcast" },
  { icon: Smartphone, text: "UGC Content" },
  { icon: Video, text: "Influencer Reels" },
  { icon: Briefcase, text: "Brand Content" },
  { icon: Package, text: "Product Shoot" },
  { icon: Heart, text: "Maternity Shoot" },
  { icon: Sparkles, text: "Pre-Wedding Shoot" },
  { icon: Users, text: "Family Portraits" },
  { icon: Layers, text: "Green Screen Shoot" },
  { icon: Music, text: "Music Video" },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-green-deep text-cream antialiased overflow-hidden selection:bg-gold selection:text-ink font-body">

      {/* ================= HERO (STAGE) ================= */}
      <section className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(244,208,62,0.1),transparent_45%)] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink/35 pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 pt-28 pb-24 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl"
          >
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-gold-muted">
              Sugarcane Portfolio • Est. 2023
            </p>

            <h1 className="font-display text-5xl font-normal leading-[1.1] tracking-tight text-cream sm:text-6xl lg:text-7xl">
              Your Shoot.
              <br />
              <span className="italic font-medium text-gold">Your Setup.</span>
            </h1>

            <p className="mt-8 max-w-xl text-[15px] font-normal tracking-wide leading-relaxed text-cream/70 md:text-base">
              Select a package. Bring your vision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= STUDIO TOUR (GALLERY) ================= */}
      <section className="relative bg-cream text-ink">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-16">
          <div className="grid items-center gap-14 lg:grid-cols-[420px_1fr]">

            {/* PHONE MOCKUP */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="mx-auto w-[260px] md:w-[300px]"
            >
              <div className="relative rounded-[2.75rem] border-[10px] border-ink bg-ink p-1.5 shadow-soft">
                {/* dynamic-island notch */}
                <div className="absolute left-1/2 top-3 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />

                <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[2rem] bg-ink-soft">
                  <video
                    src="/video/studio-tour.mp4"
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* COPY */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-muted">Studio Tour</p>
              <h2 className="mt-4 font-display text-4xl font-light tracking-tight text-ink md:text-6xl">
                See The Space{" "}
                <span className="italic font-medium text-green-deep">Before You Book.</span>
              </h2>
              <p className="mt-6 max-w-lg text-[15px] font-normal tracking-wide leading-relaxed text-ink/60">
                A quick walkthrough of the sets, lighting and props waiting for you
                inside Sugarcane  shot the way you&apos;d actually see it on a visit.
              </p>

              <Link
                href="/plans"
                className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-green-deep transition-colors duration-300 hover:text-gold-muted"
              >
                See our studio rates &amp; packages
                <ArrowUpRight size={15} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= WHAT WE CAN SHOOT (STAGE) ================= */}
      <section className="relative overflow-hidden bg-green-deep">
        {/* ambient grounding glow  keeps the green from reading as a flat fill */}
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-ink/40 blur-[150px] pointer-events-none" />
        <div className="absolute right-0 bottom-0 h-[320px] w-[320px] translate-x-1/3 translate-y-1/3 rounded-full bg-gold/10 blur-[140px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-muted">Capabilities</p>
            <h2 className="mt-4 font-display text-4xl font-light tracking-tight text-cream md:text-6xl">
              What We Can{" "}
              <span className="italic font-medium text-gold">Shoot In Studio.</span>
            </h2>

            <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {shootTypes.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3.5 border p-5 rounded-md border-gold-muted/15 bg-cream/[0.03] backdrop-blur-xl transition-all duration-300 hover:border-gold/30"
                >
                  <div className="p-2.5 text-gold shrink-0 rounded-sm bg-green-deep">
                    <item.icon size={16} />
                  </div>
                  <p className="text-sm font-normal tracking-wide leading-tight text-cream/70">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= SPACE & AMENITIES (GALLERY) ================= */}
      <section className="relative bg-cream text-ink">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-muted">Equipments</p>
            <h2 className="mt-4 font-display text-4xl font-light tracking-tight text-ink md:text-6xl">
              Space{" "}
              <span className="italic font-medium text-green-deep">&amp; Amenities.</span>
            </h2>

            <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { icon: Ruler, text: "Dimensions: 400 sq.ft" },
                { icon: Wifi, text: "High Speed Wi-Fi" },
                { icon: Bluetooth, text: "Bluetooth Speaker" },
                { icon: Shirt, text: "Steam Iron" },
                { icon: Lightbulb, text: "Photography and Videography Lights" },
                { icon: Sun, text: "Huge Window with Natural Light" },
                { icon: Layers, text: "Multiple Paper Backgrounds" },
                { icon: Package, text: "Props" },
                { icon: Brush, text: "Makeup Room with Changing Area" },
                { icon: Droplet, text: "Neat and Clean Washrooms" },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3.5 border p-5 rounded-md border-cream-line bg-cream-deep/50 backdrop-blur-xl transition-all duration-300 hover:border-green-deep/25">
                  <div className="p-2.5 text-gold shrink-0 rounded-sm bg-green-deep">
                    <item.icon size={16} />
                  </div>
                  <p className="text-sm font-normal tracking-wide leading-tight text-ink/65">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= TERMS & CONDITIONS + CTA (STAGE) ================= */}
      <section className="relative overflow-hidden bg-green-deep">
        {/* ambient grounding glow  keeps the green from reading as a flat fill */}
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-ink/40 blur-[150px] pointer-events-none" />
        <div className="absolute right-0 bottom-0 h-[320px] w-[320px] translate-x-1/3 translate-y-1/3 rounded-full bg-gold/10 blur-[140px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-16">

          {/* ================= TERMS & CONDITIONS ================= */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="border p-8 rounded-lg border-gold-muted/15 bg-cream/[0.03] backdrop-blur-xl md:p-12"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-muted">Sugarcane</p>
                <h2 className="mt-4 font-display text-4xl font-light tracking-tight text-cream md:text-6xl">
                  Terms{" "}
                  <span className="italic font-medium text-gold">&amp; Conditions.</span>
                </h2>
              </div>
              <ChevronDown size={22} className="text-cream/40" />
            </div>

            <div className="mt-12 space-y-4">
              {[
                "Booking & Payment: A minimum booking duration of two hours is required. Reservations are confirmed upon full payment, and once confirmed, bookings cannot be cancelled or refunded.",
                "Studio Timings: Booking time starts according to the client's declared time, regardless of when the shoot begins, and rental time ends when the client's team exits the studio.",
                "Extra Hours: If the shoot exceeds 20 minutes past the scheduled end time, it will be counted and billed as an additional hour, chargeable at ₹1,000 per hour.",
                "Equipment & Assistance: Studio rental excludes lighting assistance  equipment assistance requires prior notice and is chargeable.",
                "Damages & Cleanliness: The client is fully responsible for all damages during the booking session, regardless of who caused them, and studio cleanliness must be maintained.",
                "Studio Restrictions: Smoking, alcohol, drugs, painting, powder use, nailing or sticking anything on studio walls are strictly prohibited  only packed food is allowed.",
                "Parking & Permissions: Parking is subject to availability. All necessary shooting permissions and any fines incurred during the shoot are the client's responsibility.",
                "Studio Policies: Any misconduct or violation of studio policies may result in shoot cancellation without a refund.",
              ].map((rule, index) => (
                <div key={index} className="flex items-start gap-4 border-b border-gold-muted/15 pb-5 last:border-0 last:pb-0">
                  <div className="mt-1 text-gold-muted shrink-0">
                    <ShieldAlert size={15} />
                  </div>
                  <p className="text-[14px] font-normal tracking-wide leading-relaxed text-cream/65">{rule}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-[12px] font-normal italic tracking-wide leading-relaxed text-cream/45">
              By confirming your booking, you acknowledge and accept the studio&apos;s terms and conditions.
            </p>
          </motion.div>

          {/* ================= CTA ================= */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mt-24 relative overflow-hidden bg-gold px-8 py-16 text-center text-ink rounded-lg shadow-soft md:px-16 md:py-24"
          >
            <div className="absolute right-0 top-0 w-60 h-60 rounded-full bg-cream/25 blur-3xl pointer-events-none" />
            <Clock3 size={28} className="mx-auto" />
            <h2 className="mt-6 font-display text-4xl font-light tracking-tight text-ink leading-none md:text-6xl">
              Step Into <span className="italic font-medium">Sugarcane.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base font-medium tracking-wide text-ink/85">
              Your next story starts here.
            </p>
            <p className="mx-auto mt-6 max-w-xl text-[14px] font-normal tracking-wide leading-relaxed text-ink/75">
              Ready to create something sweet? Book our studio and bring your vision
              to life with the right space, setups, lighting and production support.
            </p>

            <Magnetic className="mx-auto mt-10">
              <a
                href="https://wa.me/919820904680"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-2.5 bg-ink px-9 py-4 text-sm font-bold tracking-wide text-cream rounded-full transition-transform duration-300 hover:scale-[1.03]"
              >
                Book Your Shoot
                <ArrowUpRight size={16} />
              </a>
            </Magnetic>

            <div className="mt-14 flex flex-col items-center justify-center gap-4 text-[11px] font-bold tracking-wider text-ink/60 md:flex-row">
              <span>+91 9820904680</span>
              <span className="hidden text-ink/30 md:block">•</span>
              <span>SUGARCANEFILMSANDSTUDIOS@GMAIL.COM</span>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
}
