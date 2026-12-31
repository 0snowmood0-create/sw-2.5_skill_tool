// ==================== 各職業技能與魔法資料匯入 ====================
import { bardSongsData } from './data-bards.js';
import { magitechData } from './data-magitech.js';
import { sorcererData } from './data-sorcerer.js';
import { sorceryData } from './data-sorcery.js';
import { wizardData } from './data-wizard.js';
import { divineData, specialDivineSpellsData } from './data-divine.js';
import { fairyData } from './data-fairy.js';
import { alchemistData } from './data-alchemist.js';
import { bibliomancerSpellsData } from './data-bibliomancer.js';
import { darkhunterData } from './data-darkhunter.js';
import { druidData } from './data-druid.js';
import { warLeaderData } from './data-warLeader.js';
import { geomancerData } from './data-geomancer.js';
import { abyssgazerData } from './data-abyssgazer.js';
import { riderData } from './data-rider.js';
import { enhancerData } from './data-enhancer.js';
import { combatFeatsData, passiveFeatsData, majorActionFeatsData, autoFeatsData } from './data-combatFeats.js';
import { vitalsmithSkillsData } from './data-vitalsmith.js';
import { witchSkillsData } from './data-witch.js';
import { demonData } from './data-demon.js';

// ==================== 道具與裝備資料匯入 ====================
import { accessoriesData } from './Item/data-accessories.js';
import { ammoItemsData } from './Item/data-ammo.js';
import { metalArmorData } from './Item/data-armor-metal.js';
import { nonmetalArmorData } from './Item/data-armor-nonmetal.js';
import { geographsData } from './Item/data-geographs.js';
import { golemsData } from './Item/data-golems.js';
import { grimoiresData } from './Item/data-grimoires.js';
import { herbsPotionsData, alchemyMaterialCardsData } from './Item/data-herbs-potions.js';
import { generalItemsData } from './Item/data-items-general.js';
import { livingExpensesData } from './Item/data-living-expenses.js';
import { shieldsData } from './Item/data-shields.js';
import { skillItemsData } from './Item/data-skill-items.js';
import { specialInstrumentsData } from './Item/data-special-instruments.js';
import { axeWeaponsData } from './Item/data-weapons-axe.js';
import { bowWeaponsData } from './Item/data-weapons-bow.js';
import { crossbowWeaponsData } from './Item/data-weapons-crossbow.js';
import { firearmWeaponsData } from './Item/data-weapons-firearm.js';
import { flailWeaponsData } from './Item/data-weapons-flail.js';
import { grapplingWeaponsData } from './Item/data-weapons-grappling.js';
import { maceWeaponsData } from './Item/data-weapons-mace.js';
import { spearWeaponsData } from './Item/data-weapons-spear.js';
import { staffWeaponsData } from './Item/data-weapons-staff.js';
import { swordWeaponsData } from './Item/data-weapons-sword.js';
import { throwingWeaponsData } from './Item/data-weapons-throwing.js';
import { warhammerWeaponsData } from './Item/data-weapons-warhammer.js';
import { magitechWeaponData, magitechWeaponCategoryRules } from './Item/data-magitech_weapon.js';
import { magitechArmamentData } from './Item/data-magitech-armament.js';
import {
  mountAnimalData,
  mountMythicalData,
  mountMagitechData,
  mountEquipmentData,
} from './Item/data-mounts.js';

export { magitechWeaponCategoryRules };

// ==================== 通用工具函式 ====================
const asArray = (val) => (Array.isArray(val) ? val : []);
const toTaggedItems = (val, category, force = false) =>
  asArray(val).map((item) => ({
    ...item,
    category: force ? category : (item.category || category),
  }));

// ==================== 特殊資料正規化 ====================
// 1. 魔像資料
const allGolemItems = [
  ...asArray(golemsData?.golems),
  ...asArray(golemsData?.enhancements),
];

// 2. 魔導武器（補齊卡片欄位別名 + 完整顯示機構特徵、第二形態共通能力與個體備註）
const magitechRuleByZhCategory = Object.values(magitechWeaponCategoryRules || {}).reduce((acc, rule) => {
  acc[rule.category] = rule;
  return acc;
}, {});

const formattedMagitechWeapons = asArray(magitechWeaponData).map((item) => {
  const rule = magitechRuleByZhCategory[item.category];
  const traitsList = rule?.secondFormCommonTraits || rule?.secondFormTraits || [];
  const secondFormText = traitsList.length > 0
    ? traitsList.map((t) => `【${t.name}】${t.description}`).join('\n')
    : '';

  const fullDescription = [
    rule?.description ? `◆ 機構特徵：${rule.description}` : '',
    secondFormText ? `◆ 第二形態解說：\n${secondFormText}` : '',
    item.remarks ? `◆ 個別備註：${item.remarks}` : '',
  ].filter(Boolean).join('\n\n');

  const hitValue = item.hitMod ?? 0;
  const formattedAcc = hitValue >= 0 ? `+${hitValue}` : `${hitValue}`;
  const formattedPower = item.extraDamageMod
    ? `${item.power}${item.extraDamageMod > 0 ? `+${item.extraDamageMod}` : item.extraDamageMod}`
    : item.power;

  return {
    ...item,
    isMagitechWeapon: true,
    subCategory: item.category,
    category: '武器-魔導武器',
    // 對齊主程式 renderItemCard 讀取的欄位名稱
    req_str: item.reqStr,
    acc: formattedAcc,
    power: formattedPower,
    crit: item.critValue,
    req: [item.remarks, item.isSecondForm ? '第二形態' : ''].filter(Boolean).join(' / ') || '魔動機術／魔導武器',
    // 保留原有別名相容性
    strReq: item.reqStr,
    requiredStrength: item.reqStr,
    accuracy: hitValue,
    hit: hitValue,
    critical: item.critValue,
    cValue: item.critValue,
    extraDamage: item.extraDamageMod ?? 0,
    description: item.description || fullDescription,
    effect: item.effect || fullDescription,
    secondFormDescription: secondFormText,
  };
});

