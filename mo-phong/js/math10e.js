/* Toán 10 – Phương pháp toạ độ trong mặt phẳng; Ba đường conic */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc, arc, axes } = Lab.km, { sim, circ, arrow, plot, lin, lineIn, vl } = Lab.km10;
const LD = 'Phương pháp toạ độ trong mặt phẳng', LC = 'Ba đường conic', D = Math.PI / 180;
const X0 = -8, X1 = 8, Y0 = -5, Y1 = 5, U = 46, OX = 420, OY = 290, AX = x => axes(x, OX, OY, U, X0, X1, Y0, Y1);
const eq0 = (a, b, c) => `${lin(a, b)}${c ? (c < 0 ? ' − ' : ' + ') + fm(Math.abs(c)) : ''} = 0`;
const drawLine = (x, P2, a, b, c, col, lw = 6, dash) => { const l = lineIn(a, b, -c, X0, X1, Y0, Y1); if (l) sg(x, P2(l[0][0], l[0][1]), P2(l[1][0], l[1][1]), col, lw, dash); };
const sq = (v, n) => v ? `(${n} ${v < 0 ? '+ ' + -v : '− ' + v})²` : n + '²', kt = v => (Math.abs(v) === 1 ? '' : fm(Math.abs(v))) + 't';
const pt = (x, y) => `(${fm(x, 2)}; ${fm(y, 2)})`;

/* ---------- Toạ độ của vectơ ---------- */
sim('toa-do-vecto', LD, '🧭', 'Toạ độ của vectơ', 'Vectơ AB trong mặt phẳng toạ độ: đi ngang bao nhiêu, đi dọc bao nhiêu chính là hai toạ độ của nó; độ dài tính bằng định lí Pythagore', E => {
  const { S, x } = E; Object.assign(S, { xa: -3, ya: -1, xb: 3, yb: 3, on: 0 });
  return { tt: () => `Vectơ AB có toạ độ và độ dài bao nhiêu?`,
    q: () => `Cho A${pt(S.xa, S.ya)} và B${pt(S.xb, S.yb)}. <b>Dự đoán: để đi từ A đến B phải sang ngang bao nhiêu, lên xuống bao nhiêu? Toạ độ của vectơ AB tính từ toạ độ của A và B thế nào? Độ dài AB bằng bao nhiêu?</b>`,
    c: () => { const u = S.xb - S.xa, v = S.yb - S.ya; return `Từ A đến B: sang ngang ${fm(u)}, theo chiều dọc ${fm(v)}. Vậy <b>vectơ AB = (x_B − x_A; y_B − y_A) = (${fm(u)}; ${fm(v)})</b>, nghĩa là AB = ${fm(u)}·i + ${fm(v)}·j với i, j là hai vectơ đơn vị trên hai trục. Độ dài: |AB| = √(${fm(u)}² + ${fm(v)}²) = √${fm(u * u + v * v)} ≈ <b>${fm(Math.hypot(u, v), 2)}</b>. Trung điểm của AB: ${pt((S.xa + S.xb) / 2, (S.ya + S.yb) / 2)}. Tích vô hướng theo toạ độ: a · b = a₁b₁ + a₂b₂.`; },
    btns: () => [[S.on ? '🙈 Ẩn hai thành phần' : '📐 Tách thành ngang và dọc', () => { S.on = 1 - S.on; }, 'pri']],
    extra: () => [E.sl('Hoành độ A', -7, 7, 1, 'xa', v => String(v)), E.sl('Tung độ A', -4, 4, 1, 'ya', v => String(v)), E.sl('Hoành độ B', -7, 7, 1, 'xb', v => String(v)), E.sl('Tung độ B', -4, 4, 1, 'yb', v => String(v))],
    top: () => `A${pt(S.xa, S.ya)}, B${pt(S.xb, S.yb)}` + (S.on || S.show ? ` · AB = (${fm(S.xb - S.xa)}; ${fm(S.yb - S.ya)})` : ''),
    draw() { const P2 = AX(x), A = P2(S.xa, S.ya), B = P2(S.xb, S.yb), K = P2(S.xb, S.ya), on = S.on || S.show, u = S.xb - S.xa, v = S.yb - S.ya;
      if (on) { if (u) arrow(x, A, K, C.b, 5, 18); if (v) arrow(x, K, B, C.r, 5, 18); if (u) tx(x, fm(u), (A[0] + K[0]) / 2, A[1] + (v >= 0 ? 24 : -24), 26, C.b, 'center', 800); if (v) tx(x, fm(v), K[0] + (u >= 0 ? 26 : -26), (K[1] + B[1]) / 2, 26, C.r, 'center', 800); }
      arrow(x, A, B, C.y, 7, 24); dot(x, A, 8, C.w); dot(x, B, 8, C.w); tx(x, 'A', A[0] - 22, A[1] + (v >= 0 ? 20 : -20), 28, C.w, 'center', 800); tx(x, 'B', B[0] + 22, B[1] - (v >= 0 ? 20 : -20), 28, C.w, 'center', 800);
      const L = 880; tx(x, 'A' + pt(S.xa, S.ya), L, 100, 28, C.w, 'left', 700); tx(x, 'B' + pt(S.xb, S.yb), L, 140, 28, C.w, 'left', 700); vl(x, 'AB', L + 28, 232, 32, C.y); tx(x, '= ' + (on ? `(${fm(u)}; ${fm(v)})` : '( ? ; ? )'), L + 70, 232, 32, C.y, 'left', 800);
      tx(x, '|AB| = ' + (on ? `√${fm(u * u + v * v)} ≈ ${fm(Math.hypot(u, v), 2)}` : '?'), L, 310, 30, C.w, 'left', 800); },
    p: 'Nếu A(x_A; y_A), B(x_B; y_B) thì vectơ AB = (x_B − x_A; y_B − y_A) và AB = √((x_B − x_A)² + (y_B − y_A)²). Với a = (a₁; a₂), b = (b₁; b₂): a ± b = (a₁ ± b₁; a₂ ± b₂), ka = (ka₁; ka₂), a · b = a₁b₁ + a₂b₂.',
    ans: 'A(−3; −1), B(3; 3): AB = (6; 4), |AB| = √52 ≈ 7,21.' };
});

