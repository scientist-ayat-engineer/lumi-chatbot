/** Entry point: connects events to the other modules. */
import { requestReply } from './api.js';
import { $ } from './dom.js';
import { setupEffects } from './effects.js';
import { addUserMessage, newChat, state } from './state.js';
import { render } from './ui.js';
import { setupVoice } from './voice.js';

const refresh = () => render({ onSend: send, onSelect: select });
function select(chat) {
  state.current = chat;
  $('sidebar').classList.remove('open');
  refresh();
}
function startChat() {
  newChat();
  $('sidebar').classList.remove('open');
  refresh();
}

async function send(text) {
  const chat = state.current,
    content = text.trim();
  if (!content || chat.waiting) return;
  addUserMessage(chat, content);
  chat.waiting = true;
  $('input').value = '';
  refresh();
  try {
    chat.messages.push({ role: 'assistant', content: await requestReply(chat.messages) });
  } catch (error) {
    chat.messages.at(-1).failed = true;
    chat.messages.push({
      role: 'assistant',
      content: `Could not get a reply. ${error.message}. Please try again.`,
      failed: true,
    });
  }
  chat.waiting = false;
  if (chat === state.current) refresh();
}

function exportChat() {
  const text = state.current.messages
    .map((m) => `${m.role === 'user' ? 'You' : 'Lumi'}: ${m.content}`)
    .join('\n\n');
  const link = document.createElement('a');
  link.href = `data:text/plain;charset=utf-8,${encodeURIComponent(text)}`;
  link.download = 'lumi-chat.txt';
  link.click();
}

$('new').onclick = startChat;
$('menu').onclick = () => $('sidebar').classList.toggle('open');
$('export').onclick = exportChat;
$('form').onsubmit = (event) => {
  event.preventDefault();
  send($('input').value);
};
$('input').onkeydown = (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    send($('input').value);
  }
};
document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
    event.preventDefault();
    startChat();
    $('input').focus();
  }
});

setupVoice();
startChat();
setupEffects();
