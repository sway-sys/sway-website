/* KHTN 8 – Điện và nhiệt: mạch điện đơn giản, hiện tượng nhiễm điện, ba hình thức truyền nhiệt, sự nở vì nhiệt */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', fm = (x, n = 1) => x.toFixed(n).replace('.', ',');
const flameM = (col, op) => new T.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: T.AdditiveBlending });
const flameG = (r, hh) => Lab.lathe([[0.001, 0], [0.55 * r, 0.04 * hh], [0.9 * r, 0.16 * hh], [r, 0.3 * hh], [0.82 * r, 0.5 * hh], [0.5 * r, 0.72 * hh], [0.2 * r, 0.9 * hh], [0.001, hh]], 20);
const flame = (g, x, y, z, s = 1) => { const f = new T.Group(); f.add(new T.Mesh(flameG(0.5, 2), flameM(0xff8a1a, 0.7)), new T.Mesh(flameG(0.26, 1.1), flameM(0x6fa8ff, 0.8))); f.position.set(x, y, z); f.scale.setScalar(s); f.s0 = s; g.add(f); return f; };
const flick = (f, time, on) => { f.visible = on; f.scale.set(f.s0, f.s0 * (1 + 0.1 * Math.sin(time * 17 + f.position.x) + 0.06 * Math.sin(time * 29)), f.s0); };
const tabs = (S, names, view) => names.map((n, k) => [n, () => { if (S.tab !== k) { S.tab = k; S.show = false; if (view) view(); } }, k === S.tab ? 'on' : '']);

