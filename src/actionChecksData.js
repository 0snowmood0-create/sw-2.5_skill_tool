// actionChecksData.js
// SW2.5 行為判定完整規則資料（已對齊角色卡技能名稱與別名）

export const ACTION_CHECK_GROUPS = [
    { id: 'all', label: '全部判定' },
    { id: 'dex', label: '器用度 (DEX)' },
    { id: 'agi', label: '敏捷度 (AGI)' },
    { id: 'int', label: '智力 (INT)' },
    { id: 'vit', label: '生命力 (VIT)' },
    { id: 'mnd', label: '精神力 (MND)' },
    { id: 'adv', label: '冒險者判定' }
  ];
  
  // 角色卡技能名稱別名映射
  export const SKILL_ALIAS_MAP = {
    '賢者': ['學者', '賢者'],
    '騎手': ['騎士', '騎手', '騎藝'],
    '斥候': ['斥候'],
    '遊俠': ['遊俠'],
    '吟遊詩人': ['吟遊詩人'],
    '鍊金術師': ['煉金術師', '鍊金術師', '賦術師'],
    '戰士系': ['戰士', '輕戰士', '拳鬥士', '舞鬥士', '射手', '闘學士'],
    '迴避系': ['戰士', '輕戰士', '拳鬥士', '舞鬥士', '闘學士'],
    '法師系': [
      '真語魔法', '操靈魔法', '神聖魔法', '魔動機術', '妖精魔法',
      '深智魔法', '奈落魔法', '祕奧魔法', '咒詛魔法', '召異魔法', '森羅魔法',
      '魔術師', '操靈術師', '神官', '魔動機師', '妖精使',
      '深智魔導師', '奈落魔導師', '咒法師', '德魯伊', '召異魔導士', '典籍魔導士'
    ]
  };
  
  export const ACTION_CHECKS_DATA = [
    // ==================== 器用度加值 (DEX) ====================
    {
      id: 'conceal',
      name: '隱蔽判定',
      stat: 'dex',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 器用度加值',
      time: '1 分鐘（6 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '掩飾自己或同伴留下的痕跡，或隱藏物品、入口。多半與探索判定或異常感知判定進行達成值比較。'
    },
    {
      id: 'first_aid',
      name: '急救處置判定',
      stat: 'dex',
      skills: ['遊俠', '騎手'],
      formulaText: '遊俠 or 騎手 + 器用度加值',
      time: '10 分鐘（60 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '喚醒 HP 降至 0 以下而昏厥的角色。目標值為「目前 HP 絕對值」。成功則以 HP 1 醒來；失敗維持原狀，且因經過 10 分鐘須進行生死判定。'
    },
    {
      id: 'disarm',
      name: '解除判定',
      stat: 'dex',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 器用度加值',
      time: '1 分鐘（6 回合）',
      naturalOnly: true,
      metalPenalty: 0,
      desc: '無正規鑰匙開鎖，或解除機關與陷阱。遊俠僅限自然環境中利用自然物製作的陷阱；機械類須以斥候進行，無〈斥候用工具〉時 -4。'
    },
    {
      id: 'pickpocket',
      name: '扒竊判定',
      stat: 'dex',
      skills: ['斥候'],
      formulaText: '斥候 + 器用度加值',
      time: '10 秒（1 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '不被察覺地偷取物品或所持金。原則上與對方的危險感知判定比較達成值；失敗則未得手且暴露。'
    },
    {
      id: 'disguise',
      name: '偽裝判定',
      stat: 'dex',
      skills: ['斥候'],
      formulaText: '斥候 + 器用度加值',
      time: '10 分鐘（60 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '透過化妝或服裝掩飾真實身分，或冒充特定他人。替其他角色偽裝時，達成值 -4。'
    },
    {
      id: 'accuracy',
      name: '命中力判定',
      stat: 'dex',
      skills: ['戰士系'],
      formulaText: '戰士系技能 + 器用度加值',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '以武器攻擊時的判定。與攻擊目標的「迴避力判定」比較達成值，攻擊方為主動側。'
    },
    {
      id: 'set_trap',
      name: '陷阱設置判定',
      stat: 'dex',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 器用度加值',
      time: '10 分鐘（60 回合）',
      naturalOnly: true,
      metalPenalty: 0,
      desc: '設置陷阱。除自動失敗外皆成功；後續作為被動側與探索／陷阱迴避／解除判定比較。遊俠僅限自然環境自然物；機械陷阱無〈斥候用工具〉時 -4。'
    },
  
    // ==================== 敏捷度加值 (AGI) ====================
    {
      id: 'breakfall',
      name: '受身判定',
      stat: 'agi',
      skills: ['斥候', '遊俠', '騎手'],
      formulaText: '斥候 or 遊俠 or 騎手 + 敏捷度加值',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: -4,
      desc: '減輕跌落或掉入陷阱時的落下傷害。直接以達成值減免傷害（可減至 0）。雙 6 適用 +5 規則；金屬鎧 -4（負數視為 0）。'
    },
    {
      id: 'stealth',
      name: '隱密判定',
      stat: 'agi',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 敏捷度加值',
      time: '1 分鐘（6 回合）＊',
      naturalOnly: false,
      metalPenalty: -4,
      desc: '躲入掩蔽或保持隱匿移動。裝備〈金屬鎧〉時 -4。＊若突發遭遇無法確保 1 分鐘準備，受 -2 仍可執行。'
    },
    {
      id: 'evasion',
      name: '迴避力判定',
      stat: 'agi',
      skills: ['迴避系'],
      formulaText: '迴避系技能 + 敏捷度加值',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '閃避武器攻擊的判定。與攻擊者的「命中力判定」比較達成值，迴避方為被動側。'
    },
    {
      id: 'acrobatics',
      name: '輕業判定',
      stat: 'agi',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 敏捷度加值',
      time: '1 分鐘（6 回合）',
      naturalOnly: false,
      metalPenalty: -4,
      desc: '在立足點不良處靈活移動。成功 1 次移動約 1 分鐘距離；失敗會倒地或跌落。裝備〈金屬鎧〉時 -4。'
    },
    {
      id: 'riding',
      name: '騎乘判定',
      stat: 'agi',
      skills: ['騎手'],
      formulaText: '騎手 + 敏捷度加值',
      time: '1 分鐘（6 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '操控騎獸應對衝下陡坡、過獨木橋、閃避落石、懸崖急停等高風險狀況。成功 1 次安全移動 1 分鐘。'
    },
    {
      id: 'initiative',
      name: '先制判定',
      stat: 'agi',
      skills: ['斥候'],
      formulaText: '先制力（斥候 + 敏捷度加值）',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      noCritAutoSuccess: true,
      desc: '戰鬥開始處理判定。PC 任一人成功即取得先攻。特例：雙 6 不算自動成功（僅視為出目 12，無 +5 規則）；雙 1 仍為自動失敗。'
    },
    {
      id: 'climb_skill',
      name: '登攀判定（技能）',
      stat: 'agi',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 敏捷度加值',
      time: '1 分鐘（6 回合）',
      naturalOnly: false,
      metalPenalty: -4,
      desc: '攀爬牆壁或懸崖。除基準值外，修正表與失敗墜落處理同冒險者判定的「登攀判定」（每 +5m -2、無抓握 -4、繩索攀爬 -4、金屬鎧 -4、強風 -2、輕裝 +2、繩索輔助 +2）。'
    },
    {
      id: 'tailing',
      name: '尾行判定',
      stat: 'agi',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 敏捷度加值',
      time: '10 分鐘（60 回合）',
      naturalOnly: false,
      metalPenalty: -4,
      desc: '不被察覺地跟隨目標。基本與對方的危險感知判定比較達成值；失敗會被發現或被甩掉。裝備〈金屬鎧〉時 -4。'
    },
  
    // ==================== 智力加值 (INT) ====================
    {
      id: 'tracking',
      name: '足跡追蹤判定',
      stat: 'int',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 智力加值',
      time: '1 分鐘（6 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '發現足跡等痕跡，並判斷留下的時間與前進方向。'
    },
    {
      id: 'sense_anomaly',
      name: '異常感知判定',
      stat: 'int',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 智力加值',
      time: '一瞬間',
      naturalOnly: true,
      metalPenalty: 0,
      desc: '察覺異常或不自然之處。由 GM 指示，原則上目標值為「探索判定目標值 +4」。遊俠僅限自然環境。'
    },
    {
      id: 'gather_info',
      name: '打聽情報判定',
      stat: 'int',
      skills: ['冒險者'],
      formulaText: '任意技能 + 智力加值',
      time: '1 小時',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '運用社會立場接觸不特定 NPC 取得線索。實際使用技能由 GM 依情報來源決定。'
    },
    {
      id: 'listen',
      name: '竊聽判定',
      stat: 'int',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 智力加值',
      time: '10 秒（1 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '聆聽牆後或遠處的說話聲與聲響。成功一次後，只要音量無明顯變化即可持續聽取。'
    },
    {
      id: 'sense_danger',
      name: '危險感知判定',
      stat: 'int',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 智力加值',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '在危險逼近瞬間察覺；失敗則危險立即生效。由 GM 指示，原則上目標值為「探索判定目標值 +4」。'
    },
    {
      id: 'insight',
      name: '見識判定',
      stat: 'int',
      skills: ['賢者', '吟遊詩人', '鍊金術師'],
      formulaText: '賢者 or 吟遊詩人 or 鍊金術師 + 智力加值',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '判斷是否具備一般知識。失敗表示沒有知識，或模糊想不起來。'
    },
    {
      id: 'hide_weakness',
      name: '弱點隱蔽判定',
      stat: 'int',
      skills: ['騎手'],
      formulaText: '騎手 + 智力加值',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '避免騎獸弱點被敵人知曉的判定。'
    },
    {
      id: 'search',
      name: '探索判定',
      stat: 'int',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 智力加值',
      time: '10 分鐘（60 回合）',
      naturalOnly: true,
      metalPenalty: 0,
      desc: '主動尋找並發現陷阱、暗門與隱藏物品。遊俠僅限自然環境。'
    },
    {
      id: 'mapping',
      name: '地圖製作判定',
      stat: 'int',
      skills: ['斥候', '遊俠', '賢者', '騎手'],
      formulaText: '斥候 or 遊俠 or 賢者 or 騎手 + 智力加值',
      time: '10 分鐘（60 回合）',
      naturalOnly: true,
      metalPenalty: 0,
      desc: '依已探索區域繪製地圖／略圖。遊俠僅限自然環境。'
    },
    {
      id: 'weather',
      name: '天候預測判定',
      stat: 'int',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 智力加值',
      time: '1 分鐘（6 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '由雲向、風向與溼氣預測天氣。劇烈變化或未來約 1 小時較易預測，超過 1 天則困難。'
    },
    {
      id: 'disease_lore',
      name: '疾病知識判定',
      stat: 'int',
      skills: ['遊俠', '賢者'],
      formulaText: '遊俠 or 賢者 + 智力加值',
      time: '10 分鐘（60 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '從患者狀態判斷病名、病程與治療法。承受 -4 懲罰修正時可改為「一瞬間」。'
    },
    {
      id: 'alchemy_check',
      name: '賦術判定',
      stat: 'int',
      skills: ['鍊金術師'],
      formulaText: '鍊金術師 + 智力加值',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '使用賦術時的判定，用法近似魔法行使；目標可做精神抵抗力判定比較達成值以減輕效果。'
    },
    {
      id: 'literature',
      name: '文獻判定',
      stat: 'int',
      skills: ['賢者', '鍊金術師'],
      formulaText: '賢者 or 鍊金術師 + 智力加值',
      time: '10 分鐘（60 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '從文獻中找出所需記載，或從多本書籍中檢索合適資料。'
    },
    {
      id: 'civ_identify',
      name: '文明鑑定判定',
      stat: 'int',
      skills: ['賢者'],
      formulaText: '賢者 + 智力加值',
      time: '10 分鐘（60 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '由材質與構造判別屬於神紀／古代魔法／魔動機／現在文明；達成值高可進一步判別時代。'
    },
    {
      id: 'treasure_id',
      name: '寶物鑑定判定',
      stat: 'int',
      skills: ['斥候', '賢者'],
      formulaText: '斥候 or 賢者 + 智力加值',
      time: '10 分鐘（60 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '調查物品用途與效果；斥候僅能得知價值（基本交易價格）。承受 -4 懲罰修正時可改為「一瞬間」。'
    },
    {
      id: 'spellcasting',
      name: '魔法行使判定',
      stat: 'int',
      skills: ['法師系'],
      formulaText: '魔力（法師系技能 + 智力加值）',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '行使魔法的判定。「魔力」依各法師系技能分別計算。'
    },
    {
      id: 'monster_lore',
      name: '魔物知識判定',
      stat: 'int',
      skills: ['賢者', '騎手'],
      formulaText: '賢者 or 騎手 + 智力加值',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '判斷是否擁有遭遇魔物知識的判定。'
    },
    {
      id: 'pharmacy',
      name: '藥品學判定',
      stat: 'int',
      skills: ['遊俠', '賢者', '鍊金術師'],
      formulaText: '遊俠 or 賢者 or 鍊金術師 + 智力加值',
      time: '1 分鐘（6 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '鑑定藥草、藥品效果，或判別飲食是否混入毒物／藥品；發現毒物時也會知道解毒法。'
    },
    {
      id: 'trap_evade',
      name: '陷阱迴避判定',
      stat: 'int',
      skills: ['斥候', '遊俠'],
      formulaText: '斥候 or 遊俠 + 智力加值',
      time: '一瞬間',
      naturalOnly: true,
      metalPenalty: 0,
      desc: '在觸發陷阱前察覺其存在。由 GM 指示，原則上目標值為「探索判定目標值 +4」。遊俠僅限自然環境。'
    },
  
    // ==================== 生命力 / 精神力 (VIT / MND) ====================
    {
      id: 'death_check',
      name: '生死判定',
      stat: 'vit',
      skills: ['冒險者'],
      formulaText: '冒險者等級 + 生命力加值',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      desc: 'HP 降至 0 以下時進行，目標值為目前 HP 絕對值。成功則昏厥但生存；失敗則死亡。雙 6 特例：HP 恢復為 1 並脫離昏厥。'
    },
    {
      id: 'life_resist',
      name: '生命抵抗力判定',
      stat: 'vit',
      skills: ['冒險者'],
      formulaText: '冒險者等級 + 生命力加值',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '對抗毒、疾病等效果；多半以達成值比較，生命抵抗力判定為被動側。'
    },
    {
      id: 'performance',
      name: '演奏判定',
      stat: 'mnd',
      skills: ['吟遊詩人'],
      formulaText: '奏力（吟遊詩人 + 精神力加值）',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '吟遊詩人執行特殊效果演奏的判定。'
    },
    {
      id: 'mind_resist',
      name: '精神抵抗力判定',
      stat: 'mnd',
      skills: ['冒險者'],
      formulaText: '冒險者等級 + 精神力加值',
      time: '一瞬間',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '對抗魔法、能力或道具效果；多半以達成值比較，精神抵抗力判定為被動側。'
    },
  
    // ==================== 冒險者判定 ====================
    {
      id: 'disbelieve',
      name: '真偽判定',
      stat: 'adv',
      checkModStat: 'int',
      skills: ['冒險者'],
      formulaText: '冒險者等級 + 智力加值',
      time: '10 秒（1 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '看破偽裝、演技、謊言、幻覺或魔物擬態，為主動側。原則上由 GM 提示，玩家不得主動要求。'
    },
    {
      id: 'swim',
      name: '游泳判定',
      stat: 'adv',
      checkModStat: 'agi',
      skills: ['冒險者'],
      formulaText: '冒險者等級 + 敏捷度加值',
      time: '1 分鐘 or 10 秒',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '游渡水域與減輕水中不利的判定。'
    },
    {
      id: 'jump',
      name: '跳躍判定',
      stat: 'adv',
      checkModStat: 'agi',
      skills: ['冒險者'],
      formulaText: '冒險者等級 + 敏捷度加值',
      time: '10 秒（1 回合）',
      naturalOnly: false,
      metalPenalty: -4,
      desc: '目標值 10。跳遠 3m/跳高 1m 以內 ±0，之後每 +1m/+10cm -2、看不見著地點 -2、強風 -2、金屬鎧 -4、輕裝 +2、助跑 5m 以上 +2。'
    },
    {
      id: 'climb_adv',
      name: '登攀判定（冒險者）',
      stat: 'adv',
      checkModStat: 'str',
      skills: ['冒險者'],
      formulaText: '冒險者等級 + 筋力加值',
      time: '1 分鐘（6 回合）',
      naturalOnly: false,
      metalPenalty: -4,
      desc: '目標值 10。5m 以內 ±0，之後每 +5m -2、無抓握點 -4、垂吊繩索 -4、金屬鎧 -4、強風 -2、輕裝 +2、繩索輔助 +2。失敗於一半高度墜落。'
    },
    {
      id: 'strength',
      name: '腕力判定',
      stat: 'adv',
      checkModStat: 'str',
      skills: ['冒險者'],
      formulaText: '冒險者等級 + 筋力加值',
      time: '10 秒（1 回合）',
      naturalOnly: false,
      metalPenalty: 0,
      desc: '舉重物、推開生鏽門、折彎鐵棒、拔樁等純粹施力的判定，目標值由 GM 依狀況決定。'
    }
  ];