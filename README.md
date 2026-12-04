# Zhiyu Zhou 的学术主页

基于 Jekyll 和 [w-r-s/academic-homepage-template](https://github.com/w-r-s/academic-homepage-template)（上游版本 `3e688b9cdb8928aa90ce2469b932cd4661723f97`），部署到 GitHub Pages。

## 内容维护

| 内容 | 文件位置 |
| --- | --- |
| 简介、联系方式、经历、教育与荣誉 | `_data/profile.yml` |
| 研究方向及论文筛选按钮 | `_data/research.yml` |
| News 显示开关及条数 | `_data/display.yml` |
| 新闻 | `_news/*.md`，按日期倒序显示 |
| 论文 | `_publications/年份/*.md` |
| 专利与报告 | `_includes/patents.html`、`_includes/talks.html` |
| 首页结构与公共布局 | `index.html`、`_layouts/default.html`、`_includes/` |
| 桌面样式与手机适配 | `assets/css/main.css`、`assets/css/mobile.css` |
| 筛选、作者展开、返回顶部 | `assets/js/template.js` |
| 简历源文件、证件照与字体 | `cv_zhiyu_zhou/` |
| 首页下载的简历 | `files/resume-zh_CN.pdf` |
| 论文演示、首页照片、经历 logo、专利证书、报告照片 | `images/`、`experience/`、`patent/`、`talks/` |

新增 News 示例：

```yaml
---
title: "Paper accepted to the conference."
date: 2026-12-01 00:00:00 +0800
icon: "🎉"
---
```

论文的 `research_area` 使用 `slam`、`calibration`、`perception` 或 `embodied`。论文按第一作者优先、日期倒序展示；`authors` 中本人姓名写作 `Zhiyu Zhou`，页面自动加粗。

## 本地预览与构建

安装 Ruby 和 Bundler，在仓库根目录运行：

```sh
BUNDLE_PATH=vendor/bundle bundle install
BUNDLE_PATH=vendor/bundle bundle exec jekyll serve
```

预览地址：<http://localhost:4000>。仅构建时运行：

```sh
BUNDLE_PATH=vendor/bundle bundle exec jekyll build
```

`vendor/` 是本地安装的依赖，不属于主页资源，不提交或发布。`Gemfile.lock` 保留在版本控制中以固定依赖版本。

## 更新简历

修改 `cv_zhiyu_zhou/resume-zh_CN.tex`，然后运行：

```sh
make -C cv_zhiyu_zhou
```

需要 XeLaTeX；输出自动更新 `files/resume-zh_CN.pdf`。详见简历目录内的说明。

## 页面入口

首页直接展示全部栏目；`publications.html`、`patents.html`、`talks.html` 保留为独立访问入口。清理时保留这些 URL、所有个人论文演示、照片、证书及必要字体。

主页保留原有 `LICENSE`；简历模板及许可证单独保留在 `cv_zhiyu_zhou/`。
