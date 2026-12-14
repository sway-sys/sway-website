/* KHTN 8 – Hóa học: phản ứng hóa học, định luật bảo toàn khối lượng, thang pH và chất chỉ thị */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', fm = (x, n = 1) => x.toFixed(n).replace('.', ',');
const flameM = (col, op) => new T.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: T.AdditiveBlending });
const flameG = (r, hh) => Lab.lathe([[0.001, 0], [0.55 * r, 0.04 * hh], [0.9 * r, 0.16 * hh], [r, 0.3 * hh], [0.82 * r, 0.5 * hh], [0.5 * r, 0.72 * hh], [0.2 * r, 0.9 * hh], [0.001, hh]], 20);
const tc = new T.Color(), tc2 = new T.Color(), UP = V(0, 1, 0);

/* ---------- Phản ứng hóa học ---------- */
Lab.register({
  id: 'phan-ung-hoa-hoc', subject: 'khtn', group: 'KHTN 8 · Phản ứng hóa học', icon: '🧲', title: 'Phản ứng hóa học', desc: 'Sắt và lưu huỳnh: trộn lẫn hay tạo chất mới; mô hình hạt 2H₂ + O₂ → 2H₂O',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, G = [new T.Group(), new T.Group()]; root.add(G[0], G[1]);
    const S = { tab: 0, mag: false, heat: false, go: false, show: false }, A = { h: 0, r: 0, my: 5.6 };
    /* 0: sắt + lưu huỳnh trên đĩa sứ */
    G[0].add(Lab.cyl(2.3, 0.14, M(0xf1efe8, 0.5), 0, 1.5, 0, 48), Lab.cyl(0.9, 0.6, M(0x8f98a8, 0.5), 0, 0.3, 0, 24));
    for (let k = 0; k < 3; k++) G[0].add(Lab.cyl(0.06, 1.5, Lab.mat.metal(0x8f98a8, 0.3), 2.1 * Math.cos(k * 2.094 + 0.5), 0.75, 2.1 * Math.sin(k * 2.094 + 0.5), 8));
    const fl = new T.Group(); fl.add(new T.Mesh(flameG(0.5, 1.5), flameM(0xff8a1a, 0.7)), new T.Mesh(flameG(0.26, 0.9), flameM(0x6fa8ff, 0.8))); fl.position.y = 0.6; G[0].add(fl);
    const pg = new T.SphereGeometry(0.11, 10, 8), parts = [];
    for (let k = 0; k < 110; k++) {
      const fe = k % 2 === 0, a = k * 2.399, rr = 1.75 * Math.sqrt((k + 0.5) / 110), m = new T.Mesh(pg, new T.MeshStandardMaterial({ color: fe ? 0x7d8590 : 0xf2d21b, roughness: 0.6, metalness: fe ? 0.5 : 0, emissive: 0xff4a1a, emissiveIntensity: 0 }));
      m.fe = fe; m.home = V(rr * Math.cos(a), 1.68 + (k % 3) * 0.07, rr * Math.sin(a)); m.up = V(-1.9 + 3.8 * ((k * 0.618) % 1), -0.12 - (k % 4) * 0.05, ((k * 0.377) % 1 - 0.5) * 0.7); m.k = 0; m.position.copy(m.home); G[0].add(m); parts.push(m);
    }
    const mag = new T.Group(); mag.add(Lab.box(2.1, 0.7, 1, M(0xd0342c, 0.5), -1.05, 0.35, 0, 0.04), Lab.box(2.1, 0.7, 1, M(0x2f62c9, 0.5), 1.05, 0.35, 0, 0.04)); G[0].add(mag);
    { const n = Lab.textSprite('N', { size: 0.5 }), s = Lab.textSprite('S', { size: 0.5 }); n.position.set(-1.05, 0.35, 0.56); s.position.set(1.05, 0.35, 0.56); mag.add(n, s); }
    const lb0 = ctx.label('', V(0, 1.7, 2.6), 'red'); lb0.pri = 4; const lbMg = ctx.label('Nam châm', V(2.9, 6, 0));
    /* 1: mô hình hạt 2H₂ + O₂ → 2H₂O */
    const K = [
      [[-4.9, 4.6], [-4.1, 4.6], [-4.9, 2.2], [-4.1, 2.2], [3.4, 3.4], [4.6, 3.4]],
      [[-1.9, 4.7], [1.9, 4.7], [-1.9, 2.1], [1.9, 2.1], [-0.95, 3.4], [0.95, 3.4]],
      [[-3.5, 4.2], [3.5, 4.2], [-3.5, 2.6], [3.5, 2.6], [-2.9, 3.4], [2.9, 3.4]],
    ];
    const atoms = K[0].map((p, k) => { const m = new T.Mesh(new T.SphereGeometry(k < 4 ? 0.36 : 0.56, 28, 20), new T.MeshStandardMaterial({ color: k < 4 ? 0xf4f6fb : 0xe0453a, roughness: 0.35 })); m.castShadow = true; G[1].add(m); return m; });
    const bm = Lab.mat.metal(0xc3cad6, 0.4), mkB = (a, b, pro) => { const m = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 1, 10), bm); m.a = a; m.b = b; m.pro = pro; G[1].add(m); return m; };
    const bonds = [mkB(0, 1, 0), mkB(2, 3, 0), mkB(4, 5, 0), mkB(4, 0, 1), mkB(4, 2, 1), mkB(5, 1, 1), mkB(5, 3, 1)];
    const lbH = ctx.label('2 phân tử H₂', V(-4.5, 5.6, 0)), lbO = ctx.label('1 phân tử O₂', V(4, 4.6, 0)), lbW = ctx.label('2 phân tử H₂O', V(0, 5.6, 0));
    const view = () => S.tab ? ctx.view([0, 4, 18], [0, 2.6, 0], { min: 5, max: 40 }) : ctx.view([0, 7, 13], [0, 2.6, 0], { min: 4, max: 40 });
    function reset() { S.mag = S.heat = S.go = false; A.h = A.r = 0; parts.forEach(p => p.k = 0); }
    function paint() {
      const chips = ['Sắt và lưu huỳnh', 'Mô hình hạt'].map((n, k) => [n, () => { if (S.tab !== k) { S.tab = k; S.show = false; reset(); view(); } }, k === S.tab ? 'on' : '']);
      if (S.tab === 0) lead(hud, paint, S, chips, 'Bột sắt trộn với bột lưu huỳnh',
        'Thử hỗn hợp bằng nam châm. Sau đó đun nóng hỗn hợp rồi thử lại. <b>Dự đoán: trước khi đun, nam châm hút được gì? Sau khi đun thì sao?</b>',
        'Trước khi đun: sắt vẫn bị nam châm hút. Sắt và lưu huỳnh chỉ <b>trộn lẫn</b>, mỗi chất vẫn giữ tính chất của mình. Sau khi đun: thu được chất rắn màu xám đen <b>không bị nam châm hút</b>, đó là <b>chất mới</b>. Quá trình biến đổi chất này thành chất khác gọi là <b>phản ứng hóa học</b>: Sắt + Lưu huỳnh → Iron(II) sulfide.',
        [[S.mag ? '↩ Đưa nam châm ra xa' : '🧲 Đưa nam châm lại gần', () => S.mag = !S.mag, 'pri'], !S.heat && ['🔥 Đun nóng hỗn hợp', () => { S.heat = true; S.mag = false; }], ['↺ Làm lại', reset]]);
      else lead(hud, paint, S, chips, 'Hydrogen tác dụng với oxygen',
        'Quả cầu trắng là nguyên tử H, quả cầu đỏ là nguyên tử O. <b>Dự đoán: trong phản ứng, cái gì thay đổi, cái gì giữ nguyên? Đếm số nguyên tử mỗi loại trước và sau phản ứng.</b>',
        '<b>Liên kết giữa các nguyên tử thay đổi</b>, làm cho phân tử này biến đổi thành phân tử khác. <b>Số nguyên tử mỗi nguyên tố giữ nguyên</b> (4 H và 2 O). Sơ đồ: Hydrogen + Oxygen → Nước.',
        [[S.go ? '↺ Làm lại' : '▶ Cho phản ứng xảy ra', () => { S.go = !S.go; A.r = 0; }, 'pri']]);
    }
    ui.title(P, 'Phản ứng hóa học', 'KHTN 8 · Phản ứng hóa học');
    ui.p(P, '<b>Sắt và lưu huỳnh:</b> dùng nam châm để nhận ra chất trước và sau khi đun nóng. <b>Mô hình hạt:</b> theo dõi các nguyên tử trong phản ứng giữa hydrogen và oxygen.');
    ui.note(P, 'Mô hình hạt được phóng to và làm chậm rất nhiều lần so với thực tế.');
    Lab.details(P, ANS, '<b>Dấu hiệu có chất mới:</b> đổi màu, hết từ tính; ngoài ra còn có thể là tạo khí, tạo kết tủa, tỏa nhiệt, phát sáng.<br><b>Chất tham gia:</b> sắt, lưu huỳnh. <b>Sản phẩm:</b> iron(II) sulfide.<br><b>Mô hình hạt:</b> trước 2 phân tử H₂ + 1 phân tử O₂; sau 2 phân tử H₂O; mỗi bên đều có 4 H và 2 O.');
    view(); paint();
    return { hudOnly: true, update(dt, time) {
      G.forEach((g, k) => g.visible = k === S.tab);
      lb0.on = lbMg.on = S.tab === 0; lbH.on = lbO.on = S.tab === 1 && A.r < 0.25; lbW.on = S.tab === 1 && A.r > 0.92;
      if (S.tab === 0) {
        if (S.heat) A.h = clamp(A.h + dt / 5); const done = A.h > 0.5, hk = smooth(A.h);
        A.my += clamp((S.mag ? 3.1 : 5.6) - A.my, -dt * 3, dt * 3); mag.position.y = A.my; lbMg.anchor = V(2.9, A.my + 0.5, 0);
        fl.visible = S.heat && A.h < 1; fl.scale.y = 1 + 0.1 * Math.sin(time * 17);
        const near = A.my < 3.3 && !done;
        parts.forEach((p, k) => {
          p.k = clamp(p.k + (near && p.fe ? dt * (1.4 + (k % 5) * 0.3) : -dt * 3)); const q = smooth(p.k);
          p.position.set(lerp(p.home.x, p.up.x, q), lerp(p.home.y, A.my + p.up.y, q), lerp(p.home.z, p.up.z, q));
          p.material.color.set(p.fe ? 0x7d8590 : 0xf2d21b).lerp(tc.set(0x34302d), hk); p.material.metalness = p.fe ? 0.5 * (1 - hk) : 0; p.material.emissiveIntensity = Math.sin(Math.PI * A.h) * 1.4;
        });
        lb0.el.textContent = A.h >= 1 ? 'Chất rắn xám đen sau khi đun' : S.heat ? 'Hỗn hợp nóng đỏ…' : 'Bột sắt (xám) + bột lưu huỳnh (vàng)';
      } else {
        if (S.go) A.r = clamp(A.r + dt / 7);
        const r = A.r, a = r < 0.5 ? 0 : 1, q = smooth(r < 0.5 ? r * 2 : (r - 0.5) * 2);
        atoms.forEach((m, k) => m.position.set(lerp(K[a][k][0], K[a + 1][k][0], q), lerp(K[a][k][1], K[a + 1][k][1], q) + (r > 0 && r < 1 ? 0.05 * Math.sin(time * 9 + k) : 0), 0));
        bonds.forEach(b => {
          const p1 = atoms[b.a].position, p2 = atoms[b.b].position, d = p1.distanceTo(p2); b.visible = b.pro ? r > 0.8 : r < 0.36;
          b.position.copy(p1).add(p2).multiplyScalar(0.5); b.scale.y = d; b.quaternion.setFromUnitVectors(UP, tc2 && V(p2.x - p1.x, p2.y - p1.y, 0).normalize());
        });
      }
    } };
  },
});

