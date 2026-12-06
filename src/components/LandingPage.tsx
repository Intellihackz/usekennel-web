import { useState } from 'react';
import { ArrowDown, Check, Copy } from 'lucide-react';
import type { KennelRun } from '../types';
import { GuardrailsSection } from './GuardrailsSection';
import { TetherInstrument } from './TetherInstrument';

interface LandingPageProps {
  onScrollToInstall: () => void;
}

const SETUP_RECIPES = [
  {
    id: 'clone',
    label: '1. Clone & Link',
    title: 'Clone from GitHub and link the CLI globally',
    cmd: 'git clone https://github.com/Intellihackz/usekennel.git\ncd usekennel\nnpm install && npm run build\nnpm link',
    note: 'Requires Node.js 20+. `npm link` registers the `kennel` command globally on your machine.',
  },
  {
    id: 'wrap',
    label: '2. Wrap Agent',
    title: 'Put any coding agent or bot on a leash',
    cmd: 'kennel run --name "pr-bot" --budget 1.00 --timeout 10m -- node agent.js\nkennel run --name "scraper" --budget 0.30 --timeout 2m -- python3 crawl.py',
    note: 'Kennel injects KENNEL_RUN_ID and KENNEL_BUDGET_USD, captures stdout/stderr, and sends SIGTERM -> SIGKILL if limits trip.',
  },
  {
    id: 'ui',
    label: '3. Control Plane',
    title: 'Launch the live local dashboard',
    cmd: 'kennel ui --port 4310\n# Open http://127.0.0.1:4310',
    note: 'Runs strictly on your local machine. Streams live logs over Server-Sent Events and lets you freeze, resume, or kill any active PID.',
  },
];

const CLI_FLAGS = [
  { flag: '--budget <usd>', desc: 'Max USD spend before SIGKILL (e.g. 0.50)' },
  { flag: '--timeout <dur>', desc: 'Max wall-clock runtime (e.g. 30s, 5m, 1h)' },
  { flag: '--name <label>', desc: 'Friendly identifier shown in list & UI' },
  { flag: '--cwd <dir>', desc: 'Working directory for the child process' },
];

