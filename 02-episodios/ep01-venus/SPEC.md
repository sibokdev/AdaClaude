# SPEC — Dato Cuántico #1 "Cumpleaños en Venus"

GOAL:    the viewer leaves knowing "in Venus a day lasts longer than a year" and comments their Venus age.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    33.0 s x 30 = 990 frames. Voice (assets/voice/narracion.wav, 30.46 s) is the clock.
         Music: assets/bgm/track.mp3 from 8.2 s in (its build), pulse ~1.02 s.
LOOK:    Brand: noche #0B1026, cian #00E5FF, amarillo #FFD23F (accent: numbers and the payoff only), blanco #F4F1EA.
         Venus world: sky #E9A23B -> #B8561F (vertical gradient), ground #7A3415 with darker ridges #5A250E, haze 35%.
         Type: Montserrat 900, headlines 96-150 px, tracking -2%; labels Montserrat 800 40-48 px; captions Montserrat 800 68 px uppercase.
         Medium: flat vector cut-paper shapes, hard edges, one soft shadow (0 18 0 rgba(0,0,0,.25)), no gradients except Venus sky and Sun.
OBJECTS: cake (2 tiers, pink #F48FB1 frosting drips, cream body #FFE7C2, 5 candles with flames on a plate) on the Venus ground;
         Venus globe (amber bands, cream cloud streaks, terminator shadow); Sun (huge, cropped at top edge);
         orbit (dashed cian line 6 px); day ring around the cake (cian 22 px stroke, gap in amarillo);
         compass letters O / E on the horizon; speech bubble.
MOTION:  enter power3.out 14-18 f; move power2.inOut; exit power2.in 8 f; camera moves expo.inOut 30-45 f.
         Numbers count with steps of whole days (snap 1). Springs: back.out(1.6) for pops only.
SHOTS:
  S1 0.0-5.7   cumple: frame 0 = cake on Venus + "EN VENUS / UN DÍA DURA MÁS QUE UN AÑO". 3.6 "En Venus": the cake world shrinks into a circle that lands on the Venus globe (object-to-object). whoosh 3.6.
  S2 5.7-14.4  orbita: Sun top, Venus travels the orbit; counter VUELTA AL SOL 0->225 días (6.5-9.1, pop 9.1).
               9.55 "Pero": push into Venus; GIRO counter 0->243 (10.0-13.8, pop 13.8), cloud bands drift slowly. riser 12.4->14.4.
  S3 14.4-16.4 payoff on amber field: "1 DÍA 243" > "1 AÑO 225", slam on 14.46 (impact).
  S4 16.4-20.6 horizon: giant arrow sweeps right->left on "gira al revés" (17.2); Sun rises at O (oeste) on "Sol" (19.0); label OESTE 19.9.
  S5 20.7-26.4 back to the cake: day ring draws 0 -> 92.6% (21.0-25.8); candles relight 22.3; "FALTAN 18 DÍAS" pops at the gap 25.8.
  S6 26.5-30.5 question: "TU EDAD x 1,6 = TUS AÑOS EN VENUS", example 30 -> 48; speech bubble at 29.0.
  S7 30.5-33.0 outro: the "?" orbit draws, electron runs it, nucleus lights, DATO CUÁNTICO + @dato_cuantico. sparkle 31.3.
  Captions 0.3-30.4: 2-4 word groups, yellow box behind the spoken word, bottom edge at y 1240, x 120-780.
BANNED:  dark void with small floating things (every space shot has the Sun or Venus filling >= 40%); glow except the brand nucleus in the outro;
         floating particles; everything fading/sliding up; text that moves while read; logo docked in a corner; screen repeating the voice line verbatim (captions excepted).
QA:      0.0 (thumbnail reads), 2.0, 4.6, 8.0, 9.2, 13.9, 15.0, 17.6, 19.9, 23.0, 25.9, 28.0, 29.5, 32.5.
FACTS:   NASA: sidereal rotation 243 d (retrograde), orbit 224.7 d. 243-225 = 18. 365.25/224.7 = 1.63 (shown as 1,6; 30 -> 48.7 -> 48).
