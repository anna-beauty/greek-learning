// Генерирует недостающие MP3 голосом el-GR-AthinaNeural и дописывает их в
// audio/manifest.json. Источники фраз: vocab.json (правила ключей как в vocab.html)
// и все data/*.json — там озвучивается каждая строка в поле "el" на любой глубине.
// Запуск из корня репозитория: npm install && npm run audio
// Флаг --check: только показать, каких файлов не хватает, ничего не генерируя.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const AUDIO_DIR = path.join(ROOT, 'audio');
const MANIFEST = path.join(AUDIO_DIR, 'manifest.json');
const VOICE = 'el-GR-AthinaNeural';

// Те же правила, что в vocab.html: формы с артиклем по отдельности (клик по роду)
// и все роды вместе через ". " (getSpeakText); для greek " / " -> ", ".
function speakKeys(item) {
  if (item.genders) {
    const forms = ['m', 'f', 'n']
      .filter((g) => item.genders[g])
      .map((g) => `${item.genders[g].article} ${item.genders[g].word}`.trim());
    return [...forms, forms.join('. ')];
  }
  return [(item.greek || '').replace(/\s*\/\s*/g, ', ').trim()].filter(Boolean);
}

// Все строки из полей "el" в data/*.json (данные уроков 3+).
function dataKeys() {
  const dir = path.join(ROOT, 'data');
  if (!fs.existsSync(dir)) return [];
  const out = [];
  const walk = (v) => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (v && typeof v === 'object') {
      for (const [k, x] of Object.entries(v)) {
        if (k === 'el' && typeof x === 'string') out.push(x.trim());
        else walk(x);
      }
    }
  };
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.json'))) {
    walk(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
  }
  return out.filter(Boolean);
}

const fileFor = (text) =>
  `audio/${crypto.createHash('sha1').update(text, 'utf8').digest('hex').slice(0, 12)}.mp3`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Одно соединение на весь прогон: новое подключение на каждую фразу сервис часто
// обрывает. После сбоя соединение пересоздаётся.
let tts = null;
async function connection() {
  if (!tts) {
    const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
    tts = new MsEdgeTTS();
    await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  }
  return tts;
}
function dropConnection() {
  if (tts) {
    try { tts.close(); } catch {}
    tts = null;
  }
}

async function synth(text) {
  const { audioStream } = (await connection()).toStream(text);
  const chunks = [];
  await new Promise((resolve, reject) => {
    audioStream.on('data', (c) => chunks.push(c));
    audioStream.on('end', resolve); // только нормальное завершение (turn.end), не просто close
    audioStream.on('error', reject);
  });
  const buf = Buffer.concat(chunks);
  if (buf.length < 2000) throw new Error(`слишком короткое аудио (${buf.length} байт)`);
  return buf;
}

// Сервис Edge нестабилен: часто рвёт соединение без аудио («no turn.end received»).
// Сбой приходит быстро, поэтому повторяем с короткими паузами и новым соединением.
async function synthWithRetry(text, tries = 10) {
  for (let i = 1; ; i++) {
    try {
      return await synth(text);
    } catch (e) {
      dropConnection();
      if (i >= tries) throw e;
      console.warn(`Повтор ${i} для «${text}»: ${e.message}`);
      await sleep(Math.min(2000 * i, 15000));
    }
  }
}

async function main() {
  const vocab = JSON.parse(fs.readFileSync(path.join(ROOT, 'vocab.json'), 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));

  const wanted = [...new Set([...vocab.items.flatMap(speakKeys), ...dataKeys()])];
  const missing = wanted.filter((k) => !manifest[k] || !fs.existsSync(path.join(ROOT, manifest[k])));

  if (!missing.length) return console.log('Все фразы из vocab.json и data/ уже озвучены.');
  console.log(`Не хватает ${missing.length}:`, missing);
  if (process.argv.includes('--check')) return process.exit(1);

  const failed = [];
  for (const text of missing) {
    let buf;
    try {
      buf = await synthWithRetry(text);
    } catch (e) {
      // Не валим весь прогон из-за одной фразы: пропускаем, её подберёт следующий запуск.
      console.warn(`Пропущено «${text}»: ${e.message}`);
      failed.push(text);
      await sleep(30000);
      continue;
    }
    const rel = fileFor(text);
    fs.writeFileSync(path.join(ROOT, rel), buf);
    manifest[text] = rel;
    fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
    console.log(`${rel}  ${text}`);
    await sleep(500);
  }
  dropConnection();
  if (failed.length) {
    console.error(`Не удалось озвучить ${failed.length}; перезапусти npm run audio:`, failed);
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
