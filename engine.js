const BGE = {
  W: 0, H: 0,
  bgC: null, mainC: null, uiC: null,
  bg: null, main: null, ui: null,
  state: 'MENU',
  nextState: null,
  fadeAlpha: 0,
  fadeDir: 0,
  shakeX: 0, shakeY: 0, shakeTime: 0, shakeIntensity: 0,
  glitchTime: 0, glitchIntensity: 0,
  flashAlpha: 0,
  mouse: { x: 0, y: 0, clicked: false, down: false, rightClicked: false },
  dt: 0, time: 0, lastTime: 0, animTime: 0,
  particles: [], circuits: [], glitchTimer: 0,
  scanlineOffset: 0,
  colors: {
    bg: '#0c0a08', panel: '#141210', border: '#d4a020',
    borderDim: '#5a4a1a', text: '#e8d5a0', textDim: '#8a7a50',
    accent: '#ff3333', accentDim: '#8a1a1a', warn: '#ff6600',
    buy: '#2ecc71', sell: '#ff3333', highlight: '#e8d5a0',
    gold: '#ffd700', health: '#ff3333', momentum: '#ff6600',
    purple: '#9b59b6', deepBlue: '#2980b9', teal: '#1abc9c',
    dealerBg: '#0a0e1a', abilityActive: '#3498db'
  },
  settings: {
    sfxVol: 1.0,
    musicVol: 1.0,
    colorblind: false
  }
};

function applySettings() {

  if (BGE.settings.colorblind) {
    BGE.colors.buy = '#3498db'; // Blue instead of Green for safe
    BGE.colors.sell = '#e67e22'; // Orange instead of Red for danger
    BGE.colors.accent = '#e67e22';
    BGE.colors.health = '#e67e22';
  } else {
    BGE.colors.buy = '#2ecc71';
    BGE.colors.sell = '#ff3333';
    BGE.colors.accent = '#ff3333';
    BGE.colors.health = '#ff3333';
  }
}


function initEngine() {
  const saved = localStorage.getItem('bge_settings');
  if (saved) {
    try { Object.assign(BGE.settings, JSON.parse(saved)); } catch (e) { }
  }
  applySettings();

  BGE.bgC = document.getElementById('bgCanvas');
  BGE.mainC = document.getElementById('mainCanvas');
  BGE.uiC = document.getElementById('uiCanvas');
  BGE.bg = BGE.bgC.getContext('2d');
  BGE.main = BGE.mainC.getContext('2d');
  BGE.ui = BGE.uiC.getContext('2d');
  applySettings();
  resize();
  window.addEventListener('resize', resize);
  BGE.uiC.addEventListener('mousemove', e => {
    BGE.mouse.x = e.clientX;
    BGE.mouse.y = e.clientY;
  });
  BGE.uiC.addEventListener('mousedown', (e) => { if (e.button === 0) { BGE.mouse.down = true; BGE.mouse.clicked = true; } });
  BGE.uiC.addEventListener('mouseup', () => { BGE.mouse.down = false; });
  BGE.uiC.addEventListener('contextmenu', (e) => { e.preventDefault(); BGE.mouse.rightClicked = true; });
  BGE.uiC.addEventListener('touchstart', e => {
    e.preventDefault();
    const t = e.touches[0];
    BGE.mouse.x = t.clientX; BGE.mouse.y = t.clientY;
    BGE.mouse.down = true; BGE.mouse.clicked = true;
  }, { passive: false });
  BGE.uiC.addEventListener('touchmove', e => {
    e.preventDefault();
    const t = e.touches[0];
    BGE.mouse.x = t.clientX; BGE.mouse.y = t.clientY;
  }, { passive: false });
  BGE.uiC.addEventListener('touchend', () => { BGE.mouse.down = false; });
  generateCircuits();
}

function resize() {
  BGE.W = window.innerWidth;
  BGE.H = window.innerHeight;
  [BGE.bgC, BGE.mainC, BGE.uiC].forEach(c => {
    c.width = BGE.W; c.height = BGE.H;
  });
  BGE.bgDirty = true;
}

