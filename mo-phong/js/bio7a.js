/* KHTN 7 – Sinh (1): quang hợp, hô hấp tế bào, khí khổng, vận chuyển các chất trong cây */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte, h = Lab.h;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', UP = V(0, 1, 0), fm = (x, n = 1) => x.toFixed(n).replace('.', ',');
const tm = (col, op) => new T.MeshStandardMaterial({ color: col, roughness: 0.5, transparent: true, opacity: op, depthWrite: false });
const stick = (g, a, b, r, mat) => { const d = b.clone().sub(a), m = new T.Mesh(new T.CylinderGeometry(r, r, Math.max(d.length(), 0.001), 8), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); g.add(m); return m; };
const tabs = (S, names, fn) => names.map((n, k) => [n, () => { if (S.tab !== k) { S.tab = k; S.show = false; fn && fn(); } }, k === S.tab ? 'on' : '']);
const ball = (r, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new T.Mesh(new T.SphereGeometry(r, 24, 16), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); return m; };
/* dòng hạt chạy theo một đường cong */
const stream = (g, pts, n, col, r = 0.1) => { const c = new T.CatmullRomCurve3(pts), ms = Array.from({ length: n }, (_, i) => { const m = new T.Mesh(new T.SphereGeometry(r, 10, 8), new T.MeshBasicMaterial({ color: col })); m.u = i / n; g.add(m); return m; }); return { step(d, on = true) { ms.forEach(m => { m.u = ((m.u + d) % 1 + 1) % 1; m.visible = on; if (on) m.position.copy(c.getPoint(m.u)); }); } }; };
const C_H2O = 0x4aa8ff, C_CO2 = 0x9aa0ac, C_O2 = 0xff5a4a, C_GLU = 0xffa83a;

