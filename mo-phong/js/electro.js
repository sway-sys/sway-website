/* Hóa 12 – Pin Galvani, điện phân nóng chảy Al2O3, điện phân dung dịch */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp, smooth, seg, mix } = Lab.u, ui = Lab.ui, h = Lab.h;
const GROUP = 'Hóa 12 · Pin điện và điện phân';
const rnd = (a, b) => a + Math.random() * (b - a);
const SUP = n => n === 1 ? '⁺' : n === 2 ? '²⁺' : '³⁺';
const supH = n => `<sup>${n > 1 ? n : ''}+</sup>`;
const F = 96485;
const cylPt = (cx, cz, r, y0, y1) => { const a = rnd(0, 6.283), q = r * Math.sqrt(Math.random()); return V(cx + Math.cos(a) * q, rnd(y0, y1), cz + Math.sin(a) * q); };

/* đám ion chuyển động */
class Swarm {
  constructor(root) { this.g = new T.Group(); root.add(this.g); this.ps = []; }
  add(label, color, n, from, to, { size = 0.42, dur = 4, keep = false, noDepth = false } = {}) {
    for (let i = 0; i < n; i++) {
      const sp = Lab.ionSprite(label, color, size); if (noDepth) sp.material.depthTest = false; this.g.add(sp);
      const p = { sp, from, to, keep, dur: dur * rnd(0.7, 1.3), t: Math.random(), ph: rnd(0, 6.3) }; p.a = from(); p.b = to(); this.ps.push(p);
    }
  }
  update(dt, time, run) {
    for (const p of this.ps) {
      if (run) { p.t += dt / p.dur; if (p.t >= 1) { p.t = 0; p.a = p.from(p.b); p.b = p.to(); } }
      p.sp.position.lerpVectors(p.a, p.b, smooth(p.t)); p.sp.position.y += Math.sin(time * 2 + p.ph) * 0.04;
      p.sp.material.opacity = p.keep ? 1 : Math.min(1, p.t * 6, (1 - p.t) * 6);
    }
  }
}
/* electron chạy dọc đường cong */
function electrons(root, n, pathFn) {
  const g = new T.Group(); root.add(g);
  for (let i = 0; i < n; i++) { const s = Lab.ionSprite('e⁻', '#e8a400', 0.36); s.material.depthTest = false; s.renderOrder = 9; g.add(s); }
  let u = 0;
  g.tick = (dt, speed) => { u = (u + dt * speed) % 1; g.children.forEach((s, i) => s.position.copy(pathFn((u + i / n) % 1))); };
  return g;
}
function lcd(w, hh) {
  const c = document.createElement('canvas'); c.width = 384; c.height = Math.round(384 * hh / w); const x = c.getContext('2d');
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace;
  const m = new T.Mesh(new T.PlaneGeometry(w, hh), new T.MeshBasicMaterial({ map: tex })); let last = null;
  m.show = (a, b) => {
    if (a + '|' + b === last) return; last = a + '|' + b;
    x.fillStyle = '#0c1a14'; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = '#7dffb0'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `700 ${b ? c.height * 0.42 : c.height * 0.62}px Consolas,"Cascadia Mono",monospace`;
    x.fillText(a, c.width / 2, b ? c.height * 0.33 : c.height * 0.54);
    if (b) { x.font = `600 ${c.height * 0.26}px Consolas,monospace`; x.fillStyle = '#ffd36b'; x.fillText(b, c.width / 2, c.height * 0.76); }
    tex.needsUpdate = true;
  };
  return m;
}
const wire = (pts, color) => Lab.tube(pts, 0.065, Lab.mat.matte(color, 0.55), 80);
function clip(color) { const g = new T.Group(); g.add(Lab.box(0.5, 0.42, 0.34, Lab.mat.matte(color, 0.5), 0, 0, 0, 0.06), Lab.box(0.34, 0.3, 0.4, Lab.mat.metal(0xc9ced6, 0.3), 0, -0.3, 0, 0.03)); return g; }

/* =====================================================================
   PIN GALVANI
   ===================================================================== */
