(() => {
  const $ = (s, r = document) => r.querySelector(s);
  /* AI receptionist: call-log player */
  const log = $('[data-call]');
  if (log) {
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
    const turns = $('[data-turns]'), replies = $('[data-replies]'), play = $('[data-call-play]'), bar = $('[data-call-bar]'), status = $('[data-call-status]'), ticket = $('[data-ticket]'), tBody = $('[data-ticket-body]');
    let audio, seen, live = false, raf;
    const add = (cls, who, t) => { const li = document.createElement('li'); li.className = cls; li.innerHTML = `<span class="sp">${who}</span><span></span>`; li.lastChild.textContent = t; turns.append(li); turns.scrollTop = turns.scrollHeight; };
    const tick = () => { if (audio && audio.duration) bar.style.width = (audio.currentTime / audio.duration * 100) + '%'; raf = requestAnimationFrame(tick); };
    const end = () => {
      live = false; play.classList.remove('on'); play.setAttribute('aria-label', 'Play the sample call again'); replies.innerHTML = ''; cancelAnimationFrame(raf); bar.style.width = '0';
      status.textContent = 'Call ended';
      const L = ['New booking request from your AI receptionist', 'Caller: (678) 555-0142'];
      if (seen.has('r3a')) L.push('Wants: 60 min deep tissue + Vichy shower ($140)', 'When: today around 3:00 PM', 'Reply YES to confirm with the caller.');
      else if (seen.has('r3b')) L.push('Wants: 60 min deep tissue ($80)', 'When: today around 3:00 PM', 'Reply YES to confirm with the caller.');
      else L.push('Asked about: ' + ([seen.has('rp') && 'prices', seen.has('rv') && 'Vichy shower', seen.has('rh') && 'location and hours'].filter(Boolean).join(', ') || 'general info'), 'Did not book yet. Call back?');
      tBody.textContent = L.join('\n'); ticket.hidden = false;
    };
    const say = key => {
      if (!live) return;
      seen.add(key); add('ai', 'Receptionist', T[key]); replies.innerHTML = '';
      const next = () => {
        if (!live) return; bar.style.width = '100%';
        if (!FLOW[key].length) { setTimeout(end, 500); return; }
        FLOW[key].forEach(([label, to]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = () => { add('you', 'Caller', label); replies.innerHTML = ''; setTimeout(() => say(to), 400); }; replies.append(b); });
      };
      audio = new Audio(`assets/voice/${key}.mp3`); audio.onended = next; audio.onerror = next; audio.play().catch(next);
    };
    play.addEventListener('click', () => {
      if (live) { if (audio) audio.pause(); end(); return; }
      seen = new Set(); live = true; turns.innerHTML = ''; replies.innerHTML = ''; ticket.hidden = true;
      play.classList.add('on'); play.setAttribute('aria-label', 'Hang up'); status.textContent = 'On the call · AI receptionist';
      raf = requestAnimationFrame(tick); say('r0');
    });
  }

})();
