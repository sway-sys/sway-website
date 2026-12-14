/* Hóa 12 – Kim loại nhóm IA, IIA: Li, Na, K tác dụng với nước và cách bảo quản; màu ngọn lửa của các ion kim loại */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui;
const GROUP = 'Hóa 12 · Kim loại nhóm IA và IIA', ANS = '▸ Đáp án cho giáo viên (bấm để mở)';
const flameM = (col, op) => new T.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: T.AdditiveBlending });

/* ---------- Li, Na, K với nước; bảo quản ---------- */
Lab.register({
  id: 'kim-loai-kiem-nuoc', subject: 'hoa', group: GROUP, icon: '💥', title: 'Li, Na, K tác dụng với nước', desc: 'So sánh mức độ mãnh liệt; bảo quản trong dầu hỏa',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, M = Lab.mat.matte;
    const S = { tab: 0, show: false, cut: false }, A = { cut: -1, age: 0 };
    const gA = new T.Group(), gB = new T.Group(); root.add(gA, gB);
    /* ----- A: ba chậu nước có phenolphthalein ----- */
    const W0 = new T.Color(0xcfe6ff), W1 = new T.Color(0xf268a8), silver = () => new T.MeshStandardMaterial({ color: 0xd9dde6, roughness: 0.3, metalness: 0.85 });
    const MET = [{ n: 'Li', x: -5.4, dur: 18, w: 0.5, r: 0.3, R: 0.55 }, { n: 'Na', x: 0, dur: 8, w: 3.4, r: 0.3, R: 1.0 }, { n: 'K', x: 5.4, dur: 4.2, w: 6.5, r: 0.3, R: 1.1 }];
    MET.forEach((m, k) => {
      const b = Lab.beaker(1.9, 2.5); b.position.x = m.x; gA.add(b); m.liq = new Lab.Liquid(b.profile, 0xcfe6ff, 0.45); m.liq.set(0.05, 1.6); b.add(m.liq.mesh);
      gA.add(Lab.box(1.1, 0.08, 1.1, M(0xf6f6f2, 0.6), m.x, 0.04, 3, 0.02));
      m.p = new T.Mesh(k === 0 ? new T.BoxGeometry(0.5, 0.42, 0.5) : new T.SphereGeometry(0.3, 18, 14), silver()); m.p.castShadow = true; gA.add(m.p);
      m.bub = []; for (let j = 0; j < 7; j++) { const s = new T.Mesh(new T.SphereGeometry(0.07, 8, 6), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })); gA.add(s); m.bub.push(s); }
      const fc = k === 1 ? 0xffc21a : 0xc79bff; m.fl = [new T.Mesh(new T.ConeGeometry(0.34, 1.1, 14), flameM(fc, 0.75)), new T.Mesh(new T.ConeGeometry(0.18, 0.6, 12), flameM(0xffffff, 0.7))]; m.fl.forEach(f => gA.add(f));
      m.pop = new T.Mesh(new T.SphereGeometry(0.5, 16, 12), flameM(0xe9d2ff, 0)); gA.add(m.pop);
      m.t = -1; m.a = k * 2; m.lab = ctx.label(m.n, V(m.x, 3.4, 0));
    });
    const drop = k => { const m = MET[k]; if (m.t < 0) m.t = 0; };
    /* ----- B: lọ dầu hỏa và miếng Na cắt ngoài không khí ----- */
    const jar = Lab.vessel([[0, 0], [1.5, 0], [1.6, 0.12], [1.6, 2.8], [1.1, 3.4], [1.1, 3.9], [1.18, 4.0]]); jar.position.set(-3.6, 0, 0); gB.add(jar); const oil = new Lab.Liquid(jar.profile, 0xe9d68a, 0.5); oil.set(0.05, 2.6); jar.add(oil.mesh);
    [[-0.6, 0.3, 0.2], [0.4, 0.28, -0.4], [0.1, 0.3, 0.7], [-0.2, 0.72, -0.1]].forEach(p => { const c = new T.Mesh(new T.BoxGeometry(0.6, 0.5, 0.55), new T.MeshStandardMaterial({ color: 0xc8ccd4, roughness: 0.5, metalness: 0.6 })); c.position.set(p[0], p[1], p[2]); c.rotation.y = p[0] * 2; jar.add(c); });
    gB.add(Lab.cyl(1.9, 0.12, M(0xf6f6f2, 0.5), 3.4, 0.06, 0, 40));
    const dullM = () => new T.MeshStandardMaterial({ color: 0x8e9099, roughness: 0.85, metalness: 0.2 }), faceM = new T.MeshStandardMaterial({ color: 0xf4f6fa, roughness: 0.12, metalness: 0.95 });
    const hL = new T.Mesh(new T.BoxGeometry(0.9, 0.7, 0.9), dullM()), hR = new T.Mesh(new T.BoxGeometry(0.9, 0.7, 0.9), dullM()), face = new T.Mesh(new T.BoxGeometry(0.02, 0.66, 0.86), faceM); hL.position.set(2.95, 0.47, 0); hR.position.set(3.85, 0.47, 0); face.position.set(3.41, 0.47, 0); face.visible = false; gB.add(hL, hR, face);
    const knife = new T.Group(); knife.add(Lab.box(0.04, 0.9, 1.9, Lab.mat.metal(0xdfe4ec, 0.2), 0, 0.45, 0, 0.01), Lab.box(0.16, 0.3, 1.1, M(0x2b3350, 0.6), 0, 0.75, 1.5)); gB.add(knife);
    const lbJ = ctx.label('Na ngâm trong dầu hỏa', V(-3.6, 4.6, 0)), lbC = ctx.label('Miếng Na ngoài không khí', V(3.4, 2.2, 0)), lbF = ctx.label('', V(4.4, 1.2, 1)); lbF.pri = 3;
    const TXT = [
      { n: 'Thả vào nước', t: 'Li, Na, K tác dụng với nước', q: 'Ba chậu nước có nhỏ sẵn phenolphthalein. Thả vào mỗi chậu một mẩu kim loại bằng hạt đậu. <b>Dự đoán: kim loại nào phản ứng mãnh liệt nhất? Nước trong chậu đổi màu thế nào?</b>',
        c: 'Mức độ mãnh liệt <b>tăng dần: Li &lt; Na &lt; K</b>. Li nổi, sủi bọt đều và tan chậm. Na nóng chảy thành giọt tròn chạy nhanh trên mặt nước. K bốc cháy ngay với <b>ngọn lửa màu tím</b>, có thể nổ nhẹ.<br>2M + 2H₂O → 2MOH + H₂↑. Dung dịch hóa <b>hồng</b> vì tạo thành base (MOH).' },
      { n: 'Bảo quản', t: 'Bảo quản kim loại kiềm', q: 'Cắt một miếng sodium ngoài không khí và quan sát mặt cắt. <b>Dự đoán: mặt cắt sáng bóng sẽ thay đổi thế nào sau vài giây? Vì sao phải ngâm Na, K trong dầu hỏa?</b>',
        c: 'Mặt cắt có <b>ánh kim sáng bóng</b> nhưng <b>mờ xám đi rất nhanh</b> vì Na tác dụng với O₂ và hơi nước trong không khí. Dầu hỏa không tác dụng với kim loại kiềm và ngăn chúng tiếp xúc với không khí. Na, K nặng hơn dầu hỏa nên <b>chìm</b> hẳn trong dầu.' },
    ];
    function setView() { ctx.view(S.tab ? [0, 6, 17] : [0, 6.5, 22], S.tab ? [0, 0.6, 0] : [0, 0.4, 0], { min: 5, max: 50 }); }
    function paint() {
      const t = TXT[S.tab], chips = TXT.map((x, k) => [x.n, () => { if (S.tab !== k) { S.tab = k; S.show = false; setView(); } }, k === S.tab ? 'on' : '']);
      const btns = S.tab === 0 ? [['Thả Li', () => drop(0), 'pri'], ['Thả Na', () => drop(1), 'pri'], ['Thả K', () => drop(2), 'pri'], ['Thả cả ba', () => MET.forEach((m, k) => drop(k))], ['↺ Làm lại', () => MET.forEach(m => { m.t = -1; })]]
        : [[S.cut ? '↺ Lấy miếng Na khác' : '🔪 Cắt miếng Na', () => { if (S.cut) { S.cut = false; A.cut = -1; A.age = 0; } else { S.cut = true; A.cut = 0; A.age = 0; } }, 'pri']];
      btns.push([S.show ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => S.show = !S.show]);
      Lab.hudBox(hud, paint, chips, t.t, t.q + (S.show ? '<br><span style="color:#c8202f"><b>Kết luận:</b></span> ' + t.c : ''), btns);
    }
    ui.title(P, 'Li, Na, K tác dụng với nước', 'Hóa 12 · Nguyên tố nhóm IA');
    ui.p(P, 'So sánh ba kim loại kiềm khi thả vào nước, sau đó xem vì sao phải bảo quản chúng trong dầu hỏa. Chọn thẻ <b>Thả vào nước</b> hoặc <b>Bảo quản</b> trong khung phía dưới.');
    ui.note(P, 'Thí nghiệm thật rất nguy hiểm: chỉ dùng mẩu kim loại nhỏ bằng hạt đậu, đứng xa, có kính chắn. Mô phỏng cho phép quan sát an toàn.');
    Lab.details(P, ANS, '<b>Giải thích xu hướng:</b> từ Li đến K, bán kính nguyên tử tăng, electron hóa trị dễ tách hơn; nhiệt độ nóng chảy giảm (Na: 98 °C, K: 64 °C) nên Na, K chảy thành giọt, diện tích tiếp xúc luôn được làm mới. Nhiệt tỏa ra đủ làm H₂ bốc cháy ở K.<br><b>Màu ngọn lửa:</b> K cho màu tím; Na nếu cháy cho màu vàng.<br><b>Bảo quản:</b> Na, K ngâm trong dầu hỏa. Li nhẹ hơn dầu hỏa (nổi lên) nên thường được bọc trong paraffin hoặc bảo quản trong khí trơ.');
    setView(); paint();
    const dull = new T.Color(0x8e9099), shiny = new T.Color(0xf4f6fa);
    return {
      hudOnly: true,
      update(dt, time) {
        gA.visible = S.tab === 0; gB.visible = S.tab === 1; MET.forEach(m => m.lab.on = S.tab === 0); lbJ.on = lbC.on = S.tab === 1;
        MET.forEach((m, k) => {
          const fall = 0.6, f = m.t < 0 ? 0 : clamp((m.t - fall) / m.dur), live = m.t >= fall && f < 1; if (m.t >= 0) m.t += dt;
          if (live) m.a += dt * m.w * (0.7 + 0.5 * Math.sin(time * 2.3 + k));
          const sz = m.t < 0 ? 1 : Math.cbrt(Math.max(0, 1 - f)), px = m.x + (live || f >= 1 ? Math.cos(m.a) * m.R * (0.7 + 0.3 * Math.sin(m.a * 0.37)) : 0), pz = live || f >= 1 ? Math.sin(m.a * 1.13) * m.R * 0.8 : 0;
          if (m.t < 0) m.p.position.set(m.x, 0.3, 3); else if (m.t < fall) { const u = smooth(m.t / fall); m.p.position.set(m.x, lerp(0.3, 1.62, u) + Math.sin(u * Math.PI) * 3, lerp(3, 0, u)); } else m.p.position.set(px, 1.62 + Math.sin(time * 20) * 0.02 * (k ? 1 : 0.3), pz);
          m.p.scale.setScalar(Math.max(0.001, sz)); m.p.visible = f < 1;
          m.bub.forEach((s, j) => { const u = (time * (1.5 + k) + j / 7) % 1; s.visible = live; s.position.set(m.p.position.x + Math.sin(j * 2.4 + time * 3) * 0.3 * (0.5 + u), 1.62 + u * (0.25 + 0.2 * k), m.p.position.z + Math.cos(j * 1.7 + time * 2) * 0.3 * (0.5 + u)); s.material.opacity = 0.85 * (1 - u); });
          const burn = live && (k === 2 || (k === 1 && f > 0.45 && Math.sin(time * 5) > -0.3)); m.fl.forEach((c, j) => { c.visible = burn; c.position.set(m.p.position.x, 1.75 + (j ? 0.3 : 0.55) * (0.9 + 0.2 * Math.sin(time * 23 + j)), m.p.position.z); c.scale.setScalar(0.6 + 0.6 * sz + 0.12 * Math.sin(time * 31 + j)); });
          const pt = k === 2 && m.t >= 0 ? (m.t - fall - m.dur) / 0.45 : -1; m.pop.visible = pt > 0 && pt < 1; if (m.pop.visible) { m.pop.position.set(px, 1.8, pz); m.pop.scale.setScalar(0.5 + pt * 3); m.pop.material.opacity = 0.9 * (1 - pt); }
          m.liq.color(new T.Color().lerpColors(W0, W1, smooth(clamp(f * 1.3)) * 0.85)); m.liq.mesh.material.opacity = 0.45 + 0.2 * f;
        });
        if (A.cut >= 0 && A.cut < 1) A.cut = Math.min(1, A.cut + dt / 1.6); if (S.cut && A.cut >= 0.55) A.age += dt;
        const c = Math.max(0, A.cut), down = smooth(clamp(c / 0.45)) * (1 - smooth(clamp((c - 0.7) / 0.3))), open = smooth(clamp((c - 0.5) / 0.4));
        knife.position.set(3.4, lerp(2.4, 0.1, down), 0); knife.visible = S.tab === 1; hR.position.x = 3.85 + open * 0.9; face.visible = c > 0.5;
        const tar = smooth(clamp(A.age / 7)); faceM.color.lerpColors(shiny, dull, tar); faceM.metalness = lerp(0.95, 0.2, tar); faceM.roughness = lerp(0.12, 0.85, tar);
        lbF.on = S.tab === 1 && c > 0.5; lbF.anchor = V(3.5, 1.3, 0.8); lbF.el.textContent = tar < 0.15 ? 'Mặt cắt sáng bóng' : tar < 0.9 ? 'Đang mờ dần…' : 'Mặt cắt đã xám mờ';
      },
    };
  },
});

