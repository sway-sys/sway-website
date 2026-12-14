/* Vật lí 11 – Chương Dao động: dao động điều hòa, vận tốc và gia tốc, năng lượng, tắt dần và cộng hưởng */
(function () {
'use strict';
const T = THREE, { V } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { tabs, ball, basic, fm, ANS, D2R } = Lab.k, { wall } = Lab.kb, { arrow, line, graph, side, noSh, SUB } = Lab.k10;
const GR = 'Vật lí 11 · ', SC = 0.35, PI2 = 2 * Math.PI;
/* con lắc lò xo nằm ngang: o.set(x) với x tính theo đơn vị cảnh, vị trí cân bằng tại x = 0 */
const osc = (root, y = 4.0) => { root.add(Lab.box(15, 0.3, 3, M(0x39456b, 0.8), 0, y - 0.15, 0, 0.04), Lab.box(0.4, 1.6, 2, M(0x8f98a8, 0.5), -6.6, y + 0.8, 0, 0.04));
  const pts = []; for (let i = 0; i <= 200; i++) { const a = i / 200 * PI2 * 12; pts.push(V(i / 200, 0.26 * Math.cos(a), 0.26 * Math.sin(a))); }
  const sp = Lab.tube(pts, 0.035, Lab.mat.metal(0x9fb4c8, 0.35), 400), ms = Lab.box(1.1, 0.8, 1.0, M(0xd9413a, 0.55), 0, y + 0.4, 0, 0.08); sp.position.set(-6.4, y + 0.4, 0); root.add(sp, ms);
  [-1, 0, 1].forEach(k => root.add(Lab.box(0.04, 0.3, 0.04, basic(0xffffff), 0, y + 0.02, 1.52, 0.01)));
  return { ms, set(x) { ms.position.x = x; sp.scale.x = x - 0.55 + 6.4; } }; };
Lab.k11p = { osc, GR, SC, PI2 };

/* ---------- Dao động điều hòa ---------- */
Lab.register({
  id: 'dao-dong-dieu-hoa', subject: SUB, group: GR + 'Dao động điều hòa', icon: '〰️', title: 'Dao động điều hòa', desc: 'Con lắc lò xo dao động cùng lúc với hình chiếu của một chuyển động tròn đều; đồ thị li độ – thời gian hình sin',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { A: 4, T: 2, go: false, show: false }, A = { t: 0 }, CY = 7.1;
    wall(root); const o = osc(root), ring = new T.Mesh(new T.TorusGeometry(1, 0.02, 8, 72), basic(0x8fa3d9)), pt = ball(0.16, basic(0xffd84a)), drop = line(root, 0xffffff, 0.012), rad = line(root, 0xffd84a, 0.02); ring.position.set(0, CY, 0); root.add(ring, pt); noSh(root);
    const lO = ctx.label('O (vị trí cân bằng)', V(0, 3.45, 1.5)), lb = ctx.label('', V(0, 9.75, 0), 'red'); lb.pri = 4; const gr = graph(240, 84);
    function paint() { const w = PI2 / S.T;
      lead(hud, paint, S, [], 'x = A·cos(ωt + φ)',
        `Kéo vật ra ${S.A} cm rồi thả nhẹ. Phía trên, chấm vàng chuyển động tròn đều trên đường tròn bán kính bằng biên độ. <b>Dự đoán: hình chiếu của chấm vàng xuống trục ngang chuyển động thế nào so với vật? Đồ thị li độ – thời gian có dạng gì? Tăng biên độ thì chu kì có đổi không?</b>`,
        `Vật luôn nằm ngay dưới chấm vàng: <b>dao động điều hòa là hình chiếu của chuyển động tròn đều</b> lên một đường kính. Đồ thị li độ – thời gian là <b>đường hình sin</b>: x = A·cos(ωt + φ) = ${S.A}·cos(${fm(w, 2)}·t) cm. Biên độ A = ${S.A} cm; chu kì T = ${fm(S.T)} s; tần số f = 1/T = ${fm(1 / S.T, 2)} Hz; tần số góc ω = 2π/T ≈ ${fm(w, 2)} rad/s. <b>Chu kì không phụ thuộc biên độ.</b>`,
        [[S.go ? '⏸ Tạm dừng' : '▶ Thả vật', () => { S.go = !S.go; }, 'pri'], ['↺ Về vị trí đầu', () => { S.go = false; A.t = 0; }]],
        side([hS('Biên độ A', 2, 6, 1, S.A, x => { S.A = x; paint(); }, x => x + ' cm'), hS('Chu kì T', 1, 3, 0.5, S.T, x => { S.T = x; A.t = 0; paint(); }, x => fm(x) + ' s')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Dao động điều hòa', GR + 'Dao động điều hòa');
    ui.p(P, '<b>Dao động điều hòa</b> là dao động trong đó li độ của vật là một hàm cosin (hay sin) của thời gian.');
    ui.eq(P, 'x = A·cos(ωt + φ)      ω = 2π/T = 2πf');
    ui.p(P, '<b>A</b>: biên độ (li độ cực đại). <b>ωt + φ</b>: pha của dao động. <b>φ</b>: pha ban đầu. <b>T</b>: chu kì, thời gian thực hiện một dao động. <b>f</b>: tần số, số dao động trong một giây.');
    Lab.details(P, ANS, 'A = 4 cm, T = 2 s: ω = π ≈ 3,14 rad/s; f = 0,5 Hz; thả từ biên dương nên φ = 0.<br>Đổi A: đồ thị cao hơn nhưng chu kì giữ nguyên. Đổi T: đồ thị dãn ra hoặc co lại theo trục thời gian.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt; const w = PI2 / S.T, ph = w * A.t, x = S.A * Math.cos(ph), R = S.A * SC;
      o.set(x * SC); ring.scale.set(R, R, 1); pt.position.set(R * Math.cos(ph), CY + R * Math.sin(ph), 0.1); drop.put(pt.position, V(x * SC, 4.85, 0.1)); rad.put(V(0, CY, 0.1), pt.position);
      lb.el.textContent = 't = ' + fm(A.t) + ' s · li độ x = ' + fm(x) + ' cm';
      const t0 = Math.max(0, A.t - 6), pts = []; for (let i = 0; i <= 90; i++) { const tau = t0 + (A.t - t0) * i / 90; pts.push([tau - t0, S.A * Math.cos(w * tau)]); }
      gr.draw([{ pts, col: '#c8202f' }], 6, -6, 6, 't (s)', 'x (cm)'); } };
  },
});

/* ---------- Vận tốc, gia tốc ---------- */
Lab.register({
  id: 'van-toc-gia-toc-ddh', subject: SUB, group: GR + 'Vận tốc, gia tốc trong dao động điều hòa', icon: '↔️', title: 'Vận tốc và gia tốc', desc: 'Mũi tên vận tốc và gia tốc trên vật dao động; ba đồ thị li độ, vận tốc, gia tốc lệch pha nhau',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { go: false, show: false }, A = { t: 0 }, AM = 4, TT = 2, w = PI2 / TT, VM = w * AM, GM = w * w * AM;
    wall(root); const o = osc(root), aV = arrow(root, 0x4aa3ff, 0.08), aA = arrow(root, 0xff5a4a, 0.08); noSh(root);
    const lV = ctx.label('v', V(), 'blue'), lA = ctx.label('a', V(), 'red'), lb = ctx.label('', V(0, 8.6, 0), 'red'); lb.pri = 4; ctx.label('O', V(0, 3.45, 1.5)); const gr = graph(240, 80);
    function paint() {
      lead(hud, paint, S, [['Dừng ở vị trí cân bằng', () => { S.go = false; A.t = TT / 4; }, ''], ['Dừng ở vị trí biên', () => { S.go = false; A.t = 0; }, '']], 'v = −ωA·sin(ωt + φ)      a = −ω²x',
        'Vật dao động với A = 4 cm, T = 2 s. Mũi tên và đường xanh: vận tốc; đỏ: gia tốc; đường đen: li độ. <b>Dự đoán: ở đâu vật chạy nhanh nhất, ở đâu vận tốc bằng 0? Gia tốc luôn hướng về đâu?</b>',
        `<b>Vị trí cân bằng</b>: tốc độ cực đại v<sub>max</sub> = ωA ≈ <b>${fm(VM)} cm/s</b>, gia tốc bằng 0. <b>Vị trí biên</b>: vận tốc bằng 0, gia tốc cực đại a<sub>max</sub> = ω²A ≈ <b>${fm(GM)} cm/s²</b>. <b>Gia tốc luôn hướng về vị trí cân bằng</b>: a = −ω²x (ngược pha với li độ); vận tốc sớm pha π/2 so với li độ.`,
        [[S.go ? '⏸ Tạm dừng' : '▶ Cho vật dao động', () => { S.go = !S.go; }, 'pri']], null); const rw = hud.querySelector('.row'); rw.style.alignItems = 'center'; rw.append(gr.el); gr.el.style.marginLeft = 'auto'; }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Vận tốc, gia tốc trong dao động điều hòa', GR + 'Vận tốc, gia tốc trong dao động điều hòa');
    ui.eq(P, 'x = A·cos(ωt + φ)<br>v = −ωA·sin(ωt + φ)<br>a = −ω²A·cos(ωt + φ) = −ω²x');
    ui.p(P, 'Vận tốc và gia tốc cũng biến thiên điều hòa cùng tần số với li độ. Trên đồ thị, mỗi đại lượng được vẽ theo tỉ lệ với giá trị cực đại của nó.');
    Lab.details(P, ANS, 'A = 4 cm, T = 2 s → ω = π rad/s; v max = ωA ≈ 12,6 cm/s; a max = ω²A ≈ 39,5 cm/s².<br>Vật đi từ biên về vị trí cân bằng: chuyển động nhanh dần (v và a cùng chiều); từ vị trí cân bằng ra biên: chậm dần.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt; const ph = w * A.t, x = AM * Math.cos(ph), v = -VM * Math.sin(ph), a = -GM * Math.cos(ph), X = x * SC;
      o.set(X); const p1 = V(X, 5.25, 0), p2 = V(X, 4.4, 0.75); aV.put(p1, p1.clone().add(V(v / VM * 2, 0, 0))); aA.put(p2, p2.clone().add(V(a / GM * 2, 0, 0)));
      lV.on = Math.abs(v) > 0.06 * VM; lA.on = Math.abs(a) > 0.06 * GM; lV.anchor.set(X + v / VM * 2, 5.75, 0); lA.anchor.set(X + a / GM * 2, 3.75, 0.75);
      lb.el.textContent = 'x = ' + fm(x) + ' cm · v = ' + fm(v) + ' cm/s · a = ' + fm(a) + ' cm/s²';
      const t0 = Math.max(0, A.t - 4), px = [], pv = [], pa = []; for (let i = 0; i <= 90; i++) { const tau = t0 + (A.t - t0) * i / 90, q = w * tau; px.push([tau - t0, Math.cos(q)]); pv.push([tau - t0, -Math.sin(q)]); pa.push([tau - t0, -Math.cos(q)]); }
      gr.draw([{ pts: px, col: '#1a1d26' }, { pts: pv, col: '#2f6fd0' }, { pts: pa, col: '#c8202f' }], 4, -1.2, 1.2, 't (s)', 'x, v, a'); } };
  },
});

/* ---------- Năng lượng ---------- */
Lab.register({
  id: 'nang-luong-ddh', subject: SUB, group: GR + 'Năng lượng trong dao động điều hòa', icon: '🔋', title: 'Năng lượng dao động', desc: 'Động năng và thế năng của con lắc lò xo chuyển hóa qua lại, cơ năng không đổi và tỉ lệ với bình phương biên độ',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { A: 4, go: false, show: false }, A = { ph: 0 }, K = 50, KB = 0.033, BY = 4.0;
    wall(root); const o = osc(root);
    const BAR = [['Wđ', 0xd9413a], ['Wt', 0x3f8fe0], ['W', 0x3fb86a]].map((b, i) => { const k = Lab.box(0.9, 1, 0.9, M(b[1], 0.5), 3.7 + i * 1.7, BY, 0, 0.04); root.add(k); return { m: k, l: ctx.label('', V()), n: b[0] }; }); noSh(root);
    const lb = ctx.label('', V(-2.5, 8.4, 0), 'red'); lb.pri = 4; ctx.label('O', V(0, 3.45, 1.5)); const gr = graph(240, 84), Wm = () => 0.5 * K * (S.A / 100) ** 2 * 1000;
    function paint() {
      lead(hud, paint, S, [], 'W = Wđ + Wt = ½·k·A² = ½·m·ω²·A²',
        `Con lắc lò xo (k = 50 N/m) dao động với biên độ ${S.A} cm, bỏ qua ma sát. <b>Dự đoán: ở đâu động năng lớn nhất, ở đâu thế năng lớn nhất? Tổng của chúng có đổi không? Tăng biên độ gấp đôi thì cơ năng tăng mấy lần?</b>`,
        `<b>Vị trí biên</b>: thế năng cực đại, động năng bằng 0. <b>Vị trí cân bằng</b>: động năng cực đại, thế năng bằng 0. Hai dạng năng lượng <b>chuyển hóa qua lại</b> nhưng <b>cơ năng không đổi</b>: W = ½·k·A² = ½ × 50 × ${fm(S.A / 100, 2)}² = <b>${fm(Wm(), 1)} mJ</b>, <b>tỉ lệ với bình phương biên độ</b>.`,
        [[S.go ? '⏸ Tạm dừng' : '▶ Thả vật', () => { S.go = !S.go; }, 'pri'], ['↺ Về vị trí biên', () => { S.go = false; A.ph = 0; }]],
        side([hS('Biên độ A', 2, 6, 1, S.A, x => { S.A = x; paint(); }, x => x + ' cm')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Động năng. Thế năng. Sự chuyển hóa năng lượng', GR + 'Năng lượng trong dao động điều hòa');
    ui.eq(P, 'Wđ = ½·m·v²      Wt = ½·k·x² = ½·m·ω²·x²<br>W = Wđ + Wt = ½·m·ω²·A²');
    ui.note(P, 'Chuyển động được quay chậm. Trục ngang của đồ thị tính theo số chu kì dao động.');
    Lab.details(P, ANS, 'k = 50 N/m: A = 2 cm → W = 10 mJ; A = 4 cm → 40 mJ; A = 6 cm → 90 mJ.<br>Wđ = Wt khi x = ± A/√2.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.ph += dt * 2.2; const W = Wm(), c = Math.cos(A.ph), wt = W * c * c, wd = W - wt;
      o.set(S.A * c * SC); [wd, wt, W].forEach((e, i) => { const b = BAR[i], hb = Math.max(e * KB, 0.02); b.m.scale.y = hb; b.m.position.y = BY + hb / 2; b.l.anchor.set(b.m.position.x, BY + hb + 0.45, 0); b.l.el.textContent = b.n + ' ' + fm(e, 0) + ' mJ'; });
      lb.el.textContent = 'x = ' + fm(S.A * c) + ' cm · Wđ = ' + fm(wd, 1) + ' mJ · Wt = ' + fm(wt, 1) + ' mJ';
      const n = A.ph / PI2, n0 = Math.max(0, n - 2), pd = [], pt = []; for (let i = 0; i <= 90; i++) { const q = n0 + (n - n0) * i / 90, cc = Math.cos(q * PI2) ** 2; pt.push([q - n0, W * cc]); pd.push([q - n0, W * (1 - cc)]); }
      gr.draw([{ pts: pd, col: '#c8202f' }, { pts: pt, col: '#2f6fd0' }, { pts: [[0, W], [Math.min(n, 2), W]], col: '#2a9d55' }], 2, 0, 100, 't / T', 'W (mJ)'); } };
  },
});

/* ---------- Tắt dần, cưỡng bức, cộng hưởng ---------- */
Lab.register({
  id: 'tat-dan-cong-huong', subject: SUB, group: GR + 'Dao động tắt dần, cưỡng bức. Cộng hưởng', icon: '🎐', title: 'Tắt dần và cộng hưởng', desc: 'Con lắc dao động tắt dần trong môi trường có lực cản; dãy con lắc dài ngắn khác nhau bị cưỡng bức bởi một con lắc điều khiển',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, b: 1, d: 2, go: false, show: false }, A = { t: 0 }, TOP = 9.3, BB = [0.04, 0.16, 0.5], BN = ['nhỏ (không khí)', 'vừa (nước)', 'lớn (dầu nhớt)'], LL = [1.4, 2.1, 2.9, 3.8, 4.8], FQ = LL.map(l => Math.sqrt(9.8 / (l / 10)) / PI2), W0 = 2.4;
    wall(root); root.add(Lab.box(15, 0.25, 0.8, M(0x8f98a8, 0.5), 0, TOP + 0.12, 0, 0.04));
    const pen = (g, x, L, col, r) => { const b = ball(r, Lab.mat.metal(col, 0.35)), s = line(g, 0xffffff, 0.02); g.add(b); return { set(th) { const p = V(x + L * Math.sin(th), TOP - L * Math.cos(th), 0); b.position.copy(p); s.put(V(x, TOP, 0), p); } }; };
    const G0 = new T.Group(), G1 = new T.Group(); root.add(G0, G1); const p0 = pen(G0, -2.5, 4.6, 0xd9413a, 0.34), ps = LL.map((l, i) => pen(G1, -6 + i * 2.1, l, 0x9fb4c8, 0.2)), pd = LL.map((l, i) => { const g = new T.Group(); G1.add(g); return { g, p: pen(g, 5.6, l, 0xe0a030, 0.36) }; }); noSh(root);
    const lD = ctx.label('Con lắc điều khiển', V()), lb = ctx.label('', V(-1, 3.8, 0), 'red'); lb.pri = 4; const gr = graph(240, 84);
    const amp = i => { const r = FQ[S.d] / FQ[i]; return 2.3 / Math.sqrt((1 - r * r) ** 2 + (0.1 * r) ** 2); };
    function paint() { G0.visible = !S.tab; G1.visible = !!S.tab; lD.on = !!S.tab;
      if (!S.tab) lead(hud, paint, S, tabs(S, ['Dao động tắt dần', 'Cưỡng bức và cộng hưởng'], () => { S.go = false; A.t = 0; }), 'Dao động tắt dần: biên độ giảm dần theo thời gian',
        `Kéo con lắc lệch 30° rồi thả trong môi trường có lực cản ${BN[S.b]}. <b>Dự đoán: biên độ thay đổi thế nào theo thời gian? Lực cản lớn hơn thì dao động tắt nhanh hay chậm hơn?</b>`,
        'Do lực cản, <b>biên độ và cơ năng giảm dần</b>; phần cơ năng mất đi chuyển thành <b>nhiệt</b>. Lực cản càng lớn thì dao động <b>tắt càng nhanh</b>. Ứng dụng: bộ giảm xóc của ô tô, xe máy.',
        [[S.go ? '↺ Giữ lại ở vị trí đầu' : '▶ Thả con lắc', () => { S.go = !S.go; A.t = 0; }, 'pri']], side([hS('Lực cản của môi trường', 0, 2, 1, S.b, x => { S.b = x; A.t = 0; paint(); }, x => BN[x].split(' ')[0])], gr));
      else lead(hud, paint, S, tabs(S, ['Dao động tắt dần', 'Cưỡng bức và cộng hưởng'], () => { S.go = false; A.t = 0; }), 'Cộng hưởng: f cưỡng bức = f riêng → biên độ cực đại',
        `Năm con lắc nhẹ dài ngắn khác nhau treo chung một dây với con lắc điều khiển nặng (màu cam, dài ${fm(LL[S.d] * 10, 0)} cm). <b>Dự đoán: các con lắc nhẹ dao động theo với tần số nào? Con lắc nào dao động mạnh nhất?</b>`,
        `Cả năm con lắc <b>dao động cưỡng bức</b> với <b>tần số của con lắc điều khiển</b> (${fm(FQ[S.d], 2)} Hz). Con lắc có <b>tần số riêng bằng tần số cưỡng bức</b> (cùng chiều dài) dao động với <b>biên độ lớn nhất</b>: hiện tượng <b>cộng hưởng</b>. Cộng hưởng có lợi (hộp đàn) và có hại (cầu, nhà cao tầng rung mạnh).`,
        [[S.go ? '↺ Dừng lại' : '▶ Cho con lắc điều khiển dao động', () => { S.go = !S.go; A.t = 0; }, 'pri']], side([hS('Chiều dài con lắc điều khiển', 0, 4, 1, S.d, x => { S.d = x; A.t = 0; paint(); }, x => fm(LL[x] * 10, 0) + ' cm')], gr)); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Dao động tắt dần. Dao động cưỡng bức. Cộng hưởng', GR + 'Dao động tắt dần, cưỡng bức. Cộng hưởng');
    ui.p(P, '<b>Dao động tắt dần</b>: biên độ giảm dần theo thời gian do lực cản. <b>Dao động cưỡng bức</b>: dao động dưới tác dụng của ngoại lực tuần hoàn, có tần số bằng tần số của ngoại lực.');
    ui.p(P, '<b>Cộng hưởng</b>: biên độ dao động cưỡng bức tăng đến cực đại khi tần số của lực cưỡng bức bằng tần số riêng của hệ.');
    ui.note(P, 'Đồ thị ở thẻ cộng hưởng: biên độ của mỗi con lắc nhẹ (chấm) theo tần số riêng của nó; đỉnh nằm tại tần số của con lắc điều khiển.');
    Lab.details(P, ANS, 'Tần số riêng f = (1/2π)·√(g/l): con lắc 14 cm ≈ 1,33 Hz; 21 cm ≈ 1,09 Hz; 29 cm ≈ 0,93 Hz; 38 cm ≈ 0,81 Hz; 48 cm ≈ 0,72 Hz.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt; const t = A.t;
      if (!S.tab) { const b = BB[S.b], th = 30 * D2R * Math.exp(-b * t) * Math.cos(W0 * t); p0.set(th); lb.el.textContent = 't = ' + fm(t) + ' s · góc lệch ' + fm(th / D2R, 0) + '° · biên độ còn ' + fm(30 * Math.exp(-b * t), 0) + '°';
        const tm = Math.min(t, 16), pts = [], e1 = [], e2 = []; for (let i = 0; i <= 160; i++) { const q = tm * i / 160, e = 30 * Math.exp(-b * q); pts.push([q, e * Math.cos(W0 * q)]); e1.push([q, e]); e2.push([q, -e]); }
        gr.draw([{ pts: e1, col: '#c9cfdd' }, { pts: e2, col: '#c9cfdd' }, { pts, col: '#c8202f' }], 16, -30, 30, 't (s)', 'góc (°)'); return; }
      const wd = PI2 * FQ[S.d] * 0.75, k = S.go ? Math.min(1, t / 4) : 0; let best = 0;
      ps.forEach((p, i) => { const a = amp(i), r = FQ[S.d] / FQ[i], lag = i === S.d ? Math.PI / 2 : r < 1 ? 0.2 : Math.PI - 0.2; p.set(a * k * D2R * Math.sin(wd * t - lag)); if (a > amp(best)) best = i; });
      lD.anchor.set(5.6, TOP - LL[S.d] - 0.95, 0); pd.forEach((q, i) => { q.g.visible = i === S.d; if (i === S.d) q.p.set((S.go ? 14 : 0) * D2R * Math.sin(wd * t)); });
      lb.el.textContent = S.go ? 'Tần số cưỡng bức ' + fm(FQ[S.d], 2) + ' Hz · con lắc ' + fm(LL[best] * 10, 0) + ' cm dao động mạnh nhất' : 'Các con lắc đang đứng yên';
      const cv = []; for (let i = 0; i <= 80; i++) { const f = 0.5 + 1.1 * i / 80, r = FQ[S.d] / f; cv.push([f, 2.3 / Math.sqrt((1 - r * r) ** 2 + (0.1 * r) ** 2)]); }
      gr.draw([{ pts: cv, col: '#c9cfdd' }, { pts: FQ.map((f, i) => [f, amp(i)]), col: '#c8202f', dots: 1 }], 1.6, 0, 25, 'f riêng (Hz)', 'biên độ (°)'); } };
  },
});
})();