function spawnParticles(x, y, count, color, speed) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = (Math.random() * 0.5 + 0.5) * (speed || 3);
    BGE.particles.push({
      x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
      life: 1, decay: Math.random() * 0.02 + 0.01, color: color || BGE.colors.border,
      size: Math.random() * 3 + 1
    });
  }
}

function updateParticles() {
  for (let i = BGE.particles.length - 1; i >= 0; i--) {
    const p = BGE.particles[i];
    p.x += p.vx; p.y += p.vy;
    p.vy += 0.02;
    p.life -= p.decay;
    if (p.life <= 0) BGE.particles.splice(i, 1);
  }
}

function drawParticles(ctx) {
  BGE.particles.forEach(p => {
    ctx.globalAlpha = p.life * 0.8;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
  });
  ctx.globalAlpha = 1;
}

function generateCircuits() {
  BGE.circuits = [];
  for (let i = 0; i < 15; i++) {
    const pts = [{ x: Math.random() * 2000, y: Math.random() * 1200 }];
    const segs = Math.floor(Math.random() * 6) + 2;
    for (let j = 0; j < segs; j++) {
      const last = pts[pts.length - 1];
      const dir = Math.random() > 0.5;
      pts.push({
        x: last.x + (dir ? (Math.random() * 200 - 100) : 0),
        y: last.y + (dir ? 0 : (Math.random() * 200 - 100))
      });
    }
    BGE.circuits.push({ pts, glow: Math.random() * 0.3 + 0.1, speed: Math.random() * 0.002 + 0.001, phase: Math.random() * Math.PI * 2 });
  }
  generateBgObjects();
}

function generateBgObjects() {
  BGE.bgObjects = [];
  for (let i = 0; i < 8; i++) {
    BGE.bgObjects.push({
      x: Math.random() * 2000,
      y: Math.random() * 1200,
      size: Math.random() * 120 + 40,
      rx: Math.random() * Math.PI,
      ry: Math.random() * Math.PI,
      rz: Math.random() * Math.PI,
      dx: (Math.random() - 0.5) * 0.015,
      dy: (Math.random() - 0.5) * 0.015,
      dz: (Math.random() - 0.5) * 0.015,
      type: Math.floor(Math.random() * 3)
    });
  }
}

function drawBgObjects(ctx) {
  ctx.strokeStyle = 'rgba(212,160,32,0.25)'; // Brighter 3D objects
  ctx.lineWidth = 1;

  BGE.bgObjects.forEach(obj => {
    obj.rx += obj.dx; obj.ry += obj.dy; obj.rz += obj.dz;
    const cx = obj.x * BGE.W / 2000;
    const cy = obj.y * BGE.H / 1200;
    const s = obj.size;

    const project = (x, y, z) => {
      let y1 = y * Math.cos(obj.rx) - z * Math.sin(obj.rx);
      let z1 = y * Math.sin(obj.rx) + z * Math.cos(obj.rx);
      let x2 = x * Math.cos(obj.ry) + z1 * Math.sin(obj.ry);
      let z2 = -x * Math.sin(obj.ry) + z1 * Math.cos(obj.ry);
      let x3 = x2 * Math.cos(obj.rz) - y1 * Math.sin(obj.rz);
      let y3 = x2 * Math.sin(obj.rz) + y1 * Math.cos(obj.rz);
      return [cx + x3, cy + y3];
    };

    ctx.beginPath();
    if (obj.type === 0) {
      const pts = [[-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s], [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s]].map(p => project(p[0], p[1], p[2]));
      const edges = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
      edges.forEach(e => { ctx.moveTo(pts[e[0]][0], pts[e[0]][1]); ctx.lineTo(pts[e[1]][0], pts[e[1]][1]); });
    } else if (obj.type === 1) {
      const pts = [[s, 0, 0], [-s, 0, 0], [0, s, 0], [0, -s, 0], [0, 0, s], [0, 0, -s]].map(p => project(p[0], p[1], p[2]));
      const edges = [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [2, 5], [3, 4], [3, 5]];
      edges.forEach(e => { ctx.moveTo(pts[e[0]][0], pts[e[0]][1]); ctx.lineTo(pts[e[1]][0], pts[e[1]][1]); });
    } else {
      const pts = [[0, s, 0], [-s, -s, -s], [s, -s, -s], [s, -s, s], [-s, -s, s]].map(p => project(p[0], p[1], p[2]));
      const edges = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [2, 3], [3, 4], [4, 1]];
      edges.forEach(e => { ctx.moveTo(pts[e[0]][0], pts[e[0]][1]); ctx.lineTo(pts[e[1]][0], pts[e[1]][1]); });
    }
    ctx.stroke();
  });
}

