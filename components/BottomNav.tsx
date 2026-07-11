"use client";

import { usePathname, useRouter } from "next/navigation";
import { Inter } from "next/font/google";
import {
  House,
  ImageIcon,
  Briefcase,
  User,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["700"],
});

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div
      className={`
        fixed
        bottom-3
        left-1/2
        z-50
        flex
        md:hidden
        w-[92%]
        max-w-md
        -translate-x-1/2
        items-center
        justify-around
        rounded-2xl
        border 
        border-neutral-900/80
        bg-neutral-950/75
        px-4
        py-3
        backdrop-blur-xl
        shadow-2xl
        ${inter.className}
      `}
    >

      {/* HOME */}
      <button
        onClick={() => router.push("/")}
        className={`
          flex flex-col items-center group transition-colors duration-200
          ${pathname === "/" ? "text-yellow-400" : "text-neutral-400 hover:text-white"}
        `}
      >
        <House size={19} strokeWidth={pathname === "/" ? 2.5 : 2} />
        <span className="mt-1 text-[9px] font-bold tracking-[0.12em]">HOME</span>
      </button>

      {/* PORTFOLIO */}
      <button
        onClick={() => router.push("/portfolio")}
        className={`
          flex flex-col items-center group transition-colors duration-200
          ${pathname === "/portfolio" ? "text-yellow-400" : "text-neutral-400 hover:text-white"}
        `}
      >
        <ImageIcon size={19} strokeWidth={pathname === "/portfolio" ? 2.5 : 2} />
        <span className="mt-1 text-[9px] font-bold tracking-[0.12em]">PORTFOLIO</span>
      </button>

      {/* SERVICES */}
      <button
        onClick={() => router.push("/services")}
        className={`
          flex flex-col items-center group transition-colors duration-200
          ${pathname === "/services" ? "text-yellow-400" : "text-neutral-400 hover:text-white"}
        `}
      >
        <Briefcase size={19} strokeWidth={pathname === "/services" ? 2.5 : 2} />
        <span className="mt-1 text-[9px] font-bold tracking-[0.12em]">SERVICES</span>
      </button>

      {/* ABOUT */}
      <button
        onClick={() => router.push("/about")}
        className={`
          flex flex-col items-center group transition-colors duration-200
          ${pathname === "/about" ? "text-yellow-400" : "text-neutral-400 hover:text-white"}
        `}
      >
        <User size={19} strokeWidth={pathname === "/about" ? 2.5 : 2} />
        <span className="mt-1 text-[9px] font-bold tracking-[0.12em]">ABOUT</span>
      </button>

    </div>
  );
}