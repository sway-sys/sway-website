/* Hóa 10 – Thành phần của nguyên tử: thí nghiệm tia âm cực (Thomson), thí nghiệm bắn hạt α vào lá vàng (Rutherford) */
(function () {
'use strict';
const T = THREE, { V, clamp } = Lab.u, ui = Lab.ui, h = Lab.h;
const rnd = (a, b) => a + Math.random() * (b - a);
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());
const GROUP = 'Hóa 10 · Thành phần của nguyên tử';
const glowCache = {};
const glow = (c0, c1) => {
  const k = c0 + c1; if (glowCache[k]) return glowCache[k];
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, c0); g.addColorStop(1, c1); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return glowCache[k] = new T.CanvasTexture(c);
};
const big = 'font-size:14px;padding:9px 16px';
const details = (P, title, html) => P.append(h('details', { style: 'margin-top:10px' }, h('summary', { style: 'cursor:pointer;font-weight:700;color:#c8202f', html: title }), h('div', { class: 'note', html })));

/* =====================================================================
   THÍ NGHIỆM TIA ÂM CỰC CỦA THOMSON (phát hiện electron)
   ===================================================================== */
const TQ = [
  { n: 'Tia âm cực', q: 'Ống thủy tinh đã rút gần hết không khí, hai điện cực nối với nguồn điện cao áp (khoảng 15 kV). <b>Khi bật nguồn, em dự đoán điều gì xảy ra trên màn huỳnh quang?</b>',
    c: 'Màn huỳnh quang <b>phát sáng tại một điểm</b> đối diện cực âm → có một chùm tia không nhìn thấy phát ra từ <b>cực âm</b> và truyền thẳng. Chùm tia đó gọi là <b>tia âm cực</b>.' },
  { n: 'Chong chóng', q: 'Đặt một chong chóng rất nhẹ trên đường đi của tia âm cực. <b>Chong chóng có quay không? Điều đó cho biết gì về tia âm cực?</b>',
    c: 'Chong chóng <b>quay</b> → tia âm cực là chùm <b>hạt có khối lượng</b>, chuyển động với vận tốc rất lớn.' },
  { n: 'Điện trường', q: 'Cho tia âm cực đi qua giữa hai bản kim loại tích điện trái dấu. <b>Tia sẽ đi thẳng, lệch về phía bản dương hay lệch về phía bản âm?</b>',
    c: 'Tia âm cực <b>lệch về phía bản dương</b> → các hạt tạo nên tia mang <b>điện tích âm</b>. Đó là các hạt <b>electron</b> (kí hiệu e). Thay kim loại khác làm cực âm vẫn thu được cùng loại hạt → electron có trong mọi nguyên tử.' },
];
Lab.register({
  id: 'tia-am-cuc', subject: 'hoa', group: GROUP, icon: '📺', title: 'Thí nghiệm tia âm cực', desc: 'Thomson phát hiện electron',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, Y = 3.4;
    let step = 0, power = false, wheel = false, Et = 0, E = 0, Edrawn = 9, micro = false, spin = 0, tm = 0; const concl = [false, false, false];
    const tb = new T.Group(); tb.position.y = Y; root.add(tb);
    const steel = Lab.mat.metal(0xc3cad6, 0.3), dark = Lab.mat.matte(0x2b3350, 0.7), copper = Lab.mat.metal(0xd18a55, 0.35);
    const rodX = (r, x0, x1, y, m) => { const c = Lab.cyl(r, Math.abs(x1 - x0), m || steel, (x0 + x1) / 2, y, 0, 16); c.rotation.z = Math.PI / 2; return c; };
    const rodY = (r, y0, y1, x, m, z = 0) => Lab.cyl(r, Math.abs(y1 - y0), m || steel, x, (y0 + y1) / 2, z, 12);
    /* ống thủy tinh: cổ hẹp (cực âm, cực dương) – thân – loe ra tới màn huỳnh quang */
    const glass = Lab.vessel([[0.02, 0], [0.8, 0.06], [0.8, 3.2], [1.5, 4.3], [1.5, 8.2], [2.6, 12], [2.6, 12.5], [2.3, 12.9], [0.02, 13.1]], { rim: false, op: 0.06 });
    glass.rotation.z = -Math.PI / 2; glass.position.x = -6.5; tb.add(glass);
    /* cực âm */
    const cat = Lab.cyl(0.45, 0.08, steel, -5.9, 0, 0, 32); cat.rotation.z = Math.PI / 2; tb.add(cat, rodX(0.05, -7.0, -5.9, 0), Lab.mesh(new T.SphereGeometry(0.13, 16, 12), copper, -7.05, 0, 0));
    /* cực dương: hai đĩa có khe hẹp */
    const sh = new T.Shape(); sh.absarc(0, 0, 0.74, 0, Math.PI * 2); const hole = new T.Path(); hole.moveTo(-0.25, -0.05); hole.lineTo(0.25, -0.05); hole.lineTo(0.25, 0.05); hole.lineTo(-0.25, 0.05); hole.closePath(); sh.holes.push(hole);
    const slitGeo = new T.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: false, curveSegments: 32 });
    for (const x of [-3.95, -3.5]) { const m = Lab.mesh(slitGeo, steel, x, 0, 0); m.rotation.y = Math.PI / 2; tb.add(m); }
    tb.add(rodY(0.04, -1.35, -0.74, -3.92), Lab.mesh(new T.SphereGeometry(0.13, 16, 12), copper, -3.92, -1.4, 0));
    /* hai bản kim loại tạo điện trường */
    const XA = -1.6, XB = 1.0, PL = XB - XA, pm = Lab.mat.metal(0xaeb6c6, 0.4);
    const plates = [1, -1].map(s => { const g = new T.Group(); g.add(Lab.box(PL, 0.06, 0.9, pm, (XA + XB) / 2, s * 0.62, 0, 0.02), rodY(0.035, s * 0.62, s * 1.95, (XA + XB) / 2), Lab.mesh(new T.SphereGeometry(0.11, 14, 10), copper, (XA + XB) / 2, s * 2.0, 0)); tb.add(g); return g; });
    const sign = (t, c) => Lab.textSprite(t, { color: '#fff', bg: c, size: 0.62 });
    const sg = { tp: sign('+', '#d9303d'), tn: sign('−', '#2f6fd0'), bp: sign('+', '#d9303d'), bn: sign('−', '#2f6fd0') };
    for (const k in sg) { sg[k].position.set((XA + XB) / 2 + 0.75, (k[0] === 't' ? 1 : -1) * 2.05, 0); tb.add(sg[k]); }
    /* màn huỳnh quang có vạch chia */
    const sc = document.createElement('canvas'); sc.width = sc.height = 256; { const x = sc.getContext('2d'); x.fillStyle = '#dfeee2'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.strokeStyle = 'rgba(40,70,60,.55)';
      for (let k = -4; k <= 4; k++) { x.lineWidth = k === 0 ? 3 : 1.5; x.beginPath(); x.moveTo(k === 0 ? 40 : 98, 128 - k * 26); x.lineTo(k === 0 ? 216 : 158, 128 - k * 26); x.stroke(); } x.lineWidth = 1.5; x.beginPath(); x.moveTo(128, 20); x.lineTo(128, 236); x.stroke(); }
    const scrTex = new T.CanvasTexture(sc); scrTex.colorSpace = T.SRGBColorSpace;
    const screen = new T.Mesh(new T.CircleGeometry(2.3, 48), new T.MeshBasicMaterial({ map: scrTex, transparent: true, opacity: 0.5, side: T.DoubleSide, depthWrite: false })); screen.rotation.y = -Math.PI / 2; screen.position.x = 6.3; screen.renderOrder = 5; tb.add(screen);
    const spot = new T.Sprite(new T.SpriteMaterial({ map: glow('rgba(150,255,190,.9)', 'rgba(60,255,140,0)'), transparent: true, depthWrite: false, blending: T.AdditiveBlending })); spot.scale.setScalar(1.3); spot.renderOrder = 9; tb.add(spot);
    /* chùm tia */
    const X0 = -5.85, X1 = 6.26, yAt = (x, s) => x < XA ? 0 : x < XB ? s * (x - XA) * (x - XA) / (2 * PL) : s * PL / 2 + s * (x - XB), SL = 0.16;
    const core = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ color: 0xc8ffd8 })), halo = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ color: 0x3dff8a, transparent: true, opacity: 0.25, depthWrite: false, blending: T.AdditiveBlending }));
    core.renderOrder = 7; halo.renderOrder = 7; tb.add(core, halo);
    function drawBeam() {
      const pts = []; for (let k = 0; k <= 48; k++) { const x = X0 + (X1 - X0) * k / 48; pts.push(V(x, yAt(x, E * SL), 0)); }
      const c = new T.CatmullRomCurve3(pts); core.geometry.dispose(); halo.geometry.dispose(); core.geometry = new T.TubeGeometry(c, 96, 0.035, 8); halo.geometry = new T.TubeGeometry(c, 96, 0.11, 10); Edrawn = E;
    }
    /* chong chóng nhẹ */
    const WX = 3.0, WY = -0.42, wg = new T.Group(), wh = new T.Group(); wg.position.set(WX, WY, 0); tb.add(wg); wg.add(wh);
    { const ax = Lab.cyl(0.025, 1.2, steel, 0, 0, 0, 10); ax.rotation.x = Math.PI / 2; wh.add(ax); const mica = new T.MeshStandardMaterial({ color: 0xf3e9c8, roughness: 0.5, side: T.DoubleSide });
      for (let k = 0; k < 4; k++) { const v = new T.Group(); v.rotation.z = k * Math.PI / 2; v.add(Lab.box(0.02, 0.42, 0.5, mica, 0, 0.3, 0, 0.005)); wh.add(v); }
      const gl = Lab.mat.glass(0.3); for (const z of [-0.56, 0.56]) wg.add(rodY(0.025, -1.42, 0, 0, gl, z)); }
    /* các hạt electron (mức vi mô) */
    const es = []; for (let k = 0; k < 16; k++) { const s = Lab.ionSprite('−', '#3f8fe0', 0.2); tb.add(s); es.push({ s, x: X0 + (X1 - X0) * k / 16 }); }
    /* giá đỡ, nguồn điện cao áp và dây nối */
    root.add(Lab.box(0.5, Y - 0.8, 1.3, dark, -5, (Y - 0.8) / 2, 0), Lab.box(0.5, Y - 1.58, 1.9, dark, 2.2, (Y - 1.58) / 2, 0));
    const psu = Lab.box(3.2, 1.9, 1.7, Lab.mat.matte(0x3b4874, 0.6), -6, 0.95, -3.6, 0.1); root.add(psu, Lab.cyl(0.14, 0.16, copper, -6.9, 1.95, -3.6), Lab.cyl(0.14, 0.16, copper, -5.1, 1.95, -3.6));
    const wire = (pts, c) => root.add(Lab.tube(pts, 0.045, Lab.mat.matte(c, 0.5), 40));
    wire([[-6.9, 2.0, -3.6], [-7.6, 3.2, -2.4], [-7.7, Y + 0.3, -0.6], [-7.1, Y, 0]], 0x2f6fd0); wire([[-5.1, 2.0, -3.6], [-4.4, 2.3, -2], [-3.95, 1.6, -0.5], [-3.92, Y - 1.45, 0]], 0xd9303d);
    const lamp = Lab.mesh(new T.SphereGeometry(0.11, 12, 10), new T.MeshStandardMaterial({ color: 0x552222, emissive: 0xff3322, emissiveIntensity: 0 }), -6, 1.2, -2.72); root.add(lamp);
    /* nhãn */
    ctx.label('Cực âm (cathode)', V(-5.9, Y + 0.9, 0)); ctx.label('Cực dương (anode) có khe hẹp', V(-3.7, Y + 1.0, 0)); ctx.label('Màn huỳnh quang', V(6.4, Y + 2.7, 0));
    const lbPl = ctx.label('Hai bản kim loại', V(-0.3, Y + 2.5, 0)), lbW = ctx.label('Chong chóng nhẹ', V(WX, Y - 2.1, 0)), lbS = ctx.label('Nguồn điện cao áp', psu);
    ctx.view([1.5, 6.5, 21], [0, 3, 0], { min: 6, max: 60 });
    /* bảng bên phải */
    ui.title(P, 'Thí nghiệm tia âm cực', 'Hóa 10 · Thành phần của nguyên tử');
    ui.p(P, 'Năm 1897, <b>J. J. Thomson</b> phóng điện qua một ống thủy tinh đã rút gần hết không khí (ống tia âm cực) và nghiên cứu chùm tia phát ra từ cực âm.');
    ui.p(P, 'Làm lần lượt ba thí nghiệm trong khung phía dưới. Ở mỗi thí nghiệm: hỏi dự đoán của lớp → bấm để kiểm chứng → <b>Hiện kết luận</b>.');
    P.append(h('div', { class: 'legend', html: '<span><i style="background:#7dffb0"></i>Tia âm cực</span><span><i style="background:#3f8fe0"></i>Electron (−)</span><span><i style="background:#d9303d"></i>Bản dương</span><span><i style="background:#2f6fd0"></i>Bản âm</span>' }));
    ui.note(P, 'Tia âm cực không nhìn thấy được; mô phỏng vẽ thành vệt sáng xanh để dễ theo dõi. Trên thực tế chỉ thấy điểm sáng trên màn huỳnh quang.');
    details(P, '▸ Đáp án cho giáo viên (bấm để mở)', TQ.map((q, i) => `<b>${i + 1}. ${q.n}:</b> ${q.c}`).join('<br><br>') + '<br><br><b>Electron:</b> điện tích q<sub>e</sub> = −1,602 × 10<sup>−19</sup> C (quy ước −1); khối lượng m<sub>e</sub> = 9,109 × 10<sup>−31</sup> kg ≈ 0,00055 amu.');
    function setStep(k) { step = k; wheel = k === 1; if (k !== 2) Et = 0; paint(); }
    function paint() {
      const q = TQ[step], row = h('div', { class: 'row', style: 'margin:0' }), chips = h('div', { class: 'chips', style: 'align-items:center' });
      const B = (label, fn, cls) => row.append(h('button', { class: 'btn ' + (cls || ''), style: big, html: label, onclick: () => { fn(); paint(); } }));
      TQ.forEach((x, k) => chips.append(h('button', { class: k === step ? 'on' : concl[k] ? 'done' : '', html: (k + 1) + '. ' + x.n, onclick: () => setStep(k) })));
      chips.append(h('span', { style: 'margin-left:auto' }), h('button', { class: micro ? 'on' : '', html: micro ? '🔬 Các hạt: đang hiện' : '🔬 Các hạt: đang ẩn', onclick: () => { micro = !micro; paint(); } }));
      B(power ? '⏻ Tắt nguồn' : '⚡ Bật nguồn', () => power = !power, power ? '' : 'pri');
      if (step === 2) { B('Bản trên (+)', () => Et = 1, Et === 1 ? 'pri' : ''); B('Bản trên (−)', () => Et = -1, Et === -1 ? 'pri' : ''); B('Tắt điện trường', () => Et = 0); }
      B(concl[step] ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => concl[step] = !concl[step]);
      hud.classList.add('on'); hud.innerHTML = ''; hud.append(chips, h('div', { class: 'stepinfo' }, h('b', { html: (concl[step] ? 'Kết luận · ' : 'Thí nghiệm ' + (step + 1) + ' · ') + q.n }), h('p', { html: concl[step] ? q.c : q.q })), row);
    }
    paint();
    return {
      hudOnly: true,
      update(dt) {
        tm += dt; E += clamp(Et - E, -dt * 2.5, dt * 2.5); if (Math.abs(E - Edrawn) > 1e-3) drawBeam();
        core.visible = halo.visible = spot.visible = power; halo.material.opacity = 0.22 + 0.05 * Math.sin(tm * 30);
        const ys = yAt(X1, E * SL); spot.position.set(X1 - 0.02, ys, 0); spot.scale.setScalar(1.2 + 0.12 * Math.sin(tm * 24));
        lamp.material.emissiveIntensity = power ? 2.2 : 0;
        const fo = step === 2; plates.forEach(p => p.visible = fo); lbPl.on = fo; sg.tp.visible = sg.bn.visible = fo && Et === 1; sg.tn.visible = sg.bp.visible = fo && Et === -1;
        wg.visible = wheel; lbW.on = wheel; lbS.on = true;
        const hit = power && wheel && Math.abs(yAt(WX, E * SL) - (WY + 0.36)) < 0.4; spin += ((hit ? 7 : 0) - spin) * Math.min(1, dt * (hit ? 1.2 : 0.6)); wh.rotation.z -= spin * dt;
        for (const e of es) { e.x += dt * 7; if (e.x > X1) e.x -= X1 - X0; e.s.visible = micro && power; e.s.position.set(e.x, yAt(e.x, E * SL), 0); }
      },
    };
  },
});

