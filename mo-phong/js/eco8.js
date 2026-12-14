/* KHTN 8 – Sinh học: cân bằng sinh thái (cỏ – thỏ – cáo), cơ chế hô hấp và trao đổi khí ở phế nang */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', tc = new T.Color();

/* ---------- Cân bằng sinh thái ---------- */
Lab.register({
  id: 'can-bang-sinh-thai', subject: 'khtn', group: 'KHTN 8 · Hệ sinh thái', icon: '🐇', title: 'Cân bằng sinh thái', desc: 'Đồng cỏ có cỏ, thỏ, cáo: các loài khống chế lẫn nhau',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const E0 = { G: 44.4, R: 27.8, F: 11.5 }, S = { show: false, run: true }, A = { G: E0.G, R: E0.R, F: E0.F, yr: 0, acc: 0, hist: [], note: '' };
    root.add(Lab.cyl(10.5, 0.3, M(0x7fae5a, 0.95), 0, 0.15, 0, 64), Lab.cyl(10.9, 0.2, M(0x6b4a2a, 0.9), 0, 0.1, 0, 64));
    const gg = new T.ConeGeometry(0.16, 0.7, 5), gm = M(0x3f9a3a, 0.9), grass = [];
    for (let k = 0; k < 120; k++) { const a = k * 2.399, r = 9.6 * Math.sqrt((k + 0.5) / 120), g = new T.Group(); for (let j = 0; j < 3; j++) { const m = new T.Mesh(gg, gm); m.position.set((j - 1) * 0.16, 0.35, (j % 2) * 0.12); m.rotation.z = (j - 1) * -0.25; g.add(m); } g.position.set(r * Math.cos(a), 0.3, r * Math.sin(a)); g.s = 0; root.add(g); grass.push(g); }
    const mkRab = () => { const g = new T.Group(), w = M(0xf4f1ea, 0.8); const b = new T.Mesh(new T.SphereGeometry(0.34, 14, 10), w); b.scale.set(1.3, 1, 1); b.position.y = 0.34; const hd = new T.Mesh(new T.SphereGeometry(0.22, 12, 8), w); hd.position.set(0.42, 0.6, 0); g.add(b, hd, Lab.box(0.07, 0.42, 0.1, w, 0.4, 0.95, 0.09, 0.03), Lab.box(0.07, 0.42, 0.1, w, 0.4, 0.95, -0.09, 0.03)); return g; };
    const mkFox = () => { const g = new T.Group(), o = M(0xe07a2a, 0.8), wt = M(0xf7f2ea, 0.8); const b = new T.Mesh(new T.SphereGeometry(0.42, 14, 10), o); b.scale.set(1.9, 0.9, 0.85); b.position.y = 0.62; const hd = new T.Mesh(new T.ConeGeometry(0.3, 0.7, 10), o); hd.rotation.z = -Math.PI / 2; hd.position.set(1.0, 0.82, 0); const tl = new T.Mesh(new T.ConeGeometry(0.22, 1.0, 10), o); tl.rotation.z = Math.PI / 2 - 0.4; tl.position.set(-1.15, 0.85, 0); const tp = new T.Mesh(new T.SphereGeometry(0.13, 8, 6), wt); tp.position.set(-1.62, 1.05, 0); g.add(b, hd, tl, tp, Lab.box(0.06, 0.2, 0.12, o, 0.82, 1.14, 0.13, 0.02), Lab.box(0.06, 0.2, 0.12, o, 0.82, 1.14, -0.13, 0.02)); for (const x of [-0.5, 0.5]) for (const z of [-0.2, 0.2]) g.add(Lab.cyl(0.07, 0.4, o, x, 0.2, z, 6)); return g; };
    const herd = (n, mk, rad) => Array.from({ length: n }, (_, k) => { const g = mk(); g.cx = (((k * 0.618) % 1) - 0.5) * 2 * rad; g.cz = (((k * 0.377) % 1) - 0.5) * 2 * rad; g.r = 0.8 + (k % 4) * 0.5; g.sp = (0.35 + (k % 5) * 0.09) * (k % 2 ? 1 : -1); g.ph = k * 1.7; g.s = 0; root.add(g); return g; });
    const rabs = herd(46, mkRab, 6.6), foxes = herd(14, mkFox, 5.4);
    const cv = h('canvas', { width: 640, height: 150, style: 'display:block;width:100%;max-width:640px;height:150px;margin-top:6px;border-radius:8px;background:#f4f6fb' }), g2 = cv.getContext('2d');
    function reset() { A.G = E0.G; A.R = E0.R; A.F = E0.F; A.yr = 0; A.hist = []; A.note = ''; S.run = true; }
    function paint() {
      lead(hud, paint, S, [], 'Đồng cỏ: cỏ → thỏ → cáo',
        'Số lượng ba loài đang ổn định. <b>Dự đoán: nếu bắt hết cáo, số thỏ và lượng cỏ sẽ thay đổi thế nào? Nếu chỉ gặp một đợt hạn hán thì sao?</b>',
        'Mất cáo, thỏ tăng nhanh rồi ăn gần hết cỏ: cân bằng bị <b>phá vỡ</b>. Trong quần xã, số lượng mỗi loài bị các loài khác <b>khống chế</b> (khống chế sinh học) nên chỉ dao động quanh một mức ổn định, gọi là <b>cân bằng sinh thái</b>. Tác động vừa phải (hạn hán, thêm thỏ) thì hệ <b>tự điều chỉnh</b> trở lại; mất hẳn một loài thì không tự phục hồi được.',
        [['🦊 Bắt hết cáo', () => { A.F = 0; A.note = 'Đã bắt hết cáo'; }, 'pri'], ['☀️ Hạn hán', () => { A.G *= 0.3; A.note = 'Hạn hán: cỏ chết 70%'; }], ['🐇 Thả thêm 25 thỏ', () => { A.R += 25; A.note = 'Thả thêm 25 thỏ'; }], [S.run ? '⏸ Dừng' : '▶ Chạy', () => S.run = !S.run], ['↺ Làm lại', reset]], cv);
    }
    function draw() {
      const W = 640, H = 150, hs = A.hist, n = 160; g2.clearRect(0, 0, W, H); g2.strokeStyle = '#d5dbe8'; g2.lineWidth = 1; g2.beginPath(); for (let y = 30; y < H; y += 30) { g2.moveTo(0, y); g2.lineTo(W, y); } g2.stroke();
      [['G', '#2f9a3a', 'Cỏ'], ['R', '#7a8496', 'Thỏ'], ['F', '#e07a2a', 'Cáo']].forEach((s, j) => {
        g2.strokeStyle = s[1]; g2.lineWidth = 3; g2.beginPath(); hs.forEach((p, k) => { const x = k / (n - 1) * (W - 150), y = H - 8 - Math.min(p[s[0]], 100) / 100 * (H - 16); k ? g2.lineTo(x, y) : g2.moveTo(x, y); }); g2.stroke();
        g2.fillStyle = s[1]; g2.font = 'bold 17px system-ui,sans-serif'; g2.fillText(s[2] + ': ' + Math.round(A[s[0]]), W - 138, 30 + j * 26);
      });
      g2.fillStyle = '#5a6478'; g2.font = '14px system-ui,sans-serif'; g2.fillText('Năm thứ ' + Math.floor(A.yr), W - 138, 112); if (A.note) g2.fillText(A.note, W - 138, 134, 134);
    }
    ctx.view([0, 11, 23], [0, -3.5, 0], { min: 6, max: 60 });
    ui.title(P, 'Cân bằng sinh thái', 'KHTN 8 · Hệ sinh thái');
    ui.p(P, 'Chuỗi thức ăn <b>cỏ → thỏ → cáo</b>. Đồ thị trong khung phía dưới ghi lại số lượng từng loài theo thời gian. Bấm các nút để tác động vào quần xã rồi quan sát.');
    ui.note(P, 'Số liệu sinh ra từ một mô hình toán đơn giản, chỉ để thấy xu hướng; cỏ tính theo đơn vị quy ước (tối đa 100).');
    Lab.details(P, ANS, '<b>Bắt hết cáo:</b> thỏ tăng từ khoảng 28 lên trên 45, cỏ giảm từ 44 xuống khoảng 10 rồi dừng ở mức nghèo nàn.<br><b>Hạn hán:</b> cỏ giảm → thỏ thiếu thức ăn giảm → cáo giảm; sau đó cỏ mọc lại và cả ba dần trở về mức cũ.<br><b>Thả thêm thỏ:</b> cỏ giảm, cáo tăng nhờ nhiều mồi, thỏ bị ăn nhiều hơn nên giảm trở lại.<br><b>Liên hệ:</b> bảo vệ động vật ăn thịt đầu chuỗi, không thả sinh vật ngoại lai, không khai thác quá mức.');
    paint();
    return { hudOnly: true, update(dt, time) {
      if (S.run) {
        const ds = Math.min(dt, 0.05) * 1.2; for (let k = 0; k < 4; k++) { const d = ds / 4, G = A.G, R = A.R, F = A.F; A.G = Math.max(G + d * (G * (1 - G / 100) - 0.02 * G * R), 0.5); A.R = Math.max(R + d * R * (0.01 * G - 0.1 - 0.03 * F), 0); A.F = Math.max(F + d * F * (0.009 * R - 0.25), 0); }
        A.yr += ds; A.acc += ds; if (A.acc > 0.25) { A.acc = 0; A.hist.push({ G: A.G, R: A.R, F: A.F }); if (A.hist.length > 160) A.hist.shift(); }
      }
      draw();
      const ng = A.G / 100 * 120, nr = A.R / 70 * 46, nf = A.F / 22 * 14;
      grass.forEach((g, k) => { g.s += clamp((k < ng ? 1 : 0) - g.s, -dt * 2, dt * 2); g.visible = g.s > 0.02; g.scale.setScalar(g.s); });
      const mv = (arr, n, hop) => arr.forEach((g, k) => { g.s += clamp((k < n ? 1 : 0) - g.s, -dt * 2, dt * 2); g.visible = g.s > 0.02; g.scale.setScalar(g.s); const a = time * g.sp * (S.run ? 1 : 0) + g.ph; g.position.set(g.cx + g.r * Math.cos(a), 0.3 + (hop && S.run ? Math.abs(Math.sin(time * 6 + g.ph)) * 0.22 : 0), g.cz + g.r * Math.sin(a)); g.rotation.y = -a - Math.sign(g.sp) * Math.PI / 2; });
      mv(rabs, nr, true); mv(foxes, nf, false);
    } };
  },
});

