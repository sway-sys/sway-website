/* Hóa 12 – bổ sung theo chương trình GDPT 2018: carbohydrate, amine, protein, ăn mòn điện hóa, nước cứng,
   hydroxide của sắt, phức chất */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte;
const { tm, stick, ball, tabs, stream, ANS } = Lab.k, { pot, bubbles, mixc } = Lab.k9, { wall, txt } = Lab.kb;
const { B, bench, bm, noSh, big, tint, layer, setOp, lamp, CLEAR } = Lab.k11, PI = Math.PI;
const name = (g, text, x, y, color = '#cfd6ea') => { const s = Lab.textSprite(text, { size: 0.4, color }); s.position.set(x, y, 0.2); g.add(s); return s; };
const stand = (g, t) => g.add(Lab.cyl(0.1, 6.4, M(0x8a93a8, 0.5), t.x + 2.8, B + 3.2, 0, 12), Lab.box(2.9, 0.14, 0.3, M(0x8a93a8, 0.5), t.x + 1.45, t.Y(3.1), 0, 0.03), Lab.box(1.6, 0.2, 1.4, M(0x8a93a8, 0.5), t.x + 2.8, B + 0.1, 0, 0.03));
const silver = (g, t) => { const m = new T.Mesh(new T.CylinderGeometry(0.435 * t.s, 0.435 * t.s, t.Y(1.9) - t.Y(0.5), 28, 1, true), new T.MeshStandardMaterial({ color: 0xf2f5f9, roughness: 0.25, metalness: 0.25, emissive: 0x6f7885, transparent: true, opacity: 0, side: T.DoubleSide })); m.position.set(t.x, (t.Y(1.9) + t.Y(0.5)) / 2, 0); m.visible = false; g.add(m); return m; };
const VIEW = ctx => ctx.view([0, 6.5, 25], [0, 5.8, 0], { min: 6, max: 60 });

/* ---------- Glucose ---------- */
Lab.register({
  id: 'phan-ung-glucose', subject: 'hoa', group: 'Hóa 12 · Carbohydrate', icon: '🍬', title: 'Glucose và saccharose', desc: 'Ba phép thử: Cu(OH)₂ ở nhiệt độ thường, thuốc thử Tollens, nước bromine – nhóm –OH liền kề và nhóm –CHO của glucose',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0 }; wall(root); bench(root);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4;
    const tb = [-2.7, 2.7].map((x, i) => { const t = big(root, x, CLEAR); t.liq.set(0.05, 1.9); t.ly = layer(root, t, 0x4aa8ff, 0.5); t.ag = silver(root, t); name(root, i ? 'saccharose' : 'glucose', x, t.Y(4.05)); return t; });
    const TX = [
      ['2C₆H₁₂O₆ + Cu(OH)₂ → (C₆H₁₁O₆)₂Cu + 2H₂O', 'Hai ống nghiệm có kết tủa Cu(OH)₂ xanh nhạt. Thêm dung dịch glucose vào ống trái, saccharose vào ống phải, lắc nhẹ ở nhiệt độ thường. <b>Dự đoán: kết tủa ở ống nào tan?</b>', '<b>Cả hai ống</b>: kết tủa tan, tạo dung dịch <b>xanh lam</b>. Glucose và saccharose đều có <b>nhiều nhóm –OH liền kề</b> nên có tính chất của polyalcohol, giống glycerol. Phép thử này không phân biệt được hai chất.', '▶ Thêm hai dung dịch đường'],
      ['CH₂OH[CHOH]₄CHO + 2[Ag(NH₃)₂]OH → CH₂OH[CHOH]₄COONH₄ + 2Ag↓ + 3NH₃ + H₂O', 'Hai ống nghiệm đựng thuốc thử Tollens. Thêm glucose vào ống trái, saccharose vào ống phải rồi ngâm trong nước nóng. <b>Dự đoán: ống nào có lớp bạc bám trên thành?</b>', 'Chỉ ống <b>glucose</b> có lớp bạc sáng bóng. Ở dạng mạch hở, glucose có <b>nhóm –CHO</b> nên có tính chất của aldehyde. Saccharose không có nhóm –CHO và không mở vòng được nên <b>không tráng bạc</b>; chỉ sau khi thủy phân (tạo glucose và fructose) mới có phản ứng. Phản ứng này được dùng để tráng gương, tráng ruột phích.', '▶ Thêm đường và đun nóng nhẹ'],
      ['CH₂OH[CHOH]₄CHO + Br₂ + H₂O → CH₂OH[CHOH]₄COOH + 2HBr', 'Nhỏ nước bromine (màu vàng da cam) vào hai dung dịch glucose và saccharose. <b>Dự đoán: ống nào làm mất màu nước bromine?</b>', 'Chỉ ống <b>glucose</b> mất màu: nhóm –CHO bị bromine oxi hóa thành nhóm –COOH (gluconic acid). Saccharose không phản ứng. <b>Fructose</b> cũng không làm mất màu nước bromine (không có nhóm –CHO), dù vẫn tráng bạc được trong môi trường kiềm; vì vậy nước bromine là thuốc thử để <b>phân biệt glucose với fructose</b>.', '▶ Nhỏ nước bromine']];
    const reset = () => { S.go = false; A.p = 0; };
    function paint() { const x = TX[S.tab]; lead(hud, paint, S, tabs(S, ['Cu(OH)₂', 'Thuốc thử Tollens', 'Nước bromine'], reset), x[0], x[1], x[2], [[S.go ? '↺ Làm lại' : x[3], () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    VIEW(ctx);
    ui.title(P, 'Tính chất hóa học của glucose', 'Hóa 12 · Carbohydrate');
    ui.p(P, 'Ống trái luôn là glucose, ống phải luôn là saccharose. Ba phép thử cho thấy glucose vừa là polyalcohol vừa là aldehyde.');
    ui.note(P, 'Trong dung dịch, glucose tồn tại chủ yếu ở dạng mạch vòng (α và β), cân bằng với một lượng nhỏ dạng mạch hở có nhóm –CHO.');
    Lab.details(P, ANS, 'Cu(OH)₂ (thường): cả hai tạo dung dịch xanh lam. Tollens: chỉ glucose. Nước bromine: chỉ glucose.<br>Thủy phân: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose).');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.p = Math.min(1, A.p + dt / 9); const p = S.go ? A.p : 0, k = S.tab, q = smooth(clamp((p - 0.15) / 0.75));
      tb.forEach((t, i) => { const on = (k === 0 || !i) ? q : 0; setOp(t.ly, k === 0 ? 0.95 * (1 - on) : 0); setOp(t.ag, k === 1 ? on * 0.92 : 0);
        if (k === 0) tint(t, CLEAR, 0x2f5fe0, on); else if (k === 1) tint(t, CLEAR, 0xd7dbe2, on, 0.3, 0.4); else tint(t, 0xe8a02a, 0xe9eef5, on, 0.6, 0.3); });
      lb.el.textContent = !S.go ? 'Trái: glucose · Phải: saccharose' : p < 1 ? 'Chờ phản ứng xảy ra…' : ['Cả hai ống tạo dung dịch xanh lam', 'Lớp bạc chỉ có ở ống glucose', 'Chỉ glucose làm mất màu nước bromine'][k]; } };
  },
});

