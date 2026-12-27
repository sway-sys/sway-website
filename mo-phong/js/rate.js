/* Hóa 10 – Tốc độ phản ứng: thí nghiệm so sánh các yếu tố ảnh hưởng, mô hình va chạm hiệu quả */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth } = Lab.u, ui = Lab.ui, h = Lab.h;
const rnd = (a, b) => a + Math.random() * (b - a);
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());
const GROUP = 'Hóa 10 · Tốc độ phản ứng';
let glowTex;
const glow = () => {
  if (!glowTex) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,226,120,.8)'); g.addColorStop(1, 'rgba(255,170,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); glowTex = new T.CanvasTexture(c); }
  return glowTex;
};

/* =====================================================================
   CÁC YẾU TỐ ẢNH HƯỞNG ĐẾN TỐC ĐỘ PHẢN ỨNG (dự đoán – kiểm chứng – giải thích)
   ===================================================================== */
const EXP = [
  { n: 'Nồng độ', a: 'HCl 0,5 M', b: 'HCl 2 M', q: 'Hai bình cùng một đoạn dây Mg, cùng nhiệt độ, chỉ khác <b>nồng độ acid</b>.', gas: 'H₂', solid: 'mg', k: [0.02, 0.085], mic: ['H⁺', '#e0683a', 3, 12, 1, 1],
    eq: 'Mg + 2HCl → MgCl<sub>2</sub> + H<sub>2</sub>↑', kl: 'Tăng nồng độ → tốc độ phản ứng tăng',
    look: 'Số hạt H⁺ trong hai bình khác nhau thế nào? Bình nào hạt va vào Mg nhiều hơn?',
    why: 'Nồng độ càng lớn thì trong cùng một thể tích có càng nhiều hạt chất phản ứng → số <b>va chạm hiệu quả</b> trong một đơn vị thời gian tăng → tốc độ phản ứng tăng.' },
  { n: 'Nhiệt độ', a: 'H₂SO₄ 1 M · 25 °C', b: 'H₂SO₄ 1 M · 55 °C', q: 'Hai bình cùng lượng kẽm viên, cùng dung dịch acid, chỉ khác <b>nhiệt độ</b>.', gas: 'H₂', solid: 'zn', k: [0.018, 0.09], mic: ['H⁺', '#e0683a', 8, 8, 0.45, 2.4], heat: true,
    eq: 'Zn + H<sub>2</sub>SO<sub>4</sub> → ZnSO<sub>4</sub> + H<sub>2</sub>↑', kl: 'Tăng nhiệt độ → tốc độ phản ứng tăng',
    look: 'Số hạt hai bình như nhau. Vậy chuyển động của các hạt khác nhau ở điểm nào?',
    why: 'Nhiệt độ cao, các hạt chuyển động nhanh hơn và có năng lượng lớn hơn → số va chạm hiệu quả tăng mạnh → tốc độ tăng. Thường khi tăng 10 °C, tốc độ tăng 2 – 4 lần (hệ số nhiệt độ Van\'t Hoff γ).' },
  { n: 'Diện tích bề mặt', a: 'CaCO₃ dạng khối', b: 'CaCO₃ dạng bột', q: 'Hai bình cùng khối lượng đá vôi, cùng dung dịch HCl 1 M, chỉ khác <b>kích thước hạt chất rắn</b>.', gas: 'CO₂', solid: 'caco3', k: [0.015, 0.1], mic: ['H⁺', '#e0683a', 8, 8, 1, 1],
    eq: 'CaCO<sub>3</sub> + 2HCl → CaCl<sub>2</sub> + CO<sub>2</sub>↑ + H<sub>2</sub>O', kl: 'Tăng diện tích bề mặt → tốc độ phản ứng tăng',
    look: 'Hai bình có <b>cùng 36 ô CaCO₃</b> và <b>cùng số H⁺</b>. H⁺ chạm được vào những ô nào? Bình nào có số lần chạm tăng nhanh hơn?',
    why: 'H⁺ chỉ phản ứng được với CaCO₃ ở <b>bề mặt tiếp xúc</b>; phần nằm sâu bên trong khối đá chưa phản ứng được. Nghiền nhỏ làm diện tích bề mặt tăng lên nhiều lần → số va chạm hiệu quả tăng → tốc độ tăng.' },
  { n: 'Chất xúc tác', a: 'H₂O₂ 3 %', b: 'H₂O₂ 3 % + MnO₂', q: 'Hai bình cùng dung dịch H₂O₂, riêng <b>bình {F}</b> cho thêm một ít bột <b>MnO₂</b>.', gas: 'O₂', solid: 'cat', k: [0.0012, 0.09], mic: ['H₂O₂', '#2f7fe0', 6, 6, 1, 1],
    eq: '2H<sub>2</sub>O<sub>2</sub> <span style="font-weight:500">(xt MnO<sub>2</sub>)</span> → 2H<sub>2</sub>O + O<sub>2</sub>↑', kl: 'Chất xúc tác làm tốc độ phản ứng tăng',
    look: 'H₂O₂ biến đổi thành H₂O và O₂ ở <b>chỗ nào</b>? Các hạt MnO₂ có bị mất đi không?',
    why: 'Chất xúc tác làm <b>giảm năng lượng hoạt hóa</b> nên nhiều va chạm trở thành va chạm hiệu quả hơn → tốc độ tăng. Chất xúc tác <b>không bị tiêu hao</b>: sau phản ứng MnO₂ vẫn còn nguyên.' },
];
const OPTP = ['Bình A', 'Bình B', 'Như nhau'];

