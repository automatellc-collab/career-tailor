/* Hockaday Farms demo — ordering, freezer planner, mailbox chat, sunset scroll.
   ============ CONFIRM WITH OWNER ============
   Prices below came from Hockaday Farms' own posts (steak bundle May 2024, ground beef bundles March 2024,
   farm-stand sign summer 2025). Quarter/half are priced by hanging weight. Blake must confirm current
   prices, availability and whether the stand is open before this goes live. */
const FARM = {
  phone: "+16789825762",
  email: "hockadayfarms@yahoo.com",
  standOpen: false,              // honor-system stand runs in summer
  standNote: "Closed for the winter. Back when the summer produce comes in.",
};

const BEEF = [
  { id: "quarter", name: "Quarter beef", price: null, priceLabel: "By hanging weight", lbs: 100,
    blurb: "A quarter share of one animal: steaks, roasts and ground beef, USDA inspected and vacuum sealed.", max: 2 },
  { id: "half", name: "Half beef", price: null, priceLabel: "By hanging weight", lbs: 200,
    blurb: "Half an animal for a big freezer or two families splitting it. Most popular with bigger households.", max: 2 },
  { id: "steak", name: "Steak bundle", price: 225, lbs: 25, confirm: true,
    blurb: "100% grass-fed beef.", list: ["4 ribeye", "4 sirloin", "3 NY strip", "2 filet", "15 lb ground beef"], max: 4 },
  { id: "g25", name: "Ground beef, 25 lb", price: 185, lbs: 25, confirm: true,
    blurb: "Vacuum-packed 1 lb flat packages. Easy to thaw one at a time.", max: 4 },
  { id: "g50", name: "Ground beef, 50 lb", price: 350, lbs: 50, confirm: true,
    blurb: "Vacuum-packed 1 lb flat packages. The best price per pound.", max: 4 },
];
const BASKET_KINDS = ["Onions", "Green beans", "Tomatoes", "Cucumbers", "Zucchini", "Apples", "Yellow squash", "Bell peppers", "Long hot peppers"];
const STAND = [
  { id: "basket", name: "Produce basket", price: 5, unit: "per basket", blurb: "Pick what's in the basket.", kinds: BASKET_KINDS, max: 10 },
  { id: "peach", name: "Georgia peaches", price: 10, unit: "per basket", blurb: "Georgia-grown peaches by the basket.", max: 6 },
  { id: "melon", name: "Watermelon", price: 8, unit: "each", blurb: "Whole watermelons.", max: 6 },
  { id: "canta", name: "Cantaloupe", price: 5, unit: "each", blurb: "Whole cantaloupes.", max: 6 },
  { id: "corn", name: "Sweet corn", price: 6, unit: "per dozen", blurb: "A dozen ears, fresh picked.", max: 6 },
];
const SEASON = { tag: "This season", title: "Ground beef bundles", add: "g25",
  body: "Stock the freezer with vacuum-packed 1 lb flat packages. 25 lb for $185 or 50 lb for $350." };
/* ============================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = (n) => "$" + n.toLocaleString("en-US");
const ALL = [...BEEF, ...STAND];
const byId = (id) => ALL.find((p) => p.id === id);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
$("[data-year]").textContent = new Date().getFullYear();

/* ---------------- cart ---------------- */
let cart = store.get("hf-cart", []); // [{key, id, kind, qty}]
const keyOf = (id, kind) => kind ? `${id}:${kind}` : id;
function add(id, kind = "", qty = 1) {
  const p = byId(id); if (!p) return;
  if (STAND.includes(p) && !FARM.standOpen) return;
  const key = keyOf(id, kind);
  const line = cart.find((l) => l.key === key);
  if (line) line.qty = Math.min(p.max, line.qty + qty); else cart.push({ key, id, kind, qty: Math.min(p.max, qty) });
  save(true);
}
function setQty(key, qty) {
  const l = cart.find((x) => x.key === key); if (!l) return;
  const p = byId(l.id);
  if (qty <= 0) cart = cart.filter((x) => x !== l); else l.qty = Math.min(p.max, qty);
  save(); renderCart();
}
function save(bump) {
  store.set("hf-cart", cart);
  const n = cart.reduce((s, l) => s + l.qty, 0);
  $$("[data-cart-count]").forEach((el) => { el.textContent = n; if (bump) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); } });
}
const lineLabel = (l) => byId(l.id).name + (l.kind ? ` · ${l.kind}` : "");
const knownTotal = () => cart.reduce((s, l) => s + (byId(l.id).price ?? 0) * l.qty, 0);
const hasWeighted = () => cart.some((l) => byId(l.id).price == null);