/* ---------- Hồ tinh bột và iodine ---------- */
Lab.register({
  id: 'ho-tinh-bot-iodine', subject: 'hoa', group: 'Hóa 12 · Carbohydrate', icon: '🌀', title: 'Hồ tinh bột và iodine', desc: 'Màu xanh tím xuất hiện, mất đi khi đun nóng và trở lại khi để nguội; giải thích bằng mạch xoắn của amylose',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { st: 0, show: false }, A = { p: 1, t: 0, h: 1, c: 0 }; wall(root); bench(root);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4; const TXc = -5.2;
    const tb = big(root, TXc, 0xf1efe6, 1.4, 1.2); tb.liq.set(0.05, 1.7); const fl = lamp(root, TXc); root.add(Lab.cyl(0.1, 6.4, M(0x8a93a8, 0.5), TXc - 2.6, B + 3.2, 0, 12), Lab.box(2.7, 0.14, 0.3, M(0x8a93a8, 0.5), TXc - 1.3, tb.Y(3.1), 0, 0.03), Lab.box(1.6, 0.2, 1.4, M(0x8a93a8, 0.5), TXc - 2.6, B + 0.1, 0, 0.03));
    const G = new T.Group(), CXm = 3.4; root.add(G); G.add(Lab.box(9.6, 5.2, 0.1, M(0x1c2440, 0.9), CXm, 6.9, -0.6, 0.1)); txt(G, 'Mạch amylose nhìn ở mức phân tử', CXm, 9.1, 0.36, '#cfd6ea'); txt(G, '● mắt xích glucose', CXm - 2.0, 4.65, 0.3, '#f0d9a0'); txt(G, '● iodine', CXm + 2.0, 4.65, 0.3, '#b48cff');
    const N = 44, gs = Array.from({ length: N }, () => { const m = ball(0.15, M(0xf0d9a0, 0.5)); G.add(m); return m; }), io = Array.from({ length: 5 }, () => { const m = ball(0.2, M(0x8a5fe0, 0.4)); G.add(m); return m; }); noSh(G);
    const ST = ['Hồ tinh bột màu trắng đục', 'Nhỏ dung dịch iodine: xuất hiện màu xanh tím', 'Đun nóng: màu xanh tím biến mất', 'Để nguội: màu xanh tím trở lại'], BT = ['▶ Bước 1: nhỏ dung dịch iodine', '▶ Bước 2: đun nóng', '▶ Bước 3: để nguội', '↺ Làm lại'];
    function paint() { lead(hud, paint, S, [], 'Tinh bột + I₂ → màu xanh tím',
      'Nhỏ vài giọt dung dịch iodine vào hồ tinh bột, sau đó đun nóng rồi lại để nguội. <b>Dự đoán: màu của hỗn hợp thay đổi thế nào qua từng bước? Vì sao màu có thể mất đi rồi trở lại?</b>',
      'Hồ tinh bột gặp iodine chuyển <b>màu xanh tím</b>; đun nóng thì <b>mất màu</b>; để nguội thì <b>màu xanh tím trở lại</b>. Phân tử <b>amylose</b> có mạch <b>xoắn lò xo</b>, rỗng ở giữa; các phân tử iodine chui vào lòng ống xoắn và bị giữ ở đó, tạo màu xanh tím. Khi đun nóng, mạch duỗi ra, iodine thoát khỏi ống xoắn nên mất màu; khi nguội, mạch xoắn lại và giữ iodine như cũ. Phản ứng màu này dùng để <b>nhận biết tinh bột</b> (và ngược lại, nhận biết iodine).',
      [[BT[S.st], () => { S.st = (S.st + 1) % 4; A.p = S.st ? 0 : 1; S.show = false; }, 'pri']]); }
    VIEW(ctx);
    ui.title(P, 'Phản ứng màu của tinh bột với iodine', 'Hóa 12 · Carbohydrate');
    ui.p(P, 'Bên trái là ống nghiệm; khung bên phải mô tả một đoạn mạch amylose: các hạt vàng là mắt xích α-glucose, các hạt tím là iodine.');
    ui.note(P, 'Tinh bột gồm amylose (mạch không nhánh, xoắn) và amylopectin (mạch phân nhánh). Cellulose có mạch kéo dài thành sợi, không xoắn nên không cho màu xanh tím với iodine.');
    Lab.details(P, ANS, 'Xanh tím → đun nóng mất màu → để nguội xanh tím trở lại.<br>Nguyên nhân: iodine bị hấp phụ trong lòng mạch xoắn của amylose; nhiệt độ làm mạch duỗi ra.');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; A.p = Math.min(1, A.p + dt / 5); const st = S.st, hT = st === 2 ? 0 : 1, cT = st === 1 || st === 3 ? 1 : 0; A.h += (hT - A.h) * Math.min(1, dt * 1.2); A.c += (cT - A.c) * Math.min(1, dt * 1.2);
      fl.visible = st === 2 && A.p < 1; fl.flick(A.t); tint(tb, 0xf1efe6, 0x2a2f8f, A.c, 0.5, 0.8);
      const h = A.h, L = lerp(8.4, 5.4, h), R = lerp(0.12, 0.85, h), turns = 5.5; gs.forEach((m, i) => { const u = i / (N - 1), a = u * turns * 2 * PI; m.position.set(CXm - L / 2 + u * L, 6.9 + R * Math.sin(a) + (1 - h) * 0.25 * Math.sin(u * 9 + A.t), R * Math.cos(a) * 0.9); });
      io.forEach((m, i) => { m.visible = st > 0; const x = CXm - 2.0 + i * 1.0, out = 1 - h; m.position.set(x + out * Math.sin(A.t * 0.9 + i * 2) * 0.5, 6.9 + out * (i % 2 ? 1.5 : -1.4) + out * Math.cos(A.t * 1.1 + i) * 0.2, 0); });
      lb.el.textContent = ST[st]; } };
  },
});

