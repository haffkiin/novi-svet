/* НОВИ СВЕТ — interactions + data */
document.documentElement.classList.add("js");

const commands = [
  { cmd: "/religion", args: "[status|items|priest|redeem]", cat: "faith", desc: "Меню веры, статус пути, предметы, поиск священника и искупление." },
  { cmd: "/meditate", args: "", cat: "faith", desc: "Медитация буддийского пути: 8 секунд неподвижности, +5 Кармы и Регенерация." },
  { cmd: "/namaz", args: "", cat: "faith", desc: "Совершить Намаз. Во время Азана — обязательный ответ в течение 90 секунд." },
  { cmd: "/dua", args: "", cat: "faith", desc: "Бисмиллях и благословение; также прогоняет Шёпот Джинна в темноте." },
  { cmd: "/quran", args: "[menu]", cat: "faith", desc: "Получить Коран и открыть меню сур." },
  { cmd: "/arabic", args: "", cat: "faith", desc: "Получить книгу для быстрого чтения на арабском." },
  { cmd: "/tawba", args: "", cat: "faith", desc: "Покаяние при низком Имане. При Имане ≤ −20 — только в Мечети или на Саджаде." },
  { cmd: "/prayer", args: "[status|penance|bless <ник>]", cat: "faith", desc: "Молитва, епитимья и благословение православного пути." },
  { cmd: "/halal", args: "[top|banish|bless <ник>]", cat: "faith", desc: "Иман, топ мусульман, изгнание тьмы и благословение." },
  { cmd: "/shaitan", args: "[shrine|pact|shop|summon|curse <ник>]", cat: "faith", desc: "Тёмная ветка Посланника Шайтана: святилище, ритуал, лавка, призыв, проклятие." },
  { cmd: "/zakat", args: "<ник>", cat: "faith", desc: "Подать Закят — изумруд из руки другому игроку." },
  { cmd: "/pillars", args: "", cat: "faith", desc: "Пять Столпов Ислама." },
  { cmd: "/saints", args: "", cat: "faith", desc: "Меню праведников и святых мусульманских стран." },
  { cmd: "/islam", args: "", cat: "faith", desc: "Мусульманская атрибутика и цены у Колбиджона." },
  { cmd: "/war", args: "", cat: "faith", desc: "Баланс сил Света и Тьмы на сервере." },
  { cmd: "/sultan", args: "info|create|advisor|setbarn|settreasury|rank|hire|religion|claim", cat: "sultanate", desc: "Управление Султанатом: основание, склады, роли, найм, вера города, захват." },
  { cmd: "/sultan create", args: "<название>", cat: "sultanate", desc: "Основать город. Минимум 260 блоков до чужого центра; бесплатно." },
  { cmd: "/sultan setbarn", args: "", cat: "sultanate", desc: "Назначить сундук Амбаром. Смотреть на сундук в 6 блоках." },
  { cmd: "/sultan settreasury", args: "", cat: "sultanate", desc: "Назначить сундук Казной. Только султан, визирь или ага." },
  { cmd: "/sultan hire", args: "<имя> <farmer|worker|trader|janissary>", cat: "sultanate", desc: "Нанять именного жителя в радиусе 20 блоков." },
  { cmd: "/sultan rank", args: "<ник> <vizier|aga|citizen>", cat: "sultanate", desc: "Назначить должность. Только султан." },
  { cmd: "/sultan claim", args: "", cat: "sultanate", desc: "Захватить деревню: 2+ жителя, 3 Стража Деревни, дань в Казну." },
  { cmd: "/sultan religion", args: "<islam|christianity|buddhism|secular>", cat: "sultanate", desc: "Сменить государственную веру города. Нужно доверие и испытание." },
  { cmd: "/sultan advisor", args: "", cat: "sultanate", desc: "Вызвать Магистра Тарика; 8 изумрудов, если он дальше 45 блоков." },
  { cmd: "/guide", args: "", cat: "world", desc: "Гид-туториал по серверу и загадкам тайн." },
  { cmd: "/discoveries", args: "", cat: "world", desc: "Летопись первооткрывателей и личный прогресс тайн." },
  { cmd: "/kolbidjon", args: "", cat: "world", desc: "Как найти или призвать Колбиджона: Шатёр или Золотой Алтарь." },
  { cmd: "/music", args: "", cat: "world", desc: "Информация о фоновой музыке сервера." },
  { cmd: "/mosque", args: "[remove]", cat: "admin", desc: "Управление зоной Мечети или Знамя Мечети. Админ." },
  { cmd: "/church", args: "[remove]", cat: "admin", desc: "Установить или удалить зону Церкви. Админ." },
  { cmd: "/kolbidjon spawn", args: "", cat: "admin", desc: "Призвать Колбиджона на свою позицию. Админ." },
  { cmd: "/kolbidjon tent", args: "", cat: "admin", desc: "Построить Шатёр Колбиджона. Админ." },
  { cmd: "/kolbidjon aitest", args: "", cat: "admin", desc: "Проверить подключение к ИИ-провайдеру. Админ." },
  { cmd: "/sultan raid", args: "", cat: "admin", desc: "Запустить налёт на свой Султанат. Админ." },
  { cmd: "/shaitan shrine", args: "here", cat: "admin", desc: "Поставить Тёмное Святилище здесь. Админ." },
  { cmd: "/religion priest", args: "spawn", cat: "admin", desc: "Призвать Отца Серафима. Админ." }
];

