/* Toán 11 – Hàm số lượng giác và phương trình lượng giác.
   Đối chiếu Chương trình môn Toán 2018 (Thông tư 32/2018/TT-BGDĐT), phần lớp 11. */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc, mkSim } = Lab.km, { circ, arrow, plot } = Lab.km10;
const GR11 = 'Toán 11 · ', sim = mkSim(GR11), PI = Math.PI, DG = PI / 180;
/* hàm dùng chung cho Toán 11 */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
/* n·π/d viết gọn */
const pif = (n, d = 1) => { if (!n) return '0'; const g = gcd(n, d); n /= g; d /= g; const s = n < 0 ? '−' : ''; n = Math.abs(n); return s + (n === 1 ? '' : n) + 'π' + (d === 1 ? '' : '/' + d); };
/* cung tròn theo góc toán học (ngược chiều kim đồng hồ, tính bằng radian) */
const ca = (x, o, r, a0, a1, col, lw = 4, fill) => { x.beginPath(); if (fill) x.moveTo(o[0], o[1]); x.arc(o[0], o[1], r, -a0, -a1, a1 > a0); if (fill) { x.closePath(); x.fillStyle = fill; x.fill(); } if (col) { x.strokeStyle = col; x.lineWidth = lw; x.stroke(); } };
/* hệ trục có đơn vị hai trục khác nhau; xt, yt: danh sách [giá trị, nhãn] */
const ax = (x, ox, oy, ux, uy, x0, x1, y0, y1, xt, yt, nx = 'x', ny = 'y') => { const P = (a, b) => [ox + a * ux, oy - b * uy];
  (xt || []).forEach(t => { sg(x, P(t[0], y0), P(t[0], y1), C.grid, 2); if (t[1]) tx(x, t[1], P(t[0], 0)[0], oy + 22, 20, C.d); });
  (yt || []).forEach(t => { sg(x, P(x0, t[0]), P(x1, t[0]), C.grid, 2); if (t[1]) tx(x, t[1], ox - 10, P(0, t[0])[1], 20, C.d, 'right'); });
  arrow(x, P(x0, 0), P(x1, 0), C.w, 3, 12); arrow(x, P(0, y0), P(0, y1), C.w, 3, 12); if (nx.length > 2) tx(x, nx, P(x1, 0)[0] + 16, oy + 50, 22, C.w, 'right'); else tx(x, nx, P(x1, 0)[0] + 18, oy, 26, C.w); tx(x, ny, ox, P(0, y1)[1] - 16, 26, C.w); tx(x, 'O', ox - 14, oy + 20, 20, C.w); return P; };
/* giá trị lượng giác đúng của các góc đặc biệt */
const EX = [[0, '0'], [0.5, '1/2'], [Math.SQRT1_2, '√2/2'], [Math.sqrt(3) / 2, '√3/2'], [1, '1'], [Math.sqrt(3) / 3, '√3/3'], [Math.sqrt(3), '√3']];
const exv = v => { if (!isFinite(v) || Math.abs(v) > 1e6) return 'không xác định'; const e = EX.find(t => Math.abs(Math.abs(v) - t[0]) < 1e-9); return e ? (v < -1e-9 ? '−' : '') + e[1] : fm(v, 3); };
const tick = (a, b, st, f) => { const r = []; for (let v = a; v <= b + 1e-9; v += st) r.push([v, f ? f(v) : fm(v)]); return r; };
/* vẽ đồ thị, tự ngắt nét ở chỗ hàm số không xác định hoặc nhảy bậc */
const plt = (x, f, P2, x0, x1, y0, y1, col, lw = 5, dash) => { x.save(); const a = P2(x0, y1), b = P2(x1, y0); x.beginPath(); x.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); x.clip(); if (dash) x.setLineDash(dash); x.beginPath(); let pen = false, pv = 0; const N = 700;
  for (let i = 0; i <= N; i++) { const t = x0 + (x1 - x0) * i / N, v = f(t); if (!isFinite(v)) { pen = false; continue; } if (pen && Math.abs(v - pv) > (y1 - y0) * 0.8) pen = false; const p = P2(t, Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), v))); if (pen) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); pen = true; pv = v; } x.strokeStyle = col; x.lineWidth = lw; x.lineJoin = 'round'; x.stroke(); x.restore(); };
Lab.km11 = { GR11, sim, pif, ca, ax, exv, tick, gcd, plt, PI, DG };
const L1 = 'Hàm số lượng giác và phương trình lượng giác';

/* ---------- Góc lượng giác, số đo, hệ thức Chasles ---------- */
sim('goc-luong-giac', L1, '🌀', 'Góc lượng giác', 'Tia Om quay quanh O theo chiều dương hoặc chiều âm, quay bao nhiêu vòng cũng được: số đo của góc lượng giác, đổi độ sang radian, các góc có cùng tia cuối và hệ thức Chasles', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 420, b: 50, c: 130 }); const O = [400, 310], R = 200;
  const pt = (deg, r = R) => [O[0] + r * Math.cos(deg * DG), O[1] - r * Math.sin(deg * DG)], nm = a => { let r = a % 360; if (r > 180) r -= 360; if (r <= -180) r += 360; return r; };
  const spiral = (a, col) => { x.beginPath(); const n = Math.max(8, Math.abs(a) / 3 | 0); for (let i = 0; i <= n; i++) { const t = a * i / n, r = 46 + Math.abs(t) / 360 * 22, p = pt(t, r); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } x.strokeStyle = col; x.lineWidth = 5; x.stroke(); if (a) { const r = 46 + Math.abs(a) / 360 * 22, e = pt(a, r), s = a > 0 ? 1 : -1, d = [-Math.sin(a * DG) * s, -Math.cos(a * DG) * s]; arrow(x, [e[0] - d[0] * 16, e[1] - d[1] * 16], [e[0] + d[0] * 4, e[1] + d[1] * 4], col, 5, 16); } };
  return { tt: () => S.k ? 'sđ(Oa, Ob) + sđ(Ob, Oc) so với sđ(Oa, Oc)?' : `Quay ${fm(S.a)}° thì tia Om dừng ở đâu?`,
    chips: () => ['Số đo góc lượng giác', 'Hệ thức Chasles'].map((n, i) => [n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => S.k ? `Ba tia Oa, Ob, Oc chung gốc O. Góc lượng giác (Oa, Ob) có số đo ${fm(S.b)}°, góc (Ob, Oc) có số đo ${fm(S.c - S.b)}°. <b>Dự đoán: số đo góc (Oa, Oc) tính thế nào? Nếu Oc nằm “trước” Ob (quay ngược lại) thì còn đúng không?</b>` : `Tia Om xuất phát từ tia Oa và quay quanh O. Quy ước: ngược chiều kim đồng hồ là <b>chiều dương</b>. <b>Dự đoán: quay ${fm(S.a)}° thì tia Om trùng với tia cuối của góc nào trong khoảng (−180°; 180°]? ${fm(S.a)}° bằng bao nhiêu radian?</b>`,
    c: () => S.k ? `<b>Hệ thức Chasles:</b> với ba tia Oa, Ob, Oc bất kì: sđ(Oa, Ob) + sđ(Ob, Oc) = sđ(Oa, Oc) + k360° (k ∈ ℤ). Ở đây ${fm(S.b)}° + (${fm(S.c - S.b)}°) = <b>${fm(S.c)}°</b>. Hệ thức đúng cả khi góc âm, nhờ quy ước chiều quay: đi từ Oa đến Ob rồi từ Ob đến Oc cũng là đi từ Oa đến Oc.` : `Tia Om dừng ở cùng vị trí với góc <b>${fm(nm(S.a))}°</b>, vì ${fm(S.a)}° = ${fm(nm(S.a))}° + (${fm((S.a - nm(S.a)) / 360)}) · 360°. Các góc lượng giác có cùng tia đầu, tia cuối hơn kém nhau một bội của 360°: sđ(Oa, Om) = α + k360° = α + k2π. Đổi đơn vị: 180° = π rad nên ${fm(S.a)}° = <b>${pif(S.a, 180)}</b> rad ≈ ${fm(S.a * DG, 2)} rad. Khác góc hình học, góc lượng giác có thể âm và lớn tuỳ ý.`,
    btns: () => S.k ? [] : [['＋ Quay thêm một vòng', () => { S.a = Math.min(720, S.a + 360); }, 'pri'], ['− Quay ngược một vòng', () => { S.a = Math.max(-720, S.a - 360); }, 'pri']],
    extra: () => S.k ? [E.sl('Góc (Oa, Ob)', -180, 180, 10, 'b', v => fm(v) + '°'), E.sl('Tia Oc ở vị trí', -180, 180, 10, 'c', v => fm(v) + '°')] : [E.sl('Tia Om quay', -720, 720, 15, 'a', v => fm(v) + '°')],
    top: () => S.k ? `(Oa, Ob) = ${fm(S.b)}° · (Ob, Oc) = ${fm(S.c - S.b)}°` : `Quay ${fm(S.a)}° · ${fm(Math.abs(S.a) / 360, 2)} vòng theo chiều ${S.a < 0 ? 'âm' : 'dương'}`,
    draw() { circ(x, O, R, C.d, 3); sg(x, [O[0] - R - 30, O[1]], [O[0] + R + 30, O[1]], C.grid, 2); sg(x, [O[0], O[1] - R - 30], [O[0], O[1] + R + 30], C.grid, 2); const L = 880;
      sg(x, O, pt(0, R + 40), C.w, 5); tx(x, 'a', pt(0, R + 60)[0], O[1], 28, C.w, 'center', 800);
      if (S.k) { sg(x, O, pt(S.b, R + 40), C.y, 5); tx(x, 'b', ...pt(S.b, R + 62), 28, C.y, 'center', 800); sg(x, O, pt(S.c, R + 40), C.g, 5); tx(x, 'c', ...pt(S.c, R + 62), 28, C.g, 'center', 800);
        ca(x, O, 70, 0, S.b * DG, C.y, 6); ca(x, O, 100, S.b * DG, S.c * DG, C.b, 6); ca(x, O, 140, 0, S.c * DG, C.g, 6);
        tx(x, 'sđ(Oa, Ob) = ' + fm(S.b) + '°', L, 150, 30, C.y, 'left', 700); tx(x, 'sđ(Ob, Oc) = ' + fm(S.c - S.b) + '°', L, 200, 30, C.b, 'left', 700); tx(x, 'sđ(Oa, Oc) =', L, 280, 30, C.g, 'left', 700); tx(x, S.show ? fm(S.c) + '°' : '?', L, 340, 52, C.g, 'left', 800);
      } else { sg(x, O, pt(S.a, R + 40), C.y, 6); tx(x, 'm', ...pt(S.a, R + 62), 28, C.y, 'center', 800); spiral(S.a, C.y); dot(x, pt(S.a), 10, C.y);
        if (S.show) ca(x, O, R - 30, 0, nm(S.a) * DG, C.g, 5);
        tx(x, 'Số đo: ' + fm(S.a) + '°', L, 140, 38, C.y, 'left', 800); tx(x, 'Số vòng: ' + fm(Math.abs(S.a) / 360, 2), L, 200, 28, C.w, 'left'); tx(x, 'Cùng tia cuối với góc:', L, 280, 28, C.w, 'left'); tx(x, S.show ? fm(nm(S.a)) + '°' : '?', L, 335, 48, C.g, 'left', 800);
        tx(x, 'Đổi ra radian:', L, 420, 28, C.w, 'left'); tx(x, S.show ? pif(S.a, 180) + ' rad' : '?', L, 475, 48, C.b, 'left', 800); }
      dot(x, O, 8, C.w); tx(x, 'O', O[0] - 22, O[1] + 24, 24, C.w); },
    p: 'Cho hai tia Oa, Ob. Khi tia Om quay quanh O theo một chiều nhất định từ Oa đến Ob, ta nói nó quét một góc lượng giác tia đầu Oa, tia cuối Ob, kí hiệu (Oa, Ob). Chiều dương là chiều ngược chiều kim đồng hồ. Số đo: sđ(Oa, Ob) = α + k2π (k ∈ ℤ). Đổi đơn vị: 180° = π rad. Hệ thức Chasles: sđ(Oa, Ob) + sđ(Ob, Oc) = sđ(Oa, Oc) + k2π.',
    ans: '420° = 60° + 360°: cùng tia cuối với góc 60°; 420° = 7π/3 rad. −270° cùng tia cuối với 90°. Chasles: 50° + 80° = 130°.' };
});

