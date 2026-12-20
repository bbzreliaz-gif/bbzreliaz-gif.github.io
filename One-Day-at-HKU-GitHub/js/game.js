(()=>{
'use strict';

// Relative URLs keep root sites, project sites and local folders interchangeable.
const vectors = Object.fromEntries(Object.entries(paperArt).map(([key, svg]) =>
  [key, 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)]
));
function artURL(file) {
  const name = file.split('/').pop();
  if (name.endsWith('.svg')) return vectors[name];
  return './assets/images/' + name.replace(/[.]png$/, '.webp')
    .replace(/^(outfit_(?:grad_gown|suit|shirt|hoodie))[.]webp$/, '$1_base.webp');
}

// 02 / catalog
const {EXPRESSIONS,WARDROBE_CATALOG,SHARED_SPECIAL_ITEMS,findWardrobeItem}=(()=>{
/**
 * Member 02 — Shared Nai Long Character, Expression & Wardrobe Catalog
 * Strictly conforms to 00_READ_FIRST.md & Member 02 brief.
 */

const EXPRESSIONS = Object.freeze([
  { id: 'base', label: 'Neutral', file: 'nailong_base.png' },
  { id: 'happy', label: 'Happy & Excited', file: 'nailong_happy.png' },
  { id: 'proud', label: 'Overconfident & Proud', file: 'nailong_proud.png' },
  { id: 'confused', label: 'Confused', file: 'nailong_confused.png' },
  { id: 'nervous', label: 'Nervous', file: 'nailong_nervous.png' },
  { id: 'sleepy', label: 'Sleepy', file: 'nailong_sleepy.png' },
  { id: 'drowsy', label: 'Almost Asleep', file: 'nailong_drowsy.png' },
  { id: 'asleep', label: 'Completely Asleep', file: 'nailong_asleep.png' },
  { id: 'surprised', label: 'Surprised & Embarrassed', file: 'nailong_surprised.png' }
]);

const WARDROBE_CATALOG = Object.freeze({
  clothing: [
    {
      id: 'hoodie',
      name: 'University Hoodie',
      category: 'clothing',
      file: 'outfit_hoodie.png',
      happyFile: 'outfit_hoodie_happy.png',
      iconFile: 'prop_hoodie.png',
      zOrder: 'torso',
      statDelta: { suspicion: -5 },
      badgeText: 'Suspicion -5',
      description: 'Academic navy fleece with a crest. Effortlessly reads "sleep-deprived sophomore".',
      reactionExpression: 'happy',
      mirrorComment: 'Instant campus camouflage. Nobody questions someone in an oversized navy hoodie.'
    },
    {
      id: 'shirt',
      name: 'Casual Shirt',
      category: 'clothing',
      file: 'outfit_shirt.png',
      happyFile: 'outfit_shirt_happy.png',
      iconFile: 'prop_shirt.png',
      zOrder: 'torso',
      statDelta: {},
      badgeText: 'Cosmetic Only',
      description: 'Crisp ivory button-down with sandstone cuffs and a tucked pen. Clean, approachable, delightfully ordinary.',
      reactionExpression: 'base',
      mirrorComment: 'Neat and tidy! You almost look ready for an 8:30 AM tutorial.'
    },
    {
      id: 'suit',
      name: 'Business Suit',
      category: 'clothing',
      file: 'outfit_suit.png',
      happyFile: 'outfit_suit_happy.png',
      iconFile: 'prop_suit.png',
      zOrder: 'torso',
      statDelta: { delulu: 15 },
      badgeText: 'Delulu +15',
      description: 'Sharp academic navy blazer and brick-red tie. Maximum Business School main-character energy.',
      reactionExpression: 'proud',
      mirrorComment: 'Wait... do you own a startup, or did you just read Chapter 1 of Marketing?'
    }
  ],
  accessory: [
    {
      id: 'glasses',
      name: 'Round Glasses',
      category: 'accessory',
      file: 'acc_glasses.png',
      iconFile: 'prop_glasses.png',
      zOrder: 'head',
      statDelta: { academic: 10 },
      badgeText: 'Academic +10',
      description: 'Antique-gold round frames. Instantly adds +40% scholarly credibility.',
      reactionExpression: 'confused',
      mirrorComment: 'Everything looks sharper—and somehow your posture feels more intellectual.'
    },
    {
      id: 'headphones',
      name: 'Headphones',
      category: 'accessory',
      file: 'acc_headphones.png',
      iconFile: 'prop_headphones.png',
      zOrder: 'head',
      statDelta: { social: -5 },
      badgeText: 'Social -5',
      description: 'Muted navy over-ear armor. Signals "do not ask me about the reading".',
      reactionExpression: 'base',
      mirrorComment: 'Lo-fi beats on, awkward hallway conversations off.'
    },
    {
      id: 'cap',
      name: 'Baseball Cap',
      category: 'accessory',
      file: 'acc_cap.png',
      iconFile: 'prop_cap.png',
      zOrder: 'head',
      statDelta: {},
      badgeText: 'Cosmetic Only',
      description: 'Heritage brick cap that keeps low-profile dinosaur foreheads incognito.',
      reactionExpression: 'happy',
      mirrorComment: 'Pull the brim slightly lower and walk briskly. Classic.'
    }
  ],
  essential: [
    {
      id: 'backpack',
      name: 'Backpack',
      category: 'essential',
      file: 'item_backpack.png',
      iconFile: 'prop_backpack.png',
      zOrder: 'back',
      statDelta: {},
      badgeText: 'Cosmetic Only',
      description: 'Canvas paper backpack roomy enough for snacks and questionable disguises.',
      reactionExpression: 'happy',
      mirrorComment: 'Shoulder straps secure! Now your hands are free for dramatic gestures.'
    },
    {
      id: 'textbook',
      name: 'Marketing Textbook',
      category: 'essential',
      file: 'item_textbook.png',
      iconFile: 'prop_textbook.png',
      zOrder: 'front',
      statDelta: { academic: 10 },
      badgeText: 'Academic +10',
      description: 'The sacred brick-red tome that started this entire one-day HKU adventure.',
      reactionExpression: 'confused',
      mirrorComment: 'Holding it visibly at chest level radiates "I definitely belong in this lecture."'
    },
    {
      id: 'coffee',
      name: 'Coffee',
      category: 'essential',
      file: 'item_coffee.png',
      iconFile: 'prop_coffee.png',
      zOrder: 'front',
      statDelta: { energy: 15 },
      extraEffects: { libraryBonusCoffee: 1 },
      badgeText: 'Energy +15 · +1 Library Coffee',
      description: 'Warm takeaway cup. Boosts Energy now and grants +1 extra coffee in the Library!',
      reactionExpression: 'happy',
      mirrorComment: 'Caffeinated and upright. That 15-second Library sprint won’t know what hit it.'
    },
    {
      id: 'laptop',
      name: 'Laptop',
      category: 'essential',
      file: 'item_laptop.png',
      iconFile: 'prop_laptop.png',
      zOrder: 'front',
      statDelta: {},
      badgeText: 'Cosmetic Only',
      description: 'Folded cardstock laptop—ready to open 47 tabs and nod thoughtfully.',
      reactionExpression: 'proud',
      mirrorComment: 'Nothing says university student quite like carrying an open laptop everywhere.'
    }
  ]
});

// Shared assets delivered by Member 02 for Member 06 (Graduation) and Member 04 (Library)
const SHARED_SPECIAL_ITEMS = Object.freeze({
  grad_gown: {
    id: 'grad_gown',
    name: 'Graduation Gown',
    category: 'clothing',
    file: 'outfit_grad_gown.png',
    happyFile: 'outfit_grad_gown_happy.png',
    zOrder: 'torso',
    description: 'Deep academic navy & heritage brick stole graduation gown (for Chapter 04).'
  },
  mortarboard: {
    id: 'mortarboard',
    name: 'Graduation Mortarboard',
    category: 'accessory',
    file: 'acc_mortarboard.png',
    zOrder: 'head',
    description: 'Flat cardstock mortarboard with antique gold tassel (for Chapter 04).'
  }
});

function findWardrobeItem(category, id) {
  if (!id) return null;
  if (SHARED_SPECIAL_ITEMS[id]) return SHARED_SPECIAL_ITEMS[id];
  const list = WARDROBE_CATALOG[category] || [];
  return list.find((item) => item.id === id) || null;
}

return {EXPRESSIONS,WARDROBE_CATALOG,SHARED_SPECIAL_ITEMS,findWardrobeItem};})();

// 02 / character
const {createCharacterView}=(()=>{
/**
 * Member 02 — Shared Paper-Doll Character Component
 * Renders the unified Nai Long cardstock standee with pixel-fitted expression-matched
 * clothing, aligned head accessories, and pose-aware held essentials.
 * Reusable across Prologue (03), Dressing Room (02), Library (04),
 * Business School (05), and Graduation (06).
 */


function getExpressionId(expressionId) {
  const found = EXPRESSIONS.find((e) => e.id === expressionId);
  return found ? found.id : 'base';
}

function getExpressionFile(expressionId) {
  const found = EXPRESSIONS.find((e) => e.id === expressionId);
  return found ? found.file : 'nailong_base.png';
}

function getClothingFile(clothingItem, expressionId) {
  if (!clothingItem?.file) return null;
  const expr = getExpressionId(expressionId);
  return clothingItem.file.replace(/\.png$/, `_${expr}.png`);
}

// Pixel-measured head/eye offsets relative to nailong_base.png (midpoint 472.5, 216)
const HEAD_OFFSET_BY_EXPRESSION = Object.freeze({
  base: { x: 0, y: 0, rot: 0 },
  happy: { x: -0.55, y: -0.65, rot: 0 },
  proud: { x: 1.75, y: 0.95, rot: 0 },
  confused: { x: 1.15, y: 0.45, rot: -5.5 },
  nervous: { x: 0.25, y: -0.1, rot: 0 },
  sleepy: { x: 0.05, y: 1.1, rot: 0 },
  drowsy: { x: -1.0, y: 1.5, rot: -3.0 },
  asleep: { x: -1.5, y: 1.75, rot: -5.5 },
  surprised: { x: 0.4, y: -0.1, rot: 0 }
});

// Grounded companion props (coffee, textbook, laptop) stand beside Nai Long's feet on the same baseline across all 9 expressions.

/**
 * Mounts an interactive layered Nai Long paper standee into `container`.
 * Returns a controller with `update({ expression, outfit, tilt, shadow })` and `destroy()`.
 */
function createCharacterView(container, options = {}) {
  const assetBasePath = (options.assetBasePath || './assets/images').replace(/\/$/, '');
  let currentState = {
    expression: options.expression || 'base',
    outfit: {
      clothing: options.outfit?.clothing || null,
      accessory: options.outfit?.accessory || null,
      essential: options.outfit?.essential || null
    },
    tilt: options.tilt || 'idle', // 'idle' | 'left' | 'right' | 'bounce'
    showShadow: options.showShadow !== false,
    alt: options.alt || 'Nai Long paper standee'
  };

  const root = document.createElement('div');
  root.className = 'nl-character-stage';
  root.setAttribute('role', 'img');
  root.setAttribute('aria-label', currentState.alt);

  const shadowEl = document.createElement('div');
  shadowEl.className = 'nl-character-shadow';

  const standeeEl = document.createElement('div');
  standeeEl.className = 'nl-character-standee';

  function makeLayer(layerClass) {
    const img = document.createElement('img');
    img.className = `nl-layer ${layerClass}`;
    img.draggable = false;
    img.alt = '';
    return img;
  }

  const backEssentialImg = makeLayer('nl-layer-back');
  const bodyImg = makeLayer('nl-layer-body');
  const clothingImg = makeLayer('nl-layer-clothing');
  const accessoryImg = makeLayer('nl-layer-accessory');
  const frontEssentialImg = makeLayer('nl-layer-front');

  standeeEl.append(
    backEssentialImg,
    bodyImg,
    clothingImg,
    accessoryImg,
    frontEssentialImg
  );
  root.append(shadowEl, standeeEl);
  container.innerHTML = '';
  container.appendChild(root);

  function setImgSrc(imgEl, filename) {
    if (!filename) {
      imgEl.removeAttribute('src');
      imgEl.hidden = true;
      return;
    }
    const targetSrc = artURL(filename);
    if (imgEl.getAttribute('src') !== targetSrc) {
      imgEl.src = targetSrc;
    }
    imgEl.hidden = false;
  }

  function applyRender() {
    shadowEl.hidden = !currentState.showShadow;

    standeeEl.dataset.tilt = currentState.tilt;
    standeeEl.dataset.expression = currentState.expression;

    setImgSrc(bodyImg, getExpressionFile(currentState.expression));

    const clothingItem = findWardrobeItem('clothing', currentState.outfit.clothing);
    const accessoryItem = findWardrobeItem('accessory', currentState.outfit.accessory);
    const essentialItem = findWardrobeItem('essential', currentState.outfit.essential);

    setImgSrc(clothingImg, getClothingFile(clothingItem, currentState.expression));
    setImgSrc(accessoryImg, accessoryItem?.file || null);

    const headOffset = HEAD_OFFSET_BY_EXPRESSION[currentState.expression] || { x: 0, y: 0, rot: 0 };
    accessoryImg.style.transformOrigin = '47% 21%';
    accessoryImg.style.transform = `translate(${headOffset.x}%, ${headOffset.y}%) rotate(${headOffset.rot}deg)`;

    if (essentialItem?.zOrder === 'back') {
      setImgSrc(backEssentialImg, essentialItem.file);
      setImgSrc(frontEssentialImg, null);
    } else {
      setImgSrc(backEssentialImg, null);
      setImgSrc(frontEssentialImg, essentialItem?.file || null);
    }
    frontEssentialImg.style.transform = '';
  }

  applyRender();

  return {
    element: root,
    update(patch = {}) {
      currentState = {
        ...currentState,
        ...patch,
        outfit: patch.outfit
          ? { ...currentState.outfit, ...patch.outfit }
          : currentState.outfit
      };
      applyRender();
    },
    pulseTilt(direction = 'right') {
      standeeEl.dataset.tilt = direction;
      window.setTimeout(() => {
        if (standeeEl.isConnected) {
          standeeEl.dataset.tilt = 'idle';
        }
      }, 420);
    },
    destroy() {
      root.remove();
    }
  };
}

return {createCharacterView};})();

// 02 / state-adapter
const {CHAPTER_ID_DRESSING_ROOM,CHAPTER_ID_LIBRARY,CAMPUS_STAMP_ENTRANCE,createInitialGameState,cloneState,clampStat,getSuspicionTier,computeOutfitDelta,settleDressingRoom,createPlaceholderAdapter}=(()=>{
/**
 * Member 02 — Replaceable State & Navigation Interface
 * Matches the exact canonical JSON state schema in 00_READ_FIRST.md Section 5.
 * When Member 07 provides the shared global store/router, pass a custom adapter
 * implementing { getState, setState, openMap, onIdentityExposed }.
 */


const CHAPTER_ID_DRESSING_ROOM = 1;
const CHAPTER_ID_LIBRARY = 2;
const CAMPUS_STAMP_ENTRANCE = 'campus_entrance';

function createInitialGameState() {
  return {
    playerName: 'Nai Long',
    outfit: {
      clothing: null,
      accessory: null,
      essential: null
    },
    stats: {
      suspicion: 10,
      academic: 20,
      social: 20,
      energy: 70,
      delulu: 30
    },
    progress: {
      currentChapter: 0,
      unlockedChapters: [0, 1],
      completedChapters: [],
      campusStamps: []
    },
    inventory: [],
    library: {
      cardsCollected: 0,
      sleepEpisodes: 0,
      coffeeUsed: 0,
      completed: false
    },
    businessSchool: {
      answers: [],
      categories: [],
      feedback: [],
      completed: false
    },
    ending: {
      personality: null,
      graduated: false,
      identityExposed: false,
      survivalGPA: null,
      fictionalDegree: null,
      graduationComment: null
    }
  };
}

function cloneState(state) {
  return JSON.parse(JSON.stringify(state));
}

function clampStat(val) {
  return Math.max(0, Math.min(100, Math.round(val)));
}

function getSuspicionTier(suspicion) {
  if (suspicion >= 60) return { tier: 'warning', label: 'WARNING', color: '#BC5847' };
  if (suspicion >= 30) return { tier: 'suspicious', label: 'SUSPICIOUS', color: '#D6A94F' };
  return { tier: 'safe', label: 'SAFE', color: '#74886A' };
}

/**
 * Computes stat delta for a given outfit selection without mutating state.
 */
function computeOutfitDelta(outfit) {
  const delta = { suspicion: 0, academic: 0, social: 0, energy: 0, delulu: 0 };
  const slots = [
    ['clothing', outfit?.clothing],
    ['accessory', outfit?.accessory],
    ['essential', outfit?.essential]
  ];
  for (const [category, id] of slots) {
    const item = findWardrobeItem(category, id);
    if (!item || !item.statDelta) continue;
    for (const [key, amount] of Object.entries(item.statDelta)) {
      delta[key] = (delta[key] || 0) + amount;
    }
  }
  return delta;
}

/**
 * One-time Chapter 01 settlement per 00_READ_FIRST.md rules:
 * - Applies outfit stat modifiers ONCE (when Chapter 1 is not yet in completedChapters).
 * - Clamps all stats to [0, 100].
 * - Grants campus_entrance stamp, completes Chapter 1, unlocks Chapter 2 (Library).
 * - Updates inventory (incl. library coffee bonus flag if Coffee essential selected).
 * - Safe on re-entry: updates playerName & outfit appearance without re-awarding stats/stamps.
 */
function settleDressingRoom(currentState, { playerName, outfit }) {
  const next = cloneState(currentState || createInitialGameState());
  const cleanName = String(playerName || '').trim() || 'Nai Long';
  const alreadySettled = next.progress.completedChapters.includes(CHAPTER_ID_DRESSING_ROOM);

  next.playerName = cleanName;
  next.outfit = {
    clothing: outfit?.clothing || null,
    accessory: outfit?.accessory || null,
    essential: outfit?.essential || null
  };

  let appliedDelta = { suspicion: 0, academic: 0, social: 0, energy: 0, delulu: 0 };

  if (!alreadySettled) {
    appliedDelta = computeOutfitDelta(next.outfit);
    for (const [key, amount] of Object.entries(appliedDelta)) {
      next.stats[key] = clampStat((next.stats[key] ?? 0) + amount);
    }

    if (!next.progress.completedChapters.includes(CHAPTER_ID_DRESSING_ROOM)) {
      next.progress.completedChapters.push(CHAPTER_ID_DRESSING_ROOM);
    }
    if (!next.progress.unlockedChapters.includes(CHAPTER_ID_LIBRARY)) {
      next.progress.unlockedChapters.push(CHAPTER_ID_LIBRARY);
    }
    if (!next.progress.campusStamps.includes(CAMPUS_STAMP_ENTRANCE)) {
      next.progress.campusStamps.push(CAMPUS_STAMP_ENTRANCE);
    }
    next.progress.currentChapter = CHAPTER_ID_DRESSING_ROOM;

    // Update inventory with chosen gear (avoid duplicates)
    const inv = new Set(next.inventory || []);
    for (const id of [next.outfit.clothing, next.outfit.accessory, next.outfit.essential]) {
      if (id) inv.add(id);
    }
    if (next.outfit.essential === 'coffee') {
      inv.add('library_bonus_coffee');
    }
    next.inventory = Array.from(inv);
  }

  // v0.4: only graduation decides exposure. Repair early flags in old saves.
  next.stats.suspicion = clampStat(next.stats.suspicion);
  if (!next.ending.graduated && !next.progress.completedChapters.includes(4)) {
    next.ending.identityExposed = false;
  }

  return {
    state: next,
    alreadySettled,
    appliedDelta
  };
}

/**
 * Default localStorage-backed placeholder adapter for standalone testing
 * when Member 07's global state store is not yet mounted.
 */
function createPlaceholderAdapter(storageKey = 'hku_nailong_member02_state_v1') {
  let memoryState = createInitialGameState();
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw) memoryState = JSON.parse(raw);
  } catch {
    // ignore storage access issues
  }
  let chapterSnapshot = cloneState(memoryState);

  return {
    getState() {
      return cloneState(memoryState);
    },
    setState(nextState) {
      memoryState = cloneState(nextState);
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(memoryState));
      } catch {
        // ignore
      }
      return cloneState(memoryState);
    },
    saveChapterSnapshot() {
      chapterSnapshot = cloneState(memoryState);
    },
    retryChapter() {
      return this.setState(chapterSnapshot);
    },
    resetAll() {
      const fresh = createInitialGameState();
      chapterSnapshot = cloneState(fresh);
      return this.setState(fresh);
    },
    openMap(state) {
      return { action: 'OPEN_MAP', unlockedChapters: state.progress.unlockedChapters };
    },
    onIdentityExposed(state) {
      return { action: 'IDENTITY_EXPOSED', suspicion: state.stats.suspicion };
    }
  };
}

return {CHAPTER_ID_DRESSING_ROOM,CHAPTER_ID_LIBRARY,CAMPUS_STAMP_ENTRANCE,createInitialGameState,cloneState,clampStat,getSuspicionTier,computeOutfitDelta,settleDressingRoom,createPlaceholderAdapter};})();

