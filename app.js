(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* header border on scroll */
  const bar = $('[data-bar]');
  const onScrollBar = () => bar.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScrollBar, { passive: true }); onScrollBar();

  /* sales bars grow once when they come into view */
  const bars = $('[data-bars]');
  if (bars && !reduce && 'IntersectionObserver' in window) {
    bars.classList.add('pre');
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { bars.classList.remove('pre'); io.disconnect(); }
    }, { threshold: .35 });
    io.observe(bars);
  }

  /* record numbers count up once, the first time the plaque scrolls into view.
     The real value stays in the page for screen readers and for anyone without motion. */
  const plaque = $('.plaque');
  if (plaque && !reduce && 'IntersectionObserver' in window) {
    const nums = $$('dd', plaque).filter(d => !d.classList.contains('rng')).map(dd => {
      const txt = dd.textContent.trim(), m = txt.match(/^(\D*)([\d.]+)(\D*)$/);
      if (!m) return null;
      const dec = (m[2].split('.')[1] || '').length, end = parseFloat(m[2]);
      dd.textContent = '';
      const shown = document.createElement('span');
      shown.setAttribute('aria-hidden', 'true');
      shown.className = 'cnt';
      shown.style.minWidth = txt.length + 'ch';   // hold the final width so nothing shifts
      const real = document.createElement('span');
      real.className = 'sr-only';
      real.textContent = txt;
      dd.append(shown, real);
      return { shown, pre: m[1], post: m[3], end, dec };
    }).filter(Boolean);
    const show = (n, v) => { n.shown.textContent = n.pre + v.toFixed(n.dec) + n.post; };
    nums.forEach(n => show(n, 0));
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1400;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        nums.forEach(n => show(n, n.end * e));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: .5 });
    io.observe(plaque);
  }

  /* sections and cards rise gently into place as they scroll into view */
  if (!reduce && 'IntersectionObserver' in window) {
    const items = $$([
      '.sold h2', '.sold .bars', '.paths h2', '.paths .tabs', '.paths .panel',
      '.value h2', '.value form', '.reviews h2', '.rv li', '.duo .card',
      '.tools h2', '.tl-grid > div', '.office h2', '.office dl'
    ].join(','));
    items.forEach(el => el.classList.add('rise'));
    items.forEach(el => {
      const sib = [...el.parentElement.children].filter(c => c.classList.contains('rise'));
      el.style.setProperty('--d', (sib.indexOf(el) * 0.09) + 's');   // siblings follow one another
    });
    const ro = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
    }), { threshold: .15, rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => ro.observe(el));
  }

  /* example AI receptionist call. Each line shows up as it is spoken in the recording.
     The first time it scrolls into view it plays silently; the button plays it with sound. */
  const call = $('[data-call]');
  if (call) {
    const AT = JSON.parse(call.dataset.at);   // seconds into the recording where each line starts
    const box = $('.ph-lines', call), lines = $$('.ph-lines li', call), sms = $('[data-call-sms]', call);
    const clock = $('[data-call-time]', call), btn = $('[data-call-play]');
    const audio = new Audio(call.dataset.audio); audio.preload = 'none';
    let run = 0, raf;
    const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    const stop = () => { run++; cancelAnimationFrame(raf); audio.pause(); call.classList.remove('live'); };
    const reset = () => {
      call.classList.add('ready');
      lines.forEach(l => l.classList.remove('on', 'dots')); sms.classList.remove('on'); clock.textContent = '0:00';
    };
    const play = withSound => {
      stop(); const me = run; reset(); call.classList.add('live');
      let t0 = performance.now();
      if (withSound) { audio.currentTime = 0; audio.play().catch(() => {}); }
      const end = AT[AT.length - 1] + 5.2;
      const tick = () => {
        if (me !== run) return;
        const t = withSound && !audio.paused ? audio.currentTime : (performance.now() - t0) / 1000;
        clock.textContent = fmt(t);
        lines.forEach((l, i) => {
          const was = l.className;
          if (t >= AT[i] - 0.6) l.classList.add('on');
          l.classList.toggle('dots', t >= AT[i] - 0.6 && t < AT[i]);
          if (l.className !== was) box.scrollTop = box.scrollHeight;
        });
        if (t >= end) { call.classList.remove('live'); sms.classList.add('on'); if (btn) btn.textContent = btn.dataset.again; return; }
        raf = requestAnimationFrame(tick);
      };
      if (withSound && audio.paused) audio.addEventListener('playing', () => { t0 = performance.now() - audio.currentTime * 1000; }, { once: true });
      tick();
    };
    if (reduce) {
      // everything is shown at once; the button still plays the recording
      if (btn) btn.addEventListener('click', () => { audio.currentTime = 0; audio.play().catch(() => {}); });
    } else {
      reset();
      if (btn) btn.addEventListener('click', () => play(true));
      if ('IntersectionObserver' in window) {
        const co = new IntersectionObserver(es => {
          if (es.some(e => e.isIntersecting)) { co.disconnect(); if (!run) play(false); }
        }, { threshold: .45 });
        co.observe(call);
      }
    }
  }

  /* tabs */
  const tabs = $$('[data-tab]');
  const select = t => {
    tabs.forEach(b => {
      const on = b === t;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
      $('#' + b.getAttribute('aria-controls')).hidden = !on;
    });
  };
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => select(b));
    b.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length];
      select(n); n.focus(); e.preventDefault();
    });
  });

  /* home value / contact message builder */
  const T = {
    en: {
      hi: n => n ? `Hi Gazzy, this is ${n}.` : 'Hi Gazzy.',
      value: (a, b) => `I'm thinking about selling my home${a ? ` ${/^(off|near|in|on)\b/i.test(a) ? a : 'on ' + a}` : ''}${b ? ` (${b} bedrooms)` : ''}. Could you tell me what it might be worth?`,
      buy: (a, b) => `I'm looking to buy a home${b ? ` with ${b} bedrooms` : ''}${a ? ` near ${a}` : ''}. Can you help me search?`,
      move: (a, b) => `I'm moving to Georgia and would like help finding a home${b ? ` with ${b} bedrooms` : ''}${a ? ` near ${a}` : ''}.`,
      when: { soon: "I'd like to do this in the next 3 months.", later: "I'm planning for sometime in the next year.", looking: "I'm just looking for now." },
      subj: { value: 'Home value request', buy: 'Help buying a home', move: 'Moving to Georgia' },
      addr: ['Street or neighborhood', 'Area you like'], ph: ['e.g. off Dallas Hwy', 'e.g. West Cobb']
    },
    es: {
      hi: n => n ? `Hola, Gazzy. Soy ${n}.` : 'Hola, Gazzy.',
      value: (a, b) => `Estoy pensando en vender mi casa${a ? ` en ${a}` : ''}${b ? ` (${b} habitaciones)` : ''}. ¿Me podría decir cuánto podría valer?`,
      buy: (a, b) => `Busco comprar una casa${b ? ` de ${b} habitaciones` : ''}${a ? ` cerca de ${a}` : ''}. ¿Me puede ayudar a buscar?`,
      move: (a, b) => `Me mudo a Georgia y me gustaría ayuda para encontrar una casa${b ? ` de ${b} habitaciones` : ''}${a ? ` cerca de ${a}` : ''}.`,
      when: { soon: 'Me gustaría hacerlo en los próximos 3 meses.', later: 'Lo estoy planeando para algún momento del próximo año.', looking: 'Por ahora solo estoy mirando.' },
      subj: { value: 'Solicitud de valor de casa', buy: 'Ayuda para comprar casa', move: 'Mudanza a Georgia' },
      addr: ['Calle o vecindario', 'Zona que le gusta'], ph: ['p. ej., Dallas Hwy', 'p. ej., West Cobb']
    },
    pt: {
      hi: n => n ? `Olá, Gazzy. Aqui é ${n}.` : 'Olá, Gazzy.',
      value: (a, b) => `Estou pensando em vender minha casa${a ? ` em ${a}` : ''}${b ? ` (${b} quartos)` : ''}. Você pode me dizer quanto ela pode valer?`,
      buy: (a, b) => `Quero comprar uma casa${b ? ` com ${b} quartos` : ''}${a ? ` perto de ${a}` : ''}. Pode me ajudar a procurar?`,
      move: (a, b) => `Estou me mudando para a Geórgia e gostaria de ajuda para encontrar uma casa${b ? ` com ${b} quartos` : ''}${a ? ` perto de ${a}` : ''}.`,
      when: { soon: 'Gostaria de fazer isso nos próximos 3 meses.', later: 'Estou planejando para algum momento do próximo ano.', looking: 'Por enquanto, só estou olhando.' },
      subj: { value: 'Pedido de avaliação de imóvel', buy: 'Ajuda para comprar uma casa', move: 'Mudança para a Geórgia' },
      addr: ['Rua ou bairro', 'Região que você prefere'], ph: ['ex.: Dallas Hwy', 'ex.: West Cobb']
    },
    fa: {
      hi: n => n ? `سلام گزی جان، ${n} هستم.` : 'سلام گزی جان.',
      value: (a, b) => `به فروش خانه‌ام${a ? ` در ${a}` : ''}${b ? ` (${b} خوابه)` : ''} فکر می‌کنم. می‌توانید بگویید چقدر می‌ارزد؟`,
      buy: (a, b) => `می‌خواهم خانه‌ای${b ? ` ${b} خوابه` : ''}${a ? ` نزدیک ${a}` : ''} بخرم. می‌توانید در جستجو کمکم کنید؟`,
      move: (a, b) => `به جورجیا نقل مکان می‌کنم و برای پیدا کردن خانه‌ای${b ? ` ${b} خوابه` : ''}${a ? ` نزدیک ${a}` : ''} کمک می‌خواهم.`,
      when: { soon: 'می‌خواهم ظرف ۳ ماه آینده این کار را انجام دهم.', later: 'برای یک زمانی در سال آینده برنامه‌ریزی می‌کنم.', looking: 'فعلاً فقط نگاه می‌کنم.' },
      subj: { value: 'درخواست ارزش‌گذاری خانه', buy: 'کمک برای خرید خانه', move: 'نقل مکان به جورجیا' },
      addr: ['خیابان یا محله', 'منطقه مورد علاقه'], ph: ['مثلاً Dallas Hwy', 'مثلاً West Cobb']
    }
  };
  const LANG = (document.documentElement.lang || 'en').slice(0, 2);
  const form = $('[data-form]');
  if (form) {
    const preview = $('[data-preview]'), sms = $('[data-sms]'), mail = $('[data-mail]');
    const addrLabel = $('[data-addr] span');
    const build = () => {
      const intent = form.intent.value, L = T[LANG] || T.en;
      const name = $('#f-name').value.trim(), raw = $('#f-addr').value.trim(), addr = intent === 'value' ? raw : raw.replace(/^(off|near|in|around)\s+/i, ''), beds = $('#f-beds').value, when = $('#f-when').value;
      addrLabel.textContent = L.addr[intent === 'value' ? 0 : 1];
      $('#f-addr').placeholder = L.ph[intent === 'value' ? 0 : 1];
      const text = [L.hi(name), L[intent](addr, beds), L.when[when], L.tail].filter(Boolean).join(' ');
      preview.textContent = text;
      sms.href = 'sms:+16786319859?&body=' + encodeURIComponent(text);
      mail.href = 'mailto:gazzy.parman@bhhsgeorgia.com?subject=' + encodeURIComponent(L.subj[intent]) + '&body=' + encodeURIComponent(text);
    };
    form.addEventListener('input', build);
    form.addEventListener('change', build);
    form.addEventListener('submit', e => e.preventDefault());
    build();
  }

  /* dusk closing: sky darkens and windows come on as you scroll through */
  const dusk = $('[data-dusk]'), street = $('[data-street]');
  if (dusk && street) {
    const NS = 'http://www.w3.org/2000/svg';
    const el = (t, a) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); return n; };
    // a row of Cobb-county houses: [x, width, wall height, roof type]
    const houses = [[-20,170,92,'gable'],[170,120,70,'hip'],[300,210,110,'two'],[530,150,84,'gable'],[700,230,120,'two'],[950,140,78,'hip'],[1110,190,100,'gable'],[1320,160,86,'hip']];
    const wins = [];
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    // trees behind
    for (let x = 30; x < 1440; x += 120 + rnd() * 80) {
      const h = 110 + rnd() * 70, r = 34 + rnd() * 18;
      street.append(el('rect', { class: 't', x: x - 4, y: 260 - h * .5, width: 8, height: h * .5 }));
      street.append(el('ellipse', { class: 't', cx: x, cy: 260 - h * .62, rx: r, ry: h * .42 }));
    }
    houses.forEach(([x, w, h, type]) => {
      const base = 248, top = base - h, g = el('g', {});
      g.append(el('rect', { class: 'h', x, y: top, width: w, height: h }));
      const roofH = type === 'two' ? 54 : 46;
      const d = type === 'hip'
        ? `M${x - 10} ${top + 2} L${x + w * .25} ${top - roofH} L${x + w * .75} ${top - roofH} L${x + w + 10} ${top + 2} Z`
        : `M${x - 12} ${top + 2} L${x + w / 2} ${top - roofH} L${x + w + 12} ${top + 2} Z`;
      g.append(el('path', { class: 'h', d }));
      const cols = Math.max(2, Math.floor(w / 46)), rows = type === 'two' ? 2 : 1;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const ww = 20, wh = 24, gap = (w - cols * ww) / (cols + 1);
        const wx = x + gap + c * (ww + gap), wy = top + 18 + r * 44;
        if (r === rows - 1 && c === Math.floor(cols / 2) && w > 140) {
          const door = el('rect', { class: 'w', x: wx, y: base - 40, width: ww, height: 40, 'data-t': (.35 + rnd() * .5).toFixed(2) });
          g.append(door); wins.push(door); continue;
        }
        const win = el('rect', { class: 'w', x: wx, y: wy, width: ww, height: wh, 'data-t': (.3 + rnd() * .6).toFixed(2) });
        g.append(win); wins.push(win);
      }
      street.append(g);
    });
    street.append(el('rect', { class: 'h', x: 0, y: 248, width: 1440, height: 14 }));
    // stars
    for (let i = 0; i < 40; i++) {
      const s = document.createElement('span');
      s.className = 'star';
      s.style.left = (rnd() * 100) + '%'; s.style.top = (rnd() * 45) + '%';
      dusk.append(s);
    }
    const update = () => {
      const r = dusk.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * .35)));
      dusk.style.setProperty('--p', p.toFixed(3));
      dusk.classList.toggle('night', p > .3);
      wins.forEach(w => w.classList.toggle('lit', p > +w.dataset.t));
    };
    if (reduce) { dusk.style.setProperty('--p', .85); dusk.classList.add('night'); wins.forEach(w => w.classList.toggle('lit', .85 > +w.dataset.t)); }
    else { addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update(); }
  }

  /* floating text button hides when another call/text button is on screen */
  const fab = $('.fab');
  if (fab && 'IntersectionObserver' in window) {
    const near = new Set();
    const io = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? near.add(e.target) : near.delete(e.target));
      fab.classList.toggle('away', near.size > 0);
    });
    $$('.acts, .reach, .send, .dusk .btn, .o-card dl').forEach(n => io.observe(n));
  }
})();
