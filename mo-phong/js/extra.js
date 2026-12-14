/* Toán – khối hình không gian; KHTN – mô hình nguyên tử */
(function () {
'use strict';
const T = THREE, { V, lerp } = Lab.u, ui = Lab.ui;

/* ---------------- TOÁN: hình khối ---------------- */
const SOLIDS = {
  cube: { n: 'Hình hộp đáy vuông', geo: (a, h) => new T.BoxGeometry(a, h, a), hasH: true, la: 'Cạnh đáy a',
    V: (a, h) => a * a * h, S: (a, h) => 2 * a * a + 4 * a * h, fV: 'V = a² · h', fS: 'S<sub>tp</sub> = 2a² + 4ah' },
  prism: { n: 'Lăng trụ tam giác đều', geo: (a, h) => new T.CylinderGeometry(a / Math.sqrt(3), a / Math.sqrt(3), h, 3), hasH: true, la: 'Cạnh đáy a',
    V: (a, h) => Math.sqrt(3) / 4 * a * a * h, S: (a, h) => Math.sqrt(3) / 2 * a * a + 3 * a * h, fV: 'V = S<sub>đáy</sub> · h = (a²√3 / 4) · h', fS: 'S<sub>tp</sub> = a²√3 / 2 + 3ah' },
  pyramid: { n: 'Hình chóp tứ giác đều', geo: (a, h) => { const g = new T.ConeGeometry(a / Math.SQRT2, h, 4); g.rotateY(Math.PI / 4); return g; }, hasH: true, la: 'Cạnh đáy a',
    V: (a, h) => a * a * h / 3, S: (a, h) => a * a + 2 * a * Math.hypot(h, a / 2), fV: 'V = ⅓ · a² · h', fS: 'S<sub>tp</sub> = a² + 2a·d &nbsp;(d: trung đoạn)' },
  tetra: { n: 'Tứ diện đều', geo: a => new T.ConeGeometry(a / Math.sqrt(3), a * Math.sqrt(2 / 3), 3), hasH: false, la: 'Cạnh a', hOf: a => a * Math.sqrt(2 / 3),
    V: a => a * a * a * Math.SQRT2 / 12, S: a => Math.sqrt(3) * a * a, fV: 'V = a³√2 / 12', fS: 'S<sub>tp</sub> = a²√3' },
  cyl: { n: 'Hình trụ', geo: (a, h) => new T.CylinderGeometry(a, a, h, 72), hasH: true, la: 'Bán kính đáy r', round: true,
    V: (a, h) => Math.PI * a * a * h, S: (a, h) => 2 * Math.PI * a * (a + h), fV: 'V = πr²h', fS: 'S<sub>tp</sub> = 2πr(r + h)' },
  cone: { n: 'Hình nón', geo: (a, h) => new T.ConeGeometry(a, h, 72), hasH: true, la: 'Bán kính đáy r', round: true,
    V: (a, h) => Math.PI * a * a * h / 3, S: (a, h) => Math.PI * a * (a + Math.hypot(a, h)), fV: 'V = ⅓ πr²h', fS: 'S<sub>tp</sub> = πr(r + l) &nbsp;(l: đường sinh)' },
  sphere: { n: 'Hình cầu', geo: a => new T.SphereGeometry(a, 64, 40), hasH: false, la: 'Bán kính R', hOf: a => 2 * a, round: true,
    V: a => 4 / 3 * Math.PI * a ** 3, S: a => 4 * Math.PI * a * a, fV: 'V = 4⁄3 πR³', fS: 'S = 4πR²' },
};
Lab.register({
  id: 'hinh-khoi', subject: 'toan', group: 'Toán 11 · Hình học không gian', icon: '🧊', title: 'Khối đa diện và khối tròn xoay', desc: 'Thể tích, diện tích – thay đổi kích thước',
  build(ctx) {
    const root = ctx.root, P = ctx.panel; let kind = 'pyramid', a = 3, hgt = 4, spin = true;
    const g = new T.Group(); root.add(g);
    const mat = new T.MeshPhysicalMaterial({ color: 0x4b6fd6, transparent: true, opacity: 0.45, roughness: 0.15, side: T.DoubleSide, depthWrite: false, clearcoat: 1 });
    const lbH = ctx.label('', V(), 'red'), lbA = ctx.label('', V(), 'blue');
    ctx.view([9, 8, 14], [0, 2.4, 0], { max: 50 });
    ui.title(P, 'Khối đa diện và khối tròn xoay', 'Toán · Hình học không gian');
    ui.select(P, 'Chọn hình', Object.keys(SOLIDS).map(k => [k, SOLIDS[k].n]), kind, v => { kind = v; make(); });
    const sa = ui.slider(P, 'a', 1, 5, 0.1, a, v => { a = v; make(); }, v => v.toFixed(1));
    const sh = ui.slider(P, 'Chiều cao h', 1, 8, 0.1, hgt, v => { hgt = v; make(); }, v => v.toFixed(1));
    ui.h3(P, 'Công thức'); const eV = ui.eq(P, ''), eS = ui.eq(P, '', true);
    const kv = ui.kv(P, [['Thể tích V', 'v'], ['Diện tích toàn phần', 's']]);
    ui.toggle(P, 'Tự xoay', spin, v => spin = v);
    ui.note(P, 'Kéo thanh trượt để thấy thể tích thay đổi thế nào khi tăng cạnh đáy (tỉ lệ với <b>bình phương</b>) so với khi tăng chiều cao (tỉ lệ <b>bậc nhất</b>).');
    function make() {
      Lab.clearGroup(g); const s = SOLIDS[kind], H = s.hasH ? hgt : s.hOf(a);
      const geo = s.geo(a, H), m = new T.Mesh(geo, mat.clone()); m.renderOrder = 2; m.castShadow = true;
      const ed = new T.LineSegments(new T.EdgesGeometry(geo, 25), new T.LineBasicMaterial({ color: 0xffffff }));
      g.add(m, ed); g.position.y = H / 2 + 0.02;
      const dash = new T.LineDashedMaterial({ color: 0xff6b6b, dashSize: 0.18, gapSize: 0.12 });
      const line = pts => { const l = new T.Line(new T.BufferGeometry().setFromPoints(pts), dash); l.computeLineDistances(); g.add(l); };
      line([V(0, -H / 2, 0), V(0, H / 2, 0)]);
      const rr = s.round ? a : kind === 'cube' ? a / 2 : kind === 'pyramid' ? a / 2 : a / Math.sqrt(3);
      line([V(0, kind === 'sphere' ? 0 : -H / 2, 0), V(rr, kind === 'sphere' ? 0 : -H / 2, 0)]);
      sa.parentNode.querySelector('span').innerHTML = s.la; sh.parentNode.style.display = s.hasH ? '' : 'none';
      eV.innerHTML = '<b>Thể tích</b>: ' + s.fV; eS.innerHTML = '<b>Diện tích</b>: ' + s.fS;
      kv.v.textContent = s.V(a, H).toFixed(2) + ' (đvtt)'; kv.s.textContent = s.S(a, H).toFixed(2) + ' (đvdt)';
      lbH.el.textContent = `h = ${H.toFixed(2)}`; lbH.anchor.set(0, H * 0.62, 0);
      lbA.el.textContent = `${s.round ? (kind === 'sphere' ? 'R' : 'r') : 'a'} = ${a.toFixed(1)}`; lbA.anchor.set(0, 0.05, a * 0.75);
    }
    make();
    return { update(dt) { if (spin) g.rotation.y += dt * 0.3; } };
  },
});

/* ---------------- KHTN: mô hình nguyên tử ---------------- */
const ELS = 'H,Hydrogen,1|He,Helium,4|Li,Lithium,7|Be,Beryllium,9|B,Boron,11|C,Carbon,12|N,Nitrogen,14|O,Oxygen,16|F,Fluorine,19|Ne,Neon,20|Na,Sodium,23|Mg,Magnesium,24|Al,Aluminium,27|Si,Silicon,28|P,Phosphorus,31|S,Sulfur,32|Cl,Chlorine,35|Ar,Argon,40|K,Potassium,39|Ca,Calcium,40'.split('|').map(s => s.split(','));
Lab.register({
  id: 'nguyen-tu', subject: 'khtn', group: 'KHTN 7 · Nguyên tử', icon: '⚛️', title: 'Mô hình nguyên tử', desc: 'Hạt nhân, lớp electron của 20 nguyên tố đầu',
  build(ctx) {
    const root = ctx.root, P = ctx.panel; let Z = 11, speed = 1; const g = new T.Group(); root.add(g); let els = [];
    const lt = new T.PointLight(0xffffff, 80); lt.position.set(5, 8, 10); root.add(lt);
    ctx.view([0, 7, 17], [0, 0, 0], { bench: false, max: 50 });
    ui.title(P, 'Mô hình nguyên tử', 'KHTN 7 · Nguyên tử – Sơ lược bảng tuần hoàn');
    ui.p(P, 'Theo mô hình Rutherford – Bohr: nguyên tử gồm <b>hạt nhân</b> mang điện dương (proton, neutron) và các <b>electron</b> chuyển động quanh hạt nhân theo từng <b>lớp</b>.');
    ui.slider(P, 'Số hiệu nguyên tử Z', 1, 20, 1, Z, v => { Z = v; make(); });
    const kv = ui.kv(P, [['Nguyên tố', 'n'], ['Số proton (p)', 'p'], ['Số neutron (n)', 'ne'], ['Số electron (e)', 'e'], ['Electron các lớp', 'sh'], ['Chu kì', 'ck'], ['Nhóm', 'nh']]);
    P.append(Lab.h('div', { class: 'legend', html: '<span><i style="background:#d9303d"></i>Proton (+)</span><span><i style="background:#8d99b8"></i>Neutron</span><span><i style="background:#3f8fe0"></i>Electron (−)</span>' }));
    ui.slider(P, 'Tốc độ electron', 0, 3, 0.5, speed, v => speed = v, v => v + '×');
    ui.note(P, 'Lớp thứ nhất chứa tối đa <b>2</b> electron, lớp thứ hai tối đa <b>8</b> electron. <b>Số lớp electron = số thứ tự chu kì</b>; số electron lớp ngoài cùng = số thứ tự nhóm A.');
    function make() {
      Lab.clearGroup(g); els = []; const [sym, name, Am] = ELS[Z - 1], N = Am - Z;
      const shells = []; let left = Z; for (const cap of [2, 8, 8, 2]) { if (left <= 0) break; shells.push(Math.min(cap, left)); left -= cap; }
      const pm = new T.MeshPhysicalMaterial({ color: 0xd9303d, roughness: 0.35, clearcoat: 0.5 }), nm = new T.MeshPhysicalMaterial({ color: 0x8d99b8, roughness: 0.35, clearcoat: 0.5 }), sg = new T.SphereGeometry(0.2, 20, 16);
      const tot = Z + N, R = 0.2 * Math.cbrt(tot) * 1.05;
      for (let i = 0; i < tot; i++) { // phân bố đều trong hình cầu (xoắn Fibonacci)
        const f = (i + 0.5) / tot, rad = R * Math.cbrt(f), ph = Math.acos(1 - 2 * ((i * 0.618) % 1)), th = i * 2.399;
        const m = new T.Mesh(sg, nm);
        m.position.set(rad * Math.sin(ph) * Math.cos(th), rad * Math.cos(ph), rad * Math.sin(ph) * Math.sin(th)); g.add(m);
      }
      // gán đúng số proton
      const nuc = g.children.slice(); nuc.forEach((m, i) => m.material = nm); const step = tot / Z; for (let k = 0; k < Z; k++) nuc[Math.min(tot - 1, Math.floor(k * step))].material = pm;
      const em = new T.MeshPhysicalMaterial({ color: 0x3f8fe0, emissive: 0x1b4fa0, roughness: 0.3 }), eg = new T.SphereGeometry(0.17, 16, 12);
      shells.forEach((n, s) => {
        const r = 1.7 + s * 1.25, ring = new T.Mesh(new T.TorusGeometry(r, 0.018, 8, 120), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 }));
        ring.rotation.x = Math.PI / 2; g.add(ring);
        for (let i = 0; i < n; i++) { const m = new T.Mesh(eg, em); g.add(m); els.push({ m, r, a: i / n * 6.283 + s * 0.5, w: 0.9 / (s + 1) }); }
      });
      const sp = Lab.textSprite(sym, { size: 0.9 }); sp.material.depthTest = false; sp.position.y = R + 0.75; g.add(sp);
      g.rotation.x = 0.35;
      kv.n.textContent = `${sym} – ${name}`; kv.p.textContent = Z; kv.ne.textContent = N; kv.e.textContent = Z; kv.sh.textContent = shells.join(' – ');
      kv.ck.textContent = shells.length; const o = shells[shells.length - 1]; kv.nh.textContent = Z === 2 ? 'VIIIA' : ['IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA'][o - 1];
    }
    make();
    return { update(dt) { els.forEach(e => { e.a += dt * e.w * speed; e.m.position.set(Math.cos(e.a) * e.r, 0, Math.sin(e.a) * e.r); }); } };
  },
});
})();
