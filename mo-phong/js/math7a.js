/* Toán 7 – hình học phẳng: góc, đường thẳng song song, tam giác bằng nhau, quan hệ trong tam giác, các đường đồng quy */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp } = Lab.u, { tx } = Lab.k6, { C, fm, pg, sg, dot, mkSim, ang, arc, vlab, len, mix, cen, ease } = Lab.km, { circ, rmark, mid } = Lab.km9.geo;
const GR7 = 'Toán 7 · ', sim = mkSim(GR7), D2R = Math.PI / 180, sm = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
Lab.km7 = { GR7, sim, sm };
const L1 = 'Góc và đường thẳng song song', L2 = 'Tam giác bằng nhau', L3 = 'Quan hệ giữa các yếu tố trong tam giác', L4 = 'Các đường đồng quy trong tam giác';
const FY = 'rgba(255,216,74,.35)', FB = 'rgba(111,182,255,.35)', FG = 'rgba(95,208,138,.40)', FR = 'rgba(255,122,106,.30)';
const add = (p, d, k = 1) => [p[0] + d[0] * k, p[1] + d[1] * k], dir = g => [Math.cos(g * D2R), -Math.sin(g * D2R)];
const bis = (p, d1, d2, r) => { const s = [d1[0] + d2[0], d1[1] + d2[1]], l = Math.hypot(s[0], s[1]) || 1; return [p[0] + s[0] / l * r, p[1] + s[1] / l * r]; };
const lint = (p1, p2, p3, p4) => { const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [p4[0] - p3[0], p4[1] - p3[1]], k = d1[0] * d2[1] - d1[1] * d2[0], t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / k; return [p1[0] + d1[0] * t, p1[1] + d1[1] * t]; };
const parc = (x, o, r, g1, g2, col, lw = 4, dash) => { x.save(); if (dash) x.setLineDash(dash); x.beginPath(); x.arc(o[0], o[1], r, -g2 * D2R, -g1 * D2R); x.strokeStyle = col; x.lineWidth = lw; x.stroke(); x.restore(); };

