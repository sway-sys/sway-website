/* KHTN 6 – Chất quanh ta, vật liệu – nhiên liệu, hỗn hợp – tách chất */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte, MT = Lab.mat.metal;
const { tm, ball, basic, fm, ANS } = Lab.k, { wall } = Lab.kb, { noSh } = Lab.k10, { sld, seg, mol, fly, scatter, flame } = Lab.k12p, { SUB, GR, PI2 } = Lab.k6;
/* dùng chung cho các file KHTN 6: nhãn trạng thái phía trên, góc nhìn kiểu bảng, màu pha trộn, ống/phễu thủy tinh */
const top = ctx => { const lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4; return lb; }, vw = ctx => ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
const CA = new T.Color(), CB = new T.Color(), mixc = (mat, a, b, k) => mat.color.copy(CA.set(a)).lerp(CB.set(b), clamp(k, 0, 1));
const glass = (rt, rb, hh, x, y, op = 0.16) => { const mt = tm(0xbfd8ff, op); mt.side = T.DoubleSide; const m = new T.Mesh(new T.CylinderGeometry(rt, rb, hh, 36, 1, true), mt); m.position.set(x, y, 0); return m; };
Object.assign(Lab.k6, { top, vw, mixc, glass });

/* ---------- Sự đa dạng của chất: tính chất vật lí, tính chất hóa học ---------- */
Lab.register({
  id: 'tinh-chat-cua-chat', subject: SUB, group: GR + 'Sự đa dạng của chất', icon: '🧂', title: 'Tính chất của chất', desc: 'Đun đường, hòa tan muối, để đinh sắt ngoài không khí ẩm: biến đổi nào vẫn giữ nguyên chất, biến đổi nào tạo ra chất mới',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, t: 0, show: false };
    const EX = [['Đun nóng đường', 'Thời gian đun', 'Đun nóng một thìa đường trắng trên ngọn lửa.', 'Lúc đầu đường <b>nóng chảy</b> thành chất lỏng: vẫn là đường, chỉ đổi thể → đó là <b>tính chất vật lí</b>. Đun tiếp, đường <b>cháy</b> thành than đen và hơi nước: có <b>chất mới</b> tạo thành → đó là <b>tính chất hóa học</b>.'],
      ['Hòa tan muối', 'Khuấy', 'Cho một thìa muối ăn vào cốc nước rồi khuấy.', 'Muối <b>tan</b> trong nước: hạt muối biến mất nhưng nước có vị mặn, cô cạn lại thu được muối. Không có chất mới → tính tan là <b>tính chất vật lí</b>.'],
      ['Đinh sắt bị gỉ', 'Thời gian', 'Để một chiếc đinh sắt ngoài không khí ẩm nhiều ngày.', 'Sắt tác dụng với oxygen và hơi nước trong không khí tạo thành <b>gỉ sắt</b> màu nâu, xốp, giòn: đó là <b>chất mới</b> → sự gỉ thể hiện <b>tính chất hóa học</b> của sắt.']];
    wall(root); const G = EX.map(() => { const g = new T.Group(); root.add(g); return g; }), steel = MT(0xc3cad6, 0.3);
    const sg = ball(1, M(0xffffff, 0.8), -0.6, 6.45, 0, 1, 0.5, 1), fl = flame(G[0], -0.6, 5.3), sm = Array.from({ length: 7 }, (_, i) => { const b = ball(0.28, tm(0x555b66, 0.5)); b.ph = i / 7; G[0].add(b); return b; });
    G[0].add(Lab.box(3.2, 0.16, 1.4, steel, -0.6, 6.2, 0, 0.05), Lab.box(4.2, 0.16, 0.35, steel, 3.0, 6.2, 0, 0.05), sg);
    const wat = Lab.cyl(1.9, 3.2, tm(0x6fb6ff, 0.4), 0, 5.4, 0, 36), gr = Array.from({ length: 26 }, (_, i) => { const b = ball(0.11, basic(0xffffff)); b.x0 = -1.3 + (i * 0.73) % 2.6; b.z0 = -0.9 + (i * 0.41) % 1.8; b.d = (i % 5) * 0.12; G[1].add(b); return b; });
    G[1].add(Lab.k6.glass(2, 2, 4.4, 0, 5.9), wat, Lab.cyl(2, 0.1, tm(0xbfd8ff, 0.3), 0, 3.75, 0, 36));
    const nm = M(0x9aa3b0, 0.4), nail = Lab.cyl(0.2, 5.4, nm, 0, 6.2, 0, 16), hd = Lab.cyl(0.5, 0.18, nm, -2.75, 6.2, 0, 20), tip = new T.Mesh(new T.ConeGeometry(0.2, 0.7, 16), nm); nail.rotation.z = hd.rotation.z = Math.PI / 2; tip.rotation.z = -Math.PI / 2; tip.position.set(3.05, 6.2, 0);
    const fk = Array.from({ length: 16 }, (_, i) => { const b = ball(0.13, M(0x8a3f1c, 0.95), -2.3 + (i * 1.37) % 4.8, 6.2 + 0.19 * Math.sin(i * 2.4), 0.19 * Math.cos(i * 2.4), 1.5, 0.8, 1); G[2].add(b); return b; }); G[2].add(nail, hd, tip); noSh(root);
    const lb = top(ctx);
    function paint() { const e = EX[S.k];
      lead(hud, paint, S, EX.map((q, i) => [q[0], () => { if (S.k !== i) { S.k = i; S.t = 0; S.show = false; } }, S.k === i ? 'on' : '']), 'Tính chất vật lí: không tạo chất mới · Tính chất hóa học: có tạo chất mới',
        e[2] + ' Kéo thanh trượt để theo dõi. <b>Dự đoán: sau biến đổi này có chất mới tạo thành không? Dấu hiệu nào cho em biết?</b>', e[3], [],
        sld(hS(e[1], 0, 1, 0.01, S.t, x => { S.t = x; }, x => S.k === 2 ? Math.round(x * 30) + ' ngày' : S.k === 0 ? Math.round(x * 120) + ' s' : Math.round(x * 100) + ' %'))); }
    vw(ctx);
    ui.title(P, 'Tính chất của chất', GR + 'Sự đa dạng của chất');
    ui.p(P, '<b>Tính chất vật lí</b>: thể, màu, mùi, vị, tính tan, tính dẫn điện, dẫn nhiệt, nhiệt độ nóng chảy, nhiệt độ sôi… <b>Tính chất hóa học</b>: khả năng biến đổi thành chất khác (cháy, bị gỉ, bị phân hủy…).');
    ui.note(P, 'Vật thể do một hay nhiều chất tạo nên: chiếc đinh (vật thể) làm bằng sắt (chất); cốc nước muối gồm nước và muối ăn.');
    Lab.details(P, ANS, 'Đường nóng chảy, muối tan: tính chất vật lí.<br>Đường cháy thành than, sắt bị gỉ: tính chất hóa học (có chất mới).');
    paint();
    return { hudOnly: true, update(dt, time) { const t = S.t; G.forEach((g, i) => { g.visible = i === S.k; });
      if (S.k === 0) { const a = clamp((t - 0.15) / 0.3, 0, 1), b = clamp((t - 0.55) / 0.4, 0, 1); sg.scale.set(1.25 + 0.4 * a, 0.62 - 0.32 * a + 0.3 * b, 1 + 0.2 * a); sg.position.y = 6.2 + sg.scale.y * 0.8; mixc(sg.material, b > 0 ? 0xf2c77a : 0xffffff, b > 0 ? 0x17140f : 0xf2c77a, b > 0 ? b : a); fl.scale.set(1, 1.7 + 0.15 * Math.sin((time || 0) * 14), 1);
        sm.forEach(s => { s.visible = b > 0.15; const u = ((time || 0) * 0.3 + s.ph) % 1; s.position.set(-0.6 + 0.6 * Math.sin(u * 9 + s.ph * 20), 7 + u * 2.4, 0.2); s.scale.setScalar(0.5 + u * 1.3); });
        lb.el.textContent = t < 0.15 ? 'Đường rắn, màu trắng' : b <= 0 ? 'Đường nóng chảy thành chất lỏng · vẫn là đường' : 'Đường cháy thành than đen · có chất mới'; }
      else if (S.k === 1) { gr.forEach(g => { const u = clamp(t * 2.5 - g.d, 0, 1), f = clamp((t - 0.3 - g.d * 0.6) / 0.4, 0, 1); g.position.set(g.x0 + (t > 0.3 ? 0.3 * Math.sin(t * 25 + g.x0 * 9) : 0), lerp(7.6, 4.1 + (g.d * 3), u), g.z0); g.scale.setScalar(Math.max(0.001, 1 - f)); });
        lb.el.textContent = t < 0.3 ? 'Hạt muối rơi xuống đáy cốc' : t < 0.85 ? 'Hạt muối nhỏ dần rồi biến mất' : 'Nước muối trong suốt, có vị mặn · vẫn là muối và nước'; }
      else { mixc(nm, 0x9aa3b0, 0x8a4a22, t); nm.roughness = 0.4 + 0.55 * t; fk.forEach((f, i) => { f.visible = t > 0.15 + i * 0.05; }); lb.el.textContent = t < 0.15 ? 'Đinh sắt mới: xám, sáng bóng' : t < 0.6 ? 'Xuất hiện các đốm gỉ màu nâu' : 'Đinh phủ đầy gỉ sắt · có chất mới'; } } };
  },
});

