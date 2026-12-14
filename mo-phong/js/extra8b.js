/* KHTN 8 – bổ sung (2): tính theo phương trình hóa học, an toàn thí nghiệm, chu kì kinh nguyệt, lưới thức ăn, khu sinh học */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', fm = (x, n = 1) => x.toFixed(n).replace('.', ','), tc = new T.Color(), UP = V(0, 1, 0);
const tm = (col, op) => new T.MeshStandardMaterial({ color: col, roughness: 0.5, transparent: true, opacity: op, depthWrite: false });

/* ---------- Tính theo phương trình hóa học ---------- */
Lab.register({
  id: 'tinh-theo-pthh', subject: 'khtn', group: 'KHTN 8 · Tính theo phương trình hóa học', icon: '🧮', title: 'Tính theo PTHH', desc: 'Kẽm tác dụng với acid: từ khối lượng kẽm tính thể tích khí hydrogen, hiệu suất phản ứng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { m: 13, H: 100, go: false, show: false }, A = { t: 0 };
    const prof = [[0, 0], [1.7, 0], [1.8, 0.15], [0.5, 3.2], [0.5, 4.4]], fl = Lab.vessel(prof); fl.position.set(-4, 0.2, 0); root.add(fl, Lab.box(16, 0.2, 5, M(0x39456b, 0.8), 1, 0.1, 0, 0.04));
    const lq = new Lab.Liquid(prof, 0xe4f0fa, 0.5); lq.set(0.05, 1.2); fl.add(lq.mesh);
    const zm = Lab.mat.metal(0x9aa3ad, 0.5), zn = Array.from({ length: 10 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.2, 10, 8), zm); m.position.set(-4 + 1.1 * Math.cos(k * 2.4) * (0.3 + (k % 3) * 0.3), 0.45, 1.1 * Math.sin(k * 2.4) * (0.3 + (k % 3) * 0.3)); root.add(m); return m; });
    const bub = Array.from({ length: 24 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.07, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); m.ph = (k * 0.618) % 1; m.a = k * 2.4; root.add(m); return m; });
    root.add(Lab.tube([V(-4, 4.5, 0), V(-4, 5.4, 0), V(-2.4, 5.4, 0), V(-1.6, 4.4, 0), V(-0.6, 4.4, 0)], 0.08, Lab.mat.glass(0.5), 30));
    const sy = Lab.cyl(1.0, 9, Lab.mat.glass(0.25), 3.9, 4.4, 0, 28); sy.rotation.z = Math.PI / 2; const pis = new T.Group(); pis.add(Lab.cyl(0.95, 0.25, M(0x2b3350, 0.5), 0, 0, 0, 28), Lab.cyl(0.12, 9, M(0x8f98a8, 0.5), 0, 4.6, 0, 10)); pis.rotation.z = -Math.PI / 2; root.add(sy, pis, Lab.box(0.5, 3.4, 1.2, M(0x8f98a8, 0.5), 1.5, 1.8, -1.4, 0.04), Lab.box(0.5, 3.4, 1.2, M(0x8f98a8, 0.5), 6.5, 1.8, -1.4, 0.04));
    for (let v = 0; v <= 12; v += 2) { const s = Lab.textSprite(String(v), { size: 0.36 }); s.position.set(-0.4 + v * 0.7, 5.9, 0); root.add(s, Lab.box(0.03, 0.3, 0.03, M(0xffffff, 0.5), -0.4 + v * 0.7, 5.45, 0, 0.005)); }
    const lbV = ctx.label('', V(4, 7.2, 0), 'red'), lbZ = ctx.label('', V(-4, 6.6, 0)); lbV.pri = 4; ctx.label('Xi lanh đo thể tích khí (L)', V(5, 2.6, 0));
    const calc = () => { const n = S.m / 65, v = n * 24.79; return { n, v, vr: v * S.H / 100 }; };
    function paint() {
      const c = calc();
      lead(hud, paint, S, [['Hiệu suất 100%', () => S.H = 100, S.H === 100 ? 'on' : ''], ['Hiệu suất 80%', () => S.H = 80, S.H === 80 ? 'on' : '']], 'Zn + 2HCl → ZnCl₂ + H₂',
        `Cho <b>${fm(S.m)} g kẽm</b> vào dung dịch HCl dư, thu khí ở 25 °C, 1 bar. <b>Hãy tính trước: thu được bao nhiêu lít khí hydrogen? (Zn = 65; 1 mol khí chiếm 24,79 L)</b>`,
        `Bước 1: n<sub>Zn</sub> = ${fm(S.m)} / 65 = <b>${fm(c.n, 2)} mol</b>. Bước 2: theo phương trình, 1 mol Zn tạo 1 mol H₂ nên n<sub>H₂</sub> = ${fm(c.n, 2)} mol. Bước 3: V<sub>H₂</sub> = ${fm(c.n, 2)} × 24,79 ≈ <b>${fm(c.v, 2)} L</b> (theo lí thuyết).` + (S.H < 100 ? ` Thực tế chỉ thu được ${fm(c.vr, 2)} L: <b>hiệu suất H = lượng thực tế / lượng lí thuyết × 100% = 80%</b>.` : ''),
        [[S.go ? '↺ Làm lại' : '⚗️ Cho kẽm vào acid', () => { S.go = !S.go; A.t = 0; }, 'pri']], hS('Khối lượng kẽm', 6.5, 32.5, 6.5, S.m, v => { S.m = v; S.go = false; A.t = 0; }, v => fm(v) + ' g'));
    }
    ctx.view([1, 6, 21], [1, 2.4, 0], { min: 6, max: 50 });
    ui.title(P, 'Tính theo phương trình hóa học', 'KHTN 8 · Tính theo phương trình hóa học');
    ui.p(P, 'Học sinh <b>tính trước</b> thể tích khí, sau đó cho phản ứng xảy ra và đọc số trên xi lanh để kiểm tra kết quả.');
    ui.eq(P, 'Zn + 2HCl → ZnCl₂ + H₂');
    ui.note(P, 'Ba bước: đổi ra số mol → dùng tỉ lệ hệ số trong phương trình → đổi sang khối lượng hoặc thể tích. Số đo trên xi lanh là số mô phỏng.');
    Lab.details(P, ANS, '6,5 g → 0,1 mol → 2,48 L · 13 g → 0,2 mol → 4,96 L · 19,5 g → 0,3 mol → 7,44 L · 26 g → 0,4 mol → 9,92 L · 32,5 g → 0,5 mol → 12,40 L.<br>Khối lượng muối ZnCl₂ (M = 136): 13 g Zn tạo 0,2 × 136 = 27,2 g.<br>Hiệu suất nhỏ hơn 100% vì phản ứng chưa hoàn toàn, hao hụt khi thu khí, hóa chất không tinh khiết…');
    paint();
    return { hudOnly: true, update(dt, time) {
      if (S.go) A.t += dt; const c = calc(), r = smooth(clamp((A.t - 0.4) / 6)), v = c.vr * r, act = S.go && r > 0 && r < 1;
      zn.forEach((m, k) => { m.visible = S.go && k < S.m / 3.25; m.scale.setScalar(Math.max(1 - r * (S.H / 100) * 0.95, 0.05)); });
      bub.forEach(m => { m.visible = act; const f = (time * 0.7 + m.ph) % 1; m.position.set(-4 + 1.0 * Math.cos(m.a) * (1 - f * 0.5), 0.4 + f * 1.0, 1.0 * Math.sin(m.a) * (1 - f * 0.5)); });
      pis.position.set(-0.4 + v * 0.7, 4.4, 0); lbV.el.textContent = 'V khí H₂ = ' + fm(v, 2) + ' L'; lbZ.el.textContent = S.go ? (r >= 1 ? 'Phản ứng đã dừng' : 'Kẽm tan dần, sủi bọt khí') : fm(S.m) + ' g kẽm chờ cho vào';
    } };
  },
});

