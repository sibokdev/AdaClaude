// Writes compositions/s6-pregunta.html (closing question) for an episode.
// Usage: node .tools/make-s6.js <episode-dir>   (reads "s6" from build.json)
// s6: { bg, ink, l1, l2, chips: [{text, bg, color, t}], bubble (local s), planet: [colorTop, colorBottom] }
const fs = require('fs'), path = require('path');
const dir = path.resolve(process.argv[2]);
const o = JSON.parse(fs.readFileSync(path.join(dir, 'build.json'), 'utf8')).s6;
const ink = o.ink || '#0B1026';
const chips = o.chips || [];
const chipW = chips.length > 2 ? 230 : 340;
const chipHtml = chips.map((c, i) => `    <div id="s6-c${i}" class="s6-chip" style="left:${chips.length > 2 ? 130 + i * 250 : 140 + i * 390}px;background:${c.bg};color:${c.color}">${c.text}</div>`).join('\n');
const chipTl = chips.map((c, i) => `      tl.fromTo("#s6-c${i}", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.8)" }, ${c.t});`).join('\n');
const [p1, p2] = o.planet || ['#2B4BA8', '#0B1026'];
const html = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: ${o.bg || '#00E5FF'}; font-family: "Montserrat", sans-serif; }
    #s6-planet { position: absolute; left: 640px; top: 1350px; width: 900px; height: 900px; border-radius: 50%; background: linear-gradient(180deg, ${p1} 0%, ${p1} 50%, ${p2} 50%, ${p2} 100%); }
    .s6-line { position: absolute; left: 120px; right: 192px; text-align: center; font-weight: 900; line-height: 1; letter-spacing: -0.02em; color: ${ink}; }
    #s6-l1 { top: 310px; font-size: ${o.l1size || 88}px; }
    #s6-l2 { top: ${o.l2top || 425}px; font-size: ${o.l2size || 96}px; }
    #s6-l2 b { background: ${ink}; color: #FFD23F; padding: 0 18px; border-radius: 14px; font-weight: 900; }
    .s6-chip { position: absolute; top: 600px; width: ${chipW}px; height: 150px; border-radius: 28px; font-weight: 900; font-size: ${chips.length > 2 ? 32 : 50}px; display: flex; align-items: center; justify-content: center; text-align: center; line-height: 1.05; }
    #s6-bubble { position: absolute; left: 210px; top: ${chips.length ? 820 : 640}px; width: 480px; height: 200px; }
  </style>
  <div id="root" data-composition-id="s6-pregunta" data-width="1080" data-height="1920">
    <div id="s6-planet"></div>
    <div id="s6-l1" class="s6-line">${o.l1}</div>
    <div id="s6-l2" class="s6-line"><b>${o.l2}</b></div>
${chipHtml}
    <svg id="s6-bubble" viewBox="0 0 480 200">
      <path d="M40 10 H440 Q470 10 470 40 V130 Q470 160 440 160 H170 L110 195 L120 160 H40 Q10 160 10 130 V40 Q10 10 40 10 Z" fill="#0B1026"/>
      <text x="240" y="112" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="72" fill="#FFD23F">¿Y TÚ?</text>
    </svg>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      tl.fromTo("#s6-planet", { x: 200, y: 200, rotation: -30 }, { x: 0, y: 0, rotation: 0, duration: 0.7, ease: "power3.out" }, 0);
      tl.fromTo("#s6-l1", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.6)" }, 0.1);
      tl.fromTo("#s6-l2", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, ${o.l2t || 0.5});
${chipTl}
      // "Te leo en los comentarios"
      tl.fromTo("#s6-bubble", { scale: 0, transformOrigin: "25% 100%" }, { scale: 1, duration: 0.35, ease: "back.out(1.6)" }, ${o.bubble});
      window.__timelines["s6-pregunta"] = tl;
    })();
  </script>
</template>
`;
fs.writeFileSync(path.join(dir, 'compositions/s6-pregunta.html'), html);
console.log('s6-pregunta.html written');
