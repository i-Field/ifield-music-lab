"use strict";

// Bot: @ifield_music_lbot
const CONFIG = {
  API: "https://ifield-music-lab.qx420.workers.dev",
  BOT_URL: "https://t.me/ifield_music_lbot"
};

const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "ifield-music-lab-project-v1";
const LANG_KEY = "ifield-lang";
const FIELDS = ["title", "genre", "mood", "bpm", "vocal", "language", "instruments", "idea", "lyrics"];
const LANGS = ["uk", "en", "ru"];

const I18N = {
  uk: {
    hero_eyebrow: "НЕЗАЛЕЖНА ТВОРЧА ТЕХНОЛОГІЯ", hero_desc: "Перетворюй ідеї на музику. Створюй власне звучання. Відкривай нові музичні світи.", open_studio: "Відкрити студію →",
    st_eyebrow: "СТВОРИ ЩОСЬ СПРАВЖНЄ", st_title: "Музична майстерня", st_sub: "Створи концепцію свого наступного треку.",
    f_title: "Назва треку", f_genre: "Жанр", f_mood: "Настрій", f_bpm: "Темп · BPM", f_vocal: "Вокал", f_lang: "Мова", f_instr: "Інструменти та звучання", f_idea: "Ідея та сюжет", f_lyrics: "Текст пісні (необов'язково)",
    ph_title: "Між нами небо", ph_instr: "Бандура, трембіта, синтезатори...", ph_idea: "Про що твоя музика? Яку історію вона розповість?", ph_lyrics: "Встав власний текст...",
    b_dna: "Створити Music DNA", b_save: "Зберегти", b_load: "Завантажити", b_reset: "Очистити",
    r_eyebrow: "ТВІЙ ТВОРЧИЙ ПЛАН", r_title: "Твій Music DNA", b_copy: "Копіювати промпт", b_share: "Поділитися", b_export: "Експорт паспорта TXT", b_ai: "Покращити з AI",
    ai_h: "Пропозиція AI", ai_idea: "Ідея", ai_instr: "Інструменти", ai_tags: "Теги стилю", b_apply: "Застосувати та оновити DNA",
    pl_h: "Згенерований трек", b_dl_audio: "Завантажити аудіо",
    buy_eyebrow: "КРЕДИТИ", buy_title: "AI-кредити", buy_sub: "1 покращення = 1 кредит. Нові користувачі отримують 3 безкоштовні. Оплата в Telegram Stars.",
    hint_tg: "AI-покращення та кредити доступні в Telegram. Відкрий студію через бота.", b_open_tg: "Відкрити в Telegram", pack: "{c} кредитів", credits: "{n} кр.",
    w_eyebrow: "ДОСЛІДЖУЙ СВОЄ ЗВУЧАННЯ", w_title: "Музичні світи iField",
    n_strong: "CREATOR FIRST.", n_text: "Твоя музика — твоя творчість. iField Music Lab надає інструменти, але не привласнює авторство. Комерційні права залежать від законодавства та ліцензії обраної AI-моделі.", n_muted: "Генерація аудіо буде додана на наступному етапі. Зараз студія створює музичні концепції та промпти.",
    legal: "Умови та конфіденційність: команди /terms і /privacy у боті",
    m_title: "Спочатку додай назву треку.", m_dna: "Music DNA створено.", m_saved: "Проєкт збережено на цьому пристрої.", m_save_err: "Не вдалося зберегти.", m_none: "Збереженого проєкту немає.", m_loaded: "Проєкт завантажено.", m_load_err: "Не вдалося завантажити проєкт.",
    m_dna_first: "Спочатку створи Music DNA.", m_copied: "Промпт скопійовано.", m_copy_err: "Не вдалося скопіювати.", m_exported: "Паспорт треку експортовано.", m_cleared: "Форму очищено.",
    m_need_tg: "AI працює в Telegram. Відкрий студію через бота.", m_working: "AI працює…", m_done: "Готово! Перевір пропозицію AI.", m_nocred: "Кредити закінчились. Обери пакет нижче.", m_limit: "Забагато запитів. Спробуй за хвилину.", m_busy: "AI зараз зайнятий. Кредит не списано, спробуй пізніше.", m_err: "Щось пішло не так. Кредит не списано.", m_paid: "Оплата пройшла. Дякуємо!", m_cancel: "Оплату скасовано.", m_applied: "Застосовано.",
    m_blocked: "Запит порушує правила контенту або імітує реального виконавця. Кредит не списано.",
    b_music: "Створити пісню", music_note: "Пісня коштує {n} кредитів. Готовий трек прийде в чат з ботом і з'явиться тут. Створення може зайняти до 2 хвилин, не закривай застосунок.", m_music_work: "Створюю пісню… це може зайняти до 2 хвилин.", m_music_done: "Готово! Трек доступний у плеєрі та в чаті з ботом.", m_music_err: "Не вдалося створити пісню. Кредити повернуто."
  },
  en: {
    hero_eyebrow: "INDEPENDENT CREATIVE TECHNOLOGY", hero_desc: "Turn ideas into music. Shape your own sound. Discover new musical worlds.", open_studio: "Open studio →",
    st_eyebrow: "CREATE SOMETHING ORIGINAL", st_title: "Music workshop", st_sub: "Build the concept of your next track.",
    f_title: "Track title", f_genre: "Genre", f_mood: "Mood", f_bpm: "Tempo · BPM", f_vocal: "Vocals", f_lang: "Language", f_instr: "Instruments & sound", f_idea: "Idea & story", f_lyrics: "Lyrics (optional)",
    ph_title: "Sky Between Us", ph_instr: "Bandura, trembita, synthesizers...", ph_idea: "What is your music about? What story will it tell?", ph_lyrics: "Paste your own lyrics...",
    b_dna: "Create Music DNA", b_save: "Save", b_load: "Load", b_reset: "Clear",
    r_eyebrow: "YOUR CREATIVE BLUEPRINT", r_title: "Your Music DNA", b_copy: "Copy prompt", b_share: "Share", b_export: "Export passport TXT", b_ai: "Improve with AI",
    ai_h: "AI suggestion", ai_idea: "Idea", ai_instr: "Instruments", ai_tags: "Style tags", b_apply: "Apply and refresh DNA",
    pl_h: "Generated track", b_dl_audio: "Download audio",
    buy_eyebrow: "CREDITS", buy_title: "AI credits", buy_sub: "1 enhancement = 1 credit. New users get 3 free. Paid with Telegram Stars.",
    hint_tg: "AI enhancement and credits are available in Telegram. Open the studio via the bot.", b_open_tg: "Open in Telegram", pack: "{c} credits", credits: "{n} cr.",
    w_eyebrow: "EXPLORE YOUR SOUND", w_title: "iField music worlds",
    n_strong: "CREATOR FIRST.", n_text: "Your music is your creation. iField Music Lab provides tools but does not claim authorship. Commercial rights depend on the law and on the licence of the AI model you choose.", n_muted: "Audio generation comes in a later stage. For now the studio creates music concepts and prompts.",
    legal: "Terms and privacy: /terms and /privacy commands in the bot",
    m_title: "Add a track title first.", m_dna: "Music DNA created.", m_saved: "Project saved on this device.", m_save_err: "Could not save.", m_none: "No saved project found.", m_loaded: "Project loaded.", m_load_err: "Could not load the project.",
    m_dna_first: "Create Music DNA first.", m_copied: "Prompt copied.", m_copy_err: "Copy failed.", m_exported: "Music passport exported.", m_cleared: "Form cleared.",
    m_need_tg: "AI works inside Telegram. Open the studio via the bot.", m_working: "AI is working…", m_done: "Done! Check the AI suggestion.", m_nocred: "Out of credits. Choose a pack below.", m_limit: "Too many requests. Try again in a minute.", m_busy: "AI is busy right now. No credit was charged, try later.", m_err: "Something went wrong. No credit was charged.", m_paid: "Payment received. Thank you!", m_cancel: "Payment cancelled.", m_applied: "Applied.",
    m_blocked: "Request violates content rules or imitates a real artist. No credit was charged.",
    b_music: "Create a song", music_note: "A song costs {n} credits. The finished track arrives in your bot chat and plays here. It can take up to 2 minutes, keep the app open.", m_music_work: "Creating your song… this can take up to 2 minutes.", m_music_done: "Done! Your track is ready below and in the bot chat.", m_music_err: "Could not create the song. Credits were returned."
  },
  ru: {
    hero_eyebrow: "НЕЗАВИСИМАЯ ТВОРЧЕСКАЯ ТЕХНОЛОГИЯ", hero_desc: "Превращай идеи в музыку. Создавай собственное звучание. Открывай новые музыкальные миры.", open_studio: "Открыть студию →",
    st_eyebrow: "СОЗДАЙ ЧТО-ТО НАСТОЯЩЕЕ", st_title: "Музыкальная мастерская", st_sub: "Создай концепцию своего следующего трека.",
    f_title: "Название трека", f_genre: "Жанр", f_mood: "Настроение", f_bpm: "Темп · BPM", f_vocal: "Вокал", f_lang: "Язык", f_instr: "Инструменты и звучание", f_idea: "Идея и сюжет", f_lyrics: "Текст песни (необязательно)",
    ph_title: "Между нами небо", ph_instr: "Бандура, трембита, синтезаторы...", ph_idea: "О чём твоя музыка? Какую историю она расскажет?", ph_lyrics: "Вставь собственный текст...",
    b_dna: "Создать Music DNA", b_save: "Сохранить", b_load: "Загрузить", b_reset: "Очистить",
    r_eyebrow: "ТВОЙ ТВОРЧЕСКИЙ ПЛАН", r_title: "Твой Music DNA", b_copy: "Копировать промпт", b_share: "Поделиться", b_export: "Экспорт паспорта TXT", b_ai: "Улучшить с AI",
    ai_h: "Предложение AI", ai_idea: "Идея", ai_instr: "Инструменты", ai_tags: "Теги стиля", b_apply: "Применить и обновить DNA",
    pl_h: "Сгенерированный трек", b_dl_audio: "Скачать аудио",
    buy_eyebrow: "КРЕДИТЫ", buy_title: "AI-кредиты", buy_sub: "1 улучшение = 1 кредит. Новые пользователи получают 3 бесплатных. Оплата в Telegram Stars.",
    hint_tg: "AI-улучшение и кредиты доступны в Telegram. Открой студию через бота.", b_open_tg: "Открыть в Telegram", pack: "{c} кредитов", credits: "{n} кр.",
    w_eyebrow: "ИССЛЕДУЙ СВОЁ ЗВУЧАНИЕ", w_title: "Музыкальные миры iField",
    n_strong: "CREATOR FIRST.", n_text: "Твоя музыка — твоё творчество. iField Music Lab предоставляет инструменты, но не присваивает авторство. Коммерческие права зависят от законодательства и лицензии выбранной AI-модели.", n_muted: "Генерация аудио появится на следующем этапе. Сейчас студия создаёт музыкальные концепции и промпты.",
    legal: "Условия и конфиденциальность: команды /terms и /privacy в боте",
    m_title: "Сначала добавь название трека.", m_dna: "Music DNA создан.", m_saved: "Проект сохранён на этом устройстве.", m_save_err: "Не удалось сохранить.", m_none: "Сохранённого проекта нет.", m_loaded: "Проект загружен.", m_load_err: "Не удалось загрузить проект.",
    m_dna_first: "Сначала создай Music DNA.", m_copied: "Промпт скопирован.", m_copy_err: "Не удалось скопировать.", m_exported: "Паспорт трека экспортирован.", m_cleared: "Форма очищена.",
    m_need_tg: "AI работает в Telegram. Открой студию через бота.", m_working: "AI работает…", m_done: "Готово! Проверь предложение AI.", m_nocred: "Кредиты закончились. Выбери пакет ниже.", m_limit: "Слишком много запросов. Попробуй через минуту.", m_busy: "AI сейчас занят. Кредит не списан, попробуй позже.", m_err: "Что-то пошло не так. Кредит не списан.", m_paid: "Оплата прошла. Спасибо!", m_cancel: "Оплата отменена.", m_applied: "Применено.",
    m_blocked: "Запрос нарушает правила контента или имитирует реального исполнителя. Кредит не списан.",
    b_music: "Создать песню", music_note: "Песня стоит {n} кредитов. Готовый трек придёт в чат с ботом и откроется здесь. Создание может занять до 2 минут, не закрывай приложение.", m_music_work: "Создаю песню… это может занять до 2 минут.", m_music_done: "Готово! Трек доступен в плеере и в чате с ботом.", m_music_err: "Не удалось создать песню. Кредиты возвращены."
  }
};

