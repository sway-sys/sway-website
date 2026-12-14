/* Toán 12 – Nguyên hàm và tích phân. */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc } = Lab.km, { arrow } = Lab.km10, { ax, plt, PI, DG } = Lab.km11, G3 = Lab.km11.g3, { sim, L, T, chip, tk, hid } = Lab.km12;
const L2 = 'Nguyên hàm và tích phân';
/* tích phân số (Simpson) và miền tô giữa hai đồ thị */
const integ = (f, a, b, n = 400) => { let s = f(a) + f(b); const h = (b - a) / n; for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const area = (x, P, f, a, b, fill, g) => { if (b - a < 1e-9) return; const n = 80, pts = []; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; pts.push(P(t, f(t))); } for (let i = n; i >= 0; i--) { const t = a + (b - a) * i / n; pts.push(P(t, g ? g(t) : 0)); } pg(x, pts, fill, null); };
Lab.km12.integ = integ; Lab.km12.area = area;
const GF = 'rgba(95,208,138,.38)', RFl = 'rgba(255,122,106,.38)', YF = 'rgba(255,216,74,.30)', BF = 'rgba(111,182,255,.28)';

/* ---------- Nguyên hàm: họ đường cong ---------- */
sim('nguyen-ham-ho-duong-cong', L2, '🪜', 'Nguyên hàm: họ đường cong F(x) + C', 'Trượt hằng số C: đồ thị nguyên hàm tịnh tiến lên xuống, nhưng tại cùng một hoành độ mọi tiếp tuyến đều song song vì có chung hệ số góc f(x)', E => {
  const { S, x } = E; Object.assign(S, { k: 0, c: 0, a: 1 });
  const F = [{ n: 'f(x) = 2x', f: t => 2 * t, F: t => t * t - 2, Fs: 'F(x) = x² + C' }, { n: 'f(x) = cos x', f: Math.cos, F: Math.sin, Fs: 'F(x) = sin x + C' }, { n: 'f(x) = x² − 1', f: t => t * t - 1, F: t => t ** 3 / 3 - t, Fs: 'F(x) = x³/3 − x + C' }];
  return { tt: () => 'Có bao nhiêu hàm số có đạo hàm bằng f(x)?', chips: chip(S, F.map(f => f.n)),
    q: () => `Hàm số F(x) được gọi là nguyên hàm của f(x) nếu F′(x) = f(x). Trượt hằng số C và điểm x₀. <b>Dự đoán: có bao nhiêu nguyên hàm của ${F[S.k].n}? Tại cùng hoành độ x₀, tiếp tuyến của các đường cong ấy có gì chung?</b>`,
    c: () => `Mọi hàm số ${F[S.k].Fs} đều có đạo hàm bằng ${F[S.k].n.slice(7)}, vì đạo hàm của hằng số bằng 0. Ngược lại, <b>mọi nguyên hàm của f(x) trên một khoảng đều có dạng F(x) + C</b>: kí hiệu ∫f(x)dx = F(x) + C. Trên hình, các đồ thị là ảnh của nhau qua phép tịnh tiến theo phương thẳng đứng nên tại cùng hoành độ x₀ các tiếp tuyến song song, hệ số góc đều bằng f(x₀). Muốn chọn ra một nguyên hàm cụ thể cần thêm một điều kiện, chẳng hạn F(0) = 1.`,
    extra: () => [E.sl('Hằng số C', -3, 3, 0.5, 'c', v => fm(v)), E.sl('Hoành độ x₀', -2.5, 2.5, 0.1, 'a', v => fm(v))],
    top: () => F[S.k].n + ' · ' + F[S.k].Fs.replace('C', fm(S.c)).replace('+ −', '− '),
    draw() { const f = F[S.k], P = ax(x, 430, 300, 130, 50, -3.1, 3.1, -5, 5, tk(-3, 3, 1), tk(-4, 4, 2)), sh = S.k ? 0 : 2, m = f.f(S.a), w = 0.75 / Math.hypot(1, m * 50 / 130);
      for (let c = -3; c <= 3; c++) plt(x, t => f.F(t) + sh + c, P, -3.1, 3.1, -5, 5, 'rgba(159,176,216,.5)', 2); plt(x, t => f.F(t) + sh + S.c, P, -3.1, 3.1, -5, 5, C.y, 6); sg(x, P(S.a, -5), P(S.a, 5), C.b, 2, [7, 7]);
      x.save(); x.beginPath(); x.rect(20, 46, 830, 508); x.clip(); for (let c = -3; c <= 3; c++) { const y = f.F(S.a) + sh + c, on = Math.abs(c - S.c) < 0.01; if (S.show || on) { sg(x, P(S.a - w, y - m * w), P(S.a + w, y + m * w), on ? C.g : 'rgba(95,208,138,.6)', on ? 5 : 3); } } x.restore(); dot(x, P(S.a, f.F(S.a) + sh + S.c), 9, C.w);
      T(x, f.n, 90, 34, C.b, 800); T(x, f.Fs, 145, 30, C.y, 800); T(x, 'C = ' + fm(S.c), 195, 28, C.y); T(x, 'Tại x₀ = ' + fm(S.a) + ':', 280, 26); T(x, 'hệ số góc tiếp tuyến', 320, 24, C.d); T(x, 'F′(x₀) = ' + fm(m, 2), 365, 38, C.g, 800); T(x, 'f(x₀) = ' + fm(m, 2), 415, 30, C.b, 700); T(x, 'Số nguyên hàm:', 480, 26); T(x, hid(S, 'vô số (sai khác C)'), 522, 30, C.g, 800); },
    p: 'Cho hàm số f(x) xác định trên K. Hàm số F(x) được gọi là nguyên hàm của f(x) trên K nếu F′(x) = f(x) với mọi x thuộc K. Nếu F(x) là một nguyên hàm thì mọi nguyên hàm của f(x) trên K có dạng F(x) + C; viết ∫f(x)dx = F(x) + C. Tính chất: ∫kf(x)dx = k∫f(x)dx (k ≠ 0); ∫[f(x) ± g(x)]dx = ∫f(x)dx ± ∫g(x)dx. Bảng nguyên hàm: ∫xᵅdx = xᵅ⁺¹/(α + 1) + C (α ≠ −1); ∫(1/x)dx = ln|x| + C; ∫sin x dx = −cos x + C; ∫cos x dx = sin x + C; ∫eˣdx = eˣ + C; ∫aˣdx = aˣ/ln a + C.',
    ans: '∫2x dx = x² + C; ∫cos x dx = sin x + C; ∫(x² − 1)dx = x³/3 − x + C. Nguyên hàm của 2x thoả F(0) = 1 là F(x) = x² + 1.' };
});

