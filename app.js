const CMS_TABS = [
  {
    id: "pa",
    label: "Cabin, IFE & PA",
    title: "Cabin audio, safety briefings, and passenger screen power",
    desc: "Control passenger seatback and bulkhead displays from the forward galley terminal, run boarding music and safety briefings, and trigger crew PA announcements",
    img: "assets/images/cms-cabin-pa.jpg",
    bullets: [
      "Switch all passenger seatback and bulkhead IFE screens on or off in one tap",
      "Retract and stow all 40 deployed Business Class pop-out monitors simultaneously",
      "Launch or mute the safety video or visual safety slideshow in Auto or Manual mode",
      "Play boarding music with loop control and 5 predefined crew PA announcements",
      "Cockpit door acoustic attenuation (40% open, 0% closed) with pedestal ACP PA monitoring",
      "Automatically pauses passenger media while safety briefings or crew PA play"
    ]
  },
  {
    id: "water",
    label: "Water & waste",
    title: "Potable water and waste tanks scaled to flight duration",
    desc: "Monitor potable water draw and waste tank accumulation scaled to your planned flight time, with one-tap turnaround servicing on the ground",
    img: "assets/images/cms-water-waste.jpg",
    bullets: [
      "Potable water consumption and waste tank levels progress over the duration of the flight",
      "Ground service controls refill potable water to 100% and drain waste tanks to 0%",
      "Gate-to-gate cabin Wi-Fi link indicator"
    ]
  },
  {
    id: "doors",
    label: "Doors & climate",
    title: "Boeing 777 doors and 3-zone cabin climate",
    desc: "Check every cabin door slide state, zone temperature target, and class divider curtain from an overhead fuselage diagram",
    img: "assets/images/cms-doors-climate.jpg",
    bullets: [
      "Live state for all cabin doors (1L–5R): Armed, Disarmed, or Open",
      "Forward, Mid, and Aft cabin zone temperature readout and trim control",
      "Class divider curtain controls and active cabin lighting scene summary"
    ]
  },
  {
    id: "pin",
    label: "Crew PIN lock",
    title: "PIN-locked terminal with live cabin status summary",
    desc: "Lock the galley CMS behind a 4-digit crew PIN while keeping active lighting, door status, IFE power, and cabin services readable at a glance",
    img: "assets/images/cms-pinpad.jpg",
    bullets: [
      "Manual Lock / Off control plus automatic inactivity lock after crew adjustments",
      "Displays live cabin lighting, door states, seatback IFE power, and active services while locked"
    ]
  },
  {
    id: "security",
    label: "Crew guide",
    title: "In-sim crew operations reference manual",
    desc: "Consult a built-in reference guide directly on the galley screen explaining every CMS control and status indicator",
    img: "assets/images/cms-crew-guide.jpg",
    bullets: [
      "Section-by-section reference for Cabin & PA, lighting scenes, Doors / Climate, and Maintenance",
      "Documents red and amber indicator thresholds, auto-brightness, and media pause behavior"
    ]
  }
];

