/* Toán 8 – Hình học: hình chóp đều, định lí Pythagore, tổng các góc của tứ giác, định lí Thalès, đường trung bình, đường phân giác */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { ANS, tm } = Lab.k, { sld } = Lab.k12p, { tx, top } = Lab.k6, { SUB, GR, C, fm, pg, sg, dot, rc, ease, sim } = Lab.km;
const UP = V(0, 1, 0), D2R = Math.PI / 180;
const put = (m, p, q) => { const d = q.clone().sub(p), l = d.length(); m.visible = l > 1e-4; if (!m.visible) return; m.position.copy(p).add(q).multiplyScalar(0.5); m.scale.y = l; m.quaternion.setFromUnitVectors(UP, d.normalize()); };
/* canvas: góc tại đỉnh p giữa hai tia pa, pb (độ); cung đánh dấu góc; nhãn đỉnh đặt lệch ra xa tâm hình */
const ang = (p, a, b) => { const u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]]; return Math.acos(clamp((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1])), -1, 1)) / D2R; };
const arc = (x, p, a, b, r, col, fill) => { const a1 = Math.atan2(a[1] - p[1], a[0] - p[0]); let d = Math.atan2(b[1] - p[1], b[0] - p[0]) - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; x.beginPath(); if (fill) x.moveTo(p[0], p[1]); x.arc(p[0], p[1], r, a1, a1 + d, d < 0); if (fill) { x.closePath(); x.fillStyle = fill; x.fill(); } x.strokeStyle = col; x.lineWidth = 4; x.stroke(); };
const vlab = (x, s, p, c, col = C.w, k = 34) => { const d = [p[0] - c[0], p[1] - c[1]], l = Math.hypot(d[0], d[1]) || 1; tx(x, s, p[0] + d[0] / l * k, p[1] + d[1] / l * k, 32, col, 'center', 800); };
const len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)], cen = pts => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
const spin = (S, O = [420, 290]) => { const f = (S.rot || 0) * D2R, c = Math.cos(f), s = Math.sin(f), k = 1 - 0.36 * Math.min(1, 2 * Math.abs(Math.sin(f / 2))); return p => [O[0] + ((p[0] - O[0]) * c - (p[1] - O[1]) * s) * k, O[1] + ((p[0] - O[0]) * s + (p[1] - O[1]) * c) * k]; };
Object.assign(Lab.km, { ang, arc, vlab, len, mix, cen, put });

