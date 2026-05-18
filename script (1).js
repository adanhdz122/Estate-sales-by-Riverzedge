// Keep scroll at top so splash looks clean
window.onbeforeunload = () => { window.scrollTo(0, 0); };

/* ---------- STORAGE HELPERS ---------- */
const LS_KEYS = {
  EVENTS: "rz_events",
  AUCTIONS: "rz_auctions",
  ADMINS: "rz_admins",
  SETTINGS: "rz_settings",
  TEXTS_EN: "rz_texts_en",
  TEXTS_ES: "rz_texts_es",
  THEME: "rz_theme",
  LANG: "rz_lang"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/* ---------- DEFAULT DATA ---------- */
let admins = loadJSON(LS_KEYS.ADMINS, [
  { name: "Adan Hernandez", pass: "Sellall" }
]);

let events = loadJSON(LS_KEYS.EVENTS, []);
let auctions = loadJSON(LS_KEYS.AUCTIONS, []);
let settings = loadJSON(LS_KEYS.SETTINGS, {
  phone: "(000) 000‑0000",
  email: "info@riverzedgeestatesales.com"
});

/* ---------- TEXTS (BILINGUAL) ---------- */
const defaultTextsEn = {
  brand_name: "Riverzedge Estate Sales",
  brand_tagline: "Professional estate & downsizing services",
  region: "Rio Grande Valley · TX",
  hero_title: "Estate sales with care, clarity, and results.",
  hero_sub:
    "Full‑service estate and downsizing sales across the Rio Grande Valley—from first walkthrough to final receipt.",
  what_we_handle_title: "What we handle",
  what_we_handle_body:
    "On‑site estate sales, partial liquidations, moving sales, and curated auctions—organized, photographed, priced, and hosted for you.",
  how_it_works_title: "How it works",
  how_it_works_body:
    "Schedule a walkthrough, approve the plan, and we handle the rest: staging, marketing, sale days, and clean‑out options.",
  call_or_text: "Call or text",
  email: "Email",
  admin: "Admin",
  events_title: "Upcoming estate sales",
  events_sub: "Dates, locations, and highlights.",
  auctions_title: "Featured auctions",
  auctions_sub: "Online or hybrid sales.",
  sort_date: "Date",
  sort_title: "Title",
  sort_location: "Location",
  login_title: "Admin login",
  login_sub: "Use your admin credentials.",
  firebase_hint:
    "Optional: if Firebase is configured, you can also log in with your Firebase email/password.",
  cancel: "Cancel",
  login: "Log in",
  admin_dashboard: "Admin dashboard",
  admin_dashboard_sub: "Manage events, auctions, admins, and contact info.",
  events_tab: "Events",
  auctions_tab: "Auctions",
  admins_tab: "Admins",
  contact_tab: "Contact",
  texts_tab: "Texts (EN/ES)",
  add_event: "Add event",
  existing_events: "Existing events",
  add_auction: "Add auction",
  existing_auctions: "Existing auctions",
  add_admin: "Add admin",
  existing_admins: "Existing admins",
  contact_info: "Contact info",
  save: "Save",
  add: "Add",
  logout: "Log out"
};

const defaultTextsEs = {
  brand_name: "Riverzedge Estate Sales",
  brand_tagline: "Servicios profesionales de ventas de herencia",
  region: "Valle del Río Grande · TX",
  hero_title: "Ventas de herencia con cuidado, claridad y resultados.",
  hero_sub:
    "Servicio completo de ventas de herencia y reducción de hogar en todo el Valle del Río Grande, desde la primera visita hasta el cierre.",
  what_we_handle_title: "Qué manejamos",
  what_we_handle_body:
    "Ventas de herencia en casa, liquidaciones parciales, ventas de mudanza y subastas curadas—organizadas, fotografiadas, tasadas y atendidas por nosotros.",
  how_it_works_title: "Cómo funciona",
  how_it_works_body:
    "Programamos una visita, apruebas el plan y nosotros nos encargamos del resto: montaje, publicidad, días de venta y opciones de limpieza.",
  call_or_text: "Llamar o enviar mensaje",
  email: "Correo electrónico",
  admin: "Admin",
  events_title: "Próximas ventas de herencia",
  events_sub: "Fechas, ubicaciones y detalles.",
  auctions_title: "Subastas destacadas",
  auctions_sub: "Ventas en línea o híbridas.",
  sort_date: "Fecha",
  sort_title: "Título",
  sort_location: "Ubicación",
  login_title: "Acceso de administrador",
  login_sub: "Usa tus credenciales de administrador.",
  firebase_hint:
    "Opcional: si Firebase está configurado, también puedes iniciar sesión con tu correo y contraseña de Firebase.",
  cancel: "Cancelar",
  login: "Entrar",
  admin_dashboard: "Panel de administrador",
  admin_dashboard_sub:
    "Administra ventas, subastas, administradores e información de contacto.",
  events_tab: "Ventas",
  auctions_tab: "Subastas",
  admins_tab: "Admins",
  contact_tab: "Contacto",
  texts_tab: "Textos (EN/ES)",
  add_event: "Agregar venta",
  existing_events: "Ventas existentes",
  add_auction: "Agregar subasta",
  existing_auctions: "Subastas existentes",
  add_admin: "Agregar admin",
  existing_admins: "Admins existentes",
  contact_info: "Información de contacto",
  save: "Guardar",
  add: "Agregar",
  logout: "Cerrar sesión"
};

let textsEn = loadJSON(LS_KEYS.TEXTS_EN, defaultTextsEn);
let textsEs = loadJSON(LS_KEYS.TEXTS_ES, defaultTextsEs);

/* ---------- THEME & LANGUAGE ---------- */
let currentTheme = localStorage.getItem(LS_KEYS.THEME) || "dark";
let currentLang = localStorage.getItem(LS_KEYS.LANG) || "en";

document.body.setAttribute("data-theme", currentTheme);

/* ---------- DOM REFS ---------- */
const contactPhone = document.getElementById("contactPhone");
const contactEmail = document.getElementById("contactEmail");

const eventsList = document.getElementById("eventsList");
const auctionsList = document.getElementById("auctionsList");
const eventsCountLabel = document.getElementById("eventsCountLabel");
const auctionsCountLabel = document.getElementById("auctionsCountLabel");

const eventsSearch = document.getElementById("eventsSearch");
const eventsSort = document.getElementById("eventsSort");
const auctionsSearch = document.getElementById("auctionsSearch");
const auctionsSort = document.getElementById("auctionsSort");

const loginOverlay = document.getElementById("loginOverlay");
const adminOverlay = document.getElementById("adminOverlay");

const openLoginBtn = document.getElementById("openLogin");
const closeLoginBtn = document.getElementById("closeLogin");
const cancelLoginBtn = document.getElementById("cancelLogin");
const submitLoginBtn = document.getElementById("submitLogin");
const loginNameInput = document.getElementById("loginName");
const loginPassInput = document.getElementById("loginPass");

const closeAdminBtn = document.getElementById("closeAdmin");
const logoutBtn = document.getElementById("logoutBtn");

const adminTabs = document.querySelectorAll(".admin-tab");
const adminSections = document.querySelectorAll(".admin-section");

const eventTitleInput = document.getElementById("eventTitle");
const eventDateInput = document.getElementById("eventDate");
const eventLocationInput = document.getElementById("eventLocation");
const eventHighlightInput = document.getElementById("eventHighlight");
const eventPhotoInput = document.getElementById("eventPhoto");
const addEventBtn = document.getElementById("addEventBtn");
const adminEventsList = document.getElementById("adminEventsList");

const auctionTitleInput = document.getElementById("auctionTitle");
const auctionEndInput = document.getElementById("auctionEnd");
const auctionLinkInput = document.getElementById("auctionLink");
const auctionHighlightInput = document.getElementById("auctionHighlight");
const auctionPhotoInput = document.getElementById("auctionPhoto");
const addAuctionBtn = document.getElementById("addAuctionBtn");
const adminAuctionsList = document.getElementById("adminAuctionsList");

const newAdminNameInput = document.getElementById("newAdminName");
const newAdminPassInput = document.getElementById("newAdminPass");
const addAdminBtn = document.getElementById("addAdminBtn");
const adminAdminsList = document.getElementById("adminAdminsList");

const settingsPhoneInput = document.getElementById("settingsPhone");
const settingsEmailInput = document.getElementById("settingsEmail");
const saveSettingsBtn = document.getElementById("saveSettingsBtn");

const textsEnTextarea = document.getElementById("textsEn");
const textsEsTextarea = document.getElementById("textsEs");
const saveTextsBtn = document.getElementById("saveTextsBtn");

const themeToggle = document.getElementById("themeToggle");
const langToggle = document.getElementById("langToggle");

/* ---------- I18N RENDER ---------- */
function getTexts() {
  return currentLang === "en" ? textsEn : textsEs;
}

function applyTexts() {
  const dict = getTexts();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  langToggle.textContent = currentLang === "en" ? "ES" : "EN";
}

/* ---------- SETTINGS RENDER ---------- */
function renderSettings() {
  contactPhone.textContent = settings.phone;
  contactEmail.textContent = settings.email;
  settingsPhoneInput.value = settings.phone;
  settingsEmailInput.value = settings.email;
}

/* ---------- EVENTS / AUCTIONS RENDER ---------- */
function filterAndSort(list, searchValue, sortKey) {
  const q = (searchValue || "").toLowerCase();
  let filtered = list.filter((item) => {
    const haystack = `${item.title || ""} ${item.location || ""} ${
      item.highlight || ""
    } ${item.end || ""}`.toLowerCase();
    return haystack.includes(q);
  });

  filtered.sort((a, b) => {
    if (sortKey === "date") {
      const da = a.date || a.end || "";
      const db = b.date || b.end || "";
      return da.localeCompare(db);
    }
    if (sortKey === "title") {
      return (a.title || "").localeCompare(b.title || "");
    }
    if (sortKey === "location") {
      return (a.location || "").localeCompare(b.location || "");
    }
    return 0;
  });

  return filtered;
}

function renderEvents() {
  const filtered = filterAndSort(events, eventsSearch.value, eventsSort.value);
  eventsList.innerHTML = "";
  if (!filtered.length) {
    eventsList.innerHTML = `<div class="item-meta">No events.</div>`;
  } else {
    filtered.forEach((ev) => {
      const div = document.createElement("div");
      div.className = "item";
      div.innerHTML = `
        <div class="item-title">${ev.title || ""}</div>
        <div class="item-meta">${ev.date || "Date TBA"} · ${
        ev.location || "Location TBA"
      }</div>
        <div class="item-meta">${ev.highlight || ""}</div>
        ${
          ev.photo
            ? `<img class="item-photo" src="${ev.photo}" alt="Event photo" />`
            : ""
        }
      `;
      eventsList.appendChild(div);
    });
  }
  eventsCountLabel.textContent = filtered.length;
}

function renderAuctions() {
  const filtered = filterAndSort(
    auctions,
    auctionsSearch.value,
    auctionsSort.value
  );
  auctionsList.innerHTML = "";
  if (!filtered.length) {
    auctionsList.innerHTML = `<div class="item-meta">No auctions.</div>`;
  } else {
    filtered.forEach((au) => {
      const div = document.createElement("div");
      div.className = "item";
      div.innerHTML = `
        <div class="item-title">${au.title || ""}</div>
        <div class="item-meta">${au.end || "Ends TBA"}</div>
        <div class="item-meta">${au.highlight || ""}</div>
        ${
          au.link
            ? `<div class="item-meta"><a href="${au.link}" target="_blank" style="color: var(--accent); text-decoration:none;">Link ↗</a></div>`
            : ""
        }
        ${
          au.photo
            ? `<img class="item-photo" src="${au.photo}" alt="Auction photo" />`
            : ""
        }
      `;
      auctionsList.appendChild(div);
    });
  }
  auctionsCountLabel.textContent = filtered.length;
}

/* ---------- ADMIN LIST RENDER ---------- */
function renderAdminEvents() {
  adminEventsList.innerHTML = "";
  if (!events.length) {
    adminEventsList.innerHTML = `<div class="item-meta">No events.</div>`;
    return;
  }
  events.forEach((ev, idx) => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <div class="item-title">${ev.title}</div>
      <div class="item-meta">${ev.date || "Date TBA"} · ${
      ev.location || "Location TBA"
    }</div>
      <div class="item-meta">${ev.highlight || ""}</div>
      <div class="item-actions">
        <button class="btn-mini danger" data-type="event-delete" data-idx="${idx}">Delete</button>
      </div>
    `;
    adminEventsList.appendChild(div);
  });
}

function renderAdminAuctions() {
  adminAuctionsList.innerHTML = "";
  if (!auctions.length) {
    adminAuctionsList.innerHTML = `<div class="item-meta">No auctions.</div>`;
    return;
  }
  auctions.forEach((au, idx) => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <div class="item-title">${au.title}</div>
      <div class="item-meta">${au.end || "Ends TBA"}</div>
      <div class="item-meta">${au.highlight || ""}</div>
      <div class="item-meta">${au.link || ""}</div>
      <div class="item-actions">
        <button class="btn-mini danger" data-type="auction-delete" data-idx="${idx}">Delete</button>
      </div>
    `;
    adminAuctionsList.appendChild(div);
  });
}

