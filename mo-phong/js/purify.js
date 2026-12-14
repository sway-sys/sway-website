/* Hóa 11 – Tách biệt và tinh chế hợp chất hữu cơ: chiết lỏng–lỏng, chiết lỏng–rắn + lọc, sắc ký cột, kết tinh */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp, smooth, seg, mix } = Lab.u, ui = Lab.ui;
const GROUP = 'Hóa 11 · Tách và tinh chế chất';
const dummy = new T.Object3D();
const rnd = (a, b) => a + Math.random() * (b - a);

/* đám hạt (InstancedMesh) */
class Cloud {
  constructor(geo, mat, n, gen) {
    this.m = new T.InstancedMesh(geo, mat, n); this.m.frustumCulled = false; this.m.castShadow = true;
    this.items = Array.from({ length: n }, (_, i) => gen(i, n));
    this.draw(() => 0);
  }
  draw(fn) {  // fn(i,item,dummy) -> scale ; có thể chỉnh dummy.position
    this.items.forEach((it, i) => {
      dummy.position.copy(it.p); dummy.rotation.set(it.r[0], it.r[1], it.r[2]);
      const s = fn(i, it, dummy); dummy.scale.setScalar(Math.max(s, 0.0001)); dummy.updateMatrix(); this.m.setMatrixAt(i, dummy.matrix);
    });
    this.m.instanceMatrix.needsUpdate = true;
  }
}
const rot3 = () => [rnd(0, 6.3), rnd(0, 6.3), rnd(0, 6.3)];
const inDisc = (R, y0, y1) => { const a = rnd(0, 6.283), r = R * Math.sqrt(Math.random()); return V(Math.cos(a) * r, rnd(y0, y1), Math.sin(a) * r); };
const setLiq = (mat, c, op) => { mat.color.copy(c.isColor ? c : new T.Color(c)); mat.opacity = op; };

function stopcock() {
  const g = new T.Group(), white = Lab.mat.matte(0xf3f5f8, 0.4), blue = Lab.mat.matte(0x2f4a94, 0.45);
  const b = Lab.cyl(0.17, 0.75, white); b.rotation.x = Math.PI / 2; g.add(b);
  const hd = new T.Group(); hd.position.z = 0.48; hd.add(Lab.box(0.62, 0.15, 0.13, blue)); g.add(hd);
  g.handle = hd; g.open = k => hd.rotation.z = k * Math.PI / 2;
  return g;
}
function alcoholLamp() {
  const g = new T.Group();
  const body = Lab.vessel([[0, 0], [0.85, 0], [1.05, 0.25], [1.0, 0.8], [0.42, 1.15], [0.34, 1.32]], { rim: false, op: 0.22 }); g.add(body);
  const alc = new Lab.Liquid(body.profile, 0x9fc4ff, 0.55); alc.set(0.04, 0.62); g.add(alc.mesh);
  g.add(Lab.cyl(0.36, 0.22, Lab.mat.matte(0xf4f1ea, 0.6), 0, 1.4, 0));
  g.add(Lab.cyl(0.09, 0.9, Lab.mat.matte(0xffffff, 1), 0, 1.25, 0));
  const fl = new T.Group(); fl.position.y = 1.68; g.add(fl);
  const f1 = new T.Mesh(Lab.lathe([[0, 0], [0.17, 0.14], [0.22, 0.4], [0.13, 0.82], [0, 1.2]], 20), new T.MeshBasicMaterial({ color: 0xffa436, transparent: true, opacity: 0.8, depthWrite: false }));
  const f2 = new T.Mesh(Lab.lathe([[0, 0], [0.09, 0.1], [0.11, 0.26], [0, 0.55]], 16), new T.MeshBasicMaterial({ color: 0x6fb6ff, transparent: true, opacity: 0.85, depthWrite: false }));
  f1.renderOrder = 7; f2.renderOrder = 7; fl.add(f1, f2);
  const pl = new T.PointLight(0xff9a3c, 0, 9); pl.position.y = 0.6; fl.add(pl);
  g.flame = (on, time) => { fl.visible = on; pl.intensity = on ? 14 + Math.sin(time * 23) * 3 : 0; fl.scale.set(1 + Math.sin(time * 17) * 0.07, 1 + Math.sin(time * 29) * 0.09, 1 + Math.cos(time * 19) * 0.07); };
  return g;
}
function tripod(y = 3.0, r = 1.5) {
  const g = new T.Group(), iron = Lab.mat.metal(0x4a4f5c, 0.6);
  const ring = Lab.shadow(new T.Mesh(new T.TorusGeometry(r, 0.07, 10, 48), iron)); ring.rotation.x = Math.PI / 2; ring.position.y = y; g.add(ring);
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094 + 0.5, top = V(Math.cos(a) * r, y, Math.sin(a) * r), bot = V(Math.cos(a) * r * 1.3, 0, Math.sin(a) * r * 1.3);
    const leg = Lab.cyl(0.06, top.distanceTo(bot), iron); leg.position.copy(top).add(bot).multiplyScalar(0.5);
    leg.quaternion.setFromUnitVectors(V(0, 1, 0), top.clone().sub(bot).normalize()); g.add(leg);
  }
  g.add(Lab.cyl(r + 0.25, 0.04, Lab.mat.metal(0x8b919c, 0.7), 0, y + 0.08, 0, 40));
  g.add(Lab.cyl(r * 0.62, 0.045, Lab.mat.matte(0xf1efe8, 0.95), 0, y + 0.085, 0, 40));
  return g;
}

