/* Hóa 12 – Ester, lipid, xà phòng: cơ chế làm sạch của xà phòng; thí nghiệm điều chế ester và xà phòng */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', UP = V(0, 1, 0);
const tm = (col, op) => new T.MeshStandardMaterial({ color: col, roughness: 0.5, transparent: true, opacity: op, depthWrite: false });

/* ---------- Xà phòng làm sạch vết bẩn ---------- */
Lab.register({
  id: 'xa-phong-lam-sach', subject: 'hoa', group: 'Hóa 12 · Xà phòng và chất giặt rửa', icon: '🧼', title: 'Xà phòng làm sạch', desc: 'Đuôi kị nước cắm vào vết dầu mỡ, đầu ưa nước quay ra nước: vết bẩn bị kéo khỏi sợi vải',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { m: 1, go: false, show: false }, A = { t: 0 }, N = 30, R = 1.45;
    root.add(Lab.box(16, 0.5, 5, M(0xd8cbb0, 0.9), 0, 0.65, 0, 0.06), Lab.box(16, 6.4, 5, tm(0x6fb8f0, 0.1), 0, 4.1, 0, 0.2));
    for (let k = 0; k < 15; k++) root.add(Lab.box(0.12, 0.08, 5, M(0xbfae8c, 0.9), -7 + k, 0.92, 0, 0.02));
    const oil = new T.Mesh(new T.SphereGeometry(R, 32, 24), new T.MeshStandardMaterial({ color: 0xd9a02a, roughness: 0.3, transparent: true, opacity: 0.88 })); root.add(oil);
    const hm = M(0x2f7fe0, 0.4), tl = M(0xf2c84a, 0.5), hg = new T.SphereGeometry(0.2, 14, 10), tg = new T.CylinderGeometry(0.06, 0.06, 0.95, 6);
    const mk = () => { const g = new T.Group(), t = new T.Mesh(tg, tl); t.position.y = -0.6; g.add(new T.Mesh(hg, hm), t); return g; };
    const QF = new T.Quaternion().setFromAxisAngle(V(0, 0, 1), Math.PI / 2);
    const mol = Array.from({ length: N }, (_, k) => { const g = mk(), y = 1 - 2 * (k + 0.5) / N, r = Math.sqrt(1 - y * y), a = k * 2.399963; g.dir = V(r * Math.cos(a), y, r * Math.sin(a));
      g.f = V(-7 + ((k * 5.3) % 14), 2.8 + ((k * 3.7) % 4), -1.6 + ((k * 1.9) % 3.2)); g.ph = k * 1.7; g.qb = new T.Quaternion().setFromUnitVectors(UP, g.dir); g.qf = new T.Quaternion().setFromEuler(new T.Euler(k * 0.7, k * 1.3, k * 0.4));
      g.pp = V(-6.6 + ((k * 2.9) % 13.2), 1.08, -1.5 + ((k * 1.3) % 3)); root.add(g); return g; });
    const ca = Array.from({ length: 12 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.17, 12, 10), M(0x49b36a, 0.4)); m.f = V(-6.5 + ((k * 4.1) % 13), 2.6 + ((k * 2.3) % 4), -1.4 + ((k * 1.7) % 2.8)); m.to = mol[(k * 2 + 1) % N].pp; root.add(m); return m; });
    const lg = mk(); lg.position.set(-6.6, 6.6, 1.6); lg.scale.setScalar(1.9); root.add(lg);
    const lbH = ctx.label('Đầu ưa nước –COO⁻Na⁺', V(-4.6, 6.7, 1.6)), lbT = ctx.label('Đuôi kị nước (gốc hydrocarbon dài)', V(-4.2, 5.2, 1.6)), lbO = ctx.label('Vết dầu mỡ', V(2.4, 1.4, 0)), lbR = ctx.label('', V(3.2, 6.2, 0), 'red'); lbR.pri = 4;
    const tA = V(), tB = V();
    const TXT = [
      ['Chỉ có nước', 'Vết dầu mỡ bám trên sợi vải, ngâm trong nước sạch. <b>Dự đoán: vò, khuấy trong nước thì vết bẩn có trôi đi không? Vì sao?</b>', 'Dầu mỡ <b>không tan trong nước</b> (phân tử không phân cực, nước phân cực) nên vết bẩn vẫn bám trên vải dù vò mạnh.'],
      ['Nước xà phòng', 'Hòa xà phòng (muối sodium của acid béo, ví dụ C₁₇H₃₅COONa) vào nước rồi giặt. <b>Dự đoán: phần nào của phân tử xà phòng cắm vào vết dầu, phần nào quay ra nước?</b>', '<b>Đuôi kị nước</b> (gốc hydrocarbon dài) thâm nhập vào vết dầu mỡ, <b>đầu ưa nước</b> (–COO⁻Na⁺) quay ra ngoài. Xà phòng làm giảm sức căng bề mặt; khi vò, vết dầu bị chia nhỏ, được các phân tử xà phòng bao quanh thành hạt mang điện cùng dấu, phân tán vào nước và bị rửa trôi.'],
      ['Nước cứng', 'Giặt bằng xà phòng trong nước cứng (chứa nhiều ion Ca²⁺, Mg²⁺ – chấm xanh lá). <b>Dự đoán: xà phòng còn làm sạch tốt không?</b>', 'Xà phòng tạo <b>kết tủa với Ca²⁺, Mg²⁺</b>: 2RCOONa + Ca²⁺ → (RCOO)₂Ca↓ + 2Na⁺. Kết tủa bám lên vải, xà phòng mất tác dụng. <b>Chất giặt rửa tổng hợp</b> (ví dụ sodium alkylbenzenesulfonate) ít bị ảnh hưởng vì muối calcium của chúng tan được.'],
    ];
    function paint() {
      const t = TXT[S.m]; lbH.on = lbT.on = S.m > 0; lg.visible = S.m > 0;
      lead(hud, paint, S, TXT.map((x, i) => [x[0], () => { S.m = i; S.go = false; A.t = 0; S.show = false; }, S.m === i ? 'on' : '']), 'Vì sao xà phòng giặt sạch được dầu mỡ?', t[1], t[2], [[S.go ? '↺ Làm lại' : '🌀 Giặt (vò, khuấy)', () => { S.go = !S.go; A.t = 0; }, 'pri']]);
    }
    ctx.view([0, 5, 24], [0, 2.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Cơ chế làm sạch của xà phòng', 'Hóa 12 · Xà phòng và chất giặt rửa');
    ui.p(P, 'Phân tử xà phòng gồm hai phần: <b>đầu ưa nước</b> (nhóm –COO⁻Na⁺, chấm xanh) và <b>đuôi kị nước</b> (gốc hydrocarbon dài, que vàng).');
    ui.eq(P, 'C₁₇H₃₅COONa  →  C₁₇H₃₅COO⁻  +  Na⁺');
    ui.note(P, 'Kích thước phân tử được phóng đại rất nhiều so với vết dầu; thực tế một vết dầu nhỏ được bao bởi vô số phân tử xà phòng.');
    Lab.details(P, ANS, 'Chỉ có nước: vết bẩn không trôi.<br>Nước xà phòng: đuôi kị nước cắm vào dầu, đầu ưa nước hướng ra nước → vết dầu tách khỏi vải, phân tán trong nước.<br>Nước cứng: tạo kết tủa calcium, magnesium của acid béo → giảm tác dụng giặt rửa, hại vải.<br>Ưu điểm của xà phòng: dễ bị vi sinh vật phân hủy; nhược điểm: không dùng tốt với nước cứng.');
    paint();
    return { hudOnly: true, update(dt, time) {
      if (S.go) A.t += dt; const t = A.t, a = S.m && S.go ? smooth(clamp(t / 3)) : 0, l = S.m === 1 ? smooth(clamp((t - 3.6) / 3.2)) : 0, dr = S.m === 1 ? clamp((t - 7) / 6) : 0;
      const sy = lerp(0.5, 1, l), sx = lerp(1.15, 0.92, l), shake = S.go && l < 1 ? 0.06 * Math.sin(time * 9) : 0;
      const cx = lerp(0, 3.6, dr * dr) + shake, cy = lerp(0.9 + R * 0.5, 4.3, l) + (l > 0 ? 0.12 * Math.sin(time * 1.5) : 0);
      oil.position.set(cx, cy, 0); oil.scale.set(sx, sy, sx); lbO.anchor.set(cx + 2.2, cy - 0.3, 0);
      mol.forEach((g, k) => { g.visible = S.m > 0; if (!g.visible) return; tA.copy(g.f); tA.x += 0.4 * Math.sin(time * 0.6 + g.ph); tA.y += 0.3 * Math.cos(time * 0.5 + g.ph);
        const low = g.dir.y < -0.15; let w, q = g.qb;
        if (S.m === 1) { w = low ? smooth(clamp((l - 0.3) / 0.5)) : smooth(clamp(a * 1.6 - (k % 7) * 0.08)); tB.set(cx + g.dir.x * (R * sx + 0.2), cy + g.dir.y * (R * sy + 0.2), g.dir.z * (R * sx + 0.2)); }
        else if (!low && k % 5 === 0) { w = a; tB.set(cx + g.dir.x * (R * sx + 0.2), cy + g.dir.y * (R * sy + 0.2), g.dir.z * (R * sx + 0.2)); }
        else { w = smooth(clamp(a * 1.5 - (k % 6) * 0.08)); tB.copy(g.pp); q = QF; }
        g.position.lerpVectors(tA, tB, w); g.quaternion.copy(g.qf).slerp(q, w); });
      ca.forEach((m, k) => { m.visible = S.m === 2; if (!m.visible) return; tA.copy(m.f); tA.x += 0.3 * Math.sin(time * 0.7 + k); tB.copy(m.to); tB.y += 0.12; m.position.lerpVectors(tA, tB, smooth(clamp(a * 1.5 - (k % 6) * 0.08))); });
      lbR.el.textContent = !S.go ? 'Vết dầu mỡ bám trên sợi vải' : S.m === 0 ? 'Dầu mỡ không tan trong nước: vết bẩn vẫn bám' : S.m === 2 ? (a < 1 ? 'Xà phòng gặp ion Ca²⁺, Mg²⁺…' : 'Kết tủa bám lên vải, vết bẩn vẫn còn') : l <= 0 ? 'Đuôi kị nước cắm vào vết dầu' : l < 1 ? 'Vết dầu bị kéo khỏi sợi vải' : 'Hạt dầu được bao kín, trôi theo nước';
    } };
  },
});

