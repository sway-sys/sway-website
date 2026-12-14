/* Vật lí 11 – Chương Điện trường: định luật Coulomb, điện trường, điện trường đều, điện thế và thế năng điện, tụ điện */
(function () {
'use strict';
const T = THREE, { V, clamp } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { tm, ball, basic, fm, nf, ANS } = Lab.k, { wall } = Lab.kb, { arrow, line, graph, side, noSh, SUB } = Lab.k10, { GR } = Lab.k11p;
const RED = 0xd9413a, BLU = 0x3f8fe0, GRY = 0x8f98a8, qc = q => q > 0 ? RED : q < 0 ? BLU : GRY, sg = q => (q > 0 ? '+' : q < 0 ? '−' : '') + Math.abs(q), sld = (...k) => h('div', {}, ...k);

/* ---------- Định luật Coulomb ---------- */
Lab.register({
  id: 'dinh-luat-coulomb', subject: SUB, group: GR + 'Lực tương tác giữa hai điện tích', icon: '⚡', title: 'Định luật Coulomb', desc: 'Hai quả cầu nhỏ tích điện hút hoặc đẩy nhau: lực tỉ lệ với tích độ lớn hai điện tích và tỉ lệ nghịch với bình phương khoảng cách',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { q1: 2, q2: -2, r: 6, show: false }, CY = 6.5, U = 0.6;
    wall(root); const b = [0, 1].map(() => { const m = ball(0.42, M(RED, 0.4)); root.add(m); return m; }), a = [0, 1].map(() => arrow(root, 0xffd84a, 0.07)), rl = line(root, 0xffffff, 0.012); noSh(root);
    const lq = [0, 1].map(() => ctx.label('', V())), lF = [0, 1].map(() => ctx.label('F', V(), 'yellow')), lr = ctx.label('', V()), lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4; const gr = graph(220, 84);
    const F = (r = S.r) => 9e9 * Math.abs(S.q1 * S.q2) * 1e-14 / (r / 100) ** 2;
    function paint() { const f = F(), pr = S.q1 * S.q2;
      lead(hud, paint, S, [], 'F = k·|q₁·q₂| / r²      k = 9·10⁹ N·m²/C²',
        `Hai quả cầu nhỏ mang điện tích q₁ = ${sg(S.q1)}·10⁻⁷ C và q₂ = ${sg(S.q2)}·10⁻⁷ C đặt cách nhau ${S.r} cm trong không khí. <b>Dự đoán: chúng hút hay đẩy nhau? Tăng khoảng cách gấp đôi thì lực thay đổi mấy lần? Lực tác dụng lên hai quả cầu có bằng nhau không?</b>`,
        (pr === 0 ? 'Một quả cầu không mang điện nên trong mô hình điện tích điểm <b>không có lực tương tác</b>. ' : `Hai điện tích ${pr > 0 ? '<b>cùng dấu thì đẩy nhau</b>' : '<b>trái dấu thì hút nhau</b>'}. F = 9·10⁹ × ${Math.abs(S.q1)}·10⁻⁷ × ${Math.abs(S.q2)}·10⁻⁷ / ${fm(S.r / 100, 2)}² ≈ <b>${fm(f, f < 0.1 ? 3 : 2)} N</b>. `) + 'Lực tỉ lệ thuận với <b>tích độ lớn hai điện tích</b>, tỉ lệ nghịch với <b>bình phương khoảng cách</b> (r gấp đôi thì F giảm 4 lần). Hai lực có cùng độ lớn, ngược chiều, nằm trên đường thẳng nối hai điện tích.',
        [], side([hS('Điện tích q₁', -4, 4, 1, S.q1, x => { S.q1 = x; paint(); }, x => sg(x) + '·10⁻⁷ C'), hS('Điện tích q₂', -4, 4, 1, S.q2, x => { S.q2 = x; paint(); }, x => sg(x) + '·10⁻⁷ C'), hS('Khoảng cách r', 2, 10, 1, S.r, x => { S.r = x; paint(); }, x => x + ' cm')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Lực tương tác giữa hai điện tích', GR + 'Lực tương tác giữa hai điện tích');
    ui.p(P, '<b>Định luật Coulomb</b>: lực hút hay đẩy giữa hai điện tích điểm đặt trong chân không có phương trùng với đường thẳng nối hai điện tích, có độ lớn tỉ lệ thuận với tích độ lớn của hai điện tích và tỉ lệ nghịch với bình phương khoảng cách giữa chúng.');
    ui.eq(P, 'F = k·|q₁·q₂| / r²      k = 1/(4πε₀) = 9·10⁹ N·m²/C²');
    ui.note(P, 'Chiều dài mũi tên lực được vẽ theo căn bậc hai của độ lớn để nhìn rõ cả lực nhỏ. Đồ thị vẽ F theo r với hai điện tích đang chọn.');
    Lab.details(P, ANS, 'q₁ = +2·10⁻⁷ C, q₂ = −2·10⁻⁷ C, r = 6 cm: F = 0,10 N (hút nhau).<br>r = 3 cm → 0,40 N; r = 2 cm → 0,90 N.');
    paint();
    return { hudOnly: true, update() { const f = F(), pr = S.q1 * S.q2, x = [-S.r * U / 2, S.r * U / 2], L = pr ? Math.min(2.6, 1.3 * Math.sqrt(f)) + 0.25 : 0;
      [0, 1].forEach(i => { const q = i ? S.q2 : S.q1, out = i ? 1 : -1, d = pr > 0 ? out : -out, o = V(x[i] + d * 0.42, CY, 0.3); b[i].position.set(x[i], CY, 0); b[i].material.color.setHex(qc(q)); a[i].put(o, V(o.x + d * L, CY, 0.3));
        lq[i].el.textContent = 'q' + '₁₂'[i] + ' = ' + sg(q) + '·10⁻⁷ C'; lq[i].anchor.set(x[i], CY - 1.0, 0); lF[i].on = !!pr; lF[i].anchor.set(o.x + d * L, CY + 0.6, 0.3); });
      rl.put(V(x[0], CY - 1.75, 0), V(x[1], CY - 1.75, 0)); lr.el.textContent = 'r = ' + S.r + ' cm'; lr.anchor.set(0, CY - 2.2, 0);
      lb.el.textContent = pr ? 'F ≈ ' + fm(f, f < 0.1 ? 3 : 2) + ' N · ' + (pr > 0 ? 'đẩy nhau' : 'hút nhau') : 'Không có lực tương tác';
      const pts = []; for (let r = 2; r <= 10; r += 0.25) pts.push([r, Math.min(F(r), 4)]); gr.draw([{ pts, col: '#8a93ad' }, { pts: [[S.r, Math.min(f, 4)]], col: '#c8202f', dots: 1 }], 10, 0, 4, 'r (cm)', 'F (N)'); } };
  },
});

/* ---------- Khái niệm điện trường ---------- */
Lab.register({
  id: 'dien-truong', subject: SUB, group: GR + 'Khái niệm điện trường', icon: '🧭', title: 'Điện trường', desc: 'Các mũi tên chỉ hướng của vectơ cường độ điện trường quanh một hoặc hai điện tích điểm; đo cường độ điện trường tại điểm M',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, xm: 3, show: false }, CY = 6.4, MY = CY + 2.0, Q = 4e-9;
    const CH = [[[0, 1]], [[0, -1]], [[-2.5, 1], [2.5, -1]], [[-2.5, 1], [2.5, 1]]], NM = ['Q dương', 'Q âm', 'Hai điện tích trái dấu', 'Hai điện tích cùng dấu'];
    wall(root); const gp = []; for (let i = 0; i < 13; i++) for (let j = 0; j < 6; j++) gp.push({ x: -6.48 + i * 1.08, y: CY - 2.5 + j, a: arrow(root, 0x9fd6ff, 0.03) });
    const cb = [0, 1].map(() => { const m = ball(0.36, M(RED, 0.4)); root.add(m); return m; }), mp = ball(0.13, basic(0xffffff)), aM = arrow(root, 0xffd84a, 0.07); root.add(mp); noSh(root);
    const lc = [0, 1].map(() => ctx.label('', V())), lM = ctx.label('M', V()), lE = ctx.label('E', V(), 'yellow'), lb = ctx.label('', V(0, 9.75, 0), 'red'); lb.pri = 4;
    const fld = (x, y) => { let ex = 0, ey = 0; CH[S.k].forEach(c => { const dx = x - c[0], dy = y - CY, r = Math.hypot(dx, dy) || 1e-6, e = 9e9 * Q / (r / 100) ** 2 * c[1]; ex += e * dx / r; ey += e * dy / r; }); return [ex, ey, Math.hypot(ex, ey)]; };
    function paint() { const c = CH[S.k], e = fld(S.xm, MY);
      cb.forEach((m, i) => { m.visible = lc[i].on = i < c.length; if (i < c.length) { m.position.set(c[i][0], CY, 0); m.material.color.setHex(qc(c[i][1])); lc[i].el.textContent = (c[i][1] > 0 ? '+' : '−') + '4 nC'; lc[i].anchor.set(c[i][0], CY - 0.85, 0); } });
      gp.forEach(g => { const f = fld(g.x, g.y), near = c.some(q => Math.hypot(g.x - q[0], g.y - CY) < 0.75), L = near ? 0 : clamp(0.3 + 0.25 * Math.log10(f[2] / 2000), 0.25, 0.85), ux = f[0] / f[2], uy = f[1] / f[2]; g.a.put(V(g.x - ux * L / 2, g.y - uy * L / 2, 0), V(g.x + ux * L / 2, g.y + uy * L / 2, 0)); });
      lead(hud, paint, S, NM.map((n, i) => [n, () => { S.k = i; }, S.k === i ? 'on' : '']), 'E = F / q      Điện tích điểm: E = k·|Q| / r²',
        'Mỗi mũi tên xanh chỉ hướng của lực điện tác dụng lên một điện tích thử dương đặt tại đó (mũi tên dài hơn: điện trường mạnh hơn). Mũi tên vàng là vectơ cường độ điện trường tại M. <b>Dự đoán: điện trường hướng ra xa hay hướng về điện tích dương, điện tích âm? Càng xa điện tích thì điện trường thay đổi thế nào?</b>',
        `<b>Điện trường</b> tồn tại quanh điện tích và tác dụng lực điện lên điện tích khác đặt trong nó. Vectơ cường độ điện trường <b>hướng ra xa điện tích dương, hướng về điện tích âm</b>; độ lớn E = k·|Q|/r² giảm nhanh khi ra xa. ` + (c.length > 1 ? 'Khi có nhiều điện tích, điện trường tại mỗi điểm là <b>tổng vectơ</b> các điện trường thành phần. ' : '') + `Tại M: E ≈ <b>${nf(e[2])} V/m</b>. Đường sức điện đi ra từ điện tích dương và kết thúc ở điện tích âm.`,
        [], sld(hS('Vị trí điểm M', -6, 6, 0.5, S.xm, x => { S.xm = x; paint(); }, x => fm(x) + ' cm'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Khái niệm điện trường', GR + 'Khái niệm điện trường');
    ui.p(P, '<b>Điện trường</b> là dạng vật chất bao quanh điện tích và truyền tương tác giữa các điện tích. <b>Cường độ điện trường</b> tại một điểm đặc trưng cho tác dụng lực của điện trường tại điểm đó.');
    ui.eq(P, 'E = F / q  (V/m)      E = k·|Q| / r²');
    ui.note(P, 'Tỉ lệ: 1 đơn vị trên hình ứng với 1 cm. Chiều dài mũi tên xanh chỉ tăng chậm theo độ lớn để nhìn được cả vùng điện trường yếu.');
    Lab.details(P, ANS, 'Q = 4 nC: cách 2 cm → E = 90 000 V/m; cách 4 cm → 22 500 V/m; cách 6 cm → 10 000 V/m.<br>Hai điện tích trái dấu: ở giữa hai điện tích, điện trường hướng từ dương sang âm và mạnh nhất.');
    paint();
    return { hudOnly: true, update() { const e = fld(S.xm, MY), m = V(S.xm, MY, 0.2), tip = m.clone().add(V(e[0] / e[2] * 1.4, e[1] / e[2] * 1.4, 0)); mp.position.copy(m); aM.put(m, tip); lM.anchor.set(S.xm - 0.5, MY + 0.35, 0.2); lE.anchor.copy(tip).add(V(0.45, 0.3, 0));
      lb.el.textContent = 'Tại M: E ≈ ' + nf(e[2]) + ' V/m'; } };
  },
});

/* ---------- Điện trường đều ---------- */
Lab.register({
  id: 'dien-truong-deu', subject: SUB, group: GR + 'Điện trường đều', icon: '🟰', title: 'Điện trường đều', desc: 'Hạt mang điện bay vào khoảng giữa hai bản phẳng tích điện trái dấu bị lệch theo quỹ đạo parabol; E = U/d',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { neg: 1, U: 200, go: false, show: false }, A = { t: 0 }, YT = 8.3, YB = 4.7, CY = 6.5, XS = -6.6, VX = 4.6, GAP = 1.7;
    wall(root); root.add(Lab.box(10, 0.22, 2, M(RED, 0.5), 0, YT + 0.11, 0, 0.04), Lab.box(10, 0.22, 2, M(BLU, 0.5), 0, YB - 0.11, 0, 0.04));
    for (let i = 0; i < 9; i++) { const a = arrow(root, 0x5f79c9, 0.025); a.put(V(-4.4 + i * 1.1, YT - 0.25, -0.4), V(-4.4 + i * 1.1, YB + 0.25, -0.4)); }
    const pt = ball(0.16, basic(0xffd84a)), tr = Array.from({ length: 70 }, () => { const m = ball(0.045, basic(0xffffff)); m.visible = false; root.add(m); return m; }), aF = arrow(root, 0xff5a4a, 0.06); root.add(pt); noSh(root);
    ctx.label('Bản dương  + + + + +', V(0, YT + 0.8, 0), 'red'); ctx.label('Bản âm  − − − − −', V(0, YB - 0.8, 0), 'blue'); const lF = ctx.label('F', V(), 'red'), lb = ctx.label('', V(0, 9.85, 0), 'red'); lb.pri = 4;
    const at = t => { const x = XS + VX * t, t1 = (-5 - XS) / VX, t2 = (5 - XS) / VX, tc = t2 - t1, k = (S.neg ? 1 : -1) * 0.003 * S.U; let y = CY;
      if (t > t1) { const u = (Math.min(t, t2) - t1) / tc; y += k * u * u; if (t > t2) y += 2 * k * (t - t2) / tc; } return [x, y]; };
    function paint() { const E = S.U / 0.04;
      lead(hud, paint, S, [['Electron (điện tích âm)', () => { S.neg = 1; S.go = false; A.t = 0; }, S.neg ? 'on' : ''], ['Hạt mang điện dương', () => { S.neg = 0; S.go = false; A.t = 0; }, S.neg ? '' : 'on']], 'Điện trường đều: E = U / d',
        `Hai bản phẳng song song cách nhau d = 4 cm, hiệu điện thế U = ${S.U} V. Các mũi tên chỉ hướng điện trường giữa hai bản. Một ${S.neg ? 'electron' : 'hạt mang điện dương'} bay vào theo phương ngang. <b>Dự đoán: hạt lệch về bản nào? Quỹ đạo có dạng gì? Tăng U thì độ lệch thay đổi thế nào?</b>`,
        `Giữa hai bản, điện trường <b>đều</b>: vectơ cường độ điện trường tại mọi điểm cùng phương, cùng chiều (từ bản dương sang bản âm), cùng độ lớn E = U/d = ${S.U}/0,04 = <b>${nf(E)} V/m</b>. Lực điện F = |q|·E không đổi, vuông góc với vận tốc ban đầu nên hạt chuyển động như <b>vật bị ném ngang</b>: quỹ đạo là một nhánh <b>parabol</b>, lệch về phía ${S.neg ? '<b>bản dương</b> (electron mang điện âm)' : '<b>bản âm</b>'}. U càng lớn thì hạt lệch càng nhiều.`,
        [[S.go ? '↺ Đưa hạt về đầu' : '▶ Bắn hạt vào', () => { S.go = !S.go; A.t = 0; }, 'pri']], sld(hS('Hiệu điện thế U giữa hai bản', 100, 500, 100, S.U, x => { S.U = x; S.go = false; A.t = 0; paint(); }, x => x + ' V'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Điện trường đều', GR + 'Điện trường đều');
    ui.p(P, '<b>Điện trường đều</b> có cường độ điện trường tại mọi điểm như nhau; đường sức là những đường thẳng song song cách đều. Điện trường giữa hai bản phẳng rộng, song song, tích điện trái dấu là điện trường đều.');
    ui.eq(P, 'E = U / d      F = |q|·E');
    ui.note(P, 'Ứng dụng: ống phóng tia điện tử của dao động kí, máy in phun, máy lọc bụi tĩnh điện. Chuyển động trong hình được quay chậm rất nhiều lần.');
    Lab.details(P, ANS, 'd = 4 cm: U = 100 V → E = 2 500 V/m; 200 V → 5 000 V/m; 500 V → 12 500 V/m.<br>Ra khỏi vùng giữa hai bản, hạt không còn chịu lực điện nên bay thẳng.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt; const tm2 = (7.4 - XS) / VX, t = Math.min(A.t, tm2), p = at(t), ins = p[0] > -5 && p[0] < 5, d = S.neg ? 1 : -1;
      pt.position.set(p[0], p[1], 0); tr.forEach((m, i) => { const ti = tm2 * i / 69; m.visible = ti <= t; const q = at(ti); m.position.set(q[0], q[1], 0); });
      aF.put(V(p[0], p[1], 0.2), ins ? V(p[0], p[1] + d * 1.1, 0.2) : V(p[0], p[1], 0.2)); lF.on = ins; lF.anchor.set(p[0] + 0.45, p[1] + d * 1.1, 0.2);
      lb.el.textContent = 'E = U/d = ' + nf(S.U / 0.04) + ' V/m · ' + (ins ? 'hạt đang ở trong điện trường' : S.go && t > 1 ? 'hạt đã ra khỏi điện trường' : 'hạt chưa vào điện trường'); } };
  },
});

/* ---------- Thế năng điện, điện thế ---------- */
Lab.register({
  id: 'dien-the-the-nang', subject: SUB, group: GR + 'Thế năng điện. Điện thế', icon: '🔺', title: 'Điện thế và thế năng điện', desc: 'Dịch chuyển một điện tích trong điện trường đều giữa hai bản: công của lực điện, thế năng điện và điện thế tại từng điểm',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { neg: 0, x: 2, show: false }, CY = 6.5, XL = -5, UU = 200, EE = 2000;
    wall(root); root.add(Lab.box(0.22, 4.6, 2, M(RED, 0.5), XL - 0.11, CY, 0, 0.04), Lab.box(0.22, 4.6, 2, M(BLU, 0.5), XL + 10.11, CY, 0, 0.04));
    for (let j = 0; j < 5; j++) { const a = arrow(root, 0x5f79c9, 0.025); a.put(V(XL + 0.3, CY - 1.8 + j * 0.9, -0.4), V(XL + 9.7, CY - 1.8 + j * 0.9, -0.4)); }
    [0, 2, 4, 6, 8, 10].forEach(c => { const s = Lab.textSprite(c + '', { size: 0.26 }); s.position.set(XL + c, CY - 2.75, 0.3); root.add(s); });
    const qb = ball(0.26, M(RED, 0.4)), aF = arrow(root, 0xffd84a, 0.07); root.add(qb); noSh(root);
    ctx.label('Bản dương · V = 200 V', V(XL - 0.1, CY + 2.9, 0), 'red'); ctx.label('Bản âm · V = 0', V(XL + 10.1, CY + 2.9, 0), 'blue'); ctx.label('cm', V(XL + 11, CY - 2.75, 0.3)); const lF = ctx.label('F', V(), 'yellow'), lb = ctx.label('', V(0, 9.9, 0), 'red'); lb.pri = 4; const gr = graph(220, 84);
    function paint() { const q = S.neg ? -2 : 2, Vm = UU * (1 - S.x / 10), W = q * 1e-6 * Vm * 1000, Aw = q * 1e-6 * (UU - Vm) * 1000;
      lead(hud, paint, S, [['Điện tích q = +2 μC', () => { S.neg = 0; }, S.neg ? '' : 'on'], ['Điện tích q = −2 μC', () => { S.neg = 1; }, S.neg ? 'on' : '']], 'A = q·E·d      W<sub>M</sub> = q·V<sub>M</sub>      U<sub>MN</sub> = V<sub>M</sub> − V<sub>N</sub>',
        `Hai bản cách nhau 10 cm, E = 2 000 V/m, mốc điện thế ở bản âm. Dịch q từ bản dương tới M. <b>Dự đoán: lực điện sinh công dương hay âm? Điện thế và thế năng điện thay đổi thế nào dọc theo đường sức?</b>`,
        `Công của lực điện: A = q·E·d = <b>${fm(Aw, 2)} mJ</b>, <b>không phụ thuộc hình dạng đường đi</b>. Điện thế tại M: V<sub>M</sub> = <b>${fm(Vm, 0)} V</b>, <b>giảm dần theo chiều đường sức</b>. Thế năng điện W<sub>M</sub> = q·V<sub>M</sub> = <b>${fm(W, 2)} mJ</b>. ` + (S.neg ? 'Điện tích âm: lực điện sinh <b>công âm</b>, thế năng tăng.' : 'Điện tích dương: lực điện sinh <b>công dương</b>, thế năng giảm.'),
        [], side([hS('Vị trí điểm M (cách bản dương)', 0, 10, 0.5, S.x, x => { S.x = x; paint(); }, x => fm(x) + ' cm')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Thế năng điện. Điện thế', GR + 'Thế năng điện. Điện thế');
    ui.p(P, '<b>Thế năng điện</b> của điện tích q tại M đặc trưng cho khả năng sinh công của điện trường khi đặt q tại M. <b>Điện thế</b> tại M đặc trưng cho điện trường về phương diện tạo ra thế năng: V<sub>M</sub> = W<sub>M</sub> / q = A<sub>M∞</sub> / q.');
    ui.eq(P, 'A<sub>MN</sub> = q·E·d = W<sub>M</sub> − W<sub>N</sub> = q·U<sub>MN</sub><br>U<sub>MN</sub> = V<sub>M</sub> − V<sub>N</sub>      E = U / d');
    ui.note(P, 'Đồ thị vẽ điện thế theo khoảng cách tới bản dương: một đường thẳng dốc xuống, độ dốc bằng cường độ điện trường.');
    Lab.details(P, ANS, 'q = +2 μC đi từ bản dương tới M cách 2 cm: A = 2·10⁻⁶ × 2 000 × 0,02 = 0,08 mJ; V = 160 V; W = 0,32 mJ.<br>Tới bản âm: A = 0,40 mJ; V = 0; W = 0.');
    paint();
    return { hudOnly: true, update() { const q = S.neg ? -2 : 2, Vm = UU * (1 - S.x / 10), p = V(XL + S.x, CY, 0.3), d = S.neg ? -1 : 1; qb.position.copy(p); qb.material.color.setHex(qc(q)); aF.put(p.clone().add(V(d * 0.28, 0, 0)), p.clone().add(V(d * 1.6, 0, 0))); lF.anchor.set(p.x + d * 1.6, CY + 0.6, 0.3);
      lb.el.textContent = 'Tại M: V = ' + fm(Vm, 0) + ' V · thế năng W = ' + fm(q * 1e-6 * Vm * 1000, 2) + ' mJ';
      gr.draw([{ pts: [[0, UU], [10, 0]], col: '#8a93ad' }, { pts: [[S.x, Vm]], col: '#c8202f', dots: 1 }], 10, 0, 200, 'x (cm)', 'V (V)'); } };
  },
});

/* ---------- Tụ điện ---------- */
Lab.register({
  id: 'tu-dien', subject: SUB, group: GR + 'Tụ điện', icon: '🔋', title: 'Tụ điện', desc: 'Nạp điện cho tụ từ nguồn rồi cho tụ phóng điện qua bóng đèn: điện tích Q = C·U và năng lượng W = ½·C·U²',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { C: 1, U: 6, mode: 0, show: false }, A = { q: 0, I: 0 }, CC = [100, 220, 470], QM = 470 * 12 / 1000, YT = 8.6, YB = 4.3, CY = 6.45, NB = 22;
    wall(root); const wr = (a, b) => line(root, 0xdfe6f5, 0.035).put(a, b);
    wr(V(-6, YT, 0), V(5, YT, 0)); wr(V(-6, YB, 0), V(5, YB, 0)); wr(V(-6, YT, 0), V(-6, CY + 0.9, 0)); wr(V(-6, YB, 0), V(-6, CY - 0.9, 0)); wr(V(0, YT, 0), V(0, CY + 0.42, 0)); wr(V(0, YB, 0), V(0, CY - 0.42, 0)); wr(V(5, YT, 0), V(5, CY + 0.5, 0)); wr(V(5, YB, 0), V(5, CY - 0.5, 0));
    root.add(Lab.box(1.1, 1.8, 0.9, M(0x2b3140, 0.5), -6, CY, 0, 0.08), Lab.box(0.5, 0.2, 0.5, M(0xd9a05a, 0.5), -6, CY + 0.95, 0, 0.04), Lab.box(3, 0.14, 1.6, M(0xc9d2e2, 0.4), 0, CY + 0.42, 0, 0.03), Lab.box(3, 0.14, 1.6, M(0xc9d2e2, 0.4), 0, CY - 0.42, 0, 0.03));
    const bulb = ball(0.5, new T.MeshBasicMaterial({ color: 0x555a66 }), 5, CY, 0), sw1 = line(root, 0xffd84a, 0.05), sw2 = line(root, 0xffd84a, 0.05), pos = Array.from({ length: NB }, (_, i) => { const m = ball(0.085, basic(0xff5a4a), -1.3 + (i % 11) * 0.26, CY + 0.58, i < 11 ? 0.35 : -0.35); root.add(m); return m; }), neg = Array.from({ length: NB }, (_, i) => { const m = ball(0.085, basic(0x4aa3ff), -1.3 + (i % 11) * 0.26, CY - 0.58, i < 11 ? 0.35 : -0.35); root.add(m); return m; }); root.add(bulb); noSh(root);
    ctx.label('Nguồn điện', V(-6, CY - 1.5, 0)); ctx.label('Tụ điện', V(1.9, CY, 0)); ctx.label('Bóng đèn', V(5, CY - 1.15, 0)); const lb = ctx.label('', V(0, 9.5, 0), 'red'); lb.pri = 4;
    function paint() { const C = CC[S.C], Q = C * S.U / 1000, W = 0.5 * C * 1e-6 * S.U * S.U * 1000;
      lead(hud, paint, S, [['Nạp điện', () => { S.mode = 1; }, S.mode === 1 ? 'on' : ''], ['Phóng điện qua đèn', () => { S.mode = 2; }, S.mode === 2 ? 'on' : ''], ['Ngắt mạch', () => { S.mode = 0; }, S.mode === 0 ? 'on' : '']], 'Q = C·U      W = ½·C·U² = Q² / (2C)',
        `Tụ điện ${C} μF gồm hai bản kim loại đặt gần nhau, ngăn cách bởi lớp điện môi. Nối tụ với nguồn ${S.U} V để nạp, rồi chuyển sang cho tụ phóng điện qua bóng đèn. <b>Dự đoán: sau khi ngắt khỏi nguồn, tụ còn giữ điện tích không? Đèn sáng thế nào khi tụ phóng điện? Muốn đèn lóe sáng mạnh hơn thì thay đổi gì?</b>`,
        `Khi nạp, hai bản tụ tích điện <b>trái dấu, cùng độ lớn</b>: Q = C·U = ${C}·10⁻⁶ × ${S.U} = <b>${fm(Q, 2)} mC</b>. Ngắt khỏi nguồn, tụ vẫn <b>giữ điện tích</b> và dự trữ năng lượng điện trường W = ½·C·U² = <b>${fm(W, 1)} mJ</b>. Khi phóng điện, năng lượng này chuyển thành quang năng và nhiệt: đèn <b>lóe sáng rồi tắt dần</b>. Điện dung hoặc hiệu điện thế nạp càng lớn thì tụ tích được càng nhiều điện tích và năng lượng (đèn flash máy ảnh, máy khử rung tim).`,
        [], sld(hS('Hiệu điện thế của nguồn', 2, 12, 2, S.U, x => { S.U = x; paint(); }, x => x + ' V'), hS('Điện dung C của tụ', 0, 2, 1, S.C, x => { S.C = x; A.q = 0; paint(); }, x => CC[x] + ' μF'))); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Tụ điện', GR + 'Tụ điện');
    ui.p(P, '<b>Tụ điện</b> là hệ hai vật dẫn đặt gần nhau và ngăn cách bằng một lớp cách điện, dùng để tích điện và phóng điện trong mạch. <b>Điện dung</b> C = Q/U (đơn vị fara, F) cho biết khả năng tích điện của tụ.');
    ui.eq(P, 'C = Q / U      W = ½·C·U²<br>Ghép nối tiếp: 1/C = 1/C₁ + 1/C₂      Ghép song song: C = C₁ + C₂');
    ui.note(P, 'Số chấm đỏ, xanh trên hai bản tỉ lệ với điện tích của tụ. Quá trình nạp và phóng điện được quay chậm.');
    Lab.details(P, ANS, 'C = 220 μF, U = 6 V: Q = 1,32 mC; W ≈ 4,0 mJ.<br>C = 470 μF, U = 12 V: Q = 5,64 mC; W ≈ 33,8 mJ.');
    paint();
    return { hudOnly: true, update(dt) { const C = CC[S.C], tg = C * S.U / 1000 / QM; if (S.mode === 1) A.q += (tg - A.q) * Math.min(1, dt * 2.5); if (S.mode === 2) { const dq = A.q * Math.min(1, dt * 1.3); A.I = dq / Math.max(dt, 1e-3); A.q -= dq; } else A.I = 0;
      const n = Math.round(NB * A.q), Uc = A.q * QM * 1000 / C, br = clamp(A.I * 2.2, 0, 1); pos.forEach((m, i) => m.visible = i < n); neg.forEach((m, i) => m.visible = i < n); bulb.material.color.setRGB(0.33 + 0.67 * br, 0.35 + 0.55 * br, 0.4 - 0.2 * br); bulb.scale.setScalar(1 + 0.25 * br);
      sw1.put(V(-3, YT, 0.1), S.mode === 1 ? V(-2, YT, 0.1) : V(-2.15, YT + 0.6, 0.1)); sw2.put(V(2.6, YT, 0.1), S.mode === 2 ? V(3.6, YT, 0.1) : V(3.45, YT + 0.6, 0.1));
      lb.el.textContent = 'U tụ = ' + fm(Uc) + ' V · Q = ' + fm(A.q * QM, 2) + ' mC · W = ' + fm(0.5 * C * 1e-6 * Uc * Uc * 1000, 1) + ' mJ'; } };
  },
});
})();
