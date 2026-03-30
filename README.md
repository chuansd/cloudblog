# Workers KV Blog

这是一个基于 Cloudflare Workers + KV 的博客原型，适合做 AI 工具导航、分类文章和后台发文管理。

## 工作方式

- 首页、分类页、文章详情页由 Worker 动态渲染
- 文章数据存储在 Cloudflare KV
- `/admin` 先显示登录页
- 登录成功后进入后台管理页，可发布、修改、删除文章
- 文章保存后会立即同步到首页最新文章和对应分类页

## 部署前准备

1. 创建一个 Cloudflare KV Namespace
2. 把 [wrangler.toml](E:\Blog\wrangler.toml) 里的 `id` 和 `preview_id` 替换成真实值
3. 设置后台账号和会话密钥

```bash
wrangler secret put ADMIN_USERNAME
wrangler secret put ADMIN_PASSWORD
wrangler secret put ADMIN_SESSION_SECRET
```

本地开发时可以复制 [\.dev.vars.example](E:\Blog\.dev.vars.example) 为 `.dev.vars`，填入本地测试用账号密码。

## 本地开发

```bash
npm install
npm run dev
```

本地打开：

- `/`
- `/admin`
- `/category/free-tools`
- `/post/free-tools-2026`

## 后台使用

1. 打开 `/admin`
2. 输入后台用户名和密码
3. 进入后台后可以新建文章、修改已有文章、删除文章
4. 保存后文章会自动出现在首页和对应分类页
