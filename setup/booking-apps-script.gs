/**
 * Soothing Hands: website booking requests -> Google Sheets (same day) or Google Calendar (future).
 *
 * Where this runs: in the SPA's own Google account, as an Apps Script attached to their booking Sheet.
 * Setup (about 10 minutes, once):
 *   1. In the spa's Google account, create a Google Sheet named "Soothing Hands bookings".
 *   2. Extensions > Apps Script. Delete what is there, paste this whole file, and Save.
 *   3. Fill in the SETTINGS block below (email for alerts, which calendar).
 *   4. Run "setup" once from the toolbar and allow the permissions Google asks for.
 *   5. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone. Deploy.
 *   6. Copy the Web app URL (ends in /exec) and send it to Auto-Mate Labs. It goes into the website.
 * To change settings later: edit, Save, then Deploy > Manage deployments > edit > Version: New version.
 */

const SETTINGS = {
  ALERT_EMAIL: '',             // where new-request alerts go, e.g. the front desk Gmail. Blank = the account owner.
  CALENDAR_ID: 'primary',      // 'primary' = this account's main calendar, or a calendar's ID from its settings.
  TIME_ZONE: 'America/New_York',
  OPEN_MIN: 10 * 60,           // 10:00 AM  (confirm with the owner)
  CLOSE_MIN: 21 * 60 + 30,     // 9:30 PM   (last session must END by closing)
  MAX_AT_ONCE: 4,              // how many sessions can overlap (rooms/therapists). Requests past this are refused.
  DAYS_AHEAD: 30,              // furthest date the website may request
  MORNING_COPY_HOUR: 8         // each morning, today's calendar requests are copied into the Sheet
};

const SAME_DAY_TAB = 'Same-day';
const LOG_TAB = 'All requests';
const HEAD = ['Received', 'Date', 'Time', 'Ends', 'Name', 'Phone', 'Service', 'Minutes', 'Price', 'Note', 'Status', 'Source'];

/* ---------- web endpoint ---------- */
function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return out_({ ok: true, where: 'ignored' });             // honeypot: bots fill hidden fields
    const r = validate_(d);
    if (r.error) return out_({ ok: false, error: r.error });
    if (!rateOk_(r.phone)) return out_({ ok: false, error: 'Too many requests from this number. Please call the spa.' });

    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      if (busyCount_(r) >= SETTINGS.MAX_AT_ONCE) return out_({ ok: false, error: 'full', message: 'That time looks fully booked. Please pick another time or call.' });
      const where = r.isToday ? addToSheet_(r, 'Website') : addToCalendar_(r);
      log_(r, where);
      alert_(r, where);
      return out_({ ok: true, where: where });
    } finally { lock.releaseLock(); }
  } catch (err) {
    console.error(err);
    return out_({ ok: false, error: 'Something went wrong. Please call the spa.' });
  }
}
function doGet() { return out_({ ok: true, service: 'Soothing Hands booking requests' }); }

