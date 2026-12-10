/* 課程章節表（文字教材、互動影音、首頁共用） */
window.COURSE = {
  title: "ISO/IEC 42001:2023 人工智慧管理系統",
  subtitle: "標準詳解 × 管理案例 × 稽核實務",
  chapters: [
    { id: "ch00", group: "課程導覽", title: "課程導覽：為什麼需要 ISO 42001？AI 治理與法規趨勢", short: "課程導覽與 AI 治理趨勢" },
    { id: "ch01", group: "標準基礎", title: "標準架構、適用範圍與用語定義（條文 1–3）", short: "標準架構與用語定義" },
    { id: "ch02", group: "條文詳解", title: "條文 4：組織全景與 AI 角色定位", short: "條文 4 組織全景" },
    { id: "ch03", group: "條文詳解", title: "條文 5：領導作為與人工智慧政策", short: "條文 5 領導作為" },
    { id: "ch04", group: "條文詳解", title: "條文 6.1.1–6.1.3：AI 風險評鑑、風險處理與適用性聲明", short: "條文 6 風險評鑑與 SoA" },
    { id: "ch05", group: "條文詳解", title: "條文 6.1.4、6.2、6.3：AI 系統衝擊評鑑、AI 目標與變更規劃", short: "條文 6 衝擊評鑑與目標" },
    { id: "ch06", group: "條文詳解", title: "條文 7：支援（資源、能力、認知、溝通、文件化資訊）", short: "條文 7 支援" },
    { id: "ch07", group: "條文詳解", title: "條文 8：運作", short: "條文 8 運作" },
    { id: "ch08", group: "條文詳解", title: "條文 9：績效評估（監督量測、內部稽核、管理審查）", short: "條文 9 績效評估" },
    { id: "ch09", group: "條文詳解", title: "條文 10：改善（持續改善、不符合事項與矯正措施）", short: "條文 10 改善" },
    { id: "ch10", group: "附錄 A/B 控制措施", title: "附錄 A/B（一）：A.2 政策、A.3 內部組織、A.4 資源、A.5 衝擊評鑑", short: "A.2–A.5 控制措施" },
    { id: "ch11", group: "附錄 A/B 控制措施", title: "附錄 A/B（二）：A.6 人工智慧系統生命週期", short: "A.6 AI 生命週期" },
    { id: "ch12", group: "附錄 A/B 控制措施", title: "附錄 A/B（三）：A.7 資料、A.8 關注方資訊、A.9 使用、A.10 第三方與客戶", short: "A.7–A.10 控制措施" },
    { id: "ch13", group: "整合與導入", title: "附錄 C/D、與 ISO 27001/27701/9001 整合及導入路徑", short: "附錄 C/D 與整合導入" },
    { id: "ch14", group: "管理案例", title: "管理案例集：六大產業 AIMS 實戰", short: "六大產業管理案例" },
    { id: "ch15", group: "稽核實務", title: "稽核實務（一）：驗證流程、ISO/IEC 42006 與稽核技巧", short: "驗證流程與稽核技巧" },
    { id: "ch16", group: "稽核實務", title: "稽核實務（二）：常見不符合事項、開立寫法與稽核檢查表", short: "常見不符合與檢查表" },
    { id: "ch17", group: "總複習", title: "總複習與課後測驗說明", short: "總複習與測驗說明" }
  ]
};

/* 學習進度（僅存在學員自己的瀏覽器） */
window.Progress = {
  key: "iso42001-progress-v1",
  load() {
    try { return JSON.parse(localStorage.getItem(this.key)) || {}; } catch (e) { return {}; }
  },
  save(p) {
    try { localStorage.setItem(this.key, JSON.stringify(p)); } catch (e) { /* 私密模式等情況忽略 */ }
  },
  mark(id, kind) {
    const p = this.load();
    p[id] = p[id] || {};
    p[id][kind] = true;
    this.save(p);
  },
  get(id) { return this.load()[id] || {}; }
};

/* 授權資訊顯示（公開版 COURSE_LICENSE = null，不顯示任何授權資訊）
 * 授權版會在：頁首授權標籤、首頁「○○ 內部教育訓練專用」、每頁頁尾、結業證書與解答頁顯示授權公司；
 * 授權到期或網站不在授權網域時，頁面頂端顯示紅色提醒。 */
