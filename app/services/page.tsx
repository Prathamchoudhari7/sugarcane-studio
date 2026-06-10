"use client";

import { motion } from "framer-motion";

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
} from "lucide-react";

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">

      {/* ================= HERO ================= */}
      <section
        className="
          relative
          px-5
          pt-28
          pb-16

          md:px-10
          lg:px-20
          lg:pt-36
        "
      >

        {/* GLOW */}
        <div
          className="
            absolute
            left-1/2
            top-24
            h-[250px]
            w-[250px]
            -translate-x-1/2
            rounded-full
            bg-yellow-400/10
            blur-3xl
          "
        />

        <div className="relative z-10 mx-auto max-w-7xl">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="
              mb-5
              text-[10px]
              uppercase
              tracking-[6px]
              text-yellow-400
            "
          >
            What we offer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="
              max-w-5xl
              text-5xl
              font-semibold
              leading-[1.05]

              md:text-7xl
            "
          >
            Studio plans &{" "}

            <span className="italic text-yellow-400">
              services.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="
              mt-7
              max-w-2xl
              text-[15px]
              leading-7
              text-white/70

              md:text-lg
              md:leading-8
            "
          >
            A full cinematic content studio for
            portraits, reels, podcasts, fashion shoots,
            interviews and commercial production —
            all under one creative direction.
          </motion.p>

        </div>
      </section>

      {/* ================= OFFER CARD ================= */}
      <section
        className="
          px-5
          pb-16

          md:px-10
          lg:px-20
        "
      >

        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="
              relative
              overflow-hidden
              rounded-[36px]
              border
              border-yellow-400/20
              bg-gradient-to-br
              from-[#181300]
              to-black
              p-7
            "
          >

            {/* glow */}
            <div
              className="
                absolute
                right-0
                top-0
                h-40
                w-40
                rounded-full
                bg-yellow-400/10
                blur-3xl
              "
            />

            <p
              className="
                text-[10px]
                uppercase
                tracking-[5px]
                text-yellow-400
              "
            >
              Limited-time studio rent offer
            </p>

            <div
              className="
                mt-5
                flex
                flex-col
                gap-8

                md:flex-row
                md:items-end
                md:justify-between
              "
            >

              <div>

                <div className="flex items-end gap-2">

                  <h2
                    className="
                      text-6xl
                      font-bold
                      text-yellow-400
                    "
                  >
                    ₹999
                  </h2>

                  <span className="mb-2 text-white/50">
                    / hour
                  </span>

                </div>

                <p
                  className="
                    mt-4
                    max-w-xl
                    text-[14px]
                    leading-7
                    text-white/70
                  "
                >
                  Includes access to premium sets,
                  natural lighting setup, props,
                  makeup zone and creative ambience.
                </p>

              </div>

              <a
                href="https://wa.me/919820904680"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex
                  w-fit
                  items-center
                  gap-2
                  rounded-full
                  bg-yellow-400
                  px-7
                  py-4
                  font-semibold
                  text-black
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >
                Book on WhatsApp

                <ArrowUpRight size={18} />
              </a>

            </div>

          </motion.div>

        </div>
      </section>

      {/* ================= PACKAGES ================= */}
      <section
        className="
          px-5
          pb-20

          md:px-10
          lg:px-20
        "
      >

        <div className="mx-auto max-w-7xl">

          <div
            className="
              mb-10
              flex
              items-end
              justify-between
            "
          >

            <div>

              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[5px]
                  text-yellow-400
                "
              >
                Bundles
              </p>

              <h2 className="mt-3 text-4xl font-semibold">
                Rental packages
              </h2>

            </div>

            <p className="text-sm text-white/40">
              5 Slots
            </p>

          </div>

          <div
            className="
              grid
              gap-5

              md:grid-cols-2
              xl:grid-cols-3
            "
          >

            {[
              {
                hour: "2 HOURS",
                price: "₹1,999",
                desc: "Quick portrait session",
              },

              {
                hour: "4 HOURS",
                price: "₹3,999",
                desc: "Podcast / creator shoot",
              },

              {
                hour: "6 HOURS",
                price: "₹5,999",
                desc: "Fashion & brand reels",
              },

              {
                hour: "8 HOURS",
                price: "₹7,999",
                desc: "Full day creative production",
                popular: true,
              },

              {
                hour: "10 HOURS",
                price: "₹9,999",
                desc: "Cinema-grade campaign shoot",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className={`
                  relative
                  overflow-hidden
                  rounded-[30px]
                  border
                  p-6
                  transition-all
                  duration-300
                  hover:-translate-y-2

                  ${
                    item.popular
                      ? "border-yellow-400 bg-yellow-400 text-black"
                      : "border-white/10 bg-white/[0.03]"
                  }
                `}
              >

                {item.popular && (
                  <div
                    className="
                      absolute
                      right-4
                      top-4
                      rounded-full
                      bg-black
                      px-3
                      py-1
                      text-[10px]
                      font-semibold
                      uppercase
                      tracking-[3px]
                      text-yellow-400
                    "
                  >
                    Popular
                  </div>
                )}

                <p
                  className={`
                    text-[10px]
                    uppercase
                    tracking-[4px]

                    ${
                      item.popular
                        ? "text-black/70"
                        : "text-yellow-400"
                    }
                  `}
                >
                  {item.hour}
                </p>

                <h3 className="mt-4 text-5xl font-bold">
                  {item.price}
                </h3>

                <p
                  className={`
                    mt-4
                    text-sm
                    leading-7

                    ${
                      item.popular
                        ? "text-black/70"
                        : "text-white/60"
                    }
                  `}
                >
                  {item.desc}
                </p>

              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= WHAT WE DO ================= */}
      <section
        className="
          px-5
          pb-20

          md:px-10
          lg:px-20
        "
      >

        <div className="mx-auto max-w-7xl">

          <p
            className="
              text-[10px]
              uppercase
              tracking-[5px]
              text-yellow-400
            "
          >
            Full-service
          </p>

          <h2 className="mt-3 text-4xl font-semibold">
            What we do
          </h2>

          <div
            className="
              mt-10
              grid
              gap-5

              md:grid-cols-2
            "
          >

            {[
              {
                icon: Camera,
                title: "Photography",
                desc: "Portraits, maternity, fashion, products and cinematic editorial shoots.",
              },

              {
                icon: Video,
                title: "Videography",
                desc: "Reels, podcasts, interviews and premium commercial films.",
              },

              {
                icon: Clapperboard,
                title: "Production",
                desc: "Creative direction, concept planning and cinema-style execution.",
              },

              {
                icon: Building2,
                title: "Studio Rental",
                desc: "Rent our fully designed creative studio with lighting and props.",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="
                  rounded-[30px]
                  border
                  border-white/10
                  bg-white/[0.03]
                  p-7
                  backdrop-blur-xl
                "
              >

                <div
                  className="
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    bg-yellow-400/10
                    text-yellow-400
                  "
                >
                  <service.icon size={24} />
                </div>

                <h3 className="mt-6 text-2xl font-semibold">
                  {service.title}
                </h3>

                <p
                  className="
                    mt-4
                    text-[15px]
                    leading-7
                    text-white/65
                  "
                >
                  {service.desc}
                </p>

              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= INSIDE STUDIO ================= */}
      <section
        className="
          px-5
          pb-20

          md:px-10
          lg:px-20
        "
      >

        <div className="mx-auto max-w-7xl">

          <p
            className="
              text-[10px]
              uppercase
              tracking-[5px]
              text-yellow-400
            "
          >
            Inside the studio
          </p>

          <h2 className="mt-3 text-4xl font-semibold">
            What's included
          </h2>

          <div
            className="
              mt-10
              grid
              grid-cols-2
              gap-4

              lg:grid-cols-4
            "
          >

            {[
              {
                icon: Sparkles,
                text: "400 sq.ft creative studio",
              },

              {
                icon: Lightbulb,
                text: "Natural window lighting",
              },

              {
                icon: Wifi,
                text: "High-speed WiFi",
              },

              {
                icon: Speaker,
                text: "Bluetooth speakers",
              },

              {
                icon: Brush,
                text: "Makeup station",
              },

              {
                icon: Shirt,
                text: "Changing room",
              },

              {
                icon: Check,
                text: "Props & backdrops",
              },

              {
                icon: BriefcaseBusiness,
                text: "Commercial setup",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  p-4
                "
              >

                <div
                  className="
                    rounded-xl
                    bg-yellow-400/10
                    p-2
                    text-yellow-400
                  "
                >
                  <item.icon size={18} />
                </div>

                <p
                  className="
                    text-sm
                    leading-6
                    text-white/70
                  "
                >
                  {item.text}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= BOOKING INFO ================= */}
      <section
        className="
          px-5
          pb-24

          md:px-10
          lg:px-20
        "
      >

        <div
          className="
            mx-auto
            max-w-7xl
            rounded-[40px]
            border
            border-white/10
            bg-white/[0.03]
            p-6

            md:p-10
          "
        >

          <div
            className="
              flex
              items-center
              justify-between
            "
          >

            <div>

              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[5px]
                  text-yellow-400
                "
              >
                Please read
              </p>

              <h2 className="mt-3 text-4xl font-semibold">
                Booking info
              </h2>

            </div>

            <ChevronDown
              size={26}
              className="text-white/50"
            />

          </div>

          <div className="mt-10 space-y-5">

            {[
              "Minimum booking duration: 2 hours",
              "50% advance required to confirm slot",
              "Extra hour charges applicable",
              "Shoots beyond studio damage policy are chargeable",
              "Outside food allowed",
              "Lighting equipment included",
            ].map((rule, index) => (
              <div
                key={index}
                className="
                  flex
                  items-start
                  gap-3
                  border-b
                  border-white/10
                  pb-5
                "
              >

                <div className="mt-1 text-yellow-400">
                  <ShieldAlert size={16} />
                </div>

                <p
                  className="
                    text-[15px]
                    leading-7
                    text-white/70
                  "
                >
                  {rule}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section
        className="
          px-5
          pb-28

          md:px-10
          lg:px-20
        "
      >

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="
            relative
            mx-auto
            max-w-7xl
            overflow-hidden
            rounded-[40px]
            bg-yellow-400
            px-7
            py-14
            text-center
            text-black

            md:px-16
            md:py-20
          "
        >

          <div
            className="
              absolute
              right-0
              top-0
              h-52
              w-52
              rounded-full
              bg-white/30
              blur-3xl
            "
          />

          <Clock3
            size={32}
            className="mx-auto"
          />

          <h2
            className="
              mt-6
              text-4xl
              font-semibold

              md:text-6xl
            "
          >
            Come step into Sugarcane.
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-2xl
              text-[15px]
              leading-7
              text-black/70

              md:text-lg
            "
          >
            Book your creative slot today and
            shoot cinematic visuals with premium
            handcrafted sets.
          </p>

          <a
            href="https://wa.me/919820904680"
            target="_blank"
            rel="noopener noreferrer"
            className="
              mx-auto
              mt-8
              flex
              w-fit
              items-center
              gap-2
              rounded-full
              bg-black
              px-8
              py-4
              font-semibold
              text-white
              transition-all
              duration-300
              hover:scale-105
            "
          >
            Book your slot

            <ArrowUpRight size={18} />
          </a>

          <div
            className="
              mt-10
              flex
              flex-col
              items-center
              justify-center
              gap-4
              text-sm
              text-black/70

              md:flex-row
            "
          >

            <span>+91 9820904680</span>

            <span className="hidden md:block">
              •
            </span>

            <span>
              sugarcanefilmsandstudios@gmail.com
            </span>

          </div>

        </motion.div>
      </section>

    </main>
  );
}