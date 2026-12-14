/* Hóa 11 – Sản xuất HNO3 (phương pháp Ostwald) và H2SO4 (phương pháp tiếp xúc): sơ đồ dây chuyền 3D, dòng chất chạy trong ống */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui;
const GROUP = 'Hóa 11 · Nitrogen và sulfur';
const C = { NH3: '#2f6fd0', O2: '#d6453d', air: '#6c7a96', NO: '#7d8596', NO2: '#a8521c', H2O: '#1f9fc4', HNO3: '#d98a00', S: '#c9a400', SO2: '#b08a00', SO3: '#e07b1a', acid: '#7a4bc2', oleum: '#5a2d91' };
const shellM = (col, op = 0.24) => new T.MeshStandardMaterial({ color: col, transparent: true, opacity: op, roughness: 0.25, metalness: 0.25, side: T.DoubleSide, depthWrite: false });
const glowM = col => new T.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1, roughness: 0.6 });
const gasM = col => new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false });

function plant(cfg) {
  return function build(ctx) {
    const root = ctx.root, P = ctx.panel;
    const steel = Lab.mat.metal(0x9aa6b8, 0.35), dark = Lab.mat.matte(0x2b3350, 0.7);
    root.add(Lab.box(35, 0.3, 9, Lab.mat.matte(0x33406a, 0.9), cfg.cx, -0.15, 0, 0.1));
    const K = {
      root, steel, dark,
      tower(x, r, hh, col = 0xb8c4d8, y0 = 0.6) {   // tháp đứng, vỏ trong để nhìn thấy bên trong
        const g = new T.Group(); g.position.set(x, 0, 0);
        const sh = new T.Mesh(new T.CylinderGeometry(r, r, hh, 40, 1, true), shellM(col)); sh.position.y = y0 + hh / 2; sh.renderOrder = 6;
        const dome = new T.Mesh(new T.SphereGeometry(r, 40, 12, 0, 6.2832, 0, 1.5708), sh.material); dome.scale.y = 0.45; dome.position.y = y0 + hh; dome.renderOrder = 6;
        g.add(sh, dome, Lab.cyl(r * 1.04, y0, dark, 0, y0 / 2, 0, 40));
        for (const y of [y0 + 0.05, y0 + hh]) { const ring = new T.Mesh(new T.TorusGeometry(r, 0.06, 8, 48), steel); ring.rotation.x = Math.PI / 2; ring.position.y = y; g.add(ring); }
        root.add(g); return g;
      },
      drum(x, y, r, len, col = 0xb8c4d8) {          // thiết bị nằm ngang
        const g = new T.Group(); g.position.set(x, y, 0);
        const sh = new T.Mesh(new T.CylinderGeometry(r, r, len, 40, 1, true), shellM(col)); sh.rotation.z = Math.PI / 2; sh.renderOrder = 6; g.add(sh);
        for (const s of [-1, 1]) { const cap = new T.Mesh(new T.SphereGeometry(r, 32, 12, 0, 6.2832, 0, 1.5708), sh.material); cap.scale.y = 0.4; cap.rotation.z = -s * Math.PI / 2; cap.position.x = s * len / 2; cap.renderOrder = 6; g.add(cap);
          g.add(Lab.box(0.5, y - r * 0.55, r * 1.5, dark, s * len * 0.3, -(y + r * 0.55) / 2, 0)); }
        root.add(g); return g;
      },
      tank(x, r, hh, col, op = 0.8) {              // bể chứa hở, có mực chất lỏng
        const b = Lab.beaker(r, hh); b.position.set(x, 0, 0); root.add(b); const l = new Lab.Liquid(b.profile, col, op); b.add(l.mesh); b.liq = l; return b;
      },
      disc(g, r, y, hh, mat) { const m = new T.Mesh(new T.CylinderGeometry(r, r, hh, 36), mat); m.position.y = y; g.add(m); return m; },
      gas(g, r, hh, y, col, horiz) { const m = new T.Mesh(new T.CylinderGeometry(r, r, hh, 28), gasM(col)); m.position.y = y; if (horiz) m.rotation.z = Math.PI / 2; m.renderOrder = 3; g.add(m); return m; },
    };
    const extra = cfg.setup(K);
    /* ống và dòng chất */
    const flows = cfg.flows.map(f => {
      const pipe = Lab.tube(f.pts, f.r || 0.15, steel, 48); if (f.pipe === false) pipe.visible = false; root.add(pipe);
      const len = pipe.curve.getLength(), n = Math.max(2, f.n || Math.round(len / 2.6)), sp = [];
      for (let j = 0; j < n; j++) { const tk = f.toks[j % f.toks.length], s = Lab.textSprite(tk[0], { bg: tk[1], size: f.size || cfg.tok || 0.62 }); s.material.depthTest = false; s.renderOrder = 9; s.visible = false; root.add(s); sp.push(s); }
      return { f, curve: pipe.curve, len, sp };
    });
    const labs = cfg.labels.map(l => ({ l, L: ctx.label(l.t, V(l.at[0], l.at[1], l.at[2])) }));
    ctx.view(cfg.cam, cfg.tgt, { bench: false, min: 8, max: 80 });
    ui.title(P, cfg.title, cfg.sub);
    cfg.panel(P);
    const st = Lab.stepper(ctx, cfg.steps);
    return {
      hudOnly: true,
      update(dt, time) {
        st.tick(dt);
        for (const w of flows) {
          const s = w.f.s, on = (w.f.e === undefined || st.i <= w.f.e) && (st.i > s || (st.i === s && st.t > 0)), front = st.i > s ? 9 : st.t * 3;
          w.sp.forEach((m, j) => { const u = (time * (w.f.sp || 2.2) / w.len + j / w.sp.length) % 1; m.visible = on && u < front; if (m.visible) { m.position.copy(w.curve.getPointAt(u)); m.material.opacity = clamp(Math.min(u, 1 - u) * 12); } });
        }
        labs.forEach(o => { const act = o.l.s === st.i; o.L.el.classList.toggle('red', act); o.L.pri = act ? 3 : 0; });
        extra(st, time, dt);
      },
    };
  };
}