/* ---------- Hình chóp tam giác đều, tứ giác đều (3D, mở thành hình khai triển) ---------- */
Lab.register({
  id: 'hinh-chop-deu', subject: SUB, group: GR + 'Hình chóp đều', icon: '🔺', title: 'Hình chóp đều và hình khai triển', desc: 'Mở các mặt bên của hình chóp tam giác đều, tứ giác đều ra mặt phẳng để thấy đáy, mặt bên, trung đoạn và cách tính diện tích xung quanh',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { show: false, n: 4, e: 0, a: 3, h: 3.5 }, Y0 = 3.4;
    const mk = (col, nv, idx) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(nv * 3), 3)); if (idx) g.setIndex(idx); const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: col, roughness: 0.6, side: T.DoubleSide, transparent: true, opacity: 0.9 })); m.frustumCulled = false; root.add(m); return m; };
    const setP = (m, pts) => { const a = m.geometry.attributes.position; pts.forEach((p, i) => a.setXYZ(i, p.x, p.y, p.z)); a.needsUpdate = true; m.geometry.computeVertexNormals(); };
    const F = [0, 1, 2, 3].map(() => mk(0x4f8fe8, 3)), base = mk(0xe8a23f, 4, [0, 1, 2, 0, 2, 3]), em = M(0xffffff, 0.5), ED = Array.from({ length: 12 }, () => { const m = Lab.cyl(0.04, 1, em, 0, 0, 0, 8); root.add(m); return m; });
    const apo = Lab.cyl(0.055, 1, M(0xffd84a, 0.5), 0, 0, 0, 8), hgt = Lab.cyl(0.045, 1, M(0xff6a5a, 0.5), 0, 0, 0, 8); root.add(apo, hgt);
    const lS = ctx.label('S', V()), lD = ctx.label('trung đoạn d', V()), lH = ctx.label('đường cao h', V()), lA = ctx.label('cạnh đáy a', V()), lb = top(ctx);
    const num = () => { const n = S.n, a = S.a, h = S.h, r = a / (2 * Math.tan(Math.PI / n)), d = Math.hypot(h, r), sb = n === 4 ? a * a : a * a * Math.sqrt(3) / 4; return { r, d, sb, sx: n * a * d / 2, v: sb * h / 3 }; };
    function lay() { const n = S.n, a = S.a, h = S.h, { r, d } = num(), R = a / (2 * Math.sin(Math.PI / n)), th = Math.atan2(h, -r) * (1 - S.e), c = V(0, Y0, 0), flat = S.e < 0.02;
      const B = Array.from({ length: n }, (_, i) => { const f = 2 * Math.PI * i / n + (n === 4 ? Math.PI / 4 : Math.PI / 6); return V(R * Math.cos(f), Y0, R * Math.sin(f)); });
      setP(base, [B[0], B[1], B[2], B[n === 4 ? 3 : 0]]); let k = 0; ED.forEach(m => m.visible = false);
      F.forEach((m, i) => { m.visible = i < n; if (i >= n) return; const p = B[i], q = B[(i + 1) % n], mid = p.clone().add(q).multiplyScalar(0.5), out = mid.clone().sub(c).normalize(), ap = mid.clone().addScaledVector(out, d * Math.cos(th)).addScaledVector(UP, d * Math.sin(th));
        setP(m, [p, q, ap]); put(ED[k++], p, q); put(ED[k++], p, ap); put(ED[k++], q, ap);
        if (i === 0) { put(apo, mid, ap); lD.anchor.copy(mid).lerp(ap, 0.5).addScaledVector(out, 0.5); lS.anchor.copy(ap).addScaledVector(UP, 0.5); lA.anchor.copy(B[1]).lerp(B[2 % n], 0.5).addScaledVector(UP, -0.45); } });
      const apex = V(0, Y0 + h, 0); hgt.visible = flat; if (flat) put(hgt, c, apex); lH.on = flat; lH.anchor.set(0.2, Y0 + h * 0.45, 0); lS.on = flat;
      lb.el.textContent = (n === 4 ? 'Hình chóp tứ giác đều' : 'Hình chóp tam giác đều') + (S.e > 0.98 ? ' · hình khai triển' : '') + (S.show ? ` · Sxq = ${fm(num().sx, 1)} · V = ${fm(num().v, 1)}` : ''); }
    function paint() { const n = S.n, a = S.a, h = S.h, q = num(), nm = n === 4 ? 'hình vuông' : 'tam giác đều';
      lead(hud, paint, S, [['Hình chóp tứ giác đều', () => { S.n = 4; }, n === 4 ? 'on' : ''], ['Hình chóp tam giác đều', () => { S.n = 3; }, n === 3 ? 'on' : '']], 'Mở các mặt bên ra mặt phẳng đáy thì được hình gì?',
        `Hình chóp có đáy là ${nm} cạnh a = ${fm(a)}, chiều cao h = ${fm(h)}. Kéo thanh "Mở các mặt bên". <b>Dự đoán: hình chóp có mấy mặt bên, các mặt bên là hình gì và có bằng nhau không? Diện tích xung quanh tính thế nào?</b>`,
        `Hình chóp ${n === 4 ? 'tứ giác' : 'tam giác'} đều có đáy là <b>${nm}</b>, ${n} mặt bên là các <b>tam giác cân bằng nhau</b> chung đỉnh S, ${n} cạnh bên bằng nhau; chân đường cao trùng với tâm của đáy. <b>Trung đoạn d</b> là đường cao kẻ từ S của mỗi mặt bên, ở đây d = ${fm(q.d, 2)}. Mỗi mặt bên có diện tích ½ · a · d nên <b>S<sub>xq</sub> = p · d</b> (p là nửa chu vi đáy) = ${fm(n * a / 2, 2)} · ${fm(q.d, 2)} ≈ <b>${fm(q.sx, 1)}</b>. Thể tích <b>V = ⅓ · S<sub>đáy</sub> · h</b> = ⅓ · ${fm(q.sb, 2)} · ${fm(h)} ≈ <b>${fm(q.v, 1)}</b>.`,
        [], sld(hS('Mở các mặt bên', 0, 1, 0.02, S.e, v => { S.e = v; paint(); }, v => v < 0.02 ? 'đóng kín' : v > 0.98 ? 'mở phẳng' : 'đang mở'), hS('Cạnh đáy a', 2, 4, 0.5, S.a, v => { S.a = v; paint(); }, v => fm(v)), hS('Chiều cao h', 2, 4, 0.5, S.h, v => { S.h = v; paint(); }, v => fm(v)))); }
    ctx.view([9, 14, 20], [0, 3.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Hình chóp đều', GR + 'Hình chóp đều');
    ui.p(P, 'Hình chóp tam giác đều có 4 mặt, 6 cạnh, 4 đỉnh; hình chóp tứ giác đều có 5 mặt, 8 cạnh, 5 đỉnh. Gấp hình khai triển theo các cạnh đáy sẽ tạo lập lại được hình chóp.');
    ui.note(P, 'Kéo chuột trên hình để xoay. Đường màu vàng là trung đoạn, đường màu đỏ là đường cao.');
    Lab.details(P, ANS, 'Tứ giác đều, a = 3, h = 3,5: d ≈ 3,81; Sxq = 6 · 3,81 ≈ 22,8; V = ⅓ · 9 · 3,5 = 10,5.<br>Tam giác đều, a = 3, h = 3,5: d ≈ 3,61; Sxq = 4,5 · 3,61 ≈ 16,2; V = ⅓ · 3,90 · 3,5 ≈ 4,5.');
    paint();
    return { hudOnly: true, update() { lay(); } };
  },
});

