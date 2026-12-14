/* Vật lí 12 – Chương Vật lí hạt nhân: tán xạ alpha và cấu trúc hạt nhân, năng lượng liên kết, phóng xạ,
   các tia phóng xạ, phân hạch dây chuyền và tổng hợp hạt nhân */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { tm, ball, basic, fm, ANS } = Lab.k, { wall } = Lab.kb, { graph, side, dots, noSh, SUB } = Lab.k10, { GR, PI2, sld, seg } = Lab.k12p;
const PR = 0xd9413a, NE = 0xb8c0cc, CY = 6.4;
/* vị trí nucleon thứ i trong hạt nhân có A nucleon (xếp đều trong hình cầu) */
const clus = (i, A, R = 0.3) => { if (A === 1) return V(); const r = R * Math.cbrt(A) * Math.cbrt((i + 0.5) / A), z = 1 - 2 * ((i * 0.618034) % 1), q = Math.sqrt(1 - z * z), a = i * 2.39996; return V(r * q * Math.cos(a), r * q * Math.sin(a), r * z); };
const isP = (i, Z, A) => Math.floor((i + 1) * Z / A) > Math.floor(i * Z / A);
const nucleons = (root, n, r = 0.22) => { const mp = M(PR, 0.5), mn = M(NE, 0.5); return Array.from({ length: n }, () => { const b = ball(r, mp); b.mp = mp; b.mn = mn; root.add(b); return b; }); };
const mini = (root, Z, A, r = 0.2) => { const g = new T.Group(); for (let i = 0; i < A; i++) { const b = ball(r, M(isP(i, Z, A) ? PR : NE, 0.5)); b.position.copy(clus(i, A, r * 1.25)); g.add(b); } root.add(g); return g; };