/* ---------- Quang hợp ---------- */
Lab.register({
  id: 'quang-hop', subject: 'khtn', group: 'KHTN 7 · Quang hợp ở thực vật', icon: '🌿', title: 'Quang hợp', desc: 'Lá cây dùng ánh sáng, nước, carbon dioxide tạo ra glucose và oxygen; ánh sáng, CO₂, nhiệt độ ảnh hưởng đến quang hợp',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, light: true, L: 60, T: 25, hi: true, show: false }, A = { n: 0 }, G0 = new T.Group(), G1 = new T.Group(); root.add(G0, G1);
    /* thẻ 0: chiếc lá */
    const leaf = ball(1, M(0x3fa05a, 0.6), 0.6, 4.6, 0, 3.0, 0.14, 1.7); leaf.rotation.z = 0.12; G0.add(leaf, Lab.cyl(0.22, 5.4, M(0x4a8a3a, 0.7), -4.8, 4.5, 0, 14)); stick(G0, V(-4.7, 3.2, 0), V(-2.3, 4.25, 0), 0.09, M(0x4a8a3a, 0.7)); stick(G0, V(-2.3, 4.32, 0), V(3.5, 5.0, 0), 0.04, M(0x8fd08a, 0.6));
    const sm = new T.MeshBasicMaterial({ color: 0xffd84a }), sun = ball(0.8, sm, 6.4, 7.4, -1), raysG = new T.Group(); [[0, 0], [-1.2, 0.5], [1.0, -0.6]].forEach(o => stick(raysG, V(5.6 + o[0] * 0.3, 6.9 + o[1] * 0.3, -0.8), V(1.6 + o[0], 5.0, 0), 0.03, sm)); G0.add(sun, raysG);
    const st = [stream(G0, [V(-4.8, 1.9, 0.3), V(-4.8, 3.1, 0.3), V(-2.3, 4.3, 0.2), V(0.4, 4.75, 0)], 7, C_H2O), stream(G0, [V(5.2, 2.2, 1.6), V(1.6, 4.3, 0.4)], 5, C_CO2, 0.12), stream(G0, [V(0.2, 4.95, 0.6), V(-3.0, 6.9, 1.6)], 5, C_O2, 0.12), stream(G0, [V(0.2, 4.4, -0.3), V(-2.3, 4.05, -0.3), V(-4.8, 2.9, -0.3), V(-4.8, 1.9, -0.3)], 5, C_GLU, 0.13)];
    const L0 = [ctx.label('Nước', V(-5.9, 2.6, 0.3)), ctx.label('Carbon dioxide', V(5.2, 2.9, 1.6)), ctx.label('Oxygen', V(-3.0, 7.3, 1.6)), ctx.label('Glucose, tinh bột', V(-2.6, 3.2, -0.3)), ctx.label('Ánh sáng', V(4.6, 6.2, -0.8))];
    /* thẻ 1: rong trong cốc nước */
    const lampM = new T.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xffc23a, emissiveIntensity: 1 }); G1.add(Lab.box(18, 0.3, 6, M(0x39456b, 0.8), 0, 1.85, 0, 0.04), Lab.cyl(1.7, 3.6, Lab.mat.glass(0.25), 0, 3.8, 0, 32), Lab.cyl(1.62, 3.1, tm(0x7fc4ff, 0.3), 0, 3.6, 0, 32), Lab.cyl(0.3, 2.6, Lab.mat.glass(0.3), 0, 5.6, 0, 16), ball(0.6, lampM, -5.2, 5.2, 0), Lab.cyl(0.08, 3.2, M(0x8f98a8, 0.5), -5.2, 3.5, 0, 8));
    for (let i = 0; i < 5; i++) { stick(G1, V(-0.5 + i * 0.25, 2.2, 0), V(-0.25 + i * 0.12, 4.4 - Math.abs(i - 2) * 0.25, 0), 0.05, M(0x2f8a4a, 0.6)); for (let k = 0; k < 4; k++) G1.add(ball(0.14, M(0x3fa05a, 0.6), -0.5 + i * 0.25 + k * 0.06 + (k % 2 ? 0.16 : -0.16), 2.6 + k * 0.45, 0, 1.6, 0.6, 0.6)); }
    const bub = Array.from({ length: 14 }, (_, i) => { const b = ball(0.09, new T.MeshBasicMaterial({ color: 0xffffff }), 0, 4.4, 0); b.u = i / 14; G1.add(b); return b; });
    const lbN = ctx.label('', V(0, 7.4, 0), 'red'); lbN.pri = 4;
    const rate = () => Math.round(40 * (S.L / (S.L + 25) * 1.25) * (S.hi ? 1 : 0.4) * Math.exp(-(((S.T - 30) / 11) ** 2)));
    function paint() {
      const tb = tabs(S, ['Quang hợp ở lá', 'Yếu tố ảnh hưởng']);
      if (S.tab === 0) lead(hud, paint, S, tb.concat(['|', ['☀ Có ánh sáng', () => { S.light = true; }, S.light ? 'on' : ''], ['🌙 Trong tối', () => { S.light = false; }, S.light ? '' : 'on']]), 'Chiếc lá là "nhà máy" quang hợp',
        'Chấm xanh dương: nước từ rễ lên. Chấm xám: carbon dioxide từ không khí. <b>Dự đoán: lá dùng hai chất đó và ánh sáng để tạo ra những chất gì? Các chất tạo ra đi đâu? Tắt ánh sáng thì quá trình này thế nào?</b>',
        'Nhờ <b>diệp lục</b> trong lục lạp hấp thụ <b>ánh sáng</b>, lá tổng hợp chất hữu cơ từ nước và carbon dioxide, đồng thời thải ra oxygen: <b>Nước + Carbon dioxide → Glucose + Oxygen</b> (cần ánh sáng, diệp lục). Glucose (và tinh bột) theo mạch rây đi nuôi cây; oxygen thoát ra không khí qua khí khổng. Quang năng được chuyển thành hóa năng tích trong chất hữu cơ. Không có ánh sáng thì quang hợp dừng lại.', []);
      else lead(hud, paint, S, tb.concat(['|', ['CO₂ thấp', () => { S.hi = false; }, S.hi ? '' : 'on'], ['CO₂ cao', () => { S.hi = true; }, S.hi ? 'on' : '']]), 'Đếm bọt khí oxygen do cành rong thải ra',
        'Cành rong đuôi chó quang hợp trong cốc nước, bọt khí oxygen nổi lên ống nghiệm. Quang hợp càng mạnh thì bọt khí càng nhiều. <b>Dự đoán: đưa đèn sáng hơn, thêm carbon dioxide, hoặc thay đổi nhiệt độ thì số bọt khí thay đổi thế nào? Có phải cứ càng nóng càng tốt?</b>',
        `Lúc này cành rong thải khoảng <b>${rate()} bọt khí/phút</b>. Quang hợp <b>tăng khi ánh sáng mạnh lên</b> (đến một mức nào đó thì không tăng nữa), <b>tăng khi nồng độ carbon dioxide cao hơn</b>, và mạnh nhất ở nhiệt độ thích hợp (khoảng <b>25 – 35 °C</b>); quá lạnh hoặc quá nóng quang hợp đều giảm. Nước cũng là nguyên liệu: cây thiếu nước thì quang hợp yếu. Vận dụng: trồng cây đúng mật độ, đúng thời vụ, tưới đủ nước, trồng và bảo vệ cây xanh.`, [],
        h('div', {}, hS('Cường độ ánh sáng', 0, 100, 10, S.L, v => { S.L = v; paint(); }, v => v + ' %'), hS('Nhiệt độ nước', 5, 45, 5, S.T, v => { S.T = v; paint(); }, v => v + ' °C')));
    }
    ctx.view([0, 5.2, 23], [0, 3.3, 0], { min: 6, max: 60 });
    ui.title(P, 'Quang hợp ở thực vật', 'KHTN 7 · Quang hợp ở thực vật');
    ui.p(P, '<b>Quang hợp</b> là quá trình lá cây sử dụng nước và khí carbon dioxide, nhờ năng lượng ánh sáng đã được diệp lục hấp thụ, để tổng hợp chất hữu cơ và giải phóng oxygen.');
    ui.eq(P, 'Nước + Carbon dioxide  →  Glucose + Oxygen   (ánh sáng, diệp lục)');
    ui.note(P, 'Số bọt khí ở thẻ thứ hai là số minh họa xu hướng, không phải số đo thật.');
    Lab.details(P, ANS, 'Nguyên liệu: nước (rễ hút lên), carbon dioxide (qua khí khổng). Sản phẩm: glucose/tinh bột, oxygen. Điều kiện: ánh sáng, diệp lục.<br>Yếu tố ảnh hưởng: ánh sáng, nước, carbon dioxide, nhiệt độ. Cây ưa sáng và cây ưa bóng cần cường độ ánh sáng khác nhau.');
    paint();
    return { hudOnly: true, update(dt) {
      G0.visible = S.tab === 0; G1.visible = S.tab === 1; L0.forEach((l, i) => l.on = S.tab === 0 && (S.light || i < 2)); lbN.on = S.tab === 1;
      if (S.tab === 0) { st[0].step(dt * 0.12); st[1].step(dt * 0.2); st[2].step(dt * 0.2, S.light); st[3].step(dt * 0.12, S.light); raysG.visible = S.light; sm.color.set(S.light ? 0xffd84a : 0x4a5270); }
      else { const r = rate(), n = Math.ceil(r / 40 * 14); bub.forEach((b, i) => { b.u = (b.u + dt * 0.35) % 1; b.visible = i < n; b.position.set(Math.sin(i * 2.4) * 0.12, 4.4 + b.u * 2.3, Math.cos(i * 1.7) * 0.12); }); lampM.emissiveIntensity = S.L / 100 * 1.5; lbN.el.textContent = r + ' bọt khí oxygen mỗi phút'; }
    } };
  },
});