Lab.plant = plant;

/* ---------- HNO3: phương pháp Ostwald ---------- */
Lab.register({
  id: 'san-xuat-hno3', subject: 'hoa', group: GROUP, icon: '🏭', title: 'Sản xuất HNO₃', desc: 'Dây chuyền Ostwald: NH₃ → NO → NO₂ → HNO₃',
  build: plant({
    title: 'Sản xuất nitric acid', sub: 'Hóa 11 · Phương pháp Ostwald (oxi hóa ammonia)', cx: -0.7, cam: [-0.9, 10, 45], tgt: [-0.9, 1.6, 0],
    setup(K) {
      K.drum(-11, 2.3, 1.0, 2.4);
      const conv = K.tower(-5.5, 1.5, 5.2), gauze = K.disc(conv, 1.42, 4.3, 0.08, glowM(0xff7a1a)), hot = K.gas(conv, 1.4, 3.4, 2.5, 0xff6a20);
      const ox = K.drum(-0.2, 1.9, 1.2, 4.2), brown = K.gas(ox, 1.12, 4.1, 0, 0x9a4a12, true);
      for (let k = 0; k < 5; k++) { const c = new T.Mesh(new T.TorusGeometry(0.75, 0.07, 8, 28), K.steel); c.rotation.y = Math.PI / 2; c.position.x = -1.6 + k * 0.8; ox.add(c); }   // ống xoắn làm nguội
      const ab = K.tower(7.2, 1.6, 9), abGas = K.gas(ab, 1.5, 8.6, 5.1, 0x9a4a12);
      for (let k = 0; k < 5; k++) K.disc(ab, 1.52, 2.4 + k * 1.4, 0.07, Lab.mat.matte(0x7f8aa3, 0.6));     // đĩa/đệm
      const pool = K.disc(ab, 1.5, 0.95, 0.6, Lab.mat.liquid(0xe8c36a, 0.75)); pool.visible = false;
      const dr = [-0.8, 0, 0.8].map(dx => { const d = Lab.drops(K.root, 0x9fd4f0, 5); d.dx = dx; return d; });
      const tank = K.tank(13.1, 1.5, 2.6, 0xe8c36a, 0.7);
      return (st, time) => {
        const p1 = st.P(1), p2 = st.P(2), p3 = st.P(3), p4 = st.P(4);
        gauze.material.emissiveIntensity = st.i >= 1 ? 0.9 + 0.35 * Math.sin(time * 5) : 0.08; gauze.material.color.set(st.i >= 1 ? 0xff7a1a : 0xb9bcc4); gauze.material.emissive.set(st.i >= 1 ? 0xff5a10 : 0x333333);
        hot.material.opacity = 0.16 * smooth(p1);
        brown.material.opacity = 0.42 * smooth(p2);
        abGas.material.opacity = 0.3 * smooth(p3) * (1 - 0.55 * smooth(p4)); abGas.scale.y = lerp(0.2, 1, smooth(p3)); abGas.position.y = 0.8 + 4.3 * abGas.scale.y;
        dr.forEach((d, k) => d.put(7.2 + d.dx, 9.2, 1.3, (k - 1) * 0.5, time + k * 0.3, st.i >= 3, 0.8));
        pool.visible = st.i >= 3; tank.liq.set(0.05, 0.05 + 2.0 * smooth(p4));
      };
    },
    flows: [
      { s: 0, pts: [[-16.5, 3.4, 1], [-13.6, 3.4, 1], [-12.6, 2.9, 0.6], [-12.0, 2.5, 0.3]], toks: [['NH₃', C.NH3]] },
      { s: 0, pts: [[-16.5, 1.3, -1], [-13.6, 1.3, -1], [-12.6, 1.8, -0.6], [-12.0, 2.1, -0.3]], toks: [['O₂', C.O2], ['N₂', C.air]] },
      { s: 1, pts: [[-9.7, 2.3, 0], [-8.5, 2.4, 0], [-8.3, 4.5, 0], [-8.2, 7.6, 0], [-6.6, 8.2, 0], [-5.5, 7.8, 0], [-5.5, 6.6, 0]], toks: [['NH₃', C.NH3], ['O₂', C.O2]], n: 5 },
      { s: 1, pts: [[-5.5, 6.2, 0], [-5.5, 4.6, 0]], toks: [['NH₃', C.NH3], ['O₂', C.O2]], pipe: false, n: 2, sp: 1.2 },
      { s: 1, pts: [[-5.5, 4.0, 0], [-5.5, 2.2, 0], [-4.9, 1.5, 0], [-4.0, 1.4, 0], [-2.5, 1.7, 0]], toks: [['NO', C.NO], ['H₂O', C.H2O]], n: 3 },
      { s: 2, pts: [[-1.5, 7.2, 0], [-1.5, 5, 0], [-1.5, 3.2, 0]], toks: [['O₂', C.O2]], n: 2 },
      { s: 2, pts: [[-2.0, 1.9, 0], [0, 1.9, 0], [1.7, 1.9, 0]], toks: [['NO', C.NO], ['NO₂', C.NO2], ['NO₂', C.NO2]], pipe: false, n: 3, sp: 1.3 },
      { s: 3, pts: [[2.0, 1.9, 0], [3.4, 1.9, 0], [4.6, 1.7, 0], [5.7, 1.7, 0]], toks: [['NO₂', C.NO2], ['O₂', C.O2]], n: 2 },
      { s: 3, pts: [[7.2, 1.8, 0.9], [7.2, 5, 0.9], [7.2, 8.4, 0.9]], toks: [['NO₂', C.NO2]], pipe: false, n: 3, sp: 1.2 },
      { s: 3, pts: [[11.8, 11.4, 0], [9.2, 11.4, 0], [7.6, 11.3, 0], [7.2, 10.6, 0], [7.2, 9.7, 0]], toks: [['H₂O', C.H2O]], n: 2 },
      { s: 4, pts: [[8.8, 1.2, 0], [10.0, 1.2, 0], [11.0, 1.2, 0], [11.7, 1.2, 0]], toks: [['HNO₃', C.HNO3]], n: 2, sp: 1.4 },
    ],
    labels: [
      { t: 'NH₃ và không khí', at: [-15.5, 4.6, 0], s: 0 }, { t: 'Tháp oxi hóa (lưới Pt–Rh, 850–900 °C)', at: [-5.5, 8.6, 0], s: 1 },
      { t: 'Làm nguội, oxi hóa NO', at: [-0.2, 4.2, 0], s: 2 }, { t: 'Tháp hấp thụ', at: [7.2, 12.2, 0], s: 3 }, { t: 'HNO₃ 60–68%', at: [13.1, 3.6, 0], s: 4 },
    ],
    steps: [
      { short: 'Nguyên liệu', title: 'Ammonia và không khí', dur: 6, desc: 'Khí NH₃ được trộn với <b>không khí dư</b> (nguồn O₂) đã lọc sạch bụi. <b>Vì sao phải lọc sạch hỗn hợp khí trước khi đưa vào tháp?</b>' },
      { short: 'Oxi hóa NH₃', title: 'Oxi hóa ammonia trên xúc tác', dur: 8, desc: 'Hỗn hợp đi qua <b>lưới Pt–Rh</b> nung đỏ ở 850–900 °C:<br><b>4NH₃ + 5O₂ → 4NO + 6H₂O</b>. Số oxi hóa của nitrogen thay đổi thế nào?' },
      { short: 'NO → NO₂', title: 'Oxi hóa NO thành NO₂', dur: 8, desc: 'Khí được làm nguội rồi gặp thêm không khí:<br><b>2NO + O₂ → 2NO₂</b>. <b>Màu của hỗn hợp khí thay đổi ra sao?</b>' },
      { short: 'Hấp thụ', title: 'Hấp thụ NO₂ bằng nước', dur: 9, desc: 'NO₂ đi từ dưới lên, nước tưới từ trên xuống (ngược chiều), có mặt O₂:<br><b>4NO₂ + O₂ + 2H₂O → 4HNO₃</b>. Vì sao cho hai dòng đi ngược chiều nhau?' },
      { short: 'Sản phẩm', title: 'Dung dịch nitric acid', dur: 6, desc: 'Dung dịch HNO₃ chảy ra ở đáy tháp, nồng độ khoảng <b>60–68%</b>. Muốn đặc hơn phải chưng cất với H₂SO₄ đặc.' },
    ],
    panel(P) {
      ui.p(P, 'Trong công nghiệp, nitric acid được sản xuất từ <b>ammonia</b> qua ba giai đoạn. Bấm <b>▶ Chạy</b> hoặc chọn từng bước trong khung phía dưới. Các ô chữ chạy trong ống cho biết <b>chất nào đang đi qua</b> đoạn ống đó.');
      ui.eq(P, 'NH₃ → NO → NO₂ → HNO₃');
      ui.note(P, 'Vỏ thiết bị được vẽ trong suốt để nhìn thấy bên trong. Kích thước và số thiết bị đã được giản lược.');
      Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', '<b>1.</b> Bụi và tạp chất làm <b>ngộ độc xúc tác</b> Pt–Rh.<br><b>2.</b> N từ −3 (NH₃) lên +2 (NO): NH₃ là chất khử, O₂ là chất oxi hóa. Phản ứng tỏa nhiệt nên lưới tự duy trì nhiệt độ.<br><b>3.</b> NO không màu → NO₂ <b>màu nâu đỏ</b>. Phản ứng tỏa nhiệt, thuận lợi ở nhiệt độ thấp nên phải làm nguội.<br><b>4.</b> Ngược chiều giúp khí và lỏng tiếp xúc tốt, hấp thụ triệt để hơn. N từ +4 lên +5.<br><b>Tổng quát:</b> NH₃ + 2O₂ → HNO₃ + H₂O.');
    },
  }),
});