/* bộ chưng cất dùng lại ở mô phỏng khác: Lab.distillRig(nhóm, màu chất lỏng) */
Lab.distillRig = function (g, col = 0xe6c98a) {
  const X0 = -5, FY = 3.13, A = V(X0 + 0.38, FY + 4.3, 0), B = V(2.6, 4.9, 0), dir = B.clone().sub(A), L = dir.length(); dir.normalize();
  const E = V(B.x + 0.95, 3.45, 0), lamp = alcoholLamp(), tp = tripod(3.0, 1.5); lamp.position.set(X0, 0, 0); tp.position.set(X0, 0, 0); g.add(lamp, tp);
  const prof = []; for (let i = 0; i <= 16; i++) { const a = -Math.PI / 2 + (i / 16) * (Math.PI / 2 + 1.287); prof.push([Math.max(0.0001, 1.5 * Math.cos(a)), 1.5 + 1.5 * Math.sin(a)]); }
  prof.push([0.42, 3.0], [0.42, 5.2], [0.48, 5.3]);
  const fl = Lab.vessel(prof); fl.position.set(X0, FY, 0); g.add(fl);
  const liq = new Lab.Liquid(prof, col, 0.55); fl.add(liq.mesh);
  fl.add(Lab.mesh(new T.CylinderGeometry(0.46, 0.4, 0.5, 24), Lab.mat.matte(0x8a2f2a, 0.8), 0, 5.2, 0), Lab.mesh(new T.CylinderGeometry(0.07, 0.07, 3.0, 12), Lab.mat.glass(0.3), 0, 5.6, 0), Lab.mesh(new T.SphereGeometry(0.115, 16, 12), Lab.mat.matte(0xd8232f, 0.4), 0, 4.2, 0));
  const hg = Lab.mesh(new T.CylinderGeometry(0.032, 0.032, 1, 8), Lab.mat.matte(0xd8232f, 0.4), 0, 4.2, 0); hg.castShadow = false; fl.add(hg);
  const bub = new Cloud(new T.SphereGeometry(0.06, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.65 }), 16, () => ({ p: inDisc(0.9, 0, 0), r: [0, 0, 0], k: Math.random() })); fl.add(bub.m);
  const st1 = Lab.stand({ hgt: 10.5, ringY: FY + 4.9, ringR: 0.46, arm: 3.2, clamp: true }); st1.position.x = X0; g.add(st1);
  const cg = new T.Group(); cg.position.copy(A); cg.quaternion.setFromUnitVectors(V(0, 1, 0), dir); g.add(cg);
  cg.add(Lab.vessel([[0.17, 0], [0.17, L + 0.3]], { rim: false, op: 0.12 }));
  const J0 = 1.5, J1 = L - 0.6;
  cg.add(Lab.vessel([[0.19, J0], [0.5, J0 + 0.25], [0.5, J1 - 0.25], [0.19, J1]], { rim: false }));
  const water = new Lab.Liquid([[0.5, J0 + 0.2], [0.5, J1 - 0.2]], 0x58b6ff, 0.32); cg.add(water.mesh);
  const nip = Lab.mat.glass(0.3);
  for (const [x, y] of [[0.68, J1 - 0.7], [-0.68, J0 + 0.7]]) { const n = Lab.mesh(new T.CylinderGeometry(0.1, 0.1, 0.5, 12), nip, x, y, 0); n.rotation.z = Math.PI / 2; n.castShadow = false; cg.add(n); }
  cg.updateMatrix(); const loc = v => v.applyMatrix4(cg.matrix);
  const pin = loc(V(0.9, J1 - 0.7, 0)), pout = loc(V(-0.9, J0 + 0.7, 0)), rub = Lab.mat.matte(0xd8674a, 0.7);
  g.add(Lab.tube([pin, V(pin.x + 0.1, pin.y - 1.3, 0), V(pin.x + 0.4, 0.3, -1.6), V(pin.x + 1.2, 0.12, -5.5)], 0.11, rub));
  g.add(Lab.tube([pout, V(pout.x - 0.15, pout.y + 0.9, -0.2), V(pout.x + 0.3, pout.y + 0.5, -2.4), V(pout.x + 0.7, 0.4, -4.4), V(pout.x + 1.2, 0.12, -6.5)], 0.11, rub));
  const M = A.clone().addScaledVector(dir, L * 0.56);
  const st2 = Lab.stand({ hgt: 8.5, ringY: M.y, ringR: 0.56, arm: 2.4, clamp: true }); st2.position.x = M.x; g.add(st2);
  const ad = Lab.tube([B.clone().addScaledVector(dir, 0.15), B.clone().addScaledVector(dir, 0.6), V(E.x - 0.05, B.y - 0.75, 0), E], 0.2, Lab.mat.glass(0.12), 40); ad.renderOrder = 6; ad.castShadow = false; g.add(ad);
  const rec = Lab.erlenmeyer(1.3, 3.0); rec.position.x = E.x; g.add(rec);
  const rl = new Lab.Liquid(rec.profile, 0xdfeaff, 0.38); rec.add(rl.mesh);
  const drops = Lab.drops(g, 0xdfeaff, 3);
  const mk = (n, geo, mat) => Array.from({ length: n }, () => { const m = new T.Mesh(geo, mat); m.renderOrder = 4; g.add(m); return { m, u: Math.random(), ox: rnd(-1, 1), oz: rnd(-1, 1), sp: rnd(0.7, 1.3) }; });
  const sg = new T.SphereGeometry(1, 10, 8);
  const vap = mk(22, sg, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false }));
  const con = mk(8, sg, Lab.mat.liquid(0xdfeaff, 0.9));
  const wfl = mk(6, sg, new T.MeshBasicMaterial({ color: 0x9fd6ff, transparent: true, opacity: 0.9, depthWrite: false }));
  const perp = V(-dir.y, dir.x, 0);
  return { X0, FY, A, B, E, M, pin, pout, liq, rl, rec,
    /* o: { lvl, water 0..1, heat, boil, run, temp, dropTo } */
    set(o, dt, time) {
      lamp.flame(o.heat, time);
      liq.mesh.visible = o.lvl > 0.08; liq.set(0.06, Math.max(0.08, o.lvl));
      water.mesh.visible = o.water > 0; water.set(lerp(J1 - 0.2, J0 + 0.2, smooth(o.water)), J1 - 0.2);
      const hc = 0.25 + 2.3 * (o.temp - 15) / 95; hg.scale.y = hc; hg.position.y = 4.2 + hc / 2;
      bub.draw((i, it, d) => { const f = (time * (0.6 + it.k) + it.k * 5) % 1; d.position.y = 0.15 + f * Math.max(0.2, o.lvl - 0.25); return o.boil ? 0.6 + it.k : 0; });
      const surf = FY + o.lvl;
      for (const q of vap) {
        if (o.boil) q.u = (q.u + dt * 0.22 * q.sp) % 1;
        let pos;
        if (q.u < 0.42) { const k = q.u / 0.42, w = (1 - k) * 0.75 + 0.12; pos = V(X0 + q.ox * w, lerp(surf, A.y, k), q.oz * w); }
        else pos = A.clone().addScaledVector(dir, (q.u - 0.42) / 0.58 * L * 0.5).addScaledVector(perp, q.ox * 0.06);
        q.m.position.copy(pos); q.m.scale.setScalar(o.boil ? 0.085 * Math.min(1, q.u * 8, (1 - q.u) * 5) + 0.0001 : 0.0001);
      }
      for (const q of con) {
        if (o.run) q.u = (q.u + dt * 0.3 * q.sp) % 1;
        const pos = q.u < 0.75 ? A.clone().addScaledVector(dir, lerp(0.42 * L, L + 0.2, q.u / 0.75)).addScaledVector(perp, -0.09) : ad.curve.getPoint(Math.min(1, (q.u - 0.75) / 0.25 + 0.15)).add(V(0.02, -0.1, 0));
        q.m.position.copy(pos); q.m.scale.setScalar(o.run ? 0.06 : 0.0001);
      }
      wfl.forEach((q, i) => { q.u = (q.u + dt * 0.25) % 1; q.m.position.copy(loc(V(0.34 * (i % 2 ? 1 : -1), lerp(J1 - 0.3, J0 + 0.3, q.u), 0.2))); q.m.scale.setScalar(o.water > 0 ? 0.05 : 0.0001); });
      drops.put(E.x, E.y - 0.05, o.dropTo, 0, time, o.run, 1.5);
    } };
};

/* =====================================================================
   5. CHƯNG CẤT
   ===================================================================== */
