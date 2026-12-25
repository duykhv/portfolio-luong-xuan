/* Phần chuyển động: vệt sáng quanh sách, trang bay, hạt trong từng cảnh, bồ câu, quả cầu */
const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
const TINH_LANG = matchMedia('(prefers-reduced-motion:reduce)').matches;
const CHUOT = matchMedia('(hover:hover) and (pointer:fine)').matches;
const kep = (v, a, b) => Math.max(a, Math.min(b, v)), tron = (a, b, t) => a + (b - a) * t, ngau = (a, b) => a + Math.random() * (b - a);
const muot = (a, b, v) => { v = kep((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

function vai(c, toiDa = 1.5) { // khớp canvas với kích thước hiển thị
  const d = Math.min(devicePixelRatio || 1, toiDa), w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); return [g, w, h];
}
function sao4(g, x, y, r, a, mau = '255,244,214') {
  g.fillStyle = `rgba(${mau},${a})`; g.beginPath();
  for (let i = 0; i < 8; i++) { const k = i % 2 ? r * .16 : r, t = i * Math.PI / 4; g.lineTo(x + Math.cos(t) * k, y + Math.sin(t) * k); }
  g.fill();
}

/* ---------- Mở đầu ---------- */
const dau = $('#dau'), sachEl = $('#sach'), cSau = $('#sau'), cTruoc = $('#truoc');
const trangBay = [], tanLua = [];
function themTrang(x, y, phun) {
  const g = phun ? ngau(-2.6, -.5) : ngau(0, 6.28), v = phun ? ngau(3, 8.5) : 0;
  trangBay.push({ x, y, vx: Math.cos(g) * v, vy: Math.sin(g) * v, a: ngau(0, 6), b: ngau(0, 6), c: ngau(0, 6), va: ngau(-.012, .012) * (phun ? 3 : 1), vb: ngau(-.016, .016) * (phun ? 3 : 1), vc: ngau(-.005, .005), s: ngau(.7, 1.25), t: 0, song: phun ? ngau(150, 280) : Infinity, f: ngau(0, 9) });
}
function veTrang(g, p, co) {
  const W = 23 * p.s * co, H = 31 * p.s * co, ca = Math.cos(p.a), sa = Math.sin(p.a), cb = Math.cos(p.b), sb = Math.sin(p.b), cc = Math.cos(p.c), sc = Math.sin(p.c);
  const q = (u, v) => { const z0 = Math.sin((u + 1) * 1.5) * W * .42, x1 = u * W, y1 = v * H; const y2 = y1 * ca - z0 * sa, z2 = y1 * sa + z0 * ca, x3 = x1 * cb + z2 * sb, z3 = -x1 * sb + z2 * cb, k = 1 + z3 / 620; return [p.x + (x3 * cc - y2 * sc) * k, p.y + (x3 * sc + y2 * cc) * k]; };
  const sang = Math.abs(ca * cb); g.globalAlpha = Math.min(1, p.t / 25) * (p.song === Infinity ? .94 : kep((p.song - p.t) / 45, 0, 1));
  const N = 5; for (let i = 0; i < N; i++) {
    const u0 = i / N * 2 - 1, u1 = (i + 1) / N * 2 - 1, k = kep(sang * .55 + .45 + (i - 2) * .06, .3, 1);
    g.fillStyle = `rgb(${tron(96, 255, k) | 0},${tron(146, 249, k) | 0},${tron(172, 234, k) | 0})`;
    const a = q(u0, -1), b = q(u1 + .03, -1), c = q(u1 + .03, 1), d = q(u0, 1); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.fill();
  }
  g.globalAlpha = 1;
}
/* Hai sao chổi: một quấn quanh sách, một vòng qua tên. z>0 là phía trước */
function duong(k, t, B, W, H) {
  if (k === 0) { const r = B.w * (.63 + .07 * Math.sin(t * .37)); return [B.x + Math.cos(t) * r, B.y + Math.sin(t) * B.w * .17 + Math.cos(t * .5 + .6) * B.w * .13, Math.sin(t)]; }
  const rx = Math.min(W * .4, B.w * 1.05), u = t * .8 + 2; return [W / 2 + Math.cos(u) * rx, B.ten + Math.sin(u) * B.w * .13 - Math.cos(u) * B.w * .17, Math.sin(u)];
}
function veVet(gs, gt, k, t, B, W, H, mo) {
  const N = k ? 105 : 150, D = k ? .034 : .044; let p0 = duong(k, t, B, W, H);
  for (let i = 1; i < N; i++) {
    const p = duong(k, t - i * D, B, W, H), f = 1 - i / N, z = (p[2] + p0[2]) / 2, g = z > -.06 ? gt : gs, m = (z > 0 ? 1 : .62) * mo, w = B.w * (k ? .007 : .0115) * f * (.72 + z * .3);
    g.strokeStyle = `rgba(255,${206 + 34 * f | 0},${128 + 90 * f | 0},${.13 * f * m})`; g.lineWidth = w * 6.5; g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p[0], p[1]); g.stroke();
    g.strokeStyle = `rgba(255,${236 + 12 * f | 0},${196 + 44 * f | 0},${.95 * f * f * m})`; g.lineWidth = Math.max(.5, w); g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p[0], p[1]); g.stroke();
    p0 = p;
  }
  const h = duong(k, t, B, W, H), g = h[2] > 0 ? gt : gs, R = B.w * (k ? .05 : .075); const q = g.createRadialGradient(h[0], h[1], 0, h[0], h[1], R); q.addColorStop(0, `rgba(255,250,232,${.95 * mo})`); q.addColorStop(.25, `rgba(255,226,160,${.4 * mo})`); q.addColorStop(1, 'rgba(255,214,130,0)'); g.fillStyle = q; g.fillRect(h[0] - R, h[1] - R, R * 2, R * 2); sao4(g, h[0], h[1], R * .82, .95 * mo);
  return h;
}
let pDau = 0, xChuot = 0, yChuot = 0, cx = 0, cy = 0, nhip = 0;
const khung = $('#khung'), tieuDe = $('#tieuDe'), choSach = $('#choSach'), sangLen = $('#sangLen'), cotEl = $('.cot'), tvEl = $('.thienvan'), mayChan = $('.may-chan');
if (CHUOT) addEventListener('pointermove', (e) => { xChuot = e.clientX / innerWidth - .5; yChuot = e.clientY / innerHeight - .5; }, { passive: true });

