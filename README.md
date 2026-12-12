# Merry Christmas Tree

> 在线地址：https://merryxmas.cv/

一个 3D 圣诞树挂件页面：打开后先选一个形象（上传图片并手绘勾勒轮廓，或直接用默认麻薯），
选好的图片会替换整棵树上所有挂件的贴图。

## 快速开始

```bash
node server.js          # 默认 http://127.0.0.1:8900
PORT=8080 node server.js   # 换端口
```

`server.js` 只是一个静态文件服务器，页面本身不需要它提供的任何接口。

## 功能

- **开场选形象**：上传图片 → 用手指/鼠标沿主体手绘一圈 → 抠出主体并沿描边路径勾一圈蓝线
- **整树替换**：选中的图绘制进麻薯的 3×3 转面图集，所有挂件随之变成该图，保留挂环、挂绳、
  挤压回弹、转向镜像、视线跟随
- **形态切换**：树 / 心形 / 散开 / 星云 / 环绕
- **排列方式**：自然垂坠 / 黄金阵列 / 叠叠高塔 / 多米诺音浪 / 篝火茶会
- **氛围**：雪、光尘、萤火、暴雪、晶体穹顶；7 套配色 + 自动流彩
- **火漆信**：写贺卡挂在树上（收件人 / 留言 / 署名 / 纸张配色），本地保存最多 10 张
- **阵风轻拂**：点一下让整树挂件摇起来
- **录制短视频**：把当前画面录成 6 秒 webm 视频并下载

无摄像头、无麦克风授权，不请求任何设备权限。

录制时请保持页面在前台：浏览器会把后台标签页的渲染节流，录出来会是空画面。

## 文件结构

```
index.html      主页面（3D 场景 + UI，含内联的应用脚本）
picker.js       开场选择弹窗逻辑
picker.css      弹窗样式
outline.js      手绘勾勒工具（ManualOutline）
i18n.js         中英文案（window.MochiI18n）
server.js       本地静态服务器
assets/
  three.min.js  three.js r128
  confetti.js   彩带特效
```

## 多语言

界面支持中文 / English，语言判定优先级：

1. 用户手动切换过 → 用记住的选择（localStorage 键名 `mochi_tree_lang`）
2. 浏览器语言是中文或英文 → 直接采用（`navigator.language`）
3. 浏览器语言说不清（如 `de-DE`）→ 用 IP 定位查国家（`ipwho.is`），中文地区显示中文，其余显示英文
4. IP 查询失败 → 退回浏览器语言，再不行默认中文

右上角的按钮可随时手动切换，选择后不再被自动判定覆盖。

已翻译：开场选形象弹窗、录制弹窗，以及全部按钮的 hover 提示。

新增文案时在 `i18n.js` 的 `STRINGS` 里加 key，HTML 上标 `data-i18n="key"` 即可。

## 数据存储

没有后端和数据库。

- 贺卡存在浏览器 `localStorage`（键名 `mochi_tree_cards_v2`，最多 10 张），仅当前浏览器可见
- 上传的图片只存在于内存，不会上传，刷新后需重新选择

## 部署到 GitHub Pages

纯静态，直接推送即可，无需构建。

**方式一：gh-pages 分支**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M gh-pages
git remote add origin https://github.com/<用户名>/<仓库名>.git
git push -u origin gh-pages
```

访问 `https://<用户名>.github.io/<仓库名>/`

**方式二：main 分支根目录**

推送到 `main`，然后在仓库 Settings → Pages 里把 Source 选为 `main` 分支、根目录。

所有资源引用均为相对路径，放在子路径下也能正常工作。

## 浏览器要求

需要支持 WebGL 的现代浏览器。移动端建议用手机浏览器体验手绘勾勒。
