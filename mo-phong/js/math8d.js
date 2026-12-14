/* Toán 8 – bài toán hai xe gặp nhau, thể tích hình chóp (đong rồi đổ), sơ đồ nhận biết tứ giác, chồng hai tam giác, xác suất với vật 3D */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte;
const { ANS } = Lab.k, { tx, top } = Lab.k6, { SUB, GR, C, fm, pg, sg, dot, rc, sim, ang, arc, vlab, mix, cen } = Lab.km;
const D2R = Math.PI / 180, sm = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

/* ---------- Bài toán chuyển động: xe máy và ô tô 3D; cùng chiều, ngược chiều, quay lại gặp lần hai; chỉnh số phút đi sau ---------- */
sim('bai-toan-chuyen-dong', 'Phương trình bậc nhất một ẩn', '🚗', 'Bài toán hai xe gặp nhau', 'Xe máy và ô tô đi cùng chiều, ngược chiều, hoặc tới nơi rồi quay lại gặp lần hai; chỉnh xe nào đi sau bao nhiêu phút rồi xem xe chạy và đọc chỗ gặp trên đồ thị', E => {
  const { S, x, root } = E, A = { t: 0 }, RYW = 3.62, NMV = ['xe máy', 'ô tô']; Object.assign(S, { k: 0, run: 0, late: 1, dl: 60 }); let sig = '';
  const CS = [{ n: 'Đi cùng chiều', L: 240, st: 40, tmax: 7 }, { n: 'Đi ngược chiều', L: 180, st: 60, tmax: 5 }, { n: 'Quay lại, gặp lần 2', L: 180, st: 60, tmax: 9 }];
  const dly = i => S.late === i ? S.dl / 60 : 0, vv = i => i ? (S.k ? 50 : 60) : 40, refl = (d, L) => { const m = d % (2 * L); return m <= L ? m : 2 * L - m; };
  const d1 = t => 40 * Math.max(0, t - dly(0)), d2 = t => vv(1) * Math.max(0, t - dly(1));
  const p1 = t => S.k === 2 ? refl(d1(t), 180) : Math.min(d1(t), CS[S.k].L), p2 = t => S.k === 0 ? Math.min(d2(t), 240) : S.k === 1 ? Math.max(0, 180 - d2(t)) : 180 - refl(d2(t), 180);
  const meets = () => { const c = CS[S.k], m = [], f = t => p1(t) - p2(t); let t0 = Math.max(dly(0), dly(1)) + 0.02, f0 = f(t0); for (let t = t0 + 0.01; t <= c.tmax && m.length < (S.k === 2 ? 2 : 1); t += 0.01) { const f1 = f(t); if (f0 * f1 < 0) { const tm = t - 0.01 + 0.01 * f0 / (f0 - f1); m.push([tm, p1(tm)]); } f0 = f1; } return m; };
  const tE = () => { const m = meets(); return m.length ? Math.min(CS[S.k].tmax, m[m.length - 1][0] + 0.8) : 5; };
  const rst = () => { A.t = 0; S.run = 0; }, sync = () => { const s = S.k + '|' + S.late + '|' + S.dl; if (s !== sig) { sig = s; rst(); } };
  const ex = i => { const d = dly(i); return d ? `${vv(i)}(t − ${fm(d, 2)})` : `${vv(i)}t`; }, dsen = () => S.dl ? `${S.late ? 'Ô tô' : 'Xe máy'} xuất phát sau <b>${S.dl} phút</b> (${fm(S.dl / 60, 2)} giờ).` : 'Hai xe xuất phát cùng lúc.';
  /* mô hình 3D */
  const ms = c => new T.MeshStandardMaterial({ color: c, roughness: 0.5 }), bx = (g, w, h, d, m, px, py, pz = 0, rz = 0) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(px, py, pz); b.rotation.z = rz; g.add(b); return b; }, wh = (g, r, w, px, pz) => { [[r, w, 0x8d97ad], [r * 0.5, w + 0.03, 0xeef1f7]].forEach(q => { const m = new T.Mesh(new T.CylinderGeometry(q[0], q[0], q[1], 24), ms(q[2])); m.rotation.x = Math.PI / 2; m.position.set(px, r, pz); g.add(m); }); };
  const car = new T.Group(); { const y = ms(0xffd84a); bx(car, 1.1, 0.26, 0.5, y, 0, 0.3); bx(car, 0.56, 0.24, 0.44, ms(0xbfe3ff), -0.06, 0.55); bx(car, 0.58, 0.04, 0.46, y, -0.06, 0.69); bx(car, 0.04, 0.1, 0.4, ms(0xffffff), 0.55, 0.32); bx(car, 0.04, 0.08, 0.4, ms(0xff6a5a), -0.55, 0.34); [[0.34, 0.24], [0.34, -0.24], [-0.34, 0.24], [-0.34, -0.24]].forEach(p => wh(car, 0.15, 0.1, p[0], p[1])); }
  const bike = new T.Group(); { const b = ms(0x6fb6ff), gr = ms(0xcfd5dd), sk = ms(0xf3d2b0), sh = ms(0xff7a6a), pt = ms(0x7f8fd0); wh(bike, 0.2, 0.09, 0.46, 0); wh(bike, 0.2, 0.09, -0.44, 0); bx(bike, 0.5, 0.07, 0.24, b, 0.04, 0.3); bx(bike, 0.56, 0.26, 0.24, b, -0.36, 0.46); bx(bike, 0.5, 0.08, 0.22, ms(0xb07a4a), -0.34, 0.63); bx(bike, 0.09, 0.56, 0.26, b, 0.34, 0.56, 0, 0.3); bx(bike, 0.06, 0.3, 0.06, gr, 0.42, 0.34, 0, 0.3); bx(bike, 0.34, 0.05, 0.12, b, 0.46, 0.43); bx(bike, 0.07, 0.07, 0.5, gr, 0.25, 0.86); const hl = new T.Mesh(new T.SphereGeometry(0.07, 14, 10), ms(0xfff2a8)); hl.position.set(0.36, 0.74, 0); bike.add(hl); bx(bike, 0.34, 0.08, 0.08, gr, -0.5, 0.3, 0.17); bx(bike, 0.22, 0.42, 0.26, sh, -0.24, 0.9, 0, -0.18); [-0.15, 0.15].forEach(z => { bx(bike, 0.4, 0.07, 0.07, sh, 0.02, 0.95, z, -0.42); bx(bike, 0.34, 0.11, 0.1, pt, -0.08, 0.68, z * 0.8, -0.1); bx(bike, 0.1, 0.34, 0.1, pt, 0.08, 0.5, z * 0.8, -0.15); }); const hd = new T.Mesh(new T.SphereGeometry(0.12, 16, 12), sk); hd.position.set(-0.17, 1.22, 0); const hm = new T.Mesh(new T.SphereGeometry(0.15, 18, 12, 0, 6.3, 0, 1.75), ms(0xffffff)); hm.position.set(-0.18, 1.25, 0); bike.add(hd, hm); }
  car.scale.setScalar(1.15); bike.scale.setScalar(0.82); root.add(car, bike);
  return { tt: () => ['Ô tô có đuổi kịp xe máy không, khi nào?', 'Khi nào hai xe gặp nhau?', 'Khi nào hai xe gặp nhau lần thứ hai?'][S.k],
    chips: () => CS.map((c, i) => [c.n, () => { S.k = i; S.late = 1; S.dl = i ? 0 : 60; S.show = false; }, S.k === i ? 'on' : '']),
    q: () => { sync(); return ['Xe máy (40 km/h) và ô tô (60 km/h) cùng đi từ A, cùng chiều. ' + dsen() + ' Gọi t (giờ) là thời gian tính từ lúc xe đi trước xuất phát. <b>Dự đoán: ô tô có đuổi kịp xe máy không, sau bao lâu, cách A bao nhiêu km? Phương trình là gì?</b>',
      'A và B cách nhau 180 km. Xe máy đi từ A về B (40 km/h), ô tô đi từ B về A (50 km/h). ' + dsen() + ' Gọi t (giờ) là thời gian tính từ lúc xe đi trước xuất phát. <b>Dự đoán: sau bao lâu hai xe gặp nhau? Lúc gặp, tổng quãng đường hai xe đã đi bằng bao nhiêu?</b>',
      'A và B cách nhau 180 km. Xe máy đi từ A (40 km/h), ô tô đi từ B (50 km/h), ngược chiều nhau. ' + dsen() + ' Gặp nhau rồi hai xe đi tiếp, tới nơi thì quay lại ngay. <b>Dự đoán: đến lúc gặp nhau lần thứ hai, hai xe đã đi tổng cộng mấy lần quãng đường AB? Khi đó là sau bao lâu?</b>'][S.k]; },
    c: () => { const m = meets(), e1 = ex(0), e2 = ex(1), at = i => `<b>t ≈ ${fm(m[i][0], 2)} giờ</b>, cách A <b>${fm(m[i][1], 1)} km</b>`;
      if (S.k === 0) return m.length ? `Xe máy đi được ${e1} (km), ô tô đi được ${e2} (km). Đi cùng chiều, ô tô đuổi kịp khi hai quãng đường bằng nhau: <b>${e1} = ${e2}</b> ⇔ ${at(0)}. Trên đồ thị, đó là giao điểm của hai đường. Xe đi sau càng muộn thì càng lâu mới đuổi kịp.` : `Ô tô đi nhanh hơn mà lại không xuất phát sau xe máy nên luôn ở phía trước: <b>hai xe không gặp nhau</b> trên đường. Giải ${e1} = ${e2} sẽ ra giá trị t không thỏa mãn điều kiện của bài toán, vì vậy giải xong phải đối chiếu điều kiện.`;
      if (S.k === 1) return `Xe máy đi được ${e1} (km), ô tô đi được ${e2} (km). Đi ngược chiều, hai xe gặp nhau khi <b>tổng hai quãng đường bằng AB</b>: <b>${e1} + ${e2} = 180</b> ⇔ ${at(0)}. Khi cả hai xe cùng chạy, mỗi giờ chúng lại gần nhau thêm 40 + 50 = 90 km.`;
      return `Lần 1: ${e1} + ${e2} = 180 ⇔ t ≈ ${fm(m[0][0], 2)} giờ. Đến lần gặp thứ hai, hai xe đã đi tổng cộng <b>3 lần AB</b> (mỗi xe đi hết phần còn lại của AB, rồi cả hai cùng đi thêm một AB nữa để lại gần nhau): <b>${e1} + ${e2} = 3 · 180</b> ⇔ ${at(1)}.`; },
    btns: () => [[S.run ? '⏸ Dừng' : A.t >= tE() ? '✔ Đã chạy xong' : '▶ Cho hai xe chạy', () => { if (A.t < tE()) S.run = 1 - S.run; }, 'pri'], ['↺ Về điểm xuất phát', rst], ['⇄ Xe đi sau: ' + NMV[S.late], () => { S.late = 1 - S.late; }]],
    extra: () => [E.sl('Xe đi sau xuất phát muộn', 0, 90, 15, 'dl', v => v + ' phút')],
    top: () => `t = ${fm(A.t, 2)} giờ · xe máy cách A ${fm(p1(A.t), 0)} km · ô tô cách A ${fm(p2(A.t), 0)} km`,
    tick(dt) { sync(); if (!S.run) return false; const e = tE(); A.t = Math.min(e, A.t + dt * (S.k === 2 ? 0.8 : 0.55)); if (A.t >= e) { S.run = 0; E.paint(); } return true; },
    draw() { sync(); const c = CS[S.k], t = A.t, s1 = p1(t), s2 = p2(t), RX = s => 130 + s / c.L * 1140, KY = 455, WX = s => RX(s) / 100 - 7;
      bike.position.set(WX(s1), 4.9, 0.3); bike.rotation.y = S.k === 2 && d1(t) % 360 >= 180 ? Math.PI : 0; car.position.set(WX(s2), 3.58, 0.3); car.rotation.y = S.k === 0 || (S.k === 2 && d2(t) % 360 >= 180) ? 0 : Math.PI;
      sg(x, [RX(0), KY], [RX(c.L), KY], C.d, 4); for (let s = 0; s <= c.L; s += c.st / 2) { sg(x, [RX(s), KY - 8], [RX(s), KY + 8], C.d, 3); tx(x, s + (s === c.L ? ' km' : ''), RX(s), KY + 24, 20, C.d); } tx(x, 'A', RX(0) - 40, KY, 30, C.w, 'center', 800); if (S.k) tx(x, 'B', RX(c.L) + 40, KY, 30, C.w, 'center', 800);
      const ox = 200, oy = 310, gw = 780, gh = 220, G = (a, b) => [ox + a / c.tmax * gw, oy - b / c.L * gh]; for (let i = 0; i <= c.tmax; i++) { sg(x, G(i, 0), G(i, c.L), i ? C.grid : C.w, i ? 2 : 4); if (i) tx(x, String(i), G(i, 0)[0], oy + 18, 20, C.d); } for (let s = 0; s <= c.L; s += c.st) { sg(x, G(0, s), G(c.tmax, s), s ? C.grid : C.w, s ? 2 : 4); if (s) tx(x, String(s), ox - 12, G(0, s)[1], 20, C.d, 'right'); }
      tx(x, 't (giờ)', G(c.tmax, 0)[0] + 54, oy, 24, C.w); tx(x, 'cách A (km)', ox + 30, G(0, c.L)[1] - 22, 24, C.w);
      const path = (f, col) => { if (t <= 0) return; x.strokeStyle = col; x.lineWidth = 6; x.lineJoin = 'round'; x.beginPath(); for (let u = 0; ; u = Math.min(t, u + 0.05)) { const p = G(u, f(u)); u ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); if (u >= t) break; } x.stroke(); };
      path(p1, C.b); path(p2, C.y); const m = meets();
      m.forEach((q, i) => { if (t < q[0]) return; const p = G(q[0], q[1]); sg(x, p, G(q[0], 0), C.r, 3, [8, 8]); sg(x, p, G(0, q[1]), C.r, 3, [8, 8]); dot(x, p, 12, C.r); tx(x, m.length > 1 ? 'gặp lần ' + (i + 1) : 'gặp nhau', p[0] + 22, p[1], 24, C.r, 'left', 800); });
      const L = 1012; tx(x, 'xe máy đi được ' + ex(0), L, 106, 24, C.b, 'left', 700); tx(x, 'ô tô đi được ' + ex(1), L, 146, 24, C.y, 'left', 700); tx(x, S.dl ? NMV[S.late] + ' đi sau ' + S.dl + ' phút' : 'xuất phát cùng lúc', L, 190, 24, C.d, 'left');
      if (S.show) (S.k === 0 ? [m.length ? `${ex(0)} = ${ex(1)}` : 'Hai xe không gặp nhau'] : S.k === 1 ? [`${ex(0)} + ${ex(1)} = 180`] : ['Lần 1: tổng = 180', 'Lần 2: tổng = 3 · 180']).forEach((s, i) => tx(x, s, L, 240 + i * 40, 26, C.w, 'left', 800)); },
    p: 'Chuyển động đều có s = v · t. Đi cùng chiều thì so sánh hai quãng đường; đi ngược chiều thì cộng hai quãng đường. Xe đi sau a giờ thì thời gian nó đã đi là t − a. Thời điểm gặp nhau vừa là nghiệm của phương trình, vừa là hoành độ giao điểm của hai đồ thị.',
    note: 'Bấm "Xe đi sau" để đổi xe xuất phát muộn, kéo thanh để chỉnh số phút. Đồ thị vẽ khoảng cách từ mỗi xe tới A theo thời gian; đường gấp khúc là lúc xe quay đầu.',
    ans: 'Cùng chiều, ô tô đi sau 60 phút: 40t = 60(t − 1), t = 3 giờ, cách A 120 km; đi sau 30 phút: t = 1,5 giờ, cách A 60 km.<br>Ngược chiều, cùng lúc: 40t + 50t = 180, t = 2 giờ, cách A 80 km.<br>Gặp lần 2, cùng lúc: 40t + 50t = 540, t = 6 giờ, cách A 120 km.' };
});

