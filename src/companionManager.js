/**
 * SW2.5 夥伴與召喚物管理模組（騎獸／魔像／妖精／魔神）
 * 特色：完全獨立、內建樣式與 LocalStorage 存檔、可依角色 ID 分開記錄、支援騎手等級自動套用與下拉選單切換
 */

const COMPANION_STORAGE_PREFIX = 'sw25_companions_v1_';
const COMPANION_STYLE_ID = 'sw25-comp-manager-styles';

const COMPANION_KIND_META = {
  mount: { label: '騎獸', icon: '🐴', color: '#f59e0b', extraLabel: '騎獸裝備／騎藝加成', extraPlaceholder: '如：騎獸用鎖子甲、攻擊障礙、遠隔指示...' },
  golem: { label: '魔像', icon: '🗿', color: '#94a3b8', extraLabel: '強化素材／賦予石', extraPlaceholder: '如：虎眼石(命中+1)、黑曜石盾、核心強化...' },
  fairy: { label: '妖精', icon: '🧚', color: '#34d399', extraLabel: '屬性／召喚條件／持續時間', extraPlaceholder: '如：風/光、召喚魔法消費MP、持續時間...' },
  daemon: { label: '魔神', icon: '😈', color: '#f87171', extraLabel: '供品／指令／失控備註', extraPlaceholder: '如：魔法觸媒、供品成本、抵抗失敗/失控條件...' }
};

const COMPANION_SCOPED_CSS = `
.sw25-cm-root, .sw25-cm-root * { box-sizing: border-box; }
.sw25-cm-root { color: #e2e8f0; font-family: system-ui, -apple-system, sans-serif; font-size: 14px; }
.sw25-cm-card { background: rgba(15, 23, 42, 0.72); border: 1px solid rgba(148, 163, 184, 0.25); border-radius: 10px; padding: 12px; margin-bottom: 12px; }
.sw25-cm-toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }
.sw25-cm-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
.sw25-cm-tab { background: rgba(30, 41, 59, 0.85); color: #cbd5e1; border: 1px solid rgba(148, 163, 184, 0.3); border-radius: 999px; padding: 4px 12px; cursor: pointer; font-size: 13px; }
.sw25-cm-tab.active { background: #f59e0b; color: #0f172a; border-color: #f59e0b; font-weight: 700; }
.sw25-cm-input, .sw25-cm-select { background: #0f172a; color: #f8fafc; border: 1px solid rgba(148, 163, 184, 0.35); border-radius: 6px; padding: 6px 8px; font-size: 13px; }
.sw25-cm-btn { background: #334155; color: #f8fafc; border: 1px solid rgba(148, 163, 184, 0.35); border-radius: 6px; padding: 5px 10px; cursor: pointer; font-size: 13px; white-space: nowrap; }
.sw25-cm-btn:hover { background: #475569; }
.sw25-cm-btn.primary { background: #f59e0b; color: #0f172a; border-color: #f59e0b; font-weight: 700; }
.sw25-cm-btn.danger { background: rgba(239, 68, 68, 0.18); color: #fca5a5; border-color: rgba(239, 68, 68, 0.45); }
.sw25-cm-btn.sm { padding: 3px 8px; font-size: 12px; }
.sw25-cm-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid rgba(148, 163, 184, 0.18); }
.sw25-cm-badge { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 700; color: #0f172a; }
.sw25-cm-weak-pill { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; background: rgba(248, 113, 113, 0.14); color: #fca5a5; border: 1px solid rgba(248, 113, 113, 0.4); }
.sw25-cm-weak-box { margin-bottom: 8px; padding: 6px 8px; border-radius: 6px; background: rgba(248, 113, 113, 0.08); border: 1px solid rgba(248, 113, 113, 0.25); font-size: 12px; color: #fecaca; display: flex; align-items: center; gap: 6px; }
.sw25-cm-part-extra-list { display: flex; flex-direction: column; gap: 6px; }
.sw25-cm-part-extra-row { display: flex; flex-direction: column; gap: 3px; background: rgba(15, 23, 42, 0.65); border: 1px solid rgba(148, 163, 184, 0.18); border-radius: 6px; padding: 6px 8px; }
.sw25-cm-part-extra-top { display: flex; align-items: center; gap: 6px; }
.sw25-cm-part-extra-tag { font-size: 12px; font-weight: 700; color: #fbbf24; min-width: 58px; white-space: nowrap; }
.sw25-cm-part-extra-sum { font-size: 11px; color: #34d399; padding-left: 64px; }
.sw25-cm-core-badge { display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 999px; font-size: 11px; font-weight: 700; background: rgba(245, 158, 11, 0.2); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.55); cursor: pointer; white-space: nowrap; }
.sw25-cm-core-btn { background: transparent; color: #94a3b8; border: 1px dashed rgba(148, 163, 184, 0.35); border-radius: 999px; padding: 1px 6px; font-size: 11px; cursor: pointer; white-space: nowrap; }
.sw25-cm-core-btn:hover { color: #fbbf24; border-color: rgba(245, 158, 11, 0.6); }
.sw25-cm-table-wrap { overflow-x: auto; margin-bottom: 10px; }
.sw25-cm-table { width: 100%; border-collapse: collapse; font-size: 13px; min-width: 820px; }
.sw25-cm-table th, .sw25-cm-table td { border-bottom: 1px solid rgba(148, 163, 184, 0.16); padding: 8px 6px; text-align: center; vertical-align: middle; }
.sw25-cm-table th { color: #94a3b8; font-weight: 600; font-size: 12px; white-space: nowrap; }
.sw25-cm-table td.left { text-align: left; }
.sw25-cm-num { width: 64px; min-width: 64px; text-align: center; padding: 5px 4px; font-variant-numeric: tabular-nums; }
.sw25-cm-pool-pair { display: flex; align-items: center; justify-content: center; gap: 4px; margin-bottom: 4px; }
.sw25-cm-part-note { margin-top: 4px; font-size: 11.5px; color: #94a3b8; text-align: left; }
.sw25-cm-inactive { opacity: 0.55; }
.sw25-cm-grid2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 10px; margin-top: 10px; }
.sw25-cm-panel { background: rgba(2, 6, 23, 0.45); border: 1px solid rgba(148, 163, 184, 0.2); border-radius: 8px; padding: 10px; }
.sw25-cm-panel-title { font-size: 12.5px; font-weight: 700; color: #cbd5e1; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; }
.sw25-cm-skill-list { display: flex; flex-direction: column; gap: 6px; }
.sw25-cm-skill-item { display: flex; align-items: flex-start; gap: 8px; background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(148, 163, 184, 0.22); border-radius: 7px; padding: 8px 10px; }
.sw25-cm-skill-text { flex: 1; font-size: 12.5px; line-height: 1.5; color: #e2e8f0; white-space: pre-wrap; word-break: break-word; }
.sw25-cm-skill-add { display: flex; gap: 6px; margin-top: 8px; }
.sw25-cm-log { margin-top: 10px; padding: 8px 10px; background: rgba(2, 6, 23, 0.7); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; font-size: 12.5px; max-height: 120px; overflow-y: auto; }
.sw25-cm-empty { color: #94a3b8; text-align: center; padding: 18px 8px; font-size: 13px; }
`;

