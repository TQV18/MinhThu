/* 5 kiểu mặt đất để test. Đặt sau lang-noel.js.
   Chọn xong: sửa MAC_DINH (0-5) và đổi HIEN_NUT thành false. */
(() => {
  const MAC_DINH = 1, HIEN_NUT = false;
  const cv = document.createElement('canvas');
  cv.style.cssText = 'z-index:4;pointer-events:none';
  document.body.appendChild(cv);
  const g = cv.getContext('2d'), R = Math.random;
  let W, H;
  function size() {
    const D = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * D; cv.height = H * D; g.setTransform(D, 0, 0, D, 0, 0);
  }
  addEventListener('resize', size); size();

  const fill = c => { g.fillStyle = c; g.fill(); };
  const dot = (x, y, r, c) => { g.beginPath(); g.arc(x, y, r, 0, 6.3); fill(c); };
  const oval = (x, y, a, b, c) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 6.3); fill(c); };
  const box = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const wrap = (x, m) => ((x % (W + 2 * m)) + W + 2 * m) % (W + 2 * m) - m;
  const person = (x, y, c) => { box(x - 6, y - 24, 12, 18, c); dot(x, y - 31, 7, '#f6c9a8'); dot(x, y - 37, 5, '#d8342c'); box(x - 5, y - 6, 3, 6, '#1d2b4f'); box(x + 2, y - 6, 3, 6, '#1d2b4f'); };

  const tamGiac = (a, b, c, d, e, f, m) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.lineTo(e, f); fill(m); };
  function thuyen(x, y, i) {
    g.beginPath(); g.moveTo(x - 28, y - 8); g.lineTo(x + 32, y - 8); g.lineTo(x + 20, y + 7); g.lineTo(x - 20, y + 7); fill(i ? '#c92f3a' : '#8a5a36');
    box(x - 1, y - 52, 3, 44, '#e9cf96');
    tamGiac(x + 4, y - 50, x + 28, y - 13, x + 4, y - 13, '#f4f8ff');
    tamGiac(x - 4, y - 42, x - 24, y - 13, x - 4, y - 13, i ? '#f3d36b' : '#8fe3b4');
    dot(x, y - 54, 3, '#ffd677');
  }
  function haiDang(t) {
    const s = Math.max(.65, Math.min(1.2, H / 750));
    g.save(); g.translate(W - 55 * s, H * .9); g.scale(s, s);
    const a = -38.25 + Math.sin(t * .6) * .12;     // góc âm = chiếu xuống nước
    const gr = g.createLinearGradient(0, 0, -300, 0);
    gr.addColorStop(0, 'rgba(255,230,150,.6)'); gr.addColorStop(1, 'rgba(255,230,150,0)');
    g.save(); g.translate(0, -125); g.rotate(a); tamGiac(0, 0, -300, -40, -300, 40, gr); g.restore();
    oval(0, 4, 48, 14, '#3b4766'); oval(-6, -3, 34, 8, '#f4f8ff');
    g.beginPath(); g.moveTo(-22, -4); g.lineTo(-12, -112); g.lineTo(12, -112); g.lineTo(22, -4); fill('#f4f8ff');
    for (const [y, w] of [[-40, 19], [-82, 15]]) box(-w, y, w * 2, 18, '#c92f3a');
    box(-17, -116, 34, 5, '#1b1b25'); box(-9, -134, 18, 18, '#ffe7a0');
    tamGiac(-14, -134, 0, -152, 14, -134, '#c92f3a');
    g.restore();
  }

  function ho(t) {                                   // hồ băng
    const top = H * .84, gr = g.createLinearGradient(0, top, 0, H);
    gr.addColorStop(0, '#2b5c8a'); gr.addColorStop(1, '#0b1f45');
    box(0, top, W, H - top, gr);
    for (let i = 0; i < 26; i++) box(wrap(i * 137 + Math.sin(t + i) * 20, 60), top + 6 + (i * 29) % (H - top), 30 + i % 4 * 15, 2, `hsla(${150 + i % 3 * 60},90%,75%,.3)`);
    [0, 1, 2, 3].forEach(i => {
      const x = wrap(t * (40 + i * 9) + i * W / 4, 60), y = H * (.89 + i * .025) + Math.sin(t * 2 + i) * 4;
      box(x - 70, y, 40, 2, 'rgba(255,255,255,.35)');
      if (i % 2) { oval(x, y - 14, 9, 14, '#14213f'); oval(x + 2, y - 12, 6, 10, '#fff'); dot(x + 3, y - 22, 1.5, '#000'); oval(x + 9, y - 20, 4, 2, '#f5a623'); }
      else thuyen(x, y - 6, i);
    });
    haiDang(t);
  }

  function pho(t) {                                  // thị trấn nhìn từ cao
    for (let row = 0; row < 3; row++) for (let x = -10, i = 0; x < W; i++) {
      const w = 22 + (i * 13 + row * 7) % 20 + row * 5, h = 16 + (i * 29) % 24, y = H * (.89 + row * .045);
      box(x, y - h, w, H - y + h, ['#1b2c57', '#142247', '#0d1835'][row]);
      g.beginPath(); g.moveTo(x - 3, y - h); g.lineTo(x + w / 2, y - h - 14); g.lineTo(x + w + 3, y - h); fill('#c7d8f2');
      for (let k = 0; k < 2; k++) box(x + 5 + k * (w - 15), y - h + 7, 5, 7, Math.sin(t * .8 + i * 3 + k + row) > -.6 ? '#ffd677' : '#33415f');
      x += w + 6;
    }
  }

  function tau(t) {                                  // đoàn tàu
    const y = H * .94, chu = 'MERRY XMAS', head = wrap(t * 55, 620);
    box(0, y + 9, W, 3, '#8d99b8');
    for (let x = 0; x < W; x += 22) box(x, y + 12, 10, 4, '#6b4a35');
    const wheels = x => [8, 30].forEach(d => { dot(x + d, y + 2, 7, '#1b1b25'); dot(x + d, y + 2, 2.5, '#f3d36b'); });
    box(head, y - 30, 46, 28, '#c92f3a'); box(head, y - 46, 20, 18, '#8f1f2a'); box(head + 32, y - 46, 9, 18, '#222'); box(head + 5, y - 41, 10, 9, '#ffe7a0'); wheels(head + 4);
    for (let i = 0; i < 3; i++) { const k = (t + i / 3) % 1; dot(head + 36 - k * 50, y - 50 - k * 35, 5 + k * 9, `rgba(230,238,255,${.6 * (1 - k)})`); }
    g.font = '24px Itim, sans-serif'; g.textAlign = 'center';
    [...chu].reverse().forEach((c, i) => {
      const x = head - (i + 1) * 46;
      box(x, y - 26, 40, 24, ['#3f9b5f', '#3f6fa8', '#c07a3e'][i % 3]); box(x + 40, y - 10, 6, 3, '#aaa'); wheels(x + 1);
      g.fillStyle = '#fff'; g.fillText(c, x + 20, y - 6);
    });
  }

  const flies = Array.from({ length: 160 }, () => ({ x: R(), y: R(), v: .02 + R() * .05, p: R() * 6.3, px: 0, py: 0 }));
  let tap = null;
  addEventListener('pointerdown', e => { if (mode === 4 && !e.target.closest('button,#lb.on')) tap = { x: e.clientX, y: e.clientY, at: performance.now() }; });
  function dom(t, dt) {                              // đom đóm
    [[.87, '#10304a'], [.93, '#081a2e']].forEach(([h, c], n) => {
      g.beginPath(); g.moveTo(0, H);
      for (let x = 0; x <= W + 20; x += 20) g.lineTo(x, H * h + Math.sin(x / 160 + n * 3) * H * .025);
      g.lineTo(W, H); fill(c);
    });
    const gom = tap && performance.now() - tap.at < 3000;
    flies.forEach((f, i) => {
      f.y -= f.v * dt; if (f.y < 0) f.y = 1;
      let x = f.x * W + Math.sin(t + f.p) * 18, y = H * (.65 + f.y * .35);
      if (gom) { const a = i / flies.length * 6.283; x = tap.x + 16 * Math.sin(a) ** 3 * 4; y = tap.y - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 4; }
      if (!f.px) { f.px = x; f.py = y; }
      f.px += (x - f.px) * .06; f.py += (y - f.py) * .06;
      dot(f.px, f.py, 1.8, `rgba(230,255,150,${.35 + .65 * Math.abs(Math.sin(t * 2 + f.p))})`);
    });
  }

  function may(t) {                                  // trên mây
    const s = Math.min(1, W / 600), mx = W * .14, my = H * .8;
    g.save(); g.translate(mx, my); g.scale(s, s);
    g.shadowColor = '#fff3c4'; g.shadowBlur = 25;
    g.beginPath(); g.arc(0, 0, 60, .1, Math.PI - .1); g.quadraticCurveTo(0, 5, 60 * Math.cos(.1), 6); fill('#ffe9a8');
    g.shadowBlur = 0;
    person(-10, 34, '#2f5fb3'); person(7, 34, '#e0567a');
    g.restore();
    ['rgba(160,185,235,.55)', 'rgba(205,220,248,.8)', '#f4f8ff'].forEach((c, n) => {
      for (let i = 0; i < 14; i++) oval(wrap(i * (W + 200) / 14 + t * (8 + n * 7), 100), H * (.91 + n * .04) + Math.sin(t + i + n) * 4, 90, 34 + (i % 3) * 9, c);
    });
  }

  const scenes = [null, ho, pho, tau, dom, may], ten = ['Làng', 'Hồ băng', 'Thị trấn', 'Tàu', 'Đom đóm', 'Mây'];
  let mode, bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;top:8px;left:0;right:0;z-index:7;display:flex;flex-wrap:wrap;justify-content:center;gap:6px';
  function chon(n) {
    mode = n; window.matDat = n;
    document.querySelector('.ground').style.display = n ? 'none' : '';
    [...bar.children].forEach((b, i) => b.style.background = i === n ? '#3f9b5f' : 'rgba(255,255,255,.18)');
  }
  ten.forEach((name, i) => {
    const b = document.createElement('button');
    b.textContent = name; b.type = 'button';
    b.style.cssText = 'border:0;border-radius:20px;padding:6px 12px;color:#fff;font:inherit;cursor:pointer';
    b.onclick = () => chon(i); bar.appendChild(b);
  });
  if (HIEN_NUT) document.body.appendChild(bar);
  chon(MAC_DINH);

  let last = 0;
  requestAnimationFrame(function frame(ms) {
    requestAnimationFrame(frame);
    const t = ms / 1000, dt = Math.min(.05, t - last); last = t;
    g.clearRect(0, 0, W, H);
    if (scenes[mode]) scenes[mode](t, dt);
  });
})();
