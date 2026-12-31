// ==================== 1. 騎獸：動物 ====================
// SW2.5 騎獸資料庫（已拆分逐級數值、別名繼承、特殊能力與解說）
export const mountDatabase = [
  // ==================== 1. 騎獸：動物 ====================
  {
    id: 'ホース',
    name: '【乘用馬（ホース）】',
    nameJp: 'ホース',
    price: '5,000G / 租借 250G',
    req: '適正 Lv 1～4',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：30（四足）／－',
    levelList: [1, 2, 3, 4],
    levels: {
      1: [{ name: '蹄', attackName: '蹄', hit: 3, dmg: '2d', eva: 2, def: 1, hp: 22, maxHp: 22, mp: 8, maxMp: 8, lifeResist: 4, mindResist: 3 }],
      2: [{ name: '蹄', attackName: '蹄', hit: 4, dmg: '2d+1', eva: 3, def: 2, hp: 26, maxHp: 26, mp: 9, maxMp: 9, lifeResist: 5, mindResist: 4 }],
      3: [{ name: '蹄', attackName: '蹄', hit: 5, dmg: '2d+2', eva: 4, def: 3, hp: 30, maxHp: 30, mp: 10, maxMp: 10, lifeResist: 6, mindResist: 5 }],
      4: [{ name: '蹄', attackName: '蹄', hit: 6, dmg: '2d+3', eva: 5, def: 4, hp: 34, maxHp: 34, mp: 11, maxMp: 11, lifeResist: 7, mindResist: 6 }]
    },
    skills: '無',
    lore: '一般的乘用馬，能長時間在陸上奔馳，訓練有素且忠實服從騎手指示。'
  },
  {
    id: '快速馬',
    name: '【快速馬】',
    nameJp: '快速馬',
    price: '5,000G＋30名譽點（僅限購入）',
    req: '適正 Lv 1～4',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：35（四足）／－',
    sameAsId: 'ホース',
    moveBonus: 5,
    levelList: [1, 2, 3, 4],
    levels: {
      1: [{ name: '蹄', attackName: '蹄', hit: 3, dmg: '2d', eva: 2, def: 1, hp: 22, maxHp: 22, mp: 8, maxMp: 8, lifeResist: 4, mindResist: 3 }],
      2: [{ name: '蹄', attackName: '蹄', hit: 4, dmg: '2d+1', eva: 3, def: 2, hp: 26, maxHp: 26, mp: 9, maxMp: 9, lifeResist: 5, mindResist: 4 }],
      3: [{ name: '蹄', attackName: '蹄', hit: 5, dmg: '2d+2', eva: 4, def: 3, hp: 30, maxHp: 30, mp: 10, maxMp: 10, lifeResist: 6, mindResist: 5 }],
      4: [{ name: '蹄', attackName: '蹄', hit: 6, dmg: '2d+3', eva: 5, def: 4, hp: 34, maxHp: 34, mp: 11, maxMp: 11, lifeResist: 7, mindResist: 6 }]
    },
    skills: '無',
    lore: '移動力＋5 的【乘用馬（ホース）】，其餘數據與能力皆與乘用馬相同。'
  },
  {
    id: 'ウォーホース',
    name: '【軍馬（ウォーホース）】',
    nameJp: 'ウォーホース',
    price: '10,000G / 租借 1,000G',
    req: '適正 Lv 4～7',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：25（四足）／－',
    levelList: [4, 5, 6, 7],
    levels: {
      4: [{ name: '蹄', attackName: '蹄', hit: 6, dmg: '2d+4', eva: 5, def: 4, hp: 40, maxHp: 40, mp: 15, maxMp: 15, lifeResist: 7, mindResist: 7 }],
      5: [{ name: '蹄', attackName: '蹄', hit: 7, dmg: '2d+6', eva: 6, def: 5, hp: 45, maxHp: 45, mp: 17, maxMp: 17, lifeResist: 8, mindResist: 8 }],
      6: [{ name: '蹄', attackName: '蹄', hit: 8, dmg: '2d+7', eva: 7, def: 6, hp: 50, maxHp: 50, mp: 19, maxMp: 19, lifeResist: 10, mindResist: 9 }],
      7: [{ name: '蹄', attackName: '蹄', hit: 9, dmg: '2d+9', eva: 8, def: 7, hp: 55, maxHp: 55, mp: 21, maxMp: 21, lifeResist: 11, mindResist: 10 }]
    },
    skills: '▶▶△練技【前提：特殊能力解放】：可使用【甲蟲皮膚】【熊之肌力】。',
    lore: ''
  },
  {
    id: '名馬',
    name: '【名馬】',
    nameJp: '名馬',
    price: '10,000G＋60名譽點（僅限購入或晉升）',
    req: '適正 Lv 4～7',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：30（四足）／－',
    sameAsId: 'ウォーホース',
    moveBonus: 5,
    levelList: [4, 5, 6, 7],
    levels: {
      4: [{ name: '蹄', attackName: '蹄', hit: 6, dmg: '2d+4', eva: 5, def: 4, hp: 40, maxHp: 40, mp: 15, maxMp: 15, lifeResist: 7, mindResist: 7 }],
      5: [{ name: '蹄', attackName: '蹄', hit: 7, dmg: '2d+6', eva: 6, def: 5, hp: 45, maxHp: 45, mp: 17, maxMp: 17, lifeResist: 8, mindResist: 8 }],
      6: [{ name: '蹄', attackName: '蹄', hit: 8, dmg: '2d+7', eva: 7, def: 6, hp: 50, maxHp: 50, mp: 19, maxMp: 19, lifeResist: 10, mindResist: 9 }],
      7: [{ name: '蹄', attackName: '蹄', hit: 9, dmg: '2d+9', eva: 8, def: 7, hp: 55, maxHp: 55, mp: 21, maxMp: 21, lifeResist: 11, mindResist: 10 }]
    },
    skills: '▶▶△練技【前提：特殊能力解放】：可使用【甲蟲皮膚】【熊之肌力】。',
    lore: '移動力＋5 的【軍馬（ウォーホース）】，其餘數據與能力皆與軍馬相同。'
  },
  {
    id: 'レジェンドホース',
    name: '【冠馬（レジェンドホース）】',
    nameJp: 'レジェンドホース',
    price: '20,000G / 租借 2,000G',
    req: '適正 Lv 7～10',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：25（四足）／－',
    levelList: [7, 8, 9, 10],
    levels: {
      7: [{ name: '蹄', attackName: '蹄', hit: 10, dmg: '2d+10', eva: 9, def: 8, hp: 62, maxHp: 62, mp: 25, maxMp: 25, lifeResist: 11, mindResist: 11 }],
      8: [{ name: '蹄', attackName: '蹄', hit: 11, dmg: '2d+12', eva: 10, def: 9, hp: 68, maxHp: 68, mp: 28, maxMp: 28, lifeResist: 12, mindResist: 12 }],
      9: [{ name: '蹄', attackName: '蹄', hit: 13, dmg: '2d+13', eva: 12, def: 10, hp: 74, maxHp: 74, mp: 31, maxMp: 31, lifeResist: 13, mindResist: 13 }],
      10: [{ name: '蹄', attackName: '蹄', hit: 14, dmg: '2d+15', eva: 13, def: 11, hp: 80, maxHp: 80, mp: 34, maxMp: 34, lifeResist: 15, mindResist: 14 }]
    },
    skills: '・▶▶△練技【前提：特殊能力解放】：可使用【甲蟲皮膚】【熊之肌力】。\n・○不屈【前提：特殊能力完全解放】：HP 降至 0 以下時，只要生死判定成功便不會昏厥，可照常行動；失敗則死亡。',
    lore: ''
  },
  {
    id: '勇将馬',
    name: '【勇將馬】',
    nameJp: '勇将馬',
    price: '20,000G＋100名譽點（僅限購入或晉升）',
    req: '適正 Lv 7～10',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：30（四足）／－',
    sameAsId: 'レジェンドホース',
    moveBonus: 5,
    levelList: [7, 8, 9, 10],
    levels: {
      7: [{ name: '蹄', attackName: '蹄', hit: 10, dmg: '2d+10', eva: 9, def: 8, hp: 62, maxHp: 62, mp: 25, maxMp: 25, lifeResist: 11, mindResist: 11 }],
      8: [{ name: '蹄', attackName: '蹄', hit: 11, dmg: '2d+12', eva: 10, def: 9, hp: 68, maxHp: 68, mp: 28, maxMp: 28, lifeResist: 12, mindResist: 12 }],
      9: [{ name: '蹄', attackName: '蹄', hit: 13, dmg: '2d+13', eva: 12, def: 10, hp: 74, maxHp: 74, mp: 31, maxMp: 31, lifeResist: 13, mindResist: 13 }],
      10: [{ name: '蹄', attackName: '蹄', hit: 14, dmg: '2d+15', eva: 13, def: 11, hp: 80, maxHp: 80, mp: 34, maxMp: 34, lifeResist: 15, mindResist: 14 }]
    },
    skills: '・▶▶△練技【前提：特殊能力解放】：可使用【甲蟲皮膚】【熊之肌力】。\n・○不屈【前提：特殊能力完全解放】：HP 降至 0 以下時，只要生死判定成功便不會昏厥，可照常行動；失敗則死亡。',
    lore: '移動力＋5 的【冠馬（レジェンドホース）】，其餘數據與能力皆與冠馬相同。'
  },
  {
    id: 'ディバインホース',
    name: '【神馬（ディバインホース）】',
    nameJp: 'ディバインホース',
    price: '50,000G / 租借 5,000G',
    req: '適正 Lv 10～13',
    type: '騎獸：動物',
    effect: '知能：低微 ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：30（四足）／－',
    levelList: [10, 11, 12, 13],
    levels: {
      10: [{ name: '蹄', attackName: '蹄', hit: 14, dmg: '2d+16', eva: 13, def: 12, hp: 88, maxHp: 88, mp: 40, maxMp: 40, lifeResist: 15, mindResist: 15 }],
      11: [{ name: '蹄', attackName: '蹄', hit: 15, dmg: '2d+17', eva: 14, def: 14, hp: 95, maxHp: 95, mp: 44, maxMp: 44, lifeResist: 16, mindResist: 16 }],
      12: [{ name: '蹄', attackName: '蹄', hit: 16, dmg: '2d+19', eva: 15, def: 15, hp: 102, maxHp: 102, mp: 48, maxMp: 48, lifeResist: 17, mindResist: 17 }],
      13: [{ name: '蹄', attackName: '蹄', hit: 17, dmg: '2d+21', eva: 16, def: 16, hp: 109, maxHp: 109, mp: 52, maxMp: 52, lifeResist: 18, mindResist: 18 }]
    },
    skills: '・▶▶△練技【前提：特殊能力解放】：可使用【強健之血】【甲蟲皮膚】【熊之肌力】【生命回復（5點）】。\n・○不屈【前提：特殊能力完全解放】：HP 降至 0 以下時，生死判定成功便不會昏厥，可照常行動。',
    lore: ''
  },
  {
    id: '馬王',
    name: '【馬王】',
    nameJp: '馬王',
    price: '50,000G＋150名譽點（僅限購入或晉升）',
    req: '適正 Lv 10～13',
    type: '騎獸：動物',
    effect: '知能：低微 ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：35（四足）／－',
    sameAsId: 'ディバインホース',
    moveBonus: 5,
    levelList: [10, 11, 12, 13],
    levels: {
      10: [{ name: '蹄', attackName: '蹄', hit: 14, dmg: '2d+16', eva: 13, def: 12, hp: 88, maxHp: 88, mp: 40, maxMp: 40, lifeResist: 15, mindResist: 15 }],
      11: [{ name: '蹄', attackName: '蹄', hit: 15, dmg: '2d+17', eva: 14, def: 14, hp: 95, maxHp: 95, mp: 44, maxMp: 44, lifeResist: 16, mindResist: 16 }],
      12: [{ name: '蹄', attackName: '蹄', hit: 16, dmg: '2d+19', eva: 15, def: 15, hp: 102, maxHp: 102, mp: 48, maxMp: 48, lifeResist: 17, mindResist: 17 }],
      13: [{ name: '蹄', attackName: '蹄', hit: 17, dmg: '2d+21', eva: 16, def: 16, hp: 109, maxHp: 109, mp: 52, maxMp: 52, lifeResist: 18, mindResist: 18 }]
    },
    skills: '・▶▶△練技【前提：特殊能力解放】：可使用【強健之血】【甲蟲皮膚】【熊之肌力】【生命回復（5點）】。\n・○不屈【前提：特殊能力完全解放】：HP 降至 0 以下時，生死判定成功便不會昏厥，可照常行動。',
    lore: '移動力＋5 的【神馬（ディバインホース）】，其餘數據與能力皆與神馬相同。'
  },
  {
    id: 'ダウレス',
    name: '【道雷斯（ダウレス）】',
    nameJp: 'ダウレス',
    price: '4,500G / 租借 300G',
    req: '適正 Lv 2～4',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：魔法傷害＋2點 ｜ 移動速度：20／－',
    levelList: [2, 3, 4],
    levels: {
      2: [{ name: '尻尾', attackName: '尻尾', hit: 4, dmg: '2d+3', eva: 2, def: 4, hp: 20, maxHp: 20, mp: 5, maxMp: 5, lifeResist: 4, mindResist: 2 }],
      3: [{ name: '尻尾', attackName: '尻尾', hit: 5, dmg: '2d+4', eva: 3, def: 5, hp: 24, maxHp: 24, mp: 6, maxMp: 6, lifeResist: 5, mindResist: 4 }],
      4: [{ name: '尻尾', attackName: '尻尾', hit: 6, dmg: '2d+5', eva: 4, def: 6, hp: 28, maxHp: 28, mp: 7, maxMp: 7, lifeResist: 6, mindResist: 5 }]
    },
    skills: '🗨掃尾（テイルスイープ）：任選最多 5 名可近戰攻擊的對象同時進行近戰攻擊（不可連續輪次使用）。',
    lore: ''
  },
  {
    id: 'ドンダウレス',
    name: '【轟鳴道雷斯（ドンダウレス）】',
    nameJp: 'ドンダウレス',
    price: '9,000G / 租借 900G',
    req: '適正 Lv 5～7',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：魔法傷害＋2點 ｜ 移動速度：20／－',
    levelList: [5, 6, 7],
    levels: {
      5: [{ name: '尻尾', attackName: '尻尾', hit: 8, dmg: '2d+8', eva: 5, def: 8, hp: 39, maxHp: 39, mp: 10, maxMp: 10, lifeResist: 8, mindResist: 6 }],
      6: [{ name: '尻尾', attackName: '尻尾', hit: 9, dmg: '2d+9', eva: 6, def: 9, hp: 45, maxHp: 45, mp: 12, maxMp: 12, lifeResist: 9, mindResist: 8 }],
      7: [{ name: '尻尾', attackName: '尻尾', hit: 10, dmg: '2d+10', eva: 7, def: 10, hp: 51, maxHp: 51, mp: 14, maxMp: 14, lifeResist: 10, mindResist: 9 }]
    },
    skills: '・🗨掃尾：任選最多 5 名對象同時進行近戰攻擊（不可連續使用）。\n・▶風之吐息【前提：特殊能力解放】（騎手等級＋智力加值／生命抵抗／半減）：消耗騎獸 MP5，射程2(20m)/射擊，對「1體」造成「威力10/C值⑩＋（騎手等級＋智力加值）」風屬性魔法傷害。',
    lore: ''
  },
  {
    id: 'モルドンダウレス',
    name: '【莫爾轟鳴道雷斯（モルドンダウレス）】',
    nameJp: 'モルドンダウレス',
    price: '30,000G / 租借 3,000G',
    req: '適正 Lv 10～12',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：無 ｜ 知名度：10 ｜ 弱點：魔法傷害＋2點 ｜ 移動速度：20（二足）／－',
    levelList: [10, 11, 12],
    levels: {
      10: [{ name: '尻尾', attackName: '尻尾', hit: 14, dmg: '2d+15', eva: 12, def: 13, hp: 84, maxHp: 84, mp: 15, maxMp: 15, lifeResist: 14, mindResist: 12 }],
      11: [{ name: '尻尾', attackName: '尻尾', hit: 15, dmg: '2d+17', eva: 13, def: 14, hp: 91, maxHp: 91, mp: 18, maxMp: 18, lifeResist: 15, mindResist: 13 }],
      12: [{ name: '尻尾', attackName: '尻尾', hit: 16, dmg: '2d+19', eva: 14, def: 15, hp: 98, maxHp: 98, mp: 21, maxMp: 21, lifeResist: 16, mindResist: 14 }]
    },
    skills: '・🗨掃尾、▶風之吐息【前提：特殊能力解放】：同轟鳴道雷斯。\n・▶烈風之吐息【前提：特殊能力完全解放】：消耗騎獸 MP7，射程2(20m)/射擊，對「1區域(半徑3m)/5」造成「威力10/C值⑩＋（騎手等級＋智力加值）」風屬性魔法傷害。',
    lore: ''
  },
  {
    id: 'ドルフィン',
    name: '【海豚（ドルフィン）】',
    nameJp: 'ドルフィン',
    price: '6,000G / 租借 600G',
    req: '適正 Lv 2～5',
    type: '騎獸：動物',
    effect: '知能：人類並み ｜ 知覺：五感 ｜ 語言：海獸語 ｜ 弱點：炎屬性傷害＋3點 ｜ 移動速度：－／25（水中）',
    levelList: [2, 3, 4, 5],
    levels: {
      2: [{ name: '衝撞', attackName: '衝撞', hit: 4, dmg: '2d+2', eva: 3, def: 3, hp: 23, maxHp: 23, mp: 9, maxMp: 9, lifeResist: 4, mindResist: 4 }],
      3: [{ name: '衝撞', attackName: '衝撞', hit: 5, dmg: '2d+3', eva: 4, def: 3, hp: 30, maxHp: 30, mp: 11, maxMp: 11, lifeResist: 5, mindResist: 5 }],
      4: [{ name: '衝撞', attackName: '衝撞', hit: 6, dmg: '2d+4', eva: 5, def: 4, hp: 37, maxHp: 37, mp: 13, maxMp: 13, lifeResist: 6, mindResist: 6 }],
      5: [{ name: '衝撞', attackName: '衝撞', hit: 7, dmg: '2d+5', eva: 6, def: 5, hp: 44, maxHp: 44, mp: 15, maxMp: 15, lifeResist: 7, mindResist: 7 }]
    },
    skills: '○水中專用：無法在水中以外移動或行動，但水中行動無任何限制與減值。騎手可於水上或水中騎乘（水中原則上無法呼吸與發聲）。',
    lore: ''
  },
  {
    id: 'ジャイアントリザード',
    name: '【巨蜥（ジャイアントリザード）】',
    nameJp: 'ジャイアントリザード',
    price: '2,000G / 租借 200G',
    req: '適正 Lv 2～4',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：12（四足）／－',
    levelList: [2, 3, 4],
    levels: {
      2: [{ name: '牙', attackName: '牙', hit: 3, dmg: '2d+2', eva: 2, def: 2, hp: 20, maxHp: 20, mp: 8, maxMp: 8, lifeResist: 5, mindResist: 3 }],
      3: [{ name: '牙', attackName: '牙', hit: 4, dmg: '2d+4', eva: 3, def: 4, hp: 31, maxHp: 31, mp: 10, maxMp: 10, lifeResist: 6, mindResist: 4 }],
      4: [{ name: '牙', attackName: '牙', hit: 5, dmg: '2d+6', eva: 4, def: 6, hp: 42, maxHp: 42, mp: 12, maxMp: 12, lifeResist: 7, mindResist: 5 }]
    },
    skills: '▶防禦態勢：10秒（1輪）內，自身與騎手、同乘者的防護點＋2。',
    lore: ''
  },
  {
    id: 'ディノス',
    name: '【恐顎龍（ディノス）】',
    nameJp: 'ディノス',
    price: '10,000G / 租借 1,000G / 再生 500G',
    req: '適正 Lv 4～6（部位數：2／核心：頭部）',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：衝擊屬性傷害＋3點 ｜ 移動速度：13／－',
    levelList: [4, 5, 6],
    levels: {
      4: [
        { name: '頭部', attackName: '牙(頭)', hit: 6, dmg: '2d+6', eva: 5, def: 3, hp: 26, maxHp: 26, mp: 9, maxMp: 9, lifeResist: 7, mindResist: 5 },
        { name: '軀幹', attackName: '踢擊(軀)', hit: 7, dmg: '2d+5', eva: 5, def: 4, hp: 34, maxHp: 34, mp: 13, maxMp: 13, lifeResist: 7, mindResist: 5 }
      ],
      5: [
        { name: '頭部', attackName: '牙(頭)', hit: 7, dmg: '2d+8', eva: 7, def: 5, hp: 34, maxHp: 34, mp: 12, maxMp: 12, lifeResist: 9, mindResist: 6 },
        { name: '軀幹', attackName: '踢擊(軀)', hit: 8, dmg: '2d+7', eva: 6, def: 6, hp: 43, maxHp: 43, mp: 15, maxMp: 15, lifeResist: 9, mindResist: 6 }
      ],
      6: [
        { name: '頭部', attackName: '牙(頭)', hit: 8, dmg: '2d+10', eva: 8, def: 7, hp: 42, maxHp: 42, mp: 15, maxMp: 15, lifeResist: 10, mindResist: 8 },
        { name: '軀幹', attackName: '踢擊(軀)', hit: 9, dmg: '2d+9', eva: 7, def: 9, hp: 52, maxHp: 52, mp: 18, maxMp: 18, lifeResist: 10, mindResist: 8 }
      ]
    },
    skills: '・●頭部 ▶冷氣吐息【前提：特殊能力解放】：消耗［頭部］MP5，射程2(20m)/射擊，對「1體」造成「威力20/C值⑩＋（騎手等級＋智力加值）」水・冰屬性魔法傷害（不可連續使用）。\n・●軀幹 ○攻擊障礙＝＋4・無：［頭部］近戰迴避＋4；［軀幹］HP 降至 0 以下時失去。',
    lore: ''
  },
  {
    id: 'プレーンセンチピード',
    name: '【平原巨蜈蚣（プレーンセンチピード）】',
    nameJp: 'プレーンセンチピード',
    price: '15,000G / 租借 1,500G / 再生 500G',
    req: '適正 Lv 6～8（部位數：3／核心：頭部）',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：20（多足）／－',
    levelList: [6, 7, 8],
    levels: {
      6: [
        { name: '頭部', attackName: '顎(頭)', hit: 9, dmg: '2d+8', eva: 8, def: 6, hp: 56, maxHp: 56, mp: 17, maxMp: 17, lifeResist: 9, mindResist: 7 },
        { name: '軀幹1', attackName: '腳(軀×2)', hit: 8, dmg: '2d+6', eva: 7, def: 6, hp: 44, maxHp: 44, mp: 14, maxMp: 14, lifeResist: 9, mindResist: 7 },
        { name: '軀幹2', attackName: '腳(軀×2)', hit: 8, dmg: '2d+6', eva: 7, def: 6, hp: 44, maxHp: 44, mp: 14, maxMp: 14, lifeResist: 9, mindResist: 7 }
      ],
      7: [
        { name: '頭部', attackName: '顎(頭)', hit: 10, dmg: '2d+10', eva: 9, def: 8, hp: 63, maxHp: 63, mp: 21, maxMp: 21, lifeResist: 10, mindResist: 9 },
        { name: '軀幹1', attackName: '腳(軀×2)', hit: 10, dmg: '2d+7', eva: 9, def: 8, hp: 50, maxHp: 50, mp: 17, maxMp: 17, lifeResist: 10, mindResist: 9 },
        { name: '軀幹2', attackName: '腳(軀×2)', hit: 10, dmg: '2d+7', eva: 9, def: 8, hp: 50, maxHp: 50, mp: 17, maxMp: 17, lifeResist: 10, mindResist: 9 }
      ],
      8: [
        { name: '頭部', attackName: '顎(頭)', hit: 12, dmg: '2d+11', eva: 11, def: 10, hp: 70, maxHp: 70, mp: 25, maxMp: 25, lifeResist: 12, mindResist: 10 },
        { name: '軀幹1', attackName: '腳(軀×2)', hit: 11, dmg: '2d+9', eva: 10, def: 10, hp: 56, maxHp: 56, mp: 20, maxMp: 20, lifeResist: 12, mindResist: 10 },
        { name: '軀幹2', attackName: '腳(軀×2)', hit: 11, dmg: '2d+9', eva: 10, def: 10, hp: 56, maxHp: 56, mp: 20, maxMp: 20, lifeResist: 12, mindResist: 10 }
      ]
    },
    skills: '・●頭部 ○猛毒注入（生命抵抗／消滅）：顎命中並造成1點以上適用傷害時，追加「2d+6」毒屬性魔法傷害。\n・●軀幹 🗨牽制攻擊Ⅰ／前提：【特殊能力解放】：命中－2、傷害＋2；若被迴避，該敵人1輪內迴避－1（最多累積至－4）。',
    lore: ''
  },
  {
    id: 'スカイホエール',
    name: '【飛天鯨（スカイホエール）】',
    nameJp: 'スカイホエール',
    price: '40,000G / 租借 4,000G / 再生 1,200G',
    req: '適正 Lv 10～12（部位數：3／核心：頭部）',
    type: '騎獸：動物',
    effect: '知能：動物並み ｜ 知覺：五感 ｜ 語言：海獸語 ｜ 弱點：風屬性傷害＋3點 ｜ 移動速度：－／20（浮遊）',
    levelList: [10, 11, 12],
    levels: {
      10: [
        { name: '頭部', attackName: '啃咬(頭)', hit: 13, dmg: '2d+14', eva: 12, def: 10, hp: 96, maxHp: 96, mp: 33, maxMp: 33, lifeResist: 13, mindResist: 13 },
        { name: '軀幹', attackName: '衝撞(軀)', hit: 12, dmg: '2d+16', eva: 12, def: 8, hp: 88, maxHp: 88, mp: 31, maxMp: 31, lifeResist: 13, mindResist: 13 },
        { name: '尾鰭', attackName: '尾鰭', hit: 13, dmg: '2d+12', eva: 13, def: 7, hp: 68, maxHp: 68, mp: 25, maxMp: 25, lifeResist: 13, mindResist: 13 }
      ],
      11: [
        { name: '頭部', attackName: '啃咬(頭)', hit: 14, dmg: '2d+16', eva: 13, def: 12, hp: 109, maxHp: 109, mp: 39, maxMp: 39, lifeResist: 15, mindResist: 14 },
        { name: '軀幹', attackName: '衝撞(軀)', hit: 13, dmg: '2d+18', eva: 13, def: 10, hp: 98, maxHp: 98, mp: 36, maxMp: 36, lifeResist: 15, mindResist: 14 },
        { name: '尾鰭', attackName: '尾鰭', hit: 15, dmg: '2d+13', eva: 14, def: 9, hp: 77, maxHp: 77, mp: 30, maxMp: 30, lifeResist: 15, mindResist: 14 }
      ],
      12: [
        { name: '頭部', attackName: '啃咬(頭)', hit: 16, dmg: '2d+17', eva: 15, def: 14, hp: 122, maxHp: 122, mp: 45, maxMp: 45, lifeResist: 16, mindResist: 16 },
        { name: '軀幹', attackName: '衝撞(軀)', hit: 14, dmg: '2d+20', eva: 14, def: 12, hp: 108, maxHp: 108, mp: 41, maxMp: 41, lifeResist: 16, mindResist: 16 },
        { name: '尾鰭', attackName: '尾鰭', hit: 17, dmg: '2d+15', eva: 16, def: 11, hp: 86, maxHp: 86, mp: 35, maxMp: 35, lifeResist: 16, mindResist: 16 }
      ]
    },
    skills: '・●頭部 ▶超音波攻擊【擴張：特殊能力完全解放】：消耗［頭部］MP10，射程1(10m)/射擊，使「1體」麻痺，1輪內所有行動判定－2（完全解放時射程2(30m)、持續3輪）。\n・●軀幹 ▶霜之吐息【前提：特殊能力解放】：消耗［軀幹］MP10，射程2(30m)/射擊，對「1區域(半徑5m)/15」造成「威力20/C值⑩＋（騎手等級＋智力加值）」水・冰屬性魔法傷害，抵抗失敗者1輪內命中・迴避－2。\n・●尾鰭 🗨掃尾：任選最多 5 名對象以尾鰭同時近戰攻擊（不可連續使用）。',
    lore: ''
  },

  // ==================== 2. 騎獸：幻獸 ====================
  {
    id: 'ペガサス',
    name: '【天馬（ペガサス）】',
    nameJp: 'ペガサス',
    price: '20,000G / 租借 2,000G',
    req: '適正 Lv 5～7',
    type: '騎獸：幻獸',
    effect: '知能：人類並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：命中力＋1 ｜ 移動速度：20（四足）／40（飛行）',
    levelList: [5, 6, 7],
    levels: {
      5: [{ name: '蹄', attackName: '蹄', hit: 7, dmg: '2d+5', eva: 6, def: 3, hp: 41, maxHp: 41, mp: 23, maxMp: 23, lifeResist: 7, mindResist: 7 }],
      6: [{ name: '蹄', attackName: '蹄', hit: 8, dmg: '2d+6', eva: 7, def: 5, hp: 46, maxHp: 46, mp: 26, maxMp: 26, lifeResist: 8, mindResist: 8 }],
      7: [{ name: '蹄', attackName: '蹄', hit: 9, dmg: '2d+8', eva: 8, def: 6, hp: 51, maxHp: 51, mp: 29, maxMp: 29, lifeResist: 9, mindResist: 9 }]
    },
    skills: '・○飛行：戰鬥時騎手與騎獸近戰命中・迴避＋1。\n・○毒、疾病防護：承受「毒」「疾病」屬性效果時，常時視為「抵抗：任意」。\n・○搭載＝1【前提：特殊能力解放】：可額外搭載1名角色飛行。',
    lore: ''
  },
  {
    id: 'エメラルドラグーン',
    name: '【翡翠龍人（エメラルドラグーン）】',
    nameJp: 'エメラルドラグーン',
    price: '25,000G / 租借 2,500G',
    req: '適正 Lv 6～8',
    type: '騎獸：幻獸',
    effect: '知能：人類並み ｜ 知覺：五感（暗視） ｜ 語言：獸人語、狼人語、妖精語 ｜ 弱點：土屬性傷害＋3點 ｜ 移動速度：16（四足）／－',
    levelList: [6, 7, 8],
    levels: {
      6: [{ name: '腕', attackName: '腕', hit: 8, dmg: '2d+8', eva: 8, def: 6, hp: 52, maxHp: 52, mp: 48, maxMp: 48, lifeResist: 8, mindResist: 9 }],
      7: [{ name: '腕', attackName: '腕', hit: 9, dmg: '2d+9', eva: 9, def: 7, hp: 57, maxHp: 57, mp: 51, maxMp: 51, lifeResist: 9, mindResist: 10 }],
      8: [{ name: '腕', attackName: '腕', hit: 11, dmg: '2d+10', eva: 10, def: 8, hp: 62, maxHp: 62, mp: 54, maxMp: 54, lifeResist: 10, mindResist: 11 }]
    },
    skills: '・▶妖精魔法 6 級【前提：魔法指示】／魔力 9：可用屬性為「土」「水・冰」「風」「光」。\n・○🗨魔法適性【前提：特殊能力解放】：習得《瞄準》《魔法擴大／數》。',
    lore: ''
  },
  {
    id: 'ティルグリス',
    name: '【虎王獸（ティルグリス）】',
    nameJp: 'ティルグリス',
    price: '60,000G / 租借 6,000G / 再生 3,000G',
    req: '適正 Lv 8～10（部位數：2／核心：前半身）',
    type: '騎獸：幻獸',
    effect: '知能：人類並み ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：斷空屬性傷害＋3點 ｜ 移動速度：30（四足）／－',
    levelList: [8, 9, 10],
    levels: {
      8: [
        { name: '前半身', attackName: '爪(前)', hit: 11, dmg: '2d+8', eva: 11, def: 8, hp: 69, maxHp: 69, mp: 24, maxMp: 24, lifeResist: 11, mindResist: 10 },
        { name: '後半身', attackName: '尻尾(後)', hit: 10, dmg: '2d+10', eva: 10, def: 8, hp: 77, maxHp: 77, mp: 12, maxMp: 12, lifeResist: 11, mindResist: 10 }
      ],
      9: [
        { name: '前半身', attackName: '爪(前)', hit: 12, dmg: '2d+9', eva: 12, def: 9, hp: 76, maxHp: 76, mp: 28, maxMp: 28, lifeResist: 12, mindResist: 11 },
        { name: '後半身', attackName: '尻尾(後)', hit: 11, dmg: '2d+12', eva: 11, def: 9, hp: 84, maxHp: 84, mp: 14, maxMp: 14, lifeResist: 12, mindResist: 11 }
      ],
      10: [
        { name: '前半身', attackName: '爪(前)', hit: 13, dmg: '2d+11', eva: 13, def: 10, hp: 83, maxHp: 83, mp: 32, maxMp: 32, lifeResist: 13, mindResist: 12 },
        { name: '後半身', attackName: '尻尾(後)', hit: 12, dmg: '2d+14', eva: 12, def: 10, hp: 93, maxHp: 93, mp: 16, maxMp: 16, lifeResist: 13, mindResist: 12 }
      ]
    },
    skills: '・●前半身 ○2回攻擊【前提：特殊能力解放】：爪擊1次主動作可攻擊2次。\n・●前半身 ▶雷嵐吐息：射程2(20m)/射擊，對「1區域(半徑3m)/5」造成「威力20/C值⑩＋（騎手等級＋智力加值）」雷且水・冰屬性魔法傷害（不可連續使用）。\n・●後半身 ○長尾：尻尾攻擊可採「射程/形狀：1(10m)/起點指定」執行。\n・●後半身 ○痛恨擊：打擊點決定時2d出目「10」以上，打擊點再＋7。',
    lore: ''
  },
  {
    id: 'グリフォン',
    name: '【獅鷲（グリフォン）】',
    nameJp: 'グリフォン',
    price: '30,000G / 租借 3,000G / 再生 1,000G',
    req: '適正 Lv 7～9（部位數：3／核心：軀幹）',
    type: '騎獸：幻獸',
    effect: '知能：低微 ｜ 知覺：五感 ｜ 語言：無 ｜ 弱點：風屬性傷害＋3點 ｜ 移動速度：20（四足）／40（飛行）',
    levelList: [7, 8, 9],
    levels: {
      7: [
        { name: '軀幹', attackName: '嘴(軀)', hit: 9, dmg: '2d+11', eva: 11, def: 5, hp: 58, maxHp: 58, mp: 26, maxMp: 26, lifeResist: 12, mindResist: 9 },
        { name: '翼1', attackName: '翼(×2)', hit: 10, dmg: '2d+8', eva: 9, def: 4, hp: 39, maxHp: 39, mp: 11, maxMp: 11, lifeResist: 12, mindResist: 9 },
        { name: '翼2', attackName: '翼(×2)', hit: 10, dmg: '2d+8', eva: 9, def: 4, hp: 39, maxHp: 39, mp: 11, maxMp: 11, lifeResist: 12, mindResist: 9 }
      ],
      8: [
        { name: '軀幹', attackName: '嘴(軀)', hit: 11, dmg: '2d+12', eva: 12, def: 7, hp: 69, maxHp: 69, mp: 32, maxMp: 32, lifeResist: 13, mindResist: 10 },
        { name: '翼1', attackName: '翼(×2)', hit: 12, dmg: '2d+9', eva: 10, def: 6, hp: 47, maxHp: 47, mp: 14, maxMp: 14, lifeResist: 13, mindResist: 10 },
        { name: '翼2', attackName: '翼(×2)', hit: 12, dmg: '2d+9', eva: 10, def: 6, hp: 47, maxHp: 47, mp: 14, maxMp: 14, lifeResist: 13, mindResist: 10 }
      ],
      9: [
        { name: '軀幹', attackName: '嘴(軀)', hit: 12, dmg: '2d+14', eva: 13, def: 9, hp: 80, maxHp: 80, mp: 38, maxMp: 38, lifeResist: 14, mindResist: 12 },
        { name: '翼1', attackName: '翼(×2)', hit: 13, dmg: '2d+11', eva: 11, def: 8, hp: 55, maxHp: 55, mp: 17, maxMp: 17, lifeResist: 14, mindResist: 12 },
        { name: '翼2', attackName: '翼(×2)', hit: 13, dmg: '2d+11', eva: 11, def: 8, hp: 55, maxHp: 55, mp: 17, maxMp: 17, lifeResist: 14, mindResist: 12 }
      ]
    },
    skills: '・●全身 ○連續攻擊：攻擊命中時可對同一對象再攻擊1次。\n・●翼 ○飛翔【前提：特殊能力解放】：騎手與全部位近戰命中・迴避＋1（任一翼 HP 降至 0 以下時失去）。',
    lore: ''
  },
  {
    id: 'グランガチ',
    name: '【鱷魚巨獸（グランガチ）】',
    nameJp: 'グランガチ',
    price: '55,000G / 租借 5,500G / 再生 2,500G',
    req: '適正 Lv 11～13（部位數：2／核心：前半身）',
    type: '騎獸：幻獸',
    effect: '知能：低微 ｜ 知覺：五感（暗視） ｜ 語言：海獸語、妖精語 ｜ 弱點：土屬性傷害＋3點 ｜ 移動速度：20（匍匐）／40（水中）',
    levelList: [11, 12, 13],
    levels: {
      11: [
        { name: '前半身', attackName: '前足(前)', hit: 14, dmg: '2d+15', eva: 13, def: 14, hp: 105, maxHp: 105, mp: 66, maxMp: 66, lifeResist: 14, mindResist: 13 },
        { name: '後半身', attackName: '尾鰭(後)', hit: 13, dmg: '2d+12', eva: 14, def: 10, hp: 92, maxHp: 92, mp: 23, maxMp: 23, lifeResist: 14, mindResist: 13 }
      ],
      12: [
        { name: '前半身', attackName: '前足(前)', hit: 15, dmg: '2d+16', eva: 15, def: 15, hp: 118, maxHp: 118, mp: 73, maxMp: 73, lifeResist: 15, mindResist: 15 },
        { name: '後半身', attackName: '尾鰭(後)', hit: 15, dmg: '2d+13', eva: 15, def: 11, hp: 101, maxHp: 101, mp: 28, maxMp: 28, lifeResist: 15, mindResist: 15 }
      ],
      13: [
        { name: '前半身', attackName: '前足(前)', hit: 17, dmg: '2d+18', eva: 16, def: 16, hp: 131, maxHp: 131, mp: 80, maxMp: 80, lifeResist: 17, mindResist: 16 },
        { name: '後半身', attackName: '尾鰭(後)', hit: 16, dmg: '2d+15', eva: 17, def: 12, hp: 110, maxHp: 110, mp: 38, maxMp: 38, lifeResist: 17, mindResist: 16 }
      ]
    },
    skills: '・●全身 ○水中適性：水中行動無限制與減值。\n・●前半身 ○🗨魔法適性（《瞄準》《魔法擴大／數》《咒語破除》）、○2回攻擊＆雙擊、▶妖精魔法 10 級【前提：魔法指示】／魔力 12（19）（水・冰、風、光、闇）。\n・●前半身 ▶猛攻【前提：魔法指示】【前提：特殊能力完全解放】：執行2次前足近戰＋1次魔法行使，該輪［後半身］無法進行主動作。\n・●前半身 ▶顎之咬擊【前提：特殊能力解放】：消耗［前半身］MP5，對「射程：接觸」1體造成「2d+25」物理傷害。\n・●後半身 🗨渾身攻擊：打擊點＋8，自身迴避力判定－3。',
    lore: ''
  },
  {
    id: 'ドラゴンインファント',
    name: '【幼龍（ドラゴンインファント）】',
    nameJp: 'ドラゴンインファント',
    price: '20,000G / 租借 2,000G',
    req: '適正 Lv 4～7',
    type: '騎獸：幻獸',
    effect: '知能：人類並み ｜ 知覺：五感（暗視） ｜ 語言：龍語 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：10／20（飛行）',
    levelList: [4, 5, 6, 7],
    levels: {
      4: [{ name: '牙', attackName: '牙', hit: 5, dmg: '2d+6', eva: 4, def: 3, hp: 35, maxHp: 35, mp: 20, maxMp: 20, lifeResist: 6, mindResist: 5 }],
      5: [{ name: '牙', attackName: '牙', hit: 6, dmg: '2d+7', eva: 6, def: 4, hp: 44, maxHp: 44, mp: 25, maxMp: 25, lifeResist: 7, mindResist: 7 }],
      6: [{ name: '牙', attackName: '牙', hit: 8, dmg: '2d+9', eva: 7, def: 6, hp: 53, maxHp: 53, mp: 30, maxMp: 30, lifeResist: 8, mindResist: 8 }],
      7: [{ name: '牙', attackName: '牙', hit: 9, dmg: '2d+11', eva: 8, def: 7, hp: 62, maxHp: 62, mp: 35, maxMp: 35, lifeResist: 10, mindResist: 9 }]
    },
    skills: '・○＊＊無效：購入／租借時從炎、水・冰、風、土、雷、純能量任選1種無效。\n・○飛行：騎手與同乘者近戰命中・迴避＋1。\n・▶＊＊吐息【前提：特殊能力解放】：消耗騎獸 MP5，射程2(20m)/射擊，對「1體」造成「威力20/C值⑩＋（騎手等級＋智力加值）」同無效屬性之魔法傷害（不可連續使用）。',
    lore: ''
  },
  {
    id: 'ドラゴネット',
    name: '【亞成龍（ドラゴネット）】',
    nameJp: 'ドラゴネット',
    price: '120,000G / 租借 12,000G / 再生 4,000G',
    req: '適正 Lv 10～12（部位數：3／核心：軀幹）',
    type: '騎獸：幻獸',
    effect: '知能：人類並み ｜ 知覺：五感（暗視） ｜ 語言：龍語 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：13／25（飛行）',
    levelList: [10, 11, 12],
    levels: {
      10: [
        { name: '軀幹', attackName: '牙(軀)', hit: 13, dmg: '2d+14', eva: 12, def: 12, hp: 105, maxHp: 105, mp: 32, maxMp: 32, lifeResist: 13, mindResist: 12 },
        { name: '翼1', attackName: '翼(×2)', hit: 12, dmg: '2d+9', eva: 10, def: 10, hp: 66, maxHp: 66, mp: 16, maxMp: 16, lifeResist: 13, mindResist: 12 },
        { name: '翼2', attackName: '翼(×2)', hit: 12, dmg: '2d+9', eva: 10, def: 10, hp: 66, maxHp: 66, mp: 16, maxMp: 16, lifeResist: 13, mindResist: 12 }
      ],
      11: [
        { name: '軀幹', attackName: '牙(軀)', hit: 14, dmg: '2d+15', eva: 13, def: 13, hp: 113, maxHp: 113, mp: 36, maxMp: 36, lifeResist: 14, mindResist: 14 },
        { name: '翼1', attackName: '翼(×2)', hit: 13, dmg: '2d+11', eva: 11, def: 11, hp: 71, maxHp: 71, mp: 18, maxMp: 18, lifeResist: 14, mindResist: 14 },
        { name: '翼2', attackName: '翼(×2)', hit: 13, dmg: '2d+11', eva: 11, def: 11, hp: 71, maxHp: 71, mp: 18, maxMp: 18, lifeResist: 14, mindResist: 14 }
      ],
      12: [
        { name: '軀幹', attackName: '牙(軀)', hit: 15, dmg: '2d+17', eva: 14, def: 14, hp: 121, maxHp: 121, mp: 40, maxMp: 40, lifeResist: 15, mindResist: 15 },
        { name: '翼1', attackName: '翼(×2)', hit: 14, dmg: '2d+12', eva: 12, def: 12, hp: 76, maxHp: 76, mp: 20, maxMp: 20, lifeResist: 15, mindResist: 15 },
        { name: '翼2', attackName: '翼(×2)', hit: 14, dmg: '2d+12', eva: 12, def: 12, hp: 76, maxHp: 76, mp: 20, maxMp: 20, lifeResist: 15, mindResist: 15 }
      ]
    },
    skills: '・●全身 ○＊＊無效。\n・●軀幹 ▶＊＊吐息【擴張：特殊能力完全解放】：射程2(20m)/射擊，對「1區域(半徑3m)/5」造成「威力20/C值⑩＋（騎手等級＋智力加值）」魔法傷害（完全解放時可改「對象：1體」，注意無《瞄準》可能誤射）。\n・●翼 ○飛翔、🗨渾身攻擊【前提：特殊能力解放】。',
    lore: ''
  },
  {
    id: 'レッサードラゴン',
    name: '【次級巨龍（レッサードラゴン）】',
    nameJp: 'レッサードラゴン',
    price: '360,000G / 租借 36,000G / 再生 9,000G',
    req: '適正 Lv 13～15（部位數：4／核心：頭部）',
    type: '騎獸：幻獸',
    effect: '知能：高 ｜ 知覺：五感（暗視） ｜ 語言：交易共通語、魔法文明語、龍語 ｜ 弱點：物理傷害＋2點 ｜ 移動速度：15／30（飛行）',
    levelList: [13, 14, 15],
    levels: {
      13: [
        { name: '頭部', attackName: '牙(頭)', hit: 17, dmg: '2d+18', eva: 15, def: 14, hp: 119, maxHp: 119, mp: 84, maxMp: 84, lifeResist: 17, mindResist: 17 },
        { name: '軀幹', attackName: '尻尾(軀)', hit: 16, dmg: '2d+16', eva: 13, def: 16, hp: 133, maxHp: 133, mp: 30, maxMp: 30, lifeResist: 17, mindResist: 17 },
        { name: '翼1', attackName: '翼(×2)', hit: 15, dmg: '2d+14', eva: 13, def: 13, hp: 84, maxHp: 84, mp: 28, maxMp: 28, lifeResist: 17, mindResist: 17 },
        { name: '翼2', attackName: '翼(×2)', hit: 15, dmg: '2d+14', eva: 13, def: 13, hp: 84, maxHp: 84, mp: 28, maxMp: 28, lifeResist: 17, mindResist: 17 }
      ],
      14: [
        { name: '頭部', attackName: '牙(頭)', hit: 18, dmg: '2d+20', eva: 16, def: 15, hp: 128, maxHp: 128, mp: 90, maxMp: 90, lifeResist: 18, mindResist: 18 },
        { name: '軀幹', attackName: '尻尾(軀)', hit: 17, dmg: '2d+17', eva: 14, def: 18, hp: 142, maxHp: 142, mp: 36, maxMp: 36, lifeResist: 18, mindResist: 18 },
        { name: '翼1', attackName: '翼(×2)', hit: 17, dmg: '2d+16', eva: 14, def: 14, hp: 90, maxHp: 90, mp: 32, maxMp: 32, lifeResist: 18, mindResist: 18 },
        { name: '翼2', attackName: '翼(×2)', hit: 17, dmg: '2d+16', eva: 14, def: 14, hp: 90, maxHp: 90, mp: 32, maxMp: 32, lifeResist: 18, mindResist: 18 }
      ],
      15: [
        { name: '頭部', attackName: '牙(頭)', hit: 19, dmg: '2d+22', eva: 17, def: 16, hp: 137, maxHp: 137, mp: 96, maxMp: 96, lifeResist: 19, mindResist: 19 },
        { name: '軀幹', attackName: '尻尾(軀)', hit: 18, dmg: '2d+18', eva: 15, def: 20, hp: 151, maxHp: 151, mp: 42, maxMp: 42, lifeResist: 19, mindResist: 19 },
        { name: '翼1', attackName: '翼(×2)', hit: 18, dmg: '2d+18', eva: 15, def: 15, hp: 96, maxHp: 96, mp: 36, maxMp: 36, lifeResist: 19, mindResist: 19 },
        { name: '翼2', attackName: '翼(×2)', hit: 18, dmg: '2d+18', eva: 15, def: 15, hp: 96, maxHp: 96, mp: 36, maxMp: 36, lifeResist: 19, mindResist: 19 }
      ]
    },
    skills: '・●全身 ○＊＊無效、▶▶△練技（【強健之血】【甲蟲皮膚】【生命回復（7點回復）】）。\n・●頭部 ▶真語魔法、操靈魔法 10 級【前提：魔法指示】／魔力 14、○🗨▶魔法適性【前提：特殊能力完全解放】（《瞄準》《魔法收束》《魔法制御》《魔法擴大全部》《咒語破除》）、▶＊＊吐息【擴張：特殊能力完全解放】（威力30/C值⑩，1區域半徑6m/20，完全解放時可選「對象：1體」且不誤射）。\n・●軀幹 ○搭載＝2【前提：特殊能力解放】、🗨掃尾、○攻擊障礙＝不可・無。\n・●翼 ○飛翔、🗨渾身攻擊【前提：特殊能力解放】。',
    lore: ''
  },

  // ==================== 3. 騎獸：魔動機 ====================
  {
    id: '魔動ミニバイク',
    name: '【魔動迷你機車（魔動ミニバイク）】',
    nameJp: '魔動ミニバイク',
    price: '3,000G / 租借 300G',
    req: '適正 Lv 1～2',
    type: '騎獸：魔動機',
    effect: '知能：無 ｜ 知覺：機械 ｜ 語言：無 ｜ 弱點：魔法傷害＋2點 ｜ 移動速度：30（車輪）／－',
    levelList: [1, 2],
    levels: {
      1: [{ name: '衝撞', attackName: '衝撞', hit: 3, dmg: '2d+2', eva: 1, def: 3, hp: 25, maxHp: 25, mp: 0, maxMp: 0, lifeResist: 3, mindResist: 3 }],
      2: [{ name: '衝撞', attackName: '衝撞', hit: 4, dmg: '2d+3', eva: 2, def: 3, hp: 25, maxHp: 25, mp: 0, maxMp: 0, lifeResist: 3, mindResist: 3 }]
    },
    skills: '○惡路走破：無視立足點不佳造成的行動減值至－2為止。',
    lore: ''
  },
  {
    id: '魔動バイク',
    name: '【魔動機車（魔動バイク）】',
    nameJp: '魔動バイク',
    price: '10,000G / 租借 1,000G',
    req: '適正 Lv 3～6',
    type: '騎獸：魔動機',
    effect: '知能：無 ｜ 知覺：機械 ｜ 語言：無 ｜ 弱點：魔法傷害＋2點 ｜ 移動速度：50（車輪）／－',
    levelList: [3, 4, 5, 6],
    levels: {
      3: [{ name: '衝撞', attackName: '衝撞', hit: 5, dmg: '2d+4', eva: 5, def: 5, hp: 40, maxHp: 40, mp: 0, maxMp: 0, lifeResist: 6, mindResist: 6 }],
      4: [{ name: '衝撞', attackName: '衝撞', hit: 7, dmg: '2d+6', eva: 7, def: 5, hp: 40, maxHp: 40, mp: 0, maxMp: 0, lifeResist: 6, mindResist: 6 }],
      5: [{ name: '衝撞', attackName: '衝撞', hit: 8, dmg: '2d+8', eva: 8, def: 5, hp: 40, maxHp: 40, mp: 0, maxMp: 0, lifeResist: 6, mindResist: 6 }],
      6: [{ name: '衝撞', attackName: '衝撞', hit: 9, dmg: '2d+10', eva: 9, def: 5, hp: 40, maxHp: 40, mp: 0, maxMp: 0, lifeResist: 6, mindResist: 6 }]
    },
    skills: '・○惡路走破：無視立足點不佳減值至－2。\n・▶榴彈發射器【擴張：特殊能力解放】（騎手等級＋器用度加值／精神抵抗／半減）：僅限「限制移動」時使用（習得【特殊能力解放】後可於「通常移動」時使用）。消耗騎手 MP10，射程1(10m)/射擊，對「1區域(半徑3m)/5」造成「威力20/C值⑩＋（騎手等級＋智力加值）」炎屬性魔法傷害（使用後需由騎手主動作重新裝填）。',
    lore: ''
  },
  {
    id: '魔動バイクG',
    name: '【魔動機車G】',
    nameJp: '魔動バイクG',
    price: '10,000G＋60名譽點（僅限購入）',
    req: '適正 Lv 3～6',
    type: '騎獸：魔動機',
    effect: '知能：無 ｜ 知覺：機械 ｜ 語言：無 ｜ 弱點：魔法傷害＋2點 ｜ 移動速度：55（車輪）／－',
    sameAsId: '魔動バイク',
    moveBonus: 5,
    levelList: [3, 4, 5, 6],
    levels: {
      3: [{ name: '衝撞', attackName: '衝撞', hit: 5, dmg: '2d+4', eva: 5, def: 5, hp: 40, maxHp: 40, mp: 0, maxMp: 0, lifeResist: 6, mindResist: 6 }],
      4: [{ name: '衝撞', attackName: '衝撞', hit: 7, dmg: '2d+6', eva: 7, def: 5, hp: 40, maxHp: 40, mp: 0, maxMp: 0, lifeResist: 6, mindResist: 6 }],
      5: [{ name: '衝撞', attackName: '衝撞', hit: 8, dmg: '2d+8', eva: 8, def: 5, hp: 40, maxHp: 40, mp: 0, maxMp: 0, lifeResist: 6, mindResist: 6 }],
      6: [{ name: '衝撞', attackName: '衝撞', hit: 9, dmg: '2d+10', eva: 9, def: 5, hp: 40, maxHp: 40, mp: 0, maxMp: 0, lifeResist: 6, mindResist: 6 }]
    },
    skills: '・○惡路走破：無視立足點不佳減值至－2。\n・▶榴彈發射器【擴張：特殊能力解放】（同魔動機車）。',
    lore: '移動力＋5 的【魔動機車（魔動バイク）】，其餘數據與能力皆與魔動機車相同。'
  },
  {
    id: '高性能魔動バイク',
    name: '【高性能魔動機車】',
    nameJp: '高性能魔動バイク',
    price: '20,000G / 租借 2,000G',
    req: '適正 Lv 7～9',
    type: '騎獸：魔動機',
    effect: '知能：無 ｜ 知覺：機械 ｜ 語言：無 ｜ 弱點：魔法傷害＋2點 ｜ 移動速度：50（車輪）／－',
    levelList: [7, 8, 9],
    levels: {
      7: [{ name: '衝撞', attackName: '衝撞', hit: 9, dmg: '2d+10', eva: 9, def: 9, hp: 75, maxHp: 75, mp: 0, maxMp: 0, lifeResist: 10, mindResist: 10 }],
      8: [{ name: '衝撞', attackName: '衝撞', hit: 11, dmg: '2d+12', eva: 11, def: 9, hp: 75, maxHp: 75, mp: 0, maxMp: 0, lifeResist: 10, mindResist: 10 }],
      9: [{ name: '衝撞', attackName: '衝撞', hit: 12, dmg: '2d+14', eva: 12, def: 9, hp: 75, maxHp: 75, mp: 0, maxMp: 0, lifeResist: 10, mindResist: 10 }]
    },
    skills: '○惡路走破、▶榴彈發射器【擴張：特殊能力解放】（同魔動機車）。',
    lore: ''
  },
  {
    id: '高性能魔動バイクK',
    name: '【高性能魔動機車K】',
    nameJp: '高性能魔動バイクK',
    price: '20,000G＋100名譽點（僅限購入）',
    req: '適正 Lv 7～9',
    type: '騎獸：魔動機',
    effect: '知能：無 ｜ 知覺：機械 ｜ 語言：無 ｜ 弱點：魔法傷害＋2點 ｜ 移動速度：55（車輪）／－',
    sameAsId: '高性能魔動バイク',
    moveBonus: 5,
    levelList: [7, 8, 9],
    levels: {
      7: [{ name: '衝撞', attackName: '衝撞', hit: 9, dmg: '2d+10', eva: 9, def: 9, hp: 75, maxHp: 75, mp: 0, maxMp: 0, lifeResist: 10, mindResist: 10 }],
      8: [{ name: '衝撞', attackName: '衝撞', hit: 11, dmg: '2d+12', eva: 11, def: 9, hp: 75, maxHp: 75, mp: 0, maxMp: 0, lifeResist: 10, mindResist: 10 }],
      9: [{ name: '衝撞', attackName: '衝撞', hit: 12, dmg: '2d+14', eva: 12, def: 9, hp: 75, maxHp: 75, mp: 0, maxMp: 0, lifeResist: 10, mindResist: 10 }]
    },
    skills: '○惡路走破、▶榴彈發射器【擴張：特殊能力解放】（同魔動機車）。',
    lore: '移動力＋5 的【高性能魔動機車】，其餘數據與能力皆與高性能魔動機車相同。'
  },
  {
    id: 'スカイバイク',
    name: '【天翔機車（スカイバイク）】',
    nameJp: 'スカイバイク',
    price: '60,000G / 租借 6,000G',
    req: '適正 Lv 11～13',
    type: '騎獸：魔動機',
    effect: '知能：無 ｜ 知覺：機械 ｜ 語言：無 ｜ 弱點：魔法傷害＋2點 ｜ 移動速度：－／50（飛行）',
    levelList: [11, 12, 13],
    levels: {
      11: [{ name: '衝撞', attackName: '衝撞', hit: 14, dmg: '2d+14', eva: 14, def: 14, hp: 120, maxHp: 120, mp: 0, maxMp: 0, lifeResist: 14, mindResist: 14 }],
      12: [{ name: '衝撞', attackName: '衝撞', hit: 16, dmg: '2d+16', eva: 16, def: 14, hp: 120, maxHp: 120, mp: 0, maxMp: 0, lifeResist: 14, mindResist: 14 }],
      13: [{ name: '衝撞', attackName: '衝撞', hit: 17, dmg: '2d+18', eva: 17, def: 14, hp: 120, maxHp: 120, mp: 0, maxMp: 0, lifeResist: 14, mindResist: 14 }]
    },
    skills: '・○飛行：近戰命中・迴避＋1。\n・○高速脫離【前提：特殊能力解放】：選擇「全力移動」時可使用，視為擁有戰鬥特技《影走》移動；結束時騎獸受到「40」點確定傷害。\n・▶雷射砲【擴張：特殊能力完全解放】：消耗騎手 MP15，射程2(30m)/貫通，造成「威力30/C值⑩＋（騎手等級＋智力加值）」純能量屬性魔法傷害。',
    lore: ''
  },
  {
    id: 'スカイバイクS',
    name: '【天翔機車S】',
    nameJp: 'スカイバイクS',
    price: '60,000G＋150名譽點（僅限購入）',
    req: '適正 Lv 11～13',
    type: '騎獸：魔動機',
    effect: '知能：無 ｜ 知覺：機械 ｜ 語言：無 ｜ 弱點：魔法傷害＋2點 ｜ 移動速度：－／55（飛行）',
    sameAsId: 'スカイバイク',
    moveBonus: 5,
    levelList: [11, 12, 13],
    levels: {
      11: [{ name: '衝撞', attackName: '衝撞', hit: 14, dmg: '2d+14', eva: 14, def: 14, hp: 120, maxHp: 120, mp: 0, maxMp: 0, lifeResist: 14, mindResist: 14 }],
      12: [{ name: '衝撞', attackName: '衝撞', hit: 16, dmg: '2d+16', eva: 16, def: 14, hp: 120, maxHp: 120, mp: 0, maxMp: 0, lifeResist: 14, mindResist: 14 }],
      13: [{ name: '衝撞', attackName: '衝撞', hit: 17, dmg: '2d+18', eva: 17, def: 14, hp: 120, maxHp: 120, mp: 0, maxMp: 0, lifeResist: 14, mindResist: 14 }]
    },
    skills: '・○飛行：近戰命中・迴避＋1。\n・○高速脫離【前提：特殊能力解放】：選擇「全力移動」時可使用，視為擁有戰鬥特技《影走》移動；結束時騎獸受到「40」點確定傷害。\n・▶雷射砲【擴張：特殊能力完全解放】：消耗騎手 MP15，射程2(30m)/貫通，造成「威力30/C值⑩＋（騎手等級＋智力加值）」純能量屬性魔法傷害。',
    lore: '移動力＋5 的【天翔機車（スカイバイク）】，其餘數據與能力皆與天翔機車相同。'
  },
  {
    id: 'フローティングボード',
    name: '【浮遊滑板（フローティングボード）】',
    nameJp: 'フローティングボード',
    price: '2,000G / 租借 200G',
    req: '適正 Lv 1～3',
    type: '騎獸：魔動機',
    effect: '知能：無 ｜ 知覺：無 ｜ 語言：無 ｜ 弱點：雷屬性傷害＋3點 ｜ 移動速度：－／15（浮遊）',
    levelList: [1, 2, 3],
    levels: {
      1: [{ name: '機體', attackName: '無', hit: null, dmg: '-', eva: 2, def: 2, hp: 20, maxHp: 20, mp: 0, maxMp: 0, lifeResist: 4, mindResist: 4 }],
      2: [{ name: '機體', attackName: '無', hit: null, dmg: '-', eva: 3, def: 2, hp: 20, maxHp: 20, mp: 0, maxMp: 0, lifeResist: 4, mindResist: 4 }],
      3: [{ name: '機體', attackName: '無', hit: null, dmg: '-', eva: 4, def: 2, hp: 20, maxHp: 20, mp: 0, maxMp: 0, lifeResist: 4, mindResist: 4 }]
    },
    skills: '○機動力：以此騎獸進行通常移動且移動 1 區域或 10m 以上時，1輪內騎手近戰命中・迴避＋1。',
    lore: ''
  },
  {
    id: '高性能フローティングボード',
    name: '【高性能浮遊滑板】',
    nameJp: '高性能フローティングボード',
    price: '7,000G / 租借 700G',
    req: '適正 Lv 4～6',
    type: '騎獸：魔動機',
    effect: '知能：無 ｜ 知覺：無 ｜ 語言：無 ｜ 弱點：雷屬性傷害＋3點 ｜ 移動速度：－／20（浮遊）',
    levelList: [4, 5, 6],
    levels: {
      4: [{ name: '機體', attackName: '無', hit: null, dmg: '-', eva: 6, def: 4, hp: 35, maxHp: 35, mp: 0, maxMp: 0, lifeResist: 7, mindResist: 7 }],
      5: [{ name: '機體', attackName: '無', hit: null, dmg: '-', eva: 7, def: 4, hp: 35, maxHp: 35, mp: 0, maxMp: 0, lifeResist: 7, mindResist: 7 }],
      6: [{ name: '機體', attackName: '無', hit: null, dmg: '-', eva: 8, def: 4, hp: 35, maxHp: 35, mp: 0, maxMp: 0, lifeResist: 7, mindResist: 7 }]
    },
    skills: '・○機動力：同浮遊滑板。\n・▶空氣彈【前提：特殊能力解放】：消耗騎手 MP5，射程1(10m)/射擊，對「1體」造成「威力10/C值⑩＋（騎手等級＋智力加值）」風屬性魔法傷害。',
    lore: ''
  },
  {
    id: 'イクシードボード',
    name: '【超越滑板（イクシードボード）】',
    nameJp: 'イクシードボード',
    price: '15,000G / 租借 1,500G',
    req: '適正 Lv 7～9',
    type: '騎獸：魔動機',
    effect: '知能：無 ｜ 知覺：無 ｜ 語言：無 ｜ 弱點：雷屬性傷害＋3點 ｜ 移動速度：－／20（浮遊）',
    levelList: [7, 8, 9],
    levels: {
      7: [{ name: '機體', attackName: '無', hit: null, dmg: '-', eva: 10, def: 7, hp: 60, maxHp: 60, mp: 0, maxMp: 0, lifeResist: 11, mindResist: 11 }],
      8: [{ name: '機體', attackName: '無', hit: null, dmg: '-', eva: 11, def: 7, hp: 60, maxHp: 60, mp: 0, maxMp: 0, lifeResist: 11, mindResist: 11 }],
      9: [{ name: '機體', attackName: '無', hit: null, dmg: '-', eva: 12, def: 7, hp: 60, maxHp: 60, mp: 0, maxMp: 0, lifeResist: 11, mindResist: 11 }]
    },
    skills: '・○機動力Ⅱ：通常移動 1 區域或 10m 以上時，1輪內騎手近戰命中・迴避＋2。\n・○緊急迴避【前提：人馬一體】：騎手或騎獸進行迴避判定時，可在確認出目後重骰1次（1日1次）。\n・▶空氣彈Ⅱ【前提：特殊能力解放】：消耗騎手 MP7，射程1(10m)/射擊，對「1體」造成「威力20/C值⑩＋（騎手等級＋智力加值）」風屬性魔法傷害。',
    lore: ''
  },
  {
    id: 'カルキノス',
    name: '【巨蟹機甲（カルキノス）】',
    nameJp: 'カルキノス',
    price: '15,000G / 租借 1,500G',
    req: '適正 Lv 5～7（部位數：2／核心：無）',
    type: '騎獸：魔動機',
    effect: '知能：聽從命令 ｜ 知覺：機械 ｜ 語言：無 ｜ 弱點：衝擊屬性傷害＋3點 ｜ 移動速度：30（車輪）／－',
    levelList: [5, 6, 7],
    levels: {
      5: [
        { name: '軀幹', attackName: '腳(軀)', hit: 7, dmg: '2d+5', eva: 7, def: 7, hp: 65, maxHp: 65, mp: 0, maxMp: 0, lifeResist: 9, mindResist: 8 },
        { name: '螯', attackName: '螯', hit: 8, dmg: '2d+8', eva: 6, def: 5, hp: 50, maxHp: 50, mp: 0, maxMp: 0, lifeResist: 9, mindResist: 8 }
      ],
      6: [
        { name: '軀幹', attackName: '腳(軀)', hit: 8, dmg: '2d+6', eva: 8, def: 7, hp: 65, maxHp: 65, mp: 0, maxMp: 0, lifeResist: 9, mindResist: 8 },
        { name: '螯', attackName: '螯', hit: 9, dmg: '2d+9', eva: 7, def: 5, hp: 50, maxHp: 50, mp: 0, maxMp: 0, lifeResist: 9, mindResist: 8 }
      ],
      7: [
        { name: '軀幹', attackName: '腳(軀)', hit: 9, dmg: '2d+8', eva: 9, def: 7, hp: 65, maxHp: 65, mp: 0, maxMp: 0, lifeResist: 9, mindResist: 8 },
        { name: '螯', attackName: '螯', hit: 10, dmg: '2d+10', eva: 8, def: 5, hp: 50, maxHp: 50, mp: 0, maxMp: 0, lifeResist: 9, mindResist: 8 }
      ]
    },
    skills: '●軀幹\n・▶防禦之泡／【前提：特殊能力解放】：射程接觸，1輪內使1體受到的物理・魔法傷害－2（雷屬性無效）。\n・○驅動機關：［軀幹］HP降至0以下時無法移動且失去多足形態能力。\n・○多足形態：主動作切換為多足形態時，移動速度變為「15(多足)/15(水中)」，並獲得「○水中移動・水中適正」「○姿勢制御」「○螯之連續攻擊」。',
    lore: ''
  },
  {
    id: 'グレートカルキノス',
    name: '【大巨蟹機甲（グレートカルキノス）】',
    nameJp: 'グレートカルキノス',
    price: '30,000G / 租借 3,000G',
    req: '適正 Lv 8～10（部位數：3／核心：無）',
    type: '騎獸：魔動機',
    effect: '知能：聽從命令 ｜ 知覺：機械 ｜ 語言：無 ｜ 弱點：衝擊屬性傷害＋3點 ｜ 移動速度：30（車輪）／－',
    levelList: [8, 9, 10],
    levels: {
      8: [
        { name: '軀幹', attackName: '腳(軀)', hit: 11, dmg: '2d+10', eva: 10, def: 10, hp: 90, maxHp: 90, mp: 0, maxMp: 0, lifeResist: 13, mindResist: 12 },
        { name: '右螯', attackName: '右・左螯', hit: 12, dmg: '2d+13', eva: 12, def: 5, hp: 60, maxHp: 60, mp: 0, maxMp: 0, lifeResist: 13, mindResist: 12 },
        { name: '左螯', attackName: '右・左螯', hit: 12, dmg: '2d+13', eva: 12, def: 5, hp: 60, maxHp: 60, mp: 0, maxMp: 0, lifeResist: 13, mindResist: 12 }
      ],
      9: [
        { name: '軀幹', attackName: '腳(軀)', hit: 12, dmg: '2d+12', eva: 11, def: 10, hp: 90, maxHp: 90, mp: 0, maxMp: 0, lifeResist: 13, mindResist: 12 },
        { name: '右螯', attackName: '右・左螯', hit: 13, dmg: '2d+14', eva: 13, def: 5, hp: 60, maxHp: 60, mp: 0, maxMp: 0, lifeResist: 13, mindResist: 12 },
        { name: '左螯', attackName: '右・左螯', hit: 13, dmg: '2d+14', eva: 13, def: 5, hp: 60, maxHp: 60, mp: 0, maxMp: 0, lifeResist: 13, mindResist: 12 }
      ],
      10: [
        { name: '軀幹', attackName: '腳(軀)', hit: 13, dmg: '2d+13', eva: 12, def: 10, hp: 90, maxHp: 90, mp: 0, maxMp: 0, lifeResist: 13, mindResist: 12 },
        { name: '右螯', attackName: '右・左螯', hit: 14, dmg: '2d+16', eva: 14, def: 5, hp: 60, maxHp: 60, mp: 0, maxMp: 0, lifeResist: 13, mindResist: 12 },
        { name: '左螯', attackName: '右・左螯', hit: 14, dmg: '2d+16', eva: 14, def: 5, hp: 60, maxHp: 60, mp: 0, maxMp: 0, lifeResist: 13, mindResist: 12 }
      ]
    },
    skills: '●軀幹\n同【巨蟹機甲】，多足形態下左右雙螯皆可各自觸發連續攻擊。',
    lore: ''
  },
  {
    id: 'フライングカルキノス',
    name: '【飛行巨蟹機甲（フライングカルキノス）】',
    nameJp: 'フライングカルキノス',
    price: '150,000G / 租借 15,000G',
    req: '適正 Lv 11～14（部位數：3／核心：無）',
    type: '騎獸：魔動機',
    effect: '知能：聽從命令 ｜ 知覺：機械 ｜ 語言：無 ｜ 弱點：衝擊屬性傷害＋3點 ｜ 移動速度：30（車輪）／－',
    levelList: [11, 12, 13, 14],
    levels: {
      11: [
        { name: '軀幹', attackName: '腳(軀)', hit: 15, dmg: '2d+14', eva: 14, def: 15, hp: 130, maxHp: 130, mp: 0, maxMp: 0, lifeResist: 16, mindResist: 15 },
        { name: '右螯', attackName: '右・左螯', hit: 16, dmg: '2d+17', eva: 15, def: 10, hp: 80, maxHp: 80, mp: 0, maxMp: 0, lifeResist: 16, mindResist: 15 },
        { name: '左螯', attackName: '右・左螯', hit: 16, dmg: '2d+17', eva: 15, def: 10, hp: 80, maxHp: 80, mp: 0, maxMp: 0, lifeResist: 16, mindResist: 15 }
      ],
      12: [
        { name: '軀幹', attackName: '腳(軀)', hit: 16, dmg: '2d+16', eva: 15, def: 15, hp: 130, maxHp: 130, mp: 0, maxMp: 0, lifeResist: 16, mindResist: 15 },
        { name: '右螯', attackName: '右・左螯', hit: 17, dmg: '2d+18', eva: 16, def: 10, hp: 80, maxHp: 80, mp: 0, maxMp: 0, lifeResist: 16, mindResist: 15 },
        { name: '左螯', attackName: '右・左螯', hit: 17, dmg: '2d+18', eva: 16, def: 10, hp: 80, maxHp: 80, mp: 0, maxMp: 0, lifeResist: 16, mindResist: 15 }
      ],
      13: [
        { name: '軀幹', attackName: '腳(軀)', hit: 17, dmg: '2d+17', eva: 16, def: 15, hp: 130, maxHp: 130, mp: 0, maxMp: 0, lifeResist: 16, mindResist: 15 },
        { name: '右螯', attackName: '右・左螯', hit: 19, dmg: '2d+19', eva: 17, def: 10, hp: 80, maxHp: 80, mp: 0, maxMp: 0, lifeResist: 16, mindResist: 15 },
        { name: '左螯', attackName: '右・左螯', hit: 19, dmg: '2d+19', eva: 17, def: 10, hp: 80, maxHp: 80, mp: 0, maxMp: 0, lifeResist: 16, mindResist: 15 }
      ],
      14: [
        { name: '軀幹', attackName: '腳(軀)', hit: 18, dmg: '2d+19', eva: 18, def: 15, hp: 130, maxHp: 130, mp: 0, maxMp: 0, lifeResist: 16, mindResist: 15 },
        { name: '右螯', attackName: '右・左螯', hit: 20, dmg: '2d+20', eva: 19, def: 10, hp: 80, maxHp: 80, mp: 0, maxMp: 0, lifeResist: 16, mindResist: 15 },
        { name: '左螯', attackName: '右・左螯', hit: 20, dmg: '2d+20', eva: 19, def: 10, hp: 80, maxHp: 80, mp: 0, maxMp: 0, lifeResist: 16, mindResist: 15 }
      ]
    },
    skills: '●軀幹\n・▶防禦之泡／【前提：特殊能力解放】：同巨蟹機甲。\n・○飛行形態：主動作切換為飛行形態時，獲得「○飛翔（速度－/20飛行，近戰命中・迴避＋1）」「○吊掛（搭載＝1）【前提：特殊能力完全解放】（可吊掛1名角色或250kg物體）」「○螯之連續攻擊」。',
    lore: ''
  }
];

