/* ==========================================================================
   BOTANICAL WATERCOLOR WEDDING INVITATION — LIGHTWEIGHT VANILLA JS
   Reads all content from window.INVITATION_DATA (data.js).
   Handles: data binding, slow-motion bow entrance gate, 60fps scroll parallax,
   live countdown, .ics calendar downloads, and ambient botanical petals.
   ========================================================================== */

(function () {
  "use strict";

  const data = window.INVITATION_DATA;
  if (!data) {
    console.error("Missing window.INVITATION_DATA. Ensure data.js is loaded before script.js.");
    return;
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function setOptionalText(selector, value) {
    const el = $(selector);
    if (!el) return;
    const text = (value || "").trim();
    el.textContent = text;
    el.hidden = !text;
  }

  function setText(selector, value) {
    const el = $(selector);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  }

  function escapeCsvCell(value) {
    const str = String(value ?? "");
    return `"${str.replace(/"/g, '""')}"`;
  }

  function partnerFullName(first, last) {
    return [first, last].filter(Boolean).join(" ").trim();
  }

  /* ------------------------------------------------------------------------
     1. Apply Theme Colors from data.js
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    if (!theme) return;
    const root = document.documentElement.style;
    const map = {
      parchment: "--parchment",
      parchmentLight: "--parchment-light",
      parchmentWarm: "--parchment-warm",
      surface: "--surface",
      border: "--border",
      borderSoft: "--border-soft",
      oliveDark: "--olive-dark",
      olivePrimary: "--olive-primary",
      oliveMuted: "--olive-muted",
      sageDark: "--sage-dark",
      sagePrimary: "--sage-primary",
      sageLight: "--sage-light",
      sageMist: "--sage-mist",
      goldAccent: "--gold-accent",
      slateAccent: "--slate-accent"
    };
    Object.entries(map).forEach(([key, cssVar]) => {
      if (theme[key]) root.setProperty(cssVar, theme[key]);
    });
  }

  /* ------------------------------------------------------------------------
     2. Populate All Content from data.js
     ------------------------------------------------------------------------ */
  function populateContent() {
    applyTheme(data.theme);

    // Document meta
    if (data.meta?.title) document.title = data.meta.title;
    const metaDesc = $('meta[name="description"]');
    if (metaDesc && data.meta?.description) metaDesc.setAttribute("content", data.meta.description);

    // Artwork paths (true transparent PNG cutouts)
    const setSrc = (sel, val) => {
      if (val) $$(sel).forEach((img) => { img.src = val; });
    };
    setSrc(".js-floral-img", data.assets?.floralCorner);
    setSrc(".js-cloud-left", data.assets?.cloudLeft);
    setSrc(".js-cloud-right", data.assets?.cloudRight);
    setSrc(".js-mtn-far", data.assets?.mountainsFar);
    setSrc(".js-mtn-mid", data.assets?.mountainsMid);
    setSrc(".js-meadow-img", data.assets?.meadowEmpty);
    setSrc(".js-groom-img", data.assets?.groomFigure);
    setSrc(".js-bride-img", data.assets?.brideFigure);
    setSrc(".js-angel-img", data.assets?.angelPetals);
    setSrc(".js-petal-bed-img", data.assets?.rosePetalBed);

    if (data.assets?.parchmentTexture) {
      document.body.style.backgroundImage = `
        radial-gradient(ellipse at 18% 12%, rgba(244, 228, 178, 0.45) 0%, transparent 56%),
        radial-gradient(ellipse at 85% 44%, rgba(143, 176, 178, 0.24) 0%, transparent 58%),
        linear-gradient(180deg, rgba(247, 243, 230, 0.90) 0%, rgba(242, 237, 220, 0.90) 55%, rgba(245, 240, 224, 0.95) 100%),
        url("${data.assets.parchmentTexture}")
      `;
      document.body.style.backgroundSize = "auto, auto, auto, 900px auto";
      document.body.style.backgroundRepeat = "no-repeat, no-repeat, no-repeat, repeat";
    }

    // Couple names & monogram
    const p1 = partnerFullName(data.couple.partner1First, data.couple.partner1Last);
    const p2 = partnerFullName(data.couple.partner2First, data.couple.partner2Last);
    $$(".js-partner1").forEach((el) => { el.textContent = p1; });
    $$(".js-partner2").forEach((el) => { el.textContent = p2; });
    $$(".js-amp").forEach((el) => { el.textContent = data.couple.ampersand || "&"; });
    setText("#gate-monogram", data.couple.monogram);

    // Gate copy
    setText("#gate-blessing", data.gate.blessing);
    setOptionalText("#gate-shlok", data.gate.shlok);
    setText("#gate-subtitle", data.gate.subtitle);
    setOptionalText("#gate-hint", data.gate.hint);
    setText("#gate-open-label", data.gate.buttonLabel);

    // Header navigation
    const navEl = $("#header-nav");
    if (navEl && Array.isArray(data.nav?.links)) {
      navEl.innerHTML = "";
      data.nav.links.forEach((link, idx) => {
        if (idx > 0) {
          const sep = document.createElement("span");
          sep.className = "nav-ornament";
          sep.setAttribute("aria-hidden", "true");
          sep.textContent = "✦";
          navEl.appendChild(sep);
        }
        const a = document.createElement("a");
        a.href = link.href;
        a.textContent = link.label;
        navEl.appendChild(a);
      });
    }
    const headerCta = $("#header-cta");
    if (headerCta && data.nav?.ctaLabel) {
      headerCta.textContent = data.nav.ctaLabel;
      if (data.nav.ctaHref) headerCta.href = data.nav.ctaHref;
    }

    // Hero intro & revealed card
    setText("#hero-blessing-text", data.hero.blessingPill);
    setText("#hero-eyebrow", data.hero.eyebrow);
    setOptionalText("#hero-shlok", data.hero.shlokLine);
    setText("#hero-invitation", data.hero.invitationLine);
    const scrollPromptEl = $("#scroll-prompt");
    if (scrollPromptEl && data.hero.scrollPrompt) {
      scrollPromptEl.setAttribute("aria-label", data.hero.scrollPrompt);
    }
    setText("#card-date-day", data.hero.cardDateDay);
    setText("#card-date-month", data.hero.cardDateMonth);
    setText("#card-date-year", data.hero.cardDateYear);
    setText("#card-time-text", data.hero.cardTimeText);
    setOptionalText("#card-venue-name", data.hero.cardVenueName);
    setOptionalText("#card-venue-address", data.hero.cardVenueAddress);
    const venueWrap = $(".reveal-venue");
    if (venueWrap) {
      venueWrap.hidden = !data.hero.cardVenueName && !data.hero.cardVenueAddress;
    }
    setText("#explore-btn span", data.hero.exploreLabel);

    // Quick schedule summary pill
    const qsWrap = $("#hero-quick-schedule");
    if (qsWrap && Array.isArray(data.hero.quickSchedule)) {
      qsWrap.innerHTML = "";
      data.hero.quickSchedule.forEach((item) => {
        const span = document.createElement("span");
        span.className = "quick-schedule-item";
        const strong = document.createElement("strong");
        strong.textContent = `${item.label}:`;
        const val = document.createElement("span");
        val.textContent = item.value;
        span.append(strong, val);
        qsWrap.appendChild(span);
      });
    }

    // Countdown labels
    if (data.hero.countdownLabels) {
      setText("#cd-days-label", data.hero.countdownLabels.days);
      setText("#cd-hours-label", data.hero.countdownLabels.hours);
      setText("#cd-mins-label", data.hero.countdownLabels.minutes);
      setText("#cd-secs-label", data.hero.countdownLabels.seconds);
    }

    // Family blessings
    setText("#blessings-eyebrow", data.blessings.eyebrow);
    setText("#blessings-heading", data.blessings.heading);
    setOptionalText("#blessings-shlok", data.blessings.shlok);
    setText("#blessings-awaiting-heading", data.blessings.awaitingHeading);

    const blessingsGrid = $("#blessings-grid");
    if (blessingsGrid && Array.isArray(data.blessings.cards)) {
      blessingsGrid.innerHTML = "";
      data.blessings.cards.forEach((card) => {
        const article = document.createElement("article");
        article.className = "blessing-card";

        const label = document.createElement("p");
        label.className = "mini-label";
        label.textContent = card.label;

        const names = document.createElement("p");
        names.className = "blessing-names";
        // Split cleanly on " & " so two-person elder/parent names stack gracefully with zero single-word orphans
        const parts = String(card.names || "").split(" & ");
        if (parts.length === 2) {
          const line1 = document.createElement("span");
          line1.className = "blessing-name-line";
          line1.textContent = parts[0].trim();

          const line2 = document.createElement("span");
          line2.className = "blessing-name-line";
          const amp = document.createElement("span");
          amp.className = "blessing-name-amp";
          amp.textContent = "& ";
          line2.append(amp, document.createTextNode(parts[1].trim()));

          names.append(line1, line2);
        } else {
          names.textContent = card.names;
        }

        const relation = document.createElement("p");
        relation.className = "blessing-relation";
        relation.textContent = card.relation;

        article.append(label, names, relation);
        blessingsGrid.appendChild(article);
      });
    }

    const awaitingGrid = $("#blessings-awaiting-grid");
    if (awaitingGrid && Array.isArray(data.blessings.awaitingColumns)) {
      awaitingGrid.innerHTML = "";
      data.blessings.awaitingColumns.forEach((colLines) => {
        const col = document.createElement("div");
        col.className = "awaiting-col";
        colLines.forEach((line) => {
          const p = document.createElement("p");
          p.textContent = line;
          col.appendChild(p);
        });
        awaitingGrid.appendChild(col);
      });
    }

    // Events cards
    setText("#events-heading", data.events.heading);
    setOptionalText("#events-shlok", data.events.shlok);
    setText("#events-subtitle", data.events.subtitle);
    renderEvents();

    // Footer copy
    setOptionalText("#footer-shlok", data.footer.shlok);
    setText("#footer-date-line", data.footer.dateLine);
    setText("#footer-replay-label", data.footer.replayLabel);
  }

  /* ------------------------------------------------------------------------
     3. Render Event Cards + .ics Calendar Download
     ------------------------------------------------------------------------ */
  function createSvgIcon(pathMarkup, className = "event-meta-icon") {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.7");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = pathMarkup;
    return svg;
  }

  function downloadICS(eventItem) {
    const cal = eventItem.calendar;
    if (!cal) return;
    const uid = `${eventItem.id || "event"}-${Date.now()}@invitation`;
    const dtStamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Wedding Invitation//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${cal.startUTC}`,
      `DTEND:${cal.endUTC}`,
      `SUMMARY:${cal.title}`,
      `LOCATION:${cal.location}`,
      `DESCRIPTION:${cal.description}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ];
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(eventItem.id || "wedding-event").toLowerCase()}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderEvents() {
    const grid = $("#events-grid");
    if (!grid || !Array.isArray(data.events?.items)) return;
    grid.innerHTML = "";

    const ICONS = {
      calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
      clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
      pin: '<path d="M21 10c0 6.5-9 12-9 12s-9-5.5-9-12a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/>',
      nav: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
      plus: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="12" y1="14" x2="12" y2="18"/><line x1="10" y1="16" x2="14" y2="16"/>'
    };

    data.events.items.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "event-card reveal-on-scroll";
      card.style.transitionDelay = `${index * 90}ms`;

      // Media header
      const media = document.createElement("div");
      media.className = "event-media";
      const img = document.createElement("img");
      img.className = "event-img";
      img.src = item.image;
      img.alt = item.imageAlt || item.title;
      img.loading = "lazy";
      const fade = document.createElement("div");
      fade.className = "event-media-fade";
      fade.setAttribute("aria-hidden", "true");
      media.append(img, fade);

      if (item.dayTag) {
        const tag = document.createElement("span");
        tag.className = "event-tag";
        tag.textContent = item.dayTag;
        media.appendChild(tag);
      }

      // Card body
      const body = document.createElement("div");
      body.className = "event-body";

      const title = document.createElement("h4");
      title.className = "event-title";
      title.textContent = item.title;

      const desc = document.createElement("p");
      desc.className = "event-desc";
      desc.textContent = item.description;

      const box = document.createElement("div");
      box.className = "event-details-box";

      // Date row
      const dateRow = document.createElement("div");
      dateRow.className = "event-meta-row";
      dateRow.append(createSvgIcon(ICONS.calendar), Object.assign(document.createElement("span"), { textContent: item.dateLabel }));

      // Time row
      const timeRow = document.createElement("div");
      timeRow.className = "event-meta-row";
      timeRow.append(createSvgIcon(ICONS.clock), Object.assign(document.createElement("span"), { textContent: item.timeLabel }));

      // Venue row
      const venueRow = document.createElement("div");
      venueRow.className = "event-meta-row";
      const venueText = document.createElement("div");
      const vName = document.createElement("span");
      vName.className = "event-venue-name";
      vName.textContent = item.venueName;
      const vAddr = document.createElement("span");
      vAddr.className = "event-venue-addr";
      vAddr.textContent = item.venueAddress;
      venueText.append(vName, vAddr);

      if (item.mapUrl) {
        const mapLink = document.createElement("a");
        mapLink.className = "event-map-link";
        mapLink.href = item.mapUrl;
        mapLink.target = "_blank";
        mapLink.rel = "noopener noreferrer";
        mapLink.append(
          createSvgIcon(ICONS.nav, "btn-icon"),
          Object.assign(document.createElement("span"), { textContent: "Open Location in Maps" })
        );
        venueText.appendChild(mapLink);
      }

      venueRow.append(createSvgIcon(ICONS.pin), venueText);
      box.append(dateRow, timeRow, venueRow);

      body.append(title, desc, box);

      if (item.addToCalendar && item.calendar) {
        const calBtn = document.createElement("button");
        calBtn.type = "button";
        calBtn.className = "btn btn-primary btn-full event-cal-btn";
        calBtn.append(
          createSvgIcon(ICONS.plus, "btn-icon"),
          Object.assign(document.createElement("span"), { textContent: "Add to Calendar" })
        );
        calBtn.addEventListener("click", () => downloadICS(item));
        body.appendChild(calBtn);
      }

      card.append(media, body);
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     4. Folded-Card Wax-Seal Gate (Open & Replay)
     ------------------------------------------------------------------------ */
  function setupGate() {
    const gate = $("#invitation-gate");
    const sealBtn = $("#gate-seal-btn");
    const openBtn = $("#gate-open-btn");
    const replayBtn = $("#replay-gate-btn");
    if (!gate) return;

    function openGate() {
      if (gate.classList.contains("is-opening")) return;
      gate.classList.add("is-opening");
      document.body.classList.remove("gate-locked");
      window.startBackgroundMusic?.();
      setTimeout(() => {
        gate.classList.add("is-hidden");
        updateParallax(true);
      }, 2450);
    }

    function replayGate() {
      window.scrollTo({ top: 0, behavior: "auto" });
      gate.classList.remove("is-hidden", "is-opening");
      document.body.classList.add("gate-locked");
      updateParallax(true);
      setTimeout(() => sealBtn?.focus(), 120);
    }

    sealBtn?.addEventListener("click", openGate);
    openBtn?.addEventListener("click", openGate);
    replayBtn?.addEventListener("click", replayGate);
  }

  /* ------------------------------------------------------------------------
     5. Frame-Rate-Independent Scroll-Driven Parallax (dt-Normalized Lerp)
     ------------------------------------------------------------------------ */
  const parallaxStage = $("#hero");
  const siteHeader = $("#site-header");
  const introPhase = $(".hero-phase-intro");
  const revealPhase = $(".hero-phase-reveal");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let targetProgress = 0;
  let currentProgress = 0;
  let rafId = null;
  let lastFrameTime = 0;

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function applyProgress(progress) {
    // S-curve easings so every stage motion accelerates & settles organically
    const meetEase = smoothstep(0, 0.58, progress);
    const ringEase = smoothstep(0.42, 0.64, progress);
    const introEase = 1 - smoothstep(0, 0.34, progress);
    const appearEase = smoothstep(0.14, 0.28, progress);
    const unrollEase = smoothstep(0.20, 0.64, progress);

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--scroll-p", progress.toFixed(4));
    rootStyle.setProperty("--meet-eased", meetEase.toFixed(4));
    rootStyle.setProperty("--ring-eased", ringEase.toFixed(4));
    rootStyle.setProperty("--intro-eased", introEase.toFixed(4));
    rootStyle.setProperty("--appear-eased", appearEase.toFixed(4));
    rootStyle.setProperty("--unroll-eased", unrollEase.toFixed(4));

    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", progress > 0.14 || window.scrollY > 90);
    }
    if (introPhase) {
      introPhase.classList.toggle("is-inactive", progress > 0.28);
    }
    if (revealPhase) {
      revealPhase.classList.toggle("is-active", progress > 0.42);
    }
  }

  function stepParallax(now) {
    rafId = null;
    if (!parallaxStage || reducedMotionQuery.matches) return;

    const dt = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.05) : 1 / 60;
    lastFrameTime = now;

    const diff = targetProgress - currentProgress;
    if (Math.abs(diff) < 0.00035) {
      currentProgress = targetProgress;
      lastFrameTime = 0;
      applyProgress(currentProgress);
      return;
    }

    // Consistent exponential inertia across 60Hz, 120Hz, and 144Hz displays
    const damp = 1 - Math.exp(-15 * dt);
    currentProgress += diff * damp;
    applyProgress(currentProgress);
    rafId = window.requestAnimationFrame(stepParallax);
  }

  function updateParallax(immediate = false) {
    if (!parallaxStage || reducedMotionQuery.matches) return;
    const rect = parallaxStage.getBoundingClientRect();
    const scrollable = Math.max(parallaxStage.offsetHeight - window.innerHeight, 1);
    const raw = -rect.top / scrollable;
    targetProgress = Math.max(0, Math.min(1, raw));

    if (immediate) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastFrameTime = 0;
      currentProgress = targetProgress;
      applyProgress(currentProgress);
      return;
    }

    if (!rafId) {
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(stepParallax);
    }
  }

  window.addEventListener("scroll", () => updateParallax(false), { passive: true });
  window.addEventListener("resize", () => updateParallax(true), { passive: true });

  /* ------------------------------------------------------------------------
     6. Scroll-Triggered Reveal Observer for Lower Sections
     ------------------------------------------------------------------------ */
  function setupRevealObserver() {
    const targets = $$(".reveal-on-scroll");
    if (!targets.length) return;

    if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Live Countdown Timer
     ------------------------------------------------------------------------ */
  function setupCountdown() {
    const targetMs = Date.parse(data.hero.countdownTargetISO);
    const daysEl = $("#cd-days");
    const hoursEl = $("#cd-hours");
    const minsEl = $("#cd-mins");
    const secsEl = $("#cd-secs");
    const gridEl = $("#countdown");
    const doneEl = $("#countdown-done");

    if (!Number.isFinite(targetMs) || !daysEl) return;

    function pad(n) {
      return String(Math.max(0, Math.floor(n))).padStart(2, "0");
    }

    function tick() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        if (gridEl) gridEl.hidden = true;
        if (doneEl) {
          doneEl.hidden = false;
          doneEl.textContent = data.hero.countdownDoneMessage || "Welcome to the celebration!";
        }
        return false;
      }

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      daysEl.textContent = String(days).padStart(2, "0");
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(mins);
      secsEl.textContent = pad(secs);
      return true;
    }

    if (tick()) {
      const intervalId = setInterval(() => {
        if (!tick()) clearInterval(intervalId);
      }, 1000);
    }
  }

  /* ------------------------------------------------------------------------
     8. Subtle Rose-Petal Shower (From Angel Border Down to Bottom Petal Bed)
     ------------------------------------------------------------------------ */
  function setupAmbientPetals() {
    if (reducedMotionQuery.matches) return;
    const layer = $("#rose-shower") || $("#ambient-petals");
    if (!layer) return;

    const petalColors = [
      { fill: "#9B2938", stroke: "#751B27" }, // deep crimson rose
      { fill: "#BA4452", stroke: "#8D2A37" }, // rich maroon-rose
      { fill: "#D47A84", stroke: "#B55D67" }, // dusty rose
      { fill: "#ECC0C6", stroke: "#D59FA7" }  // soft blush petal
    ];

    const shapes = petalColors.map((c, idx) =>
      idx % 2 === 0
        ? `<svg width="20" height="22" viewBox="0 0 24 26" fill="none"><path d="M12 2C18 5.2 21.5 11.5 18.8 18.5C16.5 23.8 10.5 24.5 6.8 20.5C2.5 16 4.2 7.4 12 2Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="0.6" opacity="0.88"/></svg>`
        : `<svg width="17" height="19" viewBox="0 0 22 24" fill="none"><path d="M11 2.5C16.8 4.2 19.5 11.2 16 17.5C13.2 22.2 7.5 21.8 4.8 17.2C1.8 12.2 4.5 5.2 11 2.5Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="0.5" opacity="0.84"/></svg>`
    );

    const flowEl = layer.parentElement;
    const leftAngel = $(".angel-left");
    const rightAngel = $(".angel-right");
    const count = window.innerWidth < 640 ? 20 : 30;
    layer.innerHTML = "";

    const petals = [];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "rose-petal";
      el.innerHTML = shapes[i % shapes.length];
      const fromLeft = i % 2 === 0;
      // Spread factor: some stream straight down under hands, others drift gently across the center!
      const spread = (Math.random() - 0.15) * (fromLeft ? 1 : -1);
      el.dataset.side = fromLeft ? "left" : "right";
      el.dataset.jitterX = String((Math.random() - 0.5) * 22);
      el.dataset.jitterY = String((Math.random() - 0.5) * 18);
      el.dataset.spread = String(spread);
      el.style.animationDuration = `${9.5 + Math.random() * 9.5}s`;
      el.style.animationDelay = `${-Math.random() * 19}s`;
      el.style.setProperty("--petal-sway", `${(Math.random() - 0.5) * 44}px`);
      el.style.setProperty("--petal-rot", `${(fromLeft ? 1 : -1) * (150 + Math.random() * 230)}deg`);
      el.style.setProperty("--petal-opacity", (0.46 + Math.random() * 0.26).toFixed(2));
      layer.appendChild(el);
      petals.push(el);
    }

    function positionHandEmitters() {
      const flowRect = flowEl?.getBoundingClientRect();
      if (!flowRect || !flowRect.width) return;
      const totalH = Math.max(flowEl.offsetHeight || 1900, 1200);

      const fallbackL = { x: flowRect.width * 0.15, y: 95 };
      const fallbackR = { x: flowRect.width * 0.85, y: 95 };

      let originL = fallbackL;
      if (leftAngel) {
        const lr = leftAngel.getBoundingClientRect();
        if (lr.width > 0) {
          // Left angel's cupped hands sit at ~82% across width and ~38% down height
          originL = {
            x: (lr.left - flowRect.left) + lr.width * 0.82,
            y: (lr.top - flowRect.top) + lr.height * 0.38
          };
        }
      }

      let originR = fallbackR;
      if (rightAngel) {
        const rr = rightAngel.getBoundingClientRect();
        if (rr.width > 0) {
          // Mirrored right angel's cupped hands sit at ~18% across width and ~38% down height
          originR = {
            x: (rr.left - flowRect.left) + rr.width * 0.18,
            y: (rr.top - flowRect.top) + rr.height * 0.38
          };
        }
      }

      const maxInwardDrift = flowRect.width * 0.42;
      petals.forEach((el) => {
        const isLeft = el.dataset.side === "left";
        const base = isLeft ? originL : originR;
        const jx = parseFloat(el.dataset.jitterX) || 0;
        const jy = parseFloat(el.dataset.jitterY) || 0;
        const spread = parseFloat(el.dataset.spread) || 0;

        el.style.left = `${(base.x + jx).toFixed(1)}px`;
        el.style.top = `${Math.max(12, base.y + jy).toFixed(1)}px`;
        el.style.setProperty("--fall-dist", `${Math.max(700, totalH - base.y - 44).toFixed(0)}px`);
        el.style.setProperty("--petal-drift", `${(spread * maxInwardDrift).toFixed(0)}px`);
      });
    }

    positionHandEmitters();
    window.addEventListener("resize", positionHandEmitters, { passive: true });
    window.addEventListener("load", positionHandEmitters, { once: true });
    if ("ResizeObserver" in window && flowEl) {
      const ro = new ResizeObserver(positionHandEmitters);
      ro.observe(flowEl);
      if (leftAngel) ro.observe(leftAngel);
    }
    if (leftAngel && !leftAngel.complete) {
      leftAngel.addEventListener("load", positionHandEmitters, { once: true });
    }
  }

  /* ------------------------------------------------------------------------
     9. Background Music (Starts on Bow Untie + Subtle Mute/Unmute Toggle)
     ------------------------------------------------------------------------ */
  function setupBackgroundMusic() {
    const audio = $("#bg-music");
    const toggle = $("#music-toggle");
    if (!audio || !data.music?.src) return;

    audio.src = data.music.src;
    audio.volume = typeof data.music.volume === "number" ? data.music.volume : 0.45;
    let audioAvailable = true;

    function syncToggle() {
      if (!toggle || !audioAvailable) return;
      toggle.hidden = false;
      const playing = !audio.paused && !audio.ended;
      toggle.classList.toggle("is-playing", playing);
      toggle.setAttribute("aria-pressed", String(playing));
    }

    audio.addEventListener("error", () => {
      audioAvailable = false;
      if (toggle) toggle.hidden = true;
    });
    audio.addEventListener("play", syncToggle);
    audio.addEventListener("pause", syncToggle);

    window.startBackgroundMusic = function () {
      if (!audioAvailable) return;
      audio.play().then(syncToggle).catch(() => {
        syncToggle();
      });
    };

    toggle?.addEventListener("click", () => {
      if (!audioAvailable) return;
      if (audio.paused) {
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  populateContent();
  setupBackgroundMusic();
  setupGate();
  setupRevealObserver();
  setupCountdown();
  setupAmbientPetals();
  updateParallax(true);
})();
