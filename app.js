(() => {
  "use strict";

  const DB_NAME = "wumc_site_db";
  const DB_VERSION = 1;
  const LOCAL_GH_KEY = "wumc_github_config";
  const SESSION_USER_KEY = "wumc_session_user";

  // Embedded fallback so the site works even when opened directly via file://
  const DEFAULT_SITE_DATA = {
    club: {
      name: "World University Mechanical Club",
      shortName: "WUMC",
      tagline: "Innovating Engineering, Building Tomorrow",
      heroTitle: "World University Mechanical Club",
      heroSubtitle:
        "Empowering mechanical engineering students through robotics, CAD workshops, industrial tours, and hands-on innovation.",
      aboutTitle: "About Our Club",
      aboutText:
        "World University Mechanical Club (WUMC) is the official student-led engineering community dedicated to practical mechanical design, manufacturing, automation, and collaborative research.",
      highlights: [
        {
          title: "CAD & Simulation Labs",
          description:
            "Regular hands-on sessions on SolidWorks, AutoCAD, and ANSYS for real-world mechanical design."
        },
        {
          title: "Robotics & Fabrication",
          description:
            "Build autonomous bots, mechanical prototypes, and competition-ready machines in teams."
        },
        {
          title: "Industry & Research Connect",
          description:
            "Technical seminars, factory visits, and alumni mentorship bridging campus to industry."
        }
      ],
      stats: [
        { label: "Active Members", value: "250+" },
        { label: "Annual Workshops", value: "15+" },
        { label: "Engineering Projects", value: "40+" }
      ]
    },
    committees: [
      {
        year: "2026",
        title: "Executive Committee 2026",
        folder: "assets/committees/2026",
        members: [
          {
            id: "m-2026-1",
            name: "Arafat Rahman",
            position: "President",
            phone: "+880 1700-000001",
            email: "president@wumc.edu.bd",
            photo: "assets/committees/2026/president.svg"
          },
          {
            id: "m-2026-2",
            name: "Nusrat Hossain",
            position: "General Secretary",
            phone: "+880 1700-000002",
            email: "secretary@wumc.edu.bd",
            photo: "assets/committees/2026/secretary.svg"
          }
        ]
      }
    ],
    eventYears: [
      {
        year: "2026",
        events: [
          {
            id: "ev-2026-1",
            title: "Robo & Mech Expo 2026",
            slug: "robo-mech-expo",
            date: "2026-03-18",
            venue: "Main Auditorium, World University",
            description:
              "Annual mechanical innovation showcase featuring student-built robotics, CNC prototypes, and design competitions.",
            folder: "assets/events/2026/robo-mech-expo",
            media: [
              {
                id: "med-1",
                type: "image",
                title: "Expo Main Showcase Banner",
                src: "assets/events/2026/robo-mech-expo/banner.svg"
              }
            ]
          },
          {
            id: "ev-2026-2",
            title: "SolidWorks & CAD Workshop",
            slug: "cad-workshop",
            date: "2026-05-10",
            venue: "ME Design Lab 302",
            description:
              "Two-day intensive training on 3D parametric modeling, assembly mates, and engineering drawings.",
            folder: "assets/events/2026/cad-workshop",
            media: [
              {
                id: "med-2",
                type: "image",
                title: "Workshop Poster",
                src: "assets/events/2026/cad-workshop/banner.svg"
              }
            ]
          }
        ]
      }
    ],
    contact: {
      email: "contact@wumc.edu.bd",
      phone: "+880 1700-000000",
      address: "Department of Mechanical Engineering, World University Campus",
      officeHours: "Sunday – Thursday, 9:00 AM – 4:30 PM",
      facebook: "https://facebook.com",
      youtube: "https://youtube.com",
      github: "https://github.com",
      mapLink: "https://maps.google.com"
    },
    users: [
      {
        id: "u-super-1",
        username: "superadmin",
        displayName: "Club Super Admin",
        role: "Super Admin",
        passwordHash: "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9"
      },
      {
        id: "u-editor-1",
        username: "editor",
        displayName: "Club Content Editor",
        role: "Content Editor",
        passwordHash: "ef5e5a1fb95055e0e56cccf98a41e784a132c14e7f6e1ba244302f0e72b29baf"
      }
    ],
    inquiries: []
  };

  let siteData = structuredClone(DEFAULT_SITE_DATA);
  let activeCommitteeYear = "2026";
  let activeEventYear = "all";
  let activeAdminTab = "committees";
  let currentAdminUser = null;
  let editingMemberRef = null;
  let editingEventRef = null;
  const mediaObjectUrls = new Map();

  // ---------- Utilities ----------
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function slugify(text) {
    return (
      String(text || "item")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "item"
    );
  }

  function sanitizeFilename(name) {
    const parts = String(name || "file").split(".");
    const ext = parts.length > 1 ? "." + parts.pop().toLowerCase().replace(/[^a-z0-9]/g, "") : "";
    const base = slugify(parts.join("."));
    return `${base}-${Date.now().toString(36)}${ext}`;
  }

  function showToast(msg) {
    const toast = $("toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.add("hidden"), 3200);
  }

  // Pure-JS SHA-256 fallback when crypto.subtle is unavailable (e.g. file://)
  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const maxWord = Math.pow(2, 32);
    const words = [];
    const asciiBitLength = ascii.length * 8;
    let hash = (sha256Fallback.h = sha256Fallback.h || []);
    const k = (sha256Fallback.k = sha256Fallback.k || []);
    let primeCounter = k.length;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    hash = hash.slice(0, 8);
    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = hash[0];
        const e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    let result = "";
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  async function sha256(text) {
    const bytes = new TextEncoder().encode(text);
    if (window.crypto && window.crypto.subtle) {
      const buf = await window.crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    let binary = "";
    bytes.forEach((b) => (binary += String.fromCharCode(b)));
    return sha256Fallback(binary);
  }

  function toYouTubeEmbedUrl(url) {
    try {
      const u = new URL(url);
      if (u.hostname.includes("youtu.be")) {
        const id = u.pathname.replace("/", "");
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      if (u.hostname.includes("youtube.com")) {
        if (u.pathname.startsWith("/embed/")) return url;
        const id = u.searchParams.get("v");
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
    } catch {
      return null;
    }
    return null;
  }

  function fileToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = String(reader.result || "");
        const idx = res.indexOf(",");
        resolve(idx >= 0 ? res.slice(idx + 1) : res);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  // ---------- IndexedDB Storage ----------
  function openDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
        if (!db.objectStoreNames.contains("media")) db.createObjectStore("media", { keyPath: "path" });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbGet(storeName, key) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbPut(storeName, value, key) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const req = key !== undefined ? tx.objectStore(storeName).put(value, key) : tx.objectStore(storeName).put(value);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async function dbGetAllMedia() {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("media", "readonly");
      const req = tx.objectStore("media").getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbDelete(storeName, key) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const req = tx.objectStore(storeName).delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async function dbClearMedia() {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("media", "readwrite");
      const req = tx.objectStore("media").clear();
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async function saveLocalSiteData() {
    await dbPut("kv", siteData, "siteData");
  }

  async function storeUploadedFile(folderPath, file) {
    const cleanFolder = folderPath.replace(/\/+$/, "");
    const path = `${cleanFolder}/${sanitizeFilename(file.name)}`;
    await dbPut("media", {
      path,
      name: file.name,
      mimeType: file.type || "application/octet-stream",
      blob: file,
      createdAt: Date.now()
    });
    const url = URL.createObjectURL(file);
    mediaObjectUrls.set(path, url);
    return path;
  }

  async function preloadMediaUrls() {
    const items = await dbGetAllMedia();
    for (const item of items) {
      if (!mediaObjectUrls.has(item.path) && item.blob) {
        mediaObjectUrls.set(item.path, URL.createObjectURL(item.blob));
      }
    }
  }

  function resolveMediaSrc(path) {
    if (!path) return "";
    if (mediaObjectUrls.has(path)) return mediaObjectUrls.get(path);
    return path;
  }

  // ---------- Data Bootstrapping ----------
  async function loadInitialData() {
    let remoteData = null;
    try {
      const res = await fetch("data/site-data.json", { cache: "no-store" });
      if (res.ok) remoteData = await res.json();
    } catch {
      // file:// fallback uses DEFAULT_SITE_DATA
    }

    const localOverride = await dbGet("kv", "siteData").catch(() => null);
    siteData = localOverride || remoteData || structuredClone(DEFAULT_SITE_DATA);
    await preloadMediaUrls().catch(() => {});

    if (siteData.committees.length > 0) {
      const sorted = [...siteData.committees].sort((a, b) => b.year.localeCompare(a.year));
      activeCommitteeYear = sorted[0].year;
    }

    const savedUser = sessionStorage.getItem(SESSION_USER_KEY);
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        const found = siteData.users.find((u) => u.id === parsed.id);
        if (found) currentAdminUser = found;
      } catch {
        currentAdminUser = null;
      }
    }
  }

  // ---------- Navigation ----------
  function showSection(sectionId) {
    const valid = ["home", "committee", "events", "contact"].includes(sectionId) ? sectionId : "home";
    document.querySelectorAll(".page-section").forEach((el) => {
      el.classList.toggle("active-section", el.id === valid);
    });
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === valid);
    });
    $("mainNav").classList.remove("open");
    $("menuToggle").setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Public Renderers ----------
  function renderBrandAndHome() {
    const c = siteData.club;
    $("navBrandShort").textContent = c.shortName || "WUMC";
    $("navBrandFull").textContent = c.name;
    $("footerClubName").textContent = c.name;
    $("footerYear").textContent = new Date().getFullYear();

    $("heroTagline").textContent = c.tagline;
    $("heroTitle").textContent = c.heroTitle;
    $("heroSubtitle").textContent = c.heroSubtitle;
    $("aboutTitle").textContent = c.aboutTitle;
    $("aboutText").textContent = c.aboutText;

    $("heroStats").innerHTML = (c.stats || [])
      .map(
        (s) => `
      <div class="stat-card">
        <span class="stat-label">${escapeHtml(s.label)}</span>
        <span class="stat-value">${escapeHtml(s.value)}</span>
      </div>`
      )
      .join("");

    $("highlightsGrid").innerHTML = (c.highlights || [])
      .map(
        (h) => `
      <article class="card highlight-card">
        <h3>${escapeHtml(h.title)}</h3>
        <p>${escapeHtml(h.description)}</p>
      </article>`
      )
      .join("");

    // Recent Events on Home
    const allEvents = [];
    (siteData.eventYears || []).forEach((yg) => {
      (yg.events || []).forEach((ev) => allEvents.push({ year: yg.year, ...ev }));
    });
    allEvents.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const recent = allEvents.slice(0, 2);

    $("homeRecentEvents").innerHTML = recent.length
      ? recent.map((ev) => renderEventCardHtml(ev)).join("")
      : `<div class="empty-state">No events published yet.</div>`;
  }

  function renderCommittee() {
    const committees = [...(siteData.committees || [])].sort((a, b) => b.year.localeCompare(a.year));
    const tabsEl = $("committeeYearTabs");

    if (committees.length === 0) {
      tabsEl.innerHTML = "";
      $("committeeFolderBadge").textContent = "No committee folders";
      $("committeeTitleHeading").textContent = "No Committees Added";
      $("committeeGrid").innerHTML = `<div class="empty-state">No committee data yet. Add a year folder in the Admin Panel.</div>`;
      return;
    }

    if (!committees.some((c) => c.year === activeCommitteeYear)) {
      activeCommitteeYear = committees[0].year;
    }

    tabsEl.innerHTML = committees
      .map(
        (c) => `
      <button type="button" class="pill-btn ${c.year === activeCommitteeYear ? "active" : ""}" data-committee-year="${escapeHtml(c.year)}">
        ${escapeHtml(c.year)}
      </button>`
      )
      .join("");

    const selected = committees.find((c) => c.year === activeCommitteeYear);
    const query = ($("committeeSearch").value || "").trim().toLowerCase();
    $("committeeFolderBadge").textContent = `Folder: ${selected.folder || `assets/committees/${selected.year}`}`;
    $("committeeTitleHeading").textContent = selected.title || `Executive Committee ${selected.year}`;

    const members = (selected.members || []).filter((m) => {
      if (!query) return true;
      return (
        m.name.toLowerCase().includes(query) ||
        m.position.toLowerCase().includes(query) ||
        (m.email || "").toLowerCase().includes(query)
      );
    });

    if (members.length === 0) {
      $("committeeGrid").innerHTML = `<div class="empty-state">No matching committee members found for ${escapeHtml(selected.year)}.</div>`;
      return;
    }

    $("committeeGrid").innerHTML = members
      .map((m) => {
        const src = resolveMediaSrc(m.photo);
        const initials = escapeHtml(
          m.name
            .split(/\s+/)
            .slice(0, 2)
            .map((p) => p[0] || "")
            .join("")
            .toUpperCase() || "M"
        );
        return `
      <article class="card member-card">
        ${
          src
            ? `<img class="member-photo" src="${escapeHtml(src)}" alt="${escapeHtml(m.name)}" loading="lazy" />`
            : `<div class="member-photo" style="display:grid;place-items:center;font-weight:700;font-size:1.5rem;color:var(--accent);">${initials}</div>`
        }
        <h3 class="member-name">${escapeHtml(m.name)}</h3>
        <span class="member-role">${escapeHtml(m.position)}</span>
        <div class="member-contacts">
          ${m.phone ? `<a href="tel:${escapeHtml(m.phone.replace(/\s+/g, ""))}">📞 ${escapeHtml(m.phone)}</a>` : ""}
          ${m.email ? `<a href="mailto:${escapeHtml(m.email)}">✉ ${escapeHtml(m.email)}</a>` : ""}
        </div>
      </article>`;
      })
      .join("");
  }

  function renderEventCardHtml(ev) {
    const media = ev.media || [];
    const firstImg = media.find((m) => m.type === "image");
    const coverSrc = firstImg ? resolveMediaSrc(firstImg.src) : "";
    const imgCount = media.filter((m) => m.type === "image").length;
    const vidCount = media.filter((m) => m.type === "video").length;

    return `
      <article class="card event-card">
        ${
          coverSrc
            ? `<img class="event-cover" src="${escapeHtml(coverSrc)}" alt="${escapeHtml(ev.title)}" loading="lazy" />`
            : `<div class="event-cover" style="display:grid;place-items:center;color:var(--muted);">No Cover Photo</div>`
        }
        <div class="event-body">
          <div class="event-meta">${escapeHtml(ev.year)} · ${escapeHtml(ev.date || "")} · ${escapeHtml(ev.venue || "")}</div>
          <h3>${escapeHtml(ev.title)}</h3>
          <p>${escapeHtml(ev.description)}</p>
          <div class="event-footer">
            <span class="muted-text">${imgCount} Photos · ${vidCount} Videos</span>
            <button type="button" class="btn btn-sm btn-primary" data-open-event="${escapeHtml(ev.id)}" data-event-year="${escapeHtml(ev.year)}">
              Open Archive
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderEvents() {
    const years = [...(siteData.eventYears || [])].sort((a, b) => b.year.localeCompare(a.year));
    const tabsEl = $("eventYearTabs");

    tabsEl.innerHTML =
      `<button type="button" class="pill-btn ${activeEventYear === "all" ? "active" : ""}" data-event-filter-year="all">All Years</button>` +
      years
        .map(
          (y) => `
        <button type="button" class="pill-btn ${activeEventYear === y.year ? "active" : ""}" data-event-filter-year="${escapeHtml(y.year)}">
          ${escapeHtml(y.year)}
        </button>`
        )
        .join("");

    const query = ($("eventSearch").value || "").trim().toLowerCase();
    const list = [];
    years.forEach((yg) => {
      if (activeEventYear !== "all" && yg.year !== activeEventYear) return;
      (yg.events || []).forEach((ev) => {
        if (
          !query ||
          ev.title.toLowerCase().includes(query) ||
          (ev.description || "").toLowerCase().includes(query) ||
          (ev.venue || "").toLowerCase().includes(query)
        ) {
          list.push({ year: yg.year, ...ev });
        }
      });
    });

    list.sort((a, b) => String(b.date).localeCompare(String(a.date)));

    $("eventsGrid").innerHTML = list.length
      ? list.map((ev) => renderEventCardHtml(ev)).join("")
      : `<div class="empty-state">No events found matching your filter.</div>`;
  }

  function renderContact() {
    const ct = siteData.contact || {};
    $("mailtoFallback").href = `mailto:${ct.email || "contact@wumc.edu.bd"}`;
    $("contactInfoCard").innerHTML = `
      <h3>Club Contact Details</h3>
      <div class="contact-list">
        <div class="contact-item">
          <strong>Email</strong>
          <a href="mailto:${escapeHtml(ct.email)}">${escapeHtml(ct.email)}</a>
        </div>
        <div class="contact-item">
          <strong>Phone</strong>
          <a href="tel:${escapeHtml((ct.phone || "").replace(/\s+/g, ""))}">${escapeHtml(ct.phone)}</a>
        </div>
        <div class="contact-item">
          <strong>Address</strong>
          <span>${escapeHtml(ct.address)}</span>
        </div>
        <div class="contact-item">
          <strong>Office Hours</strong>
          <span>${escapeHtml(ct.officeHours)}</span>
        </div>
      </div>
      <div class="social-row">
        ${ct.facebook ? `<a class="btn btn-sm btn-outline" href="${escapeHtml(ct.facebook)}" target="_blank" rel="noopener">Facebook</a>` : ""}
        ${ct.youtube ? `<a class="btn btn-sm btn-outline" href="${escapeHtml(ct.youtube)}" target="_blank" rel="noopener">YouTube</a>` : ""}
        ${ct.github ? `<a class="btn btn-sm btn-outline" href="${escapeHtml(ct.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
        ${ct.mapLink ? `<a class="btn btn-sm btn-outline" href="${escapeHtml(ct.mapLink)}" target="_blank" rel="noopener">Campus Map</a>` : ""}
      </div>
    `;
  }

  function renderAllPublic() {
    renderBrandAndHome();
    renderCommittee();
    renderEvents();
    renderContact();
    updateAdminHeaderBadge();
  }

  // ---------- Event Archive Modal & Lightbox ----------
  let modalEventRef = null;
  let modalMediaFilter = "all";

  function openEventModal(year, eventId) {
    const yg = (siteData.eventYears || []).find((y) => y.year === year);
    const ev = yg ? (yg.events || []).find((e) => e.id === eventId) : null;
    if (!ev) return;

    modalEventRef = { year, event: ev };
    modalMediaFilter = "all";
    $("eventModalFolder").textContent = `Folder: ${ev.folder || `assets/events/${year}/${ev.slug}`}`;
    $("eventModalTitle").textContent = ev.title;
    $("eventModalMeta").textContent = `${year} · ${ev.date || ""} · ${ev.venue || ""}`;
    $("eventModalDesc").textContent = ev.description || "";

    document.querySelectorAll("[data-media-filter]").forEach((b) => {
      b.classList.toggle("active", b.dataset.mediaFilter === "all");
    });

    renderEventModalGallery();
    $("eventModal").classList.remove("hidden");
  }

  function renderEventModalGallery() {
    if (!modalEventRef) return;
    const media = (modalEventRef.event.media || []).filter((m) =>
      modalMediaFilter === "all" ? true : m.type === modalMediaFilter
    );

    if (media.length === 0) {
      $("eventModalGallery").innerHTML = `<div class="empty-state">No media items in this category yet.</div>`;
      return;
    }

    $("eventModalGallery").innerHTML = media
      .map((m) => {
        const src = resolveMediaSrc(m.src);
        if (m.type === "video") {
          const yt = toYouTubeEmbedUrl(src);
          return `
            <div class="media-item">
              ${
                yt
                  ? `<iframe src="${escapeHtml(yt)}" allowfullscreen title="${escapeHtml(m.title)}"></iframe>`
                  : `<video src="${escapeHtml(src)}" controls preload="metadata"></video>`
              }
              <div class="media-caption">🎬 ${escapeHtml(m.title || "Event Video")}</div>
            </div>`;
        }
        return `
          <div class="media-item">
            <img src="${escapeHtml(src)}" alt="${escapeHtml(m.title || "Event photo")}" data-lightbox-src="${escapeHtml(src)}" data-lightbox-title="${escapeHtml(m.title || "")}" loading="lazy" />
            <div class="media-caption">📷 ${escapeHtml(m.title || "Event Photo")}</div>
          </div>`;
      })
      .join("");
  }

  // ---------- Admin Panel ----------
  function isSuperAdmin() {
    return currentAdminUser && currentAdminUser.role === "Super Admin";
  }

  function updateAdminHeaderBadge() {
    if (currentAdminUser) {
      $("adminBtnLabel").textContent = `Admin (${currentAdminUser.role})`;
      $("adminUserBadge").textContent = `Signed in as ${currentAdminUser.displayName} (${currentAdminUser.role})`;
      $("adminLogoutBtn").classList.remove("hidden");
    } else {
      $("adminBtnLabel").textContent = "Admin Panel";
      $("adminUserBadge").textContent = "Sign in to manage website content without coding";
      $("adminLogoutBtn").classList.add("hidden");
    }
  }

  function openAdminModal() {
    updateAdminHeaderBadge();
    if (currentAdminUser) {
      $("adminLoginView").classList.add("hidden");
      $("adminDashboardView").classList.remove("hidden");
      applyRoleVisibility();
      renderAdminTab();
    } else {
      $("adminLoginView").classList.remove("hidden");
      $("adminDashboardView").classList.add("hidden");
    }
    $("adminModal").classList.remove("hidden");
  }

  function applyRoleVisibility() {
    const superAllowed = isSuperAdmin();
    document.querySelectorAll(".admin-tab.super-only").forEach((tab) => {
      tab.classList.toggle("hidden", !superAllowed);
    });
    if (!superAllowed && ["home", "contact", "users"].includes(activeAdminTab)) {
      activeAdminTab = "committees";
    }
    document.querySelectorAll(".admin-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.adminTab === activeAdminTab);
    });
  }

  async function persistAndRefresh(message) {
    await saveLocalSiteData();
    renderAllPublic();
    renderAdminTab();
    if (message) showToast(message);
  }

  function renderAdminTab() {
    if (!currentAdminUser) return;
    applyRoleVisibility();
    const container = $("adminTabContent");

    if (activeAdminTab === "committees") {
      renderAdminCommittees(container);
    } else if (activeAdminTab === "events") {
      renderAdminEvents(container);
    } else if (activeAdminTab === "home" && isSuperAdmin()) {
      renderAdminHome(container);
    } else if (activeAdminTab === "contact" && isSuperAdmin()) {
      renderAdminContact(container);
    } else if (activeAdminTab === "users" && isSuperAdmin()) {
      renderAdminUsers(container);
    } else if (activeAdminTab === "publish") {
      renderAdminPublish(container);
    }
  }

  // --- Admin Tab 1: Committees ---
  function renderAdminCommittees(container) {
    const years = [...(siteData.committees || [])].sort((a, b) => b.year.localeCompare(a.year));
    if (!years.some((c) => c.year === activeCommitteeYear) && years.length > 0) {
      activeCommitteeYear = years[0].year;
    }
    const selected = years.find((c) => c.year === activeCommitteeYear) || null;
    const editMember =
      editingMemberRef && selected && editingMemberRef.year === selected.year
        ? (selected.members || []).find((m) => m.id === editingMemberRef.memberId)
        : null;

    container.innerHTML = `
      <div class="admin-grid">
        <div class="admin-panel-box">
          <h4>Committee Year Folders</h4>
          <form id="addCommitteeYearForm" class="row-gap" style="margin-bottom:0.9rem;flex-wrap:wrap;">
            <input type="text" id="newCommYear" placeholder="Year (e.g. 2027)" required style="flex:1;min-width:120px;background:var(--bg-soft);border:1px solid var(--border);color:var(--text);padding:0.55rem;border-radius:8px;" />
            <input type="text" id="newCommTitle" placeholder="Title (optional)" style="flex:1.5;min-width:150px;background:var(--bg-soft);border:1px solid var(--border);color:var(--text);padding:0.55rem;border-radius:8px;" />
            <button type="submit" class="btn btn-sm btn-primary">+ Add Year</button>
          </form>

          <div class="admin-list">
            ${years
              .map(
                (c) => `
              <div class="admin-list-item">
                <div>
                  <strong>${escapeHtml(c.year)} — ${escapeHtml(c.title)}</strong>
                  <div class="muted-text" style="font-size:0.8rem;">📁 ${escapeHtml(c.folder)} · ${(c.members || []).length} members</div>
                </div>
                <div class="row-gap">
                  <button type="button" class="btn btn-sm ${c.year === activeCommitteeYear ? "btn-primary" : "btn-outline"}" data-adm-select-comm-year="${escapeHtml(c.year)}">Manage</button>
                  <button type="button" class="btn btn-sm btn-danger" data-adm-del-comm-year="${escapeHtml(c.year)}">Delete</button>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="admin-panel-box">
          <h4>${editMember ? "Edit Member" : "Add Committee Member"} ${selected ? `(${escapeHtml(selected.year)})` : ""}</h4>
          ${
            !selected
              ? `<p class="muted-text">Create a committee year folder first.</p>`
              : `
          <form id="committeeMemberForm">
            <div class="form-group">
              <label>Target Folder</label>
              <input type="text" value="${escapeHtml(selected.folder)}" disabled />
            </div>
            <div class="form-group">
              <label for="memName">Full Name</label>
              <input type="text" id="memName" required value="${escapeHtml(editMember ? editMember.name : "")}" placeholder="e.g. Rafiqul Islam" />
            </div>
            <div class="form-group">
              <label for="memPos">Position</label>
              <input type="text" id="memPos" required value="${escapeHtml(editMember ? editMember.position : "")}" placeholder="e.g. Vice President" />
            </div>
            <div class="form-group">
              <label for="memPhone">Phone Number</label>
              <input type="text" id="memPhone" required value="${escapeHtml(editMember ? editMember.phone : "")}" placeholder="+880 17..." />
            </div>
            <div class="form-group">
              <label for="memEmail">Email</label>
              <input type="email" id="memEmail" required value="${escapeHtml(editMember ? editMember.email : "")}" placeholder="member@wumc.edu.bd" />
            </div>
            <div class="form-group">
              <label for="memPhotoFile">Upload Photo (saved in ${escapeHtml(selected.folder)}/)</label>
              <input type="file" id="memPhotoFile" accept="image/*" />
            </div>
            <div class="form-group">
              <label for="memPhotoUrl">Or Photo Path / URL</label>
              <input type="text" id="memPhotoUrl" value="${escapeHtml(editMember ? editMember.photo : "")}" placeholder="assets/committees/${escapeHtml(selected.year)}/photo.jpg" />
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">${editMember ? "Update Member" : "Add Member"}</button>
              ${editMember ? `<button type="button" class="btn btn-outline" id="cancelEditMember">Cancel</button>` : ""}
            </div>
          </form>`
          }
        </div>
      </div>

      ${
        selected
          ? `
      <div class="admin-panel-box" style="margin-top:1.25rem;">
        <h4>Members in ${escapeHtml(selected.year)} (${(selected.members || []).length})</h4>
        <div class="admin-list">
          ${(selected.members || []).length === 0 ? `<p class="muted-text">No members added for ${escapeHtml(selected.year)} yet.</p>` : ""}
          ${(selected.members || [])
            .map(
              (m) => `
            <div class="admin-list-item">
              <div class="row-gap">
                ${m.photo ? `<img class="admin-thumb" src="${escapeHtml(resolveMediaSrc(m.photo))}" alt="${escapeHtml(m.name)}" />` : ""}
                <div>
                  <strong>${escapeHtml(m.name)}</strong> <span class="muted-text">(${escapeHtml(m.position)})</span>
                  <div class="muted-text" style="font-size:0.82rem;">${escapeHtml(m.phone)} · ${escapeHtml(m.email)}</div>
                </div>
              </div>
              <div class="row-gap">
                <button type="button" class="btn btn-sm btn-outline" data-adm-edit-member="${escapeHtml(m.id)}" data-year="${escapeHtml(selected.year)}">Edit</button>
                <button type="button" class="btn btn-sm btn-danger" data-adm-del-member="${escapeHtml(m.id)}" data-year="${escapeHtml(selected.year)}">Delete</button>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>`
          : ""
      }
    `;

    $("addCommitteeYearForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const yr = $("newCommYear").value.trim();
      const title = $("newCommTitle").value.trim() || `Executive Committee ${yr}`;
      if (!yr) return;
      if (siteData.committees.some((c) => c.year === yr)) {
        showToast(`Committee year ${yr} already exists.`);
        return;
      }
      siteData.committees.push({
        year: yr,
        title,
        folder: `assets/committees/${slugify(yr)}`,
        members: []
      });
      activeCommitteeYear = yr;
      await persistAndRefresh(`Added committee folder ${yr}.`);
    });

    if ($("committeeMemberForm")) {
      $("committeeMemberForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const file = $("memPhotoFile").files[0];
        let photo = $("memPhotoUrl").value.trim();
        if (file) {
          photo = await storeUploadedFile(selected.folder, file);
        }
        const memberObj = {
          id: editMember ? editMember.id : `m-${selected.year}-${Date.now().toString(36)}`,
          name: $("memName").value.trim(),
          position: $("memPos").value.trim(),
          phone: $("memPhone").value.trim(),
          email: $("memEmail").value.trim(),
          photo
        };

        if (editMember) {
          const idx = selected.members.findIndex((m) => m.id === editMember.id);
          if (idx >= 0) selected.members[idx] = memberObj;
          editingMemberRef = null;
          await persistAndRefresh("Member updated.");
        } else {
          selected.members.push(memberObj);
          await persistAndRefresh("Member added to " + selected.year + ".");
        }
      });
    }

    if ($("cancelEditMember")) {
      $("cancelEditMember").addEventListener("click", () => {
        editingMemberRef = null;
        renderAdminTab();
      });
    }
  }

  // --- Admin Tab 2: Events & Media Archive ---
  function renderAdminEvents(container) {
    const years = [...(siteData.eventYears || [])].sort((a, b) => b.year.localeCompare(a.year));
    const currentYear =
      editingEventRef?.year || (years[0] ? years[0].year : "2026");

    let editEv = null;
    if (editingEventRef) {
      const yg = years.find((y) => y.year === editingEventRef.year);
      editEv = yg ? (yg.events || []).find((e) => e.id === editingEventRef.eventId) : null;
    }

    const allEvents = [];
    years.forEach((y) => (y.events || []).forEach((ev) => allEvents.push({ year: y.year, ...ev })));
    allEvents.sort((a, b) => String(b.date).localeCompare(String(a.date)));

    container.innerHTML = `
      <div class="admin-grid">
        <div class="admin-panel-box">
          <h4>Event Year Folders</h4>
          <form id="addEventYearForm" class="row-gap" style="margin-bottom:0.9rem;">
            <input type="text" id="newEventYearInput" placeholder="Year (e.g. 2027)" required style="flex:1;background:var(--bg-soft);border:1px solid var(--border);color:var(--text);padding:0.55rem;border-radius:8px;" />
            <button type="submit" class="btn btn-sm btn-primary">+ Add Year</button>
          </form>
          <div class="admin-list" style="margin-bottom:1.25rem;">
            ${years
              .map(
                (y) => `
              <div class="admin-list-item">
                <div><strong>${escapeHtml(y.year)}</strong> <span class="muted-text">(${(y.events || []).length} events)</span></div>
                <button type="button" class="btn btn-sm btn-danger" data-adm-del-ev-year="${escapeHtml(y.year)}">Delete Year</button>
              </div>`
              )
              .join("")}
          </div>

          <h4>All Events (${allEvents.length})</h4>
          <div class="admin-list">
            ${allEvents.length === 0 ? `<p class="muted-text">No events yet.</p>` : ""}
            ${allEvents
              .map(
                (ev) => `
              <div class="admin-list-item">
                <div>
                  <strong>${escapeHtml(ev.title)}</strong> <span class="muted-text">(${escapeHtml(ev.year)})</span>
                  <div class="muted-text" style="font-size:0.8rem;">📁 ${escapeHtml(ev.folder)} · ${(ev.media || []).length} media</div>
                </div>
                <div class="row-gap">
                  <button type="button" class="btn btn-sm btn-outline" data-adm-edit-event="${escapeHtml(ev.id)}" data-year="${escapeHtml(ev.year)}">Edit / Media</button>
                  <button type="button" class="btn btn-sm btn-danger" data-adm-del-event="${escapeHtml(ev.id)}" data-year="${escapeHtml(ev.year)}">Delete</button>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="admin-panel-box">
          <h4>${editEv ? `Edit Event: ${escapeHtml(editEv.title)}` : "Create New Event"}</h4>
          ${
            years.length === 0
              ? `<p class="muted-text">Add an Event Year folder first.</p>`
              : `
          <form id="eventForm">
            <div class="form-group">
              <label for="evYearSelect">Event Year</label>
              <select id="evYearSelect" ${editEv ? "disabled" : ""}>
                ${years.map((y) => `<option value="${escapeHtml(y.year)}" ${y.year === currentYear ? "selected" : ""}>${escapeHtml(y.year)}</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="evTitle">Event Title</label>
              <input type="text" id="evTitle" required value="${escapeHtml(editEv ? editEv.title : "")}" placeholder="e.g. Annual Tech Fest" />
            </div>
            <div class="form-group">
              <label for="evDate">Date</label>
              <input type="date" id="evDate" required value="${escapeHtml(editEv ? editEv.date : "")}" />
            </div>
            <div class="form-group">
              <label for="evVenue">Venue</label>
              <input type="text" id="evVenue" required value="${escapeHtml(editEv ? editEv.venue : "")}" placeholder="Main Auditorium" />
            </div>
            <div class="form-group">
              <label for="evDesc">Description</label>
              <textarea id="evDesc" rows="3" required>${escapeHtml(editEv ? editEv.description : "")}</textarea>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">${editEv ? "Save Event Info" : "Create Event"}</button>
              ${editEv ? `<button type="button" class="btn btn-outline" id="cancelEditEvent">Done / New Event</button>` : ""}
            </div>
          </form>`
          }

          ${
            editEv
              ? `
          <hr style="border:0;border-top:1px solid var(--border);margin:1.25rem 0;" />
          <h4>Upload Photos &amp; Videos to <code>${escapeHtml(editEv.folder)}</code></h4>
          <form id="eventMediaUploadForm">
            <div class="form-group">
              <label for="evMediaFiles">Upload Photos or Videos (MP4/WebM/JPG/PNG)</label>
              <input type="file" id="evMediaFiles" accept="image/*,video/*" multiple />
            </div>
            <div class="form-group">
              <label for="evVideoUrl">Or Add YouTube / Video / Image URL</label>
              <input type="url" id="evVideoUrl" placeholder="https://youtube.com/watch?v=... or image URL" />
            </div>
            <div class="form-group">
              <label for="evMediaType">URL Type (when adding URL)</label>
              <select id="evMediaType">
                <option value="video">Video (YouTube / MP4 URL)</option>
                <option value="image">Photo URL</option>
              </select>
            </div>
            <div class="form-group">
              <label for="evMediaCaption">Caption / Title</label>
              <input type="text" id="evMediaCaption" placeholder="e.g. Opening Ceremony Highlights" />
            </div>
            <button type="submit" class="btn btn-accent">Add to Event Archive</button>
          </form>

          <div class="admin-list" style="margin-top:1rem;">
            ${(editEv.media || [])
              .map(
                (m) => `
              <div class="admin-list-item">
                <div style="font-size:0.86rem;">
                  <strong>${m.type === "video" ? "🎬" : "📷"} ${escapeHtml(m.title || "Media")}</strong>
                  <div class="muted-text" style="font-size:0.78rem;word-break:break-all;">${escapeHtml(m.src)}</div>
                </div>
                <button type="button" class="btn btn-sm btn-danger" data-adm-del-media="${escapeHtml(m.id)}">Remove</button>
              </div>`
              )
              .join("")}
          </div>`
              : ""
          }
        </div>
      </div>
    `;

    $("addEventYearForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const yr = $("newEventYearInput").value.trim();
      if (!yr) return;
      if (siteData.eventYears.some((y) => y.year === yr)) {
        showToast(`Event year ${yr} already exists.`);
        return;
      }
      siteData.eventYears.push({ year: yr, events: [] });
      await persistAndRefresh(`Added event year folder ${yr}.`);
    });

    if ($("eventForm")) {
      $("eventForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const yr = editEv ? editingEventRef.year : $("evYearSelect").value;
        const yg = siteData.eventYears.find((y) => y.year === yr);
        if (!yg) return;

        const title = $("evTitle").value.trim();
        const slug = editEv ? editEv.slug : `${slugify(title)}-${Date.now().toString(36).slice(-3)}`;
        const folder = editEv ? editEv.folder : `assets/events/${slugify(yr)}/${slug}`;

        if (editEv) {
          editEv.title = title;
          editEv.date = $("evDate").value;
          editEv.venue = $("evVenue").value.trim();
          editEv.description = $("evDesc").value.trim();
          await persistAndRefresh("Event details updated.");
        } else {
          const newEv = {
            id: `ev-${yr}-${Date.now().toString(36)}`,
            title,
            slug,
            date: $("evDate").value,
            venue: $("evVenue").value.trim(),
            description: $("evDesc").value.trim(),
            folder,
            media: []
          };
          yg.events.push(newEv);
          editingEventRef = { year: yr, eventId: newEv.id };
          await persistAndRefresh("Event created. You can now upload photos & videos.");
        }
      });
    }

    if ($("cancelEditEvent")) {
      $("cancelEditEvent").addEventListener("click", () => {
        editingEventRef = null;
        renderAdminTab();
      });
    }

    if ($("eventMediaUploadForm")) {
      $("eventMediaUploadForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!editEv) return;
        const files = Array.from($("evMediaFiles").files || []);
        const urlVal = $("evVideoUrl").value.trim();
        const caption = $("evMediaCaption").value.trim();
        let added = 0;

        for (const file of files) {
          const path = await storeUploadedFile(editEv.folder, file);
          const type = file.type.startsWith("video/") ? "video" : "image";
          editEv.media.push({
            id: `med-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
            type,
            title: caption || file.name,
            src: path
          });
          added++;
        }

        if (urlVal) {
          editEv.media.push({
            id: `med-${Date.now().toString(36)}`,
            type: $("evMediaType").value,
            title: caption || "External Media",
            src: urlVal
          });
          added++;
        }

        if (added === 0) {
          showToast("Select files or enter a URL first.");
          return;
        }
        await persistAndRefresh(`Added ${added} media item(s) to ${editEv.folder}.`);
      });
    }
  }

  // --- Admin Tab 3: Home Page (Super Admin only) ---
  function renderAdminHome(container) {
    const c = siteData.club;
    container.innerHTML = `
      <div class="admin-panel-box">
        <h4>Home Page &amp; Club Identity (Super Admin)</h4>
        <form id="homeSettingsForm">
          <div class="admin-grid">
            <div>
              <div class="form-group">
                <label for="hmClubName">Club Full Name</label>
                <input type="text" id="hmClubName" required value="${escapeHtml(c.name)}" />
              </div>
              <div class="form-group">
                <label for="hmShortName">Short Name</label>
                <input type="text" id="hmShortName" required value="${escapeHtml(c.shortName)}" />
              </div>
              <div class="form-group">
                <label for="hmTagline">Tagline</label>
                <input type="text" id="hmTagline" required value="${escapeHtml(c.tagline)}" />
              </div>
              <div class="form-group">
                <label for="hmHeroTitle">Hero Headline</label>
                <input type="text" id="hmHeroTitle" required value="${escapeHtml(c.heroTitle)}" />
              </div>
            </div>
            <div>
              <div class="form-group">
                <label for="hmHeroSub">Hero Subtitle</label>
                <textarea id="hmHeroSub" rows="3" required>${escapeHtml(c.heroSubtitle)}</textarea>
              </div>
              <div class="form-group">
                <label for="hmAboutTitle">About Section Title</label>
                <input type="text" id="hmAboutTitle" required value="${escapeHtml(c.aboutTitle)}" />
              </div>
              <div class="form-group">
                <label for="hmAboutText">About Description</label>
                <textarea id="hmAboutText" rows="4" required>${escapeHtml(c.aboutText)}</textarea>
              </div>
            </div>
          </div>

          <h4 style="margin-top:1rem;">Quick Stats (3 Boxes)</h4>
          <div class="cards-grid three-col" style="margin-bottom:1rem;">
            ${[0, 1, 2]
              .map((i) => {
                const st = (c.stats && c.stats[i]) || { label: "", value: "" };
                return `
              <div class="card">
                <div class="form-group">
                  <label>Stat ${i + 1} Value</label>
                  <input type="text" id="statVal${i}" value="${escapeHtml(st.value)}" />
                </div>
                <div class="form-group" style="margin-bottom:0;">
                  <label>Stat ${i + 1} Label</label>
                  <input type="text" id="statLab${i}" value="${escapeHtml(st.label)}" />
                </div>
              </div>`;
              })
              .join("")}
          </div>

          <button type="submit" class="btn btn-primary">Save Home Page</button>
        </form>
      </div>
    `;

    $("homeSettingsForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      siteData.club.name = $("hmClubName").value.trim();
      siteData.club.shortName = $("hmShortName").value.trim();
      siteData.club.tagline = $("hmTagline").value.trim();
      siteData.club.heroTitle = $("hmHeroTitle").value.trim();
      siteData.club.heroSubtitle = $("hmHeroSub").value.trim();
      siteData.club.aboutTitle = $("hmAboutTitle").value.trim();
      siteData.club.aboutText = $("hmAboutText").value.trim();
      siteData.club.stats = [0, 1, 2].map((i) => ({
        value: $(`statVal${i}`).value.trim(),
        label: $(`statLab${i}`).value.trim()
      }));
      await persistAndRefresh("Home page updated.");
    });
  }

  // --- Admin Tab 4: Contact & Inbox (Super Admin only) ---
  function renderAdminContact(container) {
    const ct = siteData.contact || {};
    const inquiries = siteData.inquiries || [];

    container.innerHTML = `
      <div class="admin-grid">
        <div class="admin-panel-box">
          <h4>Contact Details</h4>
          <form id="contactSettingsForm">
            <div class="form-group"><label>Email</label><input type="email" id="ctEmail" required value="${escapeHtml(ct.email || "")}" /></div>
            <div class="form-group"><label>Phone</label><input type="text" id="ctPhone" required value="${escapeHtml(ct.phone || "")}" /></div>
            <div class="form-group"><label>Address</label><input type="text" id="ctAddress" required value="${escapeHtml(ct.address || "")}" /></div>
            <div class="form-group"><label>Office Hours</label><input type="text" id="ctHours" required value="${escapeHtml(ct.officeHours || "")}" /></div>
            <div class="form-group"><label>Facebook URL</label><input type="url" id="ctFb" value="${escapeHtml(ct.facebook || "")}" /></div>
            <div class="form-group"><label>YouTube URL</label><input type="url" id="ctYt" value="${escapeHtml(ct.youtube || "")}" /></div>
            <div class="form-group"><label>GitHub URL</label><input type="url" id="ctGh" value="${escapeHtml(ct.github || "")}" /></div>
            <div class="form-group"><label>Google Map URL</label><input type="url" id="ctMap" value="${escapeHtml(ct.mapLink || "")}" /></div>
            <button type="submit" class="btn btn-primary">Save Contact Details</button>
          </form>
        </div>

        <div class="admin-panel-box">
          <h4>Contact Form Messages (${inquiries.length})</h4>
          <div class="admin-list">
            ${inquiries.length === 0 ? `<p class="muted-text">No visitor messages yet.</p>` : ""}
            ${inquiries
              .map(
                (msg) => `
              <div class="admin-list-item" style="align-items:flex-start;">
                <div>
                  <strong>${escapeHtml(msg.subject)}</strong>
                  <div class="muted-text" style="font-size:0.82rem;">${escapeHtml(msg.name)} (${escapeHtml(msg.email)}) · ${escapeHtml(msg.date)}</div>
                  <p style="font-size:0.88rem;margin-top:0.35rem;">${escapeHtml(msg.message)}</p>
                </div>
                <button type="button" class="btn btn-sm btn-danger" data-adm-del-inquiry="${escapeHtml(msg.id)}">Delete</button>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    $("contactSettingsForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      siteData.contact = {
        email: $("ctEmail").value.trim(),
        phone: $("ctPhone").value.trim(),
        address: $("ctAddress").value.trim(),
        officeHours: $("ctHours").value.trim(),
        facebook: $("ctFb").value.trim(),
        youtube: $("ctYt").value.trim(),
        github: $("ctGh").value.trim(),
        mapLink: $("ctMap").value.trim()
      };
      await persistAndRefresh("Contact details updated.");
    });
  }

  // --- Admin Tab 5: Users & Roles (Super Admin only) ---
  function renderAdminUsers(container) {
    container.innerHTML = `
      <div class="admin-grid">
        <div class="admin-panel-box">
          <h4>Add / Update Admin User</h4>
          <form id="userForm">
            <div class="form-group">
              <label for="uUsername">Username</label>
              <input type="text" id="uUsername" required placeholder="e.g. editor2" />
            </div>
            <div class="form-group">
              <label for="uDisplayName">Display Name</label>
              <input type="text" id="uDisplayName" required placeholder="e.g. Media Coordinator" />
            </div>
            <div class="form-group">
              <label for="uRole">Role</label>
              <select id="uRole">
                <option value="Content Editor">Content Editor (Committees &amp; Events)</option>
                <option value="Super Admin">Super Admin (Full Control)</option>
              </select>
            </div>
            <div class="form-group">
              <label for="uPassword">Password</label>
              <input type="password" id="uPassword" required placeholder="Choose strong password" />
            </div>
            <button type="submit" class="btn btn-primary">Save User</button>
          </form>
        </div>

        <div class="admin-panel-box">
          <h4>Existing Admin Accounts</h4>
          <div class="admin-list">
            ${(siteData.users || [])
              .map(
                (u) => `
              <div class="admin-list-item">
                <div>
                  <strong>${escapeHtml(u.displayName)}</strong> (<code>${escapeHtml(u.username)}</code>)
                  <div class="muted-text" style="font-size:0.82rem;">Role: ${escapeHtml(u.role)}</div>
                </div>
                ${
                  u.id === currentAdminUser.id
                    ? `<span class="muted-text" style="font-size:0.8rem;">Current User</span>`
                    : `<button type="button" class="btn btn-sm btn-danger" data-adm-del-user="${escapeHtml(u.id)}">Remove</button>`
                }
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    $("userForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = $("uUsername").value.trim().toLowerCase();
      const displayName = $("uDisplayName").value.trim();
      const role = $("uRole").value;
      const pwHash = await sha256($("uPassword").value);

      const existing = siteData.users.find((u) => u.username.toLowerCase() === username);
      if (existing) {
        existing.displayName = displayName;
        existing.role = role;
        existing.passwordHash = pwHash;
        await persistAndRefresh(`Updated user "${username}".`);
      } else {
        siteData.users.push({
          id: `u-${Date.now().toString(36)}`,
          username,
          displayName,
          role,
          passwordHash: pwHash
        });
        await persistAndRefresh(`Created ${role} "${username}".`);
      }
    });
  }

  // --- Admin Tab 6: Publish to GitHub Pages / Export ---
  async function renderAdminPublish(container) {
    const ghCfg = JSON.parse(localStorage.getItem(LOCAL_GH_KEY) || "{}");
    const pendingMedia = await dbGetAllMedia();

    container.innerHTML = `
      <div class="notice-box">
        <strong>How Live Updates Work Without a Server:</strong> Any changes you make save immediately in this browser for instant preview.
        To make your updates live for all visitors on GitHub Pages, either use <strong>One-Click Publish to GitHub</strong> below (no SSH or Git CLI needed) or download <code>data/site-data.json</code> and upload it to GitHub.
      </div>

      <div class="admin-grid">
        <div class="admin-panel-box">
          <h4>One-Click Publish to GitHub (HTTPS API)</h4>
          <form id="githubPublishForm">
            <div class="form-group">
              <label for="ghRepo">GitHub Repository (owner/repo)</label>
              <input type="text" id="ghRepo" required value="${escapeHtml(ghCfg.repo || "")}" placeholder="username/wumc-website" />
            </div>
            <div class="form-group">
              <label for="ghBranch">Branch</label>
              <input type="text" id="ghBranch" required value="${escapeHtml(ghCfg.branch || "main")}" />
            </div>
            <div class="form-group">
              <label for="ghToken">GitHub Personal Access Token (saved only in this browser)</label>
              <input type="password" id="ghToken" required value="${escapeHtml(ghCfg.token || "")}" placeholder="github_pat_..." />
            </div>
            <button type="submit" class="btn btn-primary" id="ghPublishBtn">Publish Changes to GitHub (${pendingMedia.length} new media file(s))</button>
            <p class="form-status" id="ghPublishStatus"></p>
          </form>
        </div>

        <div class="admin-panel-box">
          <h4>Manual Export / Backup / Reset</h4>
          <div class="form-actions" style="margin-bottom:1rem;">
            <button type="button" class="btn btn-accent" id="exportJsonBtn">Download data/site-data.json</button>
            <button type="button" class="btn btn-outline" id="resetLocalBtn">Reset Local Preview to Repo</button>
          </div>

          <div class="form-group">
            <label for="importJsonInput">Import site-data.json Backup</label>
            <input type="file" id="importJsonInput" accept="application/json,.json" />
          </div>

          <h4 style="margin-top:1rem;">Pending Uploaded Media (${pendingMedia.length})</h4>
          <div class="admin-list">
            ${pendingMedia.length === 0 ? `<p class="muted-text">No pending local media uploads.</p>` : ""}
            ${pendingMedia
              .map(
                (m) => `
              <div class="admin-list-item">
                <div style="font-size:0.82rem;word-break:break-all;">📁 <code>${escapeHtml(m.path)}</code></div>
                <button type="button" class="btn btn-sm btn-outline" data-download-media="${escapeHtml(m.path)}">Download</button>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    $("githubPublishForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const repo = $("ghRepo").value.trim();
      const branch = $("ghBranch").value.trim() || "main";
      const token = $("ghToken").value.trim();
      localStorage.setItem(LOCAL_GH_KEY, JSON.stringify({ repo, branch, token }));

      const statusEl = $("ghPublishStatus");
      statusEl.classList.remove("error");
      statusEl.textContent = "Publishing to GitHub...";

      try {
        // 1. Upload pending media files into their exact folder paths
        const mediaFiles = await dbGetAllMedia();
        for (const item of mediaFiles) {
          const b64 = await fileToBase64(item.blob);
          await githubUpsertFile(repo, branch, token, item.path, b64, `Upload ${item.path}`);
        }

        // 2. Upload data/site-data.json
        const jsonString = JSON.stringify(siteData, null, 2);
        const jsonB64 = await fileToBase64(new Blob([jsonString], { type: "application/json" }));
        await githubUpsertFile(repo, branch, token, "data/site-data.json", jsonB64, "Update WUMC site data via Admin Panel");

        await dbClearMedia();
        statusEl.textContent = `Published ${mediaFiles.length} media file(s) and data/site-data.json to ${repo} (${branch}). GitHub Pages will update in ~1 minute.`;
        showToast("Published to GitHub successfully!");
      } catch (err) {
        statusEl.classList.add("error");
        statusEl.textContent = `Publish failed: ${err.message}`;
      }
    });

    $("exportJsonBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(siteData, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "site-data.json";
      a.click();
      showToast("Downloaded site-data.json");
    });

    $("resetLocalBtn").addEventListener("click", async () => {
      await dbDelete("kv", "siteData");
      await dbClearMedia();
      mediaObjectUrls.clear();
      await loadInitialData();
      renderAllPublic();
      renderAdminTab();
      showToast("Local edits cleared; synced with repository data.");
    });

    $("importJsonInput").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!parsed.club || !parsed.committees) throw new Error("Invalid site-data.json format");
        siteData = parsed;
        await persistAndRefresh("Imported site-data.json successfully.");
      } catch (err) {
        showToast("Import failed: " + err.message);
      }
    });
  }

  async function githubUpsertFile(repo, branch, token, path, contentBase64, message) {
    const apiBase = `https://api.github.com/repos/${repo}/contents/${path}`;
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    };

    let sha = undefined;
    const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}`, { headers });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    } else if (getRes.status !== 404) {
      const errBody = await getRes.json().catch(() => ({}));
      throw new Error(errBody.message || `GitHub GET ${path} returned ${getRes.status}`);
    }

    const putRes = await fetch(apiBase, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message,
        content: contentBase64,
        branch,
        ...(sha ? { sha } : {})
      })
    });

    if (!putRes.ok) {
      const errBody = await putRes.json().catch(() => ({}));
      throw new Error(errBody.message || `GitHub PUT ${path} returned ${putRes.status}`);
    }
  }

  // ---------- Global Event Delegation ----------
  function bindEvents() {
    // Navigation links
    document.addEventListener("click", async (e) => {
      const navTarget = e.target.closest("[data-nav]");
      if (navTarget) {
        e.preventDefault();
        showSection(navTarget.dataset.nav);
        return;
      }

      const commYrBtn = e.target.closest("[data-committee-year]");
      if (commYrBtn) {
        activeCommitteeYear = commYrBtn.dataset.committeeYear;
        renderCommittee();
        return;
      }

      const evFilterBtn = e.target.closest("[data-event-filter-year]");
      if (evFilterBtn) {
        activeEventYear = evFilterBtn.dataset.eventFilterYear;
        renderEvents();
        return;
      }

      const openEvBtn = e.target.closest("[data-open-event]");
      if (openEvBtn) {
        openEventModal(openEvBtn.dataset.eventYear, openEvBtn.dataset.openEvent);
        return;
      }

      const mediaFilterBtn = e.target.closest("[data-media-filter]");
      if (mediaFilterBtn) {
        modalMediaFilter = mediaFilterBtn.dataset.mediaFilter;
        document.querySelectorAll("[data-media-filter]").forEach((b) =>
          b.classList.toggle("active", b === mediaFilterBtn)
        );
        renderEventModalGallery();
        return;
      }

      const lbTarget = e.target.closest("[data-lightbox-src]");
      if (lbTarget) {
        $("lightboxImg").src = lbTarget.dataset.lightboxSrc;
        $("lightboxCaption").textContent = lbTarget.dataset.lightboxTitle || "";
        $("lightboxModal").classList.remove("hidden");
        return;
      }

      const adminTabBtn = e.target.closest("[data-admin-tab]");
      if (adminTabBtn) {
        activeAdminTab = adminTabBtn.dataset.adminTab;
        renderAdminTab();
        return;
      }

      // Admin actions
      const selCommYr = e.target.closest("[data-adm-select-comm-year]");
      if (selCommYr) {
        activeCommitteeYear = selCommYr.dataset.admSelectCommYear;
        editingMemberRef = null;
        renderAdminTab();
        return;
      }

      const delCommYr = e.target.closest("[data-adm-del-comm-year]");
      if (delCommYr) {
        const yr = delCommYr.dataset.admDelCommYear;
        siteData.committees = siteData.committees.filter((c) => c.year !== yr);
        await persistAndRefresh(`Deleted committee year ${yr}.`);
        return;
      }

      const editMemBtn = e.target.closest("[data-adm-edit-member]");
      if (editMemBtn) {
        editingMemberRef = { year: editMemBtn.dataset.year, memberId: editMemBtn.dataset.admEditMember };
        renderAdminTab();
        return;
      }

      const delMemBtn = e.target.closest("[data-adm-del-member]");
      if (delMemBtn) {
        const c = siteData.committees.find((x) => x.year === delMemBtn.dataset.year);
        if (c) {
          c.members = c.members.filter((m) => m.id !== delMemBtn.dataset.admDelMember);
          await persistAndRefresh("Member removed.");
        }
        return;
      }

      const delEvYr = e.target.closest("[data-adm-del-ev-year]");
      if (delEvYr) {
        const yr = delEvYr.dataset.admDelEvYear;
        siteData.eventYears = siteData.eventYears.filter((y) => y.year !== yr);
        if (editingEventRef?.year === yr) editingEventRef = null;
        await persistAndRefresh(`Deleted event year ${yr}.`);
        return;
      }

      const editEvBtn = e.target.closest("[data-adm-edit-event]");
      if (editEvBtn) {
        editingEventRef = { year: editEvBtn.dataset.year, eventId: editEvBtn.dataset.admEditEvent };
        renderAdminTab();
        return;
      }

      const delEvBtn = e.target.closest("[data-adm-del-event]");
      if (delEvBtn) {
        const yg = siteData.eventYears.find((y) => y.year === delEvBtn.dataset.year);
        if (yg) {
          yg.events = yg.events.filter((ev) => ev.id !== delEvBtn.dataset.admDelEvent);
          if (editingEventRef?.eventId === delEvBtn.dataset.admDelEvent) editingEventRef = null;
          await persistAndRefresh("Event deleted.");
        }
        return;
      }

      const delMedBtn = e.target.closest("[data-adm-del-media]");
      if (delMedBtn && editingEventRef) {
        const yg = siteData.eventYears.find((y) => y.year === editingEventRef.year);
        const ev = yg ? yg.events.find((x) => x.id === editingEventRef.eventId) : null;
        if (ev) {
          ev.media = ev.media.filter((m) => m.id !== delMedBtn.dataset.admDelMedia);
          await persistAndRefresh("Media removed.");
        }
        return;
      }

      const delInqBtn = e.target.closest("[data-adm-del-inquiry]");
      if (delInqBtn) {
        siteData.inquiries = (siteData.inquiries || []).filter((i) => i.id !== delInqBtn.dataset.admDelInquiry);
        await persistAndRefresh("Inquiry deleted.");
        return;
      }

      const delUserBtn = e.target.closest("[data-adm-del-user]");
      if (delUserBtn) {
        siteData.users = siteData.users.filter((u) => u.id !== delUserBtn.dataset.admDelUser);
        await persistAndRefresh("User removed.");
        return;
      }

      const dlMediaBtn = e.target.closest("[data-download-media]");
      if (dlMediaBtn) {
        const item = await dbGet("media", dlMediaBtn.dataset.downloadMedia);
        if (item && item.blob) {
          const a = document.createElement("a");
          a.href = URL.createObjectURL(item.blob);
          a.download = item.name || "media";
          a.click();
        }
      }
    });

    // Mobile menu
    $("menuToggle").addEventListener("click", () => {
      const nav = $("mainNav");
      const open = nav.classList.toggle("open");
      $("menuToggle").setAttribute("aria-expanded", String(open));
    });

    // Searches
    $("committeeSearch").addEventListener("input", renderCommittee);
    $("eventSearch").addEventListener("input", renderEvents);

    // Contact form
    $("contactForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      siteData.inquiries = siteData.inquiries || [];
      siteData.inquiries.unshift({
        id: `inq-${Date.now().toString(36)}`,
        name: $("inqName").value.trim(),
        email: $("inqEmail").value.trim(),
        subject: $("inqSubject").value.trim(),
        message: $("inqMessage").value.trim(),
        date: new Date().toLocaleDateString()
      });
      await saveLocalSiteData();
      e.target.reset();
      $("contactFormStatus").textContent = "Thank you! Your message has been saved.";
      showToast("Message submitted.");
    });

    // Modals
    $("closeEventModal").addEventListener("click", () => $("eventModal").classList.add("hidden"));
    $("closeLightbox").addEventListener("click", () => $("lightboxModal").classList.add("hidden"));
    $("openAdminBtn").addEventListener("click", openAdminModal);
    $("closeAdminModal").addEventListener("click", () => $("adminModal").classList.add("hidden"));

    // Admin Login & Logout
    $("adminLoginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const uname = $("loginUsername").value.trim().toLowerCase();
      const pwHash = await sha256($("loginPassword").value);
      const user = (siteData.users || []).find(
        (u) => u.username.toLowerCase() === uname && u.passwordHash === pwHash
      );
      if (!user) {
        $("loginError").textContent = "Invalid username or password.";
        return;
      }
      $("loginError").textContent = "";
      currentAdminUser = user;
      sessionStorage.setItem(SESSION_USER_KEY, JSON.stringify({ id: user.id }));
      e.target.reset();
      openAdminModal();
      showToast(`Welcome, ${user.displayName} (${user.role})`);
    });

    $("adminLogoutBtn").addEventListener("click", () => {
      currentAdminUser = null;
      sessionStorage.removeItem(SESSION_USER_KEY);
      openAdminModal();
      showToast("Signed out.");
    });
  }

  // ---------- Boot ----------
  document.addEventListener("DOMContentLoaded", async () => {
    bindEvents();
    await loadInitialData();
    renderAllPublic();
  });
})();