/* ---------- Amine ---------- */
Lab.register({
  id: 'tinh-chat-amine', subject: 'hoa', group: 'Hóa 12 · Amine', icon: '🧪', title: 'Methylamine và aniline', desc: 'Giấy quỳ tím với methylamine và aniline; aniline tạo kết tủa trắng với nước bromine',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0 }, g0 = new T.Group(), g1 = new T.Group(); wall(root); bench(root); root.add(g0, g1);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4; const QT = 0x8a5fd0;
    const tb = [-2.7, 2.7].map((x, i) => { const t = big(root, x, CLEAR); t.liq.set(0.05, 1.8); t.ly = layer(root, t, 0xffffff, 0.6); t.pm = M(QT, 0.8); t.strip = Lab.box(0.3, 2.6, 0.04, t.pm, x, 0, 0, 0.01); root.add(t.strip); name(g0, i ? 'aniline C₆H₅NH₂' : 'methylamine CH₃NH₂', x, t.Y(4.05)); name(g1, i ? 'benzene C₆H₆' : 'aniline C₆H₅NH₂', x, t.Y(4.05)); return t; });
    const org = Lab.cyl(0.41 * tb[1].s, tb[1].Y(2.2) - tb[1].Y(1.8), tm(0xe8a02a, 0.6), 2.7, (tb[1].Y(2.2) + tb[1].Y(1.8)) / 2, 0, 20); g1.add(org);
    const reset = () => { S.go = false; A.p = 0; };
    function paint() { const k = S.tab;
      lead(hud, paint, S, tabs(S, ['Giấy quỳ tím', 'Nước bromine'], reset), k === 0 ? 'CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻' : 'C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ + 3HBr',
        k === 0 ? 'Nhúng giấy quỳ tím vào dung dịch methylamine (ống trái) và aniline (ống phải). Cả hai đều là amine, đều có nhóm –NH₂. <b>Dự đoán: giấy quỳ ở hai ống có đổi màu giống nhau không?</b>'
                : 'Nhỏ nước bromine vào aniline (ống trái) và benzene (ống phải). <b>Dự đoán: ống nào có kết tủa? Nước bromine ở ống nào mất màu?</b>',
        k === 0 ? 'Methylamine làm quỳ tím <b>hóa xanh</b>; aniline <b>không làm đổi màu</b> quỳ tím. Nguyên tử N của amine còn cặp electron tự do nên nhận được H⁺: amine có <b>tính base</b>. Gốc methyl đẩy electron làm tính base của methylamine <b>mạnh hơn ammonia</b>; vòng benzene hút electron làm tính base của aniline <b>rất yếu</b>, không đủ để đổi màu quỳ. Cả hai vẫn tác dụng với acid tạo muối: C₆H₅NH₂ + HCl → C₆H₅NH₃Cl.'
                : 'Ống <b>aniline</b>: nước bromine mất màu, xuất hiện <b>kết tủa trắng</b> 2,4,6-tribromoaniline. Ống <b>benzene</b>: không phản ứng, bromine chỉ tan vào lớp benzene phía trên. Nhóm –NH₂ làm vòng benzene của aniline <b>dễ thế hơn hẳn</b> benzene, tương tự ảnh hưởng của nhóm –OH trong phenol. Phản ứng này dùng để <b>nhận biết aniline</b>.',
        [[S.go ? '↺ Làm lại' : k === 0 ? '▶ Nhúng giấy quỳ tím' : '▶ Nhỏ nước bromine', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    VIEW(ctx);
    ui.title(P, 'Tính chất của amine', 'Hóa 12 · Amine');
    ui.p(P, 'So sánh một alkylamine (methylamine) với một arylamine (aniline) để thấy ảnh hưởng của gốc hydrocarbon đến nhóm –NH₂ và ngược lại.');
    ui.note(P, 'Aniline rất độc, ít tan trong nước; methylamine là chất khí mùi khai, tan nhiều trong nước.');
    Lab.details(P, ANS, 'Tính base: CH₃NH₂ > NH₃ > C₆H₅NH₂.<br>Aniline + nước bromine → kết tủa trắng; benzene không phản ứng.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.p = Math.min(1, A.p + dt / 8); const p = S.go ? A.p : 0, k = S.tab, d = smooth(clamp(p * 2.5)), c = smooth(clamp((p - 0.4) / 0.4)), q = smooth(clamp((p - 0.15) / 0.7)); g0.visible = k === 0; g1.visible = k === 1; org.visible = k === 1 && p > 0.1;
      tb.forEach((t, i) => { t.strip.visible = k === 0; t.strip.position.y = lerp(t.Y(5.2), t.Y(2.3), d); t.pm.color.copy(mixc(QT, 0x2f6fe0, k === 0 && !i ? c : 0));
        if (k === 1 && !i) { tint(t, CLEAR, 0xf6f6f6, q, 0.3, 0.55); setOp(t.ly, q * 0.95); } else { tint(t, CLEAR, CLEAR, 0); setOp(t.ly, 0); } });
      lb.el.textContent = !S.go ? (k === 0 ? 'Trái: methylamine · Phải: aniline' : 'Trái: aniline · Phải: benzene') : p < 1 ? 'Quan sát hai ống…' : k === 0 ? 'Methylamine: quỳ hóa xanh · Aniline: không đổi màu' : 'Aniline: kết tủa trắng · Benzene: không phản ứng'; } };
  },
});

/* ---------- Protein ---------- */
Lab.register({
  id: 'phan-ung-mau-protein', subject: 'hoa', group: 'Hóa 12 · Peptide – Protein', icon: '🥚', title: 'Phản ứng của protein', desc: 'Lòng trắng trứng với Cu(OH)₂ (phản ứng màu biuret), với HNO₃ đặc và khi đun nóng (đông tụ)',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0, t: 0 }; wall(root); bench(root);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4; const EGG = 0xf3efd8;
    const tb = big(root, 0, EGG, 1.4, 1.2); tb.liq.set(0.05, 1.7); tb.ly = layer(root, tb, 0xffffff, 1.2); const fl = lamp(root, 0); stand(root, tb);
    const TX = [
      ['Protein + Cu(OH)₂ (môi trường kiềm) → màu tím', 'Thêm dung dịch NaOH và vài giọt dung dịch CuSO₄ vào dung dịch lòng trắng trứng, lắc nhẹ. <b>Dự đoán: hỗn hợp có màu gì?</b>', 'Xuất hiện <b>màu tím</b> đặc trưng: đó là <b>phản ứng màu biuret</b>. Các phân tử có <b>từ hai liên kết peptide trở lên</b> (tripeptide trở lên và protein) tạo phức màu tím với Cu(OH)₂ trong môi trường kiềm. Dipeptide và amino acid không có phản ứng này. Dùng để nhận biết protein.', '▶ Thêm NaOH và CuSO₄', 0x8a4fd0],
      ['Protein + HNO₃ đặc → chất rắn màu vàng', 'Nhỏ vài giọt HNO₃ đặc vào dung dịch lòng trắng trứng. <b>Dự đoán: có hiện tượng gì?</b>', 'Xuất hiện <b>chất rắn màu vàng</b>. Protein bị đông tụ bởi acid, đồng thời các gốc amino acid có vòng benzene trong protein bị <b>nitro hóa</b> tạo sản phẩm màu vàng. Vì thế da tay dính HNO₃ đặc bị vàng.', '▶ Nhỏ HNO₃ đặc', 0xf2d03a],
      ['Protein đông tụ khi đun nóng', 'Đun nóng dung dịch lòng trắng trứng trên ngọn lửa đèn cồn. <b>Dự đoán: dung dịch có còn trong và lỏng như trước không?</b>', 'Lòng trắng trứng <b>đông tụ</b> thành khối trắng đục, không tan trở lại khi để nguội. Nhiệt độ cao (cũng như acid, base, muối kim loại nặng) phá vỡ cấu trúc không gian của protein: protein bị <b>biến tính</b>. Đây là lí do trứng luộc đông cứng, riêu cua nổi thành mảng khi nấu canh.', '▶ Đun nóng', 0xffffff]];
    const reset = () => { S.go = false; A.p = 0; };
    function paint() { const x = TX[S.tab]; lead(hud, paint, S, tabs(S, ['Phản ứng màu biuret', 'Với HNO₃ đặc', 'Đun nóng'], reset), x[0], x[1], x[2], [[S.go ? '↺ Làm lại' : x[3], () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    VIEW(ctx);
    ui.title(P, 'Tính chất của protein', 'Hóa 12 · Peptide – Protein');
    ui.p(P, 'Ba thí nghiệm với cùng một dung dịch lòng trắng trứng (chứa protein albumin).');
    ui.note(P, 'Protein còn bị thủy phân nhờ acid, base hoặc enzyme thành các peptide ngắn hơn và cuối cùng thành các α-amino acid.');
    Lab.details(P, ANS, 'Biuret: màu tím (cần ≥ 2 liên kết peptide). HNO₃ đặc: chất rắn màu vàng. Đun nóng: đông tụ.');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; if (S.go) A.p = Math.min(1, A.p + dt / 8); const p = S.go ? A.p : 0, k = S.tab, q = smooth(clamp((p - 0.15) / 0.7));
      fl.visible = k === 2 && S.go && p < 1; fl.flick(A.t); if (k === 0) { tint(tb, EGG, 0x8a4fd0, q, 0.35, 0.75); setOp(tb.ly, 0); } else { tint(tb, EGG, EGG, 0, 0.35, 0.35); tb.ly.material.color.set(TX[k][4]); setOp(tb.ly, q * 0.95); tb.ly.scale.y = k === 1 ? 0.45 : 1; tb.ly.position.y = tb.Y(0.3) + (k === 1 ? 0.27 : 0.6); }
      lb.el.textContent = !S.go ? 'Dung dịch lòng trắng trứng' : p < 1 ? 'Quan sát ống nghiệm…' : ['Màu tím: phản ứng màu biuret', 'Chất rắn màu vàng', 'Protein đông tụ thành khối trắng đục'][k]; } };
  },
});

/* ---------- Ăn mòn điện hóa ---------- */
Lab.register({
  id: 'an-mon-dien-hoa', subject: 'hoa', group: 'Hóa 12 · Đại cương về kim loại', icon: '🔩', title: 'Ăn mòn điện hóa', desc: 'Thanh kẽm và thanh đồng trong dung dịch H₂SO₄ loãng: khi nối dây, bọt khí chuyển sang thanh đồng và kẽm bị ăn mòn nhanh hơn',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { on: false, show: false }, A = { t: 0, z: 1 }; wall(root); bench(root);
    const lb = ctx.label('', V(0, 10.3, 0), 'red'); lb.pri = 4;
    const bk = pot(root, [[0, 0], [2.7, 0], [2.8, 0.1], [2.8, 3.3], [2.88, 3.4]], 0, B, CLEAR, 0.3); bk.liq.set(0.08, 2.6);
    const zn = Lab.box(0.3, 3.8, 1.2, M(0xaab2c0, 0.4), -1.4, B + 2.5, 0, 0.03), cu = Lab.box(0.3, 3.8, 1.2, M(0xb5532a, 0.4), 1.4, B + 2.5, 0, 0.03); root.add(zn, cu); name(root, 'Zn', -2.1, B + 4.1, '#ffffff'); name(root, 'Cu', 2.1, B + 4.1, '#ffffff');
    const W = new T.Group(), wm = M(0xd9a441, 0.5), TOP = B + 5.4; root.add(W); stick(W, V(-1.4, B + 4.4, 0), V(-1.4, TOP, 0), 0.05, wm); stick(W, V(-1.4, TOP, 0), V(1.4, TOP, 0), 0.05, wm); stick(W, V(1.4, TOP, 0), V(1.4, B + 4.4, 0), 0.05, wm);
    const es = stream(W, Lab.k.poly([V(-1.4, B + 4.4, 0.1), V(-1.4, TOP, 0.1), V(1.4, TOP, 0.1), V(1.4, B + 4.4, 0.1)]), 7, 0xffe24a, 0.1), bz = bubbles(root, 12, 0.06), bc = bubbles(root, 16, 0.06); noSh(W);
    const le = ctx.label('electron', V(0, TOP + 0.5, 0));
    function paint() { lead(hud, paint, S, [['Hai thanh tách rời', () => { S.on = false; S.show = false; }, !S.on ? 'on' : ''], ['Nối hai thanh bằng dây dẫn', () => { S.on = true; S.show = false; }, S.on ? 'on' : '']], 'Zn → Zn²⁺ + 2e · 2H⁺ + 2e → H₂',
      'Nhúng thanh kẽm và thanh đồng vào dung dịch H₂SO₄ loãng. Khi hai thanh tách rời, bọt khí chỉ sủi chậm trên thanh kẽm; đồng không phản ứng. <b>Dự đoán: nếu nối hai thanh bằng dây dẫn, bọt khí sẽ thoát ra ở thanh nào? Kẽm bị ăn mòn nhanh hơn hay chậm hơn?</b>',
      'Khi nối dây, bọt khí H₂ thoát ra <b>mạnh trên thanh đồng</b> và kẽm <b>tan nhanh hơn</b>. Kẽm hoạt động hơn nên là <b>anode (cực âm)</b>, nhường electron; electron chạy theo dây sang <b>cathode (đồng)</b>, ở đó H⁺ nhận electron thành H₂. Đó là <b>ăn mòn điện hóa</b>, cần ba điều kiện: hai điện cực khác bản chất, tiếp xúc với nhau, cùng nằm trong dung dịch chất điện li. Gang, thép gỉ trong không khí ẩm theo cơ chế này; gắn kẽm vào vỏ tàu thép để kẽm bị ăn mòn thay là <b>bảo vệ điện hóa</b>.', []); }
    VIEW(ctx);
    ui.title(P, 'Ăn mòn điện hóa', 'Hóa 12 · Đại cương về kim loại');
    ui.p(P, 'Chấm vàng trên dây là dòng electron đi từ kẽm sang đồng. Thanh kẽm mỏng dần theo thời gian.');
    ui.note(P, 'Ăn mòn hóa học không phát sinh dòng điện (electron chuyển trực tiếp); ăn mòn điện hóa có dòng electron từ anode sang cathode và thường nhanh hơn nhiều.');
    Lab.details(P, ANS, 'Anode (–): Zn → Zn²⁺ + 2e (sự oxi hóa). Cathode (+): 2H⁺ + 2e → H₂ (sự khử).<br>Chống ăn mòn: sơn, mạ, bôi dầu mỡ (bảo vệ bề mặt); gắn kim loại hoạt động hơn (bảo vệ điện hóa).');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; const on = S.on; W.visible = on; le.el.style.display = on ? '' : 'none'; es.step(dt * 0.35, on); A.z = Math.max(0.35, A.z - dt * (on ? 0.012 : 0.002)); zn.scale.x = A.z;
      bz.step(dt * 0.7, on ? 0.15 : 0.6, -1.4, B + 0.7, B + 2.6, 0.25); bc.step(dt * 1.3, on ? 1 : 0, 1.4, B + 0.7, B + 2.6, 0.25);
      lb.el.textContent = on ? 'Nối dây: bọt khí H₂ sủi mạnh trên thanh đồng, kẽm tan nhanh' : 'Tách rời: bọt khí sủi chậm trên thanh kẽm'; } };
  },
});

