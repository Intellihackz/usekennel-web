import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../engine/motion';

gsap.registerPlugin(ScrollTrigger);

export function TetherInstrument() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTension, setScrollTension] = useState(0.22);
  const [idleSag, setIdleSag] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 90%',
      end: 'bottom 10%',
      onUpdate: (self) => {
        setScrollTension(0.18 + self.progress * 0.72);
      },
    });

    const update = (time: number) => {
      const amp = 4.5 * (1 - scrollTension);
      setIdleSag(Math.sin(time * 2.0) * amp);
    };
    gsap.ticker.add(update);

    return () => {
      trigger.kill();
      gsap.ticker.remove(update);
    };
  }, [scrollTension]);

  const baseSag = 36 + (1 - scrollTension) * 52 + idleSag;
  const controlY = Math.max(24, Math.min(104, baseSag));

  return (
    <div ref={containerRef} className="border-y border-[var(--line)] bg-[#0B0C0E] py-6">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] mb-2">
          <span>BUDGET ANCHOR</span>
          <span>OS SIGNAL TETHER</span>
          <span>LOCAL PID</span>
        </div>

        <svg
          viewBox="0 0 1000 100"
          className="w-full h-20 overflow-visible"
          aria-hidden="true"
        >
          <line
            x1="16"
            y1="36"
            x2="984"
            y2="36"
            stroke="rgba(242, 239, 233, 0.08)"
            strokeDasharray="6 6"
            strokeWidth="1"
          />
          <path
            d={`M 16 36 Q 500 ${controlY.toFixed(1)} 984 36`}
            fill="none"
            stroke={scrollTension > 0.72 ? '#FF4D00' : '#F2EFE9'}
            strokeWidth="2.5"
          />
          <rect x="6" y="26" width="20" height="20" rx="2" fill="#F2EFE9" />
          <circle cx="984" cy="36" r="9" fill="#FF4D00" />
        </svg>
      </div>
    </div>
  );
}