/* ---------- Hô hấp tế bào ---------- */
Lab.register({
  id: 'ho-hap-te-bao', subject: 'khtn', group: 'KHTN 7 · Hô hấp tế bào', icon: '🔥', title: 'Hô hấp tế bào', desc: 'Glucose bị phân giải nhờ oxygen tạo carbon dioxide, nước và năng lượng; thí nghiệm với hạt nảy mầm',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0 }, G0 = new T.Group(), G1 = new T.Group(); root.add(G0, G1);
    G0.add(ball(1, tm(0x9fd89a, 0.22), 0, 4.5, 0, 4.6, 2.5, 2.0), ball(1, M(0xe8843a, 0.5), 0, 4.5, 0, 1.7, 0.8, 0.8));
    const st = [stream(G0, [V(-8, 5.6, 0), V(-1.0, 4.75, 0)], 5, C_GLU, 0.15), stream(G0, [V(-8, 3.4, 0), V(-1.0, 4.25, 0)], 5, C_O2, 0.12), stream(G0, [V(1.0, 4.25, 0), V(8, 3.4, 0)], 5, C_CO2, 0.12), stream(G0, [V(1.0, 4.75, 0), V(8, 5.6, 0)], 5, C_H2O, 0.11), stream(G0, [V(0, 5.2, 0.4), V(0, 7.6, 0.4)], 4, 0xffe14a, 0.2)];
    const L0 = [ctx.label('Glucose', V(-6.4, 6.1, 0)), ctx.label('Oxygen', V(-6.4, 2.9, 0)), ctx.label('Carbon dioxide', V(6.2, 2.9, 0)), ctx.label('Nước', V(6.4, 6.1, 0)), ctx.label('Năng lượng (ATP)', V(1.9, 7.2, 0.4), 'red'), ctx.label('Ti thể', V(0, 3.4, 0.9))];
    G1.add(Lab.box(18, 0.3, 6, M(0x39456b, 0.8), 0, 1.85, 0, 0.04));
    const rigs = [-4.2, 4.2].map((x, k) => { G1.add(Lab.cyl(1.4, 2.8, Lab.mat.glass(0.25), x, 3.4, 0, 28), Lab.cyl(0.06, 4.4, M(0xf2f4f8, 0.5), x - 0.5, 4.6, 0, 8), Lab.cyl(0.62, 1.3, Lab.mat.glass(0.25), x + 2.6, 2.65, 0, 20));
      for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.35 + (i % 4) * 0.25; G1.add(ball(0.2, M(k ? 0x8a6a4a : 0xc9b27a, 0.7), x + r * Math.cos(a), 2.25 + (i % 3) * 0.16, r * Math.sin(a), 1.2, 0.8, 0.9)); if (!k) stick(G1, V(x + r * Math.cos(a), 2.4 + (i % 3) * 0.16, r * Math.sin(a)), V(x + r * Math.cos(a) + 0.1, 2.75 + (i % 3) * 0.16, r * Math.sin(a)), 0.03, M(0x6fd07a, 0.6)); }
      G1.add(Lab.tube([V(x + 0.6, 4.6, 0), V(x + 0.9, 5.5, 0), V(x + 2.2, 5.5, 0), V(x + 2.6, 4.4, 0), V(x + 2.6, 2.5, 0)], 0.06, Lab.mat.glass(0.4), 40));
      const red = Lab.cyl(0.035, 1, M(0xe0352b, 0.5), x - 0.5, 3, 0.05, 8), lm = tm(0xbfe6ff, 0.35), lime = Lab.cyl(0.56, 0.8, lm, x + 2.6, 2.45, 0, 20); G1.add(red, lime); return { red, lm, lb: ctx.label('', V(x, 7.3, 0), k ? '' : 'red') }; });
    function paint() {
      const tb = tabs(S, ['Trong tế bào', 'Thí nghiệm hạt nảy mầm'], () => { S.go = false; A.p = 0; });
      if (S.tab === 0) lead(hud, paint, S, tb, 'Hô hấp tế bào diễn ra ở ti thể',
        'Glucose (chấm cam) và oxygen (chấm đỏ) đi vào ti thể của tế bào. <b>Dự đoán: chúng biến đổi thành những chất gì? Tế bào thu được gì từ quá trình này? So với quang hợp thì quá trình này giống hay ngược lại?</b>',
        'Trong ti thể, chất hữu cơ bị <b>phân giải</b> nhờ oxygen thành carbon dioxide và nước, đồng thời <b>giải phóng năng lượng</b> (tích trong ATP, một phần tỏa nhiệt) cho mọi hoạt động sống: <b>Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng</b>. Hô hấp tế bào có chiều <b>ngược với quang hợp</b>: quang hợp tổng hợp chất hữu cơ, tích năng lượng; hô hấp phân giải chất hữu cơ, giải phóng năng lượng. Hai quá trình phụ thuộc lẫn nhau.', []);
      else lead(hud, paint, S, tb, 'Bình A: hạt đang nảy mầm · Bình B: hạt đã luộc chín',
        'Mỗi bình có nhiệt kế và ống dẫn khí sang cốc nước vôi trong. Carbon dioxide làm nước vôi trong hóa đục. <b>Dự đoán: sau vài giờ, nhiệt kế và cốc nước vôi ở mỗi bình thay đổi thế nào? Vì sao phải có bình B?</b>',
        'Bình A: nhiệt độ <b>tăng lên</b> và nước vôi trong <b>hóa đục</b> → hạt nảy mầm hô hấp mạnh, <b>thải carbon dioxide và tỏa nhiệt</b> (đồng thời hấp thụ oxygen). Bình B: hạt đã chết nên không hô hấp, không có gì thay đổi; đây là bình <b>đối chứng</b>. Vận dụng: muốn bảo quản nông sản phải làm giảm hô hấp: phơi khô hạt, bảo quản lạnh, giảm oxygen/tăng carbon dioxide trong kho.', [[S.go ? '↺ Làm lại' : '▶ Chờ vài giờ', () => S.go = !S.go, 'pri']]);
    }
    ctx.view([0, 5.2, 23], [0, 3.3, 0], { min: 6, max: 60 });
    ui.title(P, 'Hô hấp tế bào', 'KHTN 7 · Hô hấp tế bào');
    ui.p(P, '<b>Hô hấp tế bào</b> là quá trình phân giải chất hữu cơ tạo thành nước và carbon dioxide, đồng thời giải phóng năng lượng. Xảy ra ở mọi tế bào sống, cả ngày lẫn đêm.');
    ui.eq(P, 'Glucose + Oxygen  →  Carbon dioxide + Nước + Năng lượng (ATP + nhiệt)');
    ui.note(P, 'Yếu tố ảnh hưởng: nhiệt độ, độ ẩm và hàm lượng nước, nồng độ oxygen, nồng độ carbon dioxide.');
    Lab.details(P, ANS, 'Bình A: nhiệt độ tăng khoảng vài độ, nước vôi đục. Bình B: không đổi.<br>Bảo quản: hạt → phơi/sấy khô; rau quả → bảo quản lạnh; kho kín → giảm O₂, tăng CO₂.');
    paint();
    return { hudOnly: true, update(dt) {
      G0.visible = S.tab === 0; G1.visible = S.tab === 1; L0.forEach(l => l.on = S.tab === 0); A.p = clamp(A.p + (S.go ? dt / 4 : -dt)); const p = smooth(A.p);
      if (S.tab === 0) st.forEach((s, i) => s.step(dt * (i === 4 ? 0.35 : 0.16)));
      rigs.forEach((r, k) => { const tC = 28 + (k ? 0 : 5 * p), hh = 0.9 + (tC - 20) * 0.19; r.red.scale.y = hh; r.red.position.y = 2.5 + hh / 2; if (!k) { r.lm.color.setRGB(lerp(0.75, 1, p), lerp(0.9, 1, p), 1); r.lm.opacity = lerp(0.35, 0.95, p); } r.lb.on = S.tab === 1; r.lb.el.textContent = (k ? 'B · ' : 'A · ') + fm(tC) + ' °C' + (!k && A.p > 0.9 ? ' · nước vôi hóa đục' : ''); });
    } };
  },
});

