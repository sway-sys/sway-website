/* Vật lí 10 – Công, cơ năng, động lượng, chuyển động tròn, biến dạng của vật rắn */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { tm, tabs, ball, basic, fm, ANS, D2R } = Lab.k, { wall } = Lab.kb, { arrow, line, graph, side, dots, table, cart, noSh, G, SUB, GR } = Lab.k10;

/* ---------- Lực cản của chất lưu ---------- */
Lab.register({
  id: 'luc-can-chat-luu', subject: SUB, group: GR + 'Lực cản và lực nâng', icon: '🪂', title: 'Lực cản của chất lưu', desc: 'Viên bi rơi trong không khí và trong chất lỏng nhớt: lực cản tăng theo tốc độ, vật đạt tốc độ giới hạn rồi rơi đều',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { liq: 0, go: false, show: false }, A = { t: 0 }, YT = 9.0, YB = 3.5, U = YT - YB - 0.3, XA = -4.6, XL = -1.6, VT = [0.6, 0.25], TAU = [0.08, 0.04], COL = [0xe9b83a, 0xcfe6ff], NM = ['Dầu ăn', 'Glycerol (nhớt hơn)'];
    wall(root); const mid = (YT + YB) / 2, lq = Lab.cyl(0.62, YT - YB + 0.25, tm(COL[0], 0.42), XL, mid - 0.1, 0, 28); root.add(lq);
    [XA, XL].forEach(x => root.add(Lab.cyl(0.7, YT - YB + 0.7, tm(0xbfe0ff, 0.12), x, mid + 0.1, 0, 28), Lab.cyl(0.78, 0.16, M(0x39456b, 0.6), x, YB - 0.33, 0, 28)));
    const bA = ball(0.17, Lab.mat.metal(0xb9c2cf, 0.3)), bL = ball(0.17, Lab.mat.metal(0xb9c2cf, 0.3)), aP = arrow(root, 0xff5a4a, 0.07), aC = arrow(root, 0x6fd0ff, 0.07); root.add(bA, bL); noSh(root);
    ctx.label('Không khí', V(XA, YT + 0.95, 0)); const lL = ctx.label('', V(XL, YT + 0.95, 0)), lP = ctx.label('P', V(), 'red'), lC = ctx.label('F cản', V(), 'blue'), lb = ctx.label('', V(3.6, 8.3, 0), 'red'); lb.pri = 4; const gr = graph(220, 76);
    const vl = t => VT[S.liq] * (1 - Math.exp(-t / TAU[S.liq])), yl = t => VT[S.liq] * (t - TAU[S.liq] * (1 - Math.exp(-t / TAU[S.liq])));
    function paint() { lq.material.color.set(COL[S.liq]); lL.el.textContent = NM[S.liq];
      lead(hud, paint, S, NM.map((n, i) => [n, () => { S.liq = i; S.go = false; A.t = 0; }, S.liq === i ? 'on' : '']), 'Lực cản tăng theo tốc độ → tốc độ giới hạn',
        'Thả cùng lúc hai viên bi thép: một viên rơi trong không khí, một viên rơi trong ống chất lỏng cao 1 m (mũi tên đỏ: trọng lực, xanh: lực cản). <b>Dự đoán: bi trong chất lỏng có rơi nhanh dần mãi không? Chất lỏng nhớt hơn thì sao?</b>',
        `Lúc mới thả lực cản gần bằng 0, bi rơi nhanh dần. Tốc độ càng lớn thì <b>lực cản càng lớn</b>; khi lực cản (cùng lực đẩy Archimedes) <b>cân bằng với trọng lực</b>, bi <b>rơi đều với tốc độ giới hạn</b> (ở đây ≈ ${fm(VT[S.liq], 2)} m/s; chất lỏng nhớt hơn thì nhỏ hơn). Lực cản phụ thuộc <b>hình dạng và tốc độ</b> của vật: người nhảy dù, hạt mưa cũng đạt tốc độ giới hạn.`,
        [[S.go ? '↺ Đưa về vị trí đầu' : '▶ Thả hai viên bi', () => { S.go = !S.go; A.t = 0; }, 'pri']], h('div', { style: 'display:flex;justify-content:flex-end' }, gr.el)); }
    ctx.view([0, 6, 26], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Lực cản và lực nâng của chất lưu', GR + 'Lực cản và lực nâng');
    ui.p(P, '<b>Chất lưu</b> là chất lỏng và chất khí. Vật chuyển động trong chất lưu chịu <b>lực cản</b> ngược hướng chuyển động; lực này tăng khi tốc độ tăng.');
    ui.note(P, '<b>Lực nâng</b>: lực chất lưu tác dụng lên vật theo hướng vuông góc với dòng chảy hoặc hướng lên, giúp máy bay bay, tàu thuyền nổi, khí cầu lơ lửng. Tốc độ giới hạn trong mô phỏng là giá trị minh họa; chuyển động được quay chậm.');
    Lab.details(P, ANS, 'Trong không khí viên bi rơi gần như tự do (lực cản rất nhỏ so với trọng lượng).<br>Trong chất lỏng: nhanh dần trong thời gian rất ngắn rồi rơi đều; đồ thị v – t cong rồi nằm ngang.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt * 0.35; const t = A.t, yA = Math.min(0.5 * G * t * t, 1), y = Math.min(yl(t), 1), v = y < 1 ? vl(t) : 0, tm2 = 1 / VT[S.liq] + TAU[S.liq];
      bA.position.set(XA, YT - yA * U, 0); bL.position.set(XL, YT - y * U, 0); const p = V(XL, YT - y * U, 0.75), k = y < 1 ? vl(t) / VT[S.liq] : 1;
      aP.put(p.clone().add(V(0.12, 0, 0)), p.clone().add(V(0.12, -1.3, 0))); aC.put(p.clone().add(V(-0.12, 0, 0)), p.clone().add(V(-0.12, 1.3 * k, 0))); lP.anchor.copy(p).add(V(0.95, -1.2, 0)); lC.on = k > 0.2; lC.anchor.copy(p).add(V(-1.0, 1.3 * k, 0));
      lb.el.textContent = !S.go ? 'Hai viên bi ở cùng độ cao' : y >= 1 ? 'Bi đã chạm đáy' : 'Trong chất lỏng: v = ' + fm(v, 2) + ' m/s' + (k > 0.97 ? ' · rơi đều (tốc độ giới hạn)' : ' · đang nhanh dần');
      const tt = Math.min(t, tm2), pl = [], pa = []; for (let i = 0; i <= 40; i++) { const ti = tt * i / 40; pl.push([ti, vl(ti)]); if (G * ti <= 0.8) pa.push([ti, G * ti]); }
      gr.draw([{ pts: pa, col: '#8a93ad' }, { pts: pl, col: '#c8202f' }], Math.ceil(tm2 * 2) / 2, 0, 0.8, 't (s)', 'v (m/s)'); } };
  },
});

