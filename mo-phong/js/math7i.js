/* Toán 7 – bổ sung theo Chương trình 2018: chia số hữu tỉ, tam giác vuông bằng nhau, yếu tố và diện tích xung quanh
   hình hộp, bậc của đa thức, hai hoạt động trải nghiệm (đo khoảng cách có vật cản, tăng giảm phần trăm) */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc, arc, len, ease } = Lab.km, { sim } = Lab.km7, { rmark } = Lab.km9.geo;
const gcd = (a, b) => b ? gcd(b, a % b) : a, fr = (a, b) => { const g = gcd(a, b); return b / g === 1 ? String(a / g) : a / g + '/' + b / g; };

/* ---------- Chia hai số hữu tỉ: đặt vừa được mấy mảnh ---------- */
sim('chia-so-huu-ti', 'Số hữu tỉ – Số thực', '➗', 'Chia số hữu tỉ', 'Chia a/b cho c/d là hỏi: đặt được bao nhiêu mảnh dài c/d vào đoạn dài a/b? Đặt từng mảnh lên trục số rồi đếm, kể cả phần mảnh lẻ cuối cùng', E => {
  const { S, x } = E; Object.assign(S, { a: 3, b: 4, c: 1, m: 8, st: 0, key: '' }); const X0 = 100, U = 560, Cc = () => Math.min(S.c, S.m), A = () => Math.min(S.a, 2 * S.b);
  return { tt: () => `${A()}/${S.b} : ${Cc()}/${S.m} bằng bao nhiêu?`,
    q: () => `Một dải ruy băng dài ${A()}/${S.b} m được cắt thành các mảnh, mỗi mảnh dài ${Cc()}/${S.m} m. <b>Dự đoán: cắt được bao nhiêu mảnh? Kết quả có nhất thiết là số nguyên không?</b>`,
    c: () => { const a = A(), c = Cc(), n = a * S.m, d = S.b * c; return `Đặt lần lượt các mảnh ${c}/${S.m} lên đoạn ${a}/${S.b}: được <b>${fr(n, d)}</b> mảnh${n % d ? ` (${Math.floor(n / d)} mảnh nguyên và ${fr(n % d, d)} mảnh)` : ''}. Tính: ${a}/${S.b} : ${c}/${S.m} = ${a}/${S.b} · ${S.m}/${c} = ${n}/${d}${fr(n, d) !== n + '/' + d ? ' = ' + fr(n, d) : ''}. Chia cho một số hữu tỉ là <b>nhân với số nghịch đảo</b> của nó; mảnh càng ngắn thì cắt được càng nhiều, nên chia cho số nhỏ hơn 1 cho kết quả lớn hơn số bị chia.`; },
    btns: () => { const q = A() * S.m / (S.b * Cc()), done = S.st >= Math.ceil(q); return [[done ? '✔ Đã đặt kín' : '▶ Đặt thêm một mảnh', () => { if (!done) S.st++; }, 'pri'], ['↺ Đặt lại từ đầu', () => { S.st = 0; }]]; },
    extra: () => [E.sl('Số bị chia: tử', 1, 8, 1, 'a', () => A() + '/' + S.b), E.sl('Số bị chia: mẫu', 2, 6, 1, 'b', () => ''), E.sl('Số chia: tử', 1, 4, 1, 'c', () => Cc() + '/' + S.m), E.sl('Số chia: mẫu', 2, 8, 1, 'm', () => '')],
    top: () => { const n = A() * S.m, d = S.b * Cc(); return `${A()}/${S.b} : ${Cc()}/${S.m} = ` + (S.show || S.st >= Math.ceil(n / d) ? fr(n, d) : '?'); },
    draw() { const a = A(), c = Cc(), k = [a, S.b, c, S.m].join(); if (S.key !== k) { S.key = k; S.st = 0; } const n = a * S.m, d = S.b * c, q = n / d, full = Math.ceil(q), st = S.show ? full : Math.min(S.st, full), L1 = a / S.b * U, pw = c / S.m * U;
      sg(x, [X0, 420], [X0 + 2 * U + 40, 420], C.w, 4); [0, 1, 2].forEach(v => { sg(x, [X0 + v * U, 408], [X0 + v * U, 432], C.w, 4); tx(x, String(v), X0 + v * U, 462, 28, C.w, 'center', 700); });
      rc(x, X0, 170, L1, 64, 'rgba(255,216,74,.50)', C.w, 3); tx(x, `${a}/${S.b}`, X0 + L1 / 2, 202, 30, C.w, 'center', 800); sg(x, [X0 + L1, 150], [X0 + L1, 420], C.y, 2, [8, 8]);
      for (let i = 0; i < st; i++) { const w = Math.min(pw, L1 - i * pw), part = w < pw - 0.01; rc(x, X0 + i * pw, 290, w, 64, part ? 'rgba(255,110,110,.45)' : 'rgba(111,182,255,.50)', C.w, 3); if (w > 34) tx(x, part ? fr(n % d, d) : String(i + 1), X0 + i * pw + w / 2, 322, 24, C.w, 'center', 800); }
      tx(x, `Mỗi mảnh: ${c}/${S.m}`, X0, 262, 24, C.b, 'left', 700); tx(x, `Đã đặt: ${st >= full ? fr(n, d) : st} mảnh`, X0, 100, 34, st >= full ? C.g : C.w, 'left', 800);
      if (st >= full) tx(x, `${a}/${S.b} : ${c}/${S.m} = ${a}/${S.b} · ${S.m}/${c} = ${fr(n, d)}`, X0, 530, 34, C.g, 'left', 800); },
    p: 'Muốn chia số hữu tỉ x cho số hữu tỉ y khác 0, ta nhân x với số nghịch đảo của y: a/b : c/d = a/b · d/c.',
    ans: '3/4 : 1/8 = 3/4 · 8 = 6.<br>2/3 : 1/2 = 2/3 · 2 = 4/3.' };
});

