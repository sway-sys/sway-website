/* Hóa 10 – Liên kết hóa học: xen phủ orbital (σ, π), lắp mô hình phân tử, độ âm điện và loại liên kết */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, h = Lab.h;
const GROUP = 'Hóa 10 · Liên kết hóa học';
const big = 'font-size:14px;padding:9px 16px';
/* khung dẫn dắt dùng chung: chips = [[nhãn, fn, class] | '|'], btns = [[nhãn, fn, class]] */
Lab.hudBox = (hud, paint, chips, tt, html, btns, extra) => {
  const row = h('div', { class: 'row', style: 'margin:0' }), cp = h('div', { class: 'chips', style: 'align-items:center' });
  btns.filter(Boolean).forEach(b => row.append(h('button', { class: 'btn ' + (b[2] || ''), style: big, html: b[0], onclick: () => { b[1](); paint(); } })));
  chips.filter(Boolean).forEach(c => cp.append(c === '|' ? h('span', { style: 'margin-left:auto' }) : h('button', { class: c[2] || '', html: c[0], onclick: () => { c[1](); paint(); } })));
  if (!hud._hk) { hud._hk = 1; hud.addEventListener('pointerdown', e => { if (e.target && e.target.type === 'range') hud._drag = e.target; }, true); ['pointerup', 'pointercancel'].forEach(ev => window.addEventListener(ev, () => { hud._drag = null; }, true)); }
  /* đang kéo thanh trượt: chỉ thay chữ và nút, giữ nguyên thanh trượt để không bị đứt thao tác kéo */
  const st = hud.children[1]; if (hud._drag && hud.contains(hud._drag) && hud.children.length === 3 && st.children.length >= 2) { hud.children[0].replaceWith(cp); st.children[0].innerHTML = tt; st.children[1].innerHTML = html; hud.children[2].replaceWith(row); return; }
  hud.classList.add('on'); hud.innerHTML = ''; hud.append(cp, h('div', { class: 'stepinfo' }, h('b', { html: tt }), h('p', { html }), extra || null), row);
};
Lab.details = (P, title, html) => P.append(h('details', { style: 'margin-top:10px' }, h('summary', { style: 'cursor:pointer;font-weight:700;color:#c8202f', html: title }), h('div', { class: 'note', html })));
const UP = V(0, 1, 0), dirQ = d => new T.Quaternion().setFromUnitVectors(UP, V(d[0], d[1], d[2]).normalize());
/* thùy orbital p (hình giọt nước, gốc ở hạt nhân, hướng +y) */
const lobeGeo = (L, W) => { const pts = []; for (let k = 0; k <= 28; k++) { const t = k / 28; pts.push(new T.Vector2(Math.max(1e-4, W * Math.sin(Math.PI * Math.pow(t, 1.3))), t * L)); } return new T.LatheGeometry(pts, 36); };
const cloudMat = (c, op = 0.36) => new T.MeshPhysicalMaterial({ color: c, transparent: true, opacity: op, roughness: 0.35, depthWrite: false, side: T.DoubleSide });

/* =====================================================================
   XEN PHỦ TRỤC (σ) VÀ XEN PHỦ BÊN (π)
   ===================================================================== */
