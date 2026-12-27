/* Hóa 10 – Nhóm halogen: tính tan của khí HCl (thí nghiệm tia phun, có bình O₂ đối chứng) */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte;
const { tm, ball, ANS } = Lab.k, { pot } = Lab.k9, { wall } = Lab.kb;
const B = 3.6, PI = Math.PI, rnd = (a, b) => a + Math.random() * (b - a);
const bm = (col, op = 1) => new T.MeshBasicMaterial({ color: col, transparent: op < 1, opacity: op, depthWrite: false });
const VIOLET = 0x8a5fd0, RED = 0xe5344a;

Lab.register({
  id: 'tinh-tan-khi-hcl', subject: 'hoa', group: 'Hóa 10 · Nhóm halogen', icon: '⛲', title: 'Tính tan của khí HCl', desc: 'Nước pha quỳ tím tự phun vào bình khí HCl và hóa đỏ, còn bình khí O₂ thì không; phóng to để thấy các phân tử HCl tan vào nước',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { go: false, mic: false, show: false }, A = { p: 0, z: 0 };
    const FX = 3.9, FY = B + 5.0, R = 1.42, TIP = FY - 0.35, W0 = 1.55, KY = B + 2.55;
    wall(root); root.add(Lab.box(18, 0.3, 5, M(0x39456b, 0.8), 0, B - 0.15, 0, 0.04));
    const lb = ctx.label('', V(0, 2.1, 2.5), 'red'); lb.pri = 4;
    const steel = M(0x8a93a8, 0.5);
    const F = [-1, 1].map((sg, i) => {
      const g = new T.Group(); g.position.x = sg * FX; root.add(g);
      const bk = pot(g, [[0, 0], [1.95, 0], [2.05, 0.1], [2.05, 1.95], [2.13, 2.05]], 0, B, VIOLET, 0.62); bk.liq.set(0.08, W0);
      const gl = new T.Mesh(new T.SphereGeometry(1.5, 48, 32), Lab.mat.glass(0.1)); gl.position.y = FY; gl.renderOrder = 6;
      const neck = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 0.95, 24, 1, true), Lab.mat.glass(0.12)); neck.position.y = FY - 1.85; neck.renderOrder = 6;
      const TB = B + 0.35, tube = new T.Mesh(new T.CylinderGeometry(0.085, 0.085, TIP - TB, 14, 1, true), Lab.mat.glass(0.3)); tube.position.y = (TIP + TB) / 2; tube.renderOrder = 6;
      g.add(gl, neck, tube, Lab.cyl(0.38, 0.34, M(0x8a5a3a, 0.8), 0, FY - 2.2, 0, 20));
      g.add(Lab.cyl(0.09, 6.4, steel, sg * 2.6, B + 3.2, -0.3, 12), Lab.box(2.4, 0.13, 0.2, steel, sg * 1.45, FY - 1.8, -0.3, 0.03), Lab.box(1.3, 0.18, 1.4, steel, sg * 2.6, B + 0.09, -0.3, 0.03));
      const key = new T.Group(); key.position.y = KY; key.add(Lab.box(0.34, 0.26, 0.34, M(0xdfe4f1, 0.4), 0, 0, 0, 0.05), Lab.box(0.8, 0.12, 0.1, M(0xe2b33c, 0.5), 0, 0, 0.24, 0.03)); g.add(key);
      const col = new T.Mesh(new T.CylinderGeometry(0.065, 0.065, 1, 12), bm(VIOLET, 0.95)); g.add(col);   // cột nước dâng trong ống
      const pool = new T.Group(); g.add(pool);
      const drops = Array.from({ length: i ? 0 : 70 }, (_, k) => { const m = ball(rnd(0.045, 0.085), bm(RED, 0.92)); m.castShadow = false; m.u = k / 70; m.a = rnd(0, 6.28); m.r = rnd(0.15, 1); m.visible = false; g.add(m); return m; });
      const l = ctx.label(i ? 'khí O₂' : 'khí HCl', V(sg * FX, FY + 0.65, 0), i ? '' : 'blue'); l.pri = 3;
      return { g, bk, key, col, pool, drops, l, k: -1, sg };
    });
    const l1 = ctx.label('nước pha quỳ tím', V(0, B + 0.75, 0)); l1.pri = 1;
    const l2 = ctx.label('khóa', V(-FX + 0.75, KY + 0.05, 0.3)); l2.pri = 2;
    const poolM = new T.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0.72, side: T.DoubleSide, depthWrite: false });
    function fill(f, p) {
      Lab.clearGroup(f.pool); if (p < 0.02) return; const th = lerp(0.35, 2.35, p), m = poolM.clone(), a = new T.Mesh(new T.SphereGeometry(R, 36, 18, 0, PI * 2, PI - th, th), m), d = new T.Mesh(new T.CircleGeometry(R * Math.sin(th), 36), m);
      a.position.y = FY; d.rotation.x = -PI / 2; d.position.y = FY - R * Math.cos(th); f.pool.add(a, d);
    }

    /* ===== kính phóng to phần khí và mặt nước trong bình; tọa độ bán kính 1, trục y hướng xuống ===== */
    const LW = 720, LH = 850, LR = 335, LX = 360, LY = 345, IR = 0.1, NP = 14, W1 = 0.42, SP = 0.5;
    const im = (t, c) => Lab.ionSprite(t, c, 1).material.map.image, IM = { hcl: im('HCl', '#2f9e5a'), o2: im('O₂', '#2f7fe0'), h: im('H₃O⁺', '#e0683a'), cl: im('Cl⁻', '#6a7c2a') };
    const LN = F.map((f, i) => {
      const c = document.createElement('canvas'); c.width = LW; c.height = LH; const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace;
      const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); sp.renderOrder = 20; sp.visible = false; root.add(sp);
      return { x: c.getContext('2d'), tex, sp, sg: f.sg, i, ps: [], fx: [], n: 0, wl: W1 };
    });
    const put = (p, a) => { p.vx = Math.cos(a) * SP; p.vy = Math.sin(a) * SP; };
    function lensReset() {
      LN.forEach(L => { L.ps = []; L.fx = []; L.n = 0; L.wl = W1;
        for (let k = 0, q = 0; k < NP && q < 5000; q++) { const a = rnd(0, 6.28), d = Math.sqrt(Math.random()) * 0.86, x = Math.cos(a) * d, y = Math.sin(a) * d; if (y > W1 - 0.22 || (q < 4000 && L.ps.some(p => Math.hypot(p.x - x, p.y - y) < IR * 2.1))) continue; const p = { x, y, t: L.i ? 'o2' : 'hcl' }; put(p, rnd(0, 6.28)); L.ps.push(p); k++; } });
    }
    const gas = p => p.t === 'hcl' || p.t === 'o2';
    function lensStep(L, d) {
      const add = []; L.wl += clamp(lerp(W1, -0.72, L.n / NP) - L.wl, -d * 0.16, d * 0.16);
      for (const p of L.ps) {
        const g = gas(p), v = g ? 1 : 0.35; p.x += p.vx * d * v; p.y += p.vy * d * v;
        const r = Math.hypot(p.x, p.y), lim = 0.97 - IR;
        if (r > lim) { const nx = p.x / r, ny = p.y / r, out = p.vx * nx + p.vy * ny > 0; p.x = nx * lim; p.y = ny * lim; if (out) { put(p, Math.atan2(-ny, -nx) + rnd(-1, 1)); if (g) L.fx.push({ x: nx * 0.97, y: ny * 0.97, l: 1 }); } }
        if (g && p.y > L.wl - IR) {
          if (p.t === 'hcl') { p.t = 'h'; L.n++; p.y = L.wl + IR; put(p, rnd(0.4, 1.4)); const c = { x: p.x, y: p.y, t: 'cl' }; put(c, rnd(1.7, 2.7)); add.push(c); }      // tan vào nước, tách thành ion
          else { p.y = L.wl - IR; if (p.vy > 0) put(p, -Math.abs(Math.atan2(p.vy, p.vx)) + rnd(-0.3, 0.3)); if (p.vy > 0) p.vy = -p.vy; }
        } else if (!g && p.y < L.wl + IR) { p.y = Math.min(L.wl + IR, 0.8); if (p.vy < 0) p.vy = -p.vy; }
      }
      L.ps.push(...add);
      for (let a = 0; a < L.ps.length; a++) for (let b = a + 1; b < L.ps.length; b++) { const p = L.ps[a], q = L.ps[b]; if (gas(p) !== gas(q)) continue; const dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy); if (l > IR * 2 || l < 1e-5) continue; if ((q.vx - p.vx) * dx + (q.vy - p.vy) * dy < 0) { [p.vx, q.vx] = [q.vx, p.vx]; [p.vy, q.vy] = [q.vy, p.vy]; } if (!gas(p)) { const s = (IR * 2 - l) / l * 0.15; p.x -= dx * s; p.y -= dy * s; q.x += dx * s; q.y += dy * s; } }
      L.fx.forEach(e => e.l -= d * 2.5); L.fx = L.fx.filter(e => e.l > 0);
    }
    function lensDraw(L) {
      const x = L.x, X = v => LX + v * LR, Y = v => LY + v * LR, q = L.n / NP; x.clearRect(0, 0, LW, LH);
      x.save(); x.beginPath(); x.arc(LX, LY, LR, 0, 7); x.clip(); x.fillStyle = '#14284f'; x.fillRect(0, 0, LW, LH);
      const mx = (a, b) => Math.round(lerp(a, b, clamp(q * 4))); x.fillStyle = `rgb(${mx(122, 190)},${mx(88, 44)},${mx(200, 66)})`; x.fillRect(0, Y(L.wl), LW, LH); x.fillStyle = 'rgba(255,255,255,.75)'; x.fillRect(0, Y(L.wl) - 3, LW, 6);
      for (const e of L.fx) { const g = x.createRadialGradient(X(e.x), Y(e.y), 2, X(e.x), Y(e.y), 40); g.addColorStop(0, `rgba(255,240,120,${e.l})`); g.addColorStop(1, 'rgba(255,170,30,0)'); x.fillStyle = g; x.beginPath(); x.arc(X(e.x), Y(e.y), 40, 0, 7); x.fill(); }
      const d = IR * LR * 2.12; for (const p of L.ps) x.drawImage(IM[p.t], X(p.x) - d / 2, Y(p.y) - d / 2, d, d);
      x.restore(); x.strokeStyle = '#fff'; x.lineWidth = 12; x.beginPath(); x.arc(LX, LY, LR, 0, 7); x.stroke();
      x.fillStyle = 'rgba(255,255,255,.96)'; x.beginPath(); x.roundRect(35, 715, LW - 70, 92, 46); x.fill(); x.fillStyle = '#1f2a55'; x.font = '800 46px "Be Vietnam Pro","Segoe UI",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(`Đã tan: ${L.n}/${NP} phân tử ${L.i ? 'O₂' : 'HCl'}`, LW / 2, 763); L.tex.needsUpdate = true;
    }

    const EQ = 'HCl + H₂O → H₃O⁺ + Cl⁻';
    function paint() {
      const st = !S.go && !S.mic ? 0 : S.mic ? 2 : 1;
      lead(hud, paint, S, [], S.show ? EQ : ['Bước 1 · Dự đoán', 'Bước 2 · Quan sát', 'Bước 3 · Phóng to trong bình'][st],
        ['Hai bình cầu khô úp ngược, một bình đầy <b>khí HCl</b>, một bình đầy <b>khí O₂</b>, đều nối xuống chậu nước pha quỳ tím. <b>Dự đoán: khi mở khóa, nước có tự chạy ngược lên bình nào không? Màu nước có đổi không?</b>',
          'Không ai bơm nước, cũng không đun nóng. <b>Lực nào đã đưa nước lên bình HCl? Vì sao bình O₂ không có hiện tượng gì?</b>',
          'Các hạt khí va vào thành bình tạo ra áp suất. <b>Khi chạm mặt nước, phân tử HCl và phân tử O₂ khác nhau thế nào? Bình nào mất dần hạt khí, và khi đó áp suất trong bình ra sao?</b>'][st],
        'Khí HCl <b>tan rất nhiều trong nước</b>: ở 0 °C, 1 lít nước hòa tan được khoảng <b>500 lít</b> khí HCl, còn khí O₂ chỉ khoảng 0,05 lít. HCl tan gần hết nên <b>áp suất trong bình giảm mạnh</b>, áp suất khí quyển đẩy nước từ chậu phun lên bình. HCl tan trong nước tạo H₃O⁺ (thường viết gọn là H⁺), dung dịch <b>hydrochloric acid</b> làm quỳ tím <b>hóa đỏ</b>.',
        [S.mic ? null : [S.go ? '↺ Làm lại thí nghiệm' : '▶ Mở khóa hai ống dẫn', () => { S.go = !S.go; S.mic = false; if (!S.go) S.show = false; A.p = 0; }, S.go ? '' : 'pri'],
          S.go || S.mic ? [S.mic ? '← Trở lại thí nghiệm' : '🔬 Phóng to trong bình', () => { S.mic = !S.mic; if (S.mic) lensReset(); }, S.mic ? '' : 'pri'] : null,
          S.mic ? ['↺ Xem lại từ đầu', lensReset] : null]);
    }
    ctx.view([0, 6.4, 20.6], [0, 5.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Tính tan của khí HCl', 'Hóa 10 · Nhóm halogen');
    ui.p(P, 'Thí nghiệm tia phun cho thấy hai điều: khí HCl <b>tan rất nhiều</b> trong nước, và dung dịch thu được có <b>tính acid</b>. Bình khí O₂ dùng để so sánh.');
    ui.note(P, 'Bình phải khô và đầy khí HCl thì tia nước mới mạnh. Khí HCl độc, mùi xốc, gây kích ứng đường hô hấp: khi làm thật phải làm trong tủ hút.');
    ui.note(P, 'Hình phóng to chỉ vẽ tượng trưng 14 phân tử, không vẽ phân tử nước. Lượng O₂ tan quá nhỏ nên không thể hiện.');
    ui.note(P, 'Mở rộng: khí NH₃ cũng tạo tia phun như vậy nhưng dung dịch có tính base (xem Hóa 11 · Nitrogen và sulfur).');
    Lab.details(P, ANS, 'Bình HCl: nước phun mạnh lên bình, quỳ tím hóa đỏ. Bình O₂: hầu như không có hiện tượng.<br>Giải thích: HCl tan nhiều → số hạt khí trong bình giảm → áp suất trong bình nhỏ hơn áp suất khí quyển → nước bị đẩy lên. Phân tử HCl phân cực nên tan tốt trong nước là dung môi phân cực; O₂ không phân cực nên tan rất ít.');
    lensReset(); paint();
    return { hudOnly: true, update(dt) {
      if (S.go && !S.mic) A.p = Math.min(1, A.p + dt / 11); const p = S.go ? A.p : 0;
      A.z = clamp(A.z + (S.mic ? 1 : -1) * dt * 1.3); const z = smooth(A.z);
      F.forEach((f, i) => {
        f.key.rotation.z = -PI / 2 * (S.go ? 1 - smooth(clamp(p / 0.05)) : 1);
        const up = i ? 0 : smooth(clamp((p - 0.05) / 0.14)), y0 = B + 0.4, y1 = lerp(B + W0, TIP, up); f.col.visible = true; f.col.scale.y = y1 - y0; f.col.position.y = (y1 + y0) / 2;
        const q = i ? 0 : clamp((p - 0.19) / 0.79); f.bk.liq.set(0.08, lerp(W0, 0.5, q));
        const k = Math.round(q * 60); if (k !== f.k) { f.k = k; fill(f, q); }
        const lv = q < 0.02 ? FY - R : FY - R * Math.cos(lerp(0.35, 2.35, q)), jet = lerp(1.5, 0.25, q), on = q > 0 && q < 1 && lv < TIP + jet;
        f.drops.forEach(m => { m.u = (m.u + dt * 1.05) % 1; const u = m.u, rr = 1.15 * m.r * u, yy = TIP + jet * (4 * u * (1 - u)) * (1 - 0.15 * m.r) - 1.1 * u * u; const lim = Math.sqrt(Math.max(0, 1.34 * 1.34 - (yy - FY) * (yy - FY))), r2 = Math.min(rr, lim); m.visible = on && yy > lv; m.position.set(Math.cos(m.a) * r2, yy, Math.sin(m.a) * r2); });
      });
      LN.forEach(L => { L.sp.visible = z > 0.01; if (!L.sp.visible) return; const w = 6.5 * Math.max(0.03, z); L.sp.scale.set(w, w * LH / LW, 1); L.sp.position.set(L.sg * lerp(FX, 3.5, z), lerp(FY, 6.35, z), 0); if (S.mic && z > 0.95) for (let r = Math.min(dt, 0.1); r > 0; r -= 0.02) lensStep(L, Math.min(r, 0.02)); lensDraw(L); });
      [l1, l2, F[0].l, F[1].l].forEach(l => { l.on = z < 0.05; });
      const N = LN[0].n; lb.el.textContent = S.mic ? (N < 1 ? 'Các hạt khí va vào thành bình tạo ra áp suất' : N < NP ? 'Hạt khí HCl vơi dần, nước dâng lên' : 'HCl đã tan hết · O₂ vẫn ở thể khí')
        : !S.go ? 'Hai khóa đang đóng' : p < 0.19 ? 'Nước dâng dần trong ống nối với bình HCl' : p < 1 ? 'Nước phun mạnh vào bình HCl và hóa đỏ' : 'Bình HCl gần đầy nước · bình O₂ không đổi'; } };
  },
});
})();
