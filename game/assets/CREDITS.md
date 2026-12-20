# Member 06 · Graduated Somehow

## 毕业场景与报告

Member 06 为本项目绘制了 images/member06/grad-*.svg 纸艺图层和空白证书底纹，配合原生 JavaScript、CSS 和 Canvas 实现互动与动态排版。grad-ceremony.png 为内置 OpenAI ImageGen 制作的透明素材表，包含熊主持人、幕布、花和卷轴。主持人造型待组内确认。提示词见 [制作记录](../../docs/grad-art.md)。文档中的构图预览来自试玩页面。证书和事件均为游戏虚构内容，无校徽、官方签章或学历认证效力。

复用 06 地图的 paper-fibre.svg、stamp-*.svg 和 campus-entrance.webp。校园主楼插画由 OpenAI 图像生成工具制作，建筑参考[香港大学本部大楼](https://www.giving.hku.hk/zh/named-building/main-building)。插画采用虚构比例和绘本配色。

## 组内共享素材

- [Member 02 的角色与换装资源](https://github.com/bbzreliaz-gif/bbzreliaz-gif.github.io/tree/8f248a3bf89fe3f7d9187545df0d5fd7a60246d7/game)包括 character.js、catalog.js、member02.css、nailong_*.png、outfit_*.png、acc_*.png 和 item_*.png。角色以组内提供的奶龙素材为基础，服饰及道具为配套纸艺素材。按原项目说明仅供本课程教学试玩，公开发布前由团队核实角色授权。
- Member 03 的 prologue-atlas.png 来自组内 github-main-02-03.zip 联合试玩包，原素材清单注明使用 OpenAI ImageGen 和组内参考图制作。此处用于预览书本底座。

# Member 06 地图素材来源

以下条目属于 Member 06 的地图组件。所有路径相对于 game。

## 校园插画

assets/images/member06/ 下的 campus-hills.webp、campus-entrance.webp、main-library.webp、business-school.webp 和 graduation-hall.webp 为本项目使用 OpenAI 图像生成工具制作的纸艺插画。构图参考组内提供的 The Folded Atlas 地图示意图，未将原截图嵌入游戏。地形为虚构校园路线，不代表真实校园地理或校方认可。公开发布前请按课程要求核对 AI 使用说明。

同目录的 campus-route.svg、paper-fibre.svg、stamp-entrance.svg、stamp-library.svg、stamp-participant.svg、stamp-business.svg、stamp-graduation.svg 为本项目绘制的矢量图形。纸页、折痕、地标标签和互动由 HTML、CSS 与原生 JavaScript 实现。

## 字体

英文字体来自 Fontsource 的 Latin 子集，随包放在 assets/fonts/member06/，均保留 SIL Open Font License 1.1 许可及版权声明。源文件通过 jsDelivr 的 @fontsource 第 5 版软件包获取。

| 字体与文件 | 作者 | 来源 | 许可文件 |
| --- | --- | --- | --- |
| fraunces.woff2 · 900 | The Fraunces Project Authors | [Fraunces](https://fontsource.org/fonts/fraunces) | fraunces-license.txt |
| lora.woff2 · 500 | The Lora Project Authors | [Lora](https://fontsource.org/fonts/lora) | lora-license.txt |
| nunito-sans.woff2 · 700 | The Nunito Sans Project Authors | [Nunito Sans](https://fontsource.org/fonts/nunito-sans) | nunito-sans-license.txt |
| space-mono.woff2 · 700 | The Space Mono Project Authors | [Space Mono](https://fontsource.org/fonts/space-mono) | space-mono-license.txt |

## 港大地标版参考

四处地标以港大公开资料为建筑参考，采用与原版统一的纸艺插画。游戏路线、门廊组合、比例及旗帜为叙事设计。未在成品中使用实景照片、校徽或官方标志。

| 游戏位置 | 实景参考与改编 |
| --- | --- |
| 左下 Campus Entrance | [本部大楼](https://www.giving.hku.hk/zh/named-building/main-building) 的红砖拱廊、钟塔和棕榈树。借用建筑意象作为校园入口。 |
| 左上 Main Library | [港大图书馆](https://www.lib.hku.hk/mainlib/) 与[校方建筑档案](https://www.estates.hku.hk/campus-information/hku-buildings-and-developments/1980-1999)中的新翼。强调玻璃拱廊及水平窗带，添加打开的书作为任务提示。 |
| 右上 Business School | [梁銶琚楼](https://www.giving.hku.hk/zh/named-building/k.k.-leung-building)，[港大商学院办公室所在地](https://www.hkubs.hku.hk/about-us/contact-us/)。保留突出的竖向墙板和连续窗带，简化楼层数量。 |
| 右下 Graduation Hall | [李兆基会议中心大会堂](https://www.giving.hku.hk/zh/named-building/lee-shau-kee-lecture-centre-and-grand-hall)，[2026 年夏季商学院毕业礼场地](https://grad.hkubs.hku.hk/2026-summer/)。纸艺剖面露出木质舞台，并加入小旗、学士帽和红砖边框。 |

## 统一配色

四个地标统一使用砖红墙面、象牙色线脚、深青绿窗带与暖金点缀。图书馆与梁銶琚楼的墙面颜色按绘本色板进行了艺术化调整。地标轮廓取材于真实建筑，插画配色不代表建筑的实际外墙颜色。