Lab.register({
  id: 'chung-cat', subject: 'hoa', group: GROUP, icon: '♨️', title: 'Chưng cất', desc: 'Bình cầu có nhánh, ống sinh hàn, bình hứng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel;
    const X0 = -5, FY = 3.13, A = V(X0 + 0.38, FY + 4.3, 0), B = V(2.6, 4.9, 0), dir = B.clone().sub(A), L = dir.length(); dir.normalize();
    const E = V(B.x + 0.95, 3.45, 0);
    const lamp = alcoholLamp(); lamp.position.set(X0, 0, 0); root.add(lamp);
    const tp = tripod(3.0, 1.5); tp.position.set(X0, 0, 0); root.add(tp);
    // bình cầu có nhánh
    const prof = []; for (let i = 0; i <= 16; i++) { const a = -Math.PI / 2 + (i / 16) * (Math.PI / 2 + 1.287); prof.push([Math.max(0.0001, 1.5 * Math.cos(a)), 1.5 + 1.5 * Math.sin(a)]); }
    prof.push([0.42, 3.0], [0.42, 5.2], [0.48, 5.3]);
    const fl = Lab.vessel(prof); fl.position.set(X0, FY, 0); root.add(fl);
    const liq = new Lab.Liquid(prof, 0xe6c98a, 0.55); fl.add(liq.mesh);
    fl.add(Lab.mesh(new T.CylinderGeometry(0.46, 0.4, 0.5, 24), Lab.mat.matte(0x8a2f2a, 0.8), 0, 5.2, 0));
    fl.add(Lab.mesh(new T.CylinderGeometry(0.07, 0.07, 3.0, 12), Lab.mat.glass(0.3), 0, 5.6, 0));
    fl.add(Lab.mesh(new T.SphereGeometry(0.115, 16, 12), Lab.mat.matte(0xd8232f, 0.4), 0, 4.2, 0));
    const hg = Lab.mesh(new T.CylinderGeometry(0.032, 0.032, 1, 8), Lab.mat.matte(0xd8232f, 0.4), 0, 4.2, 0); hg.castShadow = false; fl.add(hg);
    const chips = new Cloud(new T.IcosahedronGeometry(0.09, 0), Lab.mat.matte(0xd9d4c8, 1), 7, () => ({ p: inDisc(0.6, 0.1, 0.16), r: rot3(), k: Math.random() })); fl.add(chips.m); chips.draw(() => 1);
    const bub = new Cloud(new T.SphereGeometry(0.06, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.65 }), 16, () => ({ p: inDisc(0.9, 0, 0), r: [0, 0, 0], k: Math.random() })); fl.add(bub.m);
    const st1 = Lab.stand({ hgt: 10.5, ringY: FY + 4.9, ringR: 0.46, arm: 3.2, clamp: true }); st1.position.x = X0; root.add(st1);
    // ống sinh hàn
    const cg = new T.Group(); cg.position.copy(A); cg.quaternion.setFromUnitVectors(V(0, 1, 0), dir); root.add(cg);
    cg.add(Lab.vessel([[0.17, 0], [0.17, L + 0.3]], { rim: false, op: 0.12 }));
    const J0 = 1.5, J1 = L - 0.6;
    cg.add(Lab.vessel([[0.19, J0], [0.5, J0 + 0.25], [0.5, J1 - 0.25], [0.19, J1]], { rim: false }));
    const water = new Lab.Liquid([[0.5, J0 + 0.2], [0.5, J1 - 0.2]], 0x58b6ff, 0.32); cg.add(water.mesh);
    const nip = Lab.mat.glass(0.3);
    for (const [x, y] of [[0.68, J1 - 0.7], [-0.68, J0 + 0.7]]) { const n = Lab.mesh(new T.CylinderGeometry(0.1, 0.1, 0.5, 12), nip, x, y, 0); n.rotation.z = Math.PI / 2; n.castShadow = false; cg.add(n); }
    cg.updateMatrixWorld(true);
    const pin = cg.localToWorld(V(0.9, J1 - 0.7, 0)), pout = cg.localToWorld(V(-0.9, J0 + 0.7, 0));
    const rub = Lab.mat.matte(0xd8674a, 0.7);
    root.add(Lab.tube([pin, V(pin.x + 0.1, pin.y - 1.3, 0), V(pin.x + 0.4, 0.3, -1.6), V(pin.x + 1.2, 0.12, -5.5)], 0.11, rub));
    root.add(Lab.tube([pout, V(pout.x - 0.15, pout.y + 0.9, -0.2), V(pout.x + 0.3, pout.y + 0.5, -2.4), V(pout.x + 0.7, 0.4, -4.4), V(pout.x + 1.2, 0.12, -6.5)], 0.11, rub));
    const M = A.clone().addScaledVector(dir, L * 0.56);
    const st2 = Lab.stand({ hgt: 8.5, ringY: M.y, ringR: 0.56, arm: 2.4, clamp: true }); st2.position.x = M.x; root.add(st2);
    // ống nối + bình hứng
    const ad = Lab.tube([B.clone().addScaledVector(dir, 0.15), B.clone().addScaledVector(dir, 0.6), V(E.x - 0.05, B.y - 0.75, 0), E], 0.2, Lab.mat.glass(0.12), 40); ad.renderOrder = 6; ad.castShadow = false; root.add(ad);
    const rec = Lab.erlenmeyer(1.3, 3.0); rec.position.x = E.x; root.add(rec);
    const rl = new Lab.Liquid(rec.profile, 0xdfeaff, 0.38); rec.add(rl.mesh);
    const drops = Lab.drops(root, 0xdfeaff, 3);
    // hơi, giọt ngưng, dòng nước
    const mk = (n, geo, mat) => Array.from({ length: n }, () => { const m = new T.Mesh(geo, mat); m.renderOrder = 4; root.add(m); return { m, u: Math.random(), ox: rnd(-1, 1), oz: rnd(-1, 1), sp: rnd(0.7, 1.3) }; });
    const sg = new T.SphereGeometry(1, 10, 8);
    const vap = mk(22, sg, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false }));
    const con = mk(8, sg, Lab.mat.liquid(0xdfeaff, 0.9));
    const wfl = mk(6, sg, new T.MeshBasicMaterial({ color: 0x9fd6ff, transparent: true, opacity: 0.9, depthWrite: false }));
    const perp = V(-dir.y, dir.x, 0);
    // nhãn
    const lbT = ctx.label('', V(X0, FY + 7.5, 0), 'red');
    ctx.label('Bình cầu có nhánh', V(X0 - 1.9, FY + 1.6, 0)); ctx.label('Ống sinh hàn', M.clone().add(V(0, 0.9, 0)));
    const lbIn = ctx.label('Nước lạnh vào (phía dưới)', pin.clone().add(V(0.3, -1.0, 0)), 'blue'), lbOut = ctx.label('Nước ra (phía trên)', pout.clone().add(V(0, 1.1, 0)), 'blue');
    const lbR = ctx.label('Chất lỏng ngưng tụ: ethanol', V(E.x, 3.3, 1.2), 'red'); ctx.label('Đá bọt', V(X0 + 0.9, FY + 0.5, 1));
    ctx.view([-0.8, 10.5, 31], [-0.8, 5.3, 0], { max: 80 });
    const steps = [
      { short: 'Lắp dụng cụ', title: 'Cho hỗn hợp vào bình cầu, lắp bộ chưng cất', dur: 6, desc: 'Cho hỗn hợp lỏng (ethanol – nước) và vài viên <b>đá bọt</b> vào bình cầu có nhánh, không quá ⅔ bình. <b>Bầu nhiệt kế đặt ngang nhánh</b> để đo nhiệt độ của hơi.' },
      { short: 'Mở nước', title: 'Cho nước chảy qua ống sinh hàn', dur: 6, desc: 'Nước lạnh đi <b>vào ở đầu thấp, ra ở đầu cao</b> (ngược chiều với hơi) để ống luôn đầy nước và làm lạnh hiệu quả.' },
      { short: 'Đun nóng', title: 'Đun nóng hỗn hợp', dur: 8, desc: 'Đun từ từ. Nhiệt độ tăng dần đến khi hỗn hợp sôi; chất có <b>nhiệt độ sôi thấp hơn</b> (ethanol, 78,3 °C) bay hơi trước.' },
      { short: 'Thu chất', title: 'Hơi ngưng tụ – thu chất lỏng', dur: 12, desc: 'Hơi đi qua nhánh vào ống sinh hàn, gặp lạnh <b>ngưng tụ</b> thành chất lỏng chảy xuống bình hứng. Nhiệt kế gần như đứng yên ở nhiệt độ sôi của chất đang cất.' },
      { short: 'Kết thúc', title: 'Ngừng chưng cất', dur: 7, desc: 'Khi nhiệt độ bắt đầu <b>tăng vọt</b> (ethanol đã gần hết) thì ngừng thu. <b>Tắt đèn trước, khóa nước sau</b>; không đun cạn bình.' },
    ];
    const st = Lab.stepper(ctx, steps);
    ui.title(P, 'Chưng cất', 'Hóa 11 · Phương pháp tách biệt và tinh chế hợp chất hữu cơ');
    ui.p(P, 'Dùng để tách và tinh chế <b>chất lỏng</b>, dựa vào <b>nhiệt độ sôi khác nhau</b> của các chất trong hỗn hợp ở cùng áp suất.');
    ui.h3(P, 'Nguyên tắc');
    ui.eq(P, 'Đun nóng ⇒ chất có nhiệt độ sôi <b>thấp hơn</b> bay hơi trước ⇒ làm lạnh hơi ⇒ <b>ngưng tụ</b> thành chất lỏng chứa chủ yếu chất đó.');
    ui.eq(P, 'Ethanol: t<sub>s</sub> = 78,3 °C &nbsp;·&nbsp; Nước: t<sub>s</sub> = 100 °C', true);
    const kv = ui.kv(P, [['Nhiệt độ hơi (nhiệt kế)', 't'], ['Trạng thái', 's']]);
    ui.h3(P, 'Lưu ý thao tác');
    ui.note(P, '• Cho <b>đá bọt</b> để chất lỏng sôi đều, không trào.<br>• Bầu nhiệt kế ngang với nhánh của bình cầu.<br>• Nước sinh hàn: <b>vào dưới – ra trên</b>.<br>• Hai chất có nhiệt độ sôi gần nhau cần <b>chưng cất phân đoạn</b> (thêm cột cất).');
    ui.h3(P, 'Ứng dụng'); ui.p(P, 'Nấu rượu, sản xuất nước cất, tách tinh dầu (chưng cất lôi cuốn hơi nước), chưng cất phân đoạn dầu mỏ…');
    return {
      update(dt, time) {
        st.tick(dt); const [a0, a1, a2, a3, a4] = [0, 1, 2, 3, 4].map(st.P);
        const heat = a2 > 0 && a4 < 0.5, boil = a2 > 0.85 && a4 < 0.65, run = a3 > 0 && a4 < 0.6;
        lamp.flame(heat, time);
        const lvl = lerp(0.06, 1.95, smooth(a0)) - 0.7 * a3;
        liq.set(0.06, lvl); liq.color(mix(0xe6c98a, 0xd9a85a, a3));
        water.set(lerp(J1 - 0.2, J0 + 0.2, smooth(a1)), J1 - 0.2);
        const temp = a4 > 0 ? 78.3 + 14 * smooth(seg(a4, 0, 0.5)) - 30 * smooth(seg(a4, 0.55, 1)) : 25 + 53.3 * smooth(seg(a2, 0, 0.9));
        const hc = 0.25 + 2.3 * (temp - 15) / 95; hg.scale.y = hc; hg.position.y = 4.2 + hc / 2;
        bub.draw((i, it, d) => { const f = (time * (0.6 + it.k) + it.k * 5) % 1; d.position.y = 0.15 + f * Math.max(0.2, lvl - 0.25); return boil ? 0.6 + it.k : 0; });
        const surf = FY + lvl;
        for (const p of vap) {
          if (boil) p.u = (p.u + dt * 0.22 * p.sp) % 1;
          let pos;
          if (p.u < 0.42) { const k = p.u / 0.42, w = (1 - k) * 0.75 + 0.12; pos = V(X0 + p.ox * w, lerp(surf, A.y, k), p.oz * w); }
          else pos = A.clone().addScaledVector(dir, (p.u - 0.42) / 0.58 * L * 0.5).addScaledVector(perp, p.ox * 0.06);
          p.m.position.copy(pos); p.m.scale.setScalar(boil ? 0.085 * Math.min(1, p.u * 8, (1 - p.u) * 5) + 0.0001 : 0.0001);
        }
        for (const p of con) {
          if (run) p.u = (p.u + dt * 0.3 * p.sp) % 1;
          const pos = p.u < 0.75 ? A.clone().addScaledVector(dir, lerp(0.42 * L, L + 0.2, p.u / 0.75)).addScaledVector(perp, -0.09) : ad.curve.getPoint(Math.min(1, (p.u - 0.75) / 0.25 + 0.15)).add(V(0.02, -0.1, 0));
          p.m.position.copy(pos); p.m.scale.setScalar(run ? 0.06 : 0.0001);
        }
        wfl.forEach((p, i) => {
          const on = a1 > 0.9 || (a1 > 0 && a1 < 1); p.u = (p.u + dt * 0.25) % 1;
          p.m.position.copy(cg.localToWorld(V(0.34 * (i % 2 ? 1 : -1), lerp(J1 - 0.3, J0 + 0.3, p.u), 0.2))); p.m.scale.setScalar(on ? 0.05 : 0.0001);
        });
        const got = a3 * 0.92 + 0.08 * seg(a4, 0, 0.6);
        rl.set(0.04, 0.04 + (a3 > 0 ? got : 0) * 1.25);
        drops.put(E.x, E.y - 0.05, 0.1 + got * 1.2, 0, time, run, 1.5);
        kv.t.textContent = temp.toFixed(1) + ' °C';
        kv.s.textContent = a4 > 0.55 ? 'Đã tắt đèn, để nguội' : a4 > 0 ? 'Nhiệt độ tăng – ngừng thu' : a3 > 0 ? 'Đang cất ethanol (≈ 78 °C)' : a2 > 0.85 ? 'Hỗn hợp bắt đầu sôi' : a2 > 0 ? 'Đang đun nóng' : a1 > 0 ? 'Nước chảy qua ống sinh hàn' : 'Chuẩn bị';
        lbT.el.textContent = `Nhiệt kế: ${temp.toFixed(0)} °C`; lbIn.on = lbOut.on = a1 > 0; lbR.on = got > 0.3 && a3 > 0;
      },
    };
  },
});

