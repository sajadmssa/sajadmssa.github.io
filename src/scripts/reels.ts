// 3D video carousel: spring and inertia, tilt, card-to-player transition, keyboard support.
// With reduced motion every move is an instant jump.
const root = document.querySelector<HTMLElement>('[data-reels]');
if (root) init(root);

function el(tag: string, cls: string, text?: string) {
  const e = document.createElement(tag);
  e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

/* ---------- thumbnails: best quality first (a missing one comes back 120px wide) ---------- */
function thumb(it: any, img: HTMLImageElement) {
  if (!it.thumbnail) return img.remove();
  const best = it.thumbnail.replace('/hqdefault.', '/maxresdefault.');
  const fallback = () => { img.onload = null; img.onerror = () => img.remove(); img.src = it.thumbnail; };
  if (best !== it.thumbnail) {
    img.onload = () => { if (img.naturalWidth <= 120) fallback(); };
    img.onerror = fallback;
  } else img.onerror = () => img.remove();
  img.src = best;
}

// how visible a card is, by its distance from the front
function opacityAt(a: number) {
  if (a > 2.1) return 0;
  return a > 1 ? 0.4 : 1 - a * 0.16;
}

function init(root: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as unknown as T;
  const qa = (s: string) => Array.from(root.querySelectorAll<HTMLButtonElement>(s));
  const { items: ALL, t } = JSON.parse(q('[data-rl-data]').textContent!);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hoverOK = matchMedia('(hover: hover)').matches;
  const dir = document.documentElement.dir === 'rtl' ? -1 : 1; // "next" sits to the left in RTL
  const small = () => matchMedia('(max-width: 720px)').matches;
  const span = () => {
    if (small()) return 190;
    return matchMedia('(max-width: 1000px)').matches ? 270 : 340;
  };

  const stage = q('[data-rl-stage]'), rig = q('[data-rl-rig]'), dots = q('[data-rl-dots]');
  let list: any[] = [], items: HTMLElement[] = [], n = 0, lastCur = -1;
  let pos = 0, vel = 0, target = 0, raf = 0, tx = 0, ty = 0, mx = 0, my = 0;
  let drag: { x: number; p: number } | null = null, moved = false, lastX = 0, lastT = 0;
  let cat = '', proj = '', swapTimer = 0;

  const mod = (i: number) => ((i % n) + n) % n;
  const cur = () => (n ? mod(Math.round(pos)) : 0);
  const wrap = (i: number) => { const d = mod(i - pos); return d > n / 2 ? d - n : d; };

  function build() {
    items.forEach((e) => e.remove());
    items = list.map((it, i) => {
      const item = el('div', 'rl-item');
      item.setAttribute('role', 'button'); item.tabIndex = -1;
      item.setAttribute('aria-label', `${i + 1} ${t.of} ${n}: ${it.title}`);
      const tall = it.orientation === 'vertical';
      item.style.setProperty('--iw', tall ? 'var(--cw)' : 'calc(var(--cw) * 1.45)');
      item.style.setProperty('--ih', tall ? 'calc(var(--cw) * 16 / 9)' : 'calc(var(--cw) * 1.45 * 9 / 16)');
      const lift = el('div', 'rl-lift');
      const card = el('div', 'rl-card'); card.style.setProperty('--fd', `${(i * 0.8) % 4}s`);
      const img = el('img', 'rl-thumb') as HTMLImageElement; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
      img.draggable = false; // a native image drag would cancel the carousel gesture
      card.append(img); thumb(it, img);
      card.append(el('span', 'rl-tag', it.type === 'playlist' ? t.playlist : it.categoryLabel));
      const play = el('div', 'rl-play', '▶'); play.setAttribute('aria-hidden', 'true');
      const meta = el('div', 'rl-meta');
      meta.append(el('h3', '', it.title), el('small', '', [it.project?.label, it.duration].filter(Boolean).join(' · ')));
      card.append(play, meta);
      lift.append(el('div', 'rl-shadow'), card); item.append(lift);
      item.addEventListener('click', () => {
        if (moved) {
          return;
        }
        if (Math.abs(wrap(i)) < 0.5) {
          openPlayer(i, card);
        } else {
          go(i);
        }
      });
      if (hoverOK && !reduce) {
        card.addEventListener('pointermove', (e) => {
          if (i !== cur() || drag) return;
          const b = card.getBoundingClientRect();
          card.style.setProperty('--tx', `${(-((e.clientY - b.top) / b.height - 0.5) * 10).toFixed(2)}deg`);
          card.style.setProperty('--ty', `${(((e.clientX - b.left) / b.width - 0.5) * 12).toFixed(2)}deg`);
        });
        card.addEventListener('pointerleave', () => { card.style.removeProperty('--tx'); card.style.removeProperty('--ty'); });
      }
      rig.append(item);
      return item;
    });
    dots.replaceChildren(...list.map((_, i) => {
      const d = el('button', 'rl-dot') as HTMLButtonElement; d.type = 'button';
      d.setAttribute('aria-label', `${t.goto} ${i + 1}`); d.onclick = () => go(i); return d;
    }));
  }

  /* ---------- motion ---------- */
  function go(i: number) {
    let to = i;
    while (to - pos > n / 2) {
      to -= n;
    }
    while (to - pos < -n / 2) {
      to += n;
    }
    target = to;
    kick();
  }
  const step = (d: number) => { if (n) go(Math.round(target) + d); };
  // moves focus to where the carousel is heading, so focus and activation stay on the same card
  function focusTarget() {
    const next = items[mod(Math.round(target))];
    next.tabIndex = 0;
    next.style.visibility = 'visible';
    next.focus({ preventScroll: true });
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }
  function tick() {
    raf = 0;
    if (reduce) {
      if (!drag) {
        pos = target;
      }
      vel = 0;
      tx = 0;
      ty = 0;
    } else if (!drag) {
      vel = (vel + (target - pos) * 0.085) * 0.72;
      pos += vel;
    }
    mx += (tx - mx) * 0.08; my += (ty - my) * 0.08;
    rig.style.setProperty('--ry', `${(mx * 14).toFixed(2)}deg`);
    rig.style.setProperty('--rx', `${(-my * 9).toFixed(2)}deg`);
    render();
    const settled = !drag && Math.abs(vel) < 4e-4 && Math.abs(target - pos) < 5e-4 && Math.abs(mx - tx) < 1e-3 && Math.abs(my - ty) < 1e-3;
    if (!settled) raf = requestAnimationFrame(tick);
  }
  function render() {
    const count = q('[data-rl-count]');
    if (!n) { count.textContent = ''; return; }
    const gap = span(), depth = small() ? 150 : 210, rot = small() ? 26 : 36, c = cur();
    items.forEach((item, i) => {
      const off = wrap(i), a = Math.abs(off);
      const x = dir * off * gap - mx * 26 * (1 - Math.min(a, 2) * 0.35);
      const op = opacityAt(a);
      item.style.transform = `translate3d(${x.toFixed(1)}px,0,${(-a * depth).toFixed(1)}px) rotateY(${(-dir * off * rot).toFixed(2)}deg) scale(${Math.max(0.6, 1 - a * 0.15).toFixed(3)})`;
      item.style.opacity = op.toFixed(3);
      // a hidden element loses focus, so the focused card stays in place while it travels in
      item.style.visibility = op === 0 && item !== document.activeElement ? 'hidden' : 'visible';
      item.style.zIndex = String(100 - Math.round(a * 10));
      item.style.pointerEvents = a > 1.5 ? 'none' : 'auto';
      item.tabIndex = i === c ? 0 : -1; // only the front card is in the tab order
      item.classList.toggle('active', i === c);
    });
    Array.from(dots.children).forEach((d, i) => d.setAttribute('aria-current', String(i === c)));
    count.innerHTML = `<b>${String(c + 1).padStart(2, '0')}</b> / ${String(n).padStart(2, '0')}`;
    if (c !== lastCur) {
      if (lastCur !== -1) q('[data-rl-live]').textContent = `${list[c].title} — ${c + 1} ${t.of} ${n}`;
      lastCur = c;
    }
  }

  stage.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, p: pos }; moved = false; vel = 0; lastX = e.clientX; lastT = performance.now(); });
  stage.addEventListener('pointermove', (e) => {
    if (drag) {
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) { moved = true; stage.classList.add('dragging'); }
      pos = drag.p - (dir * dx) / span(); target = pos;
      const now = performance.now(), dt = Math.max(1, now - lastT);
      vel = (((lastX - e.clientX) * dir) / span() / dt) * 16; lastX = e.clientX; lastT = now; kick();
    } else if (hoverOK && !reduce && e.pointerType === 'mouse') {
      const b = stage.getBoundingClientRect();
      tx = (e.clientX - b.left) / b.width - 0.5; ty = (e.clientY - b.top) / b.height - 0.5; kick();
    }
  });
  function endDrag(e: PointerEvent) {
    if (!drag) return;
    const start = drag.p, dx = e.clientX - drag.x;
    drag = null; stage.classList.remove('dragging');
    if (Math.abs(dx) < 6 || (Math.abs(dx) < span() * 0.2 && Math.abs(vel) < 0.05)) target = Math.round(start);
    else target = Math.round(pos + (reduce ? 0 : vel * 6));
    if (moved && n && stage.contains(document.activeElement)) focusTarget();
    kick(); setTimeout(() => { moved = false; }, 0);
  }
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);
  stage.addEventListener('pointerleave', (e) => { endDrag(e); tx = 0; ty = 0; kick(); });
  stage.addEventListener('keydown', (e) => {
    if (!n) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const had = stage.contains(document.activeElement);
      step((e.key === 'ArrowRight' ? 1 : -1) * dir);
      if (had) focusTarget();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      // the destination (where focus already is), even if the carousel is still moving
      const c = mod(Math.round(target));
      openPlayer(c, items[c].querySelector<HTMLElement>('.rl-card')!);
    }
  });
  q('[data-rl-next]').addEventListener('click', () => step(1));
  q('[data-rl-prev]').addEventListener('click', () => step(-1));

  /* ---------- filters ---------- */
  function apply(instant = false) {
    qa('[data-rl-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.rlCat === cat)));
    qa('[data-rl-proj]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.rlProj === proj)));
    const run = () => {
      list = ALL.filter((it: any) => (!cat || it.category === cat) && (!proj || it.project?.id === proj));
      n = list.length; pos = vel = target = 0; lastCur = -1;
      build(); render();
      q('[data-rl-empty]').hidden = n > 0;
      stage.classList.remove('swap');
    };
    clearTimeout(swapTimer);
    if (instant || reduce) return run();
    stage.classList.add('swap'); swapTimer = window.setTimeout(run, 240);
  }
  qa('[data-rl-cat]').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.rlCat!; apply(); }));
  qa('[data-rl-proj]').forEach((b) => b.addEventListener('click', () => { proj = b.dataset.rlProj!; apply(); }));

  /* ---------- player: grows from the card; the iframe mounts after the move ends ---------- */
  const player = q<HTMLDialogElement>('[data-rl-player]');
  const sheet = player.querySelector<HTMLElement>('.rl-sheet')!;
  const screen = q('[data-rl-screen]'), frame = q('[data-rl-frame]');
  let pIdx = 0, flip: Animation | null = null;
  const stopFlip = () => { if (flip) { flip.onfinish = null; flip.cancel(); flip = null; } };
  function fill() {
    const it = list[pIdx];
    sheet.classList.toggle('v', it.orientation === 'vertical');
    q('[data-rl-title]').textContent = it.title;
    q('[data-rl-pn]').textContent = [it.project?.label ?? it.categoryLabel, it.duration].filter(Boolean).join(' · ');
    q('[data-rl-desc]').textContent = it.description;
    q('[data-rl-pcount]').innerHTML = `<b>${pIdx + 1}</b> / ${list.length}`;
    const link = q<HTMLAnchorElement>('[data-rl-link]');
    link.hidden = !it.url; if (it.url) link.href = it.url;
  }
  function mount() {
    const it = list[pIdx];
    frame.replaceChildren();
    q('[data-rl-note]').hidden = !!(it.playable && it.embedUrl);
    if (!it.playable || !it.embedUrl) return;
    const f = document.createElement('iframe');
    f.src = it.embedUrl; f.title = it.title; f.allowFullscreen = true;
    f.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.append(f);
  }
  function openPlayer(i: number, from: HTMLElement) {
    // while filters swap, the cards on screen no longer match the list
    if (stage.classList.contains('swap')) return;
    stopFlip(); pIdx = i; fill();
    const a = from.getBoundingClientRect();
    player.showModal();
    document.dispatchEvent(new CustomEvent('modal:open'));
    const b = screen.getBoundingClientRect();
    if (reduce || !a.width || !b.width) return mount();
    const dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2);
    flip = screen.animate(
      [{ transform: `translate(${dx}px,${dy}px) scale(${a.width / b.width},${a.height / b.height})` }, { transform: 'none' }],
      { duration: 520, easing: 'cubic-bezier(.2,.7,.1,1)' },
    );
    flip.onfinish = () => { flip = null; if (player.open) mount(); };
  }
  const pstep = (d: number) => { stopFlip(); pIdx = (pIdx + d + list.length) % list.length; fill(); mount(); };
  player.addEventListener('close', () => { stopFlip(); frame.replaceChildren(); document.dispatchEvent(new CustomEvent('modal:close')); });
  player.addEventListener('click', (e) => { if (e.target === player) player.close(); });
  player.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); pstep((e.key === 'ArrowRight' ? 1 : -1) * dir); }
  });
  q('[data-rl-close]').addEventListener('click', () => player.close());
  q('[data-rl-pnext]').addEventListener('click', () => pstep(1));
  q('[data-rl-pprev]').addEventListener('click', () => pstep(-1));

  /* ---------- scroll reveal (transform and opacity only) and pausing off screen ---------- */
  const cine = q('[data-rl-cine]'), heading = q('.rl-head');
  let queued = false;
  const onScroll = () => {
    if (queued || reduce) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const vh = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, (vh - heading.getBoundingClientRect().bottom + 80) / (vh * 0.6)));
      cine.style.setProperty('--rp', p.toFixed(3));
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { onScroll(); render(); });
  new IntersectionObserver((es) => es.forEach((e) => stage.classList.toggle('is-off', !e.isIntersecting)), { rootMargin: '160px 0px' }).observe(stage);

  /* ---------- start: ?video=<project id> preselects a project ---------- */
  const wanted = new URLSearchParams(location.search).get('video');
  if (wanted && ALL.some((it: any) => it.project?.id === wanted)) proj = wanted;
  apply(true);
  onScroll();
}