function renderAdminAdmins() {
  adminAdminsList.innerHTML = "";
  if (!admins.length) {
    adminAdminsList.innerHTML = `<div class="item-meta">No admins.</div>`;
    return;
  }
  admins.forEach((ad, idx) => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <div class="item-title">${ad.name}</div>
      <div class="item-meta">Password: ${ad.pass}</div>
      <div class="item-actions">
        <button class="btn-mini danger" data-type="admin-delete" data-idx="${idx}">Remove</button>
      </div>
    `;
    adminAdminsList.appendChild(div);
  });
}

function renderTextsEditor() {
  textsEnTextarea.value = JSON.stringify(textsEn, null, 2);
  textsEsTextarea.value = JSON.stringify(textsEs, null, 2);
}

/* ---------- INITIAL RENDER ---------- */
renderSettings();
renderEvents();
renderAuctions();
applyTexts();
renderTextsEditor();

/* ---------- LOGIN / ADMIN ---------- */
let loggedIn = false;

function openLogin() {
  loginOverlay.classList.add("visible");
  loginNameInput.value = "";
  loginPassInput.value = "";
  loginNameInput.focus();
}

function closeLogin() {
  loginOverlay.classList.remove("visible");
}

function openAdmin() {
  adminOverlay.classList.add("visible");
  renderAdminEvents();
  renderAdminAuctions();
  renderAdminAdmins();
  renderSettings();
  renderTextsEditor();
}

function closeAdmin() {
  adminOverlay.classList.remove("visible");
}

openLoginBtn.addEventListener("click", openLogin);
closeLoginBtn.addEventListener("click", closeLogin);
cancelLoginBtn.addEventListener("click", closeLogin);

submitLoginBtn.addEventListener("click", async () => {
  const name = loginNameInput.value.trim();
  const pass = loginPassInput.value.trim();

  const match = admins.find((a) => a.name === name && a.pass === pass);
  if (match) {
    loggedIn = true;
    closeLogin();
    openAdmin();
    return;
  }

  // Firebase hook (optional)
  // Here you could try signInWithEmailAndPassword(auth, name, pass) if you add Firebase.

  alert("Invalid admin credentials.");
});

closeAdminBtn.addEventListener("click", closeAdmin);
logoutBtn.addEventListener("click", () => {
  loggedIn = false;
  closeAdmin();
});

/* ---------- TABS ---------- */
adminTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-tab");
    adminTabs.forEach((t) => t.classList.remove("active"));
    adminSections.forEach((sec) => sec.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(target).classList.add("active");
  });
});

/* ---------- FILE READER ---------- */
function readFileAsDataURL(file) {
  return new Promise((resolve) => {
    if (!file) return resolve(null);
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

/* ---------- ADD EVENT ---------- */
addEventBtn.addEventListener("click", async () => {
  const title = eventTitleInput.value.trim();
  const date = eventDateInput.value;
  const location = eventLocationInput.value.trim();
  const highlight = eventHighlightInput.value.trim();
  const file = eventPhotoInput.files[0];

  if (!title) {
    alert("Enter a title.");
    return;
  }

  const photo = await readFileAsDataURL(file);

  events.push({ title, date, location, highlight, photo });
  saveJSON(LS_KEYS.EVENTS, events);

  eventTitleInput.value = "";
  eventDateInput.value = "";
  eventLocationInput.value = "";
  eventHighlightInput.value = "";
  eventPhotoInput.value = "";

  renderEvents();
  renderAdminEvents();
});

/* ---------- ADD AUCTION ---------- */
addAuctionBtn.addEventListener("click", async () => {
  const title = auctionTitleInput.value.trim();
  const end = auctionEndInput.value;
  const link = auctionLinkInput.value.trim();
  const highlight = auctionHighlightInput.value.trim();
  const file = auctionPhotoInput.files[0];

  if (!title) {
    alert("Enter a title.");
    return;
  }

  const photo = await readFileAsDataURL(file);

  auctions.push({ title, end, link, highlight, photo });
  saveJSON(LS_KEYS.AUCTIONS, auctions);

  auctionTitleInput.value = "";
  auctionEndInput.value = "";
  auctionLinkInput.value = "";
  auctionHighlightInput.value = "";
  auctionPhotoInput.value = "";

  renderAuctions();
  renderAdminAuctions();
});

/* ---------- ADD ADMIN ---------- */
addAdminBtn.addEventListener("click", () => {
  const name = newAdminNameInput.value.trim();
  const pass = newAdminPassInput.value.trim();
  if (!name || !pass) {
    alert("Enter name and password.");
    return;
  }
  admins.push({ name, pass });
  saveJSON(LS_KEYS.ADMINS, admins);
  newAdminNameInput.value = "";
  newAdminPassInput.value = "";
  renderAdminAdmins();
});

/* ---------- DELETE HANDLERS ---------- */
adminEventsList.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.dataset.type === "event-delete") {
    const idx = Number(btn.dataset.idx);
    events.splice(idx, 1);
    saveJSON(LS_KEYS.EVENTS, events);
    renderEvents();
    renderAdminEvents();
  }
});

adminAuctionsList.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.dataset.type === "auction-delete") {
    const idx = Number(btn.dataset.idx);
    auctions.splice(idx, 1);
    saveJSON(LS_KEYS.AUCTIONS, auctions);
    renderAuctions();
    renderAdminAuctions();
  }
});

adminAdminsList.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.dataset.type === "admin-delete") {
    const idx = Number(btn.dataset.idx);
    admins.splice(idx, 1);
    saveJSON(LS_KEYS.ADMINS, admins);
    renderAdminAdmins();
  }
});

/* ---------- SETTINGS SAVE ---------- */
saveSettingsBtn.addEventListener("click", () => {
  settings.phone = settingsPhoneInput.value.trim() || settings.phone;
  settings.email = settingsEmailInput.value.trim() || settings.email;
  saveJSON(LS_KEYS.SETTINGS, settings);
  renderSettings();
});

/* ---------- TEXTS SAVE (BILINGUAL) ---------- */
saveTextsBtn.addEventListener("click", () => {
  try {
    const en = JSON.parse(textsEnTextarea.value);
    const es = JSON.parse(textsEsTextarea.value);
    textsEn = en;
    textsEs = es;
    saveJSON(LS_KEYS.TEXTS_EN, textsEn);
    saveJSON(LS_KEYS.TEXTS_ES, textsEs);
    applyTexts();
    alert("Texts saved.");
  } catch (e) {
    alert("Invalid JSON. Fix and try again.");
  }
});

/* ---------- SEARCH & SORT EVENTS/AUCTIONS ---------- */
eventsSearch.addEventListener("input", renderEvents);
eventsSort.addEventListener("change", renderEvents);
auctionsSearch.addEventListener("input", renderAuctions);
auctionsSort.addEventListener("change", renderAuctions);

/* ---------- THEME TOGGLE ---------- */
function applyTheme() {
  document.body.setAttribute("data-theme", currentTheme);
  localStorage.setItem(LS_KEYS.THEME, currentTheme);
}

themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme();
});

/* ---------- LANGUAGE TOGGLE ---------- */
langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "es" : "en";
  localStorage.setItem(LS_KEYS.LANG, currentLang);
  applyTexts();
});

/* ---------- INITIAL THEME/LANG ---------- */
applyTheme();
applyTexts();