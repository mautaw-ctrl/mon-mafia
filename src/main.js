import './style.css';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const app = document.querySelector('#app');
const raidUrl = 'https://forever.oxm.gg/g/wow-forever-4780/split-roster/cmxn66f7i00pt01pxvwomih7q';
const path = decodeURIComponent(window.location.pathname).replace(/\/$/, '') || '/';

const pages = {
  '/spil': {
    title: 'WOW GUESSER',
    subtitle: 'MØN MAFIA · WORLD OF WARCRAFT',
    description: 'Guess together. Hosted multiplayer game.',
    url: 'https://lostgamer.io/guessr/multiplayer/hNipPV7VxVGUhPzEagzI4'
  },
  '/kort': {
    title: 'WORLD MAP',
    subtitle: 'MØN MAFIA · WORLD OF WARCRAFT',
    description: 'Explore the World of Warcraft Forever map.',
    url: 'https://lostgamer.io/maps/world-of-warcraft-forever'
  },
  '/guild': {
    title: 'GUILD',
    subtitle: 'MØN MAFIA · WORLD OF WARCRAFT',
    description: 'Guild page · WoW Forever',
    url: 'https://forever.oxm.gg/g/wow-forever-4780'
  },
  '/ansøgning': {
    title: 'JOIN THE GUILD',
    subtitle: 'MØN MAFIA · WORLD OF WARCRAFT',
    description: 'Apply to join Møn Mafia on WoW Forever.',
    url: 'https://forever.oxm.gg/apply/wow-forever-4780'
  }
};
const page = pages[path];
if (page) window.location.replace(page.url);
const isRaidPage = path === '/raid';
document.title = isRaidPage ? 'Raid Roster | MØN MAFIA' : page ? page.title + ' | MØN MAFIA' : 'MØN MAFIA';

app.innerHTML = `
  <div class="backdrop" aria-hidden="true">
    <div class="orc-atmosphere"></div>
    <canvas class="ogre-canvas"></canvas>
    <div class="backdrop-shade"></div>
  </div>

  <header class="topbar">
    <a class="brand" href="/" aria-label="Møn Mafia home">MØN <strong>MAFIA</strong></a>
    <nav class="desktop-nav" aria-label="Main navigation">
      <a class="nav-link ${!page && !isRaidPage ? 'current' : ''}" href="/">Home</a>
      <a class="nav-link ${path === '/spil' ? 'current' : ''}" href="https://lostgamer.io/guessr/multiplayer/hNipPV7VxVGUhPzEagzI4">Spil</a>
      <a class="nav-link ${path === '/kort' ? 'current' : ''}" href="https://lostgamer.io/maps/world-of-warcraft-forever">Kort</a>
      <a class="nav-link" href="https://forever.oxm.gg/g/wow-forever-4780">Guild</a>
      <a class="nav-link" href="https://forever.oxm.gg/apply/wow-forever-4780">Ansøgning</a>
    </nav>
    <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false"><span></span><span></span></button>
  </header>

  ${isRaidPage ? `
    <main class="raid-page">
      <section class="raid-heading">
        <div>
          <span class="eyebrow">MØN MAFIA · WORLD OF WARCRAFT</span>
          <h1>RAID <span>ROSTER</span></h1>
          <p>Current split roster · WoW Forever</p>
        </div>
        <a class="raid-external" href="${raidUrl}" target="_blank" rel="noopener noreferrer">Open full roster <span aria-hidden="true">↗</span></a>
      </section>
      <section class="raid-frame-wrap" aria-label="WoW Forever raid roster">
        <iframe class="raid-frame" src="${raidUrl}" title="Møn Mafia WoW Forever split roster" loading="eager" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </section>
      <p class="raid-footnote">Roster data is hosted by WoW Forever / OXM. If the roster does not load here, use “Open full roster”.</p>
    </main>
  ` : `
    <main class="hero" aria-label="Møn Mafia">
      <h1>MØN <span>MAFIA</span></h1>
    </main>
  `}

  <nav class="mobile-menu" aria-label="Mobile navigation" aria-hidden="true">
    <a href="/">Home</a>
    <a href="https://lostgamer.io/guessr/multiplayer/hNipPV7VxVGUhPzEagzI4">Spil</a>
    <a href="https://lostgamer.io/maps/world-of-warcraft-forever">Kort</a>
    <a href="https://forever.oxm.gg/g/wow-forever-4780">Guild</a>
    <a href="https://forever.oxm.gg/apply/wow-forever-4780">Ansøgning</a>
  </nav>
  <section class="orc-player" aria-label="Møn Mafia music player">
    <div class="orc-player-mark" aria-hidden="true">♫</div>
    <div class="orc-player-info">
      <span class="orc-player-kicker">MØN MAFIA · SOUNDTRACK</span>
      <strong class="orc-player-title" id="xm-title">ORiON · MassDownloader</strong>
      <span class="orc-player-status" id="xm-status">Preparing module…</span>
    </div>
    <button class="orc-player-toggle" id="xm-toggle" type="button" disabled aria-label="Play soundtrack">▶</button>
    <label class="orc-player-volume" for="xm-volume" aria-label="Music volume">
      <span>VOL</span><input id="xm-volume" type="range" min="0" max="128" value="82">
    </label>
  </section>
    <a class="asset-credit" href="https://sketchfab.com/3d-models/fire-branded-ogre-39cbab6fbaf14ccc87444e06695a1a35" target="_blank" rel="noopener noreferrer">Ogre model by ribtibs · CC BY 4.0</a>
`;

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mobileMenu.classList.toggle('open', !isOpen);
  mobileMenu.setAttribute('aria-hidden', String(isOpen));
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
  });
});