/* =====================================================================
   1. CHIẾT LỎNG – LỎNG
   ===================================================================== */
Lab.register({
  id: 'chiet-long-long', subject: 'hoa', group: GROUP, icon: '⚗️', title: 'Chiết lỏng – lỏng', desc: 'Phễu chiết, tách hai lớp chất lỏng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel; let solvent = 'hexane';
    const FY = 5.3, yb = -0.15, hA = 2.0, hT = 3.3, hO = 1.55;
    const prof = [[0.12, -2.6], [0.12, -0.2], [0.2, 0], [0.55, 0.45], [1.25, 1.6], [1.55, 2.6], [1.5, 3.4], [1.1, 4.2], [0.55, 4.75], [0.42, 4.95], [0.42, 5.35], [0.48, 5.45]];
    root.add(Lab.stand({ hgt: 11, ringY: FY + 1.62, ringR: 1.3, arm: 2.6 }));
    const fg = new T.Group(); fg.position.y = FY; root.add(fg);
    const funnel = Lab.vessel(prof); fg.add(funnel);
    const lprof = prof.filter(p => p[1] >= -0.2);
    const bot = new Lab.Liquid(lprof, 0xffffff), top = new Lab.Liquid(lprof, 0xffffff); fg.add(bot.mesh, top.mesh);
    const sc = stopcock(); sc.position.y = -0.55; fg.add(sc);
    const stopper = new T.Group(); fg.add(stopper);
    const pm = new T.MeshPhysicalMaterial({ color: 0xcfe0ff, transparent: true, opacity: 0.75, roughness: 0.2 });
    stopper.add(Lab.mesh(new T.CylinderGeometry(0.4, 0.33, 0.55, 24), pm, 0, -0.2, 0), Lab.mesh(new T.CylinderGeometry(0.55, 0.55, 0.16, 24), pm, 0, 0.16, 0));
    const fA = Lab.erlenmeyer(1.15, 2.5), fB = Lab.erlenmeyer(1.15, 2.5); root.add(fA, fB);
    const lA = new Lab.Liquid(fA.profile, 0xffffff), lB = new Lab.Liquid(fB.profile, 0xffffff); fA.add(lA.mesh); fB.add(lB.mesh);
    const b1 = Lab.beaker(0.95, 2.0), b2 = Lab.beaker(0.95, 2.0); b1.position.set(-3.9, 0, 1.6); b2.position.set(-6.0, 0, 0.2); root.add(b1, b2);
    const p1 = new Lab.PourVessel(b1, root, 0xc8862a, { full: 1.4 }), p2 = new Lab.PourVessel(b2, root, 0xdfeaff, { full: 1.4, op: 0.4 });
    const drain = Lab.stream(root, 0xffffff);
    const L = V(-0.3, FY + 6.2, 0);
    const lbTop = ctx.label('', V(1.9, FY + 2.8, 0), 'blue'), lbBot = ctx.label('', V(1.9, FY + 0.9, 0), 'red');
    ctx.label('Phễu chiết', V(0, FY + 5.7, 0)); ctx.label('Khóa phễu', sc.handle);
    ctx.view([1, 8.5, 27], [0, 5.4, 0], { max: 70 });

    const steps = [
      { short: 'Rót dung dịch', title: 'Cho hỗn hợp cần tách vào phễu chiết', dur: 6, desc: 'Khóa phễu đang <b>đóng</b>. Rót dung dịch nước có hòa tan iodine (I₂ – màu vàng nâu) vào phễu chiết.' },
      { short: 'Thêm dung môi', title: 'Thêm dung môi chiết', dur: 6, desc: 'Thêm dung môi hữu cơ <b>không trộn lẫn với nước</b> và hòa tan tốt chất cần chiết. Dung môi nhẹ hơn nước nổi lên trên, nặng hơn nước chìm xuống dưới.' },
      { short: 'Lắc phễu', title: 'Đậy nút, lắc đều', dur: 7, desc: 'Đậy nút, giữ chặt nút và khóa rồi lắc đều; thỉnh thoảng dốc ngược phễu, mở khóa để <b>xả khí</b>. I₂ chuyển từ nước sang dung môi hữu cơ vì tan tốt hơn.' },
      { short: 'Để yên', title: 'Để yên cho tách lớp', dur: 7, desc: 'Đặt phễu lên giá, để yên. Hỗn hợp tách thành <b>hai lớp</b>: lớp hữu cơ có màu tím của I₂, lớp nước nhạt màu dần.' },
      { short: 'Chiết lớp dưới', title: 'Mở nút, mở khóa – tháo lớp dưới', dur: 8, desc: 'Mở nút phía trên (để thông khí), mở khóa từ từ cho <b>lớp dưới</b> chảy xuống bình hứng. Đóng khóa ngay khi mặt phân cách chạm khóa.' },
      { short: 'Thu lớp trên', title: 'Thu lớp chất lỏng phía trên', dur: 8, desc: 'Đổi bình hứng để thu <b>lớp trên</b> (trong thực tế thường rót qua miệng phễu để tránh lẫn lớp dưới còn dính ở cuống). Làm bay hơi dung môi sẽ thu được chất cần tách.' },
    ];
    const st = Lab.stepper(ctx, steps);
    ui.title(P, 'Chiết lỏng – lỏng', 'Hóa 11 · Phương pháp tách biệt và tinh chế hợp chất hữu cơ');
    ui.p(P, 'Dùng để tách chất hữu cơ hòa tan trong nước sang một <b>dung môi không trộn lẫn với nước</b>, dựa vào <b>độ tan khác nhau</b> của chất trong hai dung môi.');
    ui.select(P, 'Dung môi chiết', [['hexane', 'Hexane (D = 0,66 g/mL – nhẹ hơn nước)'], ['dcm', 'Dichloromethane CH₂Cl₂ (D = 1,33 g/mL – nặng hơn nước)']], solvent, v => { solvent = v; });
    ui.h3(P, 'Nguyên tắc');
    ui.eq(P, '<b>Lớp trên</b>: chất lỏng có khối lượng riêng <b>nhỏ hơn</b><br><b>Lớp dưới</b>: chất lỏng có khối lượng riêng <b>lớn hơn</b>');
    ui.eq(P, 'I₂ tan trong hexane/CH₂Cl₂ tốt hơn trong nước rất nhiều ⇒ sau khi lắc, phần lớn I₂ nằm ở <b>lớp hữu cơ</b> (màu tím).', true);
    ui.h3(P, 'Lưu ý thao tác');
    ui.note(P, '• Không đổ quá ⅔ phễu.<br>• Khi lắc phải xả khí để tránh bật nút.<br>• Trước khi mở khóa phải <b>mở nút</b> phía trên.<br>• Chiết nhiều lần với lượng nhỏ dung môi hiệu quả hơn chiết một lần.');
    ui.h3(P, 'Ứng dụng'); ui.p(P, 'Tách tinh dầu khỏi nước sau chưng cất, chiết hoạt chất từ dịch chiết nước, loại tạp chất tan trong nước khỏi sản phẩm hữu cơ…');

    return {
      update(dt, time) {
        st.tick(dt); const [a0, a1, a2, a3, a4, a5] = [0, 1, 2, 3, 4, 5].map(st.P);
        const hex = solvent === 'hexane', h1 = hex ? hA : hO;
        const q0 = seg(a0, 0.3, 0.8), q1 = seg(a1, 0.3, 0.8);
        // màu
        const amber = new T.Color(0xc8862a), clear = new T.Color(0xdfeaff), violet = new T.Color(0x9a3fb5), pale = new T.Color(0xefe3b8), mixed = new T.Color(0xb98a7a);
        const mx = smooth(seg(a2, 0.15, 0.6)), sp = smooth(a3);
        const aqC = amber.clone().lerp(mixed, mx).lerp(pale, sp), aqO = lerp(lerp(0.78, 0.85, mx), 0.5, sp);
        const orC = clear.clone().lerp(mixed, mx).lerp(violet, sp), orO = lerp(lerp(0.38, 0.85, mx), 0.8, sp);
        setLiq(bot.mesh.material, hex ? aqC : orC, hex ? aqO : orO); setLiq(top.mesh.material, hex ? orC : aqC, hex ? orO : aqO);
        // mức chất lỏng
        let b0 = yb, b1y, t1;
        if (hex) { b1y = lerp(yb, hA, q0); t1 = lerp(b1y, b1y + (hT - hA), q1); }
        else { b1y = lerp(yb, hO, q1); t1 = b1y + (hT - hO) * q0; }
        const d4 = seg(a4, 0.12, 0.92) * (h1 - yb), d5 = seg(a5, 0.38, 0.95) * (hT - h1);
        b1y -= d4; t1 -= d4 + d5;
        bot.set(b0, Math.max(b0, b1y)); top.set(Math.max(b0, b1y), Math.max(b0, t1));
        // rót
        p1.pour(a0, L, { dropTo: FY + lerp(yb, hA, q0) }); p2.pour(a1, L, { dropTo: FY + t1 });
        // lắc
        const lift = smooth(seg(a2, 0, 0.14)) * (1 - smooth(seg(a2, 0.86, 1))), rr = smooth(seg(a2, 0.1, 0.26)) * (1 - smooth(seg(a2, 0.74, 0.9)));
        fg.position.set(rr * 1.4, FY + lift * 3.4, 0); fg.rotation.z = rr * (2.0 + 0.28 * Math.sin(a2 * 75));
        stopper.visible = a2 > 0 && a4 === 0; stopper.position.y = 5.45 + (1 - smooth(seg(a2, 0, 0.1))) * 1.6;
        // khóa + dòng chảy
        const o4 = smooth(seg(a4, 0.02, 0.12)) * (1 - smooth(seg(a4, 0.92, 1))), o5 = smooth(seg(a5, 0.3, 0.38)) * (1 - smooth(seg(a5, 0.95, 1)));
        sc.open(Math.max(o4, o5));
        const sw = smooth(seg(a5, 0, 0.28)); fA.position.x = 3.6 * sw; fB.position.x = -3.6 * (1 - sw);
        const fa = seg(a4, 0.12, 0.92), fb = seg(a5, 0.38, 0.95);
        lA.set(0.04, 0.04 + fa * 1.05); setLiq(lA.mesh.material, hex ? aqC : orC, hex ? aqO : orO);
        lB.set(0.04, 0.04 + fb * 1.05); setLiq(lB.mesh.material, hex ? orC : aqC, hex ? orO : aqO);
        const run4 = fa > 0 && fa < 1, run5 = fb > 0 && fb < 1;
        if (run4 || run5) { drain.material.color.copy(run4 ? bot.mesh.material.color : top.mesh.material.color); drain.put(0, FY - 0.3, 0.05 + (run4 ? fa : fb) * 1.05, 0, 0.055); } else drain.visible = false;
        // nhãn
        const shaking = a2 > 0 && a2 < 1;
        lbTop.on = !shaking && t1 - Math.max(b0, b1y) > 0.1; lbBot.on = !shaking && b1y - b0 > 0.1;
        const org = (hex ? 'hexane' : 'CH₂Cl₂') + (a3 > 0.5 ? ' + I₂' : ''), aq = a3 > 0.5 ? 'Lớp nước (còn rất ít I₂)' : 'Dung dịch nước có I₂';
        lbTop.el.textContent = hex ? 'Lớp hữu cơ: ' + org : aq; lbBot.el.textContent = hex ? aq : 'Lớp hữu cơ: ' + org;
        lbTop.anchor.set(1.9, FY + (Math.max(b0, b1y) + t1) / 2, 0); lbBot.anchor.set(-1.9, FY + (b0 + b1y) / 2, 0);
      },
    };
  },
});

