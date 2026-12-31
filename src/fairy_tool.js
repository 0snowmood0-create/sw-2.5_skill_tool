import { fairyData } from './data-fairy.js';
import { SW25_FAIRIES } from './SW25_FAIRIES.js';

const FAIRY_ELEMENTS = ['土', '水·冰', '炎', '風', '光', '闇'];

// 依契約規則表對照：[4系統上限, 3系統上限, 全系統 { attrRank, specialRank }]
const FAIRY_CONTRACT_TABLE = {
    1:  { s4: 1,  s3: null, all: null },
    2:  { s4: 2,  s3: null, all: null },
    3:  { s4: 3,  s3: 4,    all: { attrRank: 2,  specialRank: 1 } },
    4:  { s4: 4,  s3: 5,    all: { attrRank: 3,  specialRank: 1 } },
    5:  { s4: 5,  s3: 6,    all: { attrRank: 4,  specialRank: 1 } },
    6:  { s4: 6,  s3: 8,    all: { attrRank: 4,  specialRank: 2 } },
    7:  { s4: 7,  s3: 9,    all: { attrRank: 5,  specialRank: 2 } },
    8:  { s4: 8,  s3: 10,   all: { attrRank: 6,  specialRank: 2 } },
    9:  { s4: 9,  s3: 12,   all: { attrRank: 6,  specialRank: 3 } },
    10: { s4: 10, s3: 13,   all: { attrRank: 7,  specialRank: 3 } },
    11: { s4: 11, s3: 14,   all: { attrRank: 8,  specialRank: 3 } },
    12: { s4: 12, s3: 15,   all: { attrRank: 8,  specialRank: 4 } },
    13: { s4: 13, s3: 15,   all: { attrRank: 9,  specialRank: 4 } },
    14: { s4: 14, s3: 15,   all: { attrRank: 10, specialRank: 4 } },
    15: { s4: 15, s3: null, all: { attrRank: 10, specialRank: 5 } }
};

function getFairyMonsterSource(options = {}, spells = []) {
    if (Array.isArray(options.fairyMonsters)) return options.fairyMonsters;
    if (Array.isArray(SW25_FAIRIES) && SW25_FAIRIES.length > 0) return SW25_FAIRIES;
    if (typeof window !== 'undefined') {
        if (Array.isArray(window.SW25_FAIRIES)) return window.SW25_FAIRIES;
        if (Array.isArray(window.fairyMonsterData)) return window.fairyMonsterData;
    }
    return spells.filter(item =>
        item && (item.category === 'monster' || item.kind === 'fairy_monster' || item.subCategory === '召喚妖精')
    );
}

function getMonsterElements(monster) {
    const rawList = Array.isArray(monster?.elements) && monster.elements.length > 0
        ? monster.elements
        : [monster?.element ?? monster?.attr ?? monster?.subCategory].filter(Boolean);

    const normalized = rawList.map(item => {
        const raw = String(item).trim();
        if (/特殊/.test(raw)) return '特殊';
        if (raw === '水・冰' || raw === '水·冰' || /水|冰/.test(raw)) return '水·冰';
        if (raw === '炎' || raw === '火' || /火|炎/.test(raw)) return '炎';
        if (/土/.test(raw)) return '土';
        if (/風/.test(raw)) return '風';
        if (/光/.test(raw)) return '光';
        if (/闇|暗/.test(raw)) return '闇';
        return raw || '未知';
    });

    return [...new Set(normalized)];
}

function getMonsterAbilitiesText(monster) {
    if (Array.isArray(monster?.specialAbilities)) {
        return monster.specialAbilities.join('\n');
    }
    return String(monster?.skills ?? monster?.effect ?? '');
}

