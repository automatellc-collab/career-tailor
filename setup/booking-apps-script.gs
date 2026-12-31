/**
 * Soothing Hands: website booking requests.
 *   Same-day request  -> today's day tab of the appointment sheet (e.g. "12 30 Wed"), in the chosen therapist's
 *                        App column (or the first free one), highlighted orange with the details in a note.
 *   Later date        -> a yellow "REQUEST" event on Google Calendar. Every hour, today's calendar requests are
 *                        copied into today's tab once it exists.
 *   Open times        -> the website asks which start times still fit (doGet ?action=times) and only offers those.
 *   Every request is logged in a "Website requests" tab and emailed.
 *   Confirming       -> tick "Confirmed" in the Website requests tab: the orange cells go back to normal
 *                        ("WEB ✓ name") and the calendar event turns green ("BOOKED").
 *   Every night      -> the next day's tab is made from the right template, if staff haven't made it yet.
 *   Every morning    -> one email: who is working, today's bookings per therapist, web requests to confirm.
 * Only the App column is written. Price, Employee Share, Tip and Cash columns are never touched, so totals
 * only change when the front desk confirms the booking and fills in the price as usual.
 *
 * Setup (once, about 10 minutes), in the Google account that owns the appointment sheet:
 *   1. Open the appointment sheet. Extensions > Apps Script. Paste this whole file and Save.
 *   2. Check SETTINGS below (alert email, calendar, opening hours, therapist names, template tab names).
 * Days off: type OFF in a therapist's App column. In the 10:00 row = off all day; in a later row = leaving
 * at that time. Works in today's tab and in any future day's tab that has already been made.
 *   2b. Project Settings (gear icon) > Time zone: (GMT-05:00) Eastern Time, so the nightly and morning jobs run on time.
 *   3. Choose "setup" in the toolbar and press Run. Allow the permissions (Advanced > Go to... if Google
 *      warns that the app is unverified: it is your own script).
 *   4. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Deploy.
 *   5. Send the Web app URL (ends in /exec) to Auto-Mate Labs; it goes into the website.
 * After editing later: Save, then Deploy > Manage deployments > pencil (Edit) > Version: New version > Deploy.
 * The URL stays the same.
 */

const SETTINGS = {
  ALERT_EMAIL: '',               // who gets an email for each request. Blank = this Google account.
  CALENDAR_ID: 'primary',        // 'primary' or a calendar ID (Calendar settings > Integrate calendar)
  TIME_ZONE: 'America/New_York',
  OPEN_MIN: 10 * 60,             // 10:00 AM
  CLOSE_MIN: 21 * 60 + 30,       // 9:30 PM (a session must end by closing)
  // One name per App column in the day tabs, left to right. The website shows these numbers as
  // "Therapist 1..4"; rename here and on the website when the real names are known.
  THERAPISTS: ['Therapist 1', 'Therapist 2', 'Therapist 3', 'Therapist 4'],
  DAYS_AHEAD: 30,
  // Day tabs are named like "12 30 Wed". If today's tab doesn't exist yet:
  AUTO_CREATE_DAY_TAB: false,    // true = copy the right template and name it; false = wait for the front desk
  TEMPLATES: { Mon: 'Mon.Thur.Temp', Thu: 'Mon.Thur.Temp', Tue: 'Tue.Wed temp', Wed: 'Tue.Wed temp',
               Fri: 'Fri.Sat.Sun.temp', Sat: 'Fri.Sat.Sun.temp', Sun: 'Fri.Sat.Sun.temp' },
  MAKE_TABS_AHEAD: 1,            // every night, make the next N days' tabs from the templates (0 = never; 7 = a week ahead)
  NIGHTLY_HOUR: 22,              // nightly job runs between 10 and 11 PM
  MORNING_EMAIL_HOUR: 8,         // morning email arrives between 8 and 9 AM (0 = no morning email)
  MARK_FOLLOWING_SLOTS: true,    // also mark the later half-hours of a long session, so they aren't double-booked
  REQUEST_COLOR: '#FFD8A8'       // orange highlight for website requests
};

const LOG_TAB = 'Website requests';
const LOG_HEAD = ['Received', 'Date', 'Time', 'Ends', 'Name', 'Phone', 'Service', 'Minutes', 'Price', 'Note', 'Placed in', 'Calendar event', 'Therapist', 'Confirmed', 'Confirmed when'];