const ogreCanvas = document.querySelector('.ogre-canvas');
const backdrop = document.querySelector('.backdrop');

const ogreScene = new THREE.Scene();
const ogreCamera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 100);
ogreCamera.position.set(0, 1.35, 8.2);
ogreCamera.lookAt(0, 1.35, 0);

const ogreRenderer = new THREE.WebGLRenderer({
  canvas: ogreCanvas,
  alpha: true,
  antialias: true,
  powerPreference: 'low-power'
});
ogreRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
ogreRenderer.setSize(window.innerWidth, window.innerHeight);
ogreRenderer.outputColorSpace = THREE.SRGBColorSpace;

ogreScene.add(new THREE.AmbientLight(0xffffff, 1.8));
const greenRim = new THREE.DirectionalLight(0x9bd65b, 2.8);
greenRim.position.set(-3, 5, 5);
ogreScene.add(greenRim);
const greenFill = new THREE.PointLight(0x4f9b32, 2.1, 14);
greenFill.position.set(3, 1.5, 4);
ogreScene.add(greenFill);
const forestFill = new THREE.PointLight(0x173e19, 3.2, 18);
forestFill.position.set(-4, -1, -2);
ogreScene.add(forestFill);

const ogreRoot = new THREE.Group();
ogreScene.add(ogreRoot);

const loader = new GLTFLoader();
loader.load('/fire-branded_ogre.glb', (gltf) => {
  const ogre = gltf.scene;
  ogre.traverse((part) => {
    if (!part.isMesh) return;
    part.castShadow = true;
    part.receiveShadow = true;
    const materials = Array.isArray(part.material) ? part.material : [part.material];
    materials.forEach((material) => {
      if (material.color) material.color.multiply(new THREE.Color(0.76, 1, 0.72));
      if (material.emissive) {
        material.emissive.set(0x102d0b);
        material.emissiveIntensity = 0.28;
      }
      material.needsUpdate = true;
    });
  });
  const bounds = new THREE.Box3().setFromObject(ogre);
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());
  ogre.position.sub(center);
  ogre.scale.setScalar(3.7 / Math.max(size.y, 0.01));
  ogreRoot.add(ogre);
  ogreRoot.position.set(0, 1.15, 0);
  backdrop.classList.add('ogre-loaded');
}, undefined, (error) => {
  console.error('Møn Mafia ogre background failed to load:', error);
  backdrop.classList.add('ogre-unavailable');
});

function resizeOgreScene() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  ogreCamera.aspect = width / height;
  ogreCamera.updateProjectionMatrix();
  ogreRenderer.setSize(width, height);
  ogreRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  ogreRoot.position.x = 0;
}
window.addEventListener('resize', resizeOgreScene);

const ogreClock = new THREE.Clock();
function animateOgre() {
  requestAnimationFrame(animateOgre);
  const t = ogreClock.getElapsedTime();
  ogreRoot.rotation.y = Math.sin(t * 0.18) * 0.12 - 0.12;
  ogreRoot.position.y = 1.15 + Math.sin(t * 0.65) * 0.035;
  ogreRenderer.render(ogreScene, ogreCamera);
}
animateOgre();

const xmToggle = document.querySelector('#xm-toggle');
const xmStatus = document.querySelector('#xm-status');
const xmVolume = document.querySelector('#xm-volume');
const xmModuleUrl = '/ORiON%20-%20MassDownloader%202.4.295%20SR1%20kg.xm';
let xmReady = false;

function loadClassicScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Could not load ' + src));
    document.head.appendChild(script);
  });
}

async function prepareXmPlayer() {
  try {
    await loadClassicScript('/jsxm/xm.js');
    await loadClassicScript('/jsxm/xmeffects.js');
    window.XMView.scope_width = 0;
    const response = await fetch(xmModuleUrl);
    if (!response.ok) throw new Error('The soundtrack file returned HTTP ' + response.status);
    const moduleBuffer = await response.arrayBuffer();
    if (!window.XMPlayer.load(moduleBuffer)) throw new Error('The XM module could not be decoded');
    window.XMPlayer.xm.global_volume = Number(xmVolume.value);
    xmReady = true;
    xmStatus.textContent = 'Loaded · ' + window.XMPlayer.xm.nchan + ' tracker channels';
    xmToggle.disabled = false;
  } catch (error) {
    console.error('Møn Mafia soundtrack failed to load:', error);
    xmStatus.textContent = 'Soundtrack unavailable';
    xmToggle.title = 'Could not load soundtrack';
  }
}

xmToggle.addEventListener('click', async () => {
  if (!xmReady) return;
  const player = window.XMPlayer;
  try {
    if (player.playing) {
      player.pause();
      xmToggle.textContent = '▶';
      xmToggle.setAttribute('aria-label', 'Play soundtrack');
      xmStatus.textContent = 'Paused · ORiON MassDownloader';
    } else {
      if (!player.audioctx) player.init();
      await player.audioctx.resume();
      player.xm.global_volume = Number(xmVolume.value);
      player.play();
      xmToggle.textContent = 'Ⅱ';
      xmToggle.setAttribute('aria-label', 'Pause soundtrack');
      xmStatus.textContent = 'Playing · ORiON MassDownloader';
    }
  } catch (error) {
    console.error('Møn Mafia soundtrack playback failed:', error);
    xmStatus.textContent = 'Playback failed · check browser audio settings';
  }
});

xmVolume.addEventListener('input', () => {
  if (xmReady) window.XMPlayer.xm.global_volume = Number(xmVolume.value);
});

prepareXmPlayer();