const categories = { faith: "Вера", sultanate: "Султанат", world: "Мир", admin: "Админ" };

const characters = {
  kolbidjon: {
    symbol: "☪", color: "green", role: "Ислам · Шатёр / Золотой Алтарь",
    name: "Колбиджон",
    quote: "«Салам алейкум, путник. Садись, чай уже горячий.»",
    body: `
      <p>Мудрый восточный торговец, хранитель Халяль-лавки и духовный наставник Ислама. В молодости был степным воришкой, но раскаяние перевернуло его сердце: он выучил Коран и раскинул зелёно-жёлтый Шатёр.</p>
      <h4>Где найти</h4>
      <p>Шатёр в мире или Золотой Алтарь: золотой блок, четыре факела с четырёх сторон, 4 изумруда и ПКМ Кораном.</p>
      <h4>Лавка</h4>
      <ul>
        <li>Халяльная Шаурма ×2 — 2 изумруда</li>
        <li>Священный Плов — 3 изумруда</li>
        <li>Саджада — 4 изумруда</li>
        <li>Тасбих — 5 изумрудов</li>
        <li>Вода Зам-Зам — 3 изумруда</li>
        <li>Финики ×4 — 2 изумруда</li>
        <li>Миск — 4 изумруда</li>
        <li>Благословенная Тюбетейка — 5 изумрудов</li>
        <li>Священная Лестница — 8 золота + лестница</li>
        <li>Знамя Мечети — 8 изумрудов</li>
      </ul>
      <h4>Посвящение</h4>
      <p>Ислам: без харама, 6 изумрудов, 2 золота, 5+ уровней и 5+ побед над мобами. В диалоге он проверит всё через Java, а не на слово.</p>`
  },
  seraphim: {
    symbol: "✝", color: "gold", role: "Православие · Северная Часовня",
    name: "Отец Серафим",
    quote: "«Свет не спорит. Свет просто светит.»",
    body: `
      <p>Смиренный и твёрдый духом священник из северной обители. Десятилетиями переписывал Евангелие в заснеженных горах, а потом взял колокол, Стяг Церкви и пошёл нести милосердие в мир, где расползаются набеги и тёмные капища.</p>
      <h4>Где найти</h4>
      <p>Северная Часовня или Обряд Аналоя: кафедра, четыре свечи/факела, 4 изумруда и ПКМ книгой или Евангелием.</p>
      <h4>Лавка</h4>
      <ul>
        <li>Нательный Крестик — 6 изумрудов</li>
        <li>Пасхальный Кулич ×2 — 4 изумруда</li>
        <li>Евангелие — 1 изумруд</li>
        <li>Стяг Церкви — 12 изумрудов, нужен ранг Прихожанин</li>
      </ul>
      <h4>Посвящение</h4>
      <p>Крещение: 0 вещей Бездны, 6 изумрудов, 1 золото, 3 хлеба, 5+ уровней и 5+ побед над мобами.</p>`
  },
  tarik: {
    symbol: "⚖", color: "silver", role: "Светский путь · Султанат",
    name: "Магистр Тарик",
    quote: "«Запиши. Если не записал — этого не было.»",
    body: `
      <p>Прагматичный светский летописец, картограф, инженер и главный советник Султаната. Учился в Великой Академии и архивах Самарканда, изучал градостроительство, металлургию брони и климат. Ушёл от придворных интриг, чтобы помогать молодым Султанатам.</p>
      <h4>Где найти</h4>
      <p>Появляется при <code>/sultan create</code> или вызывается <code>/sultan advisor</code> за 8 изумрудов, если он дальше 45 блоков.</p>
      <h4>Лавка</h4>
      <ul>
        <li>Вода Путника — 1 изумруд</li>
        <li>Компас — 2 изумруда</li>
        <li>Карта — 2 изумруда</li>
        <li>Тёплый Тулуп — 3 изумруда (+2 тепла)</li>
        <li>Плавки Путника — 4 изумруда</li>
        <li>Кольчужный шлем — 5 изумрудов</li>
      </ul>
      <h4>Светская грамота</h4>
      <p>16 изумрудов, 4 железных слитка, 1 компас, 6+ уровней, 8+ побед над мобами. Изгоям с Доблестью меньше нуля лавка закрыта.</p>`
  },
  iblis: {
    symbol: "☾", color: "red", role: "Тьма · Тёмное Святилище",
    name: "Отступник Иблиса",
    quote: "«Свет — это всего лишь хорошо освещённая клетка.»",
    body: `
      <p>Холодный, язвительный жрец Бездны. Когда-то был гордым книжником, но возненавидел смирение и законы Мечетей. В поисках власти над медью, грозой и Джиннами его изгнали из городов; он воздвиг капища из чёрного камня и принёс клятву Иблису.</p>
      <h4>Где найти</h4>
      <p>Тёмное Святилище: чёрный камень, плачущий обсидиан, костёр душ. Или <code>/shaitan shrine here</code> для админа.</p>
      <h4>Лавка (медь)</h4>
      <ul>
        <li>Эликсир Бездны — 6 меди</li>
        <li>Око Джинна — 8 меди</li>
        <li>Тёмный Рывок Бездны — 10 меди</li>
        <li>Кинжал Искушения — 12 меди</li>
      </ul>
      <h4>Посвящение</h4>
      <p>Сначала отречение (Иман −5), потом Кровавый Ритуал (Иман −20). Только для Имана ≤ −5, без святых предметов, с медью, плотью, паучьими глазами, костями и опытом.</p>`
  }
};

