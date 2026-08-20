# Leo 睡眠实验室 · 周报公开站

公开站,承载 Leo 睡眠实验室每周日发布的睡眠赛道信号追踪。

## 目录结构

```
leo-sleep-weekly-site/
├── index.html              # 主页(4 周时间线 + 搜索框)
├── archive.html            # 全期归档(按时间倒序)
├── tags.html               # 标签索引(S/A/B 三类聚合)
├── about.html              # 关于
├── 2026-W31.html ~ W34.html # 周详情页
├── *.md                    # 原始 markdown 草稿(本地参考)
├── assets/
│   ├── styles.css          # 共享 CSS
│   └── script.js           # 客户端搜索(⌘K)
├── feed.json               # 搜索数据源
├── sitemap.xml             # SEO
├── robots.txt
├── _headers                # Cloudflare Pages 自定义头部
└── README.md
```

## 部署(Cloudflare Pages)

1. GitHub repo: https://github.com/ijeni0819-gif/leo-sleep-weekly
2. CF Pages 控制台 → Create application → Pages → Connect to Git
3. 选 repo → Build command 留空 → Build output 设为 `/`
4. 部署完成后自动获得 `*.pages.dev` 域名
5. (可选)Custom domain → DNS CNAME 接入

## 更新流程

每周 cron(周日 22:00)推送新一周周报 + 同步 feed.json,git push 后 CF Pages 自动部署。

## 设计原则

- 纯静态、零依赖
- 760px 主线宽,Notion 风格白卡 + 浅灰分割
- 紫色主色 #5e6ad2
- 客户端搜索(无需后端)
- 4 周视图 + 时间线布局

## 双目录同步(本地)

工作目录:`~/.hermes/j-matrix/workspace/leo-sleep-weekly-site/`
归档目录:`~/Library/Mobile Documents/com~apple~CloudDocs/家人共享/Jennifer Vault/Leo/周报/`

`.md` 原始稿保持 vault 同步;`.html` 文件以 site repo 为准。