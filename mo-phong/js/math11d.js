/* Toán 11 – Đạo hàm. */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc } = Lab.km, { arrow } = Lab.km10, { sim, ax, plt, tick, fi, ring } = Lab.km11;
const L5 = 'Đạo hàm', PI = Math.PI;
const sgn = (v, n = 2) => (v < 0 ? '− ' : '+ ') + fm(Math.abs(v), n);

/* ---------- Vận tốc tức thời ---------- */
sim('van-toc-tuc-thoi', L5, '🍎', 'Vận tốc tức thời', 'Vật rơi tự do đi nhanh dần nên không có một vận tốc chung. Tính vận tốc trung bình trên những khoảng thời gian ngắn dần quanh một thời điểm để tìm vận tốc tại đúng thời điểm đó', E => {
  const { S, x } = E; Object.assign(S, { t: 1, h: 1 }); const s = t => 4.9 * t * t, vtb = () => (s(S.t + S.h) - s(S.t)) / S.h;
  return { tt: () => `Tại giây thứ ${fm(S.t)}, vật đang rơi nhanh bao nhiêu?`,
    q: () => `Thả một vật rơi tự do: sau t giây vật rơi được s(t) = 4,9t² (m). Vận tốc trung bình trong khoảng từ t₀ = ${fm(S.t)} s đến t₀ + Δt là Δs/Δt. <b>Dự đoán: thu nhỏ Δt dần về 0 thì vận tốc trung bình tiến đến giá trị nào? Giá trị đó có ý nghĩa gì?</b>`,
    c: () => `Δs/Δt = [4,9(t₀ + Δt)² − 4,9t₀²]/Δt = 9,8t₀ + 4,9Δt. Khi Δt → 0, vận tốc trung bình tiến đến <b>9,8t₀ = ${fm(9.8 * S.t, 2)} m/s</b>: đó là <b>vận tốc tức thời</b> tại t₀ = ${fm(S.t)} s. Giới hạn của tỉ số Δs/Δt khi Δt → 0 chính là <b>đạo hàm</b> của s tại t₀: v(t₀) = s′(t₀). Trên đồ thị, cát tuyến qua hai điểm xoay dần thành tiếp tuyến. Cùng ý tưởng ấy cho tốc độ thay đổi tức thời của nhiệt độ, của dân số, của cường độ dòng điện…`,
    extra: () => [E.sl('Thời điểm t₀', 0.5, 2, 0.25, 't', v => fm(v, 2) + ' s'), E.sl('Khoảng thời gian Δt', 0.01, 1, 0.01, 'h', v => fm(v, 2) + ' s')],
    top: () => `Từ ${fm(S.t, 2)} s đến ${fm(S.t + S.h, 2)} s · vận tốc trung bình ${fm(vtb(), 3)} m/s`,
    draw() { const t0 = S.t, t1 = t0 + S.h, P = ax(x, 300, 500, 150, 9, 0, 3.4, 0, 49, tick(0.5, 3, 0.5), tick(10, 40, 10), 't (s)', 's (m)'), bx = 150, by = v => 60 + v * 9;
      sg(x, [bx, 50], [bx, 520], C.grid, 3); sg(x, [bx - 50, 50], [bx + 50, 50], C.d, 5); [0, 10, 20, 30, 40].forEach(v => { sg(x, [bx - 12, by(v)], [bx + 12, by(v)], C.d, 2); tx(x, v + ' m', bx - 22, by(v), 18, C.d, 'right'); });
      rc(x, bx + 18, by(s(t0)), 10, (s(t1) - s(t0)) * 9, 'rgba(255,169,77,.5)', null); dot(x, [bx, by(s(t0))], 12, C.b); if (s(t1) < 49) dot(x, [bx, by(s(t1))], 12, C.r); tx(x, 'Δs', bx + 46, by((s(t0) + s(t1)) / 2), 22, C.o, 'left', 700);
      plt(x, s, P, 0, 3.2, 0, 48, C.y, 5); const a = P(t0, s(t0)), b = P(t1, s(t1)), m = vtb(), ln = u => s(t0) + m * (u - t0); plt(x, ln, P, 0, 3.2, 0, 48, C.o, 3);
      if (S.show) plt(x, u => s(t0) + 9.8 * t0 * (u - t0), P, 0, 3.2, 0, 48, C.g, 3, [10, 7]); sg(x, a, [b[0], a[1]], C.d, 2, [6, 6]); sg(x, [b[0], a[1]], b, C.d, 2, [6, 6]); dot(x, a, 9, C.b); dot(x, b, 9, C.r);
      const L = 900; tx(x, 's(t) = 4,9t²', L, 90, 34, C.y, 'left', 800); tx(x, 'Δt = ' + fm(S.h, 2) + ' s', L, 165, 28, C.w, 'left', 700); tx(x, 'Δs = ' + fm(s(t1) - s(t0), 4) + ' m', L, 210, 28, C.o, 'left', 700); tx(x, 'Vận tốc trung bình:', L, 280, 26, C.w, 'left'); tx(x, fm(m, 3) + ' m/s', L, 328, 38, C.o, 'left', 800);
      tx(x, 'Vận tốc tức thời tại t₀:', L, 420, 26, C.w, 'left'); tx(x, S.show ? fm(9.8 * t0, 2) + ' m/s' : '?', L, 470, 44, C.g, 'left', 800); },
    p: 'Vận tốc tức thời của chuyển động s = s(t) tại thời điểm t₀ là v(t₀) = lim [s(t) − s(t₀)]/(t − t₀) khi t → t₀. Tổng quát, đạo hàm của hàm số y = f(x) tại x₀ là f′(x₀) = lim [f(x) − f(x₀)]/(x − x₀) khi x → x₀ (nếu giới hạn hữu hạn tồn tại). Đạo hàm cho biết tốc độ thay đổi tức thời của đại lượng y theo x.',
    note: 'Lấy g = 9,8 m/s² và bỏ qua sức cản không khí.',
    ans: 't₀ = 1 s: Δt = 1 → 14,7 m/s; Δt = 0,1 → 10,29 m/s; Δt = 0,01 → 9,849 m/s. Vận tốc tức thời 9,8 m/s.' };
});