// 3. 藥草、藥水與煉金卡片（統一 category 為 '藥水/煉金卡片' 並自動補齊 id）
const formattedHerbsPotions = asArray(herbsPotionsData).map((item, idx) => ({
  ...item,
  id: item.id || `herb_potion_${String(idx + 1).padStart(2, '0')}`,
  category: '藥水/煉金卡片',
  subCategory: item.subCategory || '藥草藥水',
}));

const formattedAlchemyCards = asArray(alchemyMaterialCardsData).map((item, idx) => ({
  ...item,
  id: item.id || `alchemy_card_${String(idx + 1).padStart(2, '0')}`,
  category: '藥水/煉金卡片',
  subCategory: item.subCategory || '煉金卡片',
}));

// ==================== 統一標記分類並合併為全域道具陣列 ====================
export const allItemsData = [
  ...toTaggedItems(accessoriesData, '飾品裝備'),
  ...toTaggedItems(ammoItemsData, '彈藥/消耗品'),
  ...toTaggedItems(axeWeaponsData, '武器-斧'),
  ...toTaggedItems(bowWeaponsData, '武器-弓'),
  ...toTaggedItems(crossbowWeaponsData, '武器-弩'),
  ...toTaggedItems(flailWeaponsData, '武器-連枷'),
  ...toTaggedItems(allGolemItems, '魔像/強化物件'),
  ...toTaggedItems(grapplingWeaponsData, '武器-格鬥/抓握'),
  ...toTaggedItems(firearmWeaponsData, '武器-魔導槍'),
  ...formattedMagitechWeapons,
  ...toTaggedItems(grimoiresData, '魔導書'),
  ...toTaggedItems(skillItemsData, '技能道具'),
  ...toTaggedItems(specialInstrumentsData, '樂器/吟遊詩人'),
  ...toTaggedItems(generalItemsData, '一般冒險道具'),
  ...toTaggedItems(livingExpensesData, '生活與交通工具'),
  ...toTaggedItems(maceWeaponsData, '武器-釘頭槌'),
  ...toTaggedItems(metalArmorData, '防具-金屬鎧甲'),
  ...toTaggedItems(nonmetalArmorData, '防具-非金屬鎧甲'),
  ...formattedHerbsPotions,
  ...formattedAlchemyCards,
  ...toTaggedItems(shieldsData, '防具-盾牌'),
  ...toTaggedItems(spearWeaponsData, '武器-槍'),
  ...toTaggedItems(staffWeaponsData, '武器-長杖'),
  ...toTaggedItems(swordWeaponsData, '武器-劍'),
  ...toTaggedItems(throwingWeaponsData, '武器-投擲'),
  ...toTaggedItems(warhammerWeaponsData, '武器-戰錘'),
  ...toTaggedItems(geographsData, '地貌儀'),
  ...toTaggedItems(mountAnimalData, '騎獸-動物'),
  ...toTaggedItems(mountMythicalData, '騎獸-幻獸'),
  ...toTaggedItems(mountMagitechData, '騎獸-魔動機'),
  ...toTaggedItems(mountEquipmentData, '騎獸裝備與道具'),
  ...toTaggedItems(magitechArmamentData, '魔動兵裝'),
];

// ==================== 整合導出 allSkillsData ====================
export const allSkillsData = [
  // 職業技能與魔法
  ...asArray(bardSongsData),
  ...asArray(magitechData),
  ...asArray(sorcererData),
  ...asArray(sorceryData),
  ...asArray(wizardData),
  ...asArray(divineData),
  ...asArray(specialDivineSpellsData),
  ...asArray(fairyData),
  ...asArray(alchemistData),
  ...asArray(bibliomancerSpellsData),
  ...asArray(darkhunterData),
  ...asArray(druidData),
  ...asArray(warLeaderData),
  ...asArray(geomancerData),
  ...asArray(abyssgazerData),
  ...asArray(riderData),
  ...asArray(enhancerData),
  ...asArray(combatFeatsData),
  ...asArray(passiveFeatsData),
  ...asArray(majorActionFeatsData),
  ...asArray(autoFeatsData),
  ...asArray(vitalsmithSkillsData),
  ...asArray(witchSkillsData),
  ...asArray(demonData),
  // 道具與裝備（直接複用已正規化完成的全域道具陣列）
  ...allItemsData,
];