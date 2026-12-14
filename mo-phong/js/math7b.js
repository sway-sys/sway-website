/* Toán 7 – hình khối 3D: thể tích hình hộp chữ nhật, diện tích xung quanh và thể tích hình lăng trụ đứng */
(function () {
'use strict';
const T = THREE, { V, clamp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { ANS } = Lab.k, { sld } = Lab.k12p, { top } = Lab.k6, { SUB, fm } = Lab.km, { GR7, sm } = Lab.km7;
const LH = 'Hình hộp chữ nhật và hình lập phương', LL = 'Hình lăng trụ đứng', Y0 = 4.0;
const floor = root => root.add(Lab.box(14, 0.2, 6, M(0x39456b, 0.8), 0, Y0 - 0.1, 0, 0.04));
const edges = (geo, col = 0xffffff) => new T.LineSegments(new T.EdgesGeometry(geo), new T.LineBasicMaterial({ color: col }));

/* ---------- Thể tích hình hộp chữ nhật: xếp từng lớp khối lập phương đơn vị ---------- */
Lab.register({
  id: 'the-tich-hinh-hop', subject: SUB, group: GR7 + LH, icon: '🧊', title: 'Thể tích hình hộp chữ nhật', desc: 'Xếp các khối lập phương cạnh 1 cm vào hộp, từng lớp một: số khối bằng số khối một lớp nhân với số lớp, tức dài × rộng × cao',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { show: false, a: 4, b: 3, c: 3, n: 0, ms: 0 }, A = { y: 0 }, K = 0.8, COL = [0x6fb6ff, 0xffd84a, 0x5fd08a, 0xffa94d, 0xff7a6a]; let sig = '', wire = null;
    const inst = new T.InstancedMesh(new T.BoxGeometry(K * 0.92, K * 0.92, K * 0.92), new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }), 120), dm = new T.Object3D(), cl = new T.Color(); inst.frustumCulled = false;
    for (let i = 0; i < 120; i++) { inst.setMatrixAt(i, dm.matrix); inst.setColorAt(i, cl.setHex(COL[0])); } inst.count = 0; floor(root); root.add(inst); const lb = top(ctx);
    const lay = () => { let i = 0; for (let l = 0; l < S.n; l++) for (let j = 0; j < S.b; j++) for (let k = 0; k < S.a; k++) { dm.position.set((k - (S.a - 1) / 2) * K, Y0 + (l + 0.5) * K + (l === S.n - 1 ? A.y : 0), (j - (S.b - 1) / 2) * K); dm.updateMatrix(); inst.setMatrixAt(i, dm.matrix); inst.setColorAt(i, cl.setHex(COL[l % 5])); i++; } inst.count = i; inst.instanceMatrix.needsUpdate = true; inst.instanceColor.needsUpdate = true; };
    const set = k => v => { S[k] = v; S.n = 0; paint(); };
    function paint() {
      lead(hud, paint, S, [], 'Cần bao nhiêu khối lập phương nhỏ để xếp đầy hộp?',
        `Hộp hình hộp chữ nhật dài ${S.a} cm, rộng ${S.b} cm, cao ${S.c} cm. Mỗi khối lập phương nhỏ có cạnh 1 cm (thể tích 1 cm³). <b>Dự đoán: một lớp xếp được bao nhiêu khối? Cần mấy lớp, và tất cả bao nhiêu khối thì đầy hộp?</b>`,
        `Một lớp sát đáy có ${S.a} × ${S.b} = <b>${S.a * S.b} khối</b> (bằng diện tích đáy). Hộp cao ${S.c} cm nên xếp được ${S.c} lớp: tất cả ${S.a * S.b} × ${S.c} = <b>${S.a * S.b * S.c} khối</b>. Vậy thể tích hình hộp chữ nhật là <b>V = dài × rộng × cao = diện tích đáy × chiều cao</b> = ${S.a * S.b * S.c} cm³. Hình lập phương cạnh a là trường hợp riêng: V = a³.`,
        [[S.n >= S.c ? '✔ Hộp đã đầy' : '▶ Xếp thêm một lớp', () => { if (S.n < S.c) { S.n++; A.y = 3; } }, 'pri'], [S.ms ? '🙈 Ẩn số khối' : '🔢 Đếm số khối đã xếp', () => { S.ms = 1 - S.ms; }], ['↺ Dỡ hết ra', () => { S.n = 0; }]],
        sld(hS('Chiều dài', 2, 6, 1, S.a, set('a'), v => v + ' cm'), hS('Chiều rộng', 2, 4, 1, S.b, set('b'), v => v + ' cm'), hS('Chiều cao', 2, 5, 1, S.c, set('c'), v => v + ' cm'))); }
    ctx.view([8, 11.5, 24], [0, 5.5, 0], { min: 6, max: 60 });
    ui.title(P, 'Thể tích hình hộp chữ nhật', GR7 + LH);
    ui.p(P, 'Thể tích của một hình cho biết hình đó chứa được bao nhiêu khối lập phương đơn vị. Với hình hộp chữ nhật, các khối xếp thành từng lớp bằng nhau nên chỉ cần đếm một lớp rồi nhân với số lớp.');
    ui.note(P, 'Kéo chuột để xoay góc nhìn. Mỗi lớp có một màu riêng để dễ đếm số lớp.');
    Lab.details(P, ANS, 'Hộp 4 cm × 3 cm × 3 cm: mỗi lớp 12 khối, 3 lớp, tất cả 36 khối; V = 36 cm³.<br>Hình lập phương cạnh 3 cm: V = 3³ = 27 cm³.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); const s = [S.a, S.b, S.c].join(); if (s !== sig) { sig = s; if (wire) { root.remove(wire); wire.geometry.dispose(); } wire = edges(new T.BoxGeometry(S.a * K, S.c * K, S.b * K)); wire.position.set(0, Y0 + S.c * K / 2, 0); root.add(wire); }
      A.y = Math.max(0, A.y - dt * 7); lay(); lb.el.textContent = `Hộp ${S.a} × ${S.b} × ${S.c} cm · đã xếp ${S.n}/${S.c} lớp` + (S.ms || S.show ? ` · ${S.a * S.b * S.n} khối` : ''); } };
  },
});