/* ---------- Đường tròn lượng giác, giá trị lượng giác, góc liên quan đặc biệt ---------- */
sim('duong-tron-luong-giac', L1, '🎯', 'Đường tròn lượng giác', 'Điểm M trên đường tròn lượng giác biểu diễn góc α: hoành độ là cos α, tung độ là sin α, trục tang và trục côtang. So sánh với góc đối, góc bù, góc phụ, góc hơn kém π', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 30 }); const O = [360, 310], R = 190, SP = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
  const RL = [{ n: 'Một góc α' }, { n: 'Góc đối: −α', f: a => -a, s: '−α', r: ['−sin α', 'cos α', '−tan α'], d: 'đối xứng với M qua trục Ox' }, { n: 'Góc bù: π − α', f: a => 180 - a, s: 'π − α', r: ['sin α', '−cos α', '−tan α'], d: 'đối xứng với M qua trục Oy' }, { n: 'Góc phụ: π/2 − α', f: a => 90 - a, s: 'π/2 − α', r: ['cos α', 'sin α', 'cot α'], d: 'đối xứng với M qua đường phân giác y = x' }, { n: 'Hơn kém π: α + π', f: a => a + 180, s: 'α + π', r: ['−sin α', '−cos α', 'tan α'], d: 'đối xứng với M qua gốc O' }];
  const pt = (deg, r = R) => [O[0] + r * Math.cos(deg * DG), O[1] - r * Math.sin(deg * DG)], tn = a => Math.abs(Math.cos(a * DG)) < 1e-9 ? NaN : Math.tan(a * DG), ct = a => Math.abs(Math.sin(a * DG)) < 1e-9 ? NaN : 1 / Math.tan(a * DG);
  return { tt: () => S.k ? `Giá trị lượng giác của ${RL[S.k].s} so với của α?` : `sin, cos, tan, cot của góc ${fm(S.a)}° nằm ở đâu trên hình?`,
    chips: () => RL.map((o, i) => [o.n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => S.k ? `Điểm M biểu diễn góc α = ${fm(S.a)}°, điểm M′ biểu diễn góc ${RL[S.k].s}. <b>Dự đoán: M′ nằm ở đâu so với M? Từ đó sin, cos, tan của ${RL[S.k].s} bằng gì theo sin α, cos α, tan α?</b>` : `Đường tròn lượng giác: tâm O, bán kính 1, điểm gốc A(1; 0). Điểm M trên đường tròn sao cho sđ(OA, OM) = α. <b>Dự đoán: đoạn nào trên hình có độ dài đại số bằng sin α, cos α? Với α = ${fm(S.a)}° thì sin α, cos α mang dấu gì?</b>`,
    c: () => { const a = S.a, o = RL[S.k]; return S.k ? `M′ ${o.d}. Vì thế: <b>sin(${o.s}) = ${o.r[0]}</b>, <b>cos(${o.s}) = ${o.r[1]}</b>, <b>tan(${o.s}) = ${o.r[2]}</b>. Với α = ${fm(a)}°: sin(${o.s}) = ${exv(Math.sin(o.f(a) * DG))}, cos(${o.s}) = ${exv(Math.cos(o.f(a) * DG))}. Cách nhớ: “cos đối, sin bù, phụ chéo, hơn kém π tan”.` : `M(x; y) thì <b>cos α = x</b> (hoành độ), <b>sin α = y</b> (tung độ); tan α = sin α / cos α đọc trên trục tang (tiếp tuyến tại A), cot α đọc trên trục côtang (tiếp tuyến tại B). Với α = ${fm(a)}°: sin α = ${exv(Math.sin(a * DG))}, cos α = ${exv(Math.cos(a * DG))}, tan α = ${exv(tn(a))}, cot α = ${exv(ct(a))}. Tam giác vuông OHM có cạnh huyền 1 nên <b>sin²α + cos²α = 1</b>; −1 ≤ sin α, cos α ≤ 1; dấu phụ thuộc góc phần tư chứa M.`; },
    btns: () => [['🎯 Góc đặc biệt kế tiếp', () => { const a = ((S.a % 360) + 360) % 360; S.a = SP.find(v => v > a + 1e-9) ?? 0; }, 'pri']],
    extra: () => [E.sl('Góc α', 0, 360, 5, 'a', v => fm(v) + '°')],
    top: () => `α = ${fm(S.a)}° = ${pif(S.a, 180)} rad` + (S.k ? ` · ${RL[S.k].s} = ${fm(RL[S.k].f(S.a))}°` : ''),
    draw() { const a = S.a, M = pt(a), s = Math.sin(a * DG), c = Math.cos(a * DG), t = tn(a), k = ct(a), L = 900;
      sg(x, [O[0] - R - 60, O[1]], [O[0] + R + 60, O[1]], C.w, 3); sg(x, [O[0], O[1] - R - 60], [O[0], O[1] + R + 60], C.w, 3); circ(x, O, R, C.d, 4); tx(x, 'A', O[0] + R + 16, O[1] + 22, 24, C.w); tx(x, 'B', O[0] - 18, O[1] - R - 16, 24, C.w); tx(x, 'x', O[0] + R + 70, O[1], 24, C.w); tx(x, 'y', O[0], O[1] - R - 70, 24, C.w);
      if (!S.k) { sg(x, [O[0] + R, O[1] - 250], [O[0] + R, O[1] + 250], C.p, 2, [8, 8]); sg(x, [O[0] - 260, O[1] - R], [O[0] + 330, O[1] - R], C.o, 2, [8, 8]); tx(x, 'trục tang', O[0] + R + 54, O[1] + 240, 20, C.p); tx(x, 'trục côtang', O[0] - 200, O[1] - R - 16, 20, C.o);
        if (isFinite(t) && Math.abs(t) < 1.3) { const T = [O[0] + R, O[1] - t * R]; sg(x, O, T, C.d, 2, [6, 6]); sg(x, [O[0] + R, O[1]], T, C.p, 7); dot(x, T, 7, C.p); }
        if (isFinite(k) && Math.abs(k) < 1.7) { const K = [O[0] + k * R, O[1] - R]; sg(x, O, K, C.d, 2, [6, 6]); sg(x, [O[0], O[1] - R], K, C.o, 7); dot(x, K, 7, C.o); } }
      ca(x, O, 44, 0, a * DG, C.y, 4); sg(x, M, [M[0], O[1]], C.d, 2, [6, 6]); sg(x, M, [O[0], M[1]], C.d, 2, [6, 6]); sg(x, O, [M[0], O[1]], C.b, 8); sg(x, O, [O[0], M[1]], C.r, 8); sg(x, O, M, C.y, 5); dot(x, M, 10, C.y); tx(x, 'M', ...pt(a, R + 26), 26, C.y, 'center', 800);
      if (S.k) { const b = RL[S.k].f(a), N = pt(b); sg(x, O, N, C.g, 5); dot(x, N, 10, C.g); tx(x, 'M′', ...pt(b, R + 28), 26, C.g, 'center', 800); if (S.show) { sg(x, M, N, C.g, 2, [8, 8]); if (S.k === 3) sg(x, pt(45, -R - 40), pt(45, R + 40), C.d, 2, [4, 8]); } }
      const row = (n, v, y, col) => { tx(x, n, L, y, 28, col, 'left', 700); tx(x, v, L + 180, y, 28, C.w, 'left', 800); };
      if (S.k) { const b = RL[S.k].f(a), o = RL[S.k], q = (v, r) => S.show ? exv(v) + '  = ' + r : '?'; row('sin α', exv(s), 110, C.r); row('cos α', exv(c), 152, C.b); row('tan α', exv(t), 194, C.p);
        tx(x, 'Góc ' + o.s + ':', L, 270, 28, C.g, 'left', 800); row('sin', q(Math.sin(b * DG), o.r[0]), 320, C.g); row('cos', q(Math.cos(b * DG), o.r[1]), 362, C.g); row('tan', q(tn(b), o.r[2]), 404, C.g);
      } else { row('sin α', exv(s), 120, C.r); row('cos α', exv(c), 170, C.b); row('tan α', exv(t), 220, C.p); row('cot α', exv(k), 270, C.o); tx(x, 'sin²α + cos²α =', L, 360, 28, C.w, 'left'); tx(x, S.show ? fm(s * s, 3) + ' + ' + fm(c * c, 3) + ' = 1' : '?', L, 410, 34, C.g, 'left', 800); } },
    p: 'Trên đường tròn lượng giác, điểm M(x; y) biểu diễn góc α thì cos α = x, sin α = y, tan α = sin α / cos α (cos α ≠ 0), cot α = cos α / sin α (sin α ≠ 0). Hệ thức cơ bản: sin²α + cos²α = 1; 1 + tan²α = 1/cos²α; 1 + cot²α = 1/sin²α; tan α · cot α = 1. Góc đối: cos(−α) = cos α; góc bù: sin(π − α) = sin α; góc phụ: sin(π/2 − α) = cos α; hơn kém π: tan(α + π) = tan α.',
    ans: 'α = 30°: sin = 1/2, cos = √3/2, tan = √3/3, cot = √3. Góc bù 150°: sin = 1/2, cos = −√3/2. Góc phụ 60°: sin = √3/2, cos = 1/2. Góc 210°: sin = −1/2, cos = −√3/2, tan = √3/3.' };
});

