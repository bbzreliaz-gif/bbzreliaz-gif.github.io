import {addSound, chime, dragBook} from './details.js';
import { createCharacterView } from '../member02/character.js';

const lines = [
  'Marketing... That sounds important.',
  'How hard can university life possibly be?',
  'Today, I am going to become an HKU student.'
];

export function mountPrologue(root, {complete}) {
  root.innerHTML = `
    <header><small>PROLOGUE · THE BEGINNING</small>
      <h1>A Very Questionable Idea</h1><i>Somewhere near HKU</i>
    </header>
    <div class="spread">
      <div class="land"></div>
      <img class="sun" src="./assets/images/prologue-sun.png" alt="">
      <img class="clouds" src="./assets/images/prologue-clouds.png" alt="">
      <img class="hills" src="./assets/images/prologue-hills.png" alt="">
      <img class="street" src="./assets/images/prologue-street.png" alt="">
      <img class="stairs" src="./assets/images/prologue-stairs.png" alt="">
      <img class="gate" src="./assets/images/prologue-gate.png" alt="">
      <img class="trees" src="./assets/images/prologue-trees.png" alt="">
      <img class="grove" src="./assets/images/prologue-trees.png" alt="">
      <button class="hero" aria-label="Say hello to Nai Long"></button>
      <button id="prologue_book" aria-label="Pick up the Marketing textbook" class="target">
        <img draggable="false" src="./assets/images/prologue-book.png" alt="">
      </button>
      <button id="prologue_signpost" aria-label="Follow the HKU sign" disabled>
        <img src="./assets/images/prologue-signpost.png" alt="">
      </button>
    </div>
    <footer><p aria-live="polite">One ordinary morning, Nai Long found a Marketing textbook. It understood absolutely nothing, but suddenly felt ready for university.</p>
    <button class="prompt">Pick up the book →</button></footer>`;
  addSound(root);
  const actor = root.querySelector('.hero');
  const corner = document.createElement('button');
  corner.className = 'corner03';
  corner.hidden = true;
  corner.setAttribute('aria-label','Turn page');
  corner.textContent = '↷';
  corner.onclick = advance;
  corner.onpointerdown = event => {
    const start = event.clientX;
    corner.setPointerCapture(event.pointerId);
    corner.onpointerup = end => {
      if (start - end.clientX > 25) advance();
    };
  };
  root.querySelector('.spread').append(corner);
  const hero = createCharacterView(root.querySelector('.hero'));
  const book = root.querySelector('#prologue_book');
  const sign = root.querySelector('#prologue_signpost');
  const prompt = root.querySelector('.prompt');
  const caption = root.querySelector('p');
  let line = -1;
  let typed = 0;
  let paused = false;
  let finished = false;
  let timer;
  let greeting;
  actor.onclick = () => {
    if (line >= 0) return advance();
    clearTimeout(greeting);
    hero.update({expression:'surprised',tilt:'bounce'});
    chime([659,880]);
    greeting = setTimeout(() => hero.update({expression:'base',tilt:'idle'}), 1000);
  };
  book.title = 'Tap or drag to Nai Long';
  dragBook(book,actor);
  function type() {
    if (paused || finished) return;
    caption.textContent = lines[line].slice(0, ++typed);
    if (typed < lines[line].length) timer = setTimeout(type, 33);
    else if (line === 2) {
      actor.disabled = true;
      actor.setAttribute('aria-label','Nai Long');
      sign.disabled = false;
      corner.hidden = false;
      sign.classList.add('target');
      prompt.textContent = 'Follow the HKU sign →';
    } else prompt.textContent = 'Next →';
  }
  function advance() {
    if (paused || finished) return;
    clearTimeout(timer);
    if (line >= 0 && typed < lines[line].length) {
      typed = lines[line].length - 1;
      type();
      return;
    }
    if (line === 2) {
      finished = true;
      sign.disabled = prompt.disabled = true;
      complete({chapter: 0, outcome: 'success'});
      return;
    }
    clearTimeout(greeting);
    line++;
    actor.setAttribute('aria-label','Continue dialogue');
    actor.dataset.line = line;
    caption.dataset.speaker = 'Nai Long   ·   ' + (line + 1) + ' / 3';
    chime([[392,523,659],[494,587],[523,659,784]][line]);
    book.disabled = true;
    book.className = 'picked';
    hero.update({expression: ['confused','happy','proud'][line], tilt: ['left','bounce','idle'][line]});
    prompt.textContent = 'Show line →';
    typed = matchMedia('(prefers-reduced-motion: reduce)').matches ? lines[line].length - 1 : 0;
    type();
  }
  book.addEventListener('pickup', () => {
    if (line !== -1) return;
    advance();
    prompt.focus({preventScroll:true});
  });
  prompt.onclick = sign.onclick = advance;
  return {
    setPaused(value) {
      if (paused === value || finished) return;
      paused = value;
      root.inert = value;
      clearTimeout(timer);
      if (!value && line >= 0 && typed < lines[line].length) type();
    },
    destroy() {
      finished = true;
      clearTimeout(timer);
      clearTimeout(greeting);
      hero.destroy();
      root.inert = false;
      root.replaceChildren();
    }
  };
}
