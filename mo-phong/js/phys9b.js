/* KHTN 9 – Lí (2): điện trở, định luật Ohm, đoạn mạch nối tiếp – song song, năng lượng và công suất điện, cảm ứng điện từ, dòng điện xoay chiều, năng lượng với cuộc sống */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte, h = Lab.h;
const { tm, stick, cone, ray, dash, tabs, ball, poly, stream, basic, fm, nf, ANS, D2R } = Lab.k, UP = V(0, 1, 0);
const wm = () => Lab.mat.metal(0xb9c2d0, 0.4), wire = (g, pts) => { for (let i = 0; i < pts.length - 1; i++) stick(g, pts[i], pts[i + 1], 0.04, wm()); };
const meter = (g, ch, x, y, col) => { g.add(ball(0.42, M(col, 0.5), x, y, 0)); const s = Lab.textSprite(ch, { size: 0.5, color: '#ffffff' }); s.position.set(x, y, 0.55); g.add(s); };
const batt = (g, x, y) => { g.add(Lab.box(1.3, 0.6, 0.6, M(0x2b3350, 0.5), x, y, 0, 0.06), Lab.box(0.16, 0.3, 0.3, M(0xd9a93a, 0.4), x + 0.72, y, 0, 0.03)); const s = Lab.textSprite('+  −', { size: 0.36, color: '#ffd84a' }); s.position.set(x + 0.1, y, 0.4); g.add(s); };
const res = (g, x, y, col, w = 1.6) => g.add(Lab.box(w, 0.46, 0.46, M(col, 0.6), x, y, 0, 0.06));
const wall = root => root.add(Lab.box(20, 10, 0.1, M(0x10182f, 0.9), 0, 4.4, -1.4, 0.05));

/* ---------- Điện trở của dây dẫn ---------- */
Lab.register({
  id: 'dien-tro-day-dan', subject: 'khtn', group: 'KHTN 9 · Điện trở', icon: '🧵', title: 'Điện trở dây dẫn', desc: 'Điện trở của dây phụ thuộc chiều dài, tiết diện và vật liệu: R = ρ·l/S',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, l: 4, s: 0.5, show: false }, Y = 5.2;
    const MAT = [['Đồng', 1.7e-8, 0xc8763a], ['Nhôm', 2.8e-8, 0xc9ced6], ['Sắt', 1.0e-7, 0x7d8590], ['Constantan', 5.0e-7, 0xb9a070], ['Nichrome', 1.1e-6, 0x9aa0a8]];
    wall(root); const wmat = new T.MeshStandardMaterial({ color: 0xc8763a, roughness: 0.35, metalness: 0.7 }), w = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 24), wmat); w.rotation.z = Math.PI / 2; w.position.set(0, Y, 0); root.add(w);
    const cl = [-1, 1].map(() => { const c = Lab.box(0.3, 0.8, 0.8, M(0xd9413a, 0.5), 0, Y, 0, 0.05); root.add(c); return c; });
    root.add(Lab.box(2.6, 1.3, 0.8, M(0x2b3350, 0.5), 0, 3.0, 0, 0.1), Lab.box(2.1, 0.7, 0.1, M(0x10202a, 0.4), 0, 3.05, 0.42, 0.03)); const lead1 = new T.Group(); root.add(lead1);
    const lbR = ctx.label('', V(0, 3.05, 0.6), 'red'), lbL = ctx.label('', V(0, Y + 1.3, 0)); lbR.pri = 4; ctx.label('Ôm kế', V(-2.4, 3.0, 0));
    const R = () => MAT[S.k][1] * S.l / (S.s * 1e-6), fR = r => r < 1 ? fm(r, 3) : r < 100 ? fm(r, 2) : fm(r, 0);
    function paint() {
      const m = MAT[S.k];
      lead(hud, paint, S, MAT.map((x, k) => [x[0], () => { S.k = k; }, S.k === k ? 'on' : '']), 'Đo điện trở của một đoạn dây ' + m[0].toLowerCase(),
        'Kẹp hai đầu đoạn dây vào ôm kế để đo điện trở. Lần lượt thay đổi <b>chỉ một</b> yếu tố, giữ nguyên hai yếu tố kia. <b>Dự đoán: dây dài gấp đôi thì điện trở thay đổi thế nào? Dây to gấp đôi (tiết diện gấp đôi) thì sao? Cùng kích thước, dây làm bằng chất nào dẫn điện tốt nhất?</b>',
        `Điện trở của dây dẫn <b>tỉ lệ thuận với chiều dài l</b>, <b>tỉ lệ nghịch với tiết diện S</b> và phụ thuộc <b>vật liệu</b> làm dây: <b>R = ρ·l / S</b>, trong đó ρ là <b>điện trở suất</b> (Ω·m). Với dây ${m[0].toLowerCase()}: ρ = ${m[1].toExponential(1).replace('.', ',').replace('e-', '·10⁻').replace(/⁻(\d)/, (_, d) => '⁻' + '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])} Ω·m, l = ${S.l} m, S = ${fm(S.s)} mm² → R ≈ <b>${fR(R())} Ω</b>. Điện trở suất càng nhỏ, vật liệu dẫn điện càng tốt: đồng, nhôm dùng làm dây dẫn; nichrome, constantan dùng làm dây đốt nóng, biến trở.`, [],
        h('div', {}, hS('Chiều dài l', 1, 10, 1, S.l, v => { S.l = v; paint(); }, v => v + ' m'), hS('Tiết diện S', 0.1, 2, 0.1, S.s, v => { S.s = v; paint(); }, v => fm(v) + ' mm²')));
    }
    ctx.view([0, 4.7, 22], [0, 3.3, 0], { min: 6, max: 60 });
    ui.title(P, 'Điện trở của dây dẫn', 'KHTN 9 · Điện trở');
    ui.eq(P, 'R = ρ·l / S');
    ui.p(P, '<b>Điện trở</b> đặc trưng cho tác dụng cản trở dòng điện của vật dẫn, đơn vị ôm (Ω). Chú ý đổi 1 mm² = 10⁻⁶ m² khi tính.');
    ui.note(P, 'Hình vẽ phóng to tiết diện và thu ngắn chiều dài dây để dễ quan sát.');
    Lab.details(P, ANS, 'Dây đồng l = 4 m, S = 0,5 mm²: R = 1,7·10⁻⁸ × 4 / (0,5·10⁻⁶) ≈ 0,136 Ω.<br>Dây nichrome cùng kích thước: ≈ 8,8 Ω (lớn gấp khoảng 65 lần).<br>Gấp đôi l → R gấp đôi; gấp đôi S → R giảm một nửa.');
    paint();
    return { hudOnly: true, update() {
      const L = 1.2 + S.l * 1.25, r = 0.1 + 0.33 * Math.sqrt(S.s); w.scale.set(r, L, r); wmat.color.set(MAT[S.k][2]); cl.forEach((c, i) => c.position.x = (i ? 1 : -1) * (L / 2 + 0.1));
      const key = S.l; if (lead1.key !== key) { lead1.key = key; Lab.clearGroup(lead1); [-1, 1].forEach(s => wire(lead1, [V(s * (L / 2 + 0.1), Y - 0.4, 0), V(s * (L / 2 + 0.1), 3.0, 0), V(s * 1.3, 3.0, 0)])); }
      lbR.el.textContent = 'R = ' + fR(R()) + ' Ω'; lbL.el.textContent = MAT[S.k][0] + ' · l = ' + S.l + ' m · S = ' + fm(S.s) + ' mm²';
    } };
  },
});

