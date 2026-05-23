"use client";

import { motion } from "framer-motion";

const skills = [
  { label: "JavaScript", level: 80 },
  { label: "TypeScript", level: 65 },
  { label: "React / Next.js", level: 70 },
  { label: "Python", level: 75 },
  { label: "C / C++", level: 70 },
  { label: "Tailwind CSS", level: 85 },
  { label: "UI / UX Design", level: 78 },
  { label: "Git & GitHub", level: 75 },
];

const marquee = [
  "JavaScript",
  "TypeScript",
  "Python",
  "React",
  "Next.js",
  "C++",
  "Tailwind",
  "Figma",
  "Three.js",
  "Framer Motion",
  "Node.js",
  "MySQL",
];

export default function Stack() {
  return (
    <section id="stack" className="relative py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-white/50">02</span>
          <span className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-white/40 to-transparent" />
          <h2 className="font-mono text-sm uppercase tracking-[0.3em] text-white/70">
            Stack & Skills
          </h2>
        </div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-6 font-display text-3xl sm:text-5xl leading-tight max-w-3xl"
        >
          Tools I use to <span className="neon-text">turn ideas into pixels</span>.
        </motion.h3>

        <div className="grid lg:grid-cols-2 gap-6 mt-12">
          {/* Skill bars */}
          <div className="glass-card p-8">
            <div className="font-mono text-xs uppercase tracking-widest text-white/40 mb-6">
              proficiency.json
            </div>
            <ul className="space-y-5">
              {skills.map((s, i) => (
                <li key={s.label}>
                  <div className="flex justify-between text-sm font-mono mb-2">
                    <span className="text-white/80">{s.label}</span>
                    <span className="text-white/50">{s.level}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.05 * i, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-neon-cyan via-neon-violet to-neon-magenta"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties grid */}
          <div className="grid grid-cols-2 gap-4 content-start">
            {[
              {
                title: "Web Development",
                desc: "Modern, responsive, accessible interfaces.",
                icon: "⌬",
              },
              {
                title: "UI / UX Design",
                desc: "Clean, intentional, future-forward design.",
                icon: "✦",
              },
              {
                title: "Entrepreneurship",
                desc: "Building tiny products with big ideas.",
                icon: "◈",
              },
              {
                title: "Content Creation",
                desc: "Sharing the journey, building in public.",
                icon: "✱",
              },
            ].map((card) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card p-5"
              >
                <div className="text-3xl text-neon-cyan glow">{card.icon}</div>
                <div className="mt-3 font-display text-lg">{card.title}</div>
                <div className="mt-1 text-sm text-white/60">{card.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Marquee */}
        <div className="mt-14 relative overflow-hidden rounded-2xl border border-white/10 py-5 bg-white/[0.02]">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-950 to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-950 to-transparent z-10" />
          <div className="marquee-track gap-10 px-6 text-white/70 font-mono text-sm">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} className="whitespace-nowrap inline-flex items-center gap-3">
                <span className="text-neon-cyan">◇</span>
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