/* ================= web endpoint ================= */
function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return out_({ ok: true, where: 'ignored' });            // honeypot
    const r = validate_(d);
    if (r.error) return out_({ ok: false, error: r.error });
    if (!rateOk_(r.phone)) return out_({ ok: false, error: 'Too many requests from this number. Please call the spa.' });

    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      const st = dayState_(r.date);
      if (!fits_(st, r.startMin, r.minutes, r.therapist, r.people)) return out_({ ok: false, error: 'full', message: fullMsg_(r) });
      let where, placed = null, evId = '';
      if (r.isToday && st.g) {
        placed = placeInDayTab_(r);
        if (placed === 'full') return out_({ ok: false, error: 'full', message: fullMsg_(r) });
        where = 'sheet';
      } else {
        evId = addToCalendar_(r); where = 'calendar';     // a same-day request with no tab yet waits here for the hourly copy
      }
      log_(r, placed ? placed.tab + ' ' + placed.cell : (r.isToday ? 'Calendar (today\'s tab not found yet)' : 'Calendar'), evId);
      CacheService.getScriptCache().remove('t' + r.date);
      alert_(r, where, placed);
      return out_({ ok: true, where: where });
    } finally { lock.releaseLock(); }
  } catch (err) {
    console.error(err);
    return out_({ ok: false, error: 'Something went wrong. Please call the spa.' });
  }
}

/** GET ?action=times&date=YYYY-MM-DD&minutes=60&therapist=0&people=1 -> start times that are still open.
 *  Returns times only: no names, phone numbers or bookings. */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action !== 'times') return out_({ ok: true, service: 'Soothing Hands booking requests' });
  try {
    const date = String(p.date || ''), minutes = Number(p.minutes), therapist = Number(p.therapist || 0), people = Number(p.people) === 2 ? 2 : 1;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || ![30, 60, 90, 120, 150, 180].includes(minutes) ||
        !(therapist >= 0 && therapist <= SETTINGS.THERAPISTS.length)) return out_({ ok: false, error: 'bad request' });
    const today = ymd_(new Date());
    if (date < today || (at_(date, 0).getTime() - Date.now()) / 86400000 > SETTINGS.DAYS_AHEAD) return out_({ ok: true, date, times: [] });
    const c = CacheService.getScriptCache(), key = 't' + date, sub = [minutes, therapist, people].join('_');
    const hit = JSON.parse(c.get(key) || '{}');
    if (hit[sub]) return out_({ ok: true, date, times: hit[sub], cached: true });
    const st = dayState_(date), times = [];
    for (let m = SETTINGS.OPEN_MIN; m + minutes <= SETTINGS.CLOSE_MIN; m += 30) {
      if (at_(date, m).getTime() < Date.now() + 15 * 60000) continue;
      if (fits_(st, m, minutes, therapist, people)) times.push(hm_(m));
    }
    hit[sub] = times; c.put(key, JSON.stringify(hit), 60);
    return out_({ ok: true, date, times });
  } catch (err) {
    console.error(err);
    return out_({ ok: false, error: 'unavailable' });
  }
}

