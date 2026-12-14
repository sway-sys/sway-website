/* Vật lí 10 – Động học và động lực học: độ dịch chuyển, tổng hợp vận tốc, chuyển động thẳng biến đổi đều, rơi tự do,
   chuyển động ném, ba định luật Newton, lực ma sát, tổng hợp và phân tích lực, moment lực */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { tm, tabs, ball, basic, fm, ANS, D2R } = Lab.k, { wall, txt } = Lab.kb;
const UP = V(0, 1, 0), G = 9.8, SUB = 'ly', GR = 'Vật lí 10 · ';
/* mũi tên vectơ đổi được chiều dài: o.put(gốc, ngọn) */
const arrow = (g, col, r = 0.07, head = true) => { const m = basic(col), s = new T.Mesh(new T.CylinderGeometry(r, r, 1, 8), m), c = new T.Mesh(new T.ConeGeometry(r * 2.8, r * 7, 12), m), o = new T.Group(), d = V(); o.add(s); if (head) o.add(c); g.add(o);
  o.put = (a, b) => { d.copy(b).sub(a); const L = d.length(); o.visible = L > 0.06; if (!o.visible) return; d.divideScalar(L); const hl = head ? Math.min(r * 7, L * 0.6) : 0; s.scale.y = Math.max(L - hl, 0.001); s.position.copy(a).addScaledVector(d, (L - hl) / 2); s.quaternion.setFromUnitVectors(UP, d); c.scale.setScalar(hl / (r * 7) || 1); c.position.copy(b).addScaledVector(d, -hl / 2); c.quaternion.copy(s.quaternion); };
  return o; };
const line = (g, col, r = 0.03) => arrow(g, col, r, false);
/* đồ thị nhỏ trong khung dưới */
const graph = (w = 220, hgt = 84) => { const c = h('canvas', { width: w * 2, height: hgt * 2, style: `width:${w}px;height:${hgt}px;background:#f3f5fb;border-radius:8px;flex:none` }), x = c.getContext('2d');
  return { el: c, draw(ser, xm, y0, y1, xl, yl) { const W = w * 2, H = hgt * 2, L = 44, R = 12, Tp = 12, Bt = 30, px = v => L + (W - L - R) * v / xm, py = v => H - Bt - (H - Bt - Tp) * (v - y0) / (y1 - y0);
    x.clearRect(0, 0, W, H); x.strokeStyle = '#8a93ad'; x.lineWidth = 2; x.beginPath(); x.moveTo(L, Tp); x.lineTo(L, H - Bt); x.moveTo(L, py(0)); x.lineTo(W - R, py(0)); x.stroke();
    x.fillStyle = '#2f4a94'; x.font = '600 19px sans-serif'; x.fillText(yl, L + 8, Tp + 16); x.fillText(String(y1).replace('.', ','), 4, Tp + 16); x.fillText('0', L - 16, py(0) + 7); x.fillText(xl, W - R - x.measureText(xl).width, H - 7);
    ser.forEach(s => { x.strokeStyle = x.fillStyle = s.col; x.lineWidth = 4; if (s.dots) s.pts.forEach(p => { x.beginPath(); x.arc(px(p[0]), py(p[1]), 7, 0, 7); x.fill(); });
      if (s.dots !== 1 && s.pts.length > 1) { x.beginPath(); s.pts.forEach((p, i) => i ? x.lineTo(px(p[0]), py(p[1])) : x.moveTo(px(p[0]), py(p[1]))); x.stroke(); } }); } }; };
const side = (kids, gr) => h('div', { style: 'display:flex;gap:14px;align-items:center' }, h('div', { style: 'flex:1;min-width:0' }, ...kids), gr.el);
const dots = (g, n, col, r = 0.07) => Array.from({ length: n }, () => { const m = ball(r, basic(col)); m.visible = false; g.add(m); return m; });
const table = (g, y, w = 18) => g.add(Lab.box(w, 0.3, 5, M(0x39456b, 0.8), 0, y - 0.15, 0, 0.04));
const cart = (col, w = 1.6, hh = 0.55) => { const g = new T.Group(); g.add(Lab.box(w, hh, 0.9, M(col, 0.45), 0, 0.22 + hh / 2, 0, 0.08)); [[-w * 0.3, 0.46], [w * 0.3, 0.46], [-w * 0.3, -0.46], [w * 0.3, -0.46]].forEach(p => { const k = Lab.cyl(0.2, 0.1, M(0x1a1d26, 0.6), p[0], 0.2, p[1], 14); k.rotation.x = Math.PI / 2; g.add(k); }); return g; };
const noSh = g => g.traverse(o => { o.castShadow = false; });
Lab.k10 = { arrow, line, graph, side, dots, table, cart, noSh, G, SUB, GR };

/* ---------- Độ dịch chuyển và quãng đường ---------- */
Lab.register({
  id: 'do-dich-chuyen', subject: SUB, group: GR + 'Độ dịch chuyển và vận tốc', icon: '🧭', title: 'Độ dịch chuyển', desc: 'Một người đi theo ba lộ trình: so sánh quãng đường đã đi với độ dịch chuyển (mũi tên từ vị trí đầu đến vị trí cuối)',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 1, go: false, show: false }, A = { s: 0 }, U = 1.15, O = V(-3.4, 4.0, 0);
    wall(root);
    const RT = [[[0, 0], [6, 0]], [[0, 0], [4, 0], [4, 3]], [[0, 0], [5, 0], [0, 0]]], NM = ['Đi thẳng một chiều', 'Rẽ vuông góc', 'Đi rồi quay về'];
    const W = (p, z = 0) => V(O.x + p[0] * U, O.y + p[1] * U, z), gm = tm(0xffffff, 0.16);
    for (let i = 0; i <= 6; i++) root.add(Lab.box(0.03, 3 * U, 0.03, gm, O.x + i * U, O.y + 1.5 * U, -0.2, 0.01));
    for (let j = 0; j <= 3; j++) root.add(Lab.box(6 * U, 0.03, 0.03, gm, O.x + 3 * U, O.y + j * U, -0.2, 0.01));
    const me = ball(0.22, basic(0xffd84a)), tr = dots(root, 80, 0xffffff, 0.06), ar = arrow(root, 0xff5a4a, 0.085); root.add(me, ball(0.14, basic(0x6fd0ff), O.x, O.y, 0)); noSh(root);
    ctx.label('A (vị trí đầu)', W([0, -0.45])); const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const len = r => r.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - r[i][0], p[1] - r[i][1]), 0);
    const at = (r, s) => { for (let i = 0; i < r.length - 1; i++) { const a = r[i], b = r[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (s <= L) return [a[0] + (b[0] - a[0]) * s / L, a[1] + (b[1] - a[1]) * s / L]; s -= L; } return r[r.length - 1]; };
    const Q = ['Người đi thẳng 600 m về phía đông rồi dừng lại. <b>Dự đoán: quãng đường và độ dịch chuyển có bằng nhau không?</b>', 'Người đi 400 m về phía đông rồi rẽ 300 m về phía bắc. <b>Dự đoán: quãng đường đã đi là bao nhiêu? Vị trí cuối cách vị trí đầu bao nhiêu mét, theo hướng nào?</b>', 'Người đi 500 m về phía đông rồi quay lại đúng chỗ xuất phát. <b>Dự đoán: quãng đường và độ dịch chuyển bằng bao nhiêu?</b>'];
    const C = ['Đi thẳng, không đổi chiều: độ lớn độ dịch chuyển <b>bằng</b> quãng đường, d = s = 600 m.', 'Quãng đường s = 400 + 300 = <b>700 m</b>. Độ dịch chuyển là mũi tên nối vị trí đầu với vị trí cuối: d = √(400² + 300²) = <b>500 m</b>, hướng đông – bắc.', 'Quãng đường s = <b>1000 m</b> nhưng vị trí cuối trùng vị trí đầu nên độ dịch chuyển <b>d = 0</b>.'];
    function paint() { lead(hud, paint, S, tabs(S, NM, () => { S.go = false; A.s = 0; }), 'Quãng đường và độ dịch chuyển', 'Mỗi ô vuông có cạnh 100 m. Đường chấm trắng là đường đã đi, mũi tên đỏ là độ dịch chuyển. ' + Q[S.tab],
      C[S.tab] + ' <b>Độ dịch chuyển</b> là đại lượng vectơ, cho biết vật đổi vị trí bao xa và theo hướng nào; <b>quãng đường</b> là đại lượng vô hướng, không âm. Luôn có d ≤ s.', [[S.go ? '↺ Về vị trí đầu' : '▶ Cho người đi', () => { S.go = !S.go; A.s = 0; }, 'pri']]); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Độ dịch chuyển và quãng đường', GR + 'Độ dịch chuyển và vận tốc');
    ui.p(P, 'Để biết vật ở đâu sau khi chuyển động, biết quãng đường là chưa đủ: cần biết cả <b>hướng</b>. Vì thế vật lí dùng độ dịch chuyển.');
    ui.eq(P, 'Tốc độ trung bình = s / t    Vận tốc trung bình = d / t');
    ui.note(P, 'Vận tốc là đại lượng vectơ, cùng hướng với độ dịch chuyển; tốc độ chỉ cho biết nhanh hay chậm.');
    Lab.details(P, ANS, 'Đi thẳng: d = s = 600 m.<br>Rẽ vuông góc: s = 700 m, d = 500 m.<br>Đi rồi quay về: s = 1000 m, d = 0 nên vận tốc trung bình bằng 0 dù tốc độ trung bình khác 0.');
    paint();
    return { hudOnly: true, update(dt) { const r = RT[S.tab], L = len(r); if (S.go) A.s = Math.min(L, A.s + dt * 1.5); const p = at(r, A.s);
      me.position.copy(W(p, 0.1)); tr.forEach((m, i) => { const s = i * 0.14; m.visible = s <= A.s; if (m.visible) m.position.copy(W(at(r, s))); }); ar.put(W(r[0], 0.2), W(p, 0.2));
      lb.el.textContent = 'Quãng đường s = ' + Math.round(A.s * 100) + ' m · Độ dịch chuyển d = ' + Math.round(Math.hypot(p[0], p[1]) * 100) + ' m'; } };
  },
});