/* ---------- checks ---------- */
function validate_(d) {
  const tz = SETTINGS.TIME_ZONE;
  const name = String(d.name || '').trim().slice(0, 60);
  const phone = String(d.phone || '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
  if (name.length < 2) return { error: 'Please add your name.' };
  if (phone.length !== 10) return { error: 'Please add a 10-digit phone number.' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date || '') || !/^\d{1,2}:\d{2}$/.test(d.time || '')) return { error: 'Please pick a day and time.' };
  const minutes = Number(d.minutes);
  if (![30, 60, 90, 120, 150, 180].includes(minutes)) return { error: 'Please pick a session length.' };
  const [hh, mm] = d.time.split(':').map(Number), startMin = hh * 60 + mm;
  if (startMin < SETTINGS.OPEN_MIN || startMin + minutes > SETTINGS.CLOSE_MIN) return { error: 'That time is outside opening hours.' };

  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const start = at_(d.date, startMin), end = new Date(start.getTime() + minutes * 60000);
  if (d.date < today) return { error: 'That day has passed.' };
  if (start.getTime() < Date.now() + 15 * 60000) return { error: 'That time has passed or is too soon. Please call the spa.' };
  if ((start.getTime() - Date.now()) / 86400000 > SETTINGS.DAYS_AHEAD) return { error: 'Please pick a date within ' + SETTINGS.DAYS_AHEAD + ' days.' };

  return {
    name, phone, start, end, minutes, date: d.date, isToday: d.date === today,
    service: String(d.service || '').slice(0, 140), price: String(d.price || '').slice(0, 20),
    note: String(d.note || '').slice(0, 300)
  };
}
function at_(ymd, minutes) {           // a wall-clock time in the spa's time zone -> Date
  const [y, m, d] = ymd.split('-').map(Number);
  const guess = new Date(Date.UTC(y, m - 1, d, Math.floor(minutes / 60), minutes % 60));
  // 'Z' gives the zone offset at that moment, e.g. -0500; convert to minutes
  const z = Utilities.formatDate(guess, SETTINGS.TIME_ZONE, 'Z'), sign = z[0] === '-' ? -1 : 1;
  const offMin = sign * (Number(z.slice(1, 3)) * 60 + Number(z.slice(3, 5)));
  return new Date(guess.getTime() - offMin * 60000);
}
function rateOk_(phone) {
  const c = CacheService.getScriptCache();
  const k = 'p' + phone, n = Number(c.get(k) || 0); if (n >= 3) return false; c.put(k, String(n + 1), 3600);
  const g = Number(c.get('all') || 0); if (g >= 40) return false; c.put('all', String(g + 1), 3600);
  return true;
}
function busyCount_(r) {               // overlapping requests already on the calendar or the same-day sheet
  let n = 0;
  if (r.isToday) {
    const sh = tab_(SAME_DAY_TAB), rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, HEAD.length).getValues() : [];
    rows.forEach(v => {
      if (String(v[10]).toLowerCase().startsWith('cancel')) return;
      const s = toDate_(v[1], v[2]), e = toDate_(v[1], v[3]);
      if (s && e && s < r.end && e > r.start) n++;
    });
  } else {
    n = cal_().getEvents(r.start, r.end).filter(ev => !/cancel/i.test(ev.getTitle())).length;
  }
  return n;
}
function toDate_(dateCell, timeCell) {
  const ymd = dateCell instanceof Date ? Utilities.formatDate(dateCell, SETTINGS.TIME_ZONE, 'yyyy-MM-dd') : String(dateCell);
  const m = String(timeCell instanceof Date ? Utilities.formatDate(timeCell, SETTINGS.TIME_ZONE, 'h:mm a') : timeCell).match(/(\d{1,2}):(\d{2})\s*([AP]M)/i);
  if (!m || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return null;
  const h = Number(m[1]) % 12 + (m[3].toUpperCase() === 'PM' ? 12 : 0);
  return at_(ymd, h * 60 + Number(m[2]));
}

/* ---------- writing ---------- */
function addToSheet_(r, source) {
  const tz = SETTINGS.TIME_ZONE, sh = tab_(SAME_DAY_TAB);
  sh.appendRow([new Date(), r.date, Utilities.formatDate(r.start, tz, 'h:mm a'), Utilities.formatDate(r.end, tz, 'h:mm a'),
    r.name, fmtPhone_(r.phone), r.service, r.minutes, r.price, r.note, 'New: text to confirm', source]);
  sortSameDay_();
  return 'sheet';
}
function addToCalendar_(r) {
  const title = 'REQUEST: ' + r.name + ' · ' + r.service;
  const desc = ['Website booking request, not confirmed yet. Text the client to confirm.',
    'Name: ' + r.name, 'Phone: ' + fmtPhone_(r.phone), 'Service: ' + r.service, 'Menu price: ' + r.price,
    r.note ? 'Note: ' + r.note : ''].filter(Boolean).join('\n');
  const ev = cal_().createEvent(title, r.start, r.end, { description: desc });
  ev.setColor(CalendarApp.EventColor.YELLOW);
  ev.setTag('sh-website', '1');
  return 'calendar';
}
function log_(r, where) {
  tab_(LOG_TAB).appendRow([new Date(), r.date, Utilities.formatDate(r.start, SETTINGS.TIME_ZONE, 'h:mm a'),
    Utilities.formatDate(r.end, SETTINGS.TIME_ZONE, 'h:mm a'), r.name, fmtPhone_(r.phone), r.service, r.minutes, r.price, r.note,
    where === 'sheet' ? 'Same-day sheet' : 'Calendar', 'Website']);
}
function alert_(r, where) {
  const to = SETTINGS.ALERT_EMAIL || Session.getEffectiveUser().getEmail(); if (!to) return;
  const when = Utilities.formatDate(r.start, SETTINGS.TIME_ZONE, "EEE MMM d 'at' h:mm a");
  const subj = (r.isToday ? 'TODAY ' : '') + 'Booking request: ' + r.name + ', ' + when;
  const body = 'New website booking request (' + (where === 'sheet' ? 'added to the Same-day sheet' : 'added to the calendar in yellow') + ').\n\n' +
    'When: ' + when + ' (' + r.minutes + ' min)\nName: ' + r.name + '\nPhone: ' + fmtPhone_(r.phone) + '\nService: ' + r.service +
    '\nMenu price: ' + r.price + (r.note ? '\nNote: ' + r.note : '') + '\n\nText the client to confirm: sms:+1' + r.phone;
  MailApp.sendEmail(to, subj, body);
}

/* ---------- each morning: today's calendar requests join the Same-day sheet ---------- */
function copyTodayFromCalendar() {
  const tz = SETTINGS.TIME_ZONE, ymd = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const from = at_(ymd, 0), to = at_(ymd, 24 * 60 - 1), sh = tab_(SAME_DAY_TAB);
  const have = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, HEAD.length).getValues().map(v => v[11]) : [];
  cal_().getEvents(from, to).filter(ev => ev.getTag('sh-website')).forEach(ev => {
    const id = 'Calendar ' + ev.getId(); if (have.includes(id)) return;
    const d = ev.getDescription(), get = k => ((d.match(new RegExp(k + ': (.*)')) || [])[1] || '');
    sh.appendRow([new Date(), ymd, Utilities.formatDate(ev.getStartTime(), tz, 'h:mm a'), Utilities.formatDate(ev.getEndTime(), tz, 'h:mm a'),
      get('Name'), get('Phone'), get('Service'), (ev.getEndTime() - ev.getStartTime()) / 60000, get('Menu price'), get('Note'),
      /^REQUEST/.test(ev.getTitle()) ? 'From calendar: check it was confirmed' : 'From calendar', id]);
  });
  sortSameDay_();
}