/* ---------- Phương trình tham số và tổng quát của đường thẳng ---------- */
sim('phuong-trinh-duong-thang', LD, '📏', 'Phương trình đường thẳng', 'Từ điểm M₀ đi theo vectơ chỉ phương u một số lần t: điểm M vạch nên đường thẳng (phương trình tham số). Vectơ pháp tuyến vuông góc với u cho phương trình tổng quát', E => {
  const { S, x } = E; Object.assign(S, { u1: 2, u2: 1, t: 1.5, nv: 0 }); const M0 = [-2, -1], ok = () => S.u1 || S.u2;
  return { tt: 'Điểm M = M₀ + t·u chạy trên đường nào?',
    q: () => `Cho điểm M₀(−2; −1) và vectơ u = (${S.u1}; ${S.u2}). Với mỗi số t, lấy điểm M sao cho vectơ M₀M = t·u. <b>Dự đoán: khi t thay đổi, M vạch nên hình gì? Toạ độ của M viết theo t thế nào? Một vectơ vuông góc với u giúp viết phương trình ra sao?</b>`,
    c: () => { if (!ok()) return 'Vectơ chỉ phương phải khác vectơ-không.'; const a = S.u2, b = -S.u1, c = -(a * M0[0] + b * M0[1]); return `M chạy trên <b>đường thẳng</b> qua M₀ và song song với giá của u. <b>Phương trình tham số</b>: x = −2 + ${fm(S.u1)}t; y = −1 + ${fm(S.u2)}t; u gọi là <b>vectơ chỉ phương</b>. Với t = ${fm(S.t)}: M${pt(M0[0] + S.t * S.u1, M0[1] + S.t * S.u2)}. Vectơ n = (${fm(a)}; ${fm(b)}) vuông góc với u (vì n · u = 0) là <b>vectơ pháp tuyến</b>. M(x; y) thuộc đường thẳng ⇔ n · M₀M = 0 ⇔ ${fm(a)}(x + 2) ${b < 0 ? '− ' + fm(-b) : '+ ' + fm(b)}(y + 1) = 0 ⇔ <b>${eq0(a, b, c)}</b> (phương trình tổng quát).${S.u1 ? ` Hệ số góc k = ${fm(S.u2 / S.u1, 2)}: đây chính là đồ thị hàm số bậc nhất y = kx + m.` : ' Đường thẳng đứng này không là đồ thị của hàm số bậc nhất.'}`; },
    btns: () => [[S.nv ? '🙈 Ẩn vectơ pháp tuyến' : '⊥ Hiện vectơ pháp tuyến', () => { S.nv = 1 - S.nv; }, 'pri']],
    extra: () => [E.sl('Tham số t', -3, 3, 0.25, 't', v => fm(v, 2)), E.sl('u: hoành độ', -3, 3, 1, 'u1', v => String(v)), E.sl('u: tung độ', -3, 3, 1, 'u2', v => String(v))],
    top: () => `u = (${S.u1}; ${S.u2}) · t = ${fm(S.t, 2)} · M${pt(M0[0] + S.t * S.u1, M0[1] + S.t * S.u2)}`,
    draw() { const P2 = AX(x), a = S.u2, b = -S.u1, c = -(a * M0[0] + b * M0[1]), nv = S.nv || S.show, M = [M0[0] + S.t * S.u1, M0[1] + S.t * S.u2]; if (ok()) drawLine(x, P2, a, b, c, C.d, 4);
      if (ok()) for (let k = -3; k <= 3; k++) { const q = [M0[0] + k * S.u1, M0[1] + k * S.u2]; if (q[0] >= X0 && q[0] <= X1 && q[1] >= Y0 && q[1] <= Y1) { dot(x, P2(q[0], q[1]), 5, C.d); tx(x, 't=' + k, P2(q[0], q[1])[0] + 4, P2(q[0], q[1])[1] + 24, 18, C.d); } }
      arrow(x, P2(M0[0], M0[1]), P2(M0[0] + S.u1, M0[1] + S.u2), C.y, 7, 22); if (nv && ok()) { arrow(x, P2(M0[0], M0[1]), P2(M0[0] + a, M0[1] + b), C.p, 6, 20); const q = P2(M0[0] + a, M0[1] + b); vl(x, 'n', q[0] + 20, q[1] + 6, 28, C.p); }
      dot(x, P2(M0[0], M0[1]), 9, C.w); tx(x, 'M₀', P2(M0[0], M0[1])[0] - 30, P2(M0[0], M0[1])[1] - 18, 26, C.w, 'center', 800); if (M[0] >= X0 && M[0] <= X1 && M[1] >= Y0 && M[1] <= Y1) { dot(x, P2(M[0], M[1]), 10, C.r); tx(x, 'M', P2(M[0], M[1])[0] + 4, P2(M[0], M[1])[1] - 26, 28, C.r, 'center', 800); }
      const L = 880; vl(x, 'u', L + 12, 100, 30, C.y); tx(x, `= (${S.u1}; ${S.u2})`, L + 36, 100, 28, C.y, 'left', 800); tx(x, `x = −2 ${S.u1 < 0 ? '−' : '+'} ${kt(S.u1)}`, L, 170, 30, C.w, 'left', 800); tx(x, `y = −1 ${S.u2 < 0 ? '−' : '+'} ${kt(S.u2)}`, L, 212, 30, C.w, 'left', 800);
      tx(x, `t = ${fm(S.t, 2)}: M${pt(M[0], M[1])}`, L, 280, 28, C.r, 'left', 800); if (nv && ok()) { vl(x, 'n', L + 12, 360, 30, C.p); tx(x, `= (${fm(a)}; ${fm(b)})`, L + 36, 360, 28, C.p, 'left', 800); tx(x, eq0(a, b, c), L, 420, 32, C.p, 'left', 800); } },
    p: 'Đường thẳng qua M₀(x₀; y₀) có vectơ chỉ phương u = (u₁; u₂): x = x₀ + u₁t, y = y₀ + u₂t. Nếu có vectơ pháp tuyến n = (a; b) thì phương trình tổng quát là a(x − x₀) + b(y − y₀) = 0. Đường thẳng qua hai điểm A, B nhận AB làm vectơ chỉ phương.',
    ans: 'M₀(−2; −1), u = (2; 1): x = −2 + 2t, y = −1 + t; n = (1; −2); phương trình tổng quát x − 2y = 0.' };
});