Lab.register({
  id: 'yeu-to-toc-do', subject: 'hoa', group: GROUP, icon: '⏱️', title: 'Các yếu tố ảnh hưởng đến tốc độ', desc: 'Dự đoán – kiểm chứng – giải thích',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const S = EXP.map(() => ({ pred: null, run: false, done: false, expl: false }));
    /* đáp án đúng nằm ở bình A trong hai thí nghiệm, ở bình B trong hai thí nghiệm còn lại; thứ tự xáo mỗi lần mở trang hoặc làm lại */
    let SW = []; const shuffle = () => { SW = [0, 0, 1, 1]; for (let k = 3; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [SW[k], SW[j]] = [SW[j], SW[k]]; } }; shuffle();
    const kd = i => i ^ SW[cur], win = k => SW[k] ? 0 : 1, nmF = k => win(k) ? 'B' : 'A', fill = (k, x) => x.replace(/\{F\}/g, nmF(k));   // kd(i) = 1: bình phản ứng nhanh hơn
    let cur = 0, micro = false, t = 0, running = false, gT = 0;
    const VM = 60, TMAX = 80, SPEED = 5, FX = 2.8, CX = 3.0, PY = 0.39;
    const vol = (i, tt) => VM * (1 - Math.exp(-EXP[cur].k[kd(i)] * tt));
    const dark = Lab.mat.matte(0x1f2740, 0.6), grey = Lab.mat.metal(0xaab2c0, 0.45);
    const bubGeo = new T.SphereGeometry(0.07, 10, 8), bubMat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, depthWrite: false });
    /* hai bình tam giác, mỗi bình nối với một ống đo thể tích khí có pit-tông */
    const F = [-1, 1].map((sg, i) => {
      const g = new T.Group(); g.position.x = sg * FX; root.add(g);
      const fl = Lab.erlenmeyer(1.7, 4.0); g.add(fl);
      const lq = new Lab.Liquid(fl.profile, 0xcfe0f5, 0.3); lq.set(0.06, 1.7); fl.add(lq.mesh);
      g.add(Lab.cyl(0.5, 0.45, Lab.mat.matte(0x8a4b32, 0.9), 0, 4.0, 0));
      const tb = Lab.tube([[0, 4.2, 0], [sg * 0.5, 5.0, 0], [sg * 1.7, 4.5, 0], [sg * 2.3, 1.5, 0], [sg * 2.55, 0.62, 0], [sg * CX, 0.55, 0]], 0.07, Lab.mat.glass(0.35)); tb.castShadow = false; tb.renderOrder = 6; g.add(tb);
      const cy = Lab.vessel([[0, 0.3], [0.55, 0.3], [0.55, 5.5]]); cy.position.x = sg * CX; g.add(cy);
      g.add(Lab.box(1.5, 0.3, 1.5, dark, sg * CX, 0.15, 0, 0.06));
      const gas = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 1, 24), new T.MeshBasicMaterial({ color: 0xbfe3ff, transparent: true, opacity: 0.28, depthWrite: false })); gas.position.x = sg * CX; g.add(gas);
      const pis = new T.Group(); pis.position.x = sg * CX; pis.add(Lab.cyl(0.5, 0.14, dark, 0, 0, 0), Lab.cyl(0.06, 1.3, grey, 0, 0.7, 0), Lab.cyl(0.3, 0.08, dark, 0, 1.38, 0)); g.add(pis);
      const solid = new T.Group(); g.add(solid);
      // đĩa đặt chất rắn trước bình: học sinh nhìn thấy chất rắn ngay từ lúc dự đoán
      const dish = Lab.mesh(new T.CylinderGeometry(1.45, 1.3, 0.1, 40), Lab.mat.matte(0x54628a, 0.5), 0, 0.05, 3.4); g.add(dish);
      const bub = []; for (let k = 0; k < 14; k++) { const m = new T.Mesh(bubGeo, bubMat); m.userData = { u: Math.random(), a: rnd(0, 6.28), r: rnd(0.1, 0.9), s: rnd(0.7, 1.3) }; g.add(m); bub.push(m); }
      const mic = new T.Group(); g.add(mic);
      const plate = new T.Group(); plate.position.set(sg * 4.25, 0, 0); root.add(plate);
      const hot = new T.MeshStandardMaterial({ color: 0x3a3f4d, roughness: 0.6, emissive: 0xff3b1e, emissiveIntensity: 0 });
      plate.add(Lab.box(6.4, PY - 0.03, 3.5, dark, 0, (PY - 0.03) / 2, 0, 0.08), Lab.mesh(new T.CylinderGeometry(1.75, 1.75, 0.04, 40), hot, -sg * 1.45, PY - 0.02, 0));
      const lb = ctx.label('', V(0, 5.9, 0), i ? 'red' : 'blue'); lb.anchor = new T.Object3D(); lb.anchor.position.set(sg * 0.2, 5.75, 0); g.add(lb.anchor); lb.pri = 3;
      const lbV = ctx.label('', pis); lbV.anchor = new T.Object3D(); lbV.anchor.position.y = 1.75; pis.add(lbV.anchor); lbV.pri = 2;
      return { g, lq, gas, pis, solid, dish, bub, mic, ps: [], plate, hot, lb, lbV, sg };
    });
    function mkSolid(kind, i, grp) {
      Lab.clearGroup(grp);
      const sph = (r, mat, n, R, y0) => { const geo = new T.SphereGeometry(r, 10, 8); for (let k = 0; k < n; k++) { const a = rnd(0, 6.28), d = Math.sqrt(Math.random()) * R; grp.add(Lab.mesh(geo, mat, Math.cos(a) * d, y0 + rnd(0, r * 1.5), Math.sin(a) * d)); } };
      // bột mịn: một ụ thấp, mặt lấm tấm hạt li ti
      const powder = (mat, R, H) => {
        const hg = d => H * (Math.cos(Math.PI * Math.min(1, d / R)) + 1) / 2, pr = []; for (let k = 0; k <= 10; k++) pr.push([R * k / 10 + 0.001, 0.1 + hg(R * k / 10)]);
        const md = new T.Mesh(Lab.lathe(pr.reverse(), 40), mat); md.castShadow = md.receiveShadow = true; grp.add(md);
        const n = 420, im = new T.InstancedMesh(new T.SphereGeometry(0.022, 6, 5), mat, n), o = new T.Object3D();
        for (let k = 0; k < n; k++) { const a = rnd(0, 6.28), d = Math.pow(Math.random(), 0.6) * R * 1.12; o.position.set(Math.cos(a) * d, 0.1 + hg(d) + rnd(0, 0.02), Math.sin(a) * d); o.scale.setScalar(rnd(0.6, 1.5)); o.updateMatrix(); im.setMatrixAt(k, o.matrix); }
        grp.add(im);
      };
      if (kind === 'mg') { const m = Lab.mat.metal(0xc9ced6, 0.4); for (let k = 0; k < 4; k++) { const b = Lab.box(0.9, 0.05, 0.22, m, rnd(-0.3, 0.3), 0.14 + k * 0.06, rnd(-0.2, 0.2), 0.02); b.rotation.y = rnd(0, 3); b.rotation.z = rnd(-0.25, 0.25); grp.add(b); } }
      else if (kind === 'zn') sph(0.2, Lab.mat.metal(0x8f97a6, 0.55), 6, 0.7, 0.3);
      else if (kind === 'caco3') { const m = Lab.mat.matte(0xf3efe6, 0.95); if (i === 0) grp.add(Lab.mesh(new T.IcosahedronGeometry(0.62, 0), m, 0, 0.62, 0)); else powder(m, 1.15, 0.3); }
      else if (kind === 'cat' && i === 1) powder(Lab.mat.matte(0x14151a, 0.9), 1.0, 0.3);
    }
    /* mỗi hạt giữ một ô riêng trong lòng chất lỏng nên không che nhau */
    const slots = gap => { const o = []; [0.5, 0.95, 1.4].forEach(y => { const r = (1.7 - (y - 0.12) * 0.444) * 0.82, n = Math.floor(2 * r / gap) + 1; for (let c = 0; c < n; c++) o.push({ x: n > 1 ? -r + c * 2 * r / (n - 1) : 0, y, used: false }); }); return o; };
    const take = f => { const fr = f.sl.filter(s => !s.used), s = fr[Math.floor(Math.random() * fr.length)]; s.used = true; return s; };
    const spot = s => V(s.x + rnd(-0.03, 0.03), s.y + rnd(-0.05, 0.05), rnd(-0.25, 0.25));
    function fillMic() {
      if (lensOn()) { F.forEach(f => { Lab.clearGroup(f.mic); f.ps = []; }); lensReset(); return; }
      const m = EXP[cur].mic, wide = m[0].length > 2;
      F.forEach((f, i) => { Lab.clearGroup(f.mic); f.ps = []; f.sl = slots(wide ? 0.62 : 0.46); for (let k = 0; k < Math.min(m[2 + kd(i)], f.sl.length - 2); k++) { const sp = Lab.ionSprite(m[0], m[1], wide ? 0.42 : 0.32); f.mic.add(sp); const s = take(f), a = spot(s); sp.position.copy(a); f.ps.push({ sp, s, a, b: null, t: 1, dur: rnd(1.6, 2.6) / m[4 + kd(i)] }); } });
    }
    /* ===== kính phóng to bề mặt chất rắn (thí nghiệm diện tích bề mặt và chất xúc tác) =====
       tọa độ trong kính: bán kính 1; u = cạnh một ô CaCO₃. Cả hai bình luôn có cùng số ô và cùng số hạt. */
    const lensOn = () => EXP[cur].solid === 'caco3' || EXP[cur].solid === 'cat';
    const LW = 720, LH = 850, LR = 335, LX = 360, LY = 345, U = 0.14, NP = 14; let IR = 0.078;
    const spr = (t, c) => Lab.ionSprite(t, c, 1).material.map.image, IM = { h: spr('H⁺', '#e0683a'), p: spr('H₂O₂', '#2f7fe0'), w: spr('H₂O', '#1f9d8b'), o: spr('O₂', '#d23b48') };
    const LN = F.map(f => {
      const c = document.createElement('canvas'); c.width = LW; c.height = LH;
      const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); sp.renderOrder = 20; sp.visible = false; root.add(sp);
      return { x: c.getContext('2d'), tex, sp, sg: f.sg, bl: [], ps: [], fx: [], n: 0, odd: 0 };
    });
    function lensReset() {
      const cat = EXP[cur].solid === 'cat'; IR = cat ? 0.1 : 0.078;
      LN.forEach((L, i) => {
        const j = kd(i); L.n = L.odd = 0; L.fx = []; L.bl = []; L.ps = []; L.cat = cat; L.j = j;
        if (!cat && !j) L.bl.push({ x: -3 * U, y: -3 * U, m: 6 });                                   // một khối 6 × 6 = 36 ô
        else if (!cat) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) L.bl.push({ x: a * 0.47 - U + rnd(-0.012, 0.012), y: b * 0.47 - U + rnd(-0.012, 0.012), m: 2 });   // 9 mảnh 2 × 2 = 36 ô
        else if (j) [[-0.42, 0.42], [0.12, 0.56], [0.5, 0.2]].forEach(([x, y]) => L.bl.push({ x: x - U, y: y - U, m: 2 }));
        for (let k = 0, g = 0; k < NP && g < 4000; g++) {
          const a = rnd(0, 6.28), d = Math.sqrt(Math.random()) * 0.88, x = Math.cos(a) * d, y = Math.sin(a) * d;
          if (L.bl.some(b => hit(b, x, y)) || (g < 3000 && L.ps.some(p => Math.hypot(p.x - x, p.y - y) < IR * 2))) continue;
          const v = rnd(0, 6.28); L.ps.push({ x, y, vx: Math.cos(v) * 0.42, vy: Math.sin(v) * 0.42, t: cat ? 'p' : 'h' }); k++;
        }
      });
    }
    const hit = (b, x, y) => { const w = b.m * U, qx = clamp(x, b.x, b.x + w), qy = clamp(y, b.y, b.y + w); return Math.hypot(x - qx, y - qy) < IR ? { qx, qy } : null; };
    function lensStep(L, d) {
      if (L.cat && !L.j && Math.random() < d * 0.07) { const p = L.ps.find(q => q.t === 'p'); if (p) { p.t = 'w'; L.n++; if (++L.odd % 2 === 0) L.nw = { x: p.x, y: p.y, vx: 0, vy: 0, t: 'o', a: 1 }; } }   // không xúc tác: vẫn phân hủy nhưng rất chậm
      for (const p of L.ps) {
        if (p.t === 'o') { p.y -= d * 0.5; p.a = Math.min(1, (p.y + 0.98) / 0.2); continue; }        // khí O₂ thoát lên
        p.x += p.vx * d; p.y += p.vy * d;
        const r = Math.hypot(p.x, p.y), lim = 0.97 - IR; if (r > lim) { const nx = p.x / r, ny = p.y / r, vn = p.vx * nx + p.vy * ny; p.x = nx * lim; p.y = ny * lim; if (vn > 0) { const a = Math.atan2(-ny, -nx) + rnd(-1.1, 1.1); p.vx = Math.cos(a) * 0.42; p.vy = Math.sin(a) * 0.42; } }
        for (const b of L.bl) {
          const q = hit(b, p.x, p.y); if (!q) continue;
          let nx = p.x - q.qx, ny = p.y - q.qy, l = Math.hypot(nx, ny); if (l < 1e-5) { nx = p.x - (b.x + b.m * U / 2); ny = p.y - (b.y + b.m * U / 2); l = Math.hypot(nx, ny) || 1; } nx /= l; ny /= l;
          p.x = q.qx + nx * (IR + 0.001); p.y = q.qy + ny * (IR + 0.001);
          const vn = p.vx * nx + p.vy * ny; if (vn >= 0) continue;
          const a = Math.atan2(p.vy - 2 * vn * ny, p.vx - 2 * vn * nx) + rnd(-0.3, 0.3); p.vx = Math.cos(a) * 0.42; p.vy = Math.sin(a) * 0.42;
          if (L.cat) { if (p.t !== 'p' || Math.random() < 0.35) continue; p.t = 'w'; L.n++; if (++L.odd % 2 === 0) L.nw = { x: p.x, y: p.y, vx: 0, vy: 0, t: 'o', a: 1 }; } else L.n++;
          L.fx.push({ x: q.qx, y: q.qy, l: 1 });
        }
      }
      if (L.nw) { L.ps.push(L.nw); L.nw = null; }
      for (let a = 0; a < L.ps.length; a++) for (let b = a + 1; b < L.ps.length; b++) {                // hai hạt gặp nhau thì bật ra
        const p = L.ps[a], q = L.ps[b]; if (p.t === 'o' || q.t === 'o') continue; const dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy); if (l > IR * 2 || l < 1e-5) continue;
        if ((q.vx - p.vx) * dx + (q.vy - p.vy) * dy < 0) { [p.vx, q.vx] = [q.vx, p.vx]; [p.vy, q.vy] = [q.vy, p.vy]; }
      }
      L.ps = L.ps.filter(p => p.t !== 'o' || p.a > 0); L.fx.forEach(e => e.l -= d * 2.2); L.fx = L.fx.filter(e => e.l > 0);
    }
    function lensDraw(L) {
      const x = L.x, X = v => LX + v * LR, Y = v => LY + v * LR, ff = '"Be Vietnam Pro","Segoe UI",sans-serif'; x.clearRect(0, 0, LW, LH);
      x.save(); x.beginPath(); x.arc(LX, LY, LR, 0, 7); x.clip(); x.fillStyle = '#17305e'; x.fillRect(0, 0, LW, LH);
      for (const b of L.bl) {
        const w = U * LR;
        for (let r = 0; r < b.m; r++) for (let c = 0; c < b.m; c++) {
          const edge = !r || !c || r === b.m - 1 || c === b.m - 1;
          x.fillStyle = L.cat ? '#33363f' : edge ? '#fff3cf' : '#8f9099'; x.strokeStyle = L.cat ? '#666b7a' : '#6d6656'; x.lineWidth = 2; x.fillRect(X(b.x) + c * w, Y(b.y) + r * w, w, w); x.strokeRect(X(b.x) + c * w, Y(b.y) + r * w, w, w);
        }
        x.strokeStyle = L.cat ? '#c9cede' : '#ffb21e'; x.lineWidth = 6; x.strokeRect(X(b.x), Y(b.y), w * b.m, w * b.m);
        if (L.cat) { x.fillStyle = '#fff'; x.font = '800 32px ' + ff; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('MnO₂', X(b.x) + w, Y(b.y) + w); }
      }
      for (const e of L.fx) { const g = x.createRadialGradient(X(e.x), Y(e.y), 2, X(e.x), Y(e.y), 46); g.addColorStop(0, `rgba(255,240,120,${e.l})`); g.addColorStop(1, 'rgba(255,150,30,0)'); x.fillStyle = g; x.beginPath(); x.arc(X(e.x), Y(e.y), 46, 0, 7); x.fill(); }
      const d = IR * LR * 2.12; for (const p of L.ps) { x.globalAlpha = p.t === 'o' ? Math.max(0, p.a) : 1; x.drawImage(IM[p.t], X(p.x) - d / 2, Y(p.y) - d / 2, d, d); } x.globalAlpha = 1;
      x.restore(); x.strokeStyle = '#fff'; x.lineWidth = 12; x.beginPath(); x.arc(LX, LY, LR, 0, 7); x.stroke();
      const cap = L.cat ? `Đã phân hủy: ${L.n}/${NP} H₂O₂` : `H⁺ chạm CaCO₃: ${L.n} lần`;
      x.fillStyle = 'rgba(255,255,255,.96)'; x.beginPath(); x.roundRect(35, 715, LW - 70, 92, 46); x.fill(); x.fillStyle = '#1f2a55'; x.font = '800 46px ' + ff; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(cap, LW / 2, 763); L.tex.needsUpdate = true;
    }
    function lensUpdate(dt) {
      const k = lensOn() ? smooth(camK) : 0, w = 5.55 * Math.max(0.02, k);
      LN.forEach(L => { L.sp.visible = k > 0.01; if (!L.sp.visible) return; L.sp.scale.set(w, w * LH / LW, 1); L.sp.position.set(L.sg * FX, 0.3 + 2.35 * k, 0); if (micro && k > 0.9) for (let r = Math.min(dt, 0.1); r > 0; r -= 0.02) lensStep(L, Math.min(r, 0.02)); lensDraw(L); });
    }
    ctx.view([0, 5.6, 22], [0, 2.7, 0], { max: 70 });
    const CAM = [[V(0, 5.6, 22), V(0, 2.7, 0)], [V(0, 4.4, 16.5), V(0, 2.5, 0)]]; CAM.forEach(c => c[0].sub(c[1]).multiplyScalar(Lab.fit()).add(c[1])); let camK = 0, camT = 0, camMove = false;
    const zoom = k => { camT = k; camMove = true; };
    /* đồ thị V – t (nằm trong khung dẫn dắt) */
    const cv = h('canvas', { width: 480, height: 250, style: 'width:240px;height:125px;flex:none;border:1px solid #dfe4f1;border-radius:10px;background:#fff' }), g2 = cv.getContext('2d');
    function graph() {
      const W = 480, H = 250, L = 56, B = 40, X = tt => L + tt / TMAX * (W - L - 16), Y = v => H - B - v / (VM * 1.08) * (H - B - 22);
      g2.clearRect(0, 0, W, H); g2.lineWidth = 2; g2.strokeStyle = '#9aa4c4'; g2.beginPath(); g2.moveTo(L, 14); g2.lineTo(L, H - B); g2.lineTo(W - 10, H - B); g2.stroke();
      g2.font = '600 19px "Be Vietnam Pro","Segoe UI",sans-serif'; g2.fillStyle = '#65709a'; g2.textAlign = 'right'; g2.textBaseline = 'middle';
      [0, 20, 40, 60].forEach(v => { g2.fillText(v, L - 7, Y(v)); g2.strokeStyle = '#eef1f8'; g2.beginPath(); g2.moveTo(L, Y(v)); g2.lineTo(W - 10, Y(v)); if (v) g2.stroke(); });
      g2.textAlign = 'center'; g2.textBaseline = 'top'; [0, 20, 40, 60, 80].forEach(v => g2.fillText(v, X(v), H - B + 6));
      g2.textAlign = 'left'; g2.fillText('V khí ' + EXP[cur].gas + ' (mL) theo t (s)', L + 8, 2);
      if (!S[cur].run) return;
      [['#2f4a94', 0, 'A'], ['#c8202f', 1, 'B']].forEach(([c, i, nm]) => {
        g2.strokeStyle = c; g2.lineWidth = 4; g2.beginPath(); for (let tt = 0; tt <= t + 0.01; tt += 1) g2[tt ? 'lineTo' : 'moveTo'](X(tt), Y(vol(i, tt))); g2.lineTo(X(t), Y(vol(i, t))); g2.stroke();
        g2.fillStyle = c; g2.font = '800 21px "Be Vietnam Pro","Segoe UI",sans-serif'; g2.textBaseline = 'middle'; g2.fillText(nm, Math.min(X(t) + 6, W - 22), Y(vol(i, t)) - (i ? 12 : -12));
      });
    }
    /* bảng bên phải */
    ui.title(P, 'Các yếu tố ảnh hưởng đến tốc độ phản ứng', 'Hóa 10 · Tốc độ phản ứng');
    ui.p(P, 'Mỗi thí nghiệm có hai bình <b>chỉ khác nhau một yếu tố</b>. Với mỗi thí nghiệm: <b>dự đoán</b> → <b>cho phản ứng và đo thể tích khí</b> → <b>xem các hạt</b> để giải thích.');
    const prog = ui.h3(P, ''), list = h('div'); P.append(list);
    ui.h3(P, 'Số liệu đo');
    const kv = ui.kv(P, [['Thời gian t', 't'], ['V khí bình A', 'a'], ['V khí bình B', 'b'], ['Tốc độ trung bình bình A', 'va'], ['Tốc độ trung bình bình B', 'vb']]);
    ui.note(P, 'Tốc độ trung bình tính theo thể tích khí: <b>v̄ = ΔV / Δt</b> (mL/s). Đường nào trên đồ thị <b>dốc hơn</b> thì phản ứng nhanh hơn.');
    ui.h3(P, 'Bảng ghi kết quả'); const tb = h('div'); P.append(tb);
    ui.btn(ui.row(P), '↺ Làm lại từ đầu', () => { S.forEach(s => Object.assign(s, { pred: null, run: false, done: false, expl: false })); micro = false; zoom(0); shuffle(); pick(0); });
    const dt0 = h('details', null, h('summary', { style: 'cursor:pointer;font-weight:700;color:#c8202f;font-size:12.5px;margin:12px 0 6px', html: 'Kết luận (mở sau khi học sinh đã tự rút ra)' })); P.append(dt0);
    ui.eq(dt0, 'Tốc độ phản ứng <b>tăng</b> khi: tăng <b>nồng độ</b>, tăng <b>nhiệt độ</b>, tăng <b>diện tích bề mặt</b> chất rắn, có <b>chất xúc tác</b>.');
    ui.eq(dt0, 'Với phản ứng có <b>chất khí</b>: tăng <b>áp suất</b> (nén khí) làm nồng độ khí tăng → tốc độ tăng. Xem mô phỏng “Mô hình va chạm”.', true);
    function paintPanel() {
      prog.innerHTML = `Các thí nghiệm · đã làm ${S.filter(s => s.done).length}/${EXP.length}`;
      list.innerHTML = '';
      EXP.forEach((e, k) => list.append(h('button', { class: 'btn' + (k === cur ? ' on' : ''), style: 'display:flex;justify-content:space-between;gap:8px;width:100%;margin:3px 0;text-align:left', onclick: () => pick(k), html: `<span>${k + 1}. ${e.n}</span><span style="font-weight:500;opacity:.85">${S[k].done ? '✓ đã làm' : S[k].pred !== null ? 'đã dự đoán' : 'chưa làm'}</span>` })));
      const cs = 'padding:5px 4px;border:1px solid #dfe4f1;';
      tb.innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:12.3px"><tr>${['Yếu tố', 'Nhanh hơn', 'Kết luận'].map(x => `<th style="${cs}background:#eaeefa;text-align:left">${x}</th>`).join('')}</tr>` +
        EXP.map((e, k) => `<tr><td style="${cs}">${e.n}</td><td style="${cs}font-weight:700;color:#c8202f">${S[k].done ? `Bình ${nmF(k)}<br><span style="font-weight:500">${EXP[k].b}</span>` : ''}</td><td style="${cs}">${S[k].expl ? e.kl.replace(' → tốc độ phản ứng tăng', ' → tăng').replace('Chất xúc tác làm tốc độ phản ứng tăng', 'Có xúc tác → tăng') : ''}</td></tr>`).join('') + '</table>';
    }
    /* khung dẫn dắt */
    function paintHud() {
      const e = EXP[cur], s = S[cur], big = 'font-size:14px;padding:9px 16px', row = h('div', { class: 'row', style: 'margin:0' });
      const B = (label, fn, cls) => row.append(h('button', { class: 'btn ' + (cls || ''), style: big, html: label, onclick: () => { fn(); paintHud(); paintPanel(); } }));
      const chips = h('div', { class: 'chips', style: 'align-items:center' });
      EXP.forEach((x, k) => chips.append(h('button', { class: k === cur ? 'on' : S[k].done ? 'done' : '', html: (S[k].done ? '✓ ' : '') + x.n, onclick: () => pick(k) })));
      chips.append(h('button', { style: 'margin-left:auto;font-size:12.5px;padding:5px 12px;' + (micro ? 'background:#c8202f;border-color:#c8202f;color:#fff' : 'color:#c8202f;border-color:#c8202f'), html: '🔬 Các hạt: ' + (micro ? 'đang hiện' : 'đang ẩn'), onclick: () => { micro = !micro; if (micro && lensOn()) lensReset(); zoom(micro ? 1 : 0); paintHud(); } }));
      const start = () => { s.run = true; s.done = false; t = 0; running = true; };
      let tt, html;
      if (s.pred === null) { tt = 'Bước 1 · Dự đoán'; html = `${fill(cur, e.q)} Theo em, bình nào thoát khí <b>nhanh hơn</b>?`; OPTP.forEach((o, i) => B(o, () => s.pred = i)); }
      else if (!s.run) { tt = 'Bước 2 · Kiểm chứng'; html = `Dự đoán của lớp: <b>${OPTP[s.pred]}</b>. Cho chất rắn vào hai bình cùng lúc và theo dõi thể tích khí ${e.gas}.`; B('▶ Bắt đầu phản ứng', start, 'pri'); B('Đổi dự đoán', () => s.pred = null); }
      else if (!s.done) { tt = 'Bước 2 · Đang phản ứng…'; html = 'Quan sát bọt khí, pit-tông và đồ thị. Đường của bình nào <b>dốc hơn</b>?'; }
      else if (!s.expl) {
        tt = `Kết quả: bình ${nmF(cur)} phản ứng nhanh hơn`; html = (s.pred === win(cur) ? '✅ Dự đoán <b>đúng</b>.' : `❌ Dự đoán <b>chưa đúng</b> (lớp chọn: ${OPTP[s.pred].toLowerCase()}).`) + ' ' + (micro ? e.look : 'Vì sao lại như vậy?');
        if (!micro) B(lensOn() ? '🔬 Bước 3 · Phóng to bề mặt' : '🔬 Bước 3 · Xem các hạt', () => { micro = true; if (lensOn()) lensReset(); zoom(1); }, 'pri'); else if (lensOn()) B('↺ Đếm lại từ đầu', lensReset); B('💡 Hiện giải thích', () => s.expl = true, micro ? 'pri' : ''); B('↺ Chạy lại', start);
      } else { tt = e.kl; html = e.why + `<br><b>${e.eq}</b>`; const nx = S.findIndex(x => !x.done); if (nx >= 0) B('Thí nghiệm tiếp theo ▶', () => pick(nx, true), 'pri'); else html += '<br>Đã làm đủ 4 thí nghiệm: hãy nêu các yếu tố ảnh hưởng đến tốc độ phản ứng.'; }
      hud.classList.add('on'); hud.innerHTML = '';
      hud.append(chips, h('div', { style: 'display:flex;gap:12px;align-items:flex-start' }, h('div', { style: 'flex:1;min-width:0' }, h('div', { class: 'stepinfo' }, h('b', { html: tt }), h('p', { html })), row), cv));
      graph();
    }
    function pick(k, quiet) {
      cur = k; const e = EXP[k], s = S[k]; if (s.run && !s.done) s.run = false;
      running = false; t = s.done ? TMAX : 0;
      F.forEach((f, i) => { mkSolid(e.solid, kd(i), f.solid); f.lb.el.textContent = `Bình ${i ? 'B' : 'A'}: ${kd(i) ? e.b : e.a}`; f.plate.visible = !!e.heat; f.g.position.y = e.heat ? PY : 0; f.hot.emissiveIntensity = e.heat && kd(i) ? 1.6 : 0; });
      fillMic(); if (!quiet) { paintHud(); paintPanel(); }
    }
    pick(0);
    return {
      hudOnly: true,
      update(dtt, time) {
        const e = EXP[cur], s = S[cur];
        if (running) { t += dtt * SPEED; if (t >= TMAX) { t = TMAX; running = false; s.done = true; paintHud(); paintPanel(); } }
        gT += dtt; if (gT > 0.12) { gT = 0; if (running) graph(); }
        const fm = n => n.toFixed(n < 10 ? 1 : 0).replace('.', ',');
        F.forEach((f, i) => {
          const v = s.run ? vol(i, t) : 0, py = 0.62 + v / VM * 4.1, rate = s.run && running ? clamp(e.k[kd(i)] * Math.exp(-e.k[kd(i)] * t) / 0.06) : 0;
          f.pis.position.y = py; f.gas.scale.y = Math.max(0.01, py - 0.37); f.gas.position.y = 0.3 + (py - 0.3) / 2;
          f.lbV.el.textContent = `V = ${fm(v)} mL`;
          const onDish = e.solid === 'caco3' || e.solid === 'cat';   // chỉ thí nghiệm bề mặt và xúc tác mới bày chất rắn ra đĩa
          f.dish.visible = onDish && f.solid.children.length > 0; f.dish.material.color.set(e.solid === 'cat' ? 0xf1f3f8 : 0x54628a);   // bột đen trên đĩa sáng, bột trắng trên đĩa sẫm
          f.solid.visible = s.run || onDish; f.dish.position.y = 0.05 - f.g.position.y;
          if (s.run) f.solid.position.set(0, 0, 0); else f.solid.position.set(0, 0.02 - f.g.position.y, 3.4);
          if (e.solid !== 'cat') f.solid.scale.setScalar(1 - 0.72 * v / VM);
          const nb = Math.ceil(rate * f.bub.length);
          f.bub.forEach((m, k) => { const d = m.userData; d.u = (d.u + dtt * d.s * (0.5 + rate)) % 1; const y = 0.25 + d.u * 1.45, r = (1.7 - (y - 0.12) * 0.444) * 0.8 * d.r; m.visible = k < nb; m.position.set(Math.cos(d.a) * r, y, Math.sin(d.a) * r); });
          f.mic.visible = micro;
          for (const p of f.ps) { p.t += dtt / p.dur; if (p.t >= 1 || !p.b) { if (p.b) p.a.copy(p.b); const ns = take(f); p.s.used = false; p.s = ns; p.b = spot(ns); p.t = 0; } p.sp.position.lerpVectors(p.a, p.b, smooth(p.t)); }
          kv[i ? 'b' : 'a'].textContent = fm(v) + ' mL'; kv[i ? 'vb' : 'va'].textContent = t > 0.5 && s.run ? (v / t).toFixed(2).replace('.', ',') + ' mL/s' : '–';
        });
        kv.t.textContent = s.run ? Math.round(t) + ' s' : '–';
        if (camMove) { camK += clamp(camT - camK, -dtt * 1.4, dtt * 1.4); const k = smooth(camK); ctx.camera.position.lerpVectors(CAM[0][0], CAM[1][0], k); ctx.controls.target.lerpVectors(CAM[0][1], CAM[1][1], k); if (camK === camT) camMove = false; }
        lensUpdate(dtt);
      },
    };
  },
});