/* ---------- Diện tích hình thang cong ---------- */
sim('dien-tich-hinh-thang-cong', L2, '🧱', 'Diện tích hình thang cong', 'Xếp các hình chữ nhật dưới và trên đường cong: càng chia nhỏ, hai tổng càng kẹp sát diện tích thật', E => {
  const { S, x } = E; Object.assign(S, { i: 1 }); const NS = [3, 6, 12, 24, 48, 96], f = t => 0.5 * t * t + 1;
  const sums = n => { const h = 3 / n; let lo = 0, hi = 0; for (let i = 0; i < n; i++) { lo += f(i * h) * h; hi += f((i + 1) * h) * h; } return [lo, hi]; };
  return { tt: () => 'Tính diện tích dưới đường cong bằng cách nào?',
    q: () => `Hình thang cong giới hạn bởi đồ thị y = x²/2 + 1, trục Ox và hai đường thẳng x = 0, x = 3. Chia đoạn [0; 3] thành n phần bằng nhau và dựng các hình chữ nhật nằm dưới (xanh) và trùm lên trên (viền đỏ) đường cong. <b>Dự đoán: khi n tăng, hai tổng diện tích thay đổi thế nào? Diện tích thật bằng bao nhiêu?</b>`,
    c: () => `Tổng dưới tăng dần, tổng trên giảm dần và cùng tiến về <b>7,5</b>. Con số ấy tính được ngay nhờ nguyên hàm: với F(x) = x³/6 + x thì <b>S = F(3) − F(0) = 4,5 + 3 = 7,5</b>. Đây là ý tưởng của tích phân: diện tích hình thang cong giới hạn bởi đồ thị y = f(x) ≥ 0, trục Ox, x = a, x = b bằng F(b) − F(a), với F là một nguyên hàm của f.`,
    extra: () => [E.sl('Số hình chữ nhật n', 0, 5, 1, 'i', v => NS[v])],
    top: () => { const s = sums(NS[S.i]); return `n = ${NS[S.i]} · tổng dưới ${fm(s[0], 3)} · tổng trên ${fm(s[1], 3)}`; },
    draw() { const n = NS[S.i], h = 3 / n, P = ax(x, 110, 510, 210, 74, 0, 3.5, 0, 6.2, tk(1, 3, 1), tk(1, 6, 1)), s = sums(n);
      for (let i = 0; i < n; i++) { const a = P(i * h, f(i * h)), b = P((i + 1) * h, 0), c = P(i * h, f((i + 1) * h)); x.fillStyle = GF; x.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); if (n <= 48) { x.strokeStyle = C.g; x.lineWidth = 1.5; x.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); x.strokeStyle = C.r; x.strokeRect(c[0], c[1], b[0] - c[0], a[1] - c[1]); } else { x.fillStyle = RFl; x.fillRect(c[0], c[1], b[0] - c[0], a[1] - c[1]); } }
      plt(x, f, P, 0, 3.4, 0, 6.2, C.y, 5); sg(x, P(3, 0), P(3, f(3)), C.w, 3);
      T(x, 'y = x²/2 + 1 trên [0; 3]', 90, 28, C.y, 800); T(x, 'n = ' + n, 150, 34, C.w, 800); T(x, 'Tổng dưới (xanh):', 215, 24, C.g); T(x, fm(s[0], 3), 255, 36, C.g, 800); T(x, 'Tổng trên (đỏ):', 315, 24, C.r); T(x, fm(s[1], 3), 355, 36, C.r, 800); T(x, 'Chênh lệch: ' + fm(s[1] - s[0], 3), 410, 24, C.d); T(x, 'Diện tích thật:', 465, 26); T(x, hid(S, '7,5 = F(3) − F(0)'), 510, 34, C.y, 800); },
    p: 'Hình thang cong: hình phẳng giới hạn bởi đồ thị hàm số liên tục, không âm y = f(x), trục hoành và hai đường thẳng x = a, x = b. Diện tích của nó bằng F(b) − F(a) với F là một nguyên hàm bất kì của f trên [a; b]. Hiệu số này được gọi là tích phân từ a đến b của f, kí hiệu ∫ₐᵇ f(x)dx.',
    ans: 'F(x) = x³/6 + x; S = F(3) − F(0) = 27/6 + 3 = 7,5. Với n = 96: tổng dưới ≈ 7,43, tổng trên ≈ 7,57.' };
});