/* ---------- Vị trí tương đối và góc giữa hai đường thẳng ---------- */
sim('hai-duong-thang-goc', LD, '✖️', 'Vị trí và góc giữa hai đường thẳng', 'Hai đường thẳng với hai vectơ pháp tuyến: cùng phương thì song song hoặc trùng nhau, không cùng phương thì cắt nhau; góc giữa hai đường tính từ góc giữa hai vectơ pháp tuyến', E => {
  const { S, x } = E; Object.assign(S, { a: 2, b: 1, c: -3, on: 0 }); const A1 = 1, B1 = -2, C1 = 2;
  return { tt: 'Hai đường thẳng cắt nhau, song song hay trùng nhau?',
    chips: () => [['Cắt nhau', [2, 1, -3]], ['Vuông góc', [2, 1, 1]], ['Song song', [1, -2, -4]], ['Trùng nhau', [-2, 4, -4]]].map(([n, v], i) => [n, () => { [S.a, S.b, S.c] = v; S.show = false; }, S.a === v[0] && S.b === v[1] && S.c === v[2] ? 'on' : '']),
    q: () => `d₁: ${eq0(A1, B1, C1)} và d₂: ${eq0(S.a, S.b, S.c)}. <b>Dự đoán: chỉ nhìn các hệ số, hai đường thẳng cắt nhau, song song hay trùng nhau? Nếu cắt nhau thì góc giữa chúng bao nhiêu độ?</b>`,
    c: () => { const a = S.a, b = S.b, c = S.c, det = A1 * b - a * B1; if (!a && !b) return 'Khi a = b = 0 thì không còn là phương trình đường thẳng.'; if (!det) { const same = A1 * c === a * C1 && B1 * c === b * C1; return `Hai vectơ pháp tuyến n₁ = (1; −2) và n₂ = (${a}; ${b}) <b>cùng phương</b> (1 · ${b} − (${a}) · (−2) = 0). ${same ? 'Hai phương trình tương đương nhau nên d₁ và d₂ <b>trùng nhau</b>.' : 'Hệ hai phương trình vô nghiệm nên d₁ <b>song song</b> với d₂.'} Góc giữa hai đường thẳng bằng 0°.`; }
      const xi = (B1 * c - b * C1) / det, yi = (a * C1 - A1 * c) / det, cs = Math.abs(A1 * a + B1 * b) / (Math.hypot(A1, B1) * Math.hypot(a, b)); return `n₁ = (1; −2) và n₂ = (${a}; ${b}) <b>không cùng phương</b> nên hai đường thẳng <b>cắt nhau</b> tại ${pt(xi, yi)} (nghiệm của hệ hai phương trình). Góc φ giữa hai đường: cos φ = |n₁ · n₂| / (|n₁| · |n₂|) = ${fm(Math.abs(A1 * a + B1 * b))} / (√5 · √${a * a + b * b}) ≈ ${fm(cs, 3)}, nên <b>φ ≈ ${fm(Math.acos(Math.min(1, cs)) / D, 1)}°</b>.${cs < 1e-9 ? ' n₁ · n₂ = 0: hai đường thẳng <b>vuông góc</b>.' : ''} Góc giữa hai đường thẳng luôn lấy từ 0° đến 90°, nên có dấu giá trị tuyệt đối.`; },
    btns: () => [[S.on ? '🙈 Ẩn vectơ pháp tuyến' : '⊥ Vẽ hai vectơ pháp tuyến', () => { S.on = 1 - S.on; }, 'pri']],
    extra: () => [E.sl('d₂: hệ số a', -3, 3, 1, 'a', v => String(v)), E.sl('d₂: hệ số b', -4, 4, 1, 'b', v => String(v)), E.sl('d₂: hệ số c', -5, 5, 1, 'c', v => String(v))],
    top: () => { const det = A1 * S.b - S.a * B1; return `d₁: ${eq0(A1, B1, C1)} · d₂: ${eq0(S.a, S.b, S.c)}` + (S.show ? (det ? ' · cắt nhau' : ' · n₁, n₂ cùng phương') : ''); },
    draw() { const P2 = AX(x), a = S.a, b = S.b, c = S.c, det = A1 * b - a * B1, on = S.on || S.show; drawLine(x, P2, A1, B1, C1, C.y, 6); if (a || b) drawLine(x, P2, a, b, c, C.b, 6, det ? undefined : [16, 10]);
      if (det && (a || b)) { const xi = (B1 * c - b * C1) / det, yi = (a * C1 - A1 * c) / det; if (xi > X0 && xi < X1 && yi > Y0 && yi < Y1) { const I = P2(xi, yi); if (on) { arrow(x, I, P2(xi + A1, yi + B1), C.y, 4, 16); arrow(x, I, P2(xi + a, yi + b), C.b, 4, 16); vl(x, 'n₁', P2(xi + A1, yi + B1)[0] + 26, P2(xi + A1, yi + B1)[1] + 10, 24, C.y); vl(x, 'n₂', P2(xi + a, yi + b)[0] + 26, P2(xi + a, yi + b)[1] - 6, 24, C.b); } dot(x, I, 9, C.r); } }
      else if (on && (a || b)) { arrow(x, P2(-2, 0), P2(-2 + A1, B1), C.y, 4, 16); const k = -c / (a * a + b * b); arrow(x, P2(a * k, b * k), P2(a * k + a, b * k + b), C.b, 4, 16); }
      const L = 880; tx(x, 'd₁: ' + eq0(A1, B1, C1), L, 100, 28, C.y, 'left', 800); tx(x, 'd₂: ' + eq0(a, b, c), L, 142, 28, C.b, 'left', 800); if (on) { tx(x, 'n₁ = (1; −2)', L, 220, 26, C.y, 'left', 700); tx(x, `n₂ = (${a}; ${b})`, L, 258, 26, C.b, 'left', 700); tx(x, `n₁ · n₂ = ${A1 * a + B1 * b}`, L, 296, 26, C.w, 'left', 700); }
      if (S.show && (a || b)) { const cs = Math.abs(A1 * a + B1 * b) / (Math.hypot(A1, B1) * Math.hypot(a, b)); tx(x, det ? `Cắt nhau, góc ≈ ${fm(Math.acos(Math.min(1, cs)) / D, 1)}°` : (A1 * c === a * C1 && B1 * c === b * C1 ? 'Trùng nhau' : 'Song song'), L, 380, 32, C.r, 'left', 800); } },
    p: 'Hai đường thẳng có vectơ pháp tuyến n₁, n₂: nếu n₁, n₂ không cùng phương thì cắt nhau; nếu cùng phương thì song song hoặc trùng nhau. cos φ = |n₁ · n₂| / (|n₁| · |n₂|). Hai đường thẳng vuông góc ⇔ n₁ · n₂ = 0.',
    ans: 'x − 2y + 2 = 0 và 2x + y − 3 = 0: n₁ · n₂ = 2 − 2 = 0 nên vuông góc, cắt nhau tại (0,8; 1,4).' };
});

