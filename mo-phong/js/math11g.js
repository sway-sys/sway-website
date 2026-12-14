/* Toán 11 – Thống kê (mẫu số liệu ghép nhóm) và Xác suất (biến cố hợp, giao, độc lập; công thức cộng, nhân). */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc } = Lab.km, { circ, arrow } = Lab.km10, { sim, fi } = Lab.km11;
const L9 = 'Thống kê', L10 = 'Xác suất', f2 = v => fm(v, 2), f3 = v => fm(v, 3);
const RAW = [151, 153, 154, 155, 156, 157, 158, 158, 159, 160, 160, 161, 161, 162, 162, 163, 163, 163, 164, 164, 165, 165, 165, 166, 166, 167, 167, 168, 168, 169, 170, 170, 171, 172, 173, 174, 175, 176, 177, 179];
const DS = [{ n: 'Chiều cao 40 học sinh', lo: 150, w: 5, f: [3, 6, 11, 10, 6, 4], un: 'cm', q: 'chiều cao (cm) của 40 học sinh lớp 11A' }, { n: 'Thời gian tự học', lo: 0, w: 30, f: [4, 9, 14, 8, 5], un: 'phút', q: 'thời gian tự học mỗi tối (phút) của 40 học sinh' }];
const nn = d => d.f.reduce((a, b) => a + b, 0), mean = d => d.f.reduce((s, f, i) => s + f * (d.lo + (i + 0.5) * d.w), 0) / nn(d);
/* giá trị x sao cho có p·n số liệu nằm bên trái (coi số liệu rải đều trong mỗi nhóm) */
const quant = (d, p) => { const t = p * nn(d); let c = 0; for (let i = 0; i < d.f.length; i++) { if (c + d.f[i] >= t) return { v: d.lo + i * d.w + (t - c) / d.f[i] * d.w, i, c }; c += d.f[i]; } return { v: d.lo + d.f.length * d.w, i: d.f.length - 1, c }; };
const left = (d, v) => { let s = 0; d.f.forEach((f, i) => { const a = d.lo + i * d.w; s += f * Math.max(0, Math.min(1, (v - a) / d.w)); }); return s; };
const hist = (x, d, X0, Y0, W, H, o = {}) => { const k = d.f.length, bw = W / k, mx = Math.max(...d.f), uy = H / (mx + 1), px = v => X0 + (v - d.lo) / d.w * bw; sg(x, [X0 - 10, Y0], [X0 + W + 20, Y0], C.w, 3); sg(x, [X0, Y0], [X0, Y0 - H - 10], C.w, 3);
  d.f.forEach((f, i) => { rc(x, X0 + i * bw, Y0 - f * uy, bw, f * uy, o.hi === i ? 'rgba(255,216,74,.75)' : 'rgba(111,182,255,.55)', C.w, 2); tx(x, String(f), X0 + (i + 0.5) * bw, Y0 - f * uy - 16, 22, C.w, 'center', 700); }); for (let i = 0; i <= k; i++) tx(x, String(d.lo + i * d.w), X0 + i * bw, Y0 + 22, 20, C.d); tx(x, d.un, X0 + W + 34, Y0 + 22, 20, C.d, 'left'); tx(x, 'tần số', X0, Y0 - H - 26, 20, C.d); return { px, uy, bw }; };