/* ---------- Hàm diện tích và công thức Newton – Leibniz ---------- */
sim('tich-phan-ham-dien-tich', L2, '∫', 'Tích phân và nguyên hàm', 'Kéo cận trên x: diện tích S(x) quét được lớn dần. Tốc độ lớn lên của S(x) đúng bằng chiều cao f(x), nên S là một nguyên hàm của f', E => {
  const { S, x } = E; Object.assign(S, { a: 2 }); const f = t => t * t / 4 + 1, F = t => t ** 3 / 12 + t;
  return { tt: () => 'Diện tích quét được lớn lên nhanh hay chậm?',
    q: () => `Hình trên: đồ thị y = f(t) = t²/4 + 1. Kéo cận x, phần tô màu có diện tích S(x) = ∫₀ˣ f(t)dt. Hình dưới ghi lại giá trị S(x). <b>Dự đoán: khi x tăng thêm một chút, S(x) tăng thêm bao nhiêu? Đạo hàm S′(x) liên hệ gì với f(x)?</b>`,
    c: () => `Khi x tăng thêm một đoạn nhỏ h, diện tích tăng thêm gần bằng một dải hình chữ nhật cao f(x), rộng h: S(x + h) − S(x) ≈ f(x)·h. Vậy <b>S′(x) = f(x)</b>: hàm diện tích là một nguyên hàm của f, ở đây S(x) = x³/12 + x. Từ đó có công thức Newton – Leibniz: <b>∫ₐᵇ f(x)dx = F(b) − F(a)</b> với F là nguyên hàm bất kì của f. Tại x = ${fm(S.a)}: S = ${fm(F(S.a), 3)}, hệ số góc tiếp tuyến của đồ thị S bằng f(${fm(S.a)}) = ${fm(f(S.a), 3)}.`,
    extra: () => [E.sl('Cận trên x', 0, 4, 0.1, 'a', v => fm(v))],
    top: () => `x = ${fm(S.a)} · f(x) = ${fm(f(S.a), 2)} · S(x) = ${fm(F(S.a), 3)}`,
    draw() { const a = S.a, P = ax(x, 110, 260, 170, 36, 0, 4.4, 0, 5.6, tk(1, 4, 1), tk(2, 4, 2), 't', 'f'), Q = ax(x, 110, 540, 170, 21, 0, 4.4, 0, 10.4, tk(1, 4, 1), tk(5, 10, 5), 'x', 'S');
      area(x, P, f, 0, a, YF); if (S.show && a < 3.9) area(x, P, f, a, a + 0.12, RFl); plt(x, f, P, 0, 4.3, 0, 5.6, C.y, 5); sg(x, P(a, 0), P(a, f(a)), C.r, 4); dot(x, P(a, f(a)), 8, C.w);
      plt(x, t => t <= a ? F(t) : NaN, Q, 0, 4.3, 0, 10.4, C.g, 5); dot(x, Q(a, F(a)), 9, C.w); if (S.show) { const m = f(a), w = 0.7 / Math.hypot(1, m * 21 / 170); sg(x, Q(a - w, F(a) - m * w), Q(a + w, F(a) + m * w), C.r, 4); }
      T(x, 'f(t) = t²/4 + 1', 90, 30, C.y, 800); T(x, 'Cận trên x = ' + fm(a), 150, 28); T(x, 'Chiều cao f(x):', 215, 24, C.r); T(x, fm(f(a), 3), 255, 36, C.r, 800); T(x, 'Diện tích S(x):', 320, 24, C.g); T(x, fm(F(a), 3), 360, 36, C.g, 800); T(x, 'S′(x) =', 440, 28); T(x, hid(S, 'f(x) = ' + fm(f(a), 3)), 485, 36, C.r, 800); },
    p: 'Cho f(x) liên tục trên [a; b] và F(x) là một nguyên hàm của f(x). Tích phân từ a đến b của f là ∫ₐᵇ f(x)dx = F(b) − F(a) (công thức Newton – Leibniz), không phụ thuộc việc chọn nguyên hàm nào. Tính chất: ∫ₐᵇ kf(x)dx = k∫ₐᵇ f(x)dx; ∫ₐᵇ [f(x) ± g(x)]dx = ∫ₐᵇ f(x)dx ± ∫ₐᵇ g(x)dx; ∫ₐᵇ f(x)dx = ∫ₐᶜ f(x)dx + ∫ᶜᵇ f(x)dx.',
    ans: 'S(x) = x³/12 + x. S(2) = 8/12 + 2 ≈ 2,667 và S′(2) = f(2) = 2. ∫₀⁴ (t²/4 + 1)dt = 64/12 + 4 ≈ 9,333.' };
});

