// Certified Tree Service: tree check builds a text, growth rings on scroll, floating call button.
{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PHONE = "+17065231706";
  const RISKY = ["cracks or splits in the trunk", "near power lines", "leaning more than before", "storm damage", "dead or hanging limbs"];

  /* ---------- tree check ---------- */
  const form = $("[data-form]"), preview = $("[data-preview]"), sms = $("[data-sms]"), flag = $("[data-flag]");
  const join = (a) => a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a.at(-1) : a[0];
  function message() {
    const need = form.querySelector('input[name="need"]:checked').value;
    const signs = $$("[data-signs] input:checked").map((i) => i.value);
    const name = $("#c-name").value.trim(), where = $("#c-where").value.trim();
    const count = $("#c-count").value, height = $("#c-height").value;
    const L = [`Hi Jay${name ? `, this is ${name}` : ""}. I'd like a free estimate for ${need.toLowerCase()}.`];
    L.push(`Trees: ${count}${height ? `, ${height.toLowerCase()}` : ""}`);
    if (signs.length) L.push(`What I'm seeing: ${join(signs)}.`);
    if (where) L.push(`Location: ${where}`);
    return { text: L.join("\n"), risky: signs.some((s) => RISKY.includes(s)) };
  }
  function render() {
    const m = message();
    preview.textContent = m.text;
    flag.hidden = !m.risky;
    sms.href = `sms:${PHONE}?&body=${encodeURIComponent(m.text)}`;
  }
  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (e) => e.preventDefault());
  render();

  /* ---------- closing: 25 growth rings draw in as you scroll ---------- */
  const sec = $("[data-rings]"), svg = $("[data-ring-svg]"), years = $("[data-years]");
  const N = 25;
  svg.innerHTML = Array.from({ length: N }, (_, i) => `<circle cx="${((i % 4) - 1.5) * 0.5}" cy="${((i % 3) - 1) * 0.4}" r="${(5 + i * 3.8 + (i % 3) * 0.5).toFixed(1)}"/>`).join("");
  const circles = $$("circle", svg);
  circles.forEach((c, i) => { if (i % 5 === 4) c.classList.add("late"); });
  let tick = false, lastShown = -1;
  const upd = () => {
    tick = false;
    const r = sec.getBoundingClientRect();
    const p = MOTION ? Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height * 0.8 + innerHeight * 0.3))) : 1;
    const shown = Math.round(p * N);
    if (shown === lastShown) return;
    lastShown = shown;
    circles.forEach((c, i) => (c.style.opacity = i < shown ? 1 : 0));
    years.textContent = shown;
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener("resize", upd);
  upd();

  /* ---------- floating call button ---------- */
  const fab = $(".fab"), on = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? on.add(e.target) : on.delete(e.target)));
    fab.classList.toggle("hide", on.size > 0);
  });
  [$(".hero .cta"), $(".note-card"), $(".card"), $(".close"), $(".foot")].forEach((el) => io.observe(el));
}