/* ================= checks ================= */
function validate_(d) {
  const name = String(d.name || '').trim().slice(0, 60);
  const phone = String(d.phone || '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
  if (name.length < 2) return { error: 'Please add your name.' };
  if (phone.length !== 10) return { error: 'Please add a 10-digit phone number.' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date || '') || !/^\d{1,2}:\d{2}$/.test(d.time || '')) return { error: 'Please pick a day and time.' };
  const minutes = Number(d.minutes);
  if (![30, 60, 90, 120, 150, 180].includes(minutes)) return { error: 'Please pick a session length.' };
  const people = Number(d.people) === 2 ? 2 : 1;
  let therapist = Number(d.therapist || 0);
  if (!(therapist >= 0 && therapist <= SETTINGS.THERAPISTS.length) || therapist % 1) return { error: 'Please pick a therapist.' };
  if (people === 2) therapist = 0;
  const [hh, mm] = d.time.split(':').map(Number), startMin = hh * 60 + mm;
  if (startMin % 30) return { error: 'Please pick a time on the half hour.' };
  if (startMin < SETTINGS.OPEN_MIN || startMin + minutes > SETTINGS.CLOSE_MIN) return { error: 'That time is outside opening hours.' };
  const today = ymd_(new Date());
  const start = at_(d.date, startMin), end = new Date(start.getTime() + minutes * 60000);
  if (d.date < today) return { error: 'That day has passed.' };
  if (start.getTime() < Date.now() + 15 * 60000) return { error: 'That time has passed or is too soon. Please call the spa.' };
  if ((start.getTime() - Date.now()) / 86400000 > SETTINGS.DAYS_AHEAD) return { error: 'Please pick a date within ' + SETTINGS.DAYS_AHEAD + ' days.' };
  return { name, phone, start, end, startMin, minutes, people, therapist, date: d.date, isToday: d.date === today,
    service: String(d.service || '').slice(0, 160), price: String(d.price || '').slice(0, 20), note: String(d.note || '').slice(0, 300) };
}
function rateOk_(phone) {
  const c = CacheService.getScriptCache();
  const k = 'p' + phone, n = Number(c.get(k) || 0); if (n >= 3) return false; c.put(k, String(n + 1), 3600);
  const g = Number(c.get('all') || 0); if (g >= 40) return false; c.put('all', String(g + 1), 3600);
  return true;
}
function therName_(t) { return t ? SETTINGS.THERAPISTS[t - 1] : 'Any therapist'; }
function fullMsg_(r) {
  return r.therapist ? therName_(r.therapist) + ' isn\'t available then. Please pick another time, or any therapist.'
    : 'That time looks fully booked. Please pick another time or call.';
}

/* ================= availability ================= */
/** What is booked on a day: today's tab (if it exists) and calendar events. */
function dayState_(ymd) {
  const today = ymd === ymd_(new Date());
  const sh = dayTab_(ymd, false), tabGrid = sh ? grid_(sh) : null;
  const g = tabGrid;                                   // bookings and OFF typed in the day's tab
  const off = tabGrid ? tabGrid.off : {};
  const evs = cal_().getEvents(at_(ymd, 0), at_(ymd, 24 * 60 - 1))
    .filter(ev => !/cancel/i.test(ev.getTitle()) && !ev.isAllDayEvent())
    // with a tab, only website requests not yet copied into it count (staff keep today in the sheet)
    // today: staff keep the day in the tab, so only website requests not yet copied into it count.
    // future day with a tab: count the tab AND every calendar event (safer to hide a time than double-book).
    .filter(ev => !g || (today ? ev.getTag('sh-website') && !ev.getTag('sh-placed') : !ev.getTag('sh-placed')))
    .map(ev => ({ s: ev.getStartTime().getTime(), e: ev.getEndTime().getTime(),
                  t: Number(ev.getTag('sh-ther') || 0), p: Number(ev.getTag('sh-people') || 1) }));
  return { ymd, g, evs, off };
}
/** Therapist numbers (1..n) whose App column is empty for the whole session; null if the time rows aren't found. */
function freeCols_(g, startMin, minutes) {
  if (g.rows[startMin] == null) return null;
  const rows = [];
  for (let m = startMin; m < startMin + minutes; m += 30) if (g.rows[m] != null) rows.push(g.rows[m]);
  return freeOn_(g, rows, startMin, minutes);
}
function freeOn_(g, rows, startMin, minutes) {
  return g.appCols.map((c, i) => i + 1).filter(k => !offFor_(g.off, k, startMin, minutes) &&
    rows.every(row => String(g.v[row][g.appCols[k - 1]]).trim() === ''));
}
/** "OFF" typed in a therapist's App column = not working from that time to closing (first row = all day). */
function offFor_(off, k, startMin, minutes) { return off[k] != null && startMin + minutes > off[k]; }
function fits_(st, startMin, minutes, ther, people) {
  const s = at_(st.ymd, startMin).getTime(), e = s + minutes * 60000;
  const spec = {}; let generic = 0, total = 0;
  st.evs.filter(x => x.s < e && x.e > s).forEach(x => { total += x.p; if (x.t) spec[x.t] = (spec[x.t] || 0) + 1; else generic += x.p; });
  if (st.g) {
    const free = freeCols_(st.g, startMin, minutes);
    if (!free) return false;
    const avail = free.filter(t => !spec[t]);
    if (ther && !avail.includes(ther)) return false;
    return avail.length - generic >= people;
  }
  if (ther && (spec[ther] || offFor_(st.off, ther, startMin, minutes))) return false;
  let working = SETTINGS.THERAPISTS.length;
  for (let k = 1; k <= SETTINGS.THERAPISTS.length; k++) if (offFor_(st.off, k, startMin, minutes)) working--;
  return total + people <= working;
}

