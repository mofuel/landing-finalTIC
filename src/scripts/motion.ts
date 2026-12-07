import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function enterHero() {
  const building = '.hero-building img';
  const clouds = '.hero-cloud img';
  const navigation = '.wordmark:not(.footer-mark), .desktop-nav > *, .header-cta, .mobile-nav';
  const words = '[data-hero-word]';
  const support = '[data-hero-support]';
  const action = '[data-hero-action]';

  gsap.set('.hero-sky', { '--entry-sky': .2 });
  gsap.set(building, { opacity: 0, y: 55 });
  gsap.set(clouds, { opacity: 0, scale: .92 });
  gsap.set(navigation, { opacity: 0, y: -10 });
  gsap.set(words, { opacity: 0, yPercent: 108 });
  gsap.set([support, action].join(', '), { opacity: 0, y: 16 });

  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .to('.hero-sky', { '--entry-sky': 1, duration: .85 }, 0)
    .to(building, { opacity: 1, y: 0, duration: 1.4 }, .12)
    .to(clouds, { opacity: 1, scale: 1, duration: 1.45, stagger: .1 }, .16)
    .to(navigation, { opacity: 1, y: 0, duration: .55, stagger: .042 }, .24)
    .to(words, { opacity: 1, yPercent: 0, duration: .95, stagger: .085, ease: 'expo.out' }, .31)
    .to(support, { opacity: 1, y: 0, duration: .7 }, .64)
    .to(action, { opacity: 1, y: 0, duration: .65 }, .79);
}

function revealSections() {
  const cleanups: Array<() => void> = [];

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
    if (element.getBoundingClientRect().top < window.innerHeight * .86) return;

    const inset = element.matches('.editorial-film, [data-reveal="wipe-left"]')
      ? 'inset(0 0 0 100%)'
      : element.matches('.footer-mark')
        ? 'inset(100% 0 0 0)'
        : element.matches('.roles img, [data-reveal="wipe-right"]') ? 'inset(0 100% 0 0)' : undefined;
    const tween = gsap.timeline({ scrollTrigger: { trigger: element, start: 'top bottom', once: true } });
    if (inset) {
      tween.fromTo(element, { clipPath: inset }, { clipPath: 'inset(0%)', duration: 2, ease: 'power3.out', clearProps: 'clipPath' });
    } else {
      tween.fromTo(element, { opacity: 0 }, { opacity: 1, duration: .1, clearProps: 'opacity' }, 0)
        .fromTo(element, { y: 70 }, { y: 0, duration: 2, ease: 'expo.out', clearProps: 'transform' }, 0);
    }

    const showForKeyboard = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.matches(':focus-visible') && tween.progress() < 1) {
        tween.progress(1).pause();
      }
    };
    element.addEventListener('focusin', showForKeyboard);
    cleanups.push(() => element.removeEventListener('focusin', showForKeyboard));
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}

function revealType() {
  return gsap.utils.toArray<HTMLElement>('[data-ink]').map((element) => SplitText.create(element, {
    type: 'lines',
    linesClass: 'ink-line',
    autoSplit: true,
    onSplit: (split) => {
      const covers = split.lines.map((line) => {
        const cover = document.createElement('span');
        cover.className = 'ink-cover';
        cover.setAttribute('aria-hidden', 'true');
        line.append(cover);
        return cover;
      });
      return gsap.to(covers, {
        scaleX: 0, duration: 2, stagger: { amount: .15 }, ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top bottom-=200px', end: 'center center' },
      });
    },
  }));
}

