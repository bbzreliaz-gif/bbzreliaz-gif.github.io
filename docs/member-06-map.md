# Member 06 校园地图交付说明

本文介绍 CampusMap、四处地标、印章和地图专用试玩入口。地图进入毕业和最终报告见 [毕业接入说明](member-06-graduation.md)。

## 如何试玩

用新版 Chrome 或 Safari 直接打开 `game/member06-preview.html`，保留 game 目录结构。无需安装依赖、启动服务器或联网。仓库使用目录版。

默认从换装完成开始。点红色的 Main Library，选择 Enter Chapter，再选择 Continue with Partial。回到地图后，图书馆显示参与章及 Replay，商学院可进入。回到图书馆选择 Replay Chapter，再选 Finish with 5 Cards，即可看到参与章换成完整章，地点总数不变。

地图下方 Preview 是独立演示工具，左右箭头和下拉菜单可以切换 7 种快照。地标后的模拟选择页仅测试进度，点击 Back to Map 可原样返回。刷新页面会复位。

| 试玩快照 | 地图效果 |
| --- | --- |
| Start at the gate | 入口开放，0 个地点完成 |
| Outfit ready | 入口已完成，图书馆开放 |
| Library · Partial | 图书馆有参与章，可重玩。商学院已开放 |
| Library · Success | 图书馆有完整章，仅可回看 |
| Graduation unlocked | 已完成 3 个地点，毕业礼堂开放 |
| All four complete | 4 个地点已完成，四枚彩色印章 |
| Identity exposed | 第 4 章互动已结束，礼堂用感叹号标明事件，回看入口为 View Report，无毕业奖励 |

## 合并与文件路径

保留 game/ 和 docs/ 的相对路径。合并 game/assets/CREDITS.md 时请保留所有成员条目。此分支不修改共享入口 game/index.html。

## 地图点击对象

下列 ID 为 06 组件内部的 data-object-id，供定位及测试使用。地标按钮只打开任务说明，点击确认按钮才将数字章节号交给 07。地图不向 01 发布 objectClicked。

| 对象 ID | 位置或操作 | 对接 |
| --- | --- | --- |
| map_campus_entrance | 左下 Campus Entrance | 1 |
| map_main_library | 左上 Main Library | 2 |
| map_business_school | 右上 Business School | 3 |
| map_graduation_hall | 右下 Graduation Hall | 4 |
| map_confirm | 进入、回看或重玩 | mapChapterSelected(chapter) |
| map_back | 从任务说明返回地图 | 保持暂停，不触发章节跳转 |
| map_close | 收起地图 | mapClosed() |

打开地图由 01 的工具栏经 07 调用 campus.open，弹出后触发 mapOpened()。毕业章的 grad_cap、grad_stage、grad_certificate 由毕业组件单独登记。

## 交给 01 的显示说明

- 沿用 01 工具栏的 Map 按钮。由 07 持有地图实例，按钮调用展示函数。地图使用原生 dialog 弹层，暗化和模糊效果已通过 ::backdrop 提供，避免再叠一层遮罩。
- 地图以 4:3 纸页构图为基准，竖屏手机会加高页面，让文字及触摸区保持可用。支持方向键、Tab、Enter、Esc、鼠标和触屏。首次 Esc 从任务说明返回地图，再按一次关闭地图。关闭时恢复原场景及触发控件的焦点。
- 不注册全局 Map 按钮，不创建第二本书，不自行翻页。07 接受请求后再协调 01 翻页，转场期间由 07 阻止重复开启。
- 地图用独立地形、路线和建筑图层，折叠和立起在同一次展开中完成。遵循系统的减少动态效果设置。

## 交给 07 的接入示例

将本包的 game/src、game/styles 和 game/assets 对应子目录合入现有目录。测试页为可选文件。不要替换公共入口。以下代码以 game/index.html 为相对路径基准，示例中的 host 代表 07 的公共层，函数名由 07 自行适配。

```html
<link rel="stylesheet" href="./styles/campus-map.css">
<script src="./src/member06/campus-map.js"></script>
```

```js
// 在 DOM 可用后创建一次。host 是这里的示例适配器。
const campus = window.CampusMap.create({
  mapOpened: () => host.mapOpened(),
  mapClosed: () => host.mapClosed(),
  mapChapterSelected(chapter) {
    const { progress, ending } = host.getSnapshot();
    const { mode } = CampusMap.getChapterState(progress, chapter, ending);
    if (!mode || !progress.unlockedChapters.includes(chapter)) return false;
    return host.mapChapterSelected(chapter);
  }
});

function showMap() {
  const { progress, ending } = host.getSnapshot();
  campus.open(progress, ending);
}
```

| 接口 | 作用 |
| --- | --- |
| campus.open(progress, ending) | 传入只读快照。重复调用只刷新，不会重复通知暂停 |
| campus.update(progress, ending) | 地图已打开时更新，清除旧任务弹窗。进度变化由 07 主动传入 |
| campus.close() | 收起地图，仅触发一次 mapClosed() |
| campus.isOpen / campus.destroy() | 查询开启状态或移除组件 |
| CampusMap.getChapterState(progress, chapter, ending) | 纯函数，返回 chapter、status、completed、mode。mode 为 enter、review、replay 或 null |

