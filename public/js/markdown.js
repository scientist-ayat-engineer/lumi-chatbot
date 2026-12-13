/** Turns Markdown replies into safe DOM nodes (never uses innerHTML). */
import { el } from './dom.js';

function inline(parent, text) {
  text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).forEach((part) => {
    if (/^`[^`]+`$/.test(part)) parent.append(el('code', '', part.slice(1, -1)));
    else if (/^\*\*[^*]+\*\*$/.test(part)) parent.append(el('strong', '', part.slice(2, -2)));
    else if (part) parent.append(part);
  });
  return parent;
}

function codeBlock(code, language) {
  const box = el('div', 'code-box');
  const bar = el('div', 'code-bar');
  const copy = el('button', '', 'Copy code');
  copy.onclick = () =>
    navigator.clipboard?.writeText(code).then(() => {
      copy.textContent = 'Copied';
    });
  bar.append(el('span', '', language || 'code'), copy);
  const pre = el('pre');
  pre.append(el('code', '', code));
  box.append(bar, pre);
  return box;
}

function table(lines) {
  const node = el('table');
  lines
    .filter((line) => !/^[\s|:-]+$/.test(line))
    .forEach((line, index) => {
      const row = el('tr');
      line
        .trim()
        .replace(/^\||\|$/g, '')
        .split('|')
        .forEach((cell) => row.append(inline(el(index ? 'td' : 'th'), cell.trim())));
      node.append(row);
    });
  const wrap = el('div', 'table-wrap');
  wrap.append(node);
  return wrap;
}

export function renderMarkdown(source) {
  const root = el('div', 'markdown');
  const lines = source.replace(/\r/g, '').split('\n');
  let list = null;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const fence = line.match(/^\s*```(\S*)/);
    const heading = line.match(/^#{1,6}\s+(.*)/);
    const item = line.match(/^\s*([-*]|\d+\.)\s+(.*)/);
    if (!item) list = null;
    if (fence) {
      const code = [];
      for (i += 1; i < lines.length && !/^\s*```/.test(lines[i]); i += 1) code.push(lines[i]);
      root.append(codeBlock(code.join('\n'), fence[1]));
    } else if (line.trim().startsWith('|')) {
      const rows = [line];
      while (lines[i + 1]?.trim().startsWith('|')) rows.push(lines[(i += 1)]);
      root.append(table(rows));
    } else if (heading) {
      root.append(inline(el('h3'), heading[1]));
    } else if (/^\s*([-*_])\1{2,}\s*$/.test(line)) {
      root.append(el('hr'));
    } else if (item) {
      const tag = /\d/.test(item[1]) ? 'ol' : 'ul';
      if (!list || list.tagName.toLowerCase() !== tag) {
        list = el(tag);
        if (tag === 'ol') list.start = parseInt(item[1], 10);
        root.append(list);
      }
      list.append(inline(el('li'), item[2]));
    } else if (line.trim()) {
      root.append(inline(el('p'), line));
    }
  }
  return root;
}