// ---------- Telegram ----------
const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
const authed = !!(tg && tg.initData);

if (tg) {
  try {
    tg.ready(); tg.expand();
    const isLight = tg.colorScheme === "light" || (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches);
    const bgHex = isLight ? "#f5f6fa" : "#070b16";
    if (tg.setHeaderColor) tg.setHeaderColor(bgHex);
    if (tg.setBackgroundColor) tg.setBackgroundColor(bgHex);
  } catch (e) { /* ignore */ }
}

function haptic(type = "light") {
  try {
    if (tg && tg.HapticFeedback) {
      if (["success", "error", "warning"].includes(type)) tg.HapticFeedback.notificationOccurred(type);
      else tg.HapticFeedback.impactOccurred(type);
    } else if (navigator.vibrate) navigator.vibrate(type === "error" ? [20, 40, 20] : 10);
  } catch (e) { /* ignore */ }
}

// ---------- Language ----------
const norm = (c) => {
  c = String(c || "").toLowerCase();
  return c.startsWith("uk") ? "uk" : c.startsWith("ru") || c.startsWith("be") ? "ru" : c.startsWith("en") ? "en" : null;
};

function pickLang() {
  let saved = null;
  try { saved = localStorage.getItem(LANG_KEY); } catch (e) { /* ignore */ }
  if (LANGS.includes(saved)) return saved;
  const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
  return norm(u && u.language_code) || norm(navigator.language) || "en";
}