/* ---------- Định luật Ohm ---------- */
Lab.register({
  id: 'dinh-luat-ohm', subject: 'khtn', group: 'KHTN 9 · Định luật Ohm', icon: '📈', title: 'Định luật Ohm', desc: 'Tăng hiệu điện thế, đo cường độ dòng điện và vẽ đồ thị I – U: I = U / R',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { R: 10, U: 6, show: false }, A = { key: '' }, G = new T.Group(), RS = [5, 10, 20], COL = [0xff7a5a, 0xffd84a, 0x6dc8ff], OX = 1.6, OY = 3.0, KU = 0.5, KI = 1.75;
    wall(root); root.add(G); const loop = [V(-8, 3, 0), V(-8, 6.4, 0), V(-2, 6.4, 0), V(-2, 3, 0), V(-8, 3, 0)]; wire(root, loop); batt(root, -5, 3); const rm = M(0xffd84a, 0.6), rb = Lab.box(1.6, 0.46, 0.46, rm, -5, 6.4, 0, 0.06); root.add(rb); meter(root, 'A', -2, 4.7, 0xd9413a); meter(root, 'V', -5, 7.55, 0x3f8fe0); wire(root, [V(-6.3, 6.4, 0), V(-6.3, 7.55, 0), V(-5.4, 7.55, 0)]); wire(root, [V(-3.7, 6.4, 0), V(-3.7, 7.55, 0), V(-4.6, 7.55, 0)]);
    const st = stream(root, poly(loop.slice().reverse()), 18, 0xffe9a0, 0.08), pt = ball(0.16, basic(0xffffff)); root.add(pt);
    const lbI = ctx.label('', V(-0.6, 4.7, 0), 'red'), lbU = ctx.label('', V(-7.2, 7.55, 0)), lbR = ctx.label('', V(-5, 5.75, 0)); lbI.pri = 4;
    stick(root, V(OX, OY, 0), V(OX + 6.5, OY, 0), 0.025, basic(0xe8ecf5)); stick(root, V(OX, OY, 0), V(OX, OY + 4.7, 0), 0.025, basic(0xe8ecf5));
    const sp = (t, x, y, c) => { const s = Lab.textSprite(t, { size: 0.36, color: c || '#cfd6ea' }); s.position.set(x, y, 0.1); root.add(s); };
    [3, 6, 9, 12].forEach(u => sp(String(u), OX + u * KU, OY - 0.35)); [0.6, 1.2, 1.8, 2.4].forEach(i => sp(fm(i), OX - 0.5, OY + i * KI)); sp('U (V)', OX + 7.0, OY + 0.05); sp('I (A)', OX + 0.1, OY + 5.0);
    function graph() { Lab.clearGroup(G); RS.forEach((r, k) => { const on = r === S.R, m = new T.MeshBasicMaterial({ color: COL[k], transparent: true, opacity: on ? 1 : 0.25 }); stick(G, V(OX, OY, 0), V(OX + 12 * KU, OY + 12 / r * KI, 0), on ? 0.04 : 0.02, m); const s = Lab.textSprite(r + ' Ω', { size: 0.36, color: '#' + COL[k].toString(16) }); s.position.set(OX + 12 * KU + 0.7, OY + 12 / r * KI, 0.1); s.material.opacity = on ? 1 : 0.4; G.add(s); }); }
    function paint() {
      const I = S.U / S.R;
      lead(hud, paint, S, RS.map(r => ['R = ' + r + ' Ω', () => { S.R = r; }, S.R === r ? 'on' : '']), 'Tăng dần hiệu điện thế giữa hai đầu điện trở R = ' + S.R + ' Ω',
        'Vôn kế đo hiệu điện thế U giữa hai đầu điện trở, ampe kế đo cường độ dòng điện I chạy qua nó. Mỗi lần đổi U, điểm trắng trên đồ thị cho một cặp giá trị (U, I). <b>Dự đoán: tăng U gấp đôi thì I thay đổi thế nào? Đồ thị I – U có dạng gì? Thay điện trở lớn hơn thì đường đồ thị dốc hơn hay thoải hơn?</b>',
        `Với một điện trở, <b>I tỉ lệ thuận với U</b>: đồ thị là đường thẳng đi qua gốc tọa độ. Thương số U / I không đổi và bằng điện trở R. Với cùng U, điện trở càng lớn thì dòng điện càng nhỏ (đường thoải hơn). <b>Định luật Ohm: I = U / R</b>: cường độ dòng điện chạy qua đoạn dây dẫn tỉ lệ thuận với hiệu điện thế giữa hai đầu dây và tỉ lệ nghịch với điện trở của dây. Ở đây I = ${fm(S.U)} / ${S.R} = <b>${fm(I, 2)} A</b>.`, [],
        hS('Hiệu điện thế U', 0, 12, 1.5, S.U, v => { S.U = v; paint(); }, v => fm(v) + ' V'));
    }
    ctx.view([0, 5.2, 22], [0, 3.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Định luật Ohm', 'KHTN 9 · Định luật Ohm');
    ui.eq(P, 'I = U / R      R = U / I');
    ui.p(P, 'Đơn vị: U đo bằng vôn (V), I đo bằng ampe (A), R đo bằng ôm (Ω). 1 Ω = 1 V / 1 A.');
    Lab.details(P, ANS, 'R = 10 Ω: U = 3 V → 0,3 A; 6 V → 0,6 A; 12 V → 1,2 A.<br>R = 5 Ω, U = 12 V → 2,4 A; R = 20 Ω, U = 12 V → 0,6 A.<br>Điện trở không phụ thuộc U và I mà phụ thuộc bản thân dây dẫn.');
    paint();
    return { hudOnly: true, update(dt) { const I = S.U / S.R, key = String(S.R); if (key !== A.key) { A.key = key; graph(); rm.color.set(COL[RS.indexOf(S.R)]); } st.step(dt * I * 0.22, I > 0); pt.position.set(OX + S.U * KU, OY + I * KI, 0.1);
      lbI.el.textContent = 'I = ' + fm(I, 2) + ' A'; lbU.el.textContent = 'U = ' + fm(S.U) + ' V'; lbR.el.textContent = 'R = ' + S.R + ' Ω'; } };
  },
});

/* ---------- Đoạn mạch nối tiếp, song song ---------- */
Lab.register({
  id: 'noi-tiep-song-song', subject: 'khtn', group: 'KHTN 9 · Đoạn mạch nối tiếp, song song', icon: '🔀', title: 'Nối tiếp, song song', desc: 'Hai điện trở mắc nối tiếp hoặc song song vào nguồn 12 V: cường độ dòng điện, hiệu điện thế và điện trở tương đương',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, R1: 10, R2: 20, show: false }, A = { key: '' }, G = new T.Group(), U = 12; let ST = [];
    wall(root); root.add(G); const l1 = ctx.label('', V(), 'red'), l2 = ctx.label('', V()), lT = ctx.label('', V(6.2, 5.0, 0), 'red'); lT.pri = 4;
    function scene() { Lab.clearGroup(G); ST = [];
      if (S.tab === 0) { const lp = [V(-7, 3, 0), V(-7, 6.6, 0), V(3, 6.6, 0), V(3, 3, 0), V(-7, 3, 0)]; wire(G, lp); batt(G, -2, 3); res(G, -4.5, 6.6, 0xff7a5a); res(G, 0.5, 6.6, 0x6dc8ff); ST = [stream(G, poly(lp.slice().reverse()), 22, 0xffe9a0, 0.08)]; l1.anchor.set(-4.5, 7.4, 0); l2.anchor.set(0.5, 7.4, 0); }
      else { const br = y => [V(-7, 3, 0), V(-7, 5.6, 0), V(-5, 5.6, 0), V(-5, y, 0), V(1, y, 0), V(1, 5.6, 0), V(3, 5.6, 0), V(3, 3, 0), V(-7, 3, 0)], a = br(6.9), b = br(4.4); wire(G, a); wire(G, b.slice(2, 7)); batt(G, -2, 3); res(G, -2, 6.9, 0xff7a5a); res(G, -2, 4.4, 0x6dc8ff); G.add(ball(0.1, basic(0xffffff), -5, 5.6, 0), ball(0.1, basic(0xffffff), 1, 5.6, 0));
        ST = [stream(G, poly(a.slice().reverse()), 16, 0xffb0a0, 0.08), stream(G, poly(b.slice().reverse()), 16, 0x9fe0ff, 0.08)]; l1.anchor.set(-2, 7.6, 0); l2.anchor.set(-2, 5.1, 0); }
    }
    const val = () => S.tab === 0 ? (() => { const Rt = S.R1 + S.R2, I = U / Rt; return { Rt, I, I1: I, I2: I, U1: I * S.R1, U2: I * S.R2 }; })() : (() => { const Rt = S.R1 * S.R2 / (S.R1 + S.R2), I1 = U / S.R1, I2 = U / S.R2; return { Rt, I: I1 + I2, I1, I2, U1: U, U2: U }; })();
    function paint() {
      const v = val();
      lead(hud, paint, S, tabs(S, ['Mắc nối tiếp', 'Mắc song song']), 'Hai điện trở mắc ' + (S.tab ? 'song song' : 'nối tiếp') + ' vào nguồn 12 V',
        S.tab === 0 ? 'Hai điện trở nối liền nhau thành một dãy, chỉ có một đường cho dòng điện. <b>Dự đoán: cường độ dòng điện qua R₁ và R₂ có bằng nhau không? Hiệu điện thế 12 V được chia cho hai điện trở thế nào? Điện trở tương đương lớn hơn hay nhỏ hơn mỗi điện trở?</b>' : 'Hai điện trở có chung hai điểm nối, dòng điện chia làm hai nhánh. <b>Dự đoán: hiệu điện thế giữa hai đầu mỗi điện trở bằng bao nhiêu? Nhánh nào có dòng điện lớn hơn? Điện trở tương đương lớn hơn hay nhỏ hơn mỗi điện trở?</b>',
        S.tab === 0 ? `<b>Đoạn mạch nối tiếp:</b> I = I₁ = I₂; U = U₁ + U₂; <b>R<sub>tđ</sub> = R₁ + R₂</b> = ${S.R1} + ${S.R2} = <b>${v.Rt} Ω</b>. Do đó I = 12 / ${v.Rt} = <b>${fm(v.I, 2)} A</b>; U₁ = I·R₁ = ${fm(v.U1)} V, U₂ = I·R₂ = ${fm(v.U2)} V. Điện trở lớn hơn nhận phần hiệu điện thế lớn hơn. Nếu một điện trở (bóng đèn) bị đứt thì cả mạch mất điện.` : `<b>Đoạn mạch song song:</b> U = U₁ = U₂ = 12 V; I = I₁ + I₂; <b>1/R<sub>tđ</sub> = 1/R₁ + 1/R₂</b> → R<sub>tđ</sub> = ${S.R1}·${S.R2} / (${S.R1} + ${S.R2}) ≈ <b>${fm(v.Rt, 2)} Ω</b>, nhỏ hơn mỗi điện trở thành phần. I₁ = 12 / ${S.R1} = ${fm(v.I1, 2)} A, I₂ = 12 / ${S.R2} = ${fm(v.I2, 2)} A, I = <b>${fm(v.I, 2)} A</b>. Nhánh có điện trở nhỏ hơn thì dòng điện lớn hơn. Các thiết bị điện trong nhà được mắc song song nên hoạt động độc lập với nhau.`, [],
        h('div', {}, hS('Điện trở R₁', 5, 30, 5, S.R1, x => { S.R1 = x; paint(); }, x => x + ' Ω'), hS('Điện trở R₂', 5, 30, 5, S.R2, x => { S.R2 = x; paint(); }, x => x + ' Ω')));
    }
    ctx.view([0, 4.7, 22], [0, 3.3, 0], { min: 6, max: 60 });
    ui.title(P, 'Đoạn mạch nối tiếp và song song', 'KHTN 9 · Đoạn mạch nối tiếp, song song');
    ui.eq(P, 'Nối tiếp: R = R₁ + R₂     Song song: 1/R = 1/R₁ + 1/R₂');
    ui.p(P, 'Các chấm sáng chuyển động càng nhanh thì cường độ dòng điện trong đoạn mạch đó càng lớn.');
    Lab.details(P, ANS, 'R₁ = 10 Ω, R₂ = 20 Ω, U = 12 V.<br>Nối tiếp: R = 30 Ω, I = 0,4 A, U₁ = 4 V, U₂ = 8 V.<br>Song song: R ≈ 6,67 Ω, I₁ = 1,2 A, I₂ = 0,6 A, I = 1,8 A.');
    paint();
    return { hudOnly: true, update(dt) { const key = String(S.tab); if (key !== A.key) { A.key = key; scene(); } const v = val(); ST.forEach((s, i) => s.step(dt * (i ? v.I2 : S.tab ? v.I1 : v.I) * 0.2));
      l1.el.textContent = 'R₁ = ' + S.R1 + ' Ω · ' + (S.tab ? 'I₁ = ' + fm(v.I1, 2) + ' A' : 'U₁ = ' + fm(v.U1) + ' V'); l2.el.textContent = 'R₂ = ' + S.R2 + ' Ω · ' + (S.tab ? 'I₂ = ' + fm(v.I2, 2) + ' A' : 'U₂ = ' + fm(v.U2) + ' V'); lT.el.innerHTML = 'R<sub>tđ</sub> = ' + fm(v.Rt, 2) + ' Ω<br>I = ' + fm(v.I, 2) + ' A'; } };
  },
});

