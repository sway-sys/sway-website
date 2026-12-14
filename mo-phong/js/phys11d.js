/* Vật lí 11 – Chương Dòng điện, mạch điện: cường độ dòng điện, điện trở và định luật Ôm, nguồn điện, công suất điện, đo suất điện động */
(function () {
'use strict';
const T = THREE, { V, clamp } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { tm, ball, basic, fm, ANS } = Lab.k, { wall } = Lab.kb, { arrow, line, graph, side, noSh, SUB } = Lab.k10, { GR, PI2 } = Lab.k11p;
const sld = (...k) => h('div', {}, ...k), YT = 8.5, YB = 4.3, CY = 6.4, XL = -6, XR = 6;
/* khung dây hình chữ nhật, để hở các đoạn đặt linh kiện: gaps = [[cạnh, tâm, nửa bề rộng], …], cạnh: 't' trên, 'b' dưới, 'l' trái, 'r' phải */
const loop = (root, gaps = []) => { const seg = (a, b) => line(root, 0xdfe6f5, 0.035).put(a, b), cut = (s, lo, hi, mk) => { const g = gaps.filter(q => q[0] === s).sort((p, q) => p[1] - q[1]); let c = lo; g.forEach(q => { seg(mk(c), mk(q[1] - q[2])); c = q[1] + q[2]; }); seg(mk(c), mk(hi)); };
  cut('t', XL, XR, x => V(x, YT, 0)); cut('b', XL, XR, x => V(x, YB, 0)); cut('l', YB, YT, y => V(XL, y, 0)); cut('r', YB, YT, y => V(XR, y, 0)); };
const meter = (root, x, y, ch) => { const d = Lab.cyl(0.55, 0.16, M(0xf4f1e4, 0.6), x, y, 0, 28); d.rotation.x = Math.PI / 2; const s = Lab.textSprite(ch, { size: 0.5, color: '#1a1d26' }); s.position.set(x, y, 0.15); root.add(d, s); };
const cell = (root, x, y) => root.add(Lab.box(1.0, 1.7, 0.9, M(0x2b3140, 0.5), x, y, 0, 0.08), Lab.box(0.45, 0.2, 0.45, M(0xd9a05a, 0.5), x, y + 0.92, 0, 0.04));

/* ---------- Cường độ dòng điện ---------- */
Lab.register({
  id: 'cuong-do-dong-dien', subject: SUB, group: GR + 'Cường độ dòng điện', icon: '➡️', title: 'Cường độ dòng điện', desc: 'Các electron tự do trong dây đồng vừa chuyển động hỗn loạn vừa trôi chậm ngược chiều dòng điện: I = Δq/Δt = S·n·v·e',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { S: 2, v: 3, go: true, show: false }, A = { t: 0 }, NE = 90, LW = 12, CYW = 6.5;
    wall(root); const wire = Lab.cyl(1, LW, tm(0xd9a05a, 0.22), 0, CYW, 0, 32); wire.rotation.z = Math.PI / 2; const ring = new T.Mesh(new T.TorusGeometry(1, 0.035, 8, 48), basic(0xffd84a)); ring.rotation.y = Math.PI / 2; ring.position.set(0, CYW, 0); root.add(wire, ring);
    const el = Array.from({ length: NE }, (_, i) => { const m = ball(0.085, basic(0x4aa3ff)); m.b = [Math.random() * LW, Math.sqrt(Math.random()), Math.random() * PI2, 2 + Math.random() * 3, Math.random() * PI2]; root.add(m); return m; });
    const aI = arrow(root, 0xffd84a, 0.06), aE = arrow(root, 0x4aa3ff, 0.06); aI.put(V(-2.5, CYW + 2.0, 0), V(2.5, CYW + 2.0, 0)); aE.put(V(2.5, CYW - 2.0, 0), V(-2.5, CYW - 2.0, 0)); noSh(root);
    ctx.label('Chiều dòng điện (quy ước)', V(0, CYW + 2.55, 0), 'yellow'); ctx.label('Electron dịch chuyển có hướng', V(0, CYW - 2.55, 0), 'blue'); const lb = ctx.label('', V(0, 9.75, 0), 'red'); lb.pri = 4;
    const I = () => S.S * S.v * 1.36;
    function paint() { const i = I();
      lead(hud, paint, S, [], 'I = Δq / Δt = S·n·v·e',
        `Một đoạn dây đồng tiết diện ${S.S} mm² có dòng điện chạy qua; chấm xanh là các electron tự do, vòng vàng là một tiết diện thẳng của dây. <b>Dự đoán: electron chuyển động theo chiều nào so với chiều dòng điện? Cường độ dòng điện phụ thuộc những yếu tố nào? Electron trôi nhanh hay chậm?</b>`,
        `Dòng điện là <b>dòng dịch chuyển có hướng của các hạt mang điện</b>; chiều quy ước là chiều dịch chuyển của điện tích dương, nên electron đi <b>ngược chiều dòng điện</b>. Cường độ dòng điện bằng điện lượng qua tiết diện thẳng trong một đơn vị thời gian: I = S·n·v·e = ${S.S}·10⁻⁶ × 8,5·10²⁸ × ${fm(S.v / 10)}·10⁻³ × 1,6·10⁻¹⁹ ≈ <b>${fm(i)} A</b> (mỗi giây có ${fm(i)} C đi qua). Tốc độ dịch chuyển có hướng <b>rất nhỏ</b> (cỡ 0,1 mm/s), nhưng bật công tắc là đèn sáng ngay vì điện trường lan truyền trong dây gần bằng tốc độ ánh sáng.`,
        [[S.go ? '⏸ Tạm dừng' : '▶ Cho dòng điện chạy', () => { S.go = !S.go; }, 'pri']],
        sld(hS('Tiết diện dây S', 1, 3, 1, S.S, x => { S.S = x; paint(); }, x => x + ' mm²'), hS('Tốc độ dịch chuyển có hướng v', 1, 5, 1, S.v, x => { S.v = x; paint(); }, x => fm(x / 10) + ' mm/s'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Cường độ dòng điện', GR + 'Cường độ dòng điện');
    ui.p(P, '<b>Cường độ dòng điện</b> đặc trưng cho tác dụng mạnh, yếu của dòng điện. Đơn vị: ampe (A); 1 C = 1 A·s.');
    ui.eq(P, 'I = Δq / Δt      I = S·n·v·e');
    ui.p(P, '<b>n</b>: mật độ hạt mang điện (đồng: khoảng 8,5·10²⁸ electron/m³). <b>v</b>: tốc độ dịch chuyển có hướng. <b>e</b> = 1,6·10⁻¹⁹ C.');
    ui.note(P, 'Trong hình, chuyển động hỗn loạn và chuyển động trôi của electron được vẽ phóng đại; số electron vẽ ra tỉ lệ với tiết diện dây.');
    Lab.details(P, ANS, 'S = 2 mm², v = 0,3 mm/s: I ≈ 8,2 A.<br>Tăng tiết diện hoặc tăng tốc độ dịch chuyển có hướng thì cường độ dòng điện tăng theo tỉ lệ thuận.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt; const r = 0.5 + 0.2 * S.S, n = 30 * S.S, vd = 0.35 * S.v; wire.scale.set(r, 1, r); ring.scale.set(r + 0.06, r + 0.06, 1);
      el.forEach((m, i) => { m.visible = i < n; const b = m.b, x = ((b[0] - vd * A.t) % LW + LW) % LW - LW / 2, q = b[1] * (r - 0.14); m.position.set(x + 0.12 * Math.sin(b[3] * A.t * 3 + b[4]), CYW + q * Math.cos(b[2]) + 0.1 * Math.sin(b[3] * A.t * 4 + b[4] * 2), q * Math.sin(b[2])); });
      lb.el.textContent = 'I ≈ ' + fm(I()) + ' A · sau ' + fm(A.t, 0) + ' s có ' + fm(I() * A.t, 0) + ' C đi qua tiết diện'; } };
  },
});

/* ---------- Điện trở, định luật Ôm ---------- */
Lab.register({
  id: 'dinh-luat-om', subject: SUB, group: GR + 'Điện trở. Định luật Ôm', icon: '📈', title: 'Đường đặc trưng vôn – ampe', desc: 'Tăng dần hiệu điện thế đặt vào điện trở kim loại, bóng đèn sợi đốt và điện trở nhiệt: so sánh ba đường đặc trưng I – U',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, U: 6, show: false };
    const KD = [['Điện trở kim loại', u => u / 20], ['Bóng đèn sợi đốt', u => 0.5 * Math.pow(u / 12, 0.6)], ['Điện trở nhiệt NTC', u => 0.01 * u + 0.0035 * u * u]];
    wall(root); loop(root, [['l', CY, 0.95], ['t', 0, 1.3], ['b', 0, 0.6], ['t', -3.6, 0.6]]); cell(root, XL, CY); meter(root, -3.6, YT, 'A'); meter(root, 0, YB, 'V');
    line(root, 0xdfe6f5, 0.035).put(V(-2.4, YT, 0), V(-2.4, YB, 0)); line(root, 0xdfe6f5, 0.035).put(V(2.4, YT, 0), V(2.4, YB, 0));
    const res = Lab.box(2.4, 0.6, 0.6, M(0xc9a23a, 0.5), 0, YT, 0, 0.08), lamp = ball(0.6, new T.MeshBasicMaterial({ color: 0x555a66 }), 0, YT, 0), ntc = ball(0.4, M(0x1a1d26, 0.4), 0, YT, 0, 1.3, 1, 1); root.add(res, lamp, ntc); noSh(root);
    ctx.label('Nguồn điện điều chỉnh được', V(XL, CY - 1.5, 0)); const lA = ctx.label('', V(-3.6, YT + 0.95, 0)), lV = ctx.label('', V(0, YB - 0.95, 0)), lK = ctx.label('', V(0, YT + 1.1, 0)), lb = ctx.label('', V(3.4, CY, 0), 'red'); lb.pri = 4; const gr = graph(220, 88);
    function paint() { const I = KD[S.k][1](S.U), R = S.U ? S.U / I : 0; res.visible = S.k === 0; lamp.visible = S.k === 1; ntc.visible = S.k === 2; lK.el.textContent = KD[S.k][0];
      lead(hud, paint, S, KD.map((q, i) => [q[0], () => { S.k = i; }, S.k === i ? 'on' : '']), 'R = U / I      Định luật Ôm: I = U / R',
        `Tăng dần hiệu điện thế U đặt vào ${KD[S.k][0].toLowerCase()}, đọc ampe kế và vẽ đồ thị I theo U. <b>Dự đoán: đường đặc trưng vôn – ampe có dạng gì? Điện trở của vật dẫn có thay đổi khi tăng U không?</b>`,
        [`Với điện trở kim loại ở <b>nhiệt độ không đổi</b>, đồ thị là <b>đường thẳng qua gốc tọa độ</b>: I tỉ lệ thuận với U (<b>định luật Ôm</b>), điện trở R = U/I = <b>20 Ω</b> không đổi.`, `Với bóng đèn sợi đốt, đồ thị là <b>đường cong</b> thoải dần: U càng lớn, dây tóc càng nóng và <b>điện trở kim loại tăng theo nhiệt độ</b>` + (S.U ? ` (đang là ${fm(R)} Ω)` : '') + '.', `Với điện trở nhiệt NTC, đồ thị <b>cong lên</b>: dòng điện làm nó nóng lên và <b>điện trở giảm khi nhiệt độ tăng</b>` + (S.U ? ` (đang là ${fm(R)} Ω)` : '') + '; dùng làm cảm biến nhiệt độ.'][S.k] + ' Điện trở đặc trưng cho mức độ cản trở dòng điện của vật dẫn.',
        [], side([hS('Hiệu điện thế U', 0, 12, 1, S.U, x => { S.U = x; paint(); }, x => x + ' V')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Điện trở. Định luật Ôm', GR + 'Điện trở. Định luật Ôm');
    ui.p(P, '<b>Điện trở</b> R = U/I (đơn vị ôm, Ω). <b>Định luật Ôm</b>: cường độ dòng điện chạy qua vật dẫn kim loại ở nhiệt độ không đổi tỉ lệ thuận với hiệu điện thế giữa hai đầu vật dẫn.');
    ui.p(P, 'Nguyên nhân gây ra điện trở trong kim loại: các electron tự do va chạm với các ion ở nút mạng tinh thể. Nhiệt độ càng cao, ion dao động càng mạnh nên điện trở càng lớn.');
    ui.eq(P, 'I = U / R      R = ρ·l / S');
    ui.note(P, 'Số liệu của bóng đèn và điện trở nhiệt là số liệu minh họa cho dạng đường cong.');
    Lab.details(P, ANS, 'Điện trở kim loại 20 Ω: 6 V → 0,30 A; 12 V → 0,60 A.<br>Bóng đèn: 3 V → 0,22 A (≈ 14 Ω); 12 V → 0,50 A (24 Ω).<br>NTC: 3 V → 0,06 A (≈ 49 Ω); 12 V → 0,62 A (≈ 19 Ω).');
    paint();
    return { hudOnly: true, update() { const f = KD[S.k][1], I = f(S.U), br = S.k === 1 ? clamp(S.U * I / 6, 0, 1) : 0; lamp.material.color.setRGB(0.33 + 0.67 * br, 0.35 + 0.55 * br, 0.4 - 0.25 * br);
      lA.el.textContent = 'I = ' + fm(I, 2) + ' A'; lV.el.textContent = 'U = ' + fm(S.U) + ' V'; lb.el.textContent = S.U ? 'R = U/I = ' + fm(S.U / I) + ' Ω' : 'Chưa có dòng điện';
      const pts = []; for (let u = 0; u <= 12; u += 0.5) pts.push([u, f(u)]); gr.draw([{ pts, col: '#8a93ad' }, { pts: [[S.U, I]], col: '#c8202f', dots: 1 }], 12, 0, 0.7, 'U (V)', 'I (A)'); } };
  },
});

/* ---------- Nguồn điện · Thực hành đo suất điện động ---------- */
const source = prac => function (ctx) {
  const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, R: 5, show: false, rec: [] }, RR = prac ? [0.58] : [0.5, 2.5], E0 = prac ? 1.52 : 6, NZ = [0.006, -0.005, 0.004, -0.007, 0.003, -0.002];
  wall(root); loop(root, [['l', CY, 0.95], ['r', CY, 1.2], ['t', 0, 0.6], ['b', 0, 0.6]]); cell(root, XL, CY); meter(root, 0, YT, 'A'); meter(root, 0, YB, 'V');
  line(root, 0xdfe6f5, 0.035).put(V(-3, YT, 0), V(-3, YB, 0)); line(root, 0xdfe6f5, 0.035).put(V(3, YT, 0), V(3, YB, 0));
  const rh = Lab.box(0.7, 2.4, 0.7, M(0xc9a23a, 0.5), XR, CY, 0, 0.08), sl = Lab.box(1.0, 0.18, 0.9, M(0xd9413a, 0.5), XR, CY, 0, 0.04); root.add(rh, sl); noSh(root);
  ctx.label(prac ? 'Pin cần đo' : 'Nguồn điện (E, r)', V(XL, CY - 1.5, 0)); ctx.label('Biến trở R', V(XR, CY - 1.75, 0)); const lA = ctx.label('', V(0, YT + 0.95, 0)), lV = ctx.label('', V(0, YB - 0.95, 0)), lb = ctx.label('', V(0, CY, 0), 'red'); lb.pri = 4; const gr = graph(220, 88);
  const r = () => RR[S.k], I = () => E0 / (S.R + r()), fit = () => { const n = S.rec.length, sx = S.rec.reduce((a, p) => a + p[0], 0), sy = S.rec.reduce((a, p) => a + p[1], 0), sxx = S.rec.reduce((a, p) => a + p[0] * p[0], 0), sxy = S.rec.reduce((a, p) => a + p[0] * p[1], 0), b = (n * sxy - sx * sy) / (n * sxx - sx * sx); return [(sy - b * sx) / n, -b]; };
  function paint() { const i = I(), u = i * S.R;
    if (!prac) lead(hud, paint, S, [['Pin mới (r nhỏ)', () => { S.k = 0; }, S.k ? '' : 'on'], ['Pin đã dùng lâu (r lớn)', () => { S.k = 1; }, S.k ? 'on' : '']], 'I = E / (R + r)      U = E − I·r',
      `Bộ pin có suất điện động E = 6 V và điện trở trong r = ${fm(r())} Ω nối với biến trở R = ${S.R} Ω. <b>Dự đoán: vôn kế có luôn chỉ 6 V không? Giảm R thì số chỉ vôn kế thay đổi thế nào? Khi R = 0 thì sao?</b>`,
      `Nguồn có <b>điện trở trong</b>: I = E/(R + r) = <b>${fm(i, 2)} A</b>, U = E − I·r = <b>${fm(u, 2)} V</b>. Dòng điện càng lớn thì U càng giảm; đồ thị U – I là <b>đường thẳng dốc xuống</b>, cắt trục tung tại E, độ dốc bằng r. ` + (S.R === 0 ? `<b>Đoản mạch</b> (R = 0): dòng điện rất lớn I = E/r = ${fm(E0 / r())} A, nguồn nóng lên và nhanh hỏng.` : 'Pin dùng lâu có điện trở trong lớn nên “yếu” dù suất điện động gần như không đổi.'),
      [], side([hS('Biến trở R', 0, 20, 1, S.R, x => { S.R = x; paint(); }, x => x + ' Ω')], gr));
    else { const n = S.rec.length, f = n >= 3 ? fit() : null;
      lead(hud, paint, S, [], 'U = E − I·r  →  đồ thị U – I là đường thẳng',
        'Mắc pin với biến trở, ampe kế và vôn kế. Với mỗi giá trị R, ghi lại cặp số (I, U) và chấm lên đồ thị. <b>Dự đoán: các điểm đo nằm trên đường gì? Đọc suất điện động và điện trở trong của pin từ đồ thị thế nào?</b>',
        f ? `Các điểm đo nằm gần một <b>đường thẳng dốc xuống</b>: U = E − I·r. Kéo dài đường thẳng cắt trục tung (I = 0) tại <b>E ≈ ${fm(f[0], 2)} V</b>; độ dốc của đường thẳng cho <b>r ≈ ${fm(f[1], 2)} Ω</b>. Đo ở nhiều giá trị R cách xa nhau và vẽ đường thẳng đi gần nhất các điểm sẽ giảm sai số.` : 'Hãy ghi ít nhất ba cặp số liệu ở các giá trị R khác nhau rồi mới nhận xét.',
        [['✏️ Ghi số liệu', () => { if (!S.rec.some(p => p[2] === S.R)) { const k = S.rec.length % 6; S.rec.push([i * (1 + NZ[k]), u * (1 - NZ[(k + 2) % 6]), S.R]); if (S.rec.length > 6) S.rec.shift(); } }, 'pri'], ['🗑 Xóa số liệu', () => { S.rec = []; }]],
        side([hS('Biến trở R', 1, 10, 1, S.R, x => { S.R = x; paint(); }, x => x + ' Ω'), h('div', { style: 'font-size:13px;margin-top:4px', html: n ? S.rec.map(p => `R = ${p[2]} Ω: ${fm(p[0], 2)} A; ${fm(p[1], 2)} V`).join(' · ') : 'Chưa có số liệu.' })], gr)); } }
  ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
  if (!prac) { ui.title(P, 'Nguồn điện', GR + 'Nguồn điện');
    ui.p(P, '<b>Suất điện động</b> E của nguồn đặc trưng cho khả năng thực hiện công của lực lạ: E = A/q (đơn vị vôn). Mỗi nguồn còn có <b>điện trở trong</b> r.');
    ui.eq(P, 'E = A / q      I = E / (R + r)      U = E − I·r');
    Lab.details(P, ANS, 'Pin mới (r = 0,5 Ω), R = 5 Ω: I ≈ 1,09 A; U ≈ 5,45 V.<br>Pin cũ (r = 2,5 Ω), R = 5 Ω: I = 0,80 A; U = 4,00 V.<br>Mạch hở (I = 0): U = E = 6 V.'); }
  else { ui.title(P, 'Thực hành: Đo suất điện động và điện trở trong của pin điện hóa', GR + 'Thực hành: Đo suất điện động và điện trở trong');
    ui.p(P, 'Thay đổi biến trở để có nhiều cặp giá trị (I, U), vẽ đồ thị U theo I. Theo U = E − I·r, đồ thị là đường thẳng: giao điểm với trục tung cho E, độ dốc cho r.');
    ui.eq(P, 'U = E − I·r');
    ui.note(P, 'Số liệu trong mô phỏng có sai số ngẫu nhiên nhỏ như phép đo thật. Mô phỏng coi ampe kế và vôn kế là lí tưởng.');
    Lab.details(P, ANS, 'Pin trong mô phỏng có E ≈ 1,52 V và r ≈ 0,58 Ω; kết quả của học sinh lệch vài phần trăm là bình thường.'); }
  paint();
  return { hudOnly: true, update() { const i = I(), u = i * S.R; sl.position.y = CY - 1.05 + 2.1 * S.R / (prac ? 10 : 20); lA.el.textContent = 'I = ' + fm(i, 2) + ' A'; lV.el.textContent = 'U = ' + fm(u, 2) + ' V';
    lb.el.textContent = prac ? 'R = ' + S.R + ' Ω · đã ghi ' + S.rec.length + ' cặp số liệu' : S.R === 0 ? 'ĐOẢN MẠCH: I = ' + fm(i) + ' A' : 'U = E − I·r = ' + fm(u, 2) + ' V';
    if (!prac) gr.draw([{ pts: [[0, E0], [E0 / r(), 0]], col: '#8a93ad' }, { pts: [[i, u]], col: '#c8202f', dots: 1 }], 12, 0, 8, 'I (A)', 'U (V)');
    else { const ser = [{ pts: S.rec.map(p => [p[0], p[1]]), col: '#c8202f', dots: 1 }]; if (S.rec.length >= 3 && S.show) { const f = (() => { const n = S.rec.length, sx = S.rec.reduce((a, p) => a + p[0], 0), sy = S.rec.reduce((a, p) => a + p[1], 0), sxx = S.rec.reduce((a, p) => a + p[0] * p[0], 0), sxy = S.rec.reduce((a, p) => a + p[0] * p[1], 0), b = (n * sxy - sx * sy) / (n * sxx - sx * sx); return [(sy - b * sx) / n, b]; })(); ser.unshift({ pts: [[0, f[0]], [1.2, f[0] + f[1] * 1.2]], col: '#8a93ad' }); } gr.draw(ser, 1.2, 0, 2, 'I (A)', 'U (V)'); } } };
};
Lab.register({ id: 'nguon-dien', subject: SUB, group: GR + 'Nguồn điện', icon: '🔋', title: 'Nguồn điện và điện trở trong', desc: 'Pin nối với biến trở: hiệu điện thế hai cực giảm khi dòng điện tăng, U = E − I·r; đoản mạch khi R = 0', build: source(false) });
Lab.register({ id: 'do-suat-dien-dong', subject: SUB, group: GR + 'Thực hành: Đo suất điện động và điện trở trong', icon: '🧪', title: 'Đo suất điện động của pin', desc: 'Ghi các cặp số (I, U) khi thay đổi biến trở, vẽ đồ thị U – I rồi đọc suất điện động và điện trở trong của pin', build: source(true) });

/* ---------- Năng lượng và công suất điện ---------- */
Lab.register({
  id: 'cong-suat-dien-11', subject: SUB, group: GR + 'Năng lượng và công suất điện', icon: '💡', title: 'Công suất điện', desc: 'Bóng đèn sáng mạnh hay yếu theo hiệu điện thế đặt vào: P = U·I = U²/R, năng lượng tiêu thụ A = P·t, giá trị định mức',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, U: 6, go: false, show: false }, A = { t: 0, E: 0 }, KD = [['Đèn 6 V – 3 W', 12, 3], ['Đèn 6 V – 6 W', 6, 6]];
    wall(root); loop(root, [['l', CY, 0.95], ['t', 0, 0.75], ['t', -3.6, 0.6], ['b', 0, 0.6]]); cell(root, XL, CY); meter(root, -3.6, YT, 'A'); meter(root, 0, YB, 'V');
    line(root, 0xdfe6f5, 0.035).put(V(-2.2, YT, 0), V(-2.2, YB, 0)); line(root, 0xdfe6f5, 0.035).put(V(2.2, YT, 0), V(2.2, YB, 0));
    const lamp = ball(0.75, new T.MeshBasicMaterial({ color: 0x555a66 }), 0, YT, 0), glow = ball(1, new T.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0, depthWrite: false }), 0, YT, 0); root.add(lamp, glow); noSh(root);
    ctx.label('Nguồn điện điều chỉnh được', V(XL, CY - 1.5, 0)); const lA = ctx.label('', V(-3.6, YT + 0.95, 0)), lV = ctx.label('', V(0, YB - 0.95, 0)), lL = ctx.label('', V(2.6, YT + 1.0, 0)), lb = ctx.label('', V(2.6, CY, 0), 'red'); lb.pri = 4;
    const pw = () => S.U * S.U / KD[S.k][1];
    function paint() { const k = KD[S.k], p = pw(), i = S.U / k[1]; lL.el.textContent = k[0];
      lead(hud, paint, S, KD.map((q, n) => [q[0], () => { S.k = n; A.t = A.E = 0; }, S.k === n ? 'on' : '']), 'A = U·I·t      P = A / t = U·I = I²·R = U² / R',
        `Bóng đèn ghi ${k[0].slice(4)} mắc vào nguồn ${fm(S.U)} V. <b>Dự đoán: đèn sáng mạnh nhất khi nào? Đặt 3 V vào đèn 6 V thì công suất còn bằng một nửa không? Hai số ghi trên đèn có ý nghĩa gì?</b>`,
        `Công suất tiêu thụ P = U·I = ${fm(S.U)} × ${fm(i, 2)} = <b>${fm(p, 2)} W</b>; điện năng tiêu thụ A = P·t tăng đều theo thời gian và chuyển thành quang năng, nhiệt năng. Số ghi trên đèn là <b>giá trị định mức</b>: mắc đúng ${6} V thì đèn sáng bình thường với công suất ${k[2]} W. ` + (S.U > 6.01 ? '<b>Vượt quá định mức</b>: đèn sáng chói và nhanh hỏng.' : S.U < 5.99 ? 'Dưới định mức đèn sáng yếu: vì P = U²/R nên U giảm một nửa thì P chỉ còn khoảng <b>một phần tư</b>.' : 'Đèn đang sáng <b>đúng định mức</b>.') + ' Nhiệt lượng tỏa ra trên điện trở: Q = I²·R·t.',
        [[S.go ? '⏸ Ngắt công tắc' : '▶ Đóng công tắc', () => { S.go = !S.go; }, 'pri'], ['↺ Đặt lại đồng hồ', () => { A.t = A.E = 0; }]],
        sld(hS('Hiệu điện thế của nguồn U', 0, 9, 0.5, S.U, x => { S.U = x; paint(); }, x => fm(x) + ' V'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Năng lượng và công suất điện', GR + 'Năng lượng và công suất điện');
    ui.p(P, '<b>Năng lượng điện tiêu thụ</b> của đoạn mạch bằng công của lực điện: A = U·I·t. <b>Công suất điện</b> là năng lượng điện tiêu thụ trong một đơn vị thời gian.');
    ui.eq(P, 'A = U·I·t      P = U·I = I²·R = U²/R<br>Nguồn điện: A<sub>ng</sub> = E·I·t      P<sub>ng</sub> = E·I');
    ui.note(P, '1 kW·h = 3,6·10⁶ J (một “số” điện). Mô phỏng coi điện trở của đèn không đổi theo nhiệt độ.');
    Lab.details(P, ANS, 'Đèn 6 V – 3 W (R = 12 Ω): 6 V → 0,50 A; 3 W. 3 V → 0,25 A; 0,75 W. 9 V → 6,75 W (quá tải).<br>Đèn 6 V – 6 W (R = 6 Ω): 6 V → 1,00 A; 6 W.');
    paint();
    return { hudOnly: true, update(dt) { const p = S.go ? pw() : 0, i = S.go ? S.U / KD[S.k][1] : 0, br = clamp(p / KD[S.k][2], 0, 1.6); if (S.go) { A.t += dt; A.E += p * dt; }
      lamp.material.color.setRGB(Math.min(1, 0.33 + 0.67 * br), Math.min(1, 0.35 + 0.55 * br), clamp(0.4 - 0.25 * br + 0.5 * Math.max(0, br - 1), 0, 1)); glow.material.opacity = 0.28 * Math.min(br, 1.4); glow.scale.setScalar(1.1 + 0.9 * br);
      lA.el.textContent = 'I = ' + fm(i, 2) + ' A'; lV.el.textContent = 'U = ' + fm(S.go ? S.U : 0) + ' V'; lb.el.textContent = 'P = ' + fm(p, 2) + ' W · sau ' + fm(A.t, 0) + ' s tiêu thụ ' + fm(A.E, 1) + ' J'; } };
  },
});
})();
