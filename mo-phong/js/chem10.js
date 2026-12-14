/* Hóa 10 – bổ sung theo chương trình GDPT 2018: đồng vị và phổ khối, orbital nguyên tử, cấu hình electron,
   xu hướng tuần hoàn, liên kết ion, phản ứng oxi hóa – khử, năng lượng liên kết và biến thiên enthalpy */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, h = Lab.h, M = Lab.mat.matte;
const { tm, stick, ball, fm, ANS } = Lab.k, { pot, mixc } = Lab.k9, { wall, txt } = Lab.kb;
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', sup = n => ('' + n).split('').map(c => SUP[+c]).join('');
const flat = (r, col, x, y, z, op = 1) => { const m = new T.Mesh(new T.CircleGeometry(r, 40), new T.MeshBasicMaterial({ color: col, transparent: op < 1, opacity: op })); m.position.set(x, y, z); return m; };
const ringM = (r, col, w = 0.02) => new T.Mesh(new T.TorusGeometry(r, w, 8, 64), new T.MeshBasicMaterial({ color: col }));

/* ---------- Đồng vị và phổ khối ---------- */
Lab.register({
  id: 'dong-vi-pho-khoi', subject: 'hoa', group: 'Hóa 10 · Nguyên tố hóa học', icon: '⚖️', title: 'Đồng vị, nguyên tử khối trung bình', desc: 'Các đồng vị của một nguyên tố khác nhau số neutron; phổ khối cho biết tỉ lệ từng đồng vị để tính nguyên tử khối trung bình',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, go: false, show: false }, A = { p: 0, key: '' }, G = new T.Group(), Y0 = 3.9; wall(root); root.add(G); const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const EL = [['Chlorine', 'Cl', 17, [[35, 75.76], [37, 24.24]]], ['Copper', 'Cu', 29, [[63, 69.15], [65, 30.85]]], ['Magnesium', 'Mg', 12, [[24, 78.99], [25, 10.00], [26, 11.01]]], ['Neon', 'Ne', 10, [[20, 90.48], [21, 0.27], [22, 9.25]]], ['Hydrogen', 'H', 1, [[1, 99.985], [2, 0.015]]]];
    const avg = e => e[3].reduce((s, i) => s + i[0] * i[1], 0) / 100, COL = [0x6dc8ff, 0xffa46a, 0x7fe0a0];
    function scene() { Lab.clearGroup(G); const e = EL[S.k], n = e[3].length, p = smooth(A.p);
      e[3].forEach((it, i) => { const x = -7.2 + i * 2.5, r = 0.35 + Math.cbrt(it[0]) * 0.14; G.add(ball(r, M(COL[i], 0.5), x, 7.0, 0)); txt(G, sup(it[0]) + e[1], x, 8.3, 0.5, '#ffd84a'); txt(G, e[2] + ' p', x, 5.75, 0.36, '#ff9a8a'); txt(G, (it[0] - e[2]) + ' n', x, 5.25, 0.36, '#cfd6ea'); });
      txt(G, 'cùng số proton, khác số neutron', -7.2 + (n - 1) * 1.25, 4.5, 0.34, '#cfd6ea');
      const X0 = 2.2, W = 5.4, a0 = e[3][0][0] - 1, a1 = e[3][n - 1][0] + 1, X = a => X0 + (a - a0) / (a1 - a0) * W; stick(G, V(X0 - 0.3, Y0, 0), V(X0 + W + 0.3, Y0, 0), 0.03, M(0xcfd6ea, 0.5)); stick(G, V(X0 - 0.3, Y0, 0), V(X0 - 0.3, Y0 + 4.6, 0), 0.03, M(0xcfd6ea, 0.5)); txt(G, 'tỉ lệ %', X0 - 0.3, Y0 + 4.95, 0.34, '#cfd6ea'); txt(G, 'số khối (m/z)', X0 + W / 2, Y0 - 1.0, 0.34, '#cfd6ea'); txt(G, 'Phổ khối lượng của ' + e[0].toLowerCase(), X0 + W / 2, 9.0, 0.4, '#ffffff');
      e[3].forEach((it, i) => { const hh = Math.max(0.03, it[1] / 100 * 4.2 * p); G.add(Lab.box(0.34, hh, 0.34, M(COL[i], 0.5), X(it[0]), Y0 + hh / 2, 0, 0.02)); txt(G, '' + it[0], X(it[0]), Y0 - 0.4, 0.38, '#ffffff'); if (p > 0.95) txt(G, fm(it[1], it[1] < 1 ? 3 : 2) + '%', X(it[0]), Y0 + hh + 0.35, 0.36, '#ffd84a'); }); }
    function paint() { const e = EL[S.k]; lead(hud, paint, S, EL.map((x, j) => [x[0], () => { S.k = j; S.go = false; A.p = 0; S.show = false; }, S.k === j ? 'on' : '']), 'Đồng vị của ' + e[0].toLowerCase() + ' (Z = ' + e[2] + ')', 'Bên trái là hạt nhân của các đồng vị bền. Cho mẫu ' + e[0].toLowerCase() + ' tự nhiên vào máy phổ khối, mỗi đồng vị cho một vạch có chiều cao tỉ lệ với số nguyên tử của nó. <b>Dự đoán: vạch nào cao nhất? Nguyên tử khối trung bình sẽ gần số khối nào? Có phải là số nguyên không?</b>',
      'Các <b>đồng vị</b> của cùng một nguyên tố có <b>cùng số proton</b> (cùng Z) nhưng <b>khác số neutron</b> nên khác số khối A. Nguyên tử khối trung bình: <b>Ā = ' + e[3].map(i => i[0] + ' × ' + fm(i[1], i[1] < 1 ? 3 : 2)).join(' + ') + ' chia cho 100 ≈ ' + fm(avg(e), 2) + '</b>. Giá trị này nằm gần số khối của đồng vị chiếm tỉ lệ lớn nhất và thường không phải số nguyên.', [[S.go ? '↺ Làm lại' : '▶ Đưa mẫu vào máy phổ khối', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Đồng vị và nguyên tử khối trung bình', 'Hóa 10 · Nguyên tố hóa học');
    ui.p(P, 'Kí hiệu nguyên tử <sup>A</sup><sub>Z</sub>X: Z là số hiệu nguyên tử (số proton), A = Z + N là số khối. Nguyên tố hóa học gồm tất cả các nguyên tử có cùng số proton.');
    ui.note(P, 'Tỉ lệ đồng vị lấy theo số liệu tự nhiên, làm tròn. Hình hạt nhân chỉ minh họa kích thước tương đối, không vẽ từng proton, neutron.');
    Lab.details(P, ANS, 'Ā = (A₁·x₁ + A₂·x₂ + …)/100, với xᵢ là phần trăm số nguyên tử của đồng vị thứ i.<br>Chlorine ≈ 35,48; copper ≈ 63,62; magnesium ≈ 24,32; neon ≈ 20,19; hydrogen ≈ 1,00.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go && A.p < 1) A.p = Math.min(1, A.p + dt / 2.5); const key = S.k + '|' + (S.go ? A.p.toFixed(2) : 0); if (key !== A.key) { A.key = key; scene(); } const e = EL[S.k]; lb.el.textContent = S.go && A.p >= 1 ? 'Nguyên tử khối trung bình của ' + e[1] + ' ≈ ' + fm(avg(e), 2) : 'Đồng vị: cùng Z = ' + e[2] + ', khác số neutron'; } };
  },
});

/* ---------- Orbital nguyên tử ---------- */
Lab.register({
  id: 'orbital-nguyen-tu', subject: 'hoa', group: 'Hóa 10 · Cấu trúc lớp vỏ electron', icon: '☁️', title: 'Orbital nguyên tử s, p', desc: 'Từ quỹ đạo tròn của mô hình Rutherford – Bohr đến đám mây electron: hình dạng AO s và ba AO p trong không gian',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { m: 1, surf: true, show: false }, A = { key: '', el: [] }, G = new T.Group(); G.position.set(0, 6.0, 0); wall(root); root.add(G); const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const MODE = ['Mô hình Rutherford – Bohr', 'AO s', 'AO px', 'AO py', 'AO pz', 'Ba AO p'], PC = [0x6dc8ff, 0xffa46a, 0x7fe0a0], R = Math.random;
    function cloud(ax, col, n) { const a = []; for (let i = 0; i < n; i++) { const ph = R() * 6.2832; if (ax < 0) { const u = R() * 2 - 1, s = Math.sqrt(1 - u * u), r = Math.min(2.7, -Math.log(R() * R() + 1e-6) * 0.42); a.push(r * s * Math.cos(ph), r * u, r * s * Math.sin(ph)); } else { const u = Math.cbrt(R()) * (R() < 0.5 ? -1 : 1), s = Math.sqrt(1 - u * u), r = Math.min(3, 0.35 - Math.log(R() * R() + 1e-6) * 0.42), v = [r * s * Math.cos(ph), r * s * Math.sin(ph)]; v.splice(ax, 0, r * u); a.push(v[0], v[1], v[2]); } }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(a), 3)); return new T.Points(g, new T.PointsMaterial({ color: col, size: 0.07, transparent: true, opacity: 0.85 })); }
    function lobe(ax, col) { [-1, 1].forEach(s => { const sc = [0.85, 0.85, 0.85], p = [0, 0, 0]; sc[ax] = 1.4; p[ax] = s * 1.55; G.add(ball(1, tm(col, 0.2), p[0], p[1], p[2], sc[0], sc[1], sc[2])); }); }
    function scene() { Lab.clearGroup(G); A.el = []; const m = S.m; G.rotation.set(m ? 0.22 : 0, 0, 0); G.add(ball(0.13, M(0xff5a4a, 0.4)));
      if (m === 0) { [[1.3, 2], [2.5, 4]].forEach(([r, n], k) => { G.add(ringM(r, 0x8f98a8)); for (let i = 0; i < n; i++) { const e = ball(0.11, M(0x6dc8ff, 0.4)); G.add(e); A.el.push({ e, r, a: i / n * 6.2832, w: k ? 0.9 : 1.6 }); } }); txt(G, 'electron chuyển động trên quỹ đạo tròn xác định', 0, -2.75, 0.36, '#cfd6ea', 0.3); return; }
      [[0, 'x'], [1, 'y'], [2, 'z']].forEach(([i, n]) => { const a = [0, 0, 0], b = [0, 0, 0]; a[i] = -3.3; b[i] = 3.3; stick(G, V(a[0], a[1], a[2]), V(b[0], b[1], b[2]), 0.015, M(0x8f98a8, 0.6)); const s = Lab.textSprite(n, { size: 0.42, color: '#cfd6ea' }); s.position.set(b[0] * 1.08, b[1] * 1.08, b[2] * 1.08); G.add(s); });
      if (m === 1) { G.add(cloud(-1, 0xffd84a, 2600)); if (S.surf) G.add(ball(1.95, tm(0xffd84a, 0.16))); }
      else (m === 5 ? [0, 1, 2] : [m - 2]).forEach(ax => { G.add(cloud(ax, PC[ax], m === 5 ? 1500 : 2600)); if (S.surf) lobe(ax, PC[ax]); }); }
    function paint() { lead(hud, paint, S, MODE.map((x, j) => [x, () => { S.m = j; S.show = false; }, S.m === j ? 'on' : '']), S.m ? 'Đám mây electron của ' + MODE[S.m] : 'Mô hình hành tinh nguyên tử', S.m ? 'Mỗi chấm là một lần "chụp" được vị trí của electron quanh hạt nhân (chấm đỏ ở giữa). <b>Dự đoán: electron hay có mặt ở vùng nào? Hình dạng vùng đó ở AO s và AO p khác nhau thế nào? Ba AO p khác nhau ở điểm gì?</b>' : 'Theo Rutherford – Bohr, electron quay quanh hạt nhân trên những quỹ đạo tròn xác định như hành tinh quanh Mặt Trời. <b>Dự đoán: thực tế có xác định được chính xác đường đi của electron không? Chuyển sang các thẻ AO để so sánh.</b>',
      'Theo mô hình hiện đại, electron chuyển động rất nhanh, <b>không theo quỹ đạo xác định</b>, tạo thành đám mây electron. <b>Orbital nguyên tử (AO)</b> là khu vực không gian quanh hạt nhân mà xác suất tìm thấy electron là lớn nhất (khoảng 90%). <b>AO s có dạng hình cầu</b>; <b>AO p có dạng hình số tám nổi</b>, gồm ba AO pₓ, p<sub>y</sub>, p<sub>z</sub> định hướng theo ba trục vuông góc. Mỗi AO chứa <b>tối đa 2 electron</b> có chiều tự quay ngược nhau.', S.m ? [[S.surf ? 'Ẩn mặt giới hạn' : 'Hiện mặt giới hạn', () => { S.surf = !S.surf; }]] : []); }
    ctx.view([0, 6.3, 21], [0, 5.3, 0], { min: 5, max: 60 });
    ui.title(P, 'Orbital nguyên tử', 'Hóa 10 · Cấu trúc lớp vỏ electron');
    ui.p(P, 'Kéo chuột để xoay và nhìn đám mây electron từ nhiều phía. Mặt trong suốt là mặt giới hạn vùng có xác suất tìm thấy electron khoảng 90%.');
    ui.note(P, 'Các chấm được gieo ngẫu nhiên theo một phân bố gần đúng để minh họa hình dạng, không phải nghiệm chính xác của phương trình sóng.');
    Lab.details(P, ANS, 'Phân lớp s có 1 AO, p có 3 AO, d có 5 AO, f có 7 AO.<br>Số electron tối đa: s² p⁶ d¹⁰ f¹⁴.');
    paint();
    return { hudOnly: true, update(dt) { const key = S.m + '|' + S.surf; if (key !== A.key) { A.key = key; scene(); } if (S.m) G.rotation.y += dt * 0.25; else { G.rotation.y = 0; A.el.forEach(o => { o.a += dt * o.w; o.e.position.set(o.r * Math.cos(o.a), o.r * Math.sin(o.a), 0); }); } lb.el.textContent = S.m === 0 ? 'Mô hình cũ: quỹ đạo tròn xác định' : S.m === 1 ? 'AO s: hình cầu' : S.m === 5 ? 'Ba AO p vuông góc với nhau' : MODE[S.m] + ': hình số tám nổi dọc trục ' + 'xyz'[S.m - 2]; } };
  },
});

