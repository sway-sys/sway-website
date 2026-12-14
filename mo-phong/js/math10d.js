/* Toán 10 – Hệ thức lượng trong tam giác; Vectơ */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc, arc, len } = Lab.km, { sim, circ, arrow } = Lab.km10;
const LH = 'Hệ thức lượng trong tam giác', LV = 'Vectơ', D = Math.PI / 180;
/* nhãn vectơ: chữ có mũi tên nhỏ phía trên */
const vl = (x, s, px, py, size, col) => { tx(x, s, px, py, size, col, 'center', 800); const w = s.length * size * 0.32; arrow(x, [px - w, py - size * 0.62], [px + w + 4, py - size * 0.62], col, 2, 8); };
Lab.km10.vl = vl;

/* ---------- Giá trị lượng giác của góc từ 0° đến 180° ---------- */
sim('gia-tri-luong-giac-0-180', LH, '🌓', 'Giá trị lượng giác của góc tù', 'Điểm M chạy trên nửa đường tròn đơn vị: hoành độ là cos α, tung độ là sin α. Khi góc vượt quá 90°, cos đổi dấu còn sin vẫn dương; so với góc bù của nó', E => {
  const { S, x } = E; Object.assign(S, { al: 130, rd: 0, bu: 0 }); const O = [450, 480], R = 340, P = a => [O[0] + R * Math.cos(a * D), O[1] - R * Math.sin(a * D)];
  return { tt: () => `sin ${S.al}° và cos ${S.al}° bằng bao nhiêu?`,
    q: () => `Nửa đường tròn tâm O bán kính 1. Điểm M trên nửa đường tròn sao cho góc xOM = α = ${S.al}°. Định nghĩa: cos α là hoành độ, sin α là tung độ của M. <b>Dự đoán: khi α là góc tù, sin α và cos α mang dấu gì? Chúng liên hệ thế nào với sin, cos của góc bù ${180 - S.al}°?</b>`,
    c: () => { const a = S.al, s = Math.sin(a * D), c = Math.cos(a * D); return `M có toạ độ (${fm(c, 3)}; ${fm(s, 3)}) nên <b>cos ${a}° = ${fm(c, 3)}</b>, <b>sin ${a}° = ${fm(s, 3)}</b>${a === 90 ? '; tan 90° không xác định' : `, tan ${a}° = ${fm(s / c, 3)}`}. Trên nửa đường tròn, tung độ luôn không âm nên <b>sin α ≥ 0</b>; hoành độ âm khi M ở bên trái trục tung nên <b>cos α &lt; 0 khi α tù</b>. Điểm M′ ứng với góc bù ${180 - a}° đối xứng với M qua trục tung: cùng tung độ, hoành độ đối nhau. Vậy sin(180° − α) = sin α, cos(180° − α) = −cos α. Với hai góc phụ nhau: sin(90° − α) = cos α.`; },
    btns: () => [[S.rd ? '🙈 Ẩn toạ độ của M' : '📍 Đọc toạ độ của M', () => { S.rd = 1 - S.rd; }, 'pri'], [S.bu ? '🙈 Ẩn góc bù' : `🔁 Vẽ góc bù ${180 - S.al}°`, () => { S.bu = 1 - S.bu; }]],
    extra: () => [E.sl('Góc α', 0, 180, 5, 'al', v => v + '°')],
    top: () => `α = ${S.al}°` + (S.rd || S.show ? ` · cos α = ${fm(Math.cos(S.al * D), 3)} · sin α = ${fm(Math.sin(S.al * D), 3)}` : ''),
    draw() { const a = S.al, M = P(a), rd = S.rd || S.show, bu = S.bu || S.show, s = Math.sin(a * D), c = Math.cos(a * D); sg(x, [O[0] - R - 50, O[1]], [O[0] + R + 50, O[1]], C.w, 3); sg(x, [O[0], O[1] + 30], [O[0], O[1] - R - 40], C.w, 3);
      x.beginPath(); x.arc(O[0], O[1], R, Math.PI, 0); x.strokeStyle = C.d; x.lineWidth = 4; x.stroke(); tx(x, '1', O[0] + R, O[1] + 24, 22, C.d); tx(x, '−1', O[0] - R, O[1] + 24, 22, C.d); tx(x, '1', O[0] - 18, O[1] - R - 4, 22, C.d); tx(x, 'O', O[0] - 18, O[1] + 22, 24, C.w); tx(x, 'x', O[0] + R + 60, O[1] + 20, 22, C.w); tx(x, 'y', O[0] + 18, O[1] - R - 34, 22, C.w);
      if (bu) { const M2 = P(180 - a); sg(x, O, M2, C.p, 3, [10, 7]); sg(x, M, M2, C.p, 2, [6, 6]); dot(x, M2, 9, C.p); tx(x, 'M′', M2[0] + (c > 0 ? -26 : 26), M2[1] - 22, 26, C.p, 'center', 800); }
      if (a > 0) arc(x, O, [O[0] + 10, O[1]], M, 54, C.y, 'rgba(255,216,74,.25)'); sg(x, O, M, C.y, 5); sg(x, M, [M[0], O[1]], C.r, 5); sg(x, O, [M[0], O[1]], C.b, 7); dot(x, M, 10, C.y); tx(x, 'M', M[0] + (c >= 0 ? 26 : -26), M[1] - 22, 28, C.y, 'center', 800);
      const L = 940; tx(x, `α = ${a}°`, L, 110, 38, C.y, 'left', 800); tx(x, 'cos α = ' + (rd ? fm(c, 3) : '?'), L, 200, 34, C.b, 'left', 800); tx(x, '(hoành độ của M)', L, 238, 20, C.d, 'left'); tx(x, 'sin α = ' + (rd ? fm(s, 3) : '?'), L, 310, 34, C.r, 'left', 800); tx(x, '(tung độ của M)', L, 348, 20, C.d, 'left');
      if (bu) { tx(x, `Góc bù: ${180 - a}°`, L, 430, 28, C.p, 'left', 800); if (rd) tx(x, `cos = ${fm(-c, 3)} · sin = ${fm(s, 3)}`, L, 470, 24, C.p, 'left', 700); } },
    p: 'Với 0° ≤ α ≤ 180°, lấy M(x₀; y₀) trên nửa đường tròn đơn vị sao cho góc xOM = α. Khi đó sin α = y₀, cos α = x₀, tan α = y₀/x₀ (x₀ ≠ 0), cot α = x₀/y₀ (y₀ ≠ 0). Góc bù nhau: sin bằng nhau, cos, tan, cot đối nhau.',
    ans: 'sin 130° = sin 50° ≈ 0,766; cos 130° = −cos 50° ≈ −0,643.' };
});