/* ---------- Các thể của chất và sự chuyển thể ---------- */
Lab.register({
  id: 'ba-the-cua-chat', subject: SUB, group: GR + 'Các thể của chất và sự chuyển thể', icon: '🧊', title: 'Ba thể của chất và sự chuyển thể', desc: 'Đun nóng hoặc làm lạnh nước trong bình kín: các hạt sắp xếp và chuyển động ra sao ở thể rắn, lỏng, khí; nóng chảy, bay hơi, sôi, ngưng tụ, đông đặc',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { T: -20, show: false }, A = { st: -1 }, BX = [-3.4, 3.4, 4.0, 9.1, 0.5], N = 48, C = 8;
    wall(root); const ps = mol(root, N, 0x6fc3ff, 0.17); [[BX[0], BX[2], BX[1], BX[2]], [BX[0], BX[2], BX[0], BX[3]], [BX[1], BX[2], BX[1], BX[3]], [BX[0], BX[3], BX[1], BX[3]]].forEach(q => seg(root, V(q[0] - 0.2 * 0, q[1] - 0.2, 0), V(q[2], q[3] - 0.2, 0), 0.05));
    ps.forEach((m, i) => { m.gx = (i % C - (C - 1) / 2) * 0.42; m.gy = BX[2] + 0.05 + Math.floor(i / C) * 0.42; m.ph = i * 1.7; }); noSh(root);
    const lb = top(ctx), lS = ctx.label('', V(5.9, 6.4, 0), 'yellow'), st = () => S.T <= 0 ? 0 : S.T < 100 ? 1 : 2;
    function paint() { lead(hud, paint, S, [], 'Rắn ⇄ lỏng: nóng chảy / đông đặc · Lỏng ⇄ khí: bay hơi (sôi) / ngưng tụ',
      'Một lượng nước đá đựng trong bình kín, mỗi chấm là một hạt nước. Tăng dần nhiệt độ. <b>Dự đoán: các hạt sắp xếp và chuyển động khác nhau thế nào ở ba thể? Ở nhiệt độ nào nước đá nóng chảy, nước sôi?</b>',
      '<b>Thể rắn</b>: các hạt xếp sít nhau, chỉ dao động tại chỗ → có hình dạng và thể tích xác định, rất khó nén. <b>Thể lỏng</b>: các hạt ở gần nhau nhưng trượt lên nhau → có thể tích xác định, không có hình dạng riêng, khó nén. <b>Thể khí</b>: các hạt ở xa nhau, chuyển động tự do → chiếm hết bình, dễ nén. Nước đá <b>nóng chảy ở 0 °C</b>, nước <b>sôi ở 100 °C</b>; nước <b>bay hơi</b> ở mọi nhiệt độ, càng nóng bay hơi càng nhanh.', [],
      sld(hS('Nhiệt độ', -20, 120, 1, S.T, x => { S.T = x; }, x => (x < 0 ? '−' + (-x) : x) + ' °C'))); }
    vw(ctx);
    ui.title(P, 'Các thể của chất và sự chuyển thể', GR + 'Các thể của chất và sự chuyển thể');
    ui.p(P, '<b>Nóng chảy</b>: rắn → lỏng. <b>Đông đặc</b>: lỏng → rắn. <b>Bay hơi</b>: lỏng → khí (xảy ra trên mặt thoáng ở mọi nhiệt độ). <b>Sôi</b>: bay hơi cả trong lòng chất lỏng, ở nhiệt độ xác định. <b>Ngưng tụ</b>: khí → lỏng.');
    ui.note(P, 'Mô hình vẽ rất ít hạt và phóng to; trong thực tế một giọt nước chứa số hạt vô cùng lớn.');
    Lab.details(P, ANS, 'Dưới 0 °C: rắn. Từ 0 °C đến dưới 100 °C: lỏng, có một số hạt bay hơi. Từ 100 °C: sôi, chuyển hết sang thể khí.<br>Hạ nhiệt độ: hơi nước ngưng tụ, rồi nước đông đặc.');
    paint();
    return { hudOnly: true, update(dt, time) { dt = Math.min(dt || 0.016, 0.05); const s = st(), tt = time || 0;
      if (s !== A.st) { if (s === 1 && A.st === 0) scatter(ps, [-3.2, 3.2, BX[2], BX[2] + 1.5, BX[4]]); A.st = s; }
      if (s === 0) { const am = 0.02 + 0.05 * (S.T + 20) / 20; ps.forEach(m => m.position.set(m.gx + am * Math.sin(tt * 17 + m.ph), m.gy + am * Math.cos(tt * 15 + m.ph * 1.3), 0)); }
      else if (s === 1) { const nv = Math.floor(S.T / 9); fly(ps.slice(0, nv), dt, 3.5 + S.T * 0.02, BX); fly(ps.slice(nv), dt, 0.8 + S.T * 0.012, [BX[0], BX[1], BX[2], BX[2] + 1.6, BX[4]]); }
      else fly(ps, dt, 5 + (S.T - 100) * 0.05, BX);
      lS.el.textContent = ['Thể rắn', 'Thể lỏng', 'Thể khí'][s]; lb.el.textContent = S.T === 0 ? '0 °C: nước đá nóng chảy ⇄ nước đông đặc' : S.T === 100 ? '100 °C: nước sôi' : s === 0 ? 'Nước đá: các hạt chỉ dao động tại chỗ' : s === 1 ? 'Nước lỏng: các hạt trượt lên nhau · một số hạt bay hơi' : 'Hơi nước: các hạt chuyển động tự do, chiếm hết bình'; } };
  },
});

