/* Hand-drawn doodles (original, Chennai + Taksheel's interests), shared by both pages. */
const DOODLES = {
  coffee: '<path d="M21 14h22M22 14l3 26h14l3-26M24 22h16"/><path d="M10 42h44M12 42l4 12h32l4-12"/><path d="M28 10c-2-2 2-4 0-6M35 10c-2-2 2-4 0-6"/>',
  auto: '<path d="M10 44V27q0-7 7-7h27q10 0 12 10l2 14z"/><path d="M12 20q18-9 36 0M16 26h14v10H16zM35 26v18"/><circle cx="18" cy="48" r="6"/><circle cx="50" cy="48" r="6"/><circle cx="56" cy="35" r="1.5"/>',
  kolam: '<path d="M32 8 56 32 32 56 8 32z"/><circle cx="32" cy="32" r="10"/><path d="M32 8c-7-7 7-7 0 0M56 32c7-7 7 7 0 0M32 56c7 7-7 7 0 0M8 32c-7 7-7-7 0 0"/><g fill="currentColor" stroke="none"><circle cx="32" cy="32" r="2"/><circle cx="32" cy="17" r="2"/><circle cx="47" cy="32" r="2"/><circle cx="32" cy="47" r="2"/><circle cx="17" cy="32" r="2"/></g>',
  gopuram: '<path d="M18 55h28l-3-9H21zM21 46h22l-2-8H23zM23 38h18l-2-8H25zM25 30h14l-2-8H27zM27 22h10l-2-6h-6zM32 16v-5"/><circle cx="32" cy="9" r="2"/><path d="M29 55v-5q3-3 6 0v5"/>',
  jasmine: '<path d="M4 30q28 22 56 0"/><g transform="translate(14 38)"><circle r="2.2"/><path d="M0-2.5q-2.5-5 0-7 2.5 2 0 7M2.5 0q5-2.5 7 0-2 2.5-7 0M0 2.5q2.5 5 0 7-2.5-2 0-7M-2.5 0q-5 2.5-7 0 2-2.5 7 0"/></g><g transform="translate(32 44)"><circle r="2.2"/><path d="M0-2.5q-2.5-5 0-7 2.5 2 0 7M2.5 0q5-2.5 7 0-2 2.5-7 0M0 2.5q2.5 5 0 7-2.5-2 0-7M-2.5 0q-5 2.5-7 0 2-2.5 7 0"/></g><g transform="translate(50 38)"><circle r="2.2"/><path d="M0-2.5q-2.5-5 0-7 2.5 2 0 7M2.5 0q5-2.5 7 0-2 2.5-7 0M0 2.5q2.5 5 0 7-2.5-2 0-7M-2.5 0q-5 2.5-7 0 2-2.5 7 0"/></g><path d="M23 42q1 4-1 7M41 42q-1 4 1 7"/><circle cx="22" cy="51" r="1.8"/><circle cx="42" cy="51" r="1.8"/>',
  cursor: '<path d="M8 14h48v36H8zM8 22h48M28 28v18l5-5 4 8 3-1.5-4-7.5h7z"/><g fill="currentColor" stroke="none"><circle cx="13" cy="18" r="1.3"/><circle cx="18" cy="18" r="1.3"/><circle cx="23" cy="18" r="1.3"/></g>',
  controller: '<path d="M16 24h32q10 0 10 14 0 12-8 10l-6-6H20l-6 6q-8 2-8-10 0-14 10-14zM18 33h8M22 29v8"/><circle cx="42" cy="31" r="2"/><circle cx="47" cy="36" r="2"/>',
  football: '<circle cx="32" cy="32" r="22"/><path d="M32 24l7.6 5.5-2.9 9h-9.4l-2.9-9zM32 24V11M39.6 29.5 51 26M36.7 38.5 44 49M27.3 38.5 20 49M24.4 29.5 13 26"/>',
  music: '<path d="M14 38v-6q0-18 18-18t18 18v6M10 36h8v16h-8zM46 36h8v16h-8z"/><path d="M30 26v10M30 26l6-2"/>',
  code: '<path d="M22 20 10 32l12 12M42 20l12 12-12 12M36 15l-8 34"/>',
  idli: '<ellipse cx="32" cy="44" rx="25" ry="8"/><path d="M16 40q0-8 9-8t9 8M30 40q0-8 9-8t9 8M23 33q0-8 9-8t9 8M26 18c-2-2 2-4 0-6M34 18c-2-2 2-4 0-6"/>',
  plane: '<path d="M8 30 56 12 40 52 30 36zM56 12 30 36"/><path d="M8 52q8-8 16-2" stroke-dasharray="3 4"/>',
  moon: '<path d="M40 12a20 20 0 1 0 12 28 16 16 0 1 1-12-28z"/><path d="M14 14l2 4 4 2-4 2-2 4-2-4-4-2 4-2zM50 50l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>',
  marina: '<path d="M20 34a12 12 0 0 1 24 0M8 34h48M8 42q6-4 12 0t12 0 12 0 12 0M12 50q6-4 12 0t12 0 12 0M32 16v-6M20 20l-3-4M44 20l3-4"/>',
  smile: '<circle cx="32" cy="32" r="22"/><path d="M22 37q10 10 20 0M25 26v3M39 26v3"/>',
  computer: '<path d="M14 10h36q4 0 4 4v26H10V14q0-4 4-4zM16 16h32v18H16zM26 40v6M38 40v6M6 46h52l-4 7H10z"/><path d="M24 22v3M40 22v3M26 28q6 5 12 0M44 50h4"/>',
  scribble: '<path d="M4 40q14-10 28-6t28-4" stroke-width="2.5"/>',
};
const TILES = ['lighthouse', 'dosa', 'bus', 'kolam', 'central', 'jigarthanda', 'mridangam', 'cricket', 'palm', 'meal', 'paperboat', 'lamp', 'chepauk', 'paniyaram', 'templetank'];

