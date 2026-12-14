/* Toán 7 – cộng trừ số hữu tỉ trên trục số, luỹ thừa, biểu thức đại số, nghiệm của đa thức một biến, biểu đồ đoạn thẳng */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc } = Lab.km, { sim } = Lab.km7;
const LS = 'Số hữu tỉ – Số thực', LD = 'Biểu thức đại số và đa thức một biến', LB = 'Biểu đồ đoạn thẳng', gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const q4 = a => { const g = gcd(a, 4) || 1, n = a / g, d = 4 / g; return (d === 1 ? String(n) : `${n}/${d}`).replace('-', '−'); }, pr = a => a < 0 ? `(${q4(a)})` : q4(a);
const arrow = (x, p, q, col) => { if (Math.abs(q[0] - p[0]) < 2) return; const s = Math.sign(q[0] - p[0]); sg(x, p, [q[0] - s * 14, q[1]], col, 7); pg(x, [q, [q[0] - s * 22, q[1] - 12], [q[0] - s * 22, q[1] + 12]], col, null); };

/* ---------- Cộng, trừ số hữu tỉ: đi trên trục số ---------- */
sim('cong-tru-so-huu-ti', LS, '➕', 'Cộng, trừ số hữu tỉ', 'Cộng một số là đi tiếp trên trục số, cộng số âm là đi lùi về bên trái; trừ một số là cộng với số đối của nó', E => {
  const { S, x } = E; Object.assign(S, { a: 3, b: -5, op: 0, ms: 0 }); const X = v => 700 + v * 150, Y = 380, res = () => S.a + (S.op ? -S.b : S.b);
  return { tt: () => `${pr(S.a)} ${S.op ? '−' : '+'} ${pr(S.b)} bằng bao nhiêu?`,
    chips: () => [['Phép cộng', () => { S.op = 0; S.show = false; }, S.op ? '' : 'on'], ['Phép trừ', () => { S.op = 1; S.show = false; }, S.op ? 'on' : '']],
    q: () => `Tính ${pr(S.a)} ${S.op ? '−' : '+'} ${pr(S.b)}. Trên trục số, mỗi đoạn đơn vị chia thành 4 phần bằng nhau. <b>Dự đoán: từ điểm ${q4(S.a)} phải đi về bên nào, bao nhiêu phần? Kết quả là số nào?</b>`,
    c: () => { const mv = S.op ? -S.b : S.b; return `Bắt đầu từ ${q4(S.a)}. ${S.op ? `Trừ ${pr(S.b)} là <b>cộng với số đối</b> của nó, tức cộng ${pr(-S.b)}: ` : ''}${mv ? `đi ${Math.abs(mv)} phần tư về bên <b>${mv > 0 ? 'phải' : 'trái'}</b>` : 'đứng yên'}, đến điểm <b>${q4(res())}</b>. Viết bằng phân số cùng mẫu: ${S.a}/4 ${S.op ? '−' : '+'} ${S.b < 0 ? `(${S.b}/4)` : S.b + '/4'} = ${res()}/4${q4(res()) !== `${res()}/4`.replace('-', '−') ? ' = ' + q4(res()) : ''}. Cộng số dương thì đi sang phải, cộng số âm thì đi sang trái.`; },
    btns: () => [[S.ms ? '🙈 Ẩn kết quả' : '🚶 Đi trên trục số', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl('Số thứ nhất', -8, 8, 1, 'a', v => q4(v)), E.sl('Số thứ hai', -8, 8, 1, 'b', v => q4(v))],
    top: () => `${pr(S.a)} ${S.op ? '−' : '+'} ${pr(S.b)} = ` + (S.ms || S.show ? q4(res()) : '?'),
    draw() { const on = S.ms || S.show, a = S.a / 4, r = res() / 4; sg(x, [70, Y], [1330, Y], C.w, 5);
      for (let i = -16; i <= 16; i++) if (i % 4) sg(x, [X(i / 4), Y - 10], [X(i / 4), Y + 10], C.d, 2); for (let i = -4; i <= 4; i++) { sg(x, [X(i), Y - 22], [X(i), Y + 22], C.w, 4); tx(x, String(i).replace('-', '−'), X(i), Y + 52, 30, C.w, 'center', 700); }
      arrow(x, [X(0), Y - 50], [X(a), Y - 50], C.b); tx(x, q4(S.a), X(a / 2), Y - 80, 28, C.b, 'center', 800); dot(x, [X(a), Y], 11, C.b);
      if (on) { arrow(x, [X(a), Y - 130], [X(r), Y - 130], C.y); tx(x, (S.op ? '− ' : '+ ') + pr(S.b), (X(a) + X(r)) / 2, Y - 160, 28, C.y, 'center', 800); sg(x, [X(a), Y - 130], [X(a), Y], C.d, 2, [6, 6]); sg(x, [X(r), Y - 130], [X(r), Y], C.r, 3, [6, 6]); dot(x, [X(r), Y], 13, C.r); tx(x, q4(res()), X(r), Y + 100, 34, C.r, 'center', 800); }
      tx(x, `${pr(S.a)} ${S.op ? '−' : '+'} ${pr(S.b)} = ${on ? q4(res()) : '?'}`, 70, 90, 44, C.w, 'left', 800); },
    p: 'Muốn cộng, trừ hai số hữu tỉ, viết chúng dưới dạng hai phân số cùng mẫu dương rồi cộng, trừ các tử. Trừ một số là cộng với số đối của số đó.',
    ans: '3/4 + (−5/4) = −2/4 = −1/2.<br>3/4 − (−5/4) = 3/4 + 5/4 = 8/4 = 2.' };
});

/* ---------- Luỹ thừa: gấp đôi tờ giấy, chia đôi hình vuông ---------- */
sim('luy-thua-gap-giay', LS, '📄', 'Luỹ thừa với số mũ tự nhiên', 'Gấp đôi tờ giấy nhiều lần, số lớp tăng theo 2ⁿ; chia đôi hình vuông nhiều lần, phần còn lại là (½)ⁿ', E => {
  const { S, x } = E; Object.assign(S, { k: 0, n: 0, ms: 0 });
  return { tt: () => S.k ? 'Chia đôi 6 lần thì còn lại bao nhiêu phần?' : 'Gấp đôi tờ giấy 6 lần thì được bao nhiêu lớp?',
    chips: () => [['Gấp đôi tờ giấy: 2ⁿ', () => { S.k = 0; S.n = 0; S.show = false; }, S.k ? '' : 'on'], ['Chia đôi hình vuông: (½)ⁿ', () => { S.k = 1; S.n = 0; S.show = false; }, S.k ? 'on' : '']],
    q: () => S.k ? 'Một hình vuông có diện tích 1. Mỗi lần cắt bỏ đi một nửa phần đang có. <b>Dự đoán: sau 6 lần, phần còn lại bằng bao nhiêu phần của hình vuông ban đầu? Mỗi lần cắt, phần còn lại thay đổi thế nào?</b>' : 'Gấp đôi một tờ giấy, rồi lại gấp đôi tiếp. <b>Dự đoán: sau 6 lần gấp, tờ giấy dày bao nhiêu lớp? Mỗi lần gấp thêm, số lớp thay đổi thế nào?</b>',
    c: () => S.k ? 'Mỗi lần cắt, phần còn lại được <b>nhân với ½</b>: sau n lần còn ½ · ½ · … · ½ (n thừa số) = <b>(½)ⁿ</b>. Sau 6 lần còn (½)⁶ = <b>1/64</b>. Luỹ thừa của một phân số: nâng cả tử và mẫu lên luỹ thừa, (½)⁶ = 1⁶/2⁶. Cơ số nhỏ hơn 1 thì luỹ thừa càng lớn, giá trị càng nhỏ.' : 'Mỗi lần gấp, số lớp <b>nhân đôi</b>: sau n lần được 2 · 2 · … · 2 (n thừa số) = <b>2ⁿ</b> lớp. Sau 6 lần: 2⁶ = <b>64 lớp</b>. Gấp 3 lần rồi gấp thêm 3 lần nữa: 2³ · 2³ = 2⁶, tức <b>nhân hai luỹ thừa cùng cơ số thì cộng số mũ</b>. Chưa gấp lần nào: 2⁰ = 1 lớp.',
    btns: () => [[S.n < 6 ? (S.k ? '✂ Cắt bỏ một nửa' : '▶ Gấp đôi thêm một lần') : '✔ Đã đủ 6 lần', () => { if (S.n < 6) S.n++; }, 'pri'], [S.ms ? '🙈 Ẩn kết quả' : '🔢 Đếm', () => { S.ms = 1 - S.ms; }], ['↺ Làm lại từ đầu', () => { S.n = 0; }]],
    top: () => `Sau ${S.n} lần: ` + (S.ms || S.show || S.n < 3 ? (S.k ? (S.n ? '1/' + 2 ** S.n : '1') + ' hình vuông' : 2 ** S.n + ' lớp') : '?'),
    draw() { const n = S.n, v = 2 ** n, on = S.ms || S.show;
      if (!S.k) { const w = 560 / Math.pow(1.25, n), h = Math.min(v * 5 + 6, 330), x0 = 330 - w / 2, y0 = 300 - h / 2; rc(x, x0, y0, w, h, '#f3ead2', C.k, 3); for (let i = 1; i < v; i++) sg(x, [x0, y0 + i * h / v], [x0 + w, y0 + i * h / v], '#8a7f5c', v > 16 ? 1 : 2); tx(x, n ? `đã gấp ${n} lần` : 'tờ giấy chưa gấp', 330, 520, 26, C.w, 'center', 700); }
      else { const X0 = 130, Y0 = 100, U = 400; rc(x, X0, Y0, U, U, 'rgba(255,255,255,.06)', C.d, 2); let w = U, h = U; for (let i = 0; i < n; i++) { if (i % 2) h /= 2; else w /= 2; rc(x, X0, Y0, i % 2 ? w : w * 2, i % 2 ? h * 2 : h, null, C.d, 1.5); } rc(x, X0, Y0, w, h, C.y, C.k, 3); tx(x, 'phần còn lại tô vàng', X0 + U / 2, Y0 + U + 34, 24, C.d); }
      const L = 760; tx(x, 'Số lần', L + 60, 90, 26, C.d, 'center'); tx(x, S.k ? 'Phần còn lại' : 'Số lớp', L + 260, 90, 26, C.d, 'center'); tx(x, 'Viết gọn', L + 480, 90, 26, C.d, 'center'); sg(x, [L, 114], [L + 580, 114], C.d, 2);
      for (let i = 0; i <= n; i++) { const y = 150 + i * 54, sh = on || i < 3, cur = i === n; tx(x, String(i), L + 60, y, 30, cur ? C.r : C.w, 'center', 800); tx(x, sh ? (S.k ? (i ? '1/' + 2 ** i : '1') : String(2 ** i)) : '?', L + 260, y, 30, cur ? C.r : C.w, 'center', 800); tx(x, S.show || i < 3 ? (S.k ? '(½)' : '2') + '⁰¹²³⁴⁵⁶'[i] : '?', L + 480, y, 30, C.y, 'center', 800); } },
    p: 'Luỹ thừa bậc n của x là tích của n thừa số x: xⁿ = x · x · … · x. Quy ước x⁰ = 1 (x khác 0). Nhân hai luỹ thừa cùng cơ số: giữ nguyên cơ số, cộng số mũ.',
    ans: 'Gấp 6 lần: 2⁶ = 64 lớp. Chia đôi 6 lần: (½)⁶ = 1/64.<br>2³ · 2³ = 2⁶ = 64; (½)² · (½)³ = (½)⁵ = 1/32.' };
});

/* ---------- Biểu thức đại số: mảnh vườn có kích thước thay đổi ---------- */
sim('bieu-thuc-dai-so', LD, '🌱', 'Biểu thức đại số', 'Mảnh vườn hình chữ nhật có chiều rộng x và chiều dài hơn chiều rộng 3 m: viết biểu thức chu vi, diện tích theo x rồi tính giá trị khi x thay đổi', E => {
  const { S, x } = E; Object.assign(S, { x: 4, ms: 0 }); const U = 44, X0 = 90, YB = 480;
  return { tt: 'Viết một công thức dùng được cho mọi mảnh vườn',
    q: () => `Các mảnh vườn hình chữ nhật đều có chiều dài hơn chiều rộng 3 m. Gọi chiều rộng là x (m). <b>Dự đoán: chiều dài, chu vi và diện tích mảnh vườn viết theo x như thế nào? Với x = ${S.x} thì chu vi và diện tích bằng bao nhiêu?</b>`,
    c: () => `Chiều dài là <b>x + 3</b>. Chu vi: 2 · (x + x + 3) = <b>4x + 6</b>. Diện tích: <b>x(x + 3)</b> = x² + 3x. Đó là các <b>biểu thức đại số</b>: chữ x đại diện cho một số tuỳ ý. Thay x = ${S.x}: chu vi = 4 · ${S.x} + 6 = <b>${4 * S.x + 6} m</b>; diện tích = ${S.x} · ${S.x + 3} = <b>${S.x * (S.x + 3)} m²</b>. Mỗi lần x đổi, chỉ cần thay số vào cùng một biểu thức.`,
    btns: () => [[S.ms ? '🙈 Ẩn giá trị' : '🧮 Thay x vào để tính', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl('Chiều rộng x', 1, 8, 1, 'x', v => v + ' m')],
    top: () => `x = ${S.x} m` + (S.ms || S.show ? ` · chu vi ${4 * S.x + 6} m · diện tích ${S.x * (S.x + 3)} m²` : ''),
    draw() { const w = (S.x + 3) * U, h = S.x * U, on = S.ms || S.show; rc(x, X0, YB - h, w, h, 'rgba(95,208,138,.40)', C.g, 5); for (let i = 1; i < S.x + 3; i++) sg(x, [X0 + i * U, YB], [X0 + i * U, YB - h], 'rgba(255,255,255,.25)', 1.5); for (let j = 1; j < S.x; j++) sg(x, [X0, YB - j * U], [X0 + w, YB - j * U], 'rgba(255,255,255,.25)', 1.5);
      sg(x, [X0 + S.x * U, YB], [X0 + S.x * U, YB - h], C.y, 4, [8, 6]); tx(x, 'x', X0 - 28, YB - h / 2, 32, C.y, 'center', 800); tx(x, 'x', X0 + S.x * U / 2, YB + 30, 32, C.y, 'center', 800); tx(x, '3', X0 + S.x * U + 1.5 * U, YB + 30, 32, C.w, 'center', 800); tx(x, 'chiều dài: x + 3', X0 + w / 2, YB + 72, 26, C.w, 'center', 700);
      const L = 720; tx(x, 'x = ' + S.x, L, 110, 40, C.y, 'left', 800); tx(x, 'Chiều dài:', L, 190, 28, C.d, 'left'); tx(x, (S.show ? 'x + 3' : '?') + (on ? ` = ${S.x + 3}` : ''), L + 180, 190, 32, C.w, 'left', 800); tx(x, 'Chu vi:', L, 250, 28, C.d, 'left'); tx(x, (S.show ? '4x + 6' : '?') + (on ? ` = ${4 * S.x + 6}` : ''), L + 180, 250, 32, C.b, 'left', 800); tx(x, 'Diện tích:', L, 310, 28, C.d, 'left'); tx(x, (S.show ? 'x(x + 3)' : '?') + (on ? ` = ${S.x * (S.x + 3)}` : ''), L + 180, 310, 32, C.g, 'left', 800); },
    p: 'Biểu thức đại số gồm các số, các chữ (biến) nối với nhau bởi các phép tính. Muốn tính giá trị của biểu thức tại một giá trị của biến, thay giá trị đó vào biểu thức rồi thực hiện phép tính.',
    ans: 'Chiều dài x + 3; chu vi 4x + 6; diện tích x(x + 3).<br>x = 4: chu vi 22 m, diện tích 28 m². x = 6: chu vi 30 m, diện tích 54 m².' };
});

/* ---------- Nghiệm của đa thức một biến: tìm x để P(x) = 0 ---------- */
sim('nghiem-da-thuc', LD, '🎯', 'Nghiệm của đa thức một biến', 'Thay lần lượt các giá trị của x vào đa thức và vẽ giá trị P(x) thành cột: giá trị x làm cột bằng 0 là nghiệm của đa thức', E => {
  const { S, x } = E; Object.assign(S, { k: 0, x: 0 }); let vis = new Set([0]);
  const PS = [{ n: 'P(x) = 2x − 6', f: v => 2 * v - 6, w: v => `2 · ${v < 0 ? `(${fm(v)})` : v} − 6`, co: 'P(3) = 2 · 3 − 6 = 0, nên <b>x = 3 là nghiệm</b> của P(x). Đa thức bậc nhất có đúng một nghiệm: giải 2x − 6 = 0 được x = 3.' }, { n: 'P(x) = x² − 4', f: v => v * v - 4, w: v => `${v < 0 ? `(${fm(v)})` : v}² − 4`, co: 'P(2) = 0 và P(−2) = 0, nên đa thức có <b>hai nghiệm x = 2 và x = −2</b>. Một đa thức có thể có nhiều nghiệm; số nghiệm không vượt quá bậc của đa thức.' }, { n: 'P(x) = x² + 1', f: v => v * v + 1, w: v => `${v < 0 ? `(${fm(v)})` : v}² + 1`, co: 'Với mọi x, x² ≥ 0 nên x² + 1 ≥ 1 &gt; 0: không có cột nào bằng 0. Đa thức này <b>không có nghiệm</b>.' }];
  const p = () => PS[S.k], X = v => 130 + (v + 4) * 84, Y0 = 330, SC = 13;
  return { tt: () => 'Giá trị nào của x làm cho P(x) = 0?',
    chips: () => PS.map((q, i) => [q.n, () => { S.k = i; S.x = 0; vis = new Set([0]); S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Cho đa thức ${p().n}. Thay lần lượt các giá trị của x vào và quan sát giá trị P(x). <b>Dự đoán: có giá trị nào của x làm P(x) = 0 không? Có mấy giá trị như vậy?</b>`,
    c: () => p().co + ' Số a là <b>nghiệm</b> của đa thức P(x) nếu P(a) = 0.',
    extra: () => [E.sl('Giá trị của x', -4, 4, 1, 'x', v => fm(v))],
    top: () => `x = ${fm(S.x)} · P(${fm(S.x)}) = ${fm(p().f(S.x))}` + (p().f(S.x) === 0 ? ' → x là nghiệm' : ''),
    draw() { vis.add(S.x); const f = p().f; sg(x, [90, Y0], [860, Y0], C.w, 4);
      for (let v = -4; v <= 4; v++) { tx(x, fm(v), X(v), f(v) >= 0 ? Y0 + 26 : Y0 - 26, 24, v === S.x ? C.y : C.d, 'center', 700); if (!vis.has(v) && !S.show) continue; const val = f(v), h = val * SC, z = val === 0, col = z ? C.g : v === S.x ? C.y : C.b; if (z) dot(x, [X(v), Y0], 14, C.g); else rc(x, X(v) - 26, val > 0 ? Y0 - h : Y0, 52, Math.abs(h), col, C.k, 3); tx(x, fm(val), X(v), val >= 0 ? Y0 - h - 22 : Y0 - h + 22, 24, z ? C.g : C.w, 'center', 800); }
      tx(x, 'x', 880, Y0, 28, C.w, 'center', 700);
      const L = 950, val = f(S.x); tx(x, p().n, L, 110, 36, C.w, 'left', 800); tx(x, 'x = ' + fm(S.x), L, 190, 34, C.y, 'left', 800); tx(x, `P(${fm(S.x)}) = ${p().w(S.x)}`, L, 250, 30, C.w, 'left', 700); tx(x, '= ' + fm(val), L + 40, 300, 34, val === 0 ? C.g : C.w, 'left', 800); if (val === 0) tx(x, `✔ x = ${fm(S.x)} là nghiệm`, L, 370, 32, C.g, 'left', 800); },
    p: 'Nếu tại x = a đa thức P(x) có giá trị bằng 0 thì a là một nghiệm của P(x). Một đa thức khác đa thức không có thể có một nghiệm, nhiều nghiệm hoặc không có nghiệm nào.',
    note: 'Kéo thanh x để thử từng giá trị; cột đã thử được giữ lại trên hình.',
    ans: '2x − 6: nghiệm x = 3.<br>x² − 4: nghiệm x = 2 và x = −2.<br>x² + 1: không có nghiệm.' };
});

/* ---------- Biểu đồ đoạn thẳng: nhiệt độ thay đổi trong ngày ---------- */
sim('bieu-do-doan-thang', LB, '📈', 'Biểu đồ đoạn thẳng', 'Chấm từng số liệu nhiệt độ trong ngày rồi nối lại: đoạn dốc lên là tăng, dốc xuống là giảm, càng dốc thì thay đổi càng nhanh', E => {
  const { S, x } = E; Object.assign(S, { n: 0 }); const HR = [6, 8, 10, 12, 14, 16, 18], TP = [24, 25, 29, 32, 33, 30, 26], P = (h, t) => [150 + (h - 6) / 12 * 680, 470 - (t - 20) / 16 * 360];
  return { tt: 'Nhiệt độ trong ngày thay đổi thế nào?',
    q: () => 'Bảng bên phải ghi nhiệt độ (°C) đo được ở sân trường, cứ 2 giờ một lần, từ 6 giờ đến 18 giờ. <b>Dự đoán: khi vẽ biểu đồ đoạn thẳng, đường nối các điểm có hình dạng thế nào? Nhiệt độ tăng nhanh nhất và giảm nhanh nhất trong khoảng thời gian nào?</b>',
    c: () => 'Mỗi điểm cho biết nhiệt độ tại một thời điểm; các đoạn thẳng nối chúng cho thấy <b>xu hướng</b>. Đoạn dốc lên là nhiệt độ tăng, dốc xuống là giảm; đoạn càng dốc thì thay đổi càng nhanh. Nhiệt độ cao nhất là 33 °C lúc 14 giờ. Tăng nhanh nhất từ 8 đến 10 giờ (tăng 4 °C), giảm nhanh nhất từ 16 đến 18 giờ (giảm 4 °C). Biểu đồ đoạn thẳng dùng để theo dõi một đại lượng <b>thay đổi theo thời gian</b>.',
    btns: () => [[S.n < 7 ? '▶ Chấm điểm tiếp theo' : '✔ Đã vẽ xong biểu đồ', () => { if (S.n < 7) S.n++; }, 'pri'], ['⏩ Vẽ hết', () => { S.n = 7; }], ['↺ Xoá biểu đồ', () => { S.n = 0; }]],
    top: () => S.n ? `Đã chấm ${S.n}/7 điểm · ${HR[S.n - 1]} giờ: ${TP[S.n - 1]} °C` : 'Chưa chấm điểm nào',
    draw() { for (let t = 20; t <= 36; t += 2) { sg(x, P(6, t), P(18, t), t === 20 ? C.w : C.grid, t === 20 ? 4 : 2); tx(x, String(t), P(6, t)[0] - 14, P(6, t)[1], 22, C.d, 'right'); } HR.forEach(h => { sg(x, P(h, 20), P(h, 36), h === 6 ? C.w : C.grid, h === 6 ? 4 : 2); tx(x, String(h), P(h, 20)[0], 496, 22, C.d); });
      tx(x, 'nhiệt độ (°C)', 150, 76, 22, C.w); tx(x, 'thời gian (giờ)', 490, 536, 22, C.w);
      for (let i = 1; i < S.n; i++) { const hot = S.show && (i === 2 || i === 6); sg(x, P(HR[i - 1], TP[i - 1]), P(HR[i], TP[i]), hot ? C.r : C.b, hot ? 8 : 5); if (hot) { const m = P((HR[i - 1] + HR[i]) / 2, (TP[i - 1] + TP[i]) / 2); tx(x, i === 2 ? '+4 °C' : '−4 °C', m[0] + (i === 2 ? -52 : 56), m[1], 24, C.r, 'center', 800); } }
      for (let i = 0; i < S.n; i++) { const q = P(HR[i], TP[i]), mx = S.show && i === 4; if (i === S.n - 1 && S.n < 7) { sg(x, q, P(HR[i], 20), C.y, 2, [6, 6]); sg(x, q, P(6, TP[i]), C.y, 2, [6, 6]); } dot(x, q, mx ? 13 : 9, mx ? C.y : C.b); tx(x, String(TP[i]), q[0], q[1] - 26, 24, mx ? C.y : C.w, 'center', 800); }
      const L = 950; tx(x, 'Giờ', L + 60, 100, 26, C.d, 'center'); tx(x, 'Nhiệt độ (°C)', L + 250, 100, 26, C.d, 'center'); sg(x, [L, 122], [L + 380, 122], C.d, 2); HR.forEach((h, i) => { const y = 156 + i * 46, cur = i === S.n - 1; tx(x, String(h), L + 60, y, 28, cur ? C.y : i < S.n ? C.w : C.d, 'center', 700); tx(x, String(TP[i]), L + 250, y, 28, cur ? C.y : i < S.n ? C.w : C.d, 'center', 700); }); },
    p: 'Biểu đồ đoạn thẳng biểu diễn sự thay đổi của một đại lượng theo thời gian. Mỗi điểm ứng với một số liệu; các đoạn thẳng nối các điểm liên tiếp cho thấy đại lượng tăng hay giảm.',
    note: 'Số liệu nhiệt độ trong mô phỏng là số giả định.',
    ans: 'Cao nhất 33 °C lúc 14 giờ; thấp nhất 24 °C lúc 6 giờ.<br>Tăng nhanh nhất: 8 giờ đến 10 giờ (+4 °C). Giảm nhanh nhất: 16 giờ đến 18 giờ (−4 °C).' };
});
})();
