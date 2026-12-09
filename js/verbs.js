// Урок 5 — глаголы, настоящее время. Данные — data/verbs.json.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const speakBtn = (el) => `<button class="speak-btn" data-speak="${esc(el)}">🔊</button>`;

// Длина окончания у словарной формы: -ω (1-я, тип Б), -άω (тип А)
const LEMMA_END = { g1: 1, g2a: 2, g2b: 1 };

let DATA = null;
let byId = {};
let groupById = {};

function formHtml(v, f) {
  const n = LEMMA_END[v.group];
  const stem = n ? v.forms[0].form.slice(0, -n) : '';
  const inner = stem && f.form.startsWith(stem)
    ? `${esc(stem)}<span class="ending">${esc(f.form.slice(stem.length))}</span>`
    : esc(f.form);
  return `<span class="greek speakable" lang="el" data-speak="${esc(f.el)}">${inner}</span><span class="translit">${esc(f.tr)}</span>`;
}

function renderModelTabs(active) {
  const models = DATA.groups.filter((g) => g.model);
  document.getElementById('modelTabs').innerHTML = models
    .map((g) => `<button class="tab-btn${g.id === active ? ' active' : ''}" data-group="${g.id}">${esc(g.title)}: <span lang="el">${esc(byId[g.model].forms[0].form)}</span></button>`)
    .join('');
}

function renderModel(groupId) {
  const g = groupById[groupId];
  const v = byId[g.model];
  renderModelTabs(groupId);
  document.getElementById('modelRule').textContent = g.rule;
  document.getElementById('modelBody').innerHTML = v.forms.map((f, i) => `
    <tr>
      <td>${esc(DATA.persons[i].label)}</td>
      <td><span class="greek" lang="el">${esc(DATA.persons[i].el)}</span></td>
      <td>${formHtml(v, f)}</td>
      <td>${esc(f.ru || '')}</td>
      <td>${speakBtn(f.el)}</td>
    </tr>`).join('');
  document.getElementById('modelAlt').textContent = v.alt || '';
}

function renderEndings() {
  const [g1, g2a, g2b] = ['g1', 'g2a', 'g2b'].map((id) => groupById[id]);
  document.getElementById('endingsBody').innerHTML = DATA.persons.map((p, i) => `
    <tr>
      <td><span class="greek" lang="el">${esc(p.el)}</span> <span class="muted" style="font-size:0.85rem;">${esc(p.label)}</span></td>
      ${[g1, g2a, g2b].map((g) => `<td class="greek" lang="el"><span class="ending">${esc(g.endings[i])}</span></td>`).join('')}
    </tr>`).join('');
}

function renderSelect() {
  const sel = document.getElementById('verbSelect');
  sel.innerHTML = DATA.groups.map((g) => `
    <optgroup label="${esc(g.title)} (${esc(g.short)})">
      ${DATA.verbs.filter((v) => v.group === g.id).map((v) => `<option value="${v.id}" lang="el">${esc(v.lemma)} — ${esc(v.ru)}</option>`).join('')}
    </optgroup>`).join('');
  sel.addEventListener('change', () => renderVerb(sel.value));
  renderVerb(DATA.verbs[0].id);
}

function renderVerb(id) {
  const v = byId[id];
  const g = groupById[v.group];
  document.getElementById('verbInfo').innerHTML = `${esc(g.title)} · ${esc(v.ru)}${v.inVocab ? '' : ' · <em>нет в словаре</em>'}`;
  document.getElementById('verbBody').innerHTML = v.forms.map((f, i) => `
    <tr>
      <td>${esc(DATA.persons[i].label)}</td>
      <td><span class="muted" lang="el">${esc(DATA.persons[i].el)}</span> ${formHtml(v, f)}</td>
      <td>${speakBtn(f.el)}</td>
    </tr>`).join('');
  document.getElementById('verbAlt').textContent = v.alt || '';
}

function renderSpecial() {
  const g = groupById.special;
  document.getElementById('specialRule').textContent = g.rule;
  document.getElementById('specialGrid').innerHTML = DATA.verbs.filter((v) => v.group === 'special').map((v) => `
    <div class="gender-card">
      <h3><span lang="el">${esc(v.lemma)}</span><span class="muted" style="font-size:0.82rem; font-weight:500;">${esc(v.ru)}</span></h3>
      ${v.forms.map((f) => `
        <div class="row-item">
          <div><span class="greek speakable" lang="el" data-speak="${esc(f.el)}">${esc(f.el)}</span><span class="translit">${esc(f.tr)}</span></div>
          ${speakBtn(f.el)}
        </div>`).join('')}
    </div>`).join('');
}

function renderExamples() {
  document.getElementById('examplesBody').innerHTML = DATA.examples.map((e) => `
    <tr>
      <td><span class="greek speakable" lang="el" data-speak="${esc(e.el)}">${esc(e.el)}</span><span class="translit">${esc(e.tr)}</span></td>
      <td>${esc(e.ru)}</td>
      <td>${speakBtn(e.el)}</td>
    </tr>`).join('');
}

// Два вида вопросов: выбрать форму для лица и определить группу глагола.
function startQuiz() {
  const regular = DATA.verbs.filter((v) => v.group !== 'special');
  const groupNames = ['g1', 'g2a', 'g2b'].map((id) => `${groupById[id].title} (${groupById[id].short})`);
  let n = 0;
  createQuiz(() => {
    n++;
    if (n % 3 === 0) {
      const v = regular[Math.floor(Math.random() * regular.length)];
      const answer = ['g1', 'g2a', 'g2b'].indexOf(v.group);
      return {
        prompt: `К какой группе относится <span lang="el">${esc(v.forms[0].form)}</span>? <span class="muted" style="font-weight:400;">(${esc(v.ru)})</span>`,
        options: groupNames,
        answer,
        explain: `${v.forms[0].form} → ${v.forms[1].form}: ${groupById[v.group].title.toLowerCase()}.`,
        speak: v.forms[1].el,
      };
    }
    const v = DATA.verbs[Math.floor(Math.random() * DATA.verbs.length)];
    const i = Math.floor(Math.random() * 6);
    const correct = v.forms[i].form;
    const others = shuffled(v.forms.map((f) => f.form).filter((f) => f !== correct)).slice(0, 3);
    const options = shuffled([correct, ...others]);
    return {
      prompt: `<span lang="el">${esc(DATA.persons[i].el)} <u>&nbsp;?&nbsp;</u></span> <span class="muted" style="font-weight:400;">— глагол <span lang="el">${esc(v.forms[0].form)}</span> (${esc(v.ru)})</span>`,
      options,
      answer: options.indexOf(correct),
      explain: `${v.forms[i].el}.`,
      speak: v.forms[i].el,
    };
  });
}

document.getElementById('modelTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (btn) renderModel(btn.dataset.group);
});

document.getElementById('translitToggle').addEventListener('change', (e) => {
  document.body.classList.toggle('hidden-translit', !e.target.checked);
});

fetch('./data/verbs.json')
  .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
  .then((data) => {
    DATA = data;
    byId = Object.fromEntries(data.verbs.map((v) => [v.id, v]));
    groupById = Object.fromEntries(data.groups.map((g) => [g.id, g]));
    renderModel('g1');
    renderEndings();
    renderSelect();
    renderSpecial();
    renderExamples();
    startQuiz();
  })
  .catch((err) => {
    const box = document.getElementById('loadError');
    box.hidden = false;
    box.textContent = `Не удалось загрузить data/verbs.json (${err.message}). Откройте страницу через локальный сервер (npm start) или GitHub Pages.`;
  });
