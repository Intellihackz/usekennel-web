import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface GuardrailItem {
  num: string;
  signal: string;
  title: string;
  summary: string;
  flag: string;
  mechanism: string;
  sequence: string[];
  accentLabel: string;
}

const GUARDRAILS: GuardrailItem[] = [
  {
    num: '01',
    signal: 'SIGKILL',
    title: 'Hard USD Spend Caps',
    summary:
      'Intercepts token and dollar telemetry on every stdout/API tick. Cross the ceiling and Kennel severs the process before your bill spikes.',
    flag: '--budget 0.50',
    mechanism: 'SPEND >= CAP → SIGTERM (1.5s) → SIGKILL',
    sequence: ['TRACK_TOKENS', 'SUM_USD_SPEND', 'BREACH_DETECTED', 'SEVER_PID'],
    accentLabel: 'BUDGET_ENFORCER',
  },
  {
    num: '02',
    signal: 'SIGSTOP',
    title: 'Freeze Runaway Loops Mid-Flight',
    summary:
      'Suspend a live OS process in place without losing state. Inspect its buffered output, then resume with SIGCONT or kill it cleanly.',
    flag: 'kennel pause <id>',
    mechanism: 'OPERATOR_FREEZE → process.kill(pid, SIGSTOP)',
    sequence: ['HOLD_MEMORY', 'HALT_SCHEDULER', 'INSPECT_LOGS', 'SIGCONT_OR_KILL'],
    accentLabel: 'STATE_FREEZER',
  },
  {
    num: '03',
    signal: 'SIGTERM',
    title: 'Deterministic Wall-Clock Leashes',
    summary:
      'Hung Playwright browsers, stalled MCP servers, and infinite retry loops never zombie your machine overnight.',
    flag: '--timeout 5m',
    mechanism: 'ELAPSED >= LIMIT → SIGTERM → SIGKILL',
    sequence: ['ARM_TIMER', 'MONITOR_HEARTBEAT', 'DEADLINE_HIT', 'REAP_TREE'],
    accentLabel: 'CLOCK_WATCHDOG',
  },
  {
    num: '04',
    signal: 'EXECVE',
    title: 'Zero-SDK Process Wrapper',
    summary:
      'No library imports or prompt hacks. Wraps Claude Code, Codex, Python scripts, Node bots, or shell pipelines by PID.',
    flag: 'kennel run -- <cmd>',
    mechanism: 'SPAWN_CHILD → PIPE_STDIO → LOG_JSONL',
    sequence: ['INJECT_ENV', 'ATTACH_PIPES', 'STREAM_SSE', 'PERSIST_RUN'],
    accentLabel: 'PID_ISOLATOR',
  },
];

export function GuardrailsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = GUARDRAILS[activeIdx];

  return (
    <section id="capabilities" className="bg-[#111316] border-t border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Column: Display Title + Live Signal Schematic */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
            <div data-reveal className="space-y-4">
              <h2 className="font-display text-5xl sm:text-6xl font-black text-[var(--ink)]">
                Guardrails that fire at the OS layer.
              </h2>
              <p className="text-sm leading-relaxed text-[var(--muted)] max-w-md">
                Prompt instructions get ignored when an agent panics. Kennel enforces every
                limit with real POSIX signals.
              </p>
            </div>

            {/* Interactive Signal Schematic Card */}
            <div
              data-reveal
              className="rounded-[2px] border border-[var(--line)] bg-[#0B0C0E] p-5 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-3 font-mono text-[11px]">
                <span className="text-[var(--accent)] font-semibold">
                  [{current.num}] {current.accentLabel}
                </span>
                <span className="text-[var(--muted)]">{current.signal}</span>
              </div>

              {/* 4-Node Signal Pipeline */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
                {current.sequence.map((step, i) => (
                  <div
                    key={step}
                    className={`rounded-[2px] border px-3 py-2.5 font-mono text-[11px] transition-colors duration-200 ${
                      i === current.sequence.length - 1
                        ? 'border-[var(--accent)]/70 bg-[var(--accent)]/10 text-[var(--ink)]'
                        : 'border-[var(--line)] bg-[#14161A] text-[var(--muted)]'
                    }`}
                  >
                    <div className="text-[9px] text-[var(--muted)] mb-0.5">
                      0{i + 1}
                    </div>
                    <div className="truncate font-medium">{step}</div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[var(--line)] pt-3 font-mono text-xs text-[var(--ink)] flex items-center justify-between gap-2">
                <span className="truncate text-[var(--muted)]">{current.mechanism}</span>
                <code className="shrink-0 text-[var(--accent)]">{current.flag}</code>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Guardrail Rows */}
          <div className="lg:col-span-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {GUARDRAILS.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`group relative w-full text-left py-7 pl-5 pr-4 transition-[padding,background-color] duration-200 hover:pl-6 cursor-pointer ${
                    isSelected ? 'bg-[#171A20]' : 'hover:bg-[#15171C]'
                  }`}
                >
                  {/* Left active/hover bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-1 bg-[var(--accent)] transition-transform duration-300 origin-top ${
                      isSelected ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'
                    }`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 font-mono text-xs">
                        <span className="text-[var(--muted)]">{item.num}</span>
                        <span
                          className={`rounded-[2px] border px-2 py-0.5 text-[10px] font-semibold tracking-wider ${
                            isSelected
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                              : 'border-[var(--line)] text-[var(--accent)]'
                          }`}
                        >
                          {item.signal}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold text-[var(--ink)]">
                        {item.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[var(--muted)] max-w-xl">
                        {item.summary}
                      </p>
                    </div>

                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 mt-1 transition-transform duration-300 ${
                        isSelected
                          ? 'text-[var(--accent)] translate-x-0.5 -translate-y-0.5'
                          : 'text-[var(--muted)] group-hover:text-[var(--ink)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
