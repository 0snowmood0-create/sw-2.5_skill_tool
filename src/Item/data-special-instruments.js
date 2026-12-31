// SW2.5 特殊樂器資料集 (統一格式版，共 13 筆 - 已校對符號與格式)
export const specialInstrumentsData = [
  {
    name: "鈸盾",
    nameJp: "シンバルシールド",
    isMagic: false,
    category: "特殊樂器",
    subCategory: "武具兼樂器",
    rank: "A",
    usage: "1H",
    price: "1,020 G",
    reputation: null,
    era: "-",
    shape: "-",
    summary: "當成盾使用時生成 ⤴ 或 ⤵ 樂素 1 個（演奏判定 -4）",
    effect: "當成盾使用時可生成 ⤴（迴避成功）或 ⤵（迴避失敗）1 個，演奏判定 -4。",
    specs: {
      weaponOrArmorType: "盾A",
      attribute: "-"
    }
  },
  {
    name: "巴拉沙鈴",
    nameJp: "バラスマラカ",
    isMagic: false,
    category: "特殊樂器",
    subCategory: "武具兼樂器",
    rank: "A",
    usage: "1H",
    price: "1,360 G",
    reputation: null,
    era: "-",
    shape: "-",
    summary: "當成武器使用時生成 ⤴ 或 ⤵ 樂素 1 個（演奏判定 -4）",
    effect: "當成武器使用時可生成 ⤴（命中成功）或 ⤵（命中失敗）1 個，演奏判定 -4。",
    specs: {
      weaponOrArmorType: "釘頭鎚A",
      attribute: "-"
    }
  },
  {
    name: "打擊鏈球",
    nameJp: "パーカッションフレイル",
    isMagic: false,
    category: "特殊樂器",
    subCategory: "武具兼樂器",
    rank: "A",
    usage: "1H",
    price: "1,380 G",
    reputation: null,
    era: "-",
    shape: "-",
    summary: "當成武器使用時生成 ⤴ 或 ⤵ 樂素 1 個（演奏判定 -4）",
    effect: "當成武器使用時可生成 ⤴（命中成功）或 ⤵（命中失敗）1 個，演奏判定 -4。",
    specs: {
      weaponOrArmorType: "連枷A",
      attribute: "-"
    }
  },
  {
    name: "弦弓",
    nameJp: "ストリングボウ",
    isMagic: false,
    category: "特殊樂器",
    subCategory: "武具兼樂器",
    rank: "A",
    usage: "2H",
    price: "1,880 G",
    reputation: null,
    era: "-",
    shape: "-",
    summary: "當成武器使用時可生成 ♡ 樂素 1 個",
    effect: "當成武器使用時可生成 ♡ 1 個。",
    specs: {
      weaponOrArmorType: "十字弓A",
      attribute: "-"
    }
  },
  {
    name: "閃耀魯特琴",
    nameJp: "煌めくリュート",
    isMagic: true,
    category: "特殊樂器",
    subCategory: "魔法樂器",
    rank: "-",
    usage: "2H",
    price: "3,600 G",
    reputation: 12,
    era: "現在",
    shape: "琴身鑲嵌精緻金屬裝飾與寶石的魯特琴",
    summary: "消耗 HP 或 MP 可額外生成或轉換樂素（《Age of Relic》擴充）",
    effect: "以輔助動作宣告，在演奏咒歌生成樂素時可額外生成 1 個任意樂素，或將生成的其中 1 個樂素轉換為其他任意樂素（每次演奏限用 1 次）。",
    specs: {
      weaponOrArmorType: "-",
      attribute: "魔法樂器"
    }
  },
  {
    name: "樂素之魯特琴",
    nameJp: "楽素のリュート",
    isMagic: true,
    category: "特殊樂器",
    subCategory: "魔法樂器",
    rank: "-",
    usage: "2H",
    price: "9,200 G",
    reputation: null,
    era: "-",
    shape: "-",
    summary: "減免 1 個咒歌條件或終律必要的樂素",
    effect: "減少 1 個咒歌的條件或終律必要的樂素，有三種分別對應三種樂素。",
    specs: {
      weaponOrArmorType: "-",
      attribute: "魔法武具"
    }
  },
  {
    name: "音擊之華",
    nameJp: "フィスタロッサム",
    isMagic: true,
    category: "特殊樂器",
    subCategory: "魔法樂器",
    rank: "A",
    usage: "1H",
    price: "16,100 G",
    reputation: null,
    era: "-",
    shape: "-",
    summary: "使精神效果屬性咒歌對魔動機角色產生效果",
    effect: "當作樂器演奏可使『精神效果屬性』或『精神效果屬性(弱)』的咒歌對魔動機角色產生效果。",
    specs: {
      weaponOrArmorType: "杖A",
      attribute: "魔法武具"
    }
  },
  {
    name: "音樂貝殼",
    nameJp: "ミュージックシェル",
    isMagic: true,
    category: "特殊樂器",
    subCategory: "魔法樂器",
    rank: "-",
    usage: "2H",
    price: "16,900 G",
    reputation: null,
    era: "-",
    shape: "-",
    summary: "可追加 1 個生成的樂素",
    effect: "可追加 1 個生成的樂素。",
    specs: {
      weaponOrArmorType: "-",
      attribute: "魔法武具"
    }
  },
  {
    name: "魔鳴樂器",
    nameJp: "魔鳴楽器",
    isMagic: true,
    category: "特殊樂器",
    subCategory: "特殊樂器（魔鳴樂器）",
    rank: "-",
    usage: "-",
    price: "200 G～",
    reputation: 0,
    era: "魔動機文明",
    shape: "各式各樣",
    summary: "演奏每輪需要消耗 1 點 MP",
    effect: "這類樂器每 10 秒（1 輪）（若在戰鬥中則於行動順序開始時）必須消耗「1」點 MP 才能進行演奏。",
    specs: {
      weaponOrArmorType: "-",
      attribute: "魔鳴樂器"
    }
  },
  {
    name: "吶喊弦琴",
    nameJp: "叫びのストリング",
    isMagic: true,
    category: "特殊樂器",
    subCategory: "特殊樂器（魔鳴樂器）",
    rank: "-",
    usage: "2H",
    price: "3,000 G",
    reputation: 10,
    era: "魔動機文明",
    shape: "附有共鳴箱與琴頸、張有琴弦的撥弦樂器",
    summary: "對應樂素 [⤴]：咒歌・終律達成值 +1，追加消耗 MP 終律威力 +10",
    effect: "每 10 秒（1 輪）（戰鬥中為行動順序開始時）必須消耗「1」點 MP 才能演奏。\n・演奏基礎樂素或追加樂素包含「⤴」的咒歌，以及消耗「⤴」的終律時，演奏判定獲得 +1 獎勵修正。\n・演奏上述終律時，額外追加消耗「6」點 MP，可使威力 +10。",
    specs: {
      weaponOrArmorType: "-",
      attribute: "魔鳴樂器（⤴）"
    }
  },
  {
    name: "安寧鍵琴",
    nameJp: "安らぎのクラヴィア",
    isMagic: true,
    category: "特殊樂器",
    subCategory: "特殊樂器（魔鳴樂器）",
    rank: "-",
    usage: "2H",
    price: "3,000 G",
    reputation: 10,
    era: "魔動機文明",
    shape: "可隨身攜帶尺寸的鍵盤樂器",
    summary: "對應樂素 [⤵]：咒歌・終律達成值 +1，追加消耗 MP 終律威力 +10",
    effect: "每 10 秒（1 輪）（戰鬥中為行動順序開始時）必須消耗「1」點 MP 才能演奏。\n・演奏基礎樂素或追加樂素包含「⤵」的咒歌，以及消耗「⤵」的終律時，演奏判定獲得 +1 獎勵修正。\n・演奏上述終律時，額外追加消耗「6」點 MP，可使威力 +10。",
    specs: {
      weaponOrArmorType: "-",
      attribute: "魔鳴樂器（⤵）"
    }
  },
  {
    name: "靈感音棒",
    nameJp: "霊びのロッド",
    isMagic: true,
    category: "特殊樂器",
    subCategory: "特殊樂器（魔鳴樂器）",
    rank: "-",
    usage: "2H",
    price: "3,000 G",
    reputation: 10,
    era: "魔動機文明",
    shape: "伸出水平與垂直兩根天線的魔動機，能呼應揮動雙手的動作發出樂音",
    summary: "對應樂素 [♡]：咒歌・終律達成值 +1，追加消耗 MP 終律威力 +10",
    effect: "每 10 秒（1 輪）（戰鬥中為行動順序開始時）必須消耗「1」點 MP 才能演奏。\n・演奏基礎樂素或追加樂素包含「♡」的咒歌，以及消耗「♡」的終律時，演奏判定獲得 +1 獎勵修正。\n・演奏上述終律時，額外追加消耗「6」點 MP，可使威力 +10。",
    specs: {
      weaponOrArmorType: "-",
      attribute: "魔鳴樂器（♡）"
    }
  },
  {
    name: "重疊管笛",
    nameJp: "重なりのパイプ",
    isMagic: true,
    category: "特殊樂器",
    subCategory: "特殊樂器（魔鳴樂器）",
    rank: "-",
    usage: "2H",
    price: "5,000 G",
    reputation: 11,
    era: "魔動機文明",
    shape: "將多根細管束在一起的樂器",
    summary: "所有咒歌・終律達成值 +1，追加消耗 MP 終律威力 +10，不可使用歌唱效果",
    effect: "每 10 秒（1 輪）（戰鬥中為行動順序開始時）必須消耗「2」點 MP 才能演奏。\n・演奏所有咒歌以及終律時，演奏判定皆獲得 +1 獎勵修正。\n・演奏終律時，額外追加消耗「6」點 MP，可使威力 +10。\n※ 需用嘴向管內吹氣演奏，因此在演奏咒歌時無法使用「歌唱效果」。",
    specs: {
      weaponOrArmorType: "-",
      attribute: "魔鳴樂器（全樂素）"
    }
  }
];