/* ---------- An toàn trong phòng thí nghiệm ---------- */
Lab.register({
  id: 'an-toan-thi-nghiem', subject: 'khtn', group: 'KHTN 8 · Sử dụng hóa chất và thiết bị an toàn', icon: '🥽', title: 'An toàn thí nghiệm', desc: 'Ba tình huống thường gặp: ngửi hóa chất, pha loãng acid đặc, đun ống nghiệm',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { s: 0, pick: '', show: false }, A = { t: 0, hx: 5 };
    const SIT = [
      { n: 'Ngửi hóa chất', tt: 'Cần nhận biết mùi của hóa chất trong cốc', A: '👃 Ghé mũi sát miệng cốc', B: '🖐 Dùng tay phẩy nhẹ hơi về phía mũi', bad: 'Hít trực tiếp nhiều hơi hóa chất: dễ bỏng niêm mạc, ngộ độc', good: 'Chỉ một ít hơi tới mũi: an toàn', c: 'Không ngửi, nếm trực tiếp hóa chất. Khi cần nhận biết mùi, để lọ cách xa mũi và <b>dùng tay phẩy nhẹ</b> hơi về phía mình.' },
      { n: 'Pha loãng acid đặc', tt: 'Cần pha loãng sulfuric acid đặc', A: '💧 Đổ nước vào acid đặc', B: '🧪 Rót từ từ acid đặc vào nước', bad: 'Nước sôi đột ngột, acid bắn tung tóe ra ngoài', good: 'Nhiệt tỏa ra được nước hấp thụ dần: an toàn', c: 'Sulfuric acid đặc tan trong nước tỏa rất nhiều nhiệt. Phải <b>rót từ từ acid vào nước</b> và khuấy nhẹ, tuyệt đối không làm ngược lại.' },
      { n: 'Đun ống nghiệm', tt: 'Cần đun nóng chất lỏng trong ống nghiệm', A: '🔥 Hướng miệng ống về phía mình cho dễ nhìn', B: '🔥 Hướng miệng ống về phía không có người', bad: 'Chất lỏng sôi trào, phụt thẳng vào mặt', good: 'Chất lỏng có phụt ra cũng không trúng ai', c: 'Kẹp ống ở khoảng 1/3 tính từ miệng, nghiêng ống khoảng 45°, hơ đều rồi mới đun tập trung; <b>miệng ống luôn hướng về phía không có người</b>.' },
    ];
    root.add(Lab.box(16, 0.4, 6, M(0x39456b, 0.8), 0, 0.2, 0, 0.04));
    const bk = Lab.beaker(1.3, 2.6); bk.position.y = 0.4; const lq = new Lab.Liquid(bk.profile, 0xf2e6a0, 0.6); lq.set(0.06, 1.5); bk.add(lq.mesh); root.add(bk);
    const tb = new T.Group(); tb.position.set(0, 2.4, 0); const tv = Lab.vessel([[0, 0], [0.3, 0], [0.34, 0.15], [0.34, 3.2]], { rim: false }), tl = new Lab.Liquid(tv.profile, 0x7fc4f0, 0.6); tl.set(0.05, 1.2); tv.add(tl.mesh); tb.add(tv); root.add(tb);
    const burner = new T.Group(); burner.add(Lab.cyl(0.6, 1.2, M(0x8f98a8, 0.5), 0, 1.0, 0, 20), new T.Mesh(new T.ConeGeometry(0.35, 1.0, 14), new T.MeshBasicMaterial({ color: 0xff8a1a, transparent: true, opacity: 0.8 }))); burner.children[1].position.y = 2.1; root.add(burner);
    const str = Lab.stream(root, 0xdfefff, 0.7), skin = M(0xf0c8a8, 0.7), head = new T.Group(); head.add(new T.Mesh(new T.SphereGeometry(1.0, 24, 18), skin), Lab.cyl(0.9, 3.2, M(0xf4f4f0, 0.8), 0, -2.6, 0, 20), Lab.box(0.5, 0.3, 1.5, Lab.mat.glass(0.5), -0.85, 0.2, 0, 0.05)); const nose = new T.Mesh(new T.SphereGeometry(0.2, 10, 8), skin); nose.position.set(-1.0, -0.1, 0); head.add(nose); root.add(head);
    const hand = new T.Mesh(new T.SphereGeometry(0.4, 14, 10), skin); root.add(hand);
    const pm = new T.MeshBasicMaterial({ color: 0xe0453a, transparent: true, opacity: 0.85 }), parts = Array.from({ length: 34 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.11, 8, 6), pm); m.ph = (k * 0.618) % 1; m.j = ((k * 0.377) % 1) - 0.5; m.sp = 0.6 + (k % 5) * 0.15; root.add(m); return m; });
    const lbR = ctx.label('', V(0, 7.6, 0), 'red'); lbR.pri = 4; ctx.label('Học sinh (đeo kính bảo hộ)', V(6.4, 6.6, 0));
    function paint() {
      const s = SIT[S.s];
      lead(hud, paint, S, SIT.map((x, k) => [x.n, () => { if (S.s !== k) { S.s = k; S.pick = ''; S.show = false; A.t = 0; } }, k === S.s ? 'on' : '']), s.tt,
        'Có hai cách làm. <b>Dự đoán: cách nào an toàn? Điều gì xảy ra nếu làm theo cách còn lại?</b>', s.c,
        [[s.A, () => { S.pick = 'A'; A.t = 0; }, S.pick === 'A' ? 'pri' : ''], [s.B, () => { S.pick = 'B'; A.t = 0; }, S.pick === 'B' ? 'pri' : ''], ['↺ Làm lại', () => { S.pick = ''; A.t = 0; }]]);
    }
    ctx.view([1, 6, 20], [1.4, 3, 0], { min: 6, max: 50 });
    ui.title(P, 'An toàn trong phòng thí nghiệm', 'KHTN 8 · Sử dụng hóa chất và thiết bị an toàn');
    ui.p(P, 'Mỗi tình huống có một cách làm <b>sai</b> và một cách làm <b>đúng</b>. Cho học sinh chọn, xem hậu quả trên mô phỏng thay vì thử thật.');
    ui.note(P, 'Chấm đỏ: hóa chất bắn hoặc hơi độc tới người. Chấm xám: lượng nhỏ, không nguy hiểm.');
    Lab.details(P, ANS, 'Cách đúng trong cả ba tình huống là <b>cách thứ hai</b>.<br><b>Quy tắc chung:</b> đọc kĩ nhãn hóa chất; không dùng hóa chất không nhãn; lấy hóa chất bằng thìa, ống hút, không dùng tay; không đổ hóa chất thừa trở lại lọ; đeo kính, găng tay, áo choàng; tay khô khi dùng thiết bị điện; báo ngay cho giáo viên khi có sự cố.<br><b>Sơ cứu khi hóa chất dính vào da, mắt:</b> rửa ngay dưới vòi nước sạch nhiều phút rồi báo giáo viên.');
    paint();
    return { hudOnly: true, update(dt, time) {
      const bad = S.pick === 'A', good = S.pick === 'B', s = S.s; if (S.pick) A.t += dt;
      bk.visible = s < 2; tb.visible = burner.visible = s === 2; lq.mesh.material.color.set(s === 1 ? 0xe4f0fa : 0xf2e6a0);
      A.hx += clamp((s === 0 && bad ? 1.6 : 5) - A.hx, -dt * 3, dt * 3); head.position.set(A.hx, s === 0 && bad ? lerp(5.4, 4.7, clamp((5 - A.hx) / 3.4)) : 5.4, 0); head.rotation.z = s === 0 && bad ? 0.5 * clamp((5 - A.hx) / 3.4) : 0;
      hand.visible = s === 0 && good; hand.position.set(1.6 + 0.6 * Math.sin(time * 6), 3.6, 0.6);
      tb.rotation.z = lerp(tb.rotation.z, bad ? -0.9 : 0.9, clamp(dt * 4)); burner.position.set(0, 0.4, 0);
      str.put(0, s === 1 && S.pick && A.t < 2.5 ? 6 : 0, 1.9, 0, bad ? 0.16 : 0.05);
      const src = s === 2 ? V(Math.sin(-tb.rotation.z) * 3.2, 2.4 + Math.cos(tb.rotation.z) * 3.2, 0) : V(0, s === 1 ? 2.0 : 3.0, 0), tgt = s === 2 && good ? V(-6, 6.5, 0) : V(A.hx - 1, 5.2, 0);
      const on = !!S.pick && A.t > (s === 0 ? 0.3 : 0.8), strong = bad; pm.color.set(strong ? 0xe0453a : 0x9aa3b5);
      parts.forEach((m, k) => { m.visible = on && (strong || (s !== 1 && k < 8) || (s === 2)); const f = (time * m.sp * (strong || s === 2 ? 1 : 0.35) + m.ph) % 1; m.position.set(lerp(src.x, tgt.x, f) + m.j * f * 2.2, lerp(src.y, tgt.y, f) + Math.sin(f * Math.PI) * (s === 1 ? 2.2 : 0.6) + m.j * f, m.j * f * 2.4); });
      lbR.on = !!S.pick; lbR.el.textContent = (bad ? '✖ ' + SIT[s].bad : '✔ ' + SIT[s].good);
    } };
  },
});

