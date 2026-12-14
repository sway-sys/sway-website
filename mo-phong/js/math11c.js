/* Toán 11 – Hàm số mũ và hàm số lôgarit. */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc } = Lab.km, { arrow } = Lab.km10, { sim, ax, plt, tick, fi, ring } = Lab.km11;
const L4 = 'Hàm số mũ và hàm số lôgarit';
const sup = n => String(n).split('').map(c => c === '-' || c === '−' ? '⁻' : c === ',' ? '·' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join(''), lg = (a, b) => Math.log(b) / Math.log(a);
Lab.km11.sup = sup;

/* ---------- Luỹ thừa với số mũ nguyên, hữu tỉ, thực ---------- */
sim('luy-thua-so-mu-thuc', L4, '🔺', 'Luỹ thừa với số mũ thực', 'Từ số mũ nguyên đến số mũ hữu tỉ rồi số mũ thực: các điểm (x; aˣ) dày dần lên cho tới khi lấp kín thành một đường cong liền', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 2, e: 1.5 }); const NM = ['Số mũ nguyên', 'Số mũ hữu tỉ', 'Số mũ thực'], snap = () => S.k === 0 ? Math.round(S.e) : S.e;
  return { tt: () => `${fm(S.a)} mũ ${['−2', '1/2', '√2'][S.k]} nghĩa là gì?`,
    chips: () => NM.map((n, i) => [n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => [`Ta đã biết aⁿ = a · a · … · a (n thừa số). Nhìn các điểm (n; ${fm(S.a)}ⁿ) với n = 3, 2, 1: mỗi lần giảm n đi 1 thì giá trị chia cho ${fm(S.a)}. <b>Dự đoán: tiếp tục quy luật ấy thì ${fm(S.a)}⁰, ${fm(S.a)}⁻¹, ${fm(S.a)}⁻² phải bằng bao nhiêu?</b>`, `Muốn quy tắc aᵐ · aⁿ = aᵐ⁺ⁿ vẫn đúng thì a^(1/2) · a^(1/2) = a¹. <b>Dự đoán: ${fm(S.a)}^(1/2) phải là số nào? Còn ${fm(S.a)}^(3/2)? Các điểm ứng với số mũ là phân số nằm ở đâu so với các điểm cũ?</b>`, `√2 = 1,41421… không phải số hữu tỉ. Lấy các số hữu tỉ gần √2 dần: 1,4; 1,41; 1,414;… <b>Dự đoán: ${fm(S.a)}^1,4; ${fm(S.a)}^1,41; ${fm(S.a)}^1,414;… có tiến tới một số xác định không? Đồ thị còn chỗ hổng nào không?</b>`][S.k],
    c: () => { const a = S.a; return [`Giữ quy luật “giảm số mũ đi 1 thì chia cho a”: <b>a⁰ = 1</b>, <b>a⁻ⁿ = 1/aⁿ</b> (a ≠ 0). Ví dụ ${fm(a)}⁻² = 1/${fm(a * a)} = ${fm(1 / (a * a), 4)}. Các tính chất aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ : aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, (ab)ⁿ = aⁿbⁿ vẫn đúng với mọi số mũ nguyên.`, `Với a > 0: <b>a^(1/n) = ⁿ√a</b> và <b>a^(m/n) = ⁿ√(aᵐ)</b>. Ví dụ ${fm(a)}^(1/2) = √${fm(a)} ≈ ${fm(Math.sqrt(a), 4)}; ${fm(a)}^(3/2) = √(${fm(a)}³) ≈ ${fm(a ** 1.5, 4)}. Các điểm mới nằm xen giữa các điểm cũ, trên cùng một đường cong trơn. Cần a > 0 vì căn bậc chẵn của số âm không tồn tại.`, `${fm(a)}^1,4 ≈ ${fm(a ** 1.4, 4)}; ${fm(a)}^1,41 ≈ ${fm(a ** 1.41, 4)}; ${fm(a)}^1,414 ≈ ${fm(a ** 1.414, 4)};… dồn về một số: đó là <b>${fm(a)}^√2 ≈ ${fm(a ** Math.SQRT2, 4)}</b>. Luỹ thừa với số mũ thực α của a > 0 là giới hạn của a^(rₙ) với (rₙ) là dãy số hữu tỉ có giới hạn α. Đồ thị y = aˣ trở thành đường liền; mọi tính chất của luỹ thừa vẫn giữ nguyên.`][S.k]; },
    extra: () => [E.sl('Cơ số a', 1.5, 3, 0.5, 'a', v => fm(v)), E.sl('Số mũ đang xét', -3, 3, 0.25, 'e', v => fm(v, 2))],
    top: () => `${fm(S.a)}^${fm(snap(), 2)} = ${fm(S.a ** snap(), 4)}`,
    draw() { const a = S.a, P = ax(x, 400, 490, 115, 48, -3.2, 3.3, 0, 9.3, tick(-3, 3, 1).filter(t => t[0]), tick(2, 8, 2)), f = t => a ** t, st = S.k === 0 ? 1 : 0.25, e = snap();
      if (S.k === 2) plt(x, f, P, -3.2, 3.2, 0, 9.2, C.y, 5); else plt(x, f, P, -3.2, 3.2, 0, 9.2, 'rgba(255,255,255,.12)', 2);
      for (let t = -3; t <= 3 + 1e-9; t += st) { const v = f(t); if (v > 9.2) continue; const int = Math.abs(t - Math.round(t)) < 1e-9; if (S.k < 2 || int) dot(x, P(t, v), int ? 8 : 5, int ? C.y : C.b); }
      if (S.k === 2) [1.4, 1.41, 1.414].forEach((r, i) => dot(x, P(r, f(r)), 5, C.b));
      const v = f(e); if (v <= 9.2) { const p = P(e, v); sg(x, p, P(e, 0), C.o, 2, [6, 6]); sg(x, p, P(0, v), C.o, 2, [6, 6]); dot(x, p, 10, C.o); }
      const L = 900; tx(x, 'y = ' + fm(a) + 'ˣ', L, 90, 38, C.y, 'left', 800); tx(x, 'Số mũ: ' + fm(e, 2), L, 170, 28, C.o, 'left', 700); tx(x, fm(a) + '^' + fm(e, 2) + ' = ' + fm(v, 4), L, 220, 32, C.o, 'left', 800);
      if (S.k === 0) [3, 2, 1, 0, -1, -2].forEach((n, i) => tx(x, fm(a) + sup(n) + ' = ' + (n > 0 || S.show ? fm(a ** n, 4) : '?'), L, 300 + i * 38, 26, n > 0 ? C.w : C.g, 'left', 700));
      else if (S.k === 1) [[1, 2], [3, 2], [1, 4], [-1, 2]].forEach((r, i) => tx(x, fm(a) + '^(' + r[0] + '/' + r[1] + ') = ' + (S.show ? fm(a ** (r[0] / r[1]), 4) : '?'), L, 300 + i * 44, 28, C.g, 'left', 700));
      else { [1.4, 1.41, 1.414, 1.4142].forEach((r, i) => tx(x, fm(a) + '^' + fm(r, 4) + ' = ' + fm(a ** r, 5), L, 290 + i * 38, 26, C.b, 'left', 700)); tx(x, fm(a) + '^√2 = ' + (S.show ? fm(a ** Math.SQRT2, 5) : '?'), L, 470, 32, C.g, 'left', 800); } },
    p: 'Với a ≠ 0, n nguyên dương: a⁰ = 1; a⁻ⁿ = 1/aⁿ. Với a > 0, m ∈ ℤ, n ∈ ℕ, n ≥ 2: a^(m/n) = ⁿ√(aᵐ). Với a > 0 và α là số vô tỉ: a^α = lim a^(rₙ) với (rₙ) là dãy số hữu tỉ có giới hạn α. Tính chất (a, b > 0): a^α · a^β = a^(α+β); a^α : a^β = a^(α−β); (a^α)^β = a^(αβ); (ab)^α = a^α b^α; (a/b)^α = a^α / b^α.',
    ans: '2⁰ = 1; 2⁻¹ = 0,5; 2⁻² = 0,25. 2^(1/2) = √2 ≈ 1,4142; 2^(3/2) ≈ 2,8284. 2^√2 ≈ 2,6651.' };
});

