(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PHONE = '+14044920655';

  /* header gets more solid after scrolling */
  const top = $('[data-top]');
  const onTop = () => top.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onTop, { passive: true }); onTop();

  /* door hanger builds the text to Evelyn */
  const f = $('[data-hanger]');
  if (f) {
    const preview = $('[data-preview]'), sms = $('[data-sms]');
    const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
    const build = () => {
      const svc = f.svc.value, freq = f.freq.value, beds = f.beds.value, baths = f.baths.value;
      const name = f.name.value.trim();
      const extras = $$('input[name=extra]:checked', f).map(i => i.value);
      const when = freq === 'one time' ? '' : `, ${freq}`;
      let t = `Hi Evelyn${name ? `, this is ${name}` : ''}. I'd like ${svc}${when} for a ${beds} bed, ${baths} bath home.`;
      if (extras.length) t += ` I'd also like ${list(extras)}.`;
      t += ' Could you send me a price?';
      preview.textContent = t;
      sms.href = `sms:${PHONE}?&body=${encodeURIComponent(t)}`;
    };
    f.addEventListener('input', build);
    f.addEventListener('change', build);
    f.addEventListener('submit', e => e.preventDefault());
    build();
  }

  /* "Build my request" jumps back to the hanger */
  $$('[data-to-hanger]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    f.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    setTimeout(() => f.querySelector('input:checked').focus({ preventScroll: true }), reduce ? 0 : 600);
  }));

  /* fogged window wipes clean as it scrolls through the screen */
  const glass = $('[data-glass]');
  if (glass) {
    if (reduce) glass.classList.add('clean');
    else {
      const upd = () => {
        const r = glass.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .55 + r.height * .45)));
        glass.style.setProperty('--p', p.toFixed(3));
      };
      addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
    }
  }

  /* floating text button hides when another call/text button is on screen */
  const fab = $('.fab');
  if (fab && 'IntersectionObserver' in window) {
    const near = new Set();
    const io = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? near.add(e.target) : near.delete(e.target));
      fab.classList.toggle('away', near.size > 0);
    });
    $$('.hanger .btn, .season .btn, .area dl, .glass-under .btn').forEach(n => io.observe(n));
  }
})();
