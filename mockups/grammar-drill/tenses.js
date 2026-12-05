// Curated visual preview, independent from the production grammar engine.
const aspects = ['Simple', 'Continuous', 'Perfect', 'Perfect Continuous'];
const times = ['Present', 'Past', 'Future'];
const entries = [
  ['regular habits and general facts', 'Describe a routine that happens regularly.', ['A regular learning routine', 'A general fact or repeated action'], ['every day', 'usually', 'on Mondays'], 'Use studies with she, but study after does.', 'A repeated action around the present.', 'every day'],
  ['an action in progress now', 'Focus on an activity happening at this moment.', ['An action happening now', 'A temporary activity around now'], ['now', 'right now', 'at the moment'], 'Use be + studying, not be + study.', 'An activity in progress at the present moment.', 'right now'],
  ['a past action connected to now', 'Connect past experience or a result to the present.', ['An experience up to now', 'An action with a present result'], ['already', 'so far', 'recently'], 'Use has with she and have with they. Avoid a finished time such as yesterday.', 'A past action viewed from the present.', 'before'],
  ['an activity continuing up to now', 'Focus on how long an activity has been happening.', ['An activity continuing into the present', 'A recent activity with a visible result'], ['for two hours', 'since morning', 'all day'], 'Use has/have been + studying. Since marks a starting point; for marks duration.', 'An activity extending from the past to now.', 'for two hours'],
  ['a finished action in the past', 'Place an event at a definite past time.', ['An action at a finished past time', 'A sequence of completed events'], ['yesterday', 'last week', 'two days ago'], 'After did or did not, use study rather than studied.', 'A finished activity before now.', 'yesterday'],
  ['an action in progress in the past', 'View an activity while it was happening at a past moment.', ['An activity at a specific past moment', 'Background to another past event'], ['at 8 last night', 'while', 'when'], 'Use was with she and were with they, followed by studying.', 'An ongoing activity around a past reference point.', 'at 8 last night'],
  ['an action before another past event', 'Show which of two past events happened first.', ['An earlier action in a past sequence', 'A result already complete at a past point'], ['before class began', 'already', 'by then'], 'Use had + studied for both she and they. Provide a past reference point.', 'An activity completed before another past moment.', 'before class began'],
  ['an activity lasting up to a past point', 'Emphasize duration before another past event.', ['Duration before another past event', 'A past activity explaining a past result'], ['for two hours before class began', 'since morning', 'until then'], 'Use had been + studying. The duration ends at a past reference point.', 'An activity continuing up to a past reference point.', 'for two hours before class began'],
  ['a prediction or future decision', 'Talk about an action expected in the future.', ['A prediction about the future', 'A decision made at the moment of speaking'], ['tomorrow', 'next week', 'soon'], 'Use will + study for every subject.', 'An expected activity after now.', 'tomorrow'],
  ['an action in progress in the future', 'Picture an activity happening at a future moment.', ['An activity at a specific future time', 'An expected activity in progress'], ['at this time tomorrow', 'at 8 tomorrow', 'this time next week'], 'Use will be + studying, not will studying.', 'An ongoing activity around a future reference point.', 'at this time tomorrow'],
  ['an action completed by a future point', 'Look ahead to a result already complete by a deadline.', ['Completion before a future deadline', 'A result viewed from a future point'], ['by Friday', 'by then', 'by next year'], 'Use will have + studied. By marks the deadline.', 'An activity completed before a future reference point.', 'by Friday'],
  ['duration up to a future point', 'Look ahead at how long an activity will have continued.', ['Duration measured at a future point', 'An activity continuing toward a future milestone'], ['for two hours by noon', 'by next month', 'by then'], 'Use will have been + studying and give a future reference point.', 'An activity continuing up to a future reference point.', 'for two hours by noon'],
];
let selected = 0;
let form = 'positive';
const $ = id => document.getElementById(id);
const label = index => `${times[Math.floor(index / 4)]} ${aspects[index % 4]}`;
const subject = () => $('subject').value === 'she' ? 'She' : 'They';
function parts(index) {
  const singular = subject() === 'She';
  const time = Math.floor(index / 4), aspect = index % 4;
  if (time === 2) return ['will', ['study', 'be studying', 'have studied', 'have been studying'][aspect]];
  if (aspect === 0) return [time === 1 ? 'did' : singular ? 'does' : 'do', 'study'];
  if (aspect === 1) return [time === 1 ? singular ? 'was' : 'were' : singular ? 'is' : 'are', 'studying'];
  return [time === 1 ? 'had' : singular ? 'has' : 'have', aspect === 2 ? 'studied' : 'been studying'];
}
function sentence(index, chosenForm = form) {
  const [aux, rest] = parts(index), who = subject(), signal = entries[index][6];
  const capitalize = value => value[0].toUpperCase() + value.slice(1);
  if (chosenForm === 'question') return `${capitalize(aux)} ${who.toLowerCase()} ${rest} English ${signal}?`;
  if (chosenForm === 'negative') return `${who} ${aux} not ${rest} English ${signal}.`;
  if (index === 0) return `${who} ${who === 'She' ? 'studies' : 'study'} English ${signal}.`;
  if (index === 4) return `${who} studied English ${signal}.`;
  return `${who} ${aux} ${rest} English ${signal}.`;
}
function formula() {
  const [aux, rest] = parts(selected);
  const aspect = selected % 4, time = Math.floor(selected / 4);
  const ending = ['V1', 'V-ing', 'V3', 'been + V-ing'][aspect];
  let verb = aspect === 0 ? 'V1' : aspect === 1 ? 'V-ing' : ending;
  if (time === 2) verb = ['V1', 'be + V-ing', 'have + V3', 'have + been + V-ing'][aspect];
  if (form === 'question') return `${aux[0].toUpperCase() + aux.slice(1)} + Subject + ${verb} + Complement?`;
  if (form === 'negative') return `Subject + ${aux} + not + ${verb} + Complement`;
  if (selected === 0) return 'Subject + V1 (s/es) + Complement';
  if (selected === 4) return 'Subject + V2 + Complement';
  return `Subject + ${aux} + ${verb} + Complement`;
}
function render() {
  const info = entries[selected], time = Math.floor(selected / 4), aspect = selected % 4;
  for (const id of ['active-tense', 'guide-tense', 'compare-current']) $(id).textContent = label(selected);
  $('aspect-label').textContent = form === 'question' ? 'Yes/No question' : form[0].toUpperCase() + form.slice(1);
  $('sentence').textContent = sentence(selected);
  $('formula').textContent = formula();
  $('core').textContent = info[0]; $('guide-description').textContent = info[1];
  $('uses').replaceChildren(...info[2].map(text => Object.assign(document.createElement('li'), { textContent: text })));
  $('signals').replaceChildren(...info[3].map(text => Object.assign(document.createElement('span'), { textContent: text })));
  $('pitfall').textContent = info[4]; $('timeline-note').textContent = info[5];
  $('timeline').setAttribute('aria-label', info[5]);
  $('timeline-type').textContent = aspects[aspect];
  const event = document.querySelector('.event');
  const anchor = [50, 22, 78][time];
  event.style.left = `${anchor}%`;
  event.style.width = aspect === 0 || aspect === 2 ? '9px' : '24%';
  event.style.borderRadius = aspect === 0 || aspect === 2 ? '50%' : '8px';
  if (aspect === 3) { event.style.left = `${anchor - 12}%`; }
  document.querySelectorAll('[data-tense]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.tense) === selected)));
  document.querySelectorAll('[data-form]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.form === form)));
  const verbForm = aspect === 1 || aspect === 3 ? 3 : aspect === 2 ? 2 : selected === 4 && form === 'positive' ? 1 : 0;
  document.querySelectorAll('.verb-forms span').forEach((span, index) => span.classList.toggle('selected', index === verbForm));
  const other = time * 4 + (aspect === 0 ? 1 : 0);
  $('compare-sentence').textContent = sentence(selected, 'positive');
  $('compare-current-note').textContent = info[1];
  $('compare-other').textContent = label(other); $('compare-other-sentence').textContent = sentence(other, 'positive');
  $('compare-other-note').textContent = entries[other][1];
  $('compare-switch').onclick = () => { selected = other; render(); };
}
times.forEach((time, group) => {
  const section = document.createElement('section'); section.className = 'tense-group';
  const heading = document.createElement('h2'); heading.textContent = time.toUpperCase(); section.append(heading);
  aspects.forEach((aspect, index) => {
    const button = document.createElement('button'); button.type = 'button'; button.textContent = aspect;
    button.setAttribute('aria-label', `${time} ${aspect}`); button.dataset.tense = group * 4 + index;
    button.onclick = () => { selected = group * 4 + index; render(); }; section.append(button);
  }); $('tense-list').append(section);
});
document.querySelectorAll('[data-form]').forEach(button => button.onclick = () => { form = button.dataset.form; render(); });
$('subject').onchange = render;
$('theme').onclick = () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('theme').textContent = dark ? 'Light mode' : 'Dark mode'; $('theme').setAttribute('aria-pressed', String(dark));
};
render();