/* ---------- Khái niệm lôgarit ---------- */
sim('logarit-la-gi', L4, '❓', 'Lôgarit: a mũ mấy thì bằng b?', 'Lôgarit là phép toán ngược của luỹ thừa: tìm số mũ. Kẻ đường thẳng y = b cắt đồ thị y = aˣ rồi dóng xuống trục hoành để đọc logₐ b', E => {
  const { S, x } = E; Object.assign(S, { k: 0, b: 8, mk: 0 }); const BS = [{ n: 'Cơ số 2', a: 2, s: 'log₂' }, { n: 'Cơ số 10', a: 10, s: 'log' }, { n: 'Cơ số 1/2', a: 0.5, s: 'log₀,₅' }];
  const nice = v => Math.abs(v - Math.round(v * 2) / 2) < 1e-9 ? fm(v) : '≈ ' + fm(v, 4);
  return { tt: () => `${fm(BS[S.k].a)} mũ mấy thì bằng ${fm(S.b, 2)}?`,
    chips: () => BS.map((o, i) => [o.n, () => { S.k = i; S.mk = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Tìm số x sao cho ${fm(BS[S.k].a)}ˣ = ${fm(S.b, 2)}. Số đó được gọi là lôgarit cơ số ${fm(BS[S.k].a)} của ${fm(S.b, 2)}, kí hiệu ${BS[S.k].s} ${fm(S.b, 2)}. <b>Dự đoán: x bằng bao nhiêu? Đọc trên đồ thị thế nào? Nếu b là số âm hoặc bằng 0 thì có tìm được x không?</b>`,
    c: () => { const a = BS[S.k].a, v = lg(a, S.b); return `Đường thẳng y = ${fm(S.b, 2)} cắt đồ thị y = ${fm(a)}ˣ tại điểm có hoành độ <b>${BS[S.k].s} ${fm(S.b, 2)} ${nice(v).startsWith('≈') ? nice(v) : '= ' + nice(v)}</b>, vì ${fm(a)}^${fm(v, 4)} = ${fm(S.b, 2)}. <b>α = logₐ b ⇔ a^α = b</b> (a > 0, a ≠ 1, b > 0). Đồ thị y = aˣ nằm hoàn toàn phía trên trục hoành nên <b>không có lôgarit của số âm và số 0</b>. Từ định nghĩa: logₐ 1 = 0; logₐ a = 1; logₐ a^α = α; a^(logₐ b) = b. Lôgarit cơ số 10 viết là log b, cơ số e viết là ln b.`; },
    btns: () => [[S.mk ? '🙈 Ẩn đường dóng' : '📍 Dóng xuống trục hoành', () => { S.mk = 1 - S.mk; }, 'pri']],
    extra: () => [E.sl('Số b', 0.25, 9, 0.25, 'b', v => fm(v, 2))],
    top: () => `${fm(BS[S.k].a)}ˣ = ${fm(S.b, 2)}` + (S.mk || S.show ? ` · x ${nice(lg(BS[S.k].a, S.b)).startsWith('≈') ? '' : '= '}${nice(lg(BS[S.k].a, S.b))}` : ''),
    draw() { const a = BS[S.k].a, b = S.b, v = lg(a, b), mk = S.mk || S.show, P = ax(x, 400, 490, 115, 48, -3.2, 3.3, 0, 9.3, tick(-3, 3, 1).filter(t => t[0]), tick(1, 9, 1));
      plt(x, t => a ** t, P, -3.2, 3.2, 0, 9.2, C.y, 5); sg(x, P(-3.2, b), P(3.2, b), C.b, 3, [10, 7]); tx(x, 'y = ' + fm(b, 2), P(-3.1, b)[0], P(0, b)[1] - 16, 22, C.b, 'left', 700);
      if (mk && Math.abs(v) <= 3.2) { const p = P(v, b); sg(x, p, P(v, 0), C.g, 4, [8, 6]); dot(x, p, 10, C.g); dot(x, P(v, 0), 8, C.g); tx(x, fm(v, 3), P(v, 0)[0], 536, 24, C.g, 'center', 800); }
      const L = 900; tx(x, 'y = ' + fm(a) + 'ˣ', L, 90, 36, C.y, 'left', 800); tx(x, fm(a) + '^? = ' + fm(b, 2), L, 180, 36, C.w, 'left', 800); tx(x, BS[S.k].s + ' ' + fm(b, 2) + ' =', L, 280, 32, C.g, 'left', 800); tx(x, mk ? nice(v).replace('≈ ', '≈ ') : '?', L, 340, 50, C.g, 'left', 800);
      if (mk && Math.abs(v) > 3.2) tx(x, '(giao điểm nằm ngoài hình vẽ)', L, 400, 20, C.d, 'left'); },
    p: 'Cho a > 0, a ≠ 1 và b > 0. Số thực α thoả a^α = b gọi là lôgarit cơ số a của b, kí hiệu logₐ b. Vậy α = logₐ b ⇔ a^α = b. Lôgarit thập phân: log b = log₁₀ b; lôgarit tự nhiên: ln b = logₑ b.',
    ans: 'log₂ 8 = 3; log₂ 0,25 = −2; log₂ 3 ≈ 1,585; log 5 ≈ 0,699; log₀,₅ 4 = −2.' };
});

/* ---------- Tính chất của lôgarit: thước trượt ---------- */
sim('thuoc-truot-logarit', L4, '📏', 'Thước trượt lôgarit', 'Trước khi có máy tính, kĩ sư nhân hai số bằng cách cộng hai đoạn thẳng trên thước chia theo lôgarit. Trượt thước để thấy log(ab) = log a + log b', E => {
  const { S, x } = E; Object.assign(S, { a: 2, b: 3 }); const X0 = 90, DW = 360, pos = v => X0 + DW * Math.log10(v);
  const scale = (off, y, col, up, hi) => { sg(x, [off + pos(1) - X0 + X0, y], [off + pos(hi), y], col, 3); for (let d = 0; d < (hi > 10 ? 2 : 1); d++) for (let i = 1; i <= 9; i++) { const v = i * 10 ** d, px = off + pos(v); sg(x, [px, y], [px, y + (up ? -22 : 22)], col, 3); tx(x, String(v), px, y + (up ? -40 : 40), i === 1 ? 24 : 20, col, 'center', i === 1 ? 800 : 600); for (let j = 1; j < 10 && i < 5; j += (i < 2 ? 1 : 5)) { const q = off + pos((i + j / 10) * 10 ** d); sg(x, [q, y], [q, y + (up ? -10 : 10)], col, 2); } } const e = off + pos(hi); sg(x, [e, y], [e, y + (up ? -22 : 22)], col, 3); tx(x, String(hi), e, y + (up ? -40 : 40), 24, col, 'center', 800); };
  return { tt: () => `Dùng thước để tính ${fm(S.a)} × ${fm(S.b)} bằng một phép cộng?`,
    q: () => `Hai thước chia vạch theo lôgarit: vạch ghi số v nằm cách vạch 1 một đoạn dài log v. Trượt thước trên sao cho vạch 1 của nó trùng vạch ${fm(S.a)} của thước dưới. <b>Dự đoán: vạch ${fm(S.b)} của thước trên sẽ chỉ vào số nào của thước dưới? Vì sao?</b>`,
    c: () => { const a = S.a, b = S.b; return `Vạch ${fm(b)} của thước trên chỉ đúng vào <b>${fm(a * b, 2)}</b> = ${fm(a)} × ${fm(b)}. Vì đoạn log ${fm(a)} (${fm(Math.log10(a), 3)}) nối tiếp đoạn log ${fm(b)} (${fm(Math.log10(b), 3)}) cho đoạn dài ${fm(Math.log10(a * b), 3)} = log ${fm(a * b, 2)}: <b>logₐ(MN) = logₐ M + logₐ N</b>. Lôgarit biến phép nhân thành phép cộng. Tương tự: logₐ(M/N) = logₐ M − logₐ N; logₐ M^α = α logₐ M; đổi cơ số: logₐ M = log_b M / log_b a.`; },
    extra: () => [E.sl('Số a (trượt thước trên)', 1, 10, 0.5, 'a', v => fm(v)), E.sl('Số b (đọc trên thước trên)', 1, 10, 0.5, 'b', v => fm(v))],
    top: () => `log ${fm(S.a)} + log ${fm(S.b)} = ${fm(Math.log10(S.a), 3)} + ${fm(Math.log10(S.b), 3)}` + (S.show ? ` = ${fm(Math.log10(S.a * S.b), 3)}` : ''),
    draw() { const a = S.a, b = S.b, off = DW * Math.log10(a), y1 = 250, y2 = 290; rc(x, X0 + off - 14, y1 - 64, DW + 28, 64, 'rgba(111,182,255,.16)', C.b, 2); rc(x, X0 - 14, y2, 2 * DW + 28, 64, 'rgba(255,216,74,.12)', C.y, 2);
      scale(off, y1, C.b, true, 10); scale(0, y2, C.y, false, 100); const pa = pos(a), pb = off + pos(b);
      sg(x, [X0, 420], [pa, 420], C.r, 8); sg(x, [pa, 420], [pb, 420], C.g, 8); tx(x, 'log ' + fm(a), (X0 + pa) / 2, 446, 22, C.r, 'center', 700); tx(x, 'log ' + fm(b), (pa + pb) / 2, 446, 22, C.g, 'center', 700); sg(x, [X0, 480], [pb, 480], C.o, 8); tx(x, S.show ? 'log ' + fm(a * b, 2) : 'log ?', (X0 + pb) / 2, 508, 24, C.o, 'center', 800);
      sg(x, [pa, y1 - 80], [pa, 425], C.r, 2, [6, 6]); sg(x, [pb, y1 - 80], [pb, 485], C.g, 3); arrow(x, [pb, 120], [pb, y1 - 70], C.g, 4, 14); tx(x, 'vạch ' + fm(b) + ' của thước trên', pb, 100, 22, C.g, pb > 600 ? 'right' : 'center', 700);
      const L = 900; tx(x, 'a = ' + fm(a) + ' ; b = ' + fm(b), L, 100, 32, C.w, 'left', 800); tx(x, 'log a = ' + fm(Math.log10(a), 3), L, 180, 26, C.r, 'left', 700); tx(x, 'log b = ' + fm(Math.log10(b), 3), L, 225, 26, C.g, 'left', 700); tx(x, 'Thước dưới chỉ số:', L, 320, 26, C.w, 'left'); tx(x, S.show ? fm(a * b, 2) : '?', L, 375, 52, C.o, 'left', 800); },
    p: 'Với a > 0, a ≠ 1 và M, N > 0: logₐ(MN) = logₐ M + logₐ N; logₐ(M/N) = logₐ M − logₐ N; logₐ M^α = α logₐ M. Đổi cơ số: logₐ M = log_b M / log_b a (b > 0, b ≠ 1).',
    ans: 'a = 2, b = 3: log 2 + log 3 ≈ 0,301 + 0,477 = 0,778 = log 6. Thước chỉ số 6.' };
});

/* ---------- Thang đo lôgarit: độ pH và độ Richter ---------- */
sim('thang-do-logarit-ph-richter', L4, '🧪', 'Độ pH và độ Richter', 'Hai thang đo dùng lôgarit: độ pH của dung dịch và độ lớn của trận động đất. Chênh nhau một đơn vị trên thang là gấp nhau 10 lần về đại lượng thật', E => {
  const { S, x } = E; Object.assign(S, { k: 0, p: 2, q: 5 }); const X0 = 100, W = 700;
  const KS = [{ n: 'Độ pH', lo: 0, hi: 14, it: [[2, 'nước chanh'], [5, 'cà phê đen'], [7, 'nước tinh khiết'], [10, 'nước xà phòng'], [13, 'nước tẩy']] }, { n: 'Độ Richter', lo: 1, hi: 9, it: [[2, 'máy mới ghi được'], [4, 'rung nhẹ đồ đạc'], [6, 'hư hại nhà cửa'], [8, 'tàn phá lớn']] }];
  const col = v => { const t = v / 14; return `hsl(${t < 0.5 ? t * 2 * 110 : 110 + (t - 0.5) * 2 * 170}, 75%, 52%)`; }, px = v => X0 + (v - KS[S.k].lo) / (KS[S.k].hi - KS[S.k].lo) * W;
  return { tt: () => S.k ? `Động đất ${fm(S.q)} độ mạnh gấp mấy lần ${fm(S.p)} độ Richter?` : `pH ${fm(S.p)} và pH ${fm(S.q)}: nồng độ H⁺ gấp nhau mấy lần?`,
    chips: () => KS.map((o, i) => [o.n, () => { S.k = i; S.p = i ? 5 : 2; S.q = i ? 7 : 5; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => S.k ? `Độ lớn M của trận động đất theo thang Richter: M = log(A/A₀), với A là biên độ rung chấn lớn nhất máy đo ghi được, A₀ là biên độ chuẩn. <b>Dự đoán: trận ${fm(S.q)} độ có biên độ rung gấp mấy lần trận ${fm(S.p)} độ? Gấp ${fm(S.q / S.p, 2)} lần chăng?</b>` : `Độ pH của dung dịch: pH = −log[H⁺], với [H⁺] là nồng độ ion H⁺ (mol/L). <b>Dự đoán: dung dịch pH ${fm(S.p)} có nồng độ H⁺ gấp mấy lần dung dịch pH ${fm(S.q)}? pH càng nhỏ thì dung dịch càng thế nào?</b>`,
    c: () => { const d = Math.abs(S.q - S.p); return S.k ? `M = log(A/A₀) ⇔ A = A₀ · 10ᴹ. Tỉ số biên độ: 10^${fm(Math.max(S.p, S.q))} / 10^${fm(Math.min(S.p, S.q))} = 10^${fm(d)} = <b>${fi(10 ** d)} lần</b>, không phải ${fm(Math.max(S.p, S.q) / Math.min(S.p, S.q), 2)} lần. Mỗi độ Richter tăng thêm là biên độ rung gấp 10 lần. Giải bất phương trình: động đất có biên độ từ 1000A₀ trở lên ⇔ log(A/A₀) ≥ 3 ⇔ M ≥ 3.` : `pH = −log[H⁺] ⇔ <b>[H⁺] = 10^(−pH)</b>. pH ${fm(S.p)}: [H⁺] = 10${sup(fm(-S.p))} mol/L; pH ${fm(S.q)}: [H⁺] = 10${sup(fm(-S.q))} mol/L. Tỉ số: 10^${fm(d)} = <b>${fi(10 ** d)} lần</b>. pH giảm 1 đơn vị là nồng độ H⁺ tăng gấp 10: pH càng nhỏ, tính acid càng mạnh. Dung dịch có tính acid ⇔ [H⁺] > 10⁻⁷ ⇔ pH < 7.`; },
    extra: () => [E.sl(S.k ? 'Trận thứ nhất' : 'Dung dịch thứ nhất', KS[S.k].lo, KS[S.k].hi, S.k ? 0.5 : 1, 'p', v => (S.k ? '' : 'pH ') + fm(v)), E.sl(S.k ? 'Trận thứ hai' : 'Dung dịch thứ hai', KS[S.k].lo, KS[S.k].hi, S.k ? 0.5 : 1, 'q', v => (S.k ? '' : 'pH ') + fm(v))],
    top: () => S.k ? `${fm(S.p)} độ và ${fm(S.q)} độ Richter` : `pH ${fm(S.p)} và pH ${fm(S.q)}`,
    draw() { const o = KS[S.k], y = 250, n = o.hi - o.lo; for (let i = 0; i < n; i++) rc(x, X0 + i * W / n, y, W / n + 1, 50, S.k ? `hsl(${50 - i * 6}, 85%, ${60 - i * 3}%)` : col(i + 0.5), null); rc(x, X0, y, W, 50, null, C.w, 3);
      for (let v = o.lo; v <= o.hi; v++) { tx(x, String(v), px(v), y + 74, 22, C.w, 'center', 700); tx(x, S.k ? '10' + sup(v) : '10' + sup(-v), px(v), y + 104, 17, C.d); } tx(x, S.k ? 'A/A₀' : '[H⁺] (mol/L)', X0 + W + 12, y + 104, 18, C.d, 'left');
      o.it.forEach((t, i) => { const p = px(t[0]); sg(x, [p, y - 4], [p, y - 26 - (i % 2) * 30], C.d, 2); tx(x, t[1], p, y - 40 - (i % 2) * 30, 20, C.d); });
      [[S.p, C.b, 'thứ nhất'], [S.q, C.r, 'thứ hai']].forEach((m, i) => { const p = px(m[0]); pg(x, [[p, y + 126], [p - 14, y + 154], [p + 14, y + 154]], m[1], C.w, 2); tx(x, m[2], p, y + 174 + i * 24, 20, m[1], 'center', 700); });
      if (!S.k) { tx(x, '← acid', X0 + 60, 150, 22, C.r, 'center', 700); tx(x, 'base →', X0 + W - 60, 150, 22, C.p, 'center', 700); }
      const L = 900, d = Math.abs(S.q - S.p); tx(x, S.k ? 'M = log(A/A₀)' : 'pH = −log[H⁺]', L, 100, 34, C.y, 'left', 800); tx(x, 'Chênh nhau ' + fm(d) + ' đơn vị', L, 190, 28, C.w, 'left'); tx(x, S.k ? 'Biên độ gấp nhau:' : 'Nồng độ H⁺ gấp nhau:', L, 280, 26, C.w, 'left'); tx(x, S.show ? fi(10 ** d) + ' lần' : '?', L, 335, 40, C.g, 'left', 800); if (S.show) tx(x, '= 10^' + fm(d), L, 385, 26, C.g, 'left', 700); },
    p: 'pH = −log[H⁺]: pH < 7 là môi trường acid, pH = 7 trung tính, pH > 7 là môi trường base. Thang Richter: M = log(A/A₀). Trên một thang lôgarit, hai giá trị chênh nhau d đơn vị ứng với hai đại lượng gấp nhau 10^d lần.',
    note: 'Độ pH của các dung dịch quen thuộc và mô tả mức động đất là giá trị điển hình, làm tròn. Thang Richter ở đây chỉ xét biên độ rung chấn; năng lượng giải phóng tăng nhanh hơn nữa.',
    ans: 'pH 2 và pH 5: [H⁺] gấp nhau 10³ = 1000 lần. Động đất 7 độ và 5 độ: biên độ gấp nhau 10² = 100 lần.' };
});

/* ---------- Đồ thị hàm số mũ và hàm số lôgarit ---------- */
sim('do-thi-ham-mu-logarit', L4, '📈', 'Đồ thị hàm số mũ và lôgarit', 'Đổi cơ số a để thấy khi nào hàm số mũ, hàm số lôgarit đồng biến, khi nào nghịch biến; lật đồ thị y = aˣ qua đường thẳng y = x để được đồ thị y = logₐ x', E => {
  const { S, x } = E; Object.assign(S, { k: 0, a: 2, fl: 0 }); const NM = ['y = aˣ', 'y = logₐ x', 'Cả hai đồ thị'], ok = () => Math.abs(S.a - 1) > 1e-9;
  return { tt: () => `Cơ số a = ${fm(S.a)}: đồ thị đi lên hay đi xuống?`,
    chips: () => NM.map((n, i) => [n, () => { S.k = i; S.fl = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => S.k === 2 ? `Vẽ y = ${fm(S.a)}ˣ (vàng) và y = log${fm(S.a) === '2' ? '₂' : 'ₐ'} x (xanh) trên cùng hệ trục. <b>Dự đoán: hai đồ thị liên hệ với nhau thế nào? Điểm (1; a) thuộc đồ thị hàm mũ thì điểm nào thuộc đồ thị hàm lôgarit?</b>` : `Hàm số ${S.k ? 'y = logₐ x' : 'y = aˣ'} với a = ${fm(S.a)}. <b>Dự đoán: kéo a từ lớn hơn 1 xuống nhỏ hơn 1 thì đồ thị thay đổi thế nào? Đồ thị luôn đi qua điểm nào? Có cắt trục ${S.k ? 'tung' : 'hoành'} không?</b>`,
    c: () => !ok() ? 'a = 1 thì 1ˣ = 1 với mọi x: không phải hàm số mũ, và cũng không có lôgarit cơ số 1. Điều kiện của cơ số: a > 0, a ≠ 1.' : (S.k === 2 ? `Hai đồ thị <b>đối xứng nhau qua đường thẳng y = x</b>: điểm (u; v) thuộc đồ thị y = aˣ ⇔ v = aᵘ ⇔ u = logₐ v ⇔ điểm (v; u) thuộc đồ thị y = logₐ x. Hai hàm số này là hai hàm ngược nhau. ` : '') + (S.k === 1 ? `<b>y = logₐ x</b>: tập xác định (0; +∞), tập giá trị ℝ; luôn đi qua (1; 0) và (a; 1); nhận trục tung làm tiệm cận đứng.` : `<b>y = aˣ</b>: tập xác định ℝ, tập giá trị (0; +∞); luôn đi qua (0; 1) và (1; a); nằm phía trên trục hoành và nhận trục hoành làm tiệm cận ngang.`) + ` Với a = ${fm(S.a)} ${S.a > 1 ? '> 1: hàm số <b>đồng biến</b>' : '< 1: hàm số <b>nghịch biến</b>'}. Quy tắc chung: a > 1 đồng biến, 0 < a < 1 nghịch biến.`,
    btns: () => S.k === 2 ? [[S.fl ? '↩ Bỏ các cặp điểm' : '🪞 Nối các cặp điểm đối xứng', () => { S.fl = 1 - S.fl; }, 'pri']] : [],
    extra: () => [E.sl('Cơ số a', 0.2, 4, 0.1, 'a', v => fm(v))],
    top: () => `a = ${fm(S.a)}` + (S.show && ok() ? (S.a > 1 ? ' · đồng biến' : ' · nghịch biến') : ''),
    draw() { const a = S.a, P = ax(x, 330, 330, 62, 62, -4, 8, -3.8, 4.4, tick(-3, 7, 1).filter(t => t[0]), tick(-3, 4, 1).filter(t => t[0])), ex = t => a ** t, lo = t => t <= 0 ? NaN : lg(a, t);
      if (S.k === 2) plt(x, t => t, P, -3.8, 4.4, -3.8, 4.4, C.d, 2, [8, 8]);
      if (ok()) { if (S.k !== 1) plt(x, ex, P, -4, 8, -3.8, 4.4, C.y, 5); if (S.k) plt(x, lo, P, 0.005, 8, -3.8, 4.4, C.b, 5);
        if (S.k !== 1) { dot(x, P(0, 1), 8, C.y); if (a <= 4.4) dot(x, P(1, a), 8, C.y); } if (S.k) { dot(x, P(1, 0), 8, C.b); dot(x, P(a, 1), 8, C.b); }
        if (S.k === 2 && (S.fl || S.show)) [-2, -1, 0, 1, 2].forEach(u => { const v = ex(u); if (v < 4.4 && v > 0.02) { sg(x, P(u, v), P(v, u), C.g, 2, [6, 6]); dot(x, P(u, v), 6, C.g); dot(x, P(v, u), 6, C.g); } }); }
      const L = 900; if (S.k !== 1) tx(x, 'y = ' + fm(a) + 'ˣ', L, 100, 36, C.y, 'left', 800); if (S.k) tx(x, 'y = log x cơ số ' + fm(a), L, S.k === 2 ? 150 : 100, 30, C.b, 'left', 800);
      tx(x, 'Chiều biến thiên:', L, 250, 26, C.w, 'left'); tx(x, S.show ? (!ok() ? 'không xét (a = 1)' : a > 1 ? 'đồng biến' : 'nghịch biến') : '?', L, 300, 38, C.g, 'left', 800); tx(x, 'Luôn đi qua điểm:', L, 390, 26, C.w, 'left'); tx(x, S.show ? (S.k === 1 ? '(1; 0)' : S.k ? '(0; 1) và (1; 0)' : '(0; 1)') : '?', L, 440, 36, C.g, 'left', 800); },
    p: 'Hàm số mũ y = aˣ (a > 0, a ≠ 1): tập xác định ℝ, tập giá trị (0; +∞), liên tục trên ℝ; đồng biến khi a > 1, nghịch biến khi 0 < a < 1. Hàm số lôgarit y = logₐ x: tập xác định (0; +∞), tập giá trị ℝ; đồng biến khi a > 1, nghịch biến khi 0 < a < 1. Đồ thị hai hàm số đối xứng nhau qua đường thẳng y = x. Ví dụ thực tế: tiền gửi lãi kép, số lượng vi khuẩn, khối lượng chất phóng xạ (hàm mũ); độ pH, độ to của âm tính bằng đêxiben (hàm lôgarit).',
    ans: 'a = 2: y = 2ˣ và y = log₂ x đều đồng biến. a = 0,5: cả hai nghịch biến. Hàm mũ qua (0; 1), hàm lôgarit qua (1; 0).' };
});

/* ---------- Phương trình mũ trong thực tế: thời gian gấp đôi, tuổi cổ vật ---------- */
sim('thoi-gian-gap-doi-tuoi-co-vat', L4, '⏳', 'Tiền gấp đôi và tuổi cổ vật', 'Hai bài toán thực tế dẫn tới phương trình mũ: gửi tiết kiệm lãi kép bao lâu thì tiền gấp đôi, và lượng carbon-14 còn lại cho biết mẫu vật đã bao nhiêu tuổi', E => {
  const { S, x } = E; Object.assign(S, { k: 0, r: 6, pc: 25, mk: 0 }); const HL = 5730, td = () => Math.log(2) / Math.log(1 + S.r / 100), age = () => HL * Math.log(S.pc / 100) / Math.log(0.5);
  return { tt: () => S.k ? `Còn ${S.pc}% carbon-14: mẫu vật bao nhiêu tuổi?` : `Lãi kép ${fm(S.r)}%/năm: bao lâu thì tiền gấp đôi?`,
    chips: () => ['Tiền gửi gấp đôi', 'Tuổi cổ vật (carbon-14)'].map((n, i) => [n, () => { S.k = i; S.mk = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => S.k ? `Sinh vật chết đi thì lượng carbon-14 trong cơ thể giảm dần: cứ sau ${HL} năm (chu kì bán rã) chỉ còn một nửa. Sau t năm còn lại m(t) = m₀ · (1/2)^(t/${HL}). Một mẫu gỗ cổ chỉ còn ${S.pc}% carbon-14 so với cây đang sống. <b>Dự đoán: mẫu gỗ đã bao nhiêu năm tuổi?</b>` : `Gửi A đồng với lãi kép ${fm(S.r)}% một năm, sau t năm có A · (1 + ${fm(S.r / 100, 2)})ᵗ. <b>Dự đoán: sau bao nhiêu năm thì số tiền gấp đôi? Có phải 100 : ${fm(S.r)} ≈ ${fm(100 / S.r, 1)} năm không?</b>`,
    c: () => S.k ? `Giải (1/2)^(t/${HL}) = ${fm(S.pc / 100, 2)} ⇔ t/${HL} = log₀,₅ ${fm(S.pc / 100, 2)} = ${fm(age() / HL, 3)} ⇔ <b>t ≈ ${fi(Math.round(age() / 10) * 10)} năm</b>. Phương trình mũ aˣ = b (b > 0) có nghiệm duy nhất x = logₐ b. Đây là nguyên tắc định tuổi bằng carbon phóng xạ trong khảo cổ học.` : `Giải (1 + ${fm(S.r / 100, 2)})ᵗ = 2 ⇔ <b>t = log 2 / log ${fm(1 + S.r / 100, 2)} ≈ ${fm(td(), 2)} năm</b>, tức sau ${Math.ceil(td() - 1e-9)} năm thì tiền vượt gấp đôi. Không phải ${fm(100 / S.r, 1)} năm: lãi nhập gốc nên tiền tăng ngày càng nhanh. Mẹo nhẩm “quy tắc 72”: thời gian gấp đôi ≈ 72 : ${fm(S.r)} ≈ ${fm(72 / S.r, 1)} năm.`,
    btns: () => [[S.mk ? '🙈 Ẩn giao điểm' : '📍 Dóng giao điểm', () => { S.mk = 1 - S.mk; }, 'pri']],
    extra: () => S.k ? [E.sl('Lượng carbon-14 còn lại', 5, 95, 5, 'pc', v => v + '%')] : [E.sl('Lãi suất năm', 2, 12, 1, 'r', v => fm(v) + '%')],
    top: () => S.k ? `Còn lại ${S.pc}%` + (S.mk || S.show ? ` · khoảng ${fi(Math.round(age() / 10) * 10)} năm` : '') : `Lãi ${fm(S.r)}%/năm` + (S.mk || S.show ? ` · gấp đôi sau ${fm(td(), 2)} năm` : ''),
    draw() { const mk = S.mk || S.show, L = 900;
      if (S.k) { const P = ax(x, 130, 480, 0.028, 380, 0, 25500, 0, 1.12, tick(5730, 22920, 5730, v => fi(v)), tick(0.25, 1, 0.25, v => Math.round(v * 100) + '%'), 't (năm)', 'còn lại'), f = t => 0.5 ** (t / HL), b = S.pc / 100, t = age();
        plt(x, f, P, 0, 25000, 0, 1.1, C.y, 5); sg(x, P(0, b), P(25000, b), C.b, 3, [10, 7]); [1, 2, 3, 4].forEach(i => dot(x, P(i * HL, 0.5 ** i), 6, C.w)); if (mk && t <= 25000) { sg(x, P(t, b), P(t, 0), C.g, 4, [8, 6]); dot(x, P(t, b), 10, C.g); }
        tx(x, 'm(t) = m₀ · (1/2)^(t/5730)', L, 100, 26, C.y, 'left', 800); tx(x, 'Còn lại: ' + S.pc + '%', L, 180, 30, C.b, 'left', 700); tx(x, 'Tuổi mẫu vật:', L, 280, 26, C.w, 'left'); tx(x, mk ? '≈ ' + fi(Math.round(t / 10) * 10) + ' năm' : '?', L, 335, 40, C.g, 'left', 800); }
      else { const P = ax(x, 130, 480, 17, 95, 0, 41.5, 0, 4.5, tick(5, 40, 5), tick(1, 4, 1, v => '×' + v), 't (năm)', 'số tiền'), f = t => (1 + S.r / 100) ** t, t = td();
        plt(x, f, P, 0, 40, 0, 4.4, C.y, 5); plt(x, u => 1 + S.r / 100 * u, P, 0, 40, 0, 4.4, C.d, 2, [8, 8]); sg(x, P(0, 2), P(40, 2), C.b, 3, [10, 7]); if (mk && t <= 40) { sg(x, P(t, 2), P(t, 0), C.g, 4, [8, 6]); dot(x, P(t, 2), 10, C.g); }
        tx(x, 'A · (1 + ' + fm(S.r / 100, 2) + ')ᵗ', L, 100, 32, C.y, 'left', 800); tx(x, 'nét đứt: nếu lãi không nhập gốc', L, 150, 20, C.d, 'left'); tx(x, 'Tiền gấp đôi sau:', L, 260, 26, C.w, 'left'); tx(x, mk ? '≈ ' + fm(t, 2) + ' năm' : '?', L, 315, 40, C.g, 'left', 800); if (S.show) tx(x, '72 : ' + fm(S.r) + ' ≈ ' + fm(72 / S.r, 1), L, 380, 26, C.o, 'left', 700); } },
    p: 'Phương trình mũ cơ bản aˣ = b (a > 0, a ≠ 1): vô nghiệm nếu b ≤ 0; nếu b > 0 có nghiệm duy nhất x = logₐ b. Phương trình lôgarit cơ bản logₐ x = b luôn có nghiệm duy nhất x = aᵇ. Lãi kép: A(t) = A(1 + r)ᵗ. Phân rã phóng xạ: m(t) = m₀(1/2)^(t/T) với T là chu kì bán rã.',
    note: 'Chu kì bán rã của carbon-14 khoảng 5730 năm. Lãi suất là số liệu giả định; kết quả định tuổi thực tế còn phải hiệu chỉnh.',
    ans: 'Lãi 6%/năm: t = log 2 / log 1,06 ≈ 11,9 năm (quy tắc 72 cho 12 năm). Còn 25% carbon-14: t = 2 · 5730 = 11 460 năm.' };
});

/* ---------- Bất phương trình mũ và lôgarit ---------- */
sim('bat-phuong-trinh-mu-logarit', L4, '⚖️', 'Bất phương trình mũ và lôgarit', 'Giải aˣ > b và logₐ x > b bằng đồ thị: phần đồ thị nằm phía trên đường thẳng y = b ứng với khoảng nghiệm nào trên trục hoành. Cơ số nhỏ hơn 1 thì chiều bất đẳng thức đảo lại', E => {
  const { S, x } = E; Object.assign(S, { k: 0, b: 2, mk: 0 });
  const KS = [{ n: '2ˣ > b', a: 2, ex: 1 }, { n: '(1/2)ˣ > b', a: 0.5, ex: 1 }, { n: 'log₂ x > b', a: 2, ex: 0 }, { n: 'log₀,₅ x > b', a: 0.5, ex: 0 }];
  const sol = () => { const o = KS[S.k], b = S.b; if (o.ex) { if (b <= 0) return { t: 'mọi x ∈ ℝ', a: -9, z: 9 }; const v = lg(o.a, b); return o.a > 1 ? { t: 'x > ' + fm(v, 3), a: v, z: 9 } : { t: 'x < ' + fm(v, 3), a: -9, z: v }; } const v = o.a ** b; return o.a > 1 ? { t: 'x > ' + fm(v, 3), a: v, z: 9 } : { t: '0 < x < ' + fm(v, 3), a: 0, z: v }; };
  return { tt: () => `${KS[S.k].n.replace('b', fm(S.b))} khi nào?`,
    chips: () => KS.map((o, i) => [o.n, () => { S.k = i; S.mk = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Bất phương trình ${KS[S.k].n.replace('b', fm(S.b))}. Đường nét đứt là y = ${fm(S.b)}. <b>Dự đoán: phần đồ thị nằm phía trên đường nét đứt ứng với những giá trị x nào? Kết quả có phải lúc nào cũng dạng “x > …” không?</b>`,
    c: () => { const o = KS[S.k], b = S.b, s = sol(); return o.ex ? (b <= 0 ? `Vì ${fm(o.a)}ˣ > 0 với mọi x mà b = ${fm(b)} ≤ 0 nên bất phương trình đúng với <b>mọi x ∈ ℝ</b>.` : `${fm(o.a)}ˣ > ${fm(b)} ⇔ ${fm(o.a)}ˣ > ${fm(o.a)}^(log ${fm(b)}) ⇔ <b>${s.t}</b>. ${o.a > 1 ? 'Cơ số 2 > 1: hàm số đồng biến nên <b>giữ nguyên chiều</b> bất đẳng thức khi so sánh số mũ.' : 'Cơ số 1/2 < 1: hàm số nghịch biến nên phải <b>đảo chiều</b> bất đẳng thức khi so sánh số mũ.'}`) : `Điều kiện x > 0. log x > ${fm(b)} ⇔ <b>${s.t}</b>. ${o.a > 1 ? 'Cơ số 2 > 1: hàm lôgarit đồng biến, <b>giữ nguyên chiều</b>: x > 2ᵇ.' : 'Cơ số 0,5 < 1: hàm lôgarit nghịch biến, <b>đảo chiều</b> và nhớ kết hợp điều kiện x > 0: 0 < x < (0,5)ᵇ.'}`; },
    btns: () => [[S.mk ? '🙈 Ẩn tập nghiệm' : '🖍 Tô tập nghiệm', () => { S.mk = 1 - S.mk; }, 'pri']],
    extra: () => [E.sl('Số b', -2, 4, 0.5, 'b', v => fm(v))],
    top: () => KS[S.k].n.replace('b', fm(S.b)) + (S.mk || S.show ? ' ⇔ ' + sol().t : ''),
    draw() { const o = KS[S.k], b = S.b, mk = S.mk || S.show, X0 = -3.5, X1 = 7, Y0 = -2.2, Y1 = 4.6, P = ax(x, 300, 400, 75, 75, X0, X1, Y0, Y1, tick(-3, 6, 1).filter(t => t[0]), tick(-2, 4, 1).filter(t => t[0])), f = o.ex ? t => o.a ** t : t => t <= 0 ? NaN : lg(o.a, t), s = sol();
      if (mk) { const a = Math.max(X0, s.a), z = Math.min(X1 - 0.2, s.z); if (z > a) { x.save(); const c0 = P(a, Y1), c1 = P(z, Y0); x.beginPath(); x.rect(c0[0], c0[1], c1[0] - c0[0], c1[1] - c0[1]); x.clip(); x.fillStyle = 'rgba(95,208,138,.14)'; x.fillRect(c0[0], c0[1], c1[0] - c0[0], c1[1] - c0[1]); x.restore(); sg(x, P(a, 0), P(z, 0), C.g, 10); if (s.a > X0) ring(x, P(s.a, 0), 9, C.g); if (s.z < X1 - 0.2) ring(x, P(s.z, 0), 9, C.g); } }
      plt(x, f, P, o.ex ? X0 : 0.004, X1 - 0.2, Y0, Y1, C.y, 5); sg(x, P(X0, b), P(X1 - 0.2, b), C.b, 3, [10, 7]); tx(x, 'y = ' + fm(b), P(X1 - 0.3, b)[0], P(0, b)[1] - 16, 22, C.b, 'right', 700);
      const L = 900; tx(x, KS[S.k].n.replace('b', fm(b)), L, 100, 36, C.y, 'left', 800); tx(x, 'Cơ số ' + fm(o.a) + (o.a > 1 ? ' > 1' : ' < 1'), L, 170, 28, C.w, 'left'); tx(x, 'Tập nghiệm:', L, 280, 26, C.w, 'left'); tx(x, mk ? s.t : '?', L, 335, 38, C.g, 'left', 800); tx(x, 'Chiều bất đẳng thức:', L, 420, 26, C.w, 'left'); tx(x, S.show ? (o.a > 1 ? 'giữ nguyên' : 'đảo lại') : '?', L, 468, 34, C.o, 'left', 800); },
    p: 'Với a > 1: aˣ > b ⇔ x > logₐ b (b > 0); logₐ x > b ⇔ x > aᵇ. Với 0 < a < 1: aˣ > b ⇔ x < logₐ b (b > 0); logₐ x > b ⇔ 0 < x < aᵇ. Nếu b ≤ 0 thì aˣ > b đúng với mọi x. Tổng quát: a^u > a^v ⇔ u > v khi a > 1 và ⇔ u < v khi 0 < a < 1.',
    ans: '2ˣ > 2 ⇔ x > 1. (1/2)ˣ > 2 ⇔ x < −1. log₂ x > 2 ⇔ x > 4. log₀,₅ x > 2 ⇔ 0 < x < 0,25.' };
});
})();
