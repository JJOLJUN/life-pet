(() => {
  "use strict";

  const STORAGE_KEY = "lifepet.v1";
  const types = {
    cat: { emoji: "🐱", en: "Kitty", ko: "고양이", body: "#e8b47e", belly: "#f7e5cd", ears: "cat" },
    dog: { emoji: "🐶", en: "Puppy", ko: "강아지", body: "#c99267", belly: "#f3dfc5", ears: "dog" },
    bunny: { emoji: "🐰", en: "Bunny", ko: "토끼", body: "#e9c3c0", belly: "#fff0ed", ears: "bunny" },
    bear: { emoji: "🐻", en: "Bear", ko: "곰", body: "#9b806d", belly: "#e7d9c9", ears: "bear" },
    dragon: { emoji: "🐲", en: "Drem", ko: "드림", body: "#90b88d", belly: "#dce9be", ears: "dragon" },
  };
  const stages = [
    { min: 0, en: "Baby", ko: "아기", nextEn: "Little one", nextKo: "어린이" },
    { min: 100, en: "Kid", ko: "어린이", nextEn: "Adventurer", nextKo: "청소년" },
    { min: 300, en: "Adventurer", ko: "청소년", nextEn: "Grown-up", nextKo: "성체" },
    { min: 650, en: "Grown-up", ko: "성체", nextEn: "Special evolution", nextKo: "특별 진화" },
    { min: 1100, en: "Stardust", ko: "별의 아이", nextEn: "Max evolution", nextKo: "최종 진화" },
  ];
  const statMeta = {
    intelligence: { en: "Smarts", ko: "지능", icon: "✧" }, energy: { en: "Energy", ko: "체력", icon: "↗" },
    care: { en: "Care", ko: "성실함", icon: "♡" }, wisdom: { en: "Wisdom", ko: "지식", icon: "▤" },
    courage: { en: "Courage", ko: "모험", icon: "⚑" }, savings: { en: "Savings", ko: "저축", icon: "●" },
  };
  const quests = [
    { id: "study", icon: "📚", en: "Study something", ko: "공부하기", descEn: "A little knowledge goes a long way.", descKo: "작은 배움이 큰 성장을 만들어요.", xp: 25, coins: 10, stat: "intelligence" },
    { id: "move", icon: "🌿", en: "Move your body", ko: "운동하기", descEn: "Stretch, walk, dance — you choose.", descKo: "스트레칭, 산책, 춤 모두 좋아요.", xp: 25, coins: 10, stat: "energy" },
    { id: "tidy", icon: "🧹", en: "Tidy up a little", ko: "청소하기", descEn: "Make your space feel a bit nicer.", descKo: "주변을 조금 더 기분 좋게.", xp: 20, coins: 10, stat: "care" },
    { id: "read", icon: "📖", en: "Read a few pages", ko: "독서하기", descEn: "Get lost in a good story.", descKo: "좋은 이야기 속에 빠져보세요.", xp: 20, coins: 10, stat: "wisdom" },
    { id: "errand", icon: "🛍️", en: "Run an errand", ko: "심부름하기", descEn: "Little things make a big difference.", descKo: "작은 일이 큰 차이를 만들어요.", xp: 20, coins: 10, stat: "care" },
    { id: "skill", icon: "🎨", en: "Learn a new skill", ko: "새로운 기술 배우기", descEn: "Try something you’ve never done.", descKo: "처음 해보는 것에 도전해봐요.", xp: 30, coins: 15, stat: "courage" },
    { id: "save", icon: "🐷", en: "Save a little money", ko: "돈 모으기", descEn: "Every little bit is a good start.", descKo: "작은 금액도 좋은 시작이에요.", xp: 20, coins: 15, stat: "savings" },
  ];
  const items = [
    { id: "flower", emoji: "🌼", en: "Sunny bloom", ko: "햇살 꽃", price: 35, kind: "head" },
    { id: "scarf", emoji: "🧣", en: "Cozy scarf", ko: "포근한 목도리", price: 45, kind: "neck" },
    { id: "crown", emoji: "👑", en: "Little crown", ko: "꼬마 왕관", price: 65, kind: "head" },
    { id: "glasses", emoji: "👓", en: "Smart specs", ko: "똑똑 안경", price: 40, kind: "face" },
    { id: "bow", emoji: "🎀", en: "Sweet bow", ko: "달콤 리본", price: 30, kind: "head" },
    { id: "star", emoji: "✨", en: "Starry glow", ko: "반짝 오라", price: 75, kind: "aura" },
    { id: "leaf", emoji: "🍃", en: "Forest friend", ko: "숲속 친구", price: 50, kind: "neck" },
    { id: "cape", emoji: "🦸", en: "Brave cape", ko: "용감 망토", price: 80, kind: "neck" },
  ];
  const translations = {
    en: { menu:"MENU", home:"Home", quests:"Quests", closet:"Closet", collection:"Collection", profile:"My growth", dayStreak:"day streak", smallSteps:"Small steps count!", yourJourney:"YOUR JOURNEY", growingTogether:"Growing together", level:"Level", hangingOut:"Hanging out with you", petHello:"You’re doing great!", nextEvolution:"NEXT EVOLUTION", yourStats:"Your stats", growingWithYou:"Growing with you", littleWins:"LITTLE WINS, BIG GROWTH", todaysQuests:"Today’s quests", allQuests:"All quests", quote:"You don’t have to be perfect. Just a little better than yesterday.", quoteBy:"A note for your journey", yourOwnQuest:"Your own quest", customQuestDesc:"Did something else? It counts.", coins:"coins", showUpForYou:"SHOW UP FOR YOU", everyBitCounts:"Every little bit counts.", questIntro:"Choose something you did today and help your pet grow.", YOUR_STEPS:"YOUR STEPS", recentActivity:"Recent activity", addCustomQuest:"Add a custom quest", makeItYours:"MAKE IT YOURS", closetTitle:"A little something for your pal.", closetIntro:"Dress up your pet with the treasures you’ve earned.", shop:"Shop", owned:"Owned", yourCompanion:"YOUR COMPANION", pickYourPal:"Pick your pal", pickPalDesc:"Your journey, your kind of magic.", everyChapter:"EVERY CHAPTER COUNTS", collectionTitle:"Your little world.", collectionIntro:"Every level is a memory of the things you’ve done.", GROWTH_JOURNAL:"GROWTH JOURNAL", stagesDiscovered:"Stages discovered", lookHowFar:"LOOK HOW FAR YOU’VE COME", growthLooksGood:"Growth looks good on you.", profileIntro:"Small choices, adding up to something wonderful.", growthTimeline:"Your growth timeline", resetProgress:"Start a fresh journey", footerLine:"Grow yourself. Grow your pet.", shareJourney:"Share your journey ↗", shareCard:"My pet and I are growing together!", addQuest:"Add a little quest", questName:"What did you do?", questNameHint:"e.g. Practiced guitar", questReward:"Your pal will get 20 EXP + 10 coins", cancel:"Cancel", saveQuest:"Add quest", choosePal:"Choose your new friend", choosePalDesc:"Every little adventure starts with a friend.", petName:"Give them a name", nameHint:"A lovely name", startJourney:"Start my journey", rename:"A new name?", save:"Save", close:"Close", congratulations:"A new chapter!", evolveText:"Your real-life efforts helped your pal evolve!", questDone:"Quest complete! +{xp} EXP, +{coins} coins", alreadyDone:"You’ve already done this one today!", itemBought:"A new treasure is yours!", equipped:"Looking adorable!", notEnough:"Not quite enough coins yet.", buy:"Buy", wear:"Wear", wearing:"Wearing", ownedLabel:"Owned", emptyLog:"Your first little win is just around the corner.", allCaughtUp:"All done for today — lovely work!", day:"day", days:"days", questsDone:"quests done", totalXp:"total EXP", currentLevel:"current level", discovered:"stages reached", noQuest:"Quest title", noName:"A little friend", petMood1:"Keep going, you’ve got this!", petMood2:"I’m so happy we’re growing together!", petMood3:"Let’s make today a good one!", resetConfirm:"Start over? This will erase your saved journey.", progress:"Progress", shareCopied:"Journey link copied!", linkCopied:"Link copied!", guestTitle:"Meet your new little friend", guestDesc:"Choose a pal, give them a name, and grow together — no sign-up needed.", statTip:"Every quest builds a different part of you." },
    ko: { menu:"메뉴", home:"홈", quests:"퀘스트", closet:"옷장", collection:"도감", profile:"나의 성장", dayStreak:"일 연속 성장 중", smallSteps:"작은 걸음도 소중해요!", yourJourney:"나의 여정", growingTogether:"함께 자라고 있어요", level:"레벨", hangingOut:"너와 함께 시간을 보내는 중", petHello:"정말 잘하고 있어!", nextEvolution:"다음 진화", yourStats:"나의 능력치", growingWithYou:"너와 함께 성장 중", littleWins:"작은 성취가 큰 성장을 만들어요", todaysQuests:"오늘의 퀘스트", allQuests:"퀘스트 모두 보기", quote:"완벽하지 않아도 괜찮아. 어제보다 조금 나아지면 충분해.", quoteBy:"너의 여정을 위한 한마디", yourOwnQuest:"나만의 퀘스트", customQuestDesc:"다른 일을 했나요? 그것도 성장입니다.", coins:"코인", showUpForYou:"나를 위한 작은 실천", everyBitCounts:"작은 일도 모두 의미 있어요.", questIntro:"오늘 해낸 일을 고르고 캐릭터와 함께 성장해요.", YOUR_STEPS:"나의 발자국", recentActivity:"최근 활동", addCustomQuest:"직접 퀘스트 추가하기", makeItYours:"나만의 스타일", closetTitle:"친구에게 선물을 해볼까요?", closetIntro:"모은 코인으로 캐릭터를 꾸며보세요.", shop:"상점", owned:"보유 아이템", yourCompanion:"나의 친구", pickYourPal:"친구 바꾸기", pickPalDesc:"나만의 여정, 나만의 마법.", everyChapter:"모든 순간이 소중해요", collectionTitle:"나만의 작은 세계.", collectionIntro:"레벨 하나하나가 네가 해낸 일들의 기록이에요.", GROWTH_JOURNAL:"성장 기록", stagesDiscovered:"발견한 성장 단계", lookHowFar:"여기까지 자랐어요", growthLooksGood:"정말 멋지게 성장하고 있어요.", profileIntro:"작은 선택이 모여 멋진 변화를 만들어요.", growthTimeline:"나의 성장 타임라인", resetProgress:"새로운 여정 시작하기", footerLine:"내가 성장하면, 내 캐릭터도 성장한다.", shareJourney:"여정 공유하기 ↗", shareCard:"나와 내 펫은 함께 성장하고 있어요!", addQuest:"작은 퀘스트 추가하기", questName:"어떤 일을 해냈나요?", questNameHint:"예: 기타 연습하기", questReward:"캐릭터가 경험치 20과 코인 10개를 받아요", cancel:"취소", saveQuest:"퀘스트 추가", choosePal:"새로운 친구를 골라주세요", choosePalDesc:"모든 작은 모험은 친구와 함께 시작돼요.", petName:"이름을 지어주세요", nameHint:"귀여운 이름", startJourney:"여정 시작하기", rename:"새 이름을 지어줄까요?", save:"저장", close:"닫기", congratulations:"새로운 챕터!", evolveText:"현실에서의 노력이 친구의 진화를 만들었어요!", questDone:"퀘스트 완료! +{xp} 경험치, +{coins} 코인", alreadyDone:"오늘은 이미 완료한 퀘스트예요!", itemBought:"새로운 아이템을 얻었어요!", equipped:"정말 잘 어울려요!", notEnough:"코인이 조금 더 필요해요.", buy:"구매", wear:"착용", wearing:"착용 중", ownedLabel:"보유 중", emptyLog:"첫 번째 작은 성취가 기다리고 있어요.", allCaughtUp:"오늘 할 일을 모두 해냈어요! 정말 멋져요.", day:"일", days:"일", questsDone:"퀘스트 완료", totalXp:"총 경험치", currentLevel:"현재 레벨", discovered:"도달한 단계", noQuest:"퀘스트 이름", noName:"작은 친구", petMood1:"조금만 더 힘내봐, 할 수 있어!", petMood2:"함께 성장해서 정말 기뻐!", petMood3:"오늘도 좋은 하루를 만들어보자!", resetConfirm:"정말 새로 시작할까요? 저장된 여정이 모두 사라져요.", progress:"진행도", shareCopied:"여정 링크를 복사했어요!", linkCopied:"링크를 복사했어요!", guestTitle:"새로운 친구를 만나보세요", guestDesc:"친구를 고르고 이름을 지어 함께 성장해요. 가입은 필요 없어요.", statTip:"퀘스트마다 서로 다른 능력치가 성장해요." },
  };
  const todayKey = () => new Date().toISOString().slice(0, 10);
  const freshState = () => ({ version: 1, xp: 0, coins: 30, pet: "cat", name: "Mochi", lang: "en", stats: Object.fromEntries(Object.keys(statMeta).map(k => [k, 0])), completed: {}, history: [], inventory: [], equipped: {}, customQuests: [], firstVisit: true, lastActive: todayKey(), streak: 1 });
  let state;
  try { state = { ...freshState(), ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") }; } catch { state = freshState(); }
  if (!state.stats) state.stats = freshState().stats;
  if (!state.completed) state.completed = {};
  if (!state.history) state.history = [];
  if (!state.inventory) state.inventory = [];
  if (!state.equipped) state.equipped = {};
  if (!state.customQuests) state.customQuests = [];
  let customQuests = state.customQuests;
  let shopTab = "shop";
  let toastTimer;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const t = key => translations[state.lang]?.[key] || translations.en[key] || key;
  const allQuests = () => [...customQuests, ...quests];
  const label = (entry, field = "en") => entry[state.lang] || entry.en;
  const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  const currentStageIndex = () => stages.reduce((idx, stage, i) => state.xp >= stage.min ? i : idx, 0);
  const level = () => Math.floor(state.xp / 50) + 1;
  const stageProgress = () => {
    const i = currentStageIndex(), current = stages[i], next = stages[Math.min(i + 1, stages.length - 1)];
    return { i, current, next, currentXp: state.xp - current.min, span: Math.max(1, next.min - current.min), remaining: Math.max(0, next.min - state.xp) };
  };

  function petSvg() {
    const type = types[state.pet] || types.cat;
    const grown = currentStageIndex();
    const body = type.body, belly = type.belly;
    const scale = [0.83, 0.9, 0.97, 1.04, 1.1][grown];
    let ears = "";
    if (type.ears === "cat") ears = `<path d="M56 74 61 19 105 53M147 52 190 17 197 79" fill="${body}" stroke="#805f4d" stroke-width="4" stroke-linejoin="round"/><path d="m70 52 3-22 20 21m79 1 17-21-2 23" fill="#edb4a1"/>`;
    if (type.ears === "dog") ears = `<path d="M64 65Q30 19 26 66q-3 36 39 36m107-38q34-45 38 2 3 36-39 36" fill="${body}" stroke="#805f4d" stroke-width="4"/>`;
    if (type.ears === "bunny") ears = `<path d="M71 55Q38-9 58 3q28 10 43 53m45 0q31-64 44-50 13 15-12 63" fill="${body}" stroke="#805f4d" stroke-width="4"/><path d="M69 43Q53 8 61 12q14 6 24 33m66-2q18-36 24-33 6 5-10 37" fill="#f3aeb0"/>`;
    if (type.ears === "bear") ears = `<circle cx="70" cy="50" r="23" fill="${body}" stroke="#805f4d" stroke-width="4"/><circle cx="181" cy="50" r="23" fill="${body}" stroke="#805f4d" stroke-width="4"/><circle cx="70" cy="50" r="11" fill="#d99b83"/><circle cx="181" cy="50" r="11" fill="#d99b83"/>`;
    if (type.ears === "dragon") ears = `<path d="m59 65-32-37 47 15m97 22 32-37-47 15" fill="${body}" stroke="#668667" stroke-width="4" stroke-linejoin="round"/><path d="m92 35 14-29 12 27m21 0 16-26 8 32" fill="#e9a77e" stroke="#668667" stroke-width="3"/>`;
    let addOns = "";
    if (grown >= 1) addOns += `<path d="M81 148q43 25 86 0" fill="none" stroke="#f4d880" stroke-width="6" stroke-linecap="round"/><circle cx="84" cy="150" r="5" fill="#f1cc6b"/>`;
    if (grown >= 2) addOns += `<path d="M59 111q-35-20-20 12 10 22 31 12" fill="${body}" stroke="#805f4d" stroke-width="4"/>`;
    if (grown >= 3) addOns += `<path d="M167 144 208 113l-10 31 29-8-35 31" fill="#91b894" stroke="#fff9e8" stroke-width="3"/>`;
    if (grown >= 4) addOns += `<circle cx="68" cy="72" r="6" fill="#f5d477"/><circle cx="188" cy="90" r="5" fill="#f5d477"/><path d="m118 0 3 10m-9-5 9 5 7-7" stroke="#f5d477" stroke-width="4" stroke-linecap="round"/>`;
    const equipped = state.equipped;
    let accessory = "";
    for (const id of Object.values(equipped)) { const item = items.find(it => it.id === id); if (item) accessory += `<text x="125" y="${item.kind === "neck" ? "168" : item.kind === "face" ? "108" : "34"}" text-anchor="middle" font-size="30">${item.emoji}</text>`; }
    return `<svg viewBox="0 0 250 250" role="img" aria-label="${esc(state.name)} the ${label(type)}"><g transform="translate(${125 - 125 * scale},${125 - 125 * scale}) scale(${scale})">${addOns}${ears}<ellipse cx="125" cy="145" rx="74" ry="78" fill="${body}" stroke="#805f4d" stroke-width="4"/><ellipse cx="125" cy="165" rx="42" ry="43" fill="${belly}"/><ellipse cx="99" cy="111" rx="5" ry="8" fill="#4a3c36"/><ellipse cx="151" cy="111" rx="5" ry="8" fill="#4a3c36"/><ellipse cx="83" cy="127" rx="10" ry="6" fill="#e89389" opacity=".7"/><ellipse cx="167" cy="127" rx="10" ry="6" fill="#e89389" opacity=".7"/><path d="M119 124q6-7 12 0-1 8-6 8t-6-8" fill="#805f4d"/><path d="M125 131q-7 10-14 3m14-3q7 10 14 3" fill="none" stroke="#805f4d" stroke-width="2.5" stroke-linecap="round"/><path d="M76 183q-18 17-1 25 13 5 24-13m75-12q18 17 1 25-13 5-24-13" fill="${body}" stroke="#805f4d" stroke-width="3"/><ellipse cx="125" cy="209" rx="24" ry="8" fill="${belly}"/>${accessory}</g></svg>`;
  }

  function questCard(quest, large = false) {
    const done = Boolean(state.completed[todayKey()]?.includes(quest.id));
    const custom = quest.custom;
    return `<article class="quest-card ${done ? "completed" : ""}"><span class="quest-reward">✦ ${quest.xp} EXP · ● ${quest.coins}</span><div class="quest-icon">${esc(quest.icon)}</div><h3>${esc(label(quest))}</h3><p>${esc(state.lang === "ko" ? quest.descKo || "오늘의 작은 성취를 기록해요." : quest.descEn || "Count this little win today.")}</p><button class="quest-complete ${done ? "done" : ""}" data-quest="${esc(quest.id)}" ${done ? "disabled" : ""}>${done ? "✓ " + (state.lang === "ko" ? "완료" : "Done") : (state.lang === "ko" ? "완료하기" : "I did it")} ${done ? "" : "→"}</button></article>`;
  }

  function renderStats() {
    $("#stat-list").innerHTML = Object.entries(statMeta).map(([key, meta]) => {
      const value = state.stats[key] || 0, percent = Math.min(100, value * 4);
      return `<div class="stat-item"><span class="stat-symbol">${meta.icon}</span><span>${label(meta)}</span><b>${value}</b><div class="stat-track"><i style="width:${percent}%"></i></div></div>`;
    }).join("");
  }
  function renderLog(target) {
    const log = state.history.slice(0, 8);
    target.innerHTML = log.length ? log.map(entry => `<div class="activity-row"><span class="activity-log-icon">${esc(entry.icon)}</span><div class="activity-row-copy"><strong>${esc(entry.name)}</strong><small>${new Date(entry.date).toLocaleDateString(state.lang === "ko" ? "ko-KR" : "en-US", { month: "short", day: "numeric" })} · ${esc(entry.category)}</small></div><span class="activity-xp">+${entry.xp} EXP</span></div>`).join("") : `<div class="empty-log">${esc(t("emptyLog"))}</div>`;
  }
  function renderShop() {
    $("#shop-coins").textContent = state.coins;
    const list = shopTab === "shop" ? items : items.filter(item => state.inventory.includes(item.id));
    $("#item-grid").innerHTML = list.map(item => {
      const owned = state.inventory.includes(item.id), equipped = Object.values(state.equipped).includes(item.id);
      const action = owned ? (equipped ? t("wearing") : t("wear")) : `● ${item.price}`;
      return `<article class="item-card"><div class="item-art"><span>${item.emoji}</span></div><h3>${label(item)}</h3><p>${state.lang === "ko" ? "캐릭터를 위한 작은 선물" : "A little treat for your pal"}</p><button class="item-buy ${owned ? "owned" : ""} ${equipped ? "equipped" : ""}" data-item="${item.id}" ${equipped ? "disabled" : ""}>${action}</button></article>`;
    }).join("") || `<div class="empty-log">${state.lang === "ko" ? "아직 보유한 아이템이 없어요. 상점에서 구경해보세요!" : "No treasures yet. Find a little something in the shop!"}</div>`;
  }
  function render() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(node => { node.textContent = t(node.dataset.i18n); });
    const progression = stageProgress(), idx = progression.i;
    $("#coin-count").textContent = state.coins;
    $("#pet-name").textContent = state.name;
    $("#side-name").textContent = state.name;
    $("#pet-type-label").textContent = label(types[state.pet] || types.cat);
    $("#avatar-mini").textContent = types[state.pet]?.emoji || "🐱";
    $("#level-number").textContent = level();
    $("#card-level").textContent = level();
    $("#stage-chip").textContent = label(progression.current).toUpperCase();
    $("#next-stage").textContent = label({ en: progression.next.nextEn, ko: progression.next.nextKo });
    $("#xp-remaining").textContent = progression.remaining ? `${progression.remaining} EXP ${state.lang === "ko" ? "남았어요" : "to go"}` : (state.lang === "ko" ? "최고 단계에 도달했어요!" : "Max evolution reached!");
    $("#xp-current").textContent = state.xp;
    $("#xp-next").textContent = progression.next.min || state.xp;
    const pct = progression.i === stages.length - 1 ? 100 : Math.min(100, progression.currentXp / progression.span * 100);
    $("#xp-fill").style.width = `${pct}%`;
    $(".xp-pet").style.left = `calc(${pct}% - 5px)`;
    $("#xp-copy").textContent = state.lang === "ko" ? `${state.name}와 함께 매일 조금씩 성장해요.` : `Every little step helps ${state.name} grow.`;
    $("#pet-art").innerHTML = petSvg();
    renderStats();
    const activeQuests = allQuests().slice(0, 3);
    $("#home-quests").innerHTML = activeQuests.map(q => questCard(q)).join("");
    $("#all-quests").innerHTML = allQuests().map(q => questCard(q, true)).join("");
    $("#quest-count").textContent = allQuests().filter(q => !state.completed[todayKey()]?.includes(q.id)).length;
    renderLog($("#activity-log"));
    renderLog($("#profile-log"));
    renderShop();
    $("#pet-picker").innerHTML = Object.entries(types).map(([id, pet]) => `<button class="pet-option ${state.pet === id ? "selected" : ""}" data-pet="${id}" title="${label(pet)}">${pet.emoji}</button>`).join("");
    $("#collection-feature").innerHTML = `<div class="collection-pet">${petSvg()}</div><div class="collection-copy"><span class="stage-chip">${label(progression.current).toUpperCase()}</span><h3>${esc(state.name)}’s story</h3><p>${state.xp} EXP · ${state.history.length} ${state.lang === "ko" ? "개의 성취" : "little wins"} · ${label(types[state.pet])}</p></div><span class="collection-xp">LV. ${level()}</span>`;
    $("#stage-collection").innerHTML = stages.map((s, i) => `<article class="stage-card ${i > idx ? "locked" : ""}"><div class="stage-icon">${i <= idx ? types[state.pet].emoji : "🔒"}</div><strong>${label(s)}</strong><small>${i <= idx ? (i === idx ? (state.lang === "ko" ? "현재 단계" : "Current stage") : "✓ " + (state.lang === "ko" ? "발견함" : "Discovered")) : `${s.min} EXP`}</small></article>`).join("");
    const days = new Set(state.history.map(h => h.date)).size;
    $("#profile-stats").innerHTML = [
      ["✦", state.xp, t("totalXp")], ["↗", state.history.length, t("questsDone")], ["♧", level(), t("currentLevel")], ["♡", days, state.lang === "ko" ? "성장한 날" : "days showing up"],
    ].map(stat => `<article class="profile-stat"><span class="profile-stat-icon">${stat[0]}</span><strong>${stat[1]}</strong><span>${stat[2]}</span></article>`).join("");
    $("#streak-number").textContent = state.streak || 1;
    $("#pet-speech").textContent = t("petHello");
    const activePage = $(".page-section.active")?.id.replace("page-", "") || "home";
    $("#page-title").textContent = t({ home: "home", quests: "quests", inventory: "closet", collection: "collection", profile: "profile" }[activePage]);
    save();
  }
  function showToast(message) {
    const node = $("#toast"); node.textContent = message; node.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => node.classList.remove("show"), 2600);
  }
  function openModal(content) {
    $("#modal").innerHTML = content;
    $("#modal-backdrop").classList.add("open");
    $("#modal-backdrop").setAttribute("aria-hidden", "false");
    setTimeout(() => $("#modal input")?.focus(), 50);
  }
  function closeModal() { $("#modal-backdrop").classList.remove("open"); $("#modal-backdrop").setAttribute("aria-hidden", "true"); }
  function petSetup(isFirst = false) {
    let selected = state.pet;
    openModal(`<h2>${t(isFirst ? "guestTitle" : "choosePal")}</h2><p>${t(isFirst ? "guestDesc" : "choosePalDesc")}</p><span class="modal-label">${t("choosePal")}</span><div class="modal-pets">${Object.entries(types).map(([id, pet]) => `<button class="modal-pet ${selected === id ? "selected" : ""}" data-modal-pet="${id}">${pet.emoji}<small>${label(pet)}</small></button>`).join("")}</div><label class="modal-label" for="setup-name">${t("petName")}</label><input class="modal-input" id="setup-name" maxlength="20" placeholder="${t("nameHint")}" value="${isFirst ? "" : esc(state.name)}"><div class="modal-actions"><button class="modal-cancel" data-close>${t("cancel")}</button><button class="modal-submit" id="setup-submit">${t(isFirst ? "startJourney" : "save")}</button></div>`);
    $$(".modal-pet").forEach(button => button.addEventListener("click", () => { selected = button.dataset.modalPet; $$(".modal-pet").forEach(b => b.classList.toggle("selected", b === button)); }));
    $("#setup-submit").addEventListener("click", () => {
      state.pet = selected;
      state.name = $("#setup-name").value.trim().slice(0, 20) || (state.lang === "ko" ? "모찌" : "Mochi");
      state.firstVisit = false; closeModal(); render();
      if (isFirst) showToast(state.lang === "ko" ? `${state.name}와 여정을 시작해요!` : `Your journey with ${state.name} begins!`);
    });
    $("[data-close]").addEventListener("click", closeModal);
  }
  function addCustomQuest() {
    openModal(`<h2>${t("addQuest")}</h2><p>${t("questReward")}</p><label class="modal-label" for="custom-name">${t("questName")}</label><input class="modal-input" id="custom-name" maxlength="50" placeholder="${t("questNameHint")}"><div class="modal-actions"><button class="modal-cancel" data-close>${t("cancel")}</button><button class="modal-submit" id="custom-submit">${t("saveQuest")}</button></div>`);
    $("[data-close]").addEventListener("click", closeModal);
    $("#custom-submit").addEventListener("click", () => {
      const name = $("#custom-name").value.trim();
      if (!name) { $("#custom-name").focus(); return; }
      const id = `custom-${Date.now()}`;
      customQuests.unshift({ id, custom: true, icon: "✨", en: name, ko: name, descEn: "A little win that matters to you.", descKo: "나에게 의미 있는 작은 성취예요.", xp: 20, coins: 10, stat: "courage" });
      state.customQuests = customQuests;
      closeModal(); navigate("quests"); showToast(state.lang === "ko" ? "나만의 퀘스트를 추가했어요!" : "Your quest is ready!");
      render();
    });
  }
  function completeQuest(id) {
    const quest = allQuests().find(q => q.id === id);
    if (!quest) return;
    const day = todayKey();
    state.completed[day] ||= [];
    if (state.completed[day].includes(id)) { showToast(t("alreadyDone")); return; }
    const oldStage = currentStageIndex();
    state.completed[day].push(id);
    state.xp += quest.xp; state.coins += quest.coins;
    if (quest.stat) state.stats[quest.stat] = (state.stats[quest.stat] || 0) + 1;
    state.history.unshift({ id, name: label(quest), category: quest.custom ? (state.lang === "ko" ? "나만의 퀘스트" : "Custom quest") : label(quest), icon: quest.icon, xp: quest.xp, date: new Date().toISOString() });
    const yday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (state.lastActive !== day) state.streak = state.lastActive === yday ? (state.streak || 1) + 1 : 1;
    state.lastActive = day;
    render();
    const message = t("questDone").replace("{xp}", quest.xp).replace("{coins}", quest.coins);
    if (currentStageIndex() > oldStage) {
      openModal(`<div style="text-align:center;font-size:42px;margin-bottom:8px">✨</div><h2 style="text-align:center">${t("congratulations")}</h2><p style="text-align:center">${t("evolveText")}</p><div style="display:grid;place-items:center;width:120px;height:120px;margin:auto;background:#edf2e9;border-radius:50%">${petSvg()}</div><div class="modal-actions" style="justify-content:center"><button class="modal-submit" data-close>${t("close")}</button></div>`);
      $("[data-close]").addEventListener("click", closeModal);
    } else showToast(message);
  }
  function navigate(page) {
    $$(".page-section").forEach(section => section.classList.toggle("active", section.id === `page-${page}`));
    $$(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.page === page));
    const titleKey = { home: "home", quests: "quests", inventory: "closet", collection: "collection", profile: "profile" }[page];
    $("#page-title").textContent = t(titleKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function share() {
    const text = `${state.name} and I are growing together! ${state.xp} EXP, Level ${level()}. Grow yourself. Grow your pet.`;
    if (navigator.share) navigator.share({ title: "lifepet", text }).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(`${text} ${location.href}`).then(() => showToast(t("shareCopied"))).catch(() => showToast(text));
    else showToast(text);
  }

  document.addEventListener("click", event => {
    const pageButton = event.target.closest("[data-page]");
    if (pageButton) { navigate(pageButton.dataset.page); return; }
    const questButton = event.target.closest("[data-quest]");
    if (questButton) { completeQuest(questButton.dataset.quest); return; }
    const itemButton = event.target.closest("[data-item]");
    if (itemButton) {
      const item = items.find(i => i.id === itemButton.dataset.item);
      if (!item) return;
      if (!state.inventory.includes(item.id)) {
        if (state.coins < item.price) { showToast(t("notEnough")); return; }
        state.coins -= item.price; state.inventory.push(item.id); showToast(t("itemBought"));
      }
      state.equipped[item.kind] = item.id; render(); showToast(t("equipped")); return;
    }
    const petButton = event.target.closest("[data-pet]");
    if (petButton) { state.pet = petButton.dataset.pet; render(); return; }
    const shopButton = event.target.closest("[data-shop-tab]");
    if (shopButton) { shopTab = shopButton.dataset.shopTab; $$(".shop-tab").forEach(b => b.classList.toggle("active", b === shopButton)); renderShop(); }
  });
  $("#language-toggle").addEventListener("click", () => { state.lang = state.lang === "en" ? "ko" : "en"; $("#language-toggle").textContent = state.lang === "en" ? "한" : "EN"; render(); });
  $("#rename-pet").addEventListener("click", () => petSetup(false));
  $("#add-quest").addEventListener("click", addCustomQuest);
  $("#add-quest-secondary").addEventListener("click", addCustomQuest);
  $("#share-button").addEventListener("click", share);
  $("#pet-mood").addEventListener("click", () => { const key = `petMood${Math.floor(Math.random() * 3) + 1}`; $("#pet-speech").textContent = t(key); });
  $("#reset-progress").addEventListener("click", () => {
    if (!window.confirm(t("resetConfirm"))) return;
    localStorage.removeItem(STORAGE_KEY); state = freshState(); render(); navigate("home"); petSetup(true);
  });
  $("#modal-backdrop").addEventListener("click", event => { if (event.target.id === "modal-backdrop") closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
  $("#language-toggle").textContent = state.lang === "en" ? "한" : "EN";
  render();
  if (state.firstVisit) petSetup(true);
})();
