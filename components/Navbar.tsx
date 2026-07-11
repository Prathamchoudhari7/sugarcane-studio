"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Menu, X } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-xl">
        <div className="relative mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 md:px-8">

          {/* LEFT */}
          <div className="flex items-center gap-8">

            {/* MOBILE MENU */}
            <button
              onClick={() => setMenuOpen(true)}
              className="flex items-center justify-center text-[#F4D03E] md:hidden"
            >
              <Menu size={30} strokeWidth={2.2} />
            </button>

            {/* DESKTOP MENU */}
            <nav className="hidden items-center gap-3 md:flex">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;

                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={`
                      rounded-full px-5 py-2.5 text-sm font-semibold uppercase tracking-[2px]
                      transition-all duration-300

                      ${
                        isActive
                          ? "bg-[#3A5C2A] text-white shadow-[0_0_20px_rgba(58,92,42,0.6)]"
                          : "text-white hover:bg-white/10 hover:text-[#F4D03E]"
                      }
                    `}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

          </div>

          {/* LOGO */}
          <div className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center">
            <Image
              src="/images/logo.png"
              alt="Sugarcane Films & Studios"
              width={150}
              height={60}
              priority
              className="h-auto w-[120px] md:w-[150px]"
            />
          </div>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-4 md:gap-5">

            <a
              href="https://wa.me/919820904680"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F4D03E] transition-all duration-300 hover:scale-110"
            >
              <FaWhatsapp className="text-[24px] md:text-[30px]" />
            </a>

            <a
              href="https://www.instagram.com/sugarcane.studios/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F4D03E] transition-all duration-300 hover:scale-110"
            >
              <FaInstagram className="text-[24px] md:text-[30px]" />
            </a>

          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`
          fixed top-0 left-0 z-[60] h-screen w-full bg-black/95 backdrop-blur-2xl transition-all duration-500
          ${menuOpen ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}
        `}
      >
        {/* TOP BAR */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={120}
            height={50}
            className="h-auto w-[110px]"
          />

          <button onClick={() => setMenuOpen(false)} className="text-[#F4D03E]">
            <X size={30} />
          </button>
        </div>

        {/* LINKS */}
        <div className="flex flex-col items-center justify-center gap-6 pt-24">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;

            return (
              <Link
                key={link.name}
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className={`
                  rounded-full px-8 py-4 text-lg font-semibold uppercase tracking-[3px]
                  transition-all duration-300

                  ${
                    isActive
                      ? "bg-[#3A5C2A] text-white shadow-[0_0_20px_rgba(58,92,42,0.6)]"
                      : "text-white hover:text-[#F4D03E]"
                  }
                `}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* SOCIAL */}
        <div className="absolute bottom-14 left-1/2 flex -translate-x-1/2 gap-10">
          <FaWhatsapp className="text-[#F4D03E] text-[34px]" />
          <FaInstagram className="text-[#F4D03E] text-[32px]" />
        </div>
      </div>
    </>
  );
}