/* ---------- Khoảng cách từ một điểm đến một đường thẳng ---------- */
sim('khoang-cach-diem-duong-thang', LD, '📍', 'Khoảng cách từ điểm đến đường thẳng', 'Từ điểm M kẻ đường vuông góc xuống đường thẳng: độ dài MH là khoảng cách ngắn nhất. So sánh số đo được với công thức tính theo hệ số', E => {
  const { S, x } = E; Object.assign(S, { a: 3, b: 4, c: -5, mx: 4, my: 3, on: 0 });
  const cal = () => { const n2 = S.a * S.a + S.b * S.b, v = S.a * S.mx + S.b * S.my + S.c; return { n2, v, dist: Math.abs(v) / Math.sqrt(n2), H: [S.mx - S.a * v / n2, S.my - S.b * v / n2] }; };
  return { tt: () => `Điểm M${pt(S.mx, S.my)} cách đường thẳng bao xa?`,
    q: () => `Cho đường thẳng Δ: ${eq0(S.a, S.b, S.c)} và điểm M${pt(S.mx, S.my)}. <b>Dự đoán: trong các đoạn nối M với một điểm trên Δ, đoạn nào ngắn nhất? Thay toạ độ của M vào vế trái phương trình thì được số gì, liên quan thế nào đến khoảng cách?</b>`,
    c: () => { if (!S.a && !S.b) return 'Khi a = b = 0 thì không còn là phương trình đường thẳng.'; const r = cal(); return `Đoạn ngắn nhất là đoạn vuông góc MH, với H${pt(r.H[0], r.H[1])}. Thay toạ độ M vào vế trái: ${fm(S.a)} · ${fm(S.mx)} + ${fm(S.b)} · ${fm(S.my)} ${S.c < 0 ? '−' : '+'} ${fm(Math.abs(S.c))} = ${fm(r.v)}. Chia giá trị tuyệt đối cho độ dài vectơ pháp tuyến √(${S.a * S.a} + ${S.b * S.b}) = ${fm(Math.sqrt(r.n2), 2)}: <b>d(M, Δ) = |${fm(r.v)}| / ${fm(Math.sqrt(r.n2), 2)} ≈ ${fm(r.dist, 2)}</b>. ${r.v === 0 ? 'Kết quả bằng 0 vì M nằm trên Δ.' : 'Dấu của số ' + fm(r.v) + ' cho biết M nằm ở phía nào của Δ.'}`; },
    btns: () => [[S.on ? '🙈 Ẩn đường vuông góc' : '⊥ Kẻ MH vuông góc với Δ', () => { S.on = 1 - S.on; }, 'pri']],
    extra: () => [E.sl('Điểm M: hoành độ', -7, 7, 1, 'mx', v => String(v)), E.sl('Điểm M: tung độ', -4, 4, 1, 'my', v => String(v)), E.sl('Hệ số a', -4, 4, 1, 'a', v => String(v)), E.sl('Hệ số b', -4, 4, 1, 'b', v => String(v))],
    top: () => `Δ: ${eq0(S.a, S.b, S.c)} · M${pt(S.mx, S.my)}` + ((S.on || S.show) && (S.a || S.b) ? ` · d ≈ ${fm(cal().dist, 2)}` : ''),
    draw() { const P2 = AX(x), on = S.on || S.show, M = P2(S.mx, S.my); if (S.a || S.b) { drawLine(x, P2, S.a, S.b, S.c, C.y, 6); const r = cal(), H = P2(r.H[0], r.H[1]); if (on) { sg(x, M, H, C.r, 5); dot(x, H, 8, C.r); tx(x, 'H', H[0] - 20, H[1] + 22, 26, C.r, 'center', 800); tx(x, fm(r.dist, 2), (M[0] + H[0]) / 2 + 34, (M[1] + H[1]) / 2, 26, C.r, 'center', 800); } }
      dot(x, M, 10, C.w); tx(x, 'M', M[0] + 22, M[1] - 20, 28, C.w, 'center', 800); const L = 880, r = cal(); tx(x, 'Δ: ' + eq0(S.a, S.b, S.c), L, 100, 30, C.y, 'left', 800); tx(x, 'M' + pt(S.mx, S.my), L, 150, 28, C.w, 'left', 700);
      if (on && (S.a || S.b)) { tx(x, `Thay M vào vế trái: ${fm(r.v)}`, L, 230, 26, C.w, 'left', 700); tx(x, `√(a² + b²) = ${fm(Math.sqrt(r.n2), 2)}`, L, 270, 26, C.w, 'left', 700); tx(x, `d = ${fm(Math.abs(r.v))} : ${fm(Math.sqrt(r.n2), 2)} ≈ ${fm(r.dist, 2)}`, L, 340, 32, C.r, 'left', 800); } else tx(x, 'd(M, Δ) = ?', L, 300, 34, C.r, 'left', 800); },
    p: 'Khoảng cách từ M(x₀; y₀) đến đường thẳng Δ: ax + by + c = 0 là d(M, Δ) = |ax₀ + by₀ + c| / √(a² + b²).',
    ans: 'Δ: 3x + 4y − 5 = 0, M(4; 3): d = |12 + 12 − 5| / 5 = 19/5 = 3,8.' };
});

