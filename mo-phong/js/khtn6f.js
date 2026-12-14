/* KHTN 6 – Năng lượng; Trái Đất và bầu trời */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte, MT = Lab.mat.metal;
const { tm, ball, basic, fm, ANS } = Lab.k, { wall } = Lab.kb, { arrow, noSh } = Lab.k10, { sld, seg } = Lab.k12p, { SUB, GR, PI2, top, vw, rr, tx, el, ln, cvs } = Lab.k6;
const YG = 4.2;

/* ---------- Năng lượng và sự truyền năng lượng ---------- */
Lab.register({
  id: 'nang-luong-dong-coc', subject: SUB, group: GR + 'Năng lượng và sự truyền năng lượng', icon: '🔨', title: 'Năng lượng và tác dụng lực', desc: 'Thả búa máy từ các độ cao khác nhau, với búa nặng nhẹ khác nhau xuống đầu cọc: khi nào cọc lún sâu hơn',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { h: 3, m: 0, st: 0, show: false }, A = { y: 0, v: 0, d: 0, dt: 0 }, YS = 5.0, YP = 6.3, UH = 0.5, MS = [['Búa 100 kg', 1], ['Búa 200 kg', 2]], dep = () => 4 * MS[S.m][1] * S.h;
    wall(root); root.add(Lab.box(18, 1.4, 3, M(0x7a5a3a, 0.95), 0, YS - 0.7, 0, 0.05)); const pile = Lab.cyl(0.32, 2.6, M(0xc9ced6, 0.7), 0, 0, 0, 20), hm = Lab.box(1.5, 0.75, 1.2, MT(0x5d6470, 0.4), 0, 0, 0, 0.08); root.add(pile, hm); [-1.1, 1.1].forEach(x => root.add(Lab.box(0.14, 5.2, 0.14, M(0x8f98a8, 0.5), x, YS + 2.6, -0.5, 0.03))); noSh(root);
    const lb = top(ctx), lH = ctx.label('', V(2.6, 8, 0), 'yellow'), y0 = () => YP + S.h * UH + 0.38;
    function paint() { lead(hud, paint, S, MS.map((q, i) => [q[0], () => { S.m = i; S.st = 0; }, S.m === i ? 'on' : '']), 'Năng lượng càng lớn thì khả năng tác dụng lực càng mạnh',
      `Búa máy nặng ${MS[S.m][1] * 100} kg được kéo lên độ cao ${S.h} m so với đầu cọc rồi thả rơi. <b>Dự đoán: nâng búa cao hơn thì cọc lún nhiều hơn hay ít hơn? Thay búa nặng gấp đôi thì sao?</b>`,
      `Lần này cọc lún thêm <b>${dep()} cm</b>. Búa ở <b>càng cao</b> và <b>càng nặng</b> thì có <b>năng lượng càng lớn</b>, lực tác dụng lên cọc càng mạnh nên cọc lún càng sâu. Khi va chạm, năng lượng <b>truyền</b> từ búa sang cọc. Mọi hoạt động đều cần năng lượng; năng lượng đặc trưng cho khả năng tác dụng lực. Đơn vị năng lượng là <b>jun (J)</b>.`,
      [[S.st ? '↺ Kéo búa lên lại' : '▶ Thả búa', () => { S.st = S.st ? 0 : 1; A.v = 0; A.y = y0(); A.d = 0; }, 'pri']], sld(hS('Độ cao của búa', 1, 5, 1, S.h, x => { S.h = x; S.st = 0; }, x => x + ' m'))); }
    vw(ctx);
    ui.title(P, 'Năng lượng và sự truyền năng lượng', GR + 'Năng lượng và sự truyền năng lượng');
    ui.p(P, 'Năng lượng có thể truyền từ vật này sang vật khác thông qua <b>tác dụng lực</b> (búa đập vào cọc, gió đẩy thuyền buồm) hoặc <b>truyền nhiệt</b> (bếp làm nóng nồi nước).');
    ui.note(P, 'Độ lún trong mô phỏng lấy tỉ lệ với khối lượng búa và độ cao thả, chỉ để so sánh.');
    Lab.details(P, ANS, 'Búa 100 kg: 1 m → 4 cm; 3 m → 12 cm; 5 m → 20 cm.<br>Búa 200 kg: lún gấp đôi ở cùng độ cao.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.04); const dm = dep() / 40 * 1.3, s = 0.8 + 0.3 * S.m; hm.scale.set(s, s, 1);
      if (S.st === 0) { A.y = y0(); A.d = 0; } else if (S.st === 1) { A.v += 30 * dt; A.y -= A.v * dt; if (A.y <= YP + 0.38) { A.y = YP + 0.38; S.st = 2; } } else { A.d = Math.min(dm, A.d + dt * 3); A.y = YP + 0.38 - A.d; }
      pile.position.y = YP - 1.3 - A.d; hm.position.y = A.y; lH.on = S.st === 0; lH.anchor.y = A.y; lH.el.textContent = 'Cao ' + S.h + ' m';
      lb.el.textContent = S.st === 0 ? 'Búa ở trên cao: đang dự trữ năng lượng' : S.st === 1 ? 'Búa rơi nhanh dần…' : A.d < dm ? 'Búa truyền năng lượng cho cọc' : 'Cọc lún thêm ' + dep() + ' cm'; } };
  },
});