/* ---------- Hai đường thẳng cắt nhau: góc đối đỉnh, góc kề bù ---------- */
sim('goc-doi-dinh-ke-bu', L1, '✖️', 'Góc đối đỉnh, góc kề bù', 'Hai đường thẳng cắt nhau tạo thành bốn góc: biết một góc thì tính được cả ba góc còn lại nhờ quan hệ đối đỉnh và kề bù', E => {
  const { S, x } = E; Object.assign(S, { a: 50, ms: 0 }); const O = [470, 300], pd = (g, r) => add(O, dir(g), r), v = () => [S.a, 180 - S.a, S.a, 180 - S.a], SUBS = '₁₂₃₄';
  return { tt: 'Biết một góc, tìm ba góc còn lại',
    q: () => `Hai đường thẳng xx′ và yy′ cắt nhau tại O tạo thành bốn góc. Biết góc O₁ = ${S.a}°. <b>Dự đoán: ba góc còn lại bằng bao nhiêu độ? Những góc nào bằng nhau, vì sao?</b>`,
    c: () => `O₁ và O₂ <b>kề bù</b> (chung một cạnh, hai cạnh còn lại là hai tia đối nhau) nên O₂ = 180° − ${S.a}° = <b>${180 - S.a}°</b>. O₃ cũng kề bù với O₂ nên O₃ = 180° − ${180 - S.a}° = <b>${S.a}°</b> = O₁. Hai góc O₁ và O₃ là hai góc <b>đối đỉnh</b>: mỗi cạnh của góc này là tia đối của một cạnh góc kia. <b>Hai góc đối đỉnh thì bằng nhau</b>; tương tự O₄ = O₂ = ${180 - S.a}°.`,
    btns: () => [[S.ms ? '🙈 Ẩn số đo' : '📐 Đo bốn góc', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl('Góc O₁', 20, 160, 5, 'a', v => v + '°')],
    top: () => `O₁ = ${S.a}°` + (S.ms || S.show ? ` · O₂ = ${180 - S.a}° · O₃ = ${S.a}° · O₄ = ${180 - S.a}°` : ' · O₂, O₃, O₄ = ?'),
    draw() { const a = S.a, on = S.ms || S.show;
      arc(x, O, pd(0, 1), pd(a, 1), 74, C.y, FY); arc(x, O, pd(a, 1), pd(180, 1), 54, C.b, FB); arc(x, O, pd(180, 1), pd(180 + a, 1), 74, C.y, FY); arc(x, O, pd(180 + a, 1), pd(360, 1), 54, C.b, FB);
      sg(x, pd(180, 400), pd(0, 400), C.w, 5); sg(x, pd(a + 180, 240), pd(a, 240), C.w, 5); dot(x, O, 8, C.w);
      tx(x, 'x', pd(0, 400)[0] + 20, O[1] - 22, 30, C.w, 'center', 700); tx(x, 'x′', pd(180, 400)[0] - 20, O[1] - 22, 30, C.w, 'center', 700); const py = pd(a, 266), py2 = pd(a + 180, 266); tx(x, 'y', py[0], py[1], 30, C.w, 'center', 700); tx(x, 'y′', py2[0], py2[1], 30, C.w, 'center', 700);
      [a / 2, 90 + a / 2, 180 + a / 2, 270 + a / 2].forEach((g, i) => { const p = pd(g, 112); tx(x, String(i + 1), p[0], p[1], 28, i % 2 ? C.b : C.y, 'center', 800); });
      const L = 960; v().forEach((d, i) => tx(x, `Góc O${SUBS[i]} = ${!i || on ? d + '°' : '?'}`, L, 170 + i * 56, 32, i % 2 ? C.b : C.y, 'left', 800)); if (S.show) { tx(x, 'O₁ = O₃ (đối đỉnh)', L, 420, 26, C.w, 'left'); tx(x, 'O₁ + O₂ = 180° (kề bù)', L, 460, 26, C.w, 'left'); } },
    p: 'Hai góc kề bù có tổng số đo bằng 180°. Hai góc đối đỉnh thì bằng nhau. Nhờ vậy, khi hai đường thẳng cắt nhau, chỉ cần biết một góc là tính được ba góc còn lại.',
    ans: 'O₁ = 50° thì O₂ = 130°, O₃ = 50°, O₄ = 130°.<br>Khi O₁ = 90° thì cả bốn góc đều vuông: hai đường thẳng vuông góc.' };
});

/* ---------- Một đường thẳng cắt hai đường thẳng: so le trong, đồng vị ---------- */
sim('hai-duong-thang-song-song', L1, '🛤️', 'Hai đường thẳng song song', 'Đường thẳng c cắt hai đường thẳng a và b: xoay b để thấy hai góc so le trong (hoặc đồng vị) bằng nhau đúng lúc a song song với b', E => {
  const { S, x } = E; Object.assign(S, { k: 0, t: 15, c: 60, ms: 0 }); const A = [560, 170], NM = ['so le trong', 'đồng vị', 'trong cùng phía'];
  const va = () => S.k === 2 ? 180 - S.c : S.c, vb = () => S.c - S.t;
  return { tt: () => 'Khi nào a song song với b? Xét cặp góc ' + NM[S.k],
    chips: () => NM.map((n, i) => [n[0].toUpperCase() + n.slice(1), () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Đường thẳng c cắt a tại A và cắt b tại B, tạo thành cặp góc <b>${NM[S.k]}</b> (tô màu). Góc ở A bằng ${va()}°. Xoay đường thẳng b quanh B. <b>Dự đoán: khi a song song với b, góc ở B bằng bao nhiêu? Ngược lại, nếu ${S.k === 2 ? 'hai góc có tổng 180°' : 'hai góc bằng nhau'} thì a và b có song song không?</b>`,
    c: () => (S.k === 2 ? `Hai góc trong cùng phía hiện có tổng ${va()}° + ${vb()}° = <b>${va() + vb()}°</b>. Chỉ khi a ∥ b thì tổng này đúng bằng <b>180°</b> (hai góc bù nhau).` : `Hiện góc ở A là ${va()}°, góc ở B là ${vb()}°: ${S.t ? 'chúng <b>khác nhau</b> và a, b không song song (kéo dài sẽ cắt nhau)' : 'chúng <b>bằng nhau</b> và a ∥ b'}. <b>Dấu hiệu nhận biết:</b> nếu c cắt a, b tạo thành một cặp góc ${NM[S.k]} bằng nhau thì a ∥ b. <b>Tính chất:</b> ngược lại, nếu a ∥ b thì các cặp góc so le trong bằng nhau, các cặp góc đồng vị bằng nhau.`) + ' Vì vậy muốn kiểm tra hai đường thẳng có song song không, chỉ cần đo hai góc.',
    btns: () => [[S.ms ? '🙈 Ẩn số đo góc ở B' : '📐 Đo góc ở B', () => { S.ms = 1 - S.ms; }, 'pri'], ['∥ Đặt b song song với a', () => { S.t = 0; }]],
    extra: () => [E.sl('Xoay đường thẳng b', -20, 20, 5, 't', v => (v > 0 ? '+' : '') + v + '°'), E.sl('Độ nghiêng của c', 40, 140, 5, 'c', v => v + '°')],
    top: () => (S.t ? 'a và b không song song' : 'a ∥ b') + ` · góc ở A: ${va()}° · góc ở B: ${S.ms || S.show ? vb() + '°' : '?'}`,
    draw() { const B = [560 - 240 / Math.tan(S.c * D2R), 410], cu = dir(S.c), cd = [-cu[0], -cu[1]], bR = dir(S.t), aR = [1, 0], aL = [-1, 0], on = S.ms || S.show, yb = X => B[1] - Math.tan(S.t * D2R) * (X - B[0]);
      const dA = S.k === 0 ? [aL, cd] : S.k === 1 ? [aR, cu] : [aR, cd], dB = [bR, cu];
      arc(x, A, add(A, dA[0]), add(A, dA[1]), 62, C.y, FY); arc(x, B, add(B, dB[0]), add(B, dB[1]), 62, C.g, FG);
      sg(x, [60, A[1]], [940, A[1]], C.w, 5); sg(x, [60, yb(60)], [940, yb(940)], S.t ? C.o : C.w, 5); sg(x, add(A, cu, 110), add(B, cd, 110), C.b, 5); dot(x, A, 8, C.w); dot(x, B, 8, C.w);
      tx(x, 'a', 80, A[1] - 26, 30, C.w, 'center', 700); tx(x, 'b', 80, yb(80) - 26, 30, S.t ? C.o : C.w, 'center', 700); const pc = add(A, cu, 136); tx(x, 'c', pc[0], pc[1], 30, C.b, 'center', 700);
      const la = bis(A, dA[0], dA[1], 104), lb = bis(B, dB[0], dB[1], 104); tx(x, va() + '°', la[0], la[1], 28, C.y, 'center', 800); tx(x, on ? vb() + '°' : '?', lb[0], lb[1], 28, C.g, 'center', 800);
      tx(x, 'A', A[0] + (S.c < 90 ? -28 : 28), A[1] - 26, 28, C.w, 'center', 700); tx(x, 'B', B[0] + (S.c < 90 ? -30 : 30), B[1] + 30, 28, C.w, 'center', 700);
      const L = 980; tx(x, 'Cặp góc ' + NM[S.k], L, 150, 28, C.w, 'left', 700); tx(x, 'Góc ở A: ' + va() + '°', L, 210, 30, C.y, 'left', 800); tx(x, 'Góc ở B: ' + (on ? vb() + '°' : '?'), L, 256, 30, C.g, 'left', 800);
      if (on) { const ok = !S.t; tx(x, ok ? '✔ a ∥ b' : '✘ a không song song b', L, 330, 30, ok ? C.g : C.o, 'left', 800); if (S.k === 2) tx(x, 'Tổng hai góc: ' + (va() + vb()) + '°', L, 376, 28, C.w, 'left'); } },
    p: 'Dấu hiệu nhận biết hai đường thẳng song song: một đường thẳng cắt hai đường thẳng tạo thành một cặp góc so le trong bằng nhau, hoặc một cặp góc đồng vị bằng nhau. Qua một điểm ở ngoài một đường thẳng chỉ có một đường thẳng song song với đường thẳng đó (tiên đề Euclid).',
    ans: 'Khi a ∥ b: hai góc so le trong bằng nhau, hai góc đồng vị bằng nhau, hai góc trong cùng phía bù nhau.<br>Ví dụ c nghiêng 60°: so le trong 60° và 60°; trong cùng phía 120° và 60°.' };
});

/* ---------- Tổng ba góc của tam giác: ghép ba góc lại thành góc bẹt ---------- */
sim('tong-ba-goc-tam-giac', L2, '📐', 'Tổng ba góc của tam giác', 'Cắt hai góc ở đáy của tam giác rồi ghép lên đỉnh: ba góc xếp kín một góc bẹt, nên tổng ba góc luôn bằng 180°', E => {
  const { S, x } = E, A = { t: 0, to: 0 }; Object.assign(S, { ax: 400, ms: 0 }); const B = [170, 470], Cc = [770, 470];
  const wedge = (p, d1, d2, g, r, col, fill) => { const R = d => { const c = Math.cos(g * D2R), s = Math.sin(g * D2R); return [d[0] * c - d[1] * s, d[0] * s + d[1] * c]; }; arc(x, p, add(p, R(d1), 10), add(p, R(d2), 10), r, col, fill); };
  const un = (p, q) => { const l = len(p, q) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
  return { tt: 'Ba góc của một tam giác cộng lại bằng bao nhiêu?',
    q: () => 'Cho tam giác ABC bất kì. <b>Dự đoán: nếu cắt góc B và góc C rồi ghép lên đỉnh A, sát hai bên góc A, thì ba góc tạo thành hình gì? Kéo đỉnh A sang chỗ khác thì kết quả có thay đổi không?</b>',
    c: () => { const Ap = [S.ax, 150], a = Math.round(ang(Ap, B, Cc)), b = Math.round(ang(B, Ap, Cc)); return `Ba góc ghép lại vừa kín <b>một góc bẹt</b>, hai cạnh ngoài cùng nằm trên một đường thẳng đi qua A và song song với BC. Vậy <b>A + B + C = 180°</b> (ở đây ${a}° + ${b}° + ${180 - a - b}° = 180°), đúng với mọi tam giác. Giải thích: kẻ qua A đường thẳng song song với BC, góc B và góc C lần lượt bằng hai góc so le trong ở đỉnh A.`; },
    btns: () => [[A.to ? '↺ Trả hai góc về chỗ cũ' : '✂ Ghép góc B và C lên đỉnh A', () => { A.to = 1 - A.to; }, 'pri'], [S.ms ? '🙈 Ẩn số đo' : '📐 Đo ba góc', () => { S.ms = 1 - S.ms; }]],
    extra: () => [E.sl('Di chuyển đỉnh A', 200, 740, 10, 'ax', () => '')],
    top: () => A.t >= 1 ? 'Ba góc ghép thành một góc bẹt' + (S.show ? ': A + B + C = 180°' : '') : 'Tam giác ABC',
    tick(dt) { const m = ease(A, 't', A.to, dt, 0.7); if (!m && A._p !== A.t) { A._p = A.t; E.paint(); } return m; },
    draw() { const Ap = [S.ax, 150], t = sm(A.t), g = 180 * t, on = S.ms || S.show, c = cen([Ap, B, Cc]), a = Math.round(ang(Ap, B, Cc)), b = Math.round(ang(B, Ap, Cc)), vals = [a, b, 180 - a - b];
      pg(x, [Ap, B, Cc], 'rgba(255,255,255,.06)', C.w, 5); if (t > 0) { x.save(); x.globalAlpha = t; sg(x, [Ap[0] - 330, Ap[1]], [Ap[0] + 330, Ap[1]], C.d, 3, [10, 8]); x.restore(); }
      wedge(Ap, un(Ap, B), un(Ap, Cc), 0, 78, C.y, FY); if (t > 0) { wedge(B, [1, 0], un(B, Ap), 0, 78, C.d, null); wedge(Cc, [-1, 0], un(Cc, Ap), 0, 78, C.d, null); }
      wedge(mix(B, Ap, t), [1, 0], un(B, Ap), g, 78, C.b, FB); wedge(mix(Cc, Ap, t), [-1, 0], un(Cc, Ap), g, 78, C.g, FG);
      vlab(x, 'A', Ap, c, C.w, 40); vlab(x, 'B', B, c); vlab(x, 'C', Cc, c);
      const L = 980; ['A', 'B', 'C'].forEach((n, i) => tx(x, `Góc ${n} = ${on ? vals[i] + '°' : '?'}`, L, 170 + i * 52, 30, [C.y, C.b, C.g][i], 'left', 800)); if (S.show) tx(x, 'A + B + C = 180°', L, 356, 34, C.w, 'left', 800); else if (on) tx(x, 'Tổng = ?', L, 356, 30, C.w, 'left', 800); },
    p: 'Tổng ba góc của một tam giác bằng 180°. Hệ quả: trong tam giác vuông hai góc nhọn phụ nhau; góc ngoài của tam giác bằng tổng hai góc trong không kề với nó.',
    ans: 'Tam giác có hai góc 60° và 70° thì góc thứ ba bằng 180° − 60° − 70° = 50°.<br>Tam giác vuông có một góc nhọn 35° thì góc nhọn kia bằng 55°.' };
});

/* ---------- Biết những yếu tố nào thì vẽ được đúng một tam giác ---------- */
sim('dung-tam-giac', L2, '✏️', 'Vẽ tam giác khi biết ba yếu tố', 'Vẽ tam giác bằng thước, compa, thước đo góc khi biết ba cạnh, hai cạnh và góc xen giữa, một cạnh và hai góc kề; và một trường hợp vẽ ra được hai tam giác khác nhau', E => {
  const { S, x } = E; Object.assign(S, { k: 0, st: 0 }); const U = 56, B = [250, 450], Cc = [642, 450], rayB = g => add(B, dir(g), 480);
  const CS = [{ n: 'Cạnh – cạnh – cạnh', gv: ['BC = 7 cm', 'AB = 5 cm', 'AC = 6 cm'], de: 'BC = 7 cm, AB = 5 cm, AC = 6 cm', sp: ['Vẽ đoạn thẳng BC = 7 cm', 'Vẽ cung tròn tâm B bán kính 5 cm', 'Vẽ cung tròn tâm C bán kính 6 cm; hai cung cắt nhau tại A'], co: 'Hai cung tròn chỉ cắt nhau tại một điểm ở mỗi phía của BC (điểm phía dưới cho tam giác lật ngược, vẫn bằng tam giác phía trên). Ai vẽ cũng ra cùng một tam giác: <b>ba cạnh xác định một tam giác</b>. Đó là trường hợp bằng nhau <b>cạnh – cạnh – cạnh</b>.' },
    { n: 'Cạnh – góc – cạnh', gv: ['BC = 7 cm', 'Góc B = 60°', 'AB = 5 cm'], de: 'BC = 7 cm, góc B = 60°, AB = 5 cm', sp: ['Vẽ đoạn thẳng BC = 7 cm', 'Vẽ tia Bx tạo với BC góc 60°', 'Trên tia Bx lấy A sao cho BA = 5 cm; nối A với C'], co: 'Tia Bx chỉ có một vị trí, điểm A trên tia cũng chỉ có một vị trí, nên đoạn AC tự xác định. <b>Hai cạnh và góc xen giữa xác định một tam giác</b>: trường hợp bằng nhau <b>cạnh – góc – cạnh</b>. Lưu ý góc phải nằm <b>xen giữa</b> hai cạnh đã biết.' },
    { n: 'Góc – cạnh – góc', gv: ['BC = 7 cm', 'Góc B = 60°', 'Góc C = 45°'], de: 'BC = 7 cm, góc B = 60°, góc C = 45°', sp: ['Vẽ đoạn thẳng BC = 7 cm', 'Vẽ tia Bx tạo với BC góc 60°', 'Vẽ tia Cy tạo với CB góc 45°; hai tia cắt nhau tại A'], co: 'Hai tia Bx và Cy chỉ cắt nhau tại một điểm A. <b>Một cạnh và hai góc kề xác định một tam giác</b>: trường hợp bằng nhau <b>góc – cạnh – góc</b>.' },
    { n: 'Góc không xen giữa', gv: ['Góc B = 40°', 'AB = 7 cm', 'AC = 5 cm'], de: 'góc B = 40°, AB = 7 cm, AC = 5 cm (góc B không xen giữa hai cạnh đã biết)', sp: ['Vẽ góc xBy bằng 40°; trên tia By lấy A sao cho BA = 7 cm', 'Vẽ cung tròn tâm A bán kính 5 cm', 'Cung tròn cắt tia Bx tại hai điểm C₁ và C₂'], co: 'Cung tròn cắt tia Bx tại <b>hai điểm</b>, nên vẽ được <b>hai tam giác khác nhau</b> ABC₁ và ABC₂ cùng thoả mãn đề bài. Hai cạnh và một góc <b>không xen giữa</b> chưa đủ để kết luận hai tam giác bằng nhau: không có trường hợp "cạnh – cạnh – góc".' }];
  const c = () => CS[S.k];
  return { tt: () => 'Cả lớp cùng vẽ, các tam giác có bằng nhau không? ' + c().n,
    chips: () => CS.map((q, i) => [q.n, () => { S.k = i; S.st = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Mỗi bạn vẽ một tam giác ABC biết ${c().de}. <b>Dự đoán: các tam giác mà cả lớp vẽ ra có chồng khít lên nhau được không? Có ai vẽ ra được một tam giác khác hẳn không?</b>`,
    c: () => c().co,
    btns: () => [[S.st < 3 ? '▶ Vẽ bước tiếp theo' : '✔ Đã vẽ xong', () => { if (S.st < 3) S.st++; }, 'pri'], ['↺ Vẽ lại từ đầu', () => { S.st = 0; }]],
    top: () => S.st ? `Bước ${S.st}: ${c().sp[S.st - 1]}` : 'Chưa vẽ: bấm "Vẽ bước tiếp theo"',
    draw() { const s = S.st, k = S.k, L = 960; tx(x, 'Cho biết:', L, 110, 24, C.d, 'left'); c().gv.forEach((g, i) => tx(x, g, L, 150 + i * 42, 30, C.w, 'left', 800));
      if (k < 3) { if (!s) return; sg(x, B, Cc, C.w, 6); dot(x, B, 8, C.w); dot(x, Cc, 8, C.w); tx(x, 'B', B[0] - 28, B[1] + 26, 30, C.w, 'center', 800); tx(x, 'C', Cc[0] + 28, Cc[1] + 26, 30, C.w, 'center', 800); tx(x, '7 cm', (B[0] + Cc[0]) / 2, B[1] + 32, 26, C.w); }
      if (k === 0) { const ax = (25 - 36 + 49) / 14, ay = Math.sqrt(25 - ax * ax), Ap = [B[0] + ax * U, B[1] - ay * U], gb = Math.atan2(ay, ax) / D2R, gc = Math.atan2(ay, ax - 7) / D2R;
        if (s >= 2) parc(x, B, 5 * U, gb - 28, gb + 28, C.b, 3, [10, 8]); if (s >= 3) { parc(x, Cc, 6 * U, gc - 24, gc + 24, C.g, 3, [10, 8]); sg(x, B, Ap, C.b, 6); sg(x, Cc, Ap, C.g, 6); dot(x, Ap, 9, C.y); tx(x, 'A', Ap[0], Ap[1] - 34, 30, C.y, 'center', 800); tx(x, '5 cm', mid(B, Ap)[0] - 44, mid(B, Ap)[1], 26, C.b); tx(x, '6 cm', mid(Cc, Ap)[0] + 48, mid(Cc, Ap)[1], 26, C.g); } }
      if (k === 1 || k === 2) { if (s >= 2) { sg(x, B, rayB(60), C.b, 3, [10, 8]); arc(x, B, Cc, rayB(60), 50, C.b, FB); tx(x, '60°', B[0] + 76, B[1] - 34, 24, C.b, 'center', 700); tx(x, 'x', rayB(60)[0] + 22, rayB(60)[1], 26, C.b); }
        if (k === 1 && s >= 3) { const Ap = add(B, dir(60), 5 * U); sg(x, B, Ap, C.b, 6); sg(x, Ap, Cc, C.g, 6); dot(x, Ap, 9, C.y); tx(x, 'A', Ap[0] - 26, Ap[1] - 24, 30, C.y, 'center', 800); tx(x, '5 cm', mid(B, Ap)[0] - 46, mid(B, Ap)[1], 26, C.b); }
        if (k === 2 && s >= 3) { const e = add(Cc, dir(135), 480), Ap = lint(B, rayB(60), Cc, e); sg(x, Cc, e, C.g, 3, [10, 8]); arc(x, Cc, B, e, 50, C.g, FG); tx(x, '45°', Cc[0] - 84, Cc[1] - 26, 24, C.g, 'center', 700); tx(x, 'y', e[0] - 22, e[1], 26, C.g); sg(x, B, Ap, C.b, 6); sg(x, Cc, Ap, C.g, 6); dot(x, Ap, 9, C.y); tx(x, 'A', Ap[0] + 30, Ap[1] - 8, 30, C.y, 'center', 800); } }
      if (k === 3) { if (!s) return; const Ap = add(B, dir(40), 7 * U), hx = Ap[0], dx = Math.sqrt(25 * U * U - (B[1] - Ap[1]) ** 2), C1 = [hx - dx, B[1]], C2 = [hx + dx, B[1]];
        sg(x, B, [900, B[1]], C.w, 4); tx(x, 'x', 916, B[1], 26, C.w); sg(x, B, add(B, dir(40), 470), C.w, 3, [10, 8]); arc(x, B, [900, B[1]], Ap, 60, C.b, FB); tx(x, '40°', B[0] + 92, B[1] - 26, 24, C.b, 'center', 700); sg(x, B, Ap, C.b, 6); dot(x, B, 8, C.w); dot(x, Ap, 9, C.y); tx(x, 'B', B[0] - 28, B[1] + 26, 30, C.w, 'center', 800); tx(x, 'A', Ap[0] + 10, Ap[1] - 34, 30, C.y, 'center', 800); tx(x, '7 cm', mid(B, Ap)[0] - 40, mid(B, Ap)[1] - 26, 26, C.b);
        if (s >= 2) parc(x, Ap, 5 * U, 205, 335, C.g, 3, [10, 8]); if (s >= 3) { pg(x, [Ap, B, C1], FY, null); sg(x, Ap, C1, C.y, 6); sg(x, Ap, C2, C.o, 6); dot(x, C1, 9, C.y); dot(x, C2, 9, C.o); tx(x, 'C₁', C1[0], C1[1] + 32, 28, C.y, 'center', 800); tx(x, 'C₂', C2[0], C2[1] + 32, 28, C.o, 'center', 800); tx(x, '5 cm', mid(Ap, C2)[0] + 50, mid(Ap, C2)[1], 26, C.o); tx(x, '5 cm', mid(Ap, C1)[0] + 46, mid(Ap, C1)[1] + 24, 26, C.y); } }
      if (S.show) tx(x, k === 3 ? '✘ Có hai tam giác khác nhau' : '✔ Chỉ vẽ được một tam giác', L, 320, 28, k === 3 ? C.o : C.g, 'left', 800); },
    p: 'Ba trường hợp bằng nhau của tam giác (c.c.c, c.g.c, g.c.g) đều xuất phát từ cùng một ý: với ba yếu tố ấy, tam giác vẽ ra được chỉ có một hình dạng và kích thước.',
    ans: 'c.c.c, c.g.c, g.c.g: mọi tam giác vẽ được đều bằng nhau.<br>Hai cạnh và góc không xen giữa: có thể vẽ được hai tam giác khác nhau, nên không dùng để kết luận hai tam giác bằng nhau.' };
});

/* ---------- Hai tam giác có bằng nhau không: kéo chồng lên nhau ---------- */
sim('chong-tam-giac-bang-nhau', L2, '🧩', 'Hai tam giác có bằng nhau không?', 'Kéo tam giác vàng chồng lên tam giác xanh, xoay và lật: chồng khít được thì hai tam giác bằng nhau', E => {
  const { S, x, ctx, root } = E, B0 = [[250, 150], [130, 450], [520, 450]], HOME = [990, 300];
  const PR = [{ src: B0, k0: 1, r0: 60, f0: 0, ok: 1, how: 'xoay 300°' }, { src: B0, k0: 0.8, r0: 30, f0: 0, ok: 0, why: 'Ba góc của hai tam giác bằng nhau từng đôi một, nhưng các cạnh của tam giác vàng ngắn hơn. Ba góc bằng nhau <b>chưa đủ</b> để hai tam giác bằng nhau.' }, { src: B0, k0: 1, r0: 135, f0: 1, ok: 1, how: 'lật hình rồi xoay 135°' }, { src: [[310, 150], [130, 450], [520, 450]], k0: 1, r0: 0, f0: 0, ok: 0, why: 'Hai tam giác có một cạnh bằng nhau, nhưng các cạnh và các góc còn lại khác nhau.' }];
  Object.assign(S, { k: 0, rot: 0, fl: 0 }); let pos = HOME.slice(), drag = null, fit = false;
  const rt = (p, d) => { const f = d * D2R, c = Math.cos(f), s = Math.sin(f); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
  const base = () => { const pr = PR[S.k], c = cen(pr.src); return pr.src.map(p => rt([(p[0] - c[0]) * (pr.f0 ? -1 : 1) * pr.k0, (p[1] - c[1]) * pr.k0], pr.r0)); };
  const cur = () => base().map(p => { const q = rt([p[0] * (S.fl ? -1 : 1), p[1]], S.rot); return [q[0] + pos[0], q[1] + pos[1]]; });
  const chk = snap => { const Y = cur(), used = []; let dx = 0, dy = 0, ok = true; Y.forEach(p => { let bi = -1, bd = 26; B0.forEach((b, i) => { const d = Math.hypot(b[0] - p[0], b[1] - p[1]); if (d < bd && !used.includes(i)) { bd = d; bi = i; } }); if (bi < 0) ok = false; else { used.push(bi); dx += B0[bi][0] - p[0]; dy += B0[bi][1] - p[1]; } }); if (ok && snap) { pos[0] += dx / 3; pos[1] += dy / 3; } fit = ok; };
  const rst = () => { pos = HOME.slice(); S.rot = 0; S.fl = 0; fit = false; };
  const ray = new T.Raycaster(), ndc = new T.Vector2(), plane = new T.Plane(V(0, 0, 1), 0), hit = V();
  const at = e => { const r = ctx.dom.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, ctx.camera); if (!ray.ray.intersectPlane(plane, hit)) return null; root.worldToLocal(hit); return [(hit.x + 7) * 100, (6.45 + 2.9 - hit.y) * 100]; };
  const near = p => { const c = cen(cur()); return Math.hypot(p[0] - c[0], p[1] - c[1]) < 170; };
  const down = e => { const p = at(e); if (!p || !near(p)) return; drag = [p[0] - pos[0], p[1] - pos[1]]; ctx.controls.enabled = false; ctx.dom.style.cursor = 'grabbing'; e.preventDefault(); e.stopPropagation(); };
  const move = e => { if (!drag) { if (e.target === ctx.dom) { const p = at(e); ctx.dom.style.cursor = p && near(p) ? 'grab' : ''; } return; } const p = at(e); if (!p) return; pos = [clamp(p[0] - drag[0], 60, 1340), clamp(p[1] - drag[1], 40, 540)]; chk(false); S.d = 1; };
  const up = () => { if (!drag) return; drag = null; ctx.controls.enabled = true; ctx.dom.style.cursor = ''; chk(true); S.d = 1; };
  ctx.dom.addEventListener('pointerdown', down, true); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  const sides = t => [0, 1, 2].map(i => fm(len(t[i], t[(i + 1) % 3]) / 60, 1));
  return { tt: 'Hai tam giác này có bằng nhau không?',
    dispose() { ctx.dom.removeEventListener('pointerdown', down, true); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); ctx.controls.enabled = true; ctx.dom.style.cursor = ''; },
    chips: () => PR.map((p, i) => ['Cặp ' + (i + 1), () => { S.k = i; rst(); S.show = false; }, S.k === i ? 'on' : '']),
    q: () => 'Cho tam giác xanh và tam giác vàng. <b>Dự đoán: hai tam giác có bằng nhau không?</b> Kiểm chứng: kéo tam giác vàng chồng lên tam giác xanh, xoay (lật nếu cần). <b>Chồng khít</b> được thì hai tam giác bằng nhau.',
    c: () => { const pr = PR[S.k]; return pr.ok ? `Chồng khít được (${pr.how}), nên hai tam giác <b>bằng nhau</b>: ba cạnh tương ứng bằng nhau (${sides(B0).join(' cm, ')} cm) và ba góc tương ứng bằng nhau. Di chuyển, xoay, lật không làm thay đổi hình dạng và kích thước. Khi viết hai tam giác bằng nhau, phải viết các đỉnh <b>theo đúng thứ tự tương ứng</b>.` : `Xoay, lật thế nào cũng <b>không chồng khít</b>. ${pr.why} Hai tam giác <b>không bằng nhau</b>.`; },
    btns: () => [['🧲 Đặt chồng lên tam giác xanh', () => { pos = cen(B0).slice(); chk(true); }, 'pri'], [S.fl ? '↔ Bỏ lật' : '↔ Lật hình', () => { S.fl = 1 - S.fl; chk(true); }], ['↺ Đặt lại', rst]],
    extra: () => { chk(true); return [E.sl('Xoay tam giác vàng', 0, 355, 5, 'rot', v => v + '°')]; },
    top: () => fit ? '✔ Chồng khít: hai tam giác bằng nhau' : 'Kéo tam giác vàng chồng lên tam giác xanh',
    draw() { const Y = cur(); pg(x, B0, 'rgba(111,182,255,.45)', C.b, 6); pg(x, Y, fit ? 'rgba(95,208,138,.45)' : 'rgba(255,216,74,.3)', fit ? C.g : C.y, 6); Y.forEach(p => dot(x, p, 8, fit ? C.g : C.y)); B0.forEach(p => dot(x, p, 6, C.b));
      if (S.show) { const cb = cen(B0), cy = cen(Y), sb = sides(B0), sy = sides(Y); [0, 1, 2].forEach(i => { const m = mix(mid(B0[i], B0[(i + 1) % 3]), cb, -0.22); tx(x, sb[i], m[0], m[1], 22, C.b, 'center', 700); if (!fit) { const n = mix(mid(Y[i], Y[(i + 1) % 3]), cy, 0.3); tx(x, sy[i], n[0], n[1], 22, C.y, 'center', 700); } }); }
      tx(x, 'Tam giác xanh (cố định)', 130, 510, 24, C.b, 'left'); tx(x, `Tam giác vàng: xoay ${S.rot}°${S.fl ? ' · đã lật' : ''}`, 760, 540, 24, C.y, 'left');
      if (fit) tx(x, '✔ Chồng khít', 760, 70, 38, C.g, 'left', 800); else if (S.show && !PR[S.k].ok) tx(x, '✘ Không thể chồng khít', 760, 70, 34, C.r, 'left', 800); },
    head: 'Kiểm tra hai tam giác bằng nhau bằng cách chồng hình',
    p: 'Hai tam giác bằng nhau là hai tam giác có các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau; khi đó có thể đặt chồng khít lên nhau. Có bốn cặp: hai cặp bằng nhau và hai cặp không bằng nhau.',
    note: 'Kéo tam giác vàng bằng chuột hoặc ngón tay; nếu khó kéo thì bấm "Đặt chồng lên tam giác xanh". Khi đã gần khít, hình sẽ tự hít vào đúng vị trí.',
    ans: 'Cặp 1: bằng nhau (xoay 300°).<br>Cặp 2: không bằng nhau (ba góc bằng nhau nhưng cạnh ngắn hơn).<br>Cặp 3: bằng nhau (lật, xoay 135°).<br>Cặp 4: không bằng nhau.' };
});

/* ---------- Bất đẳng thức tam giác: ba thanh có ghép được thành tam giác không ---------- */
sim('bat-dang-thuc-tam-giac', L3, '📏', 'Ba đoạn thẳng có tạo thành tam giác?', 'Đặt một thanh làm đáy, gập hai thanh còn lại vào nhau: chỉ khi tổng hai thanh lớn hơn thanh thứ ba thì hai đầu mới chạm được nhau', E => {
  const { S, x } = E, A = { t: 0, to: 0 }; Object.assign(S, { a: 8, b: 3, c: 4 }); const U = 50, B = [200, 460]; let sig = '';
  const ok = () => S.b + S.c > S.a && Math.abs(S.b - S.c) < S.a, sync = () => { const s = [S.a, S.b, S.c].join(); if (s !== sig) { sig = s; A.t = 0; A.to = 0; } };
  const tg = () => ok() ? [Math.acos((S.c * S.c + S.a * S.a - S.b * S.b) / (2 * S.c * S.a)) / D2R, Math.acos((S.b * S.b + S.a * S.a - S.c * S.c) / (2 * S.b * S.a)) / D2R] : [S.c - S.b >= S.a ? 0 : S.b - S.c >= S.a ? 180 : 0, S.b - S.c >= S.a ? 0 : S.c - S.b >= S.a ? 180 : 0];
  return { tt: 'Ba thanh này có ghép được thành tam giác không?',
    q: () => `Có ba thanh dài ${S.a} cm, ${S.b} cm và ${S.c} cm. Đặt thanh ${S.a} cm làm đáy BC, gắn hai thanh còn lại vào hai đầu B và C rồi gập chúng vào nhau. <b>Dự đoán: hai đầu thanh có chạm được nhau để tạo thành tam giác không? Vì sao?</b>`,
    c: () => { const m = Math.max(S.a, S.b, S.c), s = S.a + S.b + S.c - m; return (ok() ? `Ghép <b>được</b> tam giác: cạnh lớn nhất là ${m} cm, nhỏ hơn tổng hai cạnh kia (${s} cm).` : `<b>Không ghép được</b>: cạnh lớn nhất là ${m} cm, ${s === m ? 'đúng bằng' : 'lớn hơn'} tổng hai cạnh kia (${s} cm), nên hai thanh ngắn ${s === m ? 'chỉ chạm nhau khi nằm bẹp trên thanh dài' : 'không với tới nhau'}.`) + ' <b>Bất đẳng thức tam giác:</b> trong một tam giác, tổng độ dài hai cạnh bất kì luôn lớn hơn cạnh còn lại. Kiểm tra nhanh: chỉ cần so cạnh lớn nhất với tổng hai cạnh kia.'; },
    btns: () => [[A.to ? '↺ Dựng hai thanh đứng lại' : '▶ Gập hai thanh vào nhau', () => { sync(); A.to = 1 - A.to; }, 'pri']],
    extra: () => [E.sl('Thanh đáy BC', 4, 10, 1, 'a', v => v + ' cm'), E.sl('Thanh gắn ở C', 2, 8, 1, 'b', v => v + ' cm'), E.sl('Thanh gắn ở B', 2, 8, 1, 'c', v => v + ' cm')],
    top: () => { sync(); return A.t >= 1 ? (ok() ? '✔ Hai đầu thanh chạm nhau: được một tam giác' : '✘ Hai đầu thanh không tạo được tam giác') : `Ba thanh: ${S.a} cm, ${S.b} cm, ${S.c} cm`; },
    tick(dt) { sync(); const m = ease(A, 't', A.to, dt, 0.6); if (!m && A._p !== A.t) { A._p = A.t; E.paint(); } return m; },
    draw() { sync(); const t = sm(A.t), Cc = [B[0] + S.a * U, B[1]], g = tg(), gb = lerp(90, g[0], t), gc = lerp(90, 180 - g[1], t), P = add(B, dir(gb), S.c * U), Q = add(Cc, dir(gc), S.b * U), done = A.t >= 1;
      if (done && ok()) pg(x, [B, Cc, P], FG, null); sg(x, B, Cc, C.b, 12); sg(x, B, P, C.g, 12); sg(x, Cc, Q, C.y, 12); dot(x, B, 10, C.w); dot(x, Cc, 10, C.w); dot(x, P, 9, C.g); dot(x, Q, 9, C.y);
      tx(x, 'B', B[0] - 30, B[1] + 28, 30, C.w, 'center', 800); tx(x, 'C', Cc[0] + 30, Cc[1] + 28, 30, C.w, 'center', 800); tx(x, S.a + ' cm', (B[0] + Cc[0]) / 2, B[1] + 40, 26, C.b, 'center', 700); if (done && ok()) tx(x, 'A', P[0], P[1] - 34, 30, C.w, 'center', 800);
      const L = 960, m = Math.max(S.a, S.b, S.c), s = S.a + S.b + S.c - m; tx(x, `Thanh xanh lá: ${S.c} cm`, L, 130, 28, C.g, 'left', 700); tx(x, `Thanh vàng: ${S.b} cm`, L, 172, 28, C.y, 'left', 700); tx(x, `Thanh đáy: ${S.a} cm`, L, 214, 28, C.b, 'left', 700);
      if (done) tx(x, ok() ? '✔ Tạo được tam giác' : '✘ Không tạo được tam giác', L, 290, 30, ok() ? C.g : C.r, 'left', 800); if (S.show) { tx(x, 'Cạnh lớn nhất: ' + m, L, 350, 28, C.w, 'left'); tx(x, `Tổng hai cạnh kia: ${s}`, L, 392, 28, C.w, 'left'); tx(x, `${m} ${m < s ? '<' : m === s ? '=' : '>'} ${s}`, L, 440, 34, m < s ? C.g : C.r, 'left', 800); } },
    p: 'Không phải ba đoạn thẳng nào cũng là ba cạnh của một tam giác. Trong một tam giác, độ dài một cạnh luôn nhỏ hơn tổng và lớn hơn hiệu độ dài hai cạnh còn lại.',
    ans: '8 cm, 3 cm, 4 cm: không được vì 3 + 4 = 7 &lt; 8.<br>8 cm, 4 cm, 4 cm: không được vì 4 + 4 = 8.<br>8 cm, 5 cm, 4 cm: được vì 5 + 4 = 9 &gt; 8.' };
});

/* ---------- Đường vuông góc và đường xiên ---------- */
sim('duong-vuong-goc-duong-xien', L3, '🏊', 'Đường vuông góc, đường xiên', 'Từ một điểm đến một đường thẳng: đường vuông góc là đường ngắn nhất; đường xiên nào có chân xa chân đường vuông góc hơn thì dài hơn', E => {
  const { S, x } = E; Object.assign(S, { m: -4, n: 7, ms: 0 }); const U = 40, Ap = [470, 120], H = [470, 440], L8 = v => Math.sqrt(64 + v * v);
  return { tt: 'Từ A đến đường thẳng d, đi đường nào ngắn nhất?',
    q: () => 'Bạn An đứng ở điểm A trên bờ sông và muốn bơi sang bờ bên kia (đường thẳng d). Kẻ AH vuông góc với d và hai đường xiên AM, AN. <b>Dự đoán: trong ba đoạn AH, AM, AN, đoạn nào ngắn nhất? Trong hai đường xiên, đoạn nào dài hơn và vì sao?</b>',
    c: () => { const am = L8(S.m), an = L8(S.n), hm = Math.abs(S.m), hn = Math.abs(S.n); return `AH = 8 m là <b>ngắn nhất</b>: trong tam giác vuông AHM, AM là cạnh huyền (đối diện với góc vuông, góc lớn nhất) nên AM &gt; AH. <b>Đường vuông góc ngắn hơn mọi đường xiên</b>; độ dài AH là khoảng cách từ A đến d. Với hai đường xiên: HM = ${hm} m, HN = ${hn} m nên ${hm === hn ? 'AM = AN' : (hm > hn ? 'AM &gt; AN' : 'AN &gt; AM')} (AM ≈ ${fm(am, 1)} m, AN ≈ ${fm(an, 1)} m): chân đường xiên càng xa H thì đường xiên càng dài.`; },
    btns: () => [[S.ms ? '🙈 Ẩn số đo' : '📏 Đo AM và AN', () => { S.ms = 1 - S.ms; }, 'pri']],
    extra: () => [E.sl('Vị trí điểm M', -10, 10, 1, 'm', v => 'HM = ' + Math.abs(v) + ' m'), E.sl('Vị trí điểm N', -10, 10, 1, 'n', v => 'HN = ' + Math.abs(v) + ' m')],
    top: () => 'AH = 8 m' + (S.ms || S.show ? ` · AM ≈ ${fm(L8(S.m), 1)} m · AN ≈ ${fm(L8(S.n), 1)} m` : ' · AM = ? · AN = ?'),
    draw() { const Mp = [H[0] + S.m * U, H[1]], Np = [H[0] + S.n * U, H[1]], on = S.ms || S.show; x.fillStyle = 'rgba(63,143,232,.22)'; x.fillRect(40, Ap[1], 880, H[1] - Ap[1]);
      sg(x, [40, H[1]], [920, H[1]], C.w, 5); sg(x, [40, Ap[1]], [920, Ap[1]], C.d, 3); tx(x, 'd', 900, H[1] + 28, 30, C.w, 'center', 700); tx(x, 'sông', 110, (Ap[1] + H[1]) / 2, 24, C.d);
      sg(x, Ap, H, C.g, 6); sg(x, Ap, Mp, C.y, 6); sg(x, Ap, Np, C.o, 6); rmark(x, H, Ap, [H[0] + 40, H[1]], 20, C.g); dot(x, Ap, 10, C.w); dot(x, H, 8, C.g); dot(x, Mp, 9, C.y); dot(x, Np, 9, C.o);
      tx(x, 'A', Ap[0], Ap[1] - 32, 30, C.w, 'center', 800); tx(x, 'H', H[0], H[1] + 30, 28, C.g, 'center', 800); tx(x, 'M', Mp[0], Mp[1] + 62, 28, C.y, 'center', 800); tx(x, 'N', Np[0], Np[1] + 62, 28, C.o, 'center', 800);
      const L = 970; tx(x, 'AH = 8 m', L, 170, 32, C.g, 'left', 800); tx(x, 'AM = ' + (on ? '≈ ' + fm(L8(S.m), 1) + ' m' : '?'), L, 226, 32, C.y, 'left', 800); tx(x, 'AN = ' + (on ? '≈ ' + fm(L8(S.n), 1) + ' m' : '?'), L, 282, 32, C.o, 'left', 800); tx(x, `HM = ${Math.abs(S.m)} m · HN = ${Math.abs(S.n)} m`, L, 350, 26, C.w, 'left'); if (S.show) tx(x, 'AH ngắn nhất', L, 410, 30, C.g, 'left', 800); },
    p: 'Trong các đường xiên và đường vuông góc kẻ từ một điểm đến một đường thẳng, đường vuông góc là đường ngắn nhất. Trong một tam giác, cạnh đối diện với góc lớn hơn thì lớn hơn.',
    ans: 'AH = 8 m. HM = 4 m thì AM ≈ 8,9 m; HN = 7 m thì AN ≈ 10,6 m. Vậy AH &lt; AM &lt; AN.<br>Khi M trùng H thì AM = AH.' };
});

/* ---------- Ba đường trung tuyến, phân giác, trung trực, đường cao đồng quy ---------- */
sim('duong-dong-quy-tam-giac', L4, '🎯', 'Các đường đồng quy trong tam giác', 'Vẽ lần lượt ba đường trung tuyến (hoặc phân giác, trung trực, đường cao) của một tam giác: đường thứ ba luôn đi qua giao điểm của hai đường đầu', E => {
  const { S, x } = E; Object.assign(S, { k: 0, ax: 380, st: 0 }); const B = [160, 480], Cc = [800, 480];
  const KS = [{ n: 'Trung tuyến', nm: 'đường trung tuyến', pt: 'G', pn: 'trọng tâm', what: 'đường trung tuyến (nối một đỉnh với trung điểm cạnh đối diện)', co: 'Ba đường trung tuyến cùng đi qua một điểm G, gọi là <b>trọng tâm</b>. Trọng tâm cách mỗi đỉnh một khoảng bằng <b>⅔ độ dài đường trung tuyến</b> đi qua đỉnh đó. Đặt tấm bìa hình tam giác lên đầu bút chì đúng tại G thì tấm bìa nằm thăng bằng.' },
    { n: 'Phân giác', nm: 'đường phân giác', pt: 'I', pn: 'điểm cách đều ba cạnh', what: 'đường phân giác (chia một góc thành hai góc bằng nhau)', co: 'Ba đường phân giác cùng đi qua một điểm I. Điểm I <b>cách đều ba cạnh</b> của tam giác, nên vẽ được đường tròn tâm I tiếp xúc với cả ba cạnh (đường tròn nằm vừa khít bên trong tam giác).' },
    { n: 'Trung trực', nm: 'đường trung trực', pt: 'O', pn: 'điểm cách đều ba đỉnh', what: 'đường trung trực (vuông góc với một cạnh tại trung điểm của cạnh đó)', co: 'Ba đường trung trực cùng đi qua một điểm O. Điểm O <b>cách đều ba đỉnh</b>: OA = OB = OC, nên vẽ được đường tròn tâm O đi qua cả ba đỉnh. Ứng dụng: tìm vị trí đặt một trạm phát sóng cách đều ba khu dân cư.' },
    { n: 'Đường cao', nm: 'đường cao', pt: 'H', pn: 'trực tâm', what: 'đường cao (kẻ từ một đỉnh, vuông góc với cạnh đối diện)', co: 'Ba đường cao cùng đi qua một điểm H, gọi là <b>trực tâm</b> của tam giác. Với tam giác nhọn, trực tâm nằm bên trong tam giác; với tam giác vuông, trực tâm trùng với đỉnh góc vuông.' }];
  const foot = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]); return [a[0] + d[0] * t, a[1] + d[1] * t]; };
  const k = () => KS[S.k];
  return { tt: () => `Ba ${k().nm} của tam giác có gì đặc biệt?`,
    chips: () => KS.map((q, i) => [q.n, () => { S.k = i; S.st = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Vẽ hai ${k().what} của tam giác ABC, chúng cắt nhau tại một điểm. <b>Dự đoán: ${k().nm} thứ ba có đi qua điểm đó không? Kéo đỉnh A sang chỗ khác thì điều đó còn đúng không?</b>`,
    c: () => k().co,
    btns: () => [[S.st < 3 ? `▶ Vẽ ${k().nm} thứ ${['nhất', 'hai', 'ba'][S.st]}` : '✔ Đã vẽ đủ ba đường', () => { if (S.st < 3) S.st++; }, 'pri'], ['↺ Xoá các đường đã vẽ', () => { S.st = 0; }]],
    extra: () => [E.sl('Di chuyển đỉnh A', 200, 760, 10, 'ax', () => '')],
    top: () => S.st >= 3 ? `Ba ${k().nm} cùng đi qua điểm ${k().pt}` + (S.show ? ` (${k().pn})` : '') : `Đã vẽ ${S.st}/3 ${k().nm}`,
    draw() { const Ap = [S.ax, 140], Vt = [Ap, B, Cc], c = cen(Vt), a = len(B, Cc), b = len(Cc, Ap), cc = len(Ap, B), CL = [C.y, C.b, C.g]; let P;
      pg(x, Vt, 'rgba(255,255,255,.06)', C.w, 5);
      if (S.k === 0) { P = c; Vt.forEach((v, i) => { if (i >= S.st) return; const m = mid(Vt[(i + 1) % 3], Vt[(i + 2) % 3]); sg(x, v, m, CL[i], 4); dot(x, m, 7, CL[i]); }); }
      if (S.k === 1) { P = [(a * Ap[0] + b * B[0] + cc * Cc[0]) / (a + b + cc), (a * Ap[1] + b * B[1] + cc * Cc[1]) / (a + b + cc)]; Vt.forEach((v, i) => { if (i >= S.st) return; const e = lint(v, P, Vt[(i + 1) % 3], Vt[(i + 2) % 3]); sg(x, v, e, CL[i], 4); arc(x, v, Vt[(i + 1) % 3], P, 46, CL[i]); arc(x, v, P, Vt[(i + 2) % 3], 54, CL[i]); }); if (S.show && S.st >= 3) { circ(x, P, B[1] - P[1], C.r, 4); Vt.forEach((v, i) => { const f = foot(P, Vt[(i + 1) % 3], Vt[(i + 2) % 3]); sg(x, P, f, C.r, 3, [8, 6]); }); } }
      if (S.k === 2) { P = lint(mid(B, Cc), add(mid(B, Cc), [0, -1]), mid(Ap, B), add(mid(Ap, B), [Ap[1] - B[1], B[0] - Ap[0]])); [[B, Cc], [Cc, Ap], [Ap, B]].forEach((s, i) => { if (i >= S.st) return; const m = mid(s[0], s[1]), l = len(m, P) || 1, u = [(P[0] - m[0]) / l, (P[1] - m[1]) / l]; sg(x, add(m, u, -50), add(P, u, 60), CL[i], 4); rmark(x, m, s[1], add(m, u, 30), 18, CL[i]); dot(x, m, 7, CL[i]); }); if (S.show && S.st >= 3) { circ(x, P, len(P, Ap), C.r, 4); Vt.forEach(v => sg(x, P, v, C.r, 3, [8, 6])); } }
      if (S.k === 3) { const fA = foot(Ap, B, Cc), fB = foot(B, Cc, Ap); P = lint(Ap, fA, B, fB); Vt.forEach((v, i) => { if (i >= S.st) return; const p1 = Vt[(i + 1) % 3], p2 = Vt[(i + 2) % 3], f = foot(v, p1, p2); sg(x, v, f, CL[i], 4); rmark(x, f, v, p2, 18, CL[i]); dot(x, f, 7, CL[i]); }); }
      if (S.st >= 2) { dot(x, P, 11, C.r); tx(x, S.st >= 3 ? k().pt : '?', P[0] + 26, P[1] - 22, 30, C.r, 'center', 800); }
      vlab(x, 'A', Ap, c, C.w, 38); vlab(x, 'B', B, c); vlab(x, 'C', Cc, c);
      const L = 970; tx(x, 'Ba ' + k().nm, L, 150, 30, C.w, 'left', 800); tx(x, `Đã vẽ: ${S.st}/3`, L, 196, 26, C.d, 'left');
      if (S.st >= 3) tx(x, '✔ Cùng đi qua một điểm', L, 260, 28, C.g, 'left', 800); if (S.show && S.st >= 3) { tx(x, k().pt + ': ' + k().pn, L, 306, 28, C.r, 'left', 800); if (S.k === 0) { const m = mid(B, Cc); tx(x, `AG = ${fm(len(Ap, P) / 50, 1)} · AM = ${fm(len(Ap, m) / 50, 1)}`, L, 356, 26, C.w, 'left'); tx(x, 'AG = ⅔ AM', L, 398, 30, C.y, 'left', 800); tx(x, 'M', m[0], m[1] + 28, 26, C.y, 'center', 700); } if (S.k === 2) tx(x, 'OA = OB = OC', L, 356, 30, C.y, 'left', 800); if (S.k === 1) tx(x, 'I cách đều ba cạnh', L, 356, 28, C.y, 'left', 800); } },
    p: 'Trong một tam giác, ba đường trung tuyến đồng quy tại trọng tâm; ba đường phân giác đồng quy tại điểm cách đều ba cạnh; ba đường trung trực đồng quy tại điểm cách đều ba đỉnh; ba đường cao đồng quy tại trực tâm.',
    note: 'Kéo thanh "Di chuyển đỉnh A" để đổi hình dạng tam giác: ba đường vẫn luôn đồng quy.',
    ans: 'Trung tuyến → trọng tâm G (AG = ⅔ AM).<br>Phân giác → điểm I cách đều ba cạnh.<br>Trung trực → điểm O cách đều ba đỉnh.<br>Đường cao → trực tâm H.' };
});
})();