/* ---------- Công của lực ---------- */
Lab.register({
  id: 'cong-cua-luc', subject: SUB, group: GR + 'Năng lượng và công', icon: '📦', title: 'Công của lực', desc: 'Kéo thùng hàng bằng lực hợp với hướng dịch chuyển một góc α: công phát động, công cản, lực không sinh công',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { F: 60, al: 30, go: false, show: false }, A = { t: 0 }, B = 2.3, X0 = -5, U = 2, D = 4;
    table(root, B); const box = Lab.box(1.5, 1.2, 1.3, M(0xd9a05a, 0.7), 0, 0, 0, 0.06); root.add(box);
    const aF = arrow(root, 0xff5a4a, 0.09), aC = arrow(root, 0xffd84a, 0.06), aD = arrow(root, 0xffffff, 0.06), lF = ctx.label('F', V(), 'red'), lD = ctx.label('độ dịch chuyển d', V()), lb = ctx.label('', V(0, 7.5, 0), 'red'); lb.pri = 4;
    for (let k = 0; k <= 4; k++) { const s = Lab.textSprite(k + ' m', { size: 0.3 }); s.position.set(X0 + k * U, B + 0.2, 2.2); root.add(s); }
    function paint() { const c = Math.cos(S.al * D2R), W = S.F * D * c, kind = Math.abs(c) < 1e-9 ? 'lực <b>không sinh công</b> (vuông góc với hướng dịch chuyển)' : c > 0 ? '<b>công phát động</b> (A > 0)' : '<b>công cản</b> (A < 0)';
      lead(hud, paint, S, [], 'A = F·d·cosα', `Thùng hàng dịch chuyển 4 m sang phải. Trong lúc đó có lực F = ${S.F} N tác dụng lên thùng, hợp với hướng dịch chuyển góc α = ${S.al}°. Mũi tên vàng là thành phần của F theo phương dịch chuyển. <b>Dự đoán: với góc nào lực sinh công lớn nhất? Khi nào lực không sinh công? Khi nào công mang giá trị âm?</b>`,
        `A = F·d·cosα = ${S.F} × 4 × cos${S.al}° ≈ <b>${fm(Math.abs(W) < 1e-6 ? 0 : W, 0)} J</b>: ${kind}. Chỉ <b>thành phần của lực theo phương dịch chuyển</b> mới sinh công. α < 90°: công dương, lực truyền năng lượng cho vật; α = 90°: công bằng 0 (ví dụ trọng lực khi vật đi ngang); α > 90°: công âm, lực lấy bớt năng lượng của vật (ví dụ lực ma sát). <b>Công là số đo phần năng lượng được truyền hoặc chuyển hóa</b> khi thực hiện công.`,
        [[S.go ? '↺ Về vị trí đầu' : '▶ Cho thùng dịch chuyển', () => { S.go = !S.go; A.t = 0; }, 'pri']],
        h('div', {}, hS('Góc α giữa lực và hướng dịch chuyển', 0, 180, 15, S.al, x => { S.al = x; paint(); }, x => x + '°'), hS('Độ lớn lực F', 20, 100, 20, S.F, x => { S.F = x; paint(); }, x => x + ' N'))); }
    ctx.view([0, 5.2, 23], [0, 3.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Công của lực', GR + 'Năng lượng và công');
    ui.p(P, 'Năng lượng có thể truyền từ vật này sang vật khác bằng cách <b>thực hiện công</b>. Công suất P = A / t cho biết tốc độ thực hiện công.');
    ui.eq(P, 'A = F·d·cosα  (J)    P = A / t  (W)');
    ui.note(P, 'Thùng còn chịu các lực khác (trọng lực, phản lực, ma sát, lực đẩy khác) nên vẫn dịch chuyển sang phải ngay cả khi F hướng ngược lại.');
    Lab.details(P, ANS, 'F = 60 N, d = 4 m: α = 0° → 240 J; 30° → ≈ 208 J; 60° → 120 J; 90° → 0; 120° → −120 J; 180° → −240 J.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t = Math.min(1, A.t + dt / 4); const d = D * smooth(A.t), x = X0 + d * U, r = S.al * D2R, k = S.F * 0.032, o = V(x, B + 0.75, 0.8), tip = o.clone().add(V(k * Math.cos(r), k * Math.sin(r), 0));
      box.position.set(x, B + 0.6, 0); aF.put(o, tip); aC.put(o.clone().add(V(0, 0, 0.1)), o.clone().add(V(k * Math.cos(r), 0, 0.1))); aD.put(V(X0, B + 0.12, 1.4), V(x, B + 0.12, 1.4)); lF.anchor.copy(tip).add(V(0.2, 0.45, 0)); lD.on = d > 0.4; lD.anchor.set((X0 + x) / 2, B + 0.5, 1.4);
      const W = S.F * d * Math.cos(r); lb.el.textContent = 'd = ' + fm(d) + ' m · A = F·d·cosα = ' + fm(Math.abs(W) < 1e-6 ? 0 : W, 0) + ' J'; } };
  },
});

