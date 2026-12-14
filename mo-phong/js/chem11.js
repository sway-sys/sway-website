/* Hóa 11 – bổ sung theo chương trình GDPT 2018: cân bằng hóa học, thuyết Brønsted–Lowry, ammonia, H₂SO₄ đặc, HNO₃,
   hình dạng phân tử hydrocarbon, đồng phân hình học, alcohol – phenol, hợp chất carbonyl */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte;
const { tm, stick, ball, tabs, ANS } = Lab.k, { TUBE, pot, bubbles, flame, mixc } = Lab.k9, { wall, txt } = Lab.kb;
const B = 3.6, PI = Math.PI, bench = root => root.add(Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, B - 0.15, 0, 0.04));
const bm = (col, op = 1) => new T.MeshBasicMaterial({ color: col, transparent: op < 1, opacity: op, depthWrite: false });
const noSh = g => g.traverse(o => { o.castShadow = false; });
const CLEAR = 0xe6eefa, BROWN = 0xa5421a, COPPER = 0xb5532a;
/* ống nghiệm lớn: s = hệ số phóng, lift = độ nâng khỏi mặt bàn; Y(h) đổi chiều cao trong ống ra tọa độ cảnh */
const big = (g, x, col, lift = 0, s = 1.5) => { const t = pot(g, TUBE, x, B + lift, col, 0.62); t.liq.mesh.material.opacity = 0.3; t.v.scale.setScalar(s); t.x = x; t.s = s; t.Y = hh => B + lift + s * hh; return t; };
const layer = (g, t, col, hgt = 0.5) => { const m = Lab.cyl(0.41 * t.s, hgt, new T.MeshStandardMaterial({ color: col, roughness: 0.9, transparent: true, opacity: 0 }), t.x, t.Y(0.3) + hgt / 2, 0, 20); m.visible = false; g.add(m); return m; };
/* đổi màu chất lỏng trong ống: q = 0 gần như trong suốt, q = 1 đậm màu */
const tint = (t, a, b, q, o0 = 0.3, o1 = 0.72) => { t.liq.color(mixc(a, b, q)); t.liq.mesh.material.opacity = lerp(o0, o1, clamp(q)); };
const setOp = (m, op) => { m.material.opacity = op; m.visible = op > 0.02; };
const lamp = (g, x) => { g.add(Lab.cyl(0.55, 0.7, tm(0x9fd0ff, 0.5), x, B + 0.35, 0, 20), Lab.cyl(0.14, 0.3, M(0xd9d9d9, 0.6), x, B + 0.85, 0, 12)); return flame(g, x, B + 0.95, 1.0); };

/* ---------- Chuyển dịch cân bằng NO₂ ⇌ N₂O₄ ---------- */
Lab.register({
  id: 'can-bang-no2', subject: 'hoa', group: 'Hóa 11 · Cân bằng hóa học', icon: '🌡️', title: 'Chuyển dịch cân bằng NO₂ ⇌ N₂O₄', desc: 'Màu nâu đỏ của NO₂ đậm lên hay nhạt đi khi đổi nhiệt độ, áp suất: quan sát nguyên lí Le Chatelier',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, k: 1, push: false, show: false }, A = { c: 0.5, q: 0, f: 1, n: -1, t: 0 }, G = new T.Group(), I = new T.Group(); wall(root); bench(root); root.add(G, I);
    const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const gasM = bm(BROWN, 0.5), FR = [0.2, 0.5, 0.85], WCOL = [0x9fd8ff, 0x8fb4d8, 0xff9a6a], SX = -7.6, SY = B + 2.3;
    let gas = null, pis = null, ps = [];
    const cx = (r, len, mat, x0) => { const m = Lab.cyl(r, len, mat, x0 + len / 2, SY, 0, 24); m.rotation.z = PI / 2; return m; };
    function scene() { Lab.clearGroup(G);
      if (S.tab === 0) { const bk = pot(G, [[0, 0], [2.3, 0], [2.4, 0.1], [2.4, 3.0], [2.48, 3.1]], -4.4, B, WCOL[S.k], 0.45); bk.liq.set(0.08, 2.3);
        gas = ball(1.3, gasM, -4.4, B + 1.75, 0); G.add(gas, ball(1.38, tm(0xcfe8ff, 0.16), -4.4, B + 1.75, 0), Lab.cyl(0.3, 1.5, tm(0xcfe8ff, 0.22), -4.4, B + 3.7, 0, 16), Lab.cyl(0.33, 0.35, M(0x8a5a3a, 0.8), -4.4, B + 4.5, 0, 16));
        if (S.k === 0) for (let i = 0; i < 7; i++) G.add(Lab.box(0.4, 0.4, 0.4, tm(0xffffff, 0.75), -4.4 + Math.cos(i * 0.9) * 1.9, B + 2.15, Math.sin(i * 0.9) * 1.6, 0.05));
        txt(G, ['nước đá', 'nhiệt độ phòng', 'nước nóng'][S.k], -4.4, B + 5.2, 0.36, '#cfd6ea');
      } else { gas = cx(0.72, 1, gasM, SX); G.add(gas, cx(0.8, 5.0, tm(0xcfe8ff, 0.2), SX), cx(0.82, 0.12, M(0x8a93a8, 0.6), SX - 0.12));
        pis = new T.Group(); pis.add(cx(0.76, 0.22, M(0x2b3350, 0.7), 0), cx(0.1, 3.4, M(0xb9c0d0, 0.5), 0.2), cx(0.6, 0.14, M(0xb9c0d0, 0.5), 3.6)); G.add(pis);
        G.add(Lab.box(0.3, 1.5, 1.2, M(0x39456b, 0.8), SX + 0.6, B + 0.75, 0, 0.04), Lab.box(0.3, 1.5, 1.2, M(0x39456b, 0.8), SX + 4.2, B + 0.75, 0, 0.04)); }
      noSh(G); }
    function inset(n) { Lab.clearGroup(I); ps = []; I.add(Lab.box(9.0, 5.0, 0.1, M(0x1c2440, 0.9), 3.9, 6.1, -0.6, 0.1)); txt(I, 'Nhìn ở mức phân tử', 3.9, 8.25, 0.36, '#cfd6ea'); txt(I, '● NO₂ nâu đỏ', 2.1, 4.0, 0.32, '#e0703a'); txt(I, '●● N₂O₄ không màu', 5.9, 4.0, 0.32, '#d9dde6');
      const items = n + (16 - n) / 2; for (let i = 0; i < items; i++) { const g = new T.Group(); if (i < n) g.add(ball(0.24, M(BROWN, 0.5))); else g.add(ball(0.24, M(0xd9dde6, 0.5), -0.2), ball(0.24, M(0xd9dde6, 0.5), 0.2));
        g.bx = 0.5 + (i % 5) * 1.7 + ((i * 7) % 3) * 0.12; g.by = 4.95 + (i / 5 | 0) * 1.1; g.ph = i * 1.7; I.add(g); ps.push(g); } noSh(I); }
    const reset = () => { S.k = 1; S.push = false; A.q = 0; A.f = 1; A.c = 0.5; scene(); };
    function paint() { const t0 = S.tab === 0;
      lead(hud, paint, S, tabs(S, ['Đổi nhiệt độ', 'Đổi áp suất'], reset), '2NO₂ (nâu đỏ) ⇌ N₂O₄ (không màu), ΔH < 0',
        t0 ? 'Bình kín chứa hỗn hợp khí NO₂ và N₂O₄ đang ở trạng thái cân bằng; phản ứng thuận <b>tỏa nhiệt</b>. <b>Dự đoán: ngâm bình vào nước đá thì màu đậm lên hay nhạt đi? Còn ngâm vào nước nóng?</b>'
           : 'Hỗn hợp cân bằng NO₂ ⇌ N₂O₄ được chứa trong xi-lanh kín. <b>Dự đoán: đẩy nhanh pit-tông để nén khí, màu thay đổi thế nào ngay lúc nén và sau đó vài giây?</b>',
        t0 ? 'Ngâm nước đá: màu <b>nhạt đi</b> → cân bằng chuyển dịch theo chiều thuận (tỏa nhiệt), tạo thêm N₂O₄. Ngâm nước nóng: màu <b>đậm lên</b> → chuyển dịch theo chiều nghịch (thu nhiệt), tạo thêm NO₂. <b>Tăng nhiệt độ, cân bằng chuyển dịch theo chiều thu nhiệt; giảm nhiệt độ, theo chiều tỏa nhiệt</b> – tức là chiều làm giảm tác động từ bên ngoài (nguyên lí Le Chatelier).'
           : 'Ngay lúc nén, màu <b>đậm lên</b> vì khí bị dồn vào thể tích nhỏ hơn. Sau đó màu <b>nhạt dần</b>: cân bằng chuyển dịch theo chiều thuận 2NO₂ → N₂O₄, là chiều <b>làm giảm số mol khí</b>, tức làm giảm áp suất. Giảm áp suất thì ngược lại. Nếu số mol khí ở hai vế bằng nhau (ví dụ H₂ + I₂ ⇌ 2HI), thay đổi áp suất không làm chuyển dịch cân bằng.',
        t0 ? [['🧊 Nước đá', () => { S.k = 0; scene(); }, S.k === 0 ? 'on' : ''], ['Nhiệt độ phòng', () => { S.k = 1; scene(); }, S.k === 1 ? 'on' : ''], ['♨️ Nước nóng', () => { S.k = 2; scene(); }, S.k === 2 ? 'on' : '']]
           : [[S.push ? '↩ Kéo pit-tông về chỗ cũ' : '⇥ Đẩy pit-tông vào (nén khí)', () => { S.push = !S.push; }, 'pri']]); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Chuyển dịch cân bằng hóa học', 'Hóa 11 · Cân bằng hóa học');
    ui.p(P, 'Bên trái là thí nghiệm nhìn bằng mắt thường: màu càng đậm thì càng nhiều NO₂. Khung bên phải là mô hình phân tử: hạt nâu là NO₂, cặp hạt nhạt màu là N₂O₄.');
    ui.note(P, 'Chất xúc tác không làm chuyển dịch cân bằng, chỉ giúp hệ nhanh đạt cân bằng. Số hạt trong khung chỉ minh họa xu hướng, không phải tỉ lệ đo được.');
    Lab.details(P, ANS, 'Thuận: 2NO₂ → N₂O₄ tỏa nhiệt, giảm số mol khí (2 → 1).<br>Hạ nhiệt độ hoặc tăng áp suất → chiều thuận (nhạt màu). Tăng nhiệt độ hoặc giảm áp suất → chiều nghịch (đậm màu).');
    scene(); paint();
    return { hudOnly: true, update(dt) { A.t += dt; let n;
      if (S.tab === 0) { A.c += (FR[S.k] - A.c) * Math.min(1, dt * 0.8); n = 2 * Math.round(8 * A.c); lb.el.textContent = ['Ngâm trong nước đá: màu nhạt đi', 'Nhiệt độ phòng: màu nâu đỏ vừa', 'Ngâm trong nước nóng: màu đậm lên'][S.k]; gasM.opacity = lerp(0.1, 0.85, A.c); }
      else { A.q += clamp((S.push ? 1 : 0) - A.q, -dt * 1.6, dt * 1.6); A.f += clamp((S.push ? 0.75 : 1) - A.f, -dt * 0.07, dt * 0.07); const len = lerp(4.6, 2.3, A.q); gas.scale.y = len; gas.position.x = SX + len / 2; pis.position.x = SX + len; gasM.opacity = lerp(0.1, 0.85, 0.42 * (1 + A.q) * A.f);
        n = 2 * Math.round(8 * lerp(0.375, 0.5, (A.f - 0.75) / 0.25)); lb.el.textContent = !S.push ? (A.f < 0.99 ? 'Thả pit-tông: lúc đầu nhạt hẳn, rồi đậm trở lại một phần' : 'Pit-tông ở vị trí ban đầu') : A.q < 1 ? 'Nén nhanh: màu đậm lên tức thì' : A.f > 0.76 ? 'Giữ nguyên pit-tông: màu nhạt dần' : 'Cân bằng mới: nhạt hơn lúc vừa nén'; }
      if (n !== A.n) { A.n = n; inset(n); }
      ps.forEach(g => { g.position.set(g.bx + Math.sin(A.t * 1.3 + g.ph) * 0.2, g.by + Math.cos(A.t * 1.7 + g.ph * 2) * 0.16, 0.1); g.rotation.z = A.t * 0.6 + g.ph; }); } };
  },
});

