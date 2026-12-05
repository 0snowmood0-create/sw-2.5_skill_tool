window.jumpToRaceAnchor = function(anchorId) {
    const target = document.getElementById(anchorId);
    if (!target) return;

    target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
};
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
    <!-- 種族快捷跳轉按鈕列（僅顯示種族名稱） -->
    <div class="flex flex-wrap gap-1.5 bg-zinc-900/90 border border-zinc-800 rounded-xl p-3 shadow-md">
        <button type="button" onclick="jumpToRaceAnchor('race-human')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">人類</button>
        <button type="button" onclick="jumpToRaceAnchor('race-elf')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">精靈</button>
        <button type="button" onclick="jumpToRaceAnchor('race-dwarf')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">矮人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-tabbit')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">塔彼特</button>
        <button type="button" onclick="jumpToRaceAnchor('race-runefolk')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">符民</button>
        <button type="button" onclick="jumpToRaceAnchor('race-nightmare')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">夢魘</button>
        <button type="button" onclick="jumpToRaceAnchor('race-lycanth')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">獸化人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-dragon-kin')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">龍人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-grassrunner')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">草原妖精</button>
        <button type="button" onclick="jumpToRaceAnchor('race-dryad-kin')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">樹精靈</button>
        <button type="button" onclick="jumpToRaceAnchor('race-demon-hybrid')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">半魔人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-leprechaun')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">矮精靈</button>
        <button type="button" onclick="jumpToRaceAnchor('race-arv')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">血族</button>
        <button type="button" onclick="jumpToRaceAnchor('race-spriggan')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">守護者</button>
        <button type="button" onclick="jumpToRaceAnchor('race-abyss-born')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">深淵之子</button>
        <button type="button" onclick="jumpToRaceAnchor('race-highman')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">慧人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-fluorite')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">螢石人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-sasquatch')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">霜晶人</button>
        <button type="button" onclick="jumpToRaceAnchor('race-lune')" class="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 text-zinc-200 hover:text-amber-300 border border-zinc-700 hover:border-amber-500/50 transition-all">月雪民</button>
    </div>



    <!-- 人類 (Human) -->
    <div id="race-human" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">
    
        <!-- 種族標題與基本資訊 -->
        <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
            <div class="flex items-center gap-2">
                <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
                <h3 class="text-lg font-bold text-amber-400">
                    人類
                    <span class="text-xs text-zinc-500 font-normal font-mono">(Human)</span>
                </h3>
            </div>
            <div class="text-xs text-zinc-400 flex items-center gap-3">
                <span>污穢度：<strong class="text-amber-400">0</strong></span>
                <span>壽命：<strong class="text-zinc-200">約 100 歲（15歲成人）</strong></span>
            </div>
        </div>
    
        <!-- 種族背景簡介 -->
        <p class="text-sm text-zinc-300 leading-relaxed">
            人類是拉克希雅世界存在數量最多的人族。外表看起來和現實世界的人類沒有區別。能夠適應所有的技能，且在冒險者中數量最多。
        </p>
    
        <!-- 基本屬性、限制技能與語言 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1">
                    <i class="fa-solid fa-language mr-1"></i>初始習得語言
                </span>
                <p class="text-zinc-300">地方語、交易共通語的「會話語」與「閱讀」</p>
            </div>
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1">
                    <i class="fa-solid fa-ban mr-1"></i>限制技能
                </span>
                <p class="text-zinc-300">無限制（可適應所有技能）</p>
            </div>
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1">
                    <i class="fa-solid fa-layer-group mr-1"></i>種族分類
                </span>
                <p class="text-zinc-300">人族</p>
            </div>
    
        </div>
    
        <!-- 種族能力值 -->
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center">
                <i class="fa-solid fa-dice mr-1.5"></i>種族能力值
            </h4>
    
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono">
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">A</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">B</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">C</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">D</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">E</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">F</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
            </div>
        </div>
    
        <!-- 種族特徵 -->
        <div class="bg-zinc-950 p-4 rounded-lg border border-amber-500/30 space-y-3 text-xs">
            <h4 class="font-bold text-amber-300 text-sm flex items-center">
                <i class="fa-solid fa-shield-halved mr-1.5"></i>種族特徵：［劍之加護／命運轉變］
            </h4>
    
            <div class="space-y-2 text-zinc-300 leading-relaxed">
                <p>
                    <strong class="text-amber-400">［劍之加護／命運轉變］：</strong>
                    在遊戲時間中，一天一次，可將行為判定、傷害計算、戰利品決定的 2d 擲骰數字上下反轉。（骰子數字「1」變為「6」、「2」變為「5」、「3」變為「4」）。高數值變為低數值不能避免，也不能只選擇 2d 中的其中一顆骰子進行翻面。
                </p>
            </div>
    
            <!-- 種族特徵等級提升 -->
            <div class="pt-2 border-t border-zinc-800/60 space-y-2 text-zinc-400">
                <p>
                    <strong class="text-amber-400 font-medium">［命運轉變 LV2］（冒險者等級 6 以上）：</strong>
                    在使用［劍之加護／命運轉變］後的結果 +1（但 66 轉 11 仍視為自動失敗）。
                </p>
                <p>
                    <strong class="text-amber-400 font-medium">［命運轉變 LV2］（冒險者等級 11 以上）：</strong>
                    在使用［劍之加護／命運轉變］後的結果 +2（但 66 轉 11 仍視為自動失敗）。
                </p>
            </div>
        </div>
    
        <!-- 出身表（規則書 I） -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>人類出身背景對照表</span>
                <span class="text-[10px] text-zinc-500 font-normal">規則書 I・A 表出身</span>
            </h4>
    
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
    
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔動機師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔動機術</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">真語魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">輕戰士和斥侯</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">4</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">一般人</td>
                            <td class="p-2 border-r border-zinc-800 font-sans text-zinc-500">無</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">3000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">傭兵</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">戰士 or 拳鬥士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">4</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9~10</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">神官</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">神聖魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">11~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">操靈術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">操靈魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40 bg-amber-500/5 font-sans">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-400 font-bold">*</td>
                            <td class="p-2 border-r border-zinc-800 text-amber-400 font-bold">冒險者</td>
                            <td class="p-2 border-r border-zinc-800 text-zinc-500">無（自由選擇）</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">2d</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2d</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">2d</td>
                            <td class="p-2 text-right text-amber-400 font-bold">3000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    
        <!-- 出身表（規則書 II） -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>人類出身背景對照表</span>
                <span class="text-[10px] text-zinc-500 font-normal">規則書 II・B 表出身</span>
            </h4>
    
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
    
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">劍士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">戰士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">戰士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">練體士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">練體士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">歌手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">吟遊詩人</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">妖精使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">妖精魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔神使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">召異魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">天地使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">天地使技能</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">舞者</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">舞鬥士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">軍師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">軍師技能</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">森羅導師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">德魯伊（森羅魔法）</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">騎手技能</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">煉金術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">賦術</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    
    
    <!-- 精靈 (Elf) -->
    <div id="race-elf" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">
    
        <!-- 種族標題與基本資訊 -->
        <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
            <div class="flex items-center gap-2">
                <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
                <h3 class="text-lg font-bold text-amber-400">
                    精靈
                    <span class="text-xs text-zinc-500 font-normal font-mono">(Elf)</span>
                </h3>
            </div>
            <div class="text-xs text-zinc-400 flex items-center gap-3">
                <span>污穢度：<strong class="text-amber-400">0</strong></span>
                <span>壽命：<strong class="text-zinc-200">約 500 歲（15歲成人）</strong></span>
            </div>
        </div>
    
        <!-- 種族背景簡介 -->
        <p class="text-sm text-zinc-300 leading-relaxed">
            精靈是比人類更加高挑、更加美麗優雅的種族，擅長魔法。喜歡生活在湖泊、河流等淡水湖畔與河邊。熱愛自然，雖然喜歡舒適地享受漫長的人生，但因為強烈的好奇心而外出旅行的精靈也不在少數。相比人類更加嬌嫩、聰明且擅長使用魔法；更快更靈巧的特性使他們非常適合成為遊俠或輕戰士。15 歲視為成人，外表看起來衰老得非常緩慢，大部分在成人之後才會成為冒險者。
        </p>
    
        <!-- 基本屬性、限制技能與語言 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1">
                    <i class="fa-solid fa-language mr-1"></i>初始習得語言
                </span>
                <p class="text-zinc-300">精靈語、交易共通語的「會話語」與「閱讀」</p>
            </div>
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1">
                    <i class="fa-solid fa-ban mr-1"></i>限制技能
                </span>
                <p class="text-zinc-300">無限制（無不能選擇的技能）</p>
            </div>
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1">
                    <i class="fa-solid fa-layer-group mr-1"></i>種族分類
                </span>
                <p class="text-zinc-300">人族</p>
            </div>
    
        </div>
    
        <!-- 種族能力值 -->
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center">
                <i class="fa-solid fa-dice mr-1.5"></i>種族能力值
            </h4>
    
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono">
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">A</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">B</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">C</div>
                    <div class="text-sm font-bold text-zinc-200">1d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">D</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">E</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">F</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
            </div>
        </div>
    
        <!-- 種族特徵 -->
        <div class="bg-zinc-950 p-4 rounded-lg border border-teal-500/30 space-y-3 text-xs">
            <h4 class="font-bold text-teal-300 text-sm flex items-center">
                <i class="fa-solid fa-eye mr-1.5"></i>種族特徵：［暗視］、［劍之加護／柔和之水］
            </h4>
    
            <div class="space-y-2 text-zinc-300 leading-relaxed">
                <p>
                    <strong class="text-teal-400">［暗視］：</strong>
                    在黑暗中視物如白天一樣清楚。
                </p>
    
                <div class="pt-2 border-t border-zinc-800/80">
                    <p>
                        <strong class="text-teal-400">［劍之加護／柔和之水］：</strong>
                        在水中也可以像在陸地上一樣，毫無任何限制地行動。在水中 1 小時以內都不需要換氣；若在水中超過 1 小時，則必須進行 1 分鐘的換氣。精靈在水中也可以正常發出聲音。此外，對［毒屬性］與［疾病屬性］效果，生命抵抗判定與精神抵抗判定獲得 +2 修正。
                    </p>
                </div>
            </div>
    
            <!-- 種族特徵等級提升 -->
            <div class="pt-2 border-t border-zinc-800/60 space-y-2 text-zinc-400">
                <p>
                    <strong class="text-teal-400 font-medium">［柔和之水 LV2］（冒險者等級 6 以上）：</strong>
                    自己單手碰觸的一人也能獲得相同效果（在水中無限制行動、不需要換氣，以及毒／疾病抵抗判定 +2 修正）。
                </p>
                <p>
                    <strong class="text-teal-400 font-medium">［柔和之水 LV3］（冒險者等級 11 以上）：</strong>
                    藉由全身在水中休息 1 小時，可獲得相當於睡眠 6 小時的回復效果，且可與一般的睡眠回復效果分開計算。
                </p>
            </div>
        </div>
    
        <!-- 出身表（規則書 I） -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>精靈出身背景對照表</span>
                <span class="text-[10px] text-zinc-500 font-normal">規則書 I・A 表出身</span>
            </h4>
    
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
    
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~3</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">劍士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">藥師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">學者和遊俠</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">11</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">神官</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">神聖魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">操靈術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">操靈魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">13</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">真語魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">3</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">13</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">13</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    
        <!-- 出身表（規則書 II） -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>精靈出身背景對照表</span>
                <span class="text-[10px] text-zinc-500 font-normal">規則書 II・B 表出身</span>
            </h4>
    
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
    
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">練體士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">練體士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">密偵</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">斥候</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">妖精使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">妖精魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">14</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">11</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">吟遊詩人</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">吟遊詩人</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">3</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">14</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔神使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">召異魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">森羅導師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">德魯伊（森羅魔法）</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">13</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">天地使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">天地使技能</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">舞者</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">舞鬥士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">13</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">騎手技能</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- 矮人 (Dwarf) -->
    <div id="race-dwarf" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">
        <!-- 標題 -->
        <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
            <div class="flex items-center gap-2">
                <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
                <h3 class="text-lg font-bold text-amber-400">矮人 <span class="text-xs text-zinc-500 font-normal font-mono">(Dwarf)</span></h3>
            </div>
            <div class="text-xs text-zinc-400 flex items-center gap-3">
                <span>污穢度：<strong class="text-amber-400">0</strong></span>
                <span>壽命：<strong class="text-zinc-200">約 200 歲（15 歲成人）</strong></span>
            </div>
        </div>
    
        <!-- 背景 -->
        <p class="text-sm text-zinc-300 leading-relaxed">
            矮人是比人類更矮，但擁有更健壯身體與強韌肌肉的種族。大多男性長著濃密鬍鬚；女性則沒有鬍鬚，即使成人後仍保有少女般的身段。體毛與頭髮多為銀色或紅色，亦有少數綠色或粉色。性格頑固直爽、極度重視同伴，天生具有鍛鍊自我變強的種族本能，非常適合成為優秀戰士，所打造的精良武器與工藝品亦極為著名。多數生活於山脈間的礦山城鎮，但因尋求與蠻族的戰鬥而積極與人類交流，成為傭兵或冒險者的不在少數。15 歲視為成人，至死都在不斷鍛鍊自己。
        </p>
    
        <!-- 基本資料 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1"><i class="fa-solid fa-language mr-1"></i>初始習得語言</span>
                <p class="text-zinc-300">矮人語、交易共通語的「會話語」與「閱讀」</p>
            </div>
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1"><i class="fa-solid fa-ban mr-1"></i>限制技能</span>
                <p class="text-zinc-300">無限制（無不能選擇的技能）</p>
            </div>
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1"><i class="fa-solid fa-dice mr-1"></i>種族分類</span>
                <p class="text-zinc-300">人族</p>
            </div>
        </div>
    
        <!-- 種族能力值 -->
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2">
            <span class="text-amber-400 font-bold block text-xs"><i class="fa-solid fa-dice mr-1"></i>種族能力值</span>
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono text-xs">
                <div class="bg-zinc-900 rounded p-2"><span class="block text-zinc-500">A</span><strong class="text-cyan-300">2d+6</strong></div>
                <div class="bg-zinc-900 rounded p-2"><span class="block text-zinc-500">B</span><strong class="text-cyan-300">1d</strong></div>
                <div class="bg-zinc-900 rounded p-2"><span class="block text-zinc-500">C</span><strong class="text-cyan-300">2d</strong></div>
                <div class="bg-zinc-900 rounded p-2"><span class="block text-zinc-500">D</span><strong class="text-amber-300">2d</strong></div>
                <div class="bg-zinc-900 rounded p-2"><span class="block text-zinc-500">E</span><strong class="text-amber-300">1d</strong></div>
                <div class="bg-zinc-900 rounded p-2"><span class="block text-zinc-500">F</span><strong class="text-amber-300">2d+6</strong></div>
            </div>
        </div>
    
        <!-- 種族特徵 -->
        <div class="bg-zinc-950 p-4 rounded-lg border border-orange-500/30 space-y-3 text-xs">
            <div class="space-y-1">
                <h4 class="font-bold text-orange-300 text-sm flex items-center">
                    <i class="fa-solid fa-eye mr-1.5"></i>［暗視］
                </h4>
                <p class="text-zinc-300 leading-relaxed">在黑暗中視物如白天一樣清楚。</p>
            </div>
    
            <div class="pt-3 border-t border-zinc-800/80 space-y-2">
                <h4 class="font-bold text-orange-300 text-sm flex items-center">
                    <i class="fa-solid fa-fire mr-1.5"></i>［劍之加護／炎身］
                </h4>
                <p class="text-zinc-300 leading-relaxed">
                    完全免疫火屬性的魔法與物理傷害，且可自由決定身上攜帶的物品是否受到火屬性效果影響。
                </p>
                <div class="pt-2 border-t border-zinc-800/60 space-y-1.5 text-zinc-400">
                    <p><strong class="text-orange-400 font-medium">［炎身 LV2］（冒險者等級 6 以上）：</strong>
                        自己單手碰觸的一人也能獲得相同效果（完全免疫火屬性魔法及物理傷害，身上物品不受火屬性影響）。
                    </p>
                    <p><strong class="text-orange-400 font-medium">［炎身 LV3］（冒險者等級 11 以上）：</strong>
                        受到純能量攻擊時傷害減半；若該效果為［抵抗：減半］時，直接變為［抵抗：消滅］。
                    </p>
                </div>
            </div>
        </div>
    
        <!-- 規則書 I -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>矮人出身背景對照表（規則書 I）</span>
                <span class="text-[10px] text-zinc-500 font-normal">A 表出身</span>
            </h4>
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">戰士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">戰士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">11</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">神官</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">神聖魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔動機師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔動機術</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    
        <!-- 規則書 II -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>矮人出身背景對照表（規則書 II）</span>
                <span class="text-[10px] text-zinc-500 font-normal">B 表及擴充出身</span>
            </h4>
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">學者</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">學者</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">3</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">練體士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">練技（練體士）</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">吟遊詩人</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">咒歌（吟遊詩人）</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">妖精使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">妖精魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
    
                        <!-- 擴充出身 -->
                        <tr class="bg-zinc-900/50">
                            <td colspan="7" class="p-2 text-amber-300 font-bold font-sans">擴充出身</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">森羅導師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">德魯伊（森羅魔法）</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">騎手技能</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">4</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">煉金術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">賦術</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">軍師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">軍師技能</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">天地使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">天地使技能</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">4</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">舞者</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">舞鬥士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">13</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    
    
    <!-- 塔彼特 (Tabbit) -->
    <div id="race-tabbit" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">
        <!-- 標題 -->
        <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
            <div class="flex items-center gap-2">
                <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
                <h3 class="text-lg font-bold text-amber-400">塔彼特 <span class="text-xs text-zinc-500 font-normal font-mono">(Tabbit)</span></h3>
            </div>
            <div class="text-xs text-zinc-400 flex items-center gap-3">
                <span>污穢度：<strong class="text-amber-400">0</strong></span>
                <span>壽命：<strong class="text-zinc-200">約 50 歲（10 歲成人）</strong></span>
            </div>
        </div>
    
        <!-- 背景 -->
        <p class="text-sm text-zinc-300 leading-relaxed">
            塔彼特族是身高 1 米左右、外表看起來像是直立兔子的種族。體毛顏色各式各樣，手腳掌上長著肉球，能像人類一樣使用道具與穿鞋。愛好蒐集知識，因痴迷於探尋真相而生。有著卓越的魔法才能與掌握複雜魔法的資質，唯獨無法學會神聖魔法（多數認為源於眾神之戰中詛咒之族的後裔傳承）。相對地，因短手短腳而行動較為遲鈍笨拙。10 歲視為成人，多數在 6 歲左右即成為冒險者並探索直至死亡。
        </p>
    
        <!-- 基本資料 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1"><i class="fa-solid fa-language mr-1"></i>初始習得語言</span>
                <p class="text-zinc-300">「神紀文明語」的閱讀，以及交易共通語的「會話語」與「閱讀」</p>
            </div>
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1"><i class="fa-solid fa-ban mr-1"></i>限制技能</span>
                <p class="text-pink-400 font-bold">神聖魔法（無法選擇與習得）</p>
            </div>
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1"><i class="fa-solid fa-dice mr-1"></i>種族分類</span>
                <p class="text-zinc-300">人族</p>
            </div>
        </div>
    
        <!-- 種族能力值 -->
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2">
            <span class="text-amber-400 font-bold block text-xs"><i class="fa-solid fa-dice mr-1"></i>種族能力值</span>
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono text-xs">
                <div class="bg-zinc-900 rounded p-2"><span class="block text-zinc-500">A</span><strong class="text-cyan-300">1d</strong></div>
                <div class="bg-zinc-900 rounded p-2"><span class="block text-zinc-500">B</span><strong class="text-cyan-300">1d</strong></div>
                <div class="bg-zinc-900 rounded p-2"><span class="block text-zinc-500">C</span><strong class="text-cyan-300">1d</strong></div>
                <div class="bg-zinc-900 rounded p-2"><span class="block text-zinc-500">D</span><strong class="text-amber-300">2d</strong></div>
                <div class="bg-zinc-900 rounded p-2"><span class="block text-zinc-500">E</span><strong class="text-amber-300">2d+6</strong></div>
                <div class="bg-zinc-900 rounded p-2"><span class="block text-zinc-500">F</span><strong class="text-amber-300">2d</strong></div>
            </div>
        </div>
    
        <!-- 種族特徵 -->
        <div class="bg-zinc-950 p-4 rounded-lg border border-pink-500/30 space-y-3 text-xs">
            <div class="space-y-1">
                <h4 class="font-bold text-pink-300 text-sm flex items-center">
                    <i class="fa-solid fa-brain mr-1.5"></i>［第六感］
                </h4>
                <p class="text-zinc-300 leading-relaxed">
                    擁有強悍的危險感知能力。當進行危險感知判定時，改為使用「冒險者等級 + 智力加值」進行判定。
                </p>
                <div class="pt-2 border-t border-zinc-800/60 space-y-1.5 text-zinc-400">
                    <p><strong class="text-pink-400 font-medium">［第六感 LV2］（冒險者等級 6 以上）：</strong>
                        進行陷阱迴避判定時，亦改為使用「冒險者等級 + 智力加值」進行判定。
                    </p>
                    <p><strong class="text-pink-400 font-medium">［第六感 LV3］（冒險者等級 11 以上）：</strong>
                        進行危險感知判定與陷阱迴避判定時，使用「冒險者等級 + 智力加值」判定並獲得 +4 修正。
                    </p>
                </div>
            </div>
        </div>
    
        <!-- 規則書 I -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>塔彼特出身背景對照表（規則書 I）</span>
                <span class="text-[10px] text-zinc-500 font-normal">A 表出身</span>
            </h4>
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~5</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">操靈術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">操靈魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6~7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">真語魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">學者</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">學者</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔動機師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔動機術</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    
        <!-- 規則書 II -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>塔彼特出身背景對照表（規則書 II）</span>
                <span class="text-[10px] text-zinc-500 font-normal">B 表及擴充出身</span>
            </h4>
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~5</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔導師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">操靈魔法 ＆ 真語魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">11</td>
                            <td class="p-2 text-right text-amber-400 font-bold">1000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6~7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">妖精使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">妖精魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">吟遊詩人</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">咒歌（吟遊詩人）</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">藥師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <!-- 擴充出身 -->
                        <tr class="bg-zinc-900/50">
                            <td colspan="7" class="p-2 text-amber-300 font-bold font-sans">擴充出身</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔神使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">召異魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">森羅導師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">德魯伊（森羅魔法）</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">11</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">煉金術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">賦術</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">天地使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">天地使技能</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">-</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">軍師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">軍師技能</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- 符民 (Runefolk) -->
    <div id="race-runefolk" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">
    
        <!-- 種族標題與基本資訊 -->
        <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
            <div class="flex items-center gap-2">
                <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
                <h3 class="text-lg font-bold text-amber-400">
                    符民
                    <span class="text-xs text-zinc-500 font-normal font-mono">(Runefolk)</span>
                </h3>
            </div>
            <div class="text-xs text-zinc-400 flex items-center gap-3">
                <span>污穢度：<strong class="text-amber-400">0</strong></span>
                <span>壽命：<strong class="text-zinc-200">約 50 年（機能停止）</strong></span>
            </div>
        </div>
    
        <!-- 種族背景簡介 -->
        <p class="text-sm text-zinc-300 leading-relaxed">
            符民是約兩千年前魔動機文明所創造的人造人。男性型體型高大，女性型則十分嬌小。頸部及部分關節／臉部被硬質素材覆蓋。力氣與靈敏度極佳，極適合做為戰士與射手。由於無法聽見神之聲音或看見妖精，極不擅長魔法，但時常成為魔動機師。外貌終生不變。
        </p>
    
        <!-- 基本屬性、限制技能與語言 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1">
                    <i class="fa-solid fa-language mr-1"></i>初始習得語言
                </span>
                <p class="text-zinc-300">魔動機文明語、交易共通語的「會話語」與「閱讀」</p>
            </div>
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1">
                    <i class="fa-solid fa-ban mr-1"></i>限制技能
                </span>
                <p class="text-pink-400 font-bold">妖精使、神官、德魯伊</p>
            </div>
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1">
                    <i class="fa-solid fa-layer-group mr-1"></i>種族分類
                </span>
                <p class="text-zinc-300">人族</p>
            </div>
    
        </div>
    
        <!-- 種族能力值 -->
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center">
                <i class="fa-solid fa-dice mr-1.5"></i>種族能力值
            </h4>
    
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono">
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">A</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">B</div>
                    <div class="text-sm font-bold text-zinc-200">1d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">C</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">D</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">E</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">F</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
            </div>
        </div>
    
        <!-- 種族特徵 -->
        <div class="bg-zinc-950 p-4 rounded-lg border border-blue-500/30 space-y-3 text-xs">
            <h4 class="font-bold text-blue-300 text-sm flex items-center">
                <i class="fa-solid fa-eye mr-1.5"></i>種族特徵：［暗視］、［HP轉換］
            </h4>
    
            <div class="space-y-2 text-zinc-300 leading-relaxed">
                <p>
                    <strong class="text-blue-400">［暗視］：</strong>
                    在黑暗中視物如白天一樣清楚。
                </p>
    
                <div class="pt-2 border-t border-zinc-800/80">
                    <p>
                        <strong class="text-blue-400">［HP轉換］：</strong>
                        主動作消耗任意 HP，恢復等量 MP。轉換需花費 10 秒（1 輪），一天限用一次。
                    </p>
                </div>
            </div>
    
            <!-- 種族特徵等級提升 -->
            <div class="pt-2 border-t border-zinc-800/60 space-y-2 text-zinc-400">
                <p>
                    <strong class="text-blue-400 font-medium">［HP轉換 LV2］（冒險者等級 6 以上）：</strong>
                    改為可用「輔助動作」進行轉換。
                </p>
                <p>
                    <strong class="text-blue-400 font-medium">［HP轉換 LV3］（冒險者等級 11 以上）：</strong>
                    一天可用 2 次。
                </p>
            </div>
        </div>
    
        <!-- 出身表（規則書 I & II） -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>符民出身背景對照表</span>
                <span class="text-[10px] text-zinc-500 font-normal">規則書 I・II</span>
            </h4>
    
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身（R1 / R2）</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
    
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">學者 / 密偵</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">學者 / 斥候</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8 / 12</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10 / 6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8 / 8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手 / 練體士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手 / 練技</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12 / 10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8 / 8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6 / 8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">戰士 / 輕戰士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">戰士（拳鬥士） / 輕戰士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9 / 11</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">12 / 9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5 / 6</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000 / 2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔動機師 / 吟遊詩人</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔動機術 / 咒歌</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12 / 8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8 / 9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6 / 9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000 / 2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔術師 / 操靈術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">真語魔法 / 操靈魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9 / 7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8 / 9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9 / 10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    
    
    <!-- 夢魘 (Nightmare) -->
    <div id="race-nightmare" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">
    
        <!-- 種族標題與基本資訊 -->
        <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
            <div class="flex items-center gap-2">
                <span class="text-xs px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800 font-bold">人族</span>
                <h3 class="text-lg font-bold text-purple-400">
                    夢魘
                    <span class="text-xs text-zinc-500 font-normal font-mono">(ナイトメア / Nightmare)</span>
                </h3>
            </div>
            <div class="text-xs text-zinc-400 flex items-center gap-3">
                <span>污穢度：<strong class="text-purple-400">1</strong></span>
                <span>壽命：<strong class="text-zinc-200">不定（幾乎無老死記錄）</strong></span>
            </div>
        </div>
    
        <!-- 種族背景簡介 -->
        <p class="text-sm text-zinc-300 leading-relaxed">
            由人類、精靈、矮人或龍人的父母所生、發生突變的種族（人類所生佔大多數）。頭部生有 1～2 隻小角，身上帶有斑點，膚色白皙。多為卓越的魔法戰士，極受冒險者歡迎。
        </p>
    
        <!-- 基本屬性、限制技能與語言 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-purple-400 font-bold block mb-1">
                    <i class="fa-solid fa-language mr-1"></i>初始習得語言
                </span>
                <p class="text-zinc-300">與父母的種族相同</p>
            </div>
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-purple-400 font-bold block mb-1">
                    <i class="fa-solid fa-ban mr-1"></i>限制技能
                </span>
                <p class="text-zinc-300">無</p>
            </div>
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-purple-400 font-bold block mb-1">
                    <i class="fa-solid fa-layer-group mr-1"></i>種族分類
                </span>
                <p class="text-zinc-300">人族</p>
            </div>
    
        </div>
    
        <!-- 種族能力值 -->
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2">
            <h4 class="text-xs font-bold text-purple-400 flex items-center">
                <i class="fa-solid fa-dice mr-1.5"></i>種族能力值
            </h4>
    
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono">
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">A</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">B</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">C</div>
                    <div class="text-sm font-bold text-zinc-200">1d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">D</div>
                    <div class="text-sm font-bold text-zinc-200">1d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">E</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">F</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
            </div>
        </div>
    
        <!-- 種族特徵 -->
        <div class="bg-zinc-950 p-4 rounded-lg border border-purple-500/30 space-y-3 text-xs">
            <h4 class="font-bold text-purple-300 text-sm flex items-center">
                <i class="fa-solid fa-shield-halved mr-1.5"></i>種族特徵：［弱點］、［異貌］
            </h4>
    
            <div class="space-y-2 text-zinc-300 leading-relaxed">
                <div>
                    <strong class="text-purple-400">［弱點］：</strong>
                    受到銀製武器，以及根據出生種族決定的弱點屬性攻擊時，算出傷害 +2。
                    <div class="text-zinc-400 mt-1">
                        人類：土／精靈：水・冰／矮人：火／龍人：風
                    </div>
                </div>
    
                <div class="pt-2 border-t border-zinc-800/80">
                    <strong class="text-purple-400">［異貌］：</strong>
                    補助動作（一天數次），瞬間變為頭角變大、膚色蒼白的夢魘姿態。身穿鎧甲施法無減值懲罰，且不須出聲或動作（仍需發動體）即可行使魔法；解除需花費 10 秒（1 輪）。
                </div>
            </div>
    
            <!-- 種族特徵等級提升 -->
            <div class="pt-2 border-t border-zinc-800/60 space-y-2 text-zinc-400">
                <p>
                    <strong class="text-purple-300 font-medium">［異貌 LV2］（冒險者等級 6 以上）：</strong>
                    異貌使用時，無論物理或魔法攻擊傷害 <strong class="text-emerald-400">+1</strong>。
                </p>
                <p>
                    <strong class="text-purple-300 font-medium">［異貌 LV3］（冒險者等級 11 以上）：</strong>
                    異貌使用時，命中力判定與魔法行使判定 <strong class="text-emerald-400">+1</strong>。
                </p>
            </div>
        </div>
    
        <!-- 規則書 I - A表 -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-purple-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>夢魘出身背景對照表</span>
                <span class="text-[10px] text-zinc-500 font-normal">規則書 I・A 表</span>
            </h4>
    
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-purple-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
    
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-purple-300 font-bold">2~4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">真語魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">13</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-purple-300 font-bold">5~6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">傭兵</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">戰士 or 拳鬥士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">15</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-purple-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">輕戰士 &amp; 斥侯</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">13</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-purple-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">神官</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">神聖魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">14</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-purple-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔動機師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔動機術</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    
        <!-- 規則書 II - B表 -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-purple-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>夢魘出身背景對照表</span>
                <span class="text-[10px] text-zinc-500 font-normal">規則書 II・B 表</span>
            </h4>
    
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-purple-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
    
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-purple-300 font-bold">2~4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">吟遊詩人</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">咒歌</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">13</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-purple-300 font-bold">5~6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">練體士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">練技</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">14</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-purple-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-purple-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">12</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-purple-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">操靈術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">操靈魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">11</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">13</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    
        <!-- 擴充規則出身表 -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-purple-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>夢魘出身背景對照表</span>
                <span class="text-[10px] text-zinc-500 font-normal">擴充規則</span>
            </h4>
    
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-purple-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
    
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 font-sans">魔神使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">召異魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">12</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">11</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 font-sans">森羅導師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">德魯伊</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">13</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 font-sans">煉金術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">賦術</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 font-sans">軍師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">-</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">13</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 font-sans">舞者</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">舞鬥士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">12</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    
    
    <!-- 獸化人（里坎特）Lycanth -->
    <div id="race-lycanth" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">
    
        <!-- 種族標題與基本資訊 -->
        <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
            <div class="flex items-center gap-2">
                <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
                <h3 class="text-lg font-bold text-amber-400">
                    獸化人（里坎特）
                    <span class="text-xs text-zinc-500 font-normal font-mono">(Lycanth)</span>
                </h3>
            </div>
            <div class="text-xs text-zinc-400 flex items-center gap-3">
                <span>污穢度：<strong class="text-amber-400">0</strong></span>
                <span>壽命：<strong class="text-zinc-200">150 年</strong></span>
            </div>
        </div>
    
        <!-- 種族背景簡介 -->
        <p class="text-sm text-zinc-300 leading-relaxed">
            阿魯符雷姆大陸擁有類人外貌的土著種族，長有被濃密體毛覆蓋的尾巴與耳朵，具備將頭部轉變為肉食動物的能力，相當擅長野外生活。身材纖細卻擁有強健肌肉與優秀敏捷性，聰明且擅長看穿陷阱。變為野獸樣貌時可強化筋力，但會失去語言能力且無法使用多種魔法；過去曾因此被誤認為蠻族而遭受迫害，擁有強烈的鬥爭心。
        </p>
    
        <!-- 基本屬性、限制技能與語言 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1">
                    <i class="fa-solid fa-language mr-1"></i>初始習得語言
                </span>
                <p class="text-zinc-300">獸化人語及交易共通語的會話與閱讀</p>
            </div>
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1">
                    <i class="fa-solid fa-ban mr-1"></i>限制技能
                </span>
                <p class="text-zinc-300">無限制（可適應所有技能）</p>
            </div>
    
            <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
                <span class="text-amber-400 font-bold block mb-1">
                    <i class="fa-solid fa-layer-group mr-1"></i>種族分類
                </span>
                <p class="text-zinc-300">人族</p>
            </div>
    
        </div>
    
        <!-- 種族能力值 -->
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center">
                <i class="fa-solid fa-dice mr-1.5"></i>種族能力值
            </h4>
    
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono">
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">A</div>
                    <div class="text-sm font-bold text-zinc-200">1d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">B</div>
                    <div class="text-sm font-bold text-zinc-200">1d+3</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-cyan-400">C</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">D</div>
                    <div class="text-sm font-bold text-zinc-200">2d</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">E</div>
                    <div class="text-sm font-bold text-zinc-200">1d+6</div>
                </div>
                <div class="bg-zinc-900 rounded p-2">
                    <div class="text-[10px] text-amber-400">F</div>
                    <div class="text-sm font-bold text-zinc-200">1d</div>
                </div>
            </div>
        </div>
    
        <!-- 種族特徵 -->
        <div class="bg-zinc-950 p-4 rounded-lg border border-amber-500/30 space-y-3 text-xs">
            <h4 class="font-bold text-amber-300 text-sm flex items-center">
                <i class="fa-solid fa-shield-halved mr-1.5"></i>種族特徵：［暗視（獸化）］、［獸化］
            </h4>
    
            <div class="space-y-2 text-zinc-300 leading-relaxed">
                <p>
                    <strong class="text-amber-400">［暗視（獸化）］：</strong>
                    在黑暗中視物如白天一樣（僅在「獸化」狀態時發揮功用）。
                </p>
    
                <div class="pt-2 border-t border-zinc-800/80">
                    <strong class="text-orange-400">［獸化］：</strong>
                    頭部變成野獸外貌、全身肌肉加強（變化與回復皆須主動作）。此時筋力加值
                    <strong class="text-emerald-400">+2</strong>，
                    但僅能使用獸化人語，且無法使用真語魔法、操靈魔法、妖精魔法與魔動機術（神聖魔法仍可使用）。
                </div>
            </div>
    
            <!-- 種族特徵等級提升 -->
            <div class="pt-2 border-t border-zinc-800/60 space-y-2 text-zinc-400">
                <p>
                    <strong class="text-amber-400 font-medium">［獸化 LV2］（冒險者等級 6 以上）：</strong>
                    一天一次可以用輔助動作進行獸化（回復一樣須主動作）。
                </p>
                <p>
                    <strong class="text-amber-400 font-medium">［獸化 LV3］（冒險者等級 11 以上）：</strong>
                    獸化時敏捷加值 <strong class="text-emerald-400">+1</strong>。
                </p>
            </div>
        </div>
    
        <!-- 規則書 I - A表 -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>獸化人出身背景對照表</span>
                <span class="text-[10px] text-zinc-500 font-normal">規則書 I・A 表</span>
            </h4>
    
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
    
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">密偵</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">斥侯</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">13</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">戰士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">戰士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    
        <!-- 規則書 II - B表 -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>獸化人出身背景對照表</span>
                <span class="text-[10px] text-zinc-500 font-normal">規則書 II・B 表</span>
            </h4>
    
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
    
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">吟遊詩人</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">咒歌</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">練體士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">練技</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">學者</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">學者</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">神官</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">神聖魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    
        <!-- 擴充規則出身表 -->
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
                <span><i class="fa-solid fa-table-list mr-1.5"></i>獸化人出身背景對照表</span>
                <span class="text-[10px] text-zinc-500 font-normal">擴充規則</span>
            </h4>
    
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
    
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 font-sans">森羅導師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">德魯伊</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 font-sans">軍師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">-</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 font-sans">天地使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">-</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
    
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 font-sans">舞者</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">舞鬥士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">13</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
<!-- 龍人 (Lildraken) 卡片 -->
<div id="race-lildraken" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">
    <div>
        <!-- 標題 -->
        <div class="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3">
            <div>
                <div class="flex items-center gap-2 mb-1">
                    <span class="px-2 py-0.5 text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded">人族</span>
                    <h2 class="text-xl font-bold text-white">
                        龍人
                        <span class="text-sm font-normal text-zinc-400">リルドラケン / Lildraken</span>
                    </h2>
                </div>
                <p class="text-xs text-zinc-400 mt-0.5">
                    成人：3 次脫皮（約 30 歲）｜壽命：約 300 年
                </p>
            </div>
            <span class="px-2.5 py-1 text-xs font-semibold bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-full">
                穢れ：0
            </span>
        </div>

        <!-- 種族描述 -->
        <p class="text-sm text-zinc-300 leading-relaxed mb-4">
            以雙足站立的小型龍。雖然外表看似蠻族，但同樣起源自第一之劍魯米耶爾，屬於人族的一員並與人類友好共存。與外表不同，十分熱衷於對外交流，成為交易商人的龍人也不在少數；卵生，經歷三次脫皮（約 30 歲）後便被視作成年。
        </p>

        <!-- 基本資訊 -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs mb-4 bg-zinc-950/60 p-3 rounded-lg border border-zinc-800/80">
            <div>
                <span class="text-zinc-400">初始習得語言：</span>
                <span class="text-zinc-200">龍語及交易共通語的會話與閱讀</span>
            </div>
            <div>
                <span class="text-zinc-400">不能選擇的技能：</span>
                <span class="text-zinc-200">無</span>
            </div>
            <div>
                <span class="text-zinc-400">種族分類：</span>
                <span class="text-zinc-200">人族</span>
            </div>
        </div>

        <!-- 種族能力值骰點 -->
        <div class="mb-4">
            <h3 class="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                種族能力值骰點
            </h3>
            <div class="grid grid-cols-6 gap-1 text-center text-xs bg-zinc-950/60 p-2 rounded-lg border border-zinc-800/80">
                <div class="border-r border-zinc-800">
                    <div class="text-zinc-500 text-[10px]">技 A（器用）</div>
                    <div class="font-bold text-white mt-0.5">1d</div>
                </div>
                <div class="border-r border-zinc-800">
                    <div class="text-zinc-500 text-[10px]">技 B（敏捷）</div>
                    <div class="font-bold text-white mt-0.5">2d</div>
                </div>
                <div class="border-r border-zinc-800">
                    <div class="text-zinc-500 text-[10px]">體 C（筋力）</div>
                    <div class="font-bold text-white mt-0.5">2d</div>
                </div>
                <div class="border-r border-zinc-800">
                    <div class="text-zinc-500 text-[10px]">體 D（生命）</div>
                    <div class="font-bold text-white mt-0.5">2d+6</div>
                </div>
                <div class="border-r border-zinc-800">
                    <div class="text-zinc-500 text-[10px]">心 E（智力）</div>
                    <div class="font-bold text-white mt-0.5">1d</div>
                </div>
                <div>
                    <div class="text-zinc-500 text-[10px]">心 F（精神）</div>
                    <div class="font-bold text-white mt-0.5">2d</div>
                </div>
            </div>
        </div>

        <!-- 種族特徵 -->
        <div class="mb-3">
            <h3 class="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                種族特徵
            </h3>
            <div class="space-y-2 text-xs text-zinc-300 bg-zinc-950/40 p-3 rounded-lg border border-zinc-800/60">

                <div>
                    <span class="font-bold text-amber-400">[鱗的皮膚]</span>
                    防護點 <span class="text-emerald-400 font-semibold">+1</span>。
                </div>

                <div>
                    <span class="font-bold text-amber-400">[尾巴武器]</span>
                    能將尾巴作為武器使用。
                </div>

                <div>
                    <span class="font-bold text-sky-400">[劍之加護／風之翼]</span>
                    補助動作宣言，使用背上的翅膀一天可飛行合計 1 分鐘（6 輪，可分次使用）。飛行速度最快與通常移動相同，飛行期間近接命中與迴避
                    <span class="text-emerald-400 font-semibold">+1</span>
                    （運送其他角色或貨物時，總重量需在 200kg 以內）。

                    <ul class="list-disc list-inside text-zinc-400 mt-1.5 space-y-1 pl-1">
                        <li>
                            <span class="text-zinc-300 font-semibold">Lv2（冒險等級 6 以上）：</span>
                            飛行時可使用「全力移動」。
                        </li>
                        <li>
                            <span class="text-zinc-300 font-semibold">Lv3（冒險等級 11 以上）：</span>
                            一天可飛行合計時間延長至
                            <span class="text-emerald-400 font-semibold">2 分鐘</span>。
                        </li>
                    </ul>
                </div>

            </div>
        </div>
    </div>

    <!-- 出身背景對照表 -->
    <div class="mt-3 pt-3 border-t border-zinc-800/80">
        <h3 class="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">
            出身背景對照表
        </h3>

        <!-- 規則書 II -->
        <div class="mb-4">
            <div class="flex items-center gap-2 mb-2">
                <span class="text-xs font-bold text-amber-400">規則書 II</span>
                <div class="flex-1 border-t border-zinc-800"></div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead class="bg-zinc-950/70 text-zinc-400 border-b border-zinc-700">
                        <tr>
                            <th class="py-2 px-2">2d</th>
                            <th class="py-2 px-2">出身</th>
                            <th class="py-2 px-2">初始技能</th>
                            <th class="py-2 px-1 text-center">技</th>
                            <th class="py-2 px-1 text-center">體</th>
                            <th class="py-2 px-1 text-center">心</th>
                            <th class="py-2 px-2 text-right">初始經驗</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 text-zinc-300">
                        <tr>
                            <td class="py-1.5 px-2">2~3</td>
                            <td class="py-1.5 px-2 font-medium text-white">遊俠</td>
                            <td class="py-1.5 px-2">遊俠</td>
                            <td class="py-1.5 px-1 text-center">6</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-1 text-center">7</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">4~5</td>
                            <td class="py-1.5 px-2 font-medium text-white">拳鬥士</td>
                            <td class="py-1.5 px-2">拳鬥士</td>
                            <td class="py-1.5 px-1 text-center">6</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-1 text-center">6</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">6~8</td>
                            <td class="py-1.5 px-2 font-medium text-white">戰士</td>
                            <td class="py-1.5 px-2">戰士</td>
                            <td class="py-1.5 px-1 text-center">5</td>
                            <td class="py-1.5 px-1 text-center">14</td>
                            <td class="py-1.5 px-1 text-center">6</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">9~10</td>
                            <td class="py-1.5 px-2 font-medium text-white">商人</td>
                            <td class="py-1.5 px-2">學者</td>
                            <td class="py-1.5 px-1 text-center">5</td>
                            <td class="py-1.5 px-1 text-center">11</td>
                            <td class="py-1.5 px-1 text-center">9</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">11~12</td>
                            <td class="py-1.5 px-2 font-medium text-white">神官</td>
                            <td class="py-1.5 px-2">神聖魔法</td>
                            <td class="py-1.5 px-1 text-center">4</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-1 text-center">8</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">2~4</td>
                            <td class="py-1.5 px-2 font-medium text-white">射手</td>
                            <td class="py-1.5 px-2">射手</td>
                            <td class="py-1.5 px-1 text-center">7</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-1 text-center">6</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">5~6</td>
                            <td class="py-1.5 px-2 font-medium text-white">輕戰士</td>
                            <td class="py-1.5 px-2">輕戰士</td>
                            <td class="py-1.5 px-1 text-center">6</td>
                            <td class="py-1.5 px-1 text-center">11</td>
                            <td class="py-1.5 px-1 text-center">8</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">7</td>
                            <td class="py-1.5 px-2 font-medium text-white">練體士</td>
                            <td class="py-1.5 px-2">練技</td>
                            <td class="py-1.5 px-1 text-center">5</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-1 text-center">8</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">8~9</td>
                            <td class="py-1.5 px-2 font-medium text-white">魔法使</td>
                            <td class="py-1.5 px-2">操靈魔法 or 真語魔法</td>
                            <td class="py-1.5 px-1 text-center">4</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-1 text-center">9</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">10~12</td>
                            <td class="py-1.5 px-2 font-medium text-white">妖精使</td>
                            <td class="py-1.5 px-2">妖精魔法</td>
                            <td class="py-1.5 px-1 text-center">3</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-1 text-center">10</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- 擴充規則 -->
        <div>
            <div class="flex items-center gap-2 mb-2">
                <span class="text-xs font-bold text-sky-400">擴充規則</span>
                <div class="flex-1 border-t border-zinc-800"></div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead class="bg-zinc-950/70 text-zinc-400 border-b border-zinc-700">
                        <tr>
                            <th class="py-2 px-2">2d</th>
                            <th class="py-2 px-2">出身</th>
                            <th class="py-2 px-2">初始技能</th>
                            <th class="py-2 px-1 text-center">技</th>
                            <th class="py-2 px-1 text-center">體</th>
                            <th class="py-2 px-1 text-center">心</th>
                            <th class="py-2 px-2 text-right">初始經驗</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 text-zinc-300">
                        <tr>
                            <td class="py-1.5 px-2 text-zinc-500">－</td>
                            <td class="py-1.5 px-2 font-medium text-white">魔神使</td>
                            <td class="py-1.5 px-2">召異魔法</td>
                            <td class="py-1.5 px-1 text-center">5</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-1 text-center">8</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2 text-zinc-500">－</td>
                            <td class="py-1.5 px-2 font-medium text-white">森羅導師</td>
                            <td class="py-1.5 px-2">德魯伊</td>
                            <td class="py-1.5 px-1 text-center">4</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-1 text-center">9</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2 text-zinc-500">－</td>
                            <td class="py-1.5 px-2 font-medium text-white">騎手</td>
                            <td class="py-1.5 px-2">騎手</td>
                            <td class="py-1.5 px-1 text-center">6</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-1 text-center">6</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2 text-zinc-500">－</td>
                            <td class="py-1.5 px-2 font-medium text-white">煉金術師</td>
                            <td class="py-1.5 px-2">賦術</td>
                            <td class="py-1.5 px-1 text-center">5</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-1 text-center">7</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2 text-zinc-500">－</td>
                            <td class="py-1.5 px-2 font-medium text-white">軍師</td>
                            <td class="py-1.5 px-2">－</td>
                            <td class="py-1.5 px-1 text-center">5</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-1 text-center">8</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2 text-zinc-500">－</td>
                            <td class="py-1.5 px-2 font-medium text-white">天地使</td>
                            <td class="py-1.5 px-2">－</td>
                            <td class="py-1.5 px-1 text-center">4</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-1 text-center">8</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2 text-zinc-500">－</td>
                            <td class="py-1.5 px-2 font-medium text-white">舞者</td>
                            <td class="py-1.5 px-2">舞鬥士</td>
                            <td class="py-1.5 px-1 text-center">6</td>
                            <td class="py-1.5 px-1 text-center">14</td>
                            <td class="py-1.5 px-1 text-center">5</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>

