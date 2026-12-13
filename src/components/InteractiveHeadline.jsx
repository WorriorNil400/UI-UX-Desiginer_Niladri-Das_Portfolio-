import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const DECORATIVE_STYLES = [
  {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontStyle: 'italic',
    fontWeight: 700,
    tilt: '-4deg',
    color: '#6ee7b7',
  },
  {
    fontFamily: "'Syne', sans-serif",
    fontStyle: 'normal',
    fontWeight: 800,
    tilt: '3deg',
    color: '#ecfdf5',
  },
  {
    fontFamily: "'Instrument Serif', Georgia, serif",
    fontStyle: 'italic',
    fontWeight: 400,
    tilt: '-3deg',
    color: '#34d399',
  },
  {
    fontFamily: "'JetBrains Mono', monospace",
    fontStyle: 'normal',
    fontWeight: 700,
    tilt: '4deg',
    color: '#a7f3d0',
  },
];

export default function InteractiveHeadline({
  text,
  as: Tag = 'h1',
  variant = 'hero',
  className = '',
  style = {},
}) {
  const [activeIdx, setActiveIdx] = useState(null);
  const [waveIdx, setWaveIdx] = useState(null);
  const containerRef = useRef(null);
  const waveTimersRef = useRef([]);

  const clearWaveTimers = useCallback(() => {
    waveTimersRef.current.forEach((id) => clearTimeout(id));
    waveTimersRef.current = [];
  }, []);

  useEffect(() => clearWaveTimers, [clearWaveTimers]);

  const words = useMemo(() => {
    const raw = String(text || '').trim();
    if (!raw) return [];
    let runningIndex = 0;
    return raw.split(/\s+/).map((word) => {
      const chars = Array.from(word).map((ch) => {
        const idx = runningIndex;
        runningIndex += 1;
        return { ch, idx };
      });
      runningIndex += 1; // space index gap
      return chars;
    });
  }, [text]);

  const totalCharCount = useMemo(
    () => words.reduce((acc, w) => Math.max(acc, w[w.length - 1]?.idx ?? 0), 0) + 1,
    [words]
  );

  // Touch-friendly sequential wave ripple on tap for mobile/tablet
  const triggerTouchWave = useCallback(
    (startIdx) => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;
      clearWaveTimers();

      const steps = 6;
      for (let step = 0; step < steps; step++) {
        const target = (startIdx + step) % Math.max(totalCharCount, 1);
        const t1 = setTimeout(() => setWaveIdx(target), step * 85);
        waveTimersRef.current.push(t1);
      }
      const endTimer = setTimeout(() => setWaveIdx(null), steps * 85 + 220);
      waveTimersRef.current.push(endTimer);
    },
    [clearWaveTimers, totalCharCount]
  );

  const handleTouchMove = useCallback((e) => {
    const touch = e.touches?.[0];
    if (!touch) return;
    const el = document.elementFromPoint(touch.clientX, touch.clientY);
    const charEl = el?.closest?.('[data-kinetic-idx]');
    if (charEl) {
      const idx = Number(charEl.getAttribute('data-kinetic-idx'));
      if (!Number.isNaN(idx)) setActiveIdx(idx);
    }
  }, []);

  return (
    <Tag
      ref={containerRef}
      className={`kinetic-headline kinetic-headline--${variant} ${className}`}
      style={style}
      aria-label={text}
      onPointerLeave={() => setActiveIdx(null)}
      onTouchMove={handleTouchMove}
      onTouchEnd={() => setActiveIdx(null)}
    >
      {words.map((chars, wordIdx) => (
        <span key={wordIdx} className="kinetic-word" aria-hidden="true">
          {chars.map(({ ch, idx }) => {
            const isActive = activeIdx === idx || waveIdx === idx;
            const deco = DECORATIVE_STYLES[idx % DECORATIVE_STYLES.length];
            return (
              <span
                key={idx}
                data-kinetic-idx={idx}
                className={`kinetic-char ${isActive ? 'is-active' : ''}`}
                style={
                  isActive
                    ? {
                        '--deco-font': deco.fontFamily,
                        '--deco-style': deco.fontStyle,
                        '--deco-weight': deco.fontWeight,
                        '--deco-tilt': deco.tilt,
                        '--deco-color': deco.color,
                      }
                    : undefined
                }
                onPointerEnter={() => setActiveIdx(idx)}
                onPointerLeave={() => setActiveIdx((prev) => (prev === idx ? null : prev))}
                onClick={(e) => {
                  // On touch devices (coarse pointer), tapping a letter ripples a crisp transformation wave
                  if (window.matchMedia('(hover: none)').matches || e.detail === 0) {
                    triggerTouchWave(idx);
                  }
                }}
              >
                {/* Invisible base character locks exact width/height/baseline to prevent layout shift */}
                <span className="kinetic-char-ghost">{ch}</span>
                {/* Visible animated glyph */}
                <span className="kinetic-char-glyph">{ch}</span>
              </span>
            );
          })}
          {wordIdx < words.length - 1 && <span className="kinetic-space">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}
