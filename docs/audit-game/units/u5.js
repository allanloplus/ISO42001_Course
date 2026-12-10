/* 單元 5｜研發部：AI 開發流程（MLOps 流程圖）
 * 查核：8.1、A.6.1.2、A.6.1.3、A.6.2.2、A.6.2.3、A.6.2.4、A.6.2.5、A.7.2、A.7.3、A.7.4、A.7.5、A.7.6 */
(window.AUDIT_UNITS = window.AUDIT_UNITS || []).push({
  id: "u5", no: 5,
  title: "AI 開發流程",
  place: "研發部",
  room: "dev",
  reqs: ["8.1", "A.6.1.2", "A.6.1.3", "A.6.2.2", "A.6.2.3", "A.6.2.4", "A.6.2.5", "A.7.2", "A.7.3", "A.7.4", "A.7.5", "A.7.6"],
  audStart: [150, 505],
  scene: `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans TC, Microsoft JhengHei, sans-serif">
  <defs>
    <linearGradient id="u5-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef3fb"/><stop offset="1" stop-color="#dfe8f5"/></linearGradient>
    <linearGradient id="u5-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd6e2"/><stop offset="1" stop-color="#b4bdcd"/></linearGradient>
    <linearGradient id="u5-board" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f6f9ff"/></linearGradient>
  </defs>
  <rect width="960" height="402" fill="url(#u5-wall)"/>
  <rect y="402" width="960" height="138" fill="url(#u5-floor)"/>
  <rect y="394" width="960" height="10" fill="#9aa6bc"/>
  <g stroke="#a3adbf" stroke-width="2" opacity=".5"><line x1="0" y1="446" x2="960" y2="446"/><line x1="0" y1="492" x2="960" y2="492"/><line x1="240" y1="404" x2="200" y2="540"/><line x1="480" y1="404" x2="480" y2="540"/><line x1="720" y1="404" x2="760" y2="540"/></g>
  <text x="480" y="20" text-anchor="middle" font-size="13" fill="#8a96ab" letter-spacing="6">艾倫普拉斯科技　6F　研發部</text>

  <!-- 開發流程圖牆 -->
  <rect x="14" y="28" width="932" height="188" rx="8" fill="url(#u5-board)" stroke="#9aa6bc" stroke-width="4"/>
  <text x="30" y="50" font-size="14" font-weight="800" fill="#1d2433">DocuMind MLOps 發布流水線</text>
  <text x="222" y="50" font-size="10" fill="#5b6475">SDLC-AI v2.1｜雙週發布</text>
  <text x="930" y="50" text-anchor="end" font-size="11" font-weight="800" fill="#3157d5">線上：模型 v3.4</text>
  <!-- 外部 LLM API -->
  <g>
    <g class="float"><ellipse cx="600" cy="45" rx="16" ry="8" fill="#cfe0ff"/><ellipse cx="592" cy="40" rx="9" ry="7" fill="#cfe0ff"/><ellipse cx="606" cy="39" rx="8" ry="6" fill="#cfe0ff"/></g>
    <text x="622" y="49" font-size="10" fill="#3157d5">雲語 AI LLM API（外部提供）</text>
    <line class="flow" x1="606" y1="52" x2="612" y2="62" stroke="#3157d5" stroke-width="2" stroke-dasharray="4 3"/>
  </g>
  <!-- 節點間箭頭 -->
  <g stroke="#5b6475" stroke-width="3" stroke-dasharray="7 5" fill="none">
    <line class="flow" x1="134" y1="104" x2="156" y2="104"/><line class="flow" x1="267" y1="104" x2="289" y2="104"/><line class="flow" x1="400" y1="104" x2="422" y2="104"/><line class="flow" x1="533" y1="104" x2="555" y2="104"/><line class="flow" x1="666" y1="104" x2="688" y2="104"/><line class="flow" x1="799" y1="104" x2="821" y2="104"/>
  </g>
  <g fill="#5b6475"><path d="M155 98 l8 6 -8 6z"/><path d="M288 98 l8 6 -8 6z"/><path d="M421 98 l8 6 -8 6z"/><path d="M554 98 l8 6 -8 6z"/><path d="M687 98 l8 6 -8 6z"/><path d="M820 98 l8 6 -8 6z"/></g>
  <!-- 未達準則退回訓練 -->
  <path class="flow" d="M613 148 v12 h-133 v-9" fill="none" stroke="#c8402a" stroke-width="2.5" stroke-dasharray="6 4"/>
  <path d="M474 153 l6 -8 6 8z" fill="#c8402a"/>
  <text x="546" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#c8402a">未達準則 → 退回訓練</text>
  <!-- 資料流軌道與封包 -->
  <line class="flow" x1="36" y1="194" x2="924" y2="194" stroke="#9db4e8" stroke-width="3" stroke-dasharray="10 7"/>
  <text x="30" y="210" font-size="10" fill="#5b6475">資料流 ▸</text>
  <text x="930" y="210" text-anchor="end" font-size="10" fill="#5b6475">▸ 正式環境</text>
  <g class="slide"><rect x="96" y="187" width="16" height="13" rx="3" fill="#3157d5"/><rect x="100" y="191" width="8" height="2" fill="#fff"/></g>
  <g class="slide" style="animation-delay:.6s"><rect x="246" y="187" width="16" height="13" rx="3" fill="#0f8b8d"/><rect x="250" y="191" width="8" height="2" fill="#fff"/></g>
  <g class="slide" style="animation-delay:1.1s"><rect x="396" y="187" width="16" height="13" rx="3" fill="#e8961e"/><rect x="400" y="191" width="8" height="2" fill="#fff"/></g>
  <g class="slide" style="animation-delay:.3s"><rect x="676" y="187" width="16" height="13" rx="3" fill="#7a5af8"/><rect x="680" y="191" width="8" height="2" fill="#fff"/></g>
  <g class="slide" style="animation-delay:.9s"><rect x="826" y="187" width="16" height="13" rx="3" fill="#2e9e5b"/><rect x="830" y="191" width="8" height="2" fill="#fff"/></g>
  <g class="float"><rect x="150" y="166" width="12" height="10" rx="2" fill="#a9c4ff"/></g>
  <g class="float" style="animation-delay:.8s"><rect x="284" y="166" width="12" height="10" rx="2" fill="#9fdcd3"/></g>
  <g class="float" style="animation-delay:.4s"><rect x="816" y="166" width="12" height="10" rx="2" fill="#bfe6cc"/></g>

  <!-- 節點 1：需求規格 -->
  <g data-hot="spec" data-label="流程節點：需求規格（G0 立項）">
    <rect x="30" y="62" width="102" height="86" rx="8" fill="#fff" stroke="#3157d5" stroke-width="3"/>
    <path d="M30 82 v-12 a8 8 0 0 1 8 -8 h86 a8 8 0 0 1 8 8 v12z" fill="#3157d5"/>
    <text x="81" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">① G0 立項</text>
    <rect x="70" y="87" width="22" height="26" rx="2" fill="#e6edff" stroke="#3157d5" stroke-width="2"/>
    <g stroke="#3157d5" stroke-width="2"><line x1="75" y1="94" x2="87" y2="94"/><line x1="75" y1="100" x2="87" y2="100"/><line x1="75" y1="106" x2="83" y2="106"/></g>
    <text x="81" y="129" text-anchor="middle" font-size="13" font-weight="800" fill="#1d2433">需求規格</text>
    <text x="81" y="142" text-anchor="middle" font-size="10" fill="#5b6475">REQ-2026-014</text>
  </g>
  <!-- 節點 2：資料取得 -->
  <g data-hot="acquire" data-label="流程節點：資料取得（G1 資料准入）">
    <rect x="163" y="62" width="102" height="86" rx="8" fill="#fff" stroke="#0f8b8d" stroke-width="3"/>
    <path d="M163 82 v-12 a8 8 0 0 1 8 -8 h86 a8 8 0 0 1 8 8 v12z" fill="#0f8b8d"/>
    <text x="214" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">② G1 資料准入</text>
    <path d="M200 92 v16 a14 5 0 0 0 28 0 v-16" fill="#d5f1ee" stroke="#0f8b8d" stroke-width="2"/>
    <ellipse cx="214" cy="92" rx="14" ry="5" fill="#eafaf8" stroke="#0f8b8d" stroke-width="2"/>
    <path d="M200 100 a14 5 0 0 0 28 0" fill="none" stroke="#0f8b8d" stroke-width="2"/>
    <text x="214" y="129" text-anchor="middle" font-size="13" font-weight="800" fill="#1d2433">資料取得</text>
    <text x="214" y="142" text-anchor="middle" font-size="10" fill="#5b6475">申請單＋授權</text>
  </g>
  <!-- 節點 3：資料準備／標註 -->
  <g data-hot="prep" data-label="流程節點：資料準備／標註（資料關卡）">
    <rect x="296" y="62" width="102" height="86" rx="8" fill="#fff" stroke="#e8961e" stroke-width="3"/>
    <path d="M296 82 v-12 a8 8 0 0 1 8 -8 h86 a8 8 0 0 1 8 8 v12z" fill="#e8961e"/>
    <text x="347" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">③ 資料關卡</text>
    <path d="M332 90 h18 l12 11 -12 11 h-18z" fill="#fff1d9" stroke="#e8961e" stroke-width="2"/>
    <circle class="pulse" cx="339" cy="101" r="3" fill="#e8961e"/>
    <text x="347" y="129" text-anchor="middle" font-size="13" font-weight="800" fill="#1d2433">準備／標註</text>
    <text x="347" y="142" text-anchor="middle" font-size="10" fill="#5b6475">清理・標註手冊</text>
  </g>
  <!-- 節點 4：模型訓練 -->
  <g data-hot="train" data-label="流程節點：模型訓練（G2 實驗追蹤）">
    <rect x="429" y="62" width="102" height="86" rx="8" fill="#fff" stroke="#7a5af8" stroke-width="3"/>
    <path d="M429 82 v-12 a8 8 0 0 1 8 -8 h86 a8 8 0 0 1 8 8 v12z" fill="#7a5af8"/>
    <text x="480" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">④ G2 實驗追蹤</text>
    <g class="spin" style="animation-duration:6s"><circle cx="480" cy="100" r="13" fill="none"/><circle cx="480" cy="100" r="8" fill="#ece6ff" stroke="#7a5af8" stroke-width="3"/><g stroke="#7a5af8" stroke-width="4" stroke-linecap="round"><line x1="480" y1="88" x2="480" y2="91"/><line x1="480" y1="109" x2="480" y2="112"/><line x1="468" y1="100" x2="471" y2="100"/><line x1="489" y1="100" x2="492" y2="100"/></g></g>
    <text x="480" y="129" text-anchor="middle" font-size="13" font-weight="800" fill="#1d2433">模型訓練</text>
    <text x="480" y="142" text-anchor="middle" font-size="10" fill="#5b6475">GPU・訓練集 v3.4</text>
  </g>
  <!-- 節點 5：自動評測閘門 -->
  <g data-hot="gate" data-label="流程節點：自動評測（G3 發布準則閘門）">
    <rect x="562" y="62" width="102" height="86" rx="8" fill="#fff8f6" stroke="#c8402a" stroke-width="4"/>
    <path d="M562 82 v-12 a8 8 0 0 1 8 -8 h86 a8 8 0 0 1 8 8 v12z" fill="#c8402a"/>
    <text x="613" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">⑤ G3 發布準則閘門</text>
    <rect x="574" y="87" width="16" height="30" rx="5" fill="#2b3245"/>
    <circle class="blink" cx="582" cy="95" r="4.5" fill="#ff5a4d"/><circle class="blink" style="animation-delay:.7s" cx="582" cy="109" r="4.5" fill="#4cd18b"/>
    <rect x="598" y="98" width="54" height="7" rx="2" fill="#c8402a"/><g fill="#fff"><rect x="606" y="98" width="6" height="7"/><rect x="620" y="98" width="6" height="7"/><rect x="634" y="98" width="6" height="7"/></g>
    <rect x="596" y="92" width="5" height="22" fill="#5b6475"/>
    <text x="613" y="130" text-anchor="middle" font-size="13" font-weight="800" fill="#1d2433">自動評測</text>
    <text x="613" y="142" text-anchor="middle" font-size="10" fill="#5b6475">驗證確認計畫 v1.4</text>
  </g>
  <!-- 節點 6：人工審查簽核 -->
  <g data-hot="review" data-label="流程節點：人工審查簽核（G4 上線核准）">
    <rect x="695" y="62" width="102" height="86" rx="8" fill="#fff" stroke="#2e9e5b" stroke-width="3"/>
    <path d="M695 82 v-12 a8 8 0 0 1 8 -8 h86 a8 8 0 0 1 8 8 v12z" fill="#2e9e5b"/>
    <text x="746" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">⑥ G4 上線核准</text>
    <rect x="730" y="88" width="32" height="24" rx="3" fill="#e3f6ea" stroke="#2e9e5b" stroke-width="2"/>
    <path d="M737 100 l6 6 12 -13" fill="none" stroke="#2e9e5b" stroke-width="3.5" stroke-linecap="round"/>
    <text x="746" y="129" text-anchor="middle" font-size="13" font-weight="800" fill="#1d2433">人工審查簽核</text>
    <text x="746" y="142" text-anchor="middle" font-size="10" fill="#5b6475">部署檢核表</text>
  </g>
  <!-- 節點 7：部署（金絲雀） -->
  <g data-hot="deploy" data-label="流程節點：部署（G5 金絲雀漸進上線）">
    <rect x="828" y="62" width="102" height="86" rx="8" fill="#fff" stroke="#1d6fb8" stroke-width="3"/>
    <path d="M828 82 v-12 a8 8 0 0 1 8 -8 h86 a8 8 0 0 1 8 8 v12z" fill="#1d6fb8"/>
    <text x="879" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">⑦ G5 漸進上線</text>
    <g class="float"><ellipse cx="877" cy="102" rx="12" ry="9" fill="#ffd84d"/><circle cx="888" cy="94" r="6" fill="#ffd84d"/><path d="M893 93 l7 2 -7 3z" fill="#e8961e"/><circle cx="889" cy="93" r="1.4" fill="#1d2433"/><path d="M866 100 q-8 -2 -10 6 q8 0 10 -2z" fill="#f2c230"/></g>
    <text x="879" y="129" text-anchor="middle" font-size="13" font-weight="800" fill="#1d2433">部署（金絲雀）</text>
    <text x="879" y="142" text-anchor="middle" font-size="10" fill="#5b6475">5%→25%→100%</text>
  </g>

  <!-- 辦公桌 -->
  <g fill="#b5875a"><rect x="24" y="346" width="252" height="12" rx="3"/><rect x="288" y="346" width="248" height="12" rx="3"/><rect x="550" y="346" width="204" height="12" rx="3"/></g>
  <g fill="#8f6640"><rect x="34" y="358" width="10" height="44"/><rect x="256" y="358" width="10" height="44"/><rect x="298" y="358" width="10" height="44"/><rect x="516" y="358" width="10" height="44"/><rect x="560" y="358" width="10" height="44"/><rect x="734" y="358" width="10" height="44"/></g>
  <g fill="#d9c1a0" opacity=".7"><rect x="44" y="358" width="212" height="6"/><rect x="308" y="358" width="208" height="6"/><rect x="570" y="358" width="164" height="6"/></g>

  <!-- CI pipeline 螢幕 -->
  <g data-hot="ci" data-label="CI pipeline 螢幕">
    <rect x="34" y="232" width="152" height="102" rx="6" fill="#2b3245"/>
    <rect class="screen" x="40" y="238" width="140" height="90" fill="#10203c"/>
    <text x="46" y="254" font-size="11" font-weight="800" fill="#fff">CI pipeline #1482</text>
    <g font-size="10">
      <text x="46" y="270" fill="#4cd18b">✔ 訓練　訓練集 v3.4</text>
      <text x="46" y="285" fill="#4cd18b">✔ 評測　合約 0.87</text>
      <text x="46" y="300" fill="#ffc94d">　　　　門檻 0.85</text>
      <text x="46" y="316" fill="#ff7a6b">✘ #1479 評測未過</text>
    </g>
    <rect class="blink" x="166" y="308" width="7" height="10" fill="#7aa2ff"/>
    <rect x="100" y="334" width="20" height="8" fill="#5b6475"/><rect x="84" y="341" width="52" height="5" rx="2" fill="#5b6475"/>
  </g>
  <!-- 便利貼 -->
  <g data-hot="sticky" data-label="螢幕旁的便利貼">
    <rect x="192" y="240" width="74" height="60" fill="#ffe66b" stroke="#d9b92e" stroke-width="1.5"/>
    <rect x="216" y="234" width="26" height="10" fill="#f3f5f9" opacity=".85" stroke="#c8d3e4"/>
    <text x="229" y="262" text-anchor="middle" font-size="11" font-weight="800" fill="#7a4a00">門檻先調到</text>
    <text x="229" y="278" text-anchor="middle" font-size="11" font-weight="800" fill="#c8402a">0.85 才會過</text>
    <text x="260" y="294" text-anchor="end" font-size="10" fill="#7a4a00">— 9/11</text>
  </g>
  <g><rect x="196" y="326" width="18" height="20" rx="3" fill="#fff" stroke="#9aa6bc"/><path class="float" d="M202 322 q3 -6 0 -10 M209 322 q3 -6 0 -10" stroke="#b9c4d6" stroke-width="2" fill="none"/><rect x="226" y="338" width="44" height="8" rx="2" fill="#5b6475"/></g>

  <!-- 資料卡 -->
  <g data-hot="datasheet" data-label="桌上的資料卡（Datasheet）">
    <rect x="296" y="234" width="108" height="112" rx="4" fill="#c9a77a"/>
    <rect x="302" y="244" width="96" height="98" rx="2" fill="#fff" stroke="#0f8b8d" stroke-width="2"/>
    <rect x="334" y="230" width="32" height="12" rx="3" fill="#5b6475"/>
    <text x="350" y="262" text-anchor="middle" font-size="13" font-weight="800" fill="#0f8b8d">資料卡</text>
    <text x="350" y="275" text-anchor="middle" font-size="10" fill="#5b6475">Datasheet</text>
    <rect x="312" y="282" width="76" height="16" rx="8" fill="#ffe3dd"/>
    <text x="350" y="294" text-anchor="middle" font-size="10" font-weight="800" fill="#c8402a">訓練集 v3.3</text>
    <text x="350" y="312" text-anchor="middle" font-size="10" fill="#3a4256">更新 2026-05-12</text>
    <g stroke="#b9c4d6" stroke-width="2"><line x1="312" y1="322" x2="388" y2="322"/><line x1="312" y1="330" x2="372" y2="330"/></g>
  </g>
  <!-- 設計文件／威脅模型 -->
  <g data-hot="design" data-label="設計文件與威脅模型">
    <rect x="420" y="234" width="108" height="112" rx="4" fill="#f4f0ff" stroke="#7a5af8" stroke-width="3"/>
    <rect x="420" y="234" width="12" height="112" fill="#7a5af8"/>
    <text x="480" y="254" text-anchor="middle" font-size="11" font-weight="800" fill="#4b33b8">設計文件 v2.3</text>
    <path class="pulse" d="M441 262 l8 -3 8 3 v7 q0 6 -8 9 q-8 -3 -8 -9z" fill="#7a5af8"/>
    <text x="462" y="275" font-size="10" font-weight="800" fill="#1d2433">威脅模型</text>
    <g font-size="10" fill="#3a4256"><text x="440" y="293">・資料汙染</text><text x="440" y="307">・模型竊取</text><text x="440" y="321">・模型反轉</text><text x="440" y="335">・提示注入</text></g>
  </g>

  <!-- 測試資料夾螢幕 -->
  <g data-hot="testdir" data-label="螢幕：dev 環境測試資料夾">
    <rect x="560" y="232" width="184" height="102" rx="6" fill="#2b3245"/>
    <rect class="screen" x="566" y="238" width="172" height="90" fill="#f7f9fc"/>
    <rect x="566" y="238" width="172" height="16" fill="#3a4256"/>
    <text x="572" y="250" font-size="10" fill="#fff">dev 環境 ▸ test-data</text>
    <g fill="#9db4e8"><rect x="574" y="261" width="9" height="11" rx="1"/><rect x="574" y="297" width="9" height="11" rx="1"/></g>
    <rect x="570" y="276" width="164" height="17" rx="3" fill="#ffe3dd"/>
    <rect x="574" y="279" width="9" height="11" rx="1" fill="#c8402a"/>
    <g font-size="10"><text x="590" y="271" fill="#3a4256">合成發票_0412.pdf</text><text x="590" y="289" font-weight="800" fill="#c8402a">客戶真實發票.pdf</text><text x="590" y="307" fill="#3a4256">合成合約_ja_08.pdf</text><text x="574" y="323" fill="#8a96ab">3 個項目｜工單 #5521</text></g>
    <circle class="blink" cx="724" cy="285" r="4" fill="#c8402a"/>
    <rect x="642" y="334" width="20" height="8" fill="#5b6475"/><rect x="626" y="341" width="52" height="5" rx="2" fill="#5b6475"/>
  </g>
  <g><rect x="690" y="338" width="44" height="8" rx="2" fill="#5b6475"/></g>

  <!-- Git 看板（牆面裝飾） -->
  <g>
    <rect x="770" y="230" width="172" height="128" rx="6" fill="#fff" stroke="#9aa6bc" stroke-width="4"/>
    <text x="856" y="248" text-anchor="middle" font-size="11" font-weight="800" fill="#1d2433">Git 看板｜Sprint 19</text>
    <g stroke="#d3dbe8" stroke-width="2"><line x1="827" y1="254" x2="827" y2="352"/><line x1="885" y1="254" x2="885" y2="352"/></g>
    <g font-size="10" fill="#5b6475" text-anchor="middle"><text x="799" y="266">待辦</text><text x="856" y="266">進行中</text><text x="913" y="266">完成</text></g>
    <g><rect x="778" y="272" width="42" height="18" rx="3" fill="#ffe9a3"/><rect x="778" y="294" width="42" height="18" rx="3" fill="#ffd0c8"/><rect x="778" y="316" width="42" height="18" rx="3" fill="#cfe0ff"/></g>
    <g class="float"><rect x="835" y="272" width="42" height="18" rx="3" fill="#bfe6cc"/></g>
    <rect x="835" y="294" width="42" height="18" rx="3" fill="#ffe9a3"/>
    <g><rect x="892" y="272" width="42" height="18" rx="3" fill="#cfe0ff"/><rect x="892" y="294" width="42" height="18" rx="3" fill="#bfe6cc"/><rect x="892" y="316" width="42" height="18" rx="3" fill="#e2d9ff"/></g>
    <g stroke="#5b6475" stroke-width="1.5" opacity=".6"><line x1="783" y1="281" x2="812" y2="281"/><line x1="783" y1="303" x2="806" y2="303"/><line x1="840" y1="281" x2="870" y2="281"/><line x1="897" y1="281" x2="926" y2="281"/><line x1="897" y1="303" x2="920" y2="303"/></g>
  </g>
</svg>`,
  intro: [
    { s: "A", t: "午安，下午第一站是研發部。哇，這整面牆就是你們的 MLOps 流水線？", hot: "gate" },
    { s: "U", t: "對，DocuMind 的模型從需求到上線，每一關都畫在上面，雙週發布就靠它。" },
    { s: "K", t: "我是 Allan 顧問，照例只陪同、不代答。{me}，研發這站的重點是「每一關的紀錄」，照實拿出來就好。" },
    { s: "R", t: "んちゃ～牆上跑來跑去的小方塊是資料封包，會一路滑到金絲雀那邊喔！" },
    { s: "A", t: "很好。我習慣倒著查：從線上的 v3.4 往回追，每一關都要有紀錄。準備好了嗎？", hot: "deploy" },
    { s: "R", t: "（小聲）倒著查…那工程師桌上的東西他也會順便看到耶。" }
  ],
  steps: [
    {
      type: "drag", title: "開發流程與階段關卡", req: ["A.6.1.3", "8.1"], hot: "spec",
      ask: [
        { s: "A", t: "先看大圖。你們的負責任 AI 設計與開發流程怎麼定義？有哪些階段，每一關的通過準則跟核准者是誰？" },
        { s: "R", t: "牆上這面就是！可是我把步驟卡片弄亂了…{me}幫{aud}依序排回去。小心，有一張是混進來的。" }
      ],
      prompt: "把流水線步驟依序拖到第 1～6 步（有一張陷阱卡，不要用）。",
      hint: "跟著牆上的箭頭走：先有需求，才談資料；資料乾淨了才訓練；評測過了才有人簽核；最後才上線。",
      items: [
        { id: "a", text: "需求規格書核准＋衝擊評鑑初篩（G0）" },
        { id: "b", text: "資料取得申請、授權與權利確認（G1）" },
        { id: "c", text: "資料清理、標註與品質檢查（資料關卡）" },
        { id: "d", text: "模型訓練並留下實驗追蹤紀錄（G2）" },
        { id: "e", text: "自動評測對照發布準則，再由研發主管審查簽核（G3／G4）" },
        { id: "f", text: "金絲雀部署，監控正常才擴大流量（G5）" },
        { id: "x", text: "趕時間時直接熱修正式環境，事後再補單" }
      ],
      slots: [
        { text: "第 1 步", accept: "a" },
        { text: "第 2 步", accept: "b" },
        { text: "第 3 步", accept: "c" },
        { text: "第 4 步", accept: "d" },
        { text: "第 5 步", accept: "e" },
        { text: "第 6 步", accept: "f" }
      ],
      grading: [[6, "C"], [4, "OFI"], [2, "OBS"], [0, "MIN"]],
      outcomes: {
        C: {
          grade: "C",
          evidence: "《AI 系統開發生命週期程序 SDLC-AI v2.1》（2026-02-10 核准）：G0–G5 六個關卡，各有通過準則、簽核者及變更控制規定；抽查 v3.4 發布之關卡紀錄 6 份俱全",
          why: "流程已定義並文件化，涵蓋生命週期階段、測試、核准點與變更控制，每一關都有準則可判斷是否受控，符合 A.6.1.3 與 8.1。",
          say: [
            { s: "A", t: "六個關卡、每關有準則跟簽核者，順序也講得清楚。那張「直接熱修正式環境」你沒放進來，很好。" },
            { s: "R", t: "那張是我故意混進去的啦！（才怪，是在家豪桌上撿到的…）" }
          ]
        },
        OFI: {
          grade: "OFI",
          evidence: "《SDLC-AI v2.1》內容完整；受稽方說明時部分階段順序有誤；程序書之關卡編號（G0–G5）與牆面流程圖之節點名稱未完全對應（「資料關卡」無編號）",
          why: "流程本身已定義並文件化，符合要求；程序書與流程圖的名稱編號對不起來，容易讓人講錯，屬建議項目。",
          finding: { req: "A.6.1.3", statement: "負責任 AI 設計與開發流程已定義並文件化，惟程序書之關卡編號與現場流程圖之節點名稱未完全對應（流程圖「資料關卡」於程序書中無對應編號）。", fix: "統一程序書與流程圖之階段名稱及編號，並於流程圖標示程序書版本。" },
          say: [{ s: "A", t: "流程是有的，只是你講的順序跟程序書有點出入。建議把流程圖跟程序書的編號對齊，大家才不會各講各的。" }]
        },
        OBS: {
          grade: "OBS",
          evidence: "《SDLC-AI v2.1》已核准；受稽方未能依序說明半數以上階段及其通過準則",
          why: "流程文件存在，但管理代表對階段順序與準則掌握不清；流程若未被理解，執行時跳關的風險高，判觀察項目。",
          finding: { req: "A.6.1.3", statement: "負責任 AI 設計與開發流程已文件化，惟受稽方未能依序說明多數階段及其通過準則，流程於組織內之理解程度待確認。", fix: "對研發及相關人員實施生命週期程序訓練，並以實際發布案例演練各關卡。" },
          say: [
            { s: "A", t: "程序書寫得不錯，但你排出來的順序差很多。流程沒被理解，就很容易被跳過。我記觀察項目。" },
            { s: "R", t: "嗚，牆上明明有箭頭的說…" }
          ]
        },
        MIN: {
          grade: "MIN",
          evidence: "受稽方無法說明開發流程各階段之順序與通過準則，並將「直接修改正式環境、事後補單」列為流程步驟；現場未能提出該作法之核准依據",
          why: "8.1 要求為流程建立準則並依準則控制；說不出準則、又把繞過關卡當成流程的一部分，無法證實流程受控，判次要缺失。",
          finding: { req: "8.1", statement: "受稽方無法說明 AI 開發流程各階段之通過準則，且將未經關卡之「直接修改正式環境」視為流程步驟，無法證實開發流程已依準則實施控制。", fix: "重新確認並傳達各關卡準則；明定緊急變更之核准與事後審查規定，禁止未經核准之正式環境變更。" },
          say: [
            { s: "A", t: "流程講不出來，還把「直接改正式環境」排進去…這樣我沒辦法相信流程有照準則在跑。次要缺失。" },
            { s: "R", t: "那張卡片是陷阱啦！！" }
          ]
        }
      }
    },
    {
      type: "choice", title: "負責任開發目標與整合", req: ["A.6.1.2"], hot: "train",
      ask: [
        { s: "A", t: "流程有了。那引導開發的「負責任 AI 目標」是什麼？我不聽口號，我要看目標怎麼變成流水線裡的檢查。" },
        { s: "R", t: "（小聲）他要的是數字跟關卡，不是海報標語喔。" }
      ],
      prompt: "你要怎麼說明負責任開發的目標？",
      hint: "A.6.1.2 有兩個動作：把目標「識別並文件化」，以及在開發生命週期裡「納入達成目標的措施」。少一個都不算。",
      options: [
        {
          text: "打開《負責任 AI 開發目標對照表 v1.2》：發票、合約、報價單各有擷取正確率門檻，手寫／印刷、中英日文的分組差距不得超過 5 個百分點；每個目標都對到需求、資料、評測關卡的檢核項。",
          grade: "C",
          evidence: "《負責任 AI 開發目標對照表 v1.2》（2026-03-18）：正確率門檻（發票 0.95／合約 0.90／報價單 0.93）、分組差距 ≤ 5 個百分點、客戶資料預設不用於訓練；各目標對應 G0、G1、G3 檢核項；抽查 pipeline #1476 評測報告含分組結果",
          why: "目標已識別並文件化，且拆解成各關卡的具體檢核項，在開發生命週期中真的被執行，符合 A.6.1.2。",
          say: [
            { s: "A", t: "目標有數字，而且對到關卡，報告裡也真的有分組結果。這才叫「整合進開發流程」。" },
            { s: "R", t: "公平性不是只有人才要顧，手寫的發票也想被公平對待嘛！" }
          ]
        },
        {
          text: "「這題請資料科學家吳佳穎來講最準，我請她過來。」",
          follow: {
            ask: [
              { s: "A", t: "佳穎你好。「公平性」這個目標，在你手上的哪一個步驟會被檢查？最近一次的結果給我看。" },
              { s: "R", t: "佳穎深呼吸～照實講就好！" }
            ],
            prompt: "吳佳穎會怎麼回答？（由你替她選）",
            options: [
              {
                text: "「在 G3 評測閘門。每次 pipeline 都會跑分組評測，手寫跟印刷、中英日文的正確率差超過 5 個百分點就擋下來。這是 #1476 的報告。」",
                grade: "C",
                evidence: "資料科學家吳佳穎訪談；pipeline #1476 評測報告：分組差距最大 3.1 個百分點（手寫 vs 印刷）；閘門設定含分組檢核項，對應《負責任 AI 開發目標對照表 v1.2》",
                why: "第一線人員能說出目標在哪一關落實並提出紀錄，證明目標不只在文件上，符合 A.6.1.2。",
                say: [
                  { s: "A", t: "第一線的人講得出目標在哪一關、還拿得出報告。比任何程序書都有說服力。" },
                  { s: "R", t: "佳穎好帥！3.1 個百分點，安全下莊～" }
                ]
              },
              {
                text: "「正確率門檻有進閘門。分組比較目前是我每季手動跑一次，上次是 6 月，日文合約上線之後還沒重跑。」",
                grade: "OBS",
                evidence: "吳佳穎訪談；分組評測紀錄最近一次為 2026-06（人工執行）；v3.4（2026-09 新增日文合約）無分組評測紀錄；正確率門檻已設於評測閘門",
                why: "目標有文件化，正確率也整合了；但公平性靠人工、每季一次，新增語言後出現空窗。目前尚未造成不符合，判觀察項目。",
                finding: { req: "A.6.1.2", statement: "負責任開發目標已文件化，正確率目標已整合入評測閘門；惟分組差距（公平性）目標係每季人工執行，最近一次為 2026-06，v3.4 新增日文合約後尚未執行。", fix: "將分組評測納入自動評測閘門，或明定新增文件類型／語言時必須重新執行。" },
                say: [
                  { s: "A", t: "正確率有進關卡，公平性卻靠人工、三個月一次。日文合約上線後就沒人看了，我記觀察項目。" },
                  { s: "R", t: "佳穎的行事曆上真的有寫「Q4 再跑」…但{aud}等不到 Q4 啦。" }
                ]
              },
              {
                text: "「目標對照表？那是管理代表那邊的文件吧。我們訓練只看整體正確率，分組沒有在跑。」",
                grade: "MIN",
                evidence: "吳佳穎訪談：不知悉《負責任 AI 開發目標對照表 v1.2》內容；抽查 pipeline #1476、#1482 評測報告僅含整體正確率，無分組結果",
                why: "目標寫了，但沒有在開發生命週期中納入達成措施，開發人員也不知道。A.6.1.2 的後半段未落實，判次要缺失。",
                finding: { req: "A.6.1.2", statement: "負責任開發目標已文件化，惟開發人員不知悉其內容；抽查 2 份評測報告僅檢核整體正確率，未納入達成分組差距（公平性）目標之措施。", fix: "將各目標拆解為關卡檢核項並納入流水線，對開發人員實施說明與訓練。" },
                say: [
                  { s: "A", t: "目標寫在表上，做的人卻不知道，報告裡也沒有分組結果。文件跟流程是兩條平行線，次要缺失。" },
                  { s: "R", t: "嗚…表是我幫忙排版的，早知道也寄一份給佳穎。" }
                ]
              }
            ]
          }
        },
        {
          text: "「對照表有，各目標也進關卡了。只是這些開發目標跟公司年度 AI 目標的對應關係，表上沒有標出來。」",
          grade: "OFI",
          evidence: "《負責任 AI 開發目標對照表 v1.2》完整並對應關卡檢核項；表中未註明與 2026 年度 AI 目標之對應",
          why: "A.6.1.2 的要求已滿足。把開發目標和組織層級的 AI 目標串起來，管理審查時更容易追蹤，屬建議項目。",
          finding: { req: "A.6.1.2", statement: "負責任開發目標已文件化並整合於開發關卡，惟對照表未註明各開發目標與組織年度 AI 目標之對應關係。", fix: "於對照表增列「對應之 AI 目標」欄，並納入目標達成情形之定期檢視。" },
          say: [{ s: "A", t: "開發這一層做得不錯。建議往上接到公司的年度 AI 目標，老闆看報告時才知道這些門檻在撐哪一個目標。" }]
        },
        {
          text: "「目標就是 AI 政策上那幾條：公平、透明、安全。工程師都知道要把模型做好，所以沒有另外拆到流程裡。」",
          grade: "MIN",
          evidence: "受稽方以《AI 政策 v2.0》之原則說明；查無引導開發之具體目標文件，開發關卡檢核表中無對應各原則之檢核項",
          why: "政策原則不等於開發目標。沒有識別可引導開發的目標，也沒有在生命週期納入措施，A.6.1.2 未落實，判次要缺失。",
          finding: { req: "A.6.1.2", statement: "組織未識別並文件化引導負責任 AI 系統開發之具體目標，僅引用 AI 政策之原則；開發生命週期各關卡亦無對應之達成措施。", fix: "依 AI 政策與 AI 目標訂定開發目標（如各文件類型正確率、分組差距），並對應至各關卡檢核項。" },
          say: [
            { s: "A", t: "「大家都知道要做好」不是目標。公平性要量什麼、量到多少、在哪一關擋？這些都沒有，我開次要缺失。" },
            { s: "R", t: "原來口號不能直接編譯成 pipeline…" }
          ]
        }
      ]
    },
    {
      type: "choice", title: "重大增強的需求規格", req: ["A.6.2.2"], hot: "spec",
      ask: [
        { s: "A", t: "我抽樣 v3.4。這一版新增了日文合約擷取，算是重大增強吧？需求規格拿來看看。", hot: "spec" }
      ],
      prompt: "你要提出什麼？",
      hint: "A.6.2.2 講的是「新系統或重大增強」都要訂明並文件化要求。一張只有標題的工作票，算不算「要求」？",
      options: [
        {
          text: "遞上《需求規格書 REQ-2026-014 v1.1》：寫了為什麼要做（兩家金融客戶提出需求）、預期用途與不適用範圍、各欄位正確率門檻、資料需求與人工複核點，8 月 4 日由陳育成核准。",
          grade: "C",
          evidence: "《需求規格書 REQ-2026-014 v1.1》（2026-08-04 研發主管陳育成核准）：開發理由、預期用途與不適用範圍、效能門檻、負責任 AI 需求、資料需求、發布準則初稿",
          why: "重大增強已訂明並文件化其要求，且經核准，符合 A.6.2.2。",
          say: [
            { s: "A", t: "有理由、有範圍、有門檻，連「不適用手寫日文」都寫了。規格書不用厚，但要寫到重點。" },
            { s: "R", t: "REQ-2026-014，我記得！那天育成主管簽完還請大家喝珍奶。" }
          ]
        },
        {
          text: "「規格書核准了，功能、效能、資料需求都有。只是內容只寫到上線為止，上線後的監控、維護和退役條件沒有寫進去。」",
          grade: "OFI",
          evidence: "《需求規格書 REQ-2026-014 v1.1》（2026-08-04 核准）含功能、效能及資料需求；未涵蓋運作監控、維護及退役階段之需求",
          why: "要求已訂明並文件化，符合 A.6.2.2；附錄 B 建議要求宜涵蓋整個生命週期，這是指引不是強制，屬建議項目。",
          finding: { req: "A.6.2.2", statement: "v3.4 重大增強之要求已訂明並文件化，惟需求規格書未涵蓋運作監控、維護及退役階段之需求。", fix: "於需求規格書範本增列運作與退役需求章節。" },
          say: [{ s: "A", t: "規格書符合要求。建議把上線之後的事也寫進去：怎麼監控、什麼情況要下架。需求不是寫到上線那天就結束。" }]
        },
        {
          text: "「這次有寫規格書。不過什麼情況算『重大增強』我們沒有書面準則，都是陳育成主管看了說要寫，才會寫。」",
          grade: "OBS",
          evidence: "《需求規格書 REQ-2026-014 v1.1》已核准；《SDLC-AI v2.1》未定義「重大增強」之判定準則；研發主管陳育成訪談確認係個案判斷",
          why: "這次抽樣有規格書，目前符合；但沒有判定準則，哪天主管不在或判斷不同，重大增強就可能沒有規格。判觀察項目。",
          finding: { req: "A.6.2.2", statement: "本次抽樣之重大增強已有需求規格，惟組織未訂定「重大增強」之判定準則，是否須訂明並文件化要求係由研發主管個案判斷。", fix: "於生命週期程序明定重大增強之判定準則（如新增文件類型／語言、更換模型架構或 LLM 主要版本）。" },
          say: [
            { s: "A", t: "這次有寫，沒問題。但「重大」靠主管的感覺，就會有漏網之魚。我先記一項觀察。" },
            { s: "R", t: "育成主管的直覺很準啦…可是他下個月要請特休耶。" }
          ]
        },
        {
          text: "「需求在 Jira 上啊，票號 DM-2291，標題『支援日文合約』，下面有工程師的討論串。規格書就沒有另外寫了。」",
          grade: "MIN",
          evidence: "Jira DM-2291：標題「支援日文合約」及留言 14 則；未載明預期用途、效能門檻及資料要求；查無 v3.4 之需求規格文件或核准紀錄",
          why: "新增語言是重大增強，但要求沒有被訂明與文件化——只有標題跟討論。屬單一案件的未符合，判次要缺失。",
          finding: { req: "A.6.2.2", statement: "組織未為 v3.4 新增日文合約擷取之重大增強訂明並文件化其要求；僅有 Jira DM-2291 之標題與討論紀錄，未載明預期用途、效能及資料要求。", fix: "補訂 v3.4 需求規格並經核准；重大增強一律依程序產出需求規格後始得進入資料取得階段。" },
          say: [
            { s: "A", t: "一行標題加十幾則留言，不是需求規格。正確率要多少、哪些情況不適用，都沒寫。次要缺失。" },
            { s: "R", t: "留言裡還有人在討論午餐要訂什麼…這個真的不能當規格。" }
          ]
        }
      ]
    },
    {
      type: "choice", title: "資料獲取與使用權利", req: ["A.7.3"], hot: "acquire",
      ask: [
        { s: "A", t: "下一關，資料取得。訓練集 v3.4 的資料從哪裡來？你們有沒有權利拿來訓練？", hot: "acquire" },
        { s: "A", t: "我直接問最敏感的：有沒有用到客戶上傳的文件？" },
        { s: "K", t: "（小聲）{me}，這題照事實講。資料管理程序怎麼規定、實際怎麼做，兩邊都要對得起來。" }
      ],
      prompt: "你要怎麼說明訓練資料的來源與權利？",
      hint: "客戶把文件上傳來「處理」，不等於同意拿去「訓練」。A.7.3 要你把資料怎麼來的、憑什麼能用，決定清楚並留下文件。",
      options: [
        {
          text: "「客戶資料預設不用於訓練。v3.4 的訓練集有三個來源：合成文件、授權資料集（條款載明可用於模型訓練）、3 家簽了書面同意書的客戶樣本。每一批都有《資料取得申請單》，法遵黃美玲簽核。」",
          grade: "C",
          evidence: "《資料取得申請單》DAR-2026-008～011 共 4 張（法遵經理黃美玲簽核），抽查 2 張；訓練集 v3.4 來源：合成文件 18,000 份、授權資料集 2 套（授權條款存檔，載明可用於模型訓練）、3 家客戶書面同意書（2026-03）",
          why: "資料的來源、選擇與使用權利都已決定並文件化，客戶資料有書面同意，符合 A.7.3。",
          say: [
            { s: "A", t: "來源三類、每批有申請單、客戶樣本有同意書。「預設不用、同意才用」，這個原則站得住腳。" },
            { s: "R", t: "美玲經理每張申請單都會問三次：「真的有授權嗎？」超嚴格！" }
          ]
        },
        {
          text: "「申請單和同意書都有。只是那兩套授權資料集，當初只在申請單上貼了授權條款的網址，條款內容沒有另外存檔。」",
          grade: "OBS",
          evidence: "DAR-2026-009、DAR-2026-010：授權資料集 2 套僅記錄授權條款網址，未留存取得當時（2026-02）之條款內容；其餘來源紀錄完整",
          why: "獲取資訊有文件化，目前符合；但網頁上的授權條款隨時會改，日後無法證明當初的授權範圍。判觀察項目。",
          finding: { req: "A.7.3", statement: "資料獲取之來源與選擇已文件化，惟 2 套授權資料集僅記錄授權條款網址，未留存取得當時之條款版本。", fix: "取得外部資料時留存授權條款全文（含版本與日期）並附於資料取得申請單。" },
          say: [
            { s: "A", t: "網址今天打得開，明年呢？條款改了你要怎麼證明當初可以拿來訓練？先記觀察項目。" },
            { s: "R", t: "我馬上去存 PDF！…希望它還沒改版。" }
          ]
        },
        {
          text: "「合成資料跟授權資料集都有紀錄。另外有 500 份日文合約是工程師趕進度時從網路上蒐集的，來源和授權就沒有留紀錄了。」",
          grade: "MIN",
          evidence: "訓練集 v3.4 內日文合約樣本 500 份：資料集登錄表來源欄記載「網路蒐集」，無《資料取得申請單》、無來源網址及授權條款；其餘批次紀錄完整",
          why: "多數資料有依流程取得，但這一批的來源與權利完全沒有決定與文件化。屬個別批次的未符合，判次要缺失。",
          finding: { req: "A.7.3", statement: "訓練集 v3.4 中 500 份日文合約樣本係自網路蒐集，無《資料取得申請單》，其來源及使用權利（含著作權與個資）未文件化。", fix: "追溯該批資料之來源與授權；無法確認者自訓練集移除並重新評估模型；未經資料准入不得進入訓練。" },
          say: [
            { s: "A", t: "網路上抓得到，不代表可以拿來訓練。這 500 份的來源、版權、個資都說不清楚，我開次要缺失。" },
            { s: "R", t: "「趕進度」三個字，稽核報告上是不會寫的啦…" }
          ]
        },
        {
          text: "「客戶文件上傳到我們平台，就是我們的資料啊。每個月固定從各家客戶的上傳文件撈一批進訓練集，沒有另外問客戶，也不用申請單。」",
          grade: "MAJ",
          evidence: "受稽方陳述每月自客戶上傳文件擷取樣本納入訓練集；查無客戶同意及《資料取得申請單》；服務合約第 7 條載明「客戶資料僅用於提供服務，預設不用於模型訓練」；涉及金融業及政府委外客戶文件",
          why: "這不是個別疏漏，而是例行作法：未確認權利就把客戶文件拿來訓練，違反合約承諾，直接影響客戶及文件中的當事人。屬系統性失效，判重大缺失。",
          finding: { req: "A.7.3", statement: "組織每月例行自客戶上傳之文件擷取樣本納入訓練集，未決定並文件化其獲取依據與使用權利，亦未取得客戶同意，與服務合約「客戶資料預設不用於模型訓練」之承諾不符。", fix: "立即停止該作法並清查已納入之客戶文件與受影響模型版本；通知相關客戶；建立資料准入關卡，客戶資料須有書面同意及資料取得申請始得使用。" },
          say: [
            { s: "A", t: "等一下。合約寫「預設不用於訓練」，你們卻每個月固定撈？這是系統性的問題，而且直接影響客戶。重大缺失。" },
            { s: "R", t: "完蛋…裡面還有銀行跟政府單位的文件耶…" }
          ]
        }
      ]
    },
    {
      type: "multi", title: "資料卡應記載的內容", req: ["A.7.4", "A.7.5", "A.7.6"], hot: "prep",
      ask: [
        { s: "A", t: "資料進來之後要清理、標註。你們用「資料卡」管理對吧？一張資料卡要記哪些東西，才交代得了品質、來歷跟準備方法？" },
        { s: "R", t: "我把範本的欄位列出來了！不過有兩個怪怪的混在裡面，別勾到喔。" }
      ],
      prompt: "勾選資料卡應該記載的內容（可複選）。",
      hint: "想想資料的「產銷履歷」：哪裡來、能不能用、品質如何、哪裡有偏差、怎麼加工的。密碼跟薪水可不是履歷的一部分。",
      options: [
        { text: "資料來源與授權／合法依據（含是否允許用於模型訓練）", correct: true },
        { text: "品質指標與檢查結果：缺值率、標註正確率、重複率", correct: true },
        { text: "已知偏差與限制，例如手寫與日文樣本偏少", correct: true },
        { text: "上游資料版本、雜湊值與轉換腳本版本", correct: true },
        { text: "前處理方法與標註定義（對應標註手冊版本）", correct: true },
        { text: "推論 API 的金鑰與資料庫連線密碼，方便工程師查詢", correct: false },
        { text: "標註人員的考績與薪資級距", correct: false }
      ],
      grading: [[7, "C"], [6, "OFI"], [5, "OBS"], [0, "MIN"]],
      outcomes: {
        C: {
          grade: "C",
          evidence: "《資料卡範本 DS-T v1.2》：來源與授權、品質指標與結果、已知偏差與限制、上游版本與雜湊值、前處理方法與標註定義；《資料品質要求規格 v1.1》（標註正確率 ≥ 98%、重複率 ≤ 1%）；《標註手冊 v2.0》",
          why: "標準沒有規定一定要用「資料卡」，但要求定義並文件化品質要求、來歷流程與準備方法；這份範本的欄位足以支撐 A.7.4～A.7.6。",
          say: [
            { s: "A", t: "品質、偏差、來歷、準備方法都在同一張卡上，金鑰跟薪資你也沒勾。範本設計得很好。" },
            { s: "A", t: "不過範本好是一回事，等一下我要看實際填的那一張。" },
            { s: "R", t: "（實際填的那張…在桌上…應該是最新的吧？）" }
          ]
        },
        OFI: {
          grade: "OFI",
          evidence: "《資料卡範本 DS-T v1.2》欄位完整；受稽方說明時漏列一項或誤列一項；範本之品質指標欄未註明門檻所依據之《資料品質要求規格》版本",
          why: "範本本身符合要求；品質指標若能標明門檻出處，檢查結果才好對照，屬建議項目。",
          finding: { req: "A.7.4", statement: "資料卡範本已涵蓋品質、來歷及準備方法，惟品質指標欄未註明各指標門檻所依據之《資料品質要求規格》版本。", fix: "於資料卡品質區塊增列門檻來源文件及版本欄。" },
          say: [{ s: "A", t: "大致正確。建議資料卡上的品質數字旁邊，標出門檻是哪份規格、哪一版訂的，不然看不出來過了沒。" }]
        },
        OBS: {
          grade: "OBS",
          evidence: "《資料卡範本 DS-T v1.2》已建立；受稽方說明時未能完整指出來歷（上游版本、轉換紀錄）或準備方法之必要欄位",
          why: "範本有，但管理代表對資料卡要記什麼掌握不全；填卡的人若也是如此，來歷紀錄就會缺漏。判觀察項目。",
          finding: { req: "A.7.5", statement: "資料卡範本已建立，惟受稽方說明資料卡內容時，未能完整指出資料來歷（上游版本、轉換紀錄）及準備方法之必要記載事項。", fix: "對資料管理相關人員說明資料卡各欄位之目的與填寫方式，並抽查現行資料卡之完整性。" },
          say: [
            { s: "A", t: "漏了幾項關鍵的。資料卡要是少了來歷或準備方法，出事時就追不回去。我記觀察項目。" },
            { s: "R", t: "資料的產銷履歷少一格，就像雞蛋沒有溯源碼啦。" }
          ]
        },
        MIN: {
          grade: "MIN",
          evidence: "受稽方無法說明資料卡應記載之品質、來歷及資料準備方法等多項內容，並將金鑰或人事資料列為應記載事項；現場未能提出資料準備方法與準則之文件",
          why: "資料品質要求、來歷與準備方法都講不出來，也提不出文件，A.7.6 等要求無法被證實，判次要缺失。",
          finding: { req: "A.7.6", statement: "受稽方無法說明並提出資料準備方法及其選擇準則之文件化資訊，對資料卡應記載之品質與來歷事項亦多有缺漏或誤認。", fix: "依 A.7.4–A.7.6 檢視資料卡範本與資料準備規格，補齊文件並對相關人員實施訓練。" },
          say: [
            { s: "A", t: "金鑰寫在資料卡上？那是另一種事故了。該記的品質、來歷、準備方法反而講不出來，次要缺失。" },
            { s: "R", t: "密碼請放保險箱，不要放資料卡啦！" }
          ]
        }
      }
    },
    {
      type: "drag", title: "設計文件與資料管理：證據配對", req: ["A.6.2.3", "A.7.2", "A.7.4", "A.7.5", "A.7.6"], hot: "design",
      ask: [
        { s: "A", t: "接著對文件。設計時考慮了哪些 AI 特有的資安威脅？資料管理流程又寫在哪裡？老樣子，證據拿來。", hot: "design" },
        { s: "R", t: "桌上這幾份我都印好了！把文件拖到對應的控制措施。那本型錄是業務忘在這裡的，不要理它。" }
      ],
      prompt: "把證據文件拖到對應的控制措施（有一張是干擾卡）。",
      hint: "威脅模型屬於「設計」；程序書是「流程」；雜湊值與版本對照是「履歷」；標註手冊是「加工方法」；門檻數字是「品質要求」。",
      items: [
        { id: "a", text: "《設計文件 v2.3》：架構、模型選型理由、威脅模型（資料汙染、模型竊取、模型反轉）" },
        { id: "b", text: "《AI 資料管理程序 v1.3》與資料集登錄表" },
        { id: "c", text: "資料集版本紀錄：雜湊值、上游來源、模型與資料集版本對照" },
        { id: "d", text: "《資料準備規格書 v1.2》與《標註手冊 v2.0》：缺值處理、標註準則" },
        { id: "e", text: "《資料品質要求規格 v1.1》與訓練前品質檢查報告" },
        { id: "x", text: "雲語 AI 的產品行銷型錄" }
      ],
      slots: [
        { text: "A.6.2.3 設計與開發的文件化", accept: "a" },
        { text: "A.7.2 資料管理流程", accept: "b" },
        { text: "A.7.4 資料品質要求", accept: "e" },
        { text: "A.7.5 資料來歷", accept: "c" },
        { text: "A.7.6 資料準備方法與準則", accept: "d" }
      ],
      grading: [[5, "C"], [4, "OFI"], [3, "OBS"], [0, "MIN"]],
      outcomes: {
        C: {
          grade: "C",
          evidence: "《設計文件 v2.3》（2026-08-11）含最終架構、模型選型理由及威脅模型（資料汙染、模型竊取、模型反轉、提示注入及對策）；《AI 資料管理程序 v1.3》及資料集登錄表；資料集版本紀錄；《資料準備規格書 v1.2》《標註手冊 v2.0》；《資料品質要求規格 v1.1》及品質檢查報告",
          why: "設計與開發已文件化並涵蓋 AI 特定資安威脅；資料管理流程、品質要求、來歷與準備方法各有文件與紀錄，符合 A.6.2.3、A.7.2、A.7.4～A.7.6。",
          say: [
            { s: "A", t: "威脅模型有資料汙染、模型竊取、模型反轉，還多了提示注入，每項都有對策。資料這幾份也對得上。" },
            { s: "R", t: "提示注入是佳穎堅持要加的！她說 LLM 時代不加會睡不著。" }
          ]
        },
        OFI: {
          grade: "OFI",
          evidence: "各項文件均可提出；受稽方對應時一項有誤；《設計文件 v2.3》威脅模型之各項對策未標示對應之 ISMS 控制措施及負責人",
          why: "文件都在、內容也符合；威脅對策若能接到既有 ISMS 控制與負責人，追蹤會更落實，屬建議項目。",
          finding: { req: "A.6.2.3", statement: "AI 系統之設計與開發已文件化並包含 AI 特定資安威脅分析，惟威脅模型之各項對策未標示對應之 ISMS 控制措施及負責人。", fix: "於威脅模型增列對策之對應控制措施、負責人與驗證方式。" },
          say: [{ s: "A", t: "文件都有，只是有一份對錯位置。另外建議威脅模型的對策接到 ISMS 的控制上，AIMS 跟 ISMS 是同一棟房子。" }]
        },
        OBS: {
          grade: "OBS",
          evidence: "各項文件存在於文件管理系統；受稽方未能正確指出其中 2 項文件所對應之控制措施，SoA 之「實施方式」欄未列出對應文件",
          why: "文件存在，但控制措施和文件之間沒有索引，連管理代表都對不起來；人員異動後容易變成「有文件但沒人知道」。判觀察項目。",
          finding: { req: "A.7.2", statement: "資料管理相關文件已建立，惟受稽方未能正確指出部分文件所對應之控制措施，控制措施與文件化資訊間之對應關係未建立。", fix: "建立控制措施與文件之對照索引（可併入 SoA），並納入文件管制。" },
          say: [
            { s: "A", t: "文件我相信是有的，可是你對錯了兩份。控制措施跟文件之間少一張索引，我記觀察項目。" },
            { s: "R", t: "我來做索引！…這次不會亂排了。" }
          ]
        },
        MIN: {
          grade: "MIN",
          evidence: "受稽方就設計文件化、資料管理流程、資料品質、來歷及準備等 5 項控制措施，多數未能提出相對應之文件化資訊，並以供應商行銷型錄作為證據",
          why: "多項控制措施提不出對應的文件，資料管理流程是否已定義、文件化並實作無法證實，判次要缺失。",
          finding: { req: "A.7.2", statement: "受稽方未能就資料管理流程及其相關控制措施（資料品質、來歷、準備）提出相對應之文件化資訊，無法證實資料管理流程已定義、文件化並實作。", fix: "盤點資料管理相關文件與紀錄，補齊缺漏並建立與控制措施之對照。" },
          say: [
            { s: "A", t: "行銷型錄不是證據喔。五項裡面大半對不上，我無法確認資料管理流程真的有在運作。次要缺失。" },
            { s: "R", t: "嗚，我明明說那本型錄不要理它…" }
          ]
        }
      }
    },
    {
      type: "hotspot", title: "發布準則在哪一關把關", req: ["A.6.2.4"],
      ask: [
        { s: "A", t: "重頭戲。驗證與確認的措施和準則是什麼？你們的「發布準則」是在流程圖上的哪一關把關？" },
        { s: "A", t: "帶我過去，指給我看。" },
        { s: "R", t: "牆上七個節點，真的會自動「擋人」的只有一個喔！" }
      ],
      prompt: "在流程圖上點出「發布準則」把關的那一關。",
      hint: "準則是事先定義好的數字，由機器自動比對。簽名的那一關是看結果做決定，不是準則本身。",
      targets: {
        gate: {
          grade: "C",
          evidence: "《驗證與確認計畫 VV-PLAN v1.4》（2026-07-20 陳育成核准）：測試集 2,400 份（依文件類型、語言、手寫／印刷分層）、各類型正確率門檻、分組差距、提示注入測試；G3 閘門設定檔 eval_gate.yaml；抽查 pipeline #1476（v3.3）評測報告各項達標",
          why: "驗證與確認措施及其準則已定義、文件化並經核准，由評測閘門自動執行，符合 A.6.2.4。",
          say: [
            { s: "A", t: "準則事先定義、有核准，測試集也做了分層，由閘門自動判定。符合要求。", hot: "gate" },
            { s: "A", t: "#1476 沒問題。等一下我再抽一筆最近的 pipeline 對對看。" },
            { s: "K", t: "（小聲）{me}，文件上的準則和設定檔裡的數字是兩個東西，稽核員通常兩邊都會對。" },
            { s: "R", t: "（最近的…該不會是 #1482 吧…）" }
          ]
        },
        ci: {
          grade: "OFI",
          evidence: "CI 畫面及評測報告可見各 pipeline 之評測結果與所套用門檻數值；報告未載明所依據之《驗證與確認計畫》版本；準則本體為 VV-PLAN v1.4",
          why: "準則有定義、流水線也有執行，符合要求；但結果上看不出依據哪一版準則，對照要靠人工，屬建議項目。",
          finding: { req: "A.6.2.4", statement: "驗證與確認準則已定義並由流水線執行，惟評測結果畫面及報告未載明所依據之準則文件版本，結果與準則之對應須人工比對。", fix: "於評測報告自動帶入準則文件版本與門檻設定檔之提交編號。" },
          say: [
            { s: "A", t: "CI 畫面看得到結果，但這是照哪一版準則判的？畫面上沒寫。建議把版本印在報告上。", hot: "ci" },
            { s: "A", t: "咦，這上面的門檻數字…我等一下再仔細看。" }
          ]
        },
        review: {
          grade: "OBS",
          evidence: "G4 人工審查簽核紀錄（部署檢核表）可查；發布準則定義於《驗證與確認計畫 v1.4》並由 G3 評測閘門執行，受稽方經稽核員追問後始提出",
          why: "準則是有的，但管理代表把「簽核」當成準則所在。若審查者也以為準則由自己臨場判斷，門檻就容易被人為放寬。判觀察項目。",
          finding: { req: "A.6.2.4", statement: "驗證與確認準則已文件化，惟受稽方以人工審查簽核說明發布準則之把關點，經追問後始指出準則係定義於《驗證與確認計畫 v1.4》並於 G3 評測閘門執行。", fix: "於程序與訓練中釐清 G3（依準則自動判定）與 G4（依結果核准上線）之分工。" },
          say: [
            { s: "A", t: "這一關是主管看結果簽名。那他依據什麼準則簽？準則本身在哪？…喔，在前一關。", hot: "review" },
            { s: "A", t: "如果大家以為準則是「主管說了算」，門檻就很容易被喬。我記一項觀察。" }
          ]
        }
      },
      other: {
        grade: "MIN",
        evidence: "受稽方未能指出驗證與確認準則之所在及執行關卡，現場亦未提出準則文件",
        why: "A.6.2.4 要求定義並文件化驗證與確認措施及其準則；找不到、也拿不出來，無法證實，判次要缺失。",
        finding: { req: "A.6.2.4", statement: "受稽方未能指出驗證與確認準則之執行關卡，亦未能當場提出驗證與確認措施及其準則之文件化資訊。", fix: "確認驗證與確認計畫之文件管制狀態，並使相關人員知悉準則內容及執行位置。" },
        say: [
          { s: "A", t: "繞了一圈還是沒指到。發布準則是流水線的心臟，找不到我只能開次要缺失。" },
          { s: "R", t: "就是那個會閃紅綠燈的啦…（太晚講了）" }
        ]
      }
    },
    {
      type: "inspect", title: "研發辦公桌巡視", req: ["A.6.2.4", "A.7.3", "A.7.5"], seconds: 45,
      ask: [
        { s: "A", t: "文件看得差不多了。我到工程師的座位區走一圈，看看實際的狀況。" },
        { s: "R", t: "（緊張）大家早上有整理桌面嗎…你眼睛放亮一點，有問題就搶先講！" }
      ],
      prompt: "{aud}開始巡視了！搶在他之前，點出辦公桌上有問題的物件。",
      hint: "看三個地方：貼在螢幕旁的紙條、資料夾裡的檔名、紙本文件上的版本與日期。",
      items: {
        sticky: {
          note: "你主動指出：便利貼寫著「門檻先調到 0.85 才會過」。你說明上週自查已發現合約門檻被改，矯正單 CAR-2026-019 處理中。",
          found: {
            grade: "OBS",
            evidence: "螢幕旁便利貼「門檻先調到 0.85 才會過」；eval_gate.yaml 於 2026-09-11 將合約門檻由 0.90 改為 0.85，無變更單；矯正單 CAR-2026-019（2026-09-18 開立）：門檻已調回 0.90、v3.4 重新評測中，設定檔改為須主管核准始可合併",
            why: "準則被私下下調是不符合；但組織已自行發現並啟動矯正，只是尚未結案。稽核員列觀察項目，後續追蹤矯正的有效性。",
            finding: { req: "A.6.2.4", statement: "pipeline #1482 之合約擷取正確率門檻曾於 2026-09-11 由 0.90 調為 0.85，無變更核准紀錄；組織已自行識別並開立 CAR-2026-019，矯正措施尚未完成，有效性未驗證。", fix: "完成 v3.4 重新評測與原因分析，清查其他 pipeline 之門檻設定，並驗證設定檔核准機制之有效性。" }
          },
          missed: {
            grade: "MIN",
            evidence: "MLOps 工程師螢幕旁便利貼「門檻先調到 0.85 才會過」；eval_gate.yaml 2026-09-11 提交紀錄將合約門檻由 0.90 改為 0.85；《驗證與確認計畫 v1.4》載明 0.90；pipeline #1482 合約正確率 0.87 判定通過；查無變更單或核准紀錄",
            why: "準則有定義，卻被個別人員下調且無核准，v3.4 以低於準則的結果通過。目前僅見單一版本、單一文件類型，判次要缺失；若清查發現多次發生就會升級。",
            finding: { req: "A.6.2.4", statement: "pipeline #1482（v3.4）之合約擷取正確率門檻於 2026-09-11 由《驗證與確認計畫 v1.4》所訂之 0.90 調為 0.85，評測結果 0.87 判定通過；查無變更核准紀錄。", fix: "將門檻設定納入變更控制（須核准始可合併）；以原準則重新評測 v3.4 並評估影響；清查其他 pipeline 是否有相同情形。" }
          }
        },
        testdir: {
          note: "你主動指出：dev 環境 test-data 裡有「客戶真實發票.pdf」。你當場請張家豪隔離該檔、開立矯正單，並清查其他環境。",
          found: {
            grade: "OBS",
            evidence: "dev 環境 test-data/ 內「客戶真實發票.pdf」（客戶代號 C-0127，2026-08-19 因支援工單 #5521 複製作為除錯樣本），無《資料取得申請單》；受稽方當場隔離該檔並開立 CAR-2026-021，其他環境清查中",
            why: "客戶真實文件未經申請進入開發環境是問題；但由受稽方自行指出並立即處置，目前僅見 1 份。清查完成前仍有風險，列觀察項目追蹤。",
            finding: { req: "A.7.3", statement: "開發環境 test-data/ 存有客戶 C-0127 之真實發票 1 份（2026-08-19 複製作為除錯樣本），無資料取得申請紀錄；受稽方已當場隔離並開立 CAR-2026-021，其他環境之清查尚未完成。", fix: "完成各環境清查與原因分析；建立除錯用樣本之去識別化或合成替代作法，並於開發環境設置客戶資料偵測。" }
          },
          missed: {
            grade: "MIN",
            evidence: "dev 環境 test-data/ 內「客戶真實發票.pdf」（客戶代號 C-0127，2026-08-19 因支援工單 #5521 複製）；無《資料取得申請單》及客戶同意紀錄；《AI 資料管理程序 v1.3》第 4.2 節規定客戶資料預設不得用於開發；同資料夾其餘 2 份為合成文件",
            why: "這份資料怎麼來、憑什麼能用，都沒有被決定與文件化就進了開發環境。抽查僅見 1 份、屬個別事件，判次要缺失。",
            finding: { req: "A.7.3", statement: "開發環境 test-data/ 存有客戶 C-0127 之真實發票 1 份（2026-08-19 複製，作為工單 #5521 除錯樣本），無資料取得申請及客戶同意紀錄，與《AI 資料管理程序 v1.3》「客戶資料預設不得用於開發」之規定不符。", fix: "隔離並依規定處置該檔案，清查各開發與測試環境；除錯樣本改用合成或去識別化資料，確需使用客戶文件時須經資料取得申請與客戶同意。" }
          }
        },
        datasheet: {
          note: "你主動指出：桌上的資料卡停在訓練集 v3.3，但線上模型用的是 v3.4。你說明 pipeline 有自動記錄雜湊與來源，資料卡正在補登。",
          found: {
            grade: "OBS",
            evidence: "資料卡最新版為訓練集 v3.3（2026-05-12）；模型 v3.4 使用訓練集 v3.4（2026-08-28，新增日文合約 1,200 份）；pipeline #1482 自動紀錄含資料集雜湊值與上游來源；v3.4 資料卡補登中",
            why: "機器自動留下的來歷紀錄還在，追得回去；但程序規定要更新的資料卡落後一版。受稽方已自行識別，不補上會變成不符合，判觀察項目。",
            finding: { req: "A.7.5", statement: "訓練集 v3.4 之雜湊值與上游來源已由流水線自動記錄，惟依《AI 資料管理程序 v1.3》應同步更新之資料卡仍停留於 v3.3（2026-05-12），新增日文合約 1,200 份之來歷尚未登載。", fix: "補登訓練集 v3.4 資料卡；將「資料卡已更新」設為資料關卡之必要檢核項。" }
          },
          missed: {
            grade: "MIN",
            evidence: "研發桌面及文件管理系統之資料卡最新版均為訓練集 v3.3（2026-05-12）；模型登錄顯示 v3.4 以訓練集 v3.4（2026-08-28）訓練；受稽方未能當場提出新增日文合約 1,200 份之來源與轉換紀錄",
            why: "組織有定義來歷流程，但最新資料集沒有照流程記錄，受稽方也追不回去。屬單一資料集版本的未符合，判次要缺失。",
            finding: { req: "A.7.5", statement: "組織未依其資料來歷流程記錄訓練集 v3.4 新增資料（日文合約 1,200 份）之來歷；資料卡停留於 v3.3（2026-05-12），受稽方未能當場提出該批資料之來源與轉換紀錄。", fix: "補齊訓練集 v3.4 之來歷紀錄與資料卡；將資料卡更新納入資料關卡檢核，未完成不得進入訓練。" }
          }
        }
      },
      after: {
        all: [
          { s: "A", t: "三個地方你都比我先講，而且有矯正單、有處置。自己抓到問題，比被我抓到好太多了。" },
          { s: "R", t: "耶！眼睛比稽核員還利！不過…那張便利貼還是先撕下來歸檔當證據吧。" }
        ],
        some: [
          { s: "A", t: "有些你先講了，很好。不過還有你沒提到的，被我看到了——桌面上的東西比文件誠實。" },
          { s: "K", t: "{me}，自己先講出來的叫自我識別，被查到的就是缺失，等級差很多。" }
        ],
        none: [
          { s: "A", t: "便利貼上的門檻、測試資料夾裡的客戶發票、落後一版的資料卡…都是我自己看到的，你一個都沒提。" },
          { s: "A", t: "同一個流程累積這麼多項，我得考慮這是不是系統性的問題。" },
          { s: "R", t: "嗚嗚…三連發…桌面真的會說話啦！" }
        ]
      }
    },
    {
      type: "choice", title: "部署計畫與變更控制", req: ["A.6.2.5", "8.1"], hot: "deploy",
      ask: [
        { s: "A", t: "最後一關。v3.4 是怎麼上線的？部署計畫，還有部署前確認要求都滿足的紀錄，拿來看看。", hot: "deploy" },
        { s: "R", t: "金絲雀那一關！小鳥先飛，沒事大家才跟上～" }
      ],
      prompt: "你要怎麼說明 v3.4 的部署？",
      hint: "A.6.2.5 要兩樣：文件化的部署計畫，以及「部署前要求已滿足」的確認。另外別忘了，流水線裡還有一個不是你們家的東西。",
      options: [
        {
          text: "出示《部署計畫 DP-2026-17》和部署檢核表：金絲雀 5%→25%→100%、每階段觀察指標、30 分鐘回滾方案，陳育成 9 月 15 日簽核。「細節我請 MLOps 工程師張家豪補充。」",
          follow: {
            ask: [
              { s: "A", t: "部署計畫跟檢核表我看到了，沒問題。家豪，我追問一件事：流水線裡還呼叫雲語 AI 的 LLM API。" },
              { s: "A", t: "那是外部提供的服務。對方模型更版的時候，你們怎麼控制？上一次更版的紀錄呢？" },
              { s: "R", t: "（家豪的額頭開始冒汗了…）" }
            ],
            prompt: "張家豪會怎麼回答？（由你替他選）",
            options: [
              {
                text: "「我們鎖定 API 版本。雲語更版列為重大變更，要開變更單，先在測試環境跑 300 題回歸題庫，通過才切換。6 月那次是 CHG-2026-027，報告在這。」",
                grade: "C",
                evidence: "《部署計畫 DP-2026-17》及部署檢核表（2026-09-15 陳育成簽核）；張家豪訪談；API 版本鎖定設定；變更單 CHG-2026-027（2026-06）及回歸測試報告（300 題，通過）；雲語 AI 合約含更版 30 天前通知條款",
                why: "部署計畫已文件化、部署前要求有確認紀錄；外部 LLM 的更版也納入變更控制並有回歸測試，符合 A.6.2.5 與 8.1。",
                say: [
                  { s: "A", t: "版本鎖定、更版當重大變更、先回歸再切換。你管不了雲語的模型，但你管得住自己怎麼用它。很好。" },
                  { s: "R", t: "家豪過關！汗可以擦一擦了～" }
                ]
              },
              {
                text: "「版本有鎖定，6 月那次也有開變更單、跑回歸。只是回歸題庫還沒加日文合約，而且『外部模型更版』沒寫進重大變更的判定準則。」",
                grade: "OBS",
                evidence: "變更單 CHG-2026-027（2026-06）及回歸測試報告（300 題，無日文合約樣本）；《模型變更管理程序 v1.2》重大變更準則未列「外部模型更版」；API 版本已鎖定",
                why: "上次更版實際上有受控，目前符合；但準則沒寫、題庫沒跟上新文件類型，下次更版可能就漏接。判觀察項目。",
                finding: { req: "8.1", statement: "外部 LLM API 已鎖定版本，2026-06 更版已執行變更控制與回歸測試；惟《模型變更管理程序 v1.2》之重大變更準則未列入外部模型更版，回歸題庫亦未涵蓋 v3.4 新增之日文合約。", fix: "將外部模型更版列入重大變更準則，並於新增文件類型／語言時同步擴充回歸題庫。" },
                say: [
                  { s: "A", t: "上次有做，我認可。但這是靠你記得，不是靠程序規定；題庫也沒有日文。我記一項觀察。" },
                  { s: "R", t: "家豪說他記性很好…可是程序書的記性更好啦。" }
                ]
              },
              {
                text: "「呃…我們呼叫的是 latest 端點。6 月雲語升級那次沒有跑回歸測試，是客戶回報摘要格式變了，我們才知道。」",
                grade: "MIN",
                evidence: "DocuMind 呼叫雲語 AI LLM API 之 latest 端點，未鎖定版本；2026-06 雲語 AI 模型升級無變更單及回歸測試紀錄；客訴單 CS-2026-0612 記載客戶回報摘要格式改變；事後已修正輸出解析",
                why: "外部提供的服務沒有受控，非預期變更靠客戶通報才發現。影響已修正、目前僅見一次，判次要缺失。",
                finding: { req: "8.1", statement: "組織使用之外部 LLM API 未鎖定版本，2026-06 供應商模型升級時未執行回歸測試，亦無變更審查紀錄，係經客戶回報摘要格式改變後始知悉。", fix: "鎖定 API 版本並建立外部模型更版之變更控制（回歸題庫、核准、客戶通知），與供應商約定更版通知。" },
                say: [
                  { s: "A", t: "部署自己的模型很嚴謹，別人的模型換了卻不知道。外部提供的服務也要受控，這是次要缺失。" },
                  { s: "R", t: "latest 聽起來很潮，稽核聽起來很抖…" }
                ]
              }
            ]
          }
        },
        {
          text: "「部署計畫和檢核表都有，金絲雀也照做了。不過回滾方案只寫在計畫裡，從來沒有實際演練過。」",
          grade: "OFI",
          evidence: "《部署計畫 DP-2026-17》及部署檢核表（2026-09-15 簽核）完整；金絲雀發布紀錄 3 階段；查無回滾演練紀錄",
          why: "部署計畫已文件化、部署前要求已確認，符合 A.6.2.5；回滾沒演練過不違反要求，但真出事時可能不靈，屬建議項目。",
          finding: { req: "A.6.2.5", statement: "v3.4 之部署計畫已文件化並完成部署前確認，惟計畫所列之回滾方案未曾演練，其可行性與所需時間未經驗證。", fix: "定期於測試或金絲雀環境演練回滾，並記錄實際所需時間。" },
          say: [
            { s: "A", t: "計畫跟檢核表都符合。建議回滾至少演練一次——「30 分鐘內切回」是量過的，還是許願的？" },
            { s: "R", t: "許願的…啊不是，是估計的啦！" }
          ]
        },
        {
          text: "「正常發布都有檢核表。只有 8 月那次 v3.3 的緊急修補比較趕，檢核表上『風險與衝擊評鑑已更新』那一欄空著就上線了。」",
          grade: "MIN",
          evidence: "抽查近 3 次發布之部署檢核表：v3.2、v3.4 完整；v3.3 緊急修補（2026-08-21）之「風險與衝擊評鑑已更新」欄空白，無例外核准紀錄，已於當日全量上線",
          why: "部署計畫與檢核機制存在且多數有執行；3 次抽樣中 1 次未確認部署前要求就上線，屬個別未符合，判次要缺失。",
          finding: { req: "A.6.2.5", statement: "抽查 3 次發布，其中 v3.3 緊急修補（2026-08-21）之部署檢核表「風險與衝擊評鑑已更新」欄空白即行上線，無例外核准紀錄，未能確保部署前已滿足要求。", fix: "明定緊急發布之最低檢核項與例外核准程序；於流水線設定檢核表未完成不得部署。" },
          say: [
            { s: "A", t: "緊急不是跳關的理由，至少要有例外核准。三次抽到一次空白，我開次要缺失。" },
            { s: "R", t: "空白的格子，在稽核員眼裡會發光…" }
          ]
        },
        {
          text: "「雙週發布不能停啦。評測沒過的版本，只要研發主管口頭說 OK 就上，沒有部署計畫也沒有檢核表，出事再退版就好。」",
          grade: "MAJ",
          evidence: "受稽方陳述發布由研發主管口頭同意即可上線；查無 v3.2～v3.4 之部署計畫、部署檢核表及核准紀錄；pipeline #1479 評測未通過之版本曾於 2026-08 部署至正式環境",
          why: "不是漏了一次，而是部署計畫與部署前確認整個不存在，評測沒過的模型可以直接到客戶手上。屬要求完全未實施，判重大缺失。",
          finding: { req: "A.6.2.5", statement: "組織未文件化部署計畫，亦無部署前要求已滿足之確認紀錄；近 3 次發布均以口頭同意上線，其中評測未通過之版本（pipeline #1479）曾部署至正式環境。", fix: "建立部署計畫與發布準則檢核機制，未達準則者須經正式例外核准；追溯評估已上線版本對客戶之影響。" },
          say: [
            { s: "A", t: "評測沒過也能上線，那前面的閘門都是裝飾品。沒有計畫、沒有確認、沒有紀錄，這是重大缺失。" },
            { s: "R", t: "金絲雀都還沒飛，整群鳥就衝出去了啦…" }
          ]
        }
      ]
    }
  ],
  outro: [
    { s: "A", t: "研發部看到這裡。流程圖畫得漂亮是一回事，我看的是每一關留下來的紀錄——還有桌上那些小紙條。" },
    { s: "U", t: "了解，今天提到的事項我們會逐項追蹤到結案。" },
    { s: "K", t: "{me}辛苦了。回去記得：準則、設定檔、資料卡三樣要同步，變更都要留下核准紀錄。" },
    { s: "R", t: "下一站是機房！出發前我先去處理便利貼…不對，是把門檻的變更控制做好啦！" }
  ],
  tips: [
    "負責任開發目標要拆成關卡裡的檢核項（各文件類型正確率、分組差距），而且第一線的人要說得出來在哪一關檢查。",
    "驗證與確認的準則要事先定義並核准；門檻設定檔也要納入變更控制，工程師私下調低門檻是最經典的缺失。",
    "客戶把文件上傳來「處理」，不等於同意拿去「訓練」或「除錯」。資料進開發環境前要有取得申請與權利確認。",
    "資料卡是資料的產銷履歷：來源授權、品質、已知偏差、來歷、準備方法；資料集改版時資料卡要跟著更新。",
    "8.1 的控制包含別人家的東西：外部 LLM API 要鎖定版本，對方更版視為變更，先回歸測試再切換。"
  ]
});