<!-- 草原妖精 (Grassrunner) 卡片 -->
<div id="race-grassrunner" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">
    <div>
        <!-- 標題 -->
        <div class="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3">
            <div>
                <div class="flex items-center gap-2 mb-1">
                    <span class="px-2 py-0.5 text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded">人族</span>
                    <h2 class="text-xl font-bold text-white">
                        草原妖精
                        <span class="text-sm font-normal text-zinc-400">グラスランナー / Grassrunner</span>
                    </h2>
                </div>
                <p class="text-xs text-zinc-400 mt-0.5">
                    成人：15 歲｜壽命：約 200 歲
                </p>
            </div>
            <span class="px-2.5 py-1 text-xs font-semibold bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-full">
                穢れ：0
            </span>
        </div>

        <!-- 種族描述 -->
        <p class="text-sm text-zinc-300 leading-relaxed mb-4">
            旅行在草原上的小小人族，樂天而且喜歡漫無目的流浪的種族。不知道為什麼，草原妖精擁有不會對瑪那產生反應的體質，也因此對魔法沒有興趣。是個來源與出生都是一團謎的種族（也有來自異世界的說法）；15 歲時肉體就算成熟，據說壽命約 200 年，不過很多草原妖精因為好奇心而死於非命。
        </p>

        <!-- 基本資訊 -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs mb-4 bg-zinc-950/60 p-3 rounded-lg border border-zinc-800/80">
            <div>
                <span class="text-zinc-400">初始習得語言：</span>
                <span class="text-zinc-200">草原妖精語及交易共通語的會話與閱讀</span>
            </div>
            <div>
                <span class="text-zinc-400">不能選擇的技能：</span>
                <span class="text-zinc-200">無限制（但習得魔法亦無 MP 額度）</span>
            </div>
            <div>
                <span class="text-zinc-400">種族分類：</span>
                <span class="text-zinc-200">人族</span>
            </div>
        </div>

        <!-- 種族能力值骰點 -->
        <div class="mb-4">
            <h3 class="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                種族能力值骰點
            </h3>
            <div class="grid grid-cols-6 gap-1 text-center text-xs bg-zinc-950/60 p-2 rounded-lg border border-zinc-800/80">
                <div class="border-r border-zinc-800">
                    <div class="text-zinc-500 text-[10px]">技 A（器用）</div>
                    <div class="font-bold text-white mt-0.5">2d</div>
                </div>
                <div class="border-r border-zinc-800">
                    <div class="text-zinc-500 text-[10px]">技 B（敏捷）</div>
                    <div class="font-bold text-white mt-0.5">2d</div>
                </div>
                <div class="border-r border-zinc-800">
                    <div class="text-zinc-500 text-[10px]">體 C（筋力）</div>
                    <div class="font-bold text-white mt-0.5">1d</div>
                </div>
                <div class="border-r border-zinc-800">
                    <div class="text-zinc-500 text-[10px]">體 D（生命）</div>
                    <div class="font-bold text-white mt-0.5">2d+6</div>
                </div>
                <div class="border-r border-zinc-800">
                    <div class="text-zinc-500 text-[10px]">心 E（智力）</div>
                    <div class="font-bold text-white mt-0.5">1d</div>
                </div>
                <div>
                    <div class="text-zinc-500 text-[10px]">心 F（精神）</div>
                    <div class="font-bold text-white mt-0.5">2d+6</div>
                </div>
            </div>
        </div>

        <!-- 種族特徵 -->
        <div class="mb-3">
            <h3 class="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                種族特徵
            </h3>
            <div class="space-y-2 text-xs text-zinc-300 bg-zinc-950/40 p-3 rounded-lg border border-zinc-800/60">

                <div>
                    <span class="font-bold text-lime-400">[瑪那絕緣]</span>
                    沒有 MP，就算習得魔法也不會獲得 MP（可使用魔晶石）；另外如果精神抵抗成功，一律變為「消滅」。
                </div>

                <div>
                    <span class="font-bold text-lime-400">[與蟲或植物溝通]</span>
                    並不能夠與昆蟲或植物對話，溝通程度大概是昆蟲或植物會告知危險，或者能夠感受到昆蟲或植物的不安。
                </div>

                <div class="pt-2 border-t border-zinc-800/60 space-y-1.5">
                    <div>
                        <span class="font-bold text-lime-400">[瑪那絕緣 Lv2]</span>
                        <span class="text-zinc-400">（冒險者等級 6 以上）</span>
                        一天一次，可使用主動作嘗試破除魔法（射程：接觸、對象：魔法），以「冒險者等級 + 精神力加值」為基礎值進行判定，目標值為該魔法的行使值，只要高於行使值便可以破除。
                    </div>

                    <div>
                        <span class="font-bold text-lime-400">[瑪那絕緣 Lv3]</span>
                        <span class="text-zinc-400">（冒險者等級 11 以上）</span>
                        難以被魔法知覺感知。和「知覺：魔法」的角色戰鬥時，命中、迴避 +1，隱密判定也 +1。
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- 出身背景對照表 -->
    <div class="mt-3 pt-3 border-t border-zinc-800/80">
        <h3 class="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">
            出身背景對照表
        </h3>

        <!-- 規則書 II：A 表 -->
        <div class="mb-4">
            <div class="flex items-center gap-2 mb-2">
                <span class="text-xs font-bold text-amber-400">規則書 II－A 表出身</span>
                <div class="flex-1 border-t border-zinc-800"></div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead class="bg-zinc-950/70 text-zinc-400 border-b border-zinc-700">
                        <tr>
                            <th class="py-2 px-2">2d</th>
                            <th class="py-2 px-2">出身</th>
                            <th class="py-2 px-2">初始技能</th>
                            <th class="py-2 px-1 text-center">技</th>
                            <th class="py-2 px-1 text-center">體</th>
                            <th class="py-2 px-1 text-center">心</th>
                            <th class="py-2 px-2 text-right">初始經驗</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 text-zinc-300">
                        <tr>
                            <td class="py-1.5 px-2">2~4</td>
                            <td class="py-1.5 px-2 font-medium text-white">盜賊</td>
                            <td class="py-1.5 px-2">斥侯</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-1 text-center">0</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">5~6</td>
                            <td class="py-1.5 px-2 font-medium text-white">輕戰士</td>
                            <td class="py-1.5 px-2">輕戰士</td>
                            <td class="py-1.5 px-1 text-center">14</td>
                            <td class="py-1.5 px-1 text-center">1</td>
                            <td class="py-1.5 px-1 text-center">10</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">7</td>
                            <td class="py-1.5 px-2 font-medium text-white">遊俠</td>
                            <td class="py-1.5 px-2">遊俠</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-1 text-center">1</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">8~9</td>
                            <td class="py-1.5 px-2 font-medium text-white">射手</td>
                            <td class="py-1.5 px-2">射手</td>
                            <td class="py-1.5 px-1 text-center">14</td>
                            <td class="py-1.5 px-1 text-center">0</td>
                            <td class="py-1.5 px-1 text-center">11</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">10~12</td>
                            <td class="py-1.5 px-2 font-medium text-white">嗜好家</td>
                            <td class="py-1.5 px-2">學者 or 咒歌</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-1 text-center">0</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- 規則書 II：B 表 -->
        <div class="mb-4">
            <div class="flex items-center gap-2 mb-2">
                <span class="text-xs font-bold text-amber-400">規則書 II－B 表出身</span>
                <div class="flex-1 border-t border-zinc-800"></div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead class="bg-zinc-950/70 text-zinc-400 border-b border-zinc-700">
                        <tr>
                            <th class="py-2 px-2">2d</th>
                            <th class="py-2 px-2">出身</th>
                            <th class="py-2 px-2">初始技能</th>
                            <th class="py-2 px-1 text-center">技</th>
                            <th class="py-2 px-1 text-center">體</th>
                            <th class="py-2 px-1 text-center">心</th>
                            <th class="py-2 px-2 text-right">初始經驗</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 text-zinc-300">
                        <tr>
                            <td class="py-1.5 px-2">2~4</td>
                            <td class="py-1.5 px-2 font-medium text-white">學者</td>
                            <td class="py-1.5 px-2">學者</td>
                            <td class="py-1.5 px-1 text-center">11</td>
                            <td class="py-1.5 px-1 text-center">1</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">5~6</td>
                            <td class="py-1.5 px-2 font-medium text-white">拳鬥士</td>
                            <td class="py-1.5 px-2">拳鬥士</td>
                            <td class="py-1.5 px-1 text-center">14</td>
                            <td class="py-1.5 px-1 text-center">2</td>
                            <td class="py-1.5 px-1 text-center">9</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">7</td>
                            <td class="py-1.5 px-2 font-medium text-white">旅人</td>
                            <td class="py-1.5 px-2">無</td>
                            <td class="py-1.5 px-1 text-center">11</td>
                            <td class="py-1.5 px-1 text-center">2</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-2 text-right">3000</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">8~9</td>
                            <td class="py-1.5 px-2 font-medium text-white">密偵</td>
                            <td class="py-1.5 px-2">輕戰士 &amp; 斥侯</td>
                            <td class="py-1.5 px-1 text-center">15</td>
                            <td class="py-1.5 px-1 text-center">0</td>
                            <td class="py-1.5 px-1 text-center">10</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2">10~12</td>
                            <td class="py-1.5 px-2 font-medium text-white">吟遊詩人</td>
                            <td class="py-1.5 px-2">咒歌</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-1 text-center">0</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- 擴充出身 -->
        <div>
            <div class="flex items-center gap-2 mb-2">
                <span class="text-xs font-bold text-sky-400">擴充出身</span>
                <div class="flex-1 border-t border-zinc-800"></div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead class="bg-zinc-950/70 text-zinc-400 border-b border-zinc-700">
                        <tr>
                            <th class="py-2 px-2">2d</th>
                            <th class="py-2 px-2">出身</th>
                            <th class="py-2 px-2">初始技能</th>
                            <th class="py-2 px-1 text-center">技</th>
                            <th class="py-2 px-1 text-center">體</th>
                            <th class="py-2 px-1 text-center">心</th>
                            <th class="py-2 px-2 text-right">初始經驗</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 text-zinc-300">
                        <tr>
                            <td class="py-1.5 px-2 text-zinc-500">－</td>
                            <td class="py-1.5 px-2 font-medium text-white">騎手</td>
                            <td class="py-1.5 px-2">騎手</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-1 text-center">1</td>
                            <td class="py-1.5 px-1 text-center">11</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2 text-zinc-500">－</td>
                            <td class="py-1.5 px-2 font-medium text-white">煉金術師</td>
                            <td class="py-1.5 px-2">賦術</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-1 text-center">0</td>
                            <td class="py-1.5 px-1 text-center">12</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2 text-zinc-500">－</td>
                            <td class="py-1.5 px-2 font-medium text-white">軍師</td>
                            <td class="py-1.5 px-2">軍師技能</td>
                            <td class="py-1.5 px-1 text-center">11</td>
                            <td class="py-1.5 px-1 text-center">1</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-2 text-right">2500</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2 text-zinc-500">－</td>
                            <td class="py-1.5 px-2 font-medium text-white">天地使</td>
                            <td class="py-1.5 px-2">天地使技能</td>
                            <td class="py-1.5 px-1 text-center">11</td>
                            <td class="py-1.5 px-1 text-center">1</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                        <tr>
                            <td class="py-1.5 px-2 text-zinc-500">－</td>
                            <td class="py-1.5 px-2 font-medium text-white">舞者</td>
                            <td class="py-1.5 px-2">舞鬥士</td>
                            <td class="py-1.5 px-1 text-center">13</td>
                            <td class="py-1.5 px-1 text-center">1</td>
                            <td class="py-1.5 px-1 text-center">11</td>
                            <td class="py-1.5 px-2 text-right">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>

