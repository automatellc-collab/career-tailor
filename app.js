// Certified Tree Service v2: tap-the-tree check, height rail that counts down as you descend, call button.
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PHONE = "+17065231706";
  const vid = $(".hero-vid");
  if (vid && matchMedia("(prefers-reduced-motion: reduce)").matches) { vid.removeAttribute("autoplay"); vid.pause(); }
  const ZONES = {
    wires: { t: "branches near power lines", risky: true },
    crown: { t: "browning or thin at the top", risky: false },
    dead: { t: "a dead or hanging limb", risky: true },
    roof: { t: "a limb over the house", risky: false },
    trunk: { t: "cracks or a split in the trunk", risky: true },
    base: { t: "mushrooms or rot at the base", risky: false },
    lean: { t: "it's leaning more than it used to", risky: true }
  };
  const picked = new Set();

  /* ---------- tap the tree ---------- */
  const tree = $("[data-tree]"), list = $("[data-picked]"), form = $("[data-form]");
  const preview = $("[data-preview]"), sms = $("[data-sms]"), flag = $("[data-flag]");
  const join = (a) => a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a.at(-1) : a[0];
  function toggle(g) {
    const z = g.dataset.z;
    picked.has(z) ? picked.delete(z) : picked.add(z);
    g.setAttribute("aria-pressed", picked.has(z));
    render();
  }
  $$(".z", tree).forEach((g) => {
    g.addEventListener("click", () => toggle(g));
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(g); } });
  });
  function render() {
    const items = [...picked].map((z) => ZONES[z].t);
    list.innerHTML = items.length ? items.map((t) => `<li>${t[0].toUpperCase() + t.slice(1)}</li>`).join("") : '<li class="none">Nothing tapped yet</li>';
    const need = form.querySelector('input[name="need"]:checked').value;
    const name = $("#c-name").value.trim(), where = $("#c-where").value.trim();
    const L = [`Hi Jay${name ? `, this is ${name}` : ""}. I'd like a free estimate for ${need.toLowerCase()}.`];
    if (items.length) L.push(`What I'm seeing: ${join(items)}.`);
    if (where) L.push(`Location: ${where}`);
    const text = L.join("\n");
    preview.textContent = text;
    sms.href = `sms:${PHONE}?&body=${encodeURIComponent(text)}`;
    flag.hidden = ![...picked].some((z) => ZONES[z].risky);
  }
  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (e) => e.preventDefault());

  /* copy fallback for computers that can't open a text app */
  const cp = $("[data-copy]");
  cp.addEventListener("click", async () => {
    const old = cp.dataset.label || (cp.dataset.label = cp.textContent);
    try { await navigator.clipboard.writeText(preview.textContent); cp.textContent = `Copied. Paste it into a text to ${cp.dataset.num}`; }
    catch { cp.textContent = `Couldn't copy. Text ${cp.dataset.num} instead`; }
    setTimeout(() => (cp.textContent = old), 3500);
  });
  render();

  /* ---------- height rail: 80 ft at the crown, 0 at the stump ---------- */
  const climb = $("[data-climb]"), rail = $("[data-rail]"), ftEl = $("[data-ft]");
  const marks = $$("[data-ft-at]", climb);
  let tick = false;
  function upd() {
    tick = false;
    const r = climb.getBoundingClientRect(), vh = innerHeight, mid = vh * 0.5;
    rail.classList.toggle("on", r.top < mid && r.bottom > mid);
    rail.style.setProperty("--p", Math.min(1, Math.max(0, (mid - r.top) / r.height)).toFixed(3));
    let ft = 80;
    for (let i = 0; i < marks.length; i++) {
      const a = marks[i].getBoundingClientRect().top, fa = +marks[i].dataset.ftAt, next = marks[i + 1];
      if (mid < a) break;
      if (!next) { ft = fa; break; }
      const b = next.getBoundingClientRect().top, fb = +next.dataset.ftAt;
      if (mid < b) { ft = fa + (fb - fa) * ((mid - a) / (b - a)); break; }
    }
    ftEl.textContent = `${Math.round(ft)} ft`;
  }
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener("resize", upd);
  upd();

  /* ---------- floating call button hides near other call buttons ---------- */
  const fab = $(".fab"), on = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? on.add(e.target) : on.delete(e.target)));
    fab.classList.toggle("hide", on.size > 0);
  });
  [$(".acts"), sms, $(".where"), $(".foot")].forEach((el) => io.observe(el));
}