/* ---------- Cơ năng của con lắc ---------- */
Lab.register({
  id: 'con-lac-co-nang', subject: SUB, group: GR + 'Cơ năng', icon: '🕰️', title: 'Bảo toàn cơ năng', desc: 'Con lắc đơn dao động: động năng và thế năng chuyển hóa qua lại; có lực cản thì cơ năng giảm dần',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { a0: 40, fr: false, go: false, show: false }, A = { th: 0, om: 0 }, PV = V(-2.6, 9.3, 0), L = 5.4, m = 0.5, BY = 3.5, SC = 1.75;
    wall(root); root.add(Lab.box(4, 0.25, 0.8, M(0x8f98a8, 0.5), PV.x, PV.y + 0.12, 0, 0.04));
    const bob = ball(0.32, Lab.mat.metal(0xd9413a, 0.3)), str = line(root, 0xffffff, 0.025), ref = line(root, 0xffffff, 0.012); root.add(bob); ref.put(PV, V(PV.x, PV.y - L - 0.4, 0));
    const BAR = [['Wđ', 0xd9413a], ['Wt', 0x3f8fe0], ['Nhiệt', 0xd9a93a]].map((b, i) => { const k = Lab.box(0.9, 1, 0.9, M(b[1], 0.5), 3.0 + i * 1.5, BY, 0, 0.04); root.add(k); return { m: k, l: ctx.label('', V()), n: b[0] }; }); root.add(Lab.box(5.2, 0.12, 1.4, M(0x39456b, 0.8), 4.5, BY - 0.06, 0, 0.03)); noSh(root);
    const lb = ctx.label('', V(), 'red'); lb.pri = 4;
    function paint() { const E = m * G * (1 - Math.cos(S.a0 * D2R)), v = Math.sqrt(2 * G * (1 - Math.cos(S.a0 * D2R)));
      lead(hud, paint, S, [['Không có lực cản', () => { S.fr = false; S.go = false; }, S.fr ? '' : 'on'], ['Có lực cản', () => { S.fr = true; S.go = false; }, S.fr ? 'on' : '']], 'W = Wđ + Wt = ½·m·v² + m·g·h',
        `Con lắc dài 1 m, quả nặng 0,5 kg, được kéo lệch góc ${S.a0}° rồi thả nhẹ. Các cột bên phải là động năng, thế năng (mốc ở vị trí thấp nhất) và phần năng lượng đã chuyển thành nhiệt. <b>Dự đoán: ở vị trí nào động năng lớn nhất, thế năng lớn nhất? Tổng của chúng thay đổi thế nào? Con lắc lên được tới đâu ở bên kia?</b>`,
        `Ở vị trí biên, Wt lớn nhất = m·g·h ≈ <b>${fm(E, 2)} J</b>, Wđ = 0. Đi xuống: thế năng chuyển thành động năng; qua vị trí thấp nhất Wđ lớn nhất, v = √(2gh) ≈ <b>${fm(v, 2)} m/s</b>. ` + (S.fr ? 'Có lực cản: lực cản sinh công âm, <b>cơ năng giảm dần</b>, phần mất đi chuyển thành nhiệt; con lắc lên thấp dần rồi dừng. Năng lượng toàn phần vẫn bảo toàn.' : 'Khi chỉ có trọng lực sinh công (bỏ qua lực cản), <b>cơ năng được bảo toàn</b>: con lắc lên đúng độ cao ban đầu ở bên kia.'),
        [[S.go ? '↺ Giữ lại ở vị trí đầu' : '▶ Thả con lắc', () => { S.go = !S.go; }, 'pri']], h('div', {}, hS('Góc lệch ban đầu', 20, 60, 10, S.a0, x => { S.a0 = x; S.go = false; paint(); }, x => x + '°'))); }
    ctx.view([0, 6, 26], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Động năng, thế năng, cơ năng', GR + 'Cơ năng');
    ui.p(P, '<b>Động năng</b> Wđ = ½·m·v² là năng lượng do chuyển động. <b>Thế năng trọng trường</b> Wt = m·g·h là năng lượng do vị trí trong trọng trường. <b>Cơ năng</b> là tổng của hai dạng đó.');
    ui.eq(P, 'W = ½·m·v² + m·g·h = hằng số (khi chỉ có trọng lực sinh công)');
    ui.note(P, 'Hiệu suất = năng lượng có ích / năng lượng toàn phần. Phần hao phí thường tỏa ra dưới dạng nhiệt.');
    Lab.details(P, ANS, 'Góc lệch 40°: h = 1 − cos40° ≈ 0,234 m; W ≈ 1,15 J; vận tốc lớn nhất ≈ 2,14 m/s (không phụ thuộc khối lượng).');
    paint();
    return { hudOnly: true, update(dt) { const a0 = S.a0 * D2R; if (!S.go) { A.th = -a0; A.om = 0; } else { const n = 8, hh = Math.min(dt, 0.05) / n; for (let i = 0; i < n; i++) { A.om += (-G * Math.sin(A.th) - (S.fr ? 0.28 * A.om : 0)) * hh; A.th += A.om * hh; } }
      const p = V(PV.x + L * Math.sin(A.th), PV.y - L * Math.cos(A.th), 0); bob.position.copy(p); str.put(PV, p);
      const E0 = m * G * (1 - Math.cos(a0)), Wt = m * G * (1 - Math.cos(A.th)), Wd = 0.5 * m * A.om * A.om, heat = Math.max(0, E0 - Wt - Wd);
      [Wd, Wt, heat].forEach((w, i) => { const b = BAR[i], hh = Math.max(w * SC, 0.01); b.m.scale.y = hh; b.m.position.y = BY + hh / 2; b.m.visible = b.l.on = i < 2 || S.fr; b.l.anchor.set(3.0 + i * 1.5, BY + hh + 0.45, 0); b.l.el.textContent = b.n + ' = ' + fm(w, 2) + ' J'; });
      lb.anchor.set(p.x, p.y - 0.75, 0); lb.el.textContent = 'v = ' + fm(Math.abs(A.om), 2) + ' m/s · h = ' + fm(1 - Math.cos(A.th), 2) + ' m'; } };
  },
});