/* ---------- Cấu hình electron ---------- */
Lab.register({
  id: 'cau-hinh-electron', subject: 'hoa', group: 'Hóa 10 · Cấu trúc lớp vỏ electron', icon: '🪜', title: 'Cấu hình electron', desc: 'Xếp electron vào các ô orbital theo mức năng lượng tăng dần cho 20 nguyên tố đầu tiên',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { z: 8, show: false }, A = { key: '' }, G = new T.Group(); wall(root); root.add(G); const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const EL = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' '), NAME = 'Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium'.split(' ');
    const SUB = [['1s', 1, 3.7, -6.4, 0], ['2s', 1, 4.7, -6.4, 1], ['2p', 3, 5.1, -4.4, 1], ['3s', 1, 6.1, -6.4, 2], ['3p', 3, 6.5, -4.4, 2], ['4s', 1, 7.5, -6.4, 3], ['3d', 5, 7.9, -1.0, 2]];
    const fill = z => { let r = z; return SUB.map(s => { const e = Math.min(r, 2 * s[1]); r -= e; return e; }); };
    function info(z) { const f = fill(z), sh = [0, 0, 0, 0]; SUB.forEach((s, i) => sh[s[4]] += f[i]); const cfg = [0, 1, 2, 3, 4, 6, 5].filter(i => f[i]).map(i => SUB[i][0] + sup(f[i])).join(' '), shells = sh.filter(x => x), out = shells[shells.length - 1];
      const kind = z === 2 || out === 8 ? 'khí hiếm' : z === 1 || z === 5 || out >= 4 ? 'phi kim' : 'kim loại'; return { f, cfg, shells, out, kind }; }
    function scene() { Lab.clearGroup(G); const z = S.z, I = info(z); stick(G, V(-7.6, 3.4, 0), V(-7.6, 8.5, 0), 0.03, M(0xcfd6ea, 0.5)); txt(G, 'năng lượng ↑', -7.6, 8.85, 0.34, '#cfd6ea');
      SUB.forEach((s, i) => { txt(G, s[0], s[3] - 0.85, s[2], 0.4, I.f[i] ? '#ffd84a' : '#8f98a8'); for (let b = 0; b < s[1]; b++) { const x = s[3] + b * 0.8, up = b < Math.min(I.f[i], s[1]), dn = b < I.f[i] - s[1]; G.add(Lab.box(0.72, 0.66, 0.08, M(up ? 0x2b3a6b : 0x1c2440, 0.8), x, s[2], 0, 0.04)); if (up) txt(G, dn ? '↑↓' : '↑', x, s[2], 0.5, '#ffffff'); } });
      txt(G, 'Z = ' + z + ' · ' + NAME[z - 1] + ' (' + EL[z - 1] + ')', 5.6, 7.6, 0.5, '#ffd84a'); txt(G, I.cfg, 5.6, 6.7, 0.5, '#ffffff'); txt(G, 'số electron từng lớp: ' + I.shells.join(', '), 5.6, 5.8, 0.38, '#cfd6ea'); txt(G, I.out + ' electron lớp ngoài cùng → ' + I.kind, 5.6, 5.1, 0.38, I.kind === 'kim loại' ? '#6dc8ff' : I.kind === 'phi kim' ? '#ffa46a' : '#7fe0a0'); G.traverse(o => { o.castShadow = false; }); }
    function paint() { lead(hud, paint, S, [], 'Điền electron vào các ô orbital', 'Kéo thanh trượt để tăng dần số hiệu nguyên tử Z. Mỗi ô vuông là một AO, mỗi mũi tên là một electron. <b>Dự đoán: electron mới thêm sẽ vào ô nào? Vì sao ở phân lớp p các electron vào mỗi ô một cái rồi mới ghép đôi? Electron thứ 19 vào 3d hay 4s?</b>',
      'Electron được xếp theo ba quy tắc: <b>nguyên lí vững bền</b> (chiếm AO có mức năng lượng từ thấp đến cao: 1s 2s 2p 3s 3p 4s 3d…), <b>nguyên lí Pauli</b> (mỗi AO tối đa 2 electron có chiều tự quay ngược nhau), <b>quy tắc Hund</b> (trong một phân lớp, số electron độc thân là tối đa). Mức 4s thấp hơn 3d nên K, Ca điền 4s trước. Nguyên tử có <b>1, 2, 3 electron lớp ngoài cùng</b> thường là kim loại (trừ H, He, B); có <b>5, 6, 7</b> thường là phi kim; có <b>8</b> (He có 2) là khí hiếm.', [], h('div', {}, Lab.hSlider('Số hiệu nguyên tử Z', 1, 20, 1, S.z, v => { S.z = v; }, v => 'Z = ' + v + ' (' + EL[v - 1] + ')'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Cấu hình electron nguyên tử', 'Hóa 10 · Cấu trúc lớp vỏ electron');
    ui.p(P, 'Lớp electron: K (n = 1), L (n = 2), M (n = 3), N (n = 4). Phân lớp s có 1 AO, p có 3 AO, d có 5 AO. Cấu hình electron được viết theo thứ tự lớp, ví dụ K: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹.');
    ui.note(P, 'Chỉ xét 20 nguyên tố đầu tiên nên phân lớp 3d luôn trống; nó được vẽ để thấy mức 3d nằm trên 4s.');
    Lab.details(P, ANS, 'O (Z = 8): 1s² 2s² 2p⁴, có 2 electron độc thân.<br>Cl (Z = 17): 1s² 2s² 2p⁶ 3s² 3p⁵, 7 electron lớp ngoài cùng → phi kim.<br>Ca (Z = 20): 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² → kim loại.');
    paint();
    return { hudOnly: true, update() { const key = '' + S.z; if (key !== A.key) { A.key = key; scene(); } const I = info(S.z); lb.el.textContent = EL[S.z - 1] + ': ' + I.cfg; } };
  },
});

/* ---------- Xu hướng biến đổi trong bảng tuần hoàn ---------- */
Lab.register({
  id: 'xu-huong-tuan-hoan', subject: 'hoa', group: 'Hóa 10 · Bảng tuần hoàn', icon: '📊', title: 'Xu hướng tuần hoàn', desc: 'Bán kính nguyên tử, độ âm điện của các nguyên tố nhóm A và tính acid – base của oxide, hydroxide chu kì 3',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { m: 0, show: false }, A = { key: '' }, G = new T.Group(); wall(root); root.add(G); const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const SY = ['Li Be B C N O F', 'Na Mg Al Si P S Cl', 'K Ca Ga Ge As Se Br', 'Rb Sr In Sn Sb Te I'].map(s => s.split(' ')), GR = ['IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA'];
    const RAD = [[152, 112, 88, 77, 70, 66, 64], [186, 160, 143, 117, 110, 104, 99], [227, 197, 122, 122, 121, 117, 114], [248, 215, 163, 140, 141, 143, 133]], EN = [[0.98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98], [0.93, 1.31, 1.61, 1.90, 2.19, 2.58, 3.16], [0.82, 1.00, 1.81, 2.01, 2.18, 2.55, 2.96], [0.82, 0.95, 1.78, 1.96, 2.05, 2.10, 2.66]];
    const OX = [['Na₂O', 'NaOH', 'base mạnh'], ['MgO', 'Mg(OH)₂', 'base yếu'], ['Al₂O₃', 'Al(OH)₃', 'lưỡng tính'], ['SiO₂', 'H₂SiO₃', 'acid rất yếu'], ['P₂O₅', 'H₃PO₄', 'acid trung bình'], ['SO₃', 'H₂SO₄', 'acid mạnh'], ['Cl₂O₇', 'HClO₄', 'acid rất mạnh']];
    const MODE = ['Bán kính nguyên tử', 'Độ âm điện', 'Oxide, hydroxide chu kì 3'], X = c => -5.4 + c * 1.9, Y = r => 7.9 - r * 1.15;
    function scene() { Lab.clearGroup(G); const m = S.m;
      if (m === 2) { OX.forEach((o, c) => { const x = -6.6 + c * 2.2, col = mixc(0x4a8cff, 0xff5a4a, c / 6); G.add(Lab.box(2.0, 3.6, 0.2, new T.MeshStandardMaterial({ color: col, roughness: 0.7 }), x, 6.1, 0, 0.08)); txt(G, SY[1][c], x, 7.45, 0.6, '#ffffff'); txt(G, o[0], x, 6.6, 0.42, '#ffffff'); txt(G, o[1], x, 5.9, 0.42, '#ffffff'); txt(G, o[2], x, 5.0, 0.3, '#ffe9a8'); }); txt(G, 'tính base giảm dần  →  tính acid tăng dần', 0, 3.75, 0.42, '#ffd84a'); txt(G, 'Chu kì 3', 0, 8.45, 0.42, '#cfd6ea'); G.traverse(o => { o.castShadow = false; }); return; }
      GR.forEach((g, c) => txt(G, g, X(c), 8.75, 0.34, '#cfd6ea')); SY.forEach((row, r) => { txt(G, 'CK ' + (r + 2), -7.3, Y(r), 0.32, '#cfd6ea'); row.forEach((s, c) => { const x = X(c), y = Y(r);
        if (m === 0) { G.add(ball(RAD[r][c] / 430, M(mixc(0x6dc8ff, 0xffa46a, c / 6).getHex(), 0.5), x - 0.25, y, 0)); txt(G, s, x + 0.62, y + 0.2, 0.34, '#ffffff', 0.8); txt(G, '' + RAD[r][c], x + 0.62, y - 0.22, 0.26, '#cfd6ea', 0.8); }
        else { const hh = EN[r][c] * 0.26; G.add(Lab.box(0.5, hh, 0.5, M(mixc(0x6dc8ff, 0xffa46a, EN[r][c] / 4).getHex(), 0.5), x - 0.25, y - 0.5 + hh / 2, 0, 0.03)); txt(G, s, x + 0.55, y - 0.1, 0.34, '#ffffff', 0.8); txt(G, fm(EN[r][c], 2), x + 0.55, y - 0.48, 0.26, '#cfd6ea', 0.8); } }); });
      txt(G, m === 0 ? 'trong chu kì: bán kính giảm dần  →' : 'trong chu kì: độ âm điện tăng dần  →', 0, 3.55, 0.38, '#ffd84a'); G.traverse(o => { o.castShadow = false; }); }
    function paint() { lead(hud, paint, S, MODE.map((x, j) => [x, () => { S.m = j; S.show = false; }, S.m === j ? 'on' : '']), MODE[S.m] + (S.m === 0 ? ' (pm)' : S.m === 1 ? ' (thang Pauling)' : ''), S.m === 2 ? 'Bảy nguyên tố chu kì 3 với oxide cao nhất và hydroxide tương ứng. <b>Dự đoán: đi từ Na đến Cl, tính base và tính acid của các hợp chất này thay đổi thế nào? Chất nào vừa tác dụng với acid vừa tác dụng với base?</b>' : 'Mỗi ô là một nguyên tố nhóm A, xếp theo chu kì (hàng) và nhóm (cột). <b>Dự đoán: đi từ trái sang phải trong một chu kì, ' + (S.m ? 'độ âm điện' : 'bán kính nguyên tử') + ' tăng hay giảm? Đi từ trên xuống trong một nhóm thì sao? Vì sao?</b>',
      S.m === 2 ? 'Trong một chu kì, theo chiều tăng của điện tích hạt nhân, <b>tính base của oxide và hydroxide giảm dần, tính acid tăng dần</b>: NaOH là base mạnh, Al(OH)₃ lưỡng tính, HClO₄ là acid rất mạnh. Điều này phù hợp với tính kim loại giảm dần, tính phi kim tăng dần từ Na đến Cl.' : S.m === 0 ? '<b>Trong một chu kì</b>, số lớp electron như nhau nhưng điện tích hạt nhân tăng, hút electron mạnh hơn nên <b>bán kính nguyên tử giảm dần</b>. <b>Trong một nhóm A</b>, số lớp electron tăng nên <b>bán kính tăng dần</b>. Bán kính càng lớn, electron lớp ngoài càng dễ bị tách ra: tính kim loại tăng.' : '<b>Độ âm điện</b> đặc trưng cho khả năng hút electron liên kết của nguyên tử. <b>Trong một chu kì</b> độ âm điện <b>tăng dần</b> (tính phi kim tăng, tính kim loại giảm); <b>trong một nhóm A</b> độ âm điện <b>giảm dần</b> (tính kim loại tăng, tính phi kim giảm). Fluorine có độ âm điện lớn nhất (3,98). Đây là nội dung của <b>định luật tuần hoàn</b>: tính chất các nguyên tố biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân.', []); }
    ctx.view([0, 6.0, 23], [0, 5.0, 0], { min: 6, max: 60 });
    ui.title(P, 'Xu hướng biến đổi tính chất trong bảng tuần hoàn', 'Hóa 10 · Bảng tuần hoàn');
    ui.p(P, 'Thẻ 1: quả cầu vẽ theo tỉ lệ bán kính nguyên tử. Thẻ 2: cột càng cao, màu càng cam thì độ âm điện càng lớn. Thẻ 3: màu xanh là tính base, màu đỏ là tính acid.');
    ui.note(P, 'Chỉ vẽ các nguyên tố nhóm IA đến VIIA của chu kì 2 đến 5. Bán kính nguyên tử (pm) và độ âm điện (Pauling) là số liệu tham khảo, có thể lệch nhẹ so với bảng trong sách giáo khoa.');
    Lab.details(P, ANS, 'Chu kì (trái → phải): bán kính giảm, độ âm điện tăng, tính kim loại giảm, tính phi kim tăng.<br>Nhóm A (trên → dưới): bán kính tăng, độ âm điện giảm, tính kim loại tăng, tính phi kim giảm.');
    paint();
    return { hudOnly: true, update() { const key = '' + S.m; if (key !== A.key) { A.key = key; scene(); } lb.el.textContent = S.m === 0 ? 'Trong nhóm: bán kính tăng dần từ trên xuống' : S.m === 1 ? 'Trong nhóm: độ âm điện giảm dần từ trên xuống' : 'Na → Cl: base mạnh → lưỡng tính → acid mạnh'; } };
  },
});

/* ---------- Liên kết ion ---------- */
Lab.register({
  id: 'lien-ket-ion', subject: 'hoa', group: 'Hóa 10 · Liên kết hóa học', icon: '🧂', title: 'Liên kết ion, tinh thể NaCl', desc: 'Nguyên tử Na nhường electron cho Cl tạo ion Na⁺ và Cl⁻ hút nhau; các ion xếp thành mạng tinh thể lập phương',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0, key: '', e: null }, G = new T.Group(); G.position.set(0, 6.0, 0); wall(root); root.add(G); const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    function atom(g, x, sh, col, r0) { g.add(ball(r0, M(col, 0.5), x, 0, 0)); sh.forEach((n, k) => { const r = 0.75 + k * 0.55, ring = ringM(r, 0x8f98a8, 0.012); ring.position.set(x, 0, 0); g.add(ring); for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + k * 0.4; g.add(ball(0.08, M(0x6dc8ff, 0.4), x + r * Math.cos(a), r * Math.sin(a), 0)); } }); }
    function scene() { Lab.clearGroup(G); A.e = null; G.rotation.set(0, 0, 0);
      if (S.tab === 1) { G.rotation.x = 0.3; const d = 1.25; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) { const na = (i + j + k + 3) % 2 === 0; G.add(ball(na ? 0.3 : 0.5, M(na ? 0xb49cf0 : 0x7fe0a0, 0.45), i * d, j * d, k * d)); if (i < 1) stick(G, V(i * d, j * d, k * d), V((i + 1) * d, j * d, k * d), 0.025, M(0x8f98a8, 0.6)); if (j < 1) stick(G, V(i * d, j * d, k * d), V(i * d, (j + 1) * d, k * d), 0.025, M(0x8f98a8, 0.6)); if (k < 1) stick(G, V(i * d, j * d, k * d), V(i * d, j * d, (k + 1) * d), 0.025, M(0x8f98a8, 0.6)); } return; }
      const p = S.go ? smooth(clamp(A.p / 0.5)) : 0, q = S.go ? smooth(clamp((A.p - 0.55) / 0.45)) : 0, xa = -3.2 + q * 0.9, xb = 3.2 - q * 0.9, done = p >= 1;
      atom(G, xa, done ? [2, 8] : [2, 8, 0], 0xb49cf0, 0.3); atom(G, xb, done ? [2, 8, 8] : [2, 8, 7], 0x7fe0a0, 0.3);
      if (!done) { const r3 = 0.75 + 2 * 0.55, sx = xa + r3; A.e = ball(0.11, M(0xffd84a, 0.4), lerp(sx, xb - r3, p), Math.sin(p * 3.1416) * 0.9, 0.05); G.add(A.e); const ring = ringM(r3, 0x8f98a8, 0.012); ring.position.set(xa, 0, 0); G.add(ring); }
      txt(G, done ? 'Na⁺' : 'Na', xa, -2.45, 0.55, '#d9ccff', 0.4); txt(G, done ? 'Cl⁻' : 'Cl', xb, -2.45, 0.55, '#b6f0c8', 0.4); txt(G, done ? '2, 8' : '2, 8, 1', xa, 2.45, 0.38, '#cfd6ea', 0.4); txt(G, done ? '2, 8, 8' : '2, 8, 7', xb, 2.45, 0.38, '#cfd6ea', 0.4); if (q > 0.9) txt(G, '← lực hút tĩnh điện →', 0, -3.15, 0.38, '#ffd84a', 0.6); }
    function paint() { const tb = [['Na + Cl → NaCl', () => { S.tab = 0; S.show = false; }, S.tab ? '' : 'on'], ['Tinh thể NaCl', () => { S.tab = 1; S.show = false; }, S.tab ? 'on' : '']];
      if (S.tab === 0) lead(hud, paint, S, tb, 'Sự hình thành liên kết ion trong NaCl', 'Na (Z = 11) có 1 electron lớp ngoài cùng, Cl (Z = 17) có 7 electron lớp ngoài cùng. <b>Dự đoán: để đạt lớp vỏ bền vững 8 electron như khí hiếm, mỗi nguyên tử sẽ nhường hay nhận electron? Sau đó hai hạt mang điện gì và tương tác với nhau thế nào?</b>',
        'Theo <b>quy tắc octet</b>, nguyên tử có xu hướng đạt lớp vỏ ngoài cùng 8 electron như khí hiếm. <b>Na → Na⁺ + 1e</b> (cấu hình của Ne); <b>Cl + 1e → Cl⁻</b> (cấu hình của Ar). Hai ion trái dấu hút nhau bằng <b>lực hút tĩnh điện</b>: đó là <b>liên kết ion</b>. Liên kết ion thường hình thành giữa kim loại điển hình và phi kim điển hình (hiệu độ âm điện ≥ 1,7).', [[S.go ? '↺ Làm lại' : '▶ Cho Na gặp Cl', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
      else lead(hud, paint, S, tb, 'Mạng tinh thể ion của muối ăn', 'Quả cầu tím nhỏ là ion Na⁺, quả cầu xanh lớn là ion Cl⁻. Kéo chuột để xoay mô hình. <b>Dự đoán: mỗi ion Na⁺ được bao quanh bởi mấy ion Cl⁻ gần nhất? Vì sao muối ăn rắn, giòn và khó nóng chảy?</b>',
        'Trong tinh thể NaCl, các ion xếp luân phiên ở các đỉnh của hình lập phương; <b>mỗi ion được bao quanh bởi 6 ion trái dấu</b> gần nhất. Lực hút tĩnh điện giữa các ion rất mạnh nên hợp chất ion <b>là chất rắn, khó nóng chảy</b> (NaCl nóng chảy ở 801 °C), <b>cứng nhưng giòn</b>; thường tan nhiều trong nước; <b>dẫn điện khi nóng chảy hoặc khi tan trong nước</b>, không dẫn điện ở trạng thái rắn.', []); }
    ctx.view([0, 6.3, 21], [0, 5.3, 0], { min: 5, max: 60 });
    ui.title(P, 'Liên kết ion', 'Hóa 10 · Liên kết hóa học');
    ui.p(P, 'Thẻ 1 vẽ các lớp electron dưới dạng vòng tròn để dễ đếm; chấm vàng là electron được chuyển từ Na sang Cl. Thẻ 2 là một mẩu nhỏ (3 × 3 × 3 ion) của mạng tinh thể.');
    ui.note(P, 'Vòng tròn chỉ là cách vẽ quy ước cho lớp electron; electron thực không chuyển động trên quỹ đạo tròn (xem mô phỏng "Orbital nguyên tử s, p").');
    Lab.details(P, ANS, 'Na: 1s² 2s² 2p⁶ 3s¹ → Na⁺: 1s² 2s² 2p⁶.<br>Cl: 1s² 2s² 2p⁶ 3s² 3p⁵ → Cl⁻: 1s² 2s² 2p⁶ 3s² 3p⁶.<br>2Na + Cl₂ → 2NaCl.');
    paint();
    return { hudOnly: true, update(dt) { if (S.tab === 0 && S.go && A.p < 1) A.p = Math.min(1, A.p + dt / 5); const key = S.tab + '|' + (S.go ? A.p.toFixed(2) : 0); if (key !== A.key) { A.key = key; scene(); } if (S.tab === 1) G.rotation.y += dt * 0.3; lb.el.textContent = S.tab ? 'Mỗi ion có 6 ion trái dấu ở gần nhất' : !S.go ? 'Na: 1 electron ngoài cùng · Cl: 7 electron ngoài cùng' : A.p < 0.5 ? 'Na nhường 1 electron cho Cl' : 'Na⁺ và Cl⁻ hút nhau: liên kết ion'; } };
  },
});

