import { useEffect, useState } from 'react';
import ViewerPortfolio from './pages/ViewerPortfolio';
import AdminPortal from './pages/AdminPortal';
import { fetchPortfolioData } from './utils/portfolioApi';

function getRouteFromPath() {
  const path = window.location.pathname.toLowerCase();
  if (path.startsWith('/admin') || window.location.hash.startsWith('#/admin')) {
    return 'admin';
  }
  return 'viewer';
}

export default function App() {
  const [route, setRoute] = useState(getRouteFromPath);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const onPop = () => setRoute(getRouteFromPath());
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetchPortfolioData()
      .then((res) => {
        if (active) setData(res.data);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load portfolio');
      });
    return () => {
      active = false;
    };
  }, []);

  const navigateTo = (target) => {
    const nextPath = target === 'admin' ? '/admin' : '/';
    window.history.pushState({}, '', nextPath);
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (error) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: '#fecaca', padding: '2rem' }}>
        <div>Error loading portfolio: {error}</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          color: '#6ee7b7',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.9rem',
        }}
      >
        Initializing 3D Portfolio Environment...
      </div>
    );
  }

  if (route === 'admin') {
    return (
      <AdminPortal
        data={data}
        onDataChange={(updated) => setData(updated)}
        onNavigateViewer={() => navigateTo('viewer')}
      />
    );
  }

  return (
    <ViewerPortfolio
      data={data}
      onNavigateAdmin={() => navigateTo('admin')}
    />
  );
}
