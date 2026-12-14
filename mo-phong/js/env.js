/* Hóa 11 – Môi trường: chu trình hình thành mưa acid; hiện tượng phú dưỡng (tảo nở hoa) */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp, mix } = Lab.u, ui = Lab.ui;
const GROUP = 'Hóa 11 · Nitrogen và sulfur';
const C = { O2: '#d6453d', NO: '#7d8596', NO2: '#a8521c', H2O: '#1f9fc4', HNO3: '#d98a00', SO2: '#b08a00', acid: '#7a4bc2', H: '#d6453d', an: '#2f6fd0', N: '#2f8f4a', Pp: '#c2571a', dead: '#6b5a2a' };
const fm = (x, n = 1) => x.toFixed(n).replace('.', ',');

/* các ô chữ chạy theo đường cong */
function mkFlows(root, list) {
  const fl = list.map(f => {
    const curve = new T.CatmullRomCurve3(f.pts.map(p => V(p[0], p[1], p[2])), false, 'catmullrom', 0.35), len = curve.getLength(), n = f.n || Math.max(2, Math.round(len / 2.6)), sp = [];
    for (let j = 0; j < n; j++) { const tk = f.toks[j % f.toks.length], s = Lab.textSprite(tk[0], { bg: tk[1], size: f.size || 0.62 }); s.material.depthTest = false; s.renderOrder = 9; s.visible = false; root.add(s); sp.push(s); }
    return { f, curve, len, sp };
  });
  return (st, time) => fl.forEach(w => {
    const s = w.f.s, e = w.f.e === undefined ? 99 : w.f.e, on = st.i <= e && (st.i > s || (st.i === s && st.t > 0)), front = st.i > s ? 9 : st.t * 3;
    w.sp.forEach((m, j) => { const u = (time * (w.f.sp || 1.6) / w.len + j / w.sp.length) % 1; m.visible = on && u < front; if (m.visible) { m.position.copy(w.curve.getPointAt(u)); m.material.opacity = clamp(Math.min(u, 1 - u) * 10); } });
  });
}
function rain(root, n, b, col) {   // b = [x0, x1, z0, z1, yTop, yBot]
  const pos = new Float32Array(n * 6), sd = []; for (let i = 0; i < n; i++) sd.push([lerp(b[0], b[1], Math.random()), lerp(b[2], b[3], Math.random()), Math.random()]);
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  const mat = new T.LineBasicMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false }), ls = new T.LineSegments(geo, mat); ls.frustumCulled = false; ls.renderOrder = 4; root.add(ls);
  ls.tick = (time, op, sp = 1.1) => { mat.opacity = op; ls.visible = op > 0.01; if (!ls.visible) return;
    for (let i = 0; i < n; i++) { const y = lerp(b[4], b[5], (time * sp + sd[i][2]) % 1), k = i * 6; pos[k] = sd[i][0]; pos[k + 1] = y; pos[k + 2] = sd[i][1]; pos[k + 3] = sd[i][0] - 0.05; pos[k + 4] = y - 0.5; pos[k + 5] = sd[i][1]; }
    geo.attributes.position.needsUpdate = true; };
  return ls;
}
function cloud(root, x, y, z, s, mat) {
  const g = new T.Group(); g.position.set(x, y, z); [[0, 0, 0, 1.3], [1.4, -0.1, 0.2, 1.0], [-1.4, -0.15, -0.1, 0.95], [0.6, 0.5, -0.3, 0.9], [-0.6, 0.45, 0.3, 0.85], [2.3, -0.3, 0, 0.7], [-2.3, -0.3, 0.1, 0.65]].forEach(p => { const m = new T.Mesh(new T.SphereGeometry(p[3], 20, 14), mat); m.position.set(p[0], p[1], p[2]); m.scale.y = 0.75; g.add(m); });
  g.scale.setScalar(s); root.add(g); return g;
}
function tree(root, x, z, s) {
  const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); const mat = new T.MeshStandardMaterial({ color: 0x2f8f3f, roughness: 0.9 });
  g.add(Lab.cyl(0.16, 1.5, Lab.mat.matte(0x6b4a2a, 0.9), 0, 0.75, 0, 10)); const fol = [];
  [[1.0, 1.7, 1.9], [0.8, 1.5, 2.8], [0.55, 1.2, 3.6]].forEach(c => { const m = new T.Mesh(new T.ConeGeometry(c[0], c[1], 14), mat); m.position.y = c[2]; m.castShadow = true; g.add(m); fol.push(m); });
  root.add(g); return { g, mat, fol };
}
function fish(root, col) {
  const g = new T.Group(), mat = new T.MeshStandardMaterial({ color: col, roughness: 0.5 });
  const b = new T.Mesh(new T.SphereGeometry(0.5, 16, 12), mat); b.scale.set(1, 0.5, 0.3); const t = new T.Mesh(new T.ConeGeometry(0.28, 0.5, 8), mat); t.rotation.z = -Math.PI / 2; t.position.x = -0.62; t.scale.z = 0.3; g.add(b, t);
  root.add(g); g.mat = mat; g.col0 = new T.Color(col); return g;
}
const grey = new T.Color(0xb8b8b0);

