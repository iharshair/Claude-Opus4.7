"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

const items = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#hobbies", label: "Hobbies" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 80], [0.0, 1]);
  const y = useTransform(scrollY, [0, 80], [-12, 0]);

  return (
    <motion.nav
      style={{ opacity, y }}
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2"
    >
      <div className="glass neon-border flex items-center gap-1 px-2 py-2 rounded-full">
        <Link
          href="#home"
          className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-mono"
        >
          <span className="h-2 w-2 rounded-full bg-neon-cyan shadow-[0_0_12px] shadow-neon-cyan animate-pulse" />
          <span className="hidden sm:inline">HW</span>
        </Link>
        <ul className="flex items-center gap-1">
          {items.map((it) => (
            <li key={it.href}>
              <a
                href={it.href}
                className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-mono text-white/70 hover:text-white hover:bg-white/5 transition-colors"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}
