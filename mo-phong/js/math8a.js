/* Toán 8 – Đại số: nhân đa thức, hằng đẳng thức, phân thức, hàm số và đồ thị, hàm số bậc nhất, phương trình bậc nhất */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider;
const { ANS } = Lab.k, { wall } = Lab.kb, { noSh } = Lab.k10, { sld } = Lab.k12p, { tx, el, cvs, top, vw } = Lab.k6;
const SUB = 'toan', GR = 'Toán 8 · ';
const C = { w: '#ffffff', y: '#ffd84a', b: '#6fb6ff', g: '#5fd08a', r: '#ff7a6a', p: '#c59bff', o: '#ffa94d', d: '#9fb0d8', k: '#10182f', grid: 'rgba(255,255,255,.14)' };
const fm = (v, n = 1) => String(Math.round(v * 10 ** n) / 10 ** n).replace('.', ',').replace('-', '−');
/* các hàm vẽ canvas dùng chung cho Toán 8 */
const pg = (x, pts, fill, stroke, lw = 4) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.lineJoin = 'round'; x.stroke(); } };
const sg = (x, a, b, col, lw = 4, dash) => { x.save(); if (dash) x.setLineDash(dash); x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); x.restore(); };
const dot = (x, p, r, col) => el(x, p[0], p[1], r, r, col, C.k, 3);
const rc = (x, a, b, w, hh, fill, stroke = C.w, lw = 4) => { if (fill) { x.fillStyle = fill; x.fillRect(a, b, w, hh); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.strokeRect(a, b, w, hh); } };
const ease = (A, key, target, dt, sp = 1) => { const d = target - A[key]; if (!d) return false; A[key] = Math.abs(d) < dt * sp ? target : A[key] + Math.sign(d) * dt * sp; return true; };
/* hệ trục toạ độ: trả về hàm đổi (x; y) sang điểm ảnh */
const axes = (x, ox, oy, u, x0, x1, y0, y1) => {
  for (let i = x0; i <= x1; i++) sg(x, [ox + i * u, oy - y0 * u], [ox + i * u, oy - y1 * u], i ? C.grid : C.w, i ? 2 : 4);
  for (let j = y0; j <= y1; j++) sg(x, [ox + x0 * u, oy - j * u], [ox + x1 * u, oy - j * u], j ? C.grid : C.w, j ? 2 : 4);
  for (let i = x0; i <= x1; i++) if (i) tx(x, fm(i), ox + i * u, oy + 20, 20, C.d);
  for (let j = y0; j <= y1; j++) if (j) tx(x, fm(j), ox - 12, oy - j * u, 20, C.d, 'right');
  tx(x, 'x', ox + x1 * u + 20, oy, 28, C.w); tx(x, 'y', ox, oy - y1 * u - 20, 28, C.w); tx(x, 'O', ox - 16, oy + 22, 22, C.w);
  return (a, b) => [ox + a * u, oy - b * u];
};
const clipLine = (x, f, x0, x1, y0, y1, P2, col, lw = 6) => { x.save(); const a = P2(x0, y1), b = P2(x1, y0); x.beginPath(); x.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); x.clip(); sg(x, P2(x0 - 1, f(x0 - 1)), P2(x1 + 1, f(x1 + 1)), col, lw); x.restore(); };
const eqn = (a, b, v = 'x') => { let s = 'y = ' + (a === 1 ? '' : a === -1 ? '−' : fm(a)) + v; if (!a) s = 'y = ' + fm(b); else if (b > 0) s += ' + ' + fm(b); else if (b < 0) s += ' − ' + fm(-b); return s; };
/* khung chung cho mô phỏng vẽ trên bảng canvas 1400 × 580 */
const mkSim = GR => (id, lesson, icon, title, desc, make) => Lab.register({ id, subject: SUB, group: GR + lesson, icon, title, desc, build(ctx) {
  const root = ctx.root, P = ctx.panel, S = { show: false, d: 1 }; wall(root); const bd = cvs(root, 14, 5.8, 1400, 6.45); noSh(root); const lb = top(ctx);
  const E = { ctx, S, bd, x: bd.x, root }; E.sl = (label, a, b, st, key, f) => hS(label, a, b, st, S[key], v => { S[key] = v; paint(); }, f || (v => fm(v, 2)));
  const o = make(E), fn = v => typeof v === 'function' ? v() : v;
  function paint() { S.d = 1; lead(ctx.hud, paint, S, o.chips ? o.chips() : [], fn(o.tt), fn(o.q), fn(o.c), o.btns ? o.btns() : [], o.extra ? sld(...o.extra()) : undefined); }
  E.paint = paint; vw(ctx); ui.title(P, o.head || title, GR + lesson); ui.p(P, o.p); if (o.note) ui.note(P, o.note); Lab.details(P, ANS, o.ans); paint();
  return { hudOnly: true, dispose() { if (o.dispose) o.dispose(); }, update(dt) { if (o.tick && o.tick(Math.min(dt || 0.016, 0.05))) S.d = 1; if (S.d) { S.d = 0; bd.clear(); o.draw(); bd.done(); lb.el.textContent = fn(o.top) || ''; } } };
} });
const sim = mkSim(GR);
Lab.km = { SUB, GR, C, fm, pg, sg, dot, rc, ease, axes, clipLine, eqn, sim, mkSim };