export function LandingPage({ onScrollToInstall }: LandingPageProps) {
  const [copied, setCopied] = useState(false);
  const [copiedRecipe, setCopiedRecipe] = useState<string | null>(null);
  const [activeRecipe, setActiveRecipe] = useState('clone');

  const installCmd = 'git clone https://github.com/Intellihackz/usekennel.git && cd usekennel && npm install && npm run build && npm link';

  const handleCopy = () => {
    navigator.clipboard?.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleCopyRecipe = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedRecipe(id);
    setTimeout(() => setCopiedRecipe(null), 1800);
  };

  const currentRecipe = SETUP_RECIPES.find((r) => r.id === activeRecipe) ?? SETUP_RECIPES[0];

  return (
    <div className="bg-kennel-grid">
      {/* 1. Monumental Poster Hero (No terminal box) */}
      <section className="mx-auto max-w-6xl px-5 pt-12 pb-14 md:pt-20 md:pb-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1
              data-intro
              className="font-display text-[clamp(3.8rem,12vw,9.2rem)] font-black text-[var(--ink)]"
            >
              Put your AI agents{' '}
              <span className="text-[var(--accent)]">on a short leash.</span>
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-5 pb-2">
            <p
              data-intro
              className="text-base leading-relaxed text-[var(--muted)] sm:text-[17px]"
            >
              Autonomous scripts love infinite retry loops. Kennel wraps any local agent
              with hard USD spend caps, wall-clock timeouts, and an OS signal kill switch.
            </p>

            <div data-intro className="flex flex-wrap items-center gap-3">
              <button
                onClick={onScrollToInstall}
                className="group inline-flex items-center gap-2 rounded-[2px] bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-ink)] cursor-pointer"
              >
                <span className="roll">
                  <span>Install &amp; Run Locally</span>
                  <span aria-hidden="true">Install &amp; Run Locally</span>
                </span>
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Single-line CLI Install Strip */}
        <div
          data-intro
          className="mt-10 flex items-center justify-between gap-3 rounded-[2px] border border-[var(--line)] bg-[var(--surface)] px-4 py-3 font-mono text-xs sm:text-sm text-[var(--ink)]"
        >
          <div
            tabIndex={0}
            aria-label="Kennel CLI command"
            className="flex items-center gap-2.5 overflow-x-auto"
          >
            <span className="select-none text-[var(--accent)] font-bold">$</span>
            <span className="whitespace-nowrap">{installCmd}</span>
          </div>
          <button
            onClick={handleCopy}
            aria-label="Copy CLI command"
            className="shrink-0 rounded-[2px] border border-[var(--line)] bg-[#0E0F11] p-2 text-[var(--muted)] transition-transform duration-200 hover:scale-105 hover:border-[var(--accent)] hover:text-[var(--ink)] active:scale-95 cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[var(--ok)]" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        </div>
      </section>

      {/* 2. Signature Visual: Scroll-driven Physical Tether */}
      <section aria-hidden="true">
        <TetherInstrument />
      </section>

      {/* 3. Guardrails Switchboard */}
      <GuardrailsSection />

      {/* 4. Installation & Setup Guide */}
      <section id="install" className="border-t border-[var(--line)] bg-[#0E0F11]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div data-reveal className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-4xl sm:text-6xl font-black text-[var(--ink)]">
              Install &amp; Setup in 60 seconds.
            </h2>
            <p className="max-w-sm text-sm text-[var(--muted)]">
              Zero config files or cloud accounts required. Runs locally on Node.js 20+.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-7 border border-[var(--line)] bg-[var(--surface)] rounded-[2px] overflow-hidden">
              <div className="flex border-b border-[var(--line)] bg-[#121417]">
                {SETUP_RECIPES.map((recipe) => {
                  const isActive = recipe.id === currentRecipe.id;
                  return (
                    <button
                      key={recipe.id}
                      onClick={() => setActiveRecipe(recipe.id)}
                      className={`px-4 py-3 font-mono text-xs transition cursor-pointer border-b-2 ${
                        isActive
                          ? 'border-[var(--accent)] text-[var(--ink)] bg-[var(--surface)]'
                          : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {recipe.label}
                    </button>
                  );
                })}
              </div>

              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-[var(--ink)]">
                    {currentRecipe.title}
                  </h3>
                  <button
                    onClick={() => handleCopyRecipe(currentRecipe.id, currentRecipe.cmd)}
                    aria-label="Copy setup snippet"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-[var(--line)] bg-[#0E0F11] px-2.5 py-1.5 font-mono text-xs text-[var(--muted)] transition-transform duration-200 hover:scale-105 hover:border-[var(--accent)] hover:text-[var(--ink)] active:scale-95 cursor-pointer"
                  >
                    {copiedRecipe === currentRecipe.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--ok)]" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>

                <pre
                  tabIndex={0}
                  aria-label="Setup command"
                  className="overflow-x-auto rounded-[2px] border border-[var(--line)] bg-[#0B0C0E] p-4 font-mono text-xs leading-relaxed text-[#E6E2DA]"
                >
                  <code>{currentRecipe.cmd}</code>
                </pre>

                <p className="text-xs leading-relaxed text-[var(--muted)]">
                  {currentRecipe.note}
                </p>
              </div>
            </div>

            <div data-reveal className="lg:col-span-5 border border-[var(--line)] bg-[var(--surface)] rounded-[2px] p-5 flex flex-col justify-between">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] mb-4">
                  CLI Flags &amp; Signals
                </h3>
                <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                  {CLI_FLAGS.map((item) => (
                    <div key={item.flag} className="py-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <code className="font-mono text-xs text-[var(--ink)]">{item.flag}</code>
                      <span className="text-xs text-[var(--muted)]">{item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 font-mono text-xs text-[var(--muted)] space-y-1">
                <div>
                  <span className="text-[var(--ink)]">kennel list</span>: inspect active &amp; past runs
                </div>
                <div>
                  <span className="text-[var(--ink)]">kennel pause / resume / kill &lt;id&gt;</span>: send OS signals
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Monumental Wordmark Footer */}
      <footer className="border-t border-[var(--line)] bg-[#0B0C0E] pt-14 pb-10">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-10 border-b border-[var(--line)]">
            <div className="space-y-2">
              <p className="font-mono text-xs text-[var(--muted)]">
                LOCAL CONTROL PLANE FOR AUTONOMOUS AGENTS
              </p>
              <p className="text-sm text-[var(--muted)]">
                MIT Licensed. Runs 100% locally on Node.js with zero cloud telemetry.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <button
                onClick={onScrollToInstall}
                className="draw-link inline-flex items-center py-2 font-mono text-xs text-[var(--ink)] cursor-pointer"
              >
                INSTALL CLI
              </button>
              <a
                href="#main"
                className="draw-link inline-flex items-center py-2 font-mono text-xs text-[var(--muted)]"
              >
                BACK TO TOP
              </a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pt-8 font-display text-[clamp(3.5rem,14vw,11rem)] font-black tracking-tight text-[var(--ink)]/90 leading-[0.82] select-none"
          >
            USEKENNEL.LOL
          </div>
        </div>
      </footer>
    </div>
  );
}

export function StatusPill({ status }: { status: KennelRun['status'] }) {
  const styles: Record<KennelRun['status'], string> = {
    running: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
    paused: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
    completed: 'border-[var(--line)] bg-[#1D2026] text-[#D6D3CD]',
    killed: 'border-[#FF4D00]/50 bg-[#FF4D00]/15 text-[#FF7A45]',
    budget_exceeded: 'border-[#FF4D00]/50 bg-[#FF4D00]/15 text-[#FF7A45]',
    timeout_exceeded: 'border-amber-500/50 bg-amber-500/15 text-amber-300',
    failed: 'border-rose-500/40 bg-rose-500/15 text-rose-300',
  };

  const labels: Record<KennelRun['status'], string> = {
    running: 'RUNNING',
    paused: 'PAUSED',
    completed: 'COMPLETED',
    killed: 'KILLED',
    budget_exceeded: 'BUDGET CAP',
    timeout_exceeded: 'TIMED OUT',
    failed: 'FAILED',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${styles[status]}`}
    >
      {status === 'running' && (
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
      )}
      {labels[status]}
    </span>
  );
}