/* ---------- Diện tích xung quanh của lăng trụ đứng: mở các mặt bên thành một hình chữ nhật ---------- */
Lab.register({
  id: 'dien-tich-xung-quanh-lang-tru', subject: SUB, group: GR7 + LL, icon: '📦', title: 'Diện tích xung quanh lăng trụ đứng', desc: 'Mở các mặt bên của hình hộp chữ nhật hoặc lăng trụ đứng rồi trải phẳng: được một hình chữ nhật có chiều dài bằng chu vi đáy, chiều rộng bằng chiều cao',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { show: false, k: 0, h: 4, open: 0 }, A = { t: 0 }, K = 0.5, FC = [0x6fb6ff, 0xffd84a, 0x5fd08a, 0xffa94d]; let sig = '', g = null, F = null;
    const SH = [{ n: 'Hình hộp chữ nhật', p: [[0, 0], [4, 0], [4, 3], [0, 3]], bn: 'hình chữ nhật 4 cm × 3 cm', sd: '4 + 3 + 4 + 3' }, { n: 'Lăng trụ đáy tam giác', p: [[0, 0], [4, 0], [0, 3]], bn: 'tam giác vuông có ba cạnh 4 cm, 5 cm, 3 cm', sd: '4 + 5 + 3' }, { n: 'Lăng trụ đáy hình thang', p: [[0, 0], [5, 0], [2, 4], [0, 4]], bn: 'hình thang vuông có bốn cạnh 5 cm, 5 cm, 2 cm, 4 cm', sd: '5 + 5 + 2 + 4' }];
    const info = () => { const p = SH[S.k].p, n = p.length, ln = [], dr = []; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; ln.push(Math.hypot(b[0] - a[0], b[1] - a[1])); dr.push(Math.atan2(b[1] - a[1], b[0] - a[0])); } const tn = dr.map((d, i) => { let t = d - dr[(i + n - 1) % n]; while (t > Math.PI) t -= 2 * Math.PI; while (t < -Math.PI) t += 2 * Math.PI; return t; }); return { p, n, ln, dr, tn, per: ln.reduce((s, v) => s + v, 0), wo: -Math.max(...p.map(q => q[1])) / 2 }; };
    floor(root); const lb = top(ctx), lbS = ctx.label('', V(0, Y0, 0)); lbS.on = false;
    function build() { if (g) { root.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } g = new T.Group(); root.add(g); F = info(); const x0 = -F.per * K / 2, sh = new T.Shape(F.p.map(q => new T.Vector2(q[0] * K, (q[1] + F.wo) * K))), pl = new T.PlaneGeometry(1, 1);
      [0.01, S.h * K].forEach(y => { const m = new T.Mesh(new T.ShapeGeometry(sh), new T.MeshStandardMaterial({ color: 0x9aa3bd, roughness: 0.7, side: T.DoubleSide, transparent: true, opacity: 0.55, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x0, Y0 + y, 0); g.add(m); });
      F.fc = F.ln.map((l, i) => { const m = new T.Mesh(pl, new T.MeshStandardMaterial({ color: FC[i], roughness: 0.6, side: T.DoubleSide })); m.add(edges(pl, 0x1b2440)); g.add(m); return m; }); F.x0 = x0; }
    const layout = t => { let q = [F.x0, F.wo * K], d = F.dr[0]; F.fc.forEach((m, i) => { if (i) d += F.tn[i] * (1 - t); const l = F.ln[i] * K, e = [q[0] + l * Math.cos(d), q[1] + l * Math.sin(d)]; m.position.set((q[0] + e[0]) / 2, Y0 + S.h * K / 2, -(q[1] + e[1]) / 2); m.scale.set(l, S.h * K, 1); m.rotation.y = d; q = e; }); };
    function paint() { const s = SH[S.k], per = info().per;
      lead(hud, paint, S, SH.map((q, i) => [q.n, () => { S.k = i; S.open = 0; A.t = 0; S.show = false; }, S.k === i ? 'on' : '']), 'Mở các mặt bên ra thì được hình gì?',
        `Hình ${s.n.toLowerCase()} có đáy là ${s.bn}, chiều cao ${S.h} cm. Cần dán giấy màu kín các mặt bên (không dán hai đáy). <b>Dự đoán: mở các mặt bên ra rồi trải phẳng thì được hình gì, kích thước bao nhiêu? Cần bao nhiêu cm² giấy?</b>`,
        `Các mặt bên đều là hình chữ nhật cao ${S.h} cm. Trải phẳng, chúng ghép thành <b>một hình chữ nhật</b> có chiều rộng ${S.h} cm và chiều dài bằng <b>chu vi đáy</b>: ${s.sd} = ${fm(per)} cm. Vậy <b>S<sub>xq</sub> = chu vi đáy × chiều cao</b> = ${fm(per)} × ${S.h} = <b>${fm(per * S.h)} cm²</b>. Công thức này đúng cho mọi hình lăng trụ đứng, kể cả hình hộp chữ nhật.`,
        [[S.open ? '↺ Gấp các mặt bên lại' : '▶ Mở các mặt bên, trải phẳng', () => { S.open = 1 - S.open; }, 'pri']],
        sld(hS('Chiều cao', 3, 6, 1, S.h, v => { S.h = v; paint(); }, v => v + ' cm'))); }
    ctx.view([0, 9.5, 20], [0, 4.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Diện tích xung quanh của hình lăng trụ đứng', GR7 + LL);
    ui.p(P, 'Hình lăng trụ đứng có hai đáy song song, bằng nhau; các mặt bên là hình chữ nhật. Diện tích xung quanh là tổng diện tích các mặt bên, bằng chu vi đáy nhân với chiều cao.');
    ui.note(P, 'Kéo chuột để xoay góc nhìn. Mỗi mặt bên có một màu để theo dõi khi trải phẳng.');
    Lab.details(P, ANS, 'Hình hộp đáy 4 × 3, cao 4: S<sub>xq</sub> = 14 × 4 = 56 cm².<br>Lăng trụ đáy tam giác 3-4-5, cao 4: S<sub>xq</sub> = 12 × 4 = 48 cm².<br>Lăng trụ đáy hình thang (chu vi 16), cao 4: S<sub>xq</sub> = 16 × 4 = 64 cm².');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); const s = S.k + '|' + S.h; if (s !== sig) { sig = s; build(); }
      const d = S.open - A.t; if (d) A.t = Math.abs(d) < dt / 2.5 ? S.open : A.t + Math.sign(d) * dt / 2.5; layout(sm(A.t)); const flat = A.t >= 1;
      lbS.on = flat; if (flat) { lbS.anchor.set(0, Y0 + S.h * K + 0.5, -F.wo * K); lbS.el.textContent = S.show ? `Chu vi đáy: ${fm(F.per)} cm` : 'Chiều dài = ?'; }
      lb.el.textContent = flat ? 'Các mặt bên trải thành một hình chữ nhật' + (S.show ? ` ${fm(F.per)} cm × ${S.h} cm` : '') : A.t > 0 ? 'Đang mở các mặt bên' : SH[S.k].n + ', cao ' + S.h + ' cm'; } };
  },
});

