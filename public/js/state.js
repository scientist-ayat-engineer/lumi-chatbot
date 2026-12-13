/** Chats kept in memory until the page reloads. */
export const state = { chats: [], current: null };
export function newChat() {
  state.current = { title: 'New chat', messages: [], waiting: false };
}
export function addUserMessage(chat, text) {
  if (!chat.messages.length) {
    chat.title = text.slice(0, 32);
    state.chats.unshift(chat);
  }
  chat.messages.push({ role: 'user', content: text });
}