/* ---------- Quãng đường là tích phân của vận tốc ---------- */
sim('tich-phan-quang-duong', L2, '🚗', 'Quãng đường và đồ thị vận tốc', 'Diện tích dưới đồ thị vận tốc – thời gian chính là quãng đường. Khi vận tốc đổi dấu, cần phân biệt độ dịch chuyển với quãng đường đã đi', E => {
  const { S, x } = E; Object.assign(S, { k: 1, t: 2 });
  const F = [{ n: 'Chạy đều 15 m/s', v: () => 15, vs: 'v(t) = 15' }, { n: 'Phanh đều từ 20 m/s', v: t => 20 - 5 * t, vs: 'v(t) = 20 − 5t' }, { n: 'Ném thẳng đứng lên', v: t => 20 - 10 * t, vs: 'v(t) = 20 − 10t' }];
  return { tt: () => 'Biết vận tốc từng thời điểm, tính quãng đường thế nào?', chips: chip(S, F.map(f => f.n)),
    q: () => [`Xe chạy đều 15 m/s. <b>Dự đoán: sau t giây xe đi được bao xa? Số đó ứng với diện tích hình nào trên đồ thị v – t?</b>`, `Xe đang chạy 20 m/s thì phanh, vận tốc giảm đều: v(t) = 20 − 5t (m/s). <b>Dự đoán: từ lúc phanh đến lúc dừng hẳn (t = 4 s) xe còn đi được bao nhiêu mét?</b>`, `Vật được ném thẳng đứng lên với vận tốc 20 m/s: v(t) = 20 − 10t. Sau 2 s vật đi xuống, vận tốc âm. <b>Dự đoán: sau 4 s, độ dịch chuyển bằng bao nhiêu? Quãng đường đã đi bằng bao nhiêu?</b>`][S.k],
    c: () => ['Quãng đường = 15·t: đúng bằng diện tích hình chữ nhật dưới đồ thị v – t. Với chuyển động đều thì không cần tích phân, nhưng ý tưởng “quãng đường = diện tích dưới đồ thị vận tốc” vẫn đúng khi vận tốc thay đổi.', '<b>Quãng đường = ∫₀⁴ (20 − 5t)dt = [20t − 2,5t²]₀⁴ = 40 m</b>, bằng diện tích tam giác dưới đồ thị (½ · 4 · 20). Tổng quát: vật chuyển động với vận tốc v(t) ≥ 0 thì quãng đường đi được từ t = a đến t = b là ∫ₐᵇ v(t)dt.', 'Độ dịch chuyển = ∫₀⁴ v(t)dt = 20 − 20 = <b>0 m</b> (vật về chỗ cũ): phần diện tích dưới trục hoành mang dấu âm. <b>Quãng đường = ∫₀⁴ |v(t)|dt = 20 + 20 = 40 m.</b> Tích phân của vận tốc cho độ dịch chuyển; muốn có quãng đường phải lấy tích phân của |v|.'][S.k],
    extra: () => [E.sl('Thời điểm t', 0, 4, 0.1, 't', v => fm(v) + ' s')],
    top: () => F[S.k].vs + ' · t = ' + fm(S.t) + ' s',
    draw() { const f = F[S.k], t = S.t, P = ax(x, 360, 330, 105, 10.5, 0, 4.5, -22, 24, tk(1, 4, 1), tk(-20, 20, 10), 't (s)', 'v (m/s)'), disp = integ(f.v, 0, t), dist = integ(u => Math.abs(f.v(u)), 0, t);
      area(x, P, u => Math.max(0, f.v(u)), 0, t, GF); area(x, P, u => Math.min(0, f.v(u)), 0, t, RFl); plt(x, f.v, P, 0, 4.3, -22, 24, C.y, 5); sg(x, P(t, -22), P(t, 24), C.b, 2, [7, 7]); dot(x, P(t, f.v(t)), 9, C.w);
      /* thước vị trí */ const X = 150, y0 = 520, u = S.k === 2 ? 17 : 7; sg(x, [X, y0], [X, y0 - 60 * 7], C.d, 4); for (let m = 0; m <= (S.k === 2 ? 20 : 60); m += S.k === 2 ? 5 : 20) { sg(x, [X - 10, y0 - m * u], [X + 10, y0 - m * u], C.d, 3); tx(x, m + ' m', X - 20, y0 - m * u, 20, C.d, 'right'); }
      const py = y0 - disp * u; if (S.k === 2) dot(x, [X, py], 15, C.o); else tx(x, '🚗', X + 4, py, 44, C.w); tx(x, S.k === 2 ? 'độ cao' : 'vị trí', X, 65, 22, C.d);
      T(x, f.vs, 90, 32, C.y, 800); T(x, 'Sau t = ' + fm(t) + ' s:', 150, 28); T(x, 'v = ' + fm(f.v(t)) + ' m/s', 195, 28, C.w, 700);
      if (S.k === 2) { T(x, 'Độ dịch chuyển ∫v dt:', 265, 24, C.b); T(x, hid(S, fm(disp, 1) + ' m'), 308, 38, C.b, 800); T(x, 'Quãng đường ∫|v| dt:', 380, 24, C.g); T(x, hid(S, fm(dist, 1) + ' m'), 423, 38, C.g, 800); if (S.show) T(x, 'xanh: +' + fm(integ(u => Math.max(0, f.v(u)), 0, t)) + ' ; đỏ: ' + fm(integ(u => Math.min(0, f.v(u)), 0, t)), 480, 22, C.d); }
      else { T(x, 'Quãng đường = diện tích:', 275, 24, C.g); T(x, hid(S, fm(dist, 1) + ' m'), 325, 46, C.g, 800); } },
    p: 'Một vật chuyển động thẳng với vận tốc v(t). Độ dịch chuyển từ thời điểm a đến thời điểm b là ∫ₐᵇ v(t)dt; nếu v(t) ≥ 0 trên [a; b] thì đó cũng là quãng đường đi được. Khi v(t) đổi dấu, quãng đường là ∫ₐᵇ |v(t)|dt. Tương tự, vận tốc là nguyên hàm của gia tốc.',
    note: 'Lấy g = 10 m/s² và bỏ qua sức cản không khí.',
    ans: 'Phanh: s = ∫₀⁴ (20 − 5t)dt = 80 − 40 = 40 m. Ném lên: sau 4 s độ dịch chuyển 0 m, quãng đường 40 m (lên 20 m rồi xuống 20 m).' };
});

