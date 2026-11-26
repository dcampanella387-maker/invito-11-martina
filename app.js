/**
 * INVITO 11° COMPLEANNO — LAYOUT "FINALMENTE 11!" CON STITCH & STRANGER THINGS
 * Tutto modificabile direttamente cliccando sui testi o dal pulsante matita.
 */

const DEFAULT_POSTER_CONFIG = {
  name: "Martina!",
  dayName: "VEN",
  dayNum: "4",
  month: "DIC",
  time: "ore: 19.00",
  placeName: "Pizzeria da Mario",
  street: "via Calò 78",
  city: "Grottaglie"
};

let posterConfig = { ...DEFAULT_POSTER_CONFIG };

function loadPosterConfig() {
  try {
    localStorage.removeItem("invito_11_poster_config");
    const saved = localStorage.getItem("invito_11_martina_config");
    if (saved) {
      posterConfig = { ...DEFAULT_POSTER_CONFIG, ...JSON.parse(saved) };
    }
  } catch (e) {
    posterConfig = { ...DEFAULT_POSTER_CONFIG };
  }
}

function savePosterConfig(updated) {
  posterConfig = { ...posterConfig, ...updated };
  try {
    localStorage.setItem("invito_11_martina_config", JSON.stringify(posterConfig));
  } catch (e) { }
  renderPosterTexts();
}

function renderPosterTexts() {
  const fields = {
    dynName: posterConfig.name,
    dynDayName: posterConfig.dayName,
    dynDayNum: posterConfig.dayNum,
    dynMonth: posterConfig.month,
    dynTime: posterConfig.time,
    dynPlaceName: posterConfig.placeName,
    dynStreet: posterConfig.street,
    dynCity: posterConfig.city,
    dynConfirmPhone: posterConfig.confirmPhone
  };

  Object.keys(fields).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = fields[id];
  });
}

function initDirectInlineEditing() {
  const mapIdsToKeys = {
    dynName: "name",
    dynDayName: "dayName",
    dynDayNum: "dayNum",
    dynMonth: "month",
    dynTime: "time",
    dynPlaceName: "placeName",
    dynStreet: "street",
    dynCity: "city",
    dynConfirmPhone: "confirmPhone"
  };

  Object.keys(mapIdsToKeys).forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("blur", () => {
      const key = mapIdsToKeys[id];
      posterConfig[key] = el.textContent.trim();
      try {
        localStorage.setItem("invito_11_poster_config", JSON.stringify(posterConfig));
      } catch (e) { }
    });
  });
}

function initModal() {
  const btn = document.getElementById("settingsBtn");
  const modal = document.getElementById("customModal");
  const closeBtn = document.getElementById("closeModalBtn");
  const form = document.getElementById("customizerForm");
  const hideBtn = document.getElementById("hideBtnForScreen");

  if (!btn || !modal || !form) return;

  btn.addEventListener("click", () => {
    document.getElementById("inpName").value = posterConfig.name || "";
    document.getElementById("inpDayName").value = posterConfig.dayName || "";
    document.getElementById("inpDayNum").value = posterConfig.dayNum || "";
    document.getElementById("inpMonth").value = posterConfig.month || "";
    document.getElementById("inpTime").value = posterConfig.time || "";
    document.getElementById("inpPlaceName").value = posterConfig.placeName || "";
    document.getElementById("inpStreet").value = posterConfig.street || "";
    document.getElementById("inpCity").value = posterConfig.city || "";
    document.getElementById("inpConfirmPhone").value = posterConfig.confirmPhone || "";
    modal.classList.add("open");
  });

  closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    savePosterConfig({
      name: document.getElementById("inpName").value.trim() || DEFAULT_POSTER_CONFIG.name,
      dayName: document.getElementById("inpDayName").value.trim() || DEFAULT_POSTER_CONFIG.dayName,
      dayNum: document.getElementById("inpDayNum").value.trim() || DEFAULT_POSTER_CONFIG.dayNum,
      month: document.getElementById("inpMonth").value.trim() || DEFAULT_POSTER_CONFIG.month,
      time: document.getElementById("inpTime").value.trim() || DEFAULT_POSTER_CONFIG.time,
      placeName: document.getElementById("inpPlaceName").value.trim() || DEFAULT_POSTER_CONFIG.placeName,
      street: document.getElementById("inpStreet").value.trim() || DEFAULT_POSTER_CONFIG.street,
      city: document.getElementById("inpCity").value.trim() || DEFAULT_POSTER_CONFIG.city,
      confirmPhone: document.getElementById("inpConfirmPhone").value.trim() || DEFAULT_POSTER_CONFIG.confirmPhone
    });
    modal.classList.remove("open");
  });

  if (hideBtn) {
    hideBtn.addEventListener("click", () => {
      modal.classList.remove("open");
      btn.classList.add("hidden-for-screen");
    });
  }

  // Doppio tap sullo sfondo per far riapparire il tasto modifica se nascosto
  document.addEventListener("dblclick", () => {
    btn.classList.remove("hidden-for-screen");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadPosterConfig();
  renderPosterTexts();
  initDirectInlineEditing();
  initModal();
});
