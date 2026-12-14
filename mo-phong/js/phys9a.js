/* KHTN 9 – Lí (1): cơ năng, công và công suất, khúc xạ, phản xạ toàn phần, tán sắc và màu sắc, thấu kính, kính lúp */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte, h = Lab.h;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', UP = V(0, 1, 0), D2R = Math.PI / 180, fm = (x, n = 1) => x.toFixed(n).replace('.', ','), nf = x => Math.round(x).toLocaleString('vi-VN');
/* ---- bộ hàm dùng chung cho các file lớp 9 ---- */
const tm = (col, op) => new T.MeshStandardMaterial({ color: col, roughness: 0.5, transparent: true, opacity: op, depthWrite: false });
const stick = (g, a, b, r, mat) => { const d = b.clone().sub(a), m = new T.Mesh(new T.CylinderGeometry(r, r, Math.max(d.length(), 0.001), 8), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); g.add(m); return m; };
const cone = (g, p, dir, r, hgt, mat) => { const m = new T.Mesh(new T.ConeGeometry(r, hgt, 12), mat); m.position.copy(p); m.quaternion.setFromUnitVectors(UP, dir.clone().normalize()); g.add(m); return m; };
const ray = (g, a, b, mat, r = 0.04, at = 0.55) => { stick(g, a, b, r, mat); if (at) cone(g, a.clone().lerp(b, at), b.clone().sub(a), r * 3.2, r * 9, mat); };
const dash = (g, a, b, r, mat) => { const n = Math.max(2, Math.round(a.distanceTo(b) / 0.2)); for (let i = 0; i < n; i += 2) stick(g, a.clone().lerp(b, i / n), a.clone().lerp(b, (i + 1) / n), r, mat); };
const tabs = (S, names, fn) => names.map((n, k) => [n, () => { if (S.tab !== k) { S.tab = k; S.show = false; fn && fn(); } }, k === S.tab ? 'on' : '']);
const ball = (r, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => { const m = new T.Mesh(new T.SphereGeometry(r, 20, 14), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); return m; };
const poly = pts => { const c = new T.CurvePath(); for (let i = 0; i < pts.length - 1; i++) c.add(new T.LineCurve3(pts[i], pts[i + 1])); return c; };
const stream = (g, pts, n, col, r = 0.1) => { const c = Array.isArray(pts) ? new T.CatmullRomCurve3(pts) : pts, ms = Array.from({ length: n }, (_, i) => { const m = new T.Mesh(new T.SphereGeometry(r, 10, 8), new T.MeshBasicMaterial({ color: col })); m.u = i / n; g.add(m); return m; }); return { ms, step(d, on = true) { ms.forEach(m => { m.u = ((m.u + d) % 1 + 1) % 1; m.visible = on; if (on) m.position.copy(c.getPoint(m.u)); }); } }; };
const basic = col => new T.MeshBasicMaterial({ color: col });
Lab.k = { tm, stick, cone, ray, dash, tabs, ball, poly, stream, basic, fm, nf, ANS, D2R };

/* ---------- Động năng, thế năng, cơ năng ---------- */
Lab.register({
  id: 'co-nang', subject: 'khtn', group: 'KHTN 9 · Động năng, thế năng, cơ năng', icon: '🎢', title: 'Cơ năng', desc: 'Viên bi lăn trên máng cong: thế năng chuyển thành động năng và ngược lại; có ma sát thì cơ năng giảm dần',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { hh: 3, m: 2, fr: false, go: false, show: false }, A = { t: 0 }, CX = -2.8, B = 2.3, K = 0.25;
    root.add(Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, B - 0.25, 0, 0.04));
    [-0.35, 0.35].forEach(z => { const pts = []; for (let i = 0; i <= 40; i++) { const x = -4.3 + 8.6 * i / 40; pts.push(V(CX + x, B + K * x * x, z)); } root.add(Lab.tube(pts, 0.06, Lab.mat.metal(0xcfd5dd, 0.4), 80)); });
    const bi = ball(0.32, Lab.mat.metal(0xd9413a, 0.3)); root.add(bi);
    const BAR = [['Wđ', 0xd9413a], ['Wt', 0x3f8fe0], ['Nhiệt', 0xd9a93a]].map((b, i) => { const m = Lab.box(0.9, 1, 0.9, M(b[1], 0.5), 4.4 + i * 1.4, B, 0, 0.04), l = ctx.label('', V()); root.add(m); return { m, l, n: b[0] }; });
    const lbV = ctx.label('', V(), 'red'); lbV.pri = 4;
    function paint() {
      const W = 10 * S.m * S.hh, v = Math.sqrt(20 * S.hh);
      lead(hud, paint, S, [['Không ma sát', () => { S.fr = false; A.t = 0; }, S.fr ? '' : 'on'], ['Có ma sát', () => { S.fr = true; A.t = 0; }, S.fr ? 'on' : '']], 'Viên bi lăn trên máng cong',
        `Giữ viên bi khối lượng <b>${S.m} kg</b> ở độ cao <b>${S.hh} m</b> rồi thả. Ba cột bên phải là động năng, thế năng và phần năng lượng đã chuyển thành nhiệt. <b>Dự đoán: ở đâu động năng lớn nhất, ở đâu thế năng lớn nhất? Viên bi lên được tới độ cao nào ở bên kia? Có ma sát thì khác gì?</b>`,
        `Thế năng trọng trường <b>Wt = P·h</b> = 10m·h; động năng <b>Wđ = ½·m·v²</b>; cơ năng <b>W = Wđ + Wt</b>. Ban đầu Wt = ${10 * S.m} × ${S.hh} = <b>${nf(W)} J</b>, Wđ = 0. Khi lăn xuống, thế năng chuyển dần thành động năng; ở điểm thấp nhất Wđ = ${nf(W)} J nên v = √(2·10·${S.hh}) ≈ <b>${fm(v)} m/s</b>. ` + (S.fr ? 'Có ma sát: một phần cơ năng chuyển thành <b>nhiệt</b> nên viên bi lên thấp dần rồi dừng; năng lượng toàn phần vẫn được bảo toàn.' : 'Không có ma sát: <b>cơ năng được bảo toàn</b>, viên bi lên đúng độ cao ban đầu ở bên kia.'),
        [[S.go ? '↺ Giữ lại ở vị trí đầu' : '▶ Thả viên bi', () => { S.go = !S.go; A.t = 0; }, 'pri']],
        h('div', {}, hS('Độ cao ban đầu h', 1, 4, 0.5, S.hh, v => { S.hh = v; A.t = 0; paint(); }, v => fm(v) + ' m'), hS('Khối lượng m', 1, 5, 1, S.m, v => { S.m = v; paint(); }, v => v + ' kg')));
    }
    ctx.view([0, 5.2, 23], [0, 3.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Động năng – Thế năng – Cơ năng', 'KHTN 9 · Động năng, thế năng, cơ năng');
    ui.p(P, '<b>Động năng</b> là năng lượng vật có do chuyển động. <b>Thế năng trọng trường</b> là năng lượng vật có do ở một độ cao so với mặt đất. Tổng của chúng là <b>cơ năng</b>.');
    ui.eq(P, 'Wđ = ½·m·v²    Wt = P·h    W = Wđ + Wt');
    ui.note(P, 'Lấy P = 10·m (N). Chọn mốc thế năng ở điểm thấp nhất của máng.');
    Lab.details(P, ANS, 'm = 2 kg, h = 3 m: W = 60 J, vận tốc ở đáy ≈ 7,7 m/s (không phụ thuộc khối lượng).<br>Ví dụ chuyển hóa: con lắc, xích đu, nước chảy từ đập thủy điện, quả bóng rơi.');
    paint();
    return { hudOnly: true, update(dt) {
      if (S.go) A.t += dt; const X0 = Math.sqrt(S.hh / K), amp = S.fr ? Math.exp(-0.13 * A.t) : 1, x = -X0 * amp * Math.cos(1.7 * A.t), y = K * x * x, W0 = 10 * S.m * S.hh, E = W0 * amp * amp, Wt = Math.min(10 * S.m * y, E), Wd = E - Wt, sc = 3.4 / W0;
      bi.position.set(CX + x, B + y + 0.36, 0); bi.rotation.z = -x * 3;
      [Wd, Wt, W0 - E].forEach((w, i) => { const b = BAR[i], hh = Math.max(w * sc, 0.01); b.m.scale.y = hh; b.m.position.y = B - 0.1 + hh / 2; b.m.visible = i < 2 || S.fr; b.l.on = b.m.visible; b.l.anchor.set(4.4 + i * 1.4, B + hh + 0.45, 0); b.l.el.textContent = b.n + ' = ' + nf(w) + ' J'; });
      lbV.anchor.set(CX + x, B + y + 1.2, 0); lbV.el.textContent = 'v = ' + fm(Math.sqrt(2 * Wd / S.m)) + ' m/s · h = ' + fm(y) + ' m';
    } };
  },
});

/* ---------- Công và công suất ---------- */
Lab.register({
  id: 'cong-cong-suat', subject: 'khtn', group: 'KHTN 9 · Công và công suất', icon: '🏗️', title: 'Công, công suất', desc: 'Hai máy nâng cùng một kiện hàng lên cùng độ cao trong thời gian khác nhau: công bằng nhau, công suất khác nhau',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { F: 500, t1: 4, t2: 8, go: false, show: false }, A = { t: 0 }, B = 2.1, H = 4;
    root.add(Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, B - 0.15, 0, 0.04));
    const rig = [-3.6, 3.6].map((x, i) => { root.add(Lab.box(0.25, 5.6, 0.25, M(0x8f98a8, 0.5), x - 1.3, B + 2.8, 0, 0.04), Lab.box(2.9, 0.25, 0.25, M(0x8f98a8, 0.5), x, B + 5.6, 0, 0.04), Lab.box(0.9, 0.5, 0.6, M(i ? 0x3f8fe0 : 0xd9413a, 0.5), x - 1.3, B + 5.9, 0, 0.08));
      const load = Lab.box(1.2, 1.0, 1.2, M(0xd9a93a, 0.6), x + 0.4, B, 0, 0.06), rope = Lab.cyl(0.03, 1, M(0xe8ecf5, 0.5), x + 0.4, B, 0, 6); root.add(load, rope); return { load, rope, x: x + 0.4, l: ctx.label('', V(x, 7.45, 0), i ? '' : 'red') }; });
    for (let k = 0; k <= 4; k++) { const s = Lab.textSprite(k + ' m', { size: 0.34 }); s.position.set(0, B + 0.5 + k, 0); root.add(s, Lab.box(0.5, 0.03, 0.03, M(0xe8ecf5, 0.6), 0, B + 0.5 + k - 0.3, 0, 0.01)); }
    function paint() {
      const Aj = S.F * H;
      lead(hud, paint, S, [200, 500, 1000].map(f => ['Kiện hàng ' + f + ' N', () => { S.F = f; A.t = 0; S.go = false; }, S.F === f ? 'on' : '']), 'Hai máy nâng cùng kéo hàng lên cao 4 m',
        `Mỗi máy kéo một kiện hàng nặng <b>${S.F} N</b> lên cao <b>4 m</b>. Máy 1 mất <b>${S.t1} s</b>, máy 2 mất <b>${S.t2} s</b>. <b>Dự đoán: máy nào thực hiện công lớn hơn? Máy nào "khỏe" hơn, và lấy gì để so sánh?</b>`,
        `<b>Công A = F·s</b> (lực nhân quãng đường dịch chuyển theo hướng của lực): cả hai máy đều thực hiện A = ${S.F} × 4 = <b>${nf(Aj)} J</b>. <b>Công suất 𝒫 = A / t</b> là tốc độ thực hiện công: máy 1: ${nf(Aj)} / ${S.t1} = <b>${nf(Aj / S.t1)} W</b>; máy 2: ${nf(Aj)} / ${S.t2} = <b>${nf(Aj / S.t2)} W</b>. Máy làm xong nhanh hơn có công suất lớn hơn. Đơn vị: công J, kJ, kWh (1 kWh = 3 600 000 J); công suất W, kW, mã lực (1 HP ≈ 746 W).`,
        [[S.go ? '↺ Hạ hàng xuống' : '▶ Cho hai máy chạy', () => { S.go = !S.go; A.t = 0; }, 'pri']],
        h('div', {}, hS('Thời gian của máy 1', 2, 10, 1, S.t1, v => { S.t1 = v; A.t = 0; paint(); }, v => v + ' s'), hS('Thời gian của máy 2', 2, 10, 1, S.t2, v => { S.t2 = v; A.t = 0; paint(); }, v => v + ' s')));
    }
    ctx.view([0, 5.4, 24], [0, 3.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Công và công suất', 'KHTN 9 · Công và công suất');
    ui.eq(P, 'A = F·s      𝒫 = A / t');
    ui.p(P, 'Lực chỉ sinh công khi làm vật dịch chuyển theo hướng của lực. Công suất cho biết công thực hiện được trong một đơn vị thời gian.');
    Lab.details(P, ANS, 'Kiện 500 N lên 4 m: A = 2 000 J. Trong 4 s → 500 W; trong 8 s → 250 W.<br>Xách cặp đứng yên hay đi ngang trên sàn: lực nâng không sinh công vì không có dịch chuyển theo hướng của lực.');
    paint();
    return { hudOnly: true, update(dt) {
      if (S.go) A.t += dt; rig.forEach((r, i) => { const t = i ? S.t2 : S.t1, p = clamp(A.t / t), y = B + 0.5 + H * p, top = B + 5.5; r.load.position.y = y; r.rope.scale.y = top - y - 0.5; r.rope.position.y = (top + y + 0.5) / 2;
        r.l.el.textContent = 'Máy ' + (i + 1) + ' · t = ' + fm(Math.min(A.t, t)) + ' s' + (p >= 1 ? ' · 𝒫 = ' + nf(S.F * H / t) + ' W' : ''); });
    } };
  },
});

/* ---------- Khúc xạ ánh sáng ---------- */
const MED = [['Nước', 1.33, 0x4aa8ff], ['Thủy tinh', 1.5, 0x9fe0d0], ['Kim cương', 2.42, 0xe8ecff]];
Lab.register({
  id: 'khuc-xa-anh-sang', subject: 'khtn', group: 'KHTN 9 · Khúc xạ ánh sáng', icon: '🥢', title: 'Khúc xạ ánh sáng', desc: 'Tia sáng bị gãy khúc khi đi từ không khí vào nước, thủy tinh; định luật khúc xạ và chiết suất n = sin i / sin r',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, i: 40, show: false }, A = { key: '' }, R = new T.Group(), Y = 4.5, mm = tm(0x4aa8ff, 0.4); root.add(R, Lab.box(20, 10, 0.1, M(0x10182f, 0.9), 0, 4.4, -1.2, 0.05), Lab.box(15, 3.2, 1.6, mm, 0, Y - 1.6, 0, 0.03));
    const li = ctx.label('', V()), lr = ctx.label('', V(), 'red'), lbN = ctx.label('', V(4.6, 7.2, 0), 'red'); lbN.pri = 4; ctx.label('Không khí', V(-6, Y + 0.6, 0));
    const rr = () => Math.asin(Math.sin(S.i * D2R) / MED[S.k][1]);
    function scene() { Lab.clearGroup(R); const a = S.i * D2R, r = rr(), I = V(0, Y, 0), L = 3.0; dash(R, V(0, Y - 2.9, 0), V(0, Y + 3.0, 0), 0.02, M(0xb8c0d8, 0.6));
      ray(R, I.clone().add(V(-Math.sin(a), Math.cos(a), 0).multiplyScalar(L)), I, basic(0xffd84a)); ray(R, I, I.clone().add(V(Math.sin(r), -Math.cos(r), 0).multiplyScalar(2.7)), basic(0xff7a5a)); stick(R, I, I.clone().add(V(Math.sin(a), Math.cos(a), 0).multiplyScalar(2.2)), 0.015, basic(0x8a7a3a)); dash(R, I, I.clone().add(V(Math.sin(a), -Math.cos(a), 0).multiplyScalar(2.7)), 0.012, M(0x8f98a8, 0.6));
      li.anchor.set(-Math.sin(a / 2) * 1.7, Y + Math.cos(a / 2) * 1.7, 0); lr.anchor.set(Math.sin(r / 2) * 1.9 + 0.5, Y - Math.cos(r / 2) * 1.5, 0); }
    function paint() {
      const m = MED[S.k], r = rr() / D2R;
      lead(hud, paint, S, MED.map((x, k) => [x[0], () => { S.k = k; S.show = false; }, S.k === k ? 'on' : '']), 'Chiếu tia sáng từ không khí vào ' + m[0].toLowerCase(),
        'Tia vàng là tia tới, đường đứt nét dọc là pháp tuyến, nét đứt mờ là hướng đi nếu tia sáng không bị lệch. <b>Dự đoán: vào môi trường mới tia sáng đi thẳng hay bị lệch, lệch về phía nào? Góc khúc xạ r lớn hơn hay nhỏ hơn góc tới i? Khi i = 0° thì sao?</b>',
        `Tia sáng bị <b>gãy khúc tại mặt phân cách</b>: đó là hiện tượng <b>khúc xạ ánh sáng</b>. Tia khúc xạ nằm trong mặt phẳng tới, ở bên kia pháp tuyến so với tia tới, và <b>sin i / sin r = n</b> không đổi (chiết suất của ${m[0].toLowerCase()} là ${fm(m[1], 2)}): sin ${S.i}° / sin ${fm(r)}° ≈ ${fm(m[1], 2)}. Đi từ không khí vào môi trường có chiết suất lớn hơn thì <b>r &lt; i</b>, tia lệch lại gần pháp tuyến. Chiết suất n = c / v: ánh sáng đi trong ${m[0].toLowerCase()} chậm hơn trong không khí ${fm(m[1], 2)} lần.` + (S.i === 0 ? ' Tia tới vuông góc mặt phân cách (i = 0°) thì truyền thẳng.' : ''), [],
        hS('Góc tới i', 0, 80, 5, S.i, v => { S.i = v; paint(); }, v => v + '°'));
    }
    ctx.view([0, 5.2, 22], [0, 3.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Khúc xạ ánh sáng', 'KHTN 9 · Khúc xạ ánh sáng');
    ui.eq(P, 'sin i / sin r = n      n = c / v');
    ui.p(P, 'Giải thích các hiện tượng: chiếc đũa như bị gãy ở mặt nước, đáy bể bơi trông nông hơn thực tế, viên sỏi dưới suối trông gần hơn.');
    ui.note(P, 'Một phần ánh sáng cũng phản xạ ở mặt phân cách (tia mờ).');
    Lab.details(P, ANS, 'Nước n ≈ 1,33: i = 40° → r ≈ 28,9°; i = 60° → r ≈ 40,6°. Thủy tinh n ≈ 1,5: i = 40° → r ≈ 25,4°. Kim cương n ≈ 2,42: i = 40° → r ≈ 15,4°.');
    paint();
    return { hudOnly: true, update() { const key = S.k + '|' + S.i; if (key !== A.key) { A.key = key; mm.color.set(MED[S.k][2]); scene(); } li.el.textContent = 'i = ' + S.i + '°'; lr.el.textContent = 'r = ' + fm(rr() / D2R) + '°'; lbN.el.textContent = 'n = ' + fm(MED[S.k][1], 2); } };
  },
});

/* ---------- Phản xạ toàn phần ---------- */
Lab.register({
  id: 'phan-xa-toan-phan', subject: 'khtn', group: 'KHTN 9 · Phản xạ toàn phần', icon: '💎', title: 'Phản xạ toàn phần', desc: 'Tia sáng đi từ nước, thủy tinh ra không khí: quá góc tới hạn thì toàn bộ ánh sáng phản xạ trở lại; ứng dụng cáp quang',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, k: 0, i: 30, show: false }, A = { key: '' }, R = new T.Group(), Y = 5.6, mm = tm(0x4aa8ff, 0.4), block = Lab.box(15, 3.8, 1.6, mm, 0, Y - 1.9, 0, 0.03); root.add(R, block, Lab.box(20, 10, 0.1, M(0x10182f, 0.9), 0, 4.4, -1.2, 0.05));
    const li = ctx.label('', V()), lbN = ctx.label('', V(0, 7.6, 0), 'red'); lbN.pri = 4; const gh = () => Math.asin(1 / MED[S.k][1]) / D2R;
    function scene() { Lab.clearGroup(R); block.visible = S.tab === 0;
      if (S.tab === 0) { const a = S.i * D2R, I = V(0, Y, 0), tot = S.i >= gh(), s = Math.sin(a) * MED[S.k][1]; dash(R, V(0, Y - 3.4, 0), V(0, Y + 1.7, 0), 0.02, M(0xb8c0d8, 0.6));
        ray(R, I.clone().add(V(-Math.sin(a), -Math.cos(a), 0).multiplyScalar(3.4)), I, basic(0xffd84a)); const mr = new T.MeshBasicMaterial({ color: 0xff7a5a, transparent: true, opacity: tot ? 1 : 0.25 + 0.5 * S.i / gh() * 0.6 }); ray(R, I, I.clone().add(V(Math.sin(a), -Math.cos(a), 0).multiplyScalar(3.4)), mr);
        if (!tot) { const r = Math.asin(s), mo = new T.MeshBasicMaterial({ color: 0x9fe0ff, transparent: true, opacity: 1 - 0.75 * Math.pow(S.i / gh(), 3) }); ray(R, I, I.clone().add(V(Math.sin(r), Math.cos(r), 0).multiplyScalar(1.9)), mo); }
        li.anchor.set(-Math.sin(a / 2) * 1.8 - 0.4, Y - Math.cos(a / 2) * 1.8, 0);
      } else { const y0 = 3.6, y1 = 5.2, pts = [V(-8.4, 4.0, 0)]; R.add(Lab.box(16, 1.6, 1.2, tm(0x9fe0d0, 0.4), 0, 4.4, 0, 0.3)); for (let k = 0; k < 8; k++) pts.push(V(-6.6 + k * 2, k % 2 ? y0 : y1, 0)); pts.push(V(8.6, 4.5, 0)); for (let k = 0; k < pts.length - 1; k++) ray(R, pts[k], pts[k + 1], basic(0xffd84a), 0.035, k % 2 ? 0 : 0.5); }
    }
    function paint() {
      const m = MED[S.k], g = gh(), tb = tabs(S, ['Góc tới hạn', 'Cáp quang']);
      if (S.tab === 0) lead(hud, paint, S, tb.concat(['|'], MED.map((x, k) => [x[0], () => { S.k = k; S.show = false; }, S.k === k ? 'on' : ''])), 'Chiếu tia sáng từ ' + m[0].toLowerCase() + ' ra không khí',
        'Lần này nguồn sáng đặt <b>trong ' + m[0].toLowerCase() + '</b>, chiếu lên mặt phân cách với không khí. Tia xanh nhạt là tia khúc xạ ra ngoài, tia cam là tia phản xạ. <b>Dự đoán: tăng dần góc tới thì tia khúc xạ và tia phản xạ thay đổi thế nào? Có lúc nào không còn tia sáng nào ra ngoài không khí?</b>',
        `Đi từ môi trường chiết suất lớn ra môi trường chiết suất nhỏ thì r &gt; i. Khi i tăng, tia khúc xạ mờ dần và nằm sát mặt phân cách, tia phản xạ sáng dần. Khi i ≥ <b>góc tới hạn i<sub>th</sub></b> (sin i<sub>th</sub> = 1/n = 1/${fm(m[1], 2)} → i<sub>th</sub> ≈ <b>${fm(g)}°</b>) thì <b>không còn tia khúc xạ</b>, toàn bộ ánh sáng phản xạ trở lại: đó là <b>phản xạ toàn phần</b>. Điều kiện: ánh sáng đi từ môi trường chiết suất lớn sang môi trường chiết suất nhỏ hơn và i ≥ i<sub>th</sub>.`, [],
        hS('Góc tới i', 0, 80, 1, S.i, v => { S.i = v; paint(); }, v => v + '°'));
      else lead(hud, paint, S, tb, 'Ánh sáng truyền trong sợi cáp quang',
        'Sợi quang là sợi thủy tinh (hoặc nhựa) rất mảnh, lõi có chiết suất lớn hơn lớp vỏ bọc. <b>Dự đoán: vì sao ánh sáng đi được dọc theo sợi quang, kể cả khi sợi bị uốn cong, mà không lọt ra ngoài?</b>',
        'Tia sáng trong lõi luôn tới thành sợi với góc tới lớn hơn góc tới hạn nên bị <b>phản xạ toàn phần liên tiếp</b> và bị "nhốt" trong sợi. Nhờ đó cáp quang truyền tín hiệu internet, truyền hình đi rất xa với hao hụt nhỏ; trong y học dùng làm ống nội soi. Kim cương lấp lánh, ảo ảnh trên mặt đường nóng cũng liên quan đến phản xạ toàn phần.', []);
    }
    ctx.view([0, 5.2, 22], [0, 3.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Phản xạ toàn phần', 'KHTN 9 · Phản xạ toàn phần');
    ui.eq(P, 'sin i_th = 1 / n');
    ui.p(P, 'Thí nghiệm thường làm với khối thủy tinh bán trụ và đèn laser: tăng dần góc tới cho đến khi tia ló ra không khí biến mất.');
    Lab.details(P, ANS, 'Góc tới hạn: nước ≈ 48,8°; thủy tinh (n = 1,5) ≈ 41,8°; kim cương ≈ 24,4° (nên kim cương lấp lánh).');
    paint();
    return { hudOnly: true, update() { const key = S.tab + '|' + S.k + '|' + S.i; if (key !== A.key) { A.key = key; mm.color.set(MED[S.k][2]); scene(); } li.on = S.tab === 0; li.el.textContent = 'i = ' + S.i + '°'; lbN.el.textContent = S.tab ? 'Phản xạ toàn phần liên tiếp trong lõi sợi quang' : S.i >= gh() ? 'Phản xạ toàn phần (i ≥ ' + fm(gh()) + '°)' : 'Còn tia khúc xạ ra không khí'; } };
  },
});

/* ---------- Lăng kính, tán sắc, màu sắc của vật ---------- */
Lab.register({
  id: 'tan-sac-mau-sac', subject: 'khtn', group: 'KHTN 9 · Lăng kính, tán sắc, màu sắc', icon: '🌈', title: 'Tán sắc, màu sắc', desc: 'Lăng kính tách ánh sáng trắng thành dải bảy màu; màu của vật phụ thuộc ánh sáng mà vật phản xạ',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, src: 0, ob: 1, li: 0, show: false }, A = { key: '' }, R = new T.Group(), G0 = new T.Group(), G1 = new T.Group(); root.add(G0, G1, Lab.box(20, 10, 0.1, M(0x10182f, 0.9), 0, 4.4, -1.6, 0.05)); G0.add(R);
    const SP = [0xff3b30, 0xff9500, 0xffd60a, 0x34c759, 0x32ade6, 0x3a4fd8, 0xaf52de], SRC = [['Ánh sáng trắng', null], ['Ánh sáng đỏ', 0], ['Ánh sáng lục', 3], ['Ánh sáng tím', 6]];
    const pr = new T.Mesh(new T.CylinderGeometry(1.9, 1.9, 1.4, 3), Lab.mat.glass(0.35)); pr.rotation.x = Math.PI / 2; pr.rotation.y = Math.PI / 2; pr.position.set(-1, 4.3, 0); G0.add(pr, Lab.box(0.2, 5.6, 2.4, M(0xf2f0e6, 0.9), 7.1, 4.4, 0, 0.03), Lab.box(1.4, 0.9, 0.9, M(0x2b3350, 0.5), -7.6, 3.4, 0, 0.1));
    function rays() { Lab.clearGroup(R); const s = SRC[S.src], E = V(-1.95, 4.15, 0), white = basic(0xffffff); ray(R, V(-6.9, 3.45, 0), E, s[1] === null ? white : basic(SP[s[1]]), 0.05);
      (s[1] === null ? SP.map((c, k) => [c, k]) : [[SP[s[1]], s[1]]]).forEach(([c, k]) => { const m = basic(c), X = V(-0.05, 4.45 - k * 0.06, 0), a = (-10 - k * 3.3) * D2R, end = V(7.0, X.y + Math.tan(a) * 7.05, 0); stick(R, E, X, 0.03, m); stick(R, X, end, 0.035, m); R.add(Lab.box(0.06, 0.42, 2.0, m, 6.98, end.y, 0, 0.01)); }); }
    /* thẻ màu sắc */
    const OB = [['Vật trắng', [1, 1, 1]], ['Vật đỏ', [1, 0.1, 0.1]], ['Vật xanh lục', [0.1, 0.8, 0.2]], ['Vật xanh lam', [0.1, 0.25, 1]], ['Vật đen', [0.04, 0.04, 0.04]]], LI = [['Trắng', [1, 1, 1]], ['Đỏ', [1, 0, 0]], ['Lục', [0, 1, 0]], ['Lam', [0, 0, 1]]];
    const om = new T.MeshBasicMaterial({ color: 0xffffff }), lmat = new T.MeshBasicMaterial({ color: 0xffffff }), bm = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, side: T.DoubleSide, depthWrite: false });
    const beam = new T.Mesh(new T.ConeGeometry(1.25, 3.3, 28, 1, true), bm); beam.position.set(-3.23, 6.08, 0); beam.quaternion.setFromUnitVectors(UP, V(-4.4, 3.2, 0).normalize()); G1.add(ball(1.5, om, 0, 3.9, 0), ball(0.5, lmat, -4.6, 7.0, 0), beam);
    const lbR = ctx.label('', V(3.4, 6.6, 0), 'red'); lbR.pri = 4;
    const NAME = c => { const [r, g, b] = c; return r + g + b < 0.25 ? 'đen' : r > 0.7 && g > 0.7 && b > 0.7 ? 'trắng' : r >= g && r >= b ? 'đỏ' : g >= b ? 'xanh lục' : 'xanh lam'; };
    function paint() {
      const tb = tabs(S, ['Lăng kính và tán sắc', 'Màu sắc của vật']);
      if (S.tab === 0) lead(hud, paint, S, tb.concat(['|'], SRC.map((x, k) => [x[0], () => { S.src = k; S.show = false; }, S.src === k ? 'on' : ''])), 'Chiếu ' + SRC[S.src][0].toLowerCase() + ' qua lăng kính',
        'Lăng kính là khối thủy tinh trong suốt hình lăng trụ tam giác. <b>Dự đoán: tia sáng ló ra khỏi lăng kính lệch về phía nào? Trên màn thu được gì khi chiếu ánh sáng trắng, và khi chiếu ánh sáng một màu?</b>',
        (S.src === 0 ? 'Tia sáng qua lăng kính bị <b>lệch về phía đáy</b>. Ánh sáng trắng bị tách thành dải màu liên tục <b>đỏ, cam, vàng, lục, lam, chàm, tím</b>: đó là <b>sự tán sắc ánh sáng</b>, dải màu gọi là quang phổ của ánh sáng trắng. Nguyên nhân: chiết suất của thủy tinh với mỗi màu khác nhau (nhỏ nhất với đỏ, lớn nhất với tím) nên tia đỏ lệch ít nhất, tia tím lệch nhiều nhất. Cầu vồng là sự tán sắc ánh sáng mặt trời qua các giọt nước mưa.' : 'Ánh sáng một màu (<b>ánh sáng đơn sắc</b>) qua lăng kính chỉ bị lệch về phía đáy, <b>không bị tách màu</b>. So sánh ba màu: đỏ lệch ít nhất, tím lệch nhiều nhất. Ánh sáng trắng là hỗn hợp của nhiều ánh sáng đơn sắc.'), []);
      else { const o = OB[S.ob][1], l = LI[S.li][1], c = o.map((x, i) => x * l[i]);
        lead(hud, paint, S, tb.concat(['|'], LI.map((x, k) => ['Đèn ' + x[0].toLowerCase(), () => { S.li = k; S.show = false; }, S.li === k ? 'on' : ''])), OB[S.ob][0] + ' dưới ánh sáng ' + LI[S.li][0].toLowerCase(),
          `Quả cầu này dưới ánh sáng trắng có màu như tên gọi của nó. <b>Dự đoán: dưới ánh sáng ${LI[S.li][0].toLowerCase()} ta thấy nó màu gì? Vì sao?</b> Đổi vật bằng các nút bên dưới.`,
          `Ta thấy quả cầu <b>màu ${NAME(c)}</b>. Vật có màu nào thì <b>phản xạ (tán xạ) mạnh ánh sáng màu đó và hấp thụ các màu khác</b>. Vật trắng phản xạ mọi màu nên chiếu màu gì thấy màu ấy; vật đen hấp thụ mọi màu nên luôn đen; vật đỏ dưới ánh sáng lục hoặc lam gần như đen vì không có ánh sáng đỏ để phản xạ. Vì vậy khi chọn màu vải, màu sơn nên xem dưới ánh sáng trắng.`, OB.map((x, k) => [x[0], () => { S.ob = k; S.show = false; }, S.ob === k ? 'pri' : '']));
      }
    }
    ctx.view([0, 5.2, 22], [0, 3.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Lăng kính – Tán sắc – Màu sắc của vật', 'KHTN 9 · Lăng kính, tán sắc, màu sắc');
    ui.p(P, 'Thẻ 1: thí nghiệm của Newton với lăng kính. Thẻ 2: chiếu ánh sáng màu vào các vật có màu khác nhau.');
    ui.note(P, 'Dải màu trên hình được vẽ tách rời bảy vạch cho dễ nhìn; thực tế quang phổ là dải màu liên tục. Màu trên máy chiếu có thể lệch đôi chút.');
    Lab.details(P, ANS, 'Thứ tự lệch tăng dần: đỏ, cam, vàng, lục, lam, chàm, tím.<br>Vật đỏ: đèn trắng → đỏ; đèn đỏ → đỏ; đèn lục → đen; đèn lam → đen. Vật trắng: chiếu màu gì thấy màu ấy. Vật đen: luôn đen.');
    paint();
    return { hudOnly: true, update() {
      G0.visible = S.tab === 0; G1.visible = S.tab === 1; lbR.on = S.tab === 1; const key = S.tab + '|' + S.src; if (key !== A.key) { A.key = key; rays(); }
      const o = OB[S.ob][1], l = LI[S.li][1], c = o.map((x, i) => x * l[i]); om.color.setRGB(Math.max(c[0], 0.03), Math.max(c[1], 0.03), Math.max(c[2], 0.03)); lmat.color.setRGB(l[0], l[1], l[2]); bm.color.setRGB(l[0], l[1], l[2]); lbR.el.textContent = 'Mắt thấy vật màu ' + NAME(c);
    } };
  },
});

