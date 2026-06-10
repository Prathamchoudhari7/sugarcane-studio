"use client";

import { usePathname, useRouter } from "next/navigation";

import {
  House,
  ImageIcon,
  Briefcase,
  User,
} from "lucide-react";

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div
      className="
        fixed
        bottom-5
        left-1/2
        z-50
        flex
        md:hidden
        w-[92%]
        max-w-md
        -translate-x-1/2
        items-center
        justify-around
        rounded-3xl
        border border-white/10
        bg-white/10
        px-4
        py-4
        backdrop-blur-xl
        shadow-2xl
      "
    >

      {/* HOME */}
      <button
        onClick={() => router.push("/")}
        className={`
          flex flex-col items-center
          ${pathname === "/" ? "text-[#F4D03E]" : "text-white/70"}
        `}
      >
        <House size={20} />
        <span className="mt-1 text-[10px]">HOME</span>
      </button>

      {/* PORTFOLIO */}
      <button
        onClick={() => router.push("/portfolio")}
        className={`
          flex flex-col items-center
          ${pathname === "/portfolio" ? "text-[#F4D03E]" : "text-white/70"}
        `}
      >
        <ImageIcon size={20} />
        <span className="mt-1 text-[10px]">PORTFOLIO</span>
      </button>

      {/* SERVICES */}
      <button
        onClick={() => router.push("/services")}
        className={`
          flex flex-col items-center
          ${pathname === "/services" ? "text-[#F4D03E]" : "text-white/70"}
        `}
      >
        <Briefcase size={20} />
        <span className="mt-1 text-[10px]">SERVICES</span>
      </button>

      {/* ABOUT */}
      <button
        onClick={() => router.push("/about")}
        className={`
          flex flex-col items-center
          ${pathname === "/about" ? "text-[#F4D03E]" : "text-white/70"}
        `}
      >
        <User size={20} />
        <span className="mt-1 text-[10px]">ABOUT</span>
      </button>

    </div>
  );
}