export const equipmentEnhancementContent = `
<div class="space-y-6">
    <!-- 頁頭標題卡片 -->
    <div class="bg-zinc-900/90 border border-amber-500/30 rounded-xl p-5 shadow-lg">
        <div class="flex items-center gap-3 mb-2">
            <div class="p-2.5 bg-amber-500/10 rounded-lg text-amber-400">
                <i class="fa-solid fa-hammer text-2xl"></i>
            </div>
            <div>
                <h2 class="text-xl font-bold text-amber-400 tracking-wider">SW2.5 武器與防具的改善與強化 (裝備強化)</h2>
                <p class="text-xs text-zinc-400">包含訂製武器、銀製武器、魔法強化、妖精武器、伊格尼斯加工、深淵強化、深淵技能、深淵侵蝕與完整詛咒表等規則。</p>
            </div>
        </div>
    </div>

    <!-- 1. 武器的改善與強化 -->
    <div class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4 shadow-md">
        <div class="flex items-center gap-2 border-b border-zinc-800 pb-3">
            <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">Weapon Upgrades</span>
            <h3 class="text-lg font-bold text-amber-400">武器的改善與強化 (Weapon Enhancement)</h3>
        </div>

        <div class="space-y-4 text-xs text-zinc-300">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <!-- 訂製武器 -->
                <div class="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 space-y-1.5">
                    <h4 class="font-bold text-amber-300 text-sm flex items-center">
                        <i class="fa-solid fa-sliders mr-1.5"></i>訂製武器 (オーダーメイド武器)
                    </h4>
                    <p class="leading-relaxed">
                        調整武器必要筋力以提高/降低威力。必要筋力調整範圍為 <strong>+3 ～ -3</strong>（最低不得低於 1）。〈槍〉(Gun)類無法訂製。
                    </p>
                    <p class="text-zinc-400 text-[11px]">
- <strong>費用：</strong> 依調整筋力值計算（每 ±1 加價一次）。現有武器調整需 1 週時間。<br>
- <strong>名稱：</strong> 可自由命名或加上「・客製化（カスタム）」後綴。
                    </p>
                </div>

                <!-- 銀製武器 -->
                <div class="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 space-y-1.5">
                    <h4 class="font-bold text-slate-300 text-sm flex items-center">
                        <i class="fa-solid fa-coins mr-1.5 text-slate-400"></i>銀製武器 (銀製武器)
                    </h4>
                    <p class="leading-relaxed">
                        無視部分魔物之［○通常武器無效］，並可對以銀為弱點之魔物造成額外傷害。
                    </p>
                    <p class="text-zinc-400 text-[11px]">
- <strong>限制：</strong> 需購買新品，<strong>無法將現有武器改鍛為銀製</strong>。本身已有「銀製」註記或非銀質武器不可疊加。<br>
- <strong>名稱：</strong> 冠上「銀之（銀の）」或「Silver（シルバー）」。
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <!-- 魔法之武器+1 -->
                <div class="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 space-y-1.5">
                    <h4 class="font-bold text-cyan-300 text-sm flex items-center">
                        <i class="fa-solid fa-wand-magic-sparkles mr-1.5"></i>魔法之武器+1
                    </h4>
                    <p class="leading-relaxed">
                        命中力判定 <strong>+1</strong>，追加傷害 <strong>+1</strong>，視為魔法武器。
                    </p>
                    <p class="text-zinc-400 text-[11px]">
- <strong>限制：</strong> SS Rank 武器無法施加。現有武器強化需 1 個月。不可重複施加。<br>
- <strong>共存順序：</strong> 需先施加「+1」才能再進行「妖精武器」或「伊格尼斯加工」。
                    </p>
                </div>

                <!-- 妖精之武器 -->
                <div class="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 space-y-1.5">
                    <h4 class="font-bold text-emerald-300 text-sm flex items-center">
                        <i class="fa-solid fa-leaf mr-1.5"></i>妖精之武器 (妖精の武器)
                    </h4>
                    <p class="leading-relaxed">
                        輔助動作詠唱暗號可賦予傷害屬性（土/水·冰/炎/風/雷），亦可作為魔法武器擊中［○通常武器無效］敵方。
                    </p>
                    <p class="text-zinc-400 text-[11px]">
- <strong>時間與疊加：</strong> 單次加工需 1 個月。可多重強化屬性（每次增1種，切換暗號改變當前屬性）。
                    </p>
                </div>

                <!-- 伊格尼斯加工 -->
                <div class="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 space-y-1.5">
                    <h4 class="font-bold text-red-400 text-sm flex items-center">
                        <i class="fa-solid fa-fire-flame-curved mr-1.5"></i>伊格尼斯加工 (イグニダイト加工)
                    </h4>
                    <p class="leading-relaxed">
                        視為魔法武器。武器威力 <strong>+5</strong>（SS Rank 武器威力 <strong>+10</strong>）。
                    </p>
                    <p class="text-zinc-400 text-[11px]">
- <strong>條件：</strong> 需消耗 100 點名聲點，並擁有黑矮人鍛造師關係。需 1 週時間，無法重複加工。
                    </p>
                </div>
            </div>

            <!-- 武器強化價格表 -->
            <div class="space-y-2">
                <h4 class="font-bold text-amber-400 text-xs flex items-center">
                    <i class="fa-solid fa-table mr-1.5"></i>武器強化價格對照表 (單位：G)
                </h4>
                <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                    <table class="w-full text-left text-xs text-zinc-300">
                        <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                            <tr>
                                <th class="p-2 border-r border-zinc-800">強化名稱</th>
                                <th class="p-2 border-r border-zinc-800 text-center">B Rank</th>
                                <th class="p-2 border-r border-zinc-800 text-center">A Rank</th>
                                <th class="p-2 border-r border-zinc-800 text-center">S Rank</th>
                                <th class="p-2 text-center">SS Rank</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 font-sans font-bold text-amber-300">訂製武器 (每 ±1 筋力)</td><td class="p-2 border-r border-zinc-800 text-center">300</td><td class="p-2 border-r border-zinc-800 text-center">1,000</td><td class="p-2 border-r border-zinc-800 text-center">3,000</td><td class="p-2 text-center">6,000</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 font-sans font-bold text-slate-300">銀製武器</td><td class="p-2 border-r border-zinc-800 text-center">1,000</td><td class="p-2 border-r border-zinc-800 text-center">2,000</td><td class="p-2 border-r border-zinc-800 text-center">4,000</td><td class="p-2 text-center">6,000</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 font-sans font-bold text-cyan-300">魔法之武器+1</td><td class="p-2 border-r border-zinc-800 text-center">5,000</td><td class="p-2 border-r border-zinc-800 text-center">10,000</td><td class="p-2 border-r border-zinc-800 text-center">20,000</td><td class="p-2 text-center text-zinc-600">－</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 font-sans font-bold text-emerald-300">妖精之武器 (每1屬性)</td><td class="p-2 border-r border-zinc-800 text-center">1,500</td><td class="p-2 border-r border-zinc-800 text-center">3,000</td><td class="p-2 border-r border-zinc-800 text-center">6,000</td><td class="p-2 text-center">9,000</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 font-sans font-bold text-red-400">伊格尼斯加工</td><td class="p-2 border-r border-zinc-800 text-center">5,000</td><td class="p-2 border-r border-zinc-800 text-center">10,000</td><td class="p-2 border-r border-zinc-800 text-center">20,000</td><td class="p-2 text-center">40,000</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 font-sans font-bold text-purple-300">深淵強化 / 深淵技能 (每次)</td><td class="p-2 border-r border-zinc-800 text-center">2,000</td><td class="p-2 border-r border-zinc-800 text-center">4,000</td><td class="p-2 border-r border-zinc-800 text-center">8,000</td><td class="p-2 text-center">12,000</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <!-- 2. 防具的改善與強化 -->
    <div class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4 shadow-md">
        <div class="flex items-center gap-2 border-b border-zinc-800 pb-3">
            <span class="text-xs px-2.5 py-1 rounded bg-blue-950 text-blue-300 border border-blue-800 font-bold">Armor Upgrades</span>
            <h3 class="text-lg font-bold text-amber-400">防具的改善與強化 (Armor Enhancement)</h3>
        </div>

        <div class="space-y-4 text-xs text-zinc-300">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <!-- 魔法之鎧+1 -->
                <div class="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 space-y-1.5">
                    <h4 class="font-bold text-blue-300 text-sm flex items-center">
                        <i class="fa-solid fa-shield-cat mr-1.5"></i>魔法之鎧+1
                    </h4>
                    <p class="leading-relaxed">
                        防護點 <strong>+1</strong>。僅限鎧甲類（非金屬鎧/金屬鎧），盾牌無法施加。
                    </p>
                    <p class="text-zinc-400 text-[11px]">
- <strong>限制：</strong> SS Rank 無法施加。加工時間需 1 個月，不可重複施加。
                    </p>
                </div>

                <!-- 防彈加工之鎧 -->
                <div class="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 space-y-1.5">
                    <h4 class="font-bold text-orange-300 text-sm flex items-center">
                        <i class="fa-solid fa-shield-halved mr-1.5"></i>防彈加工之鎧 (防弾加工の鎧)
                    </h4>
                    <p class="leading-relaxed">
                        減免來自〈槍〉(Gun) 或魔力之矢/太矢射擊攻擊之傷害。
                    </p>
                    <p class="text-zinc-400 text-[11px]">
- <strong>限制：</strong> 上限可發揮 <strong>6 次</strong> 減免效果，之後需支付費用給魔動機協會修理（每 1 次修復需 1 天）。加工需 1 週。
                    </p>
                </div>

                <!-- 魔晶石(Mana-tite)追加裝甲 -->
                <div class="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 space-y-1.5">
                    <h4 class="font-bold text-emerald-300 text-sm flex items-center">
                        <i class="fa-solid fa-layer-group mr-1.5"></i>魔晶石追加裝甲 (マナタイトの追加装甲)
                    </h4>
                    <p class="leading-relaxed">
                        必要筋力 <strong>+3</strong>，防護點 <strong>+1</strong>。
                    </p>
                    <p class="text-zinc-400 text-[11px]">
- <strong>對象：</strong> 僅限〈金屬鎧〉或〈盾〉。加工需 1 週，不可重複施加。
                    </p>
                </div>
            </div>

            <!-- 防具強化價格表 -->
            <div class="space-y-2">
                <h4 class="font-bold text-amber-400 text-xs flex items-center">
                    <i class="fa-solid fa-table mr-1.5"></i>防具強化價格對照表 (單位：G)
                </h4>
                <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                    <table class="w-full text-left text-xs text-zinc-300">
                        <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                            <tr>
                                <th class="p-2 border-r border-zinc-800">強化名稱</th>
                                <th class="p-2 border-r border-zinc-800 text-center">B Rank</th>
                                <th class="p-2 border-r border-zinc-800 text-center">A Rank</th>
                                <th class="p-2 border-r border-zinc-800 text-center">S Rank</th>
                                <th class="p-2 text-center">SS Rank</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 font-sans font-bold text-blue-300">魔法之鎧+1 (鎧甲限定)</td><td class="p-2 border-r border-zinc-800 text-center">5,000</td><td class="p-2 border-r border-zinc-800 text-center">10,000</td><td class="p-2 border-r border-zinc-800 text-center">20,000</td><td class="p-2 text-center text-zinc-600">－</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 font-sans font-bold text-orange-300">防彈加工之鎧 (非金屬/金屬鎧)</td><td class="p-2 border-r border-zinc-800 text-center">1,500</td><td class="p-2 border-r border-zinc-800 text-center">3,000</td><td class="p-2 border-r border-zinc-800 text-center">6,000</td><td class="p-2 text-center">9,000</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 font-sans font-bold text-emerald-300">魔晶石追加裝甲 (金屬鎧/盾)</td><td class="p-2 border-r border-zinc-800 text-center">5,000</td><td class="p-2 border-r border-zinc-800 text-center">10,000</td><td class="p-2 border-r border-zinc-800 text-center">20,000</td><td class="p-2 text-center">30,000</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <!-- 3. 深淵強化 (Abyss Enhancement) 完整機制與清單 -->
    <div class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4 shadow-md">
        <div class="flex items-center gap-2 border-b border-zinc-800 pb-3">
            <span class="text-xs px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800 font-bold">Abyss Enhancement</span>
            <h3 class="text-lg font-bold text-amber-400">深淵強化 (Abyss Enhancement) 與 深淵詛咒 (Abyss Curse)</h3>
        </div>

        <div class="space-y-4 text-xs text-zinc-300">
            <!-- 流程與限制 -->
            <div class="bg-zinc-950 p-4 rounded-lg border border-purple-900/30 space-y-2">
                <h4 class="font-bold text-purple-300 text-sm flex items-center">
                    <i class="fa-solid fa-skull-crossbones mr-1.5"></i>深淵強化步驟與規則限制
                </h4>
                <p class="leading-relaxed">
                    於魔術師公會注入〈深淵碎片（アビスシャード）〉增強裝備性能。任何武具（含已魔法強化/妖精/防彈之武具）皆可進行，強化後一律視為<strong>魔法武器／魔法防具</strong>，基本交易價格為「原基本交易價格＋支付之強化費用」。
                </p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-zinc-400 pt-1">
                    <p>• <strong>上限與限制：</strong> 每件裝備最多強化 <strong>2 次</strong>（不可重複選擇相同項目；2 次後不可追加或變更，僅能重擲詛咒）。</p>
                    <p>• <strong>代價與工期：</strong> 第 1 次需 <strong>3 個碎片 + 強化費用</strong>；第 2 次需 <strong>6 個碎片 + 強化費用</strong>。加工皆需 <strong>1 天</strong>。</p>
                    <p>• <strong>詛咒產生：</strong> 每次強化需擲 2 次 1d 決定副作用「深淵詛咒 (アビスカース)」。若與該 PC 已有深淵武具詛咒重複，須重擲至不同為止。</p>
                    <p>• <strong>重擲詛咒：</strong> 可隨時消耗 <strong>3 個碎片</strong>（1種強化）或 <strong>6 個碎片</strong>（2種強化中擇一重骰）重新決定詛咒（花費 1 天；須使用對應之詛咒表）。</p>
                </div>
            </div>

            <!-- 可選擇的強化效果清單 -->
            <div class="space-y-3">
                <h4 class="font-bold text-amber-400 text-xs flex items-center">
                    <i class="fa-solid fa-list-check mr-1.5"></i>深淵強化效果可選清單 (武器 / 鎧甲 / 盾)
                </h4>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <!-- 武器專用 -->
                    <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1 text-[11px]">
                        <span class="text-amber-300 font-bold block mb-1">⚔️ 武器 (Weapon) 專用</span>
                        <p>• <strong>命中力+1：</strong> 命中判定 +1。</p>
                        <p>• <strong>追加傷害+1：</strong> 武器追加傷害 +1。</p>
                        <p>• <strong>必要筋力-2：</strong> 必力 -2（最低不小於 1）。</p>
                        <p>• <strong>暴擊值-1：</strong> C 值 -1（最低不可低於 7）。</p>
                        <p>• <strong>特定分類傷害+2：</strong> 對特定分類角色物理/魔法傷害 +2（從分類表自選「任意」以外1項）。</p>
                        <p>• <strong>特定屬性傷害+1：</strong> 以特定屬性造成物理/魔法傷害時 +1（從屬性表自選1項；不賦予武器屬性）。</p>
                        <p>• <strong>魔法行使達成值+1：</strong> 作為發動體時，真語/操靈/深智魔法行使達成值 +1。</p>
                        <p>• <strong>魔法傷害+1：</strong> 作為發動體施放真語/操靈/深智之「時間：一瞬」物理/魔法傷害魔法時 +1。</p>
                        <p>• <strong>魔法回復量+1：</strong> 持有或裝備該武器施放「時間：一瞬」HP 回復魔法時回復量 +1（不限系統）。</p>
                    </div>

                    <!-- 鎧甲專用 -->
                    <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1 text-[11px]">
                        <span class="text-blue-300 font-bold block mb-1">🛡️ 鎧甲 (Armor) 專用（金屬/非金屬皆可）</span>
                        <p>• <strong>防護點+1：</strong> 鎧甲防護點 +1。</p>
                        <p>• <strong>必要筋力-2：</strong> 必力 -2（最低不小於 1）。</p>
                        <p>• <strong>魔法傷害1點減少：</strong> 裝備時承受魔法傷害 -1。</p>
                        <p>• <strong>特定分類防護點+2：</strong> 受到特定分類角色物理傷害時防護點視為 +2（自選「任意」以外1項）。</p>
                        <p>• <strong>特定屬性傷害2點減少：</strong> 受到特定屬性物理/魔法傷害時 -2（自選1項；不賦予鎧甲屬性）。</p>
                        <p>• <strong>判定套件強化：</strong> 裝備時任意 1 種「行為判定套件」達成值 +1。</p>
                    </div>

                    <!-- 盾專用 -->
                    <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1 text-[11px]">
                        <span class="text-emerald-300 font-bold block mb-1">🛡️ 盾 (Shield) 專用（武器盾皆有效）</span>
                        <p>• <strong>防護點+1：</strong> 盾防護點 +1（原防護點 0 亦有效）。</p>
                        <p>• <strong>迴避力+1：</strong> 裝備盾時迴避力判定 +1。</p>
                        <p>• <strong>必要筋力-2：</strong> 必力 -2（最低不小於 1）。</p>
                        <p>• <strong>魔法傷害1點減少：</strong> 裝備時承受魔法傷害 -1。</p>
                        <p>• <strong>特定分類防護點+2：</strong> 受到特定分類角色物理傷害時防護點視為 +2（自選「任意」以外1項）。</p>
                        <p>• <strong>特定屬性傷害2點減少：</strong> 受到特定屬性物理/魔法傷害時 -2（自選1項）。</p>
                    </div>
                </div>
            </div>

            <!-- 分類對照表與屬性對照表 -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <div class="space-y-1">
                    <span class="text-amber-400 font-bold block text-xs"><i class="fa-solid fa-layer-group mr-1"></i>分類決定表 (1d 擲 2 次)</span>
                    <div class="overflow-x-auto rounded border border-zinc-800 bg-zinc-950 text-[11px]">
                        <table class="w-full text-left text-zinc-300">
                            <tbody class="divide-y divide-zinc-800/60 font-mono">
                                <tr><td class="p-1.5 font-bold text-amber-300 text-center w-12">1-1</td><td class="p-1.5">蠻族</td><td class="p-1.5 font-bold text-amber-300 text-center w-12">2-1</td><td class="p-1.5">魔動機</td></tr>
                                <tr><td class="p-1.5 font-bold text-amber-300 text-center">1-2</td><td class="p-1.5">動物</td><td class="p-1.5 font-bold text-amber-300 text-center">2-2</td><td class="p-1.5">幻獸</td></tr>
                                <tr><td class="p-1.5 font-bold text-amber-300 text-center">1-3</td><td class="p-1.5">植物</td><td class="p-1.5 font-bold text-amber-300 text-center">2-3</td><td class="p-1.5">妖精</td></tr>
                                <tr><td class="p-1.5 font-bold text-amber-300 text-center">1-4</td><td class="p-1.5">不死族 (Undead)</td><td class="p-1.5 font-bold text-amber-300 text-center">2-4</td><td class="p-1.5">魔神</td></tr>
                                <tr><td class="p-1.5 font-bold text-amber-300 text-center">1-5</td><td class="p-1.5">魔法生物</td><td class="p-1.5 font-bold text-amber-300 text-center">2-5</td><td class="p-1.5">人族</td></tr>
                                <tr><td class="p-1.5 font-bold text-amber-300 text-center">1-6</td><td class="p-1.5 text-zinc-400">蠻族/動物/植物/不死族/魔法生物 (任選1)</td><td class="p-1.5 font-bold text-amber-300 text-center">2-6</td><td class="p-1.5 text-zinc-400">魔動機/幻獸/妖精/魔神/人族 (任選1)</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="space-y-1">
                    <span class="text-amber-400 font-bold block text-xs"><i class="fa-solid fa-wand-sparkles mr-1"></i>屬性決定表 (1d 擲 2 次)</span>
                    <div class="overflow-x-auto rounded border border-zinc-800 bg-zinc-950 text-[11px]">
                        <table class="w-full text-left text-zinc-300">
                            <tbody class="divide-y divide-zinc-800/60 font-mono">
                                <tr><td class="p-1.5 font-bold text-amber-300 text-center w-12">1-1</td><td class="p-1.5">土</td><td class="p-1.5 font-bold text-amber-300 text-center w-12">2-1</td><td class="p-1.5">斷空</td></tr>
                                <tr><td class="p-1.5 font-bold text-amber-300 text-center">1-2</td><td class="p-1.5">水・冰</td><td class="p-1.5 font-bold text-amber-300 text-center">2-2</td><td class="p-1.5">衝擊</td></tr>
                                <tr><td class="p-1.5 font-bold text-amber-300 text-center">1-3</td><td class="p-1.5">炎</td><td class="p-1.5 font-bold text-amber-300 text-center">2-3</td><td class="p-1.5">毒</td></tr>
                                <tr><td class="p-1.5 font-bold text-amber-300 text-center">1-4</td><td class="p-1.5">風</td><td class="p-1.5 font-bold text-amber-300 text-center">2-4</td><td class="p-1.5">疾病 (病氣)</td></tr>
                                <tr><td class="p-1.5 font-bold text-amber-300 text-center">1-5</td><td class="p-1.5">雷</td><td class="p-1.5 font-bold text-amber-300 text-center">2-5</td><td class="p-1.5">詛咒</td></tr>
                                <tr><td class="p-1.5 font-bold text-amber-300 text-center">1-6</td><td class="p-1.5">純能量</td><td class="p-1.5 font-bold text-amber-300 text-center">2-6</td><td class="p-1.5">精神效果</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- 完整深淵詛咒表 (アビスカース表) -->
            <div class="space-y-2 pt-2">
                <h4 class="font-bold text-red-400 text-xs flex items-center justify-between">
                    <span><i class="fa-solid fa-skull mr-1.5"></i>深淵詛咒表 (アビスカース表 - 1d 擲 2 次)</span>
                </h4>
                <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                    <table class="w-full text-left text-xs text-zinc-300">
                        <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                            <tr>
                                <th class="p-2 border-r border-zinc-800 text-center w-14">出目</th>
                                <th class="p-2 border-r border-zinc-800 w-32">詛咒名稱</th>
                                <th class="p-2 border-r border-zinc-800 text-center w-20">發動時機</th>
                                <th class="p-2">詛咒效果</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">1-1</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「自傷的」<br><span class="text-[10px] text-zinc-500">自傷の</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">裝備中發生暴擊(Critical)時，裝備者減少 5 點 HP。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">1-2</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「嘆息的」<br><span class="text-[10px] text-zinc-500">嘆きの</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">附近有敵人或長期處於緊張狀態時流淚不止。戰鬥中無法選擇［射程:術者(自身)］［射程:接觸］以外的對象。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">1-3</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「溫柔的」<br><span class="text-[10px] text-zinc-500">優しき</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">對敵人產生同情。對象為敵對角色且其 HP 已減少 1 點以上時，命中力與魔法行使判定承受 -2 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">1-4</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「差別的」<br><span class="text-[10px] text-zinc-500">差別の</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">對特定分類造成之物理/魔法傷害減少 2 點（由「分類決定表」隨機決定）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">1-5</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「脆弱的」<br><span class="text-[10px] text-zinc-500">脆弱な</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">每當受到魔法傷害時，該傷害值 +1 點。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">1-6</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「魯莽的」<br><span class="text-[10px] text-zinc-500">無謀な</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">防護點減少 2 點（最低 0）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">2-1</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「沉重的」<br><span class="text-[10px] text-zinc-500">重い</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">強化武具的必要筋力 +2 點（威力與防護點不變）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">2-2</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「艱難的」<br><span class="text-[10px] text-zinc-500">難しい</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">使用任何威力表時，無論威力值為何，點數③④欄的數值皆變為「0」（非自動失敗）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">2-3</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「軟弱的」<br><span class="text-[10px] text-zinc-500">軟弱な</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">精神抵抗力判定承受 -1 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">2-4</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「病弱的」<br><span class="text-[10px] text-zinc-500">病弱な</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">生命抵抗力判定承受 -1 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">2-5</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「過敏的」<br><span class="text-[10px] text-zinc-500">過敏な</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">受到特定屬性之物理/魔法傷害上升 2 點（由「屬性決定表」隨機決定）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">2-6</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「開朗的」<br><span class="text-[10px] text-zinc-500">陽気な</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">精神抵抗力失敗時便會大笑不止。直到下回合結束前所有行動判定承受 -1 懲罰（可累積）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">3-1</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「結巴的」<br><span class="text-[10px] text-zinc-500">たどたどしい</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">說話容易詞窮或口誤。魔法行使判定承受 -1 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">3-2</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「代辯的」<br><span class="text-[10px] text-zinc-500">代弁する</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">對話會直接由武具以難聽的魔法文明語說出。裝備中無法以魔法文明語以外語言交談，亦無法行使妖精魔法與魔動機術。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">3-3</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「不受施捨的」<br><span class="text-[10px] text-zinc-500">施しは受けない</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">戰鬥中若接受［抵抗:任意］之效果，直到下回合開始前生命/精神抵抗力承受 -2 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">3-4</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「瀕死的」<br><span class="text-[10px] text-zinc-500">死に近い</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans text-red-300">生死判定常時承受等同於「冒險者等級」數值之懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">3-5</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「愛漂亮的」<br><span class="text-[10px] text-zinc-500">おしゃれな</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">總是想把該武具裝飾得華美。每當獲得收入時，必須將其中 1 成以上花費在裝飾此武具上（性能無變化）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">3-6</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「吸魔的」<br><span class="text-[10px] text-zinc-500">マナを吸う</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">使用魔法或練技等依自身意志消耗 MP 之效果時，所有 MP 消耗上升 1 點。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">4-1</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「遲鈍的」<br><span class="text-[10px] text-zinc-500">鈍重な</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">移動力減半（無條件進位）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">4-2</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「不定的」<br><span class="text-[10px] text-zinc-500">定まらない</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">戰鬥回合開始時擲 1d，若出目為「1」，該回合視為未習得《精準射擊(ターゲッティング)》及以其為前提之戰鬥特技。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">4-3</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「錯亂的」<br><span class="text-[10px] text-zinc-500">錯乱の</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">戰鬥回合開始時擲 1d，若為「1」，近戰攻擊或［射程:接觸］效果無法選目標，須從同位置除自身外全角色（含敵我）隨機選擇。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">4-4</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「絆腳的」<br><span class="text-[10px] text-zinc-500">足絡みの</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">戰鬥回合開始時擲 1d，若為「1」當場立刻跌倒，且該回合中無法起身。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">4-5</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「滑落的」<br><span class="text-[10px] text-zinc-500">滑り落ちる</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">戰鬥回合開始時擲 1d，若為「1」手持裝備或握持的所有物品全掉落在原地（可使用主動作撿起）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">4-6</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「散發惡臭的」<br><span class="text-[10px] text-zinc-500">悪臭放つ</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">散發強烈惡臭使他人不快。隱密判定承受 -2 懲罰；冒險者階級視為低 1 階。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">5-1</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「醜惡的」<br><span class="text-[10px] text-zinc-500">醜悪な</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">外觀惡劣無魅力。出售時僅能以基本交易價格的 1/4 賣出；冒險者階級視為低 1 階。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">5-2</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「嗡鳴的」<br><span class="text-[10px] text-zinc-500">唸る</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">常時發出彷彿羽蟲飛舞聲響。隱密判定與危險感知判定承受 -4 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">5-3</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「泡爛的」<br><span class="text-[10px] text-zinc-500">ふやけた</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">質感如吸飽水般軟爛。追加傷害-1(武器) / 防護點-1(鎧/盾)；對疾病效果之生命/精神抵抗 -4。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">5-4</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「舊傷的」<br><span class="text-[10px] text-zinc-500">古傷の</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">受到 HP 回復效果（含休息回復）時，該回復量減少 1 點。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">5-5</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「刺眼的」<br><span class="text-[10px] text-zinc-500">まばゆい</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">強烈反射光線並發出耀眼光芒。自身常時因視線不良承受 -1 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">5-6</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「無榮光的」<br><span class="text-[10px] text-zinc-500">栄光なき</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">行為判定發生自動成功(雙六)時，不視為自動成功，須重擲 2d 並依循之後出目（每天僅發動 1 次）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">6-1</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「老實的」<br><span class="text-[10px] text-zinc-500">正直者の</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">謊言或權宜之計立刻被拆穿。成為真偽判定對象時承受 -4 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">6-2</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「暈車的」<br><span class="text-[10px] text-zinc-500">乗り物酔いの</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">易因搖晃虛弱。以自身雙腳以外手段移動 10 分鐘以上後 1 小時內，行為判定承受 -1 懲罰。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">6-3</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「厭惡綠意的」<br><span class="text-[10px] text-zinc-500">碧を厭う</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">大自然中無法靜下心。於自然環境中行為判定承受 -1 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">6-4</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「無法忍耐的」<br><span class="text-[10px] text-zinc-500">我慢できない</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">劇本中每迎來 1 天開始，須花費「冒險者等級×10 G」買興趣/嗜好品，否則到隔天早上為止最大 HP/MP 減少「冒險者等級」點。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">6-5</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「纏身的」<br><span class="text-[10px] text-zinc-500">つきまとう</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">總在身邊。武器若使用非此武器命中判定-4/作為其他發動體行使魔法-4；防具若未裝備此防具迴避判定-4。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-amber-300">6-6</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「慢吞吞的」<br><span class="text-[10px] text-zinc-500">のろまな</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans text-red-300">戰鬥開始處理時完全無法進行「戰鬥準備 (Battle Setup)」。</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <!-- 4. 深淵技能 (Abyss Skill) 與 深淵侵蝕 (Abyss Erosion) -->
    <div class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4 shadow-md">
        <div class="flex items-center gap-2 border-b border-zinc-800 pb-3">
            <span class="text-xs px-2.5 py-1 rounded bg-rose-950 text-rose-300 border border-rose-800 font-bold">Abyss Skill & Erosion</span>
            <h3 class="text-lg font-bold text-amber-400">深淵技能 (Abyss Skill)、追加深淵詛咒與深淵侵蝕</h3>
        </div>

        <div class="space-y-4 text-xs text-zinc-300">
            <!-- 取得規則與侵蝕機制 -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div class="bg-zinc-950 p-3.5 rounded-lg border border-rose-900/40 space-y-1.5">
                    <h4 class="font-bold text-rose-300 text-sm flex items-center">
                        <i class="fa-solid fa-fire mr-1.5"></i>深淵技能取得與使用規則
                    </h4>
                    <p class="leading-relaxed text-zinc-300">
                        在進行深淵強化選擇強化內容時，可改為選擇對應該武具的<strong>「深淵技能」</strong>（加工費與〈深淵碎片〉消耗數量相同）。
                    </p>
                    <p class="text-zinc-400 text-[11px] leading-relaxed">
                        • <strong>代價：</strong> 必須從<strong>「追加深淵詛咒表」</strong>決定詛咒（重骰亦同表）。<br>
                        • <strong>使用：</strong> 依指定時機宣言使用，<strong>不消耗 MP</strong>，但有使用次數/頻率限制，且使用時可能承受<strong>「深淵侵蝕」</strong>。
                    </p>
                </div>

                <div class="bg-zinc-950 p-3.5 rounded-lg border border-rose-900/40 space-y-1.5">
                    <h4 class="font-bold text-rose-400 text-sm flex items-center">
                        <i class="fa-solid fa-biohazard mr-1.5"></i>深淵侵蝕與污染度（5點喪失PC）
                    </h4>
                    <p class="text-zinc-400 text-[11px] leading-relaxed">
                        • <strong>侵蝕判定：</strong> 收到「承受深淵侵蝕」指示時擲 <strong>2d</strong>（不可用任何效果改骰）並承受「深淵侵蝕表」效果；除非註明，否則<strong>可重複疊加且永續</strong>。<br>
                        • <strong>解除方式：</strong> 消耗 <strong>5 個〈深淵碎片〉</strong>或破壞 <strong>〈奈落之核〉</strong>（附近有人破壞即可，可同時解除多人），解除任意 1 項侵蝕或減少 1 點污染度。<br>
                        • <strong>深淵污染度：</strong> 累積達 <strong>5 點</strong> 時精神完全魔神化，PC 交由 GM 作為 NPC 接管（PC 喪失；原種族外追加「魔神」分類）。<br>
                        • <strong>詛咒綁定：</strong> 一旦因深淵技能承受過深淵侵蝕，在解除所有侵蝕前<strong>無法放開或出售該裝備</strong>（脫手也會迅速回到身邊）。
                    </p>
                </div>
            </div>

            <!-- 深淵技能詳解清單 -->
            <div class="space-y-3">
                <h4 class="font-bold text-amber-400 text-xs flex items-center">
                    <i class="fa-solid fa-book-skull mr-1.5"></i>深淵技能詳解 (武器 / 鎧甲 / 盾)
                </h4>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <!-- 武器深淵技能 -->
                    <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2 text-[11px]">
                        <span class="text-amber-300 font-bold block border-b border-zinc-800 pb-1">⚔️ 武器深淵技能</span>
                        <div>
                            <p class="font-bold text-rose-300">《紅蓮之息》<span class="text-zinc-500 font-normal">（主動作｜1日1次）</span></p>
                            <p class="text-zinc-400">自身中心「1區域(半徑4m)/10」熱浪，以「冒險者Lv+生命加值」對抗「生命抵抗」，造成「威力20+冒險者Lv+生命加值」炎屬性魔法傷害（抵抗：半減，C值⑩）。<span class="text-rose-400">※傷害決定暴擊時，依暴擊對象數承受深淵侵蝕。</span></p>
                        </div>
                        <div>
                            <p class="font-bold text-rose-300">《闇之剛矢》<span class="text-zinc-500 font-normal">（主動作｜1日1次）</span></p>
                            <p class="text-zinc-400">「射程：2(30m)／貫通」，以「冒險者Lv+靈巧加值」對抗「迴避力」，造成「威力20+冒險者Lv+筋力加值」物理傷害（C值⑩）。<span class="text-rose-400">※傷害決定暴擊時，依暴擊對象數承受深淵侵蝕。</span></p>
                        </div>
                        <div>
                            <p class="font-bold text-rose-300">《殘像的一閃》<span class="text-zinc-500 font-normal">（命中後傷害前｜1日1次）</span></p>
                            <p class="text-zinc-400">武器命中後再擲一次威力表加入追加傷害（兩次皆可暴擊；固定增傷僅算1次，改骰效果僅限第1次）。<span class="text-rose-400">※威力表出目 10 以上時承受深淵侵蝕（兩次皆暴擊則 2 次）。</span></p>
                        </div>
                        <div>
                            <p class="font-bold text-rose-300">《自在的觸手》<span class="text-zinc-500 font-normal">（補助動作｜1日1次）</span></p>
                            <p class="text-zinc-400">3 分鐘（18 輪）內武器威力視為 <strong>+10</strong>（期間無法主動解除，強制解除視為達成值 30 詛咒效果）。<span class="text-rose-400">※期間命中判定擲出 10 以上時，無論成敗處理後承受 1 次深淵侵蝕。</span></p>
                        </div>
                        <div>
                            <p class="font-bold text-rose-300">《伸長的尾巴》<span class="text-zinc-500 font-normal">（補助動作｜1日1次｜僅限1H武器）</span></p>
                            <p class="text-zinc-400">10 秒（1 輪）內該武器視為射程可達「10m（1區域）」的近戰攻擊。<span class="text-rose-400">※效果時間結束後必定承受 1 次深淵侵蝕。</span></p>
                        </div>
                        <div>
                            <p class="font-bold text-rose-300">《自刃滲出的毒》<span class="text-zinc-500 font-normal">（通常傷害結束後｜1日1次）</span></p>
                            <p class="text-zinc-400">以「冒險者Lv+生命加值」對抗受傷者「生命抵抗」，不利者立即受「威力50（僅此項）」毒屬性魔法傷害（C值⑩）。<span class="text-rose-400">※傷害決定暴擊時，依暴擊對象數承受深淵侵蝕。</span></p>
                        </div>
                    </div>

                    <!-- 鎧甲深淵技能 -->
                    <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2 text-[11px]">
                        <span class="text-blue-300 font-bold block border-b border-zinc-800 pb-1">🛡️ 鎧甲深淵技能</span>
                        <div>
                            <p class="font-bold text-rose-300">《魔神的甲殼》<span class="text-zinc-500 font-normal">（受物理傷害確認合計後｜1小時1次）</span></p>
                            <p class="text-zinc-400">直到該次傷害決定處理結束為止，防護點上升 <strong>「2d」點</strong>。<span class="text-rose-400">※防護點上升 10 點以上時，處理結束後承受 1 次深淵侵蝕。</span></p>
                        </div>
                        <div>
                            <p class="font-bold text-rose-300">《透明之鎧》<span class="text-zinc-500 font-normal">（補助動作｜1日1次）</span></p>
                            <p class="text-zinc-400">3 分鐘（18 輪）內身體半透明，不再視為「遮蔽物」，且不同區域（基本戰鬥）或 10m 以上座標（上級/熟練戰鬥）角色無法目視辨識使用者。<span class="text-rose-400">※每回合開始可選繼續或解除；選擇繼續則擲 1d，出目「1」立即承受 1 次深淵侵蝕。</span></p>
                        </div>
                        <div>
                            <p class="font-bold text-rose-300">《高機動形態》<span class="text-zinc-500 font-normal">（補助動作｜1輪1次，不可連用）</span></p>
                            <p class="text-zinc-400">擲「1d」，10 秒（1 輪）內防護點減少「1d」點（最低 0），且近戰攻擊追加傷害上升等量數值。<span class="text-rose-400">※擲出「6」時，無論實際增減數值為何，立即承受 1 次深淵侵蝕。</span></p>
                        </div>
                    </div>

                    <!-- 盾深淵技能 -->
                    <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2 text-[11px]">
                        <span class="text-emerald-300 font-bold block border-b border-zinc-800 pb-1">🛡️ 盾深淵技能</span>
                        <div>
                            <p class="font-bold text-rose-300">《威嚇的魔神之眼》<span class="text-zinc-500 font-normal">（補助動作｜1輪1次）</span></p>
                            <p class="text-zinc-400">對「射程：1(10m)」內 1 名目標以「冒險者Lv+智力加值」對抗「精神抵抗」，不利者 1 輪內命中力・迴避力 <strong>-1</strong>（不疊加）。<span class="text-rose-400">※使用者判定 2d 為「10 以上」時，處理後立即承受 1 次深淵侵蝕。</span></p>
                        </div>
                        <div>
                            <p class="font-bold text-rose-300">《魔神的飛沫》<span class="text-zinc-500 font-normal">（主動作｜1日1次）</span></p>
                            <p class="text-zinc-400">自身中心「1區域(半徑5m)/15」噴灑毒液，以「冒險者Lv+精神加值」對抗「生命抵抗」，造成「威力20+冒險者Lv+生命加值」毒屬性魔法傷害（抵抗：半減，C值⑩）。<span class="text-rose-400">※傷害決定暴擊時，依暴擊對象數承受深淵侵蝕。</span></p>
                        </div>
                        <div>
                            <p class="font-bold text-rose-300">《楚楚可憐之姿的幻影》<span class="text-zinc-500 font-normal">（近戰迴避失敗扣HP時｜1小時1次）</span></p>
                            <p class="text-zinc-400">以「冒險者Lv+精神加值」對抗攻擊者「精神抵抗」，不利者將<strong>完全無法進行下一輪的行動回合</strong>（視為詛咒屬性效果）。<span class="text-rose-400">※使用者判定 2d 出目「10 以上」時，處理後承受 1 次深淵侵蝕。</span></p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 深淵侵蝕表 (2d) -->
            <div class="space-y-2 pt-2">
                <h4 class="font-bold text-rose-400 text-xs flex items-center">
                    <i class="fa-solid fa-radiation mr-1.5"></i>深淵侵蝕表 (2d — 出目無法以任何效果變更)
                </h4>
                <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                    <table class="w-full text-left text-xs text-zinc-300">
                        <thead class="bg-zinc-900 text-rose-400 font-bold border-b border-zinc-800">
                            <tr>
                                <th class="p-2 border-r border-zinc-800 text-center w-14">2d出目</th>
                                <th class="p-2">侵蝕影響（除註明外皆可重複疊加且永續）</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                            <tr class="hover:bg-zinc-900/40"><td class="p-1.5 border-r border-zinc-800 text-center font-bold text-rose-400">2</td><td class="p-1.5 font-sans text-red-300">累積 1 點「深淵污染度」（達 5 點即魔神化喪失 PC）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-1.5 border-r border-zinc-800 text-center font-bold text-rose-400">3</td><td class="p-1.5 font-sans">HP 最大值減少「3」點（最低 1）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-1.5 border-r border-zinc-800 text-center font-bold text-rose-400">4</td><td class="p-1.5 font-sans">1 天（24 小時）內，受到回復 HP 的效果時回復量減半（無條件進位）。若承受新的「深淵侵蝕」則此效果解除。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-1.5 border-r border-zinc-800 text-center font-bold text-rose-400">5</td><td class="p-1.5 font-sans">行為判定擲 2d 時，出目「3」「4」也視為「自動失敗」（無自動失敗經驗點，此效果不重複）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-1.5 border-r border-zinc-800 text-center font-bold text-rose-400">6</td><td class="p-1.5 font-sans">所持有的深淵武具上施加的深淵加工中，隨機失去 1 項效果（深淵詛咒仍會保留）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-1.5 border-r border-zinc-800 text-center font-bold text-rose-400">7</td><td class="p-1.5 font-sans">立即對 HP 造成「最大值 20%（無條件進位）」點的確定傷害。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-1.5 border-r border-zinc-800 text-center font-bold text-rose-400">8</td><td class="p-1.5 font-sans">MP 最大值減少「3」點（最低 0）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-1.5 border-r border-zinc-800 text-center font-bold text-rose-400">9</td><td class="p-1.5 font-sans">行為判定擲 2d 時，即使擲出「12」也不視為自動成功（亦無達成值 +5 加值；此效果不重複）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-1.5 border-r border-zinc-800 text-center font-bold text-rose-400">10</td><td class="p-1.5 font-sans text-red-300">在魔域內的行為判定獲得 +1 加值修正，且累積 1 點「深淵污染度」。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-1.5 border-r border-zinc-800 text-center font-bold text-rose-400">11</td><td class="p-1.5 font-sans">3 天內無法進食。若承受新的「深淵侵蝕」則此效果解除。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-1.5 border-r border-zinc-800 text-center font-bold text-rose-400">12</td><td class="p-1.5 font-sans">隨機 1 項能力值 +2，其餘所有能力值隨機 -2（最低 1）。不重複，每次擲出 12 時重新決定能力值加減。</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- 追加深淵詛咒表 (追加アビスカース表) -->
            <div class="space-y-2 pt-2">
                <h4 class="font-bold text-rose-400 text-xs flex items-center justify-between">
                    <span><i class="fa-solid fa-skull-crossbones mr-1.5"></i>追加深淵詛咒表 (深淵技能專用 / 經GM許可可與一般表合併為72項 - 1d 擲 2 次)</span>
                </h4>
                <p class="text-[11px] text-zinc-400">※ 若未導入擴充書《MA（魔導書大典）》，骰出「2-4」「3-5」「3-6」時須重新擲骰至新結果為止。</p>
                <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                    <table class="w-full text-left text-xs text-zinc-300">
                        <thead class="bg-zinc-900 text-rose-400 font-bold border-b border-zinc-800">
                            <tr>
                                <th class="p-2 border-r border-zinc-800 text-center w-14">出目</th>
                                <th class="p-2 border-r border-zinc-800 w-32">詛咒名稱</th>
                                <th class="p-2 border-r border-zinc-800 text-center w-20">發動時機</th>
                                <th class="p-2">詛咒效果</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">1-1</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「衰退的」<br><span class="text-[10px] text-zinc-500">衰退の</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">戰鬥準備時擲 3 次「1d」，對應能力值各減 1 點（同出目可疊減）。若生命/精神減少，HP/MP 最大值隨之減少；任一能力值降至 0 以下則不經生死判定直接死亡。戰鬥結束時恢復。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">1-2</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「怠惰的」<br><span class="text-[10px] text-zinc-500">怠惰の</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">戰鬥準備時擲 1 次「1d」，對應能力值減少 3 點。若生命/精神減少，HP/MP 最大值隨之減少；任一能力值降至 0 以下則不經生死判定直接死亡。戰鬥結束時恢復。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">1-3</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「慌張的」<br><span class="text-[10px] text-zinc-500">慌てる</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">戰鬥準備與第 1 輪先攻時的行為判定承受 -2 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">1-4</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「卡喉的」<br><span class="text-[10px] text-zinc-500">喉が詰まる</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">戰鬥準備與第 1 輪先攻時無法進行對話與發聲。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">1-5</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「浪費的」<br><span class="text-[10px] text-zinc-500">無駄遣いの</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">使用〈魔晶石〉時，除原本消耗外須額外多消耗 1 點〈魔晶石〉的 MP（與自身 MP 併用時亦同）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">1-6</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「空腹的」<br><span class="text-[10px] text-zinc-500">空腹の</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">容易肚子餓。需平常 3 倍飲食（保存食每天需 3 日份，伙食費 3 倍），無法消費則承受空腹懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">2-1</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「疲勞不消的」<br><span class="text-[10px] text-zinc-500">疲れが取れない</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">回復 HP、MP 所需的睡眠時間變為兩倍（需 6 小時、12 小時）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">2-2</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「藥物難效的」<br><span class="text-[10px] text-zinc-500">薬物が効きにくい</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">藥草・藥水類每次使用必須消耗原本 2 倍的數量才能發揮效果（所需時間不變）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">2-3</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「搜刮屍體的」<br><span class="text-[10px] text-zinc-500">死体漁りの</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">戰鬥結束時只要有機會取得戰利品就必定會去搜刮，且決定戰利品的 2d 出目常時 -1。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">2-4</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「不聽從的」<br><span class="text-[10px] text-zinc-500">従わない</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">無法接受同伴角色使用的鼓咆效果（必定拒絕）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">2-5</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「歇息一下的」<br><span class="text-[10px] text-zinc-500">一服を取る</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">戰鬥結束時會要求原地休息直到經過 1 小時為止；若未休息，1 小時內行為判定承受 -1 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">2-6</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「掉以輕心的」<br><span class="text-[10px] text-zinc-500">余裕を見せる</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">當 HP 現在值超過最大值的 80% 時，行為判定承受 -1 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">3-1</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「喘大氣的」<br><span class="text-[10px] text-zinc-500">息が荒い</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">使用練技時，效果時間變為原本的 2/3（以 10 秒為單位，無條件進位）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">3-2</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「音癡的」<br><span class="text-[10px] text-zinc-500">音痴の</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">以吟遊詩人(バード)技能為基準的所有行為判定承受 -2 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">3-3</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「不被信賴的」<br><span class="text-[10px] text-zinc-500">信頼しきれない</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">回合開始時擲「1d」，出目為「1」則 10 秒（1 輪）內自身騎獸的行為判定承受 -2 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">3-4</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「從手中滑落的」<br><span class="text-[10px] text-zinc-500">手から零れる</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">使用賦術時擲「1d」，出目為「1」則須額外消耗等量卡片；若無法支付則賦術不發揮效果（原卡片仍失去）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">3-5</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「喉嚨哽住的」<br><span class="text-[10px] text-zinc-500">喉が詰まる</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">回合開始時擲「1d－2」，獲得等同於出目數值的「障氣」（最低 0）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">3-6</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「天地狂暴的」<br><span class="text-[10px] text-zinc-500">天地荒ぶる</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">決定相域對象後擲「1d」，出目為「1」則無法取消所有相域的效果。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">4-1</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「喝采失敗的」<br><span class="text-[10px] text-zinc-500">失敗を嘲る</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">周圍 30m 內同伴行為判定自動失敗時，10 分鐘內大笑不止，需發聲動作 -1 懲罰，隱密判定 -4 懲罰。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">4-2</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「學不乖的」<br><span class="text-[10px] text-zinc-500">学ばない</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">自動失敗時可獲得的經驗點不是 50 點，而是變為 10 點。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">4-3</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「完美主義的」<br><span class="text-[10px] text-zinc-500">完璧主義な</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">進行「觀察判定套組」的判定時，需要耗費平常 2 倍的時間。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">4-4</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「厭惡華美的」<br><span class="text-[10px] text-zinc-500">華美を嫌う</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">無法在「裝飾品：其他」欄位裝備裝飾品。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">4-5</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「昏睡的」<br><span class="text-[10px] text-zinc-500">昏睡の</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">此角色的睡眠視為達成值 20 的「精神效果」，除非經過 6 小時否則無法解除（非弱點）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">4-6</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「承受烙印的」<br><span class="text-[10px] text-zinc-500">烙印を受ける</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">受到「毒」「疾病」「詛咒」「精神效果」屬性效果時，該效果的達成值 +4（變得更難解除）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">5-1</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「散漫的」<br><span class="text-[10px] text-zinc-500">散漫な</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-emerald-400">攜行時</td><td class="p-2 font-sans">「異常感知判定」「危險感知判定」「陷阱迴避判定」承受 -4 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">5-2</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「削命的」<br><span class="text-[10px] text-zinc-500">命を削る</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">回合結束時，HP 受到等同於「輪數」點數的確定傷害。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">5-3</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「削魔的」<br><span class="text-[10px] text-zinc-500">マナを削る</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">回合結束時，MP 受到等同於「輪數」點數的確定傷害。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">5-4</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「誇示的」<br><span class="text-[10px] text-zinc-500">誇示する</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">在自身回合中若使任一角色 HP 減少 1 點以上，10 秒（1 輪）內迴避力與生命・精神抵抗力判定承受 -1 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">5-5</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「站不穩的」<br><span class="text-[10px] text-zinc-500">踏ん張りがきかない</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">單次傷害處理中若 HP 減少 10 點以上，當場跌倒。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">5-6</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「挺身承受的」<br><span class="text-[10px] text-zinc-500">身を晒す</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">若位於「形狀：貫通」「形狀：突破」的效果範圍內，不擲 1d 必定承受效果。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">6-1</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「欺凌弱小的」<br><span class="text-[10px] text-zinc-500">いたぶる</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">以多部位敵方角色為對象時，只要核心部位以外仍有 HP 1 點以上的部位，就必須排除核心部位，優先以非核心部位為對象。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">6-2</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「留戀的」<br><span class="text-[10px] text-zinc-500">残心の</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">使任一角色的 HP 降至 0 以下時，10 秒（1 輪）內迴避力與生命・精神抵抗力判定承受 -2 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">6-3</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「容易漏魔的」<br><span class="text-[10px] text-zinc-500">マナが漏れやすい</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">成為任一魔法對象時，除原本效果外 MP 額外減少 1 點（成功抵抗「抵抗：消滅」或「抵抗：任意」效果則不受影響）。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">6-4</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「想退縮的」<br><span class="text-[10px] text-zinc-500">退けたがる</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">戰鬥中若自身在回合內未能使距離自己最近的敵方角色 HP 減少「1」點以上，回合結束時受到「2d」點確定傷害。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">6-5</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「手下留情的」<br><span class="text-[10px] text-zinc-500">手加減する</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">戰鬥中對 HP 為最大值一半以下的敵方角色進行的行為判定承受 -2 懲罰修正。</td></tr>
                            <tr class="hover:bg-zinc-900/40"><td class="p-2 border-r border-zinc-800 text-center font-bold text-rose-300">6-6</td><td class="p-2 border-r border-zinc-800 font-sans font-bold">「狀況不佳的」<br><span class="text-[10px] text-zinc-500">調子が悪い</span></td><td class="p-2 border-r border-zinc-800 text-center font-sans text-amber-300">裝備時</td><td class="p-2 font-sans">行為判定、使用威力表等擲「2d」時出目若為「7」，全部視為「6」處理（適用改骰效果後最終出目為「7」時再次適用）。</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</div>
`;