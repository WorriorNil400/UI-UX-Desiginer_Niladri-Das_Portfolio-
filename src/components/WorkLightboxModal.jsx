import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Layers, Wrench, X } from 'lucide-react';
import { attachDialogFallbacks, closeDialogSmoothly } from '../utils/dialogHelper';

export default function WorkLightboxModal({ item, items, categoryLabel, onClose, onSelectItem }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (item && !el.open) {
      el.showModal();
    } else if (!item && el.open) {
      closeDialogSmoothly(el);
    }
  }, [item]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    const onNativeClose = () => {
      el.returnValue = '';
      onClose();
    };
    el.addEventListener('close', onNativeClose);
    const detachFallback = attachDialogFallbacks(el, onClose);
    return () => {
      el.removeEventListener('close', onNativeClose);
      detachFallback();
    };
  }, [onClose]);

  const currentIdx = item && items ? items.findIndex((x) => x.id === item.id) : -1;
  const hasMultiple = items && items.length > 1;

  const goPrev = () => {
    if (!hasMultiple || currentIdx < 0) return;
    const prevIdx = (currentIdx - 1 + items.length) % items.length;
    onSelectItem(items[prevIdx]);
  };

  const goNext = () => {
    if (!hasMultiple || currentIdx < 0) return;
    const nextIdx = (currentIdx + 1) % items.length;
    onSelectItem(items[nextIdx]);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="lightbox-work-title"
      className="portfolio-dialog"
    >
      {item && (
        <div style={{ display: 'flex', flexDirection: 'column', maxHeight: 'calc(100dvh - 2rem)', overflow: 'hidden' }}>
          {/* Modal Top Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              padding: '1rem 1.4rem',
              borderBottom: '1px solid rgba(52, 211, 153, 0.18)',
              background: 'rgba(5, 13, 10, 0.9)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  padding: '0.25rem 0.7rem',
                  borderRadius: '999px',
                  background: 'rgba(16, 185, 129, 0.16)',
                  border: '1px solid rgba(52, 211, 153, 0.35)',
                  color: 'var(--emerald-glow)',
                }}
              >
                {categoryLabel}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                {item.tag} • {item.year}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous work"
                    className="btn-glass-pill"
                    style={{ padding: '0.45rem 0.65rem' }}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next work"
                    className="btn-glass-pill"
                    style={{ padding: '0.45rem 0.65rem' }}
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
              <button
                type="button"
                autoFocus
                aria-label="Close enlarged view"
                onClick={() => closeDialogSmoothly(dialogRef.current).then(onClose)}
                className="btn-glass-pill"
                style={{ padding: '0.45rem 0.7rem' }}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div
            style={{
              overflowY: 'auto',
              padding: '1.4rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '1.5rem',
              alignItems: 'start',
            }}
          >
            {/* Enlarged Image Stage */}
            <div
              style={{
                borderRadius: '18px',
                overflow: 'hidden',
                border: '1px solid rgba(52, 211, 153, 0.3)',
                background: '#020504',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.75)',
              }}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                style={{
                  width: '100%',
                  maxHeight: '62vh',
                  objectFit: 'contain',
                  display: 'block',
                  background: '#020504',
                }}
              />
            </div>

            {/* Project / Sample Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--emerald-bright)',
                    fontFamily: 'var(--font-mono)',
                    marginBottom: '0.35rem',
                  }}
                >
                  {item.subtitle}
                </div>
                <h1
                  id="lightbox-work-title"
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.45rem, 2.5vw, 2rem)',
                    lineHeight: 1.18,
                    color: '#ffffff',
                  }}
                >
                  {item.title}
                </h1>
              </div>

              <p style={{ margin: 0, color: '#cbd5e1', lineHeight: 1.65, fontSize: '0.96rem' }}>
                {item.summary}
              </p>

              {/* Tools / Medium */}
              <div
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '14px',
                  background: 'rgba(11, 25, 20, 0.8)',
                  border: '1px solid rgba(52, 211, 153, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  fontSize: '0.88rem',
                  color: 'var(--text-mint)',
                }}
              >
                <Wrench size={16} style={{ flexShrink: 0, color: 'var(--emerald-bright)' }} />
                <span>{item.tools}</span>
              </div>

              {/* Workflow Steps */}
              {item.workflow && item.workflow.length > 0 && (
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.78rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--text-secondary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      marginBottom: '0.55rem',
                    }}
                  >
                    <Layers size={14} color="#34d399" />
                    <span>Workflow & Process</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {item.workflow.map((step, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: '0.78rem',
                          padding: '0.32rem 0.72rem',
                          borderRadius: '999px',
                          background: 'rgba(16, 185, 129, 0.12)',
                          border: '1px solid rgba(52, 211, 153, 0.28)',
                          color: '#d1fae5',
                        }}
                      >
                        {i + 1}. {step}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Bullet Breakdown */}
              {item.details && item.details.length > 0 && (
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: '1.15rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    color: '#cbd5e1',
                    fontSize: '0.9rem',
                    lineHeight: 1.55,
                  }}
                >
                  {item.details.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}

              {item.projectUrl && (
                <div style={{ paddingTop: '0.5rem' }}>
                  <a
                    href={item.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-emerald-glow"
                    style={{ padding: '0.7rem 1.35rem', fontSize: '0.88rem' }}
                  >
                    <span>Open Live Project / Prototype</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
