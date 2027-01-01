// ==================== 各職業技能與魔法資料匯入（已改由 GAS 載入，暫時註解保留） ====================
/*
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
*/

// ==================== 道具與裝備資料匯入（已改由 GAS 載入，暫時註解保留） ====================
/*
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
*/

export const magitechWeaponCategoryRules = {};

// ==================== 全域陣列（由 GAS Web App 填入） ====================
export let allSkillsData = [];
export let allItemsData = [];

// ==================== GAS 部署網址 ====================
export const GAS_SKILLS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbw67XIHAiG9CXVD2usujtL0GjuEI5WExd4wDvhQHi3zRw37lnVmSz85ZZ_34GZtr0A8rw/exec';
export const GAS_ITEMS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbwNnc2IPgjABSTEbvQs7XOLuLFzOa3mOdl_h5ft3abTNrDSKALe9mx2t1L-2652w7AX/exec';

// ==================== 快取與輔助工具 ====================
const SKILLS_CACHE_KEY = 'sw25_skills_cache_v1';
const ITEMS_CACHE_KEY = 'sw25_items_cache_v1';
const CACHE_TTL_MS = 12 * 60 * 60 * 1000; // 12 小時內優先使用本機快取
const FETCH_TIMEOUT_MS = 15000;

const HIDDEN_EXTRA_KEYS = new Set([
  'powerTable',
  'tableName',
  'raw',
  'sourceSheet',
  'sourceSchema',
  'sourceId',
]);

