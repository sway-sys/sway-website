/* Toán 7 – dựng tia phân giác bằng thước và compa; hoạt động trải nghiệm tài chính: thuế và lãi ngân hàng */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, sg, dot, rc, arc } = Lab.km, { sim } = Lab.km7, D2R = Math.PI / 180;

/* ---------- Vẽ tia phân giác bằng thước và compa ---------- */
sim('ve-tia-phan-giac-compa', 'Góc và đường thẳng song song', '🧭', 'Vẽ tia phân giác bằng compa', 'Ba lần quay compa với cùng một độ mở rồi kẻ một nét thước: từng bước dựng tia phân giác của góc xOy, sau đó đo lại để kiểm tra hai góc bằng nhau', E => {
  const { S, x } = E; Object.assign(S, { a: 70, st: 0, ms: 0 }); const O = [180, 470], R = 220, P = (g, r) => [O[0] + r * Math.cos(g * D2R), O[1] - r * Math.sin(g * D2R)];
  const circ = (c, r, a0, a1, col) => { x.save(); x.beginPath(); x.arc(c[0], c[1], r, a0, a1); x.strokeStyle = col; x.lineWidth = 4; x.stroke(); x.restore(); };
  return { tt: 'Không có thước đo góc, làm sao chia đôi một góc?',
    q: () => `Cho góc xOy bằng ${S.a}° vẽ trên giấy, chỉ có compa và thước thẳng không chia vạch. <b>Dự đoán: cần quay compa mấy lần, đặt đầu nhọn ở những điểm nào để tìm được một điểm nằm trên tia phân giác?</b>`,
    c: () => `Bước 1: quay cung tâm O cắt Ox tại A, cắt Oy tại B, nên OA = OB. Bước 2 và 3: giữ nguyên độ mở, quay cung tâm A và cung tâm B, hai cung cắt nhau tại M, nên AM = BM. Bước 4: kẻ tia OM. Hai tam giác OAM và OBM có OA = OB, AM = BM, OM chung nên bằng nhau (<b>cạnh – cạnh – cạnh</b>); suy ra góc AOM = góc BOM = ${S.a}° : 2 = <b>${fm(S.a / 2)}°</b>. Vậy OM là tia phân giác của góc xOy. Cách dựng không cần đo góc và đúng với mọi góc.`,
    btns: () => [[['▶ Quay cung tâm O', '▶ Quay cung tâm A', '▶ Quay cung tâm B', '▶ Kẻ tia OM', '✔ Đã dựng xong'][S.st], () => { if (S.st < 4) S.st++; }, 'pri'], [S.ms ? '🙈 Ẩn số đo' : '📐 Đo hai góc kiểm tra', () => { S.ms = 1 - S.ms; }], ['↺ Dựng lại từ đầu', () => { S.st = 0; S.ms = 0; }]],
    extra: () => [E.sl('Góc xOy', 40, 140, 10, 'a', v => v + '°')],
    top: () => { const s = S.show ? 4 : S.st; return `Góc xOy = ${S.a}° · bước ${s}/4` + (s >= 4 && (S.ms || S.show) ? ` · hai góc đều bằng ${fm(S.a / 2)}°` : ''); },
    draw() { const a = S.a, s = S.show ? 4 : S.st, A = P(0, R), B = P(a, R), t = 2 * R * Math.cos(a / 2 * D2R), M = P(a / 2, t), ms = (S.ms || S.show) && s >= 4;
      if (ms) { arc(x, O, P(0, 10), P(a / 2, 10), 96, C.y, 'rgba(255,216,74,.40)'); arc(x, O, P(a / 2, 10), P(a, 10), 76, C.b, 'rgba(111,182,255,.40)'); }
      sg(x, O, P(0, 620), C.w, 5); sg(x, O, P(a, 430), C.w, 5); dot(x, O, 8, C.w); tx(x, 'O', O[0] - 26, O[1] + 22, 30, C.w, 'center', 800); tx(x, 'x', P(0, 644)[0], O[1], 28, C.w, 'center', 700); const py = P(a, 454); tx(x, 'y', py[0], py[1], 28, C.w, 'center', 700);
      if (s >= 1) { circ(O, R, (-a - 8) * D2R, 8 * D2R, C.o); dot(x, A, 8, C.o); dot(x, B, 8, C.o); tx(x, 'A', A[0] + 8, A[1] + 30, 28, C.o, 'center', 800); const lb = P(a + 9, R + 30); tx(x, 'B', lb[0], lb[1], 28, C.o, 'center', 800); }
      const ca = Math.atan2(M[1] - A[1], M[0] - A[0]), cb = Math.atan2(M[1] - B[1], M[0] - B[0]); if (s >= 2) circ(A, R, ca - 0.3, ca + 0.3, C.p); if (s >= 3) { circ(B, R, cb - 0.3, cb + 0.3, C.p); dot(x, M, 8, C.g); tx(x, 'M', M[0] + 28, M[1] - 20, 28, C.g, 'center', 800); }
      if (s >= 4) { const e = P(a / 2, Math.max(t + 90, 430)); sg(x, O, e, C.g, 5); }
      if (ms) { const l1 = P(a / 4, 134), l2 = P(a * 3 / 4, 114); tx(x, fm(a / 2) + '°', l1[0], l1[1], 24, C.y, 'center', 800); tx(x, fm(a / 2) + '°', l2[0], l2[1], 24, C.b, 'center', 800); }
      const L = 980, ST = ['Cung tâm O: OA = OB', 'Cung tâm A, cùng độ mở', 'Cung tâm B: AM = BM', 'Kẻ tia OM']; ST.forEach((v, i) => { if (s > i) tx(x, (i + 1) + '. ' + v, L, 130 + i * 52, 26, [C.o, C.p, C.p, C.g][i], 'left', 700); }); if (ms) tx(x, '✔ Hai góc bằng nhau', L, 370, 30, C.g, 'left', 800); },
    p: 'Cách vẽ tia phân giác của góc xOy bằng thước và compa: vẽ cung tròn tâm O cắt hai cạnh tại A và B; vẽ hai cung tròn tâm A và tâm B cùng bán kính, cắt nhau tại M nằm trong góc; vẽ tia OM.',
    ans: 'Tam giác OAM = tam giác OBM (c.c.c) nên góc AOM = góc BOM; OM là tia phân giác.' };
});

