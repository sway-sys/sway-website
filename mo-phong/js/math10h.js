/* Toán 10 – Tính bằng máy tính cầm tay; mặt phẳng cắt mặt nón (chuyên đề conic) */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc } = Lab.km, { sim } = Lab.km10;
const D = Math.PI / 180, fact = n => n < 2 ? 1 : n * fact(n - 1);

/* ---------- Máy tính cầm tay: tổ hợp, chỉnh hợp, giai thừa, số đặc trưng ---------- */
sim('may-tinh-cam-tay-to-hop', 'Đại số tổ hợp', '🧮', 'Bấm máy tính: tổ hợp và thống kê', 'Bấm từng phím trên máy tính cầm tay để tính số tổ hợp, số chỉnh hợp, giai thừa và số trung bình, độ lệch chuẩn; so kết quả trên màn hình với kết quả tính bằng công thức', E => {
  const { S, x } = E; Object.assign(S, { k: 0, n: 7, r: 3, st: 0 }); const DATA = [6, 7, 7, 8, 9, 5];
  const R = () => Math.min(S.r, S.n), mean = DATA.reduce((p, q) => p + q, 0) / DATA.length, sdv = Math.sqrt(DATA.reduce((p, q) => p + (q - mean) ** 2, 0) / DATA.length);
  const seq = () => { const n = S.n, r = R(); if (S.k === 0) return [[String(n), String(n)], ['SHIFT', String(n)], ['nCr', n + 'C'], [String(r), n + 'C' + r], ['=', String(fact(n) / (fact(r) * fact(n - r)))]];
    if (S.k === 1) return [[String(n), String(n)], ['SHIFT', String(n)], ['nPr', n + 'P'], [String(r), n + 'P' + r], ['=', String(fact(n) / fact(n - r))]];
    if (S.k === 2) return [[String(n), String(n)], ['SHIFT', String(n)], ['x!', n + '!'], ['=', String(fact(n))]];
    return [['MENU', 'chọn chế độ'], ['Thống kê', '1-Variable'], ['nhập số liệu', DATA.join('  ')], ['OPTN', 'tuỳ chọn'], ['1-Var Calc', 'x̄ = ' + fm(mean, 2) + '   σx = ' + fm(sdv, 3)]]; };
  const NM = ['Tổ hợp nCr', 'Chỉnh hợp nPr', 'Giai thừa n!', 'Trung bình, độ lệch chuẩn'];
  return { tt: () => S.k === 3 ? 'Bấm máy để tính x̄ và độ lệch chuẩn' : S.k === 2 ? `Bấm máy để tính ${S.n}!` : `Bấm máy để tính số ${S.k ? 'chỉnh hợp' : 'tổ hợp'} chập ${R()} của ${S.n}`,
    chips: () => NM.map((n, i) => [n, () => { S.k = i; S.st = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => S.k === 3 ? `Mẫu số liệu: ${DATA.join('; ')}. <b>Dự đoán: máy tính cần biết những gì để tính số trung bình và độ lệch chuẩn? Tính tay x̄ trước rồi so với màn hình.</b>` : `<b>Dự đoán kết quả bằng công thức trước</b>, rồi mới bấm máy kiểm tra: ${S.k === 0 ? `C(${S.n}; ${R()}) = ${S.n}! : (${R()}! · ${S.n - R()}!)` : S.k === 1 ? `A(${S.n}; ${R()}) = ${S.n}! : ${S.n - R()}!` : `${S.n}! = 1 · 2 · … · ${S.n}`}. <b>Thứ tự bấm phím thế nào?</b>`,
    c: () => { const s = seq(); return S.k === 3 ? `Vào chế độ thống kê một biến, nhập lần lượt ${DATA.length} số liệu, rồi gọi bảng kết quả: <b>x̄ = ${fm(mean, 2)}</b>, độ lệch chuẩn <b>σx ≈ ${fm(sdv, 3)}</b> (phương sai là σx² ≈ ${fm(sdv * sdv, 3)}). Trên máy còn có sx (chia cho n − 1); chương trình lớp 10 dùng σx (chia cho n). Máy chỉ tính thay ta, việc chọn đúng số đặc trưng và hiểu ý nghĩa của nó vẫn là của người dùng.` : `Thứ tự bấm: ${s.map(v => '[' + v[0] + ']').join(' ')}. Kết quả: <b>${s[s.length - 1][1]}</b>. Số n bấm <b>trước</b> phím chức năng, số k bấm <b>sau</b>. ${S.k === 0 ? `Kiểm tra bằng công thức: ${S.n}! : (${R()}! · ${S.n - R()}!) = ${fact(S.n) / (fact(R()) * fact(S.n - R()))}.` : S.k === 1 ? `Kiểm tra: ${Array.from({ length: R() }, (_, i) => S.n - i).join(' · ')} = ${fact(S.n) / fact(S.n - R())}.` : ''} Giai thừa tăng rất nhanh nên với n lớn nhất thiết phải dùng máy.`; },
    btns: () => { const s = seq(); return [[S.st < s.length ? `▶ Bấm phím tiếp theo: [${s[S.st][0]}]` : '✔ Đã bấm xong', () => { if (S.st < s.length) S.st++; }, 'pri'], ['↺ Xoá, bấm lại (AC)', () => { S.st = 0; }]]; },
    extra: () => S.k === 3 ? [] : S.k === 2 ? [E.sl('Số n', 1, 10, 1, 'n', v => String(v))] : [E.sl('Số n', 2, 10, 1, 'n', v => String(v)), E.sl('Số k', 0, 10, 1, 'r', () => String(R()))],
    top: () => { const s = seq(), st = S.show ? s.length : S.st; return NM[S.k] + (st ? ' · màn hình: ' + s[st - 1][1] : ' · chưa bấm phím nào'); },
    draw() { const s = seq(), st = S.show ? s.length : Math.min(S.st, s.length), X0 = 90, W = 700; rc(x, X0, 50, W, 480, 'rgba(255,255,255,.07)', C.d, 3); rc(x, X0 + 40, 90, W - 80, 120, 'rgba(95,208,138,.20)', C.g, 3);
      tx(x, st ? s[st - 1][1] : '0', X0 + W - 60, 150, st && s[st - 1][1].length > 22 ? 26 : 44, C.w, 'right', 800); tx(x, 'Các phím bấm lần lượt:', X0 + 40, 262, 24, C.d, 'left');
      const kw = Math.min(124, (W - 80) / s.length - 10); s.forEach((v, i) => { const px = X0 + 40 + i * (kw + 10), on = i < st, cur = i === st; rc(x, px, 300, kw, 84, on ? 'rgba(255,216,74,.45)' : 'rgba(255,255,255,.08)', cur ? C.r : on ? C.y : C.d, cur ? 5 : 3); tx(x, v[0], px + kw / 2, 342, v[0].length > 6 ? 17 : 28, on ? C.w : C.d, 'center', 800); tx(x, String(i + 1), px + kw / 2, 408, 20, C.d); });
      tx(x, S.k === 3 ? 'Tên phím và menu khác nhau tuỳ dòng máy' : 'nCr, nPr, x! thường là chức năng phụ: bấm SHIFT trước', X0 + 40, 480, 22, C.d, 'left');
      const L = 880; tx(x, NM[S.k], L, 100, 30, C.y, 'left', 800); if (S.k === 3) { tx(x, 'Số liệu:', L, 170, 24, C.w, 'left'); tx(x, DATA.join('; '), L, 206, 28, C.w, 'left', 800); } else tx(x, S.k === 2 ? `n = ${S.n}` : `n = ${S.n}, k = ${R()}`, L, 170, 30, C.w, 'left', 800);
      tx(x, 'Kết quả:', L, 300, 26, C.w, 'left'); const fin = st >= s.length; tx(x, fin ? (S.k === 3 ? 'x̄ = ' + fm(mean, 2) : s[s.length - 1][1]) : '?', L, 346, 40, C.g, 'left', 800); if (fin && S.k === 3) tx(x, 'σx ≈ ' + fm(sdv, 3), L, 396, 36, C.g, 'left', 800); },
    p: 'Máy tính cầm tay có sẵn các phím nCr (tổ hợp), nPr (chỉnh hợp), x! (giai thừa) và chế độ thống kê một biến để tính số trung bình, phương sai, độ lệch chuẩn. Nên ước lượng hoặc tính bằng công thức trước để phát hiện lỗi bấm nhầm.',
    note: 'Đây là hình minh hoạ thứ tự bấm phím, không phải máy thật: vị trí và tên phím, tên menu khác nhau giữa các dòng máy, giáo viên cần đối chiếu với máy học sinh đang dùng.',
    ans: 'C(7; 3) = 35; A(7; 3) = 210; 7! = 5040. Mẫu 6; 7; 7; 8; 9; 5: x̄ = 7, σx ≈ 1,291.' };
});

/* ---------- Chuyên đề: ba đường conic là giao của mặt phẳng với mặt nón ---------- */
sim('mat-phang-cat-mat-non', 'Chuyên đề học tập', '🍦', 'Mặt phẳng cắt mặt nón', 'Nghiêng dần mặt phẳng cắt một mặt nón hai tầng: vết cắt lần lượt là đường tròn, elip, parabol rồi hypebol, tuỳ góc nghiêng so với đường sinh', E => {
  const { S, x } = E; Object.assign(S, { be: 70, sh: 0 }); const AL = 30, A = [330, 290], HL = 250;
  const kind = () => S.be === 90 ? 'đường tròn' : S.be > AL ? 'elip' : S.be === AL ? 'parabol' : 'hypebol', ecc = () => Math.cos(S.be * D) / Math.cos(AL * D);
  return { tt: () => `Mặt phẳng nghiêng ${S.be}° so với trục cắt mặt nón theo đường gì?`,
    q: () => `Mặt nón có đường sinh tạo với trục góc 30°. Một mặt phẳng không qua đỉnh, tạo với trục góc β = ${S.be}°. <b>Dự đoán: vết cắt trên mặt nón là đường gì? Khi nào vết cắt khép kín, khi nào mở ra vô tận, khi nào có hai nhánh?</b>`,
    c: () => `Với β = ${S.be}°, vết cắt là <b>${kind()}</b>. β = 90° (vuông góc với trục): đường tròn. 30° &lt; β &lt; 90°: mặt phẳng cắt hết mọi đường sinh của một tầng nón nên được đường khép kín, <b>elip</b>. β = 30° (song song với đúng một đường sinh): đường cong không khép lại được, <b>parabol</b>. β &lt; 30°: mặt phẳng cắt cả hai tầng nón, được hai nhánh, <b>hypebol</b>. Vì thế elip, parabol, hypebol có tên chung là <b>ba đường conic</b> (conic: thuộc về mặt nón). Tâm sai của vết cắt: e = cos β : cos 30° ≈ ${fm(ecc(), 2)}.`,
    btns: () => [[S.sh ? '🙈 Ẩn hình dạng vết cắt' : '👁 Nhìn thẳng vào vết cắt', () => { S.sh = 1 - S.sh; }, 'pri']],
    extra: () => [E.sl('Góc β giữa mặt phẳng và trục', 0, 90, 5, 'be', v => v + '°')],
    top: () => `β = ${S.be}°` + (S.sh || S.show ? ` · vết cắt: ${kind()} · e ≈ ${fm(ecc(), 2)}` : ''),
    draw() { const be = S.be, sh = S.sh || S.show, t = Math.tan(AL * D), g = [[A[0] - HL * t, A[1] - HL], [A[0] + HL * t, A[1] - HL], [A[0] - HL * t, A[1] + HL], [A[0] + HL * t, A[1] + HL]];
      pg(x, [A, g[0], g[1]], 'rgba(111,182,255,.14)', null); pg(x, [A, g[2], g[3]], 'rgba(111,182,255,.14)', null); sg(x, g[0], g[3], C.b, 4); sg(x, g[1], g[2], C.b, 4); sg(x, [A[0], 30], [A[0], 550], C.d, 2, [8, 8]);
      [g[0], g[2]].forEach((p, i) => { x.beginPath(); x.ellipse(A[0], p[1], HL * t, 16, 0, 0, 7); x.strokeStyle = C.b; x.lineWidth = 3; x.stroke(); });
      const Q = [A[0], A[1] + 120], u = [Math.sin(be * D), -Math.cos(be * D)], hits = [];
      [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([sx, sy]) => { /* đường sinh: x = A.x + sx·t·s, y = A.y + sy·s, s ≥ 0 */ const den = u[0] * sy - u[1] * sx * t; if (Math.abs(den) < 1e-9) return; const s = (u[0] * (Q[1] - A[1]) - u[1] * (Q[0] - A[0])) / den; if (s > 0 && s <= HL + 1) hits.push([A[0] + sx * t * s, A[1] + sy * s]); });
      sg(x, [Q[0] - u[0] * 420, Q[1] - u[1] * 420], [Q[0] + u[0] * 420, Q[1] + u[1] * 420], C.y, 5); hits.forEach(p => dot(x, p, 9, C.r)); tx(x, 'trục', A[0] + 30, 50, 20, C.d); tx(x, 'mặt phẳng cắt', 90, 520, 22, C.y, 'left', 700); tx(x, 'Nhìn ngang', 60, 50, 22, C.d, 'left');
      const L = 760; rc(x, L, 60, 420, 330, 'rgba(255,255,255,.05)', C.d, 2); tx(x, 'Nhìn thẳng vào mặt phẳng cắt', L + 16, 84, 20, C.d, 'left');
      if (sh) { const e = ecc(), F = [L + 210, 243], l = e < 0.999 ? 120 * (1 - e * e) : e > 1.001 ? 70 * (e * e - 1) : 60, dx = Math.abs(e - 1) < 0.001 ? 60 : l * e / (1 - e * e); x.save(); x.beginPath(); x.rect(L + 4, 100, 412, 286); x.clip(); x.beginPath(); let pen = false, pr = 0; for (let a = 0; a <= 360; a += 1) { const r = l / (1 + e * Math.cos((a - 90) * D)); if (!isFinite(r) || Math.abs(r) > 2000 || (pen && Math.sign(r) !== pr)) { pen = false; if (!isFinite(r) || Math.abs(r) > 2000) continue; } const p = [F[0] + dx + r * Math.cos((a - 90) * D), F[1] - r * Math.sin((a - 90) * D)]; if (pen) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); pen = true; pr = Math.sign(r); } x.strokeStyle = C.r; x.lineWidth = 6; x.stroke(); x.restore(); }
      else tx(x, '?', L + 210, 230, 80, C.d, 'center', 800);
      tx(x, `β = ${be}°  (đường sinh: 30°)`, L, 440, 26, C.w, 'left', 700); tx(x, 'Vết cắt: ' + (sh ? kind() : '?'), L, 490, 36, C.r, 'left', 800); tx(x, `Số điểm cắt đường sinh trên hình: ${hits.length}`, L, 536, 20, C.d, 'left'); },
    p: 'Cắt một mặt nón tròn xoay bởi mặt phẳng không đi qua đỉnh: mặt phẳng cắt mọi đường sinh cho elip (vuông góc với trục cho đường tròn); song song với đúng một đường sinh cho parabol; song song với hai đường sinh cho hypebol. Nội dung này thuộc chuyên đề học tập Toán 10.',
    note: 'Hình bên trái là hình nhìn ngang (mặt cắt qua trục); hình bên phải vẽ đúng dạng vết cắt theo tâm sai nhưng không theo đúng kích thước.',
    ans: 'β = 90°: đường tròn. β = 70°: elip. β = 30°: parabol. β = 10°: hypebol.' };
});
})();