const METALS = {
  Mg: { name: 'Magnesium', E: -2.356, n: 2, c: 0xdfe3e8, salt: 'MgSO₄', an: 'SO₄²⁻', sol: 0xcfe0f5, op: 0.2, ic: '#8a93a8' },
  Zn: { name: 'Zinc (kẽm)', E: -0.763, n: 2, c: 0xa9b3c1, salt: 'ZnSO₄', an: 'SO₄²⁻', sol: 0xcfe0f5, op: 0.2, ic: '#6d7c96' },
  Fe: { name: 'Iron (sắt)', E: -0.440, n: 2, c: 0x6c717a, salt: 'FeSO₄', an: 'SO₄²⁻', sol: 0xbfe3b4, op: 0.5, ic: '#5d9a4c' },
  Ni: { name: 'Nickel', E: -0.257, n: 2, c: 0xbcb9a6, salt: 'NiSO₄', an: 'SO₄²⁻', sol: 0x4fba76, op: 0.6, ic: '#2c9a58' },
  Sn: { name: 'Tin (thiếc)', E: -0.138, n: 2, c: 0xd2d5d8, salt: 'SnSO₄', an: 'SO₄²⁻', sol: 0xcfe0f5, op: 0.2, ic: '#8f9aa5' },
  Pb: { name: 'Lead (chì)', E: -0.126, n: 2, c: 0x7b8490, salt: 'Pb(NO₃)₂', an: 'NO₃⁻', sol: 0xcfe0f5, op: 0.2, ic: '#59626e' },
  Cu: { name: 'Copper (đồng)', E: 0.340, n: 2, c: 0xc9713a, salt: 'CuSO₄', an: 'SO₄²⁻', sol: 0x1f6fd8, op: 0.78, ic: '#2f7fe0' },
  Ag: { name: 'Silver (bạc)', E: 0.799, n: 1, c: 0xeceef2, salt: 'AgNO₃', an: 'NO₃⁻', sol: 0xcfe0f5, op: 0.2, ic: '#9aa3b2' },
};
Lab.register({
  id: 'pin-galvani', subject: 'hoa', group: GROUP, icon: '🔋', title: 'Pin Galvani', desc: 'Pin điện hóa, cầu muối, dòng electron',
  build(ctx) {
    const root = ctx.root, P = ctx.panel;
    let left = 'Zn', right = 'Cu', run = true, bridgeOn = true, showIons = true, speed = 1, prog = 0, bridgeK = 1;
    const dyn = new T.Group(); root.add(dyn);
    const XB = 3.0, LV = 2.7; let S = null;
    // phần cố định: vôn kế
    const vm = new T.Group(); vm.position.set(0, 1.42, -3.6); vm.rotation.x = -0.22; root.add(vm);
    vm.add(Lab.box(3.2, 2.3, 0.75, Lab.mat.matte(0xc8202f, 0.45), 0, 0, 0, 0.18), Lab.box(2.6, 1.15, 0.1, Lab.mat.matte(0x1b2336, 0.4), 0, 0.3, 0.36, 0.05));
    const scr = lcd(2.3, 0.9); scr.position.set(0, 0.3, 0.42); vm.add(scr);
    const knob = Lab.cyl(0.3, 0.2, Lab.mat.matte(0x1b2336, 0.5), 0, -0.68, 0.42); knob.rotation.x = Math.PI / 2; vm.add(knob);
    const tR = Lab.cyl(0.13, 0.3, Lab.mat.matte(0xe23b3b, 0.4), 1.05, 1.25, 0), tB = Lab.cyl(0.13, 0.3, Lab.mat.matte(0x15181f, 0.4), -1.05, 1.25, 0); vm.add(tR, tB);
    ctx.view([0, 8.5, 21], [0, 2.9, -0.4], { max: 60 });

    function rebuild() {
      Lab.clearGroup(dyn); ctx.clearLabels(); prog = 0;
      const L = METALS[left], R = METALS[right], same = left === right, leftAnode = L.E <= R.E;
      const A = leftAnode ? L : R, C = leftAnode ? R : L, aSym = leftAnode ? left : right, cSym = leftAnode ? right : left;
      const xa = leftAnode ? -XB : XB, xc = -xa;
      S = { A, C, aSym, cSym, xa, xc, same, E: C.E - A.E };
      [[-XB, L, left], [XB, R, right]].forEach(([x, M, sym]) => {
        const bk = Lab.beaker(1.9, 3.7); bk.position.x = x; dyn.add(bk);
        const lq = new Lab.Liquid(bk.profile, M.sol, M.op); lq.set(0.05, LV); bk.add(lq.mesh);
        const pl = Lab.box(0.95, 3.9, 0.16, Lab.mat.metal(M.c, 0.38), x, 2.55, 0, 0.04); dyn.add(pl);
        const isA = x === xa;
        S[isA ? 'aLiq' : 'cLiq'] = lq; S[isA ? 'aPl' : 'cPl'] = pl;
        const cl = clip(isA ? 0x15181f : 0xe23b3b); cl.position.set(x, 4.75, 0); dyn.add(cl);
        ctx.label(same ? `Điện cực ${sym}` : isA ? `Anode (−): ${sym} bị oxi hóa` : `Cathode (+): ${sym}${SUP(M.n)} bị khử`, V(x, 5.3, 0), isA ? 'blue' : 'red');
        ctx.label(`dd ${M.salt} 1 M`, V(x * 1.45, 0.9, 1.6));
      });
      // lớp kim loại bám trên cathode
      S.dep = Lab.box(1, 1, 1, new T.MeshStandardMaterial({ color: S.C.c, metalness: 0.75, roughness: 0.7 }), xc, (0.6 + LV) / 2, 0, 0.02); dyn.add(S.dep);
      // cầu muối
      const br = new T.Group(); dyn.add(br); S.bridge = br;
      const bp = [[-1.75, 1.1], [-1.75, 3.9], [-1.4, 4.8], [0, 5.05], [1.4, 4.8], [1.75, 3.9], [1.75, 1.1]].map(p => V(p[0], p[1], 0.75));
      const gl = Lab.tube(bp, 0.27, Lab.mat.glass(0.2)); gl.renderOrder = 6; gl.castShadow = false; br.add(gl);
      br.add(Lab.tube(bp, 0.2, new T.MeshStandardMaterial({ color: 0xf6f1e2, roughness: 0.9, transparent: true, opacity: 0.92 })));
      br.add(Lab.mesh(new T.SphereGeometry(0.24, 16, 12), Lab.mat.matte(0xffffff, 1), -1.75, 1.08, 0.75), Lab.mesh(new T.SphereGeometry(0.24, 16, 12), Lab.mat.matte(0xffffff, 1), 1.75, 1.08, 0.75));
      S.bcurve = gl.curve;
      S.lbBridge = ctx.label('Cầu muối KNO₃', V(0, 5.5, 0.75));
      ctx.label('Vôn kế', V(0, 3.4, -3.9));
      // dây dẫn
      const term = s => vm.localToWorld(V(s * 1.05, 1.4, 0));
      vm.updateMatrixWorld();
      const mk = (x, s, col) => { const w = wire([V(x, 4.95, 0), V(x, 5.9, -0.4), V(x * 0.85, 5.6, -2.0), V(s * 1.5, 4.2, -3.3), term(s)], col); dyn.add(w); return w.curve; };
      const sA = xa < 0 ? -1 : 1; tB.position.x = sA * 1.05; tR.position.x = -sA * 1.05;
      const cA = mk(xa, sA, 0x15181f), cC = mk(xc, -sA, 0xd32f2f);
      S.el = electrons(dyn, 12, u => u < 0.5 ? cA.getPoint(u * 2) : cC.getPoint(1 - (u - 0.5) * 2));
      // ion
      const sw = S.sw = new Swarm(dyn);
      const surf = x => () => V(x + rnd(-0.5, 0.5), rnd(0.8, LV - 0.25), rnd(0, 1) < 0.5 ? 0.14 : -0.14), bulk = x => () => cylPt(x, 0, 1.5, 0.4, LV - 0.3);
      if (!same) {
        sw.add(aSym + SUP(A.n), A.ic, 7, surf(xa), bulk(xa), { dur: 4.5 });
        sw.add(cSym + SUP(C.n), C.ic, 7, bulk(xc), surf(xc), { dur: 4.5 });
      }
      const wand = x => [p => p || bulk(x)(), bulk(x)];
      sw.add(A.an, '#b8962e', 3, ...wand(xa), { keep: true, dur: 6 }); sw.add(C.an, '#b8962e', 3, ...wand(xc), { keep: true, dur: 6 });
      S.bi = new T.Group(); dyn.add(S.bi);
      for (let i = 0; i < 6; i++) { const s = Lab.ionSprite(i < 3 ? 'NO₃⁻' : 'K⁺', i < 3 ? '#7a4fc9' : '#e0683a', 0.4); s.material.depthTest = false; s.renderOrder = 9; S.bi.add(s); }
      paintInfo();
    }
    /* bảng thông tin */
    ui.title(P, 'Pin Galvani', 'Hóa 12 · Thế điện cực và nguồn điện hóa học');
    ui.p(P, 'Hai điện cực kim loại nhúng trong dung dịch muối của chúng, nối với nhau bằng <b>dây dẫn</b> và <b>cầu muối</b>. Phản ứng oxi hóa – khử xảy ra ở hai nơi tách biệt nên electron phải chạy qua dây dẫn ⇒ sinh ra <b>dòng điện</b>.');
    const opts = Object.keys(METALS).map(k => [k, `${k} – ${METALS[k].name} (E° = ${METALS[k].E > 0 ? '+' : ''}${METALS[k].E.toFixed(3)} V)`]);
    ui.select(P, 'Điện cực bên trái', opts, left, v => { left = v; rebuild(); });
    ui.select(P, 'Điện cực bên phải', opts, right, v => { right = v; rebuild(); });
    const info = h('div'); P.append(info);
    ui.h3(P, 'Điều khiển');
    const r = ui.row(P);
    const bRun = ui.btn(r, '⏸ Tạm dừng', () => { run = !run; bRun.innerHTML = run ? '⏸ Tạm dừng' : '▶ Chạy'; }, 'red');
    ui.btn(r, '↺ Làm lại', () => rebuild());
    ui.toggle(P, 'Lắp cầu muối', bridgeOn, v => { bridgeOn = v; if (!v) Lab.toast('Tháo cầu muối ⇒ mạch hở, pin ngừng hoạt động.'); });
    ui.toggle(P, 'Hiện ion và electron', showIons, v => showIons = v);
    ui.slider(P, 'Tốc độ mô phỏng', 0.5, 4, 0.5, speed, v => speed = v, v => v + '×');
    ui.h3(P, 'Vai trò của cầu muối');
    ui.p(P, 'Ở anode dung dịch dư ion dương, ở cathode dư ion âm. Ion <b>NO₃⁻</b> di chuyển sang phía anode, ion <b>K⁺</b> sang phía cathode để <b>trung hòa điện</b> và khép kín mạch.');
    ui.note(P, 'Quy ước: <b>anode</b> là nơi xảy ra sự <b>oxi hóa</b>, <b>cathode</b> là nơi xảy ra sự <b>khử</b>. Trong pin điện: anode là cực âm (−), cathode là cực dương (+).');
    function paintInfo() {
      info.innerHTML = '';
      const { A, C, aSym, cSym, same, E } = S;
      if (same) { ui.note(info, 'Hai điện cực giống nhau ⇒ không có chênh lệch thế điện cực, <b>pin không hoạt động</b>. Hãy chọn hai kim loại khác nhau.'); return; }
      const g = (a, b) => b ? g(b, a % b) : a, l = A.n * C.n / g(A.n, C.n), ka = l / A.n, kc = l / C.n, k = n => n > 1 ? n : '';
      ui.h3(info, 'Phản ứng ở điện cực');
      ui.eq(info, `<b>Anode (−)</b>: ${aSym} → ${aSym}${supH(A.n)} + ${k(A.n)}e &nbsp;<i>(sự oxi hóa)</i>`);
      ui.eq(info, `<b>Cathode (+)</b>: ${cSym}${supH(C.n)} + ${k(C.n)}e → ${cSym} &nbsp;<i>(sự khử)</i>`, true);
      ui.eq(info, `<b>Pin</b>: ${k(ka)}${aSym} + ${k(kc)}${cSym}${supH(C.n)} → ${k(ka)}${aSym}${supH(A.n)} + ${k(kc)}${cSym}`);
      ui.h3(info, 'Sức điện động chuẩn');
      ui.eq(info, `E°<sub>pin</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> = (${C.E.toFixed(3)}) − (${A.E.toFixed(3)}) = <b>${E.toFixed(3)} V</b>`, true);
      ui.p(info, `Electron đi từ <b>${aSym}</b> qua dây dẫn sang <b>${cSym}</b>. Thanh ${aSym} mòn dần; ${cSym} sinh ra bám lên cathode.`);
    }
    rebuild();
    const tmp = V();
    return {
      update(dt, time) {
        const s = S; if (!s) return;
        bridgeK = clamp(bridgeK + (bridgeOn ? 1 : -1) * dt * 1.6); const bk = smooth(bridgeK);
        s.bridge.position.y = (1 - bk) * 3.2; s.lbBridge.anchor.y = 5.5 + (1 - bk) * 3.2;
        const active = run && !s.same && bridgeK >= 1;
        if (active) prog = Math.min(1, prog + dt * speed / 70);
        scr.show((s.same || bridgeK < 1 ? 0 : s.E).toFixed(2) + ' V');
        s.el.visible = showIons && !s.same; s.sw.g.visible = showIons; s.bi.visible = showIons && bridgeK > 0.5;
        s.el.tick(active ? dt : 0, 0.09 * speed); s.sw.update(dt * speed, time, active);
        // ion trong cầu muối
        const dirA = s.xa < 0 ? -1 : 1;
        s.bi.children.forEach((sp, i) => {
          const no3 = i < 3, f = ((active ? time * 0.11 * speed : 0.3) + i / 3) % 1, dir = no3 ? dirA : -dirA;
          sp.position.copy(s.bcurve.getPoint(clamp(0.5 + dir * f * 0.5, 0, 1))); sp.position.y += s.bridge.position.y; sp.material.opacity = Math.min(1, f * 6, (1 - f) * 6);
        });
        // điện cực mòn / bám
        if (!s.same) {
          s.aPl.scale.set(1 - 0.42 * prog, 1, 1 - 0.5 * prog);
          const d = 0.015 + 0.13 * prog; s.dep.scale.set(0.95 + 2 * d, LV - 0.6, 0.16 + 2 * d);
          const clr = new T.Color(0xe4eeff);
          s.cLiq.mesh.material.color.copy(new T.Color(s.C.sol).lerp(clr, 0.6 * prog)); s.cLiq.mesh.material.opacity = lerp(s.C.op, 0.25, 0.6 * prog);
          s.aLiq.mesh.material.opacity = lerp(s.A.op, Math.min(0.75, s.A.op + 0.15), prog);
        } else s.dep.scale.setScalar(0.001);
      },
    };
  },
});