/* ---------- Khí khổng và trao đổi khí ở lá ---------- */
Lab.register({
  id: 'khi-khong', subject: 'khtn', group: 'KHTN 7 · Trao đổi khí ở sinh vật', icon: '🍃', title: 'Khí khổng', desc: 'Hai tế bào hạt đậu đóng mở khí khổng: trao đổi khí và thoát hơi nước ở lá vào ban ngày, ban đêm và khi thiếu nước',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, show: false }, A = { o: 1, drawn: -1 }, G = new T.Group(), CY = 4.4; root.add(G, Lab.box(15, 8, 0.12, tm(0x7fc97f, 0.45), 0, CY, -0.1, 0.05));
    const MODE = [{ n: 'Ban ngày, đủ nước', o: 1, f: [1, 1, 1, 0] }, { n: 'Ban đêm', o: 0.25, f: [0, 0, 0.3, 1] }, { n: 'Nắng gắt, thiếu nước', o: 0, f: [0, 0, 0, 0] }];
    const gm = M(0x2f8a4a, 0.5);
    function cells() { Lab.clearGroup(G); [1, -1].forEach(s => { const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(V(s * (0.34 + A.o * 0.95 * Math.sin(Math.PI * u)), CY + (u - 0.5) * 4.6, 0.25)); } G.add(Lab.tube(pts, 0.34, gm, 48)); for (let i = 0; i < 5; i++) { const p = pts[4 + i * 4]; G.add(ball(0.11, M(0x1f6a34, 0.5), p.x, p.y, 0.58)); } }); }
    const st = [stream(root, [V(-0.25, CY + 0.6, 5.5), V(-0.2, CY + 0.4, -3)], 5, C_CO2, 0.13), stream(root, [V(0.25, CY - 0.5, -3), V(0.4, CY - 0.2, 5.5)], 5, C_O2, 0.13), stream(root, [V(0, CY, -3), V(-0.6, CY + 1.4, 5.5)], 6, C_H2O, 0.1), stream(root, [V(0.2, CY - 0.9, 5.5), V(0.1, CY - 0.6, -3)], 3, C_O2, 0.13), stream(root, [V(-0.2, CY + 0.9, -3), V(-0.3, CY + 1.2, 5.5)], 3, C_CO2, 0.13)];
    const lbR = ctx.label('', V(0, 7.1, 0), 'red'); lbR.pri = 4; ctx.label('Tế bào hạt đậu', V(-2.6, CY + 1.6, 0.4));
    function paint() {
      lead(hud, paint, S, MODE.map((m, i) => [m.n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']), 'Một khí khổng ở mặt dưới của lá',
        'Chấm xám: carbon dioxide. Chấm đỏ: oxygen. Chấm xanh dương: hơi nước. Phía sau tấm xanh là bên trong lá, phía trước là không khí. <b>Dự đoán: ' + ['ban ngày lá lấy vào khí gì, thải ra khí gì? Hơi nước đi đâu?', 'ban đêm cây không quang hợp, khí khổng thế nào? Chiều đi của các khí có thay đổi không?', 'khi cây thiếu nước, khí khổng mở hay đóng? Việc đó giúp gì và gây hại gì cho cây?'][S.k] + '</b>',
        ['Khi tế bào hạt đậu <b>no nước</b>, chúng trương lên, cong lại và khí khổng <b>mở rộng</b>. Ban ngày lá quang hợp: <b>carbon dioxide khuếch tán vào</b>, <b>oxygen khuếch tán ra</b>, đồng thời <b>hơi nước thoát ra</b> ngoài (thoát hơi nước). Trao đổi khí ở thực vật chủ yếu qua khí khổng ở lá.',
          'Ban đêm không có ánh sáng, cây không quang hợp mà chỉ <b>hô hấp</b>: lấy vào <b>oxygen</b>, thải ra <b>carbon dioxide</b>. Ở nhiều loài cây khí khổng khép bớt lại vào ban đêm nên lượng khí trao đổi và hơi nước thoát ra đều ít.',
          'Khi cây thiếu nước, tế bào hạt đậu <b>mất nước, xẹp xuống, duỗi thẳng</b> và khí khổng <b>đóng lại</b>. Nhờ vậy cây đỡ mất nước, nhưng carbon dioxide không vào được nên quang hợp giảm mạnh. Vì thế phải tưới đủ nước cho cây.'][S.k], []);
    }
    ctx.view([7.5, 6.2, 17], [0, 3.6, 0.6], { min: 6, max: 60 });
    ui.title(P, 'Trao đổi khí ở thực vật: khí khổng', 'KHTN 7 · Trao đổi khí ở sinh vật');
    ui.p(P, 'Mỗi khí khổng gồm <b>hai tế bào hình hạt đậu</b> áp vào nhau, thành trong dày, thành ngoài mỏng. Khe hở giữa chúng là nơi khí và hơi nước đi qua.');
    ui.note(P, 'Hình đã phóng to khoảng vài nghìn lần; số chấm chỉ minh họa chiều di chuyển theo cơ chế khuếch tán.');
    Lab.details(P, ANS, 'Chức năng khí khổng: trao đổi khí (O₂, CO₂) và thoát hơi nước.<br>Ở động vật, trao đổi khí qua bề mặt cơ thể, mang, hệ thống ống khí hoặc phổi; ở người qua phổi (xem mô phỏng "Hô hấp" cùng bài).');
    cells(); paint();
    return { hudOnly: true, update(dt) {
      const m = MODE[S.k]; A.o = lerp(A.o, m.o, Math.min(dt * 2, 1)); if (Math.abs(A.o - A.drawn) > 0.012) { A.drawn = A.o; cells(); }
      st.forEach((s, i) => { const f = i < 3 ? m.f[i] : m.f[3]; s.step(dt * 0.14 * Math.max(f, 0.2), f > 0 && A.o > 0.08); });
      lbR.el.textContent = ['Khí khổng mở rộng', 'Khí khổng khép bớt', 'Khí khổng đóng'][S.k];
    } };
  },
});

