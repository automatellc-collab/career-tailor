(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PHONE = '+14049840625';
  const sms = body => `sms:${PHONE}?&body=${encodeURIComponent(body)}`;

  /* header */
  const top = $('[data-top]');
  const onTop = () => top.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onTop, { passive: true }); onTop();

  /* open-now status (Marietta time; posted hours 10 AM – 9:30 PM) */
  const nowNY = () => { const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date()); const g = t => +p.find(x => x.type === t).value; return (g('hour') % 24) * 60 + g('minute'); };
  const mins = nowNY(), OPEN = 600, CLOSE = 1290;
  const st = $('[data-status]'), stT = $('[data-status-text]');
  if (mins >= OPEN && mins < CLOSE) stT.textContent = 'Open now until 9:30 PM · same-day appointments';
  else { st.classList.add('closed'); stT.textContent = mins < OPEN ? 'Opens today at 10 AM · same-day appointments' : 'Closed now · opens tomorrow at 10 AM'; }

  /* session builder */
  const f = $('[data-builder]');
  if (f) {
    const BASE = { me: { 30: 60, 60: 80, 90: 110, 120: 160 }, couple: { 60: 150, 90: 220 } };
    const VICHY = { 30: 110, 60: 140, 90: 170 }, F30 = { 60: 110, 90: 150 }, F60 = { 60: 140 };
    const times = $('[data-times]');
    for (let m = 600; m <= 1200; m += 30) {
      const h = Math.floor(m / 60), mm = m % 60, label = `${(h + 11) % 12 + 1}:${mm ? '30' : '00'} ${h < 12 ? 'AM' : 'PM'}`;
      const o = document.createElement('option'); o.value = label; o.textContent = label; times.append(o);
    }
    const nextSlot = Math.max(OPEN, Math.ceil((mins + 60) / 30) * 30);
    if (nextSlot > 1200) f.day.value = 'tomorrow';
    else times.selectedIndex = (nextSlot - OPEN) / 30;

    const tl = $('[data-timeline]'), out = { min: $('[data-min]'), price: $('[data-price]'), note: $('[data-note]'), msg: $('[data-msg]'), text: $('[data-text]') };
    const lenInputs = $$('input[name=len]', f);
    const fix = changed => {
      const couple = f.who.value === 'couple';
      if (changed && changed.name === 'foot30' && changed.checked) f.foot60.checked = false;
      if (changed && changed.name === 'foot60' && changed.checked) f.foot30.checked = false;
      [f.foot30, f.foot60].forEach(i => { i.disabled = couple; if (couple) i.checked = false; });
      lenInputs.forEach(i => {
        const L = +i.value;
        i.disabled = couple ? (f.vichy.checked ? L !== 30 : !(L in BASE.couple)) : false;
      });
      if (f.querySelector('input[name=len]:checked').disabled) lenInputs.find(i => !i.disabled).checked = true;
    };
    const build = e => {
      fix(e && e.target);
      const who = f.who.value, L = +f.len.value, v = f.vichy.checked, ft = f.foot30.checked ? 30 : f.foot60.checked ? 60 : 0, cbd = +f.cbd.value;
      let price, est = false;
      if (who === 'couple') price = v ? 220 : BASE.couple[L];
      else {
        price = BASE.me[L];
        if (v && ft) { price = (VICHY[L] || price + 60) + (ft === 30 ? 40 : 60); est = true; }
        else if (v) { if (VICHY[L]) price = VICHY[L]; else { price += 60; est = true; } }
        else if (ft === 30) { if (F30[L]) price = F30[L]; else { price += 40; est = true; } }
        else if (ft === 60) { if (F60[L]) price = F60[L]; else { price += 60; est = true; } }
      }
      price += cbd;
      const segs = [['massage', L, `${L} min massage`, who === 'couple' ? 'for two' : f.style.value]];
      if (v) segs.push(['vichy', 30, 'Vichy shower', 'with body scrub']);
      if (ft) segs.push(['foot', ft, `${ft} min feet`, 'reflexology']);
      tl.innerHTML = segs.map(([c, m, b, s]) => `<div class="seg ${c}" style="--m:${m}"><b>${b}</b><span>${s}</span></div>`).join('');
      const total = L + (v ? 30 : 0) + ft;
      out.min.textContent = total; out.price.textContent = '$' + price;
      out.note.textContent = est ? 'Estimated from menu prices. Confirm when you book.' : 'Menu price. Hot stones and coconut oil included.';
      out.note.classList.toggle('warn', est);
      const parts = [`a ${L}-minute ${f.style.value} massage${who === 'couple' ? ' for two' : ''}`];
      if (v) parts.push('a 30-minute Vichy shower with body scrub');
      if (ft) parts.push(`a ${ft}-minute foot massage`);
      if (cbd) parts.push(cbd === 20 ? 'CBD on 1–2 areas' : 'CBD on up to 4 areas');
      const list = parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts[0];
      const msg = `Hi, I'd like to book ${list} ${f.day.value} around ${f.time.value}. The menu shows $${price}${est ? ' (estimate)' : ''}. Is that time available?`;
      out.msg.textContent = msg; out.text.href = sms(msg);
    };
    f.addEventListener('change', build); f.addEventListener('submit', e => e.preventDefault()); build();
  }

  /* menu tabs */
  const tabs = $$('[data-tabs] [role=tab]');
  const pick = t => tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('#' + b.getAttribute('aria-controls')).hidden = !on; });
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => pick(b));
    b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; const n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus(); e.preventDefault(); });
  });

  /* candlelight hallway */
  const candle = $('[data-candle]');
  if (candle) {
    let touched = false, t0 = performance.now(), raf;
    const set = (x, y) => { candle.style.setProperty('--x', x + 'px'); candle.style.setProperty('--y', y + 'px'); };
    const move = e => { const r = candle.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; touched = true; set(p.clientX - r.left, p.clientY - r.top); };
    candle.addEventListener('pointermove', move); candle.addEventListener('touchmove', move, { passive: true });
    candle.addEventListener('touchstart', move, { passive: true });
    if (reduce) { candle.style.setProperty('--x', '50%'); candle.style.setProperty('--y', '45%'); }
    else {
      const drift = now => {
        if (!touched) { const r = candle.getBoundingClientRect(), s = (now - t0) / 1000; set(r.width * (.5 + .3 * Math.sin(s * .45)), r.height * (.42 + .12 * Math.sin(s * .8))); }
        raf = requestAnimationFrame(drift);
      };
      new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) raf = requestAnimationFrame(drift); else cancelAnimationFrame(raf); })).observe(candle);
    }
  }

  /* AI receptionist sample */
  const phone = $('[data-phone]');
  if (phone) {
    const T = {
      r0: 'Thank you for calling Soothing Hands Massage. This is the front desk assistant. How can I help you relax today?',
      r1: 'Wonderful. What would you like, and about what time? We often have same-day openings.',
      r2: 'Perfect. A 60-minute deep tissue massage is $80, and hot stones and coconut oil are always included. Would you like to add a 30-minute Vichy shower with body scrub? The combo is $140.',
      r3a: "Great choice. I've sent your request for 3:00 today: a 60-minute deep tissue plus the Vichy shower, $140. The front desk will text you to confirm in a few minutes. Anything else?",
      r3b: "Got it. I've sent your request for a 60-minute deep tissue at 3:00 today. The front desk will text you to confirm in a few minutes. Anything else?",
      rend: "You're welcome. We'll see you soon at Soothing Hands. Have a relaxing day!",
      rp: 'Our full body massages start at $60 for 30 minutes, $80 for an hour and $110 for 90 minutes. Hot stones and coconut oil come free with every massage. Would you like to book?',
      rv: "Our Vichy shower is in a private wet room. Eight warm shower heads rain over you while you lie on a cushioned table, with an exfoliating body scrub. It's $60 as an add-on, or $140 with a 60-minute massage. Would you like to book it?",
      rh: "We're open today until 9:30 PM, at 3101 Roswell Road, Suite 108, in the Olde Mill Shopping Center in Marietta. Would you like to book a time?"
    };
    const FLOW = { r0: [["I'd like to book a massage", 'r1'], ['How much is a massage?', 'rp'], ["What's the Vichy shower?", 'rv'], ['Where are you, and are you open?', 'rh']],
      r1: [['60 minute deep tissue, around 3 today', 'r2']], r2: [['Yes, add the Vichy shower', 'r3a'], ['No, just the massage', 'r3b']],
      r3a: [["No, that's all. Thank you!", 'rend']], r3b: [["No, that's all. Thank you!", 'rend']], rp: [["Yes, let's book", 'r1']], rv: [['Yes, I want to try it', 'r1']], rh: [['Yes, please', 'r1']], rend: [] };
    const logEl = $('[data-ph-log]'), opts = $('[data-ph-opts]'), status = $('[data-ph-status]'), callB = $('[data-ph-call]'), endB = $('[data-ph-end]'), leadBox = $('[data-lead]'), leadBody = $('[data-lead-body]');
    let audio, seen, live = false, actx;
    const line = (c, t) => { const p = document.createElement('p'); p.className = c; p.textContent = t; logEl.append(p); logEl.scrollTop = logEl.scrollHeight; };
    const ring = () => new Promise(res => {
      try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const t0 = actx.currentTime;
        [0, 1.6].forEach(off => [440, 480].forEach(fq => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = fq; g.gain.value = 0;
          g.gain.setValueAtTime(0, t0 + off); g.gain.linearRampToValueAtTime(.05, t0 + off + .05); g.gain.setValueAtTime(.05, t0 + off + 1); g.gain.linearRampToValueAtTime(0, t0 + off + 1.05);
          o.connect(g).connect(actx.destination); o.start(t0 + off); o.stop(t0 + off + 1.1); }));
      } catch (e) {}
      setTimeout(res, 2900);
    });
    const finish = () => {
      live = false; phone.classList.remove('speaking'); status.textContent = 'Call ended'; opts.innerHTML = ''; endB.hidden = true; callB.hidden = false; callB.setAttribute('aria-label', 'Call again');
      const L = ['New booking request from your AI receptionist', '', 'Caller: (678) 555-0142'];
      if (seen.has('r3a')) L.push('Wants: 60 min deep tissue + Vichy shower ($140)', 'When: today around 3:00 PM');
      else if (seen.has('r3b')) L.push('Wants: 60 min deep tissue ($80)', 'When: today around 3:00 PM');
      else L.push('Asked about: ' + [seen.has('rp') && 'prices', seen.has('rv') && 'Vichy shower', seen.has('rh') && 'location and hours'].filter(Boolean).join(', '), 'Did not book yet. Call back?');
      if (seen.has('r3a') || seen.has('r3b')) L.push('', 'Reply YES to confirm the time with the caller.');
      leadBody.textContent = L.join('\n'); leadBox.hidden = false;
      if (innerWidth < 1060) setTimeout(() => leadBox.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }), 700);
    };
    const say = key => {
      if (!live) return;
      seen.add(key); line('ai', T[key]); opts.innerHTML = ''; phone.classList.add('speaking');
      const next = () => {
        if (!live) return; phone.classList.remove('speaking');
        if (!FLOW[key].length) { setTimeout(finish, 600); return; }
        FLOW[key].forEach(([label, to]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = () => { line('you', label); opts.innerHTML = ''; setTimeout(() => say(to), 450); }; opts.append(b); });
      };
      audio = new Audio(`assets/voice/${key}.mp3`); audio.onended = next; audio.onerror = next; audio.play().catch(next);
    };
    callB.addEventListener('click', async () => {
      seen = new Set(); live = true; logEl.innerHTML = ''; opts.innerHTML = ''; leadBox.hidden = true; callB.hidden = true; endB.hidden = false; status.textContent = 'Calling…';
      await ring(); if (!live) return; status.textContent = 'AI receptionist · on call'; say('r0');
    });
    endB.addEventListener('click', () => { if (audio) audio.pause(); seen = seen || new Set(); finish(); });
  }

  /* chat assistant (sample) */
  const chat = $('[data-chat]');
  if (chat) {
    const log = $('[data-log]', chat), quick = $('[data-quick]', chat), panel = $('#chat-panel'), launch = $('[data-chat-open]'), input = $('[data-chat-in]');
    const bubble = (who, text, acts) => { const d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = text;
      if (acts) { const a = document.createElement('div'); a.className = 'msg-acts'; acts.forEach(([l, h]) => { const x = document.createElement('a'); x.href = h; x.textContent = l; if (h.startsWith('#')) x.onclick = () => open(false); a.append(x); }); d.append(a); }
      log.append(d); log.scrollTop = log.scrollHeight; };
    const call = ['Call (404) 984-0625', `tel:${PHONE}`], build = ['Build my session', '#build'];
    const A = q => {
      const s = q.toLowerCase();
      if (/vichy|shower|scrub|wet/.test(s)) return ["The Vichy shower is a private wet room: eight warm shower heads over a cushioned table, with an exfoliating body scrub. $60 as an add-on, $110 with a 30-minute massage, $140 with 60, $170 with 90.", [build]];
      if (/couple|two of us|partner|husband|wife/.test(s)) return ["Couple's massage is $150 for 60 minutes or $220 for 90, Swedish or deep tissue. There's also a couple's shower combo: 30-minute massage plus Vichy shower for two, $220.", [build, call]];
      if (/prenatal|pregnan/.test(s)) return ['Yes. A 60-minute prenatal massage is $80.', [call]];
      if (/thai/.test(s)) return ['A 90-minute Thai yoga massage is $120.', [call]];
      if (/facial/.test(s)) return ['The facial is $100 (45-minute facial plus 15 minutes of neck and shoulder massage). Facial combos with body massage run $140 to $200.', [['See facials', '#menu']]];
      if (/foot|feet|reflex/.test(s)) return ['Foot massage is $40 for 30 minutes or $60 for 60. With a body massage: 60 + 30 feet is $110, 60 + 60 is $140, 90 + 30 is $150.', [build]];
      if (/cbd/.test(s)) return ['CBD can be added to any full body massage: $20 for 1–2 areas, $40 for up to 4. The products contain no THC.'];
      if (/gift|card|certificate/.test(s)) return ['Gift cards can be bought online and sent to anyone.', [['Buy a gift card', 'https://squareup.com/gift/ML74R4MRYKR1G/order']]];
      if (/price|cost|how much|\$|cheap|rate/.test(s)) return ['Full body massage, Swedish or deep tissue: $60 for 30 min, $80 for 60, $110 for 90, $160 for 120. Hot stones and coconut oil are free with every massage.', [build, ['Full menu', '#menu']]];
      if (/where|address|park|locat|direction/.test(s)) return ['3101 Roswell Road, Suite 108, in the Olde Mill Shopping Center in Marietta (30062). There is plenty of parking.', [['Directions', 'https://www.google.com/maps/dir/?api=1&destination=3101+Roswell+Road+Suite+108+Marietta+GA+30062']]];
      if (/hour|open|close|today|same.?day|walk/.test(s)) return ["The spa is open today until 9:30 PM, and same-day appointments are often available. Call to check the next opening.", [call]];
      if (/book|appoint|schedule|reserv/.test(s)) return ['Build your session to see the price and send a request, or call and book right away.', [build, call]];
      if (/deep|swedish|tissue|technique|pressure/.test(s)) return ['Every full body massage can be Swedish (relaxing) or deep tissue (works knots and deeper muscles). Tell your therapist the pressure you like.', [build]];
      return ["That's a question for the front desk. Give them a call and they'll help.", [call]];
    };
    const send = q => { if (!q.trim()) return; bubble('me', q); const t = document.createElement('div'); t.className = 'msg bot typing'; t.innerHTML = '<i></i><i></i><i></i>'; log.append(t); log.scrollTop = log.scrollHeight;
      setTimeout(() => { t.remove(); const [a, acts] = A(q); bubble('bot', a, acts); }, reduce ? 0 : 600); };
    ['Prices', 'Vichy shower', 'Couples', 'Open today?', 'Gift cards'].forEach(q => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = () => send(q); quick.append(b); });
    const open = o => { panel.hidden = !o; launch.setAttribute('aria-expanded', o); chat.classList.toggle('open', o);
      if (o) { if (!log.children.length) bubble('bot', "Hi! I'm the spa's assistant. Ask me about prices, the Vichy shower, couples massage or when we're open."); setTimeout(() => input.focus({ preventScroll: true }), 50); } else launch.focus(); };
    launch.addEventListener('click', () => open(panel.hidden));
    $('[data-chat-close]', chat).addEventListener('click', () => open(false));
    addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) open(false); });
    $('[data-chat-form]', chat).addEventListener('submit', e => { e.preventDefault(); send(input.value); input.value = ''; });
  }
})();
