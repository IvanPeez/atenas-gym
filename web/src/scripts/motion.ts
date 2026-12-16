import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, CustomEase);

// Curvas de la skill de Emil Kowalski: ease-out fuerte para entradas, in-out fuerte para lo que viaja.
CustomEase.create('out', '0.23, 1, 0.32, 1');
CustomEase.create('inOut', '0.77, 0, 0.175, 1');

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) =>
  [...root.querySelectorAll<T & Element>(s)] as unknown as T[];

/*
 * Repetición: cada animación se reproduce al entrar en pantalla (bajando o subiendo)
 * y vuelve a su estado inicial solo cuando el elemento sale por completo de la vista,
 * para que el reinicio nunca se vea.
 */
function replay(trigger: Element | string, anim: gsap.core.Animation, start = 'top 88%') {
  ScrollTrigger.create({ trigger, start, end: 'bottom 12%',
    onEnter: () => anim.play(), onEnterBack: () => anim.play() });
  ScrollTrigger.create({ trigger, start: 'top bottom', end: 'bottom top',
    onLeave: () => anim.pause(0), onLeaveBack: () => anim.pause(0) });
}

/* Titulares: cada línea sube desde detrás de su máscara, en cascada. */
function splitHeadings() {
  $$('[data-split]').forEach((h) => {
    const lines = $$('.line > span', h);
    const isHero = !!h.closest('#top');
    const tw = gsap.fromTo(lines, { yPercent: 108, y: 0 },
      { yPercent: 0, y: 0, duration: isHero ? 1.1 : 0.95, ease: 'out', stagger: 0.08, delay: isHero ? 0.15 : 0, paused: true });
    replay(h, tw, isHero ? 'top bottom' : 'top 90%');
  });
}

/* Hero: texto, botones, tarjeta de hoy y cifras entran después del titular. */
function heroFade() {
  const items = $$('[data-hero-fade]');
  if (!items.length) return;
  const tw = gsap.fromTo(items, { opacity: 0, y: 28 },
    { opacity: 1, y: 0, duration: 0.9, ease: 'out', stagger: 0.07, delay: 0.55, paused: true });
  replay('#top', tw, 'top bottom');
}

/* Revelados: bloques sueltos suben con un leve desenfoque. */
function reveals() {
  $$('[data-reveal]').forEach((el) => {
    const tw = gsap.fromTo(el, { opacity: 0, y: 24, filter: 'blur(4px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'out', paused: true });
    replay(el, tw);
  });
}

/* Grillas de tarjetas: suben escalonadas y la foto se asienta desde un zoom leve. */
function cards() {
  $$('[data-cards]').forEach((grid) => {
    const items = [...grid.children];
    const imgs = $$('[data-zoom]', grid);
    const tl = gsap.timeline({ paused: true })
      .fromTo(items, { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 1, ease: 'out', stagger: 0.08 }, 0);
    if (imgs.length) tl.fromTo(imgs, { scale: 1.18 }, { scale: 1, duration: 1.4, ease: 'out', stagger: 0.08 }, 0);
    replay(grid, tl, 'top 85%');
  });
}

/* Barras segmentadas: las horas abiertas se encienden de izquierda a derecha. */
function segments() {
  $$('[data-segs]').forEach((bar) => {
    const lit = $$('i.on, i.now', bar);
    if (!lit.length) return;
    const tw = gsap.fromTo(lit, { opacity: 0.12, scaleY: 0.5 },
      { opacity: 1, scaleY: 1, duration: 0.5, ease: 'out', stagger: 0.025, paused: true,
        delay: bar.closest('#top') ? 0.9 : 0 });
    replay(bar, tw, bar.closest('#top') ? 'top bottom' : 'top 92%');
  });
}

/* Fotos de fondo: paralaje lento. */
function bgPhotos() {
  $$('[data-bg-photo]').forEach((img) => {
    const section = img.closest('section, footer')!;
    gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* Imagen de la llamada final: se asienta mientras la tarjeta cruza la pantalla. */
function ctaPhoto() {
  $$('.cta [data-zoom]').forEach((img) => {
    gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: 'none',
      scrollTrigger: { trigger: img.parentElement!, start: 'top bottom', end: 'bottom 60%', scrub: true } });
  });
}

/* Marca gigante del pie: sube despacio al llegar al final. */
function giant() {
  const el = document.querySelector('[data-giant]');
  if (!el) return;
  gsap.fromTo(el, { yPercent: 35, opacity: 0.4 }, { yPercent: 0, opacity: 1, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: true } });
}

/* Cifras: cuentan de 0 a su valor. */
function counters() {
  $$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const n = { v: 0 };
    el.textContent = '0';
    const tw = gsap.to(n, { v: end, duration: 1.6, ease: 'out', paused: true,
      onUpdate: () => (el.textContent = String(Math.round(n.v))) });
    replay(el, tw, 'top 95%');
  });
}

// Se inicia después de los demás scripts de la página (p. ej. el que pinta las horas de hoy).
function init() {
  if (reduce) {
    // Con movimiento reducido el video de fondo queda quieto en su póster.
    $$<HTMLVideoElement>('video[autoplay]').forEach((v) => v.pause());
    return;
  }
  splitHeadings();
  heroFade();
  reveals();
  cards();
  segments();
  bgPhotos();
  ctaPhoto();
  giant();
  counters();
}
setTimeout(init, 0);

addEventListener('load', () => ScrollTrigger.refresh());
