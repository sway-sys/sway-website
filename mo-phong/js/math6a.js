/* Toán 6 – Số tự nhiên. Theo Chương trình môn Toán 2018 (Thông tư 32/2018/TT-BGDĐT), phần lớp 6. */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc, mkSim } = Lab.km, { circ, arrow } = Lab.km10, { T, chip, hid, L } = Lab.km12;
const GR6 = 'Toán 6 · ', base = mkSim(GR6);
const two = els => { const d = document.createElement('div'); d.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;column-gap:26px'; els.forEach(e => d.appendChild(e)); return [d]; };
const sim = (id, lesson, icon, title, desc, make) => base(id, lesson, icon, title, desc, E => { const o = make(E), ex = o.extra; if (ex) o.extra = () => { const a = ex(); return a.length >= 2 ? two(a) : a; }; return o; });
const FY = 'rgba(255,216,74,.38)', FB = 'rgba(111,182,255,.38)', FG = 'rgba(95,208,138,.40)', FR = 'rgba(255,122,106,.36)', FD = 'rgba(159,176,216,.16)';
/* trục số nằm ngang: trả về hàm đổi giá trị → toạ độ */
const nl = (x, X0, X1, y, a, b, st = 1, lab = 1, f = v => String(v), size = 22) => { const P = v => [X0 + (v - a) / (b - a) * (X1 - X0), y]; sg(x, [X0 - 24, y], [X1 + 20, y], C.w, 3); arrow(x, [X1 + 10, y], [X1 + 34, y], C.w, 3, 14); const n = Math.round((b - a) / st); for (let i = 0; i <= n; i++) { const v = a + i * st, p = P(v); sg(x, [p[0], y - 9], [p[0], y + 9], C.w, 2.5); if (lab && i % lab === 0) tx(x, f(v), p[0], y + 32, size, C.d); } return P; };
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), lcm = (a, b) => a / gcd(a, b) * b;
/* thanh phân số: n phần bằng nhau, tô k phần */
const bar = (x, X, Y, w, h, n, k, fill, col = C.w) => { for (let i = 0; i < n; i++) rc(x, X + i * w / n, Y, w / n, h, i < k ? fill : null, col, 2); };
Lab.km6 = { GR6, sim, FY, FB, FG, FR, FD, nl, gcd, lcm, bar };
const L1 = 'Số tự nhiên';

/* ---------- Tập hợp ---------- */
sim('tap-hop-va-phan-tu', L1, '🫧', 'Tập hợp và phần tử', 'Cho một tập hợp bằng cách nêu tính chất đặc trưng, rồi viết lại bằng cách liệt kê. Chọn một số và xét xem nó thuộc hay không thuộc tập hợp', E => {
  const { S, x } = E; Object.assign(S, { k: 0, n: 5 }); const DS = [['Số tự nhiên nhỏ hơn 8', 'A = {x ∈ ℕ | x < 8}', v => v < 8], ['Số chẵn nhỏ hơn 13', 'A = {x | x là số chẵn, x < 13}', v => v % 2 === 0 && v < 13], ['Ước của 12', 'A = {x ∈ ℕ | 12 chia hết cho x}', v => v > 0 && 12 % v === 0]];
  const els = () => Array.from({ length: 16 }, (_, i) => i).filter(DS[S.k][2]);
  return { tt: () => `Số ${S.n} có thuộc tập hợp A không?`, chips: chip(S, DS.map(q => q[0])),
    q: () => `Tập hợp A gồm các <b>${DS[S.k][0][0].toLowerCase() + DS[S.k][0].slice(1)}</b>, viết là ${DS[S.k][1]}. <b>Dự đoán: A gồm những phần tử nào, có bao nhiêu phần tử? Số ${S.n} thuộc A hay không thuộc A?</b>`,
    c: () => { const e = els(), inn = e.includes(S.n); return `Liệt kê các phần tử: <b>A = {${e.join('; ')}}</b>, có ${e.length} phần tử. Mỗi phần tử chỉ viết một lần, thứ tự tuỳ ý, ngăn cách bằng dấu chấm phẩy. Số ${S.n} ${inn ? 'có mặt trong A' : 'không có mặt trong A'}: viết <b>${S.n} ${inn ? '∈' : '∉'} A</b>. Có hai cách cho một tập hợp: <b>liệt kê các phần tử</b>, hoặc <b>chỉ ra tính chất đặc trưng</b> của các phần tử. Tập hợp các số tự nhiên là ℕ = {0; 1; 2; 3; …}; bỏ số 0 đi được ℕ*.`; },
    extra: () => [E.sl('Số cần xét', 0, 15, 1, 'n', v => v)],
    top: () => DS[S.k][1],
    draw() { const e = els(), inn = e.includes(S.n), cx = 330, cy = 300; x.save(); x.beginPath(); x.ellipse(cx, cy, 270, 180, 0, 0, 7); x.fillStyle = 'rgba(111,182,255,.14)'; x.fill(); x.strokeStyle = C.b; x.lineWidth = 4; x.stroke(); x.restore(); tx(x, 'A', cx - 240, cy - 170, 40, C.b, 'center', 800);
      if (S.show) e.forEach((v, i) => { const a = i / e.length * 6.283 - 1.57, p = [cx + 165 * Math.cos(a), cy + 105 * Math.sin(a)]; if (v === S.n) circ(x, p, 30, C.y, 4, FY); dot(x, [p[0] - 26, p[1] + 4], 4, C.w); tx(x, String(v), p[0], p[1], 34, v === S.n ? C.y : C.w, 'center', 800); });
      else tx(x, '?', cx, cy, 90, C.d, 'center', 800);
      if (!S.show || !inn) { circ(x, [720, 300], 34, C.y, 4, FY); tx(x, String(S.n), 720, 300, 36, C.y, 'center', 800); if (!S.show) tx(x, 'trong hay ngoài?', 720, 360, 20, C.d); }
      T(x, DS[S.k][0], 90, 28, C.b, 800); T(x, 'Liệt kê: A =', 160, 26); T(x, hid(S, '{' + e.join('; ') + '}'), 206, e.length > 6 ? 26 : 32, C.w, 800); T(x, 'Số phần tử: ' + hid(S, String(e.length)), 275, 26, C.d, 700); T(x, 'Số ' + S.n + ':', 370, 28, C.y); T(x, hid(S, S.n + (inn ? ' ∈ A' : ' ∉ A')), 430, 56, inn ? C.g : C.r, 800); if (S.show) T(x, inn ? 'thuộc A' : 'không thuộc A', 480, 26, C.d); },
    p: 'Tập hợp được đặt tên bằng chữ cái in hoa; các phần tử viết trong dấu ngoặc nhọn { }, ngăn cách bằng dấu “;”, mỗi phần tử viết một lần. Kí hiệu a ∈ A (a thuộc A), b ∉ A (b không thuộc A). Hai cách cho tập hợp: liệt kê các phần tử; chỉ ra tính chất đặc trưng. ℕ = {0; 1; 2; 3; …}, ℕ* = {1; 2; 3; …}.',
    ans: 'Số tự nhiên nhỏ hơn 8: A = {0; 1; 2; 3; 4; 5; 6; 7}, 8 phần tử. Số chẵn nhỏ hơn 13: {0; 2; 4; 6; 8; 10; 12}. Ước của 12: {1; 2; 3; 4; 6; 12}.' };
});

