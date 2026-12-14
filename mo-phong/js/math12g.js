/* Toán 12 – bổ sung sau khi đối chiếu văn bản chương trình: tối ưu trong kinh tế, thẻ tín dụng. */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, sg, dot, rc } = Lab.km, { ax, plt, fi } = Lab.km11, { sim, T, tk, hid } = Lab.km12;
const L8 = 'Chuyên đề học tập';

/* ---------- Chuyên đề 12.2: tối ưu hoá lợi nhuận ---------- */
sim('gia-ban-loi-nhuan-lon-nhat', L8, '🧋', 'Bán giá nào thì lãi nhiều nhất?', 'Tăng giá thì lãi trên mỗi cốc nhiều hơn nhưng bán được ít cốc hơn. Lập hàm lợi nhuận theo giá bán rồi dùng đạo hàm tìm giá tốt nhất', E => {
  const { S, x } = E; Object.assign(S, { p: 50 }); const q = p => 600 - 4 * p, Lf = p => (p - 20) * q(p) - 2000;
  return { tt: () => 'Giá bán bao nhiêu thì lợi nhuận lớn nhất?',
    q: () => `Quán trà sữa: mỗi cốc tốn 20 nghìn đồng nguyên liệu, chi phí cố định 2 000 nghìn đồng mỗi tuần. Khảo sát cho thấy nếu bán giá p nghìn đồng thì mỗi tuần bán được q = 600 − 4p cốc. <b>Dự đoán: bán càng đắt thì càng lãi, hay càng rẻ càng lãi? Giá nào cho lợi nhuận lớn nhất?</b>`,
    c: () => `Lợi nhuận = doanh thu − chi phí: <b>L(p) = (p − 20)(600 − 4p) − 2000</b> = −4p² + 680p − 14 000. Đạo hàm L′(p) = −8p + 680 = 0 khi p = 85; L′ đổi dấu từ dương sang âm nên đó là điểm cực đại: <b>giá 85 nghìn đồng, bán 260 cốc, lợi nhuận lớn nhất 14 900 nghìn đồng mỗi tuần</b>. Bán rẻ hơn thì bán được nhiều nhưng lãi mỗi cốc ít; bán đắt hơn thì mất khách. Giá tối ưu không làm doanh thu lớn nhất (doanh thu lớn nhất tại p = 75) vì còn phải trừ chi phí.`,
    extra: () => [E.sl('Giá bán mỗi cốc', 25, 130, 5, 'p', v => v + ' nghìn')],
    top: () => `p = ${S.p} nghìn · bán ${q(S.p)} cốc · lợi nhuận ${fi(Lf(S.p))} nghìn`,
    draw() { const p = S.p, P = ax(x, 130, 520, 5, 0.026, 0, 138, 0, 16500, tk(20, 120, 20), tk(5000, 15000, 5000, v => fi(v)), 'giá p', 'lợi nhuận');
      plt(x, t => (S.show || t <= p) && Lf(t) >= 0 ? Lf(t) : NaN, P, 25, 130, 0, 16500, C.y, 5); const v = Math.max(0, Lf(p)); sg(x, P(p, 0), P(p, v), C.d, 2, [6, 6]); dot(x, P(p, v), 10, C.w);
      if (S.show) { sg(x, P(85, 0), P(85, 14900), C.g, 2, [7, 7]); dot(x, P(85, 14900), 12, C.g); tx(x, 'p = 85', P(85, 14900)[0], P(85, 14900)[1] - 24, 22, C.g, 'center', 800); }
      T(x, 'Giá bán: ' + p + ' nghìn/cốc', 90, 28, C.w, 800); T(x, 'Bán được: ' + Math.max(0, q(p)) + ' cốc/tuần', 135, 26, C.b, 700); T(x, 'Doanh thu: ' + fi(p * Math.max(0, q(p))) + ' nghìn', 180, 24); T(x, 'Chi phí: ' + fi(20 * Math.max(0, q(p)) + 2000) + ' nghìn', 215, 24); T(x, 'Lợi nhuận:', 275, 26, C.y); T(x, fi(Lf(p)) + ' nghìn', 322, 40, Lf(p) < 0 ? C.r : C.y, 800); T(x, 'Giá tốt nhất:', 410, 26, C.g); T(x, hid(S, '85 nghìn/cốc'), 455, 36, C.g, 800); T(x, 'Lợi nhuận lớn nhất: ' + hid(S, fi(14900) + ' nghìn'), 505, 24, C.g, 700); },
    p: 'Bài toán tối ưu trong kinh tế: gọi biến quyết định (giá bán, sản lượng), lập hàm lợi nhuận L = doanh thu − chi phí, tìm điểm tại đó L′ = 0 rồi xét dấu L′ (hoặc so sánh với giá trị ở hai đầu mút) để kết luận giá trị lớn nhất. Tương tự với bài toán tối ưu hoá chi phí sản xuất.',
    note: 'Quan hệ giữa giá bán và số cốc bán được, cùng các chi phí, là số liệu giả định.',
    ans: 'L(p) = (p − 20)(600 − 4p) − 2000; L′(p) = 680 − 8p = 0 ⇔ p = 85; L(85) = 65 · 260 − 2000 = 14 900 (nghìn đồng). So sánh: L(50) = 10 000; L(120) = 10 000.' };
});

