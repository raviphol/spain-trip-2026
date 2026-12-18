// España 2026 Interactive Companion Logic (Bilingual EN / 中文 + China-compatible links)

const STORAGE_DONE_STOPS = "espana26_done_stops_v1";
const STORAGE_CHECKLIST = "espana26_checklist_v1";
const STORAGE_DAY = "espana26_selected_day_v1";
const STORAGE_LANG = "espana26_lang_v1";

function resolveInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get("lang") || "").toLowerCase();
    if (q === "zh" || q === "zh-cn" || q === "cn" || q === "zh-hans") return "zh";
    if (q === "en") return "en";
  } catch {}
  try {
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved === "zh" || saved === "en") return saved;
  } catch {}
  return "en";
}

function loadSet(key) {
  try {
    const raw = localStorage.getItem(key);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveSet(key, set) {
  try {
    localStorage.setItem(key, JSON.stringify([...set]));
  } catch {}
}

function getTodaySpainISO() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

function resolveDefaultDayId() {
  const today = getTodaySpainISO();
  if (DAYS.some((d) => d.id === today)) return today;
  try {
    const saved = localStorage.getItem(STORAGE_DAY);
    if (saved && DAYS.some((d) => d.id === saved)) return saved;
  } catch {}
  return DAYS[0].id;
}

let state = {
  lang: resolveInitialLang(),
  activeTab: "days",
  selectedDayId: resolveDefaultDayId(),
  flightFilter: "all",
  doneStops: loadSet(STORAGE_DONE_STOPS),
  checkedTodos: loadSet(STORAGE_CHECKLIST)
};

// Localization helpers
function T(key) {
  return UI_STRINGS[state.lang][key];
}

function L(val) {
  if (val == null) return "";
  if (typeof val === "string") return val;
  return val[state.lang] || val.en || "";
}

function isZh() {
  return state.lang === "zh";
}

function escapeAttr(str) {
  return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

// China-aware link generators
function renderMapButtons(item) {
  if (!item.mapQuery && !item.mapsUrl && !item.mapQueryZh) return "";
  if (isZh()) {
    const qZh = item.mapQueryZh || item.mapQuery;
    const qApple = item.mapQuery || item.mapQueryZh;
    return `
      <a class="action-btn maps" href="${amapSearch(qZh)}" target="_blank" rel="noopener">${T("amapBtn")}</a>
      <a class="action-btn" href="${appleMapsSearch(qApple)}" target="_blank" rel="noopener">${T("appleMapsBtn")}</a>
    `;
  }
  const gUrl = item.mapsUrl || mapsSearch(item.mapQuery);
  return `<a class="action-btn maps" href="${gUrl}" target="_blank" rel="noopener">${T("googleMaps")}</a>`;
}

function renderWebsiteButtons(item) {
  const siteUrl = isZh() ? (item.websiteUrlZh || item.websiteUrl) : item.websiteUrl;
  let html = "";
  if (siteUrl) {
    html += `<a class="action-btn website" href="${siteUrl}" target="_blank" rel="noopener">${T("officialSite")}</a>`;
  }
  if (isZh() && item.baikeTitle) {
    html += `<a class="action-btn" href="${baikeUrl(item.baikeTitle)}" target="_blank" rel="noopener">${T("baikeBtn")}</a>`;
  }
  return html;
}

function renderFlightStatusButtons(iata, icao, flightName) {
  if (!iata && !icao) return "";
  if (isZh()) {
    const code = iata || icao;
    return `
      <a class="action-btn flight" href="${variflightUrl(code)}" target="_blank" rel="noopener">${T("variflight")}</a>
      <a class="action-btn" href="${baiduFlightUrl(code)}" target="_blank" rel="noopener">${T("baiduFlight")}</a>
    `;
  }
  return `
    <a class="action-btn flight" href="${flightStatusGoogle(flightName || iata)}" target="_blank" rel="noopener">${T("liveStatus")}</a>
    ${icao ? `<a class="action-btn" href="${flightAware(icao)}" target="_blank" rel="noopener">${T("flightAware")}</a>` : ""}
  `;
}


// Live Weather Forecast via Open-Meteo (free, no API key, works globally incl. China)
const WEATHER_BY_DAY = {
  "2026-12-18": { key: "sfo", name: { en: "San Francisco (SFO)", zh: "旧金山" }, lat: 37.6213, lon: -122.3790, tz: "America/Los_Angeles", fallback: { max: 14, min: 8, rain: 20, wind: 16, sunset: "16:53", code: 2 } },
  "2026-12-19": { key: "barcelona", name: { en: "Barcelona", zh: "巴塞罗那" }, lat: 41.3874, lon: 2.1686, tz: "Europe/Madrid", fallback: { max: 14, min: 7, rain: 15, wind: 14, sunset: "17:25", code: 2 } },
  "2026-12-20": { key: "barcelona", name: { en: "Barcelona", zh: "巴塞罗那" }, lat: 41.3874, lon: 2.1686, tz: "Europe/Madrid", fallback: { max: 14, min: 7, rain: 15, wind: 14, sunset: "17:26", code: 1 } },
  "2026-12-21": { key: "barcelona", name: { en: "Barcelona", zh: "巴塞罗那" }, lat: 41.3874, lon: 2.1686, tz: "Europe/Madrid", fallback: { max: 14, min: 7, rain: 15, wind: 12, sunset: "17:26", code: 1 } },
  "2026-12-22": { key: "barcelona", name: { en: "Barcelona", zh: "巴塞罗那" }, lat: 41.3874, lon: 2.1686, tz: "Europe/Madrid", fallback: { max: 14, min: 7, rain: 15, wind: 12, sunset: "17:27", code: 2 } },
  "2026-12-23": { key: "malaga", name: { en: "Málaga", zh: "马拉加" }, lat: 36.7213, lon: -4.4214, tz: "Europe/Madrid", fallback: { max: 17, min: 9, rain: 10, wind: 15, sunset: "18:04", code: 1 } },
  "2026-12-24": { key: "malaga", name: { en: "Málaga", zh: "马拉加" }, lat: 36.7213, lon: -4.4214, tz: "Europe/Madrid", fallback: { max: 17, min: 9, rain: 10, wind: 14, sunset: "18:05", code: 1 } },
  "2026-12-25": { key: "nerja", name: { en: "Nerja & Frigiliana", zh: "内尔哈与白村" }, lat: 36.7462, lon: -3.8764, tz: "Europe/Madrid", fallback: { max: 17, min: 10, rain: 10, wind: 16, sunset: "18:03", code: 1 } },
  "2026-12-26": { key: "ronda", name: { en: "Ronda", zh: "龙达" }, lat: 36.7462, lon: -5.1612, tz: "Europe/Madrid", fallback: { max: 13, min: 4, rain: 15, wind: 16, sunset: "18:09", code: 2 } },
  "2026-12-27": { key: "granada", name: { en: "Granada", zh: "格拉纳达" }, lat: 37.1773, lon: -3.5986, tz: "Europe/Madrid", fallback: { max: 12, min: 2, rain: 15, wind: 12, sunset: "18:01", code: 1 } },
  "2026-12-28": { key: "granada", name: { en: "Granada (Alhambra)", zh: "格拉纳达" }, lat: 37.1773, lon: -3.5986, tz: "Europe/Madrid", fallback: { max: 12, min: 2, rain: 15, wind: 12, sunset: "18:01", code: 2 } },
  "2026-12-29": { key: "alcala", name: { en: "Alcalá de Henares", zh: "阿尔卡拉" }, lat: 40.4818, lon: -3.3635, tz: "Europe/Madrid", fallback: { max: 10, min: 1, rain: 15, wind: 12, sunset: "17:56", code: 2 } },
  "2026-12-30": { key: "alcala", name: { en: "Madrid Airport (MAD)", zh: "马德里机场" }, lat: 40.4983, lon: -3.5676, tz: "Europe/Madrid", fallback: { max: 10, min: 1, rain: 15, wind: 12, sunset: "17:57", code: 2 } }
};

const weatherCache = {};

function wmoInfo(code) {
  const c = Number(code);
  if (c === 0) return { icon: "☀️", en: "Clear & Sunny", zh: "晴朗" };
  if (c === 1) return { icon: "🌤️", en: "Mostly Sunny", zh: "晴间多云" };
  if (c === 2) return { icon: "⛅", en: "Partly Cloudy", zh: "多云" };
  if (c === 3) return { icon: "☁️", en: "Overcast", zh: "阴天" };
  if (c === 45 || c === 48) return { icon: "🌫️", en: "Foggy", zh: "有雾" };
  if ((c >= 51 && c <= 57) || (c >= 61 && c <= 65)) return { icon: "🌧️", en: "Rain", zh: "小雨/中雨" };
  if (c >= 66 && c <= 77) return { icon: "🌨️", en: "Snow / Sleet", zh: "雨夹雪" };
  if (c >= 80 && c <= 82) return { icon: "🌦️", en: "Rain Showers", zh: "阵雨" };
  if (c >= 95) return { icon: "⛈️", en: "Thunderstorm", zh: "雷阵雨" };
  return { icon: "⛅", en: "Partly Cloudy", zh: "多云" };
}

function cToF(c) { return Math.round((c * 9) / 5 + 32); }

function clothingTip(maxC, minC, rain) {
  if (rain >= 45) return isZh() ? "降雨概率较高，请携带雨伞与防风外套" : "Pack an umbrella & waterproof layer";
  if (minC <= 3) return isZh() ? "早晚较冷，建议羽绒服/大衣与围巾" : "Chilly morning & evening — warm coat & scarf";
  if (maxC <= 14) return isZh() ? "冬季凉爽，建议保暖外套与叠穿" : "Crisp winter day — warm jacket & layers";
  return isZh() ? "温和舒适，白天轻便外套、早晚加衣" : "Mild day — light jacket, warmer layer at dusk";
}

function buildWeatherMarkup(dayId, entry, isLive) {
  const cfg = WEATHER_BY_DAY[dayId];
  if (!cfg) return "";
  const w = wmoInfo(entry.code);
  const maxC = Math.round(entry.max);
  const minC = Math.round(entry.min);
  const rain = entry.rain != null ? Math.round(entry.rain) : 0;
  const wind = entry.wind != null ? Math.round(entry.wind) : 0;
  const sunset = entry.sunset || "";
  const tempLine = isZh()
    ? `${minC}°C ~ ${maxC}°C · ${w.zh}`
    : `${maxC}°C / ${minC}°C (${cToF(maxC)}°F / ${cToF(minC)}°F) · ${w.en}`;
  const badgeText = isLive
    ? (isZh() ? "实时天气预报" : "Live Forecast")
    : (isZh() ? "参考气温" : "Seasonal Avg");
  const tip = clothingTip(maxC, minC, rain);
  const rainLbl = isZh() ? `降水 ${rain}%` : `Rain ${rain}%`;
  const windLbl = isZh() ? `风速 ${wind} km/h` : `${wind} km/h`;
  const sunsetLbl = sunset ? (isZh() ? `日落 ${sunset}` : `Sunset ${sunset}`) : "";

  return `
    <div class="weather-bar" id="weatherBar">
      <div class="weather-main">
        <div class="weather-icon">${w.icon}</div>
        <div>
          <div class="weather-top-row">
            <span class="weather-city">${L(cfg.name)}</span>
            <span class="weather-badge ${isLive ? "" : "typical"}">${badgeText}</span>
          </div>
          <div class="weather-temp-line">${tempLine}</div>
          <div class="weather-sub">${tip}</div>
        </div>
      </div>
      <div class="weather-metrics">
        <span class="weather-pill">💧 ${rainLbl}</span>
        <span class="weather-pill">💨 ${windLbl}</span>
        ${sunsetLbl ? `<span class="weather-pill">🌅 ${sunsetLbl}</span>` : ""}
      </div>
    </div>
  `;
}

async function loadWeatherForDay(dayId) {
  const cfg = WEATHER_BY_DAY[dayId];
  if (!cfg) return;
  const slot = document.getElementById("weatherSlot");
  if (!slot) return;

  if (weatherCache[cfg.key]) {
    const live = weatherCache[cfg.key][dayId];
    slot.innerHTML = buildWeatherMarkup(dayId, live || cfg.fallback, Boolean(live));
    return;
  }

  // Show fallback immediately while fetching live forecast
  slot.innerHTML = buildWeatherMarkup(dayId, cfg.fallback, false);

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${cfg.lat}&longitude=${cfg.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,sunset&timezone=${encodeURIComponent(cfg.tz)}&forecast_days=16`;
    const res = await fetch(url);
    if (!res.ok) return;
    const json = await res.json();
    const d = json.daily || {};
    const byDate = {};
    (d.time || []).forEach((dateStr, idx) => {
      const sunRaw = (d.sunset && d.sunset[idx]) || "";
      byDate[dateStr] = {
        code: d.weather_code ? d.weather_code[idx] : cfg.fallback.code,
        max: d.temperature_2m_max ? d.temperature_2m_max[idx] : cfg.fallback.max,
        min: d.temperature_2m_min ? d.temperature_2m_min[idx] : cfg.fallback.min,
        rain: d.precipitation_probability_max ? d.precipitation_probability_max[idx] : 0,
        wind: d.wind_speed_10m_max ? d.wind_speed_10m_max[idx] : 0,
        sunset: sunRaw.includes("T") ? sunRaw.split("T")[1].slice(0, 5) : ""
      };
    });
    weatherCache[cfg.key] = byDate;
    if (state.selectedDayId === dayId) {
      const live = byDate[dayId];
      const liveSlot = document.getElementById("weatherSlot");
      if (liveSlot) liveSlot.innerHTML = buildWeatherMarkup(dayId, live || cfg.fallback, Boolean(live));
    }
  } catch {
    // Offline fallback already rendered
  }
}

// Toast
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

async function copyText(text, label = "") {
  const lbl = label || T("confirmation");
  try {
    await navigator.clipboard.writeText(text);
    showToast(T("toastCopied")(lbl, text));
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast(T("toastCopied")(lbl, text));
  }
}

// Live Dual Clocks (Spain CET + PT in EN mode, Spain CET + Beijing CST in ZH mode)
function updateClocks() {
  const now = new Date();
  const spain = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Madrid",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(now);
  const secondZone = isZh() ? "Asia/Shanghai" : "America/Los_Angeles";
  const second = new Intl.DateTimeFormat("en-US", {
    timeZone: secondZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(now);
  document.getElementById("clockSpain").textContent = spain;
  document.getElementById("clockSecond").textContent = second;
  document.getElementById("clockSpainLabel").textContent = T("clockSpain");
  document.getElementById("clockSecondLabel").textContent = T("clockSecond");
  document.getElementById("liveClock").title = T("clockTitle");
}

// Apply static UI strings for active language
function applyChromeLanguage() {
  document.documentElement.lang = isZh() ? "zh-CN" : "en";
  document.title = T("pageTitle");
  document.getElementById("brandTitle").textContent = T("brandTitle");
  document.getElementById("brandSub").textContent = T("brandSub");
  document.getElementById("btnToday").textContent = T("btnToday");

  document.getElementById("navDays").textContent = T("navDays");
  document.getElementById("navFlights").textContent = T("navFlights");
  document.getElementById("navWallet").textContent = T("navWallet");
  const checkBtn = document.getElementById("navChecklist");
  const remaining = CHECKLIST.length - CHECKLIST.filter((c) => state.checkedTodos.has(c.id)).length;
  checkBtn.innerHTML = `${T("navChecklist")} <span class="badge-count" id="navCheckBadge">${remaining}</span>`;

  document.getElementById("mLabelDays").textContent = T("mDays");
  document.getElementById("mLabelFlights").textContent = T("mFlights");
  document.getElementById("mLabelWallet").textContent = T("mWallet");
  document.getElementById("mLabelChecklist").textContent = T("mChecklist");

  document.getElementById("flightsHeading").textContent = T("flightsHeading");
  document.getElementById("flightsSub").textContent = T("flightsSub");
  document.getElementById("walletHeading").textContent = T("walletHeading");
  document.getElementById("walletSub").textContent = T("walletSub");
  document.getElementById("walletTicketsTitle").textContent = T("walletTicketsTitle");
  document.getElementById("walletHotelsTitle").textContent = T("walletHotelsTitle");
  document.getElementById("walletCarTitle").textContent = T("walletCarTitle");
  document.getElementById("checklistHeading").textContent = T("checklistHeading");
  document.getElementById("checklistSub").textContent = T("checklistSub");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });

  updateClocks();
}

function setLanguage(lang, announce = true) {
  state.lang = lang === "zh" ? "zh" : "en";
  try { localStorage.setItem(STORAGE_LANG, state.lang); } catch {}
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", state.lang);
    window.history.replaceState({}, "", url.toString());
  } catch {}
  applyChromeLanguage();
  renderAll();
  if (announce) showToast(T("toastLang"));
}

// Tabs
function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `panel-${tabName}`);
  });
  document.querySelectorAll(".nav-tab, .mobile-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  window.scrollTo(0, 0);
}

// Render Day Strip
function renderDayStrip() {
  const container = document.getElementById("dayStrip");
  const today = getTodaySpainISO();
  container.innerHTML = DAYS.map((day) => {
    const isActive = day.id === state.selectedDayId;
    const isToday = day.id === today;
    const cityShort = isZh() ? L(day.city) : L(day.city).split(" ")[0];
    return `
      <button
        type="button"
        class="day-pill ${isActive ? "active" : ""}"
        role="tab"
        aria-selected="${isActive}"
        data-day-id="${day.id}"
      >
        <span class="day-pill-dow">${isToday ? T("todayTag") : L(day.dow)}</span>
        <span class="day-pill-date">${L(day.shortDate)}</span>
        <span class="day-pill-city">${cityShort}</span>
      </button>
    `;
  }).join("");

  container.querySelectorAll(".day-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedDayId = btn.dataset.dayId;
      try { localStorage.setItem(STORAGE_DAY, state.selectedDayId); } catch {}
      renderDayStrip();
      renderDayDetail();
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
  });
}

// Render Active Day
function renderDayDetail() {
  const day = DAYS.find((d) => d.id === state.selectedDayId) || DAYS[0];
  const container = document.getElementById("dayDetail");

  const hotelHtml = day.hotel
    ? `
      <div class="base-bar">
        <div class="base-info">
          <div class="base-icon">🏨</div>
          <div>
            <div class="base-label">${T("tonightBase")} · ${L(day.hotel.nights)}</div>
            <div class="base-name">${L(day.hotel.name)}</div>
            <div class="base-meta">${day.hotel.address}${day.hotel.confirmation ? ` · ${day.hotel.confirmation}` : ""}</div>
          </div>
        </div>
        <div class="base-actions">
          ${renderMapButtons(day.hotel)}
          ${renderWebsiteButtons(day.hotel)}
          <a class="action-btn" href="tel:${day.hotel.phone.replace(/\s+/g, "")}">${T("call")}</a>
          ${day.hotel.copyCode ? `<button class="action-btn" type="button" data-copy="${day.hotel.copyCode}" data-label="${escapeAttr(T("confirmation"))}">${T("copyRef")}</button>` : ""}
        </div>
      </div>
    `
    : "";

  const alertHtml = day.alert
    ? `<div class="day-alert"><span>⚠️</span><div>${L(day.alert)}</div></div>`
    : "";

  const stopsHtml = day.stops
    .map((s) => {
      const isDone = state.doneStops.has(s.id);
      const statusClass =
        s.status === "paid"
          ? "status-paid"
          : s.status === "booked"
          ? "status-booked"
          : s.status === "idea"
          ? "status-idea"
          : "";

      const photoHtml = s.photo
        ? `
          <div class="stop-photo-wrap" data-lightbox-src="${s.photo}" data-lightbox-caption="${escapeAttr(L(s.photoCaption) || L(s.title))}">
            <img class="stop-photo" src="${s.photo}" alt="${escapeAttr(L(s.title))}" loading="lazy" onerror="this.parentElement.style.display='none'" />
            ${s.photoCaption ? `<span class="stop-photo-caption">📸 ${L(s.photoCaption)}</span>` : ""}
          </div>
        `
        : "";

      const ticketBoxHtml = s.code
        ? `
          <div class="stop-ticket-box">
            <div class="ticket-row">
              <span><strong>${L(s.codeLabel) || T("confirmation")}:</strong></span>
              <button type="button" class="code-chip" data-copy="${escapeAttr(s.code)}" data-label="${escapeAttr(L(s.codeLabel) || T("confirmation"))}">
                ${s.code} 📋
              </button>
            </div>
            ${
              s.pin
                ? `<div class="ticket-row">
                    <span><strong>${T("pinDetail")}:</strong></span>
                    <button type="button" class="code-chip" data-copy="${escapeAttr(s.pin)}" data-label="PIN">
                      ${s.pin} 📋
                    </button>
                  </div>`
                : ""
            }
          </div>
        `
        : "";

      const actions = [];
      const mapBtns = renderMapButtons(s);
      if (mapBtns) actions.push(mapBtns);

      const webBtns = renderWebsiteButtons(s);
      if (webBtns) actions.push(webBtns);

      const activeTicketUrl = isZh() ? (s.ticketUrlZh || (s.ticketUrl && !s.ticketUrl.includes("mail.google.com") ? s.ticketUrl : "")) : s.ticketUrl;
      if (activeTicketUrl) {
        const tLabel = L(s.ticketLabel) || (isZh() ? "查看门票" : "Open Ticket");
        actions.push(`<a class="action-btn ticket" href="${activeTicketUrl}" target="_blank" rel="noopener">🎟️ ${tLabel}</a>`);
      }

      if (s.iata || s.icao) {
        actions.push(renderFlightStatusButtons(s.iata, s.icao, L(s.title)));
      }

      if (s.extraUrl) {
        actions.push(`<a class="action-btn" href="${s.extraUrl}" target="_blank" rel="noopener">🔗 ${L(s.extraLabel) || "Guide"}</a>`);
      }

      if (s.phone) {
        actions.push(`<a class="action-btn" href="tel:${s.phone.replace(/\s+/g, "")}">${T("call")}</a>`);
      }

      // Only show Gmail button in EN mode (Gmail is blocked in China)
      if (!isZh() && s.gmailUrl) {
        actions.push(`<a class="action-btn" href="${s.gmailUrl}" target="_blank" rel="noopener">${T("gmail")}</a>`);
      }

      return `
        <article class="stop-card ${isDone ? "is-done" : ""}" data-stop-id="${s.id}">
          ${photoHtml}
          <div class="stop-body">
            <div class="stop-header">
              <div>
                <div class="stop-time-row">
                  <span class="time-badge">${s.icon} ${L(s.time)}</span>
                  <span class="cat-badge">${L(s.category)}</span>
                  ${s.statusText ? `<span class="status-badge ${statusClass}">${L(s.statusText)}</span>` : ""}
                </div>
                <h3 class="stop-title">${L(s.title)}</h3>
              </div>
              <button
                type="button"
                class="done-toggle ${isDone ? "checked" : ""}"
                data-toggle-stop="${s.id}"
                aria-label="Toggle stop completed"
              >✓</button>
            </div>
            <p class="stop-desc">${L(s.desc)}</p>
            ${s.note ? `<div class="stop-note">💡 ${L(s.note)}</div>` : ""}
            ${ticketBoxHtml}
            ${actions.length ? `<div class="stop-actions">${actions.join("")}</div>` : ""}
          </div>
        </article>
      `;
    })
    .join("");

  const dayIndex = DAYS.findIndex((d) => d.id === day.id);
  const prevDay = DAYS[dayIndex - 1];
  const nextDay = DAYS[dayIndex + 1];
  const dayChip = isZh()
    ? `${T("dayPrefix")}${day.dayNum}${T("daySuffix")} · ${L(day.shortDate)} ${L(day.dow)}`
    : `${T("dayPrefix")} ${day.dayNum} · ${L(day.dow)} ${L(day.shortDate)}`;
  const routeHref = isZh() ? day.routeZh : day.routeUrl;

  container.innerHTML = `
    <div class="day-hero">
      <img
        class="day-hero-img"
        src="${day.heroPhoto}"
        alt="${escapeAttr(L(day.title))}"
        data-lightbox-src="${day.heroPhoto}"
        data-lightbox-caption="${escapeAttr(L(day.heroCaption))}"
        onerror="this.style.display='none'"
      />
      <div class="day-hero-scrim"></div>
      <div class="day-hero-content">
        <div class="day-hero-top">
          <span class="region-chip">${dayChip}</span>
          <span class="region-chip">${L(day.region)}</span>
        </div>
        <h2>${L(day.title)}</h2>
        <p class="day-hero-summary">${L(day.summary)}</p>
        <div class="day-hero-actions">
          ${routeHref ? `<a class="hero-btn" href="${routeHref}" target="_blank" rel="noopener">${T("openDayRoute")}</a>` : ""}
          ${prevDay ? `<button type="button" class="hero-btn secondary" data-jump-day="${prevDay.id}">← ${L(prevDay.shortDate)}</button>` : ""}
          ${nextDay ? `<button type="button" class="hero-btn secondary" data-jump-day="${nextDay.id}">${L(nextDay.shortDate)} →</button>` : ""}
        </div>
      </div>
    </div>

    <div id="weatherSlot"></div>
    ${hotelHtml}
    ${alertHtml}

    <div class="timeline">${stopsHtml}</div>
  `;

  bindDynamicHandlers(container);
  loadWeatherForDay(day.id);
}

// Render Flight Filters & Cards
function renderFlightFilters() {
  const el = document.getElementById("flightFilter");
  const opts = [
    { key: "all", label: T("filterAll") },
    { key: "Raviphol", label: T("filterRaviphol") },
    { key: "Jiayu", label: T("filterJiayu") },
    { key: "Haiyan", label: T("filterHaiyan") }
  ];
  el.innerHTML = opts
    .map(
      (o) => `<button class="filter-pill ${state.flightFilter === o.key ? "active" : ""}" data-person="${o.key}" type="button">${o.label}</button>`
    )
    .join("");

  el.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.flightFilter = btn.dataset.person;
      renderFlightFilters();
      renderFlights();
    });
  });
}

function formatTravelers(list) {
  if (!isZh()) return list.join(", ");
  const map = { Raviphol: "Raviphol", Jiayu: "佳瑜", Haiyan: "海燕" };
  return list.map((p) => map[p] || p).join("、");
}

function renderFlights() {
  const container = document.getElementById("flightsList");
  const filtered =
    state.flightFilter === "all"
      ? FLIGHTS
      : FLIGHTS.filter((f) => f.travelers.includes(state.flightFilter));

  container.innerHTML = filtered
    .map((f) => {
      const checkinHref = isZh() ? (f.checkinUrlZh || f.checkinUrl) : f.checkinUrl;
      return `
      <article class="flight-card">
        <div class="flight-top">
          <span class="flight-num">✈️ ${L(f.flight)}</span>
          <span class="flight-date">${L(f.date)}</span>
        </div>
        <div class="flight-route">${L(f.route)}</div>
        <div class="flight-meta"><strong>${T("travelers")}:</strong> ${formatTravelers(f.travelers)}${L(f.extraRef) ? ` · <strong>${T("ref")}:</strong> ${L(f.extraRef)}` : ""}</div>
        <div class="flight-meta">${L(f.details)}</div>
        <div class="stop-actions">
          ${renderFlightStatusButtons(f.iata, f.icao, f.flight.en)}
          <a class="action-btn primary" href="${checkinHref}" target="_blank" rel="noopener">${T("airlineCheckin")}</a>
          ${f.confirmation ? `<button type="button" class="action-btn" data-copy="${escapeAttr(f.confirmation)}" data-label="PNR">📋 ${f.confirmation}</button>` : ""}
        </div>
      </article>
    `;
    })
    .join("");

  bindDynamicHandlers(container);
}

// Render Tickets, Hotels & Car Tab
function renderWallet() {
  const ticketsEl = document.getElementById("walletTickets");
  ticketsEl.innerHTML = TICKETS.map((t) => {
    const activeTicketUrl = isZh() ? (t.ticketUrlZh || (t.ticketUrl && !t.ticketUrl.includes("mail.google.com") ? t.ticketUrl : "")) : t.ticketUrl;
    const tLabel = L(t.ticketLabel) || (isZh() ? "查看门票" : "Open Tickets");
    return `
      <article class="wallet-card">
        <div>
          <div class="stop-time-row">
            <span class="time-badge">${L(t.when)}</span>
            <span class="status-badge status-paid">${L(t.guests)}</span>
          </div>
          <h4>${L(t.name)}</h4>
          <p class="wallet-meta">📍 ${t.address}</p>
          <p class="wallet-meta">${L(t.notes)}</p>
          ${t.code ? `<div class="stop-ticket-box">
            <div class="ticket-row">
              <span><strong>${T("bookingOrder")}:</strong></span>
              <button type="button" class="code-chip" data-copy="${escapeAttr(t.code)}" data-label="${escapeAttr(T("bookingOrder"))}">${t.code} 📋</button>
            </div>
            ${
              t.pin
                ? `<div class="ticket-row">
                    <span><strong>${T("pinDetail")}:</strong></span>
                    <button type="button" class="code-chip" data-copy="${escapeAttr(t.pin)}" data-label="PIN">${t.pin} 📋</button>
                  </div>`
                : ""
            }
          </div>` : ""}
        </div>
        <div class="stop-actions">
          ${activeTicketUrl ? `<a class="action-btn ticket" href="${activeTicketUrl}" target="_blank" rel="noopener">🎟️ ${tLabel}</a>` : ""}
          ${renderMapButtons(t)}
          ${renderWebsiteButtons(t)}
          ${t.extraUrl ? `<a class="action-btn" href="${t.extraUrl}" target="_blank" rel="noopener">🔗 ${L(t.extraLabel)}</a>` : ""}
          ${t.phone ? `<a class="action-btn" href="tel:${t.phone}">${T("call")}</a>` : ""}
          ${!isZh() && t.gmailUrl ? `<a class="action-btn" href="${t.gmailUrl}" target="_blank" rel="noopener">${T("gmail")}</a>` : ""}
        </div>
      </article>
    `;
  }).join("");

  const hotelsEl = document.getElementById("walletHotels");
  hotelsEl.innerHTML = Object.values(HOTELS)
    .map(
      (h) => `
      <article class="wallet-card">
        <div>
          <div class="stop-time-row">
            <span class="time-badge">${L(h.nights)}</span>
            <span class="cat-badge">${L(h.brand)}</span>
          </div>
          <h4>${L(h.name)}</h4>
          <p class="wallet-meta">📍 ${h.address}</p>
          <p class="wallet-meta">🕒 ${T("checkin")}: ${L(h.checkin)} · ${T("checkout")}: ${L(h.checkout)}</p>
          ${h.confirmation ? `<p class="wallet-meta">🔑 ${h.confirmation}</p>` : ""}
          <p class="wallet-meta">${L(h.notes)}</p>
        </div>
        <div class="stop-actions">
          ${renderMapButtons(h)}
          ${renderWebsiteButtons(h)}
          <a class="action-btn" href="tel:${h.phone.replace(/\s+/g, "")}">📞 ${h.phone}</a>
          ${h.copyCode ? `<button type="button" class="action-btn" data-copy="${escapeAttr(h.copyCode)}" data-label="${escapeAttr(T("confirmation"))}">${T("copyRef")}</button>` : ""}
        </div>
      </article>
    `
    )
    .join("");

  const carEl = document.getElementById("walletCar");
  const pickupHref = isZh() ? amapSearch(CAR_RENTAL.pickupQueryZh) : mapsSearch(CAR_RENTAL.pickupQuery);
  const returnHref = isZh() ? amapSearch(CAR_RENTAL.returnQueryZh) : mapsSearch(CAR_RENTAL.returnQuery);
  const carSite = isZh() ? CAR_RENTAL.websiteUrlZh : CAR_RENTAL.websiteUrl;

  carEl.innerHTML = `
    <article class="wallet-card">
      <div>
        <div class="stop-time-row">
          <span class="time-badge">${isZh() ? "12月23日 – 12月30日" : "Dec 23 – Dec 30"}</span>
          <span class="status-badge status-booked">${CAR_RENTAL.company}</span>
        </div>
        <h4>${L(CAR_RENTAL.car)} · ${L(CAR_RENTAL.price)}</h4>
        <p class="wallet-meta"><strong>${T("driver")}:</strong> ${L(CAR_RENTAL.driver)}${CAR_RENTAL.awd ? ` · ${CAR_RENTAL.awd}` : ""}</p>
        <p class="wallet-meta"><strong>${T("pickup")}:</strong> ${L(CAR_RENTAL.pickup)}</p>
        <p class="wallet-meta"><strong>${T("returnLbl")}:</strong> ${L(CAR_RENTAL.returnInfo)}</p>
        <p class="wallet-meta"><strong>${T("rules")}:</strong> ${L(CAR_RENTAL.rules)}</p>
        <div class="stop-note">⚠️ ${L(CAR_RENTAL.warning)}</div>
      </div>
      <div class="stop-actions">
        ${CAR_RENTAL.confirmation ? `<button type="button" class="action-btn primary" data-copy="${CAR_RENTAL.confirmation}" data-label="Avis">📋 ${CAR_RENTAL.confirmation}</button>` : ""}
        <a class="action-btn maps" href="${pickupHref}" target="_blank" rel="noopener">${T("agpPickup")}</a>
        <a class="action-btn maps" href="${returnHref}" target="_blank" rel="noopener">${T("madReturn")}</a>
        <a class="action-btn website" href="${carSite}" target="_blank" rel="noopener">${T("officialSite")}</a>
      </div>
    </article>
  `;

  bindDynamicHandlers(ticketsEl);
  bindDynamicHandlers(hotelsEl);
  bindDynamicHandlers(carEl);
}

// Render Checklist Tab
function renderChecklist() {
  const container = document.getElementById("checklistItems");
  const doneCount = CHECKLIST.filter((c) => state.checkedTodos.has(c.id)).length;
  const pct = Math.round((doneCount / CHECKLIST.length) * 100);

  document.getElementById("checklistProgress").textContent = T("doneProgress")(doneCount, CHECKLIST.length, pct);
  document.getElementById("checklistBar").style.width = `${pct}%`;
  const badge = document.getElementById("navCheckBadge");
  if (badge) badge.textContent = `${CHECKLIST.length - doneCount}`;

  container.innerHTML = CHECKLIST.map((item) => {
    const checked = state.checkedTodos.has(item.id);
    return `
      <label class="check-card ${checked ? "checked" : ""}">
        <input type="checkbox" data-todo-id="${item.id}" ${checked ? "checked" : ""} />
        <div>
          <div class="check-when">${L(item.when)}</div>
          <div class="check-text">${L(item.text)}</div>
        </div>
      </label>
    `;
  }).join("");

  container.querySelectorAll("input[data-todo-id]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const id = cb.dataset.todoId;
      if (cb.checked) state.checkedTodos.add(id);
      else state.checkedTodos.delete(id);
      saveSet(STORAGE_CHECKLIST, state.checkedTodos);
      renderChecklist();
    });
  });
}

// Event Delegation Helpers
function bindDynamicHandlers(root) {
  root.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      copyText(btn.dataset.copy, btn.dataset.label || "");
    });
  });

  root.querySelectorAll("[data-toggle-stop]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.toggleStop;
      if (state.doneStops.has(id)) {
        state.doneStops.delete(id);
      } else {
        state.doneStops.add(id);
        showToast(T("toastVisited"));
      }
      saveSet(STORAGE_DONE_STOPS, state.doneStops);
      renderDayDetail();
    });
  });

  root.querySelectorAll("[data-jump-day]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedDayId = btn.dataset.jumpDay;
      try { localStorage.setItem(STORAGE_DAY, state.selectedDayId); } catch {}
      renderDayStrip();
      renderDayDetail();
      window.scrollTo(0, 0);
    });
  });

  root.querySelectorAll("[data-lightbox-src]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.dataset.lightboxSrc, el.dataset.lightboxCaption || "");
    });
  });
}

// Lightbox
function openLightbox(src, caption) {
  const lb = document.getElementById("lightbox");
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightboxCaption").textContent = caption;
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
}

function renderAll() {
  renderDayStrip();
  renderDayDetail();
  renderFlightFilters();
  renderFlights();
  renderWallet();
  renderChecklist();
}

// Boot
document.addEventListener("DOMContentLoaded", () => {
  applyChromeLanguage();
  setInterval(updateClocks, 15000);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang !== state.lang) {
        setLanguage(btn.dataset.lang, true);
      }
    });
  });

  document.querySelectorAll(".nav-tab, .mobile-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("btnToday").addEventListener("click", () => {
    const today = getTodaySpainISO();
    const match = DAYS.find((d) => d.id === today);
    state.selectedDayId = match ? match.id : DAYS[0].id;
    switchTab("days");
    renderDayStrip();
    renderDayDetail();
    showToast(match ? T("toastToday")(L(match.shortDate)) : T("toastStarts"));
  });

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  renderAll();
});
