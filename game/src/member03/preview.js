import {turnPage} from './turn.js';
import {addSound, chime, inspect} from './details.js';
import {mountPrologue} from './prologue.js';
import {createCharacterView, createInitialGameState, handleCh01Hotspot, mountDressingRoom,
  CH01_SCENE_MANIFEST as chapter} from '../member02/index.js';

const host = document.querySelector('#preview');
// Keep the combined preview independent of the standalone dressing-room save.
let previewState = createInitialGameState();
const adapter = {
  getState: () => structuredClone(previewState),
  setState(next) { previewState = structuredClone(next); }
};
let active;
function clear() {
  active?.destroy();
  host.replaceChildren();
  host.className = 'story03';
  window.scrollTo(0,0);
}
function start() {
  clear();
  active = mountPrologue(host, {complete: async result => {
    const state = adapter.getState();
    if (!state.progress.completedChapters.includes(result.chapter)) {
      state.progress.completedChapters.push(result.chapter);
      state.progress.currentChapter = 1;
      adapter.setState(state);
    }
    chime([784,659,523]);
    await turnPage(host, campus);
  }});
}
function campus() {
  clear();
  host.innerHTML = `<header><small>${chapter.eyebrow}</small>
    <h1>${chapter.title}</h1><i>Campus Entrance</i></header>
    <div class="spread">
      <div class="land"></div>
      <img class="sun" src="./assets/images/prologue-sun.png" alt="">
      <img class="clouds" src="./assets/images/prologue-clouds.png" alt="">
      <img class="hills" src="./assets/images/prologue-hills.png" alt="">
      <img class="campus" src="./assets/images/ch01_hku_building.png" alt="">
      <img class="tower" src="./assets/images/ch01_clock_tower.png" alt="">
      <img class="grove" src="./assets/images/ch01_campus_greenery.png" alt="">
      <div class="hero"></div>
    </div>
    <footer><p aria-live="polite">${chapter.storyText}</p>
      <button class="prompt">Enter dressing room →</button></footer>`;
  host.classList.add('campus03');
  addSound(host);
  const previous = document.createElement('button');
  previous.className = 'previous03';
  previous.textContent = '← Prologue';
  previous.title = 'Previous page';
  previous.onclick = () => {
    chime([523,659,784]);
    turnPage(host, start, true);
  };
  host.querySelector('.tools03').prepend(previous);
  const hero = createCharacterView(host.querySelector('.hero'), {
    outfit:adapter.getState().outfit, expression:'confused'
  });
  active = hero;
  for (const item of chapter.objects.filter(item => item.interactive)) {
    const button = document.createElement('button');
    button.id = item.id;
    button.className = 'target';
    button.setAttribute('aria-label',item.tooltip || item.id);
    button.innerHTML = `<img src="./assets/images/${item.asset}" alt="">`;
    button.title = item.tooltip;
    button.onclick = () => handleCh01Hotspot(item.id,adapter.getState(), {
      onOpenDressingRoom: () => dress(),
      onDialogue({expression,text}) {
        hero.update({expression});
        chime([587,784]);
        inspect(host, item.id === 'ch01_mirror', adapter.getState(), {expression,text}, dress);
      }
    });
    host.querySelector('.spread').append(button);
  }
  host.querySelector('.prompt').onclick = () => dress();
}
function dress(slot) {
  chime([523,659]);
  clear();
  host.className = 'wardrobe03';
  const navigation = document.createElement('nav');
  navigation.className = 'return03';
  navigation.innerHTML = '<button type="button">← Prologue · Pick up the book</button>';
  navigation.querySelector('button').onclick = () => {
    campus();
    chime([523,659,784]);
    turnPage(host, start, true);
  };
  const room = document.createElement('div');
  host.append(navigation, room);
  active = mountDressingRoom(room, {
    adapter, onBackToBook:campus,
    onCommitState: state => adapter.setState(state),
    onComplete() {
      const note = document.createElement('div');
      note.className = 'end03';
      note.innerHTML = '<p>Chapter 01 complete · Library unlocked</p><button>Back to Book</button>';
      note.querySelector('button').onclick = campus;
      room.replaceChildren(note);
    }
  });
  if (slot) {
    host.querySelector('[data-tab="'+slot+'"]').click();
    host.querySelector('.nl-tabs').scrollIntoView({block:'nearest'});
  }
}
host.addEventListener('click', event => {
  if (event.target.closest('.nl-item-card')) chime([659,784]);
  if (event.target.closest('[data-action="confirm-look"]')) chime([523,659,784,1047]);
}, true);
document.addEventListener('visibilitychange', () => active?.setPaused?.(document.hidden));
start();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  host.querySelectorAll('.spread > img, .spread > button:not(.corner03)').forEach((prop, index) => {
    prop.animate([{transform:'scaleX(.04) skewX(12deg)'},{transform:'none'}],
      {duration:580,delay:index*19,easing:'cubic-bezier(.2,.7,.25,1)',fill:'backwards'});
  });
}