/* ---------- Cân bằng động ---------- */
Lab.register({
  id: 'can-bang-dong', subject: 'hoa', group: 'Hóa 11 · Cân bằng hóa học', icon: '⚖️', title: 'Cân bằng động', desc: 'Mô hình hạt của phản ứng thuận nghịch: số hạt mỗi loại không đổi nhưng hai chiều phản ứng vẫn tiếp diễn với tốc độ bằng nhau',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { from: 0, go: false, show: false }, A = { t: 0, ev: [], next: 0 }, N = 60, KF = 0.30, KR = 0.15, TM = 20, G = new T.Group(), D = new T.Group(); wall(root); root.add(G, D);
    const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const CA = 0x4a8fe0, CB = 0xff8a3a, mA = M(CA, 0.5), mB = M(CB, 0.5), X0 = -8.6, X1 = -2.6, Y0 = 4.3, Y1 = 8.3, GX = -0.6, GY = 4.5, GW = 8.2, GH = 3.6;
    G.add(Lab.box(X1 - X0 + 0.5, Y1 - Y0 + 0.5, 0.1, M(0x1c2440, 0.9), (X0 + X1) / 2, (Y0 + Y1) / 2, -0.6, 0.1));
    txt(G, '● chất đầu', -7.2, 3.75, 0.34, '#6dc8ff'); txt(G, '● sản phẩm', -4.0, 3.75, 0.34, '#ffa46a');
    const ax = M(0xcfd6ea, 0.6); stick(G, V(GX, GY, 0), V(GX + GW + 0.3, GY, 0), 0.03, ax); stick(G, V(GX, GY, 0), V(GX, GY + GH + 0.3, 0), 0.03, ax);
    txt(G, 'thời gian', GX + GW - 0.6, GY - 0.4, 0.32, '#cfd6ea'); txt(G, 'số hạt', GX + 0.1, GY + GH + 0.65, 0.32, '#cfd6ea'); txt(G, '0', GX - 0.3, GY, 0.3, '#cfd6ea'); txt(G, '' + N, GX - 0.4, GY + GH, 0.3, '#cfd6ea');
    const ps = Array.from({ length: N }, () => { const m = ball(0.17, mA); m.vx = (Math.random() - 0.5) * 2.4; m.vy = (Math.random() - 0.5) * 2.4; m.position.set(lerp(X0, X1, Math.random()), lerp(Y0, Y1, Math.random()), 0); m.fl = 0; G.add(m); return m; });
    noSh(G);
    const setSt = (m, st) => { m.st = st; m.material = st ? mB : mA; };
    function reset() { ps.forEach(m => setSt(m, S.from)); Lab.clearGroup(D); A.t = 0; A.ev = []; A.next = 0; S.go = false; }
    const dot = (t, n, col) => { const m = ball(0.07, bm(col)); m.position.set(GX + t / TM * GW, GY + n / N * GH, 0.1); D.add(m); };
    function paint() { lead(hud, paint, S, [['Ban đầu chỉ có chất đầu', () => { S.from = 0; S.show = false; reset(); }, S.from === 0 ? 'on' : ''], ['Ban đầu chỉ có sản phẩm', () => { S.from = 1; S.show = false; reset(); }, S.from === 1 ? 'on' : '']], 'Phản ứng thuận nghịch: chất đầu ⇌ sản phẩm',
      'Mỗi hạt xanh (chất đầu) có thể biến thành hạt cam (sản phẩm), và hạt cam cũng có thể biến ngược lại thành hạt xanh. <b>Dự đoán: sau một thời gian, hạt xanh có biến hết thành hạt cam không? Khi số hạt mỗi loại không đổi nữa thì phản ứng đã dừng chưa?</b>',
      'Số hạt xanh giảm, số hạt cam tăng rồi cả hai <b>giữ gần như không đổi</b> (chỉ dao động nhẹ): hệ đạt <b>trạng thái cân bằng</b>. Lúc này các hạt <b>vẫn tiếp tục chuyển hóa</b> theo cả hai chiều (hạt lóe sáng mỗi lần đổi màu), nhưng số lượt thuận và số lượt nghịch trong mỗi giây bằng nhau: <b>tốc độ phản ứng thuận = tốc độ phản ứng nghịch</b>. Vì thế gọi là <b>cân bằng động</b>, và phản ứng thuận nghịch không xảy ra hoàn toàn. Dù xuất phát từ chất đầu hay từ sản phẩm, hệ đều đi đến cùng một trạng thái cân bằng (ở cùng nhiệt độ).',
      [[S.go || A.t > 0 ? '↺ Làm lại' : '▶ Bắt đầu phản ứng', () => { if (S.go || A.t > 0) reset(); else S.go = true; }, 'pri']]); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Cân bằng động', 'Hóa 11 · Cân bằng hóa học');
    ui.p(P, 'Khung bên trái là 60 hạt chuyển động hỗn loạn. Đồ thị bên phải ghi lại số hạt mỗi loại theo thời gian: đường xanh là chất đầu, đường cam là sản phẩm.');
    ui.note(P, 'Đây là mô hình ngẫu nhiên nên mỗi lần chạy đường đồ thị hơi khác nhau, nhưng luôn tiến về cùng một tỉ lệ (khoảng 20 hạt xanh, 40 hạt cam).');
    Lab.details(P, ANS, 'Ở trạng thái cân bằng: v thuận = v nghịch ≠ 0; nồng độ các chất không đổi theo thời gian.<br>Ví dụ trong chương trình: H₂ + I₂ ⇌ 2HI; N₂ + 3H₂ ⇌ 2NH₃; 2NO₂ ⇌ N₂O₄.');
    reset(); paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt, 0.05);
      ps.forEach(m => { const p = m.position; p.x += m.vx * dt; p.y += m.vy * dt; if (p.x < X0 || p.x > X1) { m.vx *= -1; p.x = clamp(p.x, X0, X1); } if (p.y < Y0 || p.y > Y1) { m.vy *= -1; p.y = clamp(p.y, Y0, Y1); }
        if (S.go && Math.random() < (m.st ? KR : KF) * dt) { setSt(m, 1 - m.st); m.fl = 1; A.ev.push([A.t, m.st]); } m.fl = Math.max(0, m.fl - dt * 2.5); m.scale.setScalar(1 + m.fl * 0.9); });
      const nb = ps.filter(m => m.st).length, na = N - nb;
      if (S.go) { A.t += dt; if (A.t >= A.next && A.t <= TM) { A.next += 0.25; dot(A.t, na, CA); dot(A.t, nb, CB); } A.ev = A.ev.filter(e => e[0] > A.t - 3); }
      const f = A.ev.filter(e => e[1] === 1).length / 3, r = A.ev.filter(e => e[1] === 0).length / 3;
      lb.el.textContent = 'Chất đầu: ' + na + ' hạt · Sản phẩm: ' + nb + ' hạt' + (S.go && A.t > 3 ? ' · thuận ' + Math.round(f) + ' lượt/giây · nghịch ' + Math.round(r) + ' lượt/giây' : ''); } };
  },
});

/* ---------- Thuyết Brønsted – Lowry ---------- */
Lab.register({
  id: 'bronsted-lowry', subject: 'hoa', group: 'Hóa 11 · Sự điện li', icon: '🤝', title: 'Acid cho H⁺, base nhận H⁺', desc: 'Theo thuyết Brønsted – Lowry: quan sát proton H⁺ chuyển từ acid sang base trong HCl + H₂O và NH₃ + H₂O',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { t: 0 }, G = new T.Group(); wall(root); root.add(G);
    const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4; const YM = 6.5, XA = -2.05, XB = 1.9; let hp, hs, sb = [], sa = [];
    const WH = M(0xf4f4f4, 0.4), RED = M(0xd9534a, 0.4);
    function scene() { Lab.clearGroup(G); const k = S.tab;
      if (k === 0) G.add(ball(0.8, M(0x4fbf6a, 0.4), -2.95, YM, 0), ball(0.58, RED, 2.6, YM, 0), ball(0.32, WH, 3.15, YM + 0.55, 0), ball(0.32, WH, 3.15, YM - 0.55, 0));
      else G.add(ball(0.58, RED, -2.75, YM, 0), ball(0.32, WH, -3.3, YM + 0.55, 0), ball(0.6, M(0x4a8fe0, 0.4), 2.6, YM, 0), ball(0.32, WH, 3.15, YM + 0.6, 0), ball(0.32, WH, 3.15, YM - 0.6, 0), ball(0.32, WH, 3.3, YM, 0.3));
      hp = ball(0.32, M(0xffd84a, 0.4)); G.add(hp); hs = txt(G, 'H⁺', 0, 0, 0.34, '#ffd84a');
      const nm = k === 0 ? [['HCl', 'H₂O'], ['Cl⁻', 'H₃O⁺']] : [['H₂O', 'NH₃'], ['OH⁻', 'NH₄⁺']];
      sb = [txt(G, nm[0][0], -2.8, 5.0, 0.5), txt(G, nm[0][1], 2.8, 5.0, 0.5)]; sa = [txt(G, nm[1][0], -2.8, 5.0, 0.5, '#ffd84a'), txt(G, nm[1][1], 2.8, 5.0, 0.5, '#ffd84a')];
      txt(G, 'acid: cho H⁺', -2.8, 4.3, 0.36, '#ffa46a'); txt(G, 'base: nhận H⁺', 2.8, 4.3, 0.36, '#6dc8ff');
      txt(G, k === 0 ? 'HCl + H₂O → H₃O⁺ + Cl⁻' : 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻', 0, 8.35, 0.46, '#ffffff'); noSh(G); }
    const reset = () => { S.go = false; A.t = 0; scene(); };
    function paint() { const k = S.tab;
      lead(hud, paint, S, tabs(S, ['HCl trong nước', 'NH₃ trong nước'], reset), 'Thuyết acid – base của Brønsted – Lowry',
        k === 0 ? 'Khí hydrogen chloride tan vào nước tạo dung dịch dẫn điện tốt. <b>Dự đoán: giữa phân tử HCl và phân tử H₂O, hạt nào được chuyển sang phân tử kia? Sau đó tạo ra những ion nào?</b>'
                : 'Phân tử NH₃ không có nhóm OH, nhưng dung dịch ammonia lại làm quỳ tím hóa xanh. <b>Dự đoán: ion OH⁻ trong dung dịch sinh ra từ đâu?</b>',
        k === 0 ? 'Một <b>proton H⁺</b> chuyển từ HCl sang H₂O, tạo ion <b>H₃O⁺</b> và <b>Cl⁻</b>. HCl <b>cho H⁺</b> nên là <b>acid</b>; H₂O <b>nhận H⁺</b> nên là <b>base</b>. HCl phân li hoàn toàn (mũi tên một chiều): đó là acid mạnh, chất điện li mạnh. Để đơn giản thường viết HCl → H⁺ + Cl⁻.'
                : 'Phân tử <b>H₂O cho một H⁺</b> sang NH₃, tạo <b>NH₄⁺</b> và <b>OH⁻</b>. Ở đây NH₃ nhận H⁺ nên là <b>base</b>, còn H₂O là <b>acid</b>. Chỉ một phần nhỏ phân tử NH₃ phản ứng và ion tạo ra lại kết hợp trở lại (mũi tên hai chiều ⇌): NH₃ là base yếu. So với trường hợp HCl, nước lúc là base, lúc là acid: nước có tính <b>lưỡng tính</b>.',
        [[S.go ? '↺ Xem lại từ đầu' : '▶ Cho hai phân tử gặp nhau', () => { S.go = !S.go; A.t = 0; }, 'pri']]); }
    ctx.view([0, 5.9, 21], [0, 5.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Thuyết Brønsted – Lowry', 'Hóa 11 · Sự điện li');
    ui.p(P, 'Quả cầu vàng là proton H⁺ được chuyển đi. Đỏ: oxygen; trắng: hydrogen; xanh lá: chlorine; xanh dương: nitrogen.');
    ui.note(P, 'Acid là chất cho proton (H⁺), base là chất nhận proton. Thuyết này giải thích được tính base của NH₃, của ion CO₃²⁻… mà không cần nhóm OH trong công thức.');
    Lab.details(P, ANS, 'HCl + H₂O → H₃O⁺ + Cl⁻ (HCl: acid; H₂O: base).<br>NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ (NH₃: base; H₂O: acid).<br>Ví dụ thêm: CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻; HCO₃⁻ vừa cho vừa nhận H⁺ nên lưỡng tính.');
    scene(); paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt; const k = S.tab, c = k === 0 ? 5 : 6.5, ph = S.go ? A.t % c : 0; let u = clamp((ph - 1) / 1.5); if (k === 1 && ph > 4) u = 1 - clamp((ph - 4) / 1.5); u = smooth(u);
      hp.position.set(lerp(XA, XB, u), YM + Math.sin(u * PI) * 0.9, 0.1); hs.position.set(hp.position.x, hp.position.y + 0.62, 0.3); hs.visible = u > 0.03 && u < 0.97;
      const after = u > 0.97; sb.forEach(s => { s.visible = !after; }); sa.forEach(s => { s.visible = after; });
      lb.el.textContent = !S.go ? 'Hai phân tử trước khi gặp nhau' : after ? (k === 0 ? 'Tạo ion H₃O⁺ và Cl⁻' : 'Tạo ion NH₄⁺ và OH⁻') : (k === 1 && ph > 4 ? 'H⁺ quay trở lại: phản ứng thuận nghịch' : 'H⁺ đang chuyển từ acid sang base'); } };
  },
});

/* ---------- Thí nghiệm phun nước của ammonia ---------- */
Lab.register({
  id: 'nh3-phun-nuoc', subject: 'hoa', group: 'Hóa 11 · Nitrogen và sulfur', icon: '⛲', title: 'Ammonia tan trong nước', desc: 'Thí nghiệm "đài phun nước": nước có phenolphthalein phun mạnh vào bình khí NH₃ và chuyển màu hồng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { go: false, show: false }, A = { p: 0, key: -1, t: 0 }, G = new T.Group(), FY = B + 5.3, R = 1.42, TIP = FY - 0.4; wall(root); bench(root); root.add(G);
    const lb = ctx.label('', V(0, 9.75, 0), 'red'); lb.pri = 4;
    const bk = pot(root, [[0, 0], [2.0, 0], [2.1, 0.1], [2.1, 2.4], [2.18, 2.5]], 0, B, CLEAR, 0.5); bk.liq.set(0.08, 1.9);
    const gl = tm(0xcfe8ff, 0.18); root.add(ball(1.5, gl, 0, FY, 0), Lab.cyl(0.34, 1.0, gl, 0, FY - 1.85, 0, 16), Lab.cyl(0.38, 0.4, M(0x8a5a3a, 0.8), 0, FY - 2.15, 0, 16), Lab.cyl(0.07, TIP - B - 0.3, tm(0xdff0ff, 0.55), 0, (TIP + B + 0.3) / 2, 0, 10),
      Lab.cyl(0.1, 6.6, M(0x8a93a8, 0.5), 3.4, B + 3.3, 0, 12), Lab.box(3.2, 0.14, 0.3, M(0x8a93a8, 0.5), 1.95, FY - 1.85, 0, 0.03), Lab.box(1.6, 0.2, 1.4, M(0x8a93a8, 0.5), 3.4, B + 0.1, 0, 0.03));
    const pinkM = new T.MeshBasicMaterial({ color: 0xff5fa8, transparent: true, opacity: 0.72, side: T.DoubleSide, depthWrite: false });
    const drops = Array.from({ length: 34 }, (_, i) => { const m = ball(0.07, bm(0xff5fa8, 0.9)); m.u = i / 34; m.ox = Math.random() * 2 - 1; m.oz = Math.random() * 2 - 1; m.visible = false; root.add(m); return m; });
    ctx.label('khí NH₃', V(-2.3, FY + 0.6, 0)); ctx.label('nước + phenolphthalein', V(-4.4, B + 1.2, 0));
    function pool(p) { Lab.clearGroup(G); if (p < 0.02) return; const th = lerp(0.35, 2.1, p), a = new T.Mesh(new T.SphereGeometry(R, 32, 16, 0, PI * 2, PI - th, th), pinkM), d = new T.Mesh(new T.CircleGeometry(R * Math.sin(th), 32), pinkM); a.position.set(0, FY, 0); d.rotation.x = -PI / 2; d.position.set(0, FY - R * Math.cos(th), 0); G.add(a, d); }
    function paint() { lead(hud, paint, S, [], 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻',
      'Bình cầu úp ngược chứa đầy khí ammonia khô, nối bằng ống thủy tinh xuống chậu nước có pha vài giọt phenolphthalein (không màu). Bơm vài giọt nước vào bình. <b>Dự đoán: nước trong chậu có tự chạy ngược lên bình không? Màu của nước thay đổi thế nào?</b>',
      'Nước <b>phun mạnh lên bình</b> thành tia và <b>chuyển màu hồng</b>. Khí NH₃ <b>tan rất nhiều trong nước</b> (ở điều kiện thường, 1 lít nước hòa tan khoảng 700 lít khí NH₃): chỉ vài giọt nước đã hòa tan gần hết khí, <b>áp suất trong bình giảm đột ngột</b>, áp suất khí quyển đẩy nước từ chậu lên. Dung dịch ammonia có <b>tính base yếu</b> (NH₃ + H₂O ⇌ NH₄⁺ + OH⁻) nên phenolphthalein hóa hồng. NH₃ tan tốt vì phân tử phân cực và tạo được liên kết hydrogen với nước.',
      [[S.go ? '↺ Làm lại' : '▶ Bơm vài giọt nước vào bình', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 6.3, 23], [0, 5.3, 0], { min: 6, max: 60 });
    ui.title(P, 'Thí nghiệm phun nước của ammonia', 'Hóa 11 · Nitrogen và sulfur');
    ui.p(P, 'Thí nghiệm chứng minh tính tan rất lớn của khí NH₃ trong nước và tính base của dung dịch thu được.');
    ui.note(P, 'Bình phải khô và đầy khí NH₃ thì tia nước mới mạnh. Thí nghiệm tương tự với khí HCl cũng tạo tia nước, nhưng phải dùng quỳ tím (hóa đỏ).');
    Lab.details(P, ANS, 'Hiện tượng: nước phun lên bình, dung dịch màu hồng.<br>Giải thích: NH₃ tan nhiều → áp suất trong bình giảm → nước bị đẩy lên; dung dịch có OH⁻ → phenolphthalein hóa hồng.');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; if (S.go) A.p = Math.min(1, A.p + dt / 9); const p = S.go ? A.p : 0, on = p > 0.03 && p < 0.97; bk.liq.set(0.08, lerp(1.9, 1.0, p));
      drops.forEach(m => { m.u = (m.u + dt * 0.9) % 1; m.visible = on; const u = m.u; m.position.set(m.ox * 0.9 * u, TIP + 1.25 * 4 * u * (1 - u) * 0.8 - 0.5 * u, m.oz * 0.9 * u); });
      const key = Math.round(p * 40); if (key !== A.key) { A.key = key; pool(p); }
      lb.el.textContent = !S.go ? 'Bình chứa đầy khí NH₃ khô' : p < 1 ? 'Nước phun lên bình và hóa hồng' : 'NH₃ tan rất nhiều trong nước · dung dịch có tính base'; } };
  },
});

