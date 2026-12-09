const CONJ_DATA = {
  present: [
    { person: "Ед. ч. · 1-е лицо", gender: "любой род", gClass: "", pronoun: "εγώ", pTr: "эго́", verb: "είμαι", vTr: "и́мэ", neg: "δεν είμαι", nTr: "дэн и́мэ", ru: "я есть / являюсь", ruNeg: "я не (являюсь)" },
    { person: "Ед. ч. · 2-е лицо", gender: "любой род", gClass: "", pronoun: "εσύ", pTr: "эси́", verb: "είσαι", vTr: "и́сэ", neg: "δεν είσαι", nTr: "дэн и́сэ", ru: "ты есть", ruNeg: "ты не (являешься)" },
    { person: "Ед. ч. · 3-е лицо", gender: "муж. род", gClass: "g-m", pronoun: "αυτός", pTr: "афто́с", verb: "είναι", vTr: "и́нэ", neg: "δεν είναι", nTr: "дэн и́нэ", ru: "он есть", ruNeg: "он не" },
    { person: "Ед. ч. · 3-е лицо", gender: "жен. род", gClass: "g-f", pronoun: "αυτή", pTr: "афти́", verb: "είναι", vTr: "и́нэ", neg: "δεν είναι", nTr: "дэн и́нэ", ru: "она есть", ruNeg: "она не" },
    { person: "Ед. ч. · 3-е лицо", gender: "ср. род", gClass: "g-n", pronoun: "αυτό", pTr: "афто́", verb: "είναι", vTr: "и́нэ", neg: "δεν είναι", nTr: "дэн и́нэ", ru: "оно / это есть", ruNeg: "оно / это не" },
    { person: "Мн. ч. · 1-е лицо", gender: "любой род", gClass: "", pronoun: "εμείς", pTr: "эми́с", verb: "είμαστε", vTr: "и́мастэ", neg: "δεν είμαστε", nTr: "дэн и́мастэ", ru: "мы есть", ruNeg: "мы не" },
    { person: "Мн. ч. · 2-е лицо", gender: "любой род", gClass: "", pronoun: "εσείς", pTr: "эси́с", verb: "είστε (είσαστε)", vTr: "и́стэ (и́састэ)", neg: "δεν είστε", nTr: "дэн и́стэ", ru: "вы есть", ruNeg: "вы не" },
    { person: "Мн. ч. · 3-е лицо", gender: "муж. / смеш.", gClass: "g-m", pronoun: "αυτοί", pTr: "афти́", verb: "είναι", vTr: "и́нэ", neg: "δεν είναι", nTr: "дэн и́нэ", ru: "они (муж. / смеш.)", ruNeg: "они не (муж. / смеш.)" },
    { person: "Мн. ч. · 3-е лицо", gender: "жен. род", gClass: "g-f", pronoun: "αυτές", pTr: "афтэ́с", verb: "είναι", vTr: "и́нэ", neg: "δεν είναι", nTr: "дэн и́нэ", ru: "они (только жен.)", ruNeg: "они не (только жен.)" },
    { person: "Мн. ч. · 3-е лицо", gender: "ср. род", gClass: "g-n", pronoun: "αυτά", pTr: "афта́", verb: "είναι", vTr: "и́нэ", neg: "δεν είναι", nTr: "дэн и́нэ", ru: "они (ср. род)", ruNeg: "они не (ср. род)" }
  ],
  past: [
    { person: "Ед. ч. · 1-е лицо", gender: "муж. / жен.", gClass: "", pronoun: "εγώ", pTr: "эго́", verb: "ήμουν (ήμουνα)", vTr: "и́мун (и́муна)", neg: "δεν ήμουν", nTr: "дэн и́мун", ru: "я был / была", ruNeg: "я не был / не была" },
    { person: "Ед. ч. · 2-е лицо", gender: "муж. / жен.", gClass: "", pronoun: "εσύ", pTr: "эси́", verb: "ήσουν (ήσουνα)", vTr: "и́сун (и́суна)", neg: "δεν ήσουν", nTr: "дэн и́сун", ru: "ты был / была", ruNeg: "ты не был / не была" },
    { person: "Ед. ч. · 3-е лицо", gender: "муж. род", gClass: "g-m", pronoun: "αυτός", pTr: "афто́с", verb: "ήταν (ήτανε)", vTr: "и́тан (и́танэ)", neg: "δεν ήταν", nTr: "дэн и́тан", ru: "он был", ruNeg: "он не был" },
    { person: "Ед. ч. · 3-е лицо", gender: "жен. род", gClass: "g-f", pronoun: "αυτή", pTr: "афти́", verb: "ήταν (ήτανε)", vTr: "и́тан (и́танэ)", neg: "δεν ήταν", nTr: "дэн и́тан", ru: "она была", ruNeg: "она не была" },
    { person: "Ед. ч. · 3-е лицо", gender: "ср. род", gClass: "g-n", pronoun: "αυτό", pTr: "афто́", verb: "ήταν (ήτανε)", vTr: "и́тан (и́танэ)", neg: "δεν ήταν", nTr: "дэн и́тан", ru: "оно было", ruNeg: "оно не было" },
    { person: "Мн. ч. · 1-е лицо", gender: "любой род", gClass: "", pronoun: "εμείς", pTr: "эми́с", verb: "ήμασταν", vTr: "и́мастан", neg: "δεν ήμασταν", nTr: "дэн и́мастан", ru: "мы были", ruNeg: "мы не были" },
    { person: "Мн. ч. · 2-е лицо", gender: "любой род", gClass: "", pronoun: "εσείς", pTr: "эси́с", verb: "ήσασταν", vTr: "и́састан", neg: "δεν ήσασταν", nTr: "дэн и́састан", ru: "вы были", ruNeg: "вы не были" },
    { person: "Мн. ч. · 3-е лицо", gender: "муж. / смеш.", gClass: "g-m", pronoun: "αυτοί", pTr: "афти́", verb: "ήταν (ήτανε)", vTr: "и́тан (и́танэ)", neg: "δεν ήταν", nTr: "дэн и́тан", ru: "они были (муж./смеш.)", ruNeg: "они не были (муж./смеш.)" },
    { person: "Мн. ч. · 3-е лицо", gender: "жен. род", gClass: "g-f", pronoun: "αυτές", pTr: "афтэ́с", verb: "ήταν (ήτανε)", vTr: "и́тан (и́танэ)", neg: "δεν ήταν", nTr: "дэн и́тан", ru: "они были (жен.)", ruNeg: "они не были (жен.)" },
    { person: "Мн. ч. · 3-е лицо", gender: "ср. род", gClass: "g-n", pronoun: "αυτά", pTr: "афта́", verb: "ήταν (ήτανε)", vTr: "и́тан (и́танэ)", neg: "δεν ήταν", nTr: "дэн и́тан", ru: "они были (ср. род)", ruNeg: "они не были (ср. род)" }
  ],
  future: [
    { person: "Ед. ч. · 1-е лицо", gender: "любой род", gClass: "", pronoun: "εγώ", pTr: "эго́", verb: "θα είμαι", vTr: "та и́мэ", neg: "δεν θα είμαι", nTr: "дэн та и́мэ", ru: "я буду", ruNeg: "я не буду" },
    { person: "Ед. ч. · 2-е лицо", gender: "любой род", gClass: "", pronoun: "εσύ", pTr: "эси́", verb: "θα είσαι", vTr: "та и́сэ", neg: "δεν θα είσαι", nTr: "дэн та и́сэ", ru: "ты будешь", ruNeg: "ты не будешь" },
    { person: "Ед. ч. · 3-е лицо", gender: "муж. род", gClass: "g-m", pronoun: "αυτός", pTr: "афто́с", verb: "θα είναι", vTr: "та и́нэ", neg: "δεν θα είναι", nTr: "дэн та и́нэ", ru: "он будет", ruNeg: "он не будет" },
    { person: "Ед. ч. · 3-е лицо", gender: "жен. род", gClass: "g-f", pronoun: "αυτή", pTr: "афти́", verb: "θα είναι", vTr: "та и́нэ", neg: "δεν θα είναι", nTr: "дэн та и́нэ", ru: "она будет", ruNeg: "она не будет" },
    { person: "Ед. ч. · 3-е лицо", gender: "ср. род", gClass: "g-n", pronoun: "αυτό", pTr: "афто́", verb: "θα είναι", vTr: "та и́нэ", neg: "δεν θα είναι", nTr: "дэн та и́нэ", ru: "оно будет", ruNeg: "оно не будет" },
    { person: "Мн. ч. · 1-е лицо", gender: "любой род", gClass: "", pronoun: "εμείς", pTr: "эми́с", verb: "θα είμαστε", vTr: "та и́мастэ", neg: "δεν θα είμαστε", nTr: "дэн та и́мастэ", ru: "мы будем", ruNeg: "мы не будем" },
    { person: "Мн. ч. · 2-е лицо", gender: "любой род", gClass: "", pronoun: "εσείς", pTr: "эси́с", verb: "θα είστε", vTr: "та и́стэ", neg: "δεν θα είστε", nTr: "дэн та и́стэ", ru: "вы будете", ruNeg: "вы не будете" },
    { person: "Мн. ч. · 3-е лицо", gender: "муж. / смеш.", gClass: "g-m", pronoun: "αυτοί", pTr: "афти́", verb: "θα είναι", vTr: "та и́нэ", neg: "δεν θα είναι", nTr: "дэн та и́нэ", ru: "они будут (муж./смеш.)", ruNeg: "они не будут (муж./смеш.)" },
    { person: "Мн. ч. · 3-е лицо", gender: "жен. род", gClass: "g-f", pronoun: "αυτές", pTr: "афтэ́с", verb: "θα είναι", vTr: "та и́нэ", neg: "δεν θα είναι", nTr: "дэн та и́нэ", ru: "они будут (жен.)", ruNeg: "они не будут (жен.)" },
    { person: "Мн. ч. · 3-е лицо", gender: "ср. род", gClass: "g-n", pronoun: "αυτά", pTr: "афта́", verb: "θα είναι", vTr: "та и́нэ", neg: "δεν θα είναι", nTr: "дэн та и́нэ", ru: "они будут (ср. род)", ruNeg: "они не будут (ср. род)" }
  ]
};