/* ---------- Tích phân có dấu ---------- */
sim('tich-phan-dien-tich-co-dau', L2, '➕', 'Tích phân: diện tích có dấu', 'Tích phân tính phần trên trục hoành với dấu cộng, phần dưới với dấu trừ; đổi chỗ hai cận thì tích phân đổi dấu', E => {
  const { S, x } = E; Object.assign(S, { a: 0, b: 4.7 }); const f = Math.sin;
  return { tt: () => 'Tích phân có luôn bằng diện tích không?',
    q: () => `Đồ thị y = sin x. Chọn cận dưới a và cận trên b. <b>Dự đoán: ∫ sin x dx từ 0 đến 2π bằng bao nhiêu? Vì sao không bằng tổng diện tích hai “múi”? Nếu kéo b về bên trái a thì tích phân thế nào?</b>`,
    c: () => `∫ₐᵇ sin x dx = cos a − cos b = <b>${fm(Math.cos(S.a) - Math.cos(S.b), 3)}</b>. Phần đồ thị nằm trên trục hoành đóng góp dương (xanh), phần nằm dưới đóng góp âm (đỏ): <b>tích phân = S(trên) − S(dưới)</b>. Vì thế ∫₀²ᵖⁱ sin x dx = 2 − 2 = 0 dù tổng diện tích là 4. Quy ước ∫ₐᵇ = −∫ᵇₐ và ∫ₐᵃ = 0. Tính chất cộng cận: ∫ₐᵇ = ∫ₐᶜ + ∫ᶜᵇ.`,
    extra: () => [E.sl('Cận dưới a', 0, 6.3, 0.1, 'a', v => fm(v)), E.sl('Cận trên b', 0, 6.3, 0.1, 'b', v => fm(v))],
    top: () => `∫ sin x dx từ ${fm(S.a)} đến ${fm(S.b)}`,
    draw() { const P = ax(x, 110, 300, 112, 150, 0, 6.8, -1.5, 1.5, [[PI / 2, 'π/2'], [PI, 'π'], [1.5 * PI, '3π/2'], [2 * PI, '2π']], tk(-1, 1, 1)), a = Math.min(S.a, S.b), b = Math.max(S.a, S.b), sp = integ(t => Math.max(0, f(t)), a, b), sn = integ(t => Math.max(0, -f(t)), a, b), sgn = S.b >= S.a ? 1 : -1;
      area(x, P, t => Math.max(0, f(t)), a, b, GF); area(x, P, t => Math.min(0, f(t)), a, b, RFl); plt(x, f, P, 0, 6.6, -1.5, 1.5, C.y, 5); sg(x, P(S.a, -1.5), P(S.a, 1.5), C.b, 3, [7, 7]); sg(x, P(S.b, -1.5), P(S.b, 1.5), C.w, 3, [7, 7]); tx(x, 'a', P(S.a, 0)[0], 60, 26, C.b, 'center', 800); tx(x, 'b', P(S.b, 0)[0], 540, 26, C.w, 'center', 800);
      T(x, 'y = sin x', 90, 34, C.y, 800); T(x, 'Phần trên trục (xanh): ' + fm(sp, 3), 160, 26, C.g, 700); T(x, 'Phần dưới trục (đỏ): ' + fm(sn, 3), 205, 26, C.r, 700); T(x, 'Tổng diện tích: ' + fm(sp + sn, 3), 250, 24, C.d);
      T(x, 'Tích phân từ a đến b:', 340, 26); T(x, hid(S, fm(sgn * (sp - sn), 3)), 395, 50, C.y, 800); if (S.show) T(x, sgn > 0 ? '= xanh − đỏ' : '= −(xanh − đỏ) vì b < a', 450, 24, C.d); },
    p: 'Nếu f(x) ≥ 0 trên [a; b] thì ∫ₐᵇ f(x)dx là diện tích hình thang cong. Nếu f(x) ≤ 0 thì tích phân bằng số đối của diện tích. Tổng quát, tích phân bằng tổng diện tích các phần nằm trên trục hoành trừ tổng diện tích các phần nằm dưới. Quy ước: ∫ₐᵃ f(x)dx = 0; ∫ₐᵇ f(x)dx = −∫ᵇₐ f(x)dx.',
    ans: '∫₀^π sin x dx = 2; ∫_π^2π sin x dx = −2; ∫₀^2π sin x dx = 0. Diện tích hình phẳng giới hạn bởi y = sin x và Ox trên [0; 2π] là 4.' };
});