/* ---------- Tổng các góc của một tứ giác lồi ---------- */
sim('tong-goc-tu-giac', 'Tứ giác', '🔶', 'Tổng các góc của tứ giác', 'Kẻ một đường chéo để chia tứ giác thành hai tam giác; ghép bốn góc quanh một điểm để thấy chúng lấp kín một vòng 360°', E => {
  const { S, x } = E, A = { p: 0 }, CL = [C.r, C.g, C.y, C.p], NM = ['A', 'B', 'C', 'D']; Object.assign(S, { pts: [[180, 110], [540, 80], [620, 470], [120, 420]], dg: 0, go: 0 });
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const rnd = () => { let q, ok; do { q = [-135, -45, 45, 135].map(d => { const f = (d + Math.random() * 50 - 25) * D2R, r = 150 + Math.random() * 100; return [370 + r * 1.25 * Math.cos(f), 290 + r * Math.sin(f)]; }); ok = q.every((p, i) => cross(p, q[(i + 1) % 4], q[(i + 2) % 4]) > 4000); } while (!ok); S.pts = q; A.p = 0; S.go = 0; };
  const angs = () => { const q = S.pts, r = q.map((p, i) => Math.round(ang(p, q[(i + 3) % 4], q[(i + 1) % 4]))); r[3] = 360 - r[0] - r[1] - r[2]; return r; };
  return { tt: 'Bốn góc của một tứ giác có tổng bằng bao nhiêu?',
    q: () => 'Tứ giác lồi ABCD có bốn góc được tô bốn màu. <b>Dự đoán: tổng số đo bốn góc bằng bao nhiêu độ? Đổi sang một tứ giác khác thì tổng đó có thay đổi không? Vì sao?</b>',
    c: () => { const r = angs(); return `${r[0]}° + ${r[1]}° + ${r[2]}° + ${r[3]}° = <b>360°</b>, và đúng với mọi tứ giác lồi. Giải thích: đường chéo AC chia tứ giác thành <b>hai tam giác</b> ABC và ACD; tổng ba góc của mỗi tam giác là 180°, và các góc của hai tam giác ghép lại đúng thành bốn góc của tứ giác, nên tổng bằng 2 · 180° = 360°. Ghép bốn góc quanh một điểm thì chúng lấp kín đúng một vòng.`; },
    btns: () => [['🎲 Tứ giác khác', rnd, 'pri'], [S.dg ? 'Ẩn đường chéo' : '✂ Kẻ đường chéo AC', () => { S.dg = 1 - S.dg; }], [S.go ? '↺ Trả các góc về' : '▶ Ghép bốn góc quanh một điểm', () => { S.go = 1 - S.go; }]],
    top: () => S.show ? 'Tổng bốn góc của tứ giác lồi bằng 360°' : 'Tứ giác lồi ABCD',
    tick: dt => ease(A, 'p', S.go, dt, 0.45),
    draw() { const q = S.pts, r = angs(), c = cen(q); pg(x, q, 'rgba(111,182,255,.22)', null);
      if (S.dg) { pg(x, [q[0], q[1], q[2]], 'rgba(95,208,138,.25)', null); sg(x, q[0], q[2], C.w, 4, [12, 10]); tx(x, 'Tam giác ABC: 180°', 800, 470, 28, C.g, 'left'); tx(x, 'Tam giác ACD: 180°', 800, 515, 28, C.b, 'left'); }
      q.forEach((p, i) => arc(x, p, q[(i + 3) % 4], q[(i + 1) % 4], 50, C.k, CL[i])); pg(x, q, null, C.w, 5);
      q.forEach((p, i) => { vlab(x, NM[i], p, c, C.w, 36); const m = mix(p, c, 0.36); tx(x, r[i] + '°', m[0], m[1], 26, CL[i], 'center', 800); });
      const O = [1010, 240], R = 150; let a0 = -Math.PI / 2; x.beginPath(); x.arc(O[0], O[1], R, 0, 7); x.strokeStyle = C.grid; x.lineWidth = 3; x.stroke();
      r.forEach((d, i) => { const f = clamp(A.p * 4 - i, 0, 1), sw = d * D2R; if (f > 0) { x.beginPath(); x.moveTo(O[0], O[1]); x.arc(O[0], O[1], R, a0, a0 + sw * f); x.closePath(); x.fillStyle = CL[i]; x.fill(); x.strokeStyle = C.k; x.lineWidth = 3; x.stroke(); if (f >= 1) tx(x, r[i] + '°', O[0] + R * 0.6 * Math.cos(a0 + sw / 2), O[1] + R * 0.6 * Math.sin(a0 + sw / 2), 24, C.k, 'center', 800); } a0 += sw; });
      tx(x, A.p >= 1 ? 'Bốn góc lấp kín một vòng' : 'Ghép bốn góc vào đây', O[0], O[1] - R - 34, 26, C.d); },
    p: 'Tứ giác lồi là tứ giác luôn nằm về một phía của đường thẳng chứa bất kì cạnh nào của nó. Định lí: tổng các góc của một tứ giác bằng 360°.',
    note: 'Số đo góc được làm tròn đến độ.',
    ans: 'Tổng bốn góc luôn bằng 360° = 2 · 180° (hai tam giác).<br>Hệ quả: biết ba góc thì tính được góc còn lại.' };
});