let lang = pickLang();

function t(key, vars) {
  let s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll("{" + k + "}", String(v));
  return s;
}

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-ph]").forEach((el) => { el.placeholder = t(el.dataset.ph); });
  $("langSwitch").value = lang;
  renderCredits();
  renderPacks();
  renderMusic();
}

$("langSwitch").addEventListener("change", (e) => {
  lang = LANGS.includes(e.target.value) ? e.target.value : "en";
  try { localStorage.setItem(LANG_KEY, lang); } catch (err) { /* ignore */ }
  applyLang();
  haptic("light");
});

// ---------- UI helpers ----------
const toast = $("toast");
function showToast(message, kind = "info") {
  toast.textContent = message;
  toast.dataset.kind = kind;
  toast.hidden = false;
  toast.classList.remove("show");
  void toast.offsetWidth;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => { toast.hidden = true; }, 3500);
}

const getValue = (id) => { const el = $(id); return el ? el.value.trim() : ""; };

function collectProject() {
  const p = {};
  FIELDS.forEach((id) => { p[id] = getValue(id); });
  return p;
}

function validateTitle() {
  const el = $("title");
  const ok = el.value.trim().length > 0;
  el.classList.toggle("invalid", !ok);
  el.setAttribute("aria-invalid", String(!ok));
  return ok;
}