/* ---------- Màu ngọn lửa ---------- */
Lab.register({
  id: 'mau-ngon-lua', subject: 'hoa', group: GROUP, icon: '🔥', title: 'Màu ngọn lửa của ion kim loại', desc: 'Đốt muối trên dây platinum: Li, Na, K, Ca, Sr, Ba',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, M = Lab.mat.matte;
    const SALT = [['LiCl', 'Li⁺', 'đỏ tía', 0xe01e5a], ['NaCl', 'Na⁺', 'vàng', 0xffc21a], ['KCl', 'K⁺', 'tím', 0xb48cff], ['CaCl₂', 'Ca²⁺', 'đỏ cam', 0xff6a1a], ['SrCl₂', 'Sr²⁺', 'đỏ son', 0xff1f1f], ['BaCl₂', 'Ba²⁺', 'lục nhạt (vàng lục)', 0xb9ea6a]];
    const S = { tab: 0, k: -1, show: false, x: Math.floor(Math.random() * 6) }, A = { t: -1, glow: 0, from: V(4, 5.5, 2), col: new T.Color(0x3a6cff) };
    /* đèn khí */
    root.add(Lab.cyl(1.1, 0.3, M(0x2b3350, 0.6), 0, 0.15, 0, 36), Lab.cyl(0.3, 3, Lab.mat.metal(0xb8c0cc, 0.3), 0, 1.8, 0, 24), Lab.cyl(0.42, 0.5, Lab.mat.metal(0x8f98a8, 0.4), 0, 0.9, 0, 24));
    const cone = (r, hh) => Lab.lathe([[0.001, 0], [0.55 * r, 0.04 * hh], [0.9 * r, 0.16 * hh], [r, 0.3 * hh], [0.82 * r, 0.5 * hh], [0.5 * r, 0.72 * hh], [0.2 * r, 0.9 * hh], [0.001, hh]], 28);
    const fOut = new T.Mesh(cone(0.8, 3.6), flameM(0x3a6cff, 0.4)), fMid = new T.Mesh(cone(0.55, 2.6), flameM(0x3a6cff, 0.35)), fIn = new T.Mesh(cone(0.28, 1.3), flameM(0x9fd0ff, 0.8)); [fOut, fMid, fIn].forEach(f => { f.position.y = 3.3; f.renderOrder = 5; root.add(f); });
    /* sáu mặt kính đựng muối + mẫu X */
    const pos = SALT.map((s, k) => V(-6.5 + k * 2.6, 0, 3.4)); pos.push(V(0, 0, 5.6));
    const lbs = pos.map((p, k) => { root.add(Lab.cyl(0.8, 0.08, Lab.mat.glass(0.25), p.x, 0.04, p.z, 32)); const c = new T.Mesh(new T.ConeGeometry(0.42, 0.3, 20), M(0xffffff, 0.95)); c.position.set(p.x, 0.23, p.z); root.add(c); return ctx.label(k < 6 ? SALT[k][0] : 'Mẫu X', V(p.x, 1.0, p.z)); });
    /* que đốt: gốc tọa độ ở vòng dây */
    const wire = new T.Group(); { const lp = new T.Mesh(new T.TorusGeometry(0.11, 0.022, 8, 20), Lab.mat.metal(0xe8e8ee, 0.2)); wire.add(lp); const w = Lab.cyl(0.022, 1.8, Lab.mat.metal(0xe8e8ee, 0.2), 0, 1.0, 0, 8), r = Lab.cyl(0.09, 2.4, Lab.mat.glass(0.35), 0, 3.1, 0, 12); const arm = new T.Group(); arm.add(w, r); arm.rotation.z = -1.0; wire.add(arm); } root.add(wire);
    const salt = new T.Mesh(new T.SphereGeometry(0.1, 10, 8), M(0xffffff, 0.9)); wire.add(salt);
    const lbC = ctx.label('', V(0, 7.6, 0), 'red'); lbC.pri = 4;
    const rest = V(4, 5.5, 2), inFlame = V(0, 4.5, 0);
    const test = k => { S.k = k; S.show = false; A.t = 0; A.from = wire.position.clone(); };
    function paint() {
      const chips = [['Thử từng muối', () => { S.tab = 0; S.k = -1; S.show = false; A.t = -1; }, S.tab === 0 ? 'on' : ''], ['🎯 Muối bí ẩn', () => { S.tab = 1; S.k = -1; S.show = false; A.t = -1; }, S.tab === 1 ? 'on' : '']];
      let tt, html, btns;
      if (S.tab === 0) { tt = 'Thử màu ngọn lửa'; html = 'Nhúng vòng dây platinum vào muối rồi đưa vào ngọn lửa không màu. <b>Dự đoán trước khi đốt: ngọn lửa có màu gì?</b>' + (S.show && S.k >= 0 ? `<br><span style="color:#c8202f"><b>Kết luận:</b></span> ${SALT[S.k][0]} (ion ${SALT[S.k][1]}) cho ngọn lửa màu <b>${SALT[S.k][2]}</b>.` : '');
        btns = SALT.map((s, k) => [s[0], () => test(k), k === S.k ? 'pri' : '']); }
      else { tt = 'Muối bí ẩn'; html = 'Mẫu X là một trong sáu muối trên. <b>Đốt mẫu X, quan sát màu ngọn lửa và cho biết đó là muối của kim loại nào.</b>' + (S.show ? `<br><span style="color:#c8202f"><b>Đáp án:</b></span> ngọn lửa màu <b>${SALT[S.x][2]}</b> → mẫu X là <b>${SALT[S.x][0]}</b> (chứa ion ${SALT[S.x][1]}).` : '');
        btns = [['🔥 Đốt mẫu X', () => test(6), 'pri'], ['↻ Mẫu khác', () => { let n; do n = Math.floor(Math.random() * 6); while (n === S.x); S.x = n; S.k = -1; S.show = false; A.t = -1; }]]; }
      btns.push(['↩ Rút que ra', () => { S.k = -1; A.t = -1; }], [S.show ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => S.show = !S.show]);
      Lab.hudBox(hud, paint, chips, tt, html, btns); hud.querySelectorAll('.row .btn').forEach(b => b.style.cssText = 'font-size:13px;padding:7px 12px');
    }
    ctx.view([0, 7, 20], [0, 2.4, 0], { min: 5, max: 50 });
    ui.title(P, 'Màu ngọn lửa của ion kim loại', 'Hóa 12 · Nguyên tố nhóm IA và IIA');
    ui.p(P, 'Khi bị đốt nóng, ion kim loại kiềm và kiềm thổ làm ngọn lửa có <b>màu đặc trưng</b>. Chọn một muối trong khung phía dưới để nhúng que và đốt. Thẻ <b>Muối bí ẩn</b> dùng để kiểm tra lại.');
    ui.note(P, 'Tên màu chỉ hiện khi bấm <b>💡 Hiện kết luận</b>, để học sinh tự mô tả màu trước.');
    ui.note(P, 'Màu trên màn chiếu chỉ gần đúng với màu thật. Màu tím của K⁺ dễ bị màu vàng của Na⁺ lấn át, thực tế phải nhìn qua kính cobalt.');
    Lab.details(P, ANS, 'Li⁺: <b>đỏ tía</b> · Na⁺: <b>vàng</b> · K⁺: <b>tím</b> · Ca²⁺: <b>đỏ cam</b> · Sr²⁺: <b>đỏ son</b> · Ba²⁺: <b>lục nhạt (vàng lục)</b>.<br><b>Giải thích:</b> electron của nguyên tử/ion kim loại hấp thụ nhiệt nhảy lên mức năng lượng cao, khi trở về mức thấp hơn thì phát ra ánh sáng có bước sóng đặc trưng cho từng nguyên tố.<br><b>Ứng dụng:</b> nhận biết ion kim loại, tạo màu pháo hoa.<br><b>Lưu ý thao tác:</b> rửa dây bằng dung dịch HCl và hơ đến khi ngọn lửa không màu trước mỗi lần thử.');
    paint();
    const blue = new T.Color(0x3a6cff), tc = new T.Color();
    return {
      hudOnly: true,
      update(dt, time) {
        const k = S.k, D = 2.6; if (A.t >= 0 && A.t < 1) A.t = Math.min(1, A.t + dt / D);
        const t = A.t, dish = k >= 0 ? pos[k] : null;
        if (k < 0 || t < 0) wire.position.lerp(rest, clamp(dt * 3));
        else { const a = smooth(clamp(t / 0.35)), b = smooth(clamp((t - 0.5) / 0.4)); const dp = V(dish.x, 0.42, dish.z);
          if (t < 0.5) { wire.position.lerpVectors(A.from, dp, a); wire.position.y += Math.sin(a * Math.PI) * 1.5; } else { wire.position.lerpVectors(dp, inFlame, b); wire.position.y += Math.sin(b * Math.PI) * 1.2; } }
        salt.visible = k >= 0 && t > 0.33;
        const hot = k >= 0 && t >= 0.88; A.glow += clamp((hot ? 1 : 0) - A.glow, -dt * 2.5, dt * 2.5);
        if (hot) A.col.set(SALT[k === 6 ? S.x : k][3]);
        const g = smooth(A.glow), fk = 1 + 0.06 * Math.sin(time * 19) + 0.04 * Math.sin(time * 31);
        fOut.material.color.lerpColors(blue, A.col, g); fMid.material.color.lerpColors(blue, tc.copy(A.col).lerp(new T.Color(0xffffff), 0.25), g); fOut.material.opacity = 0.4 + 0.45 * g; fMid.material.opacity = 0.35 + 0.45 * g;
        fOut.scale.set(1 + 0.25 * g, fk * (1 + 0.2 * g), 1 + 0.25 * g); fMid.scale.set(1 + 0.15 * g, fk * (1 + 0.15 * g), 1 + 0.15 * g); fIn.scale.y = 2 - fk;
        lbs.forEach((l, j) => l.on = j < 6 ? true : S.tab === 1);
        lbC.on = S.show && hot; if (lbC.on) lbC.el.textContent = 'Ngọn lửa màu ' + SALT[k === 6 ? S.x : k][2];
      },
    };
  },
});
})();