/* ---------- run once ---------- */
function setup() {
  tab_(SAME_DAY_TAB); tab_(LOG_TAB); cal_();
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'copyTodayFromCalendar').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('copyTodayFromCalendar').timeBased().everyDays(1).atHour(SETTINGS.MORNING_COPY_HOUR).inTimezone(SETTINGS.TIME_ZONE).create();
  MailApp.getRemainingDailyQuota();
}

/* ---------- helpers ---------- */
function tab_(name) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(HEAD); sh.setFrozenRows(1); sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold'); }
  return sh;
}
function sortSameDay_() {
  const sh = tab_(SAME_DAY_TAB), n = sh.getLastRow() - 1; if (n < 2) return;
  const rng = sh.getRange(2, 1, n, HEAD.length), rows = rng.getValues();
  rows.sort((a, b) => (toDate_(a[1], a[2]) || 0) - (toDate_(b[1], b[2]) || 0));
  rng.setValues(rows);
}
function cal_() {
  const c = SETTINGS.CALENDAR_ID === 'primary' ? CalendarApp.getDefaultCalendar() : CalendarApp.getCalendarById(SETTINGS.CALENDAR_ID);
  if (!c) throw new Error('Calendar not found: ' + SETTINGS.CALENDAR_ID);
  return c;
}
function fmtPhone_(p) { return '(' + p.slice(0, 3) + ') ' + p.slice(3, 6) + '-' + p.slice(6); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
