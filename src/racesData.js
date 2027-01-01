window.jumpToRaceAnchor = function(anchorId) {
    const target = document.getElementById(anchorId);
    if (!target) return;

    target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
};

export const racesData = [
    // ================= 1. 人類 =================
    {
      id: "human",
      title: "人類 (人間)",
      source: "基礎規則書I",
      impurity: 0,
      intro: [
        "拉克希雅（ラクシア）世界中數量最多、冒險者人數也最龐大的人族。外表與現實世界的人類無異，對任何技能都有適應性，並擁有開拓命運的力量。",
        "15歲視為成年，壽命約100年。初期習得語言為「地方語」與「交易共通語」的會話與讀文，無選擇不可的技能。"
      ],
      traits: [
        {
          name: "［劍之加護／變轉命運］",
          desc: "遊戲內時間1天1次，在行為判定、傷害計算、戰利品決定任一擲骰時，將擲出的 2D 同時上下反轉（不能只反轉單顆）。點數依「1⇔6」、「2⇔5」、「3⇔4」轉換（例如擲出 1・4 合計 5，反轉後變為 6・3 合計 9，也可刻意反轉為較低點數）。若行為判定擲出「1・1」自動失敗，使用此效果可變為「6・6」自動成功（反之亦然）。",
          upgrade: "【冒險者等級 6 級以上】使用［劍之加護／變轉命運］時，結果可再 +1。\n【冒險者等級 11 級以上】使用［劍之加護／變轉命運］時，結果可再 +2。\n※ 判定中的自動成功依然僅限原本擲出 6 ゾロ（反轉前為 1 ゾロ）的情況；將 6 ゾロ反轉為 1 ゾロ時仍視為自動失敗。使用威力表時，最大值上限為 12。"
        }
      ],
      originTables: [
        {
          tableId: "rulebook_1",
          tableName: "人類出生表（1）（規則書I）",
          source: "基礎規則書I",
          rows: [
            { dice: "2~4", name: "魔動機師", initialSkills: "魔動機師1", baseStats: { technique: 8, body: 4, mind: 9 }, initialExp: 2000 },
            { dice: "5", name: "魔術師", initialSkills: "真語魔法師1", baseStats: { technique: 6, body: 5, mind: 10 }, initialExp: 2000 },
            { dice: "6", name: "輕戰士", initialSkills: "斥候1 & 輕戰士1", baseStats: { technique: 10, body: 7, mind: 4 }, initialExp: 2000 },
            { dice: "7", name: "一般人", initialSkills: "無", baseStats: { technique: 7, body: 7, mind: 7 }, initialExp: 3000 },
            { dice: "8", name: "傭兵", initialSkills: "戰士1 or 拳鬥士1", baseStats: { technique: 7, body: 10, mind: 4 }, initialExp: 2000 },
            { dice: "9~10", name: "神官", initialSkills: "神官1", baseStats: { technique: 4, body: 8, mind: 9 }, initialExp: 2000 },
            { dice: "11~12", name: "操靈術師", initialSkills: "操靈魔法師1", baseStats: { technique: 7, body: 4, mind: 10 }, initialExp: 2000 },
            { dice: "※", name: "冒險者（※需經 GM 許可方可使用）", initialSkills: "無", baseStats: { technique: "2d", body: "2d", mind: "2d" }, initialExp: 3000 }
          ]
        },
        {
          tableId: "rulebook_2",
          tableName: "人類出生表（2）（規則書II）",
          source: "基礎規則書II",
          rows: [
            { dice: "2~4", name: "射手", initialSkills: "射手1", baseStats: { technique: 9, body: 5, mind: 7 }, initialExp: 2500 },
            { dice: "5", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 9, body: 6, mind: 6 }, initialExp: 2500 },
            { dice: "6", name: "拳鬥士", initialSkills: "拳鬥士1", baseStats: { technique: 8, body: 8, mind: 5 }, initialExp: 2000 },
            { dice: "7", name: "戰士", initialSkills: "戰士1", baseStats: { technique: 7, body: 9, mind: 5 }, initialExp: 2000 },
            { dice: "8", name: "練體士", initialSkills: "練體士1", baseStats: { technique: 6, body: 8, mind: 7 }, initialExp: 2500 },
            { dice: "9", name: "歌人", initialSkills: "吟遊詩人1", baseStats: { technique: 5, body: 7, mind: 9 }, initialExp: 2500 },
            { dice: "10~12", name: "妖精使", initialSkills: "妖精魔法師1", baseStats: { technique: 5, body: 6, mind: 10 }, initialExp: 2000 }
          ]
        },
        {
          tableId: "supplement_ma",
          tableName: "追加出生表（MA 擴充書）",
          source: "メイガスアーツ (MA)",
          rows: [
            { dice: "-", name: "魔神使", initialSkills: "魔神使1 (デーモンルーラー)", baseStats: { technique: 6, body: 6, mind: 9 }, initialExp: 2000 },
            { dice: "-", name: "森羅導師", initialSkills: "森羅導師1 (ドルイド)", baseStats: { technique: 5, body: 6, mind: 10 }, initialExp: 2000 },
            { dice: "-", name: "騎手", initialSkills: "騎手1 (ライダー)", baseStats: { technique: 8, body: 8, mind: 5 }, initialExp: 2500 },
            { dice: "-", name: "鍊金術師", initialSkills: "鍊金術師1 (アルケミスト)", baseStats: { technique: 7, body: 6, mind: 8 }, initialExp: 2500 }
          ]
        }
      ],
      baseStatsFormula: {
        technique: "依出生表決定（冒險者為 2d）",
        body: "依出生表決定（冒險者為 2d）",
        mind: "依出生表決定（冒險者為 2d）",
        A: "2d",
        B: "2d",
        C: "2d",
        D: "2d",
        E: "2d",
        F: "2d",
        note: "決定「技・體・心」後，A～F 皆以 2d 擲骰決定。"
      }
    },
  
    // ================= 2. 精靈 =================
    {
      id: "elf",
      title: "精靈 (エルフ)",
      source: "基礎規則書I",
      impurity: 0,
      intro: [
        "比人類高挑、擁有美麗優雅外貌的種族，擅長魔法，喜歡居住在湖泊或河川等淡水的水邊與湖畔。熱愛自然並享受悠長人生，但因好奇心旺盛，踏上旅途的精靈也不在少數。",
        "雖然體格較人類纖細、肉體強度較弱，但頭腦聰明非常適合擔任魔法使；同時具備高靈巧與敏捷，幾乎擁有萬能的適性，唯一不擅長的大概只有正面肉搏戰，輕戰士或射手則完全能勝任。",
        "15歲視為成年，最大壽命約500年（多在成年後成為冒險者，約300歲左右開始緩慢衰老）。初期習得語言為「精靈語」與「交易共通語」的會話與讀文，無選擇不可的技能。"
      ],
      traits: [
        {
          name: "［暗視］",
          desc: "在黑暗中也能像白天一樣視物。"
        },
        {
          name: "［劍之加護／溫柔之水］",
          desc: "在水中也能像在陸地上一樣毫無限制地行動。身處水中時，可不換氣持續活動 1 小時（在水中以外的環境則與其他種族相同）；在水中待滿 1 小時後，需要進行 1 分鐘的換氣。精靈在水中也能正常發聲。此外，對「毒屬性」、「疾病屬性」效果的生命抵抗力判定、精神抵抗力判定獲得 +2 加值修正。",
          upgrade: "【冒險者等級 6 級以上】自身單手觸碰的1名同伴，也能獲得在水中自在活動的能力，以及對毒屬性、疾病屬性的抵抗力判定 +2 效果。\n【冒險者等級 11 級以上】全身浸入水中休息1小時，即可獲得與睡眠6小時同等的 HP、MP 回復，並解除睡眠不足的不利影響。此效果獨立於一般睡眠回復，可分開進行。"
        }
      ],
      originTables: [
        {
          tableId: "rulebook_1",
          tableName: "精靈出生表（1）（規則書I）",
          source: "基礎規則書I",
          rows: [
            { dice: "2~3", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 12, body: 5, mind: 9 }, initialExp: 2500 },
            { dice: "4", name: "藥師", initialSkills: "學者1 & 遊俠1", baseStats: { technique: 10, body: 5, mind: 11 }, initialExp: 2000 },
            { dice: "5~6", name: "神官", initialSkills: "神官1", baseStats: { technique: 9, body: 5, mind: 12 }, initialExp: 2000 },
            { dice: "7", name: "操靈術師", initialSkills: "操靈魔法師1", baseStats: { technique: 9, body: 4, mind: 13 }, initialExp: 2000 },
            { dice: "8~9", name: "魔術師", initialSkills: "真語魔法師1", baseStats: { technique: 10, body: 3, mind: 13 }, initialExp: 2000 },
            { dice: "10~12", name: "射手", initialSkills: "射手1", baseStats: { technique: 13, body: 5, mind: 8 }, initialExp: 2500 }
          ]
        },
        {
          tableId: "rulebook_2",
          tableName: "精靈出生表（2）（規則書II）",
          source: "基礎規則書II",
          rows: [
            { dice: "2~4", name: "練體士", initialSkills: "練體士1", baseStats: { technique: 11, body: 5, mind: 10 }, initialExp: 2500 },
            { dice: "5~6", name: "密偵", initialSkills: "斥候1", baseStats: { technique: 12, body: 4, mind: 10 }, initialExp: 2500 },
            { dice: "7", name: "妖精使", initialSkills: "妖精魔法師1", baseStats: { technique: 10, body: 2, mind: 14 }, initialExp: 2000 },
            { dice: "8~9", name: "拳鬥士", initialSkills: "拳鬥士1", baseStats: { technique: 11, body: 4, mind: 11 }, initialExp: 2000 },
            { dice: "10~12", name: "吟遊詩人", initialSkills: "吟遊詩人1", baseStats: { technique: 9, body: 3, mind: 14 }, initialExp: 2500 }
          ]
        },
        {
          tableId: "supplement_ma",
          tableName: "追加出生表（MA 擴充書）",
          source: "メイガスアーツ (MA)",
          rows: [
            { dice: "-", name: "魔神使", initialSkills: "魔神使1 (デーモンルーラー)", baseStats: { technique: 10, body: 4, mind: 12 }, initialExp: 2000 },
            { dice: "-", name: "森羅導師", initialSkills: "森羅導師1 (ドルイド)", baseStats: { technique: 8, body: 5, mind: 13 }, initialExp: 2000 },
            { dice: "-", name: "騎手", initialSkills: "騎手1 (ライダー)", baseStats: { technique: 12, body: 6, mind: 8 }, initialExp: 2500 }
          ]
        }
      ],
      baseStatsFormula: {
        technique: "依出生表決定",
        body: "依出生表決定",
        mind: "依出生表決定",
        A: "2d",
        B: "2d",
        C: "1d",
        D: "2d",
        E: "2d",
        F: "2d",
        note: "決定「技・體・心」後，C 為 1d，其餘 A、B、D、E、F 皆為 2d。"
      }
    },
  
    // ================= 3. 矮人 =================
    {
      id: "dwarf",
      title: "矮人 (ドワーフ)",
      source: "基礎規則書I",
      impurity: 0,
      intro: [
        "身高雖比人類矮小，但擁有強健體魄與強韌肌肉的種族。多數男性蓄著濃密鬍鬚且體格壯碩；女性則沒有鬍鬚，即使成年也維持著宛如人類少女般的外貌，終生幾乎不會衰老。無論男女，包含頭髮在內的體毛多呈金屬色澤或鮮豔原色，甚至不乏粉紅、綠色等奇特髮色。",
        "性格大多頑固一根筋，同時非常重情義、為同伴著想。擁有不斷鍛鍊自己變得更強的種族天性，能成為優秀戰士，也以打造精良武具與工藝品聞名。多數居住在山區礦山城鎮，但也有許多人為了尋求與蠻族戰鬥的舞台而積極與人類交流，成為傭兵或冒險者。",
        "15歲視為成年，最大壽命約200年（多在成年後成為冒險者，直至死亡都不斷鍛鍊自我）。初期習得語言為「矮人語」與「交易共通語」的會話與讀文，無選擇不可的技能。"
      ],
      traits: [
        {
          name: "［暗視］",
          desc: "在黑暗中也能像白天一樣視物。"
        },
        {
          name: "［劍之加護／炎身］",
          desc: "完全不會受到炎屬性的物理傷害與魔法傷害。除非本人希望，否則也不會受到炎屬性的負面效果影響，身上的穿戴物亦不會著火。",
          upgrade: "【冒險者等級 6 級以上】自身單手觸碰的1名同伴，也完全不會受到炎屬性的物理傷害、魔法傷害及任何不樂見的負面效果。\n【冒險者等級 11 級以上】自身受到純能量屬性傷害時，自動將算出傷害減半。純能量屬性中「抵抗：減半」的效果，視為「抵抗：消滅」處理。"
        }
      ],
      originTables: [
        {
          tableId: "rulebook_1",
          tableName: "矮人出生表（1）（規則書I）",
          source: "基礎規則書I",
          rows: [
            { dice: "2~4", name: "射手", initialSkills: "射手1", baseStats: { technique: 6, body: 8, mind: 6 }, initialExp: 2500 },
            { dice: "5~6", name: "戰士", initialSkills: "戰士1", baseStats: { technique: 4, body: 11, mind: 5 }, initialExp: 2000 },
            { dice: "7", name: "拳鬥士", initialSkills: "拳鬥士1", baseStats: { technique: 5, body: 10, mind: 5 }, initialExp: 2000 },
            { dice: "8~9", name: "神官", initialSkills: "神官1", baseStats: { technique: 4, body: 7, mind: 9 }, initialExp: 2000 },
            { dice: "10~12", name: "魔動機師", initialSkills: "魔動機師1", baseStats: { technique: 6, body: 7, mind: 7 }, initialExp: 2000 }
          ]
        },
        {
          tableId: "rulebook_2",
          tableName: "矮人出生表（2）（規則書II）",
          source: "基礎規則書II",
          rows: [
            { dice: "2~4", name: "學者", initialSkills: "學者1", baseStats: { technique: 3, body: 8, mind: 9 }, initialExp: 2500 },
            { dice: "5~6", name: "野伏", initialSkills: "遊俠1", baseStats: { technique: 6, body: 9, mind: 5 }, initialExp: 2500 },
            { dice: "7", name: "練體士", initialSkills: "練體士1", baseStats: { technique: 5, body: 9, mind: 6 }, initialExp: 2500 },
            { dice: "8~9", name: "吟遊詩人", initialSkills: "吟遊詩人1", baseStats: { technique: 4, body: 8, mind: 8 }, initialExp: 2500 },
            { dice: "10~12", name: "妖精使", initialSkills: "妖精魔法師1", baseStats: { technique: 5, body: 6, mind: 9 }, initialExp: 2000 }
          ]
        },
        {
          tableId: "supplement_ma",
          tableName: "追加出生表（MA 擴充書）",
          source: "メイガスアーツ (MA)",
          rows: [
            { dice: "-", name: "森羅導師", initialSkills: "森羅導師1 (ドルイド)", baseStats: { technique: 4, body: 7, mind: 9 }, initialExp: 2000 },
            { dice: "-", name: "騎手", initialSkills: "騎手1 (ライダー)", baseStats: { technique: 4, body: 10, mind: 6 }, initialExp: 2500 },
            { dice: "-", name: "鍊金術師", initialSkills: "鍊金術師1 (アルケミスト)", baseStats: { technique: 5, body: 9, mind: 6 }, initialExp: 2500 }
          ]
        }
      ],
      baseStatsFormula: {
        technique: "依出生表決定",
        body: "依出生表決定",
        mind: "依出生表決定",
        A: "2d+6",
        B: "1d",
        C: "2d",
        D: "2d",
        E: "1d",
        F: "2d+6",
        note: "決定「技・體・心」後，A 與 F 為 2d+6，B 與 E 為 1d，C 與 D 為 2d。"
      }
    },
  
    // ================= 4. 塔彼特 =================
    {
      id: "tabbit",
      title: "塔彼特 (タビット)",
      source: "基礎規則書I",
      impurity: 0,
      intro: [
        "身高約 1 公尺、外型如同直立兔子般的種族。體毛顏色多樣，手腳長有肉球，但使用工具與穿鞋的方式與人類相同。熱愛收集知識，將探求真理視為人生意義。",
        "在魔法上展現卓越才能，具備駕馭幾乎所有魔法的素養，唯獨神聖魔法無論如何都無法習得。許多塔彼特認為「這是因為自己是在太古諸神之戰中落敗、被施加詛咒的神明後裔」（真相不明）。相對地，因手腳短小而動作遲鈍笨拙，屬於徹底的腦力勞動型種族。",
        "10歲視為成年，壽命約50年（多在成年前約5歲左右便成為冒險者，並持續冒險直到生命盡頭）。初期習得語言為「神紀文明語」的讀文，以及「交易共通語」的會話與讀文；選擇不可的技能為「神官（プリースト）」。"
      ],
      traits: [
        {
          name: "［第六感］",
          desc: "擅長察覺危險的能力。進行危險感知判定時，可以「冒險者等級 + 智力加值」作為基準值進行。",
          upgrade: "【冒險者等級 6 級以上】陷阱迴避判定也能以「冒險者等級 + 智力加值」作為基準值進行。\n【冒險者等級 11 級以上】危險感知判定、陷阱迴避判定兩者皆獲得 +4 加值修正。"
        }
      ],
      originTables: [
        {
          tableId: "rulebook_1",
          tableName: "塔彼特出生表（1）（規則書I）",
          source: "基礎規則書I",
          rows: [
            { dice: "2~5", name: "操靈術師", initialSkills: "操靈魔法師1", baseStats: { technique: 6, body: 6, mind: 10 }, initialExp: 2000 },
            { dice: "6~7", name: "魔術師", initialSkills: "真語魔法師1", baseStats: { technique: 5, body: 7, mind: 10 }, initialExp: 2000 },
            { dice: "8~9", name: "學者", initialSkills: "學者1", baseStats: { technique: 5, body: 8, mind: 9 }, initialExp: 2500 },
            { dice: "10~12", name: "魔動機師", initialSkills: "魔動機師1", baseStats: { technique: 8, body: 5, mind: 9 }, initialExp: 2000 }
          ]
        },
        {
          tableId: "rulebook_2",
          tableName: "塔彼特出生表（2）（規則書II）",
          source: "基礎規則書II",
          rows: [
            { dice: "2~5", name: "魔導師", initialSkills: "真語魔法師1 & 操靈魔法師1", baseStats: { technique: 5, body: 6, mind: 11 }, initialExp: 1000 },
            { dice: "6~7", name: "妖精使", initialSkills: "妖精魔法師1", baseStats: { technique: 7, body: 5, mind: 10 }, initialExp: 2000 },
            { dice: "8~9", name: "吟遊詩人", initialSkills: "吟遊詩人1", baseStats: { technique: 6, body: 7, mind: 9 }, initialExp: 2500 },
            { dice: "10~12", name: "藥師", initialSkills: "遊俠1", baseStats: { technique: 7, body: 6, mind: 9 }, initialExp: 2500 }
          ]
        },
        {
          tableId: "supplement_ma",
          tableName: "追加出生表（MA 擴充書）",
          source: "メイガスアーツ (MA)",
          rows: [
            { dice: "-", name: "魔神使", initialSkills: "魔神使1 (デーモンルーラー)", baseStats: { technique: 6, body: 6, mind: 10 }, initialExp: 2000 },
            { dice: "-", name: "森羅導師", initialSkills: "森羅導師1 (ドルイド)", baseStats: { technique: 5, body: 6, mind: 11 }, initialExp: 2000 },
            { dice: "-", name: "鍊金術師", initialSkills: "鍊金術師1 (アルケミスト)", baseStats: { technique: 6, body: 7, mind: 9 }, initialExp: 2500 }
          ]
        }
      ],
      baseStatsFormula: {
        technique: "依出生表決定",
        body: "依出生表決定",
        mind: "依出生表決定",
        A: "1d",
        B: "1d",
        C: "1d",
        D: "2d",
        E: "2d+6",
        F: "2d",
        note: "決定「技・體・心」後，A、B、C 皆為 1d，E 為 2d+6，D 與 F 為 2d。"
      }
    },
  
    // ================= 5. 符民 =================
    {
      id: "runefolk",
      title: "符民 (ルーンフォーク)",
      source: "基礎規則書I",
      impurity: 0,
      intro: [
        "並非自然誕生的種族，而是約 2000 年前興盛的魔動機文明所製造的人造人。基本上擁有與人類相同的外貌與肉體構造，飲食與睡眠也和人類無異。男性型多為高大體格，女性型多為嬌小體型；為了與人類區別，頸部必定覆蓋著硬質素材，此外耳朵、臉部局部或手腳等處也會有硬質素材部位（由玩家自行決定）。",
        "筋力與靈巧度優異，能成為優秀的戰士或射手。由於聽不見神明的聲音、也看不見妖精，無法習得部分魔法使系技能；但也正因這份出身，常見修習承襲魔動機文明技術與知識的魔動機術者。",
        "由名為「生成器（ジェネレーター）」的機械誕生，直到死亡為止外貌都不會改變（一般以成年姿態誕生）。壽命即為可運作期間，約 50 年內相當穩定，超過之後便可能突然停止機能（死亡）。多數符民在擁有生成器的聚落接受教育後踏入社會。",
        "初期習得語言為「魔動機文明語」與「交易共通語」的會話與讀文；選擇不可的技能為「神官（プリースト）」、「妖精魔法師（フェアリーテイマー）」。"
      ],
      traits: [
        {
          name: "［暗視］",
          desc: "在黑暗中也能像白天一樣視物。"
        },
        {
          name: "［HP變換］",
          desc: "消耗任意數值的 HP，使自身的 MP 回復等量數值。必須以主動作進行，且在遊戲內時間1天只能使用 1 次。",
          upgrade: "【冒險者等級 6 級以上】可用輔助動作或戰鬥準備發動［HP變換］。\n【冒險者等級 11 級以上】［HP變換］的使用次數變為1天2次。"
        }
      ],
      originTables: [
        {
          tableId: "rulebook_1",
          tableName: "符民出生表（1）（規則書I）",
          source: "基礎規則書I",
          rows: [
            { dice: "2~4", name: "學者", initialSkills: "學者1", baseStats: { technique: 8, body: 10, mind: 8 }, initialExp: 2500 },
            { dice: "5~6", name: "射手", initialSkills: "射手1", baseStats: { technique: 12, body: 8, mind: 6 }, initialExp: 2500 },
            { dice: "7", name: "戰士", initialSkills: "戰士1 or 拳鬥士1", baseStats: { technique: 9, body: 12, mind: 5 }, initialExp: 2000 },
            { dice: "8~9", name: "魔動機師", initialSkills: "魔動機師1", baseStats: { technique: 12, body: 8, mind: 6 }, initialExp: 2000 },
            { dice: "10~12", name: "魔術師", initialSkills: "真語魔法師1", baseStats: { technique: 9, body: 8, mind: 9 }, initialExp: 2000 }
          ]
        },
        {
          tableId: "rulebook_2",
          tableName: "符民出生表（2）（規則書II）",
          source: "基礎規則書II",
          rows: [
            { dice: "2~4", name: "密偵", initialSkills: "斥候1", baseStats: { technique: 12, body: 6, mind: 8 }, initialExp: 2500 },
            { dice: "5~6", name: "練體士", initialSkills: "練體士1", baseStats: { technique: 10, body: 8, mind: 8 }, initialExp: 2500 },
            { dice: "7", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 11, body: 9, mind: 6 }, initialExp: 2500 },
            { dice: "8~9", name: "吟遊詩人", initialSkills: "吟遊詩人1", baseStats: { technique: 8, body: 9, mind: 9 }, initialExp: 2500 },
            { dice: "10~12", name: "操靈術師", initialSkills: "操靈魔法師1", baseStats: { technique: 7, body: 9, mind: 10 }, initialExp: 2000 }
          ]
        },
        {
          tableId: "supplement_ma",
          tableName: "追加出生表（MA 擴充書）",
          source: "メイガスアーツ (MA)",
          rows: [
            { dice: "-", name: "魔神使", initialSkills: "魔神使1 (デーモンルーラー)", baseStats: { technique: 9, body: 9, mind: 8 }, initialExp: 2000 },
            { dice: "-", name: "騎手", initialSkills: "騎手1 (ライダー)", baseStats: { technique: 10, body: 11, mind: 5 }, initialExp: 2500 },
            { dice: "-", name: "鍊金術師", initialSkills: "鍊金術師1 (アルケミスト)", baseStats: { technique: 10, body: 9, mind: 7 }, initialExp: 2500 }
          ]
        }
      ],
      baseStatsFormula: {
        technique: "依出生表決定",
        body: "依出生表決定",
        mind: "依出生表決定",
        A: "2d",
        B: "1d",
        C: "2d",
        D: "2d",
        E: "2d",
        F: "1d",
        note: "決定「技・體・心」後，B 與 F 為 1d，其餘 A、C、D、E 皆為 2d。"
      }
    },
    // ================= 6. 夢魘 =================
  {
    id: "nightmare",
    title: "夢魘 (ナイトメア)",
    source: "基礎規則書I",
    impurity: 1,
    intro: [
      "從人類、精靈、矮人、龍人之中誕生的突變種。與生俱來在靈魂中帶有 1 點「穢度」，受其影響頭部生有 1～2 根小角、身上有痣，且膚色極端蒼白；除此之外的外貌與體格，無論出身種族為何都與人類十分相似。",
      "由於帶有「穢度」，在社會上往往被視為忌諱之子而遭到迴避，但作為冒險者十分優秀，特別具備魔法戰士的高適性，因此在冒險者業界受到毫無歧視的歡迎。",
      "15歲視為成年，最大壽命不明，且沒有因衰老而死的紀錄（許多人在成年前便成為冒險者，並幾乎持續冒險直到死亡）。初期習得語言與出身種族相同，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［異貌］",
        desc: "以輔助動作瞬間變身為夢魘獨特的姿態，角會變大且肌膚轉為藍色。在此狀態下，行使魔法時不需要發聲與描繪魔法文字的動作，也不會受到鎧甲的懲罰修正。變回原貌需使用主動作。",
        upgrade: "【冒險者等級 6 級以上】使用［異貌］時，自身進行的武器攻擊或直接對目標造成傷害的魔法行使，所產生的傷害全部 +1。\n【冒險者等級 11 級以上】使用［異貌］時，自身進行的命中力判定與魔法行使判定獲得 +1 加值修正。"
      },
      {
        name: "［弱點］",
        desc: "當 HP 受到銀製武器以及特定屬性（依出身種族決定：人類為土屬性、精靈為水・冰屬性、矮人為炎屬性、龍人為風屬性）的傷害時，傷害結果 +2 點。"
      }
    ],
    originTables: [
      {
        tableId: "rulebook_1",
        tableName: "夢魘出生表（1）（規則書I）",
        source: "基礎規則書I",
        rows: [
          { dice: "2~4", name: "魔術師", initialSkills: "真語魔法師1", baseStats: { technique: 5, body: 13, mind: 12 }, initialExp: 2000 },
          { dice: "5~6", name: "戰士", initialSkills: "戰士1 or 拳鬥士1", baseStats: { technique: 7, body: 15, mind: 8 }, initialExp: 2000 },
          { dice: "7", name: "輕戰士", initialSkills: "輕戰士1 & 斥候1", baseStats: { technique: 11, body: 13, mind: 6 }, initialExp: 2000 },
          { dice: "8~9", name: "神官", initialSkills: "神官1", baseStats: { technique: 6, body: 14, mind: 10 }, initialExp: 2000 },
          { dice: "10~12", name: "魔動機師", initialSkills: "魔動機師1", baseStats: { technique: 9, body: 9, mind: 12 }, initialExp: 2000 }
        ]
      },
      {
        tableId: "rulebook_2",
        tableName: "夢魘出生表（2）（規則書II）",
        source: "基礎規則書II",
        rows: [
          { dice: "2~4", name: "吟遊詩人", initialSkills: "吟遊詩人1", baseStats: { technique: 8, body: 13, mind: 9 }, initialExp: 2500 },
          { dice: "5~6", name: "練體士", initialSkills: "練體士1", baseStats: { technique: 9, body: 14, mind: 7 }, initialExp: 2500 },
          { dice: "7", name: "射手", initialSkills: "射手1", baseStats: { technique: 10, body: 10, mind: 10 }, initialExp: 2500 },
          { dice: "8~9", name: "妖精使", initialSkills: "妖精魔法師1", baseStats: { technique: 5, body: 12, mind: 13 }, initialExp: 2000 },
          { dice: "10~12", name: "操靈術師", initialSkills: "操靈魔法師1", baseStats: { technique: 6, body: 11, mind: 13 }, initialExp: 2000 }
        ]
      },
      {
        tableId: "supplement_ma",
        tableName: "追加出生表（MA 擴充書）",
        source: "メイガスアーツ (MA)",
        rows: [
          { dice: "-", name: "魔神使", initialSkills: "魔神使1 (デーモンルーラー)", baseStats: { technique: 7, body: 12, mind: 11 }, initialExp: 2000 },
          { dice: "-", name: "森羅導師", initialSkills: "森羅導師1 (ドルイド)", baseStats: { technique: 8, body: 10, mind: 12 }, initialExp: 2000 },
          { dice: "-", name: "騎手", initialSkills: "騎手1 (ライダー)", baseStats: { technique: 10, body: 13, mind: 7 }, initialExp: 2500 },
          { dice: "-", name: "鍊金術師", initialSkills: "鍊金術師1 (アルケミスト)", baseStats: { technique: 11, body: 9, mind: 10 }, initialExp: 2500 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "2d",
      B: "2d",
      C: "1d",
      D: "1d",
      E: "2d",
      F: "2d",
      note: "決定「技・體・心」後，C 與 D 為 1d，其餘 A、B、E、F 皆為 2d。"
    }
  },

  // ================= 7. 獸化人 =================
  {
    id: "lycanth",
    title: "獸化人 (リカント)",
    source: "基礎規則書I",
    impurity: 0,
    intro: [
      "阿爾弗雷姆大陸土生土長的人型種族，擁有覆蓋豐厚體毛的尾巴與獸耳，具備將頭部變化為肉食獸姿態的能力，主要擅長野外生活與活動。男性體格比人類略為高大，女性則與人類相近；體型纖細卻充滿肌肉、敏捷性優異，智性高且擅長識破陷阱，能成為優秀的戰士、密偵或獵人。",
      "化為獸姿時雖能強化筋力，但相對地只能發出如低吼般的獨特發聲，導致無法使用多數魔法。過去曾因外貌與特性被誤認為狼人等變形怪而遭受迫害，至今仍抱持強烈敵對心。",
      "15歲視為成年，壽命約150年。初期習得語言為「獸化人語（リカント語）」與「交易共通語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［暗視（獸變貌）］",
        desc: "在黑暗中也能像白天一樣視物。但僅限處於［獸變貌］的獸姿狀態時才能獲得此效果。"
      },
      {
        name: "［獸變貌］",
        desc: "頭部變化為野獸姿態，全身肌肉獲得增強（變為獸姿或變回原貌皆需使用主動作）。處於獸姿時，筋力加值上升 2 點；同時除了「獸化人語」以外無法說出其他語言，且無法行使神聖魔法以外的魔法。",
        upgrade: "【冒險者等級 6 級以上】1天僅限1次，可用輔助動作或戰鬥準備發動［獸變貌］。變回人類姿態仍需使用主動作。\n【冒險者等級 11 級以上】［獸變貌］時，敏捷度加值 +1（敏捷度數值本身不變）。"
      }
    ],
    originTables: [
      {
        tableId: "rulebook_1",
        tableName: "獸化人出生表（1）（規則書I）",
        source: "基礎規則書I",
        rows: [
          { dice: "2~4", name: "密偵", initialSkills: "斥候1", baseStats: { technique: 13, body: 5, mind: 7 }, initialExp: 2500 },
          { dice: "5~6", name: "戰士", initialSkills: "戰士1", baseStats: { technique: 10, body: 9, mind: 6 }, initialExp: 2000 },
          { dice: "7", name: "拳鬥士", initialSkills: "拳鬥士1", baseStats: { technique: 11, body: 7, mind: 7 }, initialExp: 2000 },
          { dice: "8~9", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 12, body: 6, mind: 7 }, initialExp: 2500 },
          { dice: "10~12", name: "野伏", initialSkills: "遊俠1", baseStats: { technique: 9, body: 8, mind: 8 }, initialExp: 2500 }
        ]
      },
      {
        tableId: "rulebook_2",
        tableName: "獸化人出生表（2）（規則書II）",
        source: "基礎規則書II",
        rows: [
          { dice: "2~4", name: "吟遊詩人", initialSkills: "吟遊詩人1", baseStats: { technique: 8, body: 9, mind: 8 }, initialExp: 2500 },
          { dice: "5~6", name: "射手", initialSkills: "射手1", baseStats: { technique: 11, body: 8, mind: 6 }, initialExp: 2500 },
          { dice: "7", name: "練體士", initialSkills: "練體士1", baseStats: { technique: 10, body: 8, mind: 7 }, initialExp: 2500 },
          { dice: "8~9", name: "學者", initialSkills: "學者1", baseStats: { technique: 10, body: 7, mind: 8 }, initialExp: 2500 },
          { dice: "10~12", name: "神官", initialSkills: "神官1", baseStats: { technique: 9, body: 7, mind: 9 }, initialExp: 2000 }
        ]
      },
      {
        tableId: "supplement_ma",
        tableName: "追加出生表（MA 擴充書）",
        source: "メイガスアーツ (MA)",
        rows: [
          { dice: "-", name: "森羅導師", initialSkills: "森羅導師1 (ドルイド)", baseStats: { technique: 9, body: 7, mind: 9 }, initialExp: 2000 },
          { dice: "-", name: "騎手", initialSkills: "騎手1 (ライダー)", baseStats: { technique: 11, body: 8, mind: 6 }, initialExp: 2500 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "1d",
      B: "1d+3",
      C: "2d",
      D: "2d",
      E: "1d+6",
      F: "1d",
      note: "決定「技・體・心」後，A 與 F 為 1d，B 為 1d+3，C 與 D 為 2d，E 為 1d+6。"
    }
  },

  // ================= 8. 龍人 =================
  {
    id: "dragon-kin",
    title: "龍人 (リルドラケン)",
    source: "基礎規則書I",
    impurity: 0,
    intro: [
      "直立行走的小型龍族。雖有著看似凶惡的外表，但因受到第一之劍盧米埃爾的加護而被歸類為人族。與外表相反，性格熱愛交流且善於社交，成為交易商人者也為數眾多；雖有時會建立自己的國家，但更常見與人類國家共存。",
      "從蛋中孵化，歷經 3 次蛻皮（約 30 歲）視為成年，壽命約 300 年。初期習得語言為「龍語（ドラゴン語）」的會話與「交易共通語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［鱗之皮膚］",
        desc: "防護點 +1 點。"
      },
      {
        name: "［尾巴即武器］",
        desc: "可將〈尻尾〉作為武器使用。"
      },
      {
        name: "［劍之加護／風之翼］",
        desc: "使用背部的翅膀，1天合計可飛行 1 分鐘（6 輪），可每次飛行 10 秒（1 輪）分 6 次使用，亦可連續飛行 1 分鐘。飛行期間，近戰攻擊的命中力判定與迴避力判定獲得 +1 加值修正。飛行時的移動力與地面相同，但無法進行「全力移動」，且可抱著其他角色或行李搬運（可搬運重量約 200kg 左右）。",
        upgrade: "【冒險者等級 6 級以上】使用［劍之加護／風之翼］時可進行「全力移動」。\n【冒險者等級 11 級以上】［劍之加護／風之翼］的使用時間變為1天合計2分鐘（12輪）。"
      }
    ],
    originTables: [
      {
        tableId: "rulebook_1",
        tableName: "龍人出生表（1）（規則書I）",
        source: "基礎規則書I",
        rows: [
          { dice: "2~3", name: "野伏", initialSkills: "遊俠1", baseStats: { technique: 6, body: 12, mind: 7 }, initialExp: 2500 },
          { dice: "4~5", name: "拳鬥士", initialSkills: "拳鬥士1", baseStats: { technique: 6, body: 13, mind: 6 }, initialExp: 2000 },
          { dice: "6~8", name: "戰士", initialSkills: "戰士1", baseStats: { technique: 5, body: 14, mind: 6 }, initialExp: 2000 },
          { dice: "9~10", name: "商人", initialSkills: "學者1", baseStats: { technique: 5, body: 11, mind: 9 }, initialExp: 2500 },
          { dice: "11~12", name: "神官", initialSkills: "神官1", baseStats: { technique: 4, body: 13, mind: 8 }, initialExp: 2500 }
        ]
      },
      {
        tableId: "rulebook_2",
        tableName: "龍人出生表（2）（規則書II）",
        source: "基礎規則書II",
        rows: [
          { dice: "2~4", name: "射手", initialSkills: "射手1", baseStats: { technique: 7, body: 12, mind: 6 }, initialExp: 2500 },
          { dice: "5~6", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 6, body: 11, mind: 8 }, initialExp: 2500 },
          { dice: "7", name: "練體士", initialSkills: "練體士1", baseStats: { technique: 5, body: 12, mind: 8 }, initialExp: 2500 },
          { dice: "8~9", name: "魔法使", initialSkills: "真語魔法師1 or 操靈魔法師1", baseStats: { technique: 4, body: 12, mind: 9 }, initialExp: 2000 },
          { dice: "10~12", name: "妖精使", initialSkills: "妖精魔法師1", baseStats: { technique: 3, body: 12, mind: 10 }, initialExp: 2000 }
        ]
      },
      {
        tableId: "supplement_ma",
        tableName: "追加出生表（MA 擴充書）",
        source: "メイガスアーツ (MA)",
        rows: [
          { dice: "-", name: "魔神使", initialSkills: "魔神使1 (デーモンルーラー)", baseStats: { technique: 5, body: 12, mind: 8 }, initialExp: 2000 },
          { dice: "-", name: "森羅導師", initialSkills: "森羅導師1 (ドルイド)", baseStats: { technique: 4, body: 12, mind: 9 }, initialExp: 2000 },
          { dice: "-", name: "騎手", initialSkills: "騎手1 (ライダー)", baseStats: { technique: 6, body: 13, mind: 6 }, initialExp: 2500 },
          { dice: "-", name: "鍊金術師", initialSkills: "鍊金術師1 (アルケミスト)", baseStats: { technique: 5, body: 13, mind: 7 }, initialExp: 2500 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "1d",
      B: "2d",
      C: "2d",
      D: "2d+6",
      E: "1d",
      F: "2d",
      note: "決定「技・體・心」後，A 與 E 為 1d，D 為 2d+6，其餘 B、C、F 皆為 2d。"
    }
  },

  // ================= 9. 草原妖精 =================
  {
    id: "grassrunner",
    title: "草原妖精 (グラスランナー)",
    source: "基礎規則書II",
    impurity: 0,
    intro: [
      "在草原上旅行的小型人族，性格開朗樂天、熱愛流浪。不知為何擁有不易對瑪那（魔法之源）產生反應的體質，因此對魔法沒什麼興趣。究竟來自何處、誕生於何地完全是個謎，由於他們不留紀錄，真相至今仍在迷霧之中；極少數情況下曾有人目擊他們在地下迷宮或「奈落魔域」中與魔神待在一起，甚至流傳著他們來自異世界的說法。",
      "即使成年體格仍讓人誤以為是人類孩童，15歲迎來肉體成熟，壽命據說約 200 年（但多數情況下好奇心會殺死草原妖精）。初期習得語言為「草原妖精語（グラスランナー語）」與「交易共通語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［瑪那不干涉］",
        desc: "不具備 MP（表記為「無」），即使習得魔法使系技能，MP 最大值也不會上升（但可以使用〈魔晶石〉）。另一方面，只要精神抵抗力判定成功，任何效果一律視為「抵抗：消滅」處理。",
        upgrade: "【冒險者等級 6 級以上】1天1次，可用主動作嘗試破魔（魔法破り）。以「射程：接觸」「對象：魔法1個」「基準值：冒險者等級 + 精神力加值」進行行為判定，依魔法解除規則與魔法行使判定達成值比拚（自動成功或達成值較高即解除魔法）。\n【冒險者等級 11 級以上】較難被魔法知覺察覺。與「知覺：魔法」的角色戰鬥時，命中力判定與迴避力判定獲得 +1 加值修正（對其進行的隱密判定等亦同）。"
      },
      {
        name: "［與蟲或植物的心意相通］",
        desc: "能隱約理解昆蟲與植物所感受到的事物。並非能夠對話，而是察覺到牠們正感受到危險，或感受其沙沙低語的程度。"
      }
    ],
    originTables: [
      {
        tableId: "rulebook_2",
        tableName: "草原妖精出生表（1）（規則書II）",
        source: "基礎規則書II",
        rows: [
          { dice: "2~4", name: "盜賊", initialSkills: "斥候1", baseStats: { technique: 13, body: 0, mind: 12 }, initialExp: 2500 },
          { dice: "5~6", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 14, body: 1, mind: 10 }, initialExp: 2500 },
          { dice: "7", name: "野伏", initialSkills: "遊俠1", baseStats: { technique: 12, body: 1, mind: 12 }, initialExp: 2500 },
          { dice: "8~9", name: "射手", initialSkills: "射手1", baseStats: { technique: 14, body: 0, mind: 11 }, initialExp: 2500 },
          { dice: "10~12", name: "趣味人", initialSkills: "學者1 or 吟遊詩人1", baseStats: { technique: 12, body: 0, mind: 13 }, initialExp: 2500 }
        ]
      },
      {
        tableId: "rulebook_2_sub",
        tableName: "草原妖精出生表（2）（規則書II）",
        source: "基礎規則書II",
        rows: [
          { dice: "2~4", name: "學者", initialSkills: "學者1", baseStats: { technique: 11, body: 1, mind: 13 }, initialExp: 2500 },
          { dice: "5~6", name: "拳鬥士", initialSkills: "拳鬥士1", baseStats: { technique: 14, body: 2, mind: 9 }, initialExp: 2000 },
          { dice: "7", name: "旅人", initialSkills: "無", baseStats: { technique: 11, body: 2, mind: 12 }, initialExp: 3000 },
          { dice: "8~9", name: "密偵", initialSkills: "輕戰士1 & 斥候1", baseStats: { technique: 15, body: 0, mind: 10 }, initialExp: 2000 },
          { dice: "10~12", name: "吟遊詩人", initialSkills: "吟遊詩人1", baseStats: { technique: 12, body: 0, mind: 13 }, initialExp: 2500 }
        ]
      },
      {
        tableId: "supplement_ma",
        tableName: "追加出生表（MA 擴充書）",
        source: "メイガスアーツ (MA)",
        rows: [
          { dice: "-", name: "騎手", initialSkills: "騎手1 (ライダー)", baseStats: { technique: 13, body: 1, mind: 11 }, initialExp: 2500 },
          { dice: "-", name: "鍊金術師", initialSkills: "鍊金術師1 (アルケミスト)", baseStats: { technique: 13, body: 0, mind: 12 }, initialExp: 2500 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "2d",
      B: "2d",
      C: "1d",
      D: "2d+6",
      E: "1d",
      F: "2d+6",
      note: "決定「技・體・心」後，C 與 E 為 1d，D 與 F 為 2d+6，A 與 B 為 2d。"
    }
  },

  // ================= 10. 樹精靈 =================
  {
    id: "dryad-kin",
    title: "樹精靈 (メリア)",
    source: "基礎規則書II",
    impurity: 0,
    intro: [
      "在整個拉克希雅世界中也十分罕見、由植物演化為人族的種族。外表與人類極為相似，但特徵是頭部、肩膀、手腕等顯眼部位會綻放 1～數朵花，並隨情緒變化而盛開或凋萎。雖有男女之別且外形近似人類，但內部是接近植物的單純構造，因此具備優異的生命力與耐久力，且具有不需要睡眠、以種子形式繁衍後代等相當特殊的生態。",
      "雖然能力上沒有差異，但存在「短命種」與「長命種」：短命種將種子埋入土中約半年便化為幼兒姿態，再約半年即成年，壽命約 10 年；長命種則約 1 年化為幼兒、20 歲成年，壽命約 300 年。初期習得語言為「妖精語」的會話與「交易共通語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［繁茂的生命］",
        desc: "即使不睡眠也不會對行動造成任何阻礙，終生不眠也能持續活動。每當一天開始（早上 6 點）時，HP 自動回復最大值的 2 成（無條件進位），MP 則回復至最大值。雖可依自身意願入睡，但無法透過睡眠獲得 HP、MP 回復效果。",
        upgrade: "【冒險者等級 6 級以上】處於自然環境且陽光照射得到的情況下，生命抵抗力判定、生死判定獲得 +4 加值修正。\n【冒險者等級 11 級以上】除了早上6點的回復外，傍晚18點時也能同樣回復 HP 與 MP。"
      }
    ],
    originTables: [
      {
        tableId: "rulebook_2",
        tableName: "樹精靈出生表（1）（規則書II）",
        source: "基礎規則書II",
        rows: [
          { dice: "2~4", name: "野伏", initialSkills: "遊俠1", baseStats: { technique: 9, body: 8, mind: 12 }, initialExp: 2500 },
          { dice: "5~6", name: "神官", initialSkills: "神官1", baseStats: { technique: 8, body: 8, mind: 13 }, initialExp: 2000 },
          { dice: "7", name: "妖精使", initialSkills: "妖精魔法師1", baseStats: { technique: 8, body: 7, mind: 14 }, initialExp: 2000 },
          { dice: "8~9", name: "魔術師", initialSkills: "真語魔法師1", baseStats: { technique: 8, body: 6, mind: 15 }, initialExp: 2000 },
          { dice: "10~12", name: "操靈術師", initialSkills: "操靈魔法師1", baseStats: { technique: 7, body: 6, mind: 16 }, initialExp: 2000 }
        ]
      },
      {
        tableId: "rulebook_2_sub",
        tableName: "樹精靈出生表（2）（規則書II）",
        source: "基礎規則書II",
        rows: [
          { dice: "2~4", name: "射手", initialSkills: "射手1", baseStats: { technique: 10, body: 7, mind: 12 }, initialExp: 2500 },
          { dice: "5~6", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 10, body: 8, mind: 11 }, initialExp: 2500 },
          { dice: "7", name: "魔導師", initialSkills: "真語魔法師1 & 操靈魔法師1", baseStats: { technique: 8, body: 5, mind: 16 }, initialExp: 1000 },
          { dice: "8~9", name: "吟遊詩人", initialSkills: "吟遊詩人1", baseStats: { technique: 7, body: 7, mind: 15 }, initialExp: 2500 },
          { dice: "10~12", name: "練體士", initialSkills: "增強師1", baseStats: { technique: 9, body: 9, mind: 11 }, initialExp: 2500 }
        ]
      },
      {
        tableId: "supplement_ma",
        tableName: "追加出生表（MA 擴充書）",
        source: "メイガスアーツ (MA)",
        rows: [
          { dice: "-", name: "魔神使", initialSkills: "魔神使1 (デーモンルーラー)", baseStats: { technique: 7, body: 7, mind: 15 }, initialExp: 2000 },
          { dice: "-", name: "森羅導師", initialSkills: "森羅導師1 (ドルイド)", baseStats: { technique: 6, body: 7, mind: 16 }, initialExp: 2000 },
          { dice: "-", name: "騎手", initialSkills: "騎手1 (ライダー)", baseStats: { technique: 8, body: 9, mind: 12 }, initialExp: 2500 },
          { dice: "-", name: "鍊金術師", initialSkills: "鍊金術師1 (アルケミスト)", baseStats: { technique: 9, body: 7, mind: 13 }, initialExp: 2500 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "1d",
      B: "1d",
      C: "1d",
      D: "2d+6",
      E: "1d",
      F: "1d",
      note: "決定「技・體・心」後，D 為 2d+6，其餘 A、B、C、E、F 皆為 1d。"
    }
  },

  // ================= 11. 半魔人 =================
  {
    id: "demon-hybrid",
    title: "半魔人 (ティエンス)",
    source: "基礎規則書II",
    impurity: 0,
    intro: [
      "主要分布於阿爾弗雷姆大陸北部的種族，據說是魔法文明時代透過魔法將人類與魔物合成所創造，以警備「奈落之壁」為使命。特徵為優異體格與強韌肉體，擁有金屬色澤的頭髮與寶石般的雙瞳，且體內瑪那結晶化而成的寶玉會顯現在額頭、胸口或手背等處（位置與數量因個體而異）。",
      "15歲成年，壽命約 50 年，但可依自身意志進入假死狀態，假死期間不會衰老；欲從假死中甦醒，需將合計 20 點的 MP 注入該寶玉中。初期習得語言為「魔神語」的會話與「交易共通語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［相通的意識］",
        desc: "在 1 分鐘（6 輪）期間內，可與 10m 以內（基本戰鬥中為鄰接區域）視線所及或彼此熟識的任意 1 名角色進行思念溝通。無需習得共通語言，但溝通仍需花費與一般對話相同的時間；無法同時對複數對象使用，指定或切換對象需以輔助動作或戰鬥準備進行。若對動物、幻獸類騎獸使用，除上述效果外還可鼓舞騎獸，使其（若為多部位則為全部位）命中力判定與迴避力判定獲得 +1 加值修正。",
        upgrade: "【冒險者等級 6 級以上】［相通的意識］可共享思念的距離變為「30m 以內（基本戰鬥中為全區域）」。\n【冒險者等級 11 級以上】鼓舞騎獸時給予的命中力判定、迴避力判定加值修正再 +1（合計 +2）。"
      }
    ],
    originTables: [
      {
        tableId: "rulebook_2",
        tableName: "半魔人出生表（1）（規則書II）",
        source: "基礎規則書II",
        rows: [
          { dice: "2~4", name: "騎手", initialSkills: "騎手1", baseStats: { technique: 10, body: 11, mind: 7 }, initialExp: 2500 },
          { dice: "5~6", name: "拳鬥士", initialSkills: "拳鬥士1", baseStats: { technique: 9, body: 13, mind: 6 }, initialExp: 2000 },
          { dice: "7", name: "戰士", initialSkills: "戰士1", baseStats: { technique: 8, body: 12, mind: 8 }, initialExp: 2000 },
          { dice: "8~9", name: "神官", initialSkills: "神官1", baseStats: { technique: 7, body: 12, mind: 9 }, initialExp: 2000 },
          { dice: "10~12", name: "魔法使", initialSkills: "真語魔法師1", baseStats: { technique: 6, body: 12, mind: 10 }, initialExp: 2000 }
        ]
      },
      {
        tableId: "rulebook_2_sub",
        tableName: "半魔人出生表（2）（規則書II）",
        source: "基礎規則書II",
        rows: [
          { dice: "2~4", name: "射手", initialSkills: "射手1", baseStats: { technique: 11, body: 12, mind: 5 }, initialExp: 2500 },
          { dice: "5~6", name: "密偵", initialSkills: "斥候1", baseStats: { technique: 10, body: 10, mind: 8 }, initialExp: 2500 },
          { dice: "7", name: "魔法戰士", initialSkills: "戰士1 & 真語魔法師1", baseStats: { technique: 9, body: 11, mind: 8 }, initialExp: 1000 },
          { dice: "8~9", name: "妖精使", initialSkills: "妖精魔法師1", baseStats: { technique: 7, body: 11, mind: 10 }, initialExp: 2000 },
          { dice: "10~12", name: "學者", initialSkills: "學者1", baseStats: { technique: 8, body: 11, mind: 9 }, initialExp: 2500 }
        ]
      },
      {
        tableId: "supplement_ma",
        tableName: "追加出生表（MA 擴充書）",
        source: "メイガスアーツ (MA)",
        rows: [
          { dice: "-", name: "魔神使", initialSkills: "魔神使1 (デーモンルーラー)", baseStats: { technique: 7, body: 12, mind: 9 }, initialExp: 2000 },
          { dice: "-", name: "森羅導師", initialSkills: "森羅導師1 (ドルイド)", baseStats: { technique: 8, body: 10, mind: 10 }, initialExp: 2000 },
          { dice: "-", name: "鍊金術師", initialSkills: "鍊金術師1 (アルケミスト)", baseStats: { technique: 9, body: 11, mind: 8 }, initialExp: 2500 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "2d",
      B: "2d",
      C: "1d",
      D: "1d+3",
      E: "2d",
      F: "2d+3",
      note: "決定「技・體・心」後，C 為 1d，D 為 1d+3，F 為 2d+3，其餘 A、B、E 皆為 2d。"
    }
  },

  // ================= 12. 矮精靈 =================
  {
    id: "leprechaun",
    title: "矮精靈 (レプラカーン)",
    source: "基礎規則書II",
    impurity: 0,
    intro: [
      "身高約 130cm 的嬌小種族，棲息於阿爾弗雷姆大陸各地，主要分布於都市區域。據說在魔動機文明時代曾為其發展作出貢獻，在道具使用與魔動機術上展現優異才能。",
      "特徵為長有體毛的大耳朵，男性多蓄著濃密鬍鬚。常以獨居或家族為單位靜靜棲息在地下或魔動機文明遺跡等地，平時極少現身；因為他們擁有隱身能力，並運用這份力量盡量不讓人類看見自己地生活著，不過一旦遇到中意的對象便會現身並與之同行。多數雖隱居避世，但也有人在暗中助人或惡作劇。",
      "15歲成年，壽命據信約 200 年。初期習得語言為「交易共通語」與「魔動機文明語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［暗視］",
        desc: "在黑暗中也能像白天一樣視物。"
      },
      {
        name: "［無形之手］",
        desc: "在裝飾品的裝備欄位中，視為擁有 2 個「部位：其他」。",
        upgrade: "【冒險者等級 6 級以上】裝飾品的「裝備部位：其他」再多1個（合計視為擁有3個）。\n【冒險者等級 11 級以上】每10秒（1輪）僅限1次，可用輔助動作進行裝飾品的交換／裝備／收納。"
      },
      {
        name: "［無影工匠］",
        desc: "消耗 5 點 MP 並以主動作默念即可隱藏身形。效果比照【隱形術（コンシール・セルフ）】魔法處理（持續時間等亦相同），但沒有裝備等方面的限制。"
      }
    ],
    originTables: [
      {
        tableId: "rulebook_2",
        tableName: "矮精靈出生表（1）（規則書II）",
        source: "基礎規則書II",
        rows: [
          { dice: "2~4", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 13, body: 5, mind: 5 }, initialExp: 2500 },
          { dice: "5~6", name: "射手", initialSkills: "射手1", baseStats: { technique: 12, body: 6, mind: 5 }, initialExp: 2500 },
          { dice: "7", name: "密偵", initialSkills: "斥候1", baseStats: { technique: 14, body: 4, mind: 5 }, initialExp: 2500 },
          { dice: "8~9", name: "妖精使", initialSkills: "妖精魔法師1", baseStats: { technique: 11, body: 4, mind: 8 }, initialExp: 2000 },
          { dice: "10~12", name: "鍊金術師", initialSkills: "鍊金術師1", baseStats: { technique: 11, body: 5, mind: 7 }, initialExp: 2500 }
        ]
      },
      {
        tableId: "rulebook_2_sub",
        tableName: "矮精靈出生表（2）（規則書II）",
        source: "基礎規則書II",
        rows: [
          { dice: "2~4", name: "野伏", initialSkills: "遊俠1", baseStats: { technique: 12, body: 5, mind: 6 }, initialExp: 2500 },
          { dice: "5~6", name: "趣味人", initialSkills: "學者1 & 吟遊詩人1", baseStats: { technique: 13, body: 4, mind: 6 }, initialExp: 2000 },
          { dice: "7", name: "魔動機師", initialSkills: "魔動機師1", baseStats: { technique: 12, body: 4, mind: 7 }, initialExp: 2000 },
          { dice: "8~9", name: "神官", initialSkills: "神官1", baseStats: { technique: 10, body: 5, mind: 8 }, initialExp: 2000 },
          { dice: "10~12", name: "魔導師", initialSkills: "真語魔法師1 or 操靈魔法師1", baseStats: { technique: 11, body: 3, mind: 9 }, initialExp: 2000 }
        ]
      },
      {
        tableId: "supplement_ma",
        tableName: "追加出生表（MA 擴充書）",
        source: "メイガスアーツ (MA)",
        rows: [
          { dice: "-", name: "魔神使", initialSkills: "魔神使1 (デーモンルーラー)", baseStats: { technique: 12, body: 4, mind: 7 }, initialExp: 2000 },
          { dice: "-", name: "森羅導師", initialSkills: "森羅導師1 (ドルイド)", baseStats: { technique: 11, body: 4, mind: 8 }, initialExp: 2000 },
          { dice: "-", name: "騎手", initialSkills: "騎手1 (ライダー)", baseStats: { technique: 13, body: 6, mind: 4 }, initialExp: 2500 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "2d",
      B: "1d",
      C: "2d",
      D: "2d",
      E: "2d",
      F: "2d",
      note: "決定「技・體・心」後，B 為 1d，其餘 A、C、D、E、F 皆為 2d。"
    }
  },
  // ================= 14. 守護者 =================
  {
    id: "spriggan",
    title: "守護者 (スプリガン)",
    source: "擴充規則書",
    impurity: 0,
    intro: [
      "存在於阿爾弗雷姆大陸、偶爾能在古代魔法文明時代遺跡中見到的古老種族，如今數量稀少、幾乎難得一見。有一說法認為他們原本是巨人族，透過魔法力量抽除了「穢度」才成為守護者，但真相不明。幼年時期有著滿臉皺紋的醜陋外貌，但過了出生後 10 年便與一般人類孩童幾乎無異；然而自此之後即便年歲增長也不會再長高，永遠維持在約 10 歲孩童般的體格不再成長，因此對人類而言顯得相當不自然。",
      "在古代魔法文明時代作為秘寶的守護者而備受重用，至今仍有人繼承當時的命令守護著遺跡（甚至已不記得自己在守護什麼）。最大的特徵是變身為巨人的能力：平時身材嬌小靈活，一旦進入戰鬥便能巨人化（身高約 3m）發揮優異的強韌度，且防具也能隨之變化。此外，他們有感嘆自己孩子外貌醜陋而與人類嬰兒調包的惡習，偶爾會發生被當作人類扶養長大的孩子其實是守護者的事件（不過因數量稀少且極少生育，外界並不怎麼知曉）。",
      "對斥候、戰士等技能具備適性，屬於前衛取向的種族。壽命約 350 年，「穢度」為 0 點。初期習得語言為「交易共通語」、「魔法文明語」、「巨人語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［暗視］",
        desc: "在黑暗中也能像白天一樣視物。"
      },
      {
        name: "［巨人化］",
        desc: "以主動作巨人化並進入巨人形態。進入巨人形態後，敏捷度「-6」，筋力與生命力「+12」（最大 HP 連同現在值一併上升）。此外，「裝備中的鎧甲」會自動替換為巨人形態預先準備好的防具（需事先準備）；「手持的武器、盾牌、其他道具」在巨人形態下仍可繼續攜帶，也可與鎧甲一樣替換為預先準備好的裝備（無需花費換裝動作，平時手持的物品也不會遺失）。\n巨人化需消耗主動作，且一旦進入巨人形態便無法依自身意志變回原貌，需經過 10 分鐘（60 輪）才會自動恢復原狀（裝備亦恢復為巨人化前的狀態，HP 最大值連同現在值一併減少）。巨人化 1 天最多只能進行 2 次。",
        upgrade: "【冒險者等級 6 級以上】1 天可巨人化的次數增加為最多 3 次。此外，巨人化期間即使未滿 10 分鐘，也能依自身意志變回原貌（變回原貌的動作為主動作）。\n【冒險者等級 11 級以上】變身為巨人形態與變回原貌，皆可用輔助動作或戰鬥準備進行。"
      }
    ],
    originTables: [
      {
        tableId: "supplement_1",
        tableName: "守護者出生表（1）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "密偵", initialSkills: "斥候1", baseStats: { technique: 11, body: 9, mind: 8 }, initialExp: 2500 },
          { dice: "5~6", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 12, body: 9, mind: 7 }, initialExp: 2500 },
          { dice: "7", name: "戰士", initialSkills: "戰士1", baseStats: { technique: 10, body: 12, mind: 6 }, initialExp: 2000 },
          { dice: "8~9", name: "拳鬥士", initialSkills: "拳鬥士1", baseStats: { technique: 11, body: 12, mind: 5 }, initialExp: 2000 },
          { dice: "10~12", name: "野伏", initialSkills: "遊俠1", baseStats: { technique: 11, body: 11, mind: 6 }, initialExp: 2500 }
        ]
      },
      {
        tableId: "supplement_2",
        tableName: "守護者出生表（2）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "射手", initialSkills: "射手1", baseStats: { technique: 13, body: 9, mind: 6 }, initialExp: 2500 },
          { dice: "5~6", name: "騎手", initialSkills: "騎手1", baseStats: { technique: 9, body: 11, mind: 8 }, initialExp: 2500 },
          { dice: "7", name: "戰舞士", initialSkills: "戰舞士1 (バトルダンサー)", baseStats: { technique: 12, body: 10, mind: 6 }, initialExp: 2000 },
          { dice: "8~9", name: "練體士", initialSkills: "練體士1", baseStats: { technique: 11, body: 10, mind: 7 }, initialExp: 2500 },
          { dice: "10~12", name: "神官", initialSkills: "神官1", baseStats: { technique: 10, body: 9, mind: 9 }, initialExp: 2000 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "1d",
      B: "2d",
      C: "1d",
      D: "1d",
      E: "2d",
      F: "1d",
      note: "決定「技・體・心」後，B 與 E 為 2d，其餘 A、C、D、F 皆為 1d。"
    }
  },

  // ================= 15. 深淵之子 =================
  {
    id: "abyss-born",
    title: "深淵之子 (アビスボーン)",
    source: "擴充規則書",
    impurity: 0,
    intro: [
      "在「奈落魔域」中懷孕並生產而極罕見誕生的變異種，目前僅確認過由人類所生的案例。體格高大結實，身體局部的皮膚或眼睛呈現暗紫色，給人彷彿與魔神身體一部分替換般的印象（數據上無特殊修正）；變異部位以外幾乎與人類無異，可透過服裝或裝飾品隱藏自己身為深淵之子的身分。",
      "一般認為是魔神肉體與人類胎兒融合而成，但實態不明。在阿爾弗雷姆大陸上因魔神遭到忌諱，使其與夢魘並列為容易受到歧視對待的種族；因此常見在誕生的「奈落魔域」中被扶養至一定程度自立，或是被遺棄在「奈落魔域」中設法存活並逃脫的案例（當然也有被雙親帶往外界、在愛中扶養長大的例子）。",
      "同時具備戰士與魔法使的適性，適合擔任魔法戰士。壽命約 100 年，「穢度」為 0 點。初期習得語言為「交易共通語」與「地方語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［奈落的落胤］",
        desc: "創角時須從「深淵軀幹（アビストランク）／深淵之臂（アビスアーム）／深淵之眼（アビスアイ）」中擇一作為種族特徵，同時必須選擇與該能力綁定的「深淵詛咒（アビスカース）」（創角時隨機擲 3 次決定並從中採用 1 項）。\n深淵詛咒表中指定的「承受效果時機」：「攜行時」視為「常時」，「裝備時」視為「發揮能力效果時」。創角獲得的深淵詛咒無法變更，但日後可消耗 3 個〈深淵碎片（アビスシャード）〉擲 1 次「深淵詛咒表」，選擇變更為指定內容或維持原狀（無論選哪邊，消耗的〈深淵碎片〉皆會消失）。此外，本種族特徵帶來的「深淵詛咒」在「奈落魔域」內完全不會發揮效果。"
      },
      {
        name: "［奈落的落胤／深淵軀幹 (アビストランク)］",
        desc: "選擇此特徵時，胸部與腹部等軀幹部位會覆蓋著光滑的暗紫色皮膚（穿著衣服時看不出來，但若露出上半身，會給不知情的人如魔神般駭人的印象）。常時防護點 +1 點。",
        upgrade: "【冒險者等級 6 級以上】防護點再 +1（合計 +2）。\n【冒險者等級 11 級以上】防護點再 +1（合計 +3）。"
      },
      {
        name: "［奈落的落胤／深淵之臂 (アビスアーム)］",
        desc: "選擇此特徵時，任意單側手臂從肩膀至指尖會覆蓋著光滑的暗紫色皮膚（可用長袖衣物與手套遮掩，但若露出手臂會給不知情的人如魔神般駭人的印象）。使用近戰武器造成傷害時，追加傷害 +2 點（用法為「1H拳」或「2H」的武器效果相同；遠程武器或用法為「1H#」「2H#」且視為未使用手臂的武器則無效）。持有《雙手利》等技能時，僅限使用覆蓋暗紫色皮膚的那側手臂進行攻擊時適用此效果。",
        upgrade: "【冒險者等級 6 級以上】近戰攻擊的追加傷害再 +1 點（合計 +3 點）。\n【冒險者等級 11 級以上】近戰攻擊的追加傷害再 +1 點（合計 +4 點）。"
      },
      {
        name: "［奈落的落胤／深淵之眼 (アビスアイ)］",
        desc: "選擇此特徵時，任意單側眼睛的眼白部分染成暗紫色。染色的眼睛 1 天合計最多只能睜開 1 分鐘（6 輪）；其餘時間必須閉著該眼，但不會被視為「單眼失明的不利狀況」（不會受到單眼失明的懲罰修正）。雖可用眼罩或太陽眼鏡遮掩，但若讓人直接看見染色的裸眼會給予如魔神般駭人的印象。\n睜開暗紫色眼睛期間，所有命中力判定獲得 +1 加值修正（睜眼狀態以 10 秒／1 輪為單位管理）。",
        upgrade: "【冒險者等級 6 級以上】對命中力判定的加值修正再 +1（合計 +2）。\n【冒險者等級 11 級以上】睜開暗紫色眼睛的時間不再有限制（可常時睜開）。"
      }
    ],
    originTables: [
      {
        tableId: "supplement_1",
        tableName: "深淵之子出生表（1）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "野伏", initialSkills: "遊俠1", baseStats: { technique: 8, body: 10, mind: 9 }, initialExp: 2500 },
          { dice: "5~6", name: "密偵", initialSkills: "斥候1", baseStats: { technique: 11, body: 7, mind: 9 }, initialExp: 2500 },
          { dice: "7", name: "傭兵", initialSkills: "戰士1 or 拳鬥士1", baseStats: { technique: 8, body: 11, mind: 8 }, initialExp: 2000 },
          { dice: "8~9", name: "魔法使", initialSkills: "真語魔法師1 or 操靈魔法師1", baseStats: { technique: 6, body: 8, mind: 13 }, initialExp: 2000 },
          { dice: "10~12", name: "魔動機師", initialSkills: "魔動機師1", baseStats: { technique: 9, body: 9, mind: 9 }, initialExp: 2000 }
        ]
      },
      {
        tableId: "supplement_2",
        tableName: "深淵之子出生表（2）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "學者", initialSkills: "學者1", baseStats: { technique: 6, body: 10, mind: 11 }, initialExp: 2500 },
          { dice: "5~6", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 11, body: 6, mind: 10 }, initialExp: 2500 },
          { dice: "7", name: "戰舞士", initialSkills: "戰舞士1 (バトルダンサー)", baseStats: { technique: 10, body: 8, mind: 9 }, initialExp: 2000 },
          { dice: "8~9", name: "森羅導師", initialSkills: "森羅導師1", baseStats: { technique: 7, body: 8, mind: 12 }, initialExp: 2000 },
          { dice: "10~12", name: "魔神使", initialSkills: "魔神使1", baseStats: { technique: 8, body: 6, mind: 13 }, initialExp: 2000 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "2d",
      B: "1d",
      C: "1d+6",
      D: "2d",
      E: "2d",
      F: "1d",
      note: "決定「技・體・心」後，B 與 F 為 1d，C 為 1d+6，其餘 A、D、E 皆為 2d。"
    }
  },

  // ================= 16. 慧人 =================
  {
    id: "highman",
    title: "慧人 (ハイマン)",
    source: "擴充規則書",
    impurity: 0,
    intro: [
      "在古代魔法文明時代，為了以魔術方式讓人類進化而誕生出的種族。原本被認為在魔動機文明時代已經滅絕，但以〈大破局〉為契機，保存於地下遺跡休眠狀態中的慧人們陸續甦醒，世代延續至今。正因這段經緯，慧人的存在極為稀少，且其卓越頭腦與高魔力令人矚目，對魔術師公會與冒險者而言是極為能幹的存在。",
      "肌膚與毛髮如雪般純白，雙瞳呈淡紅或藍色，身體某處與生俱來印有小型魔法陣，行使魔法時會為收束瑪那而發出微光。特徵為傲人的智力與高魔力，偶爾會以既視感的形式閃現前世記憶並化為深奧知識派上用場；對所有魔法使系技能皆具適性，相對地極不擅長肉搏戰。",
      "15歲視為成年，壽命僅約 30 年（在衰老之前，某天心臟便會突然停止而迎向死亡），「穢度」為 0 點。初期習得語言為「交易共通語」與「魔法文明語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［魔法之子］",
        desc: "所有魔力 +1 點。此外，當魔法行使判定擲出自動成功（6 ゾロ）時，該次行使魔法的「消耗 MP」變為「0」（包含各種擴大的消耗 MP 亦全部變為 0，魔法仍照常發揮效果）；若原本打算以〈魔晶石〉或使魔等代為消耗 MP，該次也不會被消耗。",
        upgrade: "【冒險者等級 6 級以上】魔法行使判定擲出自動失敗（1 ゾロ）時，消耗 MP 同樣變為「0」。\n【冒險者等級 11 級以上】所有魔力再 +1 點（合計 +2 點）。"
      },
      {
        name: "［既視感 (デジャヴ)］",
        desc: "1 天僅限 1 次，在嘗試進行「觀察判定組合」或「知識判定組合」的判定時，只要事前宣言，該次判定即可獲得 +2 加值修正。"
      }
    ],
    originTables: [
      {
        tableId: "supplement_1",
        tableName: "慧人出生表（1）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "妖精使", initialSkills: "妖精魔法師1", baseStats: { technique: 7, body: 6, mind: 14 }, initialExp: 2000 },
          { dice: "5~6", name: "學者", initialSkills: "學者1", baseStats: { technique: 7, body: 5, mind: 15 }, initialExp: 2500 },
          { dice: "7", name: "魔術師", initialSkills: "真語魔法師1", baseStats: { technique: 6, body: 7, mind: 14 }, initialExp: 2000 },
          { dice: "8~9", name: "操靈術師", initialSkills: "操靈魔法師1", baseStats: { technique: 7, body: 7, mind: 13 }, initialExp: 2000 },
          { dice: "10~12", name: "神官", initialSkills: "神官1", baseStats: { technique: 6, body: 8, mind: 13 }, initialExp: 2000 }
        ]
      },
      {
        tableId: "supplement_2",
        tableName: "慧人出生表（2）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "軍師", initialSkills: "軍師1 (ウォーリーダー)", baseStats: { technique: 9, body: 7, mind: 11 }, initialExp: 2500 },
          { dice: "5~6", name: "天地使", initialSkills: "天地使1 (ジオマンサー)", baseStats: { technique: 8, body: 7, mind: 12 }, initialExp: 2500 },
          { dice: "7", name: "森羅導師", initialSkills: "森羅導師1", baseStats: { technique: 6, body: 6, mind: 15 }, initialExp: 2000 },
          { dice: "8~9", name: "魔神使", initialSkills: "魔神使1", baseStats: { technique: 8, body: 6, mind: 13 }, initialExp: 2000 },
          { dice: "10~12", name: "吟遊詩人", initialSkills: "學者1 & 吟遊詩人1", baseStats: { technique: 5, body: 7, mind: 15 }, initialExp: 2000 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "2d",
      B: "1d",
      C: "2d",
      D: "1d",
      E: "1d",
      F: "1d",
      note: "決定「技・體・心」後，A 與 C 為 2d，其餘 B、D、E、F 皆為 1d。"
    }
  },

  // ================= 17. 螢石人 =================
  {
    id: "fluorite",
    title: "螢石人 (フロウライト)",
    source: "擴充規則書",
    impurity: 0,
    intro: [
      "放眼全世界也相當罕見、擁有礦石身體的種族。外型與人類極為相似，由高透明度礦物構成的身軀能像人類一樣滑順活動，姿態在多數人族眼中顯得十分夢幻。相當於頭部的部位會散發微弱光芒，這道光的閃爍與色調會隨螢石人的心情不斷變化，使他們能展現出令人難以想像是礦石的豐富表情；平時為了避免招惹無謂麻煩或過度好奇的視線，多數人會穿著覆蓋全身的長袍或斗篷，並以兜帽或帽子遮住臉龐。",
      "乍看之下宛如魔法生物，但他們是貨真價實的人族，也是擁有無「穢度」靈魂的存在。懷抱強烈求知欲並渴望與其他種族積極交流；雖然因礦物身軀而有許多與一般人族截然不同之處，但仍具備完整五感且能正常發聲（其運作原理至今仍未解明）。",
      "正如「行走的魔晶石」之稱，擁有極為優異的精神力與充沛 MP，具備極高的魔法使素養；同時也有人活用礦物身軀的硬度成為重戰士，但與硬度成反比的是身體較為脆裂，有時難以承受強烈衝擊或傷害。在地底以礦石狀態度過數年至數十年後，才現身於地表並覺醒自我，自此之後據信可活到約 400 歲左右。初期習得語言為「交易共通語」與「任意 1 種語言」的會話與讀文；選擇不可的技能為「增強師（エンハンサー）」。"
    ],
    traits: [
      {
        name: "［靈魂之輝］",
        desc: "以本人為中心照亮「2～3 區域（半徑 10m）」範圍的明亮光芒，點亮或熄滅皆可用輔助動作進行。"
      },
      {
        name: "［礦石的生命］",
        desc: "不需要飲食與呼吸，完全不會受到毒、疾病屬性的影響。同時，以此角色為對象的「藥草」、「藥水」、「藥品」分類道具完全無法發揮效果，也無法獲得「食事」的效果。行使魔法時可與其他種族一樣發聲（在水中無法發聲）。"
      },
      {
        name: "［晶石的身軀］",
        desc: "不會浮在水面上。此外，防護點常時 +2 點，MP 最大值 +15 點。",
        upgrade: "【冒險者等級 6 級以上】防護點再 +1 點（合計 +3 點），MP 最大值再 +15 點（合計 +30 點）。\n【冒險者等級 11 級以上】防護點再 +1 點（合計 +4 點），MP 最大值再 +15 點（合計 +45 點）。"
      }
    ],
    originTables: [
      {
        tableId: "supplement_1",
        tableName: "螢石人出生表（1）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "戰士", initialSkills: "戰士1", baseStats: { technique: 7, body: 3, mind: 9 }, initialExp: 2000 },
          { dice: "5~6", name: "魔術師", initialSkills: "真語魔法師1", baseStats: { technique: 7, body: 0, mind: 12 }, initialExp: 2000 },
          { dice: "7", name: "魔導師", initialSkills: "真語魔法師1 & 操靈魔法師1", baseStats: { technique: 6, body: 0, mind: 13 }, initialExp: 1000 },
          { dice: "8~9", name: "操靈術師", initialSkills: "操靈魔法師1", baseStats: { technique: 5, body: 1, mind: 13 }, initialExp: 2000 },
          { dice: "10~12", name: "學者", initialSkills: "學者1", baseStats: { technique: 7, body: 1, mind: 11 }, initialExp: 2500 }
        ]
      },
      {
        tableId: "supplement_2",
        tableName: "螢石人出生表（2）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "魔法戰士", initialSkills: "戰士1 & 真語魔法師1", baseStats: { technique: 7, body: 2, mind: 10 }, initialExp: 1000 },
          { dice: "5~6", name: "神官", initialSkills: "神官1", baseStats: { technique: 6, body: 3, mind: 10 }, initialExp: 2000 },
          { dice: "7", name: "妖精使", initialSkills: "妖精魔法師1", baseStats: { technique: 5, body: 1, mind: 13 }, initialExp: 2000 },
          { dice: "8~9", name: "森羅導師", initialSkills: "森羅導師1", baseStats: { technique: 5, body: 2, mind: 12 }, initialExp: 2000 },
          { dice: "10~12", name: "魔神使", initialSkills: "魔神使1", baseStats: { technique: 6, body: 1, mind: 12 }, initialExp: 2000 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "2d",
      B: "2d",
      C: "2d+6",
      D: "2d",
      E: "1d",
      F: "2d+6",
      note: "決定「技・體・心」後，E 為 1d，C 與 F 為 2d+6，其餘 A、B、D 皆為 2d。"
    }
  },
  // ================= 13. 血族 =================
  {
    id: "arv",
    title: "血族 (アルヴ)",
    source: "擴充規則書",
    impurity: 1,
    intro: [
      "以阿爾弗雷姆大陸北部為中心、棲息於各地的稀有種族。外貌特徵為如蠟般蒼白的肌膚、黑色的眼球，以及閃耀著金色或紅色的瞳孔；身高與人類無異，但多數體型纖細，具備優異的智力而生命力較為薄弱。由於其外貌、靈魂中帶有「穢度」以及特殊的生態，常被誤認為蠻族而遭到迫害，多數血族為了避免麻煩而盡量隱居生活，極為罕見。",
      "他們最大的特徵同時也是難點，在於必須吸取他人的「瑪那」才能維生。血族可從接觸的對象體內吸取瑪那，且每 1 週必須吸取 1 次（1 點）以上；因此難以完全遠離人煙獨居（無法從同族身上吸取），大多在能理解他們的村落或有伴侶的都市中低調生活。也因為這項種族特徵容易被誤解為蠻族，他們傾向盡可能隱藏真實身分度日。傳說他們是受星神哈露拉引導、由吸血鬼轉生而成的姿態，因此哈露拉信徒也為數眾多。",
      "與生俱來帶有 1 點「穢度」，15 歲視為成年，壽命約 250 年左右。初期習得語言為「交易共通語」與「地方語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［暗視］",
        desc: "在黑暗中也能像白天一樣視物。"
      },
      {
        name: "［吸精］",
        desc: "以「射程／形狀：接觸／-」，吸取「對象：1體」的瑪那化為己用（主動作）。此效果無需進行判定並視為「抵抗：必中」，對對象的 MP 造成「使用者的精神力加值 + 使用者的『穢度』」點的確定傷害，同時使使用者的 MP 回復與該適用傷害相同的數值。此效果 1 天最多只能使用與「精神力加值」相同的次數，且僅能對持有 MP 的「分類：人族（血族以外）」「分類：蠻族」角色使用，對其他對象無效。",
        upgrade: "【冒險者等級 6 級以上】［吸精］的「射程／形狀」變更為「1（10m）／起點指定」。\n【冒險者等級 11 級以上】對 MP 造成的確定傷害再 +2 點（變為「使用者的精神力加值 + 使用者的『穢度』+ 2」點）。"
      },
      {
        name: "［無法吸取瑪那的懲罰］",
        desc: "若血族角色在未吸取瑪那的狀態下經過 1 週，所有行為判定將受到 -4 懲罰修正，且無法透過睡眠回復 HP 與 MP；若維持該狀態再經過 1 週，便會衰弱死亡。只要能成功吸取哪怕 1 次瑪那，此狀態便會立即解除（吸取瑪那的對象無論是 PC 或 NPC 皆可）。"
      }
    ],
    originTables: [
      {
        tableId: "supplement_1",
        tableName: "血族出生表（1）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "密偵", initialSkills: "斥候1", baseStats: { technique: 12, body: 5, mind: 8 }, initialExp: 2500 },
          { dice: "5~6", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 12, body: 6, mind: 7 }, initialExp: 2500 },
          { dice: "7", name: "魔法使", initialSkills: "真語魔法師1", baseStats: { technique: 9, body: 5, mind: 11 }, initialExp: 2000 },
          { dice: "8~9", name: "神官", initialSkills: "神官1", baseStats: { technique: 10, body: 6, mind: 9 }, initialExp: 2000 },
          { dice: "10~12", name: "學者", initialSkills: "賢者1", baseStats: { technique: 10, body: 5, mind: 10 }, initialExp: 2500 }
        ]
      },
      {
        tableId: "supplement_2",
        tableName: "血族出生表（2）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "射手", initialSkills: "射手1", baseStats: { technique: 13, body: 4, mind: 8 }, initialExp: 2500 },
          { dice: "5~6", name: "拳鬥士", initialSkills: "拳鬥士1", baseStats: { technique: 11, body: 7, mind: 7 }, initialExp: 2000 },
          { dice: "7", name: "操靈術師", initialSkills: "操靈魔法師1", baseStats: { technique: 9, body: 4, mind: 12 }, initialExp: 2000 },
          { dice: "8~9", name: "魔神使", initialSkills: "魔神使1", baseStats: { technique: 9, body: 6, mind: 10 }, initialExp: 2000 },
          { dice: "10~12", name: "魔動機師", initialSkills: "魔動機師1", baseStats: { technique: 9, body: 7, mind: 9 }, initialExp: 2000 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "1d",
      B: "1d+3",
      C: "2d+3",
      D: "2d",
      E: "1d+6",
      F: "1d",
      note: "決定「技・體・心」後，A 與 F 為 1d，B 為 1d+3，C 為 2d+3，D 為 2d，E 為 1d+6。"
    }
  },

  // ================= 黑暗矮人 =================
  {
    id: "dark-dwarf",
    title: "黑暗矮人 (ダークドワーフ)",
    source: "擴充規則書",
    impurity: 0,
    intro: [
      "在神明戰爭時代背叛人族、向蠻族之王宣誓效忠的古老矮人們的末裔。然而他們的靈魂中並沒有「穢度」，本質上依然屬於人族。外貌與普通矮人相差無幾，但或許是長年生活於地下世界的緣故，肌膚呈現近乎透明的蒼白色，毛髮也多為白、銀或淡金等淺色系；另一方面，瞳色多為鮮明的紅色或黑色，且因瞳孔較大，依眼型或表情有時甚至看不見眼白。",
      "身材矮小且肌肉結實，男性蓄有鬍鬚，女性則與普通矮人相同，會在人類少女般的體格時停止成長。在蠻族社會中居於鍛造工匠地位的黑暗矮人，對於開發新武器與防具不遺餘力，因此也有人為了追求地下世界無法獲得的新知識與技術而來到地上。成為 PC 的黑暗矮人，是在地上與人族共同生活的過程中回想起自己身為人族之人；他們放棄返回地下世界，為了贏得人族的信賴而踏上冒險者之路。",
      "15 歲視為成年，壽命約 200 歲左右。初期習得語言為「交易共通語」、「矮人語」與「泛用蠻族語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［暗視］",
        desc: "在黑暗中也能像白天一樣視物。"
      },
      {
        name: "［黑炎的驅使者］",
        desc: "在武器、拳頭或箭彈等之上纏繞黑色火焰以增強傷害。使自身近戰攻擊或遠程攻擊所產生的 1 次物理傷害或魔法傷害轉為炎屬性，並使追加傷害 +3 點（此效果例外地對持有「○炎無效」或「劍之加護／炎身」的對象亦有效；若同時對複數對象造成傷害，則從中任選 1 體適用效果）。使用此效果需消耗輔助動作，每輪僅限 1 次，1 天合計最多使用 1 分鐘（6 輪），且每次使用需消耗 3 點 HP。",
        upgrade: "【冒險者等級 6 級以上】可將 HP 消耗改為 5 點，藉此使追加傷害再 +2 點（合計 +5 點）。\n【冒險者等級 11 級以上】可將 HP 消耗改為 10 點，藉此在獲得 6 級強化（傷害合計 +5 點）的基礎上，使適用傷害的對象在 10 秒（1 輪）期間內防護點 -2 點（最低 0）。"
      }
    ],
    originTables: [
      {
        tableId: "supplement_1",
        tableName: "黑暗矮人出生表（1）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "神官", initialSkills: "神官1", baseStats: { technique: 6, body: 10, mind: 10 }, initialExp: 2000 },
          { dice: "5~6", name: "拳鬥士", initialSkills: "拳鬥士1", baseStats: { technique: 8, body: 12, mind: 6 }, initialExp: 2000 },
          { dice: "7", name: "戰士", initialSkills: "戰士1", baseStats: { technique: 7, body: 11, mind: 8 }, initialExp: 2000 },
          { dice: "8~9", name: "魔動機師", initialSkills: "魔動機師1", baseStats: { technique: 8, body: 10, mind: 8 }, initialExp: 2000 },
          { dice: "10~12", name: "野伏", initialSkills: "遊俠1", baseStats: { technique: 9, body: 10, mind: 7 }, initialExp: 2500 }
        ]
      },
      {
        tableId: "supplement_2",
        tableName: "黑暗矮人出生表（2）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "騎手", initialSkills: "騎手1", baseStats: { technique: 8, body: 11, mind: 7 }, initialExp: 2500 },
          { dice: "5~6", name: "鍊金術師", initialSkills: "鍊金術師1", baseStats: { technique: 9, body: 9, mind: 8 }, initialExp: 2500 },
          { dice: "7", name: "戰舞士", initialSkills: "戰舞士1 (バトルダンサー)", baseStats: { technique: 9, body: 11, mind: 6 }, initialExp: 2000 },
          { dice: "8~9", name: "軍師", initialSkills: "軍師1 (ウォーリーダー)", baseStats: { technique: 8, body: 9, mind: 9 }, initialExp: 2500 },
          { dice: "10~12", name: "魔神使", initialSkills: "魔神使1", baseStats: { technique: 8, body: 8, mind: 10 }, initialExp: 2000 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "2d+6",
      B: "1d",
      C: "2d",
      D: "1d",
      E: "1d",
      F: "2d+6",
      note: "決定「技・體・心」後，A 與 F 為 2d+6，C 為 2d，其餘 B、D、E 皆為 1d。"
    }
  },

  // ================= 暗影 =================
  {
    id: "shadow",
    title: "暗影 (シャドウ)",
    source: "擴充規則書",
    impurity: 0,
    intro: [
      "原本主要棲息於阿爾弗雷姆大陸西方的雷澤爾多恩大陸之種族，成為 PC 的多半是從西方大陸漂流或渡海而來之人。正如其名，擁有宛如影子般的灰色肌膚，以及能夠看穿黑暗的 3 隻眼睛，容貌充滿神秘氣息；其眼瞳呈藍、綠、金等色澤，宛如貓眼般會隨光線變化，髮色多為銀髮或白髮，偶有黑髮。身高比人類略高，如鞭子般柔韌的四肢兼具靈巧與敏捷性，具備足以勝任隱密、密偵與暗殺者的優異能力。",
      "另一方面智力不算高、精神力也偏低，並不適合擔任魔法使；但額頭上閃耀的第三隻眼被認為擁有驅魔之力，因此對魔法的抗性高得驚人。自遠古以來便作為傭兵或暗殺者維生，極為重視契約，以一旦立下約定便絕不違背聞名。由於在阿爾弗雷姆大陸上是稀有種族，常被無知之人誤認為蠻族，因此很少定居，常可見他們以「流浪者」的身分為沒有戰鬥能力之人提供力量。",
      "15 歲視為成年，壽命約 100 年左右，天生「穢度」為 0 點。初期習得語言為「暗影語（シャドウ語）」與「交易共通語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［暗視］",
        desc: "在黑暗中也能像白天一樣視物。"
      },
      {
        name: "［月光的守護］",
        desc: "精神抵抗力常時 +4 點。",
        upgrade: "【冒險者等級 6 級以上】常時減輕 3 點所受到的毒、疾病、詛咒屬性物理・魔法傷害。\n【冒險者等級 11 級以上】精神抵抗力再 +2（合計 +6），且毒、疾病、詛咒屬性傷害再減輕 3 點（合計減輕 6 點）。"
      }
    ],
    originTables: [
      {
        tableId: "supplement_1",
        tableName: "暗影出生表（1）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "野伏", initialSkills: "遊俠1", baseStats: { technique: 15, body: 6, mind: 6 }, initialExp: 2500 },
          { dice: "5~6", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 17, body: 7, mind: 3 }, initialExp: 2500 },
          { dice: "7", name: "密偵", initialSkills: "斥候1", baseStats: { technique: 16, body: 7, mind: 4 }, initialExp: 2500 },
          { dice: "8~9", name: "拳鬥士", initialSkills: "拳鬥士1", baseStats: { technique: 14, body: 8, mind: 5 }, initialExp: 2000 },
          { dice: "10~12", name: "戰士", initialSkills: "戰士1", baseStats: { technique: 15, body: 9, mind: 3 }, initialExp: 2000 }
        ]
      },
      {
        tableId: "supplement_2",
        tableName: "暗影出生表（2）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "魔動機師", initialSkills: "魔動機師1", baseStats: { technique: 17, body: 5, mind: 5 }, initialExp: 2000 },
          { dice: "5~6", name: "射手", initialSkills: "射手1", baseStats: { technique: 18, body: 6, mind: 3 }, initialExp: 2500 },
          { dice: "7", name: "練體士", initialSkills: "練體士1", baseStats: { technique: 16, body: 6, mind: 5 }, initialExp: 2500 },
          { dice: "8~9", name: "鍊金術師", initialSkills: "鍊金術師1", baseStats: { technique: 14, body: 8, mind: 5 }, initialExp: 2500 },
          { dice: "10~12", name: "騎手", initialSkills: "騎手1", baseStats: { technique: 13, body: 7, mind: 7 }, initialExp: 2500 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "1d",
      B: "1d",
      C: "2d",
      D: "2d",
      E: "2d",
      F: "2d",
      note: "決定「技・體・心」後，A 與 B 為 1d，其餘 C、D、E、F 皆為 2d。"
    }
  },

  // ================= 旭日 =================
  {
    id: "soleil",
    title: "旭日 (ソレイユ)",
    source: "擴充規則書",
    impurity: 0,
    intro: [
      "主要棲息於西方雷澤爾多恩大陸的高大種族，在阿爾弗雷姆大陸極為罕見。身材高挑且擁有極為勻稱、厚實的肌肉美，俊男美女眾多；性格陽光積極、樂天開朗，容易與任何人打成一片。他們也被認為是太陽神提丹的眷屬，原本棲息於密林或群島海域等未開化之地，據信是出海捕魚漂流者才逐漸散布至世界各地。",
      "作為種族特徵，能讓自己的肉體瞬間發光以炫惑敵人雙眼，白天對睡眠具備高度抗性且在陽光下能回復 HP；相對地，一到夜晚便會立刻睡著。擁有極為優異的筋力，但智力與精神力相當貧弱，且或許是為了誇耀肉體，傾向不太穿戴鎧甲。他們的語言也是活用擺姿勢（Posing）的無聲語言，極具特色，並擁有在身上刺上太陽圖騰刺青的文化。",
      "15 歲視為成年，壽命據信約 300 年左右，「穢度」為 0 點。初期習得語言為「旭日語（ソレイユ語）」的會話與「交易共通語」的會話與讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［閃耀肉體］",
        desc: "以輔助動作使肉體發光，炫惑附近對象的眼睛或轉移其注意力。以「射程／形狀：接觸／-」選擇 1 體角色（或任意 1 個部位）為對象，使對象在 10 秒（1 輪）期間內命中力、迴避力、魔法行使判定受到 -2 懲罰修正（視為「抵抗：必中」，無視對象的知覺與智能皆會產生影響；但若使用此效果的角色裝備了〈金屬鎧〉分類防具，對象受到的懲罰修正則變為 -1）。此效果 1 天僅能使用 1 次。",
        upgrade: "【冒險者等級 6 級以上】此效果的範圍擴大為「1 區域（半徑 6m）／20」內的任意所有對象。\n【冒險者等級 11 級以上】此效果 1 天最多可使用 2 次。"
      },
      {
        name: "［太陽的再生］",
        desc: "沐浴陽光 10 分鐘即可回復「10」點 HP。此效果 1 天合計最多可使用 1 小時份（合計 60 點），以每 10 分鐘為單位使用。"
      },
      {
        name: "［太陽之子］",
        desc: "從早上 6 點至晚上 6 點（18 點）前夕為止，無論室內或室外，對精神效果屬性的生命・精神抵抗力判定獲得 +4 加值修正；相對地，從晚上 6 點至早上 6 點前夕為止，對精神效果屬性的生命・精神抵抗力判定受到 -4 懲罰修正。"
      }
    ],
    originTables: [
      {
        tableId: "supplement_1",
        tableName: "旭日出生表（1）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "神官", initialSkills: "神官1", baseStats: { technique: 9, body: 13, mind: 4 }, initialExp: 2000 },
          { dice: "5~6", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 12, body: 12, mind: 2 }, initialExp: 2500 },
          { dice: "7", name: "戰士", initialSkills: "戰士1", baseStats: { technique: 10, body: 15, mind: 1 }, initialExp: 2000 },
          { dice: "8~9", name: "拳鬥士", initialSkills: "拳鬥士1", baseStats: { technique: 12, body: 14, mind: 0 }, initialExp: 2000 },
          { dice: "10~12", name: "野伏", initialSkills: "遊俠1", baseStats: { technique: 10, body: 13, mind: 3 }, initialExp: 2500 }
        ]
      },
      {
        tableId: "supplement_2",
        tableName: "旭日出生表（2）",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "射手", initialSkills: "射手1", baseStats: { technique: 11, body: 14, mind: 1 }, initialExp: 2500 },
          { dice: "5~6", name: "騎手", initialSkills: "騎手1", baseStats: { technique: 11, body: 13, mind: 2 }, initialExp: 2500 },
          { dice: "7", name: "鍊金術師", initialSkills: "鍊金術師1", baseStats: { technique: 10, body: 11, mind: 5 }, initialExp: 2500 },
          { dice: "8~9", name: "趣味人", initialSkills: "吟遊詩人1", baseStats: { technique: 11, body: 11, mind: 4 }, initialExp: 2500 },
          { dice: "10~12", name: "斥候", initialSkills: "斥候1", baseStats: { technique: 12, body: 11, mind: 3 }, initialExp: 2500 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "1d",
      B: "2d",
      C: "1d+6",
      D: "2d",
      E: "1d",
      F: "2d",
      note: "決定「技・體・心」後，A 與 E 為 1d，C 為 1d+6，其餘 B、D、F 皆為 2d。"
    }
  },
  // ================= 霜晶人 =================
  {
    id: "sasquatch",
    title: "霜晶人 (サスカッチ)",
    source: "擴充規則書",
    impurity: 0,
    intro: [
      "在魔法文明時代於尼菲爾吉（ニーフェルギ）誕生的種族。由於靈魂中宿有與月神希恩（シーン）的「劍之誓約」，獲得了在寒冷環境下也易於活動的肉體，但同時對「穢度」的耐性比其他種族更低，且信仰神明時有著只能選擇月神的限制。",
      "體格多數筋肉隆起、比人類高大一至兩圈（平均身高女性為 2m、男性為 2m20cm）。最大特徵是身體關節處（多半在肩膀、前臂、小腿、背部）長有粗硬的體毛，毛色為白、灰、銀等如雪般的色彩；這些體毛是體內營養結晶化而成，可依自身意志硬化，因硬化後看起來宛如石英（Quartz），故被稱為意為「居於石英之下者」的薩斯卡奇（霜晶人）。",
      "對拳鬥士、闘學士（ヴァイタルスミス）等技能具備高度適性，屬於前衛取向的種族。壽命約 80 年，死後包含體毛在內的體表會完全結晶化而化為雕像；若是在壽命尚存的狀態下死亡，即使已成為結晶像，只要使用一定程度完整的頭部與脊椎，仍可依照一般規則進行蘇生。「穢度」為 0 點。初期習得語言為「尼菲爾吉特區語」的會話與讀文、「交易共通語」的會話與讀文，以及「神紀文明語」的讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［知識的偏重］",
        desc: "針對「分類：蠻族」的角色或其行為所進行的知識或觀察相關判定獲得 +2 加值修正（例如對蠻族的魔物知識判定、針對蠻族奇襲的危險感知判定、針對蠻族設置陷阱的探索判定與陷阱迴避判定等）。另一方面，針對「分類：魔動機」的角色或其行為所進行的知識、觀察相關判定則受到 -2 懲罰修正。"
      },
      {
        name: "［劍之誓約／月神］",
        desc: "嘗試從死亡中蘇生時，若結果會使「穢度」變為 2～4 點，則無論受到任何蘇生效果皆會無效化，無法復活（活著的狀態下「穢度」達到 2 點以上並不會因此死亡；達到 5 點以上時會不死者化這點與一般規則相同）。此外，因習得神官技能而決定信仰神明時，除了月神希恩以外無法選擇其他神明。"
      },
      {
        name: "［劍之誓約／雪白武裝］",
        desc: "以輔助動作或戰鬥準備消耗「3」點 HP，在接下來的 3 分鐘（18 輪）期間內防護點 +1，且自身所承受的水・冰屬性所有物理傷害、魔法傷害 -3 點。此效果每 10 秒（1 輪）僅能使用 1 次，且不可累積。",
        upgrade: "【冒險者等級 6 級以上】使用效果時額外消耗「3」點 HP（合計 6 點），可在效果持續期間內，除了原本效果外再使筋力加值 +2 點。\n【冒險者等級 11 級以上】此效果最多可同時累積 2 次份。"
      }
    ],
    originTables: [
      {
        tableId: "supplement_1",
        tableName: "霜晶人出生表",
        source: "擴充規則書",
        rows: [
          { dice: "2~5", name: "戰士", initialSkills: "戰士1", baseStats: { technique: 10, body: 12, mind: 5 }, initialExp: 2000 },
          { dice: "6~7", name: "闘學士", initialSkills: "闘學士1 (ヴァイタルスミス)", baseStats: { technique: 10, body: 10, mind: 7 }, initialExp: 2000 },
          { dice: "8~9", name: "神官", initialSkills: "神官1", baseStats: { technique: 8, body: 9, mind: 10 }, initialExp: 2000 },
          { dice: "10~12", name: "密偵", initialSkills: "斥候1", baseStats: { technique: 12, body: 8, mind: 7 }, initialExp: 2500 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "1d",
      B: "2d",
      C: "2d",
      D: "1d+6",
      E: "2d",
      F: "1d",
      note: "決定「技・體・心」後，A 與 F 為 1d，D 為 1d+6，其餘 B、C、E 皆為 2d。"
    }
  },

  // ================= 月雪民 =================
  {
    id: "lune",
    title: "月雪民 (リューン)",
    source: "擴充規則書",
    impurity: 0,
    intro: [
      "在魔法文明時代於尼菲爾吉（ニーフェルギ）誕生的種族。平均身高男性約 180cm、女性約 170cm，體型纖細且肉感不深，肌膚白皙並有著宛如淡雪般柔軟的觸感，因此無論男女皆給人中性且帶點神秘的印象。此外，月雪民從前臂至手部必定浮現出如雪結晶般的紋樣，紋樣呈寒色系（白～帶藍的色調），並以該處為中心全身籠罩著宛如月光般的淡淡寒色微光，因而被稱為意為「月下之雪」的リューン（月雪民）；加上雖有個人差異，但臉部或頸部浮現紋樣的例子也十分常見。",
      "這些紋樣在月雪民情緒高昂時會因血流而發出暖色光芒，進入名為「燃燒之雪（燃ゆる雪）」的狀態。平時月雪民體溫偏低、觸摸起來涼冰冰的，但處於「燃燒之雪」期間體溫會急遽上升、周圍升起水蒸氣，僅在此時會因思考敏銳化等因素連帶提升駕馭魔法的能力。對魔法使系技能具備適性，屬於後衛取向的種族。",
      "壽命約 80 年。臨終之際肉體會彷彿溶入空中般化作光粒消散，但手部與手臂上的紋樣會保持原形化作冰雕細工留在原地；這份冰雕細工擁有與人骨同等的強度，暴露於任何溫度下皆不會變化，對其使用蘇生手段即可復活該角色（但死亡經過 72 小時後連冰雕細工也會化作光粒消失，此後便無法再蘇生）。「穢度」為 0 點。初期習得語言為「尼菲爾吉特區語」的會話與讀文、「交易共通語」的會話與讀文，以及「神紀文明語」的讀文，無選擇不可的技能。"
    ],
    traits: [
      {
        name: "［月光之肌］",
        desc: "全身常時纏繞著會作用於所有觀測自身認知的靈性淡光，因此隱密判定受到 -4 懲罰修正（即使以衣物等遮蓋全身，此效果也不會消失）。另一方面，這道光無法作為照明使用。"
      },
      {
        name: "［劍之誓約／月神］",
        desc: "嘗試從死亡中蘇生時，若結果會使「穢度」變為 2～4 點，則無論受到任何蘇生效果皆會無效化，無法復活（活著的狀態下「穢度」達到 2 點以上並不會因此死亡；達到 5 點以上時會不死者化這點與一般規則相同）。此外，因習得神官技能而決定信仰神明時，除了月神希恩以外無法選擇其他神明。"
      },
      {
        name: "［劍之誓約／燃燒之雪］",
        desc: "以輔助動作消耗「2」點 HP，在接下來的 10 秒（1 輪）期間內魔法行使判定獲得 +1 加值修正，且自身所承受的水・冰屬性所有物理傷害、魔法傷害 -3 點。此效果不可累積，且 1 天之內累計最多只能使用 1 分鐘（6 輪）。",
        upgrade: "【冒險者等級 6 級以上】使用效果時額外消耗「3」點 HP（合計 5 點），可使效果變為 2 倍（魔法行使判定 +2、水・冰屬性承受傷害 -6）。\n【冒險者等級 11 級以上】1 天之內可使用此效果的時間變為累計 2 分鐘（12 輪）。"
      }
    ],
    originTables: [
      {
        tableId: "supplement_1",
        tableName: "月雪民出生表",
        source: "擴充規則書",
        rows: [
          { dice: "2~4", name: "射手", initialSkills: "射手1", baseStats: { technique: 10, body: 8, mind: 9 }, initialExp: 2500 },
          { dice: "5~6", name: "神官", initialSkills: "神官1", baseStats: { technique: 7, body: 9, mind: 11 }, initialExp: 2000 },
          { dice: "7", name: "闘學士", initialSkills: "闘學士1 (ヴァイタルスミス)", baseStats: { technique: 9, body: 9, mind: 9 }, initialExp: 2000 },
          { dice: "8~9", name: "魔法使", initialSkills: "咒詛魔法師1 (ウィッチ)", baseStats: { technique: 8, body: 7, mind: 12 }, initialExp: 2000 },
          { dice: "10~12", name: "輕戰士", initialSkills: "輕戰士1", baseStats: { technique: 10, body: 9, mind: 8 }, initialExp: 2500 }
        ]
      }
    ],
    baseStatsFormula: {
      technique: "依出生表決定",
      body: "依出生表決定",
      mind: "依出生表決定",
      A: "2d",
      B: "2d",
      C: "1d",
      D: "1d",
      E: "2d",
      F: "2d",
      note: "決定「技・體・心」後，C 與 D 為 1d，其餘 A、B、E、F 皆為 2d。"
    }
  }
  ];

// 將 racesData 轉換為 HTML 卡片的渲染函式
function renderRaceCards(dataList) {
  return dataList.map(race => {
    // 1. 渲染種族簡介
    const introHtml = race.intro
      .map(p => `<p class="leading-relaxed">${p}</p>`)
      .join("");

    // 2. 渲染種族特徵（含 Lv6 / Lv11 強化區塊）
    const traitsHtml = race.traits
      .map(trait => `
        <div class="bg-zinc-900/70 border border-zinc-800 rounded-lg p-3 space-y-2">
          <div class="font-bold text-amber-300 text-sm">${trait.name}</div>
          <p class="text-xs text-zinc-300 leading-relaxed whitespace-pre-line">${trait.desc}</p>
          ${trait.upgrade ? `
            <div class="mt-2 pt-2 border-t border-zinc-800/80 text-xs text-amber-200/90 bg-amber-500/5 rounded p-2 whitespace-pre-line">
              ${trait.upgrade}
            </div>
          ` : ""}
        </div>
      `)
      .join("");

    // 3. 渲染能力值決定表（A~F）
    const f = race.baseStatsFormula;
    const statsFormulaHtml = `
      <div class="bg-zinc-900/70 border border-zinc-800 rounded-lg p-3">
        <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-xs mb-2">
          <div class="bg-zinc-800/80 rounded p-1.5"><span class="text-zinc-400 block">A (靈巧)</span><span class="font-bold text-amber-300">${f.A}</span></div>
          <div class="bg-zinc-800/80 rounded p-1.5"><span class="text-zinc-400 block">B (敏捷)</span><span class="font-bold text-amber-300">${f.B}</span></div>
          <div class="bg-zinc-800/80 rounded p-1.5"><span class="text-zinc-400 block">C (筋力)</span><span class="font-bold text-amber-300">${f.C}</span></div>
          <div class="bg-zinc-800/80 rounded p-1.5"><span class="text-zinc-400 block">D (生命)</span><span class="font-bold text-amber-300">${f.D}</span></div>
          <div class="bg-zinc-800/80 rounded p-1.5"><span class="text-zinc-400 block">E (智力)</span><span class="font-bold text-amber-300">${f.E}</span></div>
          <div class="bg-zinc-800/80 rounded p-1.5"><span class="text-zinc-400 block">F (精神)</span><span class="font-bold text-amber-300">${f.F}</span></div>
        </div>
        ${f.note ? `<p class="text-[11px] text-zinc-400">${f.note}</p>` : ""}
      </div>
    `;

    // 4. 渲染出生表（支援多本規則書擴充）
    const originTablesHtml = race.originTables
      .map(table => `
        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs">
            <span class="font-semibold text-zinc-200">${table.tableName}</span>
            <span class="text-[11px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">${table.source}</span>
          </div>
          <div class="overflow-x-auto rounded-lg border border-zinc-800">
            <table class="w-full text-xs text-left border-collapse">
              <thead class="bg-zinc-900 text-zinc-400 border-b border-zinc-800">
                <tr>
                  <th class="py-2 px-2.5 w-14">2D</th>
                  <th class="py-2 px-2.5">出生</th>
                  <th class="py-2 px-2.5">初期所有技能</th>
                  <th class="py-2 px-2.5">基礎能力值 (技/體/心)</th>
                  <th class="py-2 px-2.5 text-right">初期經驗點</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-zinc-800/70 text-zinc-300">
                ${table.rows.map(row => `
                  <tr class="hover:bg-zinc-800/40">
                    <td class="py-1.5 px-2.5 font-mono text-amber-400">${row.dice}</td>
                    <td class="py-1.5 px-2.5 font-medium text-zinc-100">${row.name}</td>
                    <td class="py-1.5 px-2.5">${row.initialSkills}</td>
                    <td class="py-1.5 px-2.5 font-mono">
                      技 ${row.baseStats.technique} / 體 ${row.baseStats.body} / 心 ${row.baseStats.mind}
                    </td>
                    <td class="py-1.5 px-2.5 text-right font-mono text-amber-300">${row.initialExp.toLocaleString()} 點</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `)
      .join("");

    // 組裝整張 .race-card（id 自動加上 "race-" 前綴以對應 jumpToRaceAnchor）
    return `
      <div id="race-${race.id}" class="race-card space-y-4">
        <div class="race-card-header">
          <div class="flex items-center gap-2.5">
            <h3 class="race-card-title">${race.title}</h3>
            <span class="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">
              穢度 ${race.impurity}
            </span>
          </div>
          <span class="text-xs text-zinc-400">${race.source}</span>
        </div>

        <!-- 種族簡介 -->
        <div class="text-sm text-zinc-300 space-y-1.5">
          ${introHtml}
        </div>

        <!-- 種族特徵 -->
        <div class="space-y-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-zinc-400">種族特徵與強化</h4>
          ${traitsHtml}
        </div>

        <!-- 能力值決定表 -->
        <div class="space-y-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-zinc-400">能力值決定表</h4>
          ${statsFormulaHtml}
        </div>

        <!-- 出生表 -->
        <div class="space-y-3">
          <h4 class="text-xs font-bold uppercase tracking-wider text-zinc-400">出生表</h4>
          ${originTablesHtml}
        </div>
      </div>
    `;
  }).join("");
}

export const racesContent = `
<div class="space-y-4 pt-1">
    <!-- 頁頭標題卡片 -->
    <div class="bg-zinc-900/90 border border-amber-500/30 rounded-xl p-5 shadow-lg">
        <div class="flex items-center gap-3 mb-2">
            <div class="p-2.5 bg-amber-500/10 rounded-lg text-amber-400">
                <i class="fa-solid fa-users text-2xl"></i>
            </div>
            <div>
                <h2 class="text-xl font-bold text-amber-400 tracking-wider">SW2.5 種族資料 (Race Information)</h2>
                <p class="text-xs text-zinc-400">提供拉克希雅世界各種族的初期能力、出身表、種族特徵與語言說明。</p>
            </div>
        </div>
    </div>

    <!-- 種族快捷跳轉按鈕列（套用 .race-nav-bar 與 .race-nav-btn） -->
<div class="race-nav-bar bg-zinc-900/90 border border-zinc-800 rounded-xl p-3 shadow-md">
  <div class="race-nav-bar bg-zinc-900/90 border border-zinc-800 rounded-xl p-3 shadow-md">
        <button<div class="race-nav-bar bg-zinc-900/90 border border-zinc-800 rounded-xl p-3 shadow-md">
        <button type="button" onclick="jumpToRaceAnchor('race-human')" class="race-nav-btn">人類</button>
        <button type="button" onclick="jumpToRaceAnchor('race-elf')" class="race-nav-btn">精靈</button>
        <button type="button" onclick="jumpToRaceAnchor('race-dwarf')" class="race-nav-btn">矮人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-tabbit')" class="race-nav-btn">塔彼特</button>
        <button type="button" onclick="jumpToRaceAnchor('race-runefolk')" class="race-nav-btn">符民</button>
        <button type="button" onclick="jumpToRaceAnchor('race-nightmare')" class="race-nav-btn">夢魘</button>
        <button type="button" onclick="jumpToRaceAnchor('race-lycanth')" class="race-nav-btn">獸化人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-dragon-kin')" class="race-nav-btn">龍人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-grassrunner')" class="race-nav-btn">草原妖精</button>
        <button type="button" onclick="jumpToRaceAnchor('race-dryad-kin')" class="race-nav-btn">樹精靈</button>
        <button type="button" onclick="jumpToRaceAnchor('race-demon-hybrid')" class="race-nav-btn">半魔人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-leprechaun')" class="race-nav-btn">矮精靈</button>
        <button type="button" onclick="jumpToRaceAnchor('race-arv')" class="race-nav-btn">血族</button>
        <button type="button" onclick="jumpToRaceAnchor('race-spriggan')" class="race-nav-btn">守護者</button>
        <button type="button" onclick="jumpToRaceAnchor('race-abyss-born')" class="race-nav-btn">深淵之子</button>
        <button type="button" onclick="jumpToRaceAnchor('race-highman')" class="race-nav-btn">慧人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-fluorite')" class="race-nav-btn">螢石人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-dark-dwarf')" class="race-nav-btn">黑暗矮人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-shadow')" class="race-nav-btn">暗影</button>
        <button type="button" onclick="jumpToRaceAnchor('race-soleil')" class="race-nav-btn">旭日</button>
        <button type="button" onclick="jumpToRaceAnchor('race-sasquatch')" class="race-nav-btn">霜晶人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-lune')" class="race-nav-btn">月雪民</button>
    </div>
    </div>
    </div>

    <!-- 自動渲染所有 racesData 的種族卡片 -->
    ${renderRaceCards(racesData)}
</div>
`;