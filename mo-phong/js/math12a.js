/* Toán 12 – Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số.
   Theo Chương trình môn Toán 2018 (Thông tư 32/2018/TT-BGDĐT), phần lớp 12. */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc, mkSim } = Lab.km, { circ, arrow } = Lab.km10, { ax, plt, tick, PI, DG } = Lab.km11, G3 = Lab.km11.g3;
const GR12 = 'Toán 12 · ', base = mkSim(GR12), L = 900;
/* từ hai thanh trượt trở lên thì xếp thành hai cột cho khung điều khiển thấp lại */
const two = els => { const d = document.createElement('div'); d.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;column-gap:26px'; els.forEach(e => d.appendChild(e)); return [d]; };
const sim = (id, lesson, icon, title, desc, make) => base(id, lesson, icon, title, desc, E => { const o = make(E), ex = o.extra; if (ex) o.extra = () => { const a = ex(); return a.length >= 2 ? two(a) : a; }; return o; });
/* hàm dùng chung cho Toán 12 */
const T = (x, s, y, size = 28, col = C.w, w, X = L) => tx(x, s, X, y, size, col, 'left', w);
const chip = (S, names, extra) => () => names.map((n, i) => [n, () => { S.k = i; S.show = false; if (extra) extra(i); }, S.k === i ? 'on' : '']);
const tk = (a, b, st, f) => tick(a, b, st, f).filter(t => Math.abs(t[0]) > 1e-9);
const lines = (x, arr, y, size = 24, col = C.w, gap, X = L) => arr.forEach((s, i) => T(x, s, y + i * (gap || size + 10), size, col, 400, X));
const hid = (S, s) => S.show ? s : '?';
Lab.km12 = { GR12, sim, L, T, chip, tk, lines, hid };
const L1 = 'Ứng dụng đạo hàm để khảo sát hàm số';

/* ---------- Dấu của đạo hàm và tính đơn điệu ---------- */
sim('dau-dao-ham-tinh-don-dieu', L1, '📈', 'Dấu đạo hàm và tính đơn điệu', 'Điểm M chạy trên đồ thị kéo theo tiếp tuyến: tiếp tuyến dốc lên (y′ > 0) thì hàm số đồng biến, dốc xuống (y′ < 0) thì nghịch biến', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: -1.6 });
  const F = [{ n: 'y = x³ − 3x', f: t => t ** 3 - 3 * t, g: t => 3 * t * t - 3, gs: 'y′ = 3x² − 3', r: ['đồng biến trên (−∞; −1) và (1; +∞)', 'nghịch biến trên (−1; 1)'], cc: 'y′ = 3(x − 1)(x + 1) dương khi x < −1 hoặc x > 1, âm khi −1 < x < 1' },
    { n: 'y = −x² + 2x + 2', f: t => -t * t + 2 * t + 2, g: t => -2 * t + 2, gs: 'y′ = −2x + 2', r: ['đồng biến trên (−∞; 1)', 'nghịch biến trên (1; +∞)'], cc: 'y′ = −2x + 2 dương khi x < 1, âm khi x > 1' },
    { n: 'y = x³', f: t => t ** 3, g: t => 3 * t * t, gs: 'y′ = 3x²', r: ['đồng biến trên ℝ', '(y′ = 0 chỉ tại x = 0)'], cc: 'y′ = 3x² ≥ 0 với mọi x và chỉ bằng 0 tại một điểm x = 0' }];
  return { tt: () => 'Tiếp tuyến dốc lên thì hàm số tăng hay giảm?', chips: chip(S, F.map(f => f.n)),
    q: () => `Điểm M chạy trên đồ thị ${F[S.k].n} và kéo theo tiếp tuyến tại M. Hệ số góc của tiếp tuyến chính là y′(x). <b>Dự đoán: trên những khoảng nào y′ > 0? Ở đó đồ thị đi lên hay đi xuống khi nhìn từ trái sang phải?</b>`,
    c: () => `Ở đây ${F[S.k].cc}. <b>Nếu y′ > 0 trên khoảng K thì hàm số đồng biến trên K; nếu y′ < 0 trên K thì hàm số nghịch biến trên K.</b> Vậy hàm số ${F[S.k].r.join(', ')}. Muốn xét tính đơn điệu chỉ cần xét dấu của đạo hàm.`,
    extra: () => [E.sl('Hoành độ của M', -2.5, 2.5, 0.1, 'a', v => 'x = ' + fm(v))],
    top: () => F[S.k].n + ' · ' + F[S.k].gs,
    draw() { const f = F[S.k], P = ax(x, 430, 300, 140, 55, -2.9, 2.9, -4.6, 4.6, tk(-2, 2, 1), tk(-4, 4, 2)), a = S.a, m = f.g(a), y = f.f(a), col = m > 0.02 ? C.g : m < -0.02 ? C.r : C.w;
      if (S.show) { plt(x, t => f.g(t) >= 0 ? f.f(t) : NaN, P, -2.9, 2.9, -4.6, 4.6, C.g, 6); plt(x, t => f.g(t) < 0 ? f.f(t) : NaN, P, -2.9, 2.9, -4.6, 4.6, C.r, 6); } else plt(x, f.f, P, -2.9, 2.9, -4.6, 4.6, C.y, 5);
      const w = 1.1 / Math.hypot(1, m * 55 / 140); x.save(); x.beginPath(); x.rect(20, 40, 830, 520); x.clip(); sg(x, P(a - w, y - m * w), P(a + w, y + m * w), col, 5); x.restore(); if (Math.abs(y) < 4.6) dot(x, P(a, y), 10, C.w);
      T(x, f.n, 90, 34, C.y, 800); T(x, f.gs, 140, 28, C.b); T(x, 'Tại x = ' + fm(a) + ':', 220, 26); T(x, 'y′ = ' + fm(m, 2), 272, 46, col, 800); T(x, m > 0.02 ? 'tiếp tuyến dốc lên' : m < -0.02 ? 'tiếp tuyến dốc xuống' : 'tiếp tuyến nằm ngang', 325, 26, col);
      T(x, 'Hàm số:', 410, 26); if (S.show) { T(x, f.r[0], 452, 25, C.g, 700); T(x, f.r[1], 490, 25, S.k === 2 ? C.d : C.r, 700); } else T(x, '?', 460, 44, C.g, 800); },
    p: 'Cho hàm số y = f(x) có đạo hàm trên khoảng K. Nếu f′(x) > 0 với mọi x thuộc K thì hàm số đồng biến trên K; nếu f′(x) < 0 với mọi x thuộc K thì hàm số nghịch biến trên K. Mở rộng: nếu f′(x) ≥ 0 trên K và chỉ bằng 0 tại hữu hạn điểm thì hàm số vẫn đồng biến trên K.',
    ans: 'y = x³ − 3x: đồng biến trên (−∞; −1) và (1; +∞), nghịch biến trên (−1; 1). y = −x² + 2x + 2: đồng biến trên (−∞; 1), nghịch biến trên (1; +∞). y = x³: đồng biến trên ℝ.' };
});

