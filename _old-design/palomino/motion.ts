import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, CustomEase);

// Curvas de la skill de Emil Kowalski: ease-out fuerte para entradas, in-out fuerte para lo que viaja.
CustomEase.create('out', '0.23, 1, 0.32, 1');
CustomEase.create('inOut', '0.77, 0, 0.175, 1');

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);

/* Intro: el marco se dibuja, el nombre se descifra y la cortina sube. */
function preloader(): gsap.core.Timeline | null {
  const pl = $('[data-preloader]');
  if (!pl || document.documentElement.classList.contains('no-intro')) return null;
  try { sessionStorage.setItem('atenas-intro', '1'); } catch {}

  const word = pl.querySelector<HTMLElement>('[data-scramble]')!;
  const target = word.dataset.scramble!;
  const glyphs = 'ATENSGYM0123456789';
  const scramble = { p: 0 };

  return gsap.timeline({ onComplete: () => pl.remove() })
    .from(pl.querySelector('.pl-frame'), { clipPath: 'inset(0 100% 100% 0)', duration: 0.7, ease: 'inOut' }, 0)
    .from(pl.querySelectorAll('.pl-line'), { scaleY: 0, duration: 0.7, ease: 'inOut', stagger: 0.08 }, 0.15)
    .to(scramble, {
      p: 1, duration: 0.9, ease: 'none',
      onUpdate: () => {
        const n = Math.floor(scramble.p * target.length);
        word.textContent = [...target].map((c, i) =>
          i < n || c === ' ' ? c : glyphs[Math.floor(Math.random() * glyphs.length)]).join('');
      },
    }, 0.2)
    .to(pl.querySelectorAll('.pl-line--a'), { left: '0%', duration: 0.6, ease: 'inOut' }, 1.15)
    .to(pl.querySelectorAll('.pl-line--b'), { left: '100%', duration: 0.6, ease: 'inOut' }, 1.15)
    .to(pl, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'inOut' }, 1.5);
}

/* Hero: las palabras suben desde su máscara y la imagen respira con el scroll. */
function hero(tl: gsap.core.Timeline) {
  tl.from('[data-hero-word]', { yPercent: 110, duration: 1.1, ease: 'out', stagger: 0.12 })
    .from('[data-hero-intro]', { opacity: 0, y: 16, duration: 0.8, ease: 'out' }, '-=0.7');

  gsap.fromTo('[data-hero-media] > *', { scale: 1.12 }, { scale: 1.3, ease: 'none',
    scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-title', { yPercent: 18, opacity: 0.2, ease: 'none',
    scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true } });
}

/* Revelados genéricos: una vez, al entrar al 88% de la ventana. */
function reveals() {
  $$('[data-reveal]').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: 'out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  // Etiquetas con punto: el punto crece y el texto entra.
  $$('.label').forEach((el) => {
    gsap.from(el, { opacity: 0, x: -12, duration: 0.7, ease: 'out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
}

/* Comunidad: las fotos se abren desde abajo, escalonadas, y derivan a velocidades distintas. */
function community() {
  $$('[data-shot]').forEach((shot, i) => {
    gsap.from(shot.querySelector('.shot-img'), { clipPath: 'inset(100% 0 0 0)', duration: 1.2, ease: 'inOut', delay: (i % 3) * 0.1,
      scrollTrigger: { trigger: shot, start: 'top 90%', once: true } });
  });
  // El paralaje del collage solo en escritorio; en teléfono la grilla queda alineada.
  gsap.matchMedia().add('(min-width: 900px)', () => {
    $$('[data-shot]').forEach((shot, i) => {
      gsap.fromTo(shot, { y: 40 + (i % 3) * 30 }, { y: -(20 + (i % 3) * 30), ease: 'none',
        scrollTrigger: { trigger: '.community-grid', start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });
}

/* Cifras: la sección se abre en un círculo y los dígitos ruedan hasta su valor. */
function figures() {
  const wrap = $('[data-circle]');
  if (!wrap) return;
  gsap.fromTo(wrap.firstElementChild, { clipPath: 'circle(18% at 50% 50%)' }, {
    clipPath: 'circle(75% at 50% 50%)', ease: 'none',
    scrollTrigger: { trigger: wrap, start: 'top 85%', end: 'top 10%', scrub: true },
  });
  $$('[data-fig]').forEach((fig, i) => {
    gsap.from(fig.querySelectorAll('.reel-strip'), {
      y: 0, duration: 1.6, ease: 'inOut', stagger: 0.12, delay: (i % 3) * 0.1,
      scrollTrigger: { trigger: fig, start: 'top 80%', once: true },
    });
  });
}

/* Planes: cada tarjeta se encoge y oscurece cuando la siguiente se le apila encima. */
function planStack() {
  const cards = $$('[data-card]');
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (!next) return;
    gsap.to(card.querySelector('[data-card-inner]'), {
      scale: 0.94, filter: 'brightness(0.45)', ease: 'none',
      scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 120px', scrub: true },
    });
  });
}

/* Sede: el párrafo entra por líneas y las fotos se desplazan en paralaje. */
function story() {
  $$('[data-parallax]').forEach((el) => {
    const amt = Number(el.dataset.parallax);
    gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  const text = $('[data-lines]');
  if (text) {
    gsap.from(text, { opacity: 0, y: 32, filter: 'blur(6px)', duration: 1.1, ease: 'out',
      scrollTrigger: { trigger: text, start: 'top 85%', once: true } });
  }
}

/* Cierre: el titular gigante sube y la palabra del footer se descubre con el scroll. */
function closing() {
  gsap.from('[data-cta-word]', { yPercent: 110, duration: 1.1, ease: 'out', stagger: 0.12,
    scrollTrigger: { trigger: '.cta', start: 'top 70%', once: true } });
  gsap.from('[data-footer-word]', { yPercent: 40, ease: 'none',
    scrollTrigger: { trigger: '.cta', start: 'bottom bottom', end: 'max', scrub: true } });
}

if (reduce) {
  $$('[data-reveal]').forEach((el) => (el.style.opacity = '1'));
} else {
  const intro = preloader();
  const tl = gsap.timeline({ delay: intro ? 1.85 : 0.1 });
  hero(tl);
  reveals();
  community();
  figures();
  planStack();
  story();
  closing();
}

addEventListener('load', () => ScrollTrigger.refresh());