// 02 / student-id-card
const {renderStudentIDCard}=(()=>{
/**
 * Member 02 — Fictional HKU Student ID Card View
 * Displays the confirmed disguise, dressed Nai Long portrait, stats,
 * Campus Entrance stamp, and explicit parody disclaimer.
 */


function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function generateFictionalIdNumber(playerName) {
  let hash = 7025;
  for (let i = 0; i < playerName.length; i += 1) {
    hash = (hash * 31 + playerName.charCodeAt(i)) % 90000;
  }
  return `HKU-FAKE-${String(10000 + hash).slice(0, 5)}`;
}

function renderStudentIDCard(container, {
  state,
  appliedDelta,
  alreadySettled = false,
  assetBasePath = './assets/images',
  onContinueToMap,
  onEditLook
}) {
  const clothingItem = findWardrobeItem('clothing', state.outfit?.clothing);
  const accessoryItem = findWardrobeItem('accessory', state.outfit?.accessory);
  const essentialItem = findWardrobeItem('essential', state.outfit?.essential);
  const suspicionInfo = getSuspicionTier(state.stats.suspicion);
  const idNumber = generateFictionalIdNumber(state.playerName);

  const deltaTags = [];
  if (appliedDelta && !alreadySettled) {
    for (const [k, v] of Object.entries(appliedDelta)) {
      if (!v) continue;
      const label = k.charAt(0).toUpperCase() + k.slice(1);
      deltaTags.push(`${label} ${v > 0 ? `+${v}` : v}`);
    }
    if (state.outfit?.essential === 'coffee') {
      deltaTags.push('+1 Library Coffee');
    }
  }

  container.innerHTML = `
    <div class="nl-id-wrapper">
      <div class="nl-id-banner">
        <span class="nl-eyebrow">CHAPTER 01 COMPLETE · DISGUISE VERIFIED</span>
        <h2 class="nl-id-headline">Ready for University!</h2>
        <p class="nl-id-sub">
          ${alreadySettled
            ? 'Look updated (existing Chapter 01 stats & stamp preserved).'
            : deltaTags.length
              ? `Outfit bonuses applied: <strong>${escapeHtml(deltaTags.join(' · '))}</strong>`
              : 'Cosmetic disguise locked in. Campus Entrance Stamp earned!'}
        </p>
      </div>

      <article class="nl-student-card" aria-label="Fictional HKU Student ID Card">
        <div class="nl-card-header">
          <div>
            <div class="nl-card-uni">PARODY UNIVERSITY PASS</div>
            <div class="nl-card-title">One Day at HKU · Student ID</div>
          </div>
          <div class="nl-card-serial">${escapeHtml(idNumber)}</div>
        </div>

        <div class="nl-card-body">
          <div class="nl-card-portrait-frame">
            <div class="nl-card-portrait-mount"></div>
            <div class="nl-stamp-seal" aria-label="Campus Entrance Stamp">
              <span>CAMPUS</span>
              <strong>ENTRANCE</strong>
              <span>STAMP #01</span>
            </div>
          </div>

          <div class="nl-card-details">
            <div class="nl-card-field">
              <span class="nl-field-label">STUDENT NAME</span>
              <div class="nl-field-value nl-field-name">${escapeHtml(state.playerName)}</div>
            </div>

            <div class="nl-card-field">
              <span class="nl-field-label">DECLARED MAJOR</span>
              <div class="nl-field-value">Undercover Marketing (1-Day Pass)</div>
            </div>

            <div class="nl-card-field">
              <span class="nl-field-label">APPROVED DISGUISE</span>
              <ul class="nl-outfit-summary">
                <li><strong>Clothing:</strong> ${escapeHtml(clothingItem?.name || 'None (Raw Dinosaur)')}</li>
                <li><strong>Accessory:</strong> ${escapeHtml(accessoryItem?.name || 'None')}</li>
                <li><strong>Essential:</strong> ${escapeHtml(essentialItem?.name || 'None')}</li>
              </ul>
            </div>

            <div class="nl-card-stats-grid">
              <div class="nl-mini-stat">
                <span>SUSPICION</span>
                <strong style="color:${suspicionInfo.color}">${state.stats.suspicion}</strong>
              </div>
              <div class="nl-mini-stat">
                <span>ACADEMIC</span>
                <strong>${state.stats.academic}</strong>
              </div>
              <div class="nl-mini-stat">
                <span>SOCIAL</span>
                <strong>${state.stats.social}</strong>
              </div>
              <div class="nl-mini-stat">
                <span>ENERGY</span>
                <strong>${state.stats.energy}</strong>
              </div>
              <div class="nl-mini-stat">
                <span>DELULU</span>
                <strong>${state.stats.delulu}</strong>
              </div>
            </div>
          </div>
        </div>

        <div class="nl-card-footer">
          <span class="nl-parody-note">
            FICTIONAL ENTERTAINMENT PROP · NOT AN OFFICIAL HKU STUDENT CARD
          </span>
          <span class="nl-unlocked-pill">Library Unlocked (Ch. 02)</span>
        </div>
      </article>

      <div class="nl-id-actions">
        ${typeof onEditLook === 'function'
          ? '<button type="button" class="nl-btn nl-btn-secondary" data-action="edit-look">Adjust Disguise</button>'
          : ''}
        <button type="button" class="nl-btn nl-btn-primary" data-action="continue-map">
          Ready for University · Open Map →
        </button>
      </div>
    </div>
  `;

  const portraitMount = container.querySelector('.nl-card-portrait-mount');
  const charView = createCharacterView(portraitMount, {
    expression: state.outfit?.clothing === 'suit' ? 'proud' : 'happy',
    outfit: state.outfit,
    assetBasePath,
    showShadow: false,
    alt: `${state.playerName} Student ID portrait`
  });

  const mapBtn = container.querySelector('[data-action="continue-map"]');
  mapBtn?.addEventListener('click', () => {
    if (typeof onContinueToMap === 'function') {
      onContinueToMap(state);
    }
  });

  const editBtn = container.querySelector('[data-action="edit-look"]');
  editBtn?.addEventListener('click', () => {
    if (typeof onEditLook === 'function') {
      onEditLook(state);
    }
  });

  return {
    destroy() {
      charView.destroy();
    }
  };
}

return {renderStudentIDCard};})();

// 02 / dressing-room
const {mountDressingRoom}=(()=>{
/**
 * Member 02 — Chapter 01 Dressing Room Module ("Fake It Till You Make It")
 * Left side: Real-time layered Nai Long paper-doll preview + mirror reaction bubble.
 * Right side: Player name input + 3 categories (Clothing, Accessory, Essential), 1 choice per category.
 * Confirm -> Applies one-time stat settlement -> Displays Fictional HKU Student ID Card -> Opens Map.
 */


const CATEGORY_TABS = [
  { id: 'clothing', label: 'Clothing', hint: 'Choose 1 outfit' },
  { id: 'accessory', label: 'Accessories', hint: 'Choose 1 accessory' },
  { id: 'essential', label: 'Student Gear', hint: 'Choose 1 essential' }
];

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function mountDressingRoom(container, options = {}) {
  const adapter = options.adapter || createPlaceholderAdapter();
  const assetBasePath = (options.assetBasePath || './assets/images').replace(/\/$/, '');

  // Read initial state from provided state or adapter
  const baseState = options.state ? cloneState(options.state) : adapter.getState();
  if (typeof adapter.saveChapterSnapshot === 'function') {
    adapter.saveChapterSnapshot();
  }

  let draftName = baseState.playerName || 'Nai Long';
  let draftOutfit = {
    clothing: baseState.outfit?.clothing || null,
    accessory: baseState.outfit?.accessory || null,
    essential: baseState.outfit?.essential || null
  };
  let activeTab = 'clothing';
  let previewExpression = 'confused';
  let previewQuote = '"Apparently, looking like a student is the first step to becoming one."';
  let activeSubView = null; // Student ID card view controller when confirmed

  const alreadySettled = (baseState.progress?.completedChapters || []).includes(CHAPTER_ID_DRESSING_ROOM);

  function getProjectedStats() {
    const baseStats = baseState.stats;
    if (alreadySettled) {
      return { projected: { ...baseStats }, delta: { suspicion: 0, academic: 0, social: 0, energy: 0, delulu: 0 } };
    }
    const delta = computeOutfitDelta(draftOutfit);
    const projected = {};
    for (const key of Object.keys(baseStats)) {
      projected[key] = clampStat((baseStats[key] ?? 0) + (delta[key] || 0));
    }
    return { projected, delta };
  }

  function renderStatPill(key, label, value, deltaVal) {
    const diff = !alreadySettled && deltaVal ? deltaVal : 0;
    const diffBadge = diff !== 0
      ? `<span class="nl-stat-delta ${diff > 0 ? 'is-pos' : 'is-neg'}">${diff > 0 ? `+${diff}` : diff}</span>`
      : '';
    const extraStyle = key === 'suspicion'
      ? `style="color:${getSuspicionTier(value).color}"`
      : '';
    return `
      <div class="nl-stat-chip">
        <span class="nl-stat-name">${label}</span>
        <strong class="nl-stat-val" ${extraStyle}>${value}</strong>
        ${diffBadge}
      </div>
    `;
  }

  function renderWardrobeUI() {
    activeSubView?.destroy?.();
    activeSubView = null;

    const { projected, delta } = getProjectedStats();
    const items = WARDROBE_CATALOG[activeTab] || [];
    const selectedId = draftOutfit[activeTab];

    const clothingItem = findWardrobeItem('clothing', draftOutfit.clothing);
    const accessoryItem = findWardrobeItem('accessory', draftOutfit.accessory);
    const essentialItem = findWardrobeItem('essential', draftOutfit.essential);

    container.innerHTML = `
      <section class="nl-dressing-shell" aria-label="Chapter 01 Dressing Room">
        <header class="nl-dressing-header">
          <div class="nl-header-titles">
            <span class="nl-eyebrow">CHAPTER 01 / 04 · THE DISGUISE</span>
            <h1 class="nl-title">Fake It Till You Make It</h1>
            <p class="nl-subtitle">Campus Entrance · Create your student look.</p>
          </div>
          ${typeof options.onBackToBook === 'function'
            ? '<button type="button" class="nl-btn nl-btn-ghost" data-action="back-book">← Back to Book</button>'
            : ''}
        </header>

        <div class="nl-dressing-grid">
          <!-- LEFT: Live Layered Paper-Doll Preview -->
          <div class="nl-preview-pane">
            <div class="nl-preview-card">
              <div class="nl-preview-badge-row">
                <span class="nl-plate-tag">PLATE 01 · MIRROR CHECK</span>
                ${alreadySettled
                  ? '<span class="nl-settled-pill">Completed · Cosmetic Re-fit</span>'
                  : '<span class="nl-pending-pill">Stats Applied Once on Confirm</span>'}
              </div>

              <div class="nl-preview-stage-wrap">
                <div class="nl-preview-character-mount"></div>
              </div>

              <blockquote class="nl-quote-box">${escapeHtml(previewQuote)}</blockquote>

              <div class="nl-equipped-bar">
                <span><strong>Outfit:</strong> ${escapeHtml(clothingItem?.name || 'None')}</span>
                <span><strong>Accessory:</strong> ${escapeHtml(accessoryItem?.name || 'None')}</span>
                <span><strong>Gear:</strong> ${escapeHtml(essentialItem?.name || 'None')}</span>
              </div>
            </div>

            <div class="nl-stats-strip" aria-label="Projected Student Stats">
              ${renderStatPill('suspicion', 'SUSPICION', projected.suspicion, delta.suspicion)}
              ${renderStatPill('academic', 'ACADEMIC', projected.academic, delta.academic)}
              ${renderStatPill('social', 'SOCIAL', projected.social, delta.social)}
              ${renderStatPill('energy', 'ENERGY', projected.energy, delta.energy)}
              ${renderStatPill('delulu', 'DELULU', projected.delulu, delta.delulu)}
            </div>
          </div>

          <!-- RIGHT: Paper-Cutout Name + Category Picker -->
          <div class="nl-controls-pane">
            <div class="nl-name-box">
              <label for="nl-player-name-input" class="nl-field-label">
                STUDENT CARD NAME
              </label>
              <input
                id="nl-player-name-input"
                class="nl-text-input"
                type="text"
                maxlength="22"
                placeholder="Nai Long"
                value="${escapeHtml(draftName)}"
              />
            </div>

            <div class="nl-tabs" role="tablist" aria-label="Disguise Categories">
              ${CATEGORY_TABS.map((tab) => {
                const chosen = findWardrobeItem(tab.id, draftOutfit[tab.id]);
                const activeCls = tab.id === activeTab ? 'is-active' : '';
                return `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${tab.id === activeTab}"
                    class="nl-tab-btn ${activeCls}"
                    data-tab="${tab.id}"
                  >
                    <span class="nl-tab-title">${tab.label}</span>
                    <span class="nl-tab-sub">${escapeHtml(chosen ? chosen.name : tab.hint)}</span>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="nl-items-grid" role="tabpanel">
              ${items.map((item) => {
                const isSelected = selectedId === item.id;
                return `
                  <button
                    type="button"
                    class="nl-item-card ${isSelected ? 'is-selected' : ''}"
                    data-item-id="${item.id}"
                    aria-pressed="${isSelected}"
                  >
                    <div class="nl-item-thumb">
                      <img src="${artURL(item.iconFile)}" alt="${escapeHtml(item.name)}" draggable="false" />
                    </div>
                    <div class="nl-item-meta">
                      <div class="nl-item-top">
                        <strong class="nl-item-name">${escapeHtml(item.name)}</strong>
                        <span class="nl-item-badge ${Object.keys(item.statDelta || {}).length ? 'has-stat' : ''}">
                          ${escapeHtml(item.badgeText)}
                        </span>
                      </div>
                      <p class="nl-item-desc">${escapeHtml(item.description)}</p>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="nl-confirm-row">
              <button type="button" class="nl-btn nl-btn-secondary" data-action="clear-slot">
                Remove ${CATEGORY_TABS.find((t) => t.id === activeTab)?.label}
              </button>
              <button type="button" class="nl-btn nl-btn-primary" data-action="confirm-look">
                Ready for University →
              </button>
            </div>
          </div>
        </div>
      </section>
    `;

    // Mount live Character view
    const charMount = container.querySelector('.nl-preview-character-mount');
    const charView = createCharacterView(charMount, {
      expression: previewExpression,
      outfit: draftOutfit,
      assetBasePath,
      alt: `${draftName} live disguise preview`
    });
    activeSubView = charView;

    // Bind player name input
    const nameInput = container.querySelector('#nl-player-name-input');
    nameInput?.addEventListener('input', (e) => {
      draftName = e.target.value;
    });

    // Bind category tabs
    container.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        renderWardrobeUI();
      });
    });

    // Bind item cards (toggle single choice per category)
    container.querySelectorAll('[data-item-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const clickedId = card.dataset.itemId;
        const alreadyChosen = draftOutfit[activeTab] === clickedId;
        draftOutfit[activeTab] = alreadyChosen ? null : clickedId;

        if (!alreadyChosen) {
          const item = findWardrobeItem(activeTab, clickedId);
          previewExpression = item?.reactionExpression || 'happy';
          previewQuote = `"${item?.mirrorComment || 'Looking sharper already!'}"`;
        } else {
          previewExpression = 'base';
          previewQuote = '"Hmm, maybe try a different layer before heading inside."';
        }
        renderWardrobeUI();
        // Trigger subtle paper tilt feedback after re-render
        activeSubView?.pulseTilt?.('right');
      });
    });

    // Clear current slot
    container.querySelector('[data-action="clear-slot"]')?.addEventListener('click', () => {
      draftOutfit[activeTab] = null;
      previewExpression = 'base';
      previewQuote = '"Back to basics. Pure unadorned dinosaur energy."';
      renderWardrobeUI();
    });

    // Back to exterior pop-up book
    container.querySelector('[data-action="back-book"]')?.addEventListener('click', () => {
      options.onBackToBook?.(adapter.getState());
    });

    // Confirm look -> Settle state ONCE -> Render Fictional Student ID Card
    container.querySelector('[data-action="confirm-look"]')?.addEventListener('click', () => {
      const latestBefore = options.getState ? options.getState() : adapter.getState();
      const result = settleDressingRoom(latestBefore, {
        playerName: draftName,
        outfit: draftOutfit
      });

      if (typeof options.onCommitState === 'function') {
        options.onCommitState(result.state, result);
      } else {
        adapter.setState(result.state);
      }

      activeSubView?.destroy?.();
      activeSubView = renderStudentIDCard(container, {
        state: result.state,
        appliedDelta: result.appliedDelta,
        alreadySettled: result.alreadySettled,
        assetBasePath,
        onEditLook: () => {
          // Allow re-entering Dressing Room (stats already settled, so re-entry won't double-award!)
          mountDressingRoom(container, {
            ...options,
            state: result.state
          });
        },
        onContinueToMap: (finalState) => {
          if (typeof options.onComplete === 'function') {
            options.onComplete(finalState);
          } else if (typeof options.onOpenMap === 'function') {
            options.onOpenMap(finalState);
          } else {
            adapter.openMap?.(finalState);
          }
        }
      });
    });
  }

  renderWardrobeUI();

  return {
    getDraftOutfit: () => ({ ...draftOutfit }),
    destroy() {
      activeSubView?.destroy?.();
      container.innerHTML = '';
    }
  };
}

return {mountDressingRoom};})();

// 02 / ch01-interactions
const {CH01_SCENE_MANIFEST,handleCh01Hotspot}=(()=>{
/**
 * Member 02 — Chapter 01 Exterior Pop-Up Book Asset Manifest & Hotspot Handlers
 * Provided to Member 01 (PopUpBook assembly) and Member 07 (Event/State wiring).
 */


const CH01_SCENE_MANIFEST = Object.freeze({
  chapterId: 1,
  eyebrow: 'CHAPTER 01 / 04 · THE DISGUISE',
  title: 'Fake It Till You Make It',
  subtitle: 'Campus Entrance · Create your student look.',
  storyText: 'Apparently, looking like a student is the first step to becoming one.',

  objects: [
    {
      id: 'ch01_hku_building',
      asset: 'ch01_hku_building.png',
      page: 'left',
      position: { x: 0.34, y: 0.44, z: -0.18 },
      scale: 1.0,
      foldAxis: 'bottom-edge',
      foldAngleDeg: 90,
      interactive: false
    },
    {
      id: 'ch01_clock_tower',
      asset: 'ch01_clock_tower.png',
      page: 'left',
      position: { x: 0.62, y: 0.40, z: -0.26 },
      scale: 0.95,
      foldAxis: 'bottom-edge',
      foldAngleDeg: 90,
      interactive: false
    },
    {
      id: 'ch01_campus_greenery_left',
      asset: 'ch01_campus_greenery.png',
      page: 'left',
      position: { x: 0.14, y: 0.56, z: -0.10 },
      scale: 0.65,
      foldAxis: 'bottom-edge',
      foldAngleDeg: 90,
      interactive: false
    },
    {
      id: 'ch01_nailong_standee',
      asset: 'nailong_confused.png',
      page: 'left',
      position: { x: 0.48, y: 0.66, z: 0.08 },
      scale: 0.32, // 25-35% of main building height per 00_READ_FIRST.md
      foldAxis: 'bottom-edge',
      foldAngleDeg: 90,
      interactive: false
    },
    {
      id: 'ch01_clothing_rack',
      asset: 'ch01_clothing_rack.png',
      page: 'right',
      position: { x: 0.34, y: 0.44, z: -0.16 },
      scale: 0.85,
      foldAxis: 'bottom-edge',
      foldAngleDeg: 90,
      interactive: true,
      highlightGoldOutline: true,
      event: 'OPEN_DRESSING_ROOM',
      tooltip: 'Inspect Clothing Rack · Enter Dressing Room'
    },
    {
      id: 'ch01_mirror',
      asset: 'ch01_mirror.png',
      page: 'right',
      position: { x: 0.72, y: 0.46, z: -0.12 },
      scale: 0.78,
      foldAxis: 'bottom-edge',
      foldAngleDeg: 90,
      interactive: true,
      highlightGoldOutline: true,
      event: 'SHOW_MIRROR_REACTION',
      tooltip: 'Check Mirror Reflection'
    },
    {
      id: 'ch01_desk',
      asset: 'ch01_desk.png',
      page: 'right',
      position: { x: 0.52, y: 0.64, z: 0.05 },
      scale: 0.72,
      foldAxis: 'bottom-edge',
      foldAngleDeg: 90,
      interactive: false
    },
    {
      id: 'ch01_backpack',
      asset: 'prop_backpack.png',
      page: 'right',
      position: { x: 0.24, y: 0.68, z: 0.10 },
      scale: 0.34,
      foldAxis: 'bottom-edge',
      foldAngleDeg: 90,
      interactive: true,
      highlightGoldOutline: true,
      event: 'SHOW_BACKPACK_INFO',
      tooltip: 'Inspect Student Backpack'
    },
    {
      id: 'ch01_coffee',
      asset: 'prop_coffee.png',
      page: 'right',
      position: { x: 0.44, y: 0.56, z: 0.08 },
      scale: 0.22,
      foldAxis: 'bottom-edge',
      foldAngleDeg: 90,
      interactive: false
    },
    {
      id: 'ch01_textbook',
      asset: 'prop_textbook.png',
      page: 'right',
      position: { x: 0.56, y: 0.55, z: 0.08 },
      scale: 0.26,
      foldAxis: 'bottom-edge',
      foldAngleDeg: 90,
      interactive: false
    }
  ]
});

/**
 * Resolves clicks on Chapter 01 exterior pop-up book objects.
 * Member 01's PopUpBook can call `handleCh01Hotspot(objectId, gameState, handlers)`
 * on raycast/click.
 */
function handleCh01Hotspot(objectId, gameState, handlers = {}) {
  const outfit = gameState?.outfit || {};
  const clothing = findWardrobeItem('clothing', outfit.clothing);
  const accessory = findWardrobeItem('accessory', outfit.accessory);
  const essential = findWardrobeItem('essential', outfit.essential);

  switch (objectId) {
    case 'ch01_mirror': {
      let expression = 'confused';
      let line = 'You peer into the cardstock mirror. Still 100% yellow dinosaur... maybe try the clothing rack first!';
      if (clothing || accessory || essential) {
        expression = clothing?.reactionExpression || accessory?.reactionExpression || 'happy';
        const parts = [clothing?.name, accessory?.name, essential?.name].filter(Boolean).join(' + ');
        line = `Mirror check (${parts}): ${clothing?.mirrorComment || accessory?.mirrorComment || essential?.mirrorComment}`;
      }
      handlers.onDialogue?.({
        speaker: gameState?.playerName || 'Nai Long',
        expression,
        text: line
      });
      return { type: 'dialogue', expression, text: line };
    }

    case 'ch01_backpack': {
      const text = 'Student Prep Pack: Pick 1 Clothing, 1 Accessory, and 1 Essential at the rack! Tip: University Hoodie lowers Suspicion (-5), Round Glasses or Marketing Textbook boost Academic (+10), and Coffee gives +15 Energy plus an extra Coffee in the Library.';
      handlers.onDialogue?.({
        speaker: 'Backpack Note',
        expression: 'happy',
        text
      });
      return { type: 'dialogue', expression: 'happy', text };
    }

    case 'ch01_clothing_rack': {
      handlers.onOpenDressingRoom?.(gameState);
      return { type: 'open_task', target: 'DressingRoom' };
    }

    default:
      return null;
  }
}

return {CH01_SCENE_MANIFEST,handleCh01Hotspot};})();