const IFE_TABS = [
  {
    id: "home",
    label: "Home dashboard",
    title: "Airline seatback home dashboard",
    desc: "Each passenger display wakes from the airline welcome screen into a structured home view combining route progress, media, news, dining, and games",
    img: "assets/images/ife-home-bento.jpg",
    imgA350: "assets/images/a350/ife-home.jpg",
    bullets: [
      "Live origin-to-destination progress bar and arrival weather summary",
      "Direct entry cards for cinema, music playlists, world news, and seatback games",
      "One-tap access to inflight dining, cabin Wi-Fi status, and phone or tablet QR pairing"
    ]
  },
  {
    id: "flight",
    label: "Flight info & map",
    title: "Flight telemetry, moving map, and destination guide",
    desc: "Driven by live aircraft telemetry and your SimBrief flight plan across four flight information views",
    img: "assets/images/ife-flight-data.jpg",
    imgA350: "assets/images/a350/ife-moving-map.jpg",
    bullets: [
      "Flight Data: live heading, altitude, ground speed, outside air temperature, time flown, and time remaining",
      "Moving Map: SimBrief route plotted over a live day-night solar terminator",
      "Flying Over: real-time country and region callouts along your track",
      "Destination Guide: local time offset, currency, city overview, and 4-day weather forecast"
    ]
  },
  {
    id: "dest",
    label: "Bulkhead & arrival",
    title: "Cabin bulkhead monitors and arrival briefings",
    desc: "Cabin wall monitors cycle automatically through route progress, moving maps, and destination weather briefings",
    img: "assets/images/ife-bulkhead-destination.jpg",
    imgA350: "assets/images/a350/bulkhead-arrival.jpg",
    bullets: [
      "Hands-free Flight Info rotation formatted for cabin bulkhead displays",
      "Destination photography, currency, time zone offset, and multi-day forecast",
      "Updates automatically during diversions or return-to-origin flights"
    ]
  },
  {
    id: "news",
    label: "World news",
    title: "Live news reader at cruise altitude",
    desc: "Browse live headlines and full articles on the seatback display across six editorial desks",
    img: "assets/images/ife-world-news.jpg",
    imgA350: "assets/images/a350/ife-world-news.jpg",
    bullets: [
      "Desks for Daily Brief, World, Business & Economy, Science & Tech, Health, and Sport",
      "Includes featured lead story, most-read list, and historical notes",
      "Typeset article reader tuned for seatback viewing distance"
    ]
  },
  {
    id: "games",
    label: "8 games",
    title: "Eight built-in touch games",
    desc: "Pass long oceanic sectors with eight touch games running natively on the seatback display",
    img: "assets/images/ife-games.jpg",
    imgA350: "assets/images/a350/ife-games.jpg",
    bullets: [
      "Flight Wordle (5-letter aviation word puzzle) and 10-question Aviation Quiz",
      "2048 number puzzle and Storm-Cell Minesweeper",
      "Connect Four, Tic-Tac-Toe, Memory pairs, and Aviation Hangman"
    ]
  },
  {
    id: "onboard",
    label: "Dining & aircraft specs",
    title: "Inflight dining menu and aircraft reference",
    desc: "Browse meal and beverage courses, send cabin service requests, and read variant-specific specifications for the 777 or the A350",
    img: "assets/images/ife-aircraft.jpg",
    bullets: [
      "Adapts airframe dimensions, engine data, and range to the active variant: 777-200ER, 777-300ER, A350-900, or A350-1000",
      "Main courses, beverages, and snacks with crew request dispatch",
      "Quick controls for seat reading light, flight attendant call, auto-brightness, and volume"
    ]
  }
];

const LIGHT_THEMES = [
  {
    id: "starlight",
    img: "assets/images/econ-starlight-wide.jpg",
    caption: "Starlight ceiling — configurable in CMS to Auto (cruise and night), Always On, or Off"
  },
  {
    id: "midnight",
    img: "assets/images/lighting-midnight-twilight.jpg",
    caption: "Midnight Twilight — deep indigo and muted violet cruise wash with Starlight ceiling"
  },
  {
    id: "sunset",
    img: "assets/images/lighting-golden-sunset.jpg",
    caption: "Golden Sunset — warm amber sidewall illumination with Starlight ceiling"
  },
  {
    id: "pacific",
    img: "assets/images/lighting-pacific-dusk.jpg",
    caption: "Pacific Dusk — horizon teal and warm gold wash across the cabin"
  }
];

const CMS_NOTIF_SHOTS = [
  {
    id: "doors-red",
    label: "Red · Doors open",
    src: "assets/images/cms-notif-doors-red.jpg",
    caption: "Red critical indicator on Doors / Climate while doors 1L, 2L, and 4R are open, paired with an amber Cabin & PA dot during boarding music"
  },
  {
    id: "dot-yellow",
    label: "Amber · Active audio",
    src: "assets/images/cms-notif-dot-yellow.jpg",
    caption: "Amber active-service indicator on Cabin & PA while boarding music, safety briefing, or crew PA is playing"
  },
  {
    id: "wake-yellow",
    label: "Standby · Amber bar",
    src: "assets/images/cms-notif-wake-yellow.jpg",
    caption: "Standby screen — amber wake bar signals an active cabin service or maintenance threshold while the panel sleeps"
  },
  {
    id: "pin-yellow",
    label: "PIN lock · Amber",
    src: "assets/images/cms-notif-pin-yellow.jpg",
    caption: "Crew PIN lock screen — displays active boarding music, PA, or safety briefing state without unlocking"
  },
  {
    id: "wake-both",
    label: "Standby · Red + amber",
    src: "assets/images/cms-notif-wake-both.jpg",
    caption: "Standby screen — split red-amber wake bar indicates both a critical alert and an active service simultaneously"
  },
  {
    id: "pin-both",
    label: "PIN lock · Red + amber",
    src: "assets/images/cms-notif-pin-both.jpg",
    caption: "Crew PIN lock screen — lists critical open doors (1L, 2L, 4R) in red alongside active amber service state"
  }
];