<!-- 樹精靈 (Dryad-kin) 卡片 -->
<div id="race-dryad-kin" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">

    <!-- 種族標題與基本資訊 -->
    <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
        <div class="flex items-center gap-2">
            <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
            <h3 class="text-lg font-bold text-amber-400">
                樹精靈 <span class="text-xs text-zinc-500 font-normal font-mono">(Dryad-kin)</span>
            </h3>
        </div>
        <div class="text-xs text-zinc-400 flex items-center gap-3">
            <span>污穢度：<strong class="text-amber-400">0</strong></span>
            <span>壽命：<strong class="text-zinc-200">短命種 10 年 / 長命種 300 年</strong></span>
        </div>
    </div>

    <!-- 種族背景簡介 -->
    <p class="text-sm text-zinc-300 leading-relaxed bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/80">
        在拉克希雅世界也非常少見，是由植物變為人族的種族。外表與人類相同，但在頭、肩膀、手腕等地方可以明顯看到開有 1～數朵花，隨著感情起伏開花或萎蔫。內部為單純的植物構造，生命力與耐力相當優秀，不需要睡眠並以種子方式繁衍。短命種種下一週可長為幼兒、半年成人（壽命約 10 年）；長命種 1 年成幼兒、20 歲成人（壽命約 300 年）。
    </p>

    <!-- 基本屬性、限制技能與語言 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">

        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-language mr-1"></i>初始習得語言
            </span>
            <p class="text-zinc-300">妖精語的會話及交易共通語的「會話語」與「閱讀」</p>
        </div>

        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-ban mr-1"></i>限制技能
            </span>
            <p class="text-zinc-300">無限制</p>
        </div>

        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-dice mr-1"></i>種族能力值
            </span>
            <div class="grid grid-cols-6 gap-1 text-center font-mono mt-2">
                <div class="bg-zinc-900 rounded p-1">
                    <span class="text-zinc-500 block">A</span>
                    <span class="text-cyan-300 font-bold">1d</span>
                </div>
                <div class="bg-zinc-900 rounded p-1">
                    <span class="text-zinc-500 block">B</span>
                    <span class="text-cyan-300 font-bold">1d</span>
                </div>
                <div class="bg-zinc-900 rounded p-1">
                    <span class="text-zinc-500 block">C</span>
                    <span class="text-cyan-300 font-bold">1d</span>
                </div>
                <div class="bg-zinc-900 rounded p-1">
                    <span class="text-zinc-500 block">D</span>
                    <span class="text-cyan-300 font-bold">2d+6</span>
                </div>
                <div class="bg-zinc-900 rounded p-1">
                    <span class="text-zinc-500 block">E</span>
                    <span class="text-cyan-300 font-bold">1d</span>
                </div>
                <div class="bg-zinc-900 rounded p-1">
                    <span class="text-zinc-500 block">F</span>
                    <span class="text-cyan-300 font-bold">1d</span>
                </div>
            </div>
        </div>
    </div>

    <!-- 種族特徵 -->
    <div class="bg-zinc-950 p-4 rounded-lg border border-teal-500/30 space-y-3 text-xs">
        <div class="space-y-1">
            <h4 class="font-bold text-teal-300 text-sm flex items-center">
                <i class="fa-solid fa-seedling mr-1.5"></i>［旺盛的生命力］
            </h4>
            <p class="text-zinc-300 leading-relaxed">
                不須睡眠也不會影響行動，能夠一生不睡眠持續活動。一到 1 天的開始（6 點），自動回復 20% HP（無條件捨去），MP 回到最大值（可以睡眠，但不會獲得回復效果）。
            </p>

            <div class="pt-2 border-t border-zinc-800/60 space-y-1.5 text-zinc-400">
                <p>
                    <strong class="text-teal-400 font-medium">［旺盛的生命力 LV2］（冒險者等級 6 以上）：</strong>
                    在自然環境（《I》P108）下，只要是陽光照射得到的狀況，生命抵抗、生死判定 +4。
                </p>
                <p>
                    <strong class="text-teal-400 font-medium">［旺盛的生命力 LV3］（冒險者等級 11 以上）：</strong>
                    1 天 18 點，自動回復 20% HP（無條件捨去），MP 回到最大值。
                </p>
            </div>
        </div>
    </div>

    <!-- 出身背景對照表 -->
    <div class="space-y-3">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>樹精靈出身背景對照表</span>
            <span class="text-[10px] text-zinc-500 font-normal">規則書 II / 擴充</span>
        </h4>

        <!-- A 表 -->
        <div class="space-y-2">
            <h5 class="text-xs font-bold text-zinc-400">規則書 II・A 表出身</h5>
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">神官</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">神聖魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">13</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">妖精使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">妖精魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">14</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">真語魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">15</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">操靈術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">操靈魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">16</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- B 表 -->
        <div class="space-y-2">
            <h5 class="text-xs font-bold text-zinc-400">規則書 II・B 表出身</h5>
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">11</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔導師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">操靈 &amp; 真語魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">16</td>
                            <td class="p-2 text-right text-amber-400 font-bold">1000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">吟遊詩人</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">咒歌</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">15</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">練體士</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">練技</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">11</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- 擴充出身 -->
        <div class="space-y-2">
            <h5 class="text-xs font-bold text-zinc-400">擴充出身</h5>
            <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table class="w-full text-left text-xs text-zinc-300">
                    <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                        <tr>
                            <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                            <th class="p-2 border-r border-zinc-800">出身</th>
                            <th class="p-2 border-r border-zinc-800">初始技能</th>
                            <th class="p-2 border-r border-zinc-800 text-center">技</th>
                            <th class="p-2 border-r border-zinc-800 text-center">體</th>
                            <th class="p-2 border-r border-zinc-800 text-center">心</th>
                            <th class="p-2 text-right">初始經驗值</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">魔神使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">召異魔法</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">15</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">森羅導師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">德魯伊</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">16</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">煉金術師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">賦術</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">13</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">軍師</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">軍師技能</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">13</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">天地使</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">天地使技能</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                        <tr class="hover:bg-zinc-900/40">
                            <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">舞者</td>
                            <td class="p-2 border-r border-zinc-800 font-sans">舞鬥士</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                            <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                            <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>