/* ---------- Chuyên đề 12.3: thẻ tín dụng ---------- */
sim('the-tin-dung-tra-toi-thieu', L8, '💳', 'Thẻ tín dụng: chỉ trả mức tối thiểu', 'Tiêu trước 20 triệu đồng bằng thẻ tín dụng. So sánh ba cách trả: trả đủ đúng hạn, trả một khoản cố định mỗi tháng, chỉ trả mức tối thiểu', E => {
  const { S, x } = E; Object.assign(S, { pay: 2, r: 2.5, cash: 0 });
  const run = () => { const r = S.r / 100, B0 = 20 * (S.cash ? 1.04 : 1), fix = [B0], mn = [B0]; let b = B0, intF = 0, mF = 0; while (b > 1e-6 && mF < 240) { const i = b * r; if (S.pay <= i) { mF = Infinity; break; } intF += i; b = b + i - Math.min(S.pay, b + i); mF++; if (mF <= 60) fix.push(b); }
    let c = B0, intM = 0, mM = 0; while (c > 1e-6 && mM < 600) { const i = c * r; intM += i; const pay = Math.min(c + i, Math.max(0.5, 0.05 * (c + i))); c = c + i - pay; mM++; if (mM <= 60) mn.push(c); } return { B0, fix, mn, mF, intF, mM, intM }; };
  return { tt: () => 'Chỉ trả mức tối thiểu thì bao giờ hết nợ?',
    q: () => `Bạn ${S.cash ? 'rút 20 triệu đồng tiền mặt bằng thẻ tín dụng (phí rút tiền 4%)' : 'mua hàng 20 triệu đồng bằng thẻ tín dụng'}. Nếu không trả đủ khi đến hạn, phần dư nợ bị tính lãi ${fm(S.r, 1)}%/tháng. Mức trả tối thiểu mỗi tháng là 5% dư nợ (ít nhất 0,5 triệu). <b>Dự đoán: nếu tháng nào cũng chỉ trả mức tối thiểu thì sau bao lâu hết nợ, tổng tiền lãi là bao nhiêu? Nếu trả cố định ${fm(S.pay, 1)} triệu mỗi tháng thì sao?</b>`,
    c: () => { const o = run(); return `<b>Trả đủ đúng hạn: không mất đồng lãi nào</b>${S.cash ? ' (nhưng rút tiền mặt vẫn mất phí 0,8 triệu và thường bị tính lãi ngay)' : ''}. Trả cố định ${fm(S.pay, 1)} triệu/tháng: ${o.mF === Infinity ? 'khoản trả không đủ bù tiền lãi, nợ không bao giờ hết' : 'hết nợ sau ' + o.mF + ' tháng, tổng lãi ≈ ' + fm(o.intF, 1) + ' triệu'}. <b>Chỉ trả tối thiểu: ${o.mM} tháng (≈ ${fm(o.mM / 12, 1)} năm) mới hết nợ, tổng lãi ≈ ${fm(o.intM, 1)} triệu</b>, vì phần lớn khoản trả mỗi tháng chỉ để bù lãi; dư nợ mỗi tháng nhân với (1 + ${fm(S.r / 100, 3)}) rồi mới trừ khoản trả. Lãi ${fm(S.r, 1)}%/tháng tương đương ${fm(((1 + S.r / 100) ** 12 - 1) * 100, 1)}%/năm theo lãi kép. Ngoài lãi còn có phí: phí thường niên (giả định 0,4 triệu/năm, trong ${o.mM} tháng là ≈ ${fm(0.4 * Math.ceil(o.mM / 12), 1)} triệu) và phí chậm trả nếu nộp sau hạn. Mỗi lần trả chậm bị ghi vào hồ sơ tín dụng; trả đúng hạn đều đặn giúp điểm tín dụng tốt, sau này dễ vay và được lãi suất thấp hơn.`; },
    btns: () => [[S.cash ? '🛒 Đổi sang mua hàng' : '🏧 Đổi sang rút tiền mặt (phí 4%)', () => { S.cash = 1 - S.cash; }]],
    extra: () => [E.sl('Trả cố định mỗi tháng', 0.5, 5, 0.5, 'pay', v => fm(v, 1) + ' triệu'), E.sl('Lãi suất mỗi tháng', 1, 4, 0.5, 'r', v => fm(v, 1) + '%')],
    top: () => `Dư nợ ${fm(20 * (S.cash ? 1.04 : 1), 1)} triệu · lãi ${fm(S.r, 1)}%/tháng · trả ${fm(S.pay, 1)} triệu/tháng`,
    draw() { const o = run(), P = ax(x, 130, 510, 11, 19, 0, 63, 0, 23, tk(12, 60, 12), tk(5, 20, 5), 'tháng', 'dư nợ (triệu)'), line = (a, col) => { x.beginPath(); a.forEach((v, i) => { const q = P(i, Math.min(v, 23)); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); x.strokeStyle = col; x.lineWidth = 5; x.stroke(); };
      if (o.mF === Infinity) { const a = [o.B0]; for (let i = 1; i <= 60; i++) a.push(a[i - 1] * (1 + S.r / 100) - S.pay); line(a, C.r); } else line(o.fix, C.b); line(o.mn, C.y); dot(x, P(0, o.B0), 9, C.w);
      const lc = o.mF === Infinity ? C.r : C.b; sg(x, [520, 220], [560, 220], C.y, 5); tx(x, 'chỉ trả tối thiểu', 570, 220, 20, C.y, 'left'); sg(x, [520, 252], [560, 252], lc, 5); tx(x, 'trả cố định ' + fm(S.pay, 1) + ' triệu', 570, 252, 20, lc, 'left');
      T(x, 'Dư nợ ban đầu: ' + fm(o.B0, 1) + ' triệu', 90, 26, C.w, 800); T(x, 'Trả đủ đúng hạn: lãi ' + hid(S, '0 đồng'), 140, 24, C.g, 700); T(x, 'Trả cố định ' + fm(S.pay, 1) + ' triệu/tháng:', 205, 24, C.b); T(x, hid(S, o.mF === Infinity ? 'không bao giờ hết nợ' : o.mF + ' tháng, lãi ' + fm(o.intF, 1) + ' triệu'), 245, 30, C.b, 800); T(x, 'Chỉ trả mức tối thiểu:', 325, 24, C.y); T(x, hid(S, o.mM + ' tháng'), 372, 40, C.y, 800); T(x, 'tổng lãi: ' + hid(S, fm(o.intM, 1) + ' triệu'), 420, 30, C.y, 800); if (S.show) { T(x, 'lãi năm: ' + fm(((1 + S.r / 100) ** 12 - 1) * 100, 1) + '%', 472, 24, C.d); T(x, 'phí thường niên: ≈ ' + fm(0.4 * Math.ceil(o.mM / 12), 1) + ' triệu', 506, 24, C.r); T(x, 'trả chậm: phí phạt + hồ sơ tín dụng xấu', 540, 22, C.r); } },
    p: 'Thẻ tín dụng cho tiêu trước, trả sau. Trả đủ dư nợ trong thời gian miễn lãi thì không mất lãi. Nếu không, dư nợ sau mỗi tháng: B(n+1) = B(n) · (1 + r) − khoản trả. Lãi suất r mỗi tháng tương đương (1 + r)¹² − 1 mỗi năm. Ngoài lãi còn có các loại phí: phí thường niên, phí rút tiền mặt, phí chậm trả, phí giao dịch ngoại tệ. Trả nợ đúng hạn giúp giữ lịch sử tín dụng tốt.',
    note: 'Lãi suất, mức trả tối thiểu và phí rút tiền mặt là số liệu giả định, mỗi ngân hàng quy định khác nhau; phí thường niên 0,4 triệu/năm cũng là giả định; đường dư nợ trên hình chưa cộng phí.',
    ans: 'Dư nợ 20 triệu, lãi 2,5%/tháng (≈ 34,5%/năm). Trả cố định 2 triệu/tháng: 12 tháng, tổng lãi ≈ 3,3 triệu. Chỉ trả tối thiểu 5% (ít nhất 0,5 triệu): 55 tháng (khoảng 4,6 năm) mới hết nợ, tổng lãi ≈ 13,6 triệu.' };
});
})();