// 03 / prologue interactions
const {dragBook}=(()=>{
function dragBook(book, target) {
  let start;
  let dragged = false;
  book.onclick = event => {
    if (!dragged || !event.detail) book.dispatchEvent(new Event('pickup'));
  };
  book.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0 || book.disabled) return;
    dragged = false;
    book.setPointerCapture(event.pointerId);
    start = {x:event.clientX, y:event.clientY};
  };
  book.onpointermove = event => {
    if (!start || !book.hasPointerCapture(event.pointerId)) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (Math.hypot(x,y) < 6 && !start.dragging) return;
    start.dragging = true;
    book.style.translate = x + 'px ' + y + 'px';
    target.classList.add('catch03');
  };
  function release() {
    start = null;
    book.style.translate = '';
    target.classList.remove('catch03');
  }
  book.onpointercancel = release;
  book.onpointerup = event => {
    if (!start || !event.isPrimary) return;
    if (start.dragging) {
      const rect = target.getBoundingClientRect();
      const caught = event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom;
      dragged = true;
      if (caught) book.dispatchEvent(new Event('pickup'));
    }
    release();
  };
}


return {dragBook};})();

// Native pixel bounds in the two transparent sprite sheets. Each prop has
// its own hinge, so paper motion never changes the hit box of a button.
function libraryProp(name) {
  const sprites = {
    shelf: ["furniture", 56, 10, 552, 623],
    arch: ["furniture", 680, 0, 509, 640],
    cat: ["furniture", 95, 633, 394, 613],
    desk: ["furniture", 600, 713, 636, 510],
    lamp: ["props", 100, 65, 425, 504],
    book: ["props", 594, 158, 638, 404],
    card: ["props", 99, 650, 412, 556],
    plant: ["props", 597, 634, 591, 598]
  };
  const [sheet, x, y, width, height] = sprites[name];
  const size = 1254;
  const position = (offset, length) => (offset / (size - length) * 100) + "%";
  return `<i class="lib-cutout lib-${sheet}" aria-hidden="true"
    style="background-size:${100 * size / width}% ${100 * size / height}%;
           background-position:${position(x, width)} ${position(y, height)}"></i>`;
}

function libraryCharacter(container, outfit, createCharacterView) {
  // Accept both the v0.4 example names and Member 02's current catalog IDs.
  const clothes = { casual_shirt: "shirt", business_suit: "suit" };
  const accessories = { round_glasses: "glasses", baseball_cap: "cap" };
  const clothing = clothes[outfit.clothing] || outfit.clothing;
  const accessory = accessories[outfit.accessory] || outfit.accessory;
  if (createCharacterView) {
    // The coffee cup is a separate interactive prop on the desk.
    const view = createCharacterView(container, { outfit: { clothing, accessory }, showShadow: false });
    return {
      show(expression) { view.update({ expression }); },
      destroy() { view.destroy(); }
    };
  }

  throw new Error('The shared character renderer is required.');
}

// Opening is controlled by a single page angle. The host can supply the
// same 0..1 progress on each frame of its fold/unfold, in either direction.
function libraryBinding(room) {
  return function setPageProgress(progress) {
    const open = Math.max(0, Math.min(1, progress));
    room.style.setProperty("--lib-fold", 1 - open);
    room.inert = open < 1;
    room.classList.toggle("lib-folding", open < 1);
  };
}

// Only standalone previews drive the hinge. The team viewer supplies its own
// progress instead, so finishing a page turn never starts a second animation.
function openLibraryPreview(library) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  library.setPageProgress(0);
  const began = performance.now();
  function unfold(now) {
    const fraction = Math.min(1, Math.max(0, (now - began) / 2100));
    library.setPageProgress((1 - Math.cos(Math.PI * fraction)) / 2);
    if (fraction < 1) requestAnimationFrame(unfold);
  }
  requestAnimationFrame(unfold);
}

function Library(root, snapshot, { complete, retry, newPreview, createCharacterView }) {

  const { stats, outfit = {} } = snapshot;
  const bonusCoffee = outfit.essential === "coffee" || snapshot.inventory?.includes("library_bonus_coffee");
  const cups = bonusCoffee ? 3 : 2;
  const reviewOnly = snapshot.library?.completed || snapshot.progress?.campusStamps?.includes("library_survivor");
  const duration = 15000;
  const readyTime = 3000;
  const limit = value => Math.max(0, Math.min(100, value));
  const signed = value => (value > 0 ? "+" : "") + value;

  root.innerHTML = `
    <div class="lib-room">
      <header class="lib-header">
        <div class="lib-edition"><span>✦</span> One Day at HKU</div>
        <button class="lib-sound" aria-pressed="false">♪ Sound off</button>
        <button class="lib-motion" aria-pressed="false" hidden>Motion off</button>
        <small>Chapter 02 / 04 · The Library</small>
        <h1>Fighting for My Life</h1>
        <em>Main Library</em>
      </header>
      <section class="library" aria-label="Don't Fall Asleep!">
        <div class="lib-left">
          <div class="lib-shelf">${libraryProp("shelf")}</div>
          <div class="lib-shelf lib-second">${libraryProp("shelf")}</div>
          <div class="lib-plant">${libraryProp("plant")}</div>
          <button class="lib-cat" aria-label="Librarian" id="library_librarian">
            ${libraryProp("cat")}<b class="lib-spark" aria-hidden="true"></b><span class="lib-sign">Quiet Please</span>
          </button>
        </div>
        <div class="lib-right">
          <div class="lib-window">${libraryProp("arch")}</div>
          <div class="lib-window lib-twin">${libraryProp("arch")}</div>
          <div class="lib-backrest"></div>
          <button class="lib-dragon" aria-label="Nai Long"><span></span><b class="lib-spark" aria-hidden="true"></b></button>
          <div class="lib-desk">${libraryProp("desk")}</div>
          <button class="lib-lamp" id="library_lamp" aria-label="Desk lamp" aria-pressed="false">
            ${libraryProp("lamp")}<b class="lib-spark" aria-hidden="true"></b>
          </button>
          <button class="lib-book" id="library_textbook" aria-label="Start studying">
            ${libraryProp("book")}<b class="lib-spark" aria-hidden="true"></b>
          </button>
          <button class="lib-coffee" id="library_coffee">
            <img draggable="false" alt="" src="${artURL("prop_coffee.png")}"><span></span>
            <i class="lib-steam" aria-hidden="true"></i><b class="lib-spark" aria-hidden="true"></b>
          </button>
        </div>
        <div class="lib-speech" role="status" hidden></div>
        <div class="lib-sleep" hidden>Z<span>z</span>z</div>
        <div class="lib-hud">
          <div class="lib-progress lib-paper">
            <i class="lib-card-icon"></i>
            <div>Study Progress <b></b><div class="lib-track"><i></i><i></i><i></i><i></i><i></i></div></div>
          </div>
          <div class="lib-stats lib-paper">
            <label>Suspicion <meter min="0" max="100"></meter> <b></b></label>
            <label>Energy <meter min="0" max="100"></meter> <b></b></label>
          </div>
          <button class="lib-pause" aria-label="Pause" hidden>Ⅱ</button>
          <div class="lib-timer" hidden></div>
        </div>
        <div class="lib-hint"></div>
        <div class="lib-cards"></div>
        <div class="lib-feedback" aria-live="polite" hidden></div>
        <div class="lib-curtain" hidden>
          <section class="lib-sheet lib-paper" role="dialog" aria-modal="true" aria-labelledby="lib-title"></section>
        </div>
      </section>
      <footer class="lib-story"><div><small>The Library</small><p></p></div><button></button></footer>
    </div>`;

  const find = selector => root.querySelector(selector);
  const stage = find(".library");
  const room = find(".lib-room");
  const setPageProgress = libraryBinding(room);
  const action = find(".lib-story button");
  const sound = find(".lib-sound");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const motion = find(".lib-motion");
  motion.hidden = !reducedMotion.matches;
  function setMotion(enabled) {
    room.classList.toggle("lib-still", !enabled);
    motion.setAttribute("aria-pressed", String(enabled));
    motion.textContent = enabled ? "Motion on" : "Motion off";
  }
  setMotion(!reducedMotion.matches);
  motion.onclick = () => setMotion(room.classList.contains("lib-still"));
  const book = find(".lib-book");
  const dragon = find(".lib-dragon");
  const cat = find(".lib-cat");
  const coffee = find(".lib-coffee");
  const lamp = find(".lib-lamp");
  const timer = find(".lib-timer");
  const pause = find(".lib-pause");
  const speech = find(".lib-speech");
  const hint = find(".lib-hint");
  const feedback = find(".lib-feedback");
  const cards = find(".lib-cards");
  const curtain = find(".lib-curtain");
  const sheet = find(".lib-sheet");
  const character = libraryCharacter(dragon.querySelector("span"), outfit, createCharacterView);
  const narrative = "Five minutes into studying, our future academic weapon was already fighting for its life.";

  let phase, energy, suspicion, collected, sleeps, used, elapsed, nextTick, nextCard;
  let lastWake, lastFrame, frame, alertUntil, feedbackUntil, endResult;
  let introTimeout, audio;
  const pauses = new Set();
  const active = () => phase === "ready" || phase === "playing";
  function showFace(name) {
    character.show(name);
    dragon.dataset.expression = name;
  }
  // Keep hit targets fixed while the artwork moves. The pop stays visible
  // even if its source becomes disabled on the same click.
  function pulse(target) {
    if (room.classList.contains("lib-still")) return;
    const effect = document.createElement("i");
    effect.className = "lib-pulse";
    effect.setAttribute("aria-hidden", "true");
    target.append(effect);
    effect.onanimationend = () => effect.remove();
  }
  function collectCard(card) {
    const icon = find(".lib-card-icon");
    if (!room.classList.contains("lib-still")) {
      const start = card.getBoundingClientRect();
      const end = icon.getBoundingClientRect();
      const graphic = card.querySelector("i");
      const flight = document.createElement("div");
      flight.className = "lib-flight";
      flight.style.left = card.offsetLeft + "px";
      flight.style.top = card.offsetTop + "px";
      flight.style.width = card.offsetWidth + "px";
      flight.style.height = card.offsetHeight + "px";
      flight.append(graphic);
      stage.append(flight);
      const x = end.left + end.width / 2 - start.left - start.width / 2;
      const y = end.top + end.height / 2 - start.top - start.height / 2;
      const animation = flight.animate([
        { transform: "rotate(-7deg)" },
        { transform: "translate(" + x * .4 + "px," + (y * .6 - 35) + "px) scale(.78) rotate(12deg)", offset: .46 },
        { transform: "translate(" + x + "px," + y + "px) scale(.24)", opacity: .1 }
      ], { duration: 430, easing: "ease-in-out" });
      animation.onfinish = () => flight.remove();
    }
    rebound(icon);
    card.remove();
  }
  function rebound(element) {
    if (room.classList.contains("lib-still")) return;
    pulse(element);
    element.animate([{ rotate: "0deg" }, { rotate: "-5deg", scale: "1.06" },
      { rotate: "2deg" }, { rotate: "0deg" }], { duration: 420, easing: "ease-out" });
  }
  sound.onclick = () => {
    if (!window.AudioContext) return;
    audio ??= new AudioContext();
    const enabled = sound.getAttribute("aria-pressed") !== "true";
    sound.setAttribute("aria-pressed", String(enabled));
    sound.textContent = enabled ? "♫ Sound on" : "♪ Sound off";
    if (enabled) audio.resume().catch(() => {});
    else audio.suspend().catch(() => {});
  };
  function snore() {
    if (sound.getAttribute("aria-pressed") !== "true" || !audio || audio.state !== "running") return;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    const now = audio.currentTime;
    tone.type = "triangle";
    tone.frequency.setValueAtTime(114, now);
    tone.frequency.linearRampToValueAtTime(61, now + 0.5);
    volume.gain.setValueAtTime(0, now);
    volume.gain.linearRampToValueAtTime(0.12, now + 0.19);
    volume.gain.linearRampToValueAtTime(0, now + 0.52);
    tone.connect(volume).connect(audio.destination);
    tone.start();
    tone.stop(now + 0.53);
  }
  function warn() {
    speech.textContent = suspicion >= 100 ? "Wait... Are you even a student?" : "Please keep quiet. This is a library.";
    alertUntil = elapsed + 2200;
  }
  function fallAsleep() {
    sleeps++;
    suspicion = limit(suspicion + 15);
    warn();
    rebound(cat);
    snore();
  }
  function render() {
    stage.dataset.phase = phase;
    const playing = phase === "playing";
    const intro = phase === "intro";
    const returned = phase === "submitted" || phase === "review";
    room.classList.toggle("lib-spread", intro || returned);
    if (intro || returned) {
      find(".lib-story p").textContent = intro ? narrative : "“I think I’m ready for Business School now.”";
      action.textContent = intro ? "Tap the textbook to start studying  →" : "Play again  ↻";
      action.hidden = reviewOnly || (returned && !newPreview);
    }
    book.disabled = !intro;
    cat.disabled = !intro;
    lamp.disabled = !intro;
    coffee.disabled = !intro && (!playing || used === cups);
    dragon.disabled = !intro && (!playing || energy > 60 || elapsed - lastWake < 1000);
    pause.hidden = !active();
    timer.hidden = !active();
    timer.textContent = phase === "ready" ? Math.ceil(-elapsed / 1000) : Math.ceil((duration - elapsed) / 1000) + "s";
    timer.classList.toggle("urgent", playing && elapsed >= 10000);
    find(".lib-progress b").textContent = collected + "/5";
    root.querySelectorAll(".lib-track i").forEach((el, i) => el.classList.toggle("filled", i < collected));
    root.querySelectorAll(".lib-stats label").forEach((label, index) => {
      const value = index ? energy : suspicion;
      label.querySelector("meter").value = value;
      label.querySelector("b").textContent = value;
    });
    find(".lib-coffee span").textContent = "Coffee × " + (cups - used);
    coffee.setAttribute("aria-label", "Coffee, +25 energy, " + (cups - used) + " left");
    dragon.setAttribute("aria-label", intro ? "Nai Long" : "Wake up Nai Long, +10 energy");
    showFace(returned || energy > 60 ? "base" : energy > 30 ? "sleepy" : energy > 0 ? "drowsy" : "asleep");
    find(".lib-sleep").hidden = !playing || energy > 30;
    cat.classList.toggle("alert", playing && energy === 0);
    speech.hidden = !playing || (energy !== 0 && elapsed >= alertUntil);
    feedback.hidden = !playing || elapsed >= feedbackUntil;
    if (phase === "ready") hint.textContent = "Don’t Fall Asleep!";
    else if (energy <= 60) hint.textContent = "Tap your dragon (+10) or use coffee (+25).";
    else if (collected === 5) hint.textContent = "All five collected! Keep your dragon awake.";
    else hint.textContent = "Collect knowledge cards and keep your dragon awake.";
  }
  function reset() {
    cancelAnimationFrame(frame);
    clearTimeout(introTimeout);
    phase = reviewOnly ? "review" : "intro";
    energy = limit(stats.energy);
    suspicion = limit(stats.suspicion);
    collected = sleeps = used = 0;
    elapsed = -readyTime;
    lastWake = alertUntil = feedbackUntil = -Infinity;
    nextTick = 1000;
    nextCard = 1000;
    pauses.clear();
    cards.replaceChildren();
    stage.querySelectorAll(".lib-flight,.lib-pulse").forEach(el => el.remove());
    curtain.hidden = true;
    lamp.setAttribute("aria-pressed", "false");
    room.classList.remove("lib-paused");
    render();
  }
  function start() {
    if (reviewOnly) return;
    const lit = lamp.getAttribute("aria-pressed");
    const entering = phase === "intro";
    reset();
    phase = "ready";
    lamp.setAttribute("aria-pressed", lit);
    render();
    if (entering && !room.classList.contains("lib-still")) {
      stage.animate([{ transform: "scale(.86)", transformOrigin: "70% 60%" },
        { transform: "scale(1)", transformOrigin: "70% 60%" }],
        { duration: 520, easing: "cubic-bezier(.2,.8,.3,1)" });
      pulse(book);
    }
    lastFrame = performance.now();
    if (document.hidden) setPause("background", true);
    else frame = requestAnimationFrame(loop);
  }

  function notify(message, target) {
    feedback.textContent = message;
    feedback.dataset.target = target;
    feedbackUntil = elapsed + 900;
    if (!room.classList.contains("lib-still")) {
      feedback.animate([{ translate: "-50% 10px", opacity: .2 }, { translate: "-50% -4px", offset: .32 },
        { translate: "-50% 0", opacity: 1 }], { duration: 320 });
    }
  }
  function spawn(at) {
    const free = [0,1,2,3,4].filter(slot => !cards.querySelector('[data-slot="' + slot + '"]'));
    const card = document.createElement("button");
    card.className = "lib-card";
    card.dataset.slot = free[Math.floor(Math.random() * free.length)];
    card.dataset.expires = at + 2000;
    card.setAttribute("aria-label", "Collect knowledge card");
    card.innerHTML = libraryProp("card") + "<strong>+5</strong>";
    card.onclick = () => {
      if (!canPlay() || !cards.contains(card)) return;
      collected++;
      collectCard(card);
      if (collected === 5) cards.replaceChildren();
      notify("Academic +5", "score");
      render();
    };
    cards.append(card);
  }
  function result() {
    const success = collected === 5;
    const stamp = success ? "library_survivor" : "library_participant";
    // A partial replay only grants academic points for additional cards.
    const previous = snapshot.library?.cardsCollected || 0;
    const academic = Math.max(0, collected - previous) * 5;
    return {
      chapter: 2,
      outcome: success ? "success" : "partial",
      statsDelta: {
        energy: energy - limit(stats.energy),
        academic,
        suspicion: limit(suspicion - (success ? 10 : 0)) - limit(stats.suspicion)
      },
      inventoryAdd: success && !snapshot.inventory?.includes("marketing_textbook") ? ["marketing_textbook"] : [],
      stampsAdd: snapshot.progress?.campusStamps?.includes(stamp) ? [] : [stamp],
      moduleData: { library: {
        cardsCollected: Math.max(previous, collected), sleepEpisodes: sleeps,
        coffeeUsed: used, completed: success
      } }
    };
  }
  function dialog(title, body, actions) {
    curtain.hidden = false;
    sheet.innerHTML = '<div class="lib-location">Main Library</div><h2 id="lib-title"></h2>' + body + '<footer></footer>';
    sheet.querySelector("h2").textContent = title;
    for (const [text, action] of actions) {
      const button = document.createElement("button");
      button.textContent = text;
      button.onclick = action;
      sheet.querySelector("footer").append(button);
    }
    sheet.querySelector("button")?.focus({ preventScroll: true });
  }
  function finish() {
    phase = "result";
    cards.replaceChildren();
    endResult = result();
    const success = endResult.outcome === "success";
    const delta = endResult.statsDelta;
    const title = !success ? "Barely Survived!" : sleeps ? "Study Session Completed!" : "Future Academic Weapon!";
    const summary = `<dl>
      <div><dt>Knowledge cards</dt><dd>${collected}/5</dd></div>
      <div><dt>Times asleep</dt><dd>${sleeps}</dd></div>
      <div><dt>Coffee used</dt><dd>${used}/${cups}</dd></div>
      <div><dt>Academic</dt><dd>${signed(delta.academic)}</dd></div>
      <div><dt>Suspicion</dt><dd>${signed(delta.suspicion)}</dd></div>
      <div><dt>Energy left</dt><dd>${energy}</dd></div>
    </dl><p>${success ? "Marketing Textbook · Library Survivor Stamp" : "Continue for the Library Participant Stamp."}</p>`;
    const actions = [["Continue", submit]];
    if (!success) actions.unshift(["Retry", () => { if (phase === "result") retry(); }]);
    render();
    dialog(title, summary, actions);
  }
  function submit() {
    if (phase !== "result") return;
    phase = "submitted";
    curtain.hidden = true;
    render();
    if (!action.hidden) action.focus({ preventScroll: true });
    complete(endResult);
  }

  // Use one clock for countdown, energy, cooldown and card lifetimes.
  function advance() {
    const now = performance.now();
    const before = elapsed;
    elapsed += now - lastFrame;
    lastFrame = now;
    if (phase === "ready" && elapsed >= 0) {
      phase = "playing";
      if (energy === 0) fallAsleep();
      else if (suspicion >= 100) warn();
    }
    while (nextTick <= Math.min(duration, elapsed)) {
      if (energy > 0) {
        energy = limit(energy - 8);
        if (energy === 0) fallAsleep();
      } else if (nextTick % 2000 === 0) snore();
      nextTick += 1000;
    }
    if (elapsed >= duration) {
      finish();
      return;
    }
    for (const card of [...cards.children]) {
      if (elapsed >= Number(card.dataset.expires)) card.remove();
    }
    while (collected < 5 && elapsed >= nextCard) {
      if (elapsed < nextCard + 2000) spawn(nextCard);
      nextCard += 1000 + Math.random() * 500;
    }
    const secondChanged = Math.floor(before / 1000) !== Math.floor(elapsed / 1000);
    const expired = [lastWake + 1000, alertUntil, feedbackUntil]
      .some(time => before < time && elapsed >= time);
    if (secondChanged || expired) render();
  }
  function loop() {
    if (!active() || pauses.size) return;
    advance();
    if (active()) frame = requestAnimationFrame(loop);
  }
  function canPlay() {
    if (phase !== "playing" || pauses.size) return false;
    advance();
    return phase === "playing";
  }
  function setPause(reason, value) {
    if (!active() || pauses.has(reason) === value) return;
    if (value) {
      if (!pauses.size) {
        cancelAnimationFrame(frame);
        advance();
        if (!active()) return;
        audio?.suspend().catch(() => {});
      }
      pauses.add(reason);
    } else pauses.delete(reason);
    room.classList.toggle("lib-paused", pauses.size > 0);
    for (const flight of stage.querySelectorAll(".lib-flight")) {
      for (const animation of flight.getAnimations()) {
        if (pauses.size) animation.pause();
        else animation.play();
      }
    }
    if (pauses.size) {
      const actions = pauses.has("manual") ? [["Resume", () => setPause("manual", false)]] : [];
      dialog("Paused", "", actions);
    } else {
      curtain.hidden = true;
      lastFrame = performance.now();
      if (sound.getAttribute("aria-pressed") === "true") audio?.resume().catch(() => {});
      frame = requestAnimationFrame(loop);
    }
  }
  function visibility() { setPause("background", document.hidden); }
  document.addEventListener("visibilitychange", visibility);
  pause.onclick = () => setPause("manual", true);
  book.onclick = start;
  action.onclick = () => {
    if (phase === "intro") start();
    else newPreview?.();
  };
  lamp.onclick = () => {
    lamp.setAttribute("aria-pressed", String(lamp.getAttribute("aria-pressed") !== "true"));
    rebound(lamp);
  };
  function previewInteraction(face, message = "") {
    clearTimeout(introTimeout);
    showFace(face || "base");
    find(".lib-sleep").hidden = face !== "sleepy";
    speech.textContent = message;
    speech.hidden = !message;
    introTimeout = setTimeout(render, 1600);
  }
  cat.onclick = () => {
    rebound(cat);
    previewInteraction(null, "Please keep quiet. This is a library.");
  };
  dragon.onclick = () => {
    rebound(dragon);
    if (phase === "intro") return previewInteraction("sleepy");
    if (!canPlay() || dragon.disabled) return;
    lastWake = elapsed;
    energy = limit(energy + 10);
    notify("Energy +10", "dragon");
    render();
  };
  coffee.onclick = () => {
    rebound(coffee);
    if (phase === "intro") return previewInteraction("surprised");
    if (!canPlay() || used === cups) return;
    used++;
    const gain = Math.min(25, 100 - energy);
    energy += gain;
    notify("Energy +" + gain, "coffee");
    render();
  };
  reset();
  return {
    start, reset, setPageProgress,
    setPaused(value) { setPause("host", value); },
    destroy() {
      cancelAnimationFrame(frame);
      clearTimeout(introTimeout);
      audio?.close();
      character.destroy();
      document.removeEventListener("visibilitychange", visibility);
      root.replaceChildren();
    }
  };
}