function getMaxSummonLevel(spells = [], fairyLevel = 1) {
    let maxLv = 0;
    for (const s of spells) {
        if (s?.subCategory !== '基本妖精魔法') continue;
        if ((Number(s.reqLevel) || 99) > fairyLevel) continue;
        const name = String(s.name || '');
        const text = `${name} ${s.summary || ''} ${s.effect || ''}`;
        if (!/召喚妖精|サモンフェアリー/.test(text)) continue;

        const m = text.match(/(?:等級|Lv\.?|LV)\s*(\d+)/i);
        if (m) {
            maxLv = Math.max(maxLv, Number(m[1]));
        } else if (/召喚妖精/.test(name)) {
            maxLv = Math.max(maxLv, 3);
        }
    }
    return maxLv;
}

export function getFairyToolsHTML() {
    return `
      <div id="fairy-tools-app" class="space-y-4">
        <div class="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-lg font-bold text-amber-400">
              <i class="fa-solid fa-wand-sparkles mr-2"></i>妖精契約設定與可用魔法
            </h2>
            <div class="flex items-center gap-2">
              <div class="inline-flex rounded-lg bg-zinc-950 border border-zinc-800 p-0.5">
                <button type="button" id="ft-view-spells" class="px-3 py-1 rounded-md text-xs font-bold bg-amber-400 text-zinc-950 cursor-pointer">
                  可用魔法
                </button>
                <button type="button" id="ft-view-monsters" class="px-3 py-1 rounded-md text-xs text-zinc-300 hover:text-amber-300 cursor-pointer">
                  可召喚妖精
                </button>
              </div>
              <span class="text-xs text-zinc-400">每日上午 6:00（日出）決定當日契約屬性與階級上限</span>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
            <label class="flex flex-col gap-1 text-xs text-zinc-400">
              妖精使技能等級
              <select id="ft-level" class="bg-zinc-950 text-zinc-100 border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400"></select>
            </label>

            <label class="flex flex-col gap-1 text-xs text-zinc-400">
              契約種類
              <select id="ft-mode" class="bg-zinc-950 text-zinc-100 border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400"></select>
            </label>

            <label class="flex flex-col gap-1 text-xs text-zinc-400">
              搜尋名稱／效果／特技
              <input id="ft-keyword" type="text" placeholder="關鍵字（如：飛行、治癒、無效、-5）" class="bg-zinc-950 text-zinc-100 border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
            </label>

            <label class="flex items-center gap-2 text-sm text-zinc-200 cursor-pointer py-2">
              <input id="ft-only-avail" type="checkbox" checked class="accent-amber-400 w-4 h-4" />
              <span id="ft-only-avail-label">只顯示目前可用魔法</span>
            </label>
          </div>

          <div id="ft-mode-desc" class="text-xs text-zinc-300 bg-zinc-950/70 border border-zinc-800/80 rounded-lg px-3 py-2 leading-relaxed"></div>

          <div class="space-y-2">
            <div id="ft-attr-prompt" class="text-xs text-zinc-400"></div>
            <div id="ft-attr-grid" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"></div>
          </div>
        </div>

        <div id="ft-tabs" class="flex flex-wrap gap-2"></div>
        <div id="ft-stat" class="text-xs text-zinc-400"></div>
        <div id="ft-cards" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3"></div>
      </div>
    `;
}