/* ---------- Phương trình đường tròn và tiếp tuyến ---------- */
sim('duong-tron-tiep-tuyen', LD, '⭕', 'Đường tròn và tiếp tuyến', 'Đường tròn tâm I bán kính R là tập hợp các điểm cách I một khoảng R. Cho tiếp điểm M chạy trên đường tròn: tiếp tuyến luôn vuông góc với bán kính IM', E => {
  const { S, x } = E; Object.assign(S, { a: 1, b: 0, R: 3, g: 50, tg: 0 });
  return { tt: 'Tiếp tuyến tại M có phương trình thế nào?',
    q: () => `Đường tròn (C) tâm I(${S.a}; ${S.b}), bán kính R = ${S.R}, điểm M trên (C). <b>Dự đoán: điểm (x; y) nằm trên (C) phải thoả hệ thức nào? Tiếp tuyến tại M nhận vectơ nào làm vectơ pháp tuyến?</b>`,
    c: () => { const mx = S.a + S.R * Math.cos(S.g * D), my = S.b + S.R * Math.sin(S.g * D); return `M(x; y) thuộc (C) ⇔ IM = R ⇔ <b>${sq(S.a, 'x')} + ${sq(S.b, 'y')} = ${S.R * S.R}</b>. Tiếp tuyến tại M${pt(mx, my)} vuông góc với bán kính IM nên nhận <b>vectơ IM = ${pt(mx - S.a, my - S.b)}</b> làm vectơ pháp tuyến: ${fm(mx - S.a, 2)}(x − ${fm(mx, 2)}) + ${fm(my - S.b, 2)}(y − ${fm(my, 2)}) = 0. Khoảng cách từ I đến tiếp tuyến đúng bằng R. Đường tròn qua ba điểm không thẳng hàng: tâm cách đều ba điểm, tìm bằng cách giải hệ IA = IB = IC.`; },
    btns: () => [[S.tg ? '🙈 Ẩn tiếp tuyến' : '📏 Kẻ tiếp tuyến tại M', () => { S.tg = 1 - S.tg; }, 'pri']],
    extra: () => [E.sl('Vị trí của M trên đường tròn', 0, 360, 10, 'g', v => v + '°'), E.sl('Tâm I: hoành độ', -3, 3, 1, 'a', v => String(v)), E.sl('Tâm I: tung độ', -1, 1, 1, 'b', v => String(v)), E.sl('Bán kính R', 1, 3, 1, 'R', v => String(v))],
    top: () => `(C): tâm I(${S.a}; ${S.b}), R = ${S.R} · M${pt(S.a + S.R * Math.cos(S.g * D), S.b + S.R * Math.sin(S.g * D))}`,
    draw() { const P2 = AX(x), I = P2(S.a, S.b), mx = S.a + S.R * Math.cos(S.g * D), my = S.b + S.R * Math.sin(S.g * D), M = P2(mx, my), tg = S.tg || S.show; circ(x, I, S.R * U, C.y, 6, 'rgba(255,216,74,.08)');
      if (tg) { const nx = mx - S.a, ny = my - S.b; drawLine(x, P2, nx, ny, -(nx * mx + ny * my), C.g, 5); const u = [(M[0] - I[0]) / (S.R * U), (M[1] - I[1]) / (S.R * U)], q = [M[0] - u[0] * 20, M[1] - u[1] * 20], w = [-u[1] * 20, u[0] * 20]; sg(x, q, [q[0] + w[0], q[1] + w[1]], C.w, 3); sg(x, [q[0] + w[0], q[1] + w[1]], [M[0] + w[0], M[1] + w[1]], C.w, 3); }
      sg(x, I, M, C.b, 5); dot(x, I, 8, C.w); dot(x, M, 10, C.r); tx(x, 'I', I[0] - 18, I[1] + 22, 28, C.w, 'center', 800); tx(x, 'M', M[0] + 24 * Math.cos(S.g * D), M[1] - 26 * Math.sin(S.g * D) - 6, 28, C.r, 'center', 800); tx(x, 'R', (I[0] + M[0]) / 2 + 14, (I[1] + M[1]) / 2 - 16, 24, C.b, 'center', 800);
      const L = 880; tx(x, `${sq(S.a, 'x')} + ${sq(S.b, 'y')} = ${S.R * S.R}`, L, 110, 30, C.y, 'left', 800); tx(x, 'M' + pt(mx, my), L, 180, 28, C.r, 'left', 700); tx(x, 'IM = R = ' + S.R, L, 220, 28, C.b, 'left', 700);
      if (tg) { tx(x, 'Tiếp tuyến ⊥ IM', L, 300, 28, C.g, 'left', 800); vl(x, 'IM', L + 26, 364, 28, C.g); tx(x, '= ' + pt(mx - S.a, my - S.b), L + 62, 364, 26, C.g, 'left', 700); tx(x, 'là vectơ pháp tuyến', L, 404, 22, C.d, 'left'); } },
    p: 'Đường tròn tâm I(a; b), bán kính R có phương trình (x − a)² + (y − b)² = R². Tiếp tuyến tại M₀(x₀; y₀) thuộc đường tròn: (x₀ − a)(x − x₀) + (y₀ − b)(y − y₀) = 0.',
    ans: 'Tâm I(1; 0), R = 3: (x − 1)² + y² = 9. Tại M(1; 3) (góc 90°) tiếp tuyến là y = 3.' };
});

sim('duong-tron-qua-ba-diem', LD, '🔺', 'Đường tròn qua ba điểm', 'Tâm đường tròn qua ba điểm A, B, C phải cách đều cả ba: nó là giao của hai đường trung trực. Kéo điểm C để thấy tâm và bán kính thay đổi, và điều gì xảy ra khi ba điểm thẳng hàng', E => {
  const { S, x } = E; Object.assign(S, { cx: 1, cy: 3, tt: 0 }); const A = [-3, -1], B = [3, -1];
  const cal = () => { const d = 2 * (A[0] * (B[1] - S.cy) + B[0] * (S.cy - A[1]) + S.cx * (A[1] - B[1])); if (Math.abs(d) < 1e-9) return null; const a2 = A[0] ** 2 + A[1] ** 2, b2 = B[0] ** 2 + B[1] ** 2, c2 = S.cx ** 2 + S.cy ** 2, ux = (a2 * (B[1] - S.cy) + b2 * (S.cy - A[1]) + c2 * (A[1] - B[1])) / d, uy = (a2 * (S.cx - B[0]) + b2 * (A[0] - S.cx) + c2 * (B[0] - A[0])) / d; return { ux, uy, R: Math.hypot(ux - A[0], uy - A[1]) }; };
  return { tt: 'Tâm đường tròn qua A, B, C nằm ở đâu?',
    q: () => `Cho A(−3; −1), B(3; −1) và C${pt(S.cx, S.cy)}. <b>Dự đoán: tâm I của đường tròn qua ba điểm phải thoả điều kiện gì? Dựng I bằng những đường nào? Có khi nào không có đường tròn nào qua cả ba điểm?</b>`,
    c: () => { const r = cal(); return r ? `Tâm I cách đều ba điểm: IA = IB = IC. IA = IB nghĩa là I thuộc trung trực của AB (đường x = 0); IB = IC nghĩa là I thuộc trung trực của BC. Giao điểm: <b>I${pt(r.ux, r.uy)}</b>, bán kính R = IA ≈ <b>${fm(r.R, 2)}</b>. Phương trình: x² + (y ${r.uy < 0 ? '+ ' + fm(-r.uy, 2) : '− ' + fm(r.uy, 2)})² = ${fm(r.R * r.R, 2)}${Math.abs(r.ux) > 1e-9 ? ' (với hoành độ tâm khác 0 thì thay x bởi x − ' + fm(r.ux, 2) + ')' : ''}. Bằng đại số: thay toạ độ ba điểm vào IA² = IB² = IC² để được hệ hai phương trình bậc nhất tìm tâm.` : 'Ba điểm A, B, C <b>thẳng hàng</b>: hai đường trung trực song song, không cắt nhau, nên không có đường tròn nào đi qua cả ba điểm.'; },
    btns: () => [[S.tt ? '🙈 Ẩn hai đường trung trực' : '📐 Dựng hai đường trung trực', () => { S.tt = 1 - S.tt; }, 'pri']],
    extra: () => [E.sl('Điểm C: hoành độ', -5, 5, 1, 'cx', v => String(v)), E.sl('Điểm C: tung độ', -4, 4, 1, 'cy', v => String(v))],
    top: () => { const r = cal(); return `C${pt(S.cx, S.cy)}` + (S.tt || S.show ? (r ? ` · I${pt(r.ux, r.uy)} · R ≈ ${fm(r.R, 2)}` : ' · ba điểm thẳng hàng') : ''); },
    draw() { const P2 = AX(x), r = cal(), on = S.tt || S.show, Cp = [S.cx, S.cy]; if (on) { drawLine(x, P2, 1, 0, 0, C.b, 3, [12, 8]); const mx = (B[0] + Cp[0]) / 2, my = (B[1] + Cp[1]) / 2, nx = Cp[0] - B[0], ny = Cp[1] - B[1]; if (nx || ny) drawLine(x, P2, nx, ny, -(nx * mx + ny * my), C.g, 3, [12, 8]); sg(x, P2(A[0], A[1]), P2(B[0], B[1]), C.d, 3); sg(x, P2(B[0], B[1]), P2(Cp[0], Cp[1]), C.d, 3); }
      if (r && (on || S.show)) { x.save(); x.beginPath(); x.rect(P2(X0, Y1)[0], P2(X0, Y1)[1], (X1 - X0) * U, (Y1 - Y0) * U); x.clip(); circ(x, P2(r.ux, r.uy), r.R * U, C.y, 5); x.restore(); if (r.uy > Y0 && r.uy < Y1 && r.ux > X0 && r.ux < X1) { dot(x, P2(r.ux, r.uy), 9, C.r); tx(x, 'I', P2(r.ux, r.uy)[0] + 20, P2(r.ux, r.uy)[1] - 18, 28, C.r, 'center', 800); } }
      [['A', A], ['B', B], ['C', Cp]].forEach(([n, q]) => { dot(x, P2(q[0], q[1]), 9, C.w); tx(x, n, P2(q[0], q[1])[0] + 20, P2(q[0], q[1])[1] + 22, 28, C.w, 'center', 800); });
      const L = 880; tx(x, 'A(−3; −1), B(3; −1)', L, 100, 26, C.w, 'left', 700); tx(x, 'C' + pt(S.cx, S.cy), L, 140, 26, C.w, 'left', 700); if (on) { tx(x, 'Trung trực của AB', L, 220, 24, C.b, 'left', 700); tx(x, 'Trung trực của BC', L, 256, 24, C.g, 'left', 700); tx(x, r ? 'I' + pt(r.ux, r.uy) : 'Không có tâm', L, 330, 32, C.r, 'left', 800); if (r) tx(x, 'R ≈ ' + fm(r.R, 2), L, 376, 30, C.y, 'left', 800); } else tx(x, 'I ( ? ; ? )', L, 300, 32, C.r, 'left', 800); },
    p: 'Qua ba điểm không thẳng hàng có đúng một đường tròn. Tâm I(a; b) thoả IA² = IB² = IC²; khai triển và trừ vế với vế được hệ hai phương trình bậc nhất hai ẩn a, b.',
    ans: 'A(−3; −1), B(3; −1), C(1; 3): I(0; 0), R = √10 ≈ 3,16; phương trình x² + y² = 10.' };
});