const ADJ_DATA = {
  etimos: {
    singular: [
      { tag: "1-е л. м/ж", gClass: "", el: "εγώ είμαι έτοιμος / έτοιμη", tr: "эго́ и́мэ э́тимос / э́тими", ru: "я готов / готова" },
      { tag: "2-е л. м/ж", gClass: "", el: "εσύ είσαι έτοιμος / έτοιμη", tr: "эси́ и́сэ э́тимос / э́тими", ru: "ты готов / готова" },
      { tag: "муж. род", gClass: "g-m", el: "αυτός είναι έτοιμος", tr: "афто́с и́нэ э́тимос", ru: "он готов" },
      { tag: "жен. род", gClass: "g-f", el: "αυτή είναι έτοιμη", tr: "афти́ и́нэ э́тими", ru: "она готова" },
      { tag: "ср. род", gClass: "g-n", el: "αυτό είναι έτοιμο", tr: "афто́ и́нэ э́тимо", ru: "оно / это готово" }
    ],
    plural: [
      { tag: "1-е л.", gClass: "", el: "εμείς είμαστε έτοιμοι / έτοιμες", tr: "эми́с и́мастэ э́тими / э́тимэс", ru: "мы готовы (муж., смеш. / жен.)" },
      { tag: "2-е л.", gClass: "", el: "εσείς είστε έτοιμοι / έτοιμες", tr: "эси́с и́стэ э́тими / э́тимэс", ru: "вы готовы (муж., смеш. / жен.)" },
      { tag: "муж. / смеш.", gClass: "g-m", el: "αυτοί είναι έτοιμοι", tr: "афти́ и́нэ э́тими", ru: "они готовы (муж. / смеш.)" },
      { tag: "жен. род", gClass: "g-f", el: "αυτές είναι έτοιμες", tr: "афтэ́с и́нэ э́тимэс", ru: "они готовы (только жен.)" },
      { tag: "ср. род", gClass: "g-n", el: "αυτά είναι έτοιμα", tr: "афта́ и́нэ э́тима", ru: "они готовы (ср. род)" }
    ]
  },
  kalos: {
    singular: [
      { tag: "1-е л. м/ж", gClass: "", el: "εγώ είμαι καλός / καλή", tr: "эго́ и́мэ кало́с / кали́", ru: "я хороший / хорошая" },
      { tag: "2-е л. м/ж", gClass: "", el: "εσύ είσαι καλός / καλή", tr: "эси́ и́сэ кало́с / кали́", ru: "ты хороший / хорошая" },
      { tag: "муж. род", gClass: "g-m", el: "αυτός είναι καλός", tr: "афто́с и́нэ кало́с", ru: "он хороший" },
      { tag: "жен. род", gClass: "g-f", el: "αυτή είναι καλή", tr: "афти́ и́нэ кали́", ru: "она хорошая" },
      { tag: "ср. род", gClass: "g-n", el: "αυτό είναι καλό", tr: "афто́ и́нэ кало́", ru: "оно хорошее" }
    ],
    plural: [
      { tag: "1-е л.", gClass: "", el: "εμείς είμαστε καλοί / καλές", tr: "эми́с и́мастэ кали́ / калэ́с", ru: "мы хорошие (муж., смеш. / жен.)" },
      { tag: "2-е л.", gClass: "", el: "εσείς είστε καλοί / καλές", tr: "эси́с и́стэ кали́ / калэ́с", ru: "вы хорошие (муж., смеш. / жен.)" },
      { tag: "муж. / смеш.", gClass: "g-m", el: "αυτοί είναι καλοί", tr: "афти́ и́нэ кали́", ru: "они хорошие (муж. / смеш.)" },
      { tag: "жен. род", gClass: "g-f", el: "αυτές είναι καλές", tr: "афтэ́с и́нэ калэ́с", ru: "они хорошие (только жен.)" },
      { tag: "ср. род", gClass: "g-n", el: "αυτά είναι καλά", tr: "афта́ и́нэ кала́", ru: "они хорошие (ср. род)" }
    ]
  },
  ellinas: {
    singular: [
      { tag: "1-е л. м/ж", gClass: "", el: "εγώ είμαι Έλληνας / Ελληνίδα", tr: "эго́ и́мэ э́линас / элини́да", ru: "я грек / гречанка" },
      { tag: "2-е л. м/ж", gClass: "", el: "εσύ είσαι Έλληνας / Ελληνίδα", tr: "эси́ и́сэ э́линас / элини́да", ru: "ты грек / гречанка" },
      { tag: "муж. род", gClass: "g-m", el: "αυτός είναι Έλληνας", tr: "афто́с и́нэ э́линас", ru: "он грек" },
      { tag: "жен. род", gClass: "g-f", el: "αυτή είναι Ελληνίδα", tr: "афти́ и́нэ элини́да", ru: "она гречанка" },
      { tag: "ср. род", gClass: "g-n", el: "αυτό είναι ελληνικό", tr: "афто́ и́нэ элинико́", ru: "это греческое (прилаг.)" }
    ],
    plural: [
      { tag: "1-е л.", gClass: "", el: "εμείς είμαστε Έλληνες / Ελληνίδες", tr: "эми́с и́мастэ э́линэс / элини́дэс", ru: "мы греки / гречанки" },
      { tag: "2-е л.", gClass: "", el: "εσείς είστε Έλληνες / Ελληνίδες", tr: "эси́с и́стэ э́линэс / элини́дэс", ru: "вы греки / гречанки" },
      { tag: "муж. / смеш.", gClass: "g-m", el: "αυτοί είναι Έλληνες", tr: "афти́ и́нэ э́линэс", ru: "они греки (муж. / смеш.)" },
      { tag: "жен. род", gClass: "g-f", el: "αυτές είναι Ελληνίδες", tr: "афтэ́с и́нэ элини́дэс", ru: "они гречанки (только жен.)" },
      { tag: "ср. род", gClass: "g-n", el: "αυτά είναι ελληνικά", tr: "афта́ и́нэ элиника́", ru: "это греческие (предметы, ср.р.)" }
    ]
  }
};