/* ---------- Sinh sản: chu kì kinh nguyệt và thụ tinh ---------- */
Lab.register({
  id: 'chu-ki-kinh-nguyet', subject: 'khtn', group: 'KHTN 8 · Sinh sản ở người', icon: '🗓️', title: 'Chu kì kinh nguyệt', desc: 'Trứng chín và rụng, niêm mạc tử cung dày lên rồi bong ra; thụ tinh và làm tổ',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { d: 1, auto: false, fert: false, show: false }, A = { d: 1 };
    const prof = [[0.001, 0], [0.5, 0.2], [0.7, 1], [1.6, 2.4], [1.9, 3.4], [1.5, 4.2], [0.001, 4.4]], ut = new T.Mesh(Lab.lathe(prof, 40), tm(0xf0a8a8, 0.35)), lin = new T.Mesh(Lab.lathe(prof, 40), M(0xb0303a, 0.7)); ut.position.y = lin.position.y = 1; ut.scale.z = 0.6; root.add(ut, lin);
    const tubes = [-1, 1].map(s => { const t = Lab.tube([V(s * 1.3, 5.0, 0), V(s * 2.8, 5.9, 0), V(s * 4.4, 5.8, 0), V(s * 5.2, 5.0, 0)], 0.22, tm(0xf0a8a8, 0.45), 30); root.add(t); const o = new T.Mesh(new T.SphereGeometry(0.85, 20, 14), M(0xf2dcc0, 0.7)); o.position.set(s * 5.5, 4.1, 0); o.scale.y = 0.75; root.add(o); return t; });
    const fol = new T.Mesh(new T.SphereGeometry(0.4, 16, 12), M(0xf7e08a, 0.6)), egg = new T.Mesh(new T.SphereGeometry(0.2, 14, 10), new T.MeshBasicMaterial({ color: 0xffe14a })), sperm = Array.from({ length: 6 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.07, 8, 6), new T.MeshBasicMaterial({ color: 0x7fc4ff })); m.ph = k * 0.07; root.add(m); return m; }); root.add(fol, egg);
    const blood = Array.from({ length: 10 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.09, 8, 6), new T.MeshBasicMaterial({ color: 0xc8202f })); m.ph = k / 10; root.add(m); return m; });
    ctx.label('Buồng trứng', V(7.2, 4, 0)); ctx.label('Ống dẫn trứng', V(3.4, 7, 0)); ctx.label('Tử cung', V(-3.2, 3, 0)); const lbR = ctx.label('', V(0, 7.7, 0), 'red'); lbR.pri = 4;
    const thick = d => S.fert && d > 14 ? lerp(0.7, 1, clamp((d - 14) / 8)) : d <= 5 ? lerp(0.6, 0.1, (d - 1) / 4) : d <= 14 ? lerp(0.1, 0.7, (d - 5) / 9) : d <= 26 ? lerp(0.7, 1, (d - 14) / 12) : lerp(1, 0.6, (d - 26) / 2);
    const sl = hS('Ngày của chu kì', 1, 28, 1, 1, v => { S.d = v; S.auto = false; }, v => 'ngày ' + v);
    function paint() {
      lead(hud, paint, S, [['Trứng không được thụ tinh', () => S.fert = false, S.fert ? '' : 'on'], ['Trứng được thụ tinh', () => S.fert = true, S.fert ? 'on' : '']], 'Một chu kì khoảng 28 ngày',
        'Kéo thanh trượt hoặc bấm chạy tự động. <b>Dự đoán: trứng rụng vào khoảng ngày nào? Lớp niêm mạc tử cung dày lên để làm gì? Nếu trứng không được thụ tinh thì lớp niêm mạc ra sao?</b>',
        'Khoảng <b>ngày 14</b> trứng chín và rụng, đi vào ống dẫn trứng. Niêm mạc tử cung dày, xốp, nhiều mạch máu để <b>đón phôi làm tổ</b>. Trứng không được thụ tinh thì sau khoảng 14 ngày lớp niêm mạc bong ra, gây chảy máu: <b>hiện tượng kinh nguyệt</b>. Nếu trứng gặp tinh trùng ở ống dẫn trứng (<b>thụ tinh</b>), hợp tử phát triển thành phôi, di chuyển xuống làm tổ trong niêm mạc tử cung: <b>mang thai</b>, kinh nguyệt tạm ngừng.',
        [[S.auto ? '⏸ Dừng' : '▶ Chạy tự động', () => S.auto = !S.auto, 'pri'], ['↺ Về ngày 1', () => { S.d = A.d = 1; S.auto = false; }]], sl);
    }
    ctx.view([0, 5, 20], [0, 3.4, 0], { min: 6, max: 50 });
    ui.title(P, 'Chu kì kinh nguyệt và thụ tinh', 'KHTN 8 · Sinh sản ở người');
    ui.p(P, 'Sơ đồ đơn giản của tử cung, hai ống dẫn trứng và hai buồng trứng. Chấm <b>vàng</b> là trứng, chấm <b>xanh</b> là tinh trùng, lớp <b>đỏ sẫm</b> là niêm mạc tử cung.');
    ui.note(P, 'Chu kì 28 ngày là con số trung bình; ở tuổi dậy thì chu kì thường chưa đều. Kích thước trứng, tinh trùng đã được phóng to rất nhiều.');
    Lab.details(P, ANS, '<b>Ngày 1–5:</b> hành kinh. <b>Ngày 6–13:</b> niêm mạc dày dần, một trứng chín trong buồng trứng. <b>Ngày 14:</b> rụng trứng. <b>Ngày 15–28:</b> niêm mạc tiếp tục dày lên; không có phôi thì bong ra, bắt đầu chu kì mới.<br><b>Giáo dục sức khỏe:</b> giữ vệ sinh trong kì kinh; có kinh nguyệt nghĩa là đã có khả năng mang thai; mang thai ở tuổi vị thành niên gây nhiều nguy cơ cho mẹ và con; phòng bệnh lây qua đường tình dục.');
    paint();
    return { hudOnly: true, update(dt, time) {
      if (S.auto) { A.d += dt * 1.6; if (A.d > 28.99) A.d = S.fert ? 28.99 : 1; S.d = Math.floor(A.d); const i = sl.querySelector('input'); i.value = S.d; sl.lastChild.innerHTML = 'ngày ' + S.d; } else A.d += clamp(S.d - A.d, -dt * 20, dt * 20);
      const d = A.d, th = thick(d), s = lerp(0.5, 0.9, th); lin.scale.set(s, lerp(0.86, 0.96, th), 0.6 * s * 0.92); lin.position.y = 1 + 4.4 * (1 - lerp(0.86, 0.96, th)) / 2; lin.material.color.set(0xd06a6a).lerp(tc.set(0xa0202a), th);
      fol.visible = d < 14; fol.position.set(5.5, 4.75, 0.3); fol.scale.setScalar(lerp(0.3, 1, clamp(d / 13)));
      const tr = clamp((d - 14) / 6), p = tubes[1].curve.getPoint(1 - tr), implant = S.fert && d >= 20;
      egg.visible = d >= 14 && (S.fert || d < 17); if (implant) egg.position.set(0.9, 3.9, 0.9); else egg.position.set(p.x, p.y, 0.25); egg.scale.setScalar(S.fert && d > 15 ? lerp(1, 1.8, clamp((d - 15) / 6)) : 1);
      sperm.forEach(m => { m.visible = S.fert && d >= 13.5 && d < 15.2; const f = clamp((d - 13.5) / 1.5 - m.ph), q = tubes[1].curve.getPoint(f * 0.85); m.position.set(q.x, q.y + 0.08 * Math.sin(time * 12 + m.ph * 50), 0.3); });
      const men = !S.fert || d < 14 ? d <= 5 : false; blood.forEach(m => { m.visible = men; const f = (time * 0.4 + m.ph) % 1; m.position.set(0.2 * Math.sin(m.ph * 30), lerp(1.6, 0.2, f), 0.5); });
      lbR.el.textContent = 'Ngày ' + Math.floor(d) + ': ' + (men ? 'niêm mạc tử cung bong ra (hành kinh)' : d < 14 ? 'niêm mạc dày dần, trứng đang chín' : d < 15 ? (S.fert ? 'trứng rụng và gặp tinh trùng: thụ tinh' : 'trứng rụng') : S.fert ? (implant ? 'phôi làm tổ trong niêm mạc tử cung: mang thai' : 'hợp tử phân chia, di chuyển về tử cung') : d <= 26 ? 'niêm mạc dày, xốp, chờ đón phôi' : 'không có phôi: niêm mạc sắp bong ra');
    } };
  },
});