/* ---------- Một số dạng năng lượng · Sự chuyển hóa năng lượng ---------- */
Lab.register({
  id: 'chuyen-hoa-nang-luong', subject: SUB, group: GR + 'Sự chuyển hóa năng lượng', icon: '🏀', title: 'Chuyển hóa năng lượng khi bóng nảy', desc: 'Thả quả bóng rơi và nảy lên nhiều lần, theo dõi ba cột: thế năng hấp dẫn, động năng, nhiệt năng và âm – tổng luôn không đổi',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { run: 0, show: false }, A = { y: 0, v: 0, q: 0, n: 0 }, R = 0.45, H0 = 4.6, G = 9, E = 0.78, XB = -4, BX = [3.2, 5.0, 6.8], BH = 4.4, COL = [0x4aa3ff, 0xff5a4a, 0x9aa3b0], NM = ['Thế năng hấp dẫn', 'Động năng', 'Nhiệt năng, âm'];
    wall(root); root.add(Lab.box(18, 0.3, 3, M(0x39456b, 0.8), 0, YG - 0.15, 0, 0.05)); const bl = ball(R, M(0xf2802a, 0.5), XB, YG + R + H0, 0); root.add(bl); seg(root, V(XB - 1.6, YG + R + H0, 0), V(XB + 1.6, YG + R + H0, 0), 0.025);
    const bars = BX.map((x, i) => { const b = Lab.box(1.1, 1, 0.5, basic(COL[i]), x, YG, 0.3, 0.02); root.add(b, Lab.box(1.2, BH, 0.1, tm(0xbfd8ff, 0.1), x, YG + BH / 2, 0, 0.02)); ctx.label(NM[i], V(x, YG + BH + 0.5, 0.3)); return b; }); noSh(root);
    const lb = top(ctx), reset = () => { A.y = H0; A.v = 0; A.q = 0; A.n = 0; }; reset();
    function paint() { lead(hud, paint, S, [], 'Năng lượng không tự sinh ra, không tự mất đi, chỉ chuyển từ dạng này sang dạng khác',
      'Thả một quả bóng từ trên cao xuống sàn cứng. Ba cột bên phải cho biết phần năng lượng ở mỗi dạng. <b>Dự đoán: khi bóng rơi, cột nào giảm, cột nào tăng? Vì sao bóng nảy lên thấp dần? Tổng ba cột có thay đổi không?</b>',
      'Khi bóng <b>rơi</b>: thế năng hấp dẫn chuyển hóa thành động năng. Khi bóng <b>nảy lên</b>: động năng chuyển hóa trở lại thành thế năng. Mỗi lần chạm sàn, một phần năng lượng chuyển thành <b>nhiệt năng và năng lượng âm</b> (hao phí) nên bóng nảy thấp dần. <b>Tổng ba cột luôn không đổi</b>: đó là nội dung định luật bảo toàn năng lượng.',
      [[S.run ? '↺ Làm lại' : '▶ Thả bóng', () => { S.run = 1 - S.run; reset(); }, 'pri']]); }
    vw(ctx);
    ui.title(P, 'Sự chuyển hóa năng lượng', GR + 'Sự chuyển hóa năng lượng');
    ui.p(P, 'Một số dạng năng lượng: <b>động năng</b> (vật chuyển động), <b>thế năng hấp dẫn</b> (vật ở trên cao), <b>thế năng đàn hồi</b> (vật bị biến dạng), <b>hóa năng</b> (thức ăn, nhiên liệu, pin), <b>điện năng</b>, <b>quang năng</b>, <b>nhiệt năng</b>, <b>năng lượng âm</b>.');
    Lab.details(P, ANS, 'Rơi xuống: thế năng giảm, động năng tăng. Nảy lên: ngược lại. Sau mỗi lần chạm sàn cột nhiệt năng, âm cao thêm; tổng ba cột không đổi.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.03); if (S.run && A.n < 9) { A.v -= G * dt; A.y += A.v * dt; if (A.y <= 0) { A.y = 0; const ke = A.v * A.v / 2; A.q += ke * (1 - E * E); A.v = -A.v * E; A.n++; if (A.v * A.v / 2 < 0.25) { A.q += A.v * A.v / 2; A.v = 0; A.n = 9; } } }
      const E0 = G * H0, pe = G * A.y / E0, he = Math.min(1, A.q / E0), ke = clamp(1 - pe - he, 0, 1); bl.position.y = YG + R + A.y; [pe, ke, he].forEach((f, i) => { const hh = Math.max(0.02, f * BH); bars[i].scale.y = hh; bars[i].position.y = YG + hh / 2; });
      lb.el.textContent = !S.run ? 'Bóng ở trên cao, chưa thả' : A.n >= 9 ? 'Bóng dừng lại: toàn bộ năng lượng đã chuyển thành nhiệt năng và âm' : A.v < 0 ? 'Bóng rơi: thế năng → động năng' : 'Bóng nảy lên: động năng → thế năng · đã chạm sàn ' + A.n + ' lần'; } };
  },
});