/* ---------- Phản ứng oxi hóa – khử ---------- */
Lab.register({
  id: 'oxi-hoa-khu', subject: 'hoa', group: 'Hóa 10 · Phản ứng oxi hóa – khử', icon: '🔁', title: 'Đinh sắt trong dung dịch CuSO₄', desc: 'Sắt nhường electron cho ion Cu²⁺: dung dịch nhạt màu xanh, đồng đỏ bám trên đinh; xác định chất khử, chất oxi hóa qua số oxi hóa',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { go: false, show: false }, A = { p: 0, key: '', t: 0 }, G = new T.Group(), B = 3.6; wall(root); root.add(G, Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, B - 0.15, 0, 0.04)); const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const BK = [[0, 0], [1.6, 0], [1.7, 0.1], [1.7, 3.4], [1.78, 3.5]], bk = pot(root, BK, -4.6, B, 0x2f8cff, 0.6); bk.liq.set(0.08, 2.6);
    const nailM = new T.MeshStandardMaterial({ color: 0x9aa3b2, roughness: 0.4, metalness: 0.6 }), nail = Lab.cyl(0.11, 3.2, nailM, -4.6, B + 2.0, 0, 16), coat = Lab.cyl(0.16, 2.3, new T.MeshStandardMaterial({ color: 0xb5532a, roughness: 0.8, transparent: true, opacity: 0 }), -4.6, B + 1.3, 0, 16); root.add(nail, coat, Lab.cyl(0.24, 0.1, nailM, -4.6, B + 3.62, 0, 16));
    function scene() { Lab.clearGroup(G); const t = A.t, on = S.go, ph = on ? (t * 0.35) % 1 : 0, mv = smooth(clamp(ph / 0.6)), done = ph > 0.6;
      G.add(Lab.box(9.4, 4.9, 0.1, M(0x1c2440, 0.9), 3.4, 6.1, -0.6, 0.1)); txt(G, 'Nhìn ở mức nguyên tử', 3.4, 8.2, 0.36, '#cfd6ea');
      G.add(ball(0.55, M(0x9aa3b2, 0.4), 0.9, 6.3, 0), ball(0.5, M(done ? 0xb5532a : 0x2f8cff, 0.4), 5.9, 6.3, 0));
      if (on && !done) [0.25, -0.25].forEach(dy => G.add(ball(0.1, M(0xffd84a, 0.4), lerp(1.5, 5.4, mv), 6.3 + dy + Math.sin(mv * 3.1416) * 0.7 * Math.sign(dy), 0.1)));
      txt(G, !on ? 'Fe' : done ? 'Fe²⁺' : 'Fe', 0.9, 6.3, 0.4, '#10182f', 0.7); txt(G, done ? 'Cu' : 'Cu²⁺', 5.9, 6.3, 0.4, done ? '#ffffff' : '#ffffff', 0.7);
      txt(G, 'số oxi hóa: 0 → +2', 0.9, 5.25, 0.34, '#ffd84a'); txt(G, 'số oxi hóa: +2 → 0', 5.9, 5.25, 0.34, '#ffd84a'); txt(G, 'chất khử (bị oxi hóa)', 0.9, 4.7, 0.32, '#6dc8ff'); txt(G, 'chất oxi hóa (bị khử)', 5.9, 4.7, 0.32, '#ffa46a'); txt(G, '2e', 3.4, 7.35, 0.4, '#ffd84a'); txt(G, '→', 3.4, 6.85, 0.5, '#ffd84a'); G.traverse(o => { o.castShadow = false; }); }
    function paint() { lead(hud, paint, S, [], 'Fe + CuSO₄ → FeSO₄ + Cu', 'Thả một chiếc đinh sắt sạch vào cốc dung dịch copper(II) sulfate màu xanh. <b>Dự đoán: sau một lúc, màu dung dịch và bề mặt đinh thay đổi thế nào? Nguyên tử nào nhường electron, hạt nào nhận electron?</b>',
      'Đinh sắt được phủ một lớp <b>đồng màu đỏ</b>, dung dịch <b>nhạt dần màu xanh</b>. <b>Fe → Fe²⁺ + 2e</b>: số oxi hóa của sắt tăng từ 0 lên +2, đây là <b>quá trình oxi hóa</b>, Fe là <b>chất khử</b>. <b>Cu²⁺ + 2e → Cu</b>: số oxi hóa của đồng giảm từ +2 xuống 0, đây là <b>quá trình khử</b>, Cu²⁺ là <b>chất oxi hóa</b>. <b>Phản ứng oxi hóa – khử</b> là phản ứng có sự chuyển electron giữa các chất, làm thay đổi số oxi hóa của nguyên tố. Số electron chất khử nhường luôn bằng số electron chất oxi hóa nhận (cơ sở của phương pháp thăng bằng electron).', [[S.go ? '↺ Làm lại' : '▶ Thả đinh sắt vào dung dịch', () => { S.go = !S.go; A.p = 0; A.t = 0; }, 'pri']]); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Phản ứng oxi hóa – khử', 'Hóa 10 · Phản ứng oxi hóa – khử');
    ui.p(P, 'Bên trái là thí nghiệm nhìn bằng mắt thường. Khung bên phải phóng to một nguyên tử sắt và một ion đồng: hai chấm vàng là hai electron được chuyển từ Fe sang Cu²⁺ (lặp lại liên tục).');
    ui.note(P, 'Mẹo nhớ: chất khử là chất nhường electron (số oxi hóa tăng), chất oxi hóa là chất nhận electron (số oxi hóa giảm). Ion SO₄²⁻ không tham gia phản ứng nên không vẽ.');
    Lab.details(P, ANS, 'Fe⁰ + Cu⁺²SO₄ → Fe⁺²SO₄ + Cu⁰.<br>Thăng bằng electron: 1 × (Fe → Fe²⁺ + 2e); 1 × (Cu²⁺ + 2e → Cu).');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) { A.p = Math.min(1, A.p + dt / 12); A.t += dt; } const p = S.go ? A.p : 0; bk.liq.color(mixc(0x2f8cff, 0xbfe8c8, p)); coat.material.opacity = smooth(clamp(p * 1.6)) * 0.95; coat.visible = p > 0.02; const key = S.go ? (A.t * 20 | 0) : -1; if (key !== A.key) { A.key = key; scene(); } lb.el.textContent = !S.go ? 'Dung dịch CuSO₄ màu xanh, đinh sắt màu xám' : p < 1 ? 'Đồng đỏ bám dần lên đinh, dung dịch nhạt màu' : 'Fe là chất khử · Cu²⁺ là chất oxi hóa'; } };
  },
});

