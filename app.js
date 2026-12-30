(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PHONE = '+16786369568', OPEN = 600, CLOSE = 1080; // Mon–Sat 10 AM – 6 PM, closed Sunday (from their site)

  /* services, from organiclivingandwellness.com */
  const S = [
    ['Medicine', 'Naturopathic medicine, first visit', 205, '60–90 min, includes a full health review'],
    ['Medicine', 'Naturopathic medicine, follow-up', 105, '30–45 min'],
    ['Medicine', 'Acupuncture, first visit', 140, '45–60 min · insurance accepted'],
    ['Medicine', 'Acupuncture, follow-up', 95, '20–45 min · insurance accepted'],
    ['Head spa', 'Signature Organic Head Spa', 125, '75 min'],
    ['Head spa', 'Luxury Organic Head Spa', 175, '100 min, adds back, leg & foot massage'],
    ['Head spa', 'Signature Head Spa with natural coloring shampoo', 165, '85 min'],
    ['Head spa', 'Luxury Head Spa with natural coloring shampoo', 215, '110 min'],
    ['Massage', 'Swedish, deep tissue, sports or pregnancy massage, 30 min', 49, 'Head & neck massage too'],
    ['Massage', 'Swedish, deep tissue, sports or pregnancy massage, 60 min', 89, 'Head & neck massage too'],
    ['Massage', 'Swedish, deep tissue, sports or pregnancy massage, 90 min', 129, 'Head & neck massage too'],
    ['Massage', 'Hot stone massage, 30 min', 59, ''], ['Massage', 'Hot stone massage, 60 min', 99, ''], ['Massage', 'Hot stone massage, 90 min', 139, ''],
    ['Massage', '30 min massage + cupping', 104, 'Cupping on the back after your massage'],
    ['Massage', '60 min massage + cupping', 144, 'About 105 min'],
    ['Massage', "Couple's massage, 60 min", 168, ''], ["Massage", "Couple's massage, 90 min", 248, ''],
    ['Massage', '5 massage pack, 60 min', 420, 'Save $25'], ['Massage', '5 massage pack, 90 min', 620, 'Save $25'],
    ['Massage', '10 massage pack, 60 min', 840, 'Save $50'], ['Massage', '10 massage pack, 90 min', 1240, 'Save $50'],
    ['Facials', 'Signature Holistic Facial', 90, '60 min · gentle enough for pregnancy'],
    ['Facials', 'Clear Skin Medi-Facial', 115, '60 min · for acne-prone skin'],
    ['Facials', 'Anti-Aging Medi-Facial', 115, '60 min · add facial acupuncture for $70'],
    ['Facials', 'Skin Brightening Medi-Facial', 115, '60 min · melasma, sun damage, scarring'],
    ['Facials', 'Oxygen Facial', 125, '75 min'],
    ['Facials', 'Microdermabrasion Facial', 115, '60 min'], ['Facials', 'Microdermabrasion only', 60, '30 min'],
    ['Facials', 'Dermal Edge Peel', 109, ''], ['Facials', 'Acai Berry Lactic Acid Peel with probiotics', 95, ''],
    ['Facials', 'Clear Skin Peel Facial', 150, '1 hour'], ['Facials', 'Transitional Peel Facial', 159, '1 hour'],
    ['Facials', 'Transition Dermal Deluxe Peel Facial', 189, '1 hour'],
    ['Nails', 'Organic mani + pedi', 69, '65–80 min · regular polish (normally $74)'],
    ['Nails', 'Gel mani + organic pedi', 89, '90–110 min'], ['Nails', 'Gel mani + gel pedi', 104, '110–140 min'],
    ['Nails', 'Signature Organic Pedicure', 49, '45–55 min · zero-gravity chair, heated neck wrap'],
    ['Nails', 'Extended Signature Pedicure', 65, '60–70 min · extra-long foot & leg massage'],
    ['Nails', 'Hot Stone Organic Pedicure', 65, '60–70 min'],
    ['Nails', 'La La Land Organic Pedicure', 75, '65–75 min · adds head & neck massage'],
    ['Nails', 'Ultimate Organic Pedicure', 85, '75–85 min · hot stones + head & neck massage'],
    ['Nails', 'Organic Pedicure with Mini-Facial', 95, '70–90 min'],
    ['Nails', 'Organic Manicure', 25, '25–35 min · gel adds $20'],
    ['Nails', 'French manicure, organic polish', 30, ''], ['Nails', 'French manicure, gel', 55, ''],
    ['Cupping', 'Fire cupping, back', 60, '30–45 min · marks can last days to weeks'],
    ['Packages', 'Royal Spa Package: facial, massage, manicure & pedicure', 244, 'Signature services'],
    ['Packages', 'Signature Facial + Massage', 174, ''], ['Packages', 'Signature Facial + Pedicure', 134, ''],
    ['Packages', 'Signature Massage + Pedicure', 133, '']
  ].map(([cat, name, price, note]) => ({ cat, name, price, note }));
  const CATS = [['Head spa', 'New · from $125'], ['Massage', 'From $49'], ['Facials', 'From $60'], ['Nails', 'Zero-gravity chairs · from $25'], ['Cupping', '$60'], ['Packages', 'From $133']];

  /* open status (Marietta time) */
  const P = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
  const g = t => P.find(x => x.type === t).value;
  const dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday'));
  const now = (+g('hour') % 24) * 60 + +g('minute');
  const today = new Date(+g('year'), +g('month') - 1, +g('day'));
  const op = $('[data-open]');
  if (dow > 0 && now >= OPEN && now < CLOSE) op.textContent = 'Open now until 6 PM';
  else { op.classList.add('closed'); op.textContent = dow > 0 && now < OPEN ? 'Opens today at 10 AM' : (dow === 6 || dow === 0 ? 'Closed · opens Monday 10 AM' : 'Closed · opens tomorrow 10 AM'); }

  /* planner */
  const W = $('[data-wizard]'), body = $('[data-step]'), dots = $('[data-dots]'), back = $('[data-back]'), sum = $('[data-sum]');
  const st = { side: null, cat: null, svc: null, day: null, time: null, name: '', notes: '' };
  let hist = [];
  const order = () => st.side === 'in' ? ['side', 'svc', 'when', 'you'] : ['side', 'cat', 'svc', 'when', 'you'];
  const fmtT = m => `${(Math.floor(m / 60) + 11) % 12 + 1}:${m % 60 ? '30' : '00'} ${m < 720 ? 'AM' : 'PM'}`;
  const fmtD = d => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const go = step => { hist.push(step); render(); };
  const render = () => {
    const step = hist[hist.length - 1], seq = order();
    dots.innerHTML = seq.map((s, i) => `<li class="${i <= seq.indexOf(step) ? 'on' : ''}"></li>`).join('');
    back.hidden = hist.length < 2;
    sum.textContent = [st.svc && st.svc.name, st.day && fmtD(st.day), st.time && fmtT(st.time)].filter(Boolean).join(' · ');
    body.innerHTML = ''; body.style.animation = 'none'; void body.offsetWidth; body.style.animation = '';
    if (step === 'side') {
      body.append(el('p', 'w-q', 'What brings you in?'));
      const c = el('div', 'cards');
      [['in', 'Feel better inside', 'Naturopathic medicine or acupuncture', 'assets/treatment-room.webp', ''], ['out', 'Look good outside', 'Head spa, facials, nails, massage', 'assets/polish-wall.webp', 'coral']].forEach(([v, t, s, img, cls]) => {
        const b = el('button', `card big ${cls}`, `<img src="${img}" alt=""><div class="cb"><b>${t}</b><span>${s}</span></div>`); b.type = 'button';
        b.onclick = () => { st.side = v; st.cat = v === 'in' ? 'Medicine' : null; st.svc = st.day = st.time = null; go(v === 'in' ? 'svc' : 'cat'); }; c.append(b);
      });
      body.append(c);
    } else if (step === 'cat') {
      body.append(el('p', 'w-q', 'Which part of the spa?'));
      const c = el('div', 'cards');
      CATS.forEach(([n, s]) => { const b = el('button', 'card', `<b>${n}</b><span>${s}</span>`); b.type = 'button'; b.onclick = () => { st.cat = n; st.svc = null; go('svc'); }; c.append(b); });
      body.append(c);
    } else if (step === 'svc') {
      body.append(el('p', 'w-q', st.cat === 'Medicine' ? 'Which visit?' : `Choose your ${st.cat === 'Packages' ? 'package' : st.cat.toLowerCase() === 'nails' ? 'nail service' : st.cat.toLowerCase()}`));
      const r = el('div', 'rows');
      S.filter(x => x.cat === st.cat).forEach(x => { const b = el('button', 'row', `<b>${esc(x.name)}</b><span class="p">$${x.price}</span><small>${esc(x.note || ' ')}</small>`); b.type = 'button'; b.onclick = () => { st.svc = x; go('when'); }; r.append(b); });
      body.append(r);
      if (st.cat === 'Medicine') body.append(el('p', 'note', 'Before a first visit you will get an intake form by email. For insurance, have your card ready.'));
    } else if (step === 'when') {
      body.append(el('p', 'w-q', 'When works for you?'));
      const ds = el('div', 'days');
      for (let i = 0; i < 15; i++) {
        const d = new Date(today); d.setDate(d.getDate() + i);
        const closed = d.getDay() === 0 || (i === 0 && now > CLOSE - 90);
        const b = el('button', 'day', `<small>${i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('en-US', { month: 'short' })}</small>`);
        b.type = 'button'; b.disabled = closed; b.setAttribute('aria-pressed', !!st.day && +st.day === +d); b.setAttribute('aria-label', fmtD(d) + (closed ? ', closed' : ''));
        b.onclick = () => { st.day = d; st.time = null; render(); }; ds.append(b);
      }
      body.append(ds);
      if (st.day) {
        const ts = el('div', 'times'), isToday = +st.day === +today;
        for (let m = OPEN; m <= CLOSE - 60; m += 30) {
          if (isToday && m < now + 60) continue;
          const b = el('button', 'time', fmtT(m)); b.type = 'button'; b.setAttribute('aria-pressed', st.time === m);
          b.onclick = () => { st.time = m; go('you'); }; ts.append(b);
        }
        body.append(ts);
      } else body.append(el('p', 'note', 'Closed Sundays. For a visit in the next 12 hours, a text gets the quickest answer.'));
    } else if (step === 'you') {
      body.append(el('p', 'w-q', 'Last thing: who is it for?'));
      const f1 = el('label', 'field', '<span>Your first name</span><input autocomplete="given-name" placeholder="e.g. Kathy">');
      const f2 = el('label', 'field', '<span>Anything we should know? (optional)</span><textarea placeholder="e.g. bringing my mom, prefer a quiet room"></textarea>');
      const box = el('div', 'summary'), acts = el('div', 'w-acts');
      const txt = el('a', 'btn btn-coral', 'Text this request'), mail = el('a', 'btn btn-ghost', 'Email it instead'), form = el('a', 'btn btn-ghost', 'Use the request form');
      form.href = 'https://www.organiclivingandwellness.com/appointment/'; form.target = '_blank'; form.rel = 'noopener';
      const upd = () => {
        st.name = f1.querySelector('input').value.trim(); st.notes = f2.querySelector('textarea').value.trim();
        const msg = `Hi! I'd like to request ${st.svc.name} ($${st.svc.price}) on ${fmtD(st.day)} at ${fmtT(st.time)}.${st.name ? ` My name is ${st.name}.` : ''}${st.notes ? ' ' + st.notes : ''} Is that available?`;
        box.innerHTML = `<p><b>${esc(st.svc.name)}</b> · $${st.svc.price}</p><p>${fmtD(st.day)} at ${fmtT(st.time)}</p><p class="msg">“${esc(msg)}”</p>`;
        txt.href = `sms:${PHONE}?&body=${encodeURIComponent(msg)}`;
        mail.href = `mailto:orglivewell@gmail.com?subject=${encodeURIComponent('Appointment request: ' + st.svc.name)}&body=${encodeURIComponent(msg)}`;
      };
      f1.oninput = f2.oninput = upd; upd();
      acts.append(txt, mail, form); body.append(f1, f2, box, acts);
    }
  };
  back.addEventListener('click', () => { hist.pop(); render(); });
  hist = ['side']; render();
  $$('[data-side]').forEach(a => a.addEventListener('click', () => { st.side = a.dataset.side; st.cat = st.side === 'in' ? 'Medicine' : null; st.svc = st.day = st.time = null; hist = ['side', st.side === 'in' ? 'svc' : 'cat']; render(); }));

  /* head spa toggle */
  const hs = $('.headspa');
  $$('[data-hs] input').forEach(i => i.addEventListener('change', () => hs.classList.toggle('lux', i.value === 'lux' && i.checked)));

  /* price finder */
  const q = $('[data-q]'), list = $('[data-list]');
  const show = () => {
    const t = q.value.trim().toLowerCase(), words = t.split(/\s+/).filter(Boolean);
    const hit = S.filter(x => words.every(w => (x.name + ' ' + x.cat + ' ' + x.note).toLowerCase().includes(w.replace(/s$/, ''))));
    const groups = {}; hit.forEach(x => (groups[x.cat] = groups[x.cat] || []).push(x));
    const mark = s => { let o = esc(s); words.forEach(w => { const re = new RegExp('(' + w.replace(/s$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'); o = o.replace(re, '<mark>$1</mark>'); }); return o; };
    list.innerHTML = hit.length ? Object.entries(groups).map(([c, xs]) => `<div class="pr-group"><h3>${c === 'Medicine' ? 'Holistic medicine' : c}<small>${xs.length} ${xs.length > 1 ? 'options' : 'option'}</small></h3>${xs.map(x => `<div class="pr-item"><span>${mark(x.name)}</span><span class="p">$${x.price.toLocaleString()}</span><small>${esc(x.note)}</small></div>`).join('')}</div>`).join('')
      : `<p class="empty">Nothing matches “${esc(q.value)}”. Text (678) 636-9568 and ask; they also offer microblading and body care.</p>`;
  };
  q.addEventListener('input', show);
  $$('[data-try]').forEach(b => b.addEventListener('click', () => { q.value = b.textContent; show(); q.focus(); }));
  show();

  /* breathe: 4s in, 2s hold, 6s out */
  const bz = $('[data-breathe]'), word = $('[data-breath]'), pause = $('[data-pause]');
  let timer = null, running = false;
  const cycle = () => {
    bz.style.setProperty('--t', '4s'); bz.style.setProperty('--s', '1'); word.textContent = 'Breathe in';
    timer = setTimeout(() => { word.textContent = 'Hold';
      timer = setTimeout(() => { bz.style.setProperty('--t', '6s'); bz.style.setProperty('--s', '.6'); word.textContent = 'Breathe out';
        timer = setTimeout(cycle, 6000); }, 2000); }, 4000);
  };
  const stop = () => { clearTimeout(timer); running = false; };
  if (reduce) { word.textContent = 'Breathe'; pause.hidden = true; }
  else {
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !running && !bz.dataset.paused) { running = true; cycle(); } else if (!e.isIntersecting) stop(); }, { threshold: .4 }).observe(bz);
    pause.addEventListener('click', () => {
      if (bz.dataset.paused) { delete bz.dataset.paused; pause.textContent = 'Pause the breathing'; running = true; cycle(); }
      else { bz.dataset.paused = '1'; stop(); pause.textContent = 'Resume the breathing'; word.textContent = 'Paused'; }
    });
  }

  /* front-desk composer: logistics only, never medical advice; can drop a service straight into the planner */
  const cb = $('[data-cb]'), panel = $('#cb-panel'), clog = $('[data-cb-log]'), cin = $('#cb-in');
  const planThis = x => {
    st.side = x.cat === 'Medicine' ? 'in' : 'out'; st.cat = x.cat; st.svc = x; st.day = st.time = null;
    hist = st.side === 'in' ? ['side', 'svc', 'when'] : ['side', 'cat', 'svc', 'when']; render();
    $('#plan').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); minimize();
  };
  const cards = xs => { const w = el('div', 'cb-cards'); xs.slice(0, 3).forEach(x => { const c = el('div', 'cb-card', `<b>${esc(x.name)}</b><span>$${x.price.toLocaleString()}${x.note ? ' · ' + esc(x.note) : ''}</span>`); const b = el('button', '', 'Plan this'); b.type = 'button'; b.onclick = () => planThis(x); c.append(b); w.append(c); }); return w; };
  const find = (...words) => S.filter(x => words.some(w => (x.name + ' ' + x.cat).toLowerCase().includes(w)));
  const reply = q => {
    const s = q.toLowerCase();
    if (/(pain|anxi|depress|sleep|insomnia|digest|bloat|ibs|fertil|ivf|menopaus|migraine|headache|cure|heal|treat|diagnos|symptom|fatigue|covid|blood|thyroid|hormone|medication|drug|condition)/.test(s) && !/price|cost|how much/.test(s))
      return ["I can't give medical advice here. That's exactly what Dr. Tran looks at in a visit: a first naturopathic visit is 60–90 minutes ($205), and a first acupuncture visit is 45–60 minutes ($140).", find('first visit')];
    if (/insur|aetna|anthem|blue cross|united|humana|\bva\b|veteran|copay|deductible/.test(s))
      return ['For acupuncture they accept Aetna, Anthem Blue Cross, UnitedHealthcare, Humana and the VA. Send a photo of your card before your first visit so they can check your coverage and visit limits.', find('acupuncture')];
    if (/head ?spa|scalp|hair|japanese/.test(s)) return ['The new Japanese head spa: Signature is 75 minutes for $125 (foot soak, gua sha, herbal shampoo, steaming hair restoration and more). Luxury is 100 minutes for $175 and adds a back, leg and foot massage.', find('head spa')];
    if (/pedi|mani|nail|gel|polish|french|zero/.test(s)) return ['Nails are done in a dark, quiet room in zero-gravity chairs, with organic polish and no formaldehyde or toluene. Pedicures start at $49; the La La Land ($75) adds a head and neck massage.', /pedi/.test(s) ? find('pedicure') : find('mani', 'gel')];
    if (/facial|acne|skin|wrinkle|peel|micro|melasma/.test(s)) return ['Facials start with a skin assessment. The Signature Holistic Facial is $90; the Medi-Facials for acne, anti-aging or brightening are $115. Peels run $95 to $189.', find('facial')];
    if (/cupping|cups/.test(s)) return ['Fire cupping on the back is $60 for 30–45 minutes, or $104 / $144 combined with a 30 / 60 minute massage. The marks can last from a couple of days to a few weeks.', find('cupping')];
    if (/couple|two of us|partner|husband|wife/.test(s)) return ["Couple's massage is $168 for 60 minutes or $248 for 90. Ask for the same room when you book.", find("couple")];
    if (/package|royal|deal|special|pack/.test(s)) return ['The Royal Spa Package (facial, massage, manicure and pedicure) is $244. Massage packs save $25 for 5 or $50 for 10.', find('package', 'pack')];
    if (/massage|deep tissue|swedish|hot stone|pregnan|prenatal|sports/.test(s)) return ['Swedish, deep tissue, sports, head and neck, or pregnancy massage: $49 for 30 min, $89 for 60, $129 for 90. Hot stone is $10 more.', find('massage, 60', 'hot stone massage, 60')];
    if (/hour|open|close|sunday|saturday|today|when/.test(s)) return ['Monday to Saturday, 10 AM to 6 PM. Closed Sunday. For a visit in the next 12 hours, text (678) 636-9568 for the fastest answer.', []];
    if (/where|address|park|locat|direction|whole foods|merchant/.test(s)) return ["3829 Roswell Rd in Marietta, just west of Merchant's Walk (the Whole Foods shopping center).", []];
    if (/gift|card|voucher|certificate/.test(s)) return ['Gift vouchers are sold on their website, and they can host small events. Call (678) 636-9568 for details.', []];
    if (/microblad|brow|body care|wax/.test(s)) return ["They offer microblading and body care, but those prices aren't listed here. Text (678) 636-9568 and they'll send them.", []];
    if (/price|cost|how much|cheap/.test(s)) return ['Massage from $49, pedicures from $49, facials from $90, head spa from $125. Search "Find a price" below for any service, or ask me about one.', []];
    if (/book|appoint|schedule|reserv/.test(s)) return ['Use "Plan your visit" for a ready-to-send text, or tell me the service and I\'ll start it for you.', []];
    return ["I'm not sure about that one. Text (678) 636-9568 and someone at the front desk will answer.", []];
  };
  const say = (who, text, extra) => { const m = el('div', 'cb-msg ' + who); m.append(el('p', '', esc(text))); if (extra) m.append(extra); clog.append(m); clog.scrollTop = clog.scrollHeight; };
  const openP = () => { panel.hidden = false; cb.classList.add('is-open'); };
  const minimize = () => { panel.hidden = true; cb.classList.remove('is-open'); };
  $('[data-cb-form]').addEventListener('submit', e => {
    e.preventDefault(); const q = cin.value.trim(); if (!q) return; cin.value = ''; openP();
    say('me', q); const t = el('div', 'cb-msg desk typing', '<i></i><i></i><i></i>'); clog.append(t); clog.scrollTop = clog.scrollHeight;
    setTimeout(() => { t.remove(); const [a, xs] = reply(q); say('desk', a, xs && xs.length ? cards(xs) : null); }, reduce ? 0 : 600);
  });
  cin.addEventListener('focus', () => { if (clog.children.length) openP(); });
  $('[data-cb-close]').addEventListener('click', minimize);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) minimize(); });
  // tuck the bar away while the planner is on screen so it never covers the form
  new IntersectionObserver(([e]) => cb.classList.toggle('tucked', e.isIntersecting && panel.hidden), { threshold: .3 }).observe($('#plan'));
})();