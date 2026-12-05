(() => {
  const $ = selector => document.querySelector(selector);
  const root = document.documentElement;
  try { root.dataset.theme = localStorage.getItem('grammar-reference-preview-theme') || 'light'; } catch {}
  $('#theme-toggle').onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('grammar-reference-preview-theme', root.dataset.theme); } catch {} };
  const groups = [
    ['Sentence structure & questions', ['Sentence structure', 'There & it', 'Questions', 'Reported speech']],
    ['Nouns & determiners', ['Articles', 'Singular & plural', 'Pronouns', 'Determiners', 'Quantifiers']],
    ['Verbs & verb patterns', ['Agreement', 'Modals', 'Gerunds & infinitives', 'Passive voice', 'Causatives', 'Habits']],
    ['Adjectives, adverbs & prepositions', ['Adjectives & adverbs', 'Comparisons', 'Prepositions']],
    ['Clauses & conditionals', ['Conjunctions', 'Relative clauses', 'Noun clauses', 'Conditionals', 'Wishes']],
    ['Advanced structures & expressions', ['Participles', 'Inversion', 'Ellipsis', 'Collocations', 'Phrasal verbs']]
  ];
  $('.categories').innerHTML = groups.map(([name, topics]) => `<details class="category"><summary>${name}<span class="count">${topics.length}</span></summary>${topics.map(topic => `<button class="topic" data-topic="${topic}">${topic}</button>`).join('')}</details>`).join('');
  const examples = [
    { tags: ['Past Simple', 'Nominal', 'Yes/No Question'], cues: ['last week', 'confident', 'My parents'], answer: 'Were my parents confident last week?', fill: '___ my parents confident last week?', fillAnswer: 'were', formula: 'were + Subject + Complement + time?', title: 'PAST SIMPLE · NOMINAL', idea: 'States and situations at a finished past time', description: 'Use was or were to ask about a past state, feeling, identity, or location.', example: 'Was Emma tired yesterday?', rule: 'Use <strong>was</strong> with I, he, she, it. Use <strong>were</strong> with you, we, they and plural subjects.', signals: ['yesterday', 'last week', 'two days ago', 'in 2020'], pitfall: '“My parents” is plural, so use were. In a question, put were before the subject.', analysis: [['Were', 'Past form of be for the plural subject “my parents”.'], ['my parents', 'The people the question is about.'], ['confident', 'An adjective describing their state.'], ['last week', 'A finished past time expression.']] },
    { tags: ['Past Simple', 'Nominal', 'Yes/No Question'], cues: ['yesterday', 'Emma', 'tired'], answer: 'Was Emma tired yesterday?', fill: '___ Emma tired yesterday?', fillAnswer: 'was', formula: 'was + Subject + Complement + time?', title: 'PAST SIMPLE · NOMINAL', idea: 'Ask about a state in the past', description: 'Nominal sentences use be to describe a state, identity, or location. They do not need an action verb.', example: 'Were the students ready last Monday?', rule: 'Emma is one person: <strong>was</strong>. The students are plural: <strong>were</strong>.', signals: ['yesterday', 'last Monday', 'this morning'], pitfall: 'Do not add did to a question that already uses was or were.', analysis: [['Was', 'The question starts with the past form of be.'], ['Emma', 'A singular subject, so choose was.'], ['tired', 'An adjective describing a feeling.'], ['yesterday', 'A finished point in the past.']] }
  ];
  const article = { tags: ['Articles', 'A / An / The', 'Fill in'], cues: ['She', 'is', 'an architect.'], answer: 'She is an architect.', fill: 'She is ___ architect.', fillAnswer: 'an', formula: 'an + vowel sound + singular noun', title: 'ARTICLES · A & AN', idea: 'Introduce one person or thing', description: 'Use a or an when introducing a singular countable noun that is not yet specific.', example: 'He works at a university.', rule: 'Choose by <strong>sound</strong>: an architect, but a university (it starts with a “y” sound).', signals: ['a teacher', 'an architect', 'a university'], pitfall: 'Use a/an with a singular countable noun. Do not choose only by the first written letter.', analysis: [['She is', 'Subject and present form of be.'], ['an', 'Architect begins with a vowel sound.'], ['architect', 'A singular countable noun naming a profession.']] };
  let position = 0, topic = 'tenses', pack = 'All tenses', type = 'build', revealed = false;
  const guide = $('.guide'), workspace = $('.workspace'), guideDialog = $('#guide-dialog');
  const current = () => topic === 'Articles' ? article : examples[position % examples.length];
  const tags = values => values.map((tag, index) => `<span class="tag ${index === 1 ? 'sage' : index === 2 ? 'sand' : ''}">${tag}</span>`).join('');
  function tab(name) {
    if (name === 'analysis' && !revealed) return;
    document.querySelectorAll('[data-tab]').forEach(button => button.setAttribute('aria-selected', String(button.dataset.tab === name)));
    $('#guide-content').hidden = name !== 'guide'; $('#analysis-content').hidden = name !== 'analysis';
  }
  const cueMarkup = cues => cues.map((cue, index) => `<span class="cue-part">${index ? '<span class="plus" aria-hidden="true">+</span>' : ''}<span class="cue">${cue}</span></span>`).join('');
  function render() {
    const data = current(); revealed = false;
    $('#question-tags').innerHTML = tags(data.tags);
    $('#cues').innerHTML = cueMarkup(data.cues);
    $('#cues').hidden = type === 'fill'; $('#fill-question').hidden = type !== 'fill'; $('#fill-question').textContent = data.fill;
    $('#answer').value = ''; $('#answer').placeholder = type === 'fill' ? 'Write the missing word…' : 'Write the sentence in English…';
    $('#feedback').hidden = true; $('#analysis-tab').disabled = true; tab('guide');
    $('#pack-note').textContent = `${pack} · ${type === 'fill' ? 'Fill in' : 'Build a sentence'}`;
    $('#guide-details').innerHTML = `<div class="tags">${tags(data.tags.slice(0, 2))}</div><h3>FORMULA</h3><div class="formula">${data.formula}</div><h3>Another example</h3><p class="example-line">${data.example}</p><h3>${data.title} GUIDE</h3><div class="core-idea"><small>CORE IDEA</small><strong>${data.idea}</strong></div><p>${data.description}</p><h3>HOW IT WORKS</h3><p>${data.rule}</p><h3>TIME SIGNALS & EXAMPLES</h3><div class="signals">${data.signals.map(signal => `<span>${signal}</span>`).join('')}</div><div class="guide-tip"><strong>⚠ WATCH OUT · COMMON PITFALLS</strong><p>${data.pitfall}</p></div>`;
    document.querySelectorAll('[data-topic]').forEach(button => { const selected = button.dataset.topic === topic; button.classList.toggle('selected', selected); button.setAttribute('aria-pressed', String(selected)); });
    document.querySelectorAll('[data-pack]').forEach(button => { const selected = button.dataset.pack === pack; button.classList.toggle('selected', selected); button.setAttribute('aria-pressed', String(selected)); });
  }
  function reveal() { const data = current(); revealed = true; $('#feedback').hidden = false; $('#example-answer').textContent = type === 'fill' ? `${data.fillAnswer} → ${data.answer}` : data.answer; $('#analysis-tab').disabled = false; $('#analysis-answer').textContent = data.answer; $('#analysis-details').innerHTML = data.analysis.map(([word, explanation]) => `<div class="analysis-piece"><strong>${word}</strong><p>${explanation}</p></div>`).join(''); }
  function openGuide() { if (innerWidth <= 1150) { guideDialog.append(guide); guideDialog.showModal(); } else workspace.classList.remove('guide-hidden'); }
  guideDialog.addEventListener('close', () => workspace.append(guide));
  window.addEventListener('resize', () => { if (innerWidth > 1150 && guideDialog.open) guideDialog.close(); });
  document.addEventListener('click', event => {
    const button = event.target.closest('button'); if (!button) return;
    if (button.dataset.topic) { topic = button.dataset.topic; type = topic === 'Articles' || topic === 'mixed' ? 'fill' : 'build'; $('#exercise-type').value = type; render(); if ($('#topics-dialog').open) $('#topics-dialog').close(); }
    if (button.dataset.pack) { pack = button.dataset.pack; render(); }
    if (button.dataset.tab) tab(button.dataset.tab);
    const action = button.dataset.action;
    if (action === 'topics') { $('.mobile-picker').innerHTML = $('.sidebar .picker').outerHTML + '<button class="outline wide" data-action="filters">Patterns &amp; filters</button>'; render(); $('#topics-dialog').showModal(); }
    if (action === 'close-topics') $('#topics-dialog').close();
    if (action === 'guide') openGuide();
    if (action === 'close-guide') { if (guideDialog.open) guideDialog.close(); else workspace.classList.add('guide-hidden'); }
    if (action === 'filters') { if ($('#topics-dialog').open) $('#topics-dialog').close(); $('#filters-dialog').showModal(); }
    if (action === 'close-filters') $('#filters-dialog').close();
    if (action === 'reset') { topic = 'tenses'; pack = 'Starter'; type = 'build'; $('#exercise-type').value = type; render(); }
    if (action === 'skip') { position++; render(); }
    if (action === 'shuffle') { const first = $('#cues').firstElementChild; if (first) { const cues = [...$('#cues').querySelectorAll('.cue')].map(el => el.textContent); cues.push(cues.shift()); $('#cues').innerHTML = cueMarkup(cues); } }
    if (action === 'example') reveal();
    if (action === 'analysis') { openGuide(); tab('analysis'); }
  });
  document.addEventListener('input', event => { if (!event.target.matches('.search input')) return; const picker = event.target.closest('.picker'), query = event.target.value.toLowerCase().trim(); picker.querySelectorAll('[data-topic]').forEach(button => button.hidden = !button.textContent.toLowerCase().includes(query)); picker.querySelectorAll('.category').forEach(group => { group.hidden = ![...group.querySelectorAll('[data-topic]')].some(button => !button.hidden); if (query && !group.hidden) group.open = true; }); picker.querySelector('.search-empty').hidden = [...picker.querySelectorAll('[data-topic]')].some(button => !button.hidden); });
  $('#answer-form').onsubmit = event => { event.preventDefault(); reveal(); };
  $('#filters-dialog').addEventListener('close', () => { if ($('#filters-dialog').returnValue === 'apply') { type = $('#exercise-type').value; render(); } $('#filters-dialog').returnValue = ''; });
  document.querySelectorAll('[role=tab]').forEach(button => button.addEventListener('keydown', event => { if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return; const target = button.id === 'guide-tab' ? $('#analysis-tab') : $('#guide-tab'); if (!target.disabled) { event.preventDefault(); tab(target.dataset.tab); target.focus(); } }));
  render();
})();
