/* Toán 9 – toán thực tế theo các dạng thường gặp trong đề tuyển sinh lớp 10: hàm số bậc nhất, phần trăm, lãi suất, hình học */
(function () {
'use strict';
const T = THREE, { V, clamp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte;
const { ANS } = Lab.k, { tx, top } = Lab.k6, { SUB, C, fm, pg, sg, dot, rc } = Lab.km, { GR9, sim } = Lab.km9;
const L1 = 'Toán thực tế: hàm số bậc nhất', L2 = 'Toán thực tế: phần trăm và lãi suất', L3 = 'Toán thực tế: hình học', PI = Math.PI;
const cap = s => s[0].toUpperCase() + s.slice(1);
const circ = (x, o, r, col, lw = 4, fill) => { x.beginPath(); x.arc(o[0], o[1], r, 0, 7); if (fill) { x.fillStyle = fill; x.fill(); } if (col) { x.strokeStyle = col; x.lineWidth = lw; x.stroke(); } };
/* hệ trục cho đại lượng không âm: trả về hàm đổi (giá trị x; giá trị y) sang điểm ảnh */
const plot = (x, X0, X1, YB, YT, xm, ym, xs, ys, xl, yl) => { const P2 = (a, b) => [X0 + a / xm * (X1 - X0), YB - b / ym * (YB - YT)];
  for (let a = 0; a <= xm + 1e-9; a += xs) { sg(x, P2(a, 0), P2(a, ym), a ? C.grid : C.w, a ? 2 : 4); tx(x, fm(a), P2(a, 0)[0], YB + 22, 20, C.d); }
  for (let b = 0; b <= ym + 1e-9; b += ys) { sg(x, P2(0, b), P2(xm, b), b ? C.grid : C.w, b ? 2 : 4); if (b) tx(x, fm(b), X0 - 12, P2(0, b)[1], 20, C.d, 'right'); }
  tx(x, xl, (X0 + X1) / 2, YB + 56, 22, C.w); tx(x, yl, X0, YT - 28, 22, C.w); return P2; };

/* ---------- Đại lượng thay đổi đều: lập hàm số bậc nhất từ hai số liệu ---------- */
sim('ham-bac-nhat-thuc-te', L1, '🤿', 'Đại lượng thay đổi đều', 'Thợ lặn, người leo núi, cây nến đang cháy: từ hai số liệu đã biết, lập hàm số bậc nhất rồi dự đoán giá trị ở một thời điểm, vị trí khác', E => {
  const { S, x } = E; Object.assign(S, { k: 0, x: 25 });
  const CS = [{ n: 'Thợ lặn', v: 'd', yn: 'p', yu: 'atm', a: 0.1, b: 1, x2: 10, xm: 40, xs: 5, ym: 5, ys: 1, x0: 25, st: 1, u: ' m', xl: 'độ sâu d (m)', yl: 'áp suất p (atm)', de: 'Ở mặt nước, áp suất là 1 atm. Càng xuống sâu áp suất tăng đều; ở độ sâu 10 m áp suất là 2 atm. Áp suất p (atm) và độ sâu d (m) liên hệ bởi hàm số bậc nhất p = ad + b.', ask: v => `ở độ sâu ${v} m, thợ lặn chịu áp suất bao nhiêu atm`, mean: 'mỗi mét xuống sâu, áp suất tăng thêm 0,1 atm' },
    { n: 'Leo núi', v: 'h', yn: 'T', yu: '°C', a: -0.006, b: 30, x2: 500, xm: 3000, xs: 500, ym: 30, ys: 5, x0: 2000, st: 100, u: ' m', xl: 'độ cao h (m)', yl: 'nhiệt độ T (°C)', de: 'Ở chân núi (h = 0) nhiệt độ là 30 °C. Càng lên cao nhiệt độ giảm đều; ở độ cao 500 m nhiệt độ là 27 °C. Nhiệt độ T (°C) và độ cao h (m) liên hệ bởi hàm số bậc nhất T = ah + b.', ask: v => `ở độ cao ${v} m, nhiệt độ là bao nhiêu độ`, mean: 'cứ lên cao 100 m, nhiệt độ giảm 0,6 °C' },
    { n: 'Cây nến', v: 't', yn: 'h', yu: 'cm', a: -0.25, b: 20, x2: 20, xm: 80, xs: 10, ym: 20, ys: 5, x0: 60, st: 5, u: ' phút', xl: 'thời gian t (phút)', yl: 'chiều cao nến h (cm)', de: 'Cây nến lúc mới thắp cao 20 cm và cháy ngắn đi đều; sau 20 phút nến còn cao 15 cm. Chiều cao h (cm) và thời gian t (phút) liên hệ bởi hàm số bậc nhất h = at + b.', ask: v => `sau ${v} phút nến còn cao bao nhiêu, và bao lâu thì nến cháy hết`, mean: 'mỗi phút nến ngắn đi 0,25 cm; nến cháy hết khi h = 0, tức t = 80 phút' }];
  const c = () => CS[S.k], f = v => c().a * v + c().b, fo = () => { const q = c(); return `${q.yn} = ${fm(q.a, 3)}${q.v} + ${fm(q.b)}`; };
  return { tt: () => 'Lập hàm số rồi dự đoán: ' + c().n.toLowerCase(),
    chips: () => CS.map((q, i) => [q.n, () => { S.k = i; S.x = q.x0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `${c().de} <b>Dự đoán: ${c().ask(fm(S.x))}? Muốn tính chính xác thì phải tìm a và b như thế nào?</b>`,
    c: () => { const q = c(); return `Thay ${q.v} = 0: <b>b = ${fm(q.b)}</b>. Thay ${q.v} = ${q.x2}: ${fm(f(q.x2), 2)} = a · ${q.x2} + ${fm(q.b)}, suy ra <b>a = ${fm(q.a, 3)}</b>. Vậy <b>${fo()}</b>. Với ${q.v} = ${fm(S.x)}: ${q.yn} = ${fm(q.a, 3)} · ${fm(S.x)} + ${fm(q.b)} = <b>${fm(f(S.x), 2)} ${q.yu}</b>. Ý nghĩa của hệ số a: ${q.mean}. Đề thi thường cho hai số liệu như vậy rồi yêu cầu tìm a, b và tính một giá trị khác.`; },
    extra: () => [E.sl(cap(c().xl), 0, c().xm, c().st, 'x', v => fm(v) + c().u)],
    top: () => `${c().v} = ${fm(S.x)}${c().u} · ${c().yn} = ` + (S.show ? fm(f(S.x), 2) + ' ' + c().yu : '?'),
    draw() { const q = c(), t = S.x / q.xm;
      if (S.k === 0) { rc(x, 90, 110, 180, 390, 'rgba(63,143,232,.40)', null); sg(x, [70, 110], [290, 110], C.w, 4); tx(x, 'mặt nước', 180, 84, 22, C.d); const y = 110 + t * 390; sg(x, [90, y], [270, y], C.r, 3, [8, 8]); circ(x, [180, y], 13, C.k, 3, C.y); tx(x, fm(S.x) + ' m', 300, y, 22, C.r, 'left', 700); }
      else if (S.k === 1) { pg(x, [[50, 500], [180, 110], [310, 500]], '#56627f', C.w, 3); const p = [50 + 130 * t, 500 - 390 * t]; sg(x, [40, p[1]], [330, p[1]], C.r, 3, [8, 8]); circ(x, p, 13, C.k, 3, C.y); tx(x, fm(S.x) + ' m', 50, p[1] - 22, 22, C.r, 'left', 700); tx(x, 'cao 3000 m', 180, 84, 22, C.d); }
      else { const hh = Math.max(f(S.x), 0) / 20 * 340; x.save(); x.setLineDash([8, 8]); rc(x, 145, 160, 70, 340, null, C.d, 2); x.restore(); if (hh > 0) { rc(x, 145, 500 - hh, 70, hh, '#f3e2b0', C.k, 3); x.beginPath(); x.ellipse(180, 500 - hh - 26, 12, 24, 0, 0, 7); x.fillStyle = C.o; x.fill(); } sg(x, [100, 500], [260, 500], C.w, 4); tx(x, 'lúc đầu 20 cm', 180, 134, 22, C.d); }
      const P2 = plot(x, 440, 960, 460, 120, q.xm, q.ym, q.xs, q.ys, q.xl, q.yl); sg(x, P2(0, f(0)), P2(q.xm, f(q.xm)), C.b, 6); const p = P2(S.x, f(S.x)); sg(x, p, P2(S.x, 0), C.r, 3, [8, 8]); sg(x, p, P2(0, f(S.x)), C.r, 3, [8, 8]); dot(x, P2(0, q.b), 9, C.w); dot(x, P2(q.x2, f(q.x2)), 9, C.w); dot(x, p, 11, C.r);
      const L = 1010; tx(x, 'Đã biết:', L, 130, 24, C.d, 'left'); tx(x, `${q.v} = 0 → ${q.yn} = ${fm(q.b)}`, L, 170, 26, C.w, 'left', 700); tx(x, `${q.v} = ${q.x2} → ${q.yn} = ${fm(f(q.x2), 2)}`, L, 210, 26, C.w, 'left', 700); tx(x, 'Cần tìm:', L, 276, 24, C.d, 'left'); tx(x, `${q.v} = ${fm(S.x)} → ${q.yn} = ${S.show ? fm(f(S.x), 2) : '?'}`, L, 316, 26, C.r, 'left', 800); if (S.show) tx(x, fo(), L, 384, 30, C.b, 'left', 800); },
    p: 'Khi một đại lượng tăng hoặc giảm đều theo đại lượng kia, quan hệ giữa chúng là hàm số bậc nhất y = ax + b. Hệ số a là mức thay đổi của y khi x tăng 1 đơn vị; b là giá trị ban đầu (khi x = 0).',
    note: 'Các số liệu được làm tròn cho dễ tính, theo kiểu bài toán thực tế trong đề tuyển sinh lớp 10.',
    ans: 'Thợ lặn: p = 0,1d + 1; d = 25 m thì p = 3,5 atm.<br>Leo núi: T = −0,006h + 30; h = 2000 m thì T = 18 °C.<br>Cây nến: h = −0,25t + 20; t = 60 phút thì h = 5 cm; nến cháy hết sau 80 phút.' };
});

/* ---------- So sánh hai phương án trả tiền ---------- */
sim('so-sanh-hai-phuong-an', L1, '🚕', 'Chọn phương án nào rẻ hơn?', 'Hai hãng taxi, hai gói cước điện thoại, hai tiệm in: mỗi phương án là một hàm số bậc nhất; tìm mức sử dụng mà hai bên bằng tiền để biết khi nào nên chọn bên nào', E => {
  const { S, x } = E; Object.assign(S, { k: 0, x: 8, ms: 0 });
  const CS = [{ n: 'Hai hãng taxi', a1: 15, b1: 10, a2: 17, xm: 12, xs: 1, st: 0.5, ym: 220, ys: 20, x0: 8, u: ' km', xl: 'quãng đường x (km)', A: 'Hãng A: phí mở cửa 10 nghìn đồng, mỗi km 15 nghìn đồng', B: 'Hãng B: không có phí mở cửa, mỗi km 17 nghìn đồng', w: 'đi' },
    { n: 'Hai gói cước điện thoại', a1: 1, b1: 50, a2: 1.5, xm: 200, xs: 20, st: 10, ym: 300, ys: 50, x0: 60, u: ' phút', xl: 'thời gian gọi x (phút)', A: 'Gói A: cước thuê bao 50 nghìn đồng mỗi tháng, mỗi phút gọi 1 nghìn đồng', B: 'Gói B: không có cước thuê bao, mỗi phút gọi 1,5 nghìn đồng', w: 'gọi' },
    { n: 'Hai tiệm in', a1: 2, b1: 300, a2: 5, xm: 200, xs: 20, st: 10, ym: 1000, ys: 100, x0: 150, u: ' tờ', xl: 'số tờ in x (tờ)', A: 'Tiệm A: phí thiết kế 300 nghìn đồng, mỗi tờ in 2 nghìn đồng', B: 'Tiệm B: không tính phí thiết kế, mỗi tờ in 5 nghìn đồng', w: 'in' }];
  const c = () => CS[S.k], fA = v => c().a1 * v + c().b1, fB = v => c().a2 * v, xe = () => c().b1 / (c().a2 - c().a1), eA = () => 'y = ' + (c().a1 === 1 ? '' : fm(c().a1)) + 'x + ' + c().b1, eB = () => 'y = ' + fm(c().a2) + 'x';
  return { tt: 'Phương án nào tốn ít tiền hơn?',
    chips: () => CS.map((q, i) => [q.n, () => { S.k = i; S.x = q.x0; S.ms = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `${c().A}. ${c().B}. Gọi y (nghìn đồng) là số tiền phải trả khi ${c().w} x${c().u}. <b>Dự đoán: nếu ${c().w} ${fm(S.x)}${c().u} thì nên chọn bên nào? Có mức nào mà hai bên bằng tiền không?</b>`,
    c: () => { const q = c(), e = xe(), a = fA(S.x), b = fB(S.x); return `Bên A: <b>${eA()}</b>; bên B: <b>${eB()}</b>. Hai bên bằng tiền khi ${eA().slice(4)} = ${eB().slice(4)}, tức <b>x = ${fm(e)}</b>${q.u}. Dưới mức đó, B rẻ hơn vì không có khoản phí cố định; trên mức đó, A rẻ hơn vì đơn giá thấp hơn. Với x = ${fm(S.x)}: A hết ${fm(a)} nghìn, B hết ${fm(b)} nghìn, nên ${a === b ? 'hai bên như nhau' : 'chọn <b>' + (a < b ? 'A' : 'B') + '</b>, tiết kiệm ' + fm(Math.abs(a - b)) + ' nghìn đồng'}.`; },
    btns: () => [[S.ms ? '🙈 Ẩn số tiền' : '💰 Tính tiền hai phương án', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl(cap(c().xl), 0, c().xm, c().st, 'x', v => fm(v) + c().u)],
    top: () => `x = ${fm(S.x)}${c().u}` + (S.ms ? ` · A: ${fm(fA(S.x))} nghìn · B: ${fm(fB(S.x))} nghìn` : ''),
    draw() { const q = c(), P2 = plot(x, 150, 800, 460, 110, q.xm, q.ym, q.xs, q.ys, q.xl, 'số tiền y (nghìn đồng)'); sg(x, P2(0, fA(0)), P2(q.xm, fA(q.xm)), C.b, 6); sg(x, P2(0, 0), P2(q.xm, fB(q.xm)), C.y, 6);
      const pa = P2(S.x, fA(S.x)), pb = P2(S.x, fB(S.x)); sg(x, P2(S.x, 0), P2(S.x, q.ym), C.d, 3, [8, 8]); dot(x, pa, 10, C.b); dot(x, pb, 10, C.y);
      if (S.show) { const e = xe(), p = P2(e, fB(e)); sg(x, p, P2(e, 0), C.r, 3, [8, 8]); sg(x, p, P2(0, fB(e)), C.r, 3, [8, 8]); dot(x, p, 12, C.r); }
      const L = 870; tx(x, 'A: ' + eA(), L, 130, 30, C.b, 'left', 800); tx(x, 'B: ' + eB(), L, 176, 30, C.y, 'left', 800); tx(x, 'x = ' + fm(S.x) + q.u, L, 250, 28, C.w, 'left', 700); tx(x, 'A trả: ' + (S.ms ? fm(fA(S.x)) + ' nghìn đồng' : '?'), L, 296, 28, C.b, 'left', 700); tx(x, 'B trả: ' + (S.ms ? fm(fB(S.x)) + ' nghìn đồng' : '?'), L, 340, 28, C.y, 'left', 700); if (S.show) tx(x, 'Bằng tiền khi x = ' + fm(xe()), L, 410, 28, C.r, 'left', 800); },
    p: 'Mỗi phương án gồm một khoản cố định (có thể bằng 0) và một khoản tỉ lệ với mức sử dụng, nên số tiền là hàm số bậc nhất của mức sử dụng. Giao điểm của hai đồ thị cho biết mức sử dụng mà hai phương án bằng tiền.',
    note: 'Giá tiền trong các ví dụ là số giả định, làm tròn cho dễ tính.',
    ans: 'Taxi: 15x + 10 = 17x ⇔ x = 5 km. Điện thoại: x + 50 = 1,5x ⇔ x = 100 phút. Tiệm in: 2x + 300 = 5x ⇔ x = 100 tờ.<br>Dùng ít hơn mức đó chọn B, nhiều hơn chọn A.' };
});

/* ---------- Tiền điện bậc thang: tổng diện tích các hình chữ nhật ---------- */
sim('tien-dien-bac-thang', L1, '💡', 'Tiền điện bậc thang', 'Giá điện tính theo bậc: phần điện dùng thêm càng nhiều thì đơn giá càng cao; số tiền phải trả là tổng diện tích các hình chữ nhật được tô', E => {
  const { S, x } = E; Object.assign(S, { x: 160 }); const TI = [[0, 50, 1.8], [50, 100, 1.9], [100, 200, 2.2], [200, 300, 2.8], [300, 400, 3.1]], COL = ['#5fd08a', '#6fb6ff', '#ffd84a', '#ffa94d', '#ff7a6a'];
  const use = (t, v) => clamp(v - t[0], 0, t[1] - t[0]), money = v => TI.reduce((s, t) => s + use(t, v) * t[2], 0);
  return { tt: 'Dùng gấp đôi số điện thì tiền có gấp đôi không?',
    q: () => `Giá điện sinh hoạt tính theo bậc: 50 kWh đầu tiên giá thấp nhất, phần dùng thêm ở bậc sau đắt hơn (đơn giá ghi trên mỗi bậc, nghìn đồng/kWh). Nhà bạn An dùng <b>${S.x} kWh</b>. <b>Dự đoán: An phải trả bao nhiêu tiền? Nếu dùng gấp đôi số điện thì tiền có đúng gấp đôi không?</b>`,
    c: () => { const us = TI.filter(t => use(t, S.x) > 0), m = money(S.x); return `Tách ${S.x} kWh theo từng bậc: ${us.map(t => `${use(t, S.x)} × ${fm(t[2])}`).join(' + ')} = <b>${fm(m, 1)} nghìn đồng</b>. Không được lấy cả ${S.x} kWh nhân với đơn giá bậc cao nhất: mỗi bậc chỉ tính cho phần điện nằm trong bậc đó.` + (S.x && S.x <= 200 ? ` Nếu dùng gấp đôi (${2 * S.x} kWh) thì phải trả ${fm(money(2 * S.x), 1)} nghìn đồng, <b>nhiều hơn gấp đôi</b> (${fm(2 * m, 1)}), vì phần dùng thêm rơi vào bậc giá cao.` : ''); },
    extra: () => [E.sl('Số điện đã dùng', 0, 400, 10, 'x', v => v + ' kWh')],
    top: () => `Dùng ${S.x} kWh` + (S.show ? ` · phải trả ${fm(money(S.x), 1)} nghìn đồng` : ''),
    draw() { const X0 = 130, YB = 470, SC = 2.05, HP = 100, X = v => X0 + v * SC; sg(x, [X0, YB], [X(400) + 30, YB], C.w, 4); sg(x, [X0, YB], [X0, 130], C.w, 4); tx(x, 'đơn giá (nghìn đồng/kWh)', X0 + 110, 104, 22, C.w); tx(x, 'số điện (kWh)', X(400) - 20, YB + 56, 22, C.w);
      TI.forEach((t, i) => { const u = use(t, S.x), h = t[2] * HP; if (u > 0) rc(x, X(t[0]), YB - h, u * SC, h, COL[i], null); rc(x, X(t[0]), YB - h, (t[1] - t[0]) * SC, h, null, C.w, 3); tx(x, fm(t[2]), X((t[0] + t[1]) / 2), YB - h - 22, 24, C.w, 'center', 700); tx(x, String(t[1]), X(t[1]), YB + 22, 20, C.d); if (S.show && u * SC > 70) tx(x, fm(u * t[2], 1), X(t[0]) + u * SC / 2, YB - h / 2, 24, C.k, 'center', 800); }); tx(x, '0', X0, YB + 22, 20, C.d);
      sg(x, [X(S.x), YB + 8], [X(S.x), 140], C.r, 3, [8, 8]); tx(x, S.x + ' kWh', X(S.x), 122, 22, C.r, 'center', 700);
      const L = 1010; tx(x, 'Tiền điện:', L, 130, 26, C.d, 'left'); if (S.show) { let i = 0; TI.forEach((t, j) => { const u = use(t, S.x); if (!u) return; tx(x, `${u} × ${fm(t[2])} = ${fm(u * t[2], 1)}`, L, 176 + i * 42, 26, COL[j], 'left', 700); i++; }); sg(x, [L, 176 + i * 42 - 14], [L + 300, 176 + i * 42 - 14], C.w, 2); tx(x, 'Tổng: ' + fm(money(S.x), 1) + ' nghìn', L, 176 + i * 42 + 14, 28, C.w, 'left', 800); } else tx(x, '? nghìn đồng', L, 176, 28, C.w, 'left', 800); },
    p: 'Với cách tính theo bậc, số tiền là tổng của nhiều tích (số điện trong bậc × đơn giá của bậc). Trên hình, mỗi tích là diện tích một hình chữ nhật.',
    note: 'Bảng giá trong mô phỏng là số làm tròn để dễ tính, không phải biểu giá điện hiện hành.',
    ans: '160 kWh: 50 × 1,8 + 50 × 1,9 + 60 × 2,2 = 90 + 95 + 132 = 317 nghìn đồng.<br>320 kWh: 90 + 95 + 220 + 280 + 20 × 3,1 = 747 nghìn đồng, hơn gấp đôi 317.' };
});

/* ---------- Giảm giá hai lần liên tiếp, thuế VAT ---------- */
sim('giam-gia-khuyen-mai', L2, '🏷️', 'Giảm giá hai lần', 'Món hàng được giảm giá, rồi giảm thêm trên giá đã giảm, có thể cộng thuế VAT: tính từng bước trên thanh giá để thấy vì sao không được cộng hai tỉ lệ phần trăm', E => {
  const { S, x } = E; Object.assign(S, { p: 500, a: 20, b: 10, vat: 0, st: 0 });
  const pr = () => { const p1 = S.p * (1 - S.a / 100), p2 = p1 * (1 - S.b / 100); return [S.p, p1, p2, p2 * 1.1]; }, mx = () => 2 + S.vat;
  return { tt: 'Giảm hai lần liên tiếp có giống giảm một lần không?',
    q: () => `Một món hàng có giá niêm yết ${S.p} nghìn đồng được giảm ${S.a}%. Khách có thẻ thành viên được giảm thêm ${S.b}% <b>trên giá đã giảm</b>${S.vat ? ', sau đó cộng thuế VAT 10%' : ''}. <b>Dự đoán: khách phải trả bao nhiêu? Giảm ${S.a}% rồi giảm thêm ${S.b}% có bằng giảm một lần ${S.a + S.b}% không?</b>`,
    c: () => { const v = pr(), k = (1 - S.a / 100) * (1 - S.b / 100) * 100; return `Lần 1: ${S.p} · (100% − ${S.a}%) = <b>${fm(v[1], 1)}</b> nghìn. Lần 2 tính trên giá mới: ${fm(v[1], 1)} · (100% − ${S.b}%) = <b>${fm(v[2], 1)}</b> nghìn. Khách trả ${fm(k, 1)}% giá niêm yết, tức chỉ được giảm <b>${fm(100 - k, 1)}%</b> chứ không phải ${S.a + S.b}%, vì ${S.b}% lần sau tính trên số tiền đã nhỏ đi.` + (S.vat ? ` Cộng VAT 10%: ${fm(v[2], 1)} · 1,1 = <b>${fm(v[3], 1)}</b> nghìn đồng.` : '') + ' Mỗi lần giảm hay tăng theo phần trăm là một lần nhân.'; },
    btns: () => [[S.st < mx() ? '▶ Tính bước tiếp theo' : '✔ Đã tính xong', () => { if (S.st < mx()) S.st++; }, 'pri'], ['↺ Tính lại từ đầu', () => { S.st = 0; }], [S.vat ? '− Bỏ thuế VAT' : '＋ Thêm thuế VAT 10%', () => { S.vat = 1 - S.vat; S.st = Math.min(S.st, 2); }]],
    extra: () => [E.sl('Giá niêm yết', 200, 1000, 50, 'p', v => v + ' nghìn'), E.sl('Giảm lần 1', 5, 50, 5, 'a', v => v + '%'), E.sl('Giảm lần 2', 5, 30, 5, 'b', v => v + '%')],
    top: () => 'Giá niêm yết ' + S.p + ' nghìn đồng' + (S.st >= mx() ? ' · khách trả ' + fm(pr()[mx()], 1) + ' nghìn đồng' : ''),
    draw() { const v = pr(), X0 = 330, sc = 640 / S.p, H = 58, nm = ['Giá niêm yết', 'Giảm ' + S.a + '%', 'Giảm thêm ' + S.b + '%', 'Cộng VAT 10%'];
      for (let i = 0; i <= mx(); i++) { const y = 110 + i * 100; tx(x, nm[i], X0 - 24, y + H / 2, 26, C.w, 'right', 700);
        if (i > S.st) { x.save(); x.setLineDash([10, 8]); rc(x, X0, y, v[i - 1] * sc, H, null, C.d, 2); x.restore(); tx(x, '?', X0 + 30, y + H / 2, 30, C.d, 'center', 800); continue; }
        rc(x, X0, y, v[i] * sc, H, i === 3 ? C.o : i ? C.g : C.b, C.k, 3);
        if (i && i < 3) { rc(x, X0 + v[i] * sc, y, (v[i - 1] - v[i]) * sc, H, 'rgba(255,122,106,.30)', C.r, 2); tx(x, '− ' + fm(v[i - 1] - v[i], 1), X0 + (v[i] + v[i - 1]) / 2 * sc, y - 18, 22, C.r, 'center', 700); }
        if (i === 3) tx(x, '+ ' + fm(v[3] - v[2], 1), X0 + (v[2] + v[3]) / 2 * sc, y - 18, 22, C.o, 'center', 700);
        tx(x, fm(v[i], 1) + ' nghìn', X0 + Math.max(v[i], i && i < 3 ? v[i - 1] : 0) * sc + 18, y + H / 2, 26, C.w, 'left', 800); } },
    p: 'Giảm a% nghĩa là còn lại (100 − a)% giá cũ. Khi giảm nhiều lần, mỗi lần được tính trên giá ngay trước đó, nên phải nhân lần lượt chứ không cộng các tỉ lệ phần trăm.',
    ans: '500 nghìn, giảm 20% còn 400 nghìn; giảm thêm 10% còn 360 nghìn (tức giảm 28%, không phải 30%).<br>Cộng VAT 10%: 360 · 1,1 = 396 nghìn đồng.' };
});

/* ---------- Gửi tiết kiệm: lãi kép so với lãi đơn ---------- */
sim('lai-suat-ngan-hang', L2, '🏦', 'Gửi tiết kiệm có lãi kép', 'Gửi tiền nhiều năm, lãi nhập vào gốc: xem số tiền lớn dần từng năm và so với trường hợp rút lãi ra hằng năm', E => {
  const { S, x } = E; Object.assign(S, { p: 200, r: 6, n: 5, cmp: 0 });
  const kep = k => S.p * Math.pow(1 + S.r / 100, k), don = k => S.p * (1 + S.r / 100 * k);
  return { tt: 'Tiền lãi năm sau có bằng tiền lãi năm trước không?',
    q: () => `Gửi ${S.p} triệu đồng vào ngân hàng với lãi suất ${fm(S.r)}%/năm. Hết mỗi năm, tiền lãi được <b>nhập vào gốc</b> để tính lãi cho năm sau. <b>Dự đoán: tiền lãi năm thứ hai có bằng tiền lãi năm thứ nhất không? Sau ${S.n} năm có tất cả bao nhiêu tiền?</b>`,
    c: () => { const l1 = S.p * S.r / 100, t1 = kep(1); return `Năm 1: lãi ${S.p} · ${fm(S.r)}% = ${fm(l1, 2)} triệu, có ${fm(t1, 2)} triệu. Năm 2: lãi tính trên ${fm(t1, 2)} triệu nên được ${fm(t1 * S.r / 100, 2)} triệu, <b>nhiều hơn năm 1</b>. Mỗi năm số tiền được nhân với (1 + ${fm(S.r)}%), nên sau n năm: <b>T = P(1 + r)ⁿ</b> = ${S.p} · ${fm(1 + S.r / 100, 3)}<sup>${S.n}</sup> ≈ <b>${fm(kep(S.n), 2)} triệu</b>. Nếu rút lãi ra hằng năm thì chỉ có ${S.p} + ${S.n} · ${fm(l1, 2)} = ${fm(don(S.n), 2)} triệu, ít hơn ${fm(kep(S.n) - don(S.n), 2)} triệu.`; },
    btns: () => [[S.cmp ? '− Bỏ so sánh' : '⚖ So với rút lãi hằng năm', () => { S.cmp = 1 - S.cmp; }, 'pri']],
    extra: () => [E.sl('Tiền gửi ban đầu', 50, 500, 50, 'p', v => v + ' triệu'), E.sl('Lãi suất mỗi năm', 4, 10, 0.5, 'r', v => fm(v) + '%'), E.sl('Số năm gửi', 1, 10, 1, 'n', v => v + ' năm')],
    top: () => `Gửi ${S.p} triệu · ${fm(S.r)}%/năm · ${S.n} năm` + (S.show ? ` · nhận ${fm(kep(S.n), 2)} triệu` : ''),
    draw() { const X0 = 150, X1 = 960, YB = 470, YT = 130, tp = Math.ceil(kep(S.n) / 50) * 50, Y = v => YB - v / tp * (YB - YT), bw = (X1 - X0) / (S.n + 1), gp = Math.min(14, bw * 0.15); sg(x, [X0, YB], [X1, YB], C.w, 4); sg(x, [X0, YB], [X0, YT - 20], C.w, 4); tx(x, 'triệu đồng', X0 + 20, YT - 44, 22, C.w);
      for (let i = 0; i <= 5; i++) { const v = tp * i / 5; if (i) sg(x, [X0, Y(v)], [X1, Y(v)], C.grid, 2); tx(x, fm(v), X0 - 12, Y(v), 20, C.d, 'right'); }
      for (let k = 0; k <= S.n; k++) { const a = X0 + k * bw + gp, w = bw - 2 * gp, v = kep(k); rc(x, a, Y(S.p), w, YB - Y(S.p), C.b, null); if (k) rc(x, a, Y(v), w, Y(S.p) - Y(v), C.y, null); rc(x, a, Y(v), w, YB - Y(v), null, C.k, 3); if (S.cmp && k) sg(x, [a - 4, Y(don(k))], [a + w + 4, Y(don(k))], C.r, 4); tx(x, k ? 'năm ' + k : 'lúc gửi', a + w / 2, YB + 24, 20, C.d); if (bw > 60) tx(x, k < 2 || S.show ? fm(v, 1) : '?', a + w / 2, Y(v) - 20, 22, C.w, 'center', 700); }
      const L = 1010; rc(x, L, 122, 26, 26, C.b, null); tx(x, 'tiền gốc', L + 40, 135, 24, C.w, 'left'); rc(x, L, 162, 26, 26, C.y, null); tx(x, 'tiền lãi cộng dồn', L + 40, 175, 24, C.w, 'left'); if (S.cmp) { sg(x, [L, 215], [L + 26, 215], C.r, 4); tx(x, 'nếu rút lãi hằng năm', L + 40, 215, 24, C.w, 'left'); }
      if (S.show) { tx(x, 'T = P(1 + r)ⁿ', L, 290, 32, C.y, 'left', 800); tx(x, '≈ ' + fm(kep(S.n), 2) + ' triệu', L, 336, 30, C.y, 'left', 800); if (S.cmp) tx(x, 'rút lãi: ' + fm(don(S.n), 2) + ' triệu', L, 390, 26, C.r, 'left', 700); } },
    p: 'Lãi kép: tiền lãi của kì trước được cộng vào gốc để tính lãi cho kì sau. Số tiền sau mỗi kì bằng số tiền kì trước nhân với (1 + r).',
    ans: '200 triệu, 6%/năm: sau 1 năm 212 triệu; sau 2 năm 200 · 1,06² = 224,72 triệu (lãi năm hai là 12,72 triệu, nhiều hơn 12 triệu).<br>Sau 5 năm ≈ 267,65 triệu; nếu rút lãi hằng năm chỉ có 260 triệu.' };
});

/* ---------- Bánh xe lăn một vòng đi được quãng đường bằng chu vi ---------- */
sim('banh-xe-lan', L3, '🚲', 'Bánh xe lăn một vòng', 'Bánh xe lăn không trượt trên mặt đường: vạch đánh dấu chạm đất lần nữa sau đúng một vòng, quãng đường đi được bằng chu vi bánh xe', E => {
  const { S, x } = E, A = { t: 0, run: 0 }; Object.assign(S, { dm: 70, n: 100 }); let sig = 0; const SC = 2.5, GY = 440, X0 = 170;
  const cv = () => PI * S.dm, sync = () => { if (sig !== S.dm) { sig = S.dm; A.t = 0; A.run = 0; } };
  return { tt: 'Bánh xe lăn một vòng thì xe đi được bao xa?',
    q: () => `Bánh xe đạp có đường kính ${S.dm} cm. Vạch đỏ trên vành bánh đang chạm mặt đường. <b>Dự đoán: khi bánh xe lăn đúng một vòng (vạch đỏ chạm đất lần nữa), xe đi được quãng đường bằng bao nhiêu? Bánh xe quay ${S.n} vòng thì xe đi được bao nhiêu mét?</b>`,
    c: () => `Bánh xe lăn không trượt nên các điểm trên vành lần lượt "in" xuống mặt đường: quãng đường của một vòng đúng bằng <b>chu vi bánh xe</b>, C = πd = π · ${S.dm} ≈ <b>${fm(cv(), 1)} cm</b>. Quay ${S.n} vòng: ${S.n} · ${fm(cv(), 1)} cm ≈ <b>${fm(S.n * cv() / 100, 1)} m</b>. Ngược lại, muốn biết bánh xe quay bao nhiêu vòng thì lấy quãng đường chia cho chu vi (nhớ đổi cùng đơn vị).`,
    btns: () => [[A.run ? '… đang lăn' : A.t >= 1 ? '✔ Đã lăn đủ một vòng' : '▶ Lăn một vòng', () => { sync(); if (A.t >= 1) A.t = 0; A.run = 1; }, 'pri'], ['↺ Về vạch xuất phát', () => { A.t = 0; A.run = 0; }]],
    extra: () => [E.sl('Đường kính bánh xe', 40, 80, 5, 'dm', v => v + ' cm'), E.sl('Số vòng quay cần tính', 50, 500, 50, 'n', v => v + ' vòng')],
    top: () => { sync(); return A.t >= 1 ? 'Đã lăn đủ một vòng' + (S.show ? `: đi được ≈ ${fm(cv(), 1)} cm` : '') : A.t > 0 ? 'Bánh xe đang lăn: ' + Math.round(A.t * 360) + '°' : 'Vạch đỏ đang chạm đất'; },
    tick(dt) { sync(); if (!A.run) return false; A.t = Math.min(1, A.t + dt / 4); if (A.t >= 1) { A.run = 0; E.paint(); } return true; },
    draw() { sync(); const rp = S.dm / 2 * SC, cx = X0 + A.t * cv() * SC, cy = GY - rp, an = A.t * 2 * PI; sg(x, [60, GY], [1340, GY], C.d, 4); sg(x, [X0, GY - 14], [X0, GY + 14], C.w, 4); tx(x, 'xuất phát', X0, GY + 36, 22, C.d);
      if (A.t > 0) sg(x, [X0, GY], [cx, GY], C.r, 9); x.save(); x.setLineDash([8, 8]); circ(x, [X0, cy], rp, C.grid, 2); x.restore();
      circ(x, [cx, cy], rp, C.w, 9, 'rgba(111,182,255,.10)'); circ(x, [cx, cy], rp - 12, C.d, 2); for (let i = 0; i < 8; i++) { const a = an + i * PI / 4; sg(x, [cx, cy], [cx + (rp - 8) * Math.cos(a), cy + (rp - 8) * Math.sin(a)], C.d, 2); } circ(x, [cx, cy], 9, C.k, 2, C.w);
      const m = [cx + rp * Math.cos(an + PI / 2), cy + rp * Math.sin(an + PI / 2)]; sg(x, [cx + (rp - 30) * Math.cos(an + PI / 2), cy + (rp - 30) * Math.sin(an + PI / 2)], m, C.r, 7); dot(x, m, 10, C.r);
      if (A.t >= 1) { sg(x, [cx, GY - 14], [cx, GY + 14], C.w, 4); sg(x, [X0, GY + 60], [cx, GY + 60], C.r, 3); tx(x, S.show ? 'một vòng = πd ≈ ' + fm(cv(), 1) + ' cm' : 'một vòng = ? cm', (X0 + cx) / 2, GY + 88, 28, C.r, 'center', 800); }
      tx(x, 'Đường kính d = ' + S.dm + ' cm', 80, 70, 28, C.w, 'left', 700); if (S.show) tx(x, `${S.n} vòng ≈ ${fm(S.n * cv() / 100, 1)} m`, 80, 114, 28, C.y, 'left', 800); },
    p: 'Chu vi đường tròn C = πd = 2πR. Khi bánh xe lăn không trượt, độ dài đoạn đường đi được bằng độ dài cung của vành bánh đã tiếp xúc với mặt đường.',
    ans: 'd = 70 cm: một vòng ≈ 219,9 cm; 100 vòng ≈ 219,9 m.<br>Muốn đi 1 km, bánh xe phải quay khoảng 1000 : 2,199 ≈ 455 vòng.' };
});

/* ---------- Nhãn dán quanh lon hình trụ: diện tích xung quanh ---------- */
sim('nhan-lon-hinh-tru', L3, '🥫', 'Nhãn dán quanh lon', 'Bóc tờ nhãn dán quanh lon sữa hình trụ rồi trải phẳng: được hình chữ nhật có một cạnh bằng chiều cao lon, cạnh kia bằng chu vi đáy', E => {
  const { S, x } = E, A = { t: 0, run: 0 }; Object.assign(S, { r: 4, h: 10 }); const U = 20, X0 = 90, YB = 490;
  const sxq = () => 2 * PI * S.r * S.h;
  return { tt: 'Bóc nhãn quanh lon ra thì được hình gì?',
    q: () => `Lon sữa hình trụ có bán kính đáy r = ${fm(S.r)} cm, chiều cao h = ${S.h} cm. Tờ nhãn giấy dán kín mặt xung quanh, không chồng mép. <b>Dự đoán: bóc nhãn ra rồi trải phẳng thì được hình gì? Hai cạnh của nó dài bao nhiêu? Cần bao nhiêu cm² giấy để làm nhãn?</b>`,
    c: () => `Tờ nhãn là <b>hình chữ nhật</b>: một cạnh bằng chiều cao lon h = ${S.h} cm, cạnh kia vừa quấn đủ một vòng nên bằng <b>chu vi đáy</b> 2πr ≈ ${fm(2 * PI * S.r, 1)} cm. Diện tích giấy làm nhãn chính là diện tích xung quanh: <b>S<sub>xq</sub> = 2πrh</b> ≈ ${fm(sxq(), 1)} cm². Nếu tính cả vật liệu làm hai đáy thì cộng thêm 2πr² ≈ ${fm(2 * PI * S.r * S.r, 1)} cm², được diện tích toàn phần ≈ ${fm(sxq() + 2 * PI * S.r * S.r, 1)} cm².`,
    btns: () => [[A.run ? '… đang bóc' : A.t >= 1 ? '✔ Đã trải phẳng' : '▶ Bóc nhãn, trải phẳng', () => { if (A.t < 1) A.run = 1; }, 'pri'], ['↺ Dán lại', () => { A.t = 0; A.run = 0; }]],
    extra: () => [E.sl('Bán kính đáy r', 3, 5, 0.5, 'r', v => fm(v) + ' cm'), E.sl('Chiều cao h', 8, 12, 1, 'h', v => v + ' cm')],
    top: () => A.t >= 1 ? 'Nhãn trải phẳng là hình chữ nhật' + (S.show ? ` · S ≈ ${fm(sxq(), 1)} cm²` : '') : A.t > 0 ? 'Đang bóc nhãn' : 'Nhãn còn dán quanh lon',
    tick(dt) { if (!A.run) return false; A.t = Math.min(1, A.t + dt / 3); if (A.t >= 1) { A.run = 0; E.paint(); } return true; },
    draw() { const w = 2 * S.r * U, hh = S.h * U, yt = YB - hh, xr = X0 + w, cx = X0 + w / 2, el = (cy, fill) => { x.beginPath(); x.ellipse(cx, cy, w / 2, 15, 0, 0, 7); x.fillStyle = fill; x.fill(); x.strokeStyle = C.w; x.lineWidth = 3; x.stroke(); };
      el(YB, '#6d7690'); rc(x, X0, yt, w, hh, '#8a93ad', null); x.save(); x.globalAlpha = 1 - A.t; rc(x, X0, yt, w, hh, C.y, null); x.restore(); sg(x, [X0, yt], [X0, YB], C.w, 3); sg(x, [xr, yt], [xr, YB], C.w, 3); el(yt, '#aeb6cc'); if (A.t < 0.5) tx(x, 'SỮA', cx, yt + hh / 2, 30, C.k, 'center', 800);
      if (A.t > 0) { const ww = A.t * 2 * PI * S.r * U; rc(x, xr, yt, ww, hh, C.y, C.k, 3); if (A.t >= 1) { sg(x, [xr, YB + 30], [xr + ww, YB + 30], C.r, 3); tx(x, S.show ? '2πr ≈ ' + fm(2 * PI * S.r, 1) + ' cm' : '? cm', xr + ww / 2, YB + 58, 26, C.r, 'center', 800); sg(x, [xr + ww + 24, yt], [xr + ww + 24, YB], C.b, 3); tx(x, 'h = ' + S.h + ' cm', xr + ww + 40, yt + hh / 2, 26, C.b, 'left', 800); } }
      sg(x, [cx, yt], [xr, yt], C.r, 3); tx(x, 'r', cx + w / 4, yt - 26, 26, C.r, 'center', 800);
      tx(x, `r = ${fm(S.r)} cm · h = ${S.h} cm`, 90, 70, 28, C.w, 'left', 700); if (S.show) tx(x, 'S nhãn = 2πr · h ≈ ' + fm(sxq(), 1) + ' cm²', 90, 114, 28, C.y, 'left', 800); },
    p: 'Diện tích xung quanh của hình trụ bằng chu vi đáy nhân với chiều cao. Bài toán làm nhãn, sơn thân bồn, cuộn giấy thành ống đều dùng công thức này.',
    ans: 'r = 4 cm, h = 10 cm: nhãn là hình chữ nhật 25,1 cm × 10 cm, S<sub>xq</sub> = 2π · 4 · 10 = 80π ≈ 251,3 cm².<br>Diện tích toàn phần: 80π + 32π = 112π ≈ 351,9 cm².' };
});

/* ---------- Thả viên bi vào cốc nước hình trụ (3D): nước dâng lên bao nhiêu ---------- */
Lab.register({
  id: 'vien-bi-coc-nuoc', subject: SUB, group: GR9 + L3, icon: '🥛', title: 'Thả viên bi vào cốc nước', desc: 'Cốc hình trụ đang có nước, thả từng viên bi hình cầu vào: nước dâng lên một đoạn có thể tích đúng bằng thể tích viên bi; mấy viên thì nước chạm miệng cốc?',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { show: false, n: 0, ms: 0 }, A = { lv: 8 }, K = 0.4, R = 4 * K, HG = 12 * K, rb = 2 * K, Y0 = 4.0, YS = Y0 + HG + 2.6, DH = 2 / 3;
    const gl = new T.MeshStandardMaterial({ color: 0xcfe2ff, roughness: 0.2, transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false }), wm = new T.MeshStandardMaterial({ color: 0x3f8fe8, roughness: 0.3, transparent: true, opacity: 0.6 });
    const ring = (r, col) => { const p = []; for (let i = 0; i < 64; i++) p.push(new T.Vector3(r * Math.cos(i / 32 * PI), 0, r * Math.sin(i / 32 * PI))); return new T.LineLoop(new T.BufferGeometry().setFromPoints(p), new T.LineBasicMaterial({ color: col })); };
    const cup = new T.Mesh(new T.CylinderGeometry(R, R, HG, 48, 1, true), gl); cup.position.y = Y0 + HG / 2; cup.renderOrder = 3; const wat = new T.Mesh(new T.CylinderGeometry(R * 0.985, R * 0.985, 1, 48), wm); wat.renderOrder = 2;
    const rt = ring(R, 0xffffff), rb0 = ring(R, 0xffffff), r8 = ring(R * 1.01, 0xffd84a); rt.position.y = Y0 + HG; rb0.position.y = Y0 + 0.01; r8.position.y = Y0 + 8 * K;
    const balls = Array.from({ length: 6 }, (_, i) => { const m = new T.Mesh(new T.SphereGeometry(rb * 0.98, 28, 20), new T.MeshStandardMaterial({ color: 0xe0554a, roughness: 0.3 })), L = Math.floor(i / 2), s = i % 2 ? 1 : -1; m.tg = V(L % 2 ? 0 : s * rb, Y0 + rb + L * 2 * rb, L % 2 ? s * rb : 0); m.position.set(m.tg.x, YS, m.tg.z); m.vy = 0; m.visible = false; return m; });
    root.add(Lab.box(14, 0.2, 5, M(0x39456b, 0.8), 0, Y0 - 0.1, 0, 0.04), ...balls, wat, cup, rt, rb0, r8);
    ctx.label('Mực nước ban đầu: 8 cm', V(R + 2.4, Y0 + 8 * K, 0)); ctx.label('Miệng cốc: 12 cm', V(R + 1.9, Y0 + HG, 0)); const lb = top(ctx);
    function paint() {
      lead(hud, paint, S, [], 'Thả viên bi vào cốc, nước dâng lên bao nhiêu?',
        'Cốc thủy tinh hình trụ có bán kính đáy 4 cm, cao 12 cm, đang chứa nước cao 8 cm. Mỗi viên bi hình cầu có bán kính 2 cm và chìm hẳn trong nước. <b>Dự đoán: thả một viên bi thì mực nước dâng thêm bao nhiêu cm? Thả mấy viên thì nước vừa chạm miệng cốc?</b>',
        'Viên bi chiếm chỗ của nước nên phần nước dâng lên có thể tích <b>bằng thể tích viên bi</b>: V<sub>bi</sub> = <sup>4</sup>⁄<sub>3</sub>π · 2³ = <sup>32</sup>⁄<sub>3</sub>π cm³. Phần nước dâng là một hình trụ bán kính 4 cm, cao x: π · 4² · x = <sup>32</sup>⁄<sub>3</sub>π, nên <b>x = ⅔ cm ≈ 0,67 cm</b> cho mỗi viên. Còn trống 12 − 8 = 4 cm, vậy cần 4 : ⅔ = <b>6 viên</b> thì nước vừa chạm miệng cốc; thả thêm nữa nước sẽ tràn.',
        [[S.n >= 6 ? '✔ Nước đã chạm miệng cốc' : '⚪ Thả một viên bi', () => { if (S.n < 6) S.n++; }, 'pri'], [S.ms ? '🙈 Ẩn số đo mực nước' : '📏 Đo mực nước', () => { S.ms = 1 - S.ms; }], ['↺ Lấy hết bi ra', () => { S.n = 0; }]]); }
    ctx.view([0, 10.5, 27], [0, 6.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Thả viên bi vào cốc nước', GR9 + L3);
    ui.p(P, 'Vật chìm hẳn trong nước chiếm một phần thể tích đúng bằng thể tích của nó, làm nước dâng lên. Dạng toán này thường gặp ở câu hình học thực tế: tính thể tích vật qua mực nước dâng, hoặc tính mực nước sau khi thả vật.');
    ui.note(P, 'Kéo chuột để xoay góc nhìn. Sáu viên bi xếp vừa khít trong cốc thành ba lớp.');
    Lab.details(P, ANS, 'Mỗi viên bi làm nước dâng ⅔ cm. Sau 3 viên: 8 + 2 = 10 cm. Sau 6 viên: 12 cm, vừa chạm miệng cốc.<br>Ngược lại: nếu thả một vật vào cốc này mà nước dâng 1,5 cm thì vật có thể tích π · 16 · 1,5 = 24π ≈ 75,4 cm³.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); let inw = 0;
      balls.forEach((m, i) => { if (i >= S.n) { m.visible = false; m.position.y = YS; m.vy = 0; return; } m.visible = true; if (m.position.y > m.tg.y) { m.vy += dt * 22; m.position.y = Math.max(m.tg.y, m.position.y - m.vy * dt * (m.position.y < Y0 + A.lv * K ? 0.45 : 1)); } if (m.position.y - rb < Y0 + A.lv * K) inw++; });
      const tg = 8 + inw * DH; A.lv += (tg - A.lv) * Math.min(1, dt * 5); if (Math.abs(tg - A.lv) < 0.002) A.lv = tg; const h = A.lv * K * 0.995; wat.scale.y = h; wat.position.y = Y0 + h / 2;
      lb.el.textContent = (S.n ? `Đã thả ${S.n} viên bi` : 'Chưa thả viên bi nào') + (S.ms || S.show ? ` · mực nước ≈ ${fm(A.lv, 2)} cm` : ''); } };
  },
});
})();
