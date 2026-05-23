"use client";

import { motion } from "framer-motion";

const links = [
  { label: "Email", value: "harsh@example.com", href: "mailto:harsh@example.com", icon: "✉" },
  { label: "GitHub", value: "@harshwaghmare", href: "https://github.com/", icon: "◇" },
  { label: "LinkedIn", value: "/in/harshwaghmare", href: "https://linkedin.com/", icon: "in" },
  { label: "Instagram", value: "@harsh.creates", href: "https://instagram.com/", icon: "◉" },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-white/50">04</span>
          <span className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-white/40 to-transparent" />
          <h2 className="font-mono text-sm uppercase tracking-[0.3em] text-white/70">
            Contact
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10 glass-card p-8 sm:p-12 relative overflow-hidden"
        >
          {/* Terminal header */}
          <div className="flex items-center gap-2 mb-6 font-mono text-xs text-white/40">
            <span className="h-3 w-3 rounded-full bg-red-500/70" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
            <span className="h-3 w-3 rounded-full bg-green-500/70" />
            <span className="ml-3">~/harsh — connect.sh</span>
          </div>

          <div className="font-mono text-sm text-white/80 leading-relaxed">
            <div>
              <span className="text-neon-cyan">harsh@portfolio</span>
              <span className="text-white/40">:</span>
              <span className="text-neon-magenta">~</span>
              <span className="text-white/40">$</span> say-hi --to harsh
            </div>
            <div className="mt-2 text-white/60">
              ↳ Initializing handshake<span className="animate-pulse">...</span>
            </div>
          </div>

          <h3 className="mt-8 font-display text-3xl sm:text-5xl leading-tight">
            Got an idea? Let&apos;s <span className="neon-text">build it together</span>.
          </h3>
          <p className="mt-4 text-white/65 max-w-xl">
            I&apos;m open to internships, collaborations, freelance design/dev, or just a
            chat about football, startups, and the weirdly beautiful corners of the web.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i }}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] px-5 py-4 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-neon-cyan/30 to-neon-magenta/30 border border-white/10 font-mono text-sm">
                    {l.icon}
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                      {l.label}
                    </div>
                    <div className="text-sm text-white">{l.value}</div>
                  </div>
                </div>
                <span className="text-white/40 group-hover:text-neon-cyan group-hover:translate-x-1 transition-all">
                  →
                </span>
              </motion.a>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-3 font-mono text-xs text-white/40">
            <span className="h-2 w-2 rounded-full bg-neon-lime animate-pulse" />
            currently available — Pune, India · UTC+5:30
          </div>
        </motion.div>
      </div>
    </section>
  );
}
