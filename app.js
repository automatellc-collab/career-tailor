// My Best Friend's Vet: one booking form for owner + any number of pets, the house-call route, glass header/dock.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const EMAIL = "office@mybestfriendsvet.com";
  const MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches;

  const y = $("[data-year]"); if (y) y.textContent = new Date().getFullYear();

  /* ---------- booking form ---------- */
  const form = $("[data-form]");
  const pets = $("[data-pets]");
  const tpl = $("#pet-tpl");
  const err = $("[data-err]");
  function renumber() { $$(".pet", pets).forEach((p, i) => { $(".pet-n", p).textContent = `Pet ${i + 1}`; }); }
  function addPet(focus) {
    const node = tpl.content.firstElementChild.cloneNode(true);
    pets.appendChild(node); renumber();
    if (focus) $("input", node).focus();
  }
  addPet(false);
  $("[data-add-pet]").addEventListener("click", () => { if ($$(".pet", pets).length < 8) addPet(true); });
  pets.addEventListener("click", (e) => {
    const b = e.target.closest("[data-remove-pet]"); if (!b) return;
    if ($$(".pet", pets).length > 1) { b.closest(".pet").remove(); renumber(); }
  });
  form.addEventListener("input", (e) => e.target.removeAttribute("aria-invalid"));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = $$("[required]", form).filter((el) => !el.value.trim());
    const phone = form.phone.value.replace(/\D/g, "");
    if (form.phone.value.trim() && phone.length < 10) bad.push(form.phone);
    $$("[aria-invalid]", form).forEach((el) => el.removeAttribute("aria-invalid"));
    if (bad.length) {
      bad.forEach((el) => el.setAttribute("aria-invalid", "true"));
      err.textContent = bad.includes(form.phone) && phone.length && phone.length < 10 ? "Please check the phone number: we need all 10 digits to call you back." : "A few required fields are empty. They're outlined in orange.";
      bad[0].focus();
      return;
    }
    err.textContent = "";
    const v = (n) => form[n].value.trim();
    const petLines = $$(".pet", pets).map((p, i) => {
      const f = (k) => $(`[data-f="${k}"]`, p).value.trim();
      return `Pet ${i + 1}: ${f("name")} (${f("kind")}${f("about") ? ", " + f("about") : ""})\n  Reason: ${f("why")}`;
    });
    const body = [
      `Name: ${v("name")}`, `Phone: ${v("phone")}`, v("email") && `Email: ${v("email")}`,
      `New client: ${form.newclient.checked ? "Yes" : "No"}`, "", ...petLines, "",
      v("when") && `Best times: ${v("when")}`, v("notes") && `Notes: ${v("notes")}`,
    ].filter((x) => x !== false && x !== "").join("\n").replace(/\n{3,}/g, "\n\n");
    const n = $$(".pet", pets).length;
    const subject = `House call request: ${v("name")} (${n} pet${n > 1 ? "s" : ""})`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- glass header: deeper tint once past the blue hero ---------- */
  const top = $("[data-top]"), hero = $(".hero");
  new IntersectionObserver(([en]) => top.classList.toggle("top--light", !en.isIntersecting), { rootMargin: "-70px 0px 0px 0px" }).observe(hero);

  /* ---------- dock: hide while typing in the form (keyboard up) ---------- */
  const dock = $(".dock");
  let typing = false, heroOn = true;
  const paintDock = () => dock.classList.toggle("is-hidden", typing || heroOn);
  // The hero already has Call and Book buttons, so the dock waits until you scroll past them.
  new IntersectionObserver(([en]) => { heroOn = en.isIntersecting; paintDock(); }, { threshold: 0 }).observe($(".ctas"));
  form.addEventListener("focusin", () => { typing = true; paintDock(); });
  form.addEventListener("focusout", () => setTimeout(() => { typing = form.contains(document.activeElement); paintDock(); }, 50));

  /* ---------- AI receptionist sample: play/pause, highlight the line being spoken ---------- */
  const au = $("[data-rc-audio]");
  if (au) {
    const play = $("[data-rc-play]"), icon = $("[data-rc-icon]"), bar = $("[data-rc-bar]"), box = $("[data-rc-lines]");
    const rows = [...box.querySelectorAll("li")];
    const PLAY = '<path d="M8 5v14l11-7z"/>', PAUSE = '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>';
    play.addEventListener("click", () => { au.paused ? au.play() : au.pause(); });
    au.addEventListener("play", () => { icon.innerHTML = PAUSE; play.setAttribute("aria-label", "Pause sample call"); });
    au.addEventListener("pause", () => { icon.innerHTML = PLAY; play.setAttribute("aria-label", "Play sample call"); });
    let last = -1;
    au.addEventListener("timeupdate", () => {
      const t = au.currentTime;
      bar.style.width = (au.duration ? (t / au.duration) * 100 : 0).toFixed(1) + "%";
      let on = -1; rows.forEach((r, i) => { if (t >= +r.dataset.t) on = i; });
      if (on === last) return;
      last = on; rows.forEach((r, i) => r.classList.toggle("on", i === on));
      if (on >= 0) box.scrollTo({ top: rows[on].offsetTop - box.offsetTop - 8, behavior: MOTION ? "smooth" : "auto" });
    });
    au.addEventListener("ended", () => { rows.forEach((r) => r.classList.remove("on")); bar.style.width = "0"; last = -1; });
  }

  /* ---------- the route: draws as you scroll, the car drives toward your door ---------- */
  const route = $("[data-route]");
  const path = $("[data-route-path]"), car = $("[data-route-car]"), body = $(".route-body", route), line = $(".route-line", route);
  if (!route || !path) return;
  const L = path.getTotalLength();
  path.style.strokeDasharray = `${L}`;
  let ticking = false;
  function draw() {
    ticking = false;
    const r = body.getBoundingClientRect(), vh = innerHeight;
    // 0 when the steps' top reaches 75% of the screen, 1 when their bottom reaches 55%
    const p = MOTION ? Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height - vh * 0.2 + vh * 0.2))) : 1;
    path.style.strokeDashoffset = `${L * (1 - p)}`;
    const pt = path.getPointAtLength(L * p);
    const sx = line.clientWidth / 120, sy = line.clientHeight / 900;
    car.style.transform = `translate(${pt.x * sx - 24}px, ${pt.y * sy - 24}px)`;
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  draw();
})();
