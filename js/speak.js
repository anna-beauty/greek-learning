// Общая озвучка для уроков: готовые MP3 из audio/manifest.json (ключ — точный
// греческий текст), иначе синтез браузера с греческим голосом, если он есть.
// Любой элемент с атрибутом data-speak="..." озвучивается по клику.
(function () {
  let manifest = {};
  let active = null;

  window.audioReady = fetch('./audio/manifest.json')
    .then((r) => (r.ok ? r.json() : {}))
    .then((m) => { manifest = m || {}; })
    .catch(() => {});

  window.speakGreek = function (text) {
    const key = String(text || '').trim();
    if (!key) return;
    if (active) {
      active.pause();
      active.currentTime = 0;
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    if (manifest[key]) {
      active = new Audio('./' + manifest[key]);
      active.play().catch(() => {});
      return;
    }
    if (!('speechSynthesis' in window)) return;
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith('el'));
    if (!voice) return;
    const u = new SpeechSynthesisUtterance(key);
    u.voice = voice;
    u.lang = 'el-GR';
    u.rate = 0.88;
    window.speechSynthesis.speak(u);
  };

  window.hasGreekAudio = (text) => Boolean(manifest[String(text || '').trim()]);

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-speak]');
    if (el) speakGreek(el.dataset.speak);
  });
})();