/* =====================================================================
   MÔ HÌNH VA CHẠM: va chạm hiệu quả và năng lượng hoạt hóa
   ===================================================================== */
const QS = [
  { n: 'Nồng độ', q: 'Nếu <b>tăng gấp đôi số hạt</b> A và B trong bình thì số va chạm hiệu quả mỗi giây sẽ thế nào?', ans: 0, how: 'Kéo thanh <b>Số hạt mỗi chất</b> ở bảng bên phải, chờ vài giây rồi so sánh số va chạm hiệu quả mỗi giây.',
    why: 'Nhiều hạt hơn trong cùng thể tích → các hạt gặp nhau thường xuyên hơn → số va chạm hiệu quả mỗi giây <b>tăng</b> → tốc độ tăng.' },
  { n: 'Nhiệt độ', q: 'Nếu <b>tăng nhiệt độ</b> thì <b>tỉ lệ</b> va chạm hiệu quả (trên tổng số va chạm) sẽ thế nào?', ans: 0, how: 'Kéo thanh <b>Nhiệt độ</b>, quan sát các hạt và dòng “Tỉ lệ va chạm hiệu quả”.',
    why: 'Nhiệt độ cao → hạt chuyển động nhanh, nhiều hạt có năng lượng ≥ E<sub>a</sub> hơn → <b>tỉ lệ va chạm hiệu quả tăng</b> (và số va chạm cũng tăng nhẹ) → tốc độ tăng mạnh.' },
  { n: 'Áp suất', q: 'Nếu <b>nén bình</b> còn một nửa thể tích (tăng áp suất chất khí) thì tốc độ phản ứng sẽ thế nào?', ans: 0, how: 'Kéo thanh <b>Thể tích bình</b> về 50 % và so sánh số va chạm hiệu quả mỗi giây.',
    why: 'Nén khí → cùng số hạt trong thể tích nhỏ hơn, tức nồng độ khí tăng → va chạm nhiều hơn → tốc độ <b>tăng</b>. Áp suất chỉ ảnh hưởng đến phản ứng có chất khí.' },
  { n: 'Chất xúc tác', q: 'Khi thêm <b>chất xúc tác</b>, số va chạm giữa A và B mỗi giây (tính cả va chạm không hiệu quả) sẽ thế nào?', ans: 1, how: 'Bật <b>Có chất xúc tác</b>, so sánh dòng “Va chạm A – B mỗi giây” và dòng “Tỉ lệ va chạm hiệu quả”.',
    why: 'Số va chạm gần như <b>không đổi</b>. Chất xúc tác làm <b>giảm năng lượng hoạt hóa E<sub>a</sub></b> nên nhiều va chạm đủ năng lượng hơn → tỉ lệ va chạm hiệu quả tăng → tốc độ tăng.' },
];
const OPTQ = ['Tăng', 'Không đổi', 'Giảm'];

