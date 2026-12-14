/* Toán 7 – số hữu tỉ trên trục số, số vô tỉ √2, biểu đồ hình quạt tròn */
(function () {
'use strict';
const { clamp } = Lab.u, { tx } = Lab.k6, { C, fm, pg, sg, dot, rc } = Lab.km, { sim } = Lab.km7;
const LS = 'Số hữu tỉ – Số thực', LB = 'Biểu đồ hình quạt tròn', gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const fr = (a, b) => { const g = gcd(a, b) || 1; return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`; };

/* ---------- Biểu diễn số hữu tỉ trên trục số, số đối, giá trị tuyệt đối ---------- */
sim('so-huu-ti-truc-so', LS, '📍', 'Số hữu tỉ trên trục số', 'Chia mỗi đoạn đơn vị thành các phần bằng nhau để chấm điểm biểu diễn một phân số trên trục số; xem số đối và khoảng cách đến điểm 0', E => {
  const { S, x } = E; Object.assign(S, { a: -5, b: 4, ms: 0, op: 0 }); const X = v => 700 + v * 100, Y = 330;
  return { tt: () => `Điểm biểu diễn số ${S.a}/${S.b} nằm ở đâu trên trục số?`,
    q: () => `Cho số hữu tỉ ${S.a}/${S.b}. <b>Dự đoán: điểm biểu diễn số này nằm giữa hai số nguyên nào, bên trái hay bên phải điểm 0? Số đối của nó nằm ở đâu? Nó cách điểm 0 bao nhiêu?</b>`,
    c: () => { const v = S.a / S.b, lo = Math.floor(v); return `Chia mỗi đoạn đơn vị thành <b>${S.b} phần bằng nhau</b>, rồi từ điểm 0 đi ${Math.abs(S.a)} phần về bên ${S.a < 0 ? 'trái' : 'phải'}: được điểm biểu diễn ${S.a}/${S.b}${fr(S.a, S.b) !== `${S.a}/${S.b}` ? ` (cũng là điểm biểu diễn ${fr(S.a, S.b)}: các phân số bằng nhau cùng biểu diễn một số hữu tỉ)` : ''}` + (Number.isInteger(v) ? '' : `, nằm giữa ${lo} và ${lo + 1}`) + `. Số đối ${fr(-S.a, S.b)} nằm đối xứng qua điểm 0. Khoảng cách từ điểm đó đến điểm 0 là <b>giá trị tuyệt đối</b>: |${S.a}/${S.b}| = ${fr(Math.abs(S.a), S.b)}. Trên trục số, số nằm bên trái thì nhỏ hơn.`; },
    btns: () => [[S.ms ? '🙈 Ẩn điểm' : '📍 Chấm điểm trên trục số', () => { S.ms = 1 - S.ms; }, 'pri'], [S.op ? '− Ẩn số đối' : '⇄ Hiện số đối', () => { S.op = 1 - S.op; }]],
    extra: () => [E.sl('Tử số', -12, 12, 1, 'a', v => String(v)), E.sl('Mẫu số', 2, 4, 1, 'b', v => String(v))],
    top: () => `${S.a}/${S.b}` + (S.show ? ` = ${fm(S.a / S.b, 2)} · |${S.a}/${S.b}| = ${fr(Math.abs(S.a), S.b)}` : ''),
    draw() { const v = S.a / S.b, on = S.ms || S.show; sg(x, [70, Y], [1330, Y], C.w, 5); pg(x, [[1346, Y], [1322, Y - 12], [1322, Y + 12]], C.w, null);
      for (let i = -6 * S.b; i <= 6 * S.b; i++) if (i % S.b) sg(x, [X(i / S.b), Y - 12], [X(i / S.b), Y + 12], C.y, 2);
      for (let i = -6; i <= 6; i++) { sg(x, [X(i), Y - 24], [X(i), Y + 24], C.w, 4); tx(x, String(i), X(i), Y + 54, 30, C.w, 'center', 700); }
      tx(x, `Mỗi đoạn đơn vị chia thành ${S.b} phần bằng nhau`, 70, 80, 28, C.y, 'left', 700);
      if (on) { sg(x, [X(0), Y], [X(v), Y], C.r, 10); dot(x, [X(v), Y], 13, C.r); tx(x, `${S.a}/${S.b}`, X(v), Y - 56, 32, C.r, 'center', 800); tx(x, `đi ${Math.abs(S.a)} phần về bên ${S.a < 0 ? 'trái' : 'phải'}`, 70, 124, 28, C.r, 'left', 700); }
      if (S.op && S.a) { dot(x, [X(-v), Y], 13, C.b); tx(x, `${-S.a}/${S.b}`, X(-v), Y - 56, 32, C.b, 'center', 800); }
      if (S.show && S.a) { const y2 = Y + 110; sg(x, [X(0), y2], [X(v), y2], C.g, 4); sg(x, [X(0), y2 - 12], [X(0), y2 + 12], C.g, 4); sg(x, [X(v), y2 - 12], [X(v), y2 + 12], C.g, 4); tx(x, `khoảng cách đến 0: ${fr(Math.abs(S.a), S.b)}`, (X(0) + X(v)) / 2, y2 + 34, 26, C.g, 'center', 700); } },
    p: 'Số hữu tỉ là số viết được dưới dạng phân số a/b với a, b là số nguyên, b khác 0. Mỗi số hữu tỉ được biểu diễn bởi một điểm trên trục số. Giá trị tuyệt đối của một số là khoảng cách từ điểm biểu diễn số đó đến điểm 0.',
    ans: '−5/4 nằm giữa −2 và −1, bên trái điểm 0; số đối là 5/4; |−5/4| = 5/4.<br>6/4 và 3/2 là cùng một điểm.' };
});

/* ---------- Số vô tỉ √2: cạnh của hình vuông có diện tích 2 ---------- */
sim('can-bac-hai-so-vo-ti', LS, '🔍', 'Số vô tỉ √2', 'Hình vuông có diện tích 2 có cạnh dài bao nhiêu? Phóng to trục số nhiều lần: điểm √2 không bao giờ rơi đúng vào một vạch chia thập phân', E => {
  const { S, x } = E; Object.assign(S, { z: 0 }); const R2 = Math.SQRT2, G = [90, 170], U = 120, XL = 470, XR = 1320, Y = 330;
  return { tt: 'Cạnh của hình vuông có diện tích 2 dài bao nhiêu?',
    q: () => 'Bốn ô vuông cạnh 1 ghép thành hình vuông lớn. Nối trung điểm bốn cạnh được hình vuông tô vàng. <b>Dự đoán: hình vuông vàng có diện tích bao nhiêu? Cạnh của nó dài bao nhiêu, có viết được thành một số thập phân hữu hạn không?</b> Đặt cạnh đó lên trục số rồi phóng to dần để đọc.',
    c: () => 'Hình vuông vàng gồm bốn nửa ô vuông nên có diện tích <b>2</b>. Cạnh của nó là số dương mà bình phương bằng 2, kí hiệu <b>√2</b> (căn bậc hai số học của 2). Phóng to bao nhiêu lần thì điểm √2 vẫn nằm <b>giữa hai vạch chia</b>: √2 = 1,41421356… là số thập phân <b>vô hạn không tuần hoàn</b>, gọi là <b>số vô tỉ</b>; không có phân số nào bằng nó. Số hữu tỉ và số vô tỉ gọi chung là số thực, lấp đầy trục số.',
    btns: () => [[S.z < 4 ? '🔍 Phóng to thêm 10 lần' : '✔ Đã phóng to 10 000 lần', () => { if (S.z < 4) S.z++; }, 'pri'], ['↺ Về trục số ban đầu', () => { S.z = 0; }]],
    top: () => { const p = Math.pow(10, S.z), lo = Math.floor(R2 * p) / p; return `${fm(lo, S.z)} < √2 < ${fm(lo + 1 / p, S.z)}`; },
    draw() { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) rc(x, G[0] + i * U, G[1] + j * U, U, U, 'rgba(111,182,255,.15)', C.w, 3);
      pg(x, [[G[0] + U, G[1]], [G[0] + 2 * U, G[1] + U], [G[0] + U, G[1] + 2 * U], [G[0], G[1] + U]], 'rgba(255,216,74,.45)', C.y, 5); sg(x, [G[0] + U, G[1]], [G[0] + 2 * U, G[1] + U], C.r, 7);
      tx(x, '1', G[0] + U / 2, G[1] - 22, 28, C.w, 'center', 700); tx(x, '1', G[0] - 22, G[1] + U / 2, 28, C.w, 'center', 700); tx(x, S.show ? '√2' : '?', G[0] + 1.5 * U + 30, G[1] + U / 2 - 30, 30, C.r, 'center', 800); tx(x, 'Diện tích = ' + (S.show ? '2' : '?'), G[0] + U, G[1] + 2 * U + 40, 28, C.y, 'center', 800);
      const p = Math.pow(10, S.z), lo = Math.floor(R2 * p) / p, st = 0.1 / p, PX = v => XL + (v - lo) * p * (XR - XL); sg(x, [XL - 30, Y], [XR + 30, Y], C.w, 5);
      for (let i = 0; i <= 10; i++) { const X0 = XL + i * (XR - XL) / 10, big = !(i % 10); sg(x, [X0, Y - (big ? 26 : 16)], [X0, Y + (big ? 26 : 16)], C.w, big ? 5 : 3); if (S.z < 2 || !(i % 2)) tx(x, fm(lo + i * st, S.z + 1), X0, Y + 54, 22, big ? C.w : C.d, 'center', big ? 800 : 400); }
      const m = PX(R2); sg(x, [m, Y - 70], [m, Y + 30], C.r, 4); dot(x, [m, Y], 11, C.r); tx(x, '√2', m, Y - 96, 34, C.r, 'center', 800);
      tx(x, S.z ? `Trục số phóng to ${p.toLocaleString('vi-VN')} lần` : 'Trục số từ 1 đến 2', XL, 150, 28, C.w, 'left', 700); if (S.show) tx(x, '√2 = 1,41421356…', XL, 470, 34, C.y, 'left', 800); },
    p: 'Căn bậc hai số học của số a không âm là số x không âm sao cho x² = a. Có những số, như √2, không viết được dưới dạng phân số: đó là số vô tỉ, viết dưới dạng số thập phân vô hạn không tuần hoàn.',
    ans: '1 &lt; √2 &lt; 2; 1,4 &lt; √2 &lt; 1,5; 1,41 &lt; √2 &lt; 1,42; 1,414 &lt; √2 &lt; 1,415; …<br>Kiểm tra: 1,41² = 1,9881 &lt; 2 &lt; 2,0164 = 1,42².' };
});

/* ---------- Biểu đồ hình quạt tròn: tỉ số phần trăm ứng với phần hình tròn ---------- */
sim('bieu-do-hinh-quat', LB, '🥧', 'Biểu đồ hình quạt tròn', 'Từ bảng số liệu của 40 học sinh, đổi số học sinh thành tỉ số phần trăm rồi thành phần của hình tròn để vẽ và đọc biểu đồ hình quạt tròn', E => {
  const { S, x } = E, A = { t: 0, to: 0 }; Object.assign(S, { a: 16, b: 10, c: 8, ms: 0 }); const NM = ['Bóng đá', 'Cầu lông', 'Bơi lội', 'Môn khác'], CL = [C.b, C.y, C.g, C.o], O = [760, 300], R = 190;
  const cnt = () => { const a = S.a, b = Math.min(S.b, 40 - a), c = Math.min(S.c, 40 - a - b); return [a, b, c, 40 - a - b - c]; };
  return { tt: 'Mỗi nhóm chiếm bao nhiêu phần của hình tròn?',
    q: () => { const n = cnt(); return `Lớp 7A có 40 học sinh, mỗi bạn chọn một môn thể thao yêu thích: ${NM.map((m, i) => `${m.toLowerCase()} ${n[i]} bạn`).join(', ')}. <b>Dự đoán: nhóm bóng đá chiếm bao nhiêu phần trăm của lớp? Trên biểu đồ hình quạt tròn, hình quạt của nhóm đó chiếm bao nhiêu phần hình tròn?</b>`; },
    c: () => { const n = cnt(); return `Tỉ số phần trăm của mỗi nhóm bằng số học sinh của nhóm chia cho 40: bóng đá ${n[0]} : 40 = <b>${fm(n[0] * 2.5, 1)}%</b>. Cả hình tròn ứng với 100%, nên hình quạt của một nhóm chiếm đúng bấy nhiêu phần trăm hình tròn (bóng đá: ${fm(n[0] * 2.5, 1)}% của 360°, tức ${fm(n[0] * 9)}°). Tổng các tỉ số luôn bằng 100%. Nhìn biểu đồ hình quạt, ta so sánh nhanh từng phần với <b>toàn thể</b>: hình quạt càng lớn thì nhóm càng đông.`; },
    btns: () => [[A.to ? '↺ Xoá biểu đồ' : '▶ Vẽ biểu đồ hình quạt', () => { A.to = 1 - A.to; }, 'pri'], [S.ms ? '🙈 Ẩn tỉ số phần trăm' : '🧮 Tính tỉ số phần trăm', () => { S.ms = 1 - S.ms; }]],
    extra: () => [E.sl('Bóng đá', 4, 20, 2, 'a', v => v + ' bạn'), E.sl('Cầu lông', 4, 12, 2, 'b', v => v + ' bạn'), E.sl('Bơi lội', 2, 8, 2, 'c', v => v + ' bạn')],
    top: () => { const n = cnt(); return 'Lớp 7A: 40 học sinh' + (S.ms || S.show ? ' · ' + NM.map((m, i) => `${m} ${fm(n[i] * 2.5, 1)}%`).join(' · ') : ''); },
    tick(dt) { const d = A.to - A.t; if (!d) return false; A.t = Math.abs(d) < dt / 2 ? A.to : A.t + Math.sign(d) * dt / 2; return true; },
    draw() { const n = cnt(), on = S.ms || S.show; let k = 0; tx(x, '40 học sinh, mỗi chấm là một bạn', 70, 70, 24, C.d, 'left');
      n.forEach((v, i) => { for (let j = 0; j < v; j++, k++) dot(x, [100 + (k % 8) * 52, 130 + Math.floor(k / 8) * 62], 19, CL[i]); });
      x.beginPath(); x.arc(O[0], O[1], R, 0, 7); x.strokeStyle = C.d; x.lineWidth = 3; x.stroke(); let a0 = -Math.PI / 2; const lim = -Math.PI / 2 + A.t * 2 * Math.PI;
      n.forEach((v, i) => { const a1 = a0 + v / 40 * 2 * Math.PI, e = Math.min(a1, lim); if (e > a0 + 1e-6) { x.beginPath(); x.moveTo(O[0], O[1]); x.arc(O[0], O[1], R, a0, e); x.closePath(); x.fillStyle = CL[i]; x.fill(); x.strokeStyle = C.k; x.lineWidth = 3; x.stroke(); if (on && A.t >= 1 && v) { const m = (a0 + a1) / 2; tx(x, fm(v * 2.5, 1) + '%', O[0] + R * 0.62 * Math.cos(m), O[1] + R * 0.62 * Math.sin(m), 26, C.k, 'center', 800); } } a0 = a1; });
      const L = 1010; tx(x, 'Môn', L, 110, 24, C.d, 'left'); tx(x, 'Số bạn', L + 200, 110, 24, C.d, 'center'); tx(x, 'Tỉ số', L + 320, 110, 24, C.d, 'center'); sg(x, [L, 132], [L + 370, 132], C.d, 2);
      n.forEach((v, i) => { const y = 170 + i * 54; rc(x, L, y - 13, 26, 26, CL[i], null); tx(x, NM[i], L + 40, y, 26, C.w, 'left', 700); tx(x, String(v), L + 200, y, 28, C.w, 'center', 800); tx(x, on ? fm(v * 2.5, 1) + '%' : '?', L + 320, y, 28, CL[i], 'center', 800); });
      sg(x, [L, 372], [L + 370, 372], C.d, 2); tx(x, 'Tổng', L + 40, 404, 26, C.w, 'left', 700); tx(x, '40', L + 200, 404, 28, C.w, 'center', 800); tx(x, on ? '100%' : '?', L + 320, 404, 28, C.w, 'center', 800); },
    p: 'Biểu đồ hình quạt tròn biểu diễn tỉ số phần trăm của từng phần so với toàn thể: cả hình tròn là 100%, mỗi hình quạt ứng với tỉ số phần trăm của một nhóm.',
    note: 'Số liệu trong mô phỏng là số giả định. Kéo các thanh để đổi số học sinh từng nhóm; nhóm "Môn khác" là phần còn lại.',
    ans: 'Bóng đá 16 : 40 = 40%; cầu lông 10 : 40 = 25%; bơi lội 8 : 40 = 20%; môn khác 6 : 40 = 15%. Tổng 100%.' };
});
})();
