/* KHTN 7 – Lí (2): năng lượng ánh sáng – tia sáng, vùng tối, phản xạ ánh sáng, ảnh qua gương phẳng, nam châm, từ trường, từ trường Trái Đất, nam châm điện */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte, h = Lab.h;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', UP = V(0, 1, 0), D2R = Math.PI / 180, fm = (x, n = 1) => x.toFixed(n).replace('.', ',');
const tm = (col, op) => new T.MeshStandardMaterial({ color: col, roughness: 0.5, transparent: true, opacity: op, depthWrite: false });
const stick = (g, a, b, r, mat) => { const d = b.clone().sub(a), m = new T.Mesh(new T.CylinderGeometry(r, r, Math.max(d.length(), 0.001), 8), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); g.add(m); return m; };
const cone = (g, p, dir, r, hgt, mat) => { const m = new T.Mesh(new T.ConeGeometry(r, hgt, 12), mat); m.position.copy(p); m.quaternion.setFromUnitVectors(UP, dir.clone().normalize()); g.add(m); return m; };
const ray = (g, a, b, mat, r = 0.04, at = 0.55) => { stick(g, a, b, r, mat); cone(g, a.clone().lerp(b, at), b.clone().sub(a), r * 3.2, r * 9, mat); };
const dash = (g, a, b, r, mat) => { const n = Math.max(2, Math.round(a.distanceTo(b) / 0.2)); for (let i = 0; i < n; i += 2) stick(g, a.clone().lerp(b, i / n), a.clone().lerp(b, (i + 1) / n), r, mat); };
const tabs = (S, names, fn) => names.map((n, k) => [n, () => { if (S.tab !== k) { S.tab = k; S.show = false; fn && fn(); } }, k === S.tab ? 'on' : '']);
const mag = (L, hh, d) => { const g = new T.Group(); g.add(Lab.box(L / 2, hh, d, M(0xd9413a, 0.4), L / 4, 0, 0, 0.03), Lab.box(L / 2, hh, d, M(0x3f6fe0, 0.4), -L / 4, 0, 0, 0.03)); const n = Lab.textSprite('N', { size: hh * 0.75 }), s = Lab.textSprite('S', { size: hh * 0.75 }); n.position.set(L / 2 - hh * 0.6, 0, d / 2 + 0.06); s.position.set(-L / 2 + hh * 0.6, 0, d / 2 + 0.06); g.add(n, s); return g; };
const needle = sc => { const g = new T.Group(), a = new T.Mesh(new T.ConeGeometry(0.09 * sc, 0.46 * sc, 10), M(0xd9413a, 0.4)), b = new T.Mesh(new T.ConeGeometry(0.09 * sc, 0.46 * sc, 10), M(0x3f6fe0, 0.4)); a.rotation.z = -Math.PI / 2; a.position.x = 0.23 * sc; b.rotation.z = Math.PI / 2; b.position.x = -0.23 * sc; g.add(a, b); return g; };
const YEL = () => new T.MeshBasicMaterial({ color: 0xffd84a });

/* ---------- Năng lượng ánh sáng, tia sáng, chùm sáng ---------- */
Lab.register({
  id: 'anh-sang-tia-sang', subject: 'khtn', group: 'KHTN 7 · Ánh sáng, tia sáng, vùng tối', icon: '🔦', title: 'Ánh sáng, tia sáng', desc: 'Ánh sáng là một dạng năng lượng (pin quang điện làm quay quạt); chùm sáng song song, hội tụ, phân kì',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, b: 60, k: 0, show: false }, A = { key: '' }, G0 = new T.Group(), G1 = new T.Group(), R = new T.Group(); root.add(G0, G1); G1.add(R);
    root.add(Lab.box(18, 0.3, 6, M(0x39456b, 0.8), 0, 1.75, 0, 0.04));
    const LP = V(-5.6, 6.3, 0), PP = V(-1.4, 2.7, 0), lm = new T.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xffc23a, emissiveIntensity: 1 }), bm = tm(0xffe27a, 0.25);
    const lamp = new T.Mesh(new T.SphereGeometry(0.55, 20, 14), lm); lamp.position.copy(LP); const beam = new T.Mesh(new T.ConeGeometry(2.0, LP.distanceTo(PP), 28, 1, true), bm); beam.position.copy(LP).add(PP).multiplyScalar(0.5); beam.quaternion.setFromUnitVectors(UP, LP.clone().sub(PP).normalize()); bm.side = T.DoubleSide;
    const pan = Lab.box(3.4, 0.14, 2.4, M(0x1d3a7a, 0.3), PP.x, PP.y, 0, 0.03); pan.rotation.z = 0.5; const blades = new T.Group(); blades.position.set(4.6, 4.2, 0.35); for (let i = 0; i < 3; i++) { const b = Lab.box(1.3, 0.34, 0.05, M(0x3fd08a, 0.4), 0.7, 0, 0, 0.03), p = new T.Group(); p.rotation.z = i * 2.094; p.add(b); blades.add(p); }
    G0.add(lamp, beam, pan, blades, Lab.cyl(0.08, 4.4, M(0x8f98a8, 0.5), LP.x, 4.1, -0.3, 8), Lab.cyl(0.1, 2.4, M(0x8f98a8, 0.5), 4.6, 3.0, 0, 10), Lab.box(0.7, 0.7, 0.6, M(0x2b3350, 0.5), 4.6, 4.2, 0, 0.1));
    stick(G0, V(0.1, 2.2, 0), V(4.6, 2.2, 0), 0.04, M(0xd33a3a, 0.5)); stick(G0, V(0.1, 2.0, 0.4), V(4.6, 2.0, 0.4), 0.04, M(0x1d2540, 0.5));
    G1.add(Lab.box(1.6, 1.2, 1.2, M(0x2b3350, 0.5), -7.9, 4.4, 0, 0.15), Lab.box(20, 10, 0.1, M(0x10182f, 0.9), 0, 4.4, -1, 0.05));
    const lbF = ctx.label('', V(4.6, 5.9, 0), 'red'), lbP = ctx.label('Pin quang điện', V(-1.4, 3.9, 1.2)), lbB = ctx.label('', V(1, 7.0, 0), 'red'); lbF.pri = lbB.pri = 4;
    const KN = [['Chùm sáng song song', 'Các tia sáng <b>không giao nhau</b> trên đường truyền, ví dụ chùm sáng mặt trời chiếu tới mặt đất, chùm tia laser.'], ['Chùm sáng hội tụ', 'Các tia sáng <b>giao nhau tại một điểm</b> trên đường truyền, ví dụ chùm sáng sau kính lúp hứng ánh nắng.'], ['Chùm sáng phân kì', 'Các tia sáng <b>loe rộng ra</b> trên đường truyền, ví dụ ánh sáng từ ngọn nến, bóng đèn nhỏ.']];
    function rays() { Lab.clearGroup(R); const mat = YEL(); for (let i = 0; i < 5; i++) { const o = i - 2; if (S.k === 0) ray(R, V(-7, 4.4 + o * 0.7, 0), V(7.4, 4.4 + o * 0.7, 0), mat); else if (S.k === 1) { const a = V(-7, 4.4 + o * 0.9, 0), F = V(2.6, 4.4, 0); ray(R, a, F, mat); stick(R, F, F.clone().add(F.clone().sub(a).multiplyScalar(0.5)), 0.04, mat); } else ray(R, V(-7, 4.4, 0), V(7.4, 4.4 + o * 1.25, 0), mat); } }
    function paint() {
      if (S.tab === 0) lead(hud, paint, S, tabs(S, ['Năng lượng ánh sáng', 'Tia sáng, chùm sáng']), 'Đèn chiếu vào pin quang điện nối với quạt nhỏ',
        'Quạt chỉ nối với tấm pin quang điện, không có pin hay ổ điện nào khác. <b>Dự đoán: khi tăng độ sáng của đèn, quạt sẽ thế nào? Tắt đèn thì sao? Điều đó chứng tỏ ánh sáng có gì?</b>',
        'Đèn càng sáng quạt quay càng nhanh; tắt đèn quạt dừng. Vậy <b>ánh sáng là một dạng năng lượng</b>: pin quang điện đã chuyển năng lượng ánh sáng thành điện năng làm quay quạt. Ví dụ khác: phơi nắng thấy nóng, cây xanh dùng ánh sáng để quang hợp, máy tính bỏ túi chạy bằng pin mặt trời.', [],
        hS('Độ sáng của đèn', 0, 100, 10, S.b, v => { S.b = v; }, v => v + ' %'));
      else lead(hud, paint, S, tabs(S, ['Năng lượng ánh sáng', 'Tia sáng, chùm sáng']).concat(['|'], KN.map((x, i) => [x[0], () => { S.k = i; S.show = false; }, S.k === i ? 'on' : ''])), KN[S.k][0],
        'Đường truyền của ánh sáng được biểu diễn bằng một <b>đường thẳng có mũi tên chỉ hướng</b>, gọi là tia sáng. <b>Dự đoán: ba loại chùm sáng khác nhau ở điểm nào? Tìm ví dụ trong thực tế cho loại đang chiếu.</b>',
        KN[S.k][1] + ' Một chùm sáng gồm rất nhiều tia sáng; khi vẽ ta chỉ cần vẽ vài tia, trong đó có hai tia ngoài cùng.', []);
    }
    ctx.view([0, 5.2, 22], [0, 3.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Năng lượng ánh sáng – Tia sáng', 'KHTN 7 · Ánh sáng, tia sáng, vùng tối');
    ui.p(P, 'Thẻ thứ nhất: thí nghiệm thu năng lượng ánh sáng bằng pin quang điện. Thẻ thứ hai: mô hình <b>tia sáng</b> và ba loại <b>chùm sáng</b>.');
    ui.note(P, 'Trong không khí ánh sáng truyền theo đường thẳng.');
    Lab.details(P, ANS, 'Năng lượng ánh sáng có thể chuyển thành điện năng (pin mặt trời), nhiệt năng (bình nước nóng năng lượng mặt trời), hóa năng (quang hợp).<br>Song song: các tia không giao nhau. Hội tụ: các tia gặp nhau tại một điểm. Phân kì: các tia loe rộng ra.');
    paint();
    return { hudOnly: true, update(dt) {
      G0.visible = S.tab === 0; G1.visible = S.tab === 1; lbF.on = lbP.on = S.tab === 0; lbB.on = S.tab === 1; const key = S.tab + '|' + S.k; if (key !== A.key) { A.key = key; rays(); }
      lm.emissiveIntensity = S.b / 100 * 1.4; bm.opacity = S.b / 100 * 0.32; blades.rotation.z -= dt * S.b / 100 * 16;
      lbF.el.textContent = S.b === 0 ? 'Đèn tắt · quạt đứng yên' : 'Quạt quay ' + (S.b >= 70 ? 'nhanh' : S.b >= 40 ? 'vừa' : 'chậm'); lbB.el.textContent = KN[S.k][0];
    } };
  },
});

