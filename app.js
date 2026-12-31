(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PHONE = '+14049840625';

  /* HOURS — confirm with the owner before launch. Minutes from midnight, Sunday = 0.
     Google showed "open until 9:30 PM" on Dec 30, 2026; the other days are assumed the same. */
  const HOURS = { 0: [600, 1290], 1: [600, 1290], 2: [600, 1290], 3: [600, 1290], 4: [600, 1290], 5: [600, 1290], 6: [600, 1290] };
  const fmt = m => { const h = Math.floor(m / 60), mm = m % 60; return `${(h + 11) % 12 + 1}${mm ? ':' + String(mm).padStart(2, '0') : ''} ${h < 12 ? 'AM' : 'PM'}`; };
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.find(x => x.type === 'weekday').value);
  const now = (+parts.find(x => x.type === 'hour').value % 24) * 60 + +parts.find(x => x.type === 'minute').value;
  const [o, c] = HOURS[day] || [], [o2] = HOURS[(day + 1) % 7] || [];
  const st = $('[data-status]');
  if (o != null && now >= o && now < c) st.textContent = `Open now until ${fmt(c)} · same-day appointments`;
  else { st.classList.add('closed'); st.textContent = o != null && now < o ? `Opens today at ${fmt(o)}` : `Closed now · opens tomorrow at ${fmt(o2)}`; }
  const same = Object.values(HOURS).every(h => h[0] === HOURS[0][0] && h[1] === HOURS[0][1]);
  if (same) $('[data-hours-line]').textContent = `Open every day, ${fmt(HOURS[0][0])} to ${fmt(HOURS[0][1])}. Plenty of parking out front.`;

  /* booking: one state, two views (sentence on desktop, tap rows on phones) */
  const f = $('[data-book]');
  const BASE = { 30: 60, 60: 80, 90: 110, 120: 160 }, CB = { 60: 150, 90: 220 }, V = { 30: 110, 60: 140, 90: 170 }, F30 = { 60: 110, 90: 150 }, F60 = { 60: 140 };
  /* real dates (a calendar needs one), in the spa's time zone */
  const ymdNY = t => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(t);
  const todayYMD = ymdNY(new Date());
  const DAYS = [];
  for (let i = 0; i < 14; i++) {
    const noon = new Date(Date.parse(todayYMD + 'T12:00:00Z') + i * 86400000), ymd = noon.toISOString().slice(0, 10), w = noon.getUTCDay();
    const label = i === 0 ? 'today' : i === 1 ? 'tomorrow' : new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric' }).format(noon);
    if (HOURS[w]) DAYS.push({ ymd, w, label, i });
  }
  DAYS.forEach(d => f.day.add(new Option(d.label, d.ymd)));
  const hm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  const fillTimes = () => {
    const d = DAYS.find(x => x.ymd === f.day.value) || DAYS[0], [op, cl] = HOURS[d.w], keep = f.time.value;
    const first = d.i === 0 ? Math.max(op, Math.ceil((now + 60) / 30) * 30) : op;
    f.time.innerHTML = '';
    for (let m = first; m <= cl - 60; m += 30) f.time.add(new Option(fmt(m), hm(m)));
    if ([...f.time.options].some(x => x.value === keep)) f.time.value = keep;
    const mt = $('[data-mirror="time"]'); if (mt) { mt.innerHTML = f.time.innerHTML; mt.value = f.time.value; }
  };
  { const d0 = DAYS[0];
    if (d0 && d0.i === 0 && Math.ceil((now + 60) / 30) * 30 > HOURS[d0.w][1] - 60 && DAYS[1]) f.day.value = DAYS[1].ymd; }
  fillTimes();
  f.day.addEventListener('change', fillTimes);
  $$('[data-mirror]').forEach(m => { m.innerHTML = f[m.dataset.mirror].innerHTML; m.value = f[m.dataset.mirror].value; m.addEventListener('change', () => { f[m.dataset.mirror].value = m.value; if (m.dataset.mirror === 'day') fillTimes(); run(); }); });

  const lines = $('[data-lines]'), total = $('[data-total]'), note = $('[data-note]'), text = $('[data-text]'), dockPrice = $('[data-dock-price]'), dockText = $('[data-dock-text]');
  const opt = (name, v) => f[name].querySelector(`option[value="${v}"]`);
  let booking = null;
  const run = () => {
    const couple = f.who.value === 'couple';
    ['foot30', 'foot60'].forEach(v => { opt('add', v).disabled = couple; });
    if (couple && f.add.value.startsWith('foot')) f.add.value = 'none';
    [30, 60, 90, 120].forEach(v => { opt('len', v).disabled = couple && (f.add.value === 'vichy' ? v !== 30 : !(v in CB)); });
    if (opt('len', f.len.value).disabled) f.len.value = couple && f.add.value === 'vichy' ? '30' : '60';
    const L = +f.len.value, add = f.add.value, rows = [];
    let price, est = false;
    const addN = { vichy: 'Vichy shower + body scrub', foot30: '30-min foot massage', foot60: '60-min foot massage' }[add];
    if (couple) {
      if (add === 'vichy') { price = 220; rows.push(["Couple's shower combo, 30 + 30 for two", '$220']); }
      else { price = CB[L]; rows.push([`${L}-min couple's ${f.style.value}`, '$' + price]); }
    } else {
      const combo = { vichy: V, foot30: F30, foot60: F60 }[add];
      const addP = { vichy: 60, foot30: 40, foot60: 60 }[add];
      if (add === 'none') { price = BASE[L]; rows.push([`${L === 120 ? '2-hour' : L + '-min'} ${f.style.value}`, '$' + price]); }
      else if (combo[L]) { price = combo[L]; rows.push([`${L}-min ${f.style.value} + ${addN}`, '$' + price]); }
      else { price = BASE[L] + addP; est = true; rows.push([`${L === 120 ? '2-hour' : L + '-min'} ${f.style.value}`, '$' + BASE[L]], [addN, '$' + addP]); }
    }
    rows.push(['Hot stones & coconut oil', 'Free']);
    lines.innerHTML = rows.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join('');
    total.textContent = '$' + price; dockPrice.textContent = '· $' + price;
    note.textContent = est ? 'No combo price on the menu for this one, so the two prices are added. Confirm when you call.' : 'Price from the spa menu.';
    note.classList.toggle('est', est);
    const what = `${f.len.selectedOptions[0].text} ${f.style.value} massage${couple ? ' for two' : ''}${add === 'none' ? '' : ' with ' + (couple && add === 'vichy' ? 'the Vichy shower' : addN.toLowerCase())}`;
    const dayT = f.day.selectedOptions[0] ? f.day.selectedOptions[0].text : '', timeT = f.time.selectedOptions[0] ? f.time.selectedOptions[0].text : '';
    const mins = couple && add === 'vichy' ? 60 : L + ({ vichy: 30, foot30: 30, foot60: 60 }[add] || 0);
    booking = { date: f.day.value, time: f.time.value, minutes: mins, service: what, price: '$' + price + (est ? ' (est.)' : ''), dayT, timeT };
    const rw = $('[data-req-when]'); if (rw) rw.textContent = `${dayT} at ${timeT}`;
    const msg = `Hi! I'd like a ${what}, ${dayT} around ${timeT}. Is that available? (Menu price $${price}${est ? ', estimated' : ''})`;
    text.href = dockText.href = `sms:${PHONE}?&body=${encodeURIComponent(msg)}`;
    // sync tap rows
    $$('[data-seg]').forEach(g => $$('button', g).forEach(b => {
      b.setAttribute('aria-pressed', b.value === f[g.dataset.seg].value);
      const o = opt(g.dataset.seg, b.value); b.disabled = !!(o && o.disabled);
    }));
    $$('[data-mirror]').forEach(m => { m.value = f[m.dataset.mirror].value; });
  };
  $$('[data-seg] button').forEach(b => b.addEventListener('click', () => { f[b.parentElement.dataset.seg].value = b.value; run(); }));
  f.addEventListener('change', run); f.addEventListener('submit', e => e.preventDefault()); run();

  /* booking request: same day -> the spa's Google Sheet, later dates -> its Google Calendar (via Apps Script) */
  const req = $('[data-req]');
  if (req) {
    const endpoint = req.dataset.endpoint.trim(), msgEl = $('[data-req-msg]'), btn = $('[data-req-btn]');
    const say = (t, kind) => { msgEl.textContent = t; msgEl.className = 'req-msg ' + (kind || ''); };
    req.addEventListener('submit', async e => {
      e.preventDefault();
      const name = req.name.value.trim(), phone = req.phone.value.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
      if (name.length < 2) { say('Please add your name.', 'bad'); req.name.focus(); return; }
      if (phone.length !== 10) { say('Please add a 10-digit mobile number.', 'bad'); req.phone.focus(); return; }
      if (!booking || !booking.time) { say('Please pick a day and time above.', 'bad'); return; }
      const sameDay = booking.date === todayYMD;
      if (!endpoint) {
        say(`Demo only, nothing was sent. When this is switched on, the request goes straight to ${sameDay ? "today's tab in the spa's appointment sheet" : "the spa's Google Calendar"}. To book now, call or text.`, 'demo');
        return;
      }
      btn.disabled = true; say('Sending…');
      try {
        const r = await fetch(endpoint, { method: 'POST', body: JSON.stringify({ name, phone, note: req.note.value.trim(), website: req.website.value, date: booking.date, time: booking.time, minutes: booking.minutes, service: booking.service, price: booking.price }) });
        const res = await r.json();
        if (res.ok) { say(`Request sent for ${booking.dayT} at ${booking.timeT}. The front desk will text (${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)} to confirm.`, 'good'); req.reset(); }
        else say(res.message || res.error || "That didn't go through. Please call or text the spa.", 'bad');
      } catch (err) { say("That didn't go through. Please call or text the spa.", 'bad'); }
      btn.disabled = false;
    });
  }

  /* phone dock appears after the photo strip */
  const dock = $('[data-dock]'), strip = $('.strip');
  if (dock && 'IntersectionObserver' in window) {
    document.body.classList.add('has-dock');
    new IntersectionObserver(([e]) => dock.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(strip);
  }

  /* front desk notes: a paper drawer chat (shared answers with the Questions section) */
  const callA = ['Call (404) 984-0625', `tel:${PHONE}`], priceA = ['Price my visit', '#book'];
  const A = q => {
    const s = q.toLowerCase();
    if (/vichy|shower|scrub|wet|private/.test(s)) return ['Yes, the Vichy shower is in its own private wet room. Eight warm shower heads rain over you on a cushioned table, with an exfoliating body scrub. $60 as an add-on, or $110, $140 or $170 with a 30, 60 or 90-minute massage.', [priceA]];
    if (/couple|two of us|partner|husband|wife|date/.test(s)) return ["Couple's massage is $150 for 60 minutes or $220 for 90. There's also a couple's shower combo: a 30-minute massage plus the Vichy shower for two, $220.", [priceA, callA]];
    if (/prenatal|pregnan/.test(s)) return ['Yes. A 60-minute prenatal massage is $80.', [callA]];
    if (/thai/.test(s)) return ['A 90-minute Thai yoga massage is $120.', [callA]];
    if (/facial/.test(s)) return ['A facial is $100: a 45-minute facial plus 15 minutes of neck and shoulder massage. Combos with body massage run $140 to $200.', [['See the menu', '#menu']]];
    if (/foot|feet|reflex/.test(s)) return ['Foot massage is $40 for 30 minutes or $60 for 60. With a body massage: 60 + 30 is $110, 60 + 60 is $140, 90 + 30 is $150.', [priceA]];
    if (/cbd|thc/.test(s)) return ['CBD can be added to any full body massage: $20 for 1–2 areas, $40 for up to 4. The products contain no THC.', []];
    if (/gift|card|certificate|present/.test(s)) return ['Gift cards are sold online and can be sent straight to someone.', [['Buy a gift card', 'https://squareup.com/gift/ML74R4MRYKR1G/order']]];
    if (/park|where|address|locat|direction|find/.test(s)) return ["3101 Roswell Road, Suite 108, in the Olde Mill Shopping Center in Marietta. There's plenty of parking right outside.", [['Directions', 'https://www.google.com/maps/dir/?api=1&destination=3101+Roswell+Road+Suite+108+Marietta+GA+30062']]];
    if (/hour|open|close|today|same.?day|walk/.test(s)) return [`${st.textContent}. Call for the next opening.`, [callA]];
    if (/price|cost|how much|cheap|\$/.test(s)) return ['Full body massage, Swedish or deep tissue: $60 for 30 minutes, $80 for 60, $110 for 90, $160 for 2 hours. Hot stones and coconut oil are always free.', [priceA, ['Full menu', '#menu']]];
    if (/book|appoint|schedule|reserv/.test(s)) return ['Bookings are by phone. Price your visit first if you like, then call.', [priceA, callA]];
    return ["That one's best for the front desk. Give them a call and they'll help.", [callA]];
  };
  const drawer = $('#drawer'), scrim = $('[data-scrim]'), dlog = $('[data-dlog]'), dsug = $('[data-dsug]'), din = $('#dr-in');
  let lastFocus;
  const jot = (who, text, acts) => {
    const li = document.createElement('li'); li.className = who;
    const p = document.createElement('p'); p.textContent = text; li.append(p);
    if (acts && acts.length) { const g = document.createElement('div'); g.className = 'dr-go';
      acts.forEach(([l, href]) => { const x = document.createElement('a'); x.href = href; x.textContent = l; if (href.startsWith('#')) x.addEventListener('click', () => openD(false)); if (href.startsWith('http')) { x.target = '_blank'; x.rel = 'noopener'; } g.append(x); });
      li.append(g); }
    dlog.append(li); dlog.scrollTop = dlog.scrollHeight;
  };
  const askD = q => {
    if (!q.trim()) return;
    jot('me', q);
    const w = document.createElement('li'); w.className = 'desk writing'; w.innerHTML = '<p>Writing…</p>'; dlog.append(w); dlog.scrollTop = dlog.scrollHeight;
    setTimeout(() => { w.remove(); const [a, acts] = A(q); jot('desk', a, acts); }, reduce ? 0 : 700);
  };
  const SUG = ['How much is an hour?', 'Is the Vichy shower private?', 'Couples massage', 'Prenatal?', 'Parking', 'Gift cards'];
  SUG.forEach(s => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.onclick = () => askD(s); dsug.append(b); });
  const openD = o => {
    drawer.hidden = !o; scrim.hidden = !o; document.body.classList.toggle('drawer-open', o);
    $$('[data-drawer-open]').forEach(b => b.setAttribute('aria-expanded', o));
    if (o) { lastFocus = document.activeElement; if (!dlog.children.length) jot('desk', "Hi! This is the front desk. Ask about prices, the Vichy shower, couples, parking or hours, and I'll answer from our menu."); setTimeout(() => din.focus({ preventScroll: true }), 60); }
    else if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  $$('[data-drawer-open]').forEach(b => b.addEventListener('click', () => openD(true)));
  $('[data-drawer-close]').addEventListener('click', () => openD(false));
  scrim.addEventListener('click', () => openD(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) openD(false); });
  $('[data-dform]').addEventListener('submit', e => { e.preventDefault(); askD(din.value); din.value = ''; });
  // the Questions section now hands off to the drawer
  const ask = $('[data-ask]'), input = $('#ask-in');
  ask.addEventListener('submit', e => { e.preventDefault(); const q = input.value; input.value = ''; openD(true); askD(q); });
  $$('[data-try] button').forEach(bt => bt.addEventListener('click', () => { openD(true); askD(bt.textContent); }));

  /* review rail arrows */
  const rail = $('[data-rail]');
  $$('[data-rv]').forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: +b.dataset.rv * (rail.querySelector('li').offsetWidth + 16), behavior: reduce ? 'auto' : 'smooth' })));

  /* walkthrough reel: plays only while on screen, pausable, no autoplay with reduced motion */
  const reel = $('[data-reel]');
  if (reel) {
    const v = reel.querySelector('video'), btn = $('[data-reel-btn]'), cap = $('[data-reel-cap]');
    const CAPS = [[0, 'Suite 108, Olde Mill Shopping Center'], [3, 'Down the hallway'], [6, 'Massage rooms'], [12, 'Vichy shower & body scrub'], [15, 'Foot massage lounge']];
    let wanted = !reduce, shown = '';
    const label = () => { const p = v.paused; btn.classList.toggle('paused', p); btn.setAttribute('aria-label', p ? 'Play the walkthrough' : 'Pause the walkthrough'); };
    v.addEventListener('timeupdate', () => {
      const t = v.currentTime; let txt = CAPS[0][1]; CAPS.forEach(([s, x]) => { if (t >= s) txt = x; });
      if (txt !== shown) { shown = txt; cap.classList.add('swap'); setTimeout(() => { cap.textContent = txt; cap.classList.remove('swap'); }, reduce ? 0 : 450); }
    });
    v.addEventListener('play', label); v.addEventListener('pause', label);
    btn.addEventListener('click', () => { wanted = v.paused; wanted ? v.play().catch(() => {}) : v.pause(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; if (wanted) v.play().catch(() => {}); }
      else v.pause();
    }), { threshold: .35 }).observe(reel);
    label();
  }
})();
