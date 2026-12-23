# 沐言 AI · 个人产品与开源作品集（`muyanaicode.github.io`）

纯静态、零外部依赖、支持中英文与明暗主题切换的在线作品集，用于展示沐言 AI（`muyanaicode`）构建并上线运行的 AI 产品、免费在线诊断工具、桌面客户端与开源基础设施。

## 结构

- `index.html`：语义化单页入口（含 Schema.org `Person` + `CollectionPage`）
- `styles.css`：语义令牌与两档 `color-scheme` 样式（无外部 CDN）
- `data/products.js`：全部公开展示产品的单一事实源（增删产品只改这一个文件）
- `app.js`：架构层筛选、类型筛选、实时搜索、中英切换、URL 状态同步与主题切换
- `llms.txt` / `robots.txt` / `sitemap.xml`：AI 与搜索引擎友好索引
- `.nojekyll`：跳过 Jekyll 处理，直接由 GitHub Pages 发布静态文件

## 部署到 GitHub Pages

直接由 `main` 分支根目录（`/`）通过 GitHub Pages 托管，无需额外 CI Workflow：

```bash
git init && git branch -M main
git add index.html styles.css app.js data/products.js robots.txt llms.txt sitemap.xml README.md .nojekyll
git commit -m "feat: initial Muyan AI portfolio site"
gh repo create muyanaicode/muyanaicode.github.io --public --source=. --push
```

上线地址：`https://muyanaicode.github.io/`。