/* ---------- Cấu trúc hạt nhân ---------- */
Lab.register({
  id: 'cau-truc-hat-nhan', subject: SUB, group: GR + 'Cấu trúc hạt nhân', icon: '⚛️', title: 'Tán xạ alpha và cấu trúc hạt nhân', desc: 'Bắn chùm hạt alpha vào hạt nhân vàng như thí nghiệm Rutherford, rồi xem hạt nhân gồm bao nhiêu proton và neutron, thế nào là đồng vị',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, Z: 79, n: 3, show: false }, A = { t: 0 }, NU = [['¹₁H', 1, 1, 'hydrogen'], ['²₁H', 1, 2, 'đơteri (đồng vị của hydrogen)'], ['⁴₂He', 2, 4, 'heli'], ['¹²₆C', 6, 12, 'carbon-12'], ['¹⁴₆C', 6, 14, 'carbon-14 (đồng vị của carbon)'], ['⁵⁶₂₆Fe', 26, 56, 'sắt'], ['²³⁸₉₂U', 92, 238, 'urani']];
    wall(root); const g0 = new T.Group(), g1 = new T.Group(); root.add(g0, g1);
    g0.add(ball(0.28, basic(0xffd84a), 0, CY, 0)); const BB = [0.05, 2.2, -1.6, 0.9, -2.4, 1.5, -0.35, -1.1, 2.0, -2.1], al = BB.map((b, i) => { const m = ball(0.11, basic(0xff7a6a)); m.b = b; m.w = i * 0.45; m.tr = dots(g0, 14, 0xff7a6a, 0.04); m.k = 0; m.c = 0; m.v = V(); m.visible = false; g0.add(m); return m; });
    const nb = nucleons(g1, 238); g1.position.set(0, CY, 0); noSh(root);
    const lG = ctx.label('Hạt nhân vàng', V(0, CY - 0.75, 0)), lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4;
    function paint() { const q = NU[S.n];
      lead(hud, paint, S, [['Thí nghiệm tán xạ hạt α', () => { S.k = 0; }, S.k ? '' : 'on'], ['Cấu tạo hạt nhân', () => { S.k = 1; }, S.k ? 'on' : '']], S.k ? 'Kí hiệu hạt nhân: <sup>A</sup><sub>Z</sub>X      A = Z + N' : 'Thí nghiệm Rutherford',
        S.k ? `Hạt nhân ${q[3]} ${q[0]}: quả cầu đỏ là proton, quả cầu xám là neutron. <b>Dự đoán: hai số ghi cạnh kí hiệu cho biết điều gì? Hai hạt nhân đồng vị giống và khác nhau ở điểm nào?</b>` : 'Chùm hạt α (mang điện dương) bay tới gần một hạt nhân vàng. <b>Dự đoán: các hạt α đi thẳng hay bị lệch? Vì sao có hạt bật ngược trở lại? Điều đó cho biết gì về cấu tạo nguyên tử?</b>',
        S.k ? `Hạt nhân gồm các <b>nucleon</b>: <b>Z = ${q[1]} proton</b> (mang điện +e) và <b>N = ${q[2] - q[1]} neutron</b> (không mang điện); số khối <b>A = Z + N = ${q[2]}</b>. Các hạt nhân <b>đồng vị</b> có cùng số proton Z nhưng khác số neutron (ví dụ ¹²C và ¹⁴C). Bán kính hạt nhân R ≈ 1,2·10⁻¹⁵·A<sup>1/3</sup> m ≈ <b>${fm(1.2 * Math.cbrt(q[2]))}·10⁻¹⁵ m</b>, nhỏ hơn nguyên tử khoảng 10⁴–10⁵ lần.` : 'Phần lớn hạt α <b>đi gần như thẳng</b>: nguyên tử hầu như là khoảng trống. Một số ít bị <b>lệch mạnh</b>, rất ít hạt <b>bật ngược lại</b>: toàn bộ điện tích dương và gần như toàn bộ khối lượng nguyên tử tập trung ở một vùng rất nhỏ là <b>hạt nhân</b>. Hạt α càng đi sát hạt nhân, hoặc hạt nhân có điện tích càng lớn, thì bị đẩy lệch càng nhiều.',
        [], S.k ? sld(hS('Chọn hạt nhân', 0, 6, 1, S.n, x => { S.n = x; paint(); }, x => NU[x][0])) : sld(hS('Điện tích hạt nhân Z', 20, 100, 1, S.Z, x => { S.Z = x; paint(); }, x => '+' + x + 'e'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Cấu trúc hạt nhân', GR + 'Cấu trúc hạt nhân');
    ui.p(P, 'Từ thí nghiệm tán xạ hạt α trên lá vàng mỏng, Rutherford đề xuất mô hình: nguyên tử gồm <b>hạt nhân</b> rất nhỏ mang điện dương ở tâm và các electron chuyển động xung quanh.');
    ui.eq(P, '<sup>A</sup><sub>Z</sub>X      A = Z + N      R ≈ 1,2·10⁻¹⁵·A<sup>1/3</sup> (m)');
    ui.note(P, 'Đơn vị khối lượng nguyên tử: 1 u = 1,6605·10⁻²⁷ kg ≈ 931,5 MeV/c². Trong hình, hạt nhân được vẽ to hơn rất nhiều so với tỉ lệ thật trong nguyên tử.');
    Lab.details(P, ANS, '¹²₆C: 6 proton, 6 neutron. ¹⁴₆C: 6 proton, 8 neutron (đồng vị của carbon).<br>²³⁸₉₂U: 92 proton, 146 neutron; R ≈ 7,4·10⁻¹⁵ m.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); A.t += dt; g0.visible = !S.k; g1.visible = !!S.k; lG.on = !S.k;
      if (!S.k) { const K = 6.25 * S.Z / 79; al.forEach(m => { if (!m.visible) { if (A.t < m.w) return; m.visible = true; m.position.set(-7.5, CY + m.b, 0); m.v.set(5, 0, 0); m.tr.forEach(d => { d.visible = false; }); }
          for (let s = 0; s < 4; s++) { const x = m.position.x, y = m.position.y - CY, r2 = Math.max(x * x + y * y, 0.02), r = Math.sqrt(r2), a = K / r2; m.v.x += a * x / r * dt / 4; m.v.y += a * y / r * dt / 4; m.position.addScaledVector(m.v, dt / 4); }
          m.c += dt; if (m.c > 0.07) { m.c = 0; const d = m.tr[m.k++ % 14]; d.position.copy(m.position); d.visible = true; }
          if (Math.abs(m.position.x) > 7.8 || m.position.y > 9.6 || m.position.y < 3.5) { m.visible = false; m.w = A.t + 0.6; } });
        lb.el.textContent = 'Hạt nhân mang điện +' + S.Z + 'e · hạt α đi càng sát hạt nhân càng lệch nhiều'; }
      else { const q = NU[S.n]; nb.forEach((b, i) => { b.visible = i < q[2]; if (!b.visible) return; b.material = isP(i, q[1], q[2]) ? b.mp : b.mn; b.position.copy(clus(i, q[2])); }); g1.rotation.y += dt * 0.4; lb.el.textContent = q[0] + ' · Z = ' + q[1] + ' proton · N = ' + (q[2] - q[1]) + ' neutron · A = ' + q[2] + ' nucleon'; } } };
  },
});

/* ---------- Phản ứng hạt nhân và năng lượng liên kết ---------- */
Lab.register({
  id: 'nang-luong-lien-ket-hat-nhan', subject: SUB, group: GR + 'Phản ứng hạt nhân và năng lượng liên kết', icon: '💥', title: 'Độ hụt khối và năng lượng liên kết', desc: 'Ghép các nucleon riêng rẽ thành hạt nhân: khối lượng bị hụt đi và năng lượng tỏa ra; so sánh năng lượng liên kết riêng của các hạt nhân',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { n: 1, j: 1, show: false }, A = { u: 1, t: 0 }, NU = [['²₁H', 1, 2, 2.22], ['⁴₂He', 2, 4, 28.30], ['⁵⁶₂₆Fe', 26, 56, 492.3], ['²³⁵₉₂U', 92, 235, 1783.9]], CV = [[1, 0], [2, 1.11], [3, 2.57], [4, 7.07], [6, 5.33], [9, 6.46], [12, 7.68], [16, 7.98], [30, 8.5], [56, 8.79], [90, 8.7], [120, 8.5], [180, 8.0], [235, 7.59]];
    wall(root); const g = new T.Group(); g.position.set(0, CY, 0); root.add(g); const nb = nucleons(g, 235), glow = ball(1, new T.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0, depthWrite: false })); g.add(glow); noSh(root);
    nb.forEach((b, i) => { const a = i * 2.39996, r = 1.2 + 3.4 * Math.sqrt((i + 0.5) / 235); b.far = V(r * 1.5 * Math.cos(a), r * 0.62 * Math.sin(a), 0.6 * Math.sin(i)); });
    const lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4; const gr = graph(220, 88);
    function paint() { const q = NU[S.n], dm = q[3] / 931.5;
      lead(hud, paint, S, NU.map((x, i) => [x[0], () => { S.n = i; }, S.n === i ? 'on' : '']), 'W<sub>lk</sub> = Δm·c²      W<sub>lkr</sub> = W<sub>lk</sub> / A',
        `Lấy ${q[1]} proton và ${q[2] - q[1]} neutron riêng rẽ rồi ghép lại thành hạt nhân ${q[0]}. <b>Dự đoán: khối lượng hạt nhân bằng, lớn hơn hay nhỏ hơn tổng khối lượng các nucleon? Hạt nhân nào bền vững nhất?</b>`,
        `Khối lượng hạt nhân <b>nhỏ hơn</b> tổng khối lượng các nucleon một lượng Δm = <b>${fm(dm, 4)} u</b> (<b>độ hụt khối</b>). <b>Năng lượng liên kết</b> W<sub>lk</sub> = Δm·c² = <b>${fm(q[3], 1)} MeV</b> là năng lượng tối thiểu để tách hạt nhân thành các nucleon riêng rẽ. <b>Năng lượng liên kết riêng</b> W<sub>lk</sub>/A = <b>${fm(q[3] / q[2], 2)} MeV/nucleon</b> càng lớn thì hạt nhân càng <b>bền vững</b>; hạt nhân trung bình (A từ 50 đến 95) bền nhất, nên phân hạch hạt nhân nặng và tổng hợp hạt nhân nhẹ đều tỏa năng lượng.`,
        [[S.j ? '✂ Tách thành các nucleon' : '🔗 Ghép thành hạt nhân', () => { S.j = 1 - S.j; }, 'pri']]); const rw = hud.querySelector('.row'); rw.style.alignItems = 'center'; rw.append(gr.el); gr.el.style.marginLeft = 'auto'; }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Phản ứng hạt nhân và năng lượng liên kết', GR + 'Phản ứng hạt nhân và năng lượng liên kết');
    ui.p(P, '<b>Phản ứng hạt nhân</b> là quá trình biến đổi hạt nhân này thành hạt nhân khác. Trong phản ứng hạt nhân, số nucleon (số khối A), điện tích (Z), năng lượng toàn phần và động lượng được bảo toàn; khối lượng nghỉ không bảo toàn.');
    ui.eq(P, 'Δm = Z·m<sub>p</sub> + (A − Z)·m<sub>n</sub> − m<sub>X</sub><br>W<sub>lk</sub> = Δm·c²      1 u·c² ≈ 931,5 MeV');
    ui.p(P, 'Phản ứng tỏa năng lượng khi tổng khối lượng các hạt sau phản ứng nhỏ hơn trước phản ứng: W = (m<sub>trước</sub> − m<sub>sau</sub>)·c².');
    ui.note(P, 'Năng lượng liên kết riêng dùng trong mô phỏng (MeV/nucleon): ²H 1,11; ⁴He 7,07; ⁵⁶Fe 8,79; ²³⁵U 7,59.');
    Lab.details(P, ANS, '⁴He: Δm ≈ 0,0304 u; W<sub>lk</sub> ≈ 28,3 MeV; 7,07 MeV/nucleon.<br>⁵⁶Fe: W<sub>lk</sub> ≈ 492 MeV; 8,79 MeV/nucleon – thuộc nhóm bền vững nhất.');
    paint();
    return { hudOnly: true, update(dt) { dt = dt || 0.016; A.t += dt; A.u += (S.j - A.u) * Math.min(1, dt * 2.5); const q = NU[S.n], e = A.u * A.u * (3 - 2 * A.u);
      nb.forEach((b, i) => { b.visible = i < q[2]; if (!b.visible) return; b.material = isP(i, q[1], q[2]) ? b.mp : b.mn; const k = Math.floor(i * 235 / q[2]); b.position.copy(nb[k].far).lerp(clus(i, q[2]), e); });
      glow.material.opacity = 0.35 * e * (0.8 + 0.2 * Math.sin(A.t * 4)); glow.scale.setScalar(0.3 * Math.cbrt(q[2]) * (1.7 + 0.5 * e)); g.rotation.y = e * A.t * 0.3 % PI2;
      lb.el.textContent = A.u > 0.9 ? 'Hạt nhân ' + q[0] + ' · hụt khối ' + fm(q[3] / 931.5, 4) + ' u · đã tỏa ra ' + fm(q[3], 1) + ' MeV' : A.u < 0.1 ? q[1] + ' proton và ' + (q[2] - q[1]) + ' neutron riêng rẽ' : 'Lực hạt nhân kéo các nucleon lại gần nhau…';
      gr.draw([{ pts: CV, col: '#8a93ad' }, { pts: [[q[2], q[3] / q[2]]], col: '#c8202f', dots: 1 }], 240, 0, 10, 'A', 'MeV/nucleon'); } };
  },
});

