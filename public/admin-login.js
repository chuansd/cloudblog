const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginStatus = document.getElementById("login-status");

function setLoginStatus(message, tone = "neutral") {
  const tones = {
    neutral: "mt-5 rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-700",
    success: "mt-5 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700",
    error: "mt-5 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700"
  };
  loginStatus.className = tones[tone];
  loginStatus.textContent = message;
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username || !password) {
    setLoginStatus("请输入用户名和密码。", "error");
    return;
  }

  setLoginStatus("正在验证登录信息...");

  try {
    const response = await fetch("/api/admin/login", {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.error || "登录失败。");
    }

    setLoginStatus("登录成功，正在跳转后台管理页。", "success");
    window.location.href = "/admin";
  } catch (error) {
    setLoginStatus(error.message, "error");
  }
});