/* ---------- Lập bảng biến thiên ---------- */
sim('bang-bien-thien', L1, '🗒️', 'Lập bảng biến thiên', 'Bấm từng bước: tính đạo hàm, tìm nghiệm, xét dấu, vẽ mũi tên chiều biến thiên rồi đối chiếu với đồ thị', E => {
  const { S, x } = E; Object.assign(S, { k: 0, st: 0 });
  const F = [{ n: 'y = x³ − 3x + 1', f: t => t ** 3 - 3 * t + 1, gs: 'y′ = 3x² − 3', r: [-1, 1], s: [1, -1, 1], v: [3, -1], lim: ['−∞', '+∞'], ox: 330 },
    { n: 'y = −x³ + 3x² − 1', f: t => -(t ** 3) + 3 * t * t - 1, gs: 'y′ = −3x² + 6x', r: [0, 2], s: [-1, 1, -1], v: [-1, 3], lim: ['+∞', '−∞'], ox: 220 }];
  const ST = ['Bước 1: tìm tập xác định, tính y′', 'Bước 2: tìm các điểm tại đó y′ = 0', 'Bước 3: xét dấu y′ trên từng khoảng', 'Bước 4: vẽ mũi tên, điền giá trị', 'Đọc bảng: khoảng đồng biến, nghịch biến, cực trị'];
  return { tt: () => 'Hàm số này tăng, giảm trên những khoảng nào?', chips: chip(S, F.map(f => f.n), () => { S.st = 0; }),
    q: () => `Lập bảng biến thiên của hàm số ${F[S.k].n} theo từng bước. <b>Trước mỗi lần bấm, hãy dự đoán: y′ bằng 0 tại đâu? Dấu của y′ trên mỗi khoảng? Mũi tên đi lên hay đi xuống?</b>`,
    c: () => { const f = F[S.k]; return `${f.gs}; y′ = 0 khi x = ${fm(f.r[0])} hoặc x = ${fm(f.r[1])}. Bảng biến thiên cho biết hàm số ${f.s[0] > 0 ? 'đồng biến' : 'nghịch biến'} trên (−∞; ${fm(f.r[0])}) và (${fm(f.r[1])}; +∞), ${f.s[1] > 0 ? 'đồng biến' : 'nghịch biến'} trên (${fm(f.r[0])}; ${fm(f.r[1])}); đạt ${f.s[0] > 0 ? 'cực đại' : 'cực tiểu'} tại x = ${fm(f.r[0])} (y = ${fm(f.v[0])}) và ${f.s[0] > 0 ? 'cực tiểu' : 'cực đại'} tại x = ${fm(f.r[1])} (y = ${fm(f.v[1])}). <b>Bảng biến thiên là “bản tóm tắt” của đồ thị</b>: chỉ cần dấu của y′ là biết hình dáng đồ thị.`; },
    btns: () => [['Bước tiếp ▶', () => { S.st = Math.min(4, S.st + 1); }, 'pri'], ['↺ Làm lại', () => { S.st = 0; S.show = false; }]],
    top: () => F[S.k].n + ' · ' + ST[S.show ? 4 : S.st],
    draw() { const f = F[S.k], st = S.show ? 4 : S.st, x0 = (40 - f.ox) / 105, x1 = (620 - f.ox) / 105, P = ax(x, f.ox, 310, 105, 50, x0, x1, -4.6, 4.6, tk(Math.ceil(x0), Math.floor(x1), 1), tk(-4, 4, 2));
      if (st >= 3) { plt(x, t => (t < f.r[0] ? f.s[0] : t < f.r[1] ? f.s[1] : f.s[2]) > 0 ? f.f(t) : NaN, P, x0, x1, -4.6, 4.6, C.g, 6); plt(x, t => (t < f.r[0] ? f.s[0] : t < f.r[1] ? f.s[1] : f.s[2]) < 0 ? f.f(t) : NaN, P, x0, x1, -4.6, 4.6, C.r, 6); } else plt(x, f.f, P, x0, x1, -4.6, 4.6, C.y, 5);
      if (st >= 1) f.r.forEach(r => sg(x, P(r, -4.6), P(r, 4.6), C.d, 2, [7, 7])); if (st >= 4) f.r.forEach((r, i) => dot(x, P(r, f.v[i]), 10, C.w));
      /* bảng */ const X0 = 690, X1 = 1350, cx = [860, 1010, 1160, 1300], Y = [110, 170, 230, 420]; T(x, f.n, 70, 30, C.y, 800, X0); if (st >= 0) T(x, st >= 0 && (S.st > 0 || S.show) ? f.gs : '', 70, 26, C.b, 700, 1060);
      rc(x, X0, Y[0], X1 - X0, Y[3] - Y[0], null, C.d, 3); sg(x, [X0, Y[1]], [X1, Y[1]], C.d, 3); sg(x, [X0, Y[2]], [X1, Y[2]], C.d, 3); sg(x, [790, Y[0]], [790, Y[3]], C.d, 3);
      tx(x, 'x', 740, 140, 28, C.w, 'center', 800); tx(x, 'y′', 740, 200, 28, C.w, 'center', 800); tx(x, 'y', 740, 325, 28, C.w, 'center', 800); tx(x, '−∞', cx[0], 140, 26, C.w); tx(x, '+∞', cx[3], 140, 26, C.w);
      if (st >= 1) f.r.forEach((r, i) => { tx(x, fm(r), cx[i + 1], 140, 28, C.y, 'center', 800); tx(x, '0', cx[i + 1], 200, 26, C.w); });
      if (st >= 2) f.s.forEach((s, i) => tx(x, s > 0 ? '+' : '−', (cx[i] + cx[i + 1]) / 2, 200, 34, s > 0 ? C.g : C.r, 'center', 800));
      if (st >= 3) { const hi = 265, lo = 385, lev = [f.s[0] > 0 ? lo : hi, f.s[0] > 0 ? hi : lo, f.s[1] > 0 ? hi : lo, f.s[2] > 0 ? hi : lo], lb = [f.lim[0], fm(f.v[0]), fm(f.v[1]), f.lim[1]];
        f.s.forEach((s, i) => arrow(x, [cx[i] + 34, lev[i] + (lev[i + 1] - lev[i]) * 0.12], [cx[i + 1] - 34, lev[i + 1] - (lev[i + 1] - lev[i]) * 0.12], s > 0 ? C.g : C.r, 4, 14)); lb.forEach((s, i) => tx(x, s, cx[i], lev[i], 26, i === 1 || i === 2 ? C.y : C.w, 'center', 800)); }
      T(x, ST[st], 480, 26, C.b, 700, X0); if (st >= 4) T(x, 'Cực trị: (' + fm(f.r[0]) + '; ' + fm(f.v[0]) + ') và (' + fm(f.r[1]) + '; ' + fm(f.v[1]) + ')', 525, 26, C.w, 400, X0); },
    p: 'Các bước xét tính đơn điệu của hàm số y = f(x): (1) tìm tập xác định; (2) tính f′(x), tìm các điểm tại đó f′(x) = 0 hoặc không tồn tại; (3) sắp xếp các điểm đó theo thứ tự tăng dần và lập bảng biến thiên; (4) kết luận về các khoảng đồng biến, nghịch biến. Từ bảng biến thiên cũng đọc được các điểm cực trị và giá trị cực trị.',
    ans: 'y = x³ − 3x + 1: cực đại tại x = −1 (y = 3), cực tiểu tại x = 1 (y = −1). y = −x³ + 3x² − 1: cực tiểu tại x = 0 (y = −1), cực đại tại x = 2 (y = 3).' };
});