/* ---------- Định lí côsin và công thức diện tích ---------- */
sim('dinh-li-cosin', LH, '📐', 'Định lí côsin', 'Giữ nguyên hai cạnh b, c và mở dần góc A: cạnh a dài ra. Khi A = 90° ta có lại định lí Pythagore; phần chênh lệch chính là 2bc · cos A', E => {
  const { S, x } = E; Object.assign(S, { b: 5, c: 6, A: 60, ms: 0, ar: 0 }); const PA = [420, 470], U = 48;
  return { tt: () => `Tam giác có b = ${S.b}, c = ${S.c}, góc A = ${S.A}°: cạnh a dài bao nhiêu?`,
    q: () => `Tam giác ABC có AC = b = ${S.b}, AB = c = ${S.c}, góc A = ${S.A}°. <b>Dự đoán: khi góc A tăng, cạnh BC = a thay đổi thế nào? So với a² = b² + c² của tam giác vuông, a² lớn hơn hay nhỏ hơn khi A nhọn, khi A tù?</b>`,
    c: () => { const b = S.b, c = S.c, A = S.A, cs = Math.cos(A * D), a2 = b * b + c * c - 2 * b * c * cs; return `<b>a² = b² + c² − 2bc · cos A</b> = ${b * b} + ${c * c} − 2 · ${b} · ${c} · (${fm(cs, 3)}) = ${fm(a2, 2)}, nên <b>a ≈ ${fm(Math.sqrt(a2), 2)}</b>. ${A === 90 ? 'Với A = 90°, cos A = 0: đây chính là định lí Pythagore.' : A < 90 ? 'A nhọn: cos A &gt; 0 nên a² <b>nhỏ hơn</b> b² + c².' : 'A tù: cos A &lt; 0 nên a² <b>lớn hơn</b> b² + c².'} Diện tích: đường cao hạ từ C là h = b · sin A = ${fm(b * Math.sin(A * D), 2)}, nên <b>S = ½ · b · c · sin A</b> ≈ ${fm(0.5 * b * c * Math.sin(A * D), 2)}. Biết hai cạnh và góc xen giữa là tính được cạnh thứ ba và diện tích.`; },
    btns: () => [[S.ms ? '🙈 Ẩn số đo cạnh a' : '📏 Đo cạnh a', () => { S.ms = 1 - S.ms; }, 'pri'], [S.ar ? '🙈 Ẩn đường cao' : '📐 Vẽ đường cao, tính diện tích', () => { S.ar = 1 - S.ar; }]],
    extra: () => [E.sl('Góc A', 20, 150, 5, 'A', v => v + '°'), E.sl('Cạnh b', 3, 8, 1, 'b', v => String(v)), E.sl('Cạnh c', 3, 8, 1, 'c', v => String(v))],
    top: () => { const a = Math.sqrt(S.b * S.b + S.c * S.c - 2 * S.b * S.c * Math.cos(S.A * D)); return `b = ${S.b}, c = ${S.c}, A = ${S.A}°` + (S.ms || S.show ? ` · a ≈ ${fm(a, 2)}` : ''); },
    draw() { const b = S.b, c = S.c, A = S.A, B = [PA[0] + c * U, PA[1]], Cp = [PA[0] + b * U * Math.cos(A * D), PA[1] - b * U * Math.sin(A * D)], a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(A * D)), ms = S.ms || S.show, ar = S.ar || S.show;
      pg(x, [PA, B, Cp], 'rgba(255,255,255,.06)', null); arc(x, PA, B, Cp, 44, C.y, 'rgba(255,216,74,.25)'); sg(x, PA, B, C.b, 5); sg(x, PA, Cp, C.g, 5); sg(x, B, Cp, C.r, 7);
      if (ar) { const H = [Cp[0], PA[1]]; sg(x, Cp, H, C.p, 4, [10, 7]); if (H[0] < PA[0]) sg(x, H, PA, C.d, 2, [6, 6]); if (H[0] > B[0]) sg(x, B, H, C.d, 2, [6, 6]); dot(x, H, 6, C.p); tx(x, 'h', Cp[0] + (A > 90 ? -22 : 18), (Cp[1] + PA[1]) / 2, 26, C.p, 'center', 800); }
      tx(x, 'A', PA[0] - 22, PA[1] + 22, 28, C.w, 'center', 800); tx(x, 'B', B[0] + 22, B[1] + 22, 28, C.w, 'center', 800); tx(x, 'C', Cp[0], Cp[1] - 26, 28, C.w, 'center', 800);
      tx(x, 'c = ' + c, (PA[0] + B[0]) / 2, PA[1] + 30, 26, C.b, 'center', 800); tx(x, 'b = ' + b, (PA[0] + Cp[0]) / 2 + (A > 90 ? 52 : -46), (PA[1] + Cp[1]) / 2 - (A > 90 ? 26 : 10), 26, C.g, 'center', 800); tx(x, 'a = ' + (ms ? fm(a, 2) : '?'), (B[0] + Cp[0]) / 2 + 60, (B[1] + Cp[1]) / 2 - 10, 28, C.r, 'center', 800);
      const L = 930; tx(x, `A = ${A}°`, L, 100, 34, C.y, 'left', 800); tx(x, `b² + c² = ${b * b + c * c}`, L, 170, 28, C.w, 'left', 700); tx(x, 'a² = ' + (ms ? fm(a * a, 2) : '?'), L, 214, 30, C.r, 'left', 800);
      if (ms) { tx(x, `Chênh lệch: ${fm(b * b + c * c - a * a, 2)}`, L, 270, 26, C.w, 'left', 700); tx(x, `2bc · cos A = ${fm(2 * b * c * Math.cos(A * D), 2)}`, L, 310, 26, C.y, 'left', 800); }
      if (ar) { tx(x, `h = b · sin A = ${fm(b * Math.sin(A * D), 2)}`, L, 390, 26, C.p, 'left', 700); tx(x, `S = ½ · c · h ≈ ${fm(0.5 * b * c * Math.sin(A * D), 2)}`, L, 432, 28, C.p, 'left', 800); } },
    p: 'Định lí côsin: a² = b² + c² − 2bc · cos A (tương tự cho b², c²). Diện tích tam giác: S = ½bc · sin A = ½ac · sin B = ½ab · sin C; còn có S = abc/(4R), S = pr và công thức Heron.',
    ans: 'b = 5, c = 6, A = 60°: a² = 25 + 36 − 30 = 31, a ≈ 5,57; S = ½ · 5 · 6 · sin 60° ≈ 12,99.' };
});

