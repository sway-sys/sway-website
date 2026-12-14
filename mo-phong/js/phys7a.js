/* KHTN 7 – Lí (1): tốc độ, đồ thị quãng đường – thời gian, sóng âm, độ to – độ cao, phản xạ âm */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte, h = Lab.h;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', UP = V(0, 1, 0), fm = (x, n = 1) => x.toFixed(n).replace('.', ',');
const tm = (col, op) => new T.MeshStandardMaterial({ color: col, roughness: 0.5, transparent: true, opacity: op, depthWrite: false });
const stick = (g, a, b, r, mat) => { const d = b.clone().sub(a), m = new T.Mesh(new T.CylinderGeometry(r, r, Math.max(d.length(), 0.001), 8), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); g.add(m); return m; };
const tabs = (S, names, fn) => names.map((n, k) => [n, () => { if (S.tab !== k) { S.tab = k; S.show = false; fn(); } }, k === S.tab ? 'on' : '']);
const car = col => { const g = new T.Group(); g.add(Lab.box(1.5, 0.45, 0.8, M(col, 0.4), -0.75, 0.5, 0, 0.1), Lab.box(0.8, 0.35, 0.7, M(0xdfe8f5, 0.3), -0.85, 0.88, 0, 0.1)); [[-0.3, 0.42], [-0.3, -0.42], [-1.2, 0.42], [-1.2, -0.42]].forEach(p => { const w = Lab.cyl(0.2, 0.12, M(0x1a1d26, 0.6), p[0], 0.2, p[1], 14); w.rotation.x = Math.PI / 2; g.add(w); }); return g; };

