# Member 06 · 地图、毕业典礼与校园事件通报

本次按新版 Member 06 大纲和 00A v0.4 开发，视觉对齐图书馆 v0.4 的绘本、纸纹、道具及装订线开合。没有修改 01、02、03、04、05、07 或公共入口。

## 在此分支验收

- 直接打开 `game/member06-preview.html` 测试校园地图。按 00B 规范，本次分支只提交 06 的文件。
- 毕业互动需要 02 分支的 `game/src/member02/{character,catalog}.js`、`game/styles/member02.css`、角色与服装资源，以及 03 的 `game/assets/images/prologue-atlas.png`。在合并这些依赖的本地目录用静态服务器打开 `game/member06-graduation.html`。点击发光的帽子、舞台、卷轴或页底的对应按钮。点结果右页可放大。
- [01 绘本适配说明](member-06-book.md) · [毕业逻辑与报告](member-06-graduation.md) · [地图接口](member-06-map.md) · [素材来源](../game/assets/CREDITS.md)

## 另行提供的离线试玩

- 组内离线连续试玩 campus-tour.html 从 03 序章开始，依次接入 02 换装、06 地图、04 图书馆、05 商学院、06 毕业与最终报告。换装点 Ready for University · Open Map，图书馆结算点 Continue，商学院看完结果点 Return to book 和 Turn to graduation。全局重玩回到序章。独立文件已内嵌资源，使用本地临时主控，刷新不保留进度。文件只供组内测试，不随 06 源码合入。
- 只需验收本人部分时打开 member-06.html，在地图下方填写名字并切换案例。Safe · 99 可以毕业，Check · 100 进入原有事件通报。

