const SITE_TITLE = "免费AI工具";
const HERO_IMAGE = "/assets/images/hero-reference.png";
const SESSION_COOKIE = "admin_session";
const SESSION_MAX_AGE = 60 * 60 * 12;

const CATEGORIES = {
  "free-tools": {
    id: "free-tools",
    name: "免费工具教程",
    shortName: "免费工具",
    description: "收集常用免费工具的教程、配置步骤和上手方法。"
  },
  "account-subscribe": {
    id: "account-subscribe",
    name: "账号注册订阅",
    shortName: "注册订阅",
    description: "整理海外账号注册、订阅购买和常见问题处理方式。"
  },
  "network-tools": {
    id: "network-tools",
    name: "上网工具推荐",
    shortName: "上网工具",
    description: "推荐稳定、易用的上网工具与线路方案，方便访问海外服务。"
  },
  "esim-bank-card": {
    id: "esim-bank-card",
    name: "eSIM和银行卡",
    shortName: "eSIM / 银行卡",
    description: "分享 eSIM、海外银行卡和线上支付相关的实用经验。"
  }
};

const DEFAULT_ARTICLES = [
  {
    slug: "free-tools-2026",
    title: "2026 年最好用的免费 AI 工具整理",
    category: "free-tools",
    excerpt: "汇总适合新手和内容创作者的免费 AI 工具，并附上入口和适用场景。",
    cover: HERO_IMAGE,
    date: "2026-03-30",
    readingTime: "6 分钟",
    content:
      "## 为什么先从免费工具开始\n对于刚开始接触 AI 的用户来说，免费工具足够完成大多数基础需求，比如写作、总结、翻译和资料整理。\n\n## 推荐优先尝试的工具\n- ChatGPT 免费版：适合通用写作和问答\n- Gemini：适合结合 Google 生态做轻量使用\n- Perplexity：适合带来源的快速检索\n\n## 使用建议\n先选一个通用工具和一个检索工具，建立自己的固定流程，再考虑是否升级。"
  },
  {
    slug: "account-subscribe-guide",
    title: "海外账号注册与订阅支付常见问题",
    category: "account-subscribe",
    excerpt: "整理注册流程、支付方式、风控问题和适合新手的处理思路。",
    cover: HERO_IMAGE,
    date: "2026-03-29",
    readingTime: "5 分钟",
    content:
      "## 注册前先确认三件事\n先确认邮箱、手机号和支付方式是否稳定可用，这三项往往决定注册成功率。\n\n## 常见问题\n- 卡片不支持海外扣款\n- 账单地址不匹配\n- 风控导致支付失败\n\n## 建议\n优先选择支持国际支付的银行卡，注册时保持网络环境稳定。"
  },
  {
    slug: "network-tools-guide",
    title: "稳定上网工具怎么选更省心",
    category: "network-tools",
    excerpt: "从稳定性、速度、价格和适用设备几个角度，帮你快速判断方案。",
    cover: HERO_IMAGE,
    date: "2026-03-28",
    readingTime: "4 分钟",
    content:
      "## 先看自己的核心需求\n如果只是偶尔访问海外网站，优先看稳定和易用。如果长期使用 AI 产品，就需要看速度和节点质量。\n\n## 推荐对比维度\n- 稳定性\n- 节点数量\n- 客户端体验\n- 价格和续费方式"
  },
  {
    slug: "esim-bank-card-guide",
    title: "eSIM 和海外银行卡入门指南",
    category: "esim-bank-card",
    excerpt: "适合需要海外网络和支付能力的用户，覆盖开通、使用和常见问题。",
    cover: HERO_IMAGE,
    date: "2026-03-27",
    readingTime: "5 分钟",
    content:
      "## 适合谁使用\n如果你需要长期访问海外产品、支付订阅费用，或者在出行时保持网络稳定，这两个工具都很实用。\n\n## 新手容易踩的坑\n- 不了解 eSIM 支持机型\n- 海外银行卡开通资料准备不足\n- 支付卡风控后没有备用方案"
  }
];

