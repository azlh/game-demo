// 12 个区域各自的方块数量（合计 128）
const regionCounts = [15, 9, 15, 11, 10, 9, 11, 8, 10, 11, 9, 10];

const app = document.getElementById('app');
const topArea = document.getElementById('topArea');
const dropZone = document.getElementById('dropZone');

// ---------- 生成区域与编号 1~128 的方块 ----------
let nextId = 1;
const blocks = [];

regionCounts.forEach((count, ri) => {
  const region = document.createElement('div');
  region.className = 'region';
  region.dataset.index = ri;
  region.innerHTML = `<div class="region-label">区域 ${ri + 1}（${count}）</div>`;

  for (let k = 0; k < count; k++) {
    const block = document.createElement('div');
    block.className = 'block';
    block.textContent = nextId;
    block.dataset.home = ri;        // 记录原始所属区域，用于归位
    region.appendChild(block);
    blocks.push(block);
    nextId++;
  }

  topArea.appendChild(region);
});

// ---------- 指针拖拽逻辑 ----------
let drag = null; // { block, home, offsetX, offsetY }

blocks.forEach((block) => {
  block.addEventListener('pointerdown', onPointerDown);
});

function onPointerDown(e) {
  e.preventDefault();
  const block = e.currentTarget;
  const home = block.dataset.home;

  const rect = block.getBoundingClientRect();
  const appRect = app.getBoundingClientRect();

  // 从文档流脱离，改为相对 app 绝对定位，跟随指针移动
  block.style.position = 'absolute';
  block.style.left = `${rect.left - appRect.left}px`;
  block.style.top = `${rect.top - appRect.top}px`;
  block.style.zIndex = 1000;
  app.appendChild(block);

  drag = {
    block,
    home,
    offsetX: e.clientX - rect.left,
    offsetY: e.clientY - rect.top,
  };

  block.setPointerCapture(e.pointerId);
  block.addEventListener('pointermove', onPointerMove);
  block.addEventListener('pointerup', onPointerUp);
  block.addEventListener('pointercancel', onPointerUp);
}

function onPointerMove(e) {
  if (!drag) return;
  const appRect = app.getBoundingClientRect();
  drag.block.style.left = `${e.clientX - appRect.left - drag.offsetX}px`;
  drag.block.style.top = `${e.clientY - appRect.top - drag.offsetY}px`;
}

function onPointerUp(e) {
  if (!drag) return;
  const { block, home, offsetX, offsetY } = drag;

  block.removeEventListener('pointermove', onPointerMove);
  block.removeEventListener('pointerup', onPointerUp);
  block.removeEventListener('pointercancel', onPointerUp);

  const zoneRect = dropZone.getBoundingClientRect();
  const insideZone =
    e.clientX >= zoneRect.left &&
    e.clientX <= zoneRect.right &&
    e.clientY >= zoneRect.top &&
    e.clientY <= zoneRect.bottom;

  if (insideZone) {
    // 落在底部空白区：保留在区内，按区内坐标自由摆放
    const left = e.clientX - zoneRect.left - offsetX;
    const top = e.clientY - zoneRect.top - offsetY;
    block.style.position = 'absolute';
    block.style.left = `${left}px`;
    block.style.top = `${top}px`;
    block.style.zIndex = 10;
    dropZone.appendChild(block);
  } else {
    // 落在区外：清除定位样式，放回原始区域归位
    block.style.position = '';
    block.style.left = '';
    block.style.top = '';
    block.style.zIndex = '';
    topArea.children[home].appendChild(block);
  }

  drag = null;
}
//（注：内容由AI生成）