/* =====================================================================
   ĐIỆN PHÂN NÓNG CHẢY Al2O3 (Hall – Héroult)
   ===================================================================== */
Lab.register({
  id: 'dien-phan-al2o3', subject: 'hoa', group: GROUP, icon: '🏭', title: 'Điện phân nóng chảy Al₂O₃', desc: 'Bể điện phân sản xuất nhôm (mặt cắt)',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, D = 5;
    let on = true, showIons = true, I = 150, hours = 0, hAl = 0.4, hAn = 2.4, tapping = false, ladle = 0, tapped = 0;
    const ext = (pts, mat, depth = D) => {
      const sh = new T.Shape(); pts.forEach((p, i) => i ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1]));
      const m = Lab.shadow(new T.Mesh(new T.ExtrudeGeometry(sh, { depth, bevelEnabled: false }), mat)); m.position.z = -depth; return m;
    };
    const U = (xo, yb, yt, xi, yi) => [[-xo, yb], [xo, yb], [xo, yt], [xi, yt], [xi, yi], [-xi, yi], [-xi, yt], [-xo, yt]];
    const steel = Lab.mat.metal(0x7d8796, 0.55), brick = Lab.mat.matte(0xb98d62, 0.95), carbon = Lab.mat.matte(0x24272d, 0.9);
    root.add(ext(U(6.2, 0.3, 4.3, 6.0, 0.5), steel), ext(U(6.0, 0.5, 4.3, 5.4, 1.1), brick), ext(U(5.4, 1.1, 4.0, 4.9, 1.8), carbon));
    root.add(Lab.box(12.4, 4, 0.25, steel, 0, 2.3, -D - 0.12, 0.05));
    for (const x of [-4.5, 0, 4.5]) root.add(Lab.box(0.7, 0.3, D + 0.6, Lab.mat.metal(0x4b5361, 0.6), x, 0.15, -D / 2, 0.04));
    const barM = Lab.mat.metal(0x9aa3ae, 0.4);
    for (const z of [-0.7, -1.9, -3.1, -4.3]) root.add(Lab.box(13.6, 0.3, 0.36, barM, 0, 1.45, z, 0.03));
    for (const s of [-1, 1]) root.add(Lab.box(0.34, 0.44, D + 0.3, barM, s * 6.9, 1.45, -D / 2, 0.04));
    // nhôm lỏng + chất điện li nóng chảy
    const al = new T.Mesh(new T.BoxGeometry(9.8, 1, D), new T.MeshStandardMaterial({ color: 0xe3e7ee, metalness: 1, roughness: 0.16, emissive: 0x3a2410 })); root.add(al);
    const bath = new T.Mesh(new T.BoxGeometry(9.8, 1, D), new T.MeshStandardMaterial({ color: 0xff7a1a, emissive: 0xff5a00, emissiveIntensity: 1.25, transparent: true, opacity: 0.82, roughness: 0.4, depthWrite: false }));
    bath.renderOrder = 2; root.add(bath);
    const glow = new T.PointLight(0xff7a2a, 40, 14); glow.position.set(0, 3.2, 1.5); root.add(glow);
    // anode
    const AX = [-3.45, -1.15, 1.15, 3.45], anodes = AX.map(x => { const a = Lab.box(1.9, 1, D - 0.4, carbon, x, 0, -D / 2 + 0.2, 0.03); root.add(a); return a; });
    const rods = AX.map(x => { const r = Lab.box(0.3, 1, 0.3, barM, x, 0, -2.3, 0.03); root.add(r); return r; });
    root.add(Lab.box(10.6, 0.5, 0.65, Lab.mat.metal(0xb6bdc7, 0.35), 0, 6.9, -2.3, 0.06));
    const crustM = Lab.mat.matte(0xcfc9ba, 1);
    [[-4.65, 0.5], [-2.3, 0.4], [2.3, 0.4], [4.65, 0.5]].forEach(c => root.add(Lab.box(c[1], 0.32, D, crustM, c[0], 3.6, -D / 2, 0.05)));
    // phễu nạp alumina
    const hop = new T.Mesh(Lab.lathe([[0.16, -3.6], [0.16, 0], [0.9, 1.1], [0.9, 1.8]], 28), Lab.mat.metal(0x8e97a5, 0.5)); hop.material.side = T.DoubleSide; hop.position.set(0, 7.75, -0.9); root.add(Lab.shadow(hop));
    const pow = new T.Group(); root.add(pow); const pwm = Lab.mat.matte(0xffffff, 1), pwg = new T.SphereGeometry(0.06, 8, 6);
    for (let i = 0; i < 10; i++) pow.add(new T.Mesh(pwg, pwm));
    // nguồn điện + cáp
    const src = new T.Group(); src.position.set(10.3, 0, -2.3); root.add(src);
    src.add(Lab.box(2.4, 3.2, 2.2, Lab.mat.matte(0x2f4a94, 0.5), 0, 1.6, 0, 0.12), Lab.cyl(0.2, 0.3, Lab.mat.matte(0xe23b3b, 0.4), 0, 3.35, 0), Lab.cyl(0.2, 0.3, Lab.mat.matte(0x15181f, 0.4), -1.25, 1.1, 0));
    src.children[2].rotation.z = Math.PI / 2;
    const scr = lcd(1.8, 0.9); scr.position.set(0, 2.1, 1.11); src.add(scr);
    const cP = Lab.tube([V(5.3, 6.9, -2.3), V(7.6, 6.9, -2.3), V(9.8, 6.2, -2.3), V(10.3, 4.6, -2.3), V(10.3, 3.45, -2.3)], 0.14, Lab.mat.matte(0xd32f2f, 0.5)); root.add(cP);
    const cN = Lab.tube([V(9.0, 1.1, -2.3), V(8.2, 1.15, -2.3), V(7.5, 1.4, -2.3), V(7.05, 1.45, -2.3)], 0.14, Lab.mat.matte(0x15181f, 0.5)); root.add(cN);
    // thùng chứa nhôm + ống xi phông
    const pot = new T.Mesh(Lab.lathe([[0, 0], [1.2, 0], [1.4, 0.2], [1.5, 2.0], [1.62, 2.05]], 32), Lab.mat.metal(0x5c6470, 0.6)); pot.material.side = T.DoubleSide; pot.position.set(-9.3, 0, -1.2); root.add(Lab.shadow(pot));
    const potAl = Lab.cyl(1.36, 1, al.material, -9.3, 0, -1.2, 32); potAl.castShadow = false; root.add(potAl);
    root.add(Lab.tube([V(-4.4, 2.0, -1.2), V(-4.7, 3.6, -1.2), V(-5.6, 4.9, -1.2), V(-7.6, 5.0, -1.2), V(-9.1, 4.2, -1.2), V(-9.3, 2.2, -1.2)], 0.13, Lab.mat.metal(0x8a929e, 0.45)));
    // bọt khí, ion, electron
    const bubs = []; const bm = new T.MeshStandardMaterial({ color: 0xe8ecf2, transparent: true, opacity: 0.75, roughness: 0.3 }), bg = new T.SphereGeometry(1, 12, 10);
    for (let i = 0; i < 30; i++) { const m = new T.Mesh(bg, bm); m.renderOrder = 4; root.add(m); bubs.push({ m, t: Math.random(), a: Math.floor(rnd(0, 4)), off: rnd(-0.85, 0.85), side: rnd(0, 1) < 0.5 ? -1 : 1, r: rnd(0.06, 0.12), sp: rnd(0.25, 0.45) }); }
    const sw = new Swarm(root); const st = { alTop: 2.2, anBot: 2.65, bathTop: 3.45 };
    sw.add('Al³⁺', '#7c8cab', 9, () => V(rnd(-4.5, 4.5), rnd(st.alTop + 0.25, st.anBot + 0.5), 0.25), () => V(rnd(-4.5, 4.5), st.alTop + 0.05, 0.25), { size: 0.5, dur: 3.5, noDepth: true });
    sw.add('O²⁻', '#d9303d', 9, () => V(rnd(-4.5, 4.5), rnd(st.alTop + 0.15, st.anBot), 0.25), () => { const x = AX[Math.floor(rnd(0, 4))] + rnd(-0.8, 0.8); return V(x, st.anBot - 0.02, 0.25); }, { size: 0.5, dur: 3.5, noDepth: true });
    const e1 = electrons(root, 8, u => u < 0.55 ? V(lerp(-4, 5.3, u / 0.55), 7.35, -2.3) : cP.curve.getPoint((u - 0.55) / 0.45).add(V(0.35, 0.2, 0)));
    const e2 = electrons(root, 6, u => u < 0.4 ? cN.curve.getPoint(u / 0.4).add(V(0, 0.4, 0)) : V(lerp(6.9, -3.5, (u - 0.4) / 0.6), 1.45, 0.3));
    // nhãn
    const lbAn = ctx.label('Anode than chì (+)', V(-3.45, 5.3, 0), 'red'); ctx.label('Cathode than chì (−) lót đáy bể', V(2.6, 1.45, 0.1), 'blue');
    const lbAl = ctx.label('Nhôm lỏng (nặng hơn – lắng xuống đáy)', V(-2.4, 2, 0.1)), lbB = ctx.label('Al₂O₃ tan trong cryolite Na₃AlF₆ nóng chảy ≈ 950 °C', V(1.6, 3.0, 0.1));
    ctx.label('Thanh dẫn điện anode', V(-4.6, 7.2, -2.3)); ctx.label('Phễu nạp Al₂O₃', V(0, 9.7, -0.9)); ctx.label('Vỏ thép + gạch chịu lửa', V(6.1, 4.4, 0));
    const lbG = ctx.label('Khí CO₂, CO thoát ra', V(1.15, 4.4, 0.1)); ctx.label('Nguồn điện một chiều', V(10.3, 4.1, -2.3)); ctx.label('Thùng hút nhôm lỏng', V(-9.3, 2.6, -1.2));
    ctx.view([1, 10, 30], [0.3, 3.4, -1.5], { max: 90, min: 8 });
    /* bảng */
    ui.title(P, 'Điện phân nóng chảy Al₂O₃', 'Hóa 12 · Điện phân – sản xuất nhôm (phương pháp Hall–Héroult)');
    ui.p(P, 'Nhôm được sản xuất bằng cách điện phân <b>Al₂O₃ nóng chảy</b> (tinh chế từ quặng bauxite) hòa tan trong <b>cryolite Na₃AlF₆</b>, với hai điện cực bằng than chì.');
    ui.h3(P, 'Phản ứng ở điện cực');
    ui.eq(P, '<b>Cathode (−)</b>: Al<sup>3+</sup> + 3e → Al &nbsp;<i>(sự khử)</i>', false);
    ui.eq(P, '<b>Anode (+)</b>: 2O<sup>2−</sup> → O<sub>2</sub> + 4e &nbsp;<i>(sự oxi hóa)</i>', true);
    ui.eq(P, '<b>Tổng quát</b>: 2Al<sub>2</sub>O<sub>3</sub> <span style="white-space:nowrap">—(đpnc, cryolite)→</span> 4Al + 3O<sub>2</sub>');
    ui.eq(P, 'O<sub>2</sub> sinh ra đốt cháy anode: C + O<sub>2</sub> → CO<sub>2</sub>; 2C + O<sub>2</sub> → 2CO ⇒ phải <b>thay anode định kì</b>.', true);
    ui.h3(P, 'Điều khiển');
    const r = ui.row(P);
    const bOn = ui.btn(r, '⏻ Ngắt điện', () => { on = !on; bOn.innerHTML = on ? '⏻ Ngắt điện' : '⏻ Đóng điện'; }, 'red');
    ui.btn(r, '🪣 Tháo nhôm lỏng', () => { if (hAl > 0.45) tapping = true; else Lab.toast('Lớp nhôm lỏng còn mỏng – chờ thêm.'); }, 'pri');
    ui.slider(P, 'Cường độ dòng điện', 50, 300, 10, I, v => I = v, v => v + ' kA');
    ui.toggle(P, 'Hiện ion và electron', showIons, v => showIons = v);
    const kv = ui.kv(P, [['Thời gian điện phân', 't'], ['Nhôm thu được (lí thuyết)', 'm'], ['Anode C bị đốt cháy', 'c'], ['Nhôm đã tháo ra', 'tap']]);
    ui.eq(P, 'm<sub>Al</sub> = (27 · I · t) / (3 · 96 485)');
    ui.h3(P, 'Vai trò của cryolite');
    ui.note(P, '• Hạ nhiệt độ nóng chảy của hỗn hợp từ <b>2050 °C</b> xuống khoảng <b>900–950 °C</b> ⇒ tiết kiệm năng lượng.<br>• Tăng độ dẫn điện của chất điện li nóng chảy.<br>• Tạo lớp xỉ nhẹ hơn nhôm, nổi lên trên, <b>bảo vệ nhôm lỏng</b> không bị oxi hóa bởi không khí.');
    return {
      update(dt, time) {
        const k = on ? I / 150 : 0;
        if (on) { hours += dt * 0.5; hAl = Math.min(1.0, hAl + dt * 0.006 * k); hAn -= dt * 0.012 * k; }
        if (hAn < 1.15) { hAn = 2.4; Lab.toast('Anode đã cháy mòn – thay khối anode mới.', true); }
        if (tapping) { const d = Math.min(dt * 0.12, hAl - 0.3); hAl -= d; ladle = Math.min(1.8, ladle + d * 1.6); tapped += d; if (hAl <= 0.301) { tapping = false; Lab.toast('Đã hút nhôm lỏng ra thùng chứa.', true); } }
        if (!tapping && ladle > 1.75) ladle = 0.25;
        st.alTop = 1.8 + hAl; st.anBot = st.alTop + 0.45;
        al.scale.y = hAl; al.position.set(0, 1.8 + hAl / 2, -D / 2);
        bath.scale.y = st.bathTop - st.alTop; bath.position.set(0, (st.bathTop + st.alTop) / 2, -D / 2 + 0.005);
        anodes.forEach(a => { a.scale.y = hAn; a.position.y = st.anBot + hAn / 2; });
        rods.forEach(rd => { const y0 = st.anBot + hAn; rd.scale.y = 6.7 - y0; rd.position.y = (6.7 + y0) / 2; });
        potAl.scale.y = Math.max(0.02, ladle); potAl.position.y = 0.05 + ladle / 2; potAl.visible = ladle > 0.03;
        bath.material.emissiveIntensity = on ? 1.2 + Math.sin(time * 2.3) * 0.08 : 0.85; glow.intensity = on ? 40 : 22;
        // bọt CO2
        for (const b of bubs) {
          b.t += dt * b.sp * (on ? k : 0); if (b.t >= 1) { b.t = 0; b.a = Math.floor(rnd(0, 4)); b.off = rnd(-0.85, 0.85); b.side = b.off < 0 ? -1 : 1; }
          const ax = AX[b.a], edge = ax + b.side * 1.08; let x, y;
          if (b.t < 0.4) { x = lerp(ax + b.off, edge, b.t / 0.4); y = st.anBot - 0.1; } else { x = edge + Math.sin(b.t * 30) * 0.05; y = lerp(st.anBot - 0.1, 4.6, (b.t - 0.4) / 0.6); }
          b.m.position.set(x, y, 0.08); b.m.scale.setScalar(on ? b.r * (0.6 + b.t) * Math.min(1, b.t * 8, (1 - b.t) * 5) : 0.0001);
        }
        pow.children.forEach((m, i) => { const f = (time * 0.7 + i / 10) % 1; m.position.set(Math.sin(i * 7) * 0.08, lerp(4.15, st.bathTop, f * f), -0.9 + Math.cos(i * 5) * 0.08); m.visible = on; });
        sw.g.visible = showIons; e1.visible = e2.visible = showIons; sw.update(dt * k, time, on); e1.tick(on ? dt : 0, 0.07 * k); e2.tick(on ? dt : 0, 0.07 * k);
        const mAl = 0.335768 * I * hours * (on || hours ? 1 : 0);
        this.m = (this.m || 0) + (on ? 0.335768 * I * dt * 0.5 : 0);
        kv.t.textContent = hours.toFixed(1) + ' giờ'; kv.m.textContent = this.m.toFixed(0) + ' kg'; kv.c.textContent = '≈ ' + (this.m * 0.333).toFixed(0) + ' kg'; kv.tap.textContent = (tapped / 0.7 * 100).toFixed(0) + ' % mẻ';
        scr.show(I + ' kA', on ? '≈ 4,5 V' : 'OFF');
        lbAl.anchor.y = st.alTop - hAl / 2 + 0.05; lbB.anchor.y = (st.alTop + st.bathTop) / 2 + 0.3; lbAn.anchor.y = st.anBot + hAn + 0.1; lbG.on = on;
      },
    };
  },
});

