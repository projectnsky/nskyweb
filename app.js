const CMS_TABS = [
  {
    id: "pa",
    label: "Cabin, IFE & PA",
    title: "Manage Cabin Audio, Safety Briefings & Passenger Screens",
    desc: "Control passenger seatback and bulkhead displays directly from the galley touchscreen, play boarding music, run safety briefings, and make crew announcements.",
    img: "assets/images/cms-cabin-pa.jpg",
    bullets: [
      "Turn all passenger & bulkhead IFE screens ON or OFF in one tap",
      "Stow all 40 deployed Business Class pop-out screens at once",
      "Launch or mute the Safety Video or visual Safety Slideshow (Auto at gate or Manual mode)",
      "Play welcoming Boarding Music (with loop) and 5 predefined Crew PA Announcements",
      "Realistic Cockpit Door sound isolation (40% open, silent closed) & cockpit ACP PA knob monitoring",
      "Automatically pauses passenger entertainment during safety briefings & crew PA"
    ]
  },
  {
    id: "water",
    label: "Water & Waste",
    title: "Realistic Potable Water & Waste Tanks Based on Flight Duration",
    desc: "Track realistic cabin water usage and waste tank accumulation scaled dynamically to your flight time, with instant turnaround ground servicing.",
    img: "assets/images/cms-water-waste.jpg",
    bullets: [
      "Potable Water consumption & Waste Tank levels progress realistically over your flight duration",
      "One-tap Ground Service buttons on the ground to Refill Potable Water (100%) and Drain Waste (0%)",
      "Live Gate-to-Gate high-speed Cabin Wi-Fi status monitor"
    ]
  },
  {
    id: "doors",
    label: "Doors & Climate",
    title: "Live Boeing 777 Doors & 3-Zone Cabin Climate Monitor",
    desc: "Keep an eye on every cabin door slide status, zone temperature, and class divider from an intuitive overhead diagram.",
    img: "assets/images/cms-doors-climate.jpg",
    bullets: [
      "Real-time status for all cabin doors: Armed, Disarmed, or Open",
      "Forward, Mid & Aft cabin temperature monitoring and airflow control",
      "Interactive class divider curtain controls and active flight-scene summary"
    ]
  },
  {
    id: "pin",
    label: "Crew PIN Lock",
    title: "Authorized Crew Terminal & Live Status Summary",
    desc: "Protect the galley CMS for safety reasons with a 4-digit crew PIN lock screen that still displays live cabin lighting, door status, IFE power, and active services.",
    img: "assets/images/cms-pinpad.jpg",
    bullets: [
      "Lock / Off button secures the galley CMS screen after crew adjustments (auto-locks on inactivity)",
      "Shows live Cabin Lighting, Cabin Doors, Seatback IFE, and Cabin Services status while locked"
    ]
  },
  {
    id: "security",
    label: "Crew Guide",
    title: "Built-In Crew Operations Reference Guide",
    desc: "Includes a built-in step-by-step reference manual right inside the galley panel so every feature is explained in-sim.",
    img: "assets/images/cms-crew-guide.jpg",
    bullets: [
      "Quick-reference guide for Cabin & PA, Light Packages, Doors / Climate, and Maintenance",
      "Explains status indicator colors, auto-brightness behavior, and media pause timers"
    ]
  }
];