function veDau(now) {
  const r = dau.getBoundingClientRect(); if (r.bottom < 0) return;
  const dich = TINH_LANG ? 0 : kep(-r.top / (r.height - innerHeight), 0, 1); pDau = Math.abs(dich - pDau) < .0004 ? dich : tron(pDau, dich, .16);
  const p = pDau, e = p * p * (3 - 2 * p); cx = tron(cx, xChuot, .05); cy = tron(cy, yChuot, .05);
  khung.style.transform = `translate3d(${-cx * 22}px,${-cy * 12}px,0) scale(${1.03 + e * 3.4})`;
  tieuDe.style.transform = `translate3d(${-cx * 34}px,${-cy * 16 - p * innerHeight * .34}px,0) scale(${1 + p * .5})`; tieuDe.style.opacity = 1 - muot(.14, .46, p);
  choSach.style.transform = `translate3d(${-cx * 62}px,${-cy * 30 + p * p * innerHeight * .95}px,0) scale(${1 + p * .8})`; choSach.style.opacity = 1 - muot(.4, .72, p);
  cotEl.style.transform = `translate3d(${-cx * 90 - e * innerWidth * .5}px,${-cy * 34 + e * innerHeight * .2}px,0) scale(${1 + e * .7})`;
  tvEl.style.transform = `translate3d(${-cx * 100 + e * innerWidth * .5}px,${-cy * 38 + e * innerHeight * .2}px,0) scale(${1 + e * .7})`;
  mayChan.style.transform = `translate3d(${-cx * 120}px,${e * innerHeight * .45}px,0) scale(${1 + e})`;
  sangLen.style.opacity = muot(.56, .96, p);
  const an = p > .12; if (dau.dataset.an !== String(an)) { dau.dataset.an = an; $$('.goc,.chuong', dau).forEach((x) => { x.style.transition = 'opacity .4s'; x.style.opacity = an ? 0 : 1; x.style.pointerEvents = an ? 'none' : ''; }); }
  if (p > .8 && !TINH_LANG) { vai(cSau); vai(cTruoc); return; }

  const [gs, W, H] = vai(cSau, 1.25), [gt] = vai(cTruoc, 1.25), b = sachEl.getBoundingClientRect(), k = r.top > 0 ? r.top : 0, tn = tieuDe.getBoundingClientRect();
  const B = { x: b.left + b.width / 2, y: b.top - k + b.height * .5, w: b.width, ten: tn.top - k + tn.height * .42 }, mo = 1 - muot(.3, .7, p), t = TINH_LANG ? 2.3 : now * .00125;
  gs.lineCap = gt.lineCap = 'butt'; gs.globalCompositeOperation = gt.globalCompositeOperation = 'lighter';
  const h1 = veVet(gs, gt, 0, t, B, W, H, mo), h2 = veVet(gs, gt, 1, t, B, W, H, mo * .9);
  if (!TINH_LANG) {
    nhip++; if (tanLua.length < 120) { if (nhip % 2) tanLua.push({ x: h1[0], y: h1[1], vx: ngau(-.5, .5), vy: ngau(-.4, .6), s: ngau(.6, 2), t: 0, l: ngau(35, 80) }); if (nhip % 3 === 0) tanLua.push({ x: B.x + ngau(-.13, .13) * B.w, y: B.y - B.w * .17, vx: ngau(-.7, .7), vy: ngau(-2.1, -.7), s: ngau(.7, 2.4), t: 0, l: ngau(50, 120) }); }
  }
  for (let i = tanLua.length; i--;) { const q = tanLua[i]; q.t++; q.x += q.vx; q.y += q.vy; q.vy *= .992; const f = 1 - q.t / q.l; if (f <= 0) { tanLua.splice(i, 1); continue; } if (q.s > 1.7) sao4(gt, q.x, q.y, q.s * 3.4, f * mo); else { gt.fillStyle = `rgba(255,236,186,${f * mo})`; gt.beginPath(); gt.arc(q.x, q.y, q.s, 0, 7); gt.fill(); } }
  gt.globalCompositeOperation = gs.globalCompositeOperation = 'source-over';
  if (!trangBay.length) for (let i = 0; i < (W < 700 ? 5 : 9); i++) themTrang(ngau(.06, .94) * W, ngau(.12, .9) * H, false);
  const co = kep(W / 1300, .62, 1.15) * (1 + p);
  for (let i = trangBay.length; i--;) {
    const q = trangBay[i]; if (!TINH_LANG) { q.t++; q.a += q.va; q.b += q.vb; q.c += q.vc; q.vx *= .975; q.vy *= .975; q.x += q.vx + Math.sin(now * .0004 + q.f) * .35; q.y += q.vy - .16 + Math.cos(now * .0005 + q.f) * .22; } else q.t = 99;
    if (q.t > q.song) { trangBay.splice(i, 1); continue; } if (q.y < -60) { q.y = H + 50; q.x = ngau(.05, .95) * W; }
    gt.save(); gt.globalAlpha = mo; veTrang((q.y < tn.bottom - k + 14 || (q.s < .86 && q.song === Infinity)) ? gs : gt, q, co); gt.restore();
  }
}