/* ---------- Thể tích hình chóp: đong đầy rồi mới nghiêng bình đổ sang hộp ---------- */
Lab.register({
  id: 'the-tich-hinh-chop', subject: SUB, group: GR + 'Hình chóp đều', icon: '💧', title: 'Thể tích hình chóp', desc: 'Đong đầy nước vào bình hình chóp tứ giác đều, rồi nhấc bình nghiêng đổ sang hộp cùng đáy, cùng chiều cao: mấy lần thì đầy hộp?',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { show: false, n: 0, full: 0 }, A = { ph: 0, q: 0 }, a = 3.2, h = 3.6, Y0 = 4.0, XP = -3.8, XB = 3.2, TILT = -105 * D2R, PX = XB - 3.1, PY = Y0 + h + 2.5;
    const gl = () => new T.MeshStandardMaterial({ color: 0xcfe2ff, roughness: 0.2, transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false }), wm = () => new T.MeshStandardMaterial({ color: 0x3f8fe8, roughness: 0.3, transparent: true, opacity: 0.78 }), lm = new T.LineBasicMaterial({ color: 0xffffff });
    const G = new T.Group(), pyr = new T.Mesh(new T.ConeGeometry(a / Math.SQRT2, h, 4, 1, true), gl()); pyr.rotation.set(Math.PI, Math.PI / 4, 0); pyr.position.y = h / 2; pyr.add(new T.LineSegments(new T.EdgesGeometry(new T.ConeGeometry(a / Math.SQRT2, h, 4)), lm));
    const pw = new T.Mesh(new T.ConeGeometry(a / Math.SQRT2 * 0.97, h * 0.97, 4), wm()); pw.rotation.set(Math.PI, Math.PI / 4, 0); G.add(pw, pyr);
    const bg = new T.BoxGeometry(a, h, a), bx = new T.Mesh(bg, gl()); bx.position.set(XB, Y0 + h / 2, 0); bx.add(new T.LineSegments(new T.EdgesGeometry(bg), lm)); const bw = new T.Mesh(new T.BoxGeometry(a * 0.97, 1, a * 0.97), wm());
    const jet = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 1, 10), wm());
    root.add(Lab.box(14, 0.2, 5, M(0x39456b, 0.8), 0, Y0 - 0.1, 0, 0.04), bw, jet, G, bx); pyr.renderOrder = bx.renderOrder = 2;
    ctx.label('Hộp cùng đáy, cùng chiều cao', V(XB, Y0 - 0.7, 0)); ctx.label('Bình hình chóp', V(XP, Y0 - 0.7, 0)); const lb = top(ctx);
    const act = () => { if (A.ph || S.n >= 3) return; A.ph = S.full ? 2 : 1; A.q = 0; };
    function paint() {
      lead(hud, paint, S, [], 'Hai bình có đáy là hai hình vuông bằng nhau và có cùng chiều cao',
        'Bình bên trái là hình chóp tứ giác đều (đặt ngược, đỉnh ở dưới), bình bên phải là hình hộp có cùng đáy và cùng chiều cao. Mỗi lượt gồm hai việc tách rời: <b>đong đầy</b> bình hình chóp, rồi <b>đổ</b> hết sang hộp. <b>Dự đoán: phải đổ mấy lần thì hộp vừa đầy? Hai lần hay ba lần?</b>',
        'Đổ đúng <b>3 lần</b> thì hộp đầy, nên thể tích hình chóp bằng <b>một phần ba</b> thể tích hình hộp (lăng trụ) có cùng đáy và cùng chiều cao: <b>V = ⅓ · S · h</b>, với S là diện tích đáy và h là chiều cao. Công thức này dùng cho cả hình chóp tam giác đều và hình chóp tứ giác đều.',
        [[S.n >= 3 ? '✔ Hộp đã đầy' : A.ph === 1 ? '… đang đong' : A.ph === 2 ? '… đang đổ' : S.full ? '▶ Đổ sang hộp (lần ' + (S.n + 1) + ')' : '🚰 Đong đầy bình hình chóp', act, 'pri'], ['↺ Làm lại', () => { S.n = 0; S.full = 0; A.ph = 0; A.q = 0; }]]); }
    ctx.view([0, 10.5, 27], [0, 6.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Thể tích hình chóp', GR + 'Hình chóp đều');
    ui.p(P, 'Đây là thí nghiệm kiểm chứng công thức thể tích hình chóp, có thể làm thật với hộp và hình chóp bằng nhựa trong, dùng nước hoặc cát.');
    ui.note(P, 'Khi bình nghiêng, nước trong bình được vẽ đơn giản (không vẽ mặt nước nằm ngang).');
    Lab.details(P, ANS, 'Đổ 3 lần thì đầy: V<sub>chóp</sub> = ⅓ · V<sub>hộp</sub> = ⅓ · S · h.<br>Ví dụ đáy vuông cạnh 3, chiều cao 4: V = ⅓ · 9 · 4 = 12.');
    paint(); let was = -1;
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); let fp = S.full, lv = S.n / 3, mv = 0, tl = 0, flow = 0;
      if (A.ph === 1) { A.q = Math.min(1, A.q + dt / 1.8); fp = A.q; if (A.q >= 1) { A.ph = 0; S.full = 1; } }
      else if (A.ph === 2) { A.q = Math.min(1, A.q + dt / 5.5); const q = A.q, back = sm((q - 0.8) / 0.2); mv = sm(q / 0.25) * (1 - back); tl = sm((q - 0.25) / 0.2) * (1 - back); flow = clamp((q - 0.45) / 0.3, 0, 1); fp = 1 - flow; lv = (S.n + flow) / 3; if (q >= 1) { A.ph = 0; S.full = 0; S.n++; } }
      if (A.ph !== was) { was = A.ph; paint(); }
      const s = Math.cbrt(Math.max(fp, 0)), gx = lerp(XP, PX, mv), gy = lerp(Y0, PY, mv), rz = TILT * tl; G.position.set(gx, gy, 0); G.rotation.z = rz;
      pw.visible = s > 0.02; pw.scale.setScalar(Math.max(s, 0.02)); pw.position.y = s * h * 0.97 / 2;
      bw.visible = lv > 0.005; bw.scale.y = Math.max(lv * h * 0.985, 0.01); bw.position.set(XB, Y0 + lv * h * 0.985 / 2, 0);
      const pouring = A.ph === 2 && flow > 0 && flow < 1, filling = A.ph === 1 && A.q < 1; jet.visible = pouring || filling;
      if (pouring) { const c = Math.cos(rz), sn = Math.sin(rz), jx = gx + a / 2 * c - h * sn, jy = gy + a / 2 * sn + h * c, by = Y0 + lv * h; jet.position.set(jx, (jy + by) / 2, 0); jet.scale.y = Math.max(jy - by, 0.01); }
      if (filling) { const ty = Y0 + h + 2.4, by = Y0 + s * h; jet.position.set(XP, (ty + by) / 2, 0); jet.scale.y = ty - by; }
      lb.el.textContent = (A.ph === 1 ? 'Đang đong nước vào bình hình chóp' : A.ph === 2 ? 'Đang đổ sang hộp' : S.full ? 'Bình hình chóp đã đầy' : `Đã đổ ${S.n} lần`) + (S.show ? ` · mực nước trong hộp: ${S.n}/3 chiều cao` : ''); } };
  },
});