/* ================= today's day tab ================= */
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
function dayTab_(ymd, create) {
  const [y, m, d] = ymd.split('-').map(Number);
  const re = new RegExp('^\\s*0?' + m + '[\\s/._-]+0?' + d + '(?!\\d)');
  const ss = SpreadsheetApp.getActive();
  const hit = ss.getSheets().find(s => re.test(s.getName()));
  if (hit || !create || !SETTINGS.AUTO_CREATE_DAY_TAB) return hit || null;
  return makeDayTab_(ymd);
}
/** Copies the right template for that weekday, names it like "1 4 Mon" and puts it after the day before. */
function makeDayTab_(ymd) {
  const have = dayTab_(ymd, false); if (have) return have;
  const [y, m, d] = ymd.split('-').map(Number), ss = SpreadsheetApp.getActive();
  const dow = DOW[new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay()];
  const tpl = ss.getSheetByName(SETTINGS.TEMPLATES[dow]); if (!tpl) return null;
  const copy = tpl.copyTo(ss); copy.setName(m + ' ' + d + ' ' + dow);
  const prev = dayTab_(ymd_(new Date(at_(ymd, 12 * 60).getTime() - 86400000)), false);
  if (prev) { ss.setActiveSheet(copy); ss.moveActiveSheet(prev.getIndex() + 1); }
  return copy;
}
/** Runs every night: makes the next days' tabs if they don't exist yet. */
function nightly() {
  const made = [];
  for (let i = 1; i <= SETTINGS.MAKE_TABS_AHEAD; i++) {
    const ymd = ymd_(new Date(Date.now() + i * 86400000));
    if (!dayTab_(ymd, false)) { const t = makeDayTab_(ymd); if (t) made.push(t.getName()); }
  }
  return made;
}
/** Finds the time rows (column A or B) and every "App" column in the tab. */
function grid_(sh) {
  const R = Math.min(sh.getLastRow(), 80), C = Math.min(sh.getLastColumn(), 80);
  if (R < 2 || C < 2) return null;
  const v = sh.getRange(1, 1, R, C).getDisplayValues();
  let headRow = -1, appCols = [];
  for (let r = 0; r < Math.min(R, 5) && headRow < 0; r++) {
    const cols = []; v[r].forEach((x, c) => { if (String(x).trim().toLowerCase() === 'app') cols.push(c); });
    if (cols.length) { headRow = r; appCols = cols; }
  }
  if (!appCols.length) return null;
  const rows = {};
  for (let r = headRow + 1; r < R; r++) for (let c = 0; c < 2; c++) {
    const m = String(v[r][c]).trim().match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*([AaPp][Mm])?$/);
    if (!m) continue;
    let h = Number(m[1]) % 12;
    if (m[3]) h += /p/i.test(m[3]) ? 12 : 0; else if (Number(m[1]) < 10 || Number(m[1]) === 12) h += 12;
    const min = h * 60 + Number(m[2]);
    if (rows[min] == null) rows[min] = r;
    break;
  }
  const off = {};
  Object.keys(rows).map(Number).sort((a, b) => a - b).forEach(min => appCols.forEach((col, i) => {
    if (off[i + 1] == null && /^\s*off\b/i.test(String(v[rows[min]][col]))) off[i + 1] = min;
  }));
  return { v, appCols, rows, off };
}
function placeInDayTab_(r, evId) {
  const sh = dayTab_(r.date, true); if (!sh) return null;
  const g = grid_(sh); if (!g) return null;
  const startRow = g.rows[r.startMin]; if (startRow == null) return null;
  const span = [];
  for (let m = r.startMin; m < r.startMin + r.minutes; m += 30) { const row = g.rows[m]; if (row != null) span.push(row); }
  const free = freeOn_(g, span, r.startMin, r.minutes);
  const chosen = r.therapist ? (free.includes(r.therapist) ? [r.therapist] : []) : free.slice(0, r.people || 1);
  if (chosen.length < (r.people || 1)) return 'full';
  const when = Utilities.formatDate(r.start, SETTINGS.TIME_ZONE, 'h:mm a'), cells = [];
  chosen.forEach((k, i) => {
    const col = g.appCols[k - 1];
    const first = sh.getRange(startRow + 1, col + 1);
    first.setValue((r.confirmed ? 'WEB ✓ ' : 'WEB REQUEST ') + r.name + ' ' + fmtPhone_(r.phone) + (r.people === 2 ? ' (couple, ' + (i + 1) + ' of 2)' : ''));
    first.setBackground(r.confirmed ? null : SETTINGS.REQUEST_COLOR);
    first.setNote([r.confirmed ? 'Website request, confirmed.' : 'Website request, NOT confirmed. Text the client to confirm.', 'When: ' + when + ' (' + r.minutes + ' min)',
      'Name: ' + r.name, 'Phone: ' + fmtPhone_(r.phone), 'Service: ' + r.service, 'Menu price: ' + r.price,
      'Therapist: ' + (r.therapist ? therName_(r.therapist) + ' (asked for)' : 'any'),
      r.note ? 'Note: ' + r.note : '', evId ? 'Calendar event: ' + evId : ''].filter(Boolean).join('\n'));
    if (SETTINGS.MARK_FOLLOWING_SLOTS) span.slice(1).forEach(row => {
      const c = sh.getRange(row + 1, col + 1); c.setValue('↳ ' + r.name); c.setBackground(r.confirmed ? null : SETTINGS.REQUEST_COLOR);
    });
    cells.push(colName_(col + 1) + (startRow + 1));
  });
  return { tab: sh.getName(), cell: cells.join(' + ') };
}