/* ---------- Quần xã: lưới thức ăn ---------- */
Lab.register({
  id: 'luoi-thuc-an', subject: 'khtn', group: 'KHTN 8 · Quần xã sinh vật', icon: '🕸️', title: 'Lưới thức ăn', desc: 'Chuỗi và lưới thức ăn trong một quần xã đồng cỏ; mất một loài thì các loài khác ra sao',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { rm: '', show: false }, G = new T.Group(), E = new T.Group(); root.add(G, E);
    const N = { co: ['Cỏ', 0, 1], sau: ['Sâu ăn lá', -5.5, 3.6], chuot: ['Chuột', 0, 3.6], tho: ['Thỏ', 5.5, 3.6], chim: ['Chim ăn sâu', -7, 6.2], ech: ['Ếch', -2.6, 6.2], ran: ['Rắn', 1.8, 6.2], cao: ['Cáo', 6.2, 6.2], dai: ['Đại bàng', 0, 8.9] };
    const ED = [['co', 'sau'], ['co', 'chuot'], ['co', 'tho'], ['sau', 'chim'], ['sau', 'ech'], ['chuot', 'ran'], ['ech', 'ran'], ['chuot', 'cao'], ['tho', 'cao'], ['chim', 'dai'], ['ran', 'dai'], ['tho', 'dai']];
    const em = M(0xdfe6f2, 0.5), edges = ED.map(e => { const a = V(N[e[0]][1], N[e[0]][2] + 0.45, 0), b = V(N[e[1]][1], N[e[1]][2] - 0.45, 0), d = b.clone().sub(a), L = d.length(), g = new T.Group(); const c = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, L, 6), em); c.position.y = L / 2; const h = new T.Mesh(new T.ConeGeometry(0.16, 0.4, 10), em); h.position.y = L - 0.2; g.add(c, h); g.position.copy(a); g.quaternion.setFromUnitVectors(UP, d.normalize()); g.e = e; E.add(g); return g; });
    const RM = [['', 'Đầy đủ'], ['ran', 'Mất rắn'], ['ech', 'Mất ếch'], ['dai', 'Mất đại bàng'], ['co', 'Mất cỏ']];
    function rebuild() {
      Lab.clearGroup(G); const r = S.rm;
      for (const k in N) { let bg = k === 'co' ? '#2f8a3a' : '#2b3f7a', tx = N[k][0];
        if (r) { if (k === r) { bg = '#8a8f9a'; tx += ' ✖'; } else if (ED.some(e => e[0] === r && e[1] === k)) { const other = ED.some(e => e[1] === k && e[0] !== r); bg = '#c8202f'; tx += other ? ' ▼ ít mồi hơn' : ' ▼ hết thức ăn'; } else if (ED.some(e => e[1] === r && e[0] === k)) { bg = '#2f9a4a'; tx += ' ▲ tăng'; } }
        const s = Lab.textSprite(tx, { bg, size: 0.62 }); s.position.set(N[k][1], N[k][2], 0.1); G.add(s); }
      edges.forEach(g => g.visible = !r || (g.e[0] !== r && g.e[1] !== r));
    }
    function paint() {
      rebuild();
      lead(hud, paint, S, RM.map(x => [x[1], () => S.rm = x[0], S.rm === x[0] ? 'on' : '']), 'Quần xã đồng cỏ',
        'Mũi tên chỉ từ <b>thức ăn</b> tới <b>loài ăn nó</b>. Chọn một loài bị mất khỏi quần xã. <b>Dự đoán: loài nào sẽ tăng số lượng, loài nào giảm? Vì sao?</b>',
        'Mỗi dãy "cỏ → sâu → ếch → rắn → đại bàng" là một <b>chuỗi thức ăn</b>; các chuỗi có mắt xích chung tạo thành <b>lưới thức ăn</b>. Mất một loài: con mồi của nó <b>tăng</b> vì bớt bị ăn (▲), loài ăn nó <b>giảm</b> vì thiếu thức ăn (▼), rồi ảnh hưởng lan tiếp sang các loài khác. Quần xã càng <b>đa dạng</b> (nhiều mắt xích thay thế) thì càng ổn định. Mất <b>sinh vật sản xuất</b> thì cả lưới sụp đổ.',
        []);
    }
    ctx.view([0, 4, 30], [0, 2.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Chuỗi và lưới thức ăn', 'KHTN 8 · Quần xã sinh vật');
    ui.p(P, '<b>Xanh lá:</b> sinh vật sản xuất. <b>Xanh đậm:</b> sinh vật tiêu thụ. Sau khi bỏ một loài: <b>đỏ ▼</b> là loài thiếu thức ăn, <b>xanh ▲</b> là loài bớt bị ăn thịt.');
    ui.note(P, 'Chỉ đánh dấu ảnh hưởng trực tiếp (một bước). Ảnh hưởng gián tiếp để học sinh suy luận tiếp. Sinh vật phân giải (vi khuẩn, nấm) không vẽ trong hình.');
    Lab.details(P, ANS, '<b>Mất rắn:</b> chuột và ếch tăng → cỏ và sâu bị ăn nhiều hơn; đại bàng ít mồi hơn.<br><b>Mất ếch:</b> sâu tăng → cỏ bị phá; rắn còn chuột để ăn.<br><b>Mất đại bàng:</b> chim ăn sâu, rắn, thỏ tăng.<br><b>Mất cỏ:</b> sâu, chuột, thỏ hết thức ăn, kéo theo toàn bộ lưới.<br><b>Đặc trưng của quần xã:</b> độ đa dạng (số loài, số cá thể mỗi loài), thành phần loài (loài ưu thế, loài đặc trưng).');
    paint();
    return { hudOnly: true, update() {} };
  },
});