function drawBackground() {
  BGE.bgFrameCount = (BGE.bgFrameCount || 0) + 1;
  if (!BGE.bgDirty && BGE.bgFrameCount % 2 !== 0) return;
  BGE.bgDirty = false;

  const ctx = BGE.bg;
  const t = BGE.animTime || 0;
  ctx.fillStyle = BGE.colors.bg;
  ctx.fillRect(0, 0, BGE.W, BGE.H);

  BGE.circuits.forEach((c, ci) => {
    const pulse = 0.2 + Math.sin(t * 0.8 + ci * 0.7) * 0.15;
    ctx.strokeStyle = `rgba(212,160,32,${c.glow * pulse * 1.5})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(c.pts[0].x * BGE.W / 2000, c.pts[0].y * BGE.H / 1200);
    for (let i = 1; i < c.pts.length; i++) {
      ctx.lineTo(c.pts[i].x * BGE.W / 2000, c.pts[i].y * BGE.H / 1200);
    }
    ctx.stroke();
    const ptIdx = Math.floor((t * 2 + ci) % c.pts.length);
    const dp = c.pts[ptIdx];
    ctx.fillStyle = `rgba(212,160,32,${0.6 + Math.sin(t * 3 + ci) * 0.4})`;
    ctx.beginPath();
    ctx.arc(dp.x * BGE.W / 2000, dp.y * BGE.H / 1200, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  drawBgObjects(ctx);

  ctx.font = '8px "Courier New"';
  for (let s = 0; s < 12; s++) {
    const sx = (s * 170 + 30) % BGE.W;
    const speed = 20 + (s % 5) * 10;
    const baseY = (t * speed + s * 100) % (BGE.H + 200) - 100;
    for (let ch = 0; ch < 6; ch++) {
      const cy = baseY + ch * 14;
      if (cy < 0 || cy > BGE.H) continue;
      const alpha = 0.15 + (ch === 0 ? 0.20 : 0);
      ctx.fillStyle = `rgba(212,160,32,${alpha})`;
      const hex = ((s * 7 + ch * 13 + Math.floor(t * 2)) % 256).toString(16).toUpperCase().padStart(2, '0');
      ctx.fillText(hex, sx, cy);
    }
  }

  const g = ctx.createRadialGradient(BGE.W / 2, BGE.H / 2, BGE.H * 0.3, BGE.W / 2, BGE.H / 2, BGE.H * 0.9);
  g.addColorStop(0, 'transparent');
  g.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, BGE.W, BGE.H);
}

function drawGlitch(ctx) {
  if (BGE.glitchTime > 0) {
    BGE.glitchTime -= BGE.dt;
    const slices = 5;
    for (let i = 0; i < slices; i++) {
      const y = Math.random() * BGE.H;
      const h = Math.random() * 20 + 5;
      const xOff = (Math.random() - 0.5) * BGE.glitchIntensity;
      ctx.drawImage(ctx.canvas, 0, y, BGE.W, h, xOff, y, BGE.W, h);
    }
  }
}

function triggerGlitch(duration, intensity = 20) {
  BGE.glitchTime = duration;
  BGE.glitchIntensity = intensity;
}

function triggerShake(duration, intensity = 5) {
  BGE.shakeTime = duration;
  BGE.shakeIntensity = intensity;
}

function triggerFlash() {
  BGE.flashAlpha = 1.0;
}

function triggerTransition(newState) {
  if (BGE.fadeDir !== 0) return; // Already transitioning
  BGE.nextState = newState;
  BGE.fadeDir = 1; // Start fading to black
}

function drawPanel(ctx, x, y, w, h, opts = {}) {
  const { fill, border, glow, title, cornerSize } = Object.assign(
    { fill: BGE.colors.panel, border: BGE.colors.border, glow: false, title: '', cornerSize: 8 }, opts
  );
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = border;
  ctx.lineWidth = glow ? 2 : 1;
  ctx.strokeRect(x, y, w, h);
  if (glow) {
    ctx.shadowColor = border;
    ctx.shadowBlur = 10;
    ctx.strokeRect(x, y, w, h);
    ctx.shadowBlur = 0;
  }
  const cs = cornerSize;
  ctx.strokeStyle = BGE.colors.accent;
  ctx.lineWidth = 2;
  [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * cs);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * cs, cy);
    ctx.stroke();
  });
  ctx.lineWidth = 1;
  if (title) {
    ctx.fillStyle = BGE.colors.bg;
    const tw = ctx.measureText(title).width + 12;
    ctx.fillRect(x + 10, y - 8, tw, 16);
    ctx.fillStyle = BGE.colors.text;
    ctx.font = '11px "Rajdhani", "Share Tech Mono", sans-serif';
    ctx.fillText(title, x + 16, y + 4);
  }
}

function drawButton(ctx, x, y, w, h, text, opts = {}) {
  const { color, textColor } = Object.assign(
    { color: BGE.colors.border, textColor: BGE.colors.bg }, opts
  );

  ctx.font = 'bold 16px "Share Tech Mono", "Courier New"';
  const tw = ctx.measureText(text).width;
  if (tw + 20 > w) {
    const diff = (tw + 20) - w;
    x -= diff / 2;
    w = tw + 20;
  }

  const hover = BGE.mouse.x >= x && BGE.mouse.x <= x + w && BGE.mouse.y >= y && BGE.mouse.y <= y + h;

  if (hover) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = textColor;
  } else {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = color;
  }
  ctx.fillText(text, x + (w - tw) / 2, y + h / 2 + 5);
  return hover && BGE.mouse.clicked;
}

function drawHacknetButton(ctx, x, y, w, h, text, accentColor = '#44aaff') {
  const hover = BGE.mouse.x >= x && BGE.mouse.x <= x + w && BGE.mouse.y >= y && BGE.mouse.y <= y + h;

  ctx.fillStyle = hover ? 'rgba(80, 85, 90, 0.9)' : 'rgba(50, 55, 60, 0.8)';
  ctx.fillRect(x, y, w, h);

  ctx.fillStyle = accentColor;
  ctx.fillRect(x, y, 6, h);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px "Courier New", monospace';
  ctx.fillText(text, x + 16, y + Math.floor(h / 2) + 5);

  return hover && BGE.mouse.clicked;
}

function drawBar(ctx, x, y, w, h, pct, color, bgColor) {
  ctx.fillStyle = bgColor || 'rgba(0,0,0,0.5)';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w * Math.max(0, Math.min(1, pct)), h);
  ctx.strokeStyle = BGE.colors.borderDim;
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, w, h);
}

function drawText(ctx, text, x, y, opts = {}) {
  const { size, color, align, font } = Object.assign(
    { size: 14, color: BGE.colors.text, align: 'left', font: 'Courier New' }, opts
  );
  const adjustedSize = Math.round(size * 1.4);
  const isItalic = opts.font === 'italic' ? 'italic ' : '';
  ctx.font = `${isItalic}${adjustedSize}px "Share Tech Mono", "Courier New"`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
  ctx.textAlign = 'left';
}

function pointInRect(px, py, x, y, w, h) {
  return px >= x && px <= x + w && py >= y && py <= y + h;
}