/* ---------- Năng lượng điện, công suất điện ---------- */
Lab.register({
  id: 'cong-suat-dien', subject: 'khtn', group: 'KHTN 9 · Năng lượng điện và công suất điện', icon: '💡', title: 'Công suất điện', desc: 'Bóng đèn 220 V với công suất định mức khác nhau; đổi hiệu điện thế và tính điện năng tiêu thụ W = U·I·t',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { P: 60, U: 220, hr: 5, show: false }, PS = [25, 60, 100];
    wall(root); const gm = new T.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.3, depthWrite: false }), fmat = new T.MeshBasicMaterial({ color: 0xffb040 }), glow = ball(2.3, gm, 0, 5.6, 0), fil = Lab.box(0.5, 0.12, 0.12, fmat, 0, 5.5, 0, 0.03);
    root.add(ball(1.05, Lab.mat.glass(0.25), 0, 5.6, 0), fil, glow, Lab.cyl(0.42, 0.9, Lab.mat.metal(0xb9c2d0, 0.4), 0, 4.25, 0, 20), Lab.cyl(0.6, 0.5, M(0x2b3350, 0.5), 0, 3.6, 0, 20), Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, 3.2, 0, 0.04));
    stick(root, V(-0.12, 4.6, 0), V(-0.25, 5.5, 0), 0.02, wm()); stick(root, V(0.12, 4.6, 0), V(0.25, 5.5, 0), 0.02, wm());
    root.add(Lab.box(2.4, 1.6, 0.7, M(0xe8ecf5, 0.6), -5.4, 4.3, 0, 0.08), Lab.box(1.9, 0.6, 0.1, M(0x10202a, 0.4), -5.4, 4.55, 0.37, 0.03)); wire(root, [V(-4.2, 3.9, 0), V(-0.6, 3.6, 0)]);
    const lbP = ctx.label('', V(4.6, 6.3, 0), 'red'), lbW = ctx.label('', V(-5.4, 4.55, 0.5)), lbN = ctx.label('', V(4.6, 5.0, 0)); lbP.pri = 4; ctx.label('Công tơ điện', V(-5.4, 5.6, 0));
    const calc = () => { const R = 220 * 220 / S.P, Pw = S.U * S.U / R; return { R, Pw, I: S.U / R, kWh: Pw * S.hr * 30 / 1000 }; };
    function paint() {
      const c = calc();
      lead(hud, paint, S, PS.map(p => ['Đèn 220 V – ' + p + ' W', () => { S.P = p; }, S.P === p ? 'on' : '']), 'Bóng đèn sợi đốt ghi 220 V – ' + S.P + ' W',
        'Trên bóng đèn ghi <b>hiệu điện thế định mức 220 V</b> và <b>công suất định mức ' + S.P + ' W</b>. <b>Dự đoán: số oát cho biết điều gì? Mắc đèn vào hiệu điện thế thấp hơn 220 V thì đèn sáng thế nào? Cao hơn 220 V thì sao? Mỗi tháng đèn tiêu thụ bao nhiêu số điện?</b>',
        `<b>Công suất điện 𝒫 = U·I</b> cho biết năng lượng điện thiết bị tiêu thụ trong một giây. Khi dùng đúng 220 V, đèn hoạt động bình thường và tiêu thụ đúng <b>công suất định mức</b> ${S.P} W (I = ${S.P} / 220 ≈ ${fm(S.P / 220, 2)} A). Ở ${S.U} V, đèn tiêu thụ khoảng <b>${fm(c.Pw)} W</b>: ` + (S.U < 220 ? 'thấp hơn định mức nên <b>sáng yếu</b>.' : S.U > 220 ? 'cao hơn định mức nên sáng chói nhưng <b>mau hỏng</b>.' : 'đúng định mức.') + ` <b>Năng lượng điện W = U·I·t = 𝒫·t</b>. Mỗi ngày dùng ${S.hr} giờ, một tháng (30 ngày): ${fm(c.Pw)} W × ${S.hr * 30} h ≈ <b>${fm(c.kWh)} kWh</b> ("số điện"); 1 kWh = 3 600 000 J.`, [],
        h('div', {}, hS('Hiệu điện thế sử dụng', 110, 250, 10, S.U, v => { S.U = v; paint(); }, v => v + ' V'), hS('Thời gian dùng mỗi ngày', 1, 12, 1, S.hr, v => { S.hr = v; paint(); }, v => v + ' giờ')));
    }
    ctx.view([0, 5.6, 22], [0, 4.3, 0], { min: 6, max: 60 });
    ui.title(P, 'Năng lượng điện và công suất điện', 'KHTN 9 · Năng lượng điện và công suất điện');
    ui.eq(P, '𝒫 = U·I      W = U·I·t = 𝒫·t');
    ui.p(P, 'Số vôn và số oát ghi trên thiết bị là giá trị <b>định mức</b>: thiết bị hoạt động bình thường khi được dùng đúng hiệu điện thế định mức.');
    ui.note(P, 'Mô phỏng coi điện trở dây tóc không đổi; thực tế điện trở dây tóc tăng khi nóng lên.');
    Lab.details(P, ANS, 'Đèn 220 V – 60 W: I ≈ 0,27 A, R ≈ 807 Ω. Ở 110 V chỉ còn khoảng 15 W (bằng ¼).<br>Dùng 5 giờ/ngày trong 30 ngày: 60 W × 150 h = 9 kWh.<br>Đèn LED 9 W sáng tương đương đèn sợi đốt 60 W nên tiết kiệm điện hơn nhiều.');
    paint();
    return { hudOnly: true, update() { const c = calc(), b = clamp(c.Pw / 110); gm.opacity = 0.05 + 0.5 * b; glow.scale.setScalar(0.6 + 0.6 * b); fmat.color.setRGB(0.25 + 0.75 * clamp(b * 2.5), 0.1 + 0.8 * b, 0.05 + 0.4 * b * b);
      lbP.el.textContent = '𝒫 = ' + fm(c.Pw) + ' W · I = ' + fm(c.I, 2) + ' A'; lbW.el.textContent = fm(c.kWh) + ' kWh / tháng'; lbN.el.textContent = S.U < 220 ? 'Dưới định mức: sáng yếu' : S.U > 220 ? 'Trên định mức: mau hỏng' : 'Đúng định mức'; } };
  },
});

