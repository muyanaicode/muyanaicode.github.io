import { LAYERS, KINDS, PRODUCTS } from "./data/products.js";

const COPY = {
  zh: {
    brand: "沐言 AI",
    handle: "muyanaicode",
    navArch: "架构图",
    navCatalog: "产品目录",
    themeToggleLabel: "切换明暗主题",
    eyebrow: "AI Native 产品与系统架构",
    heroTitle: "把一整套智能体营销与效率系统，做成可在线使用的产品",
    heroLead: "专注构建 AI Visibility、智能体接待与 Smart CRM、本地优先桌面客户端及开源协议工具。每一项都可以直接在线打开使用，或在 GitHub 审阅源码。",
    ctaBrowse: "浏览全部作品",
    ctaAudit: "体验免费网站诊断",
    statProducts: "在线产品与工具",
    statFlagships: "核心平台",
    statOpenSource: "开源项目",
    statLiveTools: "免费在线工具",
    archTitle: "全栈产品地图（点击任意一层直达对应作品）",
    archDesc: "按业务链路从底座、可见度、主动获客到转化与开源生态清晰归位。",
    catalogTitle: "全部在线产品、工具与开源项目",
    searchLabel: "搜索产品或工具",
    searchPlaceholder: "搜索名称、用途、域名或 GitHub 仓库…",
    allLayers: "全部领域",
    emptyTitle: "没有找到匹配的产品或工具。",
    clearFilters: "清除筛选条件",
    footerNote: "持续构建真正跑在生产里的 AI 产品、桌面工具与开源基础设施。",
    visit: "打开",
    source: "源码",
    resultCount: (shown, total) => `显示 ${shown} / ${total} 项`,
    langBtn: "EN",
    docTitle: "沐言 AI · 产品与开源作品集",
  },
  en: {
    brand: "Muyan AI",
    handle: "muyanaicode",
    navArch: "Architecture",
    navCatalog: "Products",
    themeToggleLabel: "Switch color theme",
    eyebrow: "AI Native Products & Architecture",
    heroTitle: "Turning agentic marketing and desktop AI into live, usable products",
    heroLead: "Building AI visibility engines, autonomous sales agents, Smart CRM, local-first desktop clients, and open-source protocols. Every entry is live online or inspectable on GitHub.",
    ctaBrowse: "Browse all work",
    ctaAudit: "Try free site audit",
    statProducts: "Live products & tools",
    statFlagships: "Core platforms",
    statOpenSource: "Open-source repos",
    statLiveTools: "Free web tools",
    archTitle: "Full-stack product map (click any layer to filter)",
    archDesc: "Organized across core platforms, inbound visibility, outbound distribution, conversion, desktop apps, and research.",
    catalogTitle: "All products, online tools & open-source work",
    searchLabel: "Search products or tools",
    searchPlaceholder: "Search name, purpose, domain, or GitHub repo...",
    allLayers: "All layers",
    emptyTitle: "No products or tools match your filters.",
    clearFilters: "Clear filters",
    footerNote: "Shipping production AI products, desktop tools, and open-source infrastructure.",
    visit: "Visit",
    source: "Code",
    resultCount: (shown, total) => `Showing ${shown} of ${total}`,
    langBtn: "中文",
    docTitle: "Muyan AI · Product & Open-Source Portfolio",
  },
};

const params = new URLSearchParams(location.search);
const state = {
  lang: params.get("lang") === "en" ? "en" : "zh",
  layer: params.get("layer") || "all",
  kind: params.get("kind") || "all",
  q: params.get("q") || "",
};

const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
const searchInput = document.getElementById("search-input");
const layerGrid = document.getElementById("layer-grid");
const layerPills = document.getElementById("layer-pills");
const kindFilters = document.getElementById("kind-filters");
const productGrid = document.getElementById("product-grid");
const emptyState = document.getElementById("empty-state");
const resultMeta = document.getElementById("result-meta");
const langToggle = document.getElementById("lang-toggle");
const themeToggle = document.getElementById("theme-toggle");

function syncUrl() {
  const next = new URLSearchParams();
  if (state.lang !== "zh") next.set("lang", state.lang);
  if (state.layer !== "all") next.set("layer", state.layer);
  if (state.kind !== "all") next.set("kind", state.kind);
  if (state.q.trim()) next.set("q", state.q.trim());
  const qs = next.toString();
  history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
}

function getSystemScheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getRenderedScheme() {
  const val = metaColorScheme.content;
  if (val === "light" || val === "dark") return val;
  return getSystemScheme();
}

function toggleColorScheme() {
  const system = getSystemScheme();
  const target = getRenderedScheme() === "dark" ? "light" : "dark";
  try {
    if (target === system) {
      localStorage.removeItem("color-scheme");
      metaColorScheme.content = "light dark";
    } else {
      localStorage.setItem("color-scheme", target);
      metaColorScheme.content = target;
    }
  } catch {
    metaColorScheme.content = target === system ? "light dark" : target;
  }
}

window.addEventListener("storage", (e) => {
  if (e.key !== "color-scheme") return;
  metaColorScheme.content = e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark";
});

function createEl(tag, attrs = {}, text = "") {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    el.setAttribute(k, String(v));
  }
  if (text) el.textContent = text;
  return el;
}