function cmEscape(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cmToNum(v, fallback = 0) {
  if (typeof v === 'number') return Number.isFinite(v) ? v : fallback;
  const s = String(v ?? '').trim();
  if (!s) return fallback;
  const direct = Number(s);
  if (Number.isFinite(direct)) return direct;
  // 支援從「2d+6」「2d-1」「+8」這類打擊字串抽出追加傷害數值
  const modMatch = s.match(/(?:\d+d\d+)?\s*([+-]\s*\d+)$/i);
  if (modMatch) {
    const n = Number(modMatch[1].replace(/\s+/g, ''));
    if (Number.isFinite(n)) return n;
  }
  return fallback;
}

function injectCompanionStyles() {
  if (document.getElementById(COMPANION_STYLE_ID)) return;
  const s = document.createElement('style');
  s.id = COMPANION_STYLE_ID;
  s.textContent = COMPANION_SCOPED_CSS;
  document.head.appendChild(s);
}

function getStorageKey(charId) {
  return `${COMPANION_STORAGE_PREFIX}${charId || 'shared'}`;
}

export function loadCompanions(charId) {
  try {
    const raw = localStorage.getItem(getStorageKey(charId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCompanions(charId, list) {
  localStorage.setItem(getStorageKey(charId), JSON.stringify(list));
}

function normalizeNameForMatch(name) {
  return String(name || '')
    .replace(/[【】\[\]()（）]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function getMountDatabase(options = {}) {
  if (Array.isArray(options.mountDatabase)) return options.mountDatabase;
  if (typeof window !== 'undefined') {
    if (Array.isArray(window.mountDatabase)) return window.mountDatabase;
    if (Array.isArray(window.SW25_MOUNT_DATABASE)) return window.SW25_MOUNT_DATABASE;
  }
  return [];
}

function findMountDataByName(name, mountDatabase = []) {
  if (!name || !Array.isArray(mountDatabase) || mountDatabase.length === 0) return null;
  const target = normalizeNameForMatch(name);
  const exact = mountDatabase.find(m => normalizeNameForMatch(m?.name) === target);
  if (exact) return exact;

  const jpMatch = mountDatabase.find(m => m?.nameJp && target.includes(normalizeNameForMatch(m.nameJp)));
  if (jpMatch) return jpMatch;

  const tokens = String(name)
    .split(/[【】\[\]()（）／/・\s]+/)
    .map(t => normalizeNameForMatch(t))
    .filter(t => t.length >= 2);

  return mountDatabase.find(m => {
    const mNorm = normalizeNameForMatch(m?.name);
    const mJp = normalizeNameForMatch(m?.nameJp);
    if (!mNorm && !mJp) return false;
    if (mNorm && (target.includes(mNorm) || mNorm.includes(target))) return true;
    return tokens.some(tok => (mNorm && mNorm.includes(tok)) || (mJp && mJp.includes(tok)));
  }) || null;
}

function extractMountWeakness(mountData, fallbackText = '') {
  if (mountData && typeof mountData === 'object') {
    const direct =
      mountData.weakness ??
      mountData.弱點 ??
      mountData.extra?.weakness ??
      mountData.extra?.弱點;
    if (direct && String(direct).trim()) return String(direct).trim();
  }

  const pool = [
    mountData?.summary,
    mountData?.effect,
    mountData?.note,
    mountData?.skills,
    fallbackText
  ]
    .map(v => String(v ?? ''))
    .join('\n');

  const m = pool.match(/弱點\s*[：:]\s*([^\n|｜]+)/);
  return m ? m[1].trim() : '';
}

function extractMountCorePartName(mountData) {
  if (!mountData || typeof mountData !== 'object') return '';
  const direct =
    mountData.corePart ??
    mountData.core ??
    mountData.coreName ??
    mountData.核心部位 ??
    mountData.核心 ??
    mountData.extra?.corePart ??
    mountData.extra?.core;
  if (direct) return String(direct).trim();

  const textPool = [
    mountData.req,
    mountData.condition,
    mountData.note,
    mountData.summary,
    mountData.effect
  ]
    .map(v => String(v ?? ''))
    .join(' ');

  const m = textPool.match(/核心(?:部位)?\s*[：:]\s*([^\s,，、)）／/|]+)/);
  return m ? m[1].trim() : '';
}

function resolveCorePartIndex(comp, mountData = null) {
  const parts = Array.isArray(comp?.parts) ? comp.parts : [];
  if (parts.length === 0) return -1;

  const mountCoreName = extractMountCorePartName(mountData);
  if (mountCoreName) {
    const mountIdx = parts.findIndex(p => String(p?.name || '').trim() === mountCoreName);
    if (mountIdx >= 0) return mountIdx;
  }

  const coreName = String(comp?.corePart || '').trim();
  if (coreName) {
    const matchedIdx = parts.findIndex(p => String(p?.name || '').trim() === coreName);
    if (matchedIdx >= 0) return matchedIdx;
  }

  const explicitIdx = parts.findIndex(p => p && p.isCore === true);
  if (explicitIdx >= 0) return explicitIdx;

  return parts.length - 1;
}

function syncCoreFlags(comp, preferredIdx = null, mountData = null) {
  const parts = Array.isArray(comp?.parts) ? comp.parts : [];
  if (parts.length === 0) return;
  const targetIdx = (preferredIdx !== null && preferredIdx >= 0 && preferredIdx < parts.length)
    ? preferredIdx
    : resolveCorePartIndex(comp, mountData);

  parts.forEach((p, idx) => {
    p.isCore = (idx === targetIdx);
  });
  comp.corePart = String(parts[targetIdx]?.name || '');
}

export function parseSkillItems(skills) {
  if (Array.isArray(skills)) {
    return skills.flatMap(s => parseSkillItems(s));
  }
  const raw = String(skills ?? '').trim();
  if (!raw) return [];

  const normalized = raw
    .replace(/\r\n/g, '\n')
    .replace(/(?:^|\n)\s*[・•·]?\s*(?=●)/g, '\n')
    .replace(/\s*[|｜]\s*/g, '\n');

  const lines = normalized
    .split('\n')
    .map(s => s.replace(/^[・•·\s]+/, '').trim())
    .filter(Boolean);

  const items = [];
  for (const line of lines) {
    if (line.startsWith('●') || items.length === 0) {
      items.push(line);
    } else {
      items[items.length - 1] = `${items[items.length - 1]}\n${line}`;
    }
  }
  return items;
}

function isMountSummaryText(text) {
  return /(?:知能\s*[：:]|知覺\s*[：:]|移動速度\s*[：:]|弱點\s*[：:]|語言\s*[：:])/.test(String(text || ''));
}

function parseExtraBonuses(extraText) {
  const text = String(extraText || '').trim();
  const total = { hp: 0, mp: 0, hit: 0, dmg: 0, eva: 0, def: 0 };
  const perPart = {};
  const summaries = [];

  if (!text) return { total, perPart, summaries };

  const statMap = [
    ['hp', /(?:最大)?hp|生命/i],
    ['mp', /(?:最大)?mp|魔力/i],
    ['hit', /命中/],
    ['dmg', /追加傷害|傷害|打擊/],
    ['eva', /迴避/],
    ['def', /防護(?:點)?|裝甲/]
  ];
  const labelMap = { hp: 'HP', mp: 'MP', hit: '命中', dmg: '追加傷害', eva: '迴避', def: '防護' };

  const tokens = text
    .split(/[,，;；\n、/|｜]+/)
    .map(s => s.trim())
    .filter(Boolean);

  for (const tok of tokens) {
    const partMatch = tok.match(/^(頭部|軀幹|胴體|前腳|後腳|雙翼|翅膀|尾巴|本體|核心)\s*[:：]?\s*(.+)$/);
    const targetPart = partMatch ? partMatch[1] : null;
    const body = partMatch ? partMatch[2] : tok;

    for (const [key, re] of statMap) {
      const m = body.match(new RegExp(`(?:${re.source})\\s*([+-]\\s*\\d+)`));
      if (!m) continue;
      const val = Number(m[1].replace(/\s+/g, ''));
      if (!Number.isFinite(val) || val === 0) continue;

      const sign = val > 0 ? `+${val}` : `${val}`;
      if (targetPart) {
        if (!perPart[targetPart]) perPart[targetPart] = { hp: 0, mp: 0, hit: 0, dmg: 0, eva: 0, def: 0 };
        perPart[targetPart][key] += val;
        summaries.push(`${targetPart}${labelMap[key]}${sign}`);
      } else {
        total[key] += val;
        summaries.push(`${labelMap[key]}${sign}`);
      }
    }
  }

  return { total, perPart, summaries };
}

function ensureCompanionPartExtras(comp) {
  if (!comp.partExtras || typeof comp.partExtras !== 'object') {
    comp.partExtras = {};
  }
  return comp.partExtras;
}

function getEffectivePartBonus(comp, partName, globalParsed) {
  const name = String(partName || '').trim();
  const gTotal = globalParsed?.total || {};
  const gPart = globalParsed?.perPart?.[name] || {};

  const partText = comp?.partExtras?.[name] || '';
  const pParsed = parseExtraBonuses(partText);
  const pTotal = pParsed.total || {};
  const pSelf = pParsed.perPart?.[name] || {};

  return {
    hp: cmToNum(gTotal.hp, 0) + cmToNum(gPart.hp, 0) + cmToNum(pTotal.hp, 0) + cmToNum(pSelf.hp, 0),
    mp: cmToNum(gTotal.mp, 0) + cmToNum(gPart.mp, 0) + cmToNum(pTotal.mp, 0) + cmToNum(pSelf.mp, 0),
    hit: cmToNum(gTotal.hit, 0) + cmToNum(gPart.hit, 0) + cmToNum(pTotal.hit, 0) + cmToNum(pSelf.hit, 0),
    dmg: cmToNum(gTotal.dmg, 0) + cmToNum(gPart.dmg, 0) + cmToNum(pTotal.dmg, 0) + cmToNum(pSelf.dmg, 0),
    eva: cmToNum(gTotal.eva, 0) + cmToNum(gPart.eva, 0) + cmToNum(pTotal.eva, 0) + cmToNum(pSelf.eva, 0),
    def: cmToNum(gTotal.def, 0) + cmToNum(gPart.def, 0) + cmToNum(pTotal.def, 0) + cmToNum(pSelf.def, 0)
  };
}

function ensurePartBases(comp) {
  (comp.parts || []).forEach(p => {
    if (p.baseMaxHp === undefined) p.baseMaxHp = cmToNum(p.maxHp, 20);
    if (p.baseMaxMp === undefined) p.baseMaxMp = cmToNum(p.maxMp, 0);
    if (p.baseHit === undefined) p.baseHit = cmToNum(p.hit, 0);
    if (p.baseDmg === undefined) p.baseDmg = cmToNum(p.dmg, 0);
    if (p.baseEva === undefined) p.baseEva = cmToNum(p.eva, 0);
    if (p.baseDef === undefined) p.baseDef = cmToNum(p.def, 0);
  });
}

function applyExtraBonusesToCompanion(comp) {
  ensurePartBases(comp);
  ensureCompanionPartExtras(comp);
  const globalParsed = parseExtraBonuses(comp.extra);
  const summaries = [...(globalParsed.summaries || [])];

  (comp.parts || []).forEach(p => {
    const pName = String(p.name || '').trim();
    const pText = comp.partExtras?.[pName] || '';
    const pParsed = parseExtraBonuses(pText);
    if (pParsed.summaries?.length) {
      summaries.push(`${pName}：${pParsed.summaries.join('、')}`);
    }

    const b = getEffectivePartBonus(comp, pName, globalParsed);
    const prevMaxHp = cmToNum(p.maxHp, p.baseMaxHp);
    const prevMaxMp = cmToNum(p.maxMp, p.baseMaxMp);

    p.maxHp = Math.max(0, cmToNum(p.baseMaxHp, 0) + b.hp);
    p.maxMp = Math.max(0, cmToNum(p.baseMaxMp, 0) + b.mp);

    if (cmToNum(p.hp, p.maxHp) >= prevMaxHp) p.hp = p.maxHp;
    else p.hp = Math.max(0, Math.min(p.maxHp, cmToNum(p.hp, p.maxHp)));

    if (cmToNum(p.mp, p.maxMp) >= prevMaxMp) p.mp = p.maxMp;
    else p.mp = Math.max(0, Math.min(p.maxMp, cmToNum(p.mp, p.maxMp)));

    p.hit = cmToNum(p.baseHit, 0) + b.hit;
    p.dmg = cmToNum(p.baseDmg, 0) + b.dmg;
    p.eva = cmToNum(p.baseEva, 0) + b.eva;
    p.def = cmToNum(p.baseDef, 0) + b.def;
  });

  return summaries;
}

function sanitizeMountCompanionFields(comp, mountData = null) {
  if (!comp || comp.kind !== 'mount') return false;
  let changed = false;

  ensureCompanionPartExtras(comp);

  const detectedWeakness = extractMountWeakness(mountData, `${comp.extra || ''} ${comp.skills || ''}`);
  if (!comp.weakness && detectedWeakness) {
    comp.weakness = detectedWeakness;
    changed = true;
  }

  if (isMountSummaryText(comp.extra)) {
    comp.extra = '';
    changed = true;
  }

  const curSkills = Array.isArray(comp.skillItems) ? comp.skillItems : [];
  const needsSplit =
    curSkills.length === 0 ||
    (curSkills.length === 1 && isMountSummaryText(curSkills[0]));

  if (needsSplit) {
    const source = mountData?.skills || comp.skills || (curSkills.length === 1 ? curSkills[0] : '');
    const parsed = parseSkillItems(source);
    if (parsed.length > 0) {
      comp.skillItems = parsed;
      changed = true;
    }
  }

  return changed;
}

export function extractRiderLevelFromCard(charCard) {
  if (!charCard || typeof charCard !== 'object') return null;

  const directCandidates = [
    charCard.riderLevel,
    charCard.rider_level,
    charCard.騎手等級,
    charCard.riderLv,
    charCard.computed?.riderLevel,
    charCard.skills?.ライダー,
    charCard.skills?.騎手,
    charCard.skills?.Rider,
    charCard.skills?.rider,
    charCard.classes?.ライダー,
    charCard.classes?.騎手,
    charCard.jobLevels?.ライダー,
    charCard.jobLevels?.騎手
  ];

  for (const val of directCandidates) {
    const num = Number(val);
    if (Number.isFinite(num) && num > 0) return Math.floor(num);
  }

  const arrays = [charCard.skillsList, charCard.jobs, charCard.classes, charCard.skills, charCard.技能];
  for (const arr of arrays) {
    if (!Array.isArray(arr)) continue;
    const hit = arr.find(entry => /ライダー|騎手|rider/i.test(String(entry?.name || entry?.id || entry?.skill || '')));
    const num = Number(hit?.level ?? hit?.lv ?? hit?.rank);
    if (Number.isFinite(num) && num > 0) return Math.floor(num);
  }

  return null;
}

export function getMountAvailableLevels(mountData) {
  if (!mountData || typeof mountData !== 'object') return [];
  const levelsObj = mountData.levels || {};
  const rawList = Array.isArray(mountData.levelList) && mountData.levelList.length > 0
    ? mountData.levelList
    : Object.keys(levelsObj);
  return rawList
    .map(Number)
    .filter(n => Number.isFinite(n) && n > 0)
    .sort((a, b) => a - b);
}

export function resolveMountLevelParts(
  mountData,
  targetLv,
  existingParts = [],
  preferredCorePart = '',
  options = {}
) {
  const availableLevels = getMountAvailableLevels(mountData);
  const desired = Math.max(1, cmToNum(targetLv, 1));
  const resetPoolsToMax = Boolean(options.resetPoolsToMax);

  if (availableLevels.length === 0) {
    return { appliedLv: desired, availableLevels: [], parts: existingParts };
  }

  const eligible = availableLevels.filter(lv => lv <= desired);
  const appliedLv = eligible.length > 0 ? eligible[eligible.length - 1] : availableLevels[0];
  const rawParts = mountData.levels?.[appliedLv] || mountData.levels?.[String(appliedLv)] || [];

  const mountCoreName = extractMountCorePartName(mountData);
  const effectiveCoreName = mountCoreName || String(preferredCorePart || '').trim();
  const prevCoreIdx = existingParts.findIndex(p => p && p.isCore === true);

  const parts = rawParts.map((p, idx) => {
    const maxHp = Math.max(0, cmToNum(p.hp ?? p.maxHp, 20));
    const maxMp = Math.max(0, cmToNum(p.mp ?? p.maxMp, 0));
    const prev = existingParts[idx];
    const hp = resetPoolsToMax || !prev
      ? maxHp
      : Math.max(0, Math.min(maxHp, cmToNum(prev.hp, maxHp)));
    const mp = resetPoolsToMax || !prev
      ? maxMp
      : Math.max(0, Math.min(maxMp, cmToNum(prev.mp, maxMp)));
    const hit = cmToNum(p.hit, 0);
    const dmg = cmToNum(p.dmg ?? p.damage ?? p.strike ?? p.打擊, 0);
    const eva = cmToNum(p.eva, 0);
    const def = cmToNum(p.def, 0);
    const name = String(p.name || (idx === 0 ? '本體' : `部位${idx + 1}`));
    const isCore = effectiveCoreName
      ? name === effectiveCoreName
      : (prevCoreIdx >= 0 ? idx === prevCoreIdx : idx === rawParts.length - 1);
    return {
      name,
      isCore,
      hp,
      maxHp,
      mp,
      maxMp,
      hit,
      dmg,
      eva,
      def,
      baseMaxHp: maxHp,
      baseMaxMp: maxMp,
      baseHit: hit,
      baseDmg: dmg,
      baseEva: eva,
      baseDef: def,
      note: p.attackName ? `攻擊：${p.attackName}` : String(p.note || '')
    };
  });

  if (parts.length > 0 && !parts.some(p => p.isCore)) {
    parts[parts.length - 1].isCore = true;
  }

  return { appliedLv, availableLevels, parts };
}

function createCompanion(kind, name, level, corePart) {
  const coreName = String(corePart || '').trim();
  return {
    id: `comp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    kind: COMPANION_KIND_META[kind] ? kind : 'mount',
    name: String(name || '未命名夥伴').trim(),
    level: Math.max(1, cmToNum(level, 1)),
    lockLevel: false,
    active: true,
    corePart: coreName,
    weakness: '',
    extra: '',
    partExtras: {},
    skillItems: [],
    parts: [
      {
        name: coreName || '本體',
        isCore: true,
        hp: 20, maxHp: 20,
        mp: 0, maxMp: 0,
        hit: 5, dmg: 4,
        eva: 5, def: 3,
        baseMaxHp: 20, baseMaxMp: 0,
        baseHit: 5, baseDmg: 4,
        baseEva: 5, baseDef: 3,
        note: ''
      }
    ]
  };
}

function ensureCompanionSkillItems(comp) {
  if (!Array.isArray(comp.skillItems)) {
    comp.skillItems = parseSkillItems(comp.skills);
  }
  return comp.skillItems;
}

export function syncMountsWithRiderLevel(charId, riderLevel, options = {}) {
  const lv = Math.max(1, cmToNum(riderLevel, 1));
  const mountDatabase = getMountDatabase(options);
  const list = loadCompanions(charId);
  let changed = false;

  list.forEach(comp => {
    if (comp.kind !== 'mount') return;

    const mountData = findMountDataByName(comp.name, mountDatabase);
    const mountCoreName = extractMountCorePartName(mountData);

    if (sanitizeMountCompanionFields(comp, mountData)) {
      changed = true;
    }

    if (comp.lockLevel && !options.force) {
      if (mountCoreName && comp.corePart !== mountCoreName) {
        comp.corePart = mountCoreName;
        syncCoreFlags(comp, null, mountData);
        changed = true;
      }
      applyExtraBonusesToCompanion(comp);
      changed = true;
      return;
    }

    if (!mountData) {
      comp.level = lv;
      syncCoreFlags(comp);
      applyExtraBonusesToCompanion(comp);
      changed = true;
      return;
    }

    const effectiveCore = mountCoreName || String(comp.corePart || '').trim();
    const baseParts = mountCoreName
      ? (comp.parts || []).map(p => ({ ...p, isCore: false }))
      : comp.parts;

    const { appliedLv, parts } = resolveMountLevelParts(mountData, lv, baseParts, effectiveCore, { resetPoolsToMax: true });
    comp.level = appliedLv;
    if (effectiveCore) comp.corePart = effectiveCore;
    if (parts.length > 0) comp.parts = parts;
    syncCoreFlags(comp, null, mountData);
    applyExtraBonusesToCompanion(comp);
    if (mountData.skills) comp.skillItems = parseSkillItems(mountData.skills);
    const w = extractMountWeakness(mountData, mountData.skills);
    if (w) comp.weakness = w;
    changed = true;
  });

  if (changed) saveCompanions(charId, list);
  if (typeof window !== 'undefined') {
    window.currentRiderLevel = lv;
    window.dispatchEvent(new CustomEvent('sw25:rider-level-synced', { detail: { charId, riderLevel: lv } }));
  }
  return list;
}

export function renderCompanionManager(targetContainerId, options = {}) {
  injectCompanionStyles();
  const container = document.getElementById(targetContainerId);
  if (!container) return;

  const getCharId = typeof options.getCharId === 'function'
    ? options.getCharId
    : () => 'shared';

  const getRiderLevel = typeof options.getRiderLevel === 'function'
    ? options.getRiderLevel
    : () => (typeof window !== 'undefined' ? window.currentRiderLevel : null);

  const mountDatabase = getMountDatabase(options);

  let filterKind = 'all';
  let localLogs = [];

  const logRoll = (msg) => {
    const time = new Date().toLocaleTimeString('zh-TW', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const line = `<span style="color:#64748b">[${time}]</span> ${msg}`;
    localLogs.unshift(line);
    if (localLogs.length > 30) localLogs.length = 30;
    if (typeof options.onRollLog === 'function') options.onRollLog(msg);
    const logEl = container.querySelector('#cm-roll-log');
    if (logEl) logEl.innerHTML = localLogs.map(x => `<div>${x}</div>`).join('');
  };

  const roll2D = (base, label) => {
    const baseNum = cmToNum(base, 0);
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    const sum = d1 + d2;
    const total = sum + baseNum;
    const tag = sum === 12 ? ' <strong style="color:#34d399">[自動成功!]</strong>' : (sum === 2 ? ' <strong style="color:#f87171">[自動失敗!]</strong>' : '');
    logRoll(`<strong>${cmEscape(label)}</strong>：2D(${d1}+${d2}=${sum}) ${baseNum >= 0 ? '+ ' + baseNum : '- ' + Math.abs(baseNum)} = <strong>${total}</strong>${tag}`);
  };

  const render = () => {
    const charId = getCharId();
    const riderLv = Number(getRiderLevel());
    const hasRiderLv = Number.isFinite(riderLv) && riderLv > 0;
    let list = loadCompanions(charId);

    let autoSynced = false;
    list.forEach(comp => {
      if (comp.kind !== 'mount') return;
      const mountData = findMountDataByName(comp.name, mountDatabase);
      if (sanitizeMountCompanionFields(comp, mountData)) autoSynced = true;
      if (hasRiderLv && !comp.lockLevel && mountData) {
        const { appliedLv } = resolveMountLevelParts(mountData, riderLv, comp.parts, comp.corePart);
        if (Number(comp.level) !== appliedLv) autoSynced = true;
      }
    });
    if (autoSynced && hasRiderLv) {
      list = syncMountsWithRiderLevel(charId, riderLv, { mountDatabase });
    } else if (autoSynced) {
      saveCompanions(charId, list);
    }

    const visible = filterKind === 'all' ? list : list.filter(c => c.kind === filterKind);

    container.innerHTML = `
      <div class="sw25-cm-root">
        <div class="sw25-cm-card">
          <div class="sw25-cm-toolbar">
            <select id="cm-new-kind" class="sw25-cm-select">
              <option value="mount">🐴 騎獸</option>
              <option value="golem">🗿 魔像</option>
              <option value="fairy">🧚 妖精</option>
              <option value="daemon">😈 魔神</option>
            </select>
            <input id="cm-new-name" class="sw25-cm-input" placeholder="名稱（如：戰爭馬／恐顎龍／黏土魔像）" style="flex:1; min-width:170px;" />
            <input id="cm-new-lv" class="sw25-cm-input" type="number" min="1" value="${hasRiderLv ? riderLv : 5}" style="width:76px;" title="等級" />
            <input id="cm-new-core" class="sw25-cm-input" placeholder="核心部位（選填）" style="width:140px;" />
            <button type="button" class="sw25-cm-btn primary" id="cm-btn-add">＋ 新增夥伴</button>
            ${hasRiderLv ? `<button type="button" class="sw25-cm-btn sm" id="cm-btn-sync-rider" title="將所有騎獸同步至角色騎手 Lv.${riderLv}">↻ 同步騎手 Lv.${riderLv}</button>` : ''}
          </div>

          <div class="sw25-cm-tabs">
            ${[
              ['all', `全部 (${list.length})`],
              ['mount', `🐴 騎獸 (${list.filter(x => x.kind === 'mount').length})`],
              ['golem', `🗿 魔像 (${list.filter(x => x.kind === 'golem').length})`],
              ['fairy', `🧚 妖精 (${list.filter(x => x.kind === 'fairy').length})`],
              ['daemon', `😈 魔神 (${list.filter(x => x.kind === 'daemon').length})`]
            ].map(([k, lbl]) => `
              <button type="button" class="sw25-cm-tab ${filterKind === k ? 'active' : ''}" data-cm-filter="${k}">${lbl}</button>
            `).join('')}
          </div>

          ${visible.length === 0 ? `<div class="sw25-cm-empty">目前沒有此類夥伴或召喚物，可從上方新增。</div>` : visible.map(comp => {
            const meta = COMPANION_KIND_META[comp.kind] || COMPANION_KIND_META.mount;
            const mountData = comp.kind === 'mount' ? findMountDataByName(comp.name, mountDatabase) : null;
            const availableLevels = mountData ? getMountAvailableLevels(mountData) : [];
            const levelOptions = availableLevels.length > 0
              ? availableLevels
              : Array.from(new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, cmToNum(comp.level, 1)])).sort((a, b) => a - b);
            const skills = ensureCompanionSkillItems(comp);
            const corePartIdx = resolveCorePartIndex(comp, mountData);
            const weaknessText = String(comp.weakness || extractMountWeakness(mountData, comp.skills) || '').trim();
            const partExtras = ensureCompanionPartExtras(comp);
            const globalParsed = parseExtraBonuses(comp.extra);

            const levelControlHTML = comp.kind === 'mount'
              ? `
                <label style="font-size:12px; color:#94a3b8; display:inline-flex; align-items:center; gap:4px;">
                  Lv.
                  <select class="sw25-cm-select" data-cm-field="level" style="padding:3px 8px; font-size:12px; color:#fbbf24;">
                    ${levelOptions.map(lv => `<option value="${lv}" ${Number(comp.level) === lv ? 'selected' : ''}>Lv.${lv}</option>`).join('')}
                  </select>
                </label>
                <label style="font-size:12px; color:#94a3b8; display:inline-flex; align-items:center; gap:3px; cursor:pointer;" title="勾選後匯入角色卡不會自動覆寫此騎獸等級">
                  <input type="checkbox" data-cm-field="lockLevel" ${comp.lockLevel ? 'checked' : ''} /> 鎖定Lv
                </label>
              `
              : `<label style="font-size:12px; color:#94a3b8;">Lv.<input class="sw25-cm-input sw25-cm-num" type="number" min="1" data-cm-field="level" value="${comp.level}" /></label>`;

            return `
              <div class="sw25-cm-card ${comp.active ? '' : 'sw25-cm-inactive'}" data-cm-id="${cmEscape(comp.id)}">
                <div class="sw25-cm-head">
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span class="sw25-cm-badge" style="background:${meta.color};">${meta.icon} ${meta.label}</span>
                    <input class="sw25-cm-input" data-cm-field="name" value="${cmEscape(comp.name)}" style="font-weight:700; width:190px;" />
                    ${levelControlHTML}
                    ${weaknessText ? `<span class="sw25-cm-weak-pill" title="弱點">⚠️ 弱點：${cmEscape(weaknessText)}</span>` : ''}
                    <label style="font-size:12px; color:#cbd5e1; display:flex; align-items:center; gap:4px; cursor:pointer;">
                      <input type="checkbox" data-cm-field="active" ${comp.active ? 'checked' : ''} /> 出戰／召喚中
                    </label>
                  </div>
                  <div style="display:flex; gap:6px;">
                    <button type="button" class="sw25-cm-btn sm" data-cm-action="heal-all" title="將所有部位 HP 與 MP 回滿">全滿回復</button>
                    <button type="button" class="sw25-cm-btn sm" data-cm-action="add-part">＋ 新增部位</button>
                    <button type="button" class="sw25-cm-btn danger sm" data-cm-action="del-comp">刪除</button>
                  </div>
                </div>

                <div class="sw25-cm-table-wrap">
                  <table class="sw25-cm-table">
                    <thead>
                      <tr>
                        <th class="left" style="width:165px;">部位</th>
                        <th style="width:190px;">HP / 上限</th>
                        <th style="width:170px;">MP / 上限</th>
                        <th style="width:74px;">命中</th>
                        <th style="width:86px;">追加傷害</th>
                        <th style="width:74px;">迴避</th>
                        <th style="width:74px;">防護</th>
                        <th style="width:140px;">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${comp.parts.map((p, pIdx) => {
                        const isCore = pIdx === corePartIdx;
                        const dmgVal = cmToNum(p.dmg, 0);
                        return `
                        <tr data-cm-pidx="${pIdx}">
                          <td class="left">
                            <div style="display:flex; align-items:center; flex-wrap:wrap; gap:4px;">
                              <input class="sw25-cm-input" data-cm-pfield="name" value="${cmEscape(p.name)}" style="width:100px;" />
                              ${isCore
                                ? `<span class="sw25-cm-core-badge" title="此部位為核心">核心</span>`
                                : `<button type="button" class="sw25-cm-core-btn" data-cm-action="set-core" title="設為核心部位">設核心</button>`
                              }
                            </div>
                            ${p.note ? `<div class="sw25-cm-part-note">${cmEscape(p.note)}</div>` : ''}
                          </td>
                          <td>
                            <div class="sw25-cm-pool-pair">
                              <input class="sw25-cm-input sw25-cm-num" type="number" data-cm-pfield="hp" value="${p.hp}" />
                              <span>/</span>
                              <input class="sw25-cm-input sw25-cm-num" type="number" data-cm-pfield="maxHp" value="${p.maxHp}" />
                            </div>
                            <div style="display:flex; justify-content:center; gap:3px;">
                              <button type="button" class="sw25-cm-btn sm" data-cm-hp="-5">-5</button>
                              <button type="button" class="sw25-cm-btn sm" data-cm-hp="-1">-1</button>
                              <button type="button" class="sw25-cm-btn sm" data-cm-hp="1">+1</button>
                              <button type="button" class="sw25-cm-btn sm" data-cm-hp="5">+5</button>
                            </div>
                          </td>
                          <td>
                            <div class="sw25-cm-pool-pair">
                              <input class="sw25-cm-input sw25-cm-num" type="number" data-cm-pfield="mp" value="${p.mp}" />
                              <span>/</span>
                              <input class="sw25-cm-input sw25-cm-num" type="number" data-cm-pfield="maxMp" value="${p.maxMp}" />
                            </div>
                            <div style="display:flex; justify-content:center; gap:3px;">
                              <button type="button" class="sw25-cm-btn sm" data-cm-mp="-3">-3</button>
                              <button type="button" class="sw25-cm-btn sm" data-cm-mp="-1">-1</button>
                              <button type="button" class="sw25-cm-btn sm" data-cm-mp="1">+1</button>
                            </div>
                          </td>
                          <td><input class="sw25-cm-input sw25-cm-num" type="number" data-cm-pfield="hit" value="${p.hit}" /></td>
                          <td><input class="sw25-cm-input sw25-cm-num" type="number" data-cm-pfield="dmg" value="${dmgVal}" title="2D 追加傷害修正值" /></td>
                          <td><input class="sw25-cm-input sw25-cm-num" type="number" data-cm-pfield="eva" value="${p.eva}" /></td>
                          <td><input class="sw25-cm-input sw25-cm-num" type="number" data-cm-pfield="def" value="${p.def}" /></td>
                          <td>
                            <div style="display:flex; gap:4px; justify-content:center;">
                              <button type="button" class="sw25-cm-btn sm" data-cm-roll="hit" title="擲命中判定">🎲命</button>
                              <button type="button" class="sw25-cm-btn sm" data-cm-roll="dmg" title="擲追加傷害 (2D+追加傷害)">🎲傷</button>
                              <button type="button" class="sw25-cm-btn sm" data-cm-roll="eva" title="擲迴避判定">🎲避</button>
                              ${comp.parts.length > 1 ? `<button type="button" class="sw25-cm-btn danger sm" data-cm-action="del-part">刪</button>` : ''}
                            </div>
                          </td>
                        </tr>
                      `;
                      }).join('')}
                    </tbody>
                  </table>
                </div>

                <div class="sw25-cm-grid2">
                  <div class="sw25-cm-panel">
                    <div class="sw25-cm-panel-title">
                      <span>${meta.extraLabel}</span>
                    </div>
                    <div class="sw25-cm-weak-box">
                      <span style="white-space:nowrap; font-weight:700;">⚠️ 弱點：</span>
                      <input class="sw25-cm-input" data-cm-field="weakness" value="${cmEscape(weaknessText)}" placeholder="如：衝擊屬性傷害+3點" style="flex:1; padding:3px 6px; font-size:12px;" />
                    </div>
                    <div style="font-size:11.5px; color:#94a3b8; margin-bottom:4px;">全體／共用加成</div>
                    <textarea class="sw25-cm-input" data-cm-field="extra" rows="2" placeholder="${meta.extraPlaceholder}" style="width:100%; resize:vertical;">${cmEscape(comp.extra)}</textarea>
                    <div style="margin-top:4px; margin-bottom:8px; font-size:11.5px; color:${globalParsed.summaries.length ? '#34d399' : '#64748b'};">
                      ${globalParsed.summaries.length
                        ? `全體加成：${cmEscape(globalParsed.summaries.join('、'))}`
                        : '全體加成：無（可填如「命中+1、追加傷害+1、防護+2」）'}
                    </div>
                    <div style="font-size:11.5px; color:#94a3b8; margin-bottom:6px;">單一部位強化（依部位分開計算）</div>
                    <div class="sw25-cm-part-extra-list">
                      ${comp.parts.map((p, pIdx) => {
                        const pName = String(p.name || `部位${pIdx + 1}`).trim();
                        const pVal = String(partExtras[pName] ?? '');
                        const pSum = parseExtraBonuses(pVal).summaries;
                        return `
                          <div class="sw25-cm-part-extra-row">
                            <div class="sw25-cm-part-extra-top">
                              <span class="sw25-cm-part-extra-tag">${cmEscape(pName)}</span>
                              <input class="sw25-cm-input" data-cm-part-extra="${cmEscape(pName)}" value="${cmEscape(pVal)}" placeholder="如：命中+1、追加傷害+1、防護+2" style="flex:1; padding:4px 7px; font-size:12px;" />
                            </div>
                            ${pSum.length ? `<div class="sw25-cm-part-extra-sum">套用：${cmEscape(pSum.join('、'))}</div>` : ''}
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>

                  <div class="sw25-cm-panel">
                    <div class="sw25-cm-panel-title">
                      <span>特殊能力／備註（${skills.length} 項）</span>
                    </div>
                    <div class="sw25-cm-skill-list">
                      ${skills.length === 0
                        ? `<div style="font-size:12px; color:#64748b;">尚無獨立特殊能力項目</div>`
                        : skills.map((sk, sIdx) => `
                          <div class="sw25-cm-skill-item" data-cm-sidx="${sIdx}">
                            <span style="color:#fbbf24; font-weight:700; font-size:12px; line-height:1.5;">#${sIdx + 1}</span>
                            <div class="sw25-cm-skill-text">${cmEscape(sk)}</div>
                            <button type="button" class="sw25-cm-btn danger sm" data-cm-action="del-skill" title="移除此項">✕</button>
                          </div>
                        `).join('')}
                    </div>
                    <div class="sw25-cm-skill-add">
                      <input class="sw25-cm-input" data-cm-new-skill placeholder="新增一項特殊能力或備註..." style="flex:1;" />
                      <button type="button" class="sw25-cm-btn sm primary" data-cm-action="add-skill">＋ 加入</button>
                    </div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}

          <div class="sw25-cm-log" id="cm-roll-log">
            ${localLogs.length ? localLogs.map(x => `<div>${x}</div>`).join('') : '<span style="color:#64748b;">夥伴檢定紀錄會顯示於此...</span>'}
          </div>
        </div>
      </div>
    `;
  };

  const mutate = (fn) => {
    const charId = getCharId();
    const list = loadCompanions(charId);
    fn(list);
    saveCompanions(charId, list);
    render();
  };

  container.addEventListener('click', (e) => {
    const filterBtn = e.target.closest('[data-cm-filter]');
    if (filterBtn) {
      filterKind = filterBtn.dataset.cmFilter;
      render();
      return;
    }

    if (e.target.id === 'cm-btn-sync-rider') {
      const riderLv = Number(getRiderLevel());
      if (Number.isFinite(riderLv) && riderLv > 0) {
        syncMountsWithRiderLevel(getCharId(), riderLv, { force: true, mountDatabase });
        render();
      }
      return;
    }

    if (e.target.id === 'cm-btn-add') {
      const kind = container.querySelector('#cm-new-kind').value;
      const name = container.querySelector('#cm-new-name').value.trim();
      const lv = container.querySelector('#cm-new-lv').value;
      const core = container.querySelector('#cm-new-core').value.trim();
      if (!name) return;
      mutate(list => {
        const comp = createCompanion(kind, name, lv, core);
        const mountData = kind === 'mount' ? findMountDataByName(name, mountDatabase) : null;
        if (mountData) {
          const { appliedLv, parts } = resolveMountLevelParts(mountData, lv, [], core, { resetPoolsToMax: true });
          comp.level = appliedLv;
          if (parts.length > 0) comp.parts = parts;
          if (mountData.skills) comp.skillItems = parseSkillItems(mountData.skills);
          comp.weakness = extractMountWeakness(mountData, mountData.skills);
        }
        syncCoreFlags(comp, null, mountData);
        applyExtraBonusesToCompanion(comp);
        list.push(comp);
      });
      return;
    }

    const card = e.target.closest('[data-cm-id]');
    if (!card) return;
    const compId = card.dataset.cmId;
    const row = e.target.closest('[data-cm-pidx]');
    const pIdx = row ? Number(row.dataset.cmPidx) : -1;

    const action = e.target.dataset.cmAction;
    if (action === 'heal-all') {
      let healedName = '';
      mutate(list => {
        const comp = list.find(c => c.id === compId);
        if (!comp) return;
        healedName = comp.name;
        (comp.parts || []).forEach(p => {
          p.hp = cmToNum(p.maxHp, p.hp);
          p.mp = cmToNum(p.maxMp, p.mp);
        });
      });
      if (healedName) logRoll(`💚 <strong>${cmEscape(healedName)}</strong> 所有部位 HP／MP 已全滿回復。`);
      return;
    }
    if (action === 'del-comp') {
      mutate(list => {
        const idx = list.findIndex(c => c.id === compId);
        if (idx >= 0) list.splice(idx, 1);
      });
      return;
    }
    if (action === 'add-part') {
      mutate(list => {
        const comp = list.find(c => c.id === compId);
        if (comp) {
          const mountData = comp.kind === 'mount' ? findMountDataByName(comp.name, mountDatabase) : null;
          comp.parts.push({
            name: `部位${comp.parts.length + 1}`,
            isCore: false,
            hp: 20, maxHp: 20,
            mp: 0, maxMp: 0,
            hit: 5, dmg: 4,
            eva: 5, def: 3,
            baseMaxHp: 20, baseMaxMp: 0,
            baseHit: 5, baseDmg: 4,
            baseEva: 5, baseDef: 3,
            note: ''
          });
          syncCoreFlags(comp, null, mountData);
          applyExtraBonusesToCompanion(comp);
        }
      });
      return;
    }
    if (action === 'set-core' && pIdx >= 0) {
      mutate(list => {
        const comp = list.find(c => c.id === compId);
        if (comp) syncCoreFlags(comp, pIdx);
      });
      return;
    }
    if (action === 'del-part' && pIdx >= 0) {
      mutate(list => {
        const comp = list.find(c => c.id === compId);
        if (comp && comp.parts.length > 1) {
          const wasCore = comp.parts[pIdx]?.isCore === true;
          comp.parts.splice(pIdx, 1);
          const mountData = comp.kind === 'mount' ? findMountDataByName(comp.name, mountDatabase) : null;
          if (wasCore) syncCoreFlags(comp, comp.parts.length - 1, mountData);
          else syncCoreFlags(comp, null, mountData);
        }
      });
      return;
    }
    if (action === 'add-skill') {
      const input = card.querySelector('[data-cm-new-skill]');
      const val = input ? input.value.trim() : '';
      if (!val) return;
      mutate(list => {
        const comp = list.find(c => c.id === compId);
        if (comp) ensureCompanionSkillItems(comp).push(val);
      });
      return;
    }
    if (action === 'del-skill') {
      const sRow = e.target.closest('[data-cm-sidx]');
      const sIdx = sRow ? Number(sRow.dataset.cmSidx) : -1;
      if (sIdx < 0) return;
      mutate(list => {
        const comp = list.find(c => c.id === compId);
        if (comp) ensureCompanionSkillItems(comp).splice(sIdx, 1);
      });
      return;
    }

    if (e.target.dataset.cmHp !== undefined && pIdx >= 0) {
      const delta = Number(e.target.dataset.cmHp);
      mutate(list => {
        const p = list.find(c => c.id === compId)?.parts[pIdx];
        if (p) p.hp = Math.max(0, Math.min(p.maxHp, p.hp + delta));
      });
      return;
    }
    if (e.target.dataset.cmMp !== undefined && pIdx >= 0) {
      const delta = Number(e.target.dataset.cmMp);
      mutate(list => {
        const p = list.find(c => c.id === compId)?.parts[pIdx];
        if (p) p.mp = Math.max(0, Math.min(p.maxMp, p.mp + delta));
      });
      return;
    }

    const rollMode = e.target.dataset.cmRoll;
    if (rollMode && pIdx >= 0) {
      const comp = loadCompanions(getCharId()).find(c => c.id === compId);
      const p = comp?.parts[pIdx];
      if (!comp || !p) return;
      if (rollMode === 'hit') roll2D(p.hit, `${comp.name}(${p.name}) 命中判定`);
      if (rollMode === 'dmg') roll2D(p.dmg, `${comp.name}(${p.name}) 追加傷害`);
      if (rollMode === 'eva') roll2D(p.eva, `${comp.name}(${p.name}) 迴避判定`);
    }
  });

  container.addEventListener('change', (e) => {
    const card = e.target.closest('[data-cm-id]');
    if (!card) return;
    const compId = card.dataset.cmId;
    const partExtraName = e.target.dataset.cmPartExtra;
    const field = e.target.dataset.cmField;
    const pfield = e.target.dataset.cmPfield;

    if (partExtraName !== undefined) {
      mutate(list => {
        const comp = list.find(c => c.id === compId);
        if (!comp) return;
        ensureCompanionPartExtras(comp);
        comp.partExtras[partExtraName] = e.target.value;
        applyExtraBonusesToCompanion(comp);
      });
      return;
    }

    if (field) {
      mutate(list => {
        const comp = list.find(c => c.id === compId);
        if (!comp) return;
        if (field === 'active') comp.active = e.target.checked;
        else if (field === 'lockLevel') {
          comp.lockLevel = e.target.checked;
          if (!comp.lockLevel && comp.kind === 'mount') {
            const riderLv = Number(getRiderLevel());
            if (Number.isFinite(riderLv) && riderLv > 0) {
              const mountData = findMountDataByName(comp.name, mountDatabase);
              if (mountData) {
                const mountCoreName = extractMountCorePartName(mountData);
                const effectiveCore = mountCoreName || comp.corePart;
                const { appliedLv, parts } = resolveMountLevelParts(mountData, riderLv, comp.parts, effectiveCore, { resetPoolsToMax: true });
                comp.level = appliedLv;
                if (parts.length > 0) comp.parts = parts;
                syncCoreFlags(comp, null, mountData);
                applyExtraBonusesToCompanion(comp);
              }
            }
          }
        } else if (field === 'level') {
          const nextLv = Math.max(1, cmToNum(e.target.value, 1));
          if (comp.kind === 'mount') {
            comp.lockLevel = true;
            const mountData = findMountDataByName(comp.name, mountDatabase);
            if (mountData) {
              const mountCoreName = extractMountCorePartName(mountData);
              const effectiveCore = mountCoreName || comp.corePart;
              const { appliedLv, parts } = resolveMountLevelParts(mountData, nextLv, comp.parts, effectiveCore, { resetPoolsToMax: true });
              comp.level = appliedLv;
              if (parts.length > 0) comp.parts = parts;
              syncCoreFlags(comp, null, mountData);
              applyExtraBonusesToCompanion(comp);
              if (mountData.skills) comp.skillItems = parseSkillItems(mountData.skills);
              const w = extractMountWeakness(mountData, mountData.skills);
              if (w) comp.weakness = w;
              return;
            }
          }
          comp.level = nextLv;
        } else if (field === 'extra') {
          comp.extra = e.target.value;
          applyExtraBonusesToCompanion(comp);
        } else {
          comp[field] = e.target.value;
          if (field === 'name' && comp.kind === 'mount' && !comp.lockLevel) {
            const mountData = findMountDataByName(comp.name, mountDatabase);
            if (mountData) {
              const riderLv = Number(getRiderLevel());
              const targetLv = Number.isFinite(riderLv) && riderLv > 0 ? riderLv : comp.level;
              const mountCoreName = extractMountCorePartName(mountData);
              const effectiveCore = mountCoreName || comp.corePart;
              const { appliedLv, parts } = resolveMountLevelParts(mountData, targetLv, comp.parts, effectiveCore, { resetPoolsToMax: true });
              comp.level = appliedLv;
              if (parts.length > 0) comp.parts = parts;
              syncCoreFlags(comp, null, mountData);
              applyExtraBonusesToCompanion(comp);
              if (mountData.skills) comp.skillItems = parseSkillItems(mountData.skills);
              const w = extractMountWeakness(mountData, mountData.skills);
              if (w) comp.weakness = w;
            }
          }
        }
      });
      return;
    }

    if (pfield) {
      const row = e.target.closest('[data-cm-pidx]');
      if (!row) return;
      const pIdx = Number(row.dataset.cmPidx);
      mutate(list => {
        const comp = list.find(c => c.id === compId);
        const p = comp?.parts[pIdx];
        if (!comp || !p) return;
        if (pfield === 'name') {
          const oldName = String(p.name || '').trim();
          const newName = String(e.target.value || '').trim();
          p.name = e.target.value;
          ensureCompanionPartExtras(comp);
          if (oldName && oldName !== newName && comp.partExtras[oldName] !== undefined) {
            if (!comp.partExtras[newName]) comp.partExtras[newName] = comp.partExtras[oldName];
            delete comp.partExtras[oldName];
          }
          if (p.isCore) comp.corePart = p.name;
          return;
        }
        const nextVal = cmToNum(e.target.value, 0);
        p[pfield] = nextVal;

        const globalParsed = parseExtraBonuses(comp.extra);
        const b = getEffectivePartBonus(comp, p.name, globalParsed);
        if (pfield === 'maxHp') p.baseMaxHp = Math.max(0, nextVal - b.hp);
        else if (pfield === 'maxMp') p.baseMaxMp = Math.max(0, nextVal - b.mp);
        else if (pfield === 'hit') p.baseHit = nextVal - b.hit;
        else if (pfield === 'dmg') p.baseDmg = nextVal - b.dmg;
        else if (pfield === 'eva') p.baseEva = nextVal - b.eva;
        else if (pfield === 'def') p.baseDef = nextVal - b.def;
      });
    }
  });

  if (typeof window !== 'undefined') {
    const onRiderSynced = (ev) => {
      if (!ev?.detail?.charId || ev.detail.charId === getCharId()) render();
    };
    window.removeEventListener('sw25:rider-level-synced', onRiderSynced);
    window.addEventListener('sw25:rider-level-synced', onRiderSynced);
  }

  render();
  return { refresh: render };
}

export function applyCharacterCardRiderLevel(charId, charCard, options = {}) {
  const riderLv = extractRiderLevelFromCard(charCard);
  if (!riderLv) return null;
  syncMountsWithRiderLevel(charId, riderLv, {
    ...options,
    mountDatabase: getMountDatabase(options)
  });
  return riderLv;
}

export function addCompanionFromData(charId, rawData = {}) {
  const list = loadCompanions(charId);
  const kind = COMPANION_KIND_META[rawData.kind] ? rawData.kind : 'mount';
  const baseLv = Math.max(1, cmToNum(rawData.level ?? rawData.riderLevel, 1));
  const mountDatabase = getMountDatabase(rawData);
  const mountData = kind === 'mount' ? findMountDataByName(rawData.name, mountDatabase) : null;

  const mountCoreName = extractMountCorePartName(mountData) || extractMountCorePartName(rawData);
  const coreName = mountCoreName || String(rawData.corePart || '').trim();

  const comp = createCompanion(
    kind,
    String(rawData.name || '未命名夥伴').trim(),
    baseLv,
    coreName
  );
  comp.weakness = String(
    rawData.weakness ??
    rawData.弱點 ??
    extractMountWeakness(mountData, rawData.skills) ??
    ''
  ).trim();

  if (rawData.extra && !isMountSummaryText(rawData.extra)) {
    comp.extra = String(rawData.extra);
  }
  if (rawData.partExtras && typeof rawData.partExtras === 'object') {
    comp.partExtras = { ...rawData.partExtras };
  }

  if (mountData && (!Array.isArray(rawData.parts) || rawData.parts.length === 0)) {
    const { appliedLv, parts } = resolveMountLevelParts(mountData, baseLv, [], coreName, { resetPoolsToMax: true });
    comp.level = appliedLv;
    if (parts.length > 0) comp.parts = parts;
    if (mountData.skills) comp.skillItems = parseSkillItems(mountData.skills);
  } else if (Array.isArray(rawData.parts) && rawData.parts.length > 0) {
    comp.parts = rawData.parts.map((p, idx) => {
      const name = String(p.name || (idx === 0 ? '本體' : `部位${idx + 1}`));
      const maxHp = Math.max(0, cmToNum(p.maxHp ?? p.hp, 20));
      const maxMp = Math.max(0, cmToNum(p.maxMp ?? p.mp, 0));
      const hit = cmToNum(p.hit, 0);
      const dmg = cmToNum(p.dmg ?? p.damage ?? p.strike ?? p.打擊, 0);
      const eva = cmToNum(p.eva, 0);
      const def = cmToNum(p.def, 0);
      return {
        name,
        isCore: coreName
          ? name === coreName
          : (p.isCore === true || (!rawData.parts.some(x => x?.isCore) && idx === rawData.parts.length - 1)),
        hp: cmToNum(p.hp ?? p.maxHp, maxHp),
        maxHp,
        mp: cmToNum(p.mp ?? p.maxMp, maxMp),
        maxMp,
        hit,
        dmg,
        eva,
        def,
        baseMaxHp: cmToNum(p.baseMaxHp, maxHp),
        baseMaxMp: cmToNum(p.baseMaxMp, maxMp),
        baseHit: cmToNum(p.baseHit, hit),
        baseDmg: cmToNum(p.baseDmg, dmg),
        baseEva: cmToNum(p.baseEva, eva),
        baseDef: cmToNum(p.baseDef, def),
        note: p.note ? String(p.note) : (p.attackName ? `攻擊：${p.attackName}` : '')
      };
    });

    const looksLikeDefaultPlaceholder =
      comp.parts.length === 1 &&
      comp.parts[0].name === (coreName || '本體') &&
      comp.parts[0].maxHp === 20 &&
      comp.parts[0].hit === 5 &&
      comp.parts[0].dmg === 4;

    if (mountData && looksLikeDefaultPlaceholder) {
      const { appliedLv, parts } = resolveMountLevelParts(mountData, baseLv, [], coreName, { resetPoolsToMax: true });
      comp.level = appliedLv;
      if (parts.length > 0) comp.parts = parts;
      if (mountData.skills) comp.skillItems = parseSkillItems(mountData.skills);
    }
  }

  syncCoreFlags(comp, null, mountData || rawData);

  if (rawData.skills) {
    const parsedFromRaw = parseSkillItems(rawData.skills);
    if (parsedFromRaw.length > 1 || comp.skillItems.length === 0 || !isMountSummaryText(rawData.skills)) {
      comp.skillItems = parsedFromRaw;
    }
  }
  sanitizeMountCompanionFields(comp, mountData);
  applyExtraBonusesToCompanion(comp);

  list.push(comp);
  saveCompanions(charId, list);
  return comp;
}

if (typeof window !== 'undefined') {
  window.renderCompanionManager = renderCompanionManager;
  window.addCompanionFromData = addCompanionFromData;
  window.extractRiderLevelFromCard = extractRiderLevelFromCard;
  window.syncMountsWithRiderLevel = syncMountsWithRiderLevel;
  window.applyCharacterCardRiderLevel = applyCharacterCardRiderLevel;
}