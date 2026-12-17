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
  - **Paper-Doll Overlays (`1024×1024` transparent PNG, pixel-aligned to `nailong_base.png`)**:
    - Clothing: `outfit_hoodie.png`, `outfit_shirt.png`, `outfit_suit.png`, `outfit_grad_gown.png` (Member 06)
    - Accessories: `acc_glasses.png`, `acc_headphones.png`, `acc_cap.png`, `acc_mortarboard.png` (Member 06)
    - Essentials: `item_backpack.png` (`zOrder: "back"`), `item_textbook.png`, `item_coffee.png`, `item_laptop.png`
  - **Standalone Props (`512×512` transparent PNG)**:
    - `prop_backpack.png`, `prop_textbook.png`, `prop_coffee.png`, `prop_laptop.png`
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