/* ---------- Diện tích hình phẳng ---------- */
sim('dien-tich-hinh-phang', L2, '🟩', 'Diện tích hình phẳng', 'Hình phẳng giới hạn bởi đồ thị và trục hoành, hoặc kẹp giữa hai đồ thị: cộng các dải mỏng có chiều cao |f(x) − g(x)|', E => {
  const { S, x } = E; Object.assign(S, { k: 0, b: 3 }); const f0 = t => t * t - 2 * t, f1 = t => t + 2, g1 = t => t * t;
  return { tt: () => S.k ? 'Diện tích phần kẹp giữa hai đồ thị bằng bao nhiêu?' : 'Vì sao tích phân bằng 0 mà diện tích khác 0?', chips: chip(S, ['Đồ thị và trục Ox', 'Giữa hai đồ thị'], i => { S.b = i ? 0.5 : 3; }),
    q: () => S.k ? `Hình phẳng giới hạn bởi parabol y = x² và đường thẳng y = x + 2. Kéo dải mỏng (đỏ) chạy ngang hình. <b>Dự đoán: hai đồ thị cắt nhau tại đâu? Chiều cao của dải mỏng tại x tính thế nào? Diện tích cả hình bằng bao nhiêu?</b>` : `Hình phẳng giới hạn bởi đồ thị y = x² − 2x, trục Ox và hai đường thẳng x = 0, x = b. <b>Dự đoán: với b = 3, tích phân ∫₀³ (x² − 2x)dx bằng bao nhiêu? Diện tích hình phẳng có bằng số đó không?</b>`,
    c: () => S.k ? 'Hoành độ giao điểm: x² = x + 2 ⇔ x = −1 hoặc x = 2. Trên [−1; 2] đường thẳng nằm trên parabol nên dải mỏng tại x cao (x + 2) − x². <b>S = ∫₋₁² (x + 2 − x²)dx = [x²/2 + 2x − x³/3] từ −1 đến 2 = 4,5.</b> Tổng quát: S = ∫ₐᵇ |f(x) − g(x)|dx.' : `Trên [0; 2] đồ thị nằm dưới trục hoành, trên [2; 3] nằm trên. Với b = ${fm(S.b)}: tích phân = ${fm(integ(f0, 0, S.b), 3)}, còn <b>diện tích S = ∫₀ᵇ |x² − 2x|dx = ${fm(integ(t => Math.abs(f0(t)), 0, S.b), 3)}</b>. Khi b = 3 hai phần đều bằng 4/3 nên tích phân bằng 0 nhưng diện tích là 8/3. Muốn tính diện tích phải xét dấu của f(x) để bỏ dấu giá trị tuyệt đối, tách thành từng đoạn.`,
    extra: () => S.k ? [E.sl('Vị trí dải mỏng x', -1, 2, 0.1, 'b', v => fm(v))] : [E.sl('Cận trên b', 0.5, 3, 0.1, 'b', v => fm(v))],
    top: () => S.k ? 'y = x² và y = x + 2' : `y = x² − 2x trên [0; ${fm(S.b)}]`,
    draw() { if (!S.k) { const b = S.b, P = ax(x, 190, 380, 190, 95, -0.7, 3.5, -1.6, 3.4, tk(1, 3, 1), tk(-1, 3, 1)); area(x, P, t => Math.max(0, f0(t)), 0, b, GF); area(x, P, t => Math.min(0, f0(t)), 0, b, RFl); plt(x, f0, P, -0.7, 3.4, -1.6, 3.4, C.y, 5); sg(x, P(b, -1.6), P(b, 3.4), C.w, 3, [7, 7]); tx(x, 'b', P(b, 0)[0] + 16, 70, 26, C.w, 'center', 800);
        const I = integ(f0, 0, b), A = integ(t => Math.abs(f0(t)), 0, b); T(x, 'y = x² − 2x', 90, 34, C.y, 800); T(x, 'Tích phân ∫₀ᵇ f(x)dx:', 180, 26, C.b); T(x, fm(I, 3), 228, 42, C.b, 800); T(x, 'Diện tích hình phẳng:', 320, 26, C.g); T(x, hid(S, fm(A, 3)), 370, 46, C.g, 800); if (S.show) T(x, '= đỏ + xanh = ∫₀ᵇ |f(x)|dx', 425, 24, C.d); }
      else { const t = S.b, P = ax(x, 330, 480, 150, 88, -2, 3.1, -0.6, 4.9, tk(-1, 3, 1), tk(1, 4, 1)); area(x, P, f1, -1, 2, BF, g1); plt(x, g1, P, -2, 3, -0.6, 4.9, C.y, 5); plt(x, f1, P, -2, 3, -0.6, 4.9, C.g, 5); sg(x, P(t, g1(t)), P(t, f1(t)), C.r, 9); dot(x, P(-1, 1), 9, C.w); dot(x, P(2, 4), 9, C.w);
        T(x, 'y = x²', 90, 30, C.y, 800); T(x, 'y = x + 2', 130, 30, C.g, 800); T(x, 'Dải mỏng tại x = ' + fm(t) + ':', 210, 26, C.r); T(x, 'cao (x + 2) − x² = ' + fm(f1(t) - g1(t), 2), 255, 28, C.r, 700); T(x, 'Giao điểm:', 330, 26); T(x, hid(S, 'x = −1 và x = 2'), 372, 32, C.w, 800); T(x, 'Diện tích:', 440, 26); T(x, hid(S, '4,5'), 490, 50, C.b, 800); } },
    p: 'Diện tích hình phẳng giới hạn bởi đồ thị y = f(x) liên tục, trục hoành và hai đường thẳng x = a, x = b: S = ∫ₐᵇ |f(x)|dx. Diện tích hình phẳng giới hạn bởi hai đồ thị y = f(x), y = g(x) và hai đường thẳng x = a, x = b: S = ∫ₐᵇ |f(x) − g(x)|dx.',
    ans: '∫₀³ |x² − 2x|dx = ∫₀² (2x − x²)dx + ∫₂³ (x² − 2x)dx = 4/3 + 4/3 = 8/3. Giữa y = x² và y = x + 2: S = ∫₋₁² (x + 2 − x²)dx = 4,5.' };
});

