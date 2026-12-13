import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Figma,
  FileText,
  ImagePlus,
  KeyRound,
  Lock,
  LogOut,
  PenTool,
  Plus,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import { savePortfolioData, uploadImageFile } from '../utils/portfolioApi';
import {
  clearSessionAuthentication,
  getEffectiveAdminAuth,
  hashAdminPassword,
  isSessionAuthenticated,
  persistAuthLocally,
  setSessionAuthenticated,
  verifyAdminCredentials,
} from '../utils/adminAuth';

const inputStyle = {
  width: '100%',
  padding: '0.7rem 0.9rem',
  borderRadius: '12px',
  border: '1px solid rgba(52, 211, 153, 0.28)',
  background: 'rgba(3, 8, 6, 0.88)',
  color: '#f8fafc',
  fontSize: '0.9rem',
  fontFamily: 'inherit',
  outline: 'none',
};

const labelStyle = {
  display: 'block',
  fontSize: '0.76rem',
  fontFamily: 'var(--font-mono)',
  color: '#a7f3d0',
  marginBottom: '0.35rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const cardBoxStyle = {
  padding: '1.35rem',
  borderRadius: '18px',
  background: 'rgba(8, 18, 14, 0.85)',
  border: '1px solid rgba(52, 211, 153, 0.22)',
};