/* ---------- Năng lượng hao phí ---------- */
Lab.register({
  id: 'nang-luong-hao-phi', subject: SUB, group: GR + 'Năng lượng hao phí', icon: '💡', title: 'Năng lượng có ích và hao phí', desc: 'Với bóng đèn sợi đốt, đèn LED, quạt điện, xe máy: bao nhiêu phần năng lượng được dùng đúng mục đích, bao nhiêu phần hao phí',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, show: false, d: 1 }, W = 1400;
    const KD = [['Đèn sợi đốt', '💡', 'Điện năng', 'Quang năng', 'Nhiệt năng', 10], ['Đèn LED', '🔦', 'Điện năng', 'Quang năng', 'Nhiệt năng', 40], ['Quạt điện', '🌀', 'Điện năng', 'Động năng', 'Nhiệt năng, âm', 70], ['Xe máy', '🛵', 'Hóa năng của xăng', 'Động năng', 'Nhiệt năng, âm', 25]];
    wall(root); const bd = cvs(root, 14, 5.6, W); noSh(root); const lb = top(ctx);
    const band = (x, ya, yb, yc, yd, col) => { x.beginPath(); x.moveTo(520, ya); x.bezierCurveTo(760, ya, 760, yc, 1000, yc); x.lineTo(1000, yd); x.bezierCurveTo(760, yd, 760, yb, 520, yb); x.closePath(); x.fillStyle = col; x.fill(); };
    const draw = () => { const x = bd.x, q = KD[S.k], u = S.show ? q[5] / 100 : 0.5, Y0 = 160, HH = 240, ym = Y0 + HH * u; bd.clear(); x.fillStyle = '#ffd84a'; x.fillRect(200, Y0, 320, HH); tx(x, q[1], 100, 280, 130); tx(x, q[2], 360, 255, 32, '#1a1d26', 'center', 700); tx(x, '100 %', 360, 305, 38, '#1a1d26', 'center', 700);
      band(x, Y0, ym, 70, 70 + HH * u, S.show ? '#57c878' : '#6c7890'); band(x, ym, Y0 + HH, 490 - HH * (1 - u), 490, S.show ? '#e0794a' : '#56607a');
      tx(x, q[3] + ' (có ích)', 1020, 70 + HH * u / 2 - (S.show ? 20 : 0), 30, '#ffffff', 'left', 700); tx(x, q[4] + ' (hao phí)', 1020, 490 - HH * (1 - u) / 2 - (S.show ? 20 : 0), 30, '#ffffff', 'left', 700);
      if (S.show) { tx(x, 'khoảng ' + q[5] + ' %', 1020, 70 + HH * u / 2 + 22, 34, '#8ff0a8', 'left', 700); tx(x, 'khoảng ' + (100 - q[5]) + ' %', 1020, 490 - HH * (1 - u) / 2 + 22, 34, '#ffb38f', 'left', 700); } else { tx(x, '? %', 760, 150, 44, '#ffffff'); tx(x, '? %', 760, 410, 44, '#ffffff'); } bd.done(); S.d = 0; };
    function paint() { S.d = 1; const q = KD[S.k];
      lead(hud, paint, S, KD.map((x, i) => [x[0], () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']), 'Năng lượng cung cấp = năng lượng có ích + năng lượng hao phí',
        `${q[0]} nhận 100 % ${q[2].toLowerCase()}. <b>Dự đoán: khoảng bao nhiêu phần trăm được chuyển thành ${q[3].toLowerCase()} đúng mục đích sử dụng? Phần còn lại biến thành dạng năng lượng nào?</b>`,
        `Ở ${q[0].toLowerCase()}, chỉ khoảng <b>${q[5]} %</b> năng lượng chuyển thành ${q[3].toLowerCase()} (có ích); khoảng <b>${100 - q[5]} %</b> thành ${q[4].toLowerCase()} tỏa ra môi trường (hao phí). Khi năng lượng truyền đi hoặc chuyển hóa <b>luôn có một phần hao phí</b>, thường ở dạng nhiệt và âm. Chọn thiết bị ít hao phí (đèn LED thay đèn sợi đốt), tắt thiết bị khi không dùng là cách tiết kiệm năng lượng.`, []); }
    vw(ctx);
    ui.title(P, 'Năng lượng hao phí', GR + 'Năng lượng hao phí');
    ui.p(P, 'Năng lượng <b>có ích</b> là phần được dùng đúng mục đích; năng lượng <b>hao phí</b> là phần không được dùng đúng mục đích. Năng lượng hao phí không mất đi mà tỏa ra môi trường xung quanh.');
    ui.note(P, 'Các con số là giá trị ước lượng để so sánh; thiết bị thật tùy loại sẽ khác đi ít nhiều.');
    Lab.details(P, ANS, KD.map(q => q[0] + ': có ích khoảng ' + q[5] + ' %, hao phí khoảng ' + (100 - q[5]) + ' %').join('<br>'));
    paint();
    return { hudOnly: true, update() { if (S.d) draw(); lb.el.textContent = KD[S.k][0] + (S.show ? ': có ích khoảng ' + KD[S.k][5] + ' %' : ' · bao nhiêu phần là có ích?'); } };
  },
});