<!-- 半魔人 (Demon-hybrid) 卡片 -->
<div id="race-demon-hybrid" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">

    <!-- 種族標題與基本資訊 -->
    <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
        <div class="flex items-center gap-2">
            <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
            <h3 class="text-lg font-bold text-amber-400">
                半魔人 <span class="text-xs text-zinc-500 font-normal font-mono">(Demon-hybrid)</span>
            </h3>
        </div>
        <div class="text-xs text-zinc-400 flex items-center gap-3">
            <span>污穢度：<strong class="text-amber-400">0</strong></span>
            <span>壽命：<strong class="text-zinc-200">約 50 歲（15 歲成人，可假死停滯）</strong></span>
        </div>
    </div>

    <!-- 種族背景簡介 -->
    <p class="text-sm text-zinc-300 leading-relaxed bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/80">
        半魔人，主要出現在阿魯符雷姆大陸的北方。是在魔法文明時代用魔法將人類和魔物融合的人造種族，使命是守護奈落之牆。擁有強健的肉體，金屬色系的頭髮以及寶石色的眼睛。此外由體內的瑪那結晶化的寶玉會出現在額頭、胸口、手指甲…等地方（有個體差異）。在 15 歲成人，壽命約 50 年，但可以憑自我意識進入假死狀態，期間不會變老。要從假死狀態甦醒須由他人對寶玉注入 20 點 MP。
    </p>

    <!-- 基本屬性、限制技能與語言 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-language mr-1"></i>初始習得語言
            </span>
            <p class="text-zinc-300">魔神語的會話及交易共通語的「會話語」與「閱讀」</p>
        </div>

        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-ban mr-1"></i>限制技能
            </span>
            <p class="text-zinc-300">無限制</p>
        </div>

        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-dice mr-1"></i>種族能力值
            </span>
            <div class="grid grid-cols-6 gap-1 text-center font-mono mt-2">
                <div class="bg-zinc-900 rounded p-1"><span class="text-zinc-500 block">A</span><span class="text-cyan-300 font-bold">2d</span></div>
                <div class="bg-zinc-900 rounded p-1"><span class="text-zinc-500 block">B</span><span class="text-cyan-300 font-bold">2d</span></div>
                <div class="bg-zinc-900 rounded p-1"><span class="text-zinc-500 block">C</span><span class="text-cyan-300 font-bold">1d</span></div>
                <div class="bg-zinc-900 rounded p-1"><span class="text-zinc-500 block">D</span><span class="text-cyan-300 font-bold">1d+3</span></div>
                <div class="bg-zinc-900 rounded p-1"><span class="text-zinc-500 block">E</span><span class="text-cyan-300 font-bold">2d</span></div>
                <div class="bg-zinc-900 rounded p-1"><span class="text-zinc-500 block">F</span><span class="text-cyan-300 font-bold">2d+3</span></div>
            </div>
        </div>
    </div>

    <!-- 種族特徵 -->
    <div class="bg-zinc-950 p-4 rounded-lg border border-indigo-500/30 space-y-3 text-xs">
        <div class="space-y-1">
            <h4 class="font-bold text-indigo-300 text-sm flex items-center">
                <i class="fa-solid fa-link mr-1.5"></i>［心靈相通］
            </h4>
            <p class="text-zinc-300 leading-relaxed">
                可指定 10m 以內、可看見對方，且相互瞭解的任一角色互通思考。不需擁有共通語言，但花費時間和一般對話相同。不可同時對複數對象使用，對象的指定和交換可由輔助動作進行。對動物或幻獸的騎獸使用，除了上述效果外，可鼓舞騎獸，使該騎獸（複數部位全體適用）命中和迴避 +1。鼓舞的效果為連續 1 分（6 回合）期間有效，每 6 小時可用 1 次。
            </p>

            <div class="pt-2 border-t border-zinc-800/60 space-y-1.5 text-zinc-400">
                <p>
                    <strong class="text-indigo-400 font-medium">［心靈相通 LV2］（冒險者等級 6 以上）：</strong>
                    對象可指定 30m 以內的角色。
                </p>
                <p>
                    <strong class="text-indigo-400 font-medium">［心靈相通 LV3］（冒險者等級 11 以上）：</strong>
                    對騎獸的鼓舞效果再 +1（共 +2）。
                </p>
            </div>
        </div>
    </div>

    <!-- A 表出身 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>半魔人出身背景對照表</span>
            <span class="text-[10px] text-zinc-500 font-normal">規則書 III・A 表</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">騎藝</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">13</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">戰士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">戰士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">神官</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">神聖魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔法使</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">真語魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- B 表出身 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>半魔人出身背景對照表</span>
            <span class="text-[10px] text-zinc-500 font-normal">規則書 III・B 表</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">密偵</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">斥侯</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔法戰士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">戰士 &amp; 真語魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                        <td class="p-2 text-right text-amber-400 font-bold">1000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">妖精使</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">妖精魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">學者</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">學者</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- 擴充出身 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>半魔人擴充出身</span>
            <span class="text-[10px] text-zinc-500 font-normal">擴充</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔神使</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">召異魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">森羅導師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">德魯伊（森羅魔法）</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">煉金術師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">賦術</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">軍師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">軍師技能</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">天地使</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">天地使技能</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">8</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">舞者</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">舞鬥士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">13</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</div>
