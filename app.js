// Loyal Cleaning: punch list ticks, estimate request by text or email, squeegee wipe, floating call button.
{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PHONE = "+16784391574", EMAIL = "loyalcleaningservices2@gmail.com";

  /* hero punch list: items tick off once, on load */
  const items = $$("[data-punch] li"), foot = $("[data-punch-f]");
  const finish = () => { foot.classList.add("ok"); foot.textContent = "Ready for handover ✓"; };
  if (MOTION) {
    items.forEach((li, i) => setTimeout(() => li.classList.add("done"), 600 + i * 380));
    setTimeout(finish, 600 + items.length * 380);
  } else { items.forEach((li) => li.classList.add("done")); finish(); }

  /* estimate request */
  const form = $("[data-form]"), preview = $("[data-preview]"), sms = $("[data-sms]"), mail = $("[data-mail]");
  const sizeIn = $("#e-size"), sizeOut = $("[data-size]"), phaseBox = $("[data-phase-box]");
  const JOB = { post: "post-construction cleaning", turn: "a unit turnover clean", office: "office / commercial cleaning" };
  const val = (n) => (form.querySelector(`input[name="${n}"]:checked`) || {}).value;
  const fmtSize = (n) => (+n >= 20000 ? "20,000+" : (+n).toLocaleString("en-US")) + " sq ft";
  const fmtDate = (d) => d ? new Date(d + "T12:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : "";
  function message() {
    const job = val("job"), name = $("#e-name").value.trim(), co = $("#e-co").value.trim(), where = $("#e-where").value.trim(), date = $("#e-date").value;
    const who = name ? `This is ${name}${co ? ` with ${co}` : ""}.` : co ? `This is ${co}.` : "";
    const L = [`Hi Loyal Cleaning! ${who} I'd like an estimate for ${JOB[job]}.`.replace("!  ", "! ")];
    if (job === "post") L.push(`Phase: ${val("phase").toLowerCase()}`);
    L.push(`Size: about ${fmtSize(sizeIn.value)}`);
    if (where) L.push(`Location: ${where}`);
    if (date) L.push(`${job === "post" ? "Walkthrough" : "Start"} date: ${fmtDate(date)}`);
    return L.join("\n");
  }
  function render() {
    phaseBox.hidden = val("job") !== "post";
    sizeOut.textContent = fmtSize(sizeIn.value);
    const m = message();
    preview.textContent = m;
    sms.href = `sms:${PHONE}?&body=${encodeURIComponent(m)}`;
    mail.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Estimate request: " + JOB[val("job")])}&body=${encodeURIComponent(m)}`;
  }
  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (e) => e.preventDefault());
  const goEst = () => $("#estimate").scrollIntoView({ behavior: MOTION ? "smooth" : "auto" });
  $$("[data-pick]").forEach((b) => b.addEventListener("click", () => {
    form.querySelector(`input[name="job"][value="${b.dataset.pick}"]`).checked = true; render(); goEst();
  }));
  $("[data-season]").addEventListener("click", (e) => {
    e.preventDefault();
    form.querySelector('input[name="job"][value="post"]').checked = true;
    form.querySelector('input[name="phase"][value="Final clean"]').checked = true;
    render(); goEst();
  });
  render();

  /* closing: squeegee wipes the dust as the section scrolls into view */
  const wipe = $("[data-wipe]");
  let tick = false;
  const upd = () => {
    tick = false;
    const r = wipe.getBoundingClientRect();
    const p = MOTION ? Math.min(1, Math.max(0, (innerHeight - r.top - innerHeight * 0.15) / (r.height * 0.9))) : 1;
    wipe.style.setProperty("--p", p.toFixed(3));
    wipe.style.setProperty("--done", p >= 1 ? 1 : 0);
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener("resize", upd);
  upd();

  /* floating call button hides where it would cover another call or send button */
  const fab = $(".fab"), on = new Set();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? on.add(e.target) : on.delete(e.target)));
    fab.classList.toggle("hide", on.size > 0);
  });
  [$(".hero .cta"), $(".send"), $(".card"), $(".close"), $(".foot")].forEach((el) => io.observe(el));
}