export default function AdminPortal({ data, onDataChange, onNavigateViewer }) {
  const [draft, setDraft] = useState(() => structuredClone(data));
  const [activeTab, setActiveTab] = useState('works');
  const [activeSegment, setActiveSegment] = useState('uiux');
  const [saving, setSaving] = useState(false);
  const [uploadingId, setUploadingId] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [unlocked, setUnlocked] = useState(() => isSessionAuthenticated(data));
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  // Admin credential update state
  const [credCurrentPw, setCredCurrentPw] = useState('');
  const [credNewEmail, setCredNewEmail] = useState(() => getEffectiveAdminAuth(data).email);
  const [credNewPw, setCredNewPw] = useState('');
  const [credConfirmPw, setCredConfirmPw] = useState('');

  // New item composer state
  const [newItem, setNewItem] = useState({
    title: '',
    subtitle: '',
    tag: '',
    year: '2026',
    tools: '',
    imageUrl: '',
    summary: '',
    workflowText: '',
    detailsText: '',
    projectUrl: '',
  });

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthBusy(true);
    setErrorMsg('');
    try {
      const ok = await verifyAdminCredentials(loginEmail, loginPassword, draft);
      if (ok) {
        const effective = getEffectiveAdminAuth(draft);
        setSessionAuthenticated(effective);
        setUnlocked(true);
        setLoginPassword('');
        setCredNewEmail(effective.email);
      } else {
        setErrorMsg('Access denied. Invalid admin email ID or password.');
      }
    } catch {
      setErrorMsg('Unable to verify credentials.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = () => {
    clearSessionAuthentication();
    setUnlocked(false);
    setLoginPassword('');
    setStatusMsg('');
    setErrorMsg('');
  };

  if (!unlocked) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '1.5rem' }}>
        <form onSubmit={handleLoginSubmit} style={{ ...cardBoxStyle, maxWidth: '440px', width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                margin: '0 auto 0.85rem',
                borderRadius: '14px',
                display: 'grid',
                placeItems: 'center',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(52, 211, 153, 0.38)',
              }}
            >
              <Lock size={24} color="#34d399" />
            </div>
            <h1 style={{ margin: '0 0 0.4rem', fontFamily: 'var(--font-display)', fontSize: '1.55rem' }}>
              Admin Portal Sign In
            </h1>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
              Authorized administrator access only. Sign in with your official Admin Email ID and Password.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '1.15rem' }}>
            <div>
              <label htmlFor="admin-login-email" style={labelStyle}>Admin Email ID</label>
              <input
                id="admin-login-email"
                type="email"
                required
                autoComplete="username"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Enter admin email ID"
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="admin-login-password" style={labelStyle}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="admin-login-password"
                  type={showLoginPw ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter admin password"
                  style={{ ...inputStyle, paddingRight: '2.75rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPw((v) => !v)}
                  aria-label={showLoginPw ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: '0.6rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    padding: '0.25rem',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  {showLoginPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <button type="submit" disabled={authBusy} className="btn-emerald-glow" style={{ flex: 1 }}>
              {authBusy ? 'Verifying...' : 'Sign In'}
            </button>
            <button type="button" onClick={onNavigateViewer} className="btn-glass-pill">
              Back to Portfolio
            </button>
          </div>

          {errorMsg && (
            <p style={{ color: '#f87171', marginTop: '0.9rem', marginBottom: 0, fontSize: '0.86rem', textAlign: 'center' }}>
              {errorMsg}
            </p>
          )}
        </form>
      </div>
    );
  }

  const persistAll = async (nextDraft = draft) => {
    setSaving(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      await savePortfolioData(nextDraft);
      onDataChange(nextDraft);
      setStatusMsg('All changes saved to disk and live on Viewer side.');
    } catch (err) {
      setErrorMsg(err.message || 'Could not save to server.');
    } finally {
      setSaving(false);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUploadSampleImage = async (file, targetCallback, keyId) => {
    if (!file) return;
    setUploadingId(keyId);
    setErrorMsg('');
    try {
      const res = await uploadImageFile(file, 'samples');
      targetCallback(res.url);
      setStatusMsg(`Uploaded ${file.name}. Remember to click "Save All Changes" to publish.`);
    } catch (err) {
      setErrorMsg(err.message || 'Image upload failed');
    } finally {
      setUploadingId(null);
    }
  };

  const handleUploadProfileImage = async (file) => {
    if (!file) return;
    setUploadingId('profile-new');
    setErrorMsg('');
    try {
      const res = await uploadImageFile(file, 'profile');
      const next = structuredClone(draft);
      const photoObj = {
        id: `prof-${Date.now()}`,
        url: res.url,
        caption: file.name.replace(/\.[^.]+$/, ''),
      };
      next.profile.personalPhotos = [...(next.profile.personalPhotos || []), photoObj];
      setDraft(next);
      setStatusMsg(`Added personal portrait ${file.name}. Click "Save All Changes" to publish.`);
    } catch (err) {
      setErrorMsg(err.message || 'Profile upload failed');
    } finally {
      setUploadingId(null);
    }
  };

  const addWorkToSegment = async (e) => {
    e.preventDefault();
    if (!newItem.title.trim() || !newItem.imageUrl.trim()) {
      setErrorMsg('Please provide at least a Title and upload or select an Image.');
      return;
    }
    const itemToAdd = {
      id: `${activeSegment}-${Date.now()}`,
      title: newItem.title.trim(),
      subtitle: newItem.subtitle.trim() || 'Featured Sample',
      tag: newItem.tag.trim() || draft.categories[activeSegment].shortLabel,
      year: newItem.year.trim() || '2026',
      tools: newItem.tools.trim() || 'Figma / Studio Craft',
      imageUrl: newItem.imageUrl.trim(),
      summary: newItem.summary.trim() || 'Uploaded via Niladri Das Admin Studio.',
      workflow: newItem.workflowText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      details: newItem.detailsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      projectUrl: newItem.projectUrl.trim(),
    };

    const next = structuredClone(draft);
    next.categories[activeSegment].items.unshift(itemToAdd);
    setDraft(next);
    setNewItem({
      title: '',
      subtitle: '',
      tag: '',
      year: '2026',
      tools: '',
      imageUrl: '',
      summary: '',
      workflowText: '',
      detailsText: '',
      projectUrl: '',
    });
    await persistAll(next);
  };

  const updateWorkField = (catKey, idx, field, value) => {
    const next = structuredClone(draft);
    next.categories[catKey].items[idx][field] = value;
    setDraft(next);
  };

  const moveWorkItem = (catKey, idx, dir) => {
    const next = structuredClone(draft);
    const arr = next.categories[catKey].items;
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return;
    [arr[idx], arr[target]] = [arr[target], arr[idx]];
    setDraft(next);
  };

  const deleteWorkItem = (catKey, idx) => {
    const next = structuredClone(draft);
    next.categories[catKey].items.splice(idx, 1);
    setDraft(next);
  };

  const currentCat = draft.categories[activeSegment];

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '4rem' }}>
      {/* Top Admin Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          padding: '0.9rem 1.25rem',
          background: 'rgba(3, 7, 6, 0.92)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(52, 211, 153, 0.24)',
        }}
      >
        <div
          style={{
            maxWidth: '1260px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.9rem',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={16} color="#34d399" />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#6ee7b7', fontWeight: 700 }}>
                NILADRI DAS • ADMIN PORTAL
              </span>
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Full CMS control for texts, CV info, personal photos, and all 3 portfolio segments
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={handleExportJson}
              className="btn-glass-pill"
              style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
            >
              <Download size={15} />
              <span>Export JSON</span>
            </button>

            <button
              type="button"
              onClick={() => persistAll(draft)}
              disabled={saving}
              className="btn-emerald-glow"
              style={{ padding: '0.6rem 1.25rem', fontSize: '0.86rem' }}
            >
              <Save size={15} />
              <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
            </button>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateViewer();
              }}
              className="btn-glass-pill"
              style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
            >
              <span>Viewer Portfolio</span>
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="btn-glass-pill"
              style={{ padding: '0.55rem 1rem', fontSize: '0.84rem', borderColor: 'rgba(248, 113, 113, 0.35)', color: '#fecaca' }}
            >
              <LogOut size={15} />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1260px', margin: '0 auto', padding: '1.75rem 1.25rem' }}>
        {/* Status Toast */}
        {statusMsg && (
          <div
            style={{
              marginBottom: '1.15rem',
              padding: '0.85rem 1.15rem',
              borderRadius: '14px',
              background: 'rgba(16, 185, 129, 0.16)',
              border: '1px solid rgba(110, 231, 183, 0.45)',
              color: '#ecfdf5',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontSize: '0.9rem',
            }}
          >
            <CheckCircle2 size={17} color="#34d399" />
            <span>{statusMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div
            style={{
              marginBottom: '1.15rem',
              padding: '0.85rem 1.15rem',
              borderRadius: '14px',
              background: 'rgba(239, 68, 68, 0.16)',
              border: '1px solid rgba(248, 113, 113, 0.45)',
              color: '#fecaca',
              fontSize: '0.9rem',
            }}
          >
            {errorMsg}
          </div>
        )}

        {/* Primary Admin Navigation Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '1.75rem' }}>
          {[
            { id: 'works', label: 'Portfolio Works & Uploads (3 Segments)', icon: ImagePlus },
            { id: 'site', label: 'Website Headings & Texts', icon: Sparkles },
            { id: 'profile', label: 'Personal Profile & Photos', icon: User },
            { id: 'cv', label: 'CV: Education, Internships & Skills', icon: FileText },
            { id: 'security', label: 'Security & Login', icon: ShieldCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={active ? 'btn-emerald-glow' : 'btn-glass-pill'}
                style={{ padding: '0.68rem 1.2rem', fontSize: '0.88rem' }}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: 3 PORTFOLIO SEGMENTS */}
        {activeTab === 'works' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Segment Switcher */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              {[
                { key: 'uiux', label: 'UI/UX Designer Works & Projects', icon: Figma },
                { key: 'photography', label: 'Photography Work & Samples', icon: Camera },
                { key: 'drawings', label: 'Drawings Work & Samples', icon: PenTool },
              ].map((seg) => {
                const Icon = seg.icon;
                const active = activeSegment === seg.key;
                return (
                  <button
                    key={seg.key}
                    type="button"
                    onClick={() => setActiveSegment(seg.key)}
                    className="btn-glass-pill"
                    style={{
                      padding: '0.65rem 1.15rem',
                      fontSize: '0.88rem',
                      borderColor: active ? '#6ee7b7' : 'rgba(52, 211, 153, 0.22)',
                      background: active ? 'rgba(16, 185, 129, 0.2)' : 'rgba(8, 18, 14, 0.72)',
                    }}
                  >
                    <Icon size={16} color="#34d399" />
                    <span>{seg.label} ({draft.categories[seg.key].items.length})</span>
                  </button>
                );
              })}
            </div>

            {/* Segment Meta Texts */}
            <div style={cardBoxStyle}>
              <h2 style={{ margin: '0 0 1rem', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                Segment Heading & Description
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={labelStyle}>Button & Section Label</label>
                  <input
                    style={inputStyle}
                    value={currentCat.label}
                    onChange={(e) => {
                      const next = structuredClone(draft);
                      next.categories[activeSegment].label = e.target.value;
                      setDraft(next);
                    }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Short Tagline</label>
                  <input
                    style={inputStyle}
                    value={currentCat.tagline}
                    onChange={(e) => {
                      const next = structuredClone(draft);
                      next.categories[activeSegment].tagline = e.target.value;
                      setDraft(next);
                    }}
                  />
                </div>
              </div>
              <div style={{ marginTop: '0.9rem' }}>
                <label style={labelStyle}>Segment Description</label>
                <textarea
                  rows={2}
                  style={inputStyle}
                  value={currentCat.description}
                  onChange={(e) => {
                    const next = structuredClone(draft);
                    next.categories[activeSegment].description = e.target.value;
                    setDraft(next);
                  }}
                />
              </div>
            </div>

            {/* Add / Upload New Work Form */}
            <form onSubmit={addWorkToSegment} style={cardBoxStyle}>
              <h2 style={{ margin: '0 0 1rem', fontFamily: 'var(--font-display)', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Plus size={18} color="#34d399" />
                <span>Upload / Add New Work to {currentCat.label}</span>
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem' }}>
                <div>
                  <label style={labelStyle}>Title *</label>
                  <input
                    style={inputStyle}
                    placeholder="e.g., E-Commerce Checkout Redesign"
                    value={newItem.title}
                    onChange={(e) => setNewItem((p) => ({ ...p, title: e.target.value }))}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Subtitle</label>
                  <input
                    style={inputStyle}
                    placeholder="e.g., Mobile UX Case Study"
                    value={newItem.subtitle}
                    onChange={(e) => setNewItem((p) => ({ ...p, subtitle: e.target.value }))}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Tag / Category Badge</label>
                  <input
                    style={inputStyle}
                    placeholder="e.g., Figma Prototype"
                    value={newItem.tag}
                    onChange={(e) => setNewItem((p) => ({ ...p, tag: e.target.value }))}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Year</label>
                  <input
                    style={inputStyle}
                    value={newItem.year}
                    onChange={(e) => setNewItem((p) => ({ ...p, year: e.target.value }))}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Tools / Camera / Medium</label>
                  <input
                    style={inputStyle}
                    placeholder="e.g., Figma, Auto-Layout / Canon 50mm / Charcoal"
                    value={newItem.tools}
                    onChange={(e) => setNewItem((p) => ({ ...p, tools: e.target.value }))}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Live Link / Prototype URL (Optional)</label>
                  <input
                    style={inputStyle}
                    placeholder="https://..."
                    value={newItem.projectUrl}
                    onChange={(e) => setNewItem((p) => ({ ...p, projectUrl: e.target.value }))}
                  />
                </div>
              </div>

              <div style={{ marginTop: '0.9rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.9rem', alignItems: 'end' }}>
                <div>
                  <label style={labelStyle}>Upload Picture / Artwork File *</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleUploadSampleImage(
                        e.target.files?.[0],
                        (url) => setNewItem((p) => ({ ...p, imageUrl: url })),
                        'new-item'
                      )
                    }
                    style={{ ...inputStyle, padding: '0.52rem' }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Or Image URL</label>
                  <input
                    style={inputStyle}
                    placeholder="/uploads/samples/..."
                    value={newItem.imageUrl}
                    onChange={(e) => setNewItem((p) => ({ ...p, imageUrl: e.target.value }))}
                  />
                </div>
              </div>

              {newItem.imageUrl && (
                <div style={{ marginTop: '0.85rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img
                    src={newItem.imageUrl}
                    alt="Preview"
                    style={{ width: '130px', height: '82px', objectFit: 'cover', borderRadius: '10px', border: '1px solid rgba(52, 211, 153, 0.4)' }}
                  />
                  <span style={{ fontSize: '0.82rem', color: '#6ee7b7' }}>
                    {uploadingId === 'new-item' ? 'Uploading...' : 'Image ready to publish!'}
                  </span>
                </div>
              )}

              <div style={{ marginTop: '0.9rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.9rem' }}>
                <div>
                  <label style={labelStyle}>Summary Paragraph</label>
                  <textarea
                    rows={3}
                    style={inputStyle}
                    placeholder="Describe the goal, concept, or design problem solved..."
                    value={newItem.summary}
                    onChange={(e) => setNewItem((p) => ({ ...p, summary: e.target.value }))}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Workflow Steps (Comma-separated)</label>
                  <input
                    style={{ ...inputStyle, marginBottom: '0.65rem' }}
                    placeholder="Research, Wireframe, UI Design, Prototype"
                    value={newItem.workflowText}
                    onChange={(e) => setNewItem((p) => ({ ...p, workflowText: e.target.value }))}
                  />
                  <label style={labelStyle}>Detailed Bullet Notes (One per line)</label>
                  <textarea
                    rows={2}
                    style={inputStyle}
                    placeholder="Key insight or outcome..."
                    value={newItem.detailsText}
                    onChange={(e) => setNewItem((p) => ({ ...p, detailsText: e.target.value }))}
                  />
                </div>
              </div>

              <div style={{ marginTop: '1rem' }}>
                <button type="submit" className="btn-emerald-glow">
                  <Plus size={16} />
                  <span>Add & Publish to {currentCat.shortLabel}</span>
                </button>
              </div>
            </form>

            {/* Existing Items List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                Manage Existing {currentCat.label} ({currentCat.items.length})
              </h3>
              {currentCat.items.map((item, idx) => (
                <div key={item.id} style={cardBoxStyle}>
                  <div className="admin-work-row">
                    <div>
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        style={{
                          width: '100%',
                          aspectRatio: '16 / 10',
                          objectFit: 'cover',
                          borderRadius: '12px',
                          border: '1px solid rgba(52, 211, 153, 0.3)',
                          marginBottom: '0.5rem',
                        }}
                      />
                      <label style={{ ...labelStyle, fontSize: '0.68rem' }}>Replace Image</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleUploadSampleImage(
                            e.target.files?.[0],
                            (url) => updateWorkField(activeSegment, idx, 'imageUrl', url),
                            item.id
                          )
                        }
                        style={{ width: '100%', fontSize: '0.75rem', color: '#cbd5e1' }}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: '#34d399' }}>
                          Item #{idx + 1}
                        </span>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button type="button" onClick={() => moveWorkItem(activeSegment, idx, -1)} className="btn-glass-pill" style={{ padding: '0.35rem 0.6rem' }} title="Move Up">
                            <ArrowUp size={14} />
                          </button>
                          <button type="button" onClick={() => moveWorkItem(activeSegment, idx, 1)} className="btn-glass-pill" style={{ padding: '0.35rem 0.6rem' }} title="Move Down">
                            <ArrowDown size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteWorkItem(activeSegment, idx)}
                            className="btn-glass-pill"
                            style={{ padding: '0.35rem 0.65rem', borderColor: 'rgba(248, 113, 113, 0.45)', color: '#fca5a5' }}
                            title="Delete Item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.65rem' }}>
                        <div>
                          <label style={labelStyle}>Title</label>
                          <input style={inputStyle} value={item.title} onChange={(e) => updateWorkField(activeSegment, idx, 'title', e.target.value)} />
                        </div>
                        <div>
                          <label style={labelStyle}>Subtitle</label>
                          <input style={inputStyle} value={item.subtitle} onChange={(e) => updateWorkField(activeSegment, idx, 'subtitle', e.target.value)} />
                        </div>
                        <div>
                          <label style={labelStyle}>Tag</label>
                          <input style={inputStyle} value={item.tag} onChange={(e) => updateWorkField(activeSegment, idx, 'tag', e.target.value)} />
                        </div>
                        <div>
                          <label style={labelStyle}>Year</label>
                          <input style={inputStyle} value={item.year} onChange={(e) => updateWorkField(activeSegment, idx, 'year', e.target.value)} />
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.65rem' }}>
                        <div>
                          <label style={labelStyle}>Tools / Medium</label>
                          <input style={inputStyle} value={item.tools} onChange={(e) => updateWorkField(activeSegment, idx, 'tools', e.target.value)} />
                        </div>
                        <div>
                          <label style={labelStyle}>Workflow Steps (Comma-separated)</label>
                          <input
                            style={inputStyle}
                            value={(item.workflow || []).join(', ')}
                            onChange={(e) =>
                              updateWorkField(
                                activeSegment,
                                idx,
                                'workflow',
                                e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                              )
                            }
                          />
                        </div>
                      </div>

                      <div>
                        <label style={labelStyle}>Summary</label>
                        <textarea rows={2} style={inputStyle} value={item.summary} onChange={(e) => updateWorkField(activeSegment, idx, 'summary', e.target.value)} />
                      </div>

                      <div>
                        <label style={labelStyle}>Detail Bullets (One per line)</label>
                        <textarea
                          rows={2}
                          style={inputStyle}
                          value={(item.details || []).join('\n')}
                          onChange={(e) =>
                            updateWorkField(
                              activeSegment,
                              idx,
                              'details',
                              e.target.value.split('\n').map((s) => s.trim()).filter(Boolean)
                            )
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: WEBSITE HEADINGS & TEXTS */}
        {activeTab === 'site' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={cardBoxStyle}>
              <h2 style={{ margin: '0 0 1rem', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                Hero, Navigation & Section Copy
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0.9rem' }}>
                {[
                  ['brandName', 'Brand Name'],
                  ['brandTag', 'Brand Tagline'],
                  ['heroBadge', 'Hero Top Pill Badge'],
                  ['heroTitle', 'Main Hero Headline'],
                  ['heroPrimaryCta', 'Primary CTA Label'],
                  ['heroSecondaryCta', 'Secondary CTA Label'],
                  ['showcaseHeading', 'Showcase Section Title'],
                  ['workflowHeading', 'Workflow Section Title'],
                  ['footerNote', 'Footer Note'],
                ].map(([field, label]) => (
                  <div key={field}>
                    <label style={labelStyle}>{label}</label>
                    <input
                      style={inputStyle}
                      value={draft.site[field] || ''}
                      onChange={(e) => {
                        const next = structuredClone(draft);
                        next.site[field] = e.target.value;
                        setDraft(next);
                      }}
                    />
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '0.9rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.9rem' }}>
                <div>
                  <label style={labelStyle}>Hero Subtitle</label>
                  <textarea
                    rows={3}
                    style={inputStyle}
                    value={draft.site.heroSubtitle}
                    onChange={(e) => {
                      const next = structuredClone(draft);
                      next.site.heroSubtitle = e.target.value;
                      setDraft(next);
                    }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Showcase Subtitle</label>
                  <textarea
                    rows={3}
                    style={inputStyle}
                    value={draft.site.showcaseSubheading}
                    onChange={(e) => {
                      const next = structuredClone(draft);
                      next.site.showcaseSubheading = e.target.value;
                      setDraft(next);
                    }}
                  />
                </div>
              </div>
            </div>

            <div style={cardBoxStyle}>
              <h3 style={{ margin: '0 0 1rem', fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
                3-Step Creative Workflow Cards
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                {draft.workflowSteps.map((step, i) => (
                  <div key={step.id} style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(4, 10, 8, 0.75)', border: '1px solid rgba(52, 211, 153, 0.16)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <label style={labelStyle}>Step {step.stepNumber} Title</label>
                    <input
                      style={inputStyle}
                      value={step.title}
                      onChange={(e) => {
                        const next = structuredClone(draft);
                        next.workflowSteps[i].title = e.target.value;
                        setDraft(next);
                      }}
                    />
                    <label style={labelStyle}>Subtitle</label>
                    <input
                      style={inputStyle}
                      value={step.subtitle}
                      onChange={(e) => {
                        const next = structuredClone(draft);
                        next.workflowSteps[i].subtitle = e.target.value;
                        setDraft(next);
                      }}
                    />
                    <label style={labelStyle}>Description</label>
                    <textarea
                      rows={3}
                      style={inputStyle}
                      value={step.description}
                      onChange={(e) => {
                        const next = structuredClone(draft);
                        next.workflowSteps[i].description = e.target.value;
                        setDraft(next);
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PERSONAL PROFILE & PHOTOS */}
        {activeTab === 'profile' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={cardBoxStyle}>
              <h2 style={{ margin: '0 0 1rem', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                Contact Details & Personal Identity
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.9rem' }}>
                {[
                  ['fullName', 'Full Name'],
                  ['headline', 'Profile Headline'],
                  ['statusText', 'Course / Job Status Banner'],
                  ['phone', 'Phone Number'],
                  ['email', 'Email ID'],
                  ['linkedin', 'LinkedIn URL'],
                  ['instagram', 'Instagram URL'],
                  ['location', 'Location'],
                ].map(([field, label]) => (
                  <div key={field}>
                    <label style={labelStyle}>{label}</label>
                    <input
                      style={inputStyle}
                      value={draft.profile[field] || ''}
                      onChange={(e) => {
                        const next = structuredClone(draft);
                        next.profile[field] = e.target.value;
                        setDraft(next);
                      }}
                    />
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '0.9rem' }}>
                <label style={labelStyle}>Biographical Sketch / About Me</label>
                <textarea
                  rows={4}
                  style={inputStyle}
                  value={draft.profile.bio}
                  onChange={(e) => {
                    const next = structuredClone(draft);
                    next.profile.bio = e.target.value;
                    setDraft(next);
                  }}
                />
              </div>
            </div>

            <div style={cardBoxStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                    Personal Profile Portraits (Used ONLY in Profile Button & Modal)
                  </h3>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Select which photo appears on the floating Profile Button, or upload a new portrait.
                  </p>
                </div>
                <label className="btn-emerald-glow" style={{ padding: '0.55rem 1.1rem', fontSize: '0.84rem' }}>
                  <ImagePlus size={15} />
                  <span>{uploadingId === 'profile-new' ? 'Uploading...' : 'Upload Portrait'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUploadProfileImage(e.target.files?.[0])}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '1rem' }}>
                {(draft.profile.personalPhotos || []).map((ph, idx) => {
                  const isAvatar = draft.profile.avatarUrl === ph.url;
                  return (
                    <div
                      key={ph.id || idx}
                      style={{
                        padding: '0.75rem',
                        borderRadius: '14px',
                        background: 'rgba(4, 10, 8, 0.8)',
                        border: isAvatar ? '1.5px solid #6ee7b7' : '1px solid rgba(52, 211, 153, 0.2)',
                      }}
                    >
                      <img
                        src={ph.url}
                        alt={ph.caption}
                        style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', objectPosition: 'top center', borderRadius: '10px', marginBottom: '0.6rem' }}
                      />
                      <input
                        style={{ ...inputStyle, padding: '0.45rem 0.6rem', fontSize: '0.8rem', marginBottom: '0.5rem' }}
                        value={ph.caption}
                        onChange={(e) => {
                          const next = structuredClone(draft);
                          next.profile.personalPhotos[idx].caption = e.target.value;
                          setDraft(next);
                        }}
                      />
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button
                          type="button"
                          onClick={() => {
                            const next = structuredClone(draft);
                            next.profile.avatarUrl = ph.url;
                            setDraft(next);
                          }}
                          className="btn-glass-pill"
                          style={{ flex: 1, padding: '0.35rem 0.5rem', fontSize: '0.74rem' }}
                        >
                          {isAvatar ? 'Active Button Pic' : 'Set Button Pic'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const next = structuredClone(draft);
                            next.profile.personalPhotos.splice(idx, 1);
                            setDraft(next);
                          }}
                          className="btn-glass-pill"
                          style={{ padding: '0.35rem 0.5rem', color: '#fca5a5', borderColor: 'rgba(248, 113, 113, 0.4)' }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CV EDITOR */}
        {activeTab === 'cv' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Education Editor */}
            <div style={cardBoxStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
                <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.18rem' }}>Education</h2>
                <button
                  type="button"
                  onClick={() => {
                    const next = structuredClone(draft);
                    next.profile.education.unshift({
                      id: `edu-${Date.now()}`,
                      degree: 'New Course / Degree',
                      institution: 'Institution Name',
                      score: 'Completed',
                      year: '2026',
                    });
                    setDraft(next);
                  }}
                  className="btn-glass-pill"
                  style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem' }}
                >
                  <Plus size={14} /> Add Education
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {draft.profile.education.map((edu, idx) => (
                  <div key={edu.id} className="admin-edu-row">
                    <input
                      style={inputStyle}
                      value={edu.degree}
                      onChange={(e) => {
                        const next = structuredClone(draft);
                        next.profile.education[idx].degree = e.target.value;
                        setDraft(next);
                      }}
                    />
                    <input
                      style={inputStyle}
                      value={edu.institution}
                      onChange={(e) => {
                        const next = structuredClone(draft);
                        next.profile.education[idx].institution = e.target.value;
                        setDraft(next);
                      }}
                    />
                    <input
                      style={inputStyle}
                      value={edu.score}
                      onChange={(e) => {
                        const next = structuredClone(draft);
                        next.profile.education[idx].score = e.target.value;
                        setDraft(next);
                      }}
                    />
                    <input
                      style={inputStyle}
                      value={edu.year}
                      onChange={(e) => {
                        const next = structuredClone(draft);
                        next.profile.education[idx].year = e.target.value;
                        setDraft(next);
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = structuredClone(draft);
                        next.profile.education.splice(idx, 1);
                        setDraft(next);
                      }}
                      className="btn-glass-pill"
                      style={{ padding: '0.55rem', color: '#fca5a5' }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Courses Editor */}
            <div style={cardBoxStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
                <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.18rem' }}>Courses & Certifications</h2>
                <button
                  type="button"
                  onClick={() => {
                    const next = structuredClone(draft);
                    next.profile.courses.unshift({
                      id: `crs-${Date.now()}`,
                      title: 'New Certificate',
                      provider: 'Platform',
                    });
                    setDraft(next);
                  }}
                  className="btn-glass-pill"
                  style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem' }}
                >
                  <Plus size={14} /> Add Course
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {draft.profile.courses.map((c, idx) => (
                  <div key={c.id} className="admin-course-row">
                    <input
                      style={inputStyle}
                      value={c.title}
                      onChange={(e) => {
                        const next = structuredClone(draft);
                        next.profile.courses[idx].title = e.target.value;
                        setDraft(next);
                      }}
                    />
                    <input
                      style={inputStyle}
                      value={c.provider}
                      onChange={(e) => {
                        const next = structuredClone(draft);
                        next.profile.courses[idx].provider = e.target.value;
                        setDraft(next);
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = structuredClone(draft);
                        next.profile.courses.splice(idx, 1);
                        setDraft(next);
                      }}
                      className="btn-glass-pill"
                      style={{ padding: '0.55rem', color: '#fca5a5' }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills & Languages Editor */}
            <div style={cardBoxStyle}>
              <h2 style={{ margin: '0 0 0.9rem', fontFamily: 'var(--font-display)', fontSize: '1.18rem' }}>
                Skills & Languages (Comma-separated)
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.9rem' }}>
                {[
                  ['designAndCreative', 'Design & Creative Skills'],
                  ['analyticalTools', 'Analytical Tools'],
                  ['officeSuite', 'MS Office'],
                  ['softSkills', 'Soft Skills'],
                ].map(([k, lbl]) => (
                  <div key={k}>
                    <label style={labelStyle}>{lbl}</label>
                    <input
                      style={inputStyle}
                      value={(draft.profile.skills[k] || []).join(', ')}
                      onChange={(e) => {
                        const next = structuredClone(draft);
                        next.profile.skills[k] = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                        setDraft(next);
                      }}
                    />
                  </div>
                ))}
                <div>
                  <label style={labelStyle}>Languages Known</label>
                  <input
                    style={inputStyle}
                    value={(draft.profile.languages || []).join(', ')}
                    onChange={(e) => {
                      const next = structuredClone(draft);
                      next.profile.languages = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
                      setDraft(next);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: ADMIN SECURITY & LOGIN CREDENTIALS */}
        {activeTab === 'security' && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setErrorMsg('');
              setStatusMsg('');

              const currentAuth = getEffectiveAdminAuth(draft);
              const validCurrent = await verifyAdminCredentials(currentAuth.email, credCurrentPw, draft);
              if (!validCurrent) {
                setErrorMsg('Current password is incorrect.');
                return;
              }

              const nextEmail = String(credNewEmail || '').trim().toLowerCase();
              if (!nextEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
                setErrorMsg('Please enter a valid Admin Email ID.');
                return;
              }

              if (credNewPw || credConfirmPw) {
                if (credNewPw.length < 6) {
                  setErrorMsg('New password must be at least 6 characters.');
                  return;
                }
                if (credNewPw !== credConfirmPw) {
                  setErrorMsg('New password and confirm password do not match.');
                  return;
                }
              }

              const updatedAuth = {
                email: nextEmail,
                passwordHash: credNewPw ? await hashAdminPassword(credNewPw) : currentAuth.passwordHash,
              };

              const next = structuredClone(draft);
              next.adminAuth = updatedAuth;
              setDraft(next);
              persistAuthLocally(updatedAuth);
              setSessionAuthenticated(updatedAuth);
              await persistAll(next);

              setCredCurrentPw('');
              setCredNewPw('');
              setCredConfirmPw('');
              setStatusMsg(
                `Admin credentials updated (${updatedAuth.email}). Use "Export JSON" if you also need an updated static portfolio.json file.`
              );
            }}
            style={cardBoxStyle}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.45rem' }}>
              <KeyRound size={20} color="#34d399" />
              <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.22rem' }}>
                Admin Login Email & Password
              </h2>
            </div>
            <p style={{ margin: '0 0 1.25rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              Current Admin Email ID:{' '}
              <strong style={{ color: '#a7f3d0' }}>{getEffectiveAdminAuth(draft).email}</strong>
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.95rem' }}>
              <div>
                <label htmlFor="sec-current-pw" style={labelStyle}>Current Password *</label>
                <input
                  id="sec-current-pw"
                  type="password"
                  required
                  autoComplete="current-password"
                  style={inputStyle}
                  placeholder="Enter current password to confirm"
                  value={credCurrentPw}
                  onChange={(e) => setCredCurrentPw(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="sec-new-email" style={labelStyle}>Admin Email ID *</label>
                <input
                  id="sec-new-email"
                  type="email"
                  required
                  style={inputStyle}
                  value={credNewEmail}
                  onChange={(e) => setCredNewEmail(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="sec-new-pw" style={labelStyle}>New Password (Optional)</label>
                <input
                  id="sec-new-pw"
                  type="password"
                  autoComplete="new-password"
                  style={inputStyle}
                  placeholder="Leave blank to keep current password"
                  value={credNewPw}
                  onChange={(e) => setCredNewPw(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="sec-confirm-pw" style={labelStyle}>Confirm New Password</label>
                <input
                  id="sec-confirm-pw"
                  type="password"
                  autoComplete="new-password"
                  style={inputStyle}
                  placeholder="Repeat new password"
                  value={credConfirmPw}
                  onChange={(e) => setCredConfirmPw(e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="submit" disabled={saving} className="btn-emerald-glow">
                <ShieldCheck size={16} />
                <span>{saving ? 'Updating...' : 'Update Login Credentials'}</span>
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