/* ================= calendar ================= */
function addToCalendar_(r) {
  const desc = ['Website booking request, not confirmed yet. Text the client to confirm.',
    'Name: ' + r.name, 'Phone: ' + fmtPhone_(r.phone), 'Service: ' + r.service, 'Menu price: ' + r.price,
    'Minutes: ' + r.minutes, 'People: ' + r.people, 'Therapist: ' + therName_(r.therapist), r.note ? 'Note: ' + r.note : ''].filter(Boolean).join('\n');
  const ev = cal_().createEvent('REQUEST: ' + r.name + ' · ' + r.service + (r.therapist ? ' · ' + therName_(r.therapist) : ''), r.start, r.end, { description: desc });
  ev.setColor(CalendarApp.EventColor.YELLOW);
  ev.setTag('sh-website', '1');
  ev.setTag('sh-ther', String(r.therapist || 0));
  ev.setTag('sh-people', String(r.people || 1));
  return ev.getId();
}
/** Runs every hour: today's website requests on the calendar go into today's day tab, once. */
function placeTodayFromCalendar() {
  const today = ymd_(new Date()), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const evs = cal_().getEvents(at_(today, 0), at_(today, 24 * 60 - 1)).filter(ev => ev.getTag('sh-website') && !ev.getTag('sh-placed'));
    evs.forEach(ev => {
      if (/cancel/i.test(ev.getTitle())) return;
      const d = ev.getDescription(), get = k => ((d.match(new RegExp('^' + k + ': (.*)$', 'm')) || [])[1] || '');
      const start = ev.getStartTime(), startMin = Number(Utilities.formatDate(start, SETTINGS.TIME_ZONE, 'H')) * 60 + Number(Utilities.formatDate(start, SETTINGS.TIME_ZONE, 'm'));
      const r = { date: today, start, startMin, minutes: Math.round((ev.getEndTime() - start) / 60000), name: get('Name'),
        phone: get('Phone').replace(/\D/g, ''), service: get('Service'), price: get('Menu price'), note: get('Note'),
        therapist: Number(ev.getTag('sh-ther') || 0), people: Number(ev.getTag('sh-people') || 1), confirmed: !!ev.getTag('sh-confirmed') };
      let placed = placeInDayTab_(r, ev.getId()), moved = false;
      if (placed === 'full' && r.therapist) { const asked = r.therapist; r.therapist = 0; r.note = (r.note ? r.note + ' · ' : '') + 'asked for ' + therName_(asked); placed = placeInDayTab_(r, ev.getId()); moved = placed && placed !== 'full'; }
      if (placed && placed !== 'full') {
        ev.setTag('sh-placed', placed.tab + ' ' + placed.cell); markLog_(ev.getId(), placed.tab + ' ' + placed.cell);
        if (moved) MailApp.sendEmail(alertTo_(), 'Therapist was busy, request placed elsewhere: ' + r.name, r.name + ' (' + fmtPhone_(r.phone) + ') asked for a therapist who already has a booking at ' +
          Utilities.formatDate(start, SETTINGS.TIME_ZONE, 'h:mm a') + '. Placed in ' + placed.cell + ' instead. Please check with the client.');
      } else if (placed === 'full' && !ev.getTag('sh-full-warned')) {
        ev.setTag('sh-full-warned', '1');
        MailApp.sendEmail(alertTo_(), 'No free column for a calendar request: ' + r.name, 'Today\'s tab has no free App column at ' +
          Utilities.formatDate(start, SETTINGS.TIME_ZONE, 'h:mm a') + ' for ' + r.name + ' (' + fmtPhone_(r.phone) + '). Please place it by hand.');
      }
    });
  } finally { lock.releaseLock(); }
}