/* ---------- Hệ thập phân ---------- */
sim('he-thap-phan-gia-tri-chu-so', L1, '🔢', 'Hệ thập phân: giá trị của chữ số', 'Cùng một chữ số nhưng đứng ở hàng khác nhau thì có giá trị khác nhau. Đổi từng chữ số để thấy số thay đổi bao nhiêu', E => {
  const { S, x } = E; Object.assign(S, { a: 2, b: 3, c: 0, e: 5 }); const HN = ['nghìn', 'trăm', 'chục', 'đơn vị'], PW = [1000, 100, 10, 1], dg = () => [S.a, S.b, S.c, S.e], val = () => dg().reduce((s, v, i) => s + v * PW[i], 0);
  return { tt: () => 'Mỗi chữ số trong số này có giá trị bao nhiêu?',
    q: () => `Số có chữ số hàng nghìn là ${S.a}, hàng trăm ${S.b}, hàng chục ${S.c}, hàng đơn vị ${S.e}. <b>Dự đoán: chữ số ${S.b} ở hàng trăm có giá trị bao nhiêu? Viết số đó thành tổng giá trị các chữ số. Đổi chỗ hai chữ số thì số thay đổi thế nào?</b>`,
    c: () => `<b>${val()} = ${dg().map((v, i) => v + ' × ' + PW[i]).join(' + ')}</b>. Trong hệ thập phân, cứ 10 đơn vị ở một hàng thì làm thành 1 đơn vị ở hàng liền trước nó (10 đơn vị = 1 chục, 10 chục = 1 trăm, 10 trăm = 1 nghìn). Giá trị của chữ số phụ thuộc vị trí: chữ số ${S.b} ở hàng trăm có giá trị ${S.b * 100}, nhưng nếu đứng ở hàng chục chỉ còn ${S.b * 10}. Chỉ với mười chữ số 0, 1, …, 9 ta viết được mọi số tự nhiên.`,
    extra: () => [E.sl('Hàng nghìn', 1, 9, 1, 'a', v => v), E.sl('Hàng trăm', 0, 9, 1, 'b', v => v), E.sl('Hàng chục', 0, 9, 1, 'c', v => v), E.sl('Hàng đơn vị', 0, 9, 1, 'e', v => v)],
    top: () => 'Số ' + val(),
    draw() { const cols = [C.r, C.y, C.g, C.b], fl = [FR, FY, FG, FB]; dg().forEach((v, i) => { const bx = 70 + i * 195; tx(x, String(v), bx + 80, 100, 84, cols[i], 'center', 800); tx(x, 'hàng ' + HN[i], bx + 80, 160, 22, C.d); for (let j = 0; j < v; j++) { const yy = 500 - j * 34; rc(x, bx + 20, yy, 120, 28, fl[i], cols[i], 2); tx(x, String(PW[i]), bx + 80, yy + 15, 18, C.w, 'center', 700); } sg(x, [bx + 10, 534], [bx + 150, 534], C.d, 2); });
      T(x, 'Số: ' + val(), 90, 44, C.w, 800); dg().forEach((v, i) => T(x, 'Chữ số ' + v + ' hàng ' + HN[i] + ':  ' + hid(S, String(v * PW[i])), 170 + i * 50, 26, [C.r, C.y, C.g, C.b][i], 700)); T(x, 'Viết thành tổng:', 400, 24); T(x, hid(S, dg().map((v, i) => v * PW[i]).join(' + ')), 446, 30, C.w, 800); },
    p: 'Trong hệ thập phân, mỗi số tự nhiên được viết bằng các chữ số 0, 1, …, 9; cứ mười đơn vị ở một hàng làm thành một đơn vị ở hàng liền trước. Số có bốn chữ số abcd = a × 1000 + b × 100 + c × 10 + d (a ≠ 0).',
    ans: '2 305 = 2 × 1000 + 3 × 100 + 0 × 10 + 5 = 2000 + 300 + 0 + 5. Chữ số 3 ở hàng trăm có giá trị 300.' };
});