<!-- 矮精靈 (Leprechaun) 卡片 -->
<div id="race-leprechaun" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">

    <!-- 種族標題與基本資訊 -->
    <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
        <div class="flex items-center gap-2">
            <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
            <h3 class="text-lg font-bold text-amber-400">
                矮精靈 <span class="text-xs text-zinc-500 font-normal font-mono">(Leprechaun)</span>
            </h3>
        </div>
        <div class="text-xs text-zinc-400 flex items-center gap-3">
            <span>污穢度：<strong class="text-amber-400">0</strong></span>
            <span>壽命：<strong class="text-zinc-200">約 200 歲（15 歲成人）</strong></span>
        </div>
    </div>

    <!-- 種族背景簡介 -->
    <p class="text-sm text-zinc-300 leading-relaxed bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/80">
        矮精靈是身高約 130cm 左右，個子嬌小的種族。雖然確認在古代魔法文明時代就已經存在，但依舊無法得知其源自何處。有著毛茸茸的大耳朵為特徵，大多數男性還留有濃密的鬍鬚，經常在地下或魔動機文明遺跡等地以個人或家族單位定居；在魔動機文明時代對其發展有所貢獻，讓人見識到在使用道具與魔動機術上有著優秀的才能。此外還有著能隱藏姿態的能力，盡可能避免在外人前出現，雖然大多數不與他人接觸、隱藏起來生活著，但其中也有在不為人知的情況下提供幫助，又或者是惡作劇的人。
    </p>

    <!-- 基本屬性、限制技能與語言 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-language mr-1"></i>初始習得語言
            </span>
            <p class="text-zinc-300">魔動機文明語及交易共通語的「會話語」與「閱讀」</p>
        </div>

        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-ban mr-1"></i>限制技能
            </span>
            <p class="text-zinc-300">無限制</p>
        </div>

        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-dice mr-1"></i>種族能力值
            </span>
            <div class="grid grid-cols-6 gap-1 text-center font-mono mt-2">
                <div class="bg-zinc-900 rounded p-1"><span class="text-zinc-500 block">A</span><span class="text-cyan-300 font-bold">2d</span></div>
                <div class="bg-zinc-900 rounded p-1"><span class="text-zinc-500 block">B</span><span class="text-cyan-300 font-bold">1d</span></div>
                <div class="bg-zinc-900 rounded p-1"><span class="text-zinc-500 block">C</span><span class="text-cyan-300 font-bold">2d</span></div>
                <div class="bg-zinc-900 rounded p-1"><span class="text-zinc-500 block">D</span><span class="text-cyan-300 font-bold">2d</span></div>
                <div class="bg-zinc-900 rounded p-1"><span class="text-zinc-500 block">E</span><span class="text-cyan-300 font-bold">2d</span></div>
                <div class="bg-zinc-900 rounded p-1"><span class="text-zinc-500 block">F</span><span class="text-cyan-300 font-bold">2d</span></div>
            </div>
        </div>
    </div>

    <!-- 種族特徵 -->
    <div class="bg-zinc-950 p-4 rounded-lg border border-amber-500/30 space-y-3 text-xs">
        <div class="space-y-1">
            <h4 class="font-bold text-amber-300 text-sm flex items-center">
                <i class="fa-solid fa-ghost mr-1.5"></i>［夜視］、［無形之手］與［隱形高手］
            </h4>

            <p class="text-zinc-300 leading-relaxed">
                <strong class="text-amber-300">［夜視］：</strong>
                在黑暗中視物如白天一樣。
            </p>

            <p class="text-zinc-300 leading-relaxed">
                <strong class="text-amber-300">［無形之手］：</strong>
                裝飾品的裝備欄的「其他」欄位會被視為有 2 個。
            </p>

            <p class="text-zinc-300 leading-relaxed">
                <strong class="text-amber-300">［隱形高手］：</strong>
                消耗 5MP，以主動作消失，效果與【自我隱匿術】視為相同（目標：術者／射程／形狀：術者／—／時間：1 小時）。術者對於以「五感」「機械」「魔法」作為知覺者會成為透明，同時聲音與味道也會感知不到；只有在直接接觸的場合，才會對術者的存在有所知覺，【瑪那偵測】之類能探知到瑪那或魔力的魔法與道具等也能感知到。術者在進行「限制移動」以外的移動，或是進行伴隨行為判定的任何主動作時，此魔法的效果會立刻消失。
            </p>

            <div class="pt-2 border-t border-zinc-800/60 space-y-1.5 text-zinc-400">
                <p>
                    <strong class="text-amber-400 font-medium">［無形之手 LV2］（冒險者等級 6 以上）：</strong>
                    裝飾品的裝備欄的「其他」欄位再 +1（合計 3）。
                </p>
                <p>
                    <strong class="text-amber-400 font-medium">［無形之手 LV3］（冒險者等級 11 以上）：</strong>
                    裝飾品的交換 1 回合 1 次以輔助動作執行。
                </p>
            </div>
        </div>
    </div>

    <!-- A 表出身 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>矮精靈出身背景對照表</span>
            <span class="text-[10px] text-zinc-500 font-normal">規則書 III・A 表</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">13</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">密偵</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">斥侯</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">14</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">妖精使</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">妖精魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">煉金術師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">賦術</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- B 表出身 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>矮精靈出身背景對照表</span>
            <span class="text-[10px] text-zinc-500 font-normal">規則書 III・B 表</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">嗜好家</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">學者 &amp; 咒歌</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">13</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔動機師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔動機術</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">神官</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">神聖魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔導師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">真語 or 操靈魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">3</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- 擴充出身 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>矮精靈擴充出身</span>
            <span class="text-[10px] text-zinc-500 font-normal">擴充</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔神使</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">召異魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">森羅導師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">德魯伊（森羅魔法）</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">13</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">4</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">天地使</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">天地使技能</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">煉金術師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">賦術</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">14</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-zinc-500">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">舞者</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">舞鬥士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">13</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</div>
<!-- 血族 (Arv) -->
<div id="race-arv" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">

    <!-- 種族標題 -->
    <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
        <div class="flex items-center gap-2">
            <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
            <h3 class="text-lg font-bold text-amber-400">
                血族 <span class="text-xs text-zinc-500 font-normal font-mono">(Arv / アルヴ)</span>
            </h3>
        </div>
        <div class="text-xs text-zinc-400 flex items-center gap-3">
            <span>污穢度：<strong class="text-pink-400">1</strong></span>
            <span>壽命：<strong class="text-zinc-200">約 250 歲（15 歲成人）</strong></span>
        </div>
    </div>

    <!-- 種族背景 -->
    <p class="text-sm text-zinc-300 leading-relaxed bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/80">
        以阿魯符雷姆大陸的北方為中心，在各地生活的稀少種族。外觀的特徵是有如蠟一般蒼白的皮膚，以及漆黑的眼球，瞳孔多為赤紅或是金色。身高與人類接近，多有纖細的身材，智力高但體力差。因為這樣的外觀並且因為靈魂已有污穢，以及其生態上的習性，因此常被誤認為蠻族，備受迫害因此極力遠離人煙，也因此為極為少見的種族。血族可以從接觸的對象吸收瑪那，此外為了生存必須每一周從他種族（限定蠻族或人族）吸取瑪那，因此完全與他種族斷絕聯繫是極為困難的。因為這樣的種族特徵時常被誤會為蠻族，多數人會隱藏身影躲起來隱居。據說血族是受到星神的引導從吸血鬼轉生的，也因此多信仰星神。此外 15 歲為成人，壽命 250 年左右。
    </p>

    <!-- 基本資料 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-language mr-1"></i>初始習得語言
            </span>
            <p class="text-zinc-300">地方語及交易共通語的「會話語」與「閱讀」</p>
        </div>
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-ban mr-1"></i>限制技能
            </span>
            <p class="text-zinc-300">無限制</p>
        </div>
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-layer-group mr-1"></i>種族分類
            </span>
            <p class="text-zinc-300">人族</p>
        </div>
    </div>

    <!-- 種族能力值 -->
    <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2">
        <h4 class="text-xs font-bold text-amber-400">
            <i class="fa-solid fa-dice mr-1"></i>種族能力值
        </h4>
        <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono">
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-zinc-500">A</div>
                <div class="text-cyan-300 font-bold">1d</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-zinc-500">B</div>
                <div class="text-cyan-300 font-bold">1d+3</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-zinc-500">C</div>
                <div class="text-cyan-300 font-bold">2d+3</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-zinc-500">D</div>
                <div class="text-cyan-300 font-bold">2d</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-zinc-500">E</div>
                <div class="text-cyan-300 font-bold">1d+6</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-zinc-500">F</div>
                <div class="text-cyan-300 font-bold">1d</div>
            </div>
        </div>
    </div>

    <!-- 種族特徵 -->
    <div class="bg-zinc-950 p-4 rounded-lg border border-red-500/30 space-y-3 text-xs">
        <h4 class="font-bold text-red-300 text-sm flex items-center">
            <i class="fa-solid fa-vial-circle-check mr-1.5"></i>種族特徵：［夜視］與［魔力攝取］
        </h4>

        <div class="space-y-2 text-zinc-300 leading-relaxed">
            <p>
                <strong class="text-red-300">［夜視］：</strong>
                在黑暗中視物如白天一樣。
            </p>
            <p>
                <strong class="text-red-300">［魔力攝取］：</strong>
                目標：一體／射程／形狀：接觸／—。吸收對方的瑪納，化為己用。主動作執行，該效果不需判定〔抵抗：必中〕，將對方的 MP 減少〔以使用者的精神力加值 + 使用者的污穢點〕點，並回復使用者的 MP（不可回復高於 MAX MP；該效果無論任何原因都不會減輕）。此外此效果一天最多可執行精神力加值次，且對於不具有 MP 的角色以及〔人族〕〔蠻族〕以外的角色是無效的。
            </p>
            <p>
                <strong class="text-red-300">※ 一周以上未吸收瑪娜的副作用：</strong>
                如果血族的角色一周沒有從其他種族吸收瑪娜的話，所有的技能判定 -4，且 HP 與 MP 無法回復；此狀態下再持續一周的話會衰弱致死，如果在死之前從他種族吸收瑪娜（人族、蠻族限定）的話副作用即刻解除。
            </p>
        </div>

        <div class="pt-2 border-t border-zinc-800/60 space-y-2 text-zinc-400">
            <p>
                <strong class="text-red-400 font-medium">［魔力攝取 LV2］（冒險者等級 6 以上）：</strong>
                目標：一體／射程／形狀：1（10m）／起點指定。
            </p>
            <p>
                <strong class="text-red-400 font-medium">［魔力攝取 LV3］（冒險者等級 11 以上）：</strong>
                目標：一體／射程／形狀：1（10m）／起點指定。將對方的 MP 減少〔以使用者的精神力加值 + 使用者的污穢點 + 2〕點，並回復使用者的 MP。
            </p>
        </div>
    </div>

    <!-- 擴充 A 表 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>血族出身背景對照表（擴充 A 表）</span>
            <span class="text-[10px] text-zinc-500 font-normal">A 表出身</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">密偵</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">斥侯</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔法使</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">真語魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">11</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">神官</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">神聖魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">學者</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">學者</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- 擴充 B 表 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>血族出身背景對照表（擴充 B 表）</span>
            <span class="text-[10px] text-zinc-500 font-normal">B 表與擴充出身</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">13</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">操靈術師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">操靈魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">4</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔神使</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">召異魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔動機師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔動機術</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">軍師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">軍師技能</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">天地使</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">天地使技能</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">－</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">舞者</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">舞鬥士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">13</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</div>


