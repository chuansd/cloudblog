const refreshButton = document.getElementById("refresh-button");
const logoutButton = document.getElementById("logout-button");
const newButton = document.getElementById("new-article");
const articleList = document.getElementById("article-list");
const articleForm = document.getElementById("article-form");
const deleteButton = document.getElementById("delete-article");
const uploadInput = document.getElementById("markdown-file");
const statusBox = document.getElementById("status");

let currentSlug = "";

function setStatus(message, tone = "neutral") {
  const tones = {
    neutral: "bg-slate-100 text-slate-700",
    success: "bg-emerald-50 text-emerald-700",
    error: "bg-red-50 text-red-700"
  };
  statusBox.className = `mt-4 rounded-2xl px-4 py-3 text-sm ${tones[tone]}`;
  statusBox.textContent = message;
}

function fillForm(article) {
  currentSlug = article.slug || "";
  document.getElementById("title").value = article.title || "";
  document.getElementById("slug").value = article.slug || "";
  document.getElementById("category").value = article.category || "free-tools";
  document.getElementById("excerpt").value = article.excerpt || "";
  document.getElementById("cover").value = article.cover || "/assets/images/hero-reference.png";
  document.getElementById("date").value = article.date || new Date().toISOString().slice(0, 10);
  document.getElementById("readingTime").value = article.readingTime || "5 分钟";
  document.getElementById("content").value = article.content || "";
  deleteButton.disabled = !article.slug;
}

function emptyForm() {
  currentSlug = "";
  articleForm.reset();
  document.getElementById("category").value = "free-tools";
  document.getElementById("date").value = new Date().toISOString().slice(0, 10);
  document.getElementById("cover").value = "/assets/images/hero-reference.png";
  document.getElementById("readingTime").value = "5 分钟";
  deleteButton.disabled = true;
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    credentials: "same-origin",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  if (response.status === 401) {
    window.location.href = "/admin";
    throw new Error("登录已失效，请重新登录。");
  }

  return response;
}

async function loadArticle(slug) {
  const response = await request(`/api/articles/${encodeURIComponent(slug)}`);
  if (!response.ok) {
    throw new Error("读取文章失败。");
  }
  const article = await response.json();
  fillForm(article);
}

async function loadArticles() {
  const response = await request("/api/articles");
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.error || "读取文章列表失败。");
  }

  const articles = await response.json();
  articleList.innerHTML = articles
    .map(
      (article) => `
        <button
          type="button"
          data-slug="${article.slug}"
          class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-left transition hover:border-blue-300 hover:bg-blue-50"
        >
          <div class="text-xs font-semibold text-blue-600">${article.category}</div>
          <div class="mt-2 text-sm font-bold text-slate-900">${article.title}</div>
          <div class="mt-2 text-xs text-slate-500">${article.date} · ${article.readingTime}</div>
        </button>
      `
    )
    .join("");

  articleList.querySelectorAll("[data-slug]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await loadArticle(button.dataset.slug);
        setStatus("文章已加载，可以直接修改后保存。");
      } catch (error) {
        setStatus(error.message, "error");
      }
    });
  });
}

refreshButton.addEventListener("click", async () => {
  try {
    await loadArticles();
    setStatus("文章列表已刷新。", "success");
  } catch (error) {
    setStatus(error.message, "error");
  }
});

logoutButton.addEventListener("click", async () => {
  try {
    await request("/api/admin/logout", { method: "POST" });
  } finally {
    window.location.href = "/admin";
  }
});

newButton.addEventListener("click", () => {
  emptyForm();
  setStatus("已切换到新建文章模式。");
});

uploadInput.addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) {
    return;
  }
  const text = await file.text();
  document.getElementById("content").value = text;
  setStatus("Markdown 文件内容已导入正文区域。", "success");
});

articleForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    slug: document.getElementById("slug").value.trim(),
    title: document.getElementById("title").value.trim(),
    category: document.getElementById("category").value,
    excerpt: document.getElementById("excerpt").value.trim(),
    cover: document.getElementById("cover").value.trim(),
    date: document.getElementById("date").value,
    readingTime: document.getElementById("readingTime").value.trim(),
    content: document.getElementById("content").value.trim()
  };

  try {
    const response = await request("/api/articles", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "保存失败。");
    }

    currentSlug = result.article.slug;
    document.getElementById("slug").value = result.article.slug;
    deleteButton.disabled = false;
    await loadArticles();
    setStatus(`文章已保存，访问链接：/post/${result.article.slug}`, "success");
  } catch (error) {
    setStatus(error.message, "error");
  }
});

deleteButton.addEventListener("click", async () => {
  if (!currentSlug) {
    return;
  }

  if (!window.confirm("确认删除这篇文章吗？")) {
    return;
  }

  try {
    const response = await request(`/api/articles/${encodeURIComponent(currentSlug)}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      }
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "删除失败。");
    }

    emptyForm();
    await loadArticles();
    setStatus("文章已删除。", "success");
  } catch (error) {
    setStatus(error.message, "error");
  }
});

window.addEventListener("DOMContentLoaded", async () => {
  emptyForm();
  try {
    await loadArticles();
    setStatus("已进入后台，文章列表加载完成。");
  } catch (error) {
    setStatus(error.message, "error");
  }
});
