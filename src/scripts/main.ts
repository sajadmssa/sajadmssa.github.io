// Site behaviour: smooth scroll, entrance and scroll animations, theme, navigation,
// command palette, project filters, pointer effects, lightbox and copy buttons.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));
const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------------- smooth scroll ---------------- */
let lenis: Lenis | null = null;
if (!reduced) {
  lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
// dialogs can stack (palette over the video player): resume only when none is left open
const resumeScroll = () => {
  if (!document.querySelector('dialog[open]')) lenis?.start();
};
// dialogs outside this file (video player) pause smooth scrolling
document.addEventListener('modal:open', () => lenis?.stop());
document.addEventListener('modal:close', resumeScroll);
const scrollToHash = (hash: string) => {
  const el = hash === '#top' ? document.body : $(hash);
  if (!el) return false;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: hash === '#top' ? 0 : -80 });
  else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  return true;
};
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
  if (!a || a.target === '_blank') return;
  const url = new URL(a.href, location.href);
  if (url.pathname !== location.pathname || !url.hash) return;
  if (scrollToHash(url.hash)) {
    e.preventDefault();
    history.pushState(null, '', url.hash);
    closeMenu();
  }
});

/* ---------------- theme ---------------- */
$$('[data-theme-toggle]').forEach((b) => b.addEventListener('click', toggleTheme));
function toggleTheme() {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  const apply = () => { root.dataset.theme = next; try { localStorage.setItem('theme', next); } catch {} };
  // circular reveal when supported
  const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (d.startViewTransition && !reduced) d.startViewTransition(apply); else apply();
}
try { localStorage.setItem('lang', root.lang); } catch {}

/* ---------------- nav: scrolled state, hide on scroll down, active link, progress ---------------- */
const nav = $('[data-nav]')!;
const bar = $('.progress span');
let lastY = window.scrollY;
const onScroll = () => {
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > 30);
  nav.classList.toggle('hide', y > lastY && y > 500 && !nav.querySelector('.mnav:not([hidden])'));
  lastY = y;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (bar) bar.style.setProperty('--p', String(max > 0 ? y / max : 0));
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const links = $$<HTMLAnchorElement>('[data-link]');
if (links.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle('active', l.dataset.link === en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((l) => { const s = document.getElementById(l.dataset.link!); if (s) io.observe(s); });
}

/* ---------------- mobile menu ---------------- */
const burger = $<HTMLButtonElement>('[data-burger]');
const mnav = $('#mnav');
function closeMenu() { if (!burger || !mnav) return; burger.setAttribute('aria-expanded', 'false'); mnav.hidden = true; }
burger?.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', String(open));
  mnav!.hidden = !open;
});
mnav?.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) closeMenu(); });

/* ---------------- command palette (Ctrl/Cmd + K) ---------------- */
const pal = $<HTMLDialogElement>('[data-palette]');
if (pal) {
  const input = $<HTMLInputElement>('[data-pal-input]', pal)!;
  const items = $$<HTMLElement>('[data-pal-item]', pal);
  const empty = $('[data-pal-empty]', pal)!;
  let sel = 0;
  const visible = () => items.filter((i) => !i.closest('li')!.hidden);
  const mark = () => visible().forEach((it, k) => it.classList.toggle('sel', k === sel));
  const filter = () => {
    const q = input.value.trim().toLowerCase();
    items.forEach((it) => { it.closest('li')!.hidden = !!q && !it.textContent!.toLowerCase().includes(q); });
    $$('.pal-group', pal).forEach((g) => { g.hidden = !$$('li:not([hidden]) [data-pal-item]', g).length; });
    empty.hidden = visible().length > 0;
    sel = 0; mark();
  };
  const open = () => { if (pal.open) return; input.value = ''; filter(); pal.showModal(); lenis?.stop(); input.focus(); };
  const close = () => { pal.close(); };
  pal.addEventListener('close', resumeScroll);
  $$('[data-palette-open]').forEach((b) => b.addEventListener('click', open));
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.open ? close() : open(); }
  });
  input.addEventListener('input', filter);
  input.addEventListener('keydown', (e) => {
    const v = visible();
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % v.length; mark(); v[sel]?.scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + v.length) % v.length; mark(); v[sel]?.scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter') { e.preventDefault(); v[sel]?.click(); }
  });
  pal.addEventListener('click', (e) => {
    if (e.target === pal) return close();
    const it = (e.target as Element).closest<HTMLElement>('[data-pal-item]');
    if (!it) return;
    if (it.dataset.action === 'theme') toggleTheme();
    close();
  });
}