/* ---------- Hiện tượng phóng xạ: định luật phóng xạ ---------- */
Lab.register({
  id: 'phong-xa', subject: SUB, group: GR + 'Hiện tượng phóng xạ', icon: '☢️', title: 'Định luật phóng xạ', desc: 'Hai trăm hạt nhân phóng xạ phân rã ngẫu nhiên: cứ sau mỗi chu kì bán rã số hạt còn lại giảm một nửa, N = N₀·2^(−t/T)',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { T: 4, go: false, show: false }, A = { t: 0, n: 200, hist: [[0, 200]] }, N0 = 200, on = basic(0x7fd88a), off = basic(0x4a5266);
    wall(root); const nb = Array.from({ length: N0 }, (_, i) => { const b = ball(0.17, on, -5.7 + 0.6 * (i % 20), 4.4 + 0.5 * Math.floor(i / 20), 0); b.alive = true; root.add(b); return b; }); noSh(root);
    const lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4; const gr = graph(220, 88), reset = () => { A.t = 0; A.n = N0; A.hist = [[0, N0]]; nb.forEach(b => { b.alive = true; b.material = on; }); };
    function paint() {
      lead(hud, paint, S, [], 'N = N₀·2<sup>−t/T</sup> = N₀·e<sup>−λt</sup>      λ = ln 2 / T',
        `200 hạt nhân phóng xạ (xanh lá) có chu kì bán rã T = ${S.T} s; hạt đã phân rã chuyển sang màu xám. <b>Dự đoán: có biết trước hạt nào sẽ phân rã không? Sau một, hai chu kì bán rã còn bao nhiêu hạt?</b>`,
        `Phóng xạ là quá trình <b>tự phát và ngẫu nhiên</b>: không biết trước hạt nhân nào phân rã lúc nào. Nhưng với số hạt lớn thì có quy luật: cứ sau mỗi <b>chu kì bán rã T</b>, số hạt chưa phân rã <b>giảm đi một nửa</b> (200 → 100 → 50…). <b>Độ phóng xạ</b> H = λ·N (số phân rã mỗi giây, đơn vị Bq) giảm theo cùng quy luật.`,
        [[S.go ? '⏸ Tạm dừng' : '▶ Bắt đầu', () => { S.go = !S.go; }, 'pri'], ['↺ Làm lại', () => { reset(); S.go = false; }]],
        side([hS('Chu kì bán rã T', 2, 8, 2, S.T, x => { S.T = x; reset(); paint(); }, x => x + ' s')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Hiện tượng phóng xạ', GR + 'Hiện tượng phóng xạ');
    ui.p(P, '<b>Phóng xạ</b> là quá trình hạt nhân không bền tự phát biến đổi thành hạt nhân khác và phát ra tia phóng xạ. Quá trình này không phụ thuộc nhiệt độ, áp suất hay các tác động bên ngoài.');
    ui.eq(P, 'N = N₀·2<sup>−t/T</sup>      H = λ·N = H₀·2<sup>−t/T</sup>      λ = ln 2 / T');
    ui.note(P, 'Chu kì bán rã thật trải rất rộng: ¹³¹I khoảng 8 ngày, ¹⁴C khoảng 5 730 năm, ²³⁸U khoảng 4,5 tỉ năm. Mô phỏng dùng vài giây để quan sát được.');
    Lab.details(P, ANS, 'Sau 1T còn khoảng 100 hạt; sau 2T khoảng 50 hạt; sau 3T khoảng 25 hạt.<br>Mỗi lần chạy lại cho con số hơi khác nhau vì phân rã là ngẫu nhiên.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.1); if (S.go && A.t < 30) { A.t += dt; const p = 1 - Math.pow(2, -dt / S.T); nb.forEach(b => { if (b.alive && Math.random() < p) { b.alive = false; b.material = off; A.n--; } }); if (A.t - A.hist[A.hist.length - 1][0] > 0.5) A.hist.push([A.t, A.n]); }
      lb.el.textContent = 't = ' + fm(A.t) + ' s = ' + fm(A.t / S.T) + ' T · còn ' + A.n + ' / 200 hạt chưa phân rã';
      const th = []; for (let t = 0; t <= 30; t += 0.5) th.push([t, N0 * Math.pow(2, -t / S.T)]); gr.draw([{ pts: th, col: '#8a93ad' }, { pts: A.hist, col: '#c8202f', dots: 1 }], 30, 0, 200, 't (s)', 'N'); } };
  },
});

/* ---------- Hiện tượng phóng xạ: các tia phóng xạ ---------- */
Lab.register({
  id: 'tia-phong-xa', subject: SUB, group: GR + 'Hiện tượng phóng xạ', icon: '🛡️', title: 'Các tia phóng xạ α, β, γ', desc: 'Ba loại tia phóng xạ đi qua điện trường và qua các lớp giấy, nhôm, chì: so sánh độ lệch và khả năng đâm xuyên',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, show: false }, A = { t: 0 }, RY = [['α', 0xff7a6a, 0.15, -0.02, 8.0, -1.5], ['β⁻', 0x6fb6ff, 0.08, 0.031, 6.4, 1.5], ['γ', 0xffd84a, 0.06, 0, 4.8, 6.6]];
    wall(root); root.add(Lab.box(1.2, 1.6, 1.2, M(0x596273, 0.6), -7, CY, 0, 0.08)); const g0 = new T.Group(), g1 = new T.Group(); root.add(g0, g1);
    { const sg = new T.Group(), bk = basic(0x1a1d26), tri = new T.Shape(); tri.moveTo(0, 1.05); tri.lineTo(-1.05, -0.75); tri.lineTo(1.05, -0.75); tri.closePath(); const tb = new T.Mesh(new T.ShapeGeometry(tri), bk); tb.scale.setScalar(1.14); tb.position.set(0, 0.02, -0.01); sg.add(tb, new T.Mesh(new T.ShapeGeometry(tri), basic(0xffd21f)));
      for (let i = 0; i < 3; i++) { const bl = new T.Mesh(new T.RingGeometry(0.14, 0.46, 24, 1, Math.PI / 6 + i * PI2 / 3, Math.PI / 3), bk); bl.position.set(0, -0.12, 0.01); sg.add(bl); } const ct = new T.Mesh(new T.CircleGeometry(0.085, 20), bk); ct.position.set(0, -0.12, 0.01); sg.add(ct); sg.position.set(-7, 8.55, 0.2); root.add(sg); }
    g0.add(Lab.box(8, 0.18, 1.6, M(0xd9413a, 0.5), 2, 8.9, 0, 0.04), Lab.box(8, 0.18, 1.6, M(0x3a6fd9, 0.5), 2, 3.9, 0, 0.04));
    g1.add(Lab.box(0.08, 5, 1.6, M(0xf4f1e4, 0.7), -1.5, CY, 0, 0.02), Lab.box(0.35, 5, 1.6, M(0xaeb6c2, 0.4), 1.5, CY, 0, 0.04), Lab.box(1.1, 5, 1.6, M(0x4a5266, 0.5), 4.6, CY, 0, 0.06));
    const ps = RY.map(q => Array.from({ length: 9 }, (_, i) => { const m = ball(q[2], basic(q[1])); m.ph = i / 9; root.add(m); return m; })); noSh(root);
    ctx.label('Nguồn phóng xạ', V(-7, CY - 1.3, 0)); ctx.label('Biển cảnh báo phóng xạ', V(-6.6, 9.75, 0)); const lp = [ctx.label('Bản dương (+)', V(2, 9.35, 0), 'red'), ctx.label('Bản âm (−)', V(2, 3.5, 0), 'blue')], lq = [ctx.label('Giấy', V(-1.5, 9.3, 0)), ctx.label('Nhôm vài mm', V(1.5, 9.3, 0)), ctx.label('Chì dày', V(4.6, 9.3, 0))], lr = RY.map(q => ctx.label(q[0], V(), q[0] === 'α' ? 'red' : q[0] === 'γ' ? 'yellow' : 'blue')), lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4;
    function paint() {
      lead(hud, paint, S, [['Đi qua điện trường', () => { S.k = 0; }, S.k ? '' : 'on'], ['Khả năng đâm xuyên', () => { S.k = 1; }, S.k ? 'on' : '']], 'α: hạt nhân ⁴₂He      β⁻: electron      γ: sóng điện từ',
        S.k ? 'Cho ba loại tia phóng xạ lần lượt gặp tờ giấy, tấm nhôm dày vài milimét và khối chì dày. <b>Dự đoán: tia nào bị chặn lại sớm nhất? Tia nào đâm xuyên mạnh nhất? Vì sao phải che chắn nguồn phóng xạ bằng chì hoặc bê tông dày?</b>' : 'Cho ba loại tia phóng xạ đi vào điện trường giữa hai bản kim loại tích điện trái dấu. <b>Dự đoán: tia nào lệch về bản âm, tia nào lệch về bản dương, tia nào không lệch? Tia nào lệch nhiều hơn?</b>',
        S.k ? 'Tia <b>α</b> ion hóa mạnh nhưng đâm xuyên kém: chỉ đi được vài centimét trong không khí và bị <b>tờ giấy</b> chặn lại. Tia <b>β</b> đi được vài mét trong không khí, bị <b>tấm nhôm vài milimét</b> chặn lại. Tia <b>γ</b> đâm xuyên mạnh nhất, phải dùng <b>chì dày hoặc bê tông dày</b> mới làm yếu đáng kể. Thấy <b>biển cảnh báo phóng xạ</b> (hình cánh quạt ba cánh trên nền vàng) phải tránh xa; nguyên tắc an toàn: giữ khoảng cách, che chắn, giảm thời gian tiếp xúc.' : 'Tia <b>α</b> là dòng hạt nhân ⁴₂He mang điện <b>+2e</b> nên lệch về <b>bản âm</b>, lệch ít vì khối lượng lớn. Tia <b>β⁻</b> là dòng electron mang điện <b>−e</b> nên lệch về <b>bản dương</b>, lệch nhiều vì rất nhẹ (tia β⁺ là dòng positron, lệch ngược lại). Tia <b>γ</b> là sóng điện từ có bước sóng rất ngắn, <b>không mang điện</b> nên không bị lệch.',
        []); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Các tia phóng xạ', GR + 'Hiện tượng phóng xạ');
    ui.p(P, 'Phóng xạ α: <sup>A</sup><sub>Z</sub>X → <sup>A−4</sup><sub>Z−2</sub>Y + ⁴₂He. Phóng xạ β⁻: <sup>A</sup><sub>Z</sub>X → <sup>A</sup><sub>Z+1</sub>Y + e⁻ + phản neutrino. Phóng xạ β⁺: <sup>A</sup><sub>Z</sub>X → <sup>A</sup><sub>Z−1</sub>Y + e⁺ + neutrino. Tia γ thường phát ra kèm theo khi hạt nhân con ở trạng thái kích thích.');
    ui.note(P, 'Độ lệch của các tia trong hình chỉ đúng về chiều và về thứ tự nhiều – ít, không theo tỉ lệ thật.');
    Lab.details(P, ANS, 'Điện trường: α lệch ít về bản âm; β⁻ lệch nhiều về bản dương; γ đi thẳng.<br>Đâm xuyên: α dừng ở giấy; β dừng ở nhôm; γ chỉ yếu đi sau lớp chì dày.');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt || 0; g0.visible = !S.k; g1.visible = !!S.k; lp.forEach(l => { l.on = !S.k; }); lq.forEach(l => { l.on = !!S.k; });
      RY.forEach((q, j) => { const yy = x => S.k ? CY + (q[4] - CY) * clamp((x + 6.3) / 2.2, 0, 1) : CY + q[3] * Math.pow(Math.max(0, x + 2), 2);
        ps[j].forEach((m, i) => { const x = -6.3 + ((m.ph + A.t * 0.22) % 1) * 12.6, end = S.k ? q[5] : 6.3; m.visible = x <= end && !(S.k && j === 2 && x > 4.6 && i % 3); m.position.set(x, yy(x) + (j === 2 ? 0.12 * Math.sin(x * 6) : 0), 0); });
        lr[j].anchor.set(S.k ? -3.4 : 5.4, yy(S.k ? -3.4 : 5.4) + 0.45, 0); });
      lb.el.textContent = S.k ? 'α dừng ở tờ giấy · β dừng ở tấm nhôm · γ xuyên qua, chỉ yếu đi sau lớp chì' : 'α lệch về bản âm · β⁻ lệch về bản dương · γ không lệch'; } };
  },
});