function buildPrompt(p) {
  const lines = [
    "IFIELD MUSIC LAB — MUSIC DNA", "",
    "TRACK: " + p.title,
    "GENRE: " + (p.genre || "Experimental"),
    "MOOD: " + (p.mood || "Atmospheric"),
    "TEMPO: " + (p.bpm || "120") + " BPM",
    "VOCALS: " + (p.vocal || "Male + Female duet"),
    "LANGUAGE: " + (p.language || "Ukrainian"),
    "INSTRUMENTS: " + (p.instruments || "Choose instruments that fit the concept"), "",
    "CREATIVE DIRECTION:",
    p.idea || "Create an original and emotionally engaging musical composition.", "",
    "PRODUCTION:",
    "Professional studio-quality sound, detailed arrangement, clear vocal presence,",
    "organic dynamics, rich atmosphere, balanced low end, memorable musical identity.", "",
    "ORIGINALITY:",
    "Create an original composition. Avoid generic melodies, predictable arrangements",
    "and imitation of specific existing artists or songs."
  ];
  if (p.lyrics) lines.push("", "LYRICS / TEXT:", p.lyrics);
  lines.push("", "CREATOR FIRST:", "Respect the creator's original contribution and the applicable model/provider terms.", "", "Created with iField Music Lab — Your Music. Your Universe.");
  return lines.join("\n");
}

let currentPrompt = "";
let lastAudioUrl = "";

function makeDna() {
  currentPrompt = buildPrompt(collectProject());
  $("promptOutput").textContent = currentPrompt;
  $("results").hidden = false;
}

function showAudioPlayer(base64, mime, title) {
  try {
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const blob = new Blob([bytes], { type: mime || "audio/mpeg" });
    if (lastAudioUrl) URL.revokeObjectURL(lastAudioUrl);
    lastAudioUrl = URL.createObjectURL(blob);
    const player = $("audioPlayer");
    player.src = lastAudioUrl;
    const dl = $("downloadAudio");
    const ext = String(mime || "").includes("wav") ? "wav" : "mp3";
    const safeName = (title || "ifield-track").replace(/[^\p{L}\p{N}\-_ ]/gu, "").trim().replace(/\s+/g, "-") || "ifield-track";
    dl.href = lastAudioUrl;
    dl.download = `${safeName}.${ext}`;
    $("playerBox").hidden = false;
  } catch (e) { /* track still sent to bot chat */ }
}