/* ---------- Cực trị ---------- */
sim('cuc-tri-ham-so', L1, '⛰️', 'Cực trị của hàm số', 'Đỉnh đồi và đáy thung lũng trên đồ thị: y′ đổi dấu khi đi qua điểm cực trị. Hai trường hợp dễ nhầm: y′ = 0 nhưng không có cực trị, và có cực trị dù không có đạo hàm', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: -1 });
  const F = [{ n: 'y′ đổi dấu', fn: 'y = x³ − 3x', f: t => t ** 3 - 3 * t, g: t => 3 * t * t - 3, cr: [[-1, 'điểm cực đại'], [1, 'điểm cực tiểu']] }, { n: 'y′ = 0 nhưng không đổi dấu', fn: 'y = x³', f: t => t ** 3, g: t => 3 * t * t, cr: [[0, 'không là cực trị']] }, { n: 'Không có đạo hàm', fn: 'y = |x|', f: t => Math.abs(t), g: t => t > 0 ? 1 : t < 0 ? -1 : NaN, cr: [[0, 'điểm cực tiểu']] }];
  return { tt: () => ['Qua điểm cực trị, y′ thay đổi thế nào?', 'y′ = 0 thì có chắc là cực trị không?', 'Không có đạo hàm thì có thể có cực trị không?'][S.k], chips: chip(S, F.map(f => f.n), i => { S.a = i ? 0 : -1; }),
    q: () => [`Kéo điểm x₀ dọc trục hoành và xem dấu của y′ ở ngay bên trái, ngay bên phải x₀. <b>Dự đoán: tại “đỉnh đồi” x₀ = −1, y′ đổi dấu từ gì sang gì? Tại “đáy thung lũng” x₀ = 1 thì sao?</b>`, `Hàm số y = x³ có y′(0) = 0: tiếp tuyến tại O nằm ngang. <b>Dự đoán: x₀ = 0 có phải điểm cực trị không? Dấu của y′ hai bên điểm 0 thế nào?</b>`, `Đồ thị y = |x| gãy tại O nên hàm số không có đạo hàm tại 0. <b>Dự đoán: x₀ = 0 có phải điểm cực tiểu không? Vì sao?</b>`][S.k],
    c: () => ['<b>Nếu y′ đổi dấu từ dương sang âm khi x đi qua x₀ thì x₀ là điểm cực đại; từ âm sang dương thì x₀ là điểm cực tiểu.</b> Với y = x³ − 3x: cực đại tại x = −1 (giá trị cực đại y = 2), cực tiểu tại x = 1 (giá trị cực tiểu y = −2). Cực đại chỉ là “cao nhất trong một lân cận”, chưa chắc là giá trị lớn nhất của hàm số.', 'Không. y′ = 3x² dương ở cả hai bên điểm 0 nên hàm số vẫn đồng biến, <b>x = 0 không là điểm cực trị</b>. Điều kiện y′(x₀) = 0 chỉ là điều kiện cần (với hàm có đạo hàm), không phải điều kiện đủ: phải kiểm tra y′ có đổi dấu hay không.', 'Có. Với mọi x gần 0 ta có |x| ≥ 0 = f(0) nên <b>x = 0 là điểm cực tiểu</b>, dù hàm số không có đạo hàm tại đó. Khi tìm cực trị phải xét cả những điểm tại đó y′ không tồn tại.'][S.k],
    extra: () => [E.sl('Điểm x₀', -2, 2, 0.1, 'a', v => fm(v))],
    top: () => F[S.k].fn + ' · x₀ = ' + fm(S.a),
    draw() { const f = F[S.k], P = ax(x, 430, 320, 150, 60, -2.7, 2.7, -3.6, 4.4, tk(-2, 2, 1), tk(-2, 4, 2)), a = Math.round(S.a * 10) / 10, gl = f.g(a - 0.25), gr = f.g(a + 0.25), cr = f.cr.find(c => Math.abs(c[0] - a) < 0.01);
      pg(x, [P(a - 0.4, -3.6), P(a + 0.4, -3.6), P(a + 0.4, 4.4), P(a - 0.4, 4.4)], 'rgba(111,182,255,.13)', null); plt(x, f.f, P, -2.7, 2.7, -3.6, 4.4, C.y, 5); sg(x, P(a, -3.6), P(a, 4.4), C.b, 2, [7, 7]); dot(x, P(a, f.f(a)), 10, C.w);
      tx(x, gl > 0 ? '+' : '−', P(a - 0.25, 0)[0], 80, 40, gl > 0 ? C.g : C.r, 'center', 800); tx(x, gr > 0 ? '+' : '−', P(a + 0.25, 0)[0], 80, 40, gr > 0 ? C.g : C.r, 'center', 800);
      T(x, f.fn, 90, 34, C.y, 800); T(x, 'Dấu của y′ quanh x₀ = ' + fm(a) + ':', 170, 26); T(x, 'bên trái: ' + (gl > 0 ? 'dương' : 'âm'), 215, 28, gl > 0 ? C.g : C.r, 700); T(x, 'bên phải: ' + (gr > 0 ? 'dương' : 'âm'), 255, 28, gr > 0 ? C.g : C.r, 700);
      T(x, 'y′(x₀) = ' + (isNaN(f.g(a)) ? 'không tồn tại' : fm(f.g(a), 2)), 320, 28, C.b); T(x, 'x₀ = ' + fm(a) + ' là:', 400, 26); T(x, hid(S, cr ? cr[1] : 'không là cực trị'), 450, cr && S.show ? 38 : 34, C.g, 800); if (S.show && cr && S.k === 0) T(x, 'giá trị ' + cr[1].slice(5) + ': y = ' + fm(f.f(a)), 500, 26, C.w); },
    p: 'Hàm số y = f(x) đạt cực đại tại x₀ nếu có một khoảng (a; b) chứa x₀ sao cho f(x) < f(x₀) với mọi x thuộc khoảng đó, x ≠ x₀; tương tự cho cực tiểu. Nếu f′(x) đổi dấu từ dương sang âm khi x qua x₀ thì x₀ là điểm cực đại; đổi dấu từ âm sang dương thì x₀ là điểm cực tiểu. Điểm cực trị của hàm số là x₀, giá trị cực trị là f(x₀), điểm cực trị của đồ thị là (x₀; f(x₀)).',
    ans: 'y = x³ − 3x: cực đại tại x = −1 (y = 2), cực tiểu tại x = 1 (y = −2). y = x³: không có cực trị dù y′(0) = 0. y = |x|: cực tiểu tại x = 0 dù không có đạo hàm tại 0.' };
});

