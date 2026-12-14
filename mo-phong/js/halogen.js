/* Hóa 10 – Nhóm halogen: màu và trạng thái của F2, Cl2, Br2, I2; iodine thăng hoa. Chủ đề nhận biết lớp 10 */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp, mix } = Lab.u, ui = Lab.ui, h = Lab.h;
const rnd = (a, b) => a + Math.random() * (b - a);
const gasMat = (c, op) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide });
const inner = (prof, k = 0.94) => Lab.lathe([[0.001, prof[0][1] + 0.03], ...prof.slice(1).map(p => [p[0] * k, p[1]]), [0.001, prof[prof.length - 1][1]]], 40);
const softTex = (() => { let t; return () => { if (!t) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); t = new T.CanvasTexture(c); } return t; }; })();

/* =====================================================================
   ĐƠN CHẤT HALOGEN – IODINE THĂNG HOA
   ===================================================================== */
const HAL = [
  { f: 'F₂', st: 'khí', col: 'lục nhạt', tnc: -220, ts: -188 }, { f: 'Cl₂', st: 'khí', col: 'vàng lục', tnc: -101, ts: -35 },
  { f: 'Br₂', st: 'lỏng', col: 'nâu đỏ', tnc: -7, ts: 59 }, { f: 'I₂', st: 'rắn', col: 'tím đen', tnc: 114, ts: 184 },
];
Lab.register({
  id: 'halogen', subject: 'hoa', group: 'Hóa 10 · Nhóm halogen', icon: '🟣', title: 'Đơn chất halogen', desc: 'Màu, trạng thái của F₂, Cl₂, Br₂, I₂; iodine thăng hoa',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud; let view = 0, showC = [false, false], heat = false, hv = 0, prog = 0, tm = 0;
    const A = new T.Group(), B = new T.Group(); root.add(A, B);
    const dark = Lab.mat.matte(0x2b3350, 0.7), cork = Lab.mat.matte(0xb98a5a, 0.9), iod = new T.MeshStandardMaterial({ color: 0x2a1a36, roughness: 0.35, metalness: 0.55 });
    /* ---- bốn bình cầu đựng halogen ---- */
    const fp = []; for (let k = 0; k <= 14; k++) { const a = -Math.PI / 2 + k / 14 * (Math.PI - 0.28); fp.push([Math.max(0.001, 1.35 * Math.cos(a)), 1.45 + 1.35 * Math.sin(a)]); } fp.push([0.36, 3.1], [0.36, 3.9], [0.42, 4.0]);
    const XS = [-4.8, -1.6, 1.6, 4.8], GAS = [[0xe9f0a0, 0.2], [0xc6dc48, 0.45], [0xc04a22, 0.42], [0x9a5ac0, 0.1]];
    XS.forEach((x, k) => {
      const g = new T.Group(); g.position.x = x; A.add(g); const v = Lab.vessel(fp); g.add(v);
      const gm = new T.Mesh(inner(fp), gasMat(GAS[k][0], GAS[k][1])); gm.renderOrder = 2; g.add(gm);
      g.add(Lab.cyl(0.4, 0.5, cork, 0, 4.1, 0)); const rg = Lab.mesh(new T.TorusGeometry(0.85, 0.16, 10, 40), cork, 0, 0.16, 0); rg.rotation.x = Math.PI / 2; g.add(rg);
      if (k === 2) { const l = new Lab.Liquid(fp, 0x5a1206, 0.95); l.set(0.13, 0.85); g.add(l.mesh); }
      if (k === 3) for (let j = 0; j < 46; j++) { const a = rnd(0, 6.3), r = 0.75 * Math.sqrt(Math.random()), c = new T.Mesh(new T.DodecahedronGeometry(rnd(0.07, 0.15)), iod); c.position.set(Math.cos(a) * r, 0.2 + (1 - r / 0.75) * rnd(0.05, 0.3) + r * r * 0.3, Math.sin(a) * r); c.rotation.set(rnd(0, 6), rnd(0, 6), 0); g.add(c); }
      const lb = ctx.label(HAL[k].f, V(x, 4.9, 0)); lb.pri = 2; lb.grp = 0; g.lb = lb; XS[k] = { x, lb };
    });
    /* ---- iodine thăng hoa ---- */
    const bp = [[0, 0], [1.5, 0], [1.6, 0.1], [1.6, 3.0], [1.66, 3.1]], bk = Lab.vessel(bp); bk.position.y = 0.7; B.add(bk, Lab.box(4.2, 0.7, 3.4, Lab.mat.matte(0x596178, 0.5), 0, 0.35, 0, 0.1));
    const plate = Lab.cyl(1.9, 0.06, new T.MeshStandardMaterial({ color: 0x30343f, roughness: 0.5, emissive: 0xff3a10, emissiveIntensity: 0 }), 0, 0.72, 0, 48); B.add(plate);
    const lamp = Lab.mesh(new T.SphereGeometry(0.1, 12, 10), new T.MeshStandardMaterial({ color: 0x552222, emissive: 0xff3322, emissiveIntensity: 0 }), 1.6, 0.4, 1.72); B.add(lamp);
    const vap = new T.Mesh(inner(bp, 0.95), gasMat(0x9440c8, 0)); vap.position.y = 0.7; vap.renderOrder = 2; B.add(vap);
    const cr = Array.from({ length: 50 }, () => { const a = rnd(0, 6.3), r = 1.05 * Math.sqrt(Math.random()), c = new T.Mesh(new T.DodecahedronGeometry(rnd(0.08, 0.17)), iod); c.position.set(Math.cos(a) * r, 0.82 + (1 - r / 1.05) * rnd(0, 0.28), Math.sin(a) * r); c.rotation.set(rnd(0, 6), rnd(0, 6), 0); B.add(c); return c; });
    const rp = []; for (let k = 0; k <= 14; k++) { const a = -Math.PI / 2 + k / 14 * (Math.PI - 0.3); rp.push([Math.max(0.001, 1.75 * Math.cos(a)), 1.75 + 1.75 * Math.sin(a)]); } rp.push([0.45, 3.9], [0.45, 4.6]);
    const fl = Lab.vessel(rp); fl.position.y = 3.72; B.add(fl); const wl = new Lab.Liquid(rp, 0xbfe0ff, 0.45); wl.set(0.05, 2.6); fl.add(wl.mesh);
    for (let k = 0; k < 7; k++) { const ice = Lab.box(0.45, 0.45, 0.45, new T.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.7, roughness: 0.1 }), rnd(-0.9, 0.9), 3.72 + rnd(1.9, 2.5), rnd(-0.9, 0.9), 0.06); ice.rotation.set(rnd(0, 3), rnd(0, 3), 0); B.add(ice); }
    const dep = Array.from({ length: 70 }, () => { const a = rnd(0, 6.3), b = rnd(0, 0.62), c = new T.Mesh(new T.ConeGeometry(0.035, rnd(0.18, 0.4), 5), iod); const r = 1.76; c.position.set(Math.sin(b) * Math.cos(a) * r, 3.72 + 1.75 - Math.cos(b) * r, Math.sin(b) * Math.sin(a) * r); c.rotation.set(Math.PI + rnd(-0.5, 0.5), 0, rnd(-0.5, 0.5)); B.add(c); return { c, d: Math.random() }; });
    const pf = Array.from({ length: 16 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: softTex(), color: 0xa050d8, transparent: true, depthWrite: false, opacity: 0 })); s.renderOrder = 9; B.add(s); return { s, u: Math.random(), a: rnd(0, 6.3), r: rnd(0, 1.1) }; });
    const lb2 = [ctx.label('Iodine rắn (tinh thể tím đen)', V(-1.9, 1.4, 0.6)), ctx.label('Bình cầu chứa nước đá', V(1.7, 6.6, 0)), ctx.label('Bếp điện', V(2.3, 0.9, 1.4))];
    const lbV = ctx.label('Hơi iodine màu tím', V(-1.4, 3.0, 0.8), 'red'), lbD = ctx.label('Tinh thể iodine bám dưới đáy bình', V(1.2, 3.6, 1.2), 'red');
    ui.title(P, 'Đơn chất halogen', 'Hóa 10 · Nhóm halogen');
    ui.p(P, 'Bốn bình thủy tinh đậy kín chứa bốn đơn chất halogen ở điều kiện thường (25 °C, 1 bar). Quan sát <b>trạng thái</b> và <b>màu sắc</b>, sau đó xem thí nghiệm <b>iodine thăng hoa</b>.');
    ui.note(P, 'Các halogen đều độc; F₂ và Cl₂ rất độc, Br₂ gây bỏng nặng. Trên lớp chỉ quan sát qua mô phỏng hoặc bình đậy kín.');
    Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', '<table class="kv">' + HAL.map(x => `<tr><td><b>${x.f}</b>: ${x.st}, ${x.col}</td><td>t<sub>nc</sub> ${String(x.tnc).replace('-', '−')} °C · t<sub>s</sub> ${String(x.ts).replace('-', '−')} °C</td></tr>`).join('') + '</table><br>Từ F₂ đến I₂: màu đậm dần; nhiệt độ nóng chảy, nhiệt độ sôi tăng dần do khối lượng phân tử tăng → tương tác van der Waals mạnh dần.<br><br><b>Thăng hoa:</b> iodine rắn chuyển thẳng sang thể hơi (màu tím) khi đun nóng, không qua thể lỏng; gặp lạnh hơi ngưng tụ lại thành tinh thể.');
    const C0 = 'F₂: <b>khí</b>, lục nhạt · Cl₂: <b>khí</b>, vàng lục · Br₂: <b>lỏng</b>, nâu đỏ (dễ bay hơi) · I₂: <b>rắn</b>, tím đen. Từ F₂ đến I₂: màu <b>đậm dần</b>; nhiệt độ nóng chảy và nhiệt độ sôi <b>tăng dần</b> vì khối lượng phân tử tăng → tương tác van der Waals giữa các phân tử mạnh dần.';
    const C1 = 'Iodine <b>không nóng chảy</b> mà chuyển thẳng từ thể rắn sang <b>hơi màu tím</b>: đó là sự <b>thăng hoa</b>. Gặp đáy bình cầu lạnh, hơi iodine ngưng tụ lại thành các tinh thể tím đen.';
    function setView(v) { view = v; A.visible = !v; B.visible = !!v; if (v) ctx.view([1, 5, 21], [0, 1.6, 0], { min: 5, max: 50 }); else ctx.view([0, 4.5, 21], [0, 1.0, 0], { min: 5, max: 50 }); }
    function paint() {
      Lab.hudBox(hud, paint, [['🧪 Bốn đơn chất halogen', () => setView(0), view ? '' : 'on'], ['♨️ Iodine thăng hoa', () => setView(1), view ? 'on' : '']], showC[view] ? 'Kết luận' : view ? 'Dự đoán · quan sát' : 'Quan sát',
        showC[view] ? (view ? C1 : C0) : view ? 'Đun nóng nhẹ cốc đựng iodine rắn, phía trên đặt bình cầu chứa nước đá. <b>Iodine có chảy lỏng không? Điều gì xuất hiện trong cốc và dưới đáy bình cầu?</b>'
          : 'Bốn bình chứa F₂, Cl₂, Br₂, I₂ ở điều kiện thường. <b>Mỗi chất ở trạng thái nào, màu gì? Từ F₂ đến I₂ trạng thái và màu sắc thay đổi theo chiều nào?</b>',
        [view && [heat ? '⏻ Ngừng đun' : '🔥 Đun nóng', () => heat = !heat, heat ? '' : 'pri'], view && ['↺ Làm lại', () => { heat = false; prog = 0; hv = 0; }], [showC[view] ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => showC[view] = !showC[view]]]);
    }
    setView(0); paint();
    return {
      hudOnly: true,
      update(dt) {
        tm += dt; hv += clamp((heat ? 1 : 0) - hv, -dt / 5, dt / 2.5); if (hv > 0.5) prog = Math.min(1, prog + dt / 16);
        XS.forEach(x => x.lb.on = !view); lb2.forEach(l => l.on = !!view); lbV.on = !!view && hv > 0.45; lbD.on = !!view && prog > 0.35;
        plate.material.emissiveIntensity = hv * 0.9; lamp.material.emissiveIntensity = heat ? 2.2 : 0; vap.material.opacity = 0.5 * hv * (1 - prog * 0.5);
        cr.forEach((c, k) => { const s = 1 - 0.85 * smooth(clamp(prog * 1.3 - (k % 10) / 30)); c.scale.setScalar(Math.max(0.05, s)); });
        dep.forEach(d => { const s = smooth(clamp((prog - d.d * 0.6) / 0.4)); d.c.visible = s > 0.02; d.c.scale.setScalar(Math.max(0.001, s)); });
        pf.forEach(p => { p.u = (p.u + dt * 0.3) % 1; p.s.position.set(Math.cos(p.a) * p.r, 0.9 + p.u * 2.4, Math.sin(p.a) * p.r); p.s.scale.setScalar(0.6 + p.u); p.s.material.opacity = hv * 0.45 * Math.sin(p.u * Math.PI); });
      },
    };
  },
});