/* ---------- Số La Mã ---------- */
sim('so-la-ma-tu-1-den-30', L1, '🏛️', 'Số La Mã từ 1 đến 30', 'Ghép các thẻ I, V, X để viết các số từ 1 đến 30. Chú ý hai trường hợp đặc biệt: IV là 4 và IX là 9', E => {
  const { S, x } = E; Object.assign(S, { n: 14 }); const parts = n => { const r = []; while (n >= 10) { r.push(['X', 10]); n -= 10; } if (n === 9) { r.push(['IX', 9]); n = 0; } if (n >= 5) { r.push(['V', 5]); n -= 5; } if (n === 4) { r.push(['IV', 4]); n = 0; } while (n >= 1) { r.push(['I', 1]); n--; } return r; };
  return { tt: () => `Số ${S.n} viết bằng chữ số La Mã thế nào?`,
    q: () => `Người La Mã dùng các kí hiệu I (1), V (5), X (10). <b>Dự đoán: số ${S.n} được viết thế nào? Vì sao 4 không viết là IIII mà viết là IV?</b>`,
    c: () => { const p = parts(S.n); return `<b>${S.n} = ${p.map(q => q[1]).join(' + ')} → ${p.map(q => q[0]).join('')}</b>. Quy tắc: viết các kí hiệu từ lớn đến nhỏ rồi cộng giá trị lại; mỗi kí hiệu I, X không viết quá ba lần liền nhau. Vì thế 4 viết là <b>IV</b> (I đứng trước V: 5 − 1) và 9 viết là <b>IX</b> (10 − 1). Số La Mã không có kí hiệu cho số 0 và giá trị của kí hiệu không phụ thuộc vào vị trí như trong hệ thập phân, nên làm tính rất khó.`; },
    extra: () => [E.sl('Số', 1, 30, 1, 'n', v => v)],
    top: () => 'Số ' + S.n,
    draw() { const p = parts(S.n), w = 110, X0 = 430 - p.length * w / 2; tx(x, String(S.n), 430, 120, 100, C.w, 'center', 800); p.forEach((q, i) => { const bx = X0 + i * w, sp = q[0].length > 1; rc(x, bx + 6, 250, w - 12, 150, S.show ? (sp ? FR : q[1] === 10 ? FB : q[1] === 5 ? FG : FY) : FD, S.show ? (sp ? C.r : C.w) : C.d, 3); tx(x, S.show ? q[0] : '?', bx + w / 2, 318, 64, C.w, 'center', 800); if (S.show) tx(x, String(q[1]), bx + w / 2, 380, 24, C.d); });
      T(x, 'I = 1    V = 5    X = 10', 90, 28, C.y, 800); T(x, 'Tách số ' + S.n + ':', 170, 26); T(x, hid(S, p.map(q => q[1]).join(' + ')), 216, 32, C.w, 800); T(x, 'Số La Mã:', 310, 26, C.g); T(x, hid(S, p.map(q => q[0]).join('')), 380, 72, C.g, 800); if (S.show) T(x, 'IV = 4 ;  IX = 9', 470, 26, C.r, 700); },
    p: 'Các số La Mã từ 1 đến 10: I, II, III, IV, V, VI, VII, VIII, IX, X. Thêm X vào bên trái được các số từ 11 đến 20 (XI, …, XX); thêm XX được các số từ 21 đến 30 (XXI, …, XXX). Chữ số La Mã còn dùng trên mặt đồng hồ, đánh số chương mục, thế kỉ.',
    ans: '14 = 10 + 4 → XIV. 19 = 10 + 9 → XIX. 28 = 10 + 10 + 5 + 1 + 1 + 1 → XXVIII. 30 → XXX.' };
});

/* ---------- Thứ tự trong tập hợp số tự nhiên ---------- */
sim('tia-so-va-thu-tu-so-tu-nhien', L1, '📏', 'Tia số và thứ tự các số tự nhiên', 'Mỗi số tự nhiên là một điểm trên tia số. Số nhỏ hơn nằm bên trái. Kéo hai điểm a và b để so sánh', E => {
  const { S, x } = E; Object.assign(S, { a: 7, b: 12 });
  return { tt: () => 'Số nào nhỏ hơn? Điểm nào nằm bên trái?',
    q: () => `Trên tia số, điểm a biểu diễn số ${S.a}, điểm b biểu diễn số ${S.b}. <b>Dự đoán: điểm nào nằm bên trái? Viết kết quả so sánh bằng dấu <, > hoặc =. Số liền trước và số liền sau của ${S.a} là số nào? Có bao nhiêu số tự nhiên nằm giữa a và b?</b>`,
    c: () => { const lo = Math.min(S.a, S.b), hi = Math.max(S.a, S.b); return `<b>${S.a} ${S.a < S.b ? '<' : S.a > S.b ? '>' : '='} ${S.b}</b>${S.a === S.b ? ': hai điểm trùng nhau' : ': điểm ' + lo + ' nằm bên trái điểm ' + hi + ' trên tia số'}. Số liền sau của ${S.a} là ${S.a + 1}${S.a ? ', số liền trước là ' + (S.a - 1) : '; số 0 không có số liền trước vì 0 là số tự nhiên nhỏ nhất'}. Giữa hai số có ${Math.max(0, hi - lo - 1)} số tự nhiên. Tia số kéo dài mãi về bên phải: <b>không có số tự nhiên lớn nhất</b>. Tính chất bắc cầu: nếu a < b và b < c thì a < c.`; },
    extra: () => [E.sl('Số a', 0, 20, 1, 'a', v => v), E.sl('Số b', 0, 20, 1, 'b', v => v)],
    top: () => `a = ${S.a} · b = ${S.b}`,
    draw() { const P = nl(x, 70, 800, 330, 0, 20, 1, 2), pa = P(S.a), pb = P(S.b); dot(x, P(0), 8, C.w); tx(x, 'O', 70, 290, 22, C.d);
      dot(x, pa, 13, C.y); tx(x, 'a', pa[0], pa[1] - 40, 34, C.y, 'center', 800); dot(x, pb, 13, C.b); tx(x, 'b', pb[0], pb[1] - (S.a === S.b ? 80 : 40), 34, C.b, 'center', 800);
      if (S.show && S.a !== S.b) { sg(x, [Math.min(pa[0], pb[0]), 420], [Math.max(pa[0], pb[0]), 420], C.g, 5); tx(x, 'cách nhau ' + Math.abs(S.a - S.b) + ' đơn vị', (pa[0] + pb[0]) / 2, 452, 22, C.g); }
      T(x, 'a = ' + S.a + '      b = ' + S.b, 90, 34, C.w, 800); T(x, 'So sánh:', 170, 26); T(x, hid(S, S.a + (S.a < S.b ? ' < ' : S.a > S.b ? ' > ' : ' = ') + S.b), 235, 60, C.g, 800); T(x, 'Số liền sau của a: ' + hid(S, String(S.a + 1)), 330, 26, C.y); T(x, 'Số liền trước của a: ' + hid(S, S.a ? String(S.a - 1) : 'không có'), 375, 26, C.y); T(x, 'Số các số nằm giữa: ' + hid(S, String(Math.max(0, Math.abs(S.a - S.b) - 1))), 440, 26, C.d); },
    p: 'Trên tia số (nằm ngang, chiều mũi tên từ trái sang phải), nếu a < b thì điểm a nằm bên trái điểm b. Mỗi số tự nhiên có đúng một số liền sau; số 0 không có số liền trước. Không có số tự nhiên lớn nhất. Nếu a < b và b < c thì a < c.',
    ans: '7 < 12: điểm 7 nằm bên trái điểm 12. Liền sau 7 là 8, liền trước là 6. Giữa 7 và 12 có 4 số: 8, 9, 10, 11.' };
});

