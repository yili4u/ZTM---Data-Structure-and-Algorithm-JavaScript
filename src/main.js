import { topic as arrays } from './data-structures/arrays.js';
import { topic as linkedList } from './data-structures/linked-list.js';
import { topic as hashTable } from './data-structures/hash-table.js';
import { topic as stackQueue } from './data-structures/stack-queue.js';
import { topic as trees } from './data-structures/trees.js';
import { topic as sorting } from './algorithms/sorting.js';
import { topic as searching } from './algorithms/searching.js';
import { topic as dp } from './algorithms/dynamic-programming.js';
import { topic as recursion } from './algorithms/recursion.js';

const topics = [arrays, linkedList, hashTable, stackQueue, trees, sorting, searching, dp, recursion];

const topicList = document.getElementById('topic-list');
const topicContent = document.getElementById('topic-content');
const output = document.getElementById('output');
const clearBtn = document.getElementById('clear-btn');

function log(...args) {
  output.textContent += args.join(' ') + '\n';
  output.parentElement.scrollTop = output.parentElement.scrollHeight;
}

clearBtn.addEventListener('click', () => { output.textContent = ''; });

const groups = {};
topics.forEach(t => {
  if (!groups[t.group]) groups[t.group] = [];
  groups[t.group].push(t);
});

Object.entries(groups).forEach(([group, items]) => {
  const groupEl = document.createElement('li');
  groupEl.className = 'topic-group';
  groupEl.innerHTML = `<div class="topic-group-label">${group}</div>`;
  items.forEach(t => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#';
    a.textContent = t.name;
    a.dataset.id = t.id;
    a.addEventListener('click', (e) => { e.preventDefault(); showTopic(t); setActive(a); });
    li.appendChild(a);
    groupEl.appendChild(li);
  });
  topicList.appendChild(groupEl);
});

function setActive(el) {
  document.querySelectorAll('#topic-list a').forEach(a => a.classList.remove('active'));
  el.classList.add('active');
}

function showTopic(topic) {
  let html = `<div class="topic-header">
    <h2>${topic.name}</h2>
    <p>${topic.description}</p>
  </div>`;

  if (topic.complexity?.length) {
    html += `<h3 class="section-title">Time Complexity</h3>
    <table class="complexity-table">
      <thead><tr><th>Operation</th><th>Best</th><th>Average</th><th>Worst</th></tr></thead>
      <tbody>`;
    topic.complexity.forEach(row => {
      html += `<tr><td>${row.op}</td><td>${row.best}</td><td>${row.avg}</td><td>${row.worst}</td></tr>`;
    });
    html += `</tbody></table>`;
  }

  if (topic.examples?.length) {
    html += `<h3 class="section-title">Examples</h3>`;
    topic.examples.forEach((ex, i) => {
      html += `<div class="code-block">
        <div class="code-block-header">
          <span>${ex.title}</span>
          <button class="run-btn" data-topic="${topic.id}" data-example="${i}">Run</button>
        </div>
        <pre><code>${escapeHtml(ex.code)}</code></pre>
      </div>`;
    });
  }

  topicContent.innerHTML = html;

  document.querySelectorAll('.run-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = topics.find(t => t.id === btn.dataset.topic);
      const ex = t?.examples[parseInt(btn.dataset.example)];
      if (!ex?.fn) return;
      output.textContent += `\n--- Running: ${ex.title} ---\n`;
      const origLog = console.log;
      console.log = (...args) => { log(...args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a))); };
      try { ex.fn(); } catch (e) { output.innerHTML += `<span class="output-error">Error: ${e.message}</span>\n`; }
      console.log = origLog;
    });
  });
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
