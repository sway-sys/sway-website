/* Sơ đồ công nghiệp: chưng cất phân đoạn không khí lỏng (Hóa 11); điện phân NaCl có màng ngăn, sản xuất soda Solvay (Hóa 12) */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, plant = Lab.plant;
const G12 = 'Hóa 12 · Kim loại nhóm IA và IIA';
const C = { N2: '#4a5568', O2: '#2f7fd0', Ar: '#7a4bc2', CO2: '#6b7280', H2O: '#1f9fc4', air: '#3d8f8f', NaCl: '#2f8f4a', Cl2: '#8a9a00', H2: '#8a93a6', Na: '#7a4bc2', OH: '#d6453d', Cl: '#2f8f4a', NaOH: '#c2571a', NH3: '#2f6fd0', sol: '#b0752a', soda: '#d98a00', Ca: '#8a6a4a', jav: '#b08a00' };
const shellM = (col, op = 0.24) => new T.MeshStandardMaterial({ color: col, transparent: true, opacity: op, roughness: 0.25, metalness: 0.25, side: T.DoubleSide, depthWrite: false });
const sprite = (root, t, x, y, z, o) => { const s = Lab.textSprite(t, o); s.position.set(x, y, z); root.add(s); return s; };
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)';

/* ---------- Chưng cất phân đoạn không khí lỏng ---------- */
Lab.register({
  id: 'chung-cat-khong-khi', subject: 'hoa', group: 'Hóa 11 · Nitrogen và sulfur', icon: '🌬️', title: 'Chưng cất không khí lỏng', desc: 'Tháp chưng cất phân đoạn: tách N₂, Ar, O₂',
  build: plant({
    title: 'Chưng cất phân đoạn không khí lỏng', sub: 'Hóa 11 · Sản xuất nitrogen và oxygen trong công nghiệp', cx: -1, cam: [-1, 11, 50], tgt: [-1, 3.6, 0], tok: 0.8,
    setup(K) {
      const M = Lab.mat.matte;
      K.root.add(Lab.box(2.2, 2.6, 2.2, M(0x8f9bb3, 0.7), -13.6, 1.3, 0), Lab.box(1.6, 0.5, 1.6, M(0x5d6a85, 0.7), -13.6, 2.85, 0));
      K.drum(-9.5, 1.8, 1.1, 2.6);
      const co = K.drum(-5, 1.8, 1.2, 3.2, 0xbfe6ff), cold = K.gas(co, 1.12, 3.1, 0, 0xbfe9ff, true);
      for (let k = 0; k < 4; k++) { const c = new T.Mesh(new T.TorusGeometry(0.75, 0.08, 8, 28), M(0xf2fbff, 0.4)); c.rotation.y = Math.PI / 2; c.position.x = -1.2 + k * 0.8; co.add(c); }
      const col = K.tower(2, 1.7, 11.2, 0xbfd8f0); for (let k = 0; k < 7; k++) K.disc(col, 1.62, 2.4 + k * 1.3, 0.07, M(0x7f8aa3, 0.6));
      const pool = K.disc(col, 1.6, 1.15, 1.0, Lab.mat.liquid(0x8fc8f5, 0.8)); pool.visible = false;
      const warm = K.gas(col, 1.6, 5.4, 3.4, 0xff9a5a), cool = K.gas(col, 1.6, 5.4, 8.9, 0x7fb8ff);
      const bub = [-0.7, 0.1, 0.8].map(dx => { const d = Lab.drops(K.root, 0xe8f4ff, 4); d.dx = dx; return d; });
      [[9, 0x3a3f4a], [11.7, 0x6a4fb0], [14.4, 0x2f7fd0]].forEach(c => { const m = M(c[1], 0.45); K.root.add(Lab.cyl(0.8, 3.8, m, c[0], 2.2, 0, 28)); const d = new T.Mesh(new T.SphereGeometry(0.8, 28, 12, 0, 6.2832, 0, 1.5708), m); d.position.set(c[0], 4.1, 0); d.scale.y = 0.7; K.root.add(d, Lab.cyl(0.22, 0.5, K.steel, c[0], 4.85, 0, 14), Lab.cyl(0.9, 0.3, K.dark, c[0], 0.15, 0, 28)); });
      sprite(K.root, '−196 °C', -0.9, 11.2, 0, { size: 0.6, color: '#bfe0ff' }); sprite(K.root, '−183 °C', -0.9, 1.6, 0, { size: 0.6, color: '#ffd0a8' });
      return (st, time) => {
        const p1 = st.P(1), p2 = st.P(2);
        cold.material.opacity = 0.3 * smooth(p1); pool.visible = st.i >= 2;
        warm.material.opacity = 0.1 * smooth(p2); cool.material.opacity = 0.12 * smooth(p2);
        bub.forEach((d, k) => d.put(2 + d.dx, 1.8, 11.2, (k - 1) * 0.6, time + k * 0.37, st.i >= 2, 0.45));
      };
    },
    flows: [
      { s: 0, pts: [[-17.6, 1.9, 0], [-16, 1.9, 0], [-14.8, 1.9, 0]], toks: [['N₂', C.N2], ['O₂', C.O2], ['CO₂', C.CO2], ['N₂', C.N2], ['H₂O', C.H2O], ['Ar', C.Ar]], n: 3, sp: 1.3 },
      { s: 0, pts: [[-12.5, 1.8, 0], [-11.6, 1.8, 0], [-10.8, 1.8, 0]], toks: [['N₂', C.N2], ['O₂', C.O2], ['Ar', C.Ar]], n: 2, sp: 1.2 },
      { s: 1, pts: [[-8.2, 1.8, 0], [-7.4, 1.8, 0], [-6.6, 1.8, 0]], toks: [['N₂', C.N2], ['O₂', C.O2]], n: 2, sp: 1.2 },
      { s: 1, pts: [[-3.4, 1.8, 0], [-2, 1.8, 0], [-0.9, 2.8, 0], [0.3, 3.6, 0]], toks: [['không khí lỏng', C.air]], n: 2, sp: 1.3 },
      { s: 2, pts: [[2, 4, 0.9], [2, 8, 0.9], [2, 11.4, 0.9]], toks: [['N₂', C.N2]], pipe: false, n: 3, sp: 1.2 },
      { s: 2, pts: [[2, 12.5, 0], [2.2, 13.6, 0], [5, 14, 0], [8.4, 13.6, 0], [9, 12, 0], [9, 5.1, 0]], toks: [['N₂', C.N2]], n: 4 },
      { s: 3, pts: [[3.6, 7.3, 0.6], [6, 7.3, 1.3], [10.2, 7.3, 1.3], [11.6, 6.8, 0.6], [11.7, 5.1, 0]], toks: [['Ar', C.Ar]], n: 3 },
      { s: 4, pts: [[3.6, 1.3, 0.5], [6, 1.2, 1.9], [11.4, 1.2, 1.9], [13.2, 1.3, 1.1], [13.8, 1.4, 0.4]], toks: [['O₂ lỏng', C.O2]], n: 3 },
    ],
    labels: [
      { t: 'Lọc bụi, loại CO₂ và hơi nước', at: [-13.6, 4.0, 0], s: 0 }, { t: 'Nén và làm lạnh', at: [-7.2, 4.0, 0], s: 1 }, { t: 'Tháp chưng cất phân đoạn', at: [-1.2, 13.4, 0], s: 2 },
      { t: 'N₂ (sôi ở −196 °C)', at: [9, 2.4, 1.2], s: 2 }, { t: 'Ar (−186 °C)', at: [11.7, 1.2, 1.2], s: 3 }, { t: 'O₂ (−183 °C)', at: [14.6, 3.2, 1.2], s: 4 },
    ],
    steps: [
      { short: 'Làm sạch', title: 'Lọc sạch không khí', dur: 6, desc: 'Không khí được lọc bụi, loại bỏ <b>CO₂</b> và <b>hơi nước</b>. <b>Nếu không loại hai chất này thì chuyện gì xảy ra khi làm lạnh sâu?</b>' },
      { short: 'Hóa lỏng', title: 'Nén và làm lạnh', dur: 7, desc: 'Không khí sạch được nén ở áp suất cao rồi làm lạnh xuống khoảng <b>−200 °C</b>, trở thành <b>không khí lỏng</b>.' },
      { short: 'Tách N₂', title: 'Nitrogen bay hơi trước', dur: 9, desc: 'Không khí lỏng vào tháp và được nâng dần nhiệt độ. <b>Chất nào bay hơi trước: N₂ (−196 °C), Ar (−186 °C) hay O₂ (−183 °C)?</b>' },
      { short: 'Tách Ar', title: 'Argon ở giữa tháp', dur: 7, desc: 'Argon có nhiệt độ sôi <b>−186 °C</b>, nằm giữa N₂ và O₂ nên được lấy ra ở <b>khoảng giữa tháp</b>.' },
      { short: 'Tách O₂', title: 'Oxygen lỏng ở đáy tháp', dur: 7, desc: 'Oxygen có nhiệt độ sôi cao nhất (<b>−183 °C</b>) nên còn lại ở dạng lỏng màu xanh nhạt ở <b>đáy tháp</b>.' },
    ],
    panel(P) {
      ui.p(P, 'Trong công nghiệp, <b>nitrogen</b> và <b>oxygen</b> được sản xuất bằng cách <b>chưng cất phân đoạn không khí lỏng</b>, dựa vào sự khác nhau về <b>nhiệt độ sôi</b>. Bấm <b>▶ Chạy</b> hoặc chọn từng bước trong khung phía dưới.');
      const t = ui.kv(P, [['N₂', 'a'], ['Ar', 'b'], ['O₂', 'c']]); t.a.innerHTML = 'sôi ở <b>−196 °C</b>'; t.b.innerHTML = 'sôi ở <b>−186 °C</b>'; t.c.innerHTML = 'sôi ở <b>−183 °C</b>';
      ui.note(P, 'Sơ đồ đã giản lược: thực tế dùng tháp kép và các thiết bị trao đổi nhiệt. Màu vỏ bình chứa chỉ để phân biệt.');
      Lab.details(P, ANS, '<b>Bước 1.</b> CO₂ và hơi nước hóa rắn ở nhiệt độ thấp, gây <b>tắc đường ống</b>.<br><b>Bước 3.</b> N₂ có nhiệt độ sôi thấp nhất nên bay hơi trước, đi lên đỉnh tháp. Đỉnh tháp lạnh hơn đáy tháp.<br><b>Nguyên tắc:</b> chất có nhiệt độ sôi thấp hơn thoát ra ở phía trên; cao hơn ở phía dưới (giống tháp chưng cất dầu mỏ).');
    },
  }),
});