/* ---------- Tổng hợp vận tốc ---------- */
Lab.register({
  id: 'tong-hop-van-toc', subject: SUB, group: GR + 'Độ dịch chuyển và vận tốc', icon: '🚤', title: 'Tổng hợp vận tốc', desc: 'Thuyền qua sông khi nước chảy: vận tốc của thuyền so với bờ là tổng vectơ của hai vận tốc',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, vt: 4, vn: 2, go: false, show: false }, A = { t: 0 }, K = 0.04, Y0 = 4.0, Y1 = 8.0, SC = 0.42;
    wall(root); root.add(Lab.box(17, Y1 - Y0, 0.1, M(0x2d6fb5, 0.5), 0, (Y0 + Y1) / 2, -1.3, 0.02), Lab.box(17, 0.45, 0.4, M(0x4a8f4a, 0.9), 0, Y0 - 0.22, -1.1, 0.05), Lab.box(17, 0.45, 0.4, M(0x4a8f4a, 0.9), 0, Y1 + 0.22, -1.1, 0.05));
    const boat = new T.Group(), hull = (L, W, d, mat, z) => { const s = new T.Shape(); s.moveTo(-L / 2, -W / 2); s.lineTo(L * 0.1, -W / 2); s.quadraticCurveTo(L * 0.38, -W * 0.42, L / 2, 0); s.quadraticCurveTo(L * 0.38, W * 0.42, L * 0.1, W / 2); s.lineTo(-L / 2, W / 2); s.closePath(); const m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), mat); m.position.z = z; return m; };
    /* thuyền nhìn từ trên xuống: mũi nhọn hướng +x, thân gỗ, lòng thuyền, ghế ngang, máy ở đuôi */
    boat.add(hull(1.7, 0.62, 0.22, M(0xb5651d, 0.6), 0), hull(1.42, 0.42, 0.06, M(0xf0d9a8, 0.7), 0.2), Lab.box(0.1, 0.4, 0.07, M(0x8a4b17, 0.6), -0.2, 0, 0.29, 0.02), Lab.box(0.1, 0.36, 0.07, M(0x8a4b17, 0.6), 0.22, 0, 0.29, 0.02), Lab.box(0.22, 0.2, 0.16, M(0x2b3140, 0.5), -0.92, 0, 0.14, 0.04)); root.add(boat);
    const flow = dots(root, 18, 0x9fd6ff, 0.06), tr = dots(root, 40, 0xffffff, 0.05), a12 = arrow(root, 0xffffff), a23 = arrow(root, 0x6fd0ff), a13 = arrow(root, 0xff5a4a, 0.085); noSh(root);
    const lb = ctx.label('', V(0, 9.35, 0), 'red'); lb.pri = 4;
    const NM = ['Mũi thuyền vuông góc với bờ', 'Xuôi dòng', 'Ngược dòng'];
    const Q = ['Thuyền luôn hướng mũi vuông góc với bờ, sông rộng 100 m. <b>Dự đoán: thuyền có cập bờ ở điểm đối diện không? Nước chảy nhanh hơn thì thời gian qua sông có đổi không?</b>', 'Thuyền chạy xuôi dòng. <b>Dự đoán: người đứng trên bờ thấy thuyền chạy với vận tốc bao nhiêu?</b>', 'Thuyền chạy ngược dòng. <b>Dự đoán: vận tốc của thuyền so với bờ bằng bao nhiêu? Khi nào thuyền bị trôi lùi?</b>'];
    function paint() { const { vt, vn } = S, v = Math.hypot(vt, vn);
      const C = [`Thuyền bị nước đẩy trôi xuôi nên đi theo <b>đường chéo</b>: v = √(${vt}² + ${vn}²) ≈ <b>${fm(v)} m/s</b>. Thời gian qua sông chỉ phụ thuộc thành phần vuông góc với bờ: t = 100 / ${vt} = <b>${fm(100 / vt)} s</b>, không đổi khi nước chảy nhanh hơn; nhưng thuyền trôi xuôi một đoạn ${vn} × ${fm(100 / vt)} = <b>${fm(vn * 100 / vt, 0)} m</b>.`,
        `Hai vận tốc cùng chiều nên cộng độ lớn: v = ${vt} + ${vn} = <b>${vt + vn} m/s</b>.`, `Hai vận tốc ngược chiều nên trừ độ lớn: v = ${vt} − ${vn} = <b>${vt - vn} m/s</b>` + (vt > vn ? '.' : vt === vn ? ': thuyền đứng yên so với bờ.' : ': thuyền bị trôi lùi.')];
      lead(hud, paint, S, tabs(S, NM, () => { S.go = false; A.t = 0; }), 'v₁₃ = v₁₂ + v₂₃ (cộng vectơ)', 'Mũi tên trắng: vận tốc của thuyền so với nước (v₁₂). Mũi tên xanh: vận tốc của nước so với bờ (v₂₃). Mũi tên đỏ: vận tốc của thuyền so với bờ (v₁₃). ' + Q[S.tab],
        C[S.tab] + ' <b>Vận tốc tuyệt đối bằng tổng vectơ của vận tốc tương đối và vận tốc kéo theo.</b>', [[S.go ? '↺ Về bến' : '▶ Cho thuyền chạy', () => { S.go = !S.go; A.t = 0; }, 'pri']],
        h('div', {}, hS('Vận tốc thuyền so với nước', 2, 5, 1, vt, x => { S.vt = x; A.t = 0; paint(); }, x => x + ' m/s'), hS('Vận tốc nước chảy', 0, 3, 1, vn, x => { S.vn = x; A.t = 0; paint(); }, x => x + ' m/s'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Tổng hợp vận tốc', GR + 'Độ dịch chuyển và vận tốc');
    ui.p(P, 'Cùng một chuyển động nhưng quan sát từ các vật mốc khác nhau thì vận tốc khác nhau. Kí hiệu: 1 là thuyền, 2 là nước, 3 là bờ.');
    ui.eq(P, 'v₁₃ = v₁₂ + v₂₃');
    ui.note(P, 'Hình nhìn từ trên xuống. Thời gian đã được tua nhanh.');
    Lab.details(P, ANS, 'v₁₂ = 4 m/s, v₂₃ = 2 m/s, vuông góc: v₁₃ ≈ 4,5 m/s, qua sông mất 25 s, trôi xuôi 50 m.<br>Xuôi dòng: 6 m/s. Ngược dòng: 2 m/s.<br>Muốn cập bờ đúng điểm đối diện phải hướng mũi thuyền chếch ngược dòng.');
    paint();
    return { hudOnly: true, update(dt, time) { const { vt, vn, tab } = S, Tc = 100 / vt; if (S.go) A.t += dt * 7; let x, y, v12, v23 = V(vn, 0, 0);
      if (tab === 0) { const t = Math.min(A.t, Tc); x = -5.5 + vn * t * K; y = Y0 + 0.25 + (Y1 - Y0 - 0.5) * t / Tc; v12 = V(0, vt, 0); tr.forEach((m, i) => { const ti = i / 39 * Tc; m.visible = ti <= t; m.position.set(-5.5 + vn * ti * K, Y0 + 0.25 + (Y1 - Y0 - 0.5) * ti / Tc, 0); }); }
      else { const sg = tab === 1 ? 1 : -1; x = clamp(-sg * 5.5 + (sg * vt + vn) * A.t * K, -7.2, 7.2); y = (Y0 + Y1) / 2; v12 = V(sg * vt, 0, 0); tr.forEach(m => m.visible = false); }
      boat.position.set(x, y, 0); boat.rotation.z = tab === 0 ? Math.PI / 2 : tab === 2 ? Math.PI : 0; const p = V(x, y, 0.3), off = tab ? 0.5 : 0;
      a12.put(p.clone().add(V(0, off, 0)), p.clone().add(V(0, off, 0)).addScaledVector(v12, SC)); a23.put(p.clone().add(V(0, off * 2, 0)), p.clone().add(V(0, off * 2, 0)).addScaledVector(v23, SC)); a13.put(p.clone().add(V(0, -off, 0)), p.clone().add(V(0, -off, 0)).addScaledVector(v12.clone().add(v23), SC));
      flow.forEach((m, i) => { m.visible = vn > 0; m.position.set(((i * 2.9 + time * vn * 0.5) % 16) - 8, Y0 + 0.4 + ((i * 1.37) % 1) * (Y1 - Y0 - 0.8), -1.2); });
      const v = tab === 0 ? Math.hypot(vt, vn) : tab === 1 ? vt + vn : vt - vn;
      lb.el.textContent = 'Vận tốc của thuyền so với bờ: ' + fm(v) + ' m/s' + (tab === 0 ? ' · trôi xuôi ' + fm(vn * Math.min(A.t, Tc), 0) + ' m' : ''); } };
  },
});

/* ---------- Chuyển động thẳng biến đổi đều ---------- */
Lab.register({
  id: 'bien-doi-deu', subject: SUB, group: GR + 'Chuyển động thẳng biến đổi đều', icon: '🚗', title: 'Chuyển động biến đổi đều', desc: 'Xe chạy thẳng đều, nhanh dần đều, chậm dần đều: cờ đánh dấu vị trí mỗi giây, đồ thị vận tốc – thời gian và độ dịch chuyển – thời gian',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 1, v0: 2, a: 2, go: false, show: false }, A = { t: 0 }, B = 2.3, K = 14 / 120, X0 = -7;
    table(root, B); const car = cart(0xd9413a); root.add(car);
    const flag = Array.from({ length: 7 }, () => { const g = new T.Group(); g.add(Lab.cyl(0.03, 0.9, M(0xffffff, 0.5), 0, 0.45, 0.9, 6), Lab.box(0.34, 0.24, 0.03, M(0xffd84a, 0.5), 0.17, 0.78, 0.9, 0.01)); g.visible = false; root.add(g); return g; });
    for (let k = 0; k <= 6; k++) { const s = Lab.textSprite(k * 20 + ' m', { size: 0.3 }); s.position.set(X0 + k * 20 * K, B + 0.22, 1.5); root.add(s); }
    const lb = ctx.label('', V(), 'red'); lb.pri = 4; const gr = graph(190, 84), gr2 = graph(190, 84);
    const NM = ['Thẳng đều', 'Nhanh dần đều', 'Chậm dần đều'], acc = () => [0, S.a, -S.a][S.tab], tEnd = () => S.tab === 2 ? Math.min(6, S.v0 / S.a) : 6;
    function paint() { const a = acc(), te = tEnd(), d = S.v0 * te + 0.5 * a * te * te;
      const sl = [hS('Vận tốc ban đầu v₀', 0, 12, 1, S.v0, x => { S.v0 = x; A.t = 0; paint(); }, x => x + ' m/s')]; if (S.tab) sl.push(hS('Độ lớn gia tốc', 1, 3, 0.5, S.a, x => { S.a = x; A.t = 0; paint(); }, x => fm(x) + ' m/s²'));
      lead(hud, paint, S, tabs(S, NM, () => { S.v0 = [6, 2, 12][S.tab]; S.go = false; A.t = 0; }), 'v = v₀ + a·t      d = v₀·t + ½·a·t²',
        'Cứ sau mỗi giây xe cắm một lá cờ. <b>Dự đoán: khoảng cách giữa các lá cờ thay đổi thế nào? Đồ thị v – t (đỏ) và đồ thị d – t (xanh) có dạng gì?</b>',
        (S.tab === 0 ? 'Vận tốc không đổi: cờ <b>cách đều</b>, đồ thị v – t <b>nằm ngang</b>.' : S.tab === 1 ? 'Vận tốc tăng đều: cờ <b>thưa dần</b>, đồ thị v – t <b>dốc lên</b>; a cùng chiều v.' : 'Vận tốc giảm đều: cờ <b>dày dần</b>, đồ thị v – t <b>dốc xuống</b>; a ngược chiều v.') +
        ` Ở đây a = ${fm(a)} m/s², sau ${fm(te)} s xe đi được <b>${fm(d)} m</b>. <b>Độ dốc</b> đồ thị v – t là gia tốc; <b>diện tích</b> dưới đồ thị là độ dịch chuyển. Đồ thị d – t là ${S.tab ? 'một nhánh <b>parabol</b>' : '<b>đường thẳng xiên</b>, độ dốc bằng vận tốc'}.`,
        [[S.go ? '↺ Về vạch xuất phát' : '▶ Cho xe chạy', () => { S.go = !S.go; A.t = 0; }, 'pri']], h('div', { style: 'display:flex;gap:10px;align-items:center' }, h('div', { style: 'flex:1;min-width:0' }, ...sl), gr.el, gr2.el)); }
    ctx.view([0, 5.2, 23], [0, 3.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Chuyển động thẳng biến đổi đều', GR + 'Chuyển động thẳng biến đổi đều');
    ui.p(P, '<b>Gia tốc</b> cho biết vận tốc thay đổi nhanh hay chậm: a = Δv / Δt. Chuyển động thẳng có gia tốc không đổi gọi là chuyển động thẳng biến đổi đều.');
    ui.eq(P, 'v = v₀ + a·t    d = v₀·t + ½·a·t²    v² − v₀² = 2·a·d');
    ui.note(P, 'Nhanh dần: a và v cùng dấu. Chậm dần: a và v trái dấu.');
    Lab.details(P, ANS, 'Nhanh dần đều v₀ = 2 m/s, a = 2 m/s²: sau 6 s v = 14 m/s, d = 48 m.<br>Chậm dần đều v₀ = 12 m/s, a = −2 m/s²: dừng sau 6 s, d = 36 m.');
    paint();
    return { hudOnly: true, update(dt) { const a = acc(), te = tEnd(); if (S.go) A.t = Math.min(te, A.t + dt); const t = A.t, d = S.v0 * t + 0.5 * a * t * t, v = S.v0 + a * t, x = X0 + Math.min(d, 122) * K;
      car.position.set(x, B, 0); flag.forEach((f, k) => { f.visible = S.go && k <= t + 1e-6 && k <= te; f.position.set(X0 + (S.v0 * k + 0.5 * a * k * k) * K, B, 0); });
      lb.anchor.set(clamp(x, -5.5, 5.5), B + 1.75, 0); lb.el.textContent = 't = ' + fm(t) + ' s · v = ' + fm(v) + ' m/s · d = ' + fm(d) + ' m';
      const pts = []; for (let i = 0; i <= 24; i++) { const ti = t * i / 24; pts.push([ti, S.v0 + a * ti]); } gr.draw([{ pts, col: '#c8202f' }], 6, 0, 30, 't (s)', 'v (m/s)'); gr2.draw([{ pts: pts.map(p => [p[0], S.v0 * p[0] + 0.5 * a * p[0] * p[0]]), col: '#2f6fd0' }], 6, 0, 120, 't (s)', 'd (m)'); } };
  },
});

/* ---------- Sự rơi tự do ---------- */
Lab.register({
  id: 'roi-tu-do', subject: SUB, group: GR + 'Sự rơi tự do', icon: '🪶', title: 'Sự rơi tự do', desc: 'Ống Newton: viên bi và lông chim rơi trong không khí và trong chân không; ảnh hoạt nghiệm của vật rơi tự do',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { t: 0 }, U = 6.2, YT = 9.1, YB = 3.5, TX = -4.2, SX = 2.6, SL = 0.12;
    wall(root); root.add(Lab.cyl(0.62, YT - YB + 0.9, tm(0xbfe0ff, 0.13), TX, (YT + YB) / 2, 0, 28), Lab.cyl(0.66, 0.16, M(0x39456b, 0.6), TX, YB - 0.42, 0, 28), Lab.cyl(0.66, 0.16, M(0x39456b, 0.6), TX, YT + 0.5, 0, 28));
    const bi = ball(0.17, Lab.mat.metal(0xb9c2cf, 0.3)), fe = ball(0.2, M(0xffffff, 0.8), 0, 0, 0, 1.5, 0.22, 0.6), sb = ball(0.17, basic(0xffd84a)); root.add(bi, fe, sb);
    const gh = [1, 2, 3, 4].map(k => { const m = ball(0.17, tm(0xffd84a, 0.45)), y = YT - 0.049 * k * k * U; m.position.set(SX, y, 0); m.sp = txt(root, `${fm(0.1 * k)} s · ${fm(4.9 * k * k)} cm`, SX + 1.9, y, 0.34); root.add(m); return m; });
    root.add(Lab.box(0.04, YT - YB + 0.4, 0.04, M(0xe8ecf5, 0.5), SX - 0.6, (YT + YB) / 2, 0, 0.01)); for (let k = 0; k <= 9; k++) root.add(Lab.box(0.22, 0.03, 0.03, M(0xe8ecf5, 0.5), SX - 0.6, YT - k * 0.1 * U, 0, 0.01)); noSh(root);
    ctx.label('Ống Newton', V(TX - 1.9, 7.6, 0)); ctx.label('Ảnh hoạt nghiệm: 0,1 s chụp một lần', V(SX - 2.1, 8.9, 0)); const lb = ctx.label('', V(-0.9, 6.4, 0), 'red'); lb.pri = 4;
    function paint() { lead(hud, paint, S, tabs(S, ['Ống chứa không khí', 'Ống đã hút chân không'], () => { S.go = false; A.t = 0; }), 'Rơi tự do: d = ½·g·t²      v = g·t',
      'Bên trái: viên bi thép và lông chim trong ống thủy tinh, thả cùng lúc. Bên phải: ảnh hoạt nghiệm của một viên bi rơi (chuyển động được quay chậm). <b>Dự đoán: vật nào chạm đáy trước khi ống chứa không khí? Khi đã hút hết không khí? Khoảng cách giữa các ảnh liên tiếp của viên bi thay đổi thế nào?</b>',
      'Trong không khí lông chim rơi chậm vì <b>lực cản của không khí</b> đáng kể so với trọng lượng của nó. Trong chân không, bi và lông chim <b>rơi nhanh như nhau</b>: khi chỉ chịu tác dụng của trọng lực, mọi vật rơi với cùng gia tốc g ≈ 9,8 m/s², không phụ thuộc khối lượng. Rơi tự do là chuyển động thẳng <b>nhanh dần đều</b>: sau 0,1; 0,2; 0,3; 0,4 s viên bi rơi được 4,9; 19,6; 44,1; 78,4 cm, tức quãng đường trong các khoảng 0,1 s liên tiếp tỉ lệ <b>1 : 3 : 5 : 7</b>.',
      [[S.go ? '↺ Đưa về vị trí đầu' : '▶ Thả rơi', () => { S.go = !S.go; A.t = 0; }, 'pri']]); }
    ctx.view([0, 6, 26], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Sự rơi tự do', GR + 'Sự rơi tự do');
    ui.p(P, '<b>Rơi tự do</b> là sự rơi chỉ dưới tác dụng của trọng lực. Trong không khí, vật nặng và gọn (viên bi, hòn đá) rơi gần đúng là rơi tự do.');
    ui.eq(P, 'd = ½·g·t²    v = g·t    v² = 2·g·d');
    ui.note(P, 'g phụ thuộc vĩ độ và độ cao; thường lấy g ≈ 9,8 m/s². Chuyển động trong hình được quay chậm khoảng 8 lần.');
    Lab.details(P, ANS, 'Không khí: bi chạm đáy trước. Chân không: chạm đáy cùng lúc.<br>Từ ảnh hoạt nghiệm: d = ½·g·t² → g = 2d / t² = 2 × 0,784 / 0,4² = 9,8 m/s².');
    paint();
    return { hudOnly: true, update(dt, time) { if (S.go) A.t += dt * SL; const t = A.t, H = (YT - YB - 0.2) / U, fall = Math.min(0.5 * G * t * t, H), ff = S.tab ? fall : Math.min(1.0 * t * 0.9, H);
      bi.position.set(TX - 0.22, YT - fall * U, 0); fe.position.set(TX + 0.22 + (S.tab || ff >= H ? 0 : 0.08 * Math.sin(time * 5)), YT - ff * U, 0); fe.rotation.z = S.tab || ff >= H ? 0.2 : 0.5 * Math.sin(time * 4);
      const sf = Math.min(0.5 * G * t * t, 0.9); sb.position.set(SX, YT - sf * U, 0); gh.forEach((m, k) => { m.visible = m.sp.visible = S.go && t >= 0.1 * (k + 1); });
      lb.el.textContent = !S.go ? 'Sẵn sàng thả' : fall < H ? 't = ' + fm(t, 2) + ' s · v = ' + fm(G * t) + ' m/s' : ff < H ? 'Bi đã chạm đáy, lông chim còn đang rơi' : S.tab ? 'Chạm đáy cùng lúc' : 'Lông chim chạm đáy sau'; } };
  },
});

/* ---------- Chuyển động ném ---------- */
Lab.register({
  id: 'chuyen-dong-nem', subject: SUB, group: GR + 'Chuyển động ném', icon: '🏀', title: 'Chuyển động ném', desc: 'Ném ngang cùng lúc với thả rơi; ném xiên với góc và vận tốc ban đầu thay đổi, so sánh tầm xa',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, v0: 6, al: 45, va: 10, go: false, show: false }, A = { t: 0, sh: [] }, GY = 3.3, HT = 4.9, TX = -5.6, LX = -7;
    wall(root); root.add(Lab.box(18, 0.3, 4, M(0x39456b, 0.8), 0, GY - 0.15, 0, 0.04));
    const G0 = new T.Group(), G1 = new T.Group(); root.add(G0, G1); G0.add(Lab.box(1.7, HT, 1.6, M(0x8a6a4a, 0.8), TX - 1.75, GY + HT / 2, 0, 0.05));
    const bA = ball(0.2, basic(0xff5a4a)), bB = ball(0.2, basic(0x6fd0ff)), gA = dots(G0, 5, 0xff9a8a, 0.13), gB = dots(G0, 5, 0xa9e2ff, 0.13), ln = [0, 1, 2, 3, 4].map(() => line(G0, 0xffffff, 0.015)), trA = dots(G0, 40, 0xff5a4a, 0.05); G0.add(bA, bB);
    const bC = ball(0.2, basic(0xffd84a)), COL = [0xffd84a, 0x6fd0ff, 0xff9a8a], pool = COL.map(c => dots(G1, 36, c, 0.06)), aim = arrow(G1, 0xffffff, 0.05); G1.add(bC, Lab.box(0.5, 0.3, 0.5, M(0x8f98a8, 0.5), LX, GY + 0.15, 0, 0.05));
    for (let k = 0; k <= 12; k += 2) { const s = Lab.textSprite(k + ' m', { size: 0.3 }); s.position.set(LX + k, GY + 0.25, 1.2); G1.add(s); } noSh(root);
    const lb = ctx.label('', V(0.5, 9.9, 0), 'red'); lb.pri = 4;
    const fly = (a, v) => { const r = a * D2R; return { T: 2 * v * Math.sin(r) / G, L: v * v * Math.sin(2 * r) / G, H: v * v * Math.sin(r) ** 2 / (2 * G) }; };
    function paint() { G0.visible = !S.tab; G1.visible = !!S.tab; const f = fly(S.al, S.va);
      if (!S.tab) lead(hud, paint, S, tabs(S, ['Ném ngang', 'Ném xiên'], () => { S.go = false; A.t = 0; A.sh = []; }), 'Ném ngang: x = v₀·t      y = ½·g·t²',
        `Từ mép bàn cao 4,9 m, cùng một lúc thả rơi viên bi xanh và ném ngang viên bi đỏ với vận tốc v₀ = ${S.v0} m/s. <b>Dự đoán: viên nào chạm đất trước? Ném mạnh hơn thì thời gian rơi và tầm xa thay đổi thế nào?</b>`,
        `Hai viên bi <b>chạm đất cùng lúc</b> và luôn ở cùng độ cao: theo phương thẳng đứng, bi ném ngang rơi tự do y hệt bi thả rơi; theo phương ngang nó chuyển động thẳng đều. Thời gian rơi t = √(2h/g) = <b>1 s</b>, không phụ thuộc v₀. Tầm xa L = v₀·t = <b>${S.v0} m</b>, tỉ lệ thuận với v₀.`,
        [[S.go ? '↺ Làm lại' : '▶ Thả và ném cùng lúc', () => { S.go = !S.go; A.t = 0; }, 'pri']], h('div', {}, hS('Vận tốc ném ngang v₀', 2, 10, 1, S.v0, x => { S.v0 = x; S.go = false; A.t = 0; paint(); }, x => x + ' m/s')));
      else lead(hud, paint, S, tabs(S, ['Ném ngang', 'Ném xiên'], () => { S.go = false; A.t = 0; A.sh = []; }), 'Ném xiên: L = v₀²·sin2α / g      H = v₀²·sin²α / 2g',
        'Ném quả bóng từ mặt đất với vận tốc v₀ theo góc ném α so với phương ngang. Vết của ba lần ném gần nhất được giữ lại để so sánh. <b>Dự đoán: góc ném nào cho tầm xa lớn nhất? Hai góc 30° và 60° cho tầm xa thế nào so với nhau?</b>',
        `Với α = ${S.al}°, v₀ = ${S.va} m/s: tầm xa L ≈ <b>${fm(f.L)} m</b>, tầm cao H ≈ <b>${fm(f.H)} m</b>, thời gian bay ≈ ${fm(f.T)} s. Cùng v₀, tầm xa lớn nhất khi <b>α = 45°</b>; hai góc phụ nhau (30° và 60°, 15° và 75°) cho <b>cùng tầm xa</b> nhưng góc lớn hơn bay cao hơn và lâu hơn. Quỹ đạo là một nhánh <b>parabol</b> (bỏ qua lực cản không khí).`,
        [['▶ Ném', () => { A.sh.push({ a: S.al, v: S.va, t: 0, ...fly(S.al, S.va) }); if (A.sh.length > 3) A.sh.shift(); }, 'pri'], ['🧹 Xóa vết', () => { A.sh = []; }]],
        h('div', {}, hS('Góc ném α', 15, 75, 15, S.al, x => { S.al = x; paint(); }, x => x + '°'), hS('Vận tốc ban đầu v₀', 6, 11, 1, S.va, x => { S.va = x; paint(); }, x => x + ' m/s'))); }
    ctx.view([0, 6, 26], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Chuyển động ném', GR + 'Chuyển động ném');
    ui.p(P, 'Chuyển động ném được phân tích thành <b>hai chuyển động thành phần độc lập</b>: thẳng đều theo phương ngang và biến đổi đều (gia tốc g) theo phương thẳng đứng.');
    ui.eq(P, 'Ném ngang: t = √(2h/g)    L = v₀·√(2h/g)');
    ui.note(P, 'Bỏ qua lực cản của không khí. Chuyển động trong hình được quay chậm.');
    Lab.details(P, ANS, 'Ném ngang từ h = 4,9 m: t = 1 s với mọi v₀; v₀ = 6 m/s → L = 6 m.<br>Ném xiên v₀ = 10 m/s: 45° → L ≈ 10,2 m; 30° và 60° → L ≈ 8,8 m.');
    paint();
    return { hudOnly: true, update(dt) {
      if (!S.tab) { if (S.go) A.t = Math.min(1, A.t + dt * 0.4); const t = A.t, y = GY + HT + 0.2 - HT * t * t; bA.position.set(TX + S.v0 * t, y, 0); bB.position.set(TX - 0.5, y, 0);
        for (let k = 0; k < 5; k++) { const tk = 0.2 * (k + 1), on = S.go && t >= tk, yk = GY + HT + 0.2 - HT * tk * tk; gA[k].visible = gB[k].visible = on; gA[k].position.set(TX + S.v0 * tk, yk, 0); gB[k].position.set(TX - 0.5, yk, 0); if (on) ln[k].put(V(TX - 0.5, yk, -0.1), V(TX + S.v0 * tk, yk, -0.1)); else ln[k].visible = false; }
        trA.forEach((m, i) => { const ti = i / 39; m.visible = S.go && ti <= t; m.position.set(TX + S.v0 * ti, GY + HT + 0.2 - HT * ti * ti, -0.05); });
        lb.el.textContent = !S.go ? 'Hai viên bi ở cùng độ cao 4,9 m' : t < 1 ? 't = ' + fm(t, 2) + ' s · hai viên bi luôn ngang nhau' : 'Chạm đất cùng lúc sau 1 s · tầm xa L = ' + S.v0 + ' m'; return; }
      const r = S.al * D2R; aim.put(V(LX, GY + 0.35, 0), V(LX + 1.6 * Math.cos(r), GY + 0.35 + 1.6 * Math.sin(r), 0));
      pool.forEach((p, k) => { const s = A.sh[k]; p.forEach((m, j) => { if (!s) { m.visible = false; return; } const tj = j / 35 * s.T, q = s.a * D2R; m.visible = tj <= s.t; m.position.set(LX + s.v * Math.cos(q) * tj, GY + 0.35 + s.v * Math.sin(q) * tj - 0.5 * G * tj * tj, -0.05 * k); }); });
      const s = A.sh[A.sh.length - 1]; bC.visible = !!s; if (s) { s.t = Math.min(s.T, s.t + dt * 0.55); const q = s.a * D2R; bC.position.set(LX + s.v * Math.cos(q) * s.t, GY + 0.35 + s.v * Math.sin(q) * s.t - 0.5 * G * s.t * s.t, 0.1); }
      lb.el.textContent = !s ? 'Chọn góc ném và vận tốc rồi bấm Ném' : s.t < s.T ? 'α = ' + s.a + '° · đang bay: t = ' + fm(s.t) + ' s' : 'α = ' + s.a + '° · tầm xa L = ' + fm(s.L) + ' m · tầm cao H = ' + fm(s.H) + ' m';
    } };
  },
});