const searchSections = [
  { title: "С чего начать", href: "#start", type: "Раздел", text: "нейтрал, религия, султанат, склады, жители" },
  { title: "Султанат", href: "#sultanate", type: "Раздел", text: "радиус 128, высота 64, экономика, роли, захват, налёты" },
  { title: "Пути веры", href: "#faiths", type: "Раздел", text: "ислам, православие, буддизм, светский, нейтрал, испытания" },
  { title: "Персонажи", href: "#characters", type: "Раздел", text: "Колбиджон, Серафим, Тарик, Иблис, жители" },
  { title: "Тайны и лор", href: "#mysteries", type: "Раздел", text: "монолит, живая вода, бездна, звездопад, летопись" },
  { title: "Климат и броня", href: "#climate", type: "Раздел", text: "жара, холод, вес, кольчуга, тулуп, тюбетейка" },
  { title: "Команды", href: "#commands", type: "Раздел", text: "все команды сервера, sultan, religion, meditate" },
  { title: "Админу", href: "#admin", type: "Раздел", text: "permissions, config, деплой, бэкап" },
  { title: "FAQ", href: "#faq", type: "Раздел", text: "приват, вера, мат, кровати, звездопад" },
  { title: "Хроника обновлений", href: "#changelog", type: "Раздел", text: "hardening, neutral, climate, buddhism" }
];

/* ---------- DOM helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

/* ---------- header ---------- */
const header = $("#header");
const menuToggle = $("#menu-toggle");
const mobileNav = $("#mobile-nav");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
}, { passive: true });
menuToggle?.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
$$("#mobile-nav a").forEach((a) => a.addEventListener("click", () => {
  mobileNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

/* ---------- active nav ---------- */
const navLinks = $$(".desktop-nav a");
const navSections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-35% 0px -55% 0px" });
navSections.forEach((s) => navObserver.observe(s));

/* ---------- reveal ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- tabs ---------- */
$$(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const id = tab.dataset.tab;
    $$(".tab").forEach((t) => {
      t.classList.toggle("active", t === tab);
      t.setAttribute("aria-selected", String(t === tab));
    });
    $$(".tab-panel").forEach((p) => p.classList.toggle("active", p.dataset.panel === id));
  });
});

/* ---------- commands ---------- */
const commandBody = $("#command-body");
const commandSearch = $("#command-search");
const commandEmpty = $("#command-empty");
let activeFilter = "all";

function renderCommands() {
  const query = (commandSearch?.value || "").trim().toLowerCase();
  const rows = commands.filter((c) => {
    const inCat = activeFilter === "all" || c.cat === activeFilter;
    const hay = `${c.cmd} ${c.args} ${c.desc} ${categories[c.cat]}`.toLowerCase();
    return inCat && (!query || hay.includes(query));
  });
  commandBody.innerHTML = rows.map((c, i) => {
    const args = c.args ? " " + c.args.replace(/\|/g, " | ") : "";
    return `
    <tr>
      <td><code>${escapeHtml(c.cmd)}${escapeHtml(args)}</code></td>
      <td>${escapeHtml(c.desc)}</td>
      <td><span class="cmd-cat">${escapeHtml(categories[c.cat])}</span></td>
      <td><button class="copy-btn" data-copy="${escapeHtml(c.cmd + (c.args ? " " + c.args : ""))}" aria-label="Скопировать команду" title="Скопировать">⧉</button></td>
    </tr>`;
  }).join("");
  commandEmpty.hidden = rows.length !== 0;
  $$(".copy-btn", commandBody).forEach((btn) => btn.addEventListener("click", () => copyCommand(btn)));
}

