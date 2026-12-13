import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="backdrop" aria-hidden="true">
    <video class="backdrop-video" autoplay muted loop playsinline webkit-playsinline preload="auto" disablepictureinpicture>
      <source src="/mon-mafia-background.mp4" type="video/mp4" />
    </video>
    <div class="backdrop-shade"></div>
  </div>

  <header class="topbar">
    <a class="brand" href="/" aria-label="Møn Mafia home">MØN <strong>MAFIA</strong></a>
    <nav class="desktop-nav" aria-label="Main navigation">
      <a class="nav-link current" href="/">Home</a>
      <div class="nav-dropdown">
        <button class="nav-trigger" type="button" aria-expanded="false">Guild <span class="chevron">⌄</span></button>
        <div class="dropdown-panel"><a href="/signup">Join the guild</a></div>
      </div>
      <div class="nav-dropdown">
        <button class="nav-trigger" type="button" aria-expanded="false">Raids <span class="chevron">⌄</span></button>
        <div class="dropdown-panel">
          <a href="/raids">Raid HQ</a>
          <a href="/raids/softreserve">Soft Reserve</a>
          <a href="/raids/tactics">Boss tactics</a>
        </div>
      </div>
    </nav>
    <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false"><span></span><span></span></button>
  </header>

  <main class="hero" aria-label="Møn Mafia">
    <h1>MØN <span>MAFIA</span></h1>
  </main>

  <nav class="mobile-menu" aria-label="Mobile navigation" aria-hidden="true">
    <a href="/">Home</a>
    <details><summary>Guild</summary><a href="/signup">Join the guild</a></details>
    <details><summary>Raids</summary><a href="/raids">Raid HQ</a><a href="/raids/softreserve">Soft Reserve</a><a href="/raids/tactics">Boss tactics</a></details>
  </nav>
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

document.querySelectorAll('.nav-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const parent = trigger.closest('.nav-dropdown');
    const willOpen = trigger.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('.nav-trigger').forEach((other) => {
      other.setAttribute('aria-expanded', 'false');
      other.closest('.nav-dropdown').classList.remove('open');
    });
    trigger.setAttribute('aria-expanded', String(willOpen));
    parent.classList.toggle('open', willOpen);
  });
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav-dropdown')) {
    document.querySelectorAll('.nav-dropdown').forEach((item) => {
      item.classList.remove('open');
      item.querySelector('.nav-trigger').setAttribute('aria-expanded', 'false');
    });
  }
});

// Explicitly start the supplied background clip. Muted autoplay is allowed by
// modern browsers; retry when the tab becomes visible if playback was deferred.
const video = document.querySelector('.backdrop-video');
const backdrop = document.querySelector('.backdrop');
video.muted = true;
video.defaultMuted = true;
video.loop = true;
video.autoplay = true;
video.playsInline = true;

async function startBackgroundVideo() {
  if (!video || document.visibilityState === 'hidden') return;
  try {
    if (video.readyState === 0) video.load();
    await video.play();
    backdrop.classList.remove('video-unavailable');
  } catch (error) {
    backdrop.classList.add('video-unavailable');
    console.warn('Møn Mafia background video could not autoplay:', error);
  }
}

video.addEventListener('canplay', startBackgroundVideo, { once: true });
video.addEventListener('error', () => {
  backdrop.classList.add('video-unavailable');
  console.error('Møn Mafia background video failed to load:', video.error);
});
document.addEventListener('visibilitychange', startBackgroundVideo);
window.addEventListener('pageshow', startBackgroundVideo);
startBackgroundVideo();
