// The Waggin' Wagon: client gallery, sample call player, booking request, rising bubbles.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* happy clients: their own gallery photos */
  const G = "https://0201.nccdn.net/1_2/000/000/";
  const DOGS = ["12c/064/6-320x320", "0e1/098/7-320x320", "0e6/304/8-320x320", "0b8/307/9-320x320", "10f/4f2/10-320x320", "0bc/6c6/11-320x320", "103/f36/12-320x320", "0e8/f32/13", "0eb/177/14-320x320", "10e/cbd/15-320x320", "11f/f5c/16-320x320", "121/1bf/17-320x320", "14c/4df/18-320x320", "08b/546/19-320x320"];
  $("[data-dogs]").innerHTML = DOGS.map((d) => `<li><img src="${G + d}.png" alt="A freshly groomed client dog" width="320" height="320" loading="lazy"></li>`).join("");

  /* hero living photo: load only when motion is welcome and data isn't being saved; pause off-screen */
  const HERO_CLIP = "assets/van-hero.mp4";
  const vid = $("[data-hero-video]");
  const saveData = navigator.connection && navigator.connection.saveData;
  if (vid && MOTION && !saveData) {
    // Fade in only once frames are actually moving; if autoplay is refused (hidden tab, Low Power Mode) the still photo simply stays.
    vid.addEventListener("playing", () => vid.classList.add("is-on"), { once: true });
    vid.addEventListener("error", () => vid.remove(), { once: true });
    vid.src = HERO_CLIP;
    let inView = false;
    const tryPlay = () => { if (inView && !document.hidden) vid.play().catch(() => {}); };
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; inView ? tryPlay() : vid.pause(); }).observe(vid);
    document.addEventListener("visibilitychange", tryPlay);
  }

  /* sample call */
  const au = $("[data-audio]");
  if (au) {
    const play = $("[data-play]"), icon = $("[data-icon]"), bar = $("[data-bar]"), box = $("[data-lines]"), rows = $$("li", box);
    const P = '<path d="M8 5v14l11-7z"/>', S = '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>';
    play.addEventListener("click", () => (au.paused ? au.play() : au.pause()));
    au.addEventListener("play", () => { icon.innerHTML = S; play.setAttribute("aria-label", "Pause sample call"); });
    au.addEventListener("pause", () => { icon.innerHTML = P; play.setAttribute("aria-label", "Play sample call"); });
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

  /* booking request (preview: shows the summary the groomer would receive) */
  const form = $("[data-form]"), msg = $("[data-msg]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form), svc = d.getAll("svc").join(", ") || "Not sure yet";
    if (!d.get("name") || !d.get("phone") || !d.get("dog")) { msg.textContent = "Please add your name, phone and your dog's name."; return; }
    msg.textContent = `Thanks, ${d.get("name")}! Request for ${d.get("dog")} (${svc}, ${d.get("area")}, ${d.get("time").toLowerCase()}) is ready. Preview: this sends to the groomers once the new site is live.`;
    form.reset();
  });

  /* bubbles rise as the booking section scrolls in */
  const sec = $("[data-bubbles]"), layer = $("[data-bubble-layer]");
  const B = [[6, 46, 220], [16, 22, 340], [27, 60, 180], [38, 30, 420], [52, 40, 280], [63, 18, 380], [74, 54, 240], [85, 26, 460], [93, 36, 300]];
  layer.innerHTML = B.map(([x, s, r]) => `<i style="left:${x}%;width:${s}px;height:${s}px;--rise:${r}"></i>`).join("");
  let tick = false;
  const upd = () => {
    tick = false;
    const r = sec.getBoundingClientRect();
    const p = MOTION ? Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height))) : 0.4;
    sec.style.setProperty("--p", p.toFixed(3));
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener("resize", upd);
  upd();
})();
