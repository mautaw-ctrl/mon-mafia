import './style.css';

let THREE, FontLoader, TextGeometry, typeface;

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="scene-wrap" aria-hidden="true">
    <div class="vignette"></div>
    <div class="horizon-glow"></div>
    <div class="mountains mountains-back"></div>
    <div class="mountains mountains-front"></div>
    <div class="grain"></div>
  </div>
  <header class="topbar">
    <a class="brand" href="/" aria-label="Møn Mafia home">
      <span class="brand-crest">M</span>
      <span class="brand-name">MØN <b>MAFIA</b></span>
    </a>
    <nav class="desktop-nav" aria-label="Main navigation">
      <a class="active" href="#home">Home</a>
      <a href="/signup">Join the guild</a>
      <a href="/raids">Raids</a>
      <a href="/raids/softreserve">Soft Reserve</a>
    </nav>
    <a class="discord-link" href="#community"><span class="discord-dot"></span> Community <span class="arrow">↗</span></a>
    <button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
  </header>

  <main id="home">
    <section class="hero">
      <div class="eyebrow"><span class="eyebrow-line"></span> WORLD OF WARCRAFT · GUILD COMMUNITY <span class="eyebrow-line"></span></div>
      <div class="title-stage">
        <div class="title-fallback" aria-hidden="true">MØN MAFIA</div>
        <canvas id="title-canvas" aria-label="Three-dimensional Møn Mafia title"></canvas>
        <div class="title-shadow"></div>
      </div>
      <div class="hero-copy">
        <p class="hero-kicker">THE ISLAND HAS A GUILD.</p>
        <h1>A guild. A roster. <em>A raid.</em></h1>
        <p class="hero-description">Good people. Sharp blades. Questionable plans.<br class="desktop-break"> We make our own legends.</p>
      </div>
      <div class="hero-actions">
        <a class="button button-primary" href="/signup">Join the Mafia <span>↗</span></a>
        <a class="button button-quiet" href="/raids">Explore the guild <span>↓</span></a>
      </div>
      <div class="scroll-cue"><span class="scroll-line"></span> SCROLL TO EXPLORE</div>
      <div class="side-coordinate left-coordinate">54° 59′ N &nbsp; 12° 17′ E</div>
      <div class="side-coordinate right-coordinate">EST. ON MØN ISLAND</div>
    </section>

    <section class="below-fold" id="community">
      <div class="section-heading">
        <span class="section-overline">MORE THAN A RAID GROUP</span>
        <h2>Find your place <em>in the crew.</em></h2>
        <p>Whether you're here for progression, good company or a perfectly timed hearthstone, there's room at the table.</p>
      </div>
      <div class="feature-grid">
        <a class="feature-card" href="/signup">
          <span class="feature-number">01 / RECRUITMENT</span>
          <span class="feature-icon">✦</span>
          <h3>Join the guild</h3>
          <p>Meet the crew, find your role and get in on the action.</p>
          <span class="feature-link">FIND YOUR PLACE <b>↗</b></span>
        </a>
        <a class="feature-card" href="/raids">
          <span class="feature-number">02 / RAID HQ</span>
          <span class="feature-icon">⚔</span>
          <h3>Raid nights</h3>
          <p>Schedules, signups, roster details and everything before the pull.</p>
          <span class="feature-link">VIEW RAID HQ <b>↗</b></span>
        </a>
        <a class="feature-card" href="/raids/tactics">
          <span class="feature-number">03 / FIELD NOTES</span>
          <span class="feature-icon">⌖</span>
          <h3>Boss tactics</h3>
          <p>Clear, visual encounter notes. Less panic, more loot.</p>
          <span class="feature-link">STUDY THE ENCOUNTER <b>↗</b></span>
        </a>
      </div>
    </section>
  </main>

  <footer class="footer">
    <a class="footer-brand" href="/">MØN MAFIA<span> · WORLD OF WARCRAFT</span></a>
    <span>MADE ON MØN. BUILT FOR THE RAID.</span>
    <a href="#home">BACK TO TOP ↑</a>
  </footer>
  <div class="mobile-menu" aria-hidden="true">
    <a href="#home">Home</a><a href="/signup">Join the guild</a><a href="/raids">Raids</a><a href="/raids/softreserve">Soft Reserve</a>
  </div>