/* ---------- Năng lượng tái tạo ---------- */
Lab.register({
  id: 'nang-luong-tai-tao', subject: SUB, group: GR + 'Năng lượng tái tạo', icon: '🌞', title: 'Nguồn năng lượng tái tạo', desc: 'Cấp điện cho một ngôi nhà bằng pin mặt trời, tua bin gió hoặc nhà máy nhiệt điện than: nguồn nào dùng mãi được, nguồn nào sẽ cạn kiệt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, x: 70, show: false }, A = { a: 0 }, KD = [['Pin mặt trời', 'Mức nắng', x => x + ' %'], ['Tua bin gió', 'Tốc độ gió', x => x + ' %'], ['Nhiệt điện than', 'Thời gian khai thác', x => x + ' năm']];
    wall(root); root.add(Lab.box(18, 0.3, 3, M(0x3f7f4a, 0.9), 0, YG - 0.15, 0, 0.05)); const wm = basic(0x555b66), roof = new T.Mesh(new T.ConeGeometry(1.9, 1.2, 4), M(0xb5533a, 0.8)); roof.rotation.y = Math.PI / 4; roof.position.set(5.6, YG + 2.6, 0); root.add(Lab.box(2.6, 2, 2, M(0xf4f1e4, 0.8), 5.6, YG + 1, 0, 0.05), roof, Lab.box(0.9, 0.9, 0.1, wm, 5.6, YG + 1.1, 1.02, 0.03)); seg(root, V(-1.5, YG + 0.1, 1.2), V(4.3, YG + 0.1, 1.2), 0.04);
    const G = KD.map(() => { const g = new T.Group(); root.add(g); return g; }), sun = ball(0.9, basic(0xffd84a), -7.4, 8.8, 0), pn = Lab.box(3.4, 0.14, 1.8, M(0x1f3f8f, 0.3), -3.2, YG + 1.1, 0, 0.03); pn.rotation.z = 0.5; G[0].add(sun, pn, Lab.box(0.16, 1.1, 0.16, M(0x8f98a8, 0.5), -3.2, YG + 0.5, 0, 0.03));
    const hub = new T.Group(); for (let i = 0; i < 3; i++) { const b = Lab.box(0.28, 2.2, 0.08, M(0xffffff, 0.5), 0, 1.1, 0, 0.04), g = new T.Group(); g.add(b); g.rotation.z = i * PI2 / 3; hub.add(g); } hub.position.set(-3.2, YG + 4.2, 0.3); G[1].add(hub, Lab.cyl(0.14, 4.2, M(0xe8ecf5, 0.5), -3.2, YG + 2.1, 0, 12), ball(0.26, M(0xe8ecf5, 0.5), -3.2, YG + 4.2, 0.2));
    const coal = ball(1.3, M(0x17140f, 0.95), -6.2, YG, 0, 1.3, 0.8, 1), sm = Array.from({ length: 8 }, (_, i) => { const b = ball(0.35, tm(0x555b66, 0.5)); b.ph = i / 8; G[2].add(b); return b; }); G[2].add(coal, Lab.box(3.2, 1.8, 2, M(0x8f98a8, 0.7), -2.8, YG + 0.9, 0, 0.05), Lab.cyl(0.4, 3.6, M(0xb5533a, 0.8), -1.8, YG + 1.8, 0, 16)); noSh(root);
    const lb = top(ctx), out = () => S.k === 2 ? (S.x < 100 ? 100 : 0) : S.x < 10 ? 0 : S.x;
    function paint() { const q = KD[S.k];
      lead(hud, paint, S, KD.map((x, i) => [x[0], () => { S.k = i; S.x = i === 2 ? 0 : 70; S.show = false; }, S.k === i ? 'on' : '']), 'Nguồn năng lượng tái tạo luôn có sẵn trong tự nhiên · nguồn không tái tạo sẽ cạn kiệt',
        S.k === 2 ? 'Nhà máy nhiệt điện đốt than để phát điện cho ngôi nhà. Mỏ than chỉ đủ dùng trong 100 năm. <b>Dự đoán: kéo thanh thời gian thì đống than và lượng điện thay đổi thế nào? Khói thải ra gây hậu quả gì?</b>' : `${q[0]} phát điện cho ngôi nhà. <b>Dự đoán: khi ${S.k ? 'gió yếu đi hoặc lặng gió' : 'trời nhiều mây hoặc về đêm'} thì đèn trong nhà thế nào? Nguồn năng lượng này có bị dùng hết không?</b>`,
        ['Năng lượng mặt trời là <b>nguồn tái tạo</b>: có sẵn, dùng mãi không hết, không thải khói; nhưng phụ thuộc thời tiết và ngày đêm nên cần tích trữ điện.', 'Năng lượng gió là <b>nguồn tái tạo</b>: không cạn kiệt, không thải khói; nhưng phụ thuộc vào gió, khi lặng gió thì không phát được điện.', 'Than đá là <b>nguồn không tái tạo</b>: phải mất hàng triệu năm mới hình thành, khai thác mãi sẽ <b>cạn kiệt</b>; khi đốt thải ra khói bụi và khí carbon dioxide gây ô nhiễm, làm Trái Đất nóng lên.'][S.k] + ' Các nguồn tái tạo khác: nước chảy (thủy điện), sóng biển, thủy triều, địa nhiệt, sinh khối. Nguồn không tái tạo: than, dầu mỏ, khí thiên nhiên.', [],
        sld(hS(q[1], 0, 100, 10, S.x, x => { S.x = x; }, q[2]))); }
    vw(ctx);
    ui.title(P, 'Năng lượng tái tạo', GR + 'Năng lượng tái tạo');
    ui.p(P, 'Dùng năng lượng tái tạo giúp giảm ô nhiễm và tiết kiệm nhiên liệu hóa thạch. Tiết kiệm năng lượng: tắt điện khi ra khỏi phòng, dùng thiết bị hiệu suất cao, đi bộ, đi xe đạp hoặc phương tiện công cộng.');
    Lab.details(P, ANS, 'Pin mặt trời, tua bin gió: lượng điện thay đổi theo thời tiết nhưng nguồn không cạn.<br>Nhiệt điện than: phát điện ổn định, có khói; sau 100 năm hết than thì không còn điện.');
    paint();
    return { hudOnly: true, update(dt, time) { dt = Math.min(dt || 0.016, 0.05); const o = out() / 100, tt = time || 0; G.forEach((g, i) => { g.visible = i === S.k; }); Lab.k6.mixc(wm, 0x3a3f4a, 0xffe27a, o); sun.scale.setScalar(0.35 + 0.65 * S.x / 100); A.a += dt * (S.x < 10 ? 0 : S.x / 100) * 7; hub.rotation.z = -A.a;
      const c = Math.max(0.001, 1 - S.x / 100); coal.scale.set(1.3 * c, 0.8 * c, c); coal.position.y = YG + 1.3 * 0.8 * c * 0.6; sm.forEach(s => { s.visible = S.k === 2 && o > 0; const u = (tt * 0.25 + s.ph) % 1; s.position.set(-1.8 + 0.8 * Math.sin(u * 6 + s.ph * 9) * u, YG + 3.7 + u * 1.9, 0.2); s.scale.setScalar(0.5 + u * 1.3); });
      lb.el.textContent = S.k === 2 ? (o ? 'Năm thứ ' + S.x + ': còn ' + (100 - S.x) + ' % trữ lượng than · đèn sáng, có khói thải' : 'Sau 100 năm: hết than, nhà mất điện') : (o ? 'Điện phát ra khoảng ' + Math.round(o * 100) + ' % công suất' : (S.k ? 'Lặng gió' : 'Trời tối hoặc mây dày') + ': không phát được điện'); } };
  },
});