/* ---------- Elip ---------- */
sim('elip-hai-tieu-diem', LC, '🥚', 'Elip: sợi dây và hai chiếc đinh', 'Buộc sợi dây vào hai chiếc đinh F₁, F₂ rồi căng dây bằng đầu bút chì và vạch một vòng: tổng hai khoảng cách tới hai đinh luôn bằng chiều dài dây', E => {
  const { S, x } = E; Object.assign(S, { a: 5, c: 3, g: 60, ms: 0, tr: 0 }); const O = [440, 300], UU = 62, P = p => [O[0] + p[0] * UU, O[1] - p[1] * UU], cc = () => Math.min(S.c, S.a - 0.5);
  return { tt: 'MF₁ + MF₂ thay đổi thế nào khi M chạy trên elip?',
    q: () => `Hai chiếc đinh F₁, F₂ cách nhau ${fm(2 * cc())} (đơn vị), sợi dây dài ${2 * S.a} buộc hai đầu vào hai đinh. Căng dây bằng đầu bút M rồi di chuyển. <b>Dự đoán: M vạch nên hình gì? Tổng MF₁ + MF₂ có thay đổi không? Kéo hai đinh lại gần nhau thì hình thay đổi thế nào?</b>`,
    c: () => { const a = S.a, c = cc(), b = Math.sqrt(a * a - c * c); return `Dây luôn căng nên <b>MF₁ + MF₂ = ${2 * a}</b> không đổi (bằng chiều dài dây, 2a). Tập hợp các điểm như vậy là <b>elip</b> với hai <b>tiêu điểm</b> F₁(−${fm(c)}; 0), F₂(${fm(c)}; 0), tiêu cự 2c = ${fm(2 * c)}. Trong hệ trục có gốc ở giữa hai tiêu điểm: <b>x²/${fm(a * a)} + y²/${fm(b * b, 2)} = 1</b> với b² = a² − c² = ${fm(b * b, 2)}. Elip cắt trục hoành tại (±${a}; 0), trục tung tại (0; ±${fm(b, 2)}). Hai đinh càng gần nhau elip càng tròn; trùng nhau thì thành đường tròn. Quỹ đạo các hành tinh quanh Mặt Trời là elip, Mặt Trời ở một tiêu điểm.`; },
    btns: () => [[S.ms ? '🙈 Ẩn số đo' : '📏 Đo MF₁ và MF₂', () => { S.ms = 1 - S.ms; }, 'pri'], [S.tr ? '🙈 Ẩn đường đã vạch' : '✏️ Vạch cả đường', () => { S.tr = 1 - S.tr; }]],
    extra: () => [E.sl('Di chuyển đầu bút M', 0, 360, 5, 'g', v => v + '°'), E.sl('Nửa chiều dài dây a', 4, 6, 0.5, 'a', v => fm(v)), E.sl('Nửa khoảng cách hai đinh c', 0.5, 5, 0.5, 'c', () => fm(cc()))],
    top: () => { const a = S.a, c = cc(), b = Math.sqrt(a * a - c * c), m = [a * Math.cos(S.g * D), b * Math.sin(S.g * D)], d1 = Math.hypot(m[0] + c, m[1]), d2 = Math.hypot(m[0] - c, m[1]); return `2a = ${2 * a}, 2c = ${fm(2 * c)}` + (S.ms || S.show ? ` · MF₁ + MF₂ = ${fm(d1, 2)} + ${fm(d2, 2)} = ${fm(d1 + d2, 2)}` : ''); },
    draw() { const a = S.a, c = cc(), b = Math.sqrt(a * a - c * c), m = [a * Math.cos(S.g * D), b * Math.sin(S.g * D)], F1 = P([-c, 0]), F2 = P([c, 0]), M = P(m), ms = S.ms || S.show, tr = S.tr || S.show, d1 = Math.hypot(m[0] + c, m[1]), d2 = Math.hypot(m[0] - c, m[1]);
      sg(x, P([-6.6, 0]), P([6.6, 0]), C.grid, 3); sg(x, P([0, -4.3]), P([0, 4.3]), C.grid, 3); x.beginPath(); x.ellipse(O[0], O[1], a * UU, b * UU, 0, tr ? 0 : -S.g * D, tr ? 7 : 0, false); x.strokeStyle = C.y; x.lineWidth = 6; x.stroke(); if (!tr) { x.beginPath(); x.ellipse(O[0], O[1], a * UU, b * UU, 0, 0, 7); x.setLineDash([4, 12]); x.strokeStyle = 'rgba(255,216,74,.35)'; x.lineWidth = 3; x.stroke(); x.setLineDash([]); }
      sg(x, F1, M, C.b, 4); sg(x, F2, M, C.g, 4); dot(x, F1, 10, C.w); dot(x, F2, 10, C.w); dot(x, M, 10, C.r); tx(x, 'F₁', F1[0], F1[1] + 30, 26, C.w, 'center', 800); tx(x, 'F₂', F2[0], F2[1] + 30, 26, C.w, 'center', 800); tx(x, 'M', M[0] + 22 * Math.cos(S.g * D), M[1] - 24 * Math.sin(S.g * D) - 4, 28, C.r, 'center', 800);
      const L = 940; tx(x, `Dây dài 2a = ${2 * a}`, L, 100, 28, C.w, 'left', 700); tx(x, 'MF₁ = ' + (ms ? fm(d1, 2) : '?'), L, 180, 30, C.b, 'left', 800); tx(x, 'MF₂ = ' + (ms ? fm(d2, 2) : '?'), L, 224, 30, C.g, 'left', 800); tx(x, 'Tổng = ' + (ms ? fm(d1 + d2, 2) : '?'), L, 290, 36, C.r, 'left', 800);
      if (S.show) tx(x, `x²/${fm(a * a)} + y²/${fm(b * b, 2)} = 1`, L, 380, 30, C.y, 'left', 800); },
    p: 'Elip là tập hợp các điểm M sao cho MF₁ + MF₂ = 2a (2a > F₁F₂ = 2c). Phương trình chính tắc: x²/a² + y²/b² = 1 với b² = a² − c², a > b > 0.',
    ans: 'a = 5, c = 3: b = 4; elip x²/25 + y²/16 = 1; mọi điểm M trên elip có MF₁ + MF₂ = 10.' };
});

