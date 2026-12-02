// 12 个区域各自的方块数量（合计 128）
const regionCounts = [15, 9, 15, 11, 10, 9, 11, 8, 10, 11, 9, 10];

// 12 个区域名称（按顺序）
const regionNames = ['人', '首', '身', '天', '地', '卉', '虫', '衣', '食', '住', '行', '器'];

// =====================================================================
// 一、方块配置表
//   char   : 方块内部显示的汉字；不填则显示原编号
//   effect : 拖拽/常驻时的特效类型，名称对应下方 effects 注册表；不填则无特效
// =====================================================================
const blockConfig = {
  // ---------- 「人」区域 1–15 ----------
  1:  { char: '己', effect: 'skinEllPulse' },
  2:  { char: '子', effect: 'child' },
  3:  { char: '儿', effect: 'crawl' },
  4:  { char: '人', effect: 'stand' },
  5:  { char: '亻', effect: 'triSkin' },
  6:  { char: '大', effect: 'reach' },
  7:  { char: '亣', effect: 'handsShake' },
  8:  { char: '夭', effect: 'ovalTwist' },
  9:  { char: '小', effect: 'handsFade' },
  10: { char: '尸', effect: 'skinNotch' },
  11: { char: '厶', effect: 'triFlesh' },
  12: { char: '㔾', effect: 'ovalFlesh' },
  13: { char: '勹', effect: 'ovalFlesh' },
  14: { char: '耂', effect: 'whiteHair' },
  15: { char: '女', effect: 'hourglass' },
  // ---------- 「卉」区域 61–69：草木 ----------
  61: { char: '不', effect: 'sprout' },
  62: { char: '生', effect: 'seedling' },
  63: { char: '艹', effect: 'grass' },
  64: { char: '木', effect: 'branch' },
  65: { char: '片', effect: 'halfR' },
  66: { char: '干', effect: 'branchStretch' },
  67: { char: '禾', effect: 'wheat' },
  68: { char: '米', effect: 'riceGrain' },
  69: { char: '个', effect: 'bamboo' },
  // ---------- 「衣」81–88 / 「食」89–98 ----------
  81: { char: '廿', effect: 'cornerLine' },
  82: { char: '幺', effect: 'silkThin' },
  83: { char: '乚', effect: 'silkThick' },
  84: { char: '𰀁', effect: 'spinFrame' },
  85: { char: '巾', effect: 'creamTri' },
  86: { char: '衣', effect: 'creamTrap' },
  87: { char: '冖', effect: 'capBall' },
  88: { char: '千', effect: 'rope' },
  89: { char: '力', effect: 'blade' },
  90: { char: '田', effect: 'riceEars' },
  91: { char: '用', effect: 'carveBottom' },
  92: { char: '勺', effect: 'carveLeft' },
  93: { char: '匕', effect: 'carveTR' },
  94: { char: '午', effect: 'quake' },
  95: { char: '凡', effect: 'insetEll' },
  96: { char: '皿', effect: 'bowl' },
  97: { char: '𠮛', effect: 'jar' },
  98: { char: '𠆢', effect: 'archKnob' },
  // ---------- 「住」区域 99–109 ----------
  99:  { char: '亠', effect: 'lid' },
  100: { char: '广', effect: 'changClean' },
  101: { char: '宀', effect: 'woodPlainTan' },
  102: { char: '冂', effect: 'woodPlainTan' },
  103: { char: '𰃦', effect: 'roomLight' },
  104: { char: '户', effect: 'changClean' },
  105: { char: '门', effect: 'doorOpen' },
  106: { char: '几', effect: 'woodPlain' },
  107: { char: '业', effect: 'pages' },
  108: { char: '𡆧', effect: 'smokeFlame' },
  109: { char: '囗', effect: 'stripedFrame' },
  // ---------- 「行」区域 110–118 ----------
  110: { char: '车', effect: 'wheels' },
  111: { char: '彳', effect: 'tShape' },
  112: { char: '辶', effect: 'zou' },
  113: { char: '工', effect: 'gong' },
  114: { char: '丁', effect: 'ding' },
  115: { char: '册', effect: 'pages' },
  116: { char: '示', effect: 'tShape' },
  117: { char: '卜', effect: 'cracks' },
  118: { char: '㐅', effect: 'crackRays' },
  // ---------- 「器」区域 119–128 ----------
  119: { char: '刀', effect: 'knifeArc' },
  120: { char: '斤', effect: 'knifeArc' },
  121: { char: '弋', effect: 'knifeArcUp' },
  122: { char: '𢆉', effect: 'knifeArc' },
  123: { char: '弓', effect: 'bowShot' },
  124: { char: '矢', effect: 'upTri' },
  125: { char: '丶', effect: 'plainEll' },
  126: { char: '一', effect: 'thickGrey' },
  127: { char: '八', effect: 'handsOut' },
  128: { char: '九', effect: 'armsTwist' },
  // ---------- 「身」区域 25–39 ----------
  25: { char: '手', effect: 'hand5' },
  26: { char: '龵', effect: 'palmRight' },
  27: { char: '又', effect: 'handStick' },
  28: { char: '乆', effect: 'footGas' },
  29: { char: '彐', effect: 'fistRight' },
  30: { char: '爪', effect: 'grabDown' },
  31: { char: '寸', effect: 'pinchLeft' },
  32: { char: '廾', effect: 'liftHands' },
  33: { char: '止', effect: 'toesTop' },
  34: { char: '𰆊', effect: 'footprint' },
  35: { char: '夊', effect: 'toesBottom' },
  36: { char: '乃', effect: 'twoCircles' },
  37: { char: '心', effect: 'heartbeat' },
  38: { char: '冎', effect: 'bone' },
  39: { char: '肉', effect: 'fleshmoon' },
  16: { char: '目', effect: 'eye' },
  17: { char: '耳', effect: 'ear' },
  18: { char: '口', effect: 'mouth' },
  19: { char: '舌', effect: 'tongue2' },
  20: { char: '自', effect: 'nose' },
  21: { char: '彡', effect: 'hair' },
  22: { char: '囟', effect: 'brain' },
  23: { char: '臼', effect: 'socket' },
  24: { char: '亾', effect: 'teeth' },
  40: { char: '月', effect: 'moon' },
  41: { char: '日', effect: 'sun' },
  42: { char: '云', effect: 'cloud' },
  43: { char: '气', effect: 'wind' },
  44: { char: '申', effect: 'lightning' },
  45: { char: '火', effect: 'flame' },
  46: { char: '光', effect: 'lightburst' },
  47: { char: '雨', effect: 'rain' },
  48: { char: '水', effect: 'waterdrop' },
  49: { char: '巛', effect: 'waterflow' },
  50: { char: '冫', effect: 'frost' },
  51: { char: '凵', effect: 'kan' },
  52: { char: '土', effect: 'tri1' },
  53: { char: '𠂤', effect: 'tri2' },
  54: { char: '山', effect: 'tri3' },
  55: { char: '厂', effect: 'chang' },
  56: { char: '石', effect: 'hex' },
  57: { char: '玉', effect: 'jade' },
  58: { char: '金', effect: 'gold' },
  59: { char: '贝', effect: 'shell' },
  60: { char: '𡉅', effect: 'nautilus' },
  70: { char: '虫', effect: 'bug' },
  71: { char: '牛', effect: 'ox' },
  72: { char: '龙', effect: 'dragon' },
  73: { char: '马', effect: 'horse' },
  74: { char: '羊', effect: 'sheep' },
  75: { char: '鸟', effect: 'bird' },
  76: { char: '犭', effect: 'dog' },
  77: { char: '𫧇', effect: 'beast' },
  78: { char: '甲', effect: 'armor' },
  79: { char: '习', effect: 'feather' },
  80: { char: '𠂆', effect: 'factory' },
};