/* ---------- Các trường hợp bằng nhau của tam giác vuông ---------- */
sim('tam-giac-vuong-bang-nhau', 'Tam giác bằng nhau', '📐', 'Tam giác vuông bằng nhau', 'Hai tam giác vuông đã có sẵn một cặp góc vuông bằng nhau nên chỉ cần thêm hai yếu tố: chọn từng trường hợp rồi lật và chồng tam giác thứ hai lên để kiểm tra', E => {
  const { S, x } = E; Object.assign(S, { k: 0, w: 320, h: 240 }); const A = { t: 0, to: 0 };
  const KS = [{ n: 'Hai cạnh góc vuông', sd: [0, 1], an: [], vi: 'cạnh – góc – cạnh' }, { n: 'Cạnh góc vuông – góc nhọn kề', sd: [1], an: [2], vi: 'góc – cạnh – góc' }, { n: 'Cạnh huyền – góc nhọn', sd: [2], an: [1], vi: 'góc – cạnh – góc (góc nhọn còn lại cũng bằng nhau)' }, { n: 'Cạnh huyền – cạnh góc vuông', sd: [2, 0], an: [], vi: 'trường hợp riêng của tam giác vuông' }];
  const T1 = () => [[140, 470], [140, 470 - S.h], [140 + S.w, 470]];
  const tri = (P, nm, col) => { const q = KS[S.k], SD = [[0, 1], [0, 2], [1, 2]]; pg(x, P, col, C.w, 3); q.an.forEach(i => arc(x, P[i], P[(i + 1) % 3], P[(i + 2) % 3], 46, C.b, 'rgba(111,182,255,.55)')); q.sd.forEach(i => sg(x, P[SD[i][0]], P[SD[i][1]], C.y, 9)); rmark(x, P[0], P[1], P[2], 20, C.w);
    if (nm) { const s = P[2][0] > P[0][0] ? 1 : -1; tx(x, nm[0], P[0][0] - 26 * s, P[0][1] + 22, 28, C.w, 'center', 800); tx(x, nm[1], P[1][0] - 26 * s, P[1][1] - 14, 28, C.w, 'center', 800); tx(x, nm[2], P[2][0] + 26 * s, P[2][1] + 22, 28, C.w, 'center', 800); } };
  return { tt: () => 'Tam giác vuông: ' + KS[S.k].n.toLowerCase(), E,
    chips: () => KS.map((q, i) => [q.n, () => { S.k = i; A.to = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Hai tam giác vuông ABC và A′B′C′ (vuông tại A và A′) có các yếu tố tô đậm bằng nhau: <b>${KS[S.k].n.toLowerCase()}</b>. <b>Dự đoán: chừng đó đã đủ để hai tam giác bằng nhau chưa? Lật và chồng lên thì có khít không?</b>`,
    c: () => `Chồng lên thì <b>khít hoàn toàn</b>: hai tam giác vuông bằng nhau theo trường hợp <b>${KS[S.k].n.toLowerCase()}</b> (${KS[S.k].vi}). Vì góc vuông đã bằng nhau sẵn nên tam giác vuông chỉ cần thêm hai yếu tố, trong đó có ít nhất một cạnh. Có bốn trường hợp: hai cạnh góc vuông; cạnh góc vuông và góc nhọn kề; cạnh huyền và góc nhọn; cạnh huyền và cạnh góc vuông.`,
    btns: () => [[A.to ? '↩ Tách hai tam giác' : '🔄 Lật và chồng lên', () => { A.to = 1 - A.to; }, 'pri']],
    extra: () => [E.sl('Cạnh AC', 200, 380, 20, 'w', v => fm(v / 40, 1)), E.sl('Cạnh AB', 160, 300, 20, 'h', v => fm(v / 40, 1))],
    top: () => KS[S.k].n + (A.t >= 1 ? ' · chồng khít: hai tam giác bằng nhau' : ''),
    tick(dt) { const m = ease(A, 't', A.to, dt, 0.6); if (!m && A._p !== A.t) { A._p = A.t; E.paint(); } return m; },
    draw() { const P = T1(), t = A.t, e = t * t * (3 - 2 * t), cx = 900 + (290 - 900) * e, s = -1 + 2 * e, Q = P.map(p => [cx + s * (p[0] - 290), p[1]]);
      tri(P, ['A', 'B', 'C'], 'rgba(255,255,255,.07)'); if (Math.abs(s) > 0.03) tri(Q, t < 0.02 ? ['A′', 'B′', 'C′'] : null, 'rgba(95,208,138,.30)');
      tx(x, 'Biết bằng nhau: phần tô đậm', 560, 70, 26, C.y, 'left', 700); tx(x, 'và hai góc vuông', 560, 106, 26, C.w, 'left', 700); if (t >= 1) tx(x, '✔ Chồng khít', 560, 160, 32, C.g, 'left', 800); },
    p: 'Các trường hợp bằng nhau của hai tam giác vuông: hai cạnh góc vuông; cạnh góc vuông và góc nhọn kề cạnh ấy; cạnh huyền và góc nhọn; cạnh huyền và cạnh góc vuông.',
    ans: 'Cả bốn trường hợp đều đủ để kết luận hai tam giác vuông bằng nhau.' };
});

/* ---------- Hình hộp chữ nhật: đỉnh, cạnh, đường chéo và diện tích xung quanh ---------- */
sim('hinh-hop-dien-tich-xung-quanh', 'Hình hộp chữ nhật và hình lập phương', '📦', 'Diện tích xung quanh hình hộp', 'Trải bốn mặt bên của hình hộp chữ nhật thành một dải hình chữ nhật: chiều dài dải là chu vi đáy, chiều rộng là chiều cao; đếm đỉnh, cạnh và vẽ đường chéo', E => {
  const { S, x } = E; Object.assign(S, { a: 5, b: 3, h: 4, net: 0, dg: 0 }); const P = (i, j, k) => [110 + i * 40 + j * 15, 450 - k * 40 - j * 15];
  return { tt: () => `Hộp ${S.a} × ${S.b} × ${S.h} cm: cần bao nhiêu giấy dán quanh?`,
    q: () => `Một hộp quà dài ${S.a} cm, rộng ${S.b} cm, cao ${S.h} cm. Cần dán giấy màu kín bốn mặt bên (không dán đáy và nắp). <b>Dự đoán: nếu bóc lớp giấy ra và trải phẳng thì được hình gì, kích thước bao nhiêu? Hình hộp có bao nhiêu đỉnh, cạnh, đường chéo?</b>`,
    c: () => `Trải bốn mặt bên ra được một <b>hình chữ nhật</b> dài ${S.a} + ${S.b} + ${S.a} + ${S.b} = ${2 * (S.a + S.b)} cm (chu vi đáy) và rộng ${S.h} cm (chiều cao). Diện tích xung quanh: S = 2 · (${S.a} + ${S.b}) · ${S.h} = <b>${2 * (S.a + S.b) * S.h} cm²</b>, tức là <b>chu vi đáy nhân chiều cao</b>. Hình hộp chữ nhật có 8 đỉnh, 12 cạnh, 6 mặt đều là hình chữ nhật và 4 đường chéo (nối hai đỉnh không cùng nằm trên một mặt). Hình lập phương là hình hộp có ba kích thước bằng nhau: S = 4a².`,
    btns: () => [[S.net ? '📦 Gấp lại' : '📜 Trải bốn mặt bên', () => { S.net = 1 - S.net; }, 'pri'], [S.dg ? '🙈 Ẩn đường chéo' : '📏 Vẽ một đường chéo', () => { S.dg = 1 - S.dg; }]],
    extra: () => [E.sl('Chiều dài', 2, 6, 1, 'a', v => v + ' cm'), E.sl('Chiều rộng', 2, 5, 1, 'b', v => v + ' cm'), E.sl('Chiều cao', 2, 5, 1, 'h', v => v + ' cm')],
    top: () => `Hộp ${S.a} × ${S.b} × ${S.h} cm` + (S.show ? ` · S xung quanh = ${2 * (S.a + S.b) * S.h} cm²` : S.net ? ` · dải giấy dài ${2 * (S.a + S.b)} cm, rộng ${S.h} cm` : ''),
    draw() { const a = S.a, b = S.b, h = S.h, FB = 'rgba(111,182,255,.40)', FY = 'rgba(255,216,74,.40)', net = S.net || S.show;
      sg(x, P(0, b, 0), P(a, b, 0), C.d, 2, [8, 6]); sg(x, P(0, b, 0), P(0, b, h), C.d, 2, [8, 6]); sg(x, P(0, 0, 0), P(0, b, 0), C.d, 2, [8, 6]);
      pg(x, [P(0, 0, 0), P(a, 0, 0), P(a, 0, h), P(0, 0, h)], FB, C.w, 3); pg(x, [P(a, 0, 0), P(a, b, 0), P(a, b, h), P(a, 0, h)], FY, C.w, 3); pg(x, [P(0, 0, h), P(a, 0, h), P(a, b, h), P(0, b, h)], 'rgba(255,255,255,.10)', C.w, 3);
      if (S.dg || S.show) { sg(x, P(0, 0, 0), P(a, b, h), C.r, 4, [10, 6]); dot(x, P(0, 0, 0), 7, C.r); dot(x, P(a, b, h), 7, C.r); }
      tx(x, a + ' cm', (P(0, 0, 0)[0] + P(a, 0, 0)[0]) / 2, 478, 24, C.b, 'center', 700); tx(x, b + ' cm', P(a, b / 2, 0)[0] + 44, P(a, b / 2, 0)[1] + 10, 24, C.y, 'center', 700); tx(x, h + ' cm', 68, 450 - h * 20, 24, C.w, 'center', 700);
      const X0 = 560, U = 30, Y0 = 450; if (net) { let px = X0; [a, b, a, b].forEach((w, i) => { rc(x, px, Y0 - h * U, w * U, h * U, i % 2 ? FY : FB, C.w, 3); tx(x, String(w), px + w * U / 2, Y0 + 26, 24, i % 2 ? C.y : C.b, 'center', 800); px += w * U; });
        tx(x, h + ' cm', X0 - 44, Y0 - h * U / 2, 24, C.w, 'center', 700); tx(x, `Dài: ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} cm (chu vi đáy)`, X0, 110, 28, C.w, 'left', 700); tx(x, S.show ? `S = ${2 * (a + b)} · ${h} = ${2 * (a + b) * h} cm²` : `S = ${2 * (a + b)} · ${h} = ?`, X0, 160, 34, C.g, 'left', 800); }
      else tx(x, 'Bốn mặt bên: 2 mặt xanh, 2 mặt vàng', X0, 110, 28, C.w, 'left', 700); tx(x, '8 đỉnh · 12 cạnh · 6 mặt · 4 đường chéo', X0, 540, 24, C.d, 'left'); },
    p: 'Diện tích xung quanh của hình hộp chữ nhật bằng chu vi đáy nhân với chiều cao: S = 2(a + b)h. Hình hộp chữ nhật có 6 mặt, 8 đỉnh, 12 cạnh, 4 đường chéo.',
    ans: 'Hộp 5 × 3 × 4 cm: S = 2 · (5 + 3) · 4 = 64 cm².' };
});

/* ---------- Thu gọn, sắp xếp và bậc của đa thức một biến ---------- */
sim('bac-da-thuc', 'Biểu thức đại số và đa thức một biến', '🪜', 'Thu gọn và bậc của đa thức', 'Xếp các hạng tử cùng bậc về một cột, gộp lại rồi viết theo luỹ thừa giảm dần: lúc đó mới đọc được bậc, hệ số cao nhất và hệ số tự do', E => {
  const { S, x } = E; Object.assign(S, { k: 0, g: 0 }); const A = { t: 0, to: 0 }, DE = [[[2, 1], [3, 2], [-5, 0], [1, 2], [4, 1], [-1, 3]], [[5, 1], [-1, 2], [2, 0], [3, 2], [-5, 1], [1, 3]], [[4, 0], [2, 3], [-3, 1], [-2, 3], [1, 2], [6, 1]]];
  const CL = [C.g, C.y, C.b, C.p], mono = (c, d, lead) => { const ab = Math.abs(c), v = d === 0 ? '' : d === 1 ? 'x' : 'x' + '⁰¹²³'[d]; return (lead ? (c < 0 ? '−' : '') : (c < 0 ? '− ' : '+ ')) + (ab === 1 && v ? '' : ab) + v; };
  const sum = () => { const r = [0, 0, 0, 0]; DE[S.k].forEach(([c, d]) => { r[d] += c; }); return r; }, PS = r => { let s = ''; for (let d = 3; d >= 0; d--) if (r[d]) s += (s ? ' ' : '') + mono(r[d], d, !s); return s || '0'; }, deg = r => { for (let d = 3; d >= 0; d--) if (r[d]) return d; return 0; };
  const rst = () => { A.to = 0; S.g = 0; S.show = false; };
  return { tt: 'Đa thức này có bậc mấy?',
    q: () => `Cho đa thức P(x) = ${DE[S.k].map(([c, d], i) => mono(c, d, !i)).join(' ')}. <b>Dự đoán: sau khi thu gọn, đa thức còn mấy hạng tử? Bậc của đa thức là bao nhiêu, hệ số cao nhất và hệ số tự do là số nào?</b>`,
    c: () => { const r = sum(), d = deg(r), z = [3, 2, 1, 0].filter(i => !r[i] && DE[S.k].some(t => t[1] === i)); return `Gộp các hạng tử cùng bậc rồi sắp xếp theo luỹ thừa giảm dần: P(x) = <b>${PS(r)}</b>.${z.length ? ` Các hạng tử bậc ${z.join(', ')} triệt tiêu nhau nên không còn trong đa thức thu gọn.` : ''} <b>Bậc</b> của đa thức là số mũ cao nhất của biến sau khi đã thu gọn: bậc <b>${d}</b>. <b>Hệ số cao nhất</b> là hệ số của hạng tử bậc cao nhất: ${String(r[d]).replace('-', '−')}; <b>hệ số tự do</b> là hạng tử không chứa biến: ${String(r[0]).replace('-', '−')}. Phải thu gọn trước rồi mới xác định bậc.`; },
    btns: () => [[A.to ? '🔀 Trả về thứ tự ban đầu' : '🗂 Xếp hạng tử cùng bậc vào một cột', () => { A.to = 1 - A.to; if (!A.to) S.g = 0; }, 'pri'], [S.g ? '✔ Đã thu gọn' : '➕ Gộp từng cột', () => { if (A.to) S.g = 1; }], ['🔄 Đổi đề bài', () => { S.k = (S.k + 1) % DE.length; rst(); }]],
    top: () => S.g || S.show ? `P(x) = ${PS(sum())} · bậc ${deg(sum())}` : 'P(x) chưa thu gọn',
    tick(dt) { const m = ease(A, 't', A.to, dt, 0.7); if (!m && A._p !== A.t) { A._p = A.t; E.paint(); } return m; },
    draw() { const T = DE[S.k], t = S.show ? 1 : A.t, e = t * t * (3 - 2 * t), cnt = [0, 0, 0, 0], g = S.g || S.show, r = sum();
      T.forEach(([c, d], i) => { const from = [90 + i * 150, 90], to = [120 + (3 - d) * 210, 210 + cnt[d]++ * 62], px = from[0] + (to[0] - from[0]) * e, py = from[1] + (to[1] - from[1]) * e; rc(x, px, py, 124, 50, 'rgba(20,28,48,.92)', CL[d], 3); tx(x, mono(c, d, true), px + 62, py + 25, 28, CL[d], 'center', 800); });
      if (t > 0.95) { [3, 2, 1, 0].forEach((d, j) => { tx(x, d ? 'bậc ' + d : 'số', 182 + j * 210, 178, 22, C.d, 'center'); if (g) { sg(x, [120 + j * 210, 400], [244 + j * 210, 400], C.w, 3); tx(x, r[d] ? mono(r[d], d, true) : '0', 182 + j * 210, 440, 32, r[d] ? CL[d] : C.d, 'center', 800); } });
        if (g) { tx(x, 'P(x) = ' + PS(r), 120, 520, 36, C.w, 'left', 800); const L = 1010, d = deg(r); tx(x, 'Bậc: ' + d, L, 250, 32, C.g, 'left', 800); tx(x, 'Hệ số cao nhất: ' + String(r[d]).replace('-', '−'), L, 300, 26, C.w, 'left', 700); tx(x, 'Hệ số tự do: ' + String(r[0]).replace('-', '−'), L, 340, 26, C.w, 'left', 700); } } },
    p: 'Đa thức một biến là tổng của các đơn thức cùng một biến. Bậc của đa thức (khác đa thức không) là số mũ cao nhất của biến trong dạng thu gọn. Thường sắp xếp các hạng tử theo luỹ thừa giảm dần của biến.',
    ans: '2x + 3x² − 5 + x² + 4x − x³ = −x³ + 4x² + 6x − 5: bậc 3, hệ số cao nhất −1, hệ số tự do −5.' };
});

/* ---------- Trải nghiệm: đo khoảng cách giữa hai điểm có vật cản ---------- */
sim('do-khoang-cach-vat-can', 'Tam giác bằng nhau', '🏞️', 'Đo khoảng cách qua hồ', 'Không thể căng thước qua hồ để đo AB: dựng một tam giác bằng tam giác OAB trên bờ rồi đo cạnh tương ứng, áp dụng trường hợp cạnh – góc – cạnh', E => {
  const { S, x } = E; Object.assign(S, { ox: 380, st: 0 }); const Ap = [200, 150], Bp = [560, 120], K = 8;
  return { tt: 'Đo khoảng cách AB khi giữa A và B là hồ nước',
    q: () => 'Hai cọc A và B ở hai bên một cái hồ, không căng thước dây qua hồ được. Trên bờ chỉ có thước dây và cọc tiêu. <b>Dự đoán: làm thế nào để biết độ dài AB mà không phải lội qua hồ? Cần dựng thêm những điểm nào?</b>',
    c: () => { const O = [S.ox, 330]; return `Chọn điểm O đi tới được cả A và B. Trên tia đối của tia OA lấy C sao cho <b>OC = OA</b>; trên tia đối của tia OB lấy D sao cho <b>OD = OB</b>. Hai tam giác OAB và OCD có OA = OC, góc AOB = góc COD (đối đỉnh), OB = OD nên bằng nhau (<b>cạnh – góc – cạnh</b>). Suy ra <b>AB = CD</b> ≈ ${fm(len(Ap, Bp) / K, 1)} m: chỉ cần đo CD trên bờ. Dời O sang chỗ khác thì OA, OB đổi nhưng CD vẫn bằng AB.`; },
    btns: () => [[['▶ Cắm cọc O, ngắm tới A và B', '▶ Kéo dài, lấy OC = OA và OD = OB', '▶ Đo CD trên bờ', '✔ Đã đo xong'][S.st], () => { if (S.st < 3) S.st++; }, 'pri'], ['↺ Làm lại từ đầu', () => { S.st = 0; }]],
    extra: () => [E.sl('Dời cọc O', 300, 460, 10, 'ox', () => '')],
    top: () => { const s = S.show ? 3 : S.st; return s >= 3 ? `CD ≈ ${fm(len(Ap, Bp) / K, 1)} m ⟹ AB ≈ ${fm(len(Ap, Bp) / K, 1)} m` : 'AB = ? (không đo trực tiếp được)'; },
    draw() { const O = [S.ox, 330], Cp = [2 * O[0] - Ap[0], 2 * O[1] - Ap[1]], Dp = [2 * O[0] - Bp[0], 2 * O[1] - Bp[1]], s = S.show ? 3 : S.st;
      x.save(); x.beginPath(); x.ellipse(380, 138, 130, 52, 0, 0, 7); x.fillStyle = 'rgba(111,182,255,.40)'; x.fill(); x.strokeStyle = C.b; x.lineWidth = 3; x.stroke(); x.restore(); tx(x, 'hồ nước', 380, 138, 22, C.w, 'center');
      sg(x, Ap, Bp, C.r, 3, [10, 8]); if (s >= 1) { sg(x, O, Ap, C.y, 4); sg(x, O, Bp, C.b, 4); dot(x, O, 9, C.w); tx(x, 'O', O[0] + 30, O[1], 28, C.w, 'center', 800); }
      if (s >= 2) { sg(x, O, Cp, C.y, 4); sg(x, O, Dp, C.b, 4); dot(x, Cp, 9, C.w); dot(x, Dp, 9, C.w); tx(x, 'C', Cp[0] + 26, Cp[1] + 16, 28, C.w, 'center', 800); tx(x, 'D', Dp[0] - 26, Dp[1] + 16, 28, C.w, 'center', 800); }
      if (s >= 3) sg(x, Cp, Dp, C.g, 6); dot(x, Ap, 9, C.w); dot(x, Bp, 9, C.w); tx(x, 'A', Ap[0] - 26, Ap[1] - 16, 28, C.w, 'center', 800); tx(x, 'B', Bp[0] + 26, Bp[1] - 16, 28, C.w, 'center', 800);
      const L = 900, u = p => fm(len(O, p) / K, 1); tx(x, 'AB = ?', L, 100, 34, C.r, 'left', 800); if (s >= 1) { tx(x, `OA ≈ ${u(Ap)} m`, L, 170, 28, C.y, 'left', 700); tx(x, `OB ≈ ${u(Bp)} m`, L, 210, 28, C.b, 'left', 700); }
      if (s >= 2) { tx(x, `OC = OA ≈ ${u(Ap)} m`, L, 270, 28, C.y, 'left', 700); tx(x, `OD = OB ≈ ${u(Bp)} m`, L, 310, 28, C.b, 'left', 700); }
      if (s >= 3) { tx(x, `CD ≈ ${fm(len(Cp, Dp) / K, 1)} m`, L, 380, 34, C.g, 'left', 800); tx(x, '⟹ AB = CD', L, 430, 34, C.g, 'left', 800); } },
    p: 'Hoạt động thực hành và trải nghiệm: vận dụng tam giác bằng nhau để đo khoảng cách giữa hai vị trí mà giữa chúng có vật cản. Hai tam giác bằng nhau thì các cạnh tương ứng bằng nhau.',
    note: 'Kích thước trong hình là giả định; ngoài sân cần thước dây và ba cọc tiêu để ngắm thẳng hàng.',
    ans: 'Tam giác OAB = tam giác OCD (c.g.c) nên AB = CD.' };
});

/* ---------- Trải nghiệm tài chính: tăng, giảm theo phần trăm ---------- */
sim('tang-giam-phan-tram', 'Số hữu tỉ – Số thực', '🏷️', 'Tăng rồi giảm cùng phần trăm', 'Một mặt hàng tăng giá p% rồi lại giảm p%: giá có trở về như cũ không? Bấm từng lần tăng, giảm và so các cột giá với vạch giá gốc', E => {
  const { S, x } = E; Object.assign(S, { p: 20, h: [] }); const G0 = 200, vals = () => { const v = [G0]; S.h.forEach(o => v.push(v[v.length - 1] * (1 + o * S.p / 100))); return v; };
  return { tt: () => `Tăng ${S.p}% rồi giảm ${S.p}%: giá có như cũ?`,
    q: () => `Một đôi giày giá 200 nghìn đồng. Cửa hàng tăng giá ${S.p}%, tuần sau lại giảm ${S.p}%. <b>Dự đoán: giá cuối cùng bằng, cao hơn hay thấp hơn 200 nghìn? Vì sao?</b>`,
    c: () => { const up = G0 * (1 + S.p / 100), dn = up * (1 - S.p / 100); return `Tăng ${S.p}%: 200 · ${fm(1 + S.p / 100, 2)} = ${fm(up, 1)} nghìn. Giảm ${S.p}% là giảm ${S.p}% <b>của giá mới</b> ${fm(up, 1)} nghìn, tức ${fm(up * S.p / 100, 1)} nghìn, nhiều hơn số tiền đã tăng (${fm(G0 * S.p / 100, 1)} nghìn). Giá cuối: ${fm(dn, 1)} nghìn, <b>thấp hơn giá gốc ${fm((G0 - dn) / 2, 2)}%</b>. Tăng p% là nhân với (1 + p/100), giảm p% là nhân với (1 − p/100); tích hai thừa số này luôn nhỏ hơn 1. Phần trăm luôn tính trên giá ngay trước đó, không phải trên giá gốc.`; },
    btns: () => [[`⬆ Tăng ${S.p}%`, () => { if (S.h.length < 4) S.h.push(1); }, 'pri'], [`⬇ Giảm ${S.p}%`, () => { if (S.h.length < 4) S.h.push(-1); }, 'pri'], ['↺ Về giá gốc', () => { S.h = []; }]],
    extra: () => [E.sl('Phần trăm p', 10, 30, 5, 'p', v => v + '%')],
    top: () => { const v = vals(), c = v[v.length - 1]; return `Giá gốc 200 nghìn · hiện ${fm(c, 1)} nghìn` + (S.h.length ? ` (${c >= G0 ? '+' : '−'}${fm(Math.abs(c - G0) / 2, 2)}% so với gốc)` : ''); },
    draw() { const v = vals(), Y0 = 490, K = 0.62; sg(x, [90, Y0], [960, Y0], C.w, 3); sg(x, [90, Y0 - G0 * K], [960, Y0 - G0 * K], C.d, 2, [10, 8]); tx(x, 'giá gốc', 964, Y0 - G0 * K - 16, 20, C.d, 'right');
      v.forEach((c, i) => { const px = 120 + i * 170, hh = c * K, col = i === 0 ? 'rgba(255,255,255,.25)' : S.h[i - 1] > 0 ? 'rgba(255,110,110,.55)' : 'rgba(95,208,138,.55)'; rc(x, px, Y0 - hh, 110, hh, col, C.w, 3); tx(x, fm(c, 1), px + 55, Y0 - hh - 22, 28, C.w, 'center', 800); tx(x, i === 0 ? 'gốc' : (S.h[i - 1] > 0 ? '+' : '−') + S.p + '%', px + 55, Y0 + 28, 24, i === 0 ? C.d : S.h[i - 1] > 0 ? C.r : C.g, 'center', 800); });
      const L = 1010, c = v[v.length - 1]; tx(x, 'Giá gốc: 200', L, 130, 28, C.w, 'left', 700); tx(x, 'Giá hiện tại:', L, 200, 28, C.w, 'left', 700); tx(x, fm(c, 1) + ' nghìn', L, 246, 36, C.y, 'left', 800);
      if (S.h.length) { tx(x, 'So với giá gốc:', L, 320, 28, C.w, 'left', 700); tx(x, (c >= G0 ? '+' : '−') + fm(Math.abs(c - G0) / 2, 2) + '%', L, 366, 36, c >= G0 ? C.r : C.g, 'left', 800); } tx(x, 'Đơn vị: nghìn đồng', L, 520, 20, C.d, 'left'); },
    p: 'Hoạt động thực hành và trải nghiệm về tài chính: tính việc tăng, giảm theo giá trị phần trăm của một mặt hàng. Tăng p% tức là nhân với 1 + p/100; giảm p% tức là nhân với 1 − p/100.',
    note: 'Giá cả là số giả định để minh hoạ.',
    ans: 'Tăng 20% rồi giảm 20%: 200 → 240 → 192 nghìn, thấp hơn giá gốc 4%.' };
});
})();