/* ---------- Giá trị lớn nhất, nhỏ nhất ---------- */
sim('gia-tri-lon-nhat-nho-nhat', L1, '🏔️', 'Giá trị lớn nhất, nhỏ nhất', 'Thay đổi đoạn [a; b]: điểm cao nhất, thấp nhất của đồ thị trên đoạn có khi là cực trị, có khi nằm ở đầu mút', E => {
  const { S, x } = E; Object.assign(S, { a: -2, b: 1.5 }); const f = t => t ** 3 - 3 * t;
  const cand = () => { const a = Math.min(S.a, S.b - 0.5), b = S.b, r = [[a, 'f(a)'], [b, 'f(b)']]; [-1, 1].forEach(c => { if (c > a + 1e-9 && c < b - 1e-9) r.push([c, 'f(' + fm(c) + ')']); }); return r.map(c => [c[0], c[1], f(c[0])]); };
  return { tt: () => 'Trên đoạn [a; b], đồ thị cao nhất và thấp nhất ở đâu?',
    q: () => `Xét hàm số y = x³ − 3x trên đoạn [a; b] (phần tô đậm). <b>Dự đoán: giá trị lớn nhất, nhỏ nhất trên đoạn đạt tại điểm nào: tại điểm cực trị hay tại đầu mút? Đổi a, b thì câu trả lời có đổi không?</b>`,
    c: () => { const c = cand(), mx = c.reduce((p, q) => q[2] > p[2] ? q : p), mn = c.reduce((p, q) => q[2] < p[2] ? q : p); return `Trên đoạn [${fm(c[0][0])}; ${fm(c[1][0])}] chỉ cần so sánh ${c.map(q => q[1] + ' = ' + fm(q[2], 2)).join('; ')}. Vậy <b>max = ${fm(mx[2], 2)}</b> tại x = ${fm(mx[0])}, <b>min = ${fm(mn[2], 2)}</b> tại x = ${fm(mn[0])}. Quy tắc: tìm các điểm thuộc (a; b) tại đó y′ = 0 hoặc không tồn tại, tính giá trị hàm số tại các điểm đó và tại hai đầu mút, rồi so sánh. Hàm số liên tục trên một đoạn luôn có giá trị lớn nhất và nhỏ nhất trên đoạn đó.`; },
    extra: () => [E.sl('Đầu mút a', -2.5, 1, 0.1, 'a', v => fm(Math.min(v, S.b - 0.5))), E.sl('Đầu mút b', -1, 2.5, 0.1, 'b', v => fm(v))],
    top: () => `y = x³ − 3x trên [${fm(Math.min(S.a, S.b - 0.5))}; ${fm(S.b)}]`,
    draw() { const P = ax(x, 430, 310, 140, 26, -2.9, 2.9, -10.5, 10.5, tk(-2, 2, 1), tk(-10, 10, 5)), c = cand(), a = c[0][0], b = c[1][0], mx = c.reduce((p, q) => q[2] > p[2] ? q : p), mn = c.reduce((p, q) => q[2] < p[2] ? q : p);
      pg(x, [P(a, -10.5), P(b, -10.5), P(b, 10.5), P(a, 10.5)], 'rgba(111,182,255,.10)', null); plt(x, f, P, -2.9, 2.9, -10.5, 10.5, C.d, 3, [8, 7]); plt(x, t => t >= a && t <= b ? f(t) : NaN, P, -2.9, 2.9, -10.5, 10.5, C.y, 7);
      c.forEach(q => { sg(x, P(q[0], 0), P(q[0], q[2]), C.d, 2, [6, 6]); dot(x, P(q[0], q[2]), 9, C.w); }); tx(x, 'a', P(a, 0)[0], 545, 26, C.b, 'center', 800); tx(x, 'b', P(b, 0)[0], 545, 26, C.b, 'center', 800);
      if (S.show) { dot(x, P(mx[0], mx[2]), 14, C.g); dot(x, P(mn[0], mn[2]), 14, C.r); sg(x, P(-2.9, mx[2]), P(2.9, mx[2]), C.g, 2, [8, 6]); sg(x, P(-2.9, mn[2]), P(2.9, mn[2]), C.r, 2, [8, 6]); }
      T(x, 'y = x³ − 3x', 80, 34, C.y, 800); T(x, 'Các giá trị cần so sánh:', 135, 24, C.d); c.forEach((q, i) => T(x, q[1] + ' = ' + fm(q[2], 2), 178 + i * 40, 28, C.w, 700));
      T(x, 'Giá trị lớn nhất:', 365, 26); T(x, hid(S, fm(mx[2], 2) + '  (x = ' + fm(mx[0]) + ')'), 408, 36, C.g, 800); T(x, 'Giá trị nhỏ nhất:', 465, 26); T(x, hid(S, fm(mn[2], 2) + '  (x = ' + fm(mn[0]) + ')'), 508, 36, C.r, 800); },
    p: 'Số M là giá trị lớn nhất của hàm số y = f(x) trên tập D nếu f(x) ≤ M với mọi x thuộc D và tồn tại x₀ thuộc D để f(x₀) = M (tương tự cho giá trị nhỏ nhất m). Trên một đoạn [a; b], hàm số liên tục luôn có max và min: so sánh giá trị tại các điểm tới hạn trong (a; b) và tại hai đầu mút. Trên một khoảng thì phải dùng bảng biến thiên, và có thể không tồn tại max hoặc min.',
    ans: 'Trên [−2; 1,5]: f(−2) = −2; f(1,5) = −1,125; f(−1) = 2; f(1) = −2 nên max = 2 (tại x = −1), min = −2 (tại x = −2 và x = 1). Trên [−2,5; 2,5]: max = f(2,5) = 8,125 và min = f(−2,5) = −8,125, đều ở đầu mút.' };
});