/* ---------- Sinh quyển: các khu sinh học ---------- */
Lab.register({
  id: 'khu-sinh-hoc', subject: 'khtn', group: 'KHTN 8 · Sinh quyển', icon: '🌎', title: 'Các khu sinh học', desc: 'Nhiệt độ và lượng mưa quyết định thảm thực vật: đồng rêu, rừng lá kim, savan, hoang mạc, rừng mưa',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { b: 5, show: false };
    const BIO = [
      ['Đồng rêu đới lạnh', -10, 200, 0xdfe6ea, { moss: 40, snow: 1 }, 'Quanh năm băng giá, đất đóng băng: chỉ có rêu, địa y, cỏ thấp; tuần lộc, gấu trắng.'],
      ['Rừng lá kim', 0, 500, 0x8aa88a, { cone: 34, snow: 0.4 }, 'Mùa đông dài, lạnh: thông, tùng, bách lá hình kim; nai sừng tấm, sói.'],
      ['Rừng lá rộng ôn đới', 12, 1000, 0x6aa84f, { round: 26, rain: 0.3 }, 'Bốn mùa rõ rệt: sồi, dẻ, phong rụng lá mùa đông; hươu, sóc, gấu.'],
      ['Savan', 24, 700, 0xc9b25a, { grass: 60, round: 4, rain: 0.15 }, 'Nóng, có mùa khô kéo dài: đồng cỏ cao xen cây gỗ thưa; ngựa vằn, sư tử.'],
      ['Hoang mạc', 28, 100, 0xe2c27a, { cactus: 8 }, 'Rất khô, ngày nóng đêm lạnh: xương rồng, cây bụi gai; lạc đà, bò sát.'],
      ['Rừng mưa nhiệt đới', 26, 2500, 0x2f8a3a, { round: 40, tall: 1, rain: 1 }, 'Nóng ẩm quanh năm: rừng nhiều tầng, đa dạng sinh học cao nhất; khỉ, vẹt, côn trùng.'],
    ];
    const gm = new T.MeshStandardMaterial({ color: 0x2f8a3a, roughness: 0.95 }); root.add(Lab.cyl(10.5, 0.4, gm, 0, 0.2, 0, 64));
    const pos = (k, n) => { const a = k * 2.399, r = 9.4 * Math.sqrt((k + 0.5) / n); return [r * Math.cos(a), r * Math.sin(a)]; };
    const mk = (n, f) => Array.from({ length: n }, (_, k) => { const g = f(k), p = pos(k + (n % 7), n + 6); g.position.set(p[0], 0.4, p[1]); g.s = 0; root.add(g); return g; });
    const cones = mk(34, () => { const g = new T.Group(); g.add(Lab.cyl(0.12, 0.8, M(0x6b4a2a, 0.9), 0, 0.4, 0, 6)); const c = new T.Mesh(new T.ConeGeometry(0.75, 2.6, 8), M(0x2f6a4a, 0.85)); c.position.y = 2.0; g.add(c); return g; });
    const rounds = mk(40, k => { const g = new T.Group(); g.add(Lab.cyl(0.16, 1.4, M(0x6b4a2a, 0.9), 0, 0.7, 0, 6)); const c = new T.Mesh(new T.SphereGeometry(1.0, 12, 10), M(k % 3 ? 0x3f9a3a : 0x2f7a3a, 0.85)); c.position.y = 2.1; g.add(c); g.hh = 0.8 + (k % 4) * 0.25; return g; });
    const cacti = mk(8, () => { const g = new T.Group(), m = M(0x4a8a4a, 0.8); g.add(Lab.cyl(0.3, 2.0, m, 0, 1.0, 0, 10), Lab.cyl(0.16, 0.9, m, 0.55, 1.5, 0, 8), Lab.cyl(0.16, 0.7, m, -0.55, 1.2, 0, 8)); return g; });
    const grasses = mk(60, () => { const m = new T.Mesh(new T.ConeGeometry(0.2, 0.9, 5), M(0xb8a84a, 0.9)); m.position.y = 0.45; const g = new T.Group(); g.add(m); return g; });
    const mosses = mk(40, () => { const m = new T.Mesh(new T.SphereGeometry(0.45, 8, 6), M(0x8a9a5a, 0.95)); m.scale.y = 0.3; const g = new T.Group(); g.add(m); return g; });
    const dm = new T.MeshBasicMaterial({ color: 0x9fd0ff, transparent: true, opacity: 0.8 }), drops = Array.from({ length: 90 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.06, 6, 4), dm); const p = pos(k, 90); m.x0 = p[0]; m.z0 = p[1]; m.ph = (k * 0.618) % 1; root.add(m); return m; });
    const lbR = ctx.label('', V(0, 9.6, 0), 'red'); lbR.pri = 4;
    function paint() {
      const b = BIO[S.b];
      lead(hud, paint, S, BIO.map((x, k) => [x[0], () => { S.b = k; S.show = false; }, k === S.b ? 'on' : '']), b[0],
        `Nhiệt độ trung bình năm khoảng <b>${b[1]} °C</b>, lượng mưa khoảng <b>${b[2]} mm/năm</b>. <b>Dự đoán trước khi nhìn: với khí hậu như vậy, thực vật ở đây chủ yếu là gì? Động vật nào sống được?</b>`,
        b[5] + ' <b>Sinh quyển</b> là toàn bộ sinh vật trên Trái Đất cùng môi trường sống của chúng. Trên cạn, <b>nhiệt độ và lượng mưa</b> quyết định kiểu thảm thực vật, tạo nên các <b>khu sinh học</b> khác nhau; ngoài ra còn có khu sinh học nước ngọt và khu sinh học biển.', []);
    }
    ctx.view([0, 9, 21], [0, 0.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Sinh quyển và các khu sinh học', 'KHTN 8 · Sinh quyển');
    ui.p(P, 'Chọn một khu sinh học trên cạn trong khung phía dưới, đọc số liệu khí hậu rồi quan sát thảm thực vật thay đổi.');
    ui.note(P, 'Số liệu khí hậu là giá trị điển hình, làm tròn. Cảnh vật vẽ tượng trưng, chưa có động vật.');
    Lab.details(P, ANS, 'Từ cực về xích đạo (lạnh → nóng): đồng rêu → rừng lá kim → rừng lá rộng ôn đới → (thảo nguyên, hoang mạc ở nơi khô) → savan → rừng mưa nhiệt đới.<br>Việt Nam chủ yếu thuộc khu sinh học rừng mưa nhiệt đới và rừng nhiệt đới gió mùa.<br><b>Khu sinh học nước ngọt:</b> sông, suối, ao, hồ. <b>Khu sinh học biển:</b> phân tầng theo độ sâu và khoảng cách tới bờ.');
    paint();
    return { hudOnly: true, update(dt, time) {
      const b = BIO[S.b], o = b[4]; gm.color.lerp(tc.set(b[3]), clamp(dt * 3));
      const sh = (arr, n, hs) => arr.forEach((g, k) => { g.s += clamp((k < (n || 0) ? 1 : 0) - g.s, -dt * 2, dt * 2); g.visible = g.s > 0.02; g.scale.setScalar(g.s * (hs ? hs(g) : 1)); });
      sh(cones, o.cone); sh(rounds, o.round, g => g.hh * (o.tall ? 1.0 : 0.72)); sh(cacti, o.cactus); sh(grasses, o.grass); sh(mosses, o.moss);
      const snow = o.snow || 0, rain = o.rain || 0, n = (snow || rain) * 90; dm.color.set(snow ? 0xffffff : 0x9fd0ff);
      drops.forEach((m, k) => { m.visible = k < n; const f = (time * (snow ? 0.12 : 0.7) + m.ph) % 1; m.position.set(m.x0 + (snow ? 0.4 * Math.sin(time + k) : 0), lerp(9, 0.4, f), m.z0); m.scale.set(1, snow ? 1 : 3, 1); });
      lbR.el.textContent = b[1] + ' °C · ' + b[2] + ' mm mưa mỗi năm';
    } };
  },
});
})();