`;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const titleCanvas = document.querySelector('#title-canvas');
const fallback = document.querySelector('.title-fallback');
let renderer, scene, camera, titleGroup, animationFrame;
let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
let introStart = 0;

async function makeTitle() {
  const [threeModule, loaderModule, geometryModule, fontModule] = await Promise.all([
    import('three'),
    import('three/examples/jsm/loaders/FontLoader.js'),
    import('three/examples/jsm/geometries/TextGeometry.js'),
    import('./fonts/mon-mafia.typeface.json')
  ]);
  THREE = threeModule;
  FontLoader = loaderModule.FontLoader;
  TextGeometry = geometryModule.TextGeometry;
  typeface = fontModule.default;

  const width = titleCanvas.clientWidth;
  const height = titleCanvas.clientHeight;
  if (!width || !height) return;

  renderer = new THREE.WebGLRenderer({ canvas: titleCanvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 150);
  camera.position.set(0, 0.1, 43);

  scene.add(new THREE.AmbientLight(0x9b8b72, 1.8));
  const goldLight = new THREE.PointLight(0xffc66e, 170, 45);
  goldLight.position.set(-5, 5, 9);
  scene.add(goldLight);
  const redLight = new THREE.PointLight(0x9f2527, 240, 40);
  redLight.position.set(6, -3, 5);
  scene.add(redLight);
  const rimLight = new THREE.DirectionalLight(0xffe6b4, 3.2);
  rimLight.position.set(0, 5, 12);
  scene.add(rimLight);

  const font = new FontLoader().parse(typeface);
  const geometry = new TextGeometry('MØN MAFIA', {
    font, size: 2.45, depth: 0.62, curveSegments: 12,
    bevelEnabled: true, bevelThickness: 0.11, bevelSize: 0.055, bevelSegments: 4
  });
  geometry.computeBoundingBox();
  geometry.center();

  const sideMaterial = new THREE.MeshStandardMaterial({
    color: 0x51251d, metalness: 0.82, roughness: 0.31
  });
  const faceMaterial = new THREE.MeshStandardMaterial({
    color: 0xe7bd70, metalness: 0.78, roughness: 0.24,
    emissive: 0x3d1c08, emissiveIntensity: 0.22
  });
  const title = new THREE.Mesh(geometry, [faceMaterial, sideMaterial]);
  titleGroup = new THREE.Group();
  titleGroup.add(title);

  const box = new THREE.Box3().setFromObject(title);
  const titleWidth = box.max.x - box.min.x;
  titleGroup.userData.titleWidth = titleWidth;
  titleGroup.userData.baseScale = 1;
  scene.add(titleGroup);
  fitTitle();

  const ornamentMaterial = new THREE.MeshStandardMaterial({
    color: 0x9b6330, metalness: 0.8, roughness: 0.32,
    emissive: 0x351509, emissiveIntensity: 0.35
  });
  const lineGeo = new THREE.BoxGeometry(1, 0.018, 0.025);
  for (const y of [-1.12, 1.12]) {
    const line = new THREE.Mesh(lineGeo, ornamentMaterial);
    line.scale.x = 5.2;
    line.position.set(0, y, 0.1);
    titleGroup.add(line);
  }
  for (const x of [-5.45, 5.45]) {
    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 0), ornamentMaterial);
    diamond.position.set(x, 0, 0.22);
    diamond.rotation.z = Math.PI / 4;
    titleGroup.add(diamond);
  }

  const count = 900;
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 29;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 13;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 3;
    speeds[i] = 0.15 + Math.random() * 0.55;
    sizes[i] = 0.025 + Math.random() * 0.055;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
  particleGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  const particleMat = new THREE.PointsMaterial({
    color: 0xff9a4b, size: 0.075, transparent: true, opacity: 0.75,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);
  scene.userData.particles = particles;
  scene.userData.particleSpeeds = speeds;

  fallback.style.opacity = '0';
  titleCanvas.classList.add('ready');
  introStart = performance.now();
  animate();
}

function animate(now = performance.now()) {
  animationFrame = requestAnimationFrame(animate);
  if (!renderer || !scene || !camera) return;
  const elapsed = (now - introStart) / 1000;
  const intro = prefersReducedMotion ? 1 : THREE.MathUtils.smoothstep(elapsed, 0.15, 3.2);
  const finalDistance = scene.userData.finalDistance || 7.5;
  const easedDistance = THREE.MathUtils.lerp(Math.max(24, finalDistance * 4.2), finalDistance, intro);
  camera.position.z = easedDistance;
  camera.position.y = 0.1 + (1 - intro) * 0.6;
  camera.lookAt(0, 0, 0);

  targetX += (pointerX - targetX) * 0.035;
  targetY += (pointerY - targetY) * 0.035;
  if (titleGroup) {
    titleGroup.rotation.y = targetX * 0.13 + Math.sin(now * 0.00035) * 0.025;
    titleGroup.rotation.x = -targetY * 0.07;
    titleGroup.position.y = Math.sin(now * 0.0006) * 0.055;
  }
  const points = scene.userData.particles;
  const positions = points.geometry.attributes.position.array;
  const speeds = scene.userData.particleSpeeds;
  for (let i = 0; i < speeds.length; i++) {
    positions[i * 3 + 1] += speeds[i] * 0.008;
    positions[i * 3] += Math.sin(now * 0.00025 + i) * 0.001;
    if (positions[i * 3 + 1] > 7) {
      positions[i * 3 + 1] = -7;
      positions[i * 3] = (Math.random() - 0.5) * 29;
    }
  }
  points.geometry.attributes.position.needsUpdate = true;
  points.rotation.z = Math.sin(now * 0.00012) * 0.025;
  renderer.render(scene, camera);
}

function fitTitle() {
  if (!renderer || !camera || !titleGroup) return;
  const width = titleCanvas.clientWidth;
  const height = titleCanvas.clientHeight;
  if (!width || !height) return;
  const desiredWidth = Math.min(width * 0.0092, 12.8);
  titleGroup.scale.setScalar(desiredWidth / titleGroup.userData.titleWidth);
  const aspect = width / height;
  scene.userData.finalDistance = desiredWidth / (0.72 * 2 * Math.tan(THREE.MathUtils.degToRad(16)) * aspect);
}
function resize() {
  if (!renderer || !camera) return;
  const width = titleCanvas.clientWidth;
  const height = titleCanvas.clientHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  fitTitle();
}
function pointerMove(event) {
  pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
  pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
}
window.addEventListener('pointermove', pointerMove, { passive: true });
window.addEventListener('resize', resize);
makeTitle().catch(error => {
  console.error('3D title failed to initialize:', error);
  fallback.style.opacity = '1';
  titleCanvas.style.display = 'none';
});

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  mobileMenu.classList.toggle('open', !open);
  mobileMenu.setAttribute('aria-hidden', String(open));
});
mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileMenu.classList.remove('open');
  mobileMenu.setAttribute('aria-hidden', 'true');
}));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });
  document.querySelectorAll('.section-heading, .feature-card').forEach(el => observer.observe(el));
}