/* ---------- Thể tích lăng trụ đứng tam giác: cắt đôi hình hộp chữ nhật ---------- */
Lab.register({
  id: 'the-tich-lang-tru', subject: SUB, group: GR7 + LL, icon: '🔪', title: 'Thể tích lăng trụ đứng tam giác', desc: 'Cắt hình hộp chữ nhật theo đường chéo của đáy thành hai lăng trụ đứng tam giác bằng nhau: thể tích mỗi lăng trụ bằng một nửa hình hộp, tức diện tích đáy nhân chiều cao',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { show: false, a: 4, b: 3, h: 4, cut: 0 }, A = { t: 0 }, K = 0.7; let sig = '', g = null, H = [];
    floor(root); const lb = top(ctx);
    function build() { if (g) { root.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } g = new T.Group(); root.add(g); const a = S.a * K, b = S.b * K, n = Math.hypot(a, b);
      H = [[[[-a / 2, -b / 2], [a / 2, -b / 2], [a / 2, b / 2]], 0x6fb6ff, 1], [[[-a / 2, -b / 2], [a / 2, b / 2], [-a / 2, b / 2]], 0xffd84a, -1]].map(q => { const geo = new T.ExtrudeGeometry(new T.Shape(q[0].map(p => new T.Vector2(p[0], p[1]))), { depth: S.h * K, bevelEnabled: false }), m = new T.Mesh(geo, new T.MeshStandardMaterial({ color: q[1], roughness: 0.6 })); m.add(edges(geo, 0x1b2440)); m.rotation.x = -Math.PI / 2; m.position.y = Y0; m.dv = [q[2] * b / n, q[2] * a / n]; g.add(m); return m; }); }
    const set = k => v => { S[k] = v; paint(); };
    function paint() { const v = S.a * S.b * S.h;
      lead(hud, paint, S, [], 'Cắt đôi hình hộp, mỗi nửa có thể tích bao nhiêu?',
        `Khối gỗ hình hộp chữ nhật có đáy ${S.a} cm × ${S.b} cm, cao ${S.h} cm. Cưa khối gỗ theo đường chéo của đáy, thẳng từ trên xuống. <b>Dự đoán: hai phần nhận được là hình gì? Thể tích mỗi phần bằng bao nhiêu? Đáy của mỗi phần có diện tích bao nhiêu?</b>`,
        `Hai phần là hai <b>hình lăng trụ đứng tam giác</b> bằng nhau, nên mỗi phần có thể tích bằng nửa hình hộp: ${v} : 2 = <b>${fm(v / 2)} cm³</b>. Đáy của mỗi lăng trụ là tam giác vuông có diện tích ½ · ${S.a} · ${S.b} = ${fm(S.a * S.b / 2)} cm²; nhân với chiều cao ${S.h} cm cũng được ${fm(v / 2)} cm³. Vậy <b>V = diện tích đáy × chiều cao</b>, giống hình hộp chữ nhật; công thức này đúng cho mọi hình lăng trụ đứng.`,
        [[S.cut ? '↺ Ghép hai nửa lại' : '🔪 Cắt theo đường chéo của đáy', () => { S.cut = 1 - S.cut; }, 'pri']],
        sld(hS('Chiều dài đáy', 3, 6, 1, S.a, set('a'), v => v + ' cm'), hS('Chiều rộng đáy', 2, 4, 1, S.b, set('b'), v => v + ' cm'), hS('Chiều cao', 3, 6, 1, S.h, set('h'), v => v + ' cm'))); }
    ctx.view([5, 13, 19], [0, 3.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Thể tích hình lăng trụ đứng tam giác', GR7 + LL);
    ui.p(P, 'Thể tích của hình lăng trụ đứng (tam giác hoặc tứ giác) bằng diện tích đáy nhân với chiều cao. Có thể thấy điều đó bằng cách cắt một hình hộp chữ nhật thành hai lăng trụ đứng tam giác bằng nhau.');
    ui.note(P, 'Kéo chuột để xoay góc nhìn và so sánh hai nửa.');
    Lab.details(P, ANS, 'Hình hộp 4 × 3 × 4 có V = 48 cm³. Mỗi lăng trụ tam giác: 24 cm³ = (½ · 4 · 3) · 4.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); const s = [S.a, S.b, S.h].join(); if (s !== sig) { sig = s; build(); }
      const d = S.cut - A.t; if (d) A.t = Math.abs(d) < dt / 1.2 ? S.cut : A.t + Math.sign(d) * dt / 1.2; const o = sm(A.t) * 1.4; H.forEach(m => { m.position.x = m.dv[0] * o; m.position.z = m.dv[1] * o; });
      lb.el.textContent = A.t >= 1 ? 'Hai lăng trụ đứng tam giác bằng nhau' + (S.show ? `: mỗi phần ${fm(S.a * S.b * S.h / 2)} cm³` : '') : `Hình hộp ${S.a} × ${S.b} × ${S.h} cm` + (S.show ? ` · V = ${S.a * S.b * S.h} cm³` : ''); } };
  },
});
})();