/* ---------- Cơ chế hô hấp ---------- */
Lab.register({
  id: 'co-che-ho-hap', subject: 'khtn', group: 'KHTN 8 · Hệ hô hấp', icon: '🫁', title: 'Hít vào, thở ra', desc: 'Cử động của lồng ngực, cơ hoành; trao đổi khí ở phế nang',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, G = [new T.Group(), new T.Group()]; root.add(G[0], G[1]);
    const S = { tab: 0, tg: 0, auto: false, run: true, show: false }, A = { k: 0, v: 0 };
    /* 0: lồng ngực */
    const lm = new T.MeshStandardMaterial({ color: 0xf2a0a8, roughness: 0.6, transparent: true, opacity: 0.92 }), lungs = [-1, 1].map(s => { const m = new T.Mesh(new T.SphereGeometry(1, 28, 20), lm); m.sx = s; G[0].add(m); return m; });
    const pipe = M(0xdfe6f2, 0.5); G[0].add(Lab.cyl(0.32, 2.2, pipe, 0, 7.0, 0, 16), Lab.tube([V(0, 5.95, 0), V(-0.5, 5.5, 0), V(-1.2, 5.1, 0)], 0.2, pipe, 12), Lab.tube([V(0, 5.95, 0), V(0.5, 5.5, 0), V(1.2, 5.1, 0)], 0.2, pipe, 12));
    const rm = M(0xf1ede2, 0.6), ribs = [0, 1, 2, 3, 4, 5].map(k => { const m = new T.Mesh(new T.TorusGeometry(3.05 - Math.abs(k - 2) * 0.16, 0.1, 8, 48), rm); m.rotation.x = Math.PI / 2; m.y0 = 2.5 + k * 0.72; G[0].add(m); return m; });
    const dia = new T.Mesh(Lab.lathe([[0.001, 1.25], [1.1, 1.12], [2.1, 0.68], [2.75, 0.2], [2.95, 0]], 48), new T.MeshStandardMaterial({ color: 0xb5482f, roughness: 0.7, side: T.DoubleSide })); G[0].add(dia);
    G[0].add(Lab.cyl(0.26, 5.6, rm, 0, 4.2, -1.9, 12));
    const air = Array.from({ length: 12 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.1, 8, 6), new T.MeshBasicMaterial({ color: 0x5ab0ff })); m.ph = k / 12; G[0].add(m); return m; });
    const lbC = ctx.label('', V(0, 9.2, 0), 'red'), lbD = ctx.label('Cơ hoành', V(3.6, 1.4, 0)), lbR = ctx.label('Xương sườn', V(-4, 4.4, 0)), lbL = ctx.label('Phổi', V(-1.6, 4.2, 1.2)); lbC.pri = 4;
    /* 1: phế nang – mao mạch */
    G[1].add(new T.Mesh(new T.SphereGeometry(2.3, 40, 28), new T.MeshStandardMaterial({ color: 0xf7c4c8, roughness: 0.5, transparent: true, opacity: 0.4, depthWrite: false })));
    G[1].children[0].position.set(0, 4.3, 0); G[1].add(Lab.cyl(0.7, 1.8, new T.MeshStandardMaterial({ color: 0xf7c4c8, roughness: 0.5, transparent: true, opacity: 0.4, depthWrite: false }), 0, 7.2, 0, 24));
    const cap = Lab.tube([V(-6, 0.9, 0), V(-3, 1.35, 0), V(0, 1.5, 0), V(3, 1.35, 0), V(6, 0.9, 0)], 0.55, new T.MeshStandardMaterial({ color: 0xe57a7a, roughness: 0.5, transparent: true, opacity: 0.35, depthWrite: false }), 40); G[1].add(cap);
    const rbc = Array.from({ length: 9 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.34, 16, 10), new T.MeshStandardMaterial({ color: 0x7a1220, roughness: 0.5 })); m.scale.set(1, 0.45, 1); m.ph = k / 9; G[1].add(m); return m; });
    const o2 = Array.from({ length: 8 }, (_, k) => { const s = Lab.ionSprite('O₂', '#2f7de0', 0.36); s.ph = k / 8; s.x0 = ((k * 0.618) % 1 - 0.5) * 2.2; G[1].add(s); return s; });
    const co2 = Array.from({ length: 6 }, (_, k) => { const s = Lab.ionSprite('CO₂', '#6b7280', 0.4); s.ph = k / 6; s.x0 = ((k * 0.377) % 1 - 0.5) * 2; G[1].add(s); return s; });
    const lbA = ctx.label('Phế nang', V(-2.9, 5.6, 0)), lbK = ctx.label('Mao mạch máu', V(-5.4, 2.2, 0)), lbB1 = ctx.label('Máu đỏ thẫm (nghèo O₂)', V(-4.6, 0.1, 0), 'red'), lbB2 = ctx.label('Máu đỏ tươi (giàu O₂)', V(4.6, 0.1, 0), 'red');
    const view = () => S.tab ? ctx.view([0, 4.5, 20], [0, 2.4, 0], { min: 5, max: 45 }) : ctx.view([0, 5, 20], [0, 3.2, 0], { min: 5, max: 45 });
    function paint() {
      const chips = ['Cử động hô hấp', 'Trao đổi khí ở phế nang'].map((n, k) => [n, () => { if (S.tab !== k) { S.tab = k; S.show = false; view(); } }, k === S.tab ? 'on' : '']);
      if (S.tab === 0) lead(hud, paint, S, chips, 'Lồng ngực, phổi và cơ hoành',
        'Đặt tay lên ngực và bụng rồi hít thật sâu. <b>Dự đoán: khi hít vào, xương sườn nâng lên hay hạ xuống? Cơ hoành nâng lên hay hạ xuống? Vì sao không khí tràn vào phổi?</b>',
        '<b>Hít vào:</b> cơ liên sườn ngoài co nâng xương sườn lên, cơ hoành co và <b>hạ xuống</b> → thể tích lồng ngực <b>tăng</b>, phổi nở ra, không khí tràn vào. <b>Thở ra:</b> các cơ dãn, xương sườn hạ xuống, cơ hoành <b>nâng lên</b> → thể tích lồng ngực giảm, không khí bị đẩy ra ngoài.',
        [['⬇ Hít vào', () => { S.auto = false; S.tg = 1; }, 'pri'], ['⬆ Thở ra', () => { S.auto = false; S.tg = 0; }], [S.auto ? '⏸ Dừng thở tự động' : '🔁 Thở tự động', () => S.auto = !S.auto]]);
      else lead(hud, paint, S, chips, 'Một phế nang và mao mạch bao quanh',
        'Máu từ tim đến phổi có màu đỏ thẫm. <b>Dự đoán: khí nào đi từ phế nang vào máu, khí nào đi theo chiều ngược lại? Vì sao các khí tự di chuyển được?</b>',
        'O₂ <b>khuếch tán</b> từ phế nang (nồng độ cao) vào máu (nồng độ thấp); CO₂ khuếch tán từ máu vào phế nang rồi theo khí thở ra ngoài. Máu đỏ thẫm trở thành <b>máu đỏ tươi</b> giàu O₂ về tim, đi nuôi cơ thể.',
        [[S.run ? '⏸ Dừng' : '▶ Chạy', () => S.run = !S.run, 'pri']]);
    }
    ui.title(P, 'Hô hấp ở người', 'KHTN 8 · Hệ hô hấp');
    ui.p(P, '<b>Cử động hô hấp:</b> quan sát xương sườn, cơ hoành và phổi khi hít vào, thở ra. <b>Trao đổi khí ở phế nang:</b> theo dõi O₂ và CO₂ đi qua thành phế nang và thành mao mạch.');
    ui.note(P, 'Hình đã được đơn giản hóa: lồng ngực chỉ vẽ sáu vòng sườn, phế nang được phóng to rất nhiều lần.');
    Lab.details(P, ANS, '<b>Một cử động hô hấp</b> = một lần hít vào + một lần thở ra. Người trưởng thành lúc nghỉ thở khoảng 12–20 lần mỗi phút.<br><b>Thành phần khí</b> (gần đúng): hít vào O₂ 21%, CO₂ 0,03%; thở ra O₂ khoảng 16%, CO₂ khoảng 4%.<br><b>Vì sao trao đổi khí hiệu quả:</b> phổi có rất nhiều phế nang (diện tích lớn), thành phế nang và mao mạch rất mỏng, mạng mao mạch dày đặc.<br><b>Liên hệ:</b> khói thuốc lá, bụi mịn làm tổn thương phế nang; tập thở sâu giúp tăng lượng khí trao đổi.');
    view(); paint();
    return { hudOnly: true, update(dt, time) {
      G.forEach((g, k) => g.visible = k === S.tab);
      lbC.on = lbD.on = lbR.on = lbL.on = S.tab === 0; lbA.on = lbK.on = lbB1.on = lbB2.on = S.tab === 1;
      if (S.tab === 0) {
        if (S.auto) S.tg = Math.sin(time * 1.3) > 0 ? 1 : 0;
        const pk = A.k; A.k += clamp(S.tg - A.k, -dt * 0.55, dt * 0.55); A.v = (A.k - pk) / Math.max(dt, 1e-4); const k = smooth(A.k);
        lungs.forEach(m => { m.scale.set(lerp(1.12, 1.36, k), lerp(1.75, 2.1, k), lerp(0.95, 1.12, k)); m.position.set(m.sx * lerp(1.42, 1.6, k), lerp(4.15, 3.9, k), 0); });
        ribs.forEach(m => { const s = lerp(0.9, 1.04, k); m.scale.set(s, lerp(0.62, 0.72, k), 1); m.position.y = m.y0 + lerp(-0.12, 0.2, k); m.rotation.y = 0; m.rotation.x = Math.PI / 2 + lerp(0.2, 0.06, k); });
        dia.scale.set(lerp(0.9, 1.04, k), lerp(1.25, 0.45, k), lerp(0.62, 0.72, k)); dia.position.y = lerp(1.55, 1.2, k);
        const mov = Math.abs(A.v) > 0.02, dir = A.v > 0 ? 1 : -1;
        air.forEach(m => { m.visible = mov; const f = (time * 0.9 + m.ph) % 1, g = dir > 0 ? f : 1 - f; m.position.set(Math.sin(m.ph * 40) * 0.12, lerp(8.6, 5.9, g), Math.cos(m.ph * 31) * 0.12); m.material.color.set(dir > 0 ? 0x5ab0ff : 0x9aa3b5); });
        lbC.el.textContent = !mov ? (A.k > 0.5 ? 'Phổi đầy khí' : 'Phổi đã thở ra') : dir > 0 ? 'Thể tích lồng ngực tăng → không khí vào' : 'Thể tích lồng ngực giảm → không khí ra';
        lbD.anchor = V(3.6, dia.position.y + 0.2, 0);
      } else {
        const tt = S.run ? time : A.tt || 0; A.tt = tt;
        rbc.forEach(m => { const f = (tt * 0.09 + m.ph) % 1, p = cap.curve.getPoint(f); m.position.set(p.x, p.y + 0.12 * Math.sin(f * 30 + m.ph * 9), 0.1 * Math.cos(m.ph * 20)); m.material.color.set(0x7a1220).lerp(tc.set(0xe0252f), smooth(clamp((f - 0.38) / 0.24))); });
        o2.forEach(s => { const f = (tt * 0.13 + s.ph) % 1; if (f < 0.3) s.position.set(s.x0 * 0.5, lerp(8, 4.6, f / 0.3), 0.4); else if (f < 0.6) { const q = smooth((f - 0.3) / 0.3); s.position.set(lerp(s.x0 * 0.5, s.x0 * 0.6 + 0.3, q), lerp(4.6, 1.5, q), 0.4); } else { const p = cap.curve.getPoint(lerp(0.5 + s.x0 * 0.05, 1, (f - 0.6) / 0.4)); s.position.set(p.x, p.y, 0.4); } });
        co2.forEach(s => { const f = (tt * 0.11 + s.ph) % 1; if (f < 0.4) { const p = cap.curve.getPoint(lerp(0, 0.45 + s.x0 * 0.04, f / 0.4)); s.position.set(p.x, p.y - 0.1, -0.3); } else if (f < 0.7) { const q = smooth((f - 0.4) / 0.3); s.position.set(lerp(-0.6 + s.x0 * 0.5, s.x0 * 0.4, q), lerp(1.4, 4.4, q), -0.3); } else s.position.set(s.x0 * 0.4 * (1 - (f - 0.7) / 0.3), lerp(4.4, 8.2, (f - 0.7) / 0.3), -0.3); });
      }
    } };
  },
});
})();