/* ---------- Tốc độ: v = s / t ---------- */
Lab.register({
  id: 'toc-do', subject: 'khtn', group: 'KHTN 7 · Tốc độ chuyển động', icon: '🏎️', title: 'Tốc độ', desc: 'So sánh hai xe, đo tốc độ bằng cổng quang điện và thiết bị bắn tốc độ: v = s / t',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, va: 10, vb: 16, s: 0.5, k: 1, go: false, show: false }, A = { t: 0, key: '' }, G = new T.Group();
    const PUSH = [['Đẩy nhẹ', 0.25], ['Đẩy vừa', 0.4], ['Đẩy mạnh', 0.8]], CAR = [['Xe 1', 12.5], ['Xe 2', 16], ['Xe 3', 20]];
    const cfg = () => S.tab === 0 ? { L: 120, m1: 10, m2: 110, st: 10, v: [S.va, S.vb], ts: 2.5 } : S.tab === 1 ? { L: 1.2, m1: 0.2, m2: 0.2 + S.s, st: 0, v: [PUSH[S.k][1]], ts: 1 } : { L: 40, m1: 15, m2: 25, st: 0, v: [CAR[S.k][1]], ts: 1 };
    const wx = (c, p) => -8 + 16 * p / c.L;
    root.add(G, Lab.box(18, 0.3, 6, M(0x39456b, 0.8), 0, -0.15, 0, 0.04), Lab.box(17, 0.06, 4.4, M(0x2a3046, 0.9), 0, 0.03, 0, 0.02));
    const cars = [car(0xd9413a), car(0x3f8fe0)]; root.add(cars[0], cars[1]);
    const lb = [ctx.label('', V(), 'red'), ctx.label('', V())], lbM = ctx.label('', V()); lb[0].pri = 4;
    function scene() { Lab.clearGroup(G); const c = cfg(); [c.m1, c.m2].forEach((m, i) => { const x = wx(c, m), pm = M(i ? 0x3fd08a : 0xffd84a, 0.5); G.add(Lab.box(0.14, 2.6, 0.14, pm, x, 1.3, -2.1, 0.03), Lab.box(0.14, 2.6, 0.14, pm, x, 1.3, 2.1, 0.03), Lab.box(0.14, 0.14, 4.3, pm, x, 2.6, 0, 0.03), Lab.box(0.1, 0.02, 4.2, M(0xffffff, 0.8), x, 0.07, 0, 0.01)); }); }
    const reset = () => { A.t = 0; S.go = false; S.show = false; };
    function paint() {
      const c = cfg(), v = c.v[0], kmh = v * 3.6;
      const Q = ['Hai xe cùng chạy quãng đường 100 m từ vạch vàng đến vạch xanh. <b>Dự đoán: xe nào về đích trước? Làm thế nào để biết xe nào chuyển động nhanh hơn và nhanh hơn bao nhiêu?</b>',
        `Xe lăn chạy qua hai cổng quang điện đặt cách nhau <b>s = ${fm(S.s)} m</b>, nối với đồng hồ đo thời gian hiện số. <b>Dự đoán: đồng hồ bắt đầu và ngừng đếm lúc nào? Từ số chỉ của đồng hồ tính tốc độ của xe thế nào?</b>`,
        'Trên đường có hai vạch cách nhau <b>10 m</b>. Thiết bị bắn tốc độ ghi lại thời gian xe đi từ vạch này đến vạch kia. Đoạn đường này giới hạn tốc độ <b>60 km/h</b>. <b>Dự đoán: xe có vượt quá tốc độ không?</b>'][S.tab];
      const C = [`Cùng quãng đường s = 100 m, xe nào đi hết <b>ít thời gian hơn</b> thì chuyển động nhanh hơn. Tốc độ <b>v = s / t</b>: xe đỏ 100 / ${fm(100 / S.va)} = <b>${S.va} m/s</b> (= ${fm(S.va * 3.6)} km/h); xe xanh 100 / ${fm(100 / S.vb)} = <b>${S.vb} m/s</b> (= ${fm(S.vb * 3.6)} km/h). Tốc độ cho biết quãng đường đi được trong một đơn vị thời gian; 1 m/s = 3,6 km/h.`,
        `Khi xe chắn cổng thứ nhất, đồng hồ <b>bắt đầu đếm</b>; khi xe chắn cổng thứ hai, đồng hồ <b>dừng</b>. Với s = ${fm(S.s)} m và t = ${fm(S.s / v, 3)} s: <b>v = s / t = ${fm(v, 2)} m/s</b>. Cổng quang điện giúp đo những khoảng thời gian rất ngắn mà bấm đồng hồ bằng tay sẽ sai số lớn.`,
        `Thời gian xe đi giữa hai vạch: t = ${fm(10 / v, 2)} s → v = 10 / ${fm(10 / v, 2)} = ${fm(v)} m/s = <b>${fm(kmh)} km/h</b>. ` + (kmh > 60 ? 'Xe <b>vượt quá</b> tốc độ cho phép.' : 'Xe <b>không vượt quá</b> tốc độ cho phép.') + ' Tốc độ càng lớn thì quãng đường xe đi thêm trước khi dừng hẳn càng dài và tai nạn càng nghiêm trọng, nên phải tuân thủ giới hạn tốc độ và giữ khoảng cách an toàn.'][S.tab];
      const sub = S.tab === 1 ? PUSH : S.tab === 2 ? CAR : [];
      lead(hud, paint, S, tabs(S, ['Hai xe cùng chạy', 'Cổng quang điện', 'Bắn tốc độ'], reset).concat(sub.length ? ['|'] : [], sub.map((x, i) => [x[0], () => { S.k = i; reset(); }, S.k === i ? 'on' : ''])),
        ['So sánh chuyển động của hai xe', 'Đo tốc độ bằng cổng quang điện', 'Thiết bị bắn tốc độ'][S.tab], Q, C, [[S.go ? '↺ Về vạch xuất phát' : '▶ Cho xe chạy', () => { S.go = !S.go; A.t = 0; }, 'pri']],
        S.tab === 0 ? h('div', {}, hS('Tốc độ xe đỏ', 5, 20, 1, S.va, v => { S.va = v; A.t = 0; paint(); }, v => v + ' m/s'), hS('Tốc độ xe xanh', 5, 20, 1, S.vb, v => { S.vb = v; A.t = 0; paint(); }, v => v + ' m/s')) : S.tab === 1 ? hS('Khoảng cách hai cổng', 0.2, 0.8, 0.1, S.s, v => { S.s = v; A.t = 0; paint(); }, v => fm(v) + ' m') : null);
    }
    ctx.view([0, 3.6, 27], [0, 0.3, 0], { min: 6, max: 60 });
    ui.title(P, 'Tốc độ chuyển động', 'KHTN 7 · Tốc độ chuyển động');
    ui.p(P, 'Tốc độ là đại lượng cho biết mức độ <b>nhanh hay chậm</b> của chuyển động, tính bằng quãng đường đi được trong một đơn vị thời gian.');
    ui.eq(P, 'v = s / t   ·   1 m/s = 3,6 km/h');
    ui.note(P, 'Ở thẻ "Hai xe cùng chạy" hình chiếu nhanh gấp 2,5 lần để đỡ chờ; số trên đồng hồ vẫn là thời gian thật.');
    Lab.details(P, ANS, 'Cổng quang điện: đẩy nhẹ 0,25 m/s; đẩy vừa 0,4 m/s; đẩy mạnh 0,8 m/s.<br>Bắn tốc độ: xe 1: 0,80 s → 45 km/h; xe 2: 0,63 s → 57,6 km/h; xe 3: 0,50 s → 72 km/h (vượt quá 60 km/h).');
    scene(); paint();
    return { hudOnly: true, update(dt) {
      const c = cfg(), key = S.tab + '|' + S.s; if (key !== A.key) { A.key = key; scene(); }
      if (S.go) A.t += dt * c.ts;
      cars.forEach((g, i) => { const v = c.v[i]; g.visible = v !== undefined; lb[i].on = g.visible; if (!g.visible) return;
        const pos = Math.min(c.st + v * A.t, c.L), z = c.v.length === 2 ? (i ? 1.1 : -1.1) : 0, t = clamp(A.t - (c.m1 - c.st) / v, 0, (c.m2 - c.m1) / v);
        g.position.set(wx(c, pos), 0.06, z); lb[i].anchor.set(wx(c, pos) - 0.75, i ? 4.5 : 3.6, z);
        lb[i].el.textContent = S.tab === 0 ? (i ? 'Xe xanh · t = ' : 'Xe đỏ · t = ') + fm(t) + ' s' : S.tab === 1 ? 'Đồng hồ hiện số: ' + fm(t, 3) + ' s' : 'Thời gian giữa hai vạch: ' + fm(t, 2) + ' s'; });
      lbM.anchor.set((wx(c, c.m1) + wx(c, c.m2)) / 2, S.tab === 0 ? 5.5 : 4.7, 0); lbM.el.textContent = 's = ' + (S.tab === 0 ? '100 m' : S.tab === 1 ? fm(S.s) + ' m' : '10 m');
    } };
  },
});

