/* KHTN 9 – Hóa (1): tính chất của kim loại, dãy hoạt động hóa học, tách kim loại – hợp kim, đá vôi và công nghiệp silicate, chu trình carbon */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte, h = Lab.h;
const { tm, stick, cone, ray, dash, tabs, ball, poly, stream, basic, fm, nf, ANS } = Lab.k, UP = V(0, 1, 0);
/* ---- dụng cụ hóa học dùng chung ---- */
const TUBE = [[0, 0], [0.25, 0.05], [0.4, 0.25], [0.45, 0.5], [0.45, 3.6], [0.5, 3.7]];
const pot = (g, prof, x, y, col, op = 0.6) => { const v = Lab.vessel(prof); v.position.set(x, y, 0); const liq = new Lab.Liquid(prof, col, op); v.add(liq.mesh); g.add(v); return { v, liq }; };
const bubbles = (g, n, r = 0.05, col = 0xffffff) => { const ms = Array.from({ length: n }, () => { const m = ball(r, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85 })); m.u = Math.random(); m.ox = Math.random() * 2 - 1; m.oz = Math.random() * 2 - 1; m.visible = false; g.add(m); return m; });
  return { ms, step(dt, rate, x, y0, y1, rad, grow = 0) { ms.forEach((m, i) => { m.u += dt * (0.45 + 0.25 * (i % 3)); if (m.u > 1) m.u -= 1; m.visible = i / n < rate; m.position.set(x + m.ox * rad * (1 + grow * m.u), lerp(y0, y1, m.u), m.oz * rad * (1 + grow * m.u)); }); } }; };
const flame = (g, x, y, s = 1, col = 0xffa030) => { const f = new T.Group(), a = new T.Mesh(new T.ConeGeometry(0.28, 1.0, 14), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85, depthWrite: false })), b = new T.Mesh(new T.ConeGeometry(0.14, 0.55, 12), new T.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0.9, depthWrite: false })); a.position.y = 0.5; b.position.y = 0.3; f.add(a, b); f.position.set(x, y, 0); f.scale.setScalar(s); f.s0 = s; g.add(f); f.flick = t => f.scale.set(f.s0 * (1 + 0.06 * Math.sin(t * 17)), f.s0 * (1 + 0.12 * Math.sin(t * 23 + 1)), f.s0); return f; };
const mixc = (a, b, t) => new T.Color(a).lerp(new T.Color(b), clamp(t));
const wall = root => root.add(Lab.box(20, 10, 0.1, M(0x10182f, 0.9), 0, 4.4, -1.6, 0.05)), bench = (root, y) => root.add(Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, y - 0.15, 0, 0.04));
Lab.k9 = { TUBE, pot, bubbles, flame, mixc, wall, bench };
const reuse = (id, nid, group, title) => { const s = Lab.sims.find(x => x.id === id); if (s) Lab.register(Object.assign({}, s, { id: nid, subject: 'khtn', group, title: title || s.title })); };
Lab.k9.reuse = reuse;