/* ================= log + email ================= */
function log_(r, placedIn, evId) {
  tab_(LOG_TAB, LOG_HEAD).appendRow([new Date(), r.date, Utilities.formatDate(r.start, SETTINGS.TIME_ZONE, 'h:mm a'),
    Utilities.formatDate(r.end, SETTINGS.TIME_ZONE, 'h:mm a'), r.name, fmtPhone_(r.phone), r.service, r.minutes, r.price, r.note, placedIn, evId || '',
    r.people === 2 ? 'Two therapists' : therName_(r.therapist), false, '']);
}
function markLog_(evId, placedIn) {
  const sh = tab_(LOG_TAB, LOG_HEAD), n = sh.getLastRow() - 1; if (n < 1) return;
  const vals = sh.getRange(2, 1, n, 12).getValues();
  vals.forEach((row, i) => { if (row[11] === evId) sh.getRange(i + 2, 11).setValue('Calendar, then ' + placedIn); });
}
function alertTo_() { return SETTINGS.ALERT_EMAIL || Session.getEffectiveUser().getEmail(); }
function alert_(r, where, placed) {
  const to = alertTo_(); if (!to) return;
  const when = Utilities.formatDate(r.start, SETTINGS.TIME_ZONE, "EEE MMM d 'at' h:mm a");
  const spot = placed ? 'added to today\'s tab "' + placed.tab + '", cell ' + placed.cell
    : r.isToday ? 'today\'s tab was not found, so it is on the calendar in yellow and will be copied into the tab once it exists'
    : 'added to the calendar in yellow';
  MailApp.sendEmail(to, (r.isToday ? 'TODAY ' : '') + 'Booking request: ' + r.name + ', ' + when,
    'New website booking request (' + spot + ').\n\nWhen: ' + when + ' (' + r.minutes + ' min)\nName: ' + r.name +
    '\nPhone: ' + fmtPhone_(r.phone) + '\nService: ' + r.service + '\nMenu price: ' + r.price +
    '\nTherapist: ' + (r.people === 2 ? 'two therapists (couple)' : therName_(r.therapist)) + (r.note ? '\nNote: ' + r.note : '') +
    '\n\nNot confirmed yet. Text the client to confirm.');
}