/* ---------- Mạch điện đơn giản ---------- */
Lab.register({
  id: 'mach-dien', subject: 'khtn', group: 'KHTN 8 · Mạch điện', icon: '💡', title: 'Mạch điện đơn giản', desc: 'Pin, công tắc, bóng đèn, ampe kế; dòng electron trong dây',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, Y = 0.36;
    const S = { pin: 1, mode: 0, on: false, show: false }, A = { sw: 0, I: 0 };
    root.add(Lab.box(15, 0.2, 12, M(0xf2efe6, 0.8), 0, 0.1, -1.2, 0.05));
    const wireM = M(0x8a3a2a, 0.5), wire = (a, b, g = root) => { const d = V(b[0] - a[0], 0, b[1] - a[1]), m = Lab.box(Math.abs(d.x) + 0.12, 0.12, Math.abs(d.z) + 0.12, wireM, (a[0] + b[0]) / 2, Y, (a[1] + b[1]) / 2, 0.03); g.add(m); return m; };
    [[[-5, 3], [5, 3]], [[5, 3], [5, 1.1]], [[5, -1.1], [5, -3]], [[5, -3], [-5, -3]], [[-5, -3], [-5, -1.8]], [[-5, 1.8], [-5, 3]]].forEach(w => wire(w[0], w[1]));
    const br = new T.Group(); root.add(br); [[[-3, -3], [-3, -5.6]], [[-3, -5.6], [3, -5.6]], [[3, -5.6], [3, -3]]].forEach(w => wire(w[0], w[1], br));
    /* pin */
    const pins = [0, 1].map(() => { const g = new T.Group(); const b = Lab.cyl(0.45, 1.5, M(0x2f6fd0, 0.4), 0, 0, 0, 24), c = Lab.cyl(0.46, 0.3, M(0xd8a020, 0.4), 0, 0.75, 0, 24), n = Lab.cyl(0.14, 0.16, Lab.mat.metal(0xdfe4ec, 0.2), 0, 0.98, 0, 12); g.add(b, c, n); g.rotation.x = -Math.PI / 2; root.add(g); return g; });
    const sp = (t, x, y, z, o) => { const s = Lab.textSprite(t, o); s.position.set(x, y, z); root.add(s); return s; }; sp('+', -6, 1, -1.9, { size: 0.9, color: '#ff7a7a' }); sp('−', -6, 1, 1.9, { size: 0.9, color: '#9fc4ff' });
    /* công tắc */
    root.add(Lab.box(0.9, 0.2, 2.6, M(0x2b3350, 0.6), 5, 0.3, 0), Lab.cyl(0.14, 0.4, Lab.mat.metal(0xdfe4ec, 0.2), 5, 0.5, 1.1, 10), Lab.cyl(0.14, 0.4, Lab.mat.metal(0xdfe4ec, 0.2), 5, 0.5, -1.1, 10));
    const arm = new T.Group(); arm.position.set(5, 0.62, 1.1); arm.add(Lab.box(0.2, 0.1, 2.3, Lab.mat.metal(0xd8a020, 0.3), 0, 0, -1.1, 0.03), Lab.cyl(0.16, 0.5, M(0xc8202f, 0.5), 0, 0.3, -1.9, 12)); root.add(arm);
    /* ampe kế */
    root.add(Lab.cyl(1.0, 0.5, M(0xf6f6f2, 0.5), 0, 0.45, 3, 36), Lab.cyl(1.05, 0.2, M(0x2b3350, 0.6), 0, 0.3, 3, 36)); sp('A', 0, 0.75, 3, { size: 0.9, color: '#c8202f', stroke: null });
    /* bóng đèn */
    const bulb = (x, z) => { const g = new T.Group(); g.position.set(x, 0, z); const m = new T.MeshStandardMaterial({ color: 0xfff6d0, emissive: 0xffc840, emissiveIntensity: 0, transparent: true, opacity: 0.85, roughness: 0.2 }); const s = new T.Mesh(new T.SphereGeometry(0.6, 24, 16), m); s.position.y = 1.35; g.add(s, Lab.cyl(0.32, 0.5, Lab.mat.metal(0xb8c0cc, 0.3), 0, 0.72, 0, 16), Lab.cyl(0.6, 0.26, M(0x2b3350, 0.6), 0, 0.4, 0, 24)); g.m = m; root.add(g); return g; };
    const b0 = bulb(0, -3), bL = bulb(-2, -3), bR = bulb(2, -3), bP = bulb(0, -5.6);
    /* electron */
    const path = pts => { const seg = [], L = []; let tot = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); seg.push([p, q, l]); tot += l; L.push(tot); }); return u => { let s = ((u % 1) + 1) % 1 * tot, i = 0; while (s > L[i]) i++; const [p, q, l] = seg[i], f = 1 - (L[i] - s) / l; return [lerp(p[0], q[0], f), lerp(p[1], q[1], f)]; }; };
    const p1 = path([[-5, 3], [5, 3], [5, -3], [-5, -3]]), p2 = path([[-5, 3], [5, 3], [5, -3], [3, -3], [3, -5.6], [-3, -5.6], [-3, -3], [-5, -3]]);
    const eM = new T.MeshStandardMaterial({ color: 0x4fc3ff, emissive: 0x2a8fff, emissiveIntensity: 0.9 }), eG = new T.SphereGeometry(0.11, 10, 8), els = []; for (let k = 0; k < 44; k++) { const m = new T.Mesh(eG, eM); m.u = k / 44; root.add(m); els.push(m); }
    const arrows = [[0, -3, 0], [5, 0, -Math.PI / 2], [-2.6, 3, Math.PI], [2.6, 3, Math.PI]].map(a => { const c = new T.Mesh(new T.ConeGeometry(0.28, 0.8, 12), M(0xc8202f, 0.5)); c.rotation.z = -Math.PI / 2; const g = new T.Group(); g.add(c); g.position.set(a[0], 1.0, a[1]); g.rotation.y = a[2]; root.add(g); return g; });
    const lbU = ctx.label('', V(-7.4, 0.8, 0), 'red'), lbI = ctx.label('', V(0, 1.2, 4.4), 'red'); lbU.pri = lbI.pri = 4; ctx.label('Công tắc', V(6.4, 1.2, 0));
    const calc = () => { const U = 1.5 * S.pin, R = 5, Ib = !S.on ? 0 : S.mode === 1 ? U / (2 * R) : U / R; return { U, Ib, I: S.mode === 2 ? 2 * Ib : Ib }; };
    function paint() {
      const c = calc(), nm = ['một bóng đèn', 'hai bóng đèn mắc nối tiếp', 'hai bóng đèn mắc song song'][S.mode];
      lead(hud, paint, S, ['1 đèn', '2 đèn nối tiếp', '2 đèn song song'].map((n, k) => [n, () => { S.mode = k; S.show = false; }, k === S.mode ? 'on' : '']), 'Mạch điện gồm ' + nm,
        'Các chấm xanh là <b>electron tự do</b> có sẵn trong dây dẫn. <b>Dự đoán: đóng công tắc thì electron chuyển động thế nào? Thêm pin hoặc đổi cách mắc đèn thì độ sáng và số chỉ ampe kế thay đổi ra sao?</b>',
        (S.on ? `Mạch kín: electron dịch chuyển có hướng từ <b>cực âm</b> qua dây dẫn và đèn về <b>cực dương</b>. Chiều dòng điện quy ước (mũi tên đỏ) thì <b>ngược lại</b>: từ cực dương sang cực âm. Với ${S.pin} pin và ${nm}: U = ${fm(c.U)} V, ampe kế chỉ <b>${fm(c.I, 2)} A</b>.` : 'Mạch hở: electron vẫn có trong dây nhưng <b>không dịch chuyển có hướng</b>, không có dòng điện, đèn tắt.') + ' Thêm pin → hiệu điện thế lớn hơn → dòng điện mạnh hơn, đèn sáng hơn. Hai đèn nối tiếp sáng yếu hơn; hai đèn song song mỗi đèn sáng như khi mắc một mình.',
        [[S.on ? '⏻ Ngắt công tắc' : '⚡ Đóng công tắc', () => S.on = !S.on, 'pri'], [S.pin === 1 ? '🔋 Dùng 2 pin' : '🔋 Dùng 1 pin', () => S.pin = 3 - S.pin]]);
    }
    ctx.view([0, 12, 14], [0, 0, -0.6], { min: 5, max: 50 });
    ui.title(P, 'Mạch điện đơn giản', 'KHTN 8 · Dòng điện, nguồn điện, mạch điện');
    ui.p(P, 'Lắp mạch với một hoặc hai pin, một hoặc hai bóng đèn. Đóng, ngắt công tắc và quan sát <b>electron</b>, <b>độ sáng của đèn</b>, <b>số chỉ ampe kế</b>.');
    ui.note(P, 'Mỗi pin 1,5 V; coi mỗi bóng đèn có điện trở 5 Ω không đổi. Electron thật nhỏ hơn và chuyển động chậm hơn hình vẽ rất nhiều.');
    Lab.details(P, ANS, '<b>Dòng điện</b> là dòng các hạt mang điện dịch chuyển có hướng. Trong kim loại đó là electron tự do.<br><b>Nguồn điện</b> tạo ra và duy trì dòng điện. <b>Ampe kế</b> đo cường độ dòng điện (mắc nối tiếp); <b>vôn kế</b> đo hiệu điện thế (mắc song song).<br>1 pin: 0,30 A; 2 pin: 0,60 A; hai đèn nối tiếp: dòng giảm một nửa; hai đèn song song: mạch chính gấp đôi.');
    paint();
    return { hudOnly: true, update(dt, time) {
      const c = calc(); A.sw += clamp((S.on ? 0 : 1) - A.sw, -dt * 5, dt * 5); arm.rotation.x = 0.6 * A.sw; A.I += (c.Ib - A.I) * clamp(dt * 6);
      pins[0].visible = true; pins[1].visible = S.pin === 2; pins[0].position.set(-5, Y + 0.2, S.pin === 2 ? -0.05 : 0.75); pins[1].position.set(-5, Y + 0.2, 1.75);
      br.visible = S.mode === 2; b0.visible = S.mode !== 1; bL.visible = bR.visible = S.mode === 1; bP.visible = S.mode === 2;
      [b0, bL, bR, bP].forEach(b => b.m.emissiveIntensity = Math.pow(clamp(A.I / 0.6), 1.5) * 2.6);
      els.forEach((m, k) => { m.u += A.I * 0.11 * dt; const par = S.mode === 2 && k % 2, q = (par ? p2 : p1)(m.u), j = S.on ? 0 : 0.03; m.position.set(q[0] + Math.sin(time * 9 + k) * j, Y + 0.12, q[1] + Math.cos(time * 8 + k * 2) * j); });
      arrows.forEach(a => a.visible = S.show && S.on);
      lbU.el.textContent = 'U = ' + fm(c.U) + ' V'; lbI.el.textContent = 'I = ' + fm(S.mode === 2 ? 2 * A.I : A.I, 2) + ' A';
    } };
  },
});

