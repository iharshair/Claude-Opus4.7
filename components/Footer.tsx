export default function Footer() {
  return (
    <footer className="relative py-12 px-6 border-t border-white/5">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-white/40">
        <div>© {new Date().getFullYear()} Harsh Waghmare — built from the future.</div>
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan animate-pulse" />
          designed & coded with care
        </div>
      </div>
    </footer>
  );
}
