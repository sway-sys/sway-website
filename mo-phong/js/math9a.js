/* Toán 9 – hệ phương trình, hàm số y = ax², phương trình bậc hai, tần số ghép nhóm, không gian mẫu */
(function () {
'use strict';
const { clamp } = Lab.u, { tx } = Lab.k6, { C, fm, sg, dot, rc, axes, clipLine, mkSim } = Lab.km;
const GR9 = 'Toán 9 · ', sim = mkSim(GR9);
Lab.km9 = { GR9, sim };
/* số hạng có dấu: term(2, 'x') → ' + 2x'; term(-1, 'x') → ' − x' */
const term = (v, s) => !v ? '' : (v > 0 ? ' + ' : ' − ') + (Math.abs(v) === 1 && s ? '' : fm(Math.abs(v), 2)) + s;
const curve = (x, f, x0, x1, y0, y1, P2, col, lw = 6) => { x.save(); const a = P2(x0, y1), b = P2(x1, y0); x.beginPath(); x.rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); x.clip(); x.beginPath(); for (let t = x0; t <= x1 + 1e-9; t += 0.05) { const p = P2(t, f(t)); t === x0 ? x.moveTo(p[0], p[1]) : x.lineTo(p[0], p[1]); } x.strokeStyle = col; x.lineWidth = lw; x.lineJoin = 'round'; x.stroke(); x.restore(); };

/* ---------- Hàm số y = ax²: hình dạng parabol theo a, tính đối xứng ---------- */
sim('parabol-ax2', 'Hàm số y = ax²', '🥣', 'Đồ thị hàm số y = ax²', 'Kéo hệ số a để parabol mở lên, mở xuống, hẹp lại hay rộng ra; lấy một điểm trên đồ thị và xem điểm đối xứng với nó qua trục tung', E => {
  const { S, x } = E; Object.assign(S, { a: 1, t: 2 });
  return { tt: 'Đồ thị hàm số y = ax² thay đổi thế nào khi a thay đổi?',
    q: 'Kéo thanh a. <b>Dự đoán: khi a &gt; 0 đồ thị nằm phía nào của trục hoành? Khi a &lt; 0 thì sao? Giá trị tuyệt đối của a càng lớn thì parabol hẹp lại hay rộng ra?</b> Lấy điểm M trên đồ thị: điểm nào đối xứng với M?',
    c: () => S.a === 0 ? 'Khi a = 0 thì y = 0 với mọi x: đây không còn là hàm số bậc hai. Hàm số y = ax² luôn cần a ≠ 0.' : `Đồ thị là một <b>parabol</b> đỉnh O, nhận <b>trục tung làm trục đối xứng</b>: hai điểm có hoành độ đối nhau thì có cùng tung độ, vì (−x)² = x². ${S.a > 0 ? 'Với a &gt; 0, đồ thị <b>nằm phía trên trục hoành</b>, O là điểm thấp nhất.' : 'Với a &lt; 0, đồ thị <b>nằm phía dưới trục hoành</b>, O là điểm cao nhất.'} |a| càng lớn thì y tăng (giảm) càng nhanh nên parabol càng <b>hẹp</b>.`,
    extra: () => [E.sl('Hệ số a', -2, 2, 0.25, 'a'), E.sl('Hoành độ của điểm M', -3, 3, 0.5, 't')],
    top: () => S.a ? `y = ${fm(S.a, 2)}x² · M(${fm(S.t)}; ${fm(S.a * S.t * S.t, 2)})` : 'a = 0: không phải hàm số bậc hai',
    draw() { const P2 = axes(x, 420, 300, 56, -6, 6, -4, 4), f = t => S.a * t * t; curve(x, f, -6, 6, -4, 4, P2, C.y);
      const y = f(S.t); if (Math.abs(y) <= 4) { const p = P2(S.t, y), q = P2(-S.t, y); if (S.t) { sg(x, p, q, C.r, 3, [8, 8]); dot(x, q, 10, C.b); tx(x, "M'", q[0] - 26, q[1] - 22, 26, C.b, 'center', 800); } dot(x, p, 11, C.r); tx(x, 'M', p[0] + 24, p[1] - 22, 26, C.r, 'center', 800); }
      const L = 850; tx(x, 'y = ' + (S.a === 1 ? '' : S.a === -1 ? '−' : fm(S.a, 2)) + 'x²', L, 120, 38, C.y, 'left', 800);
      tx(x, 'x', L, 200, 26, C.d, 'left'); tx(x, 'y', L, 248, 26, C.d, 'left'); [-2, -1, 0, 1, 2].forEach((v, i) => { tx(x, fm(v), L + 90 + i * 86, 200, 26, C.w); tx(x, fm(f(v), 2), L + 90 + i * 86, 248, 26, C.y, 'center', 700); }); sg(x, [L - 10, 224], [L + 480, 224], C.grid, 2); },
    p: 'Hàm số y = ax² (a ≠ 0) xác định với mọi x. Đồ thị là parabol đi qua gốc toạ độ, đối xứng qua trục tung.',
    ans: 'a &gt; 0: parabol nằm trên trục hoành, O là điểm thấp nhất. a &lt; 0: nằm dưới trục hoành, O là điểm cao nhất.<br>Ví dụ y = 2x²: x = −1 và x = 1 đều cho y = 2.' };
});

/* ---------- Phương trình bậc hai: nghiệm là hoành độ giao điểm của parabol y = x² và một đường thẳng ---------- */
sim('nghiem-phuong-trinh-bac-hai', 'Phương trình bậc hai một ẩn', '🎯', 'Số nghiệm của phương trình bậc hai', 'Viết x² + bx + c = 0 thành x² = −bx − c rồi xem đường thẳng cắt parabol y = x² tại mấy điểm; đối chiếu với dấu của biệt thức Δ và hệ thức Viète', E => {
  const { S, x } = E; Object.assign(S, { b: -1, c: -2 });
  const D = () => S.b * S.b - 4 * S.c, rt = () => { const d = D(); return d < 0 ? [] : d === 0 ? [-S.b / 2] : [(-S.b - Math.sqrt(d)) / 2, (-S.b + Math.sqrt(d)) / 2]; };
  const eq = () => 'x²' + term(S.b, 'x') + term(S.c, '') + ' = 0', ln = () => { const s = (S.b ? (S.b === 1 ? '−' : S.b === -1 ? '' : fm(-S.b, 2)) + 'x' : '') + (S.b ? term(-S.c, '') : fm(-S.c, 2)); return s; };
  return { tt: 'Phương trình bậc hai có mấy nghiệm?',
    q: () => `Phương trình <b>${eq()}</b> viết lại thành <b>x² = ${ln()}</b>. Nghiệm là hoành độ giao điểm của parabol y = x² và đường thẳng y = ${ln()}. <b>Dự đoán: đường thẳng cắt parabol tại mấy điểm?</b> Kéo c để đường thẳng tịnh tiến: khi nào chỉ còn đúng một điểm chung?`,
    c: () => { const d = D(), r = rt(); return `Δ = b² − 4ac = ${fm(S.b * S.b, 2)} − 4 · ${fm(S.c, 2)} = <b>${fm(d, 2)}</b>. ` + (d > 0 ? `Δ &gt; 0: đường thẳng cắt parabol tại <b>hai điểm</b>, phương trình có <b>hai nghiệm phân biệt</b> x₁ ≈ ${fm(r[0], 2)}, x₂ ≈ ${fm(r[1], 2)}. Kiểm tra bằng hệ thức Viète: x₁ + x₂ = −b = ${fm(-S.b, 2)}, x₁ · x₂ = c = ${fm(S.c, 2)}.` : d === 0 ? `Δ = 0: đường thẳng <b>tiếp xúc</b> với parabol, phương trình có <b>nghiệm kép</b> x₁ = x₂ = ${fm(r[0], 2)}.` : 'Δ &lt; 0: đường thẳng <b>không cắt</b> parabol, phương trình <b>vô nghiệm</b>.'); },
    extra: () => [E.sl('Hệ số b', -4, 4, 1, 'b'), E.sl('Hệ số c', -4, 5, 0.25, 'c')],
    top: () => eq() + (S.show ? ' · Δ = ' + fm(D(), 2) : ''),
    draw() { const P2 = axes(x, 420, 470, 52, -5, 5, -1, 7), r = rt(); curve(x, t => t * t, -5, 5, -1, 7, P2, C.b); clipLine(x, t => -S.b * t - S.c, -5, 5, -1, 7, P2, C.y);
      r.forEach((v, i) => { if (Math.abs(v) > 5 || v * v > 7) return; const p = P2(v, v * v), q = P2(v, 0); sg(x, p, q, C.r, 3, [8, 8]); dot(x, p, 11, C.r); if (S.show) { dot(x, q, 8, C.r); tx(x, r.length > 1 ? 'x' + '₁₂'[i] : 'x₁ = x₂', q[0], q[1] + 46, 24, C.r, 'center', 800); } });
      const L = 820; tx(x, eq(), L, 130, 34, C.w, 'left', 800); tx(x, 'y = x²', L, 200, 28, C.b, 'left', 700); tx(x, 'y = ' + ln(), L, 244, 28, C.y, 'left', 700);
      if (S.show) { const d = D(); tx(x, 'Δ = ' + fm(d, 2) + (d > 0 ? ' > 0' : d < 0 ? ' < 0' : ''), L, 320, 32, C.r, 'left', 800); tx(x, d > 0 ? 'hai nghiệm phân biệt' : d === 0 ? 'nghiệm kép' : 'vô nghiệm', L, 366, 28, C.r, 'left', 700); }
      else tx(x, 'số điểm chung: ' + r.length, L, 320, 28, C.d, 'left'); },
    p: 'Phương trình ax² + bx + c = 0 (a ≠ 0) có biệt thức Δ = b² − 4ac. Dấu của Δ cho biết số nghiệm. Ở đây lấy a = 1 để nghiệm đọc được trên parabol y = x² quen thuộc.',
    note: 'Nếu giao điểm nằm ngoài khung hình thì chỉ thấy đường thẳng đi ra khỏi hình; khi đó hãy đọc nghiệm ở phần kết luận.',
    ans: 'x² − x − 2 = 0: Δ = 9, x₁ = −1, x₂ = 2; tổng 1 = −b, tích −2 = c.<br>x² − 2x + 1 = 0: Δ = 0, nghiệm kép x = 1.<br>x² + x + 1 = 0: Δ = −3, vô nghiệm.' };
});

/* ---------- Không gian mẫu khi gieo hai con xúc xắc: tô các kết quả thuận lợi ---------- */
sim('khong-gian-mau', 'Xác suất', '🎲', 'Không gian mẫu và xác suất', 'Bảng 36 kết quả khi gieo hai con xúc xắc; chọn một biến cố, học sinh đếm số kết quả thuận lợi rồi giáo viên tô màu để kiểm tra', E => {
  const { S, x } = E; Object.assign(S, { ev: 0, s: 7, hl: 0 });
  const EV = [[() => 'Tổng số chấm bằng ' + S.s, (i, j) => i + j === S.s], [() => 'Tổng số chấm lớn hơn ' + S.s, (i, j) => i + j > S.s], [() => 'Hai mặt có số chấm giống nhau', (i, j) => i === j], [() => 'Tích số chấm là số lẻ', (i, j) => i * j % 2 === 1], [() => 'Có ít nhất một mặt 6 chấm', (i, j) => i === 6 || j === 6]];
  const cnt = () => { let k = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (EV[S.ev][1](i, j)) k++; return k; }, gcd = (a, b) => b ? gcd(b, a % b) : a, fr = k => { if (!k) return '0'; const g = gcd(k, 36); return g === 36 ? '1' : g > 1 ? `${k}/36 = ${k / g}/${36 / g}` : `${k}/36`; };
  return { tt: () => 'Xác suất của biến cố "' + EV[S.ev][0]() + '" là bao nhiêu?',
    chips: () => ['Tổng bằng…', 'Tổng lớn hơn…', 'Hai mặt giống nhau', 'Tích là số lẻ', 'Có mặt 6 chấm'].map((n, i) => [n, () => { S.ev = i; S.hl = 0; S.show = false; }, S.ev === i ? 'on' : '']),
    q: () => `Gieo đồng thời hai con xúc xắc cân đối. Bảng liệt kê đủ <b>36 kết quả</b> có cùng khả năng xảy ra, mỗi ô (a; b) là số chấm của xúc xắc thứ nhất và thứ hai. Xét biến cố <b>"${EV[S.ev][0]()}"</b>. <b>Dự đoán: có bao nhiêu kết quả thuận lợi? Xác suất bằng bao nhiêu?</b>`,
    c: () => { const k = cnt(); return `Không gian mẫu có n(Ω) = 6 · 6 = <b>36</b> kết quả đồng khả năng. Có <b>${k}</b> kết quả thuận lợi cho biến cố, nên xác suất là <b>P = ${fr(k)}</b> ≈ ${fm(k / 36, 3)}. Lưu ý (1; 2) và (2; 1) là hai kết quả khác nhau, vì vậy phải lập bảng (hoặc sơ đồ cây) để đếm cho đủ.`; },
    btns: () => [[S.hl ? '🙈 Bỏ tô màu' : '🖍 Tô các kết quả thuận lợi', () => { S.hl = 1 - S.hl; }, 'pri']],
    extra: () => S.ev < 2 ? [E.sl('Giá trị của tổng cần xét', 2, 12, 1, 's', v => String(v))] : [],
    top: () => S.hl ? `Số kết quả thuận lợi: ${cnt()} trong 36` : 'Gieo hai con xúc xắc: 36 kết quả',
    draw() { const X0 = 300, Y0 = 120, W = 86, H = 68; tx(x, 'Xúc xắc thứ hai', X0 + 3 * W, 44, 26, C.y, 'center', 700); x.save(); x.translate(170, Y0 + 3 * H); x.rotate(-Math.PI / 2); tx(x, 'Xúc xắc thứ nhất', 0, 0, 26, C.b, 'center', 700); x.restore();
      for (let i = 1; i <= 6; i++) { tx(x, String(i), X0 + (i - 0.5) * W, Y0 - 30, 30, C.y, 'center', 800); tx(x, String(i), X0 - 36, Y0 + (i - 0.5) * H, 30, C.b, 'center', 800); }
      for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) { const on = S.hl && EV[S.ev][1](i, j), a = X0 + (j - 1) * W, b = Y0 + (i - 1) * H; rc(x, a, b, W, H, on ? C.y : 'rgba(255,255,255,.06)', C.d, 2); tx(x, `(${i}; ${j})`, a + W / 2, b + H / 2, 24, on ? C.k : C.w, 'center', on ? 800 : 600); }
      const L = 900; tx(x, 'n(Ω) = 36', L, 170, 34, C.w, 'left', 800); if (S.hl) { const k = cnt(); tx(x, 'Thuận lợi: ' + k, L, 240, 34, C.y, 'left', 800); if (S.show) tx(x, 'P = ' + fr(k), L, 310, 34, C.r, 'left', 800); } },
    p: 'Không gian mẫu Ω là tập hợp tất cả các kết quả có thể xảy ra của phép thử. Khi các kết quả đồng khả năng, xác suất của biến cố bằng số kết quả thuận lợi chia cho số phần tử của không gian mẫu.',
    ans: 'Tổng bằng 7: 6 kết quả, P = 1/6. Tổng lớn hơn 9: 6 kết quả, P = 1/6. Hai mặt giống nhau: 6 kết quả, P = 1/6.<br>Tích là số lẻ: 9 kết quả, P = 1/4. Có ít nhất một mặt 6: 11 kết quả, P = 11/36.' };
});
})();
