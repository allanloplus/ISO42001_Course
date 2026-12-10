/* 稽核模擬遊戲的角色設定與配音對照（引擎與 tools/build_game_audio.py 共用）
 * 三位稽核員的判定標準完全相同，差別在個性台詞與難度（提示次數、可點錯次數、巡視時間）。 */
(function (root) {
  const AUDITORS = {
    good: {
      name: "好先生", tag: "親切型｜新手推薦", img: "img/aud_good.webp", face: "img/aud_good_face.webp",
      desc: "笑咪咪、愛喝咖啡，會多給你一點時間。但該開的缺失，他還是會（很抱歉地）開。", hints: 4, tries: 4, time: 1.3,
      quips: {
        C: ["太好了太好了！這一題完全沒問題，我們喝口咖啡再繼續～", "很棒很棒，證據都在，我記下來囉。"],
        OFI: ["只是一點小建議，別緊張，你們已經做得很好了。"],
        OBS: ["這個嘛…我先記成觀察，回去補一下就沒事了，好嗎？"],
        MIN: ["唉呀，我也很想放水，可是這個真的得開次要缺失，抱歉啦。"],
        MAJ: ["這個…連我都救不了，只能開重大缺失了。加油，你們可以的！"]
      }
    },
    fair: {
      name: "公正阿直", tag: "標準型｜實戰模擬", img: "img/aud_fair.webp", face: "img/aud_fair_face.webp",
      desc: "一手天平、一手尺，不苟言笑。一切依條文與客觀證據，不多不少。", hints: 3, tries: 3, time: 1,
      quips: {
        C: ["證據充分，符合要求。下一項。", "查核結果：符合。"],
        OFI: ["符合要求。建議事項供參考，不列入缺失。"],
        OBS: ["依客觀證據，判定為觀察項目，下次稽核追蹤。"],
        MIN: ["依條文與客觀證據，判定為次要缺失。"],
        MAJ: ["此項屬系統性未符合，依準則判定為重大缺失。"]
      }
    },
    devil: {
      name: "大魔王", tag: "魔鬼型｜高手挑戰", img: "img/aud_devil.webp", face: "img/aud_devil_face.webp",
      desc: "紅筆不離手，專挑你沒準備的地方問。提示少、時間短、點錯兩次就翻臉。", hints: 1, tries: 2, time: 0.7,
      quips: {
        C: ["哼，居然挑不出毛病…算你過關。", "嘖，這題準備得不錯嘛。"],
        OFI: ["勉強及格。本魔王給的建議，最好當成命令來聽。"],
        OBS: ["我盯上這裡了。下次再讓我看到，可就不是觀察這麼簡單。"],
        MIN: ["呵呵呵，抓到了！次要缺失一張，請簽收。"],
        MAJ: ["哇哈哈哈！重大缺失！本魔王最喜歡這種時刻了！"]
      }
    }
  };
  const PLAYERS = {
    m: { name: "阿發", img: "img/me_m.webp", face: "img/me_m_face.webp" },
    f: { name: "阿花", img: "img/me_f.webp", face: "img/me_f_face.webp" }
  };
  // 配音：voice 為 Microsoft Edge 線上語音名稱。K＝Allan 顧問（與課程影音相同）、R＝阿拉蕾（與課程影音相同）
  const VOICES = {
    K: { voice: "zh-TW-YunJheNeural", rate: "+0%", pitch: "+0Hz" },
    R: { voice: "zh-TW-HsiaoYuNeural", rate: "+6%", pitch: "+18Hz" },
    good: { voice: "zh-CN-YunxiNeural", rate: "+4%", pitch: "+6Hz" },      // 好先生：年輕開朗
    fair: { voice: "zh-CN-YunyangNeural", rate: "-3%", pitch: "-4Hz" },    // 公正阿直：沉穩的播報腔
    devil: { voice: "zh-CN-YunjianNeural", rate: "-6%", pitch: "-22Hz" }   // 大魔王：低沉有壓迫感
  };
  // 語音檔名＝文字的雜湊（FNV-1a），引擎與建置工具用同一套算法，不需要對照表
  function voiceFile(key, text) {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return `audio/${key}/${(h >>> 0).toString(16).padStart(8, "0")}${text.length.toString(36)}.mp3`;
  }
  // 把 {aud}、{me} 換成名字（中文名字前後不留空白）
  const fill = (t, audName, meName) => String(t).replace(/ ?\{aud\} ?/g, audName).replace(/ ?\{me\} ?/g, meName);
  root.CAST = { AUDITORS, PLAYERS, VOICES, voiceFile, fill };
})(typeof window !== "undefined" ? window : globalThis);