/* ---------- Định lí Thalès trong tam giác (thuận và đảo) ---------- */
sim('dinh-li-thales', 'Định lí Thalès', '📏', 'Định lí Thalès trong tam giác', 'Đường thẳng song song với một cạnh của tam giác chia hai cạnh kia thành các đoạn tỉ lệ; ngược lại, chia theo cùng tỉ số thì song song', E => {
  const { S, x } = E, PA = [345, 110], PB = [120, 441], PC = [720, 441], U = 50; Object.assign(S, { k: 0, t: 0.5, s: 0.5, rot: 0 });
  return { tt: () => S.k ? 'Khi nào thì MN song song với BC?' : 'Đường thẳng song song với BC chia hai cạnh kia thế nào?',
    chips: () => [['Định lí thuận', () => { S.k = 0; }, S.k === 0 ? 'on' : ''], ['Định lí đảo', () => { S.k = 1; S.s = 0.7; }, S.k === 1 ? 'on' : '']],
    q: () => S.k ? 'Tam giác ABC có AB = 8, AC = 10. Kéo riêng M trên AB và N trên AC. <b>Dự đoán: phải đặt N ở đâu thì MN song song với BC? Khi đó hai tỉ số AM/AB và AN/AC thế nào?</b>' : 'Tam giác ABC có AB = 8, AC = 10, BC = 12. Đường thẳng MN luôn <b>song song với BC</b>. Kéo M dọc theo AB. <b>Dự đoán: so sánh hai tỉ số AM/AB và AN/AC; khi M di chuyển thì hai tỉ số ấy có còn bằng nhau không?</b>',
    c: () => S.k ? '<b>Định lí Thalès đảo:</b> nếu một đường thẳng cắt hai cạnh của tam giác và định ra trên hai cạnh ấy những đoạn thẳng tương ứng tỉ lệ (AM/AB = AN/AC, hoặc AM/MB = AN/NC) thì đường thẳng đó <b>song song</b> với cạnh còn lại. Khi hai tỉ số khác nhau thì MN không song song với BC.' : `<b>Định lí Thalès:</b> nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ: <b>AM/AB = AN/AC</b>, AM/MB = AN/NC, MB/AB = NC/AC. Ở đây cả hai tỉ số đều bằng ${fm(S.t, 2)}. Hệ quả: tam giác AMN có ba cạnh tỉ lệ với ba cạnh tam giác ABC, nên MN/BC cũng bằng ${fm(S.t, 2)}, tức MN = ${fm(12 * S.t, 2)}.`,
    extra: () => (S.k ? [E.sl('Vị trí M trên AB', 0.2, 0.85, 0.05, 't', v => 'AM = ' + fm(8 * v, 2)), E.sl('Vị trí N trên AC', 0.2, 0.85, 0.05, 's', v => 'AN = ' + fm(10 * v, 2))] : [E.sl('Vị trí M trên AB', 0.2, 0.85, 0.05, 't', v => 'AM = ' + fm(8 * v, 2))]).concat([E.sl('Quay hình', 0, 345, 15, 'rot', v => v + '°')]),
    top: () => { const par = !S.k || Math.abs(S.t - S.s) < 1e-9; return par ? 'MN song song với BC' : 'MN không song song với BC'; },
    draw() { const TF = spin(S), t = S.t, s = S.k ? S.s : S.t, par = Math.abs(t - s) < 1e-9, A1 = TF(PA), B1 = TF(PB), C1 = TF(PC), Mp = mix(A1, B1, t), Np = mix(A1, C1, s), c = cen([A1, B1, C1]), col = par ? C.g : C.r, L = 840;
      pg(x, [A1, B1, C1], 'rgba(111,182,255,.18)', C.w, 5); pg(x, [A1, Mp, Np], 'rgba(255,216,74,.25)', null); sg(x, mix(Mp, Np, -0.18), mix(Mp, Np, 1.18), col, 6); dot(x, Mp, 11, C.y); dot(x, Np, 11, C.y);
      vlab(x, 'A', A1, c); vlab(x, 'B', B1, c); vlab(x, 'C', C1, c); vlab(x, 'M', Mp, c, C.y); vlab(x, 'N', Np, c, C.y);
      tx(x, `AM = ${fm(8 * t, 2)}   MB = ${fm(8 - 8 * t, 2)}   AB = 8`, L, 110, 28, C.w, 'left'); tx(x, `AN = ${fm(10 * s, 2)}   NC = ${fm(10 - 10 * s, 2)}   AC = 10`, L, 160, 28, C.w, 'left');
      tx(x, `AM / AB = ${fm(t, 2)}`, L, 260, 38, C.y, 'left', 800); tx(x, `AN / AC = ${fm(s, 2)}`, L, 320, 38, C.y, 'left', 800); tx(x, par ? 'Hai tỉ số bằng nhau' : 'Hai tỉ số khác nhau', L, 400, 32, col, 'left', 800); if (!S.k && S.show) tx(x, `MN / BC = ${fm(12 * t, 2)} / 12 = ${fm(t, 2)}`, L, 470, 30, C.b, 'left'); },
    p: 'Tỉ số của hai đoạn thẳng là tỉ số độ dài của chúng theo cùng một đơn vị đo. Định lí Thalès cho phép tính một đoạn thẳng khi biết ba đoạn còn lại trong tỉ lệ thức, dùng để đo gián tiếp khoảng cách.',
    ans: 'MN ∥ BC ⇔ AM/AB = AN/AC.<br>Với AM = 4 (AB = 8) thì AN = 5 (AC = 10), MN = 6 (BC = 12).' };
});