// ---------- API ----------
async function api(path, body) {
  try {
    const res = await fetch(CONFIG.API + path, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "tma " + tg.initData },
      body: JSON.stringify(body || {})
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  } catch (e) {
    return { ok: false, status: 0, data: {} };
  }
}

const state = { credits: null, packs: null, ai: null, musicEnabled: false, musicCost: 5 };

function renderCredits() {
  const chip = $("creditsChip");
  if (!authed || state.credits === null) { chip.hidden = true; return; }
  chip.textContent = "✦ " + t("credits", { n: state.credits });
  chip.hidden = false;
}

function renderMusic() {
  const on = authed && state.musicEnabled;
  $("music").hidden = !on;
  $("musicNote").hidden = !on;
  $("audioStageNote").hidden = on;
  if (on) $("musicNote").textContent = t("music_note", { n: state.musicCost });
}

function renderPacks() {
  const box = $("packs");
  const hint = $("tgHint");
  if (authed && state.packs) {
    box.replaceChildren();
    Object.entries(state.packs).forEach(([id, p]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "button";
      b.dataset.pack = id;
      const main = document.createElement("span");
      main.textContent = t("pack", { c: p.credits });
      const sub = document.createElement("small");
      sub.textContent = p.stars + " ⭐";
      b.append(main, sub);
      box.append(b);
    });
    box.hidden = false;
    hint.hidden = true;
  } else {
    box.hidden = true;
    hint.hidden = authed;
    $("tgLink").href = CONFIG.BOT_URL;
  }
}

async function refreshMe() {
  if (!authed) return;
  const r = await api("/api/me");
  if (r.ok) {
    state.credits = r.data.credits;
    state.packs = r.data.packs;
    state.musicEnabled = !!r.data.musicEnabled;
    state.musicCost = r.data.musicCost || 5;
    renderCredits();
    renderPacks();
    renderMusic();
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

$("packs").addEventListener("click", async (e) => {
  const btn = e.target.closest("button[data-pack]");
  if (!btn || !authed) return;
  haptic("light");
  const r = await api("/api/invoice", { pack: btn.dataset.pack });
  if (!r.ok || !r.data.link) return showToast(t("m_err"), "error");
  tg.openInvoice(r.data.link, async (status) => {
    if (status === "paid") {
      const before = state.credits;
      for (let i = 0; i < 6; i++) {
        await sleep(1500);
        await refreshMe();
        if (state.credits > before) break;
      }
      haptic("success");
      showToast(t("m_paid"), "success");
    } else if (status === "cancelled") {
      showToast(t("m_cancel"));
    }
  });
});

function setBusy(busy) {
  $("enhance").disabled = busy;
  $("music").disabled = busy;
}

// ---------- AI enhance ----------
$("enhance").addEventListener("click", async () => {
  if (!authed) {
    showToast(t("m_need_tg"));
    $("buy").scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (!validateTitle()) { haptic("error"); return showToast(t("m_title"), "error"); }

  setBusy(true);
  showToast(t("m_working"));
  const r = await api("/api/enhance", { project: collectProject() });
  setBusy(false);

  if (r.ok && r.data && !r.data.error) {
    state.ai = r.data;
    state.credits = r.data.credits;
    renderCredits();
    $("aiIdea").textContent = r.data.enhancedIdea || "";
    $("aiInstr").textContent = r.data.instruments || "";
    $("aiTags").textContent = (r.data.styleTags || []).join(", ");
    $("aiBox").hidden = false;
    haptic("success");
    return showToast(t("m_done"), "success");
  }
  haptic("error");
  const err = r.data && r.data.error;
  if (err === "content_blocked") showToast(t("m_blocked"), "error");
  else if (err === "no_credits") { showToast(t("m_nocred"), "error"); $("buy").scrollIntoView({ behavior: "smooth" }); }
  else if (err === "rate_limited") showToast(t("m_limit"), "error");
  else if (err === "ai_busy") showToast(t("m_busy"), "error");
  else if (err === "unauthorized") showToast(t("m_need_tg"), "error");
  else showToast(t("m_err"), "error");
});

$("music").addEventListener("click", async () => {
  if (!authed) { showToast(t("m_need_tg")); return; }
  if (!validateTitle()) { haptic("error"); return showToast(t("m_title"), "error"); }
  setBusy(true);
  showToast(t("m_music_work"));
  const project = collectProject();
  const r = await api("/api/music", { project });
  setBusy(false);

  if (r.ok && r.data && r.data.ok) {
    state.credits = r.data.credits;
    renderCredits();
    if (r.data.audioBase64) showAudioPlayer(r.data.audioBase64, r.data.audioMime, project.title);
    haptic("success");
    return showToast(t("m_music_done"), "success");
  }
  haptic("error");
  const err = r.data && r.data.error;
  if (err === "content_blocked") showToast(t("m_blocked"), "error");
  else if (err === "no_credits") { showToast(t("m_nocred"), "error"); $("buy").scrollIntoView({ behavior: "smooth" }); }
  else if (err === "rate_limited") showToast(t("m_limit"), "error");
  else if (err === "ai_busy") showToast(t("m_busy"), "error");
  else showToast(t("m_music_err"), "error");
});

$("apply").addEventListener("click", () => {
  if (!state.ai) return;
  if (state.ai.enhancedIdea) {
    const tags = (state.ai.styleTags || []).join(", ");
    $("idea").value = state.ai.enhancedIdea + (tags ? "\n\nStyle: " + tags : "");
  }
  if (state.ai.instruments) $("instruments").value = state.ai.instruments;
  makeDna();
  haptic("success");
  showToast(t("m_applied"), "success");
});

// ---------- Form actions ----------
$("musicForm").addEventListener("submit", (e) => e.preventDefault());
$("title").addEventListener("input", () => { if ($("title").classList.contains("invalid")) validateTitle(); });

$("generate").addEventListener("click", () => {
  if (!validateTitle()) { haptic("error"); showToast(t("m_title"), "error"); $("title").focus(); return; }
  makeDna();
  $("results").scrollIntoView({ behavior: "smooth", block: "start" });
  haptic("success");
  showToast(t("m_dna"), "success");
});

$("save").addEventListener("click", () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(collectProject()));
    haptic("success");
    showToast(t("m_saved"), "success");
  } catch (e) { haptic("error"); showToast(t("m_save_err"), "error"); }
});