const SIG = 'Xen phủ <b>trục</b>: vùng xen phủ nằm <b>trên trục</b> nối hai hạt nhân → tạo <b>liên kết σ</b> (bền).';
const OV = [
  { n: 's – s', a: 'H', b: 'H', A: [['s', 1.3]], B: [['s', 1.3]], d0: 2.6, d1: 1.8, ov: [{ p: [0, 0, 0], s: [0.4, 0.95, 0.95], k: 0 }], c: SIG + ' Ví dụ: phân tử H₂.' },
  { n: 's – p', a: 'H', b: 'Cl', A: [['s', 1.3]], B: [['p', [1, 0, 0], 2.4, 0.85]], d0: 3.7, d1: 3.0, ov: [{ p: [-0.55, 0, 0], s: [0.35, 0.6, 0.6], k: 0 }], c: SIG + ' Ví dụ: phân tử HCl.' },
  { n: 'p – p (trục)', a: 'Cl', b: 'Cl', A: [['p', [1, 0, 0], 2.4, 0.85]], B: [['p', [1, 0, 0], 2.4, 0.85]], d0: 4.8, d1: 3.9, ov: [{ p: [0, 0, 0], s: [0.45, 0.55, 0.55], k: 0 }], c: SIG + ' Ví dụ: phân tử Cl₂.' },
  { n: 'p – p (bên)', a: 'C', b: 'C', A: [['p', [0, 1, 0], 2.4, 1.05]], B: [['p', [0, 1, 0], 2.4, 1.05]], d0: 2.1, d1: 1.5, ov: [{ p: [0, 1.4, 0], s: [0.3, 0.8, 0.6], k: 1 }, { p: [0, -1.4, 0], s: [0.3, 0.8, 0.6], k: 1 }],
    c: 'Xen phủ <b>bên</b>: hai orbital p song song nhau, vùng xen phủ nằm <b>hai bên</b> trục nối hai hạt nhân → tạo <b>liên kết π</b> (kém bền hơn liên kết σ).' },
  { n: 'σ và π (N₂)', a: 'N', b: 'N', A: [['p', [1, 0, 0], 1.9, 0.6], ['p', [0, 1, 0], 2.2, 1.2], ['p', [0, 0, 1], 2.2, 1.2]], B: [['p', [1, 0, 0], 1.9, 0.6], ['p', [0, 1, 0], 2.2, 1.2], ['p', [0, 0, 1], 2.2, 1.2]], d0: 3.8, d1: 2.2,
    ov: [{ p: [0, 0, 0], s: [0.8, 0.42, 0.42], k: 0 }, { p: [0, 1.3, 0], s: [0.25, 0.7, 0.5], k: 1, d0: 2.4 }, { p: [0, -1.3, 0], s: [0.25, 0.7, 0.5], k: 1, d0: 2.4 }, { p: [0, 0, 1.3], s: [0.25, 0.5, 0.7], k: 1, d0: 2.4 }, { p: [0, 0, -1.3], s: [0.25, 0.5, 0.7], k: 1, d0: 2.4 }],
    c: 'Liên kết ba N≡N gồm <b>1 liên kết σ</b> (p – p xen phủ trục) và <b>2 liên kết π</b> (p – p xen phủ bên). Tổng quát: liên kết đơn = 1σ; liên kết đôi = 1σ + 1π; liên kết ba = 1σ + 2π.' },
];
Lab.register({
  id: 'xen-phu', subject: 'hoa', group: GROUP, icon: '🫧', title: 'Xen phủ orbital: liên kết σ và π', desc: 'Xen phủ trục, xen phủ bên',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud; let ci = 0, tg = 0, t = 0, showC = false;
    const gA = new T.Group(), gB = new T.Group(), oA = new T.Group(), oB = new T.Group(), gO = new T.Group(); root.add(gA, gB, gO);
    const nm = new T.MeshStandardMaterial({ color: 0x2b3350, roughness: 0.4 }), nA = new T.Mesh(new T.SphereGeometry(0.17, 16, 12), nm), nB = nA.clone(); gA.add(nA, oA); gB.add(nB, oB);
    const axis = Lab.cyl(0.02, 15, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 })); axis.rotation.z = Math.PI / 2; axis.castShadow = false; root.add(axis);
    root.add(new T.AmbientLight(0xffffff, 0.5));
    const lbA = ctx.label('', nA), lbB = ctx.label('', nB), lbX = ctx.label('Trục nối hai hạt nhân', V(5.6, 0.35, 0)); lbA.pri = lbB.pri = 2;
    const OC = [0xffd84a, 0x5ff0a0]; let ovs = [];
    function orb(g, list, col, flip) {
      Lab.clearGroup(g);
      for (const o of list) {
        if (o[0] === 's') { g.add(new T.Mesh(new T.SphereGeometry(o[1], 36, 24), cloudMat(col))); continue; }
        const geo = lobeGeo(o[2], o[3]);
        for (const s of [1, -1]) { const m = new T.Mesh(geo, cloudMat(col)); m.quaternion.copy(dirQ(o[1].map(v => v * s * (flip ? -1 : 1)))); g.add(m); }
      }
      g.children.forEach(m => m.renderOrder = 4);
    }
    function build() {
      const c = OV[ci]; orb(oA, c.A, 0x5b8cf5, false); orb(oB, c.B, 0xf0607a, true); Lab.clearGroup(gO);
      ovs = c.ov.map(o => { const m = new T.Mesh(new T.SphereGeometry(1, 24, 16), new T.MeshBasicMaterial({ color: OC[o.k], transparent: true, opacity: 0, depthWrite: false })); m.position.set(...o.p); m.scale.set(...o.s); m.renderOrder = 5; gO.add(m); return { m, o }; });
      lbA.el.textContent = c.a; lbB.el.textContent = c.b; t = tg = 0; showC = false;
    }
    ctx.view([0, 3.2, 17], [0, 0, 0], { bench: false, min: 5, max: 50 });
    ui.title(P, 'Xen phủ orbital: liên kết σ và π', 'Hóa 10 · Liên kết cộng hóa trị');
    ui.p(P, 'Liên kết cộng hóa trị hình thành khi hai orbital nguyên tử (mỗi orbital chứa 1 electron độc thân) <b>xen phủ</b> nhau. Vùng xen phủ là nơi cặp electron dùng chung có mặt nhiều nhất.');
    P.append(h('div', { class: 'legend', html: '<span><i style="background:#5b8cf5"></i>Orbital của nguyên tử thứ nhất</span><span><i style="background:#f0607a"></i>Orbital của nguyên tử thứ hai</span><span><i style="background:#ffd84a"></i>Vùng xen phủ trục</span><span><i style="background:#5ff0a0"></i>Vùng xen phủ bên</span>' }));
    ui.note(P, 'Orbital s có dạng hình cầu; orbital p có dạng hình số 8 nổi, định hướng theo một trục. Xoay mô hình để nhìn vùng xen phủ từ nhiều phía.');
    Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', OV.map(c => `<b>${c.n}:</b> ${c.c}`).join('<br><br>'));
    function paint() {
      const c = OV[ci];
      Lab.hudBox(hud, paint, OV.map((x, k) => [x.n, () => { ci = k; build(); }, k === ci ? 'on' : '']), showC ? 'Kết luận · ' + c.n : 'Xen phủ ' + c.n,
        showC ? c.c : 'Cho hai nguyên tử tiến lại gần nhau để hai orbital xen phủ. <b>Vùng xen phủ nằm ở đâu so với trục nối hai hạt nhân?</b>',
        [tg ? ['↔ Tách hai nguyên tử ra', () => tg = 0] : ['▶ Cho hai nguyên tử tiến lại gần', () => tg = 1, 'pri'], [showC ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => showC = !showC]]);
    }
    build(); paint();
    return {
      hudOnly: true,
      update(dt) {
        t += clamp(tg - t, -dt / 2.6, dt / 2.6); const c = OV[ci], d = lerp(8.5, c.d1, smooth(t)); gA.position.x = -d / 2; gB.position.x = d / 2;
        for (const x of ovs) { const d0 = x.o.d0 || c.d0, k = clamp((d0 - d) / (d0 - c.d1)); x.m.material.opacity = 0.8 * k; x.m.visible = k > 0.01; x.m.scale.set(x.o.s[0] * (0.3 + 0.7 * k), x.o.s[1] * (0.5 + 0.5 * k), x.o.s[2] * (0.5 + 0.5 * k)); }
        lbX.on = true;
      },
    };
  },
});

