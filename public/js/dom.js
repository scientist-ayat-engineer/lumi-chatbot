/** Small DOM helpers. */
export const $ = (id) => document.getElementById(id);
export function el(tag, className = '', text = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}