/* ---------- Điện phân dung dịch NaCl có màng ngăn ---------- */
Lab.register({
  id: 'dien-phan-nacl-mang-ngan', subject: 'hoa', group: G12, icon: '⚡', title: 'Điện phân NaCl có màng ngăn', desc: 'Sản xuất NaOH, Cl₂, H₂; vai trò của màng ngăn',
  build: plant({
    title: 'Điện phân dung dịch NaCl có màng ngăn', sub: 'Hóa 12 · Sản xuất NaOH, Cl₂ và H₂ (công nghiệp chlorine – kiềm)', cx: 0, cam: [0, 9, 38], tgt: [0, 3.4, 0],
    setup(K) {
      const M = Lab.mat.matte, R = K.root;
      const sh = new T.Mesh(new T.BoxGeometry(12, 6, 5), shellM(0xcfe0f2, 0.16)); sh.position.set(0, 3.8, 0); sh.renderOrder = 6; R.add(sh, Lab.box(12.6, 0.8, 5.6, K.dark, 0, 0.4, 0));
      const lq = c => new T.MeshStandardMaterial({ color: c, transparent: true, opacity: 0.32, roughness: 0.1, depthWrite: false });
      const lL = new T.Mesh(new T.BoxGeometry(5.9, 4.8, 4.9), lq(0xa8e0c8)); lL.position.set(-3, 3.2, 0); lL.renderOrder = 4; const lR = new T.Mesh(new T.BoxGeometry(5.9, 4.8, 4.9), lq(0xbfdcf5)); lR.position.set(3, 3.2, 0); lR.renderOrder = 4; R.add(lL, lR);
      const mem = new T.Mesh(new T.BoxGeometry(0.14, 5.9, 4.9), new T.MeshStandardMaterial({ color: 0xe8a04a, transparent: true, opacity: 0.7, roughness: 0.9 })); mem.position.set(0, 3.8, 0); R.add(mem);
      R.add(Lab.box(0.25, 5.6, 3.2, M(0x4a4f5c, 0.5), -3.2, 4.4, 0), Lab.box(0.25, 5.6, 3.2, Lab.mat.metal(0xb8c0cc, 0.35), 3.2, 4.4, 0));
      R.add(Lab.box(3.2, 1.4, 1.6, M(0x2b3350, 0.6), 0, 10.4, 0, 0.12)); sprite(R, '+', -1, 10.4, 0.85, { size: 0.9, color: '#ff6a6a' }); sprite(R, '−', 1, 10.4, 0.85, { size: 0.9, color: '#9fc4ff' }); sprite(R, 'Nguồn điện một chiều', 0, 11.6, 0, { size: 0.5 });
      R.add(Lab.tube([[-1.6, 10.4, 0], [-2.8, 10.2, 0], [-3.2, 9, 0], [-3.2, 7.2, 0]], 0.07, M(0xd6453d, 0.5), 24), Lab.tube([[1.6, 10.4, 0], [2.8, 10.2, 0], [3.2, 9, 0], [3.2, 7.2, 0]], 0.07, M(0x1b2030, 0.5), 24));
      const bA = [-0.9, 0, 0.9].map(z => { const d = Lab.drops(R, 0xd9e85a, 4); d.z = z; return d; }), bC = [-0.9, 0, 0.9].map(z => { const d = Lab.drops(R, 0xffffff, 4); d.z = z; return d; });
      return (st, time) => {
        bA.forEach((d, k) => d.put(-3.55, 1.4, 5.5, d.z, time + k * 0.3, st.i >= 1, 0.7)); bC.forEach((d, k) => d.put(3.55, 1.4, 5.5, d.z, time + k * 0.3, st.i >= 2, 0.9));
        const off = smooth(st.P(4)); mem.material.opacity = 0.7 * (1 - off); mem.visible = off < 0.98;
      };
    },
    flows: [
      { s: 0, pts: [[-11.5, 6.2, 0], [-8.6, 6.2, 0], [-7, 5.8, 0], [-5.2, 4.8, 0]], toks: [['NaCl bão hòa', C.NaCl]], n: 2, sp: 1.4 },
      { s: 0, pts: [[11.5, 6.2, 0], [8.6, 6.2, 0], [7, 5.8, 0], [5.2, 4.8, 0]], toks: [['H₂O', C.H2O]], n: 2, sp: 1.4 },
      { s: 1, pts: [[-0.8, 2.4, 1.3], [-1.8, 2.8, 1.3], [-2.8, 3.2, 1.3]], toks: [['Cl⁻', C.Cl]], pipe: false, n: 2, sp: 0.9 },
      { s: 1, pts: [[-4.4, 6.9, 0], [-4.4, 8.4, 0], [-6, 9.2, 0], [-9, 9.2, 0], [-11.5, 9.2, 0]], toks: [['Cl₂', C.Cl2]], n: 3 },
      { s: 2, pts: [[3.7, 2.2, 1.3], [4.6, 2.6, 1.3], [5.4, 3.0, 1.3]], toks: [['OH⁻', C.OH]], pipe: false, n: 2, sp: 0.9 },
      { s: 2, pts: [[4.4, 6.9, 0], [4.4, 8.4, 0], [6, 9.2, 0], [9, 9.2, 0], [11.5, 9.2, 0]], toks: [['H₂', C.H2]], n: 3 },
      { s: 3, pts: [[-2.4, 4.2, 1.3], [0, 4.2, 1.3], [2.4, 4.2, 1.3]], toks: [['Na⁺', C.Na]], pipe: false, n: 3, sp: 0.9 },
      { s: 3, e: 3, pts: [[6, 1.5, 0], [8, 1.5, 0], [10, 1.5, 0], [11.5, 1.5, 0]], toks: [['NaOH', C.NaOH]], n: 2, sp: 1.3 },
      { s: 3, pts: [[-6, 1.5, 0], [-8, 1.5, 0], [-10, 1.5, 0], [-11.5, 1.5, 0]], toks: [['NaCl loãng', C.NaCl]], n: 2, sp: 1.3 },
      { s: 4, pts: [[-2.6, 5.2, 1.3], [0, 5.0, 1.3], [2.6, 4.8, 1.3]], toks: [['Cl₂', C.Cl2]], pipe: false, n: 2, sp: 0.9 },
      { s: 4, pts: [[6, 1.5, 0.01], [8, 1.5, 0.01], [10, 1.5, 0.01], [11.5, 1.5, 0.01]], toks: [['NaClO', C.jav], ['NaCl', C.NaCl]], pipe: false, n: 2, sp: 1.3 },
    ],
    labels: [{ t: 'Anode (+)', at: [-3.2, 0.2, 2.8], s: 1 }, { t: 'Cathode (−)', at: [3.2, 0.2, 2.8], s: 2 }, { t: 'Màng ngăn', at: [0, 7.4, 0], s: 3 }],
    steps: [
      { short: 'Nạp liệu', title: 'Nước muối bão hòa vào bể', dur: 6, desc: 'Nước muối <b>NaCl bão hòa</b> vào ngăn anode; nước vào ngăn cathode. <b>Trong dung dịch NaCl có những ion nào? Mỗi ion sẽ đi về điện cực nào?</b>' },
      { short: 'Anode', title: 'Ở anode (cực dương)', dur: 8, desc: 'Ion Cl⁻ bị oxi hóa: <b>2Cl⁻ → Cl₂ + 2e</b>. Khí chlorine màu vàng lục thoát ra.' },
      { short: 'Cathode', title: 'Ở cathode (cực âm)', dur: 8, desc: 'Nước bị khử (Na⁺ không bị khử): <b>2H₂O + 2e → H₂ + 2OH⁻</b>. <b>Vì sao Na⁺ không bị khử thành Na?</b>' },
      { short: 'Tạo NaOH', title: 'Na⁺ đi qua màng ngăn', dur: 8, desc: 'Ion <b>Na⁺</b> đi qua màng sang ngăn cathode, cùng với OH⁻ tạo dung dịch <b>NaOH</b>.<br><b>2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂</b>' },
      { short: 'Bỏ màng ngăn', title: 'Nếu không có màng ngăn?', dur: 8, desc: '<b>Dự đoán: bỏ màng ngăn thì Cl₂ gặp NaOH sẽ tạo ra gì?</b><br>Cl₂ + 2NaOH → NaCl + NaClO + H₂O (nước Javel).' },
    ],
    panel(P) {
      ui.p(P, 'Bể điện phân được cắt để nhìn thấy bên trong: hai ngăn cách nhau bởi <b>màng ngăn</b>. Bấm <b>▶ Chạy</b> hoặc chọn từng bước trong khung phía dưới. Các ô chữ cho biết <b>chất hoặc ion nào đang di chuyển</b>.');
      ui.eq(P, '2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂ (điện phân, có màng ngăn)');
      ui.note(P, 'Hình vẽ đã giản lược: bể thực tế gồm rất nhiều cặp điện cực đặt sát nhau.');
      Lab.details(P, ANS, '<b>Bước 1.</b> Na⁺ và Cl⁻ (cùng H₂O). Cation về cathode (−), anion về anode (+).<br><b>Bước 3.</b> Na⁺ có tính oxi hóa rất yếu (thế điện cực chuẩn rất âm), yếu hơn H₂O nên H₂O bị khử trước.<br><b>Bước 5.</b> Không có màng ngăn, Cl₂ tác dụng với NaOH tạo <b>nước Javel</b> (NaCl + NaClO), không thu được NaOH và Cl₂ riêng.<br><b>Vai trò màng ngăn:</b> không cho Cl₂ tiếp xúc với NaOH, chỉ cho ion Na⁺ đi qua.');
    },
  }),
});

