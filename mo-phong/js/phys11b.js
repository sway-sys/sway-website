/* Vật lí 11 – Chương Sóng: mô tả sóng, sóng ngang và sóng dọc, đo tần số âm, sóng điện từ, giao thoa, sóng dừng, đo tốc độ truyền âm */
(function () {
'use strict';
const T = THREE, { V } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { tm, tabs, ball, basic, fm, ANS } = Lab.k, { wall } = Lab.kb, { arrow, line, noSh, SUB } = Lab.k10, { GR, PI2 } = Lab.k11p;
const sld = (...k) => h('div', {}, ...k), row = (n, r, col, g) => Array.from({ length: n }, () => { const m = ball(r, basic(col)); g.add(m); return m; });

/* ---------- Mô tả sóng ---------- */
Lab.register({
  id: 'mo-ta-song', subject: SUB, group: GR + 'Mô tả sóng', icon: '🌊', title: 'Mô tả sóng', desc: 'Sóng lan truyền trên một sợi dây: các phần tử dao động tại chỗ, bước sóng λ = v/f, tốc độ truyền sóng do môi trường quyết định',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { f: 2, A: 0.8, go: false, show: false }, A = { t: 0 }, N = 71, X0 = -7, DX = 0.2, CY = 6.5, VV = 4, MK = 30;
    wall(root); root.add(Lab.box(0.5, 1.6, 0.8, M(0x8f98a8, 0.5), X0 - 0.45, CY, 0, 0.05)); const ps = row(N, 0.085, 0x9fd6ff, root), mk = ball(0.17, basic(0xff5a4a)), aL = arrow(root, 0xffd84a, 0.04), gd = line(root, 0xffffff, 0.01); root.add(mk); gd.put(V(X0, CY, -0.1), V(X0 + 14, CY, -0.1)); noSh(root);
    const lL = ctx.label('', V(), 'yellow'), lM = ctx.label('Một phần tử của dây', V(X0 + MK * DX, CY - 1.75, 0)), lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    function paint() { const lam = 40 / S.f;
      lead(hud, paint, S, [], 'λ = v·T = v / f',
        `Đầu dây bên trái dao động với tần số ${fm(S.f)} Hz, sóng truyền trên dây với tốc độ 40 cm/s. Theo dõi chấm đỏ. <b>Dự đoán: chấm đỏ có chạy theo sóng sang phải không? Tăng tần số thì bước sóng và tốc độ truyền sóng thay đổi thế nào?</b>`,
        `Mỗi phần tử chỉ <b>dao động tại chỗ</b> quanh vị trí cân bằng; cái lan truyền đi là <b>trạng thái dao động và năng lượng</b>. <b>Bước sóng</b> là quãng đường sóng truyền được trong một chu kì, bằng khoảng cách giữa hai đỉnh sóng liên tiếp: λ = v/f = 40/${fm(S.f)} = <b>${fm(lam)} cm</b>. Tăng tần số thì bước sóng ngắn lại, còn <b>tốc độ truyền sóng chỉ phụ thuộc môi trường</b>.`,
        [[S.go ? '⏸ Tạm dừng' : '▶ Cho đầu dây dao động', () => { S.go = !S.go; }, 'pri'], ['↺ Làm lại', () => { S.go = false; A.t = 0; }]],
        sld(hS('Tần số f của nguồn', 1, 4, 0.5, S.f, x => { S.f = x; A.t = 0; paint(); }, x => fm(x) + ' Hz'), hS('Biên độ A', 0.4, 1.2, 0.2, S.A, x => { S.A = x; paint(); }, x => fm(x * 10, 0) + ' cm'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Mô tả sóng', GR + 'Mô tả sóng');
    ui.p(P, '<b>Sóng cơ</b> là dao động lan truyền trong một môi trường. Các đại lượng đặc trưng: biên độ A, chu kì T, tần số f, bước sóng λ, tốc độ truyền sóng v, cường độ sóng I.');
    ui.eq(P, 'λ = v·T = v / f      I = E / (S·t) = P / S');
    ui.note(P, 'Chuyển động được quay chậm hai lần. Tỉ lệ: 1 ô nhỏ giữa hai phần tử cạnh nhau là 2 cm.');
    Lab.details(P, ANS, 'v = 40 cm/s: f = 1 Hz → λ = 40 cm; 2 Hz → 20 cm; 4 Hz → 10 cm.<br>Hai phần tử cách nhau một bước sóng dao động cùng pha; cách nhau nửa bước sóng dao động ngược pha.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt * 0.5; const t = A.t, lam = VV / S.f, yy = x => x <= VV * t ? S.A * Math.sin(PI2 * (S.f * t - x / lam)) : 0;
      ps.forEach((p, i) => p.position.set(X0 + i * DX, CY + yy(i * DX), 0)); mk.position.set(X0 + MK * DX, CY + yy(MK * DX), 0.05);
      let xc = VV * t - lam / 4; while (xc > 14) xc -= lam; const on = xc - lam >= 0, y = CY + S.A + 0.5;
      aL.put(V(X0 + xc - lam, y, 0), on ? V(X0 + xc, y, 0) : V(X0 + xc - lam, y, 0)); lL.on = on; lL.el.textContent = 'λ = ' + fm(lam * 10) + ' cm'; lL.anchor.set(X0 + xc - lam / 2, y + 0.5, 0);
      lb.el.textContent = 't = ' + fm(t) + ' s · sóng đã truyền được ' + fm(Math.min(VV * t, 14) * 10, 0) + ' cm'; } };
  },
});

/* ---------- Sóng ngang, sóng dọc ---------- */
Lab.register({
  id: 'song-ngang-song-doc', subject: SUB, group: GR + 'Sóng ngang. Sóng dọc', icon: '🪱', title: 'Sóng ngang và sóng dọc', desc: 'Hai hàng phần tử cùng truyền sóng: một hàng dao động vuông góc, một hàng dao động dọc theo phương truyền sóng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { go: false, show: false }, A = { t: 0 }, N = 71, X0 = -7, DX = 0.2, Y1 = 7.9, Y2 = 5.0, LAM = 3.5, VV = 3.5, MK = 35;
    wall(root); const p1 = row(N, 0.085, 0x9fd6ff, root), p2 = Array.from({ length: N }, () => { const b = Lab.box(0.055, 1.0, 0.3, basic(0x9fd6ff), 0, Y2, 0, 0.01); root.add(b); return b; }), m1 = ball(0.17, basic(0xff5a4a)), m2 = Lab.box(0.1, 1.2, 0.34, basic(0xff5a4a), 0, Y2, 0.02, 0.01), aD = arrow(root, 0xffd84a, 0.05); root.add(m1, m2); aD.put(V(-2, 3.75, 0), V(2, 3.75, 0)); noSh(root);
    ctx.label('Sóng ngang', V(X0 + 0.6, Y1 + 1.35, 0)); ctx.label('Sóng dọc', V(X0 + 0.6, Y2 + 1.15, 0)); ctx.label('Phương truyền sóng', V(4.4, 3.75, 0), 'yellow');
    function paint() {
      lead(hud, paint, S, [], 'Sóng ngang: dao động ⊥ phương truyền · Sóng dọc: dao động ∥ phương truyền',
        'Hai hàng phần tử cùng có sóng truyền từ trái sang phải. Theo dõi hai phần tử màu đỏ. <b>Dự đoán: mỗi phần tử đỏ dao động theo phương nào so với phương truyền sóng? Sóng âm trong không khí thuộc loại nào?</b>',
        '<b>Sóng ngang</b>: phần tử dao động <b>vuông góc</b> với phương truyền sóng (sóng trên dây, sóng mặt nước); truyền được trong chất rắn và trên bề mặt chất lỏng. <b>Sóng dọc</b>: phần tử dao động <b>dọc theo</b> phương truyền sóng, tạo ra các vùng nén và dãn xen kẽ (sóng âm trong không khí, sóng trên lò xo); truyền được trong chất rắn, lỏng, khí. Sóng cơ <b>không truyền được trong chân không</b>; sóng mang theo <b>năng lượng</b>.',
        [[S.go ? '⏸ Tạm dừng' : '▶ Cho sóng truyền', () => { S.go = !S.go; }, 'pri'], ['↺ Làm lại', () => { S.go = false; A.t = 0; }]], null); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Sóng ngang. Sóng dọc. Sự truyền năng lượng của sóng cơ', GR + 'Sóng ngang. Sóng dọc');
    ui.p(P, 'Trong sóng dọc, khoảng cách giữa hai vùng nén liên tiếp (hoặc hai vùng dãn liên tiếp) bằng một bước sóng.');
    ui.note(P, 'Sóng địa chấn có cả sóng dọc (sóng P, đến trước) và sóng ngang (sóng S, đến sau).');
    Lab.details(P, ANS, 'Phần tử đỏ hàng trên dao động lên xuống; phần tử đỏ hàng dưới dao động qua lại theo phương ngang. Cả hai đều không chạy theo sóng.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt * 0.6; const t = A.t, u = x => x <= VV * t ? Math.sin(PI2 * (t * VV - x) / LAM) : 0;
      p1.forEach((p, i) => p.position.set(X0 + i * DX, Y1 + 0.6 * u(i * DX), 0)); p2.forEach((p, i) => { p.position.x = X0 + i * DX + 0.34 * u(i * DX); });
      m1.position.set(X0 + MK * DX, Y1 + 0.6 * u(MK * DX), 0.05); m2.position.x = X0 + MK * DX + 0.34 * u(MK * DX); } };
  },
});

/* ---------- Thực hành: đo tần số sóng âm ---------- */
Lab.register({
  id: 'do-tan-so-am', subject: SUB, group: GR + 'Thực hành: Đo tần số của sóng âm', icon: '📟', title: 'Đo tần số sóng âm', desc: 'Micro nối với dao động kí: đọc chu kì của tín hiệu trên màn hình theo số ô và thang thời gian, từ đó tính tần số',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { s: 0, tb: 2, show: false }, SRC = [['Âm thoa La', 440], ['Âm thoa Đô', 262], ['Còi 1000 Hz', 1000]], TB = [0.2, 0.5, 1, 2], CX = 0, CY = 6.5, N = 241;
    wall(root); root.add(Lab.box(10.6, 6.6, 0.3, M(0x2b3140, 0.5), CX, CY, -0.4, 0.08), Lab.box(10, 6, 0.05, basic(0x0c2a1c), CX, CY, -0.2, 0.01));
    for (let i = 0; i <= 10; i++) root.add(Lab.box(i === 5 ? 0.035 : 0.015, 6, 0.01, basic(0x3d7a5a), CX - 5 + i, CY, -0.15, 0.001)); for (let j = 0; j <= 6; j++) root.add(Lab.box(10, j === 3 ? 0.035 : 0.015, 0.01, basic(0x3d7a5a), CX, CY - 3 + j, -0.15, 0.001));
    const tr = row(N, 0.045, 0x7dffb0, root); noSh(root); const lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4;
    function paint() { const f = SRC[S.s][1], tb = TB[S.tb], n = 1000 / f / tb;
      lead(hud, paint, S, SRC.map((s, i) => [s[0], () => { S.s = i; }, S.s === i ? 'on' : '']), 'T = (số ô của một chu kì) × (thời gian mỗi ô)      f = 1 / T',
        `Micro thu âm của nguồn và đưa tín hiệu vào dao động kí. Mỗi ô ngang ứng với ${fm(tb)} ms. <b>Dự đoán: một chu kì của tín hiệu chiếm bao nhiêu ô? Từ đó tính chu kì và tần số của âm thế nào? Âm cao hơn thì đồ thị thay đổi ra sao?</b>`,
        `Một chu kì chiếm khoảng <b>${fm(n, 2)} ô</b> → T ≈ ${fm(n, 2)} × ${fm(tb)} ms = <b>${fm(1000 / f, 2)} ms</b> → f = 1/T ≈ <b>${f} Hz</b>. Âm càng cao (tần số lớn) thì chu kì càng ngắn, các đỉnh trên màn hình càng sít nhau. Nên chọn thang thời gian để màn hình hiện vài chu kì và đo trên nhiều chu kì để giảm sai số.`,
        [], sld(hS('Thang thời gian', 0, 3, 1, S.tb, x => { S.tb = x; paint(); }, x => fm(TB[x]) + ' ms/ô'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Thực hành: Đo tần số của sóng âm', GR + 'Thực hành: Đo tần số của sóng âm');
    ui.p(P, 'Dao động kí vẽ đồ thị điện áp của tín hiệu theo thời gian. Trục ngang là thời gian (mỗi ô ứng với một khoảng thời gian chọn trên núm thang đo), trục dọc là điện áp.');
    ui.eq(P, 'f = 1 / T');
    Lab.details(P, ANS, 'La 440 Hz: T ≈ 2,27 ms. Đô 262 Hz: T ≈ 3,82 ms. Còi 1000 Hz: T = 1 ms.<br>Ví dụ thang 1 ms/ô: âm La chiếm ≈ 2,27 ô mỗi chu kì.');
    paint();
    return { hudOnly: true, update() { const f = SRC[S.s][1], tb = TB[S.tb]; tr.forEach((p, i) => { const x = i / (N - 1) * 10; p.position.set(CX - 5 + x, CY + 2 * Math.sin(PI2 * f * x * tb / 1000), -0.1); });
      lb.el.textContent = SRC[S.s][0] + ' · thang thời gian ' + fm(tb) + ' ms/ô'; } };
  },
});

/* ---------- Sóng điện từ ---------- */
Lab.register({
  id: 'song-dien-tu', subject: SUB, group: GR + 'Sóng điện từ', icon: '📡', title: 'Sóng điện từ', desc: 'Điện trường và từ trường dao động vuông góc với nhau và với phương truyền sóng; thang sóng điện từ từ sóng vô tuyến đến tia gamma',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 2, go: true, show: false }, A = { t: 0 }, N = 60, X0 = -7, CY = 6.2;
    const KD = [['Sóng vô tuyến', 7.2, 'từ khoảng 1 mm đến 100 km', 'phát thanh, truyền hình, điện thoại, wifi, lò vi sóng'], ['Hồng ngoại', 5.6, 'từ 0,76 μm đến khoảng 1 mm', 'điều khiển từ xa, camera nhiệt, sưởi ấm'], ['Ánh sáng nhìn thấy', 4.4, 'từ 0,38 μm đến 0,76 μm', 'mắt người nhìn thấy được, từ tím đến đỏ'], ['Tử ngoại', 3.4, 'từ khoảng 10 nm đến 0,38 μm', 'tiệt trùng, phát hiện tiền giả; gây cháy nắng'], ['Tia X', 2.6, 'từ khoảng 0,01 nm đến 10 nm', 'chụp X-quang, kiểm tra hành lí'], ['Tia gamma', 1.9, 'nhỏ hơn khoảng 0,01 nm', 'xạ trị ung thư, khử trùng dụng cụ y tế']];
    const ax = arrow(root, 0xffd84a, 0.035), aE = Array.from({ length: N }, () => arrow(root, 0xff5a4a, 0.025)), aB = Array.from({ length: N }, () => arrow(root, 0x4aa3ff, 0.025)); ax.put(V(X0, CY, 0), V(X0 + 15.2, CY, 0)); noSh(root);
    ctx.label('E (điện trường)', V(X0 + 0.4, CY + 2.6, 0), 'red'); ctx.label('B (từ trường)', V(X0 + 0.4, CY - 0.5, 2.6), 'blue'); ctx.label('Phương truyền sóng, tốc độ c', V(X0 + 13.2, CY - 0.8, 0), 'yellow'); const lb = ctx.label('', V(0, 9.6, 0), 'red'); lb.pri = 4;
    function paint() { const k = KD[S.k];
      lead(hud, paint, S, KD.map((q, i) => [q[0], () => { S.k = i; }, S.k === i ? 'on' : '']), 'Sóng điện từ: E ⊥ B ⊥ phương truyền · c = λ·f ≈ 3·10⁸ m/s',
        'Mũi tên đỏ là điện trường, mũi tên xanh là từ trường tại các điểm trên phương truyền sóng. Chọn từng loại sóng trong thang sóng điện từ. <b>Dự đoán: sóng điện từ là sóng ngang hay sóng dọc? Nó có cần môi trường để truyền không? Các loại sóng khác nhau ở đại lượng nào?</b>',
        `Sóng điện từ là <b>sóng ngang</b>: điện trường và từ trường dao động <b>cùng pha, vuông góc với nhau và vuông góc với phương truyền sóng</b>. Nó <b>truyền được trong chân không</b> với tốc độ c ≈ 3·10⁸ m/s. Các loại sóng chỉ khác nhau về <b>bước sóng (tần số)</b>. <b>${k[0]}</b>: bước sóng ${k[2]}; ứng dụng: ${k[3]}.`,
        [[S.go ? '⏸ Tạm dừng' : '▶ Cho sóng truyền', () => { S.go = !S.go; }, 'pri']], null); }
    ctx.view([12, 10, 18.5], [0.4, 5.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Sóng điện từ', GR + 'Sóng điện từ');
    ui.p(P, '<b>Sóng điện từ</b> là điện từ trường lan truyền trong không gian. Ánh sáng là sóng điện từ.');
    ui.eq(P, 'c = λ·f ≈ 3·10⁸ m/s (trong chân không)');
    ui.note(P, 'Ranh giới giữa các vùng trong thang sóng điện từ chỉ là quy ước gần đúng và có phần chồng lên nhau. Bước sóng vẽ trong hình chỉ minh họa thứ tự dài – ngắn, không theo tỉ lệ thật.');
    Lab.details(P, ANS, 'Theo thứ tự bước sóng giảm dần (tần số tăng dần): sóng vô tuyến → hồng ngoại → ánh sáng nhìn thấy → tử ngoại → tia X → tia gamma.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt; const lam = KD[S.k][1];
      for (let i = 0; i < N; i++) { const x = (i + 0.5) / N * 14.4, s = Math.sin(PI2 * (x / lam - A.t * 0.45)), o = V(X0 + x, CY, 0); aE[i].put(o, V(X0 + x, CY + 2 * s, 0)); aB[i].put(o, V(X0 + x, CY, 2 * s)); }
      lb.el.textContent = KD[S.k][0] + ' · bước sóng ' + KD[S.k][2]; } };
  },
});

/* ---------- Giao thoa sóng nước ---------- */
Lab.register({
  id: 'giao-thoa-song', subject: SUB, group: GR + 'Giao thoa sóng', icon: '💧', title: 'Giao thoa sóng nước', desc: 'Hai nguồn kết hợp trên mặt nước tạo ra các đường dao động mạnh và các đường đứng yên xen kẽ; kiểm tra hiệu đường đi tại điểm M',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { two: 1, lam: 1.4, d: 4, xm: 1.5, go: true, show: false }, A = { t: 0 }, W = 14, H = 5.6, NX = 140, NY = 56, CY = 6.5, SY = 4.3, MY = 8.0;
    wall(root); const geo = new T.PlaneGeometry(W, H, NX, NY), pos = geo.attributes.position, nv = pos.count, col = new Float32Array(nv * 3); geo.setAttribute('color', new T.BufferAttribute(col, 3));
    const ms = new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true })); ms.position.set(0, CY, -0.5); root.add(ms);
    const s1 = ball(0.16, basic(0xffd84a)), s2 = ball(0.16, basic(0xffd84a)), mm = ball(0.15, basic(0xff5a4a)), l1 = line(root, 0xffffff, 0.015), l2 = line(root, 0xffffff, 0.015); root.add(s1, s2, mm); noSh(root);
    const lS1 = ctx.label('S₁', V()), lS2 = ctx.label('S₂', V()), lM = ctx.label('M', V(), 'red'), lb = ctx.label('', V(0, 9.75, 0), 'red'); lb.pri = 4;
    const dd = () => { const a = Math.hypot(S.xm + S.d / 2, MY - SY), b = Math.hypot(S.xm - S.d / 2, MY - SY); return [a, b, Math.abs(b - a) / S.lam]; };
    const kind = r => Math.abs(r - Math.round(r)) < 0.07 ? 'cực đại (dao động mạnh nhất)' : Math.abs(r - Math.floor(r) - 0.5) < 0.07 ? 'cực tiểu (gần như đứng yên)' : 'không phải cực đại hay cực tiểu';
    function paint() { const [a, b, r] = dd();
      lead(hud, paint, S, [['Một nguồn', () => { S.two = 0; }, S.two ? '' : 'on'], ['Hai nguồn kết hợp', () => { S.two = 1; }, S.two ? 'on' : '']], 'Cực đại: d₂ − d₁ = k·λ      Cực tiểu: d₂ − d₁ = (k + ½)·λ',
        `Nhìn từ trên xuống mặt nước. Hai nguồn S₁, S₂ cùng tần số, cùng pha, cách nhau ${fm(S.d * 2, 0)} cm; bước sóng ${fm(S.lam * 2)} cm. <b>Dự đoán: chỗ nào dao động mạnh, chỗ nào đứng yên? Điều đó phụ thuộc vào đại lượng nào của điểm M?</b>`,
        S.two ? `Hai sóng gặp nhau tạo ra các <b>đường dao động mạnh</b> xen kẽ các <b>đường đứng yên</b>: hiện tượng <b>giao thoa</b>. Tại M: d₁ = ${fm(a * 2)} cm, d₂ = ${fm(b * 2)} cm → |d₂ − d₁| = ${fm(Math.abs(b - a) * 2)} cm = <b>${fm(r, 2)}λ</b> → M là điểm <b>${kind(r)}</b>. Hai nguồn phải <b>kết hợp</b>: cùng tần số, độ lệch pha không đổi.` : 'Chỉ có một nguồn: sóng lan ra thành các <b>vòng tròn đồng tâm</b>, mọi điểm trên mặt nước đều dao động, không có đường nào đứng yên. Bật nguồn thứ hai để so sánh.',
        [[S.go ? '⏸ Tạm dừng' : '▶ Cho sóng truyền', () => { S.go = !S.go; }, 'pri']],
        sld(hS('Bước sóng λ', 0.8, 2, 0.2, S.lam, x => { S.lam = x; paint(); }, x => fm(x * 2) + ' cm'), hS('Khoảng cách hai nguồn', 2, 6, 1, S.d, x => { S.d = x; paint(); }, x => fm(x * 2, 0) + ' cm'), hS('Vị trí điểm M', -6, 6, 0.05, S.xm, x => { S.xm = x; paint(); }, x => fm(x * 2) + ' cm'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Giao thoa sóng', GR + 'Giao thoa sóng');
    ui.p(P, '<b>Giao thoa</b> là hiện tượng hai sóng kết hợp gặp nhau, tăng cường nhau ở những điểm này và làm yếu nhau ở những điểm khác.');
    ui.eq(P, 'Cực đại: d₂ − d₁ = k·λ<br>Cực tiểu: d₂ − d₁ = (k + ½)·λ      (k = 0, ±1, ±2, …)');
    ui.note(P, 'Mô phỏng bỏ qua sự giảm biên độ khi sóng lan ra xa nguồn.');
    Lab.details(P, ANS, 'Đường trung trực của S₁S₂ luôn là đường cực đại (d₂ − d₁ = 0) khi hai nguồn cùng pha.<br>Giảm bước sóng hoặc tăng khoảng cách hai nguồn thì số đường cực đại, cực tiểu tăng lên.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt; const k = PI2 / S.lam, w = 4.2 * A.t, hx = S.d / 2;
      for (let i = 0; i < nv; i++) { const x = pos.getX(i), y = pos.getY(i) + CY - SY; let u = Math.cos(k * Math.hypot(x + hx, y) - w); if (S.two) u = (u + Math.cos(k * Math.hypot(x - hx, y) - w)) / 2; const c = 0.5 + 0.5 * u; col[i * 3] = 0.05 + 0.7 * c; col[i * 3 + 1] = 0.16 + 0.74 * c; col[i * 3 + 2] = 0.42 + 0.58 * c; }
      geo.attributes.color.needsUpdate = true; s1.position.set(-hx, SY, 0); s2.position.set(hx, SY, 0); s2.visible = !!S.two; lS2.on = !!S.two; lS1.anchor.set(-hx, SY - 0.55, 0); lS2.anchor.set(hx, SY - 0.55, 0);
      const m = V(S.xm, MY, 0); mm.position.copy(m); lM.anchor.set(S.xm + 0.55, MY + 0.15, 0); l1.put(s1.position, m); l2.put(S.two ? s2.position : m, m);
      const r = dd()[2]; lb.el.textContent = S.two ? 'Tại M: |d₂ − d₁| = ' + fm(r, 2) + 'λ → ' + kind(r) : 'Một nguồn: sóng tròn lan ra mọi phía'; } };
  },
});

/* ---------- Giao thoa ánh sáng (Young) ---------- */
Lab.register({
  id: 'giao-thoa-anh-sang', subject: SUB, group: GR + 'Giao thoa sóng', icon: '🌈', title: 'Thí nghiệm Young', desc: 'Hệ vân sáng tối trên màn khi ánh sáng đơn sắc đi qua hai khe hẹp: khoảng vân i = λD/a',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { lam: 600, a: 1, D: 1.5, show: false }, W = 14, NX = 840, CY = 6.6, HH = 3.0;
    wall(root); const geo = new T.PlaneGeometry(W, HH, NX, 1), pos = geo.attributes.position, nv = pos.count, col = new Float32Array(nv * 3); geo.setAttribute('color', new T.BufferAttribute(col, 3));
    const ms = new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true })); ms.position.set(0, CY, -0.4); root.add(ms, Lab.box(W + 0.3, HH + 0.3, 0.1, M(0x2b3140, 0.6), 0, CY, -0.6, 0.05));
    [-6, -4, -2, 0, 2, 4, 6].forEach(x => { const s = Lab.textSprite(x + ' mm', { size: 0.26 }); s.position.set(x, CY - HH / 2 - 0.5, 0); root.add(s, Lab.box(0.03, 0.2, 0.03, basic(0xffffff), x, CY - HH / 2 - 0.15, 0, 0.005)); });
    const aI = arrow(root, 0xffffff, 0.035); noSh(root); const lI = ctx.label('', V()), lb = ctx.label('', V(0, 9.5, 0), 'red'); lb.pri = 4; ctx.label('Vân sáng trung tâm', V(0, CY - HH / 2 - 1.2, 0));
    const rgb = l => { let r = 0, g = 0, b = 0; if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else r = 1; return [Math.min(r, 1), g, b]; };
    const iv = () => S.lam * 1e-6 * S.D * 1000 / S.a;
    function paint() { const i = iv(), c = rgb(S.lam);
      for (let k = 0; k < nv; k++) { const q = Math.cos(Math.PI * pos.getX(k) / i) ** 2; col[k * 3] = c[0] * q; col[k * 3 + 1] = c[1] * q; col[k * 3 + 2] = c[2] * q; } geo.attributes.color.needsUpdate = true;
      aI.put(V(0, CY + HH / 2 + 0.3, 0), V(i, CY + HH / 2 + 0.3, 0)); lI.el.textContent = 'i = ' + fm(i, 2) + ' mm'; lI.anchor.set(i / 2, CY + HH / 2 + 0.85, 0); lb.el.textContent = 'λ = ' + S.lam + ' nm · a = ' + fm(S.a) + ' mm · D = ' + fm(S.D) + ' m';
      lead(hud, paint, S, [], 'Khoảng vân: i = λ·D / a',
        'Ánh sáng đơn sắc đi qua hai khe hẹp cách nhau a, rọi lên màn đặt cách hai khe D. Hình vẽ là hệ vân trên màn. <b>Dự đoán: vì sao trên màn có những vạch tối? Khoảng cách giữa hai vân sáng liên tiếp thay đổi thế nào khi đổi màu ánh sáng, đổi a, đổi D?</b>',
        `Hai khe là <b>hai nguồn sáng kết hợp</b>: chỗ hai sóng ánh sáng tăng cường nhau là <b>vân sáng</b>, chỗ triệt tiêu nhau là <b>vân tối</b>. Đây là bằng chứng <b>ánh sáng có tính chất sóng</b>. Khoảng vân i = λD/a = ${S.lam}·10⁻⁹ × ${fm(S.D)} / (${fm(S.a)}·10⁻³) ≈ <b>${fm(i, 2)} mm</b>: bước sóng càng dài (đỏ), màn càng xa, hai khe càng gần nhau thì vân càng thưa. Đo i, D, a sẽ tính được bước sóng ánh sáng.`,
        [], sld(hS('Bước sóng λ', 400, 700, 50, S.lam, x => { S.lam = x; paint(); }, x => x + ' nm'), hS('Khoảng cách hai khe a', 0.5, 2, 0.5, S.a, x => { S.a = x; paint(); }, x => fm(x) + ' mm'), hS('Khoảng cách tới màn D', 1, 2, 0.5, S.D, x => { S.D = x; paint(); }, x => fm(x) + ' m'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Giao thoa ánh sáng: thí nghiệm Young', GR + 'Giao thoa sóng');
    ui.eq(P, 'i = λ·D / a      Vân sáng: x = k·i      Vân tối: x = (k + ½)·i');
    ui.note(P, 'Màu trên hình chỉ gần đúng với màu thật của bước sóng đã chọn.');
    Lab.details(P, ANS, 'λ = 600 nm, a = 1 mm, D = 1,5 m → i = 0,90 mm.<br>λ = 400 nm (tím) → i = 0,60 mm; λ = 700 nm (đỏ) → i = 1,05 mm.');
    paint();
    return { hudOnly: true, update() {} };
  },
});

/* ---------- Sóng dừng ---------- */
Lab.register({
  id: 'song-dung', subject: SUB, group: GR + 'Sóng dừng', icon: '🎸', title: 'Sóng dừng trên dây', desc: 'Dây đàn hồi gắn với máy rung: chỉ ở một số tần số mới có sóng dừng với các nút và bụng cố định',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, f: 20, show: false }, A = { t: 0 }, N = 151, X0 = -6, L = 12, CY = 6.5, VS = 24;
    wall(root); root.add(Lab.box(0.9, 1.4, 0.9, M(0xd9413a, 0.5), X0 - 0.5, CY, 0, 0.06)); const fx = Lab.box(0.4, 2.2, 0.8, M(0x8f98a8, 0.5), X0 + L + 0.2, CY, 0, 0.05), fr = Lab.box(0.06, 3.4, 0.06, M(0xdfe6f5, 0.4), X0 + L, CY, 0, 0.01); root.add(fx, fr);
    const ps = row(N, 0.06, 0xffd84a, root); noSh(root); ctx.label('Máy rung', V(X0 - 0.5, CY + 1.3, 0)); const lE = ctx.label('', V(X0 + L + 0.3, CY + 2.1, 0)), lb = ctx.label('', V(0, 9.4, 0), 'red'); lb.pri = 4;
    const res = () => S.f % 10 === (S.tab ? 5 : 0), nb = () => S.tab ? (S.f + 5) / 10 : S.f / 10;
    function paint() { const ok = res(), n = nb(), lam = VS / S.f * 100; fx.visible = !S.tab; fr.visible = !!S.tab; lE.el.textContent = S.tab ? 'Đầu tự do' : 'Đầu cố định';
      lead(hud, paint, S, tabs(S, ['Hai đầu cố định', 'Một đầu tự do']), S.tab ? 'l = (2n − 1)·λ/4' : 'l = n·λ/2',
        `Dây dài 1,2 m, tốc độ truyền sóng trên dây 24 m/s; máy rung dao động với tần số ${S.f} Hz. <b>Dự đoán: tần số nào thì trên dây xuất hiện các điểm đứng yên và các điểm dao động rất mạnh? Chiều dài dây liên hệ thế nào với bước sóng lúc đó?</b>`,
        (ok ? `Ở ${S.f} Hz có <b>sóng dừng</b>: sóng tới và sóng phản xạ giao thoa tạo ra các <b>nút</b> (đứng yên) và <b>bụng</b> (dao động mạnh nhất) cố định. Bước sóng λ = v/f = ${fm(lam, 0)} cm; trên dây có <b>${n} bụng</b>. ` : `Ở ${S.f} Hz <b>không có sóng dừng ổn định</b>, dây chỉ rung yếu. `) + (S.tab ? 'Một đầu cố định, một đầu tự do (đầu tự do là bụng): <b>l = (2n − 1)·λ/4</b>, tức f = 5, 15, 25, … Hz.' : 'Hai đầu cố định (hai đầu là nút): <b>l = n·λ/2</b>, tức f = 10, 20, 30, … Hz.') + ' Khoảng cách giữa hai nút (hoặc hai bụng) liên tiếp bằng <b>λ/2</b>.',
        [], sld(hS('Tần số máy rung', 5, 50, 5, S.f, x => { S.f = x; paint(); }, x => x + ' Hz'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Sóng dừng', GR + 'Sóng dừng');
    ui.p(P, '<b>Sóng dừng</b> là kết quả giao thoa của sóng tới và sóng phản xạ trên cùng một phương, có các nút và các bụng cố định trong không gian.');
    ui.eq(P, 'Hai đầu cố định: l = n·λ/2<br>Một đầu cố định, một đầu tự do: l = (2n − 1)·λ/4');
    ui.note(P, 'Dao động được quay chậm; biên độ được vẽ phóng to. Ứng dụng: dây đàn, ống sáo, đo tốc độ truyền sóng.');
    Lab.details(P, ANS, 'Hai đầu cố định: 10 Hz → 1 bụng; 20 Hz → 2 bụng; 30 Hz → 3 bụng …<br>Một đầu tự do: 5 Hz → 1 bụng; 15 Hz → 2 bụng; 25 Hz → 3 bụng …');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; const ok = res(), k = PI2 * S.f / VS / 10, am = ok ? 1.0 : 0.12, c = Math.cos(A.t * 5);
      ps.forEach((p, i) => { const x = i / (N - 1) * L; p.position.set(X0 + x, CY + am * Math.sin(k * x) * c, 0); });
      lb.el.textContent = ok ? 'Có sóng dừng: ' + nb() + ' bụng · λ = ' + fm(VS / S.f * 100, 0) + ' cm' : 'Không có sóng dừng ổn định ở ' + S.f + ' Hz'; } };
  },
});

/* ---------- Thực hành: đo tốc độ truyền âm ---------- */
Lab.register({
  id: 'do-toc-do-am', subject: SUB, group: GR + 'Thực hành: Đo tốc độ truyền âm', icon: '🔊', title: 'Đo tốc độ truyền âm', desc: 'Loa đặt ở miệng ống có pít-tông: dịch pít-tông tìm các vị trí âm to nhất, từ đó tính bước sóng và tốc độ truyền âm',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { f: 0, l: 30, show: false }, A = { t: 0 }, FR = [500, 680], X0 = -6, U = 0.15, CY = 6.4, VA = 340, N = 70;
    wall(root); const tb = Lab.cyl(0.85, 12.4, tm(0xbfe0ff, 0.14), X0 + 6.2, CY, 0, 28); tb.rotation.z = Math.PI / 2; const pi = Lab.cyl(0.8, 0.22, M(0x8f98a8, 0.5), 0, CY, 0, 28); pi.rotation.z = Math.PI / 2;
    root.add(tb, pi, Lab.box(0.9, 1.5, 1.2, M(0x2b3140, 0.5), X0 - 0.75, CY, 0, 0.08), Lab.cyl(0.5, 0.12, M(0xd9a05a, 0.5), X0 - 0.26, CY, 0, 20)); root.children[root.children.length - 1].rotation.z = Math.PI / 2;
    const rod = line(root, 0x8f98a8, 0.06), ps = row(N, 0.05, 0xffd84a, root), ps2 = row(N, 0.05, 0xffd84a, root), bar = Lab.box(0.7, 1, 0.7, M(0x3fb86a, 0.5), 7.6, 4, 0, 0.04); root.add(bar);
    for (let c = 0; c <= 80; c += 10) { const s = Lab.textSprite(c + '', { size: 0.26 }); s.position.set(X0 + c * U, CY - 1.45, 0); root.add(s, Lab.box(0.03, 0.2, 0.03, basic(0xffffff), X0 + c * U, CY - 1.05, 0, 0.005)); } noSh(root);
    ctx.label('Loa', V(X0 - 0.75, CY + 1.3, 0)); const lPi = ctx.label('Pít-tông', V()); ctx.label('cm', V(X0 + 12.75, CY - 1.45, 0)); const lBar = ctx.label('Độ to của âm', V(7.6, 3.5, 0)), lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const lam = () => VA / FR[S.f] * 100, lv = () => { const q = lam() / 4, k = Math.round((S.l / q - 1) / 2), d = S.l - (2 * Math.max(k, 0) + 1) * q; return 1 / (1 + (d / 2.2) ** 2); };
    function paint() { const lm = lam(), r = [1, 3, 5].map(k => k * lm / 4).filter(x => x <= 76);
      lead(hud, paint, S, FR.map((f, i) => [f + ' Hz', () => { S.f = i; }, S.f === i ? 'on' : '']), 'λ = 2·(l₂ − l₁)      v = λ·f',
        `Loa phát âm tần số ${FR[S.f]} Hz ở miệng ống. Kéo pít-tông để thay đổi chiều dài cột không khí l và nghe độ to của âm (cột xanh bên phải). <b>Dự đoán: có phải cột khí càng dài thì âm càng to? Từ các vị trí âm to nhất, tính tốc độ truyền âm thế nào?</b>`,
        `Âm chỉ to hẳn lên ở một số chiều dài nhất định: khi đó trong ống có <b>sóng dừng</b> (pít-tông là nút, miệng ống là bụng) và cột khí <b>cộng hưởng</b> với loa. Ở ${FR[S.f]} Hz các vị trí đó là l ≈ <b>${r.map(x => fm(x)).join(' cm; ')} cm</b>. Hai vị trí liên tiếp cách nhau nửa bước sóng: λ = 2·(l₂ − l₁) = ${fm(lm, 0)} cm → v = λ·f = ${fm(lm / 100, 2)} × ${FR[S.f]} = <b>${VA} m/s</b>.`,
        [], sld(hS('Chiều dài cột không khí l', 5, 76, 0.5, S.l, x => { S.l = x; paint(); }, x => fm(x) + ' cm'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Thực hành: Đo tốc độ truyền âm', GR + 'Thực hành: Đo tốc độ truyền âm');
    ui.p(P, 'Cột không khí trong ống một đầu kín, một đầu hở cộng hưởng khi l = λ/4, 3λ/4, 5λ/4, … Đo hai vị trí cộng hưởng liên tiếp sẽ không cần biết vị trí chính xác của bụng sóng ở miệng ống.');
    ui.eq(P, 'l₂ − l₁ = λ/2      v = λ·f = 2·(l₂ − l₁)·f');
    ui.note(P, 'Mô phỏng lấy tốc độ truyền âm trong không khí 340 m/s và bỏ qua phần hiệu chỉnh ở miệng ống. Các chấm vàng vẽ biên độ dao động của không khí dọc theo ống.');
    Lab.details(P, ANS, '500 Hz: λ = 68 cm, âm to nhất tại l ≈ 17 cm và 51 cm.<br>680 Hz: λ = 50 cm, âm to nhất tại l ≈ 12,5 cm; 37,5 cm; 62,5 cm.');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; const xp = X0 + S.l * U, q = lv(), k = PI2 / lam(), c = Math.cos(A.t * 6), hb = 0.3 + 3.6 * q;
      pi.position.x = xp + 0.11; lPi.anchor.set(xp + 0.11, CY + 1.35, 0); rod.put(V(xp + 0.2, CY, 0), V(X0 + 13.6, CY, 0)); bar.scale.y = hb; bar.position.y = 4 + hb / 2; bar.material.color.setHex(q > 0.8 ? 0x3fb86a : q > 0.3 ? 0xd9a93a : 0x8f98a8);
      ps.forEach((p, i) => { const s = (i + 0.5) / N * S.l, a = 0.62 * Math.sqrt(q) * Math.abs(Math.sin(k * (S.l - s))); p.position.set(X0 + s * U, CY + a * c, 0); ps2[i].position.set(X0 + s * U, CY - a * c, 0); });
      lb.el.textContent = 'l = ' + fm(S.l) + ' cm · ' + (q > 0.8 ? 'âm TO NHẤT (cộng hưởng)' : q > 0.3 ? 'âm khá to' : 'âm nhỏ'); } };
  },
});
})();
