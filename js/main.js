/* Dựng nội dung và tương tác */
const nho = { get: (k, m) => { try { return JSON.parse(localStorage.getItem('lx-' + k)) ?? m; } catch { return m; } }, set: (k, v) => { try { localStorage.setItem('lx-' + k, JSON.stringify(v)); } catch {} } };
const daXem = new Set(nho.get('xem', []));
const doi = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- Đọc tiếng Anh bằng giọng của trình duyệt ---------- */
function docAnh(t) { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace('’', "'")); u.lang = 'en-GB'; u.rate = .9; const v = speechSynthesis.getVoices().find((x) => /^en[-_]GB/.test(x.lang)) || speechSynthesis.getVoices().find((x) => /^en/.test(x.lang)); if (v) u.voice = v; speechSynthesis.speak(u); }

/* ---------- Rút trang từ sách ---------- */
let cum = -1; const trangRut = $('#trangRut');
function rutTrang() {
  cum = (cum + 1) % CUM.length; const [a, b, c] = CUM[cum]; $('.tr-an').textContent = a; $('.tr-en').textContent = b; $('.tr-vi').textContent = c;
  trangRut.hidden = false; trangRut.classList.remove('ra'); void trangRut.offsetWidth; trangRut.classList.add('ra'); $('#goiY').classList.add('an');
  const s = sachEl.getBoundingClientRect(); if (!TINH_LANG) for (let i = 0; i < 9; i++) themTrang(s.left + s.width / 2, s.top + s.height * .3, true); noSao(s.left + s.width / 2, s.top + s.height * .3, 18);
}
sachEl.addEventListener('click', rutTrang); $('.tr-tiep').addEventListener('click', rutTrang);
$('.tr-nghe').addEventListener('click', () => docAnh(CUM[cum][1]));
function catTrang() { if (trangRut.hidden) return; trangRut.hidden = true; $('#goiY').classList.remove('an'); }
$('.tr-dong').addEventListener('click', () => { catTrang(); sachEl.focus({ preventScroll: true }); });
addEventListener('scroll', () => { if (scrollY > innerHeight * .25) catTrang(); $('#goiY').classList.toggle('an', scrollY > 60 || !trangRut.hidden); }, { passive: true });

/* ---------- Sổ tay ---------- */
const so = $('#so'), HEP = matchMedia('(max-width:760px),(max-aspect-ratio:4/5)'); let trangSo = 0;
$('#mucLuc').innerHTML = BAI.map((b) => `<li><a href="#bai-${b.n}"><b>${b.n}</b><span>${b.ten}</span></a></li>`).join('');
function latSo(k, dau) {
  k = kep(k, 0, 3); trangSo = k; so.className = 'so dang-' + k;
  $$('.to', so).forEach((t, i) => { const roi = i < k, cu = t.classList.contains('lat-roi'); if (roi !== cu && !dau) { t.style.zIndex = 20 + (roi ? i : 3 - i); setTimeout(() => { t.style.zIndex = i < trangSo ? 5 + i : 12 - i; }, 1150); } else t.style.zIndex = roi ? 5 + i : 12 - i; t.classList.toggle('lat-roi', roi); });
  $$('.mat', so).forEach((m) => { const h = +m.dataset.s === k; m.classList.toggle('hien', h); m.inert = !h; });
  $$('.the-so button').forEach((b, i) => { b.setAttribute('aria-selected', i === k); b.tabIndex = i === k ? 0 : -1; });
  $('#latLui').disabled = k === 0; $('#latToi').disabled = k === 3;
}
$$('.the-so button').forEach((b, i) => b.addEventListener('click', () => latSo(i)));
$('.the-so').addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); latSo(trangSo + d); $$('.the-so button')[trangSo].focus(); } });
$('#latLui').addEventListener('click', () => latSo(trangSo - 1)); $('#latToi').addEventListener('click', () => latSo(trangSo + 1));
{ let x0 = null, y0 = 0; so.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; }); addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(d) > 70 && Math.abs(d) > Math.abs(dy) * 1.8) latSo(trangSo + (d < 0 ? 1 : -1)); }); addEventListener('pointercancel', () => x0 = null); }
latSo(0, true);

