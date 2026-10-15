"use client";

import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Inter } from "next/font/google";
import {
  House,
  ImageIcon,
  Briefcase,
  Package,
  User,
} from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["700"],
});

const navItems = [
  { name: "Home", path: "/", icon: House },
  { name: "Portfolio", path: "/portfolio", icon: ImageIcon },
  { name: "Plans", path: "/plans", icon: Package },
  { name: "Services", path: "/services", icon: Briefcase },
  { name: "About", path: "/about", icon: User },
];

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div
      id="site-bottomnav"
      className={`
        fixed bottom-3 left-1/2 z-50 flex md:hidden w-[92%] max-w-md
        -translate-x-1/2 items-center justify-around rounded-full
        border border-cream-line bg-cream/92 px-4 py-3.5
        shadow-soft backdrop-blur-md
        ${inter.className}
      `}
    >
      {navItems.map(({ name, path, icon: Icon }) => {
        const isActive = pathname === path;

        return (
          <button
            key={name}
            onClick={() => router.push(path)}
            className="relative flex flex-col items-center gap-1"
          >
            {isActive && (
              <motion.span
                layoutId="bottom-nav-dot"
                className="absolute -top-2 h-1 w-1 rounded-full bg-green-deep"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}

            <Icon
              size={19}
              strokeWidth={isActive ? 2.4 : 1.8}
              className={`transition-colors duration-300 ${
                isActive ? "text-green-deep" : "text-ink/40"
              }`}
            />

            <span
              className={`text-[9px] font-bold tracking-[0.12em] transition-colors duration-300 ${
                isActive ? "text-green-deep" : "text-ink/40"
              }`}
            >
              {name.toUpperCase()}
            </span>
          </button>
        );
      })}
    </div>
  );
}
