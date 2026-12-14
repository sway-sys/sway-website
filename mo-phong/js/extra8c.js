/* KHTN 8 – bổ sung (3): đo cường độ dòng điện và hiệu điện thế, điều hòa môi trường trong của cơ thể */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', fm = (x, n = 1) => x.toFixed(n).replace('.', ',');
const tm = (col, op) => new T.MeshStandardMaterial({ color: col, roughness: 0.5, transparent: true, opacity: op, depthWrite: false });

/* ---------- Đo cường độ dòng điện và hiệu điện thế ---------- */
Lab.register({
  id: 'ampe-ke-von-ke', subject: 'khtn', group: 'KHTN 8 · Mạch điện', icon: '🔋', title: 'Ampe kế, vôn kế', desc: 'Ampe kế mắc nối tiếp đo cường độ dòng điện, vôn kế mắc song song đo hiệu điện thế của nguồn',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { n: 1, on: false, show: false }, A = { i: 0, u: 1.5, ph: 0, sw: 0.6 };
    const X = 6, Y0 = 1.6, Y1 = 6.4, wm = M(0x1d2540, 0.5), R = 5;
    root.add(Lab.box(17, 0.3, 5, M(0x39456b, 0.8), 0, 0.15, -0.6, 0.04));
    const hw = (x0, x1, y) => root.add(Lab.box(Math.abs(x1 - x0), 0.12, 0.12, wm, (x0 + x1) / 2, y, 0, 0.02)), vw = (x, y0, y1) => root.add(Lab.box(0.12, Math.abs(y1 - y0), 0.12, wm, x, (y0 + y1) / 2, 0, 0.02));
    hw(-X, X, Y0); hw(-X, X, Y1); vw(X, Y0, Y1); vw(-X, Y0, 3.2); vw(-X, 4.7, Y1);
    vw(-2.7, Y0, 3.9); vw(2.7, Y0, 3.9); hw(-2.7, -1.2, 3.9); hw(1.2, 2.7, 3.9);
    // pin
    const pins = [-1.6, 0, 1.6].map(x => { const g = new T.Group(); const b = Lab.cyl(0.42, 1.2, M(0x2f8a4a, 0.5), 0, 0, 0, 20), c = Lab.cyl(0.43, 0.3, M(0xd9a93a, 0.4), 0, 0.6, 0, 20), n = Lab.cyl(0.14, 0.16, Lab.mat.metal(0xcfd5dd, 0.4), 0, 0.83, 0, 12); g.add(b, c, n); g.rotation.z = -Math.PI / 2; g.position.set(x, Y0, 0); root.add(g); return g; });
    const sp = Lab.textSprite('+', { size: 0.5 }), sn = Lab.textSprite('–', { size: 0.5 }); sp.position.set(3.4, Y0 + 0.6, 0.2); sn.position.set(-3.4, Y0 + 0.6, 0.2); root.add(sp, sn);
    // công tắc
    const lev = new T.Group(); lev.position.set(-X, 3.2, 0); lev.add(Lab.box(0.16, 1.6, 0.16, Lab.mat.metal(0xcfd5dd, 0.4), 0, 0.8, 0, 0.03)); root.add(lev, Lab.cyl(0.16, 0.3, M(0xd33a3a, 0.5), -X, 3.2, 0, 12), Lab.cyl(0.16, 0.3, M(0xd33a3a, 0.5), -X, 4.75, 0, 12));
    // bóng đèn
    const bm = new T.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xffc23a, emissiveIntensity: 0, transparent: true, opacity: 0.85, roughness: 0.2 });
    const bulb = new T.Mesh(new T.SphereGeometry(0.75, 24, 18), bm); bulb.position.set(0, Y1 + 1.0, 0); root.add(bulb, Lab.cyl(0.38, 0.5, M(0x8f98a8, 0.5), 0, Y1 + 0.25, 0, 16));
    // đồng hồ
    function meter(x, y, ch) { const g = new T.Group(); g.position.set(x, y, 0); g.add(Lab.box(2.4, 2.2, 0.6, M(0x2b3350, 0.6), 0, 0, 0, 0.08));
      const face = new T.Mesh(new T.CircleGeometry(0.98, 32, 0, Math.PI), new T.MeshBasicMaterial({ color: 0xffffff })); face.position.set(0, -0.5, 0.31); g.add(face);
      for (let k = 0; k <= 6; k++) { const a = lerp(1.2, -1.2, k / 6), t = Lab.box(0.03, 0.14, 0.02, M(0x2b3350, 0.5), 0, 0, 0, 0.004); t.position.set(-Math.sin(a) * 0.86, -0.5 + Math.cos(a) * 0.86, 0.32); t.rotation.z = a; g.add(t); }
      const nd = new T.Group(); nd.position.set(0, -0.5, 0.34); nd.add(Lab.box(0.05, 0.8, 0.03, M(0xd33a3a, 0.5), 0, 0.4, 0, 0.005)); g.add(nd);
      const s = Lab.textSprite(ch, { size: 0.5 }); s.position.set(0, -0.82, 0.45); g.add(s); root.add(g); return nd; }
    const ndA = meter(X, 4.0, 'A'), ndV = meter(0, 3.9, 'V');
    const lbA = ctx.label('', V(X, 5.7, 0), 'red'), lbV = ctx.label('', V(0, 5.55, 0), 'red'); lbA.pri = lbV.pri = 4; ctx.label('Công tắc', V(-X - 1.6, 4, 0));
    // các hạt minh họa dòng điện, đi từ cực dương qua đèn, ampe kế về cực âm
    const per = 2 * (2 * X) + 2 * (Y1 - Y0), em = new T.MeshBasicMaterial({ color: 0xffd84a });
    const dots = Array.from({ length: 30 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.11, 8, 6), em); m.s0 = k / 30; root.add(m); return m; });
    const at = s => { let d = ((s % 1) + 1) % 1 * per; const w = 2 * X, h = Y1 - Y0; if (d < h) return [X, Y0 + d]; d -= h; if (d < w) return [X - d, Y1]; d -= w; if (d < h) return [-X, Y1 - d]; d -= h; return [-X + d, Y0]; };
    function paint() {
      const U = 1.5 * S.n, I = U / R;
      lead(hud, paint, S, [1, 2, 3].map(n => [n + ' pin', () => S.n = n, S.n === n ? 'on' : '']), 'Đo cường độ dòng điện và hiệu điện thế',
        `Mạch gồm <b>${S.n} pin 1,5 V</b>, bóng đèn, <b>ampe kế mắc nối tiếp</b> và <b>vôn kế mắc song song</b> với nguồn. <b>Dự đoán: khi công tắc mở, hai đồng hồ chỉ bao nhiêu? Đóng công tắc rồi thêm pin thì số chỉ thay đổi thế nào?</b>`,
        `<b>Số chỉ của ampe kế là giá trị cường độ dòng điện</b> (đơn vị ampe, A): mạch hở chỉ 0 A, mạch kín với ${S.n} pin chỉ ${fm(I)} A; dòng điện càng mạnh đèn càng sáng. <b>Số chỉ của vôn kế là hiệu điện thế giữa hai cực của nguồn</b> (đơn vị vôn, V): ${fm(U)} V, cho biết khả năng sinh ra dòng điện của nguồn, nên mạch hở vôn kế vẫn chỉ ${fm(U)} V.`,
        [[S.on ? '⏻ Mở công tắc' : '⏻ Đóng công tắc', () => S.on = !S.on, 'pri']]);
    }
    ctx.view([0, 5, 25], [0, 2.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Đo cường độ dòng điện và hiệu điện thế', 'KHTN 8 · Mạch điện');
    ui.p(P, '<b>Ampe kế</b> đo cường độ dòng điện, mắc <b>nối tiếp</b> với thiết bị cần đo. <b>Vôn kế</b> đo hiệu điện thế, mắc <b>song song</b> với hai đầu nguồn điện hoặc thiết bị.');
    ui.note(P, 'Các chấm vàng minh họa dòng điện theo chiều quy ước: từ cực dương của nguồn, qua dây dẫn và các thiết bị, về cực âm. Số đo là số mô phỏng với bóng đèn coi như không đổi.');
    Lab.details(P, ANS, 'Công tắc mở: ampe kế 0 A; vôn kế vẫn chỉ 1,5 V · 3,0 V · 4,5 V (ứng với 1, 2, 3 pin).<br>Công tắc đóng: 1 pin → 0,3 A; 2 pin → 0,6 A; 3 pin → 0,9 A.<br>Lưu ý khi mắc: chốt dương (+) của đồng hồ nối về phía cực dương của nguồn; chọn đồng hồ có giới hạn đo phù hợp; không mắc ampe kế trực tiếp vào hai cực của nguồn.');
    paint();
    return { hudOnly: true, update(dt) {
      const U = 1.5 * S.n, I = S.on ? U / R : 0, k = Math.min(dt * 5, 1);
      A.i = lerp(A.i, I, k); A.u = lerp(A.u, U, k); A.sw = lerp(A.sw, S.on ? 0 : 0.6, k); A.ph += dt * A.i * 0.22;
      pins.forEach((g, j) => g.visible = S.n === 1 ? j === 1 : S.n === 2 ? j !== 1 : true); if (S.n === 2) { pins[0].position.x = -0.85; pins[2].position.x = 0.85; } else { pins[0].position.x = -1.6; pins[2].position.x = 1.6; }
      lev.rotation.z = -A.sw; ndA.rotation.z = lerp(1.2, -1.2, clamp(A.i / 1.2)); ndV.rotation.z = lerp(1.2, -1.2, clamp(A.u / 6));
      bm.emissiveIntensity = A.i * 2.2; const on = A.i > 0.02;
      dots.forEach(m => { m.visible = on; const p = at(m.s0 + A.ph); m.position.set(p[0], p[1], 0.14); });
      lbA.el.textContent = 'I = ' + fm(A.i, 2) + ' A'; lbV.el.textContent = 'U = ' + fm(A.u, 2) + ' V';
    } };
  },
});