/* Nhãn dán: kéo và bấm */
let henNoi = 0; const noiEl = $('#noi');
function noi(t) { noiEl.textContent = t; noiEl.classList.add('hien'); clearTimeout(henNoi); henNoi = setTimeout(() => noiEl.classList.remove('hien'), 3600); }
const CHAO = [['Hello!', 'tiếng Anh'], ['Bonjour !', 'tiếng Pháp'], ['你好!', 'tiếng Trung'], ['こんにちは!', 'tiếng Nhật'], ['안녕하세요!', 'tiếng Hàn'], ['Hallo!', 'tiếng Đức'], ['Привет!', 'tiếng Nga'], ['Xin chào!', 'tiếng Việt']];
let chaoI = -1, anhI = 1;
const VIEC = {
  loa() { noi('“Hello! I’m Lương Xuân. Welcome to my notebook.”'); docAnh('Hello! I am Luong Xuan. Welcome to my notebook.'); },
  dongho() { const d = new Date(); noi(`Bây giờ là ${d.getHours()} giờ ${String(d.getMinutes()).padStart(2, '0')}. ${d.getHours() < 5 || d.getHours() > 22 ? 'Khuya rồi, ngủ thôi.' : 'Còn kịp đọc thêm một bài.'}`); AM.chuong(); },
  mayanh() { anhI = anhI % 3 + 1; latSo(0); const p = $('#pola'), im = $('img', p); im.src = `assets/img/xuan${anhI}.webp`; p.classList.remove('chop'); void p.offsetWidth; p.classList.add('chop'); noi('Tách! Đổi ảnh rồi nhé.'); },
  tainghe(e) { const b = AM.batTat(); e.setAttribute('aria-pressed', b); noi(b ? 'Nhạc nền đang bật' : 'Đã tắt nhạc'); },
  diacau() { chaoI = (chaoI + 1) % CHAO.length; noi(`${CHAO[chaoI][0]} (${CHAO[chaoI][1]})`); }
};
$$('.nd').forEach((el) => {
  let bd = null, x = 0, y = 0, di = false;
  el.addEventListener('pointerdown', (e) => { if (e.button) return; bd = [e.clientX - x, e.clientY - y, e.clientX, e.clientY]; di = false; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', (e) => { if (!bd) return; if (!di && Math.hypot(e.clientX - bd[2], e.clientY - bd[3]) < 6) return; di = true; el.classList.add('keo'); x = e.clientX - bd[0]; y = e.clientY - bd[1]; el.style.translate = `${x}px ${y}px`; });
  const tha = () => { bd = null; el.classList.remove('keo'); };
  el.addEventListener('pointerup', tha); el.addEventListener('pointercancel', tha);
  el.addEventListener('click', () => { if (di) { di = false; return; } el.classList.remove('lac'); void el.offsetWidth; el.classList.add('lac'); VIEC[el.dataset.v]?.(el); });
});
function kimDongHo() { const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60, h = d.getHours() % 12 + m / 60; $('#kimGio').style.transform = `rotate(${h * 30}deg)`; $('#kimPhut').style.transform = `rotate(${m * 6}deg)`; $('#kimGiay').style.transform = `rotate(${s * 6}deg)`; }
kimDongHo(); setInterval(kimDongHo, 1000);

/* Nhạc nền tự tổng hợp, chỉ chạy khi người xem bật */
const AM = {
  c: null, chay: false,
  mo() { if (this.c) return; const c = this.c = new (window.AudioContext || webkitAudioContext)(), g = this.g = c.createGain(); g.gain.value = 0; const d = c.createDelay(2), f = c.createGain(), l = c.createBiquadFilter(); d.delayTime.value = .46; f.gain.value = .42; l.type = 'lowpass'; l.frequency.value = 1900; g.connect(c.destination); this.v = c.createGain(); this.v.connect(g); this.v.connect(d); d.connect(l); l.connect(f); f.connect(d); l.connect(g); },
  not(f, t, dai, to, kieu = 'sine') { const c = this.c, o = c.createOscillator(), g = c.createGain(); o.type = kieu; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(to, t + (kieu === 'sine' ? .015 : dai * .4)); g.gain.exponentialRampToValueAtTime(.0001, t + dai); o.connect(g); g.connect(this.v); o.start(t); o.stop(t + dai + .1); },
  vong() { if (!this.chay) return; const c = this.c, HA = [[130.8, 196, 246.9, 329.6], [110, 164.8, 246.9, 261.6], [87.3, 174.6, 220, 329.6], [98, 196, 220, 293.7]], t = c.currentTime + .05; HA[this.i = ((this.i ?? -1) + 1) % 4].forEach((f) => { this.not(f, t, 8.4, .05, 'triangle'); this.not(f * 1.004, t, 8.4, .03, 'triangle'); }); const P = [523.3, 587.3, 659.3, 784, 880, 1046.5]; let k = 0; while (k < 7.6) { if (Math.random() < .72) this.not(P[Math.random() * 6 | 0], t + k, 2.2, .05 + Math.random() * .04); k += [.5, 1, 1, 1.5][Math.random() * 4 | 0]; } this.h = setTimeout(() => this.vong(), 7800); },
  batTat() { this.mo(); this.c.resume(); this.chay = !this.chay; clearTimeout(this.h); this.g.gain.cancelScheduledValues(this.c.currentTime); this.g.gain.linearRampToValueAtTime(this.chay ? .8 : 0, this.c.currentTime + .8); if (this.chay) this.vong(); return this.chay; },
  chuong() { this.mo(); this.c.resume(); const t = this.c.currentTime; if (!this.chay) { this.g.gain.setValueAtTime(.5, t); this.g.gain.linearRampToValueAtTime(0, t + 1.2); } for (let i = 0; i < 6; i++) this.not(i % 2 ? 1568 : 1318, t + i * .09, .25, .12); }
};

/* ---------- Sáu cảnh ---------- */
const VI_TRI = [[36, 23, 42], [38, 24, 46], [40, 38, 34], [25, 42, 62], [38, 26, 48], [34, 32, 46]]; // vùng bấm: bottom %, rộng %, cao % theo khung ảnh
const VONG_NET = [
  'M-40 560C240 420 300 720 180 800S-20 760 60 640 460 380 720 470 1010 700 1120 560 1040 330 1190 230 1500 180 1660 260',
  'M-20 300C200 120 420 140 520 260S420 460 330 380 460 120 760 120 1240 300 1340 180 1240 40 1180 120 1300 420 1640 380',
  'M900-20C700 80 560 180 640 280S880 260 820 160 560 140 420 320 200 640-20 600M1640 120C1460 60 1300 160 1340 280S1520 380 1640 330',
  'M-20 660C180 560 330 610 360 720S240 840 200 740 420 560 640 640M1000 640C1180 560 1330 460 1290 340S1130 250 1130 350 1340 470 1640 300',
  'M-20 420C180 360 300 200 420 230S500 380 390 370 330 200 560 120 900 100 1020 220 1240 420 1330 300 1260 170 1190 250 1370 480 1640 430',
  'M-20 180C240 260 330 420 250 500S90 480 170 380 480 200 800 110 1330 200 1370 330 1240 440 1210 340 1400 160 1640 210'
];
$('#cacCanh').innerHTML = BAI.map((b, i) => `
<article class="canh" id="canh-${b.n}" style="--c1:${b.mau[0]}">
  <div class="trong">
    <img class="tam troi" src="assets/img/c${b.n}-troi.webp" alt="" loading="lazy" width="1536" height="864">
    <p class="tu tu${b.n}" lang="en" aria-hidden="true">${b.tu}</p>
    <img class="tam vat" src="assets/img/c${b.n}-vat.webp" alt="" loading="lazy" width="1536" height="864">
    <canvas class="hat" data-hat="${b.hat}" aria-hidden="true"></canvas>
    <svg class="vong" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${VONG_NET[i].split(/(?=M)/).map((d) => `<path pathLength="1" d="${d}" vector-effect="non-scaling-stroke"/>`).join('')}</svg>
    <div class="le">
      <p class="nho" lang="en">${b.nho.join('<br>')}</p>
      <p class="stt">${b.n}<small>/6</small></p>
      <button type="button" class="cham" data-mo="${b.n}" tabindex="-1" aria-hidden="true" style="bottom:calc(var(--hop-h)*${VI_TRI[i][0] / 100});width:calc(var(--hop-h)*${VI_TRI[i][1] / 100});height:calc(var(--hop-h)*${VI_TRI[i][2] / 100})"></button>
      <div class="duoi-canh">
        <div><h3>${b.ten}</h3><p>${b.tom}</p></div>
        <div><div class="mau" aria-hidden="true">${b.mau.map((m) => `<i style="background:${m}"></i>`).join('')}</div><button type="button" class="nut" data-mo="${b.n}">Mở bài ${b.n}</button></div>
      </div>
    </div>
  </div>
</article>`).join('');
CANH = $$('.canh'); CANH.forEach((c) => c.hatC = $('.hat', c));
$('#bac').innerHTML = BAI.map((b, i) => `<a href="#canh-${b.n}" data-i="${i}" style="--i:${i}" aria-label="Bài ${b.n}: ${b.ten}"></a>`).join('');
const toiCanh = (i) => { const o = $('#cacCanh').getBoundingClientRect().top + scrollY; scrollTo({ top: o + i * innerHeight * 1.38 + 2, behavior: TINH_LANG ? 'auto' : 'smooth' }); };
$('#bac').addEventListener('click', (e) => { const a = e.target.closest('a'); if (a) { e.preventDefault(); toiCanh(+a.dataset.i); } });
function danhDau() { BAI.forEach((b, i) => { const x = daXem.has(b.n); CANH[i].classList.toggle('xong', x); $$('#bac a')[i].classList.toggle('xem-roi', x); }); }
danhDau();

/* ---------- Các phần riêng của từng bài ---------- */
const anhMc = (f, mota) => `<button type="button" class="anh-mc" data-xem="assets/img/${f}.webp" aria-label="Xem lớn: ${mota}"><img src="assets/img/${f}.webp" alt="${mota}" loading="lazy"></button>`;
const TEP = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 1.500h8l4 4V18.500H4z" fill="#fff" stroke="#7d99ab" stroke-width="1.300"/><path d="M12 1.500v4h4" fill="none" stroke="#7d99ab" stroke-width="1.300"/><path d="M6.500 9h7M6.500 12h7M6.500 15h4" stroke="#9db4c3" stroke-width="1.200"/></svg>';
const TMUC = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1.500 4.500a1.500 1.500 0 0 1 1.500-1.500h4l2 2h8a1.500 1.500 0 0 1 1.500 1.500v9a1.500 1.500 0 0 1-1.500 1.500H3a1.500 1.500 0 0 1-1.500-1.500z" fill="#5fb2ec"/><path d="M1.500 7.500h17v8a1.500 1.500 0 0 1-1.500 1.500H3a1.500 1.500 0 0 1-1.500-1.500z" fill="#7cc6f7"/></svg>';
const RIENG = {
  1: {
    html: () => `<div class="buoc-ds" role="group" aria-label="Mười hai bước">${BUOC.map((_, i) => `<button type="button" data-b="${i}" aria-label="Bước ${i + 1}: ${BUOC[i][0]}">${i + 1}</button>`).join('')}</div>
      <div class="b1"><div class="finder"><header><i></i><i></i><i></i><span class="f-ten"></span></header><aside><span>AirDrop</span><span>Recents</span><span>Desktop</span><span class="f-doc">Documents</span><span>Downloads</span><span class="f-rac">Trash</span></aside><div class="f-than"></div></div>
      <div><div class="buoc-chu" aria-live="polite"></div><div class="dk"><button type="button" class="chon" data-d="-1">Bước trước</button><button type="button" class="chon" data-d="1">Bước sau</button></div><div class="f-anh"></div></div></div>`,
    gan(g) {
      let k = 0;
      const muc = (x) => { const thu = Array.isArray(x), t = thu ? x[0] : x, c = { '+': 'moi', '~': 'doi', x: 'mat-roi' }[t[0]] || '', ten = c ? t.slice(1) : t; return `<li><span class="${c}">${thu ? TMUC : TEP}${ten}</span>${thu && x[1].length ? `<ul>${x[1].map(muc).join('')}</ul>` : ''}</li>`; };
      const ve = (i) => {
        k = kep(i, 0, 11); const [ten, mo, phim, cay, rac] = BUOC[k], r = rac.length > 0;
        $$('[data-b]', g).forEach((b, j) => j === k ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
        $('.f-ten', g).textContent = r ? 'Trash' : cay === null ? 'Finder' : 'Documents'; $('.f-doc', g).className = 'f-doc' + (cay && !r ? ' bat' : ''); $('.f-rac', g).className = 'f-rac' + (r ? ' bat' : '');
        $('.f-than', g).innerHTML = (cay && cay.length ? `<ul>${cay.map(muc).join('')}</ul>` : `<p class="trong-khong">${cay ? 'Chưa có thư mục thực hành nào.' : 'Cửa sổ Finder vừa mở.'}</p>`) + (r ? `<ul style="border-top:1px solid #d5e3ec"><li><span><b>Trong Thùng rác</b></span></li>${rac.map(muc).join('')}</ul>` : '');
        $('.buoc-chu', g).innerHTML = `<h4>${k + 1}. ${ten}</h4><p>${mo}</p>${phim ? `<span class="phim">${phim.split(', ').map((p) => `<kbd>${p}</kbd>`).join('')}</span>` : ''}`;
        $('.f-anh', g).innerHTML = anhMc(`b1-b${k + 1}`, `Ảnh chụp màn hình bước ${k + 1}: ${ten}`); $('[data-d="-1"]', g).disabled = k === 0; $('[data-d="1"]', g).disabled = k === 11;
      };
      g.addEventListener('click', (e) => { const b = e.target.closest('[data-b]'), d = e.target.closest('[data-d]'); if (b) ve(+b.dataset.b); if (d) ve(k + +d.dataset.d); }); ve(0);
    }
  },
  2: {
    html: () => `<p style="max-width:70ch;margin-bottom:22px">Mỗi nguồn được chấm từ 1 đến 5 cho từng tiêu chí, tối đa 25 điểm; từ 21 điểm trở lên là loại A. Đây là đánh giá sơ bộ của Xuân, không phải điểm của nhà xuất bản. Bấm vào một dòng để đọc nhận xét, bấm tên tiêu chí để xem riêng tiêu chí đó.</p>
      <div class="ng-dau"><div class="hang" role="group" aria-label="Lọc theo loại">${[['', 'Cả mười nguồn'], ...Object.entries(LOAI)].map(([k, t], i) => `<button type="button" class="chon" data-l="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div></div>
      <div class="tc-dau"><div role="group" aria-label="Tiêu chí">${TIEUCHI.map((t, i) => `<button type="button" data-tc="${i}" aria-pressed="false">${t}</button>`).join('')}</div></div>
      <div class="ng-ds"></div>`,
    gan(g) {
      let loai = '', tc = -1; const ds = $('.ng-ds', g);
      const ve = () => { ds.innerHTML = NGUON.filter((n) => !loai || n[2] === loai).map((n) => [n, n[3].reduce((a, b) => a + b)]).sort((a, b) => tc < 0 ? b[1] - a[1] : b[0][3][tc] - a[0][3][tc] || b[1] - a[1]).map(([n, t]) => `<div class="ng"><button type="button" aria-expanded="false"><b>${n[0]}</b><span class="nam">${n[1]}</span><span class="sao5" role="img" aria-label="${TIEUCHI.map((x, i) => `${x} ${n[3][i]}`).join(', ')}">${n[3].map((d, i) => `<i style="--d:${d};--k:${i}" class="${tc >= 0 && tc !== i ? 'mo-di' : ''}" title="${TIEUCHI[i]}: ${d}/5"></i>`).join('')}</span><span class="diem">${tc < 0 ? t : n[3][tc]}<small>/${tc < 0 ? 25 : 5}</small></span></button><div class="ng-ct"><div><p>${n[4]}${n[5] ? ` <a href="https://doi.org/${n[5]}" target="_blank" rel="noopener">Mở bài gốc (DOI ${n[5]})</a>` : ''}</p></div></div></div>`).join(''); };
      g.addEventListener('click', (e) => {
        const l = e.target.closest('[data-l]'), t = e.target.closest('[data-tc]'), b = e.target.closest('.ng>button');
        if (l) { loai = l.dataset.l; $$('[data-l]', g).forEach((x) => x.setAttribute('aria-pressed', x === l)); ve(); }
        if (t) { tc = tc === +t.dataset.tc ? -1 : +t.dataset.tc; $$('[data-tc]', g).forEach((x, i) => x.setAttribute('aria-pressed', i === tc)); ve(); }
        if (b) { const m = b.parentNode.classList.toggle('bung'); b.setAttribute('aria-expanded', m); }
      }); ve();
    }
  },
  3: {
    html: () => `<div class="hang" role="group" aria-label="Chọn tác vụ">${TACVU.map((t, i) => `<button type="button" class="chon" data-t="${i}" aria-pressed="${!i}">${t.ten}</button>`).join('')}</div>
      <div class="b3"><div><div class="bong" tabindex="0" role="region" aria-label="Nội dung prompt"></div><label class="vanh"><span>Vặn prompt cho rõ</span><input type="range" min="0" max="2" step="1" value="0" aria-valuetext="Cơ bản"></label></div>
      <div class="kq" aria-live="polite"><div class="net" aria-hidden="true"><img src="assets/img/c3-vat.webp" alt=""></div><h4></h4><p></p></div></div>
      <h3 style="margin-top:clamp(40px,7svh,70px)">Khung C.R.E.A.T.E. rút ra sau chín prompt</h3><div class="create">${CREATE.map((c) => `<div><b>${c[0]}</b><span lang="en">${c[1]}</span><p>${c[2]}</p></div>`).join('')}</div>
      <div style="margin-top:34px;max-width:860px">${anhMc('b3-chatgpt', 'Ảnh chụp ChatGPT trả lời prompt nâng cao của tác vụ phân tích diễn ngôn')}</div>`,
    gan(g) {
      let t = 0, m = 0; const T = ['Cơ bản', 'Cải tiến', 'Nâng cao'], r = $('input', g);
      const ve = () => { $('.bong', g).textContent = TACVU[t].p[m]; $('.bong', g).scrollTop = 0; $('.kq h4', g).textContent = `Kết quả với prompt ${T[m].toLowerCase()}`; $('.kq p', g).textContent = TACVU[t].k[m]; r.setAttribute('aria-valuetext', T[m]); $('.vanh span', g).textContent = `Mức ${T[m].toLowerCase()}`; const n = $('.net', g); n.style.setProperty('--mo', [9, 3, 0][m] + 'px'); n.style.setProperty('--bh', [.35, .75, 1.1][m]); };
      r.addEventListener('input', () => { m = +r.value; ve(); }); g.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) { t = +b.dataset.t; $$('[data-t]', g).forEach((x) => x.setAttribute('aria-pressed', x === b)); ve(); } }); ve();
    }
  },
  4: {
    html: () => `<div class="b4"><div><div class="hang" role="group" aria-label="Chọn công cụ">${CONGCU.map((c, i) => `<button type="button" class="chon" data-c="${i}" aria-pressed="${!i}">${c[0]}</button>`).join('')}</div><div class="ct" aria-live="polite"></div></div><div class="ct-anh"></div></div>
      <h3 style="margin-top:clamp(40px,7svh,70px)">Nhật ký bốn ngày</h3><div class="ngay">${NHATKY.map((n) => `<div><b>${n[0]}</b><i></i><p>${n[1]}</p><small>${n[2]}</small></div>`).join('')}</div>
      <h3 style="margin-top:clamp(44px,8svh,80px)">Ba chỗ vướng và cách gỡ</h3><p class="gc" style="margin:-8px 0 18px">Bấm vào thẻ để lật sang cách gỡ.</p><div class="kho">${KHO.map((k) => `<button type="button" aria-pressed="false"><span class="lat3"><span class="tr1">${k[0]}<small>Lật xem cách gỡ</small></span><span class="tr2">${k[1]}<small>Lật lại</small></span></span></button>`).join('')}</div>`,
    gan(g) {
      const A = [['b4-chat', 'Tin nhắn nhóm phân công nhiệm vụ và chốt hạn nộp trên Messenger'], ['b4-gopy', 'Bình luận góp ý của Xuân trên tài liệu Google Docs chung'], null];
      const ve = (i) => { const c = CONGCU[i]; $('.ct', g).innerHTML = `<h4>${c[1]}</h4><dl><div><dt>Mình đã dùng để</dt><dd>${c[2]}</dd></div><div><dt>Điểm mạnh</dt><dd>${c[3]}</dd></div><div><dt>Điểm cần để ý</dt><dd>${c[4]}</dd></div></dl>`; $('.ct-anh', g).innerHTML = A[i] ? `<div style="max-width:${i ? '100%' : '300px'};margin:auto">${anhMc(...A[i])}</div>` : '<p class="gc">Ảnh thư mục chung và phần phân quyền nằm ở trang 5 của báo cáo bên dưới.</p>'; };
      g.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'), k = e.target.closest('.kho button'); if (b) { $$('[data-c]', g).forEach((x) => x.setAttribute('aria-pressed', x === b)); ve(+b.dataset.c); } if (k) k.setAttribute('aria-pressed', k.getAttribute('aria-pressed') !== 'true'); }); ve(0);
    }
  },
  5: {
    html: () => `<div class="b5"><div class="gia"><img src="assets/img/b5-cuoi.webp" alt="Infographic bản cuối: bốn khối, ma trận ánh xạ và bảng thành ngữ"><img class="cu" src="assets/img/b5-nhap.webp" alt="Bản nháp do AI tạo: một trang đặc chữ"><input type="range" min="0" max="100" value="46" aria-label="Kéo để so bản nháp của AI với bản cuối"><p class="nhan-g"><span>Bản nháp của AI</span><span>Bản cuối</span></p></div>
      <div><table class="ss"><thead><tr><th></th><th>Bản nháp</th><th>Bản cuối</th></tr></thead><tbody>${NHAP_CUOI.map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table><p style="margin-top:16px">${`<button type="button" class="chon" data-xem="assets/img/b5-cuoi.webp">Xem infographic lớn</button>`}</p></div></div>
      <div class="ax" style="margin-top:clamp(40px,7svh,70px)"><h3>Từ này mượn nghĩa ở đâu?</h3><div class="hang" role="group" aria-label="Chọn ẩn dụ ý niệm" lang="en">${ANDU.map((a, i) => `<button type="button" class="chon" data-a="${i}" aria-pressed="${!i}">${a.ten}</button>`).join('')}</div><div class="mien" aria-live="polite"></div></div>
      <h3 style="margin-top:clamp(40px,7svh,70px)">Ba công cụ, ba việc</h3><div class="baai">${BA_AI.map((b) => `<div>${anhMc(b[2], `Ảnh chụp màn hình làm việc với ${b[0]}`)}<h4>${b[0]}</h4><p>${b[1]}</p></div>`).join('')}</div>`,
    gan(g) {
      const k = $('.gia', g), r = $('.gia input', g); r.addEventListener('input', () => k.style.setProperty('--k', r.value + '%'));
      const ve = (i) => { const a = ANDU[i]; $('.mien', g).innerHTML = `<div><small>Miền nguồn</small>${a.ng}</div><ul>${a.v.map((v) => `<li><b lang="en">${v[0]}</b><button type="button" data-doc="${v[0]}" aria-label="Nghe đọc ${v[0]}">${v[1]}, nghe đọc</button><i></i></li>`).join('')}</ul><div><small>Miền đích</small>${a.di}</div>`; };
      g.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'), d = e.target.closest('[data-doc]'); if (b) { $$('[data-a]', g).forEach((x) => x.setAttribute('aria-pressed', x === b)); ve(+b.dataset.a); } if (d) docAnh(d.dataset.doc); }); ve(0);
    }
  },
  6: {
    html: () => `<div class="b6"><svg class="can" viewBox="0 0 400 320" aria-hidden="true"><defs><linearGradient id="dg" x1="0" x2="1"><stop offset="0" stop-color="#6e4a1c"/><stop offset=".45" stop-color="#e7c27c"/><stop offset="1" stop-color="#7a5423"/></linearGradient></defs><path d="M130 306h140l-16-18c-18-6-38-10-46-34h-16c-8 24-28 28-46 34z" fill="url(#dg)"/><rect x="193" y="60" width="14" height="198" rx="5" fill="url(#dg)"/><g class="don"><path d="M66 84C110 60 150 90 186 72h28c36 18 76-12 120 12" fill="none" stroke="url(#dg)" stroke-width="10" stroke-linecap="round"/></g><circle cx="200" cy="66" r="16" fill="url(#dg)"/><path d="M200 26l7 26h-14z" fill="url(#dg)"/><g class="dia dt"><path d="M66 86L28 196M66 86v110M66 86l38 110" stroke="#5c4120" stroke-width="2" fill="none"/><path d="M18 196h96c-4 24-24 32-48 32s-44-8-48-32z" fill="url(#dg)"/><g class="tt1"></g><text x="66" y="256" text-anchor="middle" font-size="17" font-weight="600" fill="#17313d">Nên</text></g><g class="dia dp"><path d="M334 86l-38 110M334 86v110M334 86l38 110" stroke="#5c4120" stroke-width="2" fill="none"/><path d="M286 196h96c-4 24-24 32-48 32s-44-8-48-32z" fill="url(#dg)"/><g class="tt2"></g><text x="334" y="256" text-anchor="middle" font-size="17" font-weight="600" fill="#17313d">Không nên</text></g></svg><div class="th" aria-live="polite"></div></div>
      <h3 style="margin-top:clamp(44px,8svh,80px)">Ba trường nói gì về AI</h3><div class="cs">${CHINHSACH.map((c) => `<div><h4>${c[0]}</h4><p>${c[1]}</p><p>${c[2]}</p></div>`).join('')}</div>
      <h3 style="margin-top:clamp(44px,8svh,80px)">Nhật ký kiểm chứng</h3><p style="max-width:70ch;margin-bottom:20px">Xuân nhờ ChatGPT sửa ngữ pháp và định dạng ba trích dẫn theo APA 7th, rồi đối chiếu trên Zotero và Google Docs. ChatGPT giữ cụm “Retrieved from” đã lỗi thời, thêm một số DOI không tồn tại và đổi vài thuật ngữ chuyên ngành.</p><div class="doi-anh">${anhMc('b6-chatgpt', 'Ảnh chụp prompt sửa trích dẫn trên ChatGPT')}${anhMc('b6-zotero', 'Đối chiếu trích dẫn trên Zotero và Google Docs')}</div><div style="margin-top:20px">${anhMc('b6-info', 'Infographic sáu bước dùng AI biên tập học thuật theo chuẩn APA 7th')}</div>`,
    gan(g) {
      let k = 0, t = 0, p = 0, dung = 0; const q = (n, cx, m) => Array.from({ length: n }, (_, i) => `<g transform="translate(${cx - 10 + [0, -24, 24][i % 3]} ${174 - (i / 3 | 0) * 20})"><rect width="21" height="19" rx="3" fill="${m[i % 2]}" stroke="#2b1f10" stroke-width="1"/><path d="M4 0v19" stroke="#fff" stroke-opacity=".5"/></g>`).join('');
      const can = () => { const x = kep((p - t) * 4.2, -12, 12); $('.don', g).style.transform = `rotate(${x}deg)`; const d = Math.sin(x * Math.PI / 180) * 134, n = 134 - Math.cos(x * Math.PI / 180) * 134; $('.dt', g).style.transform = `translate(${n}px,${-d}px)`; $('.dp', g).style.transform = `translate(${-n}px,${d}px)`; $('.tt1', g).innerHTML = q(t, 66, ['#1f6f9a', '#0d3b5c']); $('.tt2', g).innerHTML = q(p, 334, ['#8b3d2c', '#b0593c']); };
      const ve = () => { const o = $('.th', g); if (k >= TINH.length) { o.innerHTML = `<p>Xong sáu tình huống</p><h4>Bạn trả lời khớp ${dung}/6 lần với bộ nguyên tắc của Xuân.</h4><div class="hang"><button type="button" data-lai>Cân lại từ đầu</button></div>`; return; } o.innerHTML = `<p>Tình huống ${k + 1}/6. Đặt lên đĩa nào?</p><h4>${TINH[k][0]}</h4><div class="hang"><button type="button" data-tl="1">Nên</button><button type="button" data-tl="0">Không nên</button></div>`; };
      g.addEventListener('click', (e) => {
        const b = e.target.closest('[data-tl]'); if (e.target.closest('[data-lai]')) { k = t = p = dung = 0; can(); ve(); return; } if (e.target.closest('[data-sau]')) { k++; ve(); $('.th button', g).focus({ preventScroll: true }); return; } if (!b) return;
        const [, d, ten, y] = TINH[k], ok = +b.dataset.tl === d; if (ok) dung++; d ? t++ : p++; can(); const o = $('.th', g); $('.hang', o).remove(); o.insertAdjacentHTML('beforeend', `<div class="dap"><b>${ok ? 'Đúng rồi' : 'Chưa khớp'}: ${ten}</b><p>${y}</p><div class="hang" style="margin-top:16px"><button type="button" data-sau>${k < 5 ? 'Tình huống tiếp' : 'Xem kết quả'}</button></div></div>`); $('[data-sau]', o).focus({ preventScroll: true });
      }); can(); ve();
    }
  }
};
const CACH = ['Mười hai bước trong Finder', 'Mười nguồn trên bàn cân', 'Một câu hỏi, ba mức rõ', 'Ba công cụ của nhóm', 'Từ bản nháp của AI đến bản cuối', 'Cân sáu tình huống'];

/* ---------- Hộp bài ---------- */
const hop = $('#hop'), cuon = $('#cuon'); let moTu = null;
function veBai(n) {
  const b = BAI[n - 1]; cuon.style.setProperty('--c1', b.mau[0]);
  cuon.innerHTML = `<div class="hd"><img class="tam troi" style="--v:0" src="assets/img/c${n}-troi.webp" alt=""><p class="tu tu${n}" lang="en" aria-hidden="true">${b.tu}</p><img class="tam vat" style="--v:0" src="assets/img/c${n}-vat.webp" alt=""><div class="le"></div><div class="hd-chu"><p>Bài ${n}</p><h2 id="hopTen">${b.ten}</h2></div></div>
  <div class="than">
    <section class="dan-muc"><div><h3>Mục tiêu</h3><p>${b.muc}</p></div><div><h3>Sản phẩm</h3><p>${b.san}</p></div></section>
    <section class="rieng"><h3>${CACH[n - 1]}</h3>${RIENG[n].html()}</section>
    <section><p class="rut">${b.rut}</p></section>
    <section class="sp"><div class="sp-dau"><div><h3>Đọc báo cáo</h3><p>${b.trang} trang, vuốt ngang để lật. Bấm vào trang để phóng to.</p></div><div class="sp-nut"><button type="button" class="nut2" data-doc-to aria-pressed="false">Xem trang lớn</button><a class="nut2" href="assets/pdf/bai-${n}.pdf" target="_blank" rel="noopener">Mở file PDF</a></div></div>
      <div class="doc" tabindex="0" role="region" aria-label="Các trang báo cáo bài ${n}">${Array.from({ length: b.trang }, (_, i) => `<button type="button" data-xem="assets/pages/b${n}-${i + 1}.webp" aria-label="Phóng to trang ${i + 1}"><img src="assets/pages/b${n}-${i + 1}.webp" alt="Trang ${i + 1} báo cáo bài ${n}" loading="lazy" onload="this.parentNode.style.setProperty('--tl',this.naturalWidth/this.naturalHeight)"></button>`).join('')}</div></section>
    <nav class="di-tiep" aria-label="Chuyển bài">${n > 1 ? `<button type="button" data-qua="${n - 1}"><small>Bài trước</small>${BAI[n - 2].ten}</button>` : ''}${n < 6 ? `<button type="button" data-qua="${n + 1}"><small>Bài sau</small>${BAI[n].ten}</button>` : ''}</nav>
  </div>`;
  cuon.scrollTop = 0; RIENG[n].gan($('.rieng', cuon)); daXem.add(n); nho.set('xem', [...daXem]); danhDau();
}
function moBai(n, tu, day = true) {
  if (!BAI[n - 1]) return; const r = tu?.getBoundingClientRect(); hop.style.setProperty('--x', r ? r.left + r.width / 2 + 'px' : '50%'); hop.style.setProperty('--yy', r ? r.top + r.height / 2 + 'px' : '50%');
  veBai(n); if (!hop.open) { moTu = tu; if (r) noSao(r.left + r.width / 2, r.top + r.height / 2, 26); document.documentElement.style.overflow = 'hidden'; hop.showModal(); $('#dong').focus({ preventScroll: true }); }
  if (day) history[location.hash.startsWith('#bai-') ? 'replaceState' : 'pushState'](null, '', '#bai-' + n);
}
async function dongBai(lui = true) {
  if (!hop.open || hop.classList.contains('dong-lai')) return; if (!TINH_LANG) { hop.classList.add('dong-lai'); await doi(480); } hop.close(); hop.classList.remove('dong-lai'); cuon.innerHTML = ''; document.documentElement.style.overflow = ''; if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (lui && location.hash.startsWith('#bai-')) history.replaceState(null, '', location.pathname + location.search); moTu?.focus?.({ preventScroll: true });
}
document.addEventListener('click', (e) => {
  const m = e.target.closest('[data-mo]'), x = e.target.closest('[data-xem]'), q = e.target.closest('[data-qua]'), l = e.target.closest('a[href^="#bai-"]'), d = e.target.closest('[data-doc-to]');
  if (m) moBai(+m.dataset.mo, m); if (q) { const n = +q.dataset.qua; moBai(n, null); toiCanhNgay(n - 1); } if (l) { e.preventDefault(); const n = +l.hash.slice(5); moBai(n, l); }
  if (x) xemAnh(x.dataset.xem, x.querySelector('img')?.alt || 'Ảnh'); if (d) { const o = $('.doc', cuon).classList.toggle('to-ra'); d.setAttribute('aria-pressed', o); d.textContent = o ? 'Xem hàng ngang' : 'Xem trang lớn'; }
});
const toiCanhNgay = (i) => { const o = $('#cacCanh').getBoundingClientRect().top + scrollY; scrollTo({ top: o + i * innerHeight * 1.38 + 2, behavior: 'instant' }); };
$('#dong').addEventListener('click', () => dongBai()); hop.addEventListener('cancel', (e) => { e.preventDefault(); dongBai(); });
addEventListener('popstate', () => { const k = /^#bai-(\d)$/.exec(location.hash); if (k) moBai(+k[1], null, false); else dongBai(false); });

/* Xem ảnh lớn */
const xem = $('#xem'), xemT = $('.xem-trong', xem);
function xemAnh(src, alt) { xemT.innerHTML = ''; const i = new Image(); i.src = src; i.alt = alt; xemT.append(i); xemT.classList.remove('phong'); xem.showModal(); }
xemT.addEventListener('click', (e) => { if (e.target.tagName === 'IMG') { const r = e.target.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height; if (xemT.classList.toggle('phong')) { xemT.scrollLeft = fx * xemT.scrollWidth - innerWidth / 2; xemT.scrollTop = fy * xemT.scrollHeight - innerHeight / 2; } } else xem.close(); });
$('.dong', xem).addEventListener('click', () => xem.close());

/* ---------- Tổng kết: quả cầu kỹ năng ---------- */
dungCau(KYNANG.length);
$('#knDs').innerHTML = KYNANG.map((k, i) => `<button type="button" data-k="${i}" aria-pressed="false">${k[0]}</button>`).join('');
function chonKn(i) { CAU.chon = i; $$('#knDs button').forEach((b, j) => b.setAttribute('aria-pressed', j === i)); const k = KYNANG[i]; $('#knCt').innerHTML = `<p>${k[1]}</p><div>${k[2].map((n) => `<button type="button" data-mo="${n}">Xem lại bài ${n}</button>`).join('')}</div>`; }
$('#knDs').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) { chonKn(+b.dataset.k); CAU.vy = .06; } }); chonKn(0);
cauC.addEventListener('pointerdown', (e) => { CAU.keo = [e.clientX, e.clientY, 0]; cauC.setPointerCapture(e.pointerId); });
cauC.addEventListener('pointermove', (e) => { if (!CAU.keo) return; const dx = e.clientX - CAU.keo[0], dy = e.clientY - CAU.keo[1]; CAU.ry += dx * .008; CAU.rx = kep(CAU.rx - dy * .006, -1.2, 1.2); CAU.vy = kep(dx * .008, -.12, .12); CAU.keo = [e.clientX, e.clientY, CAU.keo[2] + Math.abs(dx) + Math.abs(dy)]; if (TINH_LANG) veCau(0); });
cauC.addEventListener('pointerup', (e) => { const k = CAU.keo; CAU.keo = null; if (k && k[2] < 8) { const r = cauC.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let g = -1, d = 40; CAU.nut.forEach((n, i) => { const l = Math.hypot(n.x - x, n.y - y) - n.z * .02; if (l < d) { d = l; g = i; } }); if (g >= 0) chonKn(g); } });
cauC.addEventListener('pointercancel', () => CAU.keo = null);

/* ---------- Bồ câu đưa thư: chữ treo trên tường trường ---------- */
const THU = ['Reading is dreaming with open eyes.', 'Today a reader, tomorrow a leader.', 'Just don’t quit.', 'Creating opportunities together!']; let thuI = -1, henThu = 0;
chim.addEventListener('click', () => { thuI = (thuI + 1) % THU.length; const t = $('#thu'); t.innerHTML = `<span lang="en">${THU[thuI]}</span><small>Dòng chữ Xuân chụp được trong trường</small>`; t.classList.add('hien'); C.nhanh = 1; noSao(C.px, C.py, 20); clearTimeout(henThu); henThu = setTimeout(() => t.classList.remove('hien'), 4600); });

/* ---------- Nav ---------- */
const navEl = $('#nav'), VUNG = $$('[data-nen]'), LINK = $$('#nav nav a');
function capNhatNav() { let s = 'toi', id = ''; for (const v of VUNG) { const r = v.getBoundingClientRect(); if (r.top < 60 && r.bottom > 60) { s = v.dataset.nen; id = v.id; } } if (id === 'dau' && pDau > .82) s = 'sang'; const cua = $('.cua-thang').getBoundingClientRect(); if (id === 'du-an' && cua.top > -innerHeight * .12) s = 'sang'; navEl.classList.toggle('sang', s === 'sang'); LINK.forEach((a) => a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }
addEventListener('scroll', capNhatNav, { passive: true }); capNhatNav();
requestAnimationFrame(vongLap);
{ const k = /^#bai-(\d)$/.exec(location.hash); if (k) { toiCanhNgay(+k[1] - 1); moBai(+k[1], null, false); } }
