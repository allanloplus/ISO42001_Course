/* 單元 1｜大會議室：開場會議—組織全景、領導與 AI 政策
 * 查核：4.1、4.2、4.3、4.4、5.1、5.2、5.3、A.2.2、A.2.3、A.2.4、A.3.2 */
(window.AUDIT_UNITS = window.AUDIT_UNITS || []).push({
  id: "u1", no: 1,
  title: "開場會議：組織全景、領導與 AI 政策",
  place: "大會議室",
  room: "meeting",
  reqs: ["4.1", "4.2", "4.3", "4.4", "5.1", "5.2", "5.3", "A.2.2", "A.2.3", "A.2.4", "A.3.2"],
  audStart: [150, 508],
  scene: `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <linearGradient id="u1-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc9ff"/><stop offset="1" stop-color="#e3f4ff"/></linearGradient>
    <linearGradient id="u1-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcc6a2"/><stop offset="1" stop-color="#c7aa7e"/></linearGradient>
    <linearGradient id="u1-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f5fb"/><stop offset="1" stop-color="#e2e9f4"/></linearGradient>
  </defs>
  <rect width="960" height="402" fill="url(#u1-wall)"/>
  <rect y="402" width="960" height="138" fill="url(#u1-floor)"/>
  <rect y="394" width="960" height="10" fill="#c3cfe2"/>
  <g stroke="#b99a6c" stroke-width="2" opacity=".45"><line x1="0" y1="446" x2="960" y2="446"/><line x1="0" y1="492" x2="960" y2="492"/></g>
  <text x="480" y="26" text-anchor="middle" font-size="13" fill="#8a96ab" letter-spacing="6">艾倫普拉斯科技　6F　大會議室</text>

  <!-- 窗外街景 -->
  <rect x="24" y="48" width="170" height="160" rx="6" fill="url(#u1-sky)" stroke="#8494ad" stroke-width="6"/>
  <g fill="#7b90b6"><rect x="34" y="128" width="28" height="78"/><rect x="66" y="102" width="24" height="104"/><rect x="94" y="140" width="30" height="66"/><rect x="128" y="92" width="26" height="114"/><rect x="158" y="132" width="28" height="74"/></g>
  <g fill="#ffe9a3"><rect class="blink" x="72" y="112" width="6" height="6"/><rect x="134" y="104" width="6" height="6"/><rect class="blink" style="animation-delay:.5s" x="140" y="136" width="6" height="6"/><rect x="100" y="150" width="6" height="6"/></g>
  <g class="slide"><ellipse cx="60" cy="70" rx="20" ry="9" fill="#fff" opacity=".9"/><ellipse cx="76" cy="64" rx="14" ry="8" fill="#fff" opacity=".9"/></g>
  <line x1="109" y1="48" x2="109" y2="208" stroke="#8494ad" stroke-width="5"/>

  <!-- AI 治理組織圖 -->
  <g data-hot="orgchart" data-label="AI 治理組織圖（RACI）">
    <rect x="210" y="56" width="104" height="150" rx="6" fill="#fff" stroke="#3157d5" stroke-width="3"/>
    <text x="262" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#3157d5">AI 治理組織</text>
    <rect x="240" y="86" width="44" height="18" rx="4" fill="#3157d5"/><text x="262" y="99" text-anchor="middle" font-size="9" fill="#fff">治理委員會</text>
    <g stroke="#3157d5" stroke-width="2" fill="none"><path d="M262 104 v10 M228 114 h68 M228 114 v8 M262 114 v8 M296 114 v8"/></g>
    <g fill="#a9c4ff"><rect x="216" y="122" width="26" height="14" rx="3"/><rect x="249" y="122" width="26" height="14" rx="3"/><rect x="282" y="122" width="26" height="14" rx="3"/><rect x="216" y="146" width="26" height="14" rx="3"/><rect x="249" y="146" width="26" height="14" rx="3"/><rect x="282" y="146" width="26" height="14" rx="3"/></g>
    <g font-size="7" fill="#1d2433" text-anchor="middle"><text x="229" y="132">管代</text><text x="262" y="132">研發</text><text x="295" y="132">法遵</text><text x="229" y="156">維運</text><text x="262" y="156">客成</text><text x="295" y="156">採購</text></g>
    <text x="262" y="186" text-anchor="middle" font-size="10" fill="#5b6475">RACI 表 v1.3</text>
  </g>

  <!-- 白板：全景分析 -->
  <g data-hot="whiteboard" data-label="白板：AIMS 全景分析">
    <rect x="330" y="46" width="250" height="168" rx="6" fill="#fff" stroke="#9aa6bc" stroke-width="5"/>
    <text x="455" y="70" text-anchor="middle" font-size="15" font-weight="800" fill="#1d2433">AIMS 全景分析（4.1）</text>
    <line x1="455" y1="80" x2="455" y2="166" stroke="#d3dbe8" stroke-width="2"/>
    <text x="394" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#0f8b8d">外部議題</text>
    <text x="516" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#d6532f">內部議題</text>
    <g font-size="10" fill="#3a4256"><text x="342" y="114">・AI 基本法／EU AI Act</text><text x="342" y="130">・金融客戶要求 42001</text><text x="342" y="146">・雲語 AI 模型更版</text><text x="466" y="114">・雙週快速發布</text><text x="466" y="130">・資料科學人力吃緊</text><text x="466" y="146">・已有 ISO 27001</text></g>
    <rect x="342" y="172" width="226" height="26" rx="5" fill="#e3f6ea"/>
    <text x="455" y="189" text-anchor="middle" font-size="11" font-weight="800" fill="#23804a">氣候變遷：相關（GPU 耗電）→ 已訂能耗目標</text>
    <rect x="352" y="214" width="206" height="7" rx="2" fill="#9aa6bc"/>
    <rect x="372" y="209" width="22" height="6" fill="#e0563b"/><rect x="400" y="209" width="22" height="6" fill="#3157d5"/>
  </g>

  <!-- 投影幕：議程 -->
  <g data-hot="screen" data-label="投影幕：稽核議程">
    <rect x="598" y="38" width="196" height="8" rx="4" fill="#5b6475"/>
    <rect class="screen" x="606" y="46" width="180" height="150" fill="#173a7c"/>
    <text x="696" y="72" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">第二階段稽核議程</text>
    <g font-size="11" fill="#cfe0ff"><text x="620" y="96">09:00　開場會議</text><text x="620" y="116">09:30　風險／衝擊評鑑</text><text x="620" y="136">11:00　人資與文件</text><text x="620" y="156">13:30　研發、機房、客成</text><text x="620" y="176">16:30　品保與結束會議</text></g>
    <rect class="blink" x="770" y="180" width="8" height="10" fill="#7aa2ff"/>
  </g>

  <!-- 牆上的 AI 政策海報（舊版） -->
  <g data-hot="poster" data-label="牆上的 AI 政策海報">
    <rect x="812" y="42" width="122" height="160" rx="4" fill="#fffdf5" stroke="#c9a227" stroke-width="5"/>
    <text x="873" y="68" text-anchor="middle" font-size="15" font-weight="800" fill="#1d2433">AI 政策</text>
    <rect x="838" y="76" width="70" height="16" rx="8" fill="#ffe3dd"/><text x="873" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="#c8402a">v1.0｜2025-02</text>
    <g font-size="10" fill="#3a4256"><text x="826" y="112">一、當責與透明</text><text x="826" y="130">二、公平不歧視</text><text x="826" y="148">三、隱私與資安</text><text x="826" y="166">四、人為監管</text><text x="826" y="184">五、持續改善</text></g>
  </g>

  <!-- ISO 27001 證書 -->
  <g data-hot="cert" data-label="ISO/IEC 27001 證書">
    <rect x="826" y="222" width="94" height="68" rx="3" fill="#fffdf2" stroke="#8a6b4a" stroke-width="4"/>
    <text x="873" y="246" text-anchor="middle" font-size="10" font-weight="800" fill="#8a6b4a">ISO/IEC 27001</text>
    <text x="873" y="260" text-anchor="middle" font-size="8" fill="#8a6b4a">資訊安全管理系統</text>
    <circle class="pulse" cx="873" cy="276" r="7" fill="#c9a227"/>
  </g>

  <!-- 文件櫃 -->
  <g data-hot="cabinet" data-label="文件櫃：AIMS 手冊、範圍文件、關注方清冊、政策對照表">
    <rect x="22" y="236" width="172" height="164" rx="4" fill="#8a6b4a"/>
    <rect x="30" y="244" width="156" height="70" fill="#6f5437"/><rect x="30" y="322" width="156" height="70" fill="#6f5437"/>
    <g><rect x="36" y="250" width="26" height="60" fill="#3157d5"/><rect x="65" y="250" width="26" height="60" fill="#0f8b8d"/><rect x="94" y="250" width="26" height="60" fill="#e8961e"/><rect x="123" y="250" width="26" height="60" fill="#ff5c80"/><rect x="152" y="256" width="28" height="54" fill="#f3f5f9"/></g>
    <g font-size="9" font-weight="700" fill="#fff"><text transform="translate(53 306) rotate(-90)">AIMS 手冊</text><text transform="translate(82 306) rotate(-90)">範圍文件</text><text transform="translate(111 306) rotate(-90)">關注方清冊</text><text transform="translate(140 306) rotate(-90)">政策對照表</text></g>
    <g><rect x="36" y="328" width="60" height="58" fill="#c8d3e4"/><rect x="100" y="328" width="24" height="58" fill="#7a5af8"/><rect x="127" y="328" width="24" height="58" fill="#2e9e5b"/></g>
    <g font-size="9" font-weight="700" fill="#fff"><text transform="translate(116 382) rotate(-90)">流程地圖</text><text transform="translate(143 382) rotate(-90)">審查紀錄</text></g>
  </g>

  <!-- 咖啡機 -->
  <g data-hot="coffee" data-label="咖啡機">
    <rect x="212" y="300" width="74" height="100" fill="#a77d55"/>
    <rect x="222" y="246" width="54" height="56" rx="6" fill="#2b3245"/>
    <rect class="blink" x="232" y="256" width="34" height="12" rx="3" fill="#4cd18b"/>
    <rect x="241" y="282" width="16" height="16" rx="3" fill="#fff"/>
    <path class="float" d="M245 278 q4 -8 0 -14 M253 278 q4 -8 0 -14" stroke="#b9c4d6" stroke-width="2" fill="none"/>
  </g>

  <!-- 會議桌 -->
  <path d="M300 368 L700 368 L740 430 L260 430 Z" fill="#b5875a"/>
  <rect x="260" y="430" width="480" height="12" fill="#8f6640"/>
  <g fill="#5b6475"><rect x="318" y="338" width="36" height="30" rx="8"/><rect x="398" y="338" width="36" height="30" rx="8"/><rect x="566" y="338" width="36" height="30" rx="8"/><rect x="646" y="338" width="36" height="30" rx="8"/></g>
  <g data-hot="laptop" data-label="筆電：文件管理系統">
    <rect x="330" y="378" width="76" height="42" rx="3" fill="#2b3245"/><rect class="screen" x="335" y="383" width="66" height="30" fill="#7aa2ff"/>
    <g stroke="#fff" stroke-width="2"><line x1="342" y1="392" x2="386" y2="392"/><line x1="342" y1="400" x2="376" y2="400"/></g>
    <rect x="322" y="420" width="92" height="6" rx="3" fill="#5b6475"/>
  </g>
  <g data-hot="minutes" data-label="桌上的經營會議紀錄">
    <rect x="470" y="380" width="92" height="42" rx="3" fill="#fff" stroke="#3157d5" stroke-width="3"/>
    <text x="516" y="397" text-anchor="middle" font-size="10" font-weight="800" fill="#3157d5">經營會議紀錄</text>
    <g stroke="#9aa6bc" stroke-width="2"><line x1="480" y1="406" x2="552" y2="406"/><line x1="480" y1="414" x2="536" y2="414"/></g>
  </g>
  <g><rect x="620" y="392" width="16" height="20" rx="3" fill="#fff" stroke="#9aa6bc"/><path class="float" d="M626 388 q3 -6 0 -10" stroke="#b9c4d6" stroke-width="2" fill="none"/></g>

  <!-- 時鐘與盆栽 -->
  <g><circle cx="696" cy="236" r="18" fill="#fff" stroke="#5b6475" stroke-width="3"/><line x1="696" y1="236" x2="696" y2="224" stroke="#1d2433" stroke-width="2.5"/><g class="spin" style="animation-duration:20s"><circle cx="696" cy="236" r="16" fill="none"/><line x1="696" y1="236" x2="706" y2="236" stroke="#e0563b" stroke-width="2"/></g></g>
  <g class="float"><rect x="742" y="366" width="34" height="36" rx="4" fill="#c97b4a"/><ellipse cx="759" cy="346" rx="22" ry="28" fill="#2e9e5b"/><ellipse cx="748" cy="334" rx="10" ry="18" fill="#49ba76"/></g>
</svg>`,
  intro: [
    { s: "A", t: "各位早安，我是驗證機構的主導稽核員{aud}。今天進行 ISO/IEC 42001 第二階段驗證稽核。", hot: "screen" },
    { s: "A", t: "稽核採抽樣方式：我會問問題、看紀錄、到現場觀察，一切以客觀證據為準。" },
    { s: "U", t: "{aud}好！我是艾倫普拉斯科技的 AIMS 管理代表{me}，今天全程由我陪同。" },
    { s: "K", t: "我是輔導顧問 Allan，今天只陪同、不代答。{me}，平常怎麼做就怎麼講，證據拿出來就對了。" },
    { s: "R", t: "んちゃ～我是艾倫普拉斯的 AI 小助理阿拉蕾！我負責遞文件跟加油打氣，答案要{me}自己講喔！" },
    { s: "A", t: "好，那就開始。先看地基：組織全景、範圍、領導與 AI 政策。" }
  ],
  steps: [
    {
      type: "choice", title: "AIMS 範圍與 AI 角色", req: ["4.3", "4.1"], hot: "cabinet",
      ask: [
        { s: "A", t: "先請你說明這次要驗證的 AIMS 範圍，還有艾倫普拉斯在各個 AI 系統裡扮演什麼角色。範圍要有文件喔。" }
      ],
      prompt: "你要怎麼說明範圍與角色？",
      hint: "4.3 的範圍要「文件化」；4.1 要「決定」組織在 AI 系統中的角色。想想看：你們也在用別人家的 AI。",
      options: [
        {
          text: "從文件櫃拿出總經理核准的《AIMS 範圍文件 v1.2》：範圍是 DocuMind 的設計、開發、提供與維運；角色判定表寫明我們是 DocuMind 的製造者與提供者、雲語 AI LLM 的 AI 客戶，客戶文件個資我們是處理者，也列了與 ISMS 的介面。",
          grade: "C",
          evidence: "《AIMS 範圍文件 v1.2》（2026-01-15 總經理核准）；《AI 系統清冊與角色判定表 v1.1》含 DocuMind 與雲語 AI LLM 兩項",
          why: "範圍已文件化、邊界與介面清楚，且逐一 AI 系統判定角色，符合 4.3 與 4.1。",
          say: [
            { s: "A", t: "很好。範圍、邊界、角色都清楚，連用別人的 LLM 時自己是 AI 客戶都判定了。" },
            { s: "R", t: "好耶！第一題過關，給你一個讚！" }
          ]
        },
        {
          text: "範圍文件和角色判定表都有，也都核准了。只是和既有 ISMS 共用哪些流程，目前是大家口頭有默契，文件上沒寫。",
          grade: "OFI",
          evidence: "《AIMS 範圍文件 v1.2》、《角色判定表 v1.1》完整；文件中未描述與 ISMS 共用流程之介面",
          why: "4.3 的要求已滿足；把與 ISMS 的介面寫清楚能避免權責模糊，屬於可以做得更好的建議項目。",
          finding: { req: "4.3", statement: "AIMS 範圍已文件化並經核准，惟範圍文件未描述 AIMS 與既有 ISMS 共用流程（文件管制、事故管理等）之介面。", fix: "於範圍文件或 AIMS 手冊增列與 ISMS 之共用流程及責任介面。" },
          say: [
            { s: "A", t: "範圍本身沒問題。我會給一項建議：把跟 ISMS 的介面寫下來，以後做整合稽核會順很多。" }
          ]
        },
        {
          text: "範圍文件有，我們是 DocuMind 的開發者和提供者。至於雲語 AI 的模型，那是供應商的東西，我們沒有另外判定角色。",
          grade: "MIN",
          evidence: "《AI 系統清冊與角色判定表 v1.1》僅列 DocuMind，未涵蓋所使用之第三方 LLM（雲語 AI）",
          why: "4.1 要求決定組織在其 AI 系統中的角色；使用第三方 LLM 時組織是 AI 客戶。漏判一個系統屬個別未符合，判次要缺失。",
          finding: { req: "4.1", statement: "組織未決定其對所使用之第三方 LLM（雲語 AI）的角色，AI 系統清冊與角色判定表僅涵蓋自行開發之 DocuMind。", fix: "將第三方 LLM 納入 AI 系統清冊並判定為 AI 客戶角色，並連動供應商管理（A.10.3）與風險評鑑。" },
          say: [
            { s: "A", t: "可惜。你們用了雲語 AI 的模型，就是它的 AI 客戶，這個角色也要判定。我會開一項次要缺失。" },
            { s: "R", t: "嗚…原來「用別人的 AI」也要算進來！" }
          ]
        },
        {
          text: "範圍還在跟顧問討論，目前口頭約定是「全公司跟 AI 有關的業務」，文件等拿到證書再補。",
          grade: "MAJ",
          evidence: "受稽方表示範圍尚未文件化；現場無法提出範圍文件或角色判定紀錄",
          why: "範圍是 AIMS 的邊界。沒有文件化就無法確認 AIMS 涵蓋什麼、稽核什麼，屬要求完全未實施，判重大缺失。",
          finding: { req: "4.3", statement: "組織未以文件化資訊提供 AIMS 範圍，亦無 AI 系統角色判定紀錄，無法確認 AIMS 之邊界及適用性。", fix: "依 4.1、4.2 之結果界定並文件化範圍，經最高管理階層核准後公告。" },
          say: [
            { s: "A", t: "範圍沒有文件，我連今天要稽核哪些東西都無法確認。這是重大缺失，要優先處理。" },
            { s: "R", t: "完了完了…範圍是地基啊！" }
          ]
        }
      ]
    },
    {
      type: "hotspot", title: "內外部議題與氣候變遷判定", req: ["4.1"],
      ask: [
        { s: "A", t: "接著看 4.1。你們怎麼決定內外部議題？特別是「氣候變遷是否為相關議題」，我要看到判定的紀錄。" },
        { s: "A", t: "證據在哪裡？帶我去看。" }
      ],
      prompt: "在會議室裡點選可以當作證據的物件。",
      hint: "找找看哪裡寫著「全景分析」，而且上面有氣候變遷的結論。",
      targets: {
        whiteboard: {
          grade: "C",
          evidence: "白板《AIMS 全景分析》及其正式版《內外部議題登錄表 v2》（2026-02 治理委員會審查）；氣候變遷判定為相關，並連結 GPU 能耗目標",
          why: "內外部議題已決定，氣候變遷有明確判定與後續行動，符合 4.1。",
          say: [
            { s: "A", t: "不錯，氣候變遷不是只寫「相關」兩個字，還接到 GPU 能耗目標，這才叫有判定。", hot: "whiteboard" },
            { s: "R", t: "白板上的內容我都有拍照存進文件系統喔！" }
          ]
        },
        cabinet: {
          grade: "OBS",
          evidence: "《AIMS 手冊》附件〈議題清單〉最後更新 2025-06，未反映 2026-01 AI 基本法施行及雲語 AI 模型更版",
          why: "議題有決定也有文件，但沒有跟著情勢更新。目前尚可接受，不處理可能演變成不符合，判觀察項目。",
          finding: { req: "4.1", statement: "議題清單最後更新日期為 2025-06，未納入 2026 年 AI 基本法施行及 LLM 供應商模型更版等外部議題之變化。", fix: "訂定議題定期檢視機制（如每季及重大變更時），並作為管理審查輸入。" },
          say: [
            { s: "A", t: "手冊裡這份議題清單是去年六月的，AI 基本法都上路了還沒更新。我先記一項觀察。" },
            { s: "R", t: "啊…其實白板上那份才是最新的啦！" }
          ]
        }
      },
      other: {
        grade: "MIN",
        evidence: "受稽方未能於現場提出內外部議題之決定紀錄及氣候變遷是否相關之判定",
        why: "提不出議題決定與氣候變遷判定的證據，4.1 的「應」無法被證實，判次要缺失。",
        finding: { req: "4.1", statement: "組織未能提出內外部議題之決定紀錄，亦無氣候變遷是否為相關議題之判定。", fix: "建立議題登錄表（含氣候變遷之判定與理由）並納入文件管制。" },
        say: [
          { s: "A", t: "找不到議題判定的紀錄，那我只能開次要缺失了。有做的事情要留得下證據。" }
        ]
      }
    },
    {
      type: "multi", title: "關注方及其要求", req: ["4.2"], hot: "cabinet",
      ask: [
        { s: "A", t: "4.2 的部分：有哪些關注方？他們要求什麼？其中哪些是靠 AIMS 來處理？" },
        { s: "R", t: "我把《關注方需求清冊》翻開了！你要挑哪些內容給 {aud} 看？" }
      ],
      prompt: "勾選你會提出、而且能證明 4.2 的內容（可複選）。",
      hint: "4.2 有三件事：關注方是誰、要求是什麼、哪些由 AIMS 處理。跟 AI 管理無關的就別拿出來湊數。",
      options: [
        { text: "金融業客戶：一年內取得 42001 驗證，並提供模型說明文件與事故通知承諾", correct: true },
        { text: "主管機關：個資法、AI 基本法及後續子法的要求", correct: true },
        { text: "雲語 AI（LLM 供應商）：使用條款與資料處理約定", correct: true },
        { text: "員工：需要明確的生成式 AI 使用守則", correct: true },
        { text: "清冊的「由 AIMS 處理」欄：每項要求對應的流程或控制措施", correct: true },
        { text: "競爭對手的產品定價與行銷活動", correct: false },
        { text: "大樓管委會的停車位分配規定", correct: false }
      ],
      grading: [[7, "C"], [6, "OFI"], [5, "OBS"], [0, "MIN"]],
      outcomes: {
        C: {
          grade: "C",
          evidence: "《關注方需求清冊 v1.4》：9 類關注方，各項要求均標示是否及如何由 AIMS 處理",
          why: "關注方、要求、由 AIMS 處理的項目三者俱全，符合 4.2。",
          say: [{ s: "A", t: "完整。「哪些要求由 AIMS 處理」這一欄很多公司會漏，你們有做到。" }]
        },
        OFI: {
          grade: "OFI",
          evidence: "《關注方需求清冊 v1.4》內容完整；現場說明時漏提一項或混入與 AIMS 無關之項目",
          why: "清冊本身符合要求，只是呈現不夠聚焦，屬建議項目。",
          finding: { req: "4.2", statement: "關注方需求清冊已建立，惟部分項目與 AIMS 預期成果之關聯未註明，說明時不易聚焦。", fix: "清冊增列「與 AIMS 之關聯」欄，定期刪除無關項目。" },
          say: [{ s: "A", t: "大致沒問題。建議清冊再聚焦一點，跟 AI 管理無關的不用放進來。" }]
        },
        OBS: {
          grade: "OBS",
          evidence: "《關注方需求清冊 v1.4》：現場提出之內容缺少部分關注方或「由 AIMS 處理」之對應",
          why: "主要關注方有識別，但呈現有缺漏；若客戶或法規要求被漏掉，後面的風險評鑑也會跟著漏，判觀察項目。",
          finding: { req: "4.2", statement: "受稽方說明關注方要求時，未能完整呈現各項要求是否及如何透過 AIMS 處理。", fix: "逐項確認關注方要求之處理方式與負責人，並於清冊中註明。" },
          say: [{ s: "A", t: "有幾個關鍵關注方或處理方式沒有講出來，我先記觀察項目，請補齊。" }]
        },
        MIN: {
          grade: "MIN",
          evidence: "受稽方提出之關注方資料缺漏多項，且未能說明哪些要求由 AIMS 處理",
          why: "4.2 的三項「應決定」多數無法證實，判次要缺失。",
          finding: { req: "4.2", statement: "組織未能完整決定與 AIMS 有關之關注方及其要求事項，亦未決定哪些要求透過 AIMS 處理。", fix: "重新盤點關注方（客戶、主管機關、供應商、員工、受影響之個人等）並建立需求清冊。" },
          say: [
            { s: "A", t: "關注方和要求都講不完整，連客戶要求 42001 這件事都沒接上，這是次要缺失。" },
            { s: "R", t: "嗚，清冊明明有寫的說…" }
          ]
        }
      }
    },
    {
      type: "choice", title: "最高管理階層訪談：領導與績效報告", req: ["5.1", "5.3"], hot: "minutes",
      ask: [
        { s: "A", t: "接下來我要訪談最高管理階層，確認領導及承諾，還有是誰向他報告 AIMS 的績效。" }
      ],
      prompt: "你要怎麼安排？",
      hint: "5.1 看的是老闆「做了什麼」，不是簽了什麼；5.3 要有人被指派向最高管理階層報告 AIMS 績效。",
      options: [
        {
          text: "「沒問題，我請林志遠總經理進來。」",
          follow: {
            ask: [
              { s: "A", t: "林總您好。請問是誰負責向您報告 AIMS 的績效？最近一次報告之後，您做了什麼決定？" },
              { s: "R", t: "（小聲）林總加油…" }
            ],
            prompt: "林總經理會怎麼回答？（由你替他選）",
            options: [
              {
                text: "「管理代表每季在經營會議報告，任命書在這裡。上一季看到標註品質的數字後，我核准加碼資料標註預算。」他翻開桌上的會議紀錄。",
                grade: "C",
                evidence: "AIMS 管理代表任命書（2025-10-01）；2026 Q1、Q2 經營會議紀錄含 AIMS 績效報告與預算決議",
                why: "報告權責已指派且有紀錄；總經理能說出依報告所做的資源決策，展現領導與承諾。",
                say: [
                  { s: "A", t: "很好。老闆不只知道，還依報告做了資源決定，這就是 5.1 要看到的領導。", hot: "minutes" },
                  { s: "R", t: "林總帥氣！" }
                ]
              },
              {
                text: "「有任命管理代表。不過他一年在管理審查報告一次，平常的 AI 事故…我好像是事後才聽說。」",
                grade: "OBS",
                evidence: "管理代表任命書（2025-10-01）；AIMS 績效僅於年度管理審查報告；2026-05 欄位擷取錯誤事故未即時上報最高管理階層",
                why: "權責有指派、也有報告，但頻率不足以讓重大事件即時上達，有潛在風險，判觀察項目。",
                finding: { req: "5.3", statement: "AIMS 績效報告之權責已指派，惟僅於年度管理審查報告；2026-05 欄位擷取錯誤事故未即時向最高管理階層報告。", fix: "訂定定期（如每季）與事件觸發之績效報告機制。" },
                say: [{ s: "A", t: "有任命，但一年報告一次，出事老闆還是最後知道。我記一項觀察項目。" }]
              },
              {
                text: "「應該是資訊長在處理吧？我們沒有特別任命誰，有事他會跟我說。」",
                grade: "MIN",
                evidence: "總經理訪談：未正式指派向最高管理階層報告 AIMS 績效之責任；查無任命文件與績效報告紀錄",
                why: "5.3 明確要求指派「向最高管理階層報告 AIMS 績效」的責任及權限，未指派即不符合，判次要缺失。",
                finding: { req: "5.3", statement: "最高管理階層未指派向其報告 AIMS 績效之責任及權限，亦無績效報告紀錄。", fix: "正式任命 AIMS 管理代表，明定報告頻率與內容並傳達。" },
                say: [
                  { s: "A", t: "沒有正式任命，也沒有報告紀錄。這會是一項次要缺失。" },
                  { s: "R", t: "欸欸，管理代表明明就站在這裡啊…只是沒有任命書。" }
                ]
              }
            ]
          }
        },
        {
          text: "「總經理今天在外面跑客戶。我是管理代表，領導承諾由我代為說明，會議紀錄也可以給你看。」",
          grade: "OBS",
          evidence: "稽核期間最高管理階層未能受訪；以 2026 Q1、Q2 經營會議紀錄及管理代表任命書間接佐證",
          why: "紀錄可以部分佐證 5.1，但稽核員無法當面確認最高管理階層的參與，列觀察項目並於後續稽核追蹤。",
          finding: { req: "5.1", statement: "稽核期間最高管理階層未能接受訪談，其領導及承諾僅能以會議紀錄間接佐證。", fix: "後續稽核安排最高管理階層面談；重大稽核活動宜預留其時段。" },
          say: [
            { s: "A", t: "紀錄看起來是有的，但領導承諾我需要當面確認。這次先記觀察項目，下次要補訪談。" },
            { s: "R", t: "下次一定把林總排進行程表！" }
          ]
        }
      ]
    },
    {
      type: "drag", title: "AI 政策內容", req: ["5.2", "A.2.2"], hot: "laptop",
      ask: [
        { s: "A", t: "請讓我看現行的 AI 政策，我要逐項對照 5.2 的要求。" },
        { s: "R", t: "現行是 v2.0！我把重點段落做成卡片了，你幫 {aud} 對到要求上吧。小心，有一張怪怪的。" }
      ],
      prompt: "把 AI 政策 v2.0 的段落拖到對應的要求（有一張是陷阱卡，不要用）。",
      hint: "5.2 的內容要求有四項，再加上「在組織內傳達」。想想誰該核准政策？",
      items: [
        { id: "a", text: "第 2 章：以當責、透明、公平、安全的原則提供 DocuMind 服務" },
        { id: "b", text: "第 3 章：治理委員會每年依本政策訂定可量測的 AI 目標" },
        { id: "c", text: "第 4 章：遵循適用法規、客戶合約及 ISO/IEC 42001 要求" },
        { id: "d", text: "第 5 章：持續改善本公司的人工智慧管理系統" },
        { id: "e", text: "發布紀錄：內網公告＋新進人員訓練教材" },
        { id: "x", text: "附註：本政策由法務單位自行核准，無須高層簽署" }
      ],
      slots: [
        { text: "適合組織的目的", accept: "a" },
        { text: "提供設定 AI 目標的框架", accept: "b" },
        { text: "承諾滿足適用要求事項", accept: "c" },
        { text: "承諾持續改善 AIMS", accept: "d" },
        { text: "在組織內傳達", accept: "e" }
      ],
      grading: [[5, "C"], [4, "OFI"], [3, "OBS"], [0, "MIN"]],
      outcomes: {
        C: {
          grade: "C",
          evidence: "《AI 政策 v2.0》（2026-03-01 總經理核准）第 2–5 章；內網公告紀錄與新進人員訓練簽到表",
          why: "政策涵蓋 5.2 的四項內容要求並已傳達，且由最高管理階層建立，符合 5.2 與 A.2.2。",
          say: [{ s: "A", t: "四個要件都有、有傳達、而且是總經理核准的。那張「法務自行核准」的卡片你沒上當，很好。" }]
        },
        OFI: {
          grade: "OFI",
          evidence: "《AI 政策 v2.0》內容大致完整；目標框架之敘述較抽象",
          why: "政策要求已滿足，部分段落的對應不夠直接，屬建議項目。",
          finding: { req: "5.2", statement: "AI 政策已涵蓋 5.2 之要求，惟設定 AI 目標之框架敘述較抽象，未說明目標訂定之層級與頻率。", fix: "於政策或目標管理程序中明定目標訂定之層級、頻率與核准權責。" },
          say: [{ s: "A", t: "政策沒問題。建議目標框架寫具體一點：誰訂、多久訂一次。" }]
        },
        OBS: {
          grade: "OBS",
          evidence: "《AI 政策 v2.0》：受稽方未能清楚指出各項承諾所在段落",
          why: "政策存在，但管理代表對承諾內容掌握不清；人員若不理解政策，傳達的有效性存疑，判觀察項目。",
          finding: { req: "5.2", statement: "受稽方未能清楚說明 AI 政策中對應 5.2 各項承諾之段落，政策傳達之有效性待確認。", fix: "於訓練教材中逐項說明政策承諾，並抽測人員認知。" },
          say: [{ s: "A", t: "政策有寫，可是連管理代表都對不太起來，其他同仁恐怕更不清楚。記觀察項目。" }]
        },
        MIN: {
          grade: "MIN",
          evidence: "《AI 政策 v2.0》：受稽方無法對應多項 5.2 要求，且誤認政策可由法務單位自行核准",
          why: "5.2 要求由最高管理階層建立政策並包含特定承諾；多項要件無法證實，判次要缺失。",
          finding: { req: "A.2.2", statement: "受稽方無法證明 AI 政策包含 5.2 要求之各項內容，且對政策之核准權責認知有誤。", fix: "依 5.2 檢視並修訂 AI 政策，經最高管理階層核准後重新傳達。" },
          say: [
            { s: "A", t: "好幾個要件都對不上，這樣我沒辦法確認政策符合 5.2。次要缺失。" },
            { s: "R", t: "嗚，下次我把卡片排好再給你…" }
          ]
        }
      }
    },
    {
      type: "hotspot", title: "政策一致性與政策審查", req: ["A.2.3", "A.2.4"],
      ask: [
        { s: "A", t: "AI 政策跟你們的資安政策、個資政策怎麼銜接？還有，上一次審查 AI 政策是什麼時候？" },
        { s: "A", t: "老樣子，拿來看看。" }
      ],
      prompt: "點選能證明「政策一致性」與「政策審查」的物件。",
      hint: "牆上那張海報很醒目…但先看清楚它的版本。對照表和審查紀錄通常收在櫃子裡。",
      targets: {
        cabinet: {
          grade: "C",
          evidence: "《政策對照表》（AI／資安／個資政策條文對照）；2026-03-01 治理委員會政策審查紀錄（AI 政策 v1.0 → v2.0）",
          why: "已決定其他政策與 AI 目標之關聯，並依規劃期間審查政策，符合 A.2.3、A.2.4。",
          say: [{ s: "A", t: "對照表把三份政策的條文對起來，審查紀錄也有日期與決議。沒問題。", hot: "cabinet" }]
        },
        poster: {
          grade: "OBS",
          evidence: "會議室牆上公告之 AI 政策為 v1.0（2025-02）；現行版本為 v2.0（2026-03-01）",
          why: "政策有審查、有改版，但現場公告還是舊版，同仁可能依舊版理解政策。尚未造成不符合，判觀察項目。",
          finding: { req: "A.2.4", statement: "AI 政策已於 2026-03 審查並改版為 v2.0，惟大會議室公告仍為 v1.0，未同步更新。", fix: "政策改版時同步更新所有公告與教材，並列入文件管制之發行清單。" },
          say: [
            { s: "A", t: "等等，牆上這張是 v1.0 耶，現行不是 v2.0 嗎？審查有做，公告沒跟上。記觀察項目。", hot: "poster" },
            { s: "R", t: "糟糕，海報忘記換了…我等一下馬上去印！" }
          ]
        },
        cert: {
          grade: "OBS",
          evidence: "受稽方出示 ISO/IEC 27001 證書；該證書無法佐證 AI 政策與資安、個資政策之關聯，亦非政策審查紀錄",
          why: "證書只能證明有 ISMS，不是政策一致性的證據。相關紀錄未能當場提出，判觀察項目。",
          finding: { req: "A.2.3", statement: "受稽方以 ISO/IEC 27001 證書說明政策一致性，未能當場提出 AI 政策與其他政策之關聯分析。", fix: "備妥政策對照表並於政策審查時一併檢視。" },
          say: [{ s: "A", t: "27001 證書證明你們有 ISMS，但不能證明 AI 政策跟資安政策有接起來喔。", hot: "cert" }]
        }
      },
      other: {
        grade: "MIN",
        evidence: "受稽方未能提出 AI 政策與其他政策之關聯分析，亦無 AI 政策審查紀錄",
        why: "A.2.3 與 A.2.4 均無證據可查，判次要缺失。",
        finding: { req: "A.2.4", statement: "組織未能提出 AI 政策之審查紀錄，亦未能證明已決定 AI 政策與資安、個資等政策之關聯。", fix: "建立政策審查機制（每年及重大變更時）並製作政策對照表。" },
        say: [{ s: "A", t: "對照表和審查紀錄都找不到，我只能開次要缺失了。" }]
      }
    },
    {
      type: "choice", title: "AI 角色與責任", req: ["A.3.2", "5.3"], hot: "orgchart",
      ask: [
        { s: "A", t: "這張是 AI 治理組織圖吧？AI 相關的角色與責任是怎麼定義的？例如衝擊評鑑、人為監管由誰負責？", hot: "orgchart" }
      ],
      prompt: "你會怎麼回應？",
      hint: "光有名字不算「定義責任」。風險管理、衝擊評鑑、人為監管、資料品質、供應商…每一塊都要有人當責。",
      options: [
        {
          text: "「請看 RACI 表 v1.3：風險管理、衝擊評鑑、資安、隱私、開發、人為監管、供應商、資料品質等 12 個領域，每項活動只有一位當責者，而且已寫進職務說明書。」",
          grade: "C",
          evidence: "《AI 治理 RACI v1.3》（12 個領域）；研發部、客戶成功部職務說明書（2026-04 修訂）",
          why: "角色與責任已依組織需要定義並配置、有傳達，符合 A.3.2 與 5.3。",
          say: [{ s: "A", t: "RACI 很完整，人為監管、資料品質都有人當責，職務說明書也同步了。很好。" }]
        },
        {
          text: "「RACI 表都定義好了。只是職務說明書還是舊版，還沒把 AI 職責寫進去。」",
          grade: "OFI",
          evidence: "《AI 治理 RACI v1.3》完整；抽查 3 份職務說明書，均未納入 AI 相關職責",
          why: "角色與責任已定義並配置；職務說明書同步屬於可以更好的地方，判建議項目。",
          finding: { req: "A.3.2", statement: "AI 角色與責任已於 RACI 表定義，惟抽查之職務說明書尚未納入對應之 AI 職責。", fix: "年度修訂職務說明書時納入 RACI 表之 AI 職責。" },
          say: [{ s: "A", t: "RACI 沒問題。建議職務說明書跟上，新人才知道自己要負責什麼。" }]
        },
        {
          text: "「RACI 有。不過合約審閱功能的『人為監管』還沒指定負責人，目前大家都會幫忙看一下。」",
          grade: "OBS",
          evidence: "《AI 治理 RACI v1.3》：合約審閱功能之人為監管未指定當責者",
          why: "多數角色已定義，但高影響功能的人為監管沒有當責者，不處理可能導致監管落空，判觀察項目。",
          finding: { req: "A.3.2", statement: "AI 治理 RACI 表未指定合約審閱功能人為監管之當責者，現況為多人共同查看、責任不明。", fix: "指定人為監管之當責角色並定義其權限（含覆寫 AI 輸出之權限）。" },
          say: [
            { s: "A", t: "「大家都會看一下」通常等於沒有人負責。人為監管要有明確的人，記觀察項目。" },
            { s: "R", t: "我可以幫忙看！…啊不對，人為監管要「人」啦。" }
          ]
        },
        {
          text: "「組織圖上有名字的就是負責人，詳細職責大家都很清楚，所以沒有另外寫。」",
          grade: "MIN",
          evidence: "AI 治理組織圖僅列單位與姓名；查無 AI 角色之責任與權限定義文件",
          why: "A.3.2 要求「定義及配置」角色與責任；只有組織圖、沒有責任定義，判次要缺失。",
          finding: { req: "A.3.2", statement: "組織僅以組織圖列示單位與人員，未定義各 AI 角色之責任與權限。", fix: "建立 AI 角色與責任矩陣（RACI），涵蓋風險、衝擊評鑑、人為監管、資料品質、供應商等領域並傳達。" },
          say: [{ s: "A", t: "只有名字、沒有職責，等於沒有定義。這是次要缺失。" }]
        }
      ]
    },
    {
      type: "choice", title: "AIMS 流程與相互作用", req: ["4.4"], hot: "laptop",
      ask: [
        { s: "A", t: "最後一題。你們的 AIMS 是由哪些流程組成？和既有的 ISMS 怎麼整合？" }
      ],
      prompt: "你要怎麼說明 AIMS 的建立？",
      hint: "4.4 要的是「必要流程及其相互作用」。衝擊評鑑、AI 生命週期這類 AI 特有的流程，不是把舊文件改個名字就有的。",
      options: [
        {
          text: "「請看《AIMS 流程地圖》：AI 風險評鑑、衝擊評鑑、AI 生命週期、資料管理、供應商管理各有輸入與輸出；文件管制、內稽、管審、矯正措施則與 ISMS 共用。」",
          grade: "C",
          evidence: "《AIMS 流程地圖 v1.0》；《AIMS 手冊》第 2 章流程相互作用說明",
          why: "已建立並文件化必要流程及其相互作用，與既有管理系統整合合理，符合 4.4。",
          say: [
            { s: "A", t: "流程地圖很清楚，AI 特有流程與共用流程分得好。4.4 沒問題。" },
            { s: "R", t: "那張圖是我畫的喔！（驕傲）" }
          ]
        },
        {
          text: "「該有的流程都建立了，各程序書會互相引用。只是整體的輸入輸出關係還沒有畫成一張圖。」",
          grade: "OFI",
          evidence: "AIMS 各程序書已建立；流程間之相互作用僅散見於各程序書之引用",
          why: "流程已建立也有相互引用；以流程地圖整體呈現會更好，判建議項目。",
          finding: { req: "4.4", statement: "AIMS 必要流程已建立，惟流程間之相互作用未以整體方式呈現，僅散見於各程序書。", fix: "繪製 AIMS 流程地圖，標示各流程之輸入、輸出與介面。" },
          say: [{ s: "A", t: "流程是有的，但我得翻好幾本才看得懂關係。建議畫一張流程地圖。" }]
        },
        {
          text: "「我們把 27001 的文件整套複製，把『資訊安全』全部取代成『人工智慧』，AIMS 就完成了，很有效率！」",
          grade: "MAJ",
          evidence: "AIMS 文件為 ISMS 文件之文字取代版本；查無 AI 系統衝擊評鑑、AI 系統生命週期、資料管理等流程",
          why: "AIMS 缺少多個 AI 特有的必要流程，屬系統性未建立，可能使 AIMS 無法達成預期結果，判重大缺失。",
          finding: { req: "4.4", statement: "組織未建立 AIMS 所需之 AI 特有流程（AI 系統衝擊評鑑、AI 系統生命週期、資料管理等），現行文件係由 ISMS 文件以文字取代而成。", fix: "依本標準建立 AI 特有流程，並界定其與 ISMS 共用流程之相互作用。" },
          say: [
            { s: "A", t: "天啊，改名字不等於建立系統。衝擊評鑑、AI 生命週期都沒有，這是重大缺失。" },
            { s: "R", t: "嗚嗚，原來「全部取代」會被抓包…" }
          ]
        }
      ]
    }
  ],
  outro: [
    { s: "A", t: "組織全景和領導面就看到這裡。我當場把這個流程的稽核結果整理成報告，請過目。" },
    { s: "K", t: "{me}辛苦了。報告裡每一項發現都有條文、證據和陳述，回去照這個格式寫矯正措施。" },
    { s: "R", t: "下一站是風控室！走之前…我先去把那張海報換掉。" }
  ],
  tips: [
    "範圍要文件化，而且每個 AI 系統都要判定角色——包含「使用別人的 AI」時的 AI 客戶角色。",
    "氣候變遷要留下「是否為相關議題」的判定紀錄，不能空白。",
    "5.3 要正式指派向最高管理階層報告 AIMS 績效的人，並留下報告紀錄。",
    "政策改版後，公告、教材要同步更新；牆上的舊版海報是稽核員最愛看的地方。",
    "AIMS 不是把 ISMS 文件改名字。衝擊評鑑、AI 生命週期、資料管理等流程必須真的建立。"
  ]
});