/* ================= confirming ================= */
/** Installed by setup(): ticking "Confirmed" in the Website requests tab marks the booking as confirmed. */
function onConfirmEdit(e) {
  const rg = e && e.range; if (!rg) return;
  const sh = rg.getSheet(); if (sh.getName() !== LOG_TAB) return;
  const col = LOG_HEAD.indexOf('Confirmed') + 1;
  if (rg.getColumn() > col || rg.getColumn() + rg.getNumColumns() - 1 < col) return;
  const who = (e.user && e.user.getEmail && e.user.getEmail()) || '';
  for (let r = Math.max(2, rg.getRow()); r < rg.getRow() + rg.getNumRows(); r++) {
    const v = sh.getRange(r, 1, 1, LOG_HEAD.length).getValues()[0];
    if (v[col - 1] === true && !v[col]) confirmRow_(sh, r, v, who);
  }
}
function confirmRow_(log, r, v, who) {
  const name = String(v[4]), minutes = Number(v[7]) || 30, placed = String(v[10]), evId = String(v[11] || '');
  const stamp = Utilities.formatDate(new Date(), SETTINGS.TIME_ZONE, 'MMM d, h:mm a') + (who ? ' by ' + who : '');
  if (evId) {
    try {
      const ev = cal_().getEventById(evId);
      if (ev) { ev.setTitle(String(ev.getTitle()).replace(/^REQUEST:/, 'BOOKED:')); ev.setColor(CalendarApp.EventColor.GREEN); ev.setTag('sh-confirmed', '1'); }
    } catch (err) { console.error(err); }
  }
  const m = placed.replace(/^Calendar, then /, '').match(/^(.*?)\s+([A-Z]{1,3}\d+(?:\s\+\s[A-Z]{1,3}\d+)*)$/);
  const tab = m && SpreadsheetApp.getActive().getSheetByName(m[1]);
  if (tab) m[2].split(' + ').forEach(a1 => {
    const [, letters, row] = a1.match(/^([A-Z]+)(\d+)$/), c = colNum_(letters), r0 = Number(row);
    const first = tab.getRange(r0, c), text = String(first.getValues()[0][0]);
    if (!/^WEB REQUEST /.test(text)) return;                     // staff already changed the cell: leave it alone
    first.setValue(text.replace(/^WEB REQUEST /, 'WEB ✓ ')); first.setBackground(null);
    first.setNote(String(first.getNote() || '').replace(/^Website request, NOT confirmed\. Text the client to confirm\./, 'Website request, confirmed ' + stamp + '.'));
    for (let i = 1; i < minutes / 30; i++) {
      const c2 = tab.getRange(r0 + i, c);
      if (String(c2.getValues()[0][0]) === '↳ ' + name) c2.setBackground(null);
    }
  });
  log.getRange(r, LOG_HEAD.indexOf('Confirmed when') + 1).setValue(stamp);
}

/* ================= morning email ================= */
function morningEmail() {
  const now = new Date(), today = ymd_(now), sh = dayTab_(today, false), g = sh ? grid_(sh) : null, L = [];
  const dayT = Utilities.formatDate(now, SETTINGS.TIME_ZONE, 'EEEE, MMMM d');
  if (!g) L.push(sh ? 'Today\'s tab "' + sh.getName() + '" exists, but its App columns or times could not be read.'
    : 'Today\'s tab has not been made yet. Website requests for today wait on the calendar until it is.');
  else {
    L.push('Tab: ' + sh.getName(), '');
    const mins = Object.keys(g.rows).map(Number).sort((a, b) => a - b);
    g.appCols.forEach((col, i) => {
      const k = i + 1, off = g.off[k];
      if (off != null && off <= SETTINGS.OPEN_MIN) { L.push(therName_(k) + ': OFF today', ''); return; }
      const items = mins.filter(m => off == null || m < off).map(m => [m, String(g.v[g.rows[m]][col]).trim()])
        .filter(([, t]) => t && !/^↳/.test(t) && !/^off\b/i.test(t));
      L.push(therName_(k) + (off != null ? ' (leaves at ' + clock_(off) + ')' : '') + ': ' + (items.length ? items.length + ' booked' : 'nothing booked yet'));
      items.forEach(([m, t]) => L.push('   ' + clock_(m) + '   ' + t));
      L.push('');
    });
  }
  const log = tab_(LOG_TAB, LOG_HEAD), n = log.getLastRow() - 1, ci = LOG_HEAD.indexOf('Confirmed');
  const end = ymd_(new Date(now.getTime() + 7 * 86400000));
  const rg = n > 0 ? log.getRange(2, 1, n, LOG_HEAD.length) : null, vals = rg ? rg.getValues() : [], shown = rg ? rg.getDisplayValues() : [];
  const open = vals.map((r, i) => ({ r, t: shown[i][2], d: isDate_(r[1]) ? ymd_(r[1]) : String(r[1]) }))
    .filter(x => x.d >= today && x.d <= end && x.r[ci] !== true && !/cancel/i.test(String(x.r[10])))
    .sort((a, b) => a.d === b.d ? toMin_(a.t) - toMin_(b.t) : a.d < b.d ? -1 : 1);
  L.push(open.length ? 'Website requests still to confirm (next 7 days): ' + open.length : 'No website requests waiting to be confirmed.');
  open.forEach(({ r, d, t }) => L.push('   ' + (d === today ? 'TODAY' : Utilities.formatDate(at_(d, 12 * 60), SETTINGS.TIME_ZONE, 'EEE MMM d')) + ' ' +
    t + '   ' + r[4] + ', ' + r[5] + ', ' + r[6] + (r[12] && !/^Any/.test(r[12]) ? ' (' + r[12] + ')' : '')));
  if (open.length) L.push('', 'Text each client, then tick "Confirmed" in the Website requests tab.');
  MailApp.sendEmail(alertTo_(), 'Today at Soothing Hands, ' + dayT + (open.length ? ': ' + open.length + ' web request' + (open.length > 1 ? 's' : '') + ' to confirm' : ''), L.join('\n'));
  return L.join('\n');
}

