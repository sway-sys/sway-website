/* Toán 10 – bổ sung: tập con của R, mệnh đề chứa ∀ ∃, tiết kiệm và đầu tư, tâm sai của ba đường conic */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc } = Lab.km, { sim, circ } = Lab.km10;
const L1 = 'Mệnh đề và tập hợp', LK = 'Thống kê', LC = 'Ba đường conic', D = Math.PI / 180;

/* ---------- Các tập con của R: khoảng, đoạn, nửa khoảng trên trục số ---------- */
sim('khoang-doan-tren-truc-so', L1, '↔️', 'Hợp, giao các khoảng trên trục số', 'Hai tập con của tập số thực vẽ thành hai dải trên trục số: phần được tô ở cả hai dải là giao, phần được tô ở ít nhất một dải là hợp. Chú ý đầu mút lấy hay không lấy', E => {
  const { S, x } = E; Object.assign(S, { a: -4, wa: 5, b: -1, wb: 6, k: 1, on: 0 }); const P = v => 450 + v * 46;
  const mA = t => t >= S.a && t < S.a + S.wa, mB = t => t > S.b && t <= S.b + S.wb, OPS = [['A ∪ B', t => mA(t) || mB(t)], ['A ∩ B', t => mA(t) && mB(t)], ['A \\ B', t => mA(t) && !mB(t)], ['Phần bù của A', t => !mA(t)]];
  const parts = f => { const bs = [...new Set([S.a, S.a + S.wa, S.b, S.b + S.wb])].sort((p, q) => p - q), r = []; let cur = null; const gaps = [[-Infinity, bs[0]], ...bs.slice(0, -1).map((v, i) => [v, bs[i + 1]]), [bs[bs.length - 1], Infinity]];
    gaps.forEach(([lo, hi], i) => { const mid = lo === -Infinity ? hi - 1 : hi === Infinity ? lo + 1 : (lo + hi) / 2, inG = f(mid), inLo = lo !== -Infinity && f(lo);
      if (cur && !inLo) { r.push(cur); cur = null; } if (!cur && inLo && !inG && !(i > 0 && r.length && r[r.length - 1].hi === lo && r[r.length - 1].ch)) { r.push({ lo, hi: lo, cl: true, ch: true }); }
      if (inG) { if (!cur) cur = { lo, cl: inLo }; cur.hi = hi; cur.ch = hi !== Infinity && f(hi); } else if (cur) { r.push(cur); cur = null; } }); if (cur) r.push(cur); return r; };
  const str = ps => ps.length ? ps.map(p => p.lo === p.hi ? `{${fm(p.lo)}}` : (p.cl ? '[' : '(') + (p.lo === -Infinity ? '−∞' : fm(p.lo)) + '; ' + (p.hi === Infinity ? '+∞' : fm(p.hi)) + (p.ch ? ']' : ')')).join(' ∪ ') : '∅';
  const band = (ps, y, col, lw) => ps.forEach(p => { const a = Math.max(P(-8.6), P(p.lo === -Infinity ? -9 : p.lo)), b = Math.min(P(8.6), P(p.hi === Infinity ? 9 : p.hi)); if (b > a) sg(x, [a, y], [b, y], col, lw); [[p.lo, p.cl], [p.hi, p.ch]].forEach(([v, c]) => { if (isFinite(v)) { x.beginPath(); x.arc(P(v), y, 10, 0, 7); x.fillStyle = c ? col : C.k; x.fill(); x.strokeStyle = col; x.lineWidth = 4; x.stroke(); } }); });
  return { tt: () => `Tìm ${OPS[S.k][0]} và viết dưới dạng khoảng, đoạn`,
    chips: () => OPS.map((o, i) => [o[0], () => { S.k = i; S.on = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Cho A = [${fm(S.a)}; ${fm(S.a + S.wa)}) và B = (${fm(S.b)}; ${fm(S.b + S.wb)}]. <b>Dự đoán: ${OPS[S.k][0]} là tập nào? Các đầu mút ${fm(S.a)}, ${fm(S.a + S.wa)}, ${fm(S.b)}, ${fm(S.b + S.wb)} có thuộc tập đó không?</b>`,
    c: () => `<b>${OPS[S.k][0]} = ${str(parts(OPS[S.k][1]))}</b>. Chấm đặc: đầu mút <b>được lấy</b> (ngoặc vuông); chấm rỗng: <b>không lấy</b> (ngoặc tròn). Giao: phần cả hai dải cùng tô; hợp: phần có ít nhất một dải tô; hiệu A \\ B: phần của A sau khi bỏ các điểm thuộc B. Hai dải rời nhau thì giao là ∅; dải A nằm trọn trong dải B thì A ⊂ B.`,
    btns: () => [[S.on ? '🙈 Ẩn kết quả trên trục số' : '🖍 Tô kết quả trên trục số', () => { S.on = 1 - S.on; }, 'pri']],
    extra: () => [E.sl('A: đầu mút trái', -7, 2, 1, 'a', v => String(v)), E.sl('A: độ dài', 1, 7, 1, 'wa', v => String(v)), E.sl('B: đầu mút trái', -7, 2, 1, 'b', v => String(v)), E.sl('B: độ dài', 1, 7, 1, 'wb', v => String(v))],
    top: () => `A = [${fm(S.a)}; ${fm(S.a + S.wa)}) · B = (${fm(S.b)}; ${fm(S.b + S.wb)}]` + (S.on || S.show ? ` · ${OPS[S.k][0]} = ${str(parts(OPS[S.k][1]))}` : ''),
    draw() { const on = S.on || S.show; tx(x, 'A', 40, 150, 32, C.y, 'left', 800); tx(x, 'B', 40, 240, 32, C.b, 'left', 800); band(parts(mA), 150, C.y, 12); band(parts(mB), 240, C.b, 12);
      [S.a, S.a + S.wa, S.b, S.b + S.wb].forEach(v => sg(x, [P(v), 120], [P(v), 420], C.grid, 2)); sg(x, [P(-8.8), 400], [P(8.8), 400], C.w, 4); for (let v = -8; v <= 8; v++) { sg(x, [P(v), 392], [P(v), 408], C.w, 3); tx(x, fm(v), P(v), 436, 22, C.d); }
      if (on) band(parts(OPS[S.k][1]), 400, C.g, 14); tx(x, OPS[S.k][0] + ' = ' + (S.show ? str(parts(OPS[S.k][1])) : '?'), 80, 510, 36, C.g, 'left', 800); tx(x, 'chấm đặc: lấy đầu mút · chấm rỗng: không lấy', 80, 70, 22, C.d, 'left'); },
    p: 'Đoạn [a; b] = {x ∈ ℝ | a ≤ x ≤ b}; khoảng (a; b) = {x ∈ ℝ | a < x < b}; nửa khoảng [a; b) = {x ∈ ℝ | a ≤ x < b}. Để tìm hợp, giao, hiệu của các tập này, biểu diễn chúng trên cùng một trục số.',
    ans: 'A = [−4; 1), B = (−1; 5]: A ∪ B = [−4; 5]; A ∩ B = (−1; 1); A \\ B = [−4; −1]; phần bù của A là (−∞; −4) ∪ [1; +∞).' };
});

/* ---------- Mệnh đề chứa kí hiệu ∀, ∃ và mệnh đề phủ định ---------- */
sim('menh-de-voi-moi-ton-tai', L1, '∀', 'Với mọi, tồn tại và phủ định', 'Tám bạn trong tổ với chiều cao khác nhau: xét mệnh đề “mọi bạn đều cao hơn h” và “có bạn cao hơn h”, rồi phát biểu mệnh đề phủ định và kiểm tra hai mệnh đề luôn trái ngược nhau', E => {
  const { S, x } = E; Object.assign(S, { h: 150, k: 0, ng: 0 }); const HS = [152, 158, 161, 149, 165, 170, 155, 160], NM = ['An', 'Bình', 'Chi', 'Dũng', 'Giang', 'Hoà', 'Khoa', 'Lan'];
  const tru = () => S.k ? HS.some(v => v > S.h) : HS.every(v => v > S.h);
  return { tt: () => S.k ? `“Có bạn cao hơn ${S.h} cm” đúng hay sai?` : `“Mọi bạn đều cao hơn ${S.h} cm” đúng hay sai?`,
    chips: () => ['∀: Mọi bạn đều cao hơn h', '∃: Có bạn cao hơn h'].map((n, i) => [n, () => { S.k = i; S.ng = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Tổ có 8 bạn với chiều cao như hình. Mệnh đề P: “${S.k ? 'Có ít nhất một bạn' : 'Mọi bạn đều'} cao hơn ${S.h} cm”. <b>Dự đoán: P đúng hay sai? Muốn bác bỏ P cần chỉ ra điều gì? Phát biểu mệnh đề phủ định của P.</b>`,
    c: () => { const t = tru(), bad = HS.map((v, i) => [v, i]).filter(([v]) => S.k ? v > S.h : v <= S.h); return S.k ? `P: “∃ bạn cao hơn ${S.h} cm” <b>${t ? 'đúng' : 'sai'}</b>${t ? ` (chỉ cần một ví dụ: ${NM[bad[0][1]]} cao ${bad[0][0]} cm)` : ' vì không tìm được bạn nào'}. Phủ định của P là “<b>Mọi bạn đều không cao hơn ${S.h} cm</b>” (∀ bạn, chiều cao ≤ ${S.h}), ${t ? 'sai' : 'đúng'}. Phủ định của “∃x, P(x)” là “∀x, không P(x)”.` : `P: “∀ bạn, chiều cao &gt; ${S.h} cm” <b>${t ? 'đúng' : 'sai'}</b>${t ? ' vì đã kiểm tra hết cả 8 bạn' : ` (chỉ cần một phản ví dụ: ${NM[bad[0][1]]} cao ${bad[0][0]} cm)`}. Phủ định của P <b>không phải</b> “mọi bạn đều không cao hơn ${S.h} cm” mà là “<b>Có ít nhất một bạn không cao hơn ${S.h} cm</b>” (∃ bạn, chiều cao ≤ ${S.h}), ${t ? 'sai' : 'đúng'}. Phủ định của “∀x, P(x)” là “∃x, không P(x)”. Một mệnh đề và phủ định của nó luôn có một đúng, một sai.`; },
    btns: () => [[S.ng ? '🙈 Ẩn mệnh đề phủ định' : '🚫 Phát biểu mệnh đề phủ định', () => { S.ng = 1 - S.ng; }, 'pri']],
    extra: () => [E.sl('Mốc chiều cao h', 145, 172, 1, 'h', v => v + ' cm')],
    top: () => `h = ${S.h} cm · P ` + (S.show || S.ng ? (tru() ? 'đúng' : 'sai') + ' · phủ định của P ' + (tru() ? 'sai' : 'đúng') : '?'),
    draw() { const Y0 = 480, sc = 11, yy = v => Y0 - (v - 135) * sc, ng = S.ng || S.show; sg(x, [60, Y0], [800, Y0], C.w, 4);
      HS.forEach((v, i) => { const px = 90 + i * 88, ok = v > S.h; rc(x, px, yy(v), 56, Y0 - yy(v), ok ? 'rgba(95,208,138,.55)' : 'rgba(255,122,106,.55)', ok ? C.g : C.r, 3); tx(x, String(v), px + 28, yy(v) - 18, 24, C.w, 'center', 800); tx(x, NM[i], px + 28, Y0 + 26, 22, C.d); });
      sg(x, [60, yy(S.h)], [800, yy(S.h)], C.y, 4, [14, 8]); tx(x, 'h = ' + S.h, 810, yy(S.h), 24, C.y, 'left', 800);
      const L = 940, t = tru(); tx(x, 'P:', L, 100, 26, C.w, 'left', 800); tx(x, S.k ? 'Có bạn cao hơn ' + S.h + ' cm' : 'Mọi bạn đều cao hơn ' + S.h + ' cm', L, 138, 26, C.w, 'left', 700); tx(x, ng ? (t ? 'ĐÚNG' : 'SAI') : '?', L, 186, 36, ng ? (t ? C.g : C.r) : C.w, 'left', 800);
      if (ng) { tx(x, 'Phủ định của P:', L, 280, 26, C.w, 'left', 800); tx(x, S.k ? 'Mọi bạn đều không' : 'Có bạn không', L, 318, 26, C.p, 'left', 700); tx(x, 'cao hơn ' + S.h + ' cm', L, 352, 26, C.p, 'left', 700); tx(x, t ? 'SAI' : 'ĐÚNG', L, 400, 36, t ? C.r : C.g, 'left', 800); }
      tx(x, 'Xanh: cao hơn h · Đỏ: không cao hơn h', 90, 60, 22, C.d, 'left'); },
    p: 'Mệnh đề phủ định của P, kí hiệu P̄, đúng khi P sai và sai khi P đúng. Phủ định của “∀x ∈ X, P(x)” là “∃x ∈ X, P(x) sai”. Phủ định của “∃x ∈ X, P(x)” là “∀x ∈ X, P(x) sai”.',
    note: 'Chiều cao các bạn là số liệu giả định.',
    ans: 'h = 150: “Mọi bạn đều cao hơn 150 cm” sai (Dũng cao 149 cm); phủ định “Có bạn không cao hơn 150 cm” đúng.' };
});

/* ---------- Trải nghiệm tài chính: tiết kiệm hay đầu tư ---------- */
sim('tiet-kiem-hay-dau-tu', LK, '💰', 'Tiết kiệm hay đầu tư', 'Mười năm lãi suất của hai cách dùng 100 triệu đồng: gửi tiết kiệm đều đặn và đầu tư lúc lãi lúc lỗ. So sánh số trung bình (mức sinh lời) và độ lệch chuẩn (mức rủi ro)', E => {
  const { S, x } = E; Object.assign(S, { n: 10, st: 0 }); const A = [6, 6, 6, 6, 6, 6, 6, 6, 6, 6], B = [18, -8, 25, 4, -12, 30, 10, -5, 22, 6];
  const mean = a => a.reduce((p, q) => p + q, 0) / a.length, sd = a => { const m = mean(a); return Math.sqrt(a.reduce((p, q) => p + (q - m) ** 2, 0) / a.length); }, bal = (a, n) => a.slice(0, n).reduce((p, q) => p * (1 + q / 100), 100);
  return { tt: 'Nên gửi tiết kiệm hay đầu tư?',
    q: () => `Có 100 triệu đồng. Cách 1: gửi tiết kiệm lãi 6% mỗi năm. Cách 2: đầu tư, lãi mỗi năm trong 10 năm lần lượt là ${B.map(v => fm(v) + '%').join('; ')}. <b>Dự đoán: cách nào có lãi trung bình mỗi năm cao hơn? Cách nào “ổn định” hơn, đo bằng số đặc trưng nào? Sau ${S.n} năm mỗi cách có bao nhiêu tiền?</b>`,
    c: () => `Lãi trung bình mỗi năm: tiết kiệm <b>6%</b>, đầu tư <b>${fm(mean(B), 1)}%</b>. Độ lệch chuẩn: tiết kiệm <b>0</b> (năm nào cũng như nhau), đầu tư <b>≈ ${fm(sd(B), 1)}</b> điểm phần trăm, có ${B.filter(v => v < 0).length} năm bị lỗ. Số trung bình đo <b>mức sinh lời</b>, độ lệch chuẩn đo <b>mức rủi ro</b>. Sau ${S.n} năm: tiết kiệm còn ${fm(bal(A, S.n), 1)} triệu, đầu tư còn ${fm(bal(B, S.n), 1)} triệu. Đầu tư có thể được nhiều hơn nhưng cũng có những thời điểm thấp hơn tiết kiệm; chọn cách nào tuỳ vào việc mình chịu được rủi ro đến đâu và khi nào cần dùng tiền.`,
    btns: () => [[S.st ? '🙈 Ẩn số đặc trưng' : '📊 Tính trung bình và độ lệch chuẩn', () => { S.st = 1 - S.st; }, 'pri']],
    extra: () => [E.sl('Xem số tiền sau số năm', 1, 10, 1, 'n', v => v + ' năm')],
    top: () => `Sau ${S.n} năm: tiết kiệm ${fm(bal(A, S.n), 1)} triệu · đầu tư ${fm(bal(B, S.n), 1)} triệu`,
    draw() { const st = S.st || S.show, Y = 330, sc = 6.2, X0 = 100; sg(x, [X0 - 20, Y], [X0 + 700, Y], C.w, 4); [-10, 10, 20, 30].forEach(v => { sg(x, [X0 - 20, Y - v * sc], [X0 + 700, Y - v * sc], C.grid, 2); tx(x, v + '%', X0 - 30, Y - v * sc, 20, C.d, 'right'); });
      B.forEach((v, i) => { const px = X0 + i * 70, dim = i >= S.n ? 0.3 : 1; x.globalAlpha = dim; rc(x, px, Y - 6 * sc, 24, 6 * sc, 'rgba(111,182,255,.70)', null); rc(x, px + 28, Math.min(Y, Y - v * sc), 24, Math.abs(v) * sc, v >= 0 ? 'rgba(255,216,74,.80)' : 'rgba(255,122,106,.85)', null); tx(x, fm(v), px + 40, v >= 0 ? Y - v * sc - 14 : Y - v * sc + 16, 18, C.w); x.globalAlpha = 1; tx(x, 'N' + (i + 1), px + 26, 470, 18, C.d); });
      if (st) { sg(x, [X0 - 20, Y - mean(B) * sc], [X0 + 700, Y - mean(B) * sc], C.y, 3, [12, 8]); tx(x, 'trung bình đầu tư ' + fm(mean(B), 1) + '%', X0 + 700, Y - mean(B) * sc - 16, 20, C.y, 'right', 700); }
      tx(x, 'Lãi suất từng năm (%)', X0, 70, 22, C.d, 'left'); tx(x, '■ tiết kiệm', X0 + 300, 70, 22, C.b, 'left', 700); tx(x, '■ đầu tư', X0 + 450, 70, 22, C.y, 'left', 700);
      const L = 900; tx(x, 'Tiết kiệm', L, 110, 28, C.b, 'left', 800); tx(x, 'Trung bình: ' + (st ? '6%' : '?'), L, 148, 24, C.w, 'left'); tx(x, 'Độ lệch chuẩn: ' + (st ? '0' : '?'), L, 180, 24, C.w, 'left'); tx(x, `Sau ${S.n} năm: ${fm(bal(A, S.n), 1)} triệu`, L, 216, 26, C.b, 'left', 800);
      tx(x, 'Đầu tư', L, 300, 28, C.y, 'left', 800); tx(x, 'Trung bình: ' + (st ? fm(mean(B), 1) + '%' : '?'), L, 338, 24, C.w, 'left'); tx(x, 'Độ lệch chuẩn: ' + (st ? fm(sd(B), 1) : '?'), L, 370, 24, C.w, 'left'); tx(x, `Sau ${S.n} năm: ${fm(bal(B, S.n), 1)} triệu`, L, 406, 26, C.y, 'left', 800); },
    p: 'Số trung bình cho biết mức đại diện, độ lệch chuẩn cho biết mức độ phân tán quanh số trung bình. Trong tài chính, lợi nhuận trung bình càng cao thường đi kèm độ lệch chuẩn (rủi ro) càng lớn.',
    note: 'Lãi suất và kết quả đầu tư là số liệu giả định để minh hoạ, không phải dự báo hay lời khuyên tài chính.',
    ans: 'Đầu tư: trung bình 9%, độ lệch chuẩn ≈ 13,8. Sau 10 năm: tiết kiệm ≈ 179,1 triệu; đầu tư ≈ 218,2 triệu (theo số liệu giả định).' };
});

/* ---------- Chuyên đề: tâm sai và đường chuẩn của ba đường conic ---------- */
sim('tam-sai-ba-duong-conic', 'Chuyên đề học tập', '🌀', 'Tâm sai: một họ ba đường conic', 'Cố định tiêu điểm F và đường chuẩn Δ, chỉ đổi tỉ số e giữa khoảng cách tới F và khoảng cách tới Δ: e nhỏ hơn 1 cho elip, e bằng 1 cho parabol, e lớn hơn 1 cho hypebol', E => {
  const { S, x } = E; Object.assign(S, { e: 0.6, g: 80, ms: 0 }); const F = [470, 290], UU = 44, DD = 3, P = p => [F[0] + p[0] * UU, F[1] - p[1] * UU];
  const rr = t => S.e * DD / (1 - S.e * Math.cos(t * D)), nm = () => S.e < 1 ? 'elip' : S.e === 1 ? 'parabol' : 'hypebol';
  return { tt: () => `Tỉ số MF : MH = ${fm(S.e)} cho đường gì?`,
    q: () => `Cho điểm F và đường thẳng Δ cách F ${DD} đơn vị. Xét các điểm M sao cho tỉ số giữa MF và khoảng cách MH từ M đến Δ luôn bằng e = ${fm(S.e)}. <b>Dự đoán: M vạch nên đường gì? Khi e tăng dần qua 1, đường đó thay đổi thế nào?</b>`,
    c: () => { const r = rr(S.g), m = [r * Math.cos(S.g * D), r * Math.sin(S.g * D)]; return `Tại vị trí đang xét: MF ≈ ${fm(Math.abs(r), 2)}, MH ≈ ${fm(Math.abs(m[0] + DD), 2)}, tỉ số = <b>${fm(S.e)}</b> ở mọi điểm của đường cong. Số e gọi là <b>tâm sai</b>, Δ là <b>đường chuẩn</b>. Với e = ${fm(S.e)} ${S.e < 1 ? '&lt; 1' : S.e === 1 ? '= 1' : '&gt; 1'} ta được <b>${nm()}</b>. e &lt; 1: elip (đường khép kín, e càng gần 0 càng tròn); e = 1: parabol; e &gt; 1: hypebol (hai nhánh). Ba đường conic là một họ, chỉ khác nhau ở tâm sai; chúng cũng là các giao tuyến của một mặt phẳng với mặt nón. Với elip và hypebol: e = c/a.`; },
    btns: () => [[S.ms ? '🙈 Ẩn số đo' : '📏 Đo MF và MH', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl('Tâm sai e', 0.4, 2, 0.1, 'e', v => fm(v)), E.sl('Di chuyển M', 20, 340, 5, 'g', () => '')],
    top: () => `e = ${fm(S.e)} · ` + (S.ms || S.show ? nm() : 'đường gì?'),
    draw() { const ms = S.ms || S.show; x.save(); x.beginPath(); x.rect(40, 30, 820, 520); x.clip(); sg(x, P([-9, 0]), P([9, 0]), C.grid, 3); sg(x, P([-DD, -6]), P([-DD, 6]), C.p, 4, [12, 8]);
      x.beginPath(); let pen = false; for (let t = 0; t <= 360; t += 1) { const r = rr(t); if (!isFinite(r) || Math.abs(r) > 40) { pen = false; continue; } const q = P([r * Math.cos(t * D), r * Math.sin(t * D)]); if (pen && Math.sign(r) === Math.sign(rr(t - 1))) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); pen = true; } x.strokeStyle = C.y; x.lineWidth = 6; x.stroke();
      const r = rr(S.g), m = [r * Math.cos(S.g * D), r * Math.sin(S.g * D)], Mp = P(m), H = P([-DD, m[1]]); sg(x, Mp, P([0, 0]), C.b, 5); sg(x, Mp, H, C.g, 5); dot(x, H, 8, C.g); dot(x, Mp, 10, C.r); tx(x, 'M', Mp[0] + 20, Mp[1] - 22, 28, C.r, 'center', 800); tx(x, 'H', H[0] - 22, H[1], 26, C.g, 'center', 800); x.restore();
      dot(x, F, 10, C.w); tx(x, 'F', F[0] + 6, F[1] + 30, 28, C.w, 'center', 800); tx(x, 'Δ', P([-DD, 0])[0] - 22, 60, 26, C.p, 'center', 800);
      const L = 920; tx(x, 'e = ' + fm(S.e), L, 100, 40, C.w, 'left', 800); tx(x, 'MF = ' + (ms ? fm(Math.abs(r), 2) : '?'), L, 190, 30, C.b, 'left', 800); tx(x, 'MH = ' + (ms ? fm(Math.abs(m[0] + DD), 2) : '?'), L, 234, 30, C.g, 'left', 800); tx(x, 'MF : MH = ' + (ms ? fm(S.e) : '?'), L, 296, 32, C.r, 'left', 800);
      if (ms) tx(x, nm().toUpperCase(), L, 380, 40, C.y, 'left', 800); },
    p: 'Cho điểm F, đường thẳng Δ không qua F và số e > 0. Tập hợp các điểm M có MF/d(M, Δ) = e là một đường conic: elip nếu e < 1, parabol nếu e = 1, hypebol nếu e > 1. Nội dung này thuộc chuyên đề học tập Toán 10.',
    ans: 'e = 0,6: elip. e = 1: parabol. e = 1,5: hypebol.' };
});
})();