/* ---------- Trải nghiệm tài chính: thuế giá trị gia tăng và lãi tiết kiệm ---------- */
sim('thue-va-lai-ngan-hang', 'Số hữu tỉ – Số thực', '🏦', 'Thuế và lãi ngân hàng', 'Hai tình huống tài chính dùng cùng một phép tính phần trăm: thuế giá trị gia tăng cộng vào giá hàng, và tiền lãi cộng vào tiền gửi sau một năm', E => {
  const { S, x } = E; Object.assign(S, { k: 0, g: 300, v: 10, m: 5, r: 5 });
  const cur = () => S.k ? { base: S.m * 1000, pc: S.r, n1: 'Tiền gửi', n2: 'Tiền lãi 1 năm', n3: 'Nhận về', u: v => fm(v / 1000, 3) + ' triệu' } : { base: S.g, pc: S.v, n1: 'Giá chưa thuế', n2: 'Thuế', n3: 'Phải trả', u: v => fm(v, 1) + ' nghìn' };
  return { tt: () => S.k ? `Gửi ${S.m} triệu, lãi ${S.r}%/năm: sau 1 năm nhận bao nhiêu?` : `Món hàng ${S.g} nghìn, thuế ${S.v}%: phải trả bao nhiêu?`,
    chips: () => ['Thuế giá trị gia tăng', 'Gửi tiết kiệm'].map((n, i) => [n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => S.k ? `Mẹ gửi tiết kiệm ${S.m} triệu đồng, kì hạn 1 năm, lãi suất ${S.r}% một năm. <b>Dự đoán: sau 1 năm mẹ nhận về bao nhiêu? Tiền lãi được tính trên số tiền nào?</b>` : `Trên kệ ghi giá chưa thuế là ${S.g} nghìn đồng, thuế giá trị gia tăng ${S.v}%. <b>Dự đoán: ra quầy phải trả bao nhiêu? Tiền thuế được tính trên số tiền nào?</b>`,
    c: () => { const q = cur(), ex = q.base * q.pc / 100; return S.k ? `Tiền lãi 1 năm = tiền gửi × lãi suất = ${S.m} triệu · ${S.r}% = <b>${q.u(ex)}</b>. Nhận về: ${S.m} + ${fm(ex / 1000, 3)} = <b>${q.u(q.base + ex)}</b>, tức là ${S.m} · ${fm(1 + S.r / 100, 2)}. Lãi suất cao hơn hoặc gửi nhiều hơn thì tiền lãi tăng theo tỉ lệ thuận.` : `Tiền thuế = giá chưa thuế × thuế suất = ${S.g} · ${S.v}% = <b>${q.u(ex)}</b>. Phải trả: ${S.g} + ${fm(ex, 1)} = <b>${q.u(q.base + ex)}</b>, tức là ${S.g} · ${fm(1 + S.v / 100, 2)}. Thuế được tính trên giá chưa thuế và do người mua trả, cửa hàng nộp lại cho Nhà nước.`; },
    extra: () => S.k ? [E.sl('Tiền gửi', 1, 10, 1, 'm', v => v + ' triệu'), E.sl('Lãi suất một năm', 3, 8, 0.5, 'r', v => fm(v) + '%')] : [E.sl('Giá chưa thuế', 100, 500, 50, 'g', v => v + ' nghìn'), E.sl('Thuế suất', 5, 10, 1, 'v', v => v + '%')],
    top: () => { const q = cur(); return `${q.n1}: ${q.u(q.base)} · ${fm(q.pc)}%` + (S.show ? ` · ${q.n3.toLowerCase()} ${q.u(q.base * (1 + q.pc / 100))}` : ''); },
    draw() { const q = cur(), ex = q.base * q.pc / 100, X0 = 100, W = 760, w1 = W / 1.1, w2 = w1 * q.pc / 100 * (S.k ? 1 : 1), y = 220;
      rc(x, X0, y, w1, 90, 'rgba(111,182,255,.45)', C.w, 3); tx(x, q.n1, X0 + w1 / 2, y + 30, 24, C.w, 'center', 700); tx(x, q.u(q.base), X0 + w1 / 2, y + 62, 28, C.w, 'center', 800);
      rc(x, X0 + w1, y, w2, 90, 'rgba(255,216,74,.65)', C.w, 3); sg(x, [X0 + w1 + w2 / 2, y - 8], [X0 + w1 + w2 / 2, y - 50], C.y, 3); tx(x, `${q.n2}: ${fm(q.pc)}% = ` + (S.show ? q.u(ex) : '?'), X0 + w1 + w2, y - 72, 26, C.y, 'right', 800);
      sg(x, [X0, y + 120], [X0 + w1 + w2, y + 120], C.g, 4); tx(x, `${q.n3}: ` + (S.show ? q.u(q.base + ex) : '?'), X0 + (w1 + w2) / 2, y + 156, 32, C.g, 'center', 800);
      const L = 1010; tx(x, 'Cách tính', L, 150, 24, C.d, 'left'); tx(x, `${q.n2} =`, L, 200, 26, C.w, 'left', 700); tx(x, `${S.k ? S.m + ' triệu' : S.g} · ${fm(q.pc)}%`, L, 240, 30, C.y, 'left', 800); tx(x, `${q.n3} =`, L, 310, 26, C.w, 'left', 700); tx(x, `${S.k ? S.m + ' triệu' : S.g} · ${fm(1 + q.pc / 100, 3)}`, L, 350, 30, C.g, 'left', 800); },
    p: 'Hoạt động thực hành và trải nghiệm về tài chính: làm quen với giao dịch ngân hàng (tiền gửi, lãi suất, tiền lãi) và với thuế (thuế suất, tiền thuế). Cả hai đều là bài toán tìm giá trị phần trăm của một số.',
    note: 'Thuế suất và lãi suất trong mô phỏng là số minh hoạ, không phải mức đang áp dụng thực tế.',
    ans: 'Hàng 300 nghìn, thuế 10%: thuế 30 nghìn, trả 330 nghìn.<br>Gửi 5 triệu, lãi 5%/năm: lãi 250 nghìn, nhận 5,25 triệu.' };
});
})();
