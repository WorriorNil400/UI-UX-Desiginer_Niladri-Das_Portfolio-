import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Briefcase,
  GraduationCap,
  Instagram,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { attachDialogFallbacks, closeDialogSmoothly } from '../utils/dialogHelper';

export default function ProfileModal({ open, profile, onClose }) {
  const dialogRef = useRef(null);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open && !el.open) {
      setSelectedPhotoIdx(0);
      el.showModal();
    } else if (!open && el.open) {
      closeDialogSmoothly(el);
    }
  }, [open]);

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

  const photos = profile?.personalPhotos?.length
    ? profile.personalPhotos
    : [{ id: 'default', url: profile?.avatarUrl, caption: profile?.fullName }];
  const activePhoto = photos[selectedPhotoIdx] || photos[0];

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="profile-modal-title"
      className="portfolio-dialog"
    >
      {open && profile && (
        <div style={{ display: 'flex', flexDirection: 'column', maxHeight: 'calc(100dvh - 2rem)', overflow: 'hidden' }}>
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1rem 1.5rem',
              borderBottom: '1px solid rgba(52, 211, 153, 0.2)',
              background: 'rgba(5, 14, 11, 0.92)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Sparkles size={17} color="#34d399" />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-mint)' }}>
                PERSONAL PROFILE & FULL CURRICULUM VITAE
              </span>
            </div>
            <button
              type="button"
              autoFocus
              aria-label="Close personal profile"
              onClick={() => closeDialogSmoothly(dialogRef.current).then(onClose)}
              className="btn-glass-pill"
              style={{ padding: '0.45rem 0.7rem' }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Scrollable Body */}
          <div style={{ overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {/* Hero Identity + Uploaded Personal Photos (ONLY shown here!) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
                gap: '1.5rem',
                padding: '1.35rem',
                borderRadius: '20px',
                background: 'linear-gradient(145deg, rgba(11, 30, 23, 0.85), rgba(4, 10, 8, 0.95))',
                border: '1px solid rgba(52, 211, 153, 0.28)',
              }}
            >
              {/* Personal Portrait Switcher */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid rgba(110, 231, 183, 0.45)',
                    background: '#030605',
                    aspectRatio: '4 / 4.4',
                  }}
                >
                  <img
                    src={activePhoto?.url}
                    alt={`${profile.fullName} — ${activePhoto?.caption || 'Portrait'}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
                  />
                </div>
                {photos.length > 1 && (
                  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(photos.length, 4)}, 1fr)`, gap: '0.5rem' }}>
                    {photos.map((ph, idx) => (
                      <button
                        key={ph.id || idx}
                        type="button"
                        onClick={() => setSelectedPhotoIdx(idx)}
                        aria-label={`View portrait: ${ph.caption}`}
                        style={{
                          padding: 0,
                          borderRadius: '10px',
                          overflow: 'hidden',
                          aspectRatio: '1',
                          cursor: 'pointer',
                          border:
                            idx === selectedPhotoIdx
                              ? '2px solid #6ee7b7'
                              : '1px solid rgba(52, 211, 153, 0.22)',
                          opacity: idx === selectedPhotoIdx ? 1 : 0.65,
                          background: '#030605',
                        }}
                      >
                        <img
                          src={ph.url}
                          alt={ph.caption}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Name, Headline, Bio & Contact Details */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
                <div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.76rem',
                      fontFamily: 'var(--font-mono)',
                      padding: '0.3rem 0.75rem',
                      borderRadius: '999px',
                      background: 'rgba(16, 185, 129, 0.16)',
                      border: '1px solid rgba(52, 211, 153, 0.35)',
                      color: 'var(--emerald-glow)',
                      marginBottom: '0.65rem',
                    }}
                  >
                    <span>{profile.statusText}</span>
                  </div>
                  <h1
                    id="profile-modal-title"
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
                      color: '#ffffff',
                    }}
                  >
                    {profile.fullName}
                  </h1>
                  <p style={{ margin: '0.35rem 0 0.85rem', color: 'var(--emerald-bright)', fontWeight: 600, fontSize: '0.96rem' }}>
                    {profile.headline}
                  </p>
                  <p style={{ margin: 0, color: '#cbd5e1', lineHeight: 1.65, fontSize: '0.93rem' }}>
                    {profile.bio}
                  </p>
                </div>

                {/* Direct Contact Buttons */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.6rem' }}>
                  <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`} className="btn-glass-pill" style={{ justifyContent: 'flex-start', padding: '0.65rem 0.95rem', fontSize: '0.84rem' }}>
                    <Phone size={15} color="#34d399" />
                    <span>{profile.phone}</span>
                  </a>
                  <a href={`mailto:${profile.email}`} className="btn-glass-pill" style={{ justifyContent: 'flex-start', padding: '0.65rem 0.95rem', fontSize: '0.84rem' }}>
                    <Mail size={15} color="#34d399" />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{profile.email}</span>
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-glass-pill" style={{ justifyContent: 'flex-start', padding: '0.65rem 0.95rem', fontSize: '0.84rem' }}>
                    <Linkedin size={15} color="#34d399" />
                    <span>LinkedIn Profile</span>
                  </a>
                  <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="btn-glass-pill" style={{ justifyContent: 'flex-start', padding: '0.65rem 0.95rem', fontSize: '0.84rem' }}>
                    <Instagram size={15} color="#34d399" />
                    <span>Instagram (@worrior_nil)</span>
                  </a>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                  <MapPin size={15} color="#34d399" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>

            {/* Education & Internships Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: '1.25rem' }}>
              {/* Education */}
              <section
                style={{
                  padding: '1.25rem',
                  borderRadius: '18px',
                  background: 'rgba(8, 18, 14, 0.78)',
                  border: '1px solid rgba(52, 211, 153, 0.2)',
                }}
              >
                <h2 style={{ margin: '0 0 1rem', display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '1.08rem', fontFamily: 'var(--font-display)', color: '#ffffff' }}>
                  <GraduationCap size={18} color="#34d399" />
                  <span>Education</span>
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {profile.education?.map((edu) => (
                    <div
                      key={edu.id}
                      style={{
                        padding: '0.75rem 0.9rem',
                        borderRadius: '12px',
                        background: 'rgba(4, 10, 8, 0.75)',
                        border: '1px solid rgba(52, 211, 153, 0.14)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', fontWeight: 600, fontSize: '0.9rem', color: '#ecfdf5' }}>
                        <span>{edu.degree}</span>
                        <span style={{ color: '#34d399', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', flexShrink: 0 }}>{edu.year}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginTop: '0.25rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        <span>{edu.institution}</span>
                        <span style={{ color: '#a7f3d0', fontWeight: 600 }}>{edu.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Experience & Courses */}
              <section
                style={{
                  padding: '1.25rem',
                  borderRadius: '18px',
                  background: 'rgba(8, 18, 14, 0.78)',
                  border: '1px solid rgba(52, 211, 153, 0.2)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.15rem',
                }}
              >
                <div>
                  <h2 style={{ margin: '0 0 0.75rem', display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '1.08rem', fontFamily: 'var(--font-display)', color: '#ffffff' }}>
                    <Briefcase size={18} color="#34d399" />
                    <span>Experience</span>
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {profile.experience?.map((exp) => (
                      <div
                        key={exp.id}
                        style={{
                          padding: '0.75rem 0.9rem',
                          borderRadius: '12px',
                          background: 'rgba(4, 10, 8, 0.75)',
                          border: '1px solid rgba(52, 211, 153, 0.14)',
                        }}
                      >
                        <div style={{ fontWeight: 600, color: '#ecfdf5', fontSize: '0.9rem' }}>
                          {exp.company} — <span style={{ color: '#34d399' }}>{exp.role}</span>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                          {exp.duration} • {exp.notes}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 style={{ margin: '0 0 0.75rem', display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '1.08rem', fontFamily: 'var(--font-display)', color: '#ffffff' }}>
                    <Award size={18} color="#34d399" />
                    <span>Courses & Certifications</span>
                  </h2>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {profile.courses?.map((c) => (
                      <span
                        key={c.id}
                        style={{
                          fontSize: '0.78rem',
                          padding: '0.35rem 0.7rem',
                          borderRadius: '999px',
                          background: 'rgba(16, 185, 129, 0.1)',
                          border: '1px solid rgba(52, 211, 153, 0.25)',
                          color: '#d1fae5',
                        }}
                      >
                        {c.title} • <span style={{ color: '#34d399' }}>{c.provider}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            {/* Internships */}
            <section
              style={{
                padding: '1.25rem',
                borderRadius: '18px',
                background: 'rgba(8, 18, 14, 0.78)',
                border: '1px solid rgba(52, 211, 153, 0.2)',
              }}
            >
              <h2 style={{ margin: '0 0 1rem', fontSize: '1.08rem', fontFamily: 'var(--font-display)', color: '#ffffff' }}>
                Internships & Analytical Projects
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.9rem' }}>
                {profile.internships?.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: '1rem',
                      borderRadius: '14px',
                      background: 'rgba(4, 10, 8, 0.78)',
                      border: '1px solid rgba(52, 211, 153, 0.16)',
                    }}
                  >
                    <div style={{ fontWeight: 700, color: '#ffffff', fontSize: '0.95rem' }}>{item.company}</div>
                    <div style={{ color: '#34d399', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.55rem' }}>{item.role}</div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', color: '#cbd5e1', fontSize: '0.82rem', lineHeight: 1.5 }}>
                      {item.bullets?.map((b, i) => (
                        <li key={i} style={{ marginBottom: '0.25rem' }}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {profile.analyticalProjects && profile.analyticalProjects.length > 0 && (
                <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
                  {profile.analyticalProjects.map((proj) => (
                    <div
                      key={proj.id}
                      style={{
                        padding: '0.85rem 1rem',
                        borderRadius: '12px',
                        background: 'rgba(11, 27, 21, 0.55)',
                        border: '1px solid rgba(52, 211, 153, 0.18)',
                      }}
                    >
                      <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#ecfdf5', marginBottom: '0.3rem' }}>{proj.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>{proj.summary}</div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Skills & Languages */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1.1rem' }}>
              <section
                style={{
                  padding: '1.15rem',
                  borderRadius: '18px',
                  background: 'rgba(8, 18, 14, 0.78)',
                  border: '1px solid rgba(52, 211, 153, 0.2)',
                }}
              >
                <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.02rem', fontFamily: 'var(--font-display)', color: '#ffffff' }}>
                  Core Skills & Tools
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.42rem' }}>
                  {[
                    ...(profile.skills?.designAndCreative || []),
                    ...(profile.skills?.analyticalTools || []),
                    ...(profile.skills?.officeSuite || []),
                    ...(profile.skills?.softSkills || []),
                  ].map((sk, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '0.78rem',
                        padding: '0.3rem 0.68rem',
                        borderRadius: '999px',
                        background: 'rgba(16, 185, 129, 0.12)',
                        border: '1px solid rgba(52, 211, 153, 0.22)',
                        color: '#ecfdf5',
                      }}
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </section>

              <section
                style={{
                  padding: '1.15rem',
                  borderRadius: '18px',
                  background: 'rgba(8, 18, 14, 0.78)',
                  border: '1px solid rgba(52, 211, 153, 0.2)',
                }}
              >
                <h2 style={{ margin: '0 0 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.02rem', fontFamily: 'var(--font-display)', color: '#ffffff' }}>
                  <Languages size={17} color="#34d399" />
                  <span>Languages Known</span>
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {profile.languages?.map((lang, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: '0.84rem',
                        padding: '0.4rem 0.9rem',
                        borderRadius: '999px',
                        background: 'rgba(6, 78, 59, 0.45)',
                        border: '1px solid rgba(52, 211, 153, 0.3)',
                        color: '#a7f3d0',
                        fontWeight: 600,
                      }}
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