const IFE_TABS = [
  {
    id: "home",
    label: "Home Dashboard",
    title: "Modern Airline Seatback Home Screen",
    desc: "Every passenger seat wakes to a crisp welcome screen and opens onto a rich dashboard bringing flight progress, movies, music, news, dining, and games together.",
    img: "assets/images/ife-home-bento.jpg",
    bullets: [
      "Live origin-to-destination progress bar & arrival weather at a glance",
      "Quick cards for Featured Cinema, Top Music Playlist, News Today & Quick Games",
      "Instant access to Inflight Dining, Cabin Wi-Fi & Phone/Tablet QR pairing"
    ]
  },
  {
    id: "flight",
    label: "Flight Info & Map",
    title: "Live Flight Data, Moving Map & Destination Guide",
    desc: "Powered by live Boeing 777 data and your SimBrief flight plan, passengers can flip through four dedicated flight information pages.",
    img: "assets/images/ife-flight-data.jpg",
    bullets: [
      "Flight Data: live heading, altitude, ground speed, outside temperature, time flown & remaining",
      "Interactive Moving Map with live Day/Night solar terminator shadow and SimBrief route",
      "Flying Over: real-time country & region highlights along your flight path",
      "Destination Guide: city overview, local time difference, currency & live 4-day weather forecast"
    ]
  },
  {
    id: "dest",
    label: "Bulkhead & Arrival",
    title: "Cabin Wall Monitors & Rich Destination Briefings",
    desc: "Cabin bulkhead monitors automatically cycle through live flight progress, maps, and destination guides with photography and local forecasts.",
    img: "assets/images/ife-bulkhead-destination.jpg",
    bullets: [
      "Dedicated read-only Flight Info cycle on cabin bulkhead displays",
      "Automatic city photography, local currency, time zone offset & multi-day forecast",
      "Adapts dynamically to diversions or return-to-origin scenarios"
    ]
  },
  {
    id: "news",
    label: "Live World News",
    title: "Stay Up to Date at 38,000 Feet",
    desc: "Read live headlines and featured stories right on the seatback screen across six curated categories.",
    img: "assets/images/ife-world-news.jpg",
    bullets: [
      "Categories for Daily Brief, World, Business & Economy, Science & Tech, Health & Sport",
      "Includes Today's Featured Article, Most Read stories, and On This Day in history",
      "Clean, readable full-article view tailored for seatback screens"
    ]
  },
  {
    id: "games",
    label: "8 In-Flight Games",
    title: "Built-In Seatback Arcade & Brain Teasers",
    desc: "Pass long oceanic crossings with eight responsive touch games built directly into the seatback screen, with no external app needed.",
    img: "assets/images/ife-games.jpg",
    bullets: [
      "Flight Wordle (5-letter aviation word puzzle) & 10-question Aviation Quiz",
      "2048 tile puzzle & Storm-Cell Minesweeper",
      "Connect Four & Tic-Tac-Toe against the computer, plus Memory pairs & Aviation Hangman"
    ]
  },
  {
    id: "onboard",
    label: "Dining & Our 777",
    title: "Onboard Menu & Boeing 777 Encyclopedia",
    desc: "Explore onboard meal and drink menus, send service requests to cabin crew, and read the engineering story of your Boeing 777.",
    img: "assets/images/ife-aircraft.jpg",
    bullets: [
      "Automatically adapts specifications and history to the Boeing 777 variant you are flying",
      "Browse Main Courses, Beverages & Snacks and send requests to cabin crew",
      "Seat controls for Reading Light, Flight Attendant Call, Auto Brightness & Volume"
    ]
  }
];

const LIGHT_THEMES = [
  {
    id: "starlight",
    img: "assets/images/econ-starlight-wide.jpg",
    caption: "Starlight - Customizable in CMS to Auto (Cruise & Night), Always On, or Off"
  },
  {
    id: "midnight",
    img: "assets/images/lighting-midnight-twilight.jpg",
    caption: "Theme 1: Midnight Twilight - Deep royal indigo & soft violet cruise mood with Starlight ceiling"
  },
  {
    id: "sunset",
    img: "assets/images/lighting-golden-sunset.jpg",
    caption: "Theme 2: Golden Sunset - Warm amber & sunset glow across the cabin with Starlight ceiling"
  },
  {
    id: "pacific",
    img: "assets/images/lighting-pacific-dusk.jpg",
    caption: "Theme 3: Pacific Dusk - Horizon cyan-teal & soft gold ambiance across the cabin"
  }
];