/* ---------- Thấu kính: đường truyền tia sáng ---------- */
Lab.register({
  id: 'tia-qua-thau-kinh', subject: 'khtn', group: 'KHTN 9 · Thấu kính', icon: '🔍', title: 'Tia sáng qua thấu kính', desc: 'Chùm tia song song qua thấu kính hội tụ và phân kì; quang tâm, trục chính, tiêu điểm, tiêu cự; thấu kính như ghép từ các lăng kính nhỏ',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { div: false, f: 3.5, pr: false, show: false }, A = { key: '' }, R = new T.Group(), Y = 4.5; root.add(R, Lab.box(20, 10, 0.1, M(0x10182f, 0.9), 0, 4.4, -1.4, 0.05));
    const lbF = ctx.label('', V(0, 7.6, 0), 'red'); lbF.pri = 4;
    function scene() { Lab.clearGroup(R); const f = S.f, gl = () => Lab.mat.glass(0.4), my = basic(0xffd84a), sp = (t, x, y) => { const s = Lab.textSprite(t, { size: 0.46, color: '#ffd84a' }); s.position.set(x, y, 0.3); R.add(s); };
      stick(R, V(-8, Y, 0), V(8, Y, 0), 0.012, M(0xb8c0d8, 0.6));
      if (!S.pr) { if (!S.div) R.add(ball(1, gl(), 0, Y, 0, 0.36, 2.7, 1.0)); else R.add(Lab.box(0.22, 5.4, 1.0, gl(), 0, Y, 0, 0.05), Lab.box(0.7, 0.5, 1.0, gl(), 0, Y + 2.45, 0, 0.05), Lab.box(0.7, 0.5, 1.0, gl(), 0, Y - 2.45, 0, 0.05)); }
      else for (let k = -2; k <= 2; k++) { const w = S.div ? 0.2 + Math.abs(k) * 0.22 : 0.75 - Math.abs(k) * 0.22, b = Lab.box(w, 0.9, 1.0, gl(), 0, Y + k * 1.0, 0, 0.03); b.rotation.z = (S.div ? 1 : -1) * k * 0.09; R.add(b); }
      for (let o = -2; o <= 2; o++) { const y0 = Y + o * 0.95, a = V(-7.4, y0, 0), L = V(0, y0, 0); ray(R, a, L, my, 0.035, 0.5);
        if (!S.div) { const F = V(f, Y, 0), d = F.clone().sub(L).normalize(); ray(R, L, L.clone().add(d.multiplyScalar((7.6) / Math.max(d.x, 0.2))), my, 0.035, 0.3); }
        else { const F = V(-f, Y, 0), d = L.clone().sub(F).normalize(); ray(R, L, L.clone().add(d.clone().multiplyScalar(7.6 / d.x)), my, 0.035, 0.4); if (o) dash(R, F, L, 0.014, M(0xffe9a0, 0.6)); } }
      R.add(ball(0.1, basic(0xff5a4a), S.div ? -f : f, Y, 0.1), ball(0.08, basic(0xffffff), 0, Y, 0.6)); sp('F', S.div ? -f : f, Y - 0.5); sp('O', 0.35, Y - 0.45);
    }
    function paint() {
      lead(hud, paint, S, [['Thấu kính hội tụ', () => { S.div = false; S.show = false; }, S.div ? '' : 'on'], ['Thấu kính phân kì', () => { S.div = true; S.show = false; }, S.div ? 'on' : '']], 'Chiếu chùm tia song song với trục chính tới thấu kính ' + (S.div ? 'phân kì' : 'hội tụ'),
        'Đường nằm ngang là trục chính, O là quang tâm. <b>Dự đoán: sau khi qua thấu kính, chùm tia song song sẽ thế nào? Tia nào đi thẳng không bị lệch? Bấm "Ghép từ lăng kính" và giải thích vì sao thấu kính bẻ được tia sáng.</b>',
        (S.div ? 'Chùm tia ló <b>loe rộng ra</b>; đường kéo dài của các tia ló gặp nhau tại <b>tiêu điểm chính F</b> ở phía trước thấu kính. Thấu kính phân kì có phần rìa dày hơn phần giữa.' : 'Chùm tia ló <b>hội tụ tại một điểm F</b> trên trục chính, gọi là <b>tiêu điểm chính</b>. Thấu kính hội tụ có phần rìa mỏng hơn phần giữa.') + ` Khoảng cách OF = f là <b>tiêu cự</b> (ở đây f = ${fm(S.f * 10, 0)} cm). Tia đi qua <b>quang tâm O</b> truyền thẳng. Có thể coi thấu kính như ghép từ nhiều lăng kính nhỏ: mỗi lăng kính làm tia sáng lệch về phía đáy của nó, lăng kính càng xa trục chính càng làm lệch nhiều.`,
        [[S.pr ? 'Hiện thấu kính liền khối' : '🔺 Ghép từ lăng kính', () => S.pr = !S.pr, 'pri']], hS('Tiêu cự f', 2, 5, 0.5, S.f, v => { S.f = v; paint(); }, v => fm(v * 10, 0) + ' cm'));
    }
    ctx.view([0, 5.2, 22], [0, 3.7, 0], { min: 6, max: 60 });
    ui.title(P, 'Thấu kính', 'KHTN 9 · Thấu kính');
    ui.p(P, 'Các khái niệm: <b>trục chính</b>, <b>quang tâm O</b>, <b>tiêu điểm chính F</b>, <b>tiêu cự f = OF</b>. Mỗi thấu kính có hai tiêu điểm chính đối xứng nhau qua quang tâm.');
    ui.note(P, 'Muốn dựng ảnh của vật qua thấu kính, mở mô phỏng "Ảnh tạo bởi thấu kính" trong cùng bài.');
    Lab.details(P, ANS, 'Ba tia đặc biệt qua thấu kính hội tụ: tia qua quang tâm truyền thẳng; tia song song trục chính cho tia ló qua tiêu điểm; tia qua tiêu điểm cho tia ló song song trục chính.<br>Đo tiêu cự thấu kính hội tụ: hứng ảnh của vật ở rất xa (cửa sổ, Mặt Trời) lên màn, khoảng cách thấu kính – màn xấp xỉ f.');
    paint();
    return { hudOnly: true, update() { const key = S.div + '|' + S.f + '|' + S.pr; if (key !== A.key) { A.key = key; scene(); } lbF.el.textContent = 'f = OF = ' + fm(S.f * 10, 0) + ' cm'; } };
  },
});