/* ---------- Nước cứng ---------- */
Lab.register({
  id: 'nuoc-cung', subject: 'hoa', group: 'Hóa 12 · Kim loại nhóm IA và IIA', icon: '🚿', title: 'Nước cứng', desc: 'Xà phòng trong nước mềm và nước cứng; làm mềm nước cứng bằng cách đun sôi hoặc dùng Na₂CO₃',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0 }, g0 = new T.Group(), g1 = new T.Group(); wall(root); bench(root); root.add(g0, g1);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4;
    const tb = [-2.7, 2.7].map((x, i) => { const t = big(root, x, CLEAR); t.liq.set(0.05, 1.8); t.ly = layer(root, t, 0xffffff, 0.45); t.foam = Lab.cyl(0.41 * t.s, 1, new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1, transparent: true, opacity: 0.9 }), x, 0, 0, 20); root.add(t.foam);
      name(g0, i ? 'nước cứng' : 'nước mềm', x, t.Y(4.05)); name(g1, i ? 'thêm Na₂CO₃' : 'đun sôi', x, t.Y(4.05)); return t; });
    const reset = () => { S.go = false; A.p = 0; };
    function paint() { const k = S.tab;
      lead(hud, paint, S, tabs(S, ['Xà phòng và nước cứng', 'Làm mềm nước cứng'], reset), k === 0 ? 'Ca²⁺ + 2C₁₇H₃₅COO⁻ → (C₁₇H₃₅COO)₂Ca↓' : 'Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O (t°) · Ca²⁺ + CO₃²⁻ → CaCO₃↓',
        k === 0 ? 'Nước cứng là nước chứa nhiều ion Ca²⁺, Mg²⁺. Cho cùng một lượng nước xà phòng vào ống nước mềm và ống nước cứng rồi lắc đều. <b>Dự đoán: ống nào nhiều bọt hơn? Ống nào có vẩn đục?</b>'
                : 'Hai ống nghiệm đều đựng nước cứng tạm thời (chứa Ca(HCO₃)₂, Mg(HCO₃)₂). Đun sôi ống trái; thêm dung dịch Na₂CO₃ vào ống phải. <b>Dự đoán: ở mỗi ống có hiện tượng gì? Nước sau đó còn cứng không?</b>',
        k === 0 ? 'Ống <b>nước mềm</b>: nhiều bọt. Ống <b>nước cứng</b>: rất ít bọt, có <b>vẩn đục trắng</b> do ion Ca²⁺, Mg²⁺ tạo kết tủa với muối của acid béo trong xà phòng. Vì vậy giặt bằng nước cứng tốn xà phòng, vải nhanh mục; đun nấu bằng nước cứng tạo cặn trong ấm, nồi hơi, đường ống. Chất giặt rửa tổng hợp ít bị ảnh hưởng hơn vì muối calcium của chúng tan được.'
                : '<b>Cả hai ống</b> đều xuất hiện <b>kết tủa trắng</b> CaCO₃ (và MgCO₃): ion Ca²⁺, Mg²⁺ bị loại khỏi dung dịch nên nước <b>mềm đi</b>. Đun sôi chỉ làm mềm được nước cứng <b>tạm thời</b> (chứa HCO₃⁻). Na₂CO₃ hoặc Na₃PO₄ làm mềm được cả nước cứng <b>vĩnh cửu</b> (chứa Cl⁻, SO₄²⁻). Ngoài ra còn dùng phương pháp trao đổi ion.',
        [[S.go ? '↺ Làm lại' : k === 0 ? '▶ Thêm nước xà phòng và lắc' : '▶ Đun sôi / thêm Na₂CO₃', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    VIEW(ctx);
    ui.title(P, 'Nước cứng và cách làm mềm', 'Hóa 12 · Kim loại nhóm IA và IIA');
    ui.p(P, 'Phần trắng xốp phía trên chất lỏng là bọt xà phòng; lớp trắng ở đáy ống là kết tủa.');
    ui.note(P, 'Cặn trắng trong ấm đun nước chính là CaCO₃, MgCO₃ sinh ra khi đun nước cứng tạm thời; có thể làm sạch bằng giấm ăn.');
    Lab.details(P, ANS, 'Tạm thời: Ca(HCO₃)₂, Mg(HCO₃)₂. Vĩnh cửu: CaCl₂, MgCl₂, CaSO₄, MgSO₄. Toàn phần: cả hai loại.<br>Nguyên tắc làm mềm: giảm nồng độ ion Ca²⁺, Mg²⁺.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.p = Math.min(1, A.p + dt / 8); const p = S.go ? A.p : 0, k = S.tab, q = smooth(clamp((p - 0.15) / 0.7)); g0.visible = k === 0; g1.visible = k === 1;
      tb.forEach((t, i) => { const fh = k === 0 ? q * (i ? 0.25 : 1.5) : 0, top = t.Y(1.8); t.foam.visible = fh > 0.03; t.foam.scale.y = Math.max(fh, 0.01); t.foam.position.y = top + fh / 2;
        const cloudy = k === 0 ? (i ? q : 0) : q; tint(t, CLEAR, 0xf4f4f4, cloudy * 0.8, 0.3, 0.55); setOp(t.ly, (k === 0 ? (i ? q * 0.6 : 0) : q) * 0.95); });
      lb.el.textContent = !S.go ? (k === 0 ? 'Trái: nước mềm · Phải: nước cứng' : 'Hai ống nước cứng tạm thời') : p < 1 ? 'Quan sát hai ống…' : k === 0 ? 'Nước mềm: nhiều bọt · Nước cứng: ít bọt, vẩn đục' : 'Cả hai ống có kết tủa trắng: nước đã mềm đi'; } };
  },
});