const QUIZ = [
  {
    prompt: "Как сказать «Она готова» (жен. род, ед. ч.)?",
    options: ["αυτή είναι έτοιμη", "αυτή είναι έτοιμος", "αυτές είναι έτοιμες", "αυτό είναι έτοιμο"],
    answer: 0,
    explain: "αυτή (она) + είναι + έτοιμη (жен. род, ед. ч.)."
  },
  {
    prompt: "Как сказать «Они хорошие» (о группе женщин)?",
    options: ["αυτοί είναι καλοί", "αυτές είναι καλές", "αυτά είναι καλά", "εσείς είστε καλές"],
    answer: 1,
    explain: "Только женщины во мн. ч. — это «αυτές» + окончание прилагательного «-ες» (καλές)."
  },
  {
    prompt: "Выберите правильный перевод: «Мы есть (мы являемся)»",
    options: ["εσείς είστε", "εμείς είμαστε", "εμείς είναι", "αυτοί είμαστε"],
    answer: 1,
    explain: "1-е лицо множественного числа: εμείς είμαστε."
  },
  {
    prompt: "Как сказать «Это (оно) было хорошим» (ср. род, ед. ч., прошедшее время)?",
    options: ["αυτό ήταν καλό", "αυτός ήταν καλός", "αυτά ήταν καλά", "αυτό είναι καλό"],
    answer: 0,
    explain: "αυτό (ср. род, ед. ч.) + ήταν (было) + καλό (ср. род, ед. ч.)."
  },
  {
    prompt: "Как сказать «Они готовы» (ср. род, мн. ч., например, про блюда или письма)?",
    options: ["αυτοί είναι έτοιμοι", "αυτές είναι έτοιμες", "αυτά είναι έτοιμα", "αυτό είναι έτοιμο"],
    answer: 2,
    explain: "Средний род мн. ч.: местоимение αυτά + окончание -α (έτοιμα)."
  },
  {
    prompt: "Как сказать «Вы будете»?",
    options: ["εσείς θα είστε", "εμείς θα είμαστε", "εσύ θα είσαι", "αυτοί θα είναι"],
    answer: 0,
    explain: "2-е лицо мн. ч. в будущем времени: εσείς θα είστε."
  },
  {
    prompt: "Как сказать «Я не был(а)»?",
    options: ["δεν είμαι", "δεν ήμουν", "δεν θα είμαι", "δεν ήσουν"],
    answer: 1,
    explain: "Прошедшее время 1-го лица с отрицанием: δεν ήμουν."
  }
];