/* ---------- Hiện tượng nhiễm điện ---------- */
Lab.register({
  id: 'nhiem-dien', subject: 'khtn', group: 'KHTN 8 · Hiện tượng nhiễm điện', icon: '⚡', title: 'Nhiễm điện do cọ xát', desc: 'Cọ thước nhựa vào vải; hai vật nhiễm điện hút hay đẩy nhau',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const S = { tab: 0, show: false, near: false, pair: 0 }, A = { rub: -1, q: 0, near: 0, k: 0, ang: 0, w: 0 };
    const gA = new T.Group(), gB = new T.Group(); root.add(gA, gB);
    /* A: cọ xát, hút vụn giấy */
    const rod = new T.Group(); rod.add(Lab.box(7, 0.22, 0.9, M(0xf0a020, 0.4), 0, 0, 0, 0.06)); gA.add(rod);
    const cloth = Lab.box(1.8, 0.5, 1.6, M(0x7a4bc2, 0.95), 0, 0, 0, 0.2); gA.add(cloth);
    const bits = []; for (let k = 0; k < 16; k++) { const m = new T.Mesh(new T.BoxGeometry(0.28, 0.02, 0.22), M(0xffffff, 0.9)); m.h = V(-2.6 + (k % 8) * 0.75 + Math.random() * 0.3, 0.03, 1.2 + Math.floor(k / 8) * 0.6 + Math.random() * 0.3); m.ry = Math.random() * 3; gA.add(m); bits.push(m); }
    const mk = (t, c) => { const s = Lab.ionSprite(t, c, 0.3); gA.add(s); return s; }, cR = [], cC = [], mov = [];
    for (let k = 0; k < 5; k++) { cR.push([mk('+', '#d6453d'), -2.6 + k * 1.3, 0.25], [mk('−', '#2f6fd0'), -2.0 + k * 1.3, -0.25]); cC.push([mk('+', '#d6453d'), -0.6 + k * 0.3, 0.2]); if (k) mov.push([mk('−', '#2f6fd0'), -0.6 + k * 0.3, -0.2, -2.3 + k * 1.3]); else cC.push([mk('−', '#2f6fd0'), -0.6, -0.2]); }
    /* B: hút – đẩy */
    gB.add(Lab.box(3, 0.3, 3, M(0x2b3350, 0.6), -4.6, 0.15, 0), Lab.cyl(0.1, 9, Lab.mat.metal(0xc3cad6, 0.3), -4.6, 4.6, 0), Lab.box(4.8, 0.16, 0.16, Lab.mat.metal(0xc3cad6, 0.3), -2.3, 9, 0), Lab.cyl(0.015, 4, M(0xffffff, 0.5), 0, 7, 0, 6));
    const hm = new T.MeshStandardMaterial({ color: 0xf0a020, roughness: 0.4, transparent: true }), mm = new T.MeshStandardMaterial({ color: 0xf0a020, roughness: 0.4, transparent: true });
    const hang = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 6, 16), hm); hang.rotation.z = Math.PI / 2; const hg = new T.Group(); hg.position.y = 5; hg.add(hang); gB.add(hg);
    const hand = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 5, 16), mm); hand.rotation.x = Math.PI / 2; gB.add(hand);
    const sH = [Lab.ionSprite('−', '#2f6fd0', 0.4), Lab.ionSprite('+', '#d6453d', 0.4)], sM = [Lab.ionSprite('−', '#2f6fd0', 0.4), Lab.ionSprite('+', '#d6453d', 0.4)]; sH.forEach(s => { s.position.set(2.4, 0.5, 0); hg.add(s); }); sM.forEach(s => gB.add(s));
    const PAIR = [['Nhựa – nhựa', 0, 0], ['Thủy tinh – thủy tinh', 1, 1], ['Nhựa – thủy tinh', 0, 1]], COL = [0xf0a020, 0xcfeaf5];
    const lbR = ctx.label('', V(0, 4.4, 0), 'red'); lbR.pri = 4;
    const view = () => { S.near = false; if (S.tab) ctx.view([4, 8, 15], [0, 4.2, 0], { min: 5, max: 45 }); else ctx.view([0, 6, 14], [0, 1.4, 0.6], { min: 4, max: 40 }); };
    function paint() {
      const chips = tabs(S, ['Cọ xát', 'Hút hay đẩy'], view);
      if (S.tab === 0) lead(hud, paint, S, chips, 'Thước nhựa và mảnh vải khô', 'Cọ thước nhựa vào vải khô nhiều lần rồi đưa lại gần các vụn giấy. <b>Dự đoán: chuyện gì xảy ra với vụn giấy? Trước khi cọ thì sao?</b>',
        'Khi cọ xát, một số <b>electron dịch chuyển từ vải sang thước nhựa</b>. Thước thừa electron nên <b>nhiễm điện âm</b>, vải thiếu electron nên nhiễm điện dương. Vật nhiễm điện có khả năng <b>hút các vật nhỏ, nhẹ</b>. Bấm kết luận để thấy các điện tích.',
        [['🧽 Cọ xát', () => { if (A.rub < 0) { A.rub = 0; S.near = false; } }, 'pri'], [S.near ? '↩ Đưa thước ra xa' : '⤓ Đưa lại gần vụn giấy', () => S.near = !S.near], ['↺ Làm lại', () => { A.q = 0; A.rub = -1; S.near = false; }]]);
      else { const p = PAIR[S.pair], same = p[1] === p[2];
        lead(hud, paint, S, chips, 'Hai thanh đã được cọ xát', 'Thanh nhựa cọ vào vải khô, thanh thủy tinh cọ vào lụa. Một thanh treo bằng sợi chỉ, thanh kia đưa lại gần một đầu. <b>Dự đoán: hai thanh hút nhau hay đẩy nhau?</b>',
          (same ? 'Hai thanh cùng loại nhiễm điện <b>cùng dấu</b> nên <b>đẩy nhau</b>.' : 'Nhựa nhiễm điện âm, thủy tinh nhiễm điện dương: hai vật nhiễm điện <b>khác dấu</b> nên <b>hút nhau</b>.') + ' Có hai loại điện tích: dương (+) và âm (−). Cùng loại thì đẩy nhau, khác loại thì hút nhau.',
          PAIR.map((x, k) => [x[0], () => { S.pair = k; S.near = false; S.show = false; }, k === S.pair ? 'pri' : '']).concat([[S.near ? '↩ Đưa ra xa' : '⤓ Đưa lại gần', () => S.near = !S.near, 'pri']])); }
    }
    ui.title(P, 'Hiện tượng nhiễm điện', 'KHTN 8 · Hiện tượng nhiễm điện');
    ui.p(P, 'Thẻ <b>Cọ xát</b>: làm thước nhựa nhiễm điện và thử hút vụn giấy. Thẻ <b>Hút hay đẩy</b>: cho hai thanh đã nhiễm điện lại gần nhau.');
    ui.note(P, 'Các quả cầu (+), (−) minh họa điện tích chỉ hiện khi bấm <b>💡 Hiện kết luận</b>. Số lượng vẽ ít hơn thực tế rất nhiều.');
    Lab.details(P, ANS, 'Nguyên tử trung hòa có số điện tích dương bằng số electron. Vật <b>nhận thêm electron</b> thì nhiễm điện âm, <b>mất bớt electron</b> thì nhiễm điện dương. Chỉ có electron dịch chuyển, điện tích dương không dịch chuyển.<br>Quy ước: thanh nhựa sẫm màu cọ vải khô nhiễm điện âm; thanh thủy tinh cọ lụa nhiễm điện dương.');
    view(); paint();
    return { hudOnly: true, update(dt, time) {
      gA.visible = S.tab === 0; gB.visible = S.tab === 1;
      if (A.rub >= 0) { A.rub += dt / 3; A.q = Math.max(A.q, smooth(clamp(A.rub * 1.2))); if (A.rub >= 1) A.rub = -1; }
      A.near += clamp((S.near ? 1 : 0) - A.near, -dt * 1.5, dt * 1.5); const nr = S.tab === 0 ? smooth(A.near) : 0, ry = lerp(3, 1.0, nr), rz = lerp(0, 1.5, nr); rod.position.set(0, ry, rz);
      const cx = A.rub >= 0 ? Math.sin(A.rub * Math.PI * 6) * 2.4 : 4.4, cy = A.rub >= 0 ? ry + 0.3 : 0.28; cloth.position.set(cx, cy, A.rub >= 0 ? rz : 1.2);
      bits.forEach((m, k) => { const st = A.q > 0.5 ? smooth(clamp(A.near * 2.4 - 0.9 - (k % 5) * 0.08)) : 0; m.position.set(m.h.x, lerp(m.h.y, ry - 0.14, st), lerp(m.h.z, rz - 0.2 + (k % 3) * 0.2, st)); m.rotation.set(st * Math.sin(time * 6 + k) * 0.3, m.ry, st * 0.4); });
      const sh = S.show && S.tab === 0; cR.forEach(c => { c[0].visible = sh; c[0].position.set(c[1], ry + c[2] + 0.4, rz + 0.5); }); cC.forEach(c => { c[0].visible = sh; c[0].position.set(cx + c[1], cy + 0.45 + c[2], cloth.position.z + 0.85); });
      mov.forEach(c => { c[0].visible = sh; c[0].position.set(lerp(cx + c[1], c[3], A.q), lerp(cy + 0.45 + c[2], ry + 0.4 - 0.25, A.q), lerp(cloth.position.z + 0.85, rz + 0.5, A.q)); });
      lbR.on = S.tab === 0; lbR.anchor = V(-3.6, ry + 1, rz); lbR.el.textContent = A.q < 0.5 ? 'Thước chưa nhiễm điện' : 'Thước đã nhiễm điện';
      const p = PAIR[S.pair], same = p[1] === p[2]; hm.color.set(COL[p[1]]); mm.color.set(COL[p[2]]); hm.opacity = p[1] ? 0.6 : 1; mm.opacity = p[2] ? 0.6 : 1;
      A.k += clamp((S.near && S.tab === 1 ? 1 : 0) - A.k, -dt * 1.2, dt * 1.2); const tg = smooth(A.k) * (same ? 0.75 : -0.42); A.w += ((tg - A.ang) * 6 - A.w * 2.2) * dt; A.ang += A.w * dt; hg.rotation.y = A.ang;
      hand.position.set(2.4, 5, lerp(6, 1.6, smooth(A.k))); sH.forEach((s, j) => s.visible = S.show && j === p[1]); sM.forEach((s, j) => { s.visible = S.show && j === p[2]; s.position.set(2.4, 5.5, hand.position.z - 2.2); });
    } };
  },
});

