/* KHTN 7 – Sinh (2): cảm ứng ở thực vật, sinh trưởng (mô phân sinh), vòng đời, sinh sản vô tính, thụ phấn – thụ tinh */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', UP = V(0, 1, 0), fm = (x, n = 1) => x.toFixed(n).replace('.', ',');
const tm = (col, op) => new T.MeshStandardMaterial({ color: col, roughness: 0.5, transparent: true, opacity: op, depthWrite: false });
const stick = (g, a, b, r, mat) => { const d = b.clone().sub(a), m = new T.Mesh(new T.CylinderGeometry(r, r, Math.max(d.length(), 0.001), 8), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); g.add(m); return m; };
const cone = (g, p, dir, r, hgt, mat) => { const m = new T.Mesh(new T.ConeGeometry(r, hgt, 12), mat); m.position.copy(p); m.quaternion.setFromUnitVectors(UP, dir.clone().normalize()); g.add(m); return m; };
const tabs = (S, names, fn) => names.map((n, k) => [n, () => { if (S.tab !== k) { S.tab = k; S.show = false; fn && fn(); } }, k === S.tab ? 'on' : '']);
const ball = (r, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => { const m = new T.Mesh(new T.SphereGeometry(r, 20, 14), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); return m; };
const GRN = () => M(0x3fa05a, 0.6), STEM = () => M(0x4a8a3a, 0.7), BRN = () => M(0x7a5a3a, 0.8);

/* ---------- Cảm ứng ở thực vật ---------- */
Lab.register({
  id: 'cam-ung-thuc-vat', subject: 'khtn', group: 'KHTN 7 · Cảm ứng ở sinh vật', icon: '🌻', title: 'Cảm ứng ở thực vật', desc: 'Tính hướng sáng của ngọn, tính hướng nước của rễ, tính hướng tiếp xúc của tua cuốn',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, dir: -1, go: false, show: false }, A = { p: 0, drawn: -1 }, G = new T.Group(), ST = new T.Group(); root.add(G, ST);
    const lamp = ball(0.6, new T.MeshBasicMaterial({ color: 0xffe27a })), water = Lab.box(3.2, 2.6, 2.2, tm(0x4aa8ff, 0.45), 0, 3.2, 0, 0.2), lbR = ctx.label('', V(0, 7.6, 0), 'red'); lbR.pri = 4; root.add(lamp, water);
    function scene() { Lab.clearGroup(G); A.drawn = -1;
      if (S.tab === 0) G.add(Lab.cyl(1.1, 1.1, M(0xb5653a, 0.8), 0, 2.45, 0, 24), Lab.cyl(1.0, 0.1, BRN(), 0, 3.0, 0, 24));
      else if (S.tab === 1) G.add(Lab.box(11, 3.6, 2.4, tm(0x8a6a4a, 0.3), 0, 3.6, 0, 0.1), ball(0.3, M(0xc9b27a, 0.7), 0, 5.55, 0, 1.3, 0.9, 1));
      else G.add(Lab.cyl(1.1, 1.1, M(0xb5653a, 0.8), -1.4, 2.45, 0, 24), Lab.cyl(0.12, 5.2, M(0xc9a36a, 0.7), 0, 4.5, 0, 12)); }
    function plant() { Lab.clearGroup(ST); const p = smooth(A.p), pts = [];
      if (S.tab === 0) { let x = 0, y = 3.0; const L = 2.4 + 1.4 * p, n = 20; for (let i = 0; i <= n; i++) { pts.push(V(x, y, 0)); const a = S.dir * p * 1.15 * Math.pow(i / n, 1.5); x += Math.sin(a) * L / n; y += Math.cos(a) * L / n; } ST.add(Lab.tube(pts, 0.09, STEM(), 40)); const e = pts[n], a = S.dir * p * 1.15; [1, -1].forEach(s => { const l = ball(1, GRN(), e.x + Math.cos(a) * s * 0.55, e.y - Math.sin(a) * s * 0.55 + 0.1, 0, 0.6, 0.1, 0.34); l.rotation.z = -a + s * 0.35; ST.add(l); }); }
      else if (S.tab === 1) { let x = 0, y = 5.4; const L = 0.8 + 2.6 * p, n = 20; for (let i = 0; i <= n; i++) { pts.push(V(x, y, 0)); const a = S.dir * p * 1.2 * Math.pow(i / n, 1.2); x += Math.sin(a) * L / n; y -= Math.cos(a) * L / n; } ST.add(Lab.tube(pts, 0.07, M(0xf0e6c8, 0.6), 40)); stick(ST, V(0, 5.7, 0), V(0, 6.2 + 0.7 * p, 0), 0.07, STEM()); [1, -1].forEach(s => { const l = ball(1, GRN(), s * 0.4, 6.3 + 0.7 * p, 0, 0.45, 0.08, 0.25); l.rotation.z = s * 0.4; ST.add(l); }); }
      else { const n = 60, turns = 3.2 * p; pts.push(V(-1.4, 3.0, 0), V(-1.0, 3.3, 0), V(-0.45, 3.45, 0.15)); for (let i = 1; i <= n; i++) { const u = i / n, a = Math.PI + u * turns * 2 * Math.PI; pts.push(V(0.27 * Math.cos(a) * -1, 3.5 + u * 3.3 * Math.max(p, 0.06), 0.27 * Math.sin(a))); } ST.add(Lab.tube(pts, 0.06, STEM(), 160)); const e = pts[pts.length - 1]; ST.add(ball(1, GRN(), e.x + 0.4, e.y + 0.1, e.z, 0.45, 0.08, 0.25)); } }
    const side = () => S.dir < 0 ? 'bên trái' : S.dir > 0 ? 'bên phải' : 'phía trên';
    function paint() {
      const tb = tabs(S, ['Hướng sáng', 'Hướng nước', 'Hướng tiếp xúc'], () => { S.go = false; A.p = 0; if (S.dir === 0) S.dir = -1; scene(); }), dirs = S.tab === 0 ? [['Đèn bên trái', -1], ['Đèn bên phải', 1], ['Đèn phía trên', 0]] : S.tab === 1 ? [['Nước bên trái', -1], ['Nước bên phải', 1]] : [];
      const chips = tb.concat(dirs.length ? ['|'] : [], dirs.map(d => [d[0], () => { S.dir = d[1]; S.go = false; A.p = 0; S.show = false; }, S.dir === d[1] ? 'on' : '']));
      const Q = [`Chậu cây non đặt trong phòng tối, chỉ có một bóng đèn ở <b>${side()}</b>. <b>Dự đoán: sau vài ngày ngọn cây mọc thế nào?</b>`, `Hạt nảy mầm trong hộp đất khô, chỉ có một vùng đất ẩm ở <b>${side()}</b>. <b>Dự đoán: rễ cây mọc thẳng xuống hay mọc về phía nào?</b>`, 'Cây bầu, bí, mướp, đậu… có tua cuốn hoặc thân leo. Cắm một chiếc cọc ngay cạnh cây. <b>Dự đoán: khi ngọn chạm vào cọc thì cây mọc thế nào?</b>'][S.tab];
      const C = ['Ngọn cây <b>mọc cong về phía có ánh sáng</b> (nếu đèn ở trên thì mọc thẳng): đó là <b>tính hướng sáng</b>. Nhờ vậy lá nhận được nhiều ánh sáng để quang hợp.', 'Rễ cây <b>mọc cong về phía có nước</b>: đó là <b>tính hướng nước</b>, giúp cây hút đủ nước và muối khoáng. Rễ cũng có tính hướng đất và hướng tới nguồn chất dinh dưỡng.', 'Phần ngọn (tua cuốn) <b>quấn quanh cọc</b> và vươn lên cao: đó là <b>tính hướng tiếp xúc</b>. Vận dụng: làm giàn cho bầu, bí, mướp, đậu leo.'][S.tab];
      lead(hud, paint, S, chips, ['Tính hướng sáng', 'Tính hướng nước', 'Tính hướng tiếp xúc'][S.tab], Q, C + ' <b>Cảm ứng</b> là khả năng tiếp nhận kích thích và phản ứng lại kích thích từ môi trường, giúp sinh vật thích nghi để tồn tại và phát triển. Cảm ứng ở thực vật thường diễn ra chậm, khó nhận thấy; ở động vật diễn ra nhanh, dễ thấy.', [[S.go ? '↺ Trồng lại' : '▶ Chờ vài ngày', () => S.go = !S.go, 'pri']]);
    }
    ctx.view([0, 5.2, 23], [0, 3.3, 0], { min: 6, max: 60 });
    ui.title(P, 'Cảm ứng ở thực vật', 'KHTN 7 · Cảm ứng ở sinh vật');
    ui.p(P, 'Ba thí nghiệm chứng minh thực vật phản ứng lại kích thích của môi trường: <b>ánh sáng</b>, <b>nước</b>, <b>sự tiếp xúc</b>.');
    ui.note(P, 'Hình tua nhanh nhiều ngày thành vài giây. Ví dụ cảm ứng nhanh ở thực vật: lá cây xấu hổ cụp lại khi chạm vào.');
    Lab.details(P, ANS, 'Hướng sáng: ngọn cong về phía ánh sáng. Hướng nước: rễ mọc về phía nguồn nước. Hướng tiếp xúc: tua cuốn/thân leo quấn quanh giá thể.<br>Vận dụng: trồng xen canh cây ưa sáng với cây ưa bóng, tưới nước và bón phân quanh gốc để rễ lan rộng, làm giàn cho cây leo.');
    scene(); paint();
    return { hudOnly: true, update(dt) {
      A.p = clamp(A.p + (S.go ? dt / 3.5 : -dt * 2)); const key = A.p + S.dir * 10 + S.tab * 100; if (Math.abs(key - A.drawn) > 0.008) { A.drawn = key; plant(); }
      lamp.visible = S.tab === 0; water.visible = S.tab === 1; lamp.position.set(S.dir * 6.2, S.dir ? 5.4 : 7.6, 0); water.position.x = S.dir * 3.8;
      lbR.el.textContent = A.p < 0.05 ? 'Ngày đầu tiên' : A.p < 0.98 ? 'Đang lớn…' : ['Ngọn hướng về phía ánh sáng', 'Rễ hướng về phía có nước', 'Thân quấn quanh cọc'][S.tab];
    } };
  },
});