/* ---------- Tính chất của kim loại: tác dụng với phi kim ---------- */
Lab.register({
  id: 'kim-loai-phi-kim', subject: 'khtn', group: 'KHTN 9 · Tính chất chung của kim loại', icon: '🔥', title: 'Kim loại với phi kim', desc: 'Sắt cháy trong oxygen, natri cháy trong khí chlorine, sắt tác dụng với lưu huỳnh',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0 }, B = 2.8;
    const R = [['Sắt cháy trong oxygen', 'Dây sắt nung đỏ + khí O₂', 0xffffff, 0.04, 0xffb040, 0x3a2a20, 'Dây sắt <b>cháy sáng chói, bắn ra các tia lửa</b>, tạo các hạt nóng chảy màu nâu đen rơi xuống đáy bình: <b>3Fe + 2O₂ → Fe₃O₄</b> (oxide sắt từ). Hầu hết kim loại (trừ Ag, Au, Pt) tác dụng với oxygen tạo <b>oxide</b>. Đáy bình cần có lớp nước hoặc cát để bình không bị nứt.', 'Tia lửa sáng chói, hạt nâu đen Fe₃O₄'],
      ['Natri cháy trong khí chlorine', 'Natri nóng chảy + khí Cl₂', 0xc8e060, 0.3, 0xffe040, 0xffffff, 'Natri <b>cháy với ngọn lửa vàng</b>, màu vàng lục của khí chlorine nhạt dần và xuất hiện <b>khói trắng</b> bám vào thành bình: <b>2Na + Cl₂ → 2NaCl</b> (muối ăn). Kim loại tác dụng với phi kim (Cl₂, S…) tạo thành <b>muối</b>.', 'Ngọn lửa vàng, khói trắng NaCl'],
      ['Sắt tác dụng với lưu huỳnh', 'Hỗn hợp bột sắt và bột lưu huỳnh', 0, 0, 0xff5020, 0x4a4a52, 'Khi đun nóng, hỗn hợp <b>cháy sáng đỏ lan dần</b> (phản ứng tỏa nhiệt), tạo chất rắn màu <b>đen xám</b> không bị nam châm hút: <b>Fe + S → FeS</b> (iron(II) sulfide). Nhiều kim loại khác (Na, Mg, Al, Zn, Cu…) cũng phản ứng với lưu huỳnh khi đun nóng tạo muối sulfide.', 'Hỗn hợp nóng đỏ lan dần → FeS đen xám']];
    wall(root); bench(root, B); const jar = Lab.beaker(1.7, 4.0); jar.position.set(0, B, 0); const gm = tm(0xc8e060, 0.3), gas = Lab.cyl(1.55, 3.7, gm, 0, B + 1.95, 0, 32), lid = Lab.box(3.8, 0.12, 3.8, Lab.mat.glass(0.3), 0, B + 4.06, 0, 0.03), rod = Lab.cyl(0.04, 3.2, Lab.mat.metal(0xb9c2d0, 0.4), 0, B + 4.2, 0, 8), pm = new T.MeshStandardMaterial({ color: 0x8f98a8, roughness: 0.5, emissive: 0x000000 }), piece = ball(0.22, pm, 0, B + 2.6, 0), JG = new T.Group(); JG.add(jar, gas, lid, rod, piece); root.add(JG);
    const mm = new T.MeshStandardMaterial({ color: 0xb0a860, roughness: 0.8, emissive: 0x000000 }), MG = new T.Group(), dish = Lab.cyl(1.9, 0.2, M(0xe8ecf5, 0.6), 0, B + 0.1, 0, 32), mound = ball(1, mm, 0, B + 0.35, 0, 1.5, 0.45, 1.0); MG.add(dish, mound); const fl = flame(MG, -1.9, B + 0.1, 0.8); root.add(MG);
    const sp = bubbles(root, 26, 0.05, 0xffb040), sm = bubbles(root, 30, 0.1, 0xffffff), lb = ctx.label('', V(0, 7.75, 0), 'red'); lb.pri = 4;
    function paint() { const r = R[S.tab];
      lead(hud, paint, S, tabs(S, ['Fe + O₂', 'Na + Cl₂', 'Fe + S'], () => { S.go = false; A.p = 0; }), r[0],
        r[1] + '. <b>Dự đoán: hiện tượng gì xảy ra? Sản phẩm tạo thành thuộc loại hợp chất nào (oxide hay muối)?</b>', r[6],
        [[S.go ? '↺ Làm lại' : (S.tab === 2 ? '🔥 Đun nóng hỗn hợp' : '🔥 Đưa kim loại vào bình'), () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 5.4, 22], [0, 4.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Tính chất hóa học của kim loại: tác dụng với phi kim', 'KHTN 9 · Tính chất chung của kim loại');
    ui.p(P, '<b>Tính chất vật lí chung của kim loại:</b> tính dẻo (dát mỏng, kéo sợi), dẫn điện, dẫn nhiệt, có ánh kim. Một số kim loại khác nhau nhiều về khối lượng riêng, nhiệt độ nóng chảy, độ cứng.');
    ui.eq(P, '3Fe + 2O₂ → Fe₃O₄     2Na + Cl₂ → 2NaCl     Fe + S → FeS');
    ui.note(P, 'Khí chlorine độc: thí nghiệm thật phải làm trong tủ hút. Mô phỏng tô đậm màu khí cho dễ thấy.');
    Lab.details(P, ANS, 'Kim loại + oxygen → oxide (thường là oxide base). Kim loại + phi kim khác (Cl₂, S) → muối.<br>Ứng dụng tính chất vật lí: nhôm, đồng làm dây điện; nhôm, inox làm nồi; vàng, bạc làm trang sức.');
    paint();
    return { hudOnly: true, update(dt, time) {
      const r = R[S.tab], j = S.tab < 2; if (S.go) A.p = Math.min(1, A.p + dt / 7); JG.visible = j; MG.visible = !j; const p = A.p, hot = S.go ? Math.sin(Math.PI * clamp(p * 1.15)) : 0;
      if (j) { gm.color.set(r[2] || 0xffffff); gm.opacity = r[3] * (1 - 0.8 * p); pm.color.copy(mixc(S.tab ? 0xd8dce4 : 0x8f98a8, r[5], p)); pm.emissive.set(r[4]).multiplyScalar(hot); piece.scale.setScalar(1 - 0.4 * p);
        if (S.tab === 0) { sp.step(dt * 2.2, hot, 0, B + 2.6, B + 0.3, 0.2, 6); sm.step(dt, 0, 0, 0, 0, 0); } else { sp.step(dt, 0, 0, 0, 0, 0); sm.step(dt * 0.6, hot + p * 0.6, 0, B + 2.6, B + 3.8, 0.3, 4); } }
      else { sp.step(dt, 0, 0, 0, 0, 0); sm.step(dt, 0, 0, 0, 0, 0); mm.color.copy(mixc(0xb0a860, r[5], p * 1.3)); mm.emissive.set(r[4]).multiplyScalar(hot * 0.9); fl.visible = S.go && p < 0.3; fl.flick(time); }
      lb.el.textContent = !S.go ? r[1] : p < 1 ? r[7] : 'Sản phẩm: ' + ['Fe₃O₄', 'NaCl', 'FeS'][S.tab];
    } };
  },
});

/* ---------- Dãy hoạt động hóa học ---------- */
Lab.register({
  id: 'day-hoat-dong-hoa-hoc', subject: 'khtn', group: 'KHTN 9 · Dãy hoạt động hóa học', icon: '🧪', title: 'Dãy hoạt động hóa học', desc: 'So sánh kim loại tác dụng với dung dịch HCl; kim loại mạnh đẩy kim loại yếu hơn ra khỏi dung dịch muối',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, pair: 0, show: false }, A = { p: 0 }, B = 2.9, G0 = new T.Group(), G1 = new T.Group();
    wall(root); bench(root, B); root.add(G0, G1);
    const MT = [['Mg', 0xd8dce4, 1], ['Al', 0xc9ced6, 0.7], ['Zn', 0xa8b0bc, 0.45], ['Fe', 0x7d8590, 0.2], ['Cu', 0xc8763a, 0], ['Ag', 0xe8ecf5, 0]];
    const TB = MT.map((m, i) => { const x = -6.5 + i * 2.6, t = pot(G0, TUBE, x, B + 0.2, 0xdff0ff, 0.35); G0.add(Lab.box(0.5, 0.2, 0.3, Lab.mat.metal(m[1], 0.4), x, B + 0.5, 0, 0.03)); const s = Lab.textSprite(m[0], { size: 0.5, color: '#ffd84a' }); s.position.set(x, B + 4.4, 0); G0.add(s); return { x, t, b: bubbles(G0, 14, 0.045) }; });
    const PR = [['Fe + CuSO₄', 'Đinh sắt', 'dung dịch CuSO₄ màu xanh lam', 0x7d8590, 0x3f8fe0, 0xa8d8b0, 0xb5651d, 'Có lớp <b>đồng màu đỏ</b> bám ngoài đinh sắt, màu xanh lam của dung dịch <b>nhạt dần</b>: <b>Fe + CuSO₄ → FeSO₄ + Cu</b>. Sắt hoạt động hóa học mạnh hơn đồng nên đẩy được đồng ra khỏi dung dịch muối.'],
      ['Cu + AgNO₃', 'Dây đồng', 'dung dịch AgNO₃ không màu', 0xc8763a, 0xe8f4ff, 0x6db8f0, 0xe8ecf5, 'Có lớp <b>bạc màu trắng xám</b> bám trên dây đồng, dung dịch chuyển dần sang <b>màu xanh lam</b>: <b>Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag</b>. Đồng hoạt động hóa học mạnh hơn bạc.'],
      ['Zn + CuSO₄', 'Lá kẽm', 'dung dịch CuSO₄ màu xanh lam', 0xa8b0bc, 0x3f8fe0, 0xe8f4ff, 0xb5651d, 'Đồng đỏ bám trên lá kẽm, dung dịch <b>mất màu xanh</b>: <b>Zn + CuSO₄ → ZnSO₄ + Cu</b>. Kẽm hoạt động hóa học mạnh hơn đồng.'],
      ['Cu + FeSO₄', 'Dây đồng', 'dung dịch FeSO₄ màu lục nhạt', 0xc8763a, 0xa8d8b0, 0xa8d8b0, null, '<b>Không có hiện tượng gì.</b> Đồng hoạt động hóa học yếu hơn sắt nên không đẩy được sắt ra khỏi dung dịch muối.']];
    const BK = [[0, 0], [1.5, 0], [1.6, 0.1], [1.6, 3.4], [1.68, 3.5]], bk = pot(G1, BK, 0, B, 0x3f8fe0, 0.6); bk.liq.set(0.08, 2.6);
    const s0 = new T.MeshStandardMaterial({ color: 0x7d8590, roughness: 0.4, metalness: 0.7 }), s1 = new T.MeshStandardMaterial({ color: 0x7d8590, roughness: 0.6, metalness: 0.5 }), strip = new T.Group(); strip.add(Lab.box(0.3, 2.2, 0.3, s0, 0, 2.3, 0, 0.03), Lab.box(0.34, 2.4, 0.34, s1, 0, 0, 0, 0.03)); G1.add(strip);
    const lb = ctx.label('', V(0, 7.75, 0), 'red'); lb.pri = 4;
    function paint() {
      const tb = tabs(S, ['Với dung dịch HCl', 'Với dung dịch muối'], () => { S.go = false; A.p = 0; });
      if (S.tab === 0) lead(hud, paint, S, tb, 'Cho 6 kim loại vào dung dịch HCl cùng nồng độ',
        'Sáu ống nghiệm chứa lần lượt Mg, Al, Zn, Fe, Cu, Ag. Rót vào mỗi ống cùng một lượng dung dịch HCl. <b>Dự đoán: ống nào sủi bọt khí mạnh nhất? Ống nào không phản ứng? Hãy xếp các kim loại theo mức độ hoạt động giảm dần.</b>',
        'Mg sủi bọt mạnh nhất, rồi đến Al, Zn, Fe; <b>Cu và Ag không phản ứng</b>. Khí thoát ra là hydrogen, ví dụ <b>Mg + 2HCl → MgCl₂ + H₂↑</b>, <b>Fe + 2HCl → FeCl₂ + H₂↑</b>. Từ nhiều thí nghiệm như vậy, người ta xếp được <b>dãy hoạt động hóa học</b>: <b>K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au</b>. Từ trái sang phải mức độ hoạt động giảm dần; kim loại đứng trước H đẩy được hydrogen ra khỏi dung dịch acid (HCl, H₂SO₄ loãng); K, Na, Ca tác dụng với nước ở nhiệt độ thường.',
        [[S.go ? '↺ Làm lại' : '▶ Rót dung dịch HCl', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
      else { const p = PR[S.pair]; lead(hud, paint, S, tb.concat(['|'], PR.map((x, k) => [x[0], () => { S.pair = k; S.go = false; A.p = 0; S.show = false; }, S.pair === k ? 'on' : ''])), p[1] + ' trong ' + p[2],
        'Nhúng ' + p[1].toLowerCase() + ' vào ' + p[2] + ' và để yên vài phút. <b>Dự đoán: có phản ứng xảy ra không? Nếu có, bề mặt kim loại và màu dung dịch thay đổi thế nào?</b>',
        p[7] + ' <b>Quy tắc:</b> kim loại đứng trước (trừ K, Na, Ca…) đẩy được kim loại đứng sau ra khỏi dung dịch muối.', [[S.go ? '↺ Lấy kim loại ra' : '▶ Nhúng kim loại vào', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    }
    ctx.view([0, 5.4, 22], [0, 4.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Dãy hoạt động hóa học của kim loại', 'KHTN 9 · Dãy hoạt động hóa học');
    ui.eq(P, 'K  Na  Ca  Mg  Al  Zn  Fe  Pb  (H)  Cu  Ag  Au');
    ui.p(P, 'Ý nghĩa: (1) mức độ hoạt động giảm dần từ trái sang phải; (2) kim loại đứng trước Mg tác dụng với nước ở nhiệt độ thường; (3) kim loại đứng trước H tác dụng với dung dịch acid giải phóng H₂; (4) kim loại đứng trước đẩy kim loại đứng sau ra khỏi dung dịch muối.');
    Lab.details(P, ANS, 'Thứ tự sủi bọt: Mg &gt; Al &gt; Zn &gt; Fe; Cu, Ag không phản ứng.<br>Fe + CuSO₄: có; Cu + AgNO₃: có; Zn + CuSO₄: có; Cu + FeSO₄: không.<br>Kim loại + nước: 2Na + 2H₂O → 2NaOH + H₂↑ (xem mô phỏng "Kim loại với nước" cùng bài).');
    paint();
    return { hudOnly: true, update(dt) {
      if (S.go) A.p = Math.min(1, A.p + dt / (S.tab ? 8 : 2.5)); G0.visible = S.tab === 0; G1.visible = S.tab === 1; const p = A.p;
      if (S.tab === 0) { TB.forEach((t, i) => { t.t.liq.set(0.06, 0.06 + 2.3 * p); t.b.step(dt * (0.6 + MT[i][2]), p >= 1 ? MT[i][2] : 0, t.x, B + 0.75, B + 2.45, 0.28); }); lb.el.textContent = !S.go ? 'Mg · Al · Zn · Fe · Cu · Ag' : 'Sủi bọt khí H₂: Mg > Al > Zn > Fe; Cu, Ag không phản ứng'; }
      else { const r = PR[S.pair], dip = S.go ? smooth(clamp(p * 6)) : 0, q = clamp((p - 0.17) / 0.83); strip.position.set(0, B + 3.6 - 2.2 * dip, 0); s0.color.set(r[3]); s1.color.copy(mixc(r[3], r[6] === null ? r[3] : r[6], q * 1.4)); s1.metalness = r[6] === null ? 0.7 : 0.7 - 0.4 * q; bk.liq.color(mixc(r[4], r[5], q));
        lb.el.textContent = !S.go ? r[0] : r[6] === null ? 'Không có hiện tượng' : q < 1 ? 'Kim loại mới bám dần lên bề mặt…' : 'Kim loại mạnh hơn đã đẩy kim loại yếu hơn ra khỏi muối'; }
    } };
  },
});
reuse('kim-loai-kiem-nuoc', 'kim-loai-nuoc-9', 'KHTN 9 · Dãy hoạt động hóa học', 'Kim loại với nước');

/* ---------- Tách kim loại, hợp kim ---------- */
Lab.register({
  id: 'lo-cao-hop-kim', subject: 'khtn', group: 'KHTN 9 · Tách kim loại và hợp kim', icon: '🏭', title: 'Lò cao, hợp kim', desc: 'Luyện gang trong lò cao: CO khử oxide sắt; vì sao hợp kim cứng hơn kim loại nguyên chất',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, alloy: false, go: false, show: false }, A = { p: 0, key: '' }, G0 = new T.Group(), G1 = new T.Group(), LG = new T.Group(), B = 2.4; wall(root); root.add(G0, G1); G1.add(LG);
    const PF = [[0, 0], [1.5, 0], [1.8, 0.5], [2.3, 1.9], [1.3, 5.2], [1.4, 5.4]], fur = Lab.vessel(PF, { op: 0.22 }); fur.position.set(-1, B, 0); const iron = new Lab.Liquid(PF, 0xff8a20, 0.9), slag = new Lab.Liquid(PF, 0x8a7a6a, 0.9); iron.set(0.05, 0.45); slag.set(0.45, 0.7); fur.add(iron.mesh, slag.mesh); G0.add(fur);
    const hm = new T.MeshBasicMaterial({ color: 0xff6a20, transparent: true, opacity: 0.35, depthWrite: false }); G0.add(ball(1.5, hm, -1, B + 1.6, 0, 1.2, 0.9, 1));
    const X0 = -1, ST = [[0x9a4a2a, -0.5], [0x202020, 0.0], [0xe8e8e0, 0.5]].map(c => stream(G0, [V(X0 + c[1], B + 5.9, 0), V(X0 + c[1] * 1.8, B + 3.4, 0), V(X0 + c[1] * 2.4, B + 1.2, 0)], 7, c[0], 0.13)),
      AIR = [-1, 1].map(s => stream(G0, [V(X0 + s * 4.2, B + 1.3, 0), V(X0 + s * 2.3, B + 1.3, 0), V(X0 + s * 0.8, B + 1.5, 0)], 5, 0xffc060, 0.07)), CO = [-0.8, 0.8].map(o => stream(G0, [V(X0 + o, B + 1.6, 0.6), V(X0 + o * 1.3, B + 3.6, 0.6), V(X0 + o * 0.6, B + 5.4, 0.6), V(X0 + o * 2.2, B + 6.2, 0.6)], 7, 0xb8c0d8, 0.07));
    G0.add(Lab.tube([V(X0 + 1.5, B + 0.2, 0), V(X0 + 3.0, B + 0.2, 0), V(X0 + 3.6, B - 0.1, 0)], 0.1, M(0xff8a20, 0.5), 20), Lab.tube([V(X0 - 1.75, B + 0.6, 0), V(X0 - 3.2, B + 0.6, 0), V(X0 - 3.8, B + 0.3, 0)], 0.1, M(0x8a7a6a, 0.6), 20));
    const L0 = [ctx.label('Quặng sắt, than cốc, đá vôi', V(X0 + 3.4, B + 5.7, 0)), ctx.label('Không khí nóng', V(X0 + 5.6, B + 1.3, 0)), ctx.label('Gang lỏng', V(X0 + 4.6, B + 0.1, 0), 'red'), ctx.label('Xỉ', V(X0 - 4.3, B + 0.5, 0))];
    const am = M(0xb9c2d0, 0.4), bm2 = M(0x3a3f4a, 0.5); let ROWS = [];
    function lattice() { Lab.clearGroup(LG); ROWS = []; for (let r = 0; r < 4; r++) { const g = new T.Group(); for (let c = 0; c < 9; c++) { const al = S.alloy && ((r === 1 && (c === 2 || c === 6)) || (r === 2 && c === 4)); g.add(ball(al ? 0.3 : 0.42, al ? bm2 : am, -3.6 + c * 0.9 + (r % 2) * 0.45, 3.2 + r * 0.78, 0)); } LG.add(g); ROWS.push(g); } }
    const arr = new T.Group(); ray(arr, V(-6.4, 5.95, 0), V(-4.6, 5.95, 0), basic(0xff5a4a), 0.07, 0.99); G1.add(arr);
    const lb = ctx.label('', V(0, 7.9, 0), 'red'); lb.pri = 4;
    function paint() {
      const tb = tabs(S, ['Lò cao luyện gang', 'Hợp kim'], () => { S.go = false; A.p = 0; });
      if (S.tab === 0) lead(hud, paint, S, tb, 'Mặt cắt lò cao luyện gang',
        'Nguyên liệu nạp từ đỉnh lò: <b>quặng sắt</b> (hematite, chủ yếu Fe₂O₃), <b>than cốc</b> (C) và <b>đá vôi</b>. Không khí nóng được thổi vào từ phía dưới. <b>Dự đoán: chất nào đã "lấy" oxygen ra khỏi oxide sắt? Than cốc có mấy vai trò? Đá vôi cho vào để làm gì?</b>',
        'Than cốc cháy tỏa nhiệt: C + O₂ → CO₂, rồi CO₂ + C → 2CO. <b>Khí CO khử oxide sắt</b> ở nhiệt độ cao: <b>Fe₂O₃ + 3CO → 2Fe + 3CO₂</b>. Sắt nóng chảy hòa tan một ít carbon tạo thành <b>gang lỏng</b> chảy xuống đáy lò. Đá vôi phân hủy thành CaO, kết hợp với tạp chất SiO₂ thành <b>xỉ</b> (CaSiO₃) nhẹ hơn, nổi trên gang. <b>Phương pháp tách kim loại</b> phụ thuộc mức độ hoạt động: kim loại mạnh (Na, Al…) dùng <b>điện phân nóng chảy</b>; kim loại trung bình (Zn, Fe…) dùng C, CO khử oxide (với ZnS: đốt thành ZnO rồi khử bằng C); kim loại yếu có thể chỉ cần nung.', []);
      else lead(hud, paint, S, tb.concat(['|'], [['Kim loại nguyên chất', () => { S.alloy = false; S.go = false; A.p = 0; }, S.alloy ? '' : 'on'], ['Hợp kim', () => { S.alloy = true; S.go = false; A.p = 0; }, S.alloy ? 'on' : '']]), S.alloy ? 'Mô hình hợp kim: có thêm nguyên tử của nguyên tố khác' : 'Mô hình kim loại nguyên chất: các lớp nguyên tử xếp đều đặn',
        'Tác dụng một lực đẩy lên các lớp nguyên tử phía trên. <b>Dự đoán: ở kim loại nguyên chất, các lớp nguyên tử có trượt lên nhau dễ dàng không? Khi có thêm nguyên tử khác kích thước chen vào (hợp kim) thì sao?</b>',
        'Trong kim loại nguyên chất, các lớp nguyên tử giống nhau <b>trượt lên nhau dễ dàng</b> nên kim loại mềm, dẻo. Trong <b>hợp kim</b> (vật liệu kim loại chứa một kim loại cơ bản và một số kim loại hoặc phi kim khác), các nguyên tử khác kích thước làm mạng tinh thể bị xô lệch, <b>cản trở sự trượt</b> nên hợp kim thường <b>cứng và bền hơn</b>. <b>Gang</b>: sắt với 2–5% carbon, cứng, giòn, dùng đúc bệ máy, nắp cống. <b>Thép</b>: sắt với dưới 2% carbon, cứng, dẻo, dùng trong xây dựng, chế tạo máy; thép không gỉ (inox) có thêm Cr, Ni. <b>Duralumin</b>: nhôm với Cu, Mg, Mn; nhẹ, bền, dùng chế tạo máy bay.',
        [[S.go ? '↺ Thôi tác dụng lực' : '▶ Tác dụng lực', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
    }
    ctx.view([0, 5.6, 23], [0, 4.3, 0], { min: 6, max: 60 });
    ui.title(P, 'Tách kim loại – Hợp kim', 'KHTN 9 · Tách kim loại và hợp kim');
    ui.eq(P, 'Fe₂O₃ + 3CO → 2Fe + 3CO₂');
    ui.p(P, 'Luyện thép từ gang: thổi khí oxygen vào gang nóng chảy để oxi hóa bớt carbon và các tạp chất (Si, Mn, S, P).');
    ui.note(P, 'Điện phân nóng chảy Al₂O₃ để sản xuất nhôm: mở mô phỏng "Điện phân Al₂O₃" trong cùng bài.');
    Lab.details(P, ANS, 'CO là chất khử oxide sắt. Than cốc: nhiên liệu tỏa nhiệt, tạo CO, và là nguồn carbon tan vào sắt tạo gang. Đá vôi: tạo xỉ loại bỏ SiO₂.<br>Hợp kim cứng hơn vì các lớp nguyên tử khó trượt lên nhau.');
    paint();
    return { hudOnly: true, update(dt, time) {
      G0.visible = S.tab === 0; G1.visible = S.tab === 1; L0.forEach(l => l.on = S.tab === 0); const key = S.tab + '|' + S.alloy; if (key !== A.key) { A.key = key; lattice(); }
      if (S.tab === 0) { ST.forEach(s => s.step(dt * 0.12)); AIR.forEach(s => s.step(dt * 0.4)); CO.forEach(s => s.step(dt * 0.2)); hm.opacity = 0.3 + 0.08 * Math.sin(time * 5); lb.el.textContent = 'Fe₂O₃ + 3CO → 2Fe + 3CO₂ (khoảng 1 500–2 000 °C ở bụng lò)'; }
      else { if (S.go) A.p = Math.min(1, A.p + dt / 2.5); const sh = S.alloy ? 0.1 * smooth(A.p) + (S.go && A.p >= 1 ? 0.02 * Math.sin(time * 30) : 0) : 0.9 * smooth(A.p); ROWS.forEach((g, r) => g.position.x = r >= 2 ? sh : 0); arr.visible = S.go; arr.position.x = sh * 0.5;
        lb.el.textContent = !S.go ? (S.alloy ? 'Hợp kim' : 'Kim loại nguyên chất') : S.alloy ? 'Các lớp nguyên tử bị cản, khó trượt → cứng hơn' : 'Các lớp nguyên tử trượt dễ dàng → mềm, dẻo'; }
    } };
  },
});
reuse('dien-phan-al2o3', 'dien-phan-al2o3-9', 'KHTN 9 · Tách kim loại và hợp kim', 'Điện phân Al₂O₃');

/* ---------- Đá vôi và công nghiệp silicate ---------- */
Lab.register({
  id: 'da-voi-silicate', subject: 'khtn', group: 'KHTN 9 · Đá vôi và công nghiệp silicate', icon: '🧱', title: 'Đá vôi, silicate', desc: 'Nung đá vôi thành vôi sống, tôi vôi; nguyên liệu và sản phẩm của công nghiệp gốm, thủy tinh, xi măng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, k: 0, show: false }, A = { p: 0 }, B = 2.8, G = [0, 1, 2].map(() => { const g = new T.Group(); root.add(g); return g; }); wall(root); bench(root, B);
    /* nung vôi */
    const km = new T.MeshStandardMaterial({ color: 0x9a6a4a, roughness: 0.9 }), fire = new T.MeshBasicMaterial({ color: 0xff6a20, transparent: true, opacity: 0, depthWrite: false }); G[0].add(Lab.box(4.6, 0.5, 2.6, km, 0, B + 0.25, 0, 0.05), Lab.box(0.5, 3.4, 2.6, km, -2.05, B + 2.2, 0, 0.05), Lab.box(0.5, 3.4, 2.6, km, 2.05, B + 2.2, 0, 0.05), Lab.box(3.6, 3.0, 0.3, km, 0, B + 2.0, -1.15, 0.05), Lab.box(3.5, 1.0, 1.8, fire, 0, B + 1.0, 0, 0.2));
    const LM = [], lmm = new T.MeshStandardMaterial({ color: 0x8f98a8, roughness: 0.9 }); for (let i = 0; i < 9; i++) { const b = ball(0.42, lmm, -1.2 + (i % 3) * 1.2 + (i > 5 ? 0.3 : 0), B + 1.9 + Math.floor(i / 3) * 0.6, 0.2 * (i % 2), 1.2, 0.85, 1); G[0].add(b); LM.push(b); } const co2 = bubbles(G[0], 18, 0.1, 0xb8c0d8);
    /* tôi vôi */
    const BK = [[0, 0], [1.6, 0], [1.7, 0.1], [1.7, 3.2], [1.78, 3.3]], bk = pot(G[1], BK, 0, B, 0x9fd0ff, 0.5), cao = ball(0.5, M(0xf2f0e6, 0.9), 0, B + 4.5, 0, 1.2, 0.8, 1); G[1].add(cao); const steam = bubbles(G[1], 16, 0.12, 0xffffff);
    /* silicate */
    const SI = [['Gốm, sứ', 'Đất sét, cao lanh (kaolin), cát thạch anh, fenspat', 'Nhào nguyên liệu với nước → tạo hình → sấy khô → <b>nung</b> ở nhiệt độ thích hợp (gạch ngói khoảng 900–1 000 °C, sứ 1 200–1 400 °C).', 'Gạch, ngói, chum vại, bát đĩa sứ, sứ cách điện, thiết bị vệ sinh'],
      ['Thủy tinh', 'Cát thạch anh (cát trắng, SiO₂), đá vôi (CaCO₃), soda (Na₂CO₃)', 'Trộn nguyên liệu → <b>nung chảy</b> ở khoảng 1 400 °C thành thủy tinh nhão → làm nguội từ từ → thổi, ép thành sản phẩm. Thành phần chính: Na₂SiO₃ và CaSiO₃.', 'Kính xây dựng, chai lọ, dụng cụ thí nghiệm, sợi quang'],
      ['Xi măng', 'Đá vôi, đất sét (có SiO₂, Al₂O₃), một ít quặng sắt', 'Nghiền nhỏ, trộn với nước thành bùn → <b>nung trong lò quay</b> ở 1 400–1 500 °C thành <b>clinker</b> → nghiền clinker với thạch cao thành xi măng.', 'Vữa xây, bê tông, cấu kiện đúc sẵn']];
    const OB = [new T.Group(), new T.Group(), new T.Group()]; OB.forEach(g => G[2].add(g));
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3 - r; c++) OB[0].add(Lab.box(1.5, 0.55, 0.8, M(0xb5532d, 0.9), -1.6 + c * 1.6 + r * 0.8, B + 0.3 + r * 0.6, 0, 0.04));
    OB[1].add(Lab.box(3.2, 2.6, 0.12, Lab.mat.glass(0.3), -0.6, B + 1.4, 0, 0.02), pot(OB[1], [[0, 0], [0.5, 0], [0.55, 0.1], [0.55, 1.4], [0.3, 1.9], [0.3, 2.3], [0.36, 2.35]], 2.3, B, 0x9fe0d0, 0.4).v);
    OB[2].add(Lab.box(2.4, 1.5, 1.0, M(0xcfc8b8, 0.95), 0, B + 0.75, 0, 0.3), Lab.box(2.3, 0.4, 1.02, M(0x3f8fe0, 0.8), 0, B + 0.9, 0, 0.05));
    const lb = ctx.label('', V(0, 7.75, 0), 'red'); lb.pri = 4;
    function paint() {
      const tb = tabs(S, ['Nung vôi', 'Tôi vôi', 'Công nghiệp silicate'], () => { S.go = false; A.p = 0; });
      if (S.tab === 0) lead(hud, paint, S, tb, 'Nung đá vôi trong lò', 'Đá vôi có thành phần chính là CaCO₃, là khoáng sản phổ biến ở vỏ Trái Đất. <b>Dự đoán: nung đá vôi ở khoảng 900–1 000 °C thì thu được gì? Khối lượng chất rắn tăng hay giảm? Khí thoát ra ảnh hưởng thế nào đến môi trường?</b>',
        'Đá vôi bị nhiệt phân thành <b>vôi sống</b> màu trắng và khí carbon dioxide: <b>CaCO₃ → CaO + CO₂↑</b>. Khối lượng chất rắn giảm (100 g CaCO₃ còn 56 g CaO). Vôi sống dùng trong xây dựng, khử chua đất, xử lí nước thải, luyện kim. <b>Lợi ích khai thác đá vôi:</b> nguyên liệu cho sản xuất vôi, xi măng, thủy tinh, luyện gang thép. <b>Tác hại:</b> phá hủy cảnh quan núi đá, gây bụi, tiếng ồn; lò nung thải nhiều CO₂ góp phần làm Trái Đất ấm lên. Cần khai thác có quy hoạch, tiết kiệm.', [[S.go ? '↺ Làm lại' : '🔥 Nung ở 900–1 000 °C', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
      else if (S.tab === 1) lead(hud, paint, S, tb, 'Cho vôi sống vào nước (tôi vôi)', '<b>Dự đoán: cục vôi sống gặp nước thì có hiện tượng gì? Nước nóng lên hay lạnh đi? Nhỏ phenolphthalein vào thì có màu gì?</b>',
        'Vôi sống tan rã, <b>tỏa nhiều nhiệt</b> làm nước sôi sùng sục, tạo <b>vôi tôi</b>: <b>CaO + H₂O → Ca(OH)₂</b>. Ca(OH)₂ ít tan, phần tan tạo dung dịch nước vôi trong có tính base (làm phenolphthalein hóa hồng, quỳ tím hóa xanh); phần không tan tạo vôi sữa màu trắng đục. Tôi vôi rất nguy hiểm vì nóng và có tính ăn da: không đến gần hố vôi đang tôi.', [[S.go ? '↺ Làm lại' : '▶ Thả vôi sống vào nước', () => { S.go = !S.go; A.p = 0; }, 'pri']]);
      else { const s = SI[S.k]; lead(hud, paint, S, tb.concat(['|'], SI.map((x, k) => [x[0], () => { S.k = k; S.show = false; }, S.k === k ? 'on' : ''])), 'Công nghiệp silicate: sản xuất ' + s[0].toLowerCase(),
        'Sản phẩm: ' + s[3].toLowerCase() + '. <b>Dự đoán: ' + s[0].toLowerCase() + ' được làm từ những nguyên liệu nào có sẵn trong vỏ Trái Đất? Công đoạn nào là quan trọng nhất?</b>',
        '<b>Nguyên liệu:</b> ' + s[1] + '. <b>Các công đoạn chính:</b> ' + s[2] + ' <b>Ứng dụng:</b> ' + s[3].toLowerCase() + '. Công nghiệp silicate gồm sản xuất gốm sứ, thủy tinh, xi măng từ các hợp chất của silicon; đều cần nung ở nhiệt độ cao nên tiêu tốn nhiều nhiên liệu. <b>Ứng dụng của silicon và hợp chất:</b> silicon tinh khiết là chất bán dẫn, dùng làm chip máy tính, linh kiện điện tử và pin mặt trời; SiO₂ (cát, thạch anh) dùng sản xuất thủy tinh, sợi cáp quang; đất sét và các silicate dùng làm gốm sứ, xi măng.', []); }
    }
    ctx.view([0, 5.4, 22], [0, 4.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Đá vôi và công nghiệp silicate', 'KHTN 9 · Đá vôi và công nghiệp silicate');
    ui.eq(P, 'CaCO₃ → CaO + CO₂     CaO + H₂O → Ca(OH)₂');
    ui.p(P, 'Vỏ Trái Đất chứa chủ yếu oxygen (khoảng 46%) và silicon (khoảng 28%), rồi đến Al, Fe, Ca, Na, K, Mg. Các nguyên tố này tồn tại chủ yếu ở dạng oxide và muối (silicate, carbonate).');
    Lab.details(P, ANS, 'Nung 100 g CaCO₃ thu được 56 g CaO và 44 g CO₂.<br>Gốm: đất sét, cao lanh. Thủy tinh: cát trắng, đá vôi, soda. Xi măng: đá vôi, đất sét.');
    paint();
    return { hudOnly: true, update(dt, time) {
      G.forEach((g, k) => g.visible = k === S.tab); if (S.go) A.p = Math.min(1, A.p + dt / 7); const p = A.p;
      if (S.tab === 0) { fire.opacity = S.go ? 0.55 + 0.15 * Math.sin(time * 9) : 0; lmm.color.copy(mixc(0x8f98a8, 0xf6f4ec, p)); lmm.emissive = lmm.emissive || new T.Color(); lmm.emissive.setRGB(0.5 * (S.go ? 1 - p * 0.4 : 0), 0.12 * (S.go ? 1 : 0), 0); co2.step(dt * 0.5, S.go && p < 1 ? 1 : 0, 0, B + 3.2, B + 5.6, 1.2); lb.el.textContent = !S.go ? 'Đá vôi CaCO₃ (xám)' : p < 1 ? 'CaCO₃ → CaO + CO₂↑' : 'Vôi sống CaO (trắng)'; }
      else if (S.tab === 1) { const d = S.go ? smooth(clamp(p * 5)) : 0, q = clamp((p - 0.2) / 0.8); bk.liq.set(0.08, 2.2); cao.position.y = B + 4.5 - 3.8 * d; cao.scale.setScalar(1 - 0.75 * q); bk.liq.color(mixc(0x9fd0ff, 0xf2f2ee, q * 1.5)); bk.liq.mesh.material.opacity = 0.5 + 0.4 * q; steam.step(dt * 0.7, S.go && q > 0 && q < 1 ? 1 : 0, 0, B + 2.2, B + 4.6, 1.0, 0.5); lb.el.textContent = !S.go ? 'Vôi sống CaO và nước' : q < 1 ? 'CaO + H₂O → Ca(OH)₂, tỏa nhiều nhiệt' : 'Vôi tôi Ca(OH)₂ (vôi sữa trắng đục)'; }
      else { OB.forEach((g, k) => g.visible = k === S.k); lb.el.textContent = SI[S.k][0] + ': ' + SI[S.k][1].split(',')[0].toLowerCase() + ' → nung → sản phẩm'; }
    } };
  },
});

/* ---------- Chu trình carbon và sự ấm lên toàn cầu ---------- */
Lab.register({
  id: 'chu-trinh-carbon', subject: 'khtn', group: 'KHTN 9 · Chu trình carbon và sự ấm lên toàn cầu', icon: '🌍', title: 'Chu trình carbon', desc: 'Carbon luân chuyển giữa khí quyển, sinh vật, đại dương và nhiên liệu hóa thạch; CO₂ tăng làm Trái Đất ấm lên',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, c: 420, show: false }, B = 2.6;
    root.add(Lab.box(22, 10, 0.1, M(0x16264a, 0.9), 0, 4.6, -2.4, 0.05), Lab.box(13, 0.5, 5, M(0x4f8f4a, 0.8), 3, B - 0.25, 0, 0.04), Lab.box(7.4, 0.42, 5, tm(0x3f8fe0, 0.8), -6.9, B - 0.3, 0, 0.04), ball(0.8, basic(0xffd84a), -8, 7.6, -1));
    [[0.2, 0.9], [1.3, 1.1], [2.3, 0.8]].forEach(t => root.add(Lab.cyl(0.12, t[1], M(0x7a5a3a, 0.8), t[0], B + t[1] / 2, 0.6, 8), ball(0.6, M(0x3f9f4a, 0.8), t[0], B + t[1] + 0.4, 0.6)));
    root.add(Lab.box(2.0, 1.2, 1.4, M(0xa8846a, 0.8), 6.2, B + 0.6, 0, 0.05), Lab.cyl(0.25, 2.2, M(0x8f98a8, 0.7), 6.9, B + 1.7, 0, 12), Lab.box(0.9, 0.5, 0.5, M(0xf2f0e6, 0.8), 3.9, B + 0.45, 1.2, 0.15), ball(0.2, M(0xf2f0e6, 0.8), 4.45, B + 0.75, 1.2));
    const atm = Lab.box(21, 1.2, 0.3, tm(0xb8c0d8, 0.14), 0, 7.0, -1, 0.05); root.add(atm);
    const mk = (pts, n, col, r) => stream(root, pts, n, col, r || 0.09), C0 = [mk([V(0.4, 6.6, 0.6), V(0.9, 5.2, 0.6), V(1.3, 4.3, 0.6)], 6, 0x6dff9a), mk([V(3.9, 3.5, 1.2), V(4.2, 5.0, 0.8), V(3.6, 6.6, 0.4)], 5, 0xffb0a0), mk([V(6.9, 5.0, 0), V(6.6, 6.0, 0), V(7.2, 7.0, 0)], 7, 0xff7a5a, 0.11), mk([V(-5.0, 6.6, 0), V(-5.6, 4.6, 0), V(-5.4, 2.9, 0.5)], 5, 0x6dc8ff), mk([V(-7.6, 2.9, 0.5), V(-7.9, 4.6, 0), V(-7.2, 6.6, 0)], 5, 0x9fe0ff)];
    const SUN = [-3, 0.5, 4].map(x => mk([V(x - 2.4, 8.6, 0), V(x, 2.9, 1.2)], 4, 0xffd84a, 0.07)), IR = Array.from({ length: 10 }, (_, i) => { const x = -6 + i * 1.5; return { out: mk([V(x, 2.9, 1.4), V(x + 0.5, 6.8, 1.0), V(x + 0.9, 9.4, 0.6)], 3, 0xff5a4a, 0.07), back: mk([V(x, 2.9, 1.4), V(x + 0.4, 6.6, 1.0), V(x + 1.1, 6.9, 1.0), V(x + 1.6, 2.9, 1.4)], 3, 0xff5a4a, 0.07) }; });
    const dots = Array.from({ length: 40 }, (_, i) => { const b = ball(0.09, basic(0xe8ecf5), -9.5 + (i * 7.3) % 19, 6.5 + (i * 0.37) % 1.0, 0.2 + (i % 3) * 0.3); root.add(b); return b; });
    const lb = ctx.label('', V(0.5, 8.1, 0), 'red'); lb.pri = 4; const dT = () => 3 * Math.log2(S.c / 280);
    function paint() {
      const tb = tabs(S, ['Chu trình carbon', 'Hiệu ứng nhà kính']);
      if (S.tab === 0) lead(hud, paint, S, tb, 'Carbon luân chuyển trong tự nhiên',
        'Các chấm màu là carbon (chủ yếu ở dạng CO₂) đang di chuyển. <b>Dự đoán: quá trình nào lấy CO₂ khỏi khí quyển? Những quá trình nào trả CO₂ lại khí quyển? Hoạt động nào của con người làm chu trình mất cân bằng?</b>',
        '<b>Chu trình carbon</b> là sự chuyển hóa liên tục của carbon giữa khí quyển, sinh vật, đất, đại dương và đá. <b>Lấy CO₂ khỏi khí quyển:</b> cây xanh và tảo <b>quang hợp</b> (chấm xanh lục), CO₂ hòa tan vào nước biển. <b>Trả CO₂ lại khí quyển:</b> sinh vật <b>hô hấp</b>, xác sinh vật phân hủy, núi lửa, cháy rừng và <b>đốt nhiên liệu hóa thạch</b> (than, xăng dầu, khí đốt: chấm đỏ cam). Than và các hợp chất hữu cơ khi cháy đều tạo CO₂ (và H₂O) đồng thời <b>tỏa nhiều nhiệt</b>, ví dụ C + O₂ → CO₂, CH₄ + 2O₂ → CO₂ + 2H₂O; vì thế chúng được dùng làm nhiên liệu. Carbon còn được giữ lâu dài trong đá vôi, than đá, dầu mỏ. Con người đốt nhiên liệu hóa thạch và phá rừng làm lượng CO₂ thải ra vượt lượng được hấp thụ.', []);
      else lead(hud, paint, S, tb, 'Hiệu ứng nhà kính: nồng độ CO₂ ' + S.c + ' ppm',
        'Ánh sáng mặt trời (vàng) xuyên qua khí quyển làm nóng mặt đất; mặt đất phát ra bức xạ nhiệt (đỏ). <b>Dự đoán: khi nồng độ CO₂ trong khí quyển tăng thì bức xạ nhiệt thoát ra ngoài vũ trụ nhiều hơn hay ít hơn? Nhiệt độ Trái Đất thay đổi thế nào?</b>',
        `Các <b>khí nhà kính</b> (CO₂, CH₄, hơi nước…) hấp thụ bức xạ nhiệt từ mặt đất rồi phát trở lại, giữ ấm cho Trái Đất. Nếu không có hiệu ứng nhà kính tự nhiên, Trái Đất sẽ lạnh khoảng −18 °C. Nhưng CO₂ càng nhiều thì nhiệt bị giữ lại càng nhiều: trước thời công nghiệp khoảng 280 ppm, nay khoảng 420 ppm và nhiệt độ trung bình đã tăng hơn 1 °C. Ở ${S.c} ppm, mô hình ước tính tăng khoảng <b>${fm(Math.max(dT(), 0))} °C</b>. <b>Hệ quả:</b> băng tan, nước biển dâng, thời tiết cực đoan, hạn hán, lũ lụt. <b>Methane (CH₄)</b> từ trồng lúa, chăn nuôi, bãi rác, khai thác khí đốt cũng là khí nhà kính mạnh. <b>Biện pháp giảm phát thải CO₂:</b> trong nước – tiết kiệm điện, phát triển điện gió, điện mặt trời, giao thông công cộng, trồng rừng và bảo vệ rừng, giảm rác thải (Việt Nam cam kết phát thải ròng bằng 0 vào năm 2050); toàn cầu – các nước cùng cắt giảm khí nhà kính theo Thỏa thuận Paris, chuyển dần từ nhiên liệu hóa thạch sang năng lượng tái tạo.`, [],
        hS('Nồng độ CO₂ trong khí quyển', 280, 800, 20, S.c, v => { S.c = v; paint(); }, v => v + ' ppm'));
    }
    ctx.view([0, 5.6, 23], [0, 4.3, 0], { min: 6, max: 60 });
    ui.title(P, 'Chu trình carbon và sự ấm lên toàn cầu', 'KHTN 9 · Chu trình carbon và sự ấm lên toàn cầu');
    ui.p(P, 'Trong tự nhiên carbon tồn tại ở dạng đơn chất (than, kim cương, than chì) và hợp chất: CO₂ trong không khí, muối carbonate trong đá vôi, hợp chất hữu cơ trong sinh vật, hydrocarbon trong dầu mỏ và khí thiên nhiên.');
    ui.note(P, 'Số độ tăng trong thẻ 2 là ước tính đơn giản (khoảng 3 °C mỗi lần CO₂ tăng gấp đôi), chỉ để minh họa xu hướng.');
    Lab.details(P, ANS, 'Hấp thụ CO₂: quang hợp, hòa tan vào đại dương. Thải CO₂: hô hấp, phân hủy, đốt nhiên liệu, cháy rừng, núi lửa, nung vôi.<br>Việt Nam chịu ảnh hưởng: nước biển dâng và xâm nhập mặn ở đồng bằng sông Cửu Long, bão lũ, hạn hán.');
    paint();
    return { hudOnly: true, update(dt) { const g = S.tab === 1, f = clamp(0.35 + 0.42 * Math.log2(S.c / 280), 0.2, 0.95), k = Math.round(f * 10), nd = Math.round(8 + (S.c - 280) / 520 * 32);
      C0.forEach(s => s.step(dt * 0.22, !g)); SUN.forEach(s => s.step(dt * 0.3, g)); IR.forEach((r, i) => { const b = (i * 7) % 10 < k; r.out.step(dt * 0.22, g && !b); r.back.step(dt * 0.18, g && b); }); dots.forEach((d, i) => d.visible = g ? i < nd : i < 16); atm.material.opacity = g ? 0.08 + 0.22 * f : 0.1;
      lb.el.textContent = g ? 'CO₂ ' + S.c + ' ppm · giữ lại ' + k + '/10 tia nhiệt · khoảng +' + fm(Math.max(dT(), 0)) + ' °C' : 'Quang hợp hấp thụ CO₂ · hô hấp, đốt nhiên liệu thải CO₂'; } };
  },
});
})();
