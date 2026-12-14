/* Toán 8 – Tam giác đồng dạng, hình đồng dạng, biểu đồ thống kê, xác suất thực nghiệm */
(function () {
'use strict';
const { clamp } = Lab.u, { tx, el } = Lab.k6, { C, fm, pg, sg, dot, rc, sim, ang, arc, vlab, len, mix, cen } = Lab.km;
const PAL = ['#6fb6ff', '#ffd84a', '#5fd08a', '#ff7a6a', '#c59bff', '#ffa94d'];

/* ---------- Hai tam giác đồng dạng và các trường hợp đồng dạng ---------- */
sim('tam-giac-dong-dang', 'Tam giác đồng dạng', '🔻', 'Hai tam giác đồng dạng', 'Phóng to, thu nhỏ một tam giác theo tỉ số k: các góc giữ nguyên, các cạnh tỉ lệ; chỉ cần kiểm tra những yếu tố nào để kết luận đồng dạng', E => {
  const { S, x } = E, T0 = [[235, 207], [110, 480], [470, 480]], LN = [5, 6, 6], NM = ['A', 'B', 'C']; Object.assign(S, { k: 1.3, m: 0 });
  const CS = [['Cạnh – cạnh – cạnh', 'ba cạnh của tam giác này <b>tỉ lệ</b> với ba cạnh của tam giác kia'], ['Cạnh – góc – cạnh', 'hai cạnh của tam giác này tỉ lệ với hai cạnh của tam giác kia và <b>hai góc tạo bởi các cặp cạnh đó bằng nhau</b>'], ['Góc – góc', '<b>hai góc</b> của tam giác này lần lượt bằng hai góc của tam giác kia']];
  return { tt: 'Phóng to hay thu nhỏ một tam giác thì cái gì giữ nguyên, cái gì thay đổi?',
    chips: () => CS.map((c, i) => [c[0], () => { S.m = i; }, S.m === i ? 'on' : '']),
    q: () => 'Tam giác A′B′C′ có ba cạnh gấp k lần ba cạnh tương ứng của tam giác ABC. Kéo k. <b>Dự đoán: các góc của hai tam giác thế nào với nhau? Để kết luận hai tam giác đồng dạng có cần kiểm tra đủ ba cặp cạnh và ba cặp góc không?</b>',
    c: () => `Hai tam giác <b>đồng dạng</b> khi ba cặp góc tương ứng bằng nhau và ba cặp cạnh tương ứng tỉ lệ; tỉ số k = ${fm(S.k)} gọi là <b>tỉ số đồng dạng</b> (k = 1 thì hai tam giác bằng nhau). Không cần kiểm tra hết: trường hợp <b>${CS[S.m][0].toLowerCase()}</b> chỉ cần ${CS[S.m][1]}. Với hai tam giác vuông chỉ cần thêm một cặp góc nhọn bằng nhau, hoặc hai cặp cạnh tương ứng tỉ lệ. Tỉ số chu vi của hai tam giác đồng dạng cũng bằng k.`,
    extra: () => [E.sl('Tỉ số đồng dạng k', 0.5, 1.5, 0.1, 'k', v => fm(v))],
    top: () => S.k === 1 ? 'k = 1: hai tam giác bằng nhau' : `ΔA′B′C′ đồng dạng với ΔABC theo tỉ số k = ${fm(S.k)}`,
    draw() { const k = S.k, m = S.m, T1 = T0.map(p => [640 + (p[0] - 110) * k, 480 + (p[1] - 480) * k]), A0 = [ang(T0[0], T0[1], T0[2]), ang(T0[1], T0[0], T0[2]), ang(T0[2], T0[0], T0[1])].map(Math.round), sides = [[0, 1], [1, 2], [2, 0]], useS = [[1, 1, 1], [1, 0, 1], [0, 0, 0]][m], useA = [[0, 0, 0], [1, 0, 0], [0, 1, 1]][m];
      [[T0, 1, '', C.b], [T1, k, '′', C.y]].forEach(q => { const t = q[0], c = cen(t); pg(x, t, 'rgba(255,255,255,.08)', null); useA.forEach((u, i) => { if (u) { arc(x, t[i], t[(i + 1) % 3], t[(i + 2) % 3], 44 * Math.min(1, q[1] + 0.3), C.r, 'rgba(255,122,106,.45)'); const p = mix(t[i], c, 0.42); tx(x, A0[i] + '°', p[0], p[1], 22, C.w, 'center', 700); } });
        sides.forEach((s, i) => { sg(x, t[s[0]], t[s[1]], useS[i] ? q[3] : 'rgba(255,255,255,.4)', useS[i] ? 7 : 3); if (useS[i]) { const p = mix(t[s[0]], t[s[1]], 0.5), d = [p[0] - c[0], p[1] - c[1]], l = Math.hypot(d[0], d[1]); tx(x, fm(LN[i] * q[1], 2), p[0] + d[0] / l * 30, p[1] + d[1] / l * 26, 26, q[3], 'center', 800); } });
        t.forEach((p, i) => vlab(x, NM[i] + q[2], p, c, C.w, 30)); });
      const Y = 548; if (m < 2) tx(x, (m ? 'A′B′/AB = C′A′/CA = ' : 'A′B′/AB = B′C′/BC = C′A′/CA = ') + fm(k) + (m ? '   và   góc A′ = góc A' : ''), 700, Y, 30, C.w, 'center', 700); else tx(x, 'góc B′ = góc B   và   góc C′ = góc C', 700, Y, 30, C.w, 'center', 700); },
    p: 'Kí hiệu: ΔA′B′C′ ∽ ΔABC. Viết đúng thứ tự các đỉnh tương ứng thì đọc ngay được các cặp cạnh tỉ lệ và các cặp góc bằng nhau.',
    note: 'Số đo góc được làm tròn đến độ.',
    ans: 'Ba trường hợp đồng dạng: c.c.c, c.g.c, g.g.<br>Với k = 1,3: các cạnh 5; 6; 6 thành 6,5; 7,8; 7,8; các góc giữ nguyên.' };
});

/* ---------- Đo gián tiếp chiều cao bằng bóng nắng ---------- */
sim('do-chieu-cao-bang-bong', 'Tam giác đồng dạng', '🌳', 'Đo chiều cao bằng bóng nắng', 'Cùng một lúc, đo bóng của một cọc 2 m và bóng của cây: hai tam giác vuông đồng dạng cho biết chiều cao của cây mà không cần trèo lên', E => {
  const { S, x } = E, HS = [6, 8, 10], NM = ['Cây bàng', 'Cột cờ', 'Cây dừa'], U = 44, GY = 500, TX = 990, PX = 1310; Object.assign(S, { k: 0, sb: 1.5 });
  return { tt: 'Không trèo lên, làm sao biết cây cao bao nhiêu?',
    chips: () => NM.map((n, i) => [n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Cắm một cọc thẳng đứng cao 2 m gần ${NM[S.k].toLowerCase()}. Cùng một lúc, đo được bóng của cọc dài ${fm(S.sb)} m và bóng của ${NM[S.k].toLowerCase()} dài ${fm(HS[S.k] * S.sb / 2, 2)} m. <b>Dự đoán: ${NM[S.k].toLowerCase()} cao bao nhiêu mét? Hai tam giác nào đồng dạng với nhau, vì sao?</b>`,
    c: () => { const H = HS[S.k], ls = H * S.sb / 2; return `Các tia nắng coi như <b>song song</b> nên chúng tạo với mặt đất các góc bằng nhau. Hai tam giác vuông (vật – bóng – tia nắng) có một cặp góc nhọn bằng nhau nên <b>đồng dạng</b> (góc – góc). Suy ra chiều cao / 2 = ${fm(ls, 2)} / ${fm(S.sb)}, tức chiều cao = 2 · ${fm(ls, 2)} : ${fm(S.sb)} = <b>${H} m</b>. Đổi giờ đo (bóng dài hay ngắn) thì kết quả vẫn như cũ.`; },
    extra: () => [E.sl('Bóng của cọc (đổi theo giờ trong ngày)', 1, 3, 0.5, 'sb', v => fm(v) + ' m')],
    top: () => `${NM[S.k]} cao ${S.show ? HS[S.k] : '?'} m`,
    draw() { const H = HS[S.k], sb = S.sb, ls = H * sb / 2, ty = GY - H * U, tip = TX - ls * U, py = GY - 2 * U, ptip = PX - sb * U;
      el(x, 1320, 62, 34, 34, C.y); sg(x, [60, GY], [1380, GY], '#7a8f5a', 8);
      pg(x, [[TX, ty], [TX, GY], [tip, GY]], 'rgba(255,216,74,.14)', null); pg(x, [[PX, py], [PX, GY], [ptip, GY]], 'rgba(255,216,74,.14)', null);
      sg(x, [tip, GY], [TX, GY], '#2a3350', 12); sg(x, [ptip, GY], [PX, GY], '#2a3350', 12); sg(x, [TX + 60, ty - 60 * 2 / sb], [tip, GY], C.y, 3, [12, 8]); sg(x, [PX + 30, py - 30 * 2 / sb], [ptip, GY], C.y, 3, [12, 8]);
      if (S.k === 1) { sg(x, [TX, GY], [TX, ty], '#cfd5dd', 8); pg(x, [[TX, ty], [TX + 74, ty + 24], [TX, ty + 48]], C.r, null); } else { sg(x, [TX, GY], [TX, ty + 50], '#8a5a34', 16); el(x, TX, ty + 56, 66, 56, '#3fa34a', '#2a7a35', 4); }
      sg(x, [PX, GY], [PX, py], C.o, 9); arc(x, [tip, GY], [TX, GY], [TX, ty], 54, C.r, 'rgba(255,122,106,.4)'); arc(x, [ptip, GY], [PX, GY], [PX, py], 40, C.r, 'rgba(255,122,106,.4)');
      rc(x, TX - 18, GY - 18, 18, 18, null, C.w, 2); rc(x, PX - 14, GY - 14, 14, 14, null, C.w, 2);
      tx(x, `bóng: ${fm(ls, 2)} m`, (TX + tip) / 2, GY + 36, 28, C.w); tx(x, `bóng: ${fm(sb)} m`, (PX + ptip) / 2 - 10, GY + 36, 26, C.w); tx(x, 'cọc 2 m', PX - 74, py - 34, 24, C.o); tx(x, S.show ? H + ' m' : '? m', TX + 26, (GY + ty) / 2 + 40, 36, C.g, 'left', 800);
      tx(x, 'Tia nắng song song', 330, 70, 28, C.y, 'left'); if (S.show) tx(x, `chiều cao / 2 = ${fm(ls, 2)} / ${fm(sb)}`, 110, 140, 32, C.w, 'left', 700); },
    p: 'Đây là cách đo gián tiếp chiều cao của vật bằng tam giác đồng dạng. Cũng có thể dùng gương đặt trên mặt đất hoặc thước ngắm thay cho bóng nắng.',
    note: 'Phải đo hai bóng cùng một lúc và trên nền đất phẳng; cọc và vật cần đo đều thẳng đứng.',
    ans: 'Chiều cao = 2 · (bóng của vật) : (bóng của cọc).<br>Cây bàng 6 m, cột cờ 8 m, cây dừa 10 m.' };
});

/* ---------- Hình đồng dạng phối cảnh (hình vị tự) ---------- */
sim('hinh-dong-dang-phoi-canh', 'Hình đồng dạng', '🔦', 'Hình đồng dạng phối cảnh', 'Kéo dài các tia từ tâm O qua từng đỉnh theo cùng một tỉ số k để phóng to hoặc thu nhỏ một hình mà không làm méo', E => {
  const { S, x } = E, O = [130, 300], SH = [['Tam giác', [[200, -60], [330, 40], [190, 90]]], ['Ngôi nhà', [[180, 60], [180, -40], [250, -108], [320, -40], [320, 60]]], ['Mũi tên', [[170, -24], [270, -24], [270, -64], [340, 8], [270, 80], [270, 40], [170, 40]]]]; Object.assign(S, { k: 2, m: 0 });
  return { tt: 'Phóng to một hình mà không làm méo bằng cách nào?',
    chips: () => SH.map((s, i) => [s[0], () => { S.m = i; }, S.m === i ? 'on' : '']),
    q: () => 'Từ tâm O kẻ các tia qua từng đỉnh của hình xanh. Trên mỗi tia lấy điểm mới sao cho <b>OA′ = k · OA</b>. Kéo k. <b>Dự đoán: hình vàng có hình dạng thế nào so với hình xanh? Mỗi cạnh dài gấp mấy lần? Khi k nhỏ hơn 1 thì sao?</b>',
    c: () => `Hình vàng là <b>hình đồng dạng phối cảnh</b> (hình vị tự) của hình xanh với tâm O, tỉ số k = ${fm(S.k, 2)}: hình dạng giữ nguyên, các góc bằng nhau, các cạnh tương ứng <b>song song</b> và dài gấp <b>k lần</b>. k > 1: phóng to; k < 1: thu nhỏ; k = 1: hai hình trùng nhau. Hai hình gọi là <b>đồng dạng</b> nếu hình này bằng một hình đồng dạng phối cảnh của hình kia. Bản đồ, ảnh phóng to, bóng trên màn chiếu là những hình đồng dạng với vật thật.`,
    extra: () => [E.sl('Tỉ số k', 0.5, 2.5, 0.25, 'k', v => fm(v, 2))],
    top: () => S.k === 1 ? 'k = 1: hai hình trùng nhau' : S.k > 1 ? `Phóng to ${fm(S.k, 2)} lần` : `Thu nhỏ: k = ${fm(S.k, 2)}`,
    draw() { const k = S.k, P0 = SH[S.m][1].map(p => [O[0] + p[0], O[1] + p[1]]), P1 = SH[S.m][1].map(p => [O[0] + p[0] * k, O[1] + p[1] * k]), L = 1040;
      P0.forEach((p, i) => sg(x, O, mix(O, p, Math.max(1, k) + 0.12), 'rgba(255,255,255,.35)', 2, [8, 8])); pg(x, P1, 'rgba(255,216,74,.3)', C.y, 5); pg(x, P0, 'rgba(111,182,255,.45)', C.b, 5); P1.forEach(p => dot(x, p, 7, C.y)); P0.forEach(p => dot(x, p, 7, C.b)); dot(x, O, 12, C.r); tx(x, 'O', O[0] - 6, O[1] + 40, 32, C.r, 'center', 800);
      tx(x, 'A', P0[0][0] - 6, P0[0][1] - 26, 26, C.b, 'center', 800); tx(x, 'B', P0[1][0] + 6, P0[1][1] + (S.m ? -26 : 30), 26, C.b, 'center', 800); if (k !== 1) { tx(x, 'A′', P1[0][0] - 6, P1[0][1] - 28, 28, C.y, 'center', 800); tx(x, 'B′', P1[1][0] + 8, P1[1][1] + (S.m ? -28 : 32), 28, C.y, 'center', 800); }
      const d = len(P0[0], P0[1]) / 50; tx(x, 'k = ' + fm(k, 2), L, 120, 44, C.y, 'left', 800); tx(x, `OA′ / OA = ${fm(k, 2)}`, L, 210, 30, C.w, 'left'); tx(x, `AB = ${fm(d, 2)}`, L, 290, 30, C.b, 'left'); tx(x, `A′B′ = ${S.show ? fm(d * k, 2) : '?'}`, L, 340, 30, C.y, 'left'); if (S.show) tx(x, `A′B′ / AB = ${fm(k, 2)}`, L, 420, 30, C.g, 'left', 800); },
    p: 'Hình đồng dạng xuất hiện rất nhiều trong tự nhiên, nghệ thuật, kiến trúc và công nghệ: các tầng tháp, búp bê lồng nhau, hoa văn lặp lại theo tỉ lệ, bản vẽ thu nhỏ của một tòa nhà.',
    ans: 'A′B′ = k · AB và A′B′ ∥ AB.<br>k = 2: mỗi cạnh dài gấp đôi; k = 0,5: mỗi cạnh còn một nửa.' };
});

/* ---------- Biểu diễn cùng một dữ liệu bằng các dạng biểu đồ khác nhau ---------- */
sim('chon-bieu-do', 'Biểu đồ thống kê', '📊', 'Chọn biểu đồ cho dữ liệu', 'Chuyển cùng một bảng số liệu sang biểu đồ cột, biểu đồ đoạn thẳng, biểu đồ hình quạt tròn để xem dạng nào phù hợp với mục đích nào', E => {
  const { S, x } = E; Object.assign(S, { k: 0, v: 0 });
  const DS = [{ t: 'Môn thể thao yêu thích của 40 học sinh lớp 8A', u: 'học sinh', c: ['Bóng đá', 'Cầu lông', 'Bơi lội', 'Bóng rổ'], s: [[16, 10, 8, 6]], mx: 20, st: 5, best: 'biểu đồ <b>cột</b> (so sánh số lượng) hoặc biểu đồ <b>hình quạt tròn</b> (thấy mỗi môn chiếm bao nhiêu phần trăm cả lớp)', fit: [1, 1, 0, 1], why: ['', '', 'Các môn thể thao không xếp theo thời gian nên việc nối các điểm không có ý nghĩa.', ''] },
    { t: 'Số lượt mượn sách của thư viện trong 6 tháng', u: 'lượt', c: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6'], s: [[120, 150, 135, 180, 210, 240]], mx: 250, st: 50, best: 'biểu đồ <b>đoạn thẳng</b> (thấy rõ xu hướng tăng, giảm theo thời gian); biểu đồ cột cũng dùng được', fit: [1, 1, 1, 0], why: ['', '', '', 'Mục đích là xem sự thay đổi theo thời gian chứ không phải tỉ lệ của từng tháng so với tổng.'] },
    { t: 'Số học sinh nam, nữ tham gia câu lạc bộ thể thao', u: 'học sinh', c: ['Khối 6', 'Khối 7', 'Khối 8', 'Khối 9'], s: [[18, 22, 15, 20], [20, 19, 21, 17]], sn: ['Nam', 'Nữ'], mx: 25, st: 5, best: 'biểu đồ <b>cột kép</b> (so sánh hai dãy số liệu nam và nữ ở từng khối)', fit: [1, 1, 0, 0], why: ['', '', 'Các khối lớp không phải là các mốc thời gian nối tiếp của cùng một đối tượng.', 'Một hình quạt tròn chỉ biểu diễn được một dãy số liệu so với tổng của dãy đó.'] }];
  const VW = ['Bảng thống kê', 'Biểu đồ cột', 'Biểu đồ đoạn thẳng', 'Biểu đồ hình quạt tròn'], X0 = 130, X1 = 900, Y0 = 470, Y1 = 110;
  return { tt: 'Cùng một dữ liệu, dạng biểu diễn nào giúp người xem dễ hiểu nhất?',
    chips: () => DS.map((d, i) => [['Sở thích', 'Theo tháng', 'Nam và nữ'][i], () => { S.k = i; S.v = 0; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => `Bảng số liệu: <b>${DS[S.k].t}</b>. Lần lượt chuyển sang từng dạng biểu đồ. <b>Dự đoán: dạng biểu đồ nào phù hợp nhất với bảng số liệu này? Dạng nào không nên dùng, vì sao?</b>`,
    c: () => `Với dữ liệu này nên dùng ${DS[S.k].best}. Cách chọn: <b>biểu đồ cột</b> để so sánh các số liệu với nhau; <b>cột kép</b> để so sánh hai dãy số liệu cùng loại; <b>đoạn thẳng</b> để thấy sự thay đổi theo thời gian; <b>hình quạt tròn</b> để thấy tỉ lệ phần trăm của từng phần so với toàn thể. Khi chuyển dạng biểu diễn, số liệu không được thay đổi.`,
    btns: () => VW.map((v, i) => [i === 1 && S.k === 2 ? 'Biểu đồ cột kép' : v, () => { S.v = i; }, S.v === i ? 'pri' : '']),
    top: () => DS[S.k].t,
    draw() { const d = DS[S.k], v = S.v, n = d.c.length, ns = d.s.length, Yv = t => Y0 - t / d.mx * (Y0 - Y1), L = 960; tx(x, d.t, 520, 50, 30, C.w, 'center', 800);
      if (v === 0) { const cw = Math.min(150, 760 / (n + 1)), rh = 74, tw = cw * (n + 1), bx = 520 - tw / 2, by = 170; for (let r = 0; r <= ns; r++) for (let c = 0; c <= n; c++) { rc(x, bx + c * cw, by + r * rh, cw, rh, !r || !c ? 'rgba(255,255,255,.12)' : null, C.d, 2); const s = !r ? (c ? d.c[c - 1] : '') : c ? String(d.s[r - 1][c - 1]) : (d.sn ? d.sn[r - 1] : 'Số ' + d.u); tx(x, s, bx + (c + 0.5) * cw, by + (r + 0.5) * rh, !r || !c ? 22 : 30, !r || !c ? C.y : C.w, 'center', 700); } }
      else if (v < 3) { for (let t = 0; t <= d.mx; t += d.st) { sg(x, [X0, Yv(t)], [X1, Yv(t)], t ? C.grid : C.w, t ? 2 : 4); tx(x, String(t), X0 - 14, Yv(t), 22, C.d, 'right'); } sg(x, [X0, Y0], [X0, Y1 - 20], C.w, 4); const gw = (X1 - X0) / n;
        d.c.forEach((c, i) => tx(x, c, X0 + (i + 0.5) * gw, Y0 + 30, 24, C.w));
        d.s.forEach((sr, j) => { if (v === 1) sr.forEach((t, i) => { const bw = gw * 0.56 / ns, px = X0 + (i + 0.5) * gw - bw * ns / 2 + j * bw; rc(x, px, Yv(t), bw - 4, Y0 - Yv(t), PAL[j], C.k, 2); tx(x, String(t), px + bw / 2 - 2, Yv(t) - 18, 24, C.w, 'center', 700); });
          else { const pts = sr.map((t, i) => [X0 + (i + 0.5) * gw, Yv(t)]); pts.forEach((p, i) => { if (i) sg(x, pts[i - 1], p, PAL[j], 5); }); pts.forEach((p, i) => { dot(x, p, 10, PAL[j]); tx(x, String(sr[i]), p[0], p[1] - 26 - (ns > 1 && sr[i] < d.s[1 - j][i] ? -52 : 0), 24, C.w, 'center', 700); }); } });
        if (d.sn) d.sn.forEach((s, j) => { rc(x, L, 150 + j * 44, 30, 30, PAL[j], C.k, 2); tx(x, s, L + 44, 165 + j * 44, 26, C.w, 'left'); }); }
      else if (ns > 1) tx(x, 'Không vẽ được: có hai dãy số liệu', 520, 290, 34, C.r, 'center', 700);
      else { const sum = d.s[0].reduce((a, b) => a + b, 0), O = [420, 300], R = 175; let a0 = -Math.PI / 2; d.s[0].forEach((t, i) => { const sw = t / sum * 2 * Math.PI; x.beginPath(); x.moveTo(O[0], O[1]); x.arc(O[0], O[1], R, a0, a0 + sw); x.closePath(); x.fillStyle = PAL[i]; x.fill(); x.strokeStyle = C.k; x.lineWidth = 3; x.stroke(); tx(x, fm(t / sum * 100, 1) + '%', O[0] + R * 0.64 * Math.cos(a0 + sw / 2), O[1] + R * 0.64 * Math.sin(a0 + sw / 2), 24, C.k, 'center', 800); a0 += sw; rc(x, 680, 180 + i * 44, 30, 30, PAL[i], C.k, 2); tx(x, d.c[i], 724, 195 + i * 44, 26, C.w, 'left'); }); }
      if (S.show && v) { tx(x, d.fit[v] ? '✔ Phù hợp' : '✘ Không phù hợp', L, 300, 34, d.fit[v] ? C.g : C.r, 'left', 800); const w = d.why[v].split(' '); let ln = '', yy = 350; x.font = '600 22px sans-serif'; w.forEach(q => { if (x.measureText(ln + q).width > 400) { tx(x, ln, L, yy, 22, C.w, 'left'); ln = ''; yy += 32; } ln += q + ' '; }); if (ln.trim()) tx(x, ln, L, yy, 22, C.w, 'left'); } },
    p: 'Một tập dữ liệu có thể biểu diễn bằng bảng thống kê, biểu đồ tranh, biểu đồ cột hoặc cột kép, biểu đồ đoạn thẳng, biểu đồ hình quạt tròn. Chọn dạng nào tùy vào điều muốn người xem nhận ra.',
    note: 'Các số liệu trong mô phỏng là số liệu minh họa, không phải số liệu điều tra thật.',
    ans: 'Sở thích: cột hoặc quạt tròn (40%; 25%; 20%; 15%).<br>Theo tháng: đoạn thẳng.<br>Nam và nữ: cột kép.' };
});

})();
