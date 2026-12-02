const bgCanvas = document.getElementById('bgCanvas');
const bgCtx = bgCanvas.getContext('2d');

const flowerCanvas = document.getElementById('flowerCanvas');
const fCtx = flowerCanvas.getContext('2d');

const bouquetCard = document.getElementById('bouquetCard');
const ribbonBtn = document.getElementById('ribbonBtn');
const flapLeft = document.getElementById('flapLeft');
const flapRight = document.getElementById('flapRight');
const toggleBouquetBtn = document.getElementById('toggleBouquetBtn');
const bloomBurstBtn = document.getElementById('bloomBurstBtn');
const audioToggleBtn = document.getElementById('audioToggleBtn');
const guideText = document.getElementById('guideText');
const endingSong = document.getElementById('endingSong');

let isOpen = false;
let openProgress = 0.25;
let targetProgress = 0.25;

// --- LATAR LANGIT MALAM, BULAN SABIT, PEGUNUNGAN & KUNANG-KUNANG ---
let W = (bgCanvas.width = window.innerWidth);
let H = (bgCanvas.height = window.innerHeight);

window.addEventListener('resize', () => {
  W = bgCanvas.width = window.innerWidth;
  H = bgCanvas.height = window.innerHeight;
});

const stars = Array.from({ length: 115 }, () => ({
  x: Math.random() * W,
  y: Math.random() * H * 0.75,
  r: Math.random() * 1.5 + 0.4,
  phase: Math.random() * Math.PI * 2,
  speed: 0.015 + Math.random() * 0.025
}));

const fireflies = Array.from({ length: 40 }, () => ({
  x: Math.random() * W,
  y: Math.random() * H,
  vx: (Math.random() - 0.5) * 0.55,
  vy: (Math.random() - 0.5) * 0.55,
  r: 1.5 + Math.random() * 2.2,
  phase: Math.random() * Math.PI * 2
}));

function drawMountainLayer(baseY, amp, color, freq, shift) {
  bgCtx.fillStyle = color;
  bgCtx.beginPath();
  bgCtx.moveTo(0, H);
  for (let x = 0; x <= W; x += 24) {
    const y = baseY - Math.sin(x * freq + shift) * amp - Math.cos(x * freq * 1.7) * (amp * 0.35);
    bgCtx.lineTo(x, y);
  }
  bgCtx.lineTo(W, H);
  bgCtx.closePath();
  bgCtx.fill();
}

function drawBackground(time) {
  const sky = bgCtx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#040714');
  sky.addColorStop(0.58, '#0c1530');
  sky.addColorStop(1, '#162044');
  bgCtx.fillStyle = sky;
  bgCtx.fillRect(0, 0, W, H);

  // Bulan sabit
  bgCtx.save();
  const mx = W * 0.83;
  const my = H * 0.16;
  bgCtx.shadowBlur = 32;
  bgCtx.shadowColor = 'rgba(254, 240, 138, 0.55)';
  bgCtx.fillStyle = '#fef9c3';
  bgCtx.beginPath();
  bgCtx.arc(mx, my, 30, 0, Math.PI * 2);
  bgCtx.fill();

  bgCtx.globalCompositeOperation = 'destination-out';
  bgCtx.beginPath();
  bgCtx.arc(mx - 11, my - 7, 26, 0, Math.PI * 2);
  bgCtx.fill();
  bgCtx.restore();

  // Bintang
  stars.forEach((s) => {
    s.phase += s.speed;
    const alpha = 0.25 + Math.abs(Math.sin(s.phase)) * 0.75;
    bgCtx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    bgCtx.beginPath();
    bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    bgCtx.fill();
  });

  // Gunung
  drawMountainLayer(H * 0.76, 85, '#080f24', 0.0032, 0.4);
  drawMountainLayer(H * 0.84, 60, '#050919', 0.0048, 2.1);

  // Kunang-kunang keemasan
  fireflies.forEach((f) => {
    f.phase += 0.04;
    f.x += f.vx + Math.sin(time * 0.001 + f.phase) * 0.25;
    f.y += f.vy + Math.cos(time * 0.0012 + f.phase) * 0.25;

    if (f.x < 0) f.x = W;
    if (f.x > W) f.x = 0;
    if (f.y < 0) f.y = H;
    if (f.y > H) f.y = 0;

    const glow = 0.35 + Math.sin(f.phase) * 0.45;
    bgCtx.save();
    bgCtx.shadowBlur = 12;
    bgCtx.shadowColor = '#fbbf24';
    bgCtx.fillStyle = `rgba(253, 224, 71, ${glow})`;
    bgCtx.beginPath();
    bgCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.restore();
  });
}

