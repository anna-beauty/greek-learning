let allItems = [];
let filteredItems = [];
let currentIndex = 0;
let isFlipped = false;
let activeMode = 'cards';
let activeCat = 'all';
let activeGender = 'all';
let searchQuery = '';
const knownIds = new Set();

let quizScore = 0;
let quizTotal = 0;
let audioManifest = {};
let activeAudio = null;

function speakGreek(text) {
  if (!text) return;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  const key = String(text).trim();
  if (audioManifest[key]) {
    activeAudio = new Audio('./' + audioManifest[key]);
    activeAudio.play().catch(() => {});
    return;
  }

  if ('speechSynthesis' in window) {
    const elVoice = window.speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith('el'));
    if (elVoice) {
      const u = new SpeechSynthesisUtterance(key);
      u.voice = elVoice;
      u.lang = 'el-GR';
      u.rate = 0.88;
      window.speechSynthesis.speak(u);
    }
  }
}

function getSpeakText(item) {
  if (item.genders) {
    return ['m', 'f', 'n']
      .filter((g) => item.genders[g])
      .map((g) => `${item.genders[g].article} ${item.genders[g].word}`.trim())
      .join('. ');
  }
  return (item.greek || '').replace(/\s*\/\s*/g, ', ').trim();
}

function formatGenderSlots(item) {
  const labels = { m: 'Мужской (ο)', f: 'Женский (η)', n: 'Средний (το)' };
  return `
    <div class="gender-grid">
      ${['m', 'f', 'n'].map((g) => {
        const entry = item.genders[g];
        if (entry) {
          const phrase = `${entry.article} ${entry.word}`.trim();
          return `
            <div class="g-slot ${g} filled" data-speak="${phrase.replace(/"/g, '&quot;')}" title="Нажмите, чтобы прослушать">
              <div class="g-label">${labels[g]} 🔊</div>
              <div class="g-word">${entry.article} ${entry.word}</div>
            </div>
          `;
        }
        return `
          <div class="g-slot ${g} empty">
            <div class="g-label">${labels[g]}</div>
            <div class="g-word">—</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function updateCounts() {
  document.getElementById('cnt-all').textContent = allItems.length;
  document.getElementById('cnt-noun').textContent = allItems.filter((i) => i.category === 'noun').length;
  document.getElementById('cnt-adj').textContent = allItems.filter((i) => i.category === 'adjective').length;
  document.getElementById('cnt-verb').textContent = allItems.filter((i) => i.category === 'verb').length;
  document.getElementById('cnt-other').textContent = allItems.filter((i) => i.category === 'other').length;
}