/* ---------- Sơ đồ nhận biết các loại tứ giác: thêm từng dấu hiệu để hình biến đổi ---------- */
sim('tu-giac-dac-biet', 'Tứ giác', '🔷', 'Biến đổi tứ giác', 'Đi theo sơ đồ nhận biết: từ tứ giác, thêm từng dấu hiệu để thành hình thang, hình bình hành, hình chữ nhật, hình thoi, hình vuông', E => {
  const { S, x } = E, NM = ['Tứ giác', 'Hình thang', 'Hình thang cân', 'Hình thang vuông', 'Hình bình hành', 'Hình chữ nhật', 'Hình thoi', 'Hình vuông'], SN = ['Tứ giác', 'Hình thang', 'Thang cân', 'Thang vuông', 'Bình hành', 'Chữ nhật', 'Hình thoi', 'Hình vuông'];
  const SHP = [[[230, 150], [560, 110], [660, 450], [140, 420]], [[300, 160], [520, 160], [660, 440], [140, 440]], [[250, 160], [550, 160], [660, 440], [140, 440]], [[140, 160], [480, 160], [660, 440], [140, 440]], [[250, 170], [670, 170], [560, 440], [140, 440]], [[160, 170], [640, 170], [640, 440], [160, 440]], [[310, 140], [650, 140], [490, 440], [150, 440]], [[235, 120], [565, 120], [565, 450], [235, 450]]];
  const COL = ['rgba(197,155,255,.35)', 'rgba(95,208,138,.35)', 'rgba(95,208,138,.5)', 'rgba(95,208,138,.5)', 'rgba(111,182,255,.4)', 'rgba(255,150,200,.45)', 'rgba(111,182,255,.6)', 'rgba(255,122,106,.55)'];
  const K3 = [['hai cạnh kề bằng nhau', { eq: [[2, 3]] }], ['hai đường chéo vuông góc', { dg: 'perp' }], ['một đường chéo là đường phân giác của một góc', { dg: 'bis' }]], R2 = [['một góc vuông', { ra: [3] }], ['hai đường chéo bằng nhau', { dg: 'eq' }]];
  const EDG = [[0, 1, [['một cặp cạnh đối song song', { par: [0] }]]],
    [0, 4, [['các cạnh đối song song', { par: [0, 1] }], ['các cạnh đối bằng nhau', { eq: [[0, 2], [1, 3]] }], ['một cặp cạnh đối vừa song song vừa bằng nhau', { par: [0], eq: [[0, 2]] }], ['các góc đối bằng nhau', { ea: [[0, 2], [1, 3]] }], ['hai đường chéo cắt nhau tại trung điểm của mỗi đường', { dg: 'mid' }]]],
    [0, 5, [['ba góc vuông', { ra: [0, 2, 3] }]]],
    [1, 2, [['hai góc kề một đáy bằng nhau', { par: [0], ea: [[2, 3]] }], ['hai đường chéo bằng nhau', { par: [0], dg: 'eq' }]]],
    [1, 3, [['một góc vuông', { par: [0], ra: [3] }]]], [2, 5, [['một góc vuông', { ra: [3] }]]], [4, 5, R2], [4, 6, K3], [5, 7, K3], [6, 7, R2]];
  const MP = [[1130, 96], [930, 186], [822, 296], [1012, 296], [1296, 186], [1130, 406], [1300, 330], [1130, 516]];
  Object.assign(S, { m: 0, e: -1, si: 0 }); let Pc = SHP[0].map(p => p.slice());
  const out = () => EDG.map((e, i) => [e, i]).filter(q => q[0][0] === S.m), sent = e => `${NM[e[0]]} có ${e[2].map(s => s[0]).join('; hoặc có ')} là <b>${NM[e[1]].toLowerCase()}</b>.`;
  const go = i => { S.e = i; S.si = 0; S.m = EDG[i][1]; S.show = false; };
  const tick = (a, b, n, col = C.r) => { const m = mix(a, b, 0.5), d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]) || 1, u = [d[0] / l, d[1] / l]; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 9, q = [m[0] + u[0] * o, m[1] + u[1] * o]; sg(x, [q[0] - u[1] * 13, q[1] + u[0] * 13], [q[0] + u[1] * 13, q[1] - u[0] * 13], col, 4); } };
  const chev = (a, b, n) => { const m = mix(a, b, 0.5), d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]) || 1, u = [d[0] / l, d[1] / l]; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 14, q = [m[0] + u[0] * (o + 8), m[1] + u[1] * (o + 8)]; sg(x, [q[0] - u[0] * 16 - u[1] * 11, q[1] - u[1] * 16 + u[0] * 11], q, C.y, 4); sg(x, [q[0] - u[0] * 16 + u[1] * 11, q[1] - u[1] * 16 - u[0] * 11], q, C.y, 4); } };
  const sq = (p, a, b, z = 26) => { const un = v => { const d = [v[0] - p[0], v[1] - p[1]], l = Math.hypot(d[0], d[1]) || 1; return [d[0] / l * z, d[1] / l * z]; }, u = un(a), v = un(b); pg(x, [p, [p[0] + u[0], p[1] + u[1]], [p[0] + u[0] + v[0], p[1] + u[1] + v[1]], [p[0] + v[0], p[1] + v[1]]], 'rgba(255,122,106,.7)', C.k, 2); };
  return { tt: () => S.m === 3 || S.m === 7 ? 'Có những cách nào để nhận biết ' + NM[S.m].toLowerCase() + '?' : 'Thêm điều kiện gì thì ' + NM[S.m].toLowerCase() + ' thành hình đặc biệt hơn?',
    chips: () => SN.map((n, i) => [n, () => { S.m = i; S.e = -1; S.show = false; }, S.m === i ? 'on' : '']),
    q: () => { const o = out(); return o.length ? `Đang có <b>${NM[S.m].toLowerCase()}</b> ABCD. <b>Dự đoán: thêm điều kiện gì thì nó trở thành ${o.map(q => NM[q[0][1]].toLowerCase()).join(', ')}?</b> Bấm nút mũi tên để kiểm chứng; nếu có nhiều dấu hiệu, bấm "Dấu hiệu khác".` : `Đã tới <b>${NM[S.m].toLowerCase()}</b>. <b>Dự đoán: có thể đi tới ${NM[S.m].toLowerCase()} từ những hình nào, bằng dấu hiệu gì?</b>`; },
    c: () => { const o = out(); return (o.length ? o.map(q => sent(q[0])) : EDG.filter(e => e[1] === S.m).map(sent)).join(' '); },
    btns: () => { const b = out().map(q => ['→ ' + NM[q[0][1]], () => go(q[1]), 'pri']); if (S.e >= 0 && EDG[S.e][2].length > 1) b.push([`↻ Dấu hiệu khác (${S.si + 1}/${EDG[S.e][2].length})`, () => { S.si = (S.si + 1) % EDG[S.e][2].length; }]); b.push(['↺ Về tứ giác', () => { S.m = 0; S.e = -1; }]); return b; },
    top: () => NM[S.m] + (S.e >= 0 ? ' · ' + NM[EDG[S.e][0]].toLowerCase() + ' có ' + EDG[S.e][2][S.si][0] : ''),
    tick(dt) { const t = SHP[S.m], k = Math.min(1, dt * 4.5); let mv = false; Pc.forEach((p, i) => [0, 1].forEach(j => { const d = t[i][j] - p[j]; if (Math.abs(d) > 0.3) { p[j] += d * k; mv = true; } else p[j] = t[i][j]; })); return mv; },
    draw() { const q = Pc, c = cen(q), mk = S.e >= 0 ? EDG[S.e][2][S.si][1] : {}, done = q.every((p, i) => Math.abs(p[0] - SHP[S.m][i][0]) < 2 && Math.abs(p[1] - SHP[S.m][i][1]) < 2);
      pg(x, q, COL[S.m], null);
      if (done) { (mk.ea || []).forEach((g, gi) => g.forEach(v => { const a = q[(v + 3) % 4], b = q[(v + 1) % 4]; arc(x, q[v], a, b, 46, C.k, gi ? 'rgba(95,208,138,.8)' : 'rgba(255,216,74,.8)'); if (gi) arc(x, q[v], a, b, 36, C.k); }));
        (mk.ra || []).forEach(v => sq(q[v], q[(v + 3) % 4], q[(v + 1) % 4]));
        if (mk.dg) { const A0 = q[0], B0 = q[1], C0 = q[2], D0 = q[3], d1 = [C0[0] - A0[0], C0[1] - A0[1]], d2 = [D0[0] - B0[0], D0[1] - B0[1]], t = ((B0[0] - A0[0]) * d2[1] - (B0[1] - A0[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0]), O = [A0[0] + d1[0] * t, A0[1] + d1[1] * t];
          sg(x, A0, C0, C.y, 4, [12, 8]); sg(x, B0, D0, C.y, 4, [12, 8]);
          if (mk.dg === 'eq') { tick(A0, mix(A0, C0, 0.5), 1); tick(B0, mix(B0, D0, 0.5), 1); tx(x, 'AC = BD', c[0], q[2][1] + 34, 24, C.y, 'center', 700); }
          if (mk.dg === 'mid') { tick(A0, O, 1); tick(O, C0, 1); tick(B0, O, 2); tick(O, D0, 2); dot(x, O, 7, C.y); }
          if (mk.dg === 'perp') sq(O, A0, B0, 22);
          if (mk.dg === 'bis') { arc(x, A0, B0, C0, 58, C.k, 'rgba(255,216,74,.8)'); arc(x, A0, C0, D0, 58, C.k, 'rgba(255,216,74,.8)'); } }
        (mk.par || []).forEach(pi => pi ? (chev(q[3], q[0], 2), chev(q[2], q[1], 2)) : (chev(q[0], q[1], 1), chev(q[3], q[2], 1)));
        (mk.eq || []).forEach((g, gi) => g.forEach(si => tick(q[si], q[(si + 1) % 4], gi + 1))); }
      pg(x, q, null, C.w, 5); ['A', 'B', 'C', 'D'].forEach((n, i) => vlab(x, n, q[i], c));
      tx(x, NM[S.m], 400, 52, 40, C.y, 'center', 800);
      if (S.e >= 0) { tx(x, NM[EDG[S.e][0]] + ' có ' + EDG[S.e][2][S.si][0], 400, 512, 22, C.w, 'center', 700); tx(x, '→ ' + NM[S.m].toLowerCase(), 400, 548, 26, C.g, 'center', 800); }
      EDG.forEach((e, i) => sg(x, MP[e[0]], MP[e[1]], i === S.e ? C.g : 'rgba(255,255,255,.3)', i === S.e ? 6 : 3));
      MP.forEach((p, i) => { x.font = '700 20px sans-serif'; const w = x.measureText(NM[i]).width + 24, on = i === S.m; rc(x, p[0] - w / 2, p[1] - 19, w, 38, on ? C.y : '#1d2a52', on ? C.w : C.d, on ? 4 : 2); tx(x, NM[i], p[0], p[1] + 1, 20, on ? C.k : C.w, 'center', 700); }); },
    head: 'Sơ đồ nhận biết các loại tứ giác',
    p: 'Sơ đồ bên phải cho biết đang ở hình nào và vừa đi theo mũi tên nào. Mỗi mũi tên là một hoặc nhiều dấu hiệu nhận biết; các kí hiệu trên hình (gạch bằng nhau, mũi tên song song, ô vuông góc vuông, đường chéo) minh họa dấu hiệu đang xét.',
    note: 'Bấm tên hình ở hàng trên cùng để nhảy thẳng tới hình đó. Hình vẽ chuyển dần sang hình mới sau mỗi lần bấm.',
    ans: '<b>Hình thang:</b> tứ giác có một cặp cạnh đối song song.<br><b>Hình thang cân:</b> hình thang có hai góc kề một đáy bằng nhau; hoặc có hai đường chéo bằng nhau.<br><b>Hình thang vuông:</b> hình thang có một góc vuông.<br><b>Hình bình hành:</b> tứ giác có các cạnh đối song song; các cạnh đối bằng nhau; một cặp cạnh đối vừa song song vừa bằng nhau; các góc đối bằng nhau; hai đường chéo cắt nhau tại trung điểm mỗi đường.<br><b>Hình chữ nhật:</b> tứ giác có ba góc vuông; hình thang cân có một góc vuông; hình bình hành có một góc vuông hoặc có hai đường chéo bằng nhau.<br><b>Hình thoi:</b> hình bình hành có hai cạnh kề bằng nhau; có hai đường chéo vuông góc; có một đường chéo là đường phân giác của một góc.<br><b>Hình vuông:</b> hình chữ nhật có hai cạnh kề bằng nhau, có hai đường chéo vuông góc, hoặc có một đường chéo là phân giác của một góc; hình thoi có một góc vuông hoặc có hai đường chéo bằng nhau.' };
});

