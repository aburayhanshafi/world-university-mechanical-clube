(() => {
  "use strict";

  const DB_NAME = "wumc_site_db";
  const DB_VERSION = 1;
  const LOCAL_GH_KEY = "wumc_github_config";
  const SESSION_USER_KEY = "wumc_session_user";

  const DEFAULT_TEAM_TEMPLATES = [
    { name: "Secretarial Board", slug: "secretarial-board" },
    { name: "Technical Team", slug: "technical-team" },
    { name: "CAD Team", slug: "cad-team" },
    { name: "Event Management Team", slug: "event-management-team" },
    { name: "Sports Team", slug: "sports-team" },
    { name: "Public Relation Team", slug: "public-relation-team" }
  ];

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
        year: "2026-2027",
        title: "Executive Committee 2026–2027",
        folder: "assets/committees/2026-2027",
        departments: [
          {
            id: "dept-secretarial-2627",
            name: "Secretarial Board",
            slug: "secretarial-board",
            folder: "assets/committees/2026-2027/secretarial-board",
            members: [
              {
                id: "m-2627-sb-1",
                name: "Arafat Rahman",
                position: "President",
                phone: "+880 1700-100001",
                email: "president@wumc.edu.bd",
                photo: "assets/committees/2026-2027/secretarial-board/member-demo.svg"
              },
              {
                id: "m-2627-sb-2",
                name: "Nusrat Hossain",
                position: "General Secretary",
                phone: "+880 1700-100002",
                email: "secretary@wumc.edu.bd",
                photo: "assets/committees/2026-2027/secretarial-board/member-demo.svg"
              }
            ]
          },
          {
            id: "dept-technical-2627",
            name: "Technical Team",
            slug: "technical-team",
            folder: "assets/committees/2026-2027/technical-team",
            members: [
              {
                id: "m-2627-tech-1",
                name: "Mehedi Hasan",
                position: "Technical Lead",
                phone: "+880 1700-100003",
                email: "technical@wumc.edu.bd",
                photo: "assets/committees/2026-2027/technical-team/member-demo.svg"
              }
            ]
          },
          {
            id: "dept-cad-2627",
            name: "CAD Team",
            slug: "cad-team",
            folder: "assets/committees/2026-2027/cad-team",
            members: [
              {
                id: "m-2627-cad-1",
                name: "Sadia Afrin",
                position: "CAD Team Lead",
                phone: "+880 1700-100004",
                email: "cad@wumc.edu.bd",
                photo: "assets/committees/2026-2027/cad-team/member-demo.svg"
              }
            ]
          },
          {
            id: "dept-event-2627",
            name: "Event Management Team",
            slug: "event-management-team",
            folder: "assets/committees/2026-2027/event-management-team",
            members: [
              {
                id: "m-2627-ev-1",
                name: "Rakibul Islam",
                position: "Event Coordinator",
                phone: "+880 1700-100005",
                email: "events@wumc.edu.bd",
                photo: "assets/committees/2026-2027/event-management-team/member-demo.svg"
              }
            ]
          },
          {
            id: "dept-sports-2627",
            name: "Sports Team",
            slug: "sports-team",
            folder: "assets/committees/2026-2027/sports-team",
            members: [
              {
                id: "m-2627-sp-1",
                name: "Tariqul Alam",
                position: "Sports Secretary",
                phone: "+880 1700-100006",
                email: "sports@wumc.edu.bd",
                photo: "assets/committees/2026-2027/sports-team/member-demo.svg"
              }
            ]
          },
          {
            id: "dept-pr-2627",
            name: "Public Relation Team",
            slug: "public-relation-team",
            folder: "assets/committees/2026-2027/public-relation-team",
            members: [
              {
                id: "m-2627-pr-1",
                name: "Farhana Akter",
                position: "Public Relations Lead",
                phone: "+880 1700-100007",
                email: "pr@wumc.edu.bd",
                photo: "assets/committees/2026-2027/public-relation-team/member-demo.svg"
              }
            ]
          }
        ]
      },
      {
        year: "2025-2026",
        title: "Executive Committee 2025–2026",
        folder: "assets/committees/2025-2026",
        departments: [
          {
            id: "dept-secretarial-2526",
            name: "Secretarial Board",
            slug: "secretarial-board",
            folder: "assets/committees/2025-2026/secretarial-board",
            members: [
              {
                id: "m-2526-sb-1",
                name: "Kamrul Hasan",
                position: "President (2025–2026)",
                phone: "+880 1700-200001",
                email: "president2526@wumc.edu.bd",
                photo: "assets/committees/2025-2026/secretarial-board/member-demo.svg"
              },
              {
                id: "m-2526-sb-2",
                name: "Tasnim Tabassum",
                position: "General Secretary (2025–2026)",
                phone: "+880 1700-200002",
                email: "secretary2526@wumc.edu.bd",
                photo: "assets/committees/2025-2026/secretarial-board/member-demo.svg"
              }
            ]
          },
          {
            id: "dept-technical-2526",
            name: "Technical Team",
            slug: "technical-team",
            folder: "assets/committees/2025-2026/technical-team",
            members: [
              {
                id: "m-2526-tech-1",
                name: "Imran Khan",
                position: "Technical Lead",
                phone: "+880 1700-200003",
                email: "tech2526@wumc.edu.bd",
                photo: "assets/committees/2025-2026/technical-team/member-demo.svg"
              }
            ]
          },
          {
            id: "dept-cad-2526",
            name: "CAD Team",
            slug: "cad-team",
            folder: "assets/committees/2025-2026/cad-team",
            members: [
              {
                id: "m-2526-cad-1",
                name: "Nafisa Chowdhury",
                position: "CAD Coordinator",
                phone: "+880 1700-200004",
                email: "cad2526@wumc.edu.bd",
                photo: "assets/committees/2025-2026/cad-team/member-demo.svg"
              }
            ]
          },
          {
            id: "dept-event-2526",
            name: "Event Management Team",
            slug: "event-management-team",
            folder: "assets/committees/2025-2026/event-management-team",
            members: [
              {
                id: "m-2526-ev-1",
                name: "Shafiqul Islam",
                position: "Event Head",
                phone: "+880 1700-200005",
                email: "event2526@wumc.edu.bd",
                photo: "assets/committees/2025-2026/event-management-team/member-demo.svg"
              }
            ]
          },
          {
            id: "dept-sports-2526",
            name: "Sports Team",
            slug: "sports-team",
            folder: "assets/committees/2025-2026/sports-team",
            members: [
              {
                id: "m-2526-sp-1",
                name: "Sabbir Ahmed",
                position: "Sports Coordinator",
                phone: "+880 1700-200006",
                email: "sports2526@wumc.edu.bd",
                photo: "assets/committees/2025-2026/sports-team/member-demo.svg"
              }
            ]
          },
          {
            id: "dept-pr-2526",
            name: "Public Relation Team",
            slug: "public-relation-team",
            folder: "assets/committees/2025-2026/public-relation-team",
            members: [
              {
                id: "m-2526-pr-1",
                name: "Mahmudul Haque",
                position: "PR Coordinator",
                phone: "+880 1700-200007",
                email: "pr2526@wumc.edu.bd",
                photo: "assets/committees/2025-2026/public-relation-team/member-demo.svg"
              }
            ]
          }
        ]
      }
    ],
    generalMembers: {
      title: "Official General Members",
      folder: "assets/general-members",
      members: [
        {
          id: "gm-1",
          name: "Tanvir Ahmed",
          position: "Official General Member (ME Batch 52)",
          phone: "+880 1700-300001",
          email: "tanvir.me@wumc.edu.bd",
          photo: "assets/general-members/member-demo.svg"
        },
        {
          id: "gm-2",
          name: "Rashedul Karim",
          position: "Official General Member (ME Batch 53)",
          phone: "+880 1700-300002",
          email: "rashedul.me@wumc.edu.bd",
          photo: "assets/general-members/member-demo.svg"
        }
      ]
    },
    teachers: {
      title: "Mechanical Department Teachers",
      folder: "assets/teachers",
      members: [
        {
          id: "tch-1",
          name: "Dr. Mahbubur Rahman",
          designation: "Professor & Head of Department",
          specialization: "Thermal Engineering & Renewable Energy",
          phone: "+880 1700-400001",
          email: "mahbub.me@wumc.edu.bd",
          photo: "assets/teachers/member-demo.svg"
        },
        {
          id: "tch-2",
          name: "Engr. Farhana Yasmin",
          designation: "Assistant Professor & Club Advisor",
          specialization: "CAD/CAM, Robotics & Manufacturing",
          phone: "+880 1700-400002",
          email: "farhana.me@wumc.edu.bd",
          photo: "assets/teachers/member-demo.svg"
        }
      ]
    },
    alumni: {
      title: "Mechanical Engineering Alumni",
      folder: "assets/alumni",
      members: [
        {
          id: "al-1",
          name: "Engr. Shakib Al Mahmud",
          batch: "ME Batch 42 (Graduated 2022)",
          role: "Senior Mechanical Engineer, Walton Hi-Tech Industries",
          phone: "+880 1700-500001",
          email: "shakib.alumni@wumc.edu.bd",
          photo: "assets/alumni/member-demo.svg"
        },
        {
          id: "al-2",
          name: "Engr. Nabila Sultana",
          batch: "ME Batch 44 (Graduated 2024)",
          role: "Design & CAD Specialist, Apex Industrial Automation",
          phone: "+880 1700-500002",
          email: "nabila.alumni@wumc.edu.bd",
          photo: "assets/alumni/member-demo.svg"
        }
      ],
      discussions: [
        {
          id: "al-post-1",
          author: "Engr. Shakib Al Mahmud",
          batchOrRole: "ME Batch 42 · Alumni",
          message:
            "Proud to see WUMC growing! Current students looking for CAD or manufacturing internship tips can reply right here.",
          createdAt: "2026-12-01",
          replies: [
            {
              id: "al-rep-1",
              author: "Arafat Rahman",
              batchOrRole: "President (2026–2027)",
              message:
                "Thank you bhaiya! Our CAD Team would love to arrange a weekend Q&A session with you.",
              createdAt: "2026-12-02"
            }
          ]
        }
      ]
    },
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
  let activeCommitteeView = "2026-2027"; // session year OR "general-members"
  let activeDepartmentSlug = "all";
  let activeEventYear = "all";
  let activeAdminTab = "committees";
  let adminCommitteeMode = "2026-2027"; // session year OR "general-members"
  let adminSelectedDeptId = null;
  let currentAdminUser = null;
  let editingMemberRef = null;
  let editingEventRef = null;
  let editingTeacherId = null;
  let editingAlumniId = null;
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

  function createDefaultDepartmentsForSession(sessionYear) {
    const yrSlug = slugify(sessionYear);
    return DEFAULT_TEAM_TEMPLATES.map((tpl) => ({
      id: `dept-${tpl.slug}-${yrSlug}-${Date.now().toString(36).slice(-3)}`,
      name: tpl.name,
      slug: tpl.slug,
      folder: `assets/committees/${yrSlug}/${tpl.slug}`,
      members: []
    }));
  }

  function normalizeSiteData(raw) {
    const data = raw && typeof raw === "object" ? raw : structuredClone(DEFAULT_SITE_DATA);
    data.club = data.club || structuredClone(DEFAULT_SITE_DATA.club);
    data.committees = Array.isArray(data.committees) ? data.committees : [];

    // Upgrade legacy flat-members committee objects seamlessly
    data.committees = data.committees.map((c) => {
      if (Array.isArray(c.departments)) return c;
      const depts = createDefaultDepartmentsForSession(c.year || "2026-2027");
      if (Array.isArray(c.members) && c.members.length > 0) {
        depts[0].members = c.members;
      }
      return {
        year: c.year,
        title: c.title || `Executive Committee ${c.year}`,
        folder: c.folder || `assets/committees/${slugify(c.year)}`,
        departments: depts
      };
    });

    if (!data.generalMembers) {
      data.generalMembers = structuredClone(DEFAULT_SITE_DATA.generalMembers);
    }
    if (!data.teachers) {
      data.teachers = structuredClone(DEFAULT_SITE_DATA.teachers);
    }
    if (!data.alumni) {
      data.alumni = structuredClone(DEFAULT_SITE_DATA.alumni);
    }
    if (!Array.isArray(data.alumni.discussions)) {
      data.alumni.discussions = [];
    }
    data.eventYears = Array.isArray(data.eventYears) ? data.eventYears : [];
    data.contact = data.contact || structuredClone(DEFAULT_SITE_DATA.contact);
    data.users = Array.isArray(data.users) && data.users.length ? data.users : structuredClone(DEFAULT_SITE_DATA.users);
    data.inquiries = Array.isArray(data.inquiries) ? data.inquiries : [];
    return data;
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
    siteData = normalizeSiteData(localOverride || remoteData || structuredClone(DEFAULT_SITE_DATA));
    await preloadMediaUrls().catch(() => {});

    if (siteData.committees.length > 0) {
      const sorted = [...siteData.committees].sort((a, b) => b.year.localeCompare(a.year));
      activeCommitteeView = sorted[0].year;
      adminCommitteeMode = sorted[0].year;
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
    const valid = ["home", "committee", "events", "teachers", "alumni", "contact"].includes(sectionId)
      ? sectionId
      : "home";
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

  // ---------- Shared Card Builders ----------
  function renderPersonCardHtml({ photo, name, badge, subtitle, phone, email }) {
    const src = resolveMediaSrc(photo);
    const initials = escapeHtml(
      String(name || "M")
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
            ? `<img class="member-photo" src="${escapeHtml(src)}" alt="${escapeHtml(name)}" loading="lazy" />`
            : `<div class="member-photo" style="display:grid;place-items:center;font-weight:700;font-size:1.5rem;color:var(--accent);">${initials}</div>`
        }
        <h3 class="member-name">${escapeHtml(name)}</h3>
        ${badge ? `<span class="member-role">${escapeHtml(badge)}</span>` : ""}
        ${subtitle ? `<p class="muted-text" style="font-size:0.86rem;">${escapeHtml(subtitle)}</p>` : ""}
        <div class="member-contacts">
          ${phone ? `<a href="tel:${escapeHtml(phone.replace(/\s+/g, ""))}">📞 ${escapeHtml(phone)}</a>` : ""}
          ${email ? `<a href="mailto:${escapeHtml(email)}">✉ ${escapeHtml(email)}</a>` : ""}
        </div>
      </article>`;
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

    // Prominent Recent Events right on Home page
    const allEvents = [];
    (siteData.eventYears || []).forEach((yg) => {
      (yg.events || []).forEach((ev) => allEvents.push({ year: yg.year, ...ev }));
    });
    allEvents.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const recent = allEvents.slice(0, 4);

    $("homeRecentEvents").innerHTML = recent.length
      ? recent.map((ev) => renderEventCardHtml(ev)).join("")
      : `<div class="empty-state">No events published yet.</div>`;
  }

  function renderCommittee() {
    const committees = [...(siteData.committees || [])].sort((a, b) => b.year.localeCompare(a.year));
    const tabsEl = $("committeeYearTabs");

    if (
      activeCommitteeView !== "general-members" &&
      !committees.some((c) => c.year === activeCommitteeView)
    ) {
      activeCommitteeView = committees[0] ? committees[0].year : "general-members";
    }

    tabsEl.innerHTML =
      committees
        .map(
          (c) => `
        <button type="button" class="pill-btn ${c.year === activeCommitteeView ? "active" : ""}" data-committee-view="${escapeHtml(c.year)}">
          ${escapeHtml(c.year)}
        </button>`
        )
        .join("") +
      `<button type="button" class="pill-btn ${activeCommitteeView === "general-members" ? "active" : ""}" data-committee-view="general-members">
        General Members
      </button>`;

    const query = ($("committeeSearch").value || "").trim().toLowerCase();

    // Permanent General Members view
    if (activeCommitteeView === "general-members") {
      const gm = siteData.generalMembers || { title: "Official General Members", folder: "assets/general-members", members: [] };
      $("committeeDeptBar").classList.add("hidden");
      $("committeeFolderBadge").textContent = `Folder: ${gm.folder || "assets/general-members"}`;
      $("committeeTitleHeading").textContent = gm.title || "Official General Members";

      const members = (gm.members || []).filter((m) => {
        if (!query) return true;
        return (
          m.name.toLowerCase().includes(query) ||
          (m.position || "").toLowerCase().includes(query) ||
          (m.email || "").toLowerCase().includes(query)
        );
      });

      $("committeeSectionsWrap").innerHTML = members.length
        ? `<div class="cards-grid three-col">${members
            .map((m) =>
              renderPersonCardHtml({
                photo: m.photo,
                name: m.name,
                badge: m.position || "Official General Member",
                phone: m.phone,
                email: m.email
              })
            )
            .join("")}</div>`
        : `<div class="empty-state">No matching general members found.</div>`;
      return;
    }

    // Session Executive Committee with Secretarial Board + Teams
    const selected = committees.find((c) => c.year === activeCommitteeView);
    if (!selected) {
      $("committeeDeptBar").classList.add("hidden");
      $("committeeSectionsWrap").innerHTML = `<div class="empty-state">No committee sessions yet.</div>`;
      return;
    }

    const depts = selected.departments || [];
    if (activeDepartmentSlug !== "all" && !depts.some((d) => d.slug === activeDepartmentSlug)) {
      activeDepartmentSlug = "all";
    }

    $("committeeDeptBar").classList.remove("hidden");
    $("committeeDeptTabs").innerHTML =
      `<button type="button" class="pill-btn ${activeDepartmentSlug === "all" ? "active" : ""}" data-dept-filter="all">All Boards &amp; Teams</button>` +
      depts
        .map(
          (d) => `
        <button type="button" class="pill-btn ${activeDepartmentSlug === d.slug ? "active" : ""}" data-dept-filter="${escapeHtml(d.slug)}">
          ${escapeHtml(d.name)}
        </button>`
        )
        .join("");

    $("committeeFolderBadge").textContent = `Folder: ${selected.folder}`;
    $("committeeTitleHeading").textContent = selected.title || `Executive Committee ${selected.year}`;

    const visibleDepts = depts.filter((d) =>
      activeDepartmentSlug === "all" ? true : d.slug === activeDepartmentSlug
    );

    const blocks = visibleDepts
      .map((dept) => {
        const members = (dept.members || []).filter((m) => {
          if (!query) return true;
          return (
            m.name.toLowerCase().includes(query) ||
            (m.position || "").toLowerCase().includes(query) ||
            dept.name.toLowerCase().includes(query) ||
            (m.email || "").toLowerCase().includes(query)
          );
        });

        if (query && members.length === 0) return "";
        const isBoard = dept.slug === "secretarial-board";

        return `
        <div class="dept-section">
          <div class="dept-header ${isBoard ? "secretarial" : ""}">
            <h4>
              ${escapeHtml(dept.name)}
              ${isBoard ? `<span class="board-badge">Top Board</span>` : ""}
            </h4>
            <span class="folder-badge">${escapeHtml(dept.folder)}</span>
          </div>
          ${
            members.length
              ? `<div class="cards-grid three-col">${members
                  .map((m) =>
                    renderPersonCardHtml({
                      photo: m.photo,
                      name: m.name,
                      badge: m.position,
                      phone: m.phone,
                      email: m.email
                    })
                  )
                  .join("")}</div>`
              : `<div class="empty-state">No members added to ${escapeHtml(dept.name)} yet.</div>`
          }
        </div>`;
      })
      .filter(Boolean);

    $("committeeSectionsWrap").innerHTML = blocks.length
      ? blocks.join("")
      : `<div class="empty-state">No matching committee members found in ${escapeHtml(selected.year)}.</div>`;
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

  function renderTeachers() {
    const t = siteData.teachers || { title: "Mechanical Department Teachers", folder: "assets/teachers", members: [] };
    $("teachersTitle").textContent = t.title || "Mechanical Department Teachers";
    $("teachersFolderBadge").textContent = `Folder: ${t.folder || "assets/teachers"}`;

    const query = ($("teacherSearch").value || "").trim().toLowerCase();
    const list = (t.members || []).filter((m) => {
      if (!query) return true;
      return (
        m.name.toLowerCase().includes(query) ||
        (m.designation || "").toLowerCase().includes(query) ||
        (m.specialization || "").toLowerCase().includes(query)
      );
    });

    $("teachersGrid").innerHTML = list.length
      ? list
          .map((m) =>
            renderPersonCardHtml({
              photo: m.photo,
              name: m.name,
              badge: m.designation,
              subtitle: m.specialization,
              phone: m.phone,
              email: m.email
            })
          )
          .join("")
      : `<div class="empty-state">No teachers found matching your search.</div>`;
  }

  function renderAlumni() {
    const al = siteData.alumni || { title: "Mechanical Engineering Alumni", folder: "assets/alumni", members: [], discussions: [] };
    $("alumniTitle").textContent = al.title || "Mechanical Engineering Alumni";
    $("alumniFolderBadge").textContent = `Folder: ${al.folder || "assets/alumni"}`;

    const query = ($("alumniSearch").value || "").trim().toLowerCase();
    const list = (al.members || []).filter((m) => {
      if (!query) return true;
      return (
        m.name.toLowerCase().includes(query) ||
        (m.batch || "").toLowerCase().includes(query) ||
        (m.role || "").toLowerCase().includes(query)
      );
    });

    $("alumniGrid").innerHTML = list.length
      ? list
          .map((m) =>
            renderPersonCardHtml({
              photo: m.photo,
              name: m.name,
              badge: m.batch,
              subtitle: m.role,
              phone: m.phone,
              email: m.email
            })
          )
          .join("")
      : `<div class="empty-state">No alumni profiles found matching your search.</div>`;

    // Render Alumni Textbox & Reply Board
    const posts = al.discussions || [];
    $("alumniDiscussionFeed").innerHTML = posts.length
      ? posts
          .map(
            (post) => `
        <article class="alumni-post">
          <div class="alumni-post-head">
            <div>
              <strong>${escapeHtml(post.author)}</strong>
              <span class="member-role" style="margin-left:0.4rem;">${escapeHtml(post.batchOrRole)}</span>
            </div>
            <span class="muted-text" style="font-size:0.8rem;">${escapeHtml(post.createdAt || "")}</span>
          </div>
          <p class="alumni-post-body">${escapeHtml(post.message)}</p>

          <button type="button" class="btn btn-sm btn-outline" data-toggle-reply="${escapeHtml(post.id)}">
            Reply (${(post.replies || []).length})
          </button>

          ${
            (post.replies || []).length
              ? `<div class="alumni-replies">
                  ${(post.replies || [])
                    .map(
                      (rep) => `
                    <div class="alumni-reply-item">
                      <div class="alumni-post-head" style="margin-bottom:0.25rem;">
                        <strong>${escapeHtml(rep.author)} <small class="muted-text">(${escapeHtml(rep.batchOrRole)})</small></strong>
                        <span class="muted-text" style="font-size:0.75rem;">${escapeHtml(rep.createdAt || "")}</span>
                      </div>
                      <div>${escapeHtml(rep.message)}</div>
                    </div>`
                    )
                    .join("")}
                </div>`
              : ""
          }

          <form class="reply-form hidden" id="replyForm-${escapeHtml(post.id)}" data-reply-form="${escapeHtml(post.id)}">
            <div class="reply-form-row">
              <input type="text" name="replyAuthor" required placeholder="Your Name" />
              <input type="text" name="replyBatch" required placeholder="Batch / Role" />
            </div>
            <textarea name="replyMessage" rows="2" required placeholder="Write your reply..."></textarea>
            <div>
              <button type="submit" class="btn btn-sm btn-primary">Send Reply</button>
            </div>
          </form>
        </article>`
          )
          .join("")
      : `<div class="empty-state">No messages yet. Be the first to post in the Alumni Board!</div>`;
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
    renderTeachers();
    renderAlumni();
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
    } else if (activeAdminTab === "teachers") {
      renderAdminTeachers(container);
    } else if (activeAdminTab === "alumni") {
      renderAdminAlumni(container);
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

  // --- Admin Tab 1: Committees & General Members ---
  function renderAdminCommittees(container) {
    const years = [...(siteData.committees || [])].sort((a, b) => b.year.localeCompare(a.year));
    if (
      adminCommitteeMode !== "general-members" &&
      !years.some((c) => c.year === adminCommitteeMode)
    ) {
      adminCommitteeMode = years[0] ? years[0].year : "general-members";
    }

    const isGeneralMode = adminCommitteeMode === "general-members";
    const selectedSession = isGeneralMode ? null : years.find((c) => c.year === adminCommitteeMode);
    const departments = selectedSession ? selectedSession.departments || [] : [];

    if (!isGeneralMode && departments.length > 0 && !departments.some((d) => d.id === adminSelectedDeptId)) {
      adminSelectedDeptId = departments[0].id;
    }
    const selectedDept = isGeneralMode ? null : departments.find((d) => d.id === adminSelectedDeptId) || null;
    const gm = siteData.generalMembers || { title: "Official General Members", folder: "assets/general-members", members: [] };

    const targetFolder = isGeneralMode ? gm.folder : selectedDept ? selectedDept.folder : "";
    const activeList = isGeneralMode ? gm.members || [] : selectedDept ? selectedDept.members || [] : [];
    const editMember =
      editingMemberRef &&
      editingMemberRef.mode === adminCommitteeMode &&
      (isGeneralMode || editingMemberRef.deptId === selectedDept?.id)
        ? activeList.find((m) => m.id === editingMemberRef.memberId)
        : null;

    container.innerHTML = `
      <div class="admin-grid">
        <div class="admin-panel-box">
          <h4>Sessions &amp; General Members</h4>
          <form id="addCommitteeYearForm" class="row-gap" style="margin-bottom:0.9rem;flex-wrap:wrap;">
            <input type="text" id="newCommYear" placeholder="Session (e.g. 2027-2028)" required style="flex:1;min-width:140px;background:var(--bg-soft);border:1px solid var(--border);color:var(--text);padding:0.55rem;border-radius:8px;" />
            <input type="text" id="newCommTitle" placeholder="Title (optional)" style="flex:1.2;min-width:140px;background:var(--bg-soft);border:1px solid var(--border);color:var(--text);padding:0.55rem;border-radius:8px;" />
            <button type="submit" class="btn btn-sm btn-primary">+ Add Session</button>
          </form>

          <div class="admin-list" style="margin-bottom:1.1rem;">
            ${years
              .map((c) => {
                const count = (c.departments || []).reduce((sum, d) => sum + (d.members || []).length, 0);
                return `
              <div class="admin-list-item">
                <div>
                  <strong>${escapeHtml(c.year)} — ${escapeHtml(c.title)}</strong>
                  <div class="muted-text" style="font-size:0.8rem;">📁 ${escapeHtml(c.folder)} · ${(c.departments || []).length} boards/teams · ${count} members</div>
                </div>
                <div class="row-gap">
                  <button type="button" class="btn btn-sm ${adminCommitteeMode === c.year ? "btn-primary" : "btn-outline"}" data-adm-select-comm-mode="${escapeHtml(c.year)}">Manage</button>
                  <button type="button" class="btn btn-sm btn-danger" data-adm-del-comm-year="${escapeHtml(c.year)}">Delete</button>
                </div>
              </div>`;
              })
              .join("")}

            <div class="admin-list-item" style="border-color:var(--accent);">
              <div>
                <strong>Official General Members (Permanent)</strong>
                <div class="muted-text" style="font-size:0.8rem;">📁 ${escapeHtml(gm.folder)} · ${(gm.members || []).length} members</div>
              </div>
              <button type="button" class="btn btn-sm ${isGeneralMode ? "btn-primary" : "btn-outline"}" data-adm-select-comm-mode="general-members">Manage</button>
            </div>
          </div>

          ${
            !isGeneralMode && selectedSession
              ? `
          <h4>Boards &amp; Teams in ${escapeHtml(selectedSession.year)}</h4>
          <form id="addDeptForm" class="row-gap" style="margin-bottom:0.75rem;">
            <input type="text" id="newDeptName" required placeholder="Add custom team folder..." style="flex:1;background:var(--bg-soft);border:1px solid var(--border);color:var(--text);padding:0.5rem;border-radius:8px;" />
            <button type="submit" class="btn btn-sm btn-accent">+ Add Team</button>
          </form>
          <div class="admin-list">
            ${departments
              .map(
                (d) => `
              <div class="admin-list-item">
                <div>
                  <strong>${escapeHtml(d.name)}</strong>
                  <div class="muted-text" style="font-size:0.78rem;">📁 ${escapeHtml(d.folder)} · ${(d.members || []).length} members</div>
                </div>
                <div class="row-gap">
                  <button type="button" class="btn btn-sm ${selectedDept?.id === d.id ? "btn-primary" : "btn-outline"}" data-adm-select-dept="${escapeHtml(d.id)}">Select</button>
                  <button type="button" class="btn btn-sm btn-danger" data-adm-del-dept="${escapeHtml(d.id)}">Delete</button>
                </div>
              </div>`
              )
              .join("")}
          </div>`
              : ""
          }
        </div>

        <div class="admin-panel-box">
          <h4>
            ${editMember ? "Edit Member" : "Add Member"} —
            ${isGeneralMode ? "General Members" : selectedDept ? `${escapeHtml(selectedDept.name)} (${escapeHtml(selectedSession.year)})` : "Select Team"}
          </h4>
          ${
            !targetFolder
              ? `<p class="muted-text">Select or create a team folder first.</p>`
              : `
          <form id="committeeMemberForm">
            <div class="form-group">
              <label>Target Folder</label>
              <input type="text" value="${escapeHtml(targetFolder)}" disabled />
            </div>
            <div class="form-group">
              <label for="memName">Full Name</label>
              <input type="text" id="memName" required value="${escapeHtml(editMember ? editMember.name : "")}" placeholder="e.g. Rafiqul Islam" />
            </div>
            <div class="form-group">
              <label for="memPos">${isGeneralMode ? "Role / Batch" : "Position"}</label>
              <input type="text" id="memPos" required value="${escapeHtml(editMember ? editMember.position : isGeneralMode ? "Official General Member" : "")}" placeholder="e.g. Vice President" />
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
              <label for="memPhotoFile">Upload Photo (saved in ${escapeHtml(targetFolder)}/)</label>
              <input type="file" id="memPhotoFile" accept="image/*" />
            </div>
            <div class="form-group">
              <label for="memPhotoUrl">Or Photo Path / URL</label>
              <input type="text" id="memPhotoUrl" value="${escapeHtml(editMember ? editMember.photo : "")}" placeholder="${escapeHtml(targetFolder)}/photo.jpg" />
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">${editMember ? "Update Member" : "Add Member"}</button>
              ${editMember ? `<button type="button" class="btn btn-outline" id="cancelEditMember">Cancel</button>` : ""}
            </div>
          </form>`
          }
        </div>
      </div>

      <div class="admin-panel-box" style="margin-top:1.25rem;">
        <h4>Members in ${isGeneralMode ? "Official General Members" : selectedDept ? `${escapeHtml(selectedDept.name)} (${escapeHtml(selectedSession.year)})` : ""} (${activeList.length})</h4>
        <div class="admin-list">
          ${activeList.length === 0 ? `<p class="muted-text">No members added here yet.</p>` : ""}
          ${activeList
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
                <button type="button" class="btn btn-sm btn-outline" data-adm-edit-member="${escapeHtml(m.id)}">Edit</button>
                <button type="button" class="btn btn-sm btn-danger" data-adm-del-member="${escapeHtml(m.id)}">Delete</button>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>
    `;

    $("addCommitteeYearForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const yr = $("newCommYear").value.trim();
      const title = $("newCommTitle").value.trim() || `Executive Committee ${yr}`;
      if (!yr) return;
      if (siteData.committees.some((c) => c.year === yr)) {
        showToast(`Committee session ${yr} already exists.`);
        return;
      }
      const depts = createDefaultDepartmentsForSession(yr);
      siteData.committees.push({
        year: yr,
        title,
        folder: `assets/committees/${slugify(yr)}`,
        departments: depts
      });
      adminCommitteeMode = yr;
      adminSelectedDeptId = depts[0].id;
      await persistAndRefresh(`Created session ${yr} with Secretarial Board & all team folders.`);
    });

    if ($("addDeptForm")) {
      $("addDeptForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = $("newDeptName").value.trim();
        if (!name || !selectedSession) return;
        const slug = slugify(name);
        if (selectedSession.departments.some((d) => d.slug === slug)) {
          showToast(`Team "${name}" already exists in ${selectedSession.year}.`);
          return;
        }
        const newDept = {
          id: `dept-${slug}-${Date.now().toString(36)}`,
          name,
          slug,
          folder: `${selectedSession.folder}/${slug}`,
          members: []
        };
        selectedSession.departments.push(newDept);
        adminSelectedDeptId = newDept.id;
        await persistAndRefresh(`Added team folder "${name}".`);
      });
    }

    if ($("committeeMemberForm")) {
      $("committeeMemberForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const file = $("memPhotoFile").files[0];
        let photo = $("memPhotoUrl").value.trim();
        if (file) {
          photo = await storeUploadedFile(targetFolder, file);
        }
        const memberObj = {
          id: editMember ? editMember.id : `m-${Date.now().toString(36)}`,
          name: $("memName").value.trim(),
          position: $("memPos").value.trim(),
          phone: $("memPhone").value.trim(),
          email: $("memEmail").value.trim(),
          photo
        };

        if (editMember) {
          const idx = activeList.findIndex((m) => m.id === editMember.id);
          if (idx >= 0) activeList[idx] = memberObj;
          editingMemberRef = null;
          await persistAndRefresh("Member updated.");
        } else {
          activeList.push(memberObj);
          await persistAndRefresh("Member added.");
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
    const currentYear = editingEventRef?.year || (years[0] ? years[0].year : "2026");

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

  // --- Admin Tab 3: Teachers ---
  function renderAdminTeachers(container) {
    const t = siteData.teachers || { title: "Mechanical Department Teachers", folder: "assets/teachers", members: [] };
    const editTeacher = editingTeacherId ? t.members.find((m) => m.id === editingTeacherId) : null;

    container.innerHTML = `
      <div class="admin-grid">
        <div class="admin-panel-box">
          <h4>${editTeacher ? "Edit Teacher" : "Add Mechanical Department Teacher"}</h4>
          <form id="teacherForm">
            <div class="form-group">
              <label>Folder</label>
              <input type="text" value="${escapeHtml(t.folder)}" disabled />
            </div>
            <div class="form-group">
              <label for="tchName">Full Name</label>
              <input type="text" id="tchName" required value="${escapeHtml(editTeacher ? editTeacher.name : "")}" placeholder="e.g. Dr. Mahbubur Rahman" />
            </div>
            <div class="form-group">
              <label for="tchDesig">Designation</label>
              <input type="text" id="tchDesig" required value="${escapeHtml(editTeacher ? editTeacher.designation : "")}" placeholder="e.g. Associate Professor" />
            </div>
            <div class="form-group">
              <label for="tchSpec">Specialization / Role</label>
              <input type="text" id="tchSpec" value="${escapeHtml(editTeacher ? editTeacher.specialization : "")}" placeholder="e.g. CAD/CAM & Robotics" />
            </div>
            <div class="form-group">
              <label for="tchPhone">Phone</label>
              <input type="text" id="tchPhone" value="${escapeHtml(editTeacher ? editTeacher.phone : "")}" placeholder="+880 17..." />
            </div>
            <div class="form-group">
              <label for="tchEmail">Email</label>
              <input type="email" id="tchEmail" value="${escapeHtml(editTeacher ? editTeacher.email : "")}" placeholder="teacher@wumc.edu.bd" />
            </div>
            <div class="form-group">
              <label for="tchPhotoFile">Upload Photo (saved in ${escapeHtml(t.folder)}/)</label>
              <input type="file" id="tchPhotoFile" accept="image/*" />
            </div>
            <div class="form-group">
              <label for="tchPhotoUrl">Or Photo Path / URL</label>
              <input type="text" id="tchPhotoUrl" value="${escapeHtml(editTeacher ? editTeacher.photo : "")}" placeholder="assets/teachers/teacher.jpg" />
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">${editTeacher ? "Update Teacher" : "Add Teacher"}</button>
              ${editTeacher ? `<button type="button" class="btn btn-outline" id="cancelEditTeacher">Cancel</button>` : ""}
            </div>
          </form>
        </div>

        <div class="admin-panel-box">
          <h4>Teachers List (${(t.members || []).length})</h4>
          <div class="admin-list">
            ${(t.members || []).length === 0 ? `<p class="muted-text">No teachers added yet.</p>` : ""}
            ${(t.members || [])
              .map(
                (m) => `
              <div class="admin-list-item">
                <div class="row-gap">
                  ${m.photo ? `<img class="admin-thumb" src="${escapeHtml(resolveMediaSrc(m.photo))}" alt="${escapeHtml(m.name)}" />` : ""}
                  <div>
                    <strong>${escapeHtml(m.name)}</strong>
                    <div class="muted-text" style="font-size:0.82rem;">${escapeHtml(m.designation)}</div>
                  </div>
                </div>
                <div class="row-gap">
                  <button type="button" class="btn btn-sm btn-outline" data-adm-edit-teacher="${escapeHtml(m.id)}">Edit</button>
                  <button type="button" class="btn btn-sm btn-danger" data-adm-del-teacher="${escapeHtml(m.id)}">Delete</button>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    $("teacherForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const file = $("tchPhotoFile").files[0];
      let photo = $("tchPhotoUrl").value.trim();
      if (file) {
        photo = await storeUploadedFile(t.folder, file);
      }
      const obj = {
        id: editTeacher ? editTeacher.id : `tch-${Date.now().toString(36)}`,
        name: $("tchName").value.trim(),
        designation: $("tchDesig").value.trim(),
        specialization: $("tchSpec").value.trim(),
        phone: $("tchPhone").value.trim(),
        email: $("tchEmail").value.trim(),
        photo
      };
      if (editTeacher) {
        const idx = t.members.findIndex((x) => x.id === editTeacher.id);
        if (idx >= 0) t.members[idx] = obj;
        editingTeacherId = null;
        await persistAndRefresh("Teacher updated.");
      } else {
        t.members.push(obj);
        await persistAndRefresh("Teacher added.");
      }
    });

    if ($("cancelEditTeacher")) {
      $("cancelEditTeacher").addEventListener("click", () => {
        editingTeacherId = null;
        renderAdminTab();
      });
    }
  }

  // --- Admin Tab 4: Alumni & Discussion Moderation ---
  function renderAdminAlumni(container) {
    const al = siteData.alumni || { title: "Mechanical Engineering Alumni", folder: "assets/alumni", members: [], discussions: [] };
    const editAl = editingAlumniId ? al.members.find((m) => m.id === editingAlumniId) : null;

    container.innerHTML = `
      <div class="admin-grid">
        <div class="admin-panel-box">
          <h4>${editAl ? "Edit Alumni Profile" : "Add Alumni Profile"}</h4>
          <form id="alumniForm">
            <div class="form-group">
              <label>Folder</label>
              <input type="text" value="${escapeHtml(al.folder)}" disabled />
            </div>
            <div class="form-group">
              <label for="alName">Full Name</label>
              <input type="text" id="alName" required value="${escapeHtml(editAl ? editAl.name : "")}" placeholder="e.g. Engr. Shakib Al Mahmud" />
            </div>
            <div class="form-group">
              <label for="alBatch">Batch / Graduation Year</label>
              <input type="text" id="alBatch" required value="${escapeHtml(editAl ? editAl.batch : "")}" placeholder="e.g. ME Batch 42 (Graduated 2022)" />
            </div>
            <div class="form-group">
              <label for="alRole">Current Position &amp; Company</label>
              <input type="text" id="alRole" required value="${escapeHtml(editAl ? editAl.role : "")}" placeholder="e.g. Mechanical Engineer, ABC Corp" />
            </div>
            <div class="form-group">
              <label for="alPhone">Phone</label>
              <input type="text" id="alPhone" value="${escapeHtml(editAl ? editAl.phone : "")}" placeholder="+880 17..." />
            </div>
            <div class="form-group">
              <label for="alEmail">Email</label>
              <input type="email" id="alEmail" value="${escapeHtml(editAl ? editAl.email : "")}" placeholder="alumni@wumc.edu.bd" />
            </div>
            <div class="form-group">
              <label for="alPhotoFile">Upload Photo (saved in ${escapeHtml(al.folder)}/)</label>
              <input type="file" id="alPhotoFile" accept="image/*" />
            </div>
            <div class="form-group">
              <label for="alPhotoUrl">Or Photo Path / URL</label>
              <input type="text" id="alPhotoUrl" value="${escapeHtml(editAl ? editAl.photo : "")}" placeholder="assets/alumni/alumni.jpg" />
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">${editAl ? "Update Alumni" : "Add Alumni"}</button>
              ${editAl ? `<button type="button" class="btn btn-outline" id="cancelEditAlumni">Cancel</button>` : ""}
            </div>
          </form>
        </div>

        <div class="admin-panel-box">
          <h4>Alumni Directory (${(al.members || []).length})</h4>
          <div class="admin-list" style="margin-bottom:1.25rem;">
            ${(al.members || []).length === 0 ? `<p class="muted-text">No alumni added yet.</p>` : ""}
            ${(al.members || [])
              .map(
                (m) => `
              <div class="admin-list-item">
                <div class="row-gap">
                  ${m.photo ? `<img class="admin-thumb" src="${escapeHtml(resolveMediaSrc(m.photo))}" alt="${escapeHtml(m.name)}" />` : ""}
                  <div>
                    <strong>${escapeHtml(m.name)}</strong>
                    <div class="muted-text" style="font-size:0.82rem;">${escapeHtml(m.batch)}</div>
                  </div>
                </div>
                <div class="row-gap">
                  <button type="button" class="btn btn-sm btn-outline" data-adm-edit-alumni="${escapeHtml(m.id)}">Edit</button>
                  <button type="button" class="btn btn-sm btn-danger" data-adm-del-alumni="${escapeHtml(m.id)}">Delete</button>
                </div>
              </div>`
              )
              .join("")}
          </div>

          <h4>Alumni Textbox Posts (${(al.discussions || []).length})</h4>
          <div class="admin-list">
            ${(al.discussions || []).length === 0 ? `<p class="muted-text">No discussion posts yet.</p>` : ""}
            ${(al.discussions || [])
              .map(
                (p) => `
              <div class="admin-list-item" style="align-items:flex-start;">
                <div>
                  <strong>${escapeHtml(p.author)}</strong> <span class="muted-text">(${escapeHtml(p.batchOrRole)})</span>
                  <div style="font-size:0.86rem;margin-top:0.25rem;">${escapeHtml(p.message)}</div>
                  <div class="muted-text" style="font-size:0.78rem;">${(p.replies || []).length} replies · ${escapeHtml(p.createdAt)}</div>
                </div>
                <button type="button" class="btn btn-sm btn-danger" data-adm-del-al-post="${escapeHtml(p.id)}">Delete</button>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    $("alumniForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const file = $("alPhotoFile").files[0];
      let photo = $("alPhotoUrl").value.trim();
      if (file) {
        photo = await storeUploadedFile(al.folder, file);
      }
      const obj = {
        id: editAl ? editAl.id : `al-${Date.now().toString(36)}`,
        name: $("alName").value.trim(),
        batch: $("alBatch").value.trim(),
        role: $("alRole").value.trim(),
        phone: $("alPhone").value.trim(),
        email: $("alEmail").value.trim(),
        photo
      };
      if (editAl) {
        const idx = al.members.findIndex((x) => x.id === editAl.id);
        if (idx >= 0) al.members[idx] = obj;
        editingAlumniId = null;
        await persistAndRefresh("Alumni profile updated.");
      } else {
        al.members.push(obj);
        await persistAndRefresh("Alumni profile added.");
      }
    });

    if ($("cancelEditAlumni")) {
      $("cancelEditAlumni").addEventListener("click", () => {
        editingAlumniId = null;
        renderAdminTab();
      });
    }
  }

  // --- Admin Tab 5: Home Page (Super Admin only) ---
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

  // --- Admin Tab 6: Contact & Inbox (Super Admin only) ---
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

  // --- Admin Tab 7: Users & Roles (Super Admin only) ---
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
                <option value="Content Editor">Content Editor (Committees, Teachers, Alumni &amp; Events)</option>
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

  // --- Admin Tab 8: Publish to GitHub Pages / Export ---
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
              <input type="text" id="ghRepo" required value="${escapeHtml(ghCfg.repo || "")}" placeholder="aburayhanshafi/world-university-mechanical-clube" />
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
        const mediaFiles = await dbGetAllMedia();
        for (const item of mediaFiles) {
          const b64 = await fileToBase64(item.blob);
          await githubUpsertFile(repo, branch, token, item.path, b64, `Upload ${item.path}`);
        }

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
        siteData = normalizeSiteData(parsed);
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
    document.addEventListener("click", async (e) => {
      const navTarget = e.target.closest("[data-nav]");
      if (navTarget) {
        e.preventDefault();
        showSection(navTarget.dataset.nav);
        return;
      }

      const commViewBtn = e.target.closest("[data-committee-view]");
      if (commViewBtn) {
        activeCommitteeView = commViewBtn.dataset.committeeView;
        activeDepartmentSlug = "all";
        renderCommittee();
        return;
      }

      const deptFilterBtn = e.target.closest("[data-dept-filter]");
      if (deptFilterBtn) {
        activeDepartmentSlug = deptFilterBtn.dataset.deptFilter;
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

      const toggleReplyBtn = e.target.closest("[data-toggle-reply]");
      if (toggleReplyBtn) {
        const form = $(`replyForm-${toggleReplyBtn.dataset.toggleReply}`);
        if (form) form.classList.toggle("hidden");
        return;
      }

      const adminTabBtn = e.target.closest("[data-admin-tab]");
      if (adminTabBtn) {
        activeAdminTab = adminTabBtn.dataset.adminTab;
        renderAdminTab();
        return;
      }

      // Admin Committee actions
      const selCommMode = e.target.closest("[data-adm-select-comm-mode]");
      if (selCommMode) {
        adminCommitteeMode = selCommMode.dataset.admSelectCommMode;
        adminSelectedDeptId = null;
        editingMemberRef = null;
        renderAdminTab();
        return;
      }

      const delCommYr = e.target.closest("[data-adm-del-comm-year]");
      if (delCommYr) {
        const yr = delCommYr.dataset.admDelCommYear;
        siteData.committees = siteData.committees.filter((c) => c.year !== yr);
        await persistAndRefresh(`Deleted committee session ${yr}.`);
        return;
      }

      const selDept = e.target.closest("[data-adm-select-dept]");
      if (selDept) {
        adminSelectedDeptId = selDept.dataset.admSelectDept;
        editingMemberRef = null;
        renderAdminTab();
        return;
      }

      const delDept = e.target.closest("[data-adm-del-dept]");
      if (delDept) {
        const sess = siteData.committees.find((c) => c.year === adminCommitteeMode);
        if (sess) {
          sess.departments = (sess.departments || []).filter((d) => d.id !== delDept.dataset.admDelDept);
          if (adminSelectedDeptId === delDept.dataset.admDelDept) adminSelectedDeptId = null;
          await persistAndRefresh("Team deleted.");
        }
        return;
      }

      const editMemBtn = e.target.closest("[data-adm-edit-member]");
      if (editMemBtn) {
        editingMemberRef = {
          mode: adminCommitteeMode,
          deptId: adminSelectedDeptId,
          memberId: editMemBtn.dataset.admEditMember
        };
        renderAdminTab();
        return;
      }

      const delMemBtn = e.target.closest("[data-adm-del-member]");
      if (delMemBtn) {
        const memId = delMemBtn.dataset.admDelMember;
        if (adminCommitteeMode === "general-members") {
          siteData.generalMembers.members = siteData.generalMembers.members.filter((m) => m.id !== memId);
        } else {
          const sess = siteData.committees.find((c) => c.year === adminCommitteeMode);
          const dept = sess?.departments?.find((d) => d.id === adminSelectedDeptId);
          if (dept) dept.members = dept.members.filter((m) => m.id !== memId);
        }
        await persistAndRefresh("Member removed.");
        return;
      }

      // Admin Teacher actions
      const editTchBtn = e.target.closest("[data-adm-edit-teacher]");
      if (editTchBtn) {
        editingTeacherId = editTchBtn.dataset.admEditTeacher;
        renderAdminTab();
        return;
      }

      const delTchBtn = e.target.closest("[data-adm-del-teacher]");
      if (delTchBtn) {
        siteData.teachers.members = siteData.teachers.members.filter((t) => t.id !== delTchBtn.dataset.admDelTeacher);
        await persistAndRefresh("Teacher removed.");
        return;
      }

      // Admin Alumni actions
      const editAlBtn = e.target.closest("[data-adm-edit-alumni]");
      if (editAlBtn) {
        editingAlumniId = editAlBtn.dataset.admEditAlumni;
        renderAdminTab();
        return;
      }

      const delAlBtn = e.target.closest("[data-adm-del-alumni]");
      if (delAlBtn) {
        siteData.alumni.members = siteData.alumni.members.filter((a) => a.id !== delAlBtn.dataset.admDelAlumni);
        await persistAndRefresh("Alumni profile removed.");
        return;
      }

      const delAlPostBtn = e.target.closest("[data-adm-del-al-post]");
      if (delAlPostBtn) {
        siteData.alumni.discussions = siteData.alumni.discussions.filter((p) => p.id !== delAlPostBtn.dataset.admDelAlPost);
        await persistAndRefresh("Discussion post deleted.");
        return;
      }

      // Admin Events actions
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

    // Alumni Post & Reply submissions
    $("alumniPostForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      siteData.alumni.discussions.unshift({
        id: `al-post-${Date.now().toString(36)}`,
        author: $("alPostAuthor").value.trim(),
        batchOrRole: $("alPostBatch").value.trim(),
        message: $("alPostMessage").value.trim(),
        createdAt: new Date().toISOString().slice(0, 10),
        replies: []
      });
      await saveLocalSiteData();
      e.target.reset();
      renderAlumni();
      showToast("Posted to Alumni Board.");
    });

    document.addEventListener("submit", async (e) => {
      const replyForm = e.target.closest("[data-reply-form]");
      if (!replyForm) return;
      e.preventDefault();
      const postId = replyForm.dataset.replyForm;
      const post = (siteData.alumni.discussions || []).find((p) => p.id === postId);
      if (!post) return;
      post.replies = post.replies || [];
      post.replies.push({
        id: `al-rep-${Date.now().toString(36)}`,
        author: replyForm.elements.replyAuthor.value.trim(),
        batchOrRole: replyForm.elements.replyBatch.value.trim(),
        message: replyForm.elements.replyMessage.value.trim(),
        createdAt: new Date().toISOString().slice(0, 10)
      });
      await saveLocalSiteData();
      renderAlumni();
      showToast("Reply posted.");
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
    $("teacherSearch").addEventListener("input", renderTeachers);
    $("alumniSearch").addEventListener("input", renderAlumni);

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