// =====================================================================
// 一·补、合并表
//   键为 "拖拽方id+目标方id"（两种顺序都查）；值为合并结果：
//   id     : 新方块编号（拖拽方id 拼接 目标方id）
//   char   : 新方块汉字
//   effect : 新方块特效
// 后续新增合成配方，在这里加一行即可。
// =====================================================================
const mergeTable = {
  '40+41': { id: '4041', char: '明', effect: 'halo' },
  '45+45': { id: '4545', char: '炎', effect: 'burstflame' },

  // ---------- 合成字表（key 用「前一块 id + 后一块 id」，id 一般就是两串拼接） ----------
  // 日 41
  '41+92':  { id: '4192',  char: '的', effect: 'halo' },
  '41+33':  { id: '4133',  char: '是', effect: 'halo' },
  '41+31':  { id: '4131',  char: '时', effect: 'halo' },
  // 土 52
  '52+33':  { id: '5233',  char: '走', effect: 'halo' },   // 土 + 止
  '6+33':   { id: '5233',  char: '走', effect: 'halo' },   // 大 + 止（同一结果）
  '52+31':  { id: '5231',  char: '寺', effect: 'halo' },
  '52+12':  { id: '5212',  char: '地', effect: 'halo' },
  // 一 126
  '126+33': { id: '12633', char: '正', effect: 'halo' },
  '117+126': { id: '117126', char: '上', effect: 'halo' },
  '126+117': { id: '126117', char: '下', effect: 'halo' },
  '85+126': { id: '85126', char: '中', effect: 'halo' },
  '68+126': { id: '68126', char: '来', effect: 'halo' },
  '126+21': { id: '12621', char: '而', effect: 'halo' },
  '126+43': { id: '12643', char: '于', effect: 'halo' },
  // 了 / 在 / 有 / 我 / 戈
  '2+125':  { id: '02125', char: '了', effect: 'halo' },
  '61+52':  { id: '6152',  char: '在', effect: 'halo' },
  '26+39':  { id: '2639',  char: '有', effect: 'halo' },
  '25+121': { id: '25121', char: '我', effect: 'halo' },
  '121+125': { id: '121125', char: '戈', effect: 'halo' },
  // 他 / 也（巳＝㔾 12）
  '4+12':   { id: '0412',  char: '他', effect: 'halo' },
  '12+125': { id: '12125', char: '也', effect: 'halo' },
  // 这 / 行 / 竹 / 们
  '112+118': { id: '112118', char: '这', effect: 'halo' },
  '111+111': { id: '111111', char: '行', effect: 'halo' },
  '69+69':  { id: '6969',  char: '竹', effect: 'halo' },
  '5+105':  { id: '05105', char: '们', effect: 'halo' },
  // 为 / 和 / 国
  '89+125': { id: '89125', char: '为', effect: 'halo' },
  '67+18':  { id: '6718',  char: '和', effect: 'halo' },
  '109+57': { id: '10957', char: '国', effect: 'halo' },
  // 至 / 到 / 以
  '124+52': { id: '12452', char: '至', effect: 'halo' },
  '124+119': { id: '124119', char: '到', effect: 'halo' },
  '93+4':   { id: '9304',  char: '以', effect: 'halo' },
  // 兑 / 说 / 言
  '16+3':   { id: '1603',  char: '兑', effect: 'halo' },
  '19+3':   { id: '1903',  char: '说', effect: 'halo' },
  '118+18': { id: '11818', char: '言', effect: 'halo' },
  // 西 / 要 / 京 / 就
  '3+23':   { id: '0323',  char: '西', effect: 'halo' },
  '23+15':  { id: '2315',  char: '要', effect: 'halo' },
  '99+9':   { id: '9909',  char: '京', effect: 'halo' },
  '99+8':   { id: '9908',  char: '就', effect: 'halo' },
  // 会 / 出 / 可 / 尔 / 对 / 能
  '98+42':  { id: '9842',  char: '会', effect: 'halo' },
  '63+51':  { id: '6351',  char: '出', effect: 'halo' },
  '69+18':  { id: '6918',  char: '可', effect: 'halo' },
  '13+9':   { id: '1309',  char: '尔', effect: 'halo' },
  '27+31':  { id: '2731',  char: '对', effect: 'halo' },
  '11+77':  { id: '1177',  char: '能', effect: 'halo' },
  // 那 / 得 / 看 / 着 / 者
  '26+109': { id: '26109', char: '那', effect: 'halo' },
  '111+31': { id: '111031', char: '得', effect: 'halo' },
  '26+16':  { id: '2616',  char: '看', effect: 'halo' },
  '21+16':  { id: '2116',  char: '着', effect: 'halo' },
  '14+18':  { id: '1418',  char: '者', effect: 'halo' },
  // 年 / 过 / 发 / 长 / 后 / 乍
  '13+67':  { id: '1367',  char: '年', effect: 'halo' },
  '112+31': { id: '11231', char: '过', effect: 'halo' },
  '21+27':  { id: '2127',  char: '发', effect: 'halo' },
  '6+21':   { id: '0621',  char: '长', effect: 'halo' },
  '26+18':  { id: '2618',  char: '后', effect: 'halo' },
  '13+89':  { id: '1389',  char: '乍', effect: 'halo' },
  // 里 / 道 / 首 / 所
  '90+52':  { id: '9052',  char: '里', effect: 'halo' },
  '112+20': { id: '11220', char: '道', effect: 'halo' },
  '16+20':  { id: '1620',  char: '首', effect: 'halo' },
  '104+120': { id: '104120', char: '所', effect: 'halo' },
};

function findMerge(aId, bId) {
  return mergeTable[`${aId}+${bId}`] || mergeTable[`${bId}+${aId}`] || null;
}

const app = document.getElementById('app');
const topArea = document.getElementById('topArea');
const dropZone = document.getElementById('dropZone');
const fxLayer = document.getElementById('fxLayer');

// =====================================================================
// 二、特效注册表（轻量：纯 DOM 小粒子 + CSS 关键帧，不用 gif / 视频）
//   start(block)  : 按下拖拽 / 常驻启动时触发（可加轮廓类等初始化）
//   update(block) : 拖拽移动 / 常驻间隔中持续触发（生成粒子）
//   stop(block)   : 松手 / 停止常驻时触发（清理）
// =====================================================================
const PALETTES = {
  flame:      ['#ff5722', '#ff9800', '#ffc107', '#ffeb3b'],
  lightning:  ['#a855f7', '#c084fc', '#7c3aed', '#e9d5ff'],
  lightburst: ['#ffffff', '#fde047', '#fbbf24'],
  frost:      ['#e0f2fe', '#bae6fd', '#ffffff'],
  moon:       ['#fff6d6', '#f5e6a8', '#ffffff'],
  sun:        ['#ff7a28', '#ffb13d', '#ffe08a'],
  cloud:      ['#ffffff', '#eceff1', '#e0f2fe'],
  wind:       ['#cfd8dc', '#eceff1', '#b0bec5'],
  rain:       ['#7dd3fc', '#38bdf8', '#bae6fd'],
  waterdrop:  ['#38bdf8', '#0ea5e9', '#7dd3fc'],
  waterflow:  ['#22d3ee', '#38bdf8', '#a5f3fc'],
  halo:       ['#fff7d6', '#ffe08a', '#ffffff', '#fde68a'],
  burstflame: ['#ff5722', '#ff7a1a', '#ffc107', '#ff3d00'],
  earth:      ['#8b6f47', '#a0825a', '#6b5335'],
  stone:      ['#9e9e9e', '#757575', '#bdbdbd'],
  jade:       ['#3fa67a', '#7fd6a8', '#b7e8cf'],
  goldfx:     ['#d4af37', '#f5d76e', '#fff1b8'],
  feather:    ['#ffffff', '#f1f5f9', '#e2e8f0'],
  factory:    ['#f59e0b', '#fbbf24', '#f97316'],
  reddot:     ['#ef4444', '#dc2626', '#f87171'],
  skin:       ['#d9a08a', '#c98a72', '#e8b8a4'],
  waveblue:   ['#93c5fd', '#bfdbfe', '#60a5fa'],
  organpink:  ['#c97b8a', '#ef6b6b', '#e89aa8'],
};
const MAX_PARTICLES = 40;
let particleCount = 0;

const pick = (arr) => arr[(Math.random() * arr.length) | 0];

function edgePoint(rect, side) {
  const r = Math.random();
  if (side === 'bottom') return { x: rect.left + r * rect.width, y: rect.bottom };
  if (side === 'top')    return { x: rect.left + r * rect.width, y: rect.top };
  if (side === 'left')   return { x: rect.left,  y: rect.top + r * rect.height };
  return { x: rect.right, y: rect.top + r * rect.height };
}
const randomSide = () => ['bottom', 'left', 'right', 'top'][(Math.random() * 4) | 0];

// 附加部件（角/爪/翅/腿/尾等）：随方块挂载，stop 时统一清理
function mountPart(block, cls, style) {
  const d = document.createElement('div');
  d.className = 'fx-app ' + cls;
  if (style) d.style.cssText = style;
  block.appendChild(d);
  return d;
}
function clearParts(block) {
  block.querySelectorAll('.fx-app').forEach((n) => n.remove());
}

// 「只有轮廓 + 静态附加部件」的通用特效：一次生成 start/update/stop
//   cls   : 方块轮廓类
//   parts : [[类名, 内联样式, 可选内部 HTML], ...] 挂载的附加部件
function shapeEffect(cls, parts = []) {
  return {
    start(block) {
      if (cls) block.classList.add(...cls.split(' '));
      parts.forEach(([cn, st, html]) => {
        const d = mountPart(block, cn, st);
        if (html) d.innerHTML = html;
      });
    },
    update() {},
    stop(block) {
      if (cls) block.classList.remove(...cls.split(' '));
      clearParts(block);
    },
  };
}

// 通用粒子生成器
function spawnParticle(rect, appRect, o) {
  if (particleCount >= MAX_PARTICLES) return;
  const p = document.createElement('div');
  p.className = 'fx-particle ' + o.cls;
  const w = Array.isArray(o.size) ? o.size[0] : o.size;
  const h = Array.isArray(o.size) ? o.size[1] : o.size;
  p.style.width = `${w}px`;
  p.style.height = `${h}px`;
  p.style.left = `${o.x - appRect.left - w / 2}px`;
  p.style.top = `${o.y - appRect.top - h / 2}px`;
  if (o.color) p.style.background = o.color;
  if (o.radius) p.style.borderRadius = o.radius;
  if (o.dx !== undefined) p.style.setProperty('--dx', `${o.dx}px`);
  if (o.dy !== undefined) p.style.setProperty('--dy', `${o.dy}px`);
  if (o.dist !== undefined) p.style.setProperty('--dist', `${o.dist}px`);
  if (o.rot !== undefined) p.style.setProperty('--rot', `${o.rot}deg`);
  p.style.animationDuration = `${o.duration}s`;
  fxLayer.appendChild(p);
  particleCount++;
  p.addEventListener('animationend', () => {
    p.remove();
    particleCount--;
  });
}