/* ---------- Phép chia hết và phép chia có dư ---------- */
sim('phep-chia-co-du-xep-hang', L1, '🥚', 'Phép nhân, phép chia và số dư', 'Xếp a quả trứng vào các vỉ, mỗi vỉ b quả. Số vỉ đầy là thương, số quả lẻ ra là số dư. Số dư luôn nhỏ hơn số chia', E => {
  const { S, x } = E; Object.assign(S, { a: 23, b: 6 });
  return { tt: () => `Xếp ${S.a} quả trứng vào vỉ ${S.b} quả: được mấy vỉ, thừa mấy quả?`,
    q: () => `Có ${S.a} quả trứng, xếp vào các vỉ, mỗi vỉ ${S.b} quả. <b>Dự đoán: được bao nhiêu vỉ đầy, còn thừa bao nhiêu quả? Số quả thừa có thể bằng ${S.b} hoặc lớn hơn ${S.b} không? Viết phép tính ứng với cách xếp.</b>`,
    c: () => { const q = Math.floor(S.a / S.b), r = S.a % S.b; return `<b>${S.a} = ${S.b} × ${q} + ${r}</b>: được ${q} vỉ đầy${r ? ', thừa ' + r + ' quả' : ', không thừa quả nào'}. ${r ? `Đây là <b>phép chia có dư</b>: ${S.a} : ${S.b} = ${q} (dư ${r}).` : `Số dư bằng 0: đây là <b>phép chia hết</b>, ${S.a} : ${S.b} = ${q}, và ngược lại ${S.b} × ${q} = ${S.a}.`} Số dư luôn nhỏ hơn số chia (0 ≤ r < ${S.b}): nếu còn thừa từ ${S.b} quả trở lên thì đã xếp thêm được một vỉ nữa. Tổng quát: với a và b ≠ 0 luôn có đúng một cặp số q, r sao cho <b>a = b · q + r, 0 ≤ r < b</b>.`; },
    extra: () => [E.sl('Số trứng a', 1, 48, 1, 'a', v => v), E.sl('Mỗi vỉ b quả', 2, 8, 1, 'b', v => v)],
    top: () => `${S.a} : ${S.b}`,
    draw() { const q = Math.floor(S.a / S.b), r = S.a % S.b, cw = Math.min(64, 760 / Math.max(S.b, 8) * 1), rows = q + (r ? 1 : 0), rh = Math.min(64, 440 / Math.max(rows, 6)), rad = Math.min(cw, rh) * 0.34;
      for (let i = 0; i < S.a; i++) { const row = Math.floor(i / S.b), col = i % S.b, full = row < q, p = [90 + col * cw + cw / 2, 90 + row * rh + rh / 2]; if (col === 0 && full) rc(x, 90 - 4, 90 + row * rh + 3, S.b * cw + 8, rh - 6, S.show ? FB : FD, S.show ? C.b : C.d, 2); x.save(); x.beginPath(); x.ellipse(p[0], p[1], rad * 0.82, rad, 0, 0, 7); x.fillStyle = full || !S.show ? '#f3e2c0' : C.r; x.fill(); x.restore(); }
      if (S.show && r) tx(x, 'thừa ' + r, 90 + r * cw + 60, 90 + q * rh + rh / 2, 24, C.r, 'center', 800);
      T(x, S.a + ' quả, mỗi vỉ ' + S.b + ' quả', 90, 28, C.w, 800); T(x, 'Số vỉ đầy (thương):', 170, 26, C.b); T(x, hid(S, String(q)), 225, 52, C.b, 800); T(x, 'Số quả thừa (số dư):', 300, 26, C.r); T(x, hid(S, String(r)), 355, 52, C.r, 800); T(x, 'Viết thành phép tính:', 430, 24); T(x, hid(S, S.a + ' = ' + S.b + ' × ' + q + ' + ' + r), 478, 34, C.w, 800); },
    p: 'Phép nhân a × b là tổng của b số hạng bằng a. Phép chia hết: a : b = q khi a = b · q. Phép chia có dư: a = b · q + r với 0 < r < b; q là thương, r là số dư. Số dư bao giờ cũng nhỏ hơn số chia.',
    ans: '23 = 6 × 3 + 5: được 3 vỉ, thừa 5 quả. 24 = 6 × 4: chia hết, được 4 vỉ.' };
});

