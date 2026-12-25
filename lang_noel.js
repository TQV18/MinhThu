/* Làng Noel ở trang nhập pass và trang trái tim: nhà, cây thông, người và thú đi qua lại. */
(() => {
  const cv = document.createElement('canvas');
  cv.style.cssText = 'z-index:4;pointer-events:none;opacity:0;transition:opacity 1.2s';
  document.body.appendChild(cv);
  const g = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H;
  function size() {
    const D = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * D; cv.height = H * D;
    g.setTransform(D, 0, 0, D, 0, 0);
  }
  addEventListener('resize', size);
  size();
 
  const box = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); };
  const oval = (x, y, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.3); g.fill(); };
  const poly = (p, c) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.fill(); };
  const line = (p, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.stroke(); };
  const at = (x, y, s, fn) => { g.save(); g.translate(x, y); g.scale(s, s); fn(); g.restore(); };
  const bulbs = ['#ff5a4d', '#f3d36b', '#8fe3b4', '#6ec6ff'];

  /* gốc toạ độ = giữa chân nhà */
  function house(t, wall, roof, n) {
    for (let i = 0; i < 4; i++) {                              // khói
      const k = (t * .25 + i / 4 + n * .3) % 1;
      dot(26 + Math.sin(k * 6) * 6, -112 - k * 45, 4 + k * 8, `rgba(220,230,250,${.45 * (1 - k)})`);
    }
    box(20, -110, 13, 35, '#8d4a3c'); box(18, -113, 17, 6, '#fff');
    box(-42, -68, 84, 68, wall);
    poly([[-54, -62], [0, -118], [54, -62]], roof);
    line([[-52, -65], [0, -118], [52, -65]], '#fff', 9);
    dot(0, -84, 9, '#ffe7a0');
    const glow = .8 + .2 * Math.sin(t * 2 + n * 2);
    g.shadowColor = '#ffcf5c'; g.shadowBlur = 14;
    for (const x of [-34, 14]) box(x, -47, 20, 20, `rgba(255,218,120,${glow})`);
    g.shadowBlur = 0;
    for (const x of [-34, 14]) { line([[x + 10, -47], [x + 10, -27]], wall, 2); line([[x, -37], [x + 20, -37]], wall, 2); box(x - 2, -27, 24, 4, '#fff'); }
    box(-10, -36, 20, 36, '#6b3f2a'); dot(5, -17, 2, '#f3d36b');
    g.strokeStyle = '#3f9b5f'; g.lineWidth = 4; g.beginPath(); g.arc(0, -26, 5, 0, 6.3); g.stroke(); dot(0, -21, 2.5, '#ff3b30');
    for (let i = 0; i <= 8; i++) dot(-42 + i * 10.5, -61 + (i % 2) * 3, 2.6, bulbs[(i + Math.floor(t * 2)) % 4]);
    oval(0, 1, 56, 6, '#fff');
  }

  function pine(t) {
    box(-4, -12, 8, 12, '#6b3f2a');
    [[-10, 30], [-30, 24], [-50, 18]].forEach(([y, w]) => {
      poly([[-w, y], [0, y - 34], [w, y]], '#1f6b4a');
      line([[-w, y], [-w / 2, y - 3], [0, y], [w / 2, y - 3], [w, y]], '#e8f2ff', 3);
    });
    for (let i = 0; i < 7; i++) dot(Math.sin(i * 2.4) * (18 - i * 2), -18 - i * 8, 2.5, bulbs[(i + Math.floor(t * 3)) % 4]);
    dot(0, -86, 4, '#f3d36b');
  }

  function snowman(t) {
    oval(0, 0, 30, 5, '#fff');
    dot(0, -18, 19, '#fff'); dot(0, -45, 13, '#fff');
    line([[-11, -47], [-28, -58 + Math.sin(t * 3) * 6]], '#6b3f2a', 3);
    line([[11, -47], [26, -38]], '#6b3f2a', 3);
    dot(-4, -49, 1.8, '#1b120c'); dot(5, -49, 1.8, '#1b120c');
    poly([[0, -46], [15, -43], [0, -41]], '#f5862a');
    line([[-10, -35], [10, -35], [13, -22]], '#d8342c', 5);
    dot(0, -23, 2, '#1d2b4f'); dot(0, -13, 2, '#1d2b4f');
    box(-12, -59, 24, 4, '#1d2b4f'); box(-8, -72, 16, 14, '#1d2b4f'); box(-8, -63, 16, 3, '#d8342c');
  }

  /* người & thú: quay mặt sang phải, chân ở y = 0 */
  const legs = (xs, top, k, c, w) => xs.forEach((x, i) => line([[x, top], [x + (i % 2 ? -k : k), 0]], c, w));
  const hat = (y) => { poly([[-9, y], [9, y], [-11, y - 15]], '#d8342c'); line([[-9, y], [9, y]], '#fff', 4); dot(-11, y - 15, 3.5, '#fff'); };

  function person(k, coat, pants) {
    legs([-3, 3], -16, k * 7, pants, 5);
    poly([[-10, -13], [-6, -36], [6, -36], [10, -13]], coat);
    line([[0, -31], [-k * 9, -19]], coat, 5);
    dot(0, -44, 8.5, '#f6c9a8'); dot(4, -45, 1.3, '#1b120c'); dot(3, -41, 2, 'rgba(255,110,140,.5)');
    line([[-6, -36], [6, -36]], '#8fe3b4', 4);
    hat(-50);
  }
  function couple(k) {
    at(-13, 0, 1, () => person(k, '#2f5fb3', '#1d2b4f'));
    at(13, 0, .92, () => person(-k, '#e0567a', '#4a2540'));
    line([[-11, -22], [0, -19], [11, -21]], '#f6c9a8', 3.5);
    const y = -76 - Math.abs(k) * 4;                           // trái tim nhỏ
    dot(-3, y, 4, '#ff6f91'); dot(3, y, 4, '#ff6f91'); poly([[-7, y + 1], [7, y + 1], [0, y + 9]], '#ff6f91');
  }
  const child = (k) => at(0, 0, .7, () => person(k, '#3f9b5f', '#5a3b2a'));

  function dog(k) {
    legs([-10, -5, 8, 12], -11, k * 5, '#c98a4b', 3.5);
    oval(0, -13, 15, 8, '#dca05c');
    line([[-13, -16], [-20, -25 + k * 4]], '#dca05c', 4);
    dot(15, -21, 8, '#dca05c'); oval(11, -22, 3.5, 7, '#8a5a36');
    oval(22, -19, 5, 4, '#f4e3cc'); dot(26, -20, 2, '#1b120c'); dot(17, -23, 1.3, '#1b120c');
    line([[8, -17], [15, -13]], '#d8342c', 3);
  }
  function cat(k) {
    legs([-8, -4, 6, 10], -9, k * 4, '#e9edf5', 3);
    oval(0, -11, 12, 7, '#f4f8ff');
    line([[-11, -13], [-18, -20], [-15 + k * 3, -28]], '#f4f8ff', 3.5);
    dot(12, -19, 7, '#f4f8ff');
    poly([[6, -23], [8, -31], [12, -25]], '#f4f8ff'); poly([[12, -25], [17, -31], [18, -22]], '#f4f8ff');
    dot(15, -20, 1.3, '#1b120c'); dot(19, -17, 1.2, '#ff6f91');
  }
  function penguin(k) {
    g.rotate(k * .14);
    oval(-4, -1, 5, 2.5, '#f5a623'); oval(5, -1, 5, 2.5, '#f5a623');
    oval(0, -18, 12, 17, '#1d2b4f'); oval(3, -15, 8, 12, '#fff');
    dot(4, -27, 1.6, '#1b120c'); poly([[9, -26], [17, -23], [9, -21]], '#f5a623');
    hat(-33);
  }

  const walkers = [
    { f: couple, x: .15, v: 26, lane: .945 },
    { f: dog, x: .05, v: 38, lane: .965 },
    { f: child, x: .7, v: -30, lane: .93 },
    { f: cat, x: .55, v: -22, lane: .975 },
    { f: penguin, x: .9, v: -16, lane: .955 }
  ].sort((a, b) => a.lane - b.lane);

  let last = 0;
  function frame(ms) {
    requestAnimationFrame(frame);
    const t = ms / 1000, dt = Math.min(.05, t - last); last = t;
    const on = typeof stage !== 'undefined' &&
    (stage === 'tree' || stage === 'msg' || stage === 'heart'); // biến stage của file chính
    cv.style.opacity = on ? 1 : 0;
    if (!on) return;
    g.clearRect(0, 0, W, H);
    const T = still ? 0 : t;
    const s = Math.max(.5, Math.min(1.3, Math.min(H * .2, W * .22) / 130));
    const wide = W > 700;
    (wide ? [.03, .16, .84, .97] : [.05, .34, .67, .95]).forEach(x => at(x * W, H * .9, s * .9, () => pine(T)));
    const homes = wide ? [[.09, '#b3453f', '#5b2530'], [.23, '#3f6fa8', '#22385e'], [.77, '#4f8a68', '#24503c'], [.91, '#c07a3e', '#6b3b26']]
                       : [[.18, '#b3453f', '#5b2530'], [.5, '#3f6fa8', '#22385e'], [.82, '#4f8a68', '#24503c']];
    homes.forEach(([x, wall, roof], n) => at(x * W, H * .905, s, () => house(T, wall, roof, n)));

    at(W * (wide ? .69 : .66), H * .925, s, () => snowman(T));

    const ws = Math.max(.7, Math.min(1.3, H / 700));
    for (const w of walkers) {
      if (!still) w.x += w.v * dt / W;
      const m = 60 / W;
      if (w.x > 1 + m) w.x = -m;
      if (w.x < -m) w.x = 1 + m;
      at(w.x * W, H * w.lane, ws, () => {
        if (w.v < 0) g.scale(-1, 1);
        w.f(still ? 0 : Math.sin(t * Math.abs(w.v) * .25));
      });
    }
  }
  requestAnimationFrame(frame);
})();