/* =====================================================================
   ĐIỆN PHÂN DUNG DỊCH
   ===================================================================== */
const SOL = {
  cuso4: { name: 'CuSO₄ (điện cực trơ – than chì)', cat: ['Cu²⁺', '#2f7fe0', true], an: ['SO₄²⁻', '#b8962e', false], metal: ['Cu', 0xb5562b, 32], gasA: ['O₂', 4, 0xffffff], hA: 'H⁺',
    c0: 0x1f6fd8, o0: 0.78, c1: 0xd6e6f8, o1: 0.36,
    eqC: 'Cu<sup>2+</sup> + 2e → Cu', eqA: '2H<sub>2</sub>O → O<sub>2</sub> + 4H<sup>+</sup> + 4e', eq: '2CuSO<sub>4</sub> + 2H<sub>2</sub>O → 2Cu + O<sub>2</sub>↑ + 2H<sub>2</sub>SO<sub>4</sub>',
    note: 'Ở cathode: Cu²⁺ dễ bị khử hơn H₂O. Ở anode: SO₄²⁻ không bị oxi hóa, H₂O bị oxi hóa. Dung dịch <b>nhạt màu xanh</b> dần và có môi trường acid.' },
  cucl2: { name: 'CuCl₂ (điện cực trơ)', cat: ['Cu²⁺', '#2f7fe0', true], an: ['Cl⁻', '#3fa650', true], metal: ['Cu', 0xb5562b, 32], gasA: ['Cl₂', 2, 0xcfe24a],
    c0: 0x149a8e, o0: 0.78, c1: 0xdcebf5, o1: 0.34,
    eqC: 'Cu<sup>2+</sup> + 2e → Cu', eqA: '2Cl<sup>−</sup> → Cl<sub>2</sub> + 2e', eq: 'CuCl<sub>2</sub> → Cu + Cl<sub>2</sub>↑',
    note: 'Cả hai ion của muối đều bị điện phân: Cu bám ở cathode, khí Cl₂ màu vàng lục thoát ra ở anode.' },
  nacl: { name: 'NaCl bão hòa (có màng ngăn)', cat: ['Na⁺', '#8b6fd6', false], an: ['Cl⁻', '#3fa650', true], gasC: ['H₂', 2, 0xffffff], gasA: ['Cl₂', 2, 0xcfe24a], hC: 'OH⁻', membrane: true,
    c0: 0xcfe0f5, o0: 0.2, c1: 0xcfe0f5, o1: 0.2,
    eqC: '2H<sub>2</sub>O + 2e → H<sub>2</sub> + 2OH<sup>−</sup>', eqA: '2Cl<sup>−</sup> → Cl<sub>2</sub> + 2e', eq: '2NaCl + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub>↑ + Cl<sub>2</sub>↑',
    note: 'Na⁺ không bị khử trong dung dịch, H₂O bị khử thay. <b>Màng ngăn</b> không cho Cl₂ tiếp xúc với NaOH. Đây là phương pháp sản xuất NaOH, Cl₂ trong công nghiệp (không có màng ngăn sẽ thu được nước Javel).' },
  agno3: { name: 'AgNO₃ (điện cực trơ)', cat: ['Ag⁺', '#8f99aa', true], an: ['NO₃⁻', '#7a4fc9', false], metal: ['Ag', 0xe4e7ec, 108], gasA: ['O₂', 4, 0xffffff], hA: 'H⁺',
    c0: 0xcfe0f5, o0: 0.2, c1: 0xcfe0f5, o1: 0.2,
    eqC: 'Ag<sup>+</sup> + e → Ag', eqA: '2H<sub>2</sub>O → O<sub>2</sub> + 4H<sup>+</sup> + 4e', eq: '4AgNO<sub>3</sub> + 2H<sub>2</sub>O → 4Ag + O<sub>2</sub>↑ + 4HNO<sub>3</sub>',
    note: 'Bạc bám lên cathode; ở anode H₂O bị oxi hóa giải phóng O₂.' },
  na2so4: { name: 'Na₂SO₄ (điện phân nước)', cat: ['Na⁺', '#8b6fd6', false], an: ['SO₄²⁻', '#b8962e', false], gasC: ['H₂', 2, 0xffffff], gasA: ['O₂', 4, 0xffffff], hC: 'OH⁻', hA: 'H⁺',
    c0: 0xcfe0f5, o0: 0.2, c1: 0xcfe0f5, o1: 0.2,
    eqC: '2H<sub>2</sub>O + 2e → H<sub>2</sub> + 2OH<sup>−</sup>', eqA: '2H<sub>2</sub>O → O<sub>2</sub> + 4H<sup>+</sup> + 4e', eq: '2H<sub>2</sub>O → 2H<sub>2</sub>↑ + O<sub>2</sub>↑',
    note: 'Cả Na⁺ và SO₄²⁻ đều không bị điện phân ⇒ thực chất là <b>điện phân nước</b>; Na₂SO₄ chỉ làm tăng độ dẫn điện. Thể tích H₂ gấp đôi O₂.' },
  cucu: { name: 'CuSO₄ với anode bằng đồng (tinh luyện, mạ)', cat: ['Cu²⁺', '#2f7fe0', true], an: ['SO₄²⁻', '#b8962e', false], metal: ['Cu', 0xb5562b, 32], anodeCu: true,
    c0: 0x1f6fd8, o0: 0.78, c1: 0x1f6fd8, o1: 0.78,
    eqC: 'Cu<sup>2+</sup> + 2e → Cu', eqA: 'Cu → Cu<sup>2+</sup> + 2e &nbsp;(anode tan)', eq: 'Cu (anode) → Cu (cathode)',
    note: 'Anode bằng đồng bị oxi hóa và <b>tan dần</b>, đồng tinh khiết bám lên cathode; nồng độ Cu²⁺ (màu dung dịch) không đổi. Ứng dụng: <b>tinh luyện đồng</b>, <b>mạ điện</b>.' },
};
Lab.register({
  id: 'dien-phan-dung-dich', subject: 'hoa', group: GROUP, icon: '⚡', title: 'Điện phân dung dịch', desc: 'Chọn dung dịch, quan sát sản phẩm ở điện cực',
  build(ctx) {
    const root = ctx.root, P = ctx.panel;
    let id = 'cuso4', on = true, showIons = true, I = 2, pp = false, tsec = 0, S = null;
    const R = 2.6, LV = 3.1, XE = 1.35;
    const bk = Lab.beaker(R, 4.2); root.add(bk);
    const liq = new Lab.Liquid(bk.profile, 0xffffff); liq.set(0.05, LV); bk.add(liq.mesh);
    root.add(Lab.box(6.2, 0.26, 0.8, Lab.mat.matte(0x1b2336, 0.6), 0, 4.36, 0, 0.06));
    // nguồn điện
    const src = new T.Group(); src.position.set(6.2, 0, -0.8); root.add(src);
    src.add(Lab.box(4.4, 2.4, 1.8, Lab.mat.matte(0x2f4a94, 0.5), 0, 1.2, 0, 0.14), Lab.box(4.0, 2.0, 0.08, Lab.mat.matte(0xe9edf6, 0.6), 0, 1.2, 0.9, 0.04));
    const scr = lcd(1.9, 0.95); scr.position.set(0, 1.55, 0.96); src.add(scr);
    const kn = Lab.cyl(0.26, 0.2, Lab.mat.matte(0x1b2336, 0.5), 0, 0.6, 1.0); kn.rotation.x = Math.PI / 2; src.add(kn);
    const tN = Lab.cyl(0.15, 0.3, Lab.mat.matte(0x15181f, 0.4), -1.45, 0.62, 1.02), tP = Lab.cyl(0.15, 0.3, Lab.mat.matte(0xe23b3b, 0.4), 1.45, 0.62, 1.02); tN.rotation.x = tP.rotation.x = Math.PI / 2; src.add(tN, tP);
    const mkW = (s, col) => { const w = wire([V(s * XE, 5.35, 0), V(s * XE + 0.5, 6.5, -0.1), V(3.9 + s * 0.7, 5.6, 0.2 - s * 0.3), V(6.2 + s * 1.45, 2.6, 0.9), V(6.2 + s * 1.45, 0.62, 0.4)], col); root.add(w); return w.curve; };
    const cN = mkW(-1, 0x15181f), cP = mkW(1, 0xd32f2f);
    const eA = electrons(root, 6, u => cP.getPoint(u)), eC = electrons(root, 6, u => cN.getPoint(1 - u));
    const dyn = new T.Group(); root.add(dyn);
    ctx.view([2.6, 8.5, 23], [2.6, 2.9, -0.3], { max: 60 });

    function rebuild() {
      Lab.clearGroup(dyn); ctx.clearLabels(); tsec = 0; const d = SOL[id]; S = { d };
      const gm = Lab.mat.matte(0x2b2d31, 0.7), cu = Lab.mat.metal(0xc9713a, 0.4);
      S.cath = Lab.cyl(0.18, 4.8, d.anodeCu ? cu : gm, -XE, 3.0, 0); S.anode = Lab.cyl(d.anodeCu ? 0.24 : 0.18, 4.8, d.anodeCu ? cu.clone() : gm, XE, 3.0, 0); dyn.add(S.cath, S.anode);
      const c1 = clip(0x15181f), c2 = clip(0xe23b3b); c1.position.set(-XE, 5.5, 0); c2.position.set(XE, 5.5, 0); dyn.add(c1, c2);
      S.dep = Lab.cyl(1, LV - 0.6, new T.MeshStandardMaterial({ color: d.metal ? d.metal[1] : 0xffffff, metalness: 0.8, roughness: 0.65 }), -XE, (LV + 0.6) / 2, 0); S.dep.visible = !!d.metal; dyn.add(S.dep);
      if (d.membrane) { const m = Lab.box(0.08, LV + 0.5, 2 * R * 0.93, new T.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, roughness: 1 }), 0, (LV + 0.5) / 2 + 0.05, 0, 0.02); m.castShadow = false; m.renderOrder = 3; dyn.add(m); ctx.label('Màng ngăn xốp', V(0, 3.9, 1.6)); }
      S.pink = new T.Mesh(new T.CylinderGeometry(R * 0.93, R * 0.93, LV - 0.15, 32, 1, false, Math.PI, Math.PI), new T.MeshBasicMaterial({ color: 0xff3d9a, transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide }));
      S.pink.position.y = LV / 2 + 0.05; S.pink.renderOrder = 3; dyn.add(S.pink);
      // bọt khí
      const mkB = (x, gas) => {
        if (!gas) return null; const g = new T.Group(); dyn.add(g);
        const mat = new T.MeshStandardMaterial({ color: gas[2], transparent: true, opacity: 0.8, roughness: 0.2 }), geo = new T.SphereGeometry(1, 10, 8), n = gas[1] === 4 ? 12 : 24;
        for (let i = 0; i < n; i++) { const m = new T.Mesh(geo, mat); m.renderOrder = 4; m.userData = { t: Math.random(), a: rnd(0, 6.283), y0: rnd(0.7, 2.2), r: rnd(0.045, 0.085), sp: rnd(0.35, 0.6) }; g.add(m); }
        g.x = x; return g;
      };
      S.bC = mkB(-XE, d.gasC); S.bA = mkB(XE, d.gasA);
      // ion
      const sw = S.sw = new Swarm(dyn);
      const surf = x => () => { const a = rnd(0, 6.283); return V(x + Math.cos(a) * 0.3, rnd(0.8, LV - 0.3), Math.sin(a) * 0.3); };
      const half = s => () => { const p = cylPt(0, 0, R * 0.82, 0.4, LV - 0.3); p.x = s * Math.abs(p.x); return p; }, any = () => cylPt(0, 0, R * 0.82, 0.4, LV - 0.3);
      const keepW = f => [p => p || f(), f];
      if (d.cat[2]) sw.add(d.cat[0], d.cat[1], 8, d.membrane ? half(-1) : any, surf(-XE), { dur: 4 }); else sw.add(d.cat[0], d.cat[1], 6, ...keepW(half(-1)), { keep: true, dur: 5 });
      if (d.an[2]) sw.add(d.an[0], d.an[1], 8, d.membrane ? half(1) : any, surf(XE), { dur: 4 }); else sw.add(d.an[0], d.an[1], 6, ...keepW(half(1)), { keep: true, dur: 5 });
      if (d.hC) sw.add(d.hC, '#e0409a', 4, surf(-XE), half(-1), { dur: 4.5 });
      if (d.hA) sw.add(d.hA, '#e0683a', 4, surf(XE), half(1), { dur: 4.5 });
      if (d.anodeCu) sw.add('Cu²⁺', '#2f7fe0', 5, surf(XE), half(1), { dur: 4.5 });
      const prodC = d.metal ? `${d.metal[0]} bám vào` : `khí ${d.gasC[0]}`, prodA = d.anodeCu ? 'Cu tan ra' : `khí ${d.gasA[0]}`;
      ctx.label(`Cathode (−): ${prodC}`, V(-XE, 5.95, 0), 'blue'); ctx.label(`Anode (+): ${prodA}`, V(XE, 5.95, 0), 'red');
      ctx.label('Nguồn điện một chiều', V(6.2, 2.75, -0.8)); ctx.label(`dd ${d.name.split(' (')[0]}`, V(0, 1.2, R));
      paintInfo();
    }
    ui.title(P, 'Điện phân dung dịch', 'Hóa 12 · Điện phân');
    ui.p(P, 'Dòng điện một chiều đi qua dung dịch chất điện li gây ra phản ứng oxi hóa – khử trên bề mặt điện cực. <b>Cathode (−)</b>: sự khử · <b>Anode (+)</b>: sự oxi hóa.');
    ui.select(P, 'Dung dịch điện phân', Object.keys(SOL).map(k => [k, SOL[k].name]), id, v => { id = v; rebuild(); });
    const info = h('div'); P.append(info);
    ui.h3(P, 'Điều khiển');
    const r = ui.row(P);
    const bOn = ui.btn(r, '⏻ Ngắt điện', () => { on = !on; bOn.innerHTML = on ? '⏻ Ngắt điện' : '⏻ Đóng điện'; }, 'red');
    ui.btn(r, '↺ Làm lại', () => rebuild());
    ui.slider(P, 'Cường độ dòng điện I', 0.5, 5, 0.5, I, v => I = v, v => v.toFixed(1) + ' A');
    ui.toggle(P, 'Hiện ion và electron', showIons, v => showIons = v);
    const ppT = ui.toggle(P, 'Nhỏ phenolphthalein vào dung dịch', pp, v => pp = v);
    const kv = ui.kv(P, [['Thời gian điện phân', 't'], ['Số mol electron trao đổi', 'n'], ['Ở cathode', 'c'], ['Ở anode', 'a']]);
    ui.eq(P, 'n<sub>e</sub> = I · t / F &nbsp;(F = 96 485 C/mol)');
    ui.h3(P, 'Thứ tự điện phân trong dung dịch');
    ui.note(P, '<b>Cathode</b>: ion kim loại đứng sau Al trong dãy điện hóa bị khử trước (ion có tính oxi hóa mạnh hơn bị khử trước); ion kim loại kiềm, kiềm thổ, Al³⁺ không bị khử – H₂O bị khử.<br><b>Anode trơ</b>: Cl⁻, Br⁻, I⁻ bị oxi hóa trước H₂O; SO₄²⁻, NO₃⁻ không bị oxi hóa – H₂O bị oxi hóa.');
    function paintInfo() {
      const d = S.d; info.innerHTML = '';
      ui.h3(info, 'Phản ứng ở điện cực');
      ui.eq(info, `<b>Cathode (−)</b>: ${d.eqC}`); ui.eq(info, `<b>Anode (+)</b>: ${d.eqA}`, true); ui.eq(info, `<b>Phương trình điện phân</b>: ${d.eq}`);
      ui.p(info, d.note);
      ppT.parentNode.style.display = d.hC ? '' : 'none';
    }
    rebuild();
    return {
      update(dt, time) {
        const d = S.d; if (on) tsec += dt * 60;
        const ne = I * tsec / F, prog = Math.min(1, ne / 0.05), rate = on ? I / 2 : 0;
        liq.color(mix(d.c0, d.c1, prog)); liq.mesh.material.opacity = lerp(d.o0, d.o1, prog);
        if (d.metal) { const rr = 0.19 + 0.16 * prog; S.dep.scale.set(rr, 1, rr); }
        if (d.anodeCu) { const k = 1 - 0.55 * prog; S.anode.scale.set(k, 1, k); }
        S.pink.material.opacity = d.hC && pp ? 0.12 + 0.4 * prog : 0;
        for (const g of [S.bC, S.bA]) if (g) g.children.forEach(m => {
          const u = m.userData; u.t += dt * u.sp * rate; if (u.t >= 1) { u.t = 0; u.a = rnd(0, 6.283); u.y0 = rnd(0.7, 2.4); }
          const rad = 0.24 + u.t * 0.12; m.position.set(g.x + Math.cos(u.a) * rad + Math.sin(time * 5 + u.a) * 0.02, lerp(u.y0, LV, u.t), Math.sin(u.a) * rad);
          m.scale.setScalar(on ? u.r * (0.5 + u.t) * Math.min(1, u.t * 10, (1 - u.t) * 8) : 0.0001);
        });
        S.sw.g.visible = showIons; eA.visible = eC.visible = showIons;
        S.sw.update(dt * rate, time, on); eA.tick(on ? dt : 0, 0.12 * rate); eC.tick(on ? dt : 0, 0.12 * rate);
        scr.show(on ? I.toFixed(1) + ' A' : '0.0 A', on ? 'DC  ON' : 'DC  OFF');
        kv.t.textContent = (tsec / 60).toFixed(1) + ' phút'; kv.n.textContent = ne.toFixed(4) + ' mol';
        kv.c.textContent = d.metal ? `m(${d.metal[0]}) = ${(d.metal[2] * ne).toFixed(2)} g` : `V(${d.gasC[0]}) = ${(24.79 * ne / d.gasC[1]).toFixed(3)} L`;
        kv.a.textContent = d.anodeCu ? `Cu tan = ${(32 * ne).toFixed(2)} g` : `V(${d.gasA[0]}) = ${(24.79 * ne / d.gasA[1]).toFixed(3)} L`;
      },
    };
  },
});
})();