/* ---------- Oxygen. Không khí ---------- */
Lab.register({
  id: 'oxygen-khong-khi', subject: SUB, group: GR + 'Oxygen. Không khí', icon: '🕯️', title: 'Oxygen trong không khí', desc: 'Úp cốc lên ngọn nến đang cháy đặt trong chậu nước: nến tắt, nước dâng lên chiếm khoảng 1/5 cốc – phần thể tích của oxygen',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { on: 0, show: false }, A = { t: 0, y: 3.2 }, YB = 4.0, H = 4.5, R = 1.5;
    wall(root); root.add(Lab.box(11, 1.0, 3, tm(0x6fb6ff, 0.4), 0, YB + 0.5, 0, 0.05), Lab.box(11.4, 0.2, 3.3, M(0x8f98a8, 0.6), 0, YB - 0.1, 0, 0.05), Lab.cyl(0.9, 0.2, M(0xd8c79a, 0.8), 0, YB + 1.05, 0, 24), Lab.cyl(0.22, 1.4, M(0xfff4d6, 0.7), 0, YB + 1.85, 0, 16));
    const fl = flame(root, 0, YB + 2.9), cup = new T.Group(), inner = Lab.cyl(R - 0.06, 1, tm(0x6fb6ff, 0.55), 0, 0, 0, 36); cup.add(Lab.k6.glass(R, R, H, 0, H / 2, 0.2), Lab.cyl(R, 0.1, tm(0xbfd8ff, 0.3), 0, H, 0, 36)); for (let i = 1; i < 5; i++) cup.add(Lab.box(0.5, 0.05, 0.05, basic(0xffffff), R - 0.1, i * H / 5, 0.6, 0.01)); root.add(cup, inner); noSh(root);
    const lb = top(ctx), lW = ctx.label('', V(3.6, YB + 1.4, 0), 'yellow');
    function paint() { lead(hud, paint, S, [], 'Oxygen chiếm khoảng 1/5 thể tích không khí và duy trì sự cháy',
      'Gắn cây nến lên miếng xốp nổi trong chậu nước, đốt nến rồi úp một cốc thủy tinh (đã chia 5 vạch đều nhau) lên. <b>Dự đoán: ngọn nến sẽ ra sao? Mực nước trong cốc thay đổi thế nào? Vì sao?</b>',
      'Nến cháy dùng hết <b>oxygen</b> trong cốc rồi <b>tắt</b>. Nước dâng lên chiếm chỗ phần khí đã mất, khoảng <b>1/5 chiều cao cốc</b> → oxygen chiếm khoảng 1/5 (21 %) thể tích không khí. Phần còn lại chủ yếu là <b>nitrogen</b> (78 %), không duy trì sự cháy; 1 % là carbon dioxide, hơi nước và các khí khác. Oxygen cần cho sự cháy và sự hô hấp.',
      [[S.on ? '↺ Nhấc cốc ra, đốt lại nến' : '🕯 Úp cốc lên ngọn nến', () => { S.on = 1 - S.on; A.t = 0; }, 'pri']]); }
    vw(ctx);
    ui.title(P, 'Oxygen. Không khí', GR + 'Oxygen. Không khí');
    ui.p(P, 'Oxygen là chất khí không màu, không mùi, không vị, ít tan trong nước, nặng hơn không khí. Không khí là hỗn hợp khí: 78 % nitrogen, 21 % oxygen, 1 % các khí khác (theo thể tích).');
    ui.note(P, 'Trong thí nghiệm thật mực nước dâng xấp xỉ 1/5 và còn phụ thuộc vào sự nóng lên, nguội đi của khí trong cốc.');
    Lab.details(P, ANS, 'Nến tắt sau vài giây. Nước dâng lên khoảng 1 vạch trong 5 vạch của cốc → oxygen chiếm khoảng 1/5 thể tích không khí.');
    paint();
    return { hudOnly: true, update(dt, time) { dt = Math.min(dt || 0.016, 0.05); if (S.on) A.t += dt; A.y += ((S.on ? 0.25 : 3.4) - A.y) * Math.min(1, dt * 4); cup.position.set(0, YB + A.y, 0);
      const burn = S.on ? clamp(1 - (A.t - 1) / 3, 0, 1) : 1, rise = S.on ? clamp((A.t - 1.5) / 3.5, 0, 1) * (H / 5 - 0.75) : 0, hw = 0.75 + rise; fl.visible = burn > 0.02; fl.scale.set(burn, (1.7 + 0.15 * Math.sin((time || 0) * 14)) * burn, burn); fl.position.y = YB + 2.6 + 0.35 * burn;
      inner.visible = S.on && A.y < 0.4; inner.scale.y = hw; inner.position.y = YB + 0.25 + hw / 2; lW.on = inner.visible && rise > 0.05; lW.el.textContent = 'Nước dâng ≈ ' + fm(rise / (H / 5 - 0.75), 1) + ' vạch'; lW.anchor.y = YB + 0.3 + hw;
      lb.el.textContent = !S.on ? 'Nến cháy trong không khí' : burn > 0.02 ? 'Nến cháy yếu dần: oxygen trong cốc đang giảm' : rise < H / 5 - 0.8 ? 'Nến tắt · nước đang dâng lên trong cốc' : 'Nước chiếm khoảng 1/5 cốc: phần oxygen đã cháy hết'; } };
  },
});

