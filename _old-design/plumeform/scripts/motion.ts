import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, CustomEase);

// Curvas de la skill de Emil Kowalski: ease-out fuerte para entradas, in-out fuerte para lo que viaja.
CustomEase.create('out', '0.23, 1, 0.32, 1');
CustomEase.create('inOut', '0.77, 0, 0.175, 1');

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);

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

/* Hero: titular, texto y botones suben en orden; luego entran los datos de la sede. */
function hero() {
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'out' } })
    .from('[data-hero-line]', { y: 24, opacity: 0, filter: 'blur(6px)', duration: 0.9, stagger: 0.09 }, 0.1)
    .from('[data-hero-facts] > div', { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.45);
  replay('#top', tl, 'top bottom');
}

/* Revelados: cada bloque entra con un leve desenfoque que se aclara. */
function reveals() {
  $$('[data-reveal]').forEach((el) => {
    const tw = gsap.fromTo(el, { opacity: 0, y: 24, filter: 'blur(4px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'out', paused: true });
    replay(el, tw);
  });
}

/* Planes: las tarjetas suben escalonadas, en orden de lectura. */
function planGrid() {
  const grid = document.querySelector('[data-plan-grid]');
  if (!grid) return;
  const tw = gsap.from(grid.children, { y: 32, opacity: 0, duration: 0.9, ease: 'out', stagger: 0.06, paused: true });
  replay(grid, tw, 'top 85%');
}

/* Fotos de fondo: paralaje lento detrás del vidrio. */
function bgPhotos() {
  $$('[data-bg-photo]').forEach((img) => {
    const section = img.closest('section, footer')!;
    gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* Cifra grande: cuenta de 0 a su valor. */
function counters() {
  $$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const n = { v: 0 };
    el.textContent = '0';
    const tw = gsap.to(n, { v: end, duration: 1.6, ease: 'out', paused: true,
      onUpdate: () => (el.textContent = String(Math.round(n.v))) });
    replay(el, tw, 'top 85%');
  });
}

/* Grilla de Instagram: las fotos aparecen en cascada. */
function showcase() {
  const grid = document.querySelector('[data-showcase] .grid');
  if (!grid) return;
  const tw = gsap.from(grid.querySelectorAll('li'),
    { opacity: 0, scale: 0.94, duration: 0.8, ease: 'out', stagger: 0.06, paused: true });
  replay(grid, tw, 'top 85%');
}

if (reduce) {
  $$('[data-reveal]').forEach((el) => (el.style.opacity = '1'));
  // Con movimiento reducido el video de fondo queda quieto en su póster.
  $$<HTMLVideoElement>('video[autoplay]').forEach((v) => v.pause());
} else {
  hero();
  reveals();
  planGrid();
  bgPhotos();
  counters();
  showcase();
}

addEventListener('load', () => ScrollTrigger.refresh());