/* ---------- Ba hình thức truyền nhiệt ---------- */
Lab.register({
  id: 'truyen-nhiet', subject: 'khtn', group: 'KHTN 8 · Sự truyền nhiệt', icon: '♨️', title: 'Ba cách truyền nhiệt', desc: 'Ba thí nghiệm về ba hình thức truyền nhiệt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const S = { tab: 0, on: false, show: false }, A = { t: 0 }, G = [0, 1, 2].map(() => { const g = new T.Group(); root.add(g); return g; });
    const coldC = new T.Color(), hotC = new T.Color(0xff3a1a), tc = new T.Color();
    /* 0: dẫn nhiệt – ba thanh đồng, nhôm, thủy tinh */
    const ROD = [['Đồng', 0xc8763a, 1.0, -1.7], ['Nhôm', 0xc9ced6, 0.6, 0], ['Thủy tinh', 0xbfe3ee, 0.045, 1.7]], rods = ROD.map(r => {
      const segs = []; for (let k = 0; k < 12; k++) { const m = new T.Mesh(new T.CylinderGeometry(0.16, 0.16, 0.72, 14), new T.MeshStandardMaterial({ color: r[1], roughness: 0.4, metalness: r[0] === 'Thủy tinh' ? 0 : 0.6, emissive: 0xff3a1a, emissiveIntensity: 0 })); m.rotation.z = Math.PI / 2; m.position.set(-4 + 0.36 + k * 0.72, 4, r[3]); G[0].add(m); segs.push(m); }
      const pins = [-1.6, 0.3, 2.2, 4.1].map(x => { const p = new T.Group(); p.add(Lab.cyl(0.03, 0.7, Lab.mat.metal(0xdfe4ec, 0.2), 0, -0.35, 0, 6), new T.Mesh(new T.SphereGeometry(0.13, 10, 8), M(0xfff2c0, 0.6))); p.x = x; p.position.set(x, 3.84, r[3]); p.td = -1; G[0].add(p); return p; });
      return { r, segs, pins, lb: ctx.label(r[0], V(5.2, 4.6, r[3])) };
    });
    G[0].add(Lab.box(0.8, 4.4, 4.6, M(0x2b3350, 0.6), -4.5, 2.2, 0), Lab.box(1.6, 1.2, 4.4, M(0x8f98a8, 0.5), -3.2, 0.6, 0)); const fl0 = ROD.map(r => flame(G[0], -3.2, 1.3, r[3], 1.15));
    /* 1: đối lưu */
    const bk = Lab.beaker(2.3, 4.8); bk.position.y = 2.2; G[1].add(bk); const wl = new Lab.Liquid(bk.profile, 0xcfe6ff, 0.4); wl.set(0.06, 4); bk.add(wl.mesh);
    { const ring = new T.Mesh(new T.TorusGeometry(2.4, 0.08, 8, 40), Lab.mat.metal(0x8f98a8, 0.3)); ring.rotation.x = Math.PI / 2; ring.position.y = 2.15; G[1].add(ring); for (let k = 0; k < 3; k++) G[1].add(Lab.cyl(0.07, 2.2, Lab.mat.metal(0x8f98a8, 0.3), 2.4 * Math.cos(k * 2.094), 1.05, 2.4 * Math.sin(k * 2.094), 8)); G[1].add(Lab.cyl(0.5, 0.9, M(0x8f98a8, 0.5), -1.3, 0.45, 0, 20)); }
    const fl1 = flame(G[1], -1.3, 0.9, 0, 1.0), pg = new T.SphereGeometry(0.09, 8, 6), pm = new T.MeshStandardMaterial({ color: 0x9a2ad0, emissive: 0x5a1490, emissiveIntensity: 0.4 }), parts = []; for (let k = 0; k < 54; k++) { const m = new T.Mesh(pg, pm); m.ph = Math.random(); m.rf = 0.45 + Math.random() * 0.55; m.z = (Math.random() - 0.5) * 1.6; G[1].add(m); parts.push(m); }
    const lbCv = ctx.label('Tinh thể thuốc tím', V(-1.3, 2.0, 2.4));
    /* 2: bức xạ nhiệt */
    const lampM = new T.MeshStandardMaterial({ color: 0xfff6d0, emissive: 0xffb030, emissiveIntensity: 0 }), lamp = new T.Mesh(new T.SphereGeometry(0.8, 24, 16), lampM); lamp.position.y = 3.4; G[2].add(lamp, Lab.cyl(0.35, 2.6, M(0x2b3350, 0.6), 0, 1.3, 0, 16), Lab.cyl(1.0, 0.3, M(0x2b3350, 0.6), 0, 0.15, 0, 28));
    const fk = [[-4.6, 0x1b1b1f, 'Bình sơn đen'], [4.6, 0xf4f4f0, 'Bình sơn trắng']].map(f => { const g = Lab.lathe([[0, 0], [1.3, 0], [1.4, 0.15], [0.42, 2.4], [0.42, 3.3], [0, 3.3]], 32), m = new T.Mesh(g, new T.MeshStandardMaterial({ color: f[1], roughness: f[1] < 0x800000 ? 0.95 : 0.25 })); m.position.set(f[0], 1.8, 0); m.castShadow = true; G[2].add(m, Lab.cyl(0.07, 3.4, Lab.mat.glass(0.4), f[0], 6, 0, 8), Lab.box(2.6, 1.8, 2.6, M(0x8f98a8, 0.5), f[0], 0.9, 0)); return { x: f[0], T: 25, nm: ctx.label(f[2], V(f[0], 2.6, 2.2)), lb: ctx.label('', V(f[0], 8.2, 0), 'red') }; });
    const rayM = new T.MeshBasicMaterial({ color: 0xffd040, transparent: true, opacity: 0.8 }), rays = []; for (let k = 0; k < 20; k++) { const m = new T.Mesh(new T.SphereGeometry(0.08, 8, 6), rayM); m.dir = k % 2 ? 1 : -1; m.ph = k / 20; m.dy = ((k * 7) % 5 - 2) * 0.22; G[2].add(m); rays.push(m); }
    const TXT = [
      ['Dẫn nhiệt', 'Ba thanh cùng kích thước', 'Dưới mỗi thanh có bốn chiếc đinh gắn bằng sáp. Đốt nóng một đầu. <b>Dự đoán: đinh ở thanh nào rơi trước? Trên một thanh, đinh nào rơi trước?</b>', 'Đinh gần ngọn lửa rơi trước: nhiệt truyền <b>từ phần nóng sang phần lạnh hơn</b> của vật. Đây là <b>sự dẫn nhiệt</b>, hình thức truyền nhiệt chủ yếu của <b>chất rắn</b>. Đồng dẫn nhiệt tốt hơn nhôm; thủy tinh dẫn nhiệt kém.', ['🔥 Đốt nóng', '⏻ Tắt lửa']],
      ['Đối lưu', 'Cốc nước có tinh thể thuốc tím ở đáy', 'Đun nóng đáy cốc ngay dưới chỗ có thuốc tím. <b>Dự đoán: dòng nước màu tím sẽ di chuyển theo đường nào?</b>', 'Nước nóng nở ra, nhẹ hơn nên <b>đi lên</b>; nước lạnh ở trên nặng hơn <b>chìm xuống</b>, tạo thành dòng tuần hoàn. Truyền nhiệt bằng các dòng chất lỏng hoặc chất khí gọi là <b>đối lưu</b>.', ['🔥 Đun nóng', '⏻ Tắt lửa']],
      ['Bức xạ nhiệt', 'Hai bình đặt cách đèn như nhau', 'Một bình sơn đen, một bình sơn trắng, đều có nhiệt kế. Bật đèn sưởi. <b>Dự đoán: bình nào nóng lên nhanh hơn? Nhiệt đi từ đèn tới bình bằng cách nào?</b>', 'Nhiệt truyền từ đèn tới bình bằng các <b>tia nhiệt đi thẳng</b>, không cần chất trung gian (truyền được cả trong chân không). Đây là <b>bức xạ nhiệt</b>. Vật <b>màu sẫm, bề mặt xù xì</b> hấp thụ tia nhiệt tốt hơn vật màu sáng, nhẵn.', ['💡 Bật đèn sưởi', '⏻ Tắt đèn']],
    ];
    const view = () => ctx.view(S.tab === 0 ? [1, 7, 15] : S.tab === 1 ? [0, 6, 15] : [0, 7, 19], S.tab === 0 ? [0.4, 2.4, 0] : S.tab === 1 ? [0, 3.2, 0] : [0, 3.6, 0], { min: 5, max: 45 });
    function reset() { S.on = false; A.t = 0; rods.forEach(r => r.pins.forEach(p => p.td = -1)); fk.forEach(f => f.T = 25); }
    function paint() { const t = TXT[S.tab]; lead(hud, paint, S, TXT.map((x, k) => [x[0], () => { if (S.tab !== k) { S.tab = k; S.show = false; reset(); view(); } }, k === S.tab ? 'on' : '']), t[1], t[2], t[3], [[S.on ? t[4][1] : t[4][0], () => S.on = !S.on, 'pri'], ['↺ Làm lại', reset]]); }
    ui.title(P, 'Ba hình thức truyền nhiệt', 'KHTN 8 · Sự truyền nhiệt');
    ui.p(P, 'Ba thí nghiệm ứng với ba hình thức truyền nhiệt: <b>dẫn nhiệt</b>, <b>đối lưu</b> và <b>bức xạ nhiệt</b>. Chọn thẻ trong khung phía dưới.');
    ui.note(P, 'Thời gian đã được rút ngắn. Nhiệt độ ghi trên nhiệt kế là số minh họa cho xu hướng.');
    Lab.details(P, ANS, '<b>Dẫn nhiệt:</b> chất rắn dẫn nhiệt tốt (kim loại tốt nhất), chất lỏng và chất khí dẫn nhiệt kém.<br><b>Đối lưu:</b> xảy ra trong chất lỏng và chất khí, không xảy ra trong chất rắn. Vì vậy phải đun từ phía dưới.<br><b>Bức xạ nhiệt:</b> nhiệt từ Mặt Trời tới Trái Đất. Mùa hè nên mặc áo sáng màu.');
    view(); paint();
    return { hudOnly: true, update(dt, time) {
      G.forEach((g, k) => g.visible = k === S.tab); if (S.on) A.t += dt; lbCv.on = S.tab === 1; fk.forEach(f => f.lb.on = f.nm.on = S.tab === 2); rods.forEach(r => r.lb.on = S.tab === 0);
      if (S.tab === 0) { fl0.forEach(f => flick(f, time, S.on)); rods.forEach(o => { const xf = -3.4 + o.r[2] * A.t;
        o.segs.forEach(m => { const ht = smooth(clamp((xf - m.position.x) / 1.6 + 0.5)); m.material.emissiveIntensity = 0.75 * ht; m.material.color.lerpColors(coldC.set(o.r[1]), hotC, ht * 0.5); });
        o.pins.forEach(p => { if (p.td < 0 && xf > p.x + 0.3) p.td = A.t; const d = p.td < 0 ? 0 : A.t - p.td; p.position.y = Math.max(0.2, 3.84 - 7 * d * d); p.rotation.z = p.position.y <= 0.2 ? 1.5 : 0; }); }); }
      if (S.tab === 1) { flick(fl1, time, S.on); const rel = A.t * 5; parts.forEach((m, k) => { const act = clamp(rel - k * 0.7), th = (time * 0.11 * (S.on ? 1 : 0.25) + m.ph) * 6.283, rx = 1.55 * m.rf, ry = 1.6 * m.rf;
        const x = lerp(-1.3 + (k % 7 - 3) * 0.09, 0.15 - rx * Math.cos(th), act), y = lerp(2.34 + (k % 3) * 0.05, 2.25 + 1.95 + ry * Math.sin(th), act); m.position.set(x, y, lerp((k % 5 - 2) * 0.1, m.z * m.rf, act)); });
        wl.color(tc.set(0xcfe6ff).lerp(new T.Color(0xc9a0ea), clamp(A.t / 30))); }
      if (S.tab === 2) { lampM.emissiveIntensity = S.on ? 2.2 + 0.1 * Math.sin(time * 20) : 0; rays.forEach(m => { const u = (time * 0.5 + m.ph) % 1; m.visible = S.on; m.position.set(m.dir * (0.9 + u * 3.0), 3.4 + m.dy * u * 2 - u * 0.9, 0); });
        fk.forEach((f, k) => { const tg = S.on ? (k ? 37 : 55) : 25; f.T += (tg - f.T) * dt / (S.on ? 12 : 20); f.lb.el.textContent = fm(f.T) + ' °C'; }); }
    } };
  },
});