/* ---------- Mưa acid ---------- */
Lab.register({
  id: 'mua-acid', subject: 'hoa', group: GROUP, icon: '🌧️', title: 'Chu trình mưa acid', desc: 'Phát thải SO₂, NOₓ → H₂SO₄, HNO₃ trong mây → mưa pH < 5,6',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, M = Lab.mat.matte;
    const ground = new T.Mesh(new T.CylinderGeometry(19, 19, 0.5, 72), M(0x4c8a4f, 0.95)); ground.position.y = -0.25; ground.receiveShadow = true; root.add(ground);
    root.add(Lab.box(13, 0.04, 1.7, M(0x4a4f5c, 0.9), -8, 0.02, 4.6, 0.01));
    /* nhà máy */
    root.add(Lab.box(4.6, 2.6, 3.2, M(0xb9bfcc, 0.8), -11.2, 1.3, -1), Lab.box(2.2, 1.6, 2.4, M(0x9aa3b5, 0.8), -8.2, 0.8, -1.2));
    const tops = [[-12.3, 6.2, -1], [-10.4, 7.0, -1]];
    tops.forEach(t => { root.add(Lab.cyl(0.42, t[1], M(0xdedede, 0.8), t[0], t[1] / 2, t[2], 20)); for (let k = 0; k < 3; k++) root.add(Lab.cyl(0.44, 0.45, M(0xc8202f, 0.7), t[0], t[1] - 0.4 - k * 1.2, t[2], 20)); });
    const puffs = []; tops.forEach(t => { for (let k = 0; k < 5; k++) { const m = new T.Mesh(new T.SphereGeometry(0.5, 14, 10), new T.MeshBasicMaterial({ color: 0x8d8f96, transparent: true, opacity: 0, depthWrite: false })); m.t = t; m.k = k; root.add(m); puffs.push(m); } });
    /* xe */
    const car = new T.Group(); car.add(Lab.box(1.9, 0.5, 0.9, M(0xc8202f, 0.5), 0, 0.5, 0), Lab.box(1.0, 0.42, 0.8, M(0xdfe6f0, 0.3), -0.1, 0.94, 0));
    [[-0.6, 0.45], [0.6, 0.45], [-0.6, -0.45], [0.6, -0.45]].forEach(w => { const c = Lab.cyl(0.22, 0.14, M(0x1b2030, 0.8), w[0], 0.22, w[1], 14); c.rotation.x = Math.PI / 2; car.add(c); }); car.position.set(-5.2, 0.02, 4.6); root.add(car);
    /* mây, mưa */
    const cm = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }); cloud(root, -1, 11.2, -1, 1.25, cm); cloud(root, 4.8, 11.9, 0.6, 1.5, cm); cloud(root, 10.2, 11.2, -0.8, 1.2, cm);
    const rn = rain(root, 260, [-3, 13, -4.5, 4.5, 10.3, 0.1], 0xcfe6ff);
    /* rừng, hồ, tượng */
    const trees = [[0.3, -3.6, 1], [1.9, -1.4, 1.15], [0.9, 1.4, 0.9], [3.4, -4.2, 1.05], [4.3, -0.4, 1.2], [5.6, -2.8, 0.95], [2.9, 3.3, 1]].map(t => tree(root, t[0], t[1], t[2]));
    const lakeM = new T.MeshStandardMaterial({ color: 0x3d8fd0, roughness: 0.12, metalness: 0.15 }), lake = new T.Mesh(new T.CylinderGeometry(4.2, 4.2, 0.06, 56), lakeM); lake.position.set(8.8, 0.03, 2.4); lake.scale.z = 0.7; root.add(lake);
    const fs = [0, 1, 2, 3].map(k => { const f = fish(root, [0xff9a2e, 0xffb84d, 0xf06a3a, 0xffd04d][k]); f.scale.setScalar(0.8); f.a = k * 1.7; f.r = 1.2 + k * 0.55; return f; });
    const stM = new T.MeshStandardMaterial({ color: 0xf1ede2, roughness: 0.7 }), statue = new T.Group(); statue.position.set(12.6, 0, -3.6);
    { const mk = (geo, y) => { const m = new T.Mesh(geo, stM); m.position.y = y; m.castShadow = true; statue.add(m); return m; }; statue.add(Lab.box(1.3, 0.8, 1.3, M(0xc9c5ba, 0.9), 0, 0.4, 0));
      statue.parts = [mk(new T.CylinderGeometry(0.3, 0.48, 1.7, 18), 1.65), mk(new T.SphereGeometry(0.36, 18, 14), 2.8), mk(new T.CylinderGeometry(0.14, 0.14, 1.3, 10), 2.0)]; statue.parts[2].rotation.z = Math.PI / 2; } root.add(statue);
    const flow = mkFlows(root, [
      { s: 0, pts: [[-12.3, 6.4, -1], [-12.2, 8, -1], [-11.2, 9.6, -0.8]], toks: [['SO₂', C.SO2]], n: 2 },
      { s: 0, pts: [[-10.4, 7.2, -1], [-10.2, 8.8, -0.8], [-9, 10.2, -0.5]], toks: [['SO₂', C.SO2], ['NO₂', C.NO2]], n: 2 },
      { s: 0, pts: [[-6.2, 0.7, 4.6], [-6.6, 3, 3.6], [-7.4, 6.6, 1.6], [-8.2, 9.4, 0]], toks: [['NO', C.NO], ['NO₂', C.NO2]], n: 3 },
      { s: 1, pts: [[-9.6, 10.2, -0.5], [-6.6, 11, -0.6], [-3.6, 11.4, -0.8]], toks: [['SO₂', C.SO2], ['O₂', C.O2], ['NO₂', C.NO2], ['H₂O', C.H2O]], n: 4 },
      { s: 1, pts: [[-2.4, 12.6, -0.8], [2, 13.4, 0], [7.5, 13.2, 0], [11, 12.6, -0.4]], toks: [['H₂SO₄', C.acid], ['HNO₃', C.HNO3]], n: 4, sp: 1.2 },
      { s: 2, pts: [[1.4, 9.8, 0.6], [1.4, 5, 0.6], [1.4, 0.9, 0.6]], toks: [['H⁺', C.H], ['SO₄²⁻', C.an]], n: 3, sp: 2.4 },
      { s: 2, pts: [[7.6, 9.8, 2], [7.6, 5, 2.2], [7.6, 0.6, 2.4]], toks: [['H⁺', C.H], ['NO₃⁻', C.an]], n: 3, sp: 2.4 },
    ]);
    const lbs = [['Nhà máy, nhiệt điện: SO₂, NOₓ', [-11.2, 3.6, 1.2], 0], ['Xe cộ: NOₓ', [-5.2, 1.8, 4.6], 0], ['Mây chứa H₂SO₄, HNO₃', [4.8, 14.6, 0.6], 1], ['Nước mưa: pH &lt; 5,6', [4.4, 6.4, 3], 2], ['Cây rụng lá, đất bạc màu', [2.6, 4.8, -1], 3], ['Hồ bị acid hóa', [8.8, 1.2, 4.6], 3], ['Tượng đá vôi bị ăn mòn', [12.6, 4.0, -3.6], 3]]
      .map(l => ({ s: l[2], L: ctx.label(l[0], V(l[1][0], l[1][1], l[1][2])) }));
    ctx.view([0, 9, 40], [0, 3.0, 0], { bench: false, min: 8, max: 90 });
    ui.title(P, 'Chu trình hình thành mưa acid', 'Hóa 11 · Nitrogen và sulfur');
    ui.p(P, 'Nước mưa bình thường có pH khoảng <b>5,6</b> do hòa tan CO₂. Khi không khí chứa nhiều <b>SO₂</b> và <b>NOₓ</b>, nước mưa có <b>pH &lt; 5,6</b>, gọi là mưa acid. Bấm <b>▶ Chạy</b> hoặc chọn từng bước trong khung phía dưới.');
    ui.eq(P, '2SO₂ + O₂ → 2SO₃ &nbsp;;&nbsp; SO₃ + H₂O → H₂SO₄<br>4NO₂ + O₂ + 2H₂O → 4HNO₃');
    ui.note(P, 'Khoảng cách đã được thu gọn. Thực tế khí thải có thể bị gió đưa đi <b>hàng trăm kilômét</b> trước khi rơi xuống thành mưa.');
    Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', '<b>Nguồn phát thải:</b> đốt than, dầu mỏ (nhiệt điện, luyện kim) → SO₂; động cơ xe, lò nhiệt độ cao, sấm sét → NO, NO₂. Núi lửa và cháy rừng là nguồn tự nhiên.<br><b>Trong khí quyển:</b> SO₂, NO₂ bị oxi hóa (xúc tác là oxide kim loại trong khói bụi) rồi tan vào hơi nước thành H₂SO₄ và HNO₃.<br><b>Tác hại:</b> cây rụng lá, đất mất dinh dưỡng (Ca²⁺, Mg²⁺ bị rửa trôi); hồ bị acid hóa làm tôm cá chết; ăn mòn công trình: CaCO₃ + H₂SO₄ → CaSO₄ + CO₂ + H₂O; hại đường hô hấp.<br><b>Giải pháp:</b> xử lí khí thải (khử SO₂ bằng sữa vôi), dùng nhiên liệu ít sulfur, bộ chuyển đổi xúc tác cho xe, năng lượng tái tạo.');
    const st = Lab.stepper(ctx, [
      { short: 'Phát thải', title: 'Khí thải SO₂ và NOₓ', dur: 7, desc: 'Nhà máy, nhiệt điện đốt than, dầu thải ra <b>SO₂</b>; động cơ xe và lò nhiệt độ cao thải ra <b>NO, NO₂</b>. <b>Vì sao đốt than, dầu lại sinh ra SO₂?</b>' },
      { short: 'Chuyển hóa', title: 'Chuyển hóa trong khí quyển', dur: 9, desc: 'Gió đưa khí thải lên cao. Ở đó chúng bị oxi hóa rồi tan vào hơi nước:<br><b>2SO₂ + O₂ → 2SO₃; SO₃ + H₂O → H₂SO₄</b><br><b>4NO₂ + O₂ + 2H₂O → 4HNO₃</b>' },
      { short: 'Mưa acid', title: 'Mưa acid rơi xuống', dur: 8, desc: 'Các giọt nước trong mây hòa tan H₂SO₄ và HNO₃ rồi rơi xuống. Nước mưa có <b>pH &lt; 5,6</b>. <b>Ion nào làm nước mưa có tính acid?</b>' },
      { short: 'Tác hại', title: 'Tác hại của mưa acid', dur: 9, desc: '<b>Quan sát rừng cây, hồ nước và bức tượng đá vôi.</b> Mỗi nơi thay đổi thế nào? Viết phương trình mưa acid ăn mòn đá vôi.' },
    ]);
    const cW = new T.Color(0xffffff), cG = new T.Color(0x6d7487), fG = new T.Color(0x2f8f3f), fB = new T.Color(0x9a7a3c), lA = new T.Color(0x3d8fd0), lB = new T.Color(0x8fb6b8), sA = new T.Color(0xf1ede2), sB = new T.Color(0xa9a08a);
    return {
      hudOnly: true,
      update(dt, time) {
        st.tick(dt); flow(st, time);
        const p1 = smooth(st.P(1)), p2 = smooth(st.P(2)), p3 = st.P(3);
        puffs.forEach(m => { const f = (time * 0.28 + m.k / 5) % 1; m.position.set(m.t[0] + f * 1.2, m.t[1] + 0.3 + f * 2.6, m.t[2]); m.scale.setScalar(0.5 + f * 1.3); m.material.opacity = 0.5 * (1 - f) * Math.min(1, f * 6); });
        car.position.y = 0.02 + Math.sin(time * 30) * 0.008;
        cm.color.lerpColors(cW, cG, p1);
        rn.tick(time, 0.75 * p2);
        trees.forEach((t, k) => { const d = smooth(clamp(p3 * 1.5 - k * 0.07)); t.mat.color.lerpColors(fG, fB, d); t.fol.forEach((m, j) => m.scale.setScalar(1 - d * (0.25 + j * 0.2))); });
        lakeM.color.lerpColors(lA, lB, smooth(p3));
        fs.forEach((f, k) => { const d = smooth(clamp(p3 * 1.6 - 0.25 - k * 0.12)); f.a += dt * 0.6 * (1 - d); f.position.set(8.8 + Math.cos(f.a) * f.r, 0.14, 2.4 + Math.sin(f.a) * f.r * 0.6); f.rotation.y = -f.a - Math.PI / 2; f.rotation.x = Math.PI * d; f.mat.color.lerpColors(f.col0, grey, d); });
        { const d = smooth(p3); stM.color.lerpColors(sA, sB, d); stM.roughness = 0.7 + 0.3 * d; statue.parts.forEach(m => { m.scale.x = m.scale.z = 1 - 0.16 * d; }); }
        lbs.forEach(o => { o.L.on = st.i >= o.s; o.L.el.classList.toggle('red', st.i === o.s); o.L.pri = st.i === o.s ? 3 : 0; });
      },
    };
  },
});

