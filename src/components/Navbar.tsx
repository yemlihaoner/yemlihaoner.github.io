import { useEffect, useState } from 'react';
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { assetUrl } from '../utils/assets';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'frames', label: 'Frames' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [active, setActive] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    setIsLight(document.documentElement.classList.contains('light'));

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const nextLight = !isLight;
    setIsLight(nextLight);
    const root = document.documentElement;
    if (nextLight) {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    try {
      localStorage.setItem('theme', nextLight ? 'light' : 'dark');
    } catch {
      // Ignore storage errors in private browsing.
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
      style={
        scrolled
          ? {
              backgroundColor: 'var(--glass)',
              borderColor: 'var(--border)',
            }
          : undefined
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#about"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight"
          aria-label="Yemliha Öner home"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold font-display transition-transform duration-200 group-hover:scale-105"
            style={{
              borderColor: 'var(--accent)',
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent)',
            }}
          >
            Y.
          </span>
          <span className="font-display text-base tracking-tight">{PROFILE.monogram}</span>
          <span
            className="hidden font-mono-tech text-[11px] sm:inline"
            style={{ color: 'var(--ink-subtle)' }}
          >
            / munich
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors"
                style={{
                  color: isActive ? 'var(--ink)' : 'var(--ink-muted)',
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors hover:opacity-90"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
            aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            title={isLight ? 'Darkroom mode' : 'Warm paper mode'}
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <a
            href={assetUrl(PROFILE.cvPath)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 sm:inline-flex"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            <FileDown className="h-3.5 w-3.5" />
            CV
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border md:hidden"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="border-t px-4 py-4 backdrop-blur-xl md:hidden"
          style={{
            backgroundColor: 'var(--bg-soft)',
            borderColor: 'var(--border)',
          }}
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors"
                style={{
                  color: active === item.id ? 'var(--accent)' : 'var(--ink)',
                  backgroundColor: active === item.id ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href={assetUrl(PROFILE.cvPath)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <FileDown className="h-4 w-4" />
              Download CV (PDF)
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
