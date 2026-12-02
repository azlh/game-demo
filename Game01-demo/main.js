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
  block.className = 'block' + (cfg && cfg.char ? ' has-char' : '');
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

  // 仅鼠标捕获指针；触摸/笔不捕获，保留区域原生横向滚动能力
  if (e.pointerType === 'mouse') {
    try { block.setPointerCapture(e.pointerId); } catch (_) {}
  }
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
