# 03 序章与 02 连续试玩

在项目根目录运行 `python3 -m http.server 8766 --bind 127.0.0.1`，打开 http://127.0.0.1:8766/game/member03-preview.html 。刷新从序章重玩。无需构建。

## 01 跨页构图

以试玩首屏作为动态构图参考。相对 .spread 左上角，左页 prologue_book 中心约 (41%, 75%)，右页 prologue_signpost 中心约 (74%, 66%)。按实际按钮边界命中。game/assets/images/prologue-*.png 共十张独立图层（含 prologue-atlas.png 绘本底座）。位置和底边折叠轴见 game/styles/member03.css。角色用 02 的 createCharacterView，序章无服装。点击教科书后按 Next 推进，文字播放中可点 Show line 补全。第三句结束后开启路牌。

## 07 接入

从 game/src/member03/prologue.js 导入 mountPrologue。入口位于 game/ 下，加载 styles/member02.css 与 styles/member03.css，传入带 story03 类的空容器。调用 mountPrologue(root, {complete})，返回 setPaused(boolean) 和 destroy()。完成时仅调用一次 complete({chapter: 0, outcome: 'success'})。无属性增减、物品、印章或进度写入。外层负责记录进度及翻页。

game/src/member03/preview.js 为本地演示，使用独立内存状态、02 的场景事件与原换装模块。正式接入由 01 和 07 替换演示外层。地图按钮当前显示第一章完成信息，可返回绘本。尚未接入全组地图、存档及后续关卡。

## 试玩记录

浏览器窄屏实测初始路牌禁用、捡书和三句对话、路牌翻页、镜子与背包反馈、衣架进入空白穿搭、卫衣结算及学生证。返回绘本后镜子识别卫衣。未在实体手机测试。

## 增强交互

保留 game/src/member03/details.js。点奶龙可打招呼，点课本或拖到奶龙身上可捡书，对话期间点奶龙也能推进。声音默认关闭。校园镜子展示当前造型，背包分类可进入换装室对应标签。试玩状态仅在本页有效，刷新重新开始。

## 绘本转场

试玩外层使用 turn.js 在约 2.1 秒内完成双向翻页，翻动页和附着物共用同一个变换，前后场景沿竖向折痕同步开合。第三句完成后可点路牌或点按、向左拖动右下角按钮。校园页、换装室和学生证页的 ← Prologue 返回捡书起点，已确认的穿搭保存在本局。金色光晕标记可点击的书、路牌、衣架、镜子和背包。拖动绘本调整视角，Reset view 回正。点按太阳、树木和建筑可触发纸片回弹。只有首次打开播放入场动画，前后翻页时素材跟随书脊旋转，落定后仅保留场景微动。系统开启减少动态效果时直接切换。正式接入时由 01 接管翻页。

## 分包接入

把 03 包的 game 和 docs 放在仓库根目录，保留内部路径。03 使用 02 包提供的 game/src/member02、game/styles/member02.css 和角色、校园素材。两个包在同一版本汇合后，打开 game/member03-preview.html 验收。换装满值修复随 02 上传，共用署名表由 02 包维护。

## 素材署名

序章的十张 prologue-*.png 由 OpenAI ImageGen 根据团队提供的参考素材生成。角色和第一章素材由 02 提供。