/* ---------- Tập tính ở động vật: bẩm sinh và học được ---------- */
Lab.register({
  id: 'tap-tinh-dong-vat', subject: 'khtn', group: 'KHTN 7 · Cảm ứng ở sinh vật', icon: '🐥', title: 'Tập tính động vật', desc: 'Đàn gà con và tiếng kẻng: tập tính bẩm sinh có sẵn, tập tính học được hình thành qua luyện tập',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { n: 0, ev: '', show: false }, A = { t: 99, go: 0 }, GY = 2.3;
    root.add(Lab.box(18, 0.3, 6, M(0x5a8a4a, 0.9), 0, GY - 0.15, 0, 0.04), Lab.box(2.6, 0.25, 1.4, M(0x8a6a4a, 0.8), 5.2, GY + 0.12, 0.4, 0.05), Lab.cyl(0.08, 4.2, M(0x8f98a8, 0.5), 7.2, GY + 2.1, -0.6, 8));
    const food = Array.from({ length: 14 }, (_, i) => { const f = ball(0.07, M(0xf2c83a, 0.6), 4.3 + (i % 7) * 0.3, GY + 0.3, 0.2 + Math.floor(i / 7) * 0.35); root.add(f); return f; });
    const bell = new T.Group(); bell.position.set(7.2, GY + 4.2, -0.6); bell.add(Lab.box(1.4, 0.08, 0.08, M(0x8f98a8, 0.5), -0.6, 0, 0, 0.02), Lab.cyl(0.02, 0.6, M(0xe8ecf5, 0.5), -1.2, -0.3, 0, 6)); const bb = new T.Mesh(new T.ConeGeometry(0.4, 0.6, 16), Lab.mat.metal(0xe0b040, 0.3)); bb.position.set(-1.2, -0.85, 0); bell.add(bb); root.add(bell);
    const chicks = [[-5.2, 0.5], [-4.0, -0.6], [-3.0, 0.9]].map((p, i) => { const g = new T.Group(), hd = new T.Group(); g.add(ball(0.42, M(0xffd84a, 0.7), 0, 0.45, 0, 1.15, 1, 1)); hd.position.set(0.35, 0.85, 0); hd.add(ball(0.24, M(0xffe27a, 0.7)), ball(0.04, M(0x111111, 0.5), 0.14, 0.07, 0.17), ball(0.04, M(0x111111, 0.5), 0.14, 0.07, -0.17)); const bk = new T.Mesh(new T.ConeGeometry(0.07, 0.2, 8), M(0xe8843a, 0.6)); bk.rotation.z = -Math.PI / 2; bk.position.x = 0.3; hd.add(bk); g.add(hd); g.hd = hd; g.x0 = p[0]; g.z0 = p[1]; g.x1 = 4.0 + i * 0.6; g.position.set(p[0], GY, p[1]); root.add(g); return g; });
    const lbN = ctx.label('', V(0, 7.3, 0), 'red'), lbS = ctx.label('', V(-4, GY + 2.2, 0)); lbN.pri = 4;
    const ring = ev => { S.ev = ev; A.t = 0; if (ev === 'both') S.n++; A.go = ev === 'both' || S.n >= 4 ? 1 : 0; };
    function paint() {
      lead(hud, paint, S, [], 'Đàn gà con và tiếng kẻng',
        'Gà con mới nở đã biết mổ thức ăn. Nhưng chúng chưa hề biết tiếng kẻng nghĩa là gì. <b>Dự đoán: gõ kẻng lần đầu thì đàn gà phản ứng thế nào? Nếu nhiều lần gõ kẻng rồi mới cho ăn, sau đó chỉ gõ kẻng mà không cho ăn thì sao?</b> Hãy thử từng nút.',
        '<b>Tập tính</b> là chuỗi phản ứng của động vật trả lời kích thích từ môi trường, giúp chúng thích nghi và tồn tại. Biết mổ thức ăn ngay khi mới nở là <b>tập tính bẩm sinh</b>: sinh ra đã có, di truyền, đặc trưng cho loài (như nhện giăng tơ, chim di cư, ve sầu kêu). Nghe kẻng chạy về ăn là <b>tập tính học được</b>: hình thành trong đời sống nhờ học tập, rút kinh nghiệm, và sẽ mất dần nếu không được củng cố. Vận dụng: gõ kẻng gọi gia súc, gia cầm về chuồng; huấn luyện chó nghiệp vụ; dùng bẫy đèn bắt côn trùng; học tập là hình thành thói quen tốt.',
        [['🔔 Chỉ gõ kẻng', () => ring('bell'), 'pri'], ['🔔🌾 Gõ kẻng rồi cho ăn', () => ring('both'), 'pri'], ['↺ Đàn gà mới', () => { S.n = 0; S.ev = ''; A.t = 99; A.go = 0; }]]);
    }
    ctx.view([0, 5.6, 23], [0, 3.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Tập tính ở động vật', 'KHTN 7 · Cảm ứng ở sinh vật');
    ui.p(P, 'Thí nghiệm mô phỏng việc hình thành một <b>tập tính học được</b>: lặp lại nhiều lần tiếng kẻng đi kèm thức ăn. Trong mô phỏng, đàn gà "thuộc bài" sau 4 lần.');
    ui.note(P, 'Số lần cần luyện tập ngoài thực tế tùy loài và tùy điều kiện; con số 4 chỉ để minh họa.');
    Lab.details(P, ANS, 'Lần đầu chỉ gõ kẻng: gà ngẩng lên nghe nhưng không chạy lại. Sau 4 lần gõ kẻng kèm cho ăn: chỉ cần gõ kẻng, gà chạy tới máng dù chưa có thức ăn.<br>Tập tính bẩm sinh: bền vững, không cần học. Tập tính học được: không bền, phải củng cố thường xuyên.');
    paint();
    return { hudOnly: true, update(dt, time) {
      A.t += dt; const act = A.t < 6, k = Math.min(dt * 2.2, 1), learned = S.n >= 4;
      bell.rotation.z = A.t < 1.2 ? Math.sin(A.t * 22) * 0.22 * (1 - A.t / 1.2) : 0; food.forEach(f => f.visible = act && S.ev === 'both' && A.t > 0.8);
      chicks.forEach((g, i) => { const to = act && A.go && A.t > 0.6 ? g.x1 : g.x0, tz = to === g.x1 ? 0.2 + i * 0.35 - 0.3 : g.z0; g.position.x = lerp(g.position.x, to, k); g.position.z = lerp(g.position.z, tz, k); const at = Math.abs(g.position.x - g.x1) < 0.4; g.position.y = GY + (Math.abs(g.position.x - to) > 0.3 ? Math.abs(Math.sin(time * 14 + i)) * 0.12 : 0);
        g.hd.rotation.z = at && S.ev === 'both' ? -0.5 - Math.abs(Math.sin(time * 7 + i)) * 0.7 : act && A.t < 1.5 ? 0.35 : 0; });
      lbN.el.textContent = 'Đã gõ kẻng kèm cho ăn: ' + S.n + ' lần' + (learned ? ' · đàn gà đã học được' : '');
      lbS.on = act; lbS.el.textContent = !A.go ? 'Gà ngẩng lên nghe rồi thôi' : S.ev === 'both' ? 'Gà chạy tới ăn' : 'Nghe kẻng là chạy tới máng';
    } };
  },
});

/* ---------- Sinh trưởng ở thực vật: mô phân sinh ---------- */
Lab.register({
  id: 'mo-phan-sinh', subject: 'khtn', group: 'KHTN 7 · Sinh trưởng và phát triển ở sinh vật', icon: '🌳', title: 'Mô phân sinh', desc: 'Cây cao lên nhờ mô phân sinh đỉnh, to ra nhờ mô phân sinh bên; đếm vòng gỗ để biết tuổi cây',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { age: 3, show: false }, X = -3.8, GY = 2.2, CX = 4.4, CYc = 4.3;
    root.add(Lab.box(9, 0.9, 3.4, tm(0x8a6a4a, 0.45), X, GY - 0.45, 0, 0.1));
    const trunk = Lab.cyl(1, 1, BRN(), X, GY, 0, 20), crown = ball(1, tm(0x3fa05a, 0.85), X, GY, 0), tip = ball(0.17, new T.MeshBasicMaterial({ color: 0xff4a3a }), X, GY, 0), band = new T.Mesh(new T.TorusGeometry(1, 0.05, 8, 40), new T.MeshBasicMaterial({ color: 0xffd84a })); band.rotation.x = Math.PI / 2;
    const rts = [-1, 1].map(s => { const t = ball(0.13, new T.MeshBasicMaterial({ color: 0xff4a3a }), X + s * 1.2, GY - 0.75, 0); stick(root, V(X, GY - 0.05, 0), V(X + s * 1.2, GY - 0.72, 0), 0.07, BRN()); return t; }); root.add(trunk, crown, tip, band, rts[0], rts[1]);
    const disc = Lab.cyl(1, 0.3, M(0xd9b98a, 0.8), CX, CYc, 0, 48), bark = new T.Mesh(new T.TorusGeometry(1, 0.07, 8, 60), BRN()); disc.rotation.x = Math.PI / 2; bark.position.set(CX, CYc, 0.16); root.add(disc, bark);
    const rings = Array.from({ length: 10 }, () => { const r = new T.Mesh(new T.TorusGeometry(1, 0.02, 6, 60), M(0x8a5a2a, 0.8)); r.position.set(CX, CYc, 0.16); root.add(r); return r; });
    const lbT = ctx.label('Mô phân sinh đỉnh', V()), lbB = ctx.label('Mô phân sinh bên', V()), lbC = ctx.label("", V(CX, 7.15, 0), "red"); lbC.pri = 4;
    function paint() {
      lead(hud, paint, S, [], 'Một cây thân gỗ lớn lên theo năm tháng',
        'Chấm đỏ ở ngọn cây và đầu rễ, vòng vàng quanh thân là những nơi có các tế bào <b>phân chia liên tục</b>. Bên phải là lát cắt ngang thân. <b>Dự đoán: cây cao lên nhờ phần nào, to ra nhờ phần nào? Kéo thanh trượt cho cây lớn dần: số vòng gỗ trên lát cắt cho biết điều gì?</b>',
        `<b>Mô phân sinh</b> là nhóm tế bào chưa phân hóa, giữ được khả năng phân chia. <b>Mô phân sinh đỉnh</b> (ở chồi ngọn, chồi nách, đỉnh rễ) làm thân, cành, rễ <b>dài ra</b>. <b>Mô phân sinh bên</b> (ở giữa vỏ và gỗ của cây Hai lá mầm) làm thân, cành, rễ <b>to ra</b>. Mỗi năm thân cây thường thêm một vòng gỗ, nên cây ${S.age} tuổi có khoảng <b>${S.age} vòng gỗ</b>. Sinh trưởng (tăng kích thước, khối lượng) luôn đi cùng phát triển (ra rễ, lá, hoa, quả).`, [],
        hS('Tuổi của cây', 1, 10, 1, S.age, v => { S.age = v; paint(); }, v => v + ' năm'));
    }
    ctx.view([0, 5.4, 25], [0, 3.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Sinh trưởng và phát triển ở thực vật', 'KHTN 7 · Sinh trưởng và phát triển ở sinh vật');
    ui.p(P, 'Thực vật sinh trưởng nhờ hoạt động của <b>mô phân sinh</b>. Kéo thanh trượt để xem cây lớn lên và lát cắt ngang thân thay đổi.');
    ui.note(P, 'Nhân tố ảnh hưởng đến sinh trưởng, phát triển: nhiệt độ, ánh sáng, nước, chất dinh dưỡng. Vòng gỗ rõ nhất ở vùng có mùa khô – mùa mưa hoặc mùa đông – mùa hè phân biệt.');
    Lab.details(P, ANS, 'Cao lên, dài ra: mô phân sinh đỉnh. To ra: mô phân sinh bên. Cây Một lá mầm (tre, cau, dừa) còn có mô phân sinh lóng làm lóng dài ra.<br>Vận dụng: bấm ngọn để cây ra nhiều cành (mướp, bí, cây cảnh), tỉa cành; đếm vòng gỗ để ước tính tuổi cây.');
    paint();
    return { hudOnly: true, update() {
      const a = S.age, H = 1.2 + 0.26 * a, R = 0.09 + 0.035 * a, cr = 0.5 + 0.08 * a, rr = 0.22 * a + 0.2;
      trunk.scale.set(R, H, R); trunk.position.y = GY + H / 2; crown.scale.setScalar(cr); crown.position.y = GY + H + cr * 0.55; tip.position.y = GY + H + cr * 1.55; band.scale.set(R + 0.03, R + 0.03, 1); band.position.set(X, GY + H * 0.45, 0);
      disc.scale.set(rr, 1, rr); bark.scale.set(rr, rr, 1); rings.forEach((r, i) => { r.visible = i < a - 1; r.scale.set(0.22 * (i + 1), 0.22 * (i + 1), 1); });
      lbT.anchor.set(X + 1.9, GY + H + cr * 1.55 + 0.1, 0); lbB.anchor.set(X - 2.1, GY + H * 0.45, 0); lbC.el.textContent = 'Lát cắt ngang thân: ' + a + ' vòng gỗ';
    } };
  },
});

/* ---------- Vòng đời của sinh vật ---------- */
Lab.register({
  id: 'vong-doi', subject: 'khtn', group: 'KHTN 7 · Sinh trưởng và phát triển ở sinh vật', icon: '🦋', title: 'Vòng đời', desc: 'Các giai đoạn sinh trưởng, phát triển trong vòng đời của cây đậu, bướm và ếch',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 1, s: 0, show: false }, G = new T.Group(), XS = [-6.3, -2.1, 2.1, 6.3], Y = 4.6; root.add(G);
    const leafy = (g, hgt, n) => { stick(g, V(0, -0.9, 0), V(0, -0.9 + hgt, 0), 0.06, STEM()); for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, l = ball(1, GRN(), s * 0.42, -0.9 + hgt * (0.45 + 0.5 * i / Math.max(n - 1, 1)), 0, 0.42, 0.07, 0.24); l.rotation.z = s * 0.4; g.add(l); } };
    const legs = (g, col, y, sc) => [[0.4, 0.3], [-0.4, 0.3], [0.45, -0.35], [-0.45, -0.35]].forEach(p => g.add(ball(0.16 * sc, M(col, 0.6), p[0] * sc, y, p[1] * sc + 0.2, 1.6, 0.6, 0.8)));
    const ORG = [
      { n: 'Cây đậu', st: ['Hạt', 'Cây mầm', 'Cây trưởng thành', 'Ra hoa, kết quả'], mk: [g => g.add(ball(0.45, M(0xc9b27a, 0.7), 0, -0.2, 0, 1.3, 0.9, 0.9)), g => leafy(g, 0.9, 2), g => leafy(g, 1.9, 5), g => { leafy(g, 2.0, 5); g.add(ball(0.16, M(0xf7a8d0, 0.5), 0.3, 1.0, 0.2), ball(0.16, M(0xf7a8d0, 0.5), -0.35, 0.6, 0.2), ball(0.12, M(0x8fd06a, 0.6), 0.5, 0.2, 0.2, 0.9, 3.2, 0.9), ball(0.12, M(0x8fd06a, 0.6), -0.55, -0.1, 0.2, 0.9, 3.2, 0.9)); }],
        c: 'Vòng đời cây có hoa: <b>hạt → hạt nảy mầm → cây mầm → cây con → cây trưởng thành → ra hoa, tạo quả và hạt</b>, rồi hạt lại bắt đầu một vòng đời mới. Sinh trưởng (lớn lên) và phát triển (ra rễ, lá, hoa, quả) đan xen nhau.' },
      { n: 'Bướm', st: ['Trứng', 'Sâu bướm (ấu trùng)', 'Nhộng', 'Bướm trưởng thành'], mk: [g => { g.add(ball(1, GRN(), 0, -0.3, 0, 1.1, 0.08, 0.6)); for (let i = 0; i < 6; i++) g.add(ball(0.11, M(0xfff3c4, 0.5), -0.4 + (i % 3) * 0.35, -0.16, -0.12 + Math.floor(i / 3) * 0.3)); }, g => { for (let i = 0; i < 7; i++) g.add(ball(0.2, M(i ? 0x7fc04a : 0x3a5a2a, 0.6), -0.75 + i * 0.26, -0.2 + Math.sin(i * 1.1) * 0.1, 0)); }, g => { stick(g, V(-0.9, 0.9, 0), V(0.9, 0.9, 0), 0.06, BRN()); g.add(ball(0.32, M(0x9a7a4a, 0.6), 0, 0.2, 0, 0.8, 2.0, 0.8)); }, g => { g.add(ball(0.13, M(0x2a2f3a, 0.6), 0, 0, 0, 1, 3.6, 1)); [[0.55, 0.3, 0.7, 0.6], [-0.55, 0.3, 0.7, 0.6], [0.45, -0.35, 0.5, 0.45], [-0.45, -0.35, 0.5, 0.45]].forEach(w => g.add(ball(1, M(0xff9a3a, 0.5), w[0], w[1], 0, w[2], w[3], 0.04))); }],
        c: 'Bướm phát triển qua <b>biến thái hoàn toàn</b>: trứng → sâu bướm → nhộng → bướm. Con non (sâu) có hình dạng, cấu tạo và thức ăn <b>khác hẳn</b> con trưởng thành. Sâu ăn lá phá hoại mùa màng, bướm hút mật và giúp thụ phấn; muốn bảo vệ cây trồng nên diệt ở giai đoạn sâu non hoặc trứng.' },
      { n: 'Ếch', st: ['Trứng', 'Nòng nọc', 'Ếch con', 'Ếch trưởng thành'], mk: [g => { for (let i = 0; i < 9; i++) { const x = -0.45 + (i % 3) * 0.45, y = -0.3 + Math.floor(i / 3) * 0.4; g.add(ball(0.22, tm(0xdfefff, 0.5), x, y, 0), ball(0.08, M(0x20242c, 0.5), x, y, 0)); } }, g => { g.add(ball(0.42, M(0x3a3f4a, 0.6), -0.3, 0, 0, 1.2, 0.9, 0.9)); const t = new T.Mesh(new T.ConeGeometry(0.2, 1.2, 10), M(0x3a3f4a, 0.6)); t.rotation.z = -Math.PI / 2; t.position.set(0.75, 0, 0); t.scale.z = 0.4; g.add(t); }, g => { g.add(ball(0.45, M(0x6a9a4a, 0.6), -0.1, 0, 0, 1.2, 0.8, 0.9)); const t = new T.Mesh(new T.ConeGeometry(0.14, 0.6, 10), M(0x6a9a4a, 0.6)); t.rotation.z = -Math.PI / 2; t.position.set(0.7, 0, 0); g.add(t); legs(g, 0x6a9a4a, -0.3, 0.9); }, g => { g.add(ball(0.6, M(0x4a9a3a, 0.6), 0, 0, 0, 1.2, 0.75, 0.95), ball(0.13, M(0xf5f0e0, 0.4), -0.5, 0.38, 0.25), ball(0.13, M(0xf5f0e0, 0.4), -0.5, 0.38, -0.25)); legs(g, 0x4a9a3a, -0.38, 1.4); }],
        c: 'Ếch phát triển qua <b>biến thái</b>: trứng (dưới nước) → nòng nọc (có đuôi, thở bằng mang, sống dưới nước) → ếch con (mọc chân, đuôi tiêu dần) → ếch trưởng thành (thở bằng phổi và da, sống trên cạn lẫn dưới nước). Hiểu vòng đời giúp chăn nuôi hiệu quả và tiêu diệt sinh vật gây hại đúng giai đoạn, ví dụ diệt bọ gậy (ấu trùng muỗi) trong nước.' }];
    const lbS = ctx.label('', V(), 'red'); lbS.pri = 4; let items = [];
    function scene() { Lab.clearGroup(G); const o = ORG[S.k], am = M(0xb8c0d8, 0.6); items = o.mk.map((f, i) => { const g = new T.Group(); g.position.set(XS[i], Y, 0); f(g); G.add(g); const t = Lab.textSprite(String(i + 1), { size: 0.5, color: '#ffd84a' }); t.position.set(XS[i] - 1.2, Y + 1.5, 0); G.add(t); if (i < 3) { stick(G, V(XS[i] + 1.3, Y, 0), V(XS[i + 1] - 1.5, Y, 0), 0.035, am); cone(G, V(XS[i + 1] - 1.4, Y, 0), V(1, 0, 0), 0.13, 0.36, am); } return g; });
      const arc = []; for (let i = 0; i <= 20; i++) { const u = i / 20; arc.push(V(lerp(XS[3], XS[0], u), Y + 1.9 + Math.sin(Math.PI * u) * 0.9, -0.6)); } G.add(Lab.tube(arc, 0.03, am, 40)); cone(G, arc[20], V(-0.3, -1, 0), 0.13, 0.36, am); }
    function paint() {
      const o = ORG[S.k];
      lead(hud, paint, S, ORG.map((x, i) => [x.n, () => { S.k = i; S.s = 0; S.show = false; scene(); }, S.k === i ? 'on' : '']), 'Vòng đời của ' + o.n.toLowerCase() + ' · giai đoạn ' + (S.s + 1) + ': ' + o.st[S.s],
        `Bốn hình là bốn giai đoạn nối tiếp nhau trong vòng đời. <b>Dự đoán trước khi bấm: sau giai đoạn "${o.st[S.s]}" là gì? Hình dạng ở mỗi giai đoạn giống hay khác nhau? Con người vận dụng hiểu biết này thế nào?</b>`, o.c, [['▶ Giai đoạn tiếp theo', () => S.s = (S.s + 1) % 4, 'pri']]);
    }
    ctx.view([0, 5.4, 21], [0, 3.7, 0], { min: 6, max: 60 });
    ui.title(P, 'Vòng đời của sinh vật', 'KHTN 7 · Sinh trưởng và phát triển ở sinh vật');
    ui.p(P, '<b>Sinh trưởng</b> là sự tăng về kích thước và khối lượng cơ thể; <b>phát triển</b> gồm sinh trưởng, phân hóa tế bào, phát sinh hình thái cơ quan và cơ thể. Vòng đời gồm các giai đoạn nối tiếp từ khi sinh ra đến khi sinh sản.');
    ui.note(P, 'Hình các giai đoạn vẽ đơn giản và không cùng tỉ lệ.');
    Lab.details(P, ANS, 'Cây đậu: hạt → cây mầm → cây trưởng thành → ra hoa, kết quả.<br>Bướm: trứng → sâu → nhộng → bướm (biến thái hoàn toàn). Muỗi: trứng → bọ gậy → cung quăng → muỗi.<br>Ếch: trứng → nòng nọc → ếch con → ếch trưởng thành.');
    scene(); paint();
    return { hudOnly: true, update(dt, time) {
      items.forEach((g, i) => { const on = i === S.s; g.scale.setScalar(lerp(g.scale.x, on ? 1.35 : 0.85, Math.min(dt * 6, 1))); g.position.y = Y + (on ? Math.sin(time * 2.5) * 0.08 : 0); });
      lbS.anchor.set(XS[S.s], Y - 2.0, 0); lbS.el.textContent = ORG[S.k].st[S.s];
    } };
  },
});

