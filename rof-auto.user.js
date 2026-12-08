// ==UserScript==
// @name         RO Forever 自动助手
// @namespace    https://github.com/rzj0506/rof-auto
// @version      1.6.2
// @description  自动重刷副本、按职业选择技能、走位和拾取 RO Forever 掉落。
// @match        https://ro-forever.com/play/*
// @run-at       document-idle
// @grant        none
// @sandbox      raw
// @noframes
// @homepageURL  https://github.com/rzj0506/rof-auto
// @updateURL    https://raw.githubusercontent.com/rzj0506/rof-auto/main/rof-auto.user.js
// @downloadURL  https://raw.githubusercontent.com/rzj0506/rof-auto/main/rof-auto.user.js
// ==/UserScript==

(() => {
  'use strict';

  // Use the game catalog to show the active job’s priorities in town, before a run begins.
  const JOB_SKILLS = {
    acolyte: [
      'al_holylight', 'al_demonbane', 'al_ruwach', 'al_heal', 'al_blessing', 'al_incagi',
      'al_decagi',
    ],
    alchemist: [
      'mc_mammonite', 'mc_cartrevolution', 'mc_loud', 'mc_overcharge', 'mc_inccarry', 'mc_pushcart',
      'am_axemastery', 'am_learningpotion', 'am_demonstration', 'am_acidterror', 'am_potionpitcher', 'am_cannibalize',
      'am_spheremine',
    ],
    archer: [
      'ac_double', 'ac_shower', 'ac_concentration', 'ac_owl', 'ac_vulture',
    ],
    assassin: [
      'tf_double', 'tf_miss', 'tf_poison', 'tf_sprinklesand', 'tf_steal', 'as_sonicblow',
      'as_grimtooth', 'as_enchantpoison', 'as_splasher', 'as_venomdust', 'as_cloaking', 'as_katar',
    ],
    bard: [
      'ac_double', 'ac_shower', 'ac_concentration', 'ac_owl', 'ac_vulture', 'ba_musicallesson',
      'ba_musicalstrike', 'ba_dissonance', 'ba_frostjoke', 'ba_assassincross', 'ba_poembragi', 'ba_whistle',
      'ba_appleidun', 'bd_lullaby', 'bd_drumbattlefield',
    ],
    blacksmith: [
      'mc_mammonite', 'mc_cartrevolution', 'mc_loud', 'mc_overcharge', 'mc_inccarry', 'mc_pushcart',
      'bs_hammerfall', 'bs_adrenaline', 'bs_overthrust', 'bs_weaponperfect', 'bs_maximize', 'bs_axe',
    ],
    crusader: [
      'sm_bash', 'sm_magnum', 'sm_endure', 'sm_sword', 'sm_recovery', 'kn_riding',
      'kn_cavaliermastery', 'cr_trust', 'al_demonbane', 'al_heal', 'cr_autoguard', 'cr_shieldcharge',
      'cr_shieldboomerang', 'cr_reflectshield', 'cr_holycross', 'cr_grandcross', 'sm_twohand', 'kn_spearmastery',
      'cr_spearquicken',
    ],
    dancer: [
      'ac_double', 'ac_shower', 'ac_concentration', 'ac_owl', 'ac_vulture', 'dc_dancinglesson',
      'dc_throwarrow', 'dc_uglydance', 'dc_scream', 'dc_fortunekiss', 'dc_serviceforyou', 'dc_dontforgetme',
      'bd_ringnibelungen', 'bd_drumbattlefield',
    ],
    hunter: [
      'ac_double', 'ac_shower', 'ac_concentration', 'ac_owl', 'ac_vulture', 'ht_falcon',
      'ht_blitzbeat', 'ht_claymoretrap', 'ht_landmine', 'ht_freezingtrap', 'ht_anklesnare',
    ],
    knight: [
      'sm_bash', 'sm_magnum', 'sm_endure', 'sm_sword', 'sm_recovery', 'kn_riding',
      'kn_cavaliermastery', 'kn_pierce', 'kn_spearstab', 'kn_bowlingbash', 'kn_brandishspear', 'kn_spearboomerang',
      'kn_autocounter', 'kn_twohandquicken', 'sm_twohand', 'kn_spearmastery',
    ],
    mage: [
      'mg_firebolt', 'mg_coldbolt', 'mg_frostdiver', 'mg_lightningbolt', 'mg_napalmbeat',
      'mg_fireball', 'mg_thunderstorm', 'mg_srecovery', 'mg_energycoat',
    ],
    merchant: [
      'mc_mammonite', 'mc_cartrevolution', 'mc_loud', 'mc_overcharge', 'mc_inccarry', 'mc_pushcart',
    ],
    monk: [
      'al_demonbane', 'al_ruwach', 'al_heal', 'al_blessing', 'al_incagi', 'al_decagi',
      'mo_ironhand', 'mo_callspirits', 'mo_absorbspirits', 'mo_fingeroffensive', 'mo_investigate',
      'mo_tripleattack', 'mo_chaincombo', 'mo_combofinish', 'mo_explosionspirits', 'mo_extremityfist', 'mo_steelbody',
    ],
    novice: [
      'nv_basic', 'nv_firstaid',
    ],
    priest: [
      'al_holylight', 'al_demonbane', 'al_ruwach', 'al_heal', 'al_blessing', 'al_incagi',
      'al_decagi', 'pr_magnus', 'pr_sanctuary', 'pr_kyrie', 'pr_gloria', 'pr_suffragium',
      'pr_lexaeterna', 'pr_aspersio', 'al_crucis', 'pr_macemastery',
    ],
    rogue: [
      'tf_double', 'tf_miss', 'tf_poison', 'tf_sprinklesand', 'tf_steal', 'sm_sword',
      'ac_vulture', 'ac_double', 'rg_snatcher', 'rg_backstap', 'rg_raid', 'rg_intimidate',
      'rg_stripweapon', 'rg_plagiarism',
    ],
    sage: [
      'mg_firebolt', 'mg_coldbolt', 'mg_frostdiver', 'mg_lightningbolt', 'mg_napalmbeat',
      'mg_fireball', 'mg_thunderstorm', 'mg_srecovery', 'mg_energycoat', 'wz_earthspike', 'wz_heavendrive', 'sa_advancedbook',
      'sa_dragonology', 'sa_autospell', 'sa_freecast', 'sa_volcano', 'sa_deluge', 'sa_violentgale',
      'sa_abracadabra',
    ],
    supernovice: [
      'sm_bash', 'sm_magnum', 'sm_endure', 'sm_sword', 'sm_recovery',
      'mg_firebolt', 'mg_coldbolt', 'mg_lightningbolt', 'mg_frostdiver', 'mg_napalmbeat', 'mg_fireball',
      'mg_thunderstorm', 'mg_srecovery', 'al_heal', 'al_blessing', 'al_incagi', 'al_decagi',
      'al_demonbane', 'al_ruwach', 'al_angelus', 'al_crucis', 'mc_mammonite', 'mc_inccarry',
      'mc_overcharge', 'mc_pushcart', 'ac_owl', 'ac_concentration', 'tf_double', 'tf_miss',
      'tf_poison', 'tf_steal',
    ],
    swordman: [
      'sm_bash', 'sm_magnum', 'sm_endure', 'sm_sword', 'sm_twohand', 'sm_recovery',
    ],
    thief: [
      'tf_double', 'tf_miss', 'tf_poison', 'tf_sprinklesand', 'tf_steal',
    ],
    wizard: [
      'mg_firebolt', 'mg_coldbolt', 'mg_frostdiver', 'mg_lightningbolt', 'mg_napalmbeat',
      'mg_fireball', 'mg_thunderstorm', 'mg_srecovery', 'mg_energycoat', 'wz_stormgust', 'wz_vermilion', 'wz_meteor',
      'wz_jupitel', 'wz_heavendrive',
    ],
  };
  // Use traditional RO skill terminology in simplified Chinese and keep the game's English names.
  const SKILL_NAMES = {
    ac_concentration: "心神凝聚(Improve Concentration)",
    ac_double: "二连矢(Double Strafe)",
    ac_owl: "鹗枭之眼(Owl's Eye)",
    ac_shower: "箭雨(Arrow Shower)",
    ac_vulture: "苍鹰之眼(Vulture's Eye)",
    al_angelus: "天使之障壁(Angelus)",
    al_blessing: "天使之赐福(Blessing)",
    al_crucis: "天使之光(Signum Crucis)",
    al_decagi: "缓速术(Decrease AGI)",
    al_demonbane: "天使之击(Demon Bane)",
    al_heal: "治愈术(Heal)",
    al_holylight: "神圣之光(Holy Light)",
    al_incagi: "加速术(Increase AGI)",
    al_ruwach: "光猎(Ruwach)",
    am_acidterror: "强酸攻击(Acid Terror)",
    am_axemastery: "斧头使用熟练度(Axe Mastery)",
    am_callhomun: "生命体召唤(Call Homunculus)",
    am_cannibalize: "生物调拨(Summon Flora)",
    am_demonstration: "火烟瓶投掷(Bomb)",
    am_learningpotion: "知识药水(Potion Research)",
    am_potionpitcher: "药水投掷(Aid Potion)",
    am_spheremine: "气泡虫召唤(Summon Marine Sphere)",
    as_cloaking: "伪装(Cloaking)",
    as_enchantpoison: "涂毒(Enchant Poison)",
    as_grimtooth: "无影之牙(Grimtooth)",
    as_katar: "拳刃修练(Katar Mastery)",
    as_sonicblow: "音速投掷(Sonic Blow)",
    as_splasher: "毒性感染(Venom Splasher)",
    as_venomdust: "病毒散播(Venom Dust)",
    ba_appleidun: "伊登的苹果(Song of Lutie)",
    ba_assassincross: "刺客的黄昏(Impressive Riff)",
    ba_dissonance: "不谐和音(Unchained Serenade)",
    ba_frostjoke: "冷笑话(Unbarring Octave)",
    ba_musicallesson: "操控乐器(Music Lessons)",
    ba_musicalstrike: "乐器攻击(Melody Strike)",
    ba_poembragi: "布莱奇之诗(Magic Strings)",
    ba_whistle: "吹口哨(Perfect Tablature)",
    basic_rod: "法杖攻击(Rod Attack)",
    bd_drumbattlefield: "战鼓震天(Battle Theme)",
    bd_lullaby: "摇篮曲(Lullaby)",
    bd_ringnibelungen: "尼贝隆根之戒指(Harmonic Lick)",
    bs_adrenaline: "速度激发(Adrenaline Rush)",
    bs_axe: "武器研究(Weaponry Research)",
    bs_hammerfall: "大地之击(Hammer Fall)",
    bs_maximize: "武器值最大化(Maximize Power)",
    bs_overthrust: "凶砍(Power-Thrust)",
    bs_weaponperfect: "无视体型攻击(Weapon Perfection)",
    cr_autoguard: "自动防御(Guard)",
    cr_grandcross: "圣十字审判(Grand Cross)",
    cr_holycross: "圣十字攻击(Holy Cross)",
    cr_reflectshield: "反射盾(Shield Reflect)",
    cr_shieldboomerang: "回旋盾击(Shield Boomerang)",
    cr_shieldcharge: "盾击(Smite)",
    cr_spearquicken: "长矛加速术(Spear Quicken)",
    cr_trust: "信任(Faith)",
    dc_dancinglesson: "练习舞蹈(Dance Lessons)",
    dc_dontforgetme: "勿忘我(Slow Grace)",
    dc_fortunekiss: "女神之吻(Lady Luck)",
    dc_scream: "惊声尖叫(Dazzler)",
    dc_serviceforyou: "为您服务(Gypsy's Kiss)",
    dc_throwarrow: "缠箭投掷(Slinging Arrow)",
    dc_uglydance: "丑陋之舞(Hip Shaker)",
    ht_anklesnare: "定位陷阱(Ankle Snare)",
    ht_blitzbeat: "闪电冲击(Blitz Beat)",
    ht_claymoretrap: "爆散陷阱(Claymore Trap)",
    ht_falcon: "驯鹰术(Falcon Mastery)",
    ht_freezingtrap: "霜冻陷阱(Freezing Trap)",
    ht_landmine: "地雷陷阱(Land Mine)",
    kn_autocounter: "反击(Counter Attack)",
    kn_bowlingbash: "怪物互击(Bowling Bash)",
    kn_brandishspear: "骑乘攻击(Brandish Spear)",
    kn_cavaliermastery: "骑兵修练(Cavalier Mastery)",
    kn_pierce: "连刺攻击(Pierce)",
    kn_riding: "骑乘术(Peco Peco Riding)",
    kn_spearboomerang: "投掷长矛攻击(Spear Boomerang)",
    kn_spearmastery: "长矛使用熟练度(Spear Mastery)",
    kn_spearstab: "长矛刺击(Spear Stab)",
    kn_twohandquicken: "双手剑攻击速度增加(Twohand Quicken)",
    mc_cartrevolution: "手推车攻击(Cart Revolution)",
    mc_discount: "低价买进(Discount)",
    mc_inccarry: "负重量上升(Enlarge Weight Limit)",
    mc_loud: "大声呐喊(Crazy Uproar)",
    mc_mammonite: "金钱攻击(Mammonite)",
    mc_overcharge: "高价卖出(Overcharge)",
    mc_pushcart: "手推车使用(Pushcart)",
    mg_coldbolt: "冰箭术(Cold Bolt)",
    mg_energycoat: "能量外套(Energy Coat)",
    mg_fireball: "火球术(Fire Ball)",
    mg_firebolt: "火箭术(Fire Bolt)",
    mg_frostdiver: "冰冻术(Frost Diver)",
    mg_lightningbolt: "雷击术(Lightning Bolt)",
    mg_napalmbeat: "心灵爆破(Napalm Beat)",
    mg_soulstrike: "圣灵召唤(Soul Strike)",
    mg_srecovery: "禅心(Increase SP Recovery)",
    mg_thunderstorm: "雷爆术(Thunder Storm)",
    mo_absorbspirits: "吸气(Absorb Spirit Sphere)",
    mo_callspirits: "蓄气(Summon Spirit Sphere)",
    mo_chaincombo: "连环全身掌(Raging Quadruple Blow)",
    mo_combofinish: "猛龙夸强(Raging Thrust)",
    mo_explosionspirits: "爆气(Fury)",
    mo_extremityfist: "阿修罗霸凰拳(Asura Strike)",
    mo_fingeroffensive: "弹指神通(Throw Spirit Sphere)",
    mo_investigate: "浸透劲(Occult Impaction)",
    mo_ironhand: "铁砂掌(Iron Fists)",
    mo_steelbody: "金刚不坏(Mental Strength)",
    mo_tripleattack: "六合拳(Raging Trifecta Blow)",
    nv_basic: "基本技能(Basic Skill)",
    nv_firstaid: "紧急治疗(First Aid)",
    pr_aspersio: "撒水祈福(Aspersio)",
    pr_gloria: "幸运之颂歌(Gloria)",
    pr_impositio: "神威祈福(Impositio Manus)",
    pr_kyrie: "霸邪之阵(Kyrie Eleison)",
    pr_lexaeterna: "天使之怒(Lex Aeterna)",
    pr_macemastery: "权杖使用熟练度(Mace Mastery)",
    pr_magnificat: "圣母之颂歌(Magnificat)",
    pr_magnus: "十字驱魔攻击(Magnus Exorcismus)",
    pr_sanctuary: "光耀之堂(Sanctuary)",
    pr_suffragium: "牺牲祈福(Suffragium)",
    rg_backstap: "背刺(Back Stab)",
    rg_intimidate: "胁持(Snatch)",
    rg_plagiarism: "抄袭(Intimidate)",
    rg_raid: "潜击(Sightless Mind)",
    rg_snatcher: "强夺(Gank)",
    rg_stripweapon: "卸除武器(Divest Weapon)",
    sa_abracadabra: "随机技能(Hocus-pocus)",
    sa_advancedbook: "进化之书(Study)",
    sa_autospell: "自动念咒(Hindsight)",
    sa_deluge: "水元素领域(Deluge)",
    sa_dragonology: "龙知识(Dragonology)",
    sa_freecast: "自由施法(Free Cast)",
    sa_violentgale: "风元素领域(Whirlwind)",
    sa_volcano: "火元素领域(Volcano)",
    sm_bash: "狂击(Bash)",
    sm_endure: "霸体(Endure)",
    sm_magnum: "怒爆(Magnum Break)",
    sm_recovery: "快速恢复(Increase HP Recovery)",
    sm_sword: "单手剑使用熟练度(Sword Mastery)",
    sm_twohand: "双手剑使用熟练度(Two-Handed Sword Mastery)",
    sn_fury: "爆气(Fury)",
    tf_double: "二刀连击(Double Attack)",
    tf_miss: "残影(Improve Dodge)",
    tf_poison: "施毒(Envenom)",
    tf_sprinklesand: "喷砂(Sand Attack)",
    tf_steal: "偷窃(Steal)",
    wz_earthspike: "地震术(Earth Spike)",
    wz_heavendrive: "崩裂术(Heaven's Drive)",
    wz_jupitel: "雷鸣术(Jupitel Thunder)",
    wz_meteor: "陨石术(Meteor Storm)",
    wz_stormgust: "暴风雪(Storm Gust)",
    wz_vermilion: "怒雷强击(Lord of Vermilion)",
  };

  const JOB_NAMES = {
    acolyte: '服事', alchemist: '炼金术士', archer: '弓箭手', assassin: '刺客',
    bard: '吟游诗人', blacksmith: '铁匠', crusader: '十字军', dancer: '舞娘',
    hunter: '猎人', knight: '骑士', mage: '魔法师', merchant: '商人', monk: '武僧',
    novice: '初心者', priest: '牧师', rogue: '流氓', sage: '贤者', supernovice: '超级初心者',
    swordman: '剑士', thief: '盗贼', wizard: '巫师',
  };
  const SETTING_KEY = 'rof-auto.preferences.v1';
  const VERSION = '1.6.2';
  const TOGGLES = {
    repeat: '重复刷副本', skills: '自动选技能', rarity: '稀有度优先',
    move: '自动走位', loot: '自动拾取',
  };
  const SKILL_MODES = {
    al_holylight: 'cast', al_demonbane: 'melee', al_crucis: 'melee',
    pr_aspersio: 'melee', pr_macemastery: 'melee',
  };
  const settings = loadSettings();
  const CELL = 5;
  const ROUTE_RADIUS = 38;
  const LOOT_ROUTE_RADIUS = 64;
  const LOOT_MAGNET_RANGE = 40;
  const TICK_MS = 65;
  const LOOKAHEAD = 0.75;
  const SAFE_MARGIN = 8;
  const OPEN_CLEARANCE = 4;
  const BRANCH_DEPTH = 3;
  const GATE_SEARCH_STEPS = 36;
  const PATROL_STEPS = 15;
  const ESCAPE_STEPS = 22;
  const ESCAPE_REPLAN = 1.25;
  const FIELD_LOOKAHEAD = 2.8;
  const FIELD_STEP = 1 / 12;
  const FIELD_TURN_AFTER = 0.25;
  const pickDelay = 550;

  let enabled = false;
  let activeRun;
  let skillListKey = '';
  let townSkillSnapshot;
  let townRead;
  let anchor;
  let routes;
  let terrain;
  let patrolPlan;
  let escapePlan;
  let lootPlan;
  let lootScanAfter = 0;
  let deferredLoot = new WeakMap();
  let motionProbe;
  let enemyMotion = new WeakMap();
  let pickAttempt;
  let observedPick;
  let opening;
  let retryAttempt;
  let manualUntil = 0;
  let lastDirection = '';
  const heldKeys = new Set();
  const manualKeys = new Set();
  const seenSkills = new Map();
  const directions = [
    [-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1],
  ];
  const movementCodes = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyS', 'KeyA', 'KeyD']);

  function loadSettings() {
    let saved;
    try {
      saved = JSON.parse(localStorage.getItem(SETTING_KEY));
    } catch {
      saved = null;
    }
    const result = {
      openingSkills: saved?.openingSkills === true,
      openingCount: normalizePriority(saved?.openingCount),
    };
    for (const name of Object.keys(TOGGLES)) result[name] = saved?.[name] !== false;
    for (const key of ['priorities', 'openingPriorities']) {
      const byJob = result[key] = Object.create(null);
      for (const [job, priorities] of Object.entries(saved?.[key] ?? {})) {
        if (!isGameId(job) || !priorities || typeof priorities !== 'object') continue;
        const perJob = byJob[job] = Object.create(null);
        for (const [id, value] of Object.entries(priorities)) {
          if (isGameId(id)) perJob[id] = normalizePriority(value);
        }
      }
    }
    const point = saved?.panelPosition;
    if (Number.isFinite(point?.right) && Number.isFinite(point?.bottom)) result.panelPosition = point;
    return result;
  }

  function isGameId(id) {
    return typeof id === 'string' && /^[a-z][a-z0-9_]*$/.test(id);
  }

  function normalizePriority(value) {
    return Math.max(0, Math.min(999, Math.trunc(Number(value) || 0)));
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTING_KEY, JSON.stringify(settings));
    } catch {
      // Settings remain active in the current tab if storage is unavailable.
    }
  }

  function fiberProperty(element, prefix) {
    return element && Object.keys(element).find(key => key.startsWith(prefix));
  }

  // Read the visible game's props and refs. Actions still go through its input handlers.
  function readGame() {
    const root = document.getElementById('root');
    const key = fiberProperty(root, '__reactContainer$');
    const current = root?.[key]?.stateNode?.current;
    const view = { root };
    const pending = current ? [current] : [];
    while (pending.length) {
      const node = pending.pop();
      const props = node.memoizedProps;
      if (props?.run?.job?.id && Number.isFinite(props.run.t)) {
        if (typeof props.onRetry === 'function') view.result = props;
        if (typeof props.onChoose === 'function' && Number.isFinite(props.gatW)) view.hud = props;
      }
      if (Array.isArray(props?.pick?.options) && typeof props.onChoose === 'function') {
        view.picker = props;
      }
      if (typeof props?.character?.job === 'string' && typeof props.onEquipSlot === 'function') {
        view.townCharacter = props.character;
      }
      if (Array.isArray(props?.characters) && typeof props.onPlay === 'function') {
        view.selectedCharacter = props.characters.find(character => character.id === props.selected);
      }
      if (typeof props?.bar?.onSkills === 'function' && typeof props.bar.skills === 'boolean') {
        view.skillBar = props.bar;
      }
      if (Array.isArray(props?.job?.skills) && typeof props.spell === 'boolean' &&
          props.discovered && typeof props.onClose === 'function') {
        view.skillWindow = { node, props };
      }
      if (!view.engine && typeof node.type === 'function') {
        for (let hook = node.memoizedState; hook; hook = hook.next) {
          const ref = hook.memoizedState?.current;
          if (ref?.container?.contains && ref.cam && ref.keys instanceof Set && typeof ref.stopRun === 'function') {
            view.engine = ref;
            break;
          }
        }
      }
      if (node.sibling) pending.push(node.sibling);
      if (node.child) pending.push(node.child);
    }
    return view;
  }

  function changeRun(run) {
    if (activeRun === run) return;
    setMovement([]);
    activeRun = run;
    anchor = run ? { x: run.x, z: run.z, gat: run.gat } : null;
    routes = null;
    patrolPlan = null;
    escapePlan = null;
    lootPlan = null;
    lootScanAfter = 0;
    deferredLoot = new WeakMap();
    motionProbe = null;
    enemyMotion = new WeakMap();
    pickAttempt = null;
    observedPick = null;
    opening = { hits: 0, rerolled: false, banished: false };
    retryAttempt = null;
    lastDirection = '';
  }

  function rankOption(option) {
    if (option.kind !== 'skill') return 0;
    const tier = Number(option.upgrade);
    // Only the rare badges outrank configured priorities. Tier 1 is an ordinary effect.
    if (option.snUpgrade || tier === 3) return 3;
    return tier === 2 ? 2 : 0;
  }

  function skillChoices(run) {
    const choices = [];
    for (const [index, option] of run.pick.options.entries()) {
      if (option.kind !== 'skill' || !isGameId(option.id)) continue;
      const level = Math.max(option.level ?? 0, run.skills?.get(option.id) ?? 0);
      const levelsUp = Number.isFinite(option.maxLevel) && level < option.maxLevel;
      const hasEffect = Boolean(option.upgrade || option.snUpgrade);
      choices.push({ option, index, levelsUp, hasEffect, rarity: rankOption(option) });
    }
    return choices;
  }

  function bestSkill(run, choices, priorities, openingFirst = false) {
    const order = new Map((run.job.skills ?? JOB_SKILLS[run.job.id] ?? []).map((id, index) => [id, index]));
    const candidates = choices.filter(choice => choice.levelsUp || choice.hasEffect).map(choice => ({
      ...choice, priority: priorities[choice.option.id] ?? 0,
    }));
    return candidates.filter(({ priority }) => priority > 0).sort((a, b) => {
      const rarity = settings.rarity ? b.rarity - a.rarity : 0;
      const priority = b.priority - a.priority;
      return (openingFirst ? priority || rarity : rarity || priority) ||
        (order.get(a.option.id) ?? order.size) - (order.get(b.option.id) ?? order.size) ||
        a.option.id.localeCompare(b.option.id);
    })[0];
  }

  function fallbackSkill(choices) {
    let pool = choices.filter(choice => choice.hasEffect);
    if (!pool.length) pool = choices.filter(choice => choice.levelsUp);
    if (!pool.length) return;
    if (settings.rarity) {
      const rarity = Math.max(...pool.map(choice => choice.rarity));
      pool = pool.filter(choice => choice.rarity === rarity);
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function activeOpeningPriorities(job) {
    if (!settings.openingSkills || opening.hits >= settings.openingCount) return null;
    const priorities = settings.openingPriorities[job];
    return priorities && Object.values(priorities).some(value => value > 0) ? priorities : null;
  }

  function banishCandidate(pick, priorities) {
    return pick.options.findIndex(option => option.kind === 'skill' && isGameId(option.id) &&
      (priorities[option.id] ?? 0) === 0);
  }

  function sendKey(type, code, key = code) {
    window.dispatchEvent(new KeyboardEvent(type, { code, key, bubbles: true, cancelable: true }));
  }

  // Game skill rows are keyed by ID, independently of the displayed language.
  function* skillRows(parent) {
    const pending = [parent.child];
    while (pending.length) {
      const node = pending.pop();
      if (!node) continue;
      if (node.stateNode?.localName === 'li' && isGameId(node.key)) yield node;
      if (node.sibling) pending.push(node.sibling);
      if (node.child) pending.push(node.child);
    }
  }

  function offeredRanks(option) {
    const keys = [];
    if (option.upgrade) keys.push(`${option.id}:${option.upgrade}`);
    if (option.snUpgrade === 'jack') keys.push(`${option.id}:jack`);
    if (option.snUpgrade === 'really') keys.push('sn:really');
    return keys;
  }

  function observeSkillPick(run) {
    const pick = run?.pick;
    if (observedPick && observedPick.pick !== pick) {
      const { candidates, requested } = observedPick;
      const upgraded = ({ id, level }) => run?.skills?.get(id) > level;
      const gainedEffect = ({ ranks }) => ranks.some(([key, rank]) => run?.ranks?.get(key) > rank);
      const effects = candidates.filter(gainedEffect);
      const learned = candidates.find(candidate => candidate.index === requested?.index && upgraded(candidate)) ??
        candidates.find(upgraded) ?? effects.find(candidate => candidate.index === requested?.index) ??
        (effects.length === 1 ? effects[0] : undefined);
      if (learned) {
        const match = requested?.index === learned.index;
        if (match && requested.opening) opening.hits++;
        const tier = ['普通', null, '稀有', '极稀有'][requested?.rarity];
        const priority = requested?.opening ? '开局优先级 ' : '常规优先级 ';
        const source = requested?.fallback ? '兜底选技' : priority + requested?.priority;
        const detail = match ? ' · ' + (tier ?? '普通') + ' · ' + source :
          requested ? ' · 脚本原选 ' + skillName(requested.option.id) : ' · 外部选择';
        const effect = gainedEffect(learned) ? ' · 已获得词条' : '';
        panel.lastPick.textContent = '最近已选第 ' + (learned.index + 1) + ' 项 · ' + skillName(learned.id) + detail + effect;
      } else if (requested) {
        panel.lastPick.textContent = '游戏已关闭选技面板，尚未确认 ' + skillName(requested.option.id) + ' 的提升';
      }
      observedPick = null;
    }
    if (!enabled || !settings.skills || !Array.isArray(pick?.options)) {
      observedPick = null;
      return;
    }
    if (!observedPick) {
      const candidates = [];
      pick.options.forEach((option, index) => {
        if (option.kind !== 'skill' || !isGameId(option.id)) return;
        const ranks = offeredRanks(option).map(key => [key, run.ranks?.get(key) ?? 0]);
        candidates.push({ id: option.id, index, level: run.skills?.get(option.id) ?? option.level ?? 0, ranks });
      });
      observedPick = { pick, candidates };
    }
  }

  function chooseSkill(run, picker, now) {
    const pick = run.pick;
    if (!settings.skills || !Array.isArray(pick?.options) || picker?.pick !== pick) return '等待选择技能';
    if (run.banishing || picker.banishing) return '放逐模式中，等待手动操作';
    if (now - run.pickShownAt < pickDelay) return '等待技能面板';
    if (pickAttempt?.pick === pick && now - pickAttempt.at < 900) return '等待技能选择生效';
    const choices = skillChoices(run);
    const priorities = settings.priorities[run.job.id] ?? {};
    const openingPriorities = choices.length ? activeOpeningPriorities(run.job.id) : null;
    const openingPick = openingPriorities && bestSkill(run, choices, openingPriorities, true);
    if (openingPriorities && !openingPick) {
      if (!opening.rerolled && run.rerolls > 0 && typeof picker.onReroll === 'function') {
        opening.rerolled = true;
        picker.onReroll();
        if (run.pick !== pick) return '开局未刷到目标，已重抽';
      }
      if (!opening.banished && run.banishes > 0 && typeof picker.onBanish === 'function') {
        const index = banishCandidate(pick, priorities);
        if (index >= 0) {
          opening.banished = true;
          // The game's Banish button toggles the mode before onChoose handles the index.
          picker.onBanish();
          if (run.pick !== pick) return '等待新技能面板';
          if (run.banishing) {
            picker.onChoose(index);
            if (run.pick !== pick) return '开局放逐 · ' + skillName(pick.options[index].id);
            if (run.banishing) picker.onBanish();
          }
        }
      }
    }
    const configured = openingPick || bestSkill(run, choices, priorities);
    let best = configured || fallbackSkill(choices);
    if (!best) {
      const reward = pick.options.findIndex(option => option.kind === 'pickup');
      if (reward >= 0) {
        pickAttempt = { pick, at: now };
        picker.onChoose(reward);
        return '领取奖励';
      }
      if (run.rerolls > 0 && typeof picker.onReroll === 'function') {
        pickAttempt = { pick, at: now };
        picker.onReroll();
        return '本次没有可提升的技能，重掷';
      }
      if (!choices.length) return '等待技能选项';
      best = choices[Math.floor(Math.random() * choices.length)];
    }
    pickAttempt = { pick, at: now };
    if (observedPick?.pick === pick) {
      observedPick.requested = { ...best, opening: Boolean(openingPick), fallback: !configured };
    }
    // The active picker's handler accepts an option index from this exact offer.
    picker.onChoose(best.index);
    observeSkillPick(run);
    const action = !configured ? '未命中配置，兜底选技' : openingPick ? '开局选技' :
      openingPriorities ? '开局未命中，常规选技' : '选择技能';
    return action + ' · ' + skillName(best.option.id);
  }

  function retryRun(view, run, now) {
    if (!settings.repeat || (run.over !== 'win' && run.over !== 'dead')) return '副本已结束';
    if (!view.result || view.result.run !== run) return '等待结算';
    if (!retryAttempt) retryAttempt = { since: now, clicked: false };
    if (retryAttempt.clicked || now - retryAttempt.since < 1400) return '等待重开副本';
    for (const button of view.root.querySelectorAll('button:not(:disabled)')) {
      if (!button.getClientRects().length) continue;
      const key = fiberProperty(button, '__reactFiber$');
      for (let node = button[key]; node && node.stateNode !== view.root; node = node.return) {
        if (node.memoizedProps?.onClick !== view.result.onRetry &&
            node.alternate?.memoizedProps?.onClick !== view.result.onRetry) continue;
        retryAttempt.clicked = true;
        button.click();
        return '正在重开同一副本';
      }
    }
    return '等待重试按钮';
  }

  function setMovement(codes) {
    for (const code of heldKeys) {
      if (codes.includes(code)) continue;
      sendKey('keyup', code);
      heldKeys.delete(code);
    }
    for (const code of codes) {
      if (heldKeys.has(code)) continue;
      sendKey('keydown', code);
      heldKeys.add(code);
    }
  }

  function separation(a, b) {
    return Math.hypot(a.x - b.x, a.z - b.z);
  }

  function clearPath(run, start, end) {
    const steps = Math.max(1, Math.ceil(separation(start, end) / (CELL / 2)));
    for (let step = 1; step <= steps; step++) {
      const x = start.x + (end.x - start.x) * step / steps;
      const z = start.z + (end.z - start.z) * step / steps;
      if (!run.walkable(x, z)) return false;
    }
    return true;
  }

  function cellNeighbors(grid, cell) {
    const col = cell % grid.w;
    return [col > 0 ? cell - 1 : -1, col < grid.w - 1 ? cell + 1 : -1, cell - grid.w, cell + grid.w];
  }

  function cellPoint(grid, cell) {
    return { cell, x: (cell % grid.w + 0.5) * CELL, z: -(Math.floor(cell / grid.w) + 0.5) * CELL };
  }

  function singleGate(grid, gates) {
    if (!gates.size) return false;
    const first = gates.values().next().value;
    const seen = new Set([first]);
    const adjacent = [first];
    for (let i = 0; i < adjacent.length; i++) {
      const col = adjacent[i] % grid.w;
      const row = Math.floor(adjacent[i] / grid.w);
      // Adjacent squares across the same mouth count as one exit.
      for (let z = Math.max(0, row - 2); z <= Math.min(grid.h - 1, row + 2); z++) {
        for (let x = Math.max(0, col - 2); x <= Math.min(grid.w - 1, col + 2); x++) {
          const cell = z * grid.w + x;
          if (gates.has(cell) && !seen.has(cell)) {
            seen.add(cell);
            adjacent.push(cell);
          }
        }
      }
    }
    return seen.size === gates.size;
  }

  function mapRetreatTerrain(grid) {
    if (terrain?.grid === grid) return terrain;
    const { w, h, walk } = grid;
    const size = w * h;
    const clearance = new Uint8Array(size);
    for (let cell = 0; cell < size; cell++) {
      if (!walk[cell]) continue;
      const left = cell % w > 0 ? clearance[cell - 1] : 0;
      const above = cell >= w ? clearance[cell - w] : 0;
      clearance[cell] = 1 + Math.min(OPEN_CLEARANCE - 1, left, above);
    }
    const depth = new Int32Array(size).fill(-1);
    const queue = [];
    for (let cell = size - 1; cell >= 0; cell--) {
      if (!walk[cell]) continue;
      const right = cell % w < w - 1 ? clearance[cell + 1] : 0;
      const below = cell + w < size ? clearance[cell + w] : 0;
      clearance[cell] = Math.min(clearance[cell], 1 + right, 1 + below);
      if (clearance[cell] >= OPEN_CLEARANCE) {
        depth[cell] = 0;
        queue.push(cell);
      }
    }
    // Distance along the actual floor to a tile with room to move sideways.
    for (let i = 0; i < queue.length; i++) {
      const cell = queue[i];
      for (const next of cellNeighbors(grid, cell)) {
        if (!walk[next] || depth[next] !== -1) continue;
        depth[next] = depth[cell] + 1;
        queue.push(next);
      }
    }
    const ids = new Int32Array(size);
    const branches = [null];
    for (let cell = 0; cell < size; cell++) {
      if (depth[cell] < BRANCH_DEPTH || ids[cell]) continue;
      const id = branches.length;
      const area = [cell];
      const gates = new Set();
      ids[cell] = id;
      for (let i = 0; i < area.length; i++) {
        for (const next of cellNeighbors(grid, area[i])) {
          if (depth[next] === BRANCH_DEPTH - 1) {
            gates.add(next);
          } else if (depth[next] >= BRANCH_DEPTH && !ids[next]) {
            ids[next] = id;
            area.push(next);
          }
        }
      }
      branches.push(singleGate(grid, gates) ? { id, gates } : null);
    }
    terrain = { grid, depth, ids, branches, gateRoutes: new Map() };
    return terrain;
  }

  function routesFromGate(ground, branch) {
    const { grid, gateRoutes } = ground;
    if (gateRoutes.has(branch.id)) return gateRoutes.get(branch.id);
    const queue = Array.from(branch.gates);
    const distances = new Map(queue.map(cell => [cell, 0]));
    for (let i = 0; i < queue.length; i++) {
      const cell = queue[i];
      const steps = distances.get(cell);
      if (steps >= GATE_SEARCH_STEPS) continue;
      for (const next of cellNeighbors(grid, cell)) {
        if (!grid.walk[next] || distances.has(next)) continue;
        distances.set(next, steps + 1);
        queue.push(next);
      }
    }
    if (gateRoutes.size >= 6) gateRoutes.delete(gateRoutes.keys().next().value);
    gateRoutes.set(branch.id, distances);
    return distances;
  }

  function retreatGuard(run) {
    const ground = mapRetreatTerrain(run.gat);
    const cellAt = point => run.cellOf(point.x, point.z);
    const start = cellAt(run);
    const current = ground.branches[ground.ids[start]];
    const speed = Math.max(1, run.speed);
    const buffer = run.speedUp > 1 ? 1.05 : 0.8;
    const threatTimes = new Map();
    const activeEnemies = [];
    for (const enemy of run.enemies) {
      if (enemy.hp <= 0 || enemy.state === 'die' || enemy.treasure !== undefined) continue;
      activeEnemies.push(enemy);
    }
    const closingTime = branch => {
      if (!activeEnemies.length) return Infinity;
      if (threatTimes.has(branch.id)) return threatTimes.get(branch.id);
      const distances = routesFromGate(ground, branch);
      let time = Infinity;
      for (const enemy of activeEnemies) {
        const steps = distances.get(cellAt(enemy));
        if (steps === undefined) continue;
        const reach = 8 + (enemy.def?.radius ?? 10);
        const gap = Math.max(0, steps * CELL * 0.8 - reach);
        const enemySpeed = (enemy.def?.speed ?? 20) * (enemy.haste > 0 ? 1.3 : 1);
        if (gap && enemySpeed <= 0) continue;
        time = Math.min(time, gap / Math.max(1, enemySpeed) + Math.max(0, enemy.stun ?? 0));
      }
      threatTimes.set(branch.id, time);
      return time;
    };
    const canReturn = (cell, approachTime) => {
      const branch = ground.branches[ground.ids[cell]];
      if (!branch) return true;
      const returnTime = (ground.depth[cell] - BRANCH_DEPTH + 1) * CELL / speed;
      return closingTime(branch) > approachTime + returnTime + buffer;
    };
    return {
      retreat: !!current && !canReturn(start, 0),
      patrol: point => {
        const cell = cellAt(point);
        const branch = ground.branches[ground.ids[cell]];
        return !branch || (branch === current && ground.depth[cell] <= ground.depth[start]);
      },
      pocket: point => !!ground.branches[ground.ids[cellAt(point)]],
      depth: point => ground.depth[cellAt(point)] ?? -1,
      pickup: (point, length) => canReturn(point.cell ?? cellAt(point), length / speed),
    };
  }

  function routeFromHero(run, limit = ROUTE_RADIUS) {
    const grid = run.gat;
    const { w, h, walk } = grid;
    const start = run.cellOf(run.x, run.z);
    if (routes?.grid === grid && routes.start === start && routes.limit >= limit) return routes;
    const cells = new Map();
    if (start >= 0) {
      const queue = [start];
      cells.set(start, { length: 0, first: start });
      for (let i = 0; i < queue.length; i++) {
        const cell = queue[i];
        const path = cells.get(cell);
        if (path.length >= limit) continue;
        for (const next of cellNeighbors(grid, cell)) {
          if (next < 0 || next >= w * h || !walk[next] || cells.has(next)) continue;
          cells.set(next, { length: path.length + 1, first: i === 0 ? next : path.first, previous: cell });
          queue.push(next);
        }
      }
    }
    routes = { grid, start, cells, limit };
    return routes;
  }

  function firstWaypoint(run, target, path) {
    if (clearPath(run, run, target) || !path) return target;
    return cellPoint(run.gat, path.first);
  }

  function routePoints(paths, target) {
    const path = [];
    for (let cell = target; cell !== paths.start; cell = paths.cells.get(cell).previous) {
      path.push(cellPoint(paths.grid, cell));
    }
    return path.reverse();
  }

  function openExits(run, point) {
    let count = 0;
    for (const [dx, dz] of [[14, 0], [-14, 0], [0, 14], [0, -14]]) {
      if (clearPath(run, point, { x: point.x + dx, z: point.z + dz })) count++;
    }
    return count;
  }

  function findEscapePath(run, dangerAt, blockedCell) {
    const grid = run.gat;
    const start = run.cellOf(run.x, run.z);
    if (start < 0) return [];
    const origin = { cell: start, steps: 0, cost: 0, previous: null };
    const nodes = new Map([[start, origin]]);
    const queue = [[origin]];
    let goal;
    let best = Infinity;
    // The priority buckets bound the search to nearby tiles while allowing detours around the pack.
    for (let cost = 0; cost < queue.length && cost < best; cost++) {
      for (const node of queue[cost] ?? []) {
        if (nodes.get(node.cell) !== node) continue;
        if (node.steps >= 3) {
          const remainingWalls = 4 - openExits(run, node.point);
          const score = node.cost + 8 * remainingWalls + 4 * node.risk.hit +
            8 * node.risk.pressure + 5 * Math.max(0, 11 - node.steps);
          if (score < best) {
            goal = node;
            best = score;
          }
        }
        if (node.steps >= ESCAPE_STEPS) continue;
        for (const next of cellNeighbors(grid, node.cell)) {
          if (!grid.walk[next]) continue;
          const known = nodes.get(next);
          if (known && known.cost <= cost + 1) continue;
          const steps = node.steps + 1;
          const point = cellPoint(grid, next);
          const risk = dangerAt(point.x, point.z, Math.min(LOOKAHEAD, steps * CELL / Math.max(1, run.speed)));
          const nextCost = cost + 1 + Math.ceil(Math.min(12, risk.hit / 7 + risk.pressure / 3)) +
            (steps === 1 && next === blockedCell ? 12 : 0);
          if (known && known.cost <= nextCost) continue;
          const step = { cell: next, point, steps, cost: nextCost, risk, previous: node };
          nodes.set(next, step);
          (queue[nextCost] ??= []).push(step);
        }
      }
    }
    const path = [];
    for (let node = goal; node?.previous; node = node.previous) path.push(node.point);
    return path.reverse();
  }

  function escapeWaypoint(run, dangerAt, stalled) {
    if (escapePlan?.grid !== run.gat || stalled || run.t - escapePlan.started >= ESCAPE_REPLAN) {
      const blockedCell = stalled ? escapePlan?.path[0]?.cell : undefined;
      escapePlan = { grid: run.gat, path: findEscapePath(run, dangerAt, blockedCell), started: run.t };
    }
    const goal = nextRoutePoint(run, escapePlan.path);
    if (!goal) escapePlan = null;
    return goal;
  }

  function nextRoutePoint(run, path) {
    const current = run.cellOf(run.x, run.z);
    const reached = path.findIndex(point => point.cell === current);
    if (reached >= 0) path.splice(0, reached + 1);
    let visible = 0;
    for (let index = 0; index < path.length; index++) {
      const point = path[index];
      if (separation(run, point) > 18 || !clearPath(run, run, point)) break;
      visible = index;
    }
    // A character approaching at an angle can pass beside earlier tile centers.
    if (visible) path.splice(0, visible);
    return path[0];
  }

  function movementStalled(run) {
    if (motionProbe?.grid !== run.gat || !heldKeys.size || run.t < motionProbe.time) {
      motionProbe = { grid: run.gat, x: run.x, z: run.z, time: run.t };
      return false;
    }
    if (run.t - motionProbe.time < 0.45) return false;
    const stalled = separation(run, motionProbe) < 2;
    motionProbe = { grid: run.gat, x: run.x, z: run.z, time: run.t };
    return stalled;
  }

  function dangerSampler(run) {
    const enemies = run.enemies.filter(enemy =>
      enemy.hp > 0 && enemy.state !== 'die' && separation(enemy, run) < 135
    ).map(enemy => {
      const previous = enemyMotion.get(enemy);
      const distance = separation(enemy, run) || 1;
      const speed = (enemy.def?.speed ?? 20) * (enemy.haste > 0 ? 1.3 : 1);
      let vx = (run.x - enemy.x) * speed / distance;
      let vz = (run.z - enemy.z) * speed / distance;
      const elapsed = run.t - (previous?.time ?? -Infinity);
      if (previous && elapsed >= 0 && elapsed <= 0.35) {
        if (elapsed === 0) {
          ({ vx, vz } = previous);
        } else if (separation(enemy, previous) <= elapsed * (speed + 10)) {
          vx = (enemy.x - previous.x) / elapsed;
          vz = (enemy.z - previous.z) / elapsed;
        }
      }
      enemyMotion.set(enemy, { x: enemy.x, z: enemy.z, time: run.t, vx, vz });
      const delay = Math.max(enemy.stun || 0, enemy.state === 'walk' ? 0 : enemy.stateT || 0);
      const radius = (enemy.def?.radius ?? 10) + 8;
      return { x: enemy.x, z: enemy.z, vx, vz, radius, delay };
    });
    const telegraphs = run.telegraphs.filter(attack =>
      ['circle', 'line'].includes(attack.skill?.shape) && attack.left > 0
    );
    const shots = (run.mobShots ?? []).filter(shot => shot.e?.state !== 'die');
    const hazards = (run.hazards ?? []).filter(hazard => hazard.until > run.t);
    const margin = SAFE_MARGIN + (run.hp < run.maxHp * 0.45 ? 4 : 0);
    return (x, z, time = 0) => {
      let hit = 0;
      let pressure = 0;
      for (const enemy of enemies) {
        const travel = Math.max(0, time - enemy.delay);
        const clearance = Math.hypot(enemy.x + enemy.vx * travel - x, enemy.z + enemy.vz * travel - z) - enemy.radius;
        hit += Math.max(0, 2 - clearance);
        pressure += (Math.max(0, margin - clearance) / margin) ** 2;
      }
      for (const attack of telegraphs) {
        const dx = x - attack.x;
        const dz = z - attack.z;
        const size = attack.skill.size ?? 0;
        const width = attack.skill.width ?? 0;
        let clearance = Math.hypot(dx, dz) - size;
        if (attack.skill.shape === 'line') {
          const forward = dx * attack.dx + dz * attack.dz;
          const side = Math.abs(dx * attack.dz - dz * attack.dx);
          clearance = Math.max(-forward, forward - size, side - width / 2);
        }
        if (Math.abs(attack.left - time) <= 0.18) hit += Math.max(0, 4 - clearance) * 4;
        if (attack.left >= time - 0.1) pressure += Math.max(0, 7 - clearance) / 7;
      }
      for (const shot of shots) {
        if (Math.abs(shot.at - run.t - time) > 0.14) continue;
        const clearance = Math.hypot(x - shot.x, z - shot.z) - 9;
        hit += Math.max(0, 3 - clearance) * 3;
      }
      for (const hazard of hazards) {
        if (hazard.until <= run.t + time) continue;
        const dx = x - hazard.x;
        const dz = z - hazard.z;
        if (hazard.kind === 'quagmire') {
          pressure += Math.max(0, hazard.half + 4 - Math.max(Math.abs(dx), Math.abs(dz))) / 5;
        } else if (hazard.kind === 'firewall') {
          if ((hazard.armAt ?? 0) > run.t + time) continue;
          const along = Math.abs(dx * hazard.dx + dz * hazard.dz);
          const side = Math.abs(dx * hazard.dz - dz * hazard.dx);
          hit += Math.max(0, 7 - Math.max(along - hazard.half, side)) * 3;
        }
      }
      return { hit, pressure };
    };
  }

  function lootWeight(run, drop) {
    if (drop.pulled || drop.kind === 'trap') return 0;
    if (drop.kind === 'loot') return drop.gain?.kind === 'card' ? 145 : 118;
    if (drop.kind === 'potion') return run.hp < run.maxHp * 0.85 ? 132 : 24;
    if (drop.kind === 'spPotion') return run.sp < run.maxSp * 0.75 ? 104 : 22;
    if (drop.kind === 'zeny') return 47 + Math.min(24, Math.sqrt(Math.max(0, drop.amount ?? 0)));
    if (drop.kind !== 'pickup') return 0;
    if (drop.pickup === 'greed') return 172;
    if (drop.pickup === 'album') return 145;
    if (drop.pickup === 'purple' || drop.pickup === 'blue' || drop.pickup === 'gift') return 106;
    if (drop.pickup === 'dead' || drop.pickup === 'bloody') return 28;
    return 70;
  }

  function lootRadius(run, drop) {
    return run.pickupRange + (drop.pickup === 'dead' || drop.pickup === 'bloody' ? 0 : LOOT_MAGNET_RANGE);
  }

  function lootApproach(run, paths, drop, radius, dangerAt, guard) {
    const { w, h } = paths.grid;
    // Drops can be on a blocked tile. Aim inside the game's pickup or attraction radius.
    const margin = Math.min(4, radius * 0.15);
    const reach = radius - margin;
    const left = Math.max(0, Math.floor((drop.x - reach) / CELL));
    const right = Math.min(w - 1, Math.floor((drop.x + reach) / CELL));
    const top = Math.max(0, Math.floor((-drop.z - reach) / CELL));
    const bottom = Math.min(h - 1, Math.floor((-drop.z + reach) / CELL));
    let chosen;
    let best = Infinity;
    for (let row = top; row <= bottom; row++) {
      for (let col = left; col <= right; col++) {
        const cell = row * w + col;
        const route = paths.cells.get(cell);
        if (!route || route.length * CELL > best) continue;
        const point = cellPoint(paths.grid, cell);
        const gap = separation(point, drop);
        if (gap > reach) continue;
        const length = Math.max(route.length * CELL, separation(run, point));
        if (!guard.pickup(point, length)) continue;
        const risk = dangerAt(point.x, point.z, Math.min(LOOKAHEAD, length / Math.max(1, run.speed)));
        if (risk.hit > 0 || risk.pressure > 1) continue;
        const cost = length + risk.pressure * 22 + gap * 0.1;
        if (cost >= best) continue;
        best = cost;
        chosen = { point, cost };
      }
    }
    return chosen;
  }

  function findLoot(run, dangerAt, guard) {
    const candidates = [];
    for (const drop of run.drops) {
      const weight = lootWeight(run, drop);
      if (!weight || (deferredLoot.get(drop) ?? 0) > run.t) continue;
      const distance = separation(run, drop);
      const radius = lootRadius(run, drop);
      if (distance < radius - 1 || distance > LOOT_ROUTE_RADIUS * CELL + radius) continue;
      candidates.push({ drop, radius, weight });
    }
    if (!candidates.length) return null;
    const paths = routeFromHero(run, LOOT_ROUTE_RADIUS);
    let chosen;
    let bestScore = -Infinity;
    for (const { drop, radius, weight } of candidates) {
      const approach = lootApproach(run, paths, drop, radius, dangerAt, guard);
      if (!approach) continue;
      const score = weight + Math.min(25, (drop.t ?? 0) * 0.45) - approach.cost * 0.55;
      if (score <= bestScore) continue;
      bestScore = score;
      chosen = { drop, approach: approach.point, grid: paths.grid };
    }
    if (!chosen) return null;
    chosen.path = routePoints(paths, chosen.approach.cell);
    return chosen;
  }

  function pursueLoot(run, moves, dangerAt, guard, stalled) {
    if (lootPlan && (lootPlan.grid !== run.gat || !run.drops.includes(lootPlan.drop) || lootPlan.drop.pulled ||
        separation(run, lootPlan.drop) < lootRadius(run, lootPlan.drop) - 1)) lootPlan = null;
    if (lootPlan) {
      const [next] = lootPlan.path;
      const remaining = next ? separation(run, next) + (lootPlan.path.length - 1) * CELL :
        separation(run, lootPlan.approach);
      if (stalled || !guard.pickup(lootPlan.approach, remaining)) {
        deferredLoot.set(lootPlan.drop, run.t + 0.65);
        lootPlan = null;
      }
    }
    for (let attempt = 0; attempt < 2; attempt++) {
      if (!lootPlan) {
        if (run.t < lootScanAfter) return false;
        lootPlan = findLoot(run, dangerAt, guard);
        if (!lootPlan) {
          lootScanAfter = run.t + 0.34;
          return false;
        }
      }
      const waypoint = nextRoutePoint(run, lootPlan.path) ?? lootPlan.approach;
      if (clearPath(run, run, waypoint) && steer(run, moves, waypoint, 'loot', guard)) return true;
      deferredLoot.set(lootPlan.drop, run.t + 0.65);
      lootPlan = null;
    }
    return false;
  }

  function sampleMovement(run, yaw, dangerAt) {
    const speed = run.speed;
    if (!Number.isFinite(yaw) || !Number.isFinite(speed) || speed <= 0) return [];
    const sin = Math.sin(yaw);
    const cos = Math.cos(yaw);
    return [[0, 0], ...directions].map(([side, forward]) => {
      const magnitude = Math.hypot(side, forward) || 1;
      const vx = (cos * side - sin * forward) * speed / magnitude;
      const vz = (-sin * side - cos * forward) * speed / magnitude;
      const codes = [];
      if (forward) codes.push(forward > 0 ? 'ArrowUp' : 'ArrowDown');
      if (side) codes.push(side > 0 ? 'ArrowRight' : 'ArrowLeft');
      const samples = [];
      let x = run.x, z = run.z, hit = 0, pressure = 0;
      const step = LOOKAHEAD / 18;
      for (let i = 1; i <= 18; i++) {
        // The game checks X and Z separately. Predict the same slide along walls.
        const nextX = x + vx * step;
        if (run.walkable(nextX, z)) x = nextX;
        const nextZ = z + vz * step;
        if (run.walkable(x, nextZ)) z = nextZ;
        if (i % 2) continue;
        const risk = dangerAt(x, z, i * step);
        hit += risk.hit / (1 + i / 18);
        pressure += risk.pressure;
        samples.push({ x, z });
      }
      return { codes, samples, vx, vz, hit, pressure: pressure / samples.length, travelled: Math.hypot(x - run.x, z - run.z) };
    }).filter(move => !move.codes.length || move.travelled > 0.5);
  }

  function fieldWindows(run) {
    const windows = [];
    const magnusTimes = new Map();
    const sanctuary = run.sanctuaryZone;
    const fixed = sanctuary && !sanctuary.follow && sanctuary.until > run.t && sanctuary.r > 0 &&
      separation(run, sanctuary) <= sanctuary.r + run.speed * FIELD_LOOKAHEAD ? sanctuary : null;
    if (fixed) {
      const every = fixed.every ?? 0.5;
      if (every > 0 && Number.isFinite(fixed.next)) {
        const next = Math.max(0, fixed.next - run.t);
        for (let at = next; at <= FIELD_LOOKAHEAD && run.t + at < fixed.until; at += every) {
          windows.push({ at, field: fixed, kind: 'sanctuary' });
        }
        // The same zone damages on every tick but only heals at one-second intervals.
        const healEvery = Math.max(1, Math.round(1 / every));
        const ticksUntilHeal = (healEvery - ((fixed.tick ?? 0) + 1) % healEvery) % healEvery;
        const at = next + ticksUntilHeal * every;
        const missing = run.maxHp - run.hp;
        if (fixed.heal > 0 && missing >= Math.min(fixed.heal * 0.55, run.maxHp * 0.05) &&
            at <= FIELD_LOOKAHEAD && run.t + at < fixed.until) {
          windows.push({ at, field: fixed, kind: 'heal' });
        }
      }
    }
    let magnusRadius;
    for (const shot of run.shots ?? []) {
      if (shot.s?.id !== 'pr_magnus' || !shot.landing) continue;
      const at = shot.at - run.t;
      if (!(at >= 0 && at <= FIELD_LOOKAHEAD)) continue;
      magnusRadius ??= run.radiusOf?.(shot.s) ?? shot.s.radius;
      const r = magnusRadius * (shot.giant ? Math.SQRT2 : 1);
      if (!(r > 0) || !(separation(run, shot) <= r + (run.speed + 20) * FIELD_LOOKAHEAD)) continue;
      const key = `${shot.x},${shot.z},${r}`;
      if (!magnusTimes.has(key)) magnusTimes.set(key, new Set());
      const times = magnusTimes.get(key);
      if (times.has(at)) continue;
      times.add(at);
      windows.push({ at, field: { x: shot.x, z: shot.z, r }, kind: 'magnus' });
    }
    windows.sort((a, b) => a.at - b.at);
    return { windows, fixed };
  }

  function fieldStep(run, point, dx, dz) {
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dz)) / (CELL / 2)));
    dx /= steps;
    dz /= steps;
    for (let step = 0; step < steps; step++) {
      const x = point.x + dx;
      if (run.walkable(x, point.z)) point.x = x;
      const z = point.z + dz;
      if (run.walkable(point.x, z)) point.z = z;
    }
  }

  function fieldPursuers(run) {
    return run.enemies.filter(enemy => enemy.hp > 0 && enemy.state !== 'die' && !enemy.hidden &&
      enemy.treasure === undefined
    ).map(enemy => ({ enemy, distance: separation(run, enemy) })).filter(({ distance }) => distance <= 220)
      .sort((a, b) => a.distance - b.distance).slice(0, 16).map(({ enemy }) => {
        const contact = 8 + (enemy.def?.radius ?? 10);
        return {
          x: enemy.x, z: enemy.z, contact, reach: Math.max(contact, enemy.def?.reach ?? 0),
          speed: (enemy.def?.speed ?? 20) * (enemy.haste > 0 ? 1.3 : 1) * (run.slowRate?.(enemy) ?? 1),
          delay: Math.max(enemy.stun ?? 0, enemy.state === 'walk' ? 0 : enemy.stateT ?? 0),
        };
      });
  }

  function forecastFieldMove(run, move, windows, pursuers, guard, circle) {
    const hero = { x: run.x, z: run.z };
    const enemies = pursuers.map(enemy => ({ ...enemy }));
    const clockwise = circle && ((hero.x - circle.x) * move.vz - (hero.z - circle.z) * move.vx < 0);
    let elapsed = 0;
    let clearance = SAFE_MARGIN * 2;
    const result = { heal: false, sanctuary: 0, magnus: 0, score: 0 };
    for (const { at, field, kind } of windows) {
      while (elapsed < at) {
        const dt = Math.min(FIELD_STEP, at - elapsed);
        let vx = move.vx, vz = move.vz;
        if (circle && elapsed >= FIELD_TURN_AFTER) {
          const x = hero.x - circle.x, z = hero.z - circle.z;
          const distance = Math.hypot(x, z);
          const edge = Math.max(0, circle.r - 6);
          if (distance > edge && distance > 0) {
            // Look around the inside edge after the current command, with a bias back into the circle.
            const turn = clockwise ? -1 : 1;
            const inward = Math.max(0.35, (distance - edge) / 6);
            const scale = run.speed / (distance * Math.hypot(1, inward));
            vx = (-z * turn - x * inward) * scale;
            vz = (x * turn - z * inward) * scale;
          }
        }
        fieldStep(run, hero, vx * dt, vz * dt);
        if (!guard.patrol(hero)) return result;
        for (const enemy of enemies) {
          const dx = hero.x - enemy.x, dz = hero.z - enemy.z;
          const distance = Math.sqrt(dx * dx + dz * dz);
          const travel = Math.min(distance - enemy.reach, enemy.speed * Math.min(dt, elapsed + dt - enemy.delay));
          let gap = distance - enemy.contact;
          if (travel > 0) {
            fieldStep(run, enemy, dx / distance * travel, dz / distance * travel);
            const x = hero.x - enemy.x, z = hero.z - enemy.z;
            gap = Math.sqrt(x * x + z * z) - enemy.contact;
          }
          if (gap <= 1) return result;
          clearance = Math.min(clearance, gap);
        }
        elapsed += dt;
      }
      if (kind === 'heal') {
        const margin = field.r - separation(hero, field);
        if (margin >= 1) {
          result.heal = true;
          result.score += Math.min(0.7, margin * 0.07);
        }
        continue;
      }
      for (const enemy of enemies) {
        const margin = field.r - separation(enemy, field);
        if (margin < 0) continue;
        const value = (0.65 + Math.min(0.35, margin / 22)) / (1 + at);
        result[kind] += value;
        result.score += value * (kind === 'magnus' ? 1 : 0.65);
      }
    }
    result.score += clearance * 0.04;
    return result;
  }

  function steerSpellFields(run, moves, guard) {
    const { windows, fixed } = fieldWindows(run);
    if (!windows.length) return '';
    const pursuers = fieldPursuers(run);
    const heal = windows.find(window => window.kind === 'heal');
    if (!heal && !pursuers.length) return '';
    const canCircle = fixed && separation(run, fixed) <= fixed.r + run.speed * FIELD_TURN_AFTER;
    let best;
    for (const move of moves) {
      const moving = move.codes.length > 0;
      if (move.hit > 0.01 || move.pressure > 0.8 || !move.samples.slice(0, 3).every(guard.patrol)) continue;
      if (!moving && (!heal || heal.at > 0.22 || move.pressure > 0.04)) continue;
      if (moving && separation(run, move.samples[0]) < 0.2) continue;
      for (const circle of moving && canCircle ? [null, fixed] : [null]) {
        const trial = forecastFieldMove(run, move, windows, pursuers, guard, circle);
        if (!trial.heal && (!moving || trial.magnus + trial.sanctuary < 0.2)) continue;
        const direction = move.codes.join(',');
        const score = trial.score - move.pressure * 3 +
          (direction && direction === lastDirection ? 0.18 : 0);
        const priority = trial.heal ? (moving ? 2 : 1) : 0;
        if (best && (priority < best.priority || (priority === best.priority && score <= best.score))) continue;
        best = { ...trial, move, score, priority };
      }
    }
    if (!best) return '';
    lastDirection = best.move.codes.join(',');
    setMovement(best.move.codes);
    if (best.heal) return best.magnus > 0 ? '利用圣域治疗和大驱魔伤害' : '在下一次治疗前进入圣域';
    if (best.magnus && best.sanctuary) return '引怪进入大驱魔和圣域';
    return best.magnus ? '引怪进入大驱魔' : '引怪进入圣域';
  }

  function patrolWaypoint(run, desired, dangerAt, guard) {
    if (!guard.pocket(desired) && clearPath(run, run, desired) && !patrolPlan) return desired;
    if (patrolPlan?.grid === run.gat && run.t - patrolPlan.started < 1.6) {
      const next = nextRoutePoint(run, patrolPlan.path);
      if (next && clearPath(run, run, next)) return next;
    }
    patrolPlan = null;
    const paths = routeFromHero(run, PATROL_STEPS);
    const startsInPocket = guard.pocket(run);
    const startDepth = startsInPocket ? guard.depth(run) : 0;
    let target;
    let best = -Infinity;
    for (const [cell, route] of paths.cells) {
      if (route.length < 4 || route.length > PATROL_STEPS) continue;
      const point = cellPoint(paths.grid, cell);
      const inPocket = guard.pocket(point);
      const progressToExit = startsInPocket ? startDepth - guard.depth(point) : 0;
      if (inPocket && progressToExit <= 0) continue;
      const risk = dangerAt(point.x, point.z, LOOKAHEAD);
      if (risk.hit > 0) continue;
      const score = openExits(run, point) * 5 + Math.min(route.length, 9) * 2 -
        separation(point, desired) * 0.38 - risk.pressure * 18 + Math.max(0, progressToExit) * 4 -
        (inPocket ? 8 : 0);
      if (score <= best) continue;
      target = point;
      best = score;
    }
    if (!target) return desired;
    patrolPlan = { grid: run.gat, path: routePoints(paths, target.cell), started: run.t };
    return nextRoutePoint(run, patrolPlan.path) ?? target;
  }

  function steer(run, moves, goal, mode, guard) {
    const distance = goal ? separation(run, goal) : 0;
    const patrolling = mode === 'roam' || mode === 'patrol';
    let best;
    let bestScore = -Infinity;
    for (const move of moves) {
      const escaping = mode === 'escape' || mode === 'escape-route';
      if (escaping && (!move.codes.length || separation(run, move.samples[0]) < 0.2)) continue;
      const shortStep = mode === 'escape-route' || mode === 'loot' || mode === 'patrol';
      const samples = shortStep ? move.samples.slice(0, 3) : move.samples;
      const progress = goal ? distance - Math.min(...samples.map(point => separation(point, goal))) : 0;
      if (mode === 'loot' && (!move.codes.length || progress <= 0.25 || move.hit > 0.01 || move.pressure > 1.2)) continue;
      if (patrolling && !samples.every(guard.patrol)) continue;
      if (mode === 'loot' && !samples.every(point => guard.pickup(point, separation(run, point)))) continue;
      const direction = move.codes.join(',');
      const continuity = direction === lastDirection && direction ? 0.5 : 0;
      let score;
      if (mode === 'escape-route') {
        if (progress <= 0.15) continue;
        score = progress * 7 - Math.min(30, move.hit) * 0.08 - move.pressure * 0.5 + continuity;
        if (score <= bestScore) continue;
      } else {
        const open = escaping || patrolling ? openExits(run, samples.at(-1)) : 0;
        score = progress * (escaping ? 0.1 : 1.5) - move.pressure * 22 +
          move.travelled * 0.06 + continuity + open * (escaping ? 2 : 0.6);
        if (mode === 'escape' && !guard.patrol(samples.at(-1))) score -= 12;
        // Outside a committed escape route, projected contact outranks a destination.
        if (best && (move.hit > best.hit + 0.01 ||
            (Math.abs(move.hit - best.hit) <= 0.01 && score <= bestScore))) continue;
      }
      best = move;
      bestScore = score;
    }
    const codes = best?.codes ?? [];
    lastDirection = codes.join(',');
    setMovement(codes);
    return codes.length > 0;
  }

  function moveInRun(run, engine) {
    const canEnterPortal = run.portal && (settings.repeat || settings.move);
    if (!settings.move && !settings.loot && !canEnterPortal) {
      lootPlan = null;
      patrolPlan = null;
      setMovement([]);
      return '副本进行中';
    }
    if (!run.gat || !Array.isArray(run.enemies) || !Array.isArray(run.telegraphs) ||
        !Array.isArray(run.drops) || typeof run.walkable !== 'function' || typeof run.cellOf !== 'function') {
      setMovement([]);
      return '等待地图数据';
    }
    if (anchor?.gat !== run.gat) {
      anchor = { x: run.x, z: run.z, gat: run.gat };
      lootPlan = null;
      patrolPlan = null;
      lootScanAfter = 0;
    }
    const dangerAt = dangerSampler(run);
    const moves = sampleMovement(run, engine.cam.yaw, dangerAt);
    const guard = retreatGuard(run);
    const staying = moves[0];
    const angle = run.t * 0.19;
    const goal = { x: anchor.x + Math.cos(angle) * 64, z: anchor.z + Math.sin(angle) * 64 };
    const urgent = staying?.hit > 0 || staying?.pressure > 0.8;
    const stalled = (settings.move || lootPlan) && movementStalled(run);
    const retreat = settings.move && guard.retreat;
    const cramped = settings.move && (retreat || ((escapePlan || urgent || stalled) && openExits(run, run) < 4));
    if (!cramped) escapePlan = null;
    if (cramped) {
      lootPlan = null;
      patrolPlan = null;
      const waypoint = escapeWaypoint(run, dangerAt, stalled);
      if (waypoint && steer(run, moves, waypoint, 'escape-route')) {
        return retreat && !urgent ? '退路有风险，提前撤离' : '正在脱困，向开阔处移动';
      }
    }
    if (settings.move && !canEnterPortal && !cramped && !urgent && !stalled) {
      const fieldStatus = steerSpellFields(run, moves, guard);
      if (fieldStatus) {
        lootPlan = null;
        patrolPlan = null;
        return fieldStatus;
      }
    }
    const canLoot = settings.loot && run.drops.length > 0 && !canEnterPortal;
    if (!canLoot) lootPlan = null;
    if (canLoot && !cramped && pursueLoot(run, moves, dangerAt, guard, stalled)) {
      patrolPlan = null;
      return '沿安全路线拾取掉落';
    }
    if (settings.move && (urgent || stalled || retreat)) {
      patrolPlan = null;
      steer(run, moves, goal, 'escape', guard);
      return '避开怪物和攻击';
    }
    if (canEnterPortal) {
      const paths = routeFromHero(run);
      const path = paths.cells.get(run.cellOf(run.portal.x, run.portal.z));
      steer(run, moves, firstWaypoint(run, run.portal, path), 'portal');
      return '前往结算传送门';
    }
    if (!settings.move) {
      setMovement([]);
      return '等待可拾取的掉落';
    }
    const waypoint = patrolWaypoint(run, goal, dangerAt, guard);
    steer(run, moves, waypoint, patrolPlan ? 'patrol' : 'roam', guard);
    return '自动走位中';
  }

  const panel = buildPanel();
  let lastStatus = '';

  function showStatus(status) {
    if (status === lastStatus) return;
    lastStatus = status;
    panel.status.textContent = status;
  }

  function skillName(id) {
    return SKILL_NAMES[id] ?? seenSkills.get(id)?.name ?? id;
  }

  function roleSkillIds(job, spell, mounted) {
    const mode = spell ? 'cast' : 'melee';
    return (job.skills ?? JOB_SKILLS[job.id] ?? []).filter(id =>
      id !== 'basic_rod' && (mounted !== false || !job.mountSkills?.includes(id)) &&
      (typeof spell !== 'boolean' || !SKILL_MODES[id] || SKILL_MODES[id] === mode)
    );
  }

  function requestTownSkills() {
    const view = readGame();
    if (!view.townCharacter || !view.skillBar) return;
    if (view.skillBar.skills) return syncRole(view);
    townRead = { character: view.townCharacter, expires: performance.now() + 2500 };
    view.skillBar.onSkills();
  }

  function syncRole(view, run) {
    const town = view.townCharacter;
    const character = view.hud?.look ?? view.result?.character ?? town ?? view.selectedCharacter;
    const job = run?.job.id ?? character?.job;
    const skillWindow = view.skillWindow;
    if (townRead && (townRead.character !== town || performance.now() > townRead.expires)) townRead = null;
    if (!run && town && skillWindow?.props.job.id === job) {
      const props = skillWindow.props;
      const rows = [];
      for (const row of skillRows(skillWindow.node)) {
        if (!props.job.skills.includes(row.key)) continue;
        rows.push(row.key);
        const name = row.stateNode.querySelector('b')?.textContent?.trim();
        if (name) seenSkills.set(row.key, { ...seenSkills.get(row.key), name });
      }
      const ids = rows.length ? rows : roleSkillIds(props.job, props.spell, props.mounted);
      townSkillSnapshot = { character: town, ids };
      if (townRead) {
        townRead = null;
        props.onClose();
      }
    }
    if (townSkillSnapshot?.character !== town) townSkillSnapshot = null;

    const options = run?.pick?.options?.filter(option => option.kind === 'skill') ?? [];
    for (const option of options) seenSkills.set(option.id, option);
    const ids = run
      ? [...new Set([...roleSkillIds(run.job, run.spellMode, run.mounted), ...options.map(option => option.id)])]
      : (townSkillSnapshot?.ids ?? JOB_SKILLS[job] ?? []);
    const title = job
      ? [character?.name, JOB_NAMES[job] ?? job].filter(Boolean).join(' · ')
      : '请先选择角色';
    if (panel.job.textContent !== title) panel.job.textContent = title;
    panel.refresh.hidden = !town || Boolean(run);
    panel.refresh.disabled = !view.skillBar || !!townRead;
    const progress = run && settings.skills && settings.openingSkills && settings.openingCount > 0 &&
      Object.values(settings.openingPriorities[job] ?? {}).some(value => value > 0)
      ? ' · 开局 ' + Math.min(opening.hits, settings.openingCount) + '/' + settings.openingCount : '';
    const state = run ? '已同步本局技能和等级' + progress :
      townRead ? '正在读取角色技能…' :
      townSkillSnapshot ? '已读取当前角色的技能' : job ? '职业技能预览' : '';
    if (panel.skillState.textContent !== state) panel.skillState.textContent = state;

    const key = [job, ...ids].join(':');
    if (key !== skillListKey) {
      skillListKey = key;
      renderSkills(job, ids);
    }
    for (const id of ids) {
      const row = panel.rows.get(id);
      const level = run?.skills?.get(id) ?? 0;
      const max = seenSkills.get(id)?.maxLevel;
      const label = skillName(id);
      const levelLabel = run ? 'Lv. ' + level + (max ? '/' + max : '') : '';
      if (row.name.textContent !== label) row.name.textContent = label;
      if (row.level.textContent !== levelLabel) row.level.textContent = levelLabel;
    }
    return job;
  }

  function bindNumberSetting(input, values, key) {
    Object.assign(input, { type: 'number', min: '0', max: '999', step: '1', value: values[key] ?? 0 });
    const apply = () => {
      const value = normalizePriority(input.value);
      if (value !== (values[key] ?? 0)) {
        values[key] = value;
        saveSettings();
      }
      return value;
    };
    input.addEventListener('input', apply);
    input.addEventListener('change', () => { input.value = apply(); });
  }

  function renderSkills(job, ids) {
    panel.skills.replaceChildren();
    panel.rows.clear();
    if (!ids.length) return;
    const priorities = settings.priorities[job] ??= Object.create(null);
    const openingPriorities = settings.openingPriorities[job] ??= Object.create(null);
    const header = document.createElement('div');
    header.className = 'skill-row skill-header';
    header.innerHTML = '<span>技能</span><span id="priority-heading">常规</span><span id="opening-heading">开局</span>';
    panel.skills.append(header);
    for (const id of ids) {
      const row = document.createElement('div');
      row.className = 'skill-row';
      const details = document.createElement('span');
      const name = document.createElement('span');
      name.id = 'skill-label-' + id;
      const level = document.createElement('small');
      const input = document.createElement('input');
      input.dataset.skillId = id;
      input.setAttribute('aria-labelledby', name.id + ' priority-heading');
      bindNumberSetting(input, priorities, id);
      const openingInput = document.createElement('input');
      openingInput.setAttribute('aria-labelledby', name.id + ' opening-heading');
      bindNumberSetting(openingInput, openingPriorities, id);
      details.append(name, level);
      row.append(details, input, openingInput);
      panel.skills.append(row);
      panel.rows.set(id, { name, level });
    }
  }

  function toggleRunning() {
    enabled = !enabled;
    if (!enabled) setMovement([]);
    panel.start.textContent = enabled ? '暂停（F8）' : '启动（F8）';
    panel.open.classList.toggle('running', enabled);
    if (!enabled) showStatus('已暂停');
  }

  function makePanelDraggable(host, open, grip) {
    let position = settings.panelPosition ?? { right: 14, bottom: 14 };
    let drag;
    let suppressClick = false;
    const place = () => {
      const limit = (offset, space) => Math.max(0, Math.min(offset, space));
      host.style.right = limit(position.right, innerWidth - host.offsetWidth) + 'px';
      host.style.bottom = limit(position.bottom, innerHeight - host.offsetHeight) + 'px';
    };
    const start = event => {
      if (drag || !event.isPrimary || event.button !== 0) return;
      suppressClick = false;
      const rect = host.getBoundingClientRect();
      drag = {
        id: event.pointerId, x: event.clientX, y: event.clientY,
        right: innerWidth - rect.right, bottom: innerHeight - rect.bottom,
        moved: false,
      };
      event.currentTarget.setPointerCapture(event.pointerId);
    };
    const move = event => {
      if (drag?.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      drag.moved = true;
      event.preventDefault();
      position = { right: drag.right - dx, bottom: drag.bottom - dy };
      place();
    };
    const finish = event => {
      if (drag?.id !== event.pointerId) return;
      if (drag.moved) {
        suppressClick = event.currentTarget === open;
        position = { right: parseFloat(host.style.right), bottom: parseFloat(host.style.bottom) };
        settings.panelPosition = position;
        saveSettings();
      }
      drag = null;
    };
    for (const handle of [open, grip]) {
      handle.addEventListener('pointerdown', start);
      handle.addEventListener('pointermove', move);
      for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        handle.addEventListener(event, finish);
      }
    }
    window.addEventListener('resize', place);
    new ResizeObserver(place).observe(host);
    place();
    return {
      isDragging: () => !!drag?.moved,
      allowsClick: event => !suppressClick || event.detail === 0,
    };
  }

  function buildPanel() {
    const host = document.createElement('div');
    host.id = 'rof-auto-panel';
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = /* html */ [
      '<style>',
      ':host{position:fixed;right:14px;bottom:14px;z-index:2147483646;color:#e8edf8;',
      'display:flex;flex-direction:column;align-items:flex-end;width:max-content;',
      'font:13px/1.4 system-ui,sans-serif;color-scheme:dark}',
      'button,input{font:inherit} button{border:1px solid #60718d;background:#212d43;color:inherit;',
      'border-radius:6px;padding:5px 10px;cursor:pointer} button.running{background:#214c3a;border-color:#5aac88}',
      'section{box-sizing:border-box;width:min(304px,calc(100vw - 28px));margin-bottom:7px;',
      'max-height:calc(100vh - 70px);overflow:auto;background:#142033;border:1px solid #546584;',
      'border-radius:9px;padding:12px;box-shadow:0 8px 30px #0008}',
      'header{display:flex;justify-content:space-between;align-items:center;gap:10px}',
      'header strong{font-size:14px;flex:1} p{color:#b5c3da;margin:7px 0 11px}',
      '.options{display:grid;grid-template-columns:1fr 1fr;gap:6px 3px}',
      '.options label{display:flex;align-items:center;gap:5px} input{accent-color:#8bb4ff}',
      'h2{font-size:13px;margin:12px 0 0;padding-top:9px;border-top:1px solid #46536b}',
      '.skill-state,.hint{font-size:12px;margin:3px 0 7px} .skill-state:empty,.skills small:empty{display:none}',
      '.last-pick:empty{display:none}',
      '.opening-options{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:8px}',
      '.opening-options label{display:flex;align-items:center;gap:4px}',
      '.opening-count{box-sizing:border-box;width:48px}',
      '.skill-row{display:grid;grid-template-columns:minmax(0,1fr) 46px 46px;',
      'align-items:center;gap:8px;padding:3px 0;overflow-wrap:anywhere}',
      '.skill-row input{box-sizing:border-box;width:100%}',
      '.skill-header{color:#b5c3da} .skill-header span:not(:first-child){text-align:center}',
      '.skills small{display:block;color:#b5c3da} .refresh{margin:4px 0}',
      '.handle{cursor:grab;touch-action:none;user-select:none}.handle:active{cursor:grabbing}',
      '</style>',
      '<section hidden><header><strong class="handle">RO Forever 助手 v' + VERSION + '</strong>',
      '<button type="button" class="start">启动（F8）</button></header>',
      '<p class="status" role="status">已暂停</p><p class="last-pick"></p><div class="options"></div>',
      '<h2 class="job">请先选择角色</h2><button type="button" class="refresh" hidden>读取当前角色技能</button>',
      '<div class="opening-options"><label><input type="checkbox" class="opening-enabled">开局选技</label>',
      '<label>前<input class="opening-count" aria-label="开局选技次数">次命中</label></div>',
      '<p class="skill-state"></p><p class="hint">数字越大越优先。0 只在兜底时选。未命中配置时优先选带词条的技能，否则随机选。开局只放逐常规优先级为 0 的技能。</p>',
      '<div class="skills"></div></section>',
      '<button type="button" class="open handle" aria-expanded="false">RO 助手</button>',
    ].join('');
    const open = shadow.querySelector('.open');
    const section = shadow.querySelector('section');
    const start = shadow.querySelector('.start');
    const refresh = shadow.querySelector('.refresh');
    document.body.append(host);
    const drag = makePanelDraggable(host, open, shadow.querySelector('header .handle'));
    open.addEventListener('click', event => {
      if (!drag.allowsClick(event)) return;
      section.hidden = !section.hidden;
      open.setAttribute('aria-expanded', String(!section.hidden));
    });
    start.addEventListener('click', toggleRunning);
    refresh.addEventListener('click', requestTownSkills);
    const openingEnabled = shadow.querySelector('.opening-enabled');
    openingEnabled.checked = settings.openingSkills;
    openingEnabled.addEventListener('change', () => {
      settings.openingSkills = openingEnabled.checked;
      saveSettings();
    });
    bindNumberSetting(shadow.querySelector('.opening-count'), settings, 'openingCount');
    const options = shadow.querySelector('.options');
    for (const [key, text] of Object.entries(TOGGLES)) {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = settings[key];
      input.addEventListener('change', () => {
        settings[key] = input.checked;
        saveSettings();
        setMovement([]);
      });
      label.append(input, text);
      options.append(label);
    }
    for (const event of ['keydown', 'keyup']) shadow.addEventListener(event, e => e.stopPropagation());
    return {
      host, open, start, refresh, drag, rows: new Map(),
      status: shadow.querySelector('.status'), job: shadow.querySelector('.job'),
      skillState: shadow.querySelector('.skill-state'), skills: shadow.querySelector('.skills'),
      lastPick: shadow.querySelector('.last-pick'),
    };
  }

  function tick() {
    const view = readGame();
    const run = view.hud?.run ?? view.result?.run;
    changeRun(run);
    observeSkillPick(run);
    const job = syncRole(view, run);
    if (!enabled) return;
    if (document.hidden || panel.drag.isDragging() || manualKeys.size || performance.now() < manualUntil) {
      setMovement([]);
      return showStatus(document.hidden ? '标签页在后台，已暂停' : '手动操作中');
    }
    if (!run) return showStatus(job ? '请进入要重复刷的副本' : '等待游戏加载或选择角色');
    const now = performance.now();
    if (run.over) {
      setMovement([]);
      return showStatus(retryRun(view, run, now));
    }
    if (run.paused || run.halt || run.riftAsk || run.awaitMap || run.awaitFloor || view.engine?.menuOpen) {
      setMovement([]);
      return showStatus('等待游戏继续');
    }
    if (run.pick) {
      setMovement([]);
      return showStatus(chooseSkill(run, view.picker, now));
    }
    if (view.engine?.run !== run) {
      setMovement([]);
      return showStatus('等待场景加载');
    }
    if (view.engine.hold || view.engine.stick) {
      setMovement([]);
      return showStatus('手动操作中');
    }
    showStatus(moveInRun(run, view.engine));
  }

  window.addEventListener('keydown', event => {
    if (!event.isTrusted) return;
    if (event.code === 'F8' && !event.repeat && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      toggleRunning();
      return;
    }
    if (event.composedPath().includes(panel.host) ||
        event.target?.closest?.('input, textarea, select, [contenteditable]')) return;
    if (movementCodes.has(event.code) && !event.altKey) {
      setMovement([]);
      manualKeys.add(event.code);
    }
    if (['Escape', 'KeyB', 'KeyR'].includes(event.code) || /^(Digit|Numpad)[1-4]$/.test(event.code)) {
      manualUntil = performance.now() + 700;
    }
  }, true);
  window.addEventListener('keyup', event => {
    if (event.isTrusted && manualKeys.delete(event.code)) manualUntil = performance.now() + 500;
  }, true);
  window.addEventListener('pointerdown', event => {
    if (!event.isTrusted) return;
    setMovement([]);
    manualUntil = performance.now() + 850;
  }, true);
  window.addEventListener('blur', () => {
    setMovement([]);
    manualKeys.clear();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) setMovement([]);
  });
  setInterval(() => {
    try {
      tick();
    } catch (error) {
      setMovement([]);
      if (enabled) {
        toggleRunning();
        showStatus('游戏数据读取失败，已暂停');
        console.warn('[RO Forever 自动助手]', error);
      }
    }
  }, TICK_MS);
})();
