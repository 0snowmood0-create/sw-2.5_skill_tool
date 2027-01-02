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
const FETCH_TIMEOUT_MS = 35000; // 行動網路與 GAS 冷啟動拉長到 35 秒
const ITEM_SHEET_CONCURRENCY = 3; // 一次最多同時抓 3 張表，避免塞車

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
}

export async function loadGasItemsData(
  url = GAS_ITEMS_WEB_APP_URL,
  { includeManifestSheets = true, force = false, onProgress = null } = {}
) {
  const cached = readCache(ITEMS_CACHE_KEY);
  if (cached?.data && (!allItemsData || (Array.isArray(allItemsData) && allItemsData.length === 0))) {
    allItemsData = cached.data;
  }

  if (!url) return allItemsData;

  const isFresh = cached && (Date.now() - (cached.savedAt || 0) < CACHE_TTL_MS);
  if (!force && isFresh && allItemsData && Object.keys(allItemsData?.data || allItemsData).length > 0) {
    return allItemsData;
  }

  // 第一階段：明確要求 manifest（只拿 32 張表名稱，體積極小、秒回）
  let manifestUrl = appendQuery(url, 'action', 'manifest');
  if (force) manifestUrl = appendQuery(manifestUrl, 'refresh', '1');

  const payload = await fetchJsonWithTimeout(manifestUrl, FETCH_TIMEOUT_MS);

  // 相容舊版 GAS：如果後端沒實作 manifest、直接回傳整包 data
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

  // 第二階段：拿到 manifest 後，分批抓取各分頁（每次最多 3 張）
  if (includeManifestSheets && Array.isArray(payload?.sheets)) {
    const sheets = payload.sheets;
    const merged = (allItemsData?.data && typeof allItemsData.data === 'object')
      ? { ...allItemsData.data }
      : {};
    let done = 0;

    for (let i = 0; i < sheets.length; i += ITEM_SHEET_CONCURRENCY) {
      const batch = sheets.slice(i, i + ITEM_SHEET_CONCURRENCY);
      await Promise.all(
        batch.map(async (s) => {
          let sheetUrl = appendQuery(url, 'sheet', s.name);
          if (force) sheetUrl = appendQuery(sheetUrl, 'refresh', '1');
          try {
            const j = await fetchJsonWithTimeout(sheetUrl, FETCH_TIMEOUT_MS);
            if (Array.isArray(j?.items)) {
              merged[s.name] = j.items;
            }
          } catch (err) {
            console.warn(`[GAS Items] 分頁「${s.name}」載入失敗，保留既有快取:`, err);
            if (!Array.isArray(merged[s.name])) merged[s.name] = [];
          } finally {
            done += 1;
            if (typeof onProgress === 'function') {
              onProgress(done, sheets.length, s.name);
            }
          }
        })
      );

      // 每抓完一批就先更新全域資料，讓畫面邊抓邊有東西看
      setGasItemsData({ data: merged });
    }

    const wrapped = { data: merged };
    setGasItemsData(wrapped);
    writeCache(ITEMS_CACHE_KEY, wrapped, payload.updatedAt);
    return allItemsData;
  }

  return allItemsData;
}