function applyFilters() {
  const q = searchQuery.trim().toLowerCase();
  filteredItems = allItems.filter((item) => {
    if (activeCat !== 'all' && item.category !== activeCat) return false;

    if (activeGender !== 'all') {
      if (!item.genders || !item.genders[activeGender]) return false;
    }

    if (q) {
      const haystack = [
        item.ru,
        item.greek || '',
        item.transcription || '',
        item.genders ? ['m', 'f', 'n'].map((g) => item.genders[g] ? `${item.genders[g].article} ${item.genders[g].word}` : '').join(' ') : ''
      ].join(' ').toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  currentIndex = 0;
  isFlipped = false;
  renderCurrentView();
}

function renderCurrentView() {
  if (activeMode === 'cards') renderCard();
  else if (activeMode === 'list') renderTable();
  else if (activeMode === 'quiz') renderQuiz();
}

function renderCard() {
  const cardEl = document.getElementById('flashcard');
  const bodyEl = document.getElementById('fc-body');
  const catEl = document.getElementById('fc-cat');
  const footEl = document.getElementById('fc-foot');
  const counterEl = document.getElementById('card-counter');
  const knownEl = document.getElementById('known-counter');
  const fillEl = document.getElementById('progress-fill');
  const showTr = document.getElementById('toggle-tr').checked;
  const ruFirst = document.getElementById('toggle-ru-first').checked;

  knownEl.textContent = `Выучено: ${knownIds.size} из ${allItems.length}`;

  if (!filteredItems.length) {
    counterEl.textContent = 'Карточек не найдено';
    fillEl.style.width = '0%';
    catEl.textContent = '';
    bodyEl.innerHTML = '<p style="color:var(--muted);">По выбранным фильтрам слов нет. Попробуйте сбросить фильтр.</p>';
    footEl.textContent = '';
    return;
  }

  if (currentIndex >= filteredItems.length) currentIndex = 0;
  const item = filteredItems[currentIndex];
  counterEl.textContent = `Карточка ${currentIndex + 1} из ${filteredItems.length}`;
  fillEl.style.width = `${Math.round(((currentIndex + 1) / filteredItems.length) * 100)}%`;

  catEl.className = `cat-tag cat-${item.category}`;
  catEl.textContent = item.categoryLabel + (knownIds.has(item.id) ? ' · ✓ Выучено' : '');

  cardEl.classList.toggle('flipped', isFlipped);

  const showGreekSide = (!ruFirst && !isFlipped) || (ruFirst && isFlipped);

  if (showGreekSide) {
    let html = '';
    if (item.genders) {
      html += formatGenderSlots(item);
    } else {
      html += `<div class="single-gr">${item.greek}</div>`;
      if (item.form) html += `<div class="note-line">${item.form}</div>`;
    }
    if (showTr && item.transcription) {
      html += `<div class="tr-text">${item.transcription}</div>`;
    }
    if (isFlipped && ruFirst) {
      html += `<div class="note-line" style="color:var(--aegean-dark); font-weight:600;">${item.ru}</div>`;
    }
    bodyEl.innerHTML = html;
  } else {
    let html = `<div class="ru-main">${item.ru}</div>`;
    if (item.note) html += `<div class="note-line">${item.note}</div>`;
    if (isFlipped && !ruFirst) {
      if (item.genders) {
        html += `<div style="margin-top:0.9rem;">${formatGenderSlots(item)}</div>`;
      } else {
        html += `<div class="single-gr" style="font-size:1.35rem; margin-top:0.65rem;">${item.greek}</div>`;
      }
      if (showTr && item.transcription) {
        html += `<div class="tr-text">${item.transcription}</div>`;
      }
    }
    bodyEl.innerHTML = html;
  }

  footEl.textContent = isFlipped
    ? 'Нажмите ещё раз, чтобы вернуть исходную сторону'
    : 'Нажмите на карточку (или Пробел), чтобы перевернуть';
}

function renderTable() {
  const tbody = document.getElementById('list-tbody');
  const showTr = document.getElementById('toggle-tr').checked;
  if (!filteredItems.length) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:var(--muted);">Ничего не найдено</td></tr>';
    return;
  }

  tbody.innerHTML = filteredItems.map((item) => {
    const m = item.genders && item.genders.m ? `<span class="art-m">${item.genders.m.article}</span> <strong>${item.genders.m.word}</strong>` : (item.genders ? '—' : `<strong>${item.greek}</strong>`);
    const f = item.genders && item.genders.f ? `<span class="art-f">${item.genders.f.article}</span> <strong>${item.genders.f.word}</strong>` : '—';
    const n = item.genders && item.genders.n ? `<span class="art-n">${item.genders.n.article}</span> <strong>${item.genders.n.word}</strong>` : '—';
    const tr = showTr && item.transcription ? `<div style="font-size:0.83rem; color:var(--muted);">${item.transcription}</div>` : '';
    const note = item.note ? `<div style="font-size:0.82rem; color:var(--muted);">${item.note}</div>` : '';

    return `
      <tr>
        <td><span class="cat-tag cat-${item.category}">${item.categoryLabel}</span></td>
        <td>${m}</td>
        <td>${f}</td>
        <td>${n}</td>
        <td><strong>${item.ru}</strong>${tr}${note}</td>
        <td><button class="speak-btn table-speak" data-id="${item.id}" type="button">🔊</button></td>
      </tr>
    `;
  }).join('');

  tbody.querySelectorAll('.table-speak').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = allItems.find((x) => x.id === btn.dataset.id);
      if (item) speakGreek(getSpeakText(item));
    });
  });
}

function renderQuiz() {
  const qEl = document.getElementById('quiz-question');
  const subEl = document.getElementById('quiz-sub');
  const optsEl = document.getElementById('quiz-opts');
  const fbEl = document.getElementById('quiz-feedback');
  const scoreEl = document.getElementById('quiz-score');

  scoreEl.textContent = `Счёт: ${quizScore} / ${quizTotal}`;
  fbEl.textContent = '';

  const pool = filteredItems.length >= 4 ? filteredItems : allItems;
  if (pool.length < 4) {
    qEl.textContent = 'Недостаточно слов для теста.';
    optsEl.innerHTML = '';
    return;
  }

  const target = pool[Math.floor(Math.random() * pool.length)];
  const distractors = [];
  while (distractors.length < 3) {
    const cand = pool[Math.floor(Math.random() * pool.length)];
    if (cand.id !== target.id && !distractors.some((d) => d.id === cand.id)) {
      distractors.push(cand);
    }
  }

  const choices = [target, ...distractors].sort(() => Math.random() - 0.5);

  if (target.genders) {
    const forms = ['m', 'f', 'n']
      .filter((g) => target.genders[g])
      .map((g) => `${target.genders[g].article} ${target.genders[g].word}`)
      .join(' / ');
    qEl.textContent = forms;
  } else {
    qEl.textContent = target.greek;
  }
  subEl.textContent = document.getElementById('toggle-tr').checked ? (target.transcription || '') : '';

  optsEl.innerHTML = '';
  choices.forEach((choice) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = choice.ru;
    btn.addEventListener('click', () => {
      optsEl.querySelectorAll('.quiz-opt').forEach((b) => (b.disabled = true));
      quizTotal += 1;
      if (choice.id === target.id) {
        quizScore += 1;
        btn.classList.add('correct');
        fbEl.textContent = 'Верно! Μπράβο!';
        fbEl.style.color = 'var(--ok)';
      } else {
        btn.classList.add('wrong');
        fbEl.textContent = `Правильный ответ: ${target.ru}`;
        fbEl.style.color = 'var(--err)';
        optsEl.querySelectorAll('.quiz-opt').forEach((b) => {
          if (b.textContent === target.ru) b.classList.add('correct');
        });
      }
      scoreEl.textContent = `Счёт: ${quizScore} / ${quizTotal}`;
    });
    optsEl.appendChild(btn);
  });
}

