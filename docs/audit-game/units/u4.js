/* 單元 4｜人資行政區：資源、能力、認知、溝通、文件與通報
 * 查核：7.1、7.2、7.3、7.4、7.5、A.3.3、A.4.2、A.4.3、A.4.4、A.4.6 */
(window.AUDIT_UNITS = window.AUDIT_UNITS || []).push({
  id: "u4", no: 4,
  title: "支援：資源、能力、認知、溝通、文件與通報",
  place: "人資行政區",
  room: "hr",
  reqs: ["7.1", "7.2", "7.3", "7.4", "7.5", "A.3.3", "A.4.2", "A.4.3", "A.4.4", "A.4.6"],
  audStart: [140, 508],
  scene: `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <linearGradient id="u4-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf6ec"/><stop offset="1" stop-color="#f3e7d6"/></linearGradient>
    <linearGradient id="u4-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d8e8"/><stop offset="1" stop-color="#a9bdd3"/></linearGradient>
    <linearGradient id="u4-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ad2ff"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient>
  </defs>
  <rect width="960" height="402" fill="url(#u4-wall)"/>
  <rect y="402" width="960" height="138" fill="url(#u4-floor)"/>
  <rect y="394" width="960" height="10" fill="#d8c3a5"/>
  <g stroke="#8fa6c0" stroke-width="2" opacity=".45"><line x1="0" y1="448" x2="960" y2="448"/><line x1="0" y1="494" x2="960" y2="494"/><line x1="240" y1="402" x2="200" y2="540"/><line x1="480" y1="402" x2="480" y2="540"/><line x1="720" y1="402" x2="760" y2="540"/></g>
  <text x="480" y="26" text-anchor="middle" font-size="13" fill="#a08c6e" letter-spacing="6">艾倫普拉斯科技　6F　人資行政區</text>

  <!-- AI 職能矩陣看板 -->
  <g data-hot="matrix" data-label="AI 職能矩陣看板">
    <rect x="20" y="44" width="176" height="152" rx="6" fill="#fff" stroke="#0f8b8d" stroke-width="4"/>
    <rect x="20" y="44" width="176" height="24" rx="6" fill="#0f8b8d"/>
    <text x="108" y="61" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">AI 職能矩陣 v2.1</text>
    <g font-size="8" fill="#5b6475" text-anchor="middle"><text x="126" y="80">能力</text><text x="150" y="80">訓練</text><text x="174" y="80">評估</text></g>
    <g font-size="10" fill="#1d2433"><text x="28" y="98">資料科學家</text><text x="28" y="118">MLOps 工程師</text><text x="28" y="138">AI 風險管理者</text><text x="28" y="158">人為監管者</text><text x="28" y="178">外包標註人員</text></g>
    <g stroke="#e3e8f0" stroke-width="1"><line x1="26" y1="104" x2="190" y2="104"/><line x1="26" y1="124" x2="190" y2="124"/><line x1="26" y1="144" x2="190" y2="144"/><line x1="26" y1="164" x2="190" y2="164"/></g>
    <g fill="#2e9e5b"><circle cx="126" cy="94" r="5"/><circle cx="150" cy="94" r="5"/><circle cx="174" cy="94" r="5"/><circle cx="126" cy="114" r="5"/><circle cx="150" cy="114" r="5"/><circle cx="174" cy="114" r="5"/><circle cx="126" cy="134" r="5"/><circle cx="150" cy="134" r="5"/><circle cx="126" cy="154" r="5"/><circle cx="126" cy="174" r="5"/><circle cx="150" cy="174" r="5"/></g>
    <g fill="#e8961e"><circle cx="174" cy="134" r="5"/><circle cx="150" cy="154" r="5"/><circle class="pulse" cx="174" cy="154" r="5"/><circle cx="174" cy="174" r="5"/></g>
  </g>

  <!-- 公布欄（軟木板） -->
  <rect x="208" y="38" width="268" height="162" rx="6" fill="#d9b47c" stroke="#a67c45" stroke-width="5"/>
  <text x="342" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#6f4e25" letter-spacing="4">公 布 欄</text>
  <g data-hot="commplan" data-label="公布欄：AIMS 溝通計畫表">
    <rect x="216" y="60" width="152" height="132" rx="2" fill="#fff" stroke="#c8d3e4" stroke-width="1.5"/>
    <circle cx="292" cy="64" r="4" fill="#e0563b"/>
    <text x="292" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="#3157d5">AIMS 溝通計畫表 v1.2</text>
    <rect x="220" y="88" width="144" height="14" fill="#e6edff"/>
    <g font-size="8" font-weight="700" fill="#3157d5"><text x="224" y="98">事項</text><text x="268" y="98">時間</text><text x="306" y="98">對象</text><text x="340" y="98">方式</text></g>
    <g font-size="8" fill="#3a4256"><text x="224" y="114">政策改版</text><text x="268" y="114">發布時</text><text x="306" y="114">全員</text><text x="340" y="114">內網</text><text x="224" y="130">模型更版</text><text x="268" y="130">前14天</text><text x="306" y="130">客戶</text><text x="340" y="130">公告</text><text x="224" y="146">AI 事故</text><text x="268" y="146">依合約</text><text x="306" y="146">客戶</text><text x="340" y="146">書面</text><text x="224" y="162">目標達成</text><text x="268" y="162">每季</text><text x="306" y="162">委員會</text><text x="340" y="162">會議</text><text x="224" y="178">稽核結果</text><text x="268" y="178">稽核後</text><text x="306" y="178">全員</text><text x="340" y="178">公告</text></g>
    <g stroke="#e3e8f0" stroke-width="1"><line x1="220" y1="118" x2="364" y2="118"/><line x1="220" y1="134" x2="364" y2="134"/><line x1="220" y1="150" x2="364" y2="150"/><line x1="220" y1="166" x2="364" y2="166"/></g>
  </g>
  <g data-hot="poster" data-label="公布欄：AI 使用守則海報">
    <rect x="378" y="60" width="90" height="132" rx="2" fill="#fffdf5" stroke="#c9a227" stroke-width="3"/>
    <circle cx="423" cy="64" r="4" fill="#3157d5"/>
    <text x="423" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#1d2433">AI 使用守則</text>
    <rect x="388" y="90" width="70" height="15" rx="7" fill="#ffe3dd"/><text x="423" y="101" text-anchor="middle" font-size="9" font-weight="800" fill="#c8402a">v1.0｜2025-02</text>
    <g font-size="9" fill="#3a4256"><text x="386" y="122">✓ 用核准的工具</text><text x="386" y="138">✓ 輸出要人工確認</text><text x="386" y="154">✓ 異常請通報</text></g>
    <path d="M386 168 h74 M386 178 h52" stroke="#d9cfae" stroke-width="3"/>
  </g>

  <!-- 文件管理系統螢幕 -->
  <g data-hot="dms" data-label="文件管理系統螢幕（版本、核准、權限）">
    <rect x="488" y="44" width="212" height="152" rx="8" fill="#2b3245"/>
    <rect class="screen" x="496" y="52" width="196" height="130" fill="#13294f"/>
    <text x="504" y="70" font-size="12" font-weight="800" fill="#fff">文件管理系統</text>
    <rect x="636" y="58" width="50" height="16" rx="8" fill="#2e9e5b"/><text x="661" y="70" text-anchor="middle" font-size="9" fill="#fff">依角色授權</text>
    <g font-size="9" fill="#cfe0ff"><text x="504" y="92">AI 風險管理程序書</text><text x="504" y="110">AI 使用守則</text><text x="504" y="128">AIMS 溝通計畫表</text><text x="504" y="146">外來：雲語 AI 服務條款</text><text x="504" y="164">模型卡 → 連結模型登錄庫</text></g>
    <g font-size="9" font-weight="700" fill="#ffe9a3"><text x="618" y="92">v1.3</text><text x="618" y="110">v2.0</text><text x="618" y="128">v1.2</text></g>
    <g font-size="8" fill="#7be0a4"><text x="648" y="92">已核准</text><text x="648" y="110">已核准</text><text x="648" y="128">已核准</text></g>
    <text x="640" y="146" font-size="8" fill="#ffb08a">待核對</text>
    <rect class="blink" x="640" y="156" width="7" height="10" fill="#7aa2ff"/>
    <rect x="574" y="196" width="40" height="8" fill="#5b6475"/>
  </g>

  <!-- 關注事項通報信箱 -->
  <g data-hot="mailbox" data-label="AI 關注事項通報信箱">
    <rect x="716" y="50" width="80" height="30" rx="5" fill="#fff" stroke="#e0563b" stroke-width="2"/>
    <text x="756" y="63" text-anchor="middle" font-size="9" font-weight="800" fill="#c8402a">可匿名．不報復</text>
    <text x="756" y="75" text-anchor="middle" font-size="8" fill="#5b6475">線上平台請掃碼</text>
    <rect x="722" y="92" width="68" height="100" rx="6" fill="#e0563b"/>
    <rect x="732" y="104" width="48" height="7" rx="3" fill="#7a2416"/>
    <g class="float"><rect x="742" y="92" width="26" height="16" fill="#fff" stroke="#c8d3e4"/><path d="M742 92 l13 9 l13 -9" stroke="#c8d3e4" fill="none"/></g>
    <text x="756" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">AI 關注事項</text>
    <text x="756" y="146" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">通報信箱</text>
    <g fill="#fff"><rect x="742" y="154" width="28" height="28" rx="2"/></g>
    <g fill="#1d2433"><rect x="745" y="157" width="8" height="8"/><rect x="759" y="157" width="8" height="8"/><rect x="745" y="171" width="8" height="8"/><rect x="756" y="168" width="4" height="4"/><rect x="762" y="174" width="5" height="5"/></g>
  </g>

  <!-- 訓練行事曆 -->
  <g data-hot="calendar" data-label="訓練行事曆">
    <rect x="812" y="46" width="126" height="140" rx="5" fill="#fff" stroke="#9aa6bc" stroke-width="3"/>
    <rect x="812" y="46" width="126" height="24" rx="5" fill="#e0563b"/>
    <text x="875" y="63" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">訓練行事曆</text>
    <g fill="#eef2f8"><rect x="820" y="78" width="14" height="14"/><rect x="838" y="78" width="14" height="14"/><rect x="856" y="78" width="14" height="14"/><rect x="874" y="78" width="14" height="14"/><rect x="892" y="78" width="14" height="14"/><rect x="910" y="78" width="14" height="14"/><rect x="820" y="96" width="14" height="14"/><rect x="838" y="96" width="14" height="14"/><rect x="874" y="96" width="14" height="14"/><rect x="892" y="96" width="14" height="14"/><rect x="910" y="96" width="14" height="14"/><rect x="820" y="114" width="14" height="14"/><rect x="856" y="114" width="14" height="14"/><rect x="874" y="114" width="14" height="14"/><rect x="892" y="114" width="14" height="14"/></g>
    <rect class="pulse" x="856" y="96" width="14" height="14" fill="#0f8b8d"/><rect x="838" y="114" width="14" height="14" fill="#e8961e"/><rect x="910" y="114" width="14" height="14" fill="#3157d5"/>
    <g font-size="9" fill="#3a4256"><text x="820" y="146">■ AI 認知課程</text><text x="820" y="160">■ 內稽員訓練</text><text x="820" y="174">■ 全員大會</text></g>
    <g font-size="9"><text x="820" y="146" fill="#0f8b8d">■</text><text x="820" y="160" fill="#e8961e">■</text><text x="820" y="174" fill="#3157d5">■</text></g>
  </g>

  <!-- 窗戶（裝飾） -->
  <rect x="812" y="206" width="126" height="130" rx="5" fill="url(#u4-sky)" stroke="#b8a98f" stroke-width="5"/>
  <g class="slide"><ellipse cx="846" cy="236" rx="18" ry="8" fill="#fff" opacity=".9"/><ellipse cx="860" cy="230" rx="12" ry="7" fill="#fff" opacity=".9"/></g>
  <g fill="#8aa5c7"><rect x="822" y="286" width="22" height="48"/><rect x="848" y="266" width="20" height="68"/><rect x="872" y="296" width="26" height="38"/><rect x="902" y="276" width="24" height="58"/></g>
  <line x1="875" y1="206" x2="875" y2="336" stroke="#b8a98f" stroke-width="4"/>

  <!-- 訓練紀錄檔案櫃 -->
  <g data-hot="cabinet" data-label="訓練紀錄檔案櫃">
    <rect x="20" y="226" width="132" height="174" rx="5" fill="#7d8ba3"/>
    <rect x="20" y="226" width="132" height="24" rx="5" fill="#5b6781"/>
    <text x="86" y="243" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">訓練紀錄檔案櫃</text>
    <g fill="#aeb9cc" stroke="#5b6781" stroke-width="2"><rect x="28" y="256" width="116" height="42" rx="3"/><rect x="28" y="304" width="116" height="42" rx="3"/><rect x="34" y="352" width="116" height="42" rx="3"/></g>
    <g fill="#fff"><rect x="50" y="262" width="72" height="16" rx="2"/><rect x="50" y="310" width="72" height="16" rx="2"/><rect x="56" y="358" width="72" height="16" rx="2"/></g>
    <g font-size="10" fill="#1d2433" text-anchor="middle"><text x="86" y="274">訓練與測驗</text><text x="86" y="322">實作考核</text><text x="92" y="370">外包與演練</text></g>
    <g fill="#5b6781"><rect x="74" y="284" width="24" height="6" rx="3"/><rect x="74" y="332" width="24" height="6" rx="3"/><rect x="80" y="380" width="24" height="6" rx="3"/></g>
  </g>

  <!-- 印表機 -->
  <g data-hot="printer" data-label="印表機（出紙匣有文件）">
    <rect x="172" y="352" width="92" height="48" fill="#b5875a"/><rect x="172" y="352" width="92" height="8" fill="#8f6640"/>
    <rect x="168" y="304" width="100" height="50" rx="7" fill="#e8edf5" stroke="#8a96ab" stroke-width="3"/>
    <rect x="184" y="290" width="68" height="18" fill="#cfd8e6" stroke="#8a96ab" stroke-width="2"/>
    <rect x="180" y="332" width="76" height="8" rx="2" fill="#2b3245"/>
    <g class="float"><rect x="186" y="326" width="64" height="26" fill="#fff" stroke="#c8d3e4"/><rect x="192" y="330" width="30" height="12" fill="none" stroke="#e0563b" stroke-width="1.5"/><text x="207" y="340" text-anchor="middle" font-size="9" font-weight="800" fill="#e0563b">機密</text><path d="M226 334 h20 M226 340 h14" stroke="#9aa6bc" stroke-width="2"/></g>
    <circle class="blink" cx="258" cy="314" r="4" fill="#4cd18b"/>
    <text x="200" y="321" text-anchor="middle" font-size="10" font-weight="700" fill="#5b6475">印表機</text>
  </g>

  <!-- 辦公桌 1 與資源清冊螢幕 -->
  <rect x="286" y="340" width="230" height="12" rx="3" fill="#b5875a"/>
  <rect x="296" y="352" width="210" height="48" fill="#d2a777"/><rect x="296" y="352" width="60" height="48" fill="#c0935f"/>
  <circle cx="326" cy="376" r="4" fill="#8f6640"/>
  <g data-hot="resources" data-label="螢幕：AI 資源清冊（資料／工具／人力）">
    <rect x="318" y="248" width="124" height="82" rx="5" fill="#2b3245"/>
    <rect class="screen" x="324" y="254" width="112" height="70" fill="#0f2f57"/>
    <text x="380" y="268" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">AI 資源清冊</text>
    <g><rect x="330" y="274" width="26" height="10" rx="3" fill="#3157d5"/><rect x="330" y="287" width="26" height="10" rx="3" fill="#0f8b8d"/><rect x="330" y="300" width="26" height="10" rx="3" fill="#e8961e"/><rect x="330" y="313" width="26" height="10" rx="3" fill="#ff5c80"/></g>
    <g font-size="8" fill="#fff" text-anchor="middle"><text x="343" y="282">資料</text><text x="343" y="295">工具</text><text x="343" y="308">運算</text><text x="343" y="321">人力</text></g>
    <g font-size="8" fill="#cfe0ff"><text x="362" y="282">資料集卡 ×4</text><text x="362" y="295">框架／LLM API</text><text x="362" y="308">GPU／公有雲</text><text x="362" y="321">能力矩陣</text></g>
    <rect x="372" y="330" width="16" height="10" fill="#5b6475"/>
  </g>
  <g data-hot="sticky" data-label="螢幕邊的便利貼">
    <g transform="rotate(7 452 258)"><rect x="436" y="242" width="32" height="32" fill="#ffe66b" stroke="#d9b800"/><text x="452" y="255" text-anchor="middle" font-size="8" font-weight="800" fill="#6b5600">文管系統</text><text x="452" y="265" text-anchor="middle" font-size="7" fill="#6b5600">admin</text><text x="452" y="272" text-anchor="middle" font-size="7" fill="#6b5600">Zl@2026</text></g>
  </g>
  <rect x="396" y="332" width="60" height="7" rx="2" fill="#5b6475"/>
  <g class="float"><rect x="482" y="320" width="20" height="20" rx="3" fill="#c97b4a"/><ellipse cx="492" cy="308" rx="12" ry="15" fill="#2e9e5b"/></g>

  <!-- 飲水機 -->
  <g data-hot="water" data-label="飲水機">
    <rect x="530" y="300" width="40" height="100" rx="4" fill="#e8edf5" stroke="#8a96ab" stroke-width="3"/>
    <rect x="537" y="260" width="26" height="42" rx="9" fill="#9fd3ff" opacity=".85" stroke="#6aa9d8" stroke-width="2"/>
    <g class="float" fill="#fff"><circle cx="546" cy="284" r="2.5"/><circle cx="554" cy="274" r="2"/></g>
    <rect x="538" y="318" width="9" height="8" fill="#3157d5"/><rect x="553" y="318" width="9" height="8" fill="#e0563b"/>
    <rect x="536" y="334" width="28" height="5" fill="#8a96ab"/>
  </g>

  <!-- 辦公桌 2 與新人報到包 -->
  <rect x="582" y="340" width="98" height="12" rx="3" fill="#b5875a"/>
  <rect x="590" y="352" width="84" height="48" fill="#d2a777"/>
  <g data-hot="kit" data-label="新人報到包">
    <path d="M616 296 q16 -22 32 0" stroke="#c8402a" stroke-width="4" fill="none"/>
    <rect x="598" y="294" width="68" height="46" rx="5" fill="#ff8fa8" stroke="#c8402a" stroke-width="2"/>
    <text x="632" y="313" text-anchor="middle" font-size="10" font-weight="800" fill="#7a1f33">新人</text>
    <text x="632" y="327" text-anchor="middle" font-size="10" font-weight="800" fill="#7a1f33">報到包</text>
    <rect x="652" y="284" width="16" height="20" rx="2" fill="#fff" stroke="#3157d5" stroke-width="2"/><circle cx="660" cy="291" r="3" fill="#3157d5"/>
  </g>

  <!-- 時鐘 -->
  <g><circle cx="244" cy="250" r="18" fill="#fff" stroke="#5b6475" stroke-width="3"/><line x1="244" y1="250" x2="244" y2="238" stroke="#1d2433" stroke-width="2.5"/><g class="spin" style="animation-duration:20s"><circle cx="244" cy="250" r="16" fill="none"/><line x1="244" y1="250" x2="254" y2="250" stroke="#e0563b" stroke-width="2"/></g></g>
</svg>`,
  intro: [
    { s: "A", t: "接下來看條文 7「支援」和附錄 A.3、A.4：資源、能力、認知、溝通、文件化資訊，還有關注事項通報。", hot: "matrix" },
    { s: "U", t: "歡迎{aud}來到人資行政區。人資周怡君已經把訓練紀錄櫃的鑰匙準備好了。" },
    { s: "K", t: "{me}，條文 7 是 AIMS 的後勤補給線。記住：有做的事要拿得出紀錄，認知則是要人講得出來。" },
    { s: "R", t: "んちゃ～這一區我最熟！印表機、公布欄、飲水機…呃，飲水機應該不用稽核吧？" }
  ],
  steps: [
    {
      type: "choice", title: "AIMS 資源的決定與提供", req: ["7.1"],
      ask: [
        { s: "A", t: "先看 7.1。建立和維持 AIMS 需要哪些資源？是誰決定、誰核定的？請提供紀錄。" },
        { s: "R", t: "資源就是人、錢、工具！…還有我。" }
      ],
      prompt: "{me}，你要怎麼說明 AIMS 的資源？",
      hint: "7.1 有兩個動詞：「決定」和「提供」。最有力的證據通常在管理審查的資源決議和預算核定單裡，不是口頭說老闆很支持。",
      options: [
        {
          text: "「有《2026 年度 AIMS 資源需求表》，列了人力、預算和工具，3 月管理審查由林總核定，預算核定單在這裡。」",
          follow: {
            ask: [
              { s: "A", t: "好。那再請教：最近一次你們提出的資源需求沒有被核准，是什麼時候？後來怎麼處理？" },
              { s: "K", t: "（小聲）這題在看資源是不是「真的有在討論」，照實講就好。" }
            ],
            prompt: "你要怎麼回答？",
            options: [
              {
                text: "「公平性測試工具在 3 月被緩議，風險處理計畫 RTP-07 因此核准展延一季；Q2 管審重新提案通過，7 月已採購上線。」",
                grade: "C",
                evidence: "《2026 年度 AIMS 資源需求表》（2026-03-10 管理審查核定）；Q2 管理審查紀錄決議第 4 項；採購單 PO-2026-0712；RTP-07 展延核准紀錄",
                why: "資源有決定、有核定，被緩議的項目也有展延與後續決議，最後確實提供了。這就是 7.1 要看到的完整軌跡。",
                say: [
                  { s: "A", t: "需求、決議、採購單三份對得起來，被緩議的項目也有追蹤到結案。7.1 沒有問題。" },
                  { s: "R", t: "耶！那套工具還是我幫忙比價的呢～" }
                ]
              },
              {
                text: "「老實說沒有被拒絕過。那張需求表每年照前一年的抄，管審也都是照案通過，沒有特別討論。」",
                grade: "OBS",
                evidence: "2025 與 2026 年度《AIMS 資源需求表》內容相同；2026-03-10 管理審查紀錄資源議題僅記載「照案通過」，未見對照風險處理計畫檢討資源是否充足",
                why: "資源有決定也有提供，目前不算不符合；但需求表年年照抄，哪天風險處理計畫缺資源也不會被發現，所以是觀察項目。",
                finding: { req: "7.1", statement: "AIMS 資源需求已決定並經核定，惟 2025 與 2026 年度資源需求表內容相同，管理審查紀錄未見依風險處理計畫檢討資源充足性之討論。", fix: "資源需求之決定宜連結風險處理計畫與 AI 目標，並於管理審查留下討論與決議紀錄。" },
                say: [
                  { s: "A", t: "形式上有決定、有核定。但兩年的需求表一模一樣，我看不出資源是否足夠有被檢討過，記觀察項目。" }
                ]
              },
              {
                text: "「公平性測試工具原訂 6 月要到位，預算一直沒下來，就先擱著。沒有辦展延，也沒有替代做法。」",
                grade: "MIN",
                evidence: "風險處理計畫 RTP-07（公平性測試工具，原訂 2026-06-30 完成）逾期 4 個月；查無預算核定、展延申請或替代措施紀錄",
                why: "資源「決定」了卻沒有「提供」，而且逾期沒人處理。其他資源都正常到位，屬於個別未符合，判次要缺失。",
                finding: { req: "7.1", statement: "組織已決定之資源（風險處理計畫 RTP-07 所需之公平性測試工具）未依計畫提供，逾期 4 個月且無展延或替代措施之紀錄。", fix: "由管理階層重新決定該項資源之提供方式與時程，並建立資源需求未獲核准時之追蹤機制。" },
                say: [
                  { s: "A", t: "需求表上有這一項，實際上沒有提供，也沒有任何追蹤紀錄。這一項我會開次要缺失。" },
                  { s: "R", t: "嗚…原來「先擱著」也要留紀錄。" }
                ]
              }
            ]
          }
        },
        {
          text: "「AIMS 的顧問費、驗證費和訓練費都編在資訊部年度預算裡，林總核准過，只是沒有另外列一張 AIMS 的明細。」",
          grade: "OFI",
          evidence: "資訊部 2026 年度預算（2026-01-20 總經理核准）含 AIMS 顧問、驗證及訓練費用；AI 風險管理者任命書（2025-10-01）；無 AIMS 專屬資源明細",
          why: "資源有決定、有核准、也用得到，7.1 已符合。把 AIMS 的資源單獨列出來，管理審查時會更好討論，所以只是建議。",
          finding: { req: "7.1", statement: "AIMS 所需資源已納入資訊部年度預算並經核准，惟未單獨列示 AIMS 之資源項目，不易於管理審查時檢視其充足性。", fix: "可於年度預算或管理審查資料中單獨列示 AIMS 之人力、預算與工具需求。" },
          say: [
            { s: "A", t: "預算和任命書我都看到了，符合要求。建議把 AIMS 的資源單獨列出來，檢討時比較清楚。" }
          ]
        },
        {
          text: "「AIMS 沒有編預算，治理委員都是兼任、有空才做。風險處理計畫 9 項裡有 6 項，因為沒人沒錢，還沒開始。」",
          grade: "MAJ",
          evidence: "查無 AIMS 資源需求之決定或核定紀錄；AI 治理委員會 6 名成員均為兼任且無工時配置；風險處理計畫 9 項中 6 項逾期未啟動，原因均記載為「無資源」",
          why: "這不是漏一筆紀錄，而是資源根本沒有決定也沒有提供，多數風險處理做不下去，AIMS 達不到預期結果，所以是重大缺失。",
          finding: { req: "7.1", statement: "組織未決定亦未提供 AIMS 所需之資源；風險處理計畫 9 項中 6 項因無資源而逾期未啟動。", fix: "由最高管理階層決定並核定 AIMS 所需之人力、預算與工具，重新排定風險處理計畫時程並追蹤執行。" },
          say: [
            { s: "A", t: "資源沒有決定、也沒有提供，風險處理計畫大半停擺。這已經影響 AIMS 能否達成預期結果，是重大缺失。" },
            { s: "K", t: "（嘆氣）{me}，這一項要請林總親自出面，資源是最高管理階層的責任。" }
          ]
        }
      ]
    },
    {
      type: "drag", title: "AI 系統資源清冊", req: ["A.4.2", "A.4.3", "A.4.4"], hot: "resources",
      ask: [
        { s: "A", t: "接著看 A.4。DocuMind 這個 AI 系統用到哪些資源？有沒有文件化？請讓我看螢幕上那份清冊。", hot: "resources" },
        { s: "R", t: "我把清冊內容做成卡片了！{me}幫忙對到要求上，小心有一張是來亂的。" }
      ],
      prompt: "把資源文件拖到對應的要求（有一張是干擾卡，不要用）。",
      hint: "7.1 管的是「管理系統」的資源；A.4 管的是「AI 系統」的資源，再細分資料、工具、人力。辦公家具跟 AI 系統沒關係。",
      items: [
        { id: "a", text: "《AI 系統清冊》DocuMind 一筆，附系統架構圖與資料流程圖，標示資源由誰提供" },
        { id: "b", text: "資料集卡 DS-INV-2026Q2：來源、最後更新日、訓練／驗證／測試切分、已知偏差" },
        { id: "c", text: "《AI 工具清單》：框架與版本、標註工具、雲語 AI LLM API 的模型版本與授權條款" },
        { id: "d", text: "《AI 人力與能力矩陣》：生命週期各階段的角色、人數與能力缺口" },
        { id: "e", text: "2026 年度 AIMS 預算核定單與 AI 風險管理者任命書" },
        { id: "x", text: "總務的辦公家具與飲水機財產清冊" }
      ],
      slots: [
        { text: "A.4.2 資源文件化（總覽）", accept: "a" },
        { text: "A.4.3 資料資源", accept: "b" },
        { text: "A.4.4 工具資源", accept: "c" },
        { text: "A.4.6 人力資源", accept: "d" },
        { text: "7.1 AIMS 本身的資源", accept: "e" }
      ],
      grading: [[5, "C"], [4, "OFI"], [3, "OBS"], [0, "MIN"]],
      outcomes: {
        C: {
          grade: "C",
          evidence: "《AI 系統清冊 v1.3》（2026-09）DocuMind 一筆及架構圖、資料流程圖；資料集卡 4 張（抽查 DS-INV-2026Q2）；《AI 工具清單 v1.2》含雲語 AI LLM API 模型版本",
          why: "先有總覽，再分資料、工具、人力各自文件化，連第三方提供的 LLM API 都列進去了，A.4.2 到 A.4.4 都站得住。",
          say: [
            { s: "A", t: "總覽、資料、工具各有文件，第三方的 LLM API 也有列。家具清冊你沒有拿來充數，很好。" },
            { s: "R", t: "飲水機：我只是路過的…" }
          ]
        },
        OFI: {
          grade: "OFI",
          evidence: "《AI 系統清冊 v1.3》、資料集卡、《AI 工具清單 v1.2》內容完整；清冊未載明更新時機，現行版本為 2026-09",
          why: "資源都有文件化，已符合要求。只是清冊什麼時候該更新沒有寫清楚，雙週發布的步調下容易脫節，給個建議。",
          finding: { req: "A.4.2", statement: "AI 系統資源已識別並文件化，惟《AI 系統清冊》未載明更新時機（如新增資料集、工具或模型更版時）。", fix: "可於清冊或相關程序中明定更新時機，並與發布流程連結。" },
          say: [{ s: "A", t: "文件化有做到。建議明定清冊的更新時機，否則兩週發布一次，清冊很快就會落後。" }]
        },
        OBS: {
          grade: "OBS",
          evidence: "資料集卡 DS-INV-2026Q2 存放於資料科學家之專案資料夾；受稽方未能當場指出資料資源與工具資源文件之所在",
          why: "文件其實存在，但管理代表找不到、對不起來，代表資源資訊沒有被好好彙整。現在還不算缺失，放著不管就會變成缺失。",
          finding: { req: "A.4.3", statement: "資料資源之文件化資訊（資料集卡）已建立，惟存放於個別人員之專案資料夾，受稽方未能當場指出其所在及與 AI 系統清冊之對應。", fix: "將資料集卡納入 AI 系統清冊之連結並統一存放位置。" },
          say: [{ s: "A", t: "資料集卡後來是找到了，但只有吳佳穎知道放在哪裡。我先記觀察項目，請把對應關係整理清楚。" }]
        },
        MIN: {
          grade: "MIN",
          evidence: "受稽方提出之資源文件多數無法對應 A.4 各項要求；DocuMind 所使用之工具資源（含雲語 AI LLM API 之模型版本）未能提出文件化資訊",
          why: "A.4.4 要求把 AI 系統用的工具資源文件化；連 LLM API 用哪個版本都拿不出文件，這一項就是沒符合，判次要缺失。",
          finding: { req: "A.4.4", statement: "組織未能提出 DocuMind 所使用工具資源（含第三方 LLM API 之模型版本）之文件化資訊。", fix: "建立 AI 工具清單，記錄框架、函式庫、預訓練模型與外部 AI 服務之版本、來源及授權條款。" },
          say: [
            { s: "A", t: "資源文件對不起來，工具資源這一塊也提不出文件。A.4.4 我會開次要缺失。" },
            { s: "R", t: "嗚，卡片被排得亂七八糟…" }
          ]
        }
      }
    },
    {
      type: "multi", title: "能力與勝任證據", req: ["7.2", "A.4.6"], hot: "matrix",
      ask: [
        { s: "A", t: "看板上是 AI 職能矩陣。7.2：哪些人會影響 AI 績效？我要抽 MLOps 工程師和資料科學家各一位的勝任證據。", hot: "matrix" },
        { s: "R", t: "周怡君把檔案櫃打開了！{me}，哪些可以拿給{aud}當 7.2 的證據？", hot: "cabinet" }
      ],
      prompt: "勾選能證明「能力」的證據（可複選）。",
      hint: "證書只證明「有上課」，不證明「會做」。7.2 還要評估行動的有效性；而且「在組織控制下工作」的不只有正式員工。",
      options: [
        { text: "《AI 職能矩陣 v2.1》：資料科學家、MLOps、人為監管者、內稽員等角色的必要能力", correct: true },
        { text: "張家豪（MLOps）：漂移偵測訓練紀錄，加上部署檢核的實作考核與主管簽核", correct: true },
        { text: "吳佳穎（資料科學家）：公平性評估課程的課後測驗，以及模型同儕審查紀錄", correct: true },
        { text: "外包標註人員：標註規範訓練紀錄與每月標註一致性抽檢結果", correct: true },
        { text: "客戶成功部的人為監管者：AI 擷取錯誤案例演練的偵出率紀錄", correct: true },
        { text: "去年尾牙出席名單與員工旅遊報名表", correct: false },
        { text: "口頭說明：有簽到表就代表訓練有效，不需要另外評估", correct: false }
      ],
      grading: [[7, "C"], [6, "OFI"], [5, "OBS"], [0, "MIN"]],
      outcomes: {
        C: {
          grade: "C",
          evidence: "《AI 職能矩陣 v2.1》（2026-04）；抽樣 2 人（MLOps 工程師、資料科學家）之訓練紀錄、課後測驗與實作考核；外包標註人員 6 名之訓練與 2026-09 一致性抽檢紀錄",
          why: "必要能力有決定、抽樣的人有勝任證據、訓練後有評估有效性，外包和人為監管者也沒漏，7.2 與 A.4.6 都到位。",
          say: [
            { s: "A", t: "抽樣兩位的證據都齊，訓練之後還有測驗和實作考核。外包標註人員也有納入，沒有問題。" },
            { s: "K", t: "很好。「上完課」和「會做」之間差的就是有效性評估，這一步你們有補上。" }
          ]
        },
        OFI: {
          grade: "OFI",
          evidence: "《AI 職能矩陣 v2.1》及抽樣 2 人之勝任證據完整；矩陣以角色排列，未標示各角色對應之生命週期階段",
          why: "能力證據都有，已經符合。矩陣如果再標上「哪個生命週期階段需要誰」，跟 A.4.6 會對得更直接，屬於建議。",
          finding: { req: "A.4.6", statement: "人力資源及其能力已文件化，惟職能矩陣以角色排列，未標示各角色對應之 AI 系統生命週期階段。", fix: "可於職能矩陣增列生命週期階段欄位（開發、部署、運作、變更、維護、停止使用等）。" },
          say: [{ s: "A", t: "能力證據沒有問題。建議矩陣加上生命週期階段，哪個階段缺人會比較容易看出來。" }]
        },
        OBS: {
          grade: "OBS",
          evidence: "《AI 職能矩陣 v2.1》；受稽方說明時未能完整提出外包標註人員或人為監管者之能力證據，或以與能力無關之資料佐證",
          why: "正式員工的證據有了，但外包和人為監管者講不清楚。這些人一樣影響 AI 績效，現在不補齊，下次抽到就是缺失。",
          finding: { req: "7.2", statement: "受稽方說明勝任證據時，未能完整呈現外包標註人員及人為監管者之能力證據。", fix: "確認所有於組織控制下、影響 AI 績效之人員（含外包人員）均有對應之勝任證據。" },
          say: [{ s: "A", t: "正式員工的部分可以。外包人員和人為監管者的證據沒有講清楚，我先記觀察項目。" }]
        },
        MIN: {
          grade: "MIN",
          evidence: "受稽方提出之勝任證據缺漏多項；抽樣 2 人僅能提出訓練簽到表，未能提出訓練有效性評估紀錄",
          why: "7.2 要保存勝任的證據，也要評估訓練等行動有沒有效。只有簽到表，這兩件事都證明不了，判次要缺失。",
          finding: { req: "7.2", statement: "組織未能提出抽樣人員勝任之適切證據，亦無訓練有效性之評估紀錄，僅有訓練簽到表。", fix: "依職能矩陣補齊勝任證據，並以測驗、實作考核或主管評核評估訓練有效性。" },
          say: [
            { s: "A", t: "只有簽到表，我無法確認這兩位能勝任，也看不到有效性評估。這一項開次要缺失。" },
            { s: "R", t: "尾牙名單果然不能當證據…" }
          ]
        }
      }
    },
    {
      type: "choice", title: "認知：隨機訪談同仁", req: ["7.3"], hot: "printer",
      ask: [
        { s: "A", t: "7.3 認知的部分，我想隨機找一位同仁談三分鐘，可以嗎？" },
        { s: "R", t: "（緊張）隨、隨機嗎？" }
      ],
      prompt: "{me}，你要怎麼安排？",
      hint: "7.3 的證據不在文件裡，在人的嘴巴裡：知道 AI 政策、知道自己的貢獻、知道不遵守的後果。讓稽核員自己抽人，才有說服力。",
      options: [
        {
          text: "「請便！印表機旁邊剛好有位研發工程師，您直接問。」",
          follow: {
            ask: [
              { s: "A", t: "你好。公司有 AI 政策嗎？大概說什麼？客戶文件可以貼到免費的 AI 聊天工具嗎？違反的話會怎樣？" },
              { s: "R", t: "（小聲）加油，你可以的…" }
            ],
            prompt: "這位工程師會怎麼回答？（由你替他選）",
            options: [
              {
                text: "「有，v2.0，講當責、透明、公平、安全。客戶文件不能貼外部工具。我寫評測腳本就是在幫模型品質把關；違規會依獎懲辦法處理，也會害到客戶。」",
                grade: "C",
                evidence: "現場隨機訪談研發工程師 1 名：能說明 AI 政策 v2.0 要點、自身工作對 AIMS 之貢獻及違規後果；2026-04 全員 AI 認知課程測驗紀錄（應到 102 人、完訓 102 人）",
                why: "政策、自己的貢獻、不遵守的後果，三件事他都講得出來，而且是稽核員自己隨機抽的人，這就是最好的認知證據。",
                say: [
                  { s: "A", t: "政策重點、自己的角色、違規後果都答得出來，和訓練紀錄也一致。7.3 沒有問題。" },
                  { s: "R", t: "那位同仁等一下請你喝飲料！" }
                ]
              },
              {
                text: "「政策有啊，內網看得到；客戶資料不能亂貼我知道。至於我跟 AIMS 有什麼關係…那不是管理代表在負責的嗎？」",
                grade: "OBS",
                evidence: "現場隨機訪談研發工程師 1 名：知悉 AI 政策及資料使用限制，未能說明其工作對 AIMS 有效性之貢獻",
                why: "三項認知他答對兩項，而且只抽了一個人，還不足以說認知失效；但「AIMS 是別人的事」這種想法會傳染，列觀察項目。",
                finding: { req: "7.3", statement: "隨機訪談之研發工程師 1 名知悉 AI 政策及資料使用限制，惟未能說明其工作對 AIMS 有效性之貢獻。", fix: "認知宣導宜依職務說明各角色對 AIMS 之貢獻，並以抽問或測驗確認。" },
                say: [
                  { s: "A", t: "政策和紅線他知道，但說不出自己對 AIMS 的貢獻。樣本只有一位，我先記觀察項目。" }
                ]
              },
              {
                text: "「AI 政策？是公布欄那張海報嗎，沒細看耶。除錯的時候我會把客戶發票貼到免費的 AI 工具問問題，很方便，應該還好吧？」",
                grade: "MIN",
                evidence: "現場隨機訪談研發工程師 1 名：不知 AI 政策內容，表示曾將客戶文件貼入未經核准之外部 AI 工具且不知其後果；加抽同區 2 名人員，其中 1 名亦無法說明違規後果",
                why: "政策不知道、後果不知道，還真的做了違反守則的事；加抽也有人答不出來。全員課程有辦過，所以是次要缺失而不是重大。",
                finding: { req: "7.3", statement: "抽訪 3 名人員中，2 名無法說明未遵循 AIMS 要求事項之可能後果，其中 1 名不知 AI 政策內容，並表示曾將客戶文件輸入未經核准之外部 AI 工具。", fix: "重新實施 AI 政策與使用守則之認知宣導並確認理解；該使用外部工具之情事另依事故與矯正程序處理。" },
                say: [
                  { s: "A", t: "不知道政策，也不知道後果，而且實際發生把客戶文件貼到外部工具的情形。7.3 開次要缺失。" },
                  { s: "K", t: "{me}，這不只是認知問題，貼出去的客戶文件要馬上走事故通報，今天就處理。" }
                ]
              }
            ]
          }
        },
        {
          text: "「歡迎抽問，同仁都上過課也考過試。只是測驗只在到職時考一次，之後政策改版是靠內網公告。」",
          grade: "OFI",
          evidence: "新進人員 AI 認知課程與測驗紀錄（2025-10 起到職 14 人，完訓 14 人）；AI 政策 v2.0 以 2026-03-05 內網公告傳達；現場隨機訪談 1 名可正確說明政策、貢獻與後果",
          why: "抽問的人答得出來，認知是有的。只是政策改版後沒有再確認一次大家懂不懂，補個年度複訓會更穩，屬於建議。",
          finding: { req: "7.3", statement: "人員認知經抽訪確認符合要求，惟認知測驗僅於到職時實施，政策改版後未再確認人員理解情形。", fix: "可於政策或守則改版時，以簡短測驗或抽問確認人員之認知。" },
          say: [
            { s: "A", t: "我抽了一位，回答沒有問題。建議政策改版後也確認一次理解情形，不要只靠公告。" }
          ]
        },
        {
          text: "「訪談應該不用吧？3 月有寄全員信公告 AI 政策，寄件紀錄我調給您看。」",
          grade: "OBS",
          evidence: "2026-03-05 全員電子郵件公告 AI 政策 v2.0；無閱讀確認、測驗或其他認知確認紀錄；本次未能安排人員訪談",
          why: "一封信只能證明「有寄」，不能證明同仁「看懂」。這次沒辦法從人身上確認認知，稽核員會記下來，下次一定抽人問。",
          finding: { req: "7.3", statement: "AI 政策之宣導僅有 2026-03-05 全員電子郵件，無閱讀確認或理解確認之紀錄；本次稽核未能以訪談確認人員認知。", fix: "建立認知確認方式（測驗、抽問、簽署），並於後續稽核安排人員訪談。" },
          say: [
            { s: "A", t: "信件我看到了，但寄出去不等於同仁已經認知。這一項記觀察，後續稽核我會直接抽人訪談。" },
            { s: "R", t: "那封信我有看！…可是我是 AI，不算人數。" }
          ]
        }
      ]
    },
    {
      type: "hotspot", title: "內外部溝通的決定", req: ["7.4"],
      ask: [
        { s: "A", t: "7.4：與 AIMS 有關的內外部溝通，你們決定了嗎？溝通什麼、什麼時候、對誰、用什麼方式？" },
        { s: "A", t: "請帶我去看證據。" }
      ],
      prompt: "在辦公區點選可以證明「溝通已被決定」的物件。",
      hint: "7.4 要的是四個欄位：事項、時間、對象、方式。別忘了外部的溝通，例如模型更版要不要通知客戶。",
      targets: {
        commplan: {
          grade: "C",
          evidence: "《AIMS 溝通計畫表 v1.2》（2026-03）：11 項溝通事項，含模型更版前 14 天通知企業客戶、AI 事故通知；抽查 2026-09-22 模型更版公告紀錄 1 筆，與計畫相符",
          why: "事項、時間、對象、方式四欄都有，內部外部都涵蓋，抽一筆實際紀錄也對得上，7.4 做得很完整。",
          say: [
            { s: "A", t: "四個要素都有，外部溝通也列了。我抽 9 月那次模型更版公告，時間和對象都跟計畫一致。", hot: "commplan" },
            { s: "R", t: "公告是我提前 14 天按下發送的，一天都沒少！" }
          ]
        },
        calendar: {
          grade: "OBS",
          evidence: "受稽方以《訓練行事曆》說明溝通安排；該行事曆僅列內部課程與全員大會日期，未呈現溝通事項、對象與方式，亦未涵蓋外部溝通",
          why: "行事曆只有「時間」，而且只有內部活動。真正的溝通計畫表就在旁邊卻沒拿出來，證據力不夠，先記觀察。",
          finding: { req: "7.4", statement: "受稽方以訓練行事曆說明溝通之安排，該行事曆僅涵蓋內部活動之時間，未呈現溝通事項、對象與方式，亦未涵蓋對客戶等外部關注方之溝通。", fix: "以溝通計畫表完整呈現內外部溝通之事項、時間、對象與方式。" },
          say: [
            { s: "A", t: "這份行事曆只有內部活動的日期。對客戶的溝通、溝通方式都看不到，我先記觀察項目。", hot: "calendar" },
            { s: "K", t: "（小聲）{me}，公布欄上那張表才是 7.4 的主角啊…" }
          ]
        },
        mailbox: {
          grade: "OBS",
          evidence: "受稽方以 AI 關注事項通報信箱說明溝通機制；該信箱為人員通報管道，未能佐證組織已決定內外部溝通之事項、時間、對象與方式",
          why: "通報信箱是 A.3.3 的東西，是員工往上反映的單向管道，不能代表整個溝通規劃。拿錯證據，先記觀察。",
          finding: { req: "7.4", statement: "受稽方以關注事項通報信箱說明溝通機制，未能當場提出內外部溝通需要（事項、時間、對象、方式）之決定。", fix: "備妥溝通計畫表，並區分溝通規劃（7.4）與關注事項通報流程（A.3.3）。" },
          say: [
            { s: "A", t: "信箱是通報管道，不是溝通的規劃。模型更版何時通知客戶、誰通知，從這裡看不出來。記觀察項目。", hot: "mailbox" }
          ]
        }
      },
      other: {
        grade: "MIN",
        evidence: "受稽方未能於現場提出內外部溝通需要之決定（溝通事項、時間、對象、方式）",
        why: "7.4 的「應決定」沒有任何證據可以證實，稽核員只能判不符合。有做的事卻拿不出來，最可惜。",
        finding: { req: "7.4", statement: "組織未能提出與 AIMS 有關之內外部溝通需要之決定，包括溝通事項、時間、對象及方式。", fix: "建立溝通計畫表，涵蓋內部（政策、目標、稽核結果）與外部（模型更版、AI 事故、客戶要求）溝通。" },
        say: [
          { s: "A", t: "溝通的決定找不到證據，這一項我只能開次要缺失。" }
        ]
      }
    },
    {
      type: "choice", title: "文件化資訊的制定與管制", req: ["7.5"], hot: "dms",
      ask: [
        { s: "A", t: "來看文件管理系統。《AI 風險管理程序書》現行是哪一版？誰審查、誰核准？舊版怎麼避免被誤用？", hot: "dms" },
        { s: "A", t: "另外，模型卡、資料集卡，還有雲語 AI 的服務條款這類外部來源文件，你們怎麼管制？" }
      ],
      prompt: "你要怎麼說明文件管制？",
      hint: "7.5 有三層：該有哪些、制定更新時的識別與審查核可、之後的管制（存取、版本、留存）。AI 的文件常常不在文管系統裡，外部來源的也算。",
      options: [
        {
          text: "「現行 v1.3，陳育成審查、林總核准，舊版自動封存成唯讀。模型卡和資料集卡在模型登錄庫隨版本產生；雲語 AI 條款列在外來文件清單，每季核對。」",
          grade: "C",
          evidence: "文件管理系統：《AI 風險管理程序書 v1.3》（2026-02-20 核准）之版本歷程與存取權限設定；模型登錄庫 doc-v3.4 模型卡；《外來文件清單》2026-Q3 核對紀錄（雲語 AI 服務條款 2026-08 版）",
          why: "識別、審查核可、版本、存取都有管，模型卡和外部來源文件也在管制範圍內。AI 特有的文件沒有變成漏網之魚。",
          say: [
            { s: "A", t: "版本歷程、核准紀錄、權限設定都看到了，外來文件也有定期核對。7.5 沒有問題。" },
            { s: "R", t: "舊版一封存就打不開，我試過了，真的很嚴格！" }
          ]
        },
        {
          text: "「程序書的版本、核准、權限都在系統裡管，模型卡在模型登錄庫也有版本控制。只是文件總覽表沒有把模型登錄庫列進去。」",
          grade: "OFI",
          evidence: "文件管理系統版本與核准紀錄完整；模型登錄庫具版本控制；《文件總覽表 v2.0》未列示存放於模型登錄庫之模型卡與資料集卡",
          why: "文件都有受控，符合要求。只是總覽表少了模型登錄庫那一塊，新人或稽核員會找不到，補上去更完整。",
          finding: { req: "7.5", statement: "文件化資訊已受管制，惟《文件總覽表》未列示存放於模型登錄庫之模型卡與資料集卡及其存放位置。", fix: "可於文件總覽表增列存放於文管系統以外之 AIMS 文件化資訊及其位置。" },
          say: [
            { s: "A", t: "管制本身沒有問題。建議總覽表把模型登錄庫裡的文件也列進去，查找比較方便。" }
          ]
        },
        {
          text: "「現行 v1.3，已核准。另外 v1.4 草稿也開放全員下載，方便大家先看，上面沒有特別標示是草稿。」",
          grade: "OBS",
          evidence: "文件管理系統：《AI 風險管理程序書 v1.4》為未核准草稿，開放全員下載且無草稿標示，下載紀錄 3 人次；現行有效版本為 v1.3（2026-02-20 核准）",
          why: "現行版有核准、有管制，還沒出事；但沒標示的草稿到處流通，哪天有人照草稿做事就是不符合，所以是觀察項目。",
          finding: { req: "7.5", statement: "未經核准之《AI 風險管理程序書 v1.4》草稿開放全員下載且無草稿標示，已有 3 人次下載，存在被誤用為有效版本之風險。", fix: "未核准文件宜限制存取或加註草稿標示，並通知已下載人員。" },
          say: [
            { s: "A", t: "現行版沒有問題。但未核准的草稿沒有標示又開放下載，有被誤用的風險，我記觀察項目。" }
          ]
        },
        {
          text: "「內部文件都有管。雲語 AI 的服務條款…我們引用的是簽約時那一版，他們後來有沒有改，要再查一下。」",
          grade: "MIN",
          evidence: "《外來文件清單》所列雲語 AI 服務條款為 2025-09 版；供應商現行公告為 2026-08 版（資料處理條款有修訂）；清單無核對或更新紀錄",
          why: "7.5 明講外部來源的文件化資訊也要識別和管制。內部文件都管得好，只有這一份外來文件沒跟上，是個別未符合。",
          finding: { req: "7.5", statement: "組織所管制之外部來源文件（雲語 AI 服務條款）為 2025-09 版，與供應商現行 2026-08 版不一致，且無核對或更新紀錄。", fix: "建立外部來源文件之定期核對機制，並評估條款修訂對資料處理約定之影響。" },
          say: [
            { s: "A", t: "外來文件清單上的條款是去年 9 月版，供應商今年 8 月已經改版。外部來源文件未受管制，開次要缺失。" },
            { s: "R", t: "啊…人家改條款都不先講一聲的嗎！（其實有寄信）" }
          ]
        }
      ]
    },
    {
      type: "choice", title: "關注事項的通報流程", req: ["A.3.3"], hot: "mailbox",
      ask: [
        { s: "A", t: "假設工程師發現模型有偏差，主管卻要求照常上線，他可以向誰反映？可以匿名嗎？多久會得到回應？", hot: "mailbox" },
        { s: "R", t: "就是牆上那個紅色信箱…還有線上版喔！" }
      ],
      prompt: "你要怎麼說明通報流程？",
      hint: "A.3.3 要的是「定義並實施」一個流程。指引建議的重點：保密或匿名、防止報復、由合適的人受理、及時回應，而且要讓契約人員也知道。",
      options: [
        {
          text: "「《AI 關注事項通報程序》：線上平台可匿名、用案件編號查進度；法遵經理黃美玲受理，5 個工作天內首次回應，程序明訂禁止報復。今年 3 件都如期結案。」",
          grade: "C",
          evidence: "《AI 關注事項通報程序 v1.1》（2026-01）；2026 年案件登錄表 3 件（去識別化），首次回應 2 至 4 個工作天；新進人員及外包人員宣導紀錄",
          why: "流程有定義，也有實際案件證明在運作；匿名、防報復、回應時限這些指引重點都有，還宣導到外包人員。",
          say: [
            { s: "A", t: "流程有文件，3 件案件的回應時間都在規定內，外包人員也有宣導。A.3.3 沒有問題。" },
            { s: "K", t: "有通報案件不是壞事，代表同仁信任這個管道。零通報才要擔心。" }
          ]
        },
        {
          text: "「程序、匿名平台、受理人都有，案件也都有處理紀錄。只是處理時效沒有做統計，也沒有放進管理審查。」",
          grade: "OFI",
          evidence: "《AI 關注事項通報程序 v1.1》；2026 年案件登錄表 3 件均已結案；無處理時效統計，管理審查資料未含通報案件概況",
          why: "流程有定義、有實施，已符合 A.3.3。把時效統計起來往上報，能看出管道好不好用，這是加分題，屬於建議。",
          finding: { req: "A.3.3", statement: "關注事項通報流程已定義並實施，惟案件處理時效未經統計，亦未以去識別化方式向管理階層報告。", fix: "可統計案件數與處理時效，以去識別化方式納入 AIMS 績效報告。" },
          say: [
            { s: "A", t: "流程有在運作，符合要求。建議把處理時效統計起來，去識別化後向管理階層報告。" }
          ]
        },
        {
          text: "「流程有，信箱和平台都可以匿名。今年零通報，代表我們沒什麼問題！外包標註人員那邊倒是沒有特別宣導。」",
          grade: "OBS",
          evidence: "《AI 關注事項通報程序 v1.1》已建立；2026 年通報 0 件；外包標註人員 6 名之入場說明教材未包含通報管道；抽訪外包人員 1 名不知有此管道",
          why: "流程有定義、管道也開著，還不到不符合。但零通報加上外包人員不知道管道，很可能是「沒人知道」而不是「沒問題」。",
          finding: { req: "A.3.3", statement: "關注事項通報流程已建立，惟 2026 年無通報案件，且外包標註人員之入場說明未包含通報管道，抽訪 1 名外包人員不知有此管道。", fix: "將通報管道納入外包人員入場說明與年度宣導，並檢視零通報之原因。" },
          say: [
            { s: "A", t: "流程是有的。但外包人員不知道這個管道，零通報不一定代表沒有問題，我記觀察項目。" },
            { s: "R", t: "信箱：我每天都在等信，好寂寞…" }
          ]
        },
        {
          text: "「有問題就寫信給自己的主管，主管會處理。匿名沒有，回覆時間也沒有訂，反正大家都很熟。」",
          grade: "MIN",
          evidence: "受稽方表示人員以電子郵件向直屬主管反映；查無關注事項通報流程之文件、受理權責或處理紀錄；牆上信箱自 2026-01 設置後未曾開啟",
          why: "A.3.3 要求「定義並實施」通報流程；只有「找主管」不算定義過的流程，何況關注的對象可能就是主管。未符合，判次要缺失。",
          finding: { req: "A.3.3", statement: "組織未定義人員通報 AI 相關關注事項之流程；現行作法為向直屬主管反映，無受理權責、保密措施及處理紀錄。", fix: "定義並實施通報流程（可擴充既有申訴管道），涵蓋保密或匿名、受理與調查權責、防止報復及回應時限。" },
          say: [
            { s: "A", t: "向主管反映不是一個已定義的流程，如果關注的對象就是主管，人員沒有其他管道。開次要缺失。" },
            { s: "K", t: "{me}，公司其實有既有的申訴管道，把 AI 關注事項納進去就能改善，不必另起爐灶。" }
          ]
        }
      ]
    },
    {
      type: "inspect", title: "辦公區巡視", req: ["7.5", "7.3"], seconds: 45,
      ask: [
        { s: "A", t: "文件看得差不多了。我在辦公區走一圈，看看現場的實際情況。" },
        { s: "K", t: "{me}，現場巡視最容易出狀況。看到不對的地方就自己先講，主動發現跟被發現，差很多。" },
        { s: "R", t: "快快快！{aud}已經往印表機那邊走過去了！" }
      ],
      prompt: "搶在稽核員之前，點出辦公區裡有問題的地方！",
      hint: "注意三種東西：沒人領的紙本、牆上貼的舊版本、不該被看到的帳號密碼。再看看新人第一天會拿到什麼。",
      items: {
        printer: {
          note: "你主動指出：印表機上有一份沒人領的《AI 風險登錄表》，立刻收回並請列印者說明。",
          found: {
            grade: "OBS",
            evidence: "印表機出紙匣留有標示「機密」之《AI 風險登錄表 v3》6 頁，列印時間為 2 日前；受稽方主動發現並當場收回，文管系統未設定機密文件列印管制",
            why: "機密文件晾在印表機上兩天，保護是有破口的。但你自己先發現、當場處理，稽核員通常會記觀察，請你把列印管制補上。",
            finding: { req: "7.5", statement: "標示機密之《AI 風險登錄表 v3》6 頁留置於公用印表機出紙匣達 2 日；受稽方已主動收回，惟機密文件之列印尚無管制措施。", fix: "對機密等級之文件化資訊設定列印管制（如感應取件、浮水印）並宣導。" }
          },
          missed: {
            grade: "MIN",
            evidence: "稽核員於公用印表機出紙匣發現標示「機密」之《AI 風險登錄表 v3》6 頁，列印時間為 2 日前，無人領取，該區為訪客可進入之開放辦公區",
            why: "7.5 要求文件化資訊受適切保護，避免機密外洩。被稽核員撿到機密文件，就是保護沒做到，單一事件判次要缺失。",
            finding: { req: "7.5", statement: "標示機密之《AI 風險登錄表 v3》6 頁留置於訪客可進入區域之公用印表機達 2 日，文件化資訊未受適切保護。", fix: "收回並調查該文件之流向；對機密文件設定列印管制並宣導。" }
          }
        },
        poster: {
          note: "你主動指出：公布欄的《AI 使用守則》海報還是 v1.0，現行是 v2.0，馬上換掉並清查其他張貼處。",
          found: {
            grade: "OBS",
            evidence: "公布欄張貼之《AI 使用守則》為 v1.0（2025-02）；現行版本為 v2.0（2026-03），新增生成式 AI 之資料輸入限制；受稽方主動發現並當場更換",
            why: "舊版海報少了最重要的資料紅線。你當場換掉是對的，但其他樓層有沒有舊版還不知道，稽核員會記觀察追蹤。",
            finding: { req: "7.5", statement: "公布欄張貼之《AI 使用守則》為已作廢之 v1.0；受稽方已當場更換，惟張貼版本未列入文件發行清單，其他張貼處尚未清查。", fix: "將張貼版本列入發行清單，文件改版時一併回收更換。" }
          },
          missed: {
            grade: "MIN",
            evidence: "稽核員發現公布欄張貼之《AI 使用守則》為 v1.0（2025-02）；現行 v2.0（2026-03）新增之生成式 AI 資料輸入限制未見於張貼版本；發行清單未涵蓋張貼版本",
            why: "作廢的版本還在現場給大家看，代表變更控制沒有管到張貼出去的那一份。這是 7.5 版本管制的個別未符合。",
            finding: { req: "7.5", statement: "已作廢之《AI 使用守則 v1.0》仍張貼於公布欄供人員參閱，文件發行清單未涵蓋張貼版本，變更未受控制。", fix: "回收作廢版本，將張貼版本納入發行清單並於改版時同步更換。" }
          }
        },
        sticky: {
          note: "你主動指出：螢幕邊貼著寫有文管系統管理者帳密的便利貼，當場撕除、變更密碼並檢查登入紀錄。",
          found: {
            grade: "C",
            evidence: "資源清冊螢幕邊貼有文件管理系統管理者帳號密碼之便利貼；受稽方主動發現，當場撕除並變更密碼，調閱近 30 日登入紀錄無異常，已開立矯正單 CAR-2026-031",
            why: "自己發現、當場撕掉、改密碼、查紀錄、開矯正單，一口氣做完沒有留尾巴。處理得這麼完整，稽核員不會再開發現。",

          },
          missed: {
            grade: "MIN",
            evidence: "稽核員發現資源清冊螢幕邊貼有文件管理系統管理者帳號密碼之便利貼，該帳號可變更文件核准狀態與存取權限",
            why: "管理者帳密貼在螢幕邊，誰都能改文件的核准狀態，7.5 的存取控制等於開了一個洞。現場被看到，就是次要缺失。",
            finding: { req: "7.5", statement: "文件管理系統管理者帳號密碼以便利貼張貼於開放辦公區螢幕旁，文件化資訊之存取未受適切控制。", fix: "立即變更密碼並檢視登入紀錄；宣導帳密保管規定，管理者帳號採多因子驗證。" }
          }
        },
        kit: {
          note: "你主動指出：新人報到包裡沒放《AI 使用守則》和通報管道說明，當場請周怡君補進去。",
          found: {
            grade: "OFI",
            evidence: "新人報到包內容清單未含《AI 使用守則 v2.0》及關注事項通報管道說明；新進人員訓練課程已涵蓋上述內容（2026-10 到職 2 人完訓）；受稽方主動提出並補入",
            why: "新人訓練課堂上其實都有教，認知沒有缺口。報到包補上紙本只是讓新人第一天就看得到，算是錦上添花的建議。",
            finding: { req: "7.3", statement: "新進人員認知訓練已涵蓋 AI 使用守則與通報管道，惟新人報到包未附相關資料；受稽方已主動補入。", fix: "可將 AI 使用守則與通報管道說明列入報到包內容清單。" }
          },
          missed: {
            grade: "OBS",
            evidence: "稽核員查看新人報到包，內容清單未含《AI 使用守則 v2.0》及關注事項通報管道說明；2026-10 到職 2 人之訓練排定於到職後第 3 週",
            why: "新人拿到帳號就能用 AI 工具，卻要等第三週上課才知道守則。還沒出事，但這段空窗期有風險，所以是觀察項目。",
            finding: { req: "7.3", statement: "新人報到包未含 AI 使用守則與通報管道說明，新進人員於到職後第 3 週始接受 AI 認知訓練，期間已可使用 AI 工具。", fix: "於到職首日提供 AI 使用守則，或於完成認知訓練後再開通 AI 工具權限。" }
          }
        }
      },
      after: {
        all: [
          { s: "A", t: "現場的問題你們都先一步指出來，也當場處理了。能自己發現問題，表示管理系統有在運作。" },
          { s: "R", t: "{me}眼睛也太利了吧！比我的影像辨識還準！" }
        ],
        some: [
          { s: "A", t: "有幾項你們自己先發現了，這很好；其餘是我巡視時看到的，會一併列入報告。" },
          { s: "K", t: "沒抓到的那幾項，回去排進每月的自主巡檢表，下次就不會漏。" }
        ],
        none: [
          { s: "A", t: "巡視時我看到幾個狀況：印表機上的文件、公布欄的舊版守則、螢幕邊的便利貼。這些都會列入報告。" },
          { s: "R", t: "嗚嗚，我只顧著看{aud}走路，忘了看旁邊…" }
        ]
      }
    }
  ],
  outro: [
    { s: "A", t: "支援面的查核到這裡。我把這個流程的稽核結果整理成報告，請你確認。" },
    { s: "K", t: "{me}辛苦了。條文 7 的缺失多半出在「有做但沒留證據」和「改版沒同步」，回去對照報告逐項檢查。" },
    { s: "R", t: "下一站是研發部！我先去把公布欄的海報換成新版～" }
  ],
  tips: [
    "7.1 要看到資源「決定」與「提供」的完整軌跡：管理審查的資源決議、預算核定，以及被緩議項目的後續追蹤。",
    "7.2 的證書只證明有上課；還要評估訓練有效性，並涵蓋外包人員與人為監管者等「在組織控制下」的人。",
    "7.3 的證據在人的嘴巴裡：AI 政策、自己的貢獻、不遵守的後果。一封全員信不能證明同仁已經認知。",
    "7.5 管的不只是程序書：模型卡、資料集卡、外部來源文件（如 LLM 供應商服務條款）和張貼出去的版本都要受控。",
    "A.3.3 要「定義並實施」通報流程；零通報不一定是好事，可能是大家不知道或不敢用這個管道。"
  ]
});