/* ---------- Chuyển động nhìn thấy của Mặt Trời ---------- */
Lab.register({
  id: 'mat-troi-moc-lan', subject: SUB, group: GR + 'Chuyển động nhìn thấy của Mặt Trời. Thiên thể', icon: '🌅', title: 'Mặt Trời mọc và lặn', desc: 'Quay Trái Đất quanh trục theo từng giờ, đối chiếu vị trí người quan sát với vị trí Mặt Trời trên bầu trời: vì sao Mặt Trời mọc ở Đông, lặn ở Tây',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { h: 6, show: false, d: 1 }, W = 1600, CX = 470, CY = 290, R = 165;
    wall(root); const bd = cvs(root, 16, 5.6, W); noSh(root); const lb = top(ctx);
    const draw = () => { const x = bd.x, hh = S.h, th = Math.PI / 2 + (hh - 6) / 24 * PI2, ox = CX + R * Math.cos(th), oy = CY - R * Math.sin(th); bd.clear(); tx(x, 'Nhìn từ phía trên cực Bắc', 400, 34, 28, '#b8c0d8'); tx(x, 'Bầu trời người quan sát nhìn thấy (quay mặt về hướng Nam)', 1200, 34, 28, '#b8c0d8');
      for (let i = 0; i < 5; i++) { const y = 130 + i * 80; ln(x, [[30, y], [190, y]], '#ffd84a', 6); ln(x, [[165, y - 16], [190, y], [165, y + 16]], '#ffd84a', 6); } tx(x, 'Ánh sáng Mặt Trời', 110, 510, 24, '#ffd84a');
      el(x, CX, CY, R, R, '#16213f'); x.beginPath(); x.arc(CX, CY, R, Math.PI / 2, Math.PI * 1.5); x.closePath(); x.fillStyle = '#4f9be8'; x.fill(); el(x, CX, CY, R, R, null, '#8fb8e8', 4); el(x, CX, CY, 7, 7, '#ffffff'); tx(x, 'Cực Bắc', CX, CY + 30, 22, '#ffffff');
      x.strokeStyle = '#ffffff'; x.lineWidth = 5; x.beginPath(); x.arc(CX, CY, R + 34, -0.5, -1.25, true); x.stroke(); ln(x, [[CX + (R + 34) * Math.cos(-1.25) + 20, CY + (R + 34) * Math.sin(-1.25) - 14], [CX + (R + 34) * Math.cos(-1.25), CY + (R + 34) * Math.sin(-1.25)], [CX + (R + 34) * Math.cos(-1.25) + 22, CY + (R + 34) * Math.sin(-1.25) + 12]], '#ffffff', 5);
      el(x, ox, oy, 15, 15, '#ff5a4a', '#ffffff', 4); ln(x, [[ox, oy], [ox + 44 * Math.cos(th), oy - 44 * Math.sin(th)]], '#ff5a4a', 7); tx(x, 'Người quan sát', ox + 96 * Math.cos(th), oy - 82 * Math.sin(th), 24, '#ffb3aa');
      const day = hh >= 6 && hh <= 18, a = (hh - 6) / 12 * Math.PI, alt = day ? Math.sin(a) : 0; x.fillStyle = day ? `rgb(${Math.round(40 + 70 * alt)},${Math.round(70 + 110 * alt)},${Math.round(120 + 135 * alt)})` : '#0b1026'; x.fillRect(860, 70, 680, 370); x.fillStyle = '#2f6a3a'; x.fillRect(860, 440, 680, 60);
      x.setLineDash([10, 12]); x.strokeStyle = 'rgba(255,255,255,0.5)'; x.lineWidth = 3; x.beginPath(); x.arc(1200, 440, 300, Math.PI, PI2); x.stroke(); x.setLineDash([]);
      if (day) { const sx = 1200 - 300 * Math.cos(a), sy = 440 - 300 * Math.sin(a); x.save(); x.beginPath(); x.rect(860, 70, 680, 370); x.clip(); el(x, sx, sy, 34, 34, '#ffd84a', '#fff3a8', 6); x.restore(); } else for (let i = 0; i < 26; i++) el(x, 880 + (i * 137) % 640, 90 + (i * 89) % 320, 3, 3, '#ffffff');
      tx(x, 'Đông', 900, 530, 28, '#ffffff', 'center', 700); tx(x, 'Nam', 1200, 530, 28, '#ffffff', 'center', 700); tx(x, 'Tây', 1500, 530, 28, '#ffffff', 'center', 700); bd.done(); S.d = 0; };
    const say = h => h === 6 ? 'Mặt Trời mọc ở hướng Đông' : h === 12 ? 'giữa trưa, Mặt Trời lên cao nhất' : h === 18 ? 'Mặt Trời lặn ở hướng Tây' : h > 6 && h < 12 ? 'buổi sáng, Mặt Trời lên cao dần' : h > 12 && h < 18 ? 'buổi chiều, Mặt Trời xuống thấp dần' : 'ban đêm, không thấy Mặt Trời';
    function paint() { S.d = 1; lead(hud, paint, S, [], 'Trái Đất tự quay quanh trục từ Tây sang Đông, một vòng hết 24 giờ',
      'Hình bên trái: Trái Đất nhìn từ phía trên cực Bắc, nửa sáng là ban ngày. Hình bên phải: bầu trời mà người quan sát (chấm đỏ) nhìn thấy. <b>Dự đoán: Mặt Trời có thật sự đi quanh Trái Đất không? Vì sao ta thấy Mặt Trời mọc ở hướng Đông và lặn ở hướng Tây?</b>',
      'Mặt Trời hầu như đứng yên; chính <b>Trái Đất tự quay quanh trục</b> từ Tây sang Đông đã đưa người quan sát lần lượt đi vào vùng sáng (ban ngày) rồi vùng tối (ban đêm). Vì thế ta <b>thấy</b> Mặt Trời mọc ở hướng Đông, lên cao dần, rồi lặn ở hướng Tây: đó là <b>chuyển động nhìn thấy</b>, không phải chuyển động thực. Mặt Trời và các ngôi sao là thiên thể <b>tự phát sáng</b>; hành tinh, Mặt Trăng, sao chổi không tự phát sáng mà phản xạ ánh sáng Mặt Trời.', [],
      sld(hS('Giờ trong ngày', 0, 24, 1, S.h, x => { S.h = x; S.d = 1; }, x => x + ' giờ'))); }
    vw(ctx);
    ui.title(P, 'Chuyển động nhìn thấy của Mặt Trời. Thiên thể', GR + 'Chuyển động nhìn thấy của Mặt Trời. Thiên thể');
    ui.p(P, 'Giống như khi ngồi trên tàu đang chạy ta thấy cây cối bên đường lùi lại phía sau, người đứng trên Trái Đất đang quay thấy Mặt Trời và các ngôi sao chuyển động trên bầu trời theo chiều ngược lại.');
    ui.note(P, 'Mô hình lấy ngày và đêm dài bằng nhau (mọc 6 giờ, lặn 18 giờ) và không vẽ độ nghiêng của trục Trái Đất.');
    Lab.details(P, ANS, '6 giờ: người quan sát ở ranh giới sáng – tối, thấy Mặt Trời mọc ở hướng Đông.<br>12 giờ: ở chính giữa vùng sáng.<br>18 giờ: tới ranh giới tối, thấy Mặt Trời lặn ở hướng Tây.');
    paint();
    return { hudOnly: true, update() { if (S.d) draw(); lb.el.textContent = S.h + ' giờ: ' + say(S.h % 24); } };
  },
});