// --- BUNGA-BUNGA HIDUP ---
const bouquetFlowers = [
  { type: 'sunflower', ox: -62, oy: -235, size: 38, delay: 0.05, pal: ['#fbbf24', '#f59e0b', '#451a03'] },
  { type: 'sunflower', ox: 64, oy: -230, size: 37, delay: 0.1, pal: ['#facc15', '#ea580c', '#451a03'] },
  { type: 'lily', ox: 0, oy: -260, size: 42, delay: 0.0, pal: ['#fff1f2', '#fda4af', '#f43f5e'] },

  { type: 'rose', ox: -92, oy: -175, size: 34, delay: 0.14, pal: ['#fb7185', '#e11d48', '#881337'] },
  { type: 'rose', ox: 92, oy: -172, size: 34, delay: 0.16, pal: ['#f472b6', '#db2777', '#831843'] },
  { type: 'tulip', ox: -36, oy: -190, size: 33, delay: 0.12, pal: ['#fbcfe8', '#f43f5e', '#ffe4e6'] },
  { type: 'tulip', ox: 38, oy: -186, size: 33, delay: 0.13, pal: ['#fde68a', '#f97316', '#fffbeb'] },

  { type: 'daisy', ox: -68, oy: -120, size: 28, delay: 0.2, pal: ['#ffffff', '#fef08a', '#eab308'] },
  { type: 'daisy', ox: 70, oy: -118, size: 28, delay: 0.22, pal: ['#ffffff', '#bae6fd', '#f59e0b'] },
  { type: 'rose', ox: 0, oy: -130, size: 36, delay: 0.18, pal: ['#ff4d6d', '#c9184a', '#590d22'] }
];

const foliage = [
  { angle: -0.62, len: 205 },
  { angle: -0.32, len: 240 },
  { angle: 0.0, len: 260 },
  { angle: 0.32, len: 240 },
  { angle: 0.62, len: 205 }
];

const petals = [];

function spawnPetals(cx, cy, count = 24) {
  const colors = ['#fda4af', '#fde047', '#fbcfe8', '#fed7aa', '#ffffff'];
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 1.4 + Math.random() * 3.6;
    petals.push({
      x: cx + (Math.random() - 0.5) * 70,
      y: cy + (Math.random() - 0.5) * 60,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 1.5,
      size: 3.8 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.12,
      alpha: 1,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function drawSunflower(ctx, r, pal, time) {
  const count = 16;
  for (let i = 0; i < count; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / count + Math.sin(time * 0.001) * 0.04);
    ctx.fillStyle = i % 2 === 0 ? pal[0] : pal[1];
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.7, r * 0.19, r * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = pal[2];
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.4, 0, Math.PI * 2);
  ctx.fill();
}

function drawLily(ctx, r, pal) {
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 6);
    const grad = ctx.createLinearGradient(0, 0, 0, -r * 1.15);
    grad.addColorStop(0, pal[2]);
    grad.addColorStop(0.55, pal[1]);
    grad.addColorStop(1, pal[0]);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-r * 0.34, -r * 0.58, 0, -r * 1.15);
    ctx.quadraticCurveTo(r * 0.34, -r * 0.58, 0, 0);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.15, 0, Math.PI * 2);
  ctx.fill();
}

