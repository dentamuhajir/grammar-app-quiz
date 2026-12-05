// Static preview: existing content, local quiz logic, scripted roleplay. No API.
const { items, categories } = window.PLAYBOOK_PREVIEW_DATA;
const $ = id => document.getElementById(id);
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
let active = items[0];
let quizIndex = 0, chosen = null, score = 0;
const readable = text => text.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, c => c.toUpperCase());
function library() {
  const query = $('search').value.trim().toLowerCase();
  let count = 0;
  const groups = categories.flatMap(category => {
    const matches = items.filter(item => item.category === category.id && [item.title, item.subtitle, category.label, ...item.situations.flatMap(s => [s.title, s.tense])].join(' ').toLowerCase().includes(query));
    count += matches.length;
    if (!matches.length) return [];
    const group = el('section', 'category'); group.append(el('h3', '', category.label));
    for (const item of matches) {
      const button = el('button', 'library-item'); button.type = 'button'; button.dataset.playbook = item.id;
      button.setAttribute('aria-pressed', String(item.id === active.id));
      button.append(el('strong', '', item.title), el('small', '', `${item.badge} · ${item.situations.length} situations`));
      button.onclick = () => { active = item; quizIndex = 0; chosen = null; score = 0; render(); };
      group.append(button);
    }
    return [group];
  });
  $('library').replaceChildren(...groups);
  if (!count) $('library').append(el('p', 'empty', 'No playbooks found. Try another search.'));
  $('library-count').textContent = `${count} of ${items.length} playbooks`;
}
function jump(id, button) {
  document.querySelectorAll('.situation').forEach(card => card.classList.remove('selected'));
  document.querySelectorAll('#jumps button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  const target = document.getElementById(`situation-${id}`); target.classList.add('selected');
  target.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function situation(item, index) {
  const article = el('article', 'panel situation'); article.id = `situation-${item.id}`;
  const heading = el('div', 'situation-heading'), title = el('div');
  title.append(el('h3', '', item.title), el('span', 'pill', item.tense));
  heading.append(el('span', 'step', String(index + 1).padStart(2, '0')), title);
  article.append(heading, el('p', 'purpose', item.purpose), el('div', 'pb-formula', item.formula));
  const example = el('section', 'example'), sentence = el('p', 'example-text'); sentence.lang = 'en';
  for (const segment of item.example) {
    const part = el(segment.tone ? 'mark' : 'span', '', segment.text);
    if (segment.tone) part.dataset.tone = segment.tone;
    if (segment.label) part.title = segment.label;
    sentence.append(part);
  }
  example.append(el('h4', 'example-label', 'EXAMPLE ANSWER'), sentence); article.append(example);
  if (item.support.length) {
    const detail = el('details', 'support'), list = el('ul'); detail.append(el('summary', '', 'Supporting grammar'));
    for (const row of item.support) list.append(el('li', '', `${row.tense} · ${row.formula} — ${row.use}`));
    detail.append(list); article.append(detail);
  }
  if (item.mistake) {
    const box = el('section', 'mistake'); box.append(el('h4', 'eyebrow', 'KEEP IN MIND'));
    const wrong = el('p', '', 'Instead of: '); wrong.append(el('s', '', item.mistake.wrong));
    box.append(wrong, el('p', '', `Use: ${item.mistake.right}`), el('p', '', item.mistake.note)); article.append(box);
  }
  const links = el('div', 'study-links');
  for (const link of item.links || []) {
    const a = el('a', '', `${link.kind === 'sentence' ? 'Practice' : 'Study'}: ${link.label?.en || readable(link.id)}`);
    a.href = link.kind === 'tense' ? 'tenses.html' : 'practice.html';
    a.title = 'Opens the design preview; the selected grammar filter is not applied.'; links.append(a);
  }
  if (links.children.length) article.append(links);
  return article;
}
function renderQuiz() {
  const target = $('quiz-content'); target.replaceChildren();
  if (quizIndex >= active.quiz.length) {
    const results = el('div', 'quiz-feedback right'); results.setAttribute('role', 'status');
    results.append(el('strong', '', 'Quiz complete'), el('p', '', `${score} of ${active.quiz.length} correct. Review the situations, then try again.`));
    const restart = el('button', 'primary quiz-next', 'Try again'); restart.onclick = () => { quizIndex = 0; score = 0; chosen = null; renderQuiz(); };
    target.append(results, restart); return;
  }
  const quiz = active.quiz[quizIndex];
  const meta = el('div', 'quiz-meta'); meta.append(el('span', '', `Question ${quizIndex + 1} of ${active.quiz.length}`), el('span', '', 'Choose the best fit'));
  target.append(meta, el('p', 'quiz-cue', quiz.cue), el('h3', 'quiz-question', quiz.prompt));
  const choices = el('div', 'quiz-options'); choices.setAttribute('role', 'group'); choices.setAttribute('aria-label', 'Answer choices');
  for (const option of quiz.options) {
    const button = el('button', chosen !== null && option === quiz.answer ? 'correct' : '', option);
    button.disabled = chosen !== null; button.setAttribute('aria-pressed', String(chosen === option));
    button.onclick = () => { if (chosen !== null) return; chosen = option; if (option === quiz.answer) score++; renderQuiz(); };
    choices.append(button);
  }
  target.append(choices);
  if (chosen !== null) {
    const feedback = el('div', `quiz-feedback${chosen === quiz.answer ? ' right' : ''}`); feedback.setAttribute('role', 'status');
    feedback.append(el('strong', '', chosen === quiz.answer ? 'Correct!' : `Best fit: ${quiz.answer}`), el('p', '', quiz.explanation));
    const next = el('button', 'primary quiz-next', quizIndex + 1 === active.quiz.length ? 'See result' : 'Next question');
    next.onclick = () => { quizIndex++; chosen = null; renderQuiz(); };
    target.append(feedback, next);
  }
}
function tab(name, focus = false) {
  for (const id of ['quiz', 'roleplay']) {
    const button = $(`${id}-tab`), selected = id === name;
    button.setAttribute('aria-selected', String(selected)); button.tabIndex = selected ? 0 : -1;
    $(`${id}-panel`).hidden = !selected;
  }
  if (focus) $(`${name}-tab`).focus();
}
function render() {
  library(); $('badge').textContent = active.badge; $('situation-count').textContent = `${active.situations.length} situations`;
  $('playbook-title').textContent = active.title; $('subtitle').textContent = active.subtitle;
  $('situations').replaceChildren(...active.situations.map(situation)); $('jumps').replaceChildren();
  active.situations.forEach((s, i) => {
    const button = el('button', '', `${i + 1}. ${s.label}`); button.setAttribute('aria-pressed', 'false'); button.onclick = () => jump(s.id, button); $('jumps').append(button);
  });
  $('cheat-content').replaceChildren();
  for (const s of active.situations) {
    const row = el('div', 'cheat-row'); row.append(el('strong', '', s.label), el('span', 'subtle', s.tense), el('code', '', s.formula)); $('cheat-content').append(row);
  }
  for (const tip of active.tips) {
    const box = el('div', 'cheat-tip'); box.append(el('strong', '', tip.title), el('p', '', tip.detail)); $('cheat-content').append(box);
  }
  document.querySelector('.cheat').open = false;
  $('roleplay-question').textContent = active.situations[0].purpose;
  $('conversation').replaceChildren(); $('reply').value = ''; tab('quiz'); renderQuiz();
}
$('search').oninput = library;
$('quiz-tab').onclick = () => tab('quiz'); $('roleplay-tab').onclick = () => tab('roleplay');
document.querySelector('.companion-tabs').onkeydown = event => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  tab(event.key === 'Home' ? 'quiz' : event.key === 'End' ? 'roleplay' : $('quiz-tab').getAttribute('aria-selected') === 'true' ? 'roleplay' : 'quiz', true);
};
$('roleplay-form').onsubmit = event => {
  event.preventDefault(); const text = $('reply').value.trim(); if (!text) return;
  const user = el('div', 'chat-bubble user'), example = el('div', 'chat-bubble');
  user.append(el('span', 'eyebrow', 'YOUR REPLY'), el('p', '', text));
  example.append(el('span', 'eyebrow', 'REFERENCE EXAMPLE · NOT AN AI REVIEW'), el('p', '', active.situations[0].example.map(s => s.text).join('')));
  $('conversation').replaceChildren(user, example); $('reply').value = '';
};
$('theme').onclick = () => {
  const dark = document.documentElement.dataset.theme !== 'dark'; document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('theme').textContent = dark ? 'Light mode' : 'Dark mode'; $('theme').setAttribute('aria-pressed', String(dark));
};
$('custom-open').onclick = () => $('custom-dialog').showModal();
$('custom-close').onclick = () => $('custom-dialog').close();
render();