/* ---------- Mặt Trăng ---------- */
Lab.register({
  id: 'hinh-dang-mat-trang', subject: SUB, group: GR + 'Mặt Trăng', icon: '🌙', title: 'Các hình dạng nhìn thấy của Mặt Trăng', desc: 'Cho Mặt Trăng đi quanh Trái Đất theo từng ngày âm lịch, đối chiếu vị trí của nó với hình dạng ta nhìn thấy từ mặt đất',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { d: 4, show: false, dirty: 1 }, W = 1600, CX = 520, CY = 290, RO = 195, MX = 1230, MY = 280, MR = 175;
    wall(root); const bd = cvs(root, 16, 5.6, W); noSh(root); const lb = top(ctx), ph = () => (S.d - 1) / 29.5;
    const name = () => { const f = ph(); return f < 0.03 || f > 0.97 ? 'Trăng non (không trăng)' : f < 0.22 ? 'Trăng lưỡi liềm đầu tháng' : f < 0.28 ? 'Trăng bán nguyệt đầu tháng' : f < 0.47 ? 'Trăng khuyết đầu tháng' : f < 0.53 ? 'Trăng tròn' : f < 0.72 ? 'Trăng khuyết cuối tháng' : f < 0.78 ? 'Trăng bán nguyệt cuối tháng' : 'Trăng lưỡi liềm cuối tháng'; };
    const half = (x, cx, cy, r, col) => { x.beginPath(); x.arc(cx, cy, r, Math.PI / 2, Math.PI * 1.5); x.closePath(); x.fillStyle = col; x.fill(); };
    const draw = () => { const x = bd.x, f = ph(), phi = f * PI2, th = Math.PI + phi, mx = CX + RO * Math.cos(th), my = CY - RO * Math.sin(th); bd.clear(); tx(x, 'Nhìn từ phía trên cực Bắc', 460, 34, 28, '#b8c0d8'); tx(x, 'Mặt Trăng nhìn từ Trái Đất', MX, 34, 28, '#b8c0d8');
      for (let i = 0; i < 5; i++) { const y = 130 + i * 80; ln(x, [[30, y], [170, y]], '#ffd84a', 6); ln(x, [[145, y - 16], [170, y], [145, y + 16]], '#ffd84a', 6); } tx(x, 'Ánh sáng Mặt Trời', 110, 510, 24, '#ffd84a');
      x.setLineDash([8, 12]); el(x, CX, CY, RO, RO, null, '#5a6aa0', 3); x.setLineDash([]); el(x, CX, CY, 48, 48, '#16213f'); half(x, CX, CY, 48, '#4f9be8'); tx(x, 'Trái Đất', CX, CY + 76, 24, '#ffffff');
      el(x, mx, my, 27, 27, '#2a2f3a'); half(x, mx, my, 27, '#f4f1d0'); el(x, mx, my, 27, 27, null, '#ffffff', 3); ln(x, [[CX + 54 * Math.cos(th), CY - 54 * Math.sin(th)], [mx - 34 * Math.cos(th), my + 34 * Math.sin(th)]], 'rgba(255,90,74,0.8)', 3);
      x.save(); x.beginPath(); x.arc(MX, MY, MR, 0, 7); x.clip(); x.fillStyle = '#23283a'; x.fillRect(MX - MR, MY - MR, 2 * MR, 2 * MR); const wax = phi < Math.PI, c = Math.cos(phi); x.fillStyle = '#f4f1d0'; x.fillRect(wax ? MX : MX - MR, MY - MR, MR, 2 * MR); el(x, MX, MY, Math.max(0.5, MR * Math.abs(c)), MR, c > 0 ? '#23283a' : '#f4f1d0'); x.restore(); el(x, MX, MY, MR, MR, null, '#8f98a8', 4);
      tx(x, S.show ? name() : 'Hình dạng này gọi là gì?', MX, 505, 30, '#ffd84a', 'center', 700); bd.done(); S.dirty = 0; };
    function paint() { S.dirty = 1; lead(hud, paint, S, [], 'Mặt Trăng không tự phát sáng: ta chỉ thấy phần được Mặt Trời chiếu sáng hướng về Trái Đất',
      'Hình bên trái: Mặt Trăng quay quanh Trái Đất, lúc nào cũng có một nửa được Mặt Trời chiếu sáng. Hình bên phải: Mặt Trăng nhìn từ Trái Đất vào ngày đó. <b>Dự đoán: vì sao hình dạng Mặt Trăng thay đổi trong tháng? Đêm trăng tròn thì Mặt Trăng, Trái Đất, Mặt Trời nằm ở vị trí nào so với nhau?</b>',
      `Ngày ${S.d} âm lịch: <b>${name().toLowerCase()}</b>. Mặt Trăng luôn có <b>một nửa được chiếu sáng</b>, nhưng tùy vị trí của nó quanh Trái Đất mà ta nhìn thấy phần sáng ấy nhiều hay ít. Mặt Trăng ở giữa Trái Đất và Mặt Trời: không trăng; Trái Đất ở giữa: trăng tròn. Mặt Trăng quay quanh Trái Đất, các hình dạng lặp lại sau khoảng <b>29,5 ngày</b> (một tuần trăng) → cơ sở của tháng âm lịch.`, [],
      sld(hS('Ngày âm lịch', 1, 30, 1, S.d, x => { S.d = x; S.dirty = 1; }, x => 'ngày ' + x))); }
    vw(ctx);
    ui.title(P, 'Mặt Trăng', GR + 'Mặt Trăng');
    ui.p(P, 'Mặt Trăng là vệ tinh tự nhiên của Trái Đất. Các hình dạng nhìn thấy: không trăng, trăng lưỡi liềm, trăng bán nguyệt, trăng khuyết, trăng tròn rồi ngược lại.');
    ui.note(P, 'Kích thước và khoảng cách không vẽ theo tỉ lệ. Hình dạng vẽ cho người quan sát ở bán cầu Bắc.');
    Lab.details(P, ANS, 'Ngày 1: không trăng. Ngày 4–7: lưỡi liềm. Ngày 8: bán nguyệt đầu tháng. Ngày 15–16: trăng tròn. Ngày 23: bán nguyệt cuối tháng. Ngày 27–29: lưỡi liềm cuối tháng.');
    paint();
    return { hudOnly: true, update() { if (S.dirty) draw(); lb.el.textContent = 'Ngày ' + S.d + ' âm lịch' + (S.show ? ' · ' + name().toLowerCase() : ''); } };
  },
});