/* ---------- Định luật bảo toàn khối lượng ---------- */
Lab.register({
  id: 'bao-toan-khoi-luong', subject: 'khtn', group: 'KHTN 8 · Định luật bảo toàn khối lượng', icon: '⚖️', title: 'Bảo toàn khối lượng', desc: 'Cân trước và sau phản ứng: bình kín, bình hở, bình bịt bóng bay',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const EX = [
      { n: 'BaCl₂ + Na₂SO₄', tt: 'Hai dung dịch không màu', m0: 186.4, dm: 0, liq: 0xd8ecff, tube: 0xcfe6ff, gas: 0,
        q: 'Bình tam giác chứa dung dịch sodium sulfate, ống nghiệm nhỏ bên trong chứa dung dịch barium chloride. Ghi số chỉ của cân rồi nghiêng bình cho hai dung dịch trộn vào nhau. <b>Dự đoán: sau phản ứng, số chỉ của cân tăng, giảm hay không đổi?</b>',
        c: 'Xuất hiện chất rắn màu trắng (barium sulfate): đã có phản ứng hóa học. Số chỉ của cân <b>không đổi</b>. Trong một phản ứng hóa học, <b>tổng khối lượng các chất sản phẩm bằng tổng khối lượng các chất tham gia phản ứng</b>.' },
      { n: 'Giấm + baking soda, bình hở', tt: 'Phản ứng sinh ra chất khí, bình để hở', m0: 152.0, dm: -1.1, liq: 0xf3e6a8, tube: 0xffffff, gas: 1,
        q: 'Bình chứa giấm ăn, ống nghiệm nhỏ chứa bột baking soda. Bình <b>không đậy nắp</b>. <b>Dự đoán: sau phản ứng, số chỉ của cân thay đổi thế nào? Điều đó có trái với định luật bảo toàn khối lượng không?</b>',
        c: 'Số chỉ của cân <b>giảm</b> vì khí carbon dioxide sinh ra đã <b>bay ra khỏi bình</b>, cân không còn cân được phần khí đó. Định luật vẫn đúng: khối lượng các chất tham gia = khối lượng các chất còn lại trong bình + khối lượng khí đã thoát ra.' },
      { n: 'Giấm + baking soda, bịt bóng bay', tt: 'Cùng phản ứng, miệng bình bịt bóng bay', m0: 153.5, dm: 0, liq: 0xf3e6a8, tube: 0xffffff, gas: 2,
        q: 'Lần này miệng bình được bịt kín bằng một quả bóng bay. <b>Dự đoán: quả bóng sẽ ra sao? Số chỉ của cân có giảm như lần trước không?</b>',
        c: 'Khí carbon dioxide làm quả bóng <b>phồng lên</b> nhưng không thoát ra ngoài, nên số chỉ của cân <b>không đổi</b>. Muốn kiểm chứng định luật bảo toàn khối lượng phải cân <b>đủ tất cả</b> các chất, kể cả chất khí.' },
    ];
    const S = { e: 0, mix: false, show: false }, A = { t: 0 };
    root.add(Lab.box(5.4, 0.6, 4.4, M(0x2b3350, 0.6), 0, 0.3, 0, 0.06), Lab.cyl(2.2, 0.12, Lab.mat.metal(0xc3cad6, 0.3), 0, 0.68, 0, 48), Lab.box(2.4, 0.4, 0.1, M(0x10202a, 0.4), 0, 0.3, 2.2, 0.02));
    const fg = new T.Group(); fg.position.y = 0.74; root.add(fg);
    const prof = [[0, 0], [1.7, 0], [1.8, 0.15], [0.5, 3.2], [0.5, 4.4]], fv = Lab.vessel(prof); fg.add(fv);
    const liq = new Lab.Liquid(prof, 0xd8ecff, 0.6); fg.add(liq.mesh);
    const tb = new T.Group(); tb.position.set(-0.8, 0.12, 0); tb.rotation.z = -0.42; fg.add(tb); tb.add(Lab.vessel([[0, 0], [0.2, 0], [0.22, 0.1], [0.22, 2.5]], { rim: false }));
    const tcM = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, transparent: true, opacity: 0.85 }), tcn = new T.Mesh(new T.CylinderGeometry(0.17, 0.17, 1.1, 14), tcM); tb.add(tcn);
    const sg = new T.SphereGeometry(0.07, 8, 6), pre = [], bub = [], pm = M(0xffffff, 0.8), bM = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 });
    for (let k = 0; k < 44; k++) { const m = new T.Mesh(sg, pm); m.a = k * 2.399; m.rr = 1.35 * Math.sqrt((k + 0.5) / 44); m.ph = (k * 0.618) % 1; fg.add(m); pre.push(m); }
    for (let k = 0; k < 30; k++) { const m = new T.Mesh(sg, bM); m.a = k * 2.399; m.rr = 1.1 * Math.sqrt((k + 0.5) / 30); m.ph = (k * 0.618) % 1; m.sp = 0.5 + (k % 5) * 0.12; fg.add(m); bub.push(m); }
    const puff = []; for (let k = 0; k < 9; k++) { const m = new T.Mesh(new T.SphereGeometry(0.22, 12, 8), new T.MeshBasicMaterial({ color: 0xdfe8f4, transparent: true, opacity: 0.4, depthWrite: false })); m.ph = k / 9; fg.add(m); puff.push(m); }
    const bal = new T.Mesh(new T.SphereGeometry(1, 28, 20), new T.MeshStandardMaterial({ color: 0xe0453a, roughness: 0.35 })), neck = Lab.cyl(0.53, 0.5, M(0xe0453a, 0.4), 0, 4.2, 0, 24); fg.add(bal, neck);
    const lbM = ctx.label('', V(3.9, 1.3, 1.2), 'red'), lbG = ctx.label('', V(2.4, 6.6, 0)); lbM.pri = 4; ctx.label('Cân điện tử', V(-3.6, 0.9, 0));
    function reset() { S.mix = false; A.t = 0; }
    function paint() {
      const e = EX[S.e];
      lead(hud, paint, S, EX.map((x, k) => [x.n, () => { if (S.e !== k) { S.e = k; S.show = false; reset(); } }, k === S.e ? 'on' : '']), e.tt, e.q, e.c,
        [[S.mix ? '↺ Làm lại' : '⚗️ Nghiêng bình để trộn', () => { S.mix = !S.mix; A.t = 0; }, 'pri']]);
    }
    ctx.view([0, 6, 21], [0, 1.6, 0], { min: 5, max: 50 });
    ui.title(P, 'Định luật bảo toàn khối lượng', 'KHTN 8 · Định luật bảo toàn khối lượng');
    ui.p(P, 'Ba thí nghiệm trên cùng một chiếc cân. Học sinh <b>ghi số chỉ của cân trước phản ứng</b>, dự đoán, rồi mới trộn hai chất.');
    ui.eq(P, 'm(chất tham gia) = m(sản phẩm)');
    ui.note(P, 'Số chỉ của cân là số minh họa. Trong lúc cầm bình lên để nghiêng, cân tạm thời không hiển thị.');
    Lab.details(P, ANS, '<b>TN1:</b> Barium chloride + Sodium sulfate → Barium sulfate + Sodium chloride; 186,4 g trước và sau.<br><b>TN2:</b> bình hở, khối lượng giảm khoảng 1,1 g, đúng bằng khối lượng khí CO₂ đã thoát ra.<br><b>TN3:</b> bịt bóng bay, 153,5 g trước và sau. (Thực tế cân chính xác có thể chỉ giảm rất ít do không khí đẩy quả bóng lên; lớp 8 bỏ qua.)<br><b>Vận dụng:</b> đốt 2,4 g magnesium thu được 4,0 g magnesium oxide → đã có 1,6 g oxygen tham gia phản ứng.');
    paint();
    return { hudOnly: true, update(dt, time) {
      const e = EX[S.e]; if (S.mix) A.t += dt; const t = A.t;
      const lift = smooth(clamp(t / 0.8)) * (1 - smooth(clamp((t - 2.4) / 0.8))), pk = smooth(clamp((t - 0.7) / 1.4)), r = clamp((t - 1.6) / (e.gas ? 8 : 2.6)), act = e.gas > 0 && r > 0 && r < 1;
      fg.position.y = 0.74 + lift * 1.1; fg.rotation.z = lift * (0.5 + 0.07 * Math.sin(time * 13));
      tcM.color.set(e.tube); tcM.opacity = e.gas ? 1 : 0.6; tcn.scale.y = Math.max(1 - pk, 0.001); tcn.position.y = 0.06 + 0.55 * (1 - pk); tcn.visible = pk < 0.99;
      liq.set(0.05, 1.1 + 0.12 * pk); liq.mesh.material.color.set(e.liq).lerp(tc.set(0xf6f6f2), e.gas ? 0 : smooth(r)); liq.mesh.material.opacity = e.gas ? 0.6 : lerp(0.6, 0.92, smooth(r));
      pre.forEach(m => { m.visible = !e.gas && r > 0.05; const q = smooth(clamp(r * 1.6 - m.ph * 0.6)); m.position.set(m.rr * Math.cos(m.a), lerp(0.3 + m.ph * 0.7, 0.1 + m.ph * 0.12, q), m.rr * Math.sin(m.a)); m.scale.setScalar(clamp(r * 4)); });
      bub.forEach(m => { m.visible = act; const f = (time * m.sp + m.ph) % 1; m.position.set(m.rr * Math.cos(m.a) * (1 - 0.3 * f), 0.1 + f * 1.1, m.rr * Math.sin(m.a) * (1 - 0.3 * f)); });
      puff.forEach(m => { m.visible = act && e.gas === 1 && lift < 0.05; const f = (time * 0.35 + m.ph) % 1; m.position.set(Math.sin(m.ph * 20 + f * 3) * 0.5 * f, 4.5 + f * 2.6, Math.cos(m.ph * 13) * 0.4 * f); m.scale.setScalar(0.6 + f * 1.4); m.material.opacity = 0.42 * (1 - f); });
      const bs = lerp(0.3, 1.5, smooth(r)); bal.visible = neck.visible = e.gas === 2; bal.scale.set(bs, bs * (r < 0.15 ? 1.5 : 1.12), bs); bal.position.y = 4.4 + bs * (r < 0.15 ? 1.5 : 1.12) * 0.92;
      lbM.el.textContent = lift > 0.03 ? '— g' : fm(e.m0 + e.dm * r) + ' g';
      lbG.on = e.gas > 0 && r > 0.1 && lift < 0.05; lbG.el.textContent = e.gas === 1 ? 'Khí CO₂ bay ra ngoài' : 'Khí CO₂ bị giữ lại trong bóng'; lbG.anchor = V(e.gas === 1 ? 2.4 : 2.8, e.gas === 1 ? 6.8 : 6.2, 0);
    } };
  },
});