/* ---------- Điều chế ester và xà phòng ---------- */
Lab.register({
  id: 'dieu-che-ester-xa-phong', subject: 'hoa', group: 'Hóa 12 · Ester – Lipid', icon: '⚗️', title: 'Điều chế ester, xà phòng', desc: 'Hai thí nghiệm: điều chế ethyl acetate bằng phản ứng ester hóa; xà phòng hóa chất béo',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, st: 0, show: false }, A = { t: 0, q: -1 }, BY = 2.7;
    const G = [new T.Group(), new T.Group()]; root.add(...G, Lab.box(19, 0.3, 6.5, M(0x39456b, 0.8), -0.8, 0.15, 0, 0.04));
    G[1].add(Lab.cyl(0.7, 1.0, M(0x8f98a8, 0.5), 0, 0.8, 0, 20), Lab.box(5, 0.14, 3.2, M(0x2b3350, 0.6), 0, BY - 0.1, 0, 0.03));
    [[-2.3, -1.4], [2.3, -1.4], [-2.3, 1.4], [2.3, 1.4]].forEach(p => G[1].add(Lab.cyl(0.07, BY - 0.3, M(0x2b3350, 0.6), p[0], (BY - 0.3) / 2 + 0.3, p[1], 8)));
    const flame = new T.Mesh(new T.ConeGeometry(0.4, 1.1, 14), new T.MeshBasicMaterial({ color: 0xff8a1a, transparent: true, opacity: 0.85 })); flame.position.y = 1.85; G[1].add(flame);
    // tab 0: ester – bộ chưng cất (bình cầu có nhánh, nhiệt kế, ống sinh hàn, bình hứng)
    const RG = new T.Group(); RG.position.y = 0.3; G[0].add(RG); const rig = Lab.distillRig(RG, 0xf2f2e6);
    const est = new Lab.Liquid(rig.rec.profile, 0xf2d64a, 0.85); rig.rec.add(est.mesh);
    const lbC = ctx.label('Ống sinh hàn', V(rig.M.x + 0.4, rig.M.y + 1.6, 0)), lbI = ctx.label('Nước lạnh vào', V(rig.pin.x + 1.7, rig.pin.y - 0.6, 0), 'blue'), lbO = ctx.label('Nước ra', V(rig.pout.x, rig.pout.y + 1.6, 0), 'blue');
    // tab 1: xà phòng
    const bk = Lab.beaker(2.0, 3.0); bk.position.y = BY; const L = c => { const l = new Lab.Liquid(bk.profile, c[0], c[1]); bk.add(l.mesh); return l; };
    const naoh = L([0xcfe6ff, 0.5]), oilL = L([0xe9b83a, 0.85]), cream = L([0xf3e9c8, 0.95]), brine = L([0xd8e8f4, 0.5]), soap = L([0xffffff, 0.98]);
    const rod = new T.Group(); rod.position.set(0, BY + 0.2, 0); const rr = Lab.cyl(0.08, 4.8, Lab.mat.glass(0.6), 0.5, 2.3, 0, 10); rr.rotation.z = -0.22; rod.add(rr); G[1].add(bk, rod);
    const F = new T.Group(), FX = 4.9; F.add(Lab.box(3, 2.4, 3, M(0x8a6a4a, 0.8), FX, 1.5, 0, 0.05));
    const rc = Lab.beaker(1.3, 2.2); rc.position.set(FX, BY, 0); const fil = new Lab.Liquid(rc.profile, 0xd8e8f4, 0.3); rc.add(fil.mesh);
    const cone = (r1, r2, h, mat, y) => { const m = new T.Mesh(new T.CylinderGeometry(r1, r2, h, 28, 1, true), mat); m.position.set(FX, y, 0); return m; };
    const pm = M(0xfafafa, 0.9); pm.side = T.DoubleSide; const gm = Lab.mat.glass(0.5); gm.side = T.DoubleSide;
    const cake = new T.Mesh(new T.SphereGeometry(1.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M(0xfff1c2, 0.8)); cake.position.set(FX, BY + 3.93, 0);
    const fdrop = new T.Mesh(new T.SphereGeometry(0.08, 8, 6), new T.MeshBasicMaterial({ color: 0xcfeaff })); 
    F.add(rc, cone(1.5, 0.14, 1.5, gm, BY + 3.25), cone(1.3, 0.1, 1.3, pm, BY + 3.3), Lab.cyl(0.13, 1.0, gm, FX, BY + 2.05, 0, 10), cake, fdrop); G[1].add(F);
    const bub = Array.from({ length: 14 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.07, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); m.ph = (k * 0.618) % 1; m.a = k * 2.4; G[1].add(m); return m; });
    const lbR = ctx.label('', V(-2.6, 9.6, 0), 'red'), lbL = ctx.label('', V(3.6, 5.6, 0)); lbR.pri = 4;
    const TAB = [
      { n: 'Điều chế ester', tt: 'Điều chế ethyl acetate', q: 'Cho ethanol, acetic acid và H₂SO₄ đặc vào bình cầu có nhánh, lắp nhiệt kế và ống sinh hàn, cho nước lạnh chảy qua ống sinh hàn rồi đun nóng. Chất lỏng thu được ở bình hứng được thêm dung dịch NaCl bão hòa. <b>Dự đoán: ống sinh hàn, H₂SO₄ đặc và NaCl bão hòa dùng để làm gì? Sau khi thêm NaCl sẽ thấy gì ở bình hứng?</b>',
        c: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (H₂SO₄ đặc, t°). Phản ứng <b>thuận nghịch</b>; H₂SO₄ đặc vừa xúc tác vừa hút nước. Ester sôi ở nhiệt độ thấp (khoảng 77 °C) nên bay hơi, gặp lạnh trong <b>ống sinh hàn</b> thì ngưng tụ và chảy xuống bình hứng; lấy ester ra khỏi hỗn hợp cũng làm cân bằng chuyển dịch theo chiều tạo ester. Chất lỏng thu được còn lẫn ethanol, acid; thêm <b>NaCl bão hòa</b> làm giảm độ tan của ester nên <b>ester tách lớp, nổi lên trên</b>.',
        b: ['🧪 Cho hóa chất vào bình cầu', '💧 Mở nước qua ống sinh hàn', '🔥 Đun nóng', '🧂 Thêm NaCl bão hòa vào bình hứng', '↺ Làm lại'],
        s: ['Bình cầu có nhánh, nhiệt kế, ống sinh hàn, bình hứng', 'Ethanol, acetic acid và H₂SO₄ đặc trong bình cầu', 'Nước lạnh vào ở đầu thấp, ra ở đầu cao', 'Hơi ngưng tụ trong ống sinh hàn, chảy xuống bình hứng', 'Thêm NaCl bão hòa: ester tách lớp, nổi lên trên'], l: ['', '', '', '', 'Lớp ester (ethyl acetate)'], a: [0, 0, 0, 0, [rig.E.x + 2.6, 2.1]] },
      { n: 'Điều chế xà phòng', tt: 'Xà phòng hóa chất béo', q: 'Cho dầu ăn (hoặc mỡ) và dung dịch NaOH 40% vào cốc, đun sôi nhẹ và khuấy liên tục 8 – 10 phút, thỉnh thoảng thêm nước cất; khi hỗn hợp đã đồng nhất mới thêm dung dịch NaCl bão hòa nóng, để nguội rồi lọc. <b>Dự đoán: hỗn hợp thay đổi thế nào qua từng bước? Chất rắn nổi lên là gì? Nước lọc còn chứa chất nào?</b>',
        c: 'Ban đầu dầu nổi trên dung dịch NaOH (không tan). Đun và khuấy: hỗn hợp dần <b>đồng nhất</b> vì chất béo bị thủy phân: (RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃ (t°). Thêm NaCl bão hòa: <b>xà phòng (RCOONa) tách ra, nổi lên</b> thành lớp chất rắn màu trắng vì ít tan trong dung dịch muối và nhẹ hơn; glycerol nằm lại trong dung dịch phía dưới. <b>Lọc</b> lấy chất rắn trên giấy lọc, ép khô thu được xà phòng; nước lọc chứa glycerol, NaCl và NaOH dư. Phản ứng xà phòng hóa là phản ứng <b>một chiều</b>.',
        b: ['🧪 Cho dầu ăn và dung dịch NaOH 40%', '🔥 Đun nhẹ, khuấy liên tục', '🧂 Thêm NaCl bão hòa, để nguội', '⏬ Lọc lấy chất rắn', '↺ Làm lại'],
        s: ['Cốc thủy tinh rỗng', 'Hai lớp: dầu nổi trên dung dịch NaOH', 'Đun sôi nhẹ, khuấy đều: hỗn hợp đồng nhất dần', 'Thêm NaCl: xà phòng tách ra, nổi lên trên', 'Lọc: xà phòng nằm lại trên giấy lọc'], l: ['', 'Dầu ăn', '', 'Xà phòng (RCOONa)', 'Xà phòng'], a: [0, [3.4, BY + 1.4], 0, [3.4, BY + 2.3], [7.2, BY + 4.5]] },
    ];
    function levels() {
      const p = S.st >= 2 ? clamp(A.t / 5) : 0, vis = (l, on, a, b) => { l.mesh.visible = on; if (on) l.set(a, b); };
      if (S.tab === 1) { const mixed = S.st === 2 && p > 0.45;
        vis(naoh, S.st === 1 || (S.st === 2 && !mixed), 0.06, 1.0); vis(oilL, S.st === 1 || (S.st === 2 && !mixed), 1.0, 1.7 - (S.st === 2 ? 0.4 * p : 0)); vis(cream, mixed, 0.06, 1.7);
        const f = S.st === 4 ? smooth(p) : 0, bl = lerp(1.9, 0.1, f);
        vis(brine, S.st === 3 || (S.st === 4 && f < 0.98), 0.06, bl); vis(soap, S.st === 3 || (S.st === 4 && f < 0.95), bl, bl + (S.st === 3 ? 0.15 + 0.6 * smooth(p) : 0.75 * (1 - f)));
        F.visible = S.st === 4; vis(fil, f > 0.03, 0.06, 0.06 + 1.5 * f); cake.visible = f > 0.05; cake.scale.set(1, Math.max(0.05, 0.6 * f), 1); }
    }
    function paint() {
      const t = TAB[S.tab]; G.forEach((g, k) => g.visible = k === S.tab); A.q = -1; levels(); lbC.on = !S.tab; lbI.on = lbO.on = !S.tab && S.st >= 2; lbR.anchor.set(S.tab ? -2.6 : 3.4, S.tab ? 9.6 : 9.9, 0);
      lead(hud, paint, S, TAB.map((x, i) => [x.n, () => { S.tab = i; S.st = 0; A.t = 0; S.show = false; cam(); }, S.tab === i ? 'on' : '']), t.tt, t.q, t.c, [[t.b[S.st], () => { S.st = (S.st + 1) % t.b.length; A.t = 0; }, 'pri']]);
    }
    function cam() { if (S.tab) ctx.view([0, 6.6, 28], [0, 4.3, 0], { min: 6, max: 55 }); else ctx.view([-0.8, 8, 35], [-0.8, 3.4, 0], { min: 6, max: 80 }); }
    cam();
    ui.title(P, 'Điều chế ester và xà phòng', 'Hóa 12 · Ester – Lipid');
    ui.p(P, 'Bấm lần lượt từng bước của thí nghiệm. Trước mỗi bước, cho học sinh <b>dự đoán hiện tượng</b>.');
    ui.eq(P, 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O');
    ui.eq(P, '(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃');
    ui.note(P, 'Thời gian đã được rút ngắn. An toàn: H₂SO₄ đặc và NaOH 40% gây bỏng nặng, phải đeo kính, găng tay; ethanol và ester dễ cháy nên bình hứng phải đặt xa ngọn lửa.');
    Lab.details(P, ANS, '<b>Ester:</b> ống sinh hàn làm lạnh để hơi ester ngưng tụ; nước lạnh vào ở đầu thấp, ra ở đầu cao. Sau khi thêm NaCl bão hòa vào bình hứng, lớp ester không màu, mùi thơm nổi lên trên. Vai trò H₂SO₄ đặc: xúc tác và hút nước. Tăng hiệu suất: dùng dư một chất đầu, chưng cất lấy ester ra khỏi hỗn hợp.<br><b>Xà phòng:</b> thêm nước cất trong lúc đun để giữ thể tích hỗn hợp không đổi (nếu cạn, phản ứng thủy phân không xảy ra tốt). NaCl bão hòa làm giảm độ tan của xà phòng và tăng khối lượng riêng của dung dịch nên xà phòng nổi lên. Lọc lấy xà phòng; nước lọc chứa glycerol: hòa tan được Cu(OH)₂ tạo dung dịch xanh lam.');
    paint();
    return { hudOnly: true, update(dt, time) {
      A.t += dt; const heat = S.st === 2, q = S.st >= 2 ? Math.round(clamp(A.t / 5) * 12) : 0; if (q !== A.q) { A.q = q; levels(); }
      flame.visible = heat; flame.scale.y = 1 + 0.15 * Math.sin(time * 17);
      bub.forEach(m => { m.visible = heat; if (!heat) return; const f = (time * 0.6 + m.ph) % 1, r = S.tab ? 1.5 : 1.7; m.position.set(r * Math.cos(m.a) * (0.3 + 0.6 * m.ph), BY + 0.2 + f * (S.tab ? 1.4 : 1.9), r * Math.sin(m.a) * (0.3 + 0.6 * m.ph)); });
      rod.rotation.y = heat && S.tab ? time * 4 : 0.6;
      if (!S.tab) { const st = S.st, t3 = st === 3 ? A.t : 0, got = st === 4 ? 1 : st === 3 ? clamp((t3 - 4) / 8) : 0, p4 = st === 4 ? clamp(A.t / 4) : 0, base = 0.04 + got + 0.5 * smooth(p4);
        rig.set({ lvl: st === 0 ? 0 : st === 1 ? 1.9 * smooth(clamp(A.t / 2)) : 1.9 - 0.7 * got, water: st < 2 ? 0 : st === 2 ? clamp(A.t / 3) : 1, heat: st === 3, boil: st === 3 && t3 > 3, run: st === 3 && t3 > 4 && got < 1, temp: st === 3 ? 25 + 52 * smooth(clamp(t3 / 3.5)) : st === 4 ? 77 - 45 * smooth(p4) : 25, dropTo: 0.1 + got }, dt, time);
        rig.rl.mesh.visible = got > 0; if (got > 0) rig.rl.set(0.04, base); est.mesh.visible = p4 > 0.2; if (p4 > 0.2) est.set(base, base + 0.5 * smooth(clamp((p4 - 0.2) / 0.7))); }
      const fl = S.tab === 1 && S.st === 4 && A.t < 5; fdrop.visible = fl; fdrop.position.set(FX, BY + 1.6 - 1.2 * ((time * 1.6) % 1), 0);
      const t = TAB[S.tab]; lbR.el.textContent = t.s[S.st]; lbL.on = !!t.l[S.st] && (S.st < 3 || A.t > 1.5); lbL.el.textContent = t.l[S.st]; const an = t.a[S.st]; if (an) lbL.anchor.set(an[0], an[1], 0);
    } };
  },
});
})();
