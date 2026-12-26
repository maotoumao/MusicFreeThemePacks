# 贡献指南

感谢你对 MusicFree 主题包项目的贡献！请仔细阅读以下指南。

## 提交新主题

### 1. Fork 仓库

Fork 本仓库，并基于 `v1/source` 分支创建你的开发分支。

### 2. 创建主题文件夹

在 `themes/` 目录下创建主题文件夹，命名规则：**仅允许字母、数字、连字符（-）、下划线（_）**。

```
themes/your-theme-name/
├── config.json          # 必须 - 主题配置
├── index.css            # 必须 - 主题样式
├── imgs/                # 图片/视频资源
│   ├── preview.webp     # 预览图（推荐 webp 格式）
│   └── ...
└── iframes/             # 仅动态主题需要
    ├── app.html         # 动态主题入口
    └── ...
```

### 3. 编写 config.json

**静态主题模板：**

```json
{
    "name": "你的主题名称",
    "preview": "@/imgs/preview.webp",
    "description": "主题描述",
    "author": "你的名字",
    "authorUrl": "https://github.com/yourname",
    "version": "0.0.1",
    "tags": ["标签1", "标签2"]
}
```

**动态主题模板：**

```json
{
    "name": "你的主题名称【动态】",
    "preview": "@/imgs/preview.webp",
    "description": "主题描述",
    "author": "你的名字",
    "authorUrl": "https://github.com/yourname",
    "version": "0.0.1",
    "tags": ["动态", "标签2"],
    "iframe": {
        "app": "@/iframes/app.html"
    }
}
```

> ⚠️ **不要** 在 config.json 中添加 `id` 字段，ID 由系统自动管理。

**多语言（可选）：**

想让名称和描述跟随应用的界面语言显示，可以加上 `i18n` 字段：

```json
{
    "name": "极光【动态】",
    "description": "星空下，绿色光幕轻轻摆动。",
    "i18n": {
        "en-US": {
            "name": "Aurora",
            "description": "Curtains of green light sway beneath the stars."
        }
    }
}
```

- 语言代码可用 `zh-CN`、`zh-TW`、`en-US`，写一种也可以；缺少的语言或字段显示原文，与原文相同的字段不用写；
- 英文名称不用带「【动态】」；如果和同一主题的静态版重名，在末尾加 ` (Animated)`；
- 作者名不翻译；
- 主题发布后**不要改动**外层的 `name`：应用靠它识别已安装的主题，改了会被当成另一个主题。

### 4. 选择标签

从 [`tags.json`](./tags.json) 中选择 1-5 个预定义标签。含 `iframe` 的动态主题必须包含 `"动态"` 标签。

### 5. 资源限制

| 约束项 | 限制 |
|--------|------|
| 单张图片 | ≤ 500 KB |
| 单个视频 | ≤ 5 MB |
| 整个主题包 | ≤ 10 MB |

