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
  /* The spa's menu, item by item. p = menu price, m = minutes, style = Swedish/deep tissue applies,
     full = a full body massage of that length (can add Vichy or CBD). */
  const MENU = [
    ['Massage', [
      ['m30', '30-minute full body massage', 60, 30, { style: 1, full: 30 }], ['m60', '60-minute full body massage', 80, 60, { style: 1, full: 60 }],
      ['m90', '90-minute full body massage', 110, 90, { style: 1, full: 90 }], ['m120', '2-hour full body massage', 160, 120, { style: 1, full: 120 }],
      ['pre', '60-minute prenatal massage', 80, 60], ['thai', '90-minute Thai yoga massage', 120, 90],
      ['up30', '30-minute upper body massage', 60, 30], ['up60', '60-minute upper body massage', 80, 60]]],
    ['For two', [
      ['c60', "60-minute couple's massage", 150, 60, { style: 1, people: 2 }], ['c90', "90-minute couple's massage", 220, 90, { style: 1, people: 2 }],
      ['cv', "couple's shower combo: 30-min massage + 30-min Vichy shower for two", 220, 60, { people: 2 }]]],
    ['Vichy', [
      ['v30', '30-min massage + 30-min Vichy shower & body scrub', 110, 60, { style: 1 }],
      ['v60', '60-min massage + 30-min Vichy shower & body scrub', 140, 90, { style: 1 }],
      ['v90', '90-min massage + Vichy shower & body scrub', 170, 120, { style: 1 }]]],
    ['Feet', [
      ['f30', '30-minute foot massage', 40, 30], ['f60', '60-minute foot massage', 60, 60],
      ['htt', 'head-to-toe: 15-min head, shoulders & back + 45-min foot', 70, 60],
      ['uf', '30-min upper body + 30-min foot massage', 80, 60],
      ['bf30', '60-min body + 30-min foot massage', 110, 90, { style: 1 }], ['bf60', '60-min body + 60-min foot massage', 140, 120, { style: 1 }],
      ['b90f', '90-min body + 30-min foot massage', 150, 120, { style: 1 }],
      ['hf30', '30-min head, neck, shoulders & arms + the same on feet', 80, 60],
      ['hf45', '45-min head, neck, shoulders & arms + the same on feet', 110, 90],
      ['fch', '30-min foot + 30-min chair massage', 80, 60]]],
    ['Facials', [
      ['fa', '45-min facial + 15-min neck & shoulder massage', 100, 60],
      ['fb45', '45-min body massage + 45-min facial', 140, 90, { style: 1 }], ['fb75', '75-min body massage + 45-min facial', 180, 120, { style: 1 }],
      ['fsf', '45-min massage + 30-min shower & scrub + 45-min facial', 200, 120, { style: 1 }]]],
    ['Chair', [['ch10', '10-minute chair massage', 15, 10], ['ch20', '20-minute chair massage', 30, 20]]]
  ];
  const ITEM = {};
  MENU.forEach(([g, list]) => list.forEach(([id, n, p, m, x]) => { ITEM[id] = { id, g, n, p, m, style: !!(x && x.style), full: x && x.full, people: (x && x.people) || 1 }; }));
  const SHORT = {"cv": "couple’s massage + Vichy shower", "v30": "30-min massage + Vichy shower", "v60": "60-min massage + Vichy shower", "v90": "90-min massage + Vichy shower", "htt": "head-to-toe, 60 min", "uf": "upper body + foot, 60 min", "bf30": "60-min body + 30-min foot", "bf60": "60-min body + 60-min foot", "b90f": "90-min body + 30-min foot", "hf30": "head & arms + feet, 60 min", "hf45": "head & arms + feet, 90 min", "fch": "foot + chair massage, 60 min", "fa": "45-min facial + neck massage", "fb45": "45-min massage + facial", "fb75": "75-min massage + facial", "fsf": "massage, scrub & facial, 2 hours"};   // shorter words for the desktop sentence
  const VCOMBO = { 30: 'v30', 60: 'v60', 90: 'v90' };       // full body + Vichy has a combo price on the menu
  MENU.forEach(([g, list]) => { const og = document.createElement('optgroup'); og.label = g; list.forEach(([id, n]) => og.append(new Option(SHORT[id] || n, id))); f.svc.append(og); });
  f.svc.value = 'm60';
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const cats = $('[data-cats]'), pick = $('[data-pick]');
  if (cats) MENU.forEach(([g]) => { const b = document.createElement('button'); b.type = 'button'; b.value = g; b.textContent = g; cats.append(b); });
  const fillPick = g => { if (!pick) return; pick.innerHTML = ''; MENU.find(x => x[0] === g)[1].forEach(([id, n, p]) => {
    const b = document.createElement('button'); b.type = 'button'; b.value = id; b.innerHTML = `<span>${cap(n).replace(/&/g, '&amp;')}</span><b>$${p}</b>`; pick.append(b); }); };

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
  const slot = m => Math.max(30, Math.ceil(m / 30) * 30);   // the appointment sheet works in half hours
  let dur = 60, open = null, pendingT = null;   // open = start times the spa's sheet/calendar still has room for (null = not known)
  const fillTimes = () => {
    const d = DAYS.find(x => x.ymd === f.day.value) || DAYS[0], [op, cl] = HOURS[d.w], keep = pendingT || f.time.value;
    const first = d.i === 0 ? Math.max(op, Math.ceil((now + 60) / 30) * 30) : op;
    f.time.innerHTML = '';
    for (let m = first; m <= cl - slot(dur); m += 30) if (!open || open.includes(hm(m))) f.time.add(new Option(fmt(m), hm(m)));
    if (!f.time.options.length) f.time.add(new Option(open ? 'fully booked' : 'no time left today', ''));
    if ([...f.time.options].some(x => x.value === keep)) f.time.value = keep;
    const mt = $('[data-mirror="time"]'); if (mt) { mt.innerHTML = f.time.innerHTML; mt.value = f.time.value; }
  };
  { const d0 = DAYS[0];
    if (d0 && d0.i === 0 && Math.ceil((now + 60) / 30) * 30 > HOURS[d0.w][1] - 60 && DAYS[1]) f.day.value = DAYS[1].ymd; }
  fillTimes();
  f.day.addEventListener('change', fillTimes);
  $$('[data-mirror]').forEach(m => { m.innerHTML = f[m.dataset.mirror].innerHTML; m.value = f[m.dataset.mirror].value; m.addEventListener('change', () => { f[m.dataset.mirror].value = m.value; if (m.dataset.mirror === 'day') fillTimes(); run(); }); });

  /* each sentence blank is as wide as its chosen words, not its longest option */
  const meas = document.createElement('canvas').getContext('2d');
  const fit = () => { if (getComputedStyle($('.sentence')).display === 'none') return;
    $$('.sentence select').forEach(s => { const cs = getComputedStyle(s); meas.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const t = s.selectedOptions[0] ? s.selectedOptions[0].text : ''; s.style.width = Math.ceil(meas.measureText(t).width + 30) + 'px'; }); };
  document.fonts && document.fonts.ready.then(fit); addEventListener('resize', fit);

  const lines = $('[data-lines]'), total = $('[data-total]'), note = $('[data-note]'), text = $('[data-text]'), dockPrice = $('[data-dock-price]'), dockText = $('[data-dock-text]');
  /* open times: ask the spa's Google script which starts still fit (day, length, therapist, people) */
  const reqForm = $('[data-req]'), EP = reqForm ? reqForm.dataset.endpoint.trim() : '', availEl = $('[data-avail]');
  const seen = new Map(); let want = '', timer;
  const sayAvail = (t, cls) => { if (availEl) { availEl.textContent = t; availEl.className = 'avail ' + (cls || ''); } };
  const askTimes = (date, mins, ther, people, label) => {
    const key = [date, slot(mins), ther, people].join('|');
    if (key === want) return; want = key;
    const hit = seen.get(key);
    if (hit && Date.now() - hit.at < 60000) { showTimes(hit.times, label); return; }
    open = null; fillTimes();
    if (!EP) { pendingT = null; sayAvail(''); return; }
    sayAvail('Checking open times…', 'wait'); clearTimeout(timer);
    timer = setTimeout(async () => {
      try {
        const u = `${EP}?action=times&date=${date}&minutes=${slot(mins)}&therapist=${ther}&people=${people}`;
        const res = await (await fetch(u)).json();
        if (!res.ok || !Array.isArray(res.times)) throw new Error('no times');
        seen.set(key, { times: res.times, at: Date.now() });
        if (want === key) showTimes(res.times, label);
      } catch (e) { if (want === key) { open = null; fillTimes(); pendingT = null; run(); sayAvail('Times shown are opening hours. The front desk confirms.'); } }
    }, 250);
  };
  const showTimes = (times, label) => {
    open = times; fillTimes(); pendingT = null; run();
    const dayT = f.day.selectedOptions[0] ? f.day.selectedOptions[0].text : '';
    sayAvail(times.length ? `Showing open times${label ? ' with ' + label : ''}.`
      : `No open times ${dayT}${label ? ' with ' + label : ''}. Try another day${label ? ' or any therapist' : ''}, or call.`, times.length ? 'ok' : 'none');
  };

  let booking = null;
  const run = () => {
    let it = ITEM[f.svc.value] || ITEM.m60;
    if (!it.full) f.add.value = 'none';
    $$('[data-if="style"]').forEach(e => { e.hidden = !it.style; });
    $$('[data-if="full"]').forEach(e => { e.hidden = !it.full; });
    if (it.people === 2) f.ther.value = '0';
    $$('[data-if="one"]').forEach(e => { e.hidden = it.people === 2; });
    const ther = +f.ther.value, therN = ther ? f.ther.selectedOptions[0].text : '';
    const add = f.add.value, vichy = add.startsWith('v'), cbd = { c2: 20, vc2: 20, c4: 40, vc4: 40 }[add] || 0;
    const sty = it.style ? ` (${f.style.value})` : '', rows = [];
    let price, mins, name;
    if (vichy && VCOMBO[it.full]) { const c = ITEM[VCOMBO[it.full]]; price = c.p; mins = c.m; name = cap(c.n) + sty; rows.push([name, '$' + price]); }
    else {
      price = it.p; mins = it.m; name = cap(it.n) + sty; rows.push([name, '$' + it.p]);
      if (vichy) { price += 60; mins += 30; rows.push(['Vichy shower + body scrub add-on', '$60']); }
    }
    if (cbd) { price += cbd; rows.push([cbd === 20 ? 'CBD on 1–2 areas' : 'CBD on up to 4 areas', '$' + cbd]); }
    if (it.style || it.full) rows.push(['Hot stones & coconut oil', 'Free']);
    if (ther) rows.push(['With ' + therN, '']); else if (it.people === 2) rows.push(['Two therapists, side by side', ''])
    if (dur !== mins) { dur = mins; fillTimes(); }
    askTimes(f.day.value, mins, ther, it.people, therN);
    lines.innerHTML = rows.map(([x, y]) => `<li><span>${x.replace(/&/g, '&amp;')}</span><span>${y}</span></li>`).join('');
    total.textContent = '$' + price; dockPrice.textContent = '· $' + price;
    note.textContent = vichy && !VCOMBO[it.full] ? 'Menu prices added together. About ' + mins + ' minutes.' : 'Price from the spa menu. About ' + mins + ' minutes.';
    note.classList.remove('est');
    const what = name + (vichy && !VCOMBO[it.full] ? ' + Vichy shower & body scrub' : '') + (cbd ? ` + CBD on ${cbd === 20 ? '1–2 areas' : 'up to 4 areas'}` : '') + (ther ? `, with ${therN}` : '');
    const dayT = f.day.selectedOptions[0] ? f.day.selectedOptions[0].text : '', timeT = f.time.value ? f.time.selectedOptions[0].text : '';
    booking = { date: f.day.value, time: f.time.value, minutes: slot(mins), service: what, price: '$' + price, dayT, timeT, therapist: ther, people: it.people };
    const rw = $('[data-req-when]'); if (rw) rw.textContent = timeT ? `${dayT} at ${timeT}` : 'this time';
    const msg = `Hi! I'd like to book: ${what}, ${dayT} around ${timeT || 'a time that works'}. Is that available? (Menu price $${price})`;
    text.href = dockText.href = `sms:${PHONE}?&body=${encodeURIComponent(msg)}`;
    // sync the phone view
    if (cats) { if (!pick.querySelector(`[value="${it.id}"]`)) fillPick(it.g);
      $$('button', cats).forEach(b => b.setAttribute('aria-pressed', b.value === it.g));
      $$('button', pick).forEach(b => b.setAttribute('aria-pressed', b.value === it.id)); }
    $$('[data-seg]').forEach(g => $$('button', g).forEach(b => b.setAttribute('aria-pressed', b.value === f[g.dataset.seg].value)));
    $$('[data-mirror]').forEach(m => { m.value = f[m.dataset.mirror].value; });
    fit();
  };
  if (cats) {
    cats.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; fillPick(b.value); f.svc.value = MENU.find(x => x[0] === b.value)[1][0][0]; run(); });
    pick.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; f.svc.value = b.value; run(); });
  }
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
      if (!booking || !booking.time) { say('Please pick a day and time with room for this service, or call the spa.', 'bad'); return; }
      const sameDay = booking.date === todayYMD;
      if (!endpoint) {
        say(`Demo only, nothing was sent. When this is switched on, the request goes straight to ${sameDay ? "today's tab in the spa's appointment sheet" : "the spa's Google Calendar"}. To book now, call or text.`, 'demo');
        return;
      }
      btn.disabled = true; say('Sending…');
      try {
        const r = await fetch(endpoint, { method: 'POST', body: JSON.stringify({ name, phone, note: req.note.value.trim(), website: req.website.value, date: booking.date, time: booking.time, minutes: booking.minutes, service: booking.service, price: booking.price, therapist: booking.therapist, people: booking.people }) });
        const res = await r.json();
        if (res.ok) { say(`Request sent for ${booking.dayT} at ${booking.timeT}. The front desk will text (${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)} to confirm.`, 'good'); req.reset(); }
        else say(res.message || res.error || "That didn't go through. Please call or text the spa.", 'bad');
        seen.clear(); want = ''; run();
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

  /* fill the booking form from elsewhere on the page (chat, seasonal offer) */
  const preset = ({ svc, add, day, time } = {}) => {
    if (svc) f.svc.value = svc; run();
    if (add && !f.add.closest('[data-if]').hidden) f.add.value = add;
    if (day) f.day.value = day;
    pendingT = time || null;
    $$('[data-mirror]').forEach(m => { if (m.dataset.mirror !== 'time') m.value = f[m.dataset.mirror].value; });
    fillTimes(); run();
  };
  $$('[data-preset]').forEach(a => a.addEventListener('click', () => { const [svc, add] = a.dataset.preset.split(':'); preset({ svc, add }); }));
  /* the next start time that still has a free therapist for 60 minutes, today or the next 3 days */
  const nextOpen = async () => {
    if (!EP) return null;
    for (const d of DAYS.slice(0, 4)) {
      const res = await (await fetch(`${EP}?action=times&date=${d.ymd}&minutes=60&therapist=0&people=1`)).json();
      if (!res.ok || !Array.isArray(res.times)) return null;
      const t = res.times.map(x => { const [h, m] = x.split(':').map(Number); return h * 60 + m; }).find(m => d.i !== 0 || m >= now + 60);
      if (t != null) return { d, t };
    }
    return 'none';
  };

  /* front desk notes: a paper drawer chat (shared answers with the Questions section) */
  const callA = ['Call (404) 984-0625', `tel:${PHONE}`], priceA = ['Price my visit', '#book'], bookA = ['Book online', '#book'];
  const A = q => {
    const s = q.toLowerCase();
    if (/book|appoint|schedule|reserv|availab|opening|soonest|earliest|next (time|slot|open)|slot/.test(s)) return nextOpen().then(n => {
      if (n && n !== 'none') {
        const dayT = [...f.day.options].find(o => o.value === n.d.ymd).text;
        return [`The next opening for a 60-minute massage is ${dayT} at ${fmt(n.t)}. You can book it online: pick your service and therapist, send your name and number, and the front desk texts you to confirm.`,
          [['Book ' + dayT + ' at ' + fmt(n.t), '#book', () => preset({ day: n.d.ymd, time: hm(n.t) })], callA]];
      }
      if (n === 'none') return ['No 60-minute openings in the next few days online. Call and the front desk will find you a time.', [callA]];
      return ['You can book online: pick your service, therapist, day and time, then send your name and number. The front desk texts you to confirm. Or call.', [bookA, callA]];
    }).catch(() => ['You can book online: pick your service, therapist, day and time, then send your name and number. The front desk texts you to confirm. Or call.', [bookA, callA]]);
    if (/vichy|shower|scrub|wet|private/.test(s)) return ['Yes, the Vichy shower is in its own private wet room. Eight warm shower heads rain over you on a cushioned table, with an exfoliating body scrub. $60 as an add-on, or $110, $140 or $170 with a 30, 60 or 90-minute massage.', [priceA]];
    if (/couple|two of us|partner|husband|wife|date/.test(s)) return ["Couple's massage is $150 for 60 minutes or $220 for 90. There's also a couple's shower combo: a 30-minute massage plus the Vichy shower for two, $220.", [priceA, callA]];
    if (/prenatal|pregnan/.test(s)) return ['Yes. A 60-minute prenatal massage is $80.', [callA]];
    if (/thai/.test(s)) return ['A 90-minute Thai yoga massage is $120.', [callA]];
    if (/facial/.test(s)) return ['A facial is $100: a 45-minute facial plus 15 minutes of neck and shoulder massage. Combos with body massage run $140 to $200.', [['See the menu', '#menu']]];
    if (/foot|feet|reflex/.test(s)) return ['Foot massage is $40 for 30 minutes or $60 for 60. With a body massage: 60 + 30 is $110, 60 + 60 is $140, 90 + 30 is $150.', [priceA]];
    if (/cbd|thc/.test(s)) return ['CBD can be added to any full body massage: $20 for 1–2 areas, $40 for up to 4. The products contain no THC.', []];
    if (/gift|card|certificate|present/.test(s)) return ['Gift cards are sold online and can be sent straight to someone.', [['Buy a gift card', 'https://squareup.com/gift/ML74R4MRYKR1G/order']]];
    if (/park|where|address|locat|direction|find/.test(s)) return ["3101 Roswell Road, Suite 108, in the Olde Mill Shopping Center in Marietta. There's plenty of parking right outside.", [['Directions', 'https://www.google.com/maps/dir/?api=1&destination=3101+Roswell+Road+Suite+108+Marietta+GA+30062']]];
    if (/hour|open|close|today|same.?day|walk/.test(s)) return [`${st.textContent}. Book online and you'll only see times that are still open, or call.`, [bookA, callA]];
    if (/price|cost|how much|cheap|\$/.test(s)) return ['Full body massage, Swedish or deep tissue: $60 for 30 minutes, $80 for 60, $110 for 90, $160 for 2 hours. Hot stones and coconut oil are always free.', [priceA, ['Full menu', '#menu']]];
    return ["That one's best for the front desk. Give them a call and they'll help.", [callA]];
  };
  const drawer = $('#drawer'), scrim = $('[data-scrim]'), dlog = $('[data-dlog]'), dsug = $('[data-dsug]'), din = $('#dr-in');
  let lastFocus;
  const jot = (who, text, acts) => {
    const li = document.createElement('li'); li.className = who;
    const p = document.createElement('p'); p.textContent = text; li.append(p);
    if (acts && acts.length) { const g = document.createElement('div'); g.className = 'dr-go';
      acts.forEach(([l, href, fn]) => { const x = document.createElement('a'); x.href = href; x.textContent = l; if (fn) x.addEventListener('click', fn); if (href.startsWith('#')) x.addEventListener('click', () => openD(false)); if (href.startsWith('http')) { x.target = '_blank'; x.rel = 'noopener'; } g.append(x); });
      li.append(g); }
    dlog.append(li); dlog.scrollTop = dlog.scrollHeight;
  };
  const askD = q => {
    if (!q.trim()) return;
    jot('me', q);
    const w = document.createElement('li'); w.className = 'desk writing'; w.innerHTML = '<p>Writing…</p>'; dlog.append(w); dlog.scrollTop = dlog.scrollHeight;
    Promise.all([Promise.resolve(A(q)), new Promise(r => setTimeout(r, reduce ? 0 : 700))]).then(([[a, acts]]) => { w.remove(); jot('desk', a, acts); });
  };
  const SUG = ['Next opening?', 'How much is an hour?', 'Is the Vichy shower private?', 'Couples massage', 'Prenatal?', 'Parking', 'Gift cards'];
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
