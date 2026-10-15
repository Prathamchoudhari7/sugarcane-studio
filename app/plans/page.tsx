"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Clock3 } from "lucide-react";
import Magnetic from "@/components/Magnetic";

// Fixed-scope session packages  for maternity, model, pre-wedding and
// family portrait shoots.
const portraitPackages = [
  { tier: "Basic", price: "₹7,499", features: ["2 Hrs Studio", "1 Outfit", "10 Photos Edit"] },
  { tier: "Standard", price: "₹10,699", features: ["3 Hrs Studio", "2 Outfits", "20 Photos Edit"], popular: true },
  { tier: "Premium", price: "₹15,999", features: ["4 Hrs Studio", "3 Outfits", "30 Photos Edit"] },
];

// Multi-cam podcast production packages.
const podcastPackages = [
  {
    tier: "Sweet",
    price: "₹16,999",
    features: [
      "2 Hrs Studio",
      "2 Camera Setup",
      "Single Podcast Edit (30–40 mins)",
      "2-Channel Lapel Mic",
      "1 Reel Edit (60–90 secs)",
    ],
  },
  {
    tier: "Sweeter",
    price: "₹23,999",
    popular: true,
    features: [
      "3 Hrs Studio",
      "3 Camera Setup",
      "2 Podcast Mic Audio",
      "Single Podcast Edit (45–60 mins)",
      "1 Reel Edit (60–90 secs)",
    ],
  },
  {
    tier: "Sweetest",
    price: "₹29,999",
    features: [
      "4 Hrs Studio",
      "3 Camera Setup",
      "2 Podcast Mic",
      "Single Podcast Edit (90–120 mins)",
      "3 Reel Edits (60–90 secs)",
    ],
  },
];

const fixedWindows = [
  { hour: "2 HOURS", price: "₹1,999", desc: "Express dynamic portrait blocks" },
  { hour: "4 HOURS", price: "₹3,999", desc: "Mid-tier custom content / talkshow capture" },
  { hour: "6 HOURS", price: "₹5,999", desc: "Advanced fashion & premium commercial runtime" },
  { hour: "8 HOURS", price: "₹7,999", desc: "Full calendar creative block production", popular: true },
  { hour: "10 HOURS", price: "₹9,999", desc: "Cinema-grade commercial campaign duration" },
];

// Single Hour is the featured/default rate; everything past it steps down
// per-hour, per the client's brief. An alternative to the fixed windows
// below for anyone who'd rather pay per hour than book a preset block.
const hourlyTiers = [
  {
    label: "2–5 Hours",
    price: "₹1,000",
    unit: "/ hour",
    desc: "Full studio access, priced per hour across the block.",
  },
  {
    label: "6th Hour Onwards",
    price: "₹1,000",
    unit: "/ hr + 10% off",
    desc: "Longer sessions get a 10% discount from the 6th hour on.",
  },
  {
    label: "Bulk Bookings",
    price: "Contact us",
    desc: "Multi-day or recurring bookings  ask for a custom rate.",
  },
  {
    label: "Other Rentals",
    price: "Contact us",
    desc: "Equipment-only or off-menu requests  happy to work it out.",
  },
];

// Every package card books straight into WhatsApp with the tier already
// named, so picking a plan is a single tap, not a dead-end price tag.
function bookPackageHref(tier: string, price: string) {
  const message = `Hi! I'm interested in the ${tier} package (${price}).`;
  return `https://wa.me/919820904680?text=${encodeURIComponent(message)}`;
}