**推荐做法：**
- 使用 WebP 格式图片（比 PNG/JPG 体积小很多）
- 使用 [TinyPNG](https://tinypng.com/) 等工具压缩图片
- 视频尽量使用较低的分辨率或帧率

CSS 里用 `@/` 引用图片时，路径要加引号，例如 `url("@/imgs/bg.webp")`，否则在 macOS 上显示不出来。路径里不要有空格。

### 6. 窗口控制按钮

窗口的最小化、最大化、关闭按钮跟随系统平台：Windows 上由应用绘制，尺寸和位置与系统标题栏一致；macOS、Linux 上是系统原生按钮。为了让各平台的用户都能认出、点中这些按钮，主题**不要**改写 `.l-window-controls` 及其子元素的样式（形状、尺寸、位置、图标都不要动），校验脚本会拦下这类写法。

想让 Windows 上的按钮颜色和主题协调，覆盖下面的颜色 token 即可：

| Token | 作用 |
|-------|------|
| `--color-text-secondary` | 按钮图标颜色（全局次要文字色） |
| `--color-text-primary` | 最小化、最大化按钮悬停时的图标颜色（全局主要文字色） |
| `--color-fill-subtle-hover` | 最小化、最大化按钮的悬停底色（全局通用悬停底色） |
| `--color-window-close-hover-bg` | 关闭按钮的悬停底色，默认是 Windows 系统的红色 |
| `--color-window-close-hover-text` | 关闭按钮悬停时的图标颜色 |

前三个是全局 token，改动会影响整个界面。

### 7. 动态主题注意事项

动态主题的背景是一直在变化的视频或动画，文字可读性和性能都要额外注意。

**文字对比度**

主要文字（`--color-text-primary`）和背景的对比度应不低于 4.5:1，次要文字（`--color-text-secondary`）尽量也达到。估算时分别对比：

- `--color-bg-base`：播放栏、侧栏、抽屉、弹窗都以它为底色；
- 视频的亮帧：按 iframe 里实际的 `filter: brightness()` 处理后，取较亮的画面估算。

视频偏亮时，优先在 iframe 里调低 `brightness()`，并相应调暗 `--color-bg-base` 一系的颜色。这样在所有版本的桌面端上都有效。

**内容区遮罩 `--color-bg-content-scrim`**

| Token | 作用位置 | 默认值 |
|-------|----------|--------|
| `--color-bg-content-scrim` | 主内容区（歌单、搜索结果等页面）的背景，位于背景 iframe 之上、文字之下 | `transparent` |

- 取值是任意 CSS 颜色，一般用半透明黑色，例如 `rgba(0, 0, 0, 0.2)`；
- 只影响主内容区，侧栏和播放栏仍由 `--color-bg-sidebar`、`--color-bg-player` 控制；
- 较早的桌面端版本会忽略这个 token，所以不要只靠它来保证主要文字的对比度。

```css
:root {
    --color-bg-content-scrim: rgba(0, 0, 0, 0.2);
}
```

**性能**

- 不要在动画 iframe 上方的元素（侧栏、播放栏等）使用 `backdrop-filter`。背景每帧都在变，模糊也要每帧重算，部分机器上会把 GPU 占满；需要时用更不透明的底色代替；
- 动画尽量只用一个 `requestAnimationFrame` 循环驱动，并限制帧率（例如 30fps），避免大面积的 `text-shadow`、`filter` 等逐帧重绘的效果。

### 8. 本地校验

提交 PR 前，请在本地运行校验确保通过：

```bash
npm install
npm run validate
```

或仅校验你的主题：

```bash
npm run validate:theme your-theme-name
```

### 9. 提交 PR

将你的分支推送到 fork 仓库，然后向本仓库的 `v1/source` 分支提交 Pull Request。

提交 PR 后，机器人会自动检查你改动的主题。如果检查未通过，请按 PR 评论里的提示修改，提交后会自动重新检查。

---

## 更新已有主题

1. 在对应主题的 config.json 中 **递增 version 版本号**（只增改 `i18n` 翻译时不用递增，免得用户为此更新一次）
2. 进行修改
3. 本地校验通过后提交 PR

---

## 新增标签

如果现有标签不能满足需求，可以提交 PR 修改 `tags.json` 文件添加新标签，需要维护者审批。标签的翻译写在该标签的 `i18n` 里，主题的 `tags` 始终填 `label`。

---

## 常见问题

**Q: 预览图可以不用文件吗？**  
A: 可以。如果你的主题是纯色主题，`preview` 字段可以使用 CSS 颜色值，如 `"#000"`。

**Q: 为什么不能在 config.json 中设置 id？**  
A: 为了保证 ID 的全局唯一性和一致性，所有主题的 ID 由 `meta.json` 统一管理，在发布时自动合并。

**Q: 图片资源必须放在 imgs/ 目录下吗？**  
A: 不是必须的。你可以使用任意子目录名（如 `imgs/`、`assets/` 等），只要 `config.json` 中的 `preview` 路径与实际文件位置一致即可。推荐使用 `imgs/` 保持统一。