/* ---------- Hydroxide của sắt ---------- */
Lab.register({
  id: 'sat-hydroxide', subject: 'hoa', group: 'Hóa 12 · Kim loại chuyển tiếp', icon: '🟫', title: 'Nhận biết ion Fe²⁺ và Fe³⁺', desc: 'Nhỏ dung dịch NaOH vào muối sắt(II) và sắt(III): kết tủa trắng xanh hóa nâu trong không khí, kết tủa nâu đỏ',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { go: false, show: false }, A = { p: 0 }; wall(root); bench(root);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4; const C0 = [0xbfe3b4, 0xd9a030];
    const tb = [-2.7, 2.7].map((x, i) => { const t = big(root, x, C0[i]); t.liq.set(0.05, 1.8); t.ly = layer(root, t, 0xffffff, 0.75); name(root, i ? 'FeCl₃ (vàng nâu)' : 'FeCl₂ (lục nhạt)', x, t.Y(4.05)); return t; });
    function paint() { lead(hud, paint, S, [], 'Fe²⁺ + 2OH⁻ → Fe(OH)₂↓ · Fe³⁺ + 3OH⁻ → Fe(OH)₃↓',
      'Nhỏ dung dịch NaOH vào ống đựng dung dịch FeCl₂ (trái) và FeCl₃ (phải). <b>Dự đoán: kết tủa ở hai ống có màu gì? Để yên một lúc trong không khí, kết tủa ở ống nào đổi màu?</b>',
      'Ống FeCl₂: kết tủa <b>trắng hơi xanh Fe(OH)₂</b>, để trong không khí <b>chuyển dần sang nâu đỏ</b>: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃. Ống FeCl₃: kết tủa <b>nâu đỏ Fe(OH)₃</b> ngay từ đầu. Hợp chất sắt(II) <b>dễ bị oxi hóa</b> thành sắt(III) – trạng thái oxi hóa bền hơn của sắt. Màu kết tủa với dung dịch kiềm là cách <b>nhận biết và phân biệt ion Fe²⁺, Fe³⁺</b>.',
      [[S.go ? '↺ Làm lại' : '▶ Nhỏ dung dịch NaOH vào hai ống', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    VIEW(ctx);
    ui.title(P, 'Hydroxide của sắt', 'Hóa 12 · Kim loại chuyển tiếp');
    ui.p(P, 'Dung dịch muối của kim loại chuyển tiếp thường có màu: Fe²⁺ lục nhạt, Fe³⁺ vàng nâu, Cu²⁺ xanh lam.');
    ui.note(P, 'Kim loại chuyển tiếp có nhiều trạng thái oxi hóa (sắt: +2, +3) nên hợp chất của chúng dễ tham gia phản ứng oxi hóa – khử.');
    Lab.details(P, ANS, 'Fe(OH)₂: trắng hơi xanh, hóa nâu đỏ trong không khí. Fe(OH)₃: nâu đỏ.<br>4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.p = Math.min(1, A.p + dt / 14); const p = S.go ? A.p : 0, q = smooth(clamp(p / 0.3)), ox = smooth(clamp((p - 0.45) / 0.5));
      tb.forEach((t, i) => { tint(t, C0[i], 0xe9eef2, q, 0.6, 0.32); t.ly.material.color.copy(i ? new T.Color(0x9a3a1a) : mixc(0xd6e6d2, 0x9a4a22, ox)); setOp(t.ly, q * 0.95); });
      lb.el.textContent = !S.go ? 'Trái: dung dịch FeCl₂ · Phải: dung dịch FeCl₃' : p < 0.45 ? 'Fe(OH)₂ trắng hơi xanh · Fe(OH)₃ nâu đỏ' : p < 1 ? 'Để trong không khí: Fe(OH)₂ sẫm màu dần' : 'Fe(OH)₂ đã bị oxi hóa thành Fe(OH)₃ nâu đỏ'; } };
  },
});

/* ---------- Phức chất của đồng với ammonia ---------- */
Lab.register({
  id: 'phuc-chat-dong-ammonia', subject: 'hoa', group: 'Hóa 12 · Phức chất', icon: '🔵', title: 'Phức chất của Cu²⁺ với ammonia', desc: 'Nhỏ từ từ dung dịch NH₃ vào CuSO₄: kết tủa xanh nhạt xuất hiện rồi tan thành dung dịch xanh thẫm',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { st: 0, show: false }, A = { p: 1, t: 0 }; wall(root); bench(root);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4;
    const tb = big(root, 0, 0x5ab0ff, 0, 1.5); tb.liq.set(0.05, 1.5); tb.ly = layer(root, tb, 0x9fd6ff, 0.7); const drop = ball(0.09, bm(0xdfe6ee)); root.add(drop);
    const ST = ['Dung dịch CuSO₄ màu xanh lam', 'Vài giọt NH₃: kết tủa xanh nhạt Cu(OH)₂', 'NH₃ dư: kết tủa tan, dung dịch xanh thẫm'], BT = ['▶ Nhỏ vài giọt dung dịch NH₃', '▶ Thêm dung dịch NH₃ đến dư', '↺ Làm lại'];
    function paint() { lead(hud, paint, S, [], 'Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄](OH)₂',
      'Nhỏ từ từ dung dịch ammonia vào dung dịch CuSO₄. Lúc đầu xuất hiện kết tủa xanh nhạt Cu(OH)₂. <b>Dự đoán: nếu tiếp tục thêm NH₃ đến dư thì kết tủa nhiều lên hay tan đi? Vì sao?</b>',
      'Kết tủa <b>tan</b>, tạo dung dịch <b>màu xanh thẫm</b>. Các phân tử NH₃ dùng cặp electron tự do của N để liên kết với ion Cu²⁺ bằng <b>liên kết cho – nhận</b>, tạo <b>phức chất</b> [Cu(NH₃)₄]²⁺. Trong phức chất, Cu²⁺ là <b>nguyên tử trung tâm</b>, NH₃ là <b>phối tử</b>. Sự tạo phức làm thay đổi màu sắc và độ tan – dấu hiệu thường dùng để nhận ra phức chất được tạo thành. (Trong nước, ion đồng vốn cũng ở dạng phức với nước: [Cu(H₂O)₆]²⁺ màu xanh lam.)',
      [[BT[S.st], () => { S.st = (S.st + 1) % 3; A.p = S.st ? 0 : 1; S.show = false; }, 'pri']]); }
    VIEW(ctx);
    ui.title(P, 'Sự tạo thành phức chất', 'Hóa 12 · Phức chất');
    ui.p(P, 'Bấm nút để thêm dần ammonia và quan sát hai giai đoạn: tạo kết tủa, rồi kết tủa tan do tạo phức.');
    ui.note(P, 'Tương tự: AgCl tan trong dung dịch NH₃ do tạo phức [Ag(NH₃)₂]⁺ – chính là phức trong thuốc thử Tollens.');
    Lab.details(P, ANS, 'CuSO₄ + 2NH₃ + 2H₂O → Cu(OH)₂↓ + (NH₄)₂SO₄.<br>Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄](OH)₂ (xanh thẫm).');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; A.p = Math.min(1, A.p + dt / 6); const st = S.st, q = smooth(A.p);
      tb.liq.set(0.05, st === 0 ? 1.5 : st === 1 ? lerp(1.5, 1.75, q) : lerp(1.75, 2.3, q)); setOp(tb.ly, st === 1 ? q * 0.95 : st === 2 ? (1 - q) * 0.95 : 0);
      if (st === 2) tint(tb, 0x8cc4f5, 0x1f2fb0, q, 0.5, 0.85); else tint(tb, 0x5ab0ff, 0x8cc4f5, st === 1 ? q : 0, 0.6, 0.5);
      drop.visible = st > 0 && A.p < 0.8; drop.position.set(0, lerp(tb.Y(4.3), tb.Y(2.3), (A.t * 1.6) % 1), 0); lb.el.textContent = ST[st]; } };
  },
});