/* ---------- Tính chất của phép cộng và phép nhân ---------- */
sim('tinh-chat-phep-nhan-bang-o-vuong', L1, '🧮', 'Tính chất của phép nhân qua bảng ô vuông', 'Đếm số ô của một bảng theo hai cách khác nhau để thấy tính chất giao hoán, kết hợp và phân phối của phép nhân đối với phép cộng', E => {
  const { S, x } = E; Object.assign(S, { k: 2, a: 4, b: 5, c: 3 }); const NM = ['Giao hoán', 'Kết hợp', 'Phân phối'];
  const grid = (X, Y, r, c, s, fill, col, split) => { for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) rc(x, X + j * s, Y + i * s, s - 3, s - 3, split !== undefined && j >= split ? FY : fill, split !== undefined && j >= split ? C.y : col, 1.5); };
  return { tt: () => ['Đổi chỗ hai thừa số thì tích có đổi không?', 'Nhóm các thừa số kiểu nào cũng được?', 'Nhân một số với một tổng thế nào?'][S.k], chips: chip(S, NM),
    q: () => [`Bảng thứ nhất có ${S.a} hàng, mỗi hàng ${S.b} ô; bảng thứ hai có ${S.b} hàng, mỗi hàng ${S.a} ô. <b>Dự đoán: hai bảng có cùng số ô không? Vì sao?</b>`,
      `Có ${S.c} tấm bảng, mỗi tấm ${S.a} hàng, mỗi hàng ${S.b} ô. Tính số ô theo hai cách: (${S.a} × ${S.b}) × ${S.c} hoặc ${S.a} × (${S.b} × ${S.c}). <b>Dự đoán: hai cách có cho cùng kết quả không? Cách nào dễ nhẩm hơn?</b>`,
      `Một bảng có ${S.a} hàng; mỗi hàng gồm ${S.b} ô xanh và ${S.c} ô vàng. <b>Dự đoán: tính tổng số ô theo hai cách thế nào?</b>`][S.k],
    c: () => [`Xoay bảng thứ nhất một góc vuông thì được bảng thứ hai, số ô không đổi: <b>${S.a} × ${S.b} = ${S.b} × ${S.a} = ${S.a * S.b}</b>. Tính chất <b>giao hoán</b>: a · b = b · a (phép cộng cũng vậy: a + b = b + a).`,
      `(${S.a} × ${S.b}) × ${S.c} = ${S.a * S.b} × ${S.c} = ${S.a * S.b * S.c}; ${S.a} × (${S.b} × ${S.c}) = ${S.a} × ${S.b * S.c} = ${S.a * S.b * S.c}. Tính chất <b>kết hợp</b>: (a · b) · c = a · (b · c). Nhờ giao hoán và kết hợp, ta được phép đổi chỗ và nhóm các thừa số sao cho dễ nhẩm, ví dụ 25 × 7 × 4 = (25 × 4) × 7 = 700.`,
      `Cách 1: mỗi hàng có ${S.b} + ${S.c} = ${S.b + S.c} ô, nên có ${S.a} × ${S.b + S.c} = ${S.a * (S.b + S.c)} ô. Cách 2: đếm riêng ô xanh và ô vàng: ${S.a} × ${S.b} + ${S.a} × ${S.c} = ${S.a * S.b} + ${S.a * S.c} = ${S.a * (S.b + S.c)}. Tính chất <b>phân phối</b>: <b>a · (b + c) = a · b + a · c</b>. Dùng để nhẩm: 12 × 15 = 12 × 10 + 12 × 5 = 180; hoặc gom thừa số chung: 37 × 64 + 37 × 36 = 37 × 100 = 3 700.`][S.k],
    extra: () => [E.sl('a', 1, 6, 1, 'a', v => v), E.sl('b', 1, 6, 1, 'b', v => v), E.sl('c', 1, 5, 1, 'c', v => v)],
    top: () => NM[S.k] + ` · a = ${S.a}, b = ${S.b}` + (S.k ? `, c = ${S.c}` : ''),
    draw() { const a = S.a, b = S.b, c = S.c;
      if (S.k === 0) { const s = 46; grid(80, 150, a, b, s, FB, C.b); tx(x, a + ' × ' + b, 80 + b * s / 2, 120, 26, C.b, 'center', 800); grid(470, 150, b, a, s, FG, C.g); tx(x, b + ' × ' + a, 470 + a * s / 2, 120, 26, C.g, 'center', 800); }
      if (S.k === 1) { const s = Math.min(34, 760 / (b * c + c)); for (let t = 0; t < c; t++) { grid(70 + t * (b * s + 20), 170, a, b, s, FB, C.b); } tx(x, c + ' tấm, mỗi tấm ' + a + ' × ' + b + ' ô', 70, 130, 24, C.b, 'left', 700); if (S.show) { rc(x, 62, 162, c * (b * s + 20) - 4, s + 2, null, C.y, 3); tx(x, 'một hàng dài: ' + b + ' × ' + c + ' ô', 70, 190 + a * s + 20, 22, C.y, 'left'); } }
      if (S.k === 2) { const s = Math.min(56, 760 / (b + c)); grid(80, 150, a, b + c, s, FB, C.b, b); tx(x, String(b), 80 + b * s / 2, 120, 28, C.b, 'center', 800); tx(x, String(c), 80 + b * s + c * s / 2, 120, 28, C.y, 'center', 800); tx(x, String(a), 50, 150 + a * s / 2, 28, C.w, 'center', 800); }
      const res = [a * b, a * b * c, a * (b + c)][S.k]; T(x, NM[S.k], 90, 32, C.w, 800);
      if (S.k === 0) { T(x, a + ' × ' + b + ' = ' + hid(S, String(res)), 180, 36, C.b, 800); T(x, b + ' × ' + a + ' = ' + hid(S, String(res)), 240, 36, C.g, 800); T(x, hid(S, 'a · b = b · a'), 350, 40, C.y, 800); }
      if (S.k === 1) { T(x, '(' + a + ' × ' + b + ') × ' + c + ' = ' + hid(S, String(res)), 180, 32, C.b, 800); T(x, a + ' × (' + b + ' × ' + c + ') = ' + hid(S, String(res)), 240, 32, C.y, 800); T(x, hid(S, '(a · b) · c = a · (b · c)'), 350, 32, C.y, 800); }
      if (S.k === 2) { T(x, a + ' × (' + b + ' + ' + c + ') = ' + hid(S, String(res)), 180, 32, C.w, 800); T(x, a + ' × ' + b + ' + ' + a + ' × ' + c + ' = ' + hid(S, a * b + ' + ' + a * c), 240, 28, C.b, 800); T(x, hid(S, '= ' + res), 290, 36, C.g, 800); T(x, hid(S, 'a · (b + c) = a · b + a · c'), 380, 30, C.y, 800); } },
    p: 'Phép cộng và phép nhân số tự nhiên có tính chất giao hoán (a + b = b + a; a · b = b · a), kết hợp ((a + b) + c = a + (b + c); (a · b) · c = a · (b · c)); phép nhân phân phối đối với phép cộng: a · (b + c) = a · b + a · c. Vận dụng để tính nhẩm, tính nhanh một cách hợp lí.',
    ans: '4 × (5 + 3) = 4 × 5 + 4 × 3 = 20 + 12 = 32. Nhẩm: 25 × 7 × 4 = 700; 37 × 64 + 37 × 36 = 3 700.' };
});