(() => {
  const sprite = `<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0" aria-hidden="true">
    <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter>
    ${Object.entries(DOODLES).map(([k, v]) => `<symbol id="d-${k}" viewBox="0 0 64 64">${v}</symbol>`).join('')}</svg>`;
  document.body.insertAdjacentHTML('afterbegin', sprite);

  // Side rails of tiles, doubled so the loop is seamless
  const tile = (k) => `<img class="tile" src="images/tiles/${k}.webp" width="240" height="240" alt="">`;
  document.querySelectorAll('[data-rail]').forEach((r, n) => {
    const order = n ? [...TILES].reverse() : TILES;
    r.innerHTML = `<div class="rail__track">${(order.map(tile).join('')).repeat(2)}</div>`;
  });

  // Marquees: each half must be wider than the screen, or translateX(-50%) shows a gap. One spare copy covers late-loading fonts.
  document.querySelectorAll('[data-marquee]').forEach((m) => {
    const run = m.firstElementChild;
    const half = Math.ceil(Math.max(innerWidth, screen.width) / run.offsetWidth) + 1;
    m.style.animationDuration = parseFloat(getComputedStyle(m).animationDuration) * half + 's'; // same speed at any length
    for (let i = 1; i < half * 2; i++) {
      const clone = run.cloneNode(true); clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a, button').forEach((a) => a.setAttribute('tabindex', '-1'));
      m.append(clone);
    }
  });

  // Letter-by-letter entrance
  document.querySelectorAll('[data-split]').forEach((el) => {
    const text = el.textContent; el.setAttribute('aria-label', text); el.textContent = '';
    [...text].forEach((ch, i) => { const s = document.createElement('span'); s.textContent = ch === ' ' ? ' ' : ch; s.style.setProperty('--i', i); s.setAttribute('aria-hidden', 'true'); el.append(s); });
  });

  // Beliefs: notes drop in and screenshots drift up as the section scrolls
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const sec = document.querySelector('[data-beliefs]');
  if (sec && !still.matches) {
    const notes = [...sec.querySelectorAll('.note')], cols = [...sec.querySelectorAll('[data-drift]')];
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = sec.getBoundingClientRect(), span = r.height - innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / span));
      notes.forEach((n, i) => n.classList.toggle('is-in', p > i / notes.length - 0.02));
      cols.forEach((c) => { c.style.transform = `translate3d(0, ${(0.5 - p) * +c.dataset.drift}vh, 0)`; });
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', update); update();
  } else if (sec) sec.classList.add('is-static');
})();

// Section links scroll without putting #about / #connect in the address bar.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href*="#"]:not(.skip)');
  if (!a || a.origin !== location.origin || a.pathname !== location.pathname) return;
  const t = document.getElementById(a.hash.slice(1));
  if (!t) return;
  e.preventDefault();
  t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
// Arriving from the other page (/#about, /work#brewmap): tidy the address, then jump (removing the hash cancels the browser's own jump).
if (location.hash && location.hash !== '#main') {
  const t = document.getElementById(location.hash.slice(1));
  history.replaceState(null, '', location.pathname + location.search);
  if (t) addEventListener('load', () => t.scrollIntoView({ behavior: 'instant' }));
}