/* ---------- Thang pH và chất chỉ thị ---------- */
Lab.register({
  id: 'thang-ph', subject: 'khtn', group: 'KHTN 8 · Acid – Base – pH', icon: '🌈', title: 'Thang pH', desc: 'Thử các dung dịch quen thuộc bằng giấy pH, quỳ tím, phenolphthalein',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const PHC = [0xe5231b, 0xee3d23, 0xf26724, 0xf9a11b, 0xf6c611, 0xe4dc15, 0xb3d335, 0x4db748, 0x33a68b, 0x2d8fc5, 0x3f6bb3, 0x4c4fa1, 0x5a3a94, 0x6a2c8a, 0x45206f];
    const SOL = [['HCl loãng', 1, 0xe4f0fa], ['Nước chanh', 2, 0xf4ec9a], ['Giấm ăn', 3, 0xf6edc8], ['Nước cất', 7, 0xe4f0fa], ['Nước muối ăn', 7, 0xe4f0fa], ['Nước xà phòng', 10, 0xe9eef0], ['Nước vôi trong', 12, 0xe4f0fa], ['NaOH loãng', 13, 0xe4f0fa]];
    const IND = [
      ['Giấy pH', 'Giấy chỉ thị pH', 'Nhúng giấy pH vào từng dung dịch rồi so màu với <b>thang màu</b> đặt phía trước. <b>Dự đoán: dung dịch nào có pH nhỏ hơn 7, bằng 7, lớn hơn 7?</b>',
        'HCl loãng 1 · nước chanh 2 · giấm ăn 3 · nước cất 7 · nước muối ăn 7 · nước xà phòng 10 · nước vôi trong 12 · NaOH loãng 13. <b>pH &lt; 7: môi trường acid</b> (pH càng nhỏ, tính acid càng mạnh); <b>pH = 7: trung tính</b>; <b>pH &gt; 7: môi trường base</b> (pH càng lớn, tính base càng mạnh).'],
      ['Quỳ tím', 'Giấy quỳ tím', 'Nhúng giấy quỳ tím vào từng dung dịch. <b>Dự đoán: mẩu giấy nào hóa đỏ, mẩu nào hóa xanh, mẩu nào giữ nguyên màu tím?</b>',
        'Dung dịch <b>acid</b> làm quỳ tím hóa <b>đỏ</b>; dung dịch <b>base</b> làm quỳ tím hóa <b>xanh</b>. Nước cất và nước muối ăn (trung tính) không làm đổi màu quỳ tím.'],
      ['Phenolphthalein', 'Dung dịch phenolphthalein', 'Nhỏ vài giọt phenolphthalein (không màu) vào từng cốc. <b>Dự đoán: cốc nào đổi màu? Dùng phenolphthalein có phân biệt được acid với nước cất không?</b>',
        'Phenolphthalein chuyển <b>hồng</b> trong dung dịch <b>base</b>, vẫn <b>không màu</b> trong môi trường acid và trung tính. Vì vậy nó chỉ nhận ra base, không phân biệt được acid với nước cất.'],
    ];
    const S = { ind: 0, on: false, show: false }, A = { t: 0 }, X = k => -8.4 + k * 2.4;
    root.add(Lab.box(21.5, 0.3, 6.6, M(0xe9edf4, 0.7), 0, 0.15, 0.6, 0.05));
    const cups = SOL.map((s, k) => {
      const b = Lab.beaker(0.9, 2.1); b.position.set(X(k), 0.3, 0); root.add(b); const lq = new Lab.Liquid(b.profile, s[2], 0.6); lq.set(0.05, 1.35); b.add(lq.mesh);
      const sm = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), tm = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), st = new T.Group(); st.add(Lab.box(0.34, 1.3, 0.04, sm, 0, 1.35, 0, 0.01), Lab.box(0.34, 0.7, 0.04, tm, 0, 0.35, 0, 0.01)); st.position.x = X(k); root.add(st);
      const dr = new T.Mesh(new T.SphereGeometry(0.09, 10, 8), Lab.mat.liquid(0xffffff, 0.9)); dr.scale.y = 1.4; root.add(dr);
      return { s, lq, st, sm, tm, dr, lb: ctx.label(s[0], V(X(k), 4.9, 0)) };
    });
    const sc = new T.Group(); root.add(sc);
    PHC.forEach((c, k) => { sc.add(Lab.box(1.18, 0.12, 1.0, M(c, 0.6), -8.4 + k * 1.2, 0.36, 2.8, 0.02)); const t = Lab.textSprite(String(k), { size: 0.42 }); t.position.set(-8.4 + k * 1.2, 0.75, 2.8); sc.add(t); });
    const lbS = ctx.label('Thang màu pH', V(10.2, 0.6, 2.8));
    const drop = new T.Group(); drop.add(Lab.cyl(0.1, 1.4, Lab.mat.glass(0.5), 0, 0.9, 0, 10), Lab.cyl(0.2, 0.5, M(0x8a2a2a, 0.5), 0, 1.85, 0, 12), Lab.cyl(0.04, 0.3, Lab.mat.glass(0.5), 0, 0.1, 0, 8)); root.add(drop);
    function paint() {
      const d = IND[S.ind];
      lead(hud, paint, S, IND.map((x, k) => [x[0], () => { if (S.ind !== k) { S.ind = k; S.show = S.on = false; A.t = 0; } }, k === S.ind ? 'on' : '']), d[1], d[2], d[3],
        [[S.on ? '↺ Làm lại' : S.ind === 2 ? '💧 Nhỏ phenolphthalein' : '🧪 Nhúng giấy vào dung dịch', () => { S.on = !S.on; A.t = 0; }, 'pri']]);
    }
    ctx.view([0, 10, 24], [0, 0.2, 1.4], { min: 6, max: 60 });
    ui.title(P, 'Thang pH và chất chỉ thị', 'KHTN 8 · Acid – Base – pH');
    ui.p(P, 'Tám dung dịch quen thuộc được thử lần lượt bằng ba chất chỉ thị: <b>giấy pH</b>, <b>giấy quỳ tím</b> và <b>phenolphthalein</b>.');
    ui.note(P, 'Giá trị pH là số làm tròn, mang tính minh họa; thực tế còn phụ thuộc nồng độ.');
    Lab.details(P, ANS, '<b>Acid:</b> HCl loãng, nước chanh, giấm ăn. <b>Trung tính:</b> nước cất, nước muối ăn. <b>Base:</b> nước xà phòng, nước vôi trong, NaOH loãng.<br>Lưu ý cho học sinh: nước muối ăn không phải acid cũng không phải base dù tên gọi có chữ "muối"; pH = 7 không có nghĩa là "nước tinh khiết".<br>Liên hệ: dịch dạ dày pH 1,5–3,5; máu khoảng 7,4; đất trồng phù hợp với đa số cây có pH 6–7.');
    paint();
    return { hudOnly: true, update(dt, time) {
      if (S.on) A.t += dt; const paper = S.ind < 2; sc.visible = lbS.on = S.ind === 0; drop.visible = !paper && S.on && A.t < 8.2;
      const base = S.ind === 0 ? 0xe9c46a : 0x8e6bbf;
      cups.forEach((c, k) => {
        const ph = c.s[1], t0 = paper ? k * 0.25 : k * 1.0, u = clamp((A.t - t0) / 0.8), q = clamp((A.t - t0 - (paper ? 0.8 : 0.7)) / 1.2);
        c.st.visible = paper; c.st.position.y = lerp(3.0, 1.1, smooth(S.on ? u : 0)); c.sm.color.set(base);
        c.tm.color.set(base).lerp(tc.set(S.ind === 0 ? PHC[ph] : ph < 7 ? 0xe0453a : ph > 7 ? 0x3a62d0 : base), S.on ? smooth(q) : 0);
        c.lq.mesh.material.color.set(c.s[2]).lerp(tc.set(0xff4fa0), !paper && S.on && ph > 8 ? smooth(q) : 0);
        const f = !paper && S.on ? (A.t - t0) / 0.7 : -1; c.dr.visible = f > 0 && f < 1; c.dr.position.set(X(k), lerp(3.3, 1.7, f * f), 0);
        c.lb.el.innerHTML = c.s[0] + (S.show && S.on && S.ind === 0 ? '<br><b>pH ' + ph + '</b>' : '');
      });
      const kd = clamp(Math.floor(A.t), 0, 7); drop.position.set(X(kd), 3.4 + 0.1 * Math.sin(time * 3), 0);
    } };
  },
});
})();