/* ---------- Vùng tối, vùng nửa tối ---------- */
Lab.register({
  id: 'vung-toi', subject: 'khtn', group: 'KHTN 7 · Ánh sáng, tia sáng, vùng tối', icon: '🌗', title: 'Vùng tối', desc: 'Bóng của vật chắn trên màn khi nguồn sáng hẹp và nguồn sáng rộng: vùng tối, vùng nửa tối',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { wide: false, x: 0, show: false }, A = { key: '' }, R = new T.Group(), XS = -7, XC = 6, Y = 4.3, rb = 0.8; root.add(R);
    root.add(Lab.box(18, 0.3, 8, M(0x39456b, 0.8), 0, 0.35, 0, 0.04), Lab.box(0.16, 7.4, 7.4, M(0xf2f0e6, 0.9), XC + 0.1, Y, 0, 0.03));
    const src = new T.Mesh(new T.SphereGeometry(1, 24, 16), new T.MeshBasicMaterial({ color: 0xfff0a0 })); src.position.set(XS, Y, 0); const ball = new T.Mesh(new T.SphereGeometry(rb, 28, 20), M(0x8a2f2f, 0.6)); root.add(src, ball);
    const disc = col => { const m = new T.Mesh(new T.CircleGeometry(1, 48), new T.MeshBasicMaterial({ color: col })); m.rotation.y = -Math.PI / 2; root.add(m); return m; }, dp = disc(0x77766e), du = disc(0x111111); dp.position.set(XC - 0.005, Y, 0); du.position.set(XC - 0.02, Y, 0);
    const lbU = ctx.label('Vùng tối', V(XC - 0.1, Y, 0), 'red'), lbP = ctx.label('Vùng nửa tối', V()); lbU.pri = 4;
    const geo = () => { const Rs = S.wide ? 0.6 : 0.03, L1 = S.x - XS, L2 = XC - S.x; return { Rs, ru: rb + (rb - Rs) * L2 / L1, rp: rb + (Rs + rb) * L2 / L1 }; };
    function rays() { Lab.clearGroup(R); const g = geo(), my = YEL(), mo = new T.MeshBasicMaterial({ color: 0xff9a4a }); [1, -1].forEach(s => { ray(R, V(XS, Y + s * g.Rs, 0), V(XC, Y + s * g.ru, 0), my, 0.03, 0.3); if (S.wide) ray(R, V(XS, Y - s * g.Rs, 0), V(XC, Y + s * g.rp, 0), mo, 0.03, 0.3); }); }
    function paint() {
      lead(hud, paint, S, [['Nguồn sáng hẹp', () => S.wide = false, S.wide ? '' : 'on'], ['Nguồn sáng rộng', () => S.wide = true, S.wide ? 'on' : '']], S.wide ? 'Nguồn sáng rộng chiếu vào vật chắn' : 'Nguồn sáng hẹp chiếu vào vật chắn',
        'Đặt quả bóng không cho ánh sáng đi qua giữa đèn và màn. <b>Dự đoán: trên màn có vùng nào không nhận được ánh sáng? Nếu đổi sang bóng đèn to (nguồn sáng rộng) thì bóng trên màn có gì khác? Đưa vật lại gần màn thì bóng to ra hay nhỏ đi?</b>',
        (S.wide ? 'Với nguồn sáng rộng, phía sau vật chắn có <b>vùng tối</b> (không nhận được ánh sáng từ nguồn) và bao quanh là <b>vùng nửa tối</b> (chỉ nhận được ánh sáng từ một phần của nguồn) nên bóng có viền mờ.' : 'Với nguồn sáng hẹp, phía sau vật chắn có <b>vùng tối</b>: vùng không nhận được ánh sáng từ nguồn truyền tới. Bóng trên màn sắc nét.') + ' Ánh sáng truyền theo đường thẳng nên bị vật chắn chặn lại. Vật càng gần nguồn sáng (càng xa màn) thì bóng càng to. Hiện tượng nhật thực, nguyệt thực cũng được giải thích bằng vùng tối và vùng nửa tối.', [],
        hS('Vị trí vật chắn', -3, 3, 0.5, S.x, v => { S.x = v; }, v => 'cách màn ' + fm((XC - v) * 10, 0) + ' cm'));
    }
    ctx.view([-9, 7.5, 18], [0.5, 3.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Vùng tối và vùng nửa tối', 'KHTN 7 · Ánh sáng, tia sáng, vùng tối');
    ui.p(P, 'Tia vàng: tia sáng đi sát mép vật chắn, giới hạn <b>vùng tối</b>. Tia cam (chỉ có ở nguồn rộng): giới hạn <b>vùng nửa tối</b>.');
    ui.note(P, 'Chỉ vẽ các tia ở mép trên và mép dưới. Kéo chuột để xoay nhìn màn chắn.');
    Lab.details(P, ANS, 'Nguồn hẹp: chỉ có vùng tối, ranh giới rõ. Nguồn rộng: vùng tối ở giữa, vùng nửa tối bao quanh.<br>Nhật thực toàn phần: đứng trong vùng tối của Mặt Trăng trên Trái Đất; nhật thực một phần: đứng trong vùng nửa tối.');
    paint();
    return { hudOnly: true, update() {
      const g = geo(), key = S.wide + '|' + S.x; if (key !== A.key) { A.key = key; rays(); }
      src.scale.setScalar(S.wide ? 0.6 : 0.16); ball.position.set(S.x, Y, 0); du.scale.setScalar(g.ru); dp.scale.setScalar(g.rp); dp.visible = lbP.on = S.wide; lbP.anchor.set(XC - 0.1, Y + (g.ru + g.rp) / 2, 0);
    } };
  },
});

/* ---------- Sự phản xạ ánh sáng ---------- */
Lab.register({
  id: 'phan-xa-anh-sang', subject: 'khtn', group: 'KHTN 7 · Sự phản xạ ánh sáng', icon: '🪞', title: 'Phản xạ ánh sáng', desc: 'Định luật phản xạ ánh sáng: góc phản xạ bằng góc tới; phản xạ gương và phản xạ khuếch tán',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, i: 40, rough: false, show: false }, A = { key: '' }, R = new T.Group(), MY = 2.7; root.add(R, Lab.box(20, 10, 0.1, M(0x10182f, 0.9), 0, 4.4, -1.2, 0.05));
    const li = ctx.label('', V()), lr = ctx.label('', V(), 'red'), ln = ctx.label('Pháp tuyến', V(0, 7.3, 0)); lr.pri = 4;
    const TILT = [-24, 18, -9, 27, 6];
    function scene() {
      Lab.clearGroup(R); const my = YEL(), mr = new T.MeshBasicMaterial({ color: 0xff7a5a }), mirror = Lab.mat.metal(0xcfd8e6, 0.15), L = 4.6;
      if (S.tab === 0) { const a = S.i * D2R, I = V(0, MY, 0); R.add(Lab.box(9, 0.2, 2.4, mirror, 0, MY - 0.1, 0, 0.03)); dash(R, I, V(0, MY + 4.3, 0), 0.02, M(0xb8c0d8, 0.6));
        ray(R, I.clone().add(V(-Math.sin(a), Math.cos(a), 0).multiplyScalar(L)), I, my); ray(R, I, I.clone().add(V(Math.sin(a), Math.cos(a), 0).multiplyScalar(L)), mr);
        li.anchor.set(-Math.sin(a / 2) * 2.0, MY + Math.cos(a / 2) * 2.0, 0); lr.anchor.set(Math.sin(a / 2) * 2.0, MY + Math.cos(a / 2) * 2.0, 0); li.el.textContent = 'i = ' + S.i + '°'; lr.el.textContent = "i′ = " + S.i + '°';
      } else { const a = 40 * D2R, din = V(Math.sin(a), -Math.cos(a), 0);
        if (!S.rough) R.add(Lab.box(9, 0.2, 2.4, mirror, 0, MY - 0.1, 0, 0.03)); else R.add(Lab.box(9, 0.3, 2.4, M(0xb9a68a, 0.9), 0, MY - 0.3, 0, 0.03));
        for (let k = 0; k < 5; k++) { const I = V(-3 + k * 1.5, MY, 0), t = S.rough ? TILT[k] * D2R : 0, n = V(-Math.sin(t), Math.cos(t), 0), out = din.clone().sub(n.clone().multiplyScalar(2 * din.dot(n)));
          if (S.rough) { const f = Lab.box(1.3, 0.16, 2.4, M(0xcbb898, 0.9), I.x, MY - 0.08, 0, 0.03); f.rotation.z = t; R.add(f); dash(R, I, I.clone().add(n.clone().multiplyScalar(1.3)), 0.015, M(0xb8c0d8, 0.6)); }
          ray(R, I.clone().sub(din.clone().multiplyScalar(L)), I, my, 0.035); ray(R, I, I.clone().add(out.multiplyScalar(3.6)), mr, 0.035); } }
    }
    function paint() {
      const tb = tabs(S, ['Định luật phản xạ', 'Phản xạ gương và khuếch tán']);
      if (S.tab === 0) lead(hud, paint, S, tb, 'Chiếu một tia sáng tới gương phẳng',
        'Tia vàng là tia tới, đường đứt nét là pháp tuyến (vuông góc với gương tại điểm tới). Góc tới i là góc giữa tia tới và pháp tuyến. <b>Dự đoán: tia phản xạ đi theo hướng nào? Góc phản xạ i′ so với góc tới thế nào khi ta thay đổi góc tới?</b>',
        `<b>Định luật phản xạ ánh sáng</b>: tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến tại điểm tới; <b>góc phản xạ bằng góc tới</b>: i′ = i = ${S.i}°.` + (S.i === 0 ? ' Khi tia tới vuông góc với gương (i = 0°), tia phản xạ bật ngược trở lại theo đường cũ.' : ''), [],
        hS('Góc tới i', 0, 80, 5, S.i, v => { S.i = v; paint(); }, v => v + '°'));
      else lead(hud, paint, S, tb.concat(['|', ['Mặt gương nhẵn', () => { S.rough = false; S.show = false; }, S.rough ? '' : 'on'], ['Mặt gồ ghề', () => { S.rough = true; S.show = false; }, S.rough ? 'on' : '']]), S.rough ? 'Chùm sáng song song chiếu tới mặt gồ ghề' : 'Chùm sáng song song chiếu tới mặt gương nhẵn',
        'Năm tia tới song song với nhau. <b>Dự đoán: các tia phản xạ có còn song song không? Vì sao ta soi thấy mình trong gương mà không soi được trên tờ giấy trắng?</b>',
        S.rough ? 'Mặt gồ ghề có pháp tuyến ở mỗi chỗ một hướng. <b>Mỗi tia vẫn tuân theo định luật phản xạ</b>, nhưng các tia phản xạ đi theo <b>mọi hướng</b>: đó là <b>phản xạ khuếch tán</b>. Nhờ vậy ta nhìn thấy tờ giấy, bức tường từ mọi phía nhưng không thấy ảnh của mình trên đó.' : 'Mặt gương nhẵn bóng: các pháp tuyến song song với nhau nên chùm tia phản xạ <b>vẫn song song</b>: đó là <b>phản xạ gương</b>. Nhờ vậy ta nhìn thấy ảnh của vật trong gương, mặt nước phẳng lặng, mặt kim loại đánh bóng.', []);
    }
    ctx.view([0, 5.2, 21], [0, 3.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Sự phản xạ ánh sáng', 'KHTN 7 · Sự phản xạ ánh sáng');
    ui.p(P, 'Tia vàng: <b>tia tới</b>. Tia cam: <b>tia phản xạ</b>. Đường đứt nét: <b>pháp tuyến</b>.');
    ui.eq(P, "i′ = i");
    Lab.details(P, ANS, 'Góc tới i: góc giữa tia tới và pháp tuyến (không phải góc với mặt gương). Nếu tia tới hợp với mặt gương 30° thì i = 60°, i′ = 60°.<br>Phản xạ gương: bề mặt nhẵn bóng. Phản xạ khuếch tán: bề mặt gồ ghề, thô ráp.');
    paint();
    return { hudOnly: true, update() { const key = S.tab + '|' + S.i + '|' + S.rough; if (key !== A.key) { A.key = key; scene(); } li.on = lr.on = ln.on = S.tab === 0; } };
  },
});

/* ---------- Ảnh của vật qua gương phẳng ---------- */
Lab.register({
  id: 'anh-guong-phang', subject: 'khtn', group: 'KHTN 7 · Ảnh của vật qua gương phẳng', icon: '🕯️', title: 'Ảnh qua gương phẳng', desc: 'Ảnh ảo, lớn bằng vật, cách gương một khoảng bằng khoảng cách từ vật đến gương; dựng ảnh bằng tia phản xạ',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { d: 3, rays: false, show: false }, A = { key: '' }, R = new T.Group(), TY = 1.9, E = V(-6.2, 5.6, 3.6); root.add(R);
    root.add(Lab.box(18, 0.3, 9, M(0x39456b, 0.8), 0, TY - 0.15, 0, 0.04), Lab.box(0.1, 5.2, 7.4, tm(0x9fd0ff, 0.3), 0, TY + 2.6, 0, 0.03), Lab.box(0.16, 0.2, 7.6, M(0x8f98a8, 0.5), 0, TY + 5.3, 0, 0.03), Lab.box(0.16, 0.2, 7.6, M(0x8f98a8, 0.5), 0, TY + 0.1, 0, 0.03));
    for (let i = -6; i <= 6; i++) if (i) root.add(Lab.box(0.03, 0.02, 7.4, M(i < 0 ? 0xdfe5f2 : 0x8894b8, 0.8), i, TY + 0.02, 0, 0.005));
    const candle = op => { const g = new T.Group(), b = op < 1 ? tm(0xf5f0e0, op) : M(0xf5f0e0, 0.6), f = new T.MeshBasicMaterial({ color: 0xffb030, transparent: op < 1, opacity: op }); g.add(Lab.cyl(0.26, 1.6, b, 0, 0.8, 0, 18)); const fl = new T.Mesh(new T.ConeGeometry(0.16, 0.5, 12), f); fl.position.y = 1.9; g.add(fl); return g; }, obj = candle(1), img = candle(0.5); root.add(obj, img);
    const eye = new T.Mesh(new T.SphereGeometry(0.34, 18, 14), M(0xffffff, 0.4)), pup = new T.Mesh(new T.SphereGeometry(0.16, 12, 10), M(0x202430, 0.4)); eye.position.copy(E); pup.position.copy(E).add(V(0.26, -0.12, -0.14)); root.add(eye, pup);
    const lbO = ctx.label('', V()), lbI = ctx.label('', V(), 'red'); ctx.label('Mắt', E.clone().add(V(0, 0.8, 0))); lbI.pri = 4;
    function rays() { Lab.clearGroup(R); if (!S.rays) return; const my = YEL(), md = M(0xff9a8a, 0.6), Sp = V(-S.d, TY + 2.0, 0), Si = V(S.d, TY + 2.0, 0); [V(0, 0.15, 0.2), V(0, -0.2, -0.25)].forEach(o => { const e = E.clone().add(o), m = Si.clone().lerp(e, S.d / (S.d - e.x)); ray(R, Sp, m, my, 0.03); ray(R, m, e, my, 0.03); dash(R, m, Si, 0.02, md); }); }
    function paint() {
      lead(hud, paint, S, [], 'Đặt cây nến trước gương phẳng',
        `Cây nến đặt cách gương <b>${S.d * 10} cm</b> (mỗi vạch trên bàn là 10 cm). <b>Dự đoán: ảnh của cây nến ở đâu, cách gương bao nhiêu? Ảnh to hơn, nhỏ hơn hay bằng cây nến? Đặt tờ giấy ở sau gương có hứng được ảnh không?</b>`,
        `Ảnh của vật qua gương phẳng là <b>ảnh ảo</b> (không hứng được trên màn chắn), <b>lớn bằng vật</b>, và <b>khoảng cách từ ảnh đến gương bằng khoảng cách từ vật đến gương</b>: ở đây đều bằng ${S.d * 10} cm. Bật tia sáng để thấy: các tia từ ngọn nến phản xạ trên gương rồi vào mắt; mắt nhìn theo <b>đường kéo dài của tia phản xạ</b> (nét đứt) nên thấy ảnh ở sau gương.`,
        [[S.rays ? 'Ẩn tia sáng' : '✏️ Vẽ tia sáng tới mắt', () => S.rays = !S.rays, 'pri']], hS('Khoảng cách từ nến đến gương', 1, 5, 0.5, S.d, v => { S.d = v; paint(); }, v => v * 10 + ' cm'));
    }
    ctx.view([-8.5, 8, 15], [0.4, 3.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Ảnh của vật qua gương phẳng', 'KHTN 7 · Ảnh của vật qua gương phẳng');
    ui.p(P, 'Tấm kính trong suốt đóng vai trò gương phẳng để vừa thấy ảnh, vừa thấy được phía sau gương. Cây nến mờ là <b>ảnh</b>.');
    ui.note(P, 'Cách dựng ảnh của một điểm: lấy điểm đối xứng với nó qua gương.');
    Lab.details(P, ANS, 'Ảnh ảo, cùng chiều, lớn bằng vật, đối xứng với vật qua gương.<br>Vật cách gương 30 cm → ảnh cách gương 30 cm → ảnh cách vật 60 cm.<br>Ứng dụng: gương soi, kính chiếu hậu phẳng, kính tiềm vọng.');
    paint();
    return { hudOnly: true, update(dt, time) {
      const key = S.d + '|' + S.rays; if (key !== A.key) { A.key = key; rays(); }
      obj.position.set(-S.d, TY, 0); img.position.set(S.d, TY, 0); lbO.anchor.set(-S.d, TY + 2.9, 0); lbI.anchor.set(S.d, TY + 2.9, 0);
      lbO.el.textContent = 'Vật' + (S.show ? ' · cách gương ' + S.d * 10 + ' cm' : ''); lbI.el.textContent = 'Ảnh' + (S.show ? ' ảo · cách gương ' + S.d * 10 + ' cm' : '');
    } };
  },
});

/* ---------- Nam châm ---------- */
Lab.register({
  id: 'nam-cham', subject: 'khtn', group: 'KHTN 7 · Nam châm', icon: '🧲', title: 'Nam châm', desc: 'Nam châm hút vật liệu nào; hai cực cùng tên đẩy nhau, khác tên hút nhau; nam châm tự do chỉ hướng Bắc – Nam',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, same: false, show: false }, A = { p: 0, t: 0, th0: 2.2 }, G = [new T.Group(), new T.Group(), new T.Group()]; root.add(G[0], G[1], G[2]);
    root.add(Lab.box(18, 0.3, 7, M(0x39456b, 0.8), 0, 1.75, 0, 0.04));
    /* thẻ 0: vật liệu */
    const OB = [['Đinh sắt', 0x8a8f9a, 1], ['Kẹp thép', 0xc0c6d0, 1], ['Lá nhôm', 0xdfe3ea, 0], ['Dây đồng', 0xc8763a, 0], ['Thước nhựa', 0x3fb0d8, 0], ['Que gỗ', 0xb08a5a, 0]], m0 = mag(14, 0.8, 1.2); G[0].add(m0);
    const obs = OB.map((o, i) => { const b = Lab.box(1.1, 0.22, 0.5, o[1] === 0xc0c6d0 || o[1] === 0x8a8f9a || o[1] === 0xdfe3ea ? Lab.mat.metal(o[1], 0.4) : M(o[1], 0.6), -6 + i * 2.4, 2.05, 0.4, 0.04), t = Lab.textSprite(o[0], { size: 0.36 }); t.position.set(-6 + i * 2.4, 2.3, i % 2 ? 2.5 : 1.5); G[0].add(b, t); b.fe = o[2]; return b; });
    /* thẻ 1: hai nam châm */
    const mA = mag(3.6, 0.9, 1), mB = mag(3.6, 0.9, 1), cart = x => Lab.box(3.2, 0.3, 1.4, M(0x2b3350, 0.6), x, 0, 0, 0.05), cA = new T.Group(), cB = new T.Group(); mA.position.y = 0.6; mB.position.y = 0.6; cA.add(cart(0), mA); cB.add(cart(0), mB); cA.position.y = cB.position.y = 2.2; G[1].add(cA, cB);
    /* thẻ 2: định hướng */
    const mC = mag(4.4, 0.6, 0.8); mC.position.set(0, 4.2, 0); G[2].add(mC, Lab.cyl(0.02, 3.0, M(0xe8ecf5, 0.5), 0, 5.9, 0, 6), Lab.cyl(0.12, 5.6, M(0x8f98a8, 0.5), 2.7, 4.7, -2.7, 10), Lab.cyl(3.4, 0.05, M(0xe9e6da, 0.9), 0, 1.95, 0, 48));
    stick(G[2], V(0, 7.4, 0), V(2.7, 7.4, -2.7), 0.07, M(0x8f98a8, 0.5)); [['Bắc', 3.9, 0], ['Nam', -3.9, 0], ['Đông', 0, 3.9], ['Tây', 0, -3.9]].forEach(d => { const t = Lab.textSprite(d[0], { size: 0.5, color: '#ffd84a' }); t.position.set(d[1], 2.4, d[2]); G[2].add(t); });
    const lbR = ctx.label('', V(0, 7.0, 0), 'red'); lbR.pri = 4;
    function paint() {
      const tb = tabs(S, ['Hút vật liệu nào?', 'Hai nam châm', 'Định hướng Bắc – Nam'], () => { S.go = false; A.p = 0; A.t = 0; });
      if (S.tab === 0) lead(hud, paint, S, tb, 'Đưa nam châm lại gần các vật',
        'Trên bàn có đinh sắt, kẹp thép, lá nhôm, dây đồng, thước nhựa, que gỗ. <b>Dự đoán: nam châm hút được những vật nào? Có phải cứ kim loại là bị nam châm hút?</b>',
        'Nam châm chỉ hút các vật làm bằng <b>vật liệu từ</b>: sắt, thép, cobalt, nickel… Nhôm và đồng là kim loại nhưng <b>không bị hút</b>; nhựa, gỗ cũng không. Hai đầu thanh nam châm (hai cực) hút mạnh nhất.', [[S.go ? '⬆ Nhấc nam châm lên' : '⬇ Đưa nam châm lại gần', () => S.go = !S.go, 'pri']]);
      else if (S.tab === 1) lead(hud, paint, S, tb.concat(['|', ['Khác cực (N gần S)', () => { S.same = false; S.go = false; S.show = false; }, S.same ? '' : 'on'], ['Cùng cực (N gần N)', () => { S.same = true; S.go = false; S.show = false; }, S.same ? 'on' : '']]), 'Hai nam châm đặt trên hai xe lăn',
        `Hai đầu ở gần nhau là <b>${S.same ? 'hai cực Bắc (N – N)' : 'cực Bắc và cực Nam (N – S)'}</b>. <b>Dự đoán: khi thả tay, hai xe sẽ chạy lại gần nhau hay chạy ra xa nhau?</b>`,
        (S.same ? 'Hai xe <b>chạy ra xa nhau</b>: ' : 'Hai xe <b>chạy lại gần nhau</b>: ') + 'các cực <b>cùng tên thì đẩy nhau</b>, các cực <b>khác tên thì hút nhau</b>. Mỗi nam châm luôn có hai cực: cực Bắc (N, thường sơn đỏ) và cực Nam (S, thường sơn xanh).', [[S.go ? '↺ Giữ lại' : '▶ Thả tay', () => S.go = !S.go, 'pri']]);
      else lead(hud, paint, S, tb, 'Thanh nam châm treo tự do',
        'Treo thanh nam châm bằng sợi chỉ mảnh để nó quay tự do, xoay lệch đi rồi thả tay. <b>Dự đoán: khi đứng yên, thanh nam châm nằm theo hướng nào? Xoay lệch đi nhiều lần thì kết quả có khác không?</b>',
        'Dù xoay lệch thế nào, khi cân bằng thanh nam châm luôn nằm theo <b>hướng Bắc – Nam</b>. Đầu chỉ về hướng Bắc gọi là <b>cực Bắc</b> (N, North), đầu kia là <b>cực Nam</b> (S, South). Kim la bàn chính là một nam châm nhỏ quay tự do như vậy.', [['↻ Xoay lệch rồi thả', () => { A.th0 = (Math.random() < 0.5 ? -1 : 1) * (1.4 + Math.random() * 1.5); A.t = 0; }, 'pri']]);
    }
    ctx.view([0, 5.6, 24], [0, 3.1, 0], { min: 6, max: 60 });
    ui.title(P, 'Nam châm', 'KHTN 7 · Nam châm');
    ui.p(P, 'Ba thí nghiệm: nam châm tác dụng lên các <b>vật liệu</b> khác nhau, <b>tương tác</b> giữa hai nam châm, và sự <b>định hướng</b> của thanh nam châm tự do.');
    ui.note(P, 'Màu quy ước: nửa đỏ là cực Bắc (N), nửa xanh là cực Nam (S).');
    Lab.details(P, ANS, 'Bị hút: đinh sắt, kẹp thép. Không bị hút: nhôm, đồng, nhựa, gỗ.<br>N – S: hút nhau. N – N hoặc S – S: đẩy nhau.<br>Nam châm tự do luôn chỉ hướng Bắc – Nam vì Trái Đất có từ trường.');
    paint();
    return { hudOnly: true, update(dt) {
      G.forEach((g, i) => g.visible = S.tab === i); A.p = clamp(A.p + (S.go ? dt : -dt) * 0.9); A.t += dt; const p = smooth(A.p);
      if (S.tab === 0) { const my = lerp(6.0, 3.6, p); m0.position.set(0, my, 0.4); obs.forEach(b => { const up = b.fe ? smooth(clamp((A.p - 0.75) / 0.25)) : 0; b.position.y = lerp(2.05, my - 0.52, up); }); lbR.el.textContent = A.p > 0.98 ? 'Chỉ đinh sắt và kẹp thép bị hút' : 'Nam châm ở xa các vật'; }
      else if (S.tab === 1) { mB.rotation.z = S.same ? Math.PI : 0; const gap = S.same ? lerp(1.2, 6.5, p) : lerp(4.5, 0.0, p); cA.position.x = -1.8 - gap / 2; cB.position.x = 1.8 + gap / 2; lbR.el.textContent = A.p < 0.05 ? 'Đang giữ hai xe' : S.same ? 'Đẩy nhau' : 'Hút nhau'; }
      else { mC.rotation.y = A.th0 * Math.exp(-0.7 * A.t) * Math.cos(2.6 * A.t); lbR.el.textContent = A.t > 6 ? 'Cực N chỉ về hướng Bắc' : 'Thanh nam châm đang quay…'; }
    } };
  },
});