const MOBILE_SHOTS = [
  { src: "assets/images/mobile-simmer-flight.jpg", label: "Flight Simmer Mode", title: "Flight Simmer Mode — SID/STAR, runways, METAR, and flight profile" },
  { src: "assets/images/mobile-mode-switch.jpg", label: "Modes & themes", title: "Mobile settings — switch between Passenger and Flight Simmer modes plus dark or light theme" },
  { src: "assets/images/mobile-pax-flight.jpg", label: "Passenger flight info", title: "Passenger Mode — route progress, local times, and live telemetry" },
  { src: "assets/images/mobile-dark-map.jpg", label: "Dark route map", title: "Interactive dark terrain map with live aircraft position" },
  { src: "assets/images/mobile-light-map.jpg", label: "Light route map", title: "Light theme — full origin-to-destination route map" },
  { src: "assets/images/mobile-dining.jpg", label: "Inflight dining", title: "Inflight dining and drinks — browse and order from your phone" },
  { src: "assets/images/mobile-entertainment.jpg", label: "Media, games & news", title: "Mobile entertainment hub — movies, music, games, and live news" }
];

const GALLERY_ITEMS = [
  { cat: "cabin", src: "assets/images/biz-popout-closeup.jpg", title: "Business Class pop-out monitor deployed at seat 7A" },
  { cat: "cabin", src: "assets/images/biz-suite-dual.jpg", title: "Business Class suite — deployed screen and movie catalog" },
  { cat: "cabin", src: "assets/images/biz-popout-compartment.jpg", title: "Business Class monitor side console compartment" },
  { cat: "cabin", src: "assets/images/biz-cabin-wide.jpg", title: "Business Class cabin with active pop-out monitors" },
  { cat: "cabin", src: "assets/images/econ-starlight-wide.jpg", title: "Economy cabin under Starlight ceiling" },
  { cat: "cabin", src: "assets/images/econ-sunset-wide.jpg", title: "Economy cabin in Golden Sunset lighting" },
  { cat: "cms", src: "assets/images/cms-cabin-pa-purple.jpg", title: "Forward galley CMS and Starlight cabin overview" },
  { cat: "cms", src: "assets/images/pa-knob-sound.jpg", title: "Cockpit ACP PA receiver knob — monitor cabin PA and media from the flight deck" },
  { cat: "cms", src: "assets/images/cms-lockscreen.jpg", title: "CMS — purser station standby screen" },
  { cat: "cms", src: "assets/images/cms-doors-climate.jpg", title: "CMS — live Boeing 777 door states and 3-zone cabin climate" },
  { cat: "cms", src: "assets/images/cms-water-waste.jpg", title: "CMS — potable water and waste tanks with ground servicing" },
  { cat: "cms", src: "assets/images/cms-notif-doors-red.jpg", title: "CMS alert — red critical open doors and amber service dot" },
  { cat: "cms", src: "assets/images/cms-notif-wake-both.jpg", title: "CMS standby — combined red and amber alert wake bar" },
  { cat: "ife", src: "assets/images/ife-home-bento.jpg", title: "Seatback IFE — passenger home dashboard" },
  { cat: "ife", src: "assets/images/ife-flight-data.jpg", title: "Seatback IFE — live flight data and telemetry" },
  { cat: "ife", src: "assets/images/ife-bulkhead-destination.jpg", title: "Bulkhead monitor — destination guide and forecast" },
  { cat: "ife", src: "assets/images/ife-bulkhead-flight.jpg", title: "Bulkhead monitor — live flight telemetry" },
  { cat: "ife", src: "assets/images/ife-world-news.jpg", title: "Seatback IFE — live world news reader" },
  { cat: "ife", src: "assets/images/ife-games.jpg", title: "Seatback IFE — 8 built-in touch games" },
  { cat: "ife", src: "assets/images/ife-settings.jpg", title: "Seatback IFE — reading light, attendant call, and display settings" },
  { cat: "ife", src: "assets/images/ife-simmer-mode.jpg", title: "Seatback IFE — Flight Simmer Mode and SimBrief sync" },
  { cat: "app", src: "assets/images/nskyapp-airlines.jpg", title: "NSkyApp — per-airline logo, accent color, safety video, and PA audio" },
  { cat: "app", src: "assets/images/nskyapp-library.jpg", title: "NSkyApp — drag-and-drop local movies and music library" },
  { cat: "app", src: "assets/images/nskyapp-settings.jpg", title: "NSkyApp — safety briefing rules, package repair, and mobile QR" },
  { cat: "app", src: "assets/images/mobile-simmer-flight.jpg", title: "Mobile companion — Flight Simmer Mode" },

  // Airbus A350
  { cat: "cabin", ac: "a350", src: "assets/images/a350/cabin-business-night.jpg", title: "A350 Business Class cabin at night with the seat displays on" },
  { cat: "cabin", ac: "a350", src: "assets/images/a350/cabin-economy-night.jpg", title: "A350 Economy cabin at night with seatback IFE and welcome screens" },
  { cat: "cabin", ac: "a350", src: "assets/images/a350/flight-deck-pedestal.jpg", title: "A350 flight deck pedestal and MCDU keyboards" },
  { cat: "cms", ac: "a350", src: "assets/images/a350/fap-cabin-lighting.jpg", title: "A350 FAP — Cabin Lighting page with Auto mode and 6 brightness scenes" },
  { cat: "cms", ac: "a350", src: "assets/images/a350/fap-cabin-services.jpg", title: "A350 FAP — Cabin Services page: seat IFE, boarding music, safety briefing, and PA" },
  { cat: "cms", ac: "a350", src: "assets/images/a350/fap-water-waste.jpg", title: "A350 FAP — potable water and waste tanks with ground service" },
  { cat: "ife", ac: "a350", src: "assets/images/a350/ife-home.jpg", title: "A350 seatback IFE — passenger home dashboard" },
  { cat: "ife", ac: "a350", src: "assets/images/a350/ife-moving-map.jpg", title: "A350 seatback IFE — moving map over North America" },
  { cat: "ife", ac: "a350", src: "assets/images/a350/ife-games.jpg", title: "A350 seatback IFE — 8 built-in touch games" },
  { cat: "ife", ac: "a350", src: "assets/images/a350/ife-world-news.jpg", title: "A350 seatback IFE — live world news reader" },
  { cat: "ife", ac: "a350", src: "assets/images/a350/ife-pair-device.jpg", title: "A350 seatback IFE — QR code to pair a phone or tablet" },
  { cat: "ife", ac: "a350", src: "assets/images/a350/bulkhead-arrival.jpg", title: "A350 bulkhead monitor — destination guide before arrival" },
  { cat: "ife", ac: "a350", src: "assets/images/a350/bulkhead-moving-map.jpg", title: "A350 bulkhead monitor — live moving map" }
];

