"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";

type Hobby = {
  emoji: string;
  title: string;
  tagline: string;
  body: string;
  tint: string;
};

const HOBBIES: Hobby[] = [
  {
    emoji: "💻",
    title: "Coding",
    tagline: "Logic, loops & late-night builds",
    body: "From algorithms to interfaces — I love bringing ideas to life with code, especially building things on the web.",
    tint: "from-neon-cyan/30 to-neon-violet/30",
  },
  {
    emoji: "⚽",
    title: "Football",
    tagline: "On the pitch, in the zone",
    body: "Football teaches me discipline, teamwork, and reading the game — the same instincts I bring to building products.",
    tint: "from-neon-lime/30 to-neon-cyan/30",
  },
  {
    emoji: "🎨",
    title: "Drawing",
    tagline: "From paper to pixels",
    body: "Sketching is my reset. It sharpens how I see — composition, detail, balance — and feeds straight into my design work.",
    tint: "from-neon-magenta/30 to-neon-violet/30",
  },
  {
    emoji: "🚀",
    title: "Entrepreneurship",
    tagline: "Tiny ideas, big bets",
    body: "I love the messy zero-to-one — spotting problems, prototyping fast, and learning what people actually want.",
    tint: "from-neon-violet/30 to-neon-magenta/30",
  },
  {
    emoji: "🎬",
    title: "Content Creation",
    tagline: "Building in public",
    body: "Documenting the process — code, design, college life — and turning it into stories that resonate.",
    tint: "from-neon-cyan/30 to-neon-magenta/30",
  },
  {
    emoji: "📚",
    title: "Always learning",
    tagline: "More inputs, more output",
    body: "Whether it's a new language, framework, or business idea, I&apos;m wired to keep leveling up.",
    tint: "from-neon-lime/30 to-neon-violet/30",
  },
];

function TiltCard({ hobby, index }: { hobby: Hobby; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useTransform(my, [-0.5, 0.5], [8, -8]);
  const ry = useTransform(mx, [-0.5, 0.5], [-8, 8]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    mx.set(x);
    my.set(y);
    ref.current!.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    ref.current!.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55, delay: 0.05 * index }}
      className="glass-card p-6 sm:p-7 group cursor-none"
      data-cursor="hover"
    >
      <div className={`absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${hobby.tint} blur-2xl`} />

      <div className="flex items-start justify-between">
        <div className="text-4xl">{hobby.emoji}</div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
          0{index + 1}
        </span>
      </div>

      <h3 className="mt-5 font-display text-xl sm:text-2xl">{hobby.title}</h3>
      <p className="mt-1 text-xs font-mono text-neon-cyan">{hobby.tagline}</p>
      <p className="mt-4 text-sm text-white/65 leading-relaxed">{hobby.body}</p>

      <div className="mt-6 flex items-center justify-between">
        <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        <span className="ml-4 font-mono text-xs text-white/40 group-hover:text-white transition-colors">
          ↗ explore
        </span>
      </div>
    </motion.div>
  );
}

export default function Hobbies() {
  return (
    <section id="hobbies" className="relative py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-white/50">03</span>
          <span className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-white/40 to-transparent" />
          <h2 className="font-mono text-sm uppercase tracking-[0.3em] text-white/70">
            Hobbies & Passions
          </h2>
        </div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-6 font-display text-3xl sm:text-5xl leading-tight max-w-3xl"
        >
          A multi-track <span className="neon-text">life</span> — code, sport, art, business.
        </motion.h3>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HOBBIES.map((h, i) => (
            <TiltCard key={h.title} hobby={h} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
