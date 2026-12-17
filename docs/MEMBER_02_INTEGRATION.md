# Member 02 Integration Guide — Nai Long Character, Wardrobe & Chapter 01 Dressing Room

## 1. Delivered Files
- **Code (ES Modules, zero-build compatible)**:
  - `game/src/member02/index.js` — public exports
  - `game/src/member02/catalog.js` — `EXPRESSIONS`, `WARDROBE_CATALOG`, `SHARED_SPECIAL_ITEMS` (incl. Graduation Gown & Mortarboard for Member 06)
  - `game/src/member02/character.js` — `createCharacterView(container, options)` shared paper-doll standee renderer
  - `game/src/member02/dressing-room.js` — `mountDressingRoom(container, options)` Chapter 01 Dressing Room module
  - `game/src/member02/student-id-card.js` — `renderStudentIDCard(container, options)` Fictional Student ID Card
  - `game/src/member02/ch01-interactions.js` — `CH01_SCENE_MANIFEST` & `handleCh01Hotspot(objectId, state, handlers)`
  - `game/src/member02/state-adapter.js` — `createInitialGameState()`, `settleDressingRoom()`, `createPlaceholderAdapter()`
- **Styles**: `game/styles/member02.css`
- **Standalone Preview**: `game/member02-preview.html`
- **Assets** (`game/assets/images/`, all lowercase PNG):
  - **Character & Expressions (`1024×1024` transparent PNG, unified bottom baseline `y=944px`)**:
    - `nailong_character_sheet.png` (4-view reference sheet)
    - `nailong_base.png`
    - `nailong_happy.png`, `nailong_proud.png`, `nailong_confused.png`, `nailong_nervous.png`, `nailong_sleepy.png`, `nailong_drowsy.png`, `nailong_asleep.png`, `nailong_surprised.png`
  - **Paper-Doll Overlays (`1024×1024` transparent PNG, pixel-fitted to all 9 Nai Long expressions)**:
    - Clothing: `outfit_<id>_<expr>.png` (`hoodie`, `shirt`, `suit`, `grad_gown` × all 9 expressions, plus canonical `outfit_<id>.png` aliases) — covers full torso/arms with cuffs and cast seam shadows while leaving the exact hands emerging cleanly from `nailong_<expr>.png`
    - Accessories: `acc_glasses.png`, `acc_headphones.png`, `acc_cap.png`, `acc_mortarboard.png` (Member 06)
    - Essentials: `item_backpack.png` (`zOrder: "back"`), `item_textbook.png`, `item_coffee.png`, `item_laptop.png` (grounded companion standee props beside Nai Long's feet, conflict-free across all 9 expressions)
  - **Standalone Props & Card Thumbnails (`512×512` transparent PNG)**:
    - `prop_backpack.png`, `prop_textbook.png`, `prop_coffee.png`, `prop_laptop.png`, `prop_hoodie.png`, `prop_shirt.png`, `prop_suit.png`, `prop_glasses.png`, `prop_headphones.png`, `prop_cap.png`
  - **Chapter 01 Pop-Up Assets & Concept**:
    - `ch01_campus_entrance_concept.png` (`1600×1000`, 16:10 concept)
    - `ch01_hku_building.png`, `ch01_clock_tower.png`, `ch01_campus_greenery.png`, `ch01_clothing_rack.png`, `ch01_mirror.png`, `ch01_desk.png`

---

## 2. Handoff for Member 01 (Pop-Up Book Assembly)
Import `CH01_SCENE_MANIFEST` and `handleCh01Hotspot` from `game/src/member02/ch01-interactions.js`:
- **Interactive Object IDs** (highlight with `#D6A94F` gold outline during interaction):
  - `ch01_clothing_rack` (right page) → triggers `onOpenDressingRoom(state)`
  - `ch01_mirror` (right page) → triggers `onDialogue({ speaker, expression, text })` reacting to current outfit
  - `ch01_backpack` (right page) → triggers `onDialogue(...)` showing prep pack tips
- All Chapter 01 buildings/furniture include bottom fold tabs and `foldAxis: "bottom-edge"` metadata in `CH01_SCENE_MANIFEST`.

---

## 3. Handoff for Member 04 (Library) & Member 06 (Graduation)
Use `createCharacterView(container, { expression, outfit, assetBasePath })`:
- **Member 04 (Library)**: Switch `expression` across `'base'`, `'sleepy'`, `'drowsy'`, `'asleep'`, `'surprised'`. Check `state.inventory.includes('library_bonus_coffee')` (or `state.outfit.essential === 'coffee'`) to grant **+1 extra coffee**!
- **Member 06 (Graduation)**: Render Nai Long in graduation attire via:
  ```js
  createCharacterView(el, {
    expression: 'proud',
    outfit: { clothing: 'grad_gown', accessory: 'mortarboard', essential: state.outfit?.essential }
  });
  ```

---

## 4. Handoff for Member 07 (Shared Framework & State Integration)
Mount Dressing Room inside your chapter router/modal:
```js
import { mountDressingRoom } from './member02/index.js';

const controller = mountDressingRoom(containerEl, {
  state: globalStore.getState(),
  assetBasePath: './assets/images',
  onCommitState: (nextState, result) => {
    globalStore.setState(nextState);
  },
  onComplete: (finalState) => {
    router.openMap(finalState);
  },
  onBackToBook: () => {
    router.closeModal();
  }
});
```
**State Rules Enforced**:
- `settleDressingRoom` applies outfit stat deltas **only once** (`!state.progress.completedChapters.includes(1)`).
- Clamps all stats (`suspicion`, `academic`, `social`, `energy`, `delulu`) to `[0, 100]`.
- Adds `'campus_entrance'` to `progress.campusStamps`, appends `1` to `progress.completedChapters`, and unlocks `2` (Library) in `progress.unlockedChapters`.
- Re-entering Chapter 01 updates `playerName` and `outfit` visually without re-granting stats or stamps.


## v0.4 换装结算修复


以 02 分支 9022c9d 为基线。02 上传包已修正 game/src/member02/state-adapter.js 与 dressing-room.js，保留共享接口。换装阶段可疑值上限为 100，身份只在毕业典礼判定。旧档重新确认时清除中途误标，保留已结算的毕业结果。

已测试 99、100、105、重进确认、旧存档与毕业结果保留。浏览器注入 100 的本地测试中，学生证生成，图书馆解锁，暴露回调 0 次，继续回调 1 次。后续完整毕业关卡仍需在全组游戏内验收。