/* ---------- Đồ thị quãng đường – thời gian ---------- */
Lab.register({
  id: 'do-thi-quang-duong-thoi-gian', subject: 'khtn', group: 'KHTN 7 · Đồ thị quãng đường – thời gian', icon: '📈', title: 'Đồ thị s – t', desc: 'Xe chạy trên đường, đồ thị quãng đường – thời gian được vẽ cùng lúc; đọc tốc độ từ độ dốc',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 1, go: false, show: false }, A = { t: 0 }, G = new T.Group(); root.add(G);
    const SC = [{ n: 'Đi đều', seg: [[10, 8]], c: 'Đồ thị là <b>một đường thẳng xiên góc</b>: xe chuyển động với tốc độ không đổi. Lấy một điểm trên đồ thị, ví dụ t = 5 s thì s = 40 m → v = 40 / 5 = <b>8 m/s</b>.' },
      { n: 'Đi – nghỉ – đi tiếp', seg: [[4, 10], [3, 0], [3, 10]], c: 'Hai đoạn dốc lên: xe đang chạy, 4 s đi được 40 m → v = <b>10 m/s</b>. Đoạn <b>nằm ngang</b> (từ 4 s đến 7 s): thời gian vẫn trôi nhưng quãng đường không tăng → xe <b>đứng yên</b>. Cả hành trình xe đi được 70 m.' },
      { n: 'Nhanh rồi chậm', seg: [[4, 15], [6, 5]], c: 'Đoạn đầu <b>dốc hơn</b>: 4 s đi được 60 m → v = <b>15 m/s</b>. Đoạn sau thoải hơn: 6 s chỉ đi thêm 30 m → v = <b>5 m/s</b>. Đồ thị càng dốc thì tốc độ càng lớn.' }];
    const sAt = t => { let s = 0; for (const g of SC[S.k].seg) { const d = Math.min(t, g[0]); s += d * g[1]; t -= d; if (t <= 0) break; } return s; };
    const OX = -7.2, OY = 3.2, GW = 8.6, GH = 4.0, RY = 1.0, gx = t => OX + GW * t / 10, gy = s => OY + GH * s / 100, wh = M(0xe8ecf5, 0.6), gr = M(0x46527c, 0.8);
    root.add(Lab.box(18, 0.3, 4, M(0x39456b, 0.8), 0, RY - 0.2, 0.4, 0.04), Lab.box(10.8, 5.6, 0.1, M(0x1c274d, 0.9), OX + GW / 2 - 0.2, OY + GH / 2 - 0.1, -0.4, 0.05));
    stick(root, V(OX, OY, 0), V(OX + GW + 0.4, OY, 0), 0.035, wh); stick(root, V(OX, OY, 0), V(OX, OY + GH + 0.4, 0), 0.035, wh);
    for (let i = 1; i <= 5; i++) { stick(root, V(OX, gy(20 * i), -0.1), V(OX + GW, gy(20 * i), -0.1), 0.012, gr); stick(root, V(gx(2 * i), OY, -0.1), V(gx(2 * i), OY + GH, -0.1), 0.012, gr); }
    for (let i = 0; i <= 5; i++) { const a = Lab.textSprite(String(2 * i), { size: 0.42 }); a.position.set(gx(2 * i), OY - 0.36, 0); const b = Lab.textSprite(String(20 * i), { size: 0.42 }); b.position.set(OX - 0.6, gy(20 * i), 0); root.add(a, b); }
    const sa = Lab.textSprite('t (s)', { size: 0.34, color: '#ffd84a' }); sa.position.set(OX + GW + 0.75, OY - 0.3, 0); const sb = Lab.textSprite('s (m)', { size: 0.34, color: '#ffd84a' }); sb.position.set(OX - 0.9, OY + GH + 0.35, 0); root.add(sa, sb);
    const c1 = car(0xd9413a); root.add(c1); const dot = new T.Mesh(new T.SphereGeometry(0.13, 14, 10), new T.MeshBasicMaterial({ color: 0xffd84a })); root.add(dot);
    const lbC = ctx.label('', V(), 'red'); lbC.pri = 4; let segs = [];
    function curve() { Lab.clearGroup(G); const mat = M(0xff6a5a, 0.4); segs = []; for (let i = 0; i < 100; i++) { const a = i / 10, b = (i + 1) / 10; segs.push(stick(G, V(gx(a), gy(sAt(a)), 0.05), V(gx(b), gy(sAt(b)), 0.05), 0.05, mat)); } }
    function paint() {
      lead(hud, paint, S, SC.map((x, i) => [x.n, () => { S.k = i; S.go = false; A.t = 0; S.show = false; curve(); }, S.k === i ? 'on' : '']), 'Đồ thị quãng đường – thời gian',
        'Trục ngang là thời gian t, trục đứng là quãng đường s xe đã đi. <b>Dự đoán trước khi cho xe chạy: đồ thị sẽ có dạng thế nào? Đoạn nằm ngang (nếu có) cho biết điều gì? Làm sao tìm tốc độ từ đồ thị?</b>',
        SC[S.k].c + ' Cách đọc: chọn một điểm trên đồ thị, dóng xuống trục t và sang trục s, rồi tính v = s / t.', [[S.go ? '↺ Vẽ lại từ đầu' : '▶ Cho xe chạy', () => { S.go = !S.go; A.t = 0; }, 'pri']]);
    }
    ctx.view([0, 4.4, 25], [0, 2.7, 0], { min: 6, max: 60 });
    ui.title(P, 'Đồ thị quãng đường – thời gian', 'KHTN 7 · Đồ thị quãng đường – thời gian');
    ui.p(P, 'Đồ thị quãng đường – thời gian mô tả <b>liên hệ giữa quãng đường đi được và thời gian</b> của một vật chuyển động. Con đường phía dưới dài 100 m.');
    ui.note(P, 'Chấm vàng trên đồ thị ứng với vị trí hiện tại của xe.');
    Lab.details(P, ANS, 'Đi đều: 8 m/s, sau 10 s đi 80 m.<br>Đi – nghỉ – đi tiếp: 10 m/s trong 4 s (40 m), nghỉ 3 s, rồi 10 m/s trong 3 s (thêm 30 m).<br>Nhanh rồi chậm: 15 m/s trong 4 s (60 m), rồi 5 m/s trong 6 s (30 m); tốc độ trung bình cả đoạn 90 / 10 = 9 m/s.');
    curve(); paint();
    return { hudOnly: true, update(dt) {
      if (S.go) A.t = Math.min(A.t + dt, 10); const s = sAt(A.t), n = Math.round(A.t * 10);
      segs.forEach((m, i) => m.visible = i < n); dot.position.set(gx(A.t), gy(s), 0.1); c1.position.set(OX + 14 * s / 100 + 1.5, RY, 0.4);
      lbC.anchor.set(c1.position.x - 0.75, RY + 1.75, 0.4); lbC.el.textContent = 't = ' + fm(A.t) + ' s · s = ' + fm(s, 0) + ' m';
    } };
  },
});