/* ---------- Một số vật liệu ---------- */
Lab.register({
  id: 'tinh-chat-vat-lieu', subject: SUB, group: GR + 'Một số vật liệu', icon: '🔩', title: 'Tính chất của vật liệu', desc: 'Thử lần lượt thanh đồng, nhôm, nhựa, gỗ, thủy tinh, cao su: vật liệu nào dẫn điện, vật liệu nào dẫn nhiệt tốt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { m: 0, md: 0, show: false }, A = { t: 0 }, MA = [['Đồng', 1, 0xc8763a, 'kim loại'], ['Nhôm', 1, 0xc9ced6, 'kim loại'], ['Nhựa', 0, 0x3fa7e0, 'nhựa'], ['Gỗ', 0, 0x9a6a3c, 'gỗ'], ['Thủy tinh', 0, 0xbfe3ee, 'thủy tinh'], ['Cao su', 0, 0x2b2f38, 'cao su']], YR = 6.6;
    wall(root); const rm = M(0xc8763a, 0.45), rod = Lab.box(7, 0.45, 0.45, rm, 0, YR, 0, 0.06); root.add(rod);
    const E = new T.Group(), Hh = new T.Group(); root.add(E, Hh); const bm = basic(0x555b66), bulb = ball(0.55, bm, 5.6, 4.6, 0), halo = ball(1.0, tm(0xffe27a, 0.3), 5.6, 4.6, 0); E.add(Lab.box(2.2, 0.9, 0.9, M(0x2f9a5a, 0.6), -5.2, 4.6, 0, 0.1), Lab.box(0.2, 0.4, 0.4, M(0xc3cad6, 0.4), -4.0, 4.6, 0, 0.03), bulb, halo, Lab.cyl(0.3, 0.5, M(0x8f98a8, 0.5), 5.6, 4.0, 0, 16));
    [[-3.5, YR, -6.6, YR], [-6.6, YR, -6.6, 4.6], [-6.6, 4.6, -6.3, 4.6], [-3.9, 4.6, 0, 4.6], [0, 4.6, 5.3, 4.0], [5.9, 4.0, 6.8, 4.0], [6.8, 4.0, 6.8, YR], [6.8, YR, 3.5, YR]].forEach(q => seg(E, V(q[0], q[1], 0), V(q[2], q[3], 0), 0.04));
    const fl = flame(Hh, -3, YR - 1.5), wax = ball(0.4, M(0xfff0c2, 0.7), 3.1, YR - 0.55, 0), wy = ctx.label('Viên sáp', V(4.6, YR - 0.6, 0)); Hh.add(Lab.cyl(0.5, 0.6, M(0x8f98a8, 0.6), -3, YR - 2.4, 0, 16), wax); noSh(root);
    const lb = top(ctx);
    function paint() { const q = MA[S.m];
      lead(hud, paint, S, MA.map((x, i) => [x[0], () => { S.m = i; A.t = 0; }, S.m === i ? 'on' : '']), 'Mỗi vật liệu có tính chất riêng → chọn vật liệu phù hợp với mục đích sử dụng',
        S.md ? `Hơ nóng một đầu thanh ${q[0].toLowerCase()}, đầu kia gắn một viên sáp. <b>Dự đoán: viên sáp có chảy và rơi xuống không? Vật liệu này dẫn nhiệt tốt hay kém?</b>` : `Nối thanh ${q[0].toLowerCase()} vào mạch điện gồm pin và bóng đèn. <b>Dự đoán: đèn có sáng không? Vật liệu này dẫn điện hay cách điện?</b>`,
        (q[1] ? `${q[0]} là <b>kim loại</b>: dẫn điện và dẫn nhiệt tốt, dễ dát mỏng, kéo sợi → làm dây điện, xoong nồi.` : `${q[0]} <b>không dẫn điện</b> và dẫn nhiệt kém → dùng làm vỏ dây điện, tay cầm xoong nồi, vật cách điện, cách nhiệt.`) + ' Ngoài ra: nhựa nhẹ, bền, dễ tạo hình; cao su đàn hồi, không thấm nước; thủy tinh trong suốt nhưng giòn; gỗ bền chắc, dễ tạo hình nhưng dễ cháy, dễ mục.',
        [[S.md ? '💡 Chuyển sang thử dẫn điện' : '🔥 Chuyển sang thử dẫn nhiệt', () => { S.md = 1 - S.md; A.t = 0; S.show = false; }, 'pri']]); }
    vw(ctx);
    ui.title(P, 'Một số vật liệu', GR + 'Một số vật liệu');
    ui.p(P, 'Vật liệu là chất hoặc hỗn hợp một số chất được con người dùng để làm ra vật dụng: kim loại, nhựa, gỗ, cao su, thủy tinh, gốm… Sử dụng vật liệu an toàn, hiệu quả và theo hướng <b>giảm thiểu, tái sử dụng, tái chế</b>.');
    Lab.details(P, ANS, 'Đồng, nhôm: đèn sáng, viên sáp chảy rơi.<br>Nhựa, gỗ, thủy tinh, cao su: đèn không sáng, viên sáp không rơi trong thời gian thử.');
    paint();
    return { hudOnly: true, update(dt, time) { dt = Math.min(dt || 0.016, 0.05); A.t += dt; const q = MA[S.m]; rm.color.set(q[2]); E.visible = !S.md; Hh.visible = !!S.md; wy.on = !!S.md;
      bm.color.set(q[1] ? 0xffe27a : 0x555b66); halo.visible = !!q[1]; halo.scale.setScalar(1 + 0.06 * Math.sin((time || 0) * 9)); fl.scale.set(1, 1.7 + 0.15 * Math.sin((time || 0) * 14), 1);
      const dr = q[1] ? clamp((A.t - 2.5) / 0.8, 0, 1) : 0; wax.position.y = YR - 0.55 - dr * dr * 2.3; wax.scale.set(1, 1 - 0.4 * dr, 1); wy.anchor.y = wax.position.y;
      lb.el.textContent = S.md ? (q[1] ? (dr > 0 ? q[0] + ' dẫn nhiệt tốt: sáp chảy và rơi' : 'Nhiệt đang truyền dọc thanh ' + q[0].toLowerCase() + '…') : q[0] + ' dẫn nhiệt kém: viên sáp vẫn nguyên') : q[0] + (q[1] ? ' dẫn điện: đèn sáng' : ' không dẫn điện: đèn tắt'); } };
  },
});