/* ---------- H₂SO₄ đặc ---------- */
Lab.register({
  id: 'h2so4-dac', subject: 'hoa', group: 'Hóa 11 · Nitrogen và sulfur', icon: '⚠️', title: 'H₂SO₄ đặc: háo nước, oxi hóa mạnh', desc: 'Đường hóa than khi gặp H₂SO₄ đặc; đồng tan trong H₂SO₄ đặc, nóng tạo dung dịch màu xanh và khí SO₂',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0, t: 0 }, g0 = new T.Group(), g1 = new T.Group(); wall(root); bench(root); root.add(g0, g1);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4;
    const bk = pot(g0, [[0, 0], [1.5, 0], [1.6, 0.1], [1.6, 2.8], [1.68, 2.9]], 0, B, CLEAR, 0.3); bk.liq.mesh.visible = false;
    const sugM = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }), sugar = Lab.cyl(1.45, 1.0, sugM, 0, B + 0.6, 0, 28), colM = new T.MeshStandardMaterial({ color: 0x15130f, roughness: 1 }), col = Lab.cyl(1.25, 1, colM, 0, B + 1.1, 0, 20), cap = ball(1.25, colM, 0, B + 1.1, 0, 1, 0.45, 1); g0.add(sugar, col, cap);
    const steam = bubbles(g0, 14, 0.14, 0xffffff); steam.ms.forEach(m => { m.material.opacity = 0.35; });
    const tb = big(g1, 0, CLEAR, 1.4, 1.2); tb.liq.set(0.05, 1.5); const cu = Lab.box(0.4, 0.12, 0.34, M(COPPER, 0.5), 0, tb.Y(0.25), 0, 0.03); g1.add(cu); const fl = lamp(g1, 0), bub = bubbles(g1, 14, 0.06);
    g1.add(ball(0.56, M(0xffffff, 0.95), 0, tb.Y(3.75), 0, 1, 0.6, 1), Lab.cyl(0.1, 6.4, M(0x8a93a8, 0.5), 2.8, B + 3.2, 0, 12), Lab.box(2.9, 0.14, 0.3, M(0x8a93a8, 0.5), 1.45, tb.Y(3.1), 0, 0.03), Lab.box(1.6, 0.2, 1.4, M(0x8a93a8, 0.5), 2.8, B + 0.1, 0, 0.03));
    const lc = ctx.label('bông tẩm dung dịch NaOH', V(-3.0, tb.Y(3.75), 0));
    const reset = () => { S.go = false; A.p = 0; };
    function paint() { const k = S.tab;
      lead(hud, paint, S, tabs(S, ['Đường + H₂SO₄ đặc', 'Cu + H₂SO₄ đặc, nóng'], reset), k === 0 ? 'C₁₂H₂₂O₁₁ → 12C + 11H₂O (H₂SO₄ đặc)' : 'Cu + 2H₂SO₄ (đặc) → CuSO₄ + SO₂ + 2H₂O',
        k === 0 ? 'Rót H₂SO₄ đặc vào cốc đựng đường saccharose trắng. <b>Dự đoán: đường sẽ tan ra như khi rót nước vào, hay có hiện tượng khác?</b>'
                : 'Cho mảnh đồng vào dung dịch H₂SO₄ loãng thì không có hiện tượng gì. <b>Dự đoán: nếu thay bằng H₂SO₄ đặc và đun nóng thì sao?</b>',
        k === 0 ? 'Đường <b>chuyển vàng, nâu rồi đen</b>; sau đó một khối than xốp màu đen <b>trào lên khỏi cốc</b>, cốc nóng lên và bốc hơi. H₂SO₄ đặc <b>háo nước</b>: nó lấy hydrogen và oxygen của đường (theo tỉ lệ của nước), để lại carbon: C₁₂H₂₂O₁₁ → 12C + 11H₂O. Một phần carbon bị H₂SO₄ đặc oxi hóa: C + 2H₂SO₄ → CO₂ + 2SO₂ + 2H₂O; khí sinh ra đẩy khối than phồng lên. Vì thế H₂SO₄ đặc gây <b>bỏng nặng</b>; khi pha loãng phải <b>rót từ từ acid vào nước</b>, tuyệt đối không làm ngược lại.'
                : 'Đồng tan dần, dung dịch chuyển <b>màu xanh</b> (CuSO₄), có khí <b>SO₂</b> mùi hắc thoát ra và được giữ lại bằng bông tẩm dung dịch NaOH. H₂SO₄ đặc có <b>tính oxi hóa mạnh</b>: S⁺⁶ bị khử xuống S⁺⁴ (SO₂), nên oxi hóa được cả kim loại đứng sau hydrogen như Cu, và sản phẩm khử không phải là H₂. Trong thực tế màu xanh thấy rõ nhất sau khi để nguội và pha loãng.',
        [[S.go ? '↺ Làm lại' : k === 0 ? '▶ Rót H₂SO₄ đặc vào đường' : '▶ Đun nóng ống nghiệm', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 6.5, 25], [0, 5.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Tính chất của H₂SO₄ đặc', 'Hóa 11 · Nitrogen và sulfur');
    ui.p(P, 'Hai thí nghiệm cho thấy H₂SO₄ đặc khác hẳn H₂SO₄ loãng: tính háo nước và tính oxi hóa mạnh.');
    ui.note(P, 'An toàn: cả hai thí nghiệm sinh khí SO₂ độc, phải làm trong tủ hút, đeo kính và găng tay. H₂SO₄ đặc, nguội làm thụ động hóa Al, Fe, Cr.');
    Lab.details(P, ANS, 'Đường: hóa đen, trào lên (tính háo nước; C + 2H₂SO₄ đặc → CO₂ + 2SO₂ + 2H₂O).<br>Đồng: Cu⁰ → Cu⁺² (chất khử); S⁺⁶ → S⁺⁴ (chất oxi hóa).');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; if (S.go) A.p = Math.min(1, A.p + dt / 11); const p = S.go ? A.p : 0, k = S.tab; g0.visible = k === 0; g1.visible = k === 1; lc.el.style.display = k === 1 ? '' : 'none';
      if (k === 0) { sugM.color.copy(p < 0.2 ? mixc(0xffffff, 0xc9973a, p / 0.2) : mixc(0xc9973a, 0x15130f, (p - 0.2) / 0.2)); const hgt = smooth(clamp((p - 0.35) / 0.65)) * 3.6; col.visible = cap.visible = hgt > 0.05; col.scale.y = Math.max(hgt, 0.01); col.position.y = B + 1.1 + hgt / 2; cap.position.y = B + 1.1 + hgt; steam.step(dt * 0.5, p > 0.3 ? 1 : 0, 0, B + 1.3 + hgt, B + 3.4 + hgt, 0.8, 0.8);
        lb.el.textContent = !S.go ? 'Đường saccharose trắng trong cốc' : p < 0.4 ? 'Đường chuyển vàng, nâu rồi đen' : p < 1 ? 'Khối than xốp trào lên, bốc hơi nóng' : 'H₂SO₄ đặc lấy nước của đường, để lại carbon'; }
      else { fl.visible = S.go; fl.flick(A.t); tint(tb, CLEAR, 0x2f8cff, p); cu.scale.setScalar(lerp(1, 0.35, p)); bub.step(dt, S.go && p < 1 ? 1 : 0, 0, tb.Y(0.3), tb.Y(1.5), 0.3);
        lb.el.textContent = !S.go ? 'Mảnh đồng trong H₂SO₄ đặc, chưa đun' : p < 1 ? 'Đồng tan dần, có khí SO₂, dung dịch xanh dần' : 'Dung dịch CuSO₄ màu xanh · khí SO₂ bị bông giữ lại'; } } };
  },
});