let currentTense = "present";
let currentAdj = "etimos";
let isNeg = false;
let quizIndex = 0;
let score = 0;
let answeredCount = 0;
let quizLocked = false;

let audioManifest = {};
let activeAudio = null;

fetch('./audio/manifest.json')
  .then(r => (r.ok ? r.json() : {}))
  .then(m => { audioManifest = m || {}; })
  .catch(() => {});

function speakGreek(text) {
  const cleanText = text.split("(")[0].split("/")[0].trim();
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  if (audioManifest[cleanText]) {
    activeAudio = new Audio("./" + audioManifest[cleanText]);
    activeAudio.play().catch(() => {});
    return;
  }

  if (!("speechSynthesis" in window)) return;
  const elVoice = window.speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith("el"));
  if (elVoice) {
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.voice = elVoice;
    utter.lang = "el-GR";
    utter.rate = 0.88;
    window.speechSynthesis.speak(utter);
  }
}

function renderConjTable() {
  const tbody = document.getElementById("conjBody");
  const rows = CONJ_DATA[currentTense];
  tbody.innerHTML = rows.map(row => {
    const verbStr = isNeg ? row.neg : row.verb;
    const verbTr = isNeg ? row.nTr : row.vTr;
    const ruStr = isNeg ? row.ruNeg : row.ru;
    const fullPhrase = `${row.pronoun} ${verbStr}`;
    const genderBadge = row.gClass
      ? `<span class="gender-pill ${row.gClass}">${row.gender}</span>`
      : `<span style="color:var(--muted); font-size:0.88rem;">${row.gender}</span>`;

    return `
      <tr>
        <td>${row.person}</td>
        <td>${genderBadge}</td>
        <td>
          <span class="greek">${row.pronoun} <span class="verb">${verbStr}</span></span>
          <span class="translit">[${row.pTr} ${verbTr}]</span>
        </td>
        <td>${ruStr}</td>
        <td>
          <button class="speak-btn" onclick="speakGreek('${fullPhrase.replace(/'/g, "\\'")}')">🔊 Слушать</button>
        </td>
      </tr>
    `;
  }).join("");
}