const CMS_NOTIF_SHOTS = [
  {
    id: "doors-red",
    label: "Red Dot · Doors Open",
    src: "assets/images/cms-notif-doors-red.jpg",
    caption: "Red Critical Dot on Doors / Climate when cabin doors (1L, 2L, 4R) are open + Yellow Dot on Cabin & PA while Boarding Music plays"
  },
  {
    id: "dot-yellow",
    label: "Yellow Dot · Active Audio",
    src: "assets/images/cms-notif-dot-yellow.jpg",
    caption: "Yellow Warning / Active Dot on Cabin & PA whenever Boarding Music, Safety Briefing, or a Crew PA is playing"
  },
  {
    id: "wake-yellow",
    label: "Standby · Yellow Bar",
    src: "assets/images/cms-notif-wake-yellow.jpg",
    caption: "Standby Screen - Glowing Yellow wake bar indicates an active cabin service or maintenance warning while locked"
  },
  {
    id: "pin-yellow",
    label: "PIN Lock · Yellow Status",
    src: "assets/images/cms-notif-pin-yellow.jpg",
    caption: "Crew PIN Lock Screen - Shows active Boarding Music / PA / Safety status in yellow without needing to unlock"
  },
  {
    id: "wake-both",
    label: "Standby · Red + Yellow",
    src: "assets/images/cms-notif-wake-both.jpg",
    caption: "Standby Screen - Red-to-Yellow gradient wake bar alerts crew that both a Critical Red item and Yellow item are active"
  },
  {
    id: "pin-both",
    label: "PIN Lock · Red + Yellow",
    src: "assets/images/cms-notif-pin-both.jpg",
    caption: "Crew PIN Lock Screen - Displays Red critical open doors (1L, 2L, 4R OPEN) alongside Yellow active service at a glance"
  }
];

const MOBILE_SHOTS = [
  { src: "assets/images/mobile-simmer-flight.jpg", label: "Flight Simmer Mode", title: "Mobile Flight Simmer Mode - SID/STAR, Runways, METAR & Flight Profile" },
  { src: "assets/images/mobile-mode-switch.jpg", label: "2 Modes & Themes", title: "Mobile Settings - Switch Between Passengers & Flight Simmers + Dark/Bright Theme" },
  { src: "assets/images/mobile-pax-flight.jpg", label: "Passenger Flight Info", title: "Mobile Passenger Mode - Route Progress, Local Times & Live Telemetry" },
  { src: "assets/images/mobile-dark-map.jpg", label: "Live Dark Map", title: "Mobile Interactive Dark Terrain Map with Live Aircraft Tracking" },
  { src: "assets/images/mobile-light-map.jpg", label: "Bright Route Map", title: "Mobile Bright Theme - Full Origin-to-Destination Route Map" },
  { src: "assets/images/mobile-dining.jpg", label: "Onboard Dining", title: "Mobile Onboard Dining & Drinks - Order Meals From Your Phone" },
  { src: "assets/images/mobile-entertainment.jpg", label: "Movies, Games & News", title: "Mobile Entertainment Hub - Watch Movies, Play Games & Read News" }
];

