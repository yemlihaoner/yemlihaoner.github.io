import { ArrowUp, Container } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer
      className="border-t py-8"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg-soft)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs sm:px-6">
        <div className="flex flex-wrap items-center gap-2" style={{ color: 'var(--ink-muted)' }}>
          <span className="font-display font-semibold" style={{ color: 'var(--ink)' }}>
            © {new Date().getFullYear()} {PROFILE.fullName}
          </span>
          <span style={{ color: 'var(--ink-subtle)' }}>·</span>
          <span className="inline-flex items-center gap-1 font-mono-tech text-[11px]">
            <Container className="h-3.5 w-3.5" style={{ color: 'var(--teal)' }} />
            Static build · Docker & GitHub Pages ready
          </span>
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-1 rounded-full border px-3 py-1 font-medium transition-colors hover:opacity-85"
          style={{
            borderColor: 'var(--border-strong)',
            color: 'var(--ink-muted)',
          }}
        >
          Top <ArrowUp className="h-3 w-3" />
        </a>
      </div>
    </footer>
  );
}