- 群内可直接发送 member-06-play.zip。解压后用电脑浏览器打开 member-06.html，建议 Chrome。单独的 map.html 提供 7 种地图快照。两份均内嵌素材，不依赖原电脑、网络或服务器。
- member-06.html 以三个地点已完成的测试快照开场。地图下方可切换情形。点击右下 Graduation Hall，再选 Enter Chapter。依次点击学士帽、舞台、卷轴。点 Map 可在步骤之间查看进度。回到地图后选择已完成的礼堂可回看结果。
- 选择 Library · 100 可复现 04 的一组参与数据。直接进入礼堂会被识破。在进入礼堂前也可点 Main Library 和 Replay Chapter，模拟收齐 5 张卡并成功，参与章替换成完整章，地点总数不变，且可疑度从 100 降至 90。回到礼堂重新开始该章。此处为模拟重玩。正式游戏由 07 转到 04。
- 完整复现包在解压根目录运行 `python3 -m http.server 8766 --bind 127.0.0.1` 后打开 [联动试玩](http://127.0.0.1:8766/game/member06-graduation.html) 或 [地图单测](http://127.0.0.1:8766/game/member06-preview.html)。无需构建和外部依赖。

## 结算约定

只在点击 grad_certificate 时判定。可疑度 99 可以毕业。达到 100 时右页为 Campus Incident Report，左页为事件档案。页面、读屏、下载和分享不展示毕业人格、GPA、专业、评语或毕业章。正文沿用上一版礼堂核验情节，结合本局图书馆及课堂记录。新版文档给出通报标题和要求，没有附整篇正文。发现尾巴和核对名册是剧情，不是对未提供的逐次加分日志的推测。

v0.4 的 chapter 为 4，outcome 始终为 success，含义为互动完成。07 应检查 moduleData.ending.graduated 和 identityExposed 判别是否毕业。失败时 stampsAdd 为空，接口字段 personality 为 Definitely Not a Student，仅作数据兼容。地图用事件标记代替毕业章，区分 4 个到访地点与 3 枚奖励章。

## 联调和合并

| 对接 | 接入说明 |
| --- | --- |
| 01 绘本 | [适配示例](member-06-book.md)、[构图](graduation-scene.png)、[24 层摆位表](grad-layers.json) 和 [单页坐标](../game/assets/levels/grad-page-layout.json)。01 驱动翻页，适配器不再播放入场。 |
| 02、03 共享 | 读取已提供的角色组件、毕业服、学士帽、各表情和绘本底座。保留原始路径。 |
| 04 图书馆 | 使用已提交的 library、progress.campusStamps 和最新 stats。完整章优先，参与章允许补拿，不能重复发奖励。 |
| 05 商学院 | 使用 categories、answers、grades、feedback，固定题与照填均已测。支持 /api/graduation。创业突出标准待确认。 |
| 07 公共层 | [地图事件及进度](member-06-map.md) 和 [毕业逻辑、GPA、提交及导出](member-06-graduation.md)。确认正式印章 ID、任务完成度、全局重玩及存档。 |

member-06-source.zip 只含 06 的 game/src/member06、game/styles 下的两份样式、两份预览 HTML、06 图片与字体、单页布局 JSON 及 docs。06 的素材说明在 game/assets/CREDITS.md，整合时请保留其他成员的条目。实际运行需要仓库中 02 的角色组件、样式、图片和 03 的 prologue-atlas.png。未满足这些依赖时请用完整复现包 member-06-handoff.zip，完整包的共享依赖仅供本地复现。

## 已测范围

- Chrome 下测试地图 16 种窗口、联动页面 13 种窗口，覆盖手机横竖屏仿真。检查地图锁定、参与升级、成功回看、无重复章、失败返回地图、键盘及触屏、正常动画和减少动画、离线运行、两种 PNG 保存及系统分享不可用时下载。
- 真实模块连续试玩首局以西装和咖啡入场，收齐 5 卡，喝 2 杯咖啡。商学院选 B、C、B，最终为 The Delulu CEO、GPA 2.96、4 枚印章。已测图书馆运行中打开地图暂停、关闭恢复，课堂回看和整局重置。
- 第二局先收 0 卡并睡着 1 次，Continue 后从地图补玩收齐 5 卡，参与章升级且只计一次。课堂 3 题均用 D 照填 B、C、B，读取 05 返回的 matched 和分类。毕业记录采用 04 最后提交的卡数、睡眠与咖啡次数。
- 第三局仅为边界测试，把换装后可疑度设为 96。图书馆睡着升到 100 仍能进课堂，完成课堂后在毕业卷轴处识破。只有入口、图书馆参与和商学院三章，拒发毕业证和毕业章。正常开局不改初始值。
- 01 适配器单独跑过真实翻页和报告回看路径，测试中以本地响应模拟成功的评语请求，未对外提交数据。两份本地 HTML 都不依赖模型。尚待全组确认正式毕业章 ID、创业突出标准、GPA 任务完成度及熊主持人造型。
- 在含 02 依赖的复现包根目录执行 `node docs/grad-tests.mjs` 可复测逻辑。手机测试是浏览器仿真，实体设备及原生分享面板仍需验收。素材来源和提示词见 [grad-art.md](grad-art.md)。

## 本次核对的仓库版本

| 成员 | 分支快照 | 用途 |
| --- | --- | --- |
| 01 | [main · b182e08](https://github.com/bbzreliaz-gif/bbzreliaz-gif.github.io/tree/b182e082bdeb7c4f5beedcb1e032b23b038f47e8/member01-external-book/game) | 实际 spread、turn、book、toolbar |
| 02 | [8f248a3](https://github.com/bbzreliaz-gif/bbzreliaz-gif.github.io/tree/8f248a3bf89fe3f7d9187545df0d5fd7a60246d7/game) | 换装、学生证、角色、道具 |
| 03 | [9a19bb7](https://github.com/bbzreliaz-gif/bbzreliaz-gif.github.io/tree/9a19bb7dbf5e53213e5cc42db1a0e818ab8c28e7/game) | 序章、背包与入口、书底 |
| 04 | [a1c8c5f](https://github.com/bbzreliaz-gif/bbzreliaz-gif.github.io/tree/a1c8c5f4315cd12759dca292586c4dd9f15ff9fb/game) | 纸艺质感、计时器与参与重玩 |
| 05 | [6f8c733](https://github.com/bbzreliaz-gif/bbzreliaz-gif.github.io/tree/6f8c733ad3e77328c224c87563231de11b0fa3e6/game) | 商学院、题库、反馈和结算 |

组内角色和教授形象的使用范围遵循原素材说明，公开发布前由团队核实授权。