const GALLERY_ITEMS = [
  { cat: "cabin", src: "assets/images/biz-popout-closeup.jpg", title: "Business Class Pop-Out Screen Deployed (Seat 7A)" },
  { cat: "cabin", src: "assets/images/biz-suite-dual.jpg", title: "Business Class Suite - Pop-Out Screen & Movie Catalog" },
  { cat: "cabin", src: "assets/images/biz-popout-compartment.jpg", title: "Business Class Pop-Out Monitor Compartment" },
  { cat: "cabin", src: "assets/images/biz-cabin-wide.jpg", title: "Business Class Cabin with Active Pop-Out Monitors" },
  { cat: "cabin", src: "assets/images/econ-starlight-wide.jpg", title: "Economy Cabin under Starlight Ceiling" },
  { cat: "cabin", src: "assets/images/econ-sunset-wide.jpg", title: "Economy Cabin in Warm Sunset Lighting" },
  { cat: "cms", src: "assets/images/cms-cabin-pa-purple.jpg", title: "Galley CMS & Starlight Cabin Overview" },
  { cat: "cms", src: "assets/images/pa-knob-sound.jpg", title: "Cockpit ACP PA Receiver Knob - Monitor Cabin PA, Boarding Music & Media from the Flight Deck" },
  { cat: "cms", src: "assets/images/cms-lockscreen.jpg", title: "CMS - Purser Station Touch Lock Screen" },
  { cat: "cms", src: "assets/images/cms-doors-climate.jpg", title: "CMS - Live 777 Doors Status & 3-Zone Cabin Climate" },
  { cat: "cms", src: "assets/images/cms-water-waste.jpg", title: "CMS - Realistic Potable Water & Waste Tanks + Ground Servicing" },
  { cat: "cms", src: "assets/images/cms-notif-doors-red.jpg", title: "CMS Alert - Red Critical Open Doors & Yellow Service Dot" },
  { cat: "cms", src: "assets/images/cms-notif-wake-both.jpg", title: "CMS Standby - Red-to-Yellow Combined Alert Wake Bar" },
  { cat: "ife", src: "assets/images/ife-home-bento.jpg", title: "Seatback IFE - Home Bento Dashboard" },
  { cat: "ife", src: "assets/images/ife-flight-data.jpg", title: "Seatback IFE - Live Flight Data & Telemetry" },
  { cat: "ife", src: "assets/images/ife-bulkhead-destination.jpg", title: "Bulkhead Monitor - Destination Guide & Live Weather" },
  { cat: "ife", src: "assets/images/ife-bulkhead-flight.jpg", title: "Bulkhead Monitor - Live Flight Data" },
  { cat: "ife", src: "assets/images/ife-world-news.jpg", title: "Seatback IFE - Live World News" },
  { cat: "ife", src: "assets/images/ife-games.jpg", title: "Seatback IFE - 8 Built-In In-Flight Games" },
  { cat: "ife", src: "assets/images/ife-settings.jpg", title: "Seatback IFE - Settings, Reading Light & Attendant Call" },
  { cat: "ife", src: "assets/images/ife-simmer-mode.jpg", title: "Seatback IFE - Flight Simmer Mode & SimBrief Sync" },
  { cat: "app", src: "assets/images/nskyapp-airlines.jpg", title: "NSkyApp - Per-Airline Logo, Theme Color, Safety Video & PA Audio" },
  { cat: "app", src: "assets/images/nskyapp-library.jpg", title: "NSkyApp - Drag-and-Drop Local Movies & Music Library" },
  { cat: "app", src: "assets/images/nskyapp-settings.jpg", title: "NSkyApp - Safety Briefing Controls, Mod Repair & Mobile QR" },
  { cat: "app", src: "assets/images/mobile-simmer-flight.jpg", title: "Mobile Companion - Flight Simmer Mode" }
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

  // Lightbox controller
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-cap");
  let lbList = GALLERY_ITEMS.map((g) => ({ src: g.src, title: g.title }));
  let lbIndex = 0;

  function openLightbox(src, title, customList) {
    if (customList && customList.length) {
      lbList = customList;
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

  // Touch swipe support inside Lightbox for phones & tablets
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

  // Bind any data-zoom elements
  document.querySelectorAll("[data-zoom]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.getAttribute("data-zoom"), el.getAttribute("data-title") || "");
    });
  });

  // Reusable Tab Explorer builder
  function mountExplorer(tabs, barId, imgId, titleId, descId, listId, wrapId) {
    const bar = document.getElementById(barId);
    const img = document.getElementById(imgId);
    const title = document.getElementById(titleId);
    const desc = document.getElementById(descId);
    const list = document.getElementById(listId);
    const wrap = document.getElementById(wrapId);
    if (!bar) return;

    let current = tabs[0];
    function selectTab(t) {
      current = t;
      bar.querySelectorAll(".tab-btn").forEach((b) =>
        b.classList.toggle("active", b.dataset.id === t.id)
      );
      img.src = t.img;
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

    tabs.forEach((t, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (idx === 0 ? " active" : "");
      btn.dataset.id = t.id;
      btn.textContent = t.label;
      btn.addEventListener("click", () => selectTab(t));
      bar.appendChild(btn);
    });

    wrap.addEventListener("click", () => {
      openLightbox(
        current.img,
        current.title,
        tabs.map((x) => ({ src: x.img, title: x.title }))
      );
    });

    selectTab(tabs[0]);
  }

  mountExplorer(CMS_TABS, "cms-tab-bar", "cms-exp-img", "cms-exp-title", "cms-exp-desc", "cms-exp-list", "cms-exp-wrap");
  mountExplorer(IFE_TABS, "ife-tab-bar", "ife-exp-img", "ife-exp-title", "ife-exp-desc", "ife-exp-list", "ife-exp-wrap");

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
  if (themeWrap) {
    themeWrap.addEventListener("click", () => {
      openLightbox(
        activeTheme.img,
        activeTheme.caption,
        LIGHT_THEMES.map((t) => ({ src: t.img, title: t.caption }))
      );
    });
  }

  // CMS Notification Interactive Viewer
  const notifPills = document.getElementById("cms-notif-pills");
  const notifImg = document.getElementById("cms-notif-img");
  const notifCap = document.getElementById("cms-notif-cap");
  const notifWrap = document.getElementById("cms-notif-wrap");
  if (notifPills && notifImg) {
    let curNotif = CMS_NOTIF_SHOTS[0];
    const selectNotif = (item) => {
      curNotif = item;
      notifPills.querySelectorAll(".notif-pill-btn").forEach((b) =>
        b.classList.toggle("active", b.dataset.id === item.id)
      );
      notifImg.src = item.src;
      notifImg.alt = item.caption;
      if (notifCap) notifCap.textContent = item.caption;
    };
    CMS_NOTIF_SHOTS.forEach((item, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "notif-pill-btn" + (i === 0 ? " active" : "");
      btn.dataset.id = item.id;
      btn.textContent = item.label;
      btn.addEventListener("click", () => selectNotif(item));
      notifPills.appendChild(btn);
    });
    if (notifWrap) {
      notifWrap.addEventListener("click", () => {
        openLightbox(
          curNotif.src,
          curNotif.caption,
          CMS_NOTIF_SHOTS.map((x) => ({ src: x.src, title: x.caption }))
        );
      });
    }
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
      card.addEventListener("click", () => openLightbox(m.src, m.title, phoneLbList));
      phoneStrip.appendChild(card);
    });
  }

  // Filterable Screenshot Gallery
  const galGrid = document.getElementById("gallery-grid");
  const galFilters = document.querySelectorAll("[data-gal-filter]");
  function renderGallery(filter) {
    const items = filter === "all" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((x) => x.cat === filter);
    galGrid.innerHTML = "";
    const listForLb = items.map((x) => ({ src: x.src, title: x.title }));
    items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "gallery-item";
      card.innerHTML = `<img src="${item.src}" alt="${item.title}" loading="lazy"><div class="gallery-cap">${item.title}</div>`;
      card.addEventListener("click", () => openLightbox(item.src, item.title, listForLb));
      galGrid.appendChild(card);
    });
  }
  galFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      galFilters.forEach((b) => b.classList.toggle("active", b === btn));
      renderGallery(btn.getAttribute("data-gal-filter"));
    });
  });
  renderGallery("all");

  // Pause other showcase videos when one starts playing
  const showcaseVids = document.querySelectorAll(".video-card video, .cms-video-showcase video");
  showcaseVids.forEach((v) => {
    v.addEventListener("play", () => {
      showcaseVids.forEach((other) => {
        if (other !== v && !other.paused) other.pause();
      });
    });
  });

  // Combined Videos & Gallery section tab toggle
  const mediaModeBtns = document.querySelectorAll("[data-media-tab]");
  const paneVideos = document.getElementById("media-pane-videos");
  const paneGallery = document.getElementById("media-pane-gallery");
  function setMediaTab(tab) {
    mediaModeBtns.forEach((b) => b.classList.toggle("active", b.getAttribute("data-media-tab") === tab));
    if (paneVideos) paneVideos.style.display = tab === "videos" ? "block" : "none";
    if (paneGallery) paneGallery.style.display = tab === "gallery" ? "block" : "none";
    if (tab !== "videos") {
      showcaseVids.forEach((v) => { if (!v.paused) v.pause(); });
    }
  }
  mediaModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => setMediaTab(btn.getAttribute("data-media-tab")));
  });
  document.querySelectorAll("[data-open-videos]").forEach((link) => {
    link.addEventListener("click", () => setMediaTab("videos"));
  });

  // Session-aware Visit Head Count (increments once per real live browser session; local preview only reads)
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