/* =====================================================================
   THÍ NGHIỆM RUTHERFORD: BẮN HẠT α VÀO LÁ VÀNG MỎNG
   ===================================================================== */
Lab.register({
  id: 'rutherford', subject: 'hoa', group: GROUP, icon: '🎯', title: 'Thí nghiệm bắn hạt α vào lá vàng', desc: 'Rutherford: hạt nhân rất nhỏ, nguyên tử rỗng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, Y = 2.4, R = 6.5, GAP = 0.22;
    let view = 'mac', run = false, fired = false, showC = false, rate = 8, acc = 0, uiT = 0, cntEl = null;
    const cnt = { mac: [0, 0, 0], mic: [0, 0, 0] };
    const mac = new T.Group(), mic = new T.Group(); root.add(mac, mic);
    /* ---------- dụng cụ thí nghiệm ---------- */
    const gold = new T.MeshStandardMaterial({ color: 0xf0b93a, metalness: 0.9, roughness: 0.28 }), lead = Lab.mat.matte(0x596178, 0.55), dark = Lab.mat.matte(0x2b3350, 0.7);
    mac.add(Lab.cyl(R + 1.1, 0.24, Lab.mat.matte(0x3b4874, 0.7), 0, 0.12, 0, 72));
    const src = Lab.box(2.3, 1.9, 1.9, lead, -9.6, Y, 0, 0.12); mac.add(src, Lab.box(1.5, Y - 0.95, 1.5, dark, -9.6, (Y - 0.95) / 2, 0));
    const hole = Lab.cyl(0.13, 0.06, Lab.mat.matte(0x10131f, 1), -8.44, Y, 0, 20); hole.rotation.z = Math.PI / 2; mac.add(hole);
    const foil = Lab.box(0.035, 1.9, 1.5, gold, 0, Y, 0, 0.01); mac.add(foil, Lab.box(0.1, 2.1, 0.08, dark, 0, Y, 0.79, 0.02), Lab.box(0.1, 2.1, 0.08, dark, 0, Y, -0.79, 0.02), Lab.box(0.1, 0.08, 1.66, dark, 0, Y + 1.0, 0, 0.02), Lab.cyl(0.07, Y - 1.0, dark, 0, (Y - 1.0) / 2 + 0.1, 0), Lab.cyl(0.5, 0.1, dark, 0, 0.29, 0, 32));
    const scr = new T.Mesh(new T.CylinderGeometry(R, R, 2.6, 96, 1, true, Math.PI * 1.5 + GAP, Math.PI * 2 - 2 * GAP), new T.MeshStandardMaterial({ color: 0xbfe8c8, transparent: true, opacity: 0.22, side: T.DoubleSide, depthWrite: false, roughness: 0.6 }));
    scr.position.y = Y; scr.renderOrder = 6; mac.add(scr);
    for (const s of [-1, 1]) { const t = new T.Mesh(new T.TorusGeometry(R, 0.06, 8, 120, Math.PI * 2 - 2 * GAP), Lab.mat.matte(0x8d99b8, 0.5)); t.rotation.set(Math.PI / 2, 0, Math.PI + GAP); t.position.y = Y + s * 1.3; mac.add(t); }
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.5; mac.add(Lab.cyl(0.05, Y - 1.3, dark, R * Math.cos(a), (Y - 1.3) / 2 + 0.2, R * Math.sin(a), 8)); }
    const aTex = glow('rgba(255,226,120,.9)', 'rgba(255,170,40,0)'), fTex = glow('rgba(190,255,170,.95)', 'rgba(90,255,120,0)');
    const NP = 90, ps = []; for (let k = 0; k < NP; k++) { const s = new T.Sprite(new T.SpriteMaterial({ map: aTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.scale.setScalar(0.34); s.visible = false; s.renderOrder = 9; mac.add(s); ps.push({ s, on: false, p: V(), d: V(), ph: 0, kind: 0 }); }
    const ND = 900, dpos = new Float32Array(ND * 3), dgeo = new T.BufferGeometry(); dgeo.setAttribute('position', new T.BufferAttribute(dpos, 3)); dgeo.setDrawRange(0, 0); let nd = 0;
    const dots = new T.Points(dgeo, new T.PointsMaterial({ map: fTex, size: 0.22, transparent: true, depthWrite: false, blending: T.AdditiveBlending, color: 0xdfffc8 })); dots.frustumCulled = false; dots.renderOrder = 8; mac.add(dots);
    const fl = []; for (let k = 0; k < 14; k++) { const s = new T.Sprite(new T.SpriteMaterial({ map: fTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); s.renderOrder = 9; mac.add(s); fl.push({ s, life: 0 }); }
    function spawnMac() {
      const p = ps.find(x => !x.on); if (!p) return; p.on = true; p.ph = 0; p.p.set(-8.4, Y + gauss() * 0.05, gauss() * 0.05); p.d.set(1, 0, 0); p.s.visible = true;
      const r = Math.random(), sg = Math.random() < 0.5 ? -1 : 1; p.kind = r < 0.86 ? 0 : r < 0.97 ? 1 : 2;
      p.phi = (p.kind === 0 ? gauss() * 1.1 : p.kind === 1 ? sg * rnd(7, 78) : sg * rnd(100, 160)) * Math.PI / 180; p.psi = gauss() * 0.03;
    }
    function stepMac(dt) {
      for (const p of ps) { if (!p.on) continue;
        p.p.addScaledVector(p.d, 15 * dt);
        if (p.ph === 0 && p.p.x >= 0) { p.ph = 1; p.p.x = 0; p.d.set(Math.cos(p.phi), p.psi, Math.sin(p.phi)).normalize(); }
        else if (p.ph === 1 && p.p.x * p.p.x + p.p.z * p.p.z >= R * R) {
          p.on = false; p.s.visible = false; cnt.mac[p.kind]++;
          const k = nd % ND; dpos[k * 3] = p.p.x * 0.995; dpos[k * 3 + 1] = p.p.y; dpos[k * 3 + 2] = p.p.z * 0.995; nd++; dgeo.setDrawRange(0, Math.min(nd, ND)); dgeo.attributes.position.needsUpdate = true;
          const f = fl.find(x => x.life <= 0) || fl[0]; f.life = 1; f.s.position.copy(p.p).multiplyScalar(0.99);
        }
        p.s.position.copy(p.p);
      }
      for (const f of fl) if (f.life > 0) { f.life -= dt * 2.5; f.s.material.opacity = Math.max(0, f.life); f.s.scale.setScalar(0.5 + (1 - f.life) * 1.3); }
    }
    /* ---------- bên trong lá vàng: các nguyên tử Au ---------- */
    const NUC = [], AR = 2.0, KQ = 0.6, V0 = 10;
    for (const y of [-8, -4, 0, 4, 8]) NUC.push({ x: -2.2, y }); for (const y of [-6, -2, 2, 6]) NUC.push({ x: 2.2, y });
    const cloud = new T.MeshBasicMaterial({ color: 0xf0c050, transparent: true, opacity: 0.07, depthWrite: false }), ring = new T.LineBasicMaterial({ color: 0xf0c050, transparent: true, opacity: 0.45 });
    const ringGeo = new T.BufferGeometry().setFromPoints(Array.from({ length: 73 }, (_, k) => V(Math.cos(k / 72 * 6.2832) * AR, Math.sin(k / 72 * 6.2832) * AR, 0)));
    const ePos = []; const nucMat = new T.MeshBasicMaterial({ color: 0xff5a4a }), nTex = glow('rgba(255,150,120,.9)', 'rgba(255,60,40,0)');
    for (const n of NUC) {
      const s = new T.Mesh(new T.SphereGeometry(AR, 32, 20), cloud); s.position.set(n.x, n.y, 0); s.renderOrder = 3; const l = new T.Line(ringGeo, ring); l.position.set(n.x, n.y, 0);
      const c = new T.Mesh(new T.SphereGeometry(0.07, 12, 10), nucMat); c.position.set(n.x, n.y, 0); const g = new T.Sprite(new T.SpriteMaterial({ map: nTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); g.scale.setScalar(0.5); g.position.copy(c.position);
      mic.add(s, l, c, g);
      for (let k = 0; k < 16; k++) { const a = rnd(0, 6.2832), r = AR * Math.sqrt(rnd(0.06, 0.95)); ePos.push(n.x + Math.cos(a) * r, n.y + Math.sin(a) * r, rnd(-0.5, 0.5)); }
    }
    const eg = new T.BufferGeometry(); eg.setAttribute('position', new T.BufferAttribute(new Float32Array(ePos), 3));
    mic.add(new T.Points(eg, new T.PointsMaterial({ color: 0x6fb2ff, size: 0.16, map: glow('rgba(140,190,255,.9)', 'rgba(80,140,255,0)'), transparent: true, depthWrite: false })));
    const lbN = ctx.label('Hạt nhân (+), rất nhỏ', V(-2.2, 4.25, 0), 'red'), lbA = ctx.label('Một nguyên tử vàng: phần lớn là khoảng trống', V(2.2, 8.4, 0)), lbE = ctx.label('Electron (−)', V(2.2 + 1.5, 2 - 1.0, 0));
    const lbSrc = ctx.label('Hộp chì chứa nguồn phát hạt α', src), lbF = ctx.label('Lá vàng rất mỏng', V(0, Y + 1.5, 0)), lbScr = ctx.label('Màn huỳnh quang (lóe sáng khi hạt α đập vào)', V(R * 0.86, Y - 0.2, R * 0.5));
    const COL = [0xfff2a8, 0xffa040, 0xff4a4a], as = [], MAXA = 14, NT = 900;
    function spawnMic(aim) {
      if (as.filter(a => !a.done).length >= MAXA) return;
      let y = rnd(-9.5, 9.5); if (aim) { const n = NUC[1 + Math.floor(Math.random() * 3)]; y = n.y + (Math.random() < 0.5 ? -1 : 1) * rnd(0.0004, 0.004); }
      const g = new T.BufferGeometry(), arr = new Float32Array(NT * 3); g.setAttribute('position', new T.BufferAttribute(arr, 3)); g.setDrawRange(0, 0);
      const line = new T.Line(g, new T.LineBasicMaterial({ color: COL[0], transparent: true, opacity: 0.95 })); line.frustumCulled = false; line.renderOrder = 7;
      const s = Lab.ionSprite('α', '#e8a020', 0.26); s.renderOrder = 9; mic.add(line, s);
      as.push({ x: -10.5, y, vx: V0, vy: 0, n: 0, arr, g, line, s, done: false, fade: 1, acc: 9 });
    }
    function stepMic(dt) {
      for (const a of as) {
        if (a.done) { a.fade -= dt / 7; a.line.material.opacity = Math.max(0, a.fade) * 0.9; continue; }
        let rem = dt, guard = 0;
        while (rem > 1e-6 && guard++ < 5000) {
          let ax = 0, ay = 0, rmin = 1e9;
          for (const n of NUC) { const dx = a.x - n.x, dy = a.y - n.y, r2 = dx * dx + dy * dy + 1e-7, r = Math.sqrt(r2); if (r < rmin) rmin = r; const f = KQ / (r2 * r); ax += f * dx; ay += f * dy; }
          const sp = Math.sqrt(a.vx * a.vx + a.vy * a.vy), st = Math.min(rem, 0.05 * rmin / (sp + 0.5) + 2e-5);
          a.vx += ax * st; a.vy += ay * st; a.x += a.vx * st; a.y += a.vy * st; rem -= st; a.acc += sp * st;
          if (a.acc > (rmin < 0.6 ? 0.012 : 0.12) && a.n < NT) { a.arr[a.n * 3] = a.x; a.arr[a.n * 3 + 1] = a.y; a.arr[a.n * 3 + 2] = 0; a.n++; a.acc = 0; }
        }
        a.g.setDrawRange(0, a.n); a.g.attributes.position.needsUpdate = true; a.s.position.set(a.x, a.y, 0.05);
        if (Math.abs(a.x) > 11 || Math.abs(a.y) > 11) {
          const ang = Math.atan2(Math.abs(a.vy), a.vx) * 180 / Math.PI, kind = ang < 6 ? 0 : ang < 90 ? 1 : 2; cnt.mic[kind]++; a.done = true; a.line.material.color.set(COL[kind]); mic.remove(a.s); a.s.material.dispose();
        }
      }
      for (let k = as.length - 1; k >= 0; k--) if (as[k].done && as[k].fade <= 0) { mic.remove(as[k].line); as[k].g.dispose(); as[k].line.material.dispose(); as.splice(k, 1); }
    }
    function reset() {
      cnt.mac = [0, 0, 0]; cnt.mic = [0, 0, 0]; nd = 0; dgeo.setDrawRange(0, 0); ps.forEach(p => { p.on = false; p.s.visible = false; }); fl.forEach(f => { f.life = 0; f.s.material.opacity = 0; });
      for (const a of as) { mic.remove(a.line); if (!a.done) mic.remove(a.s); a.g.dispose(); a.line.material.dispose(); } as.length = 0; run = false; fired = false; showC = false;
    }
    function setView(v) {
      view = v; mac.visible = v === 'mac'; mic.visible = v === 'mic';
      if (v === 'mac') ctx.view([-3, 15, 20], [0, 0.2, 0], { min: 6, max: 60 }); else ctx.view([0, -4.5, 38], [0, -4.5, 0], { bench: false, min: 5, max: 70 });
      paint();
    }
    /* ---------- bảng bên phải ---------- */
    ui.title(P, 'Thí nghiệm bắn hạt α vào lá vàng', 'Hóa 10 · Thành phần của nguyên tử');
    ui.p(P, 'Năm 1911, <b>E. Rutherford</b> dùng chùm hạt <b>α</b> (mang điện dương, khối lượng lớn, bay rất nhanh) bắn vào một <b>lá vàng rất mỏng</b>. Quanh lá vàng đặt màn huỳnh quang: chỗ nào hạt α đập vào thì lóe sáng.');
    ui.p(P, 'Hỏi dự đoán của lớp → <b>Bắn hạt α</b> và đếm → chuyển sang <b>Bên trong lá vàng</b> để tìm lí do → <b>Hiện kết luận</b>.');
    P.append(h('div', { class: 'legend', html: '<span><i style="background:#fff2a8"></i>Xuyên thẳng</span><span><i style="background:#ffa040"></i>Lệch hướng</span><span><i style="background:#ff4a4a"></i>Bật ngược lại</span>' }));
    ui.slider(P, 'Số hạt α bắn ra mỗi giây', 2, 30, 1, rate, v => rate = v, v => v + ' hạt');
    ui.note(P, 'Để dễ quan sát, mô phỏng <b>phóng đại</b> số hạt bị lệch và vẽ hạt nhân to hơn thật rất nhiều. Trên thực tế chỉ khoảng 1 trong 10 000 hạt α bị lệch góc lớn; nếu nguyên tử to bằng một sân vận động thì hạt nhân chỉ như một hạt cát ở giữa sân.');
    details(P, '▸ Đáp án cho giáo viên (bấm để mở)', '<b>Kết quả:</b> hầu hết hạt α xuyên thẳng qua lá vàng; một số ít bị lệch hướng; rất ít hạt bị bật ngược lại.<br><br><b>Kết luận:</b> nguyên tử có cấu tạo <b>rỗng</b>; ở tâm là <b>hạt nhân</b> mang điện dương, kích thước rất nhỏ so với nguyên tử (nhỏ hơn khoảng 10 000 lần) nhưng tập trung hầu hết khối lượng; các electron chuyển động xung quanh tạo nên lớp vỏ.');
    const QM = 'Bắn chùm hạt α (mang điện dương) vào lá vàng rất mỏng. <b>Theo em, sau khi gặp lá vàng các hạt α sẽ đi như thế nào?</b>';
    const QU = 'Đây là vài nguyên tử vàng trong lá vàng. <b>Vì sao hầu hết hạt α đi thẳng, chỉ rất ít hạt bị lệch hoặc bật ngược lại?</b>';
    const CM = '<b>Hầu hết</b> hạt α xuyên thẳng → nguyên tử có cấu tạo <b>rỗng</b>. Một số ít bị <b>lệch hướng</b>, rất ít bị <b>bật ngược lại</b> → trong nguyên tử có một phần mang <b>điện dương</b>, rất nhỏ nhưng rất nặng: <b>hạt nhân</b>.';
    const CU = 'Hạt α đi <b>xa hạt nhân</b> → gần như không bị tác dụng → đi thẳng. Đi <b>gần hạt nhân</b> → bị đẩy (cùng mang điện dương) → lệch hướng. Hướng <b>thẳng vào hạt nhân</b> → bật ngược lại. Hạt nhân nhỏ hơn nguyên tử khoảng 10 000 lần nên rất ít hạt α gặp nó.';
    function paint() {
      const row = h('div', { class: 'row', style: 'margin:0' }), chips = h('div', { class: 'chips' }), m = view === 'mac';
      const B = (label, fn, cls) => row.append(h('button', { class: 'btn ' + (cls || ''), style: big, html: label, onclick: () => { fn(); paint(); } }));
      chips.append(h('button', { class: m ? 'on' : '', html: '🔭 Dụng cụ thí nghiệm', onclick: () => setView('mac') }), h('button', { class: m ? '' : 'on', html: '🔬 Bên trong lá vàng', onclick: () => setView('mic') }));
      B(run ? '⏸ Tạm dừng' : '▶ Bắn hạt α', () => { run = !run; fired = true; }, run ? '' : 'pri');
      if (!m) B('🎯 Bắn một hạt sát hạt nhân', () => { fired = true; spawnMic(true); });
      B(showC ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => showC = !showC); B('↺ Làm lại', reset);
      cntEl = h('p', { style: 'margin-top:4px;font-weight:600' });
      hud.classList.add('on'); hud.innerHTML = ''; hud.append(chips, h('div', { class: 'stepinfo' }, h('b', { html: showC ? 'Kết luận' : m ? 'Dự đoán · quan sát' : 'Giải thích' }), h('p', { html: showC ? (m ? CM : CU) : (m ? QM : QU) }), cntEl), row);
      count();
    }
    function count() {
      if (!cntEl) return; const c = cnt[view], n = c[0] + c[1] + c[2], pc = k => n ? ' (' + (c[k] / n * 100).toFixed(0) + ' %)' : '';
      cntEl.innerHTML = fired ? `Đã đếm ${n} hạt · <span style="color:#8a7a10">Xuyên thẳng: ${c[0]}${pc(0)}</span> · <span style="color:#c96a10">Lệch hướng: ${c[1]}${pc(1)}</span> · <span style="color:#c8202f">Bật ngược lại: ${c[2]}${pc(2)}</span>` : '';
    }
    setView('mac');
    return {
      hudOnly: true,
      update(dt) {
        dt = Math.min(dt, 0.05); const m = view === 'mac';
        if (run) { acc += dt * (m ? rate : rate * 0.45); while (acc >= 1) { acc -= 1; m ? spawnMac() : spawnMic(false); } }
        if (m) stepMac(dt); else stepMic(dt);
        lbSrc.on = lbF.on = lbScr.on = m; lbN.on = lbA.on = lbE.on = !m && showC;
        uiT += dt; if (uiT > 0.2) { uiT = 0; count(); }
      },
      dispose() { for (const a of as) { a.g.dispose(); a.line.material.dispose(); } },
    };
  },
});
})();
