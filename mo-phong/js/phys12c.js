/* Vật lí 12 – Chương Từ trường: từ trường của dòng điện, lực từ và cảm ứng từ, từ thông và cảm ứng điện từ,
   máy phát điện xoay chiều, máy biến áp, điện từ trường */
(function () {
'use strict';
const T = THREE, { V, clamp } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { ball, basic, fm, ANS, D2R } = Lab.k, { wall } = Lab.kb, { arrow, line, graph, side, noSh, SUB } = Lab.k10, { GR, PI2, sld, sg, seg } = Lab.k12p;
const UP = V(0, 1, 0), tv = V(), CU = 0xd9a05a, RED = 0xd9413a, BLU = 0x3a6fd9, FB = 0x6fb6ff;
/* đường sức có mũi tên: fline(nhóm, các điểm, màu, số mũi tên) trả về các mũi tên; aim(mũi tên, ±1) đổi chiều */
const fline = (g, pts, col, nc, r = 0.025) => { const m = basic(col); g.add(Lab.tube(pts, r, m, pts.length * 2)); const cs = [];
  for (let k = 0; k < nc; k++) { const i = Math.min(pts.length - 2, Math.floor((k + 0.5) / nc * (pts.length - 1))), c = new T.Mesh(new T.ConeGeometry(0.13, 0.38, 10), m); c.position.copy(pts[i]); c.d = pts[i + 1].clone().sub(pts[i]).normalize(); g.add(c); cs.push(c); } return cs; };
const aim = (cs, s) => cs.forEach(c => c.quaternion.setFromUnitVectors(UP, tv.copy(c.d).multiplyScalar(s)));
const ell = (cx, cy, ax, by, dir = 1) => Array.from({ length: 49 }, (_, i) => { const a = dir * i / 48 * PI2; return V(cx + ax * Math.cos(a), cy + by * Math.sin(a), 0); });
const ring = (r, y) => Array.from({ length: 49 }, (_, i) => { const a = i / 48 * PI2; return V(r * Math.cos(a), y, -r * Math.sin(a)); });
const wall3 = root => root.add(Lab.box(28, 12, 0.1, M(0x10182f, 0.9), 0, 4.6, -4.4, 0.05));
const magnet = (root, x, col) => root.add(Lab.box(1, 3.6, 3.6, M(col, 0.5), x, 6.3, 0, 0.08));

/* ---------- Từ trường của dòng điện ---------- */
Lab.register({
  id: 'tu-truong-dong-dien', subject: SUB, group: GR + 'Từ trường', icon: '🧲', title: 'Từ trường của dòng điện', desc: 'Đường sức từ quanh dây dẫn thẳng, vòng dây tròn và ống dây có dòng điện; đổi chiều dòng điện và dùng quy tắc nắm tay phải',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, s: 1, show: false }, CY = 6.3, G = [0, 1, 2].map(() => { const g = new T.Group(); g.position.y = CY; root.add(g); return g; }), FL = [[], [], []], IC = [[], [], []];
    wall3(root);
    /* dây thẳng */ G[0].add(Lab.cyl(0.09, 6, M(CU, 0.4), 0, 0, 0, 12)); [[1.1, 0], [2.0, 0], [3.0, 0], [1.5, 2.0], [1.5, -2.0]].forEach(q => FL[0].push(...fline(G[0], ring(q[0], q[1]), FB, 4))); IC[0] = fline(G[0], [V(0.01, -2.9, 0), V(0, 0, 0), V(0.01, 2.9, 0)], 0xffd84a, 3, 0.03);
    /* vòng dây */ { const R = 1.3, t = new T.Mesh(new T.TorusGeometry(R, 0.08, 10, 64), M(CU, 0.4)); t.rotation.y = Math.PI / 2; G[1].add(t);
      FL[1].push(...fline(G[1], [V(-4.6, 0, 0), V(0, 0.001, 0), V(4.6, 0, 0)], FB, 3)); [[0.1, 0.5, 0.4], [0.35, 1.2, 0.85], [0.6, 2.0, 1.2]].forEach(q => { FL[1].push(...fline(G[1], ell(0, R + q[0], q[1], q[2], 1), FB, 3), ...fline(G[1], ell(0, -R - q[0], q[1], q[2], -1), FB, 3)); });
      IC[1] = [[V(0, R, 0), V(0, 0, 1)], [V(0, -R, 0), V(0, 0, -1)]].map(q => { const c = new T.Mesh(new T.ConeGeometry(0.17, 0.5, 10), basic(0xffd84a)); c.position.copy(q[0]); c.d = q[1]; G[1].add(c); return c; }); }
    /* ống dây */ { const R = 1.0, hp = []; for (let i = 0; i <= 400; i++) { const u = i / 400, a = u * PI2 * 10; hp.push(V(-2.5 + 5 * u, R * Math.cos(a), R * Math.sin(a))); } G[2].add(Lab.tube(hp, 0.06, M(CU, 0.4), 800));
      FL[2].push(...fline(G[2], [V(-5.4, 0, 0), V(0, 0.001, 0), V(5.4, 0, 0)], FB, 3)); [[3.0, 0.95, 1.2], [3.7, 1.35, 1.85]].forEach(q => { FL[2].push(...fline(G[2], ell(0, q[2], q[0], q[1], 1), FB, 3), ...fline(G[2], ell(0, -q[2], q[0], q[1], -1), FB, 3)); });
      IC[2] = [-2, 0, 2].map(x => { const c = new T.Mesh(new T.ConeGeometry(0.17, 0.5, 10), basic(0xffd84a)); c.position.set(x, R + 0.05, 0); c.d = V(0, 0, 1); G[2].add(c); return c; }); }
    noSh(root); const lN = ctx.label('N', V(), 'red'), lS = ctx.label('S', V(), 'blue'), lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4;
    const KD = ['Dây dẫn thẳng', 'Vòng dây tròn', 'Ống dây'];
    function paint() {
      lead(hud, paint, S, KD.map((n, i) => [n, () => { S.k = i; }, S.k === i ? 'on' : '']), 'Quy tắc nắm tay phải',
        `Cho dòng điện chạy qua ${KD[S.k].toLowerCase()} (mũi tên vàng là chiều dòng điện). <b>Dự đoán: đường sức từ có hình dạng gì? Chúng có điểm đầu và điểm cuối không? Đổi chiều dòng điện thì chiều đường sức thay đổi thế nào?</b>`,
        ['Đường sức từ của dòng điện thẳng là các <b>đường tròn đồng tâm</b> nằm trong mặt phẳng vuông góc với dây. <b>Quy tắc nắm tay phải</b>: ngón cái choãi ra chỉ chiều dòng điện, các ngón còn lại khum theo chiều đường sức từ.', 'Đường sức từ đi <b>xuyên qua mặt vòng dây</b> rồi vòng ra ngoài khép kín; đường đi qua tâm là đường thẳng. <b>Quy tắc nắm tay phải</b>: các ngón khum theo chiều dòng điện, ngón cái choãi ra chỉ chiều đường sức xuyên qua vòng dây.', 'Bên trong ống dây, các đường sức từ <b>song song, cách đều</b>: từ trường <b>đều</b>. Bên ngoài, từ trường giống của một thanh nam châm thẳng: đường sức đi ra ở cực Bắc (N), đi vào ở cực Nam (S).'][S.k] + ' Đường sức từ là những <b>đường cong khép kín</b>; đổi chiều dòng điện thì chiều đường sức đảo ngược.',
        [['⇄ Đổi chiều dòng điện', () => { S.s = -S.s; }, 'pri']]); }
    ctx.view([7, 10.5, 19], [0, 5.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Từ trường', GR + 'Từ trường');
    ui.p(P, '<b>Từ trường</b> là dạng vật chất tồn tại xung quanh nam châm và dòng điện, tác dụng lực từ lên nam châm hoặc dòng điện khác đặt trong nó. <b>Đường sức từ</b> là đường mà tiếp tuyến tại mỗi điểm trùng với phương của kim nam châm nhỏ đặt tại đó.');
    ui.p(P, 'Các đường sức từ là những đường cong khép kín, không cắt nhau; nơi từ trường mạnh thì đường sức mau, nơi yếu thì thưa.');
    Lab.details(P, ANS, 'Dây thẳng: đường tròn đồng tâm quanh dây.<br>Vòng dây: đường sức xuyên qua mặt vòng dây, thẳng ở tâm.<br>Ống dây: từ trường đều bên trong; bên ngoài giống nam châm thẳng.');
    paint();
    return { hudOnly: true, update() { G.forEach((g, i) => { g.visible = i === S.k; }); aim(FL[S.k], S.s); aim(IC[S.k], S.s); const x = S.k === 1 ? 4.9 : 5.6; lN.on = lS.on = S.k > 0; lN.anchor.set(S.s * x, CY + 0.6, 0); lS.anchor.set(-S.s * x, CY + 0.6, 0);
      lb.el.textContent = S.k === 0 ? 'Dòng điện ' + (S.s > 0 ? 'đi lên' : 'đi xuống') + ' · nhìn từ trên xuống, đường sức ' + (S.s > 0 ? 'ngược' : 'cùng') + ' chiều kim đồng hồ' : 'Đường sức từ đi ra ở đầu N, đi vào ở đầu S'; } };
  },
});

/* ---------- Lực từ. Cảm ứng từ ---------- */
Lab.register({
  id: 'luc-tu-cam-ung-tu', subject: SUB, group: GR + 'Lực từ. Cảm ứng từ', icon: '✋', title: 'Lực từ lên dây dẫn mang dòng điện', desc: 'Đoạn dây có dòng điện đặt giữa hai cực nam châm: đổi cường độ, chiều dòng điện và góc đặt dây để tìm F = B·I·L·sin α và quy tắc bàn tay trái',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { b: 1, I: 3, a: 90, show: false }, BT = [0.1, 0.2], LL = 0.1, CY = 6.3, d = V(), c0 = V(), p1 = V(), p2 = V();
    wall3(root); magnet(root, -5, RED); magnet(root, 5, BLU); [5.1, 7.5].forEach(y => [-1.3, 0, 1.3].forEach(z => arrow(root, FB, 0.03).put(V(-4.4, y, z), V(4.4, y, z))));
    const wire = Lab.cyl(0.09, 5, M(CU, 0.4), 0, CY, 0, 12), aI = arrow(root, 0xffd84a, 0.05), aF = arrow(root, 0xff5a4a, 0.09); root.add(wire); noSh(root);
    ctx.label('N', V(-5, 8.5, 0), 'red'); ctx.label('S', V(5, 8.5, 0), 'blue'); ctx.label('B', V(3.4, 7.9, 1.3), 'blue'); const lF = ctx.label('', V()), lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4;
    const F = () => BT[S.b] * S.I * LL * Math.sin(S.a * D2R);
    function paint() { const f = F();
      lead(hud, paint, S, BT.map((b, i) => ['B = ' + fm(b) + ' T', () => { S.b = i; }, S.b === i ? 'on' : '']), 'F = B·I·L·sin α',
        'Đoạn dây dài 10 cm có dòng điện (mũi tên vàng) đặt trong từ trường đều giữa hai cực nam châm. <b>Dự đoán: lực từ có phương, chiều thế nào so với dây và đường sức từ? Lực lớn nhất khi nào, bằng không khi nào?</b>',
        `Lực từ <b>vuông góc với cả dây dẫn lẫn đường sức từ</b>; chiều xác định bằng <b>quy tắc bàn tay trái</b>: đường sức từ xuyên vào lòng bàn tay, chiều từ cổ tay đến ngón tay là chiều dòng điện, ngón cái choãi ra 90° chỉ chiều lực từ. Độ lớn F = B·I·L·sin α = ${fm(BT[S.b])} × ${Math.abs(S.I)} × 0,1 × sin ${S.a}° = <b>${fm(Math.abs(f), 3)} N</b>: lớn nhất khi dây <b>vuông góc</b> với đường sức, bằng không khi dây <b>song song</b> với đường sức. <b>Cảm ứng từ</b> B = F/(I·L·sin α) đặc trưng cho độ mạnh của từ trường, đơn vị tesla (T).`,
        [], sld(hS('Cường độ dòng điện I', -5, 5, 1, S.I, x => { S.I = x; paint(); }, x => sg(x) + ' A'), hS('Góc α giữa dây và đường sức', 0, 90, 15, S.a, x => { S.a = x; paint(); }, x => x + '°'))); }
    ctx.view([8, 10, 19], [0, 5.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ', GR + 'Lực từ. Cảm ứng từ');
    ui.p(P, 'Lực từ tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường đều có điểm đặt tại trung điểm đoạn dây, phương vuông góc với mặt phẳng chứa dây và vectơ cảm ứng từ.');
    ui.eq(P, 'F = B·I·L·sin α      B = F / (I·L·sin α)');
    ui.note(P, 'Dòng điện âm trong thanh trượt nghĩa là dòng điện chạy theo chiều ngược lại. Độ dịch chuyển của dây trong hình được phóng đại.');
    Lab.details(P, ANS, 'B = 0,2 T; I = 3 A; α = 90°: F = 0,060 N.<br>α = 30°: F = 0,030 N. α = 0°: F = 0.<br>Đổi chiều dòng điện: lực từ đổi chiều.');
    paint();
    return { hudOnly: true, update(dt) { const f = F(), a = S.a * D2R, y = CY + 8 * f; wire.position.y += (y - wire.position.y) * Math.min(1, (dt || 0.05) * 6); d.set(Math.cos(a), 0, Math.sin(a)); wire.quaternion.setFromUnitVectors(UP, d); c0.copy(wire.position);
      const s = Math.sign(S.I); p1.copy(c0).addScaledVector(d, -1.6 * s).setY(c0.y + 0.3); p2.copy(c0).addScaledVector(d, 1.6 * s).setY(c0.y + 0.3); aI.put(p1, p2); aI.visible = s !== 0;
      p1.copy(c0); p2.copy(c0).setY(c0.y + 26 * f); aF.put(p1, p2); lF.anchor.copy(p2).setY(p2.y + (f >= 0 ? 0.5 : -0.5)); lF.on = Math.abs(f) > 1e-4; lF.el.textContent = 'F = ' + fm(Math.abs(f), 3) + ' N';
      lb.el.textContent = Math.abs(f) < 1e-4 ? (S.I ? 'Dây song song với đường sức: không có lực từ' : 'Không có dòng điện: không có lực từ') : 'Lực từ hướng ' + (f > 0 ? 'lên' : 'xuống') + ' · F = ' + fm(Math.abs(f), 3) + ' N'; } };
  },
});

/* ---------- Thực hành: đo cảm ứng từ bằng cân dòng điện ---------- */
Lab.register({
  id: 'do-cam-ung-tu', subject: SUB, group: GR + 'Lực từ. Cảm ứng từ', icon: '⚖️', title: 'Thực hành: Đo cảm ứng từ bằng cân dòng điện', desc: 'Nam châm đặt trên cân điện tử, đoạn dây có dòng điện nằm giữa hai cực: ghi số chỉ của cân theo cường độ dòng điện, vẽ đồ thị F – I rồi tính B',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { I: 2, L: 0, show: false, rec: [] }, LL = [0.05, 0.10], B0 = 0.082, NZ = [0.02, -0.03, 0.015, -0.02, 0.03, -0.01, 0.02, -0.025];
    wall3(root); root.add(Lab.box(7, 0.9, 4, M(0x2b3140, 0.6), 0, 4.35, 0, 0.08), Lab.box(5.6, 0.14, 3.2, M(0x8f98a8, 0.5), 0, 4.87, 0, 0.03), Lab.box(4.6, 0.5, 2.4, M(0x596273, 0.6), 0, 5.2, 0, 0.05), Lab.box(0.8, 2.4, 2.4, M(RED, 0.5), -1.9, 6.6, 0, 0.06), Lab.box(0.8, 2.4, 2.4, M(BLU, 0.5), 1.9, 6.6, 0, 0.06));
    [6.2, 7.2].forEach(y => arrow(root, FB, 0.03).put(V(-1.4, y, 0.9), V(1.4, y, 0.9)));
    const wire = Lab.cyl(0.08, 6.4, M(CU, 0.4), 0, 6.7, 0, 12); wire.rotation.x = Math.PI / 2; root.add(wire, Lab.box(0.2, 3.4, 0.2, M(0x8f98a8, 0.5), 0, 8.4, -3.1, 0.03), Lab.box(0.2, 3.4, 0.2, M(0x8f98a8, 0.5), 0, 8.4, 3.1, 0.03));
    const aI = arrow(root, 0xffd84a, 0.05), aF = arrow(root, 0xff5a4a, 0.08); noSh(root);
    ctx.label('N', V(-1.9, 8.15, 0), 'red'); ctx.label('S', V(1.9, 8.15, 0), 'blue'); const lW = ctx.label('', V(-5.2, 4.6, 1.5), 'yellow'), lF = ctx.label('', V(0, 5.6, 2.6)), lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4; const gr = graph(220, 88);
    const F = (i = S.I) => B0 * i * LL[S.L], fit = () => { const sxx = S.rec.reduce((a, p) => a + p[0] * p[0], 0), sxy = S.rec.reduce((a, p) => a + p[0] * p[1], 0); return sxy / sxx; };
    function paint() { const n = S.rec.length, k = n >= 3 ? fit() : 0;
      lead(hud, paint, S, LL.map((l, i) => ['Đoạn dây trong từ trường: ' + fm(l * 100, 0) + ' cm', () => { S.L = i; S.rec = []; }, S.L === i ? 'on' : '']), 'F = B·I·L  →  B = F / (I·L)',
        'Nam châm đặt trên cân đã chỉnh về 0; đoạn dây giữ cố định giữa hai cực, vuông góc với đường sức từ. <b>Dự đoán: vì sao cho dòng điện qua dây thì cân đổi số chỉ? Tính B từ đồ thị F – I thế nào?</b>',
        k ? `Từ trường đẩy dây lên thì dây đẩy nam châm xuống một lực bằng thế (định luật III Newton): cân tăng thêm Δm với <b>F = Δm·g</b>. Các điểm đo nằm gần một <b>đường thẳng qua gốc tọa độ</b>; độ dốc là B·L = ${fm(k * 1000, 2)} mN/A, suy ra <b>B ≈ ${fm(k / LL[S.L], 3)} T</b>.` : 'Hãy ghi ít nhất ba cặp số liệu ở các giá trị cường độ dòng điện khác nhau rồi mới nhận xét.',
        [['✏️ Ghi số liệu', () => { if (S.I > 0 && !S.rec.some(p => p[0] === S.I)) { S.rec.push([S.I, F() * (1 + NZ[S.rec.length % 8])]); if (S.rec.length > 8) S.rec.shift(); } }, 'pri'], ['🗑 Xóa số liệu', () => { S.rec = []; }]],
        side([hS('Cường độ dòng điện I', 0, 5, 0.5, S.I, x => { S.I = x; paint(); }, x => fm(x) + ' A'), h('div', { style: 'font-size:13px;margin-top:4px', html: n ? S.rec.map(p => `${fm(p[0])} A: ${fm(p[1] / 9.8 * 1000, 2)} g`).join(' · ') : 'Chưa có số liệu.' })], gr)); }
    ctx.view([8, 9.4, 19], [0, 4.7, 0], { min: 6, max: 60 });
    ui.title(P, 'Thực hành: Đo cảm ứng từ bằng cân “dòng điện”', GR + 'Lực từ. Cảm ứng từ');
    ui.p(P, 'Lực từ tác dụng lên đoạn dây và lực dây tác dụng lại nam châm là hai lực trực đối. Đọc độ tăng số chỉ Δm của cân, tính F = Δm·g, rồi vẽ đồ thị F theo I.');
    ui.eq(P, 'F = Δm·g = B·I·L      B = F / (I·L)');
    ui.note(P, 'Số liệu trong mô phỏng có sai số ngẫu nhiên nhỏ như phép đo thật; lấy g = 9,8 m/s². L là chiều dài phần dây nằm trong từ trường.');
    Lab.details(P, ANS, 'Nam châm trong mô phỏng có B ≈ 0,082 T; kết quả của học sinh lệch vài phần trăm là bình thường.<br>L = 5 cm, I = 2 A: F ≈ 8,2 mN, cân tăng khoảng 0,84 g.');
    paint();
    return { hudOnly: true, update() { const f = F(); aI.put(V(0.35, 6.7, -2.2), V(0.35, 6.7, 2.2)); aI.visible = S.I > 0; aF.put(V(0, 6.7, 2.6), V(0, 6.7 + f * 60, 2.6));
      lW.el.textContent = 'Cân chỉ +' + fm(f / 9.8 * 1000, 2) + ' g'; lF.on = S.I > 0; lF.el.textContent = 'Lực từ lên dây'; lb.el.textContent = 'I = ' + fm(S.I) + ' A · F = Δm·g = ' + fm(f * 1000, 1) + ' mN · đã ghi ' + S.rec.length + ' cặp số liệu';
      const ser = [{ pts: S.rec.map(p => [p[0], p[1] * 1000]), col: '#c8202f', dots: 1 }]; if (S.rec.length >= 3 && S.show) ser.unshift({ pts: [[0, 0], [5, fit() * 5000]], col: '#8a93ad' }); gr.draw(ser, 5, 0, 50, 'I (A)', 'F (mN)'); } };
  },
});

/* ---------- Từ thông. Hiện tượng cảm ứng điện từ ---------- */
Lab.register({
  id: 'tu-thong-cam-ung-dien-tu', subject: SUB, group: GR + 'Từ thông. Hiện tượng cảm ứng điện từ', icon: '🧲', title: 'Cảm ứng điện từ và định luật Lenz', desc: 'Đưa nam châm lại gần hoặc ra xa ống dây: từ thông biến thiên sinh ra dòng điện cảm ứng có chiều chống lại sự biến thiên đó',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { pol: 1, dir: 0, v: 2, show: false }, A = { x: -5.5, t: 0, ph: null, e: 0, hist: [] }, CY = 7.3, CX = 2.75, DY = 5.0;
    wall(root); for (let i = 0; i < 8; i++) { const t = new T.Mesh(new T.TorusGeometry(1.3, 0.07, 10, 48), M(CU, 0.4)); t.rotation.y = Math.PI / 2; t.position.set(1.0 + i * 0.5, CY, 0); root.add(t); }
    seg(root, V(1.0, CY - 1.3, 0), V(1.0, DY, 0)); seg(root, V(4.5, CY - 1.3, 0), V(4.5, DY, 0)); seg(root, V(1.0, DY, 0), V(2.0, DY, 0)); seg(root, V(3.5, DY, 0), V(4.5, DY, 0));
    const dial = Lab.cyl(0.75, 0.14, M(0xf4f1e4, 0.6), CX, DY, 0, 32); dial.rotation.x = Math.PI / 2; const nd = Lab.box(0.06, 0.62, 0.05, basic(0xc8202f), 0, 0.31, 0, 0.01), ng = new T.Group(); ng.position.set(CX, DY - 0.2, 0.12); ng.add(nd); root.add(dial, ng);
    const mg = new T.Group(), hN = Lab.box(1.4, 0.8, 0.8, M(RED, 0.5), 0.7, 0, 0, 0.06), hS_ = Lab.box(1.4, 0.8, 0.8, M(BLU, 0.5), -0.7, 0, 0, 0.06); mg.add(hN, hS_); mg.position.y = CY; root.add(mg); const aB = arrow(root, 0x7fd88a, 0.08); noSh(root);
    const lM = ctx.label('', V()), lI = ctx.label('Điện kế', V(CX + 3.0, DY, 0)), lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4; const gr = graph(220, 88);
    const flux = x => S.pol / Math.pow(1 + Math.pow((CX - x - 1.4) / 1.8, 2), 1.5);
    function paint() {
      lead(hud, paint, S, [['Cực Bắc hướng vào ống dây', () => { S.pol = 1; A.ph = null; }, S.pol > 0 ? 'on' : ''], ['Cực Nam hướng vào ống dây', () => { S.pol = -1; A.ph = null; }, S.pol < 0 ? 'on' : '']], 'Φ = B·S·cos α      e = −ΔΦ / Δt',
        'Ống dây nối với điện kế, không có nguồn điện. <b>Dự đoán: khi nào kim điện kế lệch? Đưa nam châm vào và kéo ra thì kim lệch cùng chiều hay ngược chiều?</b>',
        'Kim chỉ lệch khi <b>từ thông qua ống dây biến thiên</b>: <b>hiện tượng cảm ứng điện từ</b>. <b>Định luật Lenz</b>: từ trường của dòng điện cảm ứng (mũi tên xanh lá) <b>chống lại sự biến thiên của từ thông</b> – nam châm lại gần thì bị đẩy, ra xa thì bị hút. <b>Định luật Faraday</b>: e = −ΔΦ/Δt, chuyển động càng nhanh kim lệch càng nhiều.',
        [['▶ Đưa lại gần', () => { S.dir = 1; }, S.dir > 0 ? 'pri' : ''], ['◀ Kéo ra xa', () => { S.dir = -1; }, S.dir < 0 ? 'pri' : ''], ['⏸ Để yên', () => { S.dir = 0; }]],
        side([hS('Tốc độ nam châm', 1, 4, 1, S.v, x => { S.v = x; paint(); }, x => ['', 'chậm', 'vừa', 'nhanh', 'rất nhanh'][x])], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Từ thông. Hiện tượng cảm ứng điện từ', GR + 'Từ thông. Hiện tượng cảm ứng điện từ');
    ui.p(P, '<b>Từ thông</b> qua diện tích S đặt trong từ trường đều: Φ = B·S·cos α (α là góc giữa vectơ pháp tuyến và vectơ cảm ứng từ), đơn vị vêbe (Wb). Từ thông cho biết số đường sức từ xuyên qua diện tích đó.');
    ui.eq(P, 'Φ = B·S·cos α      e<sub>c</sub> = −N·ΔΦ / Δt');
    ui.note(P, 'Đồ thị vẽ từ thông Φ (xanh) và suất điện động cảm ứng e (đỏ) theo thời gian, theo đơn vị tùy ý.');
    Lab.details(P, ANS, 'Nam châm đứng yên: kim chỉ số 0.<br>Đưa vào và kéo ra: kim lệch về hai phía ngược nhau.<br>Đổi cực nam châm: chiều lệch của kim đảo lại. Chuyển động nhanh hơn: kim lệch nhiều hơn.');
    paint();
    return { hudOnly: true, update(dt) { dt = dt || 0.016; A.t += dt; A.x = clamp(A.x + S.dir * S.v * 0.9 * dt, -5.5, 0.6); mg.position.x = A.x; hN.position.x = 0.7 * S.pol; hS_.position.x = -0.7 * S.pol;
      const ph = flux(A.x), e = A.ph === null ? 0 : -(ph - A.ph) / dt; A.ph = ph; A.e += (e - A.e) * 0.35; ng.rotation.z = -clamp(A.e * 2.6, -1.2, 1.2);
      const s = Math.sign(A.e), L = clamp(Math.abs(A.e) * 3, 0, 2.6); aB.put(V(CX - s * L / 2, CY, 0), V(CX + s * L / 2, CY, 0)); aB.visible = L > 0.15; lM.anchor.set(A.x, CY + 0.95, 0); lM.el.textContent = S.pol > 0 ? 'S – N' : 'N – S';
      const mv = Math.abs(A.e) > 0.02; lb.el.textContent = !mv ? 'Từ thông không đổi · không có dòng điện cảm ứng' : 'Từ thông đang ' + (Math.abs(ph) > Math.abs(ph + A.e * 0.01) ? 'tăng' : 'giảm') + ' · ống dây ' + (Math.abs(ph) > Math.abs(ph + A.e * 0.01) ? 'đẩy' : 'hút') + ' nam châm';
      A.hist.push([A.t, ph, clamp(A.e * 2.2, -1, 1)]); while (A.hist.length && A.hist[0][0] < A.t - 8) A.hist.shift(); const t0 = Math.max(0, A.t - 8);
      gr.draw([{ pts: A.hist.map(q => [q[0] - t0, q[1]]), col: '#2f4a94' }, { pts: A.hist.map(q => [q[0] - t0, q[2]]), col: '#c8202f' }], 8, -1, 1, 't (s)', 'Φ, e'); } };
  },
});

/* ---------- Máy phát điện xoay chiều ---------- */
Lab.register({
  id: 'may-phat-dien-xoay-chieu', subject: SUB, group: GR + 'Máy phát điện xoay chiều', icon: '🔄', title: 'Máy phát điện xoay chiều', desc: 'Khung dây quay đều giữa hai cực nam châm: từ thông biến thiên điều hòa sinh ra suất điện động xoay chiều e = E₀·sin ωt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { f: 50, B: 0.2, go: true, show: false }, A = { a: 0.6 }, CY = 6.3, NS = 100 * 0.02;
    wall3(root); magnet(root, -5, RED); magnet(root, 5, BLU); [5.0, 7.6].forEach(y => [-1.2, 1.2].forEach(z => arrow(root, FB, 0.03).put(V(-4.4, y, z), V(4.4, y, z))));
    const lp = new T.Group(), cm = M(CU, 0.4); lp.add(Lab.box(0.12, 0.12, 3.2, cm, 1.6, 0, 0, 0.02), Lab.box(0.12, 0.12, 3.2, cm, -1.6, 0, 0, 0.02), Lab.box(3.2, 0.12, 0.12, cm, 0, 0, 1.6, 0.02), Lab.box(3.2, 0.12, 0.12, cm, 0, 0, -1.6, 0.02)); lp.position.y = CY; root.add(lp);
    const ax = Lab.cyl(0.05, 6.4, M(0x8f98a8, 0.5), 0, CY, 0.8, 8); ax.rotation.x = Math.PI / 2; root.add(ax); const aN = arrow(root, 0x7fd88a, 0.06); noSh(root);
    ctx.label('N', V(-5, 8.5, 0), 'red'); ctx.label('S', V(5, 8.5, 0), 'blue'); const lN = ctx.label('Pháp tuyến n', V(), ''), lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4; const gr = graph(220, 88);
    const E0 = () => NS * S.B * PI2 * S.f;
    function paint() { const e0 = E0();
      lead(hud, paint, S, [], 'Φ = N·B·S·cos ωt      e = E₀·sin ωt      E₀ = N·B·S·ω',
        `Khung dây 100 vòng, diện tích 200 cm², quay đều ${S.f} vòng/giây (hình quay chậm lại). <b>Dự đoán: suất điện động lớn nhất khi mặt khung ở vị trí nào? Quay nhanh hơn thì đồ thị thay đổi thế nào?</b>`,
        `Từ thông qua khung <b>biến thiên điều hòa</b> nên xuất hiện <b>suất điện động xoay chiều</b> e = E₀·sin ωt với E₀ = N·B·S·ω = <b>${fm(e0, 0)} V</b>, tần số <b>${S.f} Hz</b>. Suất điện động <b>lớn nhất</b> khi mặt khung <b>song song</b> với đường sức (từ thông bằng 0 nhưng biến thiên nhanh nhất) và <b>bằng 0</b> khi mặt khung vuông góc với đường sức. Giá trị hiệu dụng: E = E₀/√2 ≈ <b>${fm(e0 / Math.SQRT2, 0)} V</b>.`,
        [[S.go ? '⏸ Tạm dừng' : '▶ Quay khung dây', () => { S.go = !S.go; }, 'pri']],
        side([hS('Tốc độ quay', 10, 50, 10, S.f, x => { S.f = x; paint(); }, x => x + ' vòng/s'), hS('Cảm ứng từ B', 0.1, 0.5, 0.1, S.B, x => { S.B = x; paint(); }, x => fm(x) + ' T')], gr)); }
    ctx.view([6, 9, 20], [0, 5.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Máy phát điện xoay chiều', GR + 'Máy phát điện xoay chiều');
    ui.p(P, 'Máy phát điện xoay chiều hoạt động dựa trên <b>hiện tượng cảm ứng điện từ</b>: cho khung dây quay trong từ trường (hoặc nam châm quay trong lòng cuộn dây) để từ thông qua cuộn dây biến thiên điều hòa.');
    ui.eq(P, 'e = E₀·sin ωt      i = I₀·cos(ωt + φ)<br>I = I₀/√2      U = U₀/√2');
    ui.note(P, 'Giá trị hiệu dụng của dòng điện xoay chiều bằng cường độ của dòng điện không đổi tỏa ra cùng nhiệt lượng trên cùng điện trở trong cùng thời gian. Điện lưới Việt Nam: 220 V – 50 Hz.');
    ui.p(P, '<b>An toàn điện</b>: điện áp xoay chiều 220 V đủ gây nguy hiểm chết người. Không chạm vào dây dẫn hở, ổ cắm khi tay ướt; ngắt nguồn trước khi sửa chữa; dùng cầu chì, aptomat và dây nối đất cho thiết bị vỏ kim loại.');
    Lab.details(P, ANS, 'N = 100; S = 0,02 m²; B = 0,2 T; 50 vòng/s: E₀ ≈ 126 V; E ≈ 89 V.<br>B = 0,5 T; 50 vòng/s: E₀ ≈ 314 V; E ≈ 222 V.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.a += (dt || 0) * 0.05 * S.f; lp.rotation.z = A.a - Math.PI / 2; const nx = Math.cos(A.a), ny = Math.sin(A.a), e0 = E0(), e = e0 * Math.sin(A.a);
      aN.put(V(0, CY, 0), V(1.7 * nx, CY + 1.7 * ny, 0)); lN.anchor.set(2.2 * nx, CY + 2.2 * ny, 0); lb.el.textContent = 'e = ' + sg(Math.round(e)) + ' V · từ thông ' + (Math.abs(nx) > 0.98 ? 'cực đại' : Math.abs(nx) < 0.05 ? 'bằng 0' : 'đang ' + (Math.abs(Math.cos(A.a + 0.01)) > Math.abs(nx) ? 'tăng' : 'giảm'));
      const pts = [], w = PI2 * S.f / 1000, t1 = A.a / w; for (let i = 0; i <= 120; i++) { const t = i / 120 * 60; pts.push([t, e0 * Math.sin(w * (t1 - 60 + t))]); } gr.draw([{ pts, col: '#2f4a94' }, { pts: [[60, e]], col: '#c8202f', dots: 1 }], 60, -320, 320, 't (ms)', 'e (V)'); } };
  },
});

/* ---------- Ứng dụng: máy biến áp ---------- */
Lab.register({
  id: 'may-bien-ap', subject: SUB, group: GR + 'Ứng dụng hiện tượng cảm ứng điện từ', icon: '🔌', title: 'Máy biến áp', desc: 'Hai cuộn dây quấn trên cùng lõi sắt: đổi số vòng dây để tăng áp, hạ áp; vì sao máy biến áp không chạy với dòng điện một chiều',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { dc: 0, n1: 400, n2: 200, show: false }, A = { t: 0 }, CY = 6.4, cm = M(0x596273, 0.6), XL = -2.65, XR = 2.65, YT = CY + 1.65, YB = CY - 1.65;
    wall(root); root.add(Lab.box(0.7, 4, 0.9, cm, XL, CY, 0, 0.04), Lab.box(0.7, 4, 0.9, cm, XR, CY, 0, 0.04), Lab.box(6, 0.7, 0.9, cm, 0, YT, 0, 0.04), Lab.box(6, 0.7, 0.9, cm, 0, YB, 0, 0.04));
    const rings = (x, col) => Array.from({ length: 10 }, () => { const t = new T.Mesh(new T.TorusGeometry(0.66, 0.075, 8, 32), M(col, 0.4)); t.rotation.x = Math.PI / 2; t.position.x = x; root.add(t); return t; }), r1 = rings(XL, CU), r2 = rings(XR, 0x6fb6ff);
    const path = u => { const s = ((u % 1) + 1) % 1 * 4, k = Math.floor(s), f = s - k; return k === 0 ? [V(XL, YB + (YT - YB) * f, 0.5), V(0, 1, 0)] : k === 1 ? [V(XL + (XR - XL) * f, YT, 0.5), V(1, 0, 0)] : k === 2 ? [V(XR, YT - (YT - YB) * f, 0.5), V(0, -1, 0)] : [V(XR - (XR - XL) * f, YB, 0.5), V(-1, 0, 0)]; };
    const cs = Array.from({ length: 12 }, () => { const c = new T.Mesh(new T.ConeGeometry(0.14, 0.4, 10), basic(0xffd84a)); root.add(c); return c; }); noSh(root);
    const l1 = ctx.label('', V(XL - 2.6, CY, 0)), l2 = ctx.label('', V(XR + 2.6, CY, 0), 'blue'), lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4; const U2 = () => S.dc ? 0 : 220 * S.n2 / S.n1;
    function paint() { const u = U2(), r = S.n2 / S.n1;
      lead(hud, paint, S, [['Nguồn xoay chiều 220 V', () => { S.dc = 0; }, S.dc ? '' : 'on'], ['Nguồn một chiều 220 V', () => { S.dc = 1; }, S.dc ? 'on' : '']], 'U₂ / U₁ = N₂ / N₁',
        'Hai cuộn dây quấn trên cùng một lõi sắt khép kín, không nối điện với nhau. Cuộn sơ cấp nối với nguồn 220 V. <b>Dự đoán: vì sao cuộn thứ cấp vẫn có điện? Muốn hạ áp thì cuộn nào phải nhiều vòng hơn? Dùng nguồn một chiều thì sao?</b>',
        S.dc ? 'Dòng điện một chiều tạo ra từ thông <b>không đổi</b> trong lõi sắt nên <b>không có suất điện động cảm ứng</b> ở cuộn thứ cấp: U₂ = 0. Máy biến áp <b>chỉ hoạt động với dòng điện xoay chiều</b>.' : `Dòng điện xoay chiều ở cuộn sơ cấp tạo ra <b>từ thông biến thiên</b> trong lõi sắt (mũi tên vàng), từ thông này xuyên qua cuộn thứ cấp và sinh ra suất điện động cảm ứng. Mỗi vòng dây có cùng suất điện động nên U₂/U₁ = N₂/N₁ → U₂ = 220 × ${S.n2}/${S.n1} = <b>${fm(u, 0)} V</b>: ${r > 1 ? 'máy <b>tăng áp</b>' : r < 1 ? 'máy <b>hạ áp</b>' : 'điện áp không đổi'}. Tăng điện áp trước khi truyền tải đi xa làm giảm hao phí trên đường dây (P<sub>hp</sub> = P²·R/U²).`,
        [], sld(hS('Số vòng cuộn sơ cấp N₁', 200, 1000, 200, S.n1, x => { S.n1 = x; paint(); }, x => x + ' vòng'), hS('Số vòng cuộn thứ cấp N₂', 200, 1000, 200, S.n2, x => { S.n2 = x; paint(); }, x => x + ' vòng'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Ứng dụng hiện tượng cảm ứng điện từ', GR + 'Ứng dụng hiện tượng cảm ứng điện từ');
    ui.p(P, '<b>Máy biến áp</b> biến đổi điện áp xoay chiều mà không làm thay đổi tần số. Với máy biến áp lí tưởng: U₂/U₁ = N₂/N₁ = I₁/I₂.');
    ui.p(P, 'Các ứng dụng khác của hiện tượng cảm ứng điện từ: bếp từ (dòng điện xoáy làm nóng đáy nồi), sạc không dây, đàn ghi ta điện, phanh điện từ.');
    ui.note(P, 'Số vòng dây vẽ trong hình ít hơn thực tế: mỗi vòng vẽ ra ứng với 100 vòng. Mô phỏng coi máy biến áp là lí tưởng.');
    Lab.details(P, ANS, 'N₁ = 400, N₂ = 200: U₂ = 110 V (hạ áp).<br>N₁ = 200, N₂ = 1 000: U₂ = 1 100 V (tăng áp).<br>Nguồn một chiều: U₂ = 0.');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt || 0; const w = S.dc ? 1 : Math.sin(A.t * 2.4), n1 = S.n1 / 100, n2 = S.n2 / 100; r1.forEach((t, i) => { t.visible = i < n1; t.position.y = CY + (i - (n1 - 1) / 2) * 0.24; }); r2.forEach((t, i) => { t.visible = i < n2; t.position.y = CY + (i - (n2 - 1) / 2) * 0.24; });
      cs.forEach((c, i) => { const q = path(i / 12 + (S.dc ? 0 : A.t * 0.02)); c.position.copy(q[0]); c.quaternion.setFromUnitVectors(UP, q[1].multiplyScalar(w >= 0 ? 1 : -1)); c.scale.setScalar(0.25 + 0.9 * Math.abs(w)); });
      l1.el.textContent = 'Sơ cấp: N₁ = ' + S.n1 + ' vòng · U₁ = 220 V'; l2.el.textContent = 'Thứ cấp: N₂ = ' + S.n2 + ' vòng · U₂ = ' + fm(U2(), 0) + ' V'; lb.el.textContent = S.dc ? 'Từ thông trong lõi không đổi → U₂ = 0' : 'Từ thông trong lõi biến thiên → U₂ = ' + fm(U2(), 0) + ' V'; } };
  },
});

/* ---------- Điện từ trường ---------- */
Lab.register({
  id: 'dien-tu-truong', subject: SUB, group: GR + 'Điện từ trường. Mô hình sóng điện từ', icon: '📡', title: 'Điện từ trường', desc: 'Từ trường biến thiên sinh ra điện trường xoáy, điện trường biến thiên sinh ra từ trường: hai trường liên kết thành điện từ trường và lan truyền thành sóng điện từ',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, go: true, show: false }, A = { t: 0.5 }, CY = 6.2, COL = [[0x6fb6ff, 0xff7a6a], [0xff7a6a, 0x6fb6ff]];
    wall3(root); const G = [0, 1].map(k => { const g = new T.Group(); root.add(g); const ar = [[0, 0], [0.7, 0], [-0.7, 0], [0, 0.7], [0, -0.7]].map(q => { const a = arrow(g, COL[k][0], 0.07); a.q = q; return a; }), mats = [], cs = [];
      [1.6, 2.5, 3.4].forEach(r => { const c = fline(g, ring(r, CY), COL[k][1], 4, 0.03); mats.push(c[0].material); c[0].material.transparent = true; cs.push(...c); }); return { g, ar, mats, cs }; }); noSh(root);
    const lA = ctx.label('', V(0, 9.2, 0)), lR = ctx.label('', V(3.9, CY + 0.5, 0)), lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4;
    function paint() {
      lead(hud, paint, S, [['Từ trường biến thiên', () => { S.k = 0; }, S.k ? '' : 'on'], ['Điện trường biến thiên', () => { S.k = 1; }, S.k ? 'on' : '']], 'Điện trường biến thiên ⇄ Từ trường biến thiên',
        S.k ? 'Giữa hai bản tụ điện đang tích điện rồi phóng điện có điện trường E (mũi tên đỏ) thay đổi theo thời gian. <b>Dự đoán: quanh vùng điện trường đang biến thiên có xuất hiện từ trường không? Giữ cho điện trường không đổi thì sao?</b>' : 'Trong một vùng không gian có từ trường B (mũi tên xanh) thay đổi theo thời gian. <b>Dự đoán: quanh vùng từ trường đang biến thiên có xuất hiện điện trường không? Đường sức của nó có dạng gì? Giữ cho từ trường không đổi thì sao?</b>',
        (S.k ? 'Điện trường <b>biến thiên theo thời gian</b> sinh ra <b>từ trường</b> có đường sức là các đường cong kín bao quanh đường sức điện. Điện trường không đổi thì không sinh ra từ trường.' : 'Từ trường <b>biến thiên theo thời gian</b> sinh ra <b>điện trường xoáy</b>: đường sức điện là các <b>đường cong kín</b> bao quanh đường sức từ (chính điện trường này làm xuất hiện dòng điện cảm ứng). Từ trường không đổi thì không sinh ra điện trường.') + ' Hai trường biến thiên liên hệ chặt chẽ, chuyển hóa lẫn nhau thành một trường thống nhất: <b>điện từ trường</b> (thuyết Maxwell). Điện từ trường lan truyền trong không gian thành <b>sóng điện từ</b>: sóng ngang, E ⊥ B ⊥ phương truyền, truyền được trong chân không với tốc độ c = 3·10⁸ m/s.',
        [[S.go ? '⏸ Giữ cho trường không đổi' : '▶ Cho trường biến thiên', () => { S.go = !S.go; }, 'pri']]); }
    ctx.view([6, 11, 19], [0, 5.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Điện từ trường. Mô hình sóng điện từ', GR + 'Điện từ trường. Mô hình sóng điện từ');
    ui.p(P, 'Theo Maxwell: <b>từ trường biến thiên</b> theo thời gian sinh ra <b>điện trường xoáy</b>; <b>điện trường biến thiên</b> theo thời gian sinh ra <b>từ trường</b>.');
    ui.p(P, '<b>Sóng điện từ</b> là điện từ trường lan truyền trong không gian. Tại mỗi điểm, vectơ cường độ điện trường và vectơ cảm ứng từ dao động cùng pha, vuông góc với nhau và vuông góc với phương truyền sóng.');
    ui.note(P, 'Xem thêm mô phỏng “Sóng điện từ” ở Vật lí 11 để thấy hình ảnh sóng đang lan truyền và thang sóng điện từ.');
    Lab.details(P, ANS, 'Trường đang biến thiên: xuất hiện các đường sức khép kín của trường kia bao quanh; biến thiên càng nhanh, trường sinh ra càng mạnh.<br>Trường không đổi: các đường sức khép kín biến mất.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt || 0; const v = Math.sin(A.t * 1.3), dv = S.go ? Math.cos(A.t * 1.3) : 0, nm = S.k ? ['E', 'B'] : ['B', 'E'];
      G.forEach((o, k) => { o.g.visible = k === S.k; if (k !== S.k) return; o.ar.forEach(a => a.put(V(a.q[0], CY - 1.5 * v, a.q[1]), V(a.q[0], CY + 1.5 * v, a.q[1]))); aim(o.cs, (S.k ? 1 : -1) * (dv >= 0 ? 1 : -1)); o.mats.forEach(m => { m.opacity = Math.abs(dv); }); o.cs.forEach(c => { c.visible = Math.abs(dv) > 0.08; c.scale.setScalar(0.4 + Math.abs(dv)); }); });
      lA.el.textContent = nm[0] + (S.go ? (v * dv > 0 ? ' đang tăng' : ' đang giảm') : ' không đổi'); lR.on = Math.abs(dv) > 0.08; lR.el.textContent = S.k ? 'Từ trường B' : 'Điện trường xoáy E';
      lb.el.textContent = S.go ? nm[0] + ' biến thiên → xuất hiện ' + (S.k ? 'từ trường' : 'điện trường xoáy') : nm[0] + ' không đổi → không có ' + (S.k ? 'từ trường' : 'điện trường xoáy'); } };
  },
});
})();
