import './style.css';

type VideoItem = {
  video: string;
  poster: string;
  label: string;
};

const items: VideoItem[] = [
  {
    video: 'video/sue-vid1.mp4',
    poster: 'posters/sue-vid1-thumb.png',
    label: 'Sue video 1',
  },
  {
    video: 'video/sue-vid2.mp4',
    poster: 'posters/sue-vid2-thumb.png',
    label: 'Sue video 2',
  },
  {
    video: 'video/sue-vid3.mp4',
    poster: 'posters/sue-vid3-thumb.png',
    label: 'Sue video 3',
  },
];

function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL;
  const path = relativePath.replace(/^\//, '');
  return `${base}${path}`;
}

const pageBg = document.getElementById('page-bg');
if (pageBg) {
  pageBg.style.setProperty('--bg-image', `url('${assetUrl('images/background.jpg')}')`);
}

const brand = document.querySelector<HTMLAnchorElement>('.brand');
if (brand) {
  brand.href = import.meta.env.BASE_URL;
}

const videoA = document.getElementById('hero-video-a');
const videoB = document.getElementById('hero-video-b');
const thumbListEl = document.getElementById('thumb-list');

if (!(videoA instanceof HTMLVideoElement) || !(videoB instanceof HTMLVideoElement) || !thumbListEl) {
  throw new Error('Required DOM nodes missing');
}

const thumbList = thumbListEl;

/** Top / interactive player */
let activeVideo = videoA;
/** Hidden buffer: next clip loads here, then layers swap */
let inactiveVideo = videoB;

let currentIndex = -1;

function setActiveThumb(index: number): void {
  const buttons = thumbList.querySelectorAll<HTMLButtonElement>('.thumb-btn');
  buttons.forEach((btn, i) => {
    const on = i === index;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

function selectVideo(index: number): void {
  const item = items[index];
  if (!item) return;
  if (index === currentIndex) return;

  if (currentIndex === -1) {
    activeVideo.removeAttribute('poster');
    activeVideo.src = assetUrl(item.video);
    activeVideo.addEventListener(
      'loadeddata',
      () => {
        activeVideo.currentTime = 0;
      },
      { once: true },
    );
    currentIndex = index;
    setActiveThumb(index);
    void activeVideo.play().catch(() => {
      /* autoplay may be blocked until user gesture; controls still work */
    });
    return;
  }

  inactiveVideo.pause();
  inactiveVideo.removeAttribute('poster');
  inactiveVideo.src = assetUrl(item.video);

  const onReady = (): void => {
    inactiveVideo.currentTime = 0;

    inactiveVideo.classList.remove('is-inactive');
    inactiveVideo.classList.add('is-active');
    inactiveVideo.setAttribute('aria-hidden', 'false');

    activeVideo.classList.remove('is-active');
    activeVideo.classList.add('is-inactive');
    activeVideo.setAttribute('aria-hidden', 'true');
    activeVideo.pause();

    const temp = activeVideo;
    activeVideo = inactiveVideo;
    inactiveVideo = temp;

    currentIndex = index;
    setActiveThumb(index);

    void activeVideo.play().catch(() => {
      /* autoplay may be blocked until user gesture; controls still work */
    });
  };

  inactiveVideo.addEventListener('loadeddata', onReady, { once: true });
}

items.forEach((item, index) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'thumb-btn';
  btn.setAttribute('role', 'listitem');
  btn.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
  btn.setAttribute('aria-label', `Play ${item.label}`);

  const img = document.createElement('img');
  img.src = assetUrl(item.poster);
  img.alt = '';
  img.width = 160;
  img.height = 90;
  img.decoding = 'async';
  img.loading = 'lazy';

  btn.appendChild(img);
  btn.addEventListener('click', () => selectVideo(index));
  thumbList.appendChild(btn);
});

selectVideo(0);