/* ---------- Hypebol ---------- */
sim('hypebol-hieu-khoang-cach', LC, '⏳', 'Hypebol: hiệu hai khoảng cách', 'Điểm M chạy trên hypebol: hai khoảng cách tới hai tiêu điểm đều thay đổi nhưng hiệu của chúng luôn có cùng một giá trị tuyệt đối', E => {
  const { S, x } = E; Object.assign(S, { a: 2, c: 4, my: 2, br: 1, ms: 0 }); const O = [440, 290], UU = 50, P = p => [O[0] + p[0] * UU, O[1] - p[1] * UU];
  const b2 = () => S.c * S.c - S.a * S.a, M = () => [S.br * S.a * Math.sqrt(1 + S.my * S.my / b2()), S.my];
  return { tt: '|MF₁ − MF₂| thay đổi thế nào khi M chạy trên hypebol?',
    chips: () => [['Nhánh phải', 1], ['Nhánh trái', -1]].map(([n, v]) => [n, () => { S.br = v; S.show = false; }, S.br === v ? 'on' : '']),
    q: () => `Hai tiêu điểm F₁(−${fm(S.c)}; 0), F₂(${fm(S.c)}; 0). Điểm M chạy trên đường cong màu vàng. <b>Dự đoán: MF₁ và MF₂ thay đổi thế nào? Đại lượng nào không đổi? Vì sao đường cong có hai nhánh tách rời?</b>`,
    c: () => { const m = M(), d1 = Math.hypot(m[0] + S.c, m[1]), d2 = Math.hypot(m[0] - S.c, m[1]); return `MF₁ ≈ ${fm(d1, 2)}, MF₂ ≈ ${fm(d2, 2)}: cả hai đều đổi, nhưng <b>|MF₁ − MF₂| = ${fm(Math.abs(d1 - d2), 2)} = 2a</b> không đổi. Tập hợp các điểm như vậy là <b>hypebol</b>. Nhánh phải gồm các điểm gần F₂ hơn (MF₁ − MF₂ = 2a), nhánh trái gồm các điểm gần F₁ hơn (MF₂ − MF₁ = 2a). Phương trình chính tắc: <b>x²/${fm(S.a * S.a)} − y²/${fm(b2(), 2)} = 1</b> với b² = c² − a² = ${fm(b2(), 2)}. Hypebol cắt trục hoành tại (±${fm(S.a)}; 0) và không cắt trục tung. Hệ thống định vị dùng hiệu thời gian nhận tín hiệu từ hai trạm chính là dùng hypebol.`; },
    btns: () => [[S.ms ? '🙈 Ẩn số đo' : '📏 Đo MF₁ và MF₂', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl('Di chuyển M (tung độ)', -4.5, 4.5, 0.25, 'my', () => ''), E.sl('a', 1, 3, 0.5, 'a', v => fm(v))],
    top: () => { const m = M(), d1 = Math.hypot(m[0] + S.c, m[1]), d2 = Math.hypot(m[0] - S.c, m[1]); return `a = ${fm(S.a)}, c = ${fm(S.c)}` + (S.ms || S.show ? ` · |MF₁ − MF₂| = |${fm(d1, 2)} − ${fm(d2, 2)}| = ${fm(Math.abs(d1 - d2), 2)}` : ''); },
    draw() { const a = S.a, bb = b2(), m = M(), Mp = P(m), F1 = P([-S.c, 0]), F2 = P([S.c, 0]), ms = S.ms || S.show, d1 = Math.hypot(m[0] + S.c, m[1]), d2 = Math.hypot(m[0] - S.c, m[1]); sg(x, P([-8, 0]), P([8, 0]), C.grid, 3); sg(x, P([0, -5.2]), P([0, 5.2]), C.grid, 3);
      [1, -1].forEach(s => { x.beginPath(); for (let i = 0; i <= 100; i++) { const y = -5 + i * 0.1, p = P([s * a * Math.sqrt(1 + y * y / bb), y]); if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); } x.strokeStyle = C.y; x.lineWidth = 6; x.stroke(); });
      sg(x, F1, Mp, C.b, 4); sg(x, F2, Mp, C.g, 4); dot(x, F1, 10, C.w); dot(x, F2, 10, C.w); dot(x, Mp, 10, C.r); tx(x, 'F₁', F1[0], F1[1] + 30, 26, C.w, 'center', 800); tx(x, 'F₂', F2[0], F2[1] + 30, 26, C.w, 'center', 800); tx(x, 'M', Mp[0] + S.br * 24, Mp[1] - 20, 28, C.r, 'center', 800);
      const L = 940; tx(x, `2a = ${fm(2 * a)}`, L, 100, 28, C.w, 'left', 700); tx(x, 'MF₁ = ' + (ms ? fm(d1, 2) : '?'), L, 180, 30, C.b, 'left', 800); tx(x, 'MF₂ = ' + (ms ? fm(d2, 2) : '?'), L, 224, 30, C.g, 'left', 800); tx(x, 'Hiệu = ' + (ms ? fm(Math.abs(d1 - d2), 2) : '?'), L, 290, 36, C.r, 'left', 800);
      if (S.show) tx(x, `x²/${fm(a * a)} − y²/${fm(bb, 2)} = 1`, L, 380, 30, C.y, 'left', 800); },
    p: 'Hypebol là tập hợp các điểm M sao cho |MF₁ − MF₂| = 2a (0 < 2a < F₁F₂ = 2c). Phương trình chính tắc: x²/a² − y²/b² = 1 với b² = c² − a².',
    ans: 'a = 2, c = 4: b² = 12; hypebol x²/4 − y²/12 = 1; mọi điểm M có |MF₁ − MF₂| = 4.' };
});