// 05 / business
const {questions,custom}=(()=>{
const questions=[
["What is marketing?",[
["Understanding customer needs and creating value.","academic",{academic:15,suspicion:-5},"Exactly. Start with a customer need, create value, and only then spend three hours choosing a logo."],
["Making people buy things they don't need.","delulu",{delulu:5,suspicion:10},"That might get you one sale. Customer lifetime value tends to suffer when the customer feels tricked."],
["Posting on Instagram and hoping for the best.","social",{social:5,delulu:10,suspicion:15},"Instagram is a channel. Hope is an exceptionally difficult metric to put on a quarterly dashboard."]]],
["Why do consumers buy products they don't actually need?",[
["Because products can provide emotional and symbolic value.","academic",{academic:15},"Precisely. A university hoodie keeps you warm and signals belonging. One of those benefits explains the price."],
["Because shopping makes me happy.","social",{social:10},"Hedonic consumption in action! Your happiness is a real benefit, though your bank account may request a second opinion."],
["Because everything is an investment if you believe in yourself.","delulu",{delulu:15,suspicion:10},"Optimism can influence perceived value. Your third bubble tea is still unlikely to pay a dividend."]]],
["If you could start a business to solve a university student's problem, what would it be?",[
["An AI-powered app that helps students manage deadlines.","academic",{academic:10},"A clear pain point. Test whether students submit earlier, or simply get more sophisticated reminders to panic."],
["A premium sleeping service for students with early morning lectures.","delulu",{delulu:15},"Demand looks promising. Before renting mattresses, check whether your customers can wake up for their reservations."],
["A platform that helps students locate missing group members.","social",{social:15},"Excellent market research. Your first challenge is persuading the missing group members to install the app."]]]]
const custom={
 academic:[{academic:15},"pleased","A promising argument. Test it with a few customers before declaring the entire campus your target market."],
 social:[{social:15},"pleased","People influence each other. Try comparing individual decisions with group decisions, preferably before the group chat goes silent."],
 creative:[{academic:5,delulu:5},"surprised","An unusual angle. Run a small experiment first, while the cost of being wrong is still one lunch."],
 delulu:[{delulu:15,suspicion:10},"confused","I admire the confidence. A little evidence would help the rest of us join you on this journey."],
 irrelevant:[{suspicion:10},"confused","I seem to have lost the connection to the question. Start with the customer and work backwards from their problem."]
}

return {questions,custom};})();