/* ---------- Định lí sin ---------- */
sim('dinh-li-sin', LH, '⭕', 'Định lí sin', 'Giữ dây BC và cho đỉnh A chạy trên đường tròn ngoại tiếp: góc A không đổi; tỉ số giữa mỗi cạnh và sin của góc đối diện luôn bằng đường kính 2R', E => {
  const { S, x } = E; Object.assign(S, { A: 50, t: 0.35, ms: 0 }); const O = [440, 300], R = 230, RU = 5, P = d => [O[0] + R * Math.cos(d * D), O[1] - R * Math.sin(d * D)];
  const tri = () => { const A = S.A, B = P(270 - A), Cc = P(-90 + A), Ap = P(-90 + A + S.t * (360 - 2 * A)), k = RU / R, a = len(B, Cc) * k, b = len(Ap, Cc) * k, c = len(Ap, B) * k, gB = Math.acos((a * a + c * c - b * b) / (2 * a * c)) / D; return { B, Cc, Ap, a, b, c, gB, gC: 180 - A - gB }; };
  return { tt: 'Cạnh và sin của góc đối diện liên hệ thế nào?',
    q: () => `Tam giác ABC nội tiếp đường tròn bán kính R = 5, góc A = ${S.A}°. <b>Dự đoán: khi A chạy trên cung lớn BC, góc A có đổi không? Tính a : sin A, b : sin B, c : sin C rồi so sánh ba kết quả với nhau và với R.</b>`,
    c: () => { const t = tri(); return `Góc A là góc nội tiếp chắn cung BC nên <b>không đổi</b> khi A chạy trên cung lớn. Đo được a ≈ ${fm(t.a, 2)}, b ≈ ${fm(t.b, 2)}, c ≈ ${fm(t.c, 2)}; B ≈ ${fm(t.gB)}°, C ≈ ${fm(t.gC)}°. Ba tỉ số: a/sin A ≈ ${fm(t.a / Math.sin(S.A * D), 2)}; b/sin B ≈ ${fm(t.b / Math.sin(t.gB * D), 2)}; c/sin C ≈ ${fm(t.c / Math.sin(t.gC * D), 2)}: cả ba đều bằng <b>2R = 10</b>. Lí do: kẻ đường kính BD thì tam giác BCD vuông tại C và góc D = góc A, nên a = BD · sin A = 2R · sin A. Định lí sin dùng khi biết một cạnh và hai góc.`; },
    btns: () => [[S.ms ? '🙈 Ẩn các tỉ số' : '🧮 Tính ba tỉ số', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl('Vị trí của A trên cung', 0.08, 0.92, 0.02, 't', () => ''), E.sl('Góc A (đổi dây BC)', 30, 80, 5, 'A', v => v + '°')],
    top: () => { const t = tri(); return `A = ${S.A}° · B ≈ ${fm(t.gB)}° · C ≈ ${fm(t.gC)}°` + (S.ms || S.show ? ' · ba tỉ số đều bằng 2R = 10' : ''); },
    draw() { const t = tri(), ms = S.ms || S.show; circ(x, O, R, C.d, 3); dot(x, O, 6, C.d); tx(x, 'O', O[0] + 18, O[1] + 16, 22, C.d);
      if (S.show) { const Dp = [2 * O[0] - t.B[0], 2 * O[1] - t.B[1]]; sg(x, t.B, Dp, C.p, 3, [10, 7]); sg(x, Dp, t.Cc, C.p, 3, [10, 7]); dot(x, Dp, 7, C.p); tx(x, 'D', Dp[0] + 22, Dp[1] - 14, 26, C.p, 'center', 800); }
      pg(x, [t.Ap, t.B, t.Cc], 'rgba(255,255,255,.06)', null); arc(x, t.Ap, t.B, t.Cc, 40, C.y, 'rgba(255,216,74,.3)'); sg(x, t.B, t.Cc, C.r, 6); sg(x, t.Ap, t.Cc, C.g, 5); sg(x, t.Ap, t.B, C.b, 5);
      [['A', t.Ap], ['B', t.B], ['C', t.Cc]].forEach(([n, p]) => { const u = [(p[0] - O[0]) / R, (p[1] - O[1]) / R]; dot(x, p, 8, C.w); tx(x, n, p[0] + u[0] * 28, p[1] + u[1] * 28, 28, C.w, 'center', 800); });
      const L = 880, rows = [['a', t.a, S.A, 'A', C.r], ['b', t.b, t.gB, 'B', C.g], ['c', t.c, t.gC, 'C', C.b]]; tx(x, 'R = 5', L, 80, 28, C.d, 'left', 700);
      rows.forEach(([n, v, g, gn, col], i) => { const y = 150 + i * 100; tx(x, `${n} ≈ ${fm(v, 2)} · góc ${gn} ≈ ${fm(g)}°`, L, y, 26, col, 'left', 700); tx(x, `${n} : sin ${gn} = ` + (ms ? fm(v / Math.sin(g * D), 2) : '?'), L, y + 38, 30, col, 'left', 800); });
      if (ms) tx(x, '= 2R', L + 330, 480, 36, C.y, 'left', 800); },
    p: 'Định lí sin: trong tam giác ABC với R là bán kính đường tròn ngoại tiếp, a/sin A = b/sin B = c/sin C = 2R.',
    note: 'Số đo trên hình làm tròn nên ba tỉ số có thể lệch nhau ở chữ số cuối.',
    ans: 'R = 5, A = 50°: a = 2R · sin A = 10 · sin 50° ≈ 7,66.' };
});

/* ---------- Giải tam giác: đo chiều cao tháp không tới được chân ---------- */
sim('do-chieu-cao-thap', LH, '🗼', 'Đo chiều cao tháp từ xa', 'Không tới được chân tháp: đứng ở hai điểm A, B thẳng hàng với chân tháp, đo hai góc nhìn lên đỉnh và khoảng cách AB, rồi giải tam giác để tìm chiều cao', E => {
  const { S, x } = E; Object.assign(S, { ab: 24, al: 30, be: 55, st: 0 });
  const cal = () => { const ta = Math.tan(S.al * D), tb = Math.tan(S.be * D), h = S.ab * ta * tb / (tb - ta), bc = S.ab * Math.sin(S.al * D) / Math.sin((S.be - S.al) * D); return { h, bc, bh: h / tb }; };
  return { tt: 'Tháp cao bao nhiêu mét?',
    q: () => `Chân tháp nằm bên kia sông nên không đo trực tiếp được. Tại A nhìn đỉnh tháp C dưới góc ${S.al}°, tiến lại gần ${S.ab} m đến B thì góc nhìn là ${S.be}° (A, B, chân tháp H thẳng hàng). <b>Dự đoán: tam giác nào đã biết đủ một cạnh và hai góc? Từ đó tính chiều cao CH thế nào?</b>`,
    c: () => { const r = cal(); return `Trong tam giác ABC: góc A = ${S.al}°, góc ABC = 180° − ${S.be}° = ${180 - S.be}°, nên góc ACB = ${S.be}° − ${S.al}° = <b>${S.be - S.al}°</b>, cạnh AB = ${S.ab} m. Định lí sin: BC/sin ${S.al}° = AB/sin ${S.be - S.al}° nên BC = ${S.ab} · sin ${S.al}° / sin ${S.be - S.al}° ≈ <b>${fm(r.bc, 2)} m</b>. Tam giác BHC vuông tại H: CH = BC · sin ${S.be}° ≈ <b>${fm(r.h, 2)} m</b>. Chỉ cần thước dây và giác kế, không phải qua sông.`; },
    btns: () => [[S.st < 2 ? ['▶ Bước 1: tính BC bằng định lí sin', '▶ Bước 2: tính CH trong tam giác vuông'][S.st] : '✔ Đã tính xong', () => { if (S.st < 2) S.st++; }, 'pri'], ['↺ Làm lại', () => { S.st = 0; }]],
    extra: () => [E.sl('Khoảng cách AB', 10, 40, 2, 'ab', v => v + ' m'), E.sl('Góc nhìn tại A', 20, 40, 5, 'al', v => v + '°'), E.sl('Góc nhìn tại B', 50, 70, 5, 'be', v => v + '°')],
    top: () => { const r = cal(), st = S.show ? 2 : S.st; return `AB = ${S.ab} m · ${S.al}° và ${S.be}°` + (st > 0 ? ` · BC ≈ ${fm(r.bc, 2)} m` : '') + (st > 1 ? ` · CH ≈ ${fm(r.h, 2)} m` : ''); },
    draw() { const r = cal(), st = S.show ? 2 : S.st, U = Math.min(720 / (S.ab + r.bh), 380 / r.h), GY = 490, H = [840, GY], B = [840 - r.bh * U, GY], A = [B[0] - S.ab * U, GY], Cp = [840, GY - r.h * U];
      rc(x, B[0] + (H[0] - B[0]) * 0.25, GY, (H[0] - B[0]) * 0.5, 22, 'rgba(111,182,255,.45)', null); sg(x, [40, GY], [900, GY], C.w, 4); tx(x, 'sông', (B[0] + H[0]) / 2, GY + 40, 20, C.b);
      pg(x, [[H[0] - 14, GY], [H[0] + 14, GY], [H[0] + 5, Cp[1]], [H[0] - 5, Cp[1]]], 'rgba(255,255,255,.25)', C.w, 2); sg(x, A, Cp, C.y, 3, [10, 7]); sg(x, B, Cp, st > 0 ? C.r : C.g, st > 0 ? 6 : 3, st > 0 ? undefined : [10, 7]); if (st > 1) sg(x, [H[0] + 30, GY], [H[0] + 30, Cp[1]], C.p, 5);
      arc(x, A, [A[0] + 10, GY], Cp, 60, C.y, 'rgba(255,216,74,.25)'); arc(x, B, [B[0] + 10, GY], Cp, 44, C.g, 'rgba(95,208,138,.25)'); tx(x, S.al + '°', A[0] + 88, GY - 20, 22, C.y, 'center', 800); tx(x, S.be + '°', B[0] + 62, GY - 26, 22, C.g, 'center', 800);
      [['A', A], ['B', B], ['H', H]].forEach(([n, p]) => { dot(x, p, 7, C.w); tx(x, n, p[0], GY + 30, 26, C.w, 'center', 800); }); dot(x, Cp, 7, C.w); tx(x, 'C', Cp[0] - 24, Cp[1] - 8, 26, C.w, 'center', 800); tx(x, S.ab + ' m', (A[0] + B[0]) / 2, GY - 18, 24, C.w, 'center', 800);
      const L = 960; tx(x, `Góc ACB = ${S.be}° − ${S.al}° = ${S.be - S.al}°`, L, 110, 24, C.w, 'left', 700); tx(x, 'BC = ' + (st > 0 ? fm(r.bc, 2) + ' m' : '?'), L, 200, 34, C.r, 'left', 800); if (st > 0) tx(x, `= ${S.ab} · sin ${S.al}° : sin ${S.be - S.al}°`, L, 240, 22, C.r, 'left');
      tx(x, 'CH = ' + (st > 1 ? fm(r.h, 2) + ' m' : '?'), L, 330, 38, C.p, 'left', 800); if (st > 1) tx(x, `= BC · sin ${S.be}°`, L, 372, 22, C.p, 'left'); },
    p: 'Giải tam giác là tính các cạnh và góc còn lại khi biết một số yếu tố đủ xác định tam giác. Biết một cạnh và hai góc: dùng định lí sin. Biết hai cạnh và góc xen giữa, hoặc ba cạnh: dùng định lí côsin.',
    note: 'Bỏ qua chiều cao của giác kế và tầm mắt người đo; số liệu giả định.',
    ans: 'AB = 24 m, 30° và 55°: BC = 24 · sin 30° : sin 25° ≈ 28,39 m; CH = BC · sin 55° ≈ 23,26 m.' };
});

/* ---------- Khái niệm vectơ: cùng phương, cùng hướng, bằng nhau ---------- */
sim('vecto-bang-nhau', LV, '↗️', 'Hai vectơ bằng nhau', 'Sáu vectơ trên lưới ô vuông: lọc dần theo cùng phương, cùng hướng, cùng độ dài với vectơ a để thấy hai vectơ bằng nhau phải thoả cả hai điều kiện, bất kể điểm đặt', E => {
  const { S, x } = E; Object.assign(S, { k: 0, ck: 0 }); const U = 56, P = (u, v) => [80 + u * U, 520 - v * U], A0 = [3, 1];
  const VS = [{ n: 'a', o: [1, 6], v: [3, 1] }, { n: 'b', o: [8, 2], v: [3, 1] }, { n: 'c', o: [5, 4], v: [6, 2] }, { n: 'd', o: [5, 7], v: [-3, -1] }, { n: 'e', o: [1, 1], v: [1, 3] }, { n: 'f', o: [10, 7], v: [1.5, 0.5] }, { n: 'g', o: [4, 0.5], v: [3, -1] }];
  const par = v => Math.abs(v[0] * A0[1] - v[1] * A0[0]) < 1e-9, same = v => par(v) && v[0] * A0[0] > 0, eqL = v => Math.abs(Math.hypot(v[0], v[1]) - Math.hypot(3, 1)) < 1e-9;
  const TS = [['Cùng phương với a', par], ['Cùng hướng với a', same], ['Cùng độ dài với a', eqL], ['Bằng a', v => same(v) && eqL(v)]];
  return { tt: () => `Những vectơ nào ${TS[S.k][0].toLowerCase().replace('với a', 'với vectơ a')}?`,
    chips: () => TS.map((t, i) => [t[0], () => { S.k = i; S.ck = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Trên lưới ô vuông có vectơ a (màu vàng) và sáu vectơ b, c, d, e, f, g. <b>Dự đoán: những vectơ nào ${TS[S.k][0].toLowerCase()}? Hai vectơ nằm ở hai chỗ khác nhau có thể bằng nhau không?</b>`,
    c: () => { const hit = VS.slice(1).filter(o => TS[S.k][1](o.v)).map(o => o.n).join(', '); return `${TS[S.k][0]}: <b>${hit || 'không có'}</b>. Cùng phương: giá song song hoặc trùng nhau (b, c, d, f). Trong các vectơ cùng phương mới xét cùng hướng (b, c, f) hay ngược hướng (d). Cùng độ dài: b, d, e, g (đều dài √10). Hai vectơ <b>bằng nhau</b> khi <b>cùng hướng và cùng độ dài</b>: chỉ có b = a, dù điểm đặt khác nhau. Vectơ d cùng độ dài nhưng ngược hướng: đó là vectơ đối của a. Vectơ e, g dài bằng a nhưng khác phương nên không bằng a.`; },
    btns: () => [[S.ck ? '↩ Bỏ tô màu' : '🔍 Kiểm tra', () => { S.ck = 1 - S.ck; }, 'pri']],
    top: () => TS[S.k][0] + (S.ck || S.show ? ': ' + (VS.slice(1).filter(o => TS[S.k][1](o.v)).map(o => o.n).join(', ') || 'không có') : ''),
    draw() { const ck = S.ck || S.show; for (let i = 0; i <= 13; i++) sg(x, P(i, 0), P(i, 8), C.grid, 2); for (let j = 0; j <= 8; j++) sg(x, P(0, j), P(13, j), C.grid, 2);
      VS.forEach((o, i) => { const hit = i > 0 && ck && TS[S.k][1](o.v), col = i === 0 ? C.y : hit ? C.g : ck ? 'rgba(159,176,216,.45)' : C.b, a = P(o.o[0], o.o[1]), b = P(o.o[0] + o.v[0], o.o[1] + o.v[1]); arrow(x, a, b, col, i === 0 || hit ? 7 : 5, 22); const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], l = len(a, b), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; vl(x, o.n, m[0] + n[0] * 26, m[1] + n[1] * 26 + (n[1] < 0 ? 0 : 6), 28, col); });
      const L = 880; tx(x, TS[S.k][0], L, 110, 32, C.w, 'left', 800); tx(x, ck ? (VS.slice(1).filter(o => TS[S.k][1](o.v)).map(o => o.n).join(', ') || 'không có') : '?', L, 170, 44, C.g, 'left', 800); tx(x, 'Mỗi ô vuông có cạnh 1', L, 480, 20, C.d, 'left'); },
    p: 'Vectơ là đoạn thẳng có hướng. Hai vectơ cùng phương nếu giá của chúng song song hoặc trùng nhau. Hai vectơ bằng nhau nếu cùng hướng và cùng độ dài. Vectơ-không có điểm đầu trùng điểm cuối, độ dài 0, cùng phương với mọi vectơ.',
    ans: 'Cùng phương: b, c, d, f. Cùng hướng: b, c, f. Cùng độ dài: b, d, e, g. Bằng a: chỉ b.' };
});

/* ---------- Tổng và hiệu hai vectơ: hợp lực ---------- */
sim('tong-hai-vecto-hop-luc', LV, '⛵', 'Tổng hai vectơ: hợp lực', 'Hai tàu kéo cùng kéo một con tàu bằng hai lực: dựng hợp lực bằng quy tắc hình bình hành hoặc nối đuôi, và thấy độ lớn hợp lực phụ thuộc góc giữa hai lực', E => {
  const { S, x } = E; Object.assign(S, { a: 4, b: 3, g: 60, k: 0, md: 0, on: 0 }); const O = [300, 420], U = 55;
  const R = () => S.k ? Math.sqrt(S.a * S.a + S.b * S.b - 2 * S.a * S.b * Math.cos(S.g * D)) : Math.sqrt(S.a * S.a + S.b * S.b + 2 * S.a * S.b * Math.cos(S.g * D));
  return { tt: () => S.k ? 'Hiệu của hai vectơ dựng thế nào?' : `Hai lực ${S.a} và ${S.b} (nghìn N) hợp lại thành lực bao nhiêu?`,
    chips: () => ['Tổng F₁ + F₂', 'Hiệu F₁ − F₂'].map((n, i) => [n, () => { S.k = i; S.on = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => S.k ? `Cho hai vectơ F₁, F₂ chung gốc O, góc giữa chúng ${S.g}°. <b>Dự đoán: vectơ F₁ − F₂ nối hai điểm nào, hướng về phía nào?</b>` : `Hai tàu kéo tác dụng vào tàu lớn hai lực F₁ = ${S.a}, F₂ = ${S.b} (nghìn N), góc giữa hai dây kéo là ${S.g}°. <b>Dự đoán: tàu lớn chuyển động theo hướng nào? Độ lớn hợp lực có bằng ${S.a} + ${S.b} = ${S.a + S.b} không?</b>`,
    c: () => S.k ? `F₁ − F₂ = F₁ + (−F₂). Với hai vectơ chung gốc OA = F₁, OB = F₂ thì <b>OA − OB = BA</b>: vectơ hiệu đi từ <b>ngọn của vectơ trừ</b> đến <b>ngọn của vectơ bị trừ</b>. Độ dài ở đây ≈ ${fm(R(), 2)}.` : `Hợp lực là <b>đường chéo</b> của hình bình hành dựng trên hai lực (quy tắc hình bình hành); hoặc đặt F₂ nối tiếp vào ngọn F₁ rồi nối gốc đầu với ngọn cuối (quy tắc ba điểm: AB + BC = AC). Độ lớn |F₁ + F₂| ≈ <b>${fm(R(), 2)}</b> nghìn N, ${S.g === 0 ? 'bằng tổng hai độ lớn vì hai lực cùng hướng' : `nhỏ hơn ${S.a + S.b}`}: nói chung |a + b| ≤ |a| + |b|, dấu bằng chỉ khi cùng hướng. Góc càng lớn hợp lực càng nhỏ; khi ngược hướng (180°) chỉ còn |${S.a} − ${S.b}| = ${Math.abs(S.a - S.b)}.`,
    btns: () => S.k ? [[S.on ? '🙈 Ẩn vectơ hiệu' : '➖ Dựng vectơ hiệu', () => { S.on = 1 - S.on; }, 'pri']] : [[S.on && S.md === 0 ? '🙈 Ẩn hình bình hành' : '▱ Quy tắc hình bình hành', () => { S.on = S.on && S.md === 0 ? 0 : 1; S.md = 0; }, 'pri'], [S.on && S.md === 1 ? '🙈 Ẩn nối đuôi' : '🔗 Quy tắc ba điểm (nối đuôi)', () => { S.on = S.on && S.md === 1 ? 0 : 1; S.md = 1; }, 'pri']],
    extra: () => [E.sl('Góc giữa hai lực', 0, 180, 10, 'g', v => v + '°'), E.sl('Độ lớn F₁', 1, 5, 1, 'a', v => String(v)), E.sl('Độ lớn F₂', 1, 5, 1, 'b', v => String(v))],
    top: () => `|F₁| = ${S.a}, |F₂| = ${S.b}, góc ${S.g}°` + (S.on || S.show ? ` · ${S.k ? '|F₁ − F₂|' : '|F₁ + F₂|'} ≈ ${fm(R(), 2)}` : ''),
    draw() { const on = S.on || S.show, A = [O[0] + S.a * U, O[1]], B = [O[0] + S.b * U * Math.cos(S.g * D), O[1] - S.b * U * Math.sin(S.g * D)], T = [A[0] + B[0] - O[0], A[1] + B[1] - O[1]];
      if (!S.k && on) { if (S.md === 0 || S.show) { sg(x, A, T, C.d, 3, [10, 7]); sg(x, B, T, C.d, 3, [10, 7]); } if (S.md === 1 && !S.show) arrow(x, A, T, C.b, 5, 20); arrow(x, O, T, C.r, 8, 26); const m = [(O[0] + T[0]) / 2, (O[1] + T[1]) / 2]; tx(x, fm(R(), 2), m[0] + 10, m[1] + 34, 26, C.r, 'center', 800); }
      if (S.k && on) { arrow(x, B, A, C.r, 8, 26); tx(x, fm(R(), 2), (A[0] + B[0]) / 2 + 30, (A[1] + B[1]) / 2 - 20, 26, C.r, 'center', 800); }
      arrow(x, O, A, C.y, 7, 24); arrow(x, O, B, C.b, 7, 24); dot(x, O, 12, C.w); vl(x, 'F₁', A[0] + 6, A[1] + 44, 28, C.y); vl(x, 'F₂', B[0] - 10, B[1] - 26, 28, C.b); tx(x, 'O', O[0] - 24, O[1] + 24, 26, C.w); if (S.k) { tx(x, 'A', A[0] + 26, A[1], 24, C.w); tx(x, 'B', B[0] + 26, B[1] - 4, 24, C.w); }
      if (S.g > 0 && S.g < 180) arc(x, O, A, B, 46, C.w); const L = 940; tx(x, `|F₁| = ${S.a}`, L, 110, 28, C.y, 'left', 800); tx(x, `|F₂| = ${S.b}`, L, 150, 28, C.b, 'left', 800); tx(x, `Góc: ${S.g}°`, L, 190, 28, C.w, 'left', 700);
      tx(x, (S.k ? '|F₁ − F₂| = ' : '|F₁ + F₂| = ') + (on ? fm(R(), 2) : '?'), L, 290, 36, C.r, 'left', 800); if (!S.k) tx(x, `|F₁| + |F₂| = ${S.a + S.b}`, L, 340, 24, C.d, 'left'); },
    p: 'Quy tắc ba điểm: AB + BC = AC. Quy tắc hình bình hành: nếu ABCD là hình bình hành thì AB + AD = AC. Hiệu: OA − OB = BA. Trong vật lí, hợp lực của hai lực đồng quy là tổng hai vectơ lực.',
    note: 'Độ lớn các lực là giả định.',
    ans: '|F₁| = 4, |F₂| = 3, góc 60°: |F₁ + F₂| = √(16 + 9 + 12) = √37 ≈ 6,08.' };
});

/* ---------- Tích của vectơ với một số; trung điểm và trọng tâm ---------- */
sim('tich-vecto-voi-mot-so', LV, '✖️', 'Tích của vectơ với một số', 'Nhân vectơ a với số k: độ dài nhân lên |k| lần, hướng giữ nguyên nếu k dương và đảo lại nếu k âm; ba điểm thẳng hàng khi hai vectơ chung gốc chỉ khác nhau một hệ số', E => {
  const { S, x } = E; Object.assign(S, { k: 2 }); const O = [450, 300], U = 62, a = [2, 1];
  return { tt: () => `Vectơ ${fm(S.k)} · a trông thế nào?`,
    q: () => `Cho vectơ a = OA (màu vàng). <b>Dự đoán: vectơ ${fm(S.k)}a = OM dài gấp mấy lần a, cùng hướng hay ngược hướng với a? Khi k thay đổi, điểm M chạy trên đường nào?</b>`,
    c: () => { const k = S.k; return `Vectơ ${fm(k)}a ${k === 0 ? 'là <b>vectơ-không</b>' : `có độ dài bằng |${fm(k)}| = <b>${fm(Math.abs(k))} lần</b> độ dài của a và <b>${k > 0 ? 'cùng hướng' : 'ngược hướng'}</b> với a`}. Khi k thay đổi, M luôn nằm trên đường thẳng OA: <b>ba điểm O, A, M thẳng hàng khi và chỉ khi OM = k · OA</b>. Ứng dụng: I là trung điểm AB ⇔ IA + IB = 0 ⇔ MA + MB = 2MI với mọi M; G là trọng tâm tam giác ABC ⇔ GA + GB + GC = 0.`; },
    extra: () => [E.sl('Số k', -3, 3, 0.5, 'k', v => fm(v))],
    top: () => `k = ${fm(S.k)} · |ka| = ${fm(Math.abs(S.k))} · |a|` + (S.k ? (S.k > 0 ? ' · cùng hướng' : ' · ngược hướng') : ''),
    draw() { const k = S.k, P = t => [O[0] + a[0] * t * U, O[1] - a[1] * t * U]; sg(x, P(-3.4), P(3.4), C.grid, 3); for (let t = -3; t <= 3; t++) { const p = P(t); sg(x, [p[0] - 5, p[1] - 10], [p[0] + 5, p[1] + 10], C.d, 2); tx(x, String(t), p[0] + 14, p[1] + 26, 20, C.d); }
      if (k) arrow(x, [O[0], O[1] - 0], P(k), k > 0 ? C.g : C.r, 9, 26); arrow(x, [O[0] - 14, O[1] - 28], [P(1)[0] - 14, P(1)[1] - 28], C.y, 6, 22); dot(x, O, 9, C.w); dot(x, P(1), 7, C.y); dot(x, P(k), 9, k >= 0 ? C.g : C.r);
      tx(x, 'O', O[0] - 6, O[1] + 34, 26, C.w); tx(x, 'A', P(1)[0] - 30, P(1)[1] - 50, 26, C.y, 'center', 800); tx(x, 'M', P(k)[0] + 4, P(k)[1] - 30 + (k < 0 ? 64 : 0), 28, k >= 0 ? C.g : C.r, 'center', 800); vl(x, 'a', (O[0] + P(1)[0]) / 2 - 30, (O[1] + P(1)[1]) / 2 - 56, 28, C.y);
      const L = 940; tx(x, `k = ${fm(k)}`, L, 110, 40, C.w, 'left', 800); tx(x, `OM = ${fm(k)} · OA`, L, 190, 32, k >= 0 ? C.g : C.r, 'left', 800); tx(x, `Độ dài: ${fm(Math.abs(k))} lần |a|`, L, 260, 28, C.w, 'left', 700); tx(x, k === 0 ? 'vectơ-không' : k > 0 ? 'Cùng hướng với a' : 'Ngược hướng với a', L, 304, 28, k >= 0 ? C.g : C.r, 'left', 800); },
    p: 'Tích của vectơ a ≠ 0 với số k ≠ 0 là vectơ ka: cùng hướng với a nếu k > 0, ngược hướng nếu k < 0, độ dài |k| · |a|. Hai vectơ a, b (b ≠ 0) cùng phương khi và chỉ khi có số k để a = kb.',
    ans: 'k = 2: dài gấp đôi, cùng hướng. k = −1,5: dài gấp 1,5 lần, ngược hướng. k = −1: vectơ đối của a.' };
});

sim('trong-tam-tong-ba-vecto', LV, '🔻', 'Trọng tâm: ba vectơ triệt tiêu', 'Từ trọng tâm G kẻ ba vectơ tới ba đỉnh rồi đặt nối đuôi nhau: đường gấp khúc khép kín, quay về đúng điểm xuất phát, tức tổng ba vectơ bằng vectơ-không', E => {
  const { S, x } = E; Object.assign(S, { ax: -1, ay: 4, px: 0, py: 0, ch: 0 }); const O = [430, 330], U = 52, P = p => [O[0] + p[0] * U, O[1] - p[1] * U], B = [-5, -2.5], Cc = [4, -2];
  return { tt: 'GA + GB + GC bằng vectơ nào?',
    q: () => `Tam giác ABC có trọng tâm G (giao ba đường trung tuyến). Lấy điểm P tuỳ ý. <b>Dự đoán: đặt nối đuôi ba vectơ PA, PB, PC thì điểm cuối cùng ở đâu so với điểm đầu? Khi P trùng G thì sao?</b>`,
    c: () => { const A = [S.ax, S.ay], G = [(A[0] + B[0] + Cc[0]) / 3, (A[1] + B[1] + Cc[1]) / 3], isG = Math.hypot(S.px - G[0], S.py - G[1]) < 0.01; return `Với điểm P bất kì: <b>PA + PB + PC = 3PG</b> (vectơ đỏ luôn chỉ về phía G và dài gấp ba PG). ${isG ? 'Hiện P trùng G nên tổng bằng <b>vectơ-không</b>: đường gấp khúc khép kín.' : 'Kéo P về G thì vectơ tổng co lại thành vectơ-không.'} Vậy G là trọng tâm tam giác ABC khi và chỉ khi <b>GA + GB + GC = 0</b>. Trong vật lí: ba lực đồng quy có tổng bằng vectơ-không thì vật đứng yên (cân bằng).`; },
    btns: () => [[S.ch ? '🙈 Ẩn phép nối đuôi' : '🔗 Đặt ba vectơ nối đuôi nhau', () => { S.ch = 1 - S.ch; }, 'pri'], ['🎯 Đưa P về trọng tâm G', () => { S.px = (S.ax + B[0] + Cc[0]) / 3; S.py = (S.ay + B[1] + Cc[1]) / 3; }]],
    extra: () => [E.sl('Điểm P: ngang', -4, 4, 0.5, 'px', () => ''), E.sl('Điểm P: dọc', -2, 3, 0.5, 'py', () => ''), E.sl('Đỉnh A: ngang', -4, 3, 1, 'ax', () => '')],
    top: () => { const G = [(S.ax + B[0] + Cc[0]) / 3, (S.ay + B[1] + Cc[1]) / 3], d = Math.hypot(S.px - G[0], S.py - G[1]); return d < 0.01 ? 'P trùng G · tổng ba vectơ bằng vectơ-không' : `|PA + PB + PC| = ${fm(3 * d, 2)} = 3 · PG`; },
    draw() { const A = [S.ax, S.ay], G = [(A[0] + B[0] + Cc[0]) / 3, (A[1] + B[1] + Cc[1]) / 3], Pp = [S.px, S.py], ch = S.ch || S.show, vs = [A, B, Cc].map(q => [q[0] - Pp[0], q[1] - Pp[1]]), CL = [C.y, C.b, C.g];
      pg(x, [P(A), P(B), P(Cc)], 'rgba(255,255,255,.06)', C.w, 3); [A, B, Cc].forEach((q, i) => arrow(x, P(Pp), P(q), CL[i], 5, 20));
      if (ch) { const k = 0.34; let cur = [Pp[0] + 0, Pp[1] + 0]; const st = cur.slice(); vs.forEach((v, i) => { const nx = [cur[0] + v[0] * k, cur[1] + v[1] * k]; arrow(x, P(cur), P(nx), CL[i], 7, 18); cur = nx; }); if (Math.hypot(cur[0] - st[0], cur[1] - st[1]) > 0.02) arrow(x, P(st), P(cur), C.r, 7, 20); else circ(x, P(st), 20, C.r, 4); tx(x, 'nối đuôi (thu nhỏ còn ⅓)', P(Pp)[0], P(Pp)[1] + 44, 20, C.d); }
      dot(x, P(G), 8, C.r); tx(x, 'G', P(G)[0] + 20, P(G)[1] - 18, 26, C.r, 'center', 800); dot(x, P(Pp), 9, C.w); tx(x, 'P', P(Pp)[0] - 22, P(Pp)[1] - 16, 26, C.w, 'center', 800);
      [['A', A, 0, -26], ['B', B, -24, 14], ['C', Cc, 24, 14]].forEach(([n, q, dx, dy]) => tx(x, n, P(q)[0] + dx, P(q)[1] + dy, 28, C.w, 'center', 800));
      const L = 940, d = Math.hypot(Pp[0] - G[0], Pp[1] - G[1]); tx(x, 'PA + PB + PC', L, 120, 32, C.w, 'left', 800); tx(x, ch ? (d < 0.01 ? '= vectơ-không' : '= 3 · PG (màu đỏ)') : '= ?', L, 170, 34, C.r, 'left', 800); if (ch) tx(x, `PG = ${fm(d, 2)}`, L, 240, 26, C.w, 'left', 700); },
    p: 'G là trọng tâm tam giác ABC ⇔ GA + GB + GC = 0 ⇔ với mọi điểm M: MA + MB + MC = 3MG. I là trung điểm của AB ⇔ IA + IB = 0 ⇔ với mọi M: MA + MB = 2MI.',
    ans: 'Khi P ≡ G, ba vectơ nối đuôi tạo thành một tam giác khép kín: GA + GB + GC = 0.' };
});

/* ---------- Tích vô hướng: công của lực ---------- */
sim('tich-vo-huong-cong-cua-luc', LV, '🛒', 'Tích vô hướng: công của lực', 'Kéo xe bằng một lực xiên góc: chỉ phần lực nằm theo hướng chuyển động mới sinh công. Công bằng tích vô hướng của lực và độ dời, dương, bằng không hoặc âm tuỳ góc', E => {
  const { S, x } = E; Object.assign(S, { F: 30, al: 40, s: 6, pj: 0 }); const O = [330, 400], UF = 7, US = 62;
  return { tt: () => `Lực ${S.F} N kéo xiên góc ${S.al}°, xe đi ${S.s} m: công bằng bao nhiêu?`,
    q: () => `Một người kéo xe bằng lực F = ${S.F} N, dây kéo tạo với phương ngang góc ${S.al}°, xe dịch chuyển ${S.s} m theo phương ngang. <b>Dự đoán: toàn bộ lực hay chỉ một phần lực làm xe chuyển động? Khi nào công bằng 0, khi nào âm?</b>`,
    c: () => { const cs = Math.cos(S.al * D), A = S.F * S.s * cs; return `Phân tích lực F thành hai phần: phần nằm ngang F · cos α = ${fm(S.F * cs, 2)} N (hình chiếu của F lên hướng dời) và phần thẳng đứng không làm xe dịch chuyển. Công: <b>A = F · s · cos α</b> = ${S.F} · ${S.s} · cos ${S.al}° ≈ <b>${fm(A, 1)} J</b>. Đó chính là <b>tích vô hướng</b> của hai vectơ: a · b = |a| · |b| · cos(a, b). ${S.al < 90 ? 'Góc nhọn: tích vô hướng dương, lực giúp chuyển động.' : S.al === 90 ? 'Góc vuông: tích vô hướng bằng 0, lực không sinh công. Hai vectơ vuông góc ⇔ tích vô hướng bằng 0.' : 'Góc tù: tích vô hướng âm, lực cản chuyển động.'}`; },
    btns: () => [[S.pj ? '🙈 Ẩn hình chiếu' : '🔦 Chiếu lực lên hướng chuyển động', () => { S.pj = 1 - S.pj; }, 'pri']],
    extra: () => [E.sl('Góc α giữa lực và hướng đi', 0, 180, 10, 'al', v => v + '°'), E.sl('Độ lớn lực F', 10, 40, 5, 'F', v => v + ' N'), E.sl('Quãng đường s', 2, 8, 1, 's', v => v + ' m')],
    top: () => `F = ${S.F} N, α = ${S.al}°, s = ${S.s} m` + (S.pj || S.show ? ` · A ≈ ${fm(S.F * S.s * Math.cos(S.al * D), 1)} J` : ''),
    draw() { const pj = S.pj || S.show, cs = Math.cos(S.al * D), T = [O[0] + S.F * UF * cs, O[1] - S.F * UF * Math.sin(S.al * D)], H = [T[0], O[1]], E2 = [O[0] + S.s * US, O[1]];
      sg(x, [40, O[1] + 46], [900, O[1] + 46], C.w, 4); rc(x, O[0] - 70, O[1] - 30, 90, 60, 'rgba(111,182,255,.45)', C.w, 3); dot(x, [O[0] - 54, O[1] + 36], 10, C.d); dot(x, [O[0] + 4, O[1] + 36], 10, C.d);
      arrow(x, [O[0] + 20, O[1] + 80], [E2[0] + 20, O[1] + 80], C.b, 6, 22); tx(x, `độ dời s = ${S.s} m`, (O[0] + E2[0]) / 2 + 20, O[1] + 110, 24, C.b, 'center', 700);
      if (pj) { sg(x, T, H, C.d, 3, [8, 6]); if (Math.abs(H[0] - O[0]) > 3) arrow(x, O, H, cs >= 0 ? C.g : C.r, 9, 24); tx(x, `F · cos α = ${fm(S.F * cs, 1)} N`, cs >= 0 ? O[0] + 34 : O[0] - 84, O[1] + 24, 22, cs >= 0 ? C.g : C.r, cs >= 0 ? 'left' : 'right', 800); }
      arrow(x, O, T, C.y, 7, 24); vl(x, 'F', T[0] + 10, T[1] - 26, 30, C.y); if (S.al > 0 && S.al < 180) arc(x, O, [O[0] + 10, O[1]], T, 50, C.w);
      const L = 940; tx(x, 'A = F · s · cos α', L, 110, 32, C.w, 'left', 800); tx(x, `cos ${S.al}° = ${fm(cs, 3)}`, L, 180, 28, C.w, 'left', 700); tx(x, 'A = ' + (pj ? fm(S.F * S.s * cs, 1) + ' J' : '?'), L, 260, 40, cs > 0.001 ? C.g : cs < -0.001 ? C.r : C.w, 'left', 800);
      if (pj) tx(x, cs > 0.001 ? 'Công dương: lực phát động' : cs < -0.001 ? 'Công âm: lực cản' : 'Lực vuông góc: không sinh công', L, 320, 26, cs > 0.001 ? C.g : cs < -0.001 ? C.r : C.w, 'left', 700); },
    p: 'Tích vô hướng: a · b = |a| · |b| · cos(a, b). Hai vectơ khác vectơ-không vuông góc khi và chỉ khi a · b = 0. a · a = |a|². Công của lực F làm vật dời một đoạn s là A = F · s (tích vô hướng).',
    note: 'Bỏ qua ma sát; số liệu giả định.',
    ans: 'F = 30 N, α = 40°, s = 6 m: A = 30 · 6 · cos 40° ≈ 137,9 J.' };
});
})();