/* ---------- Thể tích khối tròn xoay ---------- */
sim('the-tich-khoi-tron-xoay', L2, '🏺', 'Thể tích khối tròn xoay', 'Quay hình phẳng dưới đồ thị quanh trục Ox để được khối tròn xoay, rồi cắt khối thành các lát đĩa mỏng để tính thể tích', E => {
  const { S, x } = E; Object.assign(S, { k: 0, t: 120, n: 8, m: 0, ry: -28 }); const { cam, seg } = G3;
  const F = [{ n: 'y = √x, 0 ≤ x ≤ 4', f: Math.sqrt, a: 0, b: 4, V: 8 * PI, vs: 'π∫₀⁴ x dx = 8π', u: 85 }, { n: 'y = x/2, 0 ≤ x ≤ 4 (khối nón)', f: t => t / 2, a: 0, b: 4, V: 16 * PI / 3, vs: 'π∫₀⁴ (x²/4)dx = 16π/3', u: 85 }, { n: 'y = √(4 − x²) (khối cầu)', f: t => Math.sqrt(Math.max(0, 4 - t * t)), a: -2, b: 2, V: 32 * PI / 3, vs: 'π∫₋₂² (4 − x²)dx = 32π/3', u: 85 }];
  return { tt: () => 'Tính thể tích khối tròn xoay bằng cách nào?', chips: chip(S, F.map(f => f.n)),
    q: () => `Hình phẳng (vàng) giới hạn bởi đồ thị ${F[S.k].n.split(',')[0].split(' (')[0]}, trục Ox. Quay nó quanh trục Ox, rồi bấm cắt khối thành các lát đĩa mỏng. <b>Dự đoán: lát đĩa tại x có bán kính bao nhiêu, diện tích mặt đĩa bao nhiêu? Cộng các lát lại ta được công thức nào?</b>`,
    c: () => `Mặt cắt vuông góc với Ox tại x là hình tròn bán kính f(x), diện tích πf(x)². Lát đĩa dày Δx có thể tích ≈ πf(x)²Δx. Cộng tất cả các lát và cho Δx → 0: <b>V = π∫ₐᵇ f(x)²dx</b>. Ở đây V = ${F[S.k].vs} ≈ ${fm(F[S.k].V, 2)}.${S.k === 1 ? ' Kết quả khớp công thức khối nón V = ⅓πr²h với r = 2, h = 4.' : S.k === 2 ? ' Kết quả khớp công thức khối cầu V = 4/3·πR³ với R = 2.' : ''} Với ${S.n} lát, tổng thể tích các đĩa là ${fm((() => { const f = F[S.k], h = (f.b - f.a) / S.n; let s = 0; for (let i = 0; i < S.n; i++) s += PI * f.f(f.a + (i + 0.5) * h) ** 2 * h; return s; })(), 2)}.`,
    btns: () => [[S.m ? '↺ Xem hình quay' : '🔪 Cắt thành lát đĩa', () => { S.m = 1 - S.m; }, 'pri']],
    extra: () => [S.m ? E.sl('Số lát đĩa', 2, 40, 1, 'n', v => v) : E.sl('Góc quay quanh Ox', 0, 360, 10, 't', v => v + '°'), G3.xr(E)],
    top: () => F[S.k].n + (S.m ? ' · ' + S.n + ' lát đĩa' : ' · quay ' + S.t + '°'),
    draw() { const f = F[S.k], K = cam(S, 430, 310, f.u, 16), cx = (f.a + f.b) / 2, pp = (t, r, ph) => [t - cx, r * Math.cos(ph), r * Math.sin(ph)], N = 40;
      const ringP = (t, r, a0, a1, col, lw, fill) => { x.beginPath(); for (let i = 0; i <= 36; i++) { const q = K(pp(t, r, a0 + (a1 - a0) * i / 36)); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); } if (fill) { x.fillStyle = fill; x.fill(); } x.strokeStyle = col; x.lineWidth = lw; x.stroke(); };
      const prof = (ph, fill, col, lw) => { const pts = []; for (let i = 0; i <= N; i++) { const t = f.a + (f.b - f.a) * i / N; pts.push(K(pp(t, f.f(t), ph))); } pts.push(K(pp(f.b, 0, 0))); pts.push(K(pp(f.a, 0, 0))); pg(x, pts, fill, col, lw); };
      seg(x, K, [f.a - cx - 0.7, 0, 0], [f.b - cx + 0.9, 0, 0], C.d, 3); const e = K([f.b - cx + 0.9, 0, 0]); tx(x, 'x', e[0] + 16, e[1], 24, C.d);
      if (!S.m) { const th = S.t * DG; for (let a = 15; a < S.t; a += 15) prof(a * DG, 'rgba(111,182,255,.07)', 'rgba(111,182,255,.45)', 1.5); if (S.t > 0) [0.25, 0.5, 0.75, 1].forEach(s => { const t = f.a + (f.b - f.a) * s; ringP(t, f.f(t), 0, th, C.b, 2.5); }); if (S.t > 0 && S.t < 360) prof(th, 'rgba(111,182,255,.25)', C.b, 3); prof(0, YF, C.y, 4); }
      else { const h = (f.b - f.a) / S.n, ds = []; for (let i = 0; i < S.n; i++) ds.push({ t: f.a + i * h, r: f.f(f.a + (i + 0.5) * h) }); const fr = K([1, 0, 0])[2] > K([0, 0, 0])[2]; (fr ? ds : ds.reverse()).forEach(d => { const t0 = fr ? d.t : d.t + h, t1 = fr ? d.t + h : d.t; ringP(t0, d.r, 0, 2 * PI, C.b, 1.5, 'rgba(111,182,255,.10)'); ringP(t1, d.r, 0, 2 * PI, C.b, 2, 'rgba(111,182,255,.22)'); }); prof(0, null, C.y, 3); }
      let vn = 0; { const h = (f.b - f.a) / S.n; for (let i = 0; i < S.n; i++) vn += PI * f.f(f.a + (i + 0.5) * h) ** 2 * h; }
      T(x, f.n.split(' (')[0], 90, 28, C.y, 800); T(x, 'Mặt cắt tại x: hình tròn', 150, 24, C.d); T(x, 'bán kính f(x), diện tích πf(x)²', 185, 24, C.d);
      if (S.m) { T(x, 'Tổng ' + S.n + ' lát đĩa:', 260, 26, C.b); T(x, fm(vn, 2), 305, 42, C.b, 800); } else { T(x, 'Đã quay: ' + S.t + '°', 270, 30, C.b, 800); }
      T(x, 'Thể tích khối tròn xoay:', 400, 26); T(x, hid(S, f.vs.split('= ')[1] + ' ≈ ' + fm(f.V, 2)), 448, 36, C.g, 800); if (S.show) T(x, 'V = ' + f.vs.split(' =')[0], 495, 24, C.g); },
    p: 'Cho hàm số y = f(x) liên tục, không âm trên [a; b]. Quay hình phẳng giới hạn bởi đồ thị y = f(x), trục Ox và hai đường thẳng x = a, x = b quanh trục Ox ta được khối tròn xoay có thể tích V = π∫ₐᵇ f(x)²dx.',
    ans: 'y = √x trên [0; 4]: V = π∫₀⁴ x dx = 8π ≈ 25,13. y = x/2 trên [0; 4]: V = 16π/3 ≈ 16,76 (khối nón r = 2, h = 4). y = √(4 − x²): V = 32π/3 ≈ 33,51 (khối cầu R = 2).' };
});