/* ---------- Hạt trong sáu cảnh ---------- */
const HAT = {
  the: { n: 13, tao: (W, H) => ({ x: W / 2 + ngau(-.26, .26) * Math.min(W, 1100), y: ngau(.1, .62) * H, r: ngau(0, 6), vr: ngau(-.008, .008), vy: ngau(-.28, -.08), vx: ngau(-.12, .12), s: ngau(5, 13), f: ngau(0, 6) }),
    ve(g, q, t) { g.save(); g.translate(q.x, q.y); g.rotate(q.r + Math.sin(t * .0006 + q.f) * .4); g.scale(1, .35 + .65 * Math.abs(Math.cos(t * .0008 + q.f))); g.fillStyle = 'rgba(244,226,188,.86)'; g.fillRect(-q.s, -q.s * .66, q.s * 2, q.s * 1.32); g.fillStyle = 'rgba(90,72,46,.4)'; g.fillRect(-q.s * .7, -q.s * .26, q.s * 1.4, 1); g.fillRect(-q.s * .7, q.s * .1, q.s, 1); g.restore(); } },
  sao: { n: 90, tao: (W, H) => ({ x: ngau(0, 1) * W, y: ngau(0, .56) ** 1.2 * H, s: ngau(.4, 1.5), f: ngau(0, 6), to: Math.random() < .09, vx: 0, vy: 0, r: 0, vr: 0 }),
    ve(g, q, t) { const a = .35 + .6 * Math.abs(Math.sin(t * .0009 + q.f)); if (q.to) sao4(g, q.x, q.y, 9 * a + 3, a, '232,244,255'); else { g.fillStyle = `rgba(228,241,255,${a})`; g.beginPath(); g.arc(q.x, q.y, q.s, 0, 7); g.fill(); } } },
  phan: { n: 34, tao: (W, H) => ({ x: ngau(0, 1) * W, y: ngau(.25, 1) * H, s: ngau(1.2, 3.6), f: ngau(0, 6), vx: ngau(.1, .5), vy: ngau(-.35, -.05), r: 0, vr: 0 }),
    ve(g, q, t) { const a = .4 + .45 * Math.sin(t * .001 + q.f); g.fillStyle = `rgba(255,250,222,${Math.abs(a)})`; g.beginPath(); g.arc(q.x + Math.sin(t * .0007 + q.f) * 18, q.y, q.s, 0, 7); g.fill(); } },
  la: { n: 20, tao: (W, H) => ({ x: ngau(.24, .8) * W, y: ngau(-.1, 1) * H, s: ngau(5, 11), f: ngau(0, 6), vx: ngau(.12, .6), vy: ngau(.35, .9), r: ngau(0, 6), vr: ngau(-.02, .02), m: Math.random() < .55 }),
    ve(g, q, t) { g.save(); g.translate(q.x + Math.sin(t * .0009 + q.f) * 22, q.y); g.rotate(q.r); g.scale(1, .35 + .65 * Math.abs(Math.sin(t * .0011 + q.f))); g.fillStyle = q.m ? 'rgba(222,176,98,.95)' : 'rgba(128,162,176,.95)'; g.beginPath(); g.moveTo(-q.s, 0); g.quadraticCurveTo(0, -q.s * .8, q.s, 0); g.quadraticCurveTo(0, q.s * .8, -q.s, 0); g.fill(); g.restore(); } },
  canh: { n: 26, tao: (W, H) => ({ x: W / 2 + ngau(-.34, .42) * W, y: ngau(.05, .9) * H, s: ngau(4, 10), f: ngau(0, 6), vx: ngau(.12, .5), vy: ngau(.12, .5), r: ngau(0, 6), vr: ngau(-.02, .02), m: Math.random() < .5 }),
    ve(g, q, t) { g.save(); g.translate(q.x + Math.sin(t * .0008 + q.f) * 20, q.y); g.rotate(q.r); g.scale(1, .4 + .6 * Math.abs(Math.cos(t * .0009 + q.f))); g.fillStyle = q.m ? 'rgba(82,138,224,.92)' : 'rgba(250,250,255,.94)'; g.beginPath(); g.moveTo(0, q.s); g.bezierCurveTo(-q.s * 1.2, q.s * .2, -q.s * .8, -q.s, 0, -q.s * .55); g.bezierCurveTo(q.s * .8, -q.s, q.s * 1.2, q.s * .2, 0, q.s); g.fill(); g.restore(); } },
  bui: { n: 46, tao: (W, H) => ({ x: ngau(0, 1) * W, y: ngau(0, 1) * H, s: ngau(.7, 2.6), f: ngau(0, 6), vx: ngau(-.12, .16), vy: ngau(-.3, -.05), r: 0, vr: 0, to: Math.random() < .13 }),
    ve(g, q, t) { const a = .3 + .6 * Math.abs(Math.sin(t * .0008 + q.f)); if (q.to) sao4(g, q.x, q.y, q.s * 5 * a + 3, a); else { g.fillStyle = `rgba(255,240,200,${a})`; g.beginPath(); g.arc(q.x, q.y, q.s, 0, 7); g.fill(); } } }
};
function veHat(c, now) {
  const K = HAT[c.dataset.hat], [g, W, H] = vai(c, 1.25); if (!W) return;
  if (!c.ds || c.rong !== W) { c.rong = W; c.ds = Array.from({ length: Math.round(K.n * kep(W / 1200, .55, 1.3)) }, () => K.tao(W, H)); }
  for (const q of c.ds) { q.x += q.vx; q.y += q.vy; q.r += q.vr; if (q.y < -30) q.y = H * .7; if (q.y > H + 30) q.y = -20; if (q.x > W + 40) q.x = -30; if (q.x < -40) q.x = W + 30; K.ve(g, q, now); }
  if (c.dataset.hat === 'sao') { // sao băng thỉnh thoảng vụt qua
    c.bg = c.bg || { t: -120, x: .2, y: .1 }; const s = c.bg; s.t++; if (s.t > 420) { s.t = 0; s.x = ngau(.05, .6); s.y = ngau(.04, .24); }
    if (s.t >= 0 && s.t < 60) { const f = s.t / 60, x = (s.x + f * .34) * W, y = s.y * H + f * .16 * W, L = g.createLinearGradient(x, y, x - 150, y - 70); L.addColorStop(0, `rgba(255,255,255,${Math.sin(f * 3.14)})`); L.addColorStop(1, 'rgba(255,255,255,0)'); g.strokeStyle = L; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 150, y - 70); g.stroke(); sao4(g, x, y, 9, Math.sin(f * 3.14)); }
  }
}