const effects = {
  // 火焰：下沿与两侧向上飘散的小火花
  flame: {
    start() {},
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      for (let i = 0; i < 2; i++) {
        const side = Math.random() < 0.6 ? 'bottom' : (Math.random() < 0.5 ? 'left' : 'right');
        const pt = edgePoint(rect, side);
        spawnParticle(rect, appRect, {
          cls: 'fx-flame', x: pt.x, y: pt.y, size: 4 + Math.random() * 5,
          color: pick(PALETTES.flame),
          dx: (Math.random() - 0.5) * 24, dy: -(18 + Math.random() * 26),
          duration: 0.45 + Math.random() * 0.3,
        });
      }
    },
    stop() {},
  },

  // 紫色闪电
  lightning: {
    start() {},
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      for (let i = 0; i < 2; i++) {
        const pt = edgePoint(rect, randomSide());
        spawnParticle(rect, appRect, {
          cls: 'fx-dart', x: pt.x, y: pt.y, size: 3 + Math.random() * 3,
          color: pick(PALETTES.lightning),
          dx: (Math.random() - 0.5) * 30, dy: (Math.random() - 0.5) * 20,
          duration: 0.22 + Math.random() * 0.18,
        });
      }
      if (Math.random() < 0.25) {
        const pt = edgePoint(rect, randomSide());
        spawnParticle(rect, appRect, {
          cls: 'fx-bolt', x: pt.x, y: pt.y, size: [6, 26],
          color: pick(PALETTES.lightning),
          duration: 0.25,
        });
      }
    },
    stop() {},
  },

  // 光线发散：从中心向四周放射细线
  lightburst: {
    start() {},
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      for (let i = 0; i < 2; i++) {
        spawnParticle(rect, appRect, {
          cls: 'fx-ray', x: cx, y: cy, size: [18, 2],
          color: pick(PALETTES.lightburst),
          rot: Math.random() * 360, dist: 24 + Math.random() * 18,
          duration: 0.5 + Math.random() * 0.2,
        });
      }
    },
    stop() {},
  },

  // 月：右半圆轮廓 + 淡黄白光晕
  moon: {
    start(block) { block.classList.add('shape-moon'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const pt = edgePoint(rect, randomSide());
      spawnParticle(rect, appRect, {
        cls: 'fx-glow', x: pt.x, y: pt.y, size: 3 + Math.random() * 3,
        color: pick(PALETTES.moon),
        dx: (Math.random() - 0.5) * 14, dy: -(8 + Math.random() * 10),
        duration: 0.8 + Math.random() * 0.3,
      });
    },
    stop(block) { block.classList.remove('shape-moon'); },
  },

  // 日：全圆轮廓 + 橙红黄光晕
  sun: {
    start(block) { block.classList.add('shape-sun'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      for (let i = 0; i < 2; i++) {
        const ang = Math.random() * Math.PI * 2;
        spawnParticle(rect, appRect, {
          cls: 'fx-glow', x: cx, y: cy, size: 3 + Math.random() * 3,
          color: pick(PALETTES.sun),
          dx: Math.cos(ang) * 16, dy: Math.sin(ang) * 16,
          duration: 0.6 + Math.random() * 0.3,
        });
      }
    },
    stop(block) { block.classList.remove('shape-sun'); },
  },

  // 云：上半圆轮廓 + 向上白絮
  cloud: {
    start(block) { block.classList.add('shape-cloud'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      for (let i = 0; i < 2; i++) {
        const pt = edgePoint(rect, 'top');
        spawnParticle(rect, appRect, {
          cls: 'fx-fluff', x: pt.x, y: pt.y, size: 5 + Math.random() * 5,
          color: pick(PALETTES.cloud), radius: '50%',
          dx: (Math.random() - 0.5) * 10, dy: -(14 + Math.random() * 12),
          duration: 1.0 + Math.random() * 0.3,
        });
      }
    },
    stop(block) { block.classList.remove('shape-cloud'); },
  },

  // 气：风线横扫
  wind: {
    start() {},
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      for (let i = 0; i < 2; i++) {
        const y = rect.top + Math.random() * rect.height;
        const x = rect.left + rect.width / 2;
        spawnParticle(rect, appRect, {
          cls: 'fx-wind', x, y, size: [16 + Math.random() * 10, 1.5],
          color: pick(PALETTES.wind),
          dx: (Math.random() < 0.5 ? -1 : 1) * 14,
          duration: 0.8 + Math.random() * 0.3,
        });
      }
    },
    stop() {},
  },

  // 雨：细线垂直下落
  rain: {
    start() {},
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      for (let i = 0; i < 2; i++) {
        const x = rect.left + Math.random() * rect.width;
        spawnParticle(rect, appRect, {
          cls: 'fx-rain', x, y: rect.top, size: [1, 12 + Math.random() * 6],
          color: pick(PALETTES.rain),
          dy: rect.height + 10,
          duration: 0.6 + Math.random() * 0.2,
        });
      }
    },
    stop() {},
  },

  // 水：水滴落下
  waterdrop: {
    start() {},
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      for (let i = 0; i < 2; i++) {
        const pt = edgePoint(rect, 'bottom');
        spawnParticle(rect, appRect, {
          cls: 'fx-drop', x: pt.x, y: pt.y, size: 3 + Math.random() * 3,
          color: pick(PALETTES.waterdrop),
          radius: '50% 50% 50% 50% / 60% 60% 40% 40%',
          dx: (Math.random() - 0.5) * 6, dy: 20 + Math.random() * 16,
          duration: 0.5 + Math.random() * 0.25,
        });
      }
    },
    stop() {},
  },

  // 巛：水流右行
  waterflow: {
    start() {},
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      for (let i = 0; i < 2; i++) {
        const y = rect.top + Math.random() * rect.height;
        spawnParticle(rect, appRect, {
          cls: 'fx-flow', x: rect.left, y, size: [12 + Math.random() * 8, 1.5],
          color: pick(PALETTES.waterflow),
          dx: rect.width + 10,
          duration: 0.7 + Math.random() * 0.2,
        });
      }
    },
    stop() {},
  },

  // 结冰：冰晶闪烁
  frost: {
    start() {},
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      for (let i = 0; i < 2; i++) {
        const pt = edgePoint(rect, randomSide());
        spawnParticle(rect, appRect, {
          cls: 'fx-ice', x: pt.x, y: pt.y, size: 3 + Math.random() * 3,
          color: pick(PALETTES.frost),
          rot: 45,
          duration: 0.9 + Math.random() * 0.3,
        });
      }
    },
    stop() {},
  },

  // 明：光晕向四周柔和发散
  halo: {
    start() {},
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      for (let i = 0; i < 2; i++) {
        const ang = Math.random() * Math.PI * 2;
        spawnParticle(rect, appRect, {
          cls: 'fx-glow', x: cx, y: cy, size: 3 + Math.random() * 3,
          color: pick(PALETTES.halo),
          dx: Math.cos(ang) * 22, dy: Math.sin(ang) * 22,
          duration: 0.7 + Math.random() * 0.3,
        });
      }
    },
    stop() {},
  },

  // 炎：火焰朝四周爆发冒出
  burstflame: {
    start() {},
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      for (let i = 0; i < 2; i++) {
        const ang = Math.random() * Math.PI * 2;
        const d = 14 + Math.random() * 14;
        spawnParticle(rect, appRect, {
          cls: 'fx-flame', x: cx, y: cy, size: 4 + Math.random() * 4,
          color: pick(PALETTES.burstflame),
          dx: Math.cos(ang) * d, dy: Math.sin(ang) * d,
          duration: 0.45 + Math.random() * 0.25,
        });
      }
    },
    stop() {},
  },

  // 凵：上边框开口（缺口），左右下保留；顶部浮起深色小块模拟缺口出现
  kan: {
    start(block) { block.classList.add('shape-kan'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      if (Math.random() < 0.4) {
        const pt = edgePoint(rect, 'top');
        spawnParticle(rect, appRect, {
          cls: 'fx-notch', x: pt.x, y: pt.y, size: [rect.width * 0.7, 4],
          duration: 0.7,
        });
      }
    },
    stop(block) { block.classList.remove('shape-kan'); },
  },

  // 土：土色单三角形
  tri1: {
    start(block) { block.classList.add('shape-tri1'); },
    update() {},
    stop(block) { block.classList.remove('shape-tri1'); },
  },

  // 𠂤：土色两个拼接三角形（菱形）
  tri2: {
    start(block) { block.classList.add('shape-tri2'); },
    update() {},
    stop(block) { block.classList.remove('shape-tri2'); },
  },

  // 山：土色三个拼接三角形（山峰）
  tri3: {
    start(block) { block.classList.add('shape-tri3'); },
    update() {},
    stop(block) { block.classList.remove('shape-tri3'); },
  },

  // 厂：右、下边框消失，偶尔小石头从上边框掉下
  chang: {
    start(block) { block.classList.add('shape-chang'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      if (Math.random() < 0.5) {
        const pt = edgePoint(rect, 'top');
        spawnParticle(rect, appRect, {
          cls: 'fx-drop', x: pt.x, y: pt.y, size: 2 + Math.random() * 2,
          color: pick(PALETTES.stone),
          dx: (Math.random() - 0.5) * 6, dy: 18 + Math.random() * 14,
          duration: 0.5 + Math.random() * 0.25,
        });
      }
    },
    stop(block) { block.classList.remove('shape-chang'); },
  },

  // 石：灰色六边形，边缘闪动灰色细短线
  hex: {
    start(block) { block.classList.add('shape-hex'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const pt = edgePoint(rect, randomSide());
      spawnParticle(rect, appRect, {
        cls: 'fx-flow', x: pt.x, y: pt.y, size: [10, 1],
        color: pick(PALETTES.stone),
        dx: (Math.random() - 0.5) * 12,
        duration: 0.35 + Math.random() * 0.2,
      });
    },
    stop(block) { block.classList.remove('shape-hex'); },
  },

  // 玉：玉绿色边框，微微绿光浮现
  jade: {
    start(block) { block.classList.add('shape-jade'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const pt = edgePoint(rect, randomSide());
      spawnParticle(rect, appRect, {
        cls: 'fx-glow', x: pt.x, y: pt.y, size: 2 + Math.random() * 2,
        color: pick(PALETTES.jade),
        dx: (Math.random() - 0.5) * 12, dy: -(6 + Math.random() * 8),
        duration: 0.8 + Math.random() * 0.3,
      });
    },
    stop(block) { block.classList.remove('shape-jade'); },
  },

  // 金：金色边框，边缘金色光点浮现（不用光线）
  gold: {
    start(block) { block.classList.add('shape-gold'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const pt = edgePoint(rect, randomSide());
      spawnParticle(rect, appRect, {
        cls: 'fx-glow', x: pt.x, y: pt.y, size: 2 + Math.random() * 2,
        color: pick(PALETTES.goldfx),
        dx: (Math.random() - 0.5) * 10, dy: -(6 + Math.random() * 8),
        duration: 0.6 + Math.random() * 0.2,
      });
    },
    stop(block) { block.classList.remove('shape-gold'); },
  },

  // 贝：粉色开口向下扇贝
  shell: {
    start(block) { block.classList.add('shape-shell'); },
    update() {},
    stop(block) { block.classList.remove('shape-shell'); },
  },

  // 𡉅：海螺壳轮廓，底部声音波纹向外扩散
  nautilus: {
    start(block) { block.classList.add('shape-nautilus'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      spawnParticle(rect, appRect, {
        cls: 'fx-ripple', x: cx, y: rect.bottom, size: [10, 10],
        duration: 0.9,
      });
    },
    stop(block) { block.classList.remove('shape-nautilus'); },
  },

  // 70 虫：上下半圆胶囊，顶部两只闪动小黑点（眼睛）
  bug: {
    start(block) {
      block.classList.add('shape-bug');
      mountPart(block, 'bug-eye', 'left:7px;top:6px;');
      mountPart(block, 'bug-eye', 'right:7px;top:6px;');
    },
    update() {},
    stop(block) { block.classList.remove('shape-bug'); clearParts(block); },
  },

  // 71 牛：顶部一对牛角，反复顶起 / 降下
  ox: {
    start(block) {
      block.classList.add('shape-ox');
      mountPart(block, 'ox-horn', 'left:3px;top:-6px;');
      mountPart(block, 'ox-horn ox-horn-r', 'right:3px;top:-6px;');
    },
    update() {},
    stop(block) { block.classList.remove('shape-ox'); clearParts(block); },
  },

  // 72 龙：龙头在上、龙尾在下，左右各两支龙爪摆动
  dragon: {
    start(block) {
      block.classList.add('shape-dragon');
      mountPart(block, 'dg-head', '');
      mountPart(block, 'dg-tail', '');
      mountPart(block, 'dg-claw', 'left:-5px;top:10px;');
      mountPart(block, 'dg-claw', 'left:-5px;top:28px;');
      mountPart(block, 'dg-claw dg-claw-r', 'right:-5px;top:10px;');
      mountPart(block, 'dg-claw dg-claw-r', 'right:-5px;top:28px;');
    },
    update() {},
    stop(block) { block.classList.remove('shape-dragon'); clearParts(block); },
  },

  // 73 马：右上角连通 L 形马鬃，下方马尾摆动
  horse: {
    start(block) {
      block.classList.add('shape-horse');
      mountPart(block, 'hs-mane', '');
      mountPart(block, 'hs-tail', '');
    },
    update() {},
    stop(block) { block.classList.remove('shape-horse'); clearParts(block); },
  },

  // 74 羊：顶部一对盘状羊角，反复顶起 / 降下
  sheep: {
    start(block) {
      block.classList.add('shape-sheep');
      mountPart(block, 'shp-horn', 'left:3px;top:-6px;');
      mountPart(block, 'shp-horn shp-horn-r', 'right:3px;top:-6px;');
    },
    update() {},
    stop(block) { block.classList.remove('shape-sheep'); clearParts(block); },
  },

  // 75 鸟：左右一对翅膀扇动
  bird: {
    start(block) {
      block.classList.add('shape-bird');
      mountPart(block, 'bd-wing', 'left:-9px;top:12px;');
      mountPart(block, 'bd-wing bd-wing-r', 'right:-9px;top:12px;');
    },
    update() {},
    stop(block) { block.classList.remove('shape-bird'); clearParts(block); },
  },

  // 76 犭：顶部突出舌头的狗嘴，反复顶起 / 降下
  dog: {
    start(block) {
      block.classList.add('shape-dog');
      mountPart(block, 'dg-mouth', '');
      mountPart(block, 'dg-tongue', '');
    },
    update() {},
    stop(block) { block.classList.remove('shape-dog'); clearParts(block); },
  },

  // 77 𫧇：下方四只兽腿跑动
  beast: {
    start(block) {
      block.classList.add('shape-beast');
      mountPart(block, 'bs-leg', 'left:4px;bottom:-7px;');
      mountPart(block, 'bs-leg bs-leg-2', 'left:11px;bottom:-7px;');
      mountPart(block, 'bs-leg bs-leg-3', 'right:11px;bottom:-7px;');
      mountPart(block, 'bs-leg bs-leg-4', 'right:4px;bottom:-7px;');
    },
    update() {},
    stop(block) { block.classList.remove('shape-beast'); clearParts(block); },
  },

  // 78 甲：六角菱状，表面高亮闪动
  armor: {
    start(block) {
      block.classList.add('shape-armor');
      mountPart(block, 'ar-flash', '');
    },
    update() {},
    stop(block) { block.classList.remove('shape-armor'); clearParts(block); },
  },

  // 79 习：周围白色羽毛飘落
  feather: {
    start(block) { block.classList.add('shape-feather'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const side = Math.random() < 0.5 ? 'left' : 'right';
      const pt = edgePoint(rect, side);
      spawnParticle(rect, appRect, {
        cls: 'fx-feather', x: pt.x, y: rect.top + Math.random() * rect.height * 0.4,
        size: [6, 9],
        color: pick(PALETTES.feather),
        dx: (Math.random() - 0.5) * 16, dy: 18 + Math.random() * 12,
        duration: 1.4 + Math.random() * 0.5,
      });
    },
    stop(block) { block.classList.remove('shape-feather'); },
  },

  // 80 𠂆：同 55 厂缺口，橙黄色；落下红色点状
  factory: {
    start(block) { block.classList.add('shape-factory'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      if (Math.random() < 0.5) {
        const pt = edgePoint(rect, 'top');
        spawnParticle(rect, appRect, {
          cls: 'fx-drop', x: pt.x, y: pt.y, size: 2 + Math.random() * 2,
          color: pick(PALETTES.reddot),
          dx: (Math.random() - 0.5) * 6, dy: 18 + Math.random() * 14,
          duration: 0.5 + Math.random() * 0.25,
        });
      }
    },
    stop(block) { block.classList.remove('shape-factory'); },
  },

  // 16 目：上方一只大眼睛眨动（黑圆里有白眼）
  eye: {
    start(block) { mountPart(block, 'eye-ball', ''); },
    update() {},
    stop(block) { clearParts(block); },
  },

  // 17 耳：双半圆耳朵，声波从耳朵上方缓慢进入耳内
  ear: {
    start(block) { mountPart(block, 'ear', ''); mountPart(block, 'ear-lobe', ''); },
    update(block) {
      if (Math.random() > 0.45) return;          // 降低发射频率
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      spawnParticle(rect, appRect, {
        cls: 'fx-wave fx-wave-slow', x: cx, y: rect.top - 15, size: [11, 11],
        color: pick(PALETTES.waveblue), dx: 0, dy: 15,
        duration: 2.0,
      });
    },
    stop(block) { clearParts(block); },
  },

  // 18 口：张嘴在大嘴上（向下含舌头），声波从嘴里缓慢朝上发出
  mouth: {
    start(block) { mountPart(block, 'org-mouth', ''); },
    update(block) {
      if (Math.random() > 0.45) return;
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const my = rect.top + 5;                   // 嘴的位置（方块顶部内侧）
      spawnParticle(rect, appRect, {
        cls: 'fx-wave fx-wave-slow', x: cx, y: my, size: [10, 10],
        color: pick(PALETTES.waveblue), dx: (Math.random() - 0.5) * 5, dy: -18,
        duration: 2.0,
      });
    },
    stop(block) { clearParts(block); },
  },

  // 19 舌：上方大舌头摆动
  tongue2: {
    start(block) { mountPart(block, 'tongue-big', ''); },
    update() {},
    stop(block) { clearParts(block); },
  },

  // 20 自：尖头朝下的圆角三角鼻子，两个鼻孔向上出气
  nose: {
    start(block) { mountPart(block, 'nose', ''); },
    update(block) {
      if (Math.random() > 0.5) return;
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const off = Math.random() < 0.5 ? -3 : 3;  // 两个鼻孔交替
      spawnParticle(rect, appRect, {
        cls: 'fx-puff', x: cx + off, y: rect.top - 2, size: 3 + Math.random() * 2,
        color: '#ffffff',
        dx: off * 0.6, dy: -9 - Math.random() * 4,
        duration: 0.9,
      });
    },
    stop(block) { clearParts(block); },
  },

  // 21 彡：上方头发飘动
  hair: {
    start(block) {
      mountPart(block, 'hair-strand', 'left:5px;');
      mountPart(block, 'hair-strand', 'left:11px;');
      mountPart(block, 'hair-strand', 'left:17px;');
    },
    update() {},
    stop(block) { clearParts(block); },
  },

  // 22 囟：方块上部变半圆，大脑位于方块上部并由小变大
  brain: {
    start(block) {
      block.classList.add('shape-brain');
      mountPart(block, 'brain', '');
    },
    update() {},
    stop(block) { block.classList.remove('shape-brain'); clearParts(block); },
  },

  // 23 臼：内陷
  socket: {
    start(block) { block.classList.add('shape-socket'); },
    update() {},
    stop(block) { block.classList.remove('shape-socket'); },
  },

  // 24 亾：方块上方一颗带牙根的牙齿
  teeth: {
    start(block) { mountPart(block, 'tooth', ''); },
    update() {},
    stop(block) { clearParts(block); },
  },

  // =====================================================================
  // 「人」区域 1–15：肤色形体 + 手足
  // =====================================================================

  // 1 己：椭圆肤色边框
  skinEll: shapeEffect('shape-skin-ell'),

  // 1 己：椭圆压扁成正圆再弹回
  skinEllPulse: shapeEffect('shape-skin-ell shape-pulse'),

  // 2 子：顶部两根晃动短毛 + 左右边框肤色手挥动
  child: shapeEffect('shape-skin-rect', [
    ['sk-hair-short', 'left:9px;top:-7px;'],
    ['sk-hair-short', 'left:15px;top:-7px;animation-delay:.28s;'],
    ['sk-hand sk-wave', 'left:-8px;top:15px;transform-origin:right center;'],
    ['sk-hand sk-wave', 'right:-8px;top:15px;transform-origin:left center;animation-delay:.4s;'],
  ]),

  // 3 儿：底部左侧紧贴两只手、右侧紧贴两只脚，交替爬行（手脚一眼能分开）
  crawl: shapeEffect('shape-skin-rect', [
    ['sk-hand sk-crawl', 'left:-3px;bottom:-7px;width:6px;height:8px;',
      '<i style="position:absolute;left:1px;top:-2px;width:1px;height:3px;background:#d9a08a;border-radius:1px"></i>'
      + '<i style="position:absolute;left:3px;top:-2.5px;width:1px;height:3px;background:#d9a08a;border-radius:1px"></i>'],
    ['sk-hand sk-crawl', 'left:4px;bottom:-8px;width:6px;height:8px;animation-delay:.4s;',
      '<i style="position:absolute;left:1px;top:-2px;width:1px;height:3px;background:#d9a08a;border-radius:1px"></i>'
      + '<i style="position:absolute;left:3px;top:-2.5px;width:1px;height:3px;background:#d9a08a;border-radius:1px"></i>'],
    ['sk-foot sk-crawl', 'right:4px;bottom:-6px;width:7px;animation-delay:.2s;'],
    ['sk-foot sk-crawl', 'right:-3px;bottom:-6px;width:7px;animation-delay:.6s;'],
  ]),

  // 4 人：圆角三角形边框，底部两只脚交替抬起（站起来）
  stand: shapeEffect('shape-skin-tri', [
    ['sk-foot sk-stand', 'left:4px;bottom:-5px;'],
    ['sk-foot sk-stand', 'right:4px;bottom:-5px;animation-delay:.5s;'],
  ]),

  // 5 亻：肤色圆角三角形边框
  triSkin: shapeEffect('shape-skin-tri'),

  // 6 大：三角框，左右手 + 底部两只脚同时展开（无错拍）
  reach: shapeEffect('shape-skin-tri', [
    ['sk-hand sk-stretch-x', 'left:4px;top:19px;transform-origin:right center;'],
    ['sk-hand sk-stretch-x', 'right:4px;top:19px;transform-origin:left center;'],
    ['sk-foot sk-stretch-y', 'left:4px;bottom:-5px;transform-origin:top center;'],
    ['sk-foot sk-stretch-y', 'right:4px;bottom:-5px;transform-origin:top center;'],
  ]),

  // 7 亣：三角框，双脚不动，双手不断上下晃动
  handsShake: shapeEffect('shape-skin-tri', [
    ['sk-foot', 'left:4px;bottom:-5px;'],
    ['sk-foot', 'right:4px;bottom:-5px;'],
    ['sk-hand sk-bob', 'left:4px;top:18px;'],
    ['sk-hand sk-bob', 'right:4px;top:18px;animation-delay:.35s;'],
  ]),

  // 8 夭：肤色椭圆边框，四肢不断扭动
  ovalTwist: shapeEffect('shape-skin-ell', [
    ['sk-hand sk-twist', 'left:-7px;top:13px;'],
    ['sk-hand sk-twist', 'right:-7px;top:13px;animation-delay:.5s;'],
    ['sk-foot sk-twist', 'left:3px;bottom:-4px;'],
    ['sk-foot sk-twist', 'right:3px;bottom:-4px;animation-delay:.5s;'],
  ]),

  // 9 小：三角框，两只手同时伸出、同时缩小消失
  handsFade: shapeEffect('shape-skin-tri', [
    ['sk-hand sk-shrink', 'left:4px;top:19px;'],
    ['sk-hand sk-shrink', 'right:4px;top:19px;'],
  ]),

  // 10 尸：同 55 厂 的右下缺口，肉色边框，不掉小石头
  skinNotch: shapeEffect('shape-skin-notch'),

  // 11 厶：肉色圆角三角形边框
  triFlesh: shapeEffect('shape-skin-tri shape-flesh'),

  // 12 / 13 㔾 / 勹𠂉：椭圆肤色
  ovalFlesh: shapeEffect('shape-skin-ell shape-flesh'),

  // 14 耂：三角框 + 顶部晃动的白色毛发
  whiteHair: shapeEffect('shape-skin-tri no-edge', [
    ['sk-hair-white', 'left:10px;top:-8px;'],
    ['sk-hair-white', 'left:14px;top:-9px;animation-delay:.2s;'],
    ['sk-hair-white', 'left:18px;top:-8px;animation-delay:.4s;'],
  ]),

  // 15 女：肉色沙漏型边框
  hourglass: shapeEffect('shape-skin-hg shape-flesh no-edge'),

  // =====================================================================
  // 「身」区域 25–39：手 / 足 / 心 / 骨 / 肉
  // =====================================================================

  // 25 手：顶部一只五指晃动的掌
  hand5: shapeEffect('shape-skin-rect', [
    ['sk-hand5', 'left:8px;top:-16px;',
      '<i class="palm"></i>'
      + '<i class="sk-finger" style="left:1px;height:6px"></i>'
      + '<i class="sk-finger" style="left:3.6px;height:8px"></i>'
      + '<i class="sk-finger" style="left:6.2px;height:8.5px"></i>'
      + '<i class="sk-finger" style="left:8.8px;height:7.5px"></i>'
      + '<i class="sk-finger" style="left:11.4px;height:6px"></i>'],
  ]),

  // 26 龵：顶部朝右的手掌
  palmRight: shapeEffect('shape-skin-rect', [
    ['sk-hand-r', 'left:11px;top:-12px;',
      '<i class="palm"></i>'
      + '<i class="sk-finger" style="top:1px;width:9px"></i>'
      + '<i class="sk-finger" style="top:4px;width:11px"></i>'
      + '<i class="sk-finger" style="top:7px;width:10px"></i>'
      + '<i class="sk-finger" style="top:10px;width:8px"></i>'],
  ]),

  // 27 又：顶部一只朝左的手掌（26 龵 的镜像）
  handStick: shapeEffect('shape-skin-rect', [
    ['sk-hand-r', 'left:9px;top:-12px;scale:-1 1;',
      '<i class="palm"></i>'
      + '<i class="sk-finger" style="top:1px;width:9px"></i>'
      + '<i class="sk-finger" style="top:4px;width:11px"></i>'
      + '<i class="sk-finger" style="top:7px;width:10px"></i>'
      + '<i class="sk-finger" style="top:10px;width:8px"></i>'],
  ]),

  // 28 乆：三角框 + 底部两只脚，左上角气体向外发散
  footGas: {
    start(block) {
      block.classList.add('shape-skin-tri');
      mountPart(block, 'sk-foot sk-stand', 'left:4px;bottom:-5px;');
      mountPart(block, 'sk-foot sk-stand', 'right:4px;bottom:-5px;animation-delay:.5s;');
    },
    update(block) {
      if (Math.random() > 0.34) return;
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      spawnParticle(rect, appRect, {
        cls: 'fx-fluff', x: rect.left + 2, y: rect.top + 5,
        size: 4 + Math.random() * 3,
        color: '#eceff1',
        dx: -(9 + Math.random() * 12), dy: -(8 + Math.random() * 10),
        duration: 1.2,
      });
    },
    stop(block) { block.classList.remove('shape-skin-tri'); clearParts(block); },
  },

  // 29 彐：左边框向左展开的拳头（从右往左伸展）
  fistRight: shapeEffect('shape-skin-rect', [
    ['sk-hand sk-fist sk-extend-l', 'left:-3px;top:18px;scale:-1 1;',
      '<i style="position:absolute;left:1px;top:2px;width:1.2px;height:5px;background:#c98a72;border-radius:1px"></i>'
      + '<i style="position:absolute;left:3px;top:1.5px;width:1.2px;height:6px;background:#c98a72;border-radius:1px"></i>'
      + '<i style="position:absolute;left:5px;top:2px;width:1.2px;height:5px;background:#c98a72;border-radius:1px"></i>'],
  ]),

  // 30 爪：下边框朝下展开的五指掌（同 25 手，但翻转向下）
  grabDown: shapeEffect('shape-skin-rect', [
    ['sk-hand5', 'left:8px;bottom:-19px;scale:1 -1;',
      '<i class="palm"></i>'
      + '<i class="sk-finger" style="left:1px;height:6px"></i>'
      + '<i class="sk-finger" style="left:3.6px;height:8px"></i>'
      + '<i class="sk-finger" style="left:6.2px;height:8.5px"></i>'
      + '<i class="sk-finger" style="left:8.8px;height:7.5px"></i>'
      + '<i class="sk-finger" style="left:11.4px;height:6px"></i>'],
  ]),

  // 31 寸：左边框向左伸出捏合的手
  pinchLeft: shapeEffect('shape-skin-rect', [
    ['sk-hand sk-reach-l', 'left:-8px;top:19px;width:6px;height:7px;border-radius:50% 50% 50% 50% / 60% 60% 40% 40%;transform-origin:right center;',
      '<i style="position:absolute;left:-2px;top:0.5px;width:3px;height:1.4px;background:#d9a08a;border-radius:2px"></i>'
      + '<i style="position:absolute;left:-2px;top:4.5px;width:3px;height:1.4px;background:#d9a08a;border-radius:2px"></i>'],
  ]),

  // 32 廾：上边框两只手同时向上拉伸、抬起
  liftHands: shapeEffect('shape-skin-rect', [
    ['sk-hand sk-up', 'left:5px;top:-9px;'],
    ['sk-hand sk-up', 'right:5px;top:-9px;'],
  ]),

  // 33 止：上边框伸出 5 个脚趾头
  toesTop: shapeEffect('shape-skin-rect', [
    ['sk-toe', 'left:4px;top:-4px;'],
    ['sk-toe', 'left:9px;top:-5px;animation-delay:.15s;'],
    ['sk-toe', 'left:14px;top:-5px;animation-delay:.3s;'],
    ['sk-toe', 'left:19px;top:-4px;animation-delay:.45s;'],
    ['sk-toe', 'left:23px;top:-3px;animation-delay:.6s;'],
  ]),

  // 34 𰆊：下边框出现一个脚印
  footprint: shapeEffect('shape-skin-rect', [
    ['sk-print', 'left:8px;bottom:-10px;',
      '<i class="sole"></i>'
      + '<i class="toe" style="left:2px;top:3px"></i>'
      + '<i class="toe" style="left:5.5px;top:1px"></i>'
      + '<i class="toe" style="left:9px;top:2px"></i>'
      + '<i class="toe" style="left:11.5px;top:4.5px"></i>'
      + '<i class="toe" style="left:1px;top:6px"></i>'],
  ]),

  // 35 夊：下边框伸出 5 个脚趾头
  toesBottom: shapeEffect('shape-skin-rect', [
    ['sk-toe', 'left:4px;bottom:-4px;'],
    ['sk-toe', 'left:9px;bottom:-5px;animation-delay:.15s;'],
    ['sk-toe', 'left:14px;bottom:-5px;animation-delay:.3s;'],
    ['sk-toe', 'left:19px;bottom:-4px;animation-delay:.45s;'],
    ['sk-toe', 'left:23px;bottom:-3px;animation-delay:.6s;'],
  ]),

  // 36 乃：两个拼合的圆，从右边框向右喷射白色乳汁
  twoCircles: {
    start(block) { block.classList.add('shape-two-circ'); },
    update(block) {
      if (Math.random() > 0.38) return;
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      spawnParticle(rect, appRect, {
        cls: 'fx-rain',
        x: rect.right - 2,
        y: rect.top + rect.height * (0.22 + Math.random() * 0.56),
        size: [8, 1.5],
        color: '#ffffff',
        dx: 12 + Math.random() * 10, dy: 0,
        duration: 0.5,
      });
    },
    stop(block) { block.classList.remove('shape-two-circ'); },
  },

  // 37 心：心形暗红粗边框，像心跳一样搏动
  heartbeat: shapeEffect('shape-heart'),

  // 38 冎：骨头形状（泛光已去掉）
  bone: shapeEffect('shape-bone', [
    ['bone-knob', 'left:5px;top:1px;'],
    ['bone-knob', 'right:5px;top:1px;'],
    ['bone-knob', 'left:5px;bottom:1px;'],
    ['bone-knob', 'right:5px;bottom:1px;'],
  ]),

  // 39 肉：月 的半圆框，淡红粗边框，偶尔有血往下滴
  fleshmoon: {
    start(block) { block.classList.add('shape-halfmoon'); },
    update(block) {
      if (Math.random() > 0.12) return;
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      spawnParticle(rect, appRect, {
        cls: 'fx-drop',
        x: rect.left + rect.width * (0.35 + Math.random() * 0.5),
        y: rect.bottom - 2,
        size: 2 + Math.random() * 1.6,
        color: '#c0392b',
        dx: (Math.random() - 0.5) * 3, dy: 16 + Math.random() * 12,
        duration: 1.5 + Math.random() * 0.6,
      });
    },
    stop(block) { block.classList.remove('shape-halfmoon'); },
  },

  // =====================================================================
  // 「卉」61–69：草木枝苗
  // =====================================================================

  // 61 不：偏黄的黄绿椭圆框，顶端一根黄绿粗短线
  sprout: shapeEffect('shape-g-ell sx-2 sx-ygreen', [
    ['g-sprout-tick', 'left:11px;top:-5px;'],
  ]),

  // 62 生：黄绿粗框，顶部小苗左右各两片叶（共四片）
  seedling: shapeEffect('shape-rect-thick sx-lime', [
    ['g-seedling', 'left:8px;top:-14px;',
      '<i class="stem"></i>'
      + '<i class="leaf" style="left:-3px;top:-1px;transform-origin:right center;"></i>'
      + '<i class="leaf" style="left:-1px;top:8px;transform-origin:right center;animation-delay:.25s;"></i>'
      + '<i class="leaf leaf-r" style="left:9px;top:2px;transform-origin:left center;"></i>'
      + '<i class="leaf leaf-r" style="left:8px;top:11px;transform-origin:left center;animation-delay:.25s;"></i>'],
  ]),

  // 63 艹：绿色粗框，顶部草摇摆
  grass: shapeEffect('shape-rect-thick sx-green', [
    ['g-grass', 'left:6px;top:-12px;',
      '<i style="left:2px;height:11px"></i>'
      + '<i style="left:7px;height:13px;animation-delay:.2s"></i>'
      + '<i style="left:12px;height:10px;animation-delay:.4s"></i>'],
  ]),

  // 64 木：木头色粗框，顶部树枝摇摆，枝上长出绿色树叶
  branch: shapeEffect('shape-rect-thick sx-wood', [
    ['g-branch', 'left:5px;top:-13px;',
      '<i style="left:9px;bottom:0;width:2px;height:13px"></i>'
      + '<i style="left:2px;bottom:4px;width:8px;height:1.8px;transform:rotate(-42deg)"></i>'
      + '<i style="left:9px;bottom:10px;width:7px;height:1.8px;transform:rotate(18deg)"></i>'],
    ['g-leafy', 'left:1px;top:-15px;',
      '<i style="left:2px;top:4px;transform:rotate(-28deg);"></i>'
      + '<i style="left:8px;top:0;transform:rotate(14deg);animation-delay:.4s;"></i>'
      + '<i style="left:15px;top:5px;transform:rotate(28deg);animation-delay:.8s;"></i>'
      + '<i style="left:11px;top:10px;transform:rotate(-8deg);animation-delay:1.2s;"></i>'],
  ]),

  // 65 片：朝右的半椭圆，木色粗框
  halfR: shapeEffect('shape-halfR sx-2 sx-wood'),

  // 66 干：木头色粗框，顶部树枝伸展
  branchStretch: shapeEffect('shape-rect-thick sx-wood', [
    ['g-branch-stretch', 'left:5px;top:-13px;',
      '<i style="left:9px;bottom:0;width:2px;height:13px"></i>'
      + '<i style="left:2px;bottom:3px;width:9px;height:1.8px;transform:rotate(-46deg)"></i>'
      + '<i style="left:9px;bottom:9px;width:8px;height:1.8px;transform:rotate(22deg)"></i>'],
  ]),

  // 67 禾：麦黄色粗框，顶部麦穗晃动
  wheat: shapeEffect('shape-rect-thick sx-wheat', [
    ['g-wheat', 'left:10px;top:-16px;',
      '<i class="stem"></i>'
      + '<i style="left:1px;top:2px;width:3px;height:4px"></i>'
      + '<i style="left:6px;top:4px;width:3px;height:4px"></i>'
      + '<i style="left:1px;top:7px;width:3px;height:4px"></i>'
      + '<i style="left:6px;top:9px;width:3px;height:4px"></i>'],
  ]),

  // 68 米：椭圆框，周围米色米粒散落
  riceGrain: {
    start(block) { block.classList.add('shape-g-ell', 'sx-2', 'sx-millet'); },
    update(block) {
      if (Math.random() > 0.42) return;
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const pt = edgePoint(rect, randomSide());
      spawnParticle(rect, appRect, {
        cls: 'fx-drop', x: pt.x, y: pt.y,
        size: 2 + Math.random() * 1.6,
        color: pick(['#e0cda0', '#efe0bd', '#d8c191']),
        radius: '50%',
        dx: (Math.random() - 0.5) * 10, dy: 10 + Math.random() * 12,
        duration: 0.9,
      });
    },
    stop(block) { block.classList.remove('shape-g-ell', 'sx-2', 'sx-millet'); },
  },

  // 69 个：竹青色粗框，顶部竹子伸展，周围竹叶飘散
  bamboo: {
    start(block) {
      block.classList.add('shape-rect-thick', 'sx-bamboo');
      const bam = mountPart(block, 'g-bamboo', 'left:5px;top:-15px;');
      bam.innerHTML = '<i class="pole" style="left:3px;bottom:0;height:15px"></i>'
        + '<i class="pole" style="left:11px;bottom:0;height:12px;transform:rotate(6deg)"></i>'
        + '<i class="leaf" style="left:5px;top:1px;transform:rotate(-24deg)"></i>'
        + '<i class="leaf" style="left:11px;top:4px;transform:rotate(18deg)"></i>';
    },
    update(block) {
      if (Math.random() > 0.4) return;
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const pt = edgePoint(rect, randomSide());
      spawnParticle(rect, appRect, {
        cls: 'fx-leaf', x: pt.x, y: pt.y,
        size: [7, 3],
        color: pick(['#4f9d76', '#5fae86', '#3f8a64']),
        dx: (Math.random() - 0.5) * 18, dy: 16 + Math.random() * 10,
        rot: 160 + Math.random() * 140,
        duration: 1.7,
      });
    },
    stop(block) { block.classList.remove('shape-rect-thick', 'sx-bamboo'); clearParts(block); },
  },

  // =====================================================================
  // 「衣」81–88 / 「食」89–98：器物与织物
  // =====================================================================

  // 81 廿：驼色粗框，四角有线拉伸
  cornerLine: shapeEffect('shape-rect-thick sx-tan', [
    ['g-corner-line', 'left:2px;top:-9px;'],
    ['g-corner-line', 'right:2px;top:-9px;animation-delay:.4s;'],
    ['g-corner-line', 'left:2px;bottom:-9px;transform-origin:top center;animation-delay:.2s;'],
    ['g-corner-line', 'right:2px;bottom:-9px;transform-origin:top center;animation-delay:.6s;'],
  ]),

  // 82 幺：椭圆框，散乱白色细丝绕转
  silkThin: shapeEffect('shape-g-ell sx-2 sx-pale', [
    ['orbit orbit-thin', '',
      '<i style="right:-12px;top:6%;width:14px;height:1.6px"></i>'
      + '<i style="left:-13px;top:48%;width:15px;height:1.6px"></i>'
      + '<i style="right:-11px;bottom:12%;width:13px;height:1.6px"></i>'
      + '<i style="left:-10px;top:18%;width:11px;height:1.6px;transform:rotate(64deg)"></i>'],
  ]),

  // 83 乚：椭圆框，一条粗白线绕转
  silkThick: shapeEffect('shape-g-ell sx-2 sx-pale', [
    ['orbit orbit-thick', '', '<i style="right:-15px;top:46%;width:17px"></i>'],
  ]),

  // 84 𰀁：椭圆框，边框本身不断旋转
  spinFrame: shapeEffect('shape-spin sx-2 sx-pale'),

  // 85 巾：米色加粗圆角三角
  creamTri: shapeEffect('shape-tri-r sx-2 sx-cream'),

  // 86 衣：米色加粗圆角梯形
  creamTrap: shapeEffect('shape-trap sx-2 sx-cream'),

  // 87 冖：米色加粗朝上半圆，顶部有个晃动小圆球（像帽子）
  capBall: shapeEffect('shape-hup sx-2 sx-cream', [
    ['g-ball', 'left:9.5px;top:-13px;width:11px;height:11px;'],
  ]),

  // 88 千：下方绳子从乱晃变成紧绷
  rope: shapeEffect('shape-rect-thick sx-cream', [
    ['g-rope', 'left:14px;top:44px;'],
  ]),

  // 89 力：石灰色粗框，底部不断往上飘土粒
  blade: {
    start(block) { block.classList.add('shape-rect-thick', 'sx-grey'); },
    update(block) {
      if (Math.random() > 0.55) return;
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      spawnParticle(rect, appRect, {
        cls: 'fx-drop',
        x: rect.left + 3 + Math.random() * (rect.width - 6),
        y: rect.bottom - 1,
        size: 1.2 + Math.random() * 1.8,
        color: pick(['#b08a5a', '#8a6a44', '#c9a46a']),
        radius: '35%',
        dx: (Math.random() - 0.5) * 7,
        dy: -(10 + Math.random() * 12),
        duration: 1.3 + Math.random() * 0.5,
      });
    },
    stop(block) { block.classList.remove('shape-rect-thick', 'sx-grey'); },
  },

  // 90 田：黄土色粗框，顶端许多黄色稻穗冒出
  riceEars: shapeEffect('shape-rect-thick sx-earth', [
    ['g-rice', 'left:4px;top:-12px;',
      '<i style="left:0;height:10px"></i>'
      + '<i style="left:4px;height:12px;animation-delay:.15s"></i>'
      + '<i style="left:8px;height:13px;animation-delay:.3s"></i>'
      + '<i style="left:12px;height:12px;animation-delay:.45s"></i>'
      + '<i style="left:16px;height:10px;animation-delay:.6s"></i>'],
  ]),

  // 91 用：底部黑色遮挡块表示挖空，木色加粗，底部滴落水滴
  carveBottom: {
    start(block) {
      block.classList.add('shape-rect-thick', 'carve-b', 'sx-wood');
      mountPart(block, 'occ occ-bottom', '');
    },
    update(block) {
      if (Math.random() > 0.28) return;
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      spawnParticle(rect, appRect, {
        cls: 'fx-drop', x: rect.left + rect.width * 0.3, y: rect.bottom - 2,
        size: 2.2, color: '#7fb8d8',
        dx: 0, dy: 14 + Math.random() * 8,
        duration: 0.9,
      });
    },
    stop(block) { block.classList.remove('shape-rect-thick', 'carve-b', 'sx-wood'); clearParts(block); },
  },

  // 92 勺：左部黑色遮挡块表示左下挖空，木色加粗
  carveLeft: shapeEffect('shape-rect-thick sx-wood', [
    ['occ occ-left', ''],
  ]),

  // 93 匕：右上部黑色遮挡块表示右上挖空，木色加粗
  carveTR: shapeEffect('shape-rect-thick sx-wood', [
    ['occ occ-tr', ''],
  ]),

  // 94 午：石灰色加粗，下方轻微震动
  quake: shapeEffect('shape-rect-thick sx-grey shape-quake'),

  // 95 凡：椭圆框，有内陷感
  insetEll: shapeEffect('shape-g-ell shape-inset sx-2 sx-grey'),

  // 96 皿：碗型边框
  bowl: shapeEffect('shape-bowl sx-2 sx-tan'),

  // 97 𠮛：酒坛 / 水瓶形状
  jar: shapeEffect('shape-jar sx-2 sx-wood'),

  // 98 𠆢：朝上的半圆框，顶部圆把手
  archKnob: shapeEffect('shape-hup shape-half-h sx-2 sx-wood', [
    ['g-ball', 'left:9.5px;top:-13px;width:11px;height:11px;'],
  ]),

  // =====================================================================
  // 「住」99–109：屋宇门户
  // =====================================================================

  // 99 亠：同 52 土 的尖顶轮廓，上边框加粗
  lid: shapeEffect('shape-lid'),

  // 100 / 104 广 / 户：同 55 厂 的右下缺口，去掉落石特效
  changClean: shapeEffect('shape-chang sx-tanrose'),

  // 101 / 102 宀 / 冂：同 99 亠 的描边色，粗框
  woodPlainTan: shapeEffect('shape-rect-thick sx-tanrose'),

  // 101 / 102 / 105 / 106 宀 / 冂 / 门 / 几：同 91 用 的粗木框，无特效
  woodPlain: shapeEffect('shape-rect-thick sx-wood'),

  // 105 门：方块从中间裂开，两扇半片沿左右外边缘做透视翻转
  doorOpen: {
    start(block) {
      block.classList.add('door-open-host');
      const cfg = block._cfg || getConfig(block) || {};
      const ch = cfg.char || '';
      const l = mountPart(block, 'door-half door-half-l', '');
      l.innerHTML = '<em>' + ch + '</em>';
      const r = mountPart(block, 'door-half door-half-r', '');
      r.innerHTML = '<em>' + ch + '</em>';
    },
    update() {},
    stop(block) { block.classList.remove('door-open-host'); clearParts(block); },
  },

  // 103 𰃦：同 用 的粗木框 + 顶部光线射入
  roomLight: shapeEffect('shape-rect-thick sx-tanrose', [
    ['room-ray', ''],
  ]),

  // 107 业：周围有书页翻飞
  pages: {
    start() {},
    update(block) {
      if (Math.random() > 0.45) return;
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      const pt = edgePoint(rect, randomSide());
      spawnParticle(rect, appRect, {
        cls: 'fx-page', x: pt.x, y: pt.y,
        size: [5, 6],
        color: pick(['#fdfdfd', '#f1f1f1', '#e8e4d8']),
        dx: (Math.random() - 0.5) * 26, dy: 8 + Math.random() * 20,
        rot: Math.random() * 180,
        duration: 1.9,
      });
    },
    stop() {},
  },

  // 108 𡆧：上方灰烟上飘，下方小火焰燃烧
  smokeFlame: {
    start() {},
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      if (Math.random() < 0.42) {
        spawnParticle(rect, appRect, {
          cls: 'fx-fluff', x: rect.left + rect.width * (0.25 + Math.random() * 0.5),
          y: rect.top + 2,
          size: 5 + Math.random() * 3,
          color: pick(['#9e9e9e', '#bdbdbd', '#8a8a8a']),
          dx: (Math.random() - 0.5) * 10, dy: -(16 + Math.random() * 12),
          duration: 1.3,
        });
      }
      if (Math.random() < 0.5) {
        spawnParticle(rect, appRect, {
          cls: 'fx-flame', x: rect.left + rect.width * (0.2 + Math.random() * 0.6),
          y: rect.bottom - 1,
          size: 3 + Math.random() * 3,
          color: pick(PALETTES.flame),
          dx: (Math.random() - 0.5) * 8, dy: -(8 + Math.random() * 10),
          duration: 0.45,
        });
      }
    },
    stop() {},
  },

  // 109 囗：无圆角、加粗、条纹深灰边框
  stripedFrame: shapeEffect('shape-striped'),

  // =====================================================================
  // 「行」110–118：车与几何形体
  // =====================================================================

  // 110 车：上下两边各一个俯视车轮，辐条旋转
  wheels: shapeEffect('', [
    ['wheel', 'left:1px;top:-7px;', '<i></i><i></i>'],
    ['wheel', 'left:1px;bottom:-7px;', '<i></i><i></i>'],
  ]),

  // 111 / 116 彳 / 示：方块变成 T 型
  tShape: shapeEffect('shape-t'),

  // 112 辶：厂形但缺右上角，无特效
  zou: shapeEffect('shape-zou'),

  // 113 工：方块变成工型
  gong: shapeEffect('shape-gong'),

  // 114 丁：尖角朝下的三角
  ding: shapeEffect('shape-ding'),

  // 117 卜：椭圆方块，方块内两条裂缝不断浮现
  cracks: {
    start(block) {
      block.classList.add('shape-g-ell', 'sx-grey');
      mountPart(block, 'crack', 'left:9px;top:8px;transform:rotate(12deg);');
      mountPart(block, 'crack', 'right:8px;bottom:9px;transform:rotate(-16deg);animation-delay:1.1s;');
    },
    update() {},
    stop(block) { block.classList.remove('shape-g-ell', 'sx-grey'); clearParts(block); },
  },

  // 118 㐅：椭圆方块，随机裂缝不断浮现，周围发出光线
  crackRays: {
    start(block) {
      block.classList.add('shape-g-ell', 'sx-grey');
    },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      // 随机位置的裂缝
      if (Math.random() < 0.16) {
        const c = mountPart(block, 'crack',
          `left:${4 + Math.random() * 18}px;top:${6 + Math.random() * 26}px;`
          + `height:${8 + Math.random() * 8}px;transform:rotate(${(Math.random() - 0.5) * 70}deg);`);
        setTimeout(() => c.remove(), 3400);
      }
      // 四个角各自向外飘的光点
      if (Math.random() < 0.55) {
        const corners = [
          [rect.left + 2, rect.top + 3, -1, -1],          // 左上
          [rect.right - 2, rect.top + 3, 1, -1],          // 右上
          [rect.right - 2, rect.bottom - 3, 1, 1],        // 右下
          [rect.left + 2, rect.bottom - 3, -1, 1],        // 左下
        ];
        const c = corners[Math.floor(Math.random() * 4)];
        spawnParticle(rect, appRect, {
          cls: 'fx-glow',
          x: c[0], y: c[1],
          size: 2 + Math.random() * 1.8,
          color: pick(['#ffd93d', '#ffe75e', '#fff3a8']),
          dx: c[2] * (5 + Math.random() * 7),
          dy: c[3] * (5 + Math.random() * 7),
          duration: 0.7 + Math.random() * 0.4,
        });
      }
    },
    stop(block) { block.classList.remove('shape-g-ell', 'sx-grey'); clearParts(block); },
  },

  // =====================================================================
  // 「器」119–128：刀斤弋弓矢一八九
  // =====================================================================

  // 119 刀 / 120 斤 / 122：下部弧线朝下的半圆框 + 甲式泛光
  knifeArc: {
    start(block) {
      block.classList.add('shape-arc-b');
      mountPart(block, 'ar-flash', '');
    },
    update() {},
    stop(block) { block.classList.remove('shape-arc-b'); clearParts(block); },
  },

  // 121 弋：同 119，但半圆鼓在顶部
  knifeArcUp: {
    start(block) {
      block.classList.add('shape-arc-u');
      mountPart(block, 'ar-flash', '');
    },
    update() {},
    stop(block) { block.classList.remove('shape-arc-u'); clearParts(block); },
  },

  // 123 弓：朝左的半椭圆框，木色粗箭从右边射向左方
  bowShot: {
    start(block) { block.classList.add('shape-halfL', 'sx-2', 'sx-grey'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      if (Math.random() > 0.34) return;
      const pt = edgePoint(rect, 'right');
      spawnParticle(rect, appRect, {
        cls: 'fx-dart',
        x: pt.x, y: rect.top + rect.height * (0.32 + Math.random() * 0.36),
        size: [8, 3],
        color: pick(['#a9824a', '#8f6c38', '#c8a06a']),
        dx: -rect.width * 1.15, dy: 0,
        duration: 0.5,
      });
    },
    stop(block) { block.classList.remove('shape-halfL', 'sx-2', 'sx-grey'); clearParts(block); },
  },

  // 124 矢：三角框，底部向上飞速掠过的飞行痕迹线
  upTri: {
    start(block) { block.classList.add('shape-tri-u'); },
    update(block) {
      const rect = block.getBoundingClientRect();
      const appRect = app.getBoundingClientRect();
      if (Math.random() > 0.62) return;
      spawnParticle(rect, appRect, {
        cls: 'fx-dart',
        x: rect.left + rect.width * (0.3 + Math.random() * 0.4),
        y: rect.bottom + 2,
        size: [1.6, 9 + Math.random() * 4],
        color: pick(['#c9c9c9', '#a8a8a8', '#e6e6e6']),
        dx: (Math.random() - 0.5) * 3, dy: -(rect.height * 1.15),
        duration: 0.42,
      });
    },
    stop(block) { block.classList.remove('shape-tri-u'); clearParts(block); },
  },

  // 125 丶：纯椭圆框
  plainEll: shapeEffect('shape-g-ell sx-grey', []),

  // 126 一：加粗灰色边框
  thickGrey: shapeEffect('shape-rect-thick sx-grey', []),

  // 127 八：顶部两只手从中间向两端滑出
  handsOut: shapeEffect('', [
    ['sk-hand sk-out sk-dir-l', 'left:7px;top:-7px;'],
    ['sk-hand sk-out sk-dir-r', 'right:7px;top:-7px;'],
  ]),

  // 128 九：顶部一只弯折胳膊扭动
  armsTwist: shapeEffect('', [
    ['sk-arm sk-arm-twist-l', 'left:12px;top:-8px;'],
  ]),
};

// =====================================================================
// 三、底部空白区常驻特效
// =====================================================================
const ambientMap = new Map();
const AMBIENT_INTERVAL = 120;

function startAmbient(block, effect) {
  if (ambientMap.has(block)) return;
  effect.start(block);
  const timer = setInterval(() => effect.update(block), AMBIENT_INTERVAL);
  ambientMap.set(block, { effect, timer });
}

function stopAmbient(block) {
  const entry = ambientMap.get(block);
  if (!entry) return;
  clearInterval(entry.timer);
  entry.effect.stop(block);
  ambientMap.delete(block);
}

// =====================================================================
// 四、方块工厂与配置读取
// =====================================================================
function getConfig(block) {
  if (block._cfg) return block._cfg;       // 合并方块自带配置
  return blockConfig[Number(block.dataset.id)] || null;
}

function createBlock(id, cfg, home) {
  const block = document.createElement('div');
  block.className = 'block' + (cfg && cfg.char ? ' has-char' : '')
    + (cfg && cfg.char && cfg.char.length > 1 ? ' multi-char' : '');
  block.dataset.id = id;
  if (home !== undefined) block.dataset.home = home;
  block.textContent = cfg && cfg.char ? cfg.char : id;
  if (cfg) block._cfg = cfg;
  block.addEventListener('pointerdown', onPointerDown);
  return block;
}

// ---------- 生成上方 12 个区域与 1~128 模板方块 ----------
let nextId = 1;

regionCounts.forEach((count, ri) => {
  const region = document.createElement('div');
  region.className = 'region';
  region.dataset.index = ri;
  region.innerHTML = `<div class="region-label">[${regionNames[ri]}]</div>`;

  for (let k = 0; k < count; k++) {
    const id = nextId;
    const cfg = blockConfig[id];
    region.appendChild(createBlock(id, cfg, ri));
    nextId++;
  }

  // 竖向滚轮转为区域内横向滚动（移动端/触控板均可查看显示不全的方块）
  region.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      region.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });

  topArea.appendChild(region);
});

// =====================================================================
// 五、拖拽 + 复制 + 合并逻辑
// =====================================================================
let drag = null; // { block, cfg, effect, offsetX, offsetY, fromRegion }

function onPointerDown(e) {
  e.preventDefault();
  const src = e.currentTarget;
  const cfg = getConfig(src);
  const effect = cfg && cfg.effect ? effects[cfg.effect] : null;
  const rect = src.getBoundingClientRect();
  const appRect = app.getBoundingClientRect();
  const fromRegion = !!src.closest('.region');

  let block;
  let initLeft, initTop;   // 区内方块拖拽前的初始坐标（用于不可合并时弹回）
  if (fromRegion) {
    // 规则 1：从区域拿出是“复制”——原方块保留，拖拽副本
    block = createBlock(src.dataset.id, cfg, src.dataset.home);
    block.style.position = 'absolute';
    block.style.left = `${rect.left - appRect.left}px`;
    block.style.top = `${rect.top - appRect.top}px`;
    block.style.zIndex = 1000;
    app.appendChild(block);
  } else {
    // 底部区已有副本：拖动本体，临时挂到 app 下统一坐标系，并挂起常驻特效
    block = src;
    stopAmbient(block);
    initLeft = block.style.left;
    initTop = block.style.top;
    block.style.position = 'absolute';
    block.style.left = `${rect.left - appRect.left}px`;
    block.style.top = `${rect.top - appRect.top}px`;
    block.style.zIndex = 1000;
    app.appendChild(block);
  }

  if (effect) effect.start(block);

  drag = {
    block, cfg, effect,
    offsetX: e.clientX - rect.left,
    offsetY: e.clientY - rect.top,
    fromRegion,
    initLeft, initTop,
  };

  // 捕获指针：手指/鼠标移动移出方块时，事件仍持续派发给被拖拽方块，避免拖拽中断
  try { block.setPointerCapture(e.pointerId); } catch (_) {}
  block.addEventListener('pointermove', onPointerMove);
  block.addEventListener('pointerup', onPointerUp);
  block.addEventListener('pointercancel', onPointerUp);
}

function onPointerMove(e) {
  if (!drag) return;
  const appRect = app.getBoundingClientRect();
  drag.block.style.left = `${e.clientX - appRect.left - drag.offsetX}px`;
  drag.block.style.top = `${e.clientY - appRect.top - drag.offsetY}px`;
  if (drag.effect) drag.effect.update(drag.block);
}

function onPointerUp(e) {
  if (!drag) return;
  const { block, effect, offsetX, offsetY } = drag;

  block.removeEventListener('pointermove', onPointerMove);
  block.removeEventListener('pointerup', onPointerUp);
  block.removeEventListener('pointercancel', onPointerUp);
  if (effect) effect.stop(block);

  const zoneRect = dropZone.getBoundingClientRect();
  const insideZone =
    e.clientX >= zoneRect.left && e.clientX <= zoneRect.right &&
    e.clientY >= zoneRect.top && e.clientY <= zoneRect.bottom;

  if (!insideZone) {
    // 规则 1：落在底部区外，副本直接消失（不回原位）
    stopAmbient(block);
    block.remove();
    drag = null;
    return;
  }

  // 规则 2：检测落点下方是否有另一个底部区方块（临时隐藏自身以便命中）
  block.style.visibility = 'hidden';
  const hit = document.elementFromPoint(e.clientX, e.clientY);
  block.style.visibility = '';
  const target = hit && hit.closest('.block');
  const validTarget = target && target !== block && target.parentElement === dropZone;

  if (validTarget) {
    const merge = findMerge(block.dataset.id, target.dataset.id);
    if (merge) {
      doMerge(block, target, merge);
      drag = null;
      return;
    }
    // 不可合并：双方震动，拖拽方块弹回拖拽前的区内初始坐标
    rejectMerge(block, target);
    if (drag.initLeft != null) {
      block.style.position = 'absolute';
      block.style.left = drag.initLeft;
      block.style.top = drag.initTop;
      block.style.zIndex = 10;
      dropZone.appendChild(block);
      if (effect) startAmbient(block, effect);
    } else {
      placeInZone(block, e, offsetX, offsetY);
      if (effect) startAmbient(block, effect);
    }
    drag = null;
    return;
  }

  // 普通摆放：放入底部区并启动常驻特效
  placeInZone(block, e, offsetX, offsetY);
  if (effect) startAmbient(block, effect);
  drag = null;
}

function placeInZone(block, e, offsetX, offsetY) {
  const zoneRect = dropZone.getBoundingClientRect();
  block.style.position = 'absolute';
  block.style.left = `${e.clientX - zoneRect.left - offsetX}px`;
  block.style.top = `${e.clientY - zoneRect.top - offsetY}px`;
  block.style.zIndex = 10;
  dropZone.appendChild(block);
}

// 可合并：双方闪烁后两消一现
function doMerge(dragged, target, merge) {
  const tRect = target.getBoundingClientRect();
  const zoneRect = dropZone.getBoundingClientRect();
  const left = tRect.left - zoneRect.left;
  const top = tRect.top - zoneRect.top;

  dragged.classList.add('merge-flash');
  target.classList.add('merge-flash');

  setTimeout(() => {
    stopAmbient(dragged);
    stopAmbient(target);
    dragged.remove();
    target.remove();

    const merged = createBlock(merge.id, merge);
    merged.style.position = 'absolute';
    merged.style.left = `${left}px`;
    merged.style.top = `${top}px`;
    merged.style.zIndex = 10;
    dropZone.appendChild(merged);

    const meffect = effects[merge.effect];
    if (meffect) startAmbient(merged, meffect);
  }, 260);
}

// 不可合并：双方震动一下
function rejectMerge(dragged, target) {
  dragged.classList.add('shake');
  target.classList.add('shake');
  setTimeout(() => {
    dragged.classList.remove('shake');
    target.classList.remove('shake');
  }, 320);
}
//（注：内容由AI生成）