/* =====================================================================
   CHỦ ĐỀ NHẬN BIẾT LỚP 10 (một mô phỏng, nhiều bộ thí nghiệm)
   ===================================================================== */
const W = 0xdcecff, has = (hs, r) => hs.includes(r);
const SETS = [
  { n: 'Ion halide (F⁻, Cl⁻, Br⁻, I⁻)', q: 'Nhỏ dung dịch AgNO₃ vào bốn ống nghiệm chứa NaF, NaCl, NaBr, NaI. <b>Ống nào xuất hiện kết tủa? Kết tủa màu gì?</b>',
    tubes: ['NaF', 'NaCl', 'NaBr', 'NaI'], reag: [{ id: 'ag', n: 'dd AgNO₃', c: W }],
    res: (i, hs) => !has(hs, 'ag') ? {} : [{ txt: 'Không hiện tượng' }, { ppt: 0xffffff, txt: 'Kết tủa trắng' }, { ppt: 0xf0e9a8, txt: 'Kết tủa vàng nhạt' }, { ppt: 0xf2cf2e, txt: 'Kết tủa vàng' }][i],
    c: 'AgF tan nên ống NaF <b>không có kết tủa</b>. AgCl↓ <b>trắng</b>, AgBr↓ <b>vàng nhạt</b>, AgI↓ <b>vàng</b>.<br>NaCl + AgNO₃ → AgCl↓ + NaNO₃ &nbsp;·&nbsp; NaBr + AgNO₃ → AgBr↓ + NaNO₃ &nbsp;·&nbsp; NaI + AgNO₃ → AgI↓ + NaNO₃' },
  { n: 'Halogen mạnh đẩy halogen yếu', q: 'Nhỏ nước chlorine vào ba ống NaCl, NaBr, NaI; sau đó nhỏ thêm hồ tinh bột. <b>Màu dung dịch trong mỗi ống thay đổi thế nào?</b>',
    tubes: ['NaCl', 'NaBr', 'NaI'], reag: [{ id: 'cl', n: 'Nước chlorine', c: 0xe6efb0 }, { id: 'tb', n: 'Hồ tinh bột', c: 0xf4f4f0 }],
    res: (i, hs) => { const cl = has(hs, 'cl'), tb = has(hs, 'tb'); if (!cl) return tb ? { txt: 'Không hiện tượng' } : {};
      return i === 0 ? { col: 0xeef2c8, txt: 'Không hiện tượng' } : i === 1 ? { col: 0xe2a22c, op: 0.75, txt: 'Dung dịch chuyển vàng nâu' } : tb ? { col: 0x1a1c66, op: 0.95, txt: 'Hóa xanh tím' } : { col: 0x9a5418, op: 0.85, txt: 'Dung dịch chuyển nâu' }; },
    c: 'Chlorine đẩy được bromine và iodine ra khỏi muối: Cl₂ + 2NaBr → 2NaCl + Br₂ (vàng nâu); Cl₂ + 2NaI → 2NaCl + I₂ (nâu). <b>I₂ làm hồ tinh bột hóa xanh tím</b> → nhận ra ống NaI. Tính oxi hóa: Cl₂ &gt; Br₂ &gt; I₂.' },
  { n: 'Acid, base, nước chlorine', q: 'Nhỏ dung dịch quỳ tím vào bốn ống: HCl, NaCl, NaOH và nước chlorine. <b>Màu quỳ tím trong mỗi ống ra sao?</b>',
    tubes: ['HCl', 'NaCl', 'NaOH', 'Nước chlorine'], t0: [W, W, W, 0xe6efb0], reag: [{ id: 'qt', n: 'Quỳ tím', c: 0x8a5ad0 }],
    res: (i, hs) => !has(hs, 'qt') ? {} : [{ col: 0xe04a5c, op: 0.8, txt: 'Quỳ hóa đỏ' }, { col: 0x9a72d8, op: 0.8, txt: 'Quỳ không đổi màu (tím)' }, { col: 0x3a68d8, op: 0.8, txt: 'Quỳ hóa xanh' }, { col: 0xf6f6ee, op: 0.3, via: 0xe04a5c, vtxt: 'Quỳ hóa đỏ…', txt: 'Hóa đỏ, rồi mất màu' }][i], dur: 10.5,
    c: 'HCl là acid → quỳ <b>đỏ</b>; NaOH là base → quỳ <b>xanh</b>; NaCl trung tính → quỳ <b>không đổi màu</b>. Nước chlorine có HCl và HClO (Cl₂ + H₂O ⇌ HCl + HClO): quỳ <b>hóa đỏ</b> trước (do HCl), vài giây sau <b>mất màu</b> (do HClO có tính tẩy màu).' },
];
Lab.register({
  id: 'nhan-biet-10', subject: 'hoa', group: 'Hóa 10 · Nhận biết', icon: '🔎', title: 'Nhận biết các chất (lớp 10)', desc: 'Ion halide, halogen, acid – base: nhỏ thuốc thử, quan sát',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud; let si = 0, quiz = false, perm = [0, 1, 2, 3], showC = false, cur = null, p = 1, shown = false;
    const wood = Lab.mat.matte(0xa9794a, 0.8), XS = [-3.6, -1.2, 1.2, 3.6], LV = 2.0, tubes = [];
    root.add(Lab.box(9.6, 0.3, 2.4, wood, 0, 0.15, 0, 0.06)); for (const z of [-0.66, 0.66]) root.add(Lab.box(9.6, 0.22, 0.3, wood, 0, 2.9, z, 0.05)); for (const x of [-4.65, 4.65]) root.add(Lab.box(0.3, 2.9, 1.7, wood, x, 1.6, 0, 0.05));
    const prof = []; for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI / 2; prof.push([Math.max(0.0001, 0.5 * Math.cos(a)), 0.5 + 0.5 * Math.sin(a)]); } prof.push([0.5, 4.6], [0.56, 4.7]);
    XS.forEach((x, ti) => {
      const t = { x, hs: [], from: { col: new T.Color(W), op: 0.4 }, now: { col: new T.Color(W), op: 0.4 } }; tubes.push(t);
      t.v = Lab.vessel(prof); t.v.position.set(x, 0.3, 0); root.add(t.v); t.liq = new Lab.Liquid(prof, W, 0.4); t.v.add(t.liq.mesh);
      t.pm = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
      t.ppt = Array.from({ length: 34 }, () => { const m = new T.Mesh(new T.SphereGeometry(rnd(0.04, 0.07), 8, 6), t.pm); root.add(m); const a = rnd(0, 6.3), q = 0.36 * Math.sqrt(Math.random()); return { m, x: x + Math.cos(a) * q, z: Math.sin(a) * q, y0: 0.3 + rnd(0.9, LV - 0.1), y1: 0.3 + 0.12 + rnd(0, 0.42) * (1 - q), k: Math.random() }; });
      t.pip = new T.Group(); t.pip.add(Lab.mesh(new T.CylinderGeometry(0.09, 0.03, 2.2, 10), Lab.mat.glass(0.3), 0, 1.1, 0), Lab.mesh(new T.SphereGeometry(0.2, 14, 10), Lab.mat.matte(0xc8202f, 0.6), 0, 2.4, 0)); t.pip.children.forEach(m => m.castShadow = false); t.pip.position.set(x, 5.4, 0); root.add(t.pip);
      t.dr = Lab.drops(root, 0xffffff, 3); t.lbN = ctx.label('', V(x, 5.2, 0), 'blue'); t.lbN.pri = 2; t.lbO = ctx.label('', V(x, ti % 2 ? 3.3 : 4.2, 0.6), 'red'); t.lbO.pri = 1; t.lbO.on = false;
    });
    /* lọ thuốc thử */
    const bottles = [0, 1].map(i => { const bt = Lab.vessel([[0, 0], [0.6, 0], [0.66, 0.1], [0.66, 1.5], [0.26, 1.95], [0.26, 2.3], [0.3, 2.36]]); bt.position.set(6.4 + i * 1.7, 0, 0.6); root.add(bt);
      const l = new Lab.Liquid(bt.profile, W, 0.6); l.set(0.04, 1.3); bt.add(l.mesh, Lab.cyl(0.3, 0.3, Lab.mat.matte(0x1b2336, 0.5), 0, 2.5, 0)); return { bt, l, lb: ctx.label('', V(6.4 + i * 1.7, 2.9, 0.6)) }; });
    ctx.view([1.2, 6, 23], [1.2, 1.2, 0], { max: 60 });
    ui.title(P, 'Nhận biết các chất (lớp 10)', 'Hóa 10 · Chủ đề nhận biết');
    ui.p(P, 'Một mô phỏng dùng chung cho các bài nhận biết của lớp 10. Chọn <b>bộ thí nghiệm</b> trong khung phía dưới, nhỏ thuốc thử vào các ống nghiệm và quan sát.');
    ui.p(P, 'Bật <b>🎯 Thử thách</b> để các ống bị mất nhãn (xếp ngẫu nhiên): học sinh dựa vào hiện tượng để gọi tên từng ống.');
    Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', SETS.map(s => `<b>${s.n}:</b> ${s.c}`).join('<br><br>'));
    const S = () => SETS[si], N = () => S().tubes.length;
    function fresh() {
      const s = S(); perm = s.tubes.map((_, k) => k); if (quiz) perm.sort(() => Math.random() - 0.5); cur = null; p = 1; showC = false; shown = false;
      tubes.forEach((t, k) => { const on = k < N(); t.v.visible = t.pip.visible = on; t.lbN.on = on; t.hs = []; const c0 = s.t0 ? s.t0[perm[k]] : W; t.from = { col: new T.Color(c0), op: 0.4 }; t.now = { col: new T.Color(c0), op: 0.4 }; });
      bottles.forEach((b, i) => { const r = s.reag[i]; b.bt.visible = !!r; b.lb.on = !!r; if (r) { b.l.color(r.c); b.lb.el.textContent = r.n; } });
    }
    function add(r) { if (p < 1) return; cur = r; p = 0; tubes.forEach((t, k) => { if (k >= N()) return; t.from = { col: t.now.col.clone(), op: t.now.op }; t.hs.push(r.id); }); }
    function paint() {
      const s = S();
      Lab.hudBox(hud, paint, [...SETS.map((x, k) => [(k + 1) + '. ' + x.n, () => { si = k; fresh(); }, k === si ? 'on' : '']), '|', [quiz ? '🎯 Thử thách: đang bật' : '🎯 Thử thách: mất nhãn', () => { quiz = !quiz; fresh(); }, quiz ? 'on' : '']],
        showC ? 'Kết luận' : quiz ? 'Thử thách · các ống đã mất nhãn' : 'Dự đoán · quan sát', showC ? s.c : quiz ? `Các ống ${s.tubes.map((_, k) => 'ABCD'[k]).join(', ')} chứa ${s.tubes.join(', ')} nhưng đã mất nhãn. <b>Dùng thuốc thử và dựa vào hiện tượng, hãy cho biết mỗi ống chứa chất gì.</b>` : s.q,
        [...s.reag.map(r => [`💧 Nhỏ ${r.n.replace('dd ', 'dung dịch ')} vào các ống`, () => add(r), 'pri']), ['↺ Lấy mẫu mới', fresh], quiz && [shown ? '🙈 Ẩn đáp án' : '👁 Hiện đáp án', () => shown = !shown], [showC ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => showC = !showC]]);
    }
    fresh(); paint();
    return {
      hudOnly: true,
      update(dt, time) {
        const s = S(), run = p < 1; if (run) p = Math.min(1, p + dt / (s.dur || 4.5)); const pe = Math.min(1, p * (s.dur || 4.5) / 4.5), q = smooth(clamp((pe - 0.15) / 0.7)), q2 = smooth(clamp((p - 0.62) / 0.33));   // pe: giai đoạn nhỏ thuốc thử; q2: giai đoạn mất màu (nếu có)
        tubes.forEach((t, k) => {
          const on = k < N(); t.dr.visible = false; t.ppt.forEach(x => x.m.visible = false); t.lbO.on = false; if (!on) return;
          const o = s.res(perm[k], t.hs), prev = s.res(perm[k], t.hs.slice(0, -1)), tc = o.col !== undefined ? o.col : cur && t.hs.length ? mix(t.from.col.getHex(), cur.c, 0.25) : t.from.col.getHex(), to = o.op !== undefined ? o.op : t.from.op;
          if (o.via !== undefined) { t.now.col.set(mix(mix(t.from.col.getHex(), o.via, q), tc, q2)); t.now.op = lerp(lerp(t.from.op, 0.85, q), to, q2); } else { t.now.col.set(mix(t.from.col.getHex(), tc, q)); t.now.op = lerp(t.from.op, to, q); } t.liq.color(t.now.col); t.liq.mesh.material.opacity = t.now.op; t.liq.set(0.04, LV + 0.14 * (t.hs.length - 1 + (t.hs.length ? clamp(pe / 0.6) : 1)));
          t.pip.position.y = lerp(5.4, 5.0, run ? smooth(clamp(pe / 0.1)) * (1 - smooth(clamp((pe - 0.6) / 0.2))) : 0);
          if (run && cur && pe < 0.6) { t.dr.mat.color.set(cur.c === W ? 0xffffff : cur.c); t.dr.put(t.x, t.pip.position.y, 0.3 + LV, 0, time, true, 2.2); }
          if (o.ppt !== undefined) { t.pm.color.set(o.ppt); const pq = prev.ppt !== undefined ? 1 : q; t.ppt.forEach(x => { const a = smooth(clamp((pq - x.k * 0.6) / 0.4)); x.m.visible = a > 0.01; x.m.scale.setScalar(Math.max(a, 0.001)); x.m.position.set(x.x, lerp(x.y0, x.y1, a), x.z); }); }
          t.lbO.on = t.hs.length > 0 && pe >= 1 && !!o.txt; if (t.lbO.on) t.lbO.el.textContent = o.via !== undefined && p < 0.8 ? o.vtxt : o.txt;
          t.lbN.el.textContent = quiz ? 'Ống ' + 'ABCD'[k] + (shown ? ': ' + s.tubes[perm[k]] : '') : (s.tubes[perm[k]].startsWith('Nước') ? '' : 'dd ') + s.tubes[perm[k]];
        });
      },
    };
  },
});
})();