/* ---------- Nhân đa thức: khu đất có lối đi – lấy hình nào, cắt hình nào ---------- */
sim('nhan-da-thuc-dien-tich', 'Đa thức nhiều biến', '🌳', 'Khu đất có lối đi', 'Khu đất hình chữ nhật có lối đi: học sinh nói lấy hình nào, cắt đi hình nào, giáo viên bấm đúng như vậy để cả lớp nhìn thấy phần còn lại', E => {
  const { S, x } = E, U = 60, X0 = 110, Y0 = 84, NM = ['cả khu đất', 'lối đi ngang', 'lối đi dọc', 'ô giao nhau'], TM = ['xy', 'x · 1', '2 · y', '2 · 1'], SC = ['Một lối đi', 'Hai lối đi sát mép', 'Hai lối đi cắt nhau'];
  Object.assign(S, { a: 9, b: 5, sc: 1, k: [0, 0, 0, 0] });
  const np = () => S.sc ? 4 : 2, any = () => S.k.some(k => k), rst = () => { S.k = [0, 0, 0, 0]; };
  const geo = () => { const a = S.a, b = S.b; return S.sc === 0 ? { c: [a], r: [b - 1, 1], hr: 1, vc: -1 } : S.sc === 1 ? { c: [a - 2, 2], r: [b - 1, 1], hr: 1, vc: 1 } : { c: [(a - 2) / 2, 2, (a - 2) / 2], r: [(b - 1) / 2, 1, (b - 1) / 2], hr: 1, vc: 1 }; };
  const cnt = (i, j, g) => S.k[0] + (j === g.hr ? S.k[1] : 0) + (i === g.vc ? S.k[2] : 0) + (j === g.hr && i === g.vc ? S.k[3] : 0);
  const cells = () => { const g = geo(), o = []; g.c.forEach((_, i) => g.r.forEach((__, j) => o.push([cnt(i, j, g), j !== g.hr && i !== g.vc ? 1 : 0]))); return o; };
  const ok = () => cells().every(c => c[0] === c[1]), over = () => cells().some(c => c[0] < 0 || c[0] > 1);
  const val = () => { const t = [S.a * S.b, S.a, 2 * S.b, 2]; return S.k.reduce((s, k, i) => s + k * t[i], 0); }, target = () => S.sc ? (S.a - 2) * (S.b - 1) : S.a * (S.b - 1), tex = () => S.sc ? '(x − 2)(y − 1)' : 'x(y − 1)';
  const expr = () => { let s = ''; S.k.forEach((k, i) => { if (k) s += (s ? (k > 0 ? ' + ' : ' − ') : (k > 0 ? '' : '− ')) + TM[i]; }); return s || '…'; };
  return { tt: 'Lấy hình nào, cắt đi hình nào để còn lại phần đất trồng?',
    chips: () => SC.map((t, i) => [t, () => { S.sc = i; rst(); S.show = false; }, S.sc === i ? 'on' : '']),
    q: () => `Khu đất hình chữ nhật dài x (m), rộng y (m). ${['Có một lối đi rộng 1 m chạy dọc theo chiều dài.', 'Có lối đi ngang rộng 1 m và lối đi dọc rộng 2 m, nằm sát mép.', 'Có lối đi ngang rộng 1 m và lối đi dọc rộng 2 m cắt nhau ở giữa.'][S.sc]} Tính diện tích phần đất trồng (màu xanh). <b>Em muốn lấy hình nào, cắt đi hình nào?</b>${S.sc ? ' <b>Dự đoán: lấy cả khu đất rồi cắt hai lối đi thì đã đúng chưa?</b>' : ''}`,
    c: () => S.sc ? `Lấy cả khu đất <b>xy</b>, cắt lối đi ngang <b>x · 1</b>, cắt lối đi dọc <b>2 · y</b>. Ô giao nhau <b>2 · 1</b> bị cắt hai lần nên phải <b>cộng bù lại</b>: còn xy − x − 2y + 2. Mặt khác, ${S.sc === 2 ? 'dồn bốn mảnh đất trồng lại thì được' : 'phần đất trồng là'} hình chữ nhật có cạnh x − 2 và y − 1. Vậy <b>(x − 2)(y − 1) = xy − x − 2y + 2</b>: nhân mỗi hạng tử với từng hạng tử; (−2) · (−1) = +2 chính là ô được bù lại. Với x = ${fm(S.a)}, y = ${fm(S.b)}: ${fm(S.a - 2)} · ${fm(S.b - 1)} = ${fm(S.a * S.b)} − ${fm(S.a)} − ${fm(2 * S.b)} + 2 = ${fm(target())}.` : `Lấy cả khu đất <b>xy</b> rồi cắt lối đi <b>x · 1</b>: còn xy − x. Mặt khác phần đất trồng là hình chữ nhật có cạnh x và y − 1. Vậy <b>x(y − 1) = xy − x</b>: nhân đơn thức với từng hạng tử của đa thức. Với x = ${fm(S.a)}, y = ${fm(S.b)}: ${fm(S.a)} · ${fm(S.b - 1)} = ${fm(S.a * S.b)} − ${fm(S.a)} = ${fm(target())}.`,
    btns: () => NM.slice(0, np()).map((n, i) => { const k = S.k[i], f = i ? -1 : 1; return [(k > 0 ? '＋ Lấy ' : k < 0 ? '− Cắt ' : '○ Chưa dùng ') + n, () => { S.k[i] = k === 0 ? f : k === f ? -f : 0; }, k ? 'pri' : '']; }).concat([['↺ Làm lại', rst]]),
    extra: () => [E.sl('Chiều dài x', 6, 10, 1, 'a', v => v + ' m'), E.sl('Chiều rộng y', 3, 6, 1, 'b', v => v + ' m')],
    top: () => !any() ? 'Khu đất ' + fm(S.a) + ' m × ' + fm(S.b) + ' m có lối đi' : ok() ? '✔ Còn lại đúng phần đất trồng' : over() ? 'Có ô bị cắt hai lần' : 'Chưa đúng phần đất trồng',
    draw() { const g = geo(), on = any(), W = S.a * U, H = S.b * U, cx = [X0], ry = [Y0]; g.c.forEach((c, i) => cx.push(cx[i] + c * U)); g.r.forEach((r, j) => ry.push(ry[j] + r * U));
      g.c.forEach((c, i) => g.r.forEach((r, j) => { const n = cnt(i, j, g), path = j === g.hr || i === g.vc, w = c * U, h = r * U; rc(x, cx[i], ry[j], w, h, on ? (n === 1 ? C.g : n === 0 ? null : n < 0 ? C.r : C.y) : path ? '#8a93ad' : '#2f7d4f', null); if (on && n !== 0 && n !== 1) tx(x, n < 0 ? 'cắt 2 lần' : 'tính ' + n + ' lần', cx[i] + w / 2, ry[j] + h / 2, 20, C.k, 'center', 800); }));
      rc(x, X0, Y0, W, H, null, C.w, 4); for (let j = 1; j < ry.length - 1; j++) sg(x, [X0, ry[j]], [X0 + W, ry[j]], C.w, 2, [10, 8]); for (let i = 1; i < cx.length - 1; i++) sg(x, [cx[i], Y0], [cx[i], Y0 + H], C.w, 2, [10, 8]);
      if (!on) tx(x, 'lối đi', X0 + (S.sc === 2 ? g.c[0] * U / 2 : W / 3), (ry[g.hr] + ry[g.hr + 1]) / 2, 24, C.k, 'center', 800);
      sg(x, [X0, Y0 - 22], [X0 + W, Y0 - 22], C.y, 3); tx(x, 'x', X0 + W / 2, Y0 - 50, 34, C.y, 'center', 800); sg(x, [X0 - 22, Y0], [X0 - 22, Y0 + H], C.y, 3); tx(x, 'y', X0 - 52, Y0 + H / 2, 34, C.y, 'center', 800);
      tx(x, '1', X0 + W + 28, (ry[g.hr] + ry[g.hr + 1]) / 2, 30, C.y, 'center', 800); if (g.vc >= 0) tx(x, '2', (cx[g.vc] + cx[g.vc + 1]) / 2, Y0 + H + 32, 30, C.y, 'center', 800);
      const L = 830; tx(x, `x = ${fm(S.a)}     y = ${fm(S.b)}`, L, 96, 34, C.y, 'left'); tx(x, 'Lấy và cắt theo lời học sinh:', L, 176, 26, C.d, 'left'); tx(x, expr(), L, 230, 38, C.w, 'left', 800);
      if (on) { tx(x, '= ' + fm(val()) + ' m²', L, 286, 34, C.w, 'left', 700); tx(x, 'Đếm trên hình: đất trồng ' + fm(target()) + ' m²', L, 366, 26, C.d, 'left'); const g1 = ok(), b1 = over(); tx(x, g1 ? '✔ Còn lại đúng phần đất trồng' : b1 ? 'Ô đỏ bị cắt hai lần: phải bù lại' : 'Chưa đúng phần đất trồng', L, 420, 28, g1 ? C.g : b1 ? C.r : C.o, 'left', 800); if (S.show && g1) tx(x, S.sc ? '(x − 2)(y − 1) = xy − x − 2y + 2' : 'x(y − 1) = xy − x', L, 500, 30, C.g, 'left', 800); } },
    head: 'Nhân đa thức qua bài toán khu đất có lối đi',
    p: 'Diện tích phần đất trồng tính theo hai cách: lấy cả khu đất rồi cắt các lối đi, hoặc nhân hai cạnh của phần đất trồng. Hai cách phải cho cùng kết quả, đó chính là quy tắc nhân đa thức.',
    note: 'Giáo viên bấm đúng theo lời học sinh để cả lớp thấy phần còn lại. Mỗi nút bấm lần lượt đổi giữa lấy, cắt và chưa dùng. Ô xanh là phần còn lại; ô đỏ là phần bị cắt hai lần; ô vàng là phần bị tính hai lần.',
    ans: 'Một lối đi: x(y − 1) = xy − x.<br>Hai lối đi: (x − 2)(y − 1) = xy − x − 2y + 2.<br>Với x = 9, y = 5: 7 · 4 = 45 − 9 − 10 + 2 = 28.' };
});