export function initFairyTools(options = {}) {
    const sourceData = Array.isArray(fairyData)
        ? fairyData
        : (window.fairyData || []);
    const monsterData = getFairyMonsterSource(options, sourceData);

    const levelEl = document.getElementById('ft-level');
    const modeEl = document.getElementById('ft-mode');
    const keywordEl = document.getElementById('ft-keyword');
    const onlyAvailEl = document.getElementById('ft-only-avail');
    const onlyAvailLabelEl = document.getElementById('ft-only-avail-label');
    const viewSpellsBtn = document.getElementById('ft-view-spells');
    const viewMonstersBtn = document.getElementById('ft-view-monsters');
    if (!levelEl || !modeEl) return;

    const ftState = {
        viewMode: 'spells', // 'spells' | 'monsters'
        level: 3,
        mode: 's4', // 's4' | 's3' | 'all'
        selectedElements: ['土', '水·冰', '炎', '風'],
        activeTab: '全部',
        activeMonsterTab: '全部',
        keyword: '',
        onlyAvailable: true
    };

    levelEl.innerHTML = '';
    for (let lv = 1; lv <= 15; lv++) {
        const opt = document.createElement('option');
        opt.value = lv;
        opt.textContent = `妖精使 Lv.${lv}`;
        if (lv === ftState.level) opt.selected = true;
        levelEl.appendChild(opt);
    }

    function normalizeElements() {
        if (ftState.mode === 'all') {
            ftState.selectedElements = [...FAIRY_ELEMENTS];
            return;
        }
        const limit = ftState.mode === 's4' ? 4 : 3;
        ftState.selectedElements = ftState.selectedElements
            .filter(el => FAIRY_ELEMENTS.includes(el))
            .slice(0, limit);
        for (const el of FAIRY_ELEMENTS) {
            if (ftState.selectedElements.length >= limit) break;
            if (!ftState.selectedElements.includes(el)) ftState.selectedElements.push(el);
        }
    }

    function syncModeSelect() {
        const row = FAIRY_CONTRACT_TABLE[ftState.level] || FAIRY_CONTRACT_TABLE[1];
        const defs = [
            { value: 's4', label: '4 系統選擇（基本）', enabled: true },
            { value: 's3', label: '3 系統選擇', enabled: row.s3 !== null },
            { value: 'all', label: '全系統選擇（屬性＆特殊）', enabled: row.all !== null }
        ];
        modeEl.innerHTML = '';
        defs.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d.value;
            opt.textContent = d.enabled ? d.label : `${d.label}（此等級不可選）`;
            opt.disabled = !d.enabled;
            if (d.value === ftState.mode && d.enabled) opt.selected = true;
            modeEl.appendChild(opt);
        });
        if (!defs.find(d => d.value === ftState.mode && d.enabled)) {
            ftState.mode = 's4';
            modeEl.value = 's4';
        }
        normalizeElements();
    }

    function computeCaps() {
        const row = FAIRY_CONTRACT_TABLE[ftState.level] || FAIRY_CONTRACT_TABLE[1];
        const caps = {
            basicMax: ftState.level,
            maxSummonLevel: getMaxSummonLevel(sourceData, ftState.level),
            elements: {},
            specialMax: 0
        };
        FAIRY_ELEMENTS.forEach(el => { caps.elements[el] = 0; });

        if (ftState.mode === 's4') {
            ftState.selectedElements.forEach(el => { caps.elements[el] = row.s4; });
        } else if (ftState.mode === 's3') {
            ftState.selectedElements.forEach(el => { caps.elements[el] = row.s3; });
        } else if (ftState.mode === 'all' && row.all) {
            FAIRY_ELEMENTS.forEach(el => { caps.elements[el] = row.all.attrRank; });
            caps.specialMax = row.all.specialRank;
        }
        return caps;
    }

    function checkSpell(spell, caps) {
        if (spell.subCategory === '基本妖精魔法') {
            if (spell.reqLevel <= caps.basicMax) return { available: true, reason: '' };
            return { available: false, reason: `需妖精使 Lv.${spell.reqLevel}` };
        }
        if (spell.subCategory === '特殊妖精魔法') {
            if (ftState.mode !== 'all') return { available: false, reason: '需「全系統」契約' };
            if (spell.reqLevel <= caps.specialMax) return { available: true, reason: '' };
            return { available: false, reason: `特殊上限 Rank ${caps.specialMax}` };
        }
        const match = (spell.subCategory || '').match(/^妖精魔法\((.+)\)$/);
        if (match) {
            const el = match[1];
            const cap = caps.elements[el] ?? 0;
            if (cap <= 0) return { available: false, reason: `未契約「${el}」` };
            if (spell.reqLevel <= cap) return { available: true, reason: '' };
            return { available: false, reason: `「${el}」上限 Rank ${cap}` };
        }
        return { available: true, reason: '' };
    }

    function checkFairyMonster(monster, caps) {
        if (monster?.summonable === false) {
            return { available: false, reason: '不可召喚' };
        }
        const elements = getMonsterElements(monster);
        const reqLevel = Number(monster?.level ?? monster?.reqRank ?? monster?.rank ?? monster?.reqLevel ?? 1);

        // 召喚妖精依可用基本召喚魔法直接指定等級，不受屬性 Rank 上限限制
        if (caps.maxSummonLevel <= 0) {
            return { available: false, reason: '尚未習得召喚妖精' };
        }
        if (reqLevel > caps.maxSummonLevel) {
            return { available: false, reason: `召喚上限 Lv.${caps.maxSummonLevel}` };
        }

        for (const el of elements) {
            if (el === '特殊') {
                if (ftState.mode !== 'all') return { available: false, reason: '需「全系統」契約' };
                if (caps.specialMax <= 0) return { available: false, reason: '特殊契約未開放' };
            } else {
                const cap = caps.elements[el] ?? 0;
                if (cap <= 0) return { available: false, reason: `未契約「${el}」` };
            }
        }
        return { available: true, reason: '' };
    }

    function syncViewButtons() {
        const isSpells = ftState.viewMode === 'spells';
        if (viewSpellsBtn) {
            viewSpellsBtn.className = isSpells
                ? 'px-3 py-1 rounded-md text-xs font-bold bg-amber-400 text-zinc-950 cursor-pointer'
                : 'px-3 py-1 rounded-md text-xs text-zinc-300 hover:text-amber-300 cursor-pointer';
        }
        if (viewMonstersBtn) {
            viewMonstersBtn.className = !isSpells
                ? 'px-3 py-1 rounded-md text-xs font-bold bg-amber-400 text-zinc-950 cursor-pointer'
                : 'px-3 py-1 rounded-md text-xs text-zinc-300 hover:text-amber-300 cursor-pointer';
        }
        if (onlyAvailLabelEl) {
            onlyAvailLabelEl.textContent = isSpells ? '只顯示目前可用魔法' : '只顯示目前可召喚妖精';
        }
    }

    function renderContractPanel(caps) {
        const descEl = document.getElementById('ft-mode-desc');
        const promptEl = document.getElementById('ft-attr-prompt');
        const gridEl = document.getElementById('ft-attr-grid');
        const row = FAIRY_CONTRACT_TABLE[ftState.level] || FAIRY_CONTRACT_TABLE[1];
        const summonInfo = caps.maxSummonLevel > 0 ? `召喚妖精上限 Lv.${caps.maxSummonLevel}` : '尚無召喚妖精魔法';

        if (ftState.mode === 's4') {
            descEl.textContent = `4 系統（基本）：6 系統任選 4 個，所選屬性階級上限為 Rank ${row.s4}；基本妖精魔法上限 Lv.${caps.basicMax}（不含特殊妖精魔法）；${summonInfo}（依召喚魔法指定等級，不受屬性 Rank 限制）。`;
            promptEl.textContent = `選擇 4 個契約屬性（已選 ${ftState.selectedElements.length}/4）：`;
        } else if (ftState.mode === 's3') {
            descEl.textContent = `3 系統：6 系統任選 3 個，所選屬性階級上限為 Rank ${row.s3}；基本妖精魔法上限 Lv.${caps.basicMax}（不含特殊妖精魔法）；${summonInfo}（依召喚魔法指定等級，不受屬性 Rank 限制）。`;
            promptEl.textContent = `選擇 3 個契約屬性（已選 ${ftState.selectedElements.length}/3）：`;
        } else {
            descEl.textContent = `全系統（屬性＆特殊）：包含全部 6 個屬性（上限 Rank ${row.all.attrRank}）與特殊妖精魔法（上限 Rank ${row.all.specialRank}）；基本妖精魔法上限 Lv.${caps.basicMax}；${summonInfo}（依召喚魔法指定等級，不受屬性 Rank 限制）。`;
            promptEl.textContent = `全系統模式已啟用全部 6 個屬性與特殊妖精魔法：`;
        }

        gridEl.innerHTML = '';
        const lockedAll = ftState.mode === 'all';
        FAIRY_ELEMENTS.forEach(el => {
            const active = ftState.selectedElements.includes(el);
            const cap = caps.elements[el];
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.disabled = lockedAll;
            btn.className = `text-left rounded-lg px-3 py-2 border transition-all ${
                active
                    ? 'bg-amber-500/15 border-amber-400/70 text-amber-200'
                    : 'bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:border-zinc-600'
            } ${lockedAll ? 'cursor-default opacity-90' : 'cursor-pointer'}`;
            btn.innerHTML = `
                <div class="flex items-center justify-between text-sm font-bold">
                    <span>${el}</span>
                    <span class="text-xs ${active ? 'text-amber-400' : 'text-zinc-500'}">${active ? `Rank ${cap}` : '未選'}</span>
                </div>
                <div class="text-[11px] text-zinc-400 mt-0.5">${active ? '已契約' : '點擊切換'}</div>
            `;
            if (!lockedAll) {
                btn.onclick = () => {
                    const limit = ftState.mode === 's4' ? 4 : 3;
                    if (active) {
                        if (ftState.selectedElements.length > 1) {
                            ftState.selectedElements = ftState.selectedElements.filter(x => x !== el);
                        }
                    } else {
                        if (ftState.selectedElements.length >= limit) {
                            ftState.selectedElements.shift();
                        }
                        ftState.selectedElements.push(el);
                    }
                    updateView();
                };
            }
            gridEl.appendChild(btn);
        });
    }

    function renderSpellList(caps) {
        const tabsEl = document.getElementById('ft-tabs');
        const statEl = document.getElementById('ft-stat');
        const cardsEl = document.getElementById('ft-cards');

        const tabs = ['全部', '基本妖精魔法', ...FAIRY_ELEMENTS.map(e => `妖精魔法(${e})`), '特殊妖精魔法'];
        tabsEl.innerHTML = '';
        tabs.forEach(tab => {
            const pool = sourceData.filter(s => tab === '全部' || s.subCategory === tab);
            const avail = pool.filter(s => checkSpell(s, caps).available).length;
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `px-3 py-1.5 rounded-full text-xs border transition-all cursor-pointer ${
                ftState.activeTab === tab
                    ? 'bg-amber-400 text-zinc-950 border-amber-400 font-bold'
                    : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-amber-400/50'
            }`;
            b.textContent = `${tab} (${avail}/${pool.length})`;
            b.onclick = () => {
                ftState.activeTab = tab;
                updateView();
            };
            tabsEl.appendChild(b);
        });

        const kw = ftState.keyword.trim().toLowerCase();
        const filtered = sourceData.filter(spell => {
            if (ftState.activeTab !== '全部' && spell.subCategory !== ftState.activeTab) return false;
            const st = checkSpell(spell, caps);
            if (ftState.onlyAvailable && !st.available) return false;
            if (kw) {
                const hay = `${spell.name || ''} ${spell.nameJp || ''} ${spell.summary || ''} ${spell.effect || ''} ${spell.subCategory || ''} ${spell.element || ''}`.toLowerCase();
                if (!hay.includes(kw)) return false;
            }
            return true;
        });

        const totalAvail = sourceData.filter(s => checkSpell(s, caps).available).length;
        statEl.textContent = `目前可用總數：${totalAvail} 項｜目前顯示：${filtered.length} 項`;

        cardsEl.innerHTML = '';
        if (filtered.length === 0) {
            cardsEl.innerHTML = `<div class="col-span-full text-center text-zinc-400 py-8 bg-zinc-900/50 border border-zinc-800 rounded-xl">沒有符合目前條件的妖精魔法。</div>`;
            return;
        }

        filtered.forEach(spell => {
            const st = checkSpell(spell, caps);
            const card = document.createElement('div');
            card.className = `rounded-xl p-3.5 border flex flex-col gap-2 ${
                st.available
                    ? 'bg-zinc-900 border-zinc-800'
                    : 'bg-zinc-950/60 border-zinc-800/60 opacity-55 border-dashed'
            }`;
            card.innerHTML = `
                <div class="flex items-start justify-between gap-2">
                    <div>
                        <div class="font-bold text-zinc-100 text-sm">Lv.${spell.reqLevel}【${spell.name}】</div>
                        <div class="text-xs text-zinc-400">${spell.nameJp || ''}｜${spell.subCategory || ''}</div>
                    </div>
                    <span class="text-[11px] px-2 py-0.5 rounded-md whitespace-nowrap ${
                        st.available
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                    }">${st.available ? '可用' : st.reason}</span>
                </div>
                <div class="text-xs text-zinc-400 leading-relaxed">
                    消費：${spell.cost}｜對象：${spell.target}｜射程：${spell.range}<br/>
                    時間：${spell.duration}｜抵抗：${spell.resistance}｜屬性：${spell.element}
                </div>
                <div class="text-xs text-zinc-200">${spell.summary || ''}</div>
                <details class="mt-auto">
                    <summary class="text-xs text-amber-400 cursor-pointer select-none">查看完整效果</summary>
                    <div class="text-xs text-zinc-300 whitespace-pre-line mt-1.5 leading-relaxed">${spell.effect || ''}</div>
                </details>
            `;
            cardsEl.appendChild(card);
        });
    }

    function renderMonsterList(caps) {
        const tabsEl = document.getElementById('ft-tabs');
        const statEl = document.getElementById('ft-stat');
        const cardsEl = document.getElementById('ft-cards');

        const tabs = ['全部', ...FAIRY_ELEMENTS, '特殊'];
        tabsEl.innerHTML = '';
        tabs.forEach(tab => {
            const pool = monsterData.filter(m => tab === '全部' || getMonsterElements(m).includes(tab));
            const avail = pool.filter(m => checkFairyMonster(m, caps).available).length;
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `px-3 py-1.5 rounded-full text-xs border transition-all cursor-pointer ${
                ftState.activeMonsterTab === tab
                    ? 'bg-amber-400 text-zinc-950 border-amber-400 font-bold'
                    : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-amber-400/50'
            }`;
            b.textContent = `${tab} (${avail}/${pool.length})`;
            b.onclick = () => {
                ftState.activeMonsterTab = tab;
                updateView();
            };
            tabsEl.appendChild(b);
        });

        const kw = ftState.keyword.trim().toLowerCase();
        const filtered = monsterData.filter(m => {
            const elements = getMonsterElements(m);
            if (ftState.activeMonsterTab !== '全部' && !elements.includes(ftState.activeMonsterTab)) return false;
            const st = checkFairyMonster(m, caps);
            if (ftState.onlyAvailable && !st.available) return false;
            if (kw) {
                const abilities = getMonsterAbilitiesText(m);
                const hay = `${m.name || ''} ${m.nameJp || ''} ${elements.join(' ')} ${m.attackMethod || ''} ${m.description || ''} ${abilities} ${m.weakness || ''} ${m.habitat || ''} ${m.sourceRef || ''}`.toLowerCase();
                if (!hay.includes(kw)) return false;
            }
            return true;
        });

        const totalAvail = monsterData.filter(m => checkFairyMonster(m, caps).available).length;
        statEl.textContent = `目前可召喚總數：${totalAvail} 隻（召喚魔法上限 Lv.${caps.maxSummonLevel}）｜目前顯示：${filtered.length} 隻`;

        cardsEl.innerHTML = '';
        if (monsterData.length === 0) {
            cardsEl.innerHTML = `<div class="col-span-full text-center text-zinc-400 py-8 bg-zinc-900/50 border border-zinc-800 rounded-xl">尚未載入 SW25_FAIRIES 資料。</div>`;
            return;
        }
        if (filtered.length === 0) {
            cardsEl.innerHTML = `<div class="col-span-full text-center text-zinc-400 py-8 bg-zinc-900/50 border border-zinc-800 rounded-xl">沒有符合目前契約或關鍵字的妖精。</div>`;
            return;
        }

        filtered.forEach(m => {
            const st = checkFairyMonster(m, caps);
            const elements = getMonsterElements(m);
            const rank = m.level ?? m.reqRank ?? m.rank ?? '?';
            const abilities = getMonsterAbilitiesText(m);
            const ancientTag = m.isAncient ? '・古代種' : '';
            const sourceTag = m.sourceRef ? `｜${m.sourceRef}` : '';
            const card = document.createElement('div');
            card.className = `rounded-xl p-3.5 border flex flex-col gap-2 ${
                st.available
                    ? 'bg-zinc-900 border-zinc-800'
                    : 'bg-zinc-950/60 border-zinc-800/60 opacity-55 border-dashed'
            }`;
            card.innerHTML = `
                <div class="flex items-start justify-between gap-2">
                    <div>
                        <div class="font-bold text-zinc-100 text-sm">Lv.${rank}【${m.name}】</div>
                        <div class="text-xs text-zinc-400">${m.nameJp || ''}｜${elements.join('・')}屬性${ancientTag}｜聲望 ${m.reputation || '—'}${sourceTag}</div>
                    </div>
                    <span class="text-[11px] px-2 py-0.5 rounded-md whitespace-nowrap ${
                        st.available
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                    }">${st.available ? '可召喚' : st.reason}</span>
                </div>
                <div class="text-xs text-zinc-400 leading-relaxed">
                    弱點：${m.weakness || '—'}｜先制：${m.preemption ?? '—'}｜移動：${m.movement || '—'}<br/>
                    HP：${m.hp ?? '—'}｜MP：${m.mp ?? '—'}｜魔力：${m.magicPower || '—'}｜攻擊：${m.attackMethod || '—'}（${m.hit || '—'} / ${m.damage || '—'}）<br/>
                    迴避：${m.evasion ?? m.eva ?? '—'}｜防護：${m.armor ?? m.def ?? '—'}｜抵抗：生${m.lifeResist || '—'} / 精${m.spiritResist || '—'}
                </div>
                <div class="text-xs text-zinc-200">${m.description || m.summary || ''}</div>
                <details class="mt-auto">
                    <summary class="text-xs text-amber-400 cursor-pointer select-none">查看特殊能力與備註</summary>
                    <div class="text-xs text-zinc-300 whitespace-pre-line mt-1.5 leading-relaxed">${abilities || '—'}</div>
                </details>
            `;
            cardsEl.appendChild(card);
        });
    }

    function updateView() {
        syncModeSelect();
        syncViewButtons();
        const caps = computeCaps();
        renderContractPanel(caps);
        if (ftState.viewMode === 'monsters') {
            renderMonsterList(caps);
        } else {
            renderSpellList(caps);
        }
    }

    if (viewSpellsBtn) {
        viewSpellsBtn.addEventListener('click', () => {
            ftState.viewMode = 'spells';
            updateView();
        });
    }
    if (viewMonstersBtn) {
        viewMonstersBtn.addEventListener('click', () => {
            ftState.viewMode = 'monsters';
            updateView();
        });
    }
    levelEl.addEventListener('change', e => {
        ftState.level = Number(e.target.value);
        updateView();
    });
    modeEl.addEventListener('change', e => {
        ftState.mode = e.target.value;
        normalizeElements();
        updateView();
    });
    keywordEl.addEventListener('input', e => {
        ftState.keyword = e.target.value;
        updateView();
    });
    onlyAvailEl.addEventListener('change', e => {
        ftState.onlyAvailable = e.target.checked;
        updateView();
    });

    updateView();
}