function escapeHtml(text = "") {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function slugify(value = "") {
  const normalized = value
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9-\u4e00-\u9fa5]/g, "")
    .replace(/-+/g, "-");
  return normalized || `post-${Date.now()}`;
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...extraHeaders
    }
  });
}

function html(markup, status = 200) {
  return new Response(markup, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8"
    }
  });
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function toMeta(article) {
  return {
    slug: article.slug,
    title: article.title,
    category: article.category,
    excerpt: article.excerpt,
    cover: article.cover,
    date: article.date,
    readingTime: article.readingTime
  };
}

async function getIndex(env) {
  const stored = await env.BLOG_KV.get("articles:index", "json");
  if (Array.isArray(stored) && stored.length) {
    return stored.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  return DEFAULT_ARTICLES.map(toMeta).sort((a, b) => new Date(b.date) - new Date(a.date));
}

async function getArticle(env, slug, index = null) {
  const activeIndex = index || (await getIndex(env));
  const exists = activeIndex.find((item) => item.slug === slug);
  if (!exists) {
    return null;
  }

  const stored = await env.BLOG_KV.get(`article:${slug}`, "json");
  if (stored) {
    return stored;
  }

  return DEFAULT_ARTICLES.find((item) => item.slug === slug) || null;
}

async function saveArticle(env, article) {
  await env.BLOG_KV.put(`article:${article.slug}`, JSON.stringify(article));
  const current = await getIndex(env);
  const next = current.filter((item) => item.slug !== article.slug);
  next.push(toMeta(article));
  next.sort((a, b) => new Date(b.date) - new Date(a.date));
  await env.BLOG_KV.put("articles:index", JSON.stringify(next));
}

async function deleteArticle(env, slug) {
  const current = await getIndex(env);
  const next = current.filter((item) => item.slug !== slug);
  await env.BLOG_KV.put("articles:index", JSON.stringify(next));
  await env.BLOG_KV.delete(`article:${slug}`);
}

function renderMarkdown(content = "") {
  const lines = content.split("\n");
  const blocks = [];
  let paragraph = [];
  let list = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(`<p class="text-base leading-8 text-slate-700">${escapeHtml(paragraph.join(" "))}</p>`);
      paragraph = [];
    }
  };

  const flushList = () => {
    if (list.length) {
      blocks.push(
        `<ul class="list-disc space-y-2 pl-5">${list
          .map((item) => `<li class="leading-8 text-slate-700">${escapeHtml(item)}</li>`)
          .join("")}</ul>`
      );
      list = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }
    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push(`<h2 class="text-2xl font-extrabold text-dark">${escapeHtml(line.slice(3))}</h2>`);
      continue;
    }
    if (line.startsWith("- ")) {
      flushParagraph();
      list.push(line.slice(2));
      continue;
    }
    flushList();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();
  return blocks.join("");
}

function layout({ title, description, body, extraScripts = "" }) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: "#2563eb",
            dark: "#0f172a"
          },
          boxShadow: {
            card: "0 18px 40px rgba(15, 23, 42, 0.1)"
          }
        }
      }
    };
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700;800&display=swap" rel="stylesheet">
</head>
<body class="min-h-screen bg-[linear-gradient(180deg,_#dbeafe_0%,_#bfdbfe_24%,_#dbeafe_48%,_#eff6ff_72%,_#f8fbff_100%)] text-slate-900 antialiased" style="font-family: 'Noto Sans SC', sans-serif;">
  <div class="relative overflow-hidden">
    <div class="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.26),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(14,165,233,0.18),_transparent_28%),radial-gradient(circle_at_center,_rgba(255,255,255,0.5),_transparent_46%)]"></div>
    ${body}
  </div>
  ${extraScripts}