/* Cực quang, trăng, sao băng (nền trời). */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H;
  const make = (z) => {
    const c = document.createElement('canvas');
    c.style.cssText = `z-index:${z};pointer-events:none`;
    document.body.appendChild(c);
    return [c, c.getContext('2d')];
  };
  const [sc, sky] = make(0);
  function size() {
    const D = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    sc.width = W * D; sc.height = H * D; sky.setTransform(D, 0, 0, D, 0, 0);
  }
  addEventListener('resize', size);
  size();

  const grads = [150, 185, 275].map(h => {
    const gr = sky.createLinearGradient(0, 0, 0, 1);
    gr.addColorStop(0, `hsla(${h},90%,65%,0)`); gr.addColorStop(.7, `hsla(${h},90%,65%,.2)`); gr.addColorStop(1, `hsla(${h},90%,65%,0)`);
    return gr;
  });

  function drawSky(t) {
    sky.clearRect(0, 0, W, H);
    grads.forEach((gr, n) => {
      for (let x = 0; x < W; x += 6) {
        const u = x / W * 6;
        const y = H * (.04 + n * .07) + Math.sin(u + t * .25 + n * 2) * H * .06 + Math.sin(u * 2.3 - t * .4) * H * .025;
        sky.save(); sky.translate(x, y); sky.scale(1, H * (.22 + .08 * Math.sin(u * 3 + t * .6 + n)));
        sky.fillStyle = gr; sky.fillRect(0, 0, 6, 1); sky.restore();
      }
    });
    const mx = W * .85, my = H * .12, r = Math.min(34, W * .07);   // trăng
    sky.shadowColor = '#fff3c4'; sky.shadowBlur = 40; sky.fillStyle = '#fff3c4';
    sky.beginPath(); sky.arc(mx, my, r, 0, 6.3); sky.fill(); sky.shadowBlur = 0;
    const k = (t % 7) / .9;                                        // sao băng mỗi 7 giây
    if (k < 1 && !still) {
      const x = W * (.1 + .5 * k), y = H * (.08 + .2 * k);
      sky.strokeStyle = `rgba(255,255,255,${1 - k})`; sky.lineWidth = 2;
      sky.beginPath(); sky.moveTo(x, y); sky.lineTo(x - 70, y - 28); sky.stroke();
    }
  }

  function frame(ms) {
    requestAnimationFrame(frame);
    const t = ms / 1000;
    drawSky(still ? 0 : t);
  }
  requestAnimationFrame(frame);
})();
