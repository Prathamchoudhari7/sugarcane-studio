"use client";

import Image from "next/image";
import { Cormorant_Garamond, Inter } from "next/font/google";
import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import { motion } from "framer-motion";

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

export default function AboutPage() {
  return (
    <main className={`min-h-screen bg-black text-white antialiased overflow-hidden selection:bg-yellow-400 selection:text-black ${inter.className}`}>

      {/* TOP GRADIENT */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.08),transparent_45%)] pointer-events-none" />

      {/* MAIN CONTAINER */}
      <section
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-5
          pt-28
          pb-32

          md:px-10
          lg:px-16
        "
      >

        {/* HERO SECTION */}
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
                text-yellow-400
              "
            >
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
              Sweet stories.
              <br />

              <span className="italic font-normal text-yellow-400">
                Sharp frames.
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
                text-neutral-400
                md:text-base
              "
            >
              A boutique photo & film studio crafting
              premium visuals for brands, portraits,
              reels and cinematic campaigns.
              Every frame is designed with emotion,
              lighting and storytelling in mind.
            </p>

            {/* STATS */}
            <div
              className="
                mt-10
                grid
                grid-cols-3
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
              "
            >

              <div className="border-r border-white/10 p-5 text-center">
                <h3 className="text-3xl font-bold text-yellow-400">
                  150+
                </h3>

                <p className="mt-2 text-[10px] font-bold tracking-widest text-white/50 uppercase">
                  Shoots
                </p>
              </div>

              <div className="border-r border-white/10 p-5 text-center">
                <h3 className="text-3xl font-bold text-yellow-400">
                  6
                </h3>

                <p className="mt-2 text-[10px] font-bold tracking-widest text-white/50 uppercase">
                  Sets
                </p>
              </div>

              <div className="p-5 text-center">
                <h3 className="text-3xl font-bold text-yellow-400">
                  ₹999
                </h3>

                <p className="mt-2 text-[10px] font-bold tracking-widest text-white/50 uppercase">
                  Per Hour
                </p>
              </div>

            </div>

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
                rounded-[36px]
                bg-yellow-400/20
                blur-3xl
                pointer-events-none
              "
            />

            <div
              className="
                relative
                overflow-hidden
                rounded-[36px]
                border
                border-white/10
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
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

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
                    text-yellow-400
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
                      className={`
                        text-3xl
                        font-light
                        tracking-tight

                        md:text-5xl
                        ${cormorant.className}
                      `}
                    >
                      Siddhesh{" "}
                      <span className="italic font-normal text-yellow-400">
                        Dalvi.
                      </span>
                    </h2>
                  </div>

                  <div className="text-right">
                    <h3 className="text-3xl font-bold text-yellow-400">
                      150+
                    </h3>

                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">
                      Shoots
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

        {/* PHILOSOPHY */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-28"
        >

          <p
            className="
              mb-5
              text-[10px]
              font-bold
              uppercase
              tracking-[0.25em]
              text-yellow-400
            "
          >
            Philosophy
          </p>

          <h2
            className={`
              max-w-3xl
              text-4xl
              font-light
              tracking-tight
              leading-tight

              md:text-6xl
              ${cormorant.className}
            `}
          >
            Three things we{" "}
            <span className="italic font-normal text-yellow-400">
              promise.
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

            {[
              {
                title: "Creative Direction",
                text: "Every project is designed with storytelling, cinematic lighting and premium visual flow.",
              },

              {
                title: "Studio Experience",
                text: "Warm sets, premium ambience and crafted aesthetics that feel like cinema.",
              },

              {
                title: "Color & Emotion",
                text: "We don’t just shoot visuals — we create frames people remember.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="
                  rounded-[28px]
                  border
                  border-white/10
                  bg-white/[0.03]
                  p-7
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:border-yellow-400/30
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
                    bg-yellow-400
                    text-black
                    font-bold
                    text-sm
                  "
                >
                  0{index + 1}
                </div>

                <h3 className={`mt-6 text-2xl font-light tracking-tight text-neutral-100 ${cormorant.className}`}>
                  {item.title}
                </h3>

                <p className="mt-4 text-[14px] font-normal tracking-wide leading-relaxed text-white/55">
                  {item.text}
                </p>

              </div>
            ))}

          </div>

        </motion.div>

        {/* CONTACT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-28"
        >

          <p
            className="
              mb-5
              text-[10px]
              font-bold
              uppercase
              tracking-[0.25em]
              text-yellow-400
            "
          >
            Get In Touch
          </p>

          <h2
            className={`
              text-4xl
              font-light
              tracking-tight

              md:text-6xl
              ${cormorant.className}
            `}
          >
            Say hello to{" "}
            <span className="italic font-normal text-yellow-400">
              Sugarcane.
            </span>
          </h2>

          {/* CONTACT BOX */}
          <div
            className="
              mt-12
              overflow-hidden
              rounded-[34px]
              border
              border-white/10
              bg-white/[0.03]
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
                border-white/10
                p-6
                transition-all
                duration-300
                hover:bg-white/[0.04]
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
                    bg-yellow-400/10
                    text-yellow-400
                  "
                >
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                    WhatsApp
                  </p>

                  <h3 className="mt-1 text-lg font-medium tracking-wide">
                    +91 9820904680
                  </h3>
                </div>

              </div>

              <ArrowUpRight className="text-yellow-400" />

            </a>

            {/* EMAIL */}
            <a
              href="mailto:sugarcanefilmsandstudios@gmail.com"
              className="
                flex
                items-center
                justify-between
                border-b
                border-white/10
                p-6
                transition-all
                duration-300
                hover:bg-white/[0.04]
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
                    bg-yellow-400/10
                    text-yellow-400
                  "
                >
                  <Mail size={20} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">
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

              <ArrowUpRight className="text-yellow-400" />

            </a>

            {/* LOCATION */}
            <a
              href="https://share.google/67ddtlaWN5qjuJAm7"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex
                items-center
                justify-between
                p-6
                transition-all
                duration-300
                hover:bg-white/[0.04]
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
                    bg-yellow-400/10
                    text-yellow-400
                  "
                >
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">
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
                      text-white/80
                    "
                  >
                    Wadala, Mumbai — Premium cinematic
                    photo & film studio crafted for
                    portraits, reels and commercial shoots.
                  </h3>
                </div>

              </div>

              <ArrowUpRight className="text-yellow-400" />

            </a>

          </div>

        </motion.div>

      </section>

    </main>
  );
}