/* ---------- Sóng âm và môi trường truyền âm ---------- */
Lab.register({
  id: 'song-am', subject: 'khtn', group: 'KHTN 7 · Sóng âm', icon: '🔊', title: 'Sóng âm', desc: 'Màng loa dao động làm các lớp phần tử dãn – nén truyền đi; so sánh không khí, nước, thép, chân không',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, go: false, show: false }, A = { t: 0 }, X0 = -6.4, X1 = 6.4, D = 1500;
    const MED = [{ n: 'Không khí', v: 340, c: [30, 6], j: 0.42, col: 0xbfe0ff, amp: 0.3, w: 'không khí' }, { n: 'Nước', v: 1500, c: [42, 8], j: 0.2, col: 0x3f8fe0, amp: 0.2, w: 'nước' }, { n: 'Thép', v: 6100, c: [54, 9], j: 0.02, col: 0xaab4c4, amp: 0.1, w: 'thép' }, { n: 'Chân không', v: 0, c: [0, 0], j: 0, col: 0, amp: 0, w: '' }];
    root.add(Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, 1.75, 0, 0.04), Lab.box(1.1, 2.4, 1.8, M(0x2b3350, 0.5), -7.7, 4.2, 0, 0.1), Lab.box(13.2, 3.5, 1.6, tm(0xffffff, 0.07), 0, 4.2, 0, 0.1));
    const mem = Lab.cyl(0.95, 0.1, M(0xd9a93a, 0.4), -7.0, 4.2, 0, 28); mem.rotation.z = Math.PI / 2; const ear = new T.Mesh(new T.SphereGeometry(0.5, 20, 14), M(0xf0b8a0, 0.6)); ear.position.set(7.4, 4.2, 0); root.add(mem, ear);
    const lbT = ctx.label('', V(0, 6.9, 0), 'red'); lbT.pri = 4; ctx.label('Loa', V(-7.7, 2.6, 0)); ctx.label('Tai', V(7.4, 3.2, 0));
    let im = null, base = []; const dm = new T.Object3D();
    function medium() {
      if (im) { root.remove(im); im.geometry.dispose(); im.material.dispose(); im = null; } const m = MED[S.k]; base = []; if (!m.v) return;
      for (let i = 0; i < m.c[0]; i++) for (let j = 0; j < m.c[1]; j++) base.push([X0 + (X1 - X0) * (i + 0.5) / m.c[0] + (Math.random() - 0.5) * m.j, 2.8 + 2.8 * (j + 0.5) / m.c[1] + (Math.random() - 0.5) * m.j, (Math.random() - 0.5) * 1.0]);
      im = new T.InstancedMesh(new T.SphereGeometry(0.075, 8, 6), M(m.col, 0.5), base.length); root.add(im);
    }
    function paint() {
      const m = MED[S.k];
      lead(hud, paint, S, MED.map((x, i) => [x.n, () => { S.k = i; S.go = false; A.t = 0; S.show = false; medium(); }, S.k === i ? 'on' : '']), 'Âm truyền từ loa đến tai qua ' + (m.v ? m.w : 'chân không'),
        'Loa đặt cách tai 1 500 m (hình vẽ thu nhỏ), các chấm là phần tử của môi trường. <b>Dự đoán: khi màng loa rung, các phần tử chuyển động thế nào? Bao lâu sau tai nghe thấy? Môi trường nào truyền âm nhanh nhất, môi trường nào không truyền được âm?</b>',
        (m.v ? `Màng loa dao động làm lớp ${m.w} sát nó bị <b>nén rồi dãn</b>; lớp này truyền dao động cho lớp kế tiếp, cứ thế <b>sóng âm</b> lan đi. Mỗi phần tử chỉ dao động quanh một chỗ, không chạy theo sóng. Trong ${m.w} âm đi với tốc độ khoảng ${m.v.toLocaleString('vi-VN')} m/s nên tới tai sau 1 500 / ${m.v} ≈ <b>${fm(D / m.v, 2)} s</b>. ` : 'Trong chân không <b>không có phần tử nào</b> để dao động nên <b>âm không truyền được</b>, dù màng loa vẫn rung. ') + 'Âm truyền được trong chất rắn, lỏng, khí; nói chung chất rắn truyền âm nhanh nhất, rồi đến chất lỏng, chậm nhất là chất khí.',
        [[S.go ? '■ Tắt loa' : '▶ Bật loa', () => { S.go = !S.go; A.t = 0; }, 'pri']]);
    }
    ctx.view([0, 5.2, 22], [0, 3.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Sóng âm', 'KHTN 7 · Sóng âm');
    ui.p(P, 'Vật dao động phát ra âm gọi là <b>nguồn âm</b>. Dao động của nguồn âm lan truyền trong môi trường tạo thành <b>sóng âm</b>.');
    ui.note(P, 'Số chấm và độ lệch của chúng được phóng đại để dễ nhìn. Tốc độ truyền âm lấy gần đúng: không khí 340 m/s, nước 1 500 m/s, thép 6 100 m/s.');
    Lab.details(P, ANS, 'Thời gian âm đi 1 500 m: không khí ≈ 4,41 s; nước = 1,00 s; thép ≈ 0,25 s; chân không: không tới.<br>Ví dụ thực tế: áp tai xuống đường ray nghe tiếng tàu sớm hơn nghe qua không khí; cá nghe được tiếng chân người trên bờ.');
    medium(); paint();
    return { hudOnly: true, update(dt) {
      const m = MED[S.k]; if (S.go) A.t += dt; const Ta = m.v ? D / m.v : 1e9, c = (X1 - X0) / Ta, f = 1.4;
      mem.position.x = -7.0 + (S.go ? 0.12 * Math.sin(2 * Math.PI * f * A.t) : 0);
      if (im) { base.forEach((b, i) => { const tau = A.t - (b[0] - X0) / c, d = S.go && tau > 0 ? m.amp * Math.sin(2 * Math.PI * f * tau) * Math.min(1, tau * 3) : 0; dm.position.set(b[0] + d, b[1], b[2]); dm.updateMatrix(); im.setMatrixAt(i, dm.matrix); }); im.instanceMatrix.needsUpdate = true; }
      lbT.el.textContent = !S.go ? 'Loa đang tắt' : !m.v ? 'Màng loa vẫn rung nhưng tai không nghe thấy gì' : A.t >= Ta ? 'Tai nghe thấy âm sau ' + fm(Ta, 2) + ' s' : 't = ' + fm(A.t, 2) + ' s · âm chưa tới tai';
    } };
  },
});