/* ---------------- hero entrance + 3D ---------------- */
const heroWords = $$('[data-hero-word]');
if (heroWords.length && !reduced) {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  // Initial hidden state comes from CSS (no flash before this runs).
  tl.fromTo(heroWords, { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 1.3, stagger: 0.12 })
    .fromTo('[data-hero-item]', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08 }, '-=1.0')
    .fromTo('[data-hero-visual]', { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6 }, '-=1.4');
  // hero parallax on scroll
  gsap.to('.hero-in', { yPercent: -12, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}
const heroCanvas = $<HTMLCanvasElement>('[data-hero3d]');
if (heroCanvas && !reduced) {
  const go = () => import('./hero3d').then((m) => m.startHero3D(heroCanvas)).catch(() => {});
  ('requestIdleCallback' in window) ? (window as any).requestIdleCallback(go, { timeout: 1200 }) : setTimeout(go, 400);
}

/* ---------------- scroll reveal ---------------- */
const reveals = $$('[data-reveal]');
if (reduced) reveals.forEach((r) => r.classList.add('is-in'));
else {
  const rio = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); rio.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  reveals.forEach((r) => rio.observe(r));
}

/* timeline line fills as you scroll */
if (!reduced) {
  const line = $('[data-line-fill]');
  if (line) {
    gsap.to(line, { '--fill': 1, ease: 'none', scrollTrigger: { trigger: '[data-timeline]', start: 'top 75%', end: 'bottom 60%', scrub: true } });
  }
} else {
  $('[data-line-fill]')?.style.setProperty('--fill', '1');
}

/* ---------------- pointer effects: spotlight, tilt, magnetic ---------------- */
if (finePointer && !reduced) {
  document.addEventListener('pointermove', (e) => {
    const card = (e.target as Element).closest<HTMLElement>('[data-spot]');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  $$('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      gsap.to(el, { x: x * 0.25, y: y * 0.35, duration: 0.4, ease: 'power3.out' });
    });
    el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, .4)' }));
  });
}

/* ---------------- project filters (status + skill) ---------------- */
const grid = $('[data-grid]');
if (grid) {
  const cells = $$<HTMLElement>('.cell', grid);
  const btns = $$<HTMLButtonElement>('[data-filter]');
  const banner = $('[data-tech-banner]')!;
  const techName = $('[data-tech-name]')!;
  let status = 'all';
  let skill: string | null = null;
  const apply = () => {
    cells.forEach((c) => {
      const okS = status === 'all' || c.dataset.status === status;
      const okK = !skill || (JSON.parse(c.dataset.skills || '[]') as string[]).includes(skill);
      const show = okS && okK;
      if (show && c.hidden) { c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); }
      c.hidden = !show;
      if (show) c.classList.add('is-in');
    });
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === status)));
    banner.hidden = !skill;
    ScrollTrigger.refresh();
  };
  btns.forEach((b) => b.addEventListener('click', () => { status = b.dataset.filter!; apply(); }));
  $('[data-tech-clear]')?.addEventListener('click', () => { skill = null; apply(); });
  $$<HTMLButtonElement>('[data-skill]').forEach((b) => b.addEventListener('click', () => {
    skill = b.dataset.skill!;
    techName.textContent = b.dataset.label || skill;
    status = 'all';
    apply();
    scrollToHash('#projects');
  }));
}

/* ---------------- copy buttons ---------------- */
$$<HTMLButtonElement>('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy!); } catch { return; }
  b.classList.add('done');
  setTimeout(() => b.classList.remove('done'), 1600);
}));

/* ---------------- screenshot lightbox ---------------- */
const lb = $<HTMLDialogElement>('[data-lightbox-dialog]');
if (lb) {
  const img = $<HTMLImageElement>('[data-lightbox-img]', lb)!;
  const shots = $$<HTMLButtonElement>('[data-lightbox]');
  let i = 0;
  const show = (k: number) => { i = (k + shots.length) % shots.length; img.src = shots[i].dataset.lightbox!; img.alt = shots[i].querySelector('img')?.alt ?? ''; };
  shots.forEach((s, k) => s.addEventListener('click', () => { show(k); lb.showModal(); lenis?.stop(); }));
  lb.addEventListener('close', resumeScroll);
  $('[data-lightbox-close]', lb)!.addEventListener('click', () => lb.close());
  const rtl = root.dir === 'rtl';
  $('[data-lightbox-prev]', lb)!.addEventListener('click', () => show(i - 1));
  $('[data-lightbox-next]', lb)!.addEventListener('click', () => show(i + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(rtl ? i - 1 : i + 1);
    if (e.key === 'ArrowLeft') show(rtl ? i + 1 : i - 1);
  });
}
