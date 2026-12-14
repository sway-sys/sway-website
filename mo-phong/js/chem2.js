/* Hóa 11 – Chưng cất phân đoạn dầu thô, thử tính dẫn điện, nhận biết hydrocarbon */
(function () {
'use strict';
const T = THREE, { V, clamp, lerp, smooth, mix } = Lab.u, ui = Lab.ui, h = Lab.h;
const rnd = (a, b) => a + Math.random() * (b - a);
const pipe = (a, b, r, mat) => { const m = Lab.cyl(r, a.distanceTo(b), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return m; };
function polyline(pts) {
  const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const tot = len[len.length - 1];
  return { tot, at(u, out) { const d = clamp(u) * tot; let i = 1; while (i < pts.length - 1 && len[i] < d) i++; return out.lerpVectors(pts[i - 1], pts[i], (d - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1])); }, seg(u) { const d = clamp(u) * tot; let i = 1; while (i < pts.length - 1 && len[i] < d) i++; return i; } };
}

/* =====================================================================
   CHƯNG CẤT PHÂN ĐOẠN DẦU THÔ
   ===================================================================== */
const FR = [
  { n: 'Khí dầu mỏ', c: 'C₁ – C₄', t: 'dưới 40 °C', use: 'Khí đốt (gas, LPG), nguyên liệu tổng hợp hữu cơ.', col: 0xbfe3ff, w: 0.1 },
  { n: 'Xăng', c: 'C₅ – C₁₁', t: '40 – 200 °C', use: 'Nhiên liệu cho ô tô, xe máy; dung môi.', col: 0xf6e27a, w: 0.22, y: 12.0, x: 12.4 },
  { n: 'Dầu hỏa', c: 'C₁₁ – C₁₆', t: '200 – 250 °C', use: 'Nhiên liệu máy bay phản lực, dầu thắp sáng.', col: 0xf0b84a, w: 0.15, y: 9.6, x: 9.9 },
  { n: 'Dầu diesel', c: 'C₁₆ – C₂₁', t: '250 – 350 °C', use: 'Nhiên liệu động cơ diesel: xe tải, tàu thủy, máy phát điện.', col: 0xc98532, w: 0.2, y: 7.2, x: 7.4 },
  { n: 'Dầu nhờn', c: 'C₂₁ – C₃₀', t: '350 – 400 °C', use: 'Dầu bôi trơn máy móc, động cơ.', col: 0x8a5a2b, w: 0.13, y: 5.0, x: 4.9 },
  { n: 'Cặn mazut', c: 'trên C₃₀', t: 'trên 400 °C', use: 'Nhiên liệu đốt lò; chưng cất chân không thu sáp, nhựa đường.', col: 0x2b1e16, w: 0.2 },
];
Lab.register({
  id: 'chung-cat-dau-tho', subject: 'hoa', group: 'Hóa 11 · Hydrocarbon', icon: '🛢️', title: 'Chưng cất phân đoạn dầu thô', desc: 'Tháp chưng cất, các phân đoạn dầu mỏ',
  build(ctx) {
    const root = ctx.root, P = ctx.panel; let on = true, speed = 1, focus = -1;
    const Y0 = 2, Y1 = 15, R = 1.7, steel = Lab.mat.metal(0x8a94a3, 0.5), dark = Lab.mat.metal(0x4b5361, 0.6), pm = Lab.mat.metal(0xb4bcc8, 0.4);
    // tháp (cắt dọc – nhìn vào bên trong)
    const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const cx = cv.getContext('2d'), gr = cx.createLinearGradient(0, 0, 0, 256);
    [[0, '#35508f'], [0.3, '#7a5a8a'], [0.6, '#c0603a'], [1, '#e8421c']].forEach(s => gr.addColorStop(s[0], s[1])); cx.fillStyle = gr; cx.fillRect(0, 0, 4, 256);
    const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace;
    const half = (r, hh, mat) => new T.Mesh(new T.CylinderGeometry(r, r, hh, 48, 1, true, Math.PI / 2, Math.PI), mat);
    const inner = half(R, Y1 - Y0, new T.MeshStandardMaterial({ map: tex, side: T.BackSide, roughness: 0.8, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.35 })); inner.position.y = (Y0 + Y1) / 2; root.add(inner);
    const outer = half(R + 0.06, Y1 - Y0, steel); outer.position.y = (Y0 + Y1) / 2; outer.castShadow = true; root.add(outer);
    root.add(Lab.cyl(R + 0.1, Y0, dark, 0, Y0 / 2, 0, 40));
    const capM = new T.MeshStandardMaterial({ color: 0x8a94a3, metalness: 0.9, roughness: 0.5, side: T.DoubleSide });
    for (const y of [Y0, Y1]) { const c = new T.Mesh(new T.CircleGeometry(R + 0.06, 40, 0, Math.PI), capM); c.rotation.x = -Math.PI / 2; c.position.y = y; root.add(c); }
    const trayM = new T.MeshStandardMaterial({ color: 0xaab3c0, metalness: 0.8, roughness: 0.4, side: T.DoubleSide, transparent: true, opacity: 0.75 });
    for (let y = Y0 + 1; y < Y1 - 0.4; y += 1.2) {
      const tr = new T.Mesh(new T.CircleGeometry(R - 0.04, 40, 0, Math.PI), trayM); tr.rotation.x = -Math.PI / 2; tr.position.y = y; root.add(tr);
      for (const x of [-0.95, 0, 0.95]) root.add(Lab.cyl(0.16, 0.16, pm, x, y + 0.09, -0.55, 12));
    }
    FR.forEach(f => { if (f.y) { const l = new T.Mesh(new T.CircleGeometry(R - 0.06, 40, 0, Math.PI), new T.MeshStandardMaterial({ color: f.col, roughness: 0.3, side: T.DoubleSide, transparent: true, opacity: 0.85 })); l.rotation.x = -Math.PI / 2; l.position.y = f.y - 0.12; root.add(l); } });
    [['≈ 40 °C', Y1 - 0.4], ['≈ 200 °C', 10.8], ['≈ 250 °C', 8.4], ['≈ 350 °C', 6.1], ['≈ 400 °C', 3.3]].forEach(([t, y]) => { const s = Lab.textSprite(t, { size: 0.62, color: '#ffe9c2' }); s.position.set(-2.9, y, 0.2); root.add(s); });
    // bể dầu thô + lò nung
    const crude = Lab.cyl(1.7, 3.4, Lab.mat.metal(0x39414f, 0.55), -11, 1.7, 0, 40); root.add(crude);
    root.add(Lab.cyl(1.76, 0.12, dark, -11, 3.42, 0, 40));
    const brick = Lab.mat.matte(0x9a5b3c, 0.95);
    root.add(Lab.box(3.4, 4.2, 3.2, brick, -6, 2.1, 0, 0.08), Lab.cyl(0.45, 2.6, dark, -6.9, 5.4, -0.6, 20));
    const fire = new T.Mesh(new T.PlaneGeometry(1.9, 1.3), new T.MeshStandardMaterial({ color: 0x1a0d08, emissive: 0xff6a1a, emissiveIntensity: 2 })); fire.position.set(-6, 1.3, 1.61); root.add(fire);
    const fl = new T.PointLight(0xff7a2a, 0, 12); fl.position.set(-6, 1.6, 2.6); root.add(fl);
    root.add(pipe(V(-9.3, 1.0, 0), V(-7.7, 1.0, 0), 0.16, pm), pipe(V(-4.3, 3.3, 0), V(-R, 3.3, 0), 0.16, pm));
    // ống ra + bồn chứa
    const tanks = [];
    const tank = (x, z, col, r = 1.0, hh = 2.4) => {
      const g = Lab.mesh(new T.CylinderGeometry(r, r, hh, 36, 1, true), Lab.mat.glass(0.14), x, hh / 2, z); g.renderOrder = 6; g.castShadow = false; root.add(g);
      root.add(Lab.cyl(r + 0.05, 0.1, dark, x, 0.05, z, 36), Lab.cyl(r + 0.05, 0.1, dark, x, hh, z, 36));
      const l = Lab.cyl(r * 0.94, 1, new T.MeshStandardMaterial({ color: col, roughness: 0.25, transparent: true, opacity: 0.9 }), x, 0.6, z, 36); l.castShadow = false; root.add(l);
      return { l, lv: rnd(0.25, 0.6), hh };
    };
    const paths = FR.map((f, i) => {
      const feed = [V(-4.4, 3.3, 0.35), V(-1.1, 3.3, 0.5)]; let pts;
      if (i === 0) {
        root.add(pipe(V(0, Y1, -0.3), V(0, 16.2, -0.3), 0.16, pm), pipe(V(0, 16.2, -0.3), V(14.9, 16.2, -0.3), 0.16, pm), pipe(V(14.9, 16.2, -0.3), V(14.9, 3.3, -0.3), 0.16, pm));
        const s = Lab.mesh(new T.SphereGeometry(1.5, 32, 24), Lab.mat.metal(0xdfe5ee, 0.35), 14.9, 2.0, -0.3); root.add(s);
        for (let k = 0; k < 4; k++) root.add(pipe(V(14.9 + Math.cos(k * 1.57 + 0.78) * 1.1, 0, -0.3 + Math.sin(k * 1.57 + 0.78) * 1.1), V(14.9 + Math.cos(k * 1.57 + 0.78) * 1.1, 1.6, -0.3 + Math.sin(k * 1.57 + 0.78) * 1.1), 0.09, dark));
        pts = [...feed, V(0, 5, 0.6), V(0.2, Y1 - 0.3, 0.5), V(0, 16.2, 0.05), V(14.9, 16.2, 0.05), V(14.9, 3.6, 0.05)];
      } else if (i === 5) {
        root.add(pipe(V(0, 2.5, 1.0), V(0, 2.5, 5.2), 0.16, pm), pipe(V(0, 2.5, 5.2), V(0, 1.9, 5.2), 0.16, pm));
        tanks[i] = tank(0, 5.2, f.col, 1.2, 1.8);
        pts = [...feed, V(0, 2.5, 0.8), V(0, 2.85, 1.6), V(0, 2.85, 5.2), V(0, 1.0, 5.2)];
      } else {
        root.add(pipe(V(R, f.y, 0), V(f.x, f.y, 0), 0.14, pm), pipe(V(f.x, f.y, 0), V(f.x, 2.4, 0), 0.14, pm));
        tanks[i] = tank(f.x, 0, f.col);
        pts = [...feed, V(rnd(-0.6, 0.4), f.y - 0.5, 0.6), V(1.2, f.y + 0.1, 0.4), V(R, f.y + 0.3, 0.1), V(f.x, f.y + 0.3, 0.1), V(f.x, 1.2, 0.1)];
      }
      return polyline(pts);
    });
    // "phân tử" của từng phân đoạn
    const sg = new T.SphereGeometry(1, 12, 10), parts = [];
    FR.forEach((f, i) => { const mat = new T.MeshStandardMaterial({ color: f.col, roughness: 0.35, emissive: f.col, emissiveIntensity: 0.25 }); const n = Math.round(f.w * 90); for (let k = 0; k < n; k++) { const m = new T.Mesh(sg, mat); root.add(m); parts.push({ m, i, u: Math.random(), ph: rnd(0, 6.3), r: 0.09 + i * 0.022 }); } });
    // nhãn
    const lbs = FR.map((f, i) => ctx.label(f.n, i === 0 ? V(14.9, 3.9, -0.3) : i === 5 ? V(0, 2.3, 5.2) : V(f.x, 2.9, 0), i % 2 ? 'blue' : 'red'));
    ctx.label('Dầu thô', V(-11, 3.9, 0)); ctx.label('Lò nung (≈ 400 °C)', V(-6, 4.6, 0)); ctx.label('Tháp chưng cất', V(0, 17, 0));
    ctx.view([2, 13, 46], [2, 7.2, 0], { max: 110, min: 10 });
    ui.title(P, 'Chưng cất phân đoạn dầu thô', 'Hóa 11 · Nguồn hydrocarbon thiên nhiên – dầu mỏ');
    ui.p(P, 'Dầu thô là hỗn hợp rất nhiều hydrocarbon. Dầu được nung nóng thành hơi rồi dẫn vào <b>tháp chưng cất</b>: càng lên cao nhiệt độ càng thấp, mỗi nhóm chất <b>ngưng tụ ở một tầng</b> ứng với khoảng nhiệt độ sôi của nó.');
    ui.h3(P, 'Các phân đoạn (nhấn để xem riêng)');
    const cards = FR.map((f, i) => {
      const c = h('div', { class: 'card', style: 'cursor:pointer', onclick: () => { focus = focus === i ? -1 : i; cards.forEach((e, k) => e.classList.toggle('sel', k === focus)); } },
        h('b', { html: `<i style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#${f.col.toString(16).padStart(6, '0')};border:1px solid #0003;margin-right:6px;vertical-align:-1px"></i>${f.n} · ${f.c}` }),
        h('div', { style: 'font-size:12.5px;line-height:1.5;margin-top:3px', html: `Nhiệt độ sôi: <b>${f.t}</b><br>${f.use}` }));
      P.append(c); return c;
    });
    ui.h3(P, 'Điều khiển');
    const r = ui.row(P); const b = ui.btn(r, '🔥 Tắt lò nung', () => { on = !on; b.innerHTML = on ? '🔥 Tắt lò nung' : '🔥 Bật lò nung'; }, 'red');
    ui.slider(P, 'Tốc độ mô phỏng', 0.5, 3, 0.5, speed, v => speed = v, v => v + '×');
    ui.h3(P, 'Quy luật');
    ui.eq(P, 'Mạch carbon càng <b>dài</b> ⇒ nhiệt độ sôi càng <b>cao</b> ⇒ ngưng tụ ở <b>tầng thấp</b> hơn của tháp.');
    ui.note(P, 'Mỗi phân đoạn vẫn là một <b>hỗn hợp</b> các hydrocarbon có nhiệt độ sôi gần nhau, chưa phải chất tinh khiết. Các khoảng nhiệt độ và số carbon là giá trị gần đúng, tùy từng loại dầu và nhà máy.');
    const tmp = V();
    return {
      update(dt, time) {
        fire.material.emissiveIntensity = on ? 2 + Math.sin(time * 13) * 0.5 : 0.15; fl.intensity = on ? 30 + Math.sin(time * 17) * 6 : 0;
        for (const p of parts) {
          const pl = paths[p.i]; if (on) { p.u += dt * speed * 2.2 / pl.tot; if (p.u >= 1) p.u = 0; }
          pl.at(p.u, tmp); const sgm = pl.seg(p.u);
          if (sgm === 2 || (p.i === 0 && sgm === 3)) { tmp.x += Math.sin(time * 2 + p.ph) * 0.45; tmp.z += 0.2 + Math.cos(p.ph) * 0.25; }
          p.m.position.copy(tmp); p.m.scale.setScalar(p.r * (focus < 0 || focus === p.i ? 1 : 0.25) * Math.min(1, p.u * 30, (1 - p.u) * 30));
        }
        tanks.forEach((t, i) => { if (!t) return; if (on) t.lv += dt * speed * 0.012 * FR[i].w * 5; if (t.lv > 0.93) t.lv = 0.2; const hh = t.lv * (t.hh - 0.2); t.l.scale.y = hh; t.l.position.y = 0.1 + hh / 2; });
        lbs.forEach((l, i) => l.on = focus < 0 || focus === i);
      },
    };
  },
});

/* =====================================================================
   THỬ TÍNH DẪN ĐIỆN
   ===================================================================== */
const SUBS = {
  hcl: { n: 'HCl 0,1 M', type: 2, cat: ['H⁺', '#e0683a'], an: ['Cl⁻', '#3fa650'], eq: 'HCl → H<sup>+</sup> + Cl<sup>−</sup>' },
  naoh: { n: 'NaOH 0,1 M', type: 2, cat: ['Na⁺', '#8b6fd6'], an: ['OH⁻', '#e0409a'], eq: 'NaOH → Na<sup>+</sup> + OH<sup>−</sup>' },
  nacl: { n: 'NaCl 0,1 M', type: 2, cat: ['Na⁺', '#8b6fd6'], an: ['Cl⁻', '#3fa650'], eq: 'NaCl → Na<sup>+</sup> + Cl<sup>−</sup>' },
  h2so4: { n: 'H₂SO₄ 0,1 M', type: 2, cat: ['H⁺', '#e0683a'], an: ['SO₄²⁻', '#b8962e'], eq: 'H<sub>2</sub>SO<sub>4</sub> → 2H<sup>+</sup> + SO<sub>4</sub><sup>2−</sup>' },
  ch3cooh: { n: 'CH₃COOH 0,1 M', type: 1, cat: ['H⁺', '#e0683a'], an: ['CH₃COO⁻', '#2f7fe0'], mol: 'CH₃COOH', eq: 'CH<sub>3</sub>COOH ⇌ CH<sub>3</sub>COO<sup>−</sup> + H<sup>+</sup>' },
  nh3: { n: 'NH₃ 0,1 M', type: 1, cat: ['NH₄⁺', '#2f7fe0'], an: ['OH⁻', '#e0409a'], mol: 'NH₃', eq: 'NH<sub>3</sub> + H<sub>2</sub>O ⇌ NH<sub>4</sub><sup>+</sup> + OH<sup>−</sup>' },
  hf: { n: 'HF 0,1 M', type: 1, cat: ['H⁺', '#e0683a'], an: ['F⁻', '#3fa650'], mol: 'HF', eq: 'HF ⇌ H<sup>+</sup> + F<sup>−</sup>' },
  h2o: { n: 'Nước cất', type: 0, mol: 'H₂O', eq: 'Nước cất điện li rất yếu, coi như không dẫn điện.' },
  duong: { n: 'Saccharose (đường) 0,1 M', type: 0, mol: 'C₁₂H₂₂O₁₁', eq: 'Tan trong nước nhưng <b>không phân li</b> thành ion.' },
  ethanol: { n: 'Ethanol 0,1 M', type: 0, mol: 'C₂H₅OH', eq: 'Tan trong nước nhưng <b>không phân li</b> thành ion.' },
  glycerol: { n: 'Glycerol 0,1 M', type: 0, mol: 'C₃H₅(OH)₃', eq: 'Tan trong nước nhưng <b>không phân li</b> thành ion.' },
};
const TYPE = [['Chất không điện li', 'Đèn không sáng', 0], ['Chất điện li yếu', 'Đèn sáng yếu', 0.2], ['Chất điện li mạnh', 'Đèn sáng mạnh', 1]];
const OPT = ['Không sáng', 'Sáng yếu', 'Sáng mạnh'];
const EXPL = [
  'Trong dung dịch chỉ có <b>phân tử trung hòa</b>, không có ion chuyển động tự do nên không dẫn điện.',
  'Chỉ <b>một số ít phân tử</b> phân li ra ion, phần lớn vẫn ở dạng phân tử nên dung dịch dẫn điện yếu.',
  'Chất tan phân li <b>hoàn toàn</b> ra ion. Cation đi về cực âm, anion đi về cực dương nên dung dịch dẫn điện tốt.',
];
let glowTex;
Lab.register({
  id: 'tinh-dan-dien', subject: 'hoa', group: 'Hóa 11 · Sự điện li', icon: '💡', title: 'Thử tính dẫn điện', desc: 'Dự đoán – kiểm chứng – giải thích',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    if (!glowTex) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(255,244,190,1)'); g.addColorStop(0.3, 'rgba(255,214,90,.55)'); g.addColorStop(1, 'rgba(255,190,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); glowTex = new T.CanvasTexture(c); }
    const LIST = ['h2o', 'nacl', 'hcl', 'naoh', 'ch3cooh', 'nh3', 'duong', 'ethanol'], S = {};
    const reset = () => LIST.forEach(k => S[k] = { pred: null, tested: false, expl: false }); reset();
    let micro = false;   // GV bật/tắt hiển thị hạt bất cứ lúc nào
    const short = k => k === 'duong' ? 'Đường' : SUBS[k].n.replace(' 0,1 M', '');
    let cur = LIST[0], lift = 1, liftT = 1, built = -1, glow = 0, wasDip = false, ps = [];
    const LV = 3.0, BR = 2.3, LIFT = 3.9, wm = c => Lab.mat.matte(c, 0.55), gm = Lab.mat.matte(0x2b2d31, 0.7);
    /* cốc dung dịch */
    const bk = Lab.beaker(BR, 4.0); root.add(bk);
    const lq = new Lab.Liquid(bk.profile, 0xcfe0f5, 0.2); lq.set(0.05, LV); bk.add(lq.mesh);
    /* điện cực than chì (nâng lên, hạ xuống) */
    const eg = new T.Group(); root.add(eg);
    eg.add(Lab.cyl(0.16, 3.7, gm, -1, 2.35, 0), Lab.cyl(0.16, 3.7, gm, 1, 2.35, 0), Lab.box(3.1, 0.26, 0.75, wm(0x1b2336), 0, 4.3, 0, 0.06), Lab.cyl(0.1, 0.3, Lab.mat.metal(0xc9a24a, 0.35), -1, 4.55, 0), Lab.cyl(0.1, 0.3, Lab.mat.metal(0xc9a24a, 0.35), 1, 4.55, 0));
    const aC = new T.Object3D(); aC.position.set(-1, 4.9, 0); const aA = new T.Object3D(); aA.position.set(1, 4.9, 0); eg.add(aC, aA);
    /* bóng đèn */
    const BX = -5.2, BZ = -0.8;
    root.add(Lab.box(2.2, 0.36, 1.7, Lab.mat.matte(0x9a6b3f, 0.8), BX, 0.18, BZ, 0.06), Lab.cyl(0.4, 0.8, Lab.mat.metal(0xc9a24a, 0.35), BX, 0.75, BZ));
    const gl = Lab.mesh(new T.SphereGeometry(0.9, 32, 24), Lab.mat.glass(0.1), BX, 2.0, BZ); gl.renderOrder = 6; gl.castShadow = false; root.add(gl);
    const fil = new T.Mesh(new T.TorusGeometry(0.22, 0.035, 8, 24), new T.MeshStandardMaterial({ color: 0x3a2a1a, emissive: 0xffb43a, emissiveIntensity: 0 })); fil.position.set(BX, 1.95, BZ); root.add(fil);
    root.add(pipe(V(BX - 0.16, 1.15, BZ), V(BX - 0.2, 1.9, BZ), 0.025, gm), pipe(V(BX + 0.16, 1.15, BZ), V(BX + 0.2, 1.9, BZ), 0.025, gm));
    const gs = new T.Sprite(new T.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); gs.position.set(BX, 2.0, BZ); gs.renderOrder = 7; root.add(gs);
    const pl = new T.PointLight(0xffd27a, 0, 14); pl.position.set(BX, 2.2, BZ + 0.6); root.add(pl);
    /* nguồn điện */
    const PX = 5.2;
    root.add(Lab.box(2.3, 1.0, 1.3, wm(0x1f2740), PX, 0.5, BZ, 0.12), Lab.box(0.3, 0.75, 1.05, wm(0xd32f2f), PX - 1.1, 0.5, BZ, 0.06), Lab.box(0.3, 0.75, 1.05, wm(0x15181f), PX + 1.1, 0.5, BZ, 0.06),
      Lab.cyl(0.09, 0.3, Lab.mat.metal(0xc9a24a, 0.35), PX - 0.9, 1.1, BZ), Lab.cyl(0.09, 0.3, Lab.mat.metal(0xc9a24a, 0.35), PX + 0.9, 1.1, BZ));
    /* dây dẫn: hai dây nối điện cực được dựng lại khi điện cực di chuyển */
    const w2 = Lab.tube([V(BX - 0.8, 0.5, BZ - 0.2), V(BX - 1.0, 0.15, BZ - 1.6), V(0, 0.1, -3.9), V(PX + 1.6, 0.15, BZ - 1.6), V(PX + 0.9, 1.25, BZ)], 0.06, wm(0x15181f)); root.add(w2);
    const w0 = new T.Mesh(new T.BufferGeometry(), wm(0xd32f2f)), w1 = new T.Mesh(new T.BufferGeometry(), wm(0x15181f)); root.add(w0, w1);
    const wire = (m, pts) => { m.curve = new T.CatmullRomCurve3(pts, false, 'catmullrom', 0.35); m.geometry.dispose(); m.geometry = new T.TubeGeometry(m.curve, 40, 0.06, 8); };
    const es = []; [w2, w1, w0].forEach(w => { for (let k = 0; k < 4; k++) { const e = Lab.ionSprite('e⁻', '#d99a00', 0.34); e.material.depthTest = false; e.renderOrder = 9; root.add(e); es.push({ e, w, u: k / 4 }); } });
    /* hạt trong dung dịch: mỗi hạt giữ một ô riêng nên không che nhau */
    const ions = new T.Group(); root.add(ions);
    let SL = []; const grid = n => { SL = []; for (let r = 0; r < 4; r++) for (let c = 0; c < n; c++) SL.push({ x: (c - (n - 1) / 2) * 3.4 / (n - 1), y: 0.45 + r * 0.72, used: false }); };
    const slot = (kind, bias) => { let f = SL.filter(s => !s.used); if (bias && kind) { const g = f.filter(s => s.x * kind < -0.1); if (g.length && Math.random() < 0.85) f = g; } const s = f[Math.floor(Math.random() * f.length)]; s.used = true; return s; };
    const spot = s => V(s.x + rnd(-0.05, 0.05), s.y + rnd(-0.05, 0.05), rnd(-0.5, 0.5) * Math.sqrt(1 - s.x * s.x / 5.3));
    function fill() {
      const d = SUBS[cur]; Lab.clearGroup(ions); ps = []; const wide = d.mol && d.mol.length > 4; grid(wide ? 3 : 5);
      const add = (sp, kind) => { ions.add(sp); const s = slot(0, false); ps.push({ sp, kind, s, a: spot(s), b: null, t: 1, dur: rnd(2.5, 4.5) }); sp.position.copy(ps[ps.length - 1].a); };
      const mol = () => Lab.textSprite(d.mol, { size: d.mol.length > 6 ? 0.36 : wide ? 0.42 : 0.5, bg: 'rgba(46,58,100,1)', stroke: null });
      const cat = () => Lab.ionSprite(d.cat[0], d.cat[1], 0.52), an = () => Lab.ionSprite(d.an[0], d.an[1], d.an[0].length > 4 ? 0.62 : 0.52);
      if (d.type === 2) for (let k = 0; k < 6; k++) { add(cat(), 1); add(an(), -1); }
      else if (d.type === 1) { for (let k = 0; k < (wide ? 7 : 9); k++) add(mol(), 0); add(cat(), 1); add(an(), -1); }
      else for (let k = 0; k < (wide ? 8 : 11); k++) add(mol(), 0);
    }
    /* nhãn */
    const lbS = ctx.label('', V(0, 0.9, BR + 0.2), 'blue'), lbB = ctx.label('', V(BX, 3.0, BZ), 'red'); lbS.pri = lbB.pri = 2;
    ctx.label('Nguồn điện', V(PX, 1.3, BZ)); const lbE = ctx.label('Điện cực than chì', V(0, 4.6, 0)); lbE.anchor = new T.Object3D(); lbE.anchor.position.set(0, 4.5, 0); eg.add(lbE.anchor);
    const lbC = ctx.label('Cực âm (−)', aC, 'blue'), lbA = ctx.label('Cực dương (+)', aA, 'red');
    ctx.view([0, 6.2, 19.5], [0, 2.7, -0.4], { max: 70 });
    const CAM = [[V(0, 6.2, 19.5), V(0, 2.7, -0.4)], [V(0, 3.6, 10.5), V(0, 2.0, 0)]]; CAM.forEach(c => c[0].sub(c[1]).multiplyScalar(Lab.fit()).add(c[1])); let camK = 0, camT = 0, camMove = false;
    const zoom = k => { camT = k; camMove = true; };
    /* bảng bên phải */
    ui.title(P, 'Thử tính dẫn điện', 'Hóa 11 · Sự điện li');
    ui.p(P, 'Vì sao có dung dịch dẫn điện, có dung dịch lại không? Với mỗi cốc: <b>dự đoán</b> → <b>nhúng điện cực kiểm chứng</b> → <b>xem các hạt</b> để giải thích. Nút <b>🔬 Các hạt</b> ở khung dưới cho phép bật/tắt mức vi mô bất cứ lúc nào.');
    const prog = ui.h3(P, ''), list = h('div'), tb = h('div'); P.append(list);
    ui.h3(P, 'Bảng ghi kết quả'); P.append(tb);
    ui.btn(ui.row(P), '↺ Làm lại từ đầu', () => { reset(); micro = false; zoom(0); pick(LIST[0]); });
    const dt = h('details', null, h('summary', { style: 'cursor:pointer;font-weight:700;color:#c8202f;font-size:12.5px;margin:12px 0 6px', html: 'Kết luận (mở sau khi học sinh đã tự rút ra)' })); P.append(dt);
    ui.eq(dt, '<b>Chất điện li mạnh</b>: tan trong nước, phân li <b>hoàn toàn</b> ra ion – acid mạnh, base mạnh, hầu hết muối. Dùng mũi tên <b>→</b>.');
    ui.eq(dt, '<b>Chất điện li yếu</b>: chỉ <b>một phần</b> phân tử phân li – acid yếu, base yếu. Dùng mũi tên <b>⇌</b>.', true);
    ui.eq(dt, '<b>Chất không điện li</b>: tan nhưng <b>không</b> phân li ra ion – đường, ethanol, glycerol…');
    const COL = ['#65709a', '#b07a00', '#c8202f'];
    function paintPanel() {
      prog.innerHTML = `Các cốc dung dịch · đã thử ${LIST.filter(k => S[k].tested).length}/${LIST.length}`;
      list.innerHTML = '';
      LIST.forEach(k => { const d = SUBS[k], s = S[k]; list.append(h('button', { class: 'btn' + (k === cur ? ' on' : ''), style: 'display:flex;justify-content:space-between;gap:8px;width:100%;margin:3px 0;text-align:left', onclick: () => pick(k), html: `<span>${d.n}</span><span style="font-weight:500;opacity:.85">${s.tested ? '💡 ' + TYPE[d.type][1].replace('Đèn ', '') : s.pred !== null ? 'đã dự đoán' : 'chưa thử'}</span>` })); });
      const cs = 'padding:5px 4px;border:1px solid #dfe4f1;';
      tb.innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:12.3px"><tr>${['Dung dịch', 'Bóng đèn', 'Phân loại'].map(t => `<th style="${cs}background:#eaeefa;text-align:left">${t}</th>`).join('')}</tr>` +
        LIST.map(k => { const d = SUBS[k], s = S[k]; return `<tr><td style="${cs}">${d.n.replace(' 0,1 M', '')}</td><td style="${cs}font-weight:700;color:${COL[d.type]}">${s.tested ? TYPE[d.type][1].replace('Đèn ', '') : ''}</td><td style="${cs}">${s.expl ? TYPE[d.type][0].replace('Chất ', '') : ''}</td></tr>`; }).join('') + '</table>';
    }
    /* khung dẫn dắt trong khung nhìn */
    function paintHud() {
      const d = SUBS[cur], s = S[cur], big = 'font-size:14px;padding:9px 16px', row = h('div', { class: 'row', style: 'margin:0' });
      const B = (label, fn, cls) => row.append(h('button', { class: 'btn ' + (cls || ''), style: big, html: label, onclick: () => { fn(); paintHud(); paintPanel(); } }));
      let t, html;
      const chips = h('div', { class: 'chips', style: 'align-items:center' });
      LIST.forEach(k => chips.append(h('button', { class: k === cur ? 'on' : S[k].tested ? 'done' : '', html: (S[k].tested ? '✓ ' : '') + short(k), onclick: () => pick(k) })));
      chips.append(h('button', { style: 'margin-left:auto;font-size:12.5px;padding:5px 12px;' + (micro ? 'background:#c8202f;border-color:#c8202f;color:#fff' : 'color:#c8202f;border-color:#c8202f'), html: '🔬 Các hạt: ' + (micro ? 'đang hiện' : 'đang ẩn'), onclick: () => { micro = !micro; zoom(micro ? 1 : 0); paintHud(); } }));
      if (s.pred === null) { t = 'Bước 1 · Dự đoán'; html = `Theo em, bóng đèn sẽ thế nào khi nhúng điện cực vào <b>${d.n}</b>?`; OPT.forEach((o, i) => B(o, () => s.pred = i)); }
      else if (!s.tested) { t = 'Bước 2 · Kiểm chứng'; html = `Dự đoán của lớp: <b>${OPT[s.pred]}</b>. Nhúng điện cực vào dung dịch để kiểm tra.`; B('⬇ Nhúng điện cực', () => { s.tested = true; liftT = 0; }, 'pri'); B('Đổi dự đoán', () => s.pred = null); }
      else if (lift > 0.05) { t = 'Bước 2 · Kiểm chứng'; html = 'Đang nhúng điện cực vào dung dịch…'; }
      else if (!s.expl) { t = 'Kết quả: ' + TYPE[d.type][1].toLowerCase(); html = (s.pred === d.type ? '✅ Dự đoán <b>đúng</b>.' : `❌ Dự đoán <b>chưa đúng</b> (lớp chọn: ${OPT[s.pred].toLowerCase()}).`) + (micro ? ' Trong dung dịch có những loại hạt nào? Có hạt nào đi về phía điện cực không?' : ' Vì sao bóng đèn lại như vậy?');
        if (!micro) B('🔬 Bước 3 · Xem các hạt trong dung dịch', () => { micro = true; zoom(1); }, 'pri'); B('💡 Hiện giải thích', () => s.expl = true, micro ? 'pri' : ''); }
      else { t = `${d.n}: ${TYPE[d.type][0].toLowerCase()}`; html = EXPL[d.type] + `<br><b>${d.eq}</b>`; const nx = LIST.find(k => !S[k].tested); if (nx) B('Cốc tiếp theo ▶', () => pick(nx, true), 'pri'); else html += '<br>Đã thử hết các cốc: hãy so sánh bảng kết quả và rút ra kết luận.'; }
      hud.classList.add('on'); hud.innerHTML = ''; hud.append(chips, h('div', { class: 'stepinfo' }, h('b', { html: t }), h('p', { html })), row);
    }
    function pick(k, quiet) { cur = k; liftT = S[k].tested ? 0 : 1; fill(); lbS.el.textContent = SUBS[k].n; if (!quiet) { paintHud(); paintPanel(); } }
    pick(cur);
    return {
      hudOnly: true,
      update(dtt, time) {
        const d = SUBS[cur], s = S[cur];
        lift += clamp(liftT - lift, -dtt * 0.9, dtt * 0.9); const y = smooth(lift) * LIFT;
        if (Math.abs(y - built) > 0.004) {
          built = y; eg.position.y = y;
          wire(w0, [V(PX - 0.9, 1.25, BZ), V(3.9, 3.0 + y * 0.5, -0.6), V(2.2, 5.5 + y, -0.2), V(1, 4.7 + y, 0)]);
          wire(w1, [V(-1, 4.7 + y, 0), V(-2.3, 5.4 + y, -0.2), V(-3.6, 2.8 + y * 0.3, -0.3), V(BX + 0.8, 0.5, BZ + 0.1)]);
        }
        const dip = lift < 0.05; if (dip !== wasDip) { wasDip = dip; paintHud(); }
        const tg = dip && s.tested ? TYPE[d.type][2] : 0; glow += (tg - glow) * Math.min(1, dtt * 4);
        const fl = glow * (1 + Math.sin(time * 40) * 0.03);
        fil.material.emissiveIntensity = fl * 6; gs.material.opacity = Math.min(1, fl * 1.1); gs.scale.setScalar(3 + fl * 3.6); pl.intensity = fl * 40;
        lbB.el.textContent = !dip ? 'Đèn tắt (chưa nhúng điện cực)' : TYPE[d.type][1]; lbB.on = !dip || s.tested;
        ions.visible = micro; lbS.on = !micro;
        if (camMove) { camK += clamp(camT - camK, -dtt * 1.4, dtt * 1.4); const k = smooth(camK); ctx.camera.position.lerpVectors(CAM[0][0], CAM[1][0], k); ctx.controls.target.lerpVectors(CAM[0][1], CAM[1][1], k); if (camK === camT) camMove = false; } lbC.on = lbA.on = micro && dip; lbE.on = !micro;
        es.forEach(o => { o.u = (o.u + dtt * 0.25 * glow) % 1; o.e.position.copy(o.w.curve.getPoint(1 - o.u)); o.e.visible = micro && glow > 0.02; });
        for (const p of ps) {
          p.t += dtt / p.dur;
          if (p.t >= 1 || !p.b) { if (p.b) p.a.copy(p.b); p.t = 0; const ns = slot(p.kind, dip && d.type > 0); p.s.used = false; p.s = ns; p.b = spot(ns); }
          p.sp.position.lerpVectors(p.a, p.b, smooth(p.t));
        }
      },
    };
  },
});