function applyCopy() {
  const t = COPY[state.lang];
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = t.docTitle;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (typeof t[key] === "string") el.textContent = t[key];
  });
  searchInput.placeholder = t.searchPlaceholder;
  langToggle.textContent = t.langBtn;
}

function renderStats() {
  document.getElementById("stat-total").textContent = String(PRODUCTS.length);
  document.getElementById("stat-flagships").textContent = String(PRODUCTS.filter((p) => p.kind === "platform").length);
  document.getElementById("stat-oss").textContent = String(PRODUCTS.filter((p) => p.kind === "oss").length);
  document.getElementById("stat-tools").textContent = String(PRODUCTS.filter((p) => p.kind === "tool").length);
}

function renderLayers() {
  layerGrid.replaceChildren();
  layerPills.replaceChildren();

  const t = COPY[state.lang];
  const allBtn = createEl("button", {
    type: "button",
    class: "pill",
    "aria-pressed": String(state.layer === "all"),
  }, `${t.allLayers} (${PRODUCTS.length})`);
  allBtn.addEventListener("click", () => {
    state.layer = "all";
    render();
  });
  layerPills.append(allBtn);

  for (const layer of LAYERS) {
    const count = PRODUCTS.filter((p) => p.layer === layer.id).length;
    const label = state.lang === "zh" ? layer.zh : layer.en;
    const desc = state.lang === "zh" ? layer.descZh : layer.descEn;

    const card = createEl("button", {
      type: "button",
      class: "layer-card",
      role: "listitem",
      "aria-pressed": String(state.layer === layer.id),
    });
    const top = createEl("div", { class: "layer-top" });
    top.append(createEl("strong", {}, label));
    top.append(createEl("span", { class: "layer-count" }, String(count)));
    card.append(top, createEl("span", {}, desc));
    card.addEventListener("click", () => {
      state.layer = state.layer === layer.id ? "all" : layer.id;
      render();
      document.getElementById("catalog").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
    layerGrid.append(card);

    const pill = createEl("button", {
      type: "button",
      class: "pill",
      "aria-pressed": String(state.layer === layer.id),
    }, `${label} (${count})`);
    pill.addEventListener("click", () => {
      state.layer = state.layer === layer.id ? "all" : layer.id;
      render();
    });
    layerPills.append(pill);
  }
}

function renderKinds() {
  kindFilters.replaceChildren();
  for (const k of KINDS) {
    const btn = createEl("button", {
      type: "button",
      class: "pill",
      "aria-pressed": String(state.kind === k.id),
    }, state.lang === "zh" ? k.zh : k.en);
    btn.addEventListener("click", () => {
      state.kind = k.id;
      render();
    });
    kindFilters.append(btn);
  }
}

function renderProducts() {
  const t = COPY[state.lang];
  const q = state.q.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    if (state.layer !== "all" && p.layer !== state.layer) return false;
    if (state.kind !== "all" && p.kind !== state.kind) return false;
    if (!q) return true;
    const hay = [p.titleZh, p.titleEn, p.descZh, p.descEn, p.badgeZh, p.badgeEn, p.host, p.url, p.repo || ""].join(" ").toLowerCase();
    return hay.includes(q);
  });

  resultMeta.textContent = t.resultCount(filtered.length, PRODUCTS.length);
  productGrid.replaceChildren();

  if (!filtered.length) {
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  for (const p of filtered) {
    const article = createEl("article", { class: "card" });
    const layer = LAYERS.find((l) => l.id === p.layer);
    const meta = createEl("div", { class: "card-meta" });
    meta.append(
      createEl("span", { class: p.kind === "platform" ? "tag tag-accent" : "tag" }, state.lang === "zh" ? p.badgeZh : p.badgeEn),
      createEl("span", { class: "tag" }, state.lang === "zh" ? layer.zh : layer.en),
    );

    const h3 = createEl("h3");
    const primaryLink = createEl("a", {
      class: "card-link",
      href: p.url,
      target: "_blank",
      rel: "noopener noreferrer",
    }, state.lang === "zh" ? p.titleZh : p.titleEn);
    h3.append(primaryLink);

    const desc = createEl("p", {}, state.lang === "zh" ? p.descZh : p.descEn);

    const footer = createEl("footer");
    footer.append(createEl("span", { class: "card-host" }, p.host));
    if (p.repo && p.repo !== p.url) {
      footer.append(createEl("a", {
        class: "card-ext",
        href: p.repo,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": `${t.source}: ${state.lang === "zh" ? p.titleZh : p.titleEn}`,
      }, `${t.source} ->`));
    } else {
      footer.append(createEl("span", { class: "card-ext", "aria-hidden": "true" }, `${t.visit} ->`));
    }

    article.append(meta, h3, desc, footer);
    productGrid.append(article);
  }
}

function render() {
  applyCopy();
  renderStats();
  renderLayers();
  renderKinds();
  renderProducts();
  syncUrl();
}

searchInput.value = state.q;
searchInput.addEventListener("input", () => {
  state.q = searchInput.value;
  renderProducts();
  syncUrl();
});

document.getElementById("clear-filters").addEventListener("click", () => {
  state.layer = "all";
  state.kind = "all";
  state.q = "";
  searchInput.value = "";
  render();
  searchInput.focus();
});

langToggle.addEventListener("click", () => {
  state.lang = state.lang === "zh" ? "en" : "zh";
  render();
});

themeToggle.addEventListener("click", toggleColorScheme);

render();