/* ---------- Động lượng và va chạm ---------- */
Lab.register({
  id: 'va-cham', subject: SUB, group: GR + 'Động lượng và va chạm', icon: '💥', title: 'Va chạm', desc: 'Hai xe trên đệm khí va chạm đàn hồi hoặc va chạm mềm: so sánh tổng động lượng và tổng động năng trước và sau',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, m1: 2, m2: 1, v1: 3, go: false, show: false }, A = { t: 0 }, B = 2.3, K = 1.3, XA = -5.5, XB = 1.2;
    table(root, B); const cs = [0xd9413a, 0x3f8fe0].map(c => { const g = cart(c, 1.5), st = [0, 1, 2, 3].map(k => Lab.box(1.0, 0.3, 0.7, M(0xf2c84a, 0.5), 0, 0.94 + k * 0.32, 0, 0.04)); st.forEach(b => g.add(b)); g.st = st; root.add(g); return g; });
    const av = [arrow(root, 0x8fe08a, 0.07), arrow(root, 0x8fe08a, 0.07)], ls = [ctx.label('', V()), ctx.label('', V())], lb = ctx.label('', V(0, 7.6, 0), 'red'); lb.pri = 4;
    const after = () => { const { m1, m2, v1 } = S; return S.tab ? [m1 * v1 / (m1 + m2), m1 * v1 / (m1 + m2)] : [(m1 - m2) * v1 / (m1 + m2), 2 * m1 * v1 / (m1 + m2)]; };
    function paint() { const { m1, m2, v1 } = S, [u1, u2] = after(), p0 = m1 * v1, k0 = 0.5 * m1 * v1 * v1, k1 = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2, rs = () => { S.go = false; A.t = 0; };
      lead(hud, paint, S, tabs(S, ['Va chạm đàn hồi', 'Va chạm mềm'], rs), 'Bảo toàn động lượng: m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′',
        `Trên đệm khí, xe đỏ ${m1} kg chạy ${v1} m/s tới va vào xe xanh ${m2} kg đứng yên; ` + (S.tab ? 'sau va chạm hai xe <b>dính vào nhau</b>.' : 'hai xe có lò xo đệm nên va chạm <b>đàn hồi</b>.') + ' <b>Dự đoán: sau va chạm mỗi xe chuyển động thế nào? Tổng động lượng và tổng động năng có thay đổi không?</b>',
        `Trước: p = <b>${fm(p0)} kg·m/s</b>, Wđ = ${fm(k0)} J. Sau: v₁′ ≈ ${fm(u1, 2)} m/s, v₂′ ≈ ${fm(u2, 2)} m/s → p = <b>${fm(m1 * u1 + m2 * u2)} kg·m/s</b>, Wđ ≈ ${fm(k1)} J. <b>Động lượng của hệ kín được bảo toàn</b> trong cả hai loại va chạm. ` + (S.tab ? `Va chạm mềm: động năng <b>không bảo toàn</b>, ${fm(k0 - k1)} J chuyển thành nhiệt và biến dạng.` : 'Va chạm đàn hồi: động năng <b>cũng được bảo toàn</b>.'),
        [[S.go ? '↺ Làm lại' : '▶ Cho xe đỏ chạy', () => { S.go = !S.go; A.t = 0; }, 'pri']],
        h('div', {}, hS('Khối lượng xe đỏ m₁', 1, 4, 1, m1, x => { S.m1 = x; rs(); paint(); }, x => x + ' kg'), hS('Khối lượng xe xanh m₂', 1, 4, 1, m2, x => { S.m2 = x; rs(); paint(); }, x => x + ' kg'), hS('Vận tốc xe đỏ v₁', 1, 4, 1, v1, x => { S.v1 = x; rs(); paint(); }, x => x + ' m/s'))); }
    ctx.view([0, 5.2, 23], [0, 3.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Động lượng và va chạm', GR + 'Động lượng và va chạm');
    ui.p(P, '<b>Động lượng</b> p = m·v là đại lượng vectơ, đặc trưng cho khả năng truyền chuyển động khi vật tương tác với vật khác.');
    ui.eq(P, 'p = m·v  (kg·m/s)    F = Δp / Δt');
    ui.note(P, 'Hệ kín (hệ cô lập): không có ngoại lực hoặc các ngoại lực cân bằng nhau. Đệm khí làm ma sát gần như bằng 0.');
    Lab.details(P, ANS, 'm₁ = 2 kg, v₁ = 3 m/s, m₂ = 1 kg đứng yên: p = 6 kg·m/s, Wđ = 9 J.<br>Đàn hồi: v₁′ = 1 m/s, v₂′ = 4 m/s; Wđ sau = 9 J.<br>Mềm: v = 2 m/s; Wđ sau = 6 J, mất 3 J.<br>Hai xe cùng khối lượng va chạm đàn hồi: xe đỏ dừng lại, xe xanh nhận toàn bộ vận tốc.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt; const { m1, m2, v1 } = S, [u1, u2] = after(), tc = (XB - XA - 1.5) / (v1 * K), t = S.go ? A.t : 0, hit = t >= tc, u = t - tc;
      let x1 = hit ? XA + v1 * K * tc + u1 * K * u : XA + v1 * K * t, x2 = hit ? XB + u2 * K * u : XB; if (x2 > 7.6) { const o = x2 - 7.6; x2 = 7.6; if (S.tab) x1 -= o; } x1 = clamp(x1, -7.6, x2 - 1.5);
      const stop2 = x2 >= 7.6, vv = [hit ? (x1 <= -7.6 || (S.tab && stop2) ? 0 : u1) : S.go ? v1 : 0, hit && !stop2 ? u2 : 0];
      [x1, x2].forEach((x, i) => { cs[i].position.set(x, B, 0); cs[i].st.forEach((b, k) => b.visible = k < (i ? m2 : m1)); const y = B + 1.25 + (i ? m2 : m1) * 0.32; av[i].put(V(x, y, 0), V(x + vv[i] * 0.45, y, 0)); ls[i].anchor.set(clamp(x, -6.6, 6.6), y + 0.6, 0); ls[i].el.textContent = (i ? 'm₂ = ' + m2 : 'm₁ = ' + m1) + ' kg · v = ' + fm(vv[i], 2) + ' m/s'; });
      lb.el.textContent = !S.go ? 'Xe xanh đang đứng yên' : !hit ? 'Trước va chạm: p = ' + fm(m1 * v1) + ' kg·m/s' : 'Sau va chạm: p = ' + fm(m1 * u1 + m2 * u2) + ' kg·m/s' + (S.tab ? ' · hai xe dính vào nhau' : ''); } };
  },
});