/* ---------- Một số nhiên liệu ---------- */
Lab.register({
  id: 'nhien-lieu-su-chay', subject: SUB, group: GR + 'Một số nhiên liệu', icon: '🔥', title: 'Đốt cháy nhiên liệu', desc: 'Chỉnh lượng không khí vào bếp gas: đủ oxygen thì lửa xanh, tỏa nhiều nhiệt; thiếu oxygen thì lửa vàng, có muội than và khí độc',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { a: 100, show: false }, YB = 4.4;
    wall(root); const pm = MT(0xc3cad6, 0.35), pot = Lab.cyl(2.6, 2.2, pm, 0, YB + 3.3, 0, 40), soot = Lab.cyl(2.62, 0.5, M(0x15130f, 0.95), 0, YB + 2.45, 0, 40); soot.material.transparent = true;
    root.add(Lab.box(8, 0.5, 3, M(0x39456b, 0.7), 0, YB - 0.25, 0, 0.08), Lab.cyl(1.7, 0.4, M(0x2b2f38, 0.6), 0, YB + 0.2, 0, 32), pot, soot, Lab.box(1.4, 0.25, 0.4, M(0x2b2f38, 0.6), 3.2, YB + 4.1, 0, 0.05), Lab.box(1.4, 0.25, 0.4, M(0x2b2f38, 0.6), -3.2, YB + 4.1, 0, 0.05));
    const fm2 = basic(0x3a8dff), fls = Array.from({ length: 9 }, (_, i) => { const b = new T.Mesh(new T.ConeGeometry(0.2, 1, 12), fm2); b.position.set(-1.6 + i * 0.4, YB + 1, 0.4); root.add(b); return b; }), sm = Array.from({ length: 8 }, (_, i) => { const b = ball(0.3, tm(0x2b2f38, 0.55)); b.ph = i / 8; b.sd = i % 2 ? 1 : -1; root.add(b); return b; }); noSh(root);
    const lb = top(ctx);
    function paint() { lead(hud, paint, S, [], 'Nhiên liệu cháy cần đủ oxygen: cháy hoàn toàn thì tỏa nhiều nhiệt, ít chất độc hại',
      'Bếp gas đang đun một nồi nước. Giảm dần lượng không khí đi vào bếp. <b>Dự đoán: màu ngọn lửa thay đổi thế nào? Khi nào đáy nồi bị đen? Đun kiểu nào tốn gas hơn?</b>',
      'Đủ oxygen: gas <b>cháy hoàn toàn</b>, ngọn lửa <b>xanh</b>, tỏa nhiều nhiệt, sản phẩm là carbon dioxide và hơi nước. Thiếu oxygen: gas <b>cháy không hoàn toàn</b>, lửa <b>vàng</b>, sinh muội than làm đen đáy nồi và khí carbon monoxide rất độc; nhiệt tỏa ra ít hơn nên tốn nhiên liệu. Vì vậy cần cung cấp đủ không khí, dùng bếp nơi thoáng khí.', [],
      sld(hS('Lượng không khí vào bếp', 20, 100, 1, S.a, x => { S.a = x; }, x => x + ' %'))); }
    vw(ctx);
    ui.title(P, 'Một số nhiên liệu', GR + 'Một số nhiên liệu');
    ui.p(P, 'Nhiên liệu là chất cháy được và tỏa nhiệt: <b>rắn</b> (than, củi), <b>lỏng</b> (xăng, dầu), <b>khí</b> (gas, khí thiên nhiên). Nhiên liệu hóa thạch không tái tạo được → dùng tiết kiệm, ưu tiên nhiên liệu tái tạo để bảo vệ môi trường và <b>an ninh năng lượng</b>.');
    Lab.details(P, ANS, 'Từ 100 % xuống khoảng 60 %: lửa còn xanh. Dưới 60 %: lửa ngả vàng, có khói đen, đáy nồi bám muội.');
    paint();
    return { hudOnly: true, update(dt, time) { const k = clamp((S.a - 20) / 50, 0, 1), tt = time || 0; k < 0.6 ? mixc(fm2, 0xff7a10, 0xffc22a, k / 0.6) : mixc(fm2, 0xbcd6ff, 0x3a8dff, (k - 0.6) / 0.4); fls.forEach((f, i) => { const hh = (k > 0.9 ? 2.2 : 3.4 - 1.2 * k) + (1 - k) * 0.8 * Math.sin(tt * 11 + i * 1.9) + 0.1 * Math.sin(tt * 17 + i); f.scale.set(1, hh * 0.62, 1); f.position.y = YB + 0.4 + hh * 0.31; });
      soot.material.opacity = 1 - k; soot.visible = k < 0.98; sm.forEach(s => { s.visible = k < 0.8; const u = (tt * 0.25 + s.ph) % 1; s.position.set(s.sd * (2.9 + 0.5 * Math.sin(u * 7 + s.ph * 9)), YB + 2.2 + u * 3.4, 0.3); s.scale.setScalar((0.5 + u) * (1.2 - k)); });
      lb.el.textContent = k > 0.9 ? 'Đủ oxygen: lửa xanh, nước nóng nhanh' : k > 0.5 ? 'Hơi thiếu oxygen: lửa ngả vàng, bắt đầu có muội' : 'Thiếu oxygen: lửa vàng, khói đen, đáy nồi đen · nước nóng chậm'; } };
  },
});