/* ---------- Luỹ thừa ---------- */
sim('luy-thua-voi-so-mu-tu-nhien', L1, '🚀', 'Luỹ thừa với số mũ tự nhiên', 'Luỹ thừa là cách viết gọn tích của nhiều thừa số bằng nhau. Đếm số thừa số để hiểu vì sao khi nhân hai luỹ thừa cùng cơ số ta cộng số mũ, khi chia ta trừ số mũ', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 2, m: 5, n: 2 }); const NM = ['Luỹ thừa là gì', 'Nhân cùng cơ số', 'Chia cùng cơ số'], SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', sp = v => String(v).split('').map(q => SUP[+q]).join(''), mm = () => S.k === 2 ? Math.max(S.m, S.n) : S.m, nn = () => S.k === 2 ? Math.min(S.m, S.n) : S.n;
  const tiles = (X, Y, cnt, col, fl, cross = 0) => { for (let i = 0; i < cnt; i++) { rc(x, X + i * 62, Y, 54, 54, i < cross ? FD : fl, i < cross ? C.d : col, 2.5); tx(x, String(S.a), X + i * 62 + 27, Y + 28, 30, i < cross ? C.d : C.w, 'center', 800); if (i < cross) sg(x, [X + i * 62 + 4, Y + 50], [X + i * 62 + 50, Y + 4], C.r, 4); if (i < cnt - 1) tx(x, '·', X + i * 62 + 58, Y + 26, 28, C.d); } };
  return { tt: () => ['Tích của nhiều thừa số bằng nhau viết gọn thế nào?', 'Nhân hai luỹ thừa cùng cơ số thì số mũ thế nào?', 'Chia hai luỹ thừa cùng cơ số thì số mũ thế nào?'][S.k], chips: chip(S, NM),
    q: () => { const a = S.a, m = mm(), n = nn(); return [`Tích ${Array(S.m).fill(a).join(' · ')} có ${S.m} thừa số bằng ${a}. <b>Dự đoán: viết gọn tích này thế nào? Giá trị bằng bao nhiêu? Tăng số mũ thêm 1 thì giá trị gấp lên mấy lần?</b>`,
      `Tính ${a}${sp(m)} · ${a}${sp(n)}. <b>Dự đoán: viết kết quả dưới dạng một luỹ thừa của ${a}. Số mũ mới bằng ${m} × ${n} hay ${m} + ${n}?</b>`,
      `Tính ${a}${sp(m)} : ${a}${sp(n)}. <b>Dự đoán: viết kết quả dưới dạng một luỹ thừa của ${a}. Số mũ mới bằng bao nhiêu?</b>`][S.k]; },
    c: () => { const a = S.a, m = mm(), n = nn(); return [`<b>${a}${sp(S.m)} = ${Array(S.m).fill(a).join(' · ')} = ${a ** S.m}</b>, đọc là “${a} mũ ${S.m}”; ${a} là cơ số, ${S.m} là số mũ (số thừa số). Mỗi lần số mũ tăng 1 thì giá trị gấp lên ${a} lần, nên luỹ thừa lớn rất nhanh. Quy ước a¹ = a; a² còn đọc là “a bình phương”, a³ là “a lập phương”.`,
      `${a}${sp(m)} có ${m} thừa số ${a}, ${a}${sp(n)} có ${n} thừa số ${a}; nhân lại được tích của ${m} + ${n} = ${m + n} thừa số ${a}: <b>${a}${sp(m)} · ${a}${sp(n)} = ${a}${sp(m + n)} = ${a ** (m + n)}</b>. Quy tắc: <b>aᵐ · aⁿ = aᵐ⁺ⁿ</b> (giữ nguyên cơ số, cộng các số mũ).`,
      `Trong ${m} thừa số ${a} của số bị chia, bỏ đi ${n} thừa số (chia cho ${a}${sp(n)}), còn lại ${m - n} thừa số: <b>${a}${sp(m)} : ${a}${sp(n)} = ${a}${sp(m - n)} = ${a ** (m - n)}</b>. Quy tắc: <b>aᵐ : aⁿ = aᵐ⁻ⁿ</b> (a ≠ 0, m ≥ n). Khi m = n ta được a⁰ = 1.`][S.k]; },
    extra: () => [E.sl('Cơ số a', 2, 5, 1, 'a', v => v), E.sl('Số mũ m', 1, 6, 1, 'm', v => v), E.sl('Số mũ n', 1, 5, 1, 'n', v => v)],
    top: () => { const a = S.a, m = mm(), n = nn(); return [a + sp(S.m), a + sp(m) + ' · ' + a + sp(n), a + sp(m) + ' : ' + a + sp(n)][S.k]; },
    draw() { const a = S.a, m = mm(), n = nn();
      if (S.k === 0) { tiles(80, 110, S.m, C.y, FY); tx(x, S.m + ' thừa số ' + a, 80, 200, 24, C.d, 'left'); let v = 1; for (let i = 1; i <= S.m; i++) { v *= a; const h = Math.min(250, 250 * v / a ** S.m), bx = 90 + (i - 1) * 110; rc(x, bx, 520 - h, 70, h, FB, C.b, 2); tx(x, a + sp(i), bx + 35, 545, 24, C.w, 'center', 700); if (S.show || i === 1) tx(x, String(v), bx + 35, 520 - h - 16, v > 9999 ? 18 : 22, C.b, 'center', 700); } }
      if (S.k === 1) { tiles(80, 130, m, C.y, FY); tx(x, a + sp(m), 80, 110, 28, C.y, 'left', 800); tiles(80, 280, n, C.b, FB); tx(x, a + sp(n), 80, 260, 28, C.b, 'left', 800); if (S.show) { const w = Math.min(62, 760 / (m + n)); for (let i = 0; i < m + n; i++) { rc(x, 80 + i * w, 430, w - 8, 54, i < m ? FY : FB, i < m ? C.y : C.b, 2.5); tx(x, String(a), 80 + i * w + (w - 8) / 2, 458, 28, C.w, 'center', 800); } tx(x, 'tất cả ' + (m + n) + ' thừa số', 80, 410, 24, C.g, 'left', 700); } }
      if (S.k === 2) { tiles(80, 150, m, C.y, FY, S.show ? n : 0); tx(x, a + sp(m) + '  (' + m + ' thừa số)', 80, 125, 26, C.y, 'left', 800); tx(x, 'chia cho ' + a + sp(n) + ': bỏ bớt ' + n + ' thừa số', 80, 260, 26, C.r, 'left', 700); if (S.show) tx(x, 'còn lại ' + (m - n) + ' thừa số', 80, 320, 26, C.g, 'left', 800); }
      T(x, [a + sp(S.m), a + sp(m) + ' · ' + a + sp(n), a + sp(m) + ' : ' + a + sp(n)][S.k] + ' =', 100, 44, C.w, 800); const e = [S.m, m + n, m - n][S.k]; T(x, 'Viết dạng luỹ thừa:', 190, 26); T(x, hid(S, a + sp(e)), 250, 64, C.g, 800); T(x, 'Giá trị:', 340, 26); T(x, hid(S, String(a ** e)), 400, 56, C.y, 800); if (S.show) T(x, ['cơ số ' + a + ', số mũ ' + S.m, 'aᵐ · aⁿ = aᵐ⁺ⁿ', 'aᵐ : aⁿ = aᵐ⁻ⁿ'][S.k], 480, 30, C.d, 700); },
    p: 'Luỹ thừa bậc n của a là tích của n thừa số bằng nhau, mỗi thừa số bằng a: aⁿ = a · a · … · a (n thừa số, n ≠ 0). Nhân hai luỹ thừa cùng cơ số: aᵐ · aⁿ = aᵐ⁺ⁿ. Chia hai luỹ thừa cùng cơ số: aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0, m ≥ n). Quy ước a¹ = a, a⁰ = 1.',
    ans: '2⁵ = 32. 2⁵ · 2² = 2⁷ = 128. 2⁵ : 2² = 2³ = 8.' };
});