function renderGenderGrid() {
  const grid = document.getElementById("genderGrid");
  const data = ADJ_DATA[currentAdj];

  const makeCard = (title, badge, items) => `
    <div class="gender-card">
      <h3><span>${title}</span><span style="font-size:0.82rem; color:var(--muted); font-weight:500;">${badge}</span></h3>
      ${items.map(item => `
        <div class="row-item">
          <div>
            <div style="margin-bottom:0.15rem;">
              ${item.gClass ? `<span class="gender-pill ${item.gClass}">${item.tag}</span>` : `<span style="font-size:0.8rem; color:var(--muted); font-weight:600;">${item.tag}</span>`}
            </div>
            <div class="greek" style="font-size:1.03rem;">${item.el}</div>
            <span class="translit">[${item.tr}]</span>
            <div style="font-size:0.88rem; color:var(--muted); margin-top:0.15rem;">${item.ru}</div>
          </div>
          <button class="speak-btn" onclick="speakGreek('${item.el.replace(/'/g, "\\'")}')">🔊</button>
        </div>
      `).join("")}
    </div>
  `;

  grid.innerHTML =
    makeCard("Единственное число", "Ενικός", data.singular) +
    makeCard("Множественное число", "Πληθυντικός", data.plural);
}

function renderQuiz() {
  quizLocked = false;
  const q = QUIZ[quizIndex];
  document.getElementById("quizPrompt").textContent = `Вопрос ${quizIndex + 1} из ${QUIZ.length}: ${q.prompt}`;
  document.getElementById("quizFeedback").textContent = "Выберите правильный вариант.";
  document.getElementById("quizFeedback").style.color = "var(--muted)";

  const optsEl = document.getElementById("quizOptions");
  optsEl.innerHTML = q.options.map((opt, idx) => `
    <button class="opt-btn" onclick="answerQuiz(${idx}, this)">${opt}</button>
  `).join("");
  document.getElementById("quizScore").textContent = `Счёт: ${score} / ${answeredCount}`;
}