/* ================= run once ================= */
function setup() {
  tab_(LOG_TAB, LOG_HEAD); cal_();
  const log = SpreadsheetApp.getActive().getSheetByName(LOG_TAB);
  if (log.getLastColumn() < LOG_HEAD.length) log.getRange(1, 1, 1, LOG_HEAD.length).setValues([LOG_HEAD]).setFontWeight('bold');
  log.getRange(2, LOG_HEAD.indexOf('Confirmed') + 1, Math.max(log.getMaxRows() - 1, 1), 1)
    .setDataValidation(SpreadsheetApp.newDataValidation().requireCheckbox().build());
  const mine = ['placeTodayFromCalendar', 'nightly', 'morningEmail', 'onConfirmEdit'];
  ScriptApp.getProjectTriggers().filter(t => mine.includes(t.getHandlerFunction())).forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('placeTodayFromCalendar').timeBased().everyHours(1).create();
  if (SETTINGS.MAKE_TABS_AHEAD > 0) ScriptApp.newTrigger('nightly').timeBased().everyDays(1).atHour(SETTINGS.NIGHTLY_HOUR).create();
  if (SETTINGS.MORNING_EMAIL_HOUR) ScriptApp.newTrigger('morningEmail').timeBased().everyDays(1).atHour(SETTINGS.MORNING_EMAIL_HOUR).create();
  ScriptApp.newTrigger('onConfirmEdit').forSpreadsheet(SpreadsheetApp.getActive()).onEdit().create();
  MailApp.getRemainingDailyQuota();
}

/* ================= helpers ================= */
function ymd_(d) { return Utilities.formatDate(d, SETTINGS.TIME_ZONE, 'yyyy-MM-dd'); }
function hm_(m) { return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); }
function at_(ymd, minutes) {        // wall-clock time in the spa's time zone -> Date
  const [y, m, d] = ymd.split('-').map(Number);
  const guess = new Date(Date.UTC(y, m - 1, d, Math.floor(minutes / 60), minutes % 60));
  const z = Utilities.formatDate(guess, SETTINGS.TIME_ZONE, 'Z'), sign = z[0] === '-' ? -1 : 1;
  return new Date(guess.getTime() - sign * (Number(z.slice(1, 3)) * 60 + Number(z.slice(3, 5))) * 60000);
}
function tab_(name, head) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); sh.getRange(1, 1, 1, head.length).setFontWeight('bold'); }
  return sh;
}
function cal_() {
  const c = SETTINGS.CALENDAR_ID === 'primary' ? CalendarApp.getDefaultCalendar() : CalendarApp.getCalendarById(SETTINGS.CALENDAR_ID);
  if (!c) throw new Error('Calendar not found: ' + SETTINGS.CALENDAR_ID);
  return c;
}
function colNum_(letters) { return letters.split('').reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0); }
function clock_(m) { const h = Math.floor(m / 60); return ((h + 11) % 12 + 1) + ':' + String(m % 60).padStart(2, '0') + (h < 12 ? ' AM' : ' PM'); }
function isDate_(v) { return Object.prototype.toString.call(v) === '[object Date]'; }
function toMin_(t) { const m = String(t).match(/(\d{1,2}):(\d{2})(?::\d{2})?\s*([AaPp])?/); if (!m) return 0; let h = Number(m[1]) % 12; if (m[3] ? /p/i.test(m[3]) : Number(m[1]) >= 12) h += 12; return h * 60 + Number(m[2]); }
function colName_(n) { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
function fmtPhone_(p) { p = String(p).replace(/\D/g, ''); return p.length === 10 ? '(' + p.slice(0, 3) + ') ' + p.slice(3, 6) + '-' + p.slice(6) : p; }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