/* ---------- Cảm ứng điện từ ---------- */
Lab.register({
  id: 'cam-ung-dien-tu', subject: 'khtn', group: 'KHTN 9 · Cảm ứng điện từ', icon: '🧲', title: 'Cảm ứng điện từ', desc: 'Đưa nam châm lại gần hoặc ra xa cuộn dây kín: kim điện kế lệch khi số đường sức từ xuyên qua cuộn dây biến thiên',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { mode: 0, sp: 1, show: false }, A = { ph: 0, x: -5.4, i: 0 }, Y = 5.2;
    wall(root); for (let k = 0; k < 9; k++) { const t = new T.Mesh(new T.TorusGeometry(1.15, 0.07, 10, 40), Lab.mat.metal(0xc8763a, 0.4)); t.rotation.y = Math.PI / 2; t.position.set(0.4 + k * 0.28, Y, 0); root.add(t); }
    const mg = new T.Group(); mg.add(Lab.box(1.5, 0.8, 0.8, M(0xd9413a, 0.5), 0.75, 0, 0, 0.05), Lab.box(1.5, 0.8, 0.8, M(0x3f8fe0, 0.5), -0.75, 0, 0, 0.05)); [['N', 0.75], ['S', -0.75]].forEach(p => { const s = Lab.textSprite(p[0], { size: 0.5, color: '#ffffff' }); s.position.set(p[1], 0, 0.5); mg.add(s); }); root.add(mg);
    const FL = [-0.5, 0, 0.5].map(o => { const m = stick(mg, V(1.5, o, 0), V(3.6, o * 2.2, 0), 0.02, new T.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.6 })); return m; });
    root.add(Lab.box(2.6, 2.0, 0.6, M(0xe8ecf5, 0.6), 6.2, 4.4, 0, 0.1)); const nd = new T.Group(); nd.position.set(6.2, 3.8, 0.35); stick(nd, V(0, 0, 0), V(0, 1.2, 0), 0.03, basic(0xd9413a)); root.add(nd, ball(0.09, basic(0x202430), 6.2, 3.8, 0.36));
    [-1, 0, 1].forEach(k => { const s = Lab.textSprite(k ? (k < 0 ? '−' : '+') : '0', { size: 0.36, color: '#202430' }); s.position.set(6.2 + k * 0.9, 5.05 - Math.abs(k) * 0.25, 0.36); root.add(s); });
    wire(root, [V(0.4, Y - 1.15, 0), V(0.4, 3.0, 0), V(5.6, 3.0, 0), V(5.6, 3.4, 0)]); wire(root, [V(2.64, Y - 1.15, 0), V(2.64, 3.25, 0), V(6.8, 3.25, 0), V(6.8, 3.4, 0)]);
    const lb = ctx.label('', V(0, 7.6, 0), 'red'); lb.pri = 4; ctx.label('Điện kế', V(6.2, 5.9, 0)); ctx.label('Cuộn dây dẫn kín', V(1.5, 6.9, 0));
    const MODE = ['Đưa nam châm ra vào', 'Nam châm đứng yên ngoài', 'Nam châm đứng yên trong'];
    function paint() {
      lead(hud, paint, S, MODE.map((n, k) => [n, () => { S.mode = k; }, S.mode === k ? 'on' : '']), 'Nam châm và cuộn dây dẫn kín nối với điện kế',
        'Trong mạch <b>không có pin</b>. Cuộn dây được nối với một điện kế nhạy. <b>Dự đoán: khi nào kim điện kế lệch: lúc nam châm chuyển động hay lúc đứng yên? Đưa nam châm vào và kéo ra thì kim lệch cùng chiều hay ngược chiều? Chuyển động nhanh hơn thì sao?</b>',
        'Kim điện kế <b>chỉ lệch khi nam châm đang chuyển động</b> so với cuộn dây, tức là khi <b>số đường sức từ xuyên qua tiết diện cuộn dây biến thiên</b> (tăng hoặc giảm). Dòng điện xuất hiện khi đó gọi là <b>dòng điện cảm ứng</b>, hiện tượng gọi là <b>cảm ứng điện từ</b> (Faraday, 1831). Đưa vào và kéo ra cho dòng điện ngược chiều nhau; chuyển động càng nhanh, dòng điện càng lớn. Nam châm đứng yên, dù nằm trong lòng cuộn dây (từ trường mạnh), cũng <b>không</b> tạo ra dòng điện. Đây là nguyên tắc của máy phát điện.', [],
        hS('Tốc độ đưa nam châm', 0.5, 2, 0.5, S.sp, v => { S.sp = v; }, v => fm(v) + '×'));
    }
    ctx.view([0, 5.2, 22], [0, 3.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Cảm ứng điện từ', 'KHTN 9 · Cảm ứng điện từ');
    ui.p(P, 'Điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín: <b>số đường sức từ xuyên qua tiết diện của cuộn dây biến thiên</b>.');
    ui.note(P, 'Cũng có thể giữ nam châm đứng yên và di chuyển cuộn dây, hoặc đóng ngắt nam châm điện đặt cạnh cuộn dây.');
    Lab.details(P, ANS, 'Đưa vào: số đường sức tăng → kim lệch một phía. Kéo ra: số đường sức giảm → kim lệch phía ngược lại. Đứng yên: kim chỉ 0.<br>Ứng dụng: máy phát điện, đinamô xe đạp, bếp từ, sạc không dây.');
    paint();
    return { hudOnly: true, update(dt) {
      let tx, v = 0; if (S.mode === 0) { A.ph += dt * 1.6 * S.sp; tx = -3.6 + 2.0 * Math.sin(A.ph); v = Math.cos(A.ph) * S.sp; A.x = tx; } else { tx = S.mode === 1 ? -5.6 : -1.6; const d = tx - A.x; v = clamp(Math.abs(d), 0, 1) * Math.sign(d) * (Math.abs(d) > 0.02 ? 1 : 0); A.x += clamp(d, -dt * 3, dt * 3); }
      A.i = lerp(A.i, v, Math.min(1, dt * 10)); mg.position.set(A.x, Y, 0); nd.rotation.z = -A.i * 0.55; FL.forEach(m => m.material.opacity = 0.6);
      lb.el.textContent = Math.abs(A.i) < 0.06 ? 'Số đường sức qua cuộn dây không đổi → không có dòng điện' : A.i > 0 ? 'Số đường sức qua cuộn dây tăng → có dòng điện cảm ứng' : 'Số đường sức qua cuộn dây giảm → dòng điện đổi chiều';
    } };
  },
});