window.answerQuiz = function(idx, btn) {
  if (quizLocked) return;
  quizLocked = true;
  answeredCount++;
  const q = QUIZ[quizIndex];
  const buttons = document.querySelectorAll("#quizOptions .opt-btn");
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) b.classList.add("correct");
  });

  const fb = document.getElementById("quizFeedback");
  if (idx === q.answer) {
    score++;
    fb.textContent = "Верно! " + q.explain;
    fb.style.color = "var(--ok)";
    speakGreek(q.options[q.answer]);
  } else {
    btn.classList.add("wrong");
    fb.textContent = "Не совсем. " + q.explain;
    fb.style.color = "var(--err)";
  }
  document.getElementById("quizScore").textContent = `Счёт: ${score} / ${answeredCount}`;
};

document.getElementById("tenseTabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;
  document.querySelectorAll("#tenseTabs .tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentTense = btn.dataset.tense;
  renderConjTable();
});

document.getElementById("adjTabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;
  document.querySelectorAll("#adjTabs .tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentAdj = btn.dataset.adj;
  renderGenderGrid();
});

document.getElementById("negToggle").addEventListener("change", (e) => {
  isNeg = e.target.checked;
  renderConjTable();
});

document.getElementById("translitToggle").addEventListener("change", (e) => {
  document.body.classList.toggle("hidden-translit", !e.target.checked);
});

document.getElementById("nextQuizBtn").addEventListener("click", () => {
  quizIndex = (quizIndex + 1) % QUIZ.length;
  if (quizIndex === 0) {
    score = 0;
    answeredCount = 0;
  }
  renderQuiz();
});

renderConjTable();
renderGenderGrid();
renderQuiz();