/* =====================================================================
   2. CHIẾT LỎNG – RẮN + LỌC
   ===================================================================== */
Lab.register({
  id: 'chiet-long-ran', subject: 'hoa', group: GROUP, icon: '🌿', title: 'Chiết lỏng – rắn và lọc', desc: 'Ngâm chiết dược liệu, lọc tách bã',
  build(ctx) {
    const root = ctx.root, P = ctx.panel;
    const bk = Lab.beaker(1.5, 3.0); bk.position.set(-3.4, 0, 0.6); root.add(bk);
    const main = new Lab.PourVessel(bk, root, 0xe6f0ff, { full: 2.0, op: 0.4 });
    const sb = Lab.beaker(1.0, 2.2); sb.position.set(-6.8, 0, 0); root.add(sb);
    const sol = new Lab.PourVessel(sb, root, 0xe6f0ff, { full: 1.5, op: 0.4 });
    const stn = Lab.filterStation(root, 2.6, 0);
    const leafMat = Lab.mat.matte(0x6a8a2e, 0.9), geo = new T.IcosahedronGeometry(0.12, 0);
    const solid = new Cloud(geo, leafMat, 80, () => ({ p: inDisc(1.2, 0.12, 0.55), r: rot3(), k: Math.random() }));
    bk.add(solid.m);
    const residue = new Cloud(geo, leafMat, 80, () => ({ p: stn.paperPoint(rnd(0.12, 0.8), rnd(0, 6.283), 0.05), r: rot3(), k: Math.random() }));
    stn.g.add(residue.m);
    const rod = Lab.mesh(new T.CylinderGeometry(0.06, 0.06, 4.6, 12), Lab.mat.glass(0.35)); root.add(rod);
    const lbE = ctx.label('Dịch chiết (chứa chất tan cần lấy)', V(2.6, 2.2, 0), 'blue'), lbR = ctx.label('Bã rắn giữ lại trên giấy lọc', V(2.6, 6.6, 0), 'red');
    ctx.label('Phễu lọc + giấy lọc', V(4.4, 5.6, 0)); const lbM = ctx.label('Nguyên liệu rắn đã nghiền nhỏ', V(-3.4, 3.5, 0.6));
    ctx.view([0, 8, 25], [-0.8, 3.4, 0], { max: 70 });
    const steps = [
      { short: 'Nguyên liệu', title: 'Cho nguyên liệu rắn vào cốc', dur: 5, desc: 'Nguyên liệu (lá, rễ, hạt… ) được <b>nghiền nhỏ</b> để tăng diện tích tiếp xúc với dung môi.' },
      { short: 'Thêm dung môi', title: 'Thêm dung môi chiết', dur: 6, desc: 'Chọn dung môi hòa tan tốt chất cần lấy nhưng ít hòa tan tạp chất (nước nóng, ethanol, hexane…).' },
      { short: 'Khuấy – ngâm', title: 'Khuấy và ngâm', dur: 8, desc: 'Khuấy, ngâm (có thể đun nóng). Chất hữu cơ <b>khuếch tán từ chất rắn vào dung môi</b>, dung dịch đậm màu dần – như khi pha trà hay ngâm rượu thuốc.' },
      { short: 'Lọc', title: 'Lọc tách bã rắn', dur: 9, desc: 'Rót hỗn hợp qua phễu có giấy lọc. <b>Chất lỏng đi qua</b> các lỗ nhỏ của giấy lọc, <b>chất rắn bị giữ lại</b>.' },
      { short: 'Thu dịch chiết', title: 'Thu dịch chiết', dur: 6, desc: 'Dịch lọc chứa chất cần chiết. Cô đuổi dung môi (hoặc kết tinh) để thu được chất. Có thể chiết lặp lại bã vài lần để lấy kiệt.' },
    ];
    const st = Lab.stepper(ctx, steps);
    ui.title(P, 'Chiết lỏng – rắn và lọc', 'Hóa 11 · Phương pháp tách biệt và tinh chế hợp chất hữu cơ');
    ui.p(P, 'Dùng <b>dung môi lỏng</b> để hòa tan, lấy chất hữu cơ ra khỏi <b>hỗn hợp rắn</b>; sau đó <b>lọc</b> để tách phần dịch chiết khỏi bã rắn không tan.');
    ui.h3(P, 'Nguyên tắc');
    ui.eq(P, '<b>Chiết lỏng – rắn:</b> chất cần lấy tan được trong dung môi, phần còn lại của chất rắn thì không.');
    ui.eq(P, '<b>Lọc:</b> tách chất rắn không tan ra khỏi chất lỏng nhờ vật liệu xốp (giấy lọc) chỉ cho chất lỏng đi qua.', true);
    ui.h3(P, 'Kĩ thuật lọc');
    ui.note(P, '• Gấp giấy lọc thành hình nón, thấm ướt cho dính sát phễu.<br>• Rót chất lỏng theo đũa thủy tinh, mức chất lỏng luôn <b>thấp hơn mép giấy</b>.<br>• Cuống phễu chạm thành bình hứng để dịch chảy thành dòng.');
    ui.h3(P, 'Trong đời sống'); ui.p(P, 'Pha trà, pha cà phê phin, ngâm rượu thuốc, chiết tinh dầu, sắc thuốc bắc… đều là chiết lỏng – rắn.');
    const green = new T.Color(0x7c9a2e), clear = new T.Color(0xe6f0ff);
    return {
      update(dt, time) {
        st.tick(dt); const [a0, a1, a2, a3, a4] = [0, 1, 2, 3, 4].map(st.P);
        const q1 = seg(a1, 0.3, 0.8), q3 = seg(a3, 0.3, 0.8), ex = smooth(a2);
        const col = clear.clone().lerp(green, ex), op = lerp(0.4, 0.78, ex);
        main.color(col); main.liq.material.opacity = main.cap.material.opacity = op;
        sol.pour(a1, V(-4.1, 4.4, 0.6), { dropTo: 0.1 + q1 * 1.9 });
        if (a3 > 0) main.pour(a3, stn.L, { dropTo: stn.inY }); else { bk.position.copy(main.home); bk.rotation.z = 0; main.rest(q1); }
        // hạt rắn
        const stir = a2 > 0 && a2 < 1 ? Math.sin(a2 * Math.PI) : 0;
        solid.draw((i, it, d) => {
          const fall = smooth(seg(a0, it.k * 0.55, it.k * 0.55 + 0.4));
          d.position.y += (1 - fall) * 7;
          if (stir > 0) { const ang = a2 * 26 * (0.6 + it.k); const x = it.p.x, z = it.p.z; d.position.x = x * Math.cos(ang) - z * Math.sin(ang); d.position.z = x * Math.sin(ang) + z * Math.cos(ang); d.position.y += stir * (0.3 + it.k * 1.1) * (0.6 + 0.4 * Math.sin(time * 3 + i)); }
          return fall > 0.01 ? (it.k < q3 ? 0 : 1) : 0;
        });
        residue.draw((i, it) => it.k < q3 ? 1 : 0);
        // đũa khuấy
        const inn = smooth(seg(a2, 0, 0.1)) * (1 - smooth(seg(a2, 0.9, 1)));
        rod.visible = a2 > 0 && a2 < 1;
        const ph = a2 * 40, bx = -3.4 + 0.75 * Math.cos(ph), bz = 0.6 + 0.75 * Math.sin(ph);
        const b = V(bx, 0.35 + (1 - inn) * 4, bz), t = V(-3.4 + 0.25 * Math.cos(ph) + 0.5, 4.8 + (1 - inn) * 4, 0.6 + 0.25 * Math.sin(ph));
        rod.position.copy(b).add(t).multiplyScalar(0.5); rod.quaternion.setFromUnitVectors(V(0, 1, 0), t.sub(b).normalize());
        // lọc
        const f = a3 >= 1 ? 0.72 + 0.28 * smooth(a4) : smooth(seg(a3, 0.36, 1)) * 0.72;
        const fun = clamp((q3 - f) * 1.7, 0, 0.9);
        stn.set(fun, col, f > 0.002 && f < 0.999, time, 0.1 + f * 1.4);
        stn.funLiq.mesh.material.opacity = op; stn.flaskLiq.set(0.04, 0.04 + f * 1.45).color(col); stn.flaskLiq.mesh.material.opacity = op;
        lbE.on = f > 0.3; lbR.on = q3 > 0.5; lbM.on = a0 > 0.6 && a1 === 0;
      },
    };
  },
});