/* ---------- Mẫu số liệu ghép nhóm ---------- */
sim('mau-so-lieu-ghep-nhom', L9, '📊', 'Mẫu số liệu ghép nhóm', 'Bốn mươi số đo chiều cao rời rạc được gom thành các nhóm có độ rộng bằng nhau. Đổi độ rộng nhóm để thấy ghép quá nhỏ thì rối, ghép quá lớn thì mất thông tin', E => {
  const { S, x } = E; Object.assign(S, { w: 5, gp: 0 }); const grp = () => { const k = Math.ceil((180 - 150) / S.w), f = Array(k).fill(0); RAW.forEach(v => f[Math.min(k - 1, Math.floor((v - 150) / S.w))]++); return { lo: 150, w: S.w, f, un: 'cm' }; };
  return { tt: 'Làm sao nhìn ra quy luật từ 40 số đo rời rạc?',
    q: () => `Đo chiều cao (cm) của 40 học sinh lớp 11A được 40 số từ 151 đến 179. Ta gom các số đo vào các nhóm [150; ${150 + S.w}), [${150 + S.w}; ${150 + 2 * S.w}),… có độ rộng ${S.w} cm. <b>Dự đoán: nhóm nào có nhiều học sinh nhất? Chọn độ rộng nhóm bằng 1 hoặc bằng 15 thì bảng số liệu có còn hữu ích không?</b>`,
    c: () => { const d = grp(), m = d.f.indexOf(Math.max(...d.f)); return `Với độ rộng ${S.w} cm có ${d.f.length} nhóm; nhóm [${150 + m * S.w}; ${150 + (m + 1) * S.w}) có tần số lớn nhất: <b>${d.f[m]} học sinh</b>. <b>Mẫu số liệu ghép nhóm</b> cho biết mỗi nhóm có bao nhiêu số liệu nhưng không còn cho biết từng giá trị cụ thể; mỗi nhóm được đại diện bởi <b>giá trị đại diện</b> là trung điểm của nhóm. Nên chia thành khoảng 5 đến 10 nhóm có độ rộng bằng nhau, nhóm đầu chứa giá trị nhỏ nhất, nhóm cuối chứa giá trị lớn nhất: ít nhóm quá thì mất chi tiết, nhiều nhóm quá thì không thấy được xu thế.`; },
    btns: () => [[S.gp ? '🔹 Xem từng số đo' : '📦 Ghép thành nhóm', () => { S.gp = 1 - S.gp; }, 'pri']],
    extra: () => [E.sl('Độ rộng nhóm', 2, 15, 1, 'w', v => v + ' cm')],
    top: () => S.gp || S.show ? `${grp().f.length} nhóm, độ rộng ${S.w} cm` : '40 số đo chưa ghép nhóm',
    draw() { const X0 = 110, W = 720, Y0 = 500, px = v => X0 + (v - 150) / 30 * W, gp = S.gp || S.show, d = grp();
      if (gp) { const k = d.f.length, mx = Math.max(...d.f), uy = 400 / (mx + 1); sg(x, [X0 - 10, Y0], [X0 + W + 20, Y0], C.w, 3); d.f.forEach((f, i) => { const a = px(150 + i * S.w), b = px(150 + (i + 1) * S.w); rc(x, a, Y0 - f * uy, b - a, f * uy, 'rgba(111,182,255,.55)', C.w, 2); if (k <= 15) tx(x, String(f), (a + b) / 2, Y0 - f * uy - 14, 20, C.w, 'center', 700); }); for (let i = 0; i <= k; i++) if (k <= 8 || i % 2 === 0) tx(x, String(150 + i * S.w), px(150 + i * S.w), Y0 + 22, 18, C.d); }
      else { sg(x, [X0 - 10, Y0], [X0 + W + 20, Y0], C.w, 3); for (let v = 150; v <= 180; v += 5) { sg(x, [px(v), Y0], [px(v), Y0 + 8], C.d, 2); tx(x, String(v), px(v), Y0 + 24, 18, C.d); } const cnt = {}; RAW.forEach(v => { cnt[v] = (cnt[v] || 0) + 1; dot(x, [px(v + 0.5), Y0 - 22 - (cnt[v] - 1) * 30], 10, C.y); }); }
      tx(x, 'cm', X0 + W + 30, Y0 + 22, 18, C.d, 'left'); const L = 900; tx(x, 'n = 40 học sinh', L, 90, 30, C.y, 'left', 800);
      if (gp && d.f.length <= 8) { tx(x, 'Nhóm', L, 150, 22, C.d, 'left'); tx(x, 'Tần số', L + 190, 150, 22, C.d, 'left'); d.f.forEach((f, i) => { tx(x, `[${150 + i * S.w}; ${150 + (i + 1) * S.w})`, L, 188 + i * 36, 24, C.w, 'left', 700); tx(x, String(f), L + 210, 188 + i * 36, 24, C.b, 'left', 800); }); }
      else { tx(x, gp ? d.f.length + ' nhóm: quá nhiều để lập bảng gọn' : 'Giá trị nhỏ nhất: 151', L, 170, 22, C.w, 'left'); if (!gp) tx(x, 'Giá trị lớn nhất: 179', L, 205, 22, C.w, 'left'); }
      tx(x, 'Nhóm đông nhất:', L, 470, 24, C.w, 'left'); const m = d.f.indexOf(Math.max(...d.f)); tx(x, gp ? `[${150 + m * S.w}; ${150 + (m + 1) * S.w}): ${d.f[m]}` : '?', L, 512, 30, C.g, 'left', 800); },
    p: 'Mẫu số liệu ghép nhóm là mẫu số liệu cho dưới dạng bảng tần số của các nhóm số liệu. Mỗi nhóm số liệu là tập hợp các giá trị thuộc một nửa khoảng [a; b); b − a là độ rộng của nhóm; trung điểm (a + b)/2 là giá trị đại diện của nhóm. Cỡ mẫu n là tổng các tần số.',
    note: 'Bộ 40 số đo chiều cao là số liệu giả định.',
    ans: 'Độ rộng 5 cm: [150; 155): 3; [155; 160): 6; [160; 165): 11; [165; 170): 10; [170; 175): 6; [175; 180): 4. Nhóm đông nhất là [160; 165).' };
});