/* ---------- Kính lúp ---------- */
Lab.register({
  id: 'kinh-lup', subject: 'khtn', group: 'KHTN 9 · Kính lúp', icon: '🔎', title: 'Kính lúp', desc: 'Đặt vật trong khoảng tiêu cự của thấu kính hội tụ để thấy ảnh ảo, cùng chiều, lớn hơn vật; số bội giác G = 25/f',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { f: 3, q: 0.5, show: false }, A = { key: '' }, R = new T.Group(), Y = 3.3, LX = 3.6; root.add(R, Lab.box(20, 10, 0.1, M(0x10182f, 0.9), 0, 4.4, -1.4, 0.05), ball(1, Lab.mat.glass(0.4), LX, Y + 1.2, 0, 0.3, 2.6, 1.0), ball(0.34, M(0xffffff, 0.4), 7.6, Y + 0.6, 0), ball(0.15, M(0x202430, 0.4), 7.32, Y + 0.6, 0.12));
    const lbI = ctx.label('', V(), 'red'), lbG = ctx.label('', V(3.6, 7.5, 0)); lbI.pri = 4;
    function scene() { Lab.clearGroup(R); const f = S.f, d = S.q * f, k = f / (f - d), dp = d * k, ho = 0.6, hi = ho * k, O = V(LX, Y, 0), my = basic(0xffd84a), md = M(0xffb0a0, 0.6);
      stick(R, V(-8.5, Y, 0), V(8.5, Y, 0), 0.012, M(0xb8c0d8, 0.6)); const arrow = (x, hh, mat, r) => { stick(R, V(x, Y, 0), V(x, Y + hh, 0), r, mat); cone(R, V(x, Y + hh, 0), UP, r * 3, r * 7, mat); };
      arrow(LX - d, ho, basic(0x6dff9a), 0.05); arrow(LX - dp, hi, tm(0xff7a5a, 0.75), 0.06);
      const B = V(LX - d, Y + ho + 0.1, 0), Bi = V(LX - dp, Y + hi + 0.1, 0), L1 = V(LX, B.y, 0), e1 = L1.clone().add(V(f, Y - B.y, 0).multiplyScalar(4.2 / f)), e2 = O.clone().add(O.clone().sub(B).multiplyScalar(4.2 / d));
      ray(R, B, L1, my, 0.03, 0); ray(R, L1, e1, my, 0.03, 0.5); ray(R, B, O, my, 0.03, 0); ray(R, O, e2, my, 0.03, 0.5); dash(R, Bi, L1, 0.015, md); dash(R, Bi, B, 0.015, md);
      [[f, 'F′'], [-f, 'F']].forEach(p => { R.add(ball(0.09, basic(0xff5a4a), LX + p[0], Y, 0.1)); const s = Lab.textSprite(p[1], { size: 0.42, color: '#ffd84a' }); s.position.set(LX + p[0], Y - 0.45, 0.3); R.add(s); });
      lbI.anchor.set(LX - dp, Y + hi + 0.7, 0); lbI.el.textContent = 'Ảnh ảo, lớn gấp ' + fm(k) + ' lần vật';
    }
    function paint() {
      const G = 25 / (S.f * 2.5);
      lead(hud, paint, S, [], 'Soi một vật nhỏ bằng kính lúp',
        `Kính lúp là thấu kính hội tụ có tiêu cự ngắn (ở đây f = ${fm(S.f * 2.5)} cm). Mũi tên xanh là vật, đặt <b>trong khoảng tiêu cự</b>. <b>Dự đoán: mắt đặt sau kính sẽ thấy ảnh ở đâu, cùng chiều hay ngược chiều, to hay nhỏ hơn vật? Đưa vật lại gần tiêu điểm thì ảnh thay đổi thế nào? Kính có tiêu cự càng ngắn thì phóng to càng nhiều hay ít?</b>`,
        `Vật đặt trong khoảng tiêu cự (d &lt; f) cho <b>ảnh ảo, cùng chiều, lớn hơn vật</b>; mắt nhìn theo đường kéo dài của các tia ló (nét đứt) nên thấy ảnh ở cùng phía với vật. Vật càng gần tiêu điểm thì ảnh càng lớn. Mỗi kính lúp có <b>số bội giác G = 25 / f</b> (f tính bằng cm): kính này có G = 25 / ${fm(S.f * 2.5)} ≈ <b>${fm(G)}×</b>. Tiêu cự càng ngắn thì số bội giác càng lớn. Cách dùng: đặt kính sát vật rồi từ từ đưa kính ra xa đến khi thấy ảnh rõ, to nhất.`, [],
        h('div', {}, hS('Tiêu cự của kính', 2, 4, 0.5, S.f, v => { S.f = v; paint(); }, v => fm(v * 2.5) + ' cm'), hS('Khoảng cách từ vật đến kính', 0.2, 0.7, 0.05, S.q, v => { S.q = v; paint(); }, v => fm(v * S.f * 2.5) + ' cm')));
    }
    ctx.view([0, 5.2, 23], [0, 3.7, 0], { min: 6, max: 60 });
    ui.title(P, 'Kính lúp', 'KHTN 9 · Kính lúp');
    ui.eq(P, 'G = 25 / f   (f tính bằng cm)');
    ui.p(P, 'Kính lúp dùng để quan sát các vật nhỏ: chữ in nhỏ, linh kiện điện tử, côn trùng, vân tay…');
    ui.note(P, 'Trên kính lúp thường ghi 2×, 3×, 5×, 10×: đó là số bội giác. Tránh dùng kính lúp nhìn về phía Mặt Trời.');
    Lab.details(P, ANS, 'f = 12,5 cm → G = 2×; f = 5 cm → G = 5×; f = 2,5 cm → G = 10×.<br>Ảnh qua kính lúp không hứng được trên màn vì là ảnh ảo.');
    paint();
    return { hudOnly: true, update() { const key = S.f + '|' + S.q; if (key !== A.key) { A.key = key; scene(); } lbG.el.textContent = 'G = ' + fm(25 / (S.f * 2.5)) + '×'; } };
  },
});
(() => { const s = Lab.sims.find(x => x.id === 'anh-thau-kinh'); if (s) s.title = 'Ảnh tạo bởi thấu kính'; })();
})();
