/* Hóa 10 – Năng lượng hóa học: đo nhiệt độ của quá trình tỏa nhiệt và thu nhiệt */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, h = Lab.h;
const rnd = (a, b) => a + Math.random() * (b - a);
const EXP = [
  { n: 'CaO + nước', s: 'vôi sống (CaO)', l: 'nước', lc: 0xcfe6ff, lo: 0.5, T1: 72, tau: 3.2, cc: 0xe9e6dc, end: 0xf3f1e8, eo: 0.93, steam: 1, exo: 1, eq: 'CaO(s) + H₂O(l) → Ca(OH)₂(aq)', more: 'Nước nóng lên mạnh, có hơi nước bốc lên; thu được vôi tôi màu trắng đục.' },
  { n: 'NaOH tan trong nước', s: 'vài viên NaOH rắn', l: 'nước', lc: 0xcfe6ff, lo: 0.5, T1: 46, tau: 3.5, cc: 0xffffff, end: 0xcfe6ff, eo: 0.5, exo: 1, eq: 'NaOH(s) → Na⁺(aq) + OH⁻(aq)', more: 'NaOH tan hết, dung dịch trong suốt, thành cốc ấm lên.' },
  { n: 'NH₄Cl tan trong nước', s: 'tinh thể NH₄Cl', l: 'nước', lc: 0xcfe6ff, lo: 0.5, T1: 12, tau: 3.5, cc: 0xfafafa, end: 0xcfe6ff, eo: 0.5, exo: 0, eq: 'NH₄Cl(s) → NH₄⁺(aq) + Cl⁻(aq)', more: 'NH₄Cl tan hết, dung dịch trong suốt, thành cốc lạnh đi (có thể đọng sương bên ngoài).' },
  { n: 'Baking soda + giấm', s: 'bột baking soda (NaHCO₃)', l: 'giấm ăn', lc: 0xf2e6b0, lo: 0.55, T1: 17, tau: 3.0, cc: 0xffffff, end: 0xf4ecc4, eo: 0.6, bub: 1, exo: 0, eq: 'NaHCO₃(s) + CH₃COOH(aq) → CH₃COONa(aq) + CO₂(g) + H₂O(l)', more: 'Sủi bọt khí CO₂ mạnh, thành cốc lạnh đi.' },
];
Lab.register({
  id: 'toa-thu-nhiet', subject: 'hoa', group: 'Hóa 10 · Năng lượng hóa học', icon: '🌡️', title: 'Phản ứng tỏa nhiệt và thu nhiệt', desc: 'Đo nhiệt độ: CaO, NaOH, NH₄Cl, baking soda + giấm',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud; let ei = 0, t = -1, Tc = 25, showC = false, tm = 0, R = {}, hist = [];
    const dark = Lab.mat.matte(0x2b3350, 0.7), steel = Lab.mat.metal(0xc3cad6, 0.3), LV = 1.9, TX = 0.95;
    const bk = Lab.beaker(1.8, 3.3); root.add(bk); const lq = new Lab.Liquid(bk.profile, EXP[0].lc, 0.5); lq.set(0.05, LV); bk.add(lq.mesh);
    const foam = new Lab.Liquid(bk.profile, 0xffffff, 0.85); bk.add(foam.mesh);
    /* nhiệt kế thủy tinh: bầu + cột chất lỏng đỏ + vạch chia mỗi 10 °C */
    const Y0 = 1.1, DY = 0.062, yOf = c => Y0 + c * DY;   // 0 °C ở y = 1.1; 100 °C ở y = 7.3
    root.add(Lab.mesh(new T.CylinderGeometry(0.1, 0.1, 7.6, 16), Lab.mat.glass(0.22), TX, 4.3, 0), Lab.mesh(new T.SphereGeometry(0.17, 16, 12), new T.MeshStandardMaterial({ color: 0xd9303d, roughness: 0.3 }), TX, 0.5, 0));
    const col = Lab.mesh(new T.CylinderGeometry(0.045, 0.045, 1, 10), new T.MeshBasicMaterial({ color: 0xe0303a }), TX, 1, 0); col.castShadow = false; root.add(col);
    for (let c = 0; c <= 100; c += 10) { const tk = Lab.box(c % 50 ? 0.16 : 0.26, 0.025, 0.02, dark, TX + 0.16, yOf(c), 0.1, 0.002); tk.castShadow = false; root.add(tk); if (c % 50 === 0) { const s = Lab.textSprite(String(c), { size: 0.34 }); s.position.set(TX + 0.62, yOf(c), 0.1); root.add(s); } }
    root.add(Lab.box(2.6, 0.26, 1.8, dark, 3.4, 0.13, -1.4), Lab.cyl(0.09, 8.6, steel, 3.4, 4.4, -1.4), Lab.box(2.7, 0.14, 0.2, steel, 2.1, 7.9, -0.7), Lab.box(0.14, 0.14, 1.5, steel, 3.4, 7.9, -0.7), Lab.box(0.5, 0.4, 0.4, dark, TX, 7.9, -0.15));
    /* đĩa đựng chất rắn và các hạt chất rắn */
    const dish = Lab.vessel([[0, 0], [0.9, 0.05], [1.25, 0.35]], { op: 0.2 }); dish.position.set(-4.2, 0, 1); root.add(dish);
    const cm = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }), ch = Array.from({ length: 22 }, () => { const m = new T.Mesh(new T.DodecahedronGeometry(rnd(0.11, 0.2)), cm); m.castShadow = true; root.add(m); const a = rnd(0, 6.3), r = rnd(0, 0.7);
      return { m, h: V(-4.2 + Math.cos(a) * r, 0.16 + rnd(0, 0.3) * (1 - r), 1 + Math.sin(a) * r), e: V(rnd(-1.1, 0.4), 0.2 + rnd(0, 0.25), rnd(-1.0, 1.0)), d: rnd(0, 0.9) }; });
    const bub = Array.from({ length: 26 }, () => { const m = new T.Mesh(new T.SphereGeometry(rnd(0.05, 0.1), 8, 6), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })); m.renderOrder = 4; root.add(m); return { m, u: Math.random(), a: rnd(0, 6.3), r: rnd(0.1, 1.5) }; });
    const stc = document.createElement('canvas'); stc.width = stc.height = 64; { const x = stc.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }
    const stex = new T.CanvasTexture(stc), stm = Array.from({ length: 12 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: stex, transparent: true, depthWrite: false, opacity: 0 })); s.renderOrder = 9; root.add(s); return { s, u: Math.random(), x: rnd(-1.1, 0.5), z: rnd(-1, 1) }; });
    const lbT = ctx.label('25,0 °C', V(TX + 0.2, 8.6, 0), 'red'); lbT.pri = 3; const lbS = ctx.label('', V(-4.2, 1.1, 1)), lbL = ctx.label('', V(-1.9, 2.6, 0.9));
    ctx.view([0.5, 6, 27], [0, 0.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Phản ứng tỏa nhiệt và thu nhiệt', 'Hóa 10 · Năng lượng hóa học');
    ui.p(P, 'Cốc chứa chất lỏng ở <b>25 °C</b>, có cắm nhiệt kế. Cho chất rắn vào cốc và theo dõi nhiệt độ. Đồ thị nhiệt độ theo thời gian vẽ trong khung phía dưới.');
    ui.p(P, 'Với mỗi thí nghiệm: hỏi lớp <b>nhiệt độ sẽ tăng hay giảm</b> → cho chất vào → <b>Hiện kết luận</b>.');
    ui.note(P, 'Nhiệt độ cuối trong mô phỏng là giá trị minh họa; kết quả thật phụ thuộc lượng chất và lượng nước đã dùng.');
    Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', EXP.map(e => `<b>${e.n}:</b> ${e.exo ? 'tỏa nhiệt' : 'thu nhiệt'}, nhiệt độ ${e.exo ? 'tăng' : 'giảm'} (25 → khoảng ${e.T1} °C).<br>${e.eq}`).join('<br><br>') + '<br><br><b>Phản ứng tỏa nhiệt</b> giải phóng năng lượng dưới dạng nhiệt ra môi trường (Δ<sub>r</sub>H &lt; 0). <b>Phản ứng thu nhiệt</b> hấp thụ năng lượng dưới dạng nhiệt từ môi trường (Δ<sub>r</sub>H &gt; 0).');
    function reset() { t = -1; Tc = 25; hist = []; showC = false; }
    function graph() {
      const g = R.g; if (!g) return; const W = 520, H = 110; g.clearRect(0, 0, W, H); g.strokeStyle = '#dfe4f1'; g.lineWidth = 1; g.font = '600 12px "Be Vietnam Pro","Segoe UI",sans-serif'; g.fillStyle = '#65709a';
      const y = c => H - 8 - (c / 80) * (H - 16); for (const c of [0, 25, 50, 75]) { g.beginPath(); g.moveTo(34, y(c)); g.lineTo(W - 4, y(c)); g.stroke(); g.fillText(c + ' °C', 0, y(c) + 4); }
      if (hist.length > 1) { g.strokeStyle = '#c8202f'; g.lineWidth = 3; g.beginPath(); hist.forEach((p, k) => { const x = 34 + p[0] / 16 * (W - 40); k ? g.lineTo(x, y(p[1])) : g.moveTo(x, y(p[1])); }); g.stroke(); }
    }
    function paint() {
      const e = EXP[ei], cv = h('canvas', { width: 520, height: 110, style: 'width:100%;max-width:520px;margin-top:6px;border:1px solid #dfe4f1;border-radius:8px;background:#fff' }); R.g = cv.getContext('2d');
      Lab.hudBox(hud, paint, EXP.map((x, k) => [(k + 1) + '. ' + x.n, () => { ei = k; reset(); }, k === ei ? 'on' : '']), showC ? 'Kết luận · ' + e.n : 'Dự đoán · ' + e.n,
        showC ? `${e.more} Nhiệt độ ${e.exo ? 'tăng' : 'giảm'} từ 25 °C ${e.exo ? 'lên' : 'xuống'} khoảng ${e.T1} °C → quá trình <b>${e.exo ? 'tỏa nhiệt' : 'thu nhiệt'}</b> (${e.exo ? 'giải phóng nhiệt ra môi trường, Δ<sub>r</sub>H &lt; 0' : 'hấp thụ nhiệt của môi trường, Δ<sub>r</sub>H &gt; 0'}).<br><b>${e.eq}</b>`
              : `Cho ${e.s} vào cốc ${e.l} ở 25 °C. <b>Nhiệt độ trong cốc sẽ tăng hay giảm?</b>`,
        [t < 0 ? ['🥄 Cho chất rắn vào cốc', () => { t = 0; hist = [[0, 25]]; }, 'pri'] : ['↺ Làm lại', reset], [showC ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => showC = !showC]], cv);
      graph();
    }
    paint(); let gT = 0;
    return {
      hudOnly: true,
      update(dt) {
        tm += dt; const e = EXP[ei]; if (t >= 0) t += dt;
        const rt = Math.max(0, t - 1.2), k = t < 0 ? 0 : 1 - Math.exp(-rt / e.tau); Tc = 25 + (e.T1 - 25) * k; const q = smooth(clamp(rt / 6));
        if (t >= 0 && t < 16) { gT += dt; if (gT > 0.15) { gT = 0; hist.push([t, Tc]); graph(); } }
        cm.color.set(e.cc); lq.color(new T.Color(e.lc).lerp(new T.Color(e.end), q)); lq.mesh.material.opacity = lerp(e.lo, e.eo, q); lq.set(0.05, LV + 0.12 * clamp(t / 1.5));
        ch.forEach(c => { const a = t < 0 ? 0 : smooth(clamp((t - c.d * 0.6) / 0.9)), s = t < 0 ? 1 : 1 - smooth(clamp((rt - c.d * 2) / 4.5)) * (e.steam ? 0.75 : 1);
          c.m.position.lerpVectors(c.h, c.e, a); c.m.position.y += Math.sin(a * Math.PI) * 3.4; c.m.scale.setScalar(Math.max(0.001, s)); c.m.visible = s > 0.02; });
        const bo = e.bub && t > 1 ? clamp(1 - (t - 1) / 14) : 0; bub.forEach(b => { b.u = (b.u + dt * 0.9) % 1; b.m.visible = bo > 0.03 && b.u < bo + 0.2; b.m.position.set(-0.3 + Math.cos(b.a) * b.r * 0.8, lerp(0.2, LV + 0.1, b.u), Math.sin(b.a) * b.r * 0.8); });
        foam.set(LV + 0.1, LV + 0.1 + 0.5 * bo);
        const so = e.steam ? clamp((Tc - 45) / 25) : 0; stm.forEach(s => { s.u = (s.u + dt * 0.35) % 1; s.s.position.set(s.x + Math.sin(tm + s.u * 6) * 0.2, LV + 0.3 + s.u * 3.2, s.z); s.s.scale.setScalar(0.8 + s.u * 1.6); s.s.material.opacity = so * 0.55 * Math.sin(s.u * Math.PI); });
        const top = yOf(Tc); col.position.y = (0.5 + top) / 2; col.scale.y = top - 0.5;
        lbT.el.textContent = Tc.toFixed(1).replace('.', ',') + ' °C'; lbS.el.textContent = e.s.charAt(0).toUpperCase() + e.s.slice(1); lbS.on = t < 0; lbL.el.textContent = 'Cốc ' + e.l + ' ở 25 °C'; lbL.on = t < 0;
      },
    };
  },
});
})();