export default function PlansPage() {
  return (
    <main className="min-h-screen bg-green-deep text-cream antialiased overflow-hidden selection:bg-gold selection:text-ink font-body">

      {/* ================= HERO (STAGE) ================= */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(244,208,62,0.1),transparent_45%)] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink/35 pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 pt-28 pb-24 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-2xl"
          >
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-gold-muted">
              Sugarcane Portfolio • Est. 2023
            </p>

            <h1 className="font-display text-5xl font-normal leading-[1.1] tracking-tight text-cream sm:text-6xl lg:text-7xl">
              Production
              <br />
              <span className="italic font-medium text-gold">Plans.</span>
            </h1>

            <p className="mt-8 max-w-xl text-[15px] font-normal tracking-wide leading-relaxed text-cream/70 md:text-base">
              Fixed-scope packages for portraits and podcasts  pick a tier and
              we&apos;ll handle the rest.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= PACKAGES  ONE SECTION, TWO PRODUCTION TYPES (GALLERY) ================= */}
      <section className="relative bg-cream text-ink">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-muted">Studio Packages</p>
            <h2 className="mt-4 font-display text-4xl font-light tracking-tight text-ink md:text-6xl">
              Pick Your{" "}
              <span className="italic font-medium text-green-deep">Package.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm font-normal leading-relaxed text-ink/55">
              Fixed-scope packages for portrait sessions and podcast production 
              every tier books straight to WhatsApp.
            </p>

            {/* ---- Portrait Sessions ---- */}
            <div className="mt-16">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-muted">
                Maternity • Model • Pre-Wedding • Family Portraits
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {portraitPackages.map((pkg) => (
                  <div
                    key={pkg.tier}
                    className={`relative flex h-full flex-col overflow-hidden border p-8 rounded-md backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 ${
                      pkg.popular
                        ? "border-gold bg-gold text-ink shadow-soft md:-translate-y-2"
                        : "border-cream-line bg-cream-deep/50 hover:border-green-deep/30"
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute top-5 right-5 bg-ink px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-gold rounded-full">
                        Most Popular
                      </div>
                    )}
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${pkg.popular ? "text-ink/60" : "text-gold-muted"}`}>
                      {pkg.tier}
                    </p>
                    <h3 className="mt-5 font-display text-4xl font-bold tracking-tight">{pkg.price}</h3>

                    <div className="mt-6 flex-1 space-y-3">
                      {pkg.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2.5">
                          <Check size={14} className={`mt-0.5 shrink-0 ${pkg.popular ? "text-ink/70" : "text-gold-muted"}`} />
                          <p className={`text-[13px] font-normal leading-relaxed ${pkg.popular ? "text-ink/80" : "text-ink/60"}`}>
                            {feature}
                          </p>
                        </div>
                      ))}
                    </div>

                    <Magnetic className="mt-8">
                      <a
                        href={bookPackageHref(pkg.tier, pkg.price)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-wide transition-transform duration-300 hover:scale-[1.03] ${
                          pkg.popular ? "bg-ink text-cream" : "bg-green-deep text-cream"
                        }`}
                      >
                        Book This Package
                        <ArrowUpRight size={15} />
                      </a>
                    </Magnetic>
                  </div>
                ))}
              </div>
            </div>

            {/* ---- Podcast Production ---- */}
            <div className="mt-16">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-muted">Podcast Production</p>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {podcastPackages.map((pkg) => (
                  <div
                    key={pkg.tier}
                    className={`relative flex h-full flex-col overflow-hidden border p-8 rounded-md backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 ${
                      pkg.popular
                        ? "border-gold bg-gold text-ink shadow-soft md:-translate-y-2"
                        : "border-cream-line bg-cream-deep/50 hover:border-green-deep/30"
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute top-5 right-5 bg-ink px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-gold rounded-full">
                        Most Popular
                      </div>
                    )}
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${pkg.popular ? "text-ink/60" : "text-gold-muted"}`}>
                      {pkg.tier}
                    </p>
                    <h3 className="mt-5 font-display text-4xl font-bold tracking-tight">{pkg.price}</h3>

                    <div className="mt-6 flex-1 space-y-3">
                      {pkg.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2.5">
                          <Check size={14} className={`mt-0.5 shrink-0 ${pkg.popular ? "text-ink/70" : "text-gold-muted"}`} />
                          <p className={`text-[13px] font-normal leading-relaxed ${pkg.popular ? "text-ink/80" : "text-ink/60"}`}>
                            {feature}
                          </p>
                        </div>
                      ))}
                    </div>

                    <Magnetic className="mt-8">
                      <a
                        href={bookPackageHref(pkg.tier, pkg.price)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-wide transition-transform duration-300 hover:scale-[1.03] ${
                          pkg.popular ? "bg-ink text-cream" : "bg-green-deep text-cream"
                        }`}
                      >
                        Book This Package
                        <ArrowUpRight size={15} />
                      </a>
                    </Magnetic>
                  </div>
                ))}
              </div>
            </div>

            {/* ---- Customization & Bulk Discount Note ---- */}
            <div className="mt-12 flex flex-col items-center gap-3 rounded-md border border-gold-muted/30 bg-green-deep/[0.04] px-6 py-6 text-center md:flex-row md:justify-center md:gap-6 md:py-5">
              <p className="text-[13px] font-semibold tracking-wide text-ink">
                We can customize your packages as per your requirements.
              </p>
              <span className="hidden h-4 w-px bg-ink/20 md:block" aria-hidden />
              <p className="text-[13px] font-semibold tracking-wide text-green-deep">
                Discount on bulk shoot bookings.
              </p>
            </div>

            <p className="mt-8 text-center text-[11px] font-medium uppercase tracking-wide text-ink/40">
              *Plus applicable GST
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= STUDIO RATES  ONE SECTION, TWO WAYS TO BOOK (GALLERY) ================= */}
      <section className="relative bg-cream text-ink">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-muted">Studio Rates</p>
            <h2 className="mt-4 font-display text-4xl font-light tracking-tight text-ink md:text-6xl">
              Two Ways{" "}
              <span className="italic font-medium text-green-deep">To Book.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm font-normal leading-relaxed text-ink/55">
              Pay by the hour for full flexibility, or lock in one of five fixed-rate
              windows below  whichever fits your shoot better.
            </p>

            {/* ---- Hourly Rate ---- */}
            <div className="mt-16">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-muted">Hourly Rate</p>

              {/* DESKTOP: featured card + compact tier list side by side */}
              <div className="mt-6 hidden md:grid md:grid-cols-3 md:gap-6">
                <div className="flex flex-col justify-between rounded-lg bg-gold p-10 text-ink shadow-soft">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/60">Single Hour</p>
                    <h3 className="mt-5 font-display text-6xl font-bold tracking-tight">₹1,500</h3>
                    <p className="mt-6 text-[14px] font-normal leading-relaxed text-ink/75">
                      Includes all props, walls and backdrops available in the studio,
                      with 2 big lights and 2 RGB lights.
                    </p>
                  </div>

                  <Magnetic className="mt-10">
                    <a
                      href="https://wa.me/919820904680"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-fit items-center gap-2.5 bg-ink px-7 py-3.5 text-sm font-bold tracking-wide text-cream rounded-full transition-transform duration-300 hover:scale-[1.03]"
                    >
                      Book This Rate
                      <ArrowUpRight size={16} strokeWidth={2.5} />
                    </a>
                  </Magnetic>
                </div>

                <div className="md:col-span-2 grid grid-cols-2 gap-6">
                  {hourlyTiers.map((tier) => (
                    <div
                      key={tier.label}
                      className="rounded-md border border-cream-line bg-cream-deep/50 p-7 transition-all duration-300 hover:border-green-deep/30"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-muted">{tier.label}</p>
                      <div className="mt-4 flex items-baseline gap-1.5">
                        <h3 className="font-display text-3xl font-bold tracking-tight text-ink">{tier.price}</h3>
                        {tier.unit && <span className="text-xs font-medium text-ink/45">{tier.unit}</span>}
                      </div>
                      <p className="mt-3 text-[13px] font-normal leading-relaxed text-ink/55">{tier.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* MOBILE: featured card on top, rest as a compact stacked list */}
              <div className="mt-6 flex flex-col gap-4 md:hidden">
                <div className="rounded-lg bg-gold p-7 text-ink shadow-soft">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/60">Single Hour</p>
                  <h3 className="mt-4 font-display text-5xl font-bold tracking-tight">₹1,500</h3>
                  <p className="mt-4 text-[13px] font-normal leading-relaxed text-ink/75">
                    Includes all props, walls and backdrops in the studio, with 2 big
                    lights and 2 RGB lights.
                  </p>

                  <Magnetic className="mt-6 block">
                    <a
                      href="https://wa.me/919820904680"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-fit items-center gap-2 bg-ink px-6 py-3 text-xs font-bold tracking-wide text-cream rounded-full"
                    >
                      Book This Rate
                      <ArrowUpRight size={14} />
                    </a>
                  </Magnetic>
                </div>

                <div className="divide-y divide-cream-line overflow-hidden rounded-lg border border-cream-line bg-cream-deep/40">
                  {hourlyTiers.map((tier) => (
                    <div key={tier.label} className="flex items-center justify-between gap-4 p-5">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gold-muted">{tier.label}</p>
                        <p className="mt-1 text-[12px] text-ink/50">{tier.desc}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="font-display text-lg font-bold text-ink">{tier.price}</p>
                        {tier.unit && <p className="text-[10px] text-ink/40">{tier.unit}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ---- Fixed Packages ---- */}
            <div className="mt-16">
              <div className="flex items-end justify-between">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-muted">Fixed Packages</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-ink/40">5 Fixed Windows</p>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {fixedWindows.map((item, index) => (
                  <div
                    key={index}
                    className={`relative overflow-hidden border p-8 rounded-md backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 ${
                      item.popular
                        ? "border-gold bg-gold text-ink shadow-soft"
                        : "border-cream-line bg-cream-deep/50 hover:border-green-deep/30"
                    }`}
                  >
                    {item.popular && (
                      <div className="absolute top-5 right-5 bg-ink px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-gold rounded-full">
                        Optimal Choice
                      </div>
                    )}
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${item.popular ? "text-ink/60" : "text-gold-muted"}`}>
                      {item.hour}
                    </p>
                    <h3 className="mt-5 font-display text-5xl font-bold tracking-tight">{item.price}</h3>
                    <p className={`mt-5 text-[13px] font-normal leading-relaxed ${item.popular ? "text-ink/75" : "text-ink/55"}`}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= CTA (STAGE) ================= */}
      <section className="relative bg-green-deep">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative overflow-hidden bg-gold px-8 py-16 text-center text-ink rounded-lg shadow-soft md:px-16 md:py-24"
          >
            <div className="absolute right-0 top-0 w-60 h-60 rounded-full bg-cream/25 blur-3xl pointer-events-none" />
            <Clock3 size={28} className="mx-auto" />
            <h2 className="mt-6 font-display text-4xl font-light tracking-tight text-ink leading-none md:text-6xl">
              Found Your <span className="italic font-medium">Package?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[14px] font-normal tracking-wide leading-relaxed text-ink/75">
              Tell us which package you liked and we&apos;ll block the right setup,
              lighting and crew for your date.
            </p>

            <Magnetic className="mx-auto mt-10">
              <a
                href="https://wa.me/919820904680"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-2.5 bg-ink px-9 py-4 text-sm font-bold tracking-wide text-cream rounded-full transition-transform duration-300 hover:scale-[1.03]"
              >
                Book This Plan
                <ArrowUpRight size={16} />
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </section>

    </main>
  );
}