/* ---------- Sáu cảnh xếp chồng ---------- */
let CANH = [], bacHienTai = -1;
function capNhatCanh(now) {
  const n = CANH.length; if (!n) return; const H = innerHeight, tops = CANH.map((c) => c.getBoundingClientRect().top); let chinh = -1;
  CANH.forEach((c, i) => {
    const v = kep(tops[i] / H, 0, 1), r = i < n - 1 ? 1 - kep(tops[i + 1] / H, 0, 1) : 0, thay = tops[i] < H * 1.05 && tops[i] > -H * 1.02 && r < .999;
    if (thay) { c.style.setProperty('--v', TINH_LANG ? 0 : v.toFixed(4)); if (v < .4) c.classList.add('toi-noi'); if (!TINH_LANG || !c.ve1) { veHat(c.hatC, now); c.ve1 = 1; } }
    c.style.visibility = r >= .999 && i < n - 1 ? 'hidden' : ''; if (v < .5) chinh = i;
  });
  const trong = tops[0] < H * .5 && $('#tong-ket').getBoundingClientRect().top > H * .5; if (!trong) chinh = -1;
  if (chinh !== bacHienTai) { bacHienTai = chinh; $('#bac').classList.toggle('hien', chinh >= 0); $$('#bac a').forEach((a, i) => i === chinh ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }
}

/* ---------- Quả cầu thiên văn ---------- */
const cauC = $('#cau'), CAU = { ry: .5, rx: -.32, vy: .0035, vx: 0, nut: [], chon: 0, keo: null };
function dungCau(n) { for (let i = 0; i < n; i++) { const v = i % 3, a = i / n * Math.PI * 2 + v * .5; CAU.nut.push({ v, a }); } }
const VONG = [[1.18, .1], [-.5, .9], [.16, -1.05]]; // nghiêng của ba vành
function diemVong(v, a, R) { let x = Math.cos(a) * R, y = 0, z = Math.sin(a) * R; const [i, j] = VONG[v]; let y1 = y * Math.cos(i) - z * Math.sin(i), z1 = y * Math.sin(i) + z * Math.cos(i); let x1 = x * Math.cos(j) - y1 * Math.sin(j), y2 = x * Math.sin(j) + y1 * Math.cos(j); const cy = Math.cos(CAU.ry), sy = Math.sin(CAU.ry), x2 = x1 * cy + z1 * sy, z2 = -x1 * sy + z1 * cy, c = Math.cos(CAU.rx), s = Math.sin(CAU.rx); return [x2, y2 * c - z2 * s, y2 * s + z2 * c]; }
function veCau(now) {
  const b = cauC.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || !b.width) return;
  const [g, W, H] = vai(cauC, 2), R = W * .41, X = W / 2, Y = H * .48; if (!CAU.keo && !TINH_LANG) { CAU.ry += CAU.vy; CAU.vy = tron(CAU.vy, .0035, .02); CAU.rx = tron(CAU.rx, -.32, .01); }
  const L = g.createRadialGradient(X, Y, R * .1, X, Y, R * 1.15); L.addColorStop(0, 'rgba(255,250,232,.95)'); L.addColorStop(.5, 'rgba(255,236,190,.34)'); L.addColorStop(1, 'rgba(255,236,190,0)'); g.fillStyle = L; g.fillRect(0, 0, W, H);
  const doan = []; for (let v = 0; v < 3; v++) { const r = R * (1 - v * .13), N = 72; for (let i = 0; i < N; i++) { const p = diemVong(v, i / N * 6.2832, r), q = diemVong(v, (i + 1) / N * 6.2832, r); doan.push([(p[2] + q[2]) / 2, p, q, i, v]); } }
  doan.push([0]); doan.sort((a, b) => a[0] - b[0]);
  for (const d of doan) {
    if (d.length === 1) { const s = R * .33, q = g.createRadialGradient(X - s * .4, Y - s * .5, s * .1, X, Y, s); q.addColorStop(0, '#6fb4d6'); q.addColorStop(.45, '#1f5f86'); q.addColorStop(1, '#0a2c42'); g.fillStyle = q; g.beginPath(); g.arc(X, Y, s, 0, 7); g.fill(); g.strokeStyle = 'rgba(217,179,108,.75)'; g.lineWidth = 1.2; for (let i = 0; i < 5; i++) { const w = Math.cos(CAU.ry * 1 + i * Math.PI / 5); g.beginPath(); g.ellipse(X, Y, Math.abs(w) * s, s, CAU.rx * .4, 0, 7); g.stroke(); } for (const k of [-.5, 0, .5]) { g.beginPath(); g.ellipse(X, Y + k * s, s * Math.sqrt(1 - k * k), s * .16, 0, 0, 7); g.stroke(); } continue; }
    const f = (d[0] / R + 1) / 2, k = 1 + (f - .5) * .3; g.strokeStyle = `rgb(${tron(196, 142, f) | 0},${tron(176, 96, f) | 0},${tron(142, 42, f) | 0})`; g.lineWidth = tron(3, 9.5, f) * W / 520; g.lineCap = 'round'; g.beginPath(); g.moveTo(X + d[1][0] * k, Y + d[1][1] * k); g.lineTo(X + d[2][0] * k, Y + d[2][1] * k); g.stroke();
    g.strokeStyle = `rgba(255,238,196,${.25 + .6 * f})`; g.lineWidth = tron(.6, 2, f) * W / 520; g.beginPath(); g.moveTo(X + d[1][0] * k, Y + d[1][1] * k - 1.5); g.lineTo(X + d[2][0] * k, Y + d[2][1] * k - 1.5); g.stroke();
  }
  CAU.nut.forEach((n, i) => { const p = diemVong(n.v, n.a, R * (1 - n.v * .13)), f = (p[2] / R + 1) / 2, k = 1 + (f - .5) * .3, x = X + p[0] * k, y = Y + p[1] * k, on = i === CAU.chon, r = tron(9, 17, f) * W / 520 * (on ? 1.5 + Math.sin(now * .004) * .1 : 1); n.x = x; n.y = y; n.z = p[2]; g.globalAlpha = on ? 1 : .55 + f * .45; if (on) { const q = g.createRadialGradient(x, y, 0, x, y, r * 2.6); q.addColorStop(0, 'rgba(255,214,120,.9)'); q.addColorStop(1, 'rgba(255,214,120,0)'); g.fillStyle = q; g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); } g.fillStyle = on ? '#0d3b5c' : '#fff'; g.strokeStyle = '#0d3b5c'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); sao4(g, x, y, r * .72, 1, on ? '255,224,161' : '13,59,92'); g.globalAlpha = 1; });
}