/* ---------- Vận chuyển nước, muối khoáng và chất hữu cơ trong cây ---------- */
Lab.register({
  id: 'van-chuyen-trong-cay', subject: 'khtn', group: 'KHTN 7 · Trao đổi nước và chất dinh dưỡng ở thực vật', icon: '🌱', title: 'Vận chuyển trong cây', desc: 'Lông hút hấp thụ nước và muối khoáng, mạch gỗ đưa lên lá, thoát hơi nước; mạch rây đưa chất hữu cơ từ lá đi nuôi cây',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 2, w: 50, show: false }, X = -3.6, GY = 3.5, br = M(0x7a5a3a, 0.8), gr = M(0x4a8a3a, 0.7);
    root.add(Lab.box(11, 2.2, 3.4, tm(0x8a6a4a, 0.35), X, GY - 1.1, 0, 0.1), Lab.cyl(0.2, 4.0, gr, X, GY + 2.0, 0, 14));
    const rootsP = [[V(X, GY, 0), V(X - 0.5, GY - 0.8, 0), V(X - 2.2, GY - 1.6, 0)], [V(X, GY, 0), V(X + 0.1, GY - 1.0, 0.2), V(X + 0.4, GY - 1.9, 0.3)], [V(X, GY, 0), V(X + 0.7, GY - 0.7, 0), V(X + 2.4, GY - 1.5, 0)]]; rootsP.forEach(p => { root.add(Lab.tube(p, 0.1, br, 24)); for (let i = 1; i <= 5; i++) { const q = new T.CatmullRomCurve3(p).getPoint(0.45 + i * 0.1); stick(root, q, q.clone().add(V((i % 2 ? 0.3 : -0.3), -0.22, 0.1)), 0.015, M(0xe8dcc0, 0.6)); } });
    const leaves = [[-1.9, 1.5, 0.5], [1.9, 2.3, -0.5], [-1.6, 3.2, 0.4], [1.5, 3.9, -0.4]].map(l => { const m = ball(1, M(0x3fa05a, 0.6), X + l[0], GY + l[1] + 0.25, 0, 1.25, 0.1, 0.65); m.rotation.z = l[2]; root.add(m); stick(root, V(X, GY + l[1] - 0.2, 0), V(X + l[0] * 0.45, GY + l[1] + 0.05, 0), 0.05, gr); return V(X + l[0], GY + l[1] + 0.3, 0); });
    const xy = [], ph = [], vap = [];
    rootsP.forEach(p => xy.push(stream(root, [p[2], p[1], p[0], V(X - 0.08, GY + 2, 0.22), V(X - 0.08, GY + 3.9, 0.22)], 7, C_H2O, 0.09)));
    leaves.forEach((l, i) => { vap.push(stream(root, [l, l.clone().add(V(i % 2 ? 1.0 : -1.0, 1.5, 0.6))], 3, 0x9fd8ff, 0.07)); ph.push(stream(root, [l, V(X + 0.1, l.y - 0.5, -0.22), V(X + 0.1, GY, -0.22), rootsP[i % 3][1], rootsP[i % 3][2]], 4, C_GLU, 0.1)); });
    /* hình phóng to hai loại mạch trong thân */
    const ZX = 4.6; root.add(Lab.cyl(0.55, 4.6, tm(0x4aa8ff, 0.22), ZX - 0.9, 4.9, 0, 20), Lab.cyl(0.55, 4.6, tm(0xffa83a, 0.22), ZX + 0.9, 4.9, 0, 20), Lab.box(4.4, 5.2, 0.1, M(0x1c274d, 0.9), ZX, 4.9, -0.8, 0.05));
    const zx = stream(root, [V(ZX - 0.9, 2.7, 0), V(ZX - 0.9, 7.1, 0)], 7, C_H2O, 0.14), zp = stream(root, [V(ZX + 0.9, 7.1, 0), V(ZX + 0.9, 2.7, 0)], 5, C_GLU, 0.16);
    const lbX = ctx.label('Mạch gỗ ↑', V(ZX - 1.0, 7.75, 0)), lbP = ctx.label('Mạch rây ↓', V(ZX + 1.1, 7.75, 0), 'red');
    function paint() {
      lead(hud, paint, S, [['Mạch gỗ', 0], ['Mạch rây', 1], ['Cả hai dòng', 2]].map(x => [x[0], () => { S.k = x[1]; S.show = false; }, S.k === x[1] ? 'on' : '']), 'Hai dòng vận chuyển trong cây',
        'Chấm xanh dương: nước và muối khoáng. Chấm cam: chất hữu cơ do lá tạo ra. Bên phải là hai loại mạch trong thân được phóng to. <b>Dự đoán: mỗi dòng đi từ đâu đến đâu, theo mạch nào? Nước lên tới lá rồi đi đâu? Khi trời nắng, gió (thoát hơi nước mạnh) thì dòng nước đi lên nhanh hay chậm?</b>',
        '<b>Lông hút</b> ở rễ hấp thụ nước và muối khoáng từ đất. Chúng theo <b>mạch gỗ</b> đi <b>từ rễ lên thân, lá</b> (dòng đi lên). Phần lớn nước lên tới lá sẽ <b>thoát ra ngoài qua khí khổng</b> dưới dạng hơi; chính sự thoát hơi nước tạo lực hút kéo dòng nước đi lên, đồng thời làm mát lá. Chất hữu cơ do lá quang hợp tạo ra theo <b>mạch rây</b> đi <b>từ lá đến các nơi cần dùng hoặc dự trữ</b>: rễ, thân, hoa, quả, hạt (dòng đi xuống).', [],
        hS('Thoát hơi nước ở lá', 0, 100, 10, S.w, v => { S.w = v; }, v => v === 0 ? 'ngừng' : v < 40 ? 'yếu' : v < 75 ? 'vừa' : 'mạnh'));
    }
    ctx.view([0, 5.2, 24], [0, 3.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Trao đổi nước và chất dinh dưỡng ở thực vật', 'KHTN 7 · Trao đổi nước và chất dinh dưỡng ở thực vật');
    ui.p(P, 'Bên trái: cây với bộ rễ trong đất. Bên phải: hai loại mạch dẫn trong thân được phóng to: <b>mạch gỗ</b> (xanh dương) và <b>mạch rây</b> (cam).');
    ui.note(P, 'Thoát hơi nước càng mạnh thì cây càng cần nhiều nước: ngày nắng nóng phải tưới nhiều hơn; khi bứng cây đi trồng nên tỉa bớt lá.');
    Lab.details(P, ANS, 'Mạch gỗ: nước + muối khoáng, chiều rễ → thân → lá. Mạch rây: chất hữu cơ, chiều lá → nơi dùng/dự trữ.<br>Vai trò thoát hơi nước: tạo động lực hút nước, làm mát lá, khí khổng mở giúp trao đổi khí.<br>Thí nghiệm kiểm chứng: cắm cành cần tây hoặc hoa trắng vào cốc nước màu, sau vài giờ gân lá và cánh hoa đổi màu.');
    paint();
    return { hudOnly: true, update(dt) {
      const x = S.k !== 1, p = S.k !== 0, v = 0.04 + S.w / 100 * 0.22;
      xy.forEach(s => s.step(dt * v, x)); zx.step(dt * v * 1.4, x); vap.forEach(s => s.step(dt * (0.1 + S.w / 100 * 0.5), x && S.w > 0)); ph.forEach(s => s.step(dt * 0.1, p)); zp.step(dt * 0.16, p); lbX.on = x; lbP.on = p;
    } };
  },
});

/* Dùng lại mô phỏng cơ thể người đã có cho mạch "trao đổi chất ở động vật" lớp 7 */
[['co-che-ho-hap', 'KHTN 7 · Trao đổi khí ở sinh vật', 'Hô hấp ở người'], ['duong-di-thuc-an', 'KHTN 7 · Trao đổi nước và chất dinh dưỡng ở động vật', 'Đường đi của thức ăn'], ['vong-tuan-hoan', 'KHTN 7 · Trao đổi nước và chất dinh dưỡng ở động vật', 'Hai vòng tuần hoàn']].forEach(r => { const s = Lab.sims.find(x => x.id === r[0]); if (s) Lab.register(Object.assign({}, s, { id: r[0] + '-7', subject: 'khtn', group: r[1], title: r[2] })); });
})();