/* =====================================================================
   LẮP MÔ HÌNH PHÂN TỬ H2O, CO2, CH4, NH3
   ===================================================================== */
const EL = { H: [0xf4f4f4, 0.45], C: [0x3a3f4a, 0.78], N: [0x3a6fe0, 0.74], O: [0xe0453a, 0.72] };
const a3 = (b, f) => [Math.sin(b) * Math.cos(f), -Math.cos(b), Math.sin(b) * Math.sin(f)], D = Math.PI / 180;
const MOL = [
  { f: 'H₂O', c: 'O', v: 6, l: 'H', ord: 1, len: 2.0, flat: [[1, 0, 0], [-1, 0, 0]], geo: [[0.79, -0.61, 0], [-0.79, -0.61, 0]], lpF: [[0, 1, 0], [0, -1, 0]], lpG: [[0, 0.58, 0.82], [0, 0.58, -0.82]],
    k: 'Công thức Lewis: H–O–H, nguyên tử O còn <b>2 cặp electron chưa liên kết</b>. Hai cặp này đẩy hai liên kết O–H nên phân tử có dạng <b>gấp khúc (chữ V)</b>, góc HOH ≈ 104,5°.' },
  { f: 'CO₂', c: 'C', v: 4, l: 'O', ord: 2, len: 2.5, flat: [[1, 0, 0], [-1, 0, 0]], geo: [[1, 0, 0], [-1, 0, 0]], lpF: [], lpG: [],
    k: 'Công thức cấu tạo: O=C=O. Mỗi <b>liên kết đôi</b> gồm 2 cặp electron dùng chung; C không còn cặp electron chưa liên kết nên phân tử có dạng <b>đường thẳng</b>, góc OCO = 180°.' },
  { f: 'CH₄', c: 'C', v: 4, l: 'H', ord: 1, len: 2.1, flat: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]], geo: [a3(70.53 * D, -30 * D), a3(70.53 * D, 210 * D), [0, 1, 0], a3(70.53 * D, 90 * D)], lpF: [], lpG: [],
    k: 'Bốn cặp electron dùng chung đẩy nhau ra xa nhất có thể → phân tử có dạng <b>tứ diện đều</b>, góc HCH = 109,5° (không phải hình vuông phẳng như khi viết trên giấy).' },
  { f: 'NH₃', c: 'N', v: 5, l: 'H', ord: 1, len: 2.0, flat: [[1, 0, 0], [-1, 0, 0], [0, -1, 0]], geo: [a3(68.2 * D, -30 * D), a3(68.2 * D, 210 * D), a3(68.2 * D, 90 * D)], lpF: [[0, 1, 0]], lpG: [[0, 1, 0]],
    k: 'Nguyên tử N góp chung 3 electron với 3 nguyên tử H và còn <b>1 cặp electron chưa liên kết</b>. Phân tử có dạng <b>chóp tam giác</b>, góc HNH ≈ 107°.' },
];
Lab.register({
  id: 'lap-phan-tu', subject: 'hoa', group: GROUP, icon: '🧩', title: 'Lắp mô hình phân tử', desc: 'H₂O, CO₂, CH₄, NH₃: góp chung electron, dạng hình học',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud; let mi = 0, n = 0, g3 = 0, gT = 0, showC = false, parts = null;
    const G = new T.Group(); root.add(G); root.add(new T.AmbientLight(0xffffff, 0.45));
    const am = c => new T.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.05 }), em = new T.MeshBasicMaterial({ color: 0xffd84a }), bm = new T.MeshStandardMaterial({ color: 0xd9dde8, roughness: 0.4 });
    const dot = () => new T.Mesh(new T.SphereGeometry(0.11, 12, 10), em), lg = lobeGeo(1.7, 0.62);
    function build() {
      Lab.clearGroup(G); const m = MOL[mi], c = EL[m.c], l = EL[m.l];
      const cen = new T.Mesh(new T.SphereGeometry(c[1], 32, 24), am(c[0])); G.add(cen);
      parts = { cen, lig: m.flat.map(() => {
        const at = new T.Mesh(new T.SphereGeometry(l[1], 28, 20), am(l[0])), bonds = [], sh = [], w = [];
        for (let k = 0; k < m.ord; k++) { const b = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 1, 12), bm); bonds.push(b); G.add(b); sh.push(dot(), dot()); w.push(dot(), dot()); }
        const lp = m.l === 'O' ? [dot(), dot(), dot(), dot()] : []; G.add(at, ...sh, ...w, ...lp); return { at, bonds, sh, w, lp, a: 0 };
      }), lps: m.lpF.map(() => { const d = [dot(), dot()], lobe = new T.Mesh(lg, cloudMat(0xffd84a, 0.3)); lobe.renderOrder = 4; G.add(...d, lobe); return { d, lobe }; }) };
      n = 0; g3 = gT = 0; showC = false;
    }
    ctx.view([0, 2.5, 15], [0, 0, 0], { bench: false, min: 5, max: 40 });
    ui.title(P, 'Lắp mô hình phân tử', 'Hóa 10 · Liên kết cộng hóa trị');
    ui.p(P, 'Mỗi nguyên tử góp chung electron với nguyên tử khác để đạt lớp vỏ bền như khí hiếm (<b>quy tắc octet</b>: 8 electron lớp ngoài cùng, riêng H là 2).');
    ui.p(P, 'Chọn phân tử → gắn từng nguyên tử vào nguyên tử trung tâm, đếm electron → xem <b>dạng hình học thật</b> của phân tử.');
    P.append(h('div', { class: 'legend', html: '<span><i style="background:#f4f4f4;border:1px solid #9aa"></i>H</span><span><i style="background:#3a3f4a"></i>C</span><span><i style="background:#3a6fe0"></i>N</span><span><i style="background:#e0453a"></i>O</span><span><i style="background:#ffd84a"></i>Electron</span>' }));
    Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', MOL.map(m => `<b>${m.f}:</b> ${m.k}`).join('<br><br>'));
    function paint() {
      const m = MOL[mi], N = m.flat.length, full = n === N, ec = m.v + n * m.ord;
      const st = h('p', { style: 'margin-top:4px;font-weight:600', html: `Quanh ${m.c}: <b>${ec} electron</b>${ec === 8 ? ' ✓ đủ octet' : ''} · Đã gắn ${n}/${N} nguyên tử ${m.l}` });
      Lab.hudBox(hud, paint, MOL.map((x, k) => [x.f, () => { mi = k; build(); }, k === mi ? 'on' : '']), showC ? 'Kết luận · ' + m.f : 'Lắp phân tử ' + m.f,
        showC ? m.k : full ? `Trên giấy ta viết công thức phẳng. <b>Trong không gian, phân tử ${m.f} thật sự có hình dạng thế nào?</b>` : `Nguyên tử ${m.c} có ${m.v} electron lớp ngoài cùng. <b>Nó cần góp chung thêm mấy electron để đủ 8? Cần gắn mấy nguyên tử ${m.l}?</b>`,
        [!full && [`＋ Gắn 1 nguyên tử ${m.l}`, () => n++, 'pri'], n > 0 && ['－ Tháo 1 nguyên tử', () => { n--; gT = 0; }], full && [gT ? '📄 Về dạng viết phẳng' : '🧊 Dạng hình học thật', () => gT = gT ? 0 : 1, gT ? '' : 'pri'], [showC ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => showC = !showC]], st);
    }
    build(); paint();
    const v = V(), q = V(), mixd = (a, b, k, out) => out.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)).normalize();
    return {
      hudOnly: true,
      update(dt) {
        g3 += clamp(gT - g3, -dt / 1.5, dt / 1.5); const m = MOL[mi], k3 = smooth(g3), rc = EL[m.c][1], rl = EL[m.l][1];
        parts.lig.forEach((L, i) => {
          L.a += clamp((i < n ? 1 : 0) - L.a, -dt / 0.9, dt / 0.9); const a = smooth(L.a), on = a > 0.92; mixd(m.flat[i], m.geo[i], k3, v);
          const dist = m.len + (1 - a) * 7; L.at.position.copy(v).multiplyScalar(dist); L.at.visible = a > 0.01;
          const side = Math.abs(v.y) > 0.9 ? q.set(1, 0, 0) : q.set(0, 1, 0).cross(v).normalize().cross(v).normalize();   // vuông góc với liên kết
          L.bonds.forEach((b, j) => { const off = (j - (m.ord - 1) / 2) * 0.36; b.visible = on; b.position.copy(v).multiplyScalar(m.len / 2).addScaledVector(side, off); b.scale.y = m.len; b.quaternion.setFromUnitVectors(UP, v); });
          for (let j = 0; j < m.ord; j++) {
            const off = (j - (m.ord - 1) / 2) * 0.36, mid = (rc + m.len - rl) / 2;
            L.sh[j * 2].visible = L.sh[j * 2 + 1].visible = on; L.sh[j * 2].position.copy(v).multiplyScalar(mid - 0.13).addScaledVector(side, off); L.sh[j * 2 + 1].position.copy(v).multiplyScalar(mid + 0.13).addScaledVector(side, off);
            L.w[j * 2].visible = !on; L.w[j * 2].position.copy(v).multiplyScalar(rc + 0.2).addScaledVector(side, off);             // electron độc thân của nguyên tử trung tâm
            L.w[j * 2 + 1].visible = !on && a > 0.01; L.w[j * 2 + 1].position.copy(v).multiplyScalar(dist - rl - 0.2).addScaledVector(side, off);   // electron của nguyên tử sắp gắn
          }
          L.lp.forEach((d, j) => { d.visible = a > 0.01; d.position.copy(L.at.position).addScaledVector(side, (j < 2 ? 1 : -1) * (rl + 0.2)).addScaledVector(v, (j % 2 ? 0.14 : -0.14) + 0.25); });
        });
        parts.lps.forEach((L, i) => { mixd(m.lpF[i], m.lpG[i], k3, v); const side = Math.abs(v.y) > 0.9 ? q.set(1, 0, 0) : q.set(0, 1, 0).cross(v).normalize();
          L.d[0].position.copy(v).multiplyScalar(rc + 0.22).addScaledVector(side, 0.15); L.d[1].position.copy(v).multiplyScalar(rc + 0.22).addScaledVector(side, -0.15);
          L.lobe.quaternion.setFromUnitVectors(UP, v); L.lobe.position.copy(v).multiplyScalar(rc * 0.5); L.lobe.material.opacity = 0.3 * k3; L.lobe.visible = k3 > 0.02; });
      },
    };
  },
});