/* ---------- Đồng tác dụng với HNO₃ ---------- */
Lab.register({
  id: 'cu-hno3', subject: 'hoa', group: 'Hóa 11 · Nitrogen và sulfur', icon: '🟤', title: 'Đồng tác dụng với HNO₃', desc: 'HNO₃ đặc tạo khí NO₂ nâu đỏ; HNO₃ loãng tạo khí NO không màu, hóa nâu khi gặp không khí',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, go: false, show: false }, A = { p: 0, t: 0 }; wall(root); bench(root);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4;
    const tb = big(root, 0, CLEAR, 0, 1.3); tb.liq.set(0.05, 1.4); const cu = Lab.box(0.42, 0.12, 0.36, M(COPPER, 0.5), 0, tb.Y(0.25), 0, 0.03), inM = bm(BROWN, 0), outM = bm(BROWN, 0), gin = Lab.cyl(0.42 * tb.s, tb.Y(3.6) - tb.Y(1.4), inM, 0, (tb.Y(3.6) + tb.Y(1.4)) / 2, 0, 20); root.add(cu, gin);
    const cloud = [[0, 0.35, 0.6], [-0.45, 0.85, 0.55], [0.5, 0.95, 0.6], [0, 1.45, 0.65]].map(c => { const m = ball(c[2], outM, c[0], tb.Y(3.7) + c[1], 0); root.add(m); return m; }), bub = bubbles(root, 16, 0.06);
    function paint() { lead(hud, paint, S, [['HNO₃ đặc', () => { S.k = 0; S.go = false; S.show = false; A.p = 0; }, S.k === 0 ? 'on' : ''], ['HNO₃ loãng', () => { S.k = 1; S.go = false; S.show = false; A.p = 0; }, S.k === 1 ? 'on' : '']],
      S.k === 0 ? 'Cu + 4HNO₃ (đặc) → Cu(NO₃)₂ + 2NO₂ + 2H₂O' : '3Cu + 8HNO₃ (loãng) → 3Cu(NO₃)₂ + 2NO + 4H₂O',
      'Thả mảnh đồng vào ống nghiệm đựng dung dịch nitric acid ' + (S.k === 0 ? 'đặc' : 'loãng') + '. <b>Dự đoán: có khí thoát ra không, khí màu gì? Hiện tượng với acid đặc và acid loãng có giống nhau không?</b>',
      'Với HNO₃ <b>đặc</b>: khí <b>màu nâu đỏ (NO₂)</b> thoát ra mạnh ngay trong ống, dung dịch chuyển màu xanh. Với HNO₃ <b>loãng</b>: khí trong ống <b>không màu (NO)</b>, lên đến miệng ống gặp oxygen của không khí mới hóa nâu: 2NO + O₂ → 2NO₂. HNO₃ là acid có <b>tính oxi hóa mạnh</b>: N⁺⁵ bị khử (xuống N⁺⁴ trong NO₂ hoặc N⁺² trong NO), nên hòa tan được đồng và <b>không giải phóng H₂</b>. Các oxide của nitrogen đều độc và là nguyên nhân gây mưa acid, nên thí nghiệm phải làm trong tủ hút.',
      [[S.go ? '↺ Làm lại' : '▶ Thả mảnh đồng vào acid', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 6.5, 25], [0, 5.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Tính oxi hóa của HNO₃', 'Hóa 11 · Nitrogen và sulfur');
    ui.p(P, 'So sánh sản phẩm khử của HNO₃ đặc và HNO₃ loãng khi tác dụng với cùng một kim loại là đồng.');
    ui.note(P, 'HNO₃ đặc, nguội làm thụ động hóa Al, Fe, Cr. HNO₃ không hòa tan được Au và Pt.');
    Lab.details(P, ANS, 'Đặc: Cu⁰ → Cu⁺² + 2e; N⁺⁵ + 1e → N⁺⁴ (NO₂ nâu đỏ).<br>Loãng: Cu⁰ → Cu⁺² + 2e; N⁺⁵ + 3e → N⁺² (NO không màu, hóa nâu trong không khí).');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; if (S.go) A.p = Math.min(1, A.p + dt / 10); const p = S.go ? A.p : 0, d = S.k === 0, run = S.go && p < 1;
      tint(tb, CLEAR, d ? 0x2f9f7a : 0x2f8cff, p); cu.scale.setScalar(lerp(1, 0.35, p)); bub.step(dt * (d ? 1.4 : 0.8), run ? (d ? 1 : 0.5) : 0, 0, tb.Y(0.3), tb.Y(1.4), 0.32);
      inM.opacity = d ? smooth(clamp(p * 3)) * 0.6 : 0; gin.visible = inM.opacity > 0.02; outM.opacity = smooth(clamp(p * 2.5 - 0.3)) * (d ? 0.5 : 0.38); cloud.forEach((m, i) => { m.visible = outM.opacity > 0.02; m.position.x = [0, -0.45, 0.5, 0][i] + Math.sin(A.t * 0.8 + i) * 0.12; });
      lb.el.textContent = !S.go ? 'Dung dịch HNO₃ ' + (d ? 'đặc' : 'loãng') + ' và mảnh đồng' : d ? 'Khí nâu đỏ NO₂ đầy ống, dung dịch chuyển xanh' : 'Khí trong ống không màu (NO), ra miệng ống mới hóa nâu'; } };
  },
});

/* ---------- Hình dạng phân tử hydrocarbon ---------- */
Lab.register({
  id: 'hinh-dang-hydrocarbon', subject: 'hoa', group: 'Hóa 11 · Hydrocarbon', icon: '🔷', title: 'Hình dạng phân tử CH₄, C₂H₄, C₂H₂, C₆H₆', desc: 'Mô hình quả cầu – que xoay được: tứ diện, phẳng, thẳng hàng, lục giác đều và góc liên kết tương ứng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, spin: true, show: false }, A = { a: 0.5 }, G = new T.Group(), F = new T.Group(); wall(root); root.add(G, F); G.position.set(0, 6.3, 0);
    const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const CM = M(0x3a4152, 0.45), HM = M(0xf4f4f4, 0.45), SM = M(0xaab2c4, 0.5), q = 1 / Math.sqrt(3), c6 = (r, k) => [r * Math.cos((30 + 60 * k) * PI / 180), r * Math.sin((30 + 60 * k) * PI / 180), 0];
    const MOL = [
      { at: [['C', 0, 0, 0], ...[[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => ['H', v[0] * q * 1.7, v[1] * q * 1.7, v[2] * q * 1.7])], bd: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], s: 1.35, info: 'Methane: tứ diện đều · góc HCH = 109,5°' },
      { at: [['C', -0.75, 0, 0], ['C', 0.75, 0, 0], ['H', -1.55, 1.35, 0], ['H', -1.55, -1.35, 0], ['H', 1.55, 1.35, 0], ['H', 1.55, -1.35, 0]], bd: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]], s: 1.3, info: 'Ethylene: sáu nguyên tử đồng phẳng · góc ≈ 120°' },
      { at: [['C', -0.68, 0, 0], ['C', 0.68, 0, 0], ['H', -2.1, 0, 0], ['H', 2.1, 0, 0]], bd: [[0, 1, 3], [0, 2, 1], [1, 3, 1]], s: 1.35, info: 'Acetylene: bốn nguyên tử thẳng hàng · góc 180°' },
      { at: [...[0, 1, 2, 3, 4, 5].map(k => ['C', ...c6(1.45, k)]), ...[0, 1, 2, 3, 4, 5].map(k => ['H', ...c6(2.6, k)])], bd: [...[0, 1, 2, 3, 4, 5].map(k => [k, (k + 1) % 6, 1]), ...[0, 1, 2, 3, 4, 5].map(k => [k, k + 6, 1])], s: 1.0, ring: true, info: 'Benzene: lục giác đều, 12 nguyên tử đồng phẳng · góc 120°' }];
    const QA = [
      ['Methane CH₄ có bốn liên kết C–H. <b>Dự đoán: bốn nguyên tử H nằm trên cùng một mặt phẳng (như bốn đỉnh hình vuông) hay phân bố đều trong không gian?</b>', 'Bốn nguyên tử H ở bốn đỉnh của một <b>tứ diện đều</b>, nguyên tử C ở tâm; các góc HCH đều bằng <b>109,5°</b>. Alkane chỉ có <b>liên kết đơn (liên kết σ)</b> bền vững nên khá trơ ở điều kiện thường; phản ứng đặc trưng là phản ứng thế. Mọi nguyên tử carbon trong alkane đều có dạng tứ diện này, nên mạch carbon có dạng gấp khúc chứ không thẳng.'],
      ['Ethylene CH₂=CH₂ có một liên kết đôi C=C. <b>Dự đoán: khi mô hình quay, có lúc nào cả sáu nguyên tử trông như nằm trên một đường thẳng không? Điều đó nói gì về hình dạng phân tử?</b>', 'Có: khi nhìn nghiêng, cả sáu nguyên tử chập lại, chứng tỏ chúng nằm trên <b>cùng một mặt phẳng</b>; các góc liên kết khoảng <b>120°</b>. Liên kết đôi gồm <b>một liên kết σ bền và một liên kết π kém bền</b>. Liên kết π dễ bị phá vỡ nên alkene dễ tham gia <b>phản ứng cộng</b> (làm mất màu nước bromine) và phản ứng trùng hợp.'],
      ['Acetylene CH≡CH có một liên kết ba. <b>Dự đoán: bốn nguyên tử xếp thành hình gì?</b>', 'Bốn nguyên tử nằm trên <b>một đường thẳng</b>, góc liên kết <b>180°</b>. Liên kết ba gồm <b>một liên kết σ và hai liên kết π</b>, nên alkyne cũng dễ cộng như alkene (cộng được hai lần). Nguyên tử H gắn với carbon mang liên kết ba ở đầu mạch khá linh động: alk-1-yne tạo kết tủa với dung dịch AgNO₃ trong NH₃.'],
      ['Benzene C₆H₆ có vòng sáu carbon. <b>Dự đoán: vòng này phẳng hay gấp khúc? Sáu liên kết carbon – carbon có dài bằng nhau không?</b>', 'Sáu nguyên tử C tạo thành <b>lục giác đều</b>, cả 12 nguyên tử nằm trên một mặt phẳng, các góc liên kết <b>120°</b>. Sáu liên kết carbon – carbon <b>dài bằng nhau</b>, trung gian giữa liên kết đơn và liên kết đôi; vòng tròn trong lục giác biểu diễn <b>hệ liên kết π chung cho cả vòng</b>. Hệ này làm vòng benzene bền: benzene <b>dễ thế, khó cộng</b> và không làm mất màu nước bromine.']];
    function scene() { Lab.clearGroup(G); Lab.clearGroup(F); const m = MOL[S.tab], p = i => V(m.at[i][1], m.at[i][2], m.at[i][3]);
      m.at.forEach(a => G.add(ball(a[0] === 'C' ? 0.42 : 0.27, a[0] === 'C' ? CM : HM, a[1], a[2], a[3])));
      m.bd.forEach(b => { const a = p(b[0]), c = p(b[1]), offs = b[2] === 1 ? [0] : b[2] === 2 ? [-0.14, 0.14] : [-0.19, 0, 0.19]; offs.forEach(o => stick(G, a.clone().add(V(0, o, 0)), c.clone().add(V(0, o, 0)), b[2] === 1 ? 0.09 : 0.065, SM)); });
      if (m.ring) G.add(new T.Mesh(new T.TorusGeometry(0.9, 0.05, 8, 48), M(0xffd84a, 0.5)));
      G.scale.setScalar(m.s); txt(F, m.info, 0, 3.75, 0.42, '#ffd84a'); noSh(G); }
    function paint() { const qa = QA[S.tab];
      lead(hud, paint, S, tabs(S, ['CH₄', 'C₂H₄', 'C₂H₂', 'C₆H₆'], scene), 'Hình dạng phân tử hydrocarbon', qa[0], qa[1], [[S.spin ? '⏸ Dừng quay' : '▶ Cho quay tiếp', () => { S.spin = !S.spin; }, '']]); }
    ctx.view([0, 5.9, 21], [0, 5.7, 0], { min: 6, max: 60 });
    ui.title(P, 'Hình dạng phân tử hydrocarbon', 'Hóa 11 · Hydrocarbon');
    ui.p(P, 'Quả cầu sẫm là carbon, quả cầu trắng là hydrogen. Hai que song song là liên kết đôi, ba que là liên kết ba. Kéo chuột để tự xoay mô hình.');
    ui.note(P, 'Hình dạng phân tử và loại liên kết (σ, π) quyết định phản ứng đặc trưng: alkane thế; alkene, alkyne cộng; benzene dễ thế, khó cộng.');
    Lab.details(P, ANS, 'CH₄: tứ diện đều, 109,5°. C₂H₄: phẳng, ≈ 120°. C₂H₂: thẳng, 180°. C₆H₆: lục giác đều phẳng, 120°.');
    scene(); paint();
    return { hudOnly: true, update(dt) { if (S.spin) A.a += dt * 0.5; G.rotation.set(0.28, A.a, 0); lb.el.textContent = ['Methane CH₄', 'Ethylene C₂H₄', 'Acetylene C₂H₂', 'Benzene C₆H₆'][S.tab]; } };
  },
});