/* ---------- Độ to và độ cao của âm ---------- */
Lab.register({
  id: 'do-to-do-cao', subject: 'khtn', group: 'KHTN 7 · Độ to và độ cao của âm', icon: '🎼', title: 'Độ to, độ cao', desc: 'Thước thép dao động và màn hình dao động kí: biên độ quyết định độ to, tần số quyết định độ cao; có nút nghe thử',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { a: 3, f: 300, show: false }, A = { key: '' }, W = new T.Group(); let ac = null;
    root.add(W, Lab.box(8.4, 4.6, 0.2, M(0x0c2a1c, 0.6), 3.2, 4.6, -0.2, 0.1), Lab.box(8.8, 5.0, 0.2, M(0x2b3350, 0.6), 3.2, 4.6, -0.35, 0.15), Lab.box(1.2, 1.6, 1.6, M(0x5a4636, 0.7), -7.4, 4.3, 0, 0.08));
    stick(root, V(-0.8, 4.6, -0.08), V(7.2, 4.6, -0.08), 0.012, M(0x3f8a5a, 0.8));
    const ruler = new T.Group(); ruler.position.set(-6.8, 4.6, 0); ruler.add(Lab.box(4.2, 0.07, 0.7, Lab.mat.metal(0xcfd5dd, 0.35), 2.1, 0, 0, 0.02)); root.add(ruler);
    const lbR = ctx.label('', V(3.2, 7.3, 0), 'red'); lbR.pri = 4;
    const beep = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = S.f; g.gain.value = 0.03 * S.a; o.connect(g); g.connect(ac.destination); o.start(); g.gain.setTargetAtTime(0, ac.currentTime + 0.7, 0.05); o.stop(ac.currentTime + 1); } catch (e) { /* trình duyệt không cho phát âm */ } };
    function wave() { Lab.clearGroup(W); const pts = [], cyc = S.f / 100; for (let i = 0; i <= 320; i++) { const u = i / 320; pts.push(V(3.2 + (u - 0.5) * 7.8, 4.6 + S.a / 5 * 2.0 * Math.sin(2 * Math.PI * cyc * u), 0)); } W.add(Lab.tube(pts, 0.035, new T.MeshBasicMaterial({ color: 0x6dff9a }), 480)); }
    function paint() {
      lead(hud, paint, S, [], 'Thước thép dao động phát ra âm',
        'Màn hình bên phải ghi lại dao động của âm trong 0,01 s. <b>Dự đoán: gảy thước mạnh hơn (biên độ lớn hơn) thì âm nghe thế nào? Cho thước dao động nhanh hơn (tần số lớn hơn) thì âm thay đổi ra sao?</b> Kéo thanh trượt rồi bấm nghe thử.',
        `<b>Biên độ</b> là độ lệch lớn nhất khỏi vị trí cân bằng: biên độ càng lớn, âm càng <b>to</b>. <b>Tần số</b> là số dao động trong 1 giây, đơn vị héc (Hz): tần số càng lớn, âm càng <b>cao (bổng)</b>; tần số nhỏ, âm <b>thấp (trầm)</b>. Lúc này f = ${S.f} Hz, tức thước thực hiện ${S.f} dao động mỗi giây, trên màn hình 0,01 s thấy ${fm(S.f / 100, S.f % 100 ? 1 : 0)} dao động.`,
        [['🔊 Nghe thử', beep, 'pri']], h('div', {}, hS('Biên độ', 1, 5, 1, S.a, v => { S.a = v; paint(); }, v => v + ' vạch'), hS('Tần số', 100, 1000, 50, S.f, v => { S.f = v; paint(); }, v => v + ' Hz')));
    }
    ctx.view([0, 5, 22], [0, 3.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Độ to và độ cao của âm', 'KHTN 7 · Độ to và độ cao của âm');
    ui.p(P, 'Thước thép kẹp một đầu, đầu kia dao động và phát ra âm. Micro nối với dao động kí cho thấy <b>đồ thị dao động âm</b>.');
    ui.note(P, 'Thước trên hình dao động chậm hơn thật rất nhiều để mắt nhìn kịp. Nút nghe thử cần loa của máy tính đang bật.');
    Lab.details(P, ANS, 'Âm to – nhỏ phụ thuộc biên độ dao động. Âm cao – thấp phụ thuộc tần số.<br>Ví dụ: gảy mạnh dây đàn → âm to hơn; bấm phím cho dây ngắn lại → dây dao động nhanh hơn → âm cao hơn. Tai người nghe được âm khoảng 20 Hz đến 20 000 Hz.');
    paint();
    return { hudOnly: true, dispose() { if (ac) ac.close(); }, update(dt, time) {
      const key = S.a + '|' + S.f; if (key !== A.key) { A.key = key; wave(); }
      ruler.rotation.z = 0.07 * S.a * Math.sin(2 * Math.PI * (0.8 + S.f / 200) * time);
      lbR.el.textContent = `f = ${S.f} Hz · âm ${S.a >= 4 ? 'to' : S.a <= 2 ? 'nhỏ' : 'vừa'}, ${S.f >= 600 ? 'cao (bổng)' : S.f <= 250 ? 'thấp (trầm)' : 'trung bình'}`;
    } };
  },
});