/* ---------- Ba định luật Newton ---------- */
Lab.register({
  id: 'ba-dinh-luat-newton', subject: SUB, group: GR + 'Ba định luật Newton', icon: '🍎', title: 'Ba định luật Newton', desc: 'Quán tính của vật trên xe dừng đột ngột; gia tốc phụ thuộc lực và khối lượng; hai xe đẩy nhau bằng lò xo',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, F: 0.6, m: 0.4, m1: 1, m2: 2, go: false, show: false }, A = { t: 0 }, B = 2.3;
    table(root, B); const Gs = [0, 1, 2].map(() => { const g = new T.Group(); root.add(g); return g; });
    // I
    const c1 = cart(0x3f8fe0, 2.2), blk = Lab.box(0.7, 0.7, 0.7, M(0xf2c84a, 0.5), 0, 0, 0, 0.06); Gs[0].add(c1, blk, Lab.box(0.4, 1.3, 2.2, M(0xd9413a, 0.6), 3.0, B + 0.65, 0, 0.05));
    // II
    const c2 = cart(0x3f8fe0, 1.4), st2 = [0, 1, 2, 3, 4].map(k => Lab.box(0.9, 0.26, 0.7, M(0xf2c84a, 0.5), 0, 0.92 + k * 0.28, 0, 0.04)); st2.forEach(b => c2.add(b)); const aF = arrow(Gs[1], 0xff5a4a, 0.08); Gs[1].add(c2, Lab.box(0.08, 0.02, 4.4, M(0xffffff, 0.6), 6, B + 0.02, 0, 0.01), Lab.box(0.08, 0.02, 4.4, M(0xffffff, 0.6), -6, B + 0.02, 0, 0.01));
    // III
    const cs = [0xd9413a, 0x3f8fe0].map((c, i) => { const g = cart(c, 1.5), st = [0, 1, 2, 3].map(k => Lab.box(1.0, 0.3, 0.7, M(0xf2c84a, 0.5), 0, 0.94 + k * 0.32, 0, 0.04)); st.forEach(b => g.add(b)); g.st = st; Gs[2].add(g); return g; });
    const spr = Lab.box(1, 0.16, 0.16, M(0xdfe6ee, 0.3), 0, B + 0.5, 0, 0.03), f1 = arrow(Gs[2], 0xff5a4a, 0.08), f2 = arrow(Gs[2], 0xff5a4a, 0.08); Gs[2].add(spr);
    const lb = ctx.label('', V(0, 7.3, 0), 'red'), l1 = ctx.label('', V()), l2 = ctx.label('', V()); lb.pri = 4;
    const NM = ['Định luật I', 'Định luật II', 'Định luật III'];
    function paint() { Gs.forEach((g, k) => g.visible = k === S.tab); l1.on = l2.on = S.tab === 2; const a = S.F / S.m, rs = () => { S.go = false; A.t = 0; }, run = [S.go ? '↺ Làm lại' : ['▶ Cho xe chạy', '▶ Kéo xe', '▶ Đốt dây giữ lò xo'][S.tab], () => { S.go = !S.go; A.t = 0; }, 'pri'];
      if (S.tab === 0) lead(hud, paint, S, tabs(S, NM, rs), 'Định luật I Newton (quán tính)', 'Xe chở một khối hộp đang chạy thì đâm vào vật chắn và dừng đột ngột. <b>Dự đoán: khối hộp trên xe sẽ thế nào? Vì sao?</b>',
        'Khối hộp <b>tiếp tục lao về phía trước</b>. Xe bị vật chắn tác dụng lực nên dừng lại, còn khối hộp không chịu lực cản đáng kể nên <b>giữ nguyên vận tốc</b> đang có. Định luật I: nếu không chịu tác dụng của lực nào hoặc các lực cân bằng nhau, vật đứng yên sẽ tiếp tục đứng yên, vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều. Tính chất đó gọi là <b>quán tính</b>; vì vậy đi ô tô phải thắt dây an toàn.', [run]);
      else if (S.tab === 1) lead(hud, paint, S, tabs(S, NM, rs), 'Định luật II Newton: a = F / m', `Xe trên đệm khí (ma sát không đáng kể) được kéo bằng lực không đổi F = ${fm(S.F)} N; khối lượng xe và tải là m = ${fm(S.m)} kg; đường chạy dài 1,2 m. <b>Dự đoán: tăng lực kéo thì xe về đích nhanh hơn hay chậm hơn? Chất thêm tải thì sao?</b>`,
        `Gia tốc a = F / m = ${fm(S.F)} / ${fm(S.m)} = <b>${fm(a, 2)} m/s²</b>; thời gian chạy hết 1,2 m là t = √(2d/a) ≈ <b>${fm(Math.sqrt(2.4 / a), 2)} s</b>. Gia tốc của vật <b>cùng hướng với lực</b>, độ lớn <b>tỉ lệ thuận với lực</b> và <b>tỉ lệ nghịch với khối lượng</b>. Khối lượng là đại lượng đặc trưng cho mức quán tính của vật.`, [run],
        h('div', {}, hS('Lực kéo F', 0.2, 1, 0.2, S.F, x => { S.F = x; rs(); paint(); }, x => fm(x) + ' N'), hS('Khối lượng m', 0.2, 1, 0.2, S.m, x => { S.m = x; rs(); paint(); }, x => fm(x) + ' kg')));
      else lead(hud, paint, S, tabs(S, NM, rs), 'Định luật III Newton: F₁₂ = −F₂₁', `Hai xe có khối lượng m₁ = ${S.m1} kg và m₂ = ${S.m2} kg, giữa chúng là lò xo bị nén, giữ bằng sợi dây. Đốt dây để lò xo bung ra. <b>Dự đoán: lực lò xo đẩy lên xe nào lớn hơn? Xe nào chạy nhanh hơn?</b>`,
        `Hai lực đẩy <b>bằng nhau về độ lớn, ngược chiều</b>, cùng xuất hiện và mất đi đồng thời, nhưng đặt vào <b>hai vật khác nhau</b> nên không cân bằng nhau. Vì a = F / m, xe nhẹ hơn thu gia tốc lớn hơn: v₁ / v₂ = m₂ / m₁ = ${fm(S.m2 / S.m1, 2)}. Trong tương tác giữa hai vật, lực và phản lực luôn xuất hiện thành cặp.`, [run],
        h('div', {}, hS('Khối lượng xe đỏ m₁', 1, 4, 1, S.m1, x => { S.m1 = x; rs(); paint(); }, x => x + ' kg'), hS('Khối lượng xe xanh m₂', 1, 4, 1, S.m2, x => { S.m2 = x; rs(); paint(); }, x => x + ' kg'))); }
    ctx.view([0, 5.2, 23], [0, 3.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Ba định luật Newton', GR + 'Ba định luật Newton');
    ui.p(P, 'Ba định luật Newton là nền tảng của động lực học: cho biết lực làm thay đổi chuyển động của vật như thế nào.');
    ui.eq(P, 'a = F / m    F₁₂ = −F₂₁');
    ui.note(P, 'Đơn vị lực: 1 N là lực gây ra gia tốc 1 m/s² cho vật có khối lượng 1 kg.');
    Lab.details(P, ANS, 'I: khối hộp trượt tiếp do quán tính.<br>II: F = 0,6 N, m = 0,4 kg → a = 1,5 m/s², t ≈ 1,26 s. Gấp đôi F → a gấp đôi; gấp đôi m → a giảm một nửa.<br>III: lực đẩy lên hai xe bằng nhau; xe 1 kg chạy nhanh gấp đôi xe 2 kg.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt; const t = A.t;
      if (S.tab === 0) { const v = 4.5, tc = 7.4 / v, xc = S.go ? Math.min(-5.5 + v * t, 1.9) : -5.5; c1.position.set(xc, B, 0);
        let xb = xc - 0.4, yb = B + 1.12; if (S.go && t > tc) { const u = t - tc, ts = v / 3.2, uu = Math.min(u, ts); xb = 1.5 + v * uu - 1.6 * uu * uu; yb = xb > 3.4 ? Math.max(B + 0.35, B + 1.12 - 9 * (xb - 3.4)) : B + 1.12; }
        blk.position.set(xb, yb, 0); lb.el.textContent = !S.go ? 'Xe và khối hộp đang đứng yên' : t < tc ? 'Xe và khối hộp cùng chuyển động' : 'Xe dừng đột ngột, khối hộp lao tiếp theo quán tính'; }
      else if (S.tab === 1) { const a = S.F / S.m, te = Math.sqrt(2.4 / a), tt = Math.min(t, te), d = S.go ? 0.5 * a * tt * tt : 0, x = -6 + d * 10; c2.position.set(x, B, 0); st2.forEach((b, k) => b.visible = k < Math.round(S.m / 0.2)); const run = S.go && tt < te;
        aF.put(V(x + 0.75, B + 0.5, 0), V(x + 0.75 + (run || !S.go ? S.F * 3 : 0), B + 0.5, 0)); lb.el.textContent = 'a = ' + fm(a, 2) + ' m/s² · t = ' + fm(tt, 2) + ' s · v = ' + fm(a * tt, 2) + ' m/s'; }
      else { const J = 3, push = S.go ? smooth(clamp(t / 0.35)) : 0, v1 = J / S.m1, v2 = J / S.m2, mv = u => u < 0.35 ? 0.175 * smooth(u / 0.35) * 0.9 : 0.1575 + (u - 0.35), x1 = clamp(-1.25 - v1 * mv(t) * 1.3, -8, 0), x2 = clamp(1.25 + v2 * mv(t) * 1.3, 0, 8);
        cs[0].position.set(x1, B, 0); cs[1].position.set(x2, B, 0); cs[0].st.forEach((b, k) => b.visible = k < S.m1); cs[1].st.forEach((b, k) => b.visible = k < S.m2);
        const gap = Math.min(x2 - x1 - 1.5, 2.2); spr.scale.x = Math.max(gap, 0.1); spr.position.x = t < 0.5 || !S.go ? (x1 + x2) / 2 : x1 + 0.75 + gap / 2; const act = S.go && t < 0.35;
        f1.put(V(x1 - 0.75, B + 1.9, 0), V(x1 - 0.75 - (act ? 1.6 : 0), B + 1.9, 0)); f2.put(V(x2 + 0.75, B + 1.9, 0), V(x2 + 0.75 + (act ? 1.6 : 0), B + 1.9, 0));
        l1.anchor.set(clamp(x1, -6.5, 0), B + 2.6, 0); l2.anchor.set(clamp(x2, 0, 6.5), B + 2.6, 0); l1.el.textContent = 'm₁ = ' + S.m1 + ' kg · v₁ = ' + fm(S.go ? v1 * push : 0) + ' m/s'; l2.el.textContent = 'm₂ = ' + S.m2 + ' kg · v₂ = ' + fm(S.go ? v2 * push : 0) + ' m/s';
        lb.el.textContent = !S.go ? 'Lò xo đang bị nén giữa hai xe' : act ? 'Hai lực đẩy bằng nhau, ngược chiều' : 'Xe nhẹ hơn chạy nhanh hơn'; }
    } };
  },
});