/* ---------- H2SO4: phương pháp tiếp xúc ---------- */
Lab.register({
  id: 'san-xuat-h2so4', subject: 'hoa', group: GROUP, icon: '🏭', title: 'Sản xuất H₂SO₄', desc: 'Phương pháp tiếp xúc: S → SO₂ → SO₃ → oleum → H₂SO₄',
  build: plant({
    title: 'Sản xuất sulfuric acid', sub: 'Hóa 11 · Phương pháp tiếp xúc', cx: -1.2, cam: [-0.8, 10, 45], tgt: [-0.8, 1.6, 0],
    setup(K) {
      const fur = K.drum(-11.2, 2.4, 1.6, 3.6, 0xd8b8a0), fl = [];
      for (let k = 0; k < 5; k++) { const c = new T.Mesh(new T.ConeGeometry(0.42, 1.7, 14), new T.MeshBasicMaterial({ color: k % 2 ? 0x6fa8ff : 0x3f7bff, transparent: true, opacity: 0, depthWrite: false })); c.rotation.z = -Math.PI / 2; c.position.set(-0.9 + (k % 2) * 0.5, (k - 2) * 0.32, (k % 3 - 1) * 0.4); c.renderOrder = 4; fur.add(c); fl.push(c); }
      const melt = new T.Mesh(new T.CylinderGeometry(1.5, 1.5, 3.4, 28, 1, false, Math.PI * 0.75, Math.PI * 0.5), Lab.mat.matte(0xe3b600, 0.5)); melt.rotation.z = Math.PI / 2; fur.add(melt);
      const conv = K.tower(-5, 1.8, 7.8), beds = [0, 1, 2, 3].map(k => K.disc(conv, 1.7, 2.0 + k * 1.7, 0.4, new T.MeshStandardMaterial({ color: 0xc9952a, emissive: 0xff5a10, emissiveIntensity: 0, roughness: 0.8 })));
      const ab = K.tower(2.2, 1.5, 8.4); for (let k = 0; k < 4; k++) K.disc(ab, 1.42, 2.6 + k * 1.5, 0.07, Lab.mat.matte(0x7f8aa3, 0.6));
      const mist = K.gas(ab, 1.4, 7.6, 4.6, 0xffffff), pool = K.disc(ab, 1.4, 0.95, 0.6, Lab.mat.liquid(0x8b6fc0, 0.8)); pool.visible = false;
      const dr = [-0.7, 0, 0.7].map(dx => { const d = Lab.drops(K.root, 0xb9a2e6, 5); d.dx = dx; return d; });
      const ol = K.tank(7.6, 1.3, 2.4, 0x8b6fc0, 0.85), dil = K.tank(12.6, 1.6, 2.8, 0xcdbcf0, 0.7), wd = Lab.drops(K.root, 0x9fd4f0, 4);
      return (st, time) => {
        const p0 = st.P(0), p1 = st.P(1), p2 = st.P(2), p3 = st.P(3);
        fl.forEach((c, k) => { c.material.opacity = 0.75 * smooth(clamp(p0 * 3)); c.scale.setScalar(0.85 + 0.25 * Math.sin(time * 9 + k * 1.7)); });
        beds.forEach((b, k) => b.material.emissiveIntensity = st.i >= 1 ? smooth(clamp(p1 * 2 - (3 - k) * 0.2)) * (0.5 + 0.12 * Math.sin(time * 3 + k)) : 0);
        mist.material.opacity = 0.14 * smooth(p2);
        dr.forEach((d, k) => d.put(2.2 + d.dx, 8.6, 1.3, (k - 1) * 0.5, time + k * 0.3, st.i >= 2, 0.8));
        pool.visible = st.i >= 2; ol.liq.set(0.05, 0.05 + 1.7 * smooth(p2));
        wd.put(12.6, 6.6, 2.4, 0, time, st.i >= 3, 1.2); dil.liq.set(0.05, 0.05 + 2.2 * smooth(p3));
      };
    },
    flows: [
      { s: 0, pts: [[-16.8, 4.4, 0.8], [-14.4, 4.4, 0.8], [-13.5, 3.6, 0.5], [-13.0, 3.0, 0.3]], toks: [['S (lỏng)', C.S]] },
      { s: 0, pts: [[-16.8, 1.3, -0.8], [-14.4, 1.3, -0.8], [-13.5, 1.8, -0.5], [-13.0, 2.1, -0.3]], toks: [['O₂', C.O2], ['N₂', C.air]] },
      { s: 0, pts: [[-12.2, 2.5, 0], [-10.2, 2.5, 0]], toks: [['SO₂', C.SO2]], pipe: false, n: 2, sp: 1.2 },
      { s: 1, pts: [[-9.3, 2.4, 0], [-8.3, 2.5, 0], [-8.1, 5, 0], [-8.0, 9.6, 0], [-6.4, 10.3, 0], [-5, 10.0, 0], [-5, 9.0, 0]], toks: [['SO₂', C.SO2], ['O₂', C.O2]], n: 5 },
      { s: 1, pts: [[-5, 8.2, 0.9], [-5, 5, 0.9], [-5, 1.6, 0.9]], toks: [['SO₂', C.SO2], ['SO₂', C.SO2], ['SO₃', C.SO3], ['SO₃', C.SO3]], pipe: false, n: 4, sp: 1.2 },
      { s: 2, pts: [[-3.2, 1.3, 0], [-1.8, 1.3, 0], [-0.4, 1.4, 0], [0.7, 1.5, 0]], toks: [['SO₃', C.SO3]], n: 2 },
      { s: 2, pts: [[2.2, 1.8, 0.9], [2.2, 5, 0.9], [2.2, 8, 0.9]], toks: [['SO₃', C.SO3]], pipe: false, n: 3, sp: 1.2 },
      { s: 2, pts: [[6.6, 10.8, 0], [4.2, 10.8, 0], [2.6, 10.7, 0], [2.2, 10.0, 0], [2.2, 9.1, 0]], toks: [['H₂SO₄ 98%', C.acid]], n: 2 },
      { s: 2, pts: [[3.7, 1.2, 0], [4.8, 1.2, 0], [5.6, 1.2, 0], [6.4, 1.2, 0]], toks: [['oleum', C.oleum]], n: 1, sp: 1.4 },
      { s: 3, pts: [[8.9, 1.0, 0], [9.8, 1.0, 0], [10.4, 1.0, 0], [11.1, 1.0, 0]], toks: [['oleum', C.oleum]], n: 1, sp: 1.4 },
      { s: 3, pts: [[15.6, 7.4, 0], [13.6, 7.4, 0], [12.8, 7.3, 0], [12.6, 6.6, 0]], toks: [['H₂O', C.H2O]], n: 1, sp: 1.4 },
    ],
    labels: [
      { t: 'Lò đốt sulfur', at: [-11.2, 5.0, 0], s: 0 }, { t: 'Tháp tiếp xúc (V₂O₅, 450–500 °C)', at: [-5, 11.4, 0], s: 1 },
      { t: 'Tháp hấp thụ', at: [2.2, 11.9, 0], s: 2 }, { t: 'Oleum H₂SO₄·nSO₃', at: [7.6, 3.5, 0], s: 2 }, { t: 'H₂SO₄ đặc', at: [12.6, 3.9, 0], s: 3 },
    ],
    steps: [
      { short: 'Tạo SO₂', title: 'Đốt nguyên liệu tạo SO₂', dur: 7, desc: 'Sulfur nóng chảy được phun vào lò, cháy trong không khí khô: <b>S + O₂ → SO₂</b>.<br>Nếu dùng quặng pyrite: 4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂.' },
      { short: 'SO₂ → SO₃', title: 'Oxi hóa SO₂ thành SO₃', dur: 9, desc: 'Hỗn hợp SO₂ và O₂ đi qua các lớp xúc tác <b>V₂O₅</b> ở 450–500 °C:<br><b>2SO₂ + O₂ ⇌ 2SO₃</b> (ΔH &lt; 0). <b>Phản ứng tỏa nhiệt, vì sao không hạ nhiệt độ thật thấp?</b>' },
      { short: 'Hấp thụ SO₃', title: 'Hấp thụ SO₃ tạo oleum', dur: 9, desc: 'SO₃ đi từ dưới lên, <b>H₂SO₄ 98%</b> tưới từ trên xuống:<br><b>H₂SO₄ + nSO₃ → H₂SO₄·nSO₃</b> (oleum). <b>Vì sao không dùng nước để hấp thụ SO₃?</b>' },
      { short: 'Pha loãng', title: 'Pha loãng oleum', dur: 7, desc: 'Oleum được pha với lượng nước thích hợp để thu sulfuric acid đặc:<br><b>H₂SO₄·nSO₃ + nH₂O → (n + 1)H₂SO₄</b>.' },
    ],
    panel(P) {
      ui.p(P, 'Sulfuric acid được sản xuất theo <b>phương pháp tiếp xúc</b>, gồm ba giai đoạn chính. Bấm <b>▶ Chạy</b> hoặc chọn từng bước trong khung phía dưới. Các ô chữ chạy trong ống cho biết <b>chất nào đang đi qua</b> đoạn ống đó.');
      ui.eq(P, 'S (hoặc FeS₂) → SO₂ → SO₃ → H₂SO₄·nSO₃ → H₂SO₄');
      ui.note(P, 'Vỏ thiết bị được vẽ trong suốt để nhìn thấy bên trong. Kích thước và số thiết bị đã được giản lược (bỏ qua nồi hơi thu hồi nhiệt, tháp sấy khí).');
      Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', '<b>Bước 2.</b> Hạ nhiệt độ thì cân bằng chuyển dịch theo chiều thuận nhưng <b>tốc độ phản ứng quá chậm</b>; 450–500 °C cùng xúc tác V₂O₅ là điều kiện dung hòa giữa hiệu suất và tốc độ. Dùng dư không khí để tăng hiệu suất chuyển hóa SO₂.<br><b>Bước 3.</b> SO₃ gặp nước tỏa nhiệt rất mạnh, tạo <b>sương mù acid</b> khó ngưng tụ, gây thất thoát và ăn mòn. H₂SO₄ 98% hấp thụ SO₃ êm và triệt để hơn.<br><b>Ngược chiều</b> (khí đi lên, lỏng đi xuống) giúp tăng diện tích và thời gian tiếp xúc.');
    },
  }),
});
})();