/* ---------- Hai tam giác có đồng dạng không: kéo chồng lên nhau rồi phóng to, thu nhỏ ---------- */
sim('chong-tam-giac', 'Hình đồng dạng', '🔍', 'Hai tam giác có đồng dạng không?', 'Kéo tam giác vàng chồng lên tam giác xanh, xoay, lật rồi phóng to hoặc thu nhỏ: trùng khít được thì đồng dạng, không thì không đồng dạng', E => {
  const { S, x, ctx, root } = E, B0 = [[250, 150], [130, 450], [520, 450]], HOME = [990, 300];
  const PR = [{ src: B0, k0: 0.8, r0: 60, f0: 0, ok: 1, how: 'xoay 300°, phóng to 1,25 lần' }, { src: [[310, 150], [130, 450], [520, 450]], k0: 0.8, r0: 30, f0: 0, ok: 0 }, { src: B0, k0: 1.25, r0: 135, f0: 1, ok: 1, how: 'lật hình, xoay 135°, thu nhỏ còn 0,8' }, { src: [[250, 220], [130, 450], [520, 450]], k0: 1.25, r0: 0, f0: 0, ok: 0 }];
  Object.assign(S, { k: 0, rot: 0, sc: 1, fl: 0 }); let pos = HOME.slice(), drag = null, fit = false;
  const rt = (p, d) => { const f = d * D2R, c = Math.cos(f), s = Math.sin(f); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
  const base = () => { const pr = PR[S.k], c = cen(pr.src); return pr.src.map(p => rt([(p[0] - c[0]) * (pr.f0 ? -1 : 1) * pr.k0, (p[1] - c[1]) * pr.k0], pr.r0)); };
  const cur = () => base().map(p => { const q = rt([p[0] * (S.fl ? -1 : 1) * S.sc, p[1] * S.sc], S.rot); return [q[0] + pos[0], q[1] + pos[1]]; });
  const chk = snap => { const Y = cur(), used = []; let dx = 0, dy = 0, ok = true; Y.forEach(p => { let bi = -1, bd = 26; B0.forEach((b, i) => { const d = Math.hypot(b[0] - p[0], b[1] - p[1]); if (d < bd && !used.includes(i)) { bd = d; bi = i; } }); if (bi < 0) ok = false; else { used.push(bi); dx += B0[bi][0] - p[0]; dy += B0[bi][1] - p[1]; } }); if (ok && snap) { pos[0] += dx / 3; pos[1] += dy / 3; } fit = ok; };
  const rst = () => { pos = HOME.slice(); S.rot = 0; S.sc = 1; S.fl = 0; fit = false; };
  const ray = new T.Raycaster(), ndc = new T.Vector2(), plane = new T.Plane(V(0, 0, 1), 0), hit = V();
  const at = e => { const r = ctx.dom.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, ctx.camera); if (!ray.ray.intersectPlane(plane, hit)) return null; root.worldToLocal(hit); return [(hit.x + 7) * 100, (6.45 + 2.9 - hit.y) * 100]; };
  const near = p => { const c = cen(cur()); return Math.hypot(p[0] - c[0], p[1] - c[1]) < 170; };
  const down = e => { const p = at(e); if (!p || !near(p)) return; drag = [p[0] - pos[0], p[1] - pos[1]]; ctx.controls.enabled = false; ctx.dom.style.cursor = 'grabbing'; e.preventDefault(); e.stopPropagation(); };
  const move = e => { if (!drag) { if (e.target === ctx.dom) { const p = at(e); ctx.dom.style.cursor = p && near(p) ? 'grab' : ''; } return; } const p = at(e); if (!p) return; pos = [clamp(p[0] - drag[0], 60, 1340), clamp(p[1] - drag[1], 40, 540)]; chk(false); S.d = 1; };
  const up = () => { if (!drag) return; drag = null; ctx.controls.enabled = true; ctx.dom.style.cursor = ''; chk(true); S.d = 1; };
  ctx.dom.addEventListener('pointerdown', down, true); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  const A3 = t => [0, 1, 2].map(i => Math.round(ang(t[i], t[(i + 1) % 3], t[(i + 2) % 3])));
  return { tt: 'Hai tam giác này có đồng dạng không?',
    dispose() { ctx.dom.removeEventListener('pointerdown', down, true); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); ctx.controls.enabled = true; ctx.dom.style.cursor = ''; },
    chips: () => PR.map((p, i) => ['Cặp ' + (i + 1), () => { S.k = i; rst(); S.show = false; }, S.k === i ? 'on' : '']),
    q: () => 'Cho tam giác xanh và tam giác vàng. <b>Dự đoán: hai tam giác có đồng dạng không?</b> Kiểm chứng: kéo tam giác vàng chồng lên tam giác xanh, xoay (lật nếu cần), rồi phóng to hoặc thu nhỏ. Làm cho <b>trùng khít</b> được thì đồng dạng; không thể trùng khít thì không đồng dạng.',
    c: () => { const pr = PR[S.k], a = A3(B0), b = A3(pr.src); return pr.ok ? `Làm trùng khít được (${pr.how}), nên hai tam giác <b>đồng dạng</b>. Tam giác vàng lúc đầu là tam giác xanh ${pr.k0 > 1 ? 'phóng to' : 'thu nhỏ'} theo tỉ số k = ${fm(pr.k0, 2)}; các góc tương ứng bằng nhau (${a.join('°, ')}°), các cạnh tương ứng tỉ lệ. Xoay, lật, di chuyển không làm đổi hình dạng; phóng to, thu nhỏ chỉ đổi kích thước.` : `Dù xoay, lật, phóng to hay thu nhỏ thế nào cũng <b>không trùng khít</b>: khi hai đỉnh đã khớp thì đỉnh thứ ba lệch ra. Lí do: các góc không bằng nhau (xanh: ${a.join('°, ')}°; vàng: ${b.join('°, ')}°). Hai tam giác <b>không đồng dạng</b>, dù nhìn qua khá giống nhau.`; },
    btns: () => [['🧲 Đặt chồng lên tam giác xanh', () => { const c = cen(B0); pos = c.slice(); chk(true); }, 'pri'], [S.fl ? '↔ Bỏ lật' : '↔ Lật hình', () => { S.fl = 1 - S.fl; chk(true); }], ['↺ Đặt lại', rst]],
    extra: () => { chk(true); return [E.sl('Xoay', 0, 355, 5, 'rot', v => v + '°'), E.sl('Phóng to / thu nhỏ', 0.5, 1.6, 0.05, 'sc', v => '× ' + fm(v, 2))]; },
    top: () => fit ? '✔ Trùng khít: hai tam giác đồng dạng' : 'Kéo tam giác vàng chồng lên tam giác xanh',
    draw() { const Y = cur(), cb = cen(B0), cy = cen(Y); pg(x, B0, 'rgba(111,182,255,.45)', C.b, 6); pg(x, Y, fit ? 'rgba(95,208,138,.45)' : 'rgba(255,216,74,.3)', fit ? C.g : C.y, 6); Y.forEach(p => dot(x, p, 8, fit ? C.g : C.y)); B0.forEach(p => dot(x, p, 6, C.b));
      if (S.show) { const a = A3(B0), b = A3(PR[S.k].src); B0.forEach((p, i) => { const m = mix(p, cb, 0.3); tx(x, a[i] + '°', m[0], m[1], 22, C.w, 'center', 700); }); if (!fit) Y.forEach((p, i) => { const m = mix(p, cy, 0.3); tx(x, b[i] + '°', m[0], m[1], 22, C.w, 'center', 700); }); }
      tx(x, 'Tam giác xanh (cố định)', 130, 510, 24, C.b, 'left'); tx(x, `Tam giác vàng: xoay ${S.rot}° · × ${fm(S.sc, 2)}${S.fl ? ' · đã lật' : ''}`, 760, 540, 24, C.y, 'left');
      if (fit) tx(x, '✔ Trùng khít', 760, 70, 38, C.g, 'left', 800); else if (S.show && !PR[S.k].ok) tx(x, '✘ Không thể trùng khít', 760, 70, 34, C.r, 'left', 800); },
    head: 'Kiểm tra hai tam giác đồng dạng bằng cách chồng hình',
    p: 'Hai hình đồng dạng khi có thể di chuyển, xoay, lật rồi phóng to hoặc thu nhỏ hình này để trùng khít với hình kia. Có bốn cặp tam giác: hai cặp đồng dạng và hai cặp không đồng dạng.',
    note: 'Kéo tam giác vàng bằng chuột hoặc ngón tay; nếu khó kéo thì bấm "Đặt chồng lên tam giác xanh". Khi đã gần khít, hình sẽ tự hít vào đúng vị trí.',
    ans: 'Cặp 1: đồng dạng (xoay 300°, × 1,25).<br>Cặp 2: không đồng dạng.<br>Cặp 3: đồng dạng (lật, xoay 135°, × 0,8).<br>Cặp 4: không đồng dạng.' };
});

