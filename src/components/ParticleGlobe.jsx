import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ParticleGlobe() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 480;

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSmallScreen,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Main Emerald Particle Sphere (adaptive density for desktop vs mobile)
    const count = isSmallScreen ? 2100 : 3600;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const radius = 2.35;

    const colorCore = new THREE.Color('#10b981');
    const colorBright = new THREE.Color('#6ee7b7');
    const colorDeep = new THREE.Color('#047857');

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const wave = 1 + 0.035 * Math.sin(phi * 10) * Math.cos(theta * 6);
      const r = radius * wave;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const mix = (Math.sin(theta * 3) + 1) * 0.5;
      const c = mix > 0.72 ? colorBright : mix > 0.3 ? colorCore : colorDeep;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const sphereGeo = new THREE.BufferGeometry();
    sphereGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sphereGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const sphereMat = new THREE.PointsMaterial({
      size: isSmallScreen ? 0.044 : 0.036,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const spherePoints = new THREE.Points(sphereGeo, sphereMat);
    group.add(spherePoints);

    // 2. Outer Atmospheric Halo Particles
    const haloCount = isSmallScreen ? 420 : 720;
    const haloPos = new Float32Array(haloCount * 3);
    for (let i = 0; i < haloCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2 * Math.PI;
      const phi = Math.acos(2 * v - 1);
      const r = radius * (1.08 + Math.random() * 0.28);
      haloPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      haloPos[i * 3 + 1] = r * Math.cos(phi);
      haloPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const haloGeo = new THREE.BufferGeometry();
    haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPos, 3));
    const haloMat = new THREE.PointsMaterial({
      size: 0.025,
      color: '#34d399',
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    group.add(new THREE.Points(haloGeo, haloMat));

    // 3. Three Vertical Particle Light Pillars
    const pillarCount = isSmallScreen ? 360 : 580;
    const pillarPos = new Float32Array(pillarCount * 3);
    const pillarXs = [-0.95, 0, 0.95];
    for (let i = 0; i < pillarCount; i++) {
      const px = pillarXs[i % 3];
      pillarPos[i * 3] = px + (Math.random() - 0.5) * 0.14;
      pillarPos[i * 3 + 1] = (Math.random() - 0.5) * 4.4;
      pillarPos[i * 3 + 2] = (Math.random() - 0.5) * 0.14 + 1.15;
    }
    const pillarGeo = new THREE.BufferGeometry();
    pillarGeo.setAttribute('position', new THREE.BufferAttribute(pillarPos, 3));
    const pillarMat = new THREE.PointsMaterial({
      size: 0.028,
      color: '#6ee7b7',
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pillars = new THREE.Points(pillarGeo, pillarMat);
    scene.add(pillars);

    // 4. Subtle tilted 3D orbital wire ring
    const ringGeo = new THREE.RingGeometry(2.85, 2.875, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#34d399',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.24,
    });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI * 0.42;
    orbitRing.rotation.y = Math.PI * 0.12;
    group.add(orbitRing);

    let mouseX = 0;
    let mouseY = 0;
    let scrollFactor = 0;
    let isVisible = true;
    let frameId = null;
    const clock = new THREE.Clock();

    const onPointerMove = (e) => {
      if (!isVisible) return;
      const w = window.innerWidth || 1200;
      const h = window.innerHeight || 900;
      mouseX = (e.clientX / w - 0.5) * 0.42;
      mouseY = (e.clientY / h - 0.5) * 0.22;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onScroll = () => {
      if (!isVisible) return;
      const maxHeroScroll = window.innerHeight || 900;
      scrollFactor = Math.min(1.2, Math.max(0, window.scrollY / maxHeroScroll));
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const renderFrame = () => {
      frameId = null;
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        group.rotation.y = elapsed * 0.16 + mouseX + scrollFactor * 0.55;
        group.rotation.x = Math.sin(elapsed * 0.35) * 0.08 + mouseY + scrollFactor * 0.24;
        orbitRing.rotation.z = elapsed * 0.12;
        pillars.position.y = Math.sin(elapsed * 0.8) * 0.08 - scrollFactor * 0.35;
        camera.position.z = 6.2 + scrollFactor * 0.85;
      }
      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    // Pause WebGL render loop whenever the globe scrolls off-screen
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible === isVisible) return;
        isVisible = nextVisible;
        if (isVisible) {
          clock.getDelta();
          if (frameId === null) {
            renderFrame();
          }
        } else if (frameId !== null) {
          cancelAnimationFrame(frameId);
          frameId = null;
        }
      },
      { rootMargin: '120px 0px' }
    );
    intersectionObserver.observe(container);

    renderFrame();

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      sphereGeo.dispose();
      sphereMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      pillarGeo.dispose();
      pillarMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="particle-globe-wrap" aria-hidden="true" />;
}