/* ---------------- shop ---------------- */
function itemCard(p, isStand) {
  const off = isStand && !FARM.standOpen;
  const price = p.price == null ? p.priceLabel : `${money(p.price)}${p.unit ? ` <small>${p.unit}</small>` : ""}`;
  const kinds = p.kinds ? `<select aria-label="Which produce" data-kind>${p.kinds.map((k) => `<option>${k}</option>`).join("")}</select>` : "";
  return `<article class="item${off ? " is-off" : ""}" data-item="${p.id}">
    <div class="item-top"><h3>${p.name}</h3><span class="item-price">${price}</span></div>
    <div><p>${p.blurb}</p>${p.list ? `<ul>${p.list.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}</div>
    <div class="item-act">${kinds}<button class="btn btn--ink" type="button" data-add="${p.id}" ${off ? "disabled" : ""}>${off ? "Back in summer" : p.price == null ? "Reserve" : "Add to order"}</button></div>
  </article>`;
}
$('[data-shop="beef"]').innerHTML = BEEF.map((p) => itemCard(p, false)).join("");
$('[data-shop="stand"]').innerHTML = STAND.map((p) => itemCard(p, true)).join("");
$("[data-stand-badge]").textContent = FARM.standOpen ? "open" : "summer";
const status = $("[data-stand-status]");
status.textContent = FARM.standOpen ? "Open now, all day, on the honor system" : FARM.standNote;
status.classList.toggle("is-closed", !FARM.standOpen);

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]"); if (!b || b.disabled) return;
  const card = b.closest("[data-item]");
  const kind = card?.querySelector("[data-kind]")?.value || "";
  add(b.dataset.add, kind);
  const old = b.textContent; b.textContent = "Added ✓";
  setTimeout(() => { b.textContent = old; }, 1200);
});

$$(".shop-tabs [role=tab]").forEach((t) => t.addEventListener("click", () => {
  $$(".shop-tabs [role=tab]").forEach((x) => { const on = x === t; x.setAttribute("aria-selected", on); $("#" + x.getAttribute("aria-controls")).hidden = !on; });
}));

/* ---------------- cart sheet + checkout ---------------- */
const sheet = $("[data-cart]"), scrim = $("[data-scrim]");
let lastFocus = null;
function openCart() {
  lastFocus = document.activeElement; renderCart();
  sheet.classList.add("is-open"); sheet.setAttribute("aria-hidden", "false"); scrim.hidden = false;
  document.body.classList.add("cart-open"); setTimeout(() => sheet.focus(), 50);
}
function closeCart() {
  sheet.classList.remove("is-open"); sheet.setAttribute("aria-hidden", "true"); scrim.hidden = true;
  document.body.classList.remove("cart-open"); lastFocus?.focus?.();
}
$$("[data-open-cart]").forEach((b) => b.addEventListener("click", openCart));
$("[data-close-cart]").addEventListener("click", closeCart);
scrim.addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && sheet.classList.contains("is-open")) closeCart(); });

function pickupWeeks() {
  const out = []; const d = new Date(); d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); // next Monday
  for (let i = 0; i < 6; i++) { const w = new Date(d); w.setDate(d.getDate() + i * 7); out.push("Week of " + w.toLocaleDateString("en-US", { month: "short", day: "numeric" })); }
  return out;
}
function renderCart() {
  const body = $("[data-cart-body]");
  if (!cart.length) {
    body.innerHTML = `<p class="c-empty">Nothing here yet. Add a share or a bundle from the order board.</p><a class="btn btn--ink" href="#order" data-go-order>Go to the order board</a>`;
    $("[data-go-order]").addEventListener("click", closeCart); return;
  }
  const lines = cart.map((l) => { const p = byId(l.id); return `<div class="c-line">
      <b>${lineLabel(l)}</b><span class="c-price">${p.price == null ? "by weight" : money(p.price * l.qty)}</span>
      <small>${p.price == null ? "Priced by hanging weight" : money(p.price) + (p.unit ? " " + p.unit : " each")}</small>
      <span class="c-qty"><button type="button" data-q="${l.key}" data-d="-1" aria-label="One less ${lineLabel(l)}">−</button><button type="button" aria-hidden="true" tabindex="-1">${l.qty}</button><button type="button" data-q="${l.key}" data-d="1" aria-label="One more ${lineLabel(l)}">+</button></span>
    </div>`; }).join("");
  const saved = store.get("hf-me", {});
  body.innerHTML = `<div class="c-lines">${lines}</div>
    <p class="c-total"><span>${hasWeighted() ? "Known so far" : "Total"}</span><span>${money(knownTotal())}${hasWeighted() ? " + share" : ""}</span></p>
    <p class="c-note">${hasWeighted() ? "Quarters and halves are priced by hanging weight. Blake confirms your total before pickup." : "Pay at pickup. Nothing is charged online."}</p>
    <form class="c-form" data-checkout novalidate>
      <label>Your name<input name="name" autocomplete="name" value="${saved.name || ""}" required></label>
      <label>Mobile number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" value="${saved.phone || ""}" required></label>
      <label>Pickup at the farm<select name="week">${pickupWeeks().map((w) => `<option>${w}</option>`).join("")}<option>Whenever it's ready</option></select></label>
      <fieldset style="border:0;margin:0;padding:0"><legend style="font-size:14px;font-weight:700;margin-bottom:6px">How you'll pay at pickup</legend>
        <div class="pay">${["Venmo", "Apple Pay", "PayPal", "Cash"].map((m, i) => `<label><input type="radio" name="pay" value="${m}" ${i === 0 ? "checked" : ""}><span>${m}</span></label>`).join("")}</div></fieldset>
      <label><span>Anything Blake should know? <span style="font-weight:400;color:var(--ink-2)">(optional)</span></span><textarea name="note" placeholder="Cut preferences, splitting a half, best time to reach you…"></textarea></label>
      <p class="c-err" data-err hidden></p>
      <button class="btn btn--ink" type="submit">Place order</button>
      <p class="c-note">You'll get an order number, then send the details to Blake with one tap. He'll text you to confirm.</p>
    </form>`;
  $$("[data-q]", body).forEach((b) => b.addEventListener("click", () => { const l = cart.find((x) => x.key === b.dataset.q); setQty(b.dataset.q, l.qty + Number(b.dataset.d)); }));
  $("[data-checkout]", body).addEventListener("submit", placeOrder);
}
function placeOrder(e) {
  e.preventDefault();
  const f = e.currentTarget, d = Object.fromEntries(new FormData(f));
  const bad = [];
  $$("label", f).forEach((l) => l.classList.remove("is-bad"));
  if (!d.name.trim()) bad.push("name");
  if (d.phone.replace(/\D/g, "").length < 10) bad.push("phone");
  bad.forEach((n) => f.elements[n].closest("label").classList.add("is-bad"));
  const err = $("[data-err]", f);
  if (bad.length) { err.hidden = false; err.textContent = "Add your " + bad.map((b) => b === "phone" ? "mobile number" : b).join(" and ") + " so Blake can confirm."; f.elements[bad[0]].focus(); return; }
  store.set("hf-me", { name: d.name.trim(), phone: d.phone.trim() });
  const code = "HF-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  const lines = cart.map((l) => `${l.qty} × ${lineLabel(l)}`);
  const total = money(knownTotal()) + (hasWeighted() ? " + share by hanging weight" : "");
  const msg = `New order ${code}\n${lines.join("\n")}\nTotal: ${total}\nPickup: ${d.week}\nPaying with: ${d.pay}\nName: ${d.name.trim()}\nPhone: ${d.phone.trim()}${d.note.trim() ? "\nNote: " + d.note.trim() : ""}`;
  const orders = store.get("hf-orders", []); orders.unshift({ code, at: Date.now(), lines, total, week: d.week }); store.set("hf-orders", orders.slice(0, 10));
  const snapshot = cart.map((l) => ({ label: lineLabel(l), qty: l.qty, p: byId(l.id).price }));
  cart = []; save();
  $("[data-cart-body]").innerHTML = `<div class="ticket" role="status">
      <p class="t-marker">One more tap: send it to Blake</p>
      <p class="t-code">${code}</p>
      <ul class="t-lines">${snapshot.map((s) => `<li><span>${s.qty} × ${s.label}</span><span>${s.p == null ? "by weight" : money(s.p * s.qty)}</span></li>`).join("")}</ul>
      <p><b>Pickup:</b> ${d.week} · <b>Paying with:</b> ${d.pay}</p>
      <div class="t-next">
        <a class="btn btn--ink" href="sms:${FARM.phone}?&body=${encodeURIComponent(msg)}">Text this order to Blake</a>
        <a class="btn btn--ghost" href="mailto:${FARM.email}?subject=${encodeURIComponent("Order " + code)}&body=${encodeURIComponent(msg)}">Email it instead</a>
      </div>
      <p class="t-fine">Your order reaches Blake once you send the text or email. Keep your order number; he'll confirm the price and pickup day.</p>
    </div>`;
}
save();

/* ---------------- freezer planner ---------------- */
const SHARE_LBS = { g25: 25, steak: 25, quarter: 100, half: 200 };
const SHARE_NAME = { g25: "25 lb of ground beef", steak: "a steak bundle", quarter: "a quarter", half: "a half" };
const plForm = $("[data-planner]");
function plan() {
  const share = plForm.share.value, people = +plForm.people.value, nights = +plForm.nights.value;
  $('[data-pl-out="people"]').textContent = people; $('[data-pl-out="nights"]').textContent = nights;
  const lbs = SHARE_LBS[share];
  const cuft = lbs / 35;                          // ~35 lb of packaged beef per cubic foot
  const perWeek = people * nights * 0.33;         // about 1/3 lb per person per beef night
  const weeks = lbs / perWeek;
  const months = weeks / 4.33;
  const fz = cuft <= 1.5 ? 3.5 : cuft <= 4 ? 7 : 10; // show a freezer sized to the share
  $('[data-pl="lbs"]').textContent = `about ${lbs} lb`;
  $('[data-pl="cuft"]').textContent = cuft < 1 ? "under 1 cu ft" : `about ${Math.round(cuft * 2) / 2} cu ft`;
  $('[data-pl="months"]').textContent = months < 1 ? `about ${Math.max(1, Math.round(weeks))} wk` : `about ${Math.round(months * 2) / 2} mo`;
  $("[data-pl-fz]").textContent = `${fz} cu ft chest freezer`;
  const fill = $("[data-pl-fill]"); fill.style.height = Math.min(100, (cuft / fz) * 100) + "%";
  const v = cuft <= 1.5 ? "Fits in the freezer on top of your fridge." : cuft <= 4 ? "You'll want a small chest freezer (5–7 cu ft)." : "Plan on a 7–10 cu ft chest freezer, or split it with family.";
  $('[data-pl="verdict"]').textContent = v;
  const box = $(".freezer"); box.classList.add("is-busy"); clearTimeout(plan.t); plan.t = setTimeout(() => box.classList.remove("is-busy"), 600);
}
plForm.addEventListener("input", plan); plan();
$("[data-pl-add]").addEventListener("click", () => { add(plForm.share.value); openCart(); });

/* ---------------- seasonal ---------------- */
$("[data-season-tag]").textContent = SEASON.tag;
$("[data-season-title]").textContent = SEASON.title;
$("[data-season-body]").textContent = SEASON.body;
$("[data-season-add]").addEventListener("click", (e) => { const b = e.currentTarget; if (b.dataset.done) return openCart(); add(SEASON.add); b.dataset.done = "1"; b.textContent = "Added ✓ · view order"; });

/* ---------------- mailbox chat ---------------- */
const mailBtn = $(".mailbox"), panel = $("[data-mail-panel]"), log = $("[data-mail-log]");
const A = {
  hello: { t: "Hi! Ask me about buying beef, pickup, prices or the farm stand. I can also start your order.", chips: ["price", "howmuch", "grass", "pickup", "stand"] },
  price: { t: "Quarters and halves are priced by hanging weight, so the total depends on the animal. Blake tells you the price before pickup. Bundles have set prices: the steak bundle is $225, and ground beef is $185 for 25 lb or $350 for 50 lb.", acts: [["Reserve a quarter", "add:quarter"], ["See the order board", "go:#order"]] },
  hanging: { t: "Hanging weight is the carcass weight after processing starts, before it's cut and packaged. It's always more than the meat you take home.", acts: [["Try the freezer planner", "go:#planner"]] },
  howmuch: { t: "It varies by animal. As a rough guide, a quarter is about 100 lb of packaged beef and a half about 200 lb. The freezer planner shows how long that lasts your family.", acts: [["Open the planner", "go:#planner"]] },
  freezer: { t: "A good rule of thumb is about 35 lb of packaged beef per cubic foot. A quarter needs roughly 3 cu ft, a half roughly 6.", acts: [["Check my freezer", "go:#planner"]] },
  grass: { t: "Our bundles have been 100% grass-fed beef, and grass-fed, grain-finished beef has also been available. Ask Blake which one you're getting when you order." },
  pickup: { t: "Pick up at the farm: 26 Social Circle Fairplay Rd, Social Circle, GA 30025. Choose a pickup week when you order and Blake texts you the day.", acts: [["Get directions", "url:https://maps.google.com/maps?q=26+Social+Circle+Fairplay+Rd,+Social+Circle,+GA+30025"]] },
  pay: { t: "You pay at pickup with Venmo, Apple Pay, PayPal or cash. Nothing is charged online. At the farm stand it's cash, check or Venmo in the box on the post." },
  stand: { t: () => FARM.standOpen ? "The honor-system stand is open all day under the tent by the driveway. Baskets are $5, peaches $10, watermelon $8, cantaloupe $5 and corn $6 a dozen." : "The farm stand runs in summer. It's " + FARM.standNote.toLowerCase().replace(/\.$/, "") + ". Beef is available year-round in limited quantities.", acts: [["See stand prices", "go:#stand"]] },
  smaller: { t: "Smaller packages come and go with what's in the freezer. Text Blake and he'll tell you what's available right now.", acts: [["Text Blake", `url:sms:${FARM.phone}`]] },
  order: { t: "Add what you want from the order board, pick a pickup week and place the order. You'll get an order number and it goes to Blake.", acts: [["Open my order", "cart"]] },
  contact: { t: "Call or text Blake at (678) 982-5762, or email hockadayfarms@yahoo.com.", acts: [["Call", `url:tel:${FARM.phone}`], ["Text", `url:sms:${FARM.phone}`]] },
  unknown: { t: "I'm not sure about that one. Blake can answer it: call or text (678) 982-5762.", acts: [["Text Blake", `url:sms:${FARM.phone}`]] },
};
const CHIP = { price: "Prices", howmuch: "How much meat?", grass: "Grass fed?", pickup: "Pickup", stand: "Farm stand", pay: "Payment", freezer: "Freezer space", order: "How to order" };
const RULES = [
  [/hang/, "hanging"], [/freez|fit|space|cubic/, "freezer"], [/how much|pounds|lbs|lb\b|yield|meat/, "howmuch"],
  [/price|cost|much is|\$|expens|cheap/, "price"], [/grass|grain|natural|feed|hormone/, "grass"],
  [/pick|where|address|located|direction|deliver/, "pickup"], [/pay|venmo|cash|card|apple|paypal/, "pay"],
  [/stand|produce|veg|peach|corn|melon|tomato|honor|summer/, "stand"], [/small|less|few|pack|single|steak only/, "smaller"],
  [/order|buy|reserve|purchase|get some/, "order"], [/phone|call|text|email|contact|blake/, "contact"], [/^(hi|hey|hello)/, "hello"],
];
function say(who, html, acts) {
  const m = document.createElement("div"); m.className = "msg msg--" + who; m.innerHTML = html;
  (acts || []).forEach(([label, a]) => {
    const b = a.startsWith("url:") ? Object.assign(document.createElement("a"), { href: a.slice(4) }) : document.createElement("button");
    b.className = "act"; b.textContent = label;
    if (a.startsWith("url:") && a.slice(4).startsWith("http")) { b.target = "_blank"; b.rel = "noopener"; }
    if (!a.startsWith("url:")) { b.type = "button"; b.addEventListener("click", () => act(a, b)); }
    m.appendChild(b);
  });
  log.appendChild(m); log.scrollTop = log.scrollHeight;
}
function act(a, b) {
  if (a.startsWith("add:")) { add(a.slice(4)); b.textContent = "Added ✓"; say("farm", "Added to your order. Open it when you're ready to pick a pickup week.", [["Open my order", "cart"]]); }
  else if (a.startsWith("go:")) { toggleMail(false); location.hash = a.slice(3); }
  else if (a === "cart") { toggleMail(false); openCart(); }
}
function answer(key) {
  const r = A[key] || A.unknown;
  setTimeout(() => {
    say("farm", typeof r.t === "function" ? r.t() : r.t, r.acts);
    chips(r.chips || Object.keys(CHIP).filter((k) => k !== key).slice(0, 5));
    if (panel.hidden) mailBtn.classList.add("has-mail");
  }, 380);
}
function chips(keys) { $("[data-mail-chips]").innerHTML = keys.map((k) => `<button type="button" data-chip="${k}">${CHIP[k]}</button>`).join(""); }
$("[data-mail-chips]").addEventListener("click", (e) => { const c = e.target.closest("[data-chip]"); if (!c) return; say("you", c.textContent); answer(c.dataset.chip); });
$("[data-mail-form]").addEventListener("submit", (e) => {
  e.preventDefault(); const q = e.target.q.value.trim(); if (!q) return; e.target.q.value = "";
  const safe = document.createElement("span"); safe.textContent = q; say("you", safe.innerHTML);
  const low = q.toLowerCase(); answer((RULES.find(([re]) => re.test(low)) || [, "unknown"])[1]);
});
let greeted = false;
function toggleMail(force) {
  const open = force ?? panel.hidden;
  panel.hidden = !open; $$("[data-mail-toggle]").forEach((b) => b.setAttribute("aria-expanded", open));
  mailBtn.classList.remove("has-mail");
  if (open) { if (!greeted) { greeted = true; answer("hello"); } setTimeout(() => $("[data-mail-form] input").focus(), 60); }
}
$$("[data-mail-toggle]").forEach((b) => b.addEventListener("click", () => toggleMail()));
$$("[data-chat-ask]").forEach((b) => b.addEventListener("click", () => { toggleMail(true); say("you", "Do you have smaller packages?"); answer(b.dataset.chatAsk); }));

/* ---------------- sunset scroll (visit section, end of page) ---------------- */
const visit = $(".visit");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const sun = () => {
    const r = visit.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height * 0.6)));
    visit.style.setProperty("--sun", p.toFixed(3));
  };
  addEventListener("scroll", sun, { passive: true }); addEventListener("resize", sun); sun();
}