/* =====================================================================
   ĐỘ ÂM ĐIỆN VÀ LOẠI LIÊN KẾT
   ===================================================================== */
const PRE = [['H – H', 'H', 2.20, 'H', 2.20], ['C – H', 'C', 2.55, 'H', 2.20], ['H – Cl', 'H', 2.20, 'Cl', 3.16], ['H – O', 'H', 2.20, 'O', 3.44], ['Na – Cl', 'Na', 0.93, 'Cl', 3.16], ['K – F', 'K', 0.82, 'F', 3.98]];
Lab.register({
  id: 'do-am-dien', subject: 'hoa', group: GROUP, icon: '⚖️', title: 'Độ âm điện và loại liên kết', desc: 'Cặp electron lệch dần → liên kết ion',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud; let xa = 2.2, xb = 2.2, na = 'H', nb = 'H', pi = 0, showC = false, f = 0, ion = 0, R = {};
    root.add(new T.AmbientLight(0xffffff, 0.5));
    const mk = c => new T.Mesh(new T.SphereGeometry(1, 40, 28), cloudMat(c, 0.3)), sA = mk(0x7f9cf5), sB = mk(0x7f9cf5), cl = new T.Mesh(new T.SphereGeometry(1, 40, 28), cloudMat(0xffd84a, 0.28));
    const nm = new T.MeshStandardMaterial({ color: 0xd9303d, roughness: 0.4 }), nA = new T.Mesh(new T.SphereGeometry(0.28, 20, 14), nm), nB = nA.clone();
    const e1 = new T.Mesh(new T.SphereGeometry(0.17, 16, 12), new T.MeshBasicMaterial({ color: 0xffe066 })), e2 = e1.clone(); [sA, sB, cl].forEach(m => m.renderOrder = 4); root.add(sA, sB, cl, nA, nB, e1, e2);
    const sp = (t, c) => { const s = Lab.textSprite(t, { color: '#fff', bg: c, size: 0.8 }); root.add(s); return s; };
    const dP = sp('δ+', '#d9303d'), dM = sp('δ−', '#2f6fd0'), iP = sp('+', '#d9303d'), iM = sp('−', '#2f6fd0');
    const lbA = ctx.label('', V(0, 0, 0)), lbB = ctx.label('', V(0, 0, 0)); lbA.pri = lbB.pri = 2;
    ctx.view([0, 0.5, 19], [0, -2.2, 0], { bench: false, min: 5, max: 40 });
    ui.title(P, 'Độ âm điện và loại liên kết', 'Hóa 10 · Liên kết hóa học');
    ui.p(P, '<b>Độ âm điện</b> (χ) đặc trưng cho khả năng hút electron liên kết của một nguyên tử. Kéo hai thanh trượt trong khung phía dưới (hoặc chọn một cặp nguyên tử có sẵn) và quan sát cặp electron dùng chung.');
    P.append(h('div', { class: 'legend', html: '<span><i style="background:#d9303d"></i>Hạt nhân</span><span><i style="background:#ffe066"></i>Cặp electron dùng chung</span><span><i style="background:#7f9cf5"></i>Vỏ electron</span>' }));
    ui.note(P, 'Hiệu độ âm điện Δχ chỉ là cách dự đoán gần đúng loại liên kết; ranh giới 0,4 và 1,7 mang tính quy ước.');
    Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', '<b>0 ≤ Δχ &lt; 0,4:</b> liên kết cộng hóa trị không phân cực, cặp electron nằm giữa.<br><b>0,4 ≤ Δχ &lt; 1,7:</b> liên kết cộng hóa trị phân cực, cặp electron lệch về nguyên tử có độ âm điện lớn hơn (mang δ−).<br><b>Δχ ≥ 1,7:</b> liên kết ion, electron chuyển hẳn sang nguyên tử có độ âm điện lớn hơn, tạo ion dương và ion âm hút nhau.');
    const fm = x => x.toFixed(2).replace('.', ',');
    const kind = () => { const d = Math.abs(xa - xb); return d < 0.4 ? 0 : d < 1.7 ? 1 : 2; };
    function refresh() {
      const d = Math.abs(xa - xb), k = kind(), big2 = xa === xb ? '' : xb > xa ? nb : na, sm = xb > xa ? na : nb;
      R.va.textContent = `χ(${na}) = ${fm(xa)}`; R.vb.textContent = `χ(${nb}) = ${fm(xb)}`; R.vd.textContent = 'Δχ = ' + fm(d); R.mk.style.left = clamp(d / 3.2) * 100 + '%';
      R.zn.style.visibility = showC ? 'visible' : 'hidden';
      R.p.innerHTML = !showC ? 'Thay đổi độ âm điện của hai nguyên tử. <b>Cặp electron dùng chung lệch về phía nguyên tử nào? Khi chênh lệch rất lớn thì điều gì xảy ra?</b>'
        : k === 0 ? 'Hai nguyên tử hút electron mạnh gần như nhau → cặp electron dùng chung <b>nằm giữa</b>: liên kết <b>cộng hóa trị không phân cực</b>.'
        : k === 1 ? `Cặp electron dùng chung <b>lệch về phía ${big2}</b> (độ âm điện lớn hơn): ${big2} mang một phần điện tích âm (δ−), ${sm} mang δ+. Đây là liên kết <b>cộng hóa trị phân cực</b>.`
        : `Chênh lệch quá lớn: electron <b>chuyển hẳn</b> sang ${big2}, tạo ion ${sm}⁺ và ${big2}⁻ hút nhau bằng lực hút tĩnh điện. Đây là <b>liên kết ion</b>.`;
      lbA.el.textContent = na; lbB.el.textContent = nb;
    }
    function paint() {
      const sl = (val, fn) => { const i = h('input', { type: 'range', min: 0.7, max: 4, step: 0.01, value: val, style: 'flex:1;min-width:120px', oninput: () => { fn(+i.value); pi = -1; refresh(); } }); return i; };
      R.va = h('b', { style: 'min-width:92px;color:#2f4a94' }); R.vb = h('b', { style: 'min-width:92px;color:#2f4a94;text-align:right' }); R.vd = h('b', { style: 'color:#c8202f;min-width:84px;text-align:center' });
      R.mk = h('i', { style: 'position:absolute;top:-4px;width:4px;height:20px;margin-left:-2px;background:#1b2336;border-radius:2px' });
      R.zn = h('div', { style: 'display:flex;font-size:11px;font-weight:700;color:#33406e;margin-top:2px', html: '<span style="width:12.5%">không phân cực</span><span style="width:40.6%;text-align:center">cộng hóa trị phân cực</span><span style="flex:1;text-align:center">ion</span>' });
      const bar = h('div', { style: 'position:relative;height:12px;border-radius:6px;margin-top:8px;background:linear-gradient(90deg,#8fd3a0 0 12.5%,#f2d26b 12.5% 53.1%,#f08a8a 53.1% 100%)' }, R.mk);
      const ex = h('div', { style: 'margin-top:6px' }, h('div', { style: 'display:flex;gap:10px;align-items:center;flex-wrap:wrap' }, R.va, sl(xa, v => { xa = v; if (pi >= 0) na = 'A', nb = 'B'; }), R.vd, sl(xb, v => { xb = v; if (pi >= 0) na = 'A', nb = 'B'; }), R.vb), bar, R.zn);
      Lab.hudBox(hud, paint, PRE.map((p, k) => [p[0], () => { pi = k; na = p[1]; xa = p[2]; nb = p[3]; xb = p[4]; }, k === pi ? 'on' : '']), showC ? 'Kết luận' : 'Cặp electron dùng chung nằm ở đâu?', '', [[showC ? '🙈 Ẩn loại liên kết' : '💡 Hiện loại liên kết', () => showC = !showC, showC ? '' : 'pri']], ex);
      R.p = hud.querySelector('.stepinfo p'); refresh();
    }
    paint();
    return {
      hudOnly: true,
      update(dt, time) {
        const d = xb - xa, ft = clamp(Math.abs(d) / 1.7), it = Math.abs(d) >= 1.7 ? 1 : 0, sg = d >= 0 ? 1 : -1; f += (ft * sg - f) * Math.min(1, dt * 6); ion += clamp(it - ion, -dt * 2, dt * 2);
        const io = smooth(ion), half = 1.55 + 0.75 * io, af = Math.abs(f), s = f >= 0 ? 1 : -1;
        nA.position.x = -half; nB.position.x = half; sA.position.x = -half; sB.position.x = half;
        const rBig = lerp(1.75, 2.15, io), rSm = lerp(1.75, 1.2, io); sA.scale.setScalar(s > 0 ? rSm : rBig); sB.scale.setScalar(s > 0 ? rBig : rSm);
        const xp = s * lerp(af * 1.1, half - 1.0, io), wob = 0.18; e1.position.set(xp, wob * Math.sin(time * 5), wob * Math.cos(time * 5)); e2.position.set(xp, -wob * Math.sin(time * 5), -wob * Math.cos(time * 5));
        cl.position.x = xp * 0.75; cl.scale.set(lerp(1.9, 1.35, af), lerp(1.25, 1.1, af), lerp(1.25, 1.1, af)); cl.material.opacity = 0.3 * (1 - io); cl.visible = io < 0.98;
        const pol = clamp((af - 0.2) / 0.5) * (1 - io), yy = 2.55;
        dP.position.set(-s * half, yy, 0); dM.position.set(s * half, yy, 0); dP.material.opacity = dM.material.opacity = pol; dP.visible = dM.visible = pol > 0.02; dP.scale.setScalar(1); dM.scale.setScalar(1);
        const k = 0.6 + 0.5 * af; dP.scale.set(dP.scale.x * 1.3 * k, 0.8 * k, 1); dM.scale.set(dM.scale.x * 1.3 * k, 0.8 * k, 1);
        iP.position.set(-s * half, yy, 0); iM.position.set(s * half, yy, 0); iP.material.opacity = iM.material.opacity = io; iP.visible = iM.visible = io > 0.02;
        lbA.anchor = V(-half, -2.6, 0); lbB.anchor = V(half, -2.6, 0);
      },
    };
  },
});
})();
