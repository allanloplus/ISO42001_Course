/* 稽核模擬遊戲單元檢查
 * 用法：node tools/validate_audit_game.js [u1 u2 …]   不帶參數＝檢查全部，並確認 65 項要求都有單元查核
 * 檢查：格式、等級、發現欄位、熱點鍵值、要求覆蓋、型別多樣性、場景 SVG 規則。 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = path.join(__dirname, "..", "docs", "audit-game");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, "js", "reqs.js"), "utf8"), ctx);
const REQS = ctx.window.REQS;
const want = process.argv.slice(2);
const files = fs.readdirSync(path.join(dir, "units")).filter(f => /^u\d+\.js$/.test(f))
  .filter(f => !want.length || want.includes(f.replace(".js", "")));
for (const f of files) vm.runInContext(fs.readFileSync(path.join(dir, "units", f), "utf8"), ctx, { filename: f });
const units = (ctx.window.AUDIT_UNITS || []).slice().sort((a, b) => a.no - b.no);

const GRADES = ["C", "OFI", "OBS", "MIN", "MAJ"];
const ROOMS = ["meeting", "risk", "legal", "hr", "dev", "dc", "cs", "qa"];
const TYPES = ["choice", "hotspot", "drag", "multi", "inspect"];
let errs = 0;
const covered = new Set();

for (const u of units) {
  const id = u.id || "?";
  const err = m => { errs++; console.log(`  ✗ ${id}: ${m}`); };
  const stat = { C: 0, OFI: 0, OBS: 0, MIN: 0, MAJ: 0 };
  const lines = (where, arr, need) => {
    if (!Array.isArray(arr)) { if (need) err(`${where} 應為台詞陣列`); return; }
    arr.forEach((l, i) => {
      if (!l || !["A", "R", "U", "K"].includes(l.s)) err(`${where}[${i}] 的 s 無效`);
      if (!l || !l.t) err(`${where}[${i}] 台詞空白`);
      else if (l.t.length > 100) err(`${where}[${i}] 台詞過長（${l.t.length} 字）`);
      if (l && l.hot && !hots.has(l.hot)) err(`${where}[${i}] hot「${l.hot}」不是場景熱點`);
    });
  };
  const outcome = (where, o, needSay) => {
    if (!o || typeof o !== "object") return err(`${where} 缺結果物件`);
    if (!GRADES.includes(o.grade)) return err(`${where} grade 無效：${o.grade}`);
    stat[o.grade]++;
    if (!o.evidence) err(`${where} 缺 evidence`);
    if (!o.why) err(`${where} 缺 why`);
    if (needSay) { if (!Array.isArray(o.say) || !o.say.length) err(`${where} 缺 say`); else lines(`${where}.say`, o.say); }
    if (o.grade !== "C") {
      const f = o.finding;
      if (!f) return err(`${where} 等級 ${o.grade} 但缺 finding`);
      if (!REQS[f.req]) err(`${where} finding.req 無效：${f.req}`);
      else if (!u.reqs.includes(f.req)) err(`${where} finding.req ${f.req} 不在本單元 reqs`);
      if (!f.statement) err(`${where} 缺 finding.statement`);
      if (!f.fix) err(`${where} 缺 finding.fix`);
    }
  };
  const choice = (where, node, depth) => {
    if (!Array.isArray(node.options) || node.options.length < 2) return err(`${where} options 不足`);
    let hasC = false;
    node.options.forEach((o, i) => {
      const w = `${where}.options[${i}]`;
      if (!o.text) err(`${w} 缺 text`);
      if (o.follow) {
        if (depth >= 2) err(`${w} follow 超過兩層`);
        lines(`${w}.follow.ask`, o.follow.ask, true);
        if (!o.follow.prompt) err(`${w}.follow 缺 prompt`);
        if (choice(`${w}.follow`, o.follow, depth + 1)) hasC = true;
      } else { outcome(w, o, true); if (o.grade === "C") hasC = true; }
    });
    return hasC;
  };

  if (!u.title || !u.place || !u.no) err("缺 title／place／no");
  if (!ROOMS.includes(u.room)) err(`room 無效：${u.room}`);
  const scene = (u.scene || "").trim();
  if (!/^<svg[^>]*viewBox="0 0 960 540"[\s\S]*<\/svg>$/.test(scene)) err("scene 必須是 viewBox=\"0 0 960 540\" 的 SVG");
  if (/<script|<foreignObject|<image|href\s*=\s*["']https?:/i.test(scene)) err("scene 含不允許的內容（script／foreignObject／外部資源）");
  if (/<svg[^>]*\s(width|height)=/.test(scene.slice(0, 300))) err("scene 根元素不可寫 width／height");
  const hotTags = [...scene.matchAll(/<g\b[^>]*data-hot="([^"]+)"[^>]*>/g)];
  var hots = new Set(hotTags.map(m => m[1]));
  hotTags.forEach(m => { if (/\stransform=/.test(m[0])) err(`熱點「${m[1]}」的 <g> 不可帶 transform`); if (!/data-label="[^"]+"/.test(m[0])) err(`熱點「${m[1]}」缺 data-label`); });
  if (hots.size !== hotTags.length) err("熱點鍵值重複");
  if (hots.size < 6) err(`熱點太少（${hots.size}）`);
  const ids = [...scene.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  ids.forEach(x => { if (!x.startsWith(id + "-")) err(`SVG id「${x}」需加前綴 ${id}-`); });
  if (!Array.isArray(u.reqs) || !u.reqs.length) err("缺 reqs");
  (u.reqs || []).forEach(r => { if (!REQS[r]) err(`reqs 無效：${r}`); });
  if (!Array.isArray(u.audStart)) err("缺 audStart");
  const src = fs.readFileSync(path.join(dir, "units", id + ".js"), "utf8");
  const bad = src.match(/Allan(?! ?顧問| Lo ?顧問|，今天只陪同)/g);
  if (bad) err(`有 ${bad.length} 處把 Allan 當稽核員：稽核員請寫 {aud}，Allan 只能是「Allan 顧問」`);
  if (/[^{]\bme\}|\{(?!aud\}|me\})[a-z]+\}/.test(src.replace(/\$\{/g, ""))) err("有不認得的 {代號}，只能用 {aud}、{me}");
  if (!JSON.stringify([u.intro, u.outro, u.steps]).includes('"s":"K"')) err("至少要有一句 Allan 顧問（s: \"K\"）的台詞");
  lines("intro", u.intro, true); lines("outro", u.outro, true);
  if (!Array.isArray(u.tips) || u.tips.length < 3) err("tips 至少 3 點");

  const stepReq = new Set(), types = new Set();
  let hasFollow = false;
  (u.steps || []).forEach((st, i) => {
    const w = `步驟${i + 1}「${st.title || "?"}」`;
    if (!TYPES.includes(st.type)) return err(`${w} type 無效：${st.type}`);
    types.add(st.type);
    if (!st.title || !st.prompt) err(`${w} 缺 title／prompt`);
    if (!Array.isArray(st.req) || !st.req.length) err(`${w} 缺 req`);
    (st.req || []).forEach(r => { if (!REQS[r]) err(`${w} req 無效：${r}`); else if (!u.reqs.includes(r)) err(`${w} req ${r} 不在單元 reqs`); else stepReq.add(r); });
    if (st.hot && !hots.has(st.hot)) err(`${w} hot「${st.hot}」不是場景熱點`);
    lines(`${w}.ask`, st.ask, true);
    if (st.type === "choice") {
      if (!choice(w, st, 1)) err(`${w} 沒有任何可得 C 的回應`);
      if (JSON.stringify(st.options).includes('"follow"')) hasFollow = true;
    } else if (st.type === "hotspot") {
      const t = st.targets || {};
      if (!Object.keys(t).length) err(`${w} 缺 targets`);
      Object.entries(t).forEach(([k, o]) => { if (!hots.has(k)) err(`${w} target「${k}」不是場景熱點`); outcome(`${w}.targets.${k}`, o, true); });
      if (!Object.values(t).some(o => o.grade === "C")) err(`${w} targets 沒有 C`);
      outcome(`${w}.other`, st.other, true);
    } else if (st.type === "drag" || st.type === "multi") {
      const n = st.type === "drag" ? (st.slots || []).length : (st.options || []).length;
      if (n < 3) err(`${w} 項目太少`);
      if (st.type === "drag") {
        const itemIds = new Set((st.items || []).map(x => x.id));
        if (itemIds.size !== (st.items || []).length) err(`${w} items id 重複`);
        (st.slots || []).forEach(s => { if (!itemIds.has(s.accept)) err(`${w} slot accept「${s.accept}」不存在`); });
      } else if (!(st.options || []).some(o => o.correct) || !(st.options || []).some(o => !o.correct)) err(`${w} 需同時有正確與不正確的項目`);
      const g = st.grading;
      if (!Array.isArray(g) || !g.length || g[0][0] !== n || g[0][1] !== "C") err(`${w} grading 第一列應為 [${n}, "C"]`);
      else {
        if (g[g.length - 1][0] !== 0) err(`${w} grading 最後一列門檻應為 0`);
        for (let k = 1; k < g.length; k++) if (g[k][0] >= g[k - 1][0]) err(`${w} grading 門檻需遞減`);
        g.forEach(([, gr]) => { const o = (st.outcomes || {})[gr]; outcome(`${w}.outcomes.${gr}`, o, true); if (o && o.grade !== gr) err(`${w} outcomes.${gr} 的 grade 不一致`); });
      }
    } else if (st.type === "inspect") {
      const it = st.items || {};
      if (Object.keys(it).length < 2) err(`${w} items 至少 2 個`);
      if (!(st.seconds >= 15 && st.seconds <= 120)) err(`${w} seconds 應在 15–120`);
      Object.entries(it).forEach(([k, v]) => {
        if (!hots.has(k)) err(`${w} item「${k}」不是場景熱點`);
        if (!v.note) err(`${w} item「${k}」缺 note`);
        outcome(`${w}.items.${k}.found`, v.found, false); outcome(`${w}.items.${k}.missed`, v.missed, false);
        if (v.found && v.missed && GRADES.indexOf(v.found.grade) > GRADES.indexOf(v.missed.grade)) err(`${w} item「${k}」found 不應比 missed 嚴重`);
      });
      ["all", "some", "none"].forEach(k => lines(`${w}.after.${k}`, (st.after || {})[k], true));
    }
  });
  (u.reqs || []).forEach(r => { if (!stepReq.has(r)) err(`要求 ${r} 沒有任何步驟查核`); else covered.add(r); });
  const n = (u.steps || []).length;
  if (n < 5 || n > 10) err(`步驟數 ${n}，應為 5–10`);
  if (!types.has("hotspot")) err("至少需要一個 hotspot 步驟");
  if (types.size < 3) err(`互動型別只有 ${[...types].join("、")}，至少 3 種`);
  if (!hasFollow) err("至少一題 choice 需使用 follow 追問");
  if (stat.MAJ > 4) err(`可導致重大缺失的結果有 ${stat.MAJ} 個，太多`);
  if (!stat.OFI || !stat.OBS || !stat.MIN) err(`等級分布缺項：${JSON.stringify(stat)}`);
  console.log(`${id}｜${u.place}｜${n} 步、${hots.size} 熱點、型別 ${[...types].join("/")}、要求 ${(u.reqs || []).length} 項、結果分布 ${JSON.stringify(stat)}`);
}
if (!want.length) {
  const missing = Object.keys(REQS).filter(r => !covered.has(r));
  if (missing.length) { errs++; console.log(`✗ 尚有 ${missing.length} 項要求沒有單元查核：${missing.join("、")}`); }
  else console.log(`✓ 全部 ${Object.keys(REQS).length} 項要求（條文 27＋附錄 A 38）皆已被查核`);
}
console.log(errs ? `共 ${errs} 個問題` : "✓ 檢查通過");
process.exit(errs ? 1 : 0);