/* ---------- Bồ câu bay khắp trang ---------- */
const chim = $('#chim'), chimI = $('i', chim), C = { x: -120, y: 200, tu: null, t: 0, huong: 1, nghi: 90, khung: 0, luot: 0 };
function bayMoi(ngay) {
  const W = innerWidth, H = innerHeight, L = W < 700 ? 60 : 90; C.huong = C.x < W / 2 ? 1 : -1; const s = C.huong, y0 = kep(C.y, H * .14, H * .8), y1 = ngau(.12, .55) * H;
  C.tu = [[s > 0 ? -L : W + L, y0], [W * (s > 0 ? .3 : .7), y0 + ngau(-.22, .12) * H], [W * (s > 0 ? .7 : .3), y1 + ngau(-.1, .2) * H], [s > 0 ? W + L : -L, y1]]; C.t = 0; C.dai = ngau(11, 15) * 60 * kep(W / 1300, .6, 1.2);
}
function bz(p, t) { const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0], a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1]]; }
function veChim(now) {
  if (TINH_LANG || document.querySelector('dialog[open]')) return; if (C.nghi > 0) { if (--C.nghi === 0) { bayMoi(); chim.hidden = false; } return; }
  C.t += (C.nhanh ? 2.4 : 1) / C.dai; if (C.t >= 1) { const e = C.tu[3]; C.x = e[0]; C.y = e[1]; chim.hidden = true; C.nghi = ngau(4, 9) * 60 | 0; C.nhanh = 0; return; }
  const p = bz(C.tu, C.t), q = bz(C.tu, Math.min(1, C.t + .012)), dx = q[0] - p[0], dy = q[1] - p[1], s = dx >= 0 ? 1 : -1, doc = Math.atan2(dy, Math.abs(dx) + .001);
  C.khung += (C.nhanh ? .3 : dy > 1.2 ? .07 : .17); const lk = C.khung % 14, f = lk < 9 ? [0, 1, 2, 3, 4, 3, 5, 1, 0][lk | 0] : 2; // vỗ một nhịp rồi lượn
  chimI.style.backgroundPosition = `${f * 20}% 0`; chim.style.transform = `translate3d(${p[0]}px,${p[1] + Math.sin(now * .002) * 5}px,0) scaleX(${s}) rotate(${kep(doc, -.5, .5) * .7}rad)`; C.px = p[0]; C.py = p[1];
}

