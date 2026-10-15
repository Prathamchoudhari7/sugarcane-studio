"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import { motion } from "framer-motion";
import { Noto_Serif_Devanagari } from "next/font/google";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import BrandMarquee from "@/components/BrandMarquee";

// Jost (the site's brand font) doesn't cover Devanagari  this is scoped
// to just the philosophy cards below.
const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["500", "600"],
});

const beliefs = [
  {
    sanskrit: "अंतः अस्ति प्रारंभः",
    english: "The end is the beginning.",
  },
  {
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।",
    english: "Focus on the work, not the reward. Action is yours  results are not.",
  },
  {
    // Satyam Shivam Sundaram  the classical Indian aesthetic triad
    // (truth, goodness, beauty), the closest fit to the other two lines
    // for a studio whose whole craft is about how something is seen.
    sanskrit: "सत्यं शिवं सुन्दरम्",
    english: "Truth. Goodness. Beauty.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-green-deep text-cream antialiased overflow-hidden selection:bg-gold selection:text-ink font-body">

      {/* ================= HERO (STAGE) ================= */}
      <section className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(244,208,62,0.08),transparent_45%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(58,92,42,0.25),transparent_50%)] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 pt-28 pb-24 md:px-10 lg:px-16">
          <div
            className="
              grid
              gap-14

              lg:grid-cols-[1fr_520px]
              lg:items-center
            "
          >

            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >

              <p
                className="
                  mb-5
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.25em]
                  text-gold-muted
                "
              >
                Sugarcane Portfolio • Est. 2023
              </p>

              <h1
                className="
                  max-w-2xl
                  font-display
                  text-5xl
                  font-normal
                  leading-[1.1]
                  tracking-tight
                  text-cream

                  sm:text-6xl
                  lg:text-7xl
                "
              >
                Sweet Stories.
                <br />

                <span className="italic font-medium text-gold">
                  Sharp Frames.
                </span>
              </h1>

              <p
                className="
                  mt-8
                  max-w-xl
                  text-[15px]
                  font-normal
                  tracking-wide
                  leading-relaxed
                  text-cream/55
                  md:text-base
                "
              >
                A boutique photo & film studio crafting
                premium visuals for brands, portraits,
                reels and cinematic campaigns.
                Every frame is designed with emotion,
                lighting and storytelling in mind.
              </p>

              <p
                className="
                  mt-6
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.25em]
                  text-gold-muted
                "
              >
                Meet The Founder
              </p>

              <p
                className="
                  mt-3
                  max-w-xl
                  text-[15px]
                  font-normal
                  tracking-wide
                  leading-relaxed
                  text-cream/55
                  md:text-base
                "
              >
                Siddhesh Dalvi is a filmmaker and aspiring director,
                writer and editor with a strong foundation in visual
                storytelling. With expertise in videography and
                photography, he focuses on creating compelling stories
                that drive engagement and value.
              </p>

            </motion.div>

            {/* RIGHT IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >

              <div
                className="
                  absolute
                  inset-0
                  rounded-lg
                  bg-gold/15
                  blur-3xl
                  pointer-events-none
                "
              />

              <div
                className="
                  relative
                  overflow-hidden
                  rounded-lg
                  border
                  border-gold-muted/15
                  shadow-soft
                "
              >

                <Image
                  src="/images/founder.jpg"
                  alt="Founder"
                  width={700}
                  height={900}
                  priority
                  className="
                    h-full
                    w-full
                    object-cover
                  "
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />

                {/* SOCIAL LINKS */}
                <div className="absolute right-5 top-5 flex items-center gap-3 md:right-6 md:top-6">
                  <a
                    href="https://www.instagram.com/sidcastic?exln=MWdwNXNheDAxdG45Yw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Siddhesh Dalvi on Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/40 text-cream backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-ink/60 hover:text-gold"
                  >
                    <FaInstagram size={16} />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/siddhesh-dalvi-275836365?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Siddhesh Dalvi on LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/40 text-cream backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-ink/60 hover:text-gold"
                  >
                    <FaLinkedin size={16} />
                  </a>
                </div>

                {/* TEXT */}
                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    w-full
                    p-6

                    md:p-8
                  "
                >

                  <p
                    className="
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.25em]
                      text-gold
                    "
                  >
                    Founder & Creative Director
                  </p>

                  <div
                    className="
                      mt-3
                      flex
                      items-end
                      justify-between
                      gap-4
                    "
                  >

                    <div>
                      <h2
                        className="
                          font-display
                          text-3xl
                          font-light
                          tracking-tight

                          md:text-5xl
                        "
                      >
                        Siddhesh{" "}
                        <span className="italic font-medium text-gold">
                          Dalvi.
                        </span>
                      </h2>
                    </div>

                    <div className="text-right">
                      <h3 className="text-3xl font-bold text-gold">
                        150+
                      </h3>

                      <p className="text-[10px] font-bold uppercase tracking-widest text-cream/45">
                        Shoots
                      </p>
                    </div>

                  </div>

                </div>

              </div>

            </motion.div>

          </div>
        </div>
      </section>

      <BrandMarquee />

      {/* ================= PHILOSOPHY (GALLERY) ================= */}
      <section className="relative bg-cream text-ink">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <p
              className="
                mb-5
                text-[10px]
                font-bold
                uppercase
                tracking-[0.25em]
                text-gold-muted
              "
            >
              Philosophy
            </p>

            <h2
              className="
                max-w-3xl
                font-display
                text-4xl
                font-light
                tracking-tight
                leading-tight

                md:text-6xl
              "
            >
              Three Things We{" "}
              <span className="italic font-medium text-green-deep">
                Believe In.
              </span>
            </h2>

            {/* CARDS */}
            <div
              className="
                mt-14
                grid
                gap-6

                md:grid-cols-3
              "
            >

              {beliefs.map((item, index) => (
                <div
                  key={index}
                  className="
                    rounded-md
                    border
                    border-cream-line
                    bg-cream-deep/60
                    p-7
                    shadow-card
                    transition-all
                    duration-500
                    hover:-translate-y-2
                    hover:border-green-deep/30
                  "
                >

                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-full
                      bg-green-deep
                      text-gold
                      font-bold
                      text-sm
                    "
                  >
                    0{index + 1}
                  </div>

                  <p className={`mt-6 text-2xl leading-snug text-ink md:text-3xl ${devanagari.className}`}>
                    {item.sanskrit}
                  </p>

                  <p className="mt-4 text-[14px] font-normal italic tracking-wide leading-relaxed text-ink/55">
                    {item.english}
                  </p>

                </div>
              ))}

            </div>

          </motion.div>
        </div>
      </section>

      {/* ================= CONTACT (STAGE) ================= */}
      <section className="relative bg-green-deep">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(244,208,62,0.06),transparent_50%)] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-24 pb-32 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <p
              className="
                mb-5
                text-[10px]
                font-bold
                uppercase
                tracking-[0.25em]
                text-gold-muted
              "
            >
              Get In Touch
            </p>

            <h2
              className="
                font-display
                text-4xl
                font-light
                tracking-tight

                md:text-6xl
              "
            >
              Say Hello To{" "}
              <span className="italic font-medium text-gold">
                Sugarcane.
              </span>
            </h2>

            {/* CONTACT BOX */}
            <div
              className="
                mt-12
                overflow-hidden
                rounded-lg
                border
                border-gold-muted/15
                bg-cream/[0.03]
                backdrop-blur-xl
              "
            >

              {/* WHATSAPP */}
              <a
                href="https://wa.me/919820904680"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex
                  items-center
                  justify-between
                  border-b
                  border-gold-muted/15
                  p-6
                  transition-all
                  duration-300
                  hover:bg-cream/[0.04]
                "
              >

                <div className="flex items-center gap-4">

                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-full
                      bg-gold/10
                      text-gold
                    "
                  >
                    <Phone size={20} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-cream/40">
                      WhatsApp
                    </p>

                    <h3 className="mt-1 text-lg font-medium tracking-wide">
                      +91 9820904680
                    </h3>
                  </div>

                </div>

                <ArrowUpRight className="text-gold" />

              </a>

              {/* WHATSAPP 2 */}
              <a
                href="https://wa.me/918976206424"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex
                  items-center
                  justify-between
                  border-b
                  border-gold-muted/15
                  p-6
                  transition-all
                  duration-300
                  hover:bg-cream/[0.04]
                "
              >

                <div className="flex items-center gap-4">

                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-full
                      bg-gold/10
                      text-gold
                    "
                  >
                    <Phone size={20} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-cream/40">
                      WhatsApp
                    </p>

                    <h3 className="mt-1 text-lg font-medium tracking-wide">
                      +91 89762 06424
                    </h3>
                  </div>

                </div>

                <ArrowUpRight className="text-gold" />

              </a>

              {/* EMAIL */}
              <a
                href="mailto:sugarcanefilmsandstudios@gmail.com"
                className="
                  flex
                  items-center
                  justify-between
                  border-b
                  border-gold-muted/15
                  p-6
                  transition-all
                  duration-300
                  hover:bg-cream/[0.04]
                "
              >

                <div className="flex items-center gap-4">

                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-full
                      bg-gold/10
                      text-gold
                    "
                  >
                    <Mail size={20} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-cream/40">
                      Email
                    </p>

                    <h3
                      className="
                        mt-1
                        break-all
                        text-sm
                        font-medium
                        tracking-wide

                        md:text-lg
                      "
                    >
                      sugarcanefilmsandstudios@gmail.com
                    </h3>
                  </div>

                </div>

                <ArrowUpRight className="text-gold" />

              </a>

              {/* LOCATION */}
              <a
                href="https://share.google/vOWHHgWubp198sObJ"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex
                  items-center
                  justify-between
                  p-6
                  transition-all
                  duration-300
                  hover:bg-cream/[0.04]
                "
              >

                <div className="flex items-start gap-4">

                  <div
                    className="
                      mt-1
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-full
                      bg-gold/10
                      text-gold
                    "
                  >
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-cream/40">
                      Studio
                    </p>

                    <h3
                      className="
                        mt-2
                        max-w-xl
                        text-sm
                        font-normal
                        tracking-wide
                        leading-relaxed
                        text-cream/75
                      "
                    >
                      Wadala, Mumbai  Premium cinematic
                      photo & film studio crafted for
                      portraits, reels and commercial shoots.
                    </h3>
                  </div>

                </div>

                <ArrowUpRight className="text-gold" />

              </a>

            </div>

          </motion.div>
        </div>
      </section>

    </main>
  );
}