/* ---------- Điều hòa môi trường trong của cơ thể ---------- */
Lab.register({
  id: 'moi-truong-trong', subject: 'khtn', group: 'KHTN 8 · Điều hòa môi trường trong', icon: '🩸', title: 'Môi trường trong', desc: 'Máu, nước mô, bạch huyết quanh tế bào; đọc phiếu xét nghiệm đường và uric acid trong máu',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, who: 0, chk: false, show: false };
    const G0 = new T.Group(), G1 = new T.Group(); root.add(G0, G1);
    // --- tab 0: máu – nước mô – bạch huyết
    const bl = Lab.cyl(0.8, 15, tm(0xd9534f, 0.4), 0, 6.2, 0, 24); bl.rotation.z = Math.PI / 2; const ly = Lab.cyl(0.6, 13, tm(0xe9d98a, 0.45), 1, 1.0, 0, 24); ly.rotation.z = Math.PI / 2;
    const cap = new T.Mesh(new T.SphereGeometry(0.6, 20, 14), tm(0xe9d98a, 0.45)); cap.position.set(-5.5, 1.0, 0);
    G0.add(bl, ly, cap, Lab.box(15, 3.6, 2.2, tm(0x9fd3f0, 0.13), 0, 3.6, 0, 0.3));
    const cx = [-5, -2.5, 0, 2.5, 5]; cx.forEach(x => { const c = new T.Mesh(new T.SphereGeometry(0.95, 24, 18), tm(0xf2b8c6, 0.75)); c.position.set(x, 3.6, 0); const n = new T.Mesh(new T.SphereGeometry(0.34, 14, 10), M(0x8a4f9a, 0.5)); n.position.set(x + 0.15, 3.6, 0.2); G0.add(c, n); });
    const rbc = Array.from({ length: 9 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.3, 14, 10), M(0xc8202f, 0.5)); m.scale.set(1, 0.45, 1); m.ph = k / 9; G0.add(m); return m; });
    const mk = (col, n, kind) => Array.from({ length: n }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.13, 10, 8), new T.MeshBasicMaterial({ color: col })); m.ph = (k * 0.618) % 1; m.x = cx[k % 5] + ((k * 7) % 5 - 2) * 0.22; m.kind = kind; G0.add(m); return m; });
    const parts = [...mk(0x4fd08a, 15, 0), ...mk(0xb07a3a, 15, 1), ...mk(0xd8ecff, 10, 2)];
    const L0 = [ctx.label('Máu (trong mao mạch)', V(-4.5, 7.5, 0)), ctx.label('Nước mô', V(8.6, 3.6, 0)), ctx.label('Tế bào', V(0, 4.9, 0)), ctx.label('Bạch huyết', V(5, -0.1, 0))];
    // --- tab 1: phiếu xét nghiệm
    const WHO = [{ n: 'Người A', g: 5.2, u: 300 }, { n: 'Người B', g: 9.8, u: 320 }, { n: 'Người C', g: 5.0, u: 510 }];
    const ROW = [{ k: 'g', nm: 'Glucose (lúc đói)', un: 'mmol/L', lo: 3.9, hi: 6.4, max: 12, y: 5.6, d: 1 }, { k: 'u', nm: 'Uric acid', un: 'µmol/L', lo: 210, hi: 420, max: 700, y: 2.6, d: 0 }];
    const gm = new T.MeshStandardMaterial({ color: 0x35b46a, roughness: 0.5 });
    ROW.forEach(r => { const px = v => -6 + 12 * v / r.max; G1.add(Lab.box(12, 0.5, 0.4, M(0x7f8aa8, 0.6), 0, r.y, 0, 0.08));
      r.band = Lab.box(12 * (r.hi - r.lo) / r.max, 0.56, 0.46, gm, (px(r.lo) + px(r.hi)) / 2, r.y, 0, 0.08); r.mk = new T.Mesh(new T.SphereGeometry(0.42, 20, 14), new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 })); r.px = px; G1.add(r.band, r.mk);
      [0, r.max].forEach(v => { const s = Lab.textSprite(String(v), { size: 0.36 }); s.position.set(px(v), r.y - 0.75, 0); G1.add(s); });
      r.lb = ctx.label('', V(0, r.y + 1.25, 0), 'red'); r.lb.pri = 4; });
    function paint() {
      const t0 = S.tab === 0, w = WHO[S.who]; G0.visible = t0; G1.visible = !t0; L0.forEach(l => l.on = t0);
      ROW.forEach(r => { const v = w[r.k], st = v > r.hi ? 'cao hơn bình thường' : v < r.lo ? 'thấp hơn bình thường' : 'bình thường'; r.lb.on = !t0; r.band.visible = S.chk; r.mk.position.set(r.px(v), r.y, 0.1); r.mk.material.color.set(!S.chk ? 0xffffff : st === 'bình thường' ? 0x1f8a48 : 0xd33a3a);
        r.lb.el.textContent = `${r.nm}: ${fm(v, r.d)} ${r.un}` + (S.chk ? ` — ${st} (${fm(r.lo, r.d)} – ${fm(r.hi, r.d)})` : ''); });
      const tabs = [['Môi trường trong', () => { S.tab = 0; S.show = false; }, t0 ? 'on' : ''], ['Phiếu xét nghiệm', () => { S.tab = 1; S.show = false; }, t0 ? '' : 'on']];
      if (t0) lead(hud, paint, S, tabs, 'Tế bào sống trong môi trường nào?',
        'Tế bào nằm sâu trong cơ thể, không tiếp xúc trực tiếp với thức ăn hay không khí. <b>Dự đoán: tế bào lấy oxygen, chất dinh dưỡng từ đâu và thải chất thải đi đâu?</b>',
        '<b>Môi trường trong của cơ thể gồm máu, nước mô và bạch huyết.</b> Oxygen và chất dinh dưỡng (chấm xanh) từ máu thấm qua thành mao mạch vào nước mô rồi vào tế bào; chất thải (chấm nâu) đi theo chiều ngược lại. Một phần nước mô thấm vào mao mạch bạch huyết thành bạch huyết rồi lại đổ về máu. Nhờ môi trường trong, tế bào trao đổi chất được với môi trường ngoài.',
        [[S.go ? '⏸ Dừng' : '▶ Cho các chất trao đổi', () => S.go = !S.go, 'pri']]);
      else lead(hud, paint, S, [...tabs, '|', ...WHO.map((p, k) => [p.n, () => { S.who = k; S.chk = false; S.show = false; }, S.who === k ? 'on' : ''])], 'Phiếu xét nghiệm máu của ' + w.n,
        `Glucose lúc đói: <b>${fm(w.g)} mmol/L</b>; uric acid: <b>${w.u} µmol/L</b>. <b>Dự đoán: chỉ số nào nằm ngoài khoảng bình thường? Điều đó cảnh báo nguy cơ gì?</b>`,
        (w.g > 6.4 ? 'Glucose trong máu <b>cao hơn bình thường</b> (3,9 – 6,4 mmol/L): cảnh báo nguy cơ <b>bệnh đái tháo đường</b>, cần đi khám để được bác sĩ kiểm tra thêm.' : w.u > 420 ? 'Uric acid trong máu <b>cao hơn bình thường</b>: cảnh báo nguy cơ <b>bệnh gout</b> (uric acid lắng đọng ở khớp), cần đi khám và điều chỉnh chế độ ăn.' : 'Cả hai chỉ số đều nằm trong khoảng bình thường: <b>môi trường trong đang được giữ ổn định</b>.') + ' Cân bằng môi trường trong là giữ cho nồng độ glucose, muối, urea, uric acid, độ pH… của máu dao động trong một khoảng hẹp, nhờ đó tế bào và cơ quan hoạt động bình thường.',
        [[S.chk ? '↺ Ẩn khoảng bình thường' : '🔍 So với khoảng bình thường', () => S.chk = !S.chk, 'pri']]);
    }
    ctx.view([0, 5, 25], [0, 2.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Điều hòa môi trường trong của cơ thể', 'KHTN 8 · Điều hòa môi trường trong');
    ui.p(P, '<b>Môi trường trong</b> là môi trường lỏng bao quanh tế bào, gồm <b>máu, nước mô và bạch huyết</b>. Cơ thể luôn giữ cho môi trường này ổn định.');
    ui.note(P, 'Khoảng bình thường dùng ở đây: glucose lúc đói 3,9 – 6,4 mmol/L; uric acid 210 – 420 µmol/L (nam giới). Mỗi phòng xét nghiệm có khoảng tham chiếu riêng in trên phiếu; chỉ bác sĩ mới kết luận được bệnh.');
    Lab.details(P, ANS, 'Người A: hai chỉ số bình thường.<br>Người B: glucose 9,8 mmol/L, cao → nguy cơ đái tháo đường.<br>Người C: uric acid 510 µmol/L, cao → nguy cơ gout.<br>Các cơ quan tham gia giữ ổn định môi trường trong: gan và tụy (đường huyết), thận (nước, muối, urea, uric acid), phổi và thận (pH), da (thân nhiệt).');
    paint();
    return { hudOnly: true, update(dt, time) {
      if (S.tab !== 0) return;
      rbc.forEach(m => { const f = (time * 0.08 + m.ph) % 1; m.position.set(-7 + 14 * f, 6.2 + 0.25 * Math.sin(m.ph * 20), 0.2 * Math.cos(m.ph * 30)); });
      parts.forEach(m => { m.visible = S.go; const f = (time * 0.22 + m.ph) % 1;
        if (m.kind === 0) m.position.set(m.x, lerp(6.0, 4.3, f), 0.5); else if (m.kind === 1) m.position.set(m.x + 0.5, lerp(4.3, 6.0, f), -0.4); else m.position.set(m.x + 1.1, lerp(2.8, 1.1, f), 0.3); });
    } };
  },
});

