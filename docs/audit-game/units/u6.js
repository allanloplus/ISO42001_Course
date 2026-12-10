/* 單元 6｜機房與維運監控中心
 * 查核：A.4.5、A.6.2.6、A.6.2.7、A.6.2.8 */
(window.AUDIT_UNITS = window.AUDIT_UNITS || []).push({
  id: "u6", no: 6,
  title: "AI 系統運作、監控、技術文件與事件日誌",
  place: "機房與維運監控中心",
  room: "dc",
  reqs: ["A.4.5", "A.6.2.6", "A.6.2.7", "A.6.2.8"],
  audStart: [300, 508],
  scene: `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <linearGradient id="u6-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6eef8"/><stop offset="1" stop-color="#d3deec"/></linearGradient>
    <linearGradient id="u6-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c2cddd"/><stop offset="1" stop-color="#a3b1c6"/></linearGradient>
    <linearGradient id="u6-rack" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#232a3b"/><stop offset="1" stop-color="#39435c"/></linearGradient>
  </defs>
  <rect width="960" height="402" fill="url(#u6-wall)"/>
  <rect y="402" width="960" height="138" fill="url(#u6-floor)"/>
  <rect y="394" width="960" height="10" fill="#8f9db4"/>
  <g stroke="#8494ad" stroke-width="2" opacity=".5"><line x1="0" y1="446" x2="960" y2="446"/><line x1="0" y1="492" x2="960" y2="492"/><line x1="120" y1="402" x2="60" y2="540"/><line x1="300" y1="402" x2="270" y2="540"/><line x1="480" y1="402" x2="480" y2="540"/><line x1="660" y1="402" x2="690" y2="540"/><line x1="840" y1="402" x2="900" y2="540"/></g>
  <text x="480" y="24" text-anchor="middle" font-size="13" fill="#7b889e" letter-spacing="6">艾倫普拉斯科技　B1　機房與維運監控中心</text>

  <!-- 天花板線槽與資料流 -->
  <rect x="210" y="30" width="440" height="6" rx="3" fill="#9aa6bc"/>
  <path class="flow" d="M112 118 V33 H344" stroke="#3157d5" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/>
  <path class="flow" d="M166 118 V38 H344" stroke="#0f8b8d" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/>

  <!-- 精密空調 -->
  <g data-hot="ac" data-label="精密空調">
    <rect x="20" y="40" width="180" height="58" rx="8" fill="#fff" stroke="#8a96ab" stroke-width="3"/>
    <g><circle cx="52" cy="69" r="20" fill="#e8edf5" stroke="#8a96ab" stroke-width="2"/><g class="spin"><circle cx="52" cy="69" r="17" fill="none"/><path d="M52 52 v34 M35 69 h34" stroke="#5b6475" stroke-width="4" stroke-linecap="round"/></g></g>
    <g><circle cx="100" cy="69" r="20" fill="#e8edf5" stroke="#8a96ab" stroke-width="2"/><g class="spin" style="animation-duration:1.4s"><circle cx="100" cy="69" r="17" fill="none"/><path d="M100 52 v34 M83 69 h34" stroke="#5b6475" stroke-width="4" stroke-linecap="round"/></g></g>
    <text x="160" y="62" text-anchor="middle" font-size="10" font-weight="800" fill="#5b6475">精密空調</text>
    <rect x="136" y="70" width="48" height="18" rx="4" fill="#13294f"/><text x="160" y="83" text-anchor="middle" font-size="11" font-weight="800" fill="#7be0ff">22.0°C</text>
  </g>
  <g stroke="#9fd3ff" stroke-width="2.5" fill="none" opacity=".8"><path class="flow" d="M40 102 q-6 8 0 14" stroke-dasharray="4 4"/><path class="flow" d="M76 102 q6 8 0 14" stroke-dasharray="4 4"/></g>

  <!-- GPU 訓練伺服器機櫃 -->
  <g data-hot="rack" data-label="GPU 訓練伺服器機櫃">
    <rect x="24" y="120" width="90" height="280" rx="5" fill="url(#u6-rack)" stroke="#161b28" stroke-width="3"/>
    <text x="69" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">GPU 訓練機櫃</text>
    <g fill="#10141f" stroke="#55617d" stroke-width="1.5"><rect x="32" y="144" width="74" height="38" rx="3"/><rect x="32" y="186" width="74" height="38" rx="3"/><rect x="32" y="228" width="74" height="38" rx="3"/><rect x="32" y="270" width="74" height="38" rx="3"/></g>
    <rect x="32" y="312" width="74" height="38" rx="3" fill="#10141f" stroke="#e8961e" stroke-width="2"/>
    <g font-size="9" font-weight="700" fill="#9fe0ff"><text x="38" y="158">GPU-01</text><text x="38" y="200">GPU-02</text><text x="38" y="242">GPU-03</text><text x="38" y="284">GPU-04</text></g>
    <text x="38" y="326" font-size="9" font-weight="700" fill="#ffc46b">GPU-05</text>
    <g fill="#4cd18b"><circle class="blink" cx="42" cy="170" r="3"/><circle cx="52" cy="170" r="3"/><circle class="blink" style="animation-delay:.4s" cx="42" cy="212" r="3"/><circle class="blink" style="animation-delay:.8s" cx="52" cy="212" r="3"/><circle cx="42" cy="254" r="3"/><circle class="blink" style="animation-delay:.2s" cx="52" cy="254" r="3"/><circle class="blink" style="animation-delay:.6s" cx="42" cy="296" r="3"/><circle cx="52" cy="296" r="3"/><circle class="blink" style="animation-delay:.3s" cx="42" cy="338" r="3"/></g>
    <circle class="blink" style="animation-delay:.5s" cx="52" cy="338" r="3" fill="#ffc46b"/>
    <g fill="none" stroke="#55617d" stroke-width="2"><path d="M66 170 h34 M66 212 h34 M66 254 h34 M66 296 h34 M66 338 h34"/></g>
    <g><g class="spin" style="animation-duration:1s"><circle cx="92" cy="156" r="6" fill="none"/><path d="M92 150 v12 M86 156 h12" stroke="#7b88a5" stroke-width="2"/></g><g class="spin" style="animation-duration:1.2s"><circle cx="92" cy="240" r="6" fill="none"/><path d="M92 234 v12 M86 240 h12" stroke="#7b88a5" stroke-width="2"/></g><g class="spin" style="animation-duration:.9s"><circle cx="92" cy="324" r="6" fill="none"/><path d="M92 318 v12 M86 324 h12" stroke="#7b88a5" stroke-width="2"/></g></g>
    <g stroke="#55617d" stroke-width="2"><path d="M34 362 h70 M34 370 h70 M34 378 h70 M34 386 h70"/></g>
  </g>

  <!-- 日誌伺服器 -->
  <g data-hot="logsrv" data-label="日誌伺服器 LOG-01">
    <rect x="122" y="120" width="90" height="280" rx="5" fill="url(#u6-rack)" stroke="#161b28" stroke-width="3"/>
    <text x="167" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">日誌伺服器</text>
    <rect x="130" y="144" width="74" height="30" rx="3" fill="#10141f" stroke="#55617d" stroke-width="1.5"/>
    <text x="167" y="163" text-anchor="middle" font-size="10" font-weight="700" fill="#9fe0ff">LOG-01</text>
    <g fill="#1b2233" stroke="#55617d" stroke-width="1.5"><rect x="130" y="180" width="34" height="22" rx="2"/><rect x="170" y="180" width="34" height="22" rx="2"/><rect x="130" y="206" width="34" height="22" rx="2"/><rect x="170" y="206" width="34" height="22" rx="2"/><rect x="130" y="232" width="34" height="22" rx="2"/><rect x="170" y="232" width="34" height="22" rx="2"/></g>
    <g fill="#4cd18b"><circle class="blink" cx="138" cy="191" r="2.5"/><circle class="blink" style="animation-delay:.3s" cx="178" cy="191" r="2.5"/><circle class="blink" style="animation-delay:.6s" cx="138" cy="217" r="2.5"/><circle cx="178" cy="217" r="2.5"/><circle class="blink" style="animation-delay:.9s" cx="138" cy="243" r="2.5"/></g>
    <circle class="blink" cx="178" cy="243" r="2.5" fill="#ff6b5b"/>
    <rect x="130" y="264" width="74" height="48" rx="3" fill="#10141f" stroke="#ff6b5b" stroke-width="1.5"/>
    <text x="167" y="279" text-anchor="middle" font-size="9" fill="#cfe0ff">磁碟使用率</text>
    <rect x="136" y="285" width="62" height="8" rx="4" fill="#39435c"/><rect x="136" y="285" width="59" height="8" rx="4" fill="#ff6b5b"/>
    <text class="blink" x="167" y="306" text-anchor="middle" font-size="11" font-weight="800" fill="#ff8a7c">96%</text>
    <path class="slide" d="M140 330 h14" stroke="#7be0a4" stroke-width="4" stroke-linecap="round"/>
    <text x="167" y="350" text-anchor="middle" font-size="8" fill="#9aa6bc">寫入中…</text>
    <g stroke="#55617d" stroke-width="2"><path d="M132 362 h70 M132 370 h70 M132 378 h70 M132 386 h70"/></g>
  </g>

  <!-- 技術文件架 -->
  <g data-hot="docs" data-label="模型卡／技術文件架">
    <rect x="226" y="112" width="102" height="178" rx="4" fill="#8a6b4a"/>
    <text x="277" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">技術文件架</text>
    <rect x="232" y="134" width="90" height="74" fill="#6f5437"/><rect x="232" y="214" width="90" height="70" fill="#6f5437"/>
    <g><rect x="236" y="138" width="26" height="68" fill="#ff5c80"/><rect x="264" y="138" width="26" height="68" fill="#3157d5"/><rect x="292" y="144" width="26" height="62" fill="#0f8b8d"/></g>
    <g font-size="9" font-weight="700" fill="#fff"><text transform="translate(253 202) rotate(-90)">模型卡 v3.2</text><text transform="translate(281 202) rotate(-90)">運作手冊</text><text transform="translate(309 202) rotate(-90)">日誌規格</text></g>
    <g><rect x="236" y="218" width="26" height="64" fill="#e8961e"/><rect x="264" y="218" width="26" height="64" fill="#7a5af8"/><rect x="294" y="236" width="24" height="46" fill="#f3f5f9"/></g>
    <g font-size="8" font-weight="700" fill="#fff"><text transform="translate(253 280) rotate(-90)">故障管理計畫</text><text transform="translate(281 280) rotate(-90)">文件需求對照</text></g>
  </g>

  <!-- UPS -->
  <g data-hot="ups" data-label="UPS 不斷電系統">
    <rect x="226" y="306" width="70" height="94" rx="5" fill="#3a4256" stroke="#161b28" stroke-width="3"/>
    <text x="261" y="326" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">UPS</text>
    <rect x="236" y="336" width="50" height="16" rx="3" fill="#10141f"/><rect class="pulse" x="239" y="339" width="40" height="10" rx="2" fill="#4cd18b"/>
    <text x="261" y="368" text-anchor="middle" font-size="10" fill="#9fe0ff">電量 98%</text>
    <circle class="blink" cx="261" cy="384" r="4" fill="#4cd18b"/>
  </g>

  <!-- 滅火器 -->
  <g data-hot="ext" data-label="氣體滅火器">
    <rect x="306" y="342" width="22" height="58" rx="8" fill="#e0563b" stroke="#9c2f1b" stroke-width="2"/>
    <rect x="312" y="332" width="10" height="12" fill="#5b6475"/><path d="M322 336 q12 2 10 16" stroke="#2b3245" stroke-width="3" fill="none"/>
    <rect x="309" y="358" width="16" height="16" fill="#fff"/><text x="317" y="370" text-anchor="middle" font-size="9" font-weight="800" fill="#e0563b">火</text>
    <text x="317" y="324" text-anchor="middle" font-size="10" fill="#5b6475">滅火器</text>
  </g>

  <!-- 監控大螢幕 -->
  <g data-hot="wall" data-label="監控大螢幕：漂移告警、F1 趨勢、延遲">
    <rect x="344" y="42" width="304" height="166" rx="8" fill="#161b28"/>
    <rect class="screen" x="352" y="50" width="288" height="150" fill="#0d1f3d"/>
    <text x="362" y="68" font-size="12" font-weight="800" fill="#fff">DocuMind 維運監控</text>
    <circle class="blink" cx="626" cy="63" r="5" fill="#4cd18b"/><text x="614" y="67" text-anchor="end" font-size="9" fill="#7be0a4">線上 doc-v3.4</text>
    <rect x="360" y="76" width="150" height="116" rx="4" fill="#132b52"/>
    <text x="368" y="90" font-size="9" fill="#cfe0ff">F1 分數（每週）</text>
    <line class="flow" x1="366" y1="124" x2="504" y2="124" stroke="#ffc46b" stroke-width="1.5" stroke-dasharray="5 4"/>
    <text x="370" y="136" font-size="8" fill="#ffc46b">門檻 0.90</text>
    <polyline points="368,108 388,106 408,110 428,114 448,130 468,118 488,104 502,102" fill="none" stroke="#7be0a4" stroke-width="2.5"/>
    <circle cx="448" cy="130" r="4" fill="#ff6b5b"/><circle class="pulse" cx="502" cy="102" r="4" fill="#7be0a4"/>
    <g stroke="#2e4a7d" stroke-width="1"><line x1="366" y1="150" x2="504" y2="150"/><line x1="366" y1="178" x2="504" y2="178"/></g>
    <g font-size="8" fill="#8fa9d6"><text x="368" y="188">9月</text><text x="430" y="188">10月</text><text x="486" y="188">本週</text></g>
    <rect x="518" y="76" width="116" height="42" rx="4" fill="#4a1c22" stroke="#ff6b5b" stroke-width="1.5"/>
    <text x="526" y="91" font-size="10" font-weight="800" fill="#ff8a7c">▲ 漂移告警</text><circle class="blink" cx="624" cy="87" r="4" fill="#ff6b5b"/>
    <text x="526" y="108" font-size="9" fill="#ffd0c8">合約類 PSI 0.23｜未確認</text>
    <rect x="518" y="124" width="56" height="68" rx="4" fill="#132b52"/><rect x="578" y="124" width="56" height="68" rx="4" fill="#132b52"/>
    <g font-size="8" fill="#cfe0ff" text-anchor="middle"><text x="546" y="140">p95 延遲</text><text x="606" y="140">可用率</text></g>
    <g font-size="13" font-weight="800" fill="#7be0ff" text-anchor="middle"><text x="546" y="164">820</text><text x="606" y="164">99.95</text></g>
    <g font-size="8" fill="#8fa9d6" text-anchor="middle"><text x="546" y="180">毫秒</text><text x="606" y="180">%</text></g>
  </g>

  <!-- 值班表白板 -->
  <g data-hot="roster" data-label="值班表白板">
    <rect x="664" y="50" width="138" height="134" rx="5" fill="#fff" stroke="#9aa6bc" stroke-width="4"/>
    <text x="733" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#1d2433">維運值班表</text>
    <g stroke="#d3dbe8" stroke-width="1.5"><line x1="672" y1="78" x2="794" y2="78"/><line x1="672" y1="100" x2="794" y2="100"/><line x1="672" y1="122" x2="794" y2="122"/><line x1="672" y1="144" x2="794" y2="144"/><line x1="712" y1="78" x2="712" y2="166"/></g>
    <g font-size="10" fill="#3a4256"><text x="676" y="94">日班</text><text x="676" y="116">夜班</text><text x="676" y="138">假日</text><text x="676" y="160">二線</text></g>
    <g font-size="10" font-weight="700" fill="#3157d5"><text x="718" y="94">張家豪</text><text x="718" y="116">維運輪值</text><text x="718" y="138">待命 on-call</text><text x="718" y="160">陳育成</text></g>
    <rect x="690" y="184" width="86" height="6" rx="2" fill="#9aa6bc"/><rect x="700" y="179" width="20" height="6" fill="#3157d5"/><rect x="724" y="179" width="20" height="6" fill="#e0563b"/>
  </g>

  <!-- 門與門禁刷卡機 -->
  <rect x="852" y="74" width="92" height="262" rx="4" fill="#b9c4d6" stroke="#7b889e" stroke-width="4"/>
  <rect x="868" y="92" width="60" height="70" rx="3" fill="#dff1ff" stroke="#7b889e" stroke-width="2"/>
  <circle cx="866" cy="216" r="5" fill="#5b6475"/>
  <rect x="852" y="56" width="92" height="16" rx="3" fill="#2e9e5b"/><text x="898" y="68" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">出口 EXIT</text>
  <g data-hot="door" data-label="門禁刷卡機">
    <rect x="814" y="200" width="28" height="48" rx="4" fill="#2b3245" stroke="#161b28" stroke-width="2"/>
    <rect x="819" y="206" width="18" height="14" rx="2" fill="#0d1f3d"/><circle class="blink" cx="828" cy="232" r="4" fill="#4cd18b"/>
    <text x="828" y="194" text-anchor="middle" font-size="10" fill="#5b6475">門禁</text>
  </g>

  <!-- 監控台 -->
  <rect x="350" y="332" width="330" height="12" rx="3" fill="#5b6781"/>
  <rect x="362" y="344" width="306" height="56" fill="#7d8ba3"/><rect x="362" y="344" width="306" height="8" fill="#6b7891"/>
  <g data-hot="alert" data-label="螢幕：告警通知設定">
    <rect x="372" y="240" width="124" height="84" rx="5" fill="#2b3245"/>
    <rect class="screen" x="378" y="246" width="112" height="72" fill="#1b2a4a"/>
    <text x="434" y="261" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">告警通知設定</text>
    <g font-size="8" fill="#cfe0ff"><text x="384" y="277">規則：漂移 PSI ＞ 0.20</text><text x="384" y="291">通知方式：電子郵件</text><text x="384" y="305">收件人：</text></g>
    <rect x="416" y="296" width="68" height="13" rx="3" fill="#39435c"/><text x="450" y="306" text-anchor="middle" font-size="9" font-weight="700" fill="#ffe66b">kevin.lin</text>
    <rect class="blink" x="486" y="298" width="2" height="10" fill="#fff"/>
    <rect x="426" y="324" width="16" height="9" fill="#5b6475"/>
  </g>
  <g data-hot="inventory" data-label="螢幕：系統與運算資源清冊">
    <rect x="508" y="246" width="110" height="78" rx="5" fill="#2b3245"/>
    <rect class="screen" x="514" y="252" width="98" height="66" fill="#0f2f57"/>
    <text x="563" y="266" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">運算資源清冊 v1.4</text>
    <g font-size="8" fill="#cfe0ff"><text x="520" y="281">地端 GPU-01～04</text><text x="520" y="293">日誌 LOG-01</text><text x="520" y="305">公有雲 台灣區域</text></g>
    <rect x="520" y="309" width="50" height="5" rx="2" fill="#2e4a7d"/><rect class="pulse" x="520" y="309" width="34" height="5" rx="2" fill="#7be0a4"/>
    <text x="576" y="315" font-size="7" fill="#7be0a4">kWh/月</text>
    <rect x="555" y="324" width="16" height="9" fill="#5b6475"/>
  </g>
  <g data-hot="handover" data-label="值班交接簿">
    <rect x="628" y="298" width="50" height="34" rx="3" fill="#3157d5" stroke="#1f3a9c" stroke-width="2"/>
    <rect x="632" y="298" width="5" height="34" fill="#1f3a9c"/>
    <text x="657" y="313" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">值班</text>
    <text x="657" y="325" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">交接簿</text>
  </g>
  <g><rect x="396" y="336" width="60" height="6" rx="2" fill="#2b3245"/><rect x="530" y="336" width="54" height="6" rx="2" fill="#2b3245"/></g>
  <g><rect x="352" y="312" width="14" height="20" rx="3" fill="#fff" stroke="#9aa6bc"/><path class="float" d="M357 308 q3 -6 0 -10" stroke="#9aa6bc" stroke-width="2" fill="none"/></g>
</svg>`,
  intro: [
    { s: "A", t: "這一站看 AI 系統上線之後的管理：運算資源、運作與監控、技術文件，還有事件日誌。", hot: "wall" },
    { s: "U", t: "歡迎{aud}。這裡是機房和維運監控中心，MLOps 工程師張家豪今天值日班。" },
    { s: "K", t: "{me}，這一站只有四項控制措施，稽核員會從規定、實際設定、紀錄三個角度反覆對照，別只背文件。" },
    { s: "R", t: "んちゃ～這裡好冷！GPU 們正在努力運算，風扇轉得比我的腦袋還快～" }
  ],
  steps: [
    {
      type: "choice", title: "系統與運算資源的文件化", req: ["A.4.5"], hot: "inventory",
      ask: [
        { s: "A", t: "先看 A.4.5。DocuMind 的訓練在哪裡跑？推論在哪裡跑？資料放在哪個區域？這些資源有文件化嗎？", hot: "inventory" },
        { s: "R", t: "訓練在這排機櫃，推論在雲上！…啊，我不能幫忙回答。" }
      ],
      prompt: "你要怎麼說明系統與運算資源？",
      hint: "A.4.5 要的是把 AI 系統用到的系統與運算資源「文件化」。地端和雲端都算；位置、容量、能耗是指引建議記的內容。",
      options: [
        {
          text: "「請看《系統與運算資源清冊 v1.4》：地端 GPU 訓練伺服器 4 台、日誌伺服器 1 台，推論在公有雲台灣區域；容量規劃和每月 GPU 能耗都有記錄。」",
          grade: "C",
          evidence: "《系統與運算資源清冊 v1.4》（2026-09-30 更新）：GPU-01 至 GPU-04、LOG-01、公有雲推論叢集（台灣區域）、儲存與網路、容量規劃；2026-09 GPU 能耗報表 5,180 kWh",
          why: "地端、雲端、位置、容量都有文件，連能耗都接到 AI 目標去了。A.4.5 要的「文件化」做得很紮實。",
          say: [
            { s: "A", t: "訓練和推論環境、資料所在區域、容量都有記錄，能耗報表也對得上。A.4.5 沒有問題。" },
            { s: "R", t: "5,180 度電…GPU 們吃得比我還多！" }
          ]
        },
        {
          text: "「清冊有，地端和公有雲的位置、容量都寫了。能耗是整個機房一起算，沒有拆到 DocuMind 這個系統。」",
          grade: "OFI",
          evidence: "《系統與運算資源清冊 v1.4》（2026-09-30）內容涵蓋地端與公有雲資源之位置與容量；能耗僅有機房總用電紀錄，未區分 AI 工作負載",
          why: "資源已經文件化，符合 A.4.5。能耗是附錄 B 建議可以記的內容，不是強制；拆出來對能耗目標有幫助，所以是建議。",
          finding: { req: "A.4.5", statement: "系統與運算資源已文件化，惟能耗資訊僅有機房總用電紀錄，未區分 AI 工作負載之能耗。", fix: "可依 GPU 使用時數估算 AI 工作負載之能耗，作為環境衝擊與 AI 目標之參考。" },
          say: [
            { s: "A", t: "文件化有做到。建議把 AI 工作負載的能耗分出來，你們既然訂了能耗目標，會需要這個數字。" }
          ]
        },
        {
          text: "「清冊在這裡。最後一次更新是去年 11 月，一年沒動了，不過內容應該差不多，機器又不會自己長腳。」",
          grade: "OBS",
          evidence: "《系統與運算資源清冊 v1.2》最後更新 2025-11；現場抽核 5 項資源與清冊相符；查無清冊更新時機或定期檢視之規定",
          why: "抽核的內容目前還對得上，所以不到不符合。但一年沒更新又沒有檢視機制，下次擴容就會脫節，列觀察項目。",
          finding: { req: "A.4.5", statement: "系統與運算資源清冊最後更新日期為 2025-11，現場抽核 5 項相符，惟無更新時機或定期檢視之機制。", fix: "明定清冊於資源異動時及定期（如每季）檢視更新。" },
          say: [
            { s: "A", t: "我抽了五項，目前跟清冊相符。但一年沒有檢視，也沒有更新機制，我先記觀察項目。" }
          ]
        },
        {
          text: "「地端機器有財產清冊。公有雲是用多少算多少，帳單就是紀錄；8 月加開的東京備援節點是工程師自己開的，沒有另外寫文件。」",
          grade: "MIN",
          evidence: "僅有地端硬體財產清冊；公有雲推論資源（含 2026-08 新增之東京區域備援節點）無文件化資訊；受稽方未能說明客戶文件是否流經東京區域",
          why: "推論是 DocuMind 最核心的運算資源，卻完全沒有文件，連資料會不會跑到境外都答不出來。地端有做，所以是次要缺失。",
          finding: { req: "A.4.5", statement: "組織未文件化 DocuMind 所使用之公有雲運算資源，包含 2026-08 新增之東京區域備援節點；現有文件僅涵蓋地端硬體。", fix: "將公有雲資源（區域、規格、容量、資料所在地）納入資源清冊，並建立雲端資源異動之登錄機制。" },
          say: [
            { s: "A", t: "帳單不是資源的文件化資訊。公有雲推論資源和東京節點都沒有文件，A.4.5 開次要缺失。" },
            { s: "K", t: "{me}，東京節點還牽涉資料所在地和客戶合約，回去要一併確認。" }
          ]
        }
      ]
    },
    {
      type: "drag", title: "運作要素的規定：運作手冊", req: ["A.6.2.6"], hot: "docs",
      ask: [
        { s: "A", t: "A.6.2.6 要求定義並文件化 AI 系統持續運作所需的要素。請讓我看 DocuMind 的運作手冊。", hot: "docs" },
        { s: "R", t: "《DocuMind 運作手冊 v2.1》來了！我把重點段落做成卡片，{me}幫忙對到要素上，有一張是混進來的。" }
      ],
      prompt: "把運作手冊的段落拖到對應的運作要素（有一張是干擾卡）。",
      hint: "控制措施點名的要素：系統和性能監控、維修、更新、支援。系統監控看「有沒有活著」，性能監控看「答得準不準」。",
      items: [
        { id: "a", text: "每 5 分鐘蒐集可用率、錯誤率與 p95 延遲，超過門檻自動通知值班人員" },
        { id: "b", text: "每週以抽樣標註資料計算各文件類型 F1；輸入分布 PSI 超過 0.20 發出漂移告警" },
        { id: "c", text: "擷取錯誤通報後 4 小時內判定；重大錯誤啟動事故流程，必要時回復前一版模型" },
        { id: "d", text: "模型雙週發布；雲語 AI 升版前先在測試環境做回歸測試，並向客戶公告更新內容" },
        { id: "e", text: "客戶成功部一線、MLOps 二線、雲語 AI 三線；P1 事故 30 分鐘內回應" },
        { id: "x", text: "行銷部每月官網點擊率與廣告投放成效報表" }
      ],
      slots: [
        { text: "系統監控", accept: "a" },
        { text: "性能監控（含漂移）", accept: "b" },
        { text: "維修", accept: "c" },
        { text: "更新", accept: "d" },
        { text: "支援", accept: "e" }
      ],
      grading: [[5, "C"], [4, "OFI"], [3, "OBS"], [0, "MIN"]],
      outcomes: {
        C: {
          grade: "C",
          evidence: "《DocuMind 運作手冊 v2.1》（2026-08-15 研發主管核准）第 3 至 7 章：系統監控、性能監控、維修、更新、支援，各章載明門檻、時限與負責角色",
          why: "控制措施點名的監控、維修、更新、支援都有定義，而且寫到門檻、時限、誰負責，這樣的手冊才真的能拿來運作。",
          say: [
            { s: "A", t: "四類要素都有定義，門檻和時限也寫得具體。規定面沒有問題，接下來我要看實際執行。" },
            { s: "K", t: "注意，稽核員說「接下來看實際」。手冊寫得越具體，等一下就要越對得起來。" }
          ]
        },
        OFI: {
          grade: "OFI",
          evidence: "《DocuMind 運作手冊 v2.1》（2026-08-15）已涵蓋監控、維修、更新、支援；手冊未說明系統被用於預期用途以外時之處理方式",
          why: "該有的要素都文件化了，已符合。附錄 B 另外建議考慮「被拿去做預期外用途」的情況，補上會更完整，屬於建議。",
          finding: { req: "A.6.2.6", statement: "AI 系統持續運作所需之要素已定義並文件化，惟運作手冊未說明系統被用於預期用途以外時之識別與處理方式。", fix: "可於運作手冊增列預期外使用之監控與處理方式。" },
          say: [{ s: "A", t: "要素都有定義。建議補上系統被用在預期用途以外時怎麼發現、怎麼處理。" }]
        },
        OBS: {
          grade: "OBS",
          evidence: "《DocuMind 運作手冊 v2.1》；受稽方未能清楚指出維修與支援要素所在章節，對系統監控與性能監控之區別說明不清",
          why: "手冊有寫，但管理代表自己都對不起來，值班的人出事時翻得到嗎？現在還沒出問題，先記觀察。",
          finding: { req: "A.6.2.6", statement: "運作手冊已建立，惟受稽方未能清楚說明維修與支援要素之內容及所在章節，手冊之可用性待確認。", fix: "以要素對照表整理運作手冊，並確認值班人員熟悉內容。" },
          say: [{ s: "A", t: "手冊裡應該是有的，但你們對不太起來。我先記觀察項目，請確認值班人員都清楚這些規定。" }]
        },
        MIN: {
          grade: "MIN",
          evidence: "受稽方提出之運作手冊內容無法對應多項運作要素；維修與支援之規定未能提出文件化資訊",
          why: "A.6.2.6 至少要有監控、維修、更新、支援。好幾項拿不出文件，「定義並文件化」就沒有做到，判次要缺失。",
          finding: { req: "A.6.2.6", statement: "組織未能提出 AI 系統持續運作所需要素中，維修與支援之文件化資訊。", fix: "依 A.6.2.6 補齊運作手冊，明定監控、維修、更新與支援之內容、時限與負責角色。" },
          say: [
            { s: "A", t: "多項運作要素對不上，維修和支援的規定也提不出來。A.6.2.6 開次要缺失。" },
            { s: "R", t: "行銷報表混進來我明明有提醒的說…" }
          ]
        }
      }
    },
    {
      type: "hotspot", title: "漂移告警的處理紀錄", req: ["A.6.2.6"],
      ask: [
        { s: "A", t: "規定看完了，來看實際。最近一次漂移告警是什麼時候？誰收到？怎麼處理的？" },
        { s: "A", t: "請提供處理紀錄。" }
      ],
      prompt: "在機房裡點選能證明「告警有被處理」的物件。",
      hint: "稽核員要的是「紀錄」：哪一天、什麼告警、誰處理、結果如何。畫面上正在閃的東西是現況，不是處理紀錄。",
      targets: {
        handover: {
          grade: "C",
          evidence: "值班交接簿 2026-09-18 記載「發票類 PSI 0.27，超過門檻 0.20」；工單 OPS-2026-0931：09-19 分析、09-24 重新訓練、10-05 部署 doc-v3.4 後 F1 回復至 0.93",
          why: "告警、分析、重訓、部署、結果，一條線串得起來，而且跟運作手冊寫的門檻一致。規定有、執行也有，這才叫有效。",
          say: [
            { s: "A", t: "9 月 18 日的告警有記錄，工單一路追到重新訓練和部署後的 F1。處理軌跡完整，沒有問題。", hot: "handover" },
            { s: "R", t: "那次是張家豪半夜爬起來處理的，交接簿上還有咖啡漬呢！" }
          ]
        },
        wall: {
          grade: "OBS",
          evidence: "監控大螢幕顯示 1 則漂移告警（合約類 PSI 0.23）狀態為「未確認」，已持續 3 日；《DocuMind 運作手冊 v2.1》未規定告警之確認時限",
          why: "監控有在跑、告警也有跳，但這一則掛了三天沒人認領，手冊又沒寫多久要確認。還沒造成影響，先記觀察。",
          finding: { req: "A.6.2.6", statement: "監控畫面有 1 則漂移告警（合約類 PSI 0.23）逾 3 日未經確認；運作手冊未訂定告警之確認與處理時限。", fix: "訂定告警確認與處理時限，並追蹤該則告警之處理。" },
          say: [
            { s: "A", t: "這則合約類的告警已經三天沒有人確認，手冊也沒有規定時限。我記觀察項目，請追蹤處理。", hot: "wall" },
            { s: "K", t: "（小聲）螢幕上是「現在的狀況」，處理紀錄在桌上那本簿子裡啊。" }
          ]
        },
        roster: {
          grade: "OBS",
          evidence: "受稽方以維運值班表說明告警處理；值班表可佐證支援人力之安排，未能佐證告警之實際處理情形，處理紀錄未能當場提出",
          why: "值班表只能證明「有人在」，不能證明「有處理」。稽核員要的紀錄沒拿到，證據不足，先記觀察。",
          finding: { req: "A.6.2.6", statement: "受稽方以值班表說明漂移告警之處理，未能當場提出告警處理紀錄。", fix: "備妥告警處理紀錄（交接簿、工單），並與運作手冊之規定對應。" },
          say: [
            { s: "A", t: "值班表顯示有人值班，但我問的是告警怎麼處理。處理紀錄沒有看到，先記觀察項目。", hot: "roster" }
          ]
        }
      },
      other: {
        grade: "MIN",
        evidence: "受稽方未能提出任何漂移告警之處理紀錄；運作手冊規定之性能監控是否執行，無證據可查",
        why: "手冊寫了要監控、要處理，卻拿不出任何一筆紀錄，等於沒辦法證明規定有被執行，判次要缺失。",
        finding: { req: "A.6.2.6", statement: "組織未能提出漂移告警之處理紀錄，無法證實運作手冊所定義之性能監控與維修要素已依規定實施。", fix: "保存告警與處理紀錄，並定期檢視告警處理情形。" },
        say: [
          { s: "A", t: "告警處理的紀錄找不到，我無法確認監控規定有被執行。這一項開次要缺失。" }
        ]
      }
    },
    {
      type: "choice", title: "技術文件與模型卡版本", req: ["A.6.2.7"], hot: "docs",
      ask: [
        { s: "A", t: "A.6.2.7：哪些關注方需要哪些技術文件，你們決定了嗎？企業客戶、內部維運、主管機關，各拿到什麼？", hot: "docs" }
      ],
      prompt: "你要怎麼說明技術文件的提供？",
      hint: "先「決定」誰需要什麼，再「以適當形式提供」。稽核員幾乎一定會拿線上模型的版本，去對客戶手上那份文件的版本。",
      options: [
        {
          text: "「有《技術文件需求對照表》：客戶拿模型卡和整合手冊，維運拿運作手冊和故障管理計畫，主管機關要求時提供完整技術檔案。」",
          follow: {
            ask: [
              { s: "A", t: "好，抽一份來看。線上模型現在是哪一版？請打開客戶入口網站上的模型卡，我要核對版本。" },
              { s: "R", t: "（冷汗）對、對版本…" }
            ],
            prompt: "核對結果是？",
            options: [
              {
                text: "「線上 doc-v3.4，客戶入口網站的模型卡也是 v3.4。模型卡由發布流程自動產生，陳育成核可後才會上架。」",
                grade: "C",
                evidence: "《技術文件需求對照表 v1.1》；模型登錄庫線上版本 doc-v3.4（2026-10-05 部署）；客戶入口網站模型卡 v3.4（2026-10-05 上架，研發主管核可）",
                why: "先決定誰要什麼文件，再確保客戶拿到的跟線上版本一致。把模型卡綁進發布流程，就不會靠人記得更新。",
                say: [
                  { s: "A", t: "對照表有，線上版本和客戶拿到的模型卡一致，核可紀錄也在。A.6.2.7 沒有問題。" },
                  { s: "R", t: "自動產生最棒了，不用靠人類的記憶力！" }
                ]
              },
              {
                text: "「線上是 v3.4，入口網站是 v3.3。v3.4 的模型卡寫好了，還在等陳育成核可，就差一版。」",
                grade: "OBS",
                evidence: "線上模型 doc-v3.4（2026-10-05 部署）；客戶入口網站模型卡 v3.3；v3.4 模型卡草稿 2026-10-06 完成，待核可逾 3 週；兩版之效能與限制敘述經比對無差異",
                why: "差一版而且內容沒有實質差異，客戶還沒被誤導；但核可卡了三週，下一版再疊上去就會真的落後，列觀察項目。",
                finding: { req: "A.6.2.7", statement: "客戶可取得之模型卡為 v3.3，線上模型為 doc-v3.4；v3.4 模型卡待核可逾 3 週，兩版之效能與限制敘述無差異。", fix: "訂定技術文件隨模型發布更新之時限，並追蹤 v3.4 模型卡之核可上架。" },
                say: [
                  { s: "A", t: "落後一版，我比對過兩版的限制說明沒有差異。但核可已經等了三週，我記觀察項目。" }
                ]
              },
              {
                text: "「線上 v3.4…入口網站上是 v3.2。中間兩版發得很快，模型卡要手動更新，就…忘了。」",
                grade: "MIN",
                evidence: "客戶入口網站模型卡 v3.2（2026-07-14）；線上模型 doc-v3.4（2026-10-05）；v3.3 新增之手寫文件擷取功能及其準確度限制未載於客戶可取得之技術文件",
                why: "落後兩版，而且新功能的限制客戶完全看不到，提供給關注方的技術文件已經不正確。對照表和流程都在，所以是次要缺失。",
                finding: { req: "A.6.2.7", statement: "提供予企業客戶之模型卡為 v3.2，落後線上模型 doc-v3.4 兩個版本；v3.3 新增之手寫文件擷取功能及其準確度限制未載於客戶可取得之技術文件。", fix: "更新客戶入口網站之模型卡，並將模型卡更新納入發布流程之必要關卡。" },
                say: [
                  { s: "A", t: "落後兩個版本，手寫文件的準確度限制客戶看不到。提供的技術文件與現況不符，開次要缺失。" },
                  { s: "K", t: "這就是老問題：模型卡靠人工更新。回去把它綁進 CI/CD，發布就自動產生。" }
                ]
              }
            ]
          }
        },
        {
          text: "「對照表有，各類文件也都是現行版。只是故障管理計畫裡沒有寫怎麼關閉 AI 功能，目前是靠張家豪的經驗。」",
          grade: "OFI",
          evidence: "《技術文件需求對照表 v1.1》；抽查模型卡 v3.4、運作手冊 v2.1 均為現行版；《故障管理計畫 v1.0》未載明關閉 AI 功能之步驟",
          why: "誰需要什麼文件有決定，也都提供了，符合要求。關閉 AI 功能的步驟是附錄 B 建議的內容，寫下來才不會只靠一個人。",
          finding: { req: "A.6.2.7", statement: "各類關注方所需之技術文件已決定並提供，惟提供予維運人員之故障管理計畫未載明關閉 AI 功能之步驟。", fix: "可於故障管理計畫增列關閉 AI 功能及回復前一版之操作步驟。" },
          say: [
            { s: "A", t: "技術文件的決定和提供都符合。建議把關閉 AI 功能的步驟寫進故障管理計畫，不要只靠個人經驗。" }
          ]
        },
        {
          text: "「技術文件就是 API 文件，放在開發者網站。其他的，客戶來要再給，沒有特別去分誰需要什麼。」",
          grade: "MIN",
          evidence: "查無各類關注方所需技術文件之決定；現有對外技術文件僅 API 文件；2026 年 2 家金融業客戶索取模型說明文件，分別於 21 日及 34 日後始獲回覆",
          why: "A.6.2.7 第一步就是「決定」每類關注方需要什麼技術文件。沒有決定，客戶來要才臨時湊，這一項就是沒符合。",
          finding: { req: "A.6.2.7", statement: "組織未決定各類關注方（客戶、維運人員、主管機關）所需之 AI 系統技術文件，現有對外技術文件僅 API 文件。", fix: "分析各類關注方之技術文件需求並建立對照表，據以製作及提供模型卡、使用限制說明等文件。" },
          say: [
            { s: "A", t: "哪一類關注方需要什麼技術文件，你們沒有決定。客戶索取文件等了一個月，A.6.2.7 開次要缺失。" }
          ]
        }
      ]
    },
    {
      type: "multi", title: "事件日誌的規定：日誌規格", req: ["A.6.2.8"], hot: "logsrv",
      ask: [
        { s: "A", t: "接下來是 A.6.2.8。事件日誌在生命週期哪些階段啟用？記錄什麼？保存多久？先看你們的規定。", hot: "logsrv" },
        { s: "R", t: "《AI 事件日誌規格 v1.2》在這！{me}，哪些內容是合理的，幫忙勾起來～" }
      ],
      prompt: "勾選《AI 事件日誌規格》中合理、能支持 A.6.2.8 的內容（可複選）。",
      hint: "底線是「至少在 AI 系統使用時啟用」。記什麼、留多久是指引建議，重點是追得回去、又不把客戶個資塞進日誌。",
      options: [
        { text: "啟用階段：推論（使用）階段全程啟用；訓練與評測階段另外記錄實驗與資料版本", correct: true },
        { text: "每筆紀錄含時間戳記、模型版本與請求編號，可以從客訴追溯到當時的模型", correct: true },
        { text: "輸入只記雜湊值或儲存位置參照，不把客戶文件全文寫進日誌", correct: true },
        { text: "記錄輸出、信心分數，以及超出預期運作範圍的旗標", correct: true },
        { text: "保存 1 年，依客戶合約與公司資料留存政策訂定，屆期刪除", correct: true },
        { text: "為了節省儲存空間，推論日誌平常關閉，有客戶投訴時再開啟", correct: false },
        { text: "為了方便除錯，把客戶上傳的文件全文與個資以明碼寫入日誌，全員可讀", correct: false }
      ],
      grading: [[7, "C"], [6, "OFI"], [5, "OBS"], [0, "MIN"]],
      outcomes: {
        C: {
          grade: "C",
          evidence: "《AI 事件日誌規格 v1.2》（2026-05-10 核准）：啟用階段、紀錄欄位（時間、模型版本、請求編號、輸入參照、輸出、信心分數、超出範圍旗標）、保存 365 天及存取權限",
          why: "啟用階段有決定，使用時全程開著；記錄內容追得回去，又不把客戶個資倒進日誌，保存期限也有依據。規定面很完整。",
          say: [
            { s: "A", t: "啟用階段有決定，欄位足以追溯，保存期限有依據。規定沒有問題，等一下我會現場調閱一筆。" },
            { s: "R", t: "現、現場調閱…張家豪你的手不要抖！" }
          ]
        },
        OFI: {
          grade: "OFI",
          evidence: "《AI 事件日誌規格 v1.2》內容完整；受稽方說明時對個別欄位之目的解釋不夠明確；規格未載明各欄位之用途",
          why: "規格本身符合要求。每個欄位為什麼要記如果寫清楚，以後有人想刪欄位省空間時，才知道會少掉什麼。",
          finding: { req: "A.6.2.8", statement: "事件日誌之啟用階段與紀錄內容已決定並文件化，惟日誌規格未說明各欄位之用途（追溯、監控或事故調查）。", fix: "可於日誌規格註明各欄位之用途，作為日後調整之依據。" },
          say: [{ s: "A", t: "規格符合要求。建議註明每個欄位的用途，日後要調整時才有判斷依據。" }]
        },
        OBS: {
          grade: "OBS",
          evidence: "《AI 事件日誌規格 v1.2》；受稽方對日誌應記錄之內容及個資保護之說明有誤，與規格文件內容不一致",
          why: "文件寫對了，人卻講錯，代表規格沒有被真正理解。哪天有人照自己的理解去改設定就會出事，先記觀察。",
          finding: { req: "A.6.2.8", statement: "事件日誌規格已建立，惟受稽方對日誌紀錄內容及輸入資料處理方式之說明與規格不一致，規格之落實待確認。", fix: "對維運與開發人員說明日誌規格，並抽查實際日誌設定是否與規格一致。" },
          say: [{ s: "A", t: "你的說明和規格文件有出入。我先記觀察項目，等一下看實際日誌時會一併確認。" }]
        },
        MIN: {
          grade: "MIN",
          evidence: "受稽方表示推論日誌可於平時關閉、或將客戶文件全文以明碼寫入日誌；未能說明組織對事件日誌啟用階段之決定",
          why: "A.6.2.8 的底線就是使用時要啟用日誌。連這條底線都講錯，等於「在哪些階段啟用」根本沒有想清楚，判次要缺失。",
          finding: { req: "A.6.2.8", statement: "受稽方未能說明組織對事件日誌啟用階段之決定，其說明之作法（使用期間可關閉日誌）與至少於使用時啟用之要求不符。", fix: "重新確認並文件化事件日誌之啟用階段、紀錄內容與保護措施，並對相關人員說明。" },
          say: [
            { s: "A", t: "日誌至少要在系統使用時啟用，這是底線。你們的說明與要求不符，A.6.2.8 開次要缺失。" },
            { s: "K", t: "{me}，「出事再開」是最常見的誤解。事情發生的那一刻沒有日誌，之後開也追不回來。" }
          ]
        }
      }
    },
    {
      type: "choice", title: "事件日誌現場追溯", req: ["A.6.2.8"], hot: "logsrv",
      ask: [
        { s: "A", t: "規定看過了，現在做現場追溯。請從客訴系統挑一筆和 AI 擷取有關的案件，當場調出那一次推論的日誌。", hot: "logsrv" },
        { s: "R", t: "計時開始！張家豪的手指已經放在鍵盤上了…" }
      ],
      prompt: "追溯的結果是？",
      hint: "從一筆客訴追回去：當時的模型版本、輸入、輸出找得到嗎？幾分鐘內找得到，日誌才算真的有用。",
      options: [
        {
          text: "「客訴 CS-2026-0817，金額欄位擷取錯誤。三分鐘…找到了：事件編號、模型 doc-v3.3、信心分數 0.58、超出範圍旗標為是，還有客戶端人工覆核的結果。」",
          grade: "C",
          evidence: "客訴 CS-2026-0817 追溯至事件日誌 EVT-20260821-004512：時間戳記、模型版本 doc-v3.3、輸出、信心分數 0.58、超出預期範圍旗標、人工覆核結果；調閱約 3 分鐘；留存設定 365 天",
          why: "從客訴三分鐘追到當時的模型版本和輸出，這就是日誌存在的意義。規定、設定、實際紀錄三者一致。",
          say: [
            { s: "A", t: "三分鐘內追溯到模型版本、輸出和信心分數，留存設定也與規格一致。A.6.2.8 沒有問題。" },
            { s: "K", t: "漂亮。「現場調一筆」是事件日誌最常見的查法，平常就要演練。" }
          ]
        },
        {
          text: "「找到了，欄位都齊全。不過日誌平常沒有人定期看，都是出事了才回來翻。」",
          grade: "OFI",
          evidence: "客訴 CS-2026-0817 可追溯至事件日誌 EVT-20260821-004512，欄位完整；查無日誌定期審查之規定或紀錄",
          why: "日誌有開、追得到，A.6.2.8 已符合。定期審查是附錄 B 的建議，做了可以提早看到異常，而不是等客訴上門。",
          finding: { req: "A.6.2.8", statement: "事件日誌已於使用階段啟用且可追溯，惟未定義日誌之定期審查（審查之事件、頻率與負責人）。", fix: "可訂定日誌審查之範圍與頻率，例如每週檢視超出預期運作範圍之事件。" },
          say: [
            { s: "A", t: "追溯沒有問題。建議訂定日誌的定期審查，超出範圍的事件可以更早被發現。" }
          ]
        },
        {
          text: "「這筆是 8 月 21 日的…啊，8 月 15 到 28 日日誌伺服器磁碟滿了，那兩週的推論日誌沒有寫進去，調不出來。」",
          grade: "MIN",
          evidence: "日誌伺服器 LOG-01 於 2026-08-15 至 2026-08-28 因磁碟空間用盡停止寫入，該期間推論事件日誌缺漏；客訴 CS-2026-0817（2026-08-21）無法追溯；另抽 2 筆 9 月案件可正常調閱",
          why: "日誌平常有開，其他月份也調得到，只是那兩週因為磁碟滿了漏掉。有啟用但中斷過，屬於個別的未符合。",
          finding: { req: "A.6.2.8", statement: "2026-08-15 至 2026-08-28 期間 AI 系統使用中，事件日誌因日誌伺服器磁碟空間用盡而未記錄，致客訴 CS-2026-0817 無法追溯。", fix: "建立日誌儲存容量之監控與告警，並評估日誌寫入失敗時之因應方式。" },
          say: [
            { s: "A", t: "系統在使用中，卻有兩週沒有日誌，這筆客訴無法追溯。另抽的兩筆正常，所以開次要缺失。" },
            { s: "R", t: "日誌伺服器：我吃太飽了，真的吞不下去…" }
          ]
        },
        {
          text: "「推論日誌？上線以來都沒開，太佔空間了。我們有 API 存取紀錄，知道誰在什麼時候呼叫，應該就夠了吧？」",
          grade: "MAJ",
          evidence: "DocuMind 自 2025-10 上線以來未啟用推論事件日誌，僅保留 API 存取紀錄（時間、帳號、回應碼），無模型版本與輸出；查無事件日誌啟用階段之決定；抽 3 筆客訴均無法追溯",
          why: "不是漏掉一段，而是上線以來從沒開過、也從沒決定過。金融客戶的擷取錯誤全都追不回去，這項控制等於完全沒實施。",
          finding: { req: "A.6.2.8", statement: "組織未決定事件日誌之啟用階段，DocuMind 自 2025-10 上線以來於使用期間未啟用事件日誌，抽查 3 筆客訴均無法追溯當時之模型版本與輸出。", fix: "決定並文件化日誌啟用階段，立即於推論階段啟用事件日誌，並訂定紀錄內容與留存期限。" },
          say: [
            { s: "A", t: "存取紀錄不是 AI 系統的事件日誌。上線至今使用期間從未啟用，三筆客訴都無法追溯，這是重大缺失。" },
            { s: "K", t: "（搖頭）{me}，這條的底線寫得很白：至少在使用時啟用。今天就先把日誌打開。" }
          ]
        }
      ]
    },
    {
      type: "inspect", title: "機房巡視", req: ["A.4.5", "A.6.2.6", "A.6.2.7", "A.6.2.8"], seconds: 45,
      ask: [
        { s: "A", t: "最後我在機房裡走一圈，核對現場的設備、設定和剛才看到的文件是否一致。" },
        { s: "K", t: "{me}，把剛才講過的文件一樣一樣對回現場：清冊對機櫃、手冊對設定、模型卡對版本。" },
        { s: "R", t: "{aud}開始走了！先從那排閃個不停的機櫃看起～" }
      ],
      prompt: "搶在稽核員之前，點出機房裡與文件對不起來的地方！",
      hint: "看四個地方：機櫃裡的機器跟清冊數量一樣嗎？告警寄給誰？日誌伺服器的磁碟還有空間嗎？架上的模型卡是哪一版？",
      items: {
        alert: {
          note: "你主動指出：漂移告警的收件人還是 8 月底離職的工程師，當場改成維運值班群組信箱。",
          found: {
            grade: "OBS",
            evidence: "告警通知設定：漂移告警唯一收件人 kevin.lin 已於 2026-08-31 離職；2026-09-18 告警係由值班人員自大螢幕發現後處理；受稽方主動發現並改為值班群組信箱",
            why: "9 月那次是值班的人剛好看到大螢幕才沒漏掉，靠的是運氣。你當場改掉了，但離職時為什麼沒人檢查，還要追。",
            finding: { req: "A.6.2.6", statement: "漂移告警之唯一收件人為已於 2026-08-31 離職之人員；受稽方已主動改為值班群組信箱，惟人員異動時告警通知對象之檢視機制尚未建立。", fix: "告警通知採群組信箱，並將通知設定列入人員離職交接檢查項目。" }
          },
          missed: {
            grade: "MIN",
            evidence: "稽核員查看告警通知設定：漂移告警唯一收件人 kevin.lin 已於 2026-08-31 離職，離職後之告警郵件無人接收；運作手冊規定告警應自動通知值班人員",
            why: "手冊寫告警要通知值班人員，實際卻寄給一個已經不在的人，性能監控這個要素沒有照規定運作，判次要缺失。",
            finding: { req: "A.6.2.6", statement: "漂移告警之唯一收件人為已於 2026-08-31 離職之人員，告警未依運作手冊規定通知值班人員，性能監控之通知機制未有效實施。", fix: "立即更正通知對象並改採群組信箱；檢視離職日後之告警是否均已處理。" }
          }
        },
        rack: {
          note: "你主動指出：機櫃裡的 GPU-05 是 4 月新增的，資源清冊只列到 GPU-04，立刻開單補登。",
          found: {
            grade: "OBS",
            evidence: "GPU 訓練機櫃內有 GPU-05（2026-04 啟用）；《系統與運算資源清冊》僅列 GPU-01 至 GPU-04；受稽方主動發現並開立更新單 DOC-2026-118",
            why: "機器比清冊多一台，文件已經落後現場。你自己先發現並開了單，稽核員通常記觀察，下次來看清冊有沒有補上。",
            finding: { req: "A.4.5", statement: "機房現有之 GPU-05（2026-04 啟用）未列於系統與運算資源清冊；受稽方已主動開立更新單，尚未完成更新。", fix: "完成清冊更新，並將資源異動登錄納入設備上線檢核。" }
          },
          missed: {
            grade: "MIN",
            evidence: "稽核員清點 GPU 訓練機櫃共 5 台伺服器；《系統與運算資源清冊》僅列 GPU-01 至 GPU-04，GPU-05（2026-04 啟用）已使用 6 個月未列入",
            why: "用了半年的訓練伺服器不在清冊裡，這台的資源就是沒有文件化。其他資源都有列，所以是個別的次要缺失。",
            finding: { req: "A.4.5", statement: "用於 DocuMind 模型訓練之 GPU-05（2026-04 啟用）未列於系統與運算資源清冊，該運算資源未經文件化。", fix: "補登該資源並清查有無其他未登錄之運算資源；建立資源異動之登錄機制。" }
          }
        },
        logsrv: {
          note: "你主動指出：日誌伺服器磁碟已用 96%，立刻啟動歸檔釋出空間，並補上容量告警。",
          found: {
            grade: "C",
            evidence: "日誌伺服器 LOG-01 磁碟使用率 96%；受稽方主動發現，當場執行歸檔後降至 61%，並新增使用率 80% 之容量告警；日誌寫入未曾中斷",
            why: "日誌沒有斷過，空間清出來了，以後也有告警會提醒。發現得早、處理得乾淨，沒有留下風險，不會有發現。",

          },
          missed: {
            grade: "OBS",
            evidence: "稽核員查看日誌伺服器 LOG-01：磁碟使用率 96%，依近 30 日成長量估計約 9 日後用盡；未設定容量告警；目前日誌寫入正常",
            why: "現在日誌還寫得進去，所以還不是不符合。但九天後磁碟一滿，使用中的日誌就會中斷，這是標準的觀察項目。",
            finding: { req: "A.6.2.8", statement: "日誌伺服器磁碟使用率達 96% 且未設定容量告警，依成長量估計約 9 日後用盡，事件日誌有中斷之風險。", fix: "擴充或歸檔以釋出空間，並設定容量告警門檻。" }
          }
        },
        docs: {
          note: "你主動指出：文件架上的紙本模型卡是 v3.2，線上已經是 v3.4，當場收回舊版並改貼查閱連結。",
          found: {
            grade: "OBS",
            evidence: "機房技術文件架之紙本模型卡為 v3.2（2026-07），線上模型為 doc-v3.4；受稽方主動發現並收回，改以模型登錄庫連結供值班人員查閱；其他紙本文件尚未清查",
            why: "值班人員如果照舊版模型卡判斷門檻就會出錯。你先收回是對的，不過架上其他紙本是不是現行版，還沒查完。",
            finding: { req: "A.6.2.7", statement: "機房文件架供值班人員查閱之紙本模型卡為 v3.2，落後線上模型兩個版本；受稽方已主動收回，其餘紙本技術文件之版本尚未清查。", fix: "清查機房紙本技術文件之版本，或改以電子版本提供。" }
          },
          missed: {
            grade: "MIN",
            evidence: "稽核員抽查機房技術文件架：紙本模型卡為 v3.2（2026-07），線上模型為 doc-v3.4（2026-10-05）；值班人員表示告警判讀係參考該紙本所載之效能基準",
            why: "維運人員也是技術文件的關注方。他們手上的模型卡落後兩版，還拿來判讀告警，提供的文件已經不適用，判次要缺失。",
            finding: { req: "A.6.2.7", statement: "提供予維運值班人員之模型卡為 v3.2，落後線上模型 doc-v3.4 兩個版本，值班人員據以判讀告警之效能基準與現行模型不符。", fix: "回收舊版並提供現行版模型卡；將機房紙本文件納入版本更新之發行對象。" }
          }
        }
      },
      after: {
        all: [
          { s: "A", t: "現場和文件不一致的地方，你們都先一步指出來並處理了。這表示你們平常就有在核對。" },
          { s: "R", t: "還有機櫃門沒鎖！…{aud}說那是 ISO/IEC 27001 實體安全的範圍，不能硬套到 42001。" }
        ],
        some: [
          { s: "A", t: "有幾項你們自己先發現了；其餘是我核對時看到的，會一併列入報告。" },
          { s: "K", t: "沒對到的那幾項，共通點都是「現場改了、文件或設定沒跟上」。回去做一次全面核對。" }
        ],
        none: [
          { s: "A", t: "我核對到幾個不一致：告警的收件人、機櫃裡多出來的伺服器、架上的舊版模型卡。這些會列入報告。" },
          { s: "R", t: "嗚…風扇太吵，我什麼都沒注意到。" }
        ]
      }
    }
  ],
  outro: [
    { s: "A", t: "運作、監控、技術文件與事件日誌看到這裡。我把這個流程的稽核結果整理成報告，請你確認。" },
    { s: "K", t: "{me}辛苦了。這一站的重點是「三方一致」：文件怎麼寫、系統怎麼設、紀錄怎麼留，要對得起來。" },
    { s: "R", t: "下一站是客戶成功中心！終於可以離開冷氣房了，哈啾～" }
  ],
  tips: [
    "A.4.5 的資源清冊要涵蓋地端與雲端；現場多一台機器、雲上多一個區域，清冊都要跟著更新。",
    "A.6.2.6 不只看運作手冊：告警寄給誰、最近一次告警怎麼處理，要拿得出紀錄。人員離職時記得檢查通知設定。",
    "A.6.2.7 先決定每類關注方需要什麼技術文件，再確保版本跟上線上模型；把模型卡綁進發布流程最保險。",
    "A.6.2.8 的底線是「至少在 AI 系統使用時啟用」事件日誌；稽核員常現場抽一筆客訴，要求追溯到模型版本與輸出。",
    "同一項控制措施，稽核員會從規定、實際設定、紀錄三個角度交叉查核，三者不一致就是發現。"
  ]
});