/* ---------- Ý nghĩa hình học: cát tuyến thành tiếp tuyến ---------- */
sim('tiep-tuyen-he-so-goc', L5, '📐', 'Tiếp tuyến và hệ số góc', 'Cho điểm M chạy trên đồ thị về gần điểm M₀: cát tuyến M₀M xoay dần tới một vị trí giới hạn là tiếp tuyến. Hệ số góc của tiếp tuyến chính là đạo hàm tại điểm đó', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 1, h: 1.5, tg: 0 });
  const KS = [{ n: 'y = x²/2', f: t => t * t / 2, d: t => t, ds: 'x' }, { n: 'y = sin x', f: Math.sin, d: Math.cos, ds: 'cos x' }, { n: 'y = x³/3 − x', f: t => t * t * t / 3 - t, d: t => t * t - 1, ds: 'x² − 1' }];
  return { tt: () => `Tiếp tuyến của ${KS[S.k].n} tại x₀ = ${fm(S.a)} dốc bao nhiêu?`,
    chips: () => KS.map((o, i) => [o.n, () => { S.k = i; S.tg = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `M₀ là điểm có hoành độ x₀ = ${fm(S.a)} trên đồ thị ${KS[S.k].n}; M có hoành độ x₀ + h. Cát tuyến M₀M có hệ số góc [f(x₀ + h) − f(x₀)]/h. <b>Dự đoán: kéo h về 0 thì cát tuyến tiến tới đường nào? Hệ số góc tiến tới số nào?</b>`,
    c: () => { const o = KS[S.k], a = S.a, k = o.d(a), y0 = o.f(a); return `Khi h → 0, cát tuyến M₀M xoay dần tới <b>tiếp tuyến</b> tại M₀ và hệ số góc tiến tới <b>f′(${fm(a)}) = ${fm(k, 3)}</b> (ở đây f′(x) = ${o.ds}). <b>Ý nghĩa hình học:</b> đạo hàm f′(x₀) là hệ số góc của tiếp tuyến với đồ thị tại M₀(x₀; f(x₀)). Phương trình tiếp tuyến: <b>y = f′(x₀)(x − x₀) + f(x₀)</b> = ${fm(k, 3)}(x ${sgn(-a)}) ${sgn(y0, 3)}. ${Math.abs(k) < 1e-9 ? 'Tại đây f′ = 0: tiếp tuyến nằm ngang.' : k > 0 ? 'f′ > 0: đồ thị đang đi lên.' : 'f′ < 0: đồ thị đang đi xuống.'}`; },
    btns: () => [[S.tg ? '🙈 Ẩn tiếp tuyến' : '📐 Vẽ tiếp tuyến', () => { S.tg = 1 - S.tg; }, 'pri']],
    extra: () => [E.sl('Hoành độ x₀', -2, 2, 0.25, 'a', v => fm(v, 2)), E.sl('Khoảng cách h', 0.01, 2, 0.01, 'h', v => fm(v, 2))],
    top: () => { const o = KS[S.k]; return `h = ${fm(S.h, 2)} · hệ số góc cát tuyến ${fm((o.f(S.a + S.h) - o.f(S.a)) / S.h, 3)}`; },
    draw() { const o = KS[S.k], a = S.a, b = a + S.h, X0 = -3.7, X1 = 4.7, Y0 = -1.9, Y1 = 3.7, P = ax(x, 370, 400, 92, 92, X0, X1, Y0, Y1, tick(-3, 4, 1).filter(t => t[0]), tick(-1, 3, 1).filter(t => t[0])), m = (o.f(b) - o.f(a)) / S.h, k = o.d(a), tg = S.tg || S.show;
      plt(x, o.f, P, X0, X1 - 0.2, Y0, Y1, C.y, 5); plt(x, t => o.f(a) + m * (t - a), P, X0, X1 - 0.2, Y0, Y1, C.o, 3); if (tg) plt(x, t => o.f(a) + k * (t - a), P, X0, X1 - 0.2, Y0, Y1, C.g, 4, [12, 7]);
      const A = P(a, o.f(a)), B = P(b, o.f(b)); if (S.h > 0.15) { sg(x, A, [B[0], A[1]], C.d, 2, [6, 6]); sg(x, [B[0], A[1]], B, C.d, 2, [6, 6]); tx(x, 'h', (A[0] + B[0]) / 2, A[1] + 18, 22, C.d); }
      dot(x, A, 10, C.b); if (o.f(b) < Y1 && o.f(b) > Y0) dot(x, B, 9, C.r); tx(x, 'M₀', A[0] - 22, A[1] - 22, 24, C.b, 'center', 800); if (S.h > 0.3 && o.f(b) < Y1) tx(x, 'M', B[0] + 20, B[1] - 16, 24, C.r, 'center', 800);
      const L = 900; tx(x, o.n, L, 90, 36, C.y, 'left', 800); tx(x, 'h = ' + fm(S.h, 2), L, 165, 28, C.w, 'left', 700); tx(x, 'Hệ số góc cát tuyến:', L, 230, 26, C.w, 'left'); tx(x, fm(m, 4), L, 278, 38, C.o, 'left', 800); tx(x, 'Hệ số góc tiếp tuyến:', L, 360, 26, C.w, 'left'); tx(x, tg ? 'f′(' + fm(a) + ') = ' + fm(k, 3) : '?', L, 408, 36, C.g, 'left', 800);
      if (S.show) tx(x, 'y = ' + fm(k, 3) + '(x ' + sgn(-a) + ') ' + sgn(o.f(a), 3), L, 480, 24, C.g, 'left', 700); },
    p: 'Đạo hàm của hàm số y = f(x) tại x₀: f′(x₀) = lim [f(x₀ + h) − f(x₀)]/h khi h → 0. Ý nghĩa hình học: f′(x₀) là hệ số góc của tiếp tuyến với đồ thị tại điểm M₀(x₀; f(x₀)). Phương trình tiếp tuyến tại M₀: y = f′(x₀)(x − x₀) + f(x₀).',
    ans: 'y = x²/2 tại x₀ = 1: f′(1) = 1, tiếp tuyến y = x − 0,5. y = sin x tại x₀ = 0: f′(0) = 1, tiếp tuyến y = x. y = x³/3 − x tại x₀ = 1: f′(1) = 0, tiếp tuyến y = −2/3.' };
});

/* ---------- Số e và lãi kép ---------- */
sim('so-e-lai-kep-lien-tuc', L5, '🏦', 'Số e từ bài toán lãi kép', 'Gửi 1 đồng với lãi suất 100% một năm. Chia năm thành càng nhiều kì tính lãi thì cuối năm càng nhận được nhiều tiền hơn, nhưng không tăng mãi: số tiền tiến tới một hằng số đặc biệt', E => {
  const { S, x } = E; Object.assign(S, { k: 0 }); const NS = [[1, 'Một năm'], [2, 'Nửa năm'], [4, 'Quý'], [12, 'Tháng'], [365, 'Ngày'], [8760, 'Giờ'], [525600, 'Phút']], val = n => (1 + 1 / n) ** n;
  return { tt: 'Tính lãi càng nhiều kì thì tiền có tăng mãi không?',
    chips: () => NS.map((o, i) => [o[1], () => { S.k = i; }, S.k === i ? 'on' : '']),
    q: () => `Gửi 1 (trăm triệu đồng) với lãi suất 100% một năm. Nếu ngân hàng chia năm thành n kì, mỗi kì trả lãi 1/n và nhập lãi vào gốc, thì cuối năm có (1 + 1/n)ⁿ. Đang chọn n = ${fi(NS[S.k][0])}: được ${fm(val(NS[S.k][0]), 5)}. <b>Dự đoán: tính lãi theo ngày, theo giờ, theo phút… thì số tiền cuối năm có lớn tuỳ ý không? Nếu không thì nó tiến tới đâu?</b>`,
    c: () => `Số tiền tăng theo n nhưng ngày càng chậm và <b>không vượt quá 2,71828…</b> Giới hạn <b>lim (1 + 1/n)ⁿ = e ≈ 2,718281828</b> là một số vô tỉ, gọi là số e. Nếu tính lãi “liên tục” với lãi suất năm r thì sau t năm có A · e^(rt). Số e là cơ số của lôgarit tự nhiên ln x và hàm số y = eˣ có tính chất đặc biệt: <b>(eˣ)′ = eˣ</b>.`,
    top: () => `n = ${fi(NS[S.k][0])} kì · cuối năm có ${fm(val(NS[S.k][0]), 5)}`,
    draw() { const n = NS[S.k][0], P = (t, v) => [110 + t * 330, 500 - (v - 1) * 240]; sg(x, P(0, 1), P(1.06, 1), C.w, 3); sg(x, P(0, 1), P(0, 2.85), C.w, 3); [1, 1.5, 2, 2.5].forEach(v => { sg(x, P(0, v), P(1, v), C.grid, 2); tx(x, fm(v), 100, P(0, v)[1], 20, C.d, 'right'); }); tx(x, 'đầu năm', P(0, 1)[0], 524, 20, C.d); tx(x, 'cuối năm', P(1, 1)[0], 524, 20, C.d); tx(x, 'Số dư trong năm', P(0.5, 1)[0], 552, 22, C.w);
      x.beginPath(); x.moveTo(...P(0, 1)); if (n <= 365) { let v = 1; for (let i = 1; i <= n; i++) { x.lineTo(...P(i / n, v)); v *= 1 + 1 / n; x.lineTo(...P(i / n, v)); } } else for (let i = 0; i <= 100; i++) x.lineTo(...P(i / 100, val(n) ** (i / 100))); x.strokeStyle = C.y; x.lineWidth = 5; x.stroke(); dot(x, P(1, val(n)), 9, C.y);
      const Q = (i, v) => [520 + i * 50, 500 - (v - 1) * 240]; sg(x, Q(-0.4, 1), Q(6.8, 1), C.w, 3); NS.forEach((o, i) => { const v = val(o[0]), q = Q(i, v); rc(x, q[0] - 14, q[1], 28, 500 - q[1], i === S.k ? C.y : 'rgba(111,182,255,.7)', null); tx(x, o[1], q[0], 520 + (i % 2) * 22, 17, i === S.k ? C.y : C.d); }); tx(x, 'Cuối năm theo số kì', Q(3, 1)[0], 572, 20, C.w);
      const e = Q(0, Math.E)[1]; sg(x, [500, e], [850, e], C.g, 3, [10, 7]); tx(x, S.show ? 'e ≈ 2,71828' : 'không vượt quá: ?', 850, e - 18, 22, C.g, 'right', 700);
      const L = 900; tx(x, '(1 + 1/n)ⁿ', L, 90, 38, C.y, 'left', 800); tx(x, 'n = ' + fi(n), L, 160, 30, C.w, 'left', 700); tx(x, 'Cuối năm có:', L, 240, 26, C.w, 'left'); tx(x, fm(val(n), 6), L, 290, 44, C.y, 'left', 800); tx(x, 'Giới hạn khi n → +∞:', L, 390, 26, C.w, 'left'); tx(x, S.show ? 'e ≈ 2,718282' : '?', L, 442, 40, C.g, 'left', 800); },
    p: 'Số e = lim (1 + 1/n)ⁿ khi n → +∞, e ≈ 2,718281828. Công thức lãi kép liên tục: A(t) = A · e^(rt). Lôgarit tự nhiên: ln x = logₑ x. Đạo hàm: (eˣ)′ = eˣ; (ln x)′ = 1/x.',
    note: 'Lãi suất 100% một năm chỉ để phép tính đơn giản; thực tế ngân hàng không trả mức lãi này.',
    ans: 'n = 1: 2; n = 2: 2,25; n = 4: 2,44141; n = 12: 2,61304; n = 365: 2,71457; n = 8760: 2,71813; n = 525 600: 2,71828. Giới hạn là e.' };
});

/* ---------- Đồ thị của hàm số và của đạo hàm ---------- */
sim('do-thi-ham-so-va-dao-ham', L5, '📉', 'Hàm số và đạo hàm của nó', 'Cho tiếp điểm chạy dọc đồ thị, ghi lại hệ số góc của tiếp tuyến tại từng điểm: các giá trị ấy vẽ nên đồ thị của đạo hàm. Đoán công thức đạo hàm của x², x³ − 3x, sin x, eˣ, ln x, √x', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: -1, full: 0 });
  const KS = [{ n: 'y = x²', f: t => t * t, d: t => 2 * t, ds: '2x', lo: -3 }, { n: 'y = x³ − 3x', f: t => t * t * t - 3 * t, d: t => 3 * t * t - 3, ds: '3x² − 3', lo: -3 }, { n: 'y = sin x', f: Math.sin, d: Math.cos, ds: 'cos x', lo: -3 }, { n: 'y = eˣ', f: Math.exp, d: Math.exp, ds: 'eˣ', lo: -3 }, { n: 'y = ln x', f: t => t <= 0 ? NaN : Math.log(t), d: t => t <= 0 ? NaN : 1 / t, ds: '1/x', lo: 0.1 }, { n: 'y = √x', f: t => t < 0 ? NaN : Math.sqrt(t), d: t => t <= 0 ? NaN : 0.5 / Math.sqrt(t), ds: '1/(2√x)', lo: 0.1 }];
  const xa = () => Math.max(KS[S.k].lo, S.a);
  return { tt: () => `Đạo hàm của ${KS[S.k].n.slice(4)} là hàm số nào?`,
    chips: () => KS.map((o, i) => [o.n, () => { S.k = i; S.full = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Hình trên: đồ thị ${KS[S.k].n} và tiếp tuyến tại điểm có hoành độ x. Hình dưới: chấm điểm (x; hệ số góc của tiếp tuyến). <b>Dự đoán: kéo x từ trái sang phải thì các điểm chấm vẽ nên đường gì? Chỗ đồ thị trên đi lên, đi xuống, nằm ngang thì đường dưới ra sao?</b>`,
    c: () => { const o = KS[S.k]; return `Các hệ số góc vẽ nên đồ thị của <b>y′ = ${o.ds}</b>. ${['(xⁿ)′ = nxⁿ⁻¹: (x²)′ = 2x.', '(x³)′ = 3x², (3x)′ = 3, đạo hàm của hiệu bằng hiệu các đạo hàm.', '(sin x)′ = cos x; tương tự (cos x)′ = −sin x, (tan x)′ = 1/cos²x.', 'Hàm eˣ có đạo hàm bằng chính nó; tổng quát (aˣ)′ = aˣ ln a.', '(ln x)′ = 1/x với x > 0; tổng quát (logₐ x)′ = 1/(x ln a).', '(√x)′ = 1/(2√x) với x > 0; tại x = 0 tiếp tuyến thẳng đứng, không có đạo hàm.'][S.k]} Đồ thị hàm số <b>đi lên</b> ở đâu thì đạo hàm <b>dương</b> ở đó; <b>đi xuống</b> thì đạo hàm <b>âm</b>; tại đỉnh và đáy tiếp tuyến nằm ngang, đạo hàm <b>bằng 0</b>.`; },
    btns: () => [[S.full ? '✏️ Chỉ vẽ đến x' : '✏️ Vẽ cả đồ thị y′', () => { S.full = 1 - S.full; }, 'pri']],
    extra: () => [E.sl('Hoành độ tiếp điểm x', -3, 3, 0.1, 'a', v => fm(v))],
    top: () => { const o = KS[S.k], a = xa(); return `x = ${fm(a)} · hệ số góc tiếp tuyến ${fm(o.d(a), 3)}`; },
    draw() { const o = KS[S.k], a = xa(), X0 = -3.3, X1 = 3.4, xt = tick(-3, 3, 1).filter(t => t[0]), P = ax(x, 440, 190, 112, 36, X0, X1, -2.9, 4.2, xt, [[-2, '−2'], [2, '2'], [4, '4']]), Q = ax(x, 440, 440, 112, 36, X0, X1, -3.2, 3.4, xt, [[-2, '−2'], [2, '2']], 'x', 'y′'), k = o.d(a), y0 = o.f(a), full = S.full || S.show;
      plt(x, o.f, P, X0, X1 - 0.1, -2.9, 4.1, C.y, 5); plt(x, t => y0 + k * (t - a), P, a - 1.1, a + 1.1, -2.9, 4.1, C.g, 4); dot(x, P(a, y0), 9, C.g);
      plt(x, o.d, Q, full ? Math.max(X0, o.lo > 0 ? 0.02 : X0) : Math.max(X0, o.lo > 0 ? 0.02 : X0), full ? X1 - 0.1 : a, -3.2, 3.3, C.b, 5); if (Math.abs(k) < 3.3) { sg(x, Q(a, 0), Q(a, k), C.g, 6); dot(x, Q(a, k), 9, C.b); } sg(x, P(a, -2.9), Q(a, 3.3), 'rgba(255,255,255,.25)', 2, [5, 7]);
      const L = 900; tx(x, o.n, L, 90, 36, C.y, 'left', 800); tx(x, 'Tại x = ' + fm(a) + ':', L, 170, 28, C.w, 'left'); tx(x, 'hệ số góc = ' + fm(k, 3), L, 215, 30, C.g, 'left', 800); tx(x, k > 1e-9 ? 'đồ thị đang đi lên' : k < -1e-9 ? 'đồ thị đang đi xuống' : 'tiếp tuyến nằm ngang', L, 260, 24, C.d, 'left'); tx(x, 'Công thức đạo hàm:', L, 380, 26, C.w, 'left'); tx(x, S.show ? 'y′ = ' + o.ds : 'y′ = ?', L, 432, 42, C.b, 'left', 800); },
    p: 'Đạo hàm của một số hàm số sơ cấp cơ bản: (c)′ = 0; (xⁿ)′ = nxⁿ⁻¹; (√x)′ = 1/(2√x); (sin x)′ = cos x; (cos x)′ = −sin x; (tan x)′ = 1/cos²x; (cot x)′ = −1/sin²x; (eˣ)′ = eˣ; (aˣ)′ = aˣ ln a; (ln x)′ = 1/x; (logₐ x)′ = 1/(x ln a).',
    ans: '(x²)′ = 2x; (x³ − 3x)′ = 3x² − 3; (sin x)′ = cos x; (eˣ)′ = eˣ; (ln x)′ = 1/x; (√x)′ = 1/(2√x).' };
});

/* ---------- Quy tắc đạo hàm của tích và của hàm hợp ---------- */
sim('dao-ham-tich-va-ham-hop', L5, '🧮', 'Đạo hàm của tích và hàm hợp', 'Vì sao (uv)′ không bằng u′v′? Xem diện tích hình chữ nhật có hai cạnh u, v lớn thêm những mảnh nào khi x tăng một chút. Với hàm hợp: hai lần phóng đại liên tiếp thì nhân hai độ phóng đại', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 1, h: 0.5 }); const u = t => t + 1, v = t => t * t / 2 + 1, g = t => 2 * t + 1, f = w => w * w;
  return { tt: () => S.k ? 'y = (2x + 1)²: x tăng một chút thì y tăng gấp mấy lần?' : 'Hình chữ nhật u × v lớn thêm những mảnh nào?',
    chips: () => ['Đạo hàm của tích', 'Đạo hàm của hàm hợp'].map((n, i) => [n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => S.k ? `y = (2x + 1)² là hàm hợp: x → u = 2x + 1 → y = u². Tại x = ${fm(S.a)}, tăng x thêm Δx = ${fm(S.h, 2)}. <b>Dự đoán: u tăng gấp mấy lần Δx? y tăng gấp mấy lần Δu? Vậy y tăng gấp mấy lần Δx?</b>` : `Hình chữ nhật có hai cạnh u = x + 1 và v = x²/2 + 1, diện tích y = u · v. Tại x = ${fm(S.a)}, tăng x thêm Δx = ${fm(S.h, 2)}. <b>Dự đoán: diện tích tăng thêm gồm những mảnh nào? Khi Δx rất nhỏ, mảnh nào không đáng kể?</b>`,
    c: () => { const a = S.a; return S.k ? `Δu/Δx = 2 = u′(x); Δy/Δu → 2u = ${fm(2 * g(a))} = y′(u). Nhân hai “độ phóng đại”: <b>y′ₓ = y′ᵤ · u′ₓ</b> = 2u · 2 = ${fm(4 * g(a))}. Kiểm tra: (2x + 1)² = 4x² + 4x + 1 có đạo hàm 8x + 4 = ${fm(8 * a + 4)} tại x = ${fm(a)}. Quy tắc hàm hợp: [f(u(x))]′ = f′(u) · u′(x); ví dụ (sin 3x)′ = 3cos 3x, (e^(2x))′ = 2e^(2x).` : `Diện tích tăng thêm gồm ba mảnh: dải <b>Δu · v</b>, dải <b>u · Δv</b> và góc nhỏ <b>Δu · Δv</b>. Chia cho Δx rồi cho Δx → 0: hai dải cho u′v + uv′, còn mảnh góc (Δu/Δx) · Δv → 0. Vậy <b>(uv)′ = u′v + uv′</b>, không phải u′v′. Tại x = ${fm(a)}: u′v + uv′ = 1 · ${fm(v(a), 2)} + ${fm(u(a), 2)} · ${fm(a)} = ${fm(v(a) + u(a) * a, 3)}. Tương tự: (u ± v)′ = u′ ± v′; (u/v)′ = (u′v − uv′)/v²; (ku)′ = ku′.`; },
    extra: () => [E.sl('Giá trị x', 0.5, 2, 0.25, 'a', v => fm(v, 2)), E.sl('Số gia Δx', 0.01, 1, 0.01, 'h', v => fm(v, 2))],
    top: () => { const a = S.a, h = S.h; return S.k ? `Δy/Δx = ${fm((f(g(a + h)) - f(g(a))) / h, 3)}` : `Δ(uv)/Δx = ${fm((u(a + h) * v(a + h) - u(a) * v(a)) / h, 3)}`; },
    draw() { const a = S.a, h = S.h, L = 900;
      if (!S.k) { const U = 105, X0 = 110, Y0 = 500, u0 = u(a), v0 = v(a), du = u(a + h) - u0, dv = v(a + h) - v0; rc(x, X0, Y0 - v0 * U, u0 * U, v0 * U, 'rgba(255,216,74,.30)', C.y, 3); rc(x, X0 + u0 * U, Y0 - v0 * U, du * U, v0 * U, 'rgba(111,182,255,.55)', C.b, 2); rc(x, X0, Y0 - (v0 + dv) * U, u0 * U, dv * U, 'rgba(95,208,138,.55)', C.g, 2); rc(x, X0 + u0 * U, Y0 - (v0 + dv) * U, du * U, dv * U, 'rgba(255,122,106,.75)', C.r, 2);
        tx(x, 'u · v', X0 + u0 * U / 2, Y0 - v0 * U / 2, 30, C.y, 'center', 800); tx(x, 'u = ' + fm(u0, 2), X0 + u0 * U / 2, Y0 + 24, 22, C.w); tx(x, 'v = ' + fm(v0, 2), X0 - 14, Y0 - v0 * U / 2, 22, C.w, 'right'); if (du * U > 40) tx(x, 'Δu', X0 + u0 * U + du * U / 2, Y0 + 24, 22, C.b, 'center', 700); if (dv * U > 24) tx(x, 'Δv', X0 - 14, Y0 - (v0 + dv / 2) * U, 22, C.g, 'right', 700);
        const f4 = w => fm(w, 4); tx(x, 'Dải xanh dương Δu · v', L, 100, 24, C.b, 'left', 700); tx(x, '= ' + f4(du * v0), L + 290, 100, 26, C.w, 'left', 800); tx(x, 'Dải xanh lá u · Δv', L, 145, 24, C.g, 'left', 700); tx(x, '= ' + f4(u0 * dv), L + 290, 145, 26, C.w, 'left', 800); tx(x, 'Mảnh góc Δu · Δv', L, 190, 24, C.r, 'left', 700); tx(x, '= ' + f4(du * dv), L + 290, 190, 26, C.w, 'left', 800);
        tx(x, 'Δ(uv)/Δx = ' + fm((u(a + h) * v(a + h) - u0 * v0) / h, 4), L, 280, 30, C.o, 'left', 800); tx(x, 'u′v + uv′ =', L, 370, 28, C.w, 'left'); tx(x, S.show ? fm(v0 + u0 * a, 4) : '?', L, 420, 44, C.g, 'left', 800); tx(x, 'u′v′ = ' + (S.show ? fm(a, 2) + ' (sai)' : '?'), L, 490, 26, C.r, 'left', 700); }
      else { const ln = (y, lo, hi, lab, col, p, q) => { const X0 = 130, W = 660, px = w => X0 + (w - lo) / (hi - lo) * W; sg(x, [X0, y], [X0 + W, y], C.w, 3); for (let i = 0; i <= 4; i++) { const w = lo + (hi - lo) * i / 4; sg(x, [px(w), y - 8], [px(w), y + 8], C.d, 2); tx(x, fm(w), px(w), y + 28, 18, C.d); } tx(x, lab, X0 - 20, y, 28, col, 'right', 800); sg(x, [px(p), y], [px(Math.min(hi, q)), y], col, 12); dot(x, [px(p), y], 8, col); return [px(p), px(Math.min(hi, q))]; };
        const A = ln(120, 0, 4, 'x', C.b, a, a + h), B = ln(290, 0, 8, 'u', C.o, g(a), g(a + h)), D = ln(460, 0, 60, 'y', C.g, f(g(a)), f(g(a + h))); arrow(x, [A[0], 134], [B[0], 272], C.d, 2, 10); arrow(x, [A[1], 134], [B[1], 272], C.d, 2, 10); arrow(x, [B[0], 304], [D[0], 442], C.d, 2, 10); arrow(x, [B[1], 304], [D[1], 442], C.d, 2, 10);
        tx(x, 'u = 2x + 1', 460, 200, 24, C.o, 'center', 700); tx(x, 'y = u²', 460, 372, 24, C.g, 'center', 700); const du = g(a + h) - g(a), dy = f(g(a + h)) - f(g(a));
        tx(x, 'Δx = ' + fm(h, 2), L, 100, 28, C.b, 'left', 700); tx(x, 'Δu = ' + fm(du, 2) + '  (gấp ' + fm(du / h, 2) + ' lần Δx)', L, 160, 24, C.o, 'left', 700); tx(x, 'Δy = ' + fm(dy, 3), L, 220, 24, C.g, 'left', 700); tx(x, '(gấp ' + fm(dy / du, 3) + ' lần Δu)', L, 256, 24, C.g, 'left', 700); tx(x, 'Δy/Δx = ' + fm(dy / h, 3), L, 330, 30, C.w, 'left', 800); tx(x, 'y′ₓ = y′ᵤ · u′ₓ =', L, 410, 28, C.w, 'left'); tx(x, S.show ? fm(2 * g(a)) + ' · 2 = ' + fm(4 * g(a)) : '?', L, 460, 40, C.g, 'left', 800); } },
    p: 'Quy tắc tính đạo hàm: (u + v)′ = u′ + v′; (u − v)′ = u′ − v′; (uv)′ = u′v + uv′; (u/v)′ = (u′v − uv′)/v² (v ≠ 0); (ku)′ = ku′. Đạo hàm của hàm hợp y = f(u), u = g(x): y′ₓ = y′ᵤ · u′ₓ.',
    ans: 'Tích tại x = 1: u = 2, v = 1,5, u′ = 1, v′ = 1: (uv)′ = 1 · 1,5 + 2 · 1 = 3,5 (còn u′v′ = 1). Hàm hợp tại x = 1: u = 3, y′ = 2u · 2 = 12.' };
});

/* ---------- Đạo hàm cấp hai: quãng đường, vận tốc, gia tốc ---------- */
sim('dao-ham-cap-hai-gia-toc', L5, '🚀', 'Đạo hàm cấp hai và gia tốc', 'Ba đồ thị xếp chồng: quãng đường, vận tốc, gia tốc theo thời gian. Vận tốc là độ dốc của đồ thị quãng đường; gia tốc là độ dốc của đồ thị vận tốc, tức đạo hàm của đạo hàm', E => {
  const { S, x } = E; Object.assign(S, { k: 0, t: 1, ac: 0 });
  const KS = [{ n: 'Ném thẳng đứng lên', s: t => 20 * t - 5 * t * t, v: t => 20 - 10 * t, a: t => -10, ss: 's = 20t − 5t²', vs: 'v = 20 − 10t', as: 'a = −10', T: 4, rs: [0, 22], rv: [-22, 22], ra: [-14, 14], w: 'Gia tốc không đổi −10 m/s² (trọng lực kéo xuống) dù vật đang đi lên hay rơi xuống; tại đỉnh v = 0 nhưng a vẫn khác 0.' }, { n: 'Xe tăng tốc rồi hãm', s: t => 6 * t * t - t * t * t, v: t => 12 * t - 3 * t * t, a: t => 12 - 6 * t, ss: 's = 6t² − t³', vs: 'v = 12t − 3t²', as: 'a = 12 − 6t', T: 4, rs: [0, 36], rv: [-2, 14], ra: [-14, 14], w: 'Trước t = 2 s gia tốc dương: xe tăng tốc; sau t = 2 s gia tốc âm: xe hãm lại. Tại t = 2 s vận tốc lớn nhất.' }, { n: 'Dao động điều hoà', s: t => 2 * Math.sin(t), v: t => 2 * Math.cos(t), a: t => -2 * Math.sin(t), ss: 's = 2 sin t', vs: 'v = 2 cos t', as: 'a = −2 sin t', T: 7, rs: [-2.4, 2.4], rv: [-2.4, 2.4], ra: [-2.4, 2.4], w: 'a = −s: gia tốc luôn ngược dấu với li độ, kéo vật về vị trí cân bằng.' }];
  return { tt: () => 'Biết vận tốc theo thời gian, tìm gia tốc thế nào?',
    chips: () => KS.map((o, i) => [o.n, () => { S.k = i; S.t = 1; S.ac = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Chuyển động có phương trình ${KS[S.k].ss} (t tính bằng giây, s tính bằng mét). Vận tốc là đạo hàm của quãng đường: ${KS[S.k].vs}. Gia tốc là tốc độ thay đổi của vận tốc. <b>Dự đoán: đồ thị gia tốc trông thế nào? Tại t = ${fm(S.t)} s gia tốc bằng bao nhiêu, đọc từ đồ thị vận tốc ra sao?</b>`,
    c: () => { const o = KS[S.k]; return `Gia tốc tức thời là đạo hàm của vận tốc, tức <b>đạo hàm cấp hai</b> của quãng đường: <b>a(t) = v′(t) = s″(t)</b>. Ở đây ${o.as}; tại t = ${fm(S.t)} s: a = <b>${fm(o.a(S.t), 2)} m/s²</b>, đúng bằng hệ số góc tiếp tuyến của đồ thị vận tốc tại đó. ${o.w} Tổng quát: đạo hàm cấp hai y″ = (y′)′.`; },
    btns: () => [[S.ac ? '🙈 Ẩn đồ thị gia tốc' : '📉 Vẽ đồ thị gia tốc', () => { S.ac = 1 - S.ac; }, 'pri']],
    extra: () => [E.sl('Thời điểm t', 0, KS[S.k].T, 0.1, 't', v => fm(v) + ' s')],
    top: () => { const o = KS[S.k]; return `t = ${fm(S.t)} s · s = ${fm(o.s(S.t), 2)} m · v = ${fm(o.v(S.t), 2)} m/s`; },
    draw() { const o = KS[S.k], t = S.t, ac = S.ac || S.show, X0 = 150, W = 640, ux = W / o.T, strip = (yc, r, f, col, lab, on) => { const hh = 70, uy = hh / Math.max(Math.abs(r[0]), Math.abs(r[1])), P = (a, b) => [X0 + a * ux, yc - b * uy]; sg(x, P(0, 0), P(o.T, 0), C.w, 2); sg(x, [X0, yc - hh - 8], [X0, yc + hh + 8], C.w, 2); tx(x, lab, X0 - 16, yc - 40, 24, col, 'right', 800); tx(x, '0', X0 - 12, yc, 18, C.d, 'right'); if (on) { plt(x, f, P, 0, o.T, -hh / uy, hh / uy, col, 4); dot(x, P(t, f(t)), 8, col); } else tx(x, '?', X0 + W / 2, yc - 30, 44, col, 'center', 800); return P; };
      const P1 = strip(110, o.rs, o.s, C.y, 's (m)', true), P2 = strip(290, o.rv, o.v, C.b, 'v (m/s)', true); strip(470, o.ra, o.a, C.r, 'a (m/s²)', ac); sg(x, [X0 + t * ux, 30], [X0 + t * ux, 550], 'rgba(255,255,255,.3)', 2, [5, 7]);
      for (let i = 1; i <= o.T; i++) tx(x, i + ' s', X0 + i * ux, 562, 18, C.d); const k1 = o.v(t), k2 = o.a(t), d = o.T / 9; plt(x, u => o.s(t) + k1 * (u - t), P1, Math.max(0, t - d), Math.min(o.T, t + d), -1e3, 1e3, C.g, 3); plt(x, u => o.v(t) + k2 * (u - t), P2, Math.max(0, t - d), Math.min(o.T, t + d), -1e3, 1e3, C.g, 3);
      const L = 900; tx(x, o.ss, L, 100, 30, C.y, 'left', 800); tx(x, 's = ' + fm(o.s(t), 2) + ' m', L, 140, 24, C.w, 'left'); tx(x, o.vs, L, 250, 30, C.b, 'left', 800); tx(x, 'v = ' + fm(k1, 2) + ' m/s', L, 290, 24, C.w, 'left'); tx(x, ac ? o.as : 'a = ?', L, 430, 30, C.r, 'left', 800); tx(x, ac ? 'a = ' + fm(k2, 2) + ' m/s²' : '', L, 470, 24, C.w, 'left'); },
    p: 'Nếu hàm số y = f(x) có đạo hàm y′ = f′(x) và f′ cũng có đạo hàm thì đạo hàm của f′ gọi là đạo hàm cấp hai của f, kí hiệu y″ hoặc f″(x). Ý nghĩa cơ học: với chuyển động s = s(t), vận tốc tức thời v(t) = s′(t), gia tốc tức thời a(t) = v′(t) = s″(t).',
    note: 'Lấy g = 10 m/s² cho gọn, bỏ qua sức cản không khí. Các phương trình chuyển động là giả định.',
    ans: 'Ném lên: v = 20 − 10t, a = −10 m/s². Xe: v = 12t − 3t², a = 12 − 6t; tại t = 1 s: a = 6 m/s². Dao động: a = −2 sin t.' };
});
})();