<!-- 守護者 (Spriggan) -->
<div id="race-spriggan" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">

    <!-- 種族標題 -->
    <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
        <div class="flex items-center gap-2">
            <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
            <h3 class="text-lg font-bold text-amber-400">
                守護者 <span class="text-xs text-zinc-500 font-normal font-mono">(Spriggan / スプリガン)</span>
            </h3>
        </div>
        <div class="text-xs text-zinc-400 flex items-center gap-3">
            <span>污穢度：<strong class="text-amber-400">0</strong></span>
            <span>壽命：<strong class="text-zinc-200">約 350 歲</strong></span>
        </div>
    </div>

    <!-- 種族背景 -->
    <p class="text-sm text-zinc-300 leading-relaxed bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/80">
        生活在阿魯符雷姆大陸，古代魔法文明時代的遺跡偶爾可以見到的古老種族，如今數量稀少、幾乎看不到。傳說中原本是巨人族，藉由魔法的力量將污穢去除就是守護者，但這並無可靠性。兒童時期長得非常醜陋，出生 10 年後外表跟普通的人類小孩十分接近，但隨著年紀增長外表卻不會發生改變。古代魔法文明時期作為祕寶的守護者備受重視，到了現代還有不少繼承著當初的命令、持續守護著遺跡。守護者最大的特徵是便生成巨人的能力——平常體型嬌小身手靈活，戰鬥時可以巨人化（3m 左右）發揮優秀的體能，此時防具也會發生變化。此外，因為自身的孩子長相醜陋，有與人類的小孩掉包的惡習，偶爾會發生作為人類而養育卻發現實際上是守護者的情形；由於數量稀少又不常生育，也因此少為人知，壽命 350 年。
    </p>

    <!-- 基本資料 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-language mr-1"></i>初始習得語言
            </span>
            <p class="text-zinc-300">魔法文明語、交易共通語及巨人語的「會話語」與「閱讀」</p>
        </div>
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-ban mr-1"></i>限制技能
            </span>
            <p class="text-zinc-300">無限制</p>
        </div>
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-layer-group mr-1"></i>種族分類
            </span>
            <p class="text-zinc-300">人族</p>
        </div>
    </div>

    <!-- 種族能力值 -->
    <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2">
        <h4 class="text-xs font-bold text-amber-400">
            <i class="fa-solid fa-dice mr-1"></i>種族能力值
        </h4>
        <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono">
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-zinc-500">A</div>
                <div class="text-cyan-300 font-bold">1d</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-zinc-500">B</div>
                <div class="text-cyan-300 font-bold">2d</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-zinc-500">C</div>
                <div class="text-cyan-300 font-bold">1d</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-zinc-500">D</div>
                <div class="text-cyan-300 font-bold">1d</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-zinc-500">E</div>
                <div class="text-cyan-300 font-bold">2d</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-zinc-500">F</div>
                <div class="text-cyan-300 font-bold">1d</div>
            </div>
        </div>
    </div>

    <!-- 種族特徵 -->
    <div class="bg-zinc-950 p-4 rounded-lg border border-stone-500/30 space-y-3 text-xs">
        <h4 class="font-bold text-stone-300 text-sm flex items-center">
            <i class="fa-solid fa-person-arrow-up-from-line mr-1.5"></i>種族特徵：［夜視］與［巨人化］
        </h4>

        <div class="space-y-2 text-zinc-300 leading-relaxed">
            <p>
                <strong class="text-stone-300">［夜視］：</strong>
                在黑暗中視物如白天一樣。
            </p>
            <p>
                <strong class="text-stone-300">［巨人化］：</strong>
                主動作巨人化，巨人型態時敏捷度 -6，筋力和生命力 +12（現有 HP 和上限提升）。此外裝備中的鎧甲會切換成巨人型態用鎧甲（需事先準備），手所持的武器、盾、其他道具會直接繼承。巨人化需要用主動作執行，此外一旦巨人化就無法以自己的意思變回原本的體型，10 分（60 回合）就會回復原體格，HP 也會跟著減少 12。巨人化一天只能執行 2 次。
            </p>
        </div>

        <div class="pt-2 border-t border-zinc-800/60 space-y-2 text-zinc-400">
            <p>
                <strong class="text-stone-400 font-medium">［巨人化 LV2］（冒險者等級 6 以上）：</strong>
                巨人化一天只能執行 3 次，且可以用主動作主動回復體型。
            </p>
            <p>
                <strong class="text-stone-400 font-medium">［巨人化 LV3］（冒險者等級 11 以上）：</strong>
                型態的變化可用輔助動作執行。
            </p>
        </div>
    </div>

    <!-- A 表 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>守護者出身背景對照表（A 表）</span>
            <span class="text-[10px] text-zinc-500 font-normal">A 表出身</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">密偵</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">斥侯</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">6</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">輕戰士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">戰士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">戰士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">拳鬥士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">5</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">遊俠</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- B 表 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>守護者出身背景對照表（B 表）</span>
            <span class="text-[10px] text-zinc-500 font-normal">B 表出身</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">射手</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">13</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">騎手</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">8</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">戰舞士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">舞鬥士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">12</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">6</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">練體士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">練技</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">11</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">7</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">神官</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">神聖魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">10</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">9</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</div>
<!-- 深淵之子 (Abyss-born) -->
<div id="race-abyss-born" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">

    <!-- 標題與基本資訊 -->
    <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
        <div class="flex items-center gap-2">
            <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
            <h3 class="text-lg font-bold text-amber-400">
                深淵之子
                <span class="text-xs text-zinc-500 font-normal font-mono">(Abyss-born / アビスボーン)</span>
            </h3>
        </div>
        <div class="text-xs text-zinc-400 flex items-center gap-3">
            <span>污穢度：<strong class="text-amber-400">0</strong></span>
            <span>壽命：<strong class="text-zinc-200">約 100 歲</strong></span>
        </div>
    </div>

    <!-- 種族背景 -->
    <p class="text-sm text-zinc-300 leading-relaxed">
        在「奈落的魔域」懷孕並出生的新生兒很稀少出現的異端兒（就目前而言只有確認到人類所生出的案例）。體格高大壯碩，身體一部份的皮膚或眼睛會變換為暗紫色，宛如被魔神替換了一部份身體一樣（數值上並無任何影響）；變質的部分以外幾乎和人類無異，可服裝和裝飾隱藏深淵之子的身分。被視為魔神的肉體和人類的胎兒融合而生，但實際情況並不清楚；在阿魯符雷姆大陸魔神是被排斥的存在，因此深淵之子和夢魔一樣備受排擠，大多在出生地的「奈落的魔域」成長到具備一定的自理能力之後就會離開（當然被雙親養育並且帶離的例子也有）。具備戰士和魔法師的適性，相當適合魔法戰士，壽命 100 年。
    </p>

    <!-- 基本資訊 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-language mr-1"></i>初始習得語言
            </span>
            <p class="text-zinc-300">交易共通語及地方語的「會話語」與「閱讀」</p>
        </div>
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-ban mr-1"></i>限制技能
            </span>
            <p class="text-zinc-300">無限制</p>
        </div>
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-dice mr-1"></i>種族能力值
            </span>
            <div class="grid grid-cols-6 gap-1 text-center font-mono">
                <div><span class="text-zinc-500">A</span><p class="text-cyan-300 font-bold">2d</p></div>
                <div><span class="text-zinc-500">B</span><p class="text-cyan-300 font-bold">1d</p></div>
                <div><span class="text-zinc-500">C</span><p class="text-cyan-300 font-bold">1d+6</p></div>
                <div><span class="text-zinc-500">D</span><p class="text-cyan-300 font-bold">2d</p></div>
                <div><span class="text-zinc-500">E</span><p class="text-cyan-300 font-bold">2d</p></div>
                <div><span class="text-zinc-500">F</span><p class="text-cyan-300 font-bold">1d</p></div>
            </div>
        </div>
    </div>

    <!-- 種族特徵 -->
    <div class="bg-zinc-950 p-4 rounded-lg border border-violet-500/30 space-y-3 text-xs">
        <div class="space-y-2">
            <h4 class="font-bold text-violet-300 text-sm flex items-center">
                <i class="fa-solid fa-dna mr-1.5"></i>種族特徵：［深淵之子］
            </h4>

            <p class="text-zinc-300 leading-relaxed">
                角色創建時種族特徵由以下三種選一種：<strong>［深淵之身］／［深淵之臂］／［深淵之眼］</strong>。此時會獲得對應的能力，並且獲得深淵詛咒擲骰 3 次選擇一項詛咒。角色創建時獲得的詛咒在之後如果有獲得深淵碎片，透過消耗 3 片再次擲骰決定，且可自由決定是否變更（不論變更與否碎片都會被消耗）。作為種族特徵的深淵詛咒在「奈落的魔域」內不會發揮效果。
            </p>

            <div class="pt-2 border-t border-zinc-800/60 space-y-3">
                <div>
                    <strong class="text-violet-400 font-medium">［深淵之臂 (アビスアーム)］</strong>
                    <p class="text-zinc-300 leading-relaxed mt-1">
                        角色的其中一臂（任意）從肩膀到手指的部分會被深紫色的皮膚所覆蓋（長袖加手套可以隱藏，當手臂裸露出來時不了解的人會感覺到宛如魔神一般恐怖的印象）。使用近距離武器攻擊時，<strong class="text-amber-300">追加傷害 +2</strong>（如果是左右開弓，只有被深紫色皮膚所覆蓋的手臂的武器會有效果）。
                    </p>
                    <p class="text-violet-300 mt-1">LV6：追加傷害再 +1。LV11：追加傷害再 +1。</p>
                </div>

                <div class="border-t border-zinc-800/60 pt-2">
                    <strong class="text-violet-400 font-medium">［深淵之身 (アビストランク)］</strong>
                    <p class="text-zinc-300 leading-relaxed mt-1">
                        角色的胸部或腹部等軀幹的部分會被深紫色的皮膚所覆蓋（穿著上衣時並不明顯，裸露上半身時不了解的人會感覺到宛如魔神一般恐怖的印象）。<strong class="text-amber-300">防護點 +1。</strong>
                    </p>
                    <p class="text-violet-300 mt-1">LV6：防護點再 +1。LV11：防護點再 +1。</p>
                </div>

                <div class="border-t border-zinc-800/60 pt-2">
                    <strong class="text-violet-400 font-medium">［深淵之眼 (アビストアイ)］</strong>
                    <p class="text-zinc-300 leading-relaxed mt-1">
                        角色的其中一眼（任意）眼白的部分會呈現深紫色。該眼睛一日時間內只能打開 1 分（6 回合），雖然平時處於單眼狀態但並不會受到不良影響（可使用眼帶等裝飾隱藏）。暗紫色的眼睛張開時<strong class="text-amber-300">所有的命中判定 +1。</strong>
                    </p>
                    <p class="text-violet-300 mt-1">LV6：所有命中判定再 +1。LV11：不再受到每日 1 分鐘的時間限制。</p>
                </div>
            </div>
        </div>
    </div>

    <!-- A 表出身 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>深淵之子出身背景對照表 (A 表)</span>
            <span class="text-[10px] text-zinc-500 font-normal">A 表出身</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">2~4</td><td class="p-2 font-sans">遊俠</td><td class="p-2 font-sans">遊俠</td><td class="p-2 text-center text-cyan-300 font-bold">8</td><td class="p-2 text-center text-amber-300 font-bold">10</td><td class="p-2 text-center text-emerald-300 font-bold">9</td><td class="p-2 text-right text-amber-400 font-bold">2500</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">5~6</td><td class="p-2 font-sans">密偵</td><td class="p-2 font-sans">斥侯</td><td class="p-2 text-center text-cyan-300 font-bold">11</td><td class="p-2 text-center text-amber-300 font-bold">7</td><td class="p-2 text-center text-emerald-300 font-bold">9</td><td class="p-2 text-right text-amber-400 font-bold">2500</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">7</td><td class="p-2 font-sans">傭兵</td><td class="p-2 font-sans">戰士 or 拳鬥士</td><td class="p-2 text-center text-cyan-300 font-bold">8</td><td class="p-2 text-center text-amber-300 font-bold">11</td><td class="p-2 text-center text-emerald-300 font-bold">8</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">8~9</td><td class="p-2 font-sans">魔法使</td><td class="p-2 font-sans">真語魔法 or 操靈魔法</td><td class="p-2 text-center text-cyan-300 font-bold">6</td><td class="p-2 text-center text-amber-300 font-bold">8</td><td class="p-2 text-center text-emerald-300 font-bold">13</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">10~12</td><td class="p-2 font-sans">魔動機師</td><td class="p-2 font-sans">魔動機術</td><td class="p-2 text-center text-cyan-300 font-bold">9</td><td class="p-2 text-center text-amber-300 font-bold">9</td><td class="p-2 text-center text-emerald-300 font-bold">9</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- B 表出身 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>深淵之子出身背景對照表 (B 表)</span>
            <span class="text-[10px] text-zinc-500 font-normal">B 表出身</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">2~4</td><td class="p-2 font-sans">學者</td><td class="p-2 font-sans">學者</td><td class="p-2 text-center text-cyan-300 font-bold">6</td><td class="p-2 text-center text-amber-300 font-bold">10</td><td class="p-2 text-center text-emerald-300 font-bold">11</td><td class="p-2 text-right text-amber-400 font-bold">2500</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">5~6</td><td class="p-2 font-sans">輕戰士</td><td class="p-2 font-sans">輕戰士</td><td class="p-2 text-center text-cyan-300 font-bold">11</td><td class="p-2 text-center text-amber-300 font-bold">6</td><td class="p-2 text-center text-emerald-300 font-bold">10</td><td class="p-2 text-right text-amber-400 font-bold">2500</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">7</td><td class="p-2 font-sans">戰舞士</td><td class="p-2 font-sans">舞鬥士</td><td class="p-2 text-center text-cyan-300 font-bold">10</td><td class="p-2 text-center text-amber-300 font-bold">8</td><td class="p-2 text-center text-emerald-300 font-bold">9</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">8~9</td><td class="p-2 font-sans">森羅導師</td><td class="p-2 font-sans">德魯伊</td><td class="p-2 text-center text-cyan-300 font-bold">7</td><td class="p-2 text-center text-amber-300 font-bold">8</td><td class="p-2 text-center text-emerald-300 font-bold">12</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">10~12</td><td class="p-2 font-sans">魔神使</td><td class="p-2 font-sans">召異魔法</td><td class="p-2 text-center text-cyan-300 font-bold">8</td><td class="p-2 text-center text-amber-300 font-bold">6</td><td class="p-2 text-center text-emerald-300 font-bold">13</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                </tbody>
            </table>
        </div>
    </div>
</div>