/* ---------- Sinh sản vô tính ---------- */
Lab.register({
  id: 'sinh-san-vo-tinh', subject: 'khtn', group: 'KHTN 7 · Sinh sản vô tính ở sinh vật', icon: '🌿', title: 'Sinh sản vô tính', desc: 'Giâm cành, chiết cành ở thực vật; nảy chồi, phân mảnh ở động vật: cơ thể mới sinh ra từ một phần của cơ thể mẹ',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, go: false, show: false }, A = { p: 0 }, G = new T.Group(), GY = 2.6; root.add(G);
    let upd = () => {}; const lbR = ctx.label('', V(0, 7.6, 0), 'red'); lbR.pri = 4;
    const soil = (x, w) => G.add(Lab.box(w, 1.2, 3, tm(0x8a6a4a, 0.5), x, GY - 0.6, 0, 0.1));
    const BUILD = [
      () => { soil(0, 9); const c = new T.Group(); c.position.set(0, GY - 0.7, 0); c.rotation.z = -0.35; c.add(Lab.cyl(0.13, 3.0, BRN(), 0, 1.5, 0, 10)); G.add(c);
        const rts = [-0.5, 0, 0.5].map(a => { const r = new T.Group(); r.rotation.z = Math.PI + a; r.add(Lab.cyl(0.035, 0.9, M(0xf0e6c8, 0.6), 0, 0.45, 0, 6)); c.add(r); return r; }), sh = [1.5, 2.2, 2.9].map((y, i) => { const g = new T.Group(); g.position.set(0, y, 0); g.rotation.z = (i % 2 ? -1 : 1) * 0.7 + 0.35; g.add(Lab.cyl(0.04, 0.9, STEM(), 0, 0.45, 0, 6), ball(1, GRN(), 0.2, 0.95, 0, 0.4, 0.07, 0.22)); c.add(g); return g; });
        upd = p => { rts.forEach(r => r.scale.setScalar(Math.max(0.001, smooth(clamp(p / 0.6))))); sh.forEach(g => g.scale.setScalar(Math.max(0.001, smooth(clamp((p - 0.3) / 0.7))))); }; },
      () => { soil(0, 12); G.add(Lab.cyl(0.3, 3.6, BRN(), -4, GY + 1.8, 0, 14), ball(1.3, tm(0x3fa05a, 0.85), -4, GY + 4.0, 0)); stick(G, V(-4, GY + 2.6, 0), V(-1.2, GY + 3.3, 0), 0.12, BRN());
        const part = new T.Group(); part.add(Lab.cyl(0.12, 2.6, BRN(), 0, 1.3, 0, 10), ball(0.55, M(0x6a4a2a, 0.9), 0, 0.35, 0, 1, 1.25, 1), ball(1, GRN(), 0.5, 2.3, 0, 0.6, 0.08, 0.3), ball(1, GRN(), -0.5, 1.9, 0, 0.6, 0.08, 0.3), ball(1, GRN(), 0.1, 2.75, 0, 0.5, 0.08, 0.3)); G.add(part);
        const rts = [-0.6, -0.2, 0.2, 0.6].map(a => { const r = new T.Group(); r.position.y = 0.3; r.rotation.z = Math.PI + a; r.add(Lab.cyl(0.03, 0.75, M(0xf0e6c8, 0.6), 0, 0.38, 0, 6)); part.add(r); return r; });
        upd = p => { const a = smooth(clamp(p / 0.5)), b = smooth(clamp((p - 0.55) / 0.45)); rts.forEach(r => r.scale.setScalar(Math.max(0.001, a))); part.position.set(lerp(-1.4, 2.6, b), lerp(GY + 3.25, GY - 0.5, b), 0); part.rotation.z = lerp(-1.33, 0, b); }; },
      () => { G.add(Lab.box(14, 0.3, 4, M(0x3a6a8a, 0.8), 0, GY - 0.75, 0, 0.05)); const hydra = sc => { const g = new T.Group(); g.add(Lab.cyl(0.3, 2.6, M(0x8fd0a0, 0.6), 0, 1.3, 0, 14)); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, t = Lab.cyl(0.04, 1.1, M(0x8fd0a0, 0.6), 0, 0.55, 0, 6), h2 = new T.Group(); h2.position.y = 2.6; h2.rotation.set(Math.sin(a) * 0.8, 0, Math.cos(a) * 0.8); h2.add(t); g.add(h2); } g.scale.setScalar(sc); return g; }, mom = hydra(1), bud = hydra(1); mom.position.set(-1.5, GY - 0.6, 0); G.add(mom, bud);
        upd = p => { const a = smooth(clamp(p / 0.65)), b = smooth(clamp((p - 0.7) / 0.3)); bud.scale.setScalar(Math.max(0.001, a * 0.55)); bud.position.set(lerp(-1.2, 2.6, b), lerp(GY + 0.7, GY - 0.6, b), 0); bud.rotation.z = lerp(-1.0, 0, b); }; },
      () => { G.add(Lab.box(14, 0.3, 5, M(0x3a6a8a, 0.8), 0, GY - 0.4, 0, 0.05)); const half = s => { const g = new T.Group(), body = ball(1, M(0x9a6a4a, 0.6), 0, 0, 0, 1.6, 0.22, 0.6); g.add(body); g.body = body; g.s = s; g.rotation.x = 0.9; G.add(g); return g; }, a = half(-1), b = half(1); const eyeL = ball(0.07, M(0x111111, 0.5), -1.2, 0.2, 0.15), eyeR = ball(0.07, M(0x111111, 0.5), -1.2, 0.2, -0.15); a.add(eyeL, eyeR); const e2 = [ball(0.07, M(0x111111, 0.5), -1.2, 0.2, 0.15), ball(0.07, M(0x111111, 0.5), -1.2, 0.2, -0.15)]; b.add(e2[0], e2[1]);
        upd = p => { const cut = smooth(clamp(p / 0.2)), grow = smooth(clamp((p - 0.25) / 0.75)); [a, b].forEach(g => { const len = lerp(0.8, 1.6, grow); g.body.scale.x = len; g.position.set(g.s * lerp(0.8, 2.6, Math.max(cut * 0.25, grow)), GY + 0.9, 0); }); e2.forEach(e => e.scale.setScalar(Math.max(0.001, grow))); [eyeL, eyeR].concat(e2).forEach(e => e.position.x = -lerp(0.55, 1.2, grow)); }; }];
    const INFO = [['Giâm cành', 'Cắt một đoạn cành bánh tẻ của cây sắn (mì), mía, rau ngót, hoa hồng… rồi cắm xuống đất ẩm. <b>Dự đoán: đoạn cành có sống và lớn thành cây mới được không? Rễ và chồi mọc ra từ đâu?</b>', 'Từ đoạn cành, <b>rễ mọc ra ở phần cắm trong đất</b>, <b>chồi mọc ra từ các mắt</b> và lớn thành cây mới: đó là <b>giâm cành</b>, một hình thức nhân giống vô tính dựa trên sinh sản sinh dưỡng.', 'Cành giâm đã ra rễ và chồi: thành cây mới'],
      ['Chiết cành', 'Trên cây mẹ, bóc một khoanh vỏ ở cành khỏe rồi bó đất ẩm quanh chỗ đó. <b>Dự đoán: sau vài tuần trong bầu đất có gì? Khi nào thì cắt cành đem trồng?</b>', 'Chỗ bóc vỏ <b>mọc rễ ngay trên cây mẹ</b>; khi rễ đã nhiều, ta cắt rời cành đem trồng thành cây mới: đó là <b>chiết cành</b>. Cây chiết nhanh cho quả và giữ nguyên đặc tính của cây mẹ (cam, bưởi, vải, nhãn…).', 'Cành chiết được cắt rời và trồng thành cây mới'],
      ['Nảy chồi', 'Thủy tức là động vật nhỏ sống trong nước ngọt. Trên thân thủy tức mẹ xuất hiện một u nhỏ. <b>Dự đoán: u nhỏ đó sẽ phát triển thế nào?</b>', 'U nhỏ lớn dần thành <b>chồi</b>, mọc tua miệng, rồi <b>tách khỏi cơ thể mẹ</b> thành một cá thể mới: đó là sinh sản bằng <b>nảy chồi</b> (thủy tức, san hô; nấm men cũng nảy chồi).', 'Chồi tách ra thành thủy tức con'],
      ['Phân mảnh', 'Một con giun dẹp (hoặc sao biển) bị đứt làm hai mảnh. <b>Dự đoán: mỗi mảnh sẽ ra sao?</b>', 'Mỗi mảnh <b>tái sinh phần còn thiếu</b> và lớn thành một cơ thể hoàn chỉnh: đó là sinh sản bằng <b>phân mảnh</b> (giun dẹp, sao biển, bọt biển).', 'Hai mảnh thành hai cơ thể hoàn chỉnh']];
    function scene() { Lab.clearGroup(G); BUILD[S.k](); }
    function paint() {
      const I = INFO[S.k];
      lead(hud, paint, S, INFO.map((x, i) => [x[0], () => { S.k = i; S.go = false; A.p = 0; S.show = false; scene(); }, S.k === i ? 'on' : '']), I[0], I[1],
        I[2] + ' <b>Sinh sản vô tính</b> là hình thức sinh sản không có sự kết hợp giữa giao tử đực và giao tử cái; cơ thể con sinh ra từ một phần cơ thể mẹ nên <b>giống hệt mẹ</b>. Con người ứng dụng trong giâm, chiết, ghép cành và nuôi cấy mô để nhân nhanh giống cây tốt.', [[S.go ? '↺ Làm lại' : '▶ Theo dõi theo thời gian', () => S.go = !S.go, 'pri']]);
    }
    ctx.view([0, 5.2, 23], [0, 3.3, 0], { min: 6, max: 60 });
    ui.title(P, 'Sinh sản vô tính ở sinh vật', 'KHTN 7 · Sinh sản vô tính ở sinh vật');
    ui.p(P, 'Bốn ví dụ: <b>giâm cành</b>, <b>chiết cành</b> (thực vật), <b>nảy chồi</b>, <b>phân mảnh</b> (động vật). Trong tự nhiên, cây còn sinh sản sinh dưỡng bằng rễ (khoai lang), thân (rau má, gừng, khoai tây), lá (lá bỏng).');
    ui.note(P, 'Hình vẽ đơn giản hóa và tua nhanh thời gian.');
    Lab.details(P, ANS, 'Đặc điểm chung: chỉ cần một cá thể mẹ; con giống nhau và giống mẹ; sinh sản nhanh trong điều kiện thuận lợi.<br>Ghép cây: dùng mắt ghép/cành ghép của cây này gắn lên gốc ghép của cây khác. Nuôi cấy mô: từ một mẩu mô tạo ra rất nhiều cây con sạch bệnh.');
    scene(); paint();
    return { hudOnly: true, update(dt) { A.p = clamp(A.p + (S.go ? dt / 5 : -dt * 2)); upd(A.p); lbR.el.textContent = A.p < 0.03 ? 'Lúc ban đầu' : A.p < 0.98 ? 'Thời gian đang trôi…' : INFO[S.k][3]; } };
  },
});

