/* AIMS 稽核模擬遊戲引擎
 * 單元資料在 units/uN.js，撰寫規格見 content/audit-game-spec.md
 * 等級：C 無稽核發現｜OFI 建議項目｜OBS 觀察項目｜MIN 次要缺失｜MAJ 重大缺失 */
(function () {
  "use strict";

  // ---------- 小工具 ----------
  const $ = s => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const QS = new URLSearchParams(location.search);
  const FAST = QS.has("fast");               // 測試用：關閉打字效果

  const GRADES = ["C", "OFI", "OBS", "MIN", "MAJ"];
  const LABEL = { C: "無稽核發現", OFI: "建議項目", OBS: "觀察項目", MIN: "次要缺失", MAJ: "重大缺失", NA: "尚未查核" };
  const COLOR = { C: "#2e9e5b", OFI: "#3157d5", OBS: "#e8961e", MIN: "#e0563b", MAJ: "#b01d2c", NA: "#8a93a6" };
  const POINTS = { C: 100, OFI: 90, OBS: 75, MIN: 40, MAJ: 0 };
  const worse = (a, b) => GRADES.indexOf(a) >= GRADES.indexOf(b) ? a : b;
  const chip = g => `<span class="chip ${g}">${LABEL[g]}</span>`;

  const UNITS = (window.AUDIT_UNITS || []).slice().sort((a, b) => a.no - b.no);
  const REQS = window.REQS || {};
  const reqTitle = r => (REQS[r] || [""])[0];
  const reqText = r => (REQS[r] || ["", ""])[1];

  // ---------- 角色（定義在 cast.js） ----------
  const { AUDITORS, PLAYERS, voiceFile, fill } = window.CAST;

  // ---------- 狀態（只存在瀏覽器） ----------
  const KEY = "aims-audit-game-v3";
  let S = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } })() || {};
  S.results = S.results || {}; S.opts = Object.assign({ sfx: true, voice: true }, S.opts);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 私密模式等情況忽略 */ } };
  if (S.player && !(PLAYERS[S.player.sex] && AUDITORS[S.player.aud])) S.player = null;
  const me = () => PLAYERS[(S.player && S.player.sex) || "m"];
  const aud = () => AUDITORS[(S.player && S.player.aud) || "fair"];
  const playerName = () => me().name;
  const playerTitle = () => "AIMS 管理代表";
  // 台詞與文字中的 {aud}＝稽核員名字、{me}＝玩家名字
  const T = s => fill(s == null ? "" : s, aud().name, me().name);

  function show(id) {
    ["#scrStart", "#scrMap", "#scrPlay"].forEach(s => { $(s).hidden = s !== id; });
    window.scrollTo(0, 0);
  }

  // ---------- 音效與語音 ----------
  let actx = null;
  function sfx(kind) {
    if (!S.opts.sfx) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const seq = { ok: [[660, .08], [880, .12]], good: [[523, .08], [659, .08], [784, .16]], warn: [[440, .12], [392, .16]], bad: [[220, .16], [174, .28]], tick: [[900, .03]], step: [[520, .05]] }[kind] || [[600, .06]];
      let t = actx.currentTime;
      seq.forEach(([f, d]) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = kind === "bad" ? "sawtooth" : "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d + .02); t += d;
      });
    } catch (e) { /* 不支援時靜音 */ }
  }
  const gradeSfx = g => sfx({ C: "good", OFI: "ok", OBS: "warn", MIN: "warn", MAJ: "bad" }[g]);
  // 配音：每句台詞一個小 mp3（稽核員依所選角色、Allan 顧問與阿拉蕾沿用課程的聲音；玩家的台詞不配音）
  const voice = new Audio(); voice.preload = "auto";
  function speak(line, text) {
    voice.pause();
    if (!S.opts.voice || line.s === "U") return;
    voice.src = voiceFile(line.s === "A" ? S.player.aud : line.s, text);
    voice.play().catch(() => { /* 檔案不存在或瀏覽器不允許自動播放時，只顯示文字 */ });
  }
  function syncToggles() {
    $("#btnSfx").textContent = S.opts.sfx ? "🔔" : "🔕";
    $("#btnTts").textContent = S.opts.voice ? "🔊 配音" : "🔇 配音";
    $("#btnTts").title = S.opts.voice ? "角色配音：開" : "角色配音：關";
  }
  $("#btnSfx").onclick = () => { S.opts.sfx = !S.opts.sfx; save(); syncToggles(); sfx("ok"); };
  $("#btnTts").onclick = () => { S.opts.voice = !S.opts.voice; save(); syncToggles(); if (!S.opts.voice) voice.pause(); };

  // ---------- 角色表情 ----------
  let lineNo = 0;
  function faceOf(s, t) {
    lineNo++;
    if (s === "U") return me().face;
    if (s === "A") return aud().face;
    let e;
    if (s === "K") {                       // Allan 顧問
      e = lineNo % 2 ? "talk" : "smile";
      if (/哈|有趣/.test(t)) e = "laugh";
      else if (/可惜|麻煩|頭痛|糟/.test(t)) e = "confused";
      else if (/注意|記得|重點|一定要|不行|不能|關鍵|提醒|條文/.test(t)) e = "point";
      else if (/很好|不錯|漂亮|沒問題|做得好|答得好/.test(t)) e = "wink";
      else if (/[？?]$/.test(t)) e = "think";
      return `../assets/img/expr/allan_${e}.webp`;
    }
    e = "talk";
    if (/哈|嘻|好耶|帥氣|驕傲/.test(t)) e = "laugh";
    else if (/嗚|糟|慘|完了|哭/.test(t)) e = "sad";
    else if (/讚|太好了|過關|好棒|原來|收到|沒問題/.test(t)) e = "thumbsup";
    else if (/哇|天啊|真的假的|居然|竟然|欸欸/.test(t)) e = "surprised";
    else if (/蛤|怎麼辦|為什麼|啊…|啊\.\.\./.test(t)) e = "confused";
    else if (/[？?]/.test(t)) e = "think";
    else if (/！/.test(t)) e = "excited";
    return `../assets/img/expr/arale_${e}.webp`;
  }
  const WHO = { A: () => `稽核員 ${aud().name}`, K: () => "顧問 Allan Lo", R: () => "AI 小助理 阿拉蕾", U: () => `你（${playerName()}）` };
  const SPRITE = { A: "#audSprite", K: "#allanSprite", R: "#araleSprite", U: "#youSprite" };

  // ---------- 對話 ----------
  let advance = null, typing = null;
  function sayLine(line) {
    return new Promise(res => {
      $("#dialog").className = "g-dialog " + line.s;
      $("#dWho").textContent = WHO[line.s]();
      $("#dFace").src = faceOf(line.s, line.t);
      Object.keys(SPRITE).forEach(k => $(SPRITE[k]).classList.toggle("talk", k === line.s));
      if (line.hot) moveAllan(line.hot);
      const txt = $("#dTxt"), full = T(line.t);
      speak(line, full);
      clearInterval(typing); typing = null;
      if (FAST) txt.textContent = full;
      else {
        let i = 0; txt.textContent = "";
        typing = setInterval(() => { i += 2; txt.textContent = full.slice(0, i); if (i >= full.length) { clearInterval(typing); typing = null; } }, 24);
      }
      $("#dNext").hidden = false;
      advance = () => {
        if (typing) { clearInterval(typing); typing = null; txt.textContent = full; return; }
        advance = null; voice.pause(); sfx("tick");
        Object.values(SPRITE).forEach(q => $(q).classList.remove("talk"));
        res();
      };
    });
  }
  async function say(lines) { for (const l of lines || []) await sayLine(l); $("#dNext").hidden = true; }
  $("#dNext").onclick = e => { e.stopPropagation(); if (advance) advance(); };
  $("#dialog").onclick = () => { if (advance) advance(); };
  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && advance && !e.target.closest("input,textarea,button,select,label,.g-card")) { e.preventDefault(); advance(); }
  });
  function toast(html, ms) {
    const t = $("#toast"); t.innerHTML = html; t.hidden = false;
    t.style.animation = "none"; void t.offsetWidth; t.style.animation = "";
    clearTimeout(t._t); t._t = setTimeout(() => { t.hidden = true; }, ms || 2800);
  }

  // ---------- 場景與 Allan 走位 ----------
  const hotEl = key => $("#scene").querySelector(`[data-hot="${CSS.escape(key)}"]`);
  const hotLabel = key => { const e = hotEl(key); return (e && e.getAttribute("data-label")) || key; };
  function placeAllan(x, y, animate) {          // 移動稽核員
    const a = $("#audSprite");
    if (!animate) { a.style.transition = "none"; }
    a.style.left = (x / 960 * 100) + "%"; a.style.top = (y / 540 * 100) + "%";
    if (!animate) { void a.offsetWidth; a.style.transition = ""; }
    else { a.classList.add("walk"); clearTimeout(a._t); a._t = setTimeout(() => a.classList.remove("walk"), 1000); }
  }
  function moveAllan(key) {
    const e = hotEl(key); if (!e) return;
    $("#scene").querySelectorAll(".focus").forEach(x => x.classList.remove("focus"));
    e.classList.add("focus");
    try {
      const b = e.getBBox(), cx = b.x + b.width / 2;
      // 站在物件旁邊（不擋住它），並避開右下角的玩家與阿拉蕾
      let x = cx < 480 ? b.x + b.width + 50 : b.x - 50;
      x = Math.max(60, Math.min(640, x));
      const y = Math.max(470, Math.min(520, b.y + b.height + 60));
      placeAllan(x, y, true);
    } catch (err) { /* 尚未排版完成時忽略 */ }
  }
  const clearMarks = () => $("#scene").querySelectorAll(".focus,.picked,.missed").forEach(x => x.classList.remove("focus", "picked", "missed"));

  // ---------- 結果轉換 ----------
  const G = { unit: null, rec: null, hints: 3 };
  const toMark = (st, o, label) => ({
    grade: o.grade || "C", req: (o.finding && o.finding.req) || (st.req || [])[0] || "",
    evidence: T(o.evidence), why: T(o.why), statement: T(o.finding && o.finding.statement), fix: T(o.finding && o.finding.fix), label: label || ""
  });
  const gradeBy = (grading, n) => { for (const [min, g] of grading) if (n >= min) return g; return grading[grading.length - 1][1]; };

  // ---------- 互動面板 ----------
  const act = () => $("#act");
  function panel(step, body) {
    const box = el("div", "panel");
    const hd = el("div", "g-prompt", `<span>👉 ${esc(T(step.prompt || "你要怎麼回應稽核員？"))}</span>`);
    if (step.hint) {
      const hb = el("button", "btn soft sm", `🙋 偷問 Allan 顧問（剩 ${G.hints} 次）`); hb.type = "button";
      hb.disabled = G.hints <= 0;
      hb.onclick = () => {
        G.hints--; hb.disabled = true; hb.textContent = "顧問小聲提示中…";
        hd.insertAdjacentElement("afterend", el("div", "g-hint", `<img src="../assets/img/expr/allan_point.webp" alt=""><span><b>Allan 顧問（小聲）：</b>${esc(T(step.hint))}</span>`));
        $("#allanSprite").classList.add("talk"); setTimeout(() => $("#allanSprite").classList.remove("talk"), 1600); sfx("ok");
      };
      hd.appendChild(hb);
    }
    box.appendChild(hd);
    if (body) box.appendChild(body);
    act().innerHTML = ""; act().appendChild(box);
    return box;
  }

  // 1) 問答選擇（可追問）
  function doChoice(step, node) {
    node = node || step;
    return new Promise(res => {
      const opts = el("div", "g-opts");
      shuffle(node.options).forEach((o, i) => {
        const b = el("button", "g-opt", `<b>${"ABCD"[i]}</b><span>${esc(T(o.text))}</span>`); b.type = "button";
        b.onclick = async () => {
          opts.querySelectorAll("button").forEach(x => { x.disabled = true; }); b.classList.add("sel"); sfx("step");
          const said = T(o.text); await say([{ s: "U", t: said.length > 96 ? said.slice(0, 94) + "…" : said }]);
          if (o.follow) { await say(o.follow.ask); res(await doChoice(step, { options: o.follow.options, prompt: o.follow.prompt })); }
          else res({ marks: [toMark(step, o)], say: o.say });
        };
        opts.appendChild(b);
      });
      panel({ prompt: node.prompt || step.prompt, hint: node === step ? step.hint : null }, opts);
    });
  }

  // 2) 現場指認（點選場景物件）
  function doHotspot(step) {
    return new Promise(res => {
      const stage = $("#stage"), svg = $("#scene svg");
      stage.classList.add("pick");
      panel(step, el("div", "muted", `🖱 直接在上方場景中點選物件（滑過會發亮）。${esc(aud().name)}可以容忍你點錯 ${aud().tries - 1} 次。`));
      let tries = 0; const maxTries = aud().tries;
      const done = () => { stage.classList.remove("pick"); svg.removeEventListener("click", onClick); };
      function onClick(e) {
        const g = e.target.closest("[data-hot]"); if (!g) return;
        const key = g.getAttribute("data-hot"), o = step.targets[key];
        if (o) { done(); g.classList.add("picked"); moveAllan(key); sfx("step"); res({ marks: [toMark(step, o)], say: o.say, extra: `你帶${aud().name}查看：${hotLabel(key)}` }); return; }
        tries++; sfx("warn");
        if (tries >= maxTries) { done(); toast(`<img src="../assets/img/expr/arale_sad.webp" alt="">「${esc(hotLabel(key))}」也不是${esc(aud().name)}要的證據…`); res({ marks: [toMark(step, step.other)], say: step.other.say, extra: `連續 ${maxTries} 次未能指出證據所在。` }); }
        else toast(`<img src="../assets/img/expr/arale_confused.webp" alt="">「${esc(hotLabel(key))}」跟${esc(aud().name)}問的好像沒關係，再找找！（${tries}/${maxTries}）`);
      }
      svg.addEventListener("click", onClick);
    });
  }

  // 3) 配合題拖拉／排序
  function doDrag(step) {
    return new Promise(res => {
      const wrap = el("div"), grid = el("div", "g-drag"), pool = el("div", "g-pool"), slots = el("div", "g-slots");
      grid.append(pool, slots);
      const submit = el("button", "btn", "提交 ✔"); submit.type = "button"; submit.id = "dragSubmit";
      wrap.append(grid, el("div", "muted g-tip", "三種作法都可以：① 點一下欄位，從清單選卡片（手機最方便）② 先點卡片、再點欄位 ③ 直接拖曳。放錯可以再點欄位換一張。"), submit);
      shuffle(step.items).forEach(it => { const c = el("div", "g-card", esc(T(it.text))); c.dataset.id = it.id; c.tabIndex = 0; pool.appendChild(c); });
      const drops = step.slots.map(s => {
        const row = el("div", "g-slot", `<div class="lbl">${esc(T(s.text))}</div>`), d = el("div", "drop");
        d._accept = s.accept; d.tabIndex = 0; d.setAttribute("role", "button"); d.setAttribute("aria-label", `選擇要放進「${T(s.text)}」的卡片`);
        row.appendChild(d); slots.appendChild(row); return d;
      });
      let selected = null, locked = false, dragged = false;
      const closeChooser = () => { const c = wrap.querySelector(".g-chooser"); if (c) c.remove(); wrap.querySelectorAll(".drop.choosing").forEach(x => x.classList.remove("choosing")); };
      const place = (card, target) => {
        closeChooser();
        const old = target.classList.contains("drop") ? target.querySelector(".g-card") : null;
        if (old && old !== card) pool.appendChild(old);
        target.appendChild(card); card.classList.remove("sel"); selected = null; sfx("tick");
        pool.classList.toggle("empty", !pool.querySelector(".g-card"));
      };
      // 點欄位 → 就地展開卡片清單讓玩家選（手機不必拖曳、也不必來回捲動）
      function openChooser(drop) {
        const already = drop.classList.contains("choosing");
        closeChooser(); if (already) return;
        drop.classList.add("choosing");
        const box = el("div", "g-chooser", `<div class="g-chooser-hd">選一張卡片放進這一格：</div>`);
        const cur = drop.querySelector(".g-card");
        [...wrap.querySelectorAll(".g-card")].filter(c => c !== cur).forEach(c => {
          const inSlot = c.parentElement.classList.contains("drop");
          const b = el("button", "g-chooser-item" + (inSlot ? " used" : ""), esc(c.textContent) + (inSlot ? `<small>（已放在別格，選它會搬過來）</small>` : "")); b.type = "button";
          b.onclick = ev => { ev.stopPropagation(); place(c, drop); };
          box.appendChild(b);
        });
        if (cur) { const b = el("button", "g-chooser-item clear", "✕ 清空這一格"); b.type = "button"; b.onclick = ev => { ev.stopPropagation(); place(cur, pool); }; box.appendChild(b); }
        drop.parentElement.insertAdjacentElement("afterend", box);
        const r = box.getBoundingClientRect(); if (r.bottom > window.innerHeight) window.scrollBy({ top: r.bottom - window.innerHeight + 12, behavior: "smooth" });
      }
      wrap.addEventListener("click", e => {
        if (locked) return;
        if (dragged) { dragged = false; return; }          // 剛拖完的那一下不算點擊
        if (e.target.closest(".g-chooser")) return;
        const drop = e.target.closest(".drop");
        if (drop) { if (selected) place(selected, drop); else openChooser(drop); return; }
        const c = e.target.closest(".g-card");
        if (c) { closeChooser(); if (selected) selected.classList.remove("sel"); selected = selected === c ? null : c; if (selected) c.classList.add("sel"); return; }
        if (e.target.closest(".g-pool") && selected) place(selected, pool);
      });
      wrap.addEventListener("keydown", e => { const d = e.target.closest && e.target.closest(".drop"); if (d && !locked && (e.key === "Enter" || e.key === " ") && e.target === d) { e.preventDefault(); if (selected) place(selected, d); else openChooser(d); } });
      wrap.addEventListener("pointerdown", e => {
        const c = e.target.closest(".g-card"); if (!c || locked || e.button > 0) return;
        const sx = e.clientX, sy = e.clientY; let ghost = null, over = null, lx = sx, ly = sy, raf = 0;
        const hit = () => {
          const t = document.elementFromPoint(lx, ly), d = t && t.closest(".drop, .g-pool");
          if (over && over !== d) over.classList.remove("over");
          over = d; if (d) d.classList.add("over");
        };
        // 拖到畫面上下邊緣時自動捲動，手機上才拖得到下面的欄位
        const autoScroll = () => {
          const edge = 70, h = window.innerHeight;
          const v = ly > h - edge ? Math.min(18, (ly - (h - edge)) / 3) : ly < edge ? -Math.min(18, (edge - ly) / 3) : 0;
          if (v) { window.scrollBy(0, v); hit(); }
          raf = requestAnimationFrame(autoScroll);
        };
        const move = ev => {
          lx = ev.clientX; ly = ev.clientY;
          if (!ghost && Math.hypot(lx - sx, ly - sy) < 8) return;
          if (!ghost) { closeChooser(); ghost = c.cloneNode(true); ghost.classList.add("ghost"); ghost.style.width = Math.min(c.offsetWidth, 260) + "px"; document.body.appendChild(ghost); c.style.opacity = ".3"; raf = requestAnimationFrame(autoScroll); }
          ghost.style.left = (lx - 24) + "px"; ghost.style.top = (ly - 20) + "px";
          hit();
        };
        const up = () => {
          document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up);
          cancelAnimationFrame(raf);
          if (!ghost) return;
          ghost.remove(); c.style.opacity = ""; dragged = true; setTimeout(() => { dragged = false; }, 60);
          if (over) { over.classList.remove("over"); place(c, over); }
        };
        document.addEventListener("pointermove", move); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
      });
      submit.onclick = async () => {
        if (drops.some(d => !d.querySelector(".g-card")) && !(await uiConfirm("還有欄位是空的，確定要提交嗎？", "提交", "再想想"))) return;
        locked = true; submit.disabled = true; closeChooser();
        let n = 0;
        drops.forEach(d => { const k = d.querySelector(".g-card"), ok = !!k && k.dataset.id === d._accept; if (ok) n++; d.classList.add(ok ? "ok" : "ng"); });
        const g = gradeBy(step.grading, n), o = step.outcomes[g];
        const ans = step.slots.map(s => `${s.text} ← ${(step.items.find(x => x.id === s.accept) || {}).text}`).join("；");
        res({ marks: [toMark(step, o)], say: o.say, extra: `配對正確 ${n}／${drops.length}。參考答案：${ans}` });
      };
      panel(step, wrap);
    });
  }

  // 4) 勾選清單
  function doMulti(step) {
    return new Promise(res => {
      const wrap = el("div"), list = el("div", "g-multi"), opts = shuffle(step.options);
      opts.forEach(o => list.appendChild(el("label", null, `<input type="checkbox"><span>${esc(T(o.text))}</span>`)));
      const submit = el("button", "btn", "確認 ✔"); submit.type = "button"; submit.id = "multiSubmit";
      wrap.append(list, submit);
      submit.onclick = () => {
        submit.disabled = true;
        let n = 0;
        [...list.children].forEach((l, i) => {
          const cb = l.querySelector("input"); cb.disabled = true;
          if (cb.checked === !!opts[i].correct) n++;
          l.classList.add(opts[i].correct ? "ok" : (cb.checked ? "ng" : "na"));
        });
        const g = gradeBy(step.grading, n), o = step.outcomes[g];
        res({ marks: [toMark(step, o)], say: o.say, extra: `判斷正確 ${n}／${opts.length} 項（綠框＝應該提出的項目，紅框＝不該勾選）。` });
      };
      panel(step, wrap);
    });
  }

  // 5) 現場巡視：在稽核員走到之前，主動指出現場的問題
  function doInspect(step) {
    return new Promise(res => {
      const stage = $("#stage"), svg = $("#scene svg"), a = $("#audSprite"), timer = $("#timer");
      const keys = Object.keys(step.items), found = new Set();
      const secs = FAST ? 3 : Math.round((step.seconds || 45) * aud().time), maxWrong = aud().tries;
      let wrong = 0, over = false;
      const status = el("div", "g-inspect", "");
      const finishBtn = el("button", "btn soft", "我檢查完了 ✔"); finishBtn.type = "button"; finishBtn.id = "inspectDone";
      const body = el("div"); body.append(status, el("div", "muted g-tip", `🖱 在場景中點出有問題的物件。主動指出（自行識別）會比被稽核員發現來得輕；亂指 ${aud().tries} 次，${esc(aud().name)}就會請你停手。`), finishBtn);
      const draw = () => { status.innerHTML = `已主動指出 <b>${found.size}</b>／${keys.length} 個問題　｜　誤指 ${wrong}／${maxWrong}`; };
      draw(); panel(step, body);
      clearMarks(); stage.classList.add("pick");
      // 稽核員從左走到右
      placeAllan(70, 508, false);
      a.style.transition = `left ${secs}s linear, top 1s`; a.classList.add("walk", "patrol");
      requestAnimationFrame(() => { a.style.left = (640 / 960 * 100) + "%"; });
      timer.hidden = false; timer.firstElementChild.style.animation = "none"; void timer.offsetWidth; timer.firstElementChild.style.animation = `gtimer ${secs}s linear forwards`;
      const tm = setTimeout(end, secs * 1000);
      function onClick(e) {
        const g = e.target.closest("[data-hot]"); if (!g || over) return;
        const key = g.getAttribute("data-hot");
        if (step.items[key]) {
          if (found.has(key)) return;
          found.add(key); g.classList.add("picked"); sfx("ok");
          toast(`<img src="../assets/img/expr/arale_thumbsup.webp" alt="">${esc(T(step.items[key].note))}`, 3600);
          draw(); if (found.size === keys.length) end();
        } else {
          wrong++; sfx("warn"); draw();
          toast(`<img src="../assets/img/expr/arale_confused.webp" alt="">「${esc(hotLabel(key))}」看起來沒問題啦！（誤指 ${wrong}/${maxWrong}）`);
          if (wrong >= maxWrong) end();
        }
      }
      svg.addEventListener("click", onClick);
      finishBtn.onclick = end;
      function end() {
        if (over) return; over = true;
        clearTimeout(tm); svg.removeEventListener("click", onClick); stage.classList.remove("pick"); finishBtn.disabled = true;
        const left = getComputedStyle(a).left; a.style.transition = "none"; a.style.left = left; void a.offsetWidth; a.style.transition = ""; a.classList.remove("walk", "patrol");
        timer.hidden = true;
        const marks = keys.map(k => {
          const hit = found.has(k); if (!hit) { const e2 = hotEl(k); if (e2) e2.classList.add("missed"); }
          return toMark(step, hit ? step.items[k].found : step.items[k].missed, (hit ? "主動指出｜" : "稽核員發現｜") + hotLabel(k));
        });
        const lines = found.size === keys.length ? step.after.all : (found.size ? step.after.some : step.after.none);
        res({ marks, say: lines, extra: `你主動指出 ${found.size}／${keys.length} 個問題${wrong ? `，誤指 ${wrong} 次` : ""}。紅框是沒被你發現、由稽核員發現的項目。` });
      }
    });
  }

  // ---------- 單元流程 ----------
  function stepBar(cur) {
    const bar = $("#uSteps"); bar.innerHTML = "";
    G.unit.steps.forEach((s, i) => {
      const r = G.rec.steps[i], b = el("span", r ? "done " + r.grade : (i === cur ? "cur" : ""), `<i>${i + 1}</i><em>${esc(s.title)}</em>`);
      b.title = s.title; bar.appendChild(b);
    });
    const n = {}; G.rec.steps.forEach(s => s.marks.forEach(m => { n[m.grade] = (n[m.grade] || 0) + 1; }));
    $("#uNote").innerHTML = `<span title="稽核員筆記">📝</span>` + ["MAJ", "MIN", "OBS", "OFI"].map(g => `<span class="chip ${g}${n[g] ? "" : " off"}">${LABEL[g].slice(0, 2)} ${n[g] || 0}</span>`).join("");
  }
  let runId = 0;
  async function playUnit(u) {
    const my = ++runId;                       // 中途離開時，讓舊流程不再往下跑
    const alive = () => my === runId;
    G.unit = u; G.hints = aud().hints; lineNo = 0; G.rec = { date: today(), aud: aud().name, audKey: S.player.aud, me: me().name, meKey: S.player.sex, steps: [] };
    $("#audSprite").src = aud().img; $("#youSprite").querySelector("img").src = me().img; $("#youSprite").querySelector("span").textContent = me().name;
    show("#scrPlay");
    $("#uTitle").textContent = `單元 ${u.no}｜${u.title}`;
    $("#uPlace").textContent = `📍 ${u.place}`;
    $("#scene").innerHTML = u.scene;
    $("#stage").classList.remove("pick"); $("#timer").hidden = true; $("#toast").hidden = true;
    const sp = u.audStart || [150, 508]; placeAllan(sp[0], sp[1], false);
    act().innerHTML = ""; stepBar(0); syncToggles();
    await say(u.intro); if (!alive()) return;
    for (let i = 0; i < u.steps.length; i++) {
      const st = u.steps[i];
      stepBar(i); clearMarks(); act().innerHTML = "";
      if (st.hot) moveAllan(st.hot);
      await say(st.ask); if (!alive()) return;
      const fn = { choice: doChoice, hotspot: doHotspot, drag: doDrag, multi: doMulti, inspect: doInspect }[st.type];
      const out = await fn(st); if (!alive()) return;
      const grade = out.marks.reduce((g, m) => worse(m.grade, g), "C");
      G.rec.steps.push({ title: st.title, type: st.type, req: st.req || [], grade, marks: out.marks, extra: out.extra || "" });
      stepBar(i + 1);
      const q = aud().quips[grade];
      await say((out.say || []).concat([{ s: "A", t: q[Math.floor(Math.random() * q.length)] }])); if (!alive()) return;
      // 當場判定
      gradeSfx(grade);
      const box = el("div", "panel g-verdictbox");
      box.innerHTML = `<div class="g-vhead"><span class="g-stamp ${grade}">${LABEL[grade]}</span><div><b>${esc(st.title)}</b><div class="muted">查核要求：${esc((st.req || []).join("、"))}　｜　稽核員：${esc(aud().name)}</div></div></div>` +
        out.marks.map(m => `<div class="g-result ${m.grade}">${out.marks.length > 1 ? `<div>${chip(m.grade)} <b>${esc(m.label)}</b></div>` : ""}
          ${m.why ? `<p class="g-coach"><img src="../assets/img/expr/allan_point.webp" alt=""><span><b>Allan 顧問講評：</b>${esc(m.why)}</span></p>` : ""}${m.evidence ? `<p class="muted">🔎 客觀證據：${esc(m.evidence)}</p>` : ""}</div>`).join("") +
        (out.extra ? `<p class="muted">${esc(out.extra)}</p>` : "");
      const nb = el("button", "btn g-next", i + 1 < u.steps.length ? "下一個稽核項目 ▶" : "完成本流程，看稽核報告 ▶"); nb.type = "button";
      box.appendChild(nb); act().innerHTML = ""; act().appendChild(box);
      await new Promise(r => { nb.onclick = r; }); if (!alive()) return;
      sfx("step");
    }
    clearMarks(); act().innerHTML = "";
    await say(u.outro); if (!alive()) return;
    S.results[u.id] = G.rec; save();
    gradeSfx(conclude(G.rec).grade);
    openReport(unitReport(u, G.rec), u);
  }

  // ---------- 判定 ----------
  const allMarks = rec => rec.steps.reduce((a, s) => a.concat(s.marks.map(m => Object.assign({ step: s.title }, m))), []);
  function conclude(rec) {
    const marks = allMarks(rec);
    let g = "C"; marks.forEach(m => { g = worse(m.grade, g); });
    const nMin = marks.filter(m => m.grade === "MIN").length;
    let note = "";
    if (g === "MIN" && nMin >= 3) { g = "MAJ"; note = `本流程累計 ${nMin} 項次要缺失，顯示流程控制系統性失效，綜合判定升級為重大缺失。`; }
    const score = marks.length ? Math.round(marks.reduce((s, m) => s + POINTS[m.grade], 0) / marks.length) : 0;
    return { grade: g, note, score, count: GRADES.reduce((o, k) => (o[k] = marks.filter(m => m.grade === k).length, o), {}) };
  }
  function reqStatus(u, rec) {
    const st = {}; u.reqs.forEach(r => { st[r] = "NA"; });
    rec.steps.forEach(s => s.req.forEach(r => { if (st[r] === "NA") st[r] = "C"; }));
    allMarks(rec).forEach(m => { if (m.grade !== "C" && m.req in st) st[m.req] = worse(m.grade, st[m.req] === "NA" ? "C" : st[m.req]); });
    return st;
  }
  const VERDICT_TEXT = {
    C: "本流程未發現不符合事項，AIMS 於此流程已有效實施。",
    OFI: "本流程符合要求，另提出建議項目供持續改善參考。",
    OBS: "本流程目前符合要求，惟有觀察項目，若未處理可能演變為不符合，將於下次稽核追蹤。",
    MIN: "本流程有次要缺失，受稽方須提出原因分析與矯正措施計畫。",
    MAJ: "本流程有重大缺失，須完成矯正並經追查稽核確認有效後，方可推薦發證。"
  };

  // ---------- 報告 ----------
  // 簽章欄：以圖像代替簽章——左邊受稽方代表，右邊主導稽核員
  const seal = (c, cls) => `<span class="g-seal ${cls}"><img src="${c.img}" alt="${esc(c.name)}"><b>${esc(c.name)}</b></span>`;
  const signBlock = (d, audKeys, meKeys) => `<div class="g-sign">
    <div><span class="g-signlbl">受稽方代表</span>${meKeys.filter(k => PLAYERS[k]).map(k => seal(PLAYERS[k], "me")).join("")}</div>
    <div><span class="g-signlbl">主導稽核員</span>${audKeys.filter(k => AUDITORS[k]).map(k => seal(AUDITORS[k], "aud")).join("")}</div>
    <span class="g-signdate">${esc(d)}</span></div>`;
  const licLine = () => (window.LICENSE && window.licenseText) ? `<p class="g-lic">${esc(window.licenseText())}</p>` : "";
  const ORDER = { MAJ: 0, MIN: 1, OBS: 2, OFI: 3, C: 4 };
  function findingCard(no, m) {
    return `<div class="g-finding ${m.grade}"><div class="hd">${chip(m.grade)}<span>${esc(no)}｜${esc(m.step)}${m.label ? `（${esc(m.label)}）` : ""}</span></div>
      <dl><dt>條文</dt><dd>${esc(m.req)}　${esc(reqTitle(m.req))}</dd>
      <dt>要求事項</dt><dd>${esc(reqText(m.req))}</dd>
      <dt>客觀證據</dt><dd>${esc(m.evidence)}</dd>
      <dt>發現陳述</dt><dd>${esc(m.statement)}</dd>
      ${m.fix ? `<dt>建議方向</dt><dd>${esc(m.fix)}</dd>` : ""}
      ${m.why ? `<dt>判定說明</dt><dd>${esc(m.why)}</dd>` : ""}</dl></div>`;
  }
  function unitReport(u, rec) {
    const c = conclude(rec), st = reqStatus(u, rec), marks = allMarks(rec);
    const finds = marks.filter(m => m.grade !== "C").sort((a, b) => ORDER[a.grade] - ORDER[b.grade]);
    const goods = marks.filter(m => m.grade === "C");
    const clause = u.reqs.filter(r => !r.startsWith("A.")), annex = u.reqs.filter(r => r.startsWith("A."));
    return `
      <div class="g-rhead"><div><h2>流程稽核報告</h2><div class="muted">單元 ${u.no}｜${esc(u.title)}</div></div><div class="g-rno">報告編號 AIMS-S2-U${u.no}-${rec.date.replace(/-/g, "")}</div></div>
      <table class="meta">
        <tr><td>受稽組織</td><td>艾倫普拉斯科技股份有限公司（虛擬）</td><td>稽核類型</td><td>ISO/IEC 42001:2023 第二階段驗證稽核</td></tr>
        <tr><td>稽核地點</td><td>${esc(u.place)}</td><td>稽核日期</td><td>${esc(rec.date)}</td></tr>
        <tr><td>主導稽核員</td><td>${esc(rec.aud)}</td><td>受稽人員</td><td>${esc(rec.me)}（${esc(playerTitle())}）；陪同：Allan Lo 顧問</td></tr>
        <tr><td>稽核準則</td><td colspan="3">${clause.length ? `條文 ${esc(clause.join("、"))}` : ""}${clause.length && annex.length ? "；" : ""}${annex.length ? `附錄 A 控制措施 ${esc(annex.join("、"))}` : ""}</td></tr>
        <tr><td>稽核方法</td><td colspan="3">訪談、文件與紀錄審查、現場觀察（抽樣）</td></tr>
      </table>
      <div class="g-verdict ${c.grade}"><span class="g-stamp ${c.grade}">${LABEL[c.grade]}</span><div><b>本流程稽核結論</b><div>${esc(VERDICT_TEXT[c.grade])}${c.note ? "<br>" + esc(c.note) : ""}</div></div><div class="g-score"><b>${c.score}</b><small>準備度</small></div></div>
      <table class="g-count"><tr><th>重大缺失</th><th>次要缺失</th><th>觀察項目</th><th>建議項目</th><th>符合</th></tr>
        <tr><td>${c.count.MAJ}</td><td>${c.count.MIN}</td><td>${c.count.OBS}</td><td>${c.count.OFI}</td><td>${c.count.C}</td></tr></table>
      <h3>一、條文／控制措施查核結果</h3>
      <table><tr><th style="width:11%">條文</th><th style="width:24%">標題</th><th>要求事項（摘要）</th><th style="width:13%">結果</th></tr>
        ${u.reqs.map(r => `<tr><td>${esc(r)}</td><td>${esc(reqTitle(r))}</td><td class="sm">${esc(reqText(r))}</td><td>${chip(st[r])}</td></tr>`).join("")}</table>
      <h3>二、稽核發現（${finds.length} 項）</h3>
      ${finds.length ? finds.map((m, i) => findingCard(`U${u.no}-${String(i + 1).padStart(2, "0")}`, m)).join("") : "<p>本流程無稽核發現。</p>"}
      <h3>三、符合事項（已查證之證據）</h3>
      ${goods.length ? `<ul>${goods.map(m => `<li><b>${esc(m.step)}${m.label ? "｜" + esc(m.label) : ""}</b>：${esc(m.evidence)}</li>`).join("")}</ul>` : "<p>—</p>"}
      ${u.tips ? `<h3>Allan 顧問的課後叮嚀</h3><div class="g-tips"><img src="../assets/img/expr/allan_point.webp" alt=""><ul>${u.tips.map(t => `<li>${esc(T(t))}</li>`).join("")}</ul></div>` : ""}
      <p class="muted sm">說明：稽核以抽樣方式進行，未發現不符合不代表不存在。次要缺失與重大缺失應依 10.2 進行原因分析並採取矯正措施，於驗證機構規定期限內回覆；本報告之情境、公司與人物皆為教學用虛擬內容。</p>
      ${licLine()}${signBlock(rec.date, [rec.audKey], [rec.meKey])}`;
  }

  function finalReport() {
    const rows = UNITS.map(u => { const r = S.results[u.id]; return { u, r, c: r ? conclude(r) : null }; });
    const done = rows.filter(x => x.r);
    const tot = { MAJ: 0, MIN: 0, OBS: 0, OFI: 0, C: 0 };
    let overall = "C", sum = 0, n = 0;
    done.forEach(x => { GRADES.forEach(k => { tot[k] += x.c.count[k]; }); overall = worse(x.c.grade, overall); const m = allMarks(x.r); sum += m.reduce((s, y) => s + POINTS[y.grade], 0); n += m.length; });
    const score = n ? Math.round(sum / n) : 0;
    let rec, cls;
    if (!done.length) { rec = "尚未稽核任何流程。請回到樓層圖，從大會議室的開場會議開始。"; cls = "NA"; }
    else if (done.length < UNITS.length) { rec = `尚有 ${UNITS.length - done.length} 個流程未稽核，稽核範圍未完整涵蓋，無法做出驗證推薦。請完成其餘流程後再召開結束會議。`; cls = "NA"; }
    else if (overall === "MAJ") { rec = "暫不推薦發證。重大缺失須於驗證機構規定期限內完成原因分析與矯正措施，並經追查稽核確認有效後，方可推薦發證；次要缺失應一併提出矯正措施計畫。"; cls = "MAJ"; }
    else if (overall === "MIN") { rec = "有條件推薦發證。受稽方須於期限內提出次要缺失之原因分析與矯正措施計畫，經主導稽核員審查接受後推薦發證，並於第一次監督稽核確認其有效性。"; cls = "MIN"; }
    else { rec = "推薦發證。AIMS 已依 ISO/IEC 42001:2023 建立、實施並維持，本次稽核未發現不符合事項；觀察項目與建議項目請納入持續改善，將於監督稽核追蹤。"; cls = "C"; }
    const finds = [];
    done.forEach(x => allMarks(x.r).filter(m => m.grade !== "C").forEach(m => finds.push({ u: x.u, m })));
    finds.sort((a, b) => ORDER[a.m.grade] - ORDER[b.m.grade] || a.u.no - b.u.no);
    const covered = new Set(); done.forEach(x => x.u.reqs.forEach(r => covered.add(r)));
    const auds = [...new Set(done.map(x => x.r.aud))].join("、") || aud().name;
    const mes = [...new Set(done.map(x => x.r.me))].join("、") || me().name;
    return `
      <div class="g-rhead"><div><h2>結束會議｜第二階段稽核總報告</h2><div class="muted">ISO/IEC 42001:2023 人工智慧管理系統</div></div><div class="g-rno">報告編號 AIMS-S2-${today().replace(/-/g, "")}</div></div>
      <table class="meta">
        <tr><td>受稽組織</td><td>艾倫普拉斯科技股份有限公司（虛擬）</td><td>驗證範圍</td><td>DocuMind AI 文件智慧處理 SaaS 之設計、開發、提供與維運</td></tr>
        <tr><td>主導稽核員</td><td>${esc(auds)}</td><td>受稽方代表</td><td>${esc(mes)}（${esc(playerTitle())}）；輔導顧問：Allan Lo</td></tr>
        <tr><td>報告日期</td><td>${today()}</td><td>已查核要求</td><td>${covered.size}／${Object.keys(REQS).length} 項（條文 4–10 共 27 項、附錄 A 控制措施 38 項）</td></tr>
      </table>
      <div class="g-verdict ${cls}"><span class="g-stamp ${cls}">${cls === "NA" ? "稽核未完成" : (cls === "C" ? "推薦發證" : cls === "MIN" ? "有條件推薦" : "暫不推薦")}</span><div><b>驗證推薦結論</b><div>${esc(rec)}</div></div>${n ? `<div class="g-score"><b>${score}</b><small>整體準備度</small></div>` : ""}</div>
      <h3>一、各流程稽核結論</h3>
      <table><tr><th style="width:7%">單元</th><th>流程</th><th style="width:15%">地點</th><th style="width:14%">結論</th><th>重大</th><th>次要</th><th>觀察</th><th>建議</th><th>準備度</th></tr>
        ${rows.map(x => `<tr><td>${x.u.no}</td><td>${esc(x.u.title)}${x.r ? `<div class="muted sm">稽核員：${esc(x.r.aud)}</div>` : ""}</td><td>${esc(x.u.place)}</td><td>${chip(x.c ? x.c.grade : "NA")}</td>${x.c ? `<td>${x.c.count.MAJ}</td><td>${x.c.count.MIN}</td><td>${x.c.count.OBS}</td><td>${x.c.count.OFI}</td><td>${x.c.score}</td>` : "<td>–</td><td>–</td><td>–</td><td>–</td><td>–</td>"}</tr>`).join("")}
        <tr><th colspan="4">合計</th><th>${tot.MAJ}</th><th>${tot.MIN}</th><th>${tot.OBS}</th><th>${tot.OFI}</th><th>${n ? score : "–"}</th></tr></table>
      <h3>二、稽核發現彙總（${finds.length} 項）</h3>
      ${finds.length ? `<table><tr><th style="width:12%">等級</th><th style="width:9%">單元</th><th style="width:10%">條文</th><th>發現陳述</th></tr>
        ${finds.map(x => `<tr><td>${chip(x.m.grade)}</td><td>U${x.u.no}</td><td>${esc(x.m.req)}</td><td>${esc(x.m.statement)}</td></tr>`).join("")}</table>` : `<p>${done.length ? "無稽核發現。" : "—"}</p>`}
      <h3>三、後續事項</h3>
      <ul><li>重大缺失、次要缺失：依 10.2 進行原因分析、採取矯正措施並確認有效性，於驗證機構規定期限內回覆。</li>
        <li>觀察項目、建議項目：納入持續改善（10.1），並作為下次管理審查（9.3）之輸入。</li>
        <li>證書有效期 3 年；發證後每年監督稽核，第 3 年重新驗證。</li>
        <li>稽核以抽樣方式進行，未發現不符合不代表不存在；受稽方仍應持續自我查核。</li></ul>
      <p class="muted sm">本報告為教學用模擬內容，情境、公司與人物皆為虛擬，不代表任何實際驗證結果。</p>
      ${licLine()}${signBlock(today(), done.length ? [...new Set(done.map(x => x.r.audKey))] : [S.player.aud], done.length ? [...new Set(done.map(x => x.r.meKey))] : [S.player.sex])}`;
  }

  const doPrint = () => { document.body.classList.add("printing"); window.print(); };
  function openReport(html, unit, standalone) {
    const m = $("#modal"), r = $("#report");
    r.innerHTML = html;
    const btns = el("div", "g-rbtns");
    const add = (cls, txt, fn) => { const b = el("button", cls, txt); b.type = "button"; b.onclick = fn; btns.appendChild(b); return b; };
    if (standalone) {
      // 由嵌入框另開的「可列印報告」分頁：只有報告本身
      add("btn", "🖨 列印／存成 PDF", doPrint);
      r.appendChild(btns); m.hidden = false; m.classList.add("standalone");
      return;
    }
    if (window.COURSE_EMBEDDED) {
      // 嵌在其他網站（如 Google 協作平台）時不能直接列印：把報告資料帶到新分頁再列印
      const data = { player: S.player, unit: unit ? unit.id : null, results: unit ? { [unit.id]: S.results[unit.id] } : S.results };
      const a = el("a", "btn", "🖨 開啟可列印的報告（新分頁）");
      a.href = location.pathname + "#report=" + window.coursePack(data); a.target = "_blank"; a.rel = "noopener";
      btns.appendChild(a);
    } else add("btn", "🖨 列印／存成 PDF", doPrint);
    if (unit) {
      const nx = UNITS.find(x => x.no > unit.no && !S.results[x.id]);
      if (nx) add("btn pink", `下一站：${nx.place} ▶`, () => { m.hidden = true; playUnit(nx); });
      else if (UNITS.every(x => S.results[x.id])) add("btn pink", "召開結束會議 ▶", () => openReport(finalReport(), null));
      add("btn soft", "↺ 重新稽核本流程", () => { m.hidden = true; playUnit(unit); });
    }
    add("btn soft", "回到樓層圖", () => { m.hidden = true; renderMap(); show("#scrMap"); });
    r.appendChild(btns);
    m.hidden = false; m.scrollTop = 0;
  }
  window.addEventListener("afterprint", () => document.body.classList.remove("printing"));

  // ---------- 樓層地圖 ----------
  const ROOMS = {
    meeting: [20, 20, 300, 190], risk: [332, 20, 200, 190], legal: [544, 20, 200, 190], hr: [756, 20, 224, 190],
    dev: [20, 300, 380, 240], dc: [412, 300, 220, 240], cs: [644, 300, 190, 240], qa: [846, 300, 134, 240]
  };
  function furniture(room, x, y, w, h) {
    const f = [], desk = (dx, dy) => `<rect x="${x + dx}" y="${y + dy + 16}" width="54" height="30" rx="4" fill="#c99a6b"/><rect x="${x + dx + 13}" y="${y + dy}" width="28" height="19" rx="3" fill="#1d2433"/><rect class="screen" x="${x + dx + 15}" y="${y + dy + 2}" width="24" height="14" fill="#3fa9f5"/>`;
    if (room === "meeting") {
      f.push(`<rect x="${x + 60}" y="${y + 86}" width="${w - 120}" height="54" rx="27" fill="#c99a6b"/>`);
      for (let i = 0; i < 5; i++) f.push(`<circle cx="${x + 78 + i * 36}" cy="${y + 76}" r="8" fill="#5b6475"/><circle cx="${x + 78 + i * 36}" cy="${y + 150}" r="8" fill="#5b6475"/>`);
      f.push(`<rect x="${x + 12}" y="${y + 64}" width="8" height="96" fill="#fff" stroke="#9aa6bc"/>`);
    } else if (room === "dc") {
      for (let i = 0; i < 4; i++) {
        f.push(`<rect x="${x + 24 + i * 46}" y="${y + 60}" width="34" height="130" rx="3" fill="#2b3245"/>`);
        for (let j = 0; j < 6; j++) f.push(`<circle class="blink" style="animation-delay:${((i * 3 + j) % 7) * .17}s" cx="${x + 33 + i * 46}" cy="${y + 74 + j * 19}" r="3" fill="${(i + j) % 3 ? "#4cd18b" : "#ffb84d"}"/>`);
      }
      f.push(`<g class="spin" style="transform-origin:${x + w - 26}px ${y + 34}px"><path d="M${x + w - 26} ${y + 22} v24 M${x + w - 38} ${y + 34} h24" stroke="#7b869b" stroke-width="4" stroke-linecap="round"/></g>`);
    } else if (room === "dev") {
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) f.push(desk(34 + i * 112, 70 + j * 76));
      f.push(`<path class="flow" d="M${x + 40} ${y + 52} h${w - 80}" stroke="#3157d5" stroke-width="3" fill="none"/>`);
    } else if (room === "qa") {
      f.push(desk(40, 80), `<rect x="${x + 22}" y="${y + 150}" width="90" height="40" rx="4" fill="#fff" stroke="#9aa6bc"/><polyline class="flow" points="${x + 30},${y + 180} ${x + 52},${y + 168} ${x + 74},${y + 174} ${x + 100},${y + 158}" fill="none" stroke="#2e9e5b" stroke-width="3"/>`);
    } else {
      const n = room === "hr" ? 3 : 2;
      for (let i = 0; i < n; i++) f.push(desk(22 + i * 64, 76));
      f.push(`<rect x="${x + w - 38}" y="${y + 52}" width="24" height="70" rx="2" fill="#8a6b4a"/>`);
      if (room === "cs") f.push(`<circle class="pulse" cx="${x + w / 2}" cy="${y + 176}" r="18" fill="#ff5c80"/><text x="${x + w / 2}" y="${y + 182}" text-anchor="middle" font-size="16" fill="#fff">☎</text>`);
      if (room === "legal") f.push(`<text class="float" x="${x + 40}" y="${y + 176}" font-size="30">⚖️</text>`);
      if (room === "risk") f.push(`<g>${[0, 1, 2].map(i => [0, 1, 2].map(j => `<rect x="${x + 26 + i * 18}" y="${y + 140 + j * 16}" width="16" height="14" fill="${["#2e9e5b", "#e8961e", "#e0563b"][Math.min(2, i + (2 - j) > 2 ? 2 : i + (2 - j) > 1 ? 1 : 0)]}"/>`).join("")).join("")}</g>`);
    }
    return f.join("");
  }
  function renderMap() {
    const next = UNITS.find(u => !S.results[u.id]);
    const parts = [`<svg viewBox="0 0 1000 560" role="img" aria-label="艾倫普拉斯科技辦公室平面圖" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
      <rect width="1000" height="560" fill="#eef2f8"/><rect x="10" y="218" width="980" height="74" fill="#dfe6f1"/>
      <path class="flow" d="M30 255 H970" stroke="#c3cee0" stroke-width="3" fill="none"/>
      <text x="500" y="262" text-anchor="middle" font-size="17" fill="#7b869b" letter-spacing="10">走道　·　電梯與大廳 →</text>`];
    UNITS.forEach(u => {
      const b = ROOMS[u.room]; if (!b) return;
      const [x, y, w, h] = b, r = S.results[u.id], g = r ? conclude(r).grade : null, col = g ? COLOR[g] : "#9aa6bc";
      parts.push(`<g class="room${next && next.id === u.id ? " next" : ""}" tabindex="0" role="button" data-u="${u.id}" aria-label="單元 ${u.no} ${esc(u.place)}：${esc(u.title)}${g ? "，結論 " + LABEL[g] : ""}">
        <rect class="fl" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fffdf8" stroke="${col}" stroke-width="${r ? 5 : 3}"/>
        ${furniture(u.room, x, y, w, h)}
        <circle cx="${x + 24}" cy="${y + 24}" r="16" fill="${r ? col : "#1f4fd1"}"/><text x="${x + 24}" y="${y + 30}" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">${u.no}</text>
        <text x="${x + 48}" y="${y + 30}" font-size="${w < 160 ? 14 : 16}" font-weight="800" fill="#1d2433">${esc(u.place)}</text>
        ${r ? `<rect x="${x + w - 96}" y="${y + h - 34}" width="88" height="26" rx="13" fill="${col}"/><text x="${x + w - 52}" y="${y + h - 16}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#fff">${LABEL[g]}</text>`
          : `<text x="${x + w - 12}" y="${y + h - 14}" text-anchor="end" font-size="13" fill="#7b869b">開始稽核 ▶</text>`}
        ${next && next.id === u.id ? `<image class="float" href="${aud().face}" x="${x + w - 62}" y="${y + 6}" width="52" height="52"/>` : ""}
      </g>`);
    });
    parts.push("</svg>");
    $("#mapBox").innerHTML = parts.join("");
    $("#mapBox").querySelectorAll(".room").forEach(g => {
      const go = () => playUnit(UNITS.find(u => u.id === g.dataset.u));
      g.addEventListener("click", go); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    const list = $("#mapList"); list.innerHTML = "";
    UNITS.forEach(u => {
      const r = S.results[u.id];
      const b = el("button", r ? "done" : "", `<b>${u.no}. ${esc(u.place)}</b><span>${esc(u.title)}</span><small>${esc(u.reqs.join("、"))}</small>${r ? chip(conclude(r).grade) : `<span class="chip NA">尚未稽核</span>`}`);
      b.type = "button"; b.onclick = () => playUnit(u); list.appendChild(b);
    });
    const nDone = UNITS.filter(u => S.results[u.id]).length;
    $("#btnFinal").textContent = `📋 結束會議（總報告）${nDone}／${UNITS.length}`;
    $("#mapWho").innerHTML = `<img src="${me().face}" alt=""><span>你：<b>${me().name}</b></span><img src="${aud().face}" alt=""><span>稽核員：<b>${aud().name}</b>（${aud().tag.split("｜")[0]}）</span><img src="../assets/img/expr/allan_smile.webp" alt=""><span>顧問：<b>Allan Lo</b></span>`;
  }

  // ---------- 啟動 ----------
  const pick = { sex: (S.player && S.player.sex) || "", aud: (S.player && S.player.aud) || "" };
  function renderPick() {
    $("#pickMe").innerHTML = Object.entries(PLAYERS).map(([k, p]) =>
      `<button type="button" class="g-pick${pick.sex === k ? " on" : ""}" data-kind="sex" data-k="${k}" aria-pressed="${pick.sex === k}"><img src="${p.img}" alt=""><b>${p.name}</b><small>AIMS 管理代表（${k === "m" ? "男" : "女"}）</small></button>`).join("");
    $("#pickAud").innerHTML = Object.entries(AUDITORS).map(([k, a]) =>
      `<button type="button" class="g-pick${pick.aud === k ? " on" : ""}" data-kind="aud" data-k="${k}" aria-pressed="${pick.aud === k}"><img src="${a.img}" alt=""><b>${a.name}</b><em>${a.tag}</em><small>${a.desc}</small></button>`).join("");
    $("#btnStart").disabled = !(pick.sex && pick.aud);
    $("#btnStart").textContent = pick.sex && pick.aud ? `${PLAYERS[pick.sex].name}，迎接${AUDITORS[pick.aud].name} ▶` : "請先選擇角色與稽核員";
  }
  $("#scrStart").addEventListener("click", e => {
    const b = e.target.closest(".g-pick"); if (!b) return;
    pick[b.dataset.kind] = b.dataset.k; sfx("step"); renderPick();
  });
  $("#btnStart").onclick = () => {
    if (!(pick.sex && pick.aud)) return;
    S.player = { sex: pick.sex, aud: pick.aud };
    save(); sfx("good"); renderMap(); show("#scrMap");
  };
  $("#btnRole").onclick = () => { renderPick(); show("#scrStart"); };
  renderPick();
  $("#btnBack").onclick = async () => {
    if (!(await uiConfirm("要離開這個流程、回到樓層圖嗎？\n本流程目前的作答不會保存。", "回樓層圖", "繼續稽核"))) return;
    runId++; advance = null; clearInterval(typing); voice.pause();
    renderMap(); show("#scrMap");
  };
  $("#btnFinal").onclick = () => openReport(finalReport(), null);
  $("#btnReset").onclick = async () => { if (await uiConfirm("要清除所有稽核結果、全部重來嗎？", "全部重來", "取消")) { S.results = {}; save(); renderMap(); } };
  $("#modal").addEventListener("click", e => { if (e.target.id === "modal" && !$("#modal").classList.contains("standalone")) { $("#modal").hidden = true; if (!$("#scrPlay").hidden) { renderMap(); show("#scrMap"); } } });
  syncToggles();
  window.AUDIT_GAME = { units: UNITS, conclude, reqStatus, state: () => S, play: id => playUnit(UNITS.find(u => u.id === id)) };
  if (!UNITS.length) return;
  if (location.hash.indexOf("#report=") === 0) {
    // 可列印報告模式：資料來自網址，不讀也不寫瀏覽器暫存
    try {
      const d = window.courseUnpack(location.hash.slice(8));
      S = { player: d.player, results: d.results || {}, opts: S.opts };
      const u = d.unit && UNITS.find(x => x.id === d.unit);
      document.body.classList.add("report-only");
      openReport(u ? unitReport(u, S.results[u.id]) : finalReport(), null, true);
      window.addEventListener("load", () => setTimeout(doPrint, 500));
      return;
    } catch (e) { location.hash = ""; }
  }
  const jump = QS.get("unit") && UNITS.find(u => u.id === QS.get("unit"));
  if (jump) { S.player = S.player || { sex: QS.get("sex") || "m", aud: QS.get("aud") || "fair" }; playUnit(jump); }
  else if (S.player && Object.keys(S.results).length) { renderMap(); show("#scrMap"); }
})();
