/* Hóa 12 – Đại cương về kim loại: "biển electron" giải thích tính dẻo, dẫn điện, dẫn nhiệt; mô hình 3D mạng tinh thể */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui;
const rnd = (a, b) => a + Math.random() * (b - a);

Lab.register({
  id: 'bien-electron', subject: 'hoa', group: 'Hóa 12 · Đại cương về kim loại', icon: '🌊', title: 'Biển electron, mạng tinh thể', desc: 'Giải thích tính dẻo, dẫn điện, dẫn nhiệt; ba kiểu mạng tinh thể',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, M = Lab.mat.matte;
    const S = { tab: 0, on: false, show: false, lat: 0 }, A = { k: 0 };
    /* ----- thanh kim loại: ion dương ở nút mạng + electron tự do ----- */
    const slab = new T.Group(); root.add(slab);
    const NX = 9, NY = 4, NZ = 3, a = 1.5, X = (NX - 1) * a / 2, Y = (NY - 1) * a / 2, Z = (NZ - 1) * a / 2, geo = new T.SphereGeometry(0.5, 20, 14), ions = [];
    const cold = new T.Color(0x9aa9d6), hotC = new T.Color(0xff6a3a);
    for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) for (let k = 0; k < NZ; k++) {
      const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color: 0x9aa9d6, roughness: 0.35, metalness: 0.5 })); m.h = V(i * a - X, j * a - Y, k * a - Z); m.i = i; m.j = j; m.ph = rnd(0, 6.28); slab.add(m); ions.push(m);
      if (k === NZ - 1) { const s = Lab.textSprite('+', { size: 0.5, stroke: null }); s.position.set(0, 0, 0.52); m.add(s); }
    }
    const eGeo = new T.SphereGeometry(0.14, 10, 8), eMat = new T.MeshStandardMaterial({ color: 0x4fc3ff, emissive: 0x2a8fff, emissiveIntensity: 0.9 }), els = [];
    for (let n = 0; n < 120; n++) { const m = new T.Mesh(eGeo, eMat); m.position.set(rnd(-X - 0.6, X + 0.6), rnd(-Y - 0.6, Y + 0.6), rnd(-Z - 0.6, Z + 0.6)); const d = V(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize(); m.v = d.multiplyScalar(rnd(2.2, 3.6)); slab.add(m); els.push(m); }
    /* phụ kiện từng thí nghiệm */
    const arrow = new T.Group(); { const m = M(0xc8202f, 0.5), c = new T.Mesh(new T.ConeGeometry(0.5, 1, 16), m); c.rotation.z = -Math.PI / 2; c.position.x = 0.4; arrow.add(Lab.cyl(0.18, 2.4, m, 0, 0, 0, 12), c); arrow.children[0].rotation.z = Math.PI / 2; arrow.children[0].position.x = -1.2; } slab.add(arrow);
    const plates = new T.Group(); [[-1, 0xd6453d, '+'], [1, 0x3a5fd0, '−']].forEach(p => { plates.add(Lab.box(0.3, NY * a + 0.6, NZ * a + 0.6, M(p[1], 0.5), p[0] * (X + 1.5), 0, 0)); const s = Lab.textSprite(p[2], { size: 1.4 }); s.position.set(p[0] * (X + 1.5), Y + 1.6, 0); plates.add(s); }); slab.add(plates);
    const fire = new T.Group(), fl = []; for (let k = 0; k < 4; k++) { const c = new T.Mesh(new T.ConeGeometry(0.5, 1.8, 14), new T.MeshBasicMaterial({ color: k % 2 ? 0xffb020 : 0xff6a1a, transparent: true, opacity: 0.85, depthWrite: false })); c.position.set(-X - 0.3 + (k % 2) * 0.5, -Y - 1.9, (k - 1.5) * 0.7); fire.add(c); fl.push(c); } slab.add(fire);
    /* ----- ba kiểu mạng tinh thể ----- */
    const atomM = new T.MeshStandardMaterial({ color: 0xc9a25a, roughness: 0.3, metalness: 0.7 }), inM = new T.MeshStandardMaterial({ color: 0xd6453d, roughness: 0.35, metalness: 0.4 }), aGeo = new T.SphereGeometry(0.55, 24, 16), lineM = new T.LineBasicMaterial({ color: 0xdfe8ff });
    const cell = (pts, inner, edges) => { const g = new T.Group(); pts.forEach(p => { const m = new T.Mesh(aGeo, atomM); m.position.set(p[0], p[1], p[2]); g.add(m); }); inner.forEach(p => { const m = new T.Mesh(aGeo, inM); m.position.set(p[0], p[1], p[2]); g.add(m); });
      const v = []; edges.forEach(e => v.push(...pts[e[0]], ...pts[e[1]])); const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.add(new T.LineSegments(lg, lineM)); g.visible = false; root.add(g); return g; };
    const c = 2.4, cube = [], cE = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]; for (const x of [-c, c]) for (const y of [-c, c]) for (const z of [-c, c]) cube.push([x, y, z]);
    const hexP = [], hE = [], R = 2.7, H = 2.3; for (const y of [-H, H]) for (let k = 0; k < 6; k++) hexP.push([R * Math.cos(k * Math.PI / 3), y, R * Math.sin(k * Math.PI / 3)]); for (let k = 0; k < 6; k++) hE.push([k, (k + 1) % 6], [6 + k, 6 + (k + 1) % 6], [k, 6 + k]);
    const r3 = R / Math.sqrt(3), lats = [
      cell(cube, [[0, 0, 0]], cE),
      cell(cube, [[c, 0, 0], [-c, 0, 0], [0, c, 0], [0, -c, 0], [0, 0, c], [0, 0, -c]], cE),
      cell(hexP, [[0, H, 0], [0, -H, 0], ...[0, 1, 2].map(k => [r3 * Math.cos(Math.PI / 6 + k * 2 * Math.PI / 3), 0, r3 * Math.sin(Math.PI / 6 + k * 2 * Math.PI / 3)])], hE),
    ];
    const LAT = [
      ['Lập phương tâm khối', 'Nguyên tử ở <b>8 đỉnh</b> và <b>tâm</b> hình lập phương. Số nguyên tử trong một ô: 8 × ⅛ + 1 = <b>2</b>. Ví dụ: Li, Na, K, Ba, Cr, Fe (nhiệt độ thường).'],
      ['Lập phương tâm mặt', 'Nguyên tử ở <b>8 đỉnh</b> và <b>tâm 6 mặt</b>. Số nguyên tử trong một ô: 8 × ⅛ + 6 × ½ = <b>4</b>. Ví dụ: Cu, Ag, Au, Al, Ca.'],
      ['Lục phương', 'Nguyên tử ở <b>12 đỉnh</b>, <b>tâm 2 đáy</b> của lăng trụ lục giác và <b>3 nguyên tử bên trong</b>. Số nguyên tử trong một ô: 12 × ⅙ + 2 × ½ + 3 = <b>6</b>. Ví dụ: Be, Mg, Zn.'],
    ];
    const TAB = [
      { n: 'Biển electron', t: 'Liên kết kim loại', q: 'Các ion dương (quả cầu lớn) nằm ở nút mạng. <b>Các electron hóa trị (chấm xanh) ở đâu và chuyển động thế nào?</b>', c: 'Electron hóa trị tách khỏi nguyên tử và <b>chuyển động tự do trong toàn bộ mạng tinh thể</b>, tạo thành "biển electron". Lực hút giữa biển electron và các ion dương là <b>liên kết kim loại</b>.' },
      { n: 'Tính dẻo', t: 'Vì sao kim loại dẻo?', q: 'Tác dụng lực lên nửa trên của thanh kim loại. <b>Dự đoán: các lớp ion trượt lên nhau thì thanh có bị gãy rời không?</b>', b: ['🔨 Tác dụng lực', '↺ Thôi tác dụng lực'], c: 'Các lớp ion <b>trượt lên nhau</b> nhưng không tách rời, vì electron tự do vẫn chuyển động khắp mạng và <b>giữ các lớp liên kết với nhau</b>. Nhờ đó kim loại dát mỏng, kéo sợi được.' },
      { n: 'Dẫn điện', t: 'Vì sao kim loại dẫn điện?', q: 'Nối hai đầu thanh kim loại với nguồn điện. <b>Dự đoán: electron tự do sẽ chuyển động thế nào?</b>', b: ['⚡ Bật nguồn điện', '⏻ Tắt nguồn điện'], c: 'Electron tự do đang chuyển động hỗn loạn sẽ <b>chuyển động thành dòng có hướng</b> từ cực âm về cực dương, tạo ra dòng điện. Nhiệt độ càng cao, ion dao động càng mạnh, cản trở dòng electron nên tính dẫn điện giảm.' },
      { n: 'Dẫn nhiệt', t: 'Vì sao kim loại dẫn nhiệt?', q: 'Đốt nóng đầu bên trái. <b>Dự đoán: nhiệt truyền sang đầu bên phải bằng cách nào?</b>', b: ['🔥 Đốt nóng đầu trái', '↺ Để nguội'], c: 'Ở vùng nóng, ion dao động mạnh và electron chuyển động nhanh hơn. Electron <b>mang năng lượng đi khắp mạng</b>, va chạm và truyền cho các ion ở vùng lạnh hơn. Vì vậy kim loại dẫn điện tốt thường cũng dẫn nhiệt tốt.' },
      { n: 'Mạng tinh thể', t: '', q: 'Kéo chuột để xoay mô hình. Quả cầu đỏ là nguyên tử <b>không nằm ở đỉnh</b>. <b>Mỗi nguyên tử ở đỉnh thuộc về bao nhiêu ô mạng? Một ô mạng chứa bao nhiêu nguyên tử?</b>' },
    ];
    function setView() { if (S.tab === 4) ctx.view([9, 6, 16], [0, -2.2, 0], { bench: false, min: 5, max: 50 }); else ctx.view([0, 5, 25], [0, -3.2, 0], { bench: false, min: 6, max: 60 }); }
    function paint() {
      const t = TAB[S.tab], chips = TAB.map((x, k) => [x.n, () => { const was = S.tab; S.tab = k; S.on = false; S.show = false; A.k = 0; if ((was === 4) !== (k === 4)) setView(); }, k === S.tab ? 'on' : '']);
      const btns = S.tab === 4 ? LAT.map((l, k) => [l[0], () => { S.lat = k; S.show = false; }, k === S.lat ? 'pri' : '']) : t.b ? [[S.on ? t.b[1] : t.b[0], () => S.on = !S.on, S.on ? '' : 'pri']] : [];
      btns.push([S.show ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => S.show = !S.show]);
      const concl = S.tab === 4 ? LAT[S.lat][1] : t.c;
      Lab.hudBox(hud, paint, chips, S.tab === 4 ? 'Mạng ' + LAT[S.lat][0].toLowerCase() : t.t, t.q + (S.show ? '<br><span style="color:#c8202f"><b>Kết luận:</b></span> ' + concl : ''), btns);
    }
    ui.title(P, 'Biển electron và mạng tinh thể', 'Hóa 12 · Cấu tạo và liên kết trong tinh thể kim loại');
    ui.p(P, 'Mô hình một mẩu kim loại phóng to: <b>ion dương</b> (quả cầu lớn) xếp trật tự ở nút mạng, <b>electron hóa trị</b> (chấm xanh) chuyển động tự do. Chọn từng thẻ trong khung phía dưới để làm thí nghiệm.');
    ui.note(P, 'Mỗi thẻ có một câu hỏi để học sinh <b>dự đoán trước</b>, sau đó bấm nút để kiểm chứng và bấm <b>💡 Hiện kết luận</b>.');
    ui.note(P, 'Mô hình không theo tỉ lệ: electron thực tế nhỏ hơn ion rất nhiều và chuyển động nhanh hơn nhiều.');
    setView(); paint();
    const tmp = V();
    return {
      hudOnly: true,
      update(dt, time) {
        const lat = S.tab === 4; slab.visible = !lat; lats.forEach((g, k) => { g.visible = lat && k === S.lat; if (g.visible) g.rotation.y += dt * 0.25; });
        if (lat) return;
        { const sp = S.tab === 3 && S.on ? 0.14 : 0.45; A.k += clamp((S.on ? 1 : 0) - A.k, -dt * sp, dt * sp); }
        const k = A.k, sh = S.tab === 1 ? smooth(k) * a : 0, drift = S.tab === 2 ? -3.2 * smooth(clamp(k * 3)) : 0, front = S.tab === 3 ? k * 1.5 : 0;
        arrow.visible = S.tab === 1; arrow.position.set(-X - 1.4 + sh, a * 0.5 + (S.on ? Math.sin(time * 8) * 0.05 : 0), 0); plates.visible = S.tab === 2; fire.visible = S.tab === 3 && (S.on || k > 0.02);
        fl.forEach((c, n) => { c.scale.y = 0.8 + 0.3 * Math.sin(time * 11 + n * 1.9); c.material.opacity = 0.85 * (S.on ? 1 : k); });
        ions.forEach(m => { const ht = front ? smooth(clamp((front - m.i / (NX - 1)) * 2.2)) : 0, amp = 0.04 + 0.22 * ht;
          m.position.set(m.h.x + (m.j >= 2 ? sh : 0) + Math.sin(time * 17 + m.ph) * amp, m.h.y + Math.sin(time * 15 + m.ph * 2) * amp, m.h.z + Math.cos(time * 16 + m.ph) * amp); m.material.color.lerpColors(cold, hotC, ht); });
        const bx = X + 0.7 + (S.tab === 1 ? a : 0), by = Y + 0.7, bz = Z + 0.7;
        els.forEach(m => { const p = m.position, ht = front ? smooth(clamp((front - (p.x + X) / (2 * X)) * 2.2)) : 0, sp = 1 + 1.6 * ht;
          p.addScaledVector(m.v, dt * sp); p.x += drift * dt;
          if (S.tab === 2 && k > 0.1) { if (p.x < -bx) p.x = bx; if (p.x > bx) p.x = -bx; } else if (Math.abs(p.x) > bx) { m.v.x = -Math.sign(p.x) * Math.abs(m.v.x); p.x = clamp(p.x, -bx, bx); }
          if (Math.abs(p.y) > by) { m.v.y = -Math.sign(p.y) * Math.abs(m.v.y); p.y = clamp(p.y, -by, by); } if (Math.abs(p.z) > bz) { m.v.z = -Math.sign(p.z) * Math.abs(m.v.z); p.z = clamp(p.z, -bz, bz); }
          if (Math.random() < dt * 1.5) { tmp.set(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize().multiplyScalar(m.v.length()); m.v.lerp(tmp, 0.6).setLength(tmp.length()); } });
      },
    };
  },
});
})();
