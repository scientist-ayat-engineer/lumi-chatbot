/** Renders the welcome screen, messages and history. */
import { $, el } from './dom.js';
import { renderMarkdown } from './markdown.js';
import { state } from './state.js';

const SUGGESTIONS = [
  ['📘', 'Learn', 'Explain Python functions with examples'],
  ['💡', 'Create', 'Brainstorm a creative project idea'],
  ['🛠️', 'Fix', 'Help me debug a Python error'],
  ['🗓️', 'Plan', 'Make me a weekly study plan'],
];

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  return hour < 17 ? 'Good afternoon' : 'Good evening';
}

function welcome(onSend) {
  const hero = el('div', 'hero'),
    stage = el('div', 'stage'),
    core = el('div', 'core'),
    cards = el('div', 'cards');
  core.append(el('div', 'ring'), el('div', 'ring'), el('div', 'ring'), el('div', 'orb'));
  stage.append(core);
  SUGGESTIONS.forEach(([icon, title, prompt]) => {
    const card = el('button');
    card.append(el('i', '', icon), el('b', '', title), prompt);
    card.onclick = () => onSend(prompt);
    cards.append(card);
  });
  hero.append(
    stage,
    el('h1', '', `${greeting()}, what are we working on?`),
    el('p', '', 'Pick a starting point or type your own question.'),
    cards,
  );
  return hero;
}

function botRow(content) {
  const row = el('div', 'bot');
  row.append(el('span', 'orb'), content);
  return row;
}

function messageNode({ role, content }) {
  if (role === 'user') return el('div', 'user', content);
  const body = el('div'),
    copy = el('button', 'copy', 'Copy');
  copy.onclick = () =>
    navigator.clipboard?.writeText(content).then(() => {
      copy.textContent = 'Copied';
    });
  body.append(renderMarkdown(content), copy);
  return botRow(body);
}

export function render({ onSend, onSelect }) {
  const chat = state.current,
    log = $('log');
  log.replaceChildren(
    ...(chat.messages.length ? chat.messages.map(messageNode) : [welcome(onSend)]),
  );
  if (chat.waiting) {
    const dots = el('div', 'dots');
    dots.append(el('i'), el('i'), el('i'));
    log.append(botRow(dots));
  }
  log.scrollTop = log.scrollHeight;
  $('history').replaceChildren(
    ...state.chats.map((item) => {
      const button = el('button', item === chat ? 'active' : '', item.title);
      button.onclick = () => onSelect(item);
      return button;
    }),
  );
}