/* ---------- Công nghiệp hạt nhân: phân hạch dây chuyền, tổng hợp hạt nhân ---------- */
Lab.register({
  id: 'phan-hach-nhiet-hach', subject: SUB, group: GR + 'Công nghiệp hạt nhân', icon: '⚡', title: 'Phân hạch dây chuyền và nhiệt hạch', desc: 'Bắn một neutron vào khối urani-235 và hạ thanh điều khiển để giữ phản ứng dây chuyền ổn định; cho đơteri và triti va chạm ở nhiệt độ cao để tổng hợp heli',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, rod: 0, TK: 150, show: false }, A = { t: 0, n: 0, hist: [[0, 0]], u: 0 }, g0 = new T.Group(), g1 = new T.Group(); wall(root); root.add(g0, g1);
    /* phân hạch */ const um = M(0x7fd88a, 0.5), fa = M(0xe9a23b, 0.5), fb = M(0xb07ad9, 0.5), nu = [];
    for (let c = 0; c < 6; c++) for (let r = 0; r < 5; r++) { const b = ball(0.36, um, -5 + 2 * c, 4.4 + r, 0), f1 = ball(0.26, fa), f2 = ball(0.22, fb); f1.visible = f2.visible = false; g0.add(b, f1, f2); nu.push({ b, f1, f2, done: 0, a: Math.random() * PI2 }); }
    const rods = [-4, -2, 0, 2, 4].map(x => { const b = Lab.box(0.3, 1, 1.0, M(0x596273, 0.6), x, 9, 0, 0.03); g0.add(b); return b; }), ne = dots(g0, 150, 0xffffff, 0.08); ne.forEach(m => { m.v = V(); });
    const fire = (x, y, a) => { const m = ne.find(q => !q.visible); if (!m) return; m.visible = true; m.position.set(x, y, 0); m.v.set(5 * Math.cos(a), 5 * Math.sin(a), 0); };
    const reset = () => { A.t = 0; A.n = 0; A.hist = [[0, 0]]; ne.forEach(m => { m.visible = false; }); nu.forEach(q => { q.done = 0; q.b.visible = true; q.f1.visible = q.f2.visible = false; }); };
    /* nhiệt hạch */ const gD = mini(g1, 1, 2), gT = mini(g1, 1, 3), gHe = mini(g1, 2, 4), gN = mini(g1, 0, 1), fl = ball(1, new T.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0, depthWrite: false }), 0, CY, 0); g1.add(fl); noSh(root);
    const lD = ctx.label('²₁H (đơteri)', V()), lT = ctx.label('³₁H (triti)', V()), lH = ctx.label('⁴₂He', V()), ln = ctx.label('neutron', V()), lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4; const gr = graph(220, 88);
    function paint() {
      lead(hud, paint, S, [['Phân hạch dây chuyền', () => { S.k = 0; }, S.k ? '' : 'on'], ['Tổng hợp hạt nhân (nhiệt hạch)', () => { S.k = 1; }, S.k ? 'on' : '']], S.k ? '²₁H + ³₁H → ⁴₂He + ¹₀n + 17,6 MeV' : '¹₀n + ²³⁵₉₂U → hai hạt nhân trung bình + 2 đến 3 neutron + khoảng 200 MeV',
        S.k ? 'Hai hạt nhân đơteri và triti đều mang điện dương, lao vào nhau trong khối plasma. <b>Dự đoán: vì sao chúng khó kết hợp với nhau? Cần điều kiện gì để phản ứng tổng hợp xảy ra? Vì sao gọi là phản ứng nhiệt hạch?</b>' : 'Bắn một neutron vào khối urani-235 (màu xanh lá). <b>Dự đoán: điều gì xảy ra nếu mỗi phân hạch sinh ra 2–3 neutron mới? Hạ thanh điều khiển xuống thì sao?</b>',
        S.k ? `Hai hạt nhân đẩy nhau bằng lực điện; chỉ khi chuyển động đủ nhanh, tức ở nhiệt độ <b>hàng trăm triệu kelvin</b>, chúng mới tới đủ gần để lực hạt nhân kéo lại và <b>tổng hợp thành heli</b>, tỏa ra 17,6 MeV. Ở ${S.TK} triệu K: ${S.TK >= 100 ? '<b>phản ứng xảy ra</b>' : 'hai hạt nhân <b>bị đẩy bật ra</b>'}. Đây là nguồn năng lượng của Mặt Trời và các sao; tính theo khối lượng nhiên liệu, nhiệt hạch tỏa năng lượng nhiều hơn phân hạch và ít chất thải phóng xạ hơn.` : 'Mỗi phân hạch phóng ra 2–3 neutron, chúng lại gây phân hạch tiếp: <b>phản ứng dây chuyền</b>. Gọi k là số neutron còn gây được phân hạch sau mỗi phân hạch: <b>k &gt; 1</b> phản ứng tăng vọt (bom nguyên tử); <b>k = 1</b> duy trì ổn định (lò phản ứng hạt nhân); <b>k &lt; 1</b> tắt dần. <b>Thanh điều khiển</b> hấp thụ bớt neutron để giữ k = 1.',
        S.k ? [] : [['▶ Bắn neutron', () => { fire(-7, 4.4 + Math.floor(Math.random() * 5), 0); }, 'pri'], ['↺ Làm lại', () => { reset(); }]],
        S.k ? sld(hS('Nhiệt độ plasma', 10, 150, 10, S.TK, x => { S.TK = x; paint(); }, x => x + ' triệu K')) : side([hS('Hạ thanh điều khiển', 0, 100, 10, S.rod, x => { S.rod = x; paint(); }, x => x + ' %')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Công nghiệp hạt nhân', GR + 'Công nghiệp hạt nhân');
    ui.p(P, '<b>Phân hạch</b>: hạt nhân nặng vỡ thành hai hạt nhân trung bình. <b>Tổng hợp hạt nhân</b>: hai hạt nhân nhẹ kết hợp thành hạt nhân nặng hơn. Cả hai đều tỏa năng lượng vì sản phẩm có năng lượng liên kết riêng lớn hơn.');
    ui.p(P, 'Trong <b>nhà máy điện hạt nhân</b>, nhiệt từ lò phản ứng đun nước thành hơi làm quay tuabin phát điện. Đồng vị phóng xạ còn dùng trong y học (chụp ảnh, xạ trị), công nghiệp (đo bề dày, dò khuyết tật), nông nghiệp (đột biến giống, bảo quản) và xác định tuổi cổ vật bằng ¹⁴C.');
    ui.note(P, 'Mô phỏng phân hạch là mô hình phẳng với 30 hạt nhân, chỉ minh họa cơ chế dây chuyền và vai trò của thanh điều khiển.');
    Lab.details(P, ANS, 'Không hạ thanh điều khiển: gần như cả khối phân hạch trong vài giây.<br>Hạ sâu thanh điều khiển: phản ứng chỉ lan được vài hạt nhân rồi tắt.<br>Nhiệt hạch: dưới 100 triệu K hai hạt nhân bật ra; từ 100 triệu K trở lên tạo thành ⁴₂He và một neutron.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); A.t += dt; g0.visible = !S.k; g1.visible = !!S.k; [lD, lT, lH, ln].forEach(l => { l.on = !!S.k; });
      if (!S.k) { const hgt = 0.2 + 5.2 * S.rod / 100, yb = 9.4 - hgt; rods.forEach(b => { b.scale.y = hgt; b.position.y = 9.4 - hgt / 2; });
        ne.forEach(m => { if (!m.visible) return; m.position.addScaledVector(m.v, dt); const p = m.position; if (Math.abs(p.x) > 7.4 || p.y < 3.7 || p.y > 9.5) { m.visible = false; return; }
          if (p.y > yb && rods.some(b => Math.abs(p.x - b.position.x) < 0.2)) { m.visible = false; return; }
          const q = nu.find(x => !x.done && Math.abs(p.x - x.b.position.x) < 0.42 && Math.abs(p.y - x.b.position.y) < 0.42); if (q) { m.visible = false; q.done = 0.001; q.b.visible = false; q.f1.visible = q.f2.visible = true; A.n++; for (let i = 0; i < 3; i++) fire(p.x, p.y, q.a + i * 2.1 + Math.random()); } });
        nu.forEach(q => { if (!q.done) return; q.done = Math.min(1, q.done + dt * 2); const d = 0.34 * q.done; q.f1.position.set(q.b.position.x + d * Math.cos(q.a), q.b.position.y + d * Math.sin(q.a), 0); q.f2.position.set(q.b.position.x - d * Math.cos(q.a), q.b.position.y - d * Math.sin(q.a), 0); });
        if (A.t - A.hist[A.hist.length - 1][0] > 0.25 && A.hist.length < 80) A.hist.push([A.hist.length * 0.25, A.n]);
        lb.el.textContent = 'Đã phân hạch ' + A.n + ' / 30 hạt nhân · năng lượng tỏa ra ≈ ' + (A.n * 200) + ' MeV'; gr.draw([{ pts: A.hist, col: '#c8202f' }], 20, 0, 30, 't (s)', 'số phân hạch'); }
      else { A.u = (A.u + dt * 0.28) % 1; const u = A.u, ok = S.TK >= 100, far = 5.5, near = ok ? 0.35 : 0.5 + 3.5 * (1 - S.TK / 100), ap = u < 0.45 ? lerp(far, near, Math.pow(u / 0.45, 0.8)) : near, bk = u >= 0.45 ? (u - 0.45) / 0.55 : 0, fused = ok && u >= 0.45;
        const x = fused ? 0 : (u < 0.45 ? ap : lerp(near, far, bk)); gD.visible = gT.visible = !fused; gHe.visible = gN.visible = fused; gD.position.set(-x, CY, 0); gT.position.set(x, CY, 0); gD.rotation.y = gT.rotation.y = A.t;
        gHe.position.set(-1.6 * bk * 2.2, CY + 0.3 * bk, 0); gN.position.set(6.2 * bk, CY - 0.6 * bk, 0); gHe.rotation.y = A.t; fl.material.opacity = fused ? 0.7 * Math.max(0, 1 - bk * 3) : 0; fl.scale.setScalar(1 + 6 * bk);
        lD.anchor.set(-x, CY + 0.9, 0); lT.anchor.set(x, CY + 0.9, 0); lD.on = lT.on = !fused; lH.anchor.set(gHe.position.x, CY + 1.1, 0); ln.anchor.set(gN.position.x, CY - 1.2, 0); lH.on = ln.on = fused;
        lb.el.textContent = S.TK + ' triệu K · ' + (ok ? (fused ? 'tổng hợp thành heli, tỏa ra 17,6 MeV' : 'hai hạt nhân lao vào nhau rất nhanh') : 'lực đẩy điện thắng: hai hạt nhân bật trở ra'); } } };
  },
});
})();
