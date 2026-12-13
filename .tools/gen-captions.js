const fs = require('fs');
const [,, wordsPath, outPath] = process.argv;
const W = JSON.parse(fs.readFileSync(wordsPath, 'utf8')).map(w => ({ text: w.text, start: +w.start.toFixed(3), end: +w.end.toFixed(3) }));
const groups = []; let cur = [];
W.forEach((w, i) => {
  cur.push(i);
  const next = W[i + 1];
  const punct = /[.,?:!]$/.test(w.text);
  const gap = next ? next.start - w.end : 1;
  if (punct || gap >= 0.15 || cur.length >= 3 || !next) { groups.push([cur[0], cur[cur.length - 1]]); cur = []; }
});
const html = `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    .cap-group { position: absolute; left: 120px; width: 660px; bottom: 680px; display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-end; gap: 6px 4px; opacity: 0; visibility: hidden; overflow: visible; }
    .cap-word { position: relative; isolation: isolate; display: inline-block; font-family: "Montserrat", sans-serif; font-weight: 800; text-transform: uppercase; line-height: 1; letter-spacing: .01em; padding: 6px 12px 8px; color: #F4F1EA; -webkit-text-stroke: 12px #0B1026; paint-order: stroke fill; }
    .cap-bg { position: absolute; inset: 0; background: #FFD23F; border-radius: 10px; opacity: 0; transform: scaleX(0); transform-origin: 0% 50%; z-index: -1; }
    .cap-txt { position: relative; z-index: 1; }
  </style>
  <div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
    <div id="cap-container"></div>
  </div>
  <script>
    (function () {
      // word timings from the HeyGen voiceover (assets/voice/narracion.words.json)
      const WORDS = ${JSON.stringify(W)};
      const RAW_GROUPS = ${JSON.stringify(groups)};
      const canvas = document.createElement("canvas"); const ctx = canvas.getContext("2d");
      function fit(text) { let s = 68; while (s > 44) { ctx.font = "800 " + s + "px Montserrat"; if (ctx.measureText(text).width + 60 <= 640) return s; s -= 2; } return 44; }
      const container = document.getElementById("cap-container");
      const tl = gsap.timeline({ paused: true });
      RAW_GROUPS.forEach(([a, b], gi) => {
        const nextStart = gi + 1 < RAW_GROUPS.length ? WORDS[RAW_GROUPS[gi + 1][0]].start : Infinity;
        const gStart = Math.max(0.1, WORDS[a].start - 0.05);
        const gEnd = Math.min(WORDS[b].end + 0.4, nextStart - 0.06);
        const words = WORDS.slice(a, b + 1);
        const size = fit(words.map(w => w.text.toUpperCase()).join(" "));
        const grp = document.createElement("div"); grp.className = "cap-group"; grp.id = "cap-g" + gi;
        words.forEach((w, k) => {
          const wi = a + k;
          const el = document.createElement("span"); el.className = "cap-word"; el.id = "cap-w" + wi; el.style.fontSize = size + "px";
          const bg = document.createElement("span"); bg.className = "cap-bg"; bg.id = "cap-b" + wi;
          const tx = document.createElement("span"); tx.className = "cap-txt"; tx.textContent = w.text.toUpperCase();
          el.appendChild(bg); el.appendChild(tx); grp.appendChild(el);
        });
        container.appendChild(grp);
        tl.set(grp, { visibility: "visible" }, gStart);
        tl.fromTo(grp, { opacity: 0, scale: 0.92, transformOrigin: "50% 100%" }, { opacity: 1, scale: 1, duration: 0.12, ease: "power2.out" }, gStart);
        words.forEach((w, k) => {
          const wi = a + k;
          const bg = document.getElementById("cap-b" + wi), el = document.getElementById("cap-w" + wi);
          tl.to(bg, { opacity: 1, scaleX: 1, duration: Math.min(0.12, w.end - w.start), ease: "power2.out" }, w.start);
          tl.to(el, { color: "#0B1026", webkitTextStrokeColor: "#FFD23F", duration: 0.06 }, w.start);
          tl.to(bg, { opacity: 0, duration: 0.08, ease: "power2.in" }, Math.max(w.start + 0.13, Math.min(w.end, gEnd - 0.1)));
          tl.to(el, { color: "#F4F1EA", webkitTextStrokeColor: "#0B1026", duration: 0.06 }, Math.max(w.start + 0.13, Math.min(w.end, gEnd - 0.1)));
        });
        tl.to(grp, { opacity: 0, duration: 0.08, ease: "power2.in" }, gEnd - 0.08);
        tl.set(grp, { opacity: 0, visibility: "hidden" }, gEnd);
      });
      window.__timelines["captions"] = tl;
    })();
  </script>
</template>
`;
fs.writeFileSync(outPath, html);
console.log(groups.length, 'groups');
console.log(groups.map(([a,b]) => W.slice(a,b+1).map(w=>w.text).join(' ')).join(' / '));