function drawRose(ctx, r, pal) {
  for (let layer = 3; layer >= 1; layer--) {
    const lr = (r * layer) / 3;
    const count = 5 + layer;
    for (let i = 0; i < count; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / count + layer * 0.5);
      ctx.fillStyle = layer === 1 ? pal[2] : layer === 2 ? pal[1] : pal[0];
      ctx.beginPath();
      ctx.arc(0, -lr * 0.44, lr * 0.54, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

function drawTulip(ctx, r, pal) {
  ctx.fillStyle = pal[1];
  ctx.beginPath();
  ctx.moveTo(-r * 0.52, -r * 0.1);
  ctx.quadraticCurveTo(-r * 0.62, -r * 1.05, 0, -r * 1.12);
  ctx.quadraticCurveTo(r * 0.62, -r * 1.05, r * 0.52, -r * 0.1);
  ctx.quadraticCurveTo(0, r * 0.3, -r * 0.52, -r * 0.1);
  ctx.fill();

  ctx.fillStyle = pal[0];
  ctx.beginPath();
  ctx.moveTo(0, r * 0.12);
  ctx.quadraticCurveTo(-r * 0.32, -r * 0.58, 0, -r * 1.18);
  ctx.quadraticCurveTo(r * 0.32, -r * 0.58, 0, r * 0.12);
  ctx.fill();
}

function drawDaisy(ctx, r, pal) {
  for (let i = 0; i < 12; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 12);
    ctx.fillStyle = pal[0];
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.62, r * 0.17, r * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = pal[2];
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
  ctx.fill();
}

function drawBouquet(time) {
  fCtx.clearRect(0, 0, flowerCanvas.width, flowerCanvas.height);
  openProgress += (targetProgress - openProgress) * 0.07;

  const baseX = flowerCanvas.width / 2;
  const baseY = flowerCanvas.height - 20;

  // Daun-daun belakang
  foliage.forEach((leaf, idx) => {
    const spread = 0.45 + openProgress * 0.65;
    const sway = Math.sin(time * 0.002 + idx) * 0.035;
    const ang = leaf.angle * spread + sway;
    const len = leaf.len * (0.72 + openProgress * 0.32);
    const tipX = baseX + Math.sin(ang) * len;
    const tipY = baseY - Math.cos(ang) * len;

    fCtx.save();
    fCtx.strokeStyle = '#15803d';
    fCtx.lineWidth = 2.8;
    fCtx.beginPath();
    fCtx.moveTo(baseX, baseY);
    fCtx.quadraticCurveTo(baseX + Math.sin(ang) * 70, baseY - len * 0.5, tipX, tipY);
    fCtx.stroke();

    for (let t = 0.32; t <= 0.92; t += 0.18) {
      const lx = baseX + (tipX - baseX) * t;
      const ly = baseY + (tipY - baseY) * t;
      fCtx.fillStyle = t > 0.65 ? '#4ade80' : '#22c55e';
      fCtx.beginPath();
      fCtx.ellipse(lx - 8, ly, 8.5, 4.2, ang - 0.6, 0, Math.PI * 2);
      fCtx.ellipse(lx + 8, ly, 8.5, 4.2, ang + 0.6, 0, Math.PI * 2);
      fCtx.fill();
    }
    fCtx.restore();
  });

  // Tangkai & bunga
  bouquetFlowers.forEach((fl, idx) => {
    const spread = 0.3 + openProgress * 0.78;
    const swayX = Math.sin(time * 0.0022 + idx * 1.1) * (4 + openProgress * 5);
    const swayY = Math.cos(time * 0.0018 + idx) * 2.5;

    const hx = baseX + fl.ox * spread + swayX;
    const hy = baseY + fl.oy * (0.68 + openProgress * 0.35) + swayY;

    fCtx.save();
    fCtx.strokeStyle = '#166534';
    fCtx.lineWidth = 3.5;
    fCtx.beginPath();
    fCtx.moveTo(baseX, baseY);
    fCtx.quadraticCurveTo(baseX + fl.ox * 0.25, baseY + fl.oy * 0.45, hx, hy);
    fCtx.stroke();
    fCtx.restore();

    const scale = Math.max(0.42, Math.min(1.08, (openProgress - fl.delay * 0.25) * 1.12));
    const r = fl.size * scale;

    fCtx.save();
    fCtx.translate(hx, hy);
    fCtx.rotate(swayX * 0.015);
    fCtx.shadowBlur = 14;
    fCtx.shadowColor = 'rgba(255, 232, 160, 0.3)';

    if (fl.type === 'sunflower') drawSunflower(fCtx, r, fl.pal, time);
    else if (fl.type === 'lily') drawLily(fCtx, r, fl.pal);
    else if (fl.type === 'rose') drawRose(fCtx, r, fl.pal);
    else if (fl.type === 'tulip') drawTulip(fCtx, r, fl.pal);
    else drawDaisy(fCtx, r, fl.pal);

    fCtx.restore();
  });

  // Kelopak beterbangan
  for (let i = petals.length - 1; i >= 0; i--) {
    const p = petals[i];
    p.x += p.vx + Math.sin(time * 0.004 + i) * 0.45;
    p.y += p.vy;
    p.vy += 0.03;
    p.rot += p.vRot;
    p.alpha -= 0.008;

    if (p.alpha <= 0) {
      petals.splice(i, 1);
      continue;
    }

    fCtx.save();
    fCtx.translate(p.x, p.y);
    fCtx.rotate(p.rot);
    fCtx.globalAlpha = p.alpha;
    fCtx.fillStyle = p.color;
    fCtx.beginPath();
    fCtx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
    fCtx.fill();
    fCtx.restore();
  }
}

// --- BUKA / TUTUP BUKET & LAGU ENDING ---
function setBouquetOpen(open) {
  isOpen = open;
  if (isOpen) {
    bouquetCard.classList.add('is-open');
    targetProgress = 1.0;
    toggleBouquetBtn.textContent = '🎀 Tutup Kembali';
    bloomBurstBtn.classList.remove('hidden');
    audioToggleBtn.classList.remove('hidden');
    guideText.textContent = 'Klik tulisan di sayap untuk mengedit pesan, atau klik bunga untuk menabur kelopak 🌸';
    spawnPetals(flowerCanvas.width / 2, flowerCanvas.height * 0.42, 32);

    endingSong.play().then(() => {
      audioToggleBtn.textContent = '🎵 Lagu: Jeda';
    }).catch(() => {
      audioToggleBtn.textContent = '🎵 Lagu: Putar';
    });
  } else {
    bouquetCard.classList.remove('is-open');
    targetProgress = 0.25;
    toggleBouquetBtn.textContent = '🌸 Buka Buket';
    bloomBurstBtn.classList.add('hidden');
    guideText.textContent = 'Klik pita atau sayap kertas untuk membuka buket ✨';
  }
}

ribbonBtn.addEventListener('click', () => setBouquetOpen(!isOpen));
toggleBouquetBtn.addEventListener('click', () => setBouquetOpen(!isOpen));

flapLeft.addEventListener('click', () => {
  if (!isOpen) setBouquetOpen(true);
});

flapRight.addEventListener('click', () => {
  if (!isOpen) setBouquetOpen(true);
});

flowerCanvas.addEventListener('click', (e) => {
  if (!isOpen) {
    setBouquetOpen(true);
    return;
  }
  const rect = flowerCanvas.getBoundingClientRect();
  const cx = ((e.clientX - rect.left) / rect.width) * flowerCanvas.width;
  const cy = ((e.clientY - rect.top) / rect.height) * flowerCanvas.height;
  spawnPetals(cx, cy, 22);
});

bloomBurstBtn.addEventListener('click', () => {
  spawnPetals(flowerCanvas.width / 2, flowerCanvas.height * 0.4, 36);
});

audioToggleBtn.addEventListener('click', () => {
  if (endingSong.paused) {
    endingSong.play();
    audioToggleBtn.textContent = '🎵 Lagu: Jeda';
  } else {
    endingSong.pause();
    audioToggleBtn.textContent = '🎵 Lagu: Putar';
  }
});

function animate(time) {
  drawBackground(time);
  drawBouquet(time);
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