/* ---------- Thứ tự thực hiện các phép tính ---------- */
sim('thu-tu-thuc-hien-phep-tinh', L1, '🪜', 'Thứ tự thực hiện các phép tính', 'Cùng một biểu thức, làm sai thứ tự sẽ ra kết quả khác. Bấm từng bước để thấy phép tính nào được làm trước', E => {
  const { S, x } = E; Object.assign(S, { k: 0, s: 0 });
  const EX = [{ nm: 'Không có ngoặc', st: ['8 + 2 · 3²', '8 + 2 · 9', '8 + 18', '26'], why: ['Luỹ thừa trước: 3² = 9', 'Rồi nhân: 2 · 9 = 18', 'Cuối cùng cộng'], bad: '(8 + 2) · 3² = 90' }, { nm: 'Chỉ nhân và chia', st: ['36 : 6 · 2 + 4', '6 · 2 + 4', '12 + 4', '16'], why: ['Nhân, chia cùng mức: làm từ trái sang phải, 36 : 6 = 6', 'Rồi 6 · 2 = 12', 'Cuối cùng cộng'], bad: '36 : (6 · 2) + 4 = 7' }, { nm: 'Có ba loại ngoặc', st: ['100 : {2 · [52 − (35 − 8)]}', '100 : {2 · [52 − 27]}', '100 : {2 · 25}', '100 : 50', '2'], why: ['Ngoặc tròn trước: 35 − 8 = 27', 'Rồi ngoặc vuông: 52 − 27 = 25', 'Rồi ngoặc nhọn: 2 · 25 = 50', 'Cuối cùng chia'], bad: '100 : 2 · 52 − 35 − 8 = 2 557' }];
  const stp = () => S.show ? EX[S.k].st.length - 1 : Math.min(S.s, EX[S.k].st.length - 1);
  return { tt: () => 'Phép tính nào phải làm trước?', chips: chip(S, EX.map(e => e.nm), () => { S.s = 0; }),
    q: () => `Tính giá trị của biểu thức <b>${EX[S.k].st[0]}</b>. <b>Dự đoán: phép tính nào làm trước tiên? Kết quả cuối cùng là bao nhiêu? Bấm “Bước tiếp” để kiểm tra từng bước.</b>`,
    c: () => { const e = EX[S.k]; return `<b>${e.st.join(' = ')}</b>. Thứ tự: <b>luỹ thừa → nhân và chia → cộng và trừ</b>; các phép tính cùng mức thì làm từ trái sang phải. Nếu có dấu ngoặc: <b>ngoặc tròn ( ) → ngoặc vuông [ ] → ngoặc nhọn { }</b>. Làm sai thứ tự sẽ ra kết quả khác hẳn, ví dụ ${e.bad}.`; },
    btns: () => [['👉 Bước tiếp', () => { S.s = Math.min(S.s + 1, EX[S.k].st.length - 1); }, 'pri'], ['↺ Làm lại', () => { S.s = 0; S.show = false; }]],
    top: () => EX[S.k].st[0],
    draw() { const e = EX[S.k], n = stp(); e.st.forEach((s, i) => { if (i > n) return; const y = 110 + i * 88, last = i === e.st.length - 1; tx(x, (i ? '= ' : '') + s, 70, y, last ? 60 : 44, last ? C.g : i === n ? C.y : C.w, 'left', 800); if (i < n) tx(x, e.why[i], 110, y + 44, 22, C.d, 'left'); });
      T(x, 'Bước ' + n + ' / ' + (e.st.length - 1), 90, 28, C.d, 700, 960); T(x, 'Kết quả:', 170, 28, C.w, 400, 960); T(x, n === e.st.length - 1 ? e.st[n] : '?', 250, 90, C.g, 800, 960); if (S.show) { T(x, 'Làm sai thứ tự:', 370, 24, C.r, 700, 960); T(x, e.bad, 412, 24, C.r, 700, 960); } },
    p: 'Biểu thức không có dấu ngoặc: luỹ thừa → nhân và chia → cộng và trừ; nếu chỉ có cộng trừ hoặc chỉ có nhân chia thì thực hiện từ trái sang phải. Biểu thức có dấu ngoặc: ( ) → [ ] → { }.',
    ans: '8 + 2 · 3² = 26. 36 : 6 · 2 + 4 = 16. 100 : {2 · [52 − (35 − 8)]} = 2.' };
});

