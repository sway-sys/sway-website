/* KHTN 9 – bổ sung (2) sau khi đối chiếu văn bản chương trình: tính chất vật lí của kim loại, tách kim loại, vỏ Trái Đất,
   phân loại hợp chất hữu cơ, mỏ dầu và nhiên liệu, chất béo, polymer và vật liệu polymer */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte;
const { tm, stick, tabs, ball, basic, fm, ANS, stream } = Lab.k, { pot, bubbles, flame, mixc, bench } = Lab.k9, { wall, txt } = Lab.kb;
const BK = [[0, 0], [1.2, 0], [1.3, 0.1], [1.3, 2.6], [1.38, 2.7]], Y0 = 3.9;
const bar = (g, x, hh, w, col) => { const q = Math.max(hh, 0.1), b = Lab.box(w, q, 0.6, M(col, 0.6), x, Y0 + q / 2, 0, 0.03); g.add(b); return b; };
const axis = g => stick(g, V(-7.4, Y0, 0), V(7.4, Y0, 0), 0.04, basic(0x8f98a8));
const front = id => { const a = Lab.sims, i = a.findIndex(s => s.id === id); if (i < 0) return; const s = a.splice(i, 1)[0], j = a.findIndex(x => x.group === s.group); a.splice(j < 0 ? a.length : j, 0, s); };
const drop = id => { const i = Lab.sims.findIndex(s => s.id === id); if (i >= 0) Lab.sims.splice(i, 1); };