/* ---------- Parabol: tiêu điểm, đường chuẩn và tính chất quang học ---------- */
sim('parabol-tieu-diem-duong-chuan', LC, '📡', 'Parabol: tiêu điểm và đường chuẩn', 'Mỗi điểm trên parabol cách đều tiêu điểm F và đường chuẩn Δ. Chiếu chùm tia song song với trục vào gương parabol: mọi tia phản xạ đều đi qua F', E => {
  const { S, x } = E; Object.assign(S, { p: 3, my: 3, ms: 0, ry: 0 }); const V = [260, 290], UU = 50, P = p => [V[0] + p[0] * UU, V[1] - p[1] * UU];
  return { tt: 'Điểm M trên parabol cách F và cách đường chuẩn bao xa?',
    q: () => `Cho điểm F(${fm(S.p / 2)}; 0) và đường thẳng Δ: x = −${fm(S.p / 2)}. Điểm M chạy trên đường cong màu vàng, H là hình chiếu của M trên Δ. <b>Dự đoán: so sánh MF và MH. Chảo thu sóng, đèn pha có mặt cắt parabol để làm gì?</b>`,
    c: () => { const p = S.p, m = [S.my * S.my / (2 * p), S.my], d = m[0] + p / 2; return `MF = MH ≈ <b>${fm(d, 2)}</b> với mọi vị trí của M. <b>Parabol</b> là tập hợp các điểm cách đều <b>tiêu điểm</b> F và <b>đường chuẩn</b> Δ. Với F(p/2; 0), Δ: x = −p/2, phương trình chính tắc là <b>y² = 2px = ${fm(2 * p)}x</b> (p = ${fm(p)} là khoảng cách từ F đến Δ). Tính chất quang học: tia sáng song song với trục, gặp gương parabol thì phản xạ <b>đi qua F</b>. Vì thế chảo thu đặt đầu thu tại F để gom tín hiệu; đèn pha đặt bóng đèn tại F để có chùm sáng song song.`; },
    btns: () => [[S.ms ? '🙈 Ẩn số đo' : '📏 Đo MF và MH', () => { S.ms = 1 - S.ms; }, 'pri'], [S.ry ? '🙈 Tắt chùm tia' : '🔦 Chiếu chùm tia song song với trục', () => { S.ry = 1 - S.ry; }]],
    extra: () => [E.sl('Di chuyển M (tung độ)', -4.5, 4.5, 0.25, 'my', () => ''), E.sl('Tham số tiêu p', 2, 5, 0.5, 'p', v => fm(v))],
    top: () => { const d = S.my * S.my / (2 * S.p) + S.p / 2; return `y² = ${fm(2 * S.p)}x · F(${fm(S.p / 2)}; 0)` + (S.ms || S.show ? ` · MF = MH = ${fm(d, 2)}` : ''); },
    draw() { const p = S.p, m = [S.my * S.my / (2 * p), S.my], Mp = P(m), F = P([p / 2, 0]), H = P([-p / 2, S.my]), ms = S.ms || S.show, ry = S.ry || S.show, d = m[0] + p / 2; sg(x, P([-3.6, 0]), P([11.5, 0]), C.grid, 3); sg(x, P([0, -5.2]), P([0, 5.2]), C.grid, 3); sg(x, P([-p / 2, -5.2]), P([-p / 2, 5.2]), C.p, 4, [12, 8]); tx(x, 'Δ', P([-p / 2, 5])[0] - 20, P([-p / 2, 5])[1] + 6, 26, C.p, 'center', 800);
      if (ry) [-4, -2.5, -1, 1, 2.5, 4].forEach(y => { const q = P([y * y / (2 * p), y]); sg(x, [P([11.5, y])[0], q[1]], q, C.o, 3); sg(x, q, F, C.o, 3); });
      x.beginPath(); for (let i = 0; i <= 100; i++) { const y = -5 + i * 0.1, q = P([y * y / (2 * p), y]); if (i) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); } x.strokeStyle = C.y; x.lineWidth = 6; x.stroke();
      sg(x, Mp, F, C.b, 5); sg(x, Mp, H, C.g, 5); dot(x, F, 10, C.w); dot(x, H, 8, C.g); dot(x, Mp, 10, C.r); tx(x, 'F', F[0] + 4, F[1] + 30, 28, C.w, 'center', 800); tx(x, 'H', H[0] - 22, H[1], 26, C.g, 'center', 800); tx(x, 'M', Mp[0] + 8, Mp[1] + (S.my >= 0 ? -26 : 28), 28, C.r, 'center', 800);
      const L = 960; tx(x, `y² = ${fm(2 * p)}x`, L, 100, 34, C.y, 'left', 800); tx(x, 'MF = ' + (ms ? fm(d, 2) : '?'), L, 190, 32, C.b, 'left', 800); tx(x, 'MH = ' + (ms ? fm(d, 2) : '?'), L, 236, 32, C.g, 'left', 800); if (ry) { tx(x, 'Mọi tia phản xạ', L, 330, 26, C.o, 'left', 700); tx(x, 'đều đi qua F', L, 364, 26, C.o, 'left', 700); } },
    p: 'Parabol là tập hợp các điểm M cách đều điểm F (tiêu điểm) và đường thẳng Δ (đường chuẩn) không đi qua F. Phương trình chính tắc: y² = 2px (p > 0), tiêu điểm F(p/2; 0), đường chuẩn x = −p/2.',
    ans: 'p = 3: y² = 6x, F(1,5; 0), Δ: x = −1,5. Với M(1,5; 3): MF = MH = 3.' };
});
})();