/* ---------- Đường tiệm cận ---------- */
sim('duong-tiem-can', L1, '↗️', 'Đường tiệm cận', 'Đưa điểm M trên đồ thị ra thật xa (hoặc lại thật gần đường thẳng đứng): khoảng cách từ M đến đường tiệm cận co dần về 0', E => {
  const { S, x } = E; Object.assign(S, { k: 0, i: 0 }); const XS = [2, 3, 5, 10, 20, 50, 100], DS = [2, 1, 0.5, 0.2, 0.1, 0.05, 0.01], f1 = t => (2 * t + 1) / (t - 1), f2 = t => t * t / (t - 1), NM = ['Tiệm cận ngang', 'Tiệm cận đứng', 'Tiệm cận xiên'];
  const st = w => w <= 10 ? 2 : w <= 30 ? 5 : w <= 70 ? 20 : 50;
  return { tt: () => ['Khi x rất lớn, đồ thị tiến sát đường nào?', 'Khi x tiến đến 1, đồ thị đi đâu?', 'Khi x rất lớn, đồ thị tiến sát đường xiên nào?'][S.k], chips: chip(S, NM, () => { S.i = 0; }),
    q: () => [`Hàm số y = (2x + 1)/(x − 1). Kéo điểm M ra xa dần về bên phải. <b>Dự đoán: tung độ của M tiến về số nào? Khoảng cách từ M đến đường thẳng y = 2 thay đổi thế nào?</b>`, `Hàm số y = (2x + 1)/(x − 1) không xác định tại x = 1. Kéo M lại gần đường thẳng x = 1 từ bên phải. <b>Dự đoán: tung độ của M thay đổi thế nào khi x = 1,1; 1,01?</b>`, `Hàm số y = x²/(x − 1) = x + 1 + 1/(x − 1). Kéo M ra xa. <b>Dự đoán: đồ thị tiến sát đường thẳng nào? Khoảng cách theo phương thẳng đứng từ M tới đường thẳng ấy bằng bao nhiêu?</b>`][S.k],
    c: () => ['y − 2 = 3/(x − 1) → 0 khi x → +∞ (và cả khi x → −∞). <b>Đường thẳng y = y₀ là tiệm cận ngang nếu lim f(x) = y₀ khi x → +∞ hoặc x → −∞.</b> Ở đây tiệm cận ngang là y = 2: muốn tìm, chỉ cần tính giới hạn của hàm số ở vô cực.', 'Khi x → 1⁺ thì y = 2 + 3/(x − 1) → +∞; khi x → 1⁻ thì y → −∞. <b>Đường thẳng x = x₀ là tiệm cận đứng nếu ít nhất một giới hạn một phía của f(x) tại x₀ là +∞ hoặc −∞.</b> Với hàm phân thức, thường tìm tại nghiệm của mẫu (mà không là nghiệm của tử).', 'f(x) − (x + 1) = 1/(x − 1) → 0 khi x → ±∞. <b>Đường thẳng y = ax + b (a ≠ 0) là tiệm cận xiên nếu lim [f(x) − (ax + b)] = 0 khi x → +∞ hoặc x → −∞.</b> Với phân thức bậc hai trên bậc nhất, chia tử cho mẫu là tìm được: thương là phương trình tiệm cận xiên.'][S.k],
    extra: () => [E.sl(S.k === 1 ? 'Kéo M lại gần đường x = 1' : 'Kéo M ra xa', 0, 6, 1, 'i', v => 'x = ' + fm(S.k === 1 ? 1 + DS[v] : XS[v], 2))],
    top: () => NM[S.k] + ' · ' + (S.k === 2 ? 'y = x²/(x − 1)' : 'y = (2x + 1)/(x − 1)'),
    draw() { let P, X, Y, gap, w;
      if (S.k === 0) { X = XS[S.i]; w = Math.max(8, X * 1.15); P = ax(x, 430, 380, 380 / w, 40, -w, w, -4, 7.6, tk(-Math.floor(w / st(w)) * st(w), w, st(w)), tk(-4, 6, 2)); sg(x, P(-w, 2), P(w, 2), C.g, 3, [10, 7]); sg(x, P(1, -4), P(1, 7.6), C.d, 2, [6, 6]); plt(x, f1, P, -w, w, -4, 7.6, C.y, 5); Y = f1(X); gap = Y - 2; sg(x, P(X, 2), P(X, Y), C.r, 5); tx(x, 'y = 2', P(-w, 2)[0] + 46, P(0, 2)[1] - 18, 22, C.g, 'center', 700); }
      else if (S.k === 1) { X = 1 + DS[S.i]; Y = f1(X); w = Math.max(8, Y * 1.15); const s2 = w <= 10 ? 2 : w <= 40 ? 10 : w <= 100 ? 20 : 100; P = ax(x, 380, 380, 46, 320 / w, -7, 9, -w / 2.2, w, tk(-6, 8, 2), tk(0, w, s2)); sg(x, P(1, -w / 2.2), P(1, w), C.g, 3, [10, 7]); sg(x, P(-7, 2), P(9, 2), C.d, 2, [6, 6]); plt(x, f1, P, -7, 9, -w / 2.2, w, C.y, 5); gap = X - 1; sg(x, P(1, Y), P(X, Y), C.r, 5); tx(x, 'x = 1', P(1, 0)[0] + 40, 70, 22, C.g, 'center', 700); }
      else { X = XS[S.i]; w = Math.max(8, X * 1.15); P = ax(x, 430, 310, 380 / w, 235 / w, -w, w, -w, w, tk(-Math.floor(w / st(w)) * st(w), w, st(w)), tk(-Math.floor(w / st(w)) * st(w), w, st(w))); sg(x, P(-w, -w + 1), P(w - 1, w), C.g, 3, [10, 7]); sg(x, P(1, -w), P(1, w), C.d, 2, [6, 6]); plt(x, f2, P, -w, w, -w, w, C.y, 5); Y = f2(X); gap = Y - X - 1; sg(x, P(X, X + 1), P(X, Y), C.r, 5); tx(x, 'y = x + 1', P(-w * 0.62, 0)[0], P(0, -w * 0.62 + 1)[1] + 30, 22, C.g, 'center', 700); }
      dot(x, P(X, Y), 10, C.w); tx(x, 'M', P(X, Y)[0] + 4, P(X, Y)[1] - 26, 24, C.w, 'center', 800);
      T(x, S.k === 2 ? 'y = x²/(x − 1)' : 'y = (2x + 1)/(x − 1)', 90, 32, C.y, 800); T(x, 'M có x = ' + fm(X, 2), 170, 28); T(x, 'y = ' + fm(Y, 3), 215, 28); T(x, S.k === 1 ? 'M cách đường x = 1:' : 'M cách đường ' + (S.k ? 'y = x + 1' : 'y = 2') + ':', 290, 26, C.r); T(x, fm(gap, 4), 338, 44, C.r, 800);
      T(x, NM[S.k] + ':', 430, 26); T(x, hid(S, ['y = 2', 'x = 1', 'y = x + 1'][S.k]), 480, 40, C.g, 800); },
    p: 'Đường thẳng y = y₀ là tiệm cận ngang của đồ thị y = f(x) nếu lim f(x) = y₀ khi x → +∞ hoặc x → −∞. Đường thẳng x = x₀ là tiệm cận đứng nếu ít nhất một trong các giới hạn một phía của f(x) khi x → x₀ bằng +∞ hoặc −∞. Đường thẳng y = ax + b (a ≠ 0) là tiệm cận xiên nếu lim [f(x) − (ax + b)] = 0 khi x → +∞ hoặc x → −∞.',
    ans: 'y = (2x + 1)/(x − 1): tiệm cận ngang y = 2, tiệm cận đứng x = 1. y = x²/(x − 1): tiệm cận đứng x = 1, tiệm cận xiên y = x + 1 (không có tiệm cận ngang).' };
});

