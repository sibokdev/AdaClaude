"""Voz gratuita del canal: edge-tts (es-MX-JorgeNeural) -> wav + palabras con tiempos.
Uso: python voz.py guion.txt salida.wav palabras.json [voz] [rate] [pitch]"""
import asyncio, json, sys, subprocess, edge_tts
txt, wav, words = sys.argv[1:4]
voice = sys.argv[4] if len(sys.argv) > 4 else "es-MX-JorgeNeural"
rate = sys.argv[5] if len(sys.argv) > 5 else "+0%"
pitch = sys.argv[6] if len(sys.argv) > 6 else "-6Hz"
async def main():
    text = open(txt, encoding="utf-8").read().strip()
    com = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, boundary="WordBoundary")
    out, ws = bytearray(), []
    async for ch in com.stream():
        if ch["type"] == "audio": out += ch["data"]
        elif ch["type"] == "WordBoundary":
            s = ch["offset"] / 1e7; e = s + ch["duration"] / 1e7
            ws.append({"id": f"w{len(ws)}", "text": ch["text"], "start": round(s, 3), "end": round(e, 3)})
    mp3 = wav[:-4] + ".mp3"
    open(mp3, "wb").write(out)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", mp3, "-ar", "44100", "-ac", "1", wav], check=True)
    import os; os.remove(mp3)
    json.dump(ws, open(words, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(ws), "palabras")
asyncio.run(main())