/* =====================================================================
   3. SẮC KÝ CỘT
   ===================================================================== */
Lab.register({
  id: 'sac-ky-cot', subject: 'hoa', group: GROUP, icon: '🧪', title: 'Sắc ký cột', desc: 'Tách chất nhờ hấp phụ khác nhau',
  build(ctx) {
    const root = ctx.root, P = ctx.panel;
    const y0 = 3.75, y1 = 7.6;
    root.add(Lab.stand({ hgt: 11, ringY: 8.2, ringR: 0.64, arm: 2.2, clamp: true }));
    const col = Lab.vessel([[0.1, 2.3], [0.1, 2.9], [0.6, 3.5], [0.6, 9.5], [0.67, 9.6]]); root.add(col);
    const sc = stopcock(); sc.position.y = 2.62; sc.scale.setScalar(0.8); root.add(sc);
    root.add(Lab.cyl(0.55, 0.26, Lab.mat.matte(0xffffff, 1), 0, 3.62, 0));
    const cv = document.createElement('canvas'); cv.width = 8; cv.height = 512; const cx = cv.getContext('2d');
    const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace;
    const bed = new T.Mesh(new T.CylinderGeometry(0.565, 0.565, 1, 40, 1, true), new T.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
    bed.castShadow = true; root.add(bed);
    const sand = Lab.cyl(0.565, 0.14, Lab.mat.matte(0xd9b98a, 1)); root.add(sand);
    const solv = new Lab.Liquid(col.profile, 0xdfeaff, 0.35); root.add(solv.mesh);
    const fA = Lab.erlenmeyer(1.1, 2.2), fB = Lab.erlenmeyer(1.1, 2.2); root.add(fA, fB);
    const lA = new Lab.Liquid(fA.profile, 0xffffff), lB = new Lab.Liquid(fB.profile, 0xffffff); fA.add(lA.mesh); fB.add(lB.mesh);
    const drops = Lab.drops(root, 0xffffff, 3);
    const pip = new T.Group(); root.add(pip);
    pip.add(Lab.mesh(new T.CylinderGeometry(0.1, 0.05, 3.2, 12), Lab.mat.glass(0.35), 0, 1.6, 0), Lab.mesh(new T.SphereGeometry(0.3, 20, 16), Lab.mat.matte(0xc8202f, 0.5), 0, 3.4, 0));
    const pl = Lab.mesh(new T.CylinderGeometry(0.07, 0.04, 1.4, 10), Lab.mat.liquid(0x3d5a1e, 0.9), 0, 0.9, 0); pip.add(pl);
    const YEL = [242, 183, 5], GRN = [31, 138, 76];
    const lbY = ctx.label('Chất A – hấp phụ yếu, đi nhanh', V(), 'red'), lbG = ctx.label('Chất B – hấp phụ mạnh, đi chậm', V(), 'blue');
    ctx.label('Pha động: dung môi', V(0, 9.2, 0)); const lbS = ctx.label('Pha tĩnh: silica gel', V(-0.9, 5.2, 0));
    ctx.label('Bông', V(0.9, 3.4, 0));
    ctx.view([2, 7.5, 24], [0, 5.3, 0], { max: 70 });
    const steps = [
      { short: 'Nhồi cột', title: 'Chuẩn bị cột sắc ký', dur: 6, desc: 'Lót bông ở đáy, nhồi <b>pha tĩnh</b> (silica gel hoặc Al₂O₃) đã trộn với dung môi vào cột, phủ một lớp cát mỏng phía trên để giữ mặt cột phẳng.' },
      { short: 'Nạp mẫu', title: 'Nạp hỗn hợp cần tách lên đầu cột', dur: 5, desc: 'Hòa tan hỗn hợp (ở đây là dịch chiết lá cây gồm chất A màu vàng và chất B màu xanh) trong ít dung môi rồi cho lên đầu cột thành một lớp mỏng.' },
      { short: 'Rửa giải', title: 'Cho dung môi chảy liên tục qua cột', dur: 10, desc: 'Mở khóa, liên tục thêm <b>pha động</b>. Chất bị silica gel <b>hấp phụ yếu</b> (tan tốt trong dung môi) di chuyển nhanh; chất bị <b>hấp phụ mạnh</b> đi chậm ⇒ hai vạch màu tách xa dần.' },
      { short: 'Thu chất A', title: 'Hứng phân đoạn thứ nhất', dur: 7, desc: 'Vạch màu vàng (chất A) ra khỏi cột trước, được hứng vào bình 1.' },
      { short: 'Thu chất B', title: 'Đổi bình, hứng phân đoạn thứ hai', dur: 10, desc: 'Đổi bình hứng, tiếp tục rửa giải (có thể dùng dung môi phân cực hơn) để thu chất B màu xanh vào bình 2.' },
      { short: 'Kết quả', title: 'Làm bay hơi dung môi', dur: 3, desc: 'Mỗi bình chứa dung dịch của <b>một chất</b>. Làm bay hơi dung môi ở từng phân đoạn sẽ thu được từng chất tinh khiết.' },
    ];
    const st = Lab.stepper(ctx, steps);
    ui.title(P, 'Sắc ký cột', 'Hóa 11 · Phương pháp tách biệt và tinh chế hợp chất hữu cơ');
    ui.p(P, 'Tách các chất trong hỗn hợp dựa vào <b>khả năng bị hấp phụ khác nhau</b> trên pha tĩnh và <b>độ tan khác nhau</b> trong pha động.');
    ui.h3(P, 'Hai pha');
    ui.eq(P, '<b>Pha tĩnh</b>: chất rắn có diện tích bề mặt lớn, hấp phụ được các chất (silica gel, aluminium oxide).');
    ui.eq(P, '<b>Pha động</b>: dung môi (hoặc hỗn hợp dung môi) chảy qua pha tĩnh, kéo các chất đi theo.', true);
    ui.h3(P, 'Vì sao các chất tách nhau?');
    ui.p(P, 'Chất nào được pha tĩnh <b>giữ yếu hơn</b> và tan trong pha động tốt hơn thì ra khỏi cột trước. Mỗi chất di chuyển với một tốc độ riêng nên tạo thành các <b>vạch (dải) riêng biệt</b>.');
    ui.note(P, 'Sắc ký cột tách được cả những chất có tính chất rất giống nhau, kể cả với lượng nhỏ – dùng nhiều trong tinh chế hoạt chất từ thiên nhiên.');
    let lastKey = '';
    const gauss = (y, m, s) => Math.exp(-((y - m) * (y - m)) / (2 * s * s));
    return {
      update(dt, time) {
        st.tick(dt); const [a0, a1, a2, a3, a4] = [0, 1, 2, 3, 4].map(st.P);
        const bh = lerp(0.12, 1, smooth(seg(a0, 0, 0.85))) * (y1 - y0), topY = y0 + bh;
        bed.scale.y = bh; bed.position.y = y0 + bh / 2;
        sand.visible = a0 > 0.9; sand.position.y = topY + 0.07;
        solv.set(topY + 0.14, Math.min(9.25, topY + 0.6 + 0.9 * smooth(seg(a0, 0.2, 1))));
        const e = a2 + 0.35 * a3 + 1.95 * a4, amp = smooth(seg(a1, 0.35, 0.9));
        const m1 = 0.04 + 0.86 * e, m2 = 0.04 + 0.34 * e, s1 = 0.028 + 0.025 * Math.min(e, 1.5), s2 = 0.028 + 0.016 * Math.min(e, 3);
        const key = e.toFixed(3) + amp.toFixed(2);
        if (key !== lastKey) {
          lastKey = key; const img = cx.createImageData(8, 512);
          for (let r = 0; r < 512; r++) {
            const y = r / 511; let c = [246, 246, 240];
            const g1 = amp * gauss(y, m1, s1) * 0.95, g2 = amp * gauss(y, m2, s2) * 0.95;
            c = c.map((v, k) => lerp(lerp(v, YEL[k], Math.min(1, g1)), GRN[k], Math.min(1, g2)));
            for (let x = 0; x < 8; x++) { const o = (r * 8 + x) * 4; img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = 255; }
          }
          cx.putImageData(img, 0, 0); tex.needsUpdate = true;
        }
        // pipet nạp mẫu
        const pin = smooth(seg(a1, 0, 0.3)) * (1 - smooth(seg(a1, 0.8, 1)));
        pip.visible = a1 > 0 && a1 < 1; pip.position.set(0.2, 7.9 + (1 - pin) * 5, 0); pl.scale.y = Math.max(0.01, 1 - seg(a1, 0.3, 0.8));
        // khóa, giọt
        const open = a2 > 0 && a4 < 1; sc.open(open ? 1 : 0);
        const ey = amp * gauss(1, m1, s1), eg = amp * gauss(1, m2, s2);
        const dc = new T.Color(0xdfeaff).lerp(new T.Color(0xf2b705), Math.min(1, ey * 1.5)).lerp(new T.Color(0x1f8a4c), Math.min(1, eg * 1.5));
        drops.mat.color.copy(dc);
        const sw = smooth(seg(a4, 0, 0.18)); fA.position.x = 3.1 * sw; fB.position.x = -3.1 * (1 - sw);
        const vA = 0.25 * a2 + 0.75 * a3, vB = seg(a4, 0.18, 1);
        drops.put(0, 2.3, 0.1 + (a4 > 0.18 ? vB : vA), 0, time, open && st.playing || (open && a4 > 0 && a4 < 1), 1.5);
        lA.set(0.04, 0.04 + vA * 0.95); setLiq(lA.mesh.material, mix(0xdfeaff, 0xf2b705, smooth(seg(a3, 0.2, 0.75))), lerp(0.35, 0.8, a3));
        lB.set(0.04, 0.04 + vB * 0.95); setLiq(lB.mesh.material, mix(0xdfeaff, 0x1f8a4c, smooth(seg(a4, 0.5, 0.92))), lerp(0.35, 0.8, seg(a4, 0.5, 0.92)));
        lbY.on = amp > 0.9 && e > 0.25 && m1 < 1; lbG.on = amp > 0.9 && e > 0.25 && m2 < 1; lbS.on = a0 > 0.5;
        lbY.anchor.set(0.75, y1 - m1 * (y1 - y0), 0.3); lbG.anchor.set(-0.75, y1 - m2 * (y1 - y0), 0.3);
        if (a4 >= 1) { lbY.on = lbG.on = true; lbY.el.textContent = 'Bình 1: chất A'; lbG.el.textContent = 'Bình 2: chất B'; lbY.anchor.set(3.1, 2.4, 0); lbG.anchor.set(0, 2.4, 0); }
        else { lbY.el.textContent = 'Chất A – hấp phụ yếu, đi nhanh'; lbG.el.textContent = 'Chất B – hấp phụ mạnh, đi chậm'; }
      },
    };
  },
});

/* =====================================================================
   4. KẾT TINH
   ===================================================================== */
Lab.register({
  id: 'ket-tinh', subject: 'hoa', group: GROUP, icon: '💎', title: 'Kết tinh', desc: 'Hòa tan nóng, lọc nóng, làm lạnh, lọc tinh thể',
  build(ctx) {
    const root = ctx.root, P = ctx.panel;
    const X0 = -6.6, X1 = -1.9, X2 = 1.7, X3 = 5.6;
    const lamp = alcoholLamp(); lamp.position.set(X0, 0, 0); root.add(lamp); const tp = tripod(3.0, 1.5); tp.position.set(X0, 0, 0); root.add(tp);
    const bk = Lab.beaker(1.3, 2.6); bk.position.set(X0, 3.13, 0); root.add(bk);
    const hot = new Lab.PourVessel(bk, root, 0xe6f0ff, { full: 1.7, op: 0.45 });
    const cryMat = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, transparent: true, opacity: 0.92, clearcoat: 1 });
    const raw = new Cloud(new T.BoxGeometry(0.17, 0.17, 0.17), cryMat, 60, () => ({ p: inDisc(1.05, 0.12, 0.6), r: rot3(), k: Math.random() })); bk.add(raw.m);
    const dirtMat = Lab.mat.matte(0x3b2a1e, 1), dgeo = new T.IcosahedronGeometry(0.075, 0);
    const dirt = new Cloud(dgeo, dirtMat, 16, () => ({ p: inDisc(1.0, 0.1, 0.3), r: rot3(), k: Math.random() })); bk.add(dirt.m);
    const bub = new Cloud(new T.SphereGeometry(0.06, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }), 14, () => ({ p: inDisc(1.0, 0, 0), r: [0, 0, 0], k: Math.random() })); bk.add(bub.m);
    const s1 = Lab.filterStation(root, X1, 0, { flask: false }), s2 = Lab.filterStation(root, X3, 0);
    const dirt2 = new Cloud(dgeo, dirtMat, 16, () => ({ p: s1.paperPoint(rnd(0.12, 0.7), rnd(0, 6.283), 0.04), r: rot3(), k: Math.random() })); s1.g.add(dirt2.m);
    const fl = Lab.erlenmeyer(1.5, 3.6); fl.position.set(X1, 0, 0); root.add(fl);
    const F = new Lab.PourVessel(fl, root, 0xe9c15a, { full: 1.5, op: 0.5 });
    const ngeo = new T.BoxGeometry(0.09, 0.5, 0.09);
    const cry = new Cloud(ngeo, cryMat, 46, () => ({ p: inDisc(1.15, 0.1, 0.42), r: [rnd(0.9, 2.2), rnd(0, 6.3), rnd(-0.5, 0.5)], k: Math.random() })); fl.add(cry.m);
    const cry2 = new Cloud(ngeo, cryMat, 46, () => ({ p: s2.paperPoint(rnd(0.1, 0.78), rnd(0, 6.283), 0.07), r: rot3(), k: Math.random() })); s2.g.add(cry2.m);
    // chậu nước đá
    const dish = Lab.vessel([[0, 0], [2.2, 0], [2.35, 0.12], [2.35, 1.3], [2.42, 1.4]]); dish.position.set(X2, 0, 0); root.add(dish);
    const ice = new T.Group(); dish.add(ice);
    const iw = new T.Mesh(Lab.lathe([[1.6, 0.05], [2.24, 0.05], [2.24, 0.9], [1.6, 0.9]], 40), Lab.mat.liquid(0xbfe0ff, 0.4)); iw.renderOrder = 2; ice.add(iw);
    const im = new T.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.7, roughness: 0.25 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + rnd(-0.1, 0.1); const c = Lab.box(0.42, 0.42, 0.42, im, Math.cos(a) * 1.92, rnd(0.55, 0.95), Math.sin(a) * 1.92, 0.08); c.rotation.set(rnd(0, 3), rnd(0, 3), rnd(0, 3)); ice.add(c); }
    // mặt kính đồng hồ
    const wg = Lab.vessel([[0, 0.02], [0.9, 0.1], [1.35, 0.3]], { op: 0.2 }); wg.position.set(X2 + 1.2, 0, 3.6); root.add(wg);
    const cry3 = new Cloud(ngeo, cryMat, 46, () => ({ p: inDisc(0.8, 0.1, 0.22), r: [rnd(1.2, 1.9), rnd(0, 6.3), rnd(-0.3, 0.3)], k: Math.random() })); wg.add(cry3.m);
    const lbT = ctx.label('', V(X0, 6.3, 0), 'red');
    const lbD = ctx.label('Tạp chất không tan', V(X1, 6.6, 0)), lbM = ctx.label('Nước cái (giữ tạp chất tan)', V(X3, 2.3, 0), 'blue');
    const lbC = ctx.label('Tinh thể tinh khiết', V(X2 + 1.2, 0.7, 3.6), 'red'), lbI = ctx.label('Làm lạnh bằng nước đá', V(X2, 1.7, 2.3));
    ctx.view([0, 10.5, 29], [-0.3, 3.4, 0], { max: 80 });
    const steps = [
      { short: 'Hòa tan nóng', title: 'Hòa tan chất rắn trong dung môi nóng', dur: 8, desc: 'Đun nóng và khuấy để hòa tan chất rắn (lẫn tạp chất) trong <b>lượng dung môi tối thiểu</b>, tạo dung dịch <b>bão hòa ở nhiệt độ cao</b>. Tạp chất không tan vẫn lơ lửng.' },
      { short: 'Lọc nóng', title: 'Lọc nóng loại tạp chất không tan', dur: 9, desc: 'Lọc nhanh khi dung dịch còn nóng (để chất chưa kịp kết tinh). <b>Tạp chất không tan</b> nằm lại trên giấy lọc.' },
      { short: 'Làm lạnh', title: 'Để nguội – chất kết tinh', dur: 9, desc: 'Khi nhiệt độ giảm, <b>độ tan giảm</b> ⇒ chất tan tách ra dưới dạng tinh thể. Làm lạnh từ từ cho tinh thể to, sạch; sau đó ngâm trong nước đá để kết tinh hoàn toàn.' },
      { short: 'Lọc tinh thể', title: 'Lọc lấy tinh thể', dur: 9, desc: 'Lọc tách tinh thể khỏi <b>nước cái</b>. Tạp chất tan (lượng nhỏ, chưa bão hòa) vẫn nằm lại trong nước cái. Tráng tinh thể bằng ít dung môi lạnh.' },
      { short: 'Làm khô', title: 'Làm khô, thu chất tinh khiết', dur: 5, desc: 'Chuyển tinh thể ra mặt kính đồng hồ, làm khô. Có thể <b>kết tinh lại</b> nhiều lần để chất tinh khiết hơn.' },
    ];
    const st = Lab.stepper(ctx, steps);
    ui.title(P, 'Kết tinh', 'Hóa 11 · Phương pháp tách biệt và tinh chế hợp chất hữu cơ');
    ui.p(P, 'Dùng để tách và tinh chế <b>chất rắn</b>, dựa vào <b>độ tan khác nhau</b> của các chất và <b>sự thay đổi độ tan theo nhiệt độ</b>.');
    ui.h3(P, 'Nguyên tắc');
    ui.eq(P, 'Chất cần tinh chế: tan nhiều khi <b>nóng</b>, tan ít khi <b>lạnh</b> ⇒ kết tinh khi làm nguội.');
    ui.eq(P, 'Tạp chất không tan ⇒ loại khi <b>lọc nóng</b>.<br>Tạp chất tan (ít) ⇒ ở lại trong <b>nước cái</b>.', true);
    const kv = ui.kv(P, [['Nhiệt độ dung dịch', 't'], ['Trạng thái', 's']]);
    ui.h3(P, 'Chọn dung môi kết tinh');
    ui.note(P, '• Không phản ứng với chất cần tinh chế.<br>• Hòa tan tốt chất khi nóng, kém khi lạnh.<br>• Dễ bay hơi để làm khô tinh thể.');
    ui.h3(P, 'Ứng dụng'); ui.p(P, 'Sản xuất đường từ nước mía, tinh chế benzoic acid, muối ăn từ nước biển, tinh chế dược chất…');
    const amber = new T.Color(0xe9c15a), clear = new T.Color(0xe6f0ff);
    return {
      update(dt, time) {
        st.tick(dt); const [a0, a1, a2, a3, a4] = [0, 1, 2, 3, 4].map(st.P);
        const dis = smooth(seg(a0, 0.25, 0.92)), q1 = seg(a1, 0.3, 0.8), q3 = seg(a3, 0.3, 0.8);
        lamp.flame(a0 > 0.02 && a1 < 0.05, time);
        hot.color(clear.clone().lerp(amber, dis)); hot.liq.material.opacity = hot.cap.material.opacity = lerp(0.42, 0.55, dis);
        if (a1 > 0) hot.pour(a1, s1.L, { dropTo: s1.inY, home: V(X0, 3.13, 0) }); else { bk.position.set(X0, 3.13, 0); bk.rotation.z = 0; hot.rest(1); }
        raw.draw((i, it) => 1 - smooth(seg(dis, it.k * 0.6, it.k * 0.6 + 0.4)));
        dirt.draw((i, it, d) => { if (a0 > 0.2 && a1 === 0) d.position.y += 0.5 + 0.5 * Math.sin(time * 1.3 + i * 2) * (0.5 + it.k); return it.k < q1 ? 0 : 1; });
        const boil = a0 > 0.35 && a1 < 0.2;
        bub.draw((i, it, d) => { const f = (time * (0.5 + it.k) + it.k * 5) % 1; d.position.y = 0.1 + f * 1.5; return boil ? 0.6 + it.k : 0; });
        dirt2.draw((i, it) => it.k < q1 ? 1 : 0);
        // lọc nóng
        const f1 = smooth(seg(a1, 0.36, 1));
        s1.set(clamp((q1 - f1) * 1.7, 0, 0.9), amber, f1 > 0.002 && f1 < 0.999, time, 0.1 + f1 * 1.4); s1.funLiq.mesh.material.opacity = 0.5;
        // bình tam giác: hứng → làm lạnh → rót
        const sl = smooth(seg(a2, 0, 0.22)), home = V(lerp(X1, X2, sl), Math.sin(sl * Math.PI) * 1.9 + (sl >= 1 ? 0.03 : 0), 0);
        const g = smooth(seg(a2, 0.32, 1));
        F.color(amber.clone().lerp(new T.Color(0xf1dca0), g));
        if (a3 > 0) F.pour(a3, s2.L, { dropTo: s2.inY, home }); else { fl.position.copy(home); fl.rotation.z = 0; F.rest(f1); }
        cry.draw((i, it) => { const s = smooth(seg(g, it.k * 0.5, it.k * 0.5 + 0.5)); return it.k < q3 ? 0 : s; });
        // lọc tinh thể
        const f3 = smooth(seg(a3, 0.36, 1));
        s2.set(clamp((q3 - f3) * 1.7, 0, 0.9), 0xf1dca0, f3 > 0.002 && f3 < 0.999, time, 0.1 + f3 * 1.4); s2.funLiq.mesh.material.opacity = 0.5;
        s2.flaskLiq.set(0.04, 0.04 + f3 * 1.4).color(0xf1dca0); s2.flaskLiq.mesh.material.opacity = 0.5;
        const dry = smooth(a4);
        cry2.draw((i, it) => it.k < q3 ? (it.k < dry ? 0 : 1) : 0); cry3.draw((i, it) => it.k < dry ? 1 : 0);
        // nhiệt độ + nhãn
        let temp = 25 + 65 * smooth(seg(a0, 0.05, 0.7)); temp -= 8 * a1; temp -= (temp - 4) * smooth(seg(a2, 0.1, 0.95));
        kv.t.textContent = temp.toFixed(0) + ' °C';
        kv.s.textContent = a4 > 0 ? 'Tinh thể khô, tinh khiết' : a3 > 0 ? 'Đang lọc lấy tinh thể' : g > 0.02 ? 'Đang kết tinh' : a1 > 0 ? 'Dung dịch bão hòa nóng' : dis > 0.95 ? 'Đã tan hết (còn tạp chất không tan)' : a0 > 0 ? 'Đang hòa tan' : 'Chất rắn lẫn tạp chất';
        lbT.el.textContent = `Dung dịch: ${temp.toFixed(0)} °C`; lbT.on = a0 > 0 && a1 === 0;
        lbD.on = q1 > 0.6; lbM.on = f3 > 0.4; lbC.on = dry > 0.6; lbI.on = a2 > 0.25 && a3 === 0;
      },
    };
  },
});
})();
