/* Toán 7 – đại lượng tỉ lệ thuận, tỉ lệ nghịch; biến cố và xác suất khi gieo xúc xắc */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, sg, dot, rc } = Lab.km, { sim } = Lab.km7;
const LT = 'Tỉ lệ thuận – Tỉ lệ nghịch', LX = 'Xác suất';
const plot = (x, X0, X1, YB, YT, xm, ym, xs, ys, xl, yl) => { const P2 = (a, b) => [X0 + a / xm * (X1 - X0), YB - b / ym * (YB - YT)];
  for (let a = 0; a <= xm + 1e-9; a += xs) { sg(x, P2(a, 0), P2(a, ym), a ? C.grid : C.w, a ? 2 : 4); tx(x, fm(a), P2(a, 0)[0], YB + 22, 20, C.d); }
  for (let b = 0; b <= ym + 1e-9; b += ys) { sg(x, P2(0, b), P2(xm, b), b ? C.grid : C.w, b ? 2 : 4); if (b) tx(x, fm(b), X0 - 12, P2(0, b)[1], 20, C.d, 'right'); }
  tx(x, xl, (X0 + X1) / 2, YB + 56, 22, C.w); tx(x, yl, X0, YT - 28, 22, C.w); return P2; };

/* ---------- Hai đại lượng tỉ lệ thuận ---------- */
sim('ti-le-thuan', LT, '🚰', 'Hai đại lượng tỉ lệ thuận', 'Vòi nước chảy đều vào bể, mua vở cùng giá: đại lượng này tăng bao nhiêu lần thì đại lượng kia tăng bấy nhiêu lần, tỉ số của chúng không đổi', E => {
  const { S, x } = E; Object.assign(S, { k: 0, x: 6, ms: 0 });
  const CS = [{ n: 'Vòi nước chảy vào bể', kk: 12, xu: ' phút', yu: ' lít', ym: 120, ys: 20, xl: 'thời gian x (phút)', yl: 'lượng nước y (lít)', de: 'Một vòi nước chảy đều vào bể, mỗi phút được 12 lít. Gọi y (lít) là lượng nước trong bể sau x (phút).' }, { n: 'Mua vở cùng loại', kk: 8, xu: ' quyển', yu: ' nghìn đồng', ym: 80, ys: 10, xl: 'số vở x (quyển)', yl: 'số tiền y (nghìn đồng)', de: 'Mỗi quyển vở giá 8 nghìn đồng. Gọi y (nghìn đồng) là số tiền mua x (quyển) vở.' }];
  const c = () => CS[S.k], rows = () => [...new Set([1, 2, 4, S.x])].filter(v => v > 0);
  return { tt: 'x tăng gấp đôi thì y thay đổi thế nào?',
    chips: () => CS.map((q, i) => [q.n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `${c().de} <b>Dự đoán: khi x tăng gấp đôi (từ 2 lên 4) thì y thay đổi thế nào? Với x = ${S.x} thì y bằng bao nhiêu? Tỉ số y : x có thay đổi không?</b>`,
    c: () => { const q = c(); return `x = 2 thì y = ${2 * q.kk}; x = 4 thì y = ${4 * q.kk}: x tăng gấp đôi thì y cũng <b>tăng gấp đôi</b>. Tỉ số y : x luôn bằng <b>${q.kk}</b>, nên <b>y = ${q.kk}x</b>; ta nói y <b>tỉ lệ thuận</b> với x theo hệ số tỉ lệ ${q.kk}. Với x = ${S.x}: y = ${q.kk} · ${S.x} = <b>${q.kk * S.x}${q.yu}</b>. Trên hình, các điểm (x; y) nằm thẳng hàng với gốc O.`; },
    btns: () => [[S.ms ? '🙈 Ẩn giá trị của y' : '🧮 Tính y', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl('Giá trị của x', 0, 10, 1, 'x', v => v + c().xu)],
    top: () => `x = ${S.x}${c().xu} · y = ` + (S.ms || S.show || S.x <= 2 ? c().kk * S.x + c().yu : '?'),
    draw() { const q = c(), on = S.ms || S.show;
      if (S.k === 0) { const h = S.x / 10 * 340; rc(x, 70, 470 - h, 210, h, 'rgba(63,143,232,.55)', null); sg(x, [70, 110], [70, 470], C.w, 5); sg(x, [70, 470], [280, 470], C.w, 5); sg(x, [280, 470], [280, 110], C.w, 5); sg(x, [150, 60], [190, 60], C.d, 8); sg(x, [190, 60], [190, 96], C.d, 8); if (S.x > 0 && S.x < 10) sg(x, [190, 100], [190, 470 - h], 'rgba(63,143,232,.8)', 6); }
      else { for (let i = 0; i < S.x; i++) rc(x, 90, 440 - i * 34, 170, 30, i % 2 ? C.y : C.b, C.k, 3); sg(x, [60, 472], [290, 472], C.w, 4); }
      tx(x, S.x + q.xu, 175, 510, 26, C.w, 'center', 700);
      const P2 = plot(x, 400, 860, 470, 120, 10, q.ym, 1, q.ys, q.xl, q.yl); if (S.show) sg(x, P2(0, 0), P2(10, q.kk * 10), C.b, 4); for (let i = 0; i <= S.x; i++) dot(x, P2(i, q.kk * i), i === S.x ? 11 : 7, i === S.x ? C.r : C.b); const p = P2(S.x, q.kk * S.x); sg(x, p, P2(S.x, 0), C.r, 3, [8, 8]); if (on) sg(x, p, P2(0, q.kk * S.x), C.r, 3, [8, 8]);
      const L = 930; ['x', 'y', 'y : x'].forEach((t, i) => tx(x, t, L + 60 + i * 140, 120, 28, C.d, 'center', 700)); sg(x, [L, 146], [L + 400, 146], C.d, 2);
      rows().forEach((v, i) => { const y = 180 + i * 52, sh = v <= 2 || on, cur = v === S.x; tx(x, String(v), L + 60, y, 30, cur ? C.r : C.w, 'center', 800); tx(x, sh ? String(q.kk * v) : '?', L + 200, y, 30, cur ? C.r : C.w, 'center', 800); tx(x, S.show ? String(q.kk) : sh && v <= 2 ? String(q.kk) : '?', L + 340, y, 30, C.y, 'center', 800); });
      if (S.show) tx(x, 'y = ' + q.kk + 'x', L + 60, 180 + rows().length * 52 + 24, 34, C.b, 'left', 800); },
    p: 'Nếu y = kx (k là hằng số khác 0) thì y tỉ lệ thuận với x theo hệ số tỉ lệ k. Khi đó tỉ số hai giá trị tương ứng luôn không đổi, và x tăng (giảm) bao nhiêu lần thì y tăng (giảm) bấy nhiêu lần.',
    ans: 'Vòi nước: y = 12x; 6 phút được 72 lít.<br>Mua vở: y = 8x; 6 quyển hết 48 nghìn đồng.' };
});

/* ---------- Hai đại lượng tỉ lệ nghịch ---------- */
sim('ti-le-nghich', LT, '🧱', 'Hai đại lượng tỉ lệ nghịch', 'Hình chữ nhật có diện tích không đổi, đội thợ làm cùng một công việc: đại lượng này tăng bao nhiêu lần thì đại lượng kia giảm bấy nhiêu lần, tích của chúng không đổi', E => {
  const { S, x } = E; Object.assign(S, { k: 0, i: 1, ms: 0 }); const DV = [2, 3, 4, 6, 8, 12], U = 38, O = [70, 530];
  const CS = [{ n: 'Hình chữ nhật cùng diện tích', xn: 'cạnh đáy x (cm)', yn: 'chiều cao y (cm)', xu: ' cm', yu: ' cm', cell: 'mỗi ô là 1 cm²', de: 'Các hình chữ nhật đều có diện tích 24 cm². Gọi x (cm) là cạnh đáy, y (cm) là chiều cao của hình.' }, { n: 'Đội thợ và số ngày', xn: 'số thợ x (người)', yn: 'số ngày y (ngày)', xu: ' thợ', yu: ' ngày', cell: 'mỗi ô là 1 công (một thợ làm một ngày)', de: 'Xây xong một bức tường cần 24 công (một công là một thợ làm trong một ngày), các thợ làm việc như nhau. Gọi x là số thợ, y là số ngày làm xong.' }];
  const c = () => CS[S.k], X = () => DV[S.i], Y = () => 24 / DV[S.i];
  return { tt: 'x tăng gấp đôi thì y thay đổi thế nào?',
    chips: () => CS.map((q, i) => [q.n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `${c().de} Hiện x = ${X()}. <b>Dự đoán: y bằng bao nhiêu? Khi x tăng gấp đôi thì y thay đổi thế nào? Tích x · y có thay đổi không?</b>`,
    c: () => `Với x = ${X()}: y = 24 : ${X()} = <b>${fm(Y())}${c().yu}</b>. Khi x tăng gấp đôi thì y <b>giảm đi một nửa</b> (ví dụ x = 3 thì y = 8; x = 6 thì y = 4). Tích <b>x · y luôn bằng 24</b>, nên <b>y = 24 : x</b>; ta nói y <b>tỉ lệ nghịch</b> với x theo hệ số tỉ lệ 24. Các điểm (x; y) không nằm trên một đường thẳng mà nằm trên một đường cong đi xuống.`,
    btns: () => [[S.ms ? '🙈 Ẩn giá trị của y' : '🧮 Tính y', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl('Giá trị của x', 0, 5, 1, 'i', v => DV[v] + c().xu)],
    top: () => `x = ${X()}${c().xu} · y = ` + (S.ms || S.show ? fm(Y()) + c().yu : '?'),
    draw() { const q = c(), on = S.ms || S.show, w = X() * U, h = Y() * U;
      rc(x, O[0], O[1] - h, w, h, S.k ? 'rgba(255,169,77,.45)' : 'rgba(111,182,255,.40)', null); for (let i = 0; i <= X(); i++) sg(x, [O[0] + i * U, O[1]], [O[0] + i * U, O[1] - h], C.w, i % X() ? 1.5 : 4); for (let j = 0; j <= Y(); j++) sg(x, [O[0], O[1] - j * U], [O[0] + w, O[1] - j * U], C.w, j % Y() ? 1.5 : 4);
      tx(x, 'x = ' + X(), O[0] + w / 2, O[1] + 26, 26, C.y, 'center', 800); tx(x, 'y = ' + (on ? fm(Y()) : '?'), O[0] + w + 54, O[1] - h / 2, 26, C.g, 'center', 800); tx(x, q.cell, 70, 34, 22, C.d, 'left');
      const P2 = plot(x, 660, 960, 470, 130, 12, 12, 2, 2, q.xn, q.yn); if (S.show) { x.beginPath(); for (let v = 2; v <= 12; v += 0.25) { const p = P2(v, 24 / v); v === 2 ? x.moveTo(p[0], p[1]) : x.lineTo(p[0], p[1]); } x.strokeStyle = C.b; x.lineWidth = 4; x.stroke(); DV.forEach(v => dot(x, P2(v, 24 / v), 7, C.b)); }
      const p = P2(X(), on ? Y() : 0); if (on) { sg(x, p, P2(X(), 0), C.r, 3, [8, 8]); sg(x, p, P2(0, Y()), C.r, 3, [8, 8]); } dot(x, p, 11, C.r);
      const L = 1030; tx(x, 'x = ' + X(), L, 150, 32, C.y, 'left', 800); tx(x, 'y = ' + (on ? fm(Y()) : '?'), L, 200, 32, C.g, 'left', 800); tx(x, 'x · y = ' + (on ? '24' : '?'), L, 264, 32, C.w, 'left', 800); if (S.show) tx(x, 'y = 24 : x', L, 340, 34, C.b, 'left', 800); },
    p: 'Nếu y = a : x, hay x · y = a (a là hằng số khác 0), thì y tỉ lệ nghịch với x theo hệ số tỉ lệ a. Khi đó tích hai giá trị tương ứng không đổi, và x tăng bao nhiêu lần thì y giảm bấy nhiêu lần.',
    ans: 'Diện tích 24 cm²: x = 3 thì y = 8; x = 6 thì y = 4; x = 12 thì y = 2.<br>24 công: 3 thợ làm 8 ngày; 6 thợ làm 4 ngày; 8 thợ làm 3 ngày.' };
});

/* ---------- Biến cố chắc chắn, không thể, ngẫu nhiên; xác suất khi gieo một con xúc xắc ---------- */
sim('bien-co-xuc-xac', LX, '🎲', 'Biến cố khi gieo xúc xắc', 'Gieo một con xúc xắc: biến cố nào chắc chắn xảy ra, không thể xảy ra, có thể xảy ra? Đếm số mặt thuận lợi để tìm xác suất', E => {
  const { S, x } = E, A = { roll: 0, f: 0, n: 0, m: 0, last: 0 }; Object.assign(S, { k: 2, rec: 0 });
  const EV = [{ n: 'Số chấm nhỏ hơn 7', f: [1, 2, 3, 4, 5, 6], ty: 'biến cố <b>chắc chắn</b>', pr: '1', why: 'mặt nào cũng có số chấm nhỏ hơn 7' }, { n: 'Số chấm bằng 7', f: [], ty: 'biến cố <b>không thể</b>', pr: '0', why: 'không có mặt nào 7 chấm' }, { n: 'Số chấm là số chẵn', f: [2, 4, 6], ty: 'biến cố <b>ngẫu nhiên</b>', pr: '3/6 = 1/2', why: 'có 3 mặt thuận lợi (2, 4, 6) trong 6 mặt' }, { n: 'Số chấm lớn hơn 4', f: [5, 6], ty: 'biến cố <b>ngẫu nhiên</b>', pr: '2/6 = 1/3', why: 'có 2 mặt thuận lợi (5, 6) trong 6 mặt' }, { n: 'Ra mặt 6 chấm', f: [6], ty: 'biến cố <b>ngẫu nhiên</b>', pr: '1/6', why: 'chỉ có 1 mặt thuận lợi trong 6 mặt' }];
  const PIP = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
  const die = (cx, cy, s, v, fill, ring) => { rc(x, cx - s / 2, cy - s / 2, s, s, fill, ring || C.k, ring ? 7 : 3); PIP[v].forEach(p => dot(x, [cx + p[0] * s * 0.27, cy + p[1] * s * 0.27], s * 0.085, C.k)); };
  const e = () => EV[S.k], clr = () => { A.n = 0; A.m = 0; A.last = 0; A.roll = 0; };
  return { tt: () => `Biến cố "${e().n}" có xảy ra không?`,
    chips: () => EV.map((q, i) => [q.n, () => { S.k = i; clr(); S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Gieo một con xúc xắc cân đối. Xét biến cố <b>"${e().n}"</b>. <b>Dự đoán: biến cố này chắc chắn xảy ra, không thể xảy ra, hay có thể xảy ra, có thể không? Khả năng xảy ra là bao nhiêu?</b> Gieo thử nhiều lần và tự ghi kết quả vào vở.`,
    c: () => `Đây là ${e().ty}: ${e().why}. Sáu mặt của xúc xắc có khả năng xuất hiện như nhau, nên xác suất của biến cố bằng số mặt thuận lợi chia cho 6: <b>P = ${e().pr}</b>. Biến cố chắc chắn có xác suất 1, biến cố không thể có xác suất 0, biến cố ngẫu nhiên có xác suất nằm giữa 0 và 1.`,
    btns: () => [[A.roll > 0 ? '… đang gieo' : '🎲 Gieo xúc xắc', () => { if (A.roll <= 0) A.roll = 0.7; }, 'pri'], [S.rec ? '🙈 Ẩn số liệu của máy' : '📋 Hiện số liệu của máy', () => { S.rec = 1 - S.rec; }], ['↺ Gieo lại từ đầu', clr]],
    top: () => A.roll > 0 ? 'Đang gieo…' : A.last ? `Ra mặt ${A.last} chấm: biến cố ${e().f.includes(A.last) ? 'xảy ra' : 'không xảy ra'}` : 'Chưa gieo',
    tick(dt) { if (A.roll <= 0) return false; A.roll -= dt; A.f = 1 + Math.floor(Math.random() * 6); if (A.roll <= 0) { A.last = A.f; A.n++; if (e().f.includes(A.last)) A.m++; E.paint(); } return true; },
    draw() { const ev = e(), fv = ev.f.length; tx(x, 'Sáu kết quả có thể xảy ra:', 70, 60, 26, C.d, 'left');
      for (let v = 1; v <= 6; v++) { const ok = ev.f.includes(v); die(130 + (v - 1) * 132, 160, 104, v, S.show ? (ok ? C.g : '#8a93ad') : C.w, A.roll <= 0 && A.last === v ? C.r : null); if (S.show && ok) tx(x, '✔', 130 + (v - 1) * 132, 240, 28, C.g, 'center', 800); }
      const bx = 70, bw = 790, by = 420; tx(x, 'Thang xác suất', bx, by - 62, 24, C.d, 'left'); rc(x, bx, by - 14, bw, 28, 'rgba(255,255,255,.10)', C.w, 3); [0, 0.5, 1].forEach(t => { sg(x, [bx + t * bw, by - 24], [bx + t * bw, by + 24], C.w, 3); tx(x, t === 0.5 ? '½' : String(t), bx + t * bw, by + 46, 26, C.w, 'center', 700); }); tx(x, 'không thể', bx, by + 82, 22, C.d, 'left'); tx(x, 'chắc chắn', bx + bw, by + 82, 22, C.d, 'right');
      if (S.show) { rc(x, bx, by - 14, bw * fv / 6, 28, C.g, null); dot(x, [bx + bw * fv / 6, by], 15, C.r); tx(x, 'P = ' + ev.pr, bx + bw * fv / 6, by - 44, 28, C.r, fv > 4 ? 'right' : fv < 2 ? 'left' : 'center', 800); }
      const L = 980; die(L + 80, 170, 150, A.roll > 0 ? A.f : A.last || 1, A.last || A.roll > 0 ? C.w : '#8a93ad', null); tx(x, A.roll > 0 ? 'đang gieo…' : A.last ? (ev.f.includes(A.last) ? '✔ biến cố xảy ra' : '✘ không xảy ra') : 'chưa gieo', L + 180, 170, 26, A.roll > 0 || !A.last ? C.d : ev.f.includes(A.last) ? C.g : C.r, 'left', 800);
      if (S.rec) { tx(x, 'Số lần gieo: ' + A.n, L, 320, 28, C.w, 'left', 700); tx(x, 'Số lần biến cố xảy ra: ' + A.m, L, 364, 28, C.w, 'left', 700); if (A.n) tx(x, `Tỉ lệ: ${A.m}/${A.n} ≈ ${fm(A.m / A.n, 2)}`, L, 408, 28, C.y, 'left', 800); } else tx(x, 'Số liệu của máy đang ẩn', L, 320, 24, C.d, 'left'); },
    p: 'Biến cố chắc chắn luôn xảy ra, biến cố không thể không bao giờ xảy ra, biến cố ngẫu nhiên thì không biết trước. Khi các kết quả có khả năng xảy ra như nhau, xác suất của biến cố bằng số kết quả thuận lợi chia cho tổng số kết quả.',
    note: 'Học sinh tự ghi kết quả từng lần gieo; số liệu của máy chỉ hiện khi giáo viên bấm nút. Gieo càng nhiều lần, tỉ lệ thực tế càng gần xác suất.',
    ans: 'Nhỏ hơn 7: chắc chắn, P = 1.<br>Bằng 7: không thể, P = 0.<br>Số chẵn: P = 1/2. Lớn hơn 4: P = 1/3. Ra mặt 6 chấm: P = 1/6.' };
});
})();
