"use strict";

const $ = (id) => document.getElementById(id);

const form = $("musicForm");
const generateButton = $("generate");
const saveButton = $("save");
const loadButton = $("load");
const copyButton = $("copy");
const exportButton = $("export");
const shareButton = $("share");
const results = $("results");
const promptOutput = $("promptOutput");
const toast = $("toast");

const STORAGE_KEY = "ifield-music-lab-project-v1";
const FIELDS = ["title", "genre", "mood", "bpm", "vocal", "language", "instruments", "idea", "lyrics"];

let currentPrompt = "";

// ---------- Telegram Mini App (safe: does nothing in a normal browser) ----------
const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

if (tg) {
  try {
    tg.ready();
    tg.expand();
    if (tg.setHeaderColor) tg.setHeaderColor("#070b16");
    if (tg.setBackgroundColor) tg.setBackgroundColor("#070b16");
  } catch (e) { /* ignore */ }
}

function haptic(type = "light") {
  try {
    if (!tg || !tg.HapticFeedback) return;
    if (type === "success" || type === "error" || type === "warning") {
      tg.HapticFeedback.notificationOccurred(type);
    } else {
      tg.HapticFeedback.impactOccurred(type);
    }
  } catch (e) { /* ignore */ }
  if (!tg && navigator.vibrate) navigator.vibrate(type === "error" ? [20, 40, 20] : 10);
}

// ---------- Helpers ----------
// Raw value: NO fallback, so empty stays empty (fixes the title check)
function getValue(id) {
  const el = $(id);
  return el ? el.value.trim() : "";
}

function showToast(message, kind = "info") {
  if (!toast) return;
  toast.textContent = message;
  toast.dataset.kind = kind;
  toast.hidden = false;
  toast.classList.remove("show");
  void toast.offsetWidth; // restart animation
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => { toast.hidden = true; }, 2600);
}

function collectProject() {
  const project = { updatedAt: new Date().toISOString() };
  FIELDS.forEach((id) => { project[id] = getValue(id); });
  return project;
}

// Fallbacks live ONLY here, at prompt-building time
function buildPrompt(p) {
  const lines = [
    "IFIELD MUSIC LAB — MUSIC DNA",
    "",
    "TRACK: " + p.title,
    "GENRE: " + (p.genre || "Experimental"),
    "MOOD: " + (p.mood || "Atmospheric"),
    "TEMPO: " + (p.bpm || "120") + " BPM",
    "VOCALS: " + (p.vocal || "Male + Female duet"),
    "LANGUAGE: " + (p.language || "Ukrainian"),
    "INSTRUMENTS: " + (p.instruments || "Choose instruments that fit the concept"),
    "",
    "CREATIVE DIRECTION:",
    p.idea || "Create an original and emotionally engaging musical composition.",
    "",
    "PRODUCTION:",
    "Professional studio-quality sound, detailed arrangement, clear vocal presence,",
    "organic dynamics, rich atmosphere, balanced low end, memorable musical identity.",
    "",
    "ORIGINALITY:",
    "Create an original composition. Avoid generic melodies, predictable arrangements",
    "and imitation of specific existing artists or songs."
  ];

  if (p.lyrics) lines.push("", "LYRICS / TEXT:", p.lyrics);

  lines.push(
    "",
    "CREATOR FIRST:",
    "Respect the creator's original contribution and the applicable model/provider terms.",
    "",
    "Created with iField Music Lab — Your Music. Your Universe."
  );
  return lines.join("\n");
}

function safeFileName(title) {
  return title.replace(/[^\p{L}\p{N}\-_ ]/gu, "").trim().replace(/\s+/g, "-") || "ifield-track";
}

function validateTitle() {
  const title = $("title");
  const ok = title && title.value.trim().length > 0;
  if (title) {
    title.classList.toggle("invalid", !ok);
    title.setAttribute("aria-invalid", String(!ok));
  }
  return ok;
}

// ---------- Actions ----------
if (generateButton) {
  generateButton.addEventListener("click", () => {
    if (!validateTitle()) {
      haptic("error");
      showToast("Спочатку додай назву треку.", "error");
      $("title").focus();
      return;
    }
    currentPrompt = buildPrompt(collectProject());
    promptOutput.textContent = currentPrompt;
    results.hidden = false;
    results.scrollIntoView({ behavior: "smooth", block: "start" });
    haptic("success");
    showToast("Music DNA створено.", "success");
  });
}

$("title")?.addEventListener("input", () => {
  if ($("title").classList.contains("invalid")) validateTitle();
});

if (saveButton) {
  saveButton.addEventListener("click", () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(collectProject()));
      haptic("success");
      showToast("Проєкт збережено на цьому пристрої.", "success");
    } catch (e) {
      haptic("error");
      showToast("Не вдалося зберегти. Перевір налаштування браузера.", "error");
    }
  });
}

if (loadButton) {
  loadButton.addEventListener("click", () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        showToast("Збереженого проєкту немає.");
        return;
      }
      const project = JSON.parse(saved);
      FIELDS.forEach((id) => {
        const field = $(id);
        const value = project[id];
        if (!field || typeof value !== "string") return;
        // For <select>: only restore values that exist as options
        if (field.tagName === "SELECT") {
          const exists = Array.from(field.options).some((o) => o.value === value);
          if (!exists) return;
        }
        field.value = value;
      });
      validateTitle();
      haptic("light");
      showToast("Проєкт завантажено.", "success");
    } catch (e) {
      showToast("Не вдалося завантажити проєкт.", "error");
    }
  });
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    const t = document.createElement("textarea");
    t.value = text;
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand("copy");
    t.remove();
    return ok;
  }
}

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    if (!currentPrompt) return showToast("Спочатку створи Music DNA.");
    const ok = await copyText(currentPrompt);
    haptic(ok ? "success" : "error");
    showToast(ok ? "Промпт скопійовано." : "Не вдалося скопіювати.", ok ? "success" : "error");
  });
}

// Native share sheet (mobile); button is shown only if supported
if (shareButton) {
  if (navigator.share) shareButton.hidden = false;
  shareButton.addEventListener("click", async () => {
    if (!currentPrompt) return showToast("Спочатку створи Music DNA.");
    try {
      await navigator.share({ title: getValue("title") || "iField Music DNA", text: currentPrompt });
      haptic("light");
    } catch (e) { /* user cancelled */ }
  });
}

if (exportButton) {
  exportButton.addEventListener("click", () => {
    if (!currentPrompt) return showToast("Спочатку створи Music DNA.");
    const blob = new Blob([currentPrompt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = safeFileName(getValue("title")) + "-ifield-music-passport.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    haptic("success");
    showToast("Паспорт треку експортовано.", "success");
  });
}

if (form) {
  form.addEventListener("reset", () => {
    setTimeout(() => {
      currentPrompt = "";
      results.hidden = true;
      $("title")?.classList.remove("invalid");
      showToast("Форму очищено.");
    }, 0);
  });
}