/* ---------- Xác suất thực nghiệm với đồng xu, xúc xắc, viên bi 3D; máy ghi kết quả nhưng ẩn ---------- */
Lab.register({
  id: 'xac-suat-thuc-nghiem', subject: SUB, group: GR + 'Xác suất', icon: '🎲', title: 'Xác suất thực nghiệm', desc: 'Tung đồng xu, gieo xúc xắc, lấy viên bi: học sinh tự ghi kết quả từng lần; máy cũng ghi nhưng chỉ hiện khi giáo viên cho hiện',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { show: false, k: 0, rec: false }, R = { n: 0, hit: 0, cnt: {}, last: '' }, A = { busy: 0, q: 0, res: null, a0: 0, a1: 0, sp: [0, 0, 0], pick: -1 }, Y0 = 3.4;
    const ctex = draw => { const c = document.createElement('canvas'); c.width = c.height = 256; draw(c.getContext('2d')); const t = new T.CanvasTexture(c); if (T.SRGBColorSpace) t.colorSpace = T.SRGBColorSpace; return t; };
    const mm = t => new T.MeshStandardMaterial({ map: t, roughness: 0.45 });
    root.add(Lab.box(13, 0.3, 8, M(0x24345f, 0.9), 0, Y0 - 0.15, 0, 0.05));
    /* đồng xu */
    const face = (s, bg) => ctex(g => { g.fillStyle = bg; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#7a5a10'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.stroke(); g.fillStyle = '#3a2a05'; g.font = '800 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(128, 128); g.rotate(Math.PI / 2); g.fillText(s, 0, 8); });
    const coin = new T.Mesh(new T.CylinderGeometry(1.5, 1.5, 0.2, 56), [M(0xb8922e, 0.4), mm(face('S', '#e8c85a')), mm(face('N', '#d9d9de'))]); const gC = new T.Group(); gC.add(coin);
    /* xúc xắc */
    const PIP = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };
    const pip = v => ctex(g => { g.fillStyle = '#f6f6f8'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#b9bcc8'; g.lineWidth = 12; g.strokeRect(6, 6, 244, 244); g.fillStyle = v === 1 ? '#d43c3c' : '#1b2340'; PIP[v].forEach(p => { g.beginPath(); g.arc(64 + p[0] * 64, 64 + p[1] * 64, v === 1 ? 34 : 24, 0, 7); g.fill(); }); });
    const die = new T.Mesh(new T.BoxGeometry(2, 2, 2), [2, 5, 1, 6, 3, 4].map(v => mm(pip(v)))), gD = new T.Group(); gD.add(die);
    const UPR = { 1: [0, 0, 0], 6: [Math.PI, 0, 0], 2: [0, 0, Math.PI / 2], 5: [0, 0, -Math.PI / 2], 3: [-Math.PI / 2, 0, 0], 4: [Math.PI / 2, 0, 0] };
    /* hộp bi */
    const gM = new T.Group(), bxm = new T.Mesh(new T.BoxGeometry(3.2, 1.9, 2.2), M(0x141a30, 0.9)); bxm.position.y = Y0 + 0.95; bxm.add(new T.LineSegments(new T.EdgesGeometry(bxm.geometry), new T.LineBasicMaterial({ color: 0x9fb0d8 }))); const hole = new T.Mesh(new T.CylinderGeometry(0.62, 0.62, 0.02, 32), new T.MeshBasicMaterial({ color: 0x000000 })); hole.position.y = Y0 + 1.91;
    const BC = [1, 0, 1, 1, 0], ball = new T.Mesh(new T.SphereGeometry(0.46, 28, 20), new T.MeshStandardMaterial({ color: 0xe04848, roughness: 0.3 })); gM.add(bxm, hole, ball);
    root.add(gC, gD, gM); const GR3 = [gC, gD, gM];
    const EX = [{ n: 'Tung đồng xu', vb: 'Tung', ev: 'xuất hiện mặt sấp (S)', hitL: 'sấp', p: 0.5, ps: '1/2', why: 'có 2 kết quả đồng khả năng (sấp, ngửa), trong đó 1 kết quả thuận lợi', outs: ['sấp', 'ngửa'], go: () => Math.random() < 0.5 ? 'sấp' : 'ngửa' },
      { n: 'Gieo xúc xắc', vb: 'Gieo', ev: 'xuất hiện mặt 6 chấm', hitL: '6', p: 1 / 6, ps: '1/6', why: 'có 6 kết quả đồng khả năng, trong đó 1 kết quả thuận lợi', outs: ['1', '2', '3', '4', '5', '6'], go: () => String(1 + Math.floor(Math.random() * 6)) },
      { n: 'Lấy một viên bi', vb: 'Lấy', ev: 'lấy được bi đỏ (hộp kín có 3 bi đỏ, 2 bi xanh cùng kích thước; lấy xong trả lại)', hitL: 'đỏ', p: 0.6, ps: '3/5', why: 'có 5 kết quả đồng khả năng (5 viên bi), trong đó 3 kết quả thuận lợi', outs: ['đỏ', 'xanh'], go: () => { A.pick = Math.floor(Math.random() * 5); return BC[A.pick] ? 'đỏ' : 'xanh'; } }];
    const lb = ctx.label('', V(0, Y0, -6.6), 'red'), lR = ctx.label('', V(0, Y0 + 0.2, -5)); lb.pri = 4; lR.pri = 5;
    const note = r => { R.n++; R.cnt[r] = (R.cnt[r] || 0) + 1; if (r === EX[S.k].hitL) R.hit++; R.last = r; };
    const reset = () => { R.n = 0; R.hit = 0; R.cnt = {}; R.last = ''; A.busy = 0; A.q = 0; A.pick = -1; A.a1 = 0; A.res = null; coin.rotation.set(0, 0, 0); die.rotation.set(0, 0, 0); };
    const pose = r => { if (S.k === 0) A.a1 = r === 'sấp' ? 0 : Math.PI; };
    const roll = () => { if (A.busy) return; const r = EX[S.k].go(); A.res = r; A.busy = 1; A.q = 0; A.a0 = A.a1 % (2 * Math.PI); A.a1 = Math.PI * 8 + (r === 'sấp' ? 0 : Math.PI); A.sp = [0, 1, 2].map(() => (2 + Math.floor(Math.random() * 3)) * Math.PI * 2 * (Math.random() < 0.5 ? -1 : 1)); };
    const fast = () => { if (A.busy) return; let r; for (let i = 0; i < 20; i++) { r = EX[S.k].go(); note(r); } A.res = r; pose(r); A.q = 1; };
    function paint() { const e = EX[S.k];
      lead(hud, paint, S, EX.map((q, i) => [q.n, () => { S.k = i; S.show = false; reset(); }, S.k === i ? 'on' : '']), 'Thử nhiều lần thì tỉ số "số lần xảy ra / số lần thử" gần với số nào?',
        `Phép thử: ${e.n.toLowerCase()}. Biến cố: <b>${e.ev}</b>. Mỗi em <b>tự ghi kết quả từng lần thử</b> vào vở; máy cũng ghi nhưng đang ẩn. <b>Dự đoán: xác suất của biến cố này bằng bao nhiêu? Sau 20 lần thử, tỉ số của em có đúng bằng số đó không?</b>`,
        `Xác suất của biến cố = số kết quả thuận lợi / tổng số kết quả đồng khả năng = <b>${e.ps}</b> ≈ ${fm(e.p, 3)} (${e.why}). <b>Xác suất thực nghiệm</b> = số lần biến cố xảy ra / số lần thử${S.rec && R.n ? ` = ${R.hit}/${R.n} ≈ ${fm(R.hit / R.n, 3)}` : ''}. Số lần thử ít thì xác suất thực nghiệm có thể lệch khá xa; số lần thử <b>càng lớn</b> thì càng gần xác suất của biến cố. Gộp kết quả của cả lớp lại sẽ thấy rõ điều đó.`,
        [['▶ ' + e.vb + ' 1 lần', roll, 'pri'], ['⏩ Thử nhanh 20 lần', fast], [S.rec ? '🙈 Ẩn bảng ghi của máy' : '📋 Hiện bảng ghi của máy', () => { S.rec = !S.rec; }], ['↺ Làm lại', reset]]); }
    ctx.view([0, 13.5, 12.5], [0, Y0 + 1.1, 0], { min: 6, max: 50 });
    ui.title(P, 'Xác suất thực nghiệm', GR + 'Xác suất');
    ui.p(P, 'Học sinh quan sát từng lần thử và tự ghi kết quả. Máy ghi lại toàn bộ nhưng chỉ hiện khi giáo viên bấm "Hiện bảng ghi của máy", để đối chiếu với bảng ghi của học sinh.');
    ui.note(P, 'Kết quả do máy tính tạo số ngẫu nhiên, mỗi lần mở cho một dãy kết quả khác nhau. "Thử nhanh 20 lần" không chiếu từng lần, chỉ dùng khi muốn có số lần thử lớn.');
    Lab.details(P, ANS, 'Mặt sấp: 1/2 = 0,5. Mặt 6 chấm: 1/6 ≈ 0,167. Bi đỏ: 3/5 = 0,6.<br>Xác suất thực nghiệm dao động quanh các giá trị này và càng sát khi số lần thử càng lớn.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt || 0.016, 0.05); GR3.forEach((g, i) => g.visible = i === S.k);
      if (A.busy) { A.q = Math.min(1, A.q + dt / 1.5); if (A.q >= 1) { A.busy = 0; note(A.res); paint(); } }
      const q = A.busy ? A.q : 1, eo = 1 - (1 - q) * (1 - q), hop = 4 * q * (1 - q);
      if (S.k === 0) { coin.position.set(0, Y0 + 0.1 + 4.6 * hop, 0); coin.rotation.x = lerp(A.a0, A.a1, eo); }
      if (S.k === 1) { const f = UPR[A.res] || UPR[1], k = 1 - eo; die.position.set(0, Y0 + 1 + 3.4 * hop, 0); die.rotation.set(f[0] + A.sp[0] * k, f[1] + A.sp[1] * k, f[2] + A.sp[2] * k); }
      if (S.k === 2) { const out = A.pick >= 0; ball.visible = out; if (out) { ball.material.color.set(BC[A.pick] ? 0xe04848 : 0x3f7fe8); ball.position.set(2.6 * eo, Y0 + 1.1 - 0.64 * eo + 2 * Math.sin(Math.PI * eo), 0.7 * eo); } }
      const e = EX[S.k], shown = !A.busy && R.last; lR.on = !!shown; if (shown) lR.el.textContent = 'Kết quả: ' + (S.k === 0 ? 'mặt ' + R.last : S.k === 1 ? R.last + ' chấm' : 'bi ' + R.last);
      lb.el.textContent = !R.n ? 'Chưa thử lần nào' : S.rec ? `Máy ghi · n = ${R.n} · ` + e.outs.map(o => o + ': ' + (R.cnt[o] || 0)).join(' · ') + ` · tỉ số ${e.hitL}: ${R.hit}/${R.n} ≈ ${fm(R.hit / R.n, 3)}` : `Đã thử ${R.n} lần · bảng ghi của máy đang ẩn`; } };
  },
});
})();