/* ---------- Vệt sáng theo chuột ---------- */
const vetC = $('#vet'), VET = []; let vetBan = false;
if (CHUOT && !TINH_LANG) { let lx = 0, ly = 0; addEventListener('pointermove', (e) => { const d = Math.hypot(e.clientX - lx, e.clientY - ly); if (d < 16 || VET.length > 70) return; lx = e.clientX; ly = e.clientY; VET.push({ x: lx + ngau(-5, 5), y: ly + ngau(-5, 5), s: ngau(3, 9), t: 0, l: ngau(28, 56), vy: ngau(.1, .7) }); }, { passive: true }); }
function noSao(x, y, n = 22) { if (TINH_LANG) return; for (let i = 0; i < n; i++) { const a = ngau(0, 6.3), v = ngau(1, 6); VET.push({ x, y, s: ngau(4, 13), t: 0, l: ngau(40, 80), vx: Math.cos(a) * v, vy: Math.sin(a) * v }); } }
function veVetChuot() {
  if (!VET.length) { if (vetBan) { vai(vetC); vetBan = false; } return; } vetBan = true; const [g] = vai(vetC), sang = $('#nav').classList.contains('sang');
  for (let i = VET.length; i--;) { const q = VET[i]; q.t++; if (q.vx) { q.x += q.vx; q.vx *= .95; } q.y += q.vy; if (q.vx) q.vy = q.vy * .95 + .04; const f = 1 - q.t / q.l; if (f <= 0) { VET.splice(i, 1); continue; } sao4(g, q.x, q.y, q.s * (.5 + f * .7), f, sang ? '26,89,196' : '255,236,190'); }
}

/* ---------- Bụi vàng ở phần kết ---------- */
const buiC = $('#bui'); buiC.dataset.hat = 'bui';
let khungHinh = 0, truocDo = 0;
function vongLap(now) {
  requestAnimationFrame(vongLap); if (now - truocDo < 12) return; truocDo = now; // màn 120/144 Hz vẫn chạy đúng nhịp
  if (!document.querySelector('#hop[open]')) {
    veDau(now); capNhatCanh(now); veCau(now); const b = buiC.getBoundingClientRect(); if (b.top < innerHeight && b.bottom > 0 && !(TINH_LANG && khungHinh)) veHat(buiC, now);
  }
  veChim(now); veVetChuot(); khungHinh++;
}