Lab.register({
  id: 'va-cham-hieu-qua', subject: 'hoa', group: GROUP, icon: '💥', title: 'Mô hình va chạm', desc: 'Va chạm hiệu quả, năng lượng hoạt hóa',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    let N = 20, Tk = 300, vl = 1, cat = false, make = false, clock = 0, t0 = 0, nEff = 0, nAll = 0, nProd = 0, hits = [], alls = [], ps = [], uiT = 0, qi = 0;
    const HX = 5.5, HY = 3, HZ = 3, R = 0.42, EA = [16, 8], WIN = 8;
    const QS2 = QS.map(() => ({ pred: null, expl: false }));
    const geo = new T.SphereGeometry(R, 22, 16), mk = c => new T.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.05 }), MAT = [mk(0x5b82f0), mk(0xe8505c), mk(0x45b874)];
    root.add(new T.AmbientLight(0xffffff, 0.55));
    const bx = new T.Group(); root.add(bx);
    const wall = new T.Mesh(new T.BoxGeometry(2, 2, 2), new T.MeshBasicMaterial({ color: 0x9fb6ff, transparent: true, opacity: 0.07, depthWrite: false, side: T.BackSide })); bx.add(wall);
    bx.add(new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(2, 2, 2)), new T.LineBasicMaterial({ color: 0xcfdcff, transparent: true, opacity: 0.8 })));
    /* pit-tông bên phải: nén bình */
    const pist = Lab.box(0.35, HY * 2, HZ * 2, Lab.mat.matte(0x8791ad, 0.6), 0, 0, 0, 0.05), rod = Lab.cyl(0.18, 3, Lab.mat.metal(0xc3cad6, 0.3)); rod.rotation.z = Math.PI / 2; root.add(pist, rod);
    const balls = new T.Group(); root.add(balls);
    const fl = []; for (let k = 0; k < 10; k++) { const s = new T.Sprite(new T.SpriteMaterial({ map: glow(), transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); s.renderOrder = 9; root.add(s); fl.push({ s, life: 0 }); }
    const sig = () => 2.6 * Math.sqrt(Tk / 300), hx = () => HX * vl;
    const resetCount = () => { nEff = nAll = 0; hits = []; alls = []; t0 = clock; };
    function fill() {
      Lab.clearGroup(balls); ps = []; nProd = 0; const s = sig();
      for (let k = 0; k < N * 2; k++) { const kind = k < N ? 0 : 1, m = new T.Mesh(geo, MAT[kind]); balls.add(m); ps.push({ m, kind, p: V(rnd(-1, 1) * (hx() - R) - (HX - hx()), rnd(-1, 1) * (HY - R), rnd(-1, 1) * (HZ - R)), v: V(gauss() * s, gauss() * s, gauss() * s) }); }
      resetCount();
    }
    const lbR = ctx.label('', V(-HX + 2.2, HY + 0.5, 0), 'red'); lbR.pri = 3;
    const lbP = ctx.label('Pit-tông (nén khí)', pist);
    ctx.view([0, 2.5, 19], [0, 0, 0], { bench: false, min: 6, max: 60 });
    /* bảng bên phải */
    ui.title(P, 'Mô hình va chạm', 'Hóa 10 · Tốc độ phản ứng');
    ui.p(P, 'Phản ứng <b>A + B → AB</b> chỉ xảy ra khi hạt A và hạt B <b>va chạm</b> với năng lượng đủ lớn (≥ <b>năng lượng hoạt hóa E<sub>a</sub></b>). Va chạm như vậy gọi là <b>va chạm hiệu quả</b> (lóe sáng).');
    P.append(h('div', { class: 'legend', html: '<span><i style="background:#5b82f0"></i>Hạt A</span><span><i style="background:#e8505c"></i>Hạt B</span><span><i style="background:#45b874"></i>Sản phẩm AB</span><span><i style="background:#ffd75e"></i>Va chạm hiệu quả</span>' }));
    ui.h3(P, 'Thay đổi điều kiện');
    ui.slider(P, 'Số hạt mỗi chất (nồng độ)', 6, 40, 2, N, v => { N = v; fill(); }, v => v + ' hạt');
    ui.slider(P, 'Nhiệt độ', 250, 450, 10, Tk, v => { const k = Math.sqrt(v / Tk); Tk = v; ps.forEach(p => p.v.multiplyScalar(k)); resetCount(); energy(); }, v => v + ' K');
    ui.slider(P, 'Thể tích bình (nén → tăng áp suất)', 40, 100, 5, 100, v => { vl = v / 100; resetCount(); }, v => v + ' %');
    ui.toggle(P, 'Có chất xúc tác (giảm E<sub>a</sub>)', cat, v => { cat = v; resetCount(); energy(); });
    ui.toggle(P, 'Va chạm hiệu quả tạo sản phẩm AB (chất đầu giảm dần)', make, v => { make = v; fill(); });
    ui.btn(ui.row(P), '↺ Nạp lại hạt, đếm lại', fill);
    ui.h3(P, 'Số liệu đếm được');
    const kv = ui.kv(P, [['Va chạm A – B mỗi giây', 'all'], ['Va chạm hiệu quả mỗi giây', 'eff'], ['Tỉ lệ va chạm hiệu quả', 'pc'], ['Tổng va chạm hiệu quả', 'sum'], ['Số phân tử AB tạo thành', 'prod']]);
    ui.h3(P, 'Năng lượng hoạt hóa');
    const cv = h('canvas', { width: 600, height: 300, style: 'width:100%;border:1px solid #dfe4f1;border-radius:10px;background:#fff' }), g2 = cv.getContext('2d'); P.append(cv);
    function energy() {
      const W = 600, H = 300; g2.clearRect(0, 0, W, H);
      const curve = (top, col, dash) => { g2.setLineDash(dash); g2.strokeStyle = col; g2.lineWidth = 5; g2.beginPath(); g2.moveTo(40, 190); g2.lineTo(150, 190); g2.bezierCurveTo(230, 190, 240, top, 300, top); g2.bezierCurveTo(360, top, 370, 240, 450, 240); g2.lineTo(560, 240); g2.stroke(); g2.setLineDash([]); };
      curve(50, cat ? '#c5cde6' : '#2f4a94', []); if (cat) curve(120, '#c8202f', [12, 8]);
      const top = cat ? 120 : 50, col = cat ? '#c8202f' : '#2f4a94';
      g2.strokeStyle = col; g2.lineWidth = 3; g2.beginPath(); g2.moveTo(300, 190); g2.lineTo(300, top + 4); g2.moveTo(292, top + 16); g2.lineTo(300, top + 4); g2.lineTo(308, top + 16); g2.stroke();
      g2.setLineDash([5, 5]); g2.strokeStyle = '#9aa4c4'; g2.lineWidth = 2; g2.beginPath(); g2.moveTo(150, 190); g2.lineTo(330, 190); g2.stroke(); g2.setLineDash([]);
      g2.font = '700 24px "Be Vietnam Pro","Segoe UI",sans-serif'; g2.fillStyle = col; g2.textAlign = 'left'; g2.fillText(cat ? 'Eₐ (có xúc tác)' : 'Eₐ', 312, (190 + top) / 2 + 8);
      g2.fillStyle = '#33406e'; g2.font = '600 22px "Be Vietnam Pro","Segoe UI",sans-serif'; g2.fillText('A + B', 52, 178); g2.fillText('AB', 500, 228);
      g2.fillStyle = '#65709a'; g2.font = '500 19px "Be Vietnam Pro","Segoe UI",sans-serif'; g2.fillText('Năng lượng', 14, 28); g2.textAlign = 'right'; g2.fillText('Tiến trình phản ứng →', 590, 286);
    }
    ui.note(P, 'Tốc độ phản ứng tỉ lệ với <b>số va chạm hiệu quả</b> trong một đơn vị thời gian. Mô hình dùng số hạt nhỏ nên số đếm dao động: hãy chờ khoảng 8 giây sau mỗi lần đổi điều kiện rồi mới so sánh.');
    /* khung câu hỏi dẫn dắt */
    function paintHud() {
      const q = QS[qi], s = QS2[qi], big = 'font-size:14px;padding:9px 16px', row = h('div', { class: 'row', style: 'margin:0' });
      const B = (label, fn, cls) => row.append(h('button', { class: 'btn ' + (cls || ''), style: big, html: label, onclick: () => { fn(); paintHud(); } }));
      const chips = h('div', { class: 'chips' });
      QS.forEach((x, k) => chips.append(h('button', { class: k === qi ? 'on' : QS2[k].expl ? 'done' : '', html: (QS2[k].expl ? '✓ ' : '') + x.n, onclick: () => { qi = k; paintHud(); } })));
      let tt, html;
      if (s.pred === null) { tt = 'Dự đoán · ' + q.n; html = q.q; OPTQ.forEach((o, i) => B(o, () => s.pred = i)); }
      else if (!s.expl) { tt = 'Kiểm chứng · ' + q.n; html = `Dự đoán của lớp: <b>${OPTQ[s.pred]}</b>. ${q.how}`; B('💡 Hiện giải thích', () => s.expl = true, 'pri'); B('Đổi dự đoán', () => s.pred = null); }
      else { tt = (s.pred === q.ans ? '✅ Dự đoán đúng' : `❌ Dự đoán chưa đúng (lớp chọn: ${OPTQ[s.pred].toLowerCase()})`) + ' · ' + q.n; html = q.why; const nx = QS2.findIndex(x => !x.expl); if (nx >= 0) B('Câu tiếp theo ▶', () => qi = nx, 'pri'); }
      hud.classList.add('on'); hud.innerHTML = ''; hud.append(chips, h('div', { class: 'stepinfo' }, h('b', { html: tt }), h('p', { html })), row);
    }
    fill(); energy(); paintHud();
    const d = V(), rv = V();
    return {
      update(dtt) {
        clock += dtt; const X1 = -HX + 2 * hx(), cxm = (-HX + X1) / 2, ea = EA[cat ? 1 : 0];
        bx.position.x = cxm; bx.scale.set(hx(), HY, HZ); pist.position.x = X1 + 0.18; rod.position.x = X1 + 1.85; lbP.on = vl < 0.99;
        for (const p of ps) {
          p.p.addScaledVector(p.v, dtt);
          if (p.p.x < -HX + R) { p.p.x = -HX + R; p.v.x = Math.abs(p.v.x); } if (p.p.x > X1 - R) { p.p.x = X1 - R; p.v.x = -Math.abs(p.v.x); }
          if (Math.abs(p.p.y) > HY - R) { p.p.y = Math.sign(p.p.y) * (HY - R); p.v.y = -Math.sign(p.p.y) * Math.abs(p.v.y); }
          if (Math.abs(p.p.z) > HZ - R) { p.p.z = Math.sign(p.p.z) * (HZ - R); p.v.z = -Math.sign(p.p.z) * Math.abs(p.v.z); }
        }
        let dead = false;
        for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
          const a = ps[i], b = ps[j]; if (a.dead || b.dead) continue;
          d.subVectors(b.p, a.p); const l2 = d.lengthSq(); if (l2 > 4 * R * R || l2 < 1e-6) continue;
          d.multiplyScalar(1 / Math.sqrt(l2)); const vn = rv.subVectors(b.v, a.v).dot(d); if (vn >= 0) continue;
          a.v.addScaledVector(d, vn); b.v.addScaledVector(d, -vn);   // va chạm đàn hồi, khối lượng bằng nhau
          if (a.kind + b.kind !== 1) continue;                       // chỉ đếm va chạm giữa A và B
          nAll++; alls.push(clock);
          if (vn * vn / 4 < ea) continue;
          nEff++; hits.push(clock);
          const f = fl.find(x => x.life <= 0) || fl[0]; f.life = 1; f.s.position.copy(a.p).add(b.p).multiplyScalar(0.5);
          if (make) { a.kind = 2; a.m.material = MAT[2]; a.m.scale.setScalar(1.3); a.v.add(b.v).multiplyScalar(0.5); b.dead = dead = true; balls.remove(b.m); nProd++; }
        }
        if (dead) ps = ps.filter(p => !p.dead);
        for (const p of ps) p.m.position.copy(p.p);
        for (const f of fl) { if (f.life > 0) { f.life -= dtt * 2.2; f.s.material.opacity = Math.max(0, f.life); f.s.scale.setScalar(1.2 + (1 - f.life) * 2.2); } }
        uiT += dtt; if (uiT < 0.25) return; uiT = 0;
        const win = Math.min(WIN, clock - t0), cut = clock - WIN; while (hits.length && hits[0] < cut) hits.shift(); while (alls.length && alls[0] < cut) alls.shift();
        const fm = x => x.toFixed(1).replace('.', ','), ok = win > 1.5;
        kv.all.textContent = ok ? fm(alls.length / win) : 'đang đếm…'; kv.eff.textContent = ok ? fm(hits.length / win) : 'đang đếm…';
        kv.pc.textContent = nAll ? Math.round(nEff / nAll * 100) + ' %' : '–'; kv.sum.textContent = nEff; kv.prod.textContent = make ? nProd : '–';
        lbR.el.textContent = ok ? `Va chạm hiệu quả: ${fm(hits.length / win)} / giây` : 'Đang đếm va chạm…';
      },
    };
  },
});
})();