/* ---------- Số trung bình và mốt của mẫu số liệu ghép nhóm ---------- */
sim('so-trung-binh-mot-ghep-nhom', L9, '⚖️', 'Số trung bình và mốt ghép nhóm', 'Khi chỉ còn bảng tần số theo nhóm, ta ước lượng số trung bình bằng các giá trị đại diện và tìm mốt bằng cách so nhóm đông nhất với hai nhóm kề bên', E => {
  const { S, x } = E; Object.assign(S, { k: 0, m1: 0, m2: 0 }); const mode = d => { const i = d.f.indexOf(Math.max(...d.f)), a = d.f[i] - (d.f[i - 1] || 0), b = d.f[i] - (d.f[i + 1] || 0); return { i, v: d.lo + i * d.w + a / (a + b) * d.w, a, b }; };
  return { tt: 'Không còn từng số liệu, tính trung bình và mốt thế nào?',
    chips: () => DS.map((o, i) => [o.n, () => { S.k = i; S.m1 = S.m2 = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Bảng tần số ghép nhóm về ${DS[S.k].q}. Ta không biết từng số liệu cụ thể. <b>Dự đoán: lấy số nào thay cho tất cả số liệu trong một nhóm để tính số trung bình? Mốt có nằm đúng giữa nhóm đông nhất không, hay lệch về phía nào?</b>`,
    c: () => { const d = DS[S.k], mo = mode(d), n = nn(d); return `<b>Số trung bình:</b> thay mỗi nhóm bằng giá trị đại diện cᵢ (trung điểm): x̄ = (n₁c₁ + … + nₖcₖ)/n = <b>${f2(mean(d))} ${d.un}</b>${S.k ? '' : ' (số trung bình thật của 40 số đo gốc là ' + f2(RAW.reduce((a, b) => a + b, 0) / 40) + ': chỉ lệch chút ít)'}. <b>Mốt:</b> nhóm đông nhất là [${d.lo + mo.i * d.w}; ${d.lo + (mo.i + 1) * d.w}); nhóm bên trái kém ${mo.a}, nhóm bên phải kém ${mo.b} nên mốt lệch về phía nhóm kề đông hơn: Mₒ = ${d.lo + mo.i * d.w} + ${mo.a}/(${mo.a} + ${mo.b}) · ${d.w} ≈ <b>${f2(mo.v)} ${d.un}</b>. Ý nghĩa: số trung bình là giá trị “cân bằng” của mẫu; mốt là giá trị mà xung quanh nó số liệu tập trung nhiều nhất.`; },
    btns: () => [[S.m1 ? '🙈 Ẩn số trung bình' : '⚖️ Tính số trung bình', () => { S.m1 = 1 - S.m1; }, 'pri'], [S.m2 ? '🙈 Ẩn mốt' : '🏔 Tìm mốt', () => { S.m2 = 1 - S.m2; }, 'pri']],
    top: () => { const d = DS[S.k]; return d.n + (S.m1 || S.show ? ` · x̄ ≈ ${f2(mean(d))}` : '') + (S.m2 || S.show ? ` · Mₒ ≈ ${f2(mode(d).v)}` : ''); },
    draw() { const d = DS[S.k], m1 = S.m1 || S.show, m2 = S.m2 || S.show, mo = mode(d), X0 = 120, Y0 = 480, g = hist(x, d, X0, Y0, 680, 380, { hi: m2 ? mo.i : -1 }), L = 900;
      if (m1) { d.f.forEach((f, i) => { const c = d.lo + (i + 0.5) * d.w; dot(x, [g.px(c), Y0], 7, C.o); tx(x, fm(c), g.px(c), Y0 + 48, 18, C.o, 'center', 700); }); const m = mean(d); sg(x, [g.px(m), Y0 + 6], [g.px(m), Y0 - 400], C.o, 4, [10, 7]); pg(x, [[g.px(m), Y0 + 62], [g.px(m) - 16, Y0 + 90], [g.px(m) + 16, Y0 + 90]], C.o, C.w, 2); }
      if (m2) { const i = mo.i, a = g.px(d.lo + i * d.w), b = a + g.bw, yt = Y0 - d.f[i] * g.uy, yl = Y0 - (d.f[i - 1] || 0) * g.uy, yr = Y0 - (d.f[i + 1] || 0) * g.uy; sg(x, [a, yt], [b, yr], C.r, 3); sg(x, [b, yt], [a, yl], C.r, 3); sg(x, [g.px(mo.v), Y0], [g.px(mo.v), yt + (yr - yt) * (mo.v - d.lo - i * d.w) / d.w], C.r, 4, [8, 6]); dot(x, [g.px(mo.v), Y0], 8, C.r); }
      tx(x, 'n = ' + nn(d), L, 90, 30, C.y, 'left', 800); tx(x, 'Giá trị đại diện: trung điểm nhóm', L, 140, 20, C.o, 'left'); tx(x, 'Số trung bình x̄:', L, 230, 26, C.w, 'left'); tx(x, m1 ? '≈ ' + f2(mean(d)) + ' ' + d.un : '?', L, 280, 40, C.o, 'left', 800); tx(x, 'Mốt Mₒ:', L, 380, 26, C.w, 'left'); tx(x, m2 ? '≈ ' + f2(mo.v) + ' ' + d.un : '?', L, 430, 40, C.r, 'left', 800); },
    p: 'Số trung bình của mẫu số liệu ghép nhóm: x̄ = (n₁c₁ + n₂c₂ + … + nₖcₖ)/n với cᵢ là giá trị đại diện của nhóm thứ i. Mốt: nếu nhóm chứa mốt là [uₘ; uₘ₊₁) có tần số nₘ thì Mₒ = uₘ + (nₘ − nₘ₋₁)/[(nₘ − nₘ₋₁) + (nₘ − nₘ₊₁)] · (uₘ₊₁ − uₘ).',
    note: 'Hai bảng số liệu là giả định.',
    ans: 'Chiều cao: x̄ = 6610/40 = 165,25 cm; Mₒ = 160 + 5/6 · 5 ≈ 164,17 cm. Thời gian tự học: x̄ = 75,75 phút; Mₒ = 60 + 5/11 · 30 ≈ 73,64 phút.' };
});

/* ---------- Trung vị và tứ phân vị của mẫu số liệu ghép nhóm ---------- */
sim('trung-vi-tu-phan-vi-ghep-nhom', L9, '✂️', 'Trung vị và tứ phân vị ghép nhóm', 'Kéo một đường thẳng đứng cắt biểu đồ tần số: bên trái đường có bao nhiêu phần trăm số liệu? Vị trí cắt 25%, 50%, 75% chính là ba tứ phân vị', E => {
  const { S, x } = E; Object.assign(S, { k: 0, j: 1, v: 0.3 }); const QN = ['Q₁ (25%)', 'Trung vị (50%)', 'Q₃ (75%)'], val = () => { const d = DS[S.k]; return d.lo + S.v * d.f.length * d.w; };
  return { tt: () => `Đường nào chia mẫu số liệu theo tỉ lệ ${[25, 50, 75][S.j]}% – ${[75, 50, 25][S.j]}%?`,
    chips: () => DS.map((o, i) => [o.n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']).concat(QN.map((n, i) => [n, () => { S.j = i; S.show = false; }, S.j === i ? 'on' : ''])),
    q: () => `Bảng tần số ghép nhóm về ${DS[S.k].q}. Coi số liệu rải đều trong mỗi nhóm. Kéo đường cắt màu đỏ: bên trái nó đang có ${f2(left(DS[S.k], val()) / nn(DS[S.k]) * 100)}% số liệu. <b>Dự đoán: phải đặt đường cắt ở đâu để bên trái có đúng ${[25, 50, 75][S.j]}% số liệu? Giá trị đó nằm trong nhóm nào?</b>`,
    c: () => { const d = DS[S.k], n = nn(d), p = [0.25, 0.5, 0.75][S.j], q = quant(d, p), a = d.lo + q.i * d.w; return `Cần ${fm(p * n, 1)} số liệu ở bên trái. Cộng dồn tần số: trước nhóm [${a}; ${a + d.w}) có ${q.c} số liệu, tới hết nhóm này có ${q.c + d.f[q.i]}, nên giá trị cần tìm thuộc nhóm đó: <b>${['Q₁', 'Mₑ', 'Q₃'][S.j]} = ${a} + (${fm(p * n, 1)} − ${q.c})/${d.f[q.i]} · ${d.w} ≈ ${f2(q.v)} ${d.un}</b>. Ba tứ phân vị: Q₁ ≈ ${f2(quant(d, 0.25).v)}; Q₂ = Mₑ ≈ ${f2(quant(d, 0.5).v)}; Q₃ ≈ ${f2(quant(d, 0.75).v)}. Ý nghĩa: một nửa số liệu nhỏ hơn trung vị; nửa giữa của mẫu nằm trong khoảng từ Q₁ đến Q₃. Trung vị ít bị ảnh hưởng bởi các giá trị quá lớn hoặc quá nhỏ.`; },
    extra: () => [E.sl('Vị trí đường cắt', 0, 1, 0.005, 'v', () => f2(val()) + ' ' + DS[S.k].un)],
    top: () => `Bên trái đường cắt: ${f2(left(DS[S.k], val()) / nn(DS[S.k]) * 100)}% số liệu`,
    draw() { const d = DS[S.k], n = nn(d), X0 = 120, Y0 = 480, g = hist(x, d, X0, Y0, 680, 380), v = val(), L = 900, p = [0.25, 0.5, 0.75][S.j];
      x.save(); x.beginPath(); x.rect(X0, 60, g.px(v) - X0, Y0 - 60); x.clip(); d.f.forEach((f, i) => rc(x, X0 + i * g.bw, Y0 - f * g.uy, g.bw, f * g.uy, 'rgba(255,122,106,.55)', null)); x.restore(); sg(x, [g.px(v), Y0 + 8], [g.px(v), 70], C.r, 5);
      if (S.show) [0.25, 0.5, 0.75].forEach((pp, i) => { const q = quant(d, pp).v; sg(x, [g.px(q), Y0], [g.px(q), 90], i === S.j ? C.g : 'rgba(95,208,138,.45)', i === S.j ? 4 : 2, [8, 6]); tx(x, ['Q₁', 'Mₑ', 'Q₃'][i], g.px(q), 74, 22, C.g, 'center', 800); });
      tx(x, 'n = ' + n, L, 90, 30, C.y, 'left', 800); tx(x, 'Đường cắt tại ' + f2(v) + ' ' + d.un, L, 160, 24, C.r, 'left', 700); tx(x, 'Bên trái có:', L, 230, 26, C.w, 'left'); tx(x, f2(left(d, v)) + ' số liệu', L, 275, 30, C.r, 'left', 800); tx(x, '= ' + f2(left(d, v) / n * 100) + '%', L, 318, 34, C.r, 'left', 800);
      tx(x, QN[S.j].split(' (')[0] + ':', L, 410, 26, C.w, 'left'); tx(x, S.show ? '≈ ' + f2(quant(d, p).v) + ' ' + d.un : '?', L, 460, 40, C.g, 'left', 800); },
    p: 'Trung vị của mẫu số liệu ghép nhóm: gọi [uₘ; uₘ₊₁) là nhóm chứa trung vị, nₘ là tần số của nó, C là tổng tần số các nhóm đứng trước; Mₑ = uₘ + (n/2 − C)/nₘ · (uₘ₊₁ − uₘ). Tứ phân vị thứ nhất Q₁ và thứ ba Q₃ tính tương tự với n/4 và 3n/4; Q₂ = Mₑ.',
    note: 'Hai bảng số liệu là giả định.',
    ans: 'Chiều cao: Q₁ = 160 + (10 − 9)/11 · 5 ≈ 160,45; Mₑ = 160 + (20 − 9)/11 · 5 = 165; Q₃ = 165 + (30 − 20)/10 · 5 = 170. Tự học: Q₁ = 50; Mₑ = 75; Q₃ ≈ 101,25.' };
});

/* ---------- Biến cố hợp, biến cố giao, công thức cộng ---------- */
sim('bien-co-hop-giao-cong-xac-suat', L10, '🎲', 'Biến cố hợp, giao và công thức cộng', 'Gieo hai con xúc xắc: 36 kết quả đồng khả năng xếp thành bảng. Tô biến cố A, biến cố B rồi đếm hợp và giao của chúng để tìm ra công thức cộng xác suất', E => {
  const { S, x } = E; Object.assign(S, { k: 0, v: 0 });
  const KS = [{ n: 'Số chẵn – Tổng ≥ 9', a: 'xúc xắc thứ nhất ra mặt chẵn', b: 'tổng số chấm ít nhất là 9', A: (i, j) => i % 2 === 0, B: (i, j) => i + j >= 9 }, { n: 'Tổng bằng 7 – Hai mặt giống nhau', a: 'tổng số chấm bằng 7', b: 'hai mặt giống nhau', A: (i, j) => i + j === 7, B: (i, j) => i === j }, { n: 'Có mặt 6 – Tổng lẻ', a: 'có ít nhất một mặt 6 chấm', b: 'tổng số chấm là số lẻ', A: (i, j) => i === 6 || j === 6, B: (i, j) => (i + j) % 2 === 1 }];
  const cnt = F => { let c = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (F(i, j)) c++; return c; }, fr = n => { const g = Lab.km11.gcd(n, 36); return n ? n / g + '/' + 36 / g : '0'; };
  return { tt: () => S.v === 2 ? 'Có bao nhiêu kết quả thuộc cả A và B?' : 'Có bao nhiêu kết quả thuộc A hoặc B?',
    chips: () => KS.map((o, i) => [o.n, () => { S.k = i; S.v = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Gieo hai con xúc xắc cân đối. A: “${KS[S.k].a}” (viền vàng). B: “${KS[S.k].b}” (nền xanh). <b>Dự đoán: P(A ∪ B) có bằng P(A) + P(B) không? Nếu không thì sai ở chỗ nào?</b>`,
    c: () => { const o = KS[S.k], a = cnt(o.A), b = cnt(o.B), ab = cnt((i, j) => o.A(i, j) && o.B(i, j)); return `<b>Biến cố hợp</b> A ∪ B: “A hoặc B xảy ra”; <b>biến cố giao</b> AB: “cả A và B cùng xảy ra”. Ở đây n(A) = ${a}, n(B) = ${b}, n(AB) = ${ab}, n(A ∪ B) = ${a + b - ab}. ${ab ? `Cộng thẳng ${a} + ${b} thì ${ab} ô chung bị đếm hai lần: <b>P(A ∪ B) = P(A) + P(B) − P(AB)</b> = ${fr(a)} + ${fr(b)} − ${fr(ab)} = <b>${fr(a + b - ab)}</b>.` : `A và B không có kết quả chung: chúng <b>xung khắc</b> (AB = ∅). Khi đó <b>P(A ∪ B) = P(A) + P(B)</b> = ${fr(a)} + ${fr(b)} = <b>${fr(a + b)}</b>.`}`; },
    btns: () => [[S.v === 1 ? '↩ Bỏ tô A ∪ B' : '🖍 Tô A ∪ B', () => { S.v = S.v === 1 ? 0 : 1; }, 'pri'], [S.v === 2 ? '↩ Bỏ tô AB' : '🖍 Tô A ∩ B', () => { S.v = S.v === 2 ? 0 : 2; }, 'pri']],
    top: () => { const o = KS[S.k]; return `n(A) = ${cnt(o.A)} · n(B) = ${cnt(o.B)}` + (S.v === 1 ? ` · n(A ∪ B) = ${cnt((i, j) => o.A(i, j) || o.B(i, j))}` : S.v === 2 ? ` · n(AB) = ${cnt((i, j) => o.A(i, j) && o.B(i, j))}` : ''); },
    draw() { const o = KS[S.k], X0 = 190, Y0 = 80, cs = 70, a = cnt(o.A), b = cnt(o.B), ab = cnt((i, j) => o.A(i, j) && o.B(i, j)), L = 900;
      tx(x, 'Xúc xắc thứ hai', X0 + 3 * cs, 34, 22, C.d); x.save(); x.translate(110, Y0 + 3 * cs); x.rotate(-Math.PI / 2); tx(x, 'Xúc xắc thứ nhất', 0, 0, 22, C.d); x.restore();
      for (let i = 1; i <= 6; i++) { tx(x, String(i), X0 - 24, Y0 + (i - 0.5) * cs, 24, C.w, 'center', 700); tx(x, String(i), X0 + (i - 0.5) * cs, Y0 - 20, 24, C.w, 'center', 700); for (let j = 1; j <= 6; j++) { const A = o.A(i, j), B = o.B(i, j), hi = S.v === 1 ? A || B : S.v === 2 ? A && B : false, px = X0 + (j - 1) * cs, py = Y0 + (i - 1) * cs; rc(x, px + 3, py + 3, cs - 6, cs - 6, hi ? 'rgba(95,208,138,.80)' : B ? 'rgba(111,182,255,.45)' : 'rgba(255,255,255,.05)', A ? C.y : C.d, A ? 5 : 1); tx(x, i + ';' + j, px + cs / 2, py + cs / 2, 20, C.w); } }
      tx(x, 'P(A) = ' + a + '/36', L, 100, 30, C.y, 'left', 800); tx(x, 'P(B) = ' + b + '/36', L, 150, 30, C.b, 'left', 800); tx(x, 'P(AB) = ' + (S.v === 2 || S.show ? ab + '/36' : '?'), L, 240, 30, C.w, 'left', 800); tx(x, 'P(A ∪ B) = ' + (S.v === 1 || S.show ? (a + b - ab) + '/36' : '?'), L, 300, 30, C.g, 'left', 800);
      tx(x, 'P(A) + P(B) = ' + (a + b) + '/36', L, 390, 26, C.d, 'left', 700); tx(x, S.show ? (ab ? 'A, B không xung khắc' : 'A, B xung khắc') : '', L, 450, 28, C.o, 'left', 800); },
    p: 'Biến cố hợp A ∪ B: “A xảy ra hoặc B xảy ra”. Biến cố giao A ∩ B (viết AB): “cả A và B đều xảy ra”. A và B xung khắc nếu AB = ∅. Công thức cộng xác suất: P(A ∪ B) = P(A) + P(B) − P(AB); nếu A, B xung khắc thì P(A ∪ B) = P(A) + P(B).',
    ans: 'Số chẵn – tổng ≥ 9: P(A) = 18/36, P(B) = 10/36, P(AB) = 6/36, P(A ∪ B) = 22/36 = 11/18. Tổng 7 – giống nhau: xung khắc, P(A ∪ B) = 6/36 + 6/36 = 1/3.' };
});

/* ---------- Biến cố độc lập, công thức nhân ---------- */
sim('bien-co-doc-lap-nhan-xac-suat', L10, '🔗', 'Biến cố độc lập và công thức nhân', 'Hai biến cố độc lập khi việc xảy ra của biến cố này không làm đổi xác suất của biến cố kia. So sánh P(AB) với P(A) · P(B) trong ba thí nghiệm: gieo xúc xắc và tung đồng xu, lấy bi có hoàn lại, lấy bi không hoàn lại', E => {
  const { S, x } = E; Object.assign(S, { k: 0, mk: 0 });
  const KS = [{ n: 'Xúc xắc và đồng xu', R: ['S', 'N'], Cc: [1, 2, 3, 4, 5, 6], a: 'đồng xu ra mặt ngửa (N)', b: 'xúc xắc ra mặt chẵn', A: (i, j) => i === 1, B: (i, j) => j % 2 === 1, ok: () => true, q: 'Tung một đồng xu và gieo một con xúc xắc.' }, { n: 'Lấy 2 bi, có hoàn lại', bag: 1, a: 'lần đầu lấy được bi đỏ', b: 'lần sau lấy được bi đỏ', A: (i, j) => i < 3, B: (i, j) => j < 3, ok: () => true, q: 'Hộp có 3 bi đỏ, 2 bi xanh. Lấy một bi, xem màu, bỏ lại vào hộp rồi lấy bi thứ hai.' }, { n: 'Lấy 2 bi, không hoàn lại', bag: 1, a: 'lần đầu lấy được bi đỏ', b: 'lần sau lấy được bi đỏ', A: (i, j) => i < 3, B: (i, j) => j < 3, ok: (i, j) => i !== j, q: 'Hộp có 3 bi đỏ, 2 bi xanh. Lấy một bi, không bỏ lại, rồi lấy bi thứ hai.' }];
  const st = () => { const o = KS[S.k], nr = o.bag ? 5 : 2, nc = o.bag ? 5 : 6; let n = 0, a = 0, b = 0, ab = 0; for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) if (o.ok(i, j)) { n++; const A = o.A(i, j), B = o.B(i, j); if (A) a++; if (B) b++; if (A && B) ab++; } return { n, a, b, ab, nr, nc }; };
  return { tt: 'P(AB) có bằng P(A) · P(B) không?',
    chips: () => KS.map((o, i) => [o.n, () => { S.k = i; S.mk = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `${KS[S.k].q} A: “${KS[S.k].a}” (viền vàng). B: “${KS[S.k].b}” (nền xanh). <b>Dự đoán: biết A đã xảy ra thì khả năng xảy ra B có thay đổi không? P(AB) có bằng P(A) · P(B) không?</b>`,
    c: () => { const s = st(), pa = s.a / s.n, pb = s.b / s.n, pab = s.ab / s.n, ind = Math.abs(pab - pa * pb) < 1e-9; return `P(A) = ${s.a}/${s.n} = ${f2(pa)}; P(B) = ${s.b}/${s.n} = ${f2(pb)}; P(AB) = ${s.ab}/${s.n} = <b>${f3(pab)}</b>; P(A) · P(B) = <b>${f3(pa * pb)}</b>. ${ind ? 'Hai số bằng nhau: A và B <b>độc lập</b>. Kết quả của lần thử này không ảnh hưởng đến lần thử kia. <b>Công thức nhân: nếu A, B độc lập thì P(AB) = P(A) · P(B)</b>.' : 'Hai số khác nhau: A và B <b>không độc lập</b>. Đã lấy đi một bi đỏ thì trong hộp chỉ còn 2 đỏ trên 4 bi, xác suất lần sau đỏ giảm từ 3/5 xuống 2/4. Không được dùng công thức nhân P(A) · P(B) ở đây.'} Nếu A, B độc lập thì các cặp A và B̄, Ā và B, Ā và B̄ cũng độc lập.`; },
    btns: () => [[S.mk ? '↩ Bỏ tô AB' : '🖍 Tô các kết quả thuộc AB', () => { S.mk = 1 - S.mk; }, 'pri']],
    top: () => { const s = st(); return `${s.n} kết quả đồng khả năng` + (S.mk || S.show ? ` · n(AB) = ${s.ab}` : ''); },
    draw() { const o = KS[S.k], s = st(), mk = S.mk || S.show, cs = o.bag ? 84 : 96, X0 = o.bag ? 230 : 180, Y0 = o.bag ? 90 : 190, L = 900, ball = (px, py, i, r = 16) => circ(x, [px, py], r, C.w, 2, i < 3 ? C.r : C.b);
      for (let i = 0; i < s.nr; i++) { if (o.bag) ball(X0 - 40, Y0 + (i + 0.5) * cs, i); else tx(x, o.R[i], X0 - 34, Y0 + (i + 0.5) * cs, 32, C.w, 'center', 800); for (let j = 0; j < s.nc; j++) { const px = X0 + j * cs, py = Y0 + i * cs; if (i === 0) { if (o.bag) ball(px + cs / 2, Y0 - 34, j); else tx(x, String(o.Cc[j]), px + cs / 2, Y0 - 30, 30, C.w, 'center', 800); }
        if (!o.ok(i, j)) { rc(x, px + 3, py + 3, cs - 6, cs - 6, 'rgba(255,255,255,.03)', C.d, 1); sg(x, [px + 14, py + 14], [px + cs - 14, py + cs - 14], C.d, 2); sg(x, [px + cs - 14, py + 14], [px + 14, py + cs - 14], C.d, 2); continue; } const A = o.A(i, j), B = o.B(i, j); rc(x, px + 3, py + 3, cs - 6, cs - 6, mk && A && B ? 'rgba(95,208,138,.80)' : B ? 'rgba(111,182,255,.45)' : 'rgba(255,255,255,.05)', A ? C.y : C.d, A ? 5 : 1); if (o.bag) { ball(px + cs / 2 - 15, py + cs / 2, i, 11); ball(px + cs / 2 + 15, py + cs / 2, j, 11); } else tx(x, o.R[i] + o.Cc[j], px + cs / 2, py + cs / 2, 24, C.w); } }
      if (o.bag) { tx(x, 'lần sau', X0 + 2.5 * cs, 30, 20, C.d); tx(x, 'lần đầu', X0 - 100, Y0 + 2.5 * cs, 20, C.d); } const pa = s.a / s.n, pb = s.b / s.n;
      tx(x, 'P(A) = ' + s.a + '/' + s.n, L, 100, 30, C.y, 'left', 800); tx(x, 'P(B) = ' + s.b + '/' + s.n, L, 150, 30, C.b, 'left', 800); tx(x, 'P(A) · P(B) = ' + f3(pa * pb), L, 230, 28, C.w, 'left', 700); tx(x, 'P(AB) = ' + (mk ? s.ab + '/' + s.n + ' = ' + f3(s.ab / s.n) : '?'), L, 290, 30, C.g, 'left', 800);
      tx(x, 'A và B:', L, 390, 26, C.w, 'left'); tx(x, S.show ? (Math.abs(s.ab / s.n - pa * pb) < 1e-9 ? 'độc lập' : 'không độc lập') : '?', L, 440, 40, C.o, 'left', 800); },
    p: 'Hai biến cố A và B gọi là độc lập nếu việc xảy ra hay không xảy ra của biến cố này không ảnh hưởng tới xác suất xảy ra của biến cố kia. Công thức nhân xác suất cho hai biến cố độc lập: P(AB) = P(A) · P(B). Ngược lại, nếu P(AB) ≠ P(A) · P(B) thì A và B không độc lập.',
    ans: 'Xúc xắc và đồng xu: P(AB) = 3/12 = 1/2 · 1/2: độc lập. Có hoàn lại: 9/25 = 3/5 · 3/5: độc lập. Không hoàn lại: P(AB) = 6/20 = 0,3 ≠ 0,36: không độc lập.' };
});

/* ---------- Sơ đồ hình cây với xác suất ---------- */
sim('so-do-hinh-cay-xac-suat', L10, '🌳', 'Sơ đồ hình cây: hai xạ thủ', 'Hai xạ thủ bắn độc lập vào một mục tiêu. Ghi xác suất lên từng nhánh của sơ đồ hình cây: nhân dọc theo đường đi, cộng các đường đi thuận lợi', E => {
  const { S, x } = E; Object.assign(S, { k: 0, p: 0.7, r: 0.6, mk: 0 }); const EV = [{ n: 'Cả hai cùng trúng', L: [1, 0, 0, 0] }, { n: 'Đúng một người trúng', L: [0, 1, 1, 0] }, { n: 'Ít nhất một người trúng', L: [1, 1, 1, 0] }];
  const leaf = () => [S.p * S.r, S.p * (1 - S.r), (1 - S.p) * S.r, (1 - S.p) * (1 - S.r)], ans = () => leaf().reduce((s, v, i) => s + v * EV[S.k].L[i], 0);
  return { tt: () => `Xác suất để ${EV[S.k].n.toLowerCase()} là bao nhiêu?`,
    chips: () => EV.map((o, i) => [o.n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Xạ thủ thứ nhất bắn trúng với xác suất ${f2(S.p)}, xạ thủ thứ hai với xác suất ${f2(S.r)}; hai người bắn độc lập, mỗi người một viên. <b>Dự đoán: xác suất để ${EV[S.k].n.toLowerCase()} bằng bao nhiêu? Có phải ${S.k === 2 ? f2(S.p) + ' + ' + f2(S.r) + ' = ' + f2(S.p + S.r) : f2(S.p) + ' · ' + f2(S.r)} không?</b>`,
    c: () => { const l = leaf(); return `Mỗi đường đi từ gốc đến ngọn là một biến cố giao của hai biến cố độc lập nên xác suất của nó bằng <b>tích</b> các xác suất trên đường đi: ${f3(l[0])}; ${f3(l[1])}; ${f3(l[2])}; ${f3(l[3])} (tổng bằng 1). Các đường đi khác nhau là các biến cố xung khắc nên <b>cộng</b> xác suất các đường đi thuận lợi: P = ${l.filter((_, i) => EV[S.k].L[i]).map(f3).join(' + ')} = <b>${f3(ans())}</b>.${S.k === 2 ? ` Cách khác: lấy 1 trừ xác suất “cả hai cùng trượt”: 1 − ${f3(l[3])} = ${f3(1 - l[3])}. Cộng thẳng ${f2(S.p)} + ${f2(S.r)} là sai vì trường hợp cả hai cùng trúng bị tính hai lần.` : ''}`; },
    btns: () => [[S.mk ? '🙈 Ẩn xác suất các ngọn' : '✖ Nhân dọc theo từng đường đi', () => { S.mk = 1 - S.mk; }, 'pri']],
    extra: () => [E.sl('Xạ thủ 1 trúng', 0.1, 0.9, 0.05, 'p', v => f2(v)), E.sl('Xạ thủ 2 trúng', 0.1, 0.9, 0.05, 'r', v => f2(v))],
    top: () => EV[S.k].n + (S.show ? ' · P = ' + f3(ans()) : ''),
    draw() { const mk = S.mk || S.show, R0 = [110, 300], N1 = [[380, 170], [380, 430]], N2 = [[660, 100], [660, 240], [660, 360], [660, 500]], l = leaf(), L = 900, pr = [S.p, 1 - S.p], qr = [S.r, 1 - S.r];
      const br = (a, b, v, hit, on) => { sg(x, a, b, on ? C.g : C.d, on ? 6 : 3); const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; tx(x, f2(v), m[0], m[1] - 20, 24, hit ? C.y : C.r, 'center', 800); }, node = (p, s, hit) => { circ(x, p, 40, C.w, 3, hit ? 'rgba(255,216,74,.30)' : 'rgba(255,122,106,.30)'); tx(x, s, p[0], p[1], 21, C.w, 'center', 800); };
      N1.forEach((p, i) => { const on = S.show && (EV[S.k].L[2 * i] || EV[S.k].L[2 * i + 1]); br(R0, p, pr[i], !i, on); [0, 1].forEach(j => br(p, N2[2 * i + j], qr[j], !j, S.show && EV[S.k].L[2 * i + j])); });
      dot(x, R0, 10, C.w); N1.forEach((p, i) => node(p, i ? 'trượt' : 'trúng', !i)); N2.forEach((p, i) => { node(p, i % 2 ? 'trượt' : 'trúng', !(i % 2)); tx(x, mk ? f3(l[i]) : '?', p[0] + 58, p[1], 28, S.show && EV[S.k].L[i] ? C.g : C.w, 'left', 800); });
      tx(x, 'Xạ thủ 1', 380, 44, 22, C.d); tx(x, 'Xạ thủ 2', 660, 44, 22, C.d); tx(x, EV[S.k].n, L, 120, 28, C.b, 'left', 800); tx(x, 'Xác suất:', L, 240, 28, C.w, 'left'); tx(x, S.show ? f3(ans()) : '?', L, 300, 54, C.g, 'left', 800); },
    p: 'Trên sơ đồ hình cây, xác suất của một kết quả (một đường đi từ gốc tới ngọn) bằng tích các xác suất ghi trên các nhánh của đường đi đó (công thức nhân cho các biến cố độc lập). Xác suất của một biến cố bằng tổng xác suất các đường đi thuận lợi cho nó (công thức cộng cho các biến cố xung khắc).',
    note: 'Xác suất bắn trúng của hai xạ thủ là số liệu giả định.',
    ans: 'p₁ = 0,7; p₂ = 0,6: cả hai trúng 0,42; đúng một người trúng 0,28 + 0,18 = 0,46; ít nhất một người trúng 1 − 0,12 = 0,88.' };
});

/* ---------- Tính xác suất bằng phương pháp tổ hợp ---------- */
sim('xac-suat-bang-to-hop', L10, '🔴', 'Xác suất bằng phương pháp tổ hợp', 'Lấy ngẫu nhiên ba viên bi từ hộp có bi đỏ và bi xanh. Đếm số cách chọn bằng tổ hợp để tính xác suất, rồi cho máy lấy thử một nghìn lần để đối chiếu', E => {
  const { S, x } = E; Object.assign(S, { k: 0, r: 5, b: 4, run: null }); const Cn = (n, k) => { if (k < 0 || k > n) return 0; let v = 1; for (let i = 0; i < k; i++) v = v * (n - i) / (i + 1); return Math.round(v); };
  const EV = [{ n: 'Cả ba bi đều đỏ', f: () => Cn(S.r, 3), t: () => `C(${S.r}; 3) = ${Cn(S.r, 3)}`, ok: k => k === 3 }, { n: 'Đúng hai đỏ, một xanh', f: () => Cn(S.r, 2) * S.b, t: () => `C(${S.r}; 2) · C(${S.b}; 1) = ${Cn(S.r, 2)} · ${S.b} = ${Cn(S.r, 2) * S.b}`, ok: k => k === 2 }, { n: 'Có ít nhất một bi xanh', f: () => Cn(S.r + S.b, 3) - Cn(S.r, 3), t: () => `C(${S.r + S.b}; 3) − C(${S.r}; 3) = ${Cn(S.r + S.b, 3) - Cn(S.r, 3)}`, ok: k => k < 3 }];
  const tot = () => Cn(S.r + S.b, 3), go = () => { let c = 0; const n = S.r + S.b; for (let t = 0; t < 1000; t++) { const a = Array.from({ length: n }, (_, i) => i); let red = 0; for (let i = 0; i < 3; i++) { const j = i + Math.floor(Math.random() * (n - i)); [a[i], a[j]] = [a[j], a[i]]; if (a[i] < S.r) red++; } if (EV[S.k].ok(red)) c++; } S.run = c; };
  return { tt: () => `Lấy 3 bi: xác suất để ${EV[S.k].n.toLowerCase()}?`,
    chips: () => EV.map((o, i) => [o.n, () => { S.k = i; S.run = null; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Hộp có ${S.r} bi đỏ và ${S.b} bi xanh cùng kích thước. Lấy ngẫu nhiên đồng thời 3 bi. <b>Dự đoán: có bao nhiêu cách lấy 3 bi? Bao nhiêu cách trong đó thoả “${EV[S.k].n.toLowerCase()}”? Xác suất bằng bao nhiêu?</b>`,
    c: () => { const o = EV[S.k], p = o.f() / tot(); return `Lấy đồng thời 3 bi từ ${S.r + S.b} bi, không kể thứ tự: n(Ω) = C(${S.r + S.b}; 3) = <b>${tot()}</b>. Số kết quả thuận lợi: ${o.t()}. Vậy <b>P = ${o.f()}/${tot()} ≈ ${f3(p)}</b>.${S.k === 2 ? ' “Ít nhất một bi xanh” là biến cố đối của “cả ba bi đều đỏ” nên tính nhanh bằng P = 1 − P(cả ba đỏ).' : ''}${S.run != null ? ` Máy lấy thử 1000 lần được ${S.run} lần thoả, tần suất ${f3(S.run / 1000)}: gần với xác suất tính được.` : ''}`; },
    btns: () => [['🎲 Cho máy lấy thử 1000 lần', go, 'pri']],
    extra: () => [E.sl('Số bi đỏ', 3, 7, 1, 'r', v => String(v)), E.sl('Số bi xanh', 2, 6, 1, 'b', v => String(v))],
    top: () => `${S.r} đỏ, ${S.b} xanh` + (S.run != null ? ` · thử 1000 lần: ${S.run} lần thoả` : ''),
    draw() { const n = S.r + S.b, L = 900, o = EV[S.k]; rc(x, 120, 130, 620, 330, 'rgba(255,255,255,.05)', C.d, 4); tx(x, 'Hộp bi', 430, 104, 24, C.d);
      for (let i = 0; i < n; i++) { const col = i % 7, row = Math.floor(i / 7); circ(x, [190 + col * 80, 220 + row * 110], 32, C.w, 3, i < S.r ? C.r : C.b); } tx(x, 'Lấy ngẫu nhiên 3 bi', 430, 500, 26, C.y, 'center', 700);
      if (S.run != null) { rc(x, 120, 528, 620, 22, 'rgba(255,255,255,.08)', C.d, 2); rc(x, 120, 528, 620 * S.run / 1000, 22, C.g, null); tx(x, 'tần suất ' + f3(S.run / 1000), 750, 539, 20, C.g, 'left', 700); }
      tx(x, o.n, L, 100, 28, C.b, 'left', 800); tx(x, 'Số cách lấy 3 bi:', L, 180, 26, C.w, 'left'); tx(x, S.show ? String(tot()) : '?', L + 250, 180, 32, C.w, 'left', 800); tx(x, 'Số cách thuận lợi:', L, 240, 26, C.w, 'left'); tx(x, S.show ? String(o.f()) : '?', L + 250, 240, 32, C.y, 'left', 800); tx(x, 'Xác suất:', L, 330, 26, C.w, 'left'); tx(x, S.show ? o.f() + '/' + tot() + ' ≈ ' + f3(o.f() / tot()) : '?', L, 385, 40, C.g, 'left', 800); },
    p: 'Trong phép thử có các kết quả đồng khả năng: P(A) = n(A)/n(Ω). Dùng quy tắc cộng, quy tắc nhân, chỉnh hợp, tổ hợp để đếm n(Ω) và n(A). Biến cố đối: P(Ā) = 1 − P(A).',
    note: 'Kết quả “lấy thử 1000 lần” là mô phỏng ngẫu nhiên của máy nên mỗi lần bấm cho một con số hơi khác.',
    ans: '5 đỏ, 4 xanh: n(Ω) = C(9; 3) = 84. Cả ba đỏ: 10/84 ≈ 0,119. Hai đỏ một xanh: 40/84 ≈ 0,476. Ít nhất một xanh: 74/84 ≈ 0,881.' };
});
})();