/* ---------- Đường trung bình của tam giác ---------- */
sim('duong-trung-binh', 'Định lí Thalès', '➖', 'Đường trung bình của tam giác', 'Nối trung điểm hai cạnh của tam giác: đoạn nối luôn song song với cạnh thứ ba và dài bằng nửa cạnh ấy, dù đỉnh A ở đâu', E => {
  const { S, x } = E, PB = [150, 470], PC = [750, 470], A = { p: 0 }; Object.assign(S, { ax: 330, go: 0, rot: 0 });
  const rot = (p, o, f) => { const c = Math.cos(f), s = Math.sin(f), d = [p[0] - o[0], p[1] - o[1]]; return [o[0] + d[0] * c - d[1] * s, o[1] + d[0] * s + d[1] * c]; };
  return { tt: 'Đoạn nối hai trung điểm có gì đặc biệt?',
    q: () => 'M là trung điểm của AB, N là trung điểm của AC; BC = 10. Kéo đỉnh A sang trái, sang phải. <b>Dự đoán: MN và BC có quan hệ gì về phương? Độ dài MN bằng bao nhiêu và có đổi khi A di chuyển không?</b>',
    c: () => 'MN là <b>đường trung bình</b> của tam giác ABC: <b>MN ∥ BC và MN = ½ BC</b> = 5, không phụ thuộc vị trí của A. Giải thích: quay tam giác AMN nửa vòng quanh N thì A trùng C, M đến vị trí M′; khi đó CM′ song song và bằng MB nên BMM′C là hình bình hành, suy ra MM′ ∥ BC và MM′ = BC, mà MN = ½ MM′. (Cũng có thể dùng định lí Thalès đảo vì AM/AB = AN/AC = ½.)',
    btns: () => [[S.go ? '↺ Quay tam giác AMN về' : '▶ Quay tam giác AMN quanh N', () => { S.go = 1 - S.go; }, 'pri']],
    extra: () => [E.sl('Vị trí đỉnh A', 170, 730, 10, 'ax', v => v < 300 ? 'lệch trái' : v > 600 ? 'lệch phải' : 'ở giữa'), E.sl('Quay hình', 0, 345, 15, 'rot', v => v + '°')],
    top: () => S.show ? 'MN ∥ BC · MN = 5 = ½ BC' : 'M, N là trung điểm của AB, AC',
    tick: dt => ease(A, 'p', S.go, dt, 0.7),
    draw() { const TF = spin(S, [450, 300]), PA = [S.ax, 110], Mp0 = mix(PA, PB, 0.5), Np0 = mix(PA, PC, 0.5), p = A.p * A.p * (3 - 2 * A.p), f = Math.PI * p, L = 1100, A1 = TF(PA), B1 = TF(PB), C1 = TF(PC), Mp = TF(Mp0), Np = TF(Np0), c = cen([A1, B1, C1]);
      pg(x, [A1, B1, C1], 'rgba(111,182,255,.18)', C.w, 5); if (p > 0) { const q = [PA, Mp0, Np0].map(v => TF(rot(v, Np0, f))); pg(x, q, 'rgba(95,208,138,.45)', C.g, 4); if (p >= 1) { sg(x, C1, q[1], C.g, 5, [10, 8]); dot(x, q[1], 10, C.g); vlab(x, 'M′', q[1], c, C.g); } }
      pg(x, [A1, Mp, Np], 'rgba(255,216,74,.22)', null); sg(x, Mp, Np, C.y, 7); dot(x, Mp, 11, C.y); dot(x, Np, 11, C.y);
      [[A1, Mp], [Mp, B1]].forEach(e => { const m = mix(e[0], e[1], 0.5); sg(x, [m[0] - 12, m[1] - 4], [m[0] + 12, m[1] + 4], C.r, 4); }); [[A1, Np], [Np, C1]].forEach(e => { const m = mix(e[0], e[1], 0.5); sg(x, [m[0] - 12, m[1] - 9], [m[0] + 12, m[1] + 1], C.r, 4); sg(x, [m[0] - 12, m[1] - 1], [m[0] + 12, m[1] + 9], C.r, 4); });
      vlab(x, 'A', A1, c); vlab(x, 'B', B1, c); vlab(x, 'C', C1, c); vlab(x, 'M', Mp, c, C.y); vlab(x, 'N', Np, c, C.y); { const mb = mix(B1, C1, 0.5), d = [mb[0] - c[0], mb[1] - c[1]], l = Math.hypot(d[0], d[1]); tx(x, 'BC = 10', mb[0] + d[0] / l * 36, mb[1] + d[1] / l * 36, 28, C.w); }
      tx(x, 'AM = MB', L, 130, 30, C.w, 'left'); tx(x, 'AN = NC', L, 180, 30, C.w, 'left'); tx(x, `MN = ${S.show ? '5' : '?'}`, L, 280, 44, C.y, 'left', 800); if (S.show) tx(x, 'MN ∥ BC', L, 350, 44, C.g, 'left', 800); },
    p: 'Đường trung bình của tam giác là đoạn thẳng nối trung điểm hai cạnh của tam giác. Mỗi tam giác có ba đường trung bình.',
    ans: 'MN ∥ BC, MN = ½ BC = 5 với mọi vị trí của A.' };
});

