import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, Sparkles } from 'lucide-react';

export default function WorkflowCarousel3D({ items, categoryLabel, onSelectItem }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [radius, setRadius] = useState(320);
  const touchStartX = useRef(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [categoryLabel, items.length]);

  useEffect(() => {
    const updateRadius = () => {
      if (window.innerWidth < 640) {
        setRadius(items.length <= 2 ? 145 : 195);
      } else if (window.innerWidth < 1024) {
        setRadius(items.length <= 3 ? 240 : 280);
      } else {
        setRadius(items.length <= 3 ? 285 : Math.min(410, 220 + items.length * 36));
      }
    };
    updateRadius();
    window.addEventListener('resize', updateRadius, { passive: true });
    return () => window.removeEventListener('resize', updateRadius);
  }, [items.length]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isPaused || items.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => prev + 1);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused, items.length]);

  if (!items || items.length === 0) {
    return (
      <div
        style={{
          padding: '3rem 1.5rem',
          borderRadius: '20px',
          border: '1px dashed rgba(52, 211, 153, 0.35)',
          textAlign: 'center',
          color: 'var(--text-secondary)',
          background: 'rgba(6, 15, 12, 0.6)',
        }}
      >
        No works added to {categoryLabel} yet. Use the Admin Portal to upload your first piece.
      </div>
    );
  }

  const count = items.length;
  const stepAngle = 360 / count;
  const normalizedFront = ((activeIndex % count) + count) % count;

  const handleCardClick = (item, idx) => {
    if (idx === normalizedFront) {
      onSelectItem(item);
    } else {
      const diff = idx - normalizedFront;
      const shortest =
        Math.abs(diff) <= count / 2
          ? diff
          : diff > 0
            ? diff - count
            : diff + count;
      setActiveIndex((prev) => prev + shortest);
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || count <= 1) return;
    const endX = e.changedTouches?.[0]?.clientX;
    if (typeof endX !== 'number') return;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 36) {
      setActiveIndex((prev) => (delta < 0 ? prev + 1 : prev - 1));
    }
    touchStartX.current = null;
  };

  return (
    <div style={{ position: 'relative' }}>
      {/* Top Orbit Control Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          marginBottom: '0.75rem',
        }}
      >
        <div
          className="ambient-float"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.82rem',
            fontFamily: 'var(--font-mono)',
            color: 'var(--text-mint)',
            padding: '0.35rem 0.85rem',
            borderRadius: '999px',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(52, 211, 153, 0.25)',
          }}
        >
          <Sparkles size={14} />
          <span>3D Rotating Workflow • {count} {count === 1 ? 'Work' : 'Works'}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="btn-glass-pill"
                style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem', minHeight: '40px' }}
              >
                {isPaused ? <Play size={14} /> : <Pause size={14} />}
                <span className="hover-bold-underline">{isPaused ? 'Resume Orbit' : 'Pause Orbit'}</span>
              </button>
              <button
                type="button"
                aria-label="Previous work in 3D ring"
                onClick={() => setActiveIndex((prev) => prev - 1)}
                className="btn-glass-pill"
                style={{ padding: '0.45rem 0.7rem', minHeight: '40px' }}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Next work in 3D ring"
                onClick={() => setActiveIndex((prev) => prev + 1)}
                className="btn-glass-pill"
                style={{ padding: '0.45rem 0.7rem', minHeight: '40px' }}
              >
                <ChevronRight size={16} />
              </button>
            </>
          )}
        </div>
      </div>

      {/* 3D Orbital Stage (supports hover pause on desktop & swipe gestures on touch) */}
      <div
        className="carousel-3d-viewport"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 'min(520px, 90vw)',
            height: '180px',
            bottom: '16px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.22), transparent 70%)',
            filter: 'blur(18px)',
            pointerEvents: 'none',
          }}
        />

        <div
          className="carousel-3d-ring"
          style={{
            transform: `translateZ(-${count === 1 ? 0 : radius}px) rotateY(${-activeIndex * stepAngle}deg)`,
          }}
        >
          {items.map((item, idx) => {
            const angle = idx * stepAngle;
            const isFront = idx === normalizedFront;
            const transformStr =
              count === 1
                ? 'translateZ(0px)'
                : `rotateY(${angle}deg) translateZ(${radius}px)`;

            return (
              <article
                key={item.id}
                className={`carousel-3d-card ${isFront ? 'is-front' : ''}`}
                style={{
                  transform: transformStr,
                  opacity: isFront ? 1 : 0.72,
                }}
                onClick={() => handleCardClick(item, idx)}
                tabIndex={0}
                role="button"
                aria-label={`${item.title} — ${isFront ? 'Click to enlarge and inspect details' : 'Rotate to front'}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(item, idx);
                  }
                }}
              >
                <div style={{ position: 'relative', height: '62%', overflow: 'hidden', background: '#040a08' }}>
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    decoding="async"
                    fetchPriority={isFront ? undefined : 'low'}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, transparent 45%, rgba(4, 10, 8, 0.92) 100%)',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '0.75rem',
                      left: '0.75rem',
                      maxWidth: isFront ? 'calc(100% - 105px)' : 'calc(100% - 1.5rem)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      fontSize: '0.68rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 600,
                      padding: '0.24rem 0.58rem',
                      borderRadius: '999px',
                      background: 'rgba(3, 10, 8, 0.85)',
                      border: '1px solid rgba(52, 211, 153, 0.4)',
                      color: 'var(--emerald-glow)',
                    }}
                  >
                    {item.tag}
                  </span>
                  {isFront && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(item);
                      }}
                      title="Enlarge & view full details"
                      style={{
                        position: 'absolute',
                        top: '0.75rem',
                        right: '0.75rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        padding: '0.3rem 0.65rem',
                        borderRadius: '999px',
                        border: '1px solid rgba(167, 243, 208, 0.65)',
                        background: 'rgba(16, 185, 129, 0.25)',
                        backdropFilter: 'blur(8px)',
                        color: '#ecfdf5',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <Maximize2 size={12} />
                      <span>Enlarge</span>
                    </button>
                  )}
                </div>

                <div
                  style={{
                    padding: '0.9rem 1.05rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    flex: 1,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: '0.72rem',
                        color: 'var(--emerald-bright)',
                        fontFamily: 'var(--font-mono)',
                        marginBottom: '0.2rem',
                      }}
                    >
                      {item.year} • {item.subtitle}
                    </div>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: '1.02rem',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 600,
                        color: '#ffffff',
                        lineHeight: 1.25,
                      }}
                    >
                      <span className="hover-bold-underline">{item.title}</span>
                    </h3>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: '0.6rem',
                      paddingTop: '0.55rem',
                      borderTop: '1px solid rgba(52, 211, 153, 0.14)',
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span
                      style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        maxWidth: '64%',
                      }}
                    >
                      {item.tools}
                    </span>
                    <span style={{ color: 'var(--emerald-glow)', fontWeight: 600, whiteSpace: 'nowrap', flexShrink: 0 }}>
                      {isFront ? 'Inspect →' : 'Focus'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Dot Indicators */}
      {count > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.45rem', marginTop: '0.5rem' }}>
          {items.map((it, idx) => (
            <button
              key={it.id}
              type="button"
              aria-label={`Select ${it.title}`}
              onClick={() => handleCardClick(it, idx)}
              style={{
                width: idx === normalizedFront ? '26px' : '8px',
                height: '8px',
                borderRadius: '999px',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                background: idx === normalizedFront ? 'var(--emerald-bright)' : 'rgba(148, 163, 184, 0.35)',
                transition: 'width 0.25s ease, background-color 0.25s ease',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