function scrollScenes(hero: HTMLElement) {
  const track = gsap.timeline({
    defaults: { ease: 'power1.out' },
    scrollTrigger: {
      trigger: hero, start: 'top top', end: 'bottom top', scrub: .1,
      onUpdate: ({ progress }) => hero.toggleAttribute('data-copy-away', progress > .2),
    },
  });
  track.to(hero, { '--hero-rise': 1, duration: 1 }, 0)
    .to(hero, { '--hero-copy-away': 1, duration: .2 }, 0)
    .to(hero, { '--brand-outline': 1, duration: .01 }, .1)
    .to(hero, { '--brand-draw': 1, duration: .3 }, .1)
    .to(hero, { '--brand-outline': 0, duration: .2 }, .28)
    .to(hero, { '--brand-fill': 1, '--house-away': 1, duration: .1 }, .3)
    .to(hero, { '--hero-scroll': 1, duration: 1, ease: 'none' }, 0);

  gsap.fromTo('.chevrons > div:not(:first-child)', { xPercent: -10, scale: .8, opacity: .1 }, {
    xPercent: 0, scale: 1, opacity: 1, stagger: .2,
    scrollTrigger: { trigger: '.chevrons', start: 'top bottom', end: 'center center', scrub: 3 },
  });
  gsap.fromTo('.closing > img', { scale: 1 }, {
    scale: 1.1, ease: 'none',
    scrollTrigger: { trigger: '.closing', start: 'top bottom', end: 'bottom top', scrub: 1.5 },
  });
}

function initFilm() {
  const video = document.querySelector<HTMLVideoElement>('.editorial-film video');
  const toggle = document.querySelector<HTMLButtonElement>('.video-toggle');
  if (!video || !toggle || !('IntersectionObserver' in window)) return;

  let visible = false;
  let userChoice: boolean | undefined;

  const syncFilm = () => {
    if (visible && !document.hidden && (userChoice ?? !reducedMotion.matches)) {
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  };

  const updateButton = () => {
    toggle.textContent = video.paused ? 'Reproducir vídeo' : 'Pausar vídeo';
  };

  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    userChoice = video.paused;
    syncFilm();
  });
  video.addEventListener('play', updateButton);
  video.addEventListener('pause', updateButton);
  document.addEventListener('visibilitychange', syncFilm);
  reducedMotion.addEventListener('change', syncFilm);
  new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    syncFilm();
  }, { threshold: 0.28 }).observe(video);
}

export function initMotion() {
  const hero = document.querySelector<HTMLElement>('[data-hero-scene]');
  const stage = hero?.querySelector<HTMLElement>('.hero-stage');
  const header = document.querySelector<HTMLElement>('.site-header');
  if (!hero || !stage || !header) return;

  let frame = 0;
  let lastScroll = window.scrollY;
  let entered = false;

  const paint = () => {
    frame = 0;
    const enabled = !reducedMotion.matches;
    const top = window.scrollY;
    const heroBounds = hero.getBoundingClientRect();
    header.classList.toggle('is-solid', heroBounds.bottom < stage.offsetHeight * .35 || (!enabled && top > 65));
    if (top <= 24 || !enabled) header.classList.remove('is-away');
    else if (top > lastScroll + 2) header.classList.add('is-away');
    else if (top < lastScroll - 2) header.classList.remove('is-away');
    lastScroll = top;

  };

  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(paint);
  };

  const syncPreference = () => {
    hero.classList.toggle('scene-active', !reducedMotion.matches);
    schedule();
  };

  syncPreference();
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const lenis = new Lenis({ autoRaf: false, anchors: true, smoothWheel: true, syncTouch: false, lerp: .095 });
    const tick = (seconds: number) => lenis.raf(seconds * 1000);
    const onScroll = () => {
      ScrollTrigger.update();
      schedule();
    };
    gsap.ticker.add(tick);
    lenis.on('scroll', onScroll);
    scrollScenes(hero);
    const splitTitles = revealType();
    const clearReveals = revealSections();
    if (!entered && window.scrollY < 24) enterHero();
    entered = true;

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      clearReveals();
      splitTitles.forEach((title) => title.revert());
      hero.removeAttribute('data-copy-away');
    };
  });
  document.documentElement.classList.remove('prepare-entry');
  initFilm();
  reducedMotion.addEventListener('change', syncPreference);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
}