/* ---------- Sinh sản hữu tính ở thực vật có hoa ---------- */
Lab.register({
  id: 'thu-phan-thu-tinh', subject: 'khtn', group: 'KHTN 7 · Sinh sản hữu tính ở sinh vật', icon: '🌸', title: 'Thụ phấn, thụ tinh', desc: 'Cấu tạo hoa lưỡng tính; hạt phấn rơi lên đầu nhụy, ống phấn đưa giao tử đực tới noãn, hợp tử thành phôi, bầu nhụy thành quả',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { s: 0, show: false }, A = { p: 1 }, BY = 2.5, OV = V(0, BY + 0.95, 0);
    const om = tm(0x7fc06a, 0.5), ovary = ball(1, om, OV.x, OV.y, 0, 0.8, 0.95, 0.7), um = new T.MeshStandardMaterial({ color: 0xf5f0e0, roughness: 0.6 }), ovule = ball(0.33, um, 0, OV.y - 0.05, 0), egg = ball(0.1, M(0xff7aa8, 0.5), 0, OV.y + 0.05, 0.32);
    const style = Lab.cyl(0.09, 2.2, M(0x9fd08a, 0.6), 0, BY + 2.9, 0, 10), stigma = ball(0.24, M(0xc8e08a, 0.6), 0, BY + 4.1, 0, 1.3, 0.7, 1), fl = new T.Group(), AN = V(1.9, BY + 3.5, 0);
    [1, -1].forEach(s => { stick(fl, V(s * 0.5, BY + 0.3, 0), V(s * 1.9, BY + 3.3, 0), 0.04, M(0xe8e0b0, 0.6)); fl.add(ball(0.2, M(0xf2c83a, 0.5), s * 1.9, BY + 3.5, 0, 1, 1.7, 1)); const pt = ball(1, tm(0xf7a8d0, 0.8), s * 3.0, BY + 2.6, -0.3, 0.55, 2.3, 1.3); pt.rotation.z = -s * 0.75; fl.add(pt); });
    root.add(ovary, ovule, egg, style, stigma, fl, Lab.cyl(0.14, 1.2, STEM(), 0, BY - 0.6, 0, 10), ball(0.5, STEM(), 0, BY + 0.05, 0, 1.6, 0.5, 1.2));
    const pollen = ball(0.11, new T.MeshBasicMaterial({ color: 0xffd84a }), 0, 0, 0.2), tube = Lab.cyl(0.05, 2.75, new T.MeshBasicMaterial({ color: 0xff9a2a }), 0.0, 0, 0.26, 6), sperm = ball(0.07, new T.MeshBasicMaterial({ color: 0x3f6fe0 }), 0, 0, 0.3); root.add(pollen, tube, sperm);
    const L = [ctx.label('Nhị (bao phấn chứa hạt phấn)', V(3.4, BY + 4.2, 0)), ctx.label('Đầu nhụy', V(-1.3, BY + 4.5, 0)), ctx.label('Vòi nhụy', V(-1.2, BY + 2.9, 0)), ctx.label('Bầu nhụy chứa noãn', V(-2.3, BY + 1.0, 0)), ctx.label('Cánh hoa', V(4.6, BY + 2.4, 0))], lbR = ctx.label('', V(0, 7.7, 0), 'red'); lbR.pri = 4;
    const ST = [['Cấu tạo hoa lưỡng tính', 'Hoa lưỡng tính có cả nhị và nhụy trên cùng một hoa. <b>Dự đoán: bộ phận nào tạo ra giao tử đực, bộ phận nào chứa giao tử cái? Hạt sẽ hình thành ở đâu?</b>', '<b>Nhị</b> là cơ quan sinh sản đực: bao phấn chứa hạt phấn mang giao tử đực. <b>Nhụy</b> là cơ quan sinh sản cái: đầu nhụy, vòi nhụy, bầu nhụy chứa noãn mang giao tử cái (trứng). Hoa chỉ có nhị hoặc chỉ có nhụy gọi là hoa đơn tính (bầu, bí, dưa chuột, ngô).'],
      ['Thụ phấn', 'Hạt phấn (chấm vàng) rời bao phấn. <b>Dự đoán: hạt phấn phải rơi vào đâu thì mới sinh sản được? Nhờ đâu hạt phấn đi tới đó?</b>', '<b>Thụ phấn</b> là hiện tượng hạt phấn tiếp xúc với <b>đầu nhụy</b>. Hạt phấn có thể rơi lên đầu nhụy của chính hoa đó (tự thụ phấn) hoặc được gió, côn trùng, con người mang sang hoa khác (thụ phấn chéo, giao phấn).'],
      ['Hạt phấn nảy mầm', 'Hạt phấn đã nằm trên đầu nhụy, nhưng noãn lại ở tận trong bầu nhụy. <b>Dự đoán: giao tử đực trong hạt phấn đến được noãn bằng cách nào?</b>', 'Hạt phấn nảy mầm thành <b>ống phấn</b> mọc xuyên qua vòi nhụy xuống bầu nhụy, mang theo <b>giao tử đực</b> (chấm xanh) tới noãn.'],
      ['Thụ tinh', 'Ống phấn đã chạm tới noãn. <b>Dự đoán: giao tử đực gặp giao tử cái thì tạo thành gì?</b>', '<b>Thụ tinh</b> là sự kết hợp giữa giao tử đực và giao tử cái tạo thành <b>hợp tử</b>. Hợp tử phân chia và phát triển thành <b>phôi</b>. Vì có sự kết hợp vật chất di truyền của bố và mẹ nên con sinh ra vừa giống bố mẹ, vừa có đặc điểm mới.'],
      ['Tạo quả và hạt', 'Sau thụ tinh, cánh hoa và nhị héo dần rồi rụng. <b>Dự đoán: bộ phận nào của hoa lớn lên thành quả, bộ phận nào thành hạt?</b>', '<b>Noãn</b> đã thụ tinh phát triển thành <b>hạt</b> chứa phôi; <b>bầu nhụy</b> lớn lên thành <b>quả</b> chứa hạt và bảo vệ hạt. Hạt gặp điều kiện thuận lợi sẽ nảy mầm thành cây con. Con người điều khiển sinh sản bằng thụ phấn nhân tạo, nuôi ong trong vườn, dùng chất kích thích ra hoa, tạo quả không hạt.']];
    function paint() {
      const I = ST[S.s];
      lead(hud, paint, S, ST.map((x, i) => [(i + 1) + '. ' + x[0], () => { S.s = i; A.p = i ? 0 : 1; S.show = false; }, S.s === i ? 'on' : '']), 'Bước ' + (S.s + 1) + ' · ' + I[0], I[1], I[2], [S.s < 4 ? ['▶ Bước tiếp theo', () => { S.s++; A.p = 0; S.show = false; }, 'pri'] : ['↺ Xem lại từ đầu', () => { S.s = 0; A.p = 1; S.show = false; }, 'pri']]);
    }
    ctx.view([0, 5.4, 21], [0, 3.6, 0], { min: 5, max: 60 });
    ui.title(P, 'Sinh sản hữu tính ở thực vật có hoa', 'KHTN 7 · Sinh sản hữu tính ở sinh vật');
    ui.p(P, '<b>Sinh sản hữu tính</b> là hình thức sinh sản có sự kết hợp giữa giao tử đực và giao tử cái tạo thành hợp tử, hợp tử phát triển thành cơ thể mới. Ở thực vật có hoa gồm: tạo giao tử → thụ phấn → thụ tinh → hình thành quả và hạt.');
    ui.note(P, 'Hoa được vẽ cắt dọc và đơn giản hóa: một nhụy, hai nhị, hai cánh hoa, một noãn.');
    Lab.details(P, ANS, 'Thụ phấn: hạt phấn → đầu nhụy. Thụ tinh: giao tử đực + giao tử cái → hợp tử. Hợp tử → phôi; noãn → hạt; bầu nhụy → quả.<br>Ở động vật: giao tử đực là tinh trùng, giao tử cái là trứng; thụ tinh tạo hợp tử → phôi → cơ thể mới; có loài đẻ trứng (cá, ếch, chim), có loài đẻ con (thú).');
    paint();
    return { hudOnly: true, update(dt) {
      A.p = clamp(A.p + dt / 2.6); const p = smooth(A.p), s = S.s, done = k => s > k ? 1 : s === k ? p : 0, top = V(0.05, BY + 4.33, 0.2);
      const a = done(1); pollen.visible = s >= 1 && s < 4; pollen.position.lerpVectors(AN, top, a); pollen.position.y += Math.sin(a * Math.PI) * 1.1; pollen.position.z = 0.2;
      const b = done(2); tube.visible = s >= 2 && s < 4; tube.scale.y = Math.max(0.001, b); tube.position.y = BY + 4.2 - 2.75 * b / 2;
      const c = done(3); sperm.visible = s >= 2 && s < 4 && c < 0.95; sperm.position.set(0, lerp(BY + 4.2, BY + 1.5, b) - c * 0.45, 0.3);
      egg.visible = s < 4; egg.scale.setScalar(1 + c * 0.8); egg.material.color.set(c > 0.95 ? 0xb04ad0 : 0xff7aa8);
      const d = done(4); fl.scale.setScalar(Math.max(0.001, 1 - d)); fl.position.y = (BY + 0.3) * d; style.visible = stigma.visible = d < 0.5; om.opacity = lerp(0.5, 0.82, d);
      ovary.scale.set(0.8 * (1 + d * 1.3), 0.95 * (1 + d * 1.1), 0.7 * (1 + d * 1.3)); ovary.position.y = OV.y + d * 0.9; om.color.setRGB(lerp(0.5, 0.95, d), lerp(0.75, 0.45, d), lerp(0.42, 0.2, d)); ovule.position.y = OV.y - 0.05 + d * 0.9; ovule.scale.setScalar(1 + d * 0.5); um.color.setRGB(lerp(0.96, 0.5, d), lerp(0.94, 0.32, d), lerp(0.88, 0.16, d));
      L.forEach(l => l.on = s === 0); lbR.el.textContent = ['Hoa lưỡng tính cắt dọc', a < 1 ? 'Hạt phấn đang bay…' : 'Hạt phấn đã tới đầu nhụy', b < 1 ? 'Ống phấn đang mọc dài…' : 'Ống phấn tới noãn', c < 1 ? 'Giao tử đực gặp giao tử cái…' : 'Hợp tử hình thành', d < 1 ? 'Bầu nhụy đang lớn…' : 'Quả chứa hạt'][s];
    } };
  },
});
})();