function readCache(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeCache(key, data, updatedAt = new Date().toISOString()) {
  try {
    localStorage.setItem(key, JSON.stringify({
      savedAt: Date.now(),
      updatedAt,
      data,
    }));
  } catch (e) {
    console.warn(`[Cache] 寫入 ${key} 失敗（可能超過 localStorage 容量）:`, e);
  }
}

async function fetchJsonWithTimeout(url, timeoutMs = FETCH_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      cache: 'no-store',
      redirect: 'follow',
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function appendQuery(url, key, val) {
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}${encodeURIComponent(key)}=${encodeURIComponent(val)}`;
}

function cleanSkillItem(item) {
  if (!item || typeof item !== 'object') return null;
  if (item.extra && typeof item.extra === 'object' && !Array.isArray(item.extra)) {
    const cleaned = {};
    for (const [k, v] of Object.entries(item.extra)) {
      if (HIDDEN_EXTRA_KEYS.has(k)) continue;
      if (v === null || v === undefined || v === '') continue;
      if (typeof v === 'object' && !Array.isArray(v)) continue;
      cleaned[k] = v;
    }
    return { ...item, extra: cleaned };
  }
  return item;
}

// ==================== 技能資料寫入與載入 ====================
export function setGasSkillsData(payload) {
  let flatSkills = [];

  if (Array.isArray(payload)) {
    flatSkills = payload;
  } else if (payload && typeof payload === 'object') {
    if (Array.isArray(payload.data)) {
      flatSkills = payload.data;
    } else if (payload.data && typeof payload.data === 'object') {
      flatSkills = Object.values(payload.data).flat();
    } else {
      flatSkills = Object.values(payload).filter(Array.isArray).flat();
    }
  }

  allSkillsData = flatSkills.map(cleanSkillItem).filter(Boolean);
}

export async function loadGasSkillsData(url = GAS_SKILLS_WEB_APP_URL, { force = false } = {}) {
  const cached = readCache(SKILLS_CACHE_KEY);
  if (Array.isArray(cached?.data) && cached.data.length > 0 && allSkillsData.length === 0) {
    allSkillsData = cached.data;
  }

  if (!url || url.includes('請填入你的技能表部署ID')) {
    console.warn('[GAS Skills] 尚未設定有效的 GAS_SKILLS_WEB_APP_URL');
    return allSkillsData;
  }

  const isFresh = cached && (Date.now() - (cached.savedAt || 0) < CACHE_TTL_MS);
  if (!force && isFresh && allSkillsData.length > 0) {
    return allSkillsData;
  }

  const targetUrl = force ? appendQuery(url, 'refresh', '1') : url;
  const payload = await fetchJsonWithTimeout(targetUrl);

  setGasSkillsData(payload);
  writeCache(SKILLS_CACHE_KEY, allSkillsData, payload?.updatedAt);
  return allSkillsData;
}

// ==================== 道具資料寫入與載入 ====================
export function setGasItemsData(payload) {
  allItemsData = payload;
  extractMountDatabaseFromItems(payload);
}

export async function loadGasItemsData(
  url = GAS_ITEMS_WEB_APP_URL,
  { includeManifestSheets = true, force = false } = {}
) {
  const cached = readCache(ITEMS_CACHE_KEY);
  if (cached?.data && (!allItemsData || (Array.isArray(allItemsData) && allItemsData.length === 0))) {
    allItemsData = cached.data;
  }

  if (!url) return allItemsData;

  const isFresh = cached && (Date.now() - (cached.savedAt || 0) < CACHE_TTL_MS);
  if (!force && isFresh && allItemsData) {
    return allItemsData;
  }

  const targetUrl = force ? appendQuery(url, 'refresh', '1') : url;
  const payload = await fetchJsonWithTimeout(targetUrl);

  // 相容 doGet() 全量 { data: { 分頁: [...] } } 或 { items: [...] }
  if (payload?.data && typeof payload.data === 'object') {
    setGasItemsData(payload);
    writeCache(ITEMS_CACHE_KEY, payload, payload.updatedAt);
    return allItemsData;
  }
  if (Array.isArray(payload?.items)) {
    setGasItemsData(payload.items);
    writeCache(ITEMS_CACHE_KEY, payload.items, payload.updatedAt);
    return allItemsData;
  }

  // 若只回傳 manifest，則逐分頁抓回
  if (includeManifestSheets && Array.isArray(payload?.sheets)) {
    const merged = {};
    await Promise.all(
      payload.sheets.map(async (s) => {
        let sheetUrl = appendQuery(url, 'sheet', s.name);
        if (force) sheetUrl = appendQuery(sheetUrl, 'refresh', '1');
        try {
          const j = await fetchJsonWithTimeout(sheetUrl);
          merged[s.name] = Array.isArray(j?.items) ? j.items : [];
        } catch {
          merged[s.name] = [];
        }
      })
    );
    const wrapped = { data: merged };
    setGasItemsData(wrapped);
    writeCache(ITEMS_CACHE_KEY, wrapped, payload.updatedAt);
    return allItemsData;
  }

  return allItemsData;
}
// ==================== 從 GAS 道具資料提取騎獸清單並同步到全域 ====================
export let mountDatabase = [];

export function extractMountDatabaseFromItems(payload = allItemsData) {
  let flat = [];

  if (Array.isArray(payload)) {
    flat = payload;
  } else if (payload?.data && typeof payload.data === 'object') {
    for (const [sheetName, items] of Object.entries(payload.data)) {
      if (!Array.isArray(items)) continue;
      // 符合「騎獸」分頁名稱的整批收入；其餘分頁只挑分類含騎獸/騎乘的項目
      if (/騎獸|騎乘|mount/i.test(sheetName)) {
        flat.push(...items);
      } else {
        flat.push(...items.filter(it => {
          const text = `${it?.category || ''} ${it?.subCategory || ''} ${it?.type || ''}`;
          return /騎獸|騎乘|mount/i.test(text);
        }));
      }
    }
  } else if (Array.isArray(payload?.items)) {
    flat = payload.items.filter(it => {
      const text = `${it?.category || ''} ${it?.subCategory || ''} ${it?.type || ''}`;
      return /騎獸|騎乘|mount/i.test(text);
    });
  }

  mountDatabase = flat;
  if (typeof window !== 'undefined') {
    window.mountDatabase = flat;
    window.SW25_MOUNT_DATABASE = flat;
  }
  return flat;
}