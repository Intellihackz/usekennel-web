import { useEffect, useRef } from 'react';
import { LandingPage } from './components/LandingPage';
import { initSmoothScroll, runPageChoreography } from './engine/motion';

export function App() {
  const mainRef = useRef<HTMLElement>(null);
  const isNotFound = window.location.pathname !== '/' && window.location.pathname !== '';

  useEffect(() => {
    const cleanupScroll = initSmoothScroll();
    return () => {
      cleanupScroll();
    };
  }, []);

  useEffect(() => {
    const revert = runPageChoreography(mainRef.current);
    return revert;
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--ground)] text-[var(--ink)]">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Minimal Architectural Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--ground)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5">
          <a
            href="/"
            className="group flex items-baseline gap-3 py-2 text-left shrink-0 transition-opacity duration-200 hover:opacity-85"
          >
            <span className="font-display text-2xl font-black tracking-tight text-[var(--ink)]">
              KENNEL
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              usekennel.lol
            </span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-8">
            <a
              href="#capabilities"
              className="draw-link whitespace-nowrap py-1.5 font-mono text-xs uppercase tracking-wider text-[var(--muted)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              Guardrails
            </a>
            <button
              onClick={() => scrollToSection('install')}
              className="draw-link whitespace-nowrap py-1.5 font-mono text-xs uppercase tracking-wider text-[var(--ink)] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              Install CLI
            </button>
          </nav>
        </div>
      </header>

      <main id="main" ref={mainRef} tabIndex={-1}>
        {isNotFound ? (
          <section className="mx-auto max-w-4xl px-5 py-28 text-left space-y-6">
            <p className="font-mono text-xs text-[var(--accent)]">ERROR 404 // PID NOT FOUND</p>
            <h1 className="font-display text-6xl sm:text-8xl font-black text-[var(--ink)]">
              This route slipped its leash.
            </h1>
            <p className="max-w-md text-sm text-[var(--muted)]">
              The kennel you requested does not exist or has already been reaped.
            </p>
            <a
              href="/"
              className="flood-btn inline-flex items-center gap-2 rounded-[2px] border border-[var(--accent)] px-5 py-3 font-mono text-xs font-semibold text-[var(--accent)]"
            >
              Return to Overview
            </a>
          </section>
        ) : (
          <LandingPage onScrollToInstall={() => scrollToSection('install')} />
        )}
      </main>
    </div>
  );
}

export default App;