/* ---------- Khảo sát hàm số bậc ba ---------- */
sim('khao-sat-ham-bac-ba', L1, '〰️', 'Đồ thị hàm số bậc ba', 'Đổi các hệ số của y = ax³ + bx² + cx: đồ thị có hai cực trị hoặc không có cực trị nào, và luôn nhận điểm uốn làm tâm đối xứng', E => {
  const { S, x } = E; Object.assign(S, { k: 0, b: 0, c: -3, m: 1.2 }); const A = () => S.k ? -1 : 1, f = t => A() * t ** 3 + S.b * t * t + S.c * t;
  const pol = () => { const a = A(), s = (a < 0 ? '−' : '') + 'x³' + (S.b ? (S.b > 0 ? ' + ' : ' − ') + (Math.abs(S.b) === 1 ? '' : fm(Math.abs(S.b))) + 'x²' : '') + (S.c ? (S.c > 0 ? ' + ' : ' − ') + (Math.abs(S.c) === 1 ? '' : fm(Math.abs(S.c))) + 'x' : ''); return 'y = ' + s; };
  return { tt: () => 'Đồ thị bậc ba có thể có mấy điểm cực trị?', chips: chip(S, ['a = 1 (a > 0)', 'a = −1 (a < 0)']),
    q: () => `Hàm số ${pol()}. Đổi các hệ số b, c và quan sát. <b>Dự đoán: khi nào đồ thị có hai điểm cực trị, khi nào không có? Đồ thị có tâm đối xứng không, nằm ở đâu?</b>`,
    c: () => { const a = A(), D = S.b * S.b - 3 * a * S.c, xi = -S.b / (3 * a); return `y′ = ${a < 0 ? '−' : ''}3x² ${S.b >= 0 ? '+' : '−'} ${fm(Math.abs(2 * S.b))}x ${S.c >= 0 ? '+' : '−'} ${fm(Math.abs(S.c))} có Δ′ = b² − 3ac = ${fm(D)}. ${D > 0 ? '<b>Δ′ > 0: y′ có hai nghiệm và đổi dấu hai lần nên hàm số có một cực đại và một cực tiểu.</b>' : '<b>Δ′ ≤ 0: y′ không đổi dấu nên hàm số không có cực trị</b>, luôn ' + (a > 0 ? 'đồng biến' : 'nghịch biến') + '.'} Hàm bậc ba chỉ có 0 hoặc 2 cực trị. Đồ thị luôn nhận điểm I(${fm(xi, 2)}; ${fm(f(xi), 2)}) (hoành độ là nghiệm của y″ = 0) làm <b>tâm đối xứng</b>: hai điểm M, M′ đối xứng nhau qua I cùng nằm trên đồ thị. Khi a > 0 đồ thị đi lên ở bên phải, a < 0 thì đi xuống.`; },
    extra: () => [E.sl('Hệ số b', -3, 3, 0.5, 'b', v => fm(v)), E.sl('Hệ số c', -4, 4, 0.5, 'c', v => fm(v))],
    top: () => pol(),
    draw() { const a = A(), P = ax(x, 430, 300, 110, 30, -3.6, 3.6, -8.6, 8.6, tk(-3, 3, 1), tk(-8, 8, 4)), D = S.b * S.b - 3 * a * S.c, xi = -S.b / (3 * a); plt(x, f, P, -3.6, 3.6, -8.6, 8.6, C.y, 5);
      const ex = D > 1e-9 ? [(-S.b - Math.sqrt(D)) / (3 * a), (-S.b + Math.sqrt(D)) / (3 * a)] : []; ex.forEach(r => { if (Math.abs(f(r)) < 8.6 && Math.abs(r) < 3.6) dot(x, P(r, f(r)), 10, C.r); });
      if (S.show) { const I = [xi, f(xi)], m1 = [xi + S.m, f(xi + S.m)], m2 = [xi - S.m, f(xi - S.m)]; if (Math.abs(I[1]) < 8.6 && Math.abs(I[0]) < 3.6) { if (Math.abs(m1[1]) < 8.6 && Math.abs(m2[1]) < 8.6) { sg(x, P(...m1), P(...m2), C.b, 3, [8, 6]); dot(x, P(...m1), 8, C.b); dot(x, P(...m2), 8, C.b); } dot(x, P(...I), 11, C.g); tx(x, 'I', P(...I)[0] + 18, P(...I)[1] - 20, 26, C.g, 'center', 800); } }
      T(x, pol(), 90, 32, C.y, 800); T(x, 'Δ′ = b² − 3ac = ' + fm(D), 160, 28, C.b); T(x, 'Số điểm cực trị:', 235, 26); T(x, hid(S, D > 1e-9 ? '2' : '0'), 285, 46, C.r, 800); T(x, 'Tâm đối xứng:', 370, 26); T(x, hid(S, 'I(' + fm(xi, 2) + '; ' + fm(f(xi), 2) + ')'), 418, 38, C.g, 800); if (S.show) T(x, 'M, M′ đối xứng qua I', 470, 24, C.b); },
    p: 'Sơ đồ khảo sát hàm số: (1) tập xác định; (2) sự biến thiên: giới hạn, tiệm cận (nếu có), đạo hàm, bảng biến thiên, cực trị; (3) vẽ đồ thị dựa vào bảng biến thiên, các điểm đặc biệt và tính đối xứng. Hàm số bậc ba y = ax³ + bx² + cx + d (a ≠ 0) có y′ là tam thức bậc hai: Δ′ > 0 thì có hai cực trị, Δ′ ≤ 0 thì không có. Đồ thị nhận điểm có hoành độ x = −b/(3a) làm tâm đối xứng.',
    ans: 'y = x³ − 3x: Δ′ = 9 > 0, cực đại (−1; 2), cực tiểu (1; −2), tâm đối xứng O(0; 0). y = x³ + 3x: Δ′ = −9 < 0, không có cực trị, đồng biến trên ℝ.' };
});

/* ---------- Khảo sát hàm phân thức ---------- */
sim('khao-sat-ham-phan-thuc', L1, '🪢', 'Đồ thị hàm phân thức', 'Hai dạng phân thức trong chương trình: bậc nhất trên bậc nhất và bậc hai trên bậc nhất. Hai đường tiệm cận cắt nhau tại tâm đối xứng của đồ thị', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 2, b: 1, d: -1, p: 0, q: 1, n: -1 });
  const sg2 = (v, s) => v ? (v > 0 ? ' + ' : ' − ') + (Math.abs(v) === 1 && s ? '' : fm(Math.abs(v))) + s : '';
  const nm = () => S.k ? `y = (x²${sg2(S.p, 'x')}${sg2(S.q, '')})/(x${sg2(S.n, '')})` : `y = (${S.a ? (S.a === 1 ? '' : S.a === -1 ? '−' : fm(S.a)) + 'x' : ''}${S.a ? sg2(S.b, '') : fm(S.b)})/(x${sg2(S.d, '')})`;
  const f = t => S.k ? (t * t + S.p * t + S.q) / (t + S.n) : (S.a * t + S.b) / (t + S.d);
  return { tt: () => 'Hai đường tiệm cận cho biết gì về đồ thị?', chips: chip(S, ['(ax + b)/(cx + d)', '(ax² + bx + c)/(mx + n)']),
    q: () => `Hàm số ${nm()}. Đổi các hệ số. <b>Dự đoán: đường tiệm cận đứng, tiệm cận ${S.k ? 'xiên' : 'ngang'} ở đâu? Hàm số ${S.k ? 'có cực trị khi nào' : 'đồng biến hay nghịch biến'}? Tâm đối xứng của đồ thị nằm ở đâu?</b>`,
    c: () => { if (!S.k) { const D = S.a * S.d - S.b; return `Tiệm cận đứng x = ${fm(-S.d)}, tiệm cận ngang y = ${fm(S.a)}. y′ = ${fm(D)}/(x${sg2(S.d, '')})² ${D > 0 ? '> 0: <b>hàm số đồng biến trên từng khoảng xác định</b>' : D < 0 ? '< 0: <b>hàm số nghịch biến trên từng khoảng xác định</b>' : '= 0: tử chia hết cho mẫu, hàm số suy biến thành hằng số'}. Hàm số dạng này không có cực trị. Đồ thị gồm hai nhánh, nhận <b>giao điểm I(${fm(-S.d)}; ${fm(S.a)}) của hai tiệm cận làm tâm đối xứng</b>.`; }
      const r = S.q - S.n * (S.p - S.n); return `Chia tử cho mẫu: y = x ${S.p - S.n >= 0 ? '+' : '−'} ${fm(Math.abs(S.p - S.n))} + ${fm(r)}/(x${sg2(S.n, '')}). Tiệm cận đứng x = ${fm(-S.n)}, tiệm cận xiên y = x${sg2(S.p - S.n, '')}. y′ = 1 − ${fm(r)}/(x${sg2(S.n, '')})²: ${r > 0 ? '<b>có hai nghiệm nên hàm số có một cực đại và một cực tiểu</b>' : r < 0 ? '<b>luôn dương nên hàm số đồng biến trên từng khoảng xác định, không có cực trị</b>' : 'tử chia hết cho mẫu, đồ thị suy biến thành đường thẳng'}. Đồ thị nhận giao điểm I(${fm(-S.n)}; ${fm(S.p - 2 * S.n)}) của hai tiệm cận làm tâm đối xứng.`; },
    extra: () => S.k ? [E.sl('Hệ số b (của x ở tử)', -3, 3, 1, 'p', v => fm(v)), E.sl('Hệ số c (tự do ở tử)', -4, 4, 1, 'q', v => fm(v)), E.sl('Số n ở mẫu', -3, 3, 1, 'n', v => fm(v))] : [E.sl('Hệ số a', -3, 3, 1, 'a', v => fm(v)), E.sl('Hệ số b', -4, 4, 1, 'b', v => fm(v)), E.sl('Số d ở mẫu', -3, 3, 1, 'd', v => fm(v))],
    top: () => nm(),
    draw() { const P = ax(x, 430, 300, 50, 30, -7.8, 7.8, -8.6, 8.6, tk(-6, 6, 2), tk(-8, 8, 4)), xv = S.k ? -S.n : -S.d, I = S.k ? [xv, S.p - 2 * S.n] : [xv, S.a];
      sg(x, P(xv, -8.6), P(xv, 8.6), C.g, 3, [10, 7]); if (S.k) { const b = S.p - S.n; x.save(); x.beginPath(); x.rect(40, 42, 780, 516); x.clip(); sg(x, P(-9, -9 + b), P(9, 9 + b), C.b, 3, [10, 7]); x.restore(); } else sg(x, P(-7.8, S.a), P(7.8, S.a), C.b, 3, [10, 7]);
      plt(x, t => Math.abs(t - xv) < 0.02 ? NaN : f(t), P, -7.8, 7.8, -8.6, 8.6, C.y, 5);
      if (S.k) { const r = S.q - S.n * (S.p - S.n); if (r > 0) [-1, 1].forEach(s => { const t = xv + s * Math.sqrt(r); if (Math.abs(f(t)) < 8.6 && Math.abs(t) < 7.8) dot(x, P(t, f(t)), 9, C.r); }); }
      if (S.show && Math.abs(I[1]) < 8.6) { dot(x, P(...I), 11, C.w); tx(x, 'I', P(...I)[0] + 18, P(...I)[1] - 20, 26, C.w, 'center', 800); }
      T(x, nm(), 90, 28, C.y, 800); T(x, 'Tiệm cận đứng:', 165, 26, C.g); T(x, hid(S, 'x = ' + fm(xv)), 208, 36, C.g, 800); T(x, S.k ? 'Tiệm cận xiên:' : 'Tiệm cận ngang:', 270, 26, C.b); T(x, hid(S, S.k ? 'y = x' + sg2(S.p - S.n, '') : 'y = ' + fm(S.a)), 313, 36, C.b, 800);
      T(x, 'Tâm đối xứng:', 380, 26); T(x, hid(S, 'I(' + fm(I[0]) + '; ' + fm(I[1]) + ')'), 423, 36, C.w, 800); T(x, 'Cực trị:', 490, 26, C.r); const r = S.k ? S.q - S.n * (S.p - S.n) : 0; T(x, hid(S, S.k && r > 0 ? 'có 2 điểm' : 'không có'), 530, 32, C.r, 800); },
    p: 'Hàm số y = (ax + b)/(cx + d) (c ≠ 0, ad − bc ≠ 0): tiệm cận đứng x = −d/c, tiệm cận ngang y = a/c, không có cực trị, đồng biến hoặc nghịch biến trên từng khoảng xác định. Hàm số y = (ax² + bx + c)/(mx + n) (a ≠ 0, m ≠ 0, tử không chia hết cho mẫu): tiệm cận đứng x = −n/m và một tiệm cận xiên; có hai cực trị hoặc không có cực trị. Cả hai loại đồ thị đều nhận giao điểm của hai đường tiệm cận làm tâm đối xứng.',
    ans: 'y = (2x + 1)/(x − 1): TCĐ x = 1, TCN y = 2, y′ = −3/(x − 1)² < 0, tâm đối xứng I(1; 2). y = (x² + 1)/(x − 1) = x + 1 + 2/(x − 1): TCĐ x = 1, TCX y = x + 1, hai cực trị tại x = 1 ± √2, tâm đối xứng I(1; 2).' };
});

