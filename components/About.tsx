"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="01" title="About" />

        <div className="grid lg:grid-cols-12 gap-8 mt-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 glass-card p-8 sm:p-10"
          >
            <p className="font-display text-2xl sm:text-3xl leading-snug">
              I&apos;m a <span className="neon-text font-semibold">B.Tech CSE — Information Technology</span> student
              at <span className="text-white">Ajinkya D. Y. Patil University, Pune</span>, just done with my
              <span className="text-white"> second year</span>.
            </p>
            <p className="mt-6 text-white/70 leading-relaxed">
              I love everything where{" "}
              <span className="text-neon-cyan">logic meets creativity</span> — writing code,
              shaping pixels, kicking a football, sketching, and building tiny ideas into
              real things. Lately I&apos;ve been diving deep into web/product design,
              entrepreneurship, and creating content around my journey.
            </p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { k: "Course", v: "B.Tech CSE-IT" },
                { k: "Year", v: "3rd (incoming)" },
                { k: "Campus", v: "ADYPU, Pune" },
                { k: "Mode", v: "Always learning" },
              ].map((c) => (
                <div key={c.k} className="rounded-2xl border border-white/10 p-3 bg-white/[0.02]">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                    {c.k}
                  </div>
                  <div className="mt-1 text-sm">{c.v}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 grid gap-4"
          >
            <div className="glass-card p-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-violet glow grid place-items-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <div>
                  <div className="font-display text-lg">Coder</div>
                  <div className="text-xs text-white/50 font-mono">{"// crafting digital ideas"}</div>
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-neon-magenta to-neon-violet glow grid place-items-center text-xl">
                  ⚽
                </div>
                <div>
                  <div className="font-display text-lg">Footballer</div>
                  <div className="text-xs text-white/50 font-mono">{"// teamwork, hustle, grit"}</div>
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-neon-lime to-neon-cyan glow grid place-items-center text-xl">
                  ✦
                </div>
                <div>
                  <div className="font-display text-lg">Creator</div>
                  <div className="text-xs text-white/50 font-mono">{"// art, content, brands"}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-4"
    >
      <span className="font-mono text-xs text-white/50">{index}</span>
      <span className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-white/40 to-transparent" />
      <h2 className="font-display text-sm font-mono uppercase tracking-[0.3em] text-white/70">
        {title}
      </h2>
    </motion.div>
  );
}