/* ---------- Phân loại hợp chất: vô cơ, hydrocarbon, dẫn xuất ---------- */
Lab.register({
  id: 'phan-loai-huu-co', subject: 'khtn', group: 'KHTN 9 · Giới thiệu về hợp chất hữu cơ', icon: '🗂️', title: 'Vô cơ hay hữu cơ?', desc: 'Dựa vào công thức phân tử, xếp từng chất vào nhóm chất vô cơ, hydrocarbon hoặc dẫn xuất của hydrocarbon',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { i: 0, go: false, show: false }, A = { key: '' }, G = new T.Group(); wall(root); root.add(G); const lb = ctx.label('', V(0, 9.25, 0), 'red'); lb.pri = 4;
    const IT = [['CH₄', 1, 'methane'], ['CO₂', 0, 'carbon dioxide'], ['C₂H₅OH', 2, 'ethylic alcohol'], ['CaCO₃', 0, 'calcium carbonate'], ['C₂H₄', 1, 'ethylene'], ['CH₃COOH', 2, 'acetic acid'], ['NaHCO₃', 0, 'sodium hydrogencarbonate'], ['C₄H₁₀', 1, 'butane'], ['C₆H₁₂O₆', 2, 'glucose'], ['CO', 0, 'carbon monoxide'], ['CH₃Cl', 2, 'methyl chloride'], ['C₂H₆', 1, 'ethane']];
    const BN = ['Chất vô cơ', 'Hydrocarbon', 'Dẫn xuất của hydrocarbon'], BX = [-5.4, 0, 5.4];
    const WHY = ['là <b>chất vô cơ</b>. Tuy có carbon nhưng CO, CO₂, H₂CO₃ và các muối carbonate, hydrogencarbonate được xếp vào chất vô cơ.', 'chỉ gồm hai nguyên tố C và H → là <b>hydrocarbon</b>.', 'ngoài C và H còn có nguyên tố khác (O, Cl, N…) → là <b>dẫn xuất của hydrocarbon</b>.'];
    function scene() { Lab.clearGroup(G); const cur = IT[S.i], cnt = [0, 0, 0]; BN.forEach((t, b) => { G.add(Lab.box(4.9, 3.3, 0.2, M(S.go && cur[1] === b ? 0x3f6fd8 : 0x2b3a66, 0.7), BX[b], 4.95, -0.3, 0.1)); txt(G, t, BX[b], 7.0, 0.42, '#ffd84a'); });
      IT.forEach((it, i) => { if (i > S.i || (i === S.i && !S.go)) return; const b = it[1]; txt(G, it[0], BX[b], 6.1 - cnt[b] * 0.75, 0.5, i === S.i ? '#ffffff' : '#cfd6ea'); cnt[b]++; }); if (!S.go) txt(G, cur[0], 0, 8.15, 0.85, '#ffffff'); }
    function paint() { const c = IT[S.i]; lead(hud, paint, S, [], 'Chất ' + (S.i + 1) + '/' + IT.length + ': ' + c[0] + ' (' + c[2] + ')', '<b>Dự đoán: chất này là chất vô cơ hay hữu cơ? Nếu là hữu cơ thì là hydrocarbon hay dẫn xuất của hydrocarbon? Dựa vào đâu?</b>',
      '<b>' + c[0] + '</b> ' + WHY[c[1]] + ' <b>Hợp chất hữu cơ</b> là hợp chất của carbon (trừ CO, CO₂, muối carbonate…); <b>hóa học hữu cơ</b> là ngành hóa học nghiên cứu các hợp chất hữu cơ. Phân loại: <b>hydrocarbon</b> (chỉ có C, H) và <b>dẫn xuất của hydrocarbon</b> (có thêm O, N, Cl…). Trong hợp chất hữu cơ, C có hóa trị IV, H hóa trị I, O hóa trị II; các nguyên tử carbon nối với nhau thành mạch thẳng, mạch nhánh hoặc mạch vòng. Công thức phân tử cho biết thành phần nguyên tố và số nguyên tử; công thức cấu tạo cho biết thêm trật tự liên kết giữa các nguyên tử.',
      [[S.go ? (S.i < IT.length - 1 ? '▶ Chất tiếp theo' : '↺ Làm lại từ đầu') : '▶ Xếp vào nhóm', () => { if (S.go) { S.i = (S.i + 1) % IT.length; S.go = false; S.show = false; } else S.go = true; }, 'pri']]); }
    ctx.view([0, 5.8, 24], [0, 4.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Chất vô cơ hay hữu cơ? Hydrocarbon hay dẫn xuất?', 'KHTN 9 · Giới thiệu về hợp chất hữu cơ');
    ui.p(P, 'Mỗi lần hiện một công thức phân tử. Học sinh dự đoán, giáo viên bấm nút để xếp chất vào nhóm đúng.');
    Lab.details(P, ANS, 'Vô cơ: CO₂, CaCO₃, NaHCO₃, CO.<br>Hydrocarbon: CH₄, C₂H₄, C₄H₁₀, C₂H₆.<br>Dẫn xuất của hydrocarbon: C₂H₅OH, CH₃COOH, C₆H₁₂O₆, CH₃Cl.');
    paint();
    return { hudOnly: true, update() { const key = [S.i, S.go].join('|'); if (key !== A.key) { A.key = key; scene(); } lb.el.textContent = S.go ? IT[S.i][0] + ' → ' + BN[IT[S.i][1]].toLowerCase() : 'Xếp ' + IT[S.i][2] + ' vào nhóm nào?'; } };
  },
});
front('phan-loai-huu-co');

/* ---------- Mỏ dầu, khí thiên nhiên và nhiên liệu ---------- */
Lab.register({
  id: 'mo-dau-nhien-lieu', subject: 'khtn', group: 'KHTN 9 · Dầu mỏ và nhiên liệu', icon: '🛢️', title: 'Mỏ dầu, nhiên liệu', desc: 'Cấu tạo mỏ dầu và cách khai thác; thành phần khí thiên nhiên, khí mỏ dầu; dùng nhiên liệu rắn, lỏng, khí cho hiệu quả',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, k: 2, air: false, show: false }, A = { key: '', p: 0 }, G0 = new T.Group(), G = new T.Group(), FG = new T.Group(); wall(root); root.add(G0, G, FG); const lb = ctx.label('', V(0, 9.4, 0), 'red'); lb.pri = 4;
    G0.add(Lab.box(16, 3.7, 0.4, M(0x6a5038, 0.9), 0, 5.2, -0.6, 0.05), Lab.box(16, 0.3, 1.4, M(0x4a8a4a, 0.8), 0, 7.2, -0.2, 0.05), Lab.box(8, 0.6, 0.3, M(0x3f8fe0, 0.6), 0, 3.95, -0.3, 0.05), Lab.box(7.2, 0.9, 0.3, M(0x2a1c14, 0.6), 0, 4.7, -0.3, 0.05), Lab.box(5.6, 0.6, 0.3, M(0xe8e0a0, 0.6), 0, 5.45, -0.3, 0.05));
    txt(G0, 'nước mặn', -2.2, 3.95, 0.36); txt(G0, 'dầu mỏ', -2.2, 4.7, 0.4); txt(G0, 'khí mỏ dầu', -1.4, 5.45, 0.36, '#10182f'); txt(G0, 'lớp đá không thấm', -4.6, 6.3, 0.34, '#e8d8c0');
    const dm = M(0xb9c2d0, 0.5); [[1.2, 2], [2.8, 2]].forEach(([a, b]) => stick(G0, V(a, 7.35, 0), V(b, 8.8, 0), 0.05, dm)); stick(G0, V(1.6, 8.05, 0), V(2.4, 8.05, 0), 0.04, dm);
    const pipe = Lab.box(0.18, 1, 0.18, Lab.mat.metal(0xd0d6e0, 0.4), 2, 7, 0.1, 0.02); G0.add(pipe, Lab.cyl(0.8, 1.1, M(0x8f98a8, 0.6), 5.4, 7.9, 0, 24)); const oil = stream(G0, [V(2, 4.6, 0.25), V(2, 6.5, 0.25), V(2, 7.55, 0.25), V(3.4, 7.75, 0.25), V(4.7, 7.75, 0.25)], 12, 0x1a120c, 0.1);
    const fa = flame(FG, 0, 0, 1.7, 0xffa030), fb = flame(FG, 0, 0, 1.4, 0x4a9aff), smoke = bubbles(FG, 16, 0.16, 0x666a72), B = 3.7, TOP = [B + 1.3, B + 1.25, B + 0.45];
    const FU = [['Rắn', 'than, củi', 'Chẻ nhỏ củi, đập nhỏ than hoặc làm than tổ ong có nhiều lỗ để <b>tăng diện tích tiếp xúc</b> với không khí.'], ['Lỏng', 'xăng, dầu hỏa', 'Bếp dầu, đèn dầu dùng bấc; động cơ phun nhiên liệu thành sương để trộn đều với không khí.'], ['Khí', 'gas, khí thiên nhiên', 'Bếp gas có van chỉnh lượng gas và khe lấy không khí; ngọn lửa xanh là cháy hoàn toàn.']];
    function scene() { Lab.clearGroup(G);
      if (S.tab === 1) { axis(G); [['Khí thiên nhiên', 95, -3], ['Khí mỏ dầu', 75, 3]].forEach(([t, c, x]) => { txt(G, t, x, 3.45, 0.46, '#ffd84a'); if (S.go) { const h1 = c * 0.038, h2 = (100 - c) * 0.038; G.add(Lab.box(2, h1, 0.6, M(0x6dc8ff, 0.6), x, Y0 + h1 / 2, 0, 0.03), Lab.box(2, h2, 0.6, M(0xe0902a, 0.6), x, Y0 + h1 + h2 / 2, 0, 0.03)); txt(G, '≈ ' + c + '% CH₄', x, Y0 + h1 / 2, 0.42, '#10182f', 0.5); txt(G, (100 - c) + '% khác', x, Y0 + 3.8 + 0.35, 0.36); } else { G.add(Lab.box(2, 3.8, 0.6, M(0x2b3a66, 0.7), x, Y0 + 1.9, 0, 0.03)); txt(G, '?', x, Y0 + 1.9, 0.9, '#8f98a8', 0.5); } }); }
      if (S.tab === 2) { G.add(Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, B - 0.15, 0, 0.04)); if (S.k === 0) { G.add(Lab.cyl(1.0, 1.3, M(0x2a2a30, 0.9), 0, B + 0.65, 0, 28)); for (let i = 0; i < 7; i++) G.add(Lab.cyl(0.12, 0.04, basic(0xff7a3a), i ? Math.cos(i) * 0.6 : 0, B + 1.31, i ? Math.sin(i) * 0.6 : 0, 12)); }
        else if (S.k === 1) { G.add(Lab.cyl(0.9, 0.8, tm(0xd8c890, 0.7), 0, B + 0.4, 0, 28), Lab.cyl(0.35, 0.35, Lab.mat.metal(0xc8a040, 0.4), 0, B + 0.98, 0, 20), Lab.cyl(0.07, 0.25, M(0xf2f0e6, 0.8), 0, B + 1.2, 0, 8)); }
        else G.add(Lab.cyl(1.5, 0.3, Lab.mat.metal(0xb9c2d0, 0.4), 0, B + 0.15, 0, 32), Lab.cyl(0.6, 0.16, M(0x2a2a30, 0.6), 0, B + 0.38, 0, 24)); }
    }
    function paint() {
      const tb = tabs(S, ['Mỏ dầu', 'Thành phần khí', 'Sử dụng nhiên liệu'], () => { S.go = false; A.p = 0; });
      if (S.tab === 0) lead(hud, paint, S, tb, 'Lát cắt một mỏ dầu nằm sâu trong lòng đất', 'Dầu mỏ là chất lỏng sánh, màu nâu đen, không tan trong nước, nhẹ hơn nước; là hỗn hợp của nhiều hydrocarbon. <b>Dự đoán: vì sao trong mỏ, khí ở trên cùng, nước mặn ở dưới cùng? Khi khoan tới lớp dầu thì điều gì xảy ra?</b>',
        'Mỏ dầu có ba lớp xếp theo khối lượng riêng: trên cùng là <b>khí mỏ dầu</b> (khí đồng hành), giữa là <b>dầu lỏng</b>, dưới cùng là <b>nước mặn</b>. Khi khoan giếng tới lớp dầu, lúc đầu dầu <b>tự phun lên</b> do áp suất cao; về sau phải bơm nước hoặc khí xuống để đẩy dầu lên. Dầu thô được chưng cất thành khí hóa lỏng, xăng, dầu hỏa, dầu diesel, dầu nhờn, nhựa đường… – vừa là <b>nhiên liệu</b>, vừa là <b>nguyên liệu</b> quý cho công nghiệp hóa chất. Việt Nam có các mỏ dầu, khí ở thềm lục địa phía Nam (Bạch Hổ, Rồng, Lan Tây…).', [[S.go ? '↺ Làm lại' : '▶ Khoan giếng', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
      else if (S.tab === 1) lead(hud, paint, S, tb, 'So sánh thành phần khí thiên nhiên và khí mỏ dầu', '<b>Khí thiên nhiên</b> nằm trong các mỏ khí riêng; <b>khí mỏ dầu</b> nằm phía trên lớp dầu. <b>Dự đoán: thành phần chính của hai loại khí này là chất nào? Loại nào chứa nhiều methane hơn?</b>',
        'Thành phần chính của cả hai là <b>methane CH₄</b>: khoảng <b>95%</b> trong khí thiên nhiên và khoảng <b>75%</b> trong khí mỏ dầu; phần còn lại là ethane, propane, butane và một ít khí khác. Khai thác bằng cách khoan giếng xuống mỏ, khí tự phun lên. Dùng làm nhiên liệu (phát điện, đun nấu) và nguyên liệu (sản xuất phân đạm, nhựa…).', [[S.go ? '↺ Che lại' : '▶ Hiện thành phần', () => S.go = !S.go, 'pri']]);
      else { const f = FU[S.k]; lead(hud, paint, S, tb.concat(['|'], FU.map((x, k) => [x[0], () => { S.k = k; S.air = false; S.show = false; }, S.k === k ? 'on' : ''])), 'Nhiên liệu ' + f[0].toLowerCase() + ' (' + f[1] + '): ' + (S.air ? 'đủ không khí' : 'thiếu không khí'), '<b>Nhiên liệu</b> là chất cháy được, khi cháy tỏa nhiệt và phát sáng. <b>Dự đoán: ngọn lửa vàng, nhiều khói cho biết điều gì? Làm thế nào để nhiên liệu cháy hết và tỏa nhiều nhiệt nhất?</b>',
        'Thiếu không khí, nhiên liệu <b>cháy không hoàn toàn</b>: ngọn lửa vàng, nhiều khói, muội than, sinh khí độc CO, vừa lãng phí vừa ô nhiễm. Để dùng nhiên liệu hiệu quả: (1) <b>cung cấp đủ không khí</b> (oxygen); (2) <b>tăng diện tích tiếp xúc</b> giữa nhiên liệu với không khí; (3) <b>điều chỉnh lượng nhiên liệu</b> vừa đủ với nhu cầu. ' + f[2] + ' An toàn: khóa van gas sau khi dùng, không đốt than trong phòng kín, để xăng dầu xa nguồn lửa.', [[S.air ? 'Giảm không khí' : '▶ Cấp đủ không khí', () => S.air = !S.air, 'pri']]); }
    }
    ctx.view([0, 5.9, 24], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Dầu mỏ, khí thiên nhiên và cách dùng nhiên liệu', 'KHTN 9 · Dầu mỏ và nhiên liệu');
    ui.p(P, '<b>Nhiên liệu hóa thạch</b> (than, dầu mỏ, khí thiên nhiên) được tạo thành từ xác sinh vật bị vùi lấp hàng trăm triệu năm. <b>Lợi ích:</b> dễ khai thác, vận chuyển, tỏa nhiều nhiệt, giá rẻ. <b>Thực trạng:</b> đang bị khai thác với tốc độ lớn nên trữ lượng giảm nhanh, có thể cạn kiệt trong tương lai, đồng thời gây ô nhiễm và phát thải CO₂. <b>Giải pháp hạn chế:</b> dùng tiết kiệm, nâng hiệu suất thiết bị, thay bằng năng lượng tái tạo (mặt trời, gió, nước) và nhiên liệu sinh học.');
    ui.p(P, 'Ba thẻ: lát cắt mỏ dầu và giếng khoan; thành phần của khí thiên nhiên, khí mỏ dầu; so sánh ngọn lửa khi thiếu và đủ không khí.');
    ui.note(P, 'Hình vẽ mỏ dầu không theo tỉ lệ. Tỉ lệ methane là giá trị điển hình, thay đổi theo từng mỏ.');
    Lab.details(P, ANS, 'Mỏ dầu: khí mỏ dầu – dầu – nước mặn (từ trên xuống).<br>Khí thiên nhiên ≈ 95% CH₄; khí mỏ dầu ≈ 75% CH₄.<br>Dùng nhiên liệu hiệu quả: đủ không khí, tăng diện tích tiếp xúc, lượng nhiên liệu vừa đủ.');
    paint();
    return { hudOnly: true, update(dt, time) { const key = [S.tab, S.go, S.k].join('|'); if (key !== A.key) { A.key = key; scene(); } G0.visible = S.tab === 0; FG.visible = S.tab === 2;
      if (S.tab === 0) { if (S.go) A.p = Math.min(1, A.p + dt / 5); const L = lerp(0.05, 2.85, clamp(A.p * 2)); pipe.scale.y = L; pipe.position.y = 7.35 - L / 2; oil.step(dt * 0.35, A.p > 0.5); }
      if (S.tab === 2) { const y = TOP[S.k]; fa.position.y = fb.position.y = y; fa.visible = !S.air; fb.visible = S.air; fa.flick(time); fb.flick(time); smoke.step(dt * 0.6, S.air ? 0 : 1, 0, y + 1.4, y + 4.2, 0.3, 2); }
      lb.el.textContent = S.tab === 0 ? (A.p > 0.5 ? 'Dầu tự phun lên do áp suất trong mỏ' : 'Mỏ dầu: khí – dầu – nước mặn') : S.tab === 1 ? 'Thành phần chính: methane CH₄' : S.air ? 'Đủ không khí: lửa xanh, cháy hoàn toàn' : 'Thiếu không khí: lửa vàng, nhiều khói'; } };
  },
});
front('mo-dau-nhien-lieu');

/* ---------- Chất béo ---------- */
Lab.register({
  id: 'chat-beo', subject: 'khtn', group: 'KHTN 9 · Lipid và chất béo', icon: '🧈', title: 'Chất béo', desc: 'Dầu ăn không tan trong nước nhưng tan trong xăng; cấu tạo (RCOO)₃C₃H₅; chất béo giàu năng lượng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { key: '', p: 0 }, B = 3.6, TG = new T.Group(), MG = new T.Group(), G = new T.Group(); wall(root); root.add(TG, MG, G); const lb = ctx.label('', V(0, 9.0, 0), 'red'); lb.pri = 4;
    TG.add(Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, B - 0.15, 0, 0.04)); const X = [-3.4, 3.4], bk = X.map((x, i) => { const b = pot(TG, BK, x, B, i ? 0xf4f0d8 : 0xbfe4ff, 0.6); b.liq.set(0.08, 1.5); return b; }), oilL = new Lab.Liquid(BK, 0xe8b830, 0.9); bk[0].v.add(oilL.mesh);
    const L = [ctx.label('Nước', V(X[0], B + 3.4, 0)), ctx.label('Xăng', V(X[1], B + 3.4, 0))];
    MG.add(Lab.box(0.7, 3.0, 0.4, M(0x6dc8ff, 0.6), -4.2, 5.6, 0, 0.1)); txt(MG, 'C₃H₅', -4.2, 5.6, 0.4, '#10182f', 0.3); const lk = [6.6, 5.6, 4.6].map(y => { const b = ball(0.26, M(0xe0463a, 0.5), -3.45, y, 0); MG.add(b); return b; }), tails = [6.6, 5.6, 4.6].map(y => { const g = new T.Group(); for (let i = 0; i < 9; i++) stick(g, V(-3.1 + i * 0.6, y + (i % 2 ? 0.16 : -0.16), 0), V(-2.5 + i * 0.6, y + (i % 2 ? -0.16 : 0.16), 0), 0.07, M(0xe8b830, 0.6)); MG.add(g); return g; }), na = [6.6, 5.6, 4.6].map(y => { const b = ball(0.24, M(0xc88aff, 0.5), -3.4, y, 0.1); MG.add(b); return b; });
    const FT = new T.Group(); root.add(FT);
    const EN = [['Chất béo', 38, 0xe8b830], ['Carbohydrate', 17, 0x9fd0a0], ['Protein', 17, 0xe0564a]];
    function scene() { Lab.clearGroup(G); Lab.clearGroup(FT); const done = S.go && A.p >= 1;
      if (S.tab === 1) { txt(FT, done ? 'glycerol C₃H₅(OH)₃' : 'gốc glycerol', -4.2, 3.6, 0.38, '#cfd6ea'); txt(FT, done ? '3 RCOONa (muối của acid béo – xà phòng)' : 'ba gốc acid béo R–COO', 0.6, 7.6, 0.44, '#ffd84a'); txt(FT, done ? '(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃' : '(RCOO)₃C₃H₅', 0, 8.35, done ? 0.44 : 0.6); }
      if (S.tab === 2) { axis(G); EN.forEach((e, i) => { const x = -4.4 + i * 4.4; txt(G, e[0], x, 3.4, 0.48, '#ffd84a'); if (S.go) { bar(G, x, e[1] * 0.1, 1.8, e[2]); txt(G, e[1] + ' kJ/g', x, Y0 + e[1] * 0.1 + 0.45, 0.46); } else { bar(G, x, 0.1, 1.8, e[2]); txt(G, '?', x, 4.9, 0.9, '#8f98a8'); } }); }
    }
    function paint() {
      const tb = tabs(S, ['Tính tan', 'Cấu tạo, xà phòng hóa', 'Năng lượng'], () => { S.go = false; A.p = 0; }), rs = () => { S.go = !S.go; A.p = 0; };
      if (S.tab === 0) lead(hud, paint, S, tb, 'Cho dầu ăn vào nước và vào xăng', 'Dầu ăn (dầu thực vật) và mỡ động vật là chất béo. <b>Dự đoán: sau khi lắc đều rồi để yên, cốc nào tạo dung dịch đồng nhất? Cốc nào tách lớp, và lớp nào ở trên?</b>',
        'Chất béo <b>không tan trong nước, nhẹ hơn nước</b> nên nổi thành lớp phía trên; nhưng <b>tan được trong xăng, dầu hỏa</b>. Ở nhiệt độ thường, mỡ động vật ở thể rắn, dầu thực vật ở thể lỏng. <b>Lipid</b> là những hợp chất hữu cơ có trong tế bào sống, không tan trong nước nhưng tan trong dung môi hữu cơ; lipid gồm chất béo, sáp…', [[S.go ? '↺ Làm lại' : '▶ Cho dầu ăn vào, lắc đều', rs, 'pri']]);
      else if (S.tab === 1) lead(hud, paint, S, tb, 'Mô hình phân tử chất béo (RCOO)₃C₃H₅', '<b>Chất béo</b> là ester của glycerol với các acid béo; R là gốc hydrocarbon mạch dài (ví dụ C₁₇H₃₅–). <b>Dự đoán: đun chất béo với dung dịch NaOH thì liên kết nào bị cắt? Thu được những chất gì?</b>',
        'Khi đun với dung dịch kiềm, chất béo bị thủy phân: <b>(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃</b>. Sản phẩm là <b>glycerol</b> và <b>muối của acid béo</b> – thành phần chính của xà phòng, nên phản ứng này gọi là <b>phản ứng xà phòng hóa</b>.', [[S.go ? '↺ Làm lại' : '▶ Đun với dung dịch NaOH', rs, 'pri']]);
      else lead(hud, paint, S, tb, 'Năng lượng do 1 gam mỗi chất cung cấp cho cơ thể', '<b>Dự đoán: cùng 1 gam, chất béo cung cấp năng lượng nhiều hay ít hơn tinh bột, đường và protein? Điều đó có ý nghĩa gì với việc ăn uống?</b>',
        '1 gam chất béo cho khoảng <b>38 kJ</b>, hơn gấp đôi carbohydrate và protein (khoảng 17 kJ). Vì vậy chất béo là <b>nguồn dự trữ năng lượng</b> của cơ thể; lipid còn tham gia <b>cấu tạo màng tế bào</b> và giúp hấp thụ các vitamin A, D, E, K. Ứng dụng: làm thực phẩm, sản xuất xà phòng, glycerol. Ăn quá nhiều chất béo, ít vận động dễ dẫn đến <b>béo phì</b>, bệnh tim mạch: nên ăn vừa phải, ưu tiên dầu thực vật, hạn chế đồ chiên rán nhiều lần.', [[S.go ? '↺ Che số liệu' : '▶ Hiện số liệu', rs, 'pri']]);
    }
    ctx.view([0, 5.6, 23], [0, 4.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Lipid và chất béo', 'KHTN 9 · Lipid và chất béo');
    ui.p(P, 'Thẻ 2 vẽ ba gốc acid béo bằng đường gấp khúc màu vàng (không vẽ từng nguyên tử); chấm đỏ là nhóm –COO– nối với gốc glycerol, chấm tím là Na.');
    Lab.details(P, ANS, 'Dầu ăn nổi trên nước, tan trong xăng.<br>(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃.<br>Chất béo ≈ 38 kJ/g; carbohydrate, protein ≈ 17 kJ/g.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.p = Math.min(1, A.p + dt / 4); const p = A.p, q = smooth(clamp(p)), key = [S.tab, S.go, p >= 1].join('|'); if (key !== A.key) { A.key = key; scene(); }
      TG.visible = S.tab === 0; MG.visible = FT.visible = S.tab === 1; L.forEach(l => l.on = S.tab === 0);
      if (S.tab === 0) { oilL.mesh.visible = q > 0.03; if (q > 0.03) oilL.set(1.5, 1.5 + 0.55 * q); bk[1].liq.set(0.08, 1.5 + 0.55 * q); bk[1].liq.color(mixc(0xf4f0d8, 0xecc850, q)); }
      if (S.tab === 1) { tails.forEach(g => g.position.x = 1.7 * q); na.forEach(b => { b.visible = q > 0.6; b.position.x = -3.4 + 1.7 * q; }); lk.forEach(b => b.position.x = -3.45 + 1.7 * q * 0.0); }
      lb.el.textContent = S.tab === 0 ? (p > 0.6 ? 'Trong nước: tách lớp · Trong xăng: tan' : 'Chất béo tan trong dung môi nào?') : S.tab === 1 ? (p >= 1 ? 'Xà phòng hóa: glycerol + muối của acid béo' : 'Chất béo: ester của glycerol với acid béo') : 'Chất béo giàu năng lượng nhất'; } };
  },
});
front('chat-beo');

/* ---------- Polymer và vật liệu polymer ---------- */
Lab.register({
  id: 'polymer-9', subject: 'khtn', group: 'KHTN 9 · Polymer và vật liệu polymer', icon: '🧵', title: 'Polymer, vật liệu', desc: 'Các phân tử ethylene, propylene nối thành mạch PE, PP; chất dẻo, tơ, cao su, composite; rác thải nhựa',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, k: 0, go: false, m: 0, show: false }, A = { key: '', p: 0, bk: -1 }, PG = new T.Group(), BG = new T.Group(), G = new T.Group(); wall(root); root.add(PG, BG, G); const lb = ctx.label('', V(0, 9.0, 0), 'red'); lb.pri = 4;
    const N = 6, cm = M(0x9aa4b6, 0.5), C = Array.from({ length: N * 2 }, () => { const b = ball(0.3, cm); PG.add(b); return b; }), ME = Array.from({ length: N }, () => { const b = ball(0.24, M(0x6dff9a, 0.5)); PG.add(b); return b; }), bm = basic(0xe8ecf5);
    const PO = [['PE', 'ethylene CH₂=CH₂', 'polyethylene (–CH₂–CH₂–)ₙ', 'n CH₂=CH₂ → (–CH₂–CH₂–)ₙ'], ['PP', 'propylene CH₂=CH–CH₃', 'polypropylene (–CH₂–CH(CH₃)–)ₙ', 'n CH₂=CH–CH₃ → (–CH₂–CH(CH₃)–)ₙ']];
    const MT = [['Chất dẻo', 'Vật liệu polymer có <b>tính dẻo</b>: bị biến dạng khi chịu nhiệt, áp lực và giữ nguyên hình dạng đó khi thôi tác dụng. Ví dụ: PE (túi, màng bọc), PP (hộp, ghế), PVC (ống nước). Không đựng đồ ăn nóng, nhiều dầu mỡ trong đồ nhựa không chịu nhiệt; không để gần lửa.'],
      ['Tơ', 'Polymer có cấu tạo <b>mạch thẳng, kéo thành sợi dài</b> được. Tơ thiên nhiên (bông, tơ tằm, len) và tơ hóa học (nylon, visco). Không giặt bằng nước quá nóng, không là ủi ở nhiệt độ cao, tránh xà phòng có tính kiềm mạnh với len, tơ tằm.'],
      ['Cao su', 'Polymer có <b>tính đàn hồi</b>: bị biến dạng khi chịu lực và trở lại dạng ban đầu khi thôi tác dụng. Cao su thiên nhiên (mủ cây cao su) và cao su tổng hợp; dùng làm lốp xe, đệm, găng tay. Tránh để lâu ngoài nắng, tránh tiếp xúc xăng dầu, nhiệt độ cao.'],
      ['Composite', 'Vật liệu được tổ hợp từ hai hay nhiều vật liệu khác nhau, gồm <b>vật liệu nền</b> (thường là polymer) và <b>vật liệu cốt</b> (sợi thủy tinh, sợi carbon, bột gỗ…). Nhẹ, bền, chịu ăn mòn: làm vỏ tàu thuyền, bồn chứa, thân máy bay, vợt cầu lông.']];
    const WS = [['Vỏ trái cây', '≈ 1 tháng', 0.08, 0x9fd0a0], ['Giấy', '2 – 5 tháng', 0.3, 0xe8e2d0], ['Túi nylon (PE)', 'hàng trăm năm', 300, 0x6dc8ff], ['Chai nhựa', '≈ 450 năm', 450, 0xe0564a]];
    const cx = (j, q) => { const i = j >> 1, a = -6.5 + i * 2.6 + (j & 1 ? 0.42 : -0.42), b = (j - 5.5) * 1.05; return lerp(a, b, q); }, cy = (j, q) => 5.4 + (j & 1 ? -0.25 : 0.25) * q;
    function bonds(q) { Lab.clearGroup(BG); for (let i = 0; i < N; i++) { const a = V(cx(2 * i, q), cy(2 * i, q), 0), b = V(cx(2 * i + 1, q), cy(2 * i + 1, q), 0); if (q < 0.6) { stick(BG, a.clone().setY(a.y + 0.09), b.clone().setY(b.y + 0.09), 0.045, bm); stick(BG, a.clone().setY(a.y - 0.09), b.clone().setY(b.y - 0.09), 0.045, bm); } else stick(BG, a, b, 0.05, bm);
        if (q > 0.85 && i < N - 1) stick(BG, b, V(cx(2 * i + 2, q), cy(2 * i + 2, q), 0), 0.05, basic(0xffd84a)); if (S.k === 1) stick(BG, b, V(b.x, b.y - 0.8, 0), 0.04, bm); }
      if (q > 0.85) { stick(BG, V(cx(0, q), cy(0, q), 0), V(cx(0, q) - 0.8, 5.4, 0), 0.05, basic(0xffd84a)); stick(BG, V(cx(11, q), cy(11, q), 0), V(cx(11, q) + 0.8, 5.4, 0), 0.05, basic(0xffd84a)); } }
    function scene() { Lab.clearGroup(G); const done = S.go && A.p >= 1;
      if (S.tab === 0) { txt(G, done ? PO[S.k][2] : '6 phân tử ' + PO[S.k][1], 0, 7.6, 0.55, '#ffd84a'); if (done) txt(G, 'một mắt xích', cx(2, 1) + 0.5, S.k ? 3.55 : 4.3, 0.4, '#cfd6ea'); }
      else if (S.tab === 1) { const k = S.m; if (k === 0) G.add(Lab.cyl(0.9, 2.6, tm(0x6dc8ff, 0.55), 0, 5.0, 0, 28), Lab.cyl(0.35, 0.6, tm(0x6dc8ff, 0.55), 0, 6.6, 0, 20), Lab.cyl(0.4, 0.3, M(0xe0564a, 0.5), 0, 7.0, 0, 20));
        else if (k === 1) for (let i = 0; i < 9; i++) { const y = 4.4 + i * 0.3, c = [0xffd84a, 0xf2f0e6, 0xffa0c8][i % 3]; for (let s = 0; s < 8; s++) stick(G, V(-3.2 + s * 0.8, y + (s % 2 ? 0.06 : -0.06), 0), V(-2.4 + s * 0.8, y + (s % 2 ? -0.06 : 0.06), 0), 0.05, M(c, 0.7)); }
        else if (k === 2) { const t = new T.Mesh(new T.TorusGeometry(1.5, 0.55, 16, 40), M(0x5a6070, 0.9)); t.position.set(0, 5.6, 0); G.add(t, Lab.cyl(0.9, 0.5, Lab.mat.metal(0xb9c2d0, 0.4), 0, 5.6, 0, 24)); G.children[G.children.length - 1].rotation.x = Math.PI / 2; }
        else { G.add(Lab.box(5, 2.4, 0.5, M(0x3f6fd8, 0.6), 0, 5.6, 0, 0.1)); for (let i = 0; i < 9; i++) stick(G, V(-2.3, 4.7 + i * 0.23, 0.3), V(2.3, 4.7 + i * 0.23, 0.3), 0.035, basic(0xe8ecf5)); txt(G, 'nền polymer + cốt sợi', 0, 3.9, 0.42, '#cfd6ea'); } }
      else { axis(G); WS.forEach((w, i) => { const x = -5.4 + i * 3.6; txt(G, w[0], x, 3.4, 0.42, '#ffd84a'); if (S.go) { const hh = w[2] / 450 * 3.8; bar(G, x, hh, 1.6, w[3]); txt(G, w[1], x, Y0 + Math.max(hh, 0.1) + 0.45, 0.42); } else { bar(G, x, 0.1, 1.6, w[3]); txt(G, '?', x, 4.9, 0.9, '#8f98a8'); } }); }
    }
    function paint() {
      const tb = tabs(S, ['Trùng hợp', 'Vật liệu polymer', 'Rác thải nhựa'], () => { S.go = false; A.p = 0; });
      if (S.tab === 0) lead(hud, paint, S, tb.concat(['|'], PO.map((x, k) => [x[0], () => { S.k = k; S.go = false; A.p = 0; S.show = false; }, S.k === k ? 'on' : ''])), 'Từ ' + PO[S.k][1] + ' đến ' + PO[S.k][0], 'Mỗi phân tử ' + PO[S.k][1].split(' ')[0] + ' có một liên kết đôi C=C (vẽ bằng hai vạch). <b>Dự đoán: trong điều kiện thích hợp, các phân tử này nối với nhau bằng cách nào? Liên kết đôi biến đổi ra sao?</b>',
        'Liên kết đôi của mỗi phân tử <b>mở ra thành liên kết đơn</b>, các phân tử nối liền nhau thành mạch rất dài: <b>' + PO[S.k][3] + '</b>. Chất ban đầu gọi là <b>monomer</b>, sản phẩm là <b>polymer</b>, mỗi đoạn lặp lại là một <b>mắt xích</b>, n là hệ số trùng hợp. Polymer là chất có phân tử khối rất lớn; gồm <b>polymer thiên nhiên</b> (tinh bột, cellulose, protein, cao su thiên nhiên) và <b>polymer tổng hợp</b> (PE, PP, PVC…). Polymer thường là chất rắn, không bay hơi, hầu hết không tan trong nước.', [[S.go ? '↺ Làm lại' : '▶ Trùng hợp', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
      else if (S.tab === 1) lead(hud, paint, S, tb.concat(['|'], MT.map((x, k) => [x[0], () => { S.m = k; S.show = false; }, S.m === k ? 'on' : ''])), 'Vật liệu polymer: ' + MT[S.m][0].toLowerCase(), '<b>Dự đoán: tính chất đặc trưng nào làm nên loại vật liệu này? Kể vài đồ dùng trong nhà làm từ nó và cách dùng, bảo quản cho bền, an toàn.</b>', '<b>' + MT[S.m][0] + ':</b> ' + MT[S.m][1], []);
      else lead(hud, paint, S, tb, 'Thời gian phân hủy ước tính của một số loại rác', 'Polyethylene dùng làm túi, màng bọc, chai lọ, ống dẫn… rất tiện và rẻ. <b>Dự đoán: một chiếc túi nylon bỏ ra môi trường mất bao lâu mới phân hủy hết, so với vỏ trái cây hay tờ giấy?</b>',
        'Rác hữu cơ và giấy phân hủy trong vài tháng, còn polymer <b>không phân hủy sinh học</b> như PE tồn tại <b>hàng trăm năm</b>: gây tắc cống rãnh, ô nhiễm đất và biển, vỡ thành hạt vi nhựa đi vào chuỗi thức ăn; đốt thì sinh khí độc. Cách hạn chế: <b>giảm dùng</b> đồ nhựa một lần, <b>tái sử dụng</b>, <b>phân loại để tái chế</b>, thay bằng túi vải, túi giấy hoặc polymer phân hủy sinh học.', [[S.go ? '↺ Che số liệu' : '▶ Hiện thời gian phân hủy', () => S.go = !S.go, 'pri']]);
    }
    ctx.view([0, 5.6, 23], [0, 4.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Polymer và vật liệu polymer', 'KHTN 9 · Polymer và vật liệu polymer');
    ui.p(P, 'Thẻ 1: quả cầu xám là nguyên tử carbon, quả cầu xanh là nhóm –CH₃ của propylene; không vẽ các nguyên tử hydrogen. Vạch vàng là liên kết mới tạo thành giữa các mắt xích.');
    ui.note(P, 'Thời gian phân hủy là con số ước tính, phụ thuộc nhiều vào điều kiện môi trường.');
    Lab.details(P, ANS, 'n CH₂=CH₂ → (–CH₂–CH₂–)ₙ (PE); n CH₂=CH–CH₃ → (–CH₂–CH(CH₃)–)ₙ (PP).<br>Chất dẻo: tính dẻo; tơ: kéo sợi; cao su: đàn hồi; composite: nền + cốt.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go && S.tab === 0) A.p = Math.min(1, A.p + dt / 4); const q = smooth(clamp(A.p)), key = [S.tab, S.k, S.go, S.m, A.p >= 1].join('|'); if (key !== A.key) { A.key = key; A.bk = -1; scene(); }
      PG.visible = BG.visible = S.tab === 0;
      if (S.tab === 0) { C.forEach((b, j) => b.position.set(cx(j, q), cy(j, q), 0)); ME.forEach((b, i) => { b.visible = S.k === 1; b.position.set(cx(2 * i + 1, q), cy(2 * i + 1, q) - 0.95, 0); }); const bk = Math.round(q * 60) + S.k * 100; if (bk !== A.bk) { A.bk = bk; bonds(q); } }
      lb.el.textContent = S.tab === 0 ? (A.p >= 1 ? 'Polymer: nhiều mắt xích nối với nhau' : 'Monomer: phân tử nhỏ có liên kết đôi') : S.tab === 1 ? MT[S.m][0] : 'Nhựa PE không phân hủy sinh học'; } };
  },
});
front('polymer-9');
drop('trung-hop-9'); drop('xa-phong-lam-sach-9');
})();