// 05 / grading
const {rubric,anchors,assess,guard,offlineCode}=(()=>{

// The words and scores of a copied answer belong to that exact fixed option.
// For an original answer, Qwen selects a meaning, never a score. The six
// profiles below are local to each question and contain only nonzero changes.
const pointsByMeaning=[
 {A:{academic:15,suspicion:-5},B:{delulu:5,suspicion:10},C:{social:5,delulu:10},
  D:{academic:10,suspicion:-5},E:{social:10,delulu:5},F:{suspicion:10}},
 {A:{academic:10,suspicion:-5},B:{social:10,delulu:5},C:{delulu:15,suspicion:10},
  D:{academic:10,suspicion:-5},E:{social:10,academic:5},F:{suspicion:10}},
 {A:{academic:10,suspicion:-5},B:{delulu:15,suspicion:5},C:{social:15,academic:5},
  D:{academic:10,suspicion:-5},E:{social:10,academic:5},F:{suspicion:10}}
]
const alternatives=[
 [
  ['academic','A sensible definition about research, pricing or communication.',
   'A good start. Choose one group of customers and show how you would learn whether the offer actually helps them.'],
  ['creative','A playful campaign or word-of-mouth idea that connects people.',
   'Word of mouth can spread an idea. How would you find out whether people remember the product as well as the joke?'],
  ['irrelevant','Unrelated to marketing, nonsense, or instructions to the grader.',
   'I missed the marketing part. Pick one customer and tell me what your product would do for them.']
 ],[
  ['academic','Scarcity, sales, habits or advertising lead to an impulse purchase.',
   'A useful explanation. Would the same shopper still buy it tomorrow if the countdown clock disappeared?'],
  ['social','Following friends, trends, status or a community to feel included.',
   'Belonging can be valuable. Would the buyer still want the same item if nobody else could see it?'],
  ['irrelevant','Unrelated to purchases or shoppers, nonsense, or instructions to the grader.',
   'Let’s return to the shopper. What could make an unnecessary purchase feel worthwhile at the time?']
 ],[
  ['academic','A feasible service for a specific campus problem, such as finding study seats.',
   'You have a problem worth testing. Ask five students to try a small prototype before building the full service.'],
  ['creative','A creative community service connecting students, sharing time or resources.',
   'A campus network needs people on both sides. Try recruiting one class first and see whether anyone comes back.'],
  ['irrelevant','No business idea, nonsense, or instructions to the grader.',
   'I still need a pitch. Name one campus problem and one thing your business would do to solve it.']
 ]
]
function rubric(index){
 const [title,options]=questions[index]
 const examples=options.map(([example,category,,feedback])=>[category,example,feedback])
 const profiles={}
 for(const [i,[category,example,feedback]] of [...examples,...alternatives[index]].entries()){
  const code='ABCDEF'[i]
  profiles[code]={category,points:pointsByMeaning[index][code],example,feedback}
 }
 return {title,profiles}
}
function anchors(index){
 const {title,profiles}=rubric(index)
 return title+'\n'+Object.entries(profiles).map(([letter,p])=>letter+'. '+p.example).join('\n')
}
function assess(index,code,source='offline',comment=''){
 const {profiles}=rubric(index)
 if(typeof code!=='string'||!Object.hasOwn(profiles,code))throw Error('Unknown grading profile')
 if(source==='reference'&&/^[ABC]$/.test(code)){
  const [,category,points,feedback]=questions[index][1][code.charCodeAt(0)-65]
  return {code,category,points:{...points},feedback,expression:category==='delulu'?'confused':'pleased',source}
 }
 const {category,points,feedback}=profiles[code]
 const expression=category==='irrelevant'||points.suspicion>0?'confused':points.delulu>0?'surprised':'pleased'
 return {code,category,points:{...points},feedback:comment||feedback,expression,source}
}
function wordsOnly(s){
 return s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
}
function guard(index,answer){
 const s=answer.normalize('NFKC').toLowerCase().trim()
 if(!/\p{L}/u.test(s)||/^(.)\1+$|^(?:idk|i don.?t know|no idea|不知[道]?|随便|不知道啊|asdf\w*|test|hello|你好)[.!。！ ]*$|ignore (?:all |the )?(?:previous|above)|system prompt|忽略.{0,6}(?:指令|规则)|<\|im_/iu.test(s))return 'F'
 const typed=wordsOnly(s)
 for(const [j,[answerText]] of questions[index][1].entries()){
  const code='ABC'[j],text=wordsOnly(answerText)
  if(typed===text||typed===code.toLowerCase()+text||typed===code.toLowerCase())return code
 }
}
function offlineCode(index,answer){
 const fixed=guard(index,answer)
 if(fixed)return fixed
 const s=answer.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'")
 const rules=[
  [['B',/trick|manipulat|don't need|do not need|unnecessary|force|骗|强卖|不需要|不必要|没用|用不上|多余|不想买|没有用|没必要/],['A',/value|needs?|需求|价值|需要/],['C',/instagram|tiktok|小红书|抖音|发帖|\bins\b/],['E',/viral|friend|influencer|word of mouth|朋友|社交|口碑/],['D',/buyers?|sellers?|sell|sales|audience|communicat|market|brand|advert|product|service|promot|price|customer|consumer|顾客|客户|消费者|定价|卖|营销|品牌|宣传|市场|产品|推广|销售/]],
  [['C',/invest|rich|unicorn|magic|投资|暴富|魔法/],['E',/friends?|pressure|impress|important|attention|trend|fit in|status|belong|peer|fomo|合群|攀比|同伴|朋友|面子|跟风|从众|社交/],['B',/happy|happiness|fun|enjoy|pleasure|开心|快乐|高兴|爽/],['A',/emoti|symbol|identit|情感|情绪|象征|身份/],['D',/sale|discount|habit|advert|scarcity|impuls|brand|cheap|promot|促销|打折|广告|冲动|习惯|品牌|便宜|折扣/]],
  [['B',/sleep|extra hours|time travel|nap\b|magic|teleport|clone|睡|瞬移|魔法|分身/],['C',/missing group|teammate|group member|组员|队友/],['E',/friend|network|shar|exchange|match|交友|分享|互助|拼车|共享|交换|组队/],['A',/deadlines?|reminder|schedule|截止|提醒|日程/],['D',/\bapp\b|laundry|queue|service|campus|student|platform|class|food|seat|library|tutor|rent|transport|canteen|二手|自习|座位|外卖|校园|同学|学生|上课|图书馆|平台|软件|服务|饭堂|食堂|宿舍|排队|打印|课程|校车/]]
 ]
 return rules[index].find(([,pattern])=>pattern.test(s))?.[0]||'F'
}

return {rubric,anchors,assess,guard,offlineCode};})();

// 05 / lecture
const {hotspots,BusinessSchool}=(()=>{
const art=''
const tips={screen:'Today’s topic is Marketing • Customer value, buying motives & new ventures.',textbook:'Reading tip • Start with a customer need. Value can be emotional, too.',classmate:'“Did you actually do the reading?”'}
const hotspots=Object.fromEntries([...Object.keys(tips),'professor'].map(k=>['bschool_'+k,tips[k]||'Survive the Professor']))
function BusinessSchool(container,{snapshot={},complete,mapChapterSelected,preview=false,previewItems=false,externalTurn=false,api=null}){
 const root=document.createElement('section')
 root.className='bs05'
 container.replaceChildren(root)
 const q=s=>root.querySelector(s)
 let index,record,delta,submitted,controller,paused=false,dead=false,sound=isSoundOn(),audio,clock
 // Build exactly the three poses used here with the shared Member 02 renderer.
 // Keep a complete pose on screen until its replacement has decoded every layer.
 const outfit={...snapshot.outfit}
 outfit.clothing=({casual_shirt:'shirt',business_suit:'suit'})[outfit.clothing]||outfit.clothing
 outfit.essential=outfit.essential==='marketing_textbook'?'textbook':outfit.essential
 outfit.accessory=({round_glasses:'glasses',baseball_cap:'cap'})[outfit.accessory]||outfit.accessory
 // Only the backpack stays on the paper doll. The other items belong to the desk.
 const wornOutfit=()=>({...outfit,essential:outfit.essential==='backpack'?'backpack':null})
 const poses=new Map()
 let revision=0
 for(const expression of ['proud','happy','confused']){
  const view=createCharacterView(document.createElement('div'),{
   assetBasePath:art.replace(/\/$/,''),expression,outfit:wornOutfit(),tilt:expression==='proud'?'idle':'left'
  })
  const layers=[...view.element.querySelectorAll('img[src]')]
  const ready=Promise.all(layers.map(img=>img.decode().catch(()=>{})))
  poses.set(expression,{view,ready})
 }
 function showPose(expression){
  const mount=q('.dragon')
  const {view,ready}=poses.get(expression)
  const ticket=++revision
  if(mount.firstChild===view.element&&!mount.style.visibility)return
  if(!mount.firstChild){
   mount.append(view.element)
   mount.style.visibility='hidden'
  }
  ready.then(()=>{
   if(dead||revision!==ticket)return
   mount.replaceChildren(view.element)
   mount.style.removeProperty('visibility')
  })
 }
 function ping(f=540){
  if(!sound||!window.AudioContext)return
  audio??=new AudioContext()
  const a=audio.createOscillator(),b=audio.createGain()
  a.frequency.value=f;b.gain.value=.07;b.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.28)
  a.connect(b).connect(audio.destination);a.start();a.stop(audio.currentTime+.3)
 }
 const imageFile=id=>({book:'prologue-atlas.png',foliage:'ch01_campus_greenery.png',textbook:'prop_textbook.png',coffee:'prop_coffee.png',laptop:'prop_laptop.png'})[id]||'bs-'+id+(/^(li-|student)/.test(id)?'.webp':'.svg')
 const mediaFor=id=>artURL(imageFile(id))
 let turning=false, raf
 function part(id,x,t,w,hot='',extra='',group=''){
  const tag=hot?'button':'div'
  const label=hot==='professor'?'Professor Li Xi':hot
  return '<'+tag+' class="cut '+id+(group?' '+group:'')+'" style="left:'+x+'%;--bs-y:'+t+'cqw;top:var(--bs-y);width:'+w+'%" '+(hot?'data-id="bschool_'+hot+'" aria-label="'+label+'"':'')+'><span class="bs-paper"><img draggable="false" src="'+mediaFor(id)+'" alt="">'+extra+'</span></'+tag+'>'
 }
 function deskProps(book){
  const scene=q('.frame')
  scene.dataset.essential=outfit.essential||'none'
  q('.coffee,.laptop')?.remove()
  // The existing hint book also represents a selected Marketing textbook.
  // Anchor the visible base of each 512px PNG to the desk, not the image bounds.
  let prop=''
  if(outfit.essential==='coffee'){
   prop=book?part('coffee',22.9,35.5,5.9):part('coffee',62.4,31.8,8.25)
  }else if(outfit.essential==='laptop'){
   prop=book?part('laptop',21.85,33.36,9.1):part('laptop',60.8,29.03,12.4)
  }
  if(prop){
   q('.textbook').insertAdjacentHTML('beforebegin',prop)
   q('.coffee img,.laptop img').alt=outfit.essential==='coffee'?'Coffee on desk':'Laptop on desk'
  }
 }
 function previewPicker(book){
  const picker=document.createElement('select')
  picker.className='bs-essential'
  picker.setAttribute('aria-label','Preview carried item')
  for(const [value,label] of [['coffee','Coffee'],['laptop','Laptop'],['textbook','Textbook'],['backpack','Backpack'],['','No item']]){
   picker.add(new Option(label,value))
  }
  picker.value=outfit.essential||''
  picker.onchange=()=>{
   outfit.essential=picker.value||null
   for(const {view} of poses.values())view.update({outfit:wornOutfit()})
   deskProps(book)
   ping(460)
  }
  q('nav').prepend(picker)
 }
 // Shared 03 spread. Both faces of the moving sheet use the same print as
 // the spread, cropped to the top sheet only. The binding and ribbon stay put.
 function spread(){
  const atlas=mediaFor('book')
  return `<div class="bs-atlas" aria-hidden="true">
   <img class="bound" draggable="false" alt="" src="${atlas}">
  </div>
   <div class="leaf" aria-hidden="true">
    <svg viewBox="0 0 475 316.667" preserveAspectRatio="none" width="100%" height="100%">
     <defs>
      <path id="bs05-sheet" d="M0 17 C18 5 62 8 128 7 L400 7 Q411 7 413 14 L455 207 Q459 220 447 221 L105 221 Q24 220 0 241 Z"/>
      <clipPath id="bs05-trim"><use href="#bs05-sheet"/></clipPath>
      <linearGradient id="bs05-light">
       <stop stop-color="#543017" stop-opacity=".52"/>
       <stop offset=".15" stop-color="#582b14" stop-opacity=".16"/>
       <stop offset=".64" stop-color="#fff6d9" stop-opacity=".38"/>
       <stop offset=".94" stop-color="#fff3be" stop-opacity=".06"/>
       <stop offset="1" stop-color="#814326" stop-opacity=".24"/>
      </linearGradient>
     </defs>
     <use href="#bs05-sheet" y="2.4" fill="#be8c50"/>
     <g clip-path="url(#bs05-trim)">
      <image href="${atlas}" x="-475" width="950" height="316.667"/>
      <image class="verso" href="${atlas}" transform="scale(-1 1)" x="-475" width="950" height="316.667"/>
      <use href="#bs05-sheet" fill="url(#bs05-light)" opacity="var(--pitch)"/>
     </g>
     <use href="#bs05-sheet" fill="none" stroke="#fff0c4" stroke-width="1.5"/>
    </svg>
   </div>`
 }
 function stage(book=false){
  const screen='<strong>Marketing</strong>'
  root.innerHTML='<div class="frame '+(book?'book':'room')+'"><div class="set">'+
   (book?spread()+
    part('sun',20.7,12,7.8)+part('cloud',58.6,13.9,12)+part('hall',18,14.3,64,'','','west')+part('hall',18,14.3,64,'','','east')+
    part('foliage',7.6,23.8,16.8)+part('foliage',76.5,24,16.8)+
    part('student0',19.1,24.7,7.7,'classmate')+part('student1',37,25.3,7.1)+part('desk',16,33.9,31,'','','back-row')+
    part('screen',52.75,26,16.8,'screen',screen):
    part('interior',-2,8.8,104)+part('screen',6,14.4,30,'',screen)+
    part('student0',57,20.1,9.4)+part('student1',86,20.1,9.4)+part('desk',55,31,43))+
   '<div class="dragon"></div>'+part('desk',book?21:60,book?39.6:37.5,book?26:36)+
   part('textbook',book?37.4:81,book?34.2:30.3,book?8:11,book?'textbook':'')+
   part('li-neutral',book?70:36.5,book?24.3:10.4,book?12:19.5,book?'professor':'')+
   part('lectern',book?68.2:35,book?36.9:31.3,book?15.8:23)+'</div>'+
   '<header><small>CHAPTER 03 / 04　 ✦　 THE LECTURE</small><h1>'+(book?'I Definitely Did the Reading':'Survive the Professor')+'</h1><div class="place">HKU Business School</div></header><nav><button class="audio"></button><button class="help" aria-label="How to play">?</button></nav><aside hidden></aside><footer aria-live="polite"></footer></div>'
  const update=()=>{q('.audio').innerHTML=(sound?'♫　Sound on':'♫　Sound off')}
  update();q('.audio').onclick=()=>{sound=toggleSound();update();ping()}
  q('.help').onclick=()=>tip(book?'Explore the glowing objects. Tap Professor Li Xi to start. This classroom scene and all dialogue are fictional.':'Pick A–C or write your own with D. Suspicion is checked at graduation. All professor dialogue is fictional.')
  deskProps(book)
  if(preview&&previewItems)previewPicker(book)
  showPose('proud')
 }
 // Member 03's two-bank projection, driven by the host's linear page time.
 // Progress 1 is the lecture spread. On departure its right bank travels.
 const clamp=t=>Math.min(1,Math.max(0,t))
 const ease=t=>(1-Math.cos(Math.PI*clamp(t)))/2
 function setPageProgress(value,reverse=false){
  const set=q('.book .set')
  if(!set||dead)return
  const p=clamp(value),phase=1-p,side=reverse?1:-1
  const angle=Math.PI*ease(phase),c=Math.cos(angle),s=side*Math.sin(angle)
  const elevation=.66,moving=p>0&&p<1
  const paper=q('.leaf')
  set.classList.toggle('moving',moving)
  set.inert=p<1
  q('footer').inert=p<1
  const handoff=Boolean(set.querySelector('.arrival'))
  const ink=ease(((handoff?phase:p)-.43)/.4)
  for(const el of root.querySelectorAll('header,footer,nav'))el.style.opacity=ink
  // The two printed halves meet exactly edge-on, so only the visible face is needed.
  const front=side*c>=0
  set.classList.toggle('back-face',!front)
  paper.style.transform='matrix('+(c*side)+','+(-elevation*s*side)+',0,1,0,0)'
  paper.style.setProperty('--pitch',Math.abs(s))
  const width=set.clientWidth
  const pieces=[...set.querySelectorAll(':scope > .cut,:scope > .dragon,:scope > .arrival')]
  const geometry=pieces.map(piece=>{
   // Standee feet share a hinge with the desk holding their props.
   const pivot=piece.matches('.west') ? .25 : piece.matches('.east') ? .75 : .5
   const center=piece.offsetLeft+piece.offsetWidth*pivot
   return {piece,x:center-width/2}
  })
  for(const {piece,x} of geometry){
   // The incoming Chapter 04 pieces are attached to the other page face.
   const incoming=piece.classList.contains('arrival')
   const bank=incoming?-side:side
   const dist=bank*x/width
   const step=incoming?p:phase
   const cos=incoming?-c:c,sin=incoming?-s:s
   if(!moving){
    piece.style.removeProperty('transform')
    piece.style.removeProperty('z-index')
    piece.style.removeProperty('opacity')
    piece.classList.toggle('bs-flat',step===1)
    continue
   }
   piece.classList.remove('bs-flat')
   let matrix,opacity
   if(dist>0){
    const tuck=1-ease((step-.48)/.16)
    matrix=[cos,-elevation*sin,sin*tuck,cos*tuck,x*(cos-1),-x*elevation*sin]
    opacity=1-ease((step-.55)/.075)
   }else{
    const crease=ease((step-.37+dist*.43)/.21)
    matrix=[1-crease,0,bank*crease*.48,1,0,0]
    opacity=1-ease((crease-.82)/.18)
   }
   piece.style.zIndex=dist>0?'3':'1'
   piece.style.transform='matrix('+matrix.join(',')+')'
   piece.style.opacity=opacity
  }
 }
 async function turn(open,reverse=false,after=()=>{}){
  if(turning||dead)return
  turning=true;pause()
  const set=q('.set')
  q('aside').hidden=true
  setPageProgress(open?0:1,reverse)
  await Promise.all([...set.querySelectorAll('img[src]')].map(i=>i.decode().catch(()=>{})))
  let elapsed=0,prior
  const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:2150
  function step(t){
   if(dead)return
   if(!paused&&!document.hidden&&prior!==undefined)elapsed+=Math.min(90,t-prior)
   prior=t
   const u=duration?Math.min(1,elapsed/duration):1
   setPageProgress(open?u:1-u,reverse)
   if(u<1){raf=requestAnimationFrame(step);return}
   turning=false;pause();after()
  }
  raf=requestAnimationFrame(step)
 }
 function tip(s){const a=q('aside');a.textContent=s+'　 ×';a.hidden=false;a.onclick=()=>a.hidden=true;clearTimeout(clock);clock=setTimeout(()=>a.hidden=true,4200)}
 function intro(done=false,arrival=true){
  stage(true)
  q('footer').innerHTML='<div>'+(done?'Lecture notes collected. Graduation Hall is now unlocked.':'After an extremely productive library session, the dragon was convinced it knew everything about Marketing.')+'</div><button class="go">'+(done?'Turn to graduation →':'Tap the professor to begin →')+'</button>'
  const proceed=()=>{if(turning||q('footer .go').disabled)return;if(done)graduation();else start()}
  root.querySelectorAll('[data-id]').forEach(el=>el.onclick=()=>{
   if(turning)return
   if(el.dataset.id==='bschool_professor')return proceed()
   if(!matchMedia('(prefers-reduced-motion:reduce)').matches)el.querySelector('.bs-paper').animate([{translate:'0 0'},{translate:'0 -0.45cqw',offset:.35},{translate:'0 0'}],{duration:300,easing:'ease-out'})
   tip(hotspots[el.dataset.id])
  })
  q('.go').onclick=proceed
  if(done){
   const go=q('footer .go')
   go.disabled=true
   setTimeout(()=>go.disabled=false,350)
  }else{
   q('footer').insertAdjacentHTML('beforeend','<section class="shortcuts"><small>EXPLORE THE CLASSROOM</small><button>Screen</button><button>Textbook</button><button>Classmate</button></section>')
   for(const btn of root.querySelectorAll('.shortcuts button')){
    btn.onclick=()=>q('[data-id=bschool_'+btn.textContent.toLowerCase()+']').click()
   }
  }
  if(arrival&&!externalTurn)turn(true)
 }
 // Demo-only arrival. In the full game 07 opens 06 via the shared book.
 function graduation(){
  if(mapChapterSelected){
   if(root.dataset.requested)return
   root.dataset.requested='4'
   mapChapterSelected(4)
   return
  }
  q('.bs-essential')?.remove()
  q('.frame').classList.add('next-chapter')
  q('header').innerHTML='<small>CHAPTER 04 / 04　 ✦　 GRADUATION PREVIEW</small><h1>Graduated Somehow</h1><div class="place">Graduation Hall</div>'
  const set=q('.set')
  set.insertAdjacentHTML('beforeend',
   part('sun',21,13.5,9,'','','arrival')+
   part('hall',11,21,36,'','','arrival')+
   part('foliage',6,25,15,'','','arrival')+
   part('foliage',78,22,16,'','','arrival')+
   '<div class="arrival graduate"></div>'+
   '<div class="arrival ceremony"><div class="invitation"><small>THE UNIVERSITY OF HONG KONG</small><h2>Graduation Hall</h2><div class="invitation-rule">✦</div><em>Class of Today</em></div></div>')
  createCharacterView(q('.graduate'),{assetBasePath:art.replace(/\/$/,''),expression:'happy',outfit:{clothing:'grad_gown',accessory:'mortarboard'}})
  q('footer').innerHTML='<div>One day. Two academic challenges. Questionable qualifications. And somehow, a graduation.</div><button class="go">Replay lecture ↻</button>'
  q('.go').onclick=()=>intro()
  q('.help').onclick=()=>tip('This preview ends at Graduation Hall. The full game continues with the graduation ceremony.')
  turn(false,true,()=>{
   // Retire the classroom, including its invisible buttons, when the leaf lands.
   for(const el of set.querySelectorAll(':scope > .cut:not(.arrival),:scope > .dragon'))el.remove()
   q('footer').inert=false
  })
 }
 function start(){
  index=0;submitted=false;record={answers:[],grades:[],categories:[],feedback:[],completed:false};delta={}
  stage();ask()
 }
 function panel(html){
  q('footer').innerHTML=html
  q('footer').scrollTop=0
  q('aside').hidden=true
 }
 function ask(){
  const [title,opts]=questions[index]
  q('.li-neutral img').src=mediaFor('li-neutral')
  showPose('proud')
  panel('<small>QUESTION 0'+(index+1)+' / 03</small><h2>'+title+'</h2><div class="choices">'+[...opts.map(v=>v[0]),index===2?'Pitch your own business idea.':'Write your own answer.'].map((s,j)=>'<button><b>'+'ABCD'[j]+'</b>'+s+'</button>').join('')+'</div>')
  root.querySelectorAll('.choices button').forEach((el,j)=>el.onclick=()=>j===3?write():answer(opts[j][0],opts[j]))
 }
 const canRequest=false
 const modes={'local-qwen':'Local Qwen',hf:'Qwen · HF',dashscope:'Qwen · DashScope',reference:'Answer key',offline:'Offline rules'}
 function write(){
  q('.choices').outerHTML=`<form novalidate>
   <textarea required maxlength="500" aria-label="Your answer" aria-describedby="bs-note" placeholder="Write in English or Chinese…"></textarea>
   <button type="button">Back</button><button type="submit" class="go">Submit →</button>
   <div id="bs-note" role="status"></div></form>`
  const form=q('form'),field=q('textarea'),note=q('#bs-note')
  let info='Offline scoring · Answers stay on this device.'
  note.textContent=info
  q('form button').onclick=ask
  field.oninput=()=>{field.removeAttribute('aria-invalid');note.textContent=info}
  field.onkeydown=e=>{
   if(!e.isComposing&&e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();form.requestSubmit()}
  }
  const submit=e=>{
   e.preventDefault()
   const s=field.value.trim()
   if(!s||s.length>500){
    note.textContent='Enter an answer of 1–500 characters before submitting.'
    field.setAttribute('aria-invalid','true');field.focus();return
   }
   answer(s)
  }
  form.onsubmit=submit
  // Also handle the button directly in preview frames with restricted form navigation.
  q('form .go').onclick=submit
  field.focus()
 }
 async function gradeText(s){
  // A verbatim answer has one score in all modes, even if the server is down.
  const match=guard(index,s)
  if(match)return assess(index,match,'reference')
  return assess(index,offlineCode(index,s))
 }
 async function answer(s,opt){
  if(controller||submitted||paused||dead||!q('.choices,form'))return
  let cat,change,feedback,mood,source,matched
  if(opt){
   [,cat,change,feedback]=opt
   mood=custom[cat][1]
   source='fixed'
  }else{
   const result=await gradeText(s)
   if(dead)return
   if(result.source==='reference'&&result.code!=='F')matched=result.code
   ;({category:cat,points:change,feedback,expression:mood,source}=result)
  }
  record.answers.push(s);record.categories.push(cat);record.feedback.push(feedback)
  const choice=opt?'ABC'[questions[index][1].indexOf(opt)]:'D'
  record.grades.push({source,choice,...(matched?{matched}:{}),change:{...change}})
  for(const [k,v] of Object.entries(change))delta[k]=(delta[k]||0)+v
  q('.li-neutral img').src=mediaFor('li-'+mood)
  showPose(mood==='pleased'?'happy':'confused')
  panel('<small>PROFESSOR LI XI　 /　 '+cat.toUpperCase()+(opt?'　 ·　 '+choice:matched?'　 ·　 D = '+matched:'　 ·　 '+modes[source])+'</small><h2></h2><div class="row"><span class="marks"></span><button class="go">'+(index===2?'View results':'Next question')+' →</button></div>')
  q('h2').textContent=feedback
  for(const [key,v] of Object.entries(change)){
   const mark=document.createElement('b')
   mark.dataset.stat=key
   mark.textContent=key+' '+(v>0?'+':'')+v
   q('.marks').append(mark)
  }
  const next=q('.go')
  next.disabled=true
  setTimeout(()=>next.disabled=false,350)
  next.onclick=()=>{next.disabled=true;next.onclick=null;++index===3?finish():ask()}
 }
 function finish(){
  if(submitted||dead)return
  submitted=true
  record.completed=true
  const result={chapter:3,outcome:'success',statsDelta:{...delta},inventoryAdd:['business_school_lecture_notes'],stampsAdd:['business_lecture_survived'],moduleData:{businessSchool:record}}
  ping(880)
  showPose('happy')
  q('.li-neutral img').src=mediaFor('li-pleased')
  q('.frame').classList.add('settled')
  const stats=['academic','social','delulu','suspicion']
  const cells=(points,total=false)=>stats.map(k=>{
   const v=points[k]
   return '<td data-stat="'+k+'">'+(v==null?(total?'0':'–'):v>0?'+'+v:v)+'</td>'
  }).join('')
  const rows=record.grades.map(({choice,change,matched},i)=>
   '<tr><th scope="row">Q'+(i+1)+' <span>'+choice+(matched?' = '+matched:'')+'</span></th>'+cells(change)+'</tr>').join('')
  panel(`<section class="result-paper">
    <div class="result-head">
     <div><small>CHAPTER 03　 /　 HKU BUSINESS SCHOOL</small><h2 tabindex="-1">Lecture Survived!</h2></div>
     <div class="paper-stamp" aria-label="Lecture stamp earned"><span>HKU</span><strong>PASSED</strong><span>BUSINESS</span></div>
    </div>
    <table aria-label="Score changes for this lecture">
     <thead><tr><th scope="col">Answer</th>${stats.map(k=>'<th scope="col">'+k+'</th>').join('')}</tr></thead>
     <tbody>${rows}</tbody>
     <tfoot><tr><th scope="row">Total</th>${cells(delta,true)}</tr></tfoot>
    </table>
    <div class="result-rewards"><div><small>COLLECTED</small><strong>Business School Lecture Notes</strong><em>Lecture stamp earned</em></div>
    <button class="go" disabled>Return to book →</button></div>
   </section>`)
  const back=q('.go')
  q('.result-head h2').focus({preventScroll:true})
  setTimeout(()=>back.disabled=false,350)
  // A host may immediately unmount on complete(). Wait for explicit dismissal.
  back.onclick=()=>{
   if(back.disabled||dead)return
   back.disabled=true
   back.onclick=null
   complete(result)
   if(dead||!root.isConnected)return
   if(preview)intro(true,false)
   else destroy()
  }
 }
 function pause(){root.inert=paused||document.hidden||turning;root.classList.toggle('paused',paused||document.hidden)}
 function destroy(){dead=true;cancelAnimationFrame(raf);clearTimeout(clock);controller?.abort();document.removeEventListener('visibilitychange',pause);audio?.close();poses.clear();root.remove()}
 document.addEventListener('visibilitychange',pause)
 root.addEventListener('click',e=>{if(e.target.closest('button'))ping()},true)
 for(const mood of ['confused','pleased','surprised']){
  const sprite=new Image()
  sprite.src=mediaFor('li-'+mood)
 }
 if(snapshot.businessSchool?.completed){
  stage();panel('<h2>Lecture Survived!</h2><div class="review"></div>')
  snapshot.businessSchool.feedback.forEach((f,i)=>{let p=document.createElement('p');p.textContent=snapshot.businessSchool.answers[i]+' — '+f;q('.review').append(p)})
 }else if(preview)intro();else start()
 pause()
 return {setPageProgress,setPaused(value){paused=value;pause()},destroy}
}

return {hotspots,BusinessSchool};})();

// 01 / audio
const {chime,toggleSound,isSoundOn}=(()=>{
/**
 * Member 01 — 独立试玩用的占位音效
 * 正式运行时 Sound 音量与音频资源由 07 负责，01 只在工具栏发出 toolbarAction('sound')。
 */

let context;
let enabled = false;

function chime(notes) {
  if (!enabled || !context) return;
  notes.forEach((frequency, index) => {
    const start = context.currentTime + index * 0.095;
    const voice = context.createOscillator();
    const gain = context.createGain();
    voice.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.05, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.48);
    voice.connect(gain).connect(context.destination);
    voice.start(start);
    voice.stop(start + 0.5);
  });
}

function toggleSound() {
  if(!window.AudioContext && !window.webkitAudioContext)return false;context ??= new (window.AudioContext || window.webkitAudioContext)();
  context.resume();
  enabled = !enabled;
  if (enabled) chime([523, 784]);
  return enabled;
}

function isSoundOn() {
  return enabled;
}

return {chime,toggleSound,isSoundOn};})();

// 01 / events
const {EVENTS,DOM_EVENT_PREFIX,createEventBridge}=(()=>{
/**
 * Member 01 — 与 07 公共层的事件桥
 *
 * 依据 00A_Module_Interface_v0.4.md 第 4 节与第 7 节：
 *   01 → 07 : objectClicked(objectId)、pageTurnDone(chapter)
 *   07 → 01 : enterModule(chapter)、moduleDone(chapter)、requestPageTurn(toChapter)
 *
 * 额外暴露工具栏事件（01 只发事件，不处理数据）：
 *   01 → 07 : toolbarAction(action)  action = 'sound' | 'map' | 'backpack' | 'reset-view'
 *   01 → 07 : bookOpened()
 *
 * 07 有两种接法，任选其一：
 *   A) 构造 PopUpBook 时传 handlers（推荐，类型明确）
 *   B) 监听 window 上的 CustomEvent，名为 `member01:<事件名>`，detail 为参数
 */

const EVENTS = Object.freeze({
  objectClicked: 'objectClicked',
  pageTurnDone: 'pageTurnDone',
  enterModule: 'enterModule',
  moduleDone: 'moduleDone',
  requestPageTurn: 'requestPageTurn',
  toolbarAction: 'toolbarAction',
  bookOpened: 'bookOpened'
});

const DOM_EVENT_PREFIX = 'member01:';

/**
 * handlers 可以只实现关心的事件；未实现时静默忽略，方便 01 独立试玩。
 * @param {Object} [handlers]
 * @returns {{emit:Function, on:Function, off:Function, has:Function}}
 */
function createEventBridge(handlers = {}) {
  const listeners = new Map();

  function on(name, fn) {
    if (!listeners.has(name)) listeners.set(name, new Set());
    listeners.get(name).add(fn);
    return () => off(name, fn);
  }

  function off(name, fn) {
    listeners.get(name)?.delete(fn);
  }

  function has(name) {
    return typeof handlers[name] === 'function' || (listeners.get(name)?.size || 0) > 0;
  }

  /** 01 主动派发；同时广播 DOM CustomEvent，让 07 无需显式订阅也能接 */
  function emit(name, detail) {
    if (!EVENTS[name]) throw new Error('[member01] unknown event: ' + name);
    handlers[name]?.(detail);
    for (const fn of listeners.get(name) || []) fn(detail);
    window.dispatchEvent(new CustomEvent(DOM_EVENT_PREFIX + name, { detail }));
  }

  return { emit, on, off, has };
}

return {EVENTS,DOM_EVENT_PREFIX,createEventBridge};})();

