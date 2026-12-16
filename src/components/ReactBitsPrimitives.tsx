import React, { useEffect, useRef, useState } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* -------------------------------------------------------------------------- */
/* 1. SplitText — Staggered word reveal with smooth settling curve            */
/* -------------------------------------------------------------------------- */
interface SplitTextProps {
  text: string;
  className?: string;
  delayStepMs?: number;
  baseDelayMs?: number;
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  delayStepMs = 45,
  baseDelayMs = 0,
}) => {
  const words = text.split(' ');
  return (
    <span className={className} aria-label={text}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span
            aria-hidden="true"
            className="rb-word-reveal"
            style={{ animationDelay: `${baseDelayMs + idx * delayStepMs}ms` }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. SpotlightCard — Cursor-following warm radial light across surface       */
/* -------------------------------------------------------------------------- */
interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  spotlightColor?: string;
  children: React.ReactNode;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  spotlightColor = 'rgba(115, 61, 217, 0.11)',
  className = '',
  children,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || prefersReducedMotion()) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => !prefersReducedMotion() && setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-colors duration-200 hover:border-[#733DD9]/40 ${className}`}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. MagnetButton — Tactile pointer-tracking micro-physics button            */
/* -------------------------------------------------------------------------- */
interface MagnetButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  children: React.ReactNode;
}

export const MagnetButton: React.FC<MagnetButtonProps> = ({
  strength = 0.24,
  className = '',
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (!btnRef.current || prefersReducedMotion()) return;
    const rect = btnRef.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const clampedX = Math.max(-10, Math.min(10, relX * strength));
    const clampedY = Math.max(-6, Math.min(6, relY * strength));
    setOffset({ x: clampedX, y: clampedY });
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 80ms linear',
      }}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. TiltedPanel — Gentle 3D perspective tilt on hover                       */
/* -------------------------------------------------------------------------- */
interface TiltedPanelProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export const TiltedPanel: React.FC<TiltedPanelProps> = ({
  children,
  className = '',
  maxTilt = 4,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || prefersReducedMotion()) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * maxTilt * 2).toFixed(2)),
      ry: Number((px * maxTilt * 2).toFixed(2)),
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, active: false })}
      className={className}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
          tilt.active ? 1.01 : 1
        })`,
        transition: tilt.active
          ? 'transform 90ms ease-out'
          : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. CountUpNumber — Smooth viewport-triggered tabular counter               */
/* -------------------------------------------------------------------------- */
interface CountUpNumberProps {
  end: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  end,
  suffix = '',
  durationMs = 850,
  className = '',
}) => {
  const [value, setValue] = useState(end);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    setValue(end);
  }, [end]);

  useEffect(() => {
    const el = elRef.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const startTime = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - startTime) / durationMs);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * end));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, durationMs]);

  return (
    <span ref={elRef} className={`tabular-nums ${className}`}>
      {value}
      {suffix}
    </span>
  );
};
