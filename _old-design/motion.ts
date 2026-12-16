import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, CustomEase);

// Curvas de la skill de Emil Kowalski: ease-out fuerte para entradas, in-out fuerte para lo que viaja.
CustomEase.create('out', '0.23, 1, 0.32, 1');
CustomEase.create('inOut', '0.77, 0, 0.175, 1');

const header = document.getElementById('site-header');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* El header toma la tinta del capítulo que pasa debajo de él. */
function chapterHeader() {
  if (!header) return;
  document.querySelectorAll<HTMLElement>('[data-chapter]').forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 36px',
      end: 'bottom 36px',
      onToggle: (self) => {
        if (self.isActive) header.dataset.theme = el.dataset.chapter!;
      },
    });
  });
}

/* Revela sin movimiento: solo opacidad, para movimiento reducido. */
function revealQuiet() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.to(el, { opacity: 1, duration: 0.4, ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
}

function heroIntro() {
  const tl = gsap.timeline({ defaults: { ease: 'out' } });
  tl.from('[data-hero-field]', { scaleY: 0, duration: 1, ease: 'inOut' }, 0)
    .from('.hero-copy--above .hero-char, .hero-copy--below .hero-char', {
      yPercent: 110,
      duration: 0.9,
      stagger: { each: 0.035, grid: [2, 9] },
    }, 0.12)
    .from('[data-hero-lede]', { y: 20, opacity: 0, duration: 0.7 }, 0.45)
    .from('[data-hero-facts] > *', { y: 24, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.55);
}

/* Entradas por sección: cada grupo llega en orden de lectura, una sola vez. */
function sectionEntrances() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 28 }, {
      opacity: 1, y: 0, duration: 0.9, ease: 'out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // La escalera sube línea por línea.
  const stair = document.querySelector('[data-stair]');
  if (stair) {
    gsap.from(stair.querySelectorAll('.stair-inner'), {
      yPercent: 105, duration: 0.9, ease: 'out', stagger: 0.09,
      scrollTrigger: { trigger: stair, start: 'top 75%', once: true },
    });
  }

  // Fotos de la intro: se abren desde una máscara y luego derivan con el scroll.
  gsap.utils.toArray<HTMLElement>('.intro-photo').forEach((fig, i) => {
    gsap.from(fig, {
      clipPath: 'inset(100% 0% 0% 0%)', duration: 1.2, ease: 'inOut', delay: i * 0.12,
      scrollTrigger: { trigger: fig, start: 'top 85%', once: true },
    });
    gsap.fromTo(fig.querySelector('img'), { yPercent: -8 }, {
      yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // Planes: las barras suben como un gráfico.
  const steps = gsap.utils.toArray<HTMLElement>('.step');
  if (steps.length) {
    gsap.from(steps, {
      clipPath: 'inset(100% 0% 0% 0%)', duration: 1, ease: 'out', stagger: 0.06,
      scrollTrigger: { trigger: '[data-steps]', start: 'top 80%', once: true },
      clearProps: 'clipPath',
    });
  }

  // Horarios: cada franja de apertura se dibuja de izquierda a derecha.
  const bands = gsap.utils.toArray<HTMLElement>('.band');
  if (bands.length) {
    gsap.from(bands, {
      opacity: 0, y: 16, duration: 0.6, ease: 'out', stagger: 0.05,
      scrollTrigger: { trigger: '.bands', start: 'top 82%', once: true },
    });
    gsap.from('[data-bar]', {
      scaleX: 0, duration: 1, ease: 'inOut', stagger: 0.05, delay: 0.15,
      scrollTrigger: { trigger: '.bands', start: 'top 82%', once: true },
    });
  }

  // Muro de la Familia: celdas en orden, fotos con una deriva lenta.
  const wall = document.querySelector('[data-wall]');
  if (wall) {
    gsap.from(wall.children, {
      opacity: 0, scale: 0.96, duration: 0.8, ease: 'out', stagger: { each: 0.06, grid: 'auto', from: 'start' },
      scrollTrigger: { trigger: wall, start: 'top 80%', once: true },
    });
  }
  gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -10 }, {
      yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // Sede: cada fila sube su texto.
  gsap.utils.toArray<HTMLElement>('.row').forEach((row, i) => {
    gsap.from(row.children, {
      opacity: 0, y: 32, duration: 0.8, ease: 'out', delay: (i % 2) * 0.04,
      scrollTrigger: { trigger: row, start: 'top 92%', once: true },
    });
  });

  // Footer: el número sube al final.
  gsap.from('[data-footer-phone]', {
    yPercent: 40, opacity: 0, duration: 1, ease: 'out',
    scrollTrigger: { trigger: '[data-footer-phone]', start: 'top 95%', once: true },
  });
}

/* Escaparate: el escenario se fija y las tarjetas cruzan la foto de la sede. */
function showcase(mm: gsap.MatchMedia) {
  mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    const stage = document.querySelector<HTMLElement>('[data-showcase-stage]');
    const track = document.querySelector<HTMLElement>('[data-showcase-track]');
    const title = document.querySelector<HTMLElement>('[data-stage-title]');
    const bg = document.querySelector<HTMLElement>('[data-stage-bg]');
    if (!stage || !track) return;

    const distance = () => track.scrollWidth - track.parentElement!.clientWidth;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    tl.to(track, { x: () => -distance(), ease: 'none' }, 0)
      // El título sale antes de que la primera tarjeta llegue a su zona.
      .to(title, { x: () => -window.innerWidth * 0.25, opacity: 0, ease: 'none', duration: 0.08 }, 0)
      .fromTo(bg, { scale: 1.12 }, { scale: 1, ease: 'none' }, 0);
  });
}

chapterHeader();

if (reduce) {
  revealQuiet();
} else {
  const mm = gsap.matchMedia();
  heroIntro();
  sectionEntrances();
  showcase(mm);
}

window.addEventListener('load', () => ScrollTrigger.refresh());
