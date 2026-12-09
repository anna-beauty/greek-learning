// Урок 3 — прилагательные. Таблицы строятся из прилагательных vocab.json,
// правила, примеры и тест — из data/adjectives.json.

const GENDERS = ['m', 'f', 'n'];
const G_LABEL = { m: 'м. р.', f: 'ж. р.', n: 'ср. р.' };
const ARTICLE = { m: 'ο', f: 'η', n: 'το' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Окончание для подсветки: всё, что после основы мужского рода (καλ-ός → καλ-ή,
// ωραί-ος → ωραί-α, γλυκ-ός → γλυκ-ιά).
function splitEnding(word, stem) {
  if (stem && word.startsWith(stem) && word.length > stem.length) return [stem, word.slice(stem.length)];
  return [word.slice(0, -1), word.slice(-1)];
}

function formHtml(entry, g, stem) {
  const [base, end] = splitEnding(entry.word, stem);
  const phrase = `${entry.article} ${entry.word}`;
  return `<span class="speakable greek word-${g}" lang="el" data-speak="${esc(phrase)}" title="Нажмите, чтобы прослушать"><span class="muted" style="font-weight:400;">${esc(entry.article)}</span> ${esc(base)}<span class="ending">${esc(end)}</span></span>`;
}

function allForms(item) {
  return GENDERS.map((g) => `${item.genders[g].article} ${item.genders[g].word}`).join('. ');
}

function adjType(item, data) {
  if (data.exceptions.includes(item.id)) return 'exceptions';
  return /[ηή]$/.test(item.genders.f.word) ? 'eta' : 'alpha';
}

function renderTypes(adjs, data) {
  const html = data.types.map((t) => {
    const rows = adjs.filter((a) => adjType(a, data) === t.id);
    return `
      <h3 class="type-title"><span>${esc(t.title)}</span><span class="muted" style="font-size:0.85rem; font-weight:500;">${rows.length} слов</span></h3>
      <p class="muted" style="margin:0 0 0.6rem;">${esc(t.rule)} Например: <em lang="el">${esc(t.example)}</em>.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Мужской (ο)</th><th>Женский (η)</th><th>Средний (το)</th><th>Перевод</th><th>Звук</th></tr></thead>
          <tbody>
            ${rows.map((a) => `
              <tr>
                ${GENDERS.map((g) => `<td>${formHtml(a.genders[g], g, a.genders.m.word.slice(0, -2))}</td>`).join('')}
                <td>${esc(a.ru)}${a.note ? `<div class="muted" style="font-size:0.85rem;">${esc(a.note)}</div>` : ''}<span class="translit">${esc(a.transcription)}</span></td>
                <td><button class="speak-btn" data-speak="${esc(allForms(a))}">🔊</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }).join('');
  document.getElementById('typeTables').innerHTML = html;
}

function phraseRow(r) {
  return `
    <div class="row-item">
      <div>
        <div style="margin-bottom:0.15rem;"><span class="gender-pill g-${r.g}">${G_LABEL[r.g]}</span></div>
        <div class="greek speakable" lang="el" data-speak="${esc(r.el)}" style="font-size:1.03rem;">${esc(r.el)}</div>
        <span class="translit">${esc(r.tr)}</span>
        <div class="muted" style="font-size:0.88rem; margin-top:0.15rem;">${esc(r.ru)}</div>
      </div>
      <button class="speak-btn" data-speak="${esc(r.el)}">🔊</button>
    </div>`;
}

function renderAgreement(data) {
  document.getElementById('agreementGrid').innerHTML = data.agreement.map((c) => `
    <div class="gender-card">
      <h3><span lang="el">${esc(c.title)}</span></h3>
      ${c.rows.map(phraseRow).join('')}
    </div>`).join('');

  document.getElementById('predicateBody').innerHTML = data.predicate.map((r) => `
    <tr>
      <td><span class="gender-pill g-${r.g}">${G_LABEL[r.g]}</span></td>
      <td><span class="greek speakable" lang="el" data-speak="${esc(r.el)}">${esc(r.el)}</span><span class="translit">${esc(r.tr)}</span></td>
      <td>${esc(r.ru)}</td>
      <td><button class="speak-btn" data-speak="${esc(r.el)}">🔊</button></td>
    </tr>`).join('');
}

function renderPlural(data) {
  document.getElementById('pluralEndings').innerHTML = data.plural.endings.map((e) => `
    <tr>
      <td><span class="gender-pill g-${e.g}">${G_LABEL[e.g]}</span></td>
      <td class="greek" lang="el">${esc(e.sg)}</td>
      <td class="greek word-${e.g}" lang="el"><span class="ending">${esc(e.pl)}</span></td>
    </tr>`).join('');

  document.getElementById('pluralExamples').innerHTML = data.plural.examples.map((e) => `
    <tr>
      <td><span class="greek speakable" lang="el" data-speak="${esc(e.sg)}">${esc(e.sg)}</span></td>
      <td><span class="greek speakable" lang="el" data-speak="${esc(e.el)}">${esc(e.el)}</span><span class="translit">${esc(e.tr)}</span></td>
      <td>${esc(e.ru)}</td>
      <td><button class="speak-btn" data-speak="${esc(e.el)}">🔊</button></td>
    </tr>`).join('');
}

function renderOpposites(byId, data) {
  const cell = (a) => `<span><span class="greek speakable" lang="el" data-speak="${esc(`ο ${a.genders.m.word}`)}">${esc(a.genders.m.word)}</span> <span class="muted" style="font-size:0.85rem;">${esc(a.ru)}</span></span>`;
  document.getElementById('opposites').innerHTML = data.opposites
    .filter(([x, y]) => byId[x] && byId[y])
    .map(([x, y]) => `<div class="pair">${cell(byId[x])}<span class="vs">↔</span>${cell(byId[y])}</div>`)
    .join('');
}

function startQuiz(byId, data) {
  const next = questionDeck(data.quiz.filter((q) => byId[q.adj]));
  createQuiz(() => {
    const q = next();
    const a = byId[q.adj];
    const forms = GENDERS.map((g) => a.genders[g].word);
    const order = shuffled([0, 1, 2]);
    return {
      prompt: `<span lang="el">${ARTICLE[q.g]} <u>&nbsp;?&nbsp;</u> ${esc(q.noun)}</span> <span class="muted" style="font-weight:400;">— ${esc(q.ru)}</span>`,
      options: order.map((i) => forms[i]),
      answer: order.indexOf(GENDERS.indexOf(q.g)),
      explain: `${q.el} — ${G_LABEL[q.g]}, поэтому ${a.genders[q.g].word}.`,
      speak: q.el,
    };
  });
}

document.getElementById('translitToggle').addEventListener('change', (e) => {
  document.body.classList.toggle('hidden-translit', !e.target.checked);
});

Promise.all([
  fetch('./vocab.json').then((r) => { if (!r.ok) throw new Error(`vocab.json: HTTP ${r.status}`); return r.json(); }),
  fetch('./data/adjectives.json').then((r) => { if (!r.ok) throw new Error(`data/adjectives.json: HTTP ${r.status}`); return r.json(); }),
])
  .then(([vocab, data]) => {
    const adjs = vocab.items.filter((i) => i.category === 'adjective' && i.genders && GENDERS.every((g) => i.genders[g]) && !data.skip.includes(i.id));
    const byId = Object.fromEntries(adjs.map((a) => [a.id, a]));
    renderTypes(adjs, data);
    renderAgreement(data);
    renderPlural(data);
    renderOpposites(byId, data);
    startQuiz(byId, data);
  })
  .catch((err) => {
    const box = document.getElementById('loadError');
    box.hidden = false;
    box.textContent = `Не удалось загрузить данные урока (${err.message}). Откройте страницу через локальный сервер (npm start) или GitHub Pages.`;
  });
