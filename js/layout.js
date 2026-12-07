/* Shared header, footer, mobile menu and scroll progress. Injected into every page. */
(function () {
  const phone = "(501) 834-4800";
  const page = location.pathname.split("/").pop() || "index.html";
  const nav = [
    ["Home", "index.html"],
    ["Meet the doctor", "meet-the-doctor.html"],
    ["Procedures", "procedures.html", true],
    ["Reviews", "index.html#reviews"],
    ["Contact", "index.html#appointment"],
  ];
  const linkClass = (href) =>
    "rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-white/15 " + (href === page ? "bg-white/15" : "");

  const dropdown = () => `
    <div class="invisible absolute left-0 top-full w-64 translate-y-2 pt-3 opacity-0 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
      <div class="rounded-2xl bg-white p-2 text-ink shadow-2xl ring-1 ring-black/5">
        ${SERVICES.map((s) => `<a class="block rounded-xl px-4 py-2.5 text-sm font-semibold transition hover:bg-foam hover:text-river" href="procedures.html#${s.slug}">${s.name}</a>`).join("")}
      </div>
    </div>`;

  const header = `
  <div id="scroll-progress" class="fixed left-0 top-0 z-[60] h-[3px] w-0 bg-linear-to-r from-sky to-sun"></div>
  <header id="site-header" class="fixed inset-x-0 top-0 z-50 text-white transition-all duration-300">
    <div class="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 lg:px-10">
      <a href="index.html" class="px-3 py-1.5 transition hover:scale-105">
        <img src="assets/north-river-dental-logo.png" alt="North River Dental" class="h-11 w-auto">
      </a>
      <nav class="hidden items-center gap-1 lg:flex" aria-label="Main">
        ${nav.map(([label, href, menu]) => menu
          ? `<div class="group relative"><a class="${linkClass(href)}" href="${href}">${label}</a>${dropdown()}</div>`
          : `<a class="${linkClass(href)}" href="${href}">${label}</a>`).join("")}
      </nav>
      <div class="flex items-center gap-3">
        <a href="tel:+15018344800" class="hidden text-sm font-bold xl:block">${phone}</a>
        <a href="index.html#appointment" class="hidden rounded-full bg-sun px-5 py-2.5 text-sm font-bold text-deep shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-400 sm:inline-block">Request appointment</a>
        <button id="menu-btn" aria-label="Open menu" aria-expanded="false" class="grid size-11 place-items-center rounded-xl border border-white/30 bg-white/10 lg:hidden">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h18M3 12h18M3 17h12"/></svg>
        </button>
      </div>
    </div>
    <nav id="mobile-menu" hidden class="mx-3 rounded-3xl bg-white p-4 text-ink shadow-2xl lg:hidden" aria-label="Mobile">
      ${nav.map(([label, href]) => `<a class="block rounded-xl px-4 py-3 font-semibold hover:bg-foam" href="${href}">${label}</a>`).join("")}
      <a href="index.html#appointment" class="mt-2 block rounded-xl bg-sun px-4 py-3 text-center font-bold text-deep">Request appointment</a>
    </nav>
  </header>`;

  const footer = `
  <footer class="bg-deep text-sky/90">
    <div class="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
      <div>
        <a href="index.html" class="inline-block px-3 py-2"><img src="assets/north-river-dental-logo.png" alt="North River Dental" class="h-12 w-auto"></a>
        <p class="mt-5 text-sm leading-relaxed text-white/70">A family-oriented dental office serving North Little Rock and Sherwood, Arkansas, in a caring, Christian environment.</p>
      </div>
      <div>
        <h3 class="font-display text-lg font-bold text-white">Visit us</h3>
        <address class="mt-4 space-y-2 text-sm not-italic text-white/80">
          <p>7522 Highway 107<br>Sherwood, AR 72120</p>
          <p><a class="transition hover:text-sun" href="tel:+15018344800">${phone}</a></p>
          <p><a class="transition hover:text-sun" href="mailto:office@northriverdentalar.com">office@northriverdentalar.com</a></p>
          <p><a class="transition hover:text-sun" href="https://www.google.com/maps/search/?api=1&query=7522+Highway+107+Sherwood+AR+72120" target="_blank" rel="noopener">Get directions</a></p>
        </address>
      </div>
      <div>
        <h3 class="font-display text-lg font-bold text-white">Business hours</h3>
        <dl class="mt-4 space-y-2 text-sm text-white/80">
          <div class="flex justify-between gap-4"><dt>Mon, Wed</dt><dd>7:30 am - 5:00 pm</dd></div>
          <div class="flex justify-between gap-4"><dt>Tue, Thu</dt><dd>8:00 am - 5:00 pm</dd></div>
          <div class="flex justify-between gap-4"><dt>Fri - Sun</dt><dd>Closed</dd></div>
        </dl>
        <p class="mt-3 text-xs text-white/60">Friday morning appointments available upon request.</p>
      </div>
      <div>
        <h3 class="font-display text-lg font-bold text-white">Procedures</h3>
        <ul class="mt-4 space-y-2 text-sm text-white/80">
          ${SERVICES.map((s) => `<li><a class="transition hover:text-sun" href="procedures.html#${s.slug}">${s.name}</a></li>`).join("")}
        </ul>
        <a class="mt-5 inline-block text-sm font-semibold text-white transition hover:text-sun" href="https://facebook.com/northriverdentalAR" target="_blank" rel="noopener">Follow us on Facebook</a>
      </div>
    </div>
    <div class="border-t border-white/10 py-6 text-center text-xs text-white/50">© 2026 North River Dental. All rights reserved.</div>
  </footer>
  <div class="fixed inset-x-3 bottom-3 z-40 flex gap-2 lg:hidden">
    <a href="tel:+15018344800" class="flex-1 rounded-full bg-deep py-3.5 text-center font-bold text-white shadow-xl">Call</a>
    <a href="index.html#appointment" class="flex-[2] rounded-full bg-sun py-3.5 text-center font-bold text-deep shadow-xl">Request appointment</a>
  </div>`;

  document.getElementById("site-header-slot").outerHTML = header;
  document.getElementById("site-footer-slot").outerHTML = footer;

  /* Header turns white after scrolling; progress bar follows scroll */
  const header$ = document.getElementById("site-header");
  const bar = document.getElementById("scroll-progress");
  const onScroll = () => {
    const scrolled = scrollY > 40;
    header$.classList.toggle("bg-white/90", scrolled);
    header$.classList.toggle("backdrop-blur-xl", scrolled);
    header$.classList.toggle("shadow-lg", scrolled);
    header$.classList.toggle("text-white", !scrolled);
    header$.classList.toggle("text-ink", scrolled);
    bar.style.width = (scrollY / (document.body.scrollHeight - innerHeight)) * 100 + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("mobile-menu");
  btn.onclick = () => { menu.hidden = !menu.hidden; btn.setAttribute("aria-expanded", String(!menu.hidden)); };
  menu.querySelectorAll("a").forEach((a) => (a.onclick = () => (menu.hidden = true)));
})();
