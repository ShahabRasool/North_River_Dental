/* Page behaviour: hero slider, live open status, reviews, form, scroll reveal, service cards. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Hero background slider ---------- */
function initHeroSlider() {
  const root = $("#hero-slider");
  if (!root) return;
  const slides = $$(".hero-slide", root);
  const dots = $("#hero-dots");
  const caption = $("#hero-caption");
  const progress = $("#hero-progress");
  const DURATION = 6000;
  let index = 0, timer;

  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", `Show slide ${i + 1}`);
    b.className = "h-2.5 w-2.5 rounded-full bg-white/40 transition-all duration-500";
    b.onclick = () => { show(i); play(); };
    dots.append(b);
  });

  function show(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === index));
    $$("button", dots).forEach((b, i) => {
      b.classList.toggle("w-9", i === index);
      b.classList.toggle("bg-sun", i === index);
      b.classList.toggle("bg-white/40", i !== index);
    });
    caption.textContent = slides[index].dataset.caption;
    progress.classList.remove("progress-fill");
    void progress.offsetWidth; // restart the CSS animation
    if (!reduceMotion) progress.classList.add("progress-fill");
  }
  function play() { clearInterval(timer); if (!reduceMotion) timer = setInterval(() => show(index + 1), DURATION); }

  $("#hero-prev").onclick = () => { show(index - 1); play(); };
  $("#hero-next").onclick = () => { show(index + 1); play(); };
  progress.style.setProperty("--dur", DURATION + "ms");
  show(0); play();
}

/* ---------- Live open/closed status (Central time) + highlight today ---------- */
function initOpenStatus() {
  const HOURS = { 1: [450, 1020], 2: [480, 1020], 3: [450, 1020], 4: [480, 1020] }; // minutes from midnight
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const minutes = (+get("hour") % 24) * 60 + +get("minute");
  const range = HOURS[day];
  const isOpen = range && minutes >= range[0] && minutes < range[1];

  $$("[data-status]").forEach((el) => {
    $(".status-dot", el).classList.toggle("bg-emerald-300", isOpen);
    $(".status-dot", el).classList.toggle("pulse-dot", isOpen);
    $(".status-dot", el).classList.toggle("bg-sun", !isOpen);
    $(".status-text", el).textContent = isOpen ? "Open now, until 5:00 pm" : "Closed now. Open Mon to Thu";
  });
  $$("[data-days]").forEach((row) => {
    if (row.dataset.days.split(",").includes(String(day))) row.classList.add("text-sun", "font-bold");
  });
}

/* ---------- Service cards (rendered from data.js) ---------- */
function renderServiceCards() {
  const grid = $("#service-grid");
  if (!grid) return;
  grid.innerHTML = SERVICES.map((s, i) => `
    <a href="procedures.html#${s.slug}" data-reveal style="--i:${i % 4}"
       class="group relative flex flex-col overflow-hidden rounded-3xl border border-sky/30 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-river hover:shadow-2xl hover:shadow-river/15">
      <span class="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-river to-sky transition-transform duration-500 group-hover:scale-x-100"></span>
      <h3 class="font-display text-2xl font-bold">${s.name}</h3>
      <p class="mt-3 flex-1 text-slate-600">${s.summary}</p>
      <span class="mt-6 inline-flex items-center gap-2 font-semibold text-river">Learn more
        <svg class="size-4 transition group-hover:translate-x-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
      </span>
    </a>`).join("");
}

/* ---------- Reviews slider ---------- */
function initReviews() {
  const card = $("#review-card");
  if (!card) return;
  const REVIEWS = [
    ["First time there was very nice and peaceful. Everyone was kind and respectful.", "Tajiah Khabeer, Google review via Birdeye"],
    ["Dr. Dozier is always wonderful. Even when the news is not great. Everyone one in the office are very helpful.", "Patient review, LocalityBiz"],
  ];
  let i = 0, timer;
  function show(n) {
    i = (n + REVIEWS.length) % REVIEWS.length;
    $("#review-text").textContent = REVIEWS[i][0];
    $("#review-author").textContent = REVIEWS[i][1];
    $("#review-count").textContent = `${i + 1} / ${REVIEWS.length}`;
    if (!reduceMotion) card.animate([{ opacity: 0.3, transform: "translateX(18px)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: "ease-out" });
  }
  const play = () => { clearInterval(timer); if (!reduceMotion) timer = setInterval(() => show(i + 1), 8000); };
  $("#review-prev").onclick = () => { show(i - 1); play(); };
  $("#review-next").onclick = () => { show(i + 1); play(); };
  let startX = 0;
  card.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
  card.addEventListener("touchend", (e) => { const d = e.changedTouches[0].clientX - startX; if (Math.abs(d) > 50) { show(i + (d < 0 ? 1 : -1)); play(); } });
  show(0); play();
}

/* ---------- Appointment form: opens a pre-addressed email ---------- */
function initBookingForm() {
  const form = $("#booking-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const val = (k) => data.get(k) || "Not specified";
    const body = [
      "Appointment request from the North River Dental website", "",
      `Name: ${val("name")}`, `Phone: ${val("phone")}`, `Email: ${val("email")}`,
      `Current patient: ${val("patient")}`, `Visit type: ${val("service")}`,
      `Preferred date: ${val("date")}`, `Preferred time: ${val("time")}`, "",
      `Reason for visit: ${val("message")}`,
    ].join("\n");
    $("#booking-status").textContent = "Your email app is opening. Press Send there to deliver your request.";
    location.href = `mailto:office@northriverdentalar.com?subject=${encodeURIComponent("Appointment request - " + val("name"))}&body=${encodeURIComponent(body)}`;
  });
  const select = $("select[name=service]", form);
  if (select) SERVICES.forEach((s) => select.add(new Option(s.name)));
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  $$("[data-reveal]").forEach((el) => io.observe(el));
}

renderServiceCards();
initHeroSlider();
initOpenStatus();
initReviews();
initBookingForm();
initReveal();