/* ---------- Mặt phẳng toạ độ và đồ thị của hàm số ---------- */
sim('mat-phang-toa-do', 'Hàm số và đồ thị', '📍', 'Mặt phẳng toạ độ, đồ thị', 'Đọc toạ độ của một điểm trên mặt phẳng toạ độ; chấm lần lượt các điểm (x; y) của một hàm số cho bằng bảng để được đồ thị', E => {
  const { S, x } = E, TB = [[-5, 2], [-3, -1], [-1, 3], [0, 0], [2, -2], [4, 1], [5, 4]]; Object.assign(S, { k: 0, px: 3, py: 2, n: 0 });
  const rnd = () => { let a, b; do { a = Math.round(Math.random() * 10 - 5); b = Math.round(Math.random() * 6 - 3); } while ((a === S.px && b === S.py) || (!a && !b)); S.px = a; S.py = b; S.show = false; };
  const where = (a, b) => !a && !b ? 'trùng gốc toạ độ O' : !b ? 'nằm trên trục hoành Ox' : !a ? 'nằm trên trục tung Oy' : 'nằm trong góc phần tư thứ ' + (a > 0 ? (b > 0 ? 'I' : 'IV') : (b > 0 ? 'II' : 'III'));
  return { tt: () => S.k ? 'Đồ thị của hàm số gồm những điểm nào?' : 'Mỗi điểm trên mặt phẳng toạ độ ứng với một cặp số',
    chips: () => [['Toạ độ của một điểm', () => { S.k = 0; }, S.k === 0 ? 'on' : ''], ['Đồ thị của hàm số', () => { S.k = 1; S.n = 0; }, S.k === 1 ? 'on' : '']],
    q: () => S.k ? 'Hàm số y = f(x) được cho bằng bảng giá trị ở bên phải. Bấm để chấm lần lượt từng điểm (x; y). <b>Dự đoán: điểm ứng với cột tiếp theo nằm ở đâu? Đồ thị của hàm số này gồm bao nhiêu điểm?</b>' : 'Từ điểm M kẻ đường vuông góc xuống trục hoành Ox và sang trục tung Oy. <b>Dự đoán: toạ độ của M là cặp số nào? Số nào viết trước? M nằm ở góc phần tư thứ mấy?</b>',
    c: () => S.k ? `<b>Đồ thị của hàm số y = f(x)</b> là tập hợp tất cả các điểm có toạ độ (x; f(x)) trên mặt phẳng toạ độ. Hàm số cho bằng bảng này có 7 cặp giá trị nên đồ thị gồm đúng <b>7 điểm</b> (không nối các điểm lại, vì bảng không cho giá trị ở giữa). Mỗi giá trị của x chỉ ứng với <b>một</b> giá trị của y.` : `M có <b>hoành độ ${fm(S.px)}</b> (đọc trên trục Ox) và <b>tung độ ${fm(S.py)}</b> (đọc trên trục Oy), viết <b>M(${fm(S.px)}; ${fm(S.py)})</b>: hoành độ luôn viết trước. Điểm M ${where(S.px, S.py)}.`,
    btns: () => S.k ? [[S.n < TB.length ? '▶ Chấm điểm tiếp theo' : '✔ Đã đủ 7 điểm', () => { S.n = Math.min(TB.length, S.n + 1); }, 'pri'], ['↺ Xóa các điểm', () => { S.n = 0; }]] : [['🎲 Điểm khác', rnd, 'pri']],
    top: () => S.k ? `Đã chấm ${S.n}/7 điểm` : S.show ? `M(${fm(S.px)}; ${fm(S.py)})` : 'M(? ; ?)',
    draw() { const P2 = axes(x, 400, 300, 56, -6, 6, -4, 4), L = 830;
      if (!S.k) { const m = P2(S.px, S.py); sg(x, m, P2(S.px, 0), C.y, 3, [9, 9]); sg(x, m, P2(0, S.py), C.y, 3, [9, 9]); dot(x, P2(S.px, 0), 8, C.y); dot(x, P2(0, S.py), 8, C.y); dot(x, m, 14, C.r); tx(x, S.show ? `M(${fm(S.px)}; ${fm(S.py)})` : 'M', m[0] + 18, m[1] - 28, 30, C.w, 'left', 800);
        tx(x, 'Hoành độ: đọc trên trục Ox', L, 170, 30, C.d, 'left'); tx(x, 'Tung độ: đọc trên trục Oy', L, 230, 30, C.d, 'left'); tx(x, S.show ? `M(${fm(S.px)}; ${fm(S.py)})` : 'M( ? ; ? )', L, 330, 50, C.y, 'left', 800); }
      else { TB.slice(0, S.n).forEach((q, i) => { const m = P2(q[0], q[1]), last = i === S.n - 1; if (last) { sg(x, m, P2(q[0], 0), C.y, 3, [9, 9]); sg(x, m, P2(0, q[1]), C.y, 3, [9, 9]); } dot(x, m, last ? 14 : 11, last ? C.y : C.b); });
        const cw = 64, X = L - 10, Y = 200; tx(x, 'Bảng giá trị', X, Y - 50, 30, C.d, 'left'); ['x', 'y'].forEach((s, r) => { rc(x, X, Y + r * 64, cw, 64, 'rgba(255,255,255,.12)', C.d, 2); tx(x, s, X + cw / 2, Y + r * 64 + 32, 30, C.w, 'center', 800); });
        TB.forEach((q, i) => [0, 1].forEach(r => { const on = i === S.n - 1; rc(x, X + (i + 1) * cw, Y + r * 64, cw, 64, on ? C.y : i < S.n ? 'rgba(111,182,255,.3)' : null, C.d, 2); tx(x, fm(q[r]), X + (i + 1.5) * cw, Y + r * 64 + 32, 28, on ? C.k : C.w); })); if (S.n) { const q = TB[S.n - 1]; tx(x, `Điểm (${fm(q[0])}; ${fm(q[1])})`, X, Y + 190, 36, C.y, 'left', 800); } } },
    p: 'Mặt phẳng toạ độ Oxy có trục hoành Ox nằm ngang, trục tung Oy thẳng đứng, cắt nhau tại gốc toạ độ O. Mỗi điểm ứng với một cặp số (x; y) và ngược lại.',
    ans: 'Toạ độ viết theo thứ tự (hoành độ; tung độ).<br>Góc phần tư I: x > 0, y > 0; II: x < 0, y > 0; III: x < 0, y < 0; IV: x > 0, y < 0.<br>Đồ thị của hàm số cho bằng bảng 7 cột gồm 7 điểm rời nhau.' };
});