</body>
</html>`;
}

function header() {
  return `<header class="px-4 pt-5 sm:px-6 lg:px-8">
    <div class="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/70 bg-white/88 px-5 py-3 shadow-card backdrop-blur">
      <a href="/" class="text-base font-extrabold tracking-tight text-dark">${SITE_TITLE}</a>
      <div class="flex items-center gap-3">
        <a href="/admin" class="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-dark transition hover:bg-slate-50">后台发文</a>
        <a href="/#latest" class="inline-flex items-center justify-center rounded-full bg-dark px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800">最新文章</a>
      </div>
    </div>
  </header>`;
}

function footer(text) {
  return `<footer class="px-4 py-12 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-6xl rounded-[32px] border border-white/70 bg-slate-900/92 px-6 py-8 text-white shadow-card backdrop-blur sm:px-8">
      <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p class="text-xl font-extrabold">${SITE_TITLE}</p>
          <p class="mt-3 max-w-xl text-sm leading-7 text-slate-300">${escapeHtml(text)}</p>
        </div>
        <a href="/admin" class="inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-5 text-sm font-bold text-dark transition hover:bg-slate-100">进入后台</a>
      </div>
    </div>
  </footer>`;
}

function articleCard(article) {
  const category = CATEGORIES[article.category];
  return `<article class="rounded-[30px] border border-white/70 bg-white/88 p-7 shadow-card backdrop-blur">
    <div class="flex flex-wrap items-center gap-3">
      <span class="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">${escapeHtml(category.shortName)}</span>
      <span class="text-xs font-medium text-slate-500">${formatDate(article.date)}</span>
      <span class="text-xs font-medium text-slate-500">${escapeHtml(article.readingTime)}</span>
    </div>
    <h3 class="mt-5 text-2xl font-bold text-dark">${escapeHtml(article.title)}</h3>
    <p class="mt-4 text-sm leading-7 text-slate-600">${escapeHtml(article.excerpt)}</p>
    <a href="/post/${encodeURIComponent(article.slug)}" class="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-dark px-5 text-sm font-bold text-white transition hover:bg-slate-800">阅读文章</a>
  </article>`;
}

function categoryCard(category, count, index) {
  return `<a href="/category/${category.id}" class="group rounded-[28px] border border-white/70 bg-white/88 p-6 shadow-card backdrop-blur transition hover:-translate-y-1 hover:bg-white">
    <div class="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-600">${String(index + 1).padStart(2, "0")}</div>
    <h2 class="mt-5 text-2xl font-extrabold text-dark">${escapeHtml(category.name)}</h2>
    <p class="mt-3 text-sm leading-7 text-slate-600">${escapeHtml(category.description)}</p>
    <div class="mt-5 text-sm font-semibold text-slate-500">当前文章：${count} 篇</div>
    <span class="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-dark px-5 text-sm font-bold text-white transition group-hover:bg-slate-800">进入分类</span>
  </a>`;
}

async function renderHomePage(env) {
  const index = await getIndex(env);
  const counts = index.reduce((acc, article) => {
    acc[article.category] = (acc[article.category] || 0) + 1;
    return acc;
  }, {});

  return layout({
    title: SITE_TITLE,
    description: "直接发文到 Cloudflare Workers + KV，不需要每篇文章都先改 GitHub 数据。",
    body: `
      ${header()}
      <main>
        <section class="px-4 pb-8 pt-10 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-6xl">
            <div class="overflow-hidden rounded-[32px] border border-white/70 bg-white/72 p-4 shadow-card backdrop-blur">
              <div class="aspect-[1198/290] rounded-[28px] bg-slate-900/95 p-2">
                <img src="${HERO_IMAGE}" alt="零元 AI 工具箱参考图" class="h-full w-full rounded-[22px] object-contain">
              </div>
            </div>
          </div>
        </section>
        <section class="px-4 pb-16 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-6xl">
            <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              ${Object.values(CATEGORIES)
                .map((category, indexNumber) => categoryCard(category, counts[category.id] || 0, indexNumber))
                .join("")}
            </div>
          </div>
        </section>
        <section id="latest" class="px-4 py-16 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-6xl">
            <div class="max-w-2xl">
              <p class="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">LATEST POSTS</p>
              <h2 class="mt-3 text-3xl font-extrabold tracking-tight text-dark sm:text-4xl">最新文章</h2>
              <p class="mt-4 text-base leading-8 text-slate-700">新文章写入 KV 后会自动出现在这里，同时同步进入对应分类页。</p>
            </div>
            <div class="mt-10 grid gap-6 lg:grid-cols-2">
              ${index.slice(0, 6).map(articleCard).join("")}
            </div>
          </div>
        </section>
      </main>
      ${footer("首页、分类页和详情页都由 Worker 动态渲染，发文后无需再手动改静态列表。")}
    `
  });
}

async function renderCategoryPage(env, categoryId) {
  const category = CATEGORIES[categoryId];
  if (!category) {
    return renderNotFound();
  }
  const index = await getIndex(env);
  const articles = index.filter((article) => article.category === categoryId);

  return layout({
    title: `${category.name} | ${SITE_TITLE}`,
    description: category.description,
    body: `
      ${header()}
      <main>
        <section class="px-4 pb-8 pt-10 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-6xl rounded-[32px] border border-white/70 bg-white/78 p-6 shadow-card backdrop-blur sm:p-8">
            <div class="max-w-3xl">
              <div class="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-600">CATEGORY</div>
              <h1 class="mt-5 text-4xl font-extrabold tracking-tight text-dark sm:text-5xl">${escapeHtml(category.name)}</h1>
              <p class="mt-5 text-base leading-8 text-slate-700 sm:text-lg">${escapeHtml(category.description)}</p>
              <p class="mt-4 text-sm font-semibold text-slate-500">共 ${articles.length} 篇文章</p>
            </div>
          </div>
        </section>
        <section class="px-4 pb-16 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-6xl">
            <div class="grid gap-6 lg:grid-cols-2">
              ${articles.length ? articles.map(articleCard).join("") : `<div class="rounded-[28px] border border-white/70 bg-white/88 p-8 text-slate-600 shadow-card backdrop-blur">这个分类下还没有文章，稍后可以直接在后台新增。</div>`}
            </div>
          </div>
        </section>
      </main>
      ${footer("这个分类页直接读取 KV 文章索引，文章发布后会自动同步。")}
    `
  });
}

async function renderPostPage(env, slug) {
  const index = await getIndex(env);
  const article = await getArticle(env, slug, index);
  if (!article) {
    return renderNotFound();
  }
  const category = CATEGORIES[article.category];
  const related = index.filter((item) => item.category === article.category && item.slug !== article.slug).slice(0, 3);

  return layout({
    title: `${article.title} | ${SITE_TITLE}`,
    description: article.excerpt,
    body: `
      ${header()}
      <main class="px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl">
          <article class="rounded-[32px] border border-white/70 bg-white/88 p-6 shadow-card backdrop-blur sm:p-8">
            <div class="flex flex-wrap items-center gap-3">
              <a href="/category/${category.id}" class="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">${escapeHtml(category.shortName)}</a>
              <span class="text-sm text-slate-500">${formatDate(article.date)}</span>
              <span class="text-sm text-slate-500">${escapeHtml(article.readingTime)}</span>
            </div>
            <h1 class="mt-5 text-4xl font-extrabold tracking-tight text-dark sm:text-5xl">${escapeHtml(article.title)}</h1>
            <p class="mt-5 text-lg leading-8 text-slate-700">${escapeHtml(article.excerpt)}</p>
            <div class="mt-8 overflow-hidden rounded-[28px] bg-slate-900/95 p-2">
              <img src="${article.cover || HERO_IMAGE}" alt="${escapeHtml(article.title)}" class="aspect-[1198/290] w-full rounded-[22px] object-cover">
            </div>
            <div class="mt-10 space-y-6">${renderMarkdown(article.content)}</div>
          </article>
          <section class="mt-10 rounded-[32px] border border-white/70 bg-white/88 p-6 shadow-card backdrop-blur sm:p-8">
            <div class="flex items-center justify-between gap-4">
              <div>
                <p class="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">RELATED</p>
                <h2 class="mt-3 text-2xl font-extrabold text-dark">同分类文章</h2>
              </div>
              <a href="/category/${category.id}" class="text-sm font-semibold text-blue-700">查看分类</a>
            </div>
            <div class="mt-8 grid gap-6 lg:grid-cols-3">
              ${related.length ? related.map(articleCard).join("") : `<p class="text-slate-600">这个分类暂时还没有更多文章。</p>`}
            </div>
          </section>
        </div>
      </main>
      ${footer("文章详情页按 slug 从 KV 读取，链接可以长期稳定使用。")}
    `
  });
}

function renderAdminLoginPage(message = "") {
  return layout({
    title: `后台登录 | ${SITE_TITLE}`,
    description: "输入用户名和密码后进入后台管理页面。",
    body: `
      ${header()}
      <main class="px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl">
          <section class="rounded-[32px] border border-white/70 bg-white/88 p-6 shadow-card backdrop-blur sm:p-8">
            <div class="max-w-xl">
              <div class="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-600">ADMIN LOGIN</div>
              <h1 class="mt-5 text-4xl font-extrabold tracking-tight text-dark sm:text-5xl">后台登录</h1>
              <p class="mt-5 text-base leading-8 text-slate-700 sm:text-lg">输入后台用户名和密码后，才能进入文章管理页面。</p>
            </div>
            <form id="login-form" class="mt-8 space-y-5">
              <label class="block">
                <span class="text-sm font-semibold text-slate-700">用户名</span>
                <input id="username" type="text" class="mt-2 block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400" placeholder="输入管理员用户名">
              </label>
              <label class="block">
                <span class="text-sm font-semibold text-slate-700">密码</span>
                <input id="password" type="password" class="mt-2 block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400" placeholder="输入管理员密码">
              </label>
              <button type="submit" class="inline-flex min-h-12 items-center justify-center rounded-xl bg-dark px-6 text-sm font-bold text-white transition hover:bg-slate-800">进入后台管理</button>
            </form>
            <div id="login-status" class="mt-5 rounded-2xl px-4 py-3 text-sm ${message ? "bg-red-50 text-red-700" : "bg-slate-100 text-slate-700"}">${escapeHtml(message || "登录成功后会自动跳转到后台管理页面。")}</div>
          </section>
        </div>
      </main>
      ${footer("登录成功后可以直接发布、修改和删除文章。")}
    `,
    extraScripts: `<script src="/admin-login.js" defer></script>`
  });
}

function renderAdminDashboard() {
  return layout({
    title: `后台管理 | ${SITE_TITLE}`,
    description: "文章发布、修改和删除后台。",
    body: `
      ${header()}
      <main class="px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-6xl space-y-6">
          <section class="rounded-[32px] border border-white/70 bg-white/88 p-6 shadow-card backdrop-blur sm:p-8">
            <div class="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div class="max-w-3xl">
                <div class="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-600">ADMIN PANEL</div>
                <h1 class="mt-5 text-4xl font-extrabold tracking-tight text-dark sm:text-5xl">后台管理</h1>
                <p class="mt-5 text-base leading-8 text-slate-700 sm:text-lg">这里可以发布、修改和删除文章。保存成功后，前台页面会自动同步更新。</p>
              </div>
              <button id="logout-button" type="button" class="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-bold text-dark transition hover:bg-slate-50">退出登录</button>
            </div>
          </section>
          <section class="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
            <div class="rounded-[32px] border border-white/70 bg-white/88 p-6 shadow-card backdrop-blur">
              <button id="refresh-button" type="button" class="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-dark px-5 text-sm font-bold text-white transition hover:bg-slate-800">刷新文章列表</button>
              <button id="new-article" type="button" class="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-bold text-dark transition hover:bg-slate-50">新建文章</button>
              <div id="status" class="mt-4 rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-700">已进入后台，正在加载文章列表。</div>
              <div class="mt-6">
                <h2 class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">已有文章</h2>
                <div id="article-list" class="mt-4 space-y-3"></div>
              </div>
            </div>
            <div class="rounded-[32px] border border-white/70 bg-white/88 p-6 shadow-card backdrop-blur">
              <form id="article-form" class="space-y-5">
                <div class="grid gap-5 md:grid-cols-2">
                  <label class="block">
                    <span class="text-sm font-semibold text-slate-700">文章标题</span>
                    <input id="title" type="text" class="mt-2 block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400" placeholder="例如：ChatGPT 免费版怎么用更高效">
                  </label>
                  <label class="block">
                    <span class="text-sm font-semibold text-slate-700">Slug</span>
                    <input id="slug" type="text" class="mt-2 block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400" placeholder="可留空，自动生成">
                  </label>
                </div>
                <div class="grid gap-5 md:grid-cols-3">
                  <label class="block">
                    <span class="text-sm font-semibold text-slate-700">分类</span>
                    <select id="category" class="mt-2 block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400">
                      <option value="free-tools">免费工具教程</option>
                      <option value="account-subscribe">账号注册订阅</option>
                      <option value="network-tools">上网工具推荐</option>
                      <option value="esim-bank-card">eSIM和银行卡</option>
                    </select>
                  </label>
                  <label class="block">
                    <span class="text-sm font-semibold text-slate-700">发布日期</span>
                    <input id="date" type="date" class="mt-2 block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400">
                  </label>
                  <label class="block">
                    <span class="text-sm font-semibold text-slate-700">阅读时长</span>
                    <input id="readingTime" type="text" class="mt-2 block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400" value="5 分钟">
                  </label>
                </div>
                <label class="block">
                  <span class="text-sm font-semibold text-slate-700">文章摘要</span>
                  <textarea id="excerpt" rows="3" class="mt-2 block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400" placeholder="摘要会出现在首页和分类页卡片中"></textarea>
                </label>
                <label class="block">
                  <span class="text-sm font-semibold text-slate-700">封面图地址</span>
                  <input id="cover" type="text" class="mt-2 block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400" value="${HERO_IMAGE}">
                </label>
                <label class="block">
                  <span class="text-sm font-semibold text-slate-700">导入 Markdown 文件</span>
                  <input id="markdown-file" type="file" accept=".md,.txt" class="mt-2 block w-full text-sm text-slate-600">
                </label>
                <label class="block">
                  <span class="text-sm font-semibold text-slate-700">正文内容</span>
                  <textarea id="content" rows="16" class="mt-2 block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400" placeholder="支持简单格式：&#10;## 二级标题&#10;正文段落&#10;&#10;- 列表项 1&#10;- 列表项 2"></textarea>
                </label>
                <div class="flex flex-col gap-3 sm:flex-row">
                  <button type="submit" class="inline-flex min-h-12 items-center justify-center rounded-xl bg-dark px-6 text-sm font-bold text-white transition hover:bg-slate-800">保存文章</button>
                  <button id="delete-article" type="button" disabled class="inline-flex min-h-12 items-center justify-center rounded-xl border border-red-200 bg-white px-6 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50">删除文章</button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </main>
      ${footer("后台已登录，你可以直接管理文章。")}
    `,
    extraScripts: `<script src="/admin.js" defer></script>`
  });
}

function renderNotFound() {
  return html(
    layout({
      title: `页面不存在 | ${SITE_TITLE}`,
      description: "你访问的页面不存在。",
      body: `
        ${header()}
        <main class="px-4 pb-16 pt-10 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-4xl rounded-[32px] border border-white/70 bg-white/88 p-8 shadow-card backdrop-blur">
            <h1 class="text-4xl font-extrabold text-dark">页面不存在</h1>
            <p class="mt-4 text-base leading-8 text-slate-700">你访问的内容可能还没有发布，或者链接已经变更。</p>
            <a href="/" class="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-dark px-5 text-sm font-bold text-white transition hover:bg-slate-800">返回首页</a>
          </div>
        </main>
        ${footer("如果你是从旧链接进入，可以返回首页重新浏览分类。")}
      `
    }),
    404
  );
}

function readCookie(request, name) {
  const cookieHeader = request.headers.get("Cookie") || "";
  const parts = cookieHeader.split(";").map((item) => item.trim());
  for (const part of parts) {
    if (part.startsWith(`${name}=`)) {
      return decodeURIComponent(part.slice(name.length + 1));
    }
  }
  return "";
}

async function sha256Hex(input) {
  const buffer = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function buildSessionValue(env) {
  const raw = `${env.ADMIN_USERNAME || ""}:${env.ADMIN_PASSWORD || ""}:${env.ADMIN_SESSION_SECRET || ""}`;
  return sha256Hex(raw);
}

function buildSessionCookie(value, maxAge = SESSION_MAX_AGE) {
  return `${SESSION_COOKIE}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`;
}

async function isAuthorized(request, env) {
  if (!env.ADMIN_USERNAME || !env.ADMIN_PASSWORD || !env.ADMIN_SESSION_SECRET) {
    return false;
  }
  const cookieValue = readCookie(request, SESSION_COOKIE);
  if (!cookieValue) {
    return false;
  }
  return cookieValue === (await buildSessionValue(env));
}

async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function validateArticle(payload) {
  if (!payload || typeof payload !== "object") {
    return { error: "请求体无效" };
  }
  const title = (payload.title || "").trim();
  const category = payload.category;
  const excerpt = (payload.excerpt || "").trim();
  const content = (payload.content || "").trim();
  if (!title || !category || !excerpt || !content) {
    return { error: "标题、分类、摘要和正文内容不能为空" };
  }
  if (!CATEGORIES[category]) {
    return { error: "分类无效" };
  }
  return {
    article: {
      slug: slugify(payload.slug || title),
      title,
      category,
      excerpt,
      cover: (payload.cover || HERO_IMAGE).trim() || HERO_IMAGE,
      date: payload.date || new Date().toISOString().slice(0, 10),
      readingTime: (payload.readingTime || "5 分钟").trim() || "5 分钟",
      content
    }
  };
}

async function handleApi(request, env, url) {
  if (url.pathname === "/api/admin/login" && request.method === "POST") {
    const body = await readJson(request);
    const username = (body?.username || "").trim();
    const password = (body?.password || "").trim();

    if (!env.ADMIN_USERNAME || !env.ADMIN_PASSWORD || !env.ADMIN_SESSION_SECRET) {
      return json({ error: "后台账号尚未配置，请先设置 ADMIN_USERNAME、ADMIN_PASSWORD 和 ADMIN_SESSION_SECRET。" }, 500);
    }
    if (username !== env.ADMIN_USERNAME || password !== env.ADMIN_PASSWORD) {
      return json({ error: "用户名或密码错误。" }, 401);
    }

    return json(
      { ok: true },
      200,
      {
        "Set-Cookie": buildSessionCookie(await buildSessionValue(env))
      }
    );
  }

  if (url.pathname === "/api/admin/logout" && request.method === "POST") {
    return json(
      { ok: true },
      200,
      {
        "Set-Cookie": buildSessionCookie("", 0)
      }
    );
  }

  if (!(await isAuthorized(request, env))) {
    return json({ error: "未授权，请先登录后台。" }, 401);
  }

  if (request.method === "GET" && url.pathname === "/api/articles") {
    return json(await getIndex(env));
  }

  if (request.method === "GET" && url.pathname.startsWith("/api/articles/")) {
    const slug = decodeURIComponent(url.pathname.replace("/api/articles/", ""));
    const article = await getArticle(env, slug);
    if (!article) {
      return json({ error: "文章不存在" }, 404);
    }
    return json(article);
  }

  if (request.method === "POST" && url.pathname === "/api/articles") {
    const payload = await readJson(request);
    const result = validateArticle(payload);
    if (result.error) {
      return json({ error: result.error }, 400);
    }
    await saveArticle(env, result.article);
    return json({ ok: true, article: result.article });
  }

  if (request.method === "DELETE" && url.pathname.startsWith("/api/articles/")) {
    const slug = decodeURIComponent(url.pathname.replace("/api/articles/", ""));
    await deleteArticle(env, slug);
    return json({ ok: true });
  }

  return json({ error: "接口不存在" }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      return handleApi(request, env, url);
    }

    if (request.method !== "GET") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    if (url.pathname === "/") {
      return html(await renderHomePage(env));
    }

    if (url.pathname === "/admin") {
      return html((await isAuthorized(request, env)) ? renderAdminDashboard() : renderAdminLoginPage());
    }

    if (url.pathname.startsWith("/category/")) {
      const categoryId = decodeURIComponent(url.pathname.replace("/category/", ""));
      return html(await renderCategoryPage(env, categoryId));
    }

    if (url.pathname.startsWith("/post/")) {
      const slug = decodeURIComponent(url.pathname.replace("/post/", ""));
      return html(await renderPostPage(env, slug));
    }

    if (env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404) {
        return assetResponse;
      }
    }

    return renderNotFound();
  }
};
