"""稽核模擬遊戲配音建置：units/*.js 的台詞 → docs/audit-game/audio/<角色>/<雜湊>.mp3

- Allan 顧問（K）與阿拉蕾（R）沿用課程影音的聲音；三位稽核員各有自己的聲音（設定在 docs/audit-game/js/cast.js）。
- 稽核員的台詞每位都會各產生一份；台詞中的 {aud}、{me} 會展開成所有可能的名字組合。
- 玩家（阿發／阿花）的台詞不配音。檔名是文字雜湊，內容沒改的句子不會重產，沒用到的舊檔會清除。

用法：python3 tools/build_game_audio.py          （需要 Node.js、pip install edge-tts）
"""
import asyncio
import json
import ssl
import subprocess
import sys
from pathlib import Path

import edge_tts
import edge_tts.communicate as _comm

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_audio import normalize  # 條文編號、標準編號的口語念法  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
GAME = ROOT / "docs" / "audit-game"
_CA = "/root/.ccr/ca-bundle.crt"
if Path(_CA).exists():
    _comm.SSL_CTX = _comm._SSL_CTX = ssl.create_default_context(cafile=_CA)

# 用 Node 讀取 cast.js 與各單元，列出所有需要配音的（角色、文字、檔名）
DUMP = r"""
const fs = require("fs"), path = require("path");
globalThis.window = globalThis;
const dir = process.argv[1];
require(path.join(dir, "js", "cast.js"));
fs.readdirSync(path.join(dir, "units")).filter(f => /^u\d+\.js$/.test(f)).forEach(f => require(path.join(dir, "units", f)));
const { AUDITORS, PLAYERS, VOICES, voiceFile, fill } = CAST;
const out = new Map();
const add = (key, text) => { const f = voiceFile(key, text); out.set(f, { key, text, file: f }); };
const players = Object.values(PLAYERS).map(p => p.name);
function line(l) {
  if (!l || l.s === "U") return;
  const keys = l.s === "A" ? Object.keys(AUDITORS) : [l.s];
  for (const k of keys) {
    // 稽核員自己的台詞：{aud} 是自己；其他角色的台詞：{aud} 可能是任一位稽核員
    const auds = l.s === "A" ? [AUDITORS[k].name] : (/\{aud\}/.test(l.t) ? Object.values(AUDITORS).map(a => a.name) : [""]);
    const mes = /\{me\}/.test(l.t) ? players : [""];
    for (const a of auds) for (const m of mes) add(k, fill(l.t, a, m));
  }
}
const lines = arr => (arr || []).forEach(line);
function outcome(o) { if (o) lines(o.say); }
function choice(node) { (node.options || []).forEach(o => { if (o.follow) { lines(o.follow.ask); choice(o.follow); } else outcome(o); }); }
for (const u of (globalThis.AUDIT_UNITS || [])) {
  lines(u.intro); lines(u.outro);
  for (const st of u.steps) {
    lines(st.ask);
    if (st.type === "choice") choice(st);
    else if (st.type === "hotspot") { Object.values(st.targets).forEach(outcome); outcome(st.other); }
    else if (st.type === "drag" || st.type === "multi") Object.values(st.outcomes).forEach(outcome);
    else if (st.type === "inspect") Object.values(st.after || {}).forEach(lines);
  }
}
for (const [k, a] of Object.entries(AUDITORS)) Object.values(a.quips).forEach(qs => qs.forEach(q => add(k, q)));
console.log(JSON.stringify({ voices: VOICES, items: [...out.values()] }));
"""


async def synth(sem, v, text, path: Path):
    base = normalize(text).replace("んちゃ", "恩恰")
    variants = [base, base.replace("？", "。"), base.replace("，", " ").replace("？", "。"), base.replace("？", "")]
    async with sem:
        for attempt in range(6):
            try:
                tmp = path.with_suffix(".tmp")
                say = variants[min(attempt, len(variants) - 1)]
                await edge_tts.Communicate(say, v["voice"], rate=v["rate"], pitch=v["pitch"]).save(str(tmp))
                if tmp.stat().st_size < 1000:
                    raise RuntimeError("audio too small")
                tmp.rename(path)
                return True
            except Exception as e:  # 線上語音偶爾拒絕特定句型或連線中斷：換標點重試
                if attempt == 5:
                    print(f"  ✗ 無法產生：{text[:30]}…（{type(e).__name__}）")
                    return False
                await asyncio.sleep(1 + attempt)


async def main():
    data = json.loads(subprocess.run(["node", "-e", DUMP, str(GAME)], capture_output=True, text=True, check=True).stdout)
    voices, items = data["voices"], data["items"]
    keep = {it["file"] for it in items}
    sem = asyncio.Semaphore(8)
    jobs = []
    for it in items:
        p = GAME / it["file"]
        p.parent.mkdir(parents=True, exist_ok=True)
        if not p.exists():
            jobs.append(synth(sem, voices[it["key"]], it["text"], p))
    ok = sum(await asyncio.gather(*jobs)) if jobs else 0
    removed = 0
    for f in (GAME / "audio").rglob("*"):
        if f.is_file() and str(f.relative_to(GAME)).replace("\\", "/") not in keep:
            f.unlink()
            removed += 1
    size = sum(f.stat().st_size for f in (GAME / "audio").rglob("*.mp3")) / 1e6
    count = {}
    for it in items:
        count[it["key"]] = count.get(it["key"], 0) + 1
    print(f"台詞 {len(items)} 句（{count}），新產生 {ok}／{len(jobs)}，清除舊檔 {removed}，音檔共 {size:.1f} MB")
    if ok < len(jobs):
        sys.exit(1)


if __name__ == "__main__":
    asyncio.run(main())