/* ---------- Tối ưu: hộp không nắp ---------- */
sim('hop-khong-nap-the-tich-lon-nhat', L1, '📦', 'Gấp hộp không nắp', 'Cắt bốn góc của tấm bìa vuông cạnh 30 cm rồi gấp lên thành hộp: cắt bao nhiêu thì hộp chứa được nhiều nhất?', E => {
  const { S, x } = E; Object.assign(S, { a: 2, ry: 30 }); const V = t => t * (30 - 2 * t) ** 2, { cam, poly, seg } = G3;
  return { tt: () => 'Cắt góc bao nhiêu để hộp có thể tích lớn nhất?',
    q: () => `Tấm bìa hình vuông cạnh 30 cm. Cắt ở bốn góc bốn hình vuông cạnh x (cm) rồi gấp lên thành hộp không nắp. <b>Dự đoán: cắt càng ít thì hộp càng rộng nhưng thấp, cắt nhiều thì cao nhưng hẹp. x bằng bao nhiêu thì thể tích lớn nhất?</b>`,
    c: () => `Hộp có đáy vuông cạnh 30 − 2x, cao x nên V(x) = x(30 − 2x)² với 0 < x < 15. V′(x) = (30 − 2x)(30 − 6x) = 0 khi x = 5 (x = 15 loại). Bảng biến thiên: V tăng trên (0; 5), giảm trên (5; 15) nên <b>V lớn nhất bằng 2 000 cm³ khi x = 5 cm</b> (bằng 1/6 cạnh tấm bìa). Các bước giải bài toán tối ưu: chọn biến, lập hàm số, tìm miền của biến, dùng đạo hàm tìm giá trị lớn nhất (nhỏ nhất).`,
    extra: () => [E.sl('Cạnh hình vuông cắt đi x', 0.5, 14.5, 0.5, 'a', v => fm(v) + ' cm'), G3.xr(E)],
    top: () => `x = ${fm(S.a)} cm · đáy ${fm(30 - 2 * S.a)} cm · V = ${fm(V(S.a))} cm³`,
    draw() { const a = S.a, s = 30 - 2 * a, u = 7.2, o = [40, 80];
      /* tấm bìa trải phẳng */ rc(x, o[0], o[1], 30 * u, 30 * u, 'rgba(255,169,77,.25)', C.o, 3); [[0, 0], [30 - a, 0], [0, 30 - a], [30 - a, 30 - a]].forEach(c => rc(x, o[0] + c[0] * u, o[1] + c[1] * u, a * u, a * u, 'rgba(16,24,47,.9)', C.r, 2)); rc(x, o[0] + a * u, o[1] + a * u, s * u, s * u, null, C.d, 2); tx(x, 'x', o[0] + a * u / 2, o[1] - 16, 24, C.r, 'center', 800); tx(x, '30 cm', o[0] + 15 * u, o[1] + 30 * u + 22, 22, C.d);
      /* hộp */ const K = cam(S, 470, 470, 7.5, 24), h = s / 2, B = [[-h, 0, h], [h, 0, h], [h, 0, -h], [-h, 0, -h]], Tp = B.map(p => [p[0], a, p[2]]), fc = [0, 1, 2, 3].map(i => ({ p: [B[i], B[(i + 1) % 4], Tp[(i + 1) % 4], Tp[i]], z: K([(B[i][0] + B[(i + 1) % 4][0]) / 2, a / 2, (B[i][2] + B[(i + 1) % 4][2]) / 2])[2] })).sort((p, q) => p.z - q.z);
      poly(x, K, B, 'rgba(255,169,77,.35)', C.o, 3); fc.forEach(f => poly(x, K, f.p, 'rgba(255,169,77,.30)', C.o, 3));
      /* đồ thị V(x) */ const P = ax(x, 720, 520, 19, 0.19, 0, 16.5, 0, 2250, tk(5, 15, 5), tk(1000, 2000, 1000, v => fm(v / 1000) + ' 000'), 'x (cm)', 'V'); if (S.show) plt(x, V, P, 0, 15, 0, 2250, C.y, 4); else plt(x, t => t <= a ? V(t) : NaN, P, 0, 15, 0, 2250, C.y, 4); sg(x, P(a, 0), P(a, V(a)), C.d, 2, [6, 6]); dot(x, P(a, V(a)), 9, C.w); if (S.show) { dot(x, P(5, 2000), 12, C.g); }
      const X = 1080; T(x, 'x = ' + fm(a) + ' cm', 100, 30, C.r, 800, X); T(x, 'Đáy: ' + fm(s) + ' × ' + fm(s), 150, 24, C.w, 400, X); T(x, 'Thể tích:', 215, 24, C.w, 400, X); T(x, fm(V(a)) + ' cm³', 258, 36, C.y, 800, X); T(x, 'Lớn nhất khi:', 340, 24, C.w, 400, X); T(x, hid(S, 'x = 5 cm'), 385, 36, C.g, 800, X); if (S.show) T(x, 'V = 2 000 cm³', 430, 26, C.g, 700, X); },
    p: 'Bài toán tối ưu: đưa đại lượng cần lớn nhất (nhỏ nhất) về một hàm số một biến trên một khoảng hoặc đoạn, rồi dùng đạo hàm và bảng biến thiên để tìm giá trị lớn nhất, nhỏ nhất. Ở đây V(x) = x(30 − 2x)², 0 < x < 15.',
    note: 'Kích thước tấm bìa 30 cm là số liệu giả định để dễ tính.',
    ans: 'V′(x) = (30 − 2x)² − 4x(30 − 2x) = (30 − 2x)(30 − 6x). V′ = 0 ⇔ x = 5. V(5) = 5 · 20² = 2 000 cm³ là thể tích lớn nhất.' };
});