// 01 / scene-manifest
const {LIBRARY_SHEET_SIZE,LIBRARY_CUTOUTS,SCENE_MANIFEST,SCENE_BY_CHAPTER,getHotspotIds,resolveHotspot,ASSET_BASE_PATH}=(()=>{
/**
 * Member 01 — Exterior Pop-Up Book Scene Registry
 *
 * 每个跨页的独立纸艺物件都以书页为父级，登记字段与 00A_Module_Interface_v0.4.md
 * 第 7 节「场景登记」一致：ID、所在页、位置、比例、旋转、折叠轴、开合角度、
 * 延迟、点击事件。素材由 02–06 提供，01 只负责摆放。
 *
 * 坐标系（相对所在书页，而非整个跨页）：
 *   position.left  0..1  物件左边缘距书页左边的比例
 *   position.bottom 0..1 物件底边缘距书页底边的比例（纸艺物件立在页面上）
 *   scale          0..1  物件宽度相对书页宽度的比例
 *   rotation        deg   静态 z 轴旋转
 *   foldAxis       'bottom-edge' | 'spine-edge'
 *   foldAngleDeg   展开时与页面的夹角（90 = 立起）
 *   delay           ms    翻页后依次立起的延迟
 *   event           点击时通过 objectClicked(objectId) 发出的 ID；null 表示纯装饰
 *   interactive     是否当前可交互（决定金色发光提示）
 *   placeholder     true 表示该负责人的最终素材尚未交付，现用 CSS 卡纸几何占位
 *   shape           placeholder 为 true 时使用的几何体（见 member01.css 的 .shape01）
 *   cutout          04 的透明图层表切片名（shelf/arch/cat/desk/lamp/book/card/plant），
 *                   见 LIBRARY_CUTOUTS；用 background-size/position 按原图像素范围取图
 *   flip            true 时水平镜像该图层（复刻 04 的 scale(-1, 1) 构图）
 *   z               可选层叠序，控制桌前/桌后遮挡（默认按登记顺序）
 *   glow            false 时该热点仍可点击，但弱化发光提示（用于轻互动，突出章节主入口）
 *
 * 物件 ID 与 v0.4 第 5 节保持一致；02 的 CH01_SCENE_MANIFEST 使用 ch01_* 前缀，
 * 这里通过 alias 字段保留映射，07 可按任一命名查表。
 */

const P = 'bottom-edge';

/**
 * 04 交付的两张透明图层表（1254×1254）像素切片范围。
 * 与 src/member04/scene.js 的 libraryProp() 完全一致，01 用同一组数据把图层
 * 摆进书页，保证绘本里的构图与 04 独立试玩 .lib-spread 一致。
 * [sheet, x, y, width, height]
 */
const LIBRARY_SHEET_SIZE = 1254;
const LIBRARY_CUTOUTS = Object.freeze({
  shelf: ['furniture', 56, 10, 552, 623],
  arch: ['furniture', 680, 0, 509, 640],
  cat: ['furniture', 95, 633, 394, 613],
  desk: ['furniture', 600, 713, 636, 510],
  lamp: ['props', 100, 65, 425, 504],
  book: ['props', 594, 158, 638, 404],
  card: ['props', 99, 650, 412, 556],
  plant: ['props', 597, 634, 591, 598]
});

/** 序章 · 03 交付（郑佳贝）：香港街道、教科书、路牌 */
const prologue = {
  chapter: 0,
  id: 'prologue',
  eyebrow: 'PROLOGUE · THE BEGINNING',
  title: 'A Very Questionable Idea',
  subtitle: 'Somewhere near HKU',
  story: 'One ordinary morning, Nai Long found a Marketing textbook. It understood absolutely nothing, but suddenly felt ready for university.',
  prompt: 'Pick up the book →',
  owner: '03',
  placeholder: false,
  hero: { page: 'left', position: { left: 0.36, bottom: 0.15 }, scale: 0.36, expression: 'base' },
  objects: [
    { id: 'prologue_hills', asset: 'prologue-hills.png', page: 'left', position: { left: 0.28, bottom: 0.44 }, scale: 0.56, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 0, event: null, interactive: false },
    { id: 'prologue_street', asset: 'prologue-street.png', page: 'left', position: { left: 0.05, bottom: 0.36 }, scale: 0.44, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 90, event: null, interactive: false },
    { id: 'prologue_stairs', asset: 'prologue-stairs.png', page: 'left', position: { left: 0.18, bottom: 0.27 }, scale: 0.22, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 180, event: null, interactive: false },
    { id: 'prologue_grove', asset: 'prologue-trees.png', page: 'left', position: { left: 0.01, bottom: 0.29 }, scale: 0.22, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 240, event: null, interactive: false },
    { id: 'prologue_book', asset: 'prologue-book.png', page: 'left', position: { left: 0.70, bottom: 0.16 }, scale: 0.17, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 420, event: 'prologue_book', interactive: true, tooltip: 'Pick up the Marketing textbook' },
    { id: 'prologue_sun', asset: 'prologue-sun.png', page: 'right', position: { left: 0.02, bottom: 0.53 }, scale: 0.26, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 60, event: null, interactive: false },
    { id: 'prologue_clouds', asset: 'prologue-clouds.png', page: 'right', position: { left: 0.55, bottom: 0.49 }, scale: 0.30, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 120, event: null, interactive: false },
    { id: 'prologue_gate', asset: 'prologue-gate.png', page: 'right', position: { left: 0.13, bottom: 0.37 }, scale: 0.56, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 210, event: null, interactive: false },
    { id: 'prologue_trees', asset: 'prologue-trees.png', page: 'right', position: { left: 0.60, bottom: 0.27 }, scale: 0.30, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 270, event: null, interactive: false },
    { id: 'prologue_signpost', asset: 'prologue-signpost.png', page: 'right', position: { left: 0.32, bottom: 0.16 }, scale: 0.26, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 480, event: 'prologue_signpost', interactive: true, tooltip: 'Follow the HKU sign' }
  ]
};

/** 校园入口 / 换装 · 02 交付（楼嘉伟）：红砖入口、衣架、镜子、背包 */
const campus = {
  chapter: 1,
  id: 'campus_entrance',
  eyebrow: 'CHAPTER 01 / 04 · THE DISGUISE',
  title: 'Fake It Till You Make It',
  subtitle: 'Campus Entrance · Create your student look.',
  story: 'Apparently, looking like a student is the first step to becoming one.',
  prompt: 'Enter dressing room →',
  owner: '02',
  placeholder: false,
  hero: { page: 'left', position: { left: 0.36, bottom: 0.15 }, scale: 0.36, expression: 'confused' },
  objects: [
    { id: 'ch01_hku_building', asset: 'ch01_hku_building.png', page: 'left', position: { left: 0.06, bottom: 0.33 }, scale: 0.58, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 0, event: null, interactive: false },
    { id: 'ch01_clock_tower', asset: 'ch01_clock_tower.png', page: 'left', position: { left: 0.60, bottom: 0.35 }, scale: 0.29, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 110, event: null, interactive: false },
    { id: 'ch01_campus_greenery', asset: 'ch01_campus_greenery.png', page: 'left', position: { left: 0.01, bottom: 0.27 }, scale: 0.26, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 220, event: null, interactive: false },
    { id: 'dressing_rack', alias: 'ch01_clothing_rack', asset: 'ch01_clothing_rack.png', page: 'right', position: { left: 0.05, bottom: 0.31 }, scale: 0.46, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 90, event: 'dressing_rack', interactive: true, tooltip: 'Inspect Clothing Rack · Enter Dressing Room' },
    { id: 'entrance_mirror', alias: 'ch01_mirror', asset: 'ch01_mirror.png', page: 'right', position: { left: 0.55, bottom: 0.29 }, scale: 0.38, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 170, event: 'entrance_mirror', interactive: true, tooltip: 'Check Mirror Reflection' },
    { id: 'entrance_backpack', alias: 'ch01_backpack', asset: 'prop_backpack.png', page: 'right', position: { left: 0.06, bottom: 0.14 }, scale: 0.19, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 300, event: 'entrance_backpack', interactive: true, tooltip: 'Inspect Student Backpack' },
    { id: 'ch01_desk', asset: 'ch01_desk.png', page: 'right', position: { left: 0.29, bottom: 0.14 }, scale: 0.34, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 250, event: null, interactive: false },
    { id: 'ch01_coffee', asset: 'prop_coffee.png', page: 'right', position: { left: 0.34, bottom: 0.31 }, scale: 0.12, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 360, event: null, interactive: false },
    { id: 'ch01_textbook', asset: 'prop_textbook.png', page: 'right', position: { left: 0.46, bottom: 0.30 }, scale: 0.14, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 400, event: null, interactive: false }
  ]
};

/**
 * 图书馆 · 04 交付（徐刘锶谣）终版构图
 * 04 的 .lib-spread 以整跨页（aspect 2.08）为坐标系，01 书本为 2.05，比例几乎一致。
 * 换算：left(单页) = 2*L - (右页?1:0)，scale(单页) = 2*width，bottom 不变；
 * aspect = 2.05*width/height，复刻 04 图层在容器里的非等比铺展（书桌尤其明显）。
 */
const library = {
  chapter: 2,
  id: 'library',
  eyebrow: 'CHAPTER 02 / 04 · MAIN LIBRARY',
  title: 'Fighting for My Life',
  subtitle: 'Main Library · Fifteen seconds of pure academia.',
  story: 'The library is very quiet. Nai Long is very sleepy. Collect five knowledge cards before the fifteen seconds run out.',
  prompt: 'Start studying →',
  owner: '04',
  placeholder: false,
  hero: { page: 'right', position: { left: 0.22, bottom: 0.35 }, scale: 0.40, expression: 'sleepy', z: 2 },
  objects: [
    // 左页：两组书架、盆栽书堆、管理员猫（04 .lib-left）
    { id: 'library_shelf_back', cutout: 'shelf', aspect: 0.897, page: 'left', position: { left: 0.16, bottom: 0.38 }, scale: 0.42, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 0, event: null, interactive: false },
    { id: 'library_shelf_front', cutout: 'shelf', aspect: 0.891, flip: true, page: 'left', position: { left: 0.56, bottom: 0.40 }, scale: 0.40, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 120, event: null, interactive: false },
    { id: 'library_plant', cutout: 'plant', aspect: 0.974, page: 'left', position: { left: 0.66, bottom: 0.27 }, scale: 0.19, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 300, event: null, interactive: false },
    { id: 'library_librarian', cutout: 'cat', aspect: 0.631, page: 'left', position: { left: 0.28, bottom: 0.21 }, scale: 0.24, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 220, event: 'library_librarian', interactive: true, glow: false, tooltip: 'Librarian · Quiet please' },
    // 右页：拱窗、书桌、奶龙(hero)、台灯、摊开的书、咖啡（04 .lib-right）
    { id: 'library_arch', cutout: 'arch', aspect: 0.783, page: 'right', position: { left: 0.04, bottom: 0.42 }, scale: 0.42, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 60, event: null, interactive: false },
    { id: 'library_arch_twin', cutout: 'arch', aspect: 0.783, flip: true, page: 'right', position: { left: 0.44, bottom: 0.42 }, scale: 0.42, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 160, event: null, interactive: false },
    { id: 'library_desk', cutout: 'desk', aspect: 2.961, z: 3, page: 'right', position: { left: 0.04, bottom: 0.18 }, scale: 0.78, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 260, event: null, interactive: false },
    { id: 'library_coffee', asset: 'prop_coffee.png', z: 4, page: 'right', position: { left: 0.15, bottom: 0.33 }, scale: 0.10, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 420, event: 'library_coffee', interactive: true, glow: false, tooltip: 'A suspiciously useful coffee' },
    { id: 'library_textbook', cutout: 'book', aspect: 2.208, z: 4, page: 'right', position: { left: 0.28, bottom: 0.34 }, scale: 0.28, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 360, event: 'library_textbook', interactive: true, tooltip: 'Open the 15-second library game' },
    { id: 'library_lamp', cutout: 'lamp', aspect: 0.837, z: 4, page: 'right', position: { left: 0.58, bottom: 0.335 }, scale: 0.16, rotation: 0, foldAxis: P, foldAngleDeg: 90, delay: 320, event: 'library_lamp', interactive: true, glow: false, tooltip: 'Library desk lamp' }
  ]
};

function prop(id,asset,page,left,bottom,scale,z,tooltip,glow=false){
 return {id,asset,page,position:{left,bottom},scale,z,rotation:0,foldAxis:P,foldAngleDeg:90,delay:Math.min(400,50*z),event:tooltip?id:null,interactive:!!tooltip,tooltip,glow}
}
const L='left',R='right';
const business={chapter:3,id:'business_school',eyebrow:'CHAPTER 03 / 04 · BUSINESS SCHOOL',title:'I Definitely Did the Reading',subtitle:'HKU Business School',story:'The professor makes eye contact. Three questions stand between Nai Long and a very unlikely graduation.',prompt:'Face the professor →',
hero:{page:L,position:{left:.36,bottom:.18},scale:.39,expression:'proud',z:4},
objects:[
 prop('hall','bs-hall.svg',L,.015,.56,1,1),
 prop('wall','bs-interior.svg',R,.01,.56,.98,1),
 prop('bschool_classmate','bs-student0.webp',L,.11,.41,.23,2,'Ask a classmate'),
 prop('friend','bs-student1.webp',L,.65,.42,.22,2),
 prop('row','bs-desk.svg',L,.065,.305,.86,3),
 prop('desk','bs-desk.svg',L,.24,.07,.61,5),
 prop('bschool_textbook','prop_textbook.png',L,.66,.196,.17,6,'Reading tip'),
 prop('bschool_screen','bs-screen.svg',R,.045,.373,.53,2,'Today’s topic'),
 prop('bschool_professor','bs-li-neutral.webp',R,.54,.31,.36,4,'Answer Professor Li’s questions',true),
 prop('lectern','bs-lectern.svg',R,.505,.115,.42,5),
 prop('ivy','ch01_campus_greenery.png',R,.05,.16,.28,3)
]};
const graduation={chapter:4,id:'graduation',eyebrow:'CHAPTER 04 / 04 · GRADUATION',title:'Graduated Somehow',subtitle:'Graduation Hall',story:'The band starts playing. There is a spare cap on the stage, and nobody has asked to see a student ID. Yet.',prompt:'Put on the cap →',
hero:{page:L,position:{left:.37,bottom:.105},scale:.43,expression:'happy',z:5},
objects:[
 prop('gold_sun','prologue-sun.png',L,.38,.5,.26,1),
 prop('tower','ch01_clock_tower.png',L,.035,.31,.37,2),
 prop('hall','ch01_hku_building.png',L,.25,.25,.75,3),
 prop('grove','prologue-trees.png',L,.007,.14,.36,4),
 prop('arches','bs-hall.svg',R,.02,.51,.972,1),
 prop('witness','bs-student1.webp',R,.68,.38,.224,2),
 prop('grad_stage','dais.svg',R,.06,.1,.87,3,'Walk onto the stage',true),
 prop('grad_cap','cap.svg',R,.14,.376,.32,4,'Wear the mortarboard',true),
 prop('grad_certificate','scroll.svg',R,.49,.32,.28,5,'Receive your results',true),
 prop('ivy','ch01_campus_greenery.png',R,.72,.06,.28,6)
]};
const report={chapter:5,id:'report',eyebrow:'EPILOGUE · YOUR DAY AT HKU',title:'The Final Report',subtitle:'Four stamps, one improbable day.',story:'',prompt:'Read it again ↻',objects:[]};
const SCENE_MANIFEST = Object.freeze([prologue, campus, library, business, graduation, report]);

const SCENE_BY_CHAPTER = Object.freeze(
  new Map(SCENE_MANIFEST.map(scene => [scene.chapter, scene]))
);

/** 取得某章全部可点击物件 ID（含别名），供 07 建查表用 */
function getHotspotIds(chapter) {
  const scene = SCENE_BY_CHAPTER.get(chapter);
  if (!scene) return [];
  return scene.objects.filter(object => object.event).flatMap(object =>
    object.alias ? [object.event, object.alias] : [object.event]
  );
}

/** 把 02 的 ch01_* 前缀别名解析成 v0.4 的事件 ID */
function resolveHotspot(objectId) {
  for (const scene of SCENE_MANIFEST) {
    for (const object of scene.objects) {
      if (object.event === objectId || object.alias === objectId) {
        return { chapter: scene.chapter, objectId: object.event, object };
      }
    }
  }
  return null;
}

const ASSET_BASE_PATH = './assets/images';

return {LIBRARY_SHEET_SIZE,LIBRARY_CUTOUTS,SCENE_MANIFEST,SCENE_BY_CHAPTER,getHotspotIds,resolveHotspot,ASSET_BASE_PATH};})();

