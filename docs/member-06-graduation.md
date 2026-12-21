# Member 06 · Graduated Somehow

这是第四章毕业互动与最终跨页的独立试玩和接入包。适配 00A v0.4，按更新后的 Member 06 大纲执行。地图和毕业页共同交付。试玩使用测试快照，其中一组图书馆字段取自 04 离线试玩实测。没有真实学生信息或后台请求。

## 试玩与验证

直接打开单独提供的 member-06.html 试玩，或在本包根目录执行 `python3 -m http.server 8766 --bind 127.0.0.1`，访问 `http://127.0.0.1:8766/game/member06-graduation.html`。目录版使用原生 ES 模块，须通过 HTTP(S) 访问。不需要安装依赖。单文件版可离线双击。

默认从地图开始。可在 Your name 输入名字，印在档案和最终报告上。点击右下角 Graduation Hall 及 Enter Chapter，或关地图回到书页。在网址末尾添加 #stage 可直达书页。依次点发光的学士帽、舞台和证书，也可用底部按钮或 Tab 和 Enter。拖动绘本可微调视角，Reset view 只重置视角。声音默认关闭。下拉选项的数字是模拟可疑度。刷新或更换选项会清空本次预览。可随时用 Motion 控制动态效果。手机窄屏通过两个页签切换档案与结果。

| 预览 | 应见内容 |
| --- | --- |
| Academic · 35 | The Academic Weapon，5 张卡，毕业章和证书，GPA 3.48 |
| CEO · 75 | The Delulu CEO，图书馆为参与章 |
| Coffee · 62 | The Caffeine Addict，喝过 3 次咖啡 |
| Safe · 99 | The Bare Minimum Student，仍可领取证书 |
| Check · 100 | 前两步照常。点证书时才识破，拒发证书和毕业章，右页为 Campus Incident Report |
| Library · 100 | 来自 04 的参与记录。可直接上台触发通报，或先在地图模拟补拿完整章，可疑度降至 90 后再走毕业流程 |

成功和失败分别导出 1500 × 2010 的 certificate-of-survival.png 与 campus-incident-report.png。分享调用系统文件分享能力，不支持时下载，用户取消不会自动下载。Start Another Adventure 在独立演示中回到毕业前的模拟地图。主游戏须交给 07 的 resetAll() 回到序章。

## 01 · 构图与素材

现有 createPopUpBook 项目可直接使用 [01 适配器与示例](member-06-book.md)。下列 renderStage 方案适用于自行提供书底与翻页进度的宿主，二者选一。

- `docs/graduation-scene.png` 是 1600 × 1000 的无字构图参考，展示换装后尚未登台的状态。禁止把整张参考图当成互动层。
- `docs/grad-layers.json` 导自 graduation.js 的 pieces 数组，按前后排列给出 24 层及三个热区。画布宽高比 2.08，x 为中心距左边的百分比，y 为底部折痕距顶边的百分比，width 按书宽计。局部旋转为 0°，底边开合角为 −89° 到 0°。page 为 both 的纸片已沿中缝分别裁入两页，同步折叠。01 驱动 scene.setPageProgress(t)，合上为 0，展开为 1。未完全展开时禁用点击。内置 fold() 只用于独立演示。角色登台后移到右页。
- `game/assets/images/member06/` 下的 grad-sky、grad-moon、grad-sun、grad-cloud、grad-skyline 为远景。campus-entrance.webp 复用 06 地图的红砖主楼。grad-trees 为独立树组。grad-stage 为台阶和台面，grad-flag 与 grad-lights 分别为旗帜和灯串，grad-stand 为托台。grad-award-frame 是无字竖版证书底纹。
- grad-ceremony.png 为 1254 × 1254 透明道具表。独立的 backdrop、host、flowers、certificate 图层均按原始像素框裁切显示，互不影响。定位、朝向及重用次数见 grad-layers.json。熊主持人是按本次风格制作的候选形象，待确认。01 可以复用 renderStage，也可按 JSON 还原各层。主体 SVG 和底图使用相对路径。
- 02 的 createCharacterView 负责角色，毕业服使用 grad_gown 和 mortarboard，保留 outfit.essential，只覆盖当前显示。开场帽子取自 02 的 acc_mortarboard.png，CSS 只裁出可见帽子。01 在页面进入和离开时控制统一翻页，接入时不加载 graduation-preview.js 的外壳和翻页演示。01 已控制开合时不再次调用 scene.fold()。
- 交互顺序固定。grad_cap 从左页飞到角色头上并换装，grad_stage 引导角色从左页走到右页，grad_certificate 在台上完成判定。三处物件均使用 data-object-id。舞台、帽子和卷轴是互斥热区。当前热区发光，移动期间全部禁用。
- 角色跨页走动时用统一的书面坐标系，暂停和恢复需传到 scene。光效和折叠支持系统减少动态效果设置。

## 07 · 模块接入

从 `game/` 公共入口加载 styles/member02.css 与 styles/graduation.css。在横向书面放置 position:relative 的父节点，内部覆盖一个 .g6-scenery 容器。预览层、模拟场景、测试按钮不进入主路由。01 若使用自己的渲染器，只需实现下面的 view 方法。