/* ---------- Hỗn hợp các chất ---------- */
Lab.register({
  id: 'hon-hop-dung-dich', subject: SUB, group: GR + 'Hỗn hợp các chất', icon: '🥛', title: 'Dung dịch, huyền phù, nhũ tương', desc: 'Cho muối, bột đất, dầu ăn vào nước rồi khuấy và để yên: hỗn hợp nào đồng nhất, hỗn hợp nào lắng xuống hay tách lớp',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, st: 0, show: false }, A = { t: 0 }, KD = [['Muối ăn', 0xffffff, 'dung dịch'], ['Bột đất', 0x8a5a2b, 'huyền phù'], ['Dầu ăn', 0xffd23a, 'nhũ tương']], Y0 = 3.9, HW = 4.2, R = 2.3;
    wall(root); const wm = tm(0x6fb6ff, 0.4), pm = basic(0xffffff), ps = Array.from({ length: 44 }, (_, i) => { const b = ball(0.13, pm); b.a = i * 2.4; b.rr = (0.25 + 0.75 * ((i * 0.618) % 1)) * (R - 0.35); b.u = (i * 0.377) % 1; root.add(b); return b; });
    root.add(Lab.k6.glass(R, R, HW + 1, 0, Y0 + (HW + 1) / 2), Lab.cyl(R - 0.05, HW, wm, 0, Y0 + HW / 2, 0, 40), Lab.cyl(R, 0.1, tm(0xbfd8ff, 0.3), 0, Y0 - 0.05, 0, 40)); const rodS = Lab.cyl(0.07, 6, M(0xe8ecf5, 0.4), 0, Y0 + 3.4, 0, 8); root.add(rodS); noSh(root);
    const lb = top(ctx);
    function paint() { const q = KD[S.k];
      lead(hud, paint, S, KD.map((x, i) => [x[0] + ' + nước', () => { S.k = i; S.st = 0; A.t = 0; }, S.k === i ? 'on' : '']), 'Hỗn hợp đồng nhất (dung dịch) · hỗn hợp không đồng nhất (huyền phù, nhũ tương)',
        `Cho ${q[0].toLowerCase()} vào cốc nước, khuấy đều rồi để yên. <b>Dự đoán: sau khi khuấy có còn nhìn thấy ${q[0].toLowerCase()} không? Để yên một lúc thì hỗn hợp thay đổi thế nào?</b>`,
        ['Muối tan hết, hỗn hợp trong suốt, chỗ nào cũng như nhau và để yên không thay đổi: đó là <b>hỗn hợp đồng nhất</b>, gọi là <b>dung dịch</b> (muối là chất tan, nước là dung môi).', 'Các hạt đất không tan, lơ lửng làm nước đục: đó là <b>huyền phù</b> (chất rắn lơ lửng trong chất lỏng), một <b>hỗn hợp không đồng nhất</b>. Để yên, hạt rắn <b>lắng xuống</b> đáy.', 'Dầu không tan, khuấy mạnh thì thành các giọt nhỏ lơ lửng trong nước: đó là <b>nhũ tương</b> (chất lỏng lơ lửng trong chất lỏng), một <b>hỗn hợp không đồng nhất</b>. Để yên, dầu nổi lên và <b>tách lớp</b>.'][S.k] + ' Chất tinh khiết chỉ gồm một chất; hỗn hợp gồm từ hai chất trở lên trộn lẫn vào nhau.',
        [[S.st ? '↺ Làm lại' : '🥄 Khuấy đều rồi để yên', () => { S.st = 1 - S.st; A.t = 0; }, 'pri']]); }
    vw(ctx);
    ui.title(P, 'Hỗn hợp các chất', GR + 'Hỗn hợp các chất');
    ui.p(P, 'Khả năng tan của các chất trong nước khác nhau: có chất tan nhiều (muối, đường), có chất tan ít, có chất không tan (cát, dầu ăn). Lượng chất rắn hòa tan được phụ thuộc vào <b>nhiệt độ</b> (nước nóng thường hòa tan được nhiều hơn), <b>lượng nước</b> và bản chất của chất; khuấy hay nghiền nhỏ chỉ làm tan nhanh hơn. Một số chất khí cũng tan trong nước tạo thành dung dịch (khí carbon dioxide trong nước ngọt có ga, oxygen trong nước ao hồ).');
    Lab.details(P, ANS, 'Muối + nước: dung dịch, để yên không đổi.<br>Bột đất + nước: huyền phù, để yên thì lắng.<br>Dầu ăn + nước: nhũ tương, để yên thì dầu nổi lên trên.');
    paint();
    return { hudOnly: true, update(dt, time) { dt = Math.min(dt || 0.016, 0.05); if (S.st) A.t += dt; const t = A.t, stir = S.st && t < 2, q = KD[S.k], tt = time || 0, rest = clamp((t - 2) / 5, 0, 1); pm.color.set(q[1]);
      rodS.visible = !!stir; rodS.position.set(1.2 * Math.cos(tt * 9), Y0 + 3.4, 1.2 * Math.sin(tt * 9)); rodS.rotation.z = 0.15;
      ps.forEach(b => { const mid = Y0 + 0.3 + b.u * (HW - 0.6), a = b.a + (stir ? tt * 4 : 0); let y, sc = 1;
        if (S.k === 0) { y = S.st ? lerp(Y0 + 0.2 + b.u * 0.4, mid, clamp(t / 1.2, 0, 1)) : Y0 + 0.2 + b.u * 0.4; sc = S.st ? 1 - clamp((t - 0.6) / 1.4, 0, 1) : 1; }
        else if (S.k === 1) y = S.st ? lerp(mid, Y0 + 0.2 + b.u * 0.45, stir ? 0 : clamp(rest * (1.6 - b.u * 0.6), 0, 1)) : Y0 + 0.2 + b.u * 0.45;
        else { y = S.st ? lerp(mid, Y0 + HW - 0.15 - b.u * 0.35, stir ? 0 : clamp(rest * (1 + b.u), 0, 1)) : Y0 + HW - 0.15 - b.u * 0.35; sc = 1.5; }
        b.position.set(b.rr * Math.cos(a), y, b.rr * Math.sin(a) * 0.6); b.scale.setScalar(Math.max(0.001, sc)); });
      mixc(wm, 0x6fb6ff, 0xa98a62, S.k === 1 && S.st ? 1 - rest : 0);
      lb.el.textContent = !S.st ? 'Vừa cho ' + q[0].toLowerCase() + ' vào nước, chưa khuấy' : stir ? 'Đang khuấy…' : S.k === 0 ? 'Dung dịch muối: trong suốt, đồng nhất' : rest < 1 ? (S.k === 1 ? 'Huyền phù: hạt đất lơ lửng, đang lắng dần' : 'Nhũ tương: giọt dầu lơ lửng, đang nổi dần') : (S.k === 1 ? 'Để yên: đất lắng xuống đáy' : 'Để yên: dầu nổi lên, tách thành lớp'); } };
  },
});