/* ---------- Phản xạ âm, tiếng vang ---------- */
Lab.register({
  id: 'phan-xa-am', subject: 'khtn', group: 'KHTN 7 · Phản xạ âm', icon: '🗣️', title: 'Phản xạ âm', desc: 'Âm gặp bức tường thì dội lại; khi nào nghe được tiếng vang; vật phản xạ âm tốt và kém',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { d: 17, soft: false, go: false, show: false }, A = { t: 0 }, XP = -7.4, K = 0.33, SLOW = 25, Y = 4.0;
    root.add(Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, 1.75, 0, 0.04), Lab.cyl(0.4, 1.7, M(0x3f6fe0, 0.6), XP, 2.75, 0, 16));
    const head = new T.Mesh(new T.SphereGeometry(0.42, 18, 14), M(0xf0c8a8, 0.6)); head.position.set(XP, Y, 0); root.add(head);
    const wm = new T.MeshStandardMaterial({ color: 0xb5523a, roughness: 0.8 }), wall = Lab.box(0.5, 5, 4.2, wm, 0, 4.4, 0, 0.05); root.add(wall);
    const mk = col => Array.from({ length: 3 * 21 }, () => { const m = new T.Mesh(new T.SphereGeometry(0.075, 8, 6), new T.MeshBasicMaterial({ color: col, transparent: true })); root.add(m); return m; }), out = mk(0xffd84a), back = mk(0xff7a5a);
    const lbT = ctx.label('', V(0, 7.0, 0), 'red'), lbD = ctx.label('', V()); lbT.pri = 4;
    function paint() {
      const t = 2 * S.d / 340, echo = t >= 1 / 15;
      lead(hud, paint, S, [['Tường gạch cứng, nhẵn', () => S.soft = false, S.soft ? '' : 'on'], ['Rèm vải dày, xốp', () => S.soft = true, S.soft ? 'on' : '']], 'Âm gặp vật chắn',
        `Một bạn hét to trước vật chắn cách mình <b>${S.d} m</b>. <b>Dự đoán: âm đi tới vật chắn rồi sao nữa? Bạn ấy có nghe được tiếng vang không? Nếu thay tường gạch bằng rèm vải dày thì khác gì?</b>`,
        `Âm gặp mặt chắn thì <b>bị phản xạ</b> (dội lại). Thời gian âm đi và về: t = 2d / v = 2 × ${S.d} / 340 ≈ <b>${fm(t, 3)} s</b>. ` + (echo ? 'Âm phản xạ đến tai chậm hơn âm trực tiếp <b>ít nhất 1/15 s</b> (≈ 0,067 s) nên nghe được <b>tiếng vang</b>.' : 'Âm phản xạ về quá sớm (chưa tới 1/15 s ≈ 0,067 s) nên hòa vào âm trực tiếp, <b>không nghe thành tiếng vang</b>.') + ' Vật <b>cứng, bề mặt nhẵn</b> phản xạ âm tốt; vật <b>mềm, xốp, gồ ghề</b> phản xạ âm kém nên được dùng làm rèm, trần xốp, tường cách âm, trồng cây xanh để chống ô nhiễm tiếng ồn.',
        [[S.go ? '↺ Làm lại' : '▶ Hét to', () => { S.go = !S.go; A.t = 0; }, 'pri']], hS('Khoảng cách tới vật chắn', 5, 40, 1, S.d, v => { S.d = v; A.t = 0; paint(); }, v => v + ' m'));
    }
    ctx.view([0, 5.2, 22], [0, 3.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Phản xạ âm – Chống ô nhiễm tiếng ồn', 'KHTN 7 · Phản xạ âm');
    ui.p(P, 'Chấm vàng là âm phát ra, chấm cam là <b>âm phản xạ</b>. Hình chiếu chậm 25 lần; đồng hồ ghi thời gian thật.');
    ui.eq(P, 't = 2d / v   (v ≈ 340 m/s)');
    ui.note(P, 'Muốn nghe được tiếng vang thì khoảng cách tới vật chắn phải từ khoảng 11,3 m trở lên.');
    Lab.details(P, ANS, 'd = 5 m: 0,029 s (không có tiếng vang). d = 11 m: 0,065 s (chưa đủ). d = 12 m: 0,071 s (có). d = 17 m: 0,1 s. d = 34 m: 0,2 s.<br>Chống ô nhiễm tiếng ồn: tác động vào nguồn âm (giảm độ to), phân tán âm trên đường truyền (trồng cây, tường chắn), ngăn không cho âm tới tai (đóng cửa, vật liệu cách âm).');
    paint();
    return { hudOnly: true, update(dt) {
      if (S.go) A.t += dt; const dU = S.d * K, xw = XP + dU, m = S.go ? 340 * A.t / SLOW * K : 0, done = m >= 2 * dU;
      wall.position.x = xw + 0.25; wm.color.set(S.soft ? 0x7a5aa8 : 0xb5523a);
      for (let j = 0; j < 3; j++) for (let i = 0; i < 21; i++) { const r = m - j * 0.45, a = (i - 10) / 10 * 0.9, o = out[j * 21 + i], b = back[j * 21 + i];
        const ox = XP + r * Math.cos(a); o.visible = S.go && r > 0.3 && ox < xw; o.position.set(ox, Y + r * Math.sin(a), 0);
        const bx = XP + 2 * dU - r * Math.cos(a); b.visible = S.go && r > dU && bx < xw && bx > XP; b.position.set(bx, Y + r * Math.sin(a), 0); b.material.opacity = S.soft ? 0.22 : 1; }
      lbD.anchor.set(XP + dU / 2, 2.4, 1.6); lbD.el.textContent = 'd = ' + S.d + ' m';
      lbT.el.textContent = !S.go ? 'Chưa phát âm' : done ? 'Âm phản xạ về tới tai sau ' + fm(2 * S.d / 340, 3) + ' s' + (S.soft ? ' (rất yếu)' : '') : 't = ' + fm(Math.min(A.t / SLOW, 2 * S.d / 340) * 1000, 0) + ' ms';
    } };
  },
});
})();
