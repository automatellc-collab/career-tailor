// Vabayane: product grid with color filters, reserve-a-size list, sunset scroll at the end.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const CDN = "https://d2ol7oe51mr4n9.cloudfront.net/user_3GWGoVq9cQ93A6ZqLG4JkrqcG1f/";
  const MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Set names follow the atelier's own names so orders match their labels.
  const SETS = [
    { id: "azulejo", name: "Azulejo Português", note: "Blue and white tile print", f: "print", img: "1bfea57c-8c6f-4ce3-83d9-29cf53f06f03", tag: "New" },
    { id: "nathy", name: "Nathy Pink", note: "Hot pink", f: "light", img: "b3dbddf1-de9c-4d53-90c3-f0308b776bd0" },
    { id: "vermelho", name: "Vermelho", note: "Red", f: "dark", img: "cc4fce79-2469-4239-b741-4ec32bf4699e" },
    { id: "frozen", name: "Frozen", note: "Icy blue", f: "light", img: "587183f0-f815-4ae5-9a04-d824b0200a1f" },
    { id: "cris", name: "Cris Preto", note: "Black", f: "dark", img: "58bcd5fc-8b03-4201-ac37-0cd4a5e0c873" },
    { id: "amarelo", name: "Amarelo Claro", note: "Butter yellow", f: "light", img: "c367b195-8d34-4ccd-93ee-22387ecdaca9" },
    { id: "onca", name: "Onça com Preto", note: "Leopard with black trim", f: "print", img: "cfc47b8f-e6dd-4297-b3f3-50418bf45658" },
  ];

  const grid = $("[data-grid]");
  grid.innerHTML = SETS.map((s) => `<li class="card" data-f="${s.f}">
    <img src="${CDN + s.img}.webp" alt="Model wearing the ${s.name} bikini set, ${s.note.toLowerCase()}" width="1024" height="1024" loading="lazy">
    <div class="t"><div>${s.tag ? `<span class="tag">${s.tag}</span><br>` : ""}<h3>${s.name}</h3><p class="sub">${s.note} · triangle set, no padding</p></div>
    <button type="button" data-reserve="${s.id}" aria-label="Reserve ${s.name}">Reserve</button></div></li>`).join("");

  const setFilter = (f) => {
    $$("[data-filters] button").forEach((b) => b.setAttribute("aria-selected", b.dataset.f === f));
    $$("li", grid).forEach((li) => { li.hidden = f !== "all" && li.dataset.f !== f; });
  };
  $$("[data-filters] button").forEach((b) => b.addEventListener("click", () => setFilter(b.dataset.f)));
  $$("[data-go]").forEach((a) => a.addEventListener("click", () => setFilter(a.dataset.go)));

  const sel = $("[data-set]");
  sel.innerHTML = SETS.map((s) => `<option value="${s.id}">${s.name}</option>`).join("");
  grid.addEventListener("click", (e) => {
    const b = e.target.closest("[data-reserve]"); if (!b) return;
    sel.value = b.dataset.reserve;
    $("#list").scrollIntoView({ behavior: MOTION ? "smooth" : "auto" });
  });

  const form = $("[data-form]"), msg = $("[data-msg]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email || "")) { msg.textContent = "Add your name and a valid email."; return; }
    const set = SETS.find((s) => s.id === d.set).name;
    msg.textContent = `Thanks, ${d.name}. ${set} in ${d.size.toLowerCase()} is on your list. (Preview: sign-ups connect when the store launches.)`;
    form.reset();
  });

  // Sunset Scroll: --p goes 0 → 1 as the last section crosses the screen.
  const sun = $("[data-sunset]");
  let tick = false;
  const upd = () => {
    tick = false;
    const r = sun.getBoundingClientRect(), vh = innerHeight;
    const p = MOTION ? Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height * 0.6))) : 0.5;
    sun.style.setProperty("--p", p.toFixed(3));
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener("resize", upd);
  upd();
})();