/* ---------- Dòng điện xoay chiều ---------- */
Lab.register({
  id: 'dong-dien-xoay-chieu', subject: 'khtn', group: 'KHTN 9 · Dòng điện xoay chiều', icon: '〰️', title: 'Dòng điện xoay chiều', desc: 'Khung dây quay trong từ trường tạo ra dòng điện luân phiên đổi chiều; các tác dụng của dòng điện xoay chiều',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, n: 1, ef: 0, show: false }, A = { th: 0 }, G0 = new T.Group(), G1 = new T.Group(), Y = 5.0, CX = -4.2;
    wall(root); root.add(G0, G1);
    G0.add(Lab.box(1.0, 3.2, 2.0, M(0xd9413a, 0.5), CX - 2.6, Y, 0, 0.06), Lab.box(1.0, 3.2, 2.0, M(0x3f8fe0, 0.5), CX + 2.6, Y, 0, 0.06)); [['N', -2.6], ['S', 2.6]].forEach(p => { const s = Lab.textSprite(p[0], { size: 0.55, color: '#ffffff' }); s.position.set(CX + p[1], Y, 1.1); G0.add(s); });
    [-0.9, 0, 0.9].forEach(o => dash(G0, V(CX - 2.0, Y + o, -0.3), V(CX + 2.0, Y + o, -0.3), 0.015, M(0xffe9a0, 0.6)));
    const coil = new T.Group(); coil.position.set(CX, Y, 0); const cm = Lab.mat.metal(0xc8763a, 0.4), cp = [V(-1.2, -1.3, 0), V(-1.2, 1.3, 0), V(1.2, 1.3, 0), V(1.2, -1.3, 0)]; for (let i = 0; i < 4; i++) stick(coil, cp[i], cp[(i + 1) % 4], 0.07, cm); stick(coil, V(0, -1.3, 0), V(0, -2.3, 0), 0.05, wm()); G0.add(coil);
    const leds = [0xff5a4a, 0x4aff7a].map((c, i) => { const m = new T.MeshBasicMaterial({ color: c }), b = ball(0.34, m, 3.0 + i * 1.6, 7.1, 0); G0.add(b); return { m, c: new T.Color(c) }; });
    const OX = 1.2, OY = 4.6; stick(G0, V(OX, OY, 0), V(OX + 7, OY, 0), 0.02, basic(0xe8ecf5)); stick(G0, V(OX, OY - 1.5, 0), V(OX, OY + 1.5, 0), 0.02, basic(0xe8ecf5)); const dots = Array.from({ length: 70 }, (_, k) => { const b = ball(0.055, basic(0xffd84a), OX + k * 0.1, OY, 0); G0.add(b); return b; }), cur = ball(0.13, basic(0xffffff), OX + 6.9, OY, 0.05); G0.add(cur);
    [['i', OX - 0.3, OY + 1.5], ['t', OX + 7.3, OY]].forEach(p => { const s = Lab.textSprite(p[0], { size: 0.4 }); s.position.set(p[1], p[2], 0); G0.add(s); });
    /* thẻ tác dụng */
    const EF = [['Tác dụng nhiệt', 'Dòng điện xoay chiều chạy qua dây đốt làm dây <b>nóng lên</b>: bàn là, nồi cơm điện, ấm siêu tốc, bếp điện.'], ['Tác dụng phát sáng', 'Dòng điện xoay chiều làm <b>đèn phát sáng</b>: đèn LED, đèn ống, bút thử điện. Vì dòng điện đổi chiều 100 lần mỗi giây (tần số 50 Hz) nên mắt không kịp thấy đèn nhấp nháy.'], ['Tác dụng từ', 'Dòng điện xoay chiều qua nam châm điện vẫn <b>hút được sắt thép</b>; hai cực từ đổi chỗ liên tục nên một kim nam châm đặt gần sẽ rung. Ứng dụng: chuông điện, rơ-le, quạt điện, máy biến áp.'], ['Tác dụng sinh lí', 'Dòng điện xoay chiều đi qua cơ thể gây <b>co giật, tê liệt, có thể chết người</b>. Điện lưới 220 V rất nguy hiểm: không chạm vào dây hở, ổ cắm; ngắt nguồn trước khi sửa chữa.']];
    const hm = new T.MeshBasicMaterial({ color: 0xff5a2a }), EG = EF.map(() => { const g = new T.Group(); G1.add(g); return g; });
    EG[0].add(Lab.box(4.2, 0.5, 2.2, M(0xe8ecf5, 0.5), 0, 4.3, 0, 0.2), Lab.box(3.8, 0.12, 1.9, hm, 0, 3.98, 0, 0.05), Lab.box(2.6, 0.9, 1.0, M(0x3f8fe0, 0.5), 0.2, 5.0, 0, 0.3));
    const lm = new T.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.4, depthWrite: false }); EG[1].add(ball(0.9, M(0xfff6d0, 0.3), 0, 5.4, 0), ball(2.0, lm, 0, 5.4, 0), Lab.cyl(0.4, 0.9, wm(), 0, 4.2, 0, 16));
    EG[2].add(Lab.cyl(0.4, 3.0, M(0x7d8590, 0.5), -1.5, 4.8, 0, 16)); for (let k = 0; k < 8; k++) { const t = new T.Mesh(new T.TorusGeometry(0.5, 0.06, 8, 30), Lab.mat.metal(0xc8763a, 0.4)); t.rotation.x = Math.PI / 2; t.position.set(-1.5, 3.9 + k * 0.26, 0); EG[2].add(t); } const nail = Lab.box(1.6, 0.2, 0.2, M(0xb9c2d0, 0.4), 1.0, 6.5, 0, 0.03); EG[2].add(nail);
    const wsp = Lab.textSprite('⚠ 220 V', { size: 1.6, color: '#ffd84a' }); wsp.position.set(0, 5.2, 0); EG[3].add(wsp);
    const lb = ctx.label('', V(0, 7.75, 0), 'red'); lb.pri = 4;
    function paint() {
      const tb = tabs(S, ['Tạo dòng điện xoay chiều', 'Tác dụng của dòng điện xoay chiều']);
      if (S.tab === 0) lead(hud, paint, S, tb, 'Quay khung dây trong từ trường của nam châm',
        'Khung dây kín quay giữa hai cực nam châm; hai đầu khung nối với <b>hai đèn LED mắc song song, ngược chiều nhau</b> (mỗi đèn chỉ cho dòng điện đi qua theo một chiều). Đồ thị ghi lại cường độ dòng điện theo thời gian. <b>Dự đoán: hai đèn sáng cùng lúc hay luân phiên? Vì sao? Quay khung nhanh hơn thì dòng điện thay đổi thế nào?</b>',
        'Khi khung quay, số đường sức từ xuyên qua khung <b>luân phiên tăng rồi giảm</b>, nên dòng điện cảm ứng trong khung <b>luân phiên đổi chiều</b>: hai đèn LED thay nhau sáng. Dòng điện như vậy gọi là <b>dòng điện xoay chiều (AC)</b>. Quay nhanh hơn thì dòng điện đổi chiều nhanh hơn (tần số lớn hơn) và mạnh hơn. Máy phát điện xoay chiều trong nhà máy điện hoạt động theo nguyên tắc này (cho nam châm quay hoặc cho cuộn dây quay). Điện lưới Việt Nam có tần số 50 Hz.', [],
        hS('Tốc độ quay', 0.5, 2, 0.25, S.n, v => { S.n = v; }, v => fm(v, 2) + ' vòng/s'));
      else lead(hud, paint, S, tb.concat(['|'], EF.map((e, k) => [e[0].replace('Tác dụng ', ''), () => { S.ef = k; S.show = false; }, S.ef === k ? 'on' : ''])), EF[S.ef][0] + ' của dòng điện xoay chiều',
        '<b>Dự đoán: dòng điện xoay chiều có gây ra ' + EF[S.ef][0].toLowerCase() + ' giống dòng điện một chiều không? Nêu ví dụ thiết bị trong gia đình.</b>', EF[S.ef][1] + ' Dòng điện xoay chiều có đủ các tác dụng: <b>nhiệt, phát sáng, từ, sinh lí</b>.', []);
    }
    ctx.view([0, 5.2, 22], [0, 3.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Dòng điện xoay chiều', 'KHTN 9 · Dòng điện xoay chiều');
    ui.p(P, '<b>Dòng điện xoay chiều</b> là dòng điện luân phiên đổi chiều. Cách tạo ra: cho cuộn dây dẫn kín quay trong từ trường của nam châm, hoặc cho nam châm quay trước cuộn dây.');
    ui.note(P, 'Pin, ắc quy cho dòng điện một chiều (DC); ổ điện trong nhà cho dòng điện xoay chiều (AC).');
    Lab.details(P, ANS, 'Hai đèn LED sáng luân phiên vì dòng điện đổi chiều liên tục.<br>Tác dụng nhiệt: bàn là, ấm điện. Phát sáng: đèn LED, bút thử điện. Từ: chuông điện, quạt, máy biến áp. Sinh lí: điện giật, cần tuân thủ an toàn điện.');
    paint();
    return { hudOnly: true, update(dt, time) {
      G0.visible = S.tab === 0; G1.visible = S.tab === 1; EG.forEach((g, k) => g.visible = k === S.ef);
      if (S.tab === 0) { const w = 2 * Math.PI * S.n * 0.5, amp = clamp(S.n / 2, 0.25, 1); A.th += dt * w; coil.rotation.y = A.th; const i = amp * Math.cos(A.th); leds.forEach((l, k) => { const on = clamp((k ? -i : i) * 1.6); l.m.color.copy(l.c).multiplyScalar(0.12 + 0.88 * on); });
        dots.forEach((d, k) => d.position.y = OY + 1.3 * amp * Math.cos(A.th - (69 - k) * 0.1 * w * 0.5)); cur.position.y = OY + 1.3 * i; lb.el.textContent = Math.abs(i) < 0.12 ? 'Dòng điện đổi chiều' : i > 0 ? 'Dòng điện chạy theo chiều thứ nhất: đèn đỏ sáng' : 'Dòng điện chạy theo chiều ngược lại: đèn xanh sáng'; }
      else { const s = Math.sin(time * 6); hm.color.setRGB(1, 0.3 + 0.15 * s, 0.1); lm.opacity = 0.35 + 0.08 * s; nail.position.set(-0.2 + 0.03 * Math.sin(time * 40), 4.8, 0); lb.el.textContent = EF[S.ef][0]; }
    } };
  },
});

