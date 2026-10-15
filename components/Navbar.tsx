"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";

import { Menu, X } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Plans", path: "/plans" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
];

const menuListVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.15 },
  },
};

const menuLinkVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* NAVBAR  off-white, not the dark stage color: gold text has too
          little contrast on a light bar, so the accent here is green-deep,
          same as every other cream ("gallery") surface on the site. */}
      <header
        id="site-navbar"
        className="fixed top-0 left-0 z-50 w-full border-b border-cream-line bg-cream/92 shadow-soft backdrop-blur-md"
      >
        <div className="relative mx-auto flex h-[84px] max-w-7xl items-center justify-between px-5 md:px-10">

          {/* LEFT */}
          <div className="flex items-center gap-8">

            {/* MOBILE MENU TOGGLE */}
            <button
              onClick={() => setMenuOpen(true)}
              className="flex items-center justify-center text-green-deep transition-all duration-300 hover:scale-110 hover:text-gold md:hidden"
              aria-label="Open menu"
            >
              <Menu size={26} strokeWidth={2} />
            </button>

            {/* DESKTOP MENU */}
            <nav className="hidden items-center gap-1 font-body md:flex">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;

                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={`
                      relative px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em]
                      transition-colors duration-300

                      ${isActive ? "text-gold" : "text-ink/55 hover:text-gold"}
                    `}
                  >
                    {link.name}

                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-0.5 left-4 right-4 h-[1.5px] bg-gold"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

          </div>

          {/* LOGO */}
          <Link
            href="/"
            className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center"
            style={{ filter: "drop-shadow(0 4px 14px rgba(18,25,13,0.12))" }}
          >
            <Image
              id="navbar-logo-target"
              src="/images/logo.png"
              alt="Sugarcane Films & Studios"
              width={160}
              height={64}
              priority
              className="h-auto w-[128px] md:w-[152px]"
            />
          </Link>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-5 md:gap-6">

            <a
              href="https://wa.me/919820904680"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="text-gold-muted transition-all duration-300 hover:scale-110 hover:text-gold"
            >
              <FaWhatsapp className="text-[22px] md:text-[26px]" />
            </a>

            <a
              href="https://www.instagram.com/sugarcane.studios/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sugarcane on Instagram"
              className="text-gold-muted transition-all duration-300 hover:scale-110 hover:text-gold"
            >
              <FaInstagram className="text-[22px] md:text-[26px]" />
            </a>

          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed top-0 left-0 z-[60] h-screen w-full bg-cream/98 backdrop-blur-2xl"
          >
            {/* TOP BAR */}
            <div className="flex items-center justify-between border-b border-cream-line px-5 py-6">
              <Image
                src="/images/logo.png"
                alt="Sugarcane Films & Studios"
                width={120}
                height={50}
                className="h-auto w-[104px]"
              />

              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="text-green-deep transition-all duration-300 hover:scale-110 hover:text-gold"
              >
                <X size={28} />
              </button>
            </div>

            {/* LINKS */}
            <motion.div
              variants={menuListVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center justify-center gap-9 pt-24"
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.path;

                return (
                  <motion.div key={link.name} variants={menuLinkVariants}>
                    <Link
                      href={link.path}
                      onClick={() => setMenuOpen(false)}
                      className={`
                        font-display text-[32px] italic font-normal tracking-tight
                        transition-colors duration-300

                        ${isActive ? "text-gold" : "text-ink/75 hover:text-gold"}
                      `}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* SOCIAL */}
            <div className="absolute bottom-14 left-1/2 flex -translate-x-1/2 gap-10">
              <a
                href="https://wa.me/919820904680"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="text-gold-muted transition-colors duration-300 hover:text-gold"
              >
                <FaWhatsapp className="text-[30px]" />
              </a>

              <a
                href="https://www.instagram.com/sugarcane.studios/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sugarcane on Instagram"
                className="text-gold-muted transition-colors duration-300 hover:text-gold"
              >
                <FaInstagram className="text-[28px]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