async function copyCommand(btn) {
  const text = btn.dataset.copy;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  btn.classList.add("copied");
  btn.textContent = "✓";
  setTimeout(() => { btn.classList.remove("copied"); btn.textContent = "⧉"; }, 1400);
}

commandSearch?.addEventListener("input", renderCommands);
$$("#command-filters .filter").forEach((btn) => btn.addEventListener("click", () => {
  activeFilter = btn.dataset.filter;
  $$("#command-filters .filter").forEach((b) => b.classList.toggle("active", b === btn));
  renderCommands();
}));
renderCommands();

/* ---------- character modal ---------- */
const modal = $("#character-modal");
let lastFocused = null;

function openCharacter(id) {
  const data = characters[id];
  if (!data) return;
  lastFocused = document.activeElement;
  $("#modal-symbol").textContent = data.symbol;
  $("#modal-symbol").className = `modal-symbol char-symbol ${data.color}`;
  $("#modal-role").textContent = data.role;
  $("#modal-name").textContent = data.name;
  $("#modal-quote").textContent = data.quote;
  $("#modal-body").innerHTML = data.body;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  $(".modal-close", modal)?.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  lastFocused?.focus?.();
}

$$("[data-character]").forEach((card) => card.addEventListener("click", () => openCharacter(card.dataset.character)));
$$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));

/* ---------- search ---------- */
const searchOverlay = $("#search-overlay");
const siteSearch = $("#site-search");
const searchResults = $("#search-results");
let searchActiveIndex = -1;
let searchItems = [];

const searchIndex = [
  ...searchSections,
  ...commands.map((c) => ({
    title: `${c.cmd}${c.args ? " " + c.args : ""}`,
    href: "#commands",
    type: "Команда",
    text: c.desc
  })),
  ...Object.values(characters).map((c) => ({
    title: c.name,
    href: "#characters",
    type: "Персонаж",
    text: c.role
  }))
];

function openSearch() {
  searchOverlay.hidden = false;
  document.body.classList.add("search-open");
  siteSearch.value = "";
  renderSearch("");
  setTimeout(() => siteSearch.focus(), 30);
}
function closeSearch() {
  searchOverlay.hidden = true;
  document.body.classList.remove("search-open");
}
function renderSearch(query) {
  const q = query.trim().toLowerCase();
  searchItems = searchIndex.filter((item) => {
    if (!q) return item.type === "Раздел" || item.type === "Персонаж";
    return `${item.title} ${item.text} ${item.type}`.toLowerCase().includes(q);
  }).slice(0, 12);
  searchActiveIndex = searchItems.length ? 0 : -1;
  if (!searchItems.length) {
    searchResults.innerHTML = `<div class="search-empty">Ничего не найдено. Попробуй «султан», «вера» или «звездопад».</div>`;
    return;
  }
  searchResults.innerHTML = searchItems.map((item, i) => `
    <button class="search-result ${i === 0 ? "active" : ""}" data-index="${i}">
      <span class="search-type">${escapeHtml(item.type)}</span>
      <span><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.text)}</span></span>
    </button>`).join("");
  $$(".search-result", searchResults).forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = searchItems[Number(btn.dataset.index)];
      closeSearch();
      document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
    });
  });
}
$("#search-open")?.addEventListener("click", openSearch);
$("#search-close")?.addEventListener("click", closeSearch);
siteSearch?.addEventListener("input", () => renderSearch(siteSearch.value));
searchOverlay?.addEventListener("click", (e) => { if (e.target === searchOverlay) closeSearch(); });

document.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  const typing = tag === "INPUT" || tag === "TEXTAREA";
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    searchOverlay.hidden ? openSearch() : closeSearch();
    return;
  }
  if (e.key === "/" && !typing) {
    e.preventDefault();
    openSearch();
    return;
  }
  if (e.key === "Escape") {
    if (!searchOverlay.hidden) closeSearch();
    if (!modal.hidden) closeModal();
  }
  if (!searchOverlay.hidden && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter")) {
    e.preventDefault();
    const buttons = $$(".search-result", searchResults);
    if (!buttons.length) return;
    if (e.key === "ArrowDown") searchActiveIndex = (searchActiveIndex + 1) % buttons.length;
    if (e.key === "ArrowUp") searchActiveIndex = (searchActiveIndex - 1 + buttons.length) % buttons.length;
    buttons.forEach((b, i) => b.classList.toggle("active", i === searchActiveIndex));
    if (e.key === "Enter") buttons[searchActiveIndex]?.click();
  }
});