/* ---------- Công thức cộng, công thức nhân đôi ---------- */
sim('cong-thuc-cong-luong-giac', L1, '➕', 'Công thức cộng', 'Vì sao sin(a + b) không bằng sin a + sin b? Dựng góc a rồi dựng tiếp góc b lên trên: chiều cao và độ xa của điểm cuối tách thành từng mảnh, đọc ra công thức cộng và công thức nhân đôi', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 30, b: 25, sp: 0 }); const O = [150, 500], U = 470, P2 = (u, v) => [O[0] + u * U, O[1] - v * U];
  const NM = ['sin(a + b)', 'cos(a + b)', 'Nhân đôi: b = a'];
  return { tt: () => S.k === 2 ? 'sin 2a có bằng 2 sin a không?' : `${NM[S.k]} có bằng ${S.k ? 'cos a + cos b' : 'sin a + sin b'} không?`,
    chips: () => NM.map((n, i) => [n, () => { S.k = i; S.sp = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => { const b = S.k === 2 ? S.a : S.b; return `OQ = 1 tạo với Ox góc a + b = ${fm(S.a + b)}°. Tam giác OPQ vuông tại P, góc POQ = b nên OP = cos b, PQ = sin b; OP tạo với Ox góc a. <b>Dự đoán: ${S.k === 1 ? 'hoành độ' : 'tung độ'} của Q, tức ${S.k === 1 ? 'cos' : 'sin'}(a + b), có bằng ${S.k === 1 ? 'cos a + cos b' : S.k ? '2 sin a' : 'sin a + sin b'} không? Nó gồm những mảnh nào?</b>`; },
    c: () => { const a = S.a * DG, b = (S.k === 2 ? S.a : S.b) * DG, f = v => fm(v, 3); return S.k === 1 ? `Hoành độ của Q = hoành độ của P <b>trừ</b> phần lùi lại theo PQ: <b>cos(a + b) = cos a cos b − sin a sin b</b> = ${f(Math.cos(a) * Math.cos(b))} − ${f(Math.sin(a) * Math.sin(b))} = ${f(Math.cos(a + b))}. Còn cos a + cos b = ${f(Math.cos(a) + Math.cos(b))}: sai. Đổi b thành −b: cos(a − b) = cos a cos b + sin a sin b.` : `Tung độ của Q = tung độ của P <b>cộng</b> phần nâng lên theo PQ: <b>sin(a + b) = sin a cos b + cos a sin b</b> = ${f(Math.sin(a) * Math.cos(b))} + ${f(Math.cos(a) * Math.sin(b))} = ${f(Math.sin(a + b))}. Còn ${S.k ? '2 sin a = ' + f(2 * Math.sin(a)) : 'sin a + sin b = ' + f(Math.sin(a) + Math.sin(b))}: sai.` + (S.k ? ' Cho b = a được <b>công thức nhân đôi</b>: sin 2a = 2 sin a cos a; cos 2a = cos²a − sin²a = 2cos²a − 1 = 1 − 2sin²a.' : ' Đổi b thành −b: sin(a − b) = sin a cos b − cos a sin b.'); },
    btns: () => [[S.sp ? '↩ Gộp lại' : '✂️ Tách thành từng mảnh', () => { S.sp = 1 - S.sp; }, 'pri']],
    extra: () => S.k === 2 ? [E.sl('Góc a', 10, 40, 1, 'a', v => fm(v) + '°')] : [E.sl('Góc a', 10, 40, 1, 'a', v => fm(v) + '°'), E.sl('Góc b', 10, 40, 1, 'b', v => fm(v) + '°')],
    top: () => { const b = S.k === 2 ? S.a : S.b; return `a = ${fm(S.a)}°, b = ${fm(b)}° · a + b = ${fm(S.a + b)}°`; },
    draw() { const a = S.a * DG, b = (S.k === 2 ? S.a : S.b) * DG, sp = S.sp || S.show, cb = Math.cos(b), sb = Math.sin(b), P = [cb * Math.cos(a), cb * Math.sin(a)], Q = [Math.cos(a + b), Math.sin(a + b)], o = P2(0, 0), p = P2(...P), q = P2(...Q), L = 900, f = v => fm(v, 3);
      sg(x, o, P2(1.12, 0), C.w, 3); sg(x, o, P2(0, 1.04), C.w, 3); ca(x, o, U, 0, PI / 2, C.grid, 2); pg(x, [o, p, q], 'rgba(255,216,74,.10)', null);
      ca(x, o, 70, 0, a, C.b, 4); ca(x, o, 96, a, a + b, C.g, 4); tx(x, 'a', o[0] + 88 * Math.cos(a / 2), o[1] - 88 * Math.sin(a / 2) + 2, 24, C.b, 'center', 800); tx(x, 'b', o[0] + 118 * Math.cos(a + b / 2), o[1] - 118 * Math.sin(a + b / 2), 24, C.g, 'center', 800);
      sg(x, o, p, C.b, 5); sg(x, p, q, C.g, 5); sg(x, o, q, C.y, 6); tx(x, 'cos b', (o[0] + p[0]) / 2 + 26, (o[1] + p[1]) / 2 + 26, 24, C.b, 'center', 700); tx(x, 'sin b', (p[0] + q[0]) / 2 + 44, (p[1] + q[1]) / 2, 24, C.g, 'center', 700); tx(x, '1', (o[0] + q[0]) / 2 - 22, (o[1] + q[1]) / 2 - 14, 26, C.y, 'center', 800);
      if (S.k === 1) { sg(x, q, [q[0], o[1]], C.d, 2, [6, 6]); if (sp) { sg(x, p, [p[0], o[1]], C.d, 2, [6, 6]); sg(x, [o[0], o[1] + 14], [p[0], o[1] + 14], C.b, 8); sg(x, [p[0], o[1] + 34], [q[0], o[1] + 34], C.r, 8); tx(x, 'cos a cos b', (o[0] + p[0]) / 2, o[1] + 56, 22, C.b); tx(x, '− sin a sin b', (p[0] + q[0]) / 2 + 30, o[1] + 60, 22, C.r, 'left'); } else sg(x, [o[0], o[1] + 14], [q[0], o[1] + 14], C.y, 8); }
      else { sg(x, q, [o[0], q[1]], C.d, 2, [6, 6]); if (sp) { sg(x, p, [o[0], p[1]], C.d, 2, [6, 6]); sg(x, p, [q[0], p[1]], C.d, 2, [6, 6]); sg(x, [o[0] - 14, o[1]], [o[0] - 14, p[1]], C.b, 8); sg(x, [o[0] - 14, p[1]], [o[0] - 14, q[1]], C.r, 8); tx(x, 'sin a cos b', o[0] - 28, (o[1] + p[1]) / 2, 20, C.b, 'right'); tx(x, 'cos a sin b', o[0] - 28, (p[1] + q[1]) / 2, 20, C.r, 'right'); } else sg(x, [o[0] - 14, o[1]], [o[0] - 14, q[1]], C.y, 8); }
      dot(x, o, 7, C.w); dot(x, p, 8, C.b); dot(x, q, 9, C.y); tx(x, 'O', o[0] - 18, o[1] + 22, 24, C.w); tx(x, 'P', p[0] + 22, p[1] + 14, 24, C.b, 'center', 800); tx(x, 'Q', q[0] + 6, q[1] - 24, 26, C.y, 'center', 800);
      const sn = S.k !== 1, m1 = sn ? Math.sin(a) * cb : Math.cos(a) * cb, m2 = sn ? Math.cos(a) * sb : Math.sin(a) * sb, tot = sn ? Q[1] : Q[0];
      tx(x, (sn ? 'sin' : 'cos') + '(a + b) = ' + f(tot), L, 120, 34, C.y, 'left', 800); tx(x, sn ? 'sin a cos b' : 'cos a cos b', L, 210, 26, C.b, 'left', 700); tx(x, sp ? '= ' + f(m1) : '= ?', L + 230, 210, 28, C.w, 'left', 800); tx(x, sn ? 'cos a sin b' : 'sin a sin b', L, 260, 26, C.r, 'left', 700); tx(x, sp ? '= ' + f(m2) : '= ?', L + 230, 260, 28, C.w, 'left', 800);
      tx(x, sn ? 'Tổng hai mảnh:' : 'Hiệu hai mảnh:', L, 340, 26, C.w, 'left'); tx(x, sp ? f(sn ? m1 + m2 : m1 - m2) : '?', L, 390, 44, C.g, 'left', 800); },
    p: 'Công thức cộng: sin(a ± b) = sin a cos b ± cos a sin b; cos(a ± b) = cos a cos b ∓ sin a sin b; tan(a ± b) = (tan a ± tan b)/(1 ∓ tan a tan b). Công thức nhân đôi: sin 2a = 2 sin a cos a; cos 2a = cos²a − sin²a = 2cos²a − 1 = 1 − 2sin²a; tan 2a = 2 tan a/(1 − tan²a).',
    ans: 'a = 30°, b = 25°: sin 55° = 0,5 · 0,906 + 0,866 · 0,423 ≈ 0,819 (còn sin 30° + sin 25° ≈ 0,923). Nhân đôi a = 30°: sin 60° = 2 · 0,5 · 0,866 ≈ 0,866, không phải 2 sin 30° = 1.' };
});

/* ---------- Biến đổi tổng thành tích: hiện tượng phách của hai âm ---------- */
sim('tong-thanh-tich-phach', L1, '🎵', 'Tổng thành tích: hiện tượng phách', 'Cộng hai dao động hình sin có tần số gần nhau: tổng lúc to lúc nhỏ theo nhịp. Công thức biến đổi tổng thành tích cho biết nhịp ấy bằng hiệu hai tần số', E => {
  const { S, x } = E; Object.assign(S, { f1: 10, f2: 12, env: 0 });
  return { tt: 'Cộng hai dao động gần tần số: tổng trông thế nào?',
    q: () => `Hai âm thoa phát ra hai dao động y₁ = sin(2π · ${fm(S.f1)}t) và y₂ = sin(2π · ${fm(S.f2)}t) (t tính bằng giây). Tai ta nghe tổng y₁ + y₂. <b>Dự đoán: tổng có biên độ không đổi không? Nếu lúc to lúc nhỏ thì mỗi giây to lên mấy lần?</b>`,
    c: () => { const d = Math.abs(S.f1 - S.f2), m = (S.f1 + S.f2) / 2; return `<b>Tổng thành tích:</b> sin a + sin b = 2 sin((a + b)/2) cos((a − b)/2). Áp dụng: y₁ + y₂ = <b>2 cos(2π · ${fm(d / 2)}t) · sin(2π · ${fm(m)}t)</b>. Thừa số sin dao động nhanh với tần số trung bình ${fm(m)} Hz; thừa số 2cos(…) thay đổi chậm, đóng vai trò biên độ (đường bao). ${d ? `Âm to lên <b>${fm(d)} lần mỗi giây</b>, đúng bằng hiệu hai tần số: đó là hiện tượng <b>phách</b>, thợ lên dây đàn nghe phách để chỉnh hai dây cho trùng tần số.` : 'Hai tần số bằng nhau thì không còn phách: biên độ tổng luôn bằng 2.'} Đọc ngược lại là công thức <b>tích thành tổng</b>: sin u cos v = ½[sin(u + v) + sin(u − v)].`; },
    btns: () => [[S.env ? '🙈 Ẩn đường bao' : '〰️ Vẽ đường bao ±2cos', () => { S.env = 1 - S.env; }, 'pri']],
    extra: () => [E.sl('Tần số âm 1', 6, 14, 1, 'f1', v => fm(v) + ' Hz'), E.sl('Tần số âm 2', 6, 14, 1, 'f2', v => fm(v) + ' Hz')],
    top: () => `${fm(S.f1)} Hz và ${fm(S.f2)} Hz` + (S.env || S.show ? ` · ${fm(Math.abs(S.f1 - S.f2))} phách mỗi giây` : ''),
    draw() { const X0 = 110, W = 720, env = S.env || S.show, f1 = S.f1, f2 = S.f2, row = (oy, uy, f, col, lab) => { const P = (t, v) => [X0 + t * W, oy - v * uy]; sg(x, [X0, oy], [X0 + W + 20, oy], C.grid, 2); plt(x, f, P, 0, 1, -2.2, 2.2, col, 4); tx(x, lab, X0 - 14, oy, 24, col, 'right', 800); return P; };
      row(110, 40, t => Math.sin(2 * PI * f1 * t), C.b, 'y₁'); row(220, 40, t => Math.sin(2 * PI * f2 * t), C.r, 'y₂'); const P = row(400, 62, t => Math.sin(2 * PI * f1 * t) + Math.sin(2 * PI * f2 * t), C.y, 'y₁+y₂');
      if (env) { const g = t => 2 * Math.cos(PI * (f1 - f2) * t); plt(x, g, P, 0, 1, -2.2, 2.2, C.g, 3, [10, 8]); plt(x, t => -g(t), P, 0, 1, -2.2, 2.2, C.g, 3, [10, 8]); }
      for (let i = 0; i <= 4; i++) { const px = X0 + i * W / 4; sg(x, [px, 540], [px, 552], C.d, 2); tx(x, fm(i / 4, 2) + ' s', px, 566, 20, C.d); }
      const L = 900; tx(x, 'y₁: ' + fm(f1) + ' Hz', L, 110, 28, C.b, 'left', 700); tx(x, 'y₂: ' + fm(f2) + ' Hz', L, 220, 28, C.r, 'left', 700); tx(x, 'Tổng y₁ + y₂', L, 330, 28, C.y, 'left', 700); tx(x, 'Số lần to lên mỗi giây:', L, 400, 26, C.w, 'left'); tx(x, env ? fm(Math.abs(f1 - f2)) : '?', L, 450, 48, C.g, 'left', 800); },
    p: 'Biến đổi tổng thành tích: sin a + sin b = 2 sin((a + b)/2) cos((a − b)/2); sin a − sin b = 2 cos((a + b)/2) sin((a − b)/2); cos a + cos b = 2 cos((a + b)/2) cos((a − b)/2); cos a − cos b = −2 sin((a + b)/2) sin((a − b)/2). Biến đổi tích thành tổng: cos a cos b = ½[cos(a − b) + cos(a + b)]; sin a sin b = ½[cos(a − b) − cos(a + b)]; sin a cos b = ½[sin(a − b) + sin(a + b)].',
    note: 'Tần số được chọn nhỏ (6–14 Hz) để nhìn rõ từng dao động; âm thoa thật dao động hàng trăm lần mỗi giây nhưng hiện tượng phách giống hệt.',
    ans: '10 Hz và 12 Hz: y₁ + y₂ = 2cos(2πt) · sin(22πt), 2 phách mỗi giây. 10 Hz và 13 Hz: 3 phách mỗi giây.' };
});

/* ---------- Bốn hàm số lượng giác: từ đường tròn ra đồ thị ---------- */
sim('do-thi-ham-luong-giac', L1, '〰️', 'Đồ thị hàm số lượng giác', 'Trải đường tròn lượng giác ra thành đồ thị: khi điểm M chạy trên đường tròn, tung độ, hoành độ của M vẽ nên đồ thị y = sin x, y = cos x; trục tang, trục côtang vẽ nên y = tan x, y = cot x', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 60, full: 0, tb: 0 }); const O = [140, 300], R = 100, ox = 450, ux = 60, oy = 300, B = 2.2;
  const FS = [{ n: 'y = sin x', f: Math.sin, col: C.r, D: 'ℝ', V: '[−1; 1]', pa: 'lẻ (đồ thị đối xứng qua gốc O)', T: '2π', mo: 'đồng biến trên (−π/2; π/2), nghịch biến trên (π/2; 3π/2)' }, { n: 'y = cos x', f: Math.cos, col: C.b, D: 'ℝ', V: '[−1; 1]', pa: 'chẵn (đồ thị đối xứng qua trục Oy)', T: '2π', mo: 'đồng biến trên (−π; 0), nghịch biến trên (0; π)' },
    { n: 'y = tan x', f: t => Math.abs(Math.cos(t)) < 0.02 ? NaN : Math.tan(t), col: C.p, D: 'ℝ \\ {π/2 + kπ}', V: 'ℝ', pa: 'lẻ', T: 'π', mo: 'đồng biến trên mỗi khoảng (−π/2 + kπ; π/2 + kπ)' }, { n: 'y = cot x', f: t => Math.abs(Math.sin(t)) < 0.02 ? NaN : 1 / Math.tan(t), col: C.o, D: 'ℝ \\ {kπ}', V: 'ℝ', pa: 'lẻ', T: 'π', mo: 'nghịch biến trên mỗi khoảng (kπ; π + kπ)' }];
  const TB = [0, 30, 45, 60, 90, 120, 135, 150, 180];
  return { tt: () => `Đồ thị ${FS[S.k].n} có hình dạng gì?`,
    chips: () => FS.map((o, i) => [o.n, () => { S.k = i; S.full = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Điểm M trên đường tròn lượng giác ứng với góc x (rad). Với mỗi x, lấy ${['tung độ của M', 'hoành độ của M', 'giá trị trên trục tang', 'giá trị trên trục côtang'][S.k]} làm y rồi chấm điểm (x; y). <b>Dự đoán: kéo x từ −π đến 2π thì đồ thị ${FS[S.k].n} trông thế nào? Sau bao lâu thì lặp lại? Có đoạn nào bị đứt không?</b>`,
    c: () => { const o = FS[S.k]; return `<b>${o.n}</b>: tập xác định ${o.D}; tập giá trị ${o.V}; là hàm số <b>${o.pa}</b>; <b>tuần hoàn chu kì ${o.T}</b> (M quay hết ${S.k < 2 ? 'một vòng' : 'nửa vòng'} thì giá trị lặp lại); ${o.mo}.${S.k > 1 ? ' Đồ thị đứt tại các điểm hàm số không xác định, ở đó có các đường tiệm cận đứng.' : ' Đồ thị là đường hình sin, liền nét, dao động giữa −1 và 1.'}`; },
    btns: () => [[S.full ? '✏️ Chỉ vẽ đến x' : '✏️ Vẽ cả đồ thị', () => { S.full = 1 - S.full; }, 'pri'], [S.tb ? '🙈 Ẩn bảng giá trị' : '📋 Bảng giá trị', () => { S.tb = 1 - S.tb; }, 'pri']],
    extra: () => [E.sl('Góc x', -180, 360, 5, 'a', v => pif(v, 180) + ' = ' + fm(v) + '°')],
    top: () => { const v = FS[S.k].f(S.a * DG); return `x = ${pif(S.a, 180)} · ${FS[S.k].n.slice(4)} = ${isFinite(v) ? exv(v) : 'không xác định'}`; },
    draw() { const o = FS[S.k], a = S.a * DG, v = o.f(a), M = [O[0] + R * Math.cos(a), O[1] - R * Math.sin(a)], full = S.full || S.show;
      const P = Lab.km11.ax(x, ox, oy, ux, R, -PI - 0.15, 2 * PI + 0.3, -B, B, [-2, -1, 1, 2, 3, 4].map(i => [i * PI / 2, pif(i, 2)]), [[-2, '−2'], [-1, '−1'], [1, '1'], [2, '2']]);
      circ(x, O, R, C.d, 3); sg(x, [O[0] - R - 20, O[1]], [O[0] + R + 20, O[1]], C.grid, 2); sg(x, [O[0], O[1] - R - 20], [O[0], O[1] + R + 20], C.grid, 2); ca(x, O, 30, 0, a, C.y, 3); sg(x, O, M, C.y, 4);
      if (S.k === 0) { sg(x, [M[0], O[1]], M, o.col, 7); if (isFinite(v)) sg(x, M, P(a, v), C.d, 2, [6, 6]); } else if (S.k === 1) sg(x, [O[0], M[1]], M, o.col, 7);
      else if (isFinite(v) && Math.abs(v) < B) { if (S.k === 2) { const T = [O[0] + R, O[1] - v * R]; sg(x, [O[0] + R, O[1] - B * R], [O[0] + R, O[1] + B * R], C.d, 2, [6, 6]); sg(x, O, T, C.d, 2, [4, 6]); sg(x, [O[0] + R, O[1]], T, o.col, 7); sg(x, T, P(a, v), C.d, 2, [6, 6]); } else { const K = [O[0] + v * R, O[1] - R]; sg(x, O, K, C.d, 2, [4, 6]); sg(x, [O[0], O[1] - R], K, o.col, 7); } }
      dot(x, M, 9, C.y); tx(x, 'M', M[0] + 16 * Math.cos(a), M[1] - 18 * Math.sin(a) - 4, 22, C.y, 'center', 800);
      if (S.k > 1) for (let i = -2; i <= 4; i++) { const t = S.k === 2 ? PI / 2 + i * PI : i * PI; if (t > -PI - 0.2 && t < 2 * PI + 0.3) sg(x, P(t, -B), P(t, B), 'rgba(255,122,106,.5)', 2, [8, 8]); }
      if (full) plt(x, o.f, P, -PI, 2 * PI, -B, B, o.col, 5); else plt(x, o.f, P, Math.min(0, a), Math.max(0, a), -B, B, o.col, 5);
      if (S.tb) TB.forEach(d => { const w = o.f(d * DG); if (isFinite(w) && Math.abs(w) <= B) dot(x, P(d * DG, w), 6, C.w); });
      if (isFinite(v) && Math.abs(v) <= B) { sg(x, P(a, 0), P(a, v), o.col, 7); dot(x, P(a, v), 9, o.col); }
      const L = 880; tx(x, o.n, L, 100, 40, o.col, 'left', 800); if (S.tb) TB.forEach((d, i) => { const yy = 160 + i * 36; tx(x, pif(d, 180), L, yy, 24, C.d, 'left'); tx(x, exv(o.f(d * DG)), L + 130, yy, 24, C.w, 'left', 700); }); else { tx(x, 'Chu kì:', L, 200, 28, C.w, 'left'); tx(x, S.show ? o.T : '?', L + 190, 200, 36, C.g, 'left', 800); tx(x, 'Tập giá trị:', L, 270, 28, C.w, 'left'); tx(x, S.show ? o.V : '?', L + 190, 270, 36, C.g, 'left', 800); tx(x, 'Chẵn hay lẻ:', L, 340, 28, C.w, 'left'); tx(x, S.show ? o.pa.split(' ')[0] : '?', L + 190, 340, 36, C.g, 'left', 800); } },
    p: 'Hàm số sin: quy tắc đặt tương ứng mỗi số thực x với số thực sin x. Tương tự với cos, tan (x ≠ π/2 + kπ), cot (x ≠ kπ). y = sin x và y = cos x có tập xác định ℝ, tập giá trị [−1; 1], tuần hoàn chu kì 2π; sin là hàm lẻ, cos là hàm chẵn. y = tan x và y = cot x có tập giá trị ℝ, là hàm lẻ, tuần hoàn chu kì π.',
    ans: 'sin: chu kì 2π, lẻ, đồng biến trên (−π/2; π/2). cos: chu kì 2π, chẵn, nghịch biến trên (0; π). tan: chu kì π, đồng biến trên từng khoảng xác định. cot: chu kì π, nghịch biến trên từng khoảng xác định.' };
});

/* ---------- Hàm số chẵn, lẻ, tuần hoàn ---------- */
sim('ham-chan-le-tuan-hoan', L1, '🪞', 'Hàm chẵn, hàm lẻ, hàm tuần hoàn', 'Ba phép thử trên đồ thị: lật qua trục tung, quay nửa vòng quanh gốc toạ độ, trượt sang ngang. Bản sao trùng khít với đồ thị cũ thì hàm số là chẵn, lẻ hay tuần hoàn', E => {
  const { S, x } = E; Object.assign(S, { k: 0, m: 0, T: 2 }); const ox = 450, oy = 300, ux = 55, uy = 80;
  const FS = [{ n: 'y = cos x', f: Math.cos, ev: 1, od: 0, T: 4 }, { n: 'y = sin x', f: Math.sin, ev: 0, od: 1, T: 4 }, { n: 'y = x² − 2', f: t => t * t - 2, ev: 1, od: 0, T: 0 }, { n: 'y = x³/4 − x', f: t => t * t * t / 4 - t, ev: 0, od: 1, T: 0 }, { n: 'y = sin x + 1', f: t => Math.sin(t) + 1, ev: 0, od: 0, T: 4 }, { n: 'y = tan x', f: t => Math.abs(Math.cos(t)) < 0.03 ? NaN : Math.tan(t), ev: 0, od: 1, T: 2 }];
  const MS = ['🪞 Lật qua trục Oy', '🔄 Quay 180° quanh O', '➡ Trượt sang phải'];
  const hit = () => { const o = FS[S.k]; return S.m === 1 ? o.ev : S.m === 2 ? o.od : S.m === 3 ? (o.T && S.T % o.T === 0 ? 1 : 0) : 0; };
  return { tt: () => `${FS[S.k].n}: chẵn, lẻ hay tuần hoàn?`,
    chips: () => FS.map((o, i) => [o.n, () => { S.k = i; S.m = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Đồ thị hàm số ${FS[S.k].n} (màu vàng). Ta thử ba phép biến hình với một bản sao (màu xanh). <b>Dự đoán: lật qua Oy bản sao có trùng đồ thị cũ không? Quay 180° quanh O thì sao? Trượt sang phải bao nhiêu thì trùng lại?</b>`,
    c: () => { const o = FS[S.k]; return `${o.ev ? '<b>Hàm số chẵn</b>: f(−x) = f(x) với mọi x, đồ thị nhận trục Oy làm trục đối xứng (lật qua Oy thì trùng khít).' : o.od ? '<b>Hàm số lẻ</b>: f(−x) = −f(x) với mọi x, đồ thị nhận gốc O làm tâm đối xứng (quay 180° thì trùng khít).' : '<b>Không chẵn, không lẻ</b>: lật qua Oy hay quay 180° quanh O đều không trùng. Ví dụ f(π/2) = 2 nhưng f(−π/2) = 0.'} ${o.T ? `<b>Tuần hoàn chu kì T = ${pif(o.T, 2)}</b>: f(x + T) = f(x) với mọi x; T là số dương nhỏ nhất như vậy. Chỉ cần vẽ đồ thị trên một chu kì rồi trượt đi là được cả đồ thị.` : '<b>Không tuần hoàn</b>: trượt sang ngang bao nhiêu cũng không trùng lại.'}`; },
    btns: () => MS.map((n, i) => [n, () => { S.m = S.m === i + 1 ? 0 : i + 1; }, S.m === i + 1 ? 'pri' : '']),
    extra: () => S.m === 3 ? [E.sl('Trượt một đoạn', 1, 8, 1, 'T', v => pif(v, 2))] : [],
    top: () => S.m ? (hit() ? '✔ Bản sao trùng khít với đồ thị' : '✘ Bản sao không trùng với đồ thị') : FS[S.k].n,
    draw() { const o = FS[S.k], P = Lab.km11.ax(x, ox, oy, ux, uy, -7, 7.2, -3, 3.1, [-4, -3, -2, -1, 1, 2, 3, 4].map(i => [i * PI / 2, pif(i, 2)]), [[-2, '−2'], [-1, '−1'], [1, '1'], [2, '2']]);
      plt(x, o.f, P, -6.9, 6.9, -3, 3, C.y, 6); const g = S.m === 1 ? t => o.f(-t) : S.m === 2 ? t => -o.f(-t) : S.m === 3 ? t => o.f(t - S.T * PI / 2) : null;
      if (g) { plt(x, g, P, -6.9, 6.9, -3, 3, C.b, 3, [12, 7]); if (S.m === 3) { const a = P(0, o.f(0) || 0), b = P(S.T * PI / 2, o.f(0) || 0); if (isFinite(o.f(0))) { arrow(x, a, b, C.b, 3, 12); dot(x, a, 6, C.y); } } }
      const L = 900; tx(x, o.n, L, 100, 38, C.y, 'left', 800); tx(x, 'Bản sao (nét đứt):', L, 180, 26, C.b, 'left', 700); tx(x, S.m ? ['lật qua trục Oy', 'quay 180° quanh O', 'trượt phải ' + pif(S.T, 2)][S.m - 1] : 'chưa chọn phép thử', L, 220, 26, C.w, 'left');
      tx(x, 'Chẵn / lẻ:', L, 320, 28, C.w, 'left'); tx(x, S.show ? (o.ev ? 'chẵn' : o.od ? 'lẻ' : 'không') : '?', L + 170, 320, 34, C.g, 'left', 800); tx(x, 'Chu kì:', L, 390, 28, C.w, 'left'); tx(x, S.show ? (o.T ? pif(o.T, 2) : 'không có') : '?', L + 170, 390, 34, C.g, 'left', 800); },
    p: 'Hàm số y = f(x) có tập xác định D đối xứng qua 0. f chẵn nếu f(−x) = f(x) với mọi x ∈ D: đồ thị đối xứng qua trục tung. f lẻ nếu f(−x) = −f(x) với mọi x ∈ D: đồ thị đối xứng qua gốc toạ độ. f tuần hoàn nếu có số T ≠ 0 sao cho x ± T ∈ D và f(x + T) = f(x) với mọi x ∈ D; số T dương nhỏ nhất (nếu có) gọi là chu kì.',
    ans: 'cos x: chẵn, chu kì 2π. sin x: lẻ, chu kì 2π. x² − 2: chẵn, không tuần hoàn. x³/4 − x: lẻ, không tuần hoàn. sin x + 1: không chẵn không lẻ, chu kì 2π. tan x: lẻ, chu kì π.' };
});

/* ---------- Dao động điều hoà ---------- */
sim('dao-dong-dieu-hoa-ham-luong-giac', L1, '🧲', 'Dao động điều hoà', 'Vật nặng treo vào lò xo dao động lên xuống: li độ theo thời gian là một hàm số lượng giác. Đổi biên độ, chu kì, pha ban đầu và xem đồ thị thay đổi theo', E => {
  const { S, x } = E; Object.assign(S, { A: 2, T: 2, ph: 0, t: 0, run: 0 }); const oy = 300, uy = 60, ox = 330, ux = 62, li = t => S.A * Math.cos(2 * PI * t / S.T + S.ph * DG);
  return { tt: 'Li độ của vật thay đổi theo thời gian như thế nào?',
    q: () => `Vật treo vào lò xo dao động quanh vị trí cân bằng O. Li độ x (cm) tại thời điểm t (s): x = A cos(ωt + φ) với A = ${fm(S.A)} cm, chu kì T = ${fm(S.T)} s. <b>Dự đoán: đồ thị x theo t có dạng gì? Tăng A, tăng T, đổi φ thì đồ thị thay đổi ra sao?</b>`,
    c: () => `Đồ thị là <b>đường hình sin</b>: x = ${fm(S.A)} cos(${fm(2 / S.T, 2)}πt${S.ph ? (S.ph > 0 ? ' + ' : ' − ') + pif(Math.abs(S.ph), 180) : ''}). <b>Biên độ A</b> là li độ lớn nhất: đồ thị cao thấp trong [−A; A]. <b>Chu kì T = 2π/ω</b> là thời gian một dao động: T lớn thì đồ thị giãn ra theo chiều ngang; trong 8 s vật thực hiện ${fm(8 / S.T, 2)} dao động (tần số f = 1/T = ${fm(1 / S.T, 2)} Hz). <b>Pha ban đầu φ</b> cho biết vật xuất phát từ đâu: x(0) = A cos φ = ${fm(S.A * Math.cos(S.ph * DG), 2)} cm; đổi φ thì đồ thị trượt sang ngang.`,
    btns: () => [[S.run ? '⏸ Dừng' : '▶ Cho dao động', () => { S.run = 1 - S.run; }, 'pri'], ['↺ Về t = 0', () => { S.t = 0; S.run = 0; }]],
    extra: () => [E.sl('Biên độ A', 1, 3, 0.5, 'A', v => fm(v) + ' cm'), E.sl('Chu kì T', 1, 4, 0.5, 'T', v => fm(v) + ' s'), E.sl('Pha ban đầu φ', -180, 180, 30, 'ph', v => fm(v) + '°')],
    tick(dt) { if (!S.run) return false; S.t += dt; if (S.t > 8) S.t = 0; return true; },
    top: () => `t = ${fm(S.t, 1)} s · x = ${fm(li(S.t), 2)} cm`,
    draw() { const X = 170, yv = oy - li(S.t) * uy, P = Lab.km11.ax(x, ox, oy, ux, uy, 0, 8.3, -3.4, 3.6, Lab.km11.tick(1, 8, 1), [[-3, '−3'], [-2, '−2'], [-1, '−1'], [1, '1'], [2, '2'], [3, '3']], 't (s)', 'x (cm)');
      rc(x, X - 70, 40, 140, 14, C.d, null); x.beginPath(); x.moveTo(X, 54); const n = 14, top = 54, bot = yv - 28; for (let i = 1; i <= n; i++) x.lineTo(X + (i % 2 ? 22 : -22) * (i < n ? 1 : 0), top + (bot - top) * i / n); x.strokeStyle = C.w; x.lineWidth = 3; x.stroke();
      sg(x, [X - 90, oy], [X + 90, oy], C.d, 2, [6, 6]); tx(x, 'O', X - 104, oy, 22, C.d); rc(x, X - 30, yv - 28, 60, 56, C.o, C.w, 3); sg(x, [X + 30, yv], P(S.t, li(S.t)), C.d, 2, [6, 6]);
      [S.A, -S.A].forEach(v => sg(x, P(0, v), P(8, v), 'rgba(95,208,138,.5)', 2, [8, 8])); plt(x, li, P, 0, 8, -3.3, 3.3, C.y, 5); dot(x, P(S.t, li(S.t)), 10, C.o);
      const L = 900; tx(x, 'x = A cos(ωt + φ)', L, 110, 32, C.y, 'left', 800); tx(x, 'Biên độ A = ' + fm(S.A) + ' cm', L, 190, 26, C.g, 'left', 700); tx(x, 'Chu kì T = ' + fm(S.T) + ' s', L, 235, 26, C.w, 'left', 700); tx(x, 'ω = 2π/T = ' + fm(2 / S.T, 2) + 'π rad/s', L, 280, 26, C.w, 'left'); tx(x, 'φ = ' + fm(S.ph) + '°', L, 325, 26, C.w, 'left');
      tx(x, 'Số dao động trong 8 s:', L, 410, 26, C.w, 'left'); tx(x, S.show ? fm(8 / S.T, 2) : '?', L, 458, 44, C.g, 'left', 800); },
    p: 'Dao động điều hoà là dao động có li độ là hàm cos (hoặc sin) của thời gian: x = A cos(ωt + φ). A là biên độ, ω là tần số góc, ωt + φ là pha, φ là pha ban đầu. Chu kì T = 2π/ω, tần số f = 1/T.',
    note: 'Bỏ qua ma sát và sức cản không khí.',
    ans: 'A = 2 cm, T = 2 s, φ = 0: x = 2cos(πt); x(0) = 2 cm; trong 8 s có 4 dao động; f = 0,5 Hz.' };
});

/* ---------- Phương trình lượng giác cơ bản ---------- */
sim('phuong-trinh-luong-giac-co-ban', L1, '🧩', 'Phương trình lượng giác cơ bản', 'Giải sin x = m, cos x = m, tan x = m, cot x = m bằng đồ thị: đường thẳng y = m cắt đồ thị ở đâu thì ở đó có nghiệm; đối chiếu với các điểm trên đường tròn lượng giác', E => {
  const { S, x } = E; Object.assign(S, { k: 0, m: 0.5, mk: 0 }); const O = [130, 300], R = 100, ox = 400, ux = 44, B = 2.3, X0 = -PI, X1 = 3 * PI;
  const FS = [{ n: 'sin x = m', f: Math.sin, col: C.r }, { n: 'cos x = m', f: Math.cos, col: C.b }, { n: 'tan x = m', f: t => Math.abs(Math.cos(t)) < 0.03 ? NaN : Math.tan(t), col: C.p }, { n: 'cot x = m', f: t => Math.abs(Math.sin(t)) < 0.03 ? NaN : 1 / Math.tan(t), col: C.o }];
  const base = () => { const m = S.m; return S.k === 0 ? (Math.abs(m) > 1 ? [] : [Math.asin(m), PI - Math.asin(m)]) : S.k === 1 ? (Math.abs(m) > 1 ? [] : [Math.acos(m), -Math.acos(m)]) : S.k === 2 ? [Math.atan(m)] : [PI / 2 - Math.atan(m)]; };
  const sols = () => { const r = [], T = S.k < 2 ? 2 * PI : PI; base().forEach(b => { for (let i = -4; i <= 4; i++) { const v = b + i * T; if (v >= X0 - 1e-9 && v <= X1 + 1e-9 && !r.some(u => Math.abs(u - v) < 1e-6)) r.push(v); } }); return r.sort((a, b) => a - b); };
  const al = () => { const b = base()[0], d = b / DG; return Math.abs(d - Math.round(d / 15) * 15) < 1e-6 ? pif(Math.round(d), 180) : fm(b, 3); };
  return { tt: () => `${FS[S.k].n.replace('m', fm(S.m, 2))} có những nghiệm nào?`,
    chips: () => FS.map((o, i) => [o.n, () => { S.k = i; S.mk = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Phương trình ${FS[S.k].n.replace('m', fm(S.m, 2))}. Đường thẳng y = ${fm(S.m, 2)} (nét đứt) cắt đồ thị ${FS[S.k].n.slice(0, 5)}. <b>Dự đoán: trên đoạn [−π; 3π] có mấy nghiệm? Các nghiệm cách nhau bao nhiêu? ${S.k < 2 ? 'Khi nào phương trình vô nghiệm?' : 'Có giá trị m nào làm phương trình vô nghiệm không?'}</b>`,
    c: () => { const m = S.m, a = base().length ? al() : ''; return S.k < 2 && Math.abs(m) > 1 ? `|m| = ${fm(Math.abs(m), 2)} > 1: đường thẳng y = m không cắt đồ thị nên phương trình <b>vô nghiệm</b> (vì −1 ≤ ${S.k ? 'cos' : 'sin'} x ≤ 1).` : S.k === 0 ? `Trong một chu kì đường thẳng cắt đồ thị tại hai điểm α và π − α, với α = ${a}. Do tính tuần hoàn chu kì 2π: <b>x = α + k2π hoặc x = π − α + k2π (k ∈ ℤ)</b>. Trên đường tròn lượng giác đó là hai điểm có cùng tung độ m. Trên [−π; 3π] có ${sols().length} nghiệm.` : S.k === 1 ? `Hai điểm trên đường tròn có cùng hoành độ m ứng với α và −α, với α = ${a}: <b>x = ±α + k2π (k ∈ ℤ)</b>. Trên [−π; 3π] có ${sols().length} nghiệm.` : `Với mọi m, trong mỗi chu kì π đường thẳng cắt đồ thị đúng một điểm: <b>x = α + kπ (k ∈ ℤ)</b>, α = ${a}. Phương trình ${S.k === 2 ? 'tan' : 'cot'} x = m <b>luôn có nghiệm</b>. Trên [−π; 3π] có ${sols().length} nghiệm.`; },
    btns: () => [[S.mk ? '🙈 Ẩn nghiệm' : '📍 Đánh dấu các nghiệm', () => { S.mk = 1 - S.mk; }, 'pri']],
    extra: () => [E.sl('Giá trị m', -2, 2, 0.1, 'm', v => fm(v, 2))],
    top: () => FS[S.k].n.replace('m', fm(S.m, 2)) + (S.mk || S.show ? ` · ${sols().length} nghiệm trên [−π; 3π]` : ''),
    draw() { const o = FS[S.k], m = S.m, mk = S.mk || S.show, P = Lab.km11.ax(x, ox, 300, ux, R, X0 - 0.2, X1 + 0.3, -B, B, [-2, -1, 1, 2, 3, 4, 5, 6].map(i => [i * PI / 2, i % 2 ? '' : pif(i, 2)]), [[-2, '−2'], [-1, '−1'], [1, '1'], [2, '2']]);
      circ(x, O, R, C.d, 3); sg(x, [O[0] - R - 16, O[1]], [O[0] + R + 16, O[1]], C.grid, 2); sg(x, [O[0], O[1] - R - 16], [O[0], O[1] + R + 16], C.grid, 2);
      if (S.k === 0) sg(x, [O[0] - R - 16, O[1] - m * R], [O[0] + R + 16, O[1] - m * R], C.y, 3, [8, 6]); else if (S.k === 1) sg(x, [O[0] + m * R, O[1] - R - 16], [O[0] + m * R, O[1] + R + 16], C.y, 3, [8, 6]);
      else if (S.k === 2) { sg(x, [O[0] + R, O[1] - B * R], [O[0] + R, O[1] + B * R], C.d, 2); const t = Math.atan(m); sg(x, [O[0] - 1.3 * R * Math.cos(t), O[1] + 1.3 * R * Math.sin(t)], [O[0] + R, O[1] - m * R], C.y, 3, [8, 6]); dot(x, [O[0] + R, O[1] - m * R], 6, C.y); }
      else { sg(x, [O[0] - 1.3 * R, O[1] - R], [O[0] + 1.3 * R, O[1] - R], C.d, 2); const t = PI / 2 - Math.atan(m), e = Math.min(1.3, 1 / Math.max(0.01, Math.sin(t))); sg(x, [O[0] - 1.3 * R * Math.cos(t), O[1] + 1.3 * R * Math.sin(t)], [O[0] + e * R * Math.cos(t), O[1] - e * R * Math.sin(t)], C.y, 3, [8, 6]); }
      if (mk) { const T = S.k < 2 ? base() : [base()[0], base()[0] + PI]; T.forEach(t => dot(x, [O[0] + R * Math.cos(t), O[1] - R * Math.sin(t)], 9, C.g)); }
      if (S.k > 1) for (let i = -2; i <= 6; i++) { const t = S.k === 2 ? PI / 2 + i * PI : i * PI; if (t >= X0 - 0.01 && t <= X1 + 0.01) sg(x, P(t, -B), P(t, B), 'rgba(255,122,106,.45)', 2, [8, 8]); }
      plt(x, o.f, P, X0, X1, -B, B, o.col, 5); sg(x, P(X0, m), P(X1, m), C.y, 3, [10, 7]); tx(x, 'y = ' + fm(m, 2), P(X1, m)[0] - 40, P(X1, m)[1] - 18, 22, C.y);
      if (mk) sols().forEach(v => { sg(x, P(v, m), P(v, 0), C.g, 2, [5, 5]); dot(x, P(v, m), 8, C.g); dot(x, P(v, 0), 6, C.g); });
      const L = 890, s = sols(); tx(x, FS[S.k].n.replace('m', fm(m, 2)), L, 100, 36, o.col, 'left', 800); tx(x, 'Số nghiệm trên [−π; 3π]:', L, 180, 26, C.w, 'left'); tx(x, mk ? String(s.length) : '?', L, 230, 46, C.g, 'left', 800);
      if (mk && s.length) { tx(x, 'x ≈', L, 300, 24, C.d, 'left'); s.slice(0, 8).forEach((v, i) => tx(x, fm(v, 2), L + 60 + (i % 4) * 100, 300 + (i / 4 | 0) * 36, 24, C.w, 'left', 700)); }
      tx(x, 'Công thức nghiệm:', L, 410, 26, C.w, 'left'); tx(x, S.show ? (s.length ? ['x = α + k2π; x = π − α + k2π', 'x = ±α + k2π', 'x = α + kπ', 'x = α + kπ'][S.k] : 'vô nghiệm') : '?', L, 455, 26, C.g, 'left', 800); if (S.show && s.length) tx(x, 'α = ' + al(), L, 498, 26, C.g, 'left', 700); },
    p: 'sin x = m: vô nghiệm nếu |m| > 1; nếu |m| ≤ 1, gọi α là góc thoả sin α = m thì x = α + k2π hoặc x = π − α + k2π. cos x = m (|m| ≤ 1): x = ±α + k2π với cos α = m. tan x = m: x = α + kπ với tan α = m. cot x = m: x = α + kπ với cot α = m (k ∈ ℤ).',
    ans: 'sin x = 0,5: x = π/6 + k2π hoặc x = 5π/6 + k2π; trên [−π; 3π] có 4 nghiệm. cos x = 0,5: x = ±π/3 + k2π. tan x = 1: x = π/4 + kπ. sin x = 1,5: vô nghiệm.' };
});

/* ---------- Phương trình dạng sin u = sin v ---------- */
sim('phuong-trinh-sin-bang-sin', L1, '✖️', 'Phương trình sin 2x = sin 3x', 'Hai đồ thị cắt nhau ở đâu thì ở đó phương trình có nghiệm. Đếm giao điểm trên một đoạn rồi đối chiếu với lời giải bằng công thức sin u = sin v', E => {
  const { S, x } = E; Object.assign(S, { k: 0, mk: 0 }); const ox = 110, ux = 114, oy = 300, uy = 190;
  const KS = [{ n: 'sin 2x = sin 3x', f: t => Math.sin(2 * t), g: t => Math.sin(3 * t), fn: 'y = sin 2x', gn: 'y = sin 3x', sol: '3x = 2x + k2π hoặc 3x = π − 2x + k2π, tức <b>x = k2π hoặc x = π/5 + k2π/5</b>' }, { n: 'sin x = cos 3x', f: Math.sin, g: t => Math.cos(3 * t), fn: 'y = sin x', gn: 'y = cos 3x', sol: 'đổi cos 3x = sin(π/2 − 3x), rồi x = π/2 − 3x + k2π hoặc x = π − (π/2 − 3x) + k2π, tức <b>x = π/8 + kπ/2 hoặc x = −π/4 + kπ</b>' }, { n: 'cos 2x = cos x', f: t => Math.cos(2 * t), g: Math.cos, fn: 'y = cos 2x', gn: 'y = cos x', sol: '2x = x + k2π hoặc 2x = −x + k2π, tức <b>x = k2π hoặc x = k2π/3</b>, gộp lại là x = k2π/3' }];
  const roots = () => { const o = KS[S.k], h = t => o.f(t) - o.g(t), r = [], N = 4000; for (let i = 0; i <= N; i++) { const t = 2 * PI * i / N, v = h(t); if (Math.abs(v) < 1e-9) { if (!r.some(u => Math.abs(u - t) < 1e-3)) r.push(t); } else if (i < N) { const t2 = 2 * PI * (i + 1) / N, w = h(t2); if (v * w < 0) { let a = t, b = t2; for (let j = 0; j < 40; j++) { const c = (a + b) / 2; h(a) * h(c) <= 0 ? b = c : a = c; } if (!r.some(u => Math.abs(u - a) < 1e-3)) r.push((a + b) / 2); } } } return r; };
  return { tt: () => `${KS[S.k].n} có mấy nghiệm trên [0; 2π]?`,
    chips: () => KS.map((o, i) => [o.n, () => { S.k = i; S.mk = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Vẽ hai đồ thị ${KS[S.k].fn} (vàng) và ${KS[S.k].gn} (xanh) trên đoạn [0; 2π]. <b>Dự đoán: hai đồ thị cắt nhau tại mấy điểm? Làm thế nào tìm chính xác hoành độ các giao điểm mà không cần vẽ?</b>`,
    c: () => `Trên [0; 2π] hai đồ thị có <b>${roots().length} điểm chung</b>, tức phương trình có ${roots().length} nghiệm trên đoạn này. Lời giải: ${S.k === 2 ? 'cos u = cos v ⇔ u = ±v + k2π' : 'sin u = sin v ⇔ u = v + k2π hoặc u = π − v + k2π'}. Ở đây ${KS[S.k].sol} (k ∈ ℤ). Thay k = 0, 1, 2,… và giữ các giá trị thuộc [0; 2π] sẽ được đúng các hoành độ đã đánh dấu.`,
    btns: () => [[S.mk ? '🙈 Ẩn giao điểm' : '📍 Đánh dấu giao điểm', () => { S.mk = 1 - S.mk; }, 'pri']],
    top: () => KS[S.k].n + (S.mk || S.show ? ` · ${roots().length} nghiệm trên [0; 2π]` : ''),
    draw() { const o = KS[S.k], mk = S.mk || S.show, P = Lab.km11.ax(x, ox, oy, ux, uy, 0, 2 * PI + 0.25, -1.25, 1.3, [1, 2, 3, 4].map(i => [i * PI / 2, pif(i, 2)]), [[-1, '−1'], [1, '1']]);
      plt(x, o.f, P, 0, 2 * PI, -1.2, 1.2, C.y, 5); plt(x, o.g, P, 0, 2 * PI, -1.2, 1.2, C.b, 5); const r = roots();
      if (mk) r.forEach(t => { sg(x, P(t, o.f(t)), P(t, 0), C.g, 2, [5, 5]); dot(x, P(t, o.f(t)), 9, C.g); });
      const L = 900; tx(x, o.fn, L, 100, 30, C.y, 'left', 800); tx(x, o.gn, L, 145, 30, C.b, 'left', 800); tx(x, 'Số giao điểm trên [0; 2π]:', L, 230, 26, C.w, 'left'); tx(x, mk ? String(r.length) : '?', L, 280, 48, C.g, 'left', 800);
      if (mk) { tx(x, 'x ≈', L, 350, 24, C.d, 'left'); r.forEach((v, i) => tx(x, fm(v, 2), L + 60 + (i % 4) * 95, 350 + (i / 4 | 0) * 36, 24, C.w, 'left', 700)); } },
    p: 'sin u = sin v ⇔ u = v + k2π hoặc u = π − v + k2π. cos u = cos v ⇔ u = v + k2π hoặc u = −v + k2π. tan u = tan v ⇔ u = v + kπ (k ∈ ℤ). Dùng cos α = sin(π/2 − α) để đưa phương trình sin u = cos v về dạng sin u = sin(π/2 − v).',
    ans: 'sin 2x = sin 3x: x = k2π hoặc x = π/5 + k2π/5; trên [0; 2π] có 7 nghiệm: 0; π/5; 3π/5; π; 7π/5; 9π/5; 2π. sin x = cos 3x: 6 nghiệm trên [0; 2π]. cos 2x = cos x: x = k2π/3, 4 nghiệm trên [0; 2π].' };
});

/* ---------- Bài toán thực tiễn: cabin vòng quay ---------- */
sim('vong-quay-do-cao-cabin', L1, '🎡', 'Vòng quay: cabin ở độ cao nào?', 'Cabin vòng quay chuyển động tròn đều nên độ cao là một hàm số lượng giác của thời gian. Hỏi lúc nào cabin lên tới một độ cao cho trước chính là giải một phương trình lượng giác', E => {
  const { S, x } = E; Object.assign(S, { m: 85, t: 0, run: 0, mk: 0 }); const RR = 50, H0 = 60, T = 20, sc = 2, cx = 210, gy = 440, ox = 410, ux = 10.5;
  const h = t => H0 - RR * Math.cos(2 * PI * t / T), t1 = () => T / (2 * PI) * Math.acos((H0 - S.m) / RR);
  return { tt: () => `Lúc nào cabin ở độ cao ${fm(S.m)} m?`,
    q: () => `Vòng quay có bán kính ${RR} m, tâm cách mặt đất ${H0} m, quay đều mỗi vòng ${T} phút. Cabin xuất phát từ điểm thấp nhất nên độ cao sau t phút là h(t) = ${H0} − ${RR} cos(πt/10) (m). <b>Dự đoán: trong vòng đầu tiên, cabin ở độ cao ${fm(S.m)} m vào những lúc nào? Trong bao nhiêu phút cabin ở cao hơn mức đó?</b>`,
    c: () => { const a = t1(); return `Giải ${H0} − ${RR} cos(πt/10) = ${fm(S.m)} ⇔ <b>cos(πt/10) = ${fm((H0 - S.m) / RR, 2)}</b> ⇔ πt/10 = ±α + k2π với α ≈ ${fm(Math.acos((H0 - S.m) / RR), 3)} rad ⇔ t ≈ ±${fm(a, 2)} + 20k (phút). Trong vòng đầu (0 ≤ t ≤ 20): <b>t ≈ ${fm(a, 2)} phút</b> (đang đi lên) và <b>t ≈ ${fm(T - a, 2)} phút</b> (đang đi xuống). Cabin ở cao hơn ${fm(S.m)} m trong ${fm(T - 2 * a, 2)} phút mỗi vòng. Chu kì 20 phút của hàm số cho các nghiệm ở những vòng sau.`; },
    btns: () => [[S.run ? '⏸ Dừng' : '▶ Cho vòng quay chạy', () => { S.run = 1 - S.run; }, 'pri'], [S.mk ? '🙈 Ẩn thời điểm' : '📍 Đánh dấu thời điểm', () => { S.mk = 1 - S.mk; }, 'pri']],
    extra: () => [E.sl('Độ cao cần xét', 15, 105, 5, 'm', v => fm(v) + ' m')],
    tick(dt) { if (!S.run) return false; S.t += dt * 2.5; if (S.t > 40) S.t = 0; return true; },
    top: () => `t = ${fm(S.t, 1)} phút · cabin cao ${fm(h(S.t), 1)} m`,
    draw() { const cy = gy - H0 * sc, R = RR * sc, mk = S.mk || S.show, P = (t, v) => [ox + t * ux, gy - v * sc], a = 2 * PI * S.t / T, M = [cx + R * Math.sin(a), cy + R * Math.cos(a)];
      sg(x, [40, gy], [850, gy], C.d, 4); sg(x, [cx - 46, gy], [cx, cy], C.d, 5); sg(x, [cx + 46, gy], [cx, cy], C.d, 5); circ(x, [cx, cy], R, C.w, 4);
      for (let i = 0; i < 8; i++) { const b = a + i * PI / 4, p = [cx + R * Math.sin(b), cy + R * Math.cos(b)]; sg(x, [cx, cy], p, C.grid, 2); if (i) dot(x, p, 7, C.d); }
      sg(x, [cx - R - 30, gy - S.m * sc], P(41, S.m), C.y, 3, [10, 7]); tx(x, fm(S.m) + ' m', cx - R - 34, gy - S.m * sc - 16, 22, C.y, 'left', 700);
      sg(x, [ox, gy], [ox, gy - 240], C.w, 3); for (let i = 0; i <= 40; i += 5) { sg(x, P(i, 0), [P(i, 0)[0], gy + 8], C.d, 2); tx(x, String(i), P(i, 0)[0], gy + 24, 20, C.d); } tx(x, 't (phút)', P(40, 0)[0], gy + 54, 22, C.w, 'right'); [20, 60, 110].forEach(v => { sg(x, P(0, v), P(40, v), C.grid, 2); tx(x, v + '', ox - 8, P(0, v)[1], 20, C.d, 'right'); }); tx(x, 'h (m)', ox, gy - 256, 22, C.w);
      plt(x, h, P, 0, 40, 0, 120, C.b, 5); sg(x, M, P(S.t, h(S.t)), C.d, 2, [6, 6]); dot(x, M, 12, C.o); dot(x, P(S.t, h(S.t)), 9, C.o);
      if (mk) { const u = t1(); [u, T - u, T + u, 2 * T - u].forEach(t => { sg(x, P(t, S.m), P(t, 0), C.g, 2, [5, 5]); dot(x, P(t, S.m), 8, C.g); }); }
      const L = 900, u = t1(); tx(x, 'h(t) = 60 − 50cos(πt/10)', L, 100, 28, C.b, 'left', 800); tx(x, 'Trong vòng đầu, cabin ở', L, 180, 26, C.w, 'left'); tx(x, 'độ cao ' + fm(S.m) + ' m lúc:', L, 215, 26, C.w, 'left'); tx(x, mk ? 't ≈ ' + fm(u, 2) + ' phút' : '?', L, 265, 34, C.g, 'left', 800); tx(x, mk ? 't ≈ ' + fm(T - u, 2) + ' phút' : '', L, 310, 34, C.g, 'left', 800);
      tx(x, 'Thời gian ở cao hơn:', L, 390, 26, C.w, 'left'); tx(x, S.show ? fm(T - 2 * u, 2) + ' phút' : '?', L, 440, 40, C.y, 'left', 800); },
    p: 'Chuyển động tròn đều chiếu lên một trục cho dao động điều hoà. Bài toán “khi nào đại lượng đạt giá trị cho trước” dẫn tới phương trình lượng giác cơ bản cos u = m; nhớ lấy đủ hai họ nghiệm u = ±α + k2π rồi chọn các giá trị phù hợp với điều kiện thực tế.',
    note: 'Kích thước và tốc độ vòng quay là số liệu giả định.',
    ans: 'Độ cao 85 m: cos(πt/10) = −0,5 ⇔ πt/10 = ±2π/3 + k2π ⇔ t = ±20/3 + 20k. Vòng đầu: t ≈ 6,67 phút và t ≈ 13,33 phút; ở cao hơn 85 m trong khoảng 6,67 phút.' };
});
})();