/* ---------- Sản xuất soda (phương pháp Solvay) ---------- */
Lab.register({
  id: 'san-xuat-soda', subject: 'hoa', group: G12, icon: '🏭', title: 'Sản xuất soda (Solvay)', desc: 'NaCl + NH₃ + CO₂ → NaHCO₃ → Na₂CO₃; tuần hoàn NH₃, CO₂',
  build: plant({
    title: 'Sản xuất soda', sub: 'Hóa 12 · Phương pháp Solvay (ammonia – soda)', cx: 0.5, cam: [0.5, 11, 52], tgt: [0.5, 3.8, 0], tok: 0.78,
    setup(K) {
      const M = Lab.mat.matte, R = K.root;
      const kiln = K.tower(-14, 1.5, 6.4, 0xd8b8a0), fire = K.disc(kiln, 1.4, 1.5, 0.5, new T.MeshStandardMaterial({ color: 0xff7a1a, emissive: 0xff5a10, emissiveIntensity: 0, roughness: 0.7 }));
      for (let k = 0; k < 9; k++) { const s = new T.Mesh(new T.DodecahedronGeometry(0.42), M(0xcfcabd, 0.9)); s.position.set(((k * 37) % 20 - 10) / 12, 2.3 + (k % 4) * 0.75, ((k * 53) % 20 - 10) / 12); kiln.add(s); }
      const ab = K.tower(-9, 1.3, 7); K.disc(ab, 1.2, 1.5, 1.6, Lab.mat.liquid(0xbfe3d8, 0.55));
      const car = K.tower(-4, 1.6, 10.4); for (let k = 0; k < 6; k++) K.disc(car, 1.52, 2.6 + k * 1.4, 0.07, M(0x7f8aa3, 0.6));
      const snow = [-0.7, 0, 0.7].map(dx => { const d = Lab.drops(R, 0xffffff, 5); d.dx = dx; return d; }), slurry = K.disc(car, 1.5, 1.1, 0.9, M(0xf2f2ee, 0.8)); slurry.visible = false;
      const fil = K.drum(1, 1.9, 1.3, 3), cake = K.disc(fil, 1.0, -0.4, 0.5, M(0xfafaf6, 0.9)); cake.rotation.z = Math.PI / 2; cake.scale.set(1, 4.6, 1); cake.visible = false;
      K.tower(5.5, 1.1, 4.4, 0xb8d4c8);
      const cal = K.drum(10.5, 2.2, 1.4, 3.6, 0xd8b8a0), hot = K.gas(cal, 1.3, 3.5, 0, 0xff6a20, true);
      const pile = new T.Mesh(new T.ConeGeometry(1.7, 1.9, 28), M(0xffffff, 0.95)); pile.position.set(15.2, 0.95, 0); R.add(pile);
      return (st, time) => {
        const p1 = st.P(1), p2 = st.P(2);
        fire.material.emissiveIntensity = st.i >= 1 ? 0.8 + 0.3 * Math.sin(time * 6) : 0;
        snow.forEach((d, k) => d.put(-4 + d.dx, 9.6, 1.6, (k - 1) * 0.5, time + k * 0.3, st.i >= 1, 0.5)); slurry.visible = st.i >= 1 && p1 > 0.3;
        cake.visible = st.i >= 2; hot.material.opacity = 0.28 * smooth(p2);
        const g = Math.max(0.02, smooth(p2)); pile.scale.setScalar(g); pile.position.y = 0.95 * g;
      };
    },
    flows: [
      { s: 0, pts: [[-12.4, 12.6, 0], [-10, 12.4, 0], [-9, 11.4, 0], [-9, 8.4, 0]], toks: [['NaCl bão hòa', C.NaCl]], n: 2, sp: 1.4 },
      { s: 0, pts: [[-11.6, 3.4, 1.4], [-10.8, 3.1, 1.0], [-10.1, 2.8, 0.5]], toks: [['NH₃', C.NH3]], n: 1, sp: 1.0 },
      { s: 1, pts: [[-7.7, 1.5, 0], [-6.7, 1.6, 0], [-6.4, 6, 0], [-6.2, 11.2, 0], [-4.9, 12.3, 0], [-4, 12.2, 0], [-4, 11.3, 0]], toks: [['NaCl', C.NaCl], ['NH₃', C.NH3]], n: 4 },
      { s: 1, pts: [[-14, 7.4, 0], [-14, 9.4, 0], [-12, 10.2, -1.6], [-7, 10.2, -1.8], [-6.2, 5, -1.6], [-5.6, 2, -1.2], [-5, 1.6, -0.7]], toks: [['CO₂', C.CO2]], n: 5 },
      { s: 1, pts: [[-4, 9.6, 1.0], [-4, 5.5, 1.0], [-4, 2.2, 1.0]], toks: [['NaHCO₃', C.sol], ['NH₄Cl', C.NH3]], pipe: false, n: 2, sp: 0.9 },
      { s: 2, pts: [[-2.4, 1.3, 0], [-1.6, 1.4, 0], [-0.8, 1.7, 0]], toks: [['NaHCO₃', C.sol]], n: 1, sp: 1.0 },
      { s: 2, pts: [[2.5, 2.0, 0.4], [4, 2.4, 1.9], [7, 2.4, 1.9], [8.2, 2.3, 0.9], [8.7, 2.2, 0.3]], toks: [['NaHCO₃', C.sol]], n: 2, sp: 1.3 },
      { s: 2, pts: [[12.3, 2.2, 0], [13.2, 2.4, 0], [14.2, 2.8, 0], [15.2, 2.2, 0]], toks: [['Na₂CO₃', C.soda]], n: 1, sp: 1.1 },
      { s: 3, pts: [[10.5, 3.7, 0], [10.4, 5.4, -1.2], [8, 6.4, -2], [2, 6.2, -2.2], [-1.6, 3, -2], [-3, 1.8, -1.2]], toks: [['CO₂', C.CO2]], n: 4 },
      { s: 3, pts: [[1, 0.9, 0.6], [2.6, 0.8, 1.0], [4, 0.9, 0.6], [4.6, 1.2, 0.2]], toks: [['NH₄Cl', C.NH3]], n: 1, sp: 1.1 },
      { s: 3, pts: [[-14, 0.5, 1.6], [-10, 0.4, 3], [0, 0.4, 3], [4.2, 0.4, 2.6], [5.5, 0.8, 1.2]], toks: [['Ca(OH)₂', C.Ca]], n: 5 },
      { s: 3, pts: [[5.5, 5.2, 0], [5.4, 8, 1], [2, 14, 1.6], [-6, 14, 1.6], [-8.6, 12.6, 1.2], [-9.5, 9.6, 0.9], [-9.7, 8.2, 0.5]], toks: [['NH₃', C.NH3]], n: 6 },
      { s: 3, pts: [[6.6, 0.9, 0], [7.4, 0.7, 1.6], [8.4, 0.5, 2.8]], toks: [['CaCl₂', C.Ca]], n: 1, sp: 1.0 },
    ],
    labels: [
      { t: 'Hấp thụ NH₃', at: [-9, 5.6, 1.6], s: 0 }, { t: 'Lò nung vôi', at: [-14, 4.6, 1.8], s: 1 }, { t: 'Tháp carbonat hóa', at: [-4, 7.4, 1.9], s: 1 },
      { t: 'Lọc NaHCO₃', at: [1, 3.8, 1.4], s: 2 }, { t: 'Lò nung', at: [10.5, 4.3, 1.5], s: 2 }, { t: 'Soda Na₂CO₃', at: [15.2, 3.2, 0], s: 2 }, { t: 'Tái sinh NH₃', at: [5.5, 3.4, 1.3], s: 3 },
    ],
    steps: [
      { short: 'Hấp thụ NH₃', title: 'Nước muối hấp thụ ammonia', dur: 7, desc: 'Nước muối <b>NaCl bão hòa</b> được cho hấp thụ khí <b>NH₃</b> đến bão hòa.' },
      { short: 'Tạo NaHCO₃', title: 'Sục CO₂, NaHCO₃ kết tinh', dur: 10, desc: 'CO₂ (từ lò nung vôi: CaCO₃ → CaO + CO₂) sục vào tháp:<br><b>NaCl + NH₃ + CO₂ + H₂O → NaHCO₃↓ + NH₄Cl</b>. <b>Vì sao NaHCO₃ tách ra khỏi dung dịch?</b>' },
      { short: 'Nung', title: 'Lọc và nung NaHCO₃', dur: 9, desc: 'Lọc lấy NaHCO₃ rồi nung: <b>2NaHCO₃ → Na₂CO₃ + CO₂ + H₂O</b>. Thu được <b>soda</b> (Na₂CO₃).' },
      { short: 'Tuần hoàn', title: 'Tuần hoàn CO₂ và NH₃', dur: 10, desc: 'CO₂ từ lò nung quay lại tháp. Nước lọc chứa NH₄Cl tác dụng với vôi tôi: <b>2NH₄Cl + Ca(OH)₂ → 2NH₃ + CaCl₂ + 2H₂O</b>. <b>Việc tuần hoàn có lợi gì?</b>' },
    ],
    panel(P) {
      ui.p(P, 'Soda (Na₂CO₃) được sản xuất từ <b>muối ăn, đá vôi</b> với ammonia làm chất trung gian. Bấm <b>▶ Chạy</b> hoặc chọn từng bước trong khung phía dưới. Các ô chữ chạy trong ống cho biết <b>chất nào đang đi qua</b>.');
      ui.eq(P, 'NaCl + NH₃ + CO₂ + H₂O → NaHCO₃↓ + NH₄Cl<br>2NaHCO₃ → Na₂CO₃ + CO₂ + H₂O');
      ui.note(P, 'Sơ đồ đã giản lược về số thiết bị và đường ống.');
      Lab.details(P, ANS, '<b>Bước 2.</b> Trong các muối có thể tạo thành, <b>NaHCO₃ ít tan nhất</b> nên kết tinh trước và tách ra.<br><b>Bước 4.</b> NH₃ và CO₂ được dùng lại nên <b>tiết kiệm nguyên liệu, giảm chất thải</b>; nguyên liệu tiêu hao thực chất chỉ là NaCl và CaCO₃. Sản phẩm phụ là CaCl₂.<br><b>Tổng quát:</b> 2NaCl + CaCO₃ → Na₂CO₃ + CaCl₂.');
    },
  }),
});
})();