/* ---------- Mắt: cận thị, viễn thị ---------- */
Lab.register({
  id: 'mat-can-vien', subject: 'khtn', group: 'KHTN 8 · Hệ thần kinh và các giác quan', icon: '👁️', title: 'Mắt, cận và viễn thị', desc: 'Ánh sáng qua thể thủy tinh hội tụ trên màng lưới; mắt cận, mắt viễn và kính đeo phù hợp',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, gl: false, show: false }, Y = 3.8, XL = -1, FX = 5;
    const K = [1, 1.16, 0.85], eye = new T.Mesh(new T.SphereGeometry(3, 40, 28), tm(0xffffff, 0.16)), ret = new T.Mesh(new T.TorusGeometry(3, 0.09, 8, 40, 1.5), M(0xd9534f, 0.5)); ret.rotation.z = -0.75;
    const lens = new T.Mesh(new T.SphereGeometry(1, 28, 20), tm(0x8fd0ff, 0.6)); lens.scale.set(0.38, 1.25, 1.25); lens.position.set(XL + 0.3, Y, 0);
    const eg = new T.Group(); eg.add(eye, ret); root.add(eg, lens, Lab.box(18, 0.2, 5, M(0x39456b, 0.8), -1, 0.1, 0, 0.04));
    const gcv = new T.Mesh(new T.SphereGeometry(1, 24, 18), tm(0xbfe6ff, 0.55)); gcv.scale.set(0.16, 1.7, 1.7); gcv.position.set(-4, Y, 0);
    const gcc = new T.Group(); gcc.position.set(-4, Y, 0); [1, -1].forEach(s => { const b = Lab.box(0.5, 0.5, 0.5, tm(0xbfe6ff, 0.55), 0, s * 1.45, 0, 0.1); b.scale.set(1, 1, 1); gcc.add(b); }); gcc.add(Lab.box(0.14, 3.2, 0.5, tm(0xbfe6ff, 0.55), 0, 0, 0, 0.05)); root.add(gcv, gcc);
    const RG = new T.Group(); root.add(RG); const rm = new T.MeshBasicMaterial({ color: 0xffd84a }), fm2 = new T.MeshBasicMaterial({ color: 0xff5a3a });
    const lbR = ctx.label('', V(3, 7.6, 0), 'red'), lbG = ctx.label('', V(-4, 6.4, 0)), lbL = ctx.label('Thể thủy tinh', V(-0.6, 1.6, 0)), lbM = ctx.label('Màng lưới', V(6.4, 2.2, 0)); lbR.pri = 4;
    const TXT = [
      ['Mắt bình thường', 'Ánh sáng từ vật ở xa đi vào mắt. <b>Dự đoán: các tia sáng sẽ gặp nhau ở đâu thì mắt nhìn rõ?</b>', 'Thể thủy tinh như một thấu kính hội tụ: các tia sáng hội tụ <b>đúng trên màng lưới</b>, tế bào thụ cảm ở đó gửi tín hiệu theo dây thần kinh thị giác về não, ta nhìn rõ vật.'],
      ['Cận thị', 'Mắt cận có cầu mắt dài (hoặc thể thủy tinh quá phồng). <b>Dự đoán: ảnh của vật ở xa hiện ở đâu so với màng lưới? Cần đeo loại kính nào?</b>', 'Ảnh hiện <b>phía trước màng lưới</b> nên nhìn xa bị mờ. Đeo <b>kính phân kì</b> (kính cận) làm chùm tia loe ra một chút, ảnh lùi về đúng màng lưới. Phòng tránh: giữ khoảng cách đọc sách hợp lí, đủ ánh sáng, cho mắt nghỉ, hạn chế nhìn màn hình lâu.'],
      ['Viễn thị', 'Mắt viễn có cầu mắt ngắn. <b>Dự đoán: ảnh hiện ở đâu so với màng lưới? Cần đeo loại kính nào?</b>', 'Ảnh hiện <b>phía sau màng lưới</b> nên nhìn gần bị mờ. Đeo <b>kính hội tụ</b> (kính viễn) làm chùm tia chụm lại sớm hơn, ảnh về đúng màng lưới.'],
    ];
    function paint() {
      const k = K[S.k], rx = XL + 6 * k, on = S.gl && S.k > 0, fx = on ? rx : FX, gk = !on ? 1 : S.k === 1 ? 1.14 : 0.86;
      eye.scale.set(k, 1, 1); eg.position.set(XL + 3 * k, Y, 0); ret.position.x = 3 * k - 3; gcv.visible = on && S.k === 2; gcc.visible = on && S.k === 1;
      Lab.clearGroup(RG);
      [-1, -0.5, 0, 0.5, 1].forEach(o => { const yl = Y + o * gk, pts = [V(-9.5, Y + o, 0), V(-4, Y + o, 0), V(XL + 0.3, yl, 0)], sl = (Y - yl) / (fx - (XL + 0.3)); pts.push(V(rx, yl + sl * (rx - (XL + 0.3)), 0));
        for (let i = 0; i < 3; i++) RG.add(Lab.tube([pts[i], pts[i + 1]], 0.035, rm, 1)); });
      const f = new T.Mesh(new T.SphereGeometry(0.16, 12, 10), fm2); f.position.set(fx, Y, 0); f.visible = fx <= rx + 0.01; RG.add(f);
      lbR.el.textContent = on || S.k === 0 ? 'Ảnh rõ nét trên màng lưới' : S.k === 1 ? 'Ảnh hiện trước màng lưới: nhìn mờ' : 'Tia sáng chưa kịp hội tụ: nhìn mờ'; lbG.on = on; lbG.el.textContent = S.k === 1 ? 'Kính phân kì' : 'Kính hội tụ';
      const t = TXT[S.k];
      lead(hud, paint, S, TXT.map((x, i) => [x[0], () => { S.k = i; S.gl = false; S.show = false; }, S.k === i ? 'on' : '']), t[0], t[1], t[2], S.k ? [[S.gl ? '↺ Bỏ kính' : '👓 Đeo kính phù hợp', () => S.gl = !S.gl, 'pri']] : []);
    }
    ctx.view([0, 5, 24], [0, 2.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Mắt và các tật khúc xạ', 'KHTN 8 · Hệ thần kinh và các giác quan');
    ui.p(P, 'Ánh sáng từ vật đi qua giác mạc, đồng tử, <b>thể thủy tinh</b> rồi hội tụ trên <b>màng lưới</b>. Hình vẽ là lát cắt đơn giản của cầu mắt nhìn từ bên cạnh.');
    ui.note(P, 'Độ dài cầu mắt và độ lệch của tia sáng được vẽ phóng đại cho dễ thấy.');
    Lab.details(P, ANS, 'Mắt bình thường: ảnh trên màng lưới.<br>Cận thị: ảnh trước màng lưới → kính phân kì (rìa dày, giữa mỏng).<br>Viễn thị: ảnh sau màng lưới → kính hội tụ (giữa dày, rìa mỏng).<br>Liên hệ Vật lí: thể thủy tinh là thấu kính hội tụ, màng lưới là màn hứng ảnh.');
    paint();
    return { hudOnly: true, update() {} };
  },
});

/* Phản ứng tỏa nhiệt, thu nhiệt: dùng lại mô phỏng đã có cho mạch "Năng lượng trong các phản ứng hóa học" của lớp 8 */
(() => { const s = Lab.sims.find(x => x.id === 'toa-thu-nhiet'); if (s) Lab.register(Object.assign({}, s, { id: 'toa-thu-nhiet-8', subject: 'khtn', group: 'KHTN 8 · Phản ứng hóa học', title: 'Tỏa nhiệt, thu nhiệt' })); })();
})();