document.addEventListener("DOMContentLoaded", () => {
  // Sticky navbar scroll state + mobile menu
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  }, { passive: true });

  if (navToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    };
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", closeMenu)
    );
    document.addEventListener("click", (e) => {
      if (navLinks.classList.contains("open") && !navbar.contains(e.target)) {
        closeMenu();
      }
    });
  }

  // Keyboard activation helper for zoomable non-button frames
  function bindZoomable(el, handler) {
    if (!el) return;
    if (el.tagName !== "BUTTON" && !el.hasAttribute("tabindex")) {
      el.setAttribute("tabindex", "0");
      el.setAttribute("role", "button");
    }
    el.addEventListener("click", handler);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handler();
      }
    });
  }

  // Lightbox controller
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-cap");
  let lbList = [];
  let lbIndex = 0;

  function openLightbox(src, title, customList) {
    if (customList && customList.length) {
      lbList = customList;
    } else {
      // Step through the zoomable images that are visible on the current aircraft page
      const visible = Array.prototype.slice
        .call(document.querySelectorAll("[data-zoom]"))
        .filter((el) => el.offsetParent !== null)
        .map((el) => ({ src: el.getAttribute("data-zoom"), title: el.getAttribute("data-title") || "" }));
      if (visible.length) lbList = visible;
    }
    const found = lbList.findIndex((x) => x.src === src);
    lbIndex = found >= 0 ? found : 0;
    lbImg.src = src;
    lbCap.textContent = title || "";
    lb.classList.add("open");
  }

  function stepLightbox(dir) {
    if (!lbList.length) return;
    lbIndex = (lbIndex + dir + lbList.length) % lbList.length;
    lbImg.src = lbList[lbIndex].src;
    lbCap.textContent = lbList[lbIndex].title || "";
  }

  document.getElementById("lb-close").addEventListener("click", () => lb.classList.remove("open"));
  document.getElementById("lb-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lb-next").addEventListener("click", () => stepLightbox(1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) lb.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") lb.classList.remove("open");
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Touch swipe support inside Lightbox
  let touchStartX = 0;
  let touchStartY = 0;
  lb.addEventListener("touchstart", (e) => {
    if (!e.touches || !e.touches.length) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (!lb.classList.contains("open") || !e.changedTouches || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      stepLightbox(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  // Bind any static data-zoom elements
  document.querySelectorAll("[data-zoom]").forEach((el) => {
    bindZoomable(el, () => {
      openLightbox(el.getAttribute("data-zoom"), el.getAttribute("data-title") || "");
    });
  });

  // One aircraft for the whole page: the bar under the logo picks it
  const AC_NOTE = { "777": "777-200ER · 777-300ER", "a350": "A350-900 · A350-1000" };
  const acPickBtns = document.querySelectorAll("[data-ac-pick]");
  const acNote = document.getElementById("acbar-note");
  let aircraft = "777";
  try {
    const savedAc = localStorage.getItem("nsky_aircraft");
    if (savedAc === "777" || savedAc === "a350") aircraft = savedAc;
  } catch (e) {}
  const urlAc = new URLSearchParams(location.search).get("ac");
  if (urlAc === "777" || urlAc === "a350") aircraft = urlAc;

  // Reusable Tab Explorer builder
  function mountExplorer(tabs, barId, imgId, titleId, descId, listId, wrapId) {
    const bar = document.getElementById(barId);
    const img = document.getElementById(imgId);
    const title = document.getElementById(titleId);
    const desc = document.getElementById(descId);
    const list = document.getElementById(listId);
    const wrap = document.getElementById(wrapId);
    if (!bar) return;

    let current = null;

    // Tabs with an A350 capture show an A350 screen on the A350 page
    function tabsForAircraft() {
      return aircraft === "a350" ? tabs.filter((t) => t.imgA350) : tabs;
    }
    function imgFor(t) {
      if (!t) return "";
      return aircraft === "a350" && t.imgA350 ? t.imgA350 : t.img;
    }

    function selectTab(t) {
      if (!t) return;
      current = t;
      bar.querySelectorAll(".tab-btn").forEach((b) => {
        const active = b.dataset.id === t.id;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      img.src = imgFor(t);
      img.alt = t.title;
      title.textContent = t.title;
      desc.textContent = t.desc;
      list.innerHTML = "";
      t.bullets.forEach((bText) => {
        const li = document.createElement("li");
        li.textContent = bText;
        list.appendChild(li);
      });
    }

        function build() {
      const list = tabsForAircraft();
      bar.innerHTML = "";
      list.forEach((t, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.role = "tab";
        btn.className = "tab-btn" + (idx === 0 ? " active" : "");
        btn.dataset.id = t.id;
        btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
        btn.textContent = t.label;
        btn.addEventListener("click", () => selectTab(t));
        bar.appendChild(btn);
      });
      const keep = list.find((t) => current && t.id === current.id) || list[0];
      if (keep) selectTab(keep);
    }

    bindZoomable(wrap, () => {
      const list = tabsForAircraft();
      const t = current || list[0];
      if (!t) return;
      openLightbox(
        imgFor(t),
        t.title,
        list.map((x) => ({ src: imgFor(x), title: x.title }))
      );
    });

    build();
    return { rebuild: build };
  }

  const cmsExplorer = mountExplorer(CMS_TABS, "cms-tab-bar", "cms-exp-img", "cms-exp-title", "cms-exp-desc", "cms-exp-list", "cms-exp-wrap");
  const ifeExplorer = mountExplorer(IFE_TABS, "ife-tab-bar", "ife-exp-img", "ife-exp-title", "ife-exp-desc", "ife-exp-list", "ife-exp-wrap");

  // 3 Cabin Lighting Theme Switcher
  const themeImg = document.getElementById("theme-preview-img");
  const themeWrap = document.getElementById("theme-preview-wrap");
  let activeTheme = LIGHT_THEMES[0];
  document.querySelectorAll(".theme-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = LIGHT_THEMES.find((t) => t.id === btn.dataset.theme);
      if (!found) return;
      activeTheme = found;
      document.querySelectorAll(".theme-option").forEach((b) => b.classList.toggle("active", b === btn));
      themeImg.src = found.img;
    });
  });
  bindZoomable(themeWrap, () => {
    openLightbox(
      activeTheme.img,
      activeTheme.caption,
      LIGHT_THEMES.map((t) => ({ src: t.img, title: t.caption }))
    );
  });

  // CMS Notification Interactive Viewer
  const notifPills = document.getElementById("cms-notif-pills");
  const notifImg = document.getElementById("cms-notif-img");
  const notifCap = document.getElementById("cms-notif-cap");
  const notifWrap = document.getElementById("cms-notif-wrap");
  if (notifPills && notifImg) {
    let curNotif = CMS_NOTIF_SHOTS[0];
    const selectNotif = (item) => {
      curNotif = item;
      notifPills.querySelectorAll(".notif-pill-btn").forEach((b) => {
        const active = b.dataset.id === item.id;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      notifImg.src = item.src;
      notifImg.alt = item.caption;
      if (notifCap) notifCap.textContent = item.caption;
    };
    CMS_NOTIF_SHOTS.forEach((item, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "notif-pill-btn" + (i === 0 ? " active" : "");
      btn.dataset.id = item.id;
      btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
      btn.textContent = item.label;
      btn.addEventListener("click", () => selectNotif(item));
      notifPills.appendChild(btn);
    });
    bindZoomable(notifWrap, () => {
      openLightbox(
        curNotif.src,
        curNotif.caption,
        CMS_NOTIF_SHOTS.map((x) => ({ src: x.src, title: x.caption }))
      );
    });
    selectNotif(CMS_NOTIF_SHOTS[0]);
  }

  // Mobile Phone Strip
  const phoneStrip = document.getElementById("phone-strip");
  if (phoneStrip) {
    const phoneLbList = MOBILE_SHOTS.map((m) => ({ src: m.src, title: m.title }));
    MOBILE_SHOTS.forEach((m) => {
      const card = document.createElement("div");
      card.className = "phone-shot";
      card.innerHTML = `<img src="${m.src}" alt="${m.title}" loading="lazy"><div class="phone-shot-lbl">${m.label}</div>`;
      bindZoomable(card, () => openLightbox(m.src, m.title, phoneLbList));
      phoneStrip.appendChild(card);
    });
  }

  // Filterable Screenshot Gallery
  const galGrid = document.getElementById("gallery-grid");
  const galFilters = document.querySelectorAll("[data-gal-filter]");
  const galCount = document.getElementById("gal-count");
  let galCat = "all";
  function renderGallery() {
    const items = GALLERY_ITEMS.filter(
      (x) => (x.ac || "777") === aircraft && (galCat === "all" || x.cat === galCat)
    );
    galFilters.forEach((btn) => {
      const cat = btn.getAttribute("data-gal-filter");
      const n = GALLERY_ITEMS.filter(
        (x) => (x.ac || "777") === aircraft && (cat === "all" || x.cat === cat)
      ).length;
      btn.hidden = n === 0;
    });
    galGrid.innerHTML = "";
    const listForLb = items.map((x) => ({ src: x.src, title: x.title }));
    items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "gallery-item";
      if (item.ac === "a350") card.setAttribute("data-ac", "a350");
      card.innerHTML =
        `<img src="${item.src}" alt="${item.title}" loading="lazy">` +
        `<div class="gallery-cap">${item.title}</div>`;
      bindZoomable(card, () => openLightbox(item.src, item.title, listForLb));
      galGrid.appendChild(card);
    });
    if (galCount) {
      galCount.textContent =
        "Showing " + items.length + " photos · open any photo and use the arrows to step through";
    }
  }
  galFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      galFilters.forEach((b) => b.classList.toggle("active", b === btn));
      galCat = btn.getAttribute("data-gal-filter");
      renderGallery();
    });
  });
  renderGallery();

  // Pause other showcase videos when one starts playing
  const showcaseVids = document.querySelectorAll(".video-card video, .cms-video-grid video, .stream-duo-video video, .split-showcase video:not([autoplay])");
  showcaseVids.forEach((v) => {
    v.addEventListener("play", () => {
      showcaseVids.forEach((other) => {
        if (other !== v && !other.paused) other.pause();
      });
    });
  });

  // Collapsible Videos & Screenshot Gallery + tab toggle
  const mediaCollapseCard = document.getElementById("media-collapse-card");
  const mediaCollapseBtn = document.getElementById("media-collapse-btn");
  const mediaCollapseBody = document.getElementById("media-collapse-body");
  const mediaCollapseLbl = document.getElementById("media-collapse-lbl");
  const mediaModeBtns = document.querySelectorAll("[data-media-tab]");
  const paneVideos = document.getElementById("media-pane-videos");
  const paneGallery = document.getElementById("media-pane-gallery");

  function setMediaCollapsed(open) {
    if (!mediaCollapseCard || !mediaCollapseBtn || !mediaCollapseBody) return;
    mediaCollapseCard.classList.toggle("open", open);
    mediaCollapseBtn.setAttribute("aria-expanded", open ? "true" : "false");
    mediaCollapseBody.hidden = !open;
    if (mediaCollapseLbl) {
      mediaCollapseLbl.textContent = open ? "Hide videos & photos" : "Show videos & photos";
    }
    if (!open && paneVideos) {
      paneVideos.querySelectorAll("video").forEach((v) => { if (!v.paused) v.pause(); });
    }
  }

  if (mediaCollapseBtn && mediaCollapseBody) {
    mediaCollapseBtn.addEventListener("click", () => {
      setMediaCollapsed(mediaCollapseBody.hidden);
    });
  }

  function setMediaTab(tab) {
    mediaModeBtns.forEach((b) => {
      const active = b.getAttribute("data-media-tab") === tab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (paneVideos) paneVideos.hidden = tab !== "videos";
    if (paneGallery) paneGallery.hidden = tab !== "gallery";
    if (tab !== "videos" && paneVideos) {
      paneVideos.querySelectorAll("video").forEach((v) => { if (!v.paused) v.pause(); });
    }
  }
  mediaModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => setMediaTab(btn.getAttribute("data-media-tab")));
  });
  document.querySelectorAll("[data-open-videos]").forEach((link) => {
    link.addEventListener("click", () => {
      setMediaCollapsed(true);
      setMediaTab("videos");
    });
  });
  document.querySelectorAll('a[href="#media"]').forEach((link) => {
    link.addEventListener("click", () => setMediaCollapsed(true));
  });

  function setAircraft(ac, remember) {
    aircraft = ac === "a350" ? "a350" : "777";
    document.documentElement.setAttribute("data-aircraft", aircraft);
    acPickBtns.forEach((b) => {
      const on = b.getAttribute("data-ac-pick") === aircraft;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (acNote) acNote.textContent = AC_NOTE[aircraft];
    if (remember) {
      try { localStorage.setItem("nsky_aircraft", aircraft); } catch (e) {}
    }
    // stop every showcase video that the switch just hid
    document.querySelectorAll(".video-card video, .cms-video-grid video, .stream-duo-video video, .split-showcase video").forEach((v) => {
      if (!v.paused) v.pause();
    });
    lb.classList.remove("open");
    galCat = "all";
    galFilters.forEach((b) => b.classList.toggle("active", b.getAttribute("data-gal-filter") === "all"));
    renderGallery();
    if (ifeExplorer) ifeExplorer.rebuild();
    if (cmsExplorer) cmsExplorer.rebuild();
  }

  acPickBtns.forEach((b) => {
    b.addEventListener("click", () => setAircraft(b.getAttribute("data-ac-pick"), true));
  });
  setAircraft(aircraft, false);

  // Session-aware Visit Head Count
  const visitEl = document.getElementById("visit-count");
  if (visitEl) {
    const isLiveWeb = location.protocol.startsWith("http") && location.hostname !== "localhost" && location.hostname !== "127.0.0.1";
    let alreadyCounted = false;
    try { alreadyCounted = sessionStorage.getItem("nsky_visit_counted") === "1"; } catch (e) {}
    const action = (isLiveWeb && !alreadyCounted) ? "hit" : "get";
    fetch(`https://abacus.jasoncameron.dev/${action}/projectnsky.alexisnguyen/visits`)
      .then((r) => (r.ok ? r.json() : { value: 0 }))
      .then((res) => {
        if (res && typeof res.value === "number") {
          visitEl.textContent = res.value.toLocaleString();
          if (action === "hit") {
            try { sessionStorage.setItem("nsky_visit_counted", "1"); } catch (e) {}
          }
        } else {
          visitEl.textContent = "0";
        }
      })
      .catch(() => { visitEl.textContent = "0"; });
  }
});