<!-- 慧人 (Highman) -->
<div id="race-highman" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">

    <!-- 標題與基本資訊 -->
    <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
        <div class="flex items-center gap-2">
            <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
            <h3 class="text-lg font-bold text-amber-400">
                慧人
                <span class="text-xs text-zinc-500 font-normal font-mono">(Highman / ハイマン)</span>
            </h3>
        </div>
        <div class="text-xs text-zinc-400 flex items-center gap-3">
            <span>污穢度：<strong class="text-amber-400">0</strong></span>
            <span>壽命：<strong class="text-zinc-200">約 30 歲 (15歲成人)</strong></span>
        </div>
    </div>

    <!-- 種族背景 -->
    <p class="text-sm text-zinc-300 leading-relaxed">
        擁有白皙皮膚與髮色，給人美麗瘦弱印象的人族。在身上的某處，刻有著為了收束瑪那而存在的小型魔方陣，在使用魔法時會擴大並散發光芒。慧人是魔法文明時代，以創造完美人類為目標的魔法實驗的產物，並以高超的智能與優異的魔力為傲；然而最後計畫以失敗而終，導致生命力與壽命承受了極大的缺陷。慧人 15 歲成人，壽命僅約 30 歲；成長速度與人類沒有差異，在老化前就會壽終而逝。另外，偶而前世的記憶會以既視感的形式甦醒。
    </p>

    <!-- 基本資訊 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-language mr-1"></i>初始習得語言
            </span>
            <p class="text-zinc-300">交易共通語及魔法文明語的「會話語」與「閱讀」</p>
        </div>
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-ban mr-1"></i>限制技能
            </span>
            <p class="text-zinc-300">無限制</p>
        </div>
        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-dice mr-1"></i>種族能力值
            </span>
            <div class="grid grid-cols-6 gap-1 text-center font-mono">
                <div><span class="text-zinc-500">A</span><p class="text-cyan-300 font-bold">2d</p></div>
                <div><span class="text-zinc-500">B</span><p class="text-cyan-300 font-bold">1d</p></div>
                <div><span class="text-zinc-500">C</span><p class="text-cyan-300 font-bold">2d</p></div>
                <div><span class="text-zinc-500">D</span><p class="text-cyan-300 font-bold">1d</p></div>
                <div><span class="text-zinc-500">E</span><p class="text-cyan-300 font-bold">1d</p></div>
                <div><span class="text-zinc-500">F</span><p class="text-cyan-300 font-bold">1d</p></div>
            </div>
        </div>
    </div>

    <!-- 種族特徵 -->
    <div class="bg-zinc-950 p-4 rounded-lg border border-cyan-500/30 space-y-3 text-xs">
        <h4 class="font-bold text-cyan-300 text-sm flex items-center">
            <i class="fa-solid fa-wand-magic-sparkles mr-1.5"></i>種族特徵：［魔法的天賜之子］與［即視感］
        </h4>

        <div class="space-y-1">
            <strong class="text-cyan-300 font-medium">［魔法的天賜之子］</strong>
            <p class="text-zinc-300 leading-relaxed">
                所有的魔力上升 1 點。同時，行使判定在自動成功（6 同數）的場合下，該魔法的 MP 消耗成為 0（魔法會產生效果）；在使用魔晶石或使魔的情況下，同樣不會消耗。
            </p>
        </div>

        <div class="border-t border-zinc-800/60 pt-2 space-y-1">
            <strong class="text-cyan-300 font-medium">［即視感］</strong>
            <p class="text-zinc-300 leading-relaxed">
                一天一次，除了魔法的「行使判定」以外，在進行以智力加值為基準的判定時，可以事先宣言，使判定獲得 <strong class="text-amber-300">+2 的加值</strong>。
            </p>
        </div>
    </div>

    <!-- A 表出身 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>慧人出身背景對照表 (A 表)</span>
            <span class="text-[10px] text-zinc-500 font-normal">A 表出身</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">2~4</td><td class="p-2 font-sans">妖精使</td><td class="p-2 font-sans">妖精魔法</td><td class="p-2 text-center text-cyan-300 font-bold">7</td><td class="p-2 text-center text-amber-300 font-bold">6</td><td class="p-2 text-center text-emerald-300 font-bold">14</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">5~6</td><td class="p-2 font-sans">學者</td><td class="p-2 font-sans">學者</td><td class="p-2 text-center text-cyan-300 font-bold">7</td><td class="p-2 text-center text-amber-300 font-bold">5</td><td class="p-2 text-center text-emerald-300 font-bold">15</td><td class="p-2 text-right text-amber-400 font-bold">2500</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">7</td><td class="p-2 font-sans">魔術師</td><td class="p-2 font-sans">真語魔法</td><td class="p-2 text-center text-cyan-300 font-bold">6</td><td class="p-2 text-center text-amber-300 font-bold">7</td><td class="p-2 text-center text-emerald-300 font-bold">14</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">8~9</td><td class="p-2 font-sans">操靈術師</td><td class="p-2 font-sans">操靈魔法</td><td class="p-2 text-center text-cyan-300 font-bold">7</td><td class="p-2 text-center text-amber-300 font-bold">7</td><td class="p-2 text-center text-emerald-300 font-bold">13</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">10~12</td><td class="p-2 font-sans">神官</td><td class="p-2 font-sans">魔動機術</td><td class="p-2 text-center text-cyan-300 font-bold">6</td><td class="p-2 text-center text-amber-300 font-bold">8</td><td class="p-2 text-center text-emerald-300 font-bold">13</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- B 表出身 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>慧人出身背景對照表 (B 表)</span>
            <span class="text-[10px] text-zinc-500 font-normal">B 表出身</span>
        </h4>
        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">2~4</td><td class="p-2 font-sans">軍師</td><td class="p-2 font-sans">學者</td><td class="p-2 text-center text-cyan-300 font-bold">9</td><td class="p-2 text-center text-amber-300 font-bold">7</td><td class="p-2 text-center text-emerald-300 font-bold">11</td><td class="p-2 text-right text-amber-400 font-bold">2500</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">5~6</td><td class="p-2 font-sans">天地使</td><td class="p-2 font-sans">天地使</td><td class="p-2 text-center text-cyan-300 font-bold">8</td><td class="p-2 text-center text-amber-300 font-bold">7</td><td class="p-2 text-center text-emerald-300 font-bold">12</td><td class="p-2 text-right text-amber-400 font-bold">2500</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">7</td><td class="p-2 font-sans">森羅導師</td><td class="p-2 font-sans">德魯伊</td><td class="p-2 text-center text-cyan-300 font-bold">6</td><td class="p-2 text-center text-amber-300 font-bold">6</td><td class="p-2 text-center text-emerald-300 font-bold">15</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">8~9</td><td class="p-2 font-sans">魔神使</td><td class="p-2 font-sans">召異魔法</td><td class="p-2 text-center text-cyan-300 font-bold">8</td><td class="p-2 text-center text-amber-300 font-bold">6</td><td class="p-2 text-center text-emerald-300 font-bold">13</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                    <tr class="hover:bg-zinc-900/40"><td class="p-2 text-center text-amber-300 font-bold">10~12</td><td class="p-2 font-sans">吟遊詩人</td><td class="p-2 font-sans">學者與咒歌</td><td class="p-2 text-center text-cyan-300 font-bold">5</td><td class="p-2 text-center text-amber-300 font-bold">7</td><td class="p-2 text-center text-emerald-300 font-bold">15</td><td class="p-2 text-right text-amber-400 font-bold">2000</td></tr>
                </tbody>
            </table>
        </div>
    </div>
</div>
<!-- 螢石人 (Fluorite) -->
<div id="race-fluorite" class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-5 shadow-md">

    <!-- 種族標題與基本資訊 -->
    <div class="flex flex-wrap justify-between items-center border-b border-zinc-800 pb-3 gap-2">
        <div class="flex items-center gap-2">
            <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
            <h3 class="text-lg font-bold text-amber-400">
                螢石人
                <span class="text-xs text-zinc-500 font-normal font-mono">(Fluorite / フロウライト)</span>
            </h3>
        </div>
        <div class="text-xs text-zinc-400 flex items-center gap-3">
            <span>污穢度：<strong class="text-amber-400">0</strong></span>
            <span>壽命：<strong class="text-zinc-200">約 400 歲</strong></span>
        </div>
    </div>

    <!-- 種族背景簡介 -->
    <p class="text-sm text-zinc-300 leading-relaxed">
        螢石人乃是放眼整個世界也極為稀有，持有礦石身體的種族。其樣貌與人類神似，那由高透明度礦物所構成的身體卻與人類一樣能流暢行動的樣子相當夢幻；相當於頭部的部分會發出微光，由於光芒的明滅與色調會隨螢石人的心情改變，因此能表現出讓人無法與礦石聯想在一起的豐富表情。為了避免不必要的爭議與好奇的視線，一般都會用斗篷或大衣覆蓋全身，就連臉也會用兜帽或帽子掩蓋至看不見的程度。乍看之下雖然像是魔法生物，但他們毫無疑問是人族，持有著不含「污穢」的靈魂。具有強烈的求知心，對其他種族也很積極地交流；雖然是礦物的身體，但與普通人族並沒有太大差異，持有一般的五感，也能正常地發聲（但原理為何直到現在還沒有解明）。如同其「活生生的魔晶石」的別稱，擁有非常優秀的精神力與充沛的 MP，作為魔法師來說有非常高的素質；同時，也有活用堅固的礦物身體，進而成為重戰士的個體，但同時身體與其堅固呈現反比地相當脆弱，無法承受太強的傷害。螢石人在地底中作為礦石度過數年至十數年，不久後便會出現在地上並獲得自我，之後能生存約 400 歲左右的程度。
    </p>

    <!-- 基本屬性、限制技能與語言 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">

        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-language mr-1"></i>初始習得語言
            </span>
            <p class="text-zinc-300">任意一個語言及交易共通語的「會話語」與「閱讀」</p>
        </div>

        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-ban mr-1"></i>限制技能
            </span>
            <p class="text-pink-400 font-bold">練體士（無法選擇）</p>
        </div>

        <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
            <span class="text-amber-400 font-bold block mb-1">
                <i class="fa-solid fa-layer-group mr-1"></i>種族分類
            </span>
            <p class="text-zinc-300">人族</p>
        </div>

    </div>

    <!-- 種族能力值 -->
    <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center">
            <i class="fa-solid fa-dice mr-1.5"></i>種族能力值
        </h4>

        <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono">
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-cyan-400">A</div>
                <div class="text-sm font-bold text-zinc-200">2d</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-cyan-400">B</div>
                <div class="text-sm font-bold text-zinc-200">2d</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-cyan-400">C</div>
                <div class="text-sm font-bold text-zinc-200">2d+6</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-amber-400">D</div>
                <div class="text-sm font-bold text-zinc-200">2d</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-amber-400">E</div>
                <div class="text-sm font-bold text-zinc-200">1d</div>
            </div>
            <div class="bg-zinc-900 rounded p-2">
                <div class="text-[10px] text-amber-400">F</div>
                <div class="text-sm font-bold text-zinc-200">2d+6</div>
            </div>
        </div>
    </div>

    <!-- 種族特徵 -->
    <div class="bg-zinc-950 p-4 rounded-lg border border-sky-500/30 space-y-3 text-xs">
        <h4 class="font-bold text-sky-300 text-sm flex items-center">
            <i class="fa-solid fa-gem mr-1.5"></i>種族特徵
            <span class="text-zinc-400 font-normal ml-1">［靈魂光輝］、［礦石生命］、［晶石的身體］</span>
        </h4>

        <div class="space-y-2 text-zinc-300 leading-relaxed">
            <p>
                <strong class="text-sky-400">［靈魂光輝］：</strong>
                以本人為中心，能以明亮的光芒照亮半徑 10m 的空間，點亮或熄滅都以輔助動作進行。
            </p>

            <p>
                <strong class="text-sky-400">［礦石生命］：</strong>
                不需要飲食、呼吸，不受毒、疾病屬性影響。此外，對道具分類為「藥品」「食物」的道具等，自口攝取的道具效果不會產生影響；行使魔法時，與其他種族一樣需要發聲（無法在水中發聲）。
            </p>

            <p>
                <strong class="text-sky-400">［晶石的身體］：</strong>
                無法在水中浮起。此外，防護點上升 2 點、MP 的最大值上升 15 點。
            </p>
        </div>

        <!-- 種族特徵等級提升 -->
        <div class="pt-2 border-t border-zinc-800/60 space-y-2 text-zinc-400">
            <p>
                <strong class="text-sky-400 font-medium">［晶石的身體 LV2］（冒險者等級 6 以上）：</strong>
                無法在水中浮起。此外，防護點上升 3 點、MP 的最大值上升 30 點。
            </p>

            <p>
                <strong class="text-sky-400 font-medium">［晶石的身體 LV3］（冒險者等級 11 以上）：</strong>
                無法在水中浮起。此外，防護點上升 4 點、MP 的最大值上升 45 點。
            </p>
        </div>
    </div>

    <!-- 規則書 III - A表 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>螢石人出身背景對照表</span>
            <span class="text-[10px] text-zinc-500 font-normal">規則書 III・A 表</span>
        </h4>

        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>

                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">戰士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">戰士</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">3</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">9</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>

                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔術師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">真語魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">0</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>

                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔導師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">真語魔法與操靈魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">0</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">13</td>
                        <td class="p-2 text-right text-amber-400 font-bold">1000</td>
                    </tr>

                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">操靈術師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">操靈魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">1</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">13</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>

                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">學者</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">學者</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">1</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">11</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2500</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- 規則書 III - B表 -->
    <div class="space-y-2">
        <h4 class="text-xs font-bold text-amber-400 flex items-center justify-between">
            <span><i class="fa-solid fa-table-list mr-1.5"></i>螢石人出身背景對照表</span>
            <span class="text-[10px] text-zinc-500 font-normal">規則書 III・B 表</span>
        </h4>

        <div class="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
            <table class="w-full text-left text-xs text-zinc-300">
                <thead class="bg-zinc-900 text-amber-400 font-bold border-b border-zinc-800">
                    <tr>
                        <th class="p-2 border-r border-zinc-800 text-center">2d 骰值</th>
                        <th class="p-2 border-r border-zinc-800">出身</th>
                        <th class="p-2 border-r border-zinc-800">初始技能</th>
                        <th class="p-2 border-r border-zinc-800 text-center">技</th>
                        <th class="p-2 border-r border-zinc-800 text-center">體</th>
                        <th class="p-2 border-r border-zinc-800 text-center">心</th>
                        <th class="p-2 text-right">初始經驗值</th>
                    </tr>
                </thead>

                <tbody class="divide-y divide-zinc-800/60 font-mono text-[11px]">
                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2~4</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔法戰士</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">戰士與真語魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                        <td class="p-2 text-right text-amber-400 font-bold">1000</td>
                    </tr>

                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">5~6</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">神官</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">神聖魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">3</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">10</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>

                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">7</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">妖精使</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">妖精魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">1</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">13</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>

                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">8~9</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">森羅導師</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">德魯伊</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">5</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">2</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>

                    <tr class="hover:bg-zinc-900/40">
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">10~12</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">魔神使</td>
                        <td class="p-2 border-r border-zinc-800 font-sans">召異魔法</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-cyan-300 font-bold">6</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-amber-300 font-bold">1</td>
                        <td class="p-2 border-r border-zinc-800 text-center text-emerald-300 font-bold">12</td>
                        <td class="p-2 text-right text-amber-400 font-bold">2000</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

