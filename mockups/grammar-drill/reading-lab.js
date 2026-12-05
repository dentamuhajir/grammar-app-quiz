// Offline design preview. Custom text is rendered locally, never analyzed or saved.
const data = window.READING_PREVIEW_DATA;
const $ = id => document.getElementById(id);
const node = (tag, className, text) => {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text !== undefined) item.textContent = text;
  return item;
};
const readable = value => value.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, c => c.toUpperCase());
let sourceText = data.text, sentences = data.sentences, active = 1, phrase = 0, mode = 'read', example = true;
const progress = new Map();
function choose(index) { active = index; phrase = 0; render(); }
function links(note) {
  const block = node('nav', 'lesson-links'); block.setAttribute('aria-label', 'Related lessons');
  block.append(node('span', '', 'KEEP EXPLORING'));
  for (const [kind, ids, href] of [['Tenses', note.tenseIds || [], 'tenses.html'], ['Grammar topic', note.topicIds || [], 'practice.html']]) {
    for (const id of ids) {
      const a = node('a', '', readable(id)); a.href = href;
      a.prepend(node('small', '', kind)); a.title = 'Opens a design preview without selecting a filter.'; block.append(a);
    }
  }
  return block.children.length > 1 ? block : node('div');
}
function explanation(note, text) {
  const box = node('section', 'explanation');
  box.append(node('span', 'pill', note.label), node('h3', '', text.slice(note.start, note.end)), node('p', '', note.explanation), links(note));
  return box;
}
function highlighted(text, groups, chosenPhrase, onChoose) {
  const fragment = document.createDocumentFragment(); let offset = 0;
  groups.forEach((group, index) => {
    fragment.append(document.createTextNode(text.slice(offset, group.start)));
    const button = node('button', 'phrase-highlight', text.slice(group.start, group.end));
    button.type = 'button'; button.setAttribute('aria-pressed', String(index === chosenPhrase)); button.onclick = () => onChoose(index); fragment.append(button); offset = group.end;
  });
  fragment.append(document.createTextNode(text.slice(offset))); return fragment;
}
function renderPractice(row, target) {
  let state = progress.get(active);
  if (!state) { state = { index: 0, choice: '', result: '', reveal: false }; progress.set(active, state); }
  const question = row.questions[state.index];
  if (!question) {
    const box = node('div', 'tag-feedback correct'); box.setAttribute('role', 'status');
    box.append(node('strong', '', 'Sentence practice complete'), node('p', '', 'Choose another sentence, or explore these tags again.'));
    const again = node('button', 'primary', 'Practice again'); again.onclick = () => { progress.delete(active); renderAnalysis(); };
    target.append(box, again); return;
  }
  target.append(node('p', 'tag-progress', `Question ${state.index + 1} of ${row.questions.length} · ${question.kind === 'tense' ? 'Tense' : 'Grammar topic'}`));
  const quote = node('blockquote', 'selected-quote'); quote.lang = 'en';
  quote.append(document.createTextNode(row.text.slice(0, question.start)), node('mark', 'pill', row.text.slice(question.start, question.end)), document.createTextNode(row.text.slice(question.end)));
  target.append(quote, node('h3', 'tag-question', 'Which tag matches the highlighted phrase?'));
  const form = node('form'), options = node('div', 'tag-options'), shown = state.result === 'correct' || state.reveal;
  const fieldset = node('fieldset'); fieldset.style.cssText = 'border:0;padding:0;margin:0;min-width:0';
  const legend = node('legend', '', 'Choose one tag identified in the example notes.'); legend.style.cssText = 'font-size:10px;color:var(--soft);line-height:1.9;margin-bottom:12px';
  fieldset.append(legend); fieldset.disabled = shown;
  for (const option of question.options) {
    const label = node('label'), input = document.createElement('input');
    input.type = 'radio'; input.name = 'grammar-tag'; input.value = option.id; input.checked = state.choice === option.id;
    input.onchange = () => { state.choice = option.id; state.result = ''; renderAnalysis(); };
    label.append(input, node('span', '', option.label)); options.append(label);
  }
  fieldset.append(options); form.append(fieldset);
  if (state.result) {
    const feedback = node('div', `tag-feedback${state.result === 'correct' ? ' correct' : ''}`);
    feedback.setAttribute('role', 'status');
    feedback.textContent = state.result === 'correct' ? 'Correct — this tag matches the example notes.' : state.result === 'empty' ? 'Choose a tag first.' : 'Try another tag, or open the explanation.';
    form.append(feedback);
  }
  const actions = node('div', 'tag-actions');
  if (!shown) { const check = node('button', 'primary', 'Check tag'); check.type = 'submit'; actions.append(check); }
  if (state.result === 'incorrect' && !shown) { const reveal = node('button', 'secondary', 'See explanation'); reveal.type = 'button'; reveal.onclick = () => { state.reveal = true; renderAnalysis(); }; actions.append(reveal); }
  const next = node('button', shown ? 'primary' : 'secondary', shown ? state.index + 1 === row.questions.length ? 'Finish practice' : 'Next tag' : 'Skip question'); next.type = 'button';
  next.onclick = () => { state.index++; state.choice = ''; state.result = ''; state.reveal = false; renderAnalysis(); };
  actions.append(next); form.append(actions);
  form.onsubmit = event => { event.preventDefault(); if (shown) return; state.result = !state.choice ? 'empty' : question.answers.includes(state.choice) ? 'correct' : 'incorrect'; renderAnalysis(); };
  target.append(form);
  if (shown) {
    const detail = node('div', 'tag-explanation');
    detail.append(node('strong', 'eyebrow', 'ACCEPTED TAGS'), node('p', '', question.options.filter(o => question.answers.includes(o.id)).map(o => o.label).join(' · ')));
    question.notes.forEach(note => detail.append(explanation(note, row.text))); target.append(detail);
  }
}
function renderAnalysis() {
  const row = sentences[active], target = $('analysis-body'); target.replaceChildren();
  $('analysis-title').textContent = mode === 'read' ? 'Sentence guide' : 'Practice from your text';
  $('analysis-description').textContent = mode === 'read' ? 'Explore the meaning behind the highlighted phrases.' : 'Notice the phrase, then choose a matching grammar tag.';
  const meta = node('div', 'analysis-meta'); meta.append(node('span', 'pill', `Sentence ${active + 1}`), node('small', '', example ? 'Offline example notes' : 'Text preview only')); target.append(meta);
  if (!row.notes.length) {
    const empty = node('div', 'empty-analysis'); empty.append(node('strong', '', 'Your sentence, ready to explore'), node('p', '', 'AI analysis is not connected in this design preview. Use the offline example to try phrase explanations and tag practice.'));
    const button = node('button', 'primary', 'Use offline example'); button.style.marginTop = '19px'; button.onclick = useExample; target.append(empty, button); return;
  }
  if (mode === 'practice') { renderPractice(row, target); return; }
  const quote = node('blockquote', 'selected-quote', row.text); quote.lang = 'en'; target.append(quote);
  const choices = node('div', 'phrase-list'); choices.setAttribute('role', 'group'); choices.setAttribute('aria-label', 'Choose a phrase');
  row.groups.forEach((group, index) => {
    const button = node('button', '', row.text.slice(group.start, group.end)); button.setAttribute('aria-pressed', String(index === phrase));
    button.onclick = () => { phrase = index; render(); }; choices.append(button);
  }); target.append(choices);
  row.groups[phrase].notes.forEach(note => target.append(explanation(note, row.text)));
}
function render() {
  $('sentence-count').textContent = sentences.length;
  $('source-badge').textContent = example ? 'Offline example' : 'Your text · preview';
  $('word-count').textContent = `${sourceText.trim().split(/\s+/).length} words`;
  $('selected-count').textContent = `Sentence ${active + 1} of ${sentences.length}`;
  $('read-mode').setAttribute('aria-pressed', String(mode === 'read')); $('practice-mode').setAttribute('aria-pressed', String(mode === 'practice'));
  $('reading-help').textContent = mode === 'read' ? 'Select a sentence to explore. Choose a highlighted phrase for a closer look.' : 'Choose a sentence, then identify the highlighted phrase in the practice panel.';
  document.querySelector('.mobile-analysis').textContent = mode === 'read' ? 'View sentence guide' : 'Go to tag practice';
  $('sentence-list').replaceChildren(); const paragraph = node('p'); paragraph.style.whiteSpace = 'pre-wrap'; let offset = 0;
  sentences.forEach((row, index) => {
    const button = node('button', 'sentence-choice'); button.setAttribute('aria-pressed', String(active === index));
    button.append(node('span', 'sentence-number', String(index + 1).padStart(2, '0')), node('span', 'sentence-choice-text', row.text.length > 140 ? row.text.slice(0, 140) + '…' : row.text));
    button.onclick = () => choose(index); $('sentence-list').append(button);
    const start = sourceText.indexOf(row.text, offset);
    paragraph.append(document.createTextNode(sourceText.slice(offset, start))); offset = start + row.text.length;
    if (active === index && row.notes.length && mode === 'read') {
      const selected = node('span', 'selected-sentence'); selected.append(highlighted(row.text, row.groups, phrase, i => { phrase = i; render(); })); paragraph.append(selected);
    } else {
      const sentence = node('button', 'sentence-select', row.text); sentence.setAttribute('aria-pressed', String(active === index)); sentence.onclick = () => choose(index); paragraph.append(sentence);
    }
  });
  paragraph.append(document.createTextNode(sourceText.slice(offset)));
  $('passage').replaceChildren(paragraph); renderAnalysis();
}
function useExample() { sourceText = data.text; sentences = data.sentences; active = 1; phrase = 0; example = true; progress.clear(); render(); }
$('example').onclick = useExample;
$('new-text').onclick = () => { $('draft').value = example ? '' : sourceText; $('input-error').textContent = ''; $('text-dialog').showModal(); };
$('text-close').onclick = () => $('text-dialog').close();
$('text-form').onsubmit = event => {
  event.preventDefault(); const text = $('draft').value.trim();
  if (!text || text.length > 40000) { $('input-error').textContent = 'Enter between 1 and 40,000 characters of text.'; return; }
  if (text === data.text) useExample();
  else {
    sourceText = text;
    const chunks = typeof Intl.Segmenter === 'function' ? [...new Intl.Segmenter('en', { granularity: 'sentence' }).segment(text)].map(s => s.segment.trim()).filter(Boolean) : [text];
    sentences = chunks.map(value => ({ text: value, notes: [], groups: [], questions: [] })); active = 0; phrase = 0; example = false; progress.clear(); render();
  }
  $('text-dialog').close();
};
$('read-mode').onclick = () => { mode = 'read'; render(); };
$('practice-mode').onclick = () => { mode = 'practice'; render(); };
$('tag-shortcut').onclick = () => { mode = 'practice'; render(); $('analysis').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
$('find-fix').onclick = () => { $('fix-form').hidden = true; $('correction').value = ''; $('fix-result').textContent = ''; $('fix-result').className = 'fix-result'; $('fix-dialog').showModal(); };
$('fix-close').onclick = () => $('fix-dialog').close();
$('error-phrase').onclick = () => { $('fix-form').hidden = false; $('correction').focus(); };
$('fix-form').onsubmit = event => {
  event.preventDefault(); const correct = $('correction').value.trim().toLowerCase().replace(/[.!?]$/, '') === 'has spoken';
  $('fix-result').className = `fix-result${correct ? ' good' : ''}`;
  $('fix-result').textContent = correct ? 'Correct. Use has + spoken with the singular subject “the director”.' : 'Try again. The director is singular: use has + past participle.';
};
$('theme').onclick = () => { const dark = document.documentElement.dataset.theme !== 'dark'; document.documentElement.dataset.theme = dark ? 'dark' : 'light'; $('theme').textContent = dark ? 'Light mode' : 'Dark mode'; $('theme').setAttribute('aria-pressed', String(dark)); };
render();
