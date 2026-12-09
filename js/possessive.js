// Урок 4 — притяжательные местоимения μου, σου, του… и με, σε, τον, τη…
// Все данные — в data/possessive.json.

const G_PILL = { m: ['g-m', 'он'], f: ['g-f', 'она'], n: ['g-n', 'оно'] };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const speakSpan = (el, extra = '') => `<span class="greek speakable" lang="el" data-speak="${esc(el)}"${extra}>${esc(el)}</span>`;
const speakBtn = (el) => `<button class="speak-btn" data-speak="${esc(el)}">🔊</button>`;

function phraseRow(p) {
  return `
    <div class="row-item">
      <div>
        <div style="font-size:1.03rem;">${speakSpan(p.el)}</div>
        <span class="translit">${esc(p.tr)}</span>
        <div class="muted" style="font-size:0.88rem; margin-top:0.15rem;">${esc(p.ru)}</div>
      </div>
      ${speakBtn(p.el)}
    </div>`;
}

let DATA = null;
let currentNoun = 0;

function renderTabs() {
  document.getElementById('nounTabs').innerHTML = DATA.table
    .map((t, i) => `<button class="tab-btn${i === currentNoun ? ' active' : ''}" data-i="${i}" lang="el">${esc(t.label)}</button>`)
    .join('');
}

function renderTable() {
  const t = DATA.table[currentNoun];
  const byId = Object.fromEntries(DATA.persons.map((p) => [p.id, p]));
  document.getElementById('possBody').innerHTML = t.rows.map((r) => {
    const p = byId[r.person];
    const pill = p.g ? `<span class="gender-pill ${G_PILL[p.g][0]}">${G_PILL[p.g][1]}</span>` : '';
    return `
      <tr>
        <td>${esc(p.person)} ${pill}</td>
        <td><span class="greek" lang="el">${esc(p.pron)}</span><span class="translit">[${esc(p.pronTr)}]</span></td>
        <td><span class="greek speakable" lang="el" data-speak="${esc(p.el)}" style="color:var(--accent);">${esc(p.el)}</span><span class="translit">[${esc(p.tr)}]</span>${p.note ? `<div class="muted" style="font-size:0.82rem;">${esc(p.note)}</div>` : ''}</td>
        <td>${speakSpan(r.el)}<span class="translit">${esc(r.tr)}</span></td>
        <td>${esc(r.ru)}</td>
        <td>${speakBtn(r.el)}</td>
      </tr>`;
  }).join('');
}

function renderRest() {
  document.getElementById('stressExamples').innerHTML = DATA.stress.examples
    .map((e) => phraseRow({ ...e, ru: `${e.ru} (${e.base} → ${e.el})` }))
    .join('');
  document.getElementById('stressContrast').innerHTML = DATA.stress.contrast.map(phraseRow).join('');
  document.getElementById('adjectiveExample').innerHTML = phraseRow(DATA.adjective);

  document.getElementById('dialog').innerHTML = DATA.dialog.map((d) => `
    <div class="gender-card">
      ${phraseRow({ ...d.q, ru: '— ' + d.q.ru })}
      ${phraseRow({ ...d.a, ru: '— ' + d.a.ru })}
    </div>`).join('');

  document.getElementById('objectBody').innerHTML = DATA.object.map((o) => {
    const pill = o.g ? ` <span class="gender-pill ${G_PILL[o.g][0]}">${G_PILL[o.g][1]}</span>` : '';
    return `
      <tr>
        <td><span class="greek" lang="el">${esc(o.pron)}</span>${pill}</td>
        <td><span class="greek" lang="el" style="color:var(--accent);">${esc(o.form)}</span> <span class="muted">— ${esc(o.ru)}</span><span class="translit">[${esc(o.formTr)}]</span></td>
        <td>${speakSpan(o.ex.el)}<span class="translit">${esc(o.ex.tr)}</span></td>
        <td>${esc(o.ex.ru)}</td>
        <td>${speakBtn(o.ex.el)}</td>
      </tr>`;
  }).join('');
}

function startQuiz() {
  const next = questionDeck(DATA.quiz);
  createQuiz(() => {
    const q = next();
    const options = shuffled([q.el, ...q.wrong]);
    return {
      prompt: `Как сказать: <em>${esc(q.ru)}</em>?`,
      options,
      answer: options.indexOf(q.el),
      explain: q.explain,
      speak: q.el,
    };
  });
}

document.getElementById('nounTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  currentNoun = Number(btn.dataset.i);
  renderTabs();
  renderTable();
});

document.getElementById('translitToggle').addEventListener('change', (e) => {
  document.body.classList.toggle('hidden-translit', !e.target.checked);
});

fetch('./data/possessive.json')
  .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
  .then((data) => {
    DATA = data;
    renderTabs();
    renderTable();
    renderRest();
    startQuiz();
  })
  .catch((err) => {
    const box = document.getElementById('loadError');
    box.hidden = false;
    box.textContent = `Не удалось загрузить data/possessive.json (${err.message}). Откройте страницу через локальный сервер (npm start) или GitHub Pages.`;
  });
