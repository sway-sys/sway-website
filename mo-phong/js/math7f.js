/* Toán 7 – làm tròn số, tỉ lệ thức, tam giác cân, nhân đa thức một biến */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc, ease, arc } = Lab.km, { sim, sm } = Lab.km7, D2R = Math.PI / 180;

/* ---------- Làm tròn số: số đó gần vạch nào hơn ---------- */
sim('lam-tron-so', 'Số hữu tỉ – Số thực', '🎯', 'Làm tròn số', 'Đặt số cần làm tròn lên trục số giữa hai vạch chia gần nhất: nó gần vạch nào hơn thì làm tròn về vạch đó', E => {
  const { S, x } = E; Object.assign(S, { k: 1, n: 718, ms: 0 }); const NM = ['hàng đơn vị', 'hàng phần mười', 'hàng phần trăm'], XL = 170, XR = 1230, Y = 330;
  const v = () => 2 + S.n / 1000, st = () => Math.pow(10, -S.k), lo = () => Math.floor(v() / st() + 1e-9) * st(), rd = () => Math.round(v() / st() + 1e-9) * st();
  return { tt: () => `Làm tròn ${fm(v(), 3)} đến ${NM[S.k]}`,
    chips: () => NM.map((n, i) => ['Đến ' + n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Cần làm tròn số ${fm(v(), 3)} đến ${NM[S.k]}. <b>Dự đoán: số này nằm giữa hai vạch chia nào? Nó gần vạch nào hơn? Kết quả làm tròn là bao nhiêu?</b>`,
    c: () => { const a = lo(), b = a + st(), m = a + st() / 2, up = v() >= m - 1e-9; return `${fm(v(), 3)} nằm giữa ${fm(a, S.k)} và ${fm(b, S.k)}; điểm chính giữa là ${fm(m, S.k + 1)}. Số đã cho ${Math.abs(v() - m) < 1e-9 ? 'nằm đúng chính giữa, quy ước làm tròn lên' : up ? 'nằm bên phải điểm giữa nên gần ' + fm(b, S.k) + ' hơn' : 'nằm bên trái điểm giữa nên gần ' + fm(a, S.k) + ' hơn'}: <b>${fm(v(), 3)} ≈ ${fm(rd(), S.k)}</b>. Quy tắc: nhìn chữ số ngay bên phải hàng làm tròn; nếu nhỏ hơn 5 thì bỏ đi, nếu từ 5 trở lên thì cộng thêm 1 vào chữ số của hàng làm tròn.`; },
    btns: () => [[S.ms ? '🙈 Ẩn kết quả' : '📍 Xem gần vạch nào hơn', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl('Số cần làm tròn', 0, 999, 1, 'n', n => fm(2 + n / 1000, 3))],
    top: () => `${fm(v(), 3)} ≈ ` + (S.ms || S.show ? fm(rd(), S.k) : '?'),
    draw() { const a = lo(), s = st(), X = t => XL + (t - a) / s * (XR - XL), on = S.ms || S.show, r = rd(); sg(x, [XL - 60, Y], [XR + 60, Y], C.w, 5);
      for (let i = 0; i <= 10; i++) { const t = a + i * s / 10, big = i % 10 === 0, md = i === 5; sg(x, [X(t), Y - (big ? 30 : md ? 22 : 12)], [X(t), Y + (big ? 30 : md ? 22 : 12)], big ? C.w : md ? C.y : C.d, big ? 5 : 3); if (big) tx(x, fm(t, S.k), X(t), Y + 66, 40, on && Math.abs(t - r) < 1e-9 ? C.g : C.w, 'center', 800); if (md) tx(x, fm(t, S.k + 1), X(t), Y + 54, 24, C.y, 'center', 700); }
      const p = X(v()); sg(x, [p, Y - 80], [p, Y], C.r, 4); dot(x, [p, Y], 12, C.r); tx(x, fm(v(), 3), p, Y - 108, 36, C.r, 'center', 800);
      if (on) { const q = X(r); sg(x, [p, Y - 44], [q, Y - 44], C.g, 5); pg(x, [[q, Y - 44], [q + (q > p ? -20 : 20), Y - 56], [q + (q > p ? -20 : 20), Y - 32]], C.g, null); tx(x, `${fm(v(), 3)} ≈ ${fm(r, S.k)}`, 700, 110, 44, C.g, 'center', 800); } else tx(x, `${fm(v(), 3)} ≈ ?`, 700, 110, 44, C.w, 'center', 800); },
    p: 'Làm tròn một số đến một hàng nào đó là thay số ấy bằng số gần nó nhất trong các số chỉ có chữ số đến hàng đó. Kết quả làm tròn là số gần đúng, viết với dấu ≈.',
    ans: '2,718 ≈ 3 (đến hàng đơn vị); ≈ 2,7 (đến hàng phần mười); ≈ 2,72 (đến hàng phần trăm).' };
});

/* ---------- Tỉ lệ thức: phóng to tấm ảnh mà không méo ---------- */
sim('ti-le-thuc', 'Tỉ lệ thuận – Tỉ lệ nghịch', '🖼️', 'Tỉ lệ thức', 'Phóng to một tấm ảnh 3 × 2 mà không bị méo: chiều rộng và chiều cao mới phải lập với kích thước cũ một tỉ lệ thức', E => {
  const { S, x } = E; Object.assign(S, { w: 9, ms: 0, bad: 0 }); const U = 40, O = [80, 500];
  const h = () => S.bad ? 2 + (S.w - 3) : S.w * 2 / 3;
  return { tt: 'Phóng to ảnh thế nào để không bị méo?',
    q: () => `Tấm ảnh gốc rộng 3 cm, cao 2 cm. Cần phóng to thành ảnh rộng ${fm(S.w)} cm mà hình trong ảnh không bị méo. <b>Dự đoán: chiều cao mới phải là bao nhiêu? Nếu cộng thêm vào chiều rộng và chiều cao cùng một số thì ảnh có giữ được hình dạng không?</b>`,
    c: () => `Ảnh không méo khi tỉ số giữa chiều rộng và chiều cao giữ nguyên: <b>3 : 2 = ${fm(S.w)} : y</b>. Đẳng thức của hai tỉ số như vậy gọi là <b>tỉ lệ thức</b>. Từ đó 3 · y = 2 · ${fm(S.w)} (tích trung tỉ bằng tích ngoại tỉ), nên y = ${fm(2 * S.w)} : 3 = <b>${fm(S.w * 2 / 3)} cm</b>. Trên hình, hai ảnh cùng hình dạng thì có chung đường chéo. Nếu cộng thêm cùng một số (${fm(S.w)} × ${fm(2 + S.w - 3)}) thì ${fm(S.w)} : ${fm(2 + S.w - 3)} khác 3 : 2, đường chéo lệch đi và ảnh bị méo.`,
    btns: () => [[S.ms ? '🙈 Ẩn chiều cao' : '📏 Đo chiều cao mới', () => { S.ms = 1 - S.ms; }, 'pri'], [S.bad ? '↺ Phóng to đúng tỉ lệ' : '✘ Thử cộng thêm cùng một số', () => { S.bad = 1 - S.bad; }]],
    extra: () => [E.sl('Chiều rộng mới', 3, 12, 1.5, 'w', v => fm(v) + ' cm')],
    top: () => `Ảnh mới: rộng ${fm(S.w)} cm · cao ` + (S.ms || S.show || S.bad ? fm(h()) + ' cm' : '?') + (S.bad ? ' · bị méo' : ''),
    draw() { const on = S.ms || S.show || S.bad, W = S.w * U, H = h() * U; rc(x, O[0], O[1] - H, W, H, S.bad ? 'rgba(255,122,106,.25)' : 'rgba(95,208,138,.25)', S.bad ? C.r : C.g, 5); rc(x, O[0], O[1] - 2 * U, 3 * U, 2 * U, 'rgba(111,182,255,.55)', C.b, 5);
      sg(x, O, [O[0] + 13 * U, O[1] - 13 * U * 2 / 3], C.y, 3, [10, 8]); sg(x, O, [O[0] + W, O[1] - H], S.bad ? C.r : C.g, 4);
      tx(x, '3', O[0] + 1.5 * U, O[1] - 2 * U - 22, 26, C.b, 'center', 800); tx(x, '2', O[0] + 3 * U + 20, O[1] - U, 26, C.b, 'center', 800); tx(x, fm(S.w), O[0] + W / 2, O[1] + 30, 30, C.w, 'center', 800); tx(x, on ? fm(h()) : '?', O[0] + W + 34, O[1] - H / 2, 30, S.bad ? C.r : C.g, 'center', 800);
      const L = 760; tx(x, 'Ảnh gốc: 3 × 2', L, 120, 30, C.b, 'left', 800); tx(x, `Ảnh mới: ${fm(S.w)} × ${on ? fm(h()) : '?'}`, L, 170, 30, S.bad ? C.r : C.g, 'left', 800); tx(x, `3 : 2 = ${fm(S.w)} : ${S.bad ? '?' : on ? fm(h()) : 'y'}`, L, 260, 44, C.w, 'left', 800);
      if (S.bad) tx(x, `✘ ${fm(S.w)} : ${fm(h())} ≠ 3 : 2 → ảnh méo`, L, 330, 30, C.r, 'left', 800); else if (S.show) { tx(x, `3 · y = 2 · ${fm(S.w)}`, L, 330, 32, C.y, 'left', 800); tx(x, `y = ${fm(S.w * 2 / 3)}`, L, 380, 36, C.g, 'left', 800); } },
    p: 'Tỉ lệ thức là đẳng thức của hai tỉ số a : b = c : d. Tính chất: nếu a : b = c : d thì ad = bc. Nhờ đó, biết ba trong bốn số của một tỉ lệ thức thì tìm được số còn lại.',
    ans: '3 : 2 = 9 : y ⇒ 3y = 18 ⇒ y = 6 cm.<br>Cộng thêm 6 vào cả hai kích thước được 9 × 8: 9 : 8 khác 3 : 2 nên ảnh méo.' };
});

/* ---------- Tam giác cân: gấp đôi theo đường phân giác của góc ở đỉnh ---------- */
sim('tam-giac-can', 'Tam giác bằng nhau', '🔺', 'Tam giác cân', 'Gấp tam giác cân theo đường phân giác của góc ở đỉnh: hai nửa chồng khít lên nhau, nên hai góc ở đáy bằng nhau', E => {
  const { S, x } = E, A = { t: 0, to: 0 }; Object.assign(S, { a: 50, ms: 0 }); const Ap = [470, 90], LN = 380;
  return { tt: 'Hai góc ở đáy của tam giác cân có bằng nhau không?',
    q: () => `Tam giác ABC có AB = AC (tam giác cân tại A), góc ở đỉnh A bằng ${S.a}°. <b>Dự đoán: nếu gấp tam giác theo đường phân giác của góc A thì điểm B rơi vào đâu? Hai góc B và C có bằng nhau không, mỗi góc bao nhiêu độ?</b>`,
    c: () => `Gấp theo đường phân giác AM, cạnh AB trùng lên cạnh AC và vì AB = AC nên <b>B trùng với C</b>: hai nửa chồng khít (hai tam giác ABM và ACM bằng nhau theo trường hợp cạnh – góc – cạnh). Do đó <b>góc B = góc C</b> = (180° − ${S.a}°) : 2 = <b>${fm((180 - S.a) / 2)}°</b>. Đồng thời MB = MC và AM vuông góc với BC: trong tam giác cân, đường phân giác của góc ở đỉnh cũng là trung tuyến, đường cao và trung trực của cạnh đáy.` + (S.a === 60 ? ' Với góc ở đỉnh 60°, cả ba góc đều bằng 60°: đây là <b>tam giác đều</b>.' : ''),
    btns: () => [[A.to ? '↺ Mở tam giác ra' : '▶ Gấp theo đường phân giác góc A', () => { A.to = 1 - A.to; }, 'pri'], [S.ms ? '🙈 Ẩn số đo' : '📐 Đo hai góc ở đáy', () => { S.ms = 1 - S.ms; }]],
    extra: () => [E.sl('Góc ở đỉnh A', 20, 130, 10, 'a', v => v + '°')],
    top: () => (A.t >= 1 ? 'B trùng với C · ' : '') + `Góc A = ${S.a}° · góc B = góc C = ` + (S.ms || S.show ? fm((180 - S.a) / 2) + '°' : '?'),
    tick(dt) { const m = ease(A, 't', A.to, dt, 0.6); if (!m && A._p !== A.t) { A._p = A.t; E.paint(); } return m; },
    draw() { const hf = S.a / 2 * D2R, dx = LN * Math.sin(hf), dy = LN * Math.cos(hf), B = [Ap[0] - dx, Ap[1] + dy], Cc = [Ap[0] + dx, Ap[1] + dy], Mp = [Ap[0], Ap[1] + dy], k = Math.cos(Math.PI * sm(A.t)), Bf = [Ap[0] - dx * k, B[1]], on = S.ms || S.show;
      pg(x, [Ap, Mp, Cc], 'rgba(111,182,255,.30)', C.w, 5); pg(x, [Ap, Bf, Mp], k < 0 ? 'rgba(255,216,74,.45)' : 'rgba(255,216,74,.30)', C.y, 5); sg(x, Ap, Mp, C.r, 3, [10, 8]);
      if (A.t <= 0) { arc(x, B, Cc, Ap, 48, C.y); arc(x, Ap, B, Cc, 48, C.r); } arc(x, Cc, B, Ap, 48, C.b);
      tx(x, 'A', Ap[0], Ap[1] - 30, 32, C.w, 'center', 800); tx(x, 'B', Bf[0] - (k > 0 ? 28 : -30), Bf[1] + 30, 32, C.y, 'center', 800); if (A.t < 1) tx(x, 'C', Cc[0] + 28, Cc[1] + 30, 32, C.w, 'center', 800); else tx(x, '≡ C', Cc[0] + 84, Cc[1] + 30, 32, C.w, 'center', 800); tx(x, 'M', Mp[0], Mp[1] + 30, 28, C.r, 'center', 800);
      const L = 960; tx(x, 'AB = AC', L, 130, 34, C.w, 'left', 800); tx(x, `Góc A = ${S.a}°`, L, 190, 30, C.r, 'left', 800); tx(x, 'Góc B = ' + (on ? fm((180 - S.a) / 2) + '°' : '?'), L, 240, 30, C.y, 'left', 800); tx(x, 'Góc C = ' + (on ? fm((180 - S.a) / 2) + '°' : '?'), L, 290, 30, C.b, 'left', 800); if (A.t >= 1) tx(x, '✔ Hai nửa chồng khít', L, 360, 30, C.g, 'left', 800); if (S.show) tx(x, 'Góc B = góc C', L, 410, 32, C.g, 'left', 800); },
    p: 'Tam giác cân là tam giác có hai cạnh bằng nhau. Trong tam giác cân, hai góc ở đáy bằng nhau; ngược lại, tam giác có hai góc bằng nhau là tam giác cân. Tam giác đều có ba cạnh bằng nhau và ba góc cùng bằng 60°.',
    ans: 'Góc A = 50° thì góc B = góc C = 65°.<br>Góc A = 60° thì tam giác đều. Góc A = 90° thì tam giác vuông cân, hai góc đáy 45°.' };
});

/* ---------- Nhân đa thức một biến bằng diện tích hình chữ nhật ---------- */
sim('nhan-da-thuc-mot-bien', 'Biểu thức đại số và đa thức một biến', '✖️', 'Nhân hai đa thức một biến', 'Hình chữ nhật có hai cạnh x + a và x + b được chia thành bốn mảnh: diện tích cả hình bằng tổng diện tích bốn mảnh, đó chính là cách nhân hai đa thức', E => {
  const { S, x } = E; Object.assign(S, { a: 2, b: 3, st: 0 }); const XL = 200, U = 40, O = [110, 100];
  const mono = (k, v) => k === 1 ? v : k + v;
  return { tt: () => `(x + ${S.a})(x + ${S.b}) bằng đa thức nào?`,
    q: () => `Hình chữ nhật có chiều dài x + ${S.b} và chiều rộng x + ${S.a} (x là một độ dài chưa biết). Chia hình thành bốn mảnh như hình vẽ. <b>Dự đoán: diện tích mỗi mảnh là bao nhiêu? Cộng lại thì (x + ${S.a})(x + ${S.b}) bằng đa thức nào?</b>`,
    c: () => `Bốn mảnh có diện tích x · x = <b>x²</b>, x · ${S.b} = <b>${S.b}x</b>, ${S.a} · x = <b>${mono(S.a, 'x')}</b> và ${S.a} · ${S.b} = <b>${S.a * S.b}</b>. Vậy (x + ${S.a})(x + ${S.b}) = x² + ${S.b}x + ${mono(S.a, 'x')} + ${S.a * S.b}. Hai mảnh ${S.b}x và ${mono(S.a, 'x')} là hai đơn thức <b>cùng bậc</b> nên cộng được: <b>x² + ${S.a + S.b}x + ${S.a * S.b}</b>. Quy tắc: nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các kết quả, thu gọn các hạng tử cùng bậc.`,
    btns: () => [[S.st < 4 ? '▶ Tính diện tích mảnh tiếp theo' : '✔ Đã tính đủ bốn mảnh', () => { if (S.st < 4) S.st++; }, 'pri'], ['↺ Tính lại từ đầu', () => { S.st = 0; }]],
    extra: () => [E.sl('Số a', 1, 5, 1, 'a', v => String(v)), E.sl('Số b', 1, 5, 1, 'b', v => String(v))],
    top: () => `(x + ${S.a})(x + ${S.b}) = ` + (S.show ? `x² + ${S.a + S.b}x + ${S.a * S.b}` : S.st >= 4 ? `x² + ${S.b}x + ${mono(S.a, 'x')} + ${S.a * S.b}` : '?'),
    draw() { const wb = S.b * U, ha = S.a * U, P = [[O[0], O[1], XL, XL, 'x²', 'rgba(111,182,255,.50)'], [O[0] + XL, O[1], wb, XL, S.b + 'x', 'rgba(255,216,74,.50)'], [O[0], O[1] + XL, XL, ha, mono(S.a, 'x'), 'rgba(255,216,74,.50)'], [O[0] + XL, O[1] + XL, wb, ha, String(S.a * S.b), 'rgba(95,208,138,.55)']];
      P.forEach((p, i) => { rc(x, p[0], p[1], p[2], p[3], i < S.st ? p[5] : 'rgba(255,255,255,.05)', C.w, 3); tx(x, i < S.st ? p[4] : '?', p[0] + p[2] / 2, p[1] + p[3] / 2, Math.min(p[2], p[3]) < 60 ? 22 : 30, i < S.st ? C.w : C.d, 'center', 800); });
      tx(x, 'x', O[0] + XL / 2, O[1] - 26, 30, C.b, 'center', 800); tx(x, String(S.b), O[0] + XL + wb / 2, O[1] - 26, 30, C.y, 'center', 800); tx(x, 'x', O[0] - 26, O[1] + XL / 2, 30, C.b, 'center', 800); tx(x, String(S.a), O[0] - 26, O[1] + XL + ha / 2, 30, C.y, 'center', 800);
      const L = 720; tx(x, `(x + ${S.a})(x + ${S.b})`, L, 120, 44, C.w, 'left', 800); const parts = P.map((p, i) => i < S.st ? p[4] : '?'); tx(x, '= ' + parts.join(' + '), L, 200, 36, C.y, 'left', 800); if (S.show) tx(x, `= x² + ${S.a + S.b}x + ${S.a * S.b}`, L, 270, 40, C.g, 'left', 800); },
    p: 'Muốn nhân một đa thức với một đa thức, ta nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích với nhau. Cộng, trừ đa thức một biến: cộng, trừ các hạng tử cùng bậc.',
    ans: '(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6.<br>(x + 1)(x + 4) = x² + 5x + 4.' };
});

/* ---------- Chia đa thức một biến: biết diện tích và một cạnh, tìm cạnh còn lại ---------- */
sim('chia-da-thuc-mot-bien', 'Biểu thức đại số và đa thức một biến', '➗', 'Chia đa thức một biến', 'Hình chữ nhật có diện tích là một đa thức và một cạnh là x + a: dựng dần từng cột để tìm cạnh còn lại, mỗi cột ứng với một bước của phép chia', E => {
  const { S, x } = E; Object.assign(S, { a: 2, b: 3, st: 0 }); const XL = 200, U = 40, O = [110, 110];
  const mono = (k, v) => k === 1 ? v : k + v, P = () => `x² + ${S.a + S.b}x + ${S.a * S.b}`;
  return { tt: () => `(${P()}) : (x + ${S.a}) bằng bao nhiêu?`,
    q: () => `Một hình chữ nhật có diện tích ${P()} và chiều rộng x + ${S.a}. <b>Dự đoán: chiều dài của hình là đa thức nào? Phải xếp những mảnh nào để vừa đủ diện tích đã cho?</b>`,
    c: () => `Bước 1: lấy hạng tử bậc cao nhất x² chia cho x được <b>x</b>; cột rộng x chiếm diện tích x · (x + ${S.a}) = x² + ${mono(S.a, 'x')}, còn lại ${mono(S.b, 'x')} + ${S.a * S.b}. Bước 2: ${mono(S.b, 'x')} chia cho x được <b>${S.b}</b>; cột rộng ${S.b} chiếm ${S.b} · (x + ${S.a}) = ${mono(S.b, 'x')} + ${S.a * S.b}, còn lại <b>0</b>. Vậy (${P()}) : (x + ${S.a}) = <b>x + ${S.b}</b>. Mỗi bước chia là tìm thêm một cột sao cho phần diện tích còn lại nhỏ dần; khi còn lại 0 thì phép chia hết. Thử lại bằng phép nhân: (x + ${S.a})(x + ${S.b}) = ${P()}.`,
    btns: () => [[S.st < 2 ? '▶ Chia bước tiếp theo' : '✔ Đã chia xong', () => { if (S.st < 2) S.st++; }, 'pri'], ['↺ Chia lại từ đầu', () => { S.st = 0; }]],
    extra: () => [E.sl('Số a ở cạnh đã biết', 1, 4, 1, 'a', v => String(v)), E.sl('Số b cần tìm', 1, 5, 1, 'b', () => 'ẩn')],
    top: () => `(${P()}) : (x + ${S.a}) = ` + (S.st >= 2 || S.show ? 'x + ' + S.b : S.st === 1 ? 'x + ?' : '?'),
    draw() { const wb = S.b * U, ha = S.a * U, on2 = S.st >= 2 || S.show, on1 = S.st >= 1 || S.show;
      if (!on1) { x.save(); x.setLineDash([10, 8]); sg(x, [O[0], O[1]], [O[0], O[1] + XL + ha], C.d, 3); x.restore(); }
      if (on1) { rc(x, O[0], O[1], XL, XL, 'rgba(111,182,255,.50)', C.w, 3); tx(x, 'x²', O[0] + XL / 2, O[1] + XL / 2, 30, C.w, 'center', 800); rc(x, O[0], O[1] + XL, XL, ha, 'rgba(255,216,74,.50)', C.w, 3); tx(x, mono(S.a, 'x'), O[0] + XL / 2, O[1] + XL + ha / 2, ha < 60 ? 22 : 30, C.w, 'center', 800); tx(x, 'x', O[0] + XL / 2, O[1] - 26, 30, C.g, 'center', 800); }
      if (on2) { rc(x, O[0] + XL, O[1], wb, XL, 'rgba(255,216,74,.50)', C.w, 3); tx(x, mono(S.b, 'x'), O[0] + XL + wb / 2, O[1] + XL / 2, wb < 60 ? 22 : 30, C.w, 'center', 800); rc(x, O[0] + XL, O[1] + XL, wb, ha, 'rgba(95,208,138,.55)', C.w, 3); tx(x, String(S.a * S.b), O[0] + XL + wb / 2, O[1] + XL + ha / 2, Math.min(wb, ha) < 60 ? 22 : 30, C.w, 'center', 800); tx(x, String(S.b), O[0] + XL + wb / 2, O[1] - 26, 30, C.g, 'center', 800); }
      else tx(x, '+ ?', O[0] + XL + 40, O[1] - 26, 30, C.d, 'center', 800); if (!on1) tx(x, '?', O[0] + XL / 2, O[1] - 26, 30, C.d, 'center', 800);
      tx(x, 'x', O[0] - 26, O[1] + XL / 2, 30, C.b, 'center', 800); tx(x, String(S.a), O[0] - 26, O[1] + XL + ha / 2, 30, C.y, 'center', 800); tx(x, 'chiều rộng: x + ' + S.a, O[0], O[1] + XL + ha + 34, 24, C.d, 'left');
      const L = 700; tx(x, `(${P()}) : (x + ${S.a})`, L, 110, 38, C.w, 'left', 800);
      if (on1) { tx(x, `x² : x = x`, L, 190, 30, C.g, 'left', 800); tx(x, `x · (x + ${S.a}) = x² + ${mono(S.a, 'x')}`, L, 232, 28, C.w, 'left'); tx(x, `còn lại: ${mono(S.b, 'x')} + ${S.a * S.b}`, L, 274, 28, C.y, 'left', 700); }
      if (on2) { tx(x, `${mono(S.b, 'x')} : x = ${S.b}`, L, 340, 30, C.g, 'left', 800); tx(x, `${S.b} · (x + ${S.a}) = ${mono(S.b, 'x')} + ${S.a * S.b}`, L, 382, 28, C.w, 'left'); tx(x, 'còn lại: 0', L, 424, 28, C.y, 'left', 700); tx(x, 'Thương: x + ' + S.b, L, 490, 38, C.g, 'left', 800); } },
    p: 'Muốn chia đa thức A cho đa thức B, ta chia hạng tử bậc cao nhất của A cho hạng tử bậc cao nhất của B, nhân kết quả với B rồi trừ đi; lặp lại với phần còn lại cho đến khi phần còn lại bằng 0 hoặc có bậc nhỏ hơn bậc của B.',
    note: 'Kéo thanh "Số b cần tìm" để đổi đề bài mà không lộ đáp án.',
    ans: '(x² + 5x + 6) : (x + 2) = x + 3.<br>(x² + 5x + 4) : (x + 1) = x + 4.' };
});
})();