/* ---------- Hệ Mặt Trời ---------- */
Lab.register({
  id: 'he-mat-troi', subject: SUB, group: GR + 'Hệ Mặt Trời', icon: '🪐', title: 'Hệ Mặt Trời', desc: 'Tám hành tinh quay quanh Mặt Trời với chu kì khác nhau: hành tinh nào quay nhanh nhất, hành tinh nào một “năm” dài nhất',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 2, sp: 0.5, show: false }, A = { yr: 0 }, CY = 6.6, FL = 0.32;
    const PL = [['Thủy tinh', '0,4', 0.24, 0xb0a79a, 0.15, '88 ngày'], ['Kim tinh', '0,7', 0.62, 0xe8c27a, 0.22, '225 ngày'], ['Trái Đất', '1', 1, 0x4f9be8, 0.23, '1 năm'], ['Hỏa tinh', '1,5', 1.88, 0xd9603a, 0.18, '1,9 năm'], ['Mộc tinh', '5,2', 11.9, 0xd9b38c, 0.46, '11,9 năm'], ['Thổ tinh', '9,5', 29.5, 0xe6d39a, 0.4, '29,5 năm'], ['Thiên Vương tinh', '19', 84, 0x9fe0e6, 0.31, '84 năm'], ['Hải Vương tinh', '30', 165, 0x4a6fe0, 0.3, '165 năm']];
    wall(root); root.add(ball(0.7, basic(0xffd84a), 0, CY, 0), ball(0.95, tm(0xffd84a, 0.25), 0, CY, 0)); const om = basic(0x5a6aa0), hm = basic(0xffd84a);
    const pls = PL.map((q, i) => { const r = 1.55 + i * 1.02, o = new T.Mesh(new T.TorusGeometry(r, 0.018, 6, 120), om); o.scale.y = FL; o.position.set(0, CY, -0.3); const b = ball(q[4], M(q[3], 0.6)); b.r = r; b.a = i * 2.3; root.add(o, b); if (i === 5) { const rg = new T.Mesh(new T.TorusGeometry(0.62, 0.05, 6, 40), basic(0xcdbb86)); rg.scale.y = 0.3; b.add(rg); } return b; });
    const halo = new T.Mesh(new T.TorusGeometry(1, 0.03, 6, 40), hm); root.add(halo); noSh(root); const lb = top(ctx), lS = ctx.label('Mặt Trời', V(0, CY + 1.25, 0)), lP = ctx.label('', V(), 'yellow');
    function paint() { const q = PL[S.k];
      lead(hud, paint, S, PL.map((x, i) => [x[0].replace(' tinh', ''), () => { S.k = i; }, S.k === i ? 'on' : '']), 'Mặt Trời ở trung tâm · tám hành tinh quay quanh Mặt Trời theo cùng một chiều',
        `Đang theo dõi <b>${q[0]}</b> (vòng tròn vàng). <b>Dự đoán: so với Trái Đất, hành tinh này quay một vòng quanh Mặt Trời nhanh hơn hay chậm hơn? Hành tinh càng xa Mặt Trời thì một “năm” của nó càng dài hay càng ngắn?</b>`,
        `${q[0]} cách Mặt Trời khoảng <b>${q[1]} lần</b> khoảng cách Trái Đất – Mặt Trời và quay hết một vòng trong <b>${q[5]}</b>. Hành tinh <b>càng xa</b> Mặt Trời thì chu kì quay <b>càng dài</b>. Thứ tự từ trong ra: Thủy tinh, Kim tinh, Trái Đất, Hỏa tinh (hành tinh đá) – Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh (hành tinh khí khổng lồ). Chỉ Mặt Trời <b>tự phát sáng</b>; ta thấy các hành tinh vì chúng phản xạ ánh sáng Mặt Trời.`, [],
        sld(hS('Thời gian trôi', 0, 3, 0.1, S.sp, x => { S.sp = x; }, x => fm(x) + ' năm/giây'))); }
    vw(ctx);
    ui.title(P, 'Hệ Mặt Trời', GR + 'Hệ Mặt Trời');
    ui.p(P, 'Hệ Mặt Trời gồm Mặt Trời, 8 hành tinh, các vệ tinh, tiểu hành tinh, sao chổi… Trái Đất là hành tinh thứ ba tính từ Mặt Trời; khoảng cách Trái Đất – Mặt Trời khoảng 150 triệu km (1 đơn vị thiên văn, AU).');
    ui.note(P, 'Kích thước và khoảng cách không vẽ theo tỉ lệ: nếu vẽ đúng, các hành tinh sẽ nhỏ đến mức không nhìn thấy.');
    Lab.details(P, ANS, PL.map(q => q[0] + ': ' + q[1] + ' AU, ' + q[5]).join('<br>'));
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); A.yr += dt * S.sp; pls.forEach((b, i) => { const a = b.a + A.yr / PL[i][2] * PI2; b.position.set(b.r * Math.cos(a), CY + FL * b.r * Math.sin(a), 0.4 * Math.sin(-a)); });
      const s = pls[S.k]; halo.position.copy(s.position); halo.scale.setScalar(PL[S.k][4] + 0.22); lP.anchor.set(s.position.x, s.position.y + PL[S.k][4] + 0.55, s.position.z); lP.el.textContent = PL[S.k][0];
      lb.el.textContent = 'Đã trôi qua ' + fm(A.yr) + ' năm Trái Đất' + (S.show ? ' · ' + PL[S.k][0] + ' đã quay ' + fm(A.yr / PL[S.k][2], 2) + ' vòng' : ''); } };
  },
});