/* ---------- Thể tích vật thể theo thiết diện ---------- */
sim('the-tich-vat-the-thiet-dien', L2, '🔪', 'Thể tích vật thể theo mặt cắt', 'Cắt vật thể bằng mặt phẳng vuông góc với trục Ox: biết diện tích S(x) của mọi mặt cắt là tính được thể tích', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 4, ry: -32 }); const { cam, seg, poly } = G3;
  const F = [{ n: 'Hình chóp tứ giác đều', a: 0, b: 6, s: t => 2 * t / 3, Ss: 'S(x) = (2x/3)² = 4x²/9', V: 32, vs: '∫₀⁶ (4x²/9)dx = 32' }, { n: 'Vật thể đáy tròn, mặt cắt vuông', a: -2, b: 2, s: t => 2 * Math.sqrt(Math.max(0, 4 - t * t)), Ss: 'S(x) = 4(4 − x²)', V: 128 / 3, vs: '∫₋₂² 4(4 − x²)dx = 128/3' }];
  return { tt: () => 'Biết diện tích mọi mặt cắt thì tính thể tích thế nào?', chips: chip(S, F.map(f => f.n), i => { S.a = i ? 0.5 : 4; }),
    q: () => [`Hình chóp tứ giác đều đỉnh O, cao 6, đáy là hình vuông cạnh 4, đặt nằm dọc trục Ox. Mặt phẳng vuông góc với Ox tại x cắt hình chóp theo một hình vuông. <b>Dự đoán: cạnh của hình vuông ấy bằng bao nhiêu theo x? Diện tích S(x)? Cộng các lát mỏng lại có ra công thức ⅓ · đáy · cao không?</b>`, `Vật thể có đáy là hình tròn bán kính 2; mọi mặt cắt vuông góc với trục Ox là hình vuông dựng trên dây cung của đáy. <b>Dự đoán: mặt cắt tại x có cạnh bằng bao nhiêu? Thể tích vật thể tính thế nào?</b>`][S.k],
    c: () => ['Theo định lí Thalès, mặt cắt tại x là hình vuông cạnh 4x/6 = 2x/3, diện tích S(x) = 4x²/9. Lát mỏng dày Δx có thể tích ≈ S(x)Δx nên <b>V = ∫₀⁶ S(x)dx = 4/9 · 6³/3 = 32</b>, đúng bằng ⅓ · 16 · 6. Tổng quát: <b>V = ∫ₐᵇ S(x)dx</b>, với S(x) là diện tích mặt cắt vuông góc với Ox tại điểm có hoành độ x.', 'Dây cung của đường tròn x² + z² = 4 tại hoành độ x dài 2√(4 − x²), nên mặt cắt là hình vuông có diện tích S(x) = 4(4 − x²). <b>V = ∫₋₂² 4(4 − x²)dx = 4(16 − 16/3) = 128/3 ≈ 42,67.</b> Vật thể này không phải khối tròn xoay, cũng không có công thức thể tích quen thuộc, nhưng tích phân vẫn tính được.'][S.k],
    extra: () => [E.sl('Vị trí mặt cắt x', S.k ? -2 : 0, S.k ? 2 : 6, 0.1, 'a', v => fm(v)), G3.xr(E)],
    top: () => F[S.k].n + ' · x = ' + fm(S.a),
    draw() { const f = F[S.k], cx = (f.a + f.b) / 2, u = S.k ? 80 : 68, K = cam(S, 430, S.k ? 400 : 330, u, 18), sq = t => { const s = f.s(t), h = s / 2; return S.k ? [[t - cx, 0, h], [t - cx, s, h], [t - cx, s, -h], [t - cx, 0, -h]] : [[t - cx, -h, h], [t - cx, h, h], [t - cx, h, -h], [t - cx, -h, -h]]; };
      seg(x, K, [f.a - cx - 0.6, 0, 0], [f.b - cx + 0.9, 0, 0], C.d, 3); const e = K([f.b - cx + 0.9, 0, 0]); tx(x, 'x', e[0] + 16, e[1], 24, C.d);
      if (S.k) { x.beginPath(); for (let i = 0; i <= 48; i++) { const q = K([2 * Math.cos(i * PI / 24), 0, 2 * Math.sin(i * PI / 24)]); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); } x.fillStyle = 'rgba(255,216,74,.15)'; x.fill(); x.strokeStyle = C.y; x.lineWidth = 3; x.stroke(); }
      const n = 16, list = []; for (let i = 0; i <= n; i++) list.push(f.a + (f.b - f.a) * i / n); const fr = K([1, 0, 0])[2] > K([0, 0, 0])[2]; (fr ? list : list.reverse()).forEach(t => poly(x, K, sq(t), 'rgba(111,182,255,.06)', 'rgba(111,182,255,.55)', 1.5));
      [0, 1, 2, 3].forEach(j => { x.beginPath(); for (let i = 0; i <= 40; i++) { const q = K(sq(f.a + (f.b - f.a) * i / 40)[j]); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); } x.strokeStyle = C.b; x.lineWidth = 3; x.stroke(); });
      poly(x, K, sq(S.a), 'rgba(255,122,106,.5)', C.r, 4); const s = f.s(S.a);
      T(x, f.n, 90, 26, C.y, 800); T(x, 'Mặt cắt tại x = ' + fm(S.a) + ':', 160, 26, C.r); T(x, 'hình vuông cạnh ' + fm(s, 2), 200, 26, C.r, 700); T(x, 'S(x) = ' + fm(s * s, 2), 245, 34, C.r, 800); T(x, 'Công thức S(x):', 320, 24); T(x, hid(S, f.Ss.split('S(x) = ')[1]), 360, 28, C.w, 800); T(x, 'Thể tích V = ∫S(x)dx:', 430, 24); T(x, hid(S, f.vs.split('= ')[1] + (S.k ? ' ≈ 42,67' : '')), 478, 40, C.g, 800); },
    p: 'Cắt một vật thể bởi hai mặt phẳng vuông góc với trục Ox tại x = a và x = b. Một mặt phẳng tuỳ ý vuông góc với Ox tại điểm có hoành độ x (a ≤ x ≤ b) cắt vật thể theo mặt cắt có diện tích S(x), với S(x) liên tục trên [a; b]. Khi đó thể tích phần vật thể nằm giữa hai mặt phẳng là V = ∫ₐᵇ S(x)dx. Khối tròn xoay là trường hợp riêng với S(x) = πf(x)².',
    ans: 'Hình chóp: V = ∫₀⁶ (4x²/9)dx = 32 = ⅓ · 4² · 6. Vật thể đáy tròn: V = ∫₋₂² 4(4 − x²)dx = 128/3.' };
});
})();
