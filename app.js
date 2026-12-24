// C.T. Services: size picker builds a booking text, dump trailer tips on scroll, floating call button.
{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PHONE = "+17065231710";

  // rule-of-thumb starting size per project (Jay confirms)
  const PROJ = [
    { id: "garage", t: "Garage or attic cleanout", size: 14 },
    { id: "move", t: "Moving in or out", size: 14 },
    { id: "remodel", t: "Kitchen or bath remodel", size: 14 },
    { id: "roof", t: "Roof tear-off", size: 14, heavy: true },
    { id: "yard", t: "Yard debris or brush", size: 14 },
    { id: "house", t: "Whole-house or estate cleanout", size: 20 },
    { id: "build", t: "Construction or renovation", size: 20, heavy: true },
    { id: "land", t: "Land or storm cleanup", size: 20 }
  ];
  const CAP = { 14: 5.5, 20: 8 }; // approx pickup loads
  const box = $("[data-proj]");
  box.innerHTML = PROJ.map((p, i) => `<label><input type="radio" name="proj" value="${p.id}"${i ? "" : " checked"}><span>${p.t}</span></label>`).join("");

  const form = $("[data-form]"), loadsIn = $("#p-loads"), loadsOut = $("[data-loads]");
  const sizeEl = $("[data-size]"), fill = $("[data-fill]"), why = $("[data-why]"), preview = $("[data-preview]"), sms = $("[data-sms]");
  const fmtDate = (d) => d ? new Date(d + "T12:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : "";
  function render() {
    const p = PROJ.find((x) => x.id === form.querySelector('input[name="proj"]:checked').value);
    const loads = +loadsIn.value;
    const size = Math.max(p.size, loads > 6 ? 20 : 14);
    const pct = Math.min(1, loads / CAP[size]);
    loadsOut.textContent = `${loads} load${loads === 1 ? "" : "s"}`;
    sizeEl.textContent = size;
    fill.setAttribute("width", (288 * pct).toFixed(0));
    const over = loads > CAP[20];
    why.textContent = over
      ? "That's more than one 20-yard holds. Ask Jay about a swap or a second trailer."
      : `${size === 14 ? "A 14-yard holds roughly 5–6 pickup loads" : "A 20-yard holds roughly 8 pickup loads"}${p.heavy ? ". This job can be heavy, so mention what's going in." : "."}`;
    const name = $("#p-name").value.trim(), where = $("#p-where").value.trim(), date = $("#p-date").value;
    const L = [`Hi Jay${name ? `, this is ${name}` : ""}! I'd like to rent a ${size}-yard dumpster.`, `Project: ${p.t.toLowerCase()}, about ${loads} pickup load${loads === 1 ? "" : "s"}`];
    if (date) L.push(`Drop-off: ${fmtDate(date)}`);
    if (where) L.push(`Location: ${where}`);
    const m = L.join("\n");
    preview.textContent = m;
    sms.href = `sms:${PHONE}?&body=${encodeURIComponent(m)}`;
  }
  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (e) => e.preventDefault());
  $("[data-season]").addEventListener("click", () => {
    form.querySelector('input[value="garage"]').checked = true;
    loadsIn.value = 4; render();
    $("#size").scrollIntoView({ behavior: MOTION ? "smooth" : "auto" });
  });
  render();

  /* closing: the bed tips up and the load slides off */
  const sec = $("[data-dump]");
  let tick = false;
  const upd = () => {
    tick = false;
    const r = sec.getBoundingClientRect();
    const p = MOTION ? Math.min(1, Math.max(0, (innerHeight - r.top - innerHeight * 0.2) / (r.height * 0.8))) : 0;
    sec.style.setProperty("--p", p.toFixed(3));
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener("resize", upd);
  upd();

  /* floating call button */
  const fab = $(".fab"), on = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? on.add(e.target) : on.delete(e.target)));
    fab.classList.toggle("hide", on.size > 0);
  });
  [$(".hero .cta"), $(".result"), $(".card"), $(".close"), $(".foot")].forEach((el) => io.observe(el));
}