/* ---------- Tối ưu: lon hình trụ ---------- */
sim('lon-hinh-tru-it-vat-lieu', L1, '🥫', 'Lon hình trụ tốn ít vật liệu nhất', 'Lon 330 ml có thể lùn và to, hoặc cao và nhỏ. Đổi bán kính đáy để xem diện tích vỏ lon thay đổi thế nào', E => {
  const { S, x } = E; Object.assign(S, { r: 2.5 }); const V = 330, h = r => V / (PI * r * r), A = r => 2 * PI * r * r + 2 * V / r, R0 = Math.cbrt(V / (2 * PI));
  return { tt: () => 'Lon 330 ml hình dạng nào tốn ít nhôm nhất?',
    q: () => `Một lon hình trụ phải chứa đúng 330 cm³. Đổi bán kính đáy r, chiều cao tự thay đổi theo. <b>Dự đoán: diện tích toàn phần (lượng vỏ lon) nhỏ nhất khi lon lùn, lon cao, hay khi chiều cao liên hệ thế nào với đường kính đáy?</b>`,
    c: () => `h = 330/(πr²) nên S(r) = 2πr² + 2πrh = 2πr² + 660/r (r > 0). S′(r) = 4πr − 660/r² = 0 khi r³ = 165/π, tức r ≈ ${fm(R0, 2)} cm; khi đó h ≈ ${fm(h(R0), 2)} cm = 2r. <b>Diện tích nhỏ nhất (≈ ${fm(A(R0))} cm²) khi chiều cao bằng đường kính đáy.</b> Lon nước ngọt thật cao hơn thế vì còn nhiều yếu tố khác: nắp và đáy dày hơn thân, dễ cầm, dễ xếp. Mô hình toán chỉ tối ưu một tiêu chí.`,
    extra: () => [E.sl('Bán kính đáy r', 2, 6, 0.1, 'r', v => fm(v) + ' cm')],
    top: () => `r = ${fm(S.r)} cm · h = ${fm(h(S.r), 2)} cm · S = ${fm(A(S.r))} cm²`,
    draw() { const r = S.r, hh = h(r), u = 15, cx = 210, by = 500, ry = r * u * 0.3; x.fillStyle = 'rgba(111,182,255,.22)'; x.fillRect(cx - r * u, by - hh * u, 2 * r * u, hh * u);
      x.strokeStyle = C.b; x.lineWidth = 4; x.beginPath(); x.ellipse(cx, by, r * u, ry, 0, 0, PI); x.stroke(); x.setLineDash([7, 7]); x.beginPath(); x.ellipse(cx, by, r * u, ry, 0, PI, 2 * PI); x.stroke(); x.setLineDash([]); x.beginPath(); x.ellipse(cx, by - hh * u, r * u, ry, 0, 0, 2 * PI); x.fillStyle = 'rgba(111,182,255,.35)'; x.fill(); x.stroke(); sg(x, [cx - r * u, by], [cx - r * u, by - hh * u], C.b, 4); sg(x, [cx + r * u, by], [cx + r * u, by - hh * u], C.b, 4);
      sg(x, [cx, by - hh * u], [cx + r * u, by - hh * u], C.r, 4); tx(x, 'r', cx + r * u / 2, by - hh * u - 16, 24, C.r, 'center', 800); tx(x, 'h = ' + fm(hh, 1), cx + r * u + 14, by - hh * u / 2, 22, C.w, 'left');
      const P = ax(x, 470, 520, 62, 1.0, 0, 6.6, 0, 440, tk(1, 6, 1), tk(100, 400, 100), 'r (cm)', 'S (cm²)'); if (S.show) plt(x, A, P, 1.55, 6.3, 0, 440, C.y, 4); else plt(x, t => t <= r ? A(t) : NaN, P, 1.55, 6.3, 0, 440, C.y, 4); sg(x, P(r, 0), P(r, A(r)), C.d, 2, [6, 6]); dot(x, P(r, A(r)), 9, C.w); if (S.show) dot(x, P(R0, A(R0)), 12, C.g);
      T(x, 'V = 330 cm³', 90, 30, C.b, 800, 940); T(x, 'r = ' + fm(r) + ' cm ; h = ' + fm(hh, 2) + ' cm', 145, 24, C.w, 400, 940); T(x, 'Diện tích vỏ lon:', 210, 24, C.w, 400, 940); T(x, fm(A(r)) + ' cm²', 255, 38, C.y, 800, 940); T(x, 'Nhỏ nhất khi:', 345, 24, C.w, 400, 940); T(x, hid(S, 'r ≈ ' + fm(R0, 2) + ' cm'), 390, 36, C.g, 800, 940); if (S.show) { T(x, 'h ≈ ' + fm(h(R0), 2) + ' cm = 2r', 435, 26, C.g, 700, 940); T(x, 'S ≈ ' + fm(A(R0)) + ' cm²', 475, 26, C.g, 700, 940); } },
    p: 'Hình trụ bán kính đáy r, chiều cao h có thể tích V = πr²h và diện tích toàn phần S = 2πr² + 2πrh. Khi V không đổi, S là hàm số của r: S(r) = 2πr² + 2V/r. Dùng đạo hàm tìm được S nhỏ nhất khi h = 2r.',
    note: 'Bỏ qua độ dày vỏ, phần gờ nắp và hình dạng thật của lon.',
    ans: 'S′(r) = 4πr − 660/r² = 0 ⇔ r = ∛(165/π) ≈ 3,74 cm; h = 330/(πr²) ≈ 7,49 cm = 2r; S ≈ 264 cm².' };
});
})();