```js
import {createGraduation, renderStage} from './src/member06/graduation.js';
import {renderReport, bindResultActions} from './src/member06/graduation-report.js';

const scene = renderStage(root, {
  state: snapshot,
  notify: id => host.objectClicked(id),
  play: cue => host.play?.(cue)
});
const graduation = createGraduation({
  state: snapshot,
  view: scene,
  complete: result => host.complete(result),
  graduationStampId: host.graduationStampId,
  requestComment: host.requestComment
});
// 07 收到 01 的点击后，按当前章节路由。
await graduation.objectClicked(objectId);
graduation.setPaused(true);
graduation.setPaused(false);
// 07 结算后使用最新快照和已提交的 ending，保留最后的角色图层直到档案绘制结束。
const file = await renderReport({
  state: latest, ending: latest.ending, avatar: scene.dom.actor,
  art: name => './assets/images/' + name, archive, documentPage
});
const unbind = bindResultActions({
  file, save, share, again, status, resetAll: () => host.resetAll()
});
// 在离开对应页面时清理
unbind();
graduation.destroy();
```

host、snapshot、latest、root、objectId 和按钮由接入方提供，archive 与 documentPage 是 canvas。示例中各阶段由实际事件触发。组件只读传入的共享快照。07 若从地图回看已完成的毕业章节，应直接用已存的 ending 渲染档案，不再次调用 complete，不再次请求评语。回看时省略 avatar 即自动调用 02 的角色渲染器还原礼服和 happy 或 nervous 表情，完成后释放。01 若自行渲染，view 需要实现 enable(id 或 null)、dress()、walk()、verdict(graduated)、pause(flag)、destroy()，三个动画函数返回 Promise。

一次性提交 chapter 4，outcome 在两种结果下均为 success，statsDelta 为空对象，inventoryAdd 为空数组，moduleData.ending 含 personality、graduated、identityExposed、survivalGPA、fictionalDegree、graduationComment。暴露的 stampsAdd 恒为空，成功时仅提交明确提供且本局未持有的毕业章 ID。demo_graduation 只在独立试玩使用，不应作为正式 ID。组件未对接全局存档，07 负责校验、去重、暂停及全局重置。

## 05、07 · 待确认的口径

1. 优先级按文档。仅点证书时按封顶后的可疑度判定 100。其次为 Delulu ≥ 65 且创业突出，Academic ≥ 70 且图书馆成功，coffeeUsed ≥ 2，最后为保底人格。失败时 v0.4 所需的 Definitely Not a Student 等字段仅用于数据兼容。展示层为 Incident File 和 Campus Incident Report。页面、读屏、分享和下载均不显示失败人格、虚拟专业、GPA 或评语。图书馆完整章优先于参与章。无印章时要求 library.completed 且收齐 5 张。
2. 试玩暂定创业突出要求第三题为 delulu 且全部三题至少两题为 delulu。05 的固定题分别以 B、C、B 表示 delulu，自由回答优先读取 categories，照填可回退到 grades[].matched。未记录分类时不猜测玩家输入。第三题 creative 表现记作 Creative pitch。创业突出阈值待 05 和 07 确认。
3. GPA 采用 4 × (学术值 / 100 × 0.4 + 任务完成度 × 0.4 + (1 − 可疑度 / 100) × 0.2)。试玩暂定任务完成度 = (图书馆卡数 / 5 + 商学院已答题数 / 3) / 2。数值保留两位小数，失败通报不展示 GPA。
4. 评语请求为可选的 requestComment(payload, {signal})，05 的 server/member05.mjs 已声明该路由，07 确认服务可用后可将 graduation.js 导出的 requestGraduationComment 传给该参数，默认 POST 到 /api/graduation。自定义地址由 07 注入适配函数。离线试玩不启用该请求。只发送 playerName、personality、stats 和 highlights。只接收有效长度的 fictionalDegree、graduationComment，无法改变分数、人格和状态。默认超时 8 秒，用预设专业和评语兜底。暴露不调用 AI。通报用本局记录和虚构的礼堂核验情节，未声称存在逐次加分日志。

## 验收范围

如需复测逻辑，可在本包根目录使用 Node.js 24 执行 `node docs/grad-tests.mjs`。试玩无需 Node.js。素材出处和授权说明见 [CREDITS.md](../game/assets/CREDITS.md)。

目录版和内嵌 HTML 在 Chrome 下检查 13 种窗口尺寸，覆盖 320 × 568 至 1920 × 1080 及手机横屏。浏览器测试覆盖首屏布局、点击与触屏仿真、切换案例、五种人格、两类 PNG 下载、窄屏双页切换及本地重玩。关闭原生文件分享能力后验证下载回退。模块测试覆盖冻结输入、越序、重复提交、已完成回看、暂停期间不提交、退出、API 超时与失败、AI 越权字段忽略。01 绘本测试和 02–06 连续试玩分别通过，详见 [验收记录](member-06.md)。尚待实体设备、系统原生分享面板、线上模型及 07 正式主控验收。

## 合并范围

完整复现包中包含 02 的部分依赖和 03 底座。实际合并范围见 [本次交付](member-06.md)。请勿将模拟快照写入正式游戏。