/* ---------- Bài toán thực tế: đi mua đồ dùng học tập ---------- */
sim('mua-do-dung-hoc-tap', L1, '🛒', 'Mua đồ dùng học tập: tính tiền', 'Chọn số vở, bút, thước cần mua rồi tính tổng số tiền và tiền thừa. Với số tiền đang có thì mua được nhiều nhất bao nhiêu quyển vở?', E => {
  const { S, x } = E; Object.assign(S, { v: 6, b: 4, t: 1, m: 100 }); const IT = [['Vở', 8, 'v', '📓'], ['Bút bi', 5, 'b', '🖊️'], ['Thước', 12, 't', '📏']], tot = () => IT.reduce((s, i) => s + i[1] * S[i[2]], 0);
  return { tt: () => 'Phải trả bao nhiêu tiền? Được thối lại bao nhiêu?',
    q: () => `Giá: vở 8 nghìn đồng một quyển, bút bi 5 nghìn đồng một chiếc, thước 12 nghìn đồng một chiếc. Bạn mua ${S.v} quyển vở, ${S.b} chiếc bút, ${S.t} chiếc thước và đưa cô bán hàng ${S.m} nghìn đồng. <b>Dự đoán: tổng số tiền phải trả? Có đủ tiền không, được thối lại bao nhiêu? Nếu dùng cả ${S.m} nghìn chỉ để mua vở thì mua được nhiều nhất mấy quyển?</b>`,
    c: () => { const s = tot(), q = Math.floor(S.m / 8), r = S.m % 8; return `Tổng tiền: ${IT.map(i => S[i[2]] + ' × ' + i[1]).join(' + ')} = ${IT.map(i => S[i[2]] * i[1]).join(' + ')} = <b>${s} nghìn đồng</b> (nhân trước, cộng sau). ${s <= S.m ? `Tiền thối lại: ${S.m} − ${s} = <b>${S.m - s} nghìn đồng</b>.` : `<b>Không đủ tiền</b>: còn thiếu ${s - S.m} nghìn đồng.`} Chỉ mua vở: ${S.m} : 8 = ${q}${r ? ' (dư ' + r + ')' : ''}, nên mua được nhiều nhất <b>${q} quyển</b>${r ? ', còn thừa ' + r + ' nghìn đồng' : ''}: ở đây thương của phép chia có dư mới là đáp số, không làm tròn lên.`; },
    extra: () => [E.sl('Số vở', 0, 12, 1, 'v', v => v), E.sl('Số bút', 0, 12, 1, 'b', v => v), E.sl('Số thước', 0, 4, 1, 't', v => v), E.sl('Tiền mang theo', 50, 200, 10, 'm', v => v + ' nghìn')],
    top: () => `${S.v} vở · ${S.b} bút · ${S.t} thước · có ${S.m} nghìn`,
    draw() { IT.forEach((it, i) => { const y = 110 + i * 130, n = S[it[2]]; tx(x, it[0] + ': ' + it[1] + ' nghìn', 70, y, 26, C.w, 'left', 800); for (let j = 0; j < n; j++) tx(x, it[3], 90 + j * 56, y + 56, 40, C.w); tx(x, n + ' × ' + it[1] + ' = ' + hid(S, String(n * it[1])), 780, y, 26, [C.b, C.y, C.g][i], 'right', 800); });
      const s = tot(); T(x, 'Tổng tiền phải trả:', 90, 26, C.w); T(x, hid(S, s + ' nghìn đồng'), 145, 40, C.y, 800); T(x, 'Đưa ' + S.m + ' nghìn, ' + (S.show && s > S.m ? 'còn thiếu:' : 'thối lại:'), 230, 26); T(x, hid(S, Math.abs(S.m - s) + ' nghìn đồng'), 285, 40, s <= S.m ? C.g : C.r, 800); T(x, S.m + ' nghìn mua nhiều nhất:', 380, 26); T(x, hid(S, Math.floor(S.m / 8) + ' quyển vở'), 435, 40, C.b, 800); if (S.show) T(x, S.m + ' : 8 = ' + Math.floor(S.m / 8) + (S.m % 8 ? ' (dư ' + S.m % 8 + ')' : ''), 490, 26, C.d); },
    p: 'Giải quyết vấn đề thực tiễn gắn với các phép tính: tính tiền mua sắm (nhân rồi cộng), tính tiền thừa (trừ), tính lượng hàng mua được từ số tiền đã có (chia, lấy thương của phép chia có dư).',
    note: 'Giá các món đồ là số liệu giả định.',
    ans: '6 × 8 + 4 × 5 + 1 × 12 = 48 + 20 + 12 = 80 nghìn; thối lại 20 nghìn. 100 : 8 = 12 (dư 4): mua được nhiều nhất 12 quyển vở.' };
});
})();
