<div align="center">

# MusicFree 主题包

**给 MusicFree 桌面版换个样子**

[![主题数量](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fmaotoumao%2FMusicFreeThemePacks%2Fv1%2Fprod%2Fpublish.json&query=%24.themes.length&label=%E4%B8%BB%E9%A2%98&suffix=%20%E6%AC%BE&style=flat&color=8b9cff)](https://github.com/maotoumao/MusicFreeThemePacks/tree/v1/source/themes)
[![适用版本](https://img.shields.io/badge/%E6%A1%8C%E9%9D%A2%E7%89%88-%E2%89%A5%201.0.0-34d399?style=flat)](https://github.com/maotoumao/MusicFreeDesktop)
[![GitHub Stars](https://img.shields.io/github/stars/maotoumao/MusicFreeThemePacks?style=flat&logo=github&color=yellow)](https://github.com/maotoumao/MusicFreeThemePacks)

[安装主题](#安装主题) · [制作主题](#制作主题) · [开发文档](https://musicfree.catcat.work/theme-pack/develop.html) · [贡献指南](./CONTRIBUTING.md)

<img src="./.imgs/banner.webp" alt="三款主题下的 MusicFree 桌面版：纯白色♪粉、行星、海边流星" width="100%" />

</div>

这里是 [MusicFree 桌面版](https://github.com/maotoumao/MusicFreeDesktop) 的社区主题仓库，应用内「主题市场」里的主题都来自这里。

## 主题一览

<table>
  <tr>
    <td width="33%" align="center"><img src="./.imgs/gallery/sunset-glow.webp" alt="晚霞" /><br /><b>晚霞</b><br /><sub>hope</sub></td>
    <td width="33%" align="center"><img src="./.imgs/gallery/night-star.webp" alt="星夜" /><br /><b>星夜</b><br /><sub>猫头猫</sub></td>
    <td width="33%" align="center"><img src="./.imgs/gallery/gothic-city.webp" alt="白雪覆盖的哥特式城市" /><br /><b>白雪覆盖的哥特式城市</b><br /><sub>hope</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="./.imgs/gallery/magical-mushroom.webp" alt="神奇蘑菇" /><br /><b>神奇蘑菇</b><br /><sub>hope</sub></td>
    <td align="center"><img src="./.imgs/gallery/gradient.webp" alt="gradient" /><br /><b>gradient</b><br /><sub>beef-potato</sub></td>
    <td align="center"><img src="./.imgs/gallery/Frosted_glass_style.webp" alt="毛玻璃风格" /><br /><b>毛玻璃风格</b><br /><sub>Eric_piano</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="./.imgs/gallery/rainy-season.webp" alt="雨季" /><br /><b>雨季</b>（动态）<br /><sub>猫头猫</sub></td>
    <td align="center"><img src="./.imgs/gallery/word-rain.webp" alt="Hacker" /><br /><b>Hacker</b>（动态）<br /><sub>猫头猫</sub></td>
    <td align="center"><img src="./.imgs/gallery/love-dynamic.webp" alt="爱的告白" /><br /><b>爱的告白</b>（动态）<br /><sub>akFace</sub></td>
  </tr>
</table>

更多主题可以在应用的「主题市场」里按标签浏览，也可以直接翻 [`themes/`](./themes) 目录。

## 安装主题

> [!NOTE]
> 需要 MusicFree 桌面版 **1.0.0 及以上**版本。

### 从主题市场安装（推荐）

1. 点击主界面左下角的调色板图标，打开「主题广场」；
2. 切换到「主题市场」，点开喜欢的主题；
3. 点击「下载并使用」。

<img src="./.imgs/theme-market.webp" alt="MusicFree 桌面版的主题市场" width="720" />

### 从本地文件安装

连不上主题市场时，可以手动下载安装：

1. 在 [`v1/prod` 分支的 `themes/`](https://github.com/maotoumao/MusicFreeThemePacks/tree/v1/prod/themes) 里下载需要的 `.mftheme` 文件；
2. 打开「主题广场」→「本地主题」，点击右上角的「安装主题」，选择刚下载的文件；
3. 在「本地主题」里点击它，完成切换。

## 制作主题

一个主题就是一个文件夹，最少只要两个文件：

```
themes/my-theme/
├── config.json      # 名称、作者、预览图、标签
├── index.css        # 样式
├── imgs/            # 图片、视频（可选）
└── iframes/         # 动态背景（可选）
```

大多数主题只需要在 `index.css` 里改几个颜色变量：

```css
:root {
    --color-bg-base: rgb(78, 99, 112);
    --color-fill-brand: rgb(95, 156, 229);
    --color-text-primary: rgb(252, 252, 252);
}
```

全部可用变量、背景图和动态背景的写法，见 [主题包开发文档](https://musicfree.catcat.work/theme-pack/develop.html)。

### 提交到主题市场

1. Fork 本仓库，基于 `v1/source` 分支，把主题文件夹放进 `themes/`；
2. 运行 `npm install` 和 `npm run validate:theme my-theme`，修到没有报错；
3. 向 `v1/source` 分支提交 PR，合并后会自动发布到主题市场。

标签、资源大小等要求见 [贡献指南](./CONTRIBUTING.md)。

> [!TIP]
> `v1/prod` 分支由 CI 自动生成，请不要向它提交 PR。

## 许可证

[GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html)
