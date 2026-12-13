// Builds index.html, word timings and captions for a Dato Cuántico episode.
// Usage: node .tools/build-episode.js <episode-dir> [variant]
// Reads <episode-dir>/build.json:
// {
//   "scenes": [["id", start, dur], ...],          // last one should be s7-outro
//   "fixes": {"wrong": "right", "sangul.": "sangre azul."},  // caption text fixes; a space splits the word's time
//   "sfx": [["pop", t], ["impact", t], ["whoosh", t], ...]   // picture times; scene cuts and outro are added automatically
//   "variants": {"b": {...overrides: scenes, voice, sfx, wordsShift...}}
// }
const fs = require('fs'), path = require('path');
const dir = path.resolve(process.argv[2]);
const variant = process.argv[3];
let cfg = JSON.parse(fs.readFileSync(path.join(dir, 'build.json'), 'utf8'));
const meta = JSON.parse(fs.readFileSync(path.join(dir, 'audio_meta.json'), 'utf8'));
const narr = meta.voices.find(v => (v.id || 'narracion') === 'narracion') || meta.voices[0];
// Variant "hook swap": replace the first scene and the voice before `cut` with another voice line, shift the rest.
if (variant) {
  const v = cfg.variants[variant];
  const hook = meta.voices.find(x => x.id === v.hookVoice);
  const sh = v.shift, cut = v.cut;
  cfg = { ...cfg,
    scenes: [v.firstScene].concat(cfg.scenes.slice(1).map(([id, st, d]) => [id, +(st + sh).toFixed(2), d])),
    sfx: (v.sfx || []).concat(cfg.sfx.filter(([, t]) => t >= cut).map(([k, t, n]) => [k, +(t + sh).toFixed(2), n])),
    wordsPrefix: hook.words.map(w => ({ text: w.text, start: w.start, end: w.end })), wordsCut: cut, wordsShift: sh,
    voiceClips: [{ id: 'voz-gancho', src: `assets/voice/${v.hookVoice}.wav`, start: 0, dur: hook.duration_s },
                 { id: 'voz', src: 'assets/voice/narracion.wav', start: +(cut + sh).toFixed(2), dur: +(narr.duration_s - cut).toFixed(2), ms: cut }] };
}

// ---- words (with fixes) ----
let words = [];
for (const w of narr.words) {
  const rep = cfg.fixes && cfg.fixes[w.text] !== undefined ? cfg.fixes[w.text] : w.text;
  const parts = rep.split(' ').filter(Boolean);
  const step = (w.end - w.start) / parts.length;
  parts.forEach((p, i) => words.push({ text: p, start: +(w.start + i * step).toFixed(3), end: +(w.start + (i + 1) * step).toFixed(3) }));
}
if (cfg.wordsPrefix) words = cfg.wordsPrefix.concat(words.filter(w => w.start >= cfg.wordsCut).map(w => ({ ...w, start: +(w.start + cfg.wordsShift).toFixed(3), end: +(w.end + cfg.wordsShift).toFixed(3) })));
fs.writeFileSync(path.join(dir, 'assets/voice/narracion.words.json'), JSON.stringify(words, null, 1));
const capEnd = +(words[words.length - 1].end + 0.25).toFixed(2);

// ---- captions ----
const gen = path.join(__dirname, 'gen-captions.js');
require('child_process').execFileSync('node', [gen, path.join(dir, 'assets/voice/narracion.words.json'), path.join(dir, 'compositions/captions.html')], { stdio: 'inherit' });

// ---- sfx ----
const S = {
  pop: { f: 'pop', off: -0.087, d: 0.7, v: 0.55 },
  pop2: { f: 'pop', off: -0.087, d: 0.7, v: 0.4 },
  whoosh: { f: 'whoosh', off: -0.13, d: 0.57, v: 0.42 },
  swish: { f: 'whoosh-short', off: -0.13, d: 0.57, v: 0.4 },
  impact: { f: 'impact-bass-1', off: -0.04, d: 1.5, v: 0.6 },
  cine: { f: 'whoosh-cinematic', off: -0.667, d: 1.4, v: 0.4, ms: 1.8 },
  sparkle: { f: 'sparkle', off: 0.006, d: 1.7, v: 0.5 },
  riser: { f: 'riser', off: -2.02, d: 2.05, v: 0.4, ms: 1.45 },
};
const scenes = cfg.scenes;
const total = +(scenes[scenes.length - 1][1] + scenes[scenes.length - 1][2]).toFixed(2);
const cues = [];
scenes.forEach(([id, st], i) => {
  if (i === 0) return;
  if (id === 's7-outro') { cues.push(['cine', st, 'cut-outro']); cues.push(['sparkle', st + 0.75, 'sparkle']); }
  else cues.push([i % 2 ? 'whoosh' : 'swish', st, 'cut-' + id]);
});
(cfg.sfx || []).forEach(([k, t, name], i) => cues.push([k, t, name || k + '-' + i]));
const lanes = { 10: [], 11: [], 12: [] };
const clips = cues.map(([k, t, name]) => {
  const s = S[k]; const start = Math.max(0, +(t + s.off).toFixed(2)); const end = start + s.d;
  let lane = [10, 11, 12].find(l => lanes[l].every(([a, b]) => end <= a || start >= b)) || 12;
  lanes[lane].push([start, end]);
  return `      <audio id="sfx-${name}" class="clip" src="assets/sfx/${s.f}.mp3" data-start="${start}" data-duration="${s.d}"${s.ms ? ` data-media-start="${s.ms}"` : ''} data-track-index="${lane}" data-volume="${s.v}"></audio>`;
}).sort((a, b) => +a.match(/data-start="([\d.]+)"/)[1] - +b.match(/data-start="([\d.]+)"/)[1]);

// ---- voice ----
const voices = cfg.voiceClips || [{ id: 'voz', src: 'assets/voice/narracion.wav', start: 0, dur: narr.duration_s }];
const voiceHtml = voices.map(v => `      <audio id="${v.id}" class="clip" src="${v.src}" data-start="${v.start}" data-duration="${v.dur}"${v.ms ? ` data-media-start="${v.ms}"` : ''} data-track-index="8" data-volume="1"></audio>`).join('\n');

const sceneHtml = scenes.map(([id, st, d]) => `      <div id="${id}" class="clip" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${st}" data-duration="${d}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`).join('\n');

const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      :root { --noche: #0B1026; --cian: #00E5FF; --amarillo: #FFD23F; --blanco: #F4F1EA; --font-display: "Montserrat", sans-serif; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: var(--noche); }
      #root { width: 100%; height: 100%; position: relative; font-family: var(--font-display); }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="1080" data-height="1920">
      <!-- scenes: one lane, back to back -->
${sceneHtml}

      <!-- captions -->
      <div id="captions" class="clip" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="${capEnd}" data-track-index="2" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index: 20"></div>

      <!-- voice (Gemini TTS, Alnilam) and music -->
${voiceHtml}
      <audio id="musica" class="clip" src="assets/bgm/music.mp3" data-start="0" data-duration="${total}" data-media-start="0" data-track-index="9" data-volume="0.32" data-fade-in="0.3" data-fade-out="1.2"></audio>

      <!-- sound effects: each peak lands one frame after its picture -->
${clips.join('\n')}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log(`index.html: ${scenes.length} scenes, ${total}s, captions ${capEnd}s, ${clips.length} sfx`);