/* ---------- Năng lượng với cuộc sống ---------- */
Lab.register({
  id: 'nang-luong-cuoc-song', subject: 'khtn', group: 'KHTN 9 · Năng lượng với cuộc sống', icon: '☀️', title: 'Vòng năng lượng', desc: 'Năng lượng Mặt Trời và vòng năng lượng trên Trái Đất; năng lượng hóa thạch và năng lượng tái tạo',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, show: false }, B = 2.6;
    root.add(Lab.box(22, 10, 0.1, M(0x16264a, 0.9), 0, 4.6, -2.4, 0.05), Lab.box(14, 0.5, 5, M(0x4f8f4a, 0.8), 2.5, B - 0.25, 0, 0.04), Lab.box(6.4, 0.42, 5, tm(0x3f8fe0, 0.8), -7.4, B - 0.3, 0, 0.04), ball(0.9, basic(0xffd84a), -7.6, 7.3, -1));
    [[-1.4, 7.1, 0.7], [-0.6, 7.3, 0.85], [0.3, 7.1, 0.7]].forEach(c => root.add(ball(c[2], M(0xf2f4fa, 0.9), c[0], c[1], -0.6)));
    const mt = new T.Mesh(new T.ConeGeometry(2.1, 3.0, 6), M(0x7d8590, 0.9)); mt.position.set(2.2, B + 1.5, -0.8); root.add(mt, Lab.box(0.5, 1.3, 2.0, M(0xc9ced6, 0.7), 4.0, B + 0.65, 0.4, 0.04));
    root.add(Lab.box(1.8, 1.2, 1.4, M(0xa8846a, 0.8), -2.6, B + 0.6, 0, 0.05), Lab.cyl(0.25, 2.2, M(0x8f98a8, 0.7), -2.0, B + 1.7, 0, 12), ball(0.42, M(0x202430, 0.9), -3.9, B + 0.25, 0.6, 1.4, 0.7, 1), Lab.cyl(0.12, 1.0, M(0x7a5a3a, 0.8), -0.4, B + 0.5, 0.8, 8), ball(0.6, M(0x3f9f4a, 0.8), -0.4, B + 1.4, 0.8));
    root.add(Lab.cyl(0.09, 2.8, M(0xe8ecf5, 0.5), 6.0, B + 1.4, 0, 10)); const rot = new T.Group(); rot.position.set(6.0, B + 2.8, 0.2); for (let k = 0; k < 3; k++) { const b = Lab.box(0.16, 1.3, 0.05, M(0xffffff, 0.5), 0, 0.65, 0, 0.02), g = new T.Group(); g.add(b); g.rotation.z = k * 2.094; rot.add(g); } root.add(rot);
    const pan = Lab.box(1.7, 0.08, 1.2, M(0x1f3a8a, 0.3), 8.2, B + 0.6, 0.6, 0.02); pan.rotation.z = 0.5; root.add(pan, Lab.cyl(0.05, 0.6, M(0x8f98a8, 0.5), 8.2, B + 0.3, 0.6, 6));
    const mk = (pts, n, col, r) => stream(root, pts, n, col, r), ST = [
      [mk([V(-7.2, 6.6, 0), V(-7.2, 3.0, 0)], 5, 0xffd84a, 0.07), mk([V(-6.6, 6.7, 0), V(-0.4, 4.6, 0.8)], 6, 0xffd84a, 0.07), mk([V(-6.2, 2.9, 0), V(-4.4, 5.2, 0), V(-1.6, 6.6, 0)], 8, 0xcfe8ff, 0.08), mk([V(0.2, 6.5, 0), V(1.4, 5.6, 0), V(2.0, 5.0, 0.4)], 6, 0x6dc8ff, 0.07), mk([V(2.6, 4.6, 0.9), V(3.6, 3.2, 1.2), V(1.0, 2.75, 1.8), V(-4.0, 2.75, 1.8)], 10, 0x6dc8ff, 0.08)],
      [mk([V(-3.9, 3.0, 0.6), V(-3.2, 3.6, 0.3), V(-2.6, 3.4, 0)], 4, 0x202430, 0.1), mk([V(-2.0, 5.0, 0), V(-2.3, 6.2, 0), V(-1.6, 7.6, 0)], 8, 0x9aa0a8, 0.13)],
      [mk([V(-6.6, 6.9, 0), V(8.0, 3.5, 0.6)], 9, 0xffd84a, 0.07), mk([V(3.4, 4.3, 0.4), V(4.4, 3.4, 0.6), V(4.8, 2.8, 1.2)], 6, 0x6dc8ff, 0.08), mk([V(3.2, 5.6, 0.4), V(5.2, 5.5, 0.3), V(7.4, 5.4, 0.2)], 7, 0xe8f4ff, 0.05)]];
    const lb = ctx.label('', V(1.5, 8.0, 0), 'red'); lb.pri = 4;
    const TX = [['Vòng năng lượng trên Trái Đất', 'Mặt Trời chiếu xuống biển, đất liền và cây xanh. <b>Dự đoán: năng lượng của gió, của dòng nước chảy trên sông, của thức ăn ta ăn hằng ngày có nguồn gốc từ đâu?</b>', 'Hầu hết năng lượng trên Trái Đất bắt nguồn từ <b>năng lượng Mặt Trời</b>. Mặt Trời làm nước bốc hơi → mây → mưa → sông suối chảy về biển (<b>vòng tuần hoàn của nước</b>, nguồn của thủy điện); sưởi nóng không đều mặt đất tạo ra <b>gió</b>; cây xanh quang hợp tích lũy năng lượng trong chất hữu cơ, truyền qua <b>chuỗi thức ăn</b>; xác sinh vật bị vùi lấp hàng triệu năm thành than đá, dầu mỏ. Năng lượng chuyển từ dạng này sang dạng khác thành một vòng năng lượng.', 'Năng lượng Mặt Trời → nước bốc hơi, mưa, sông chảy; cây quang hợp'],
      ['Năng lượng hóa thạch', 'Nhà máy nhiệt điện đốt than để phát điện. <b>Dự đoán: than đá, dầu mỏ, khí thiên nhiên có ưu điểm gì mà được dùng nhiều? Dùng mãi có hết không? Ống khói thải ra gì?</b>', '<b>Năng lượng hóa thạch</b> (than, dầu mỏ, khí thiên nhiên) hình thành từ xác sinh vật qua hàng trăm triệu năm. <b>Ưu điểm:</b> năng lượng lớn, dễ vận chuyển, dự trữ, công nghệ sẵn có. <b>Nhược điểm:</b> trữ lượng có hạn (không tái tạo), khai thác ngày càng khó và đắt (giá nhiên liệu phụ thuộc vào chi phí khai thác, vận chuyển, chế biến nó); khi đốt thải <b>CO₂</b> gây hiệu ứng nhà kính, cùng bụi, SO₂, NOₓ gây ô nhiễm, mưa acid. Vì vậy cần sử dụng tiết kiệm và chuyển dần sang năng lượng tái tạo.', 'Đốt than → điện năng + khí CO₂, bụi'],
      ['Năng lượng tái tạo', 'Pin mặt trời, tua bin gió và đập thủy điện đang hoạt động. <b>Dự đoán: các nguồn năng lượng này có ưu điểm gì so với than, dầu? Chúng có nhược điểm gì?</b>', '<b>Năng lượng tái tạo</b> đến từ các nguồn được bổ sung liên tục: Mặt Trời, gió, nước (thủy điện), sóng biển, thủy triều, sinh khối, địa nhiệt. <b>Ưu điểm:</b> gần như vô hạn, ít phát thải khí nhà kính. <b>Nhược điểm:</b> phụ thuộc thời tiết và địa hình (đêm không có nắng, lúc lặng gió), cần diện tích lớn, chi phí đầu tư ban đầu cao; thủy điện lớn làm thay đổi dòng chảy và hệ sinh thái. Biện pháp sử dụng hiệu quả: tắt thiết bị khi không dùng, chọn thiết bị tiết kiệm điện, dùng phương tiện công cộng.', 'Mặt Trời, gió, nước: được bổ sung liên tục']];
    function paint() { const t = TX[S.tab]; lead(hud, paint, S, tabs(S, ['Vòng năng lượng', 'Hóa thạch', 'Tái tạo']), t[0], t[1], t[2], []); }
    ctx.view([0, 5.6, 23], [0, 4.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Năng lượng với cuộc sống', 'KHTN 9 · Năng lượng với cuộc sống');
    ui.p(P, 'Ba thẻ: vòng năng lượng trên Trái Đất, năng lượng hóa thạch, năng lượng tái tạo. Mỗi thẻ làm nổi bật các dòng năng lượng tương ứng trên cùng một cảnh.');
    Lab.details(P, ANS, 'Gió, thủy điện, thức ăn, than đá đều có nguồn gốc từ năng lượng Mặt Trời.<br>Việt Nam có tiềm năng lớn về điện mặt trời (Nam Trung Bộ), điện gió (ven biển), thủy điện (Tây Bắc, Tây Nguyên).');
    paint();
    return { hudOnly: true, update(dt) { ST.forEach((l, k) => l.forEach(s => s.step(dt * 0.25, k === S.tab))); rot.rotation.z -= dt * (S.tab === 2 ? 2.4 : 0.5); lb.el.textContent = TX[S.tab][3]; } };
  },
});
})();