// Events
document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeMode = btn.dataset.mode;
    document.getElementById('view-cards').classList.toggle('hidden', activeMode !== 'cards');
    document.getElementById('view-list').classList.toggle('hidden', activeMode !== 'list');
    document.getElementById('view-quiz').classList.toggle('hidden', activeMode !== 'quiz');
    renderCurrentView();
  });
});

document.querySelectorAll('#cat-filters .pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#cat-filters .pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCat = btn.dataset.cat;
    applyFilters();
  });
});

document.querySelectorAll('#gender-filters .pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#gender-filters .pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeGender = btn.dataset.gender;
    applyFilters();
  });
});

document.getElementById('search-input').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  applyFilters();
});

document.getElementById('toggle-tr').addEventListener('change', renderCurrentView);
document.getElementById('toggle-ru-first').addEventListener('change', () => {
  isFlipped = false;
  renderCard();
});

document.getElementById('flashcard').addEventListener('click', (e) => {
  if (e.target.closest('#fc-speak')) return;
  const slot = e.target.closest('.g-slot.filled[data-speak]');
  if (slot) {
    e.stopPropagation();
    speakGreek(slot.dataset.speak);
    return;
  }
  isFlipped = !isFlipped;
  renderCard();
});

document.getElementById('fc-speak').addEventListener('click', (e) => {
  e.stopPropagation();
  const item = filteredItems[currentIndex];
  if (item) speakGreek(getSpeakText(item));
});

document.getElementById('btn-prev').addEventListener('click', () => {
  if (!filteredItems.length) return;
  currentIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
  isFlipped = false;
  renderCard();
});

document.getElementById('btn-next').addEventListener('click', () => {
  if (!filteredItems.length) return;
  currentIndex = (currentIndex + 1) % filteredItems.length;
  isFlipped = false;
  renderCard();
});

document.getElementById('btn-known').addEventListener('click', () => {
  if (!filteredItems.length) return;
  knownIds.add(filteredItems[currentIndex].id);
  currentIndex = (currentIndex + 1) % filteredItems.length;
  isFlipped = false;
  renderCard();
});

document.getElementById('btn-repeat').addEventListener('click', () => {
  if (!filteredItems.length) return;
  knownIds.delete(filteredItems[currentIndex].id);
  currentIndex = (currentIndex + 1) % filteredItems.length;
  isFlipped = false;
  renderCard();
});

document.getElementById('btn-shuffle').addEventListener('click', () => {
  filteredItems.sort(() => Math.random() - 0.5);
  currentIndex = 0;
  isFlipped = false;
  renderCard();
});

document.getElementById('quiz-next').addEventListener('click', renderQuiz);

document.addEventListener('keydown', (e) => {
  if (activeMode !== 'cards' || document.activeElement.tagName === 'INPUT') return;
  if (e.code === 'Space') {
    e.preventDefault();
    isFlipped = !isFlipped;
    renderCard();
  } else if (e.code === 'ArrowRight') {
    document.getElementById('btn-next').click();
  } else if (e.code === 'ArrowLeft') {
    document.getElementById('btn-prev').click();
  }
});

// Load JSON & audio manifest
Promise.all([
  fetch('./vocab.json').then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }),
  fetch('./audio/manifest.json').then((res) => (res.ok ? res.json() : {})).catch(() => ({}))
])
  .then(([data, manifest]) => {
    audioManifest = manifest || {};
    allItems = data.items || [];
    updateCounts();
    applyFilters();
  })
  .catch((err) => {
    const errBox = document.getElementById('load-error');
    errBox.classList.remove('hidden');
    errBox.innerHTML = `Не удалось загрузить <code>vocab.json</code> (${err.message}). Откройте страницу через локальный сервер или GitHub Pages.`;
  });
