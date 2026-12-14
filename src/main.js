import './style.css';

const app = document.querySelector('#app');
const raidUrl = 'https://forever.oxm.gg/g/wow-forever-4780/split-roster/cmxn66f7i00pt01pxvwomih7q';
const path = decodeURIComponent(window.location.pathname).replace(/\\/$/, '') || '/';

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
const isRaidPage = path === '/raid';
document.title = isRaidPage ? 'Raid Roster | MØN MAFIA' : page ? page.title + ' | MØN MAFIA' : 'MØN MAFIA';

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
      <a class="nav-link ${!page && !isRaidPage ? 'current' : ''}" href="/">Home</a>
      <a class="nav-link ${path === '/spil' ? 'current' : ''}" href="/spil">Spil</a>
      <a class="nav-link ${path === '/kort' ? 'current' : ''}" href="/kort">Kort</a>
      <div class="nav-dropdown">
        <button class="nav-trigger" type="button" aria-expanded="false">Guild <span class="chevron">⌄</span></button>
        <div class="dropdown-panel">
          <a href="/guild">Guild page</a>
          <a href="/ansøgning">Ansøgning</a>
        </div>
      </div>
      <div class="nav-dropdown">
        <button class="nav-trigger" type="button" aria-expanded="false">Raids <span class="chevron">⌄</span></button>
        <div class="dropdown-panel">
          <a href="/raid">Raid roster</a>
          <a href="/raids/softreserve">Soft Reserve</a>
          <a href="/raids/tactics">Boss tactics</a>
        </div>
      </div>
    </nav>
    <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false"><span></span><span></span></button>
  </header>

  ${page ? `
    <main class="game-page">
      <section class="game-heading">
        <div>
          <span class="eyebrow">${page.subtitle}</span>
          <h1>${page.title}</h1>
          <p>${page.description}</p>
        </div>
        <a class="raid-external" href="${page.url}" target="_blank" rel="noopener noreferrer">Open separately <span aria-hidden="true">↗</span></a>
      </section>
      <section class="game-frame-wrap" aria-label="${page.title}">
        <iframe class="game-frame" src="${page.url}" title="${page.title}" loading="eager" allow="fullscreen; gamepad; clipboard-read; clipboard-write" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
      </section>
      <p class="raid-footnote">External content is hosted by the linked service. If it does not load here, open it separately.</p>
    </main>
  ` : isRaidPage ? `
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
    <a href="/spil">Spil</a>
    <a href="/kort">Kort</a>
    <details><summary>Guild</summary><a href="/guild">Guild page</a><a href="/ansøgning">Ansøgning</a></details>
    <details><summary>Raids</summary><a href="/raid">Raid roster</a><a href="/raids/softreserve">Soft Reserve</a><a href="/raids/tactics">Boss tactics</a></details>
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