/* =====================================================================
   NHẬN BIẾT ALKANE – ALKENE – ALK-1-YNE
   ===================================================================== */
const GAS = [
  { f: 'C₂H₆', n: 'ethane', cls: 'alkane', s: 'CH₃–CH₃' }, { f: 'C₂H₄', n: 'ethylene', cls: 'alkene', s: 'CH₂=CH₂' }, { f: 'C₂H₂', n: 'acetylene', cls: 'alk-1-yne', s: 'CH≡CH' },
];
const REAG = {
  ag: { n: 'dd AgNO₃ / NH₃', col: 0xdfe8f5, op: 0.25, btn: '🧪 AgNO₃/NH₃' },
  br: { n: 'Nước bromine', col: 0xd9861a, op: 0.72, btn: '🟠 Nước Br₂' },
  km: { n: 'dd KMnO₄', col: 0x8e24aa, op: 0.78, btn: '🟣 KMnO₄' },
};
function outcome(rg, g) { // g: 0 alkane, 1 alkene, 2 alkyne
  if (rg === 'ag') return g === 2 ? { col: 0xece3b0, op: 0.6, ppt: 0xe9dc9a, txt: 'Kết tủa vàng nhạt' } : { txt: 'Không hiện tượng' };
  if (rg === 'br') return g ? { col: 0xdfe8f5, op: 0.22, txt: 'Mất màu nước bromine' } : { txt: 'Không mất màu' };
  return g ? { col: 0xd8c6a6, op: 0.4, ppt: 0x3b2416, txt: 'Mất màu tím, kết tủa nâu đen' } : { txt: 'Không mất màu' };
}
Lab.register({
  id: 'nhan-biet-hydrocarbon', subject: 'hoa', group: 'Hóa 11 · Hydrocarbon', icon: '🔎', title: 'Nhận biết alkane, alkene, alk-1-yne', desc: 'Sục khí qua thuốc thử, quan sát hiện tượng',
  build(ctx) {
    const root = ctx.root, P = ctx.panel;
    let rg = null, p = 0, running = false, quiz = false, perm = [0, 1, 2], done = {};
    const XS = [-2.4, 0, 2.4], LV = 2.1, wood = Lab.mat.matte(0xa9794a, 0.8), tubes = [];
    root.add(Lab.box(7.6, 0.3, 2.4, wood, 0, 0.15, 0, 0.06));
    for (const z of [-0.66, 0.66]) root.add(Lab.box(7.6, 0.22, 0.3, wood, 0, 2.9, z, 0.05));
    for (const x of [-3.6, 3.6]) root.add(Lab.box(0.3, 2.9, 1.7, wood, x, 1.6, 0, 0.05));
    const prof = []; for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI / 2; prof.push([Math.max(0.0001, 0.5 * Math.cos(a)), 0.5 + 0.5 * Math.sin(a)]); } prof.push([0.5, 4.6], [0.56, 4.7]);
    const colors = [0x2f4a94, 0xc8202f, 0x5c6470];
    XS.forEach((x, k) => {
      const t = { x }; tubes.push(t);
      const v = Lab.vessel(prof); v.position.set(x, 0.3, 0); root.add(v);
      t.liq = new Lab.Liquid(prof, 0xffffff, 0.5); v.add(t.liq.mesh);
      const dl = Lab.mesh(new T.CylinderGeometry(0.07, 0.07, 5.2, 10), Lab.mat.glass(0.3), x + 0.12, 3.5, 0); dl.castShadow = false; root.add(dl);
      root.add(Lab.tube([V(x + 0.12, 6.1, 0), V(x + 0.12, 6.7, -0.5), V(x, 5.6, -2.4), V(x, 4.05, -3.4)], 0.09, Lab.mat.matte(0xd8674a, 0.7)));
      // bình khí
      const cy = new T.Mesh(Lab.lathe([[0, 0], [0.62, 0], [0.7, 0.1], [0.7, 2.7], [0.5, 3.2], [0.2, 3.5], [0.2, 3.75]], 32), Lab.mat.metal(colors[k], 0.45)); cy.position.set(x, 0, -3.4); root.add(Lab.shadow(cy));
      root.add(Lab.cyl(0.26, 0.3, Lab.mat.metal(0xc9a24a, 0.35), x, 3.9, -3.4), Lab.box(0.7, 0.1, 0.1, Lab.mat.metal(0xc9a24a, 0.35), x, 4.08, -3.4, 0.03));
      t.bub = Array.from({ length: 7 }, () => { const m = new T.Mesh(new T.SphereGeometry(0.07, 10, 8), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })); m.renderOrder = 4; root.add(m); return { m, u: Math.random(), a: rnd(0, 6.3) }; });
      t.pm = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
      t.ppt = Array.from({ length: 30 }, () => { const m = new T.Mesh(new T.SphereGeometry(rnd(0.035, 0.065), 8, 6), t.pm); root.add(m); const a = rnd(0, 6.3), q = 0.36 * Math.sqrt(Math.random()); return { m, x: x + Math.cos(a) * q, z: Math.sin(a) * q, y0: 0.3 + rnd(0.6, LV - 0.2), y1: 0.3 + 0.12 + rnd(0, 0.42) * (1 - q), k: Math.random() }; });
      t.lbG = ctx.label('', V(x, 4.6, -3.4), 'blue'); t.lbO = ctx.label('', V(x, k === 1 ? 7.9 : 6.9, 0), 'red'); t.lbO.on = false;
    });
    // lọ thuốc thử
    Object.keys(REAG).forEach((k, i) => {
      const x = 5.6 + i * 1.7, bt = Lab.vessel([[0, 0], [0.6, 0], [0.66, 0.1], [0.66, 1.5], [0.26, 1.95], [0.26, 2.3], [0.3, 2.36]]); bt.position.set(x, 0, 0.6); root.add(bt);
      const l = new Lab.Liquid(bt.profile, REAG[k].col, Math.max(0.3, REAG[k].op)); l.set(0.04, 1.3); bt.add(l.mesh);
      bt.add(Lab.cyl(0.3, 0.3, Lab.mat.matte(0x1b2336, 0.5), 0, 2.5, 0)); ctx.label(REAG[k].n, V(x, 2.9, 0.6));
    });
    ctx.view([1.5, 7.5, 21], [1.5, 2.6, -1.2], { max: 60 });

    ui.title(P, 'Nhận biết alkane, alkene, alk-1-yne', 'Hóa 11 · Hydrocarbon không no');
    ui.p(P, 'Ba bình khí chứa <b>ethane</b> (alkane), <b>ethylene</b> (alkene) và <b>acetylene</b> (alk-1-yne). Chọn thuốc thử, sục từng khí vào ống nghiệm và quan sát.');
    const rm = ui.row(P);
    const b1 = ui.btn(rm, '📖 Biết trước tên khí', () => setQuiz(false), 'on'), b2 = ui.btn(rm, '🎯 Thử thách: khí ẩn tên', () => setQuiz(true));
    ui.h3(P, '1. Chọn thuốc thử (lấy mẫu mới)');
    const rr = ui.row(P), rb = {};
    Object.keys(REAG).forEach(k => rb[k] = ui.btn(rr, REAG[k].btn, () => { rg = k; p = 0; running = false; Object.keys(rb).forEach(q => rb[q].classList.toggle('on', q === k)); paint(); }));
    ui.h3(P, '2. Sục khí');
    const r2 = ui.row(P);
    ui.btn(r2, '💨 Sục khí vào 3 ống', () => { if (!rg) return Lab.toast('Hãy chọn thuốc thử trước.'); if (p >= 1) p = 0; running = true; }, 'red');
    ui.btn(r2, '↺ Làm lại từ đầu', () => { rg = null; p = 0; running = false; done = {}; Object.keys(rb).forEach(q => rb[q].classList.remove('on')); if (quiz) shuffle(); paint(); });
    const res = h('div'); P.append(res);
    const quizBox = h('div'); P.append(quizBox);
    ui.h3(P, 'Sơ đồ nhận biết');
    ui.note(P, '① Dùng <b>dd AgNO₃/NH₃</b>: khí tạo <b>kết tủa vàng nhạt</b> là alk-1-yne (có H gắn với C≡C đầu mạch).<br>② Hai khí còn lại dùng <b>nước bromine</b> (hoặc dd KMnO₄): khí làm <b>mất màu</b> là alkene; khí <b>không hiện tượng</b> là alkane.');
    const sel = [];
    function shuffle() { perm = [0, 1, 2].sort(() => Math.random() - 0.5); }
    function setQuiz(q) { quiz = q; b1.classList.toggle('on', !q); b2.classList.toggle('on', q); if (q) shuffle(); else perm = [0, 1, 2]; rg = null; p = 0; running = false; done = {}; Object.keys(rb).forEach(k => rb[k].classList.remove('on')); paint(); }
    function paint() {
      tubes.forEach((t, k) => { const g = GAS[perm[k]]; t.lbG.el.textContent = quiz ? 'Khí ' + 'XYZ'[k] : `${g.f} – ${g.n}`; t.lbO.on = false; });
      res.innerHTML = ''; quizBox.innerHTML = '';
      const keys = Object.keys(done);
      if (keys.length) {
        ui.h3(res, 'Hiện tượng đã quan sát');
        keys.forEach(k => {
          const rows = tubes.map((t, i) => `${quiz ? 'Khí ' + 'XYZ'[i] : GAS[perm[i]].n}: <b>${outcome(k, perm[i]).txt.toLowerCase()}</b>`).join('<br>');
          ui.eq(res, `<b>${REAG[k].n}</b><br>${rows}`, k !== 'ag');
        });
        if (!quiz) {
          ui.h3(res, 'Phương trình hóa học');
          if (done.ag) ui.eq(res, 'CH≡CH + 2AgNO<sub>3</sub> + 2NH<sub>3</sub> → AgC≡CAg↓ + 2NH<sub>4</sub>NO<sub>3</sub>');
          if (done.br) ui.eq(res, 'CH<sub>2</sub>=CH<sub>2</sub> + Br<sub>2</sub> → CH<sub>2</sub>Br–CH<sub>2</sub>Br<br>CH≡CH + 2Br<sub>2</sub> → CHBr<sub>2</sub>–CHBr<sub>2</sub>', true);
          if (done.km) ui.eq(res, '3CH<sub>2</sub>=CH<sub>2</sub> + 2KMnO<sub>4</sub> + 4H<sub>2</sub>O → 3HO–CH<sub>2</sub>–CH<sub>2</sub>–OH + 2MnO<sub>2</sub>↓ + 2KOH<br>Acetylene cũng làm mất màu dd KMnO<sub>4</sub>.', true);
        }
      }
      if (quiz) {
        ui.h3(quizBox, 'Trả lời'); sel.length = 0;
        tubes.forEach((t, i) => sel.push(ui.select(quizBox, 'Khí ' + 'XYZ'[i] + ' là', [['', '— chọn —'], ...GAS.map((g, k) => [k, `${g.n} (${g.cls})`])], '', () => {})));
        const vd = h('div', { class: 'verdict' });
        ui.btn(ui.row(quizBox), '✔ Kiểm tra', () => {
          if (sel.some(s => s.value === '')) return Lab.toast('Hãy chọn đủ cả ba khí.');
          const ok = sel.every((s, i) => +s.value === perm[i]);
          vd.className = 'verdict ' + (ok ? 'ok' : 'no');
          vd.innerHTML = ok ? '✅ Chính xác! ' + tubes.map((t, i) => `Khí ${'XYZ'[i]} là <b>${GAS[perm[i]].n}</b>`).join(', ') + '.' : '❌ Chưa đúng. Hãy thử thêm thuốc thử khác rồi suy luận lại theo sơ đồ nhận biết.';
          if (ok) Lab.toast('Nhận biết chính xác!', true);
        }, 'pri');
        quizBox.append(vd);
      }
    }
    paint();
    return {
      update(dt, time) {
        if (running) { p = Math.min(1, p + dt / 6); if (p >= 1) { running = false; done[rg] = true; paint(); } }
        tubes.forEach((t, k) => {
          const R0 = rg && REAG[rg], o = rg ? outcome(rg, perm[k]) : {}, q = smooth(clamp((p - 0.12) / 0.7));
          if (R0) { t.liq.set(0.04, LV); t.liq.color(o.col !== undefined ? mix(R0.col, o.col, q) : R0.col); t.liq.mesh.material.opacity = o.op !== undefined ? lerp(R0.op, o.op, q) : R0.op; } else t.liq.set(0, 0);
          t.bub.forEach(b => { if (running) b.u = (b.u + dt * 0.9) % 1; b.m.visible = running; b.m.position.set(t.x + 0.12 + Math.cos(b.a + time * 3) * 0.14, 0.3 + lerp(0.95, LV, b.u), Math.sin(b.a + time * 3) * 0.14); });
          if (o.ppt !== undefined) t.pm.color.set(o.ppt);
          t.ppt.forEach(s => { const a = o.ppt !== undefined ? smooth(clamp((q - s.k * 0.6) / 0.4)) : 0; s.m.visible = a > 0.01; s.m.scale.setScalar(Math.max(a, 0.001)); s.m.position.set(s.x, lerp(s.y0, s.y1, a), s.z); });
          t.lbO.on = !!rg && p >= 1; if (t.lbO.on) { t.lbO.el.textContent = o.txt; t.lbO.el.className = 'lb ' + (o.col !== undefined ? 'red' : ''); }
        });
      },
    };
  },
});
})();
