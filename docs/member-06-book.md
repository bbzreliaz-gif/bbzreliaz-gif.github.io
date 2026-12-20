# 接入 01 的外部绘本

适用版本为 main 的 member01-external-book，提交 b182e08。先把各模块的 game 内容合入同一运行目录。保留 01、02 样式、06 的 graduation.css 和 campus-map.css，加载 06 的经典脚本 campus-map.js。HTML 入口采用 UTF-8。用于 01 的场景清单在 [grad-page-layout.json](../game/assets/levels/grad-page-layout.json)，position 和 scale 相对单页。图片以 game/assets/images 为根目录。

以下示例在 07 的路由层使用。host 代表组内提供的状态与事件处理函数。通过静态服务器访问。独立试玩外壳、模拟进度、组员的预览页都不放进公共入口。

```js
import {createPopUpBook, SCENE_MANIFEST} from './src/member01/index.js';
import {bookScenes,bindBookGraduation,bindBookReport} from './src/member06/graduation-book.js';
import {requestGraduationComment} from './src/member06/graduation.js';

const layout=await fetch('./assets/levels/grad-page-layout.json').then(r=>r.json());
const binding=bookScenes(SCENE_MANIFEST,layout);
let chapter,release;
const book=createPopUpBook(container,{
  state:host.getSnapshot(),scenes:binding.scenes,
  activeHotspotsFor(scene,n){
    return n===4?['grad_cap']:scene.objects.filter(o=>o.interactive).map(o=>o.event);
  },
  handlers:{
    objectClicked(id){
      if(book.chapter===4)return chapter?.objectClicked(id);
      return host.objectClicked(id);
    },
    pageTurnDone(n){
      host.pageTurnDone(n);
      if(n===4)chapter=bindBookGraduation(book,{
        state:host.getSnapshot(),graduationStampId:host.graduationStampId,
        requestComment:host.aiEnabled?requestGraduationComment:undefined,
        complete:async result=>{
          await host.complete(result);
          await openResult();
        }
      });
    },
    toolbarAction:action=>host.toolbarAction(action)
  }
});

async function openResult(){
  chapter?.destroy();
  chapter=null;
  release?.();
  const data=await binding.prepareReport(host.getSnapshot());
  if(await book.go(5)){
    binding.labelReport(book);
    release=bindBookReport(book,{file:data.file,resetAll:()=>host.resetAll()});
  }
}
```

- 先由 07 校验第三章已完成，更新 book.setState，再走 book.go(4)。确认 pageTurnDone(4) 后才接收物件点击。若已完成第 4 章，从地图直接调用 openResult()。第 5 页只是 01 的报告页，无新解锁、印章或第二次 complete。
- activeHotspotsFor 中仅初始帽子点亮。物件点击与底部提示均触发同一个 objectClicked，07 只需注册一处。右上地图开启时调用 chapter?.setPaused(true)，关闭后按实际暂停状态恢复。转场期间拒绝新请求。07 的通用翻页和提示按钮处理须跳过 4、5 两页，避免越过毕业判定。
- host.complete 要先保存结果和去重，再返回。若公共层已安排到报告的翻页，将 openResult 移到该处，保留一次 book.go(5)。在离开报告、离开进行中的毕业章或重置时清理 release?.() 和 chapter?.destroy()，整本书卸载时调用 binding.destroy() 与 book.destroy()。
- 01 已提供书页、折叠和翻页。适配器按清单在 01 克隆物件前裁好布景和证书，在报告页用 Canvas 生成两张本局页面。报告按钮复用绘本下栏。无需再次调用 renderStage 或 fold。若 01 使用自定义底座，另见 [通用接口](member-06-graduation.md)。
- 使用真实 01 代码分别测试 3 → 4 → 5 和返回 3，99 与 100 的档案重建、导出与重玩回调通过。测试只在本机拦截 /api/graduation，未调用付费模型。07 仍须完成全局存档、主路由、权限和后端部署。
