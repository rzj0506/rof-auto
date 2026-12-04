// ==UserScript==
// @name         RO Forever 自动助手
// @namespace    https://github.com/rzj0506/rof-auto
// @version      1.0.0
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
      'mg_soulstrike', 'mg_firebolt', 'mg_coldbolt', 'mg_frostdiver', 'mg_lightningbolt', 'mg_napalmbeat',
      'mg_fireball', 'mg_thunderstorm', 'mg_srecovery',
    ],
    merchant: [
      'mc_mammonite', 'mc_cartrevolution', 'mc_loud', 'mc_overcharge', 'mc_inccarry', 'mc_pushcart',
    ],
    monk: [
      'al_demonbane', 'al_ruwach', 'al_heal', 'al_blessing', 'al_incagi', 'al_decagi',
      'mo_ironhand', 'mo_callspirits', 'mo_fingeroffensive', 'mo_investigate', 'mo_tripleattack', 'mo_chaincombo',
      'mo_combofinish', 'mo_explosionspirits', 'mo_extremityfist', 'mo_steelbody',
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
      'mg_soulstrike', 'mg_firebolt', 'mg_coldbolt', 'mg_frostdiver', 'mg_lightningbolt', 'mg_napalmbeat',
      'mg_fireball', 'mg_thunderstorm', 'mg_srecovery', 'wz_earthspike', 'wz_heavendrive', 'sa_advancedbook',
      'sa_dragonology', 'sa_autospell', 'sa_freecast', 'sa_volcano', 'sa_deluge', 'sa_violentgale',
      'sa_abracadabra',
    ],
    supernovice: [
      'sm_bash', 'sm_magnum', 'sm_endure', 'sm_sword', 'sm_recovery', 'mg_soulstrike',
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
      'mg_soulstrike', 'mg_firebolt', 'mg_coldbolt', 'mg_frostdiver', 'mg_lightningbolt', 'mg_napalmbeat',
      'mg_fireball', 'mg_thunderstorm', 'mg_srecovery', 'wz_stormgust', 'wz_vermilion', 'wz_meteor',
      'wz_jupitel', 'wz_heavendrive',
    ],
  };
  const SKILL_NAMES = {
    ac_concentration: "Improve Concentration",
    ac_double: "Double Strafe",
    ac_owl: "Owl's Eye",
    ac_shower: "Arrow Shower",
    ac_vulture: "Vulture's Eye",
    al_angelus: "Angelus",
    al_blessing: "天使之赐福 · Blessing",
    al_crucis: "Signum Crucis",
    al_decagi: "降低 AGI · Decrease AGI",
    al_demonbane: "天使之击 · Demon Bane",
    al_heal: "治疗 · Heal",
    al_holylight: "圣光 · Holy Light",
    al_incagi: "提高 AGI · Increase AGI",
    al_ruwach: "光猎 · Ruwach",
    am_acidterror: "Acid Terror",
    am_axemastery: "Axe Mastery",
    am_cannibalize: "Summon Flora",
    am_demonstration: "Bomb",
    am_learningpotion: "Potion Research",
    am_potionpitcher: "Aid Potion",
    am_spheremine: "Summon Marine Sphere",
    as_cloaking: "Cloaking",
    as_enchantpoison: "Enchant Poison",
    as_grimtooth: "Grimtooth",
    as_katar: "Katar Mastery",
    as_sonicblow: "Sonic Blow",
    as_splasher: "Venom Splasher",
    as_venomdust: "Venom Dust",
    ba_appleidun: "Song of Lutie",
    ba_assassincross: "Impressive Riff",
    ba_dissonance: "Unchained Serenade",
    ba_frostjoke: "Unbarring Octave",
    ba_musicallesson: "Music Lessons",
    ba_musicalstrike: "Melody Strike",
    ba_poembragi: "Magic Strings",
    ba_whistle: "Perfect Tablature",
    bd_drumbattlefield: "Battle Theme",
    bd_lullaby: "Lullaby",
    bd_ringnibelungen: "Harmonic Lick",
    bs_adrenaline: "Adrenaline Rush",
    bs_axe: "Axe Mastery",
    bs_hammerfall: "Hammer Fall",
    bs_maximize: "Maximize Power",
    bs_overthrust: "Power-Thrust",
    bs_weaponperfect: "Weapon Perfection",
    cr_autoguard: "Guard",
    cr_grandcross: "Grand Cross",
    cr_holycross: "Holy Cross",
    cr_reflectshield: "Shield Reflect",
    cr_shieldboomerang: "Shield Boomerang",
    cr_shieldcharge: "Smite",
    cr_spearquicken: "Spear Quicken",
    cr_trust: "Faith",
    dc_dancinglesson: "Dance Lessons",
    dc_dontforgetme: "Slow Grace",
    dc_fortunekiss: "Lady Luck",
    dc_scream: "Dazzler",
    dc_serviceforyou: "Gypsy's Kiss",
    dc_throwarrow: "Slinging Arrow",
    dc_uglydance: "Hip Shaker",
    ht_anklesnare: "Ankle Snare",
    ht_blitzbeat: "Blitz Beat",
    ht_claymoretrap: "Claymore Trap",
    ht_falcon: "Falcon Mastery",
    ht_freezingtrap: "Freezing Trap",
    ht_landmine: "Land Mine",
    kn_autocounter: "Counter Attack",
    kn_bowlingbash: "Bowling Bash",
    kn_brandishspear: "Brandish Spear",
    kn_cavaliermastery: "Cavalier Mastery",
    kn_pierce: "Pierce",
    kn_riding: "Peco Peco Riding",
    kn_spearboomerang: "Spear Boomerang",
    kn_spearmastery: "Spear Mastery",
    kn_spearstab: "Spear Stab",
    kn_twohandquicken: "Twohand Quicken",
    mc_cartrevolution: "Cart Revolution",
    mc_inccarry: "Enlarge Weight Limit",
    mc_loud: "Crazy Uproar",
    mc_mammonite: "Mammonite",
    mc_overcharge: "Overcharge",
    mc_pushcart: "Pushcart",
    mg_coldbolt: "Cold Bolt",
    mg_fireball: "Fire Ball",
    mg_firebolt: "Fire Bolt",
    mg_frostdiver: "Frost Diver",
    mg_lightningbolt: "Lightning Bolt",
    mg_napalmbeat: "Napalm Beat",
    mg_soulstrike: "Soul Strike",
    mg_srecovery: "Increase SP Recovery",
    mg_thunderstorm: "Thunder Storm",
    mo_callspirits: "Summon Spirit Sphere",
    mo_chaincombo: "Raging Quadruple Blow",
    mo_combofinish: "Raging Thrust",
    mo_explosionspirits: "Fury",
    mo_extremityfist: "Asura Strike",
    mo_fingeroffensive: "Throw Spirit Sphere",
    mo_investigate: "Occult Impaction",
    mo_ironhand: "Iron Fists",
    mo_steelbody: "Mental Strength",
    mo_tripleattack: "Raging Trifecta Blow",
    nv_basic: "Basic Skill",
    nv_firstaid: "First Aid",
    pr_aspersio: "Aspersio",
    pr_gloria: "Gloria",
    pr_kyrie: "Kyrie Eleison",
    pr_lexaeterna: "Lex Aeterna",
    pr_macemastery: "Mace Mastery",
    pr_magnus: "Magnus Exorcismus",
    pr_sanctuary: "Sanctuary",
    pr_suffragium: "Suffragium",
    rg_backstap: "Back Stab",
    rg_intimidate: "Snatch",
    rg_plagiarism: "Intimidate",
    rg_raid: "Sightless Mind",
    rg_snatcher: "Gank",
    rg_stripweapon: "Divest Weapon",
    sa_abracadabra: "Hocus-pocus",
    sa_advancedbook: "Study",
    sa_autospell: "Hindsight",
    sa_deluge: "Deluge",
    sa_dragonology: "Dragonology",
    sa_freecast: "Free Cast",
    sa_violentgale: "Whirlwind",
    sa_volcano: "Volcano",
    sm_bash: "Bash",
    sm_endure: "Endure",
    sm_magnum: "Magnum Break",
    sm_recovery: "Increase HP Recovery",
    sm_sword: "Sword Mastery",
    sm_twohand: "Two-Handed Sword Mastery",
    tf_double: "Double Attack",
    tf_miss: "Improve Dodge",
    tf_poison: "Envenom",
    tf_sprinklesand: "Sand Attack",
    tf_steal: "Steal",
    wz_earthspike: "Earth Spike",
    wz_heavendrive: "Heaven's Drive",
    wz_jupitel: "Jupitel Thunder",
    wz_meteor: "Meteor Storm",
    wz_stormgust: "Storm Gust",
    wz_vermilion: "Lord of Vermilion",
  };

  const JOB_NAMES = {
    acolyte: '服事', alchemist: '炼金术士', archer: '弓箭手', assassin: '刺客',
    bard: '吟游诗人', blacksmith: '铁匠', crusader: '十字军', dancer: '舞娘',
    hunter: '猎人', knight: '骑士', mage: '魔法师', merchant: '商人', monk: '武僧',
    novice: '初心者', priest: '牧师', rogue: '流氓', sage: '贤者', supernovice: '超级初心者',
    swordman: '剑士', thief: '盗贼', wizard: '巫师',
  };
  const SETTING_KEY = 'rof-auto.preferences.v1';
  const TOGGLES = {
    repeat: '重复刷副本', skills: '自动选技能', rarity: '稀有度优先',
    move: '自动走位', loot: '自动拾取',
  };
  const settings = loadSettings();
  const CELL = 5;
  const ROUTE_RADIUS = 38;
  const TICK_MS = 120;
  const pickDelay = 550;

  let enabled = false;
  let activeRun;
  let activeJob;
  let skillListKey = '';
  let anchor;
  let routes;
  let pickAttempt;
  let retryAttempt;
  let manualUntil = 0;
  let lastDirection = '';
  const heldKeys = new Set();
  const manualKeys = new Set();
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
    const result = { priorities: Object.create(null) };
    for (const name of Object.keys(TOGGLES)) result[name] = saved?.[name] !== false;
    for (const [job, priorities] of Object.entries(saved?.priorities ?? {})) {
      if (Object.hasOwn(JOB_SKILLS, job) && priorities && typeof priorities === 'object') {
        result.priorities[job] = Object.create(null);
        for (const id of JOB_SKILLS[job]) {
          if (Object.hasOwn(priorities, id)) result.priorities[job][id] = normalizePriority(priorities[id]);
        }
      }
    }
    return result;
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
      if (Array.isArray(props?.pick?.options) && typeof props.onChoose === 'function') view.pick = props;
      if (typeof props?.character?.job === 'string' && typeof props.onDialog === 'function') {
        view.character = props.character;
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
    pickAttempt = null;
    retryAttempt = null;
    lastDirection = '';
  }

  function rankOption(option) {
    if (option.kind !== 'skill') return 0;
    return option.snUpgrade ? 3 : Number(option.upgrade) || 0;
  }

  function bestSkill(run) {
    const priorities = settings.priorities[run.job.id] ?? {};
    const candidates = run.pick.options.map((option, index) => ({ option, index }));
    return candidates.filter(({ option }) => {
      if (option.kind !== 'skill') return false;
      const current = Math.max(option.level ?? 0, run.skills?.get(option.id) ?? 0);
      return Number.isFinite(option.maxLevel) && current < option.maxLevel;
    }).sort((a, b) =>
      (settings.rarity ? rankOption(b.option) - rankOption(a.option) : 0) ||
      (priorities[b.option.id] ?? 0) - (priorities[a.option.id] ?? 0) ||
      a.index - b.index
    )[0];
  }

  function sendKey(type, code, key = code) {
    window.dispatchEvent(new KeyboardEvent(type, { code, key, bubbles: true, cancelable: true }));
  }

  function chooseSkill(run, pick, now) {
    if (!settings.skills || !pick || pick.pick !== run.pick) return '等待选择技能';
    if (run.banishing || pick.banishing) return '放逐模式中，等待手动操作';
    if (now - run.pickShownAt < pickDelay) return '等待技能面板';
    const best = bestSkill(run);
    const pickupOnly = run.pick.options.length && run.pick.options.every(option => option.kind === 'pickup');
    if (!best && !pickupOnly && !(run.rerolls > 0)) return '可选技能已满级，等待手动处理';
    if (pickAttempt?.pick === run.pick && now - pickAttempt.at < 900) return '等待技能选择生效';
    pickAttempt = { pick: run.pick, at: now };
    if (best || pickupOnly) {
      const digit = String((best?.index ?? 0) + 1);
      sendKey('keydown', 'Digit' + digit, digit);
      sendKey('keyup', 'Digit' + digit, digit);
      return best ? '选择技能 · ' + (SKILL_NAMES[best.option.id] ?? best.option.name) : '领取奖励';
    }
    sendKey('keydown', 'KeyR', 'r');
    sendKey('keyup', 'KeyR', 'r');
    return '可选技能已满级，重掷';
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

  function routeFromHero(run) {
    const grid = run.gat;
    const { w, h, walk } = grid;
    const start = run.cellOf(run.x, run.z);
    if (routes?.grid === grid && routes.start === start) return routes;
    const cells = new Map();
    if (start >= 0) {
      const queue = [start];
      cells.set(start, { length: 0, first: start });
      for (let i = 0; i < queue.length; i++) {
        const cell = queue[i];
        const path = cells.get(cell);
        if (path.length >= ROUTE_RADIUS) continue;
        const col = cell % w;
        const neighbors = [col > 0 ? cell - 1 : -1, col < w - 1 ? cell + 1 : -1, cell - w, cell + w];
        for (const next of neighbors) {
          if (next < 0 || next >= w * h || !walk[next] || cells.has(next)) continue;
          cells.set(next, { length: path.length + 1, first: i === 0 ? next : path.first });
          queue.push(next);
        }
      }
    }
    routes = { grid, start, cells };
    return routes;
  }

  function firstWaypoint(run, target, path) {
    if (clearPath(run, run, target) || !path) return target;
    return {
      x: (path.first % run.gat.w + 0.5) * CELL,
      z: -(Math.floor(path.first / run.gat.w) + 0.5) * CELL,
    };
  }

  function dangerSampler(run) {
    const enemies = run.enemies.filter(enemy =>
      enemy.hp > 0 && !enemy.hidden && enemy.state !== 'die' && separation(enemy, run) < 110
    );
    const telegraphs = run.telegraphs.filter(attack =>
      ['circle', 'line'].includes(attack.skill?.shape) && attack.left > 0
    );
    const hazards = (run.hazards ?? []).filter(hazard => hazard.until > run.t);
    return (x, z) => {
      let danger = 0;
      for (const enemy of enemies) {
        const radius = (enemy.def?.radius ?? 10) + 19;
        const pressure = Math.max(0, radius + 20 - Math.hypot(enemy.x - x, enemy.z - z)) / 20;
        danger += pressure * pressure * (enemy.def?.kind === 'mob' ? 8 : 16);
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
        danger += Math.max(0, 9 - clearance) * (attack.left < 0.6 ? 14 : 9);
      }
      for (const hazard of hazards) {
        const dx = x - hazard.x;
        const dz = z - hazard.z;
        if (hazard.kind === 'quagmire') {
          danger += Math.max(0, hazard.half + 4 - Math.max(Math.abs(dx), Math.abs(dz))) * 2;
        } else if (hazard.kind === 'firewall') {
          const along = Math.abs(dx * hazard.dx + dz * hazard.dz);
          const side = Math.abs(dx * hazard.dz - dz * hazard.dx);
          danger += Math.max(0, 12 - Math.max(along - hazard.half, side)) * 8;
        }
      }
      return danger;
    };
  }

  function lootWeight(run, drop) {
    if (drop.pulled || drop.kind === 'trap') return 0;
    if (drop.kind === 'loot') return drop.gain?.kind === 'card' ? 145 : 118;
    if (drop.kind === 'potion') return run.hp < run.maxHp * 0.85 ? 132 : 24;
    if (drop.kind === 'spPotion') return run.sp < run.maxSp * 0.75 ? 104 : 22;
    if (drop.kind === 'zeny') return 47;
    if (drop.kind !== 'pickup') return 0;
    if (drop.pickup === 'purple' || drop.pickup === 'blue' || drop.pickup === 'gift') return 106;
    if (drop.pickup === 'dead' || drop.pickup === 'bloody') return 28;
    return 70;
  }

  function findLoot(run, paths, dangerAt) {
    let chosen;
    let bestScore = -Infinity;
    for (const drop of run.drops) {
      const weight = lootWeight(run, drop);
      const distance = separation(run, drop);
      if (!weight || distance <= run.pickupRange || distance > 120) continue;
      const path = paths.cells.get(run.cellOf(drop.x, drop.z));
      if (!path) continue;
      const danger = dangerAt(drop.x, drop.z);
      if (danger > 125) continue;
      const score = weight - Math.max(path.length * CELL, distance) * 0.75 - danger * 0.65;
      if (score <= bestScore) continue;
      bestScore = score;
      chosen = { target: drop, path };
    }
    return chosen;
  }

  function steer(run, yaw, goal, dangerAt, mustReach) {
    const baseDistance = separation(run, goal);
    const baseDanger = dangerAt(run.x, run.z);
    const speed = run.speed;
    if (!Number.isFinite(yaw) || !Number.isFinite(speed) || speed <= 0) {
      setMovement([]);
      return;
    }
    const reach = Math.min(21, Math.max(6, speed * 0.43), Math.max(4, baseDistance));
    const sin = Math.sin(yaw);
    const cos = Math.cos(yaw);
    let bestScore = -baseDanger;
    let bestCodes = [];
    for (const [side, forward] of directions) {
      const magnitude = Math.hypot(side, forward);
      const dx = (cos * side - sin * forward) / magnitude;
      const dz = (-sin * side - cos * forward) / magnitude;
      let far = run;
      for (let distance = 2; distance <= reach; distance += 2) {
        const point = { x: run.x + dx * distance, z: run.z + dz * distance };
        if (!clearPath(run, far, point)) break;
        far = point;
      }
      if (far === run) continue;
      const codes = [];
      if (forward) codes.push(forward > 0 ? 'ArrowUp' : 'ArrowDown');
      if (side) codes.push(side > 0 ? 'ArrowRight' : 'ArrowLeft');
      const direction = codes.join(',');
      const progress = baseDistance - separation(far, goal);
      const danger = dangerAt(far.x, far.z);
      const score = progress * (mustReach ? 5 : 3) + separation(far, run) * 0.13 -
        danger + (direction === lastDirection ? 1 : 0);
      if (score <= bestScore) continue;
      bestScore = score;
      bestCodes = codes;
    }
    lastDirection = bestCodes.join(',');
    setMovement(bestCodes);
  }

  function moveInRun(run, engine) {
    const canEnterPortal = run.portal && (settings.repeat || settings.move);
    if (!settings.move && !settings.loot && !canEnterPortal) {
      setMovement([]);
      return '副本进行中';
    }
    if (!run.gat || !Array.isArray(run.enemies) || !Array.isArray(run.telegraphs) ||
        !Array.isArray(run.drops) || typeof run.walkable !== 'function' || typeof run.cellOf !== 'function') {
      setMovement([]);
      return '等待地图数据';
    }
    if (anchor?.gat !== run.gat) anchor = { x: run.x, z: run.z, gat: run.gat };
    const paths = settings.loot || canEnterPortal ? routeFromHero(run) : null;
    const dangerAt = dangerSampler(run);
    if (canEnterPortal) {
      const path = paths.cells.get(run.cellOf(run.portal.x, run.portal.z));
      steer(run, engine.cam.yaw, firstWaypoint(run, run.portal, path), dangerAt, true);
      return '前往结算传送门';
    }
    const loot = settings.loot && findLoot(run, paths, dangerAt);
    if (loot) {
      steer(run, engine.cam.yaw, firstWaypoint(run, loot.target, loot.path), dangerAt, true);
      return '前往拾取掉落';
    }
    if (!settings.move) {
      setMovement([]);
      return '等待可拾取的掉落';
    }
    const angle = run.t * 0.19;
    const goal = { x: anchor.x + Math.cos(angle) * 64, z: anchor.z + Math.sin(angle) * 64 };
    steer(run, engine.cam.yaw, goal, dangerAt, false);
    return '自动走位中';
  }

  const panel = buildPanel();
  let lastStatus = '';

  function showStatus(status) {
    if (status === lastStatus) return;
    lastStatus = status;
    panel.status.textContent = status;
  }

  function showJob(job, liveSkills) {
    const ids = Array.isArray(liveSkills) ? liveSkills : (JOB_SKILLS[job] ?? []);
    const key = [job, ...ids].join(':');
    if (key === skillListKey) return;
    skillListKey = key;
    activeJob = job;
    panel.job.textContent = job ? (JOB_NAMES[job] ?? job) : '请先进入角色';
    panel.skills.replaceChildren();
    if (!ids.length) return;
    const priorities = settings.priorities[job] ??= Object.create(null);
    for (const id of ids) {
      const row = document.createElement('label');
      const name = document.createElement('span');
      name.textContent = SKILL_NAMES[id] ?? id;
      const input = document.createElement('input');
      Object.assign(input, { type: 'number', min: '0', max: '999', step: '1', value: priorities[id] ?? 0 });
      input.addEventListener('change', () => {
        priorities[id] = normalizePriority(input.value);
        input.value = priorities[id];
        saveSettings();
      });
      row.append(name, input);
      panel.skills.append(row);
    }
  }

  function toggleRunning() {
    enabled = !enabled;
    if (!enabled) setMovement([]);
    panel.start.textContent = enabled ? '暂停（F8）' : '启动（F8）';
    panel.open.classList.toggle('running', enabled);
    if (!enabled) showStatus('已暂停');
  }

  function buildPanel() {
    const host = document.createElement('div');
    host.id = 'rof-auto-panel';
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = /* html */ [
      '<style>',
      ':host{position:fixed;inset:auto 14px 14px auto;z-index:2147483646;color:#e8edf8;',
      'font:13px/1.4 system-ui,sans-serif;color-scheme:dark}',
      'button,input{font:inherit} button{border:1px solid #60718d;background:#212d43;color:inherit;',
      'border-radius:6px;padding:5px 10px;cursor:pointer} button.running{background:#214c3a;border-color:#5aac88}',
      'section{box-sizing:border-box;width:min(304px,calc(100vw - 28px));margin-bottom:7px;',
      'max-height:calc(100vh - 70px);overflow:auto;background:#142033;border:1px solid #546584;',
      'border-radius:9px;padding:12px;box-shadow:0 8px 30px #0008}',
      'header{display:flex;justify-content:space-between;align-items:center;gap:10px}',
      'header strong{font-size:14px} p{color:#b5c3da;margin:7px 0 11px}',
      '.options{display:grid;grid-template-columns:1fr 1fr;gap:6px 3px}',
      '.options label{display:flex;align-items:center;gap:5px} input{accent-color:#8bb4ff}',
      'h2{font-size:13px;margin:12px 0 0;padding-top:9px;border-top:1px solid #46536b}',
      'h2 + p{font-size:12px;margin:3px 0 7px} .skills label{display:flex;align-items:center;',
      'justify-content:space-between;gap:8px;padding:3px 0} .skills input{width:56px}',
      '.open{float:right}',
      '</style>',
      '<section hidden><header><strong>RO Forever 助手</strong><button type="button" class="start">启动（F8）</button></header>',
      '<p class="status" role="status">已暂停</p><div class="options"></div>',
      '<h2 class="job">请先进入角色</h2><p>技能优先级数字越大越优先。</p><div class="skills"></div></section>',
      '<button type="button" class="open" aria-expanded="false">RO 助手</button>',
    ].join('');
    const open = shadow.querySelector('.open');
    const section = shadow.querySelector('section');
    const start = shadow.querySelector('.start');
    open.addEventListener('click', () => {
      section.hidden = !section.hidden;
      open.setAttribute('aria-expanded', String(!section.hidden));
    });
    start.addEventListener('click', toggleRunning);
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
    document.body.append(host);
    return { host, open, start, status: shadow.querySelector('.status'), job: shadow.querySelector('.job'), skills: shadow.querySelector('.skills') };
  }

  function tick() {
    const view = readGame();
    const run = view.hud?.run ?? view.result?.run;
    changeRun(run);
    showJob(run?.job.id ?? view.character?.job, run?.job.skills);
    if (!enabled) return;
    if (document.hidden || manualKeys.size || performance.now() < manualUntil) {
      setMovement([]);
      return showStatus(document.hidden ? '标签页在后台，已暂停' : '手动操作中');
    }
    if (!run) return showStatus(activeJob ? '请进入要重复刷的副本' : '等待游戏加载或选择角色');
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
      return showStatus(chooseSkill(run, view.pick, now));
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
