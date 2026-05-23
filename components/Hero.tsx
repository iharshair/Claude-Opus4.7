"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const phrases = [
  "I build interfaces from the future.",
  "Code. Create. Compete. Repeat.",
  "Designing tomorrow, one pixel at a time.",
  "Student by day, builder by night.",
];

function useTypewriter(words: string[], speed = 60, pause = 1600) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, text.length + 1);
          setText(next);
          if (next === current) setTimeout(() => setDeleting(true), pause);
        } else {
          const next = current.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDeleting(false);
            setI((x) => x + 1);
          }
        }
      },
      deleting ? speed / 2 : speed
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(phrases);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] grid place-items-center overflow-hidden grid-bg"
    >
      {/* Glowing blobs */}
      <div className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-neon-violet/30 blur-3xl animate-pulse-glow" />
      <div className="absolute -bottom-32 -right-32 h-[460px] w-[460px] rounded-full bg-neon-cyan/30 blur-3xl animate-pulse-glow" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 flex justify-center"
        >
          <span className="chip">
            <span className="h-1.5 w-1.5 rounded-full bg-neon-lime animate-pulse" />
            v4.7 — Open to opportunities
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display text-[clamp(2.6rem,9vw,7.5rem)] font-bold leading-[0.95] tracking-tight"
        >
          <span className="block">Hey, I&apos;m</span>
          <span
            data-text="Harsh Waghmare"
            className="glitch neon-text block"
          >
            Harsh Waghmare
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 font-mono text-sm sm:text-base text-white/70 h-6"
        >
          <span className="text-neon-cyan">{">"}</span> {typed}
          <span className="ml-0.5 inline-block h-4 w-2 align-middle bg-neon-cyan animate-pulse" />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#about"
            className="group relative inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-sm
                       bg-white text-ink-950 hover:bg-neon-cyan transition-colors"
          >
            <span>Enter the portfolio</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#contact"
            className="neon-border inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-sm
                       text-white/90 hover:text-white"
          >
            Let&apos;s connect
          </a>
        </motion.div>

        {/* Floating stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-16 grid grid-cols-3 max-w-2xl mx-auto gap-3"
        >
          {[
            { k: "B.Tech", v: "CSE — IT" },
            { k: "Year 2", v: "Completed" },
            { k: "ADYPU", v: "Pune, IN" },
          ].map((s) => (
            <div
              key={s.k}
              className="glass px-4 py-3 text-left"
            >
              <div className="font-mono text-xs text-white/50">{s.k}</div>
              <div className="font-display text-base sm:text-lg">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-xs text-white/50"
      >
        <span>scroll</span>
        <div className="h-10 w-[1px] bg-gradient-to-b from-white/60 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