/* ---------- Sự nở vì nhiệt ---------- */
Lab.register({
  id: 'no-vi-nhiet', subject: 'khtn', group: 'KHTN 8 · Sự nở vì nhiệt', icon: '🌡️', title: 'Sự nở vì nhiệt', desc: 'Quả cầu và vòng kim loại, băng kép, chất lỏng nở vì nhiệt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const S = { tab: 0, show: false, hot: 0, bi: 0, bath: false }, A = { heat: 0, drop: -1, bi: 0, lq: 0, res: '' }, G = [0, 1, 2].map(() => { const g = new T.Group(); root.add(g); return g; });
    /* 0: quả cầu – vòng kim loại */
    G[0].add(Lab.box(3, 0.3, 3, M(0x2b3350, 0.6), 4.4, 0.15, 0), Lab.cyl(0.1, 5, Lab.mat.metal(0xc3cad6, 0.3), 4.4, 2.6, 0), Lab.box(1.7, 0.14, 0.14, Lab.mat.metal(0xc3cad6, 0.3), 3.6, 4, 0));
    const ring = new T.Mesh(new T.TorusGeometry(0.92, 0.13, 12, 40), Lab.mat.metal(0xd8a020, 0.3)); ring.rotation.x = Math.PI / 2; ring.position.set(2, 4, 0); G[0].add(ring);
    const bm = new T.MeshStandardMaterial({ color: 0xc8763a, roughness: 0.3, metalness: 0.7, emissive: 0xff3a1a, emissiveIntensity: 0 }), ball = new T.Group(); ball.add(new T.Mesh(new T.SphereGeometry(0.75, 28, 20), bm), Lab.cyl(0.03, 2.4, Lab.mat.metal(0xdfe4ec, 0.2), 0, 1.9, 0, 6), Lab.cyl(0.12, 1.2, M(0x6b4a2a, 0.7), 0, 3.6, 0, 10)); G[0].add(ball);
    G[0].add(Lab.cyl(0.5, 1.0, M(0x8f98a8, 0.5), -2.6, 0.5, 0, 20)); const flB = flame(G[0], -2.6, 1.0, 0, 1.2);
    const cup = Lab.beaker(1.3, 2.2); cup.position.set(-5.6, 0, 0); G[0].add(cup); const cw = new Lab.Liquid(cup.profile, 0x9fd4f0, 0.5); cw.set(0.06, 1.7); cup.add(cw.mesh);
    const lbB = ctx.label('', V(2, 6.4, 0), 'red'); lbB.pri = 4;
    /* 1: băng kép */
    G[1].add(Lab.box(1, 3.4, 2, M(0x2b3350, 0.6), -4.2, 1.7, 0), Lab.cyl(0.5, 1.0, M(0x8f98a8, 0.5), 0, 0.5, 0, 20)); const flS = flame(G[1], 0, 1.0, 0, 1.2), segs = [];
    for (let k = 0; k < 16; k++) { const g = new T.Group(); g.add(Lab.box(0.5, 0.09, 0.9, M(0xc8763a, 0.4), 0.25, 0.045, 0, 0.01), Lab.box(0.5, 0.09, 0.9, M(0x8a93a6, 0.4), 0.25, -0.045, 0, 0.01)); G[1].add(g); segs.push(g); }
    const lbT1 = [ctx.label('Đồng (phía trên)', V(-2.6, 4.4, 0)), ctx.label('Thép (phía dưới)', V(-2.6, 2.4, 0))], lbT2 = []; const snow = ctx.label('❄ Đang làm lạnh', V(0, 1.6, 0));
    /* 2: chất lỏng */
    const LQ = [['Rượu', 0xd6453d, 3.4, -3.4], ['Dầu', 0xe6c84a, 2.3, 0], ['Nước', 0x4aa3df, 0.7, 3.4]], cols = LQ.map(l => { const v = Lab.vessel([[0, 0], [0.9, 0], [1.15, 0.5], [1.15, 1.5], [0.16, 2.3], [0.16, 8.2]], { rim: false }); v.position.set(l[3], 0.5, 0); G[2].add(v); const lq = new Lab.Liquid(v.profile, l[1], 0.75); v.add(lq.mesh); lbT2.push(ctx.label(l[0], V(l[3], 9.3, 0))); return lq; });
    const tray = new T.Mesh(new T.BoxGeometry(11, 2.4, 3.6), Lab.mat.glass(0.14)); tray.position.y = 1.3; tray.renderOrder = 6; const twM = new T.MeshStandardMaterial({ color: 0x9fd4f0, transparent: true, opacity: 0.4, depthWrite: false }), tw = new T.Mesh(new T.BoxGeometry(10.9, 1.8, 3.5), twM); tw.position.y = 1.05; tw.renderOrder = 3; G[2].add(tray, tw, Lab.box(11.4, 0.2, 4, M(0x2b3350, 0.6), 0, 0.1, 0));
    G[2].add(Lab.box(9.6, 0.03, 0.03, M(0xffffff, 0.5), 0, 4.82, 0.2, 0.005)); lbT2.push(ctx.label('Mực ban đầu', V(5.6, 4.82, 0)));
    const TXT = [
      ['Chất rắn', 'Quả cầu và vòng kim loại', 'Khi nguội, quả cầu lọt vừa khít qua vòng. Hơ nóng quả cầu rồi thả lại. <b>Dự đoán: quả cầu có còn lọt qua vòng không? Nhúng vào nước lạnh rồi thả thì sao?</b>', 'Quả cầu nóng <b>không lọt</b> qua vòng vì nó đã <b>nở ra</b>; làm lạnh thì nó <b>co lại</b> và lọt qua như cũ. Chất rắn nở ra khi nóng lên, co lại khi lạnh đi.'],
      ['Băng kép', 'Băng kép đồng – thép', 'Hai lá kim loại đồng và thép được tán chặt vào nhau. <b>Dự đoán: đốt nóng thì băng kép cong về phía nào? Làm lạnh thì sao?</b>', 'Khi nóng, đồng <b>nở nhiều hơn</b> thép nên lá đồng dài hơn, băng kép <b>cong về phía thép</b>. Khi lạnh thì ngược lại. Các chất rắn khác nhau nở vì nhiệt khác nhau. Băng kép dùng để đóng ngắt mạch điện tự động (bàn là).'],
      ['Chất lỏng', 'Ba bình rượu, dầu, nước', 'Ba bình giống nhau, mực chất lỏng trong ống ban đầu bằng nhau, đặt trong chậu. <b>Dự đoán: đổ nước nóng vào chậu thì mực chất lỏng trong ống thay đổi thế nào? Ba ống có dâng như nhau không?</b>', 'Mực chất lỏng trong cả ba ống đều <b>dâng lên</b>: chất lỏng nở ra khi nóng lên. Rượu dâng nhiều nhất, rồi đến dầu, nước dâng ít nhất: các chất lỏng khác nhau <b>nở vì nhiệt khác nhau</b>. Chất lỏng nở vì nhiệt nhiều hơn chất rắn.'],
    ];
    const view = () => ctx.view(S.tab === 2 ? [0, 7, 19] : [0, 6, 16], S.tab === 2 ? [0, 4, 0] : [0, 2.8, 0], { min: 5, max: 45 });
    function paint() {
      const t = TXT[S.tab], btns = S.tab === 0 ? [['🔥 Hơ nóng quả cầu', () => { S.hot = 1; A.drop = -1; }, 'pri'], ['❄ Nhúng nước lạnh', () => { S.hot = -1; A.drop = -1; }], ['⤓ Thả qua vòng', () => { if (Math.abs(S.hot) !== 1 || true) { S.hot = S.hot > 0 ? 2 : 0; A.drop = 0; } }, 'pri']]
        : S.tab === 1 ? [['🔥 Đốt nóng', () => S.bi = 1, S.bi === 1 ? 'pri' : ''], ['🌤 Nhiệt độ phòng', () => S.bi = 0, S.bi === 0 ? 'pri' : ''], ['❄ Làm lạnh', () => S.bi = -1, S.bi === -1 ? 'pri' : '']]
        : [[S.bath ? '🧊 Thay bằng nước nguội' : '♨ Đổ nước nóng vào chậu', () => S.bath = !S.bath, 'pri']];
      lead(hud, paint, S, tabs(S, TXT.map(x => x[0]), view), t[1], t[2], t[3], btns);
    }
    ui.title(P, 'Sự nở vì nhiệt', 'KHTN 8 · Sự nở vì nhiệt');
    ui.p(P, 'Ba thí nghiệm: chất rắn nở ra khi nóng lên; các chất rắn khác nhau nở khác nhau (băng kép); chất lỏng nở vì nhiệt.');
    ui.note(P, 'Độ nở đã được <b>phóng đại</b> để nhìn rõ trên màn chiếu.');
    Lab.details(P, ANS, 'Chất khí nở vì nhiệt nhiều hơn chất lỏng, chất lỏng nở nhiều hơn chất rắn. Các chất khí khác nhau nở vì nhiệt giống nhau.<br><b>Vận dụng:</b> chừa khe hở ở chỗ nối đường ray, cầu; không đổ nước thật đầy ấm khi đun; nhiệt kế chất lỏng.');
    view(); paint();
    return { hudOnly: true, update(dt, time) {
      G.forEach((g, k) => g.visible = k === S.tab); lbB.on = S.tab === 0; lbT1.forEach(l => l.on = S.tab === 1); lbT2.forEach(l => l.on = S.tab === 2); snow.on = S.tab === 1 && S.bi === -1;
      /* quả cầu: hot 1 = đang hơ, -1 = đang nhúng, 2 = nóng và thả, 0 = nguội và thả/đứng yên */
      const heating = S.hot === 1, cooling = S.hot === -1; A.heat += clamp((heating || S.hot === 2 ? 1 : 0) - A.heat, -dt * (cooling ? 0.8 : 0.1), dt * 0.4);
      bm.emissiveIntensity = 0.7 * A.heat; ball.children[0].scale.setScalar(1 + 0.1 * A.heat); flick(flB, time, heating);
      let px = 2, py = 6.3; if (heating) { px = -2.6; py = 3.2; } else if (cooling) { px = -5.6; py = 1.5; }
      if (A.drop >= 0) { A.drop = Math.min(1, A.drop + dt / 1.6); const fits = A.heat < 0.35, bot = fits ? 1.6 : 4.0 + 0.44; py = lerp(6.3, bot, smooth(A.drop)); if (A.drop >= 1) A.res = fits ? 'Quả cầu lọt qua vòng' : 'Quả cầu không lọt qua vòng'; } else A.res = heating ? 'Đang hơ nóng…' : cooling ? 'Đang làm lạnh…' : '';
      ball.position.lerp(V(px, py, 0), clamp(dt * 4)); lbB.el.textContent = A.res; lbB.on = S.tab === 0 && !!A.res;
      /* băng kép */
      A.bi += clamp(S.bi - A.bi, -dt * 0.5, dt * 0.5); flick(flS, time, S.bi === 1); const kap = -0.085 * A.bi; let x = -3.7, y = 3.4, th = 0;
      segs.forEach(g => { g.position.set(x, y, 0); g.rotation.z = th; x += 0.5 * Math.cos(th); y += 0.5 * Math.sin(th); th += kap; });
      /* chất lỏng */
      A.lq += clamp((S.bath ? 1 : 0) - A.lq, -dt * 0.25, dt * 0.25); cols.forEach((lq, k) => lq.set(0.05, 4.32 + LQ[k][2] * smooth(A.lq))); twM.color.set(0x9fd4f0).lerp(tc.set(0xf0a890), smooth(A.lq));
    } };
  },
});
const tc = new T.Color();
})();