/* ---------- Tách chất khỏi hỗn hợp ---------- */
Lab.register({
  id: 'tach-chat-khoi-hon-hop', subject: SUB, group: GR + 'Tách chất khỏi hỗn hợp', icon: '⚗️', title: 'Lọc, cô cạn, chiết', desc: 'Tách cát khỏi nước bằng cách lọc, tách muối khỏi nước muối bằng cách cô cạn, tách dầu ăn khỏi nước bằng phễu chiết',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, run: 0, show: false }, A = { p: 0 }, KD = [['Lọc', 'cát và nước'], ['Cô cạn', 'nước muối'], ['Chiết', 'dầu ăn và nước']];
    wall(root); const G = KD.map(() => { const g = new T.Group(); root.add(g); return g; }), kon = (mat, x, y0) => { const m = new T.Mesh(new T.CylinderGeometry(1, 0.06, 1, 36), mat); m.position.set(x, y0, 0); m.y0 = y0; return m; }, fill = (m, R, H, f) => { f = Math.max(f, 0.001); m.scale.set(R * f, H * f, R * f); m.position.y = m.y0 + H * f / 2; }, beaker = (g, x, y, r, hh) => g.add(Lab.k6.glass(r, r, hh, x, y + hh / 2), Lab.cyl(r, 0.1, tm(0xbfd8ff, 0.3), x, y, 0, 36));
    /* lọc */
    const fq = kon(M(0xa98a62, 0.7), 0, 6.6), fs = kon(M(0xc9a24d, 0.9), 0, 6.62), fw = Lab.cyl(1.55, 1, tm(0x6fb6ff, 0.5), 0, 4, 0, 36), drip = Lab.cyl(0.05, 1.6, basic(0x9fd0ff), 0, 5.4, 0, 8); G[0].add(Lab.k6.glass(2.1, 0.12, 2.3, 0, 7.75, 0.22), Lab.k6.glass(0.12, 0.12, 0.9, 0, 6.2, 0.22), fq, fs, fw, drip); beaker(G[0], 0, 3.7, 1.6, 2.2);
    /* cô cạn */
    const dish = new T.Mesh(new T.SphereGeometry(2.2, 36, 14, 0, PI2, Math.PI / 2, Math.PI / 2), M(0xf4f1e4, 0.5)); dish.material.side = T.DoubleSide; dish.scale.y = 0.45; dish.position.set(0, 7.0, 0); const cw = Lab.cyl(1, 0.12, tm(0x6fb6ff, 0.6), 0, 6.5, 0, 36), salt = Lab.cyl(1.25, 0.14, M(0xffffff, 0.9), 0, 6.08, 0, 36); salt.material.transparent = true;
    const fl = flame(G[1], 0, 4.6), stm = Array.from({ length: 8 }, (_, i) => { const b = ball(0.3, tm(0xffffff, 0.35)); b.ph = i / 8; G[1].add(b); return b; }); G[1].add(dish, cw, salt, Lab.cyl(0.5, 0.6, M(0x8f98a8, 0.6), 0, 3.9, 0, 16), Lab.box(5.4, 0.12, 0.3, M(0x8f98a8, 0.5), 0, 5.95, 0, 0.03), Lab.box(0.12, 2.3, 0.3, M(0x8f98a8, 0.5), -2.6, 4.8, 0, 0.03), Lab.box(0.12, 2.3, 0.3, M(0x8f98a8, 0.5), 2.6, 4.8, 0, 0.03));
    /* chiết */
    const oil = kon(M(0xf2c53a, 0.5), 0, 6.3), wt = kon(M(0x4f9be8, 0.5), 0, 6.3), bw = Lab.cyl(1.35, 1, tm(0x6fb6ff, 0.5), 0, 4, 0, 36), dr2 = Lab.cyl(0.05, 1.5, basic(0x9fd0ff), 0, 5.1, 0, 8); G[2].add(Lab.k6.glass(1.9, 0.12, 3.0, 0, 7.8, 0.22), Lab.k6.glass(0.12, 0.12, 0.7, 0, 5.95, 0.22), Lab.box(0.9, 0.16, 0.16, M(0x2b2f38, 0.5), 0, 6.15, 0.2, 0.03), oil, wt, bw, dr2); beaker(G[2], 0, 3.7, 1.4, 1.7); noSh(root);
    const lb = top(ctx), lO = ctx.label('Dầu ăn', V(3.2, 8.3, 0)), lWt = ctx.label('Nước', V(3.2, 7.0, 0));
    function paint() { const q = KD[S.k];
      lead(hud, paint, S, KD.map((x, i) => [x[0], () => { S.k = i; S.run = 0; A.p = 0; S.show = false; }, S.k === i ? 'on' : '']), 'Dựa vào sự khác nhau về tính chất vật lí để tách chất khỏi hỗn hợp',
        `Cần tách riêng các chất trong hỗn hợp ${q[1]} bằng cách ${q[0].toLowerCase()}. <b>Dự đoán: sau khi tách, chất nào nằm ở đâu? Cách này dựa vào tính chất khác nhau nào của hai chất?</b>`,
        ['<b>Lọc</b>: nước chui qua các lỗ rất nhỏ của giấy lọc chảy xuống cốc, hạt cát to hơn bị giữ lại trên giấy. Dùng để tách <b>chất rắn không tan</b> khỏi chất lỏng (dựa vào kích thước hạt).', '<b>Cô cạn</b>: đun nóng cho nước bay hơi hết, muối không bay hơi nên còn lại trong bát. Dùng để tách <b>chất rắn tan, khó bay hơi</b> khỏi dung dịch (dựa vào khả năng bay hơi khác nhau).', '<b>Chiết</b>: dầu nhẹ hơn và không tan trong nước nên nổi thành lớp ở trên. Mở khóa cho lớp nước chảy xuống hết rồi khóa lại, trong phễu còn lại dầu. Dùng để tách <b>hai chất lỏng không tan vào nhau</b>.'][S.k],
        [[S.run ? '↺ Làm lại' : '▶ Tiến hành', () => { S.run = 1 - S.run; A.p = 0; }, 'pri']]); }
    vw(ctx);
    ui.title(P, 'Tách chất khỏi hỗn hợp', GR + 'Tách chất khỏi hỗn hợp');
    ui.p(P, 'Trong hỗn hợp, mỗi chất vẫn giữ nguyên tính chất của nó. Chọn cách tách phù hợp: <b>lọc</b>, <b>cô cạn</b>, <b>chiết</b>… Ví dụ: lọc nước sạch, làm muối từ nước biển, tách dầu ra khỏi nước.');
    Lab.details(P, ANS, 'Lọc: cát ở lại trên giấy lọc, nước trong chảy xuống cốc.<br>Cô cạn: nước bay hơi, muối trắng còn lại trong bát.<br>Chiết: nước chảy xuống cốc, dầu còn lại trong phễu.');
    paint();
    return { hudOnly: true, update(dt, time) { dt = Math.min(dt || 0.016, 0.05); if (S.run) A.p = Math.min(1, A.p + dt / 6); const p = A.p, tt = time || 0, go = S.run && p < 1; G.forEach((g, i) => { g.visible = i === S.k; }); lO.on = lWt.on = S.k === 2;
      if (S.k === 0) { fill(fq, 1.75, 1.9, 0.92 * (1 - p)); fill(fs, 1.75, 1.9, 0.28); fs.visible = true; fw.scale.y = 0.05 + 1.5 * p; fw.position.y = 3.75 + fw.scale.y / 2; drip.visible = !!go; lb.el.textContent = !S.run ? 'Rót hỗn hợp cát và nước vào phễu có giấy lọc' : go ? 'Nước chảy qua giấy lọc · cát bị giữ lại' : 'Cát ở trên giấy lọc · nước trong ở cốc'; }
      else if (S.k === 1) { cw.scale.set(1.9 * (1 - 0.6 * p), 1 + 4 * (1 - p), 1.9 * (1 - 0.6 * p)); cw.position.y = 6.15 + 0.3 * (1 - p); cw.visible = p < 0.99; salt.material.opacity = clamp((p - 0.5) * 2, 0, 1); salt.visible = p > 0.5; fl.visible = !!S.run; fl.scale.set(1, 1.7 + 0.15 * Math.sin(tt * 14), 1);
        stm.forEach(s => { s.visible = !!go; const u = (tt * 0.3 + s.ph) % 1; s.position.set(1.4 * Math.sin(s.ph * 30 + u * 3), 7.1 + u * 2.3, 0.2); s.scale.setScalar(0.5 + u * 1.2); }); lb.el.textContent = !S.run ? 'Bát sứ đựng nước muối đặt trên đèn cồn' : go ? 'Nước bay hơi dần…' : 'Nước bay hơi hết · muối trắng còn lại trong bát'; }
      else { const w = 0.55 * (1 - p), o = w + 0.38; fill(oil, 1.6 * 0.998, 2.9, o); fill(wt, 1.6, 2.9, w); wt.visible = w > 0.01; bw.scale.y = 0.05 + 1.1 * p; bw.position.y = 3.75 + bw.scale.y / 2; dr2.visible = !!go; lO.anchor.y = 6.3 + 2.9 * (w + 0.25); lWt.anchor.y = 6.3 + 2.9 * w * 0.6; lWt.on = S.k === 2 && w > 0.05;
        lb.el.textContent = !S.run ? 'Dầu nổi phía trên, nước ở dưới · khóa đang đóng' : go ? 'Mở khóa: lớp nước chảy xuống cốc' : 'Khóa lại: dầu còn trong phễu, nước ở cốc'; } } };
  },
});