(function () {
  const L = window.COURSE_LICENSE;
  const LIC = (L && L.company) ? L : null;
  window.LICENSE = LIC;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  window.licenseText = function () {
    if (!LIC) return "";
    const who = LIC.company + (LIC.dept ? " " + LIC.dept : "");
    const period = (LIC.start || LIC.end) ? `授權期間 ${LIC.start || ""}${LIC.end ? " ～ " + LIC.end : " 起"}` : "";
    const meta = [LIC.no ? `授權編號 ${LIC.no}` : "", period].filter(Boolean).join("，");
    return `本教材經授權供「${who}」${LIC.note || "內部教育訓練使用"}${meta ? `（${meta}）` : ""}。未經授權，請勿轉載、複製或對外公開。`;
  };
  if (!LIC) return;
  function warnings() {
    const w = [], today = new Date().toISOString().slice(0, 10);
    if (LIC.end && today > LIC.end) w.push(`本教材授權已於 ${LIC.end} 到期，請洽 Allan Lo顧問（www.123hi.org）續約。`);
    const host = location.hostname;
    if (LIC.domains && LIC.domains.length && host && !/^(localhost|127\.|\[::1\])/.test(host) &&
        !LIC.domains.some(d => host === d || host.endsWith("." + d)))
      w.push(`此網站（${host}）不在授權網域內，請洽 Allan Lo顧問（www.123hi.org）。`);
    return w;
  }
  function apply() {
    const warns = warnings();
    if (warns.length) {
      const b = document.createElement("div");
      b.className = "lic-warn"; b.textContent = warns.join(" ");
      document.body.insertBefore(b, document.body.firstChild);
    }
    const logo = document.querySelector(".topbar .logo");
    if (logo) {
      const tag = document.createElement("span");
      tag.className = "lic-badge"; tag.title = window.licenseText();
      tag.textContent = "授權：" + LIC.company;
      logo.insertAdjacentElement("afterend", tag);
    }
    document.querySelectorAll("[data-lic-company]").forEach(el => {
      el.textContent = LIC.company + (LIC.dept ? " " + LIC.dept : "") + "　內部教育訓練專用"; el.hidden = false;
    });
    const foot = document.querySelector("footer.site");
    if (foot) {
      const d = document.createElement("div");
      d.className = "lic-line"; d.innerHTML = esc(window.licenseText());
      foot.insertBefore(d, foot.firstChild);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
})();

/* 頁面內的確認／提示視窗
 * 課程被嵌在其他網站（例如 Google 協作平台）的框架裡時，瀏覽器會擋掉 alert()／confirm()，
 * 按鈕看起來就像沒反應，所以一律改用頁面內的視窗。
 * uiConfirm(訊息, 確定鈕文字, 取消鈕文字) → Promise<boolean>；uiAlert(訊息) → Promise */
(function () {
  // 視窗出現在最後一次點擊的位置附近：嵌入框很高時，置中的視窗可能落在看不到的地方
  var lastY = null;
  document.addEventListener("pointerdown", function (e) { lastY = e.clientY; }, true);
  function dialog(msg, okText, cancelText) {
    return new Promise(function (resolve) {
      var back = document.createElement("div");
      back.className = "ui-dialog-back";
      back.innerHTML = '<div class="ui-dialog" role="alertdialog" aria-modal="true"><p></p><div class="ui-dialog-btns"></div></div>';
      back.querySelector("p").textContent = msg;
      var btns = back.querySelector(".ui-dialog-btns");
      function close(v) { document.removeEventListener("keydown", onKey, true); back.remove(); resolve(v); }
      function onKey(e) { if (e.key === "Escape") { e.stopPropagation(); close(false); } }
      if (cancelText) { var c = document.createElement("button"); c.type = "button"; c.className = "btn soft"; c.textContent = cancelText; c.onclick = function () { close(false); }; btns.appendChild(c); }
      var ok = document.createElement("button"); ok.type = "button"; ok.className = "btn"; ok.textContent = okText || "確定"; ok.onclick = function () { close(true); }; btns.appendChild(ok);
      back.addEventListener("click", function (e) { if (e.target === back) close(false); });
      document.addEventListener("keydown", onKey, true);
      document.body.appendChild(back);
      if (lastY != null) {
        var box = back.firstChild, h = box.offsetHeight;
        back.style.alignItems = "flex-start";
        box.style.marginTop = Math.max(8, Math.min(window.innerHeight - h - 24, lastY - h / 2)) + "px";
      }
      ok.focus({ preventScroll: true });
    });
  }
  window.uiConfirm = function (msg, okText, cancelText) { return dialog(msg, okText || "確定", cancelText || "取消"); };
  window.uiAlert = function (msg) { return dialog(msg, "知道了", ""); };

  // 被嵌在其他網站時，在導覽列加一個「另開視窗」連結（列印、全螢幕在嵌入框裡可能被限制）
  var embedded = false;
  try { embedded = window.self !== window.top; } catch (e) { embedded = true; }
  window.COURSE_EMBEDDED = embedded;
  // 嵌入框裡不能列印、可能也不能下載，而且新分頁讀不到嵌入框裡的暫存資料，
  // 所以把要帶過去的資料打包進網址的 # 後面，由新分頁（不受限制）負責列印與下載。
  window.coursePack = function (o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  window.courseUnpack = function (s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return JSON.parse(decodeURIComponent(escape(atob(s)))); };
  if (embedded) {
    var addLink = function () {
      var nav = document.querySelector(".topbar nav"); if (!nav) return;
      var a = document.createElement("a");
      a.href = location.href; a.target = "_blank"; a.rel = "noopener"; a.textContent = "↗ 另開視窗"; a.title = "在新分頁開啟本頁（畫面較大，列印也較穩定）";
      nav.appendChild(a);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addLink); else addLink();
  }
})();