/* ---------- Tính chất đường phân giác của tam giác ---------- */
sim('duong-phan-giac', 'Định lí Thalès', '✴️', 'Đường phân giác của tam giác', 'Đường phân giác của góc A chia cạnh BC thành hai đoạn tỉ lệ với hai cạnh kề: kéo đỉnh A để so sánh hai tỉ số', E => {
  const { S, x } = E, PB = [150, 470], PC = [750, 470], U = 60; Object.assign(S, { ax: 300, rot: 0 });
  const g = () => { const PA = [S.ax, 120], ab = len(PA, PB), ac = len(PA, PC), D = mix(PB, PC, ab / (ab + ac)); return { PA, ab: ab / U, ac: ac / U, D, db: len(D, PB) / U, dc: len(D, PC) / U }; };
  return { tt: 'Chân đường phân giác chia cạnh đối diện theo tỉ số nào?',
    q: () => 'AD là đường phân giác của góc A (hai góc đánh dấu bằng nhau), D nằm trên BC. Kéo đỉnh A. <b>Dự đoán: D có phải là trung điểm của BC không? Tỉ số DB/DC bằng tỉ số của hai đoạn thẳng nào?</b>',
    c: () => { const q = g(); return `D chỉ là trung điểm của BC khi AB = AC. Nói chung, <b>DB/DC = AB/AC</b>: đường phân giác của một góc trong tam giác chia cạnh đối diện thành hai đoạn thẳng <b>tỉ lệ với hai cạnh kề</b> hai đoạn ấy. Ở đây DB/DC = ${fm(q.db, 2)}/${fm(q.dc, 2)} ≈ ${fm(q.db / q.dc, 2)} và AB/AC = ${fm(q.ab, 2)}/${fm(q.ac, 2)} ≈ ${fm(q.ab / q.ac, 2)}. Cạnh nào dài hơn thì đoạn kề với nó dài hơn.`; },
    extra: () => [E.sl('Vị trí đỉnh A', 200, 700, 10, 'ax', v => v < 440 ? 'gần B' : v > 460 ? 'gần C' : 'cách đều B và C'), E.sl('Quay hình', 0, 345, 15, 'rot', v => v + '°')],
    top: () => { const q = g(); return S.show ? `DB/DC = AB/AC ≈ ${fm(q.ab / q.ac, 2)}` : 'AD là đường phân giác của góc A'; },
    draw() { const TF = spin(S, [450, 300]), q = g(), PA = TF(q.PA), B1 = TF(PB), C1 = TF(PC), D1 = TF(q.D), c = cen([PA, B1, C1]), L = 880; pg(x, [PA, B1, C1], 'rgba(111,182,255,.18)', C.w, 5); arc(x, PA, B1, D1, 62, C.y, 'rgba(255,216,74,.35)'); arc(x, PA, D1, C1, 74, C.y, 'rgba(255,216,74,.2)'); sg(x, PA, D1, C.y, 6); sg(x, B1, D1, C.r, 8); sg(x, D1, C1, C.g, 8); dot(x, D1, 11, C.y);
      vlab(x, 'A', PA, c); vlab(x, 'B', B1, c); vlab(x, 'C', C1, c); vlab(x, 'D', D1, c, C.y);
      tx(x, `AB = ${fm(q.ab, 2)}`, L, 120, 32, C.w, 'left'); tx(x, `AC = ${fm(q.ac, 2)}`, L, 170, 32, C.w, 'left'); tx(x, `DB = ${fm(q.db, 2)}`, L, 250, 32, C.r, 'left', 800); tx(x, `DC = ${fm(q.dc, 2)}`, L, 300, 32, C.g, 'left', 800);
      tx(x, `DB / DC ≈ ${fm(q.db / q.dc, 2)}`, L, 400, 38, C.y, 'left', 800); if (S.show) tx(x, `AB / AC ≈ ${fm(q.ab / q.ac, 2)}`, L, 460, 38, C.y, 'left', 800); },
    p: 'Tính chất đường phân giác giúp tính độ dài các đoạn thẳng trên cạnh đối diện khi biết ba cạnh của tam giác.',
    note: 'Các độ dài và tỉ số được làm tròn đến hai chữ số thập phân.',
    ans: 'DB/DC = AB/AC.<br>Khi AB = AC (tam giác cân tại A) thì D là trung điểm của BC.' };
});
})();
