/* Hiệu ứng trang nhập pass: gió, tuần lộc, ông già Noel.
   Thêm <script src="hieu-ung.js"></script> ngay trước </body>. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lock = document.getElementById('lock');
  const cv = document.createElement('canvas');
  cv.style.cssText = 'z-index:2;pointer-events:none;transition:opacity .8s';
  document.body.appendChild(cv);
  const g = cv.getContext('2d');
  let W, H;
  function size() {
    const D = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * D; cv.height = H * D;
    g.setTransform(D, 0, 0, D, 0, 0);
  }
  addEventListener('resize', size); 
  size();

  const R = Math.random;
  const winds = Array.from({ length: 9 }, () => ({ x: R(), y: R() * .8, len: 90 + R() * 130, v: .12 + R() * .18, ph: R() * 6.3 }));
  const snow = Array.from({ length: 80 }, () => ({ x: R(), y: R(), r: 1 + R() * 2, v: .12 + R() * .25, ph: R() * 6.3 }));
  const dust = [];

  const dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); };
  const oval = (x, y, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.3); g.fill(); };
  const line = (pts, c, w) => {
    g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round';
    g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
  };
  const shape = (d, c) => { g.fillStyle = c; g.fill(new Path2D(d)); };

  function deer(x, y, t, lead) {
    g.save(); g.translate(x, y + Math.sin(t * 6 + x) * 3);
    const k = Math.sin(t * 9 + x) * 7;
    line([[-12, 4], [-17 - k, 15], [-20 - k, 23]], '#8a5a36', 3.5);
    line([[-7, 5], [-9 + k, 16], [-8 + k, 24]], '#a56d42', 3.5);
    line([[9, 5], [13 - k, 16], [12 - k, 24]], '#8a5a36', 3.5);
    line([[13, 3], [21 + k, 13], [26 + k, 19]], '#a56d42', 3.5);
    oval(0, 0, 18, 10, '#b97a48');
    line([[12, -3], [20, -16]], '#b97a48', 8);
    oval(24, -19, 10, 7, '#b97a48');
    dot(-18, -4, 4, '#f4e3cc');
    line([[21, -24], [17, -35], [10, -39]], '#e9cf96', 2.5);
    line([[17, -35], [20, -42]], '#e9cf96', 2.5);
    line([[24, -25], [27, -36], [34, -40]], '#e9cf96', 2.5);
    line([[27, -36], [24, -42]], '#e9cf96', 2.5);
    dot(26, -21, 1.6, '#1b120c');
    if (lead) { g.shadowColor = '#ff3b30'; g.shadowBlur = 14; }
    dot(34, -18, lead ? 4 : 2.5, lead ? '#ff3b30' : '#3a2416');
    g.restore();
  }

  function sleigh(t) {
    g.save(); g.translate(0, Math.sin(t * 5) * 3);
    oval(-31, -16, 15, 17, '#8b6a45');                       // túi quà
    line([[-36, -31], [-28, -33]], '#f3d36b', 3);
    oval(-7, -13, 14, 16, '#d8342c');                        // thân
    dot(-3, -32, 9, '#f6c9a8');                              // mặt
    oval(0, -25, 9, 8, '#fff');                              // râu
    shape('M-12 -37 Q-8 -54 -24 -48 Q-13 -46 6 -37 Z', '#d8342c'); // mũ
    line([[-12, -37], [6, -37]], '#fff', 4);
    dot(-24, -48, 4, '#fff');
    dot(1, -33, 1.4, '#1b120c');
    line([[-3, -17], [14, -13 + Math.sin(t * 8) * 3]], '#d8342c', 6); // tay
    shape('M-48 -20 Q-44 2 -28 6 L20 6 Q36 2 32 -18 Q24 -4 8 -8 L-30 -8 Q-42 -8 -48 -20 Z', '#b3202a');
    line([[-46, 15], [26, 15], [38, 10], [37, 2]], '#f3d36b', 3.5);
    line([[-26, 6], [-28, 15]], '#f3d36b', 3);
    line([[14, 6], [16, 15]], '#f3d36b', 3);
    g.restore();
  }

  let last = 0;
  function frame(ms) {
    requestAnimationFrame(frame);
    const t = ms / 1000, dt = Math.min(.05, t - last); last = t;
    const on = lock.classList.contains('on');
    cv.style.opacity = on ? 1 : 0;
    if (!on) return;
    g.clearRect(0, 0, W, H);
    const gust = 1 + .6 * Math.sin(t * .7);                  // gió lúc mạnh lúc nhẹ

    for (const w of winds) {
      w.x += w.v * gust * dt;
      if (w.x * W > W + w.len) { w.x = -.3; w.y = R() * .8; }
      const x = w.x * W, y = w.y * H + Math.sin(t + w.ph) * 12, L = w.len;
      const gr = g.createLinearGradient(x - L, 0, x, 0);
      gr.addColorStop(0, 'rgba(199,216,242,0)'); gr.addColorStop(1, 'rgba(199,216,242,.4)');
      g.strokeStyle = gr; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(x - L, y);
      g.bezierCurveTo(x - L * .6, y - 16, x - L * .3, y + 14, x, y);
      g.arc(x, y - 7, 7, 1.57, -2.2, true);                  // đuôi gió cuộn
      g.stroke();
    }
    for (const f of snow) {
      f.x += f.v * gust * dt; f.y += f.v * .35 * dt;
      if (f.x > 1.02) f.x = -.02;
      if (f.y > 1.02) f.y = -.02;
      dot(f.x * W, f.y * H + Math.sin(t * 2 + f.ph) * 6, f.r, 'rgba(244,248,255,.7)');
    }

    // đoàn xe bay từ trái sang phải, khoảng 11 giây một lượt
    const s = Math.max(.55, Math.min(1.1, W / 800));
    const x = -240 * s + ((t / 11 + .2) % 1) * (W + 300 * s);
    const y = Math.max(60, H * .13) + Math.sin(t * 1.4) * 14;
    if (R() < .5) dust.push({ x: x - 45 * s, y: y + 12 * s, a: 1 });
    for (let i = dust.length - 1; i >= 0; i--) {
      const p = dust[i];
      p.a -= dt * .9; p.y += dt * 14;
      if (p.a <= 0) dust.splice(i, 1);
      else dot(p.x, p.y + Math.sin(p.x) * 5, 2 * p.a, `rgba(243,211,107,${p.a})`);
    }
    g.save(); g.translate(x, y); g.scale(s, s);
    line([[14, -13], [75, -4], [130, -4], [185, -4]], '#f3d36b', 1.5); // dây cương
    sleigh(t);
    deer(75, -2, t, false); deer(130, -2, t, false); deer(185, -2, t, true);
    g.restore();
  }
  requestAnimationFrame(frame);
})();
