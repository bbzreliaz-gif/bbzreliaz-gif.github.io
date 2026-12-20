# Don’t Get Caught! · One Day at HKU

由五份小组作品整合的互动立体绘本。玩家从封面开始，经过序章、换装和学生证、校园地图、图书馆挑战、商学院问答、毕业典礼，最后查看个人报告。

## 发布到 GitHub Pages

1. 解压后打开项目文件夹，确认能直接看到 `index.html`、`assets`、`css` 和 `js`。
2. 打开目标 GitHub 仓库的 **Code** 页。已有首页时，先确认是否要替换它。想保留现有首页，可以改用独立的项目仓库。
3. 选择 **Add file → Upload files**，空仓库可点 **uploading an existing file**。把本文件夹内的全部文件和子文件夹一起拖入上传区，再提交到 `main`。请勿仅上传 ZIP 或将最外层文件夹一起拖入。提交后，仓库首页应能直接看到 `index.html`。
4. 进入 **Settings → Pages**，在 **Build and deployment → Source** 选择 **Deploy from a branch**。选择 `main` 和 `/ (root)`，点击 **Save**。若仓库实际使用其他分支，选择刚才提交文件的分支。
5. 部署完成后，从 **Settings → Pages** 打开 **Visit site**，将这个网站地址分享给其他人。仓库的 Code 页面是源码页面。

仓库名若为 `bbzreliaz-gif.github.io`，且属于同名账号 `bbzreliaz-gif`，默认站点地址为 `https://bbzreliaz-gif.github.io/`。普通项目仓库默认使用 `https://用户名.github.io/仓库名/`。若配置了自定义域名，以 Pages 页面显示的地址为准。

## 维护和检查

- `index.html` 是唯一网页入口。所有引用均采用相对路径，支持部署到仓库根目录或子路径。
- `js/game.js` 包含角色、换装、序章、图书馆、课堂题库和本地评分、绘本翻页、地图与结局逻辑。
- `css/game.css` 包含所有页面样式及移动端适配。
- `assets/images/` 保存 WebP 图片，`assets/paper-art.js` 保存 10 张 SVG 纸艺插图，`assets/fonts/` 保存字体及许可。
- `.nojekyll` 标记静态发布。若文件管理器隐藏该文件，当前项目的资源路径也不依赖它。
- 不需要安装依赖、运行构建命令、配置 API 密钥或保持个人电脑在线。商学院自由回答采用本地规则评分。进度保存在各玩家自己的浏览器中，换设备不会同步。

发布后用另一台设备打开 Pages 网址，检查封面、翻页、换装和小游戏。若出现 404，先检查 Pages 分支和根目录。若只有文字没有图片，检查文件夹层级、路径和大小写是否完整保留。

本项目为虚构的学生作品。公开发布前，请按 [素材说明](CREDITS.md) 核对角色及人物肖像的使用许可。

[GitHub Pages 发布设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub 文件上传说明](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
