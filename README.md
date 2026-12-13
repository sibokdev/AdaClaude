# Dato Cuántico — carpeta de producción

Canal de curiosidades y ciencia en TikTok y Facebook (@dato_cuantico). Videos verticales de 30–40 s con motion graphics y voz en off.

## Estructura

```
Ada Claude/
├── README.md                 ← este archivo: estructura y flujo de trabajo
├── 00-marca/                 ← identidad del canal (no cambia entre videos)
│   ├── logo.svg · logo-transparente.svg
│   ├── avatar-1080.png       ← foto de perfil (TikTok y Facebook)
│   ├── portada-facebook-1640x624.png
│   ├── BIOGRAFIA-Y-HASHTAGS.md
│   ├── fuentes/              ← archivos editables del avatar y la portada
│   └── voz/
│       ├── VOZ-OFICIAL.md    ← la voz del canal y cómo se genera
│       └── muestras/         ← pruebas de voces (referencia)
├── 01-plan/
│   ├── PLAN-30-DIAS.md       ← estrategia: días, horarios, evolución del estilo
│   └── CHECKLIST-30-DIAS.md  ← seguimiento video a video (marcar [x])
├── 02-episodios/             ← un proyecto HyperFrames por video
│   ├── ep01-venus/
│   ├── ep02-rayo/
│   └── epNN-tema/            ← cada nuevo episodio se copia del anterior
├── 03-publicar/              ← lo que se sube: MP4 final + texto de publicación
│   ├── ep01-venus.mp4 · ep01-venus-publicacion.md
│   └── ep02-rayo.mp4 · ep02-rayo-publicacion.md
├── 04-metricas/
│   └── REGISTRO.md           ← cifras de cada video y decisiones semanales
└── .tools/                   ← herramientas internas (no tocar)
```

## Dentro de cada episodio (`02-episodios/epNN-tema/`)

| Archivo | Qué es |
|---|---|
| `guion.txt` | El texto que lee la voz |
| `SPEC.md` | Guion visual por tiempos (escenas, colores, efectos) |
| `index.html` + `compositions/` | El video en sí (escenas animadas) |
| `assets/voice/` | La voz generada y los tiempos de cada palabra |
| `assets/bgm/` · `assets/sfx/` | Música y efectos de sonido |

## Flujo de cada video

1. **Tema y dato** → se verifica con fuentes científicas (se anota la fuente en el texto de publicación).
2. **Guion** → `guion.txt`, unos 85–95 palabras (30–38 s).
3. **Voz** → Gemini "Alnilam" (ver `00-marca/voz/VOZ-OFICIAL.md`).
4. **Animación** → escenas sincronizadas con la voz, subtítulos automáticos.
5. **Revisión** → comprobación automática y capturas de los momentos clave.
6. **Render** → el MP4 se guarda en `03-publicar/epNN-tema.mp4`.
7. **Publicación** → texto y hashtags en `03-publicar/epNN-tema-publicacion.md`.
8. **Métricas** → a las 48 h se anotan en `04-metricas/REGISTRO.md`.

Cada paso se marca en `01-plan/CHECKLIST-30-DIAS.md`.

## Nombres de archivo
- Carpetas de episodio: `ep` + número de dos cifras + tema corto → `ep03-solsticio`.
- El MP4 y su texto usan el mismo nombre en `03-publicar/`.
