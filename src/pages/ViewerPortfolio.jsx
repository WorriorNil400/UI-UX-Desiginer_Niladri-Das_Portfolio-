import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  Figma,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  Maximize2,
  PenTool,
  Phone,
  Settings,
  Sparkles,
  User,
} from 'lucide-react';
import ParticleGlobe from '../components/ParticleGlobe';
import WorkflowCarousel3D from '../components/WorkflowCarousel3D';
import WorkLightboxModal from '../components/WorkLightboxModal';
import ProfileModal from '../components/ProfileModal';
import InteractiveHeadline from '../components/InteractiveHeadline';
import { useScroll3D } from '../utils/useScroll3D';

const CATEGORY_ORDER = ['uiux', 'photography', 'drawings'];

const CATEGORY_ICONS = {
  photography: Camera,
  drawings: PenTool,
  uiux: Figma,
};

export default function ViewerPortfolio({ data, onNavigateAdmin }) {
  const [activeCatKey, setActiveCatKey] = useState('uiux');
  const [selectedWork, setSelectedWork] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const { site, profile, workflowSteps, categories } = data;

  // Activate lightweight GPU-friendly 3D scroll engine
  useScroll3D(true);

  const activeCategory = categories[activeCatKey] || categories.uiux;
  const activeItems = activeCategory?.items || [];

  const totalCounts = useMemo(
    () => ({
      photography: categories.photography?.items?.length || 0,
      drawings: categories.drawings?.items?.length || 0,
      uiux: categories.uiux?.items?.length || 0,
    }),
    [categories]
  );

  const selectCategoryAndScroll = (catKey) => {
    setActiveCatKey(catKey);
    const el = document.getElementById('showcase-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Top Navigation Header (GenesisFX-inspired glass pill nav + brand + right Profile button) */}
      <header className="site-header">
        <div className="site-header-inner">
          {/* Left Brand */}
          <a
            href="#top"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              letterSpacing: '0.06em',
            }}
          >
            <span
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                display: 'grid',
                placeItems: 'center',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(6, 78, 59, 0.7))',
                border: '1px solid rgba(110, 231, 183, 0.5)',
                boxShadow: '0 0 18px rgba(16, 185, 129, 0.35)',
                color: '#6ee7b7',
                fontSize: '0.9rem',
                flexShrink: 0,
              }}
            >
              ND
            </span>
            <div>
              <div style={{ fontSize: '0.95rem', color: '#ffffff', lineHeight: 1.1 }}>
                <span className="hover-bold-underline">{site.brandName}</span>
              </div>
              <div style={{ fontSize: '0.62rem', color: 'var(--emerald-bright)', fontFamily: 'var(--font-mono)', letterSpacing: '0.12em' }}>
                {site.brandTag}
              </div>
            </div>
          </a>

          {/* Center Pill Navbar */}
          <nav aria-label="Portfolio sections" className="site-nav-pill">
            {[
              { id: 'photography', label: 'Photography' },
              { id: 'drawings', label: 'Drawings' },
              { id: 'uiux', label: 'UI/UX Design' },
            ].map((navItem) => {
              const isSelected = activeCatKey === navItem.id;
              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => selectCategoryAndScroll(navItem.id)}
                  style={{
                    border: 'none',
                    borderRadius: '999px',
                    padding: '0.45rem 0.95rem',
                    fontSize: '0.84rem',
                    fontWeight: isSelected ? 700 : 500,
                    cursor: 'pointer',
                    background: isSelected ? 'rgba(16, 185, 129, 0.22)' : 'transparent',
                    color: isSelected ? '#ecfdf5' : '#94a3b8',
                    transition: 'background-color 0.2s ease, color 0.2s ease',
                  }}
                >
                  <span className="hover-bold-underline">{navItem.label}</span>
                </button>
              );
            })}
            <a
              href="#workflow-section"
              style={{
                padding: '0.45rem 0.9rem',
                fontSize: '0.84rem',
                color: '#94a3b8',
                fontWeight: 500,
              }}
            >
              <span className="hover-bold-underline">Workflow</span>
            </a>
            <a
              href="#contact-section"
              style={{
                padding: '0.45rem 0.9rem',
                fontSize: '0.84rem',
                color: '#94a3b8',
                fontWeight: 500,
              }}
            >
              <span className="hover-bold-underline">Contact</span>
            </a>
          </nav>

          {/* Right Side Profile Button (Picture + Name -> Opens Full Info & CV) */}
          <button
            type="button"
            onClick={() => setProfileOpen(true)}
            className="btn-glass-pill"
            style={{
              padding: '0.35rem 0.95rem 0.35rem 0.4rem',
              minHeight: '42px',
              borderColor: 'rgba(110, 231, 183, 0.48)',
              boxShadow: '0 0 22px rgba(16, 185, 129, 0.22)',
            }}
          >
            <img
              src={profile.avatarUrl}
              alt={profile.fullName}
              fetchPriority="high"
              decoding="async"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '999px',
                objectFit: 'cover',
                objectPosition: 'top center',
                border: '1.5px solid #6ee7b7',
              }}
            />
            <span className="hover-bold-underline" style={{ fontSize: '0.86rem', fontWeight: 600, color: '#ffffff' }}>
              {profile.fullName}
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main id="top">
        {/* HERO SECTION + 3D PARTICLE GLOBE + TILTED DASHBOARD PREVIEW */}
        <section className="hero-section">
          <div data-scroll-3d="hero-depth">
            {/* Glowing Status Pill */}
            <div
              className="ambient-float"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.4rem 1rem',
                borderRadius: '999px',
                background: 'rgba(9, 24, 18, 0.85)',
                border: '1px solid rgba(52, 211, 153, 0.32)',
                color: 'var(--text-mint)',
                fontSize: '0.78rem',
                fontFamily: 'var(--font-mono)',
                marginBottom: '1.25rem',
                maxWidth: '100%',
              }}
            >
              <Sparkles size={14} color="#34d399" style={{ flexShrink: 0 }} />
              <span>{site.heroBadge}</span>
            </div>

            {/* Interactive Letter-by-Letter Dynamic Typography Headline #1 */}
            <InteractiveHeadline
              text={site.heroTitle}
              as="h1"
              variant="hero"
            />

            <p
              style={{
                margin: '1.15rem auto 1.85rem',
                maxWidth: '680px',
                color: '#cbd5e1',
                fontSize: 'clamp(0.96rem, 1.5vw, 1.15rem)',
                lineHeight: 1.65,
              }}
            >
              {site.heroSubtitle}
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap', position: 'relative', zIndex: 5 }}>
              <button
                type="button"
                onClick={() => selectCategoryAndScroll('uiux')}
                className="btn-emerald-glow"
              >
                <span className="hover-bold-underline">{site.heroPrimaryCta}</span>
                <ArrowUpRight size={17} />
              </button>
              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                className="btn-glass-pill"
              >
                <User size={16} color="#34d399" />
                <span className="hover-bold-underline">{site.heroSecondaryCta}</span>
              </button>
            </div>
          </div>

          {/* 3D WebGL Particle Globe Stage */}
          <div style={{ position: 'relative', marginTop: '-1rem' }}>
            <ParticleGlobe />

            {/* Tilted 3D Dashboard Preview Card Overlapping Globe Bottom */}
            <div className="tilted-frame-wrap" data-scroll-3d="frame-tilt">
              <div className="tilted-showcase-frame" style={{ padding: '1.35rem 1.5rem', textAlign: 'left' }}>
                {/* Mock Terminal Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    paddingBottom: '1rem',
                    borderBottom: '1px solid rgba(52, 211, 153, 0.16)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#34d399', boxShadow: '0 0 10px #34d399', flexShrink: 0 }} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-mint)' }}>
                      CREATIVE PORTFOLIO TERMINAL • 3 DISCIPLINES ACTIVE
                    </span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    Click any discipline below to rotate & inspect
                  </div>
                </div>

                {/* 3 Quick Discipline Summary Tiles inside 3D Frame */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
                    gap: '1rem',
                    marginTop: '1.1rem',
                  }}
                >
                  {CATEGORY_ORDER.map((key, idx) => {
                    const cat = categories[key];
                    const Icon = CATEGORY_ICONS[key] || Layers;
                    const isActive = activeCatKey === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => selectCategoryAndScroll(key)}
                        style={{
                          textAlign: 'left',
                          padding: '1.05rem 1.15rem',
                          borderRadius: '16px',
                          cursor: 'pointer',
                          background: isActive
                            ? 'linear-gradient(155deg, rgba(16, 185, 129, 0.18), rgba(6, 20, 15, 0.92))'
                            : 'rgba(6, 15, 12, 0.72)',
                          border: isActive
                            ? '1px solid rgba(110, 231, 183, 0.65)'
                            : '1px solid rgba(52, 211, 153, 0.18)',
                          transition: 'transform 0.22s ease, border-color 0.22s ease',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.55rem' }}>
                          <span
                            style={{
                              width: '34px',
                              height: '34px',
                              borderRadius: '10px',
                              display: 'grid',
                              placeItems: 'center',
                              background: 'rgba(16, 185, 129, 0.16)',
                              color: '#6ee7b7',
                            }}
                          >
                            <Icon size={17} />
                          </span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#34d399' }}>
                            0{idx + 1} • {totalCounts[key]} Works
                          </span>
                        </div>
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.02rem', color: '#ffffff' }}>
                          <span className="hover-bold-underline">{cat.label}</span>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.28rem' }}>
                          {cat.tagline}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-PART PORTFOLIO SHOWCASE + 3D ROTATING WORKFLOW + ENLARGEABLE GRID */}
        <section
          id="showcase-section"
          data-scroll-3d="stage-depth"
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            padding: '3.25rem 1.25rem',
          }}
        >
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2.1rem' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--emerald-bright)',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: '0.5rem',
              }}
            >
              Interactive 3D Portfolio Showcase
            </div>
            <h2
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 3.6vw, 2.8rem)',
                fontWeight: 600,
                color: '#ffffff',
              }}
            >
              <span className="hover-bold-underline">{site.showcaseHeading}</span>
            </h2>
            <p style={{ margin: '0.75rem 0 0', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {site.showcaseSubheading}
            </p>
          </div>

          {/* 3 Dedicated Segment Buttons */}
          <div
            role="tablist"
            aria-label="Portfolio discipline switcher"
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.85rem',
              marginBottom: '2.1rem',
            }}
          >
            {CATEGORY_ORDER.map((key) => {
              const cat = categories[key];
              const Icon = CATEGORY_ICONS[key] || Layers;
              const isSelected = activeCatKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCatKey(key)}
                  className={`category-pill-btn ${isSelected ? 'btn-emerald-glow' : 'btn-glass-pill'}`}
                  style={{
                    padding: '0.85rem 1.45rem',
                    fontSize: '0.92rem',
                  }}
                >
                  <Icon size={17} style={{ flexShrink: 0 }} />
                  <span className="hover-bold-underline">{cat.label}</span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      padding: '0.12rem 0.48rem',
                      borderRadius: '999px',
                      background: isSelected ? 'rgba(2, 44, 34, 0.18)' : 'rgba(16, 185, 129, 0.16)',
                      color: isSelected ? '#022c22' : '#6ee7b7',
                    }}
                  >
                    {cat.items?.length || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Description Banner */}
          <div
            style={{
              padding: '1.25rem 1.5rem',
              borderRadius: '20px',
              background: 'rgba(8, 19, 15, 0.72)',
              border: '1px solid rgba(52, 211, 153, 0.22)',
              marginBottom: '1.75rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 600, color: '#ffffff' }}>
                <span className="hover-bold-underline">{activeCategory.label}</span>
              </h3>
              <p style={{ margin: '0.4rem 0 0', color: '#cbd5e1', fontSize: '0.94rem', maxWidth: '720px' }}>
                {activeCategory.description}
              </p>
            </div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: '#6ee7b7',
                padding: '0.4rem 0.85rem',
                borderRadius: '999px',
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(52, 211, 153, 0.28)',
              }}
            >
              Click any card to enlarge & read details
            </span>
          </div>

          {/* 3D Rotating Workflow Carousel */}
          <WorkflowCarousel3D
            items={activeItems}
            categoryLabel={activeCategory.label}
            onSelectItem={(item) => setSelectedWork(item)}
          />

          {/* Full Enlargeable Works Grid for Selected Category */}
          {activeItems.length > 0 && (
            <div style={{ marginTop: '2.75rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.1rem',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                <h4 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 600, color: '#ecfdf5' }}>
                  <span className="hover-bold-underline">
                    All {activeCategory.label} ({activeItems.length})
                  </span>
                </h4>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Select any sample below to open full-size preview & workflow breakdown
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
                  gap: '1.25rem',
                }}
              >
                {activeItems.map((item, idx) => (
                  <article
                    key={item.id}
                    className="work-card-3d"
                    data-scroll-3d="card-float"
                    style={{
                      '--depth-y': `${12 + (idx % 3) * 8}px`,
                      '--tilt-y': `${(idx % 3 - 1) * 2.5}deg`,
                    }}
                    onClick={() => setSelectedWork(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedWork(item);
                      }
                    }}
                  >
                    <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden', background: '#030605' }}>
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(180deg, transparent 50%, rgba(4, 10, 8, 0.85) 100%)',
                        }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          top: '0.75rem',
                          left: '0.75rem',
                          fontSize: '0.72rem',
                          fontFamily: 'var(--font-mono)',
                          padding: '0.25rem 0.65rem',
                          borderRadius: '999px',
                          background: 'rgba(3, 8, 7, 0.85)',
                          border: '1px solid rgba(52, 211, 153, 0.35)',
                          color: '#6ee7b7',
                        }}
                      >
                        {item.tag}
                      </span>
                      <span
                        style={{
                          position: 'absolute',
                          bottom: '0.7rem',
                          right: '0.75rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          fontSize: '0.75rem',
                          color: '#ecfdf5',
                          background: 'rgba(16, 185, 129, 0.25)',
                          border: '1px solid rgba(110, 231, 183, 0.45)',
                          padding: '0.28rem 0.65rem',
                          borderRadius: '999px',
                          backdropFilter: 'blur(8px)',
                        }}
                      >
                        <Maximize2 size={12} />
                        <span>Enlarge</span>
                      </span>
                    </div>

                    <div style={{ padding: '1.15rem' }}>
                      <div style={{ fontSize: '0.76rem', color: '#34d399', fontFamily: 'var(--font-mono)', marginBottom: '0.3rem' }}>
                        {item.year} • {item.subtitle}
                      </div>
                      <h5 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.12rem', fontWeight: 600, color: '#ffffff' }}>
                        <span className="hover-bold-underline">{item.title}</span>
                      </h5>
                      <p
                        style={{
                          margin: '0.5rem 0 0.85rem',
                          color: 'var(--text-secondary)',
                          fontSize: '0.88rem',
                          lineHeight: 1.55,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {item.summary}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {(item.workflow || []).slice(0, 3).map((wf, i) => (
                          <span
                            key={i}
                            style={{
                              fontSize: '0.72rem',
                              padding: '0.22rem 0.55rem',
                              borderRadius: '999px',
                              background: 'rgba(16, 185, 129, 0.1)',
                              border: '1px solid rgba(52, 211, 153, 0.2)',
                              color: '#a7f3d0',
                            }}
                          >
                            {wf}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* WORKFLOW PROCESS SECTION (GenesisFX 01 / 02 / 03 style) */}
        <section
          id="workflow-section"
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            padding: '3.25rem 1.25rem',
          }}
        >
          <div data-scroll-3d="stage-depth" style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2.25rem' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#34d399', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
              Design Methodology
            </div>

            {/* Interactive Letter-by-Letter Dynamic Typography Headline #2 */}
            <InteractiveHeadline
              text={site.workflowHeading}
              as="h2"
              variant="workflow"
            />

            <p style={{ margin: '0.7rem 0 0', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {site.workflowSubheading}
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
              gap: '1.25rem',
            }}
          >
            {workflowSteps?.map((step, idx) => (
              <div
                key={step.id}
                className="work-card-3d"
                data-scroll-3d="card-float"
                style={{
                  padding: '1.5rem',
                  cursor: 'default',
                  '--depth-y': `${16 + idx * 10}px`,
                  '--tilt-y': `${(idx - 1) * 3.5}deg`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      padding: '0.3rem 0.7rem',
                      borderRadius: '999px',
                      background: 'rgba(16, 185, 129, 0.16)',
                      border: '1px solid rgba(52, 211, 153, 0.35)',
                      color: '#6ee7b7',
                    }}
                  >
                    Step {step.stepNumber}
                  </span>
                  <span style={{ fontSize: '2.1rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'rgba(52, 211, 153, 0.22)' }}>
                    {step.stepNumber}
                  </span>
                </div>
                <h3 style={{ margin: '0 0 0.3rem', fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600, color: '#ffffff' }}>
                  <span className="hover-bold-underline">{step.title}</span>
                </h3>
                <div style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: '#34d399', marginBottom: '0.75rem' }}>
                  {step.subtitle}
                </div>
                <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.6 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT & CONNECT SECTION */}
        <section
          id="contact-section"
          data-scroll-3d="contact-rise"
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            padding: '2.5rem 1.25rem 5rem',
          }}
        >
          <div
            style={{
              borderRadius: '24px',
              padding: '2.1rem 1.5rem',
              background: 'linear-gradient(160deg, rgba(10, 29, 22, 0.85), rgba(4, 10, 8, 0.95))',
              border: '1px solid rgba(52, 211, 153, 0.28)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.65)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '1.75rem' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#34d399', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  Available For UI/UX Designer Roles
                </div>
                <h2 style={{ margin: '0.4rem 0 0', fontFamily: 'var(--font-display)', fontSize: 'clamp(1.55rem, 3vw, 2.3rem)', fontWeight: 600, color: '#ffffff' }}>
                  <span className="hover-bold-underline">Connect With {profile.fullName}</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                className="btn-emerald-glow"
              >
                <User size={16} />
                <span className="hover-bold-underline">Open Full CV & Profile</span>
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '0.9rem' }}>
              <a
                href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                className="work-card-3d"
                style={{ padding: '1.1rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}
              >
                <span style={{ width: '40px', height: '40px', borderRadius: '12px', display: 'grid', placeItems: 'center', background: 'rgba(16, 185, 129, 0.16)', color: '#6ee7b7', flexShrink: 0 }}>
                  <Phone size={18} />
                </span>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>PHONE</div>
                  <div className="hover-bold-underline" style={{ fontWeight: 600, color: '#ffffff', fontSize: '0.92rem' }}>{profile.phone}</div>
                </div>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="work-card-3d"
                style={{ padding: '1.1rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}
              >
                <span style={{ width: '40px', height: '40px', borderRadius: '12px', display: 'grid', placeItems: 'center', background: 'rgba(16, 185, 129, 0.16)', color: '#6ee7b7', flexShrink: 0 }}>
                  <Mail size={18} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>EMAIL</div>
                  <div className="hover-bold-underline" style={{ fontWeight: 600, color: '#ffffff', fontSize: '0.92rem', overflow: 'hidden', textOverflow: 'ellipsis' }}>{profile.email}</div>
                </div>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="work-card-3d"
                style={{ padding: '1.1rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}
              >
                <span style={{ width: '40px', height: '40px', borderRadius: '12px', display: 'grid', placeItems: 'center', background: 'rgba(16, 185, 129, 0.16)', color: '#6ee7b7', flexShrink: 0 }}>
                  <Linkedin size={18} />
                </span>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>LINKEDIN</div>
                  <div className="hover-bold-underline" style={{ fontWeight: 600, color: '#ffffff', fontSize: '0.92rem' }}>Connect on LinkedIn ↗</div>
                </div>
              </a>

              <a
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="work-card-3d"
                style={{ padding: '1.1rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}
              >
                <span style={{ width: '40px', height: '40px', borderRadius: '12px', display: 'grid', placeItems: 'center', background: 'rgba(16, 185, 129, 0.16)', color: '#6ee7b7', flexShrink: 0 }}>
                  <Instagram size={18} />
                </span>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>INSTAGRAM</div>
                  <div className="hover-bold-underline" style={{ fontWeight: 600, color: '#ffffff', fontSize: '0.92rem' }}>@worrior_nil ↗</div>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: '1px solid rgba(52, 211, 153, 0.14)',
          padding: '1.75rem 1.25rem 6.25rem',
          background: 'rgba(2, 5, 4, 0.9)',
        }}
      >
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.84rem',
            color: 'var(--text-secondary)',
          }}
        >
          <span>{site.footerNote}</span>
          <a
            href="/admin"
            onClick={(e) => {
              e.preventDefault();
              onNavigateAdmin();
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--text-mint)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              padding: '0.4rem 0.85rem',
              borderRadius: '999px',
              border: '1px solid rgba(52, 211, 153, 0.25)',
              background: 'rgba(16, 185, 129, 0.08)',
            }}
          >
            <Settings size={13} />
            <span className="hover-bold-underline">Admin Portal</span>
          </a>
        </div>
      </footer>

      {/* Floating Side Profile Dock Button (Picture + Name on the side of the page) */}
      <div className="profile-side-dock">
        <button
          type="button"
          onClick={() => setProfileOpen(true)}
          className="profile-side-btn btn-glass-pill avatar-pulse"
          aria-label={`Open ${profile.fullName} profile and CV details`}
          style={{
            padding: '0.42rem 1rem 0.42rem 0.42rem',
            borderColor: 'rgba(110, 231, 183, 0.6)',
            background: 'rgba(6, 18, 14, 0.92)',
            boxShadow: '0 12px 36px rgba(0, 0, 0, 0.75), 0 0 24px rgba(16, 185, 129, 0.32)',
          }}
        >
          <img
            src={profile.avatarUrl}
            alt={profile.fullName}
            decoding="async"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '999px',
              objectFit: 'cover',
              objectPosition: 'top center',
              border: '2px solid #6ee7b7',
            }}
          />
          <div style={{ textAlign: 'left', lineHeight: 1.2 }}>
            <div className="hover-bold-underline" style={{ fontWeight: 700, fontSize: '0.86rem', color: '#ffffff' }}>{profile.fullName}</div>
            <div className="profile-dock-sub" style={{ fontSize: '0.7rem', color: '#6ee7b7', fontFamily: 'var(--font-mono)' }}>Profile & CV ↗</div>
          </div>
        </button>
      </div>

      {/* Enlarged Work Detail Lightbox Modal */}
      <WorkLightboxModal
        item={selectedWork}
        items={activeItems}
        categoryLabel={activeCategory.label}
        onClose={() => setSelectedWork(null)}
        onSelectItem={(item) => setSelectedWork(item)}
      />

      {/* Personal Profile & Full CV Modal (Uploaded photos shown ONLY here) */}
      <ProfileModal
        open={profileOpen}
        profile={profile}
        onClose={() => setProfileOpen(false)}
      />
    </div>
  );
}