/* ---------- Năng lượng liên kết và biến thiên enthalpy ---------- */
Lab.register({
  id: 'nang-luong-lien-ket', subject: 'hoa', group: 'Hóa 10 · Năng lượng hóa học', icon: '📉', title: 'Năng lượng liên kết và ΔH', desc: 'Phá vỡ liên kết cũ thu năng lượng, tạo liên kết mới tỏa năng lượng: tính biến thiên enthalpy của phản ứng từ năng lượng liên kết',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, st: 0, show: false }, A = { p: 0, key: '' }, G = new T.Group(); wall(root); root.add(G); const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const RX = [{ n: 'H₂ + Cl₂ → 2HCl', a: ['H', 0xf2f4fa, 0.26], b: ['Cl', 0x7fe0a0, 0.42], brk: [['H–H', 436], ['Cl–Cl', 243]], frm: ['H–Cl', 432] }, { n: 'N₂ + O₂ → 2NO', a: ['N', 0x6d8cff, 0.36], b: ['O', 0xff5a4a, 0.34], brk: [['N≡N', 945], ['O=O', 498]], frm: ['N=O', 631] }];
    const Y0 = 4.6;
    function pair(x, y, p1, p2, d) { G.add(ball(p1[2], M(p1[1], 0.4), x - d / 2, y, 0.3), ball(p2[2], M(p2[1], 0.4), x + d / 2, y, 0.3)); }
    function scene() { Lab.clearGroup(G); const r = RX[S.k], eb = r.brk[0][1] + r.brk[1][1], ef = 2 * r.frm[1], dH = eb - ef, yA = Y0 + 3.6, yP = yA - ef / eb * 3.6, st = S.st, p = smooth(A.p), lv = (x, y, c) => stick(G, V(x - 1.7, y, 0), V(x + 1.7, y, 0), 0.04, M(c, 0.5));
      stick(G, V(-7.4, 3.5, 0), V(-7.4, 8.8, 0), 0.03, M(0xcfd6ea, 0.5)); txt(G, 'enthalpy ↑', -7.4, 9.05, 0.32, '#cfd6ea');
      lv(-4.8, Y0, 0xcfd6ea); txt(G, 'chất đầu', -4.8, Y0 - 0.4, 0.32, '#cfd6ea'); if (st >= 1) { lv(0, yA, 0xffd84a); txt(G, 'nguyên tử tự do', 0, yA - 0.4, 0.32, '#ffd84a'); } if (st >= 2) { lv(4.8, yP, 0x7fe0a0); txt(G, 'sản phẩm', 7.3, yP, 0.32, '#7fe0a0'); }
      const d1 = st === 0 ? 0 : st === 1 ? p : 1, d2 = st === 2 ? p : 0, x = lerp(lerp(-4.8, 0, d1), 4.8, d2), y = lerp(lerp(Y0, yA, d1), yP, d2) + 0.5, sep = st === 1 ? p : st === 2 ? 1 - p : 0;
      if (st < 2 || p < 0.5) { pair(x - 0.85, y, r.a, r.a, r.a[2] * 1.5 + sep * 0.5); pair(x + 0.85, y, r.b, r.b, r.b[2] * 1.5 + sep * 0.5); } else { pair(x - 1.0, y, r.a, r.b, (r.a[2] + r.b[2]) + sep * 0.5); pair(x + 1.0, y, r.a, r.b, (r.a[2] + r.b[2]) + sep * 0.5); }
      if (st >= 1) { txt(G, 'phá vỡ ' + r.brk[0][0] + ' và ' + r.brk[1][0], -2.4, (Y0 + yA) / 2 + 0.2, 0.3, '#ff9a8a'); txt(G, 'thu ' + r.brk[0][1] + ' + ' + r.brk[1][1] + ' = ' + eb + ' kJ', -2.4, (Y0 + yA) / 2 - 0.25, 0.32, '#ff9a8a'); }
      if (st >= 2) { txt(G, 'tạo 2 liên kết ' + r.frm[0], 2.5, (yA + yP) / 2 + 0.2, 0.3, '#7fe0a0'); txt(G, 'tỏa 2 × ' + r.frm[1] + ' = ' + ef + ' kJ', 2.5, (yA + yP) / 2 - 0.25, 0.32, '#7fe0a0'); if (p > 0.95) txt(G, 'ΔH = ' + eb + ' − ' + ef + ' = ' + (dH > 0 ? '+' : '−') + Math.abs(dH) + ' kJ', 5.0, 8.35, 0.42, '#ffd84a'); } }
    function paint() { const r = RX[S.k], eb = r.brk[0][1] + r.brk[1][1], ef = 2 * r.frm[1], dH = eb - ef; lead(hud, paint, S, RX.map((x, j) => [x.n, () => { S.k = j; S.st = 0; A.p = 0; S.show = false; }, S.k === j ? 'on' : '']), r.n + ' · bước ' + S.st + '/2', 'Muốn tạo chất mới phải phá vỡ liên kết trong chất đầu rồi tạo liên kết mới trong sản phẩm. <b>Dự đoán: bước nào thu năng lượng, bước nào tỏa năng lượng? Với phản ứng này, tổng lại là tỏa nhiệt hay thu nhiệt?</b>',
      'Phá vỡ liên kết <b>thu</b> năng lượng: ' + r.brk[0][1] + ' + ' + r.brk[1][1] + ' = <b>' + eb + ' kJ</b>. Hình thành liên kết <b>tỏa</b> năng lượng: 2 × ' + r.frm[1] + ' = <b>' + ef + ' kJ</b>. <b>Δ<sub>r</sub>H = ΣE<sub>b</sub>(chất đầu) − ΣE<sub>b</sub>(sản phẩm) = ' + (dH > 0 ? '+' : '−') + Math.abs(dH) + ' kJ</b>. ' + (dH < 0 ? 'ΔH &lt; 0: phản ứng <b>tỏa nhiệt</b>, sản phẩm có mức năng lượng thấp hơn chất đầu.' : 'ΔH &gt; 0: phản ứng <b>thu nhiệt</b>, sản phẩm có mức năng lượng cao hơn chất đầu; phản ứng chỉ xảy ra ở nhiệt độ rất cao (tia lửa điện, sấm sét).'), [[S.st < 2 ? '▶ Bước ' + (S.st + 1) + ': ' + (S.st ? 'tạo liên kết mới' : 'phá vỡ liên kết cũ') : '↺ Làm lại', () => { S.st = S.st < 2 ? S.st + 1 : 0; A.p = 0; }, 'pri']]); }
    ctx.view([0, 6.0, 23], [0, 5.0, 0], { min: 6, max: 60 });
    ui.title(P, 'Năng lượng liên kết và biến thiên enthalpy', 'Hóa 10 · Năng lượng hóa học');
    ui.p(P, '<b>Năng lượng liên kết E<sub>b</sub></b> là năng lượng cần để phá vỡ 1 mol liên kết ở thể khí thành các nguyên tử. Biến thiên enthalpy chuẩn của phản ứng (các chất ở thể khí) có thể tính gần đúng: Δ<sub>r</sub>H = ΣE<sub>b</sub>(chất đầu) − ΣE<sub>b</sub>(sản phẩm).');
    ui.note(P, 'Năng lượng liên kết (kJ/mol) là giá trị trung bình tham khảo: H–H 436, Cl–Cl 243, H–Cl 432, N≡N 945, O=O 498, liên kết trong NO 631. Số trong sách giáo khoa có thể lệch vài đơn vị. Độ cao các bậc vẽ theo tỉ lệ năng lượng.');
    Lab.details(P, ANS, 'H₂ + Cl₂ → 2HCl: ΔH = (436 + 243) − 2 × 432 = −185 kJ (tỏa nhiệt).<br>N₂ + O₂ → 2NO: ΔH = (945 + 498) − 2 × 631 = +181 kJ (thu nhiệt).');
    paint();
    return { hudOnly: true, update(dt) { if (S.st && A.p < 1) A.p = Math.min(1, A.p + dt / 2.5); const key = S.k + '|' + S.st + '|' + A.p.toFixed(2); if (key !== A.key) { A.key = key; scene(); } const r = RX[S.k], dH = r.brk[0][1] + r.brk[1][1] - 2 * r.frm[1]; lb.el.textContent = S.st === 0 ? 'Chất đầu: ' + r.n.split(' → ')[0] : S.st === 1 ? 'Phá vỡ liên kết: thu năng lượng' : A.p < 1 ? 'Tạo liên kết mới: tỏa năng lượng' : (dH < 0 ? 'Tỏa nhiệt' : 'Thu nhiệt') + ': ΔH = ' + (dH > 0 ? '+' : '−') + Math.abs(dH) + ' kJ'; } };
  },
});

/* đưa mô phỏng liên kết ion lên đầu bài Liên kết hóa học (học trước liên kết cộng hóa trị) */
(() => { const i = Lab.sims.findIndex(s => s.id === 'lien-ket-ion'), s = Lab.sims.splice(i, 1)[0], j = Lab.sims.findIndex(x => x.group === s.group); Lab.sims.splice(j < 0 ? Lab.sims.length : j, 0, s); })();
})();