/* ---------- Lực ma sát ---------- */
Lab.register({
  id: 'luc-ma-sat', subject: SUB, group: GR + 'Lực ma sát', icon: '🧱', title: 'Lực ma sát', desc: 'Kéo khối gỗ bằng lực tăng dần: ma sát nghỉ cân bằng với lực kéo đến giá trị cực đại, sau đó là ma sát trượt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { sf: 0, F: 4, m: 2, show: false }, A = { x: -4, v: 0 }, B = 2.3, MU = [[0.4, 0.3], [0.7, 0.6]], SC = 0.22;
    const top = Lab.box(18, 0.3, 5, M(0xb08a5a, 0.8), 0, B - 0.15, 0, 0.04), blk = Lab.box(1.6, 1.1, 1.2, M(0xd9a05a, 0.7), 0, 0, 0, 0.06); root.add(top, blk);
    const aF = arrow(root, 0xff5a4a, 0.08), aM = arrow(root, 0x6fd0ff, 0.08), lF = ctx.label('F kéo', V(), 'red'), lM = ctx.label('F ma sát', V(), 'blue'), lb = ctx.label('', V(0, 7.3, 0), 'red'); lb.pri = 4; const gr = graph();
    function paint() { const [mn, mt] = MU[S.sf], N = S.m * G; top.material.color.set(S.sf ? 0x6b6f7a : 0xb08a5a);
      lead(hud, paint, S, [['Mặt gỗ nhẵn', () => { S.sf = 0; }, S.sf ? '' : 'on'], ['Mặt giấy nhám', () => { S.sf = 1; }, S.sf ? 'on' : '']], 'Ma sát nghỉ và ma sát trượt',
        `Khối gỗ ${S.m} kg được kéo ngang bằng lực F tăng dần (kéo thanh trượt). Đồ thị vẽ lực ma sát theo lực kéo. <b>Dự đoán: khi chưa trượt, lực ma sát bằng bao nhiêu? Lúc bắt đầu trượt, lực ma sát thay đổi ra sao?</b>`,
        `Chưa trượt: <b>ma sát nghỉ</b> cân bằng với lực kéo, tăng tới cực đại ≈ ${fm(mn * N)} N. Khi trượt: <b>ma sát trượt</b> F = μ·N = ${fm(mt)} × ${fm(N)} = <b>${fm(mt * N)} N</b>, gần như không đổi và nhỏ hơn ma sát nghỉ cực đại; không phụ thuộc diện tích tiếp xúc và tốc độ, chỉ phụ thuộc bề mặt và áp lực N.`, [],
        side([hS('Lực kéo F', 0, 20, 0.5, S.F, x => { S.F = x; }, x => fm(x) + ' N'), hS('Khối lượng khối gỗ', 1, 3, 0.5, S.m, x => { S.m = x; A.v = 0; paint(); }, x => fm(x) + ' kg')], gr)); }
    ctx.view([0, 5.2, 23], [0, 3.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Lực ma sát', GR + 'Lực ma sát');
    ui.p(P, 'Lực ma sát xuất hiện ở mặt tiếp xúc và cản trở chuyển động (hoặc xu hướng chuyển động) tương đối giữa hai vật.');
    ui.eq(P, 'F ma sát trượt = μ·N');
    ui.note(P, 'Hệ số dùng trong mô phỏng: gỗ nhẵn μ nghỉ ≈ 0,4, μ trượt ≈ 0,3; giấy nhám μ nghỉ ≈ 0,7, μ trượt ≈ 0,6 (giá trị minh họa). Lấy g = 9,8 m/s².');
    Lab.details(P, ANS, 'm = 2 kg trên gỗ nhẵn: N = 19,6 N; bắt đầu trượt khi F vượt khoảng 7,8 N; ma sát trượt ≈ 5,9 N.<br>Khi F = 10 N: a = (10 − 5,9) / 2 ≈ 2,1 m/s².<br>Ma sát có ích: đi lại, phanh xe; có hại: mài mòn, hao phí năng lượng.');
    paint();
    return { hudOnly: true, update(dt) { const [mn, mt] = MU[S.sf], N = S.m * G, F = S.F; let fms, a = 0;
      if (A.v <= 0 && F <= mn * N) { fms = F; A.v = 0; } else { fms = mt * N; a = (F - fms) / S.m; A.v = Math.max(0, A.v + a * dt); A.x += A.v * dt * 0.6; if (A.x > 6.5) A.x = -6.5; }
      blk.position.set(A.x, B + 0.55, 0); const p = V(A.x + 0.8, B + 0.6, 0.7), q = V(A.x - 0.8, B + 0.12, 0.7);
      aF.put(p, p.clone().add(V(F * SC, 0, 0))); aM.put(q, q.clone().add(V(-fms * SC, 0, 0))); lF.on = F > 0.4; lM.on = fms > 0.4; lF.anchor.set(p.x + F * SC + 0.3, p.y + 0.5, 0.7); lM.anchor.set(q.x - fms * SC - 0.3, q.y + 0.5, 0.7);
      lb.el.textContent = A.v > 0 ? 'Đang trượt: ma sát trượt = ' + fm(fms) + ' N · a = ' + fm(a, 2) + ' m/s²' : 'Đứng yên: ma sát nghỉ = lực kéo = ' + fm(fms) + ' N';
      const pts = []; for (let f = 0; f <= 20; f += 0.25) pts.push([f, f <= mn * N ? f : mt * N]); gr.draw([{ pts, col: '#2f6fd0' }, { pts: [[F, fms]], col: '#c8202f', dots: 1 }], 20, 0, 24, 'F kéo (N)', 'F ma sát (N)'); } };
  },
});

/* ---------- Tổng hợp và phân tích lực ---------- */
Lab.register({
  id: 'tong-hop-phan-tich-luc', subject: SUB, group: GR + 'Tổng hợp và phân tích lực', icon: '↗️', title: 'Tổng hợp, phân tích lực', desc: 'Quy tắc hình bình hành với góc giữa hai lực thay đổi; phân tích trọng lực của vật trên mặt phẳng nghiêng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, F1: 4, F2: 3, al: 90, be: 20, show: false }, A = { s: 5.5, v: 0 }, O = V(-3.2, 4.5, 0), SC = 0.62, PV = V(-4.6, 3.9, 0), LN = 9;
    wall(root); const G0 = new T.Group(), G1 = new T.Group(); root.add(G0, G1);
    const a1 = arrow(G0, 0x6fd0ff, 0.08), a2 = arrow(G0, 0x8fe08a, 0.08), aR = arrow(G0, 0xff5a4a, 0.1), d1 = line(G0, 0xffffff, 0.02), d2 = line(G0, 0xffffff, 0.02); G0.add(ball(0.14, basic(0xffffff), O.x, O.y, 0));
    const L0 = [ctx.label('F₁', V(), 'blue'), ctx.label('F₂', V()), ctx.label('F', V(), 'red')];
    const pl = new T.Group(); pl.position.copy(PV); pl.add(Lab.box(LN, 0.2, 2.4, M(0x8a6a4a, 0.8), LN / 2, -0.1, 0, 0.03)); const bk = Lab.box(1.2, 0.8, 1.2, M(0xf2c84a, 0.6), 0, 0, 0, 0.06), post = line(G1, 0x8f98a8, 0.08); G1.add(pl, bk, Lab.box(11, 0.2, 2.6, M(0x39456b, 0.8), 0, PV.y - 0.3, 0, 0.03));
    const aP = arrow(G1, 0xff5a4a, 0.09), aX = arrow(G1, 0xffd84a, 0.07), aY = arrow(G1, 0xffd84a, 0.07), aN = arrow(G1, 0x6fd0ff, 0.07), aS = arrow(G1, 0x8fe08a, 0.07);
    const L1 = [ctx.label('P', V(), 'red'), ctx.label('Pₓ', V()), ctx.label('P<sub>y</sub>', V()), ctx.label('N', V(), 'blue'), ctx.label('F ma sát', V())]; noSh(root);
    const lb = ctx.label('', V(0, 9.35, 0), 'red'); lb.pri = 4;
    function paint() { G0.visible = !S.tab; G1.visible = !!S.tab; L0.forEach(l => l.on = !S.tab); const F = Math.sqrt(S.F1 ** 2 + S.F2 ** 2 + 2 * S.F1 * S.F2 * Math.cos(S.al * D2R)), tb = tabs(S, ['Tổng hợp hai lực', 'Mặt phẳng nghiêng'], () => { A.s = 5.5; A.v = 0; });
      if (!S.tab) lead(hud, paint, S, tb, 'Quy tắc hình bình hành', `Hai lực F₁ = ${S.F1} N và F₂ = ${S.F2} N cùng đặt vào một điểm, hợp với nhau góc α = ${S.al}°. <b>Dự đoán: hợp lực lớn nhất khi nào, nhỏ nhất khi nào? Có thể chỉ cộng độ lớn hai lực được không?</b>`,
        `Hợp lực là <b>đường chéo của hình bình hành</b> có hai cạnh là F₁ và F₂: F = √(F₁² + F₂² + 2F₁F₂cosα) ≈ <b>${fm(F, 2)} N</b>. Hai lực cùng chiều (α = 0°): F = F₁ + F₂ = ${S.F1 + S.F2} N (lớn nhất). Hai lực ngược chiều (α = 180°): F = |F₁ − F₂| = ${Math.abs(S.F1 - S.F2)} N (nhỏ nhất). Lực là đại lượng vectơ nên phải <b>cộng vectơ</b>, không cộng độ lớn.`, [],
        h('div', {}, hS('Góc giữa hai lực α', 0, 180, 15, S.al, x => { S.al = x; paint(); }, x => x + '°'), hS('Lực F₁', 1, 5, 1, S.F1, x => { S.F1 = x; paint(); }, x => x + ' N'), hS('Lực F₂', 1, 5, 1, S.F2, x => { S.F2 = x; paint(); }, x => x + ' N')));
      else { const b = S.be * D2R, Pw = G; lead(hud, paint, S, tb, 'Phân tích trọng lực: Pₓ = P·sinα      P<sub>y</sub> = P·cosα', `Khối hộp 1 kg đặt trên mặt phẳng nghiêng góc α = ${S.be}° (hệ số ma sát nghỉ khoảng 0,5). Trọng lực P được phân tích thành hai thành phần: song song và vuông góc với mặt nghiêng. <b>Dự đoán: tăng góc nghiêng thì hai thành phần thay đổi thế nào? Đến góc nào thì khối hộp bắt đầu trượt?</b>`,
        `P = 9,8 N. Thành phần song song <b>Pₓ = P·sinα ≈ ${fm(Pw * Math.sin(b))} N</b> kéo vật trượt xuống; thành phần vuông góc <b>P<sub>y</sub> = P·cosα ≈ ${fm(Pw * Math.cos(b))} N</b> ép vật lên mặt nghiêng và cân bằng với phản lực N. Góc càng lớn thì Pₓ càng lớn, P<sub>y</sub> càng nhỏ. Vật bắt đầu trượt khi Pₓ vượt ma sát nghỉ cực đại, tức tanα > 0,5 (α lớn hơn khoảng 27°).`, [],
        h('div', {}, hS('Góc nghiêng α', 10, 50, 5, S.be, x => { S.be = x; A.s = 5.5; A.v = 0; paint(); }, x => x + '°'))); } }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Tổng hợp và phân tích lực', GR + 'Tổng hợp và phân tích lực');
    ui.p(P, '<b>Tổng hợp lực</b>: thay nhiều lực bằng một lực có tác dụng giống hệt. <b>Phân tích lực</b>: thay một lực bằng hai lực thành phần, thường theo hai phương vuông góc.');
    ui.eq(P, 'F = F₁ + F₂ (cộng vectơ)');
    ui.note(P, 'Vật cân bằng khi hợp lực tác dụng lên nó bằng 0.');
    Lab.details(P, ANS, 'F₁ = 4 N, F₂ = 3 N: α = 90° → F = 5 N; α = 0° → 7 N; α = 180° → 1 N; luôn có |F₁ − F₂| ≤ F ≤ F₁ + F₂.<br>Mặt nghiêng 30°, m = 1 kg: Pₓ = 4,9 N; P<sub>y</sub> ≈ 8,5 N.');
    paint();
    return { hudOnly: true, update(dt) {
      if (!S.tab) { const r = S.al * D2R, p1 = O.clone().add(V(S.F1 * SC, 0, 0)), p2 = O.clone().add(V(S.F2 * SC * Math.cos(r), S.F2 * SC * Math.sin(r), 0)), pr = p1.clone().add(p2).sub(O), z = V(0, 0, 0.1);
        a1.put(O, p1); a2.put(O, p2); aR.put(O.clone().add(z), pr.clone().add(z)); d1.put(p1, pr); d2.put(p2, pr); L0[0].anchor.copy(p1).add(V(0.3, -0.45, 0)); L0[1].anchor.copy(p2).add(V(-0.1, 0.5, 0)); L0[2].anchor.copy(pr).add(V(0.4, 0.45, 0));
        lb.el.textContent = 'Hợp lực F ≈ ' + fm(Math.sqrt(S.F1 ** 2 + S.F2 ** 2 + 2 * S.F1 * S.F2 * Math.cos(r)), 2) + ' N'; return; }
      const b = S.be * D2R, c = Math.cos(b), s = Math.sin(b), Px = G * s, Py = G * c, slide = A.v > 0 || Px > 0.5 * Py, fms = slide ? 0.4 * Py : Px, k = 0.22;
      if (slide) { A.v += (Px - fms) * dt * 0.5; A.s -= A.v * dt; if (A.s < 0.8) { A.s = 5.5; A.v = 0; } }
      pl.rotation.z = b; const up = V(c, s, 0), nr = V(-s, c, 0), pos = PV.clone().addScaledVector(up, A.s).addScaledVector(nr, 0.4); bk.position.copy(pos); bk.rotation.z = b; post.put(V(PV.x + LN * c, PV.y - 0.2, 0), V(PV.x + LN * c, PV.y + LN * s, 0));
      const o = pos.clone().add(V(0, 0, 0.75)), tP = o.clone().add(V(0, -G * k, 0)), tX = o.clone().addScaledVector(up, -Px * k), tY = o.clone().addScaledVector(nr, -Py * k), tN = o.clone().addScaledVector(nr, Py * k), tS = o.clone().addScaledVector(up, fms * k);
      aP.put(o, tP); aX.put(o, tX); aY.put(o, tY); aN.put(o, tN); aS.put(o, tS); [tP, tX, tY, tN, tS].forEach((t, i) => { L1[i].on = true; L1[i].anchor.copy(t).add(V(i === 1 ? -0.5 : 0.45, i === 3 ? 0.3 : -0.15, 0)); });
      lb.el.innerHTML = (slide ? 'Đang trượt xuống' : 'Đứng yên') + ' · Pₓ = ' + fm(Px) + ' N · P<sub>y</sub> = ' + fm(Py) + ' N · F ma sát = ' + fm(fms) + ' N';
    } };
  },
});