/* ---------- Phú dưỡng – tảo nở hoa ---------- */
Lab.register({
  id: 'tao-no-hoa', subject: 'hoa', group: GROUP, icon: '🟢', title: 'Phú dưỡng – tảo nở hoa', desc: 'Dư NO₃⁻, PO₄³⁻ → tảo phủ kín mặt hồ → thiếu oxygen, cá chết',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, M = Lab.mat.matte;
    /* đất, ruộng, nhà */
    root.add(Lab.box(13, 5.6, 9, M(0x7a5a3a, 0.95), -10.5, -2.8, 0, 0.05), Lab.box(13, 0.14, 9, M(0x5f9a4a, 0.95), -10.5, 0.07, 0, 0.02), Lab.box(18.6, 0.7, 9, M(0x6b5234, 0.95), 4.7, -5.25, 0, 0.05), Lab.box(1.4, 5.6, 9, M(0x7a5a3a, 0.95), 13.3, -2.8, 0, 0.05));
    root.add(Lab.box(7.4, 0.1, 5, M(0x8a6a44, 0.95), -9.6, 0.16, -1.6, 0.02));
    const crop = M(0x3fa53f, 0.8); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const c = new T.Mesh(new T.ConeGeometry(0.22, 0.7, 8), crop); c.position.set(-12.8 + i * 1.25, 0.56, -3.4 + j * 1.2); root.add(c); }
    root.add(Lab.box(0.9, 1.1, 0.5, M(0xf4f1e6, 0.7), -5.4, 0.7, -3.2, 0.08)); { const s = Lab.textSprite('NPK', { color: '#c8202f', size: 0.42, stroke: null }); s.position.set(-5.4, 0.8, -2.9); root.add(s); }
    root.add(Lab.box(2.6, 1.8, 2.2, M(0xf0e2c8, 0.8), -14.2, 1.04, 3)); { const r = new T.Mesh(new T.ConeGeometry(2.2, 1.2, 4), M(0xc8402f, 0.7)); r.rotation.y = Math.PI / 4; r.position.set(-14.2, 2.54, 3); r.castShadow = true; root.add(r); }
    root.add(Lab.tube([[-12.9, 0.45, 3], [-9, 0.3, 3], [-5.5, 0.15, 3], [-3.6, -0.25, 3]], 0.2, Lab.mat.metal(0x8a93a6, 0.5), 24));
    root.add(Lab.box(16.6, 4.8, 0.1, M(0xcfe9f7, 0.9), 4.3, -2.5, -4.45, 0.01));
    /* nước hồ, tảo */
    const wM = new T.MeshStandardMaterial({ color: 0x4aa3df, transparent: true, opacity: 0.3, roughness: 0.1, depthWrite: false }), water = new T.Mesh(new T.BoxGeometry(16.6, 4.75, 8.9), wM); water.position.set(4.3, -2.52, 0); water.renderOrder = 5; root.add(water);
    const aM = new T.MeshStandardMaterial({ color: 0x3f9d2f, transparent: true, opacity: 0, roughness: 0.9 }), algae = new T.Mesh(new T.BoxGeometry(16.6, 0.16, 8.9), aM); algae.position.set(4.3, -0.06, 0); algae.renderOrder = 6; root.add(algae);
    const clM = new T.MeshStandardMaterial({ color: 0x4fb035, roughness: 0.9 }), clG = new T.SphereGeometry(0.3, 10, 8), clumps = []; for (let k = 0; k < 70; k++) { const m = new T.Mesh(clG, clM); m.position.set(-3.6 + Math.random() * 15.8, -0.02 - Math.random() * 0.5, -4.2 + Math.random() * 8.4); m.s = 0.5 + Math.random() * 0.9; m.d = Math.random() * 0.6; m.scale.setScalar(0.001); root.add(m); clumps.push(m); }
    /* mặt trời, tia sáng */
    const sun = new T.Mesh(new T.SphereGeometry(1.1, 24, 16), new T.MeshBasicMaterial({ color: 0xffd84a })); sun.position.set(6, 10.5, -3); root.add(sun);
    const rayA = new T.MeshBasicMaterial({ color: 0xffdc50, transparent: true, opacity: 0.6, depthWrite: false }), rayB = new T.MeshBasicMaterial({ color: 0xffdc50, transparent: true, opacity: 0.6, depthWrite: false }), under = [];
    for (let k = 0; k < 6; k++) { const x = -1.5 + k * 2.6, a = new T.Mesh(new T.CylinderGeometry(0.1, 0.16, 9, 8), rayA); a.position.set(x, 4.5, -1.5); a.renderOrder = 3; const b = new T.Mesh(new T.CylinderGeometry(0.16, 0.22, 1, 8), rayB); b.position.x = x; b.position.z = -1.5; b.renderOrder = 3; root.add(a, b); under.push(b); }
    /* cây thủy sinh, cá, O2 */
    const plM = new T.MeshStandardMaterial({ color: 0x2fa05a, roughness: 0.8 }), plants = []; for (let k = 0; k < 9; k++) { const g = new T.Group(); g.position.set(-2.6 + k * 1.75 + (k % 2) * 0.4, -4.9, -2.6 + (k * 2.3) % 5.4); for (let j = 0; j < 3; j++) { const c = new T.Mesh(new T.ConeGeometry(0.16, 1.5 + j * 0.35, 8), plM); c.position.set((j - 1) * 0.28, (1.5 + j * 0.35) / 2, 0); c.rotation.z = (1 - j) * 0.14; g.add(c); } root.add(g); plants.push(g); }
    const fs = [0, 1, 2, 3, 4, 5].map(k => { const f = fish(root, [0xff9a2e, 0xffb84d, 0xf06a3a, 0xffd04d, 0xff8a5a, 0xf4a020][k]); f.a = k * 1.1; f.c = [-0.5 + k * 2.1, -1.6 - (k % 3) * 0.95, -1.8 + (k % 4) * 1.2]; f.r = 1.3 + (k % 3) * 0.5; f.v = 0.5 + (k % 3) * 0.14; f.sx = [0.2, 3.2, 6.4, 9.4, 11.2, 1.8][k]; return f; });
    const o2 = [0, 1, 2, 3, 4, 5, 6].map(k => { const s = Lab.textSprite('O₂', { bg: C.O2, size: 0.5 }); s.material.depthTest = false; s.renderOrder = 9; s.b = [-2 + k * 2.2, -1.2 - (k * 1.37) % 3.2, 2.6 - (k % 3) * 0.8]; root.add(s); return s; });
    /* mây mưa trên ruộng */
    const cm = new T.MeshStandardMaterial({ color: 0x9aa2b5, roughness: 1, transparent: true, opacity: 0 }), cl = cloud(root, -10, 8.4, -1.5, 1.3, cm), rn = rain(root, 150, [-15.5, -5, -4.2, 1.5, 7.4, 0.2], 0xcfe6ff);
    const flow = mkFlows(root, [
      { s: 1, pts: [[-10, 0.5, -1.6], [-7, 0.5, -1.2], [-4.4, 0.3, -0.8], [-2.6, -0.9, -0.5], [0.4, -2.2, -0.4]], toks: [['NO₃⁻', C.N], ['PO₄³⁻', C.Pp], ['NH₄⁺', C.N]], n: 4, sp: 1.3 },
      { s: 1, pts: [[-12.6, 0.9, 3], [-8, 0.7, 3], [-4, 0.2, 3], [-2, -1.4, 2.6], [1.2, -3, 2.2]], toks: [['PO₄³⁻', C.Pp], ['NH₄⁺', C.N]], n: 4, sp: 1.3 },
      { s: 3, pts: [[2.6, -0.5, 1], [2.6, -2.6, 1], [2.6, -4.5, 1]], toks: [['xác tảo', C.dead]], n: 2, sp: 0.7, size: 0.5 },
      { s: 3, pts: [[8.4, -0.5, -1], [8.4, -2.6, -1], [8.4, -4.5, -1]], toks: [['xác tảo', C.dead]], n: 2, sp: 0.7, size: 0.5 },
    ]);
    const lbs = [['Ruộng bón dư phân đạm, lân', [-9.6, 2.0, -1.6], 1], ['Nước thải sinh hoạt', [-14.2, 3.9, 3], 1], ['Tảo phủ kín mặt hồ', [5, 1.1, 2], 2], ['Vi khuẩn phân hủy xác tảo, dùng hết O₂', [5.4, -4.3, 3.6], 3]].map(l => ({ s: l[2], L: ctx.label(l[0], V(l[1][0], l[1][1], l[1][2])) }));
    const gO = ctx.label('', V(11.6, 3.6, 0)), gL = ctx.label('', V(11.6, 2.2, 0)); gO.pri = gL.pri = 4;
    ctx.view([-1.5, 4, 41], [-1.5, -2.2, 0], { bench: false, min: 8, max: 90 });
    ui.title(P, 'Phú dưỡng – tảo nở hoa', 'Hóa 11 · Nitrogen và sulfur');
    ui.p(P, 'Hồ được <b>cắt dọc</b> để nhìn thấy bên trong. Khi nước nhận quá nhiều hợp chất của <b>nitrogen</b> và <b>phosphorus</b>, tảo phát triển bùng nổ. Hiện tượng này gọi là <b>phú dưỡng</b>. Bấm <b>▶ Chạy</b> hoặc chọn từng bước trong khung phía dưới.');
    ui.eq(P, 'Dư NO₃⁻, NH₄⁺, PO₄³⁻ → tảo nở hoa → thiếu O₂ → cá chết');
    ui.note(P, 'Hai số đo góc trên bên phải (O₂ hòa tan, ánh sáng tới đáy) là <b>số minh họa</b> cho xu hướng, không phải số đo thực tế của một hồ cụ thể.');
    Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', '<b>Dấu hiệu phú dưỡng:</b> hàm lượng nitrogen trong nước trên khoảng 300 μg/L và phosphorus trên khoảng 20 μg/L (theo SGK).<br><b>Nguồn dinh dưỡng:</b> phân bón dư thừa bị rửa trôi; nước thải sinh hoạt, chăn nuôi, công nghiệp chưa xử lí.<br><b>Chuỗi hậu quả:</b> tảo phủ kín mặt nước → ánh sáng không xuống tới đáy → thực vật thủy sinh chết → tảo chết hàng loạt → vi khuẩn phân hủy xác tảo tiêu thụ O₂ hòa tan → cá, tôm chết ngạt; nước đục, hôi, có thể chứa độc tố của tảo.<br><b>Giải pháp:</b> bón phân đúng liều, đúng lúc; xử lí nước thải trước khi xả; trồng dải cây ven hồ để giữ dinh dưỡng; vớt tảo, sục khí.');
    const st = Lab.stepper(ctx, [
      { short: 'Hồ khỏe mạnh', title: 'Hồ nước bình thường', dur: 6, desc: 'Nước trong, ánh sáng xuống tới đáy, cây thủy sinh quang hợp tạo O₂. <b>Điều gì giúp cá sống tốt trong hồ này?</b>' },
      { short: 'Dư dinh dưỡng', title: 'Chất dinh dưỡng đổ vào hồ', dur: 9, desc: 'Mưa rửa trôi <b>phân bón dư</b> từ ruộng; nước thải sinh hoạt chảy thẳng xuống hồ. <b>Những ion nào theo nước vào hồ? Sinh vật nào dùng chúng làm thức ăn?</b>' },
      { short: 'Tảo nở hoa', title: 'Tảo phát triển bùng nổ', dur: 9, desc: 'Tảo sinh sôi, phủ kín mặt hồ thành lớp váng xanh. <b>Quan sát các tia sáng và cây dưới đáy: chuyện gì xảy ra?</b>' },
      { short: 'Thiếu oxygen', title: 'Tảo chết, nước cạn oxygen', dur: 10, desc: 'Tảo chết chìm xuống đáy, bị vi khuẩn phân hủy. <b>Vì sao tảo chết lại làm cá chết theo?</b> Theo dõi số đo O₂ hòa tan.' },
    ]);
    const wA = new T.Color(0x4aa3df), wB = new T.Color(0x5f8f3a), wC = new T.Color(0x86913f), pG = new T.Color(0x2fa05a), pB = new T.Color(0x7a6a3a), tc = new T.Color();
    return {
      hudOnly: true,
      update(dt, time) {
        st.tick(dt); flow(st, time);
        const p1 = st.P(1), p2 = st.P(2), p3 = st.P(3), g = smooth(p2), d3 = smooth(p3);
        const rainOn = st.i === 1 ? smooth(clamp(p1 * 4)) * (1 - smooth(clamp((p1 - 0.85) / 0.15))) : 0; cm.opacity = rainOn; cl.visible = rainOn > 0.01; rn.tick(time, 0.7 * rainOn);
        aM.opacity = 0.93 * g; algae.visible = g > 0.01; aM.color.lerpColors(tc.set(0x3f9d2f), wC, d3 * 0.6);
        clumps.forEach(m => m.scale.setScalar(Math.max(0.001, m.s * smooth(clamp(p2 * 1.6 - m.d)))));
        wM.color.lerpColors(wA, wB, g * 0.75).lerp(wC, d3 * 0.7); wM.opacity = 0.3 + 0.14 * g + 0.06 * d3;
        const light = 1 - 0.95 * g; rayB.opacity = 0.6 * light; under.forEach(b => { const len = 4.8 * Math.max(0.04, light); b.scale.y = len; b.position.y = -len / 2; });
        plants.forEach((p, k) => { const d = smooth(clamp(p2 * 1.4 - 0.4 - k * 0.03)); p.scale.y = 1 - 0.6 * d; p.rotation.z = Math.sin(time * 1.2 + k) * 0.08 * (1 - d) + 0.5 * d * (k % 2 ? 1 : -1); }); plM.color.lerpColors(pG, pB, smooth(clamp(p2 * 1.4 - 0.4)));
        fs.forEach((f, k) => { const d = smooth(clamp(p3 * 1.7 - 0.3 - k * 0.11)); f.a += dt * f.v * (1 - d);
          const x = f.c[0] + Math.cos(f.a) * f.r, y = f.c[1] + Math.sin(f.a * 2) * 0.2, z = f.c[2] + Math.sin(f.a) * f.r * 0.5;
          f.position.set(lerp(x, f.sx, d), lerp(y, 0.16, d), z); f.rotation.y = -f.a - Math.PI / 2; f.rotation.x = Math.PI * d; f.mat.color.lerpColors(f.col0, grey, d); });
        o2.forEach((s, k) => { s.position.set(s.b[0] + Math.sin(time * 0.5 + k) * 0.5, s.b[1] + Math.sin(time * 0.8 + k * 2) * 0.25, s.b[2]); const a = clamp(1 - d3 * 1.5 + k * 0.08); s.visible = a > 0.02 && k < 7 - Math.floor(d3 * 6.5); s.material.opacity = a; });
        const oxy = 8 - 0.8 * g - 5.9 * d3; gO.el.innerHTML = 'O₂ hòa tan: <b>' + fm(oxy) + ' mg/L</b>'; gO.el.classList.toggle('red', oxy < 4); gL.el.innerHTML = 'Ánh sáng tới đáy: <b>' + Math.round(light * 100) + '%</b>';
        lbs.forEach(o => { o.L.on = st.i >= o.s; o.L.el.classList.toggle('red', st.i === o.s); o.L.pri = st.i === o.s ? 3 : 0; });
      },
    };
  },
});
})();