</div>

    <!-- ==================== 新增種族：霜晶人（サスカッチ） ==================== -->
    <div id="race-sasquatch" class="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-lg hover:border-amber-500/40 transition-all">
        <div class="p-4 bg-zinc-950/70 border-b border-zinc-800 flex flex-wrap justify-between items-center gap-2">
            <div class="flex items-center gap-2.5">
                <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
                <h3 class="text-lg font-bold text-amber-400">
                    霜晶人 <span class="text-xs text-zinc-400 font-normal font-mono">(サスカッチ / Sasquatch)</span>
                </h3>
            </div>
            <div class="flex items-center gap-2 text-xs">
                <span class="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">分類：人族</span>
                <span class="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">初期穢れ：0點</span>
                <span class="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">壽命：約80年</span>
            </div>
        </div>

        <div class="p-4 space-y-4 text-xs text-zinc-300 leading-relaxed">
            <!-- 基本資料與語言 -->
            <div class="bg-zinc-950/50 p-3 rounded-lg border border-zinc-800/80 space-y-1.5">
                <p>魔法文明時代於常冬之地「尼費爾吉」與月神辛簽訂「劍之誓約」誕生的人族。女性平均身高約 2m、男性約 2m20cm，體格魁梧，肩、背、前臂與小腿生有體內營養結晶化而成的雪白體毛（硬化時宛如波浪狀石英甲冑，源於古稱「居於石英之下者」）。可與人類通婚。</p>
                <div class="pt-1.5 border-t border-zinc-800/60 flex flex-wrap gap-x-6 gap-y-1 text-zinc-400">
                    <span><strong class="text-amber-300">初期習得語言：</strong>尼費爾吉特區語（會話/讀文）、交易共通語（會話/讀文）、神紀文明語（讀文）</span>
                    <span><strong class="text-amber-300">不可選擇技能：</strong>無</span>
                </div>
            </div>

            <!-- 文化、歷史與習俗細節（可摺疊檢視） -->
            <details class="bg-zinc-950/40 border border-zinc-800 rounded-lg p-3">
                <summary class="font-bold text-cyan-300 cursor-pointer select-none">
                    <i class="fa-solid fa-scroll mr-1.5 text-amber-400"></i>點擊展開：歷史背景、生理特徵與文化習俗細節
                </summary>
                <div class="mt-2.5 pt-2.5 border-t border-zinc-800/80 grid grid-cols-1 md:grid-cols-2 gap-3 text-zinc-300">
                    <div class="space-y-1.5">
                        <div><strong class="text-amber-300">● 英雄後裔與外界誤解：</strong>世代守護尼費爾吉的英雄末裔，當地人極為敬重（亦有年長者施壓要求必須為繭都而戰）；但因背影酷似白毛蠻族「博格」，常被不熟悉尼費爾吉的外界人族誤認並攻擊。</div>
                        <div><strong class="text-amber-300">● 闘學士的起源：</strong>雖常被期待站在前線，但尼費爾吉發祥技能「生命工匠（ヴァイタルスミス）」正是源於具備知性才華的霜晶人「一邊站在前衛一邊不忘學習」而開創。</div>
                    </div>
                    <div class="space-y-1.5">
                        <div><strong class="text-amber-300">● 儲蓄本能與毛髮禮儀：</strong>為維持結晶體毛的營養偏好高熱量飲食（肥肉、濃粥）。親友會互相梳理體毛，但忌諱外人無端觸碰；成人男女習慣剃除心臟周圍的胸毛以示覺悟（故有「毛還沒掉光的小童」一語）。</div>
                        <div><strong class="text-amber-300">● 結晶化與英雄像：</strong>死後體表完全結晶如冰雕安置於靈安所，殉職者則供奉為「英雄像」；隨歲月剝落的結晶碎片會由家屬裝入小袋珍藏（類比遺骨）。</div>
                    </div>
                </div>
            </details>

            <!-- 種族特徵與強化 -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <div class="bg-zinc-950/40 p-3 rounded-lg border border-zinc-800 space-y-2">
                    <div class="font-bold text-amber-400 border-b border-zinc-800 pb-1">種族特徵</div>
                    <div>
                        <span class="text-cyan-300 font-bold">［知識的偏差］</span>：對「分類：蠻族」之角色或行動的知識、觀察判定 <span class="text-emerald-400 font-bold">+2</span>；對「分類：魔動機」之角色或行動的知識、觀察判定 <span class="text-red-400 font-bold">-2</span>。
                    </div>
                    <div>
                        <span class="text-cyan-300 font-bold">［劍之加護／月神］</span>：死亡蘇生後「穢れ」若變為 2～4 點則任何蘇生皆無效化（生存時達 2 點以上不會死亡；5 點以上仍不死生物化）。習得牧師技能時<span class="text-amber-300 font-bold">僅能信仰「月神辛」</span>。
                    </div>
                    <div>
                        <span class="text-cyan-300 font-bold">［劍之加護／白之武裝］</span>：輔助動作或戰鬥準備消耗 <span class="text-pink-400 font-bold">HP 3 點</span>，持續 3 分鐘（18 輪）內<span class="text-emerald-400 font-bold">防護點 +1</span>，且承受的水・冰屬性物理／魔法傷害 <span class="text-emerald-400 font-bold">-3 點</span>（每 10 秒限用 1 次，不可疊加）。
                    </div>
                </div>

                <div class="space-y-3">
                    <div class="bg-amber-950/15 p-3 rounded-lg border border-amber-900/30 space-y-1.5">
                        <div class="font-bold text-amber-400">種族特徵強化（強化［劍之加護／白之武裝］）</div>
                        <div><span class="text-amber-300 font-bold">6 級：</span>使用時額外多消耗 HP 3 點（合計 6 點），效果期間內追加獲得<span class="text-emerald-400 font-bold">筋力加值 +2 點</span>。</div>
                        <div><span class="text-amber-300 font-bold">11 級：</span>效果可同時疊加至最多 <span class="text-emerald-400 font-bold">2 層</span>。</div>
                    </div>

                    <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                        <div class="font-bold text-cyan-300 mb-1.5">能力值決定骰法</div>
                        <div class="grid grid-cols-6 text-center font-mono bg-zinc-900 rounded py-1.5 border border-zinc-800/80">
                            <div><span class="text-zinc-500 block text-[10px]">A</span><span class="text-amber-300 font-bold">1d</span></div>
                            <div><span class="text-zinc-500 block text-[10px]">B</span><span class="text-amber-300 font-bold">2d</span></div>
                            <div><span class="text-zinc-500 block text-[10px]">C</span><span class="text-amber-300 font-bold">2d</span></div>
                            <div><span class="text-zinc-500 block text-[10px]">D</span><span class="text-amber-300 font-bold">1d+6</span></div>
                            <div><span class="text-zinc-500 block text-[10px]">E</span><span class="text-amber-300 font-bold">2d</span></div>
                            <div><span class="text-zinc-500 block text-[10px]">F</span><span class="text-amber-300 font-bold">1d</span></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 出身表 -->
            <div class="overflow-x-auto">
                <table class="w-full text-xs text-center border-collapse bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800">
                    <thead>
                        <tr class="bg-zinc-900 text-zinc-400 border-b border-zinc-800">
                            <th class="py-1.5 px-2">2d</th>
                            <th class="py-1.5 px-2">出身</th>
                            <th class="py-1.5 px-2">初期所有技能</th>
                            <th class="py-1.5 px-2">技</th>
                            <th class="py-1.5 px-2">體</th>
                            <th class="py-1.5 px-2">心</th>
                            <th class="py-1.5 px-2">初期經驗點</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 text-zinc-200">
                        <tr><td class="py-1.5 font-mono text-amber-400">2～5</td><td>戰士</td><td class="text-cyan-300">戰士（ファイター）</td><td>10</td><td>12</td><td>5</td><td class="text-emerald-300">2,000 點</td></tr>
                        <tr><td class="py-1.5 font-mono text-amber-400">6～7</td><td>闘學士</td><td class="text-cyan-300">生命工匠（ヴァイタルスミス）</td><td>10</td><td>10</td><td>7</td><td class="text-emerald-300">2,000 點</td></tr>
                        <tr><td class="py-1.5 font-mono text-amber-400">8～9</td><td>神官</td><td class="text-cyan-300">神官（プリースト）</td><td>8</td><td>9</td><td>10</td><td class="text-emerald-300">2,000 點</td></tr>
                        <tr><td class="py-1.5 font-mono text-amber-400">10～12</td><td>密偵</td><td class="text-cyan-300">斥候（スカウト）</td><td>12</td><td>8</td><td>7</td><td class="text-emerald-300">2,500 點</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- ==================== 新增種族：月雪民（リューン） ==================== -->
    <div id="race-lune" class="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-lg hover:border-amber-500/40 transition-all">
        <div class="p-4 bg-zinc-950/70 border-b border-zinc-800 flex flex-wrap justify-between items-center gap-2">
            <div class="flex items-center gap-2.5">
                <span class="text-xs px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">人族</span>
                <h3 class="text-lg font-bold text-amber-400">
                    月雪民 <span class="text-xs text-zinc-400 font-normal font-mono">(リューン / Lune)</span>
                </h3>
            </div>
            <div class="flex items-center gap-2 text-xs">
                <span class="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">分類：人族</span>
                <span class="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">初期穢れ：0點</span>
                <span class="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">壽命：約80年</span>
            </div>
        </div>

        <div class="p-4 space-y-4 text-xs text-zinc-300 leading-relaxed">
            <!-- 基本資料與語言 -->
            <div class="bg-zinc-950/50 p-3 rounded-lg border border-zinc-800/80 space-y-1.5">
                <p>魔法文明時代於尼費爾吉與月神辛簽訂「劍之誓約」誕生的人族，名稱意為「月下之雪」。男性平均身高約 180cm、女性約 170cm，體型纖細、肌膚雪白微涼，前臂至手部（少數在臉或頸）浮現雪結晶紋樣並纏繞靈性微光。情緒激昂發動「燃燒之雪」時紋樣轉為暖色強光，體溫急升並散發海風與柑橘清香的水蒸氣。可與人類通婚。</p>
                <div class="pt-1.5 border-t border-zinc-800/60 flex flex-wrap gap-x-6 gap-y-1 text-zinc-400">
                    <span><strong class="text-amber-300">初期習得語言：</strong>尼費爾吉特區語（會話/讀文）、交易共通語（會話/讀文）、神紀文明語（讀文）</span>
                    <span><strong class="text-amber-300">不可選擇技能：</strong>無</span>
                </div>
            </div>

            <!-- 文化、歷史與習俗細節（可摺疊檢視） -->
            <details class="bg-zinc-950/40 border border-zinc-800 rounded-lg p-3">
                <summary class="font-bold text-cyan-300 cursor-pointer select-none">
                    <i class="fa-solid fa-scroll mr-1.5 text-amber-400"></i>點擊展開：歷史背景、生理特徵與文化習俗細節
                </summary>
                <div class="mt-2.5 pt-2.5 border-t border-zinc-800/80 grid grid-cols-1 md:grid-cols-2 gap-3 text-zinc-300">
                    <div class="space-y-1.5">
                        <div><strong class="text-amber-300">● 感情控制與坦率美學：</strong>因情緒起伏會直接引起發光與發熱，自幼普遍透過賞月冥想與調息修養情緒；但家人與戀人間亦信奉「燃燒之雪不會說謊」，推崇坦率接納彼此的光熱。</div>
                        <div><strong class="text-amber-300">● 服飾與青春期情結：</strong>體溫低抗寒、衣物遮不住靈光，且發熱時需散發水蒸氣，服飾普遍清涼暴露。青春期常有人因柔白肌膚自卑而憧憬霜晶人或矮人；亦有人在發光處刺青作為龐克頹廢時尚。</div>
                    </div>
                    <div class="space-y-1.5">
                        <div><strong class="text-amber-300">● 「月歸」與冰之墓標：</strong>臨終時肉體化為光粒消散僅留手腕「冰細工」（72小時內可蘇生，逾時光化），稱為「月歸」。生前因無法隱藏光芒與真心，許多人希望臨終時獨自靜靜離去。悼念時會將逝者遺物在靈安所凍結成「冰之墓標」。</div>
                        <div><strong class="text-amber-300">● 禁忌舊習：</strong>剪下的頭髮與指甲在本人死亡時亦會光化；古時曾採集月雪民頭髮讓其進入險地測知生死，現代已列為非人道禁忌全面禁止。</div>
                    </div>
                </div>
            </details>

            <!-- 種族特徵與強化 -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <div class="bg-zinc-950/40 p-3 rounded-lg border border-zinc-800 space-y-2">
                    <div class="font-bold text-amber-400 border-b border-zinc-800 pb-1">種族特徵</div>
                    <div>
                        <span class="text-cyan-300 font-bold">［月光之肌］</span>：全身常時纏繞影響觀測認知的靈性淡光，進行<span class="text-red-400 font-bold">隱密判定承受 -4 減值修正</span>（即使以衣物遮蓋全身亦不消失；此微光亦無法作為照明使用）。
                    </div>
                    <div>
                        <span class="text-cyan-300 font-bold">［劍之加護／月神］</span>：死亡蘇生後「穢れ」若變為 2～4 點則任何蘇生皆無效化（生存時達 2 點以上不會死亡；5 點以上仍不死生物化）。習得牧師技能時<span class="text-amber-300 font-bold">僅能信仰「月神辛」</span>。
                    </div>
                    <div>
                        <span class="text-cyan-300 font-bold">［劍之加護／燃燒之雪］</span>：輔助動作消耗 <span class="text-pink-400 font-bold">HP 2 點</span>，持續 10 秒（1 輪）內<span class="text-emerald-400 font-bold">魔法行使判定 +1</span>，且承受的水・冰屬性物理／魔法傷害 <span class="text-emerald-400 font-bold">-3 點</span>（不可疊加，每日累計限用 1 分鐘／6 輪）。
                    </div>
                </div>

                <div class="space-y-3">
                    <div class="bg-amber-950/15 p-3 rounded-lg border border-amber-900/30 space-y-1.5">
                        <div class="font-bold text-amber-400">種族特徵強化（強化［劍之加護／燃燒之雪］）</div>
                        <div><span class="text-amber-300 font-bold">6 級：</span>使用時額外多消耗 HP 3 點（合計 5 點），效果變為 <span class="text-emerald-400 font-bold">2 倍（魔法行使判定 +2、水・冰屬性受傷害 -6 點）</span>。</div>
                        <div><span class="text-amber-300 font-bold">11 級：</span>每日累計可使用時間上限提升為 <span class="text-emerald-400 font-bold">2 分鐘（12 輪）</span>。</div>
                    </div>

                    <div class="bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                        <div class="font-bold text-cyan-300 mb-1.5">能力值決定骰法</div>
                        <div class="grid grid-cols-6 text-center font-mono bg-zinc-900 rounded py-1.5 border border-zinc-800/80">
                            <div><span class="text-zinc-500 block text-[10px]">A</span><span class="text-amber-300 font-bold">2d</span></div>
                            <div><span class="text-zinc-500 block text-[10px]">B</span><span class="text-amber-300 font-bold">2d</span></div>
                            <div><span class="text-zinc-500 block text-[10px]">C</span><span class="text-amber-300 font-bold">1d</span></div>
                            <div><span class="text-zinc-500 block text-[10px]">D</span><span class="text-amber-300 font-bold">1d</span></div>
                            <div><span class="text-zinc-500 block text-[10px]">E</span><span class="text-amber-300 font-bold">2d</span></div>
                            <div><span class="text-zinc-500 block text-[10px]">F</span><span class="text-amber-300 font-bold">2d</span></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 出身表 -->
            <div class="overflow-x-auto">
                <table class="w-full text-xs text-center border-collapse bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800">
                    <thead>
                        <tr class="bg-zinc-900 text-zinc-400 border-b border-zinc-800">
                            <th class="py-1.5 px-2">2d</th>
                            <th class="py-1.5 px-2">出身</th>
                            <th class="py-1.5 px-2">初期所有技能</th>
                            <th class="py-1.5 px-2">技</th>
                            <th class="py-1.5 px-2">體</th>
                            <th class="py-1.5 px-2">心</th>
                            <th class="py-1.5 px-2">初期經驗點</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-zinc-800/60 text-zinc-200">
                        <tr><td class="py-1.5 font-mono text-amber-400">2～4</td><td>射手</td><td class="text-cyan-300">射手（シューター）</td><td>10</td><td>8</td><td>9</td><td class="text-emerald-300">2,500 點</td></tr>
                        <tr><td class="py-1.5 font-mono text-amber-400">5～6</td><td>神官</td><td class="text-cyan-300">神官（プリースト）</td><td>7</td><td>9</td><td>11</td><td class="text-emerald-300">2,000 點</td></tr>
                        <tr><td class="py-1.5 font-mono text-amber-400">7</td><td>闘學士</td><td class="text-cyan-300">生命工匠（ヴァイタルスミス）</td><td>9</td><td>9</td><td>9</td><td class="text-emerald-300">2,000 點</td></tr>
                        <tr><td class="py-1.5 font-mono text-amber-400">8～9</td><td>魔法使い</td><td class="text-cyan-300">咒法師（ウィッチ）</td><td>8</td><td>7</td><td>12</td><td class="text-emerald-300">2,000 點</td></tr>
                        <tr><td class="py-1.5 font-mono text-amber-400">10～12</td><td>輕戰士</td><td class="text-cyan-300">輕戰士（フェンサー）</td><td>10</td><td>9</td><td>8</td><td class="text-emerald-300">2,500 點</td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>
`;