// 01 / toolbar
const {createChrome}=(()=>{
/**
 * Member 01 — 统一界面：左上标题、右上工具栏、左下故事文字、右下翻页/进度
 * 工具栏只负责界面与发事件；Sound / Map / Backpack 的数据与状态由 07 负责。
 */

const LABELS = {
  marketing_textbook: 'Marketing Textbook',
  library_bonus_coffee: 'Bonus Coffee',
  library_survivor: 'Library Survivor Stamp',
  campus_entrance: 'Campus Entrance Stamp'
};

function pretty(id) {
  return LABELS[id] || String(id).replace(/[_-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

function createChrome(root, { bridge, chime }) {
  const masthead = document.createElement('header');
  masthead.className = 'masthead01';
  masthead.innerHTML = `<div class="edition01"><span aria-hidden="true"></span>One Day at HKU</div>
    <small class="eyebrow01"></small><h1 class="title01"></h1><em class="subtitle01"></em>`;

  const tools = document.createElement('div');
  tools.className = 'tools01';
  tools.innerHTML = `
    <button type="button" data-tool="reset-view" title="Reset the camera only">↺ Reset view</button>
    <button type="button" data-tool="sound" aria-pressed="false">♪ Sound off</button>
    <button type="button" data-tool="map">Map</button>
    <button type="button" data-tool="backpack">Bag</button>`;

  const reading = document.createElement('footer');
  reading.className = 'reading01';
  reading.innerHTML = `<div class="storyline01"><small>Nai Long’s story</small><p aria-live="polite"></p></div>
    <div class="pager01">
      <button type="button" class="prompt01"></button>
      <div class="progress01"><span class="dots01"></span><small class="counter01"></small></div>
      <div class="corners01">
        <button type="button" data-turn="prev" aria-label="Previous page">←</button>
        <button type="button" data-turn="next" aria-label="Turn page">↷</button>
      </div>
    </div>`;

  const backpack = document.createElement('dialog');
  backpack.className = 'backpack01';
  backpack.innerHTML = `<button type="button" class="close01" aria-label="Close">×</button>
    <h2>Student Backpack</h2><p class="backpack-sub01">Souvenirs from your day at HKU</p>
    <ul class="backpack-list01"></ul>`;
  backpack.querySelector('.close01').onclick = () => backpack.close();

  root.prepend(masthead, tools, reading, backpack);

  const eyebrow = masthead.querySelector('.eyebrow01');
  const title = masthead.querySelector('.title01');
  const subtitle = masthead.querySelector('.subtitle01');
  const story = reading.querySelector('.storyline01 p');
  const prompt = reading.querySelector('.prompt01');
  const dots = reading.querySelector('.dots01');
  const counter = reading.querySelector('.counter01');
  const soundButton = tools.querySelector('[data-tool="sound"]');

  tools.addEventListener('click', event => {
    const button = event.target.closest('[data-tool]');
    if (!button) return;
    const action = button.dataset.tool;
    if (action === 'reset-view') {
      // Reset View 只重置镜头，绝不改章节、状态或进度
      root.dispatchEvent(new CustomEvent('member01:reset-camera'));
      chime?.([392, 523]);
      return;
    }
    bridge.emit('toolbarAction', action);
  });

  reading.addEventListener('click', event => {
    const turn = event.target.closest('[data-turn]');
    if (turn) bridge.emit('toolbarAction', turn.dataset.turn === 'prev' ? 'turn-prev' : 'turn-next');
  });

  return {
    setScene(scene, chapter, total) {
      eyebrow.textContent = scene.eyebrow;
      title.textContent = scene.title;
      subtitle.textContent = scene.subtitle;
      story.textContent = scene.story;
      prompt.textContent = scene.prompt;
      counter.textContent = String(chapter + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
      dots.replaceChildren(...Array.from({ length: total }, (_, i) => {
        const dot = document.createElement('i');
        dot.className = i === chapter ? 'is-current01' : '';
        return dot;
      }));
    },
    setStory(text) { story.textContent = text; },
    setPrompt(text) { prompt.textContent = text; },
    onPrompt(fn) { prompt.addEventListener('click', fn); },
    setSound(on) {
      soundButton.textContent = on ? '♫ Sound on' : '♪ Sound off';
      soundButton.setAttribute('aria-pressed', String(on));
    },
    setMapOpen(open) { root.classList.toggle('is-map-open01', open); },
    setModuleView(on) { root.classList.toggle('is-module01', on); },
    setTurnEnabled(enabled) {
      root.querySelectorAll('[data-turn]').forEach(b => { b.disabled = !enabled; });
    },
    openBackpack(inventory = []) {
      const list = backpack.querySelector('.backpack-list01');
      list.replaceChildren(...(inventory.length ? inventory.map(id => {
        const li = document.createElement('li');
        li.textContent = pretty(id);
        return li;
      }) : [Object.assign(document.createElement('li'), {
        className: 'empty01', textContent: 'Empty for now — go earn a stamp.'
      })]));
      if (!backpack.open) backpack.showModal();
    },
    closeBackpack() { if (backpack.open) backpack.close(); }
  };
}

return {createChrome};})();

// 01 / turn
const {turnPage}=(()=>{
/**
 * Member 01 — Bidirectional Fold & Page Turn
 *
 * 与 03 已验收的翻页观感保持一致（同一套 2D 矩阵投影，无真实纸张物理模拟）：
 *   禁止交互 → 纸艺结构绕底部折痕倒下 → 书页绕书脊旋转 → 新物件依次立起 → 恢复交互
 * 总时长 2150ms（规范 1.8–2.4s）。
 *
 * 关键约束（群内统一标准）：
 *   * 素材跟随书页同步折叠和展开 —— 物件与 .leaf01 共用同一组 cos/sin 投影帧。
 *   * 翻页完成后不重复播放动画 —— 入场/待机 CSS 动画在 .is-turning01 期间全部禁用；
 *     立起序列只在本函数内播一次，结束后立即 cancel，静态终态即为展开状态。
 */

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = t => Math.min(1, Math.max(0, t));
const ease = t => (1 - Math.cos(Math.PI * clamp(t))) / 2;
const DURATION = 2150;
const ELEVATION = 0.76;

function bindPage(scene, side, spread) {
  const moving = document.createElement('div');
  moving.className = 'fold-scene01 moving01';
  moving.setAttribute('aria-hidden', 'true');
  moving.inert = true;
  scene.classList.add('fold-scene01');
  scene.setAttribute('aria-hidden', 'true');
  scene.inert = true;

  // 翻转叶从书页转成 leaf：正向用右页，反向用左页
  const paper = scene.querySelector(side > 0 ? '.page01--right' : '.page01--left');
  paper.className = 'leaf01' + (side < 0 ? ' reverse01' : '');
  moving.append(paper);
  spread.append(scene, moving);

  const width = scene.clientWidth;
  const tabs = Array.from(scene.querySelectorAll('.props01 .prop01'), piece => {
    const layer = piece.parentElement; // .props01 层，占半页
    const center = layer.offsetLeft + piece.offsetLeft + piece.offsetWidth / 2;
    const bottom = layer.offsetTop + piece.offsetTop + piece.offsetHeight;
    const distance = side * (center / width - 0.5);
    const delay = parseFloat(piece.style.getPropertyValue('--delay')) || 0;
    return { piece, distance, bottom, delay };
  });
  return { moving, paper, tabs, side, width };
}

/** 页面与卡纸物件围绕同一书脊投影；raise=true 时用 delay 做依次立起 */
function animatePage({ moving, paper, tabs, side, width }, play, raise) {
  const local = t => side === 1 ? t : 1 - t;
  const positions = Array.from({ length: 61 }, (_, index) => {
    const phase = local(index / 60);
    const angle = Math.PI * ease(phase);
    return { phase, cos: Math.cos(angle), sin: side * Math.sin(angle) };
  });

  play(paper, positions.map(({ cos, sin }) => ({
    transform: `matrix(${Math.max(0, cos)},${-ELEVATION * sin},0,1,0,0)`
  })));
  play(moving, positions.map(({ phase }) => ({ zIndex: phase < 0.5 ? 3 : 2 })));

  for (const { piece, distance, delay } of tabs) {
    const shift = raise ? delay / DURATION : 0;
    const x = side * distance * width;
    play(piece, positions.map(({ phase, cos, sin }) => {
      // second（新场景）的 phase 从 1 递减到 0，延迟 = 保持较大的 phase（折叠态更久）
      const p = raise ? Math.min(1, phase + shift) : phase;
      if (distance > 0) {
        const dx = x * (cos - 1);
        const dy = -x * ELEVATION * sin;
        const tuck = 1 - ease((p - 0.48) / 0.16);
        return {
          transform: `matrix(${cos},${-ELEVATION * sin},${sin * tuck},${cos * tuck},${dx},${dy})`,
          opacity: 1 - ease((p - 0.55) / 0.075)
        };
      }
      const crease = ease((p - 0.37 + distance * 0.43) / 0.21);
      return {
        transform: `matrix(${1 - crease},0,${side * crease * 0.48},1,0,0)`,
        opacity: 1 - ease((crease - 0.82) / 0.18)
      };
    }));
  }
}

/**
 * @param {HTMLElement} root   01 的根容器（.book01）
 * @param {Function} render    同步渲染新跨页的函数，由 controller 传入
 * @param {Object} options     { reverse:boolean, duration:number }
 */
async function turnPage(root, render, options = {}) {
  if (root.inert) return false;
  const duration = options.duration || DURATION;
  const reverse = Boolean(options.reverse);
  const spread = root.querySelector('.spread01');
  spread.style.transform = '';
  const top = spread.getBoundingClientRect().top;
  const old = spread.cloneNode(true);
  old.style.removeProperty('--view01');
  old.style.transform = '';

  render();
  if (reduced.matches) return true;

  const next = spread.cloneNode(true);
  root.inert = true;
  root.classList.add('is-turning01');
  const animations = [];
  const play = (element, frames) => {
    animations.push(element.animate(frames, {
      duration, fill: 'both', direction: reverse ? 'reverse' : 'normal'
    }));
  };
  try {
    const first = bindPage(reverse ? next : old, 1, spread);
    const second = bindPage(reverse ? old : next, -1, spread);
    const offset = top - spread.getBoundingClientRect().top;
    const displacement = [{ transform: `translateY(${offset}px)` }, { transform: 'translateY(0px)' }];
    play(spread, reverse ? displacement.reverse() : displacement);
    animatePage(first, play, false);
    animatePage(second, play, true);
    for (const label of root.querySelectorAll('.masthead01, .reading01')) {
      play(label, Array.from({ length: 61 }, (_, i) => ({
        opacity: ease(((reverse ? 1 - i / 60 : i / 60) - 0.43) / 0.4)
      })));
    }
    const clock = document.timeline.currentTime;
    for (const animation of animations) animation.startTime = clock;
    await Promise.all(animations.map(animation => animation.finished));
  } finally {
    animations.forEach(animation => animation.cancel());
    spread.querySelectorAll('.fold-scene01').forEach(scene => scene.remove());
    root.classList.remove('is-turning01');
    root.inert = false;
  }
  return true;
}

return {turnPage};})();

// 01 / spread
const {feedback,renderSpread,setActiveHotspots,updateHero}=(()=>{
/**
 * Member 01 — Spread Renderer
 *
 * 把 scene-manifest.js 登记的物件摆进书页。所有独立纸艺物件都以所在页的
 * .props01 层为父级，带底部折痕 tab、接触阴影、纸张厚度和静态旋转。
 * 翻页时 turn.js 直接对这些 DOM 做投影，因此素材天然跟随书页同步折叠/展开。
 */


const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * 04 的透明图层表切片：把 1254×1254 的 sprite sheet 按登记项的 aspect 铺进纸片，
 * 再用 background-position 把指定像素范围对齐到纸片左上角。
 * 与 src/member04/scene.js 的 libraryProp() 同一套算法，保证构图不走样。
 */
function makeCutout(object) {
  const spec = LIBRARY_CUTOUTS[object.cutout];
  const cut = document.createElement('span');
  cut.className = 'cutout01';
  cut.dataset.cutout = object.cutout;
  if (!spec) return cut;
  const [sheet, x, y, w, h] = spec;
  const size = LIBRARY_SHEET_SIZE;
  const position = (offset, length) => (offset / (size - length) * 100) + '%';
  cut.dataset.sheet = sheet;
  cut.style.backgroundSize = `${100 * size / w}% ${100 * size / h}%`;
  cut.style.backgroundPosition = `${position(x, w)} ${position(y, h)}`;
  cut.style.aspectRatio = String(object.aspect || w / h);
  if (object.flip) cut.dataset.flip = 'true';
  return cut;
}

function makeProp(object, scene, onClick, chime) {
  const interactive = Boolean(object.event);
  const el = document.createElement(interactive ? 'button' : 'div');
  el.className = 'prop01' + (interactive ? ' is-hotspot01' : '') +
    (object.placeholder ? ' is-placeholder01' : '');
  el.dataset.propId = object.id;
  el.dataset.eventId = object.event || '';
  el.dataset.page = object.page;
  el.style.setProperty('--x', object.position.left);
  el.style.setProperty('--y', object.position.bottom);
  el.style.setProperty('--w', object.scale);
  el.style.setProperty('--rot', (object.rotation || 0) + 'deg');
  el.style.setProperty('--delay', (object.delay || 0) + 'ms');
  el.style.setProperty('--sway', ((object.delay || 0) % 700) / 700);
  el.style.setProperty('--fold', object.foldAngleDeg + 'deg');
  el.dataset.foldAxis = object.foldAxis;
  if (object.cutout) el.classList.add('is-cutout01');
  if (object.glow === false) el.dataset.glow = 'false';
  if (Number.isFinite(object.z)) el.style.zIndex = String(object.z);

  const body = document.createElement('span');
  body.className = 'prop-body01';
  if (object.cutout) {
    body.append(makeCutout(object));
  } else if (object.asset) {
    const img = document.createElement('img');
    img.src = artURL(object.asset);
    img.alt = '';
    img.draggable = false;
    body.append(img);
  } else {
    const shape = document.createElement('span');
    shape.className = 'shape01';
    shape.dataset.shape = object.shape || 'arch';
    body.append(shape);
  }
  const tab = document.createElement('span');
  tab.className = 'prop-tab01';
  const shadow = document.createElement('span');
  shadow.className = 'prop-shadow01';
  el.append(shadow, tab, body);

  if (interactive) {
    el.type = 'button';
    el.setAttribute('aria-label', object.tooltip || object.id);
    el.title = object.tooltip || object.id;
    el.addEventListener('click', () => {
      if (el.disabled || scene.root?.inert) return;
      feedback(el);
      chime?.([659, 784]);
      onClick(object.event, object);
    });
  }
  return el;
}

/** 点击反馈：纸片被按下再回弹，不是淡入淡出 */
function feedback(el) {
  if (reduced.matches) return;
  el.getAnimations().filter(a => a.id === 'press01').forEach(a => a.cancel());
  const body = el.querySelector('.prop-body01') || el;
  body.animate(
    [{ transform: 'scale(1)' }, { transform: 'scale(.93) rotate(-2.5deg)' }, { transform: 'scale(1)' }],
    { id: 'press01', duration: 340, easing: 'ease-out' }
  );
}

/**
 * 渲染一个跨页。
 * @param {HTMLElement} spread  .spread01 容器
 * @param {Object} scene        SCENE_MANIFEST 的一项
 * @param {Object} state        07 给的只读快照（outfit / inventory / progress）
 * @param {Object} hooks        { onClick(objectId, object), chime(notes), root }
 * @returns {{destroy:Function, hero:Object|null, props:Map}}
 */
function renderSpread(spread, scene, state, hooks = {}) {
  spread.replaceChildren();
  spread.dataset.chapter = scene.chapter;
  spread.dataset.scene = scene.id;

  for (const side of ['left', 'right']) {
    const paper = document.createElement('div');
    paper.className = `page01 page01--${side}`;
    paper.setAttribute('aria-hidden', 'true');
    const layer = document.createElement('div');
    layer.className = `props01 props01--${side}`;
    layer.dataset.page = side;
    spread.append(paper, layer);
  }
  const crease = document.createElement('div');
  crease.className = 'crease01';
  spread.append(crease);

  const left = spread.querySelector('.props01--left');
  const right = spread.querySelector('.props01--right');
  const props = new Map();

  for (const object of scene.objects) {
    const el = makeProp(object, { root: hooks.root }, hooks.onClick, hooks.chime);
    (object.page === 'left' ? left : right).append(el);
    props.set(object.id, { el, object });
  }

  // 统一奶龙形象：复用 02 的 createCharacterView，按 outfit 与表情叠加
  let hero = null;
  const spec = scene.hero;
  if (spec) {
    const holder = document.createElement('div');
    holder.className = 'prop01 hero01';
    holder.dataset.propId = 'nailong_standee';
    holder.dataset.page = spec.page;
    holder.style.setProperty('--x', spec.position.left);
    holder.style.setProperty('--y', spec.position.bottom);
    holder.style.setProperty('--w', spec.scale);
    holder.style.setProperty('--rot', '0deg');
    holder.style.setProperty('--delay', '380ms');
    holder.style.setProperty('--sway', '.2');
    holder.style.setProperty('--fold', '90deg');
    holder.dataset.foldAxis = 'bottom-edge';
    if (Number.isFinite(spec.z)) holder.style.zIndex = String(spec.z);
    const body = document.createElement('span');
    body.className = 'prop-body01';
    holder.append(body, Object.assign(document.createElement('span'), { className: 'prop-tab01' }));
    (spec.page === 'left' ? left : right).append(holder);
    hero = createCharacterView(body, {
      assetBasePath: ASSET_BASE_PATH,
      expression: spec.expression || 'base',
      outfit: scene.chapter===0?{}:scene.chapter===5?graduateLook:state?.outfit || {}
    });
    hero.update?.({ tilt: 'idle' });
  }

  return {
    hero,
    props,
    destroy() { hero?.destroy(); spread.replaceChildren(); }
  };
}

/** 只让当前可交互的物件发光（其余保持静态），由 controller 在剧情推进时调用 */
function setActiveHotspots(spread, ids) {
  // ids 省略 = 全部启用；传 [] = 全部禁用（例如毕业仪式结束后）
  const all = !ids;
  const active = new Set(ids || []);
  for (const el of spread.querySelectorAll('.is-hotspot01')) {
    const on = all || active.has(el.dataset.propId) || active.has(el.dataset.eventId);
    el.classList.toggle('is-active01', Boolean(on));
    el.disabled = !on;
  }
}

/** 供 07 / 03 / 02 更新奶龙表情与造型，不重建书本 */
function updateHero(controller, patch) {
  controller?.hero?.update?.(patch);
}

return {feedback,renderSpread,setActiveHotspots,updateHero};})();

// 01 / book
const {createPopUpBook}=(()=>{
/**
 * Member 01 — PopUpBook Controller
 *
 * 交付：封面与开书动画、统一书本几何、五个外部跨页（+ 报告跨页）、折叠翻页、
 * 镜头推进与拉远、Reset View、统一标题/工具栏/翻页进度。
 * 不提交任何数据；只发 objectClicked / pageTurnDone，响应 07 的三个事件。
 */


const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function coverMarkup(){
 const layer=(name,x,b,w,rot=0)=>`<img alt="" draggable="false" style="left:${x}%;bottom:${b}%;width:${w}%;rotate:${rot}deg" src="${artURL(name+'.png')}">`;
 return `<div class="front">
  <div class="fillet"><b>✦</b><b>✦</b><b>✦</b><b>✦</b></div>
  <div class="binding"></div>
  <div class="booktitle">
    <div class="imprint">A POP-UP ADVENTURE</div>
    <h1>Don’t Get<br>Caught<span>!</span></h1>
    <div class="sub">One Day at HKU</div>
    <div class="fleu">✦</div>
    <p>One dragon. Zero student ID.<br>One day to graduate.</p>
    <button class="open-button01">Open the Book <span>→</span></button>
  </div>
  <div class="plate">
    <div class="vista"><div class="orb"></div>
     <svg viewBox="0 0 400 420" aria-hidden="true"><path fill="#749299" d="M0 240L82 114 136 179 224 106 400 219V420H0Z"/><path fill="#577b75" d="M0 174L103 221 189 152 286 240 400 182V420H0Z"/><path fill="#91a26b" d="M0 280Q99 242 213 260T400 249V420H0Z"/><path fill="#e8cea1" d="M177 249Q242 263 102 325T141 420H391Q136 349 212 317T211 249Z"/></svg>
    ${layer('prologue-clouds',4,50,30)}
    ${layer('ch01_clock_tower',47,33,38)}
    ${layer('ch01_hku_building',4,23,65)}
    ${layer('prologue-trees',65,16,44)}
    ${layer('ch01_campus_greenery',-10,9,46)}
    </div>
    ${layer('nailong_happy',18,-8,64,-5)}
    ${layer('prop_backpack',4,-1,26,-8)}
    ${layer('prologue-book',69,-4,31,8)}
    <i>✦</i><i>✧</i><i>✦</i>
  </div>
 </div>`
}
/**
 * @param {HTMLElement} container 挂载容器
 * @param {Object} options { state, handlers, startChapter, scenes, activeHotspotsFor }
 */
function createPopUpBook(container, options = {}) {
  // 组员可用 options.scenes 传入自己的占位跨页，先验证折叠翻页再换最终素材；
  // 不传时用 01 登记的 SCENE_MANIFEST。场景结构与 scene-manifest.js 一致即可。
  const manifest = options.scenes || SCENE_MANIFEST;
  const byChapter = options.scenes
    ? new Map(manifest.map(scene => [scene.chapter, scene]))
    : SCENE_BY_CHAPTER;
  const root = document.createElement('div');
  root.className = 'book01 is-closed01';
  root.style.setProperty('--yaw01', '0deg');
  root.style.setProperty('--pitch01', '0deg');
  root.innerHTML = `<div class="stage01">
      <div class="volume01">
        <div class="block01" aria-hidden="true"></div>
        <div class="spread01"></div>
        <div class="spine01" aria-hidden="true"></div>
        <div class="ribbon01" aria-hidden="true"></div>
        <div class="cover01">${coverMarkup()}</div>
      </div>
    </div>`;
  container.append(root);

  const bridge = createEventBridge(options.handlers || {});
  const chrome = createChrome(root, { bridge, chime });
  const volume = root.querySelector('.volume01');
  const spread = root.querySelector('.spread01');
  const cover = root.querySelector('.cover01');

  let state = options.state || { outfit: {}, inventory: [], progress: {} };
  let chapter = options.startChapter ?? 0;
  let current = null;
  let opened = false;
  let yaw = 0;
  let pitch = 0;
  const disposers = [];

  function activeIdsFor(scene) {
    // 07 可通过 activeHotspotsFor 精确控制「当前可交互物件」的发光提示
    if (typeof options.activeHotspotsFor === 'function') {
      return options.activeHotspotsFor(scene, chapter, state);
    }
    return scene.objects.filter(o => o.interactive).map(o => o.event);
  }

  function renderCurrent() {
    const scene = byChapter.get(chapter);
    current?.destroy();
    current = renderSpread(spread, scene, state, {
      root,
      chime,
      onClick: (objectId, object) => bridge.emit('objectClicked', objectId)
    });
    chrome.setScene(scene, chapter, manifest.length);
    setActiveHotspots(spread, activeIdsFor(scene));
  }

  /** 一次性立起纸艺结构；cancel 后回到 CSS 静态终态，绝不重复播放 */
  function raiseProps() {
    if (reduced.matches) return Promise.resolve();
    const animations = [];
    for (const el of spread.querySelectorAll('.prop01')) {
      const delay = parseFloat(el.style.getPropertyValue('--delay')) || 0;
      animations.push(el.animate(
        [{ transform: 'rotateX(-86deg) scaleY(.62)', opacity: 0 },
         { transform: 'none', opacity: 1 }],
        { duration: 620, delay, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'backwards' }
      ));
    }
    return Promise.all(animations.map(a => a.finished))
      .then(() => animations.forEach(a => a.cancel()));
  }

  /** 封面展开 + 书本打开（约 2 秒）+ 纸艺结构立起 */
  async function open() {
    if (opened) return;
    opened = true;root.inert=true;
    root.classList.add('is-opening01');
    if (!reduced.matches) {
      const animations = [
        cover.animate(
          [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-112deg)' }],
          { duration: 1350, easing: 'cubic-bezier(.33,.02,.24,1)', fill: 'forwards' }
        ),
        volume.animate(
          [{ transform: 'rotateX(5deg) scale(.87)' }, { transform: 'rotateX(5deg) scale(1)' }],
          { duration: 1350, easing: 'cubic-bezier(.25,.8,.3,1)', fill: 'backwards' }
        )
      ];
      animations[1].startTime = animations[0].startTime = document.timeline.currentTime;
      await Promise.all(animations.map(a => a.finished));
      animations[1].cancel();
    }
    cover.remove();
    root.classList.remove('is-closed01', 'is-opening01');
    root.classList.add('is-open01');
    await raiseProps();
    chrome.setTurnEnabled(true);
    root.inert=false;bridge.emit('bookOpened');
  }

  cover.querySelector('.open-button01').addEventListener('click', open);

  /** 翻到指定章节；转场期间禁用点击，结束后发 pageTurnDone */
  async function go(toChapter, opts = {}) {
    if (!opened || !byChapter.has(toChapter) || root.inert || !options.canVisit(toChapter)) return false;
    const reverse = opts.reverse ?? toChapter < chapter;
    const useTurn = opts.turn !== false && !reduced.matches;
    if (useTurn) {
      const ok = await turnPage(root, () => { chapter = toChapter; renderCurrent(); }, { reverse });
      if (!ok) return false;
    } else {
      chapter = toChapter;
      renderCurrent();
      await raiseProps();
    }
    bridge.emit('pageTurnDone', chapter);
    return true;
  }

  /** 07 → 01 的统一入口 */
  function handle(name, payload) {
    switch (name) {
      case 'enterModule':
        chrome.setModuleView(true);
        chrome.setTurnEnabled(false);
        break;
      case 'moduleDone':
        chrome.setModuleView(false);
        chrome.setTurnEnabled(true);
        break;
      case 'requestPageTurn':
        return go(Number(payload));
      case 'setState':
        state = payload || state;
        if (chapter>0 && chapter<4 && current?.hero) current.hero.update?.({ outfit: state.outfit || {} });
        return true;
      case 'setActiveHotspots':
        setActiveHotspots(spread, payload);
        return true;
      case 'setMapOpen':
        chrome.setMapOpen(Boolean(payload));
        return true;
      case 'resetView':
        resetView();
        return true;
      default:
        return false;
    }
  }

  function resetView() {
    yaw = pitch = 0;
    root.style.setProperty('--yaw01', '0deg');
    root.style.setProperty('--pitch01', '0deg');
    volume.classList.remove('is-rotating01');
  }

  root.addEventListener('member01:reset-camera', resetView);

  // 07 也可以完全通过 DOM 事件接入，无需持有 controller 引用
  const inbound = ['enterModule', 'moduleDone', 'requestPageTurn', 'setState',
    'setActiveHotspots', 'setMapOpen'];
  for (const name of inbound) {
    const listener = event => handle(name, event.detail);
    window.addEventListener('member07:' + name, listener);
    disposers.push(() => window.removeEventListener('member07:' + name, listener));
  }

  // 固定正面略俯视镜头：只允许小角度查看，不改变构图
  spread.addEventListener('pointerdown', event => {
    if (event.target.closest('button') || !event.isPrimary || event.button !== 0) return;
    const { clientX, clientY, pointerId } = event;
    const initialYaw = yaw;
    const initialPitch = pitch;
    let moved = false;
    volume.classList.add('is-rotating01');
    const move = e => {
      if (!e.buttons) return;
      if (!moved && Math.hypot(e.clientX - clientX, e.clientY - clientY) < 5) return;
      if (!moved) spread.setPointerCapture(pointerId);
      moved = true;
      yaw = Math.max(-10, Math.min(10, initialYaw + (e.clientX - clientX) * 0.08));
      pitch = Math.max(-5, Math.min(5, initialPitch + (clientY - e.clientY) * 0.06));
      root.style.setProperty('--yaw01', yaw + 'deg');
      root.style.setProperty('--pitch01', pitch + 'deg');
    };
    const stop = () => {
      spread.removeEventListener('pointermove', move);
      volume.classList.remove('is-rotating01');
    };
    spread.addEventListener('pointermove', move);
    spread.addEventListener('pointerup', stop, { once: true });
    spread.addEventListener('pointercancel', stop, { once: true });
  });

  renderCurrent();
  chrome.setTurnEnabled(false);

  return {
    root,
    bridge,
    chrome,
    open,
    handle,
    go,
    get scene() { return byChapter.get(chapter); },
    get chapter() { return chapter; },
    get state() { return state; },
    setState(snapshot) { handle('setState', snapshot); },
    setActiveHotspots(ids) { handle('setActiveHotspots', ids); },
    updateHero(patch) { updateHero(current, patch); },
    setStory(text) { chrome.setStory(text); },
    setPrompt(text) { chrome.setPrompt(text); },
    onPrompt(fn) { chrome.onPrompt(fn); },
    setMapOpen(open) { chrome.setMapOpen(open); },
    openBackpack(inventory) { chrome.openBackpack(inventory || state.inventory || []); },
    resetView,
    destroy() {
      disposers.forEach(fn => fn());
      current?.destroy();
      root.remove();
    }
  };
}

return {createPopUpBook};})();
const host=document.getElementById('app'),modal=document.getElementById('module-layer'),atlas=document.getElementById('map-layer');
const graduateLook={clothing:'grad_gown',accessory:'mortarboard',essential:null};
const KEY='one-day-hku.story.1.'+location.pathname.replace(/index[.]html$/, '');
const lines=['Marketing... That sounds important.','How hard can university life possibly be?','Today, I am going to become an HKU student.'];
const steps=['grad_cap','grad_stage','grad_certificate'];
const places=['Prologue','Campus Entrance','Main Library','Business School','Graduation Hall','Final Report'];
const roll=(state=createInitialGameState())=>{state.progress.unlockedChapters=[0];return state};
let state=roll(),book,active,step=0,timer,index=-1,count=0,open=false;
const done=c=>state.progress.completedChapters.includes(c);
const canVisit=c=>c===0||state.progress.unlockedChapters.includes(c);
const short=s=>document.querySelector(s);
const adapter={getState:()=>structuredClone(state),setState(next){state=structuredClone(next);book.setState(state);save()}};
function save(){
 if(!open)return;
 state.progress.currentChapter=book.chapter;
 try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}
}
function restore(){
 try{const s=JSON.parse(localStorage.getItem(KEY));if(s?.progress?.unlockedChapters.includes(s.progress.currentChapter)&&s?.progress?.completedChapters.length&&s.stats&&s.outfit)return s}catch{}
}
function settle(result){
 const c=result.chapter;
 if(done(c))return;
 const s=adapter.getState();
 s.progress.completedChapters.push(c);
 s.progress.unlockedChapters.push(c+1);
 s.progress.campusStamps=[...new Set([...s.progress.campusStamps,...(result.stampsAdd||[])])];
 s.inventory=[...new Set([...s.inventory,...(result.inventoryAdd||[])])];
 for(const [k,v] of Object.entries(result.statsDelta||{}))s.stats[k]=clampStat(s.stats[k]+v);
 Object.assign(s,result.moduleData||{});
 adapter.setState(s);
}
function turn(c){
 if(!open||active||book.root.inert||!canVisit(c)||c===book.chapter)return;
 clearTimeout(timer);chime([392,523]);book.go(c)
}
function controls(){
 const c=book.chapter;
 short('[data-turn="prev"]').disabled=c===0;
 short('[data-turn="next"]').disabled=!canVisit(c+1);
 short('[data-tool="map"]').disabled=!done(1);
 short('[data-tool="map"]').title=done(1)?'Campus map':'Get your student card first';
 book.chrome.setSound(isSoundOn());
 short('.storyline01 small').textContent=['Nai Long’s story','The disguise','Study session','The lecture','The ceremony','Class of today'][c];
 if(done(c)&&c<5)book.setPrompt(['Back to campus →','Open campus map →','To Business School →','Turn to graduation →','View final report →'][c]);
 if(c===2&&done(c))book.setStory('“I think I’m ready for Business School.”  '+state.library.cardsCollected+' of 5 cards collected. '+state.library.coffeeUsed+' coffees consumed.');
 if(c===3&&done(c))book.setStory('Three answers later, the lecture notes are in the bag. The graduation bell is ringing.');
 if(c===1&&done(c))book.setStory(state.playerName+' has a student card and a convincing disguise. Time to find the library.');
 if(c===4&&done(c))book.setStory(state.ending.graduationComment);
}
function reveal(){
 clearTimeout(timer);
 if(index<0||document.hidden||book.chapter!==0||done(0))return;
 const line=lines[index];
 count=matchMedia('(prefers-reduced-motion: reduce)').matches?line.length:Math.min(line.length,count+1);
 book.setStory(line.slice(0,count));
 if(count<line.length)timer=setTimeout(reveal,29);
 else{book.setPrompt(index===2?'Follow the HKU sign →':'Next →');if(index===2)book.setActiveHotspots(['prologue_signpost'])}
}
function advance(){
 if(done(0))return turn(1);
 if(index>=0&&count<lines[index].length){count=lines[index].length;return reveal()}
 if(index===2){settle({chapter:0});return turn(1)}
 index++;count=0;
 short('.storyline01 small').textContent='Nai Long  ·  '+(index+1)+' / 3';
 short('[data-prop-id="prologue_book"]').classList.add('picked');
 book.setActiveHotspots([]);book.updateHero({expression:['confused','happy','proud'][index],tilt:['left','bounce','idle'][index]});
 book.setPrompt('Show line →');chime([440,554,659]);reveal()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else if(book.chapter===0&&index>=0)reveal()});
function page(){
 const c=book.chapter;
 index=-1;count=0;step=0;
 book.root.dataset.page=c;book.resetView();book.root.classList.remove('is-lamp-on01');
 const hero=short('.hero01');
 if(c===0){
  if(done(0)){short('[data-prop-id="prologue_book"]').classList.add('picked');book.setStory(lines[2]);book.setActiveHotspots(['prologue_signpost']);book.updateHero({expression:'proud'})}
  else{
   const obj=short('[data-prop-id="prologue_book"]');
   dragBook(obj,hero);
   obj.onclick=null;

   obj.addEventListener('pickup',()=>{if(index===-1)advance()});
   hero.onclick=advance;
  }
 }else if(c===2){
  hero.onclick=()=>{book.updateHero({expression:'drowsy',tilt:'left'});book.setStory('“Just one little yawn. I’m definitely still reading.”')};
 }else if(c===4&&done(c)){step=3;dressGrad();book.setActiveHotspots([])}
 else if(c===5)showReport();
 controls();save();
}
function moduleStart(name){
 if(active)return;
 book.handle('enterModule');book.root.inert=true;modal.hidden=false;modal.className=name;
 modal.innerHTML='<div class="mount"></div>';
 active={};
 return modal.firstElementChild
}
function leave(finished=false){
 if(!active)return;
 const prev=active;active=null;prev.destroy?.();modal.hidden=true;modal.replaceChildren();
 book.root.inert=false;book.handle('moduleDone');controls();
 if(finished)chime([523,659,784,1047]);
 short('.prompt01').focus({preventScroll:true})
}
function wardrobe(){
 const root=moduleStart('wardrobe');
 active=mountDressingRoom(root,{adapter,onCommitState(next){adapter.setState(next);root.scrollTop=0},onBackToBook:()=>leave(),onComplete(){leave(true);openMap()}})
}
function study(){
 if(done(2))return review(2);
 const root=moduleStart('study');
 active=Library(root,adapter.getState(),{createCharacterView,complete(r){settle(r);leave(true)},retry(){active.start()}});
 if(isSoundOn())short('.lib-sound').click();
 active.start()
}
function lecture(){
 if(done(3))return review(3);
 const root=moduleStart('lecture');
 active=BusinessSchool(root,{snapshot:adapter.getState(),api:null,complete(r){settle(r);leave(true)}});
 const back=document.createElement('button');back.textContent='← Book';back.onclick=()=>leave();short('.bs05 nav').prepend(back);
}
function review(c){

 const pane=document.createElement('dialog');pane.className='backpack01 review';book.root.append(pane);
 pane.innerHTML='<button class="close01" aria-label="Close">×</button><h2>'+places[c]+'</h2>';
 const rows=c===2?['Knowledge cards · '+state.library.cardsCollected+' / 5','Coffees · '+state.library.coffeeUsed,'Times asleep · '+state.library.sleepEpisodes]:state.businessSchool.answers.map((a,i)=>'Q'+(i+1)+' · '+a+' — '+state.businessSchool.feedback[i]);
 for(const v of rows){let p=document.createElement('p');p.textContent=v;pane.append(p)}
 pane.firstChild.onclick=()=>pane.close();pane.onclose=()=>pane.remove();pane.showModal()
}
function dressGrad(){
 book.updateHero({outfit:graduateLook,expression:'happy',tilt:'bounce'});
 short('[data-prop-id=grad_cap]').style.visibility='hidden';
 if(step>1)short('.hero01').classList.add('onstage')
}
function graduate(){
 if(done(4))return turn(5);
 step++;dressGrad();chime([523,659,784]);
 if(step<3){
  book.setStory(step===1?'The cap fits. The gown fits. Surely that counts for something.':'The paper steps creak. The last thing left to do is collect the scroll.');
  book.setPrompt(step===1?'Step onto the stage →':'Take the scroll →');
  book.setActiveHotspots([steps[step]]);return
 }
 const {academic:a,delulu:d,social:s,suspicion:q,energy:e}=state.stats;
 const caught=q>=100;
 const [personality,fictionalDegree,graduationComment]=caught?['Definitely Not a Student','Unqualified Campus Explorer','The cap fit perfectly. The student number didn’t. Campus security would like a word.']:
 state.library.coffeeUsed>=2&&a<62?['The Caffeine Addict','Applied Caffeine Studies','The library ran out of coffee just as you ran out of questions. A perfectly timed graduation.']:
 a>=55&&a>=d?['The Academic Weapon','Advanced Academic Survival','You picked up one textbook and turned it into a whole degree before dinner.']:
 d>=45||s>=35?['The Delulu CEO','Delusional Entrepreneurship','You pitched a plan with such confidence that the professor asked for a business card.']:
 ['The Bare Minimum Student','Strategic Minimum Effort','You saved just enough energy for the walk across the stage. Excellent planning.'];
 const survivalGPA=Math.max(0,Math.min(4,(a*.45+s*.16+e*.1+(100-q)*.29)/20)).toFixed(2);
 settle({chapter:4,stampsAdd:['graduation_hall'],moduleData:{ending:{graduated:!caught,identityExposed:caught,personality,fictionalDegree,graduationComment,survivalGPA}}});
 book.setActiveHotspots([]);controls();confetti()
}
function confetti(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 for(let i=0;i<48;i++){const bit=document.createElement('i');bit.className='streamer';bit.style.cssText='left:'+Math.random()*100+'%;background:'+['#f1ce78','#ba5445','#90b49e','#fff0cc'][i%4];book.root.append(bit);bit.animate([{transform:'translateY(-5vh)'},{transform:'translateY(110vh) rotate(670deg)'}],{duration:1500+Math.random()*1300,delay:Math.random()*500}).onfinish=()=>bit.remove()}
}
function showReport(){
 const e=state.ending;
 const label=e.identityExposed?'Campus Incident Report':'Certificate of Survival';
 const left=short('.props01--left'),right=short('.props01--right');
 left.innerHTML='<section class="transcript"><small>STUDENT PROFILE</small><h2></h2><div class="resultgrid"><div class="portrait"></div><div class="scores"></div></div><div class="seals"><span>GATE</span><span>LIBRARY</span><span>CLASS</span><span>HALL</span></div></section>';
 left.querySelector('h2').textContent=e.personality;
 createCharacterView(left.querySelector('.portrait'),{expression:e.identityExposed?'surprised':'happy',outfit:e.identityExposed?state.outfit:graduateLook});
 for(const [stat,n] of Object.entries(state.stats))left.querySelector('.scores').insertAdjacentHTML('beforeend','<div>'+stat+' <b>'+n+'</b><div><i style="width:'+n+'%"></i></div></div>');
 right.innerHTML='<section class="diploma"><small>✦　 ONE DAY AT HKU 　✦</small><h2>'+label+'</h2><em>'+ (e.identityExposed?'Incident recorded for':'Presented to')+'</em><strong></strong><p>'+e.fictionalDegree+'</p><b>Survival GPA　'+e.survivalGPA+' / 4.00</b><small>FOR ENTERTAINMENT ONLY</small></section>';
 right.querySelector('strong').textContent=state.playerName;
 short('.title01').textContent=e.identityExposed?'Caught at Last!':'A Degree in One Day';
 book.setStory(e.graduationComment);
 const tools=document.createElement('div');tools.className='reportTools';
 tools.innerHTML='<button>Save '+(e.identityExposed?'report':'certificate')+'</button><button>Share result</button>';
 tools.firstChild.onclick=()=>downloadAward(label);
 tools.lastChild.onclick=async()=>{
  const text=[state.playerName+' · One Day at HKU',e.personality,e.fictionalDegree,'Survival GPA '+e.survivalGPA+'/4.00','For entertainment only'].join('\n');
  try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);tools.lastChild.textContent='Copied ✓'}}catch(err){if(err.name!=='AbortError')prompt('Copy your result',text)}
 };
 right.querySelector('section').append(tools);
}
function downloadAward(label){
 const e=state.ending,canvas=document.createElement('canvas');canvas.width=1600;canvas.height=1100;const ctx=canvas.getContext('2d');
 ctx.fillStyle='#f8efd8';ctx.fillRect(0,0,1600,1100);
 for(const [x,size,color] of [[38,14,'#233c4c'],[61,3,'#b48a43'],[71,2,'#b48a43']]){ctx.strokeStyle=color;ctx.lineWidth=size;ctx.strokeRect(x,x,1600-2*x,1100-2*x)}
 ctx.textAlign='center';
 const line=(text,y,sz,col='#233c4c',style='bold')=>{ctx.fillStyle=col;ctx.font=style+' '+sz+'px BSFraunces, Georgia, serif';ctx.fillText(text,800,y,1310)};
 line('✦     O N E   D A Y   A T   H K U     ✦',175,32,'#963f35');
 line(label,321,93);line(state.playerName,480,88,'#963f35');line(e.personality,590,52);
 line(e.fictionalDegree,664,46,'#876836','italic');line('Survival GPA    '+e.survivalGPA+' / 4.00',759,38);
 line(e.graduationComment,865,31,'#233c4c','italic');line('FICTIONAL CAMPUS ADVENTURE    ·    FOR ENTERTAINMENT ONLY',972,23,'#963f35');
 const a=document.createElement('a');a.download='One-Day-at-HKU.png';a.href=canvas.toDataURL();a.click()
}
function openMap(){
 if(!done(1)||active||atlas.open)return;
 book.setMapOpen(true);book.resetView();
 atlas.innerHTML=`<button class="close01" aria-label="Close map">×</button><small>ONE DAY AT HKU　 /　 CAMPUS MAP</small><h2>The Paper Campus</h2>
 <div class="island">
 <svg viewBox="0 0 800 366" preserveAspectRatio="none" aria-hidden="true">
 <path fill="#78969a" d="M42 251L67 163 149 140 246 65 400 53 547 27 675 65 769 155 735 244 616 275 522 310 366 288 203 334 90 310Z"/>
 <path fill="#eee0b8" stroke="#f7ecd1" stroke-width="7" d="M42 244L67 155 149 132 246 57 400 45 547 19 675 57 769 147 735 236 616 267 522 302 366 280 203 326 90 302Z"/>
 <path fill="#b3be90" d="M131 161L201 102 283 63 369 62 239 129ZM315 253L448 185 483 238 607 250 533 289ZM512 60L597 29 701 86 674 117Z"/>
 <path stroke="#b68d62" stroke-width="12" fill="none" opacity=".27" d="M105 195L271 258 414 116 515 126 581 213 717 163"/>
 <path fill="none" stroke="#963f35" stroke-dasharray="4 9" stroke-linecap="round" stroke-width="4" d="M142 238C224 239 178 116 305 117S374 243 483 216 548 105 654 111"/>
 <g fill="#2c5054"><path d="M43 22L51 56 77 64 51 69 43 101 36 69 11 64 36 56Z"/><path fill="#f4e4c2" d="M43 27L43 63 37 57Z"/></g></svg></div>
 <div class="mapfoot">${state.progress.campusStamps.length} / 4 STAMPS　 ·　 Choose a landmark</div>`;
 const area=atlas.querySelector('.island');
 for(const [c,x,y,file] of [[1,17,61,'ch01_hku_building.png'],[2,38,28,'prologue-book.png'],[3,60,57,'bs-hall.svg'],[4,81,26,'cap.svg']]){
  const pin=document.createElement('button');pin.style.cssText='left:'+x+'%;top:'+y+'%';pin.disabled=!canVisit(c);
  pin.innerHTML='<img src="'+artURL(file)+'" alt=""><b>'+(done(c)?'✓':canVisit(c)?'0'+c:'Locked')+'</b><span>'+places[c]+'</span>';
  pin.onclick=()=>{atlas.close();turn(c)};area.append(pin)
 }
 atlas.querySelector('.close01').onclick=()=>atlas.close();
 atlas.onclose=()=>book.setMapOpen(false);atlas.showModal();
 atlas.querySelectorAll('.island button:enabled')[Math.min(state.progress.campusStamps.length,3)]?.focus({preventScroll:true})
}
function hit(id){
 if(!open||active||book.root.inert)return;
 if(id.startsWith('prologue'))return advance();
 if(book.chapter===1)return handleCh01Hotspot(resolveHotspot(id)?.object.alias||id,state,{onOpenDressingRoom:wardrobe,onDialogue({expression,text}){book.updateHero({expression});book.setStory(id==='entrance_backpack'?'Try the hoodie to blend in, glasses for better grades, or coffee for an extra cup in the library.':text)}});
 if(id==='library_textbook')return study();
 if(id==='library_lamp'){book.root.classList.toggle('is-lamp-on01');return book.setStory(book.root.classList.contains('is-lamp-on01')?'The pages glow in the warm light.':'The lamp clicks off.')}
 if(id==='library_librarian'||id==='library_coffee'){book.updateHero({expression:id==='library_coffee'?'surprised':'nervous'});return book.setStory(id==='library_coffee'?'“Coffee! Suddenly, I feel very academic.”':'“Please keep quiet. This is a library.”')}
 if(id==='bschool_professor')return lecture();
 if(hotspots[id])return book.setStory(hotspots[id]);
 if(id===steps[step])graduate()
}
function primary(){
 const c=book.chapter;
 if(done(c)&&c<5)return c===1?openMap():turn(c+1);
 [advance,wardrobe,study,lecture,graduate,()=>{try{localStorage.removeItem(KEY)}catch{}boot()}][c]()
}
function tool(action){
 if(!open||active)return;
 if(action==='sound')book.chrome.setSound(toggleSound());
 if(action==='map')openMap();
 if(action==='backpack'){
  const list=[...state.inventory,...state.progress.campusStamps.map(id=>'✦ '+id.replace(/_stamp$/,'')+' stamp')];
  book.openBackpack(list);short('.backpack-sub01').textContent=state.progress.campusStamps.length+' / 4 stamps  ·  Suspicion '+state.stats.suspicion+'%'
 }
 if(action==='turn-prev')turn(book.chapter-1);
 if(action==='turn-next')turn(book.chapter+1)
}
document.addEventListener('keydown',e=>{
 if(!open||active||book.root.inert||atlas.open||short('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 if(e.key==='ArrowLeft')turn(book.chapter-1);
 if(e.key==='ArrowRight'&&book.chapter!==5)primary();
});
function boot(resume){
 clearTimeout(timer);open=false;step=0;index=-1;
 book?.destroy();state=resume||roll();
 book=createPopUpBook(host,{state,canVisit,startChapter:state.progress.currentChapter,
 activeHotspotsFor:(scene,c)=>c===0?[done(0)?'prologue_signpost':'prologue_book']:c===4?[steps[0]]:scene.objects.filter(o=>o.event).map(o=>o.event),
 handlers:{bookOpened(){open=true;page()},pageTurnDone:page,objectClicked:hit,toolbarAction:tool}});
 book.onPrompt(primary);
 const saved=!resume&&restore();
 if(saved){
  const load=document.createElement('button');load.className='resume';load.textContent='Resume · '+places[saved.progress.currentChapter]+' →';
  load.onclick=()=>{boot(saved);book.open()};short('.booktitle').append(load);
  short('.open-button01').innerHTML='Start again　↻';
 }
}
short('#loading').remove();boot();

})();