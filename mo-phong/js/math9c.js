/* Toán 9 – hình trụ, hình nón, hình cầu (3D): tạo thành bằng cách quay hình phẳng; thể tích bằng cách đong rồi đổ */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const { ANS } = Lab.k, { sld } = Lab.k12p, { top } = Lab.k6, { SUB, fm } = Lab.km, { GR9 } = Lab.km9;
const D2R = Math.PI / 180, PI2 = Math.PI * 2, LES = 'Hình trụ – Hình nón – Hình cầu', sm = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const ring = (r, col = 0xffffff) => { const p = []; for (let i = 0; i < 64; i++) p.push(new T.Vector3(r * Math.cos(i / 64 * PI2), 0, r * Math.sin(i / 64 * PI2))); return new T.LineLoop(new T.BufferGeometry().setFromPoints(p), new T.LineBasicMaterial({ color: col })); };

/* ---------- Quay hình chữ nhật, tam giác vuông, nửa hình tròn quanh một trục ---------- */
Lab.register({
  id: 'hinh-tron-xoay', subject: SUB, group: GR9 + LES, icon: '🌀', title: 'Hình trụ, hình nón, hình cầu', desc: 'Quay hình chữ nhật, tam giác vuông, nửa hình tròn một vòng quanh một cạnh (hoặc đường kính) để thấy hình trụ, hình nón, hình cầu hiện ra',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { show: false, k: 0, r: 1.8, h: 3.4 }, A = { th: 0, run: 0 }, Y0 = 4.0; let sig = '', lth = -1;
    const G = new T.Group(); G.position.y = Y0;
    const surf = new T.Mesh(new T.BufferGeometry(), new T.MeshStandardMaterial({ color: 0x6fb6ff, roughness: 0.45, side: T.DoubleSide, transparent: true, opacity: 0.5, depthWrite: false }));
    const flat = new T.Mesh(new T.BufferGeometry(), new T.MeshStandardMaterial({ color: 0xffd84a, roughness: 0.5, side: T.DoubleSide })), piv = new T.Group(); piv.add(flat);
    const axis = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 1, 8), new T.MeshBasicMaterial({ color: 0xffffff }));
    G.add(surf, piv, axis); root.add(Lab.box(14, 0.2, 6, M(0x39456b, 0.8), 0, Y0 - 0.1, 0, 0.04), G); surf.renderOrder = 2;
    const NM = ['Hình chữ nhật', 'Tam giác vuông', 'Nửa hình tròn'], OUT = ['hình trụ', 'hình nón', 'hình cầu'], HH = () => S.k === 2 ? 2 * S.r : S.h;
    const prof = () => { const r = S.r, h = S.h; if (S.k === 0) return [[0, 0], [r, 0], [r, h], [0, h]]; if (S.k === 1) return [[0, 0], [r, 0], [0, h]]; const p = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI; p.push([r * Math.sin(t), r - r * Math.cos(t)]); } return p; };
    const lA = ctx.label('trục quay', V(0, 0, 0)), lR = ctx.label('', V(0, 0, 0)), lH = ctx.label('', V(0, 0, 0)), lL = ctx.label('đường sinh l', V(0, 0, 0)), lb = top(ctx);
    const sync = () => { const s = S.k + '|' + S.r + '|' + S.h; if (s === sig) return; sig = s; A.th = 0; A.run = 0; lth = -1; const p = prof(), sh = new T.Shape(); p.forEach((q, i) => i ? sh.lineTo(q[0], q[1]) : sh.moveTo(q[0], q[1])); flat.geometry.dispose(); flat.geometry = new T.ShapeGeometry(sh, 24);
      const H = HH(); axis.scale.y = H + 1.6; axis.position.y = H / 2; lA.anchor.set(0, Y0 + H + 1.1, 0); lR.el.textContent = S.k === 2 ? 'bán kính R' : 'bán kính đáy r'; lR.anchor.set(S.r / 2, S.k === 2 ? Y0 + S.r - 0.3 : Y0 - 0.35, 0.3); lH.on = S.k < 2; lH.el.textContent = 'chiều cao h'; lH.anchor.set(-0.9, Y0 + S.h / 2, 0); lL.on = S.k === 1; lL.anchor.set(S.r / 2 + 0.9, Y0 + S.h / 2 + 0.2, 0); };
    const go = () => { sync(); if (A.th >= PI2) A.th = 0; A.run = 1; };
    function paint() { sync(); const r = S.r, h = S.h, l = Math.sqrt(r * r + h * h);
      lead(hud, paint, S, NM.map((n, i) => [n, () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']), 'Quay hình phẳng một vòng quanh trục thì được hình gì?',
        [`Hình chữ nhật có một cạnh nằm trên trục quay; cạnh vuông góc với trục dài r = ${fm(r)}, cạnh dọc theo trục dài h = ${fm(h, 2)}. <b>Dự đoán: quay hình chữ nhật một vòng quanh trục thì nó quét thành hình gì? Cạnh nào tạo ra mặt đáy, cạnh nào tạo ra mặt xung quanh?</b>`, `Tam giác vuông có một cạnh góc vuông nằm trên trục quay; hai cạnh góc vuông là r = ${fm(r)} và h = ${fm(h, 2)}. <b>Dự đoán: quay tam giác vuông một vòng quanh trục thì được hình gì? Cạnh huyền tạo ra phần nào của hình?</b>`, `Nửa hình tròn bán kính R = ${fm(r)} có đường kính nằm trên trục quay. <b>Dự đoán: quay nửa hình tròn một vòng quanh đường kính thì được hình gì? Mọi điểm trên mặt của hình đó cách tâm bao nhiêu?</b>`][S.k],
        [`Được <b>hình trụ</b>: hai cạnh vuông góc với trục quét thành hai <b>đáy</b> là hai hình tròn bán kính r; cạnh song song với trục quét thành <b>mặt xung quanh</b>, mỗi vị trí của nó là một <b>đường sinh</b>, có độ dài bằng chiều cao h. S<sub>xq</sub> = 2πrh ≈ ${fm(PI2 * r * h, 2)}; V = πr²h ≈ ${fm(Math.PI * r * r * h, 2)}.`, `Được <b>hình nón</b>: cạnh góc vuông r quét thành <b>đáy</b> hình tròn; cạnh huyền quét thành <b>mặt xung quanh</b>, mỗi vị trí của nó là một <b>đường sinh</b> l = √(r² + h²) ≈ ${fm(l, 2)}; đầu mút trên trục là <b>đỉnh</b>. S<sub>xq</sub> = πrl ≈ ${fm(Math.PI * r * l, 2)}; V = ⅓πr²h ≈ ${fm(Math.PI * r * r * h / 3, 2)}.`, `Được <b>hình cầu</b>: nửa đường tròn quét thành <b>mặt cầu</b>, mọi điểm trên mặt cầu cách tâm một khoảng bằng R. Cắt hình cầu bởi một mặt phẳng luôn được hình tròn. S = 4πR² ≈ ${fm(4 * Math.PI * r * r, 2)}; V = <sup>4</sup>⁄<sub>3</sub>πR³ ≈ ${fm(4 / 3 * Math.PI * r * r * r, 2)}.`][S.k],
        [[A.run ? '… đang quay' : A.th >= PI2 ? '✔ Đã quay đủ một vòng' : '▶ Quay một vòng quanh trục', go, 'pri'], ['↺ Trả về hình phẳng', () => { A.th = 0; A.run = 0; }]],
        sld(...[hS(S.k === 2 ? 'Bán kính R' : 'Bán kính đáy r', 1, 2.2, 0.2, S.r, v => { S.r = v; paint(); }, v => fm(v))].concat(S.k < 2 ? [hS('Chiều cao h', 2, 4, 0.25, S.h, v => { S.h = v; paint(); }, v => fm(v, 2))] : []))); }
    ctx.view([0, 10.5, 27], [0, 6.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Hình trụ, hình nón, hình cầu', GR9 + LES);
    ui.p(P, 'Ba hình này đều là hình tròn xoay: chúng được tạo ra khi quay một hình phẳng một vòng quanh một đường thẳng cố định gọi là trục.');
    ui.note(P, 'Kéo chuột để xoay góc nhìn, lăn chuột để phóng to. Hình phẳng màu vàng, mặt quét được màu xanh.');
    Lab.details(P, ANS, 'Hình chữ nhật → hình trụ: S<sub>xq</sub> = 2πrh, V = πr²h.<br>Tam giác vuông → hình nón: l = √(r² + h²), S<sub>xq</sub> = πrl, V = ⅓πr²h.<br>Nửa hình tròn → hình cầu: S = 4πR², V = <sup>4</sup>⁄<sub>3</sub>πR³.');
    paint(); let was = -1;
    return { hudOnly: true, dispose() { surf.geometry.dispose(); flat.geometry.dispose(); }, update(dt) { dt = Math.min(dt || 0.016, 0.05); sync();
      if (A.run) { A.th = Math.min(PI2, A.th + dt * PI2 / 4.5); if (A.th >= PI2) A.run = 0; }
      const st = A.run + (A.th >= PI2 ? 2 : 0); if (st !== was) { was = st; paint(); }
      if (A.th !== lth) { lth = A.th; surf.visible = A.th > 0.01; if (surf.visible) { surf.geometry.dispose(); surf.geometry = new T.LatheGeometry(prof().map(q => new T.Vector2(q[0], q[1])), 56, Math.PI / 2, A.th); } piv.rotation.y = A.th; }
      lb.el.textContent = A.run ? `${NM[S.k]} đang quay: ${Math.round(A.th / D2R)}°` : A.th >= PI2 ? `Quay đủ 360°: được ${OUT[S.k]}` : NM[S.k] + ' chưa quay'; } };
  },
});

/* ---------- Thể tích hình nón, hình cầu: đong đầy rồi nghiêng bình đổ sang hình trụ ---------- */
Lab.register({
  id: 'the-tich-non-cau', subject: SUB, group: GR9 + LES, icon: '💧', title: 'Thể tích hình nón và hình cầu', desc: 'Đong đầy nước vào bình hình nón (hoặc nửa hình cầu) rồi nhấc bình nghiêng đổ sang hình trụ: mấy lần thì đầy hình trụ?',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { show: false, k: 0, n: 0, full: 0 }, A = { ph: 0, q: 0 }, r = 1.6, hc = 3.4, Y0 = 4.0, XP = -3.8, XB = 3.2, TILT = -105 * D2R;
    const VH = () => S.k ? r : hc, CH = () => S.k ? 2 * r : hc;
    const gl = () => new T.MeshStandardMaterial({ color: 0xcfe2ff, roughness: 0.2, transparent: true, opacity: 0.16, side: T.DoubleSide, depthWrite: false }), wm = () => new T.MeshStandardMaterial({ color: 0x3f8fe8, roughness: 0.3, transparent: true, opacity: 0.78, side: T.DoubleSide });
    const G = new T.Group(), gC = new T.Group(), gS = new T.Group(); G.add(gC, gS);
    const cone = new T.Mesh(new T.ConeGeometry(r, hc, 48, 1, true), gl()); cone.rotation.x = Math.PI; cone.position.y = hc / 2; const cw = new T.Mesh(new T.ConeGeometry(r * 0.97, hc * 0.97, 48), wm()); cw.rotation.x = Math.PI; const rc1 = ring(r); rc1.position.y = hc; gC.add(cw, cone, rc1);
    const bowl = new T.Mesh(new T.SphereGeometry(r, 48, 20, 0, PI2, Math.PI / 2, Math.PI / 2), gl()); bowl.position.y = r; const hw = new T.Group(); hw.position.y = r; const cap = new T.Mesh(new T.BufferGeometry(), wm()), disc = new T.Mesh(new T.CircleGeometry(1, 40), wm()); disc.rotation.x = -Math.PI / 2; hw.add(cap, disc); const rc2 = ring(r); rc2.position.y = r; gS.add(hw, bowl, rc2);
    const cyl = new T.Mesh(new T.CylinderGeometry(r, r, 1, 48, 1, true), gl()), bw = new T.Mesh(new T.CylinderGeometry(r * 0.97, r * 0.97, 1, 48), wm()), rt = ring(r), rb = ring(r), jet = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 1, 10), wm());
    root.add(Lab.box(14, 0.2, 5, M(0x39456b, 0.8), 0, Y0 - 0.1, 0, 0.04), bw, jet, G, cyl, rt, rb); cone.renderOrder = bowl.renderOrder = cyl.renderOrder = 2;
    const lC = ctx.label('', V(XB, Y0 - 0.7, 0)), lV = ctx.label('', V(XP, Y0 - 0.7, 0)), lb = top(ctx); let ck = -1, cf = -1;
    const capH = f => { let a = 0, b = r; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; m * m * (3 * r - m) / (2 * r * r * r) < f ? a = m : b = m; } return (a + b) / 2; };
    const setK = () => { if (ck === S.k) return; ck = S.k; gC.visible = !S.k; gS.visible = !!S.k; const H = CH(); cyl.scale.y = H; cyl.position.set(XB, Y0 + H / 2, 0); rt.position.set(XB, Y0 + H, 0); rb.position.set(XB, Y0 + 0.01, 0); lC.el.textContent = S.k ? 'Hình trụ bán kính R, cao 2R' : 'Hình trụ cùng đáy, cùng chiều cao'; lV.el.textContent = S.k ? 'Nửa hình cầu bán kính R' : 'Bình hình nón'; };
    const rst = () => { S.n = 0; S.full = 0; A.ph = 0; A.q = 0; }, act = () => { if (A.ph || S.n >= 3) return; A.ph = S.full ? 2 : 1; A.q = 0; };
    function paint() { setK(); const nm = S.k ? 'nửa hình cầu' : 'hình nón';
      lead(hud, paint, S, [['Hình nón', () => { S.k = 0; rst(); S.show = false; }, S.k ? '' : 'on'], ['Nửa hình cầu', () => { S.k = 1; rst(); S.show = false; }, S.k ? 'on' : '']], S.k ? 'Nửa hình cầu bán kính R và hình trụ có bán kính đáy R, chiều cao 2R' : 'Hình nón và hình trụ có cùng bán kính đáy, cùng chiều cao',
        S.k ? 'Bình bên trái là nửa hình cầu bán kính R. Hình trụ bên phải có bán kính đáy R và chiều cao 2R (vừa khít một hình cầu). Mỗi lượt gồm hai việc tách rời: <b>đong đầy</b> nửa hình cầu, rồi <b>đổ</b> hết sang hình trụ. <b>Dự đoán: phải đổ mấy lần thì hình trụ đầy? Vậy cả hình cầu chiếm mấy phần hình trụ?</b>' : 'Bình bên trái là hình nón (đặt ngược, đỉnh ở dưới), bình bên phải là hình trụ có cùng bán kính đáy và cùng chiều cao. Mỗi lượt gồm hai việc tách rời: <b>đong đầy</b> bình hình nón, rồi <b>đổ</b> hết sang hình trụ. <b>Dự đoán: phải đổ mấy lần thì hình trụ vừa đầy?</b>',
        S.k ? 'Đổ đúng <b>3 lần</b> thì đầy, nên nửa hình cầu bằng ⅓ hình trụ: ⅓ · πR² · 2R = ⅔πR³. Cả hình cầu gấp đôi: <b>V = <sup>4</sup>⁄<sub>3</sub>πR³</b>, tức hình cầu chiếm <b>hai phần ba</b> hình trụ vừa khít nó.' : 'Đổ đúng <b>3 lần</b> thì hình trụ đầy, nên thể tích hình nón bằng <b>một phần ba</b> thể tích hình trụ có cùng đáy và cùng chiều cao: <b>V = ⅓πr²h</b>. Kết quả này giống hệt quan hệ giữa hình chóp và hình lăng trụ đã học ở lớp 8.',
        [[S.n >= 3 ? '✔ Hình trụ đã đầy' : A.ph === 1 ? '… đang đong' : A.ph === 2 ? '… đang đổ' : S.full ? '▶ Đổ sang hình trụ (lần ' + (S.n + 1) + ')' : '🚰 Đong đầy ' + nm, act, 'pri'], ['↺ Làm lại', rst]]); }
    ctx.view([0, 10.5, 27], [0, 6.2, 0], { min: 6, max: 60 });
    ui.title(P, 'Thể tích hình nón và hình cầu', GR9 + LES);
    ui.p(P, 'Đây là thí nghiệm kiểm chứng công thức thể tích, có thể làm thật với bộ bình nhựa trong và nước màu hoặc cát.');
    ui.note(P, 'Khi bình nghiêng, nước trong bình được vẽ đơn giản (không vẽ mặt nước nằm ngang).');
    Lab.details(P, ANS, 'Hình nón: đổ 3 lần thì đầy, V = ⅓πr²h. Ví dụ r = 3, h = 4: V = 12π ≈ 37,7.<br>Nửa hình cầu: đổ 3 lần thì đầy hình trụ cao 2R, nên V<sub>cầu</sub> = <sup>4</sup>⁄<sub>3</sub>πR³. Ví dụ R = 3: V = 36π ≈ 113,1.');
    paint(); let was = -1;
    return { hudOnly: true, dispose() { cap.geometry.dispose(); }, update(dt) { dt = Math.min(dt || 0.016, 0.05); setK(); const H = VH(), HC = CH(), c0 = Math.cos(TILT), s0 = Math.sin(TILT), PX = XB - (r * c0 - H * s0), PY = Y0 + HC + 0.05 - (r * s0 + H * c0); let fp = S.full, lv = S.n / 3, mv = 0, tl = 0, flow = 0;
      if (A.ph === 1) { A.q = Math.min(1, A.q + dt / 1.8); fp = A.q; if (A.q >= 1) { A.ph = 0; S.full = 1; } }
      else if (A.ph === 2) { A.q = Math.min(1, A.q + dt / 5.5); const q = A.q, back = sm((q - 0.8) / 0.2); mv = sm(q / 0.25) * (1 - back); tl = sm((q - 0.25) / 0.2) * (1 - back); flow = clamp((q - 0.45) / 0.3, 0, 1); fp = 1 - flow; lv = (S.n + flow) / 3; if (q >= 1) { A.ph = 0; S.full = 0; S.n++; } }
      if (A.ph !== was) { was = A.ph; paint(); }
      const gx = lerp(XP, PX, mv), gy = lerp(Y0, PY, mv), rz = TILT * tl; G.position.set(gx, gy, 0); G.rotation.z = rz; let surfY;
      if (!S.k) { const s = Math.cbrt(Math.max(fp, 0)); cw.visible = s > 0.02; cw.scale.setScalar(Math.max(s, 0.02)); cw.position.y = s * hc * 0.97 / 2; surfY = s * hc; }
      else { hw.visible = fp > 0.004; const h1 = capH(clamp(fp, 0, 1)); surfY = h1; if (hw.visible && Math.abs(fp - cf) > 1e-4) { cf = fp; const R1 = r * 0.97, th = Math.acos(clamp(1 - h1 / r, -1, 1)); cap.geometry.dispose(); cap.geometry = new T.SphereGeometry(R1, 40, 14, 0, PI2, Math.PI - th, th); disc.scale.setScalar(Math.max(R1 * Math.sin(th), 0.01)); disc.position.y = -R1 * Math.cos(th); } }
      bw.visible = lv > 0.005; bw.scale.y = Math.max(lv * HC * 0.985, 0.01); bw.position.set(XB, Y0 + lv * HC * 0.985 / 2, 0);
      const pouring = A.ph === 2 && flow > 0 && flow < 1, filling = A.ph === 1 && A.q < 1; jet.visible = pouring || filling;
      if (pouring) { const c = Math.cos(rz), sn = Math.sin(rz), jx = gx + r * c - H * sn, jy = gy + r * sn + H * c, by = Y0 + lv * HC; jet.position.set(jx, (jy + by) / 2, 0); jet.scale.y = Math.max(jy - by, 0.01); }
      if (filling) { const ty = Y0 + H + 2.4, by = Y0 + surfY; jet.position.set(XP, (ty + by) / 2, 0); jet.scale.y = Math.max(ty - by, 0.01); }
      lb.el.textContent = (A.ph === 1 ? 'Đang đong nước vào bình' : A.ph === 2 ? 'Đang đổ sang hình trụ' : S.full ? 'Bình đã đầy' : `Đã đổ ${S.n} lần`) + (S.show ? ` · mực nước trong hình trụ: ${S.n}/3 chiều cao` : ''); } };
  },
});
})();