/* ---------- Đồng phân hình học ---------- */
Lab.register({
  id: 'dong-phan-hinh-hoc', subject: 'hoa', group: 'Hóa 11 · Hydrocarbon', icon: '🔀', title: 'Đồng phân hình học cis – trans', desc: 'Liên kết đôi C=C không quay tự do nên but-2-ene có hai dạng cis và trans; liên kết đơn C–C của butane thì quay tự do',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { t: 0, a: 0, key: '' }, G = new T.Group(); wall(root); root.add(G);
    const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const CM = M(0x3a4152, 0.45), HM = M(0xf4f4f4, 0.45), SM = M(0xaab2c4, 0.5), RM = M(0x4a8fe0, 0.45);
    const sub = (g, c, p, me) => { stick(g, c, p, 0.08, SM); g.add(ball(me ? 0.5 : 0.27, me ? RM : HM, p.x, p.y, p.z)); if (me) txt(g, 'CH₃', p.x, p.y, 0.3, '#ffffff', p.z + 0.6).material.depthTest = false; };
    function alkene(x, trans, a) { const g = new T.Group(), c1 = V(-0.72, 0, 0), c2 = V(0.72, 0, 0); g.add(ball(0.4, CM, c1.x, 0, 0), ball(0.4, CM, c2.x, 0, 0)); [-0.14, 0.14].forEach(o => stick(g, V(c1.x, o, 0), V(c2.x, o, 0), 0.065, SM));
      sub(g, c1, V(-1.6, 1.4, 0), true); sub(g, c1, V(-1.6, -1.4, 0), false); const up = V(1.6, 1.4 * Math.cos(a), 1.4 * Math.sin(a)), dn = V(1.6, -1.4 * Math.cos(a), -1.4 * Math.sin(a)); sub(g, c2, up, !trans); sub(g, c2, dn, trans);
      g.position.set(x, 6.7, 0); g.rotation.x = 0.3; g.scale.setScalar(1.15); G.add(g); }
    function alkane(a) { const g = new T.Group(), c1 = V(-0.78, 0, 0), c2 = V(0.78, 0, 0); g.add(ball(0.4, CM, c1.x, 0, 0), ball(0.4, CM, c2.x, 0, 0)); stick(g, c1, c2, 0.09, SM);
      [90, 210, 330].forEach((d, i) => { const f = d * PI / 180; sub(g, c1, V(-1.35, 1.45 * Math.sin(f), 1.45 * Math.cos(f)), i === 0); const f2 = f + PI + a; sub(g, c2, V(1.35, 1.45 * Math.sin(f2), 1.45 * Math.cos(f2)), i === 0); });
      g.position.set(0, 6.5, 0); g.rotation.set(0.3, -0.35, 0); g.scale.setScalar(1.35); G.add(g); }
    function scene() { Lab.clearGroup(G);
      if (S.tab === 0) { alkene(-4.3, false, A.a); alkene(4.3, true, A.a); txt(G, 'cis-but-2-ene', -4.3, 4.35, 0.44, '#ffd84a'); txt(G, 'sôi ở 3,7 °C', -4.3, 3.8, 0.34, '#cfd6ea'); txt(G, 'trans-but-2-ene', 4.3, 4.35, 0.44, '#ffd84a'); txt(G, 'sôi ở 0,9 °C', 4.3, 3.8, 0.34, '#cfd6ea'); }
      else { alkane(A.a); txt(G, 'butane CH₃–CH₂–CH₂–CH₃', 0, 3.9, 0.44, '#ffd84a'); } noSh(G); }
    const reset = () => { S.go = false; A.t = 0; A.a = 0; };
    function paint() { const k = S.tab;
      lead(hud, paint, S, tabs(S, ['But-2-ene (có C=C)', 'Butane (chỉ có C–C)'], reset), k === 0 ? 'CH₃–CH=CH–CH₃' : 'CH₃–CH₂–CH₂–CH₃',
        k === 0 ? 'Hai mô hình đều có công thức cấu tạo CH₃–CH=CH–CH₃. <b>Dự đoán: nếu xoay một đầu phân tử quanh liên kết đôi C=C thì mô hình bên trái có biến thành mô hình bên phải được không? Đây là một chất hay hai chất?</b>'
                : 'Bây giờ thử với butane, chỉ có liên kết đơn. <b>Dự đoán: một đầu phân tử có xoay được quanh liên kết đơn C–C ở giữa không? Butane có đồng phân cis – trans không?</b>',
        k === 0 ? 'Liên kết đôi C=C <b>không cho hai đầu quay tự do</b> (muốn quay phải phá vỡ liên kết π), nên hai cách sắp xếp là <b>hai chất khác nhau</b>: <b>cis</b>-but-2-ene (hai nhóm CH₃ ở cùng một phía của liên kết đôi) và <b>trans</b>-but-2-ene (ở hai phía khác nhau), có nhiệt độ sôi khác nhau. Đó là <b>đồng phân hình học</b>. Điều kiện: mỗi nguyên tử carbon của liên kết đôi phải liên kết với <b>hai nguyên tử hoặc nhóm nguyên tử khác nhau</b>; vì vậy but-1-ene CH₂=CH–CH₂–CH₃ không có đồng phân hình học.'
                : 'Hai đầu phân tử <b>quay tự do</b> quanh liên kết đơn C–C; các dạng này chuyển đổi liên tục cho nhau nên chỉ là <b>một chất</b>. Alkane <b>không có đồng phân hình học</b>. So sánh hai trường hợp cho thấy chính liên kết đôi cứng nhắc là nguyên nhân tạo ra đồng phân cis – trans.',
        [[k === 0 ? '▶ Thử xoay một đầu quanh C=C' : S.go ? '⏸ Dừng xoay' : '▶ Xoay một đầu quanh C–C', () => { if (k === 0) { S.go = true; A.t = 0; } else S.go = !S.go; }, 'pri']]); }
    ctx.view([0, 5.9, 22], [0, 5.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Đồng phân hình học', 'Hóa 11 · Hydrocarbon');
    ui.p(P, 'Quả cầu xanh là nhóm CH₃, quả cầu trắng là H, quả cầu sẫm là hai nguyên tử carbon ở giữa mạch.');
    ui.note(P, 'Chất béo không no trong tự nhiên chủ yếu ở dạng cis; chất béo dạng trans sinh ra khi chế biến công nghiệp và không tốt cho tim mạch.');
    Lab.details(P, ANS, 'cis: hai nhóm thế giống nhau ở cùng phía liên kết đôi; trans: ở khác phía.<br>Có đồng phân hình học: but-2-ene, pent-2-ene. Không có: ethylene, propene, but-1-ene, 2-methylpropene.');
    scene(); paint();
    return { hudOnly: true, update(dt) { if (S.go) A.t += dt; if (S.tab === 0) { A.a = S.go ? 0.45 * Math.sin(A.t * 7) * Math.exp(-A.t * 1.1) : 0; if (S.go && A.t > 4) S.go = false; } else if (S.go) A.a += dt * 1.3;
      const key = S.tab + '|' + A.a.toFixed(3); if (key !== A.key) { A.key = key; scene(); }
      lb.el.textContent = S.tab === 0 ? (S.go ? 'Liên kết đôi cứng: xoay một chút rồi bật trở lại' : 'Hai chất khác nhau có cùng công thức cấu tạo') : (S.go ? 'Liên kết đơn: hai đầu quay tự do' : 'Butane: mọi liên kết đều là liên kết đơn'); } };
  },
});

/* ---------- Alcohol – Phenol ---------- */
Lab.register({
  id: 'thi-nghiem-alcohol-phenol', subject: 'hoa', group: 'Hóa 11 · Alcohol – Phenol', icon: '🧪', title: 'Phản ứng của alcohol và phenol', desc: 'Bốn thí nghiệm: ethanol với sodium, ethanol với CuO nung nóng, glycerol với Cu(OH)₂, phenol với nước bromine',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0, t: 0 }, g = [0, 1, 2, 3].map(() => { const x = new T.Group(); root.add(x); return x; }); wall(root); bench(root);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4;
    /* 0: ethanol + Na */
    const t0 = big(g[0], 0, CLEAR); t0.liq.set(0.05, 2.2); const na = ball(0.2, M(0xc9ced6, 0.35), 0, t0.Y(0.42), 0); g[0].add(na); const b0 = bubbles(g[0], 14, 0.055);
    /* 1: ethanol + CuO */
    const fl = lamp(g[1], -3.6), t1 = big(g[1], 2.6, CLEAR); t1.liq.set(0.05, 1.8); const wM = new T.MeshStandardMaterial({ color: COPPER, roughness: 0.5, metalness: 0.5 }), W = new T.Group(); W.add(Lab.cyl(0.05, 3.0, wM, 0, 1.85, 0, 8), Lab.cyl(0.17, 0.8, wM, 0, 0, 0, 14)); g[1].add(W);
    /* 2: Cu(OH)₂ + ethanol / glycerol */
    const t2 = [-2.6, 2.6].map(x => { const t = big(g[2], x, CLEAR); t.liq.set(0.05, 1.5); t.ly = layer(g[2], t, 0x4aa8ff, 0.55); return t; }); txt(g[2], '+ ethanol', -2.6, t2[0].Y(4.0), 0.42, '#cfd6ea'); txt(g[2], '+ glycerol', 2.6, t2[0].Y(4.0), 0.42, '#cfd6ea');
    /* 3: phenol + Br₂ */
    const t3 = big(g[3], 0, CLEAR, 0, 1.25); t3.liq.set(0.05, 1.6); t3.ly = layer(g[3], t3, 0xffffff, 0.7); const dr = Lab.cyl(0.1, 1.2, tm(0xe8872a, 0.8), 0, t3.Y(4.5), 0, 10), drop = ball(0.09, bm(0xe8872a)); g[3].add(dr, Lab.cyl(0.2, 0.45, M(0x2b3350, 0.7), 0, t3.Y(5.15), 0, 12), drop);
    g.forEach(noSh);
    const TX = [
      ['2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂', 'Cho một mẩu sodium nhỏ vào ống nghiệm đựng ethanol khan. <b>Dự đoán: có phản ứng không? Mạnh hơn hay êm dịu hơn so với khi cho sodium vào nước?</b>', 'Mẩu sodium <b>chìm xuống</b> (nặng hơn ethanol), tan dần và có <b>bọt khí H₂</b> thoát ra đều, êm dịu hơn nhiều so với phản ứng với nước. Nguyên tử H trong nhóm –OH của alcohol <b>linh động</b> nên bị kim loại kiềm thay thế, nhưng kém linh động hơn H của nước. Alcohol không phản ứng với dung dịch NaOH.', '▶ Thả mẩu sodium vào ethanol'],
      ['CH₃CH₂OH + CuO → CH₃CHO + Cu + H₂O (t°)', 'Hơ nóng sợi dây đồng trên ngọn lửa đèn cồn đến khi phủ một lớp CuO màu đen, rồi nhúng ngay vào ethanol. <b>Dự đoán: màu của sợi dây thay đổi thế nào?</b>', 'Sợi dây từ <b>màu đen trở lại màu đỏ</b> của đồng, đồng thời có mùi xốc của acetaldehyde. CuO đã oxi hóa ethanol: <b>alcohol bậc I</b> bị oxi hóa không hoàn toàn thành <b>aldehyde</b>; <b>alcohol bậc II</b> thành <b>ketone</b>; alcohol bậc III không bị CuO oxi hóa.', '▶ Hơ nóng dây đồng rồi nhúng vào ethanol'],
      ['2C₃H₅(OH)₃ + Cu(OH)₂ → [C₃H₅(OH)₂O]₂Cu + 2H₂O', 'Hai ống nghiệm đều có kết tủa Cu(OH)₂ màu xanh nhạt. Thêm ethanol vào ống trái, glycerol vào ống phải rồi lắc nhẹ. <b>Dự đoán: kết tủa ở ống nào tan?</b>', 'Ống ethanol: <b>không thay đổi</b>. Ống glycerol: kết tủa tan, tạo dung dịch <b>màu xanh lam đậm</b>. Đây là phản ứng đặc trưng của <b>polyalcohol có các nhóm –OH liền kề</b> (glycerol, ethylene glycol), dùng để phân biệt chúng với alcohol đơn chức.', '▶ Thêm ethanol và glycerol'],
      ['C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ + 3HBr', 'Nhỏ nước bromine (màu vàng da cam) vào dung dịch phenol. <b>Dự đoán: nước bromine có mất màu không? Có chất rắn xuất hiện không?</b>', 'Nước bromine <b>mất màu</b> và xuất hiện <b>kết tủa trắng</b> 2,4,6-tribromophenol. Nhóm –OH làm vòng benzene của phenol <b>dễ thế hơn benzene</b> (benzene không phản ứng với nước bromine). Ngược lại, vòng benzene làm H của nhóm –OH linh động hơn: phenol có <b>tính acid yếu</b>, tan được trong dung dịch NaOH, điều mà alcohol không làm được.', '▶ Nhỏ nước bromine vào phenol']];
    const reset = () => { S.go = false; A.p = 0; };
    function paint() { const x = TX[S.tab]; lead(hud, paint, S, tabs(S, ['Ethanol + Na', 'Ethanol + CuO', 'Glycerol + Cu(OH)₂', 'Phenol + Br₂'], reset), x[0], x[1], x[2], [[S.go ? '↺ Làm lại' : x[3], () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 6.5, 25], [0, 5.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Thí nghiệm về alcohol và phenol', 'Hóa 11 · Alcohol – Phenol');
    ui.p(P, 'Bốn thí nghiệm ứng với bốn tính chất: H linh động của nhóm –OH, phản ứng oxi hóa không hoàn toàn, tính chất riêng của polyalcohol, ảnh hưởng qua lại giữa nhóm –OH và vòng benzene trong phenol.');
    ui.note(P, 'Phenol độc và gây bỏng da; nước bromine độc. Chỉ làm với lượng nhỏ, có găng tay và kính bảo hộ.');
    Lab.details(P, ANS, 'Na: sủi bọt khí H₂ êm dịu. CuO: dây đen → đỏ, tạo CH₃CHO. Cu(OH)₂: chỉ glycerol tạo dung dịch xanh lam đậm. Br₂: phenol tạo kết tủa trắng, mất màu bromine.');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; if (S.go) A.p = Math.min(1, A.p + dt / 10); const p = S.go ? A.p : 0, k = S.tab, run = S.go && p < 1; g.forEach((x, i) => { x.visible = i === k; });
      if (k === 0) { na.visible = S.go; na.scale.setScalar(lerp(1, 0.3, p)); b0.step(dt, run ? 0.8 : 0, 0, t0.Y(0.5), t0.Y(2.2), 0.25); lb.el.textContent = !S.go ? 'Ethanol khan trong ống nghiệm' : p < 1 ? 'Sodium chìm, tan dần, sủi bọt khí đều' : 'Khí thoát ra là hydrogen'; }
      else if (k === 1) { const u1 = smooth(clamp((p - 0.35) / 0.15)), u2 = smooth(clamp((p - 0.5) / 0.15)); W.position.set(lerp(-3.6, 2.6, u1), lerp(B + 2.5, t1.Y(4.6), u1) + (t1.Y(1.0) - t1.Y(4.6)) * u2, 0); fl.flick(A.t);
        wM.color.copy(p < 0.35 ? mixc(COPPER, 0x1a1a1a, p / 0.3) : mixc(0x1a1a1a, COPPER, (p - 0.68) / 0.25)); lb.el.textContent = !S.go ? 'Dây đồng màu đỏ, đèn cồn, ống ethanol' : p < 0.35 ? 'Hơ nóng: dây đồng phủ lớp CuO màu đen' : p < 0.68 ? 'Nhúng ngay dây còn nóng vào ethanol' : 'Dây trở lại màu đỏ của đồng'; }
      else if (k === 2) { t2.forEach((t, i) => { t.liq.set(0.05, lerp(1.5, 2.2, smooth(clamp(p * 4)))); const q = i ? smooth(clamp((p - 0.25) / 0.6)) : 0; setOp(t.ly, 0.95 * (1 - q)); tint(t, CLEAR, 0x2743d6, q); }); lb.el.textContent = !S.go ? 'Hai ống đều có kết tủa Cu(OH)₂ xanh nhạt' : p < 1 ? 'Lắc nhẹ hai ống…' : 'Chỉ ống glycerol tạo dung dịch xanh lam đậm'; }
      else { const q = smooth(clamp((p - 0.15) / 0.7)); drop.visible = S.go && p < 0.6; drop.position.set(0, lerp(t3.Y(3.95), t3.Y(1.7), (A.t * 1.6) % 1), 0); tint(t3, CLEAR, 0xf6f6f6, q, 0.3, 0.6); setOp(t3.ly, q * 0.95); t3.ly.scale.y = 0.3 + 0.7 * q; lb.el.textContent = !S.go ? 'Dung dịch phenol không màu' : p < 1 ? 'Mỗi giọt bromine rơi xuống đều mất màu, dung dịch vẩn đục' : 'Kết tủa trắng 2,4,6-tribromophenol'; } } };
  },
});

/* ---------- Aldehyde – Ketone ---------- */
Lab.register({
  id: 'nhan-biet-aldehyde-ketone', subject: 'hoa', group: 'Hóa 11 · Hợp chất carbonyl', icon: '🪞', title: 'Phân biệt aldehyde và ketone', desc: 'Acetaldehyde và acetone với thuốc thử Tollens (tráng bạc), Cu(OH)₂ trong kiềm (kết tủa đỏ gạch) và phản ứng iodoform',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0 }; wall(root); bench(root);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4;
    const POS = [[1, 0], [1, 0], [1, 1]], START = [CLEAR, 0x4a90ff, 0xe2b45a], LCOL = [0, 0xb5402a, 0xf2e04a], NAME = ['Lớp bạc sáng bóng', 'Kết tủa đỏ gạch Cu₂O', 'Kết tủa vàng nhạt CHI₃'];
    const tb = [-2.7, 2.7].map((x, i) => { const t = big(root, x, CLEAR); t.liq.set(0.05, 1.9); t.ly = layer(root, t, 0xffffff, 0.5);
      t.ag = new T.Mesh(new T.CylinderGeometry(0.435 * t.s, 0.435 * t.s, t.Y(1.9) - t.Y(0.5), 28, 1, true), new T.MeshStandardMaterial({ color: 0xf2f5f9, roughness: 0.25, metalness: 0.25, emissive: 0x6f7885, transparent: true, opacity: 0, side: T.DoubleSide })); t.ag.position.set(x, (t.Y(1.9) + t.Y(0.5)) / 2, 0); t.ag.visible = false; root.add(t.ag);
      const s = Lab.textSprite(i ? 'acetone CH₃COCH₃' : 'acetaldehyde CH₃CHO', { size: 0.4, color: '#cfd6ea' }); s.position.set(x, t.Y(4.05), 0.2); root.add(s); return t; });
    const TX = [
      ['CH₃CHO + 2[Ag(NH₃)₂]OH → CH₃COONH₄ + 2Ag↓ + 3NH₃ + H₂O', 'Hai ống nghiệm đựng thuốc thử Tollens (dung dịch AgNO₃ trong NH₃). Thêm acetaldehyde vào ống trái, acetone vào ống phải rồi ngâm trong nước nóng. <b>Dự đoán: ống nào xuất hiện lớp bạc sáng bóng trên thành ống?</b>', 'Chỉ ống <b>acetaldehyde</b> có lớp bạc bám trên thành ống: đó là <b>phản ứng tráng bạc</b>. Aldehyde có nguyên tử H gắn với nhóm C=O nên <b>dễ bị oxi hóa</b> thành acid (ở đây thu được muối ammonium); ketone thì không bị oxi hóa bởi thuốc thử Tollens. Đây là cách thông dụng để <b>phân biệt aldehyde với ketone</b>.'],
      ['CH₃CHO + 2Cu(OH)₂ + NaOH → CH₃COONa + Cu₂O↓ + 3H₂O', 'Hai ống nghiệm đựng Cu(OH)₂ trong môi trường kiềm (màu xanh). Thêm acetaldehyde vào ống trái, acetone vào ống phải rồi đun nóng. <b>Dự đoán: ống nào đổi màu, đổi thành màu gì?</b>', 'Ống <b>acetaldehyde</b>: màu xanh mất đi, xuất hiện <b>kết tủa đỏ gạch Cu₂O</b>. Ống acetone: không thay đổi. Cũng như phản ứng tráng bạc, phản ứng này cho thấy aldehyde là <b>chất khử</b> (bị oxi hóa thành muối của carboxylic acid), còn ketone thì không.'],
      ['CH₃COCH₃ + 3I₂ + 4NaOH → CH₃COONa + CHI₃↓ + 3NaI + 3H₂O', 'Hai ống nghiệm đựng dung dịch I₂ trong NaOH. Thêm acetaldehyde vào ống trái, acetone vào ống phải. <b>Dự đoán: lần này ống nào có kết tủa?</b>', '<b>Cả hai ống</b> đều có <b>kết tủa vàng nhạt CHI₃</b> (iodoform). Phản ứng iodoform nhận ra các hợp chất có nhóm <b>CH₃–CO–</b>, gồm methyl ketone và acetaldehyde; vì vậy <b>không dùng</b> phản ứng này để phân biệt acetaldehyde với acetone, nhưng dùng được để phân biệt acetone với một ketone không có nhóm methyl cạnh nhóm C=O.']];
    const reset = () => { S.go = false; A.p = 0; };
    function paint() { const x = TX[S.tab]; lead(hud, paint, S, tabs(S, ['Thuốc thử Tollens', 'Cu(OH)₂ / OH⁻', 'Iodoform'], reset), x[0], x[1], x[2], [[S.go ? '↺ Làm lại' : '▶ Thêm chất vào hai ống' + (S.tab < 2 ? ' và đun nóng' : ''), () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 6.5, 25], [0, 5.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Phân biệt aldehyde và ketone', 'Hóa 11 · Hợp chất carbonyl');
    ui.p(P, 'Ống trái luôn là acetaldehyde CH₃CHO, ống phải luôn là acetone CH₃COCH₃. Đổi thuốc thử bằng ba nút phía trên.');
    ui.note(P, 'Cả aldehyde và ketone đều bị khử bởi NaBH₄ hoặc LiAlH₄ thành alcohol (bậc I và bậc II), và đều cộng được HCN vào nhóm C=O.');
    Lab.details(P, ANS, 'Tollens: chỉ aldehyde tạo Ag. Cu(OH)₂/OH⁻, t°: chỉ aldehyde tạo Cu₂O đỏ gạch. Iodoform: chất có nhóm CH₃CO– (cả CH₃CHO và CH₃COCH₃) tạo CHI₃ vàng.<br>CH₃CHO + 3I₂ + 4NaOH → HCOONa + CHI₃↓ + 3NaI + 3H₂O.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.p = Math.min(1, A.p + dt / 9); const p = S.go ? A.p : 0, k = S.tab, q = smooth(clamp((p - 0.15) / 0.75));
      tb.forEach((t, i) => { const on = POS[k][i] ? q : 0; if (k === 0) tint(t, CLEAR, 0xd7dbe2, on, 0.3, 0.4); else tint(t, START[k], k === 1 ? 0xdfe6ee : 0xeef0e0, on, 0.7, 0.32); setOp(t.ag, k === 0 ? on * 0.92 : 0); if (k > 0) { t.ly.material.color.set(LCOL[k]); setOp(t.ly, on * 0.95); } else setOp(t.ly, 0); });
      lb.el.textContent = !S.go ? 'Trái: acetaldehyde · Phải: acetone' : p < 1 ? 'Chờ phản ứng xảy ra…' : NAME[k] + (k === 2 ? ' ở cả hai ống' : ' chỉ ở ống acetaldehyde'); } };
  },
});

/* ---------- Tổng hợp ammonia ---------- */
Lab.register({
  id: 'tong-hop-ammonia', subject: 'hoa', group: 'Hóa 11 · Nitrogen và sulfur', icon: '🏭', title: 'Tổng hợp ammonia: chọn nhiệt độ, áp suất', desc: 'Hàm lượng NH₃ lúc cân bằng thay đổi theo nhiệt độ và áp suất; vì sao nhà máy chọn điều kiện dung hòa',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { ti: 2, pi: 1, show: false }, A = { key: '', t: 0 }, G = new T.Group(); wall(root); root.add(G);
    const lb = ctx.label('', V(0, 9.3, 0), 'red'); lb.pri = 4;
    const TT = [200, 300, 400, 500, 600], PP = [10, 100, 300, 1000], YL = [[50.7, 81.5, 89.9, 98.3], [14.7, 52.0, 71.0, 92.6], [3.9, 25.1, 47.0, 79.8], [1.2, 10.6, 26.4, 57.5], [0.5, 4.5, 13.8, 31.4]], SPD = ['rất chậm', 'chậm', 'vừa phải', 'nhanh', 'rất nhanh'];
    const X0 = -1.6, X1 = 7.6, Y0 = 4.4, Y1 = 8.2; let ps = [];
    function scene() { Lab.clearGroup(G); ps = []; const y = YL[S.ti][S.pi], BH = 4.0, BX = -5.6, BY = 4.3;
      G.add(Lab.box(1.5, BH, 0.3, M(0x1c2440, 0.9), BX, BY + BH / 2, 0, 0.05), Lab.box(1.5, Math.max(0.03, BH * y / 100), 0.36, M(0x4fbf6a, 0.5), BX, BY + BH * y / 200, 0.02, 0.05));
      txt(G, Lab.k.fm(y) + '%', BX, BY + BH + 0.5, 0.6, '#7be08f'); txt(G, 'NH₃ lúc cân bằng', BX, 3.8, 0.34, '#cfd6ea'); txt(G, '100%', BX - 1.3, BY + BH, 0.28, '#cfd6ea'); txt(G, '0%', BX - 1.2, BY, 0.28, '#cfd6ea');
      G.add(Lab.box(X1 - X0 + 0.6, Y1 - Y0 + 0.6, 0.1, M(0x1c2440, 0.9), (X0 + X1) / 2, (Y0 + Y1) / 2, -0.6, 0.1));
      txt(G, '● N₂', 0.2, 3.7, 0.32, '#6dc8ff'); txt(G, '● H₂', 2.2, 3.7, 0.32, '#ffffff'); txt(G, '● NH₃', 4.3, 3.7, 0.32, '#7be08f');
      const N = 40, n3 = Math.round(N * y / 100), nn = Math.round((N - n3) / 4);
      for (let i = 0; i < N; i++) { const k = i < n3 ? 2 : i < n3 + nn ? 0 : 1, m = ball([0.2, 0.13, 0.24][k], M([0x4a8fe0, 0xf4f4f4, 0x4fbf6a][k], 0.5)); m.position.set(lerp(X0, X1, Math.random()), lerp(Y0, Y1, Math.random()), 0); m.vx = (Math.random() - 0.5) * 2; m.vy = (Math.random() - 0.5) * 2; G.add(m); ps.push(m); }
      noSh(G); }
    function paint() { lead(hud, paint, S, TT.map((t, i) => [t + ' °C', () => { S.ti = i; }, S.ti === i ? 'on' : '']), 'N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92 kJ',
      'Phản ứng tổng hợp ammonia là phản ứng thuận nghịch; chiều thuận <b>tỏa nhiệt</b> và <b>làm giảm số mol khí</b> (4 → 2). <b>Dự đoán: muốn hỗn hợp lúc cân bằng có nhiều NH₃ nhất thì nên chọn nhiệt độ cao hay thấp, áp suất cao hay thấp? Vì sao nhà máy lại không dùng đúng điều kiện đó?</b>',
      'Hàm lượng NH₃ lớn nhất ở <b>nhiệt độ thấp</b> và <b>áp suất cao</b>, đúng theo nguyên lí Le Chatelier. Nhưng ở nhiệt độ thấp phản ứng xảy ra <b>quá chậm</b>, còn áp suất quá cao thì thiết bị rất đắt và nguy hiểm. Nhà máy chọn điều kiện dung hòa: khoảng <b>400 – 450 °C, 150 – 200 bar, có xúc tác sắt</b>. Mỗi lượt chỉ một phần N₂ và H₂ chuyển thành NH₃; NH₃ được hóa lỏng để tách ra, khí còn lại quay vòng trở lại tháp tổng hợp. Chất xúc tác không làm tăng hàm lượng NH₃ lúc cân bằng, chỉ giúp đạt cân bằng nhanh hơn.',
      PP.map((p, i) => [p + ' atm', () => { S.pi = i; }, S.pi === i ? 'on' : ''])); }
    ctx.view([0, 5.9, 23], [0, 4.9, 0], { min: 6, max: 60 });
    ui.title(P, 'Tổng hợp ammonia (quá trình Haber)', 'Hóa 11 · Nitrogen và sulfur');
    ui.p(P, 'Hàng nút trên chọn nhiệt độ, hàng nút dưới chọn áp suất. Cột xanh cho biết phần trăm NH₃ trong hỗn hợp lúc cân bằng; khung bên phải minh họa tỉ lệ các phân tử.');
    ui.note(P, 'Số liệu là hàm lượng NH₃ (theo thể tích) lúc cân bằng với hỗn hợp ban đầu N₂ : H₂ = 1 : 3, lấy từ bảng tham khảo thường dùng; sách giáo khoa có thể cho số hơi khác.');
    Lab.details(P, ANS, 'Hạ nhiệt độ → cân bằng chuyển dịch chiều thuận (tỏa nhiệt). Tăng áp suất → chiều thuận (giảm số mol khí).<br>Thực tế: 400 – 450 °C, 150 – 200 bar, xúc tác Fe; tách NH₃ lỏng, tuần hoàn khí chưa phản ứng.');
    paint();
    return { hudOnly: true, update(dt) { dt = Math.min(dt, 0.05); const key = S.ti + '|' + S.pi; if (key !== A.key) { A.key = key; scene(); } const v = 0.5 + S.ti * 0.35;
      ps.forEach(m => { const p = m.position; p.x += m.vx * dt * v; p.y += m.vy * dt * v; if (p.x < X0 || p.x > X1) { m.vx *= -1; p.x = clamp(p.x, X0, X1); } if (p.y < Y0 || p.y > Y1) { m.vy *= -1; p.y = clamp(p.y, Y0, Y1); } });
      lb.el.textContent = TT[S.ti] + ' °C · ' + PP[S.pi] + ' atm · tốc độ đạt cân bằng: ' + SPD[S.ti]; } };
  },
});

/* ---------- Nhận biết ion NH₄⁺, SO₄²⁻ ---------- */
Lab.register({
  id: 'nhan-biet-ion-nh4-so4', subject: 'hoa', group: 'Hóa 11 · Nitrogen và sulfur', icon: '🔎', title: 'Nhận biết ion NH₄⁺ và SO₄²⁻', desc: 'Muối ammonium đun với kiềm giải phóng NH₃ làm xanh giấy quỳ ẩm; ion sulfate tạo kết tủa trắng với Ba²⁺',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0, t: 0 }, g0 = new T.Group(), g1 = new T.Group(); wall(root); bench(root); root.add(g0, g1);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4;
    const tb = big(g0, 0, CLEAR, 1.4, 1.2); tb.liq.set(0.05, 1.3); const fl = lamp(g0, 0), bub = bubbles(g0, 10, 0.05), qM = M(0xd9534a, 0.7), paper = Lab.box(0.3, 1.1, 0.04, qM, 0.25, tb.Y(4.05), 0, 0.01); paper.rotation.z = -0.5;
    g0.add(paper, Lab.cyl(0.1, 6.4, M(0x8a93a8, 0.5), 2.8, B + 3.2, 0, 12), Lab.box(2.9, 0.14, 0.3, M(0x8a93a8, 0.5), 1.45, tb.Y(3.1), 0, 0.03), Lab.box(1.6, 0.2, 1.4, M(0x8a93a8, 0.5), 2.8, B + 0.1, 0, 0.03));
    const lq = ctx.label('giấy quỳ ẩm', V(-2.4, tb.Y(4.05), 0));
    const t2 = [-2.6, 2.6].map((x, i) => { const t = big(g1, x, CLEAR); t.liq.set(0.05, 1.6); t.ly = layer(g1, t, 0xffffff, 0.6); txt(g1, i ? 'NaCl' : 'Na₂SO₄', x, t.Y(4.05), 0.42, '#cfd6ea'); return t; });
    noSh(g0); noSh(g1);
    const reset = () => { S.go = false; A.p = 0; };
    function paint() { const k = S.tab;
      lead(hud, paint, S, tabs(S, ['Ion NH₄⁺', 'Ion SO₄²⁻'], reset), k === 0 ? 'NH₄⁺ + OH⁻ → NH₃↑ + H₂O (t°)' : 'Ba²⁺ + SO₄²⁻ → BaSO₄↓',
        k === 0 ? 'Thêm dung dịch NaOH vào ống nghiệm đựng dung dịch NH₄Cl rồi đun nhẹ, đặt mẩu giấy quỳ đỏ ẩm ở miệng ống. <b>Dự đoán: giấy quỳ có đổi màu không? Vì sao?</b>'
                : 'Nhỏ dung dịch BaCl₂ vào hai ống nghiệm: ống trái đựng Na₂SO₄, ống phải đựng NaCl. <b>Dự đoán: ống nào xuất hiện kết tủa?</b>',
        k === 0 ? 'Giấy quỳ đỏ ẩm <b>chuyển xanh</b>, có mùi khai: muối ammonium tác dụng với kiềm khi đun nóng giải phóng <b>khí NH₃</b>. Đây là cách <b>nhận biết ion NH₄⁺</b>. Vì thế không bón phân đạm ammonium cùng với vôi: đạm sẽ bị mất dưới dạng NH₃.'
                : 'Chỉ ống <b>Na₂SO₄</b> có <b>kết tủa trắng BaSO₄</b>; kết tủa này không tan trong acid. Dùng dung dịch muối barium (BaCl₂, Ba(NO₃)₂) hoặc Ba(OH)₂ để <b>nhận biết ion SO₄²⁻</b>.',
        [[S.go ? '↺ Làm lại' : k === 0 ? '▶ Thêm NaOH và đun nhẹ' : '▶ Nhỏ dung dịch BaCl₂', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 6.5, 25], [0, 5.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Nhận biết ion NH₄⁺ và SO₄²⁻', 'Hóa 11 · Nitrogen và sulfur');
    ui.p(P, 'Hai phản ứng nhận biết thường gặp trong chương Nitrogen và sulfur.');
    ui.note(P, 'Khí NH₃ làm xanh giấy quỳ ẩm vì tan vào nước trên giấy tạo dung dịch có tính base.');
    Lab.details(P, ANS, 'NH₄Cl + NaOH → NaCl + NH₃↑ + H₂O (t°).<br>BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl.');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; if (S.go) A.p = Math.min(1, A.p + dt / 8); const p = S.go ? A.p : 0, k = S.tab; g0.visible = k === 0; g1.visible = k === 1; lq.el.style.display = k === 0 ? '' : 'none';
      if (k === 0) { fl.visible = S.go; fl.flick(A.t); bub.step(dt, S.go && p < 1 ? 0.7 : 0, 0, tb.Y(0.3), tb.Y(1.3), 0.3); qM.color.copy(mixc(0xd9534a, 0x3a6fd9, (p - 0.3) / 0.5)); lb.el.textContent = !S.go ? 'Dung dịch NH₄Cl, giấy quỳ đỏ ẩm ở miệng ống' : p < 1 ? 'Đun nhẹ: có khí mùi khai thoát ra' : 'Giấy quỳ đỏ ẩm hóa xanh → có khí NH₃'; }
      else { const q = smooth(clamp((p - 0.1) / 0.6)); t2.forEach((t, i) => { t.liq.set(0.05, lerp(1.6, 2.0, smooth(clamp(p * 4)))); if (!i) { tint(t, CLEAR, 0xf6f6f6, q, 0.3, 0.55); setOp(t.ly, q * 0.95); } else { tint(t, CLEAR, CLEAR, 0); setOp(t.ly, 0); } }); lb.el.textContent = !S.go ? 'Trái: Na₂SO₄ · Phải: NaCl' : p < 1 ? 'Nhỏ dung dịch BaCl₂ vào hai ống…' : 'Kết tủa trắng BaSO₄ chỉ ở ống Na₂SO₄'; } } };
  },
});

/* ---------- Benzene và toluene với KMnO₄ ---------- */
Lab.register({
  id: 'benzene-toluene-kmno4', subject: 'hoa', group: 'Hóa 11 · Hydrocarbon', icon: '🟣', title: 'Benzene, toluene với KMnO₄', desc: 'Đun nóng với dung dịch thuốc tím: toluene làm mất màu, benzene thì không',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { go: false, show: false }, A = { p: 0 }; wall(root); bench(root);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4; const PUR = 0x9b2fae;
    const tb = [-2.6, 2.6].map((x, i) => { const t = big(root, x, PUR); t.liq.set(0.05, 1.5); t.liq.mesh.material.opacity = 0.72; t.ly = layer(root, t, 0x4a2f1c, 0.45); const o = Lab.cyl(0.41 * t.s, t.Y(2.0) - t.Y(1.5), tm(0xfff3c4, 0.35), x, (t.Y(2.0) + t.Y(1.5)) / 2, 0, 20); root.add(o);
      const s = Lab.textSprite(i ? 'toluene C₆H₅CH₃' : 'benzene C₆H₆', { size: 0.4, color: '#cfd6ea' }); s.position.set(x, t.Y(4.05), 0.2); root.add(s); return t; });
    function paint() { lead(hud, paint, S, [], 'C₆H₅CH₃ + 2KMnO₄ → C₆H₅COOK + 2MnO₂ + KOH + H₂O (t°)',
      'Cho benzene (ống trái) và toluene (ống phải) vào dung dịch KMnO₄ màu tím: chất hữu cơ nổi thành lớp phía trên, màu tím không đổi. Bây giờ đun nóng cả hai ống. <b>Dự đoán: ống nào mất màu tím?</b>',
      'Ống <b>toluene</b>: màu tím nhạt dần rồi mất, xuất hiện <b>kết tủa nâu đen MnO₂</b>. Ống <b>benzene</b>: không thay đổi dù đun nóng. Vòng benzene bền với chất oxi hóa; ở toluene, chính <b>nhóm methyl gắn với vòng</b> bị oxi hóa thành nhóm –COOK. Ở nhiệt độ thường cả hai đều không làm mất màu thuốc tím, khác với alkene và alkyne. Phản ứng này dùng để <b>phân biệt benzene với alkylbenzene</b>.',
      [[S.go ? '↺ Làm lại' : '▶ Đun nóng hai ống nghiệm', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 6.5, 25], [0, 5.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Benzene và toluene với thuốc tím', 'Hóa 11 · Hydrocarbon');
    ui.p(P, 'Lớp vàng nhạt phía trên là hydrocarbon thơm (nhẹ hơn nước, không tan); lớp tím phía dưới là dung dịch KMnO₄.');
    ui.note(P, 'Benzene độc, có thể gây ung thư; trong trường học thường chỉ xem video hoặc mô phỏng thí nghiệm này.');
    Lab.details(P, ANS, 'Benzene: không phản ứng. Toluene: mất màu tím khi đun nóng, tạo MnO₂ nâu đen.<br>Tính chất chung của vòng benzene: dễ thế (halogen hóa, nitro hóa), khó cộng, bền với chất oxi hóa.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.p = Math.min(1, A.p + dt / 10); const p = S.go ? A.p : 0, q = smooth(clamp((p - 0.1) / 0.8));
      tint(tb[1], PUR, 0xe9e2d6, q, 0.72, 0.32); setOp(tb[1].ly, q * 0.95); setOp(tb[0].ly, 0);
      lb.el.textContent = !S.go ? 'Hai ống đều giữ màu tím ở nhiệt độ thường' : p < 1 ? 'Đang đun nóng…' : 'Toluene làm mất màu tím · benzene thì không'; } };
  },
});

/* ---------- Thủy phân dẫn xuất halogen ---------- */
Lab.register({
  id: 'thuy-phan-dan-xuat-halogen', subject: 'hoa', group: 'Hóa 11 · Dẫn xuất halogen', icon: '🧫', title: 'Thủy phân bromoethane', desc: 'Đun bromoethane với dung dịch NaOH, acid hóa rồi nhỏ AgNO₃: kết tủa vàng nhạt AgBr chứng tỏ nguyên tử Br đã bị thế',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { st: 0, show: false }, A = { p: 1, t: 0 }; wall(root); bench(root);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4;
    const tb = big(root, 0, CLEAR, 1.4, 1.2); tb.liq.set(0.05, 1.6); const org = layer(root, tb, 0xe0c46a, 0.55), ppt = layer(root, tb, 0xe9e2a0, 0.5), fl = lamp(root, 0), bub = bubbles(root, 8, 0.05), drop = ball(0.08, bm(0xdfe6ee));
    root.add(drop, Lab.cyl(0.1, 6.4, M(0x8a93a8, 0.5), 2.8, B + 3.2, 0, 12), Lab.box(2.9, 0.14, 0.3, M(0x8a93a8, 0.5), 1.45, tb.Y(3.1), 0, 0.03), Lab.box(1.6, 0.2, 1.4, M(0x8a93a8, 0.5), 2.8, B + 0.1, 0, 0.03));
    const ST = ['C₂H₅Br (lớp dưới) không tan trong dung dịch NaOH', 'Đun nóng: lớp bromoethane tan dần, hỗn hợp trở nên đồng nhất', 'Để nguội, acid hóa bằng dung dịch HNO₃', 'Nhỏ AgNO₃: kết tủa vàng nhạt AgBr'], BT = ['▶ Bước 1: đun nóng với NaOH', '▶ Bước 2: acid hóa bằng HNO₃', '▶ Bước 3: nhỏ dung dịch AgNO₃', '↺ Làm lại'];
    function paint() { lead(hud, paint, S, [], 'C₂H₅Br + NaOH → C₂H₅OH + NaBr (t°)',
      'Bromoethane C₂H₅Br là chất lỏng không tan trong nước và <b>không</b> tạo kết tủa với dung dịch AgNO₃. Đun nóng nó với dung dịch NaOH, để nguội, acid hóa bằng HNO₃ rồi mới nhỏ AgNO₃. <b>Dự đoán: lần này có kết tủa không? Nếu có thì điều đó chứng tỏ gì?</b>',
      'Xuất hiện <b>kết tủa vàng nhạt AgBr</b> (Ag⁺ + Br⁻ → AgBr↓): trong dung dịch đã có ion Br⁻, tức là nguyên tử Br trong phân tử C₂H₅Br đã bị <b>nhóm –OH thế chỗ</b>, tạo alcohol. Đó là <b>phản ứng thủy phân</b> (thế nguyên tử halogen) của dẫn xuất halogen. Phải acid hóa bằng HNO₃ trước để trung hòa NaOH dư, nếu không Ag⁺ sẽ tạo kết tủa với OH⁻ gây nhầm lẫn. Ngoài phản ứng thế, dẫn xuất halogen còn có <b>phản ứng tách HX</b> tạo alkene (theo quy tắc Zaitsev).',
      [[BT[S.st], () => { S.st = (S.st + 1) % 4; A.p = S.st ? 0 : 1; S.show = false; }, 'pri']]); }
    ctx.view([0, 6.5, 25], [0, 5.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Thủy phân dẫn xuất halogen', 'Hóa 11 · Dẫn xuất halogen');
    ui.p(P, 'Thí nghiệm gồm ba bước nối tiếp; bấm nút để chuyển bước và quan sát ống nghiệm sau mỗi bước.');
    ui.note(P, 'Liên kết C–X phân cực về phía halogen nên nguyên tử halogen dễ bị thay thế bởi nhóm –OH.');
    Lab.details(P, ANS, 'C₂H₅Br + NaOH → C₂H₅OH + NaBr (t°); NaBr + AgNO₃ → AgBr↓ (vàng nhạt) + NaNO₃.<br>Tách HX: C₂H₅Br + KOH → CH₂=CH₂ + KBr + H₂O (trong ethanol, t°).');
    paint();
    return { hudOnly: true, update(dt) { A.t += dt; A.p = Math.min(1, A.p + dt / 6); const st = S.st, p = A.p, q = smooth(p);
      fl.visible = st === 1 && p < 1; fl.flick(A.t); bub.step(dt, st === 1 && p < 1 ? 0.6 : 0, 0, tb.Y(0.3), tb.Y(1.6), 0.3);
      setOp(org, st === 0 ? 0.9 : st === 1 ? 0.9 * (1 - q) : 0); setOp(ppt, st === 3 ? q * 0.95 : 0); tint(tb, CLEAR, 0xf3efd2, st === 3 ? q : 0, 0.3, 0.5); tb.liq.set(0.05, st < 2 ? 1.6 : st === 2 ? lerp(1.6, 1.85, q) : lerp(1.85, 2.1, q));
      drop.visible = st >= 2 && p < 0.8; drop.position.set(0, lerp(tb.Y(4.2), tb.Y(2.0), (A.t * 1.6) % 1), 0); lb.el.textContent = ST[st]; } };
  },
});

/* ---------- Carboxylic acid: acid yếu ---------- */
Lab.register({
  id: 'acid-yeu-acid-manh', subject: 'hoa', group: 'Hóa 11 · Carboxylic acid', icon: '🍋', title: 'Acetic acid là acid yếu', desc: 'So sánh HCl và CH₃COOH cùng nồng độ 0,1 M: màu giấy pH và tốc độ sủi bọt khí với magnesium',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, go: false, show: false }, A = { p: 0 }, G = new T.Group(); wall(root); bench(root); root.add(G);
    const lb = ctx.label('', V(0, 10.4, 0), 'red'); lb.pri = 4; const PH = [0xe0342a, 0xf0962a], PT = ['pH ≈ 1', 'pH ≈ 3'], RATE = [1, 0.25];
    const tb = [-2.6, 2.6].map((x, i) => { const t = big(root, x, CLEAR); t.liq.set(0.05, 1.8); t.pm = M(0xe9d79a, 0.8); t.strip = Lab.box(0.3, 2.6, 0.04, t.pm, x, 0, 0, 0.01); t.mg = Lab.box(0.34, 0.1, 0.3, M(0xbfc5cf, 0.4), x, t.Y(0.3), 0, 0.02); t.bub = bubbles(root, 14, 0.055); root.add(t.strip, t.mg);
      const s = Lab.textSprite(i ? 'CH₃COOH 0,1 M' : 'HCl 0,1 M', { size: 0.4, color: '#cfd6ea' }); s.position.set(x, t.Y(4.05), 0.2); root.add(s); t.ph = Lab.textSprite(PT[i], { size: 0.46, color: i ? '#ffb45a' : '#ff6a5a' }); t.ph.position.set(x + 1.7, t.Y(2.6), 0.2); root.add(t.ph); return t; });
    const reset = () => { S.go = false; A.p = 0; };
    function paint() { const k = S.tab;
      lead(hud, paint, S, tabs(S, ['Giấy chỉ thị pH', 'Tác dụng với Mg'], reset), k === 0 ? 'CH₃COOH ⇌ CH₃COO⁻ + H⁺' : '2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂',
        k === 0 ? 'Hai dung dịch HCl và CH₃COOH có <b>cùng nồng độ 0,1 M</b>. Nhúng giấy chỉ thị pH vào mỗi ống. <b>Dự đoán: màu giấy (và pH) ở hai ống có giống nhau không?</b>'
                : 'Thả hai mảnh magnesium như nhau vào hai dung dịch acid cùng nồng độ 0,1 M. <b>Dự đoán: ống nào sủi bọt khí mạnh hơn? Vì sao?</b>',
        k === 0 ? 'Không giống: dung dịch HCl có <b>pH ≈ 1</b> (giấy đỏ), dung dịch CH₃COOH có <b>pH ≈ 3</b> (giấy da cam). HCl là acid mạnh, phân li hoàn toàn. Acetic acid là <b>acid yếu</b>: chỉ khoảng 1% số phân tử phân li (CH₃COOH ⇌ CH₃COO⁻ + H⁺), nên nồng độ H⁺ nhỏ hơn khoảng 100 lần dù cùng nồng độ acid.'
                : 'Cả hai ống đều có <b>khí H₂</b> thoát ra, nhưng ống HCl sủi bọt <b>mạnh hơn nhiều</b> vì nồng độ H⁺ lớn hơn. Carboxylic acid có đầy đủ tính chất của acid: làm đổi màu quỳ tím, tác dụng với kim loại, base, oxide base và <b>muối carbonate</b> (sủi bọt CO₂ – cách nhận biết nhóm –COOH). Ngoài ra còn có <b>phản ứng ester hóa</b> với alcohol.',
        [[S.go ? '↺ Làm lại' : k === 0 ? '▶ Nhúng giấy pH vào hai ống' : '▶ Thả mảnh Mg vào hai ống', () => { S.go = !S.go; A.p = 0; }, 'pri']]); }
    ctx.view([0, 6.5, 25], [0, 5.8, 0], { min: 6, max: 60 });
    ui.title(P, 'Tính acid của carboxylic acid', 'Hóa 11 · Carboxylic acid');
    ui.p(P, 'Ống trái: hydrochloric acid (acid mạnh). Ống phải: acetic acid (acid yếu). Hai dung dịch có cùng nồng độ mol.');
    ui.note(P, 'pH ≈ 3 của CH₃COOH 0,1 M tính từ hằng số phân li acid Kₐ ≈ 1,8 × 10⁻⁵ (giá trị chính xác khoảng 2,9).');
    Lab.details(P, ANS, 'HCl 0,1 M: [H⁺] = 0,1 M → pH = 1. CH₃COOH 0,1 M: [H⁺] ≈ 1,3 × 10⁻³ M → pH ≈ 2,9.<br>2CH₃COOH + Na₂CO₃ → 2CH₃COONa + CO₂↑ + H₂O.');
    paint();
    return { hudOnly: true, update(dt) { if (S.go) A.p = Math.min(1, A.p + dt / 8); const p = S.go ? A.p : 0, k = S.tab, d = smooth(clamp(p * 2.5)), c = smooth(clamp((p - 0.4) / 0.4));
      tb.forEach((t, i) => { t.strip.visible = k === 0; t.mg.visible = k === 1 && S.go; t.ph.visible = k === 0 && p > 0.8; t.strip.position.y = lerp(t.Y(5.2), t.Y(2.3), d); t.pm.color.copy(mixc(0xe9d79a, PH[i], k === 0 ? c : 0));
        t.mg.scale.setScalar(lerp(1, i ? 0.8 : 0.3, p)); t.bub.step(dt * (i ? 0.6 : 1.3), k === 1 && S.go && p < 1 ? RATE[i] : 0, t.x, t.Y(0.35), t.Y(1.8), 0.3); });
      lb.el.textContent = !S.go ? 'Hai dung dịch acid cùng nồng độ 0,1 M' : k === 0 ? (p < 0.8 ? 'Nhúng giấy chỉ thị pH…' : 'HCl: pH ≈ 1 · CH₃COOH: pH ≈ 3') : 'HCl sủi bọt mạnh · CH₃COOH sủi bọt chậm'; } };
  },
});
Lab.k11 = { B, bench, bm, noSh, big, tint, layer, setOp, lamp, CLEAR };
})();
