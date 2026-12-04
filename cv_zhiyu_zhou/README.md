# 中文简历

- `resume-zh_CN.tex`：一页版中文简历内容与排版。
- `author.jpg`：简历证件照；独立于首页照片。
- `resume.cls`、`zh_CN-Adobefonts_external.sty`、`fontawesome*`、`fonts/`：编译所需的样式和字体。
- `../files/resume-zh_CN.pdf`：唯一发布的 PDF，供首页“中文简历”链接下载。

安装 XeLaTeX（例如 MacTeX）后，在仓库根目录运行：

```sh
make -C cv_zhiyu_zhou
```

命令会编译两次以更新 PDF 书签，并将结果复制到 `files/resume-zh_CN.pdf`。
临时文件集中在 `build/`，已从 Git 和站点发布中排除。

```sh
make -C cv_zhiyu_zhou clean
```

清理仅删除临时文件，不删除已发布 PDF。

简历基于 [billryan/resume](https://github.com/billryan/resume)，保留原有 `LICENSE`。