/* ---------- Dạng hình học của phức chất ---------- */
Lab.register({
  id: 'hinh-dang-phuc-chat', subject: 'hoa', group: 'Hóa 12 · Phức chất', icon: '💠', title: 'Dạng hình học của phức chất', desc: 'Mô hình xoay được của phức tứ diện, vuông phẳng và bát diện: nguyên tử trung tâm và các phối tử',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, spin: true, show: false }, A = { a: 0.5 }, G = new T.Group(), F = new T.Group(); wall(root); root.add(G, F); G.position.set(0, 6.6, 0);
    const lb = ctx.label('', V(0, 9.6, 0), 'red'); lb.pri = 4; const q = 1 / Math.sqrt(3), SM = M(0xaab2c4, 0.5), hex = c => '#' + c.toString(16).padStart(6, '0');
    const CX = [
      { nm: '[CoCl₄]²⁻', info: 'Tứ diện · số phối trí 4', c: 0xd96aa8, l: 0x4fbf6a, lt: 'Cl⁻', ps: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(x => x * q * 2.1)) },
      { nm: '[PtCl₄]²⁻', info: 'Vuông phẳng · số phối trí 4', c: 0xc9ced6, l: 0x4fbf6a, lt: 'Cl⁻', ps: [[2.1, 0, 0], [-2.1, 0, 0], [0, 0, 2.1], [0, 0, -2.1]] },
      { nm: '[Fe(H₂O)₆]³⁺', info: 'Bát diện · số phối trí 6', c: 0xd9a030, l: 0xd9534a, lt: 'H₂O', ps: [[2.1, 0, 0], [-2.1, 0, 0], [0, 2.1, 0], [0, -2.1, 0], [0, 0, 2.1], [0, 0, -2.1]] }];
    function scene() { Lab.clearGroup(G); Lab.clearGroup(F); const c = CX[S.tab]; G.add(ball(0.6, M(c.c, 0.4)));
      c.ps.forEach(p => { stick(G, V(0, 0, 0), V(p[0], p[1], p[2]), 0.08, SM); G.add(ball(0.45, M(c.l, 0.45), p[0], p[1], p[2])); });
      txt(F, c.info, 0, 3.75, 0.42, '#ffd84a'); txt(F, '● nguyên tử trung tâm', -5.6, 6.9, 0.32, hex(c.c)); txt(F, '● phối tử ' + c.lt, -5.6, 6.3, 0.32, hex(c.l)); noSh(G); }
    function paint() { lead(hud, paint, S, tabs(S, ['Tứ diện', 'Vuông phẳng', 'Bát diện'], scene), 'Nguyên tử trung tâm và phối tử',
      'Trong phức chất, các phối tử (phân tử hoặc anion) liên kết với nguyên tử trung tâm bằng liên kết cho – nhận. <b>Dự đoán: bốn phối tử có thể sắp xếp quanh nguyên tử trung tâm theo mấy cách? Còn sáu phối tử thì xếp thành hình gì?</b>',
      'Phức có <b>bốn phối tử</b> thường có dạng <b>tứ diện</b> (ví dụ [CoCl₄]²⁻) hoặc <b>vuông phẳng</b> (ví dụ [PtCl₄]²⁻). Phức có <b>sáu phối tử</b> có dạng <b>bát diện</b> (ví dụ [Fe(H₂O)₆]³⁺, [Cu(H₂O)₆]²⁺). Mỗi phối tử góp một cặp electron chưa liên kết vào orbital trống của nguyên tử trung tâm. Số liên kết mà nguyên tử trung tâm tạo với các phối tử gọi là <b>số phối trí</b>.',
      [[S.spin ? '⏸ Dừng quay' : '▶ Cho quay tiếp', () => { S.spin = !S.spin; }, '']]); }
    ctx.view([0, 5.9, 22], [0, 5.7, 0], { min: 6, max: 60 });
    ui.title(P, 'Dạng hình học của phức chất', 'Hóa 12 · Phức chất');
    ui.p(P, 'Quả cầu ở giữa là nguyên tử trung tâm; các quả cầu xung quanh là phối tử (vẽ gọn thành một quả cầu). Kéo chuột để tự xoay mô hình.');
    ui.note(P, 'Phức chất có nhiều ứng dụng: thuốc chữa ung thư cisplatin [PtCl₂(NH₃)₂], hemoglobin vận chuyển oxygen (phức của sắt), chlorophyll (phức của magnesium).');
    Lab.details(P, ANS, 'Tứ diện và vuông phẳng: số phối trí 4. Bát diện: số phối trí 6.<br>Liên kết trong phức chất: liên kết cho – nhận từ phối tử đến nguyên tử trung tâm.');
    scene(); paint();
    return { hudOnly: true, update(dt) { if (S.spin) A.a += dt * 0.5; G.rotation.set(0.3, A.a, 0); lb.el.textContent = CX[S.tab].nm; } };
  },
});
})();