/* ---------- Hàm số bậc nhất y = ax + b ---------- */
sim('ham-so-bac-nhat', 'Hàm số bậc nhất', '📈', 'Đồ thị hàm số y = ax + b', 'Đổi hệ số a và b: đường thẳng dốc lên hay dốc xuống, cắt trục tung và trục hoành ở đâu, hệ số góc cho biết điều gì', E => {
  const { S, x } = E; Object.assign(S, { a: 1, b: 1 });
  return { tt: 'Hệ số a và b quyết định đường thẳng nằm thế nào?',
    q: () => 'Kéo a rồi kéo b và quan sát đường thẳng y = ax + b. <b>Dự đoán: đổi b thì đường thẳng thay đổi thế nào? Đổi a thì sao? Khi a < 0 đường thẳng đi lên hay đi xuống (nhìn từ trái sang phải)?</b>',
    c: () => { const a = S.a, b = S.b; return !a ? 'Khi a = 0 thì y = b với mọi x: đồ thị là đường thẳng song song (hoặc trùng) với trục Ox. Đây <b>không phải hàm số bậc nhất</b> vì hàm số bậc nhất cần a ≠ 0.' : `Đồ thị của ${eqn(a, b)} là <b>đường thẳng</b> cắt trục tung tại điểm có tung độ b = ${fm(b)} và cắt trục hoành tại x = −b/a = ${fm(-b / a, 2)}. <b>b</b> làm đường thẳng tịnh tiến lên xuống; <b>a là hệ số góc</b>: khi x tăng 1 đơn vị thì y thay đổi a = ${fm(a)} đơn vị. a > 0: đường thẳng đi lên, tạo với trục Ox góc nhọn; a < 0: đi xuống, tạo góc tù; |a| càng lớn đường thẳng càng dốc. Để vẽ chỉ cần xác định hai điểm, ví dụ (0; b) và (−b/a; 0).`; },
    extra: () => [E.sl('Hệ số a', -3, 3, 0.5, 'a'), E.sl('Hệ số b', -3, 3, 0.5, 'b')],
    top: () => eqn(S.a, S.b),
    draw() { const a = S.a, b = S.b, P2 = axes(x, 400, 300, 56, -6, 6, -4, 4), f = t => a * t + b, L = 840;
      clipLine(x, f, -6, 6, -4, 4, P2, C.y); if (a && Math.abs(f(1)) <= 4) { sg(x, P2(0, b), P2(1, b), C.g, 4, [8, 8]); sg(x, P2(1, b), P2(1, f(1)), C.g, 5); tx(x, '1', P2(0.5, b)[0], P2(0, b)[1] + (a > 0 ? 20 : -20), 22, C.g); tx(x, 'a', P2(1, 0)[0] + 18, P2(0, b + a / 2)[1], 26, C.g, 'left', 800); }
      dot(x, P2(0, b), 11, C.r); if (a && Math.abs(b / a) <= 6) dot(x, P2(-b / a, 0), 11, C.b);
      tx(x, eqn(a, b), L, 110, 48, C.y, 'left', 800); const cw = 76, Y = 200; ['x', 'y'].forEach((s, r) => { rc(x, L, Y + r * 60, cw, 60, 'rgba(255,255,255,.12)', C.d, 2); tx(x, s, L + cw / 2, Y + r * 60 + 30, 28, C.w, 'center', 800); });
      [-2, -1, 0, 1, 2].forEach((t, i) => [t, f(t)].forEach((v, r) => { rc(x, L + (i + 1) * cw, Y + r * 60, cw, 60, null, C.d, 2); tx(x, fm(v), L + (i + 1.5) * cw, Y + r * 60 + 30, 26, C.w); }));
      dot(x, [L + 12, 380], 10, C.r); tx(x, 'cắt trục tung tại (0; ' + fm(b) + ')', L + 34, 380, 26, C.w, 'left'); if (a) { dot(x, [L + 12, 430], 10, C.b); tx(x, 'cắt trục hoành tại (' + fm(-b / a, 2) + '; 0)', L + 34, 430, 26, C.w, 'left'); }
      tx(x, !a ? 'a = 0: không phải hàm số bậc nhất' : a > 0 ? 'a > 0: đường thẳng đi lên' : 'a < 0: đường thẳng đi xuống', L, 500, 28, a ? C.g : C.r, 'left'); },
    p: 'Hàm số bậc nhất là hàm số cho bởi công thức y = ax + b với a ≠ 0. Đồ thị của nó là một đường thẳng; a gọi là hệ số góc của đường thẳng.',
    ans: 'y = x + 1: cắt Oy tại (0; 1), cắt Ox tại (−1; 0).<br>b thay đổi: đường thẳng tịnh tiến theo phương thẳng đứng. a thay đổi: đường thẳng quay quanh điểm (0; b).' };
});