/* ---------- Chuyển động tròn đều ---------- */
Lab.register({
  id: 'chuyen-dong-tron', subject: SUB, group: GR + 'Chuyển động tròn đều', icon: '🔄', title: 'Chuyển động tròn đều', desc: 'Vật buộc dây quay tròn trên mặt bàn nhẵn: vectơ vận tốc tiếp tuyến, gia tốc hướng tâm; cắt dây thì vật bay theo phương tiếp tuyến',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { r: 2.5, w: 2, cut: false, show: false }, A = { ph: 0, p: V(), d: V(), s: 0 }, Y = 2.75, MS = 0.2, RS = 0.2;
    root.add(Lab.cyl(5, 0.3, M(0x39456b, 0.7), 0, Y - 0.4, 0, 72), Lab.cyl(0.12, 0.5, M(0xe8ecf5, 0.5), 0, Y, 0, 12));
    const pk = ball(0.3, Lab.mat.metal(0xd9413a, 0.3)), str = line(root, 0xffffff, 0.025), av = arrow(root, 0x8fe08a, 0.08), aa = arrow(root, 0xff5a4a, 0.08), tr = dots(root, 30, 0xffd84a, 0.06); root.add(pk);
    const ring = new T.Mesh(new T.TorusGeometry(1, 0.012, 6, 90), basic(0xffffff)); ring.rotation.x = Math.PI / 2; ring.position.y = Y - 0.2; root.add(ring);
    const lv = ctx.label('v', V()), la = ctx.label('a hướng tâm', V(), 'red'), lb = ctx.label('', V(0, 3.4, -5), 'red'); lb.pri = 4;
    function paint() { const r = S.r * RS, v = S.w * r, a = S.w * S.w * r;
      lead(hud, paint, S, [], 'v = ω·r      a = v²/r = ω²·r      F = m·a', `Vật 0,2 kg buộc vào sợi dây, quay tròn đều trên mặt bàn nhẵn với bán kính r = ${fm(r, 2)} m, tốc độ góc ω = ${fm(S.w)} rad/s. Mũi tên xanh là vận tốc, mũi tên đỏ là gia tốc. <b>Dự đoán: tốc độ không đổi thì vật có gia tốc không? Gia tốc hướng về đâu? Nếu cắt dây, vật sẽ bay theo hướng nào?</b>`,
        `Tốc độ v = ω·r = <b>${fm(v, 2)} m/s</b> không đổi nhưng <b>hướng của vận tốc luôn thay đổi</b> (luôn tiếp tuyến với quỹ đạo) nên vật vẫn có gia tốc. Gia tốc luôn <b>hướng vào tâm</b>: a = ω²·r = <b>${fm(a, 2)} m/s²</b>. Lực căng dây đóng vai trò <b>lực hướng tâm</b>: F = m·a = ${fm(MS * a, 2)} N. Chu kì T = 2π/ω ≈ ${fm(2 * Math.PI / S.w, 2)} s. Khi cắt dây, không còn lực hướng tâm, vật <b>bay thẳng theo phương tiếp tuyến</b> (theo quán tính), không văng ra theo phương bán kính.`,
        [[S.cut ? '↺ Buộc lại dây' : '✂ Cắt dây', () => { S.cut = !S.cut; if (S.cut) { A.p.copy(pk.position); A.d.set(-Math.sin(A.ph), 0, Math.cos(A.ph)); A.s = 0; } }, 'pri']],
        h('div', {}, hS('Bán kính quỹ đạo r', 1.5, 3.5, 0.5, S.r, x => { S.r = x; paint(); }, x => fm(x * RS, 2) + ' m'), hS('Tốc độ góc ω', 1, 4, 0.5, S.w, x => { S.w = x; paint(); }, x => fm(x) + ' rad/s'))); }
    ctx.view([0, 13, 17], [0, 2.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Chuyển động tròn đều', GR + 'Chuyển động tròn đều');
    ui.p(P, 'Chuyển động tròn đều có quỹ đạo tròn và tốc độ không đổi. <b>Tốc độ góc</b> ω cho biết góc quay được trong một giây (rad/s).');
    ui.eq(P, 'ω = 2π / T    v = ω·r    a = v² / r    F = m·v² / r');
    ui.note(P, 'Lực hướng tâm không phải là một loại lực mới: đó là lực căng dây, lực ma sát nghỉ (xe vào khúc cua), lực hấp dẫn (vệ tinh)…');
    Lab.details(P, ANS, 'r = 0,5 m, ω = 2 rad/s: v = 1 m/s; a = 2 m/s²; F = 0,4 N; T ≈ 3,14 s.<br>Tăng gấp đôi ω: v gấp đôi, a và F gấp bốn.');
    paint();
    return { hudOnly: true, update(dt) { const r = S.r, vw = S.w * r; ring.scale.set(r, r, 1);
      if (!S.cut) { A.ph += S.w * dt; pk.position.set(r * Math.cos(A.ph), Y, r * Math.sin(A.ph)); tr.forEach(m => m.visible = false); }
      else { A.s = Math.min(A.s + vw * dt, 9); pk.position.copy(A.p).addScaledVector(A.d, A.s); tr.forEach((m, i) => { const s = i * 0.3; m.visible = s <= A.s; m.position.copy(A.p).addScaledVector(A.d, s); }); }
      const p = pk.position.clone().add(V(0, 0.35, 0)), tn = S.cut ? A.d : V(-Math.sin(A.ph), 0, Math.cos(A.ph)), tv = p.clone().addScaledVector(tn, vw * 0.4), ta = p.clone().addScaledVector(V(-Math.cos(A.ph), 0, -Math.sin(A.ph)), S.cut ? 0 : S.w * S.w * r * 0.14);
      str.visible = !S.cut; if (!S.cut) str.put(V(0, Y, 0), pk.position); av.put(p, tv); aa.put(p, ta); lv.anchor.copy(tv).add(V(0, 0.5, 0)); la.on = !S.cut; la.anchor.copy(ta).add(V(0, 0.5, 0));
      lb.el.textContent = S.cut ? 'Dây đã cắt: vật bay thẳng theo phương tiếp tuyến' : 'v = ' + fm(S.w * r * RS, 2) + ' m/s · a = ' + fm(S.w * S.w * r * RS, 2) + ' m/s² · lực căng dây = ' + fm(MS * S.w * S.w * r * RS, 2) + ' N'; } };
  },
});

/* ---------- Định luật Hooke ---------- */
Lab.register({
  id: 'dinh-luat-hooke', subject: SUB, group: GR + 'Biến dạng của vật rắn', icon: '🪀', title: 'Định luật Hooke', desc: 'Treo dần các quả nặng vào lò xo mềm và lò xo cứng, đo độ dãn và vẽ đồ thị lực đàn hồi theo độ dãn',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, n: 0, show: false }, A = { x: 0, v: 0, rec: [[[0, 0]], [[0, 0]]] }, KK = [25, 50], TOP = 9.3, SX = -3.2, L0 = 1.8, CM = 0.25;
    wall(root); root.add(Lab.box(4.6, 0.25, 0.8, M(0x8f98a8, 0.5), SX, TOP + 0.12, 0, 0.04), Lab.box(0.25, TOP - 3.2, 0.25, M(0x8f98a8, 0.5), SX - 2.1, (TOP + 3.3) / 2, 0, 0.04), Lab.box(3, 0.25, 1.6, M(0x39456b, 0.8), SX - 1.4, 3.35, 0, 0.04));
    const hel = [0x9fb4c8, 0xe0b040].map(c => { const pts = []; for (let i = 0; i <= 220; i++) { const a = i / 220 * 2 * Math.PI * 11; pts.push(V(0.3 * Math.cos(a), -i / 220, 0.3 * Math.sin(a))); } const m = Lab.tube(pts, 0.035, Lab.mat.metal(c, 0.35), 440); m.position.set(SX, TOP, 0); root.add(m); return m; });
    const hg = new T.Group(); hg.add(Lab.cyl(0.03, 0.4, M(0xffffff, 0.5), 0, -0.2, 0, 6), Lab.box(0.9, 0.06, 0.06, M(0xd9413a, 0.5), 0.5, 0, 0, 0.01)); const ws = [0, 1, 2, 3, 4].map(k => { const b = Lab.cyl(0.3, 0.3, Lab.mat.metal(0xc9a23a, 0.4), 0, -0.55 - k * 0.33, 0, 20); hg.add(b); return b; }); root.add(hg);
    const RX = SX + 1.3; root.add(Lab.box(0.5, 4.6, 0.06, M(0xf4f1e4, 0.7), RX, TOP - L0 - 2.0, 0, 0.02)); for (let c = 0; c <= 14; c++) { root.add(Lab.box(c % 5 ? 0.16 : 0.3, 0.02, 0.02, M(0x1a1d26, 0.6), RX - 0.1, TOP - L0 - c * CM, 0.04, 0.005)); if (c % 5 === 0) { const s = Lab.textSprite(c + ' cm', { size: 0.26 }); s.position.set(RX + 0.75, TOP - L0 - c * CM, 0.1); root.add(s); } } noSh(root);
    const lb = ctx.label('', V(2.6, 8.2, 0), 'red'); lb.pri = 4; const gr = graph(220, 84);
    const ext = () => S.n * 0.5 / KK[S.k] * 100;
    function paint() { hel.forEach((m, i) => m.visible = i === S.k);
      lead(hud, paint, S, [['Lò xo mềm', () => { S.k = 0; S.n = 0; }, S.k ? '' : 'on'], ['Lò xo cứng', () => { S.k = 1; S.n = 0; }, S.k ? 'on' : '']], 'Định luật Hooke: F = k·|Δl|',
        'Treo lần lượt từng quả nặng 50 g (≈ 0,5 N) vào lò xo, đọc độ dãn và chấm điểm lên đồ thị; làm với cả hai lò xo. <b>Dự đoán: treo gấp đôi số quả nặng thì độ dãn thay đổi thế nào? Đồ thị của hai lò xo khác nhau ở đâu?</b>',
        'Các điểm đo nằm trên <b>đường thẳng qua gốc tọa độ</b>: trong giới hạn đàn hồi, lực đàn hồi <b>tỉ lệ thuận với độ biến dạng</b>, F = k·|Δl|. Độ cứng k bằng độ dốc đồ thị: lò xo mềm <b>25 N/m</b>, lò xo cứng <b>50 N/m</b>. Kéo quá giới hạn đàn hồi thì định luật không còn đúng.',
        [['➕ Treo thêm một quả nặng', () => { if (S.n < 5) { S.n++; const r = A.rec[S.k], pt = [ext(), S.n * 0.5]; if (!r.some(q => q[1] === pt[1])) r.push(pt); } }, 'pri'], ['↺ Tháo hết quả nặng', () => { S.n = 0; }], ['🧹 Xóa đồ thị', () => { A.rec = [[[0, 0]], [[0, 0]]]; S.n = 0; }]],
        h('div', { style: 'display:flex;gap:14px;align-items:center;justify-content:flex-end' }, h('div', { style: 'font-size:13px', html: '<span style="color:#2f6fd0">●</span> lò xo mềm &nbsp; <span style="color:#c8202f">●</span> lò xo cứng' }), gr.el)); }
    ctx.view([0, 6, 26], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Biến dạng của lò xo. Định luật Hooke', GR + 'Biến dạng của vật rắn');
    ui.p(P, 'Vật rắn bị biến dạng (kéo, nén) khi chịu tác dụng của ngoại lực. Biến dạng <b>đàn hồi</b>: thôi tác dụng lực, vật trở lại hình dạng ban đầu.');
    ui.eq(P, 'F đàn hồi = k·|Δl|');
    ui.note(P, 'Lấy g ≈ 9,8 m/s² nên quả nặng 50 g có trọng lượng 0,49 N, làm tròn 0,5 N.');
    Lab.details(P, ANS, 'Lò xo mềm: mỗi quả nặng làm dãn thêm 2 cm → k = 25 N/m.<br>Lò xo cứng: mỗi quả nặng làm dãn thêm 1 cm → k = 50 N/m.<br>Ứng dụng: lực kế, cân lò xo, giảm xóc.');
    paint();
    return { hudOnly: true, update(dt) { const tg = ext(), hh = Math.min(dt, 0.05); A.v += ((tg - A.x) * 60 - A.v * 7) * hh; A.x += A.v * hh; const len = L0 + A.x * CM, y = TOP - len;
      hel[S.k].scale.y = len; hg.position.set(SX, y, 0); ws.forEach((b, k) => b.visible = k < S.n);
      lb.el.textContent = S.n ? 'F = ' + fm(S.n * 0.5) + ' N · Δl = ' + fm(tg) + ' cm · k = F/Δl = ' + KK[S.k] + ' N/m' : 'Chưa treo quả nặng: Δl = 0';
      gr.draw([{ pts: A.rec[0], col: '#2f6fd0', dots: 2 }, { pts: A.rec[1], col: '#c8202f', dots: 2 }], 12, 0, 3, 'Δl (cm)', 'F (N)'); } };
  },
});
})();