// ==================== 4. 騎獸攜行、再生與武裝道具 ====================
export const mountEquipmentData = [
  // 攜行與再生道具
  { name: "〈騎獸契約證〉", nameJp: "騎獣契約証", price: "200G～", req: "騎手專用", type: "騎獸攜行／再生", effect: "租借並攜帶「動物」「幻獸」騎獸。", note: "騎獸攜行用道具。" },
  { name: "〈騎獸契約晶球〉", nameJp: "騎獣契約スフィア", price: "200G～", req: "騎手專用", type: "騎獸攜行／再生", effect: "租借並攜帶「魔動機」騎獸。", note: "騎獸攜行用道具。" },
  { name: "〈騎獸專有證〉", nameJp: "騎獣専有証", price: "－", req: "騎手專用", type: "騎獸攜行／再生", effect: "攜帶購入的「動物」「幻獸」騎獸。", note: "騎獸攜行用道具。" },
  { name: "〈騎獸專有晶球〉", nameJp: "騎獣専有スフィア", price: "－", req: "騎手專用", type: "騎獸攜行／再生", effect: "攜帶購入的「魔動機」騎獸。", note: "騎獸攜行用道具。" },
  { name: "〈騎獸縮小之札Ⅰ〉", nameJp: "騎獣縮小の札Ⅰ", price: "100G", req: "騎手專用", type: "騎獸攜行／再生", effect: "收納 3 級以下的「動物」「幻獸」騎獸，並可以輔助動作還原。", note: "騎獸攜行用道具。" },
  { name: "〈騎獸縮小之札Ⅱ〉", nameJp: "騎獣縮小の札Ⅱ", price: "500G", req: "騎手專用", type: "騎獸攜行／再生", effect: "收納 7 級以下的「動物」「幻獸」騎獸，並可以輔助動作還原。", note: "騎獸攜行用道具。" },
  { name: "〈騎獸縮小之札Ⅲ〉", nameJp: "騎獣縮小の札Ⅲ", price: "2,000G", req: "騎手專用", type: "騎獸攜行／再生", effect: "收納 10 級以下的「動物」「幻獸」騎獸，並可以輔助動作還原。", note: "騎獸攜行用道具。" },
  { name: "〈魔動機車收納晶球〉", nameJp: "魔動バイク収納スフィア", price: "10,000G", req: "騎手專用", type: "騎獸攜行／再生", effect: "收納「魔動機」騎獸，並可以輔助動作取出／收入。", note: "騎獸攜行用道具。" },
  { name: "〈部位再生秘藥〉", nameJp: "部位再生の秘薬", price: "依騎獸而異", req: "動物、幻獸", type: "騎獸攜行／再生", effect: "花費 10 分鐘自然再生缺損的動物・幻獸部位，使其機能恢復並將 HP 回復至「1」點。", note: "騎獸再生用道具。" },
  { name: "〈修復工具組〉", nameJp: "レストアキット", price: "5,000G", req: "魔動機", type: "騎獸攜行／再生", effect: "花費 1 小時修理被破壞的魔動機部位，使其機能恢復並將 HP 回復至「1」點。", note: "騎獸再生用道具。" },

  // 騎獸用武器
  { name: "〈巨角〉", nameJp: "ビッグホーン", price: "800G", req: "動物、幻獸", type: "騎獸用武器", effect: "打擊點＋1", note: "每個部位可裝備1件武器與1件防具；不可進行武器防具強化或深淵強化。" },
  { name: "〈側翼刀刃〉", nameJp: "サイドブレード", price: "800G", req: "魔動機", type: "騎獸用武器", effect: "命中力判定－1、打擊點＋2", note: "騎獸用武器。" },
  { name: "〈鋼鐵鉚釘〉", nameJp: "アイアンリベット", price: "2,000G", req: "動物、幻獸", type: "騎獸用武器", effect: "打擊點＋2", note: "騎獸用武器。" },
  { name: "〈閃擊戰鎚〉", nameJp: "フリッカーハンマー", price: "3,000G", req: "動物、幻獸、魔動機", type: "騎獸用武器", effect: "命中力判定＋1", note: "騎獸用武器。" },
  { name: "〈閃擊星辰〉", nameJp: "フリッカースター", price: "3,000G＋20名譽點", req: "動物、幻獸、魔動機（僅限專有騎獸）", type: "騎獸用武器", effect: "命中力判定＋1", note: "僅限專有騎獸裝備。" },
  { name: "〈刃角〉", nameJp: "ブレードホーン", price: "5,000G", req: "動物、幻獸", type: "騎獸用武器", effect: "打擊點＋3", note: "騎獸用武器。" },
  { name: "〈金屬巨角〉", nameJp: "メタルホーン", price: "5,000G＋20名譽點", req: "動物、幻獸（僅限專有騎獸）", type: "騎獸用武器", effect: "打擊點＋3", note: "僅限專有騎獸裝備。" },
  { name: "〈魔導泰坦裝甲板〉", nameJp: "マナタイトプレート", price: "15,000G", req: "動物、幻獸、魔動機（魔法武器）", type: "騎獸用武器", effect: "打擊點＋4（此部位的攻擊視為魔法武器攻擊）", note: "魔法武器。" },
  { name: "〈魔導泰坦巨角〉", nameJp: "マナタイトホーン", price: "15,000G＋50名譽點", req: "動物、幻獸、魔動機（魔法武器／僅限專有騎獸）", type: "騎獸用武器", effect: "打擊點＋4（此部位的攻擊視為魔法武器攻擊）", note: "魔法武器、僅限專有騎獸裝備。" },

  // 騎獸用防具
  { name: "〈騎獸用皮鎧〉", nameJp: "騎獣用革鎧", price: "300G", req: "動物、幻獸", type: "騎獸用防具", effect: "防護點＋1", note: "騎獸用防具。" },
  { name: "〈騎獸用鎖子甲〉", nameJp: "騎獣用鎖かたびら", price: "1,000G", req: "動物、幻獸", type: "騎獸用防具", effect: "防護點＋2", note: "騎獸用防具。" },
  { name: "〈抗魔貼膜〉", nameJp: "アンチマジックシール", price: "2,000G", req: "魔動機", type: "騎獸用防具", effect: "魔法傷害－1", note: "騎獸用防具。" },
  { name: "〈騎獸用甲冑〉", nameJp: "騎獣用甲冑", price: "3,000G", req: "動物、幻獸", type: "騎獸用防具", effect: "防護點＋3", note: "騎獸用防具。" },
  { name: "〈空白裝甲板〉", nameJp: "ブランクプレート", price: "3,000G", req: "魔動機", type: "騎獸用防具", effect: "最大 HP＋10", note: "騎獸用防具。" },
  { name: "〈疾風外衣〉", nameJp: "ウィンドコート", price: "4,000G", req: "動物、幻獸", type: "騎獸用防具", effect: "迴避力＋1、防護點＋2", note: "騎獸用防具。" },
  { name: "〈抗性屏障〉", nameJp: "レジストバリアー", price: "8,000G", req: "魔動機", type: "騎獸用防具", effect: "魔法傷害－2", note: "騎獸用防具。" },
  { name: "〈守護者外殼〉", nameJp: "ガードナーシェル", price: "12,000G", req: "動物、幻獸、魔動機", type: "騎獸用防具", effect: "迴避力判定－1、防護點＋4", note: "騎獸用防具。" },
  { name: "〈魔擴徽章Ⅰ〉", nameJp: "魔拡ワッペンⅠ", price: "800G", req: "動物、幻獸", type: "騎獸用防具", effect: "防護點＋1、最大 MP＋1", note: "騎獸用防具。" },
  { name: "〈魔擴紋章Ⅰ〉", nameJp: "魔拡エンブレムⅠ", price: "800G＋20名譽點", req: "動物、幻獸（僅限專有騎獸）", type: "騎獸用防具", effect: "防護點＋1、最大 MP＋2", note: "僅限專有騎獸裝備。" },
  { name: "〈魔擴徽章Ⅱ〉", nameJp: "魔拡ワッペンⅡ", price: "2,500G", req: "動物、幻獸", type: "騎獸用防具", effect: "防護點＋2、最大 MP＋3", note: "騎獸用防具。" },
  { name: "〈魔擴紋章Ⅱ〉", nameJp: "魔拡エンブレムⅡ", price: "2,500G＋50名譽點", req: "動物、幻獸（僅限專有騎獸）", type: "騎獸用防具", effect: "防護點＋2、最大 MP＋4", note: "僅限專有騎獸裝備。" },

  // 尼費爾吉特區新增騎獸用武裝
  {
    name: "〈殺戮者雪橇〉",
    nameJp: "スレイヤースレイ",
    price: "2,400G",
    req: "動物、幻獸（魔法道具）",
    type: "騎獸用武器",
    effect: "騎藝【衝鋒（チャージ）】攻擊時，基本戰鬥追加傷害 +5；上級・熟練戰鬥追加傷害改為「移動距離 ÷ 2（無條件進位，上限 10）」。",
    note: "知名度：9／魔法道具、騎獸用武器，幾乎沒有載貨空間。"
  }
];
export const mountAnimalData = mountDatabase.filter(x => x.type === '騎獸：動物');
export const mountMythicalData = mountDatabase.filter(x => x.type === '騎獸：幻獸');
export const mountMagitechData = mountDatabase.filter(x => x.type === '騎獸：魔動機');