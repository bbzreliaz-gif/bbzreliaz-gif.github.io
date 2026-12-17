# 04 图书馆 · Main Library

按 12 月 17 日图书馆说明和 v0.4 接口约定制作。负责人 04，游戏章节编号 2。

## 本地试玩

保留仓库目录，直接用 Edge 或 Chrome 打开 `game/member04-preview.html`。点击教科书，准备 3 秒后正式计时 15 秒。收集 5 张卡，奶龙犯困时点它或使用咖啡。系统开启减少动态效果时可点击 Motion off 开启动画。

独立试玩默认卫衣、精力 70、可疑 10、学术 20、两杯咖啡。Continue 将结果打印到浏览器控制台并返回绘本，Play again 用初始数据开启新试玩。正式进度由 07 保存。

## 01 场景和翻页

试玩首屏为构图参考。书架和管理员在左页，窗、奶龙和书桌在右页。独立图层来自 `game/assets/images/member04/library-furniture.png` 和 `library-props.png` 两张透明素材表。用 `scene.js` 中的 `libraryProp(name)` 按原图像素范围取图，名称为 shelf、arch、cat、desk、lamp、book、card、plant。各图层沿底边中心折叠，书页绕中缝开合。

| 物件 ID | 点击效果 |
| --- | --- |
| `library_textbook` | 进入本章，调用实例的 `start()` |
| `library_lamp` | 开关暖光 |
| `library_coffee` | 绘本中奶龙露出期待表情，游戏内使用一杯恢复 25 点精力 |
| `library_librarian` | 管理员提示保持安静 |

奶龙在绘本中可点击打哈欠。书页动画每帧调用 `setPageProgress(t)`，0 为合拢，1 为完全展开，反向递减即可折叠。展开结束只保留待机效果。`openLibraryPreview` 仅供独立演示。使用公共绘本时，由 01 驱动进度或直接在外部场景使用独立图层，07 在镜头推进后调用 `start()`。

## 02 角色和 07 接入

网页位于 `game/` 下。加载 `styles/member04.css`，按顺序用普通 script 加载 `src/member04/scene.js` 和 `src/member04/library.js`。共用换装时加载 `styles/member02.css` 并传入 02 的 `createCharacterView`。使用 02 提交 `8f248a3` 的分表情服装。独立试玩使用同版图片，单独保存在 04 子目录。

在进入关卡时保存只读快照。下例中 root 是 04 容器，snapshot 是本次入场状态，complete 由 07 提供。

```js
const chapter = Library(root, snapshot, {
  createCharacterView,
  complete,
  retry() { chapter.start(); }
});
```

打开地图或公共暂停时调用 `chapter.setPaused(true)`，关闭后传入 false。浏览器切到后台自动暂停。重试从快照恢复数值，退出调用 `chapter.destroy()`。公共层独立保存重试快照时，也可以在 retry 回调中销毁并用快照重新挂载。

读取 `stats.energy`、`stats.suspicion`、`outfit`、`inventory`、`library` 和 `progress.campusStamps`。咖啡装备或 `library_bonus_coffee` 令开局咖啡增加一杯，两者同时存在也只有 3 杯。

点击 Continue 调用一次 `complete(result)`。结果包含 `chapter: 2`、`outcome`、`statsDelta`、`inventoryAdd`、`stampsAdd` 和 `moduleData.library`。精力变化为结束值减入场值，学术每张 +5，独立睡眠每次可疑 +15，成功可疑 −10。07 合并并限制各项在 0–100，负责解锁商学院。

- success 发放 `marketing_textbook` 和 `library_survivor`，重进只读。
- partial 发放 `library_participant`。重玩时按历史最高卡数补发新增的学术点，已持有的物品和印章不重复提交。
- `moduleData.library` 记录 cardsCollected、sleepEpisodes、coffeeUsed、completed。结算前 Retry 不提交。

## 试玩记录

- Edge 连续试玩通过序章、换装、图书馆和返回绘本。衬衫、圆眼镜和咖啡进入时为 85 精力、3 杯咖啡，收齐 5 张、使用 2 杯且零睡眠，结算学术 +25、可疑 −10、精力剩 15。
- 验证了睡着后普通成功、未满 5 张继续与重试、两次独立睡眠、1 秒唤醒冷却、可疑 100 继续游戏、暂停时保留卡片和成功回看。
- 使用浏览器 390 × 844 触屏模拟测试点击、暂停和重试。公共书本、全局存档及 05 实际跳转由 01、07 和 05 联调。

素材署名见 `game/assets/CREDITS.md`。与其他分支合并时，将 04 的署名段追加到团队已有署名表中。