$("load").addEventListener("click", () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return showToast(t("m_none"));
    const project = JSON.parse(saved);
    FIELDS.forEach((id) => {
      const field = $(id);
      const value = project[id];
      if (!field || typeof value !== "string") return;
      if (field.tagName === "SELECT" && !Array.from(field.options).some((o) => o.value === value)) return;
      field.value = value;
    });
    validateTitle();
    haptic("light");
    showToast(t("m_loaded"), "success");
  } catch (e) { showToast(t("m_load_err"), "error"); }
});

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

$("copy").addEventListener("click", async () => {
  if (!currentPrompt) return showToast(t("m_dna_first"));
  const ok = await copyText(currentPrompt);
  haptic(ok ? "success" : "error");
  showToast(ok ? t("m_copied") : t("m_copy_err"), ok ? "success" : "error");
});

if (navigator.share) $("share").hidden = false;
$("share").addEventListener("click", async () => {
  if (!currentPrompt) return showToast(t("m_dna_first"));
  try { await navigator.share({ title: getValue("title") || "iField Music DNA", text: currentPrompt }); haptic("light"); }
  catch (e) { /* cancelled */ }
});

$("export").addEventListener("click", () => {
  if (!currentPrompt) return showToast(t("m_dna_first"));
  const blob = new Blob([currentPrompt], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const name = getValue("title").replace(/[^\p{L}\p{N}\-_ ]/gu, "").trim().replace(/\s+/g, "-") || "ifield-track";
  a.href = url;
  a.download = name + "-ifield-music-passport.txt";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  haptic("success");
  showToast(t("m_exported"), "success");
});

$("musicForm").addEventListener("reset", () => {
  setTimeout(() => {
    currentPrompt = "";
    state.ai = null;
    $("audioPlayer").pause();
    $("playerBox").hidden = true;
    $("results").hidden = true;
    $("aiBox").hidden = true;
    $("title").classList.remove("invalid");
    showToast(t("m_cleared"));
  }, 0);
});

// ---------- Init ----------
applyLang();
refreshMe();