/* ---------- Ngân Hà ---------- */
Lab.register({
  id: 'ngan-ha', subject: SUB, group: GR + 'Ngân Hà', icon: '🌌', title: 'Ngân Hà', desc: 'Xoay mô hình Ngân Hà để nhìn từ trên xuống và nhìn ngang: tìm vị trí Hệ Mặt Trời, giải thích dải sáng vắt ngang trời đêm',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { e: 0, show: false }, A = { a: 0 }, N = 6000, CY = 6.5, RS = 3.2;
    root.add(Lab.box(46, 24, 0.1, M(0x070b1a, 0.95), 0, 6, -9, 0.05)); const tilt = new T.Group(), spin = new T.Group(); tilt.position.set(0, CY, 0); tilt.add(spin); root.add(tilt);
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), g = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    for (let i = 0; i < N; i++) { const bul = i < N * 0.28, r = bul ? Math.abs(g()) * 1.5 : 0.7 + Math.pow(Math.random(), 0.8) * 5.4, a = bul ? Math.random() * PI2 : (i % 4) * Math.PI / 2 + r * 0.72 + g() * 0.42, c = bul ? [1, 0.86, 0.6] : [0.72 + 0.28 * Math.random(), 0.82 + 0.18 * Math.random(), 1]; pos.set([r * Math.cos(a), r * Math.sin(a), g() * (bul ? 0.55 * (1 - r / 2.2) + 0.1 : 0.12)], i * 3); col.set(c, i * 3); }
    const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.BufferAttribute(pos, 3)); ge.setAttribute('color', new T.BufferAttribute(col, 3)); spin.add(new T.Points(ge, new T.PointsMaterial({ size: 0.075, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false })));
    const sun = ball(0.14, basic(0xff5a4a), RS, 0, 0), ring = new T.Mesh(new T.TorusGeometry(0.34, 0.035, 6, 32), basic(0xff5a4a)); ring.position.set(RS, 0, 0); spin.add(sun, ring); noSh(root);
    const lb = top(ctx), lS = ctx.label('Hệ Mặt Trời', V(), 'red'), w = V();
    function paint() { lead(hud, paint, S, [], 'Ngân Hà là thiên hà chứa Hệ Mặt Trời, gồm hàng trăm tỉ ngôi sao',
      'Mỗi chấm sáng tượng trưng cho rất nhiều ngôi sao. Hãy xoay mô hình để nhìn Ngân Hà từ trên xuống rồi nhìn ngang. <b>Dự đoán: Ngân Hà có hình dạng gì? Hệ Mặt Trời nằm ở tâm hay ở rìa? Vì sao từ Trái Đất ta thấy Ngân Hà như một dải sáng vắt ngang bầu trời?</b>',
      'Nhìn từ trên xuống, Ngân Hà có dạng <b>xoắn ốc</b> với các cánh tay xoắn; nhìn ngang nó như một <b>cái đĩa dẹt, phình ở giữa</b>, đường kính khoảng 100 000 năm ánh sáng. <b>Hệ Mặt Trời</b> (vòng đỏ) nằm ở <b>rìa</b>, cách tâm khoảng 26 000 năm ánh sáng, và cùng các ngôi sao khác quay quanh tâm Ngân Hà. Vì ở bên trong đĩa nên ta chỉ thấy Ngân Hà như một <b>dải sáng mờ</b> vắt ngang trời đêm. Ngân Hà chỉ là một trong vô vàn thiên hà của vũ trụ.',
      [[S.e ? '⤴ Nhìn từ trên xuống' : '↔ Nhìn ngang', () => { S.e = 1 - S.e; }, 'pri']]); }
    vw(ctx);
    ui.title(P, 'Ngân Hà', GR + 'Ngân Hà');
    ui.p(P, 'Ánh sáng đi 1 năm được quãng đường gọi là 1 năm ánh sáng (khoảng 9 460 tỉ km). Mặt Trời chỉ là một trong hàng trăm tỉ ngôi sao của Ngân Hà.');
    ui.note(P, 'Mô hình chỉ vẽ vài nghìn chấm sáng; vòng đỏ đánh dấu vị trí Hệ Mặt Trời được vẽ to hơn thật rất nhiều lần.');
    Lab.details(P, ANS, 'Nhìn từ trên: hình xoắn ốc. Nhìn ngang: đĩa dẹt, phình ở giữa. Hệ Mặt Trời nằm ở rìa, khoảng nửa đường từ tâm ra mép.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); A.a += ((S.e ? -1.45 : -0.5) - A.a) * Math.min(1, dt * 2.5); tilt.rotation.x = A.a; spin.rotation.z += dt * 0.05; sun.visible = ring.visible = lS.on = S.show; sun.getWorldPosition(w); lS.anchor.set(w.x - root.position.x, w.y - root.position.y + 0.6, w.z - root.position.z);
      lb.el.textContent = (S.e ? 'Nhìn ngang' : 'Nhìn từ trên xuống') + (S.show ? (S.e ? ': đĩa dẹt, phình ở giữa' : ': hình xoắn ốc') : ' · Ngân Hà có hình gì?'); } };
  },
});
})();