/* ---------- Moment lực ---------- */
Lab.register({
  id: 'moment-luc', subject: SUB, group: GR + 'Moment lực', icon: '⚖️', title: 'Moment lực', desc: 'Thanh có trục quay ở giữa treo các quả nặng: quy tắc moment; ngẫu lực làm quay vô lăng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, n1: 2, d1: 3, n2: 3, d2: 2, F: 6, d: 0.4, go: false, show: false }, A = { th: 0, w: 0, ph: 0, t: 0 }, PV = V(0, 6.9, 0);
    wall(root); const G0 = new T.Group(), G1 = new T.Group(); root.add(G0, G1);
    const bar = new T.Group(); bar.position.copy(PV); bar.add(Lab.box(10.6, 0.22, 0.3, M(0xe8d9b0, 0.6), 0, 0, 0, 0.04)); for (let k = -5; k <= 5; k++) if (k) bar.add(Lab.box(0.05, 0.24, 0.32, M(0x39456b, 0.6), k, 0, 0.01, 0.01));
    G0.add(bar, Lab.box(0.3, PV.y - 3.5, 0.3, M(0x8f98a8, 0.5), 0, (PV.y + 3.5) / 2, -0.5, 0.04), Lab.box(3, 0.3, 1.6, M(0x39456b, 0.8), 0, 3.45, -0.5, 0.04), Lab.cyl(0.14, 0.9, M(0xd9413a, 0.5), 0, PV.y, -0.1, 12));
    G0.children[G0.children.length - 1].rotation.x = Math.PI / 2;
    const hang = [0, 1].map(i => { const g = new T.Group(); g.add(Lab.cyl(0.025, 0.8, M(0xffffff, 0.5), 0, -0.4, 0, 6)); g.w = [0, 1, 2, 3].map(k => { const b = Lab.box(0.5, 0.4, 0.5, M(i ? 0x3f8fe0 : 0xd9413a, 0.5), 0, -1.0 - k * 0.45, 0, 0.05); g.add(b); return b; }); G0.add(g); return g; });
    const wh = new T.Group(); wh.position.set(0, 6.3, 0); const rim = new T.Mesh(new T.TorusGeometry(1, 0.09, 12, 60), M(0x2b3350, 0.5)), spoke = Lab.box(2, 0.14, 0.14, M(0xe8ecf5, 0.5), 0, 0, 0, 0.03); wh.add(rim, spoke, Lab.cyl(0.2, 0.3, M(0xd9413a, 0.5), 0, 0, 0, 16)); wh.children[2].rotation.x = Math.PI / 2;
    const fa = arrow(G1, 0xff5a4a, 0.08), fb = arrow(G1, 0xff5a4a, 0.08); G1.add(wh); noSh(root);
    const lb = ctx.label('', V(0, 9.5, 0), 'red'); lb.pri = 4;
    function paint() { G0.visible = !S.tab; G1.visible = !!S.tab; const M1 = S.n1 * S.d1 * 0.1, M2 = S.n2 * S.d2 * 0.1, tb = tabs(S, ['Quy tắc moment', 'Ngẫu lực'], () => { S.go = false; A.w = A.ph = A.t = 0; });
      if (!S.tab) lead(hud, paint, S, tb, 'Moment lực: M = F·d', 'Thanh có trục quay ở chính giữa, mỗi vạch cách nhau 10 cm, mỗi quả nặng có trọng lượng 1 N. <b>Dự đoán: với cách treo này thanh sẽ nghiêng về bên nào? Phải treo thế nào để thanh nằm cân bằng?</b>',
        `Tác dụng làm quay của lực được đo bằng <b>moment lực M = F·d</b>, với d là cánh tay đòn (khoảng cách từ trục quay đến giá của lực). Bên trái: M₁ = ${S.n1} × ${fm(S.d1 * 0.1)} = <b>${fm(M1, 2)} N·m</b> (làm quay ngược chiều kim đồng hồ); bên phải: M₂ = ${S.n2} × ${fm(S.d2 * 0.1)} = <b>${fm(M2, 2)} N·m</b>. ` + (Math.abs(M1 - M2) < 1e-6 ? 'Hai moment bằng nhau nên thanh <b>cân bằng</b>.' : 'Thanh quay về phía có moment lớn hơn.') + ' <b>Quy tắc moment</b>: vật có trục quay cố định cân bằng khi tổng moment làm vật quay theo chiều kim đồng hồ bằng tổng moment làm vật quay ngược chiều kim đồng hồ.', [],
        h('div', { style: 'display:flex;gap:18px' }, h('div', { style: 'flex:1' }, hS('Trái: số quả nặng', 1, 4, 1, S.n1, x => { S.n1 = x; paint(); }, x => x + ' N'), hS('Trái: cánh tay đòn', 1, 5, 1, S.d1, x => { S.d1 = x; paint(); }, x => x * 10 + ' cm')), h('div', { style: 'flex:1' }, hS('Phải: số quả nặng', 1, 4, 1, S.n2, x => { S.n2 = x; paint(); }, x => x + ' N'), hS('Phải: cánh tay đòn', 1, 5, 1, S.d2, x => { S.d2 = x; paint(); }, x => x * 10 + ' cm'))));
      else lead(hud, paint, S, tb, 'Ngẫu lực: M = F·d', `Hai tay tác dụng lên vô lăng hai lực song song, ngược chiều, cùng độ lớn F = ${S.F} N, giá của hai lực cách nhau d = ${fm(S.d)} m. <b>Dự đoán: hợp lực của hai lực này bằng bao nhiêu? Vô lăng có chuyển động tịnh tiến không? Muốn vặn dễ hơn thì làm thế nào?</b>`,
        `Hai lực như vậy tạo thành <b>ngẫu lực</b>. Hợp lực bằng 0 nên vô lăng không tịnh tiến mà <b>chỉ quay</b>. Moment của ngẫu lực M = F·d = ${S.F} × ${fm(S.d)} = <b>${fm(S.F * S.d, 2)} N·m</b>, không phụ thuộc vị trí trục quay. Muốn vặn dễ hơn: tăng lực hoặc tăng khoảng cách d (vô lăng lớn, cờ lê dài, tay nắm cửa đặt xa bản lề).`,
        [[S.go ? '↺ Dừng lại' : '▶ Tác dụng ngẫu lực trong 2 s', () => { S.go = !S.go; A.w = A.ph = A.t = 0; }, 'pri']], h('div', {}, hS('Độ lớn mỗi lực F', 2, 10, 2, S.F, x => { S.F = x; paint(); }, x => x + ' N'), hS('Khoảng cách giữa hai giá d', 0.2, 0.6, 0.1, S.d, x => { S.d = x; paint(); }, x => fm(x) + ' m'))); }
    ctx.view([0, 6, 26], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Moment lực. Cân bằng của vật rắn', GR + 'Moment lực');
    ui.p(P, 'Lực có giá đi qua trục quay thì không làm vật quay. Lực càng lớn và giá của lực càng xa trục quay thì tác dụng làm quay càng mạnh.');
    ui.eq(P, 'M = F·d   (N·m)');
    ui.note(P, 'Điều kiện cân bằng tổng quát của vật rắn: hợp lực bằng 0 và tổng moment lực đối với một trục bất kì bằng 0.');
    Lab.details(P, ANS, 'Trái 2 N ở 30 cm (0,6 N·m), phải 3 N ở 20 cm (0,6 N·m): cân bằng.<br>Ngẫu lực F = 6 N, d = 0,4 m: M = 2,4 N·m.');
    paint();
    return { hudOnly: true, update(dt) {
      if (!S.tab) { const M1 = S.n1 * S.d1, M2 = S.n2 * S.d2, tg = 0.17 * Math.sign(M1 - M2); A.th = lerp(A.th, tg, Math.min(1, dt * 3)); bar.rotation.z = A.th;
        hang.forEach((g, i) => { const d = (i ? 1 : -1) * (i ? S.d2 : S.d1); g.position.set(PV.x + d * Math.cos(A.th), PV.y + d * Math.sin(A.th) - 0.1, 0); g.w.forEach((b, k) => b.visible = k < (i ? S.n2 : S.n1)); });
        lb.el.textContent = 'M₁ = ' + fm(M1 * 0.1, 2) + ' N·m · M₂ = ' + fm(M2 * 0.1, 2) + ' N·m · ' + (M1 === M2 ? 'thanh cân bằng' : M1 > M2 ? 'nghiêng về bên trái' : 'nghiêng về bên phải'); return; }
      const R = S.d * 4.5, Mm = S.F * S.d; rim.scale.set(R, R, 1); spoke.scale.x = R; const act = S.go && A.t < 2; if (S.go) { A.t += dt; if (act) A.w += Mm * 0.9 * dt; A.ph += A.w * dt; } wh.rotation.z = A.ph;
      const c = Math.cos(A.ph), s = Math.sin(A.ph), e = V(c * R, s * R, 0), tn = V(-s, c, 0), o = wh.position, p1 = o.clone().add(e).add(V(0, 0, 0.3)), p2 = o.clone().sub(e).add(V(0, 0, 0.3)), k = act || !S.go ? S.F * 0.22 : 0;
      fa.put(p1, p1.clone().addScaledVector(tn, k)); fb.put(p2, p2.clone().addScaledVector(tn, -k));
      lb.el.textContent = 'M = F·d = ' + fm(Mm, 2) + ' N·m' + (S.go ? act ? ' · vô lăng quay nhanh dần' : ' · thôi tác dụng lực: quay đều' : '');
    } };
  },
});
})();