- 地图只传 `mapChapterSelected(chapter)`，章节号为数字 1–4。点击锁定地点仅解释前置条件。选择可进入地点，二次确认后才发送请求。回看与重玩走同一接口，07 根据最新快照判断 mode，最终校验解锁及奖励。
- 回调可以返回 false 或抛错来拒绝进入，地图保留。同步返回其他值或 Promise 成功且值非 false 时地图关闭。等待期间确认按钮禁用。若 07 使用异步请求，应在接受后安排转场，且在用户撤回时取消过期请求。
- 07 在 mapOpened 时暂停当前计时，在 mapClosed 时按前台、暂停、转场等状态决定是否恢复。只有 07 负责存档、全局状态、发奖和页面调度。
- 组件不会调用 complete，不改写 progress、ending 或 inventory，不推算可疑度，不触碰 API 密钥。可传入可选的 mount 元素及 asset(fileName) 资源解析函数，默认以脚本自身位置解析资源。
- 样式依赖现代浏览器的 dialog、inert 和容器查询。正式发布前应在目标设备实测。

## 进度约定与待确认项

1. 读取 progress.unlockedChapters、progress.completedChapters 及 progress.campusStamps。数组内章节为数字，印章为英文 ID。只统计已完成的 1–4 号地点，0 号序章和重复记录不计。入口兼容 entrance 和 campus_entrance，因为计数和完成态都按地点判断。
2. 图书馆已完成且含 library_participant、不含 library_survivor 时视作 partial。两个 ID 同时出现时以完整章为准。若 07 更改 ID 或没有传入参与章，需要同步调整 getChapterState。商学院目前使用 business_lecture_survived。
3. 可选参数 ending 只用于展示已结算的毕业结果，不参与进度、解锁或暴露判定。第 4 章已完成且 ending.identityExposed 为 true 时显示事件标记，不显示毕业章。每个有章的地点最多计一次。暴露时礼堂仍可回看，页脚为 3 OF 4 CAMPUS STAMPS。所有快照保留 X OF 4 CAMPUS STAMPS · CHOOSE YOUR NEXT LANDMARK。第 4 章已完成但未传结局时，仅显示中性的 04 标记，允许回看。仅在传入 graduated 为 true 且未暴露时展示毕业章。
4. demo_graduation 仅为试玩占位 ID。正式毕业章 ID 待全组确认。独立试玩中的模拟结算不会写入正式游戏。

## 资产与文件清单

| 路径 | 用途 |
| --- | --- |
| game/src/member06/campus-map.js | 地图渲染、指南针、动态路线、只读规则与事件 |
| game/styles/campus-map.css | 地图、纸张、折叠、盖章、弹窗及响应式布局 |
| game/assets/images/member06/campus-hills.webp | 山坡、纸树、海湾、帆船地形层 |
| 同目录 campus-route.svg、paper-fibre.svg | 虚线路线、小径、阶梯及纸纹 |
| 同目录 campus-entrance.webp、main-library.webp、business-school.webp、graduation-hall.webp | 依次对应 1、2、3、4 号地标，透明背景 |
| 同目录 stamp-entrance.svg、stamp-library.svg、stamp-business.svg、stamp-graduation.svg | 四枚地点印章 |
| 同目录 stamp-participant.svg | 图书馆参与章，升级后由正式章替代 |
| game/assets/fonts/member06/ | 四款本地英文字体及对应许可文件 |
| game/member06-preview.html | 独立试玩，含模拟数据及事件接收示例 |

素材来源、字体作者与许可见 [素材说明](../game/assets/CREDITS.md)。

## 验收记录

2026 年 12 月 20 日复测。下列地图用例通过，结局数据为演示快照。未提供结局时确认不会展示毕业奖励章。

在 Mac 的独立 Chrome 测试环境中，对本地目录版及单文件版使用相同的自动化测试。覆盖 320×568、375×667、390×844、430×932、530×555、560×570、580×600、560×740、600×820、768×1024、667×375、740×415、844×390、1024×768、1440×900 和 1920×1080 视口。

- 验证锁定提示、逐关进入、参与后继续、跨关后补章、只读回看、毕业成功及暴露分支。
- 验证弹窗关闭、Esc 分层返回、触摸选择、图片解码、地标及标题边界、离线加载。
- 独立接口测试覆盖冻结的 progress、重复章、重复提交、回调拒绝、重复开关及销毁。
- 已用 04 的真实计时器测试开关地图。正式路由与存档仍由 07 负责。上述手机检查为浏览器仿真，未在实体手机上验收。


可通过 campus.setMotion(false) 关闭动效，cue 回调提供 unfold、select 和 stamp 三个可选音效时机。指针或键盘焦点改变时，指南针和顶部印章同步指向当前地点。

在 04 原包上验证 mapOpened 和 mapClosed 绑定图书馆暂停与恢复，两种结算记录的测试见 [本次交付](member-06.md)。联合预览可选 describe(chapter,state) 指定模拟的只读记录。正式入口不传此参数，由 07 路由至对应章节。
