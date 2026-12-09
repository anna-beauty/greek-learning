// Генерирует недостающие MP3 для vocab.json голосом el-GR-AthinaNeural
// и дописывает их в audio/manifest.json.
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

const fileFor = (text) =>
  `audio/${crypto.createHash('sha1').update(text, 'utf8').digest('hex').slice(0, 12)}.mp3`;

async function synth(text) {
  const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
  const tts = new MsEdgeTTS();
  await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(text);
  const chunks = [];
  try {
    await new Promise((resolve, reject) => {
      audioStream.on('data', (c) => chunks.push(c));
      audioStream.on('end', resolve);
      audioStream.on('close', resolve);
      audioStream.on('error', reject);
    });
  } finally {
    tts.close();
  }
  const buf = Buffer.concat(chunks);
  if (buf.length < 2000) throw new Error(`слишком короткое аудио (${buf.length} байт)`);
  return buf;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Сервис Edge нестабилен: часто рвёт соединение без аудио, особенно при частых
// запросах. Помогают паузы между попытками.
async function synthWithRetry(text, tries = 6) {
  for (let i = 1; ; i++) {
    try {
      return await synth(text);
    } catch (e) {
      if (i >= tries) throw e;
      console.warn(`Повтор ${i} для «${text}»: ${e.message}`);
      await sleep(10000 * i);
    }
  }
}

async function main() {
  const vocab = JSON.parse(fs.readFileSync(path.join(ROOT, 'vocab.json'), 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));

  const wanted = [...new Set(vocab.items.flatMap(speakKeys))];
  const missing = wanted.filter((k) => !manifest[k] || !fs.existsSync(path.join(ROOT, manifest[k])));

  if (!missing.length) return console.log('Все слова из vocab.json уже озвучены.');
  console.log(`Не хватает ${missing.length}:`, missing);
  if (process.argv.includes('--check')) return process.exit(1);

  for (const text of missing) {
    const rel = fileFor(text);
    fs.writeFileSync(path.join(ROOT, rel), await synthWithRetry(text));
    manifest[text] = rel;
    fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
    console.log(`${rel}  ${text}`);
    await sleep(3000);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