/* ---------- Từ trường: kim nam châm, từ phổ, đường sức từ ---------- */
Lab.register({
  id: 'tu-pho-duong-suc-tu', subject: 'khtn', group: 'KHTN 7 · Từ trường', icon: '🧭', title: 'Từ phổ, đường sức từ', desc: 'Từ trường quanh thanh nam châm: kim nam châm, từ phổ bằng mạt sắt, đường sức từ đi ra từ cực Bắc, đi vào cực Nam',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { m: 0, show: false }, CY = 4.3, PN = [1.7, CY], PS = [-1.7, CY], G = [new T.Group(), new T.Group(), new T.Group()];
    root.add(G[0], G[1], G[2], Lab.box(18.4, 8.4, 0.1, M(0xe9e6da, 0.95), 0, CY, -0.4, 0.05)); const m = mag(4, 1, 0.6); m.position.set(0, CY, 0); root.add(m);
    const B = (x, y) => { const ax = x - PN[0], ay = y - PN[1], bx = x - PS[0], by = y - PS[1], ra = Math.pow(ax * ax + ay * ay + 0.05, 1.5), rb = Math.pow(bx * bx + by * by + 0.05, 1.5); return [ax / ra - bx / rb, ay / ra - by / rb]; };
    const inside = (x, y, mx = 2.3, my = 0.75) => Math.abs(x) < mx && Math.abs(y - CY) < my;
    for (let x = -7.2; x <= 7.21; x += 1.6) for (let y = CY - 2.8; y <= CY + 2.81; y += 1.4) { if (inside(x, y, 2.6, 0.9)) continue; const b = B(x, y), n = needle(1.15); n.position.set(x, y, 0); n.rotation.z = Math.atan2(b[1], b[0]); G[0].add(n); }
    const fil = []; for (let k = 0; k < 5200 && fil.length < 1500; k++) { const x = (Math.random() - 0.5) * 17.6, y = CY + (Math.random() - 0.5) * 7.8; if (inside(x, y, 2.05, 0.55)) continue; const b = B(x, y), mg = Math.hypot(b[0], b[1]); if (Math.random() < clamp(mg * 7 + 0.1)) fil.push([x, y, Math.atan2(b[1], b[0])]); }
    const im = new T.InstancedMesh(new T.BoxGeometry(0.26, 0.04, 0.04), M(0x2c3038, 0.7), fil.length), dm = new T.Object3D(); fil.forEach((f, i) => { dm.position.set(f[0], f[1], -0.3); dm.rotation.set(0, 0, f[2]); dm.updateMatrix(); im.setMatrixAt(i, dm.matrix); }); G[1].add(im);
    const lm = M(0x2456c8, 0.5);
    for (let k = 0; k < 14; k++) { const th = (k + 0.5) / 14 * 2 * Math.PI; let x = PN[0] + 0.3 * Math.cos(th), y = PN[1] + 0.3 * Math.sin(th); const pts = [V(x, y, 0)]; let mid = null;
      for (let s = 0; s < 900; s++) { const b = B(x, y), n = Math.hypot(b[0], b[1]) || 1; x += b[0] / n * 0.06; y += b[1] / n * 0.06; if (s % 4 === 0) pts.push(V(x, y, 0)); if (Math.hypot(x - PS[0], y - PS[1]) < 0.3 || Math.abs(x) > 8.9 || Math.abs(y - CY) > 4.0) break; }
      if (pts.length < 3) continue; G[2].add(Lab.tube(pts, 0.03, lm, pts.length * 3)); const i = Math.floor(pts.length / 2), q = pts[i]; if (!inside(q.x, q.y)) cone(G[2], q, pts[i + 1 < pts.length ? i + 1 : i].clone().sub(pts[i - 1]), 0.12, 0.36, lm); }
    const Q = ['Đặt nhiều kim nam châm nhỏ quanh thanh nam châm. <b>Dự đoán: các kim có nằm lộn xộn không? Đầu đỏ (cực Bắc) của kim quay về phía cực nào của thanh nam châm?</b>',
      'Rắc đều mạt sắt lên tấm nhựa đặt trên thanh nam châm rồi gõ nhẹ. <b>Dự đoán: mạt sắt sắp xếp thành hình gì? Ở đâu mạt sắt dày nhất?</b>',
      'Nối các kim nam châm liên tiếp ta vẽ được các đường sức từ. <b>Dự đoán: đường sức từ đi ra từ cực nào, đi vào cực nào? Chỗ từ trường mạnh thì đường sức thưa hay dày?</b>'];
    const C = ['Mỗi kim nam châm đều bị lực từ tác dụng và nằm theo một hướng xác định: không gian quanh nam châm có <b>từ trường</b>. Đầu Bắc của kim bị cực Bắc của thanh nam châm đẩy và bị cực Nam hút, nên các kim nối đuôi nhau từ cực Bắc sang cực Nam.',
      'Mạt sắt xếp thành những <b>đường cong nối từ cực này sang cực kia</b>: hình ảnh đó gọi là <b>từ phổ</b>, cho ta hình ảnh trực quan về từ trường. Mạt sắt <b>dày nhất ở gần hai cực</b>, nơi từ trường mạnh; càng xa nam châm càng thưa.',
      'Bên ngoài nam châm, đường sức từ là những đường cong <b>đi ra từ cực Bắc (N), đi vào cực Nam (S)</b>. Chiều đường sức tại mỗi điểm là chiều từ cực Nam sang cực Bắc của kim nam châm đặt ở đó. Nơi từ trường mạnh, đường sức <b>dày</b>; nơi từ trường yếu, đường sức thưa.'];
    function paint() { lead(hud, paint, S, [['Kim nam châm', 0], ['Từ phổ', 1], ['Đường sức từ', 2]].map(x => [x[0], () => { S.m = x[1]; S.show = false; }, S.m === x[1] ? 'on' : '']), ['Kim nam châm đặt quanh thanh nam châm', 'Từ phổ của thanh nam châm', 'Đường sức từ của thanh nam châm'][S.m], Q[S.m], C[S.m], []); }
    ctx.view([0, 4.8, 24], [0, 3.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Từ trường', 'KHTN 7 · Từ trường');
    ui.p(P, 'Nhìn từ trên xuống một thanh nam châm đặt trên bàn. Ba cách "nhìn thấy" từ trường: <b>kim nam châm</b>, <b>từ phổ</b>, <b>đường sức từ</b>.');
    ui.note(P, 'Từ trường tồn tại trong cả không gian quanh nam châm; hình chỉ vẽ trên một mặt phẳng. Dòng điện cũng tạo ra từ trường.');
    Lab.details(P, ANS, 'Từ trường: vùng không gian bao quanh nam châm (hoặc dây dẫn có dòng điện) có khả năng tác dụng lực từ lên kim nam châm đặt trong nó.<br>Từ phổ: hình ảnh các đường mạt sắt. Đường sức từ: ra Bắc, vào Nam (bên ngoài nam châm).');
    paint();
    return { hudOnly: true, update() { G.forEach((g, i) => g.visible = S.m === i); } };
  },
});

/* ---------- Từ trường Trái Đất ---------- */
Lab.register({
  id: 'tu-truong-trai-dat', subject: 'khtn', group: 'KHTN 7 · Từ trường Trái Đất', icon: '🌍', title: 'Từ trường Trái Đất', desc: 'Trái Đất như một thanh nam châm khổng lồ; cực Bắc địa từ không trùng cực Bắc địa lí; la bàn chỉ hướng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { lat: 20, lon: 10, show: false }, C = V(0, 4.3, 0), R = 2.2, TAU = 11 * D2R, mA = V(-Math.sin(TAU), Math.cos(TAU), 0), eA = V(Math.cos(TAU), Math.sin(TAU), 0);
    const earth = new T.Mesh(new T.SphereGeometry(R, 48, 32), new T.MeshStandardMaterial({ color: 0x2f6fb8, roughness: 0.7 })); earth.position.copy(C); const eq = new T.Mesh(new T.TorusGeometry(R + 0.01, 0.015, 6, 80), M(0xe8ecf5, 0.6)); eq.position.copy(C); eq.rotation.x = Math.PI / 2; root.add(earth, eq);
    [[0.9, 0.5, 1.75, 0.75], [-0.8, 0.9, 1.75, 0.6], [0.3, -0.7, 1.95, 0.55], [-1.3, -0.3, 1.6, 0.5], [1.5, -0.2, 1.45, 0.45]].forEach(p => { const b = new T.Mesh(new T.SphereGeometry(p[3], 16, 12), M(0x4fa860, 0.8)), d = V(p[0], p[1], p[2]).normalize().multiplyScalar(R - p[3] * 0.82); b.position.copy(C).add(d); root.add(b); });
    stick(root, C.clone().add(V(0, -R - 0.9, 0)), C.clone().add(V(0, R + 0.9, 0)), 0.03, M(0xe8ecf5, 0.5)); stick(root, C.clone().sub(mA.clone().multiplyScalar(R + 0.7)), C.clone().add(mA.clone().multiplyScalar(R + 0.7)), 0.03, YEL());
    const lm = M(0xffd84a, 0.5);
    [1.5, 2.1, 3.0].forEach(L => [1, -1].forEach(s => { const t0 = Math.asin(Math.sqrt(1 / L)), pts = []; for (let i = 0; i <= 40; i++) { const th = t0 + (Math.PI - 2 * t0) * i / 40, r = L * R * Math.sin(th) ** 2; pts.push(C.clone().add(mA.clone().multiplyScalar(r * Math.cos(th))).add(eA.clone().multiplyScalar(s * r * Math.sin(th)))); } root.add(Lab.tube(pts, 0.025, lm, 80)); cone(root, pts[20], mA, 0.1, 0.32, lm); }));
    const comp = new T.Group(), nd = needle(1.0); comp.add(Lab.cyl(0.42, 0.06, M(0xf5f0e0, 0.6), 0, 0, 0, 24), nd); nd.position.y = 0.08; root.add(comp);
    ctx.label('Cực Bắc địa lí', C.clone().add(V(1.6, R + 0.95, 0))); const lbM = ctx.label('Cực Bắc địa từ', C.clone().add(mA.clone().multiplyScalar(R + 0.85)).add(V(-1.7, 0, 0)), 'red'); lbM.pri = 4;
    const m4 = new T.Matrix4(), n = V(), t = V(), Pm = mA.clone().multiplyScalar(R);
    function paint() {
      lead(hud, paint, S, [], 'Đặt la bàn ở các nơi khác nhau trên Trái Đất',
        'Đường vàng là đường sức từ của Trái Đất, trục vàng nối hai cực địa từ, trục trắng là trục quay nối hai cực địa lí. <b>Dự đoán: di chuyển la bàn đến nơi khác thì kim la bàn chỉ về đâu? Kim có chỉ đúng cực Bắc địa lí không?</b>',
        'Trái Đất có <b>từ trường</b>, giống như từ trường của một thanh nam châm khổng lồ. Ở mọi nơi, kim la bàn nằm dọc theo đường sức từ nên đầu Bắc của kim luôn chỉ về <b>cực Bắc địa từ</b>. Cực Bắc địa từ <b>không trùng</b> với cực Bắc địa lí (lệch một góc khoảng 11°), vì vậy la bàn chỉ gần đúng hướng Bắc địa lí. Cách dùng la bàn: đặt nằm ngang, xa vật bằng sắt thép, chờ kim đứng yên rồi xoay vỏ cho vạch số 0 trùng đầu kim chỉ Bắc.', [],
        h('div', {}, hS('Vĩ độ nơi đặt la bàn', -60, 60, 5, S.lat, v => { S.lat = v; }, v => (v >= 0 ? v + '° Bắc' : -v + '° Nam')), hS('Di chuyển sang Đông / Tây', -70, 70, 5, S.lon, v => { S.lon = v; }, v => (v >= 0 ? v + '° Đông' : -v + '° Tây'))));
    }
    ctx.view([0, 5.2, 22], [0, 3.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Từ trường Trái Đất', 'KHTN 7 · Từ trường Trái Đất');
    ui.p(P, 'La bàn là một kim nam châm quay tự do quanh trục. Kéo hai thanh trượt để mang la bàn đi khắp nơi và quan sát đầu đỏ của kim.');
    ui.note(P, 'Hình vẽ theo quy ước của sách giáo khoa: cực địa từ ở bán cầu Bắc gọi là cực Bắc địa từ. Vị trí các cực địa từ thay đổi chậm theo thời gian.');
    Lab.details(P, ANS, 'Kim la bàn luôn định hướng theo từ trường Trái Đất: đầu Bắc chỉ về cực Bắc địa từ.<br>Mở rộng cho học sinh giỏi: xét như một thanh nam châm thì ở gần cực Bắc địa lí lại là cực từ Nam của "thanh nam châm Trái Đất", vì nó hút cực Bắc của kim la bàn.');
    paint();
    return { hudOnly: true, update() {
      const la = S.lat * D2R, lo = S.lon * D2R; n.set(Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)); t.copy(Pm).sub(n.clone().multiplyScalar(R)); t.sub(n.clone().multiplyScalar(t.dot(n))).normalize();
      m4.makeBasis(t, n, t.clone().cross(n)); comp.quaternion.setFromRotationMatrix(m4); comp.position.copy(C).add(n.clone().multiplyScalar(R + 0.04));
    } };
  },
});

/* ---------- Nam châm điện ---------- */
Lab.register({
  id: 'nam-cham-dien', subject: 'khtn', group: 'KHTN 7 · Nam châm điện', icon: '🔩', title: 'Nam châm điện', desc: 'Ống dây có dòng điện và lõi sắt non: từ tính phụ thuộc số vòng dây, cường độ dòng điện; đổi chiều dòng điện thì đổi cực',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { n: 30, i: 1, core: true, on: false, rev: false, show: false }, A = { key: '', ang: Math.PI / 2 }, W = new T.Group(), CY = 4.7; root.add(W);
    root.add(Lab.box(18, 0.3, 6, M(0x39456b, 0.8), 0, 1.75, 0, 0.04), Lab.box(2.6, 1.0, 1.0, M(0x2f8a4a, 0.5), 0, 2.4, 1.4, 0.1));
    const core = Lab.cyl(0.36, 7.2, Lab.mat.metal(0x8a8f9a, 0.45), 0, CY, 0, 24), tubeP = Lab.cyl(0.38, 5.4, tm(0xffffff, 0.14), 0, CY, 0, 24); core.rotation.z = tubeP.rotation.z = Math.PI / 2; root.add(core, tubeP);
    const wm = M(0x1d2540, 0.5); [[-2.5, 1], [2.5, -1]].forEach(e => { stick(root, V(e[0], CY + 0.5, 0), V(e[0], CY + 0.5, 1.4), 0.05, wm); stick(root, V(e[0], CY + 0.5, 1.4), V(e[0], 2.4, 1.4), 0.05, wm); stick(root, V(e[0], 2.4, 1.4), V(e[0] * 0.5, 2.4, 1.4), 0.05, wm); });
    const clips = Array.from({ length: 12 }, (_, i) => { const c = Lab.box(0.16, 0.6, 0.08, Lab.mat.metal(0xe4e9f2, 0.3), 0, 0, 0, 0.03); c.rest = V(4.4 + (i % 4) * 0.75, 1.98, -0.8 + Math.floor(i / 4) * 0.7); c.hold = V(3.78, CY - 0.1 - 0.64 * Math.floor(i / 3), (i % 3 - 1) * 0.34); c.position.copy(c.rest); c.rotation.z = Math.PI / 2; root.add(c); return c; });
    const cmp = new T.Group(), nd = needle(1.3); const face = Lab.cyl(0.75, 0.08, M(0xf5f0e0, 0.6), 0, 0, -0.1, 28); face.rotation.x = Math.PI / 2; cmp.add(face, nd); cmp.position.set(6.6, CY + 0.9, 0); root.add(cmp);
    const lbL = ctx.label('', V(-3.6, CY + 0.9, 0)), lbR = ctx.label('', V(3.6, CY + 0.9, 0)), lbC = ctx.label('', V(0, 7.2, 0), 'red'); lbC.pri = 4;
    const count = () => S.on ? Math.round(S.n * S.i * (S.core ? 0.1 : 0.012)) : 0;
    function coil() { Lab.clearGroup(W); const nv = S.n / 5, pts = []; for (let k = 0; k <= nv * 20; k++) { const u = k / (nv * 20), a = 2 * Math.PI * nv * u; pts.push(V(-2.5 + 5 * u, CY + 0.5 * Math.cos(a), 0.5 * Math.sin(a))); } W.add(Lab.tube(pts, 0.07, Lab.mat.metal(0xc8763a, 0.4), nv * 40)); }
    function paint() {
      lead(hud, paint, S, [['Có lõi sắt non', () => S.core = true, S.core ? 'on' : ''], ['Không có lõi', () => S.core = false, S.core ? '' : 'on']], 'Ống dây quấn quanh lõi sắt, nối với nguồn điện',
        'Dưới đầu ống dây có 12 chiếc kẹp giấy bằng thép. <b>Dự đoán: đóng công tắc thì có gì xảy ra? Tăng số vòng dây hoặc tăng dòng điện thì hút được nhiều hay ít kẹp hơn? Ngắt điện thì sao? Đổi chiều dòng điện thì kim la bàn bên cạnh thế nào?</b>',
        `<b>Nam châm điện</b> gồm ống dây dẫn quấn quanh lõi sắt non; nó chỉ có từ tính khi có dòng điện chạy qua, ngắt điện thì kẹp giấy rơi hết. Từ trường <b>mạnh hơn khi tăng cường độ dòng điện hoặc tăng số vòng dây</b>; rút lõi sắt ra thì yếu hẳn. <b>Đổi chiều dòng điện thì hai cực đổi chỗ</b> cho nhau. Lúc này: ${S.n} vòng, ${fm(S.i)} A, ${S.core ? 'có lõi' : 'không lõi'} → hút được ${count()} kẹp. Ứng dụng: cần cẩu điện, chuông điện, rơ-le, loa.`,
        [[S.on ? '■ Ngắt công tắc' : '▶ Đóng công tắc', () => S.on = !S.on, 'pri'], ['⇄ Đổi chiều dòng điện', () => S.rev = !S.rev]],
        h('div', {}, hS('Số vòng dây', 10, 60, 10, S.n, v => { S.n = v; paint(); }, v => v + ' vòng'), hS('Cường độ dòng điện', 0.5, 2, 0.5, S.i, v => { S.i = v; paint(); }, v => fm(v) + ' A')));
    }
    ctx.view([0, 5.4, 24], [0, 3.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Nam châm điện', 'KHTN 7 · Nam châm điện');
    ui.p(P, 'Quấn dây dẫn quanh một chiếc đinh sắt lớn rồi nối với pin, ta được một nam châm điện đơn giản. Kim nam châm bên phải cho biết cực ở đầu gần nó.');
    ui.note(P, 'Số vòng dây trên hình được vẽ ít hơn thực tế (cứ 5 vòng vẽ 1 vòng). Số kẹp giấy chỉ mang tính minh họa quy luật.');
    Lab.details(P, ANS, 'Có lõi: số kẹp tăng theo số vòng và dòng điện (ví dụ 30 vòng, 1 A → 3 kẹp; 60 vòng, 2 A → 12 kẹp). Không lõi: gần như không hút được.<br>Ưu điểm so với nam châm vĩnh cửu: bật tắt được, thay đổi được độ mạnh, đổi được cực.');
    paint();
    return { hudOnly: true, update(dt) {
      const key = String(S.n); if (key !== A.key) { A.key = key; coil(); } core.visible = S.core; const c = count(), k = Math.min(dt * 5, 1);
      clips.forEach((m, i) => { const hold = i < c; m.position.lerp(hold ? m.hold : m.rest, k); m.rotation.z = lerp(m.rotation.z, hold ? 0 : Math.PI / 2, k); });
      const rightN = !S.rev; A.ang = lerp(A.ang, S.on ? (rightN ? 0 : Math.PI) : Math.PI / 2, Math.min(dt * 4, 1)); nd.rotation.z = A.ang;
      lbL.on = lbR.on = S.on; lbL.el.textContent = rightN ? 'S' : 'N'; lbR.el.textContent = rightN ? 'N' : 'S'; lbC.el.textContent = S.on ? 'Hút được ' + c + ' kẹp giấy' : 'Chưa có dòng điện: không hút';
    } };
  },
});
})();