/* ---------- Hai đường thẳng: song song, cắt nhau ---------- */
sim('hai-duong-thang', 'Hàm số bậc nhất', '✖️', 'Hai đường thẳng song song, cắt nhau', 'So sánh hệ số góc của hai đường thẳng để biết chúng song song, trùng nhau hay cắt nhau và cắt tại điểm nào', E => {
  const { S, x } = E; Object.assign(S, { a: 2, b: -1 });
  const st = () => S.a === 1 ? (S.b === 1 ? 'Hai đường thẳng trùng nhau' : 'Hai đường thẳng song song') : 'Hai đường thẳng cắt nhau';
  return { tt: 'Nhìn hệ số có biết hai đường thẳng song song hay cắt nhau không?',
    q: () => 'Đường thẳng xanh d: y = x + 1 cố định. Kéo a′ và b′ để đổi đường thẳng vàng d′: y = a′x + b′. <b>Dự đoán: với những giá trị nào của a′ và b′ thì d′ song song với d? Khi nào hai đường thẳng cắt nhau?</b>',
    c: () => { const a = S.a, b = S.b, x0 = (b - 1) / (1 - a); return 'Hai đường thẳng y = ax + b và y = a′x + b′ (a, a′ ≠ 0): <b>song song</b> khi a = a′ và b ≠ b′; <b>trùng nhau</b> khi a = a′ và b = b′; <b>cắt nhau</b> khi a ≠ a′. ' + (a === 1 ? `Ở đây a′ = 1 = a nên ${st().toLowerCase()}.` : `Ở đây a′ = ${fm(a)} ≠ 1 nên hai đường thẳng cắt nhau; hoành độ giao điểm là nghiệm của x + 1 = ${eqn(a, b).slice(4)}, tức x = ${fm(x0, 2)}, suy ra giao điểm (${fm(x0, 2)}; ${fm(x0 + 1, 2)}).`); },
    extra: () => [E.sl('Hệ số góc a′', -2, 3, 0.5, 'a'), E.sl('Hệ số b′', -3, 3, 1, 'b')],
    top: st,
    draw() { const a = S.a, b = S.b, P2 = axes(x, 400, 300, 56, -6, 6, -4, 4), L = 840; clipLine(x, t => t + 1, -6, 6, -4, 4, P2, C.b); clipLine(x, t => a * t + b, -6, 6, -4, 4, P2, C.y, a === 1 && b === 1 ? 3 : 6);
      if (a !== 1) { const x0 = (b - 1) / (1 - a); if (Math.abs(x0) <= 6 && Math.abs(x0 + 1) <= 4) dot(x, P2(x0, x0 + 1), 13, C.r); }
      tx(x, 'd:  y = x + 1', L, 130, 40, C.b, 'left', 800); tx(x, 'd′: ' + eqn(a, b), L, 200, 40, C.y, 'left', 800); tx(x, 'a = 1 ;  a′ = ' + fm(a), L, 300, 32, C.w, 'left'); tx(x, 'b = 1 ;  b′ = ' + fm(b), L, 350, 32, C.w, 'left'); tx(x, st(), L, 450, 34, a === 1 ? C.g : C.r, 'left', 800); },
    p: 'Hệ số góc cho biết độ dốc của đường thẳng. Hai đường thẳng có cùng độ dốc thì không bao giờ gặp nhau (trừ khi trùng nhau); khác độ dốc thì chắc chắn cắt nhau tại một điểm.',
    ans: 'd′ song song d khi a′ = 1 và b′ ≠ 1; trùng d khi a′ = 1, b′ = 1; cắt d khi a′ ≠ 1.<br>Với a′ = 2, b′ = −1: giao điểm (2; 3).' };
});

})();