/* ---------- Đo thể tích (chương trình của Bộ: dụng cụ đo thể tích) ---------- */
Lab.register({
  id: 'do-the-tich', subject: SUB, group: GR + 'Đo thể tích', icon: '🧪', title: 'Đo thể tích bằng ống đong', desc: 'Đọc mực nước trong ống đong, thả một vật rắn không thấm nước vào để đo thể tích của vật; đặt mắt cao hay thấp thì đọc sai thế nào',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { o: 0, in: 0, e: 0, show: false }, A = { v: 50, y: 9.4 }, OB = [['Hòn đá', 18, 0x8f98a8, 0.5], ['Ổ khóa', 26, 0xc8a03a, 0.56], ['Viên bi', 8, 0x3a6fd9, 0.36]], Y0 = 4.0, UM = 0.046, R = 0.95, V0 = 50;
    wall(root); const wat = Lab.cyl(R - 0.05, 1, tm(0x6fb6ff, 0.5), 0, Y0, 0, 36), ob = ball(1, M(0x8f98a8, 0.6)), eye = ball(0.3, basic(0xffffff), 5.2, 6.3, 0.3), pup = ball(0.13, basic(0x1a1d26), 4.95, 6.3, 0.45); root.add(Lab.k6.glass(R, R, 5.2, 0, Y0 + 2.6, 0.2), Lab.cyl(1.5, 0.16, M(0x8f98a8, 0.6), 0, Y0 - 0.08, 0, 36), wat, ob, eye, pup);
    const bd = Lab.k6.board(1.0, 100 * UM + 0.4, 200); bd.m.position.set(-1.75, Y0 + 50 * UM, 0.05); root.add(bd.m); { const x = bd.x, W = 200, H = bd.c.height, k = W / 1.0; x.fillStyle = '#fbfaf3'; x.fillRect(0, 0, W, H); x.fillStyle = x.strokeStyle = '#1a1d26'; x.font = '600 30px sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle'; for (let c = 0; c <= 50; c++) { const y = H - (0.2 + c * 2 * UM) * k; x.lineWidth = c % 5 ? 2.5 : 5; x.beginPath(); x.moveTo(W, y); x.lineTo(W - (c % 5 ? 40 : 76), y); x.stroke(); if (c % 10 === 0) x.fillText(String(c * 2), 14, y); } bd.tex.needsUpdate = true; }
    const ray = Lab.k10.line(root, 0xff7a6a, 0.02); noSh(root); ctx.label('Thang chia (mL)', V(-1.75, Y0 + 100 * UM + 0.75, 0)); const lE = ctx.label('Mắt', V()), lb = top(ctx), lvl = () => V0 + (S.in ? OB[S.o][1] : 0), read = () => lvl() + S.e * 4;
    function paint() { const q = OB[S.o];
      lead(hud, paint, S, OB.map((x, i) => [x[0], () => { S.o = i; S.in = 0; }, S.o === i ? 'on' : '']), 'Thể tích vật rắn không thấm nước = thể tích nước dâng lên trong ống đong',
        `Ống đong có giới hạn đo 100 mL, mỗi vạch nhỏ ứng với 2 mL, đang chứa 50 mL nước. Thả ${q[0].toLowerCase()} chìm hẳn vào nước. <b>Dự đoán: mực nước dâng tới vạch nào? Thể tích của vật tính thế nào? Đặt mắt cao hơn hoặc thấp hơn mực nước thì đọc có đúng không?</b>`,
        (S.in ? `Mực nước dâng từ 50 mL lên <b>${lvl()} mL</b> nên thể tích của ${q[0].toLowerCase()} là ${lvl()} − 50 = <b>${q[1]} mL = ${q[1]} cm³</b>. ` : 'Chưa thả vật: mực nước ở vạch <b>50 mL</b>. ') + (S.e ? 'Mắt đang đặt <b>lệch</b> nên tia nhìn đi xiên và số đọc bị sai.' : 'Khi đọc phải đặt ống đong thẳng đứng, mắt nhìn <b>ngang với mực chất lỏng</b>.') + ' Dụng cụ đo thể tích: ống đong, cốc chia độ, bình chia độ, bơm tiêm, ca đong. Đơn vị: mét khối (m³), lít (L); 1 L = 1 dm³ = 1 000 mL, 1 mL = 1 cm³.',
        [[S.in ? '↺ Lấy vật ra' : '▶ Thả vật vào ống đong', () => { S.in = 1 - S.in; }, 'pri']], sld(hS('Vị trí đặt mắt', -1, 1, 1, S.e, x => { S.e = x; paint(); }, x => ['thấp hơn mực nước', 'ngang mực nước', 'cao hơn mực nước'][x + 1]))); }
    vw(ctx);
    ui.title(P, 'Đo thể tích', GR + 'Đo thể tích');
    ui.p(P, 'Cách đo thể tích chất lỏng: ước lượng thể tích cần đo → chọn dụng cụ có giới hạn đo và độ chia nhỏ nhất phù hợp → đặt dụng cụ thẳng đứng → đặt mắt ngang mực chất lỏng → đọc theo vạch chia gần nhất.');
    ui.note(P, 'Mắt được vẽ lệch nhiều hơn thực tế để thấy rõ tia nhìn xiên làm đọc sai.');
    Lab.details(P, ANS, 'Hòn đá: 68 mL → 18 cm³. Ổ khóa: 76 mL → 26 cm³. Viên bi: 58 mL → 8 cm³.<br>Mắt đặt lệch: số đọc sai khoảng 4 mL.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); const q = OB[S.o], yb = Y0 + q[3] + 0.05, ty = S.in ? yb : 9.3; A.y += (ty - A.y) * Math.min(1, dt * 5); const sub = A.y < Y0 + V0 * UM ? 1 : 0; A.v += (V0 + (S.in && sub ? q[1] : 0) - A.v) * Math.min(1, dt * 6); const hw = A.v * UM, ys = Y0 + hw, ey = ys + S.e * 1.6; wat.scale.y = hw; wat.position.y = Y0 + hw / 2; ob.material.color.set(q[2]); ob.scale.setScalar(q[3]); ob.position.set(0, A.y, 0);
      eye.position.set(5.2, ey, 0.3); pup.position.set(4.95, ey - S.e * 0.06, 0.45); lE.anchor.set(5.2, ey + 0.6, 0.3); ray.put(V(4.9, ey, 0.3), V(-1.2, ys - S.e * 0.2, 0.3)); lb.el.textContent = (S.in ? 'Đã thả ' + q[0].toLowerCase() : 'Chưa thả vật') + (S.show ? ' · đọc được ' + read() + ' mL' : ' · mực nước ở vạch nào?') + (S.e ? ' · mắt đặt lệch' : ''); } };
  },
});
})();
