/* Hóa 10 – Liên kết hydrogen và tương tác van der Waals: dòng nước bị thước nhiễm điện hút lệch; lực hút giữa các phân tử và nhiệt độ sôi */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, h = Lab.h;
const rnd = (a, b) => a + Math.random() * (b - a);
const GROUP = 'Hóa 10 · Liên kết hydrogen và tương tác van der Waals';
const am = c => new T.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.05 });
const COLS = { H: 0xf4f4f4, C: 0x3a3f4a, N: 0x3a6fe0, O: 0xe0453a, F: 0x9be07a, S: 0xe8c832, Cl: 0x4fc04f };
const D = Math.PI / 180, bent = a => [[Math.sin(a / 2 * D), -Math.cos(a / 2 * D), 0], [-Math.sin(a / 2 * D), -Math.cos(a / 2 * D), 0]];
const a3 = (b, f) => [Math.sin(b * D) * Math.cos(f * D), -Math.cos(b * D), Math.sin(b * D) * Math.sin(f * D)];
const SHAPE = {
  h2o: ['O', 0.5, bent(104.5)], h2s: ['S', 0.62, bent(92)], hcl: ['Cl', 0.62, [[1, 0, 0]]], hf: ['F', 0.48, [[1, 0, 0]]],
  nh3: ['N', 0.52, [a3(68, -30), a3(68, 210), a3(68, 90)]], ch4: ['C', 0.52, [a3(70.5, -30), a3(70.5, 210), [0, 1, 0], a3(70.5, 90)]],
};
const geoC = {}, sph = r => geoC[r] || (geoC[r] = new T.SphereGeometry(r, 18, 14)), matC = {};
/* mô hình phân tử nhỏ (đặc khít) */
function molecule(kind, s = 1) {
  const g = new T.Group(), d = SHAPE[kind]; g.add(new T.Mesh(sph(d[1]), matC[d[0]] || (matC[d[0]] = am(COLS[d[0]]))));
  for (const p of d[2]) { const m = new T.Mesh(sph(0.32), matC.H || (matC.H = am(COLS.H))); m.position.set(p[0], p[1], p[2]).multiplyScalar(d[1] + 0.12); g.add(m); }
  g.scale.setScalar(s); return g;
}

/* =====================================================================
   DÒNG NƯỚC BỊ THƯỚC NHỰA NHIỄM ĐIỆN HÚT LỆCH
   ===================================================================== */
const LQ = [
  { n: 'Nước (H₂O)', col: 0xbfe0ff, polar: 1, c: 'Dòng nước bị <b>hút lệch</b> về phía thước. Phân tử H₂O <b>phân cực</b>: đầu O mang δ−, đầu H mang δ+. Các phân tử xoay đầu trái dấu về phía thước nhiễm điện nên bị hút.' },
  { n: 'Hexane (C₆H₁₄)', col: 0xf1edd2, polar: 0, c: 'Dòng hexane <b>không bị lệch</b>. Phân tử hexane <b>không phân cực</b> nên hầu như không bị thước nhiễm điện hút.' },
];
Lab.register({
  id: 'dong-nuoc-lech', subject: 'hoa', group: GROUP, icon: '🚿', title: 'Dòng nước và thước nhiễm điện', desc: 'Phân tử phân cực bị hút lệch',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud; let li = 0, charged = false, near = false, micro = false, showC = false, xr = 5.6, Dn = 0, Dd = 9, tm = 0;
    const steel = Lab.mat.metal(0xc3cad6, 0.3), dark = Lab.mat.matte(0x2b3350, 0.7), YT = 8.3, YB = 1.15;
    /* giá, burette, cốc hứng */
    root.add(Lab.box(3.2, 0.3, 2.2, dark, -3.2, 0.15, -1.2), Lab.cyl(0.11, 13, steel, -3.2, 6.6, -1.2), Lab.box(3.4, 0.16, 0.3, steel, -1.6, 10.6, -0.6));
    const arm = Lab.box(0.16, 0.16, 1.5, steel, -3.2, 10.6, -0.6); root.add(arm, Lab.box(0.9, 0.5, 0.5, dark, 0, 10.6, -0.3));
    const bprof = [[0.05, 0], [0.05, 0.55], [0.3, 1.0], [0.3, 5.4]], bur = Lab.vessel(bprof); bur.position.y = YT; root.add(bur);
    const bl = new Lab.Liquid(bprof, LQ[0].col, 0.6); bl.set(0.02, 4.6); bur.add(bl.mesh);
    const tap = Lab.box(0.7, 0.14, 0.14, Lab.mat.matte(0x2f6fd0, 0.5), 0, YT + 0.75, 0); root.add(tap);
    const bk = Lab.beaker(2.4, 2.8); root.add(bk); const kl = new Lab.Liquid(bk.profile, LQ[0].col, 0.55); kl.set(0.05, YB); bk.add(kl.mesh);
    /* dòng chảy */
    const gx = y => y > 7.2 ? 0 : y > 4 ? 0.5 * Math.pow((7.2 - y) / 3.2, 2) : 0.5 + 0.25 * (4 - y);
    const st = new T.Mesh(new T.BufferGeometry(), Lab.mat.liquid(LQ[0].col, 0.85)); st.renderOrder = 3; root.add(st);
    function drawStream() { const pts = []; for (let k = 0; k <= 30; k++) { const y = lerp(YT, YB, k / 30); pts.push(V(Dn * gx(y), y, 0)); } st.geometry.dispose(); st.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 60, 0.055, 8); Dd = Dn; }
    const dr = Array.from({ length: 6 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.075, 10, 8), st.material); root.add(m); return { m, u: k / 6 }; });
    /* thước nhựa */
    const ruler = new T.Group(); root.add(ruler); ruler.add(Lab.box(5.4, 0.75, 0.12, new T.MeshPhysicalMaterial({ color: 0x38c0a0, transparent: true, opacity: 0.8, roughness: 0.25 }), 2.7, 0, 0, 0.04));
    for (let k = 1; k < 26; k++) ruler.add(Lab.box(0.02, k % 5 ? 0.14 : 0.26, 0.13, dark, k * 0.2, 0.3, 0, 0.002));
    const signs = Array.from({ length: 6 }, (_, k) => { const s = Lab.textSprite('−', { color: '#fff', bg: '#2f6fd0', size: 0.42 }); s.position.set(0.35 + k * 0.62, -0.02, 0.2); ruler.add(s); return s; });
    ruler.position.set(xr, 5.6, 0);
    /* phân tử (mức vi mô) */
    const ms = Array.from({ length: 7 }, (_, k) => { const g = new T.Group(), w = molecule('h2o', 0.42), x = new T.Group(); w.rotation.z = Math.PI / 2;   // hai H hướng về +x
      const cm = am(0x55606e); for (let j = 0; j < 6; j++) { const c = new T.Mesh(sph(0.36), cm); c.position.set((j - 2.5) * 0.42, j % 2 ? 0.14 : -0.14, 0); x.add(c); } x.scale.setScalar(0.42);
      const dp = Lab.textSprite('δ+', { color: '#fff', bg: '#d9303d', size: 0.26 }), dm = Lab.textSprite('δ−', { color: '#fff', bg: '#2f6fd0', size: 0.26 }); dp.position.set(0.5, 0, 0.3); dm.position.set(-0.42, 0, 0.3); g.add(w, x, dp, dm); root.add(g);
      return { g, w, x, dp, dm, y: 6.9 - k * 0.42, a: rnd(0, 6.3), om: rnd(-2.5, 2.5) || 1 }; });
    ctx.label('Burette chứa chất lỏng', V(0.4, YT + 4.2, 0)); const lbR = ctx.label('Thước nhựa', V(0, 0, 0)); ctx.label('Dòng chất lỏng nhỏ', V(-0.2, 7.6, 0));
    ctx.view([1, 7, 21], [1, 5, 0], { min: 6, max: 60 });
    ui.title(P, 'Dòng nước và thước nhiễm điện', 'Hóa 10 · Liên kết cộng hóa trị phân cực');
    ui.p(P, 'Mở khóa burette cho chất lỏng chảy thành dòng nhỏ. Cọ xát thước nhựa vào vải khô để thước <b>nhiễm điện</b>, rồi đưa thước lại gần dòng chất lỏng (không chạm vào).');
    ui.p(P, 'Làm với <b>nước</b> trước, sau đó đổi sang <b>hexane</b> để so sánh.');
    P.append(h('div', { class: 'legend', html: '<span><i style="background:#e0453a"></i>O</span><span><i style="background:#f4f4f4;border:1px solid #9aa"></i>H</span><span><i style="background:#55606e"></i>C (mạch hexane, đã lược H)</span>' }));
    Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', LQ.map(l => `<b>${l.n}:</b> ${l.c}`).join('<br><br>') + '<br><br>Thí nghiệm này là bằng chứng cho thấy phân tử nước phân cực.');
    function paint() {
      const l = LQ[li];
      Lab.hudBox(hud, paint, [...LQ.map((x, k) => [x.n, () => { li = k; showC = false; }, k === li ? 'on' : '']), '|', [micro ? '🔬 Các phân tử: đang hiện' : '🔬 Các phân tử: đang ẩn', () => micro = !micro, micro ? 'on' : '']],
        showC ? 'Kết luận · ' + l.n : 'Dự đoán · ' + l.n, showC ? l.c : `Đưa chiếc thước nhựa đã nhiễm điện lại gần dòng ${li ? 'hexane' : 'nước'} nhỏ. <b>Dòng chất lỏng có đổi hướng không? Vì sao?</b>`,
        [[charged ? '✋ Khử điện cho thước' : '🧣 Cọ xát thước vào vải khô', () => charged = !charged, charged ? '' : 'pri'], [near ? '↦ Đưa thước ra xa' : '↤ Đưa thước lại gần', () => near = !near, near ? '' : 'pri'], [showC ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận', () => showC = !showC]]);
    }
    paint();
    return {
      hudOnly: true,
      update(dt) {
        tm += dt; const l = LQ[li]; xr += clamp((near ? 0.95 : 5.6) - xr, -dt * 3.2, dt * 3.2); ruler.position.x = xr; lbR.anchor = V(xr + 3.4, 6.35, 0); lbR.el.textContent = charged ? 'Thước nhựa đã nhiễm điện (−)' : 'Thước nhựa';
        const prox = Math.pow(smooth(clamp((5.6 - xr) / 4.65)), 2), tgt = (charged ? 1 : 0) * l.polar * prox * 1.3; Dn += (tgt - Dn) * Math.min(1, dt * 5); if (Math.abs(Dn - Dd) > 1e-3) drawStream();
        signs.forEach(s => s.visible = charged); st.material.color.set(l.col); bl.color(l.col); kl.color(l.col);
        for (const d of dr) { d.u = (d.u + dt * 0.55) % 1; const y = lerp(YT, YB, d.u * d.u); d.m.position.set(Dn * gx(y), y, 0); }
        const al = (charged ? 1 : 0) * prox * l.polar;
        for (const m of ms) { m.g.visible = micro; if (!micro) continue; m.a += m.om * dt * (1 - al); const tg = Math.sin(tm * 3 + m.y * 4) * 0.22; m.ang = lerp(m.a, tg + Math.round(m.a / 6.2832) * 6.2832, al);
          m.g.position.set(Dn * gx(m.y) - 0.0, m.y, 0.45); m.g.rotation.z = m.ang; m.w.visible = m.dp.visible = m.dm.visible = !li; m.x.visible = !!li; }
      },
    };
  },
});

/* =====================================================================
   LỰC HÚT GIỮA CÁC PHÂN TỬ VÀ NHIỆT ĐỘ SÔI
   ===================================================================== */
const SUB = [
  { f: 'CH₄', k: 'ch4', M: 16, bp: -162, hb: 0 }, { f: 'HCl', k: 'hcl', M: 36.5, bp: -85, hb: 0 }, { f: 'H₂S', k: 'h2s', M: 34, bp: -60, hb: 0 },
  { f: 'NH₃', k: 'nh3', M: 17, bp: -33, hb: 1 }, { f: 'HF', k: 'hf', M: 20, bp: 20, hb: 1 }, { f: 'H₂O', k: 'h2o', M: 18, bp: 100, hb: 1 },
];
Lab.register({
  id: 'luc-lien-phan-tu', subject: 'hoa', group: GROUP, icon: '🌡️', title: 'Lực hút giữa các phân tử và nhiệt độ sôi', desc: 'Liên kết hydrogen, tương tác van der Waals',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud; let si = 5, Tc = 25, forces = true, showC = false, R = {}, ms = [], tm = 0;
    const HX = 5, HY = 3.4, HZ = 1.6; root.add(new T.AmbientLight(0xffffff, 0.5));
    const bx = new T.Mesh(new T.BoxGeometry(HX * 2, HY * 2, HZ * 2), new T.MeshBasicMaterial({ color: 0x9fb6ff, transparent: true, opacity: 0.06, depthWrite: false, side: T.BackSide })); root.add(bx, new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(HX * 2, HY * 2, HZ * 2)), new T.LineBasicMaterial({ color: 0xcfdcff, transparent: true, opacity: 0.8 })));
    const G = new T.Group(); root.add(G);
    /* các vị trí trong chất lỏng (xếp so le ở đáy) */
    const slots = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) slots.push(V(-4.2 + i * 1.02 + (j % 2) * 0.5, -HY + 0.6 + j * 0.9, rnd(-0.5, 0.5)));
    const pairs = []; for (let a = 0; a < slots.length; a++) for (let b = a + 1; b < slots.length; b++) if (slots[a].distanceTo(slots[b]) < 1.3) pairs.push([a, b]);
    const lpos = new Float32Array(pairs.length * 6), lgeo = new T.BufferGeometry(); lgeo.setAttribute('position', new T.BufferAttribute(lpos, 3));
    const lines = new T.LineSegments(lgeo, new T.LineBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.9 })); lines.frustumCulled = false; root.add(lines);
    const lbT = ctx.label('', V(0, HY + 0.6, 0), 'red'); lbT.pri = 3;
    function fill() {
      Lab.clearGroup(G); const s = SUB[si], liq = Tc < s.bp;
      ms = slots.map((sl, k) => { const g = molecule(s.k, 0.5); g.rotation.set(rnd(0, 6), rnd(0, 6), rnd(0, 6)); G.add(g); const p = liq ? sl.clone() : V(rnd(-1, 1) * (HX - 0.5), rnd(-1, 1) * (HY - 0.5), rnd(-1, 1) * (HZ - 0.5));
        return { g, p, v: V(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize(), gas: !liq, wait: 0, ph: rnd(0, 6.3), rs: V(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)) }; });
    }
    ctx.view([0, 0.5, 21], [0, -2.6, 0], { bench: false, min: 6, max: 50 });
    ui.title(P, 'Lực hút giữa các phân tử và nhiệt độ sôi', 'Hóa 10 · Liên kết hydrogen và tương tác van der Waals');
    ui.p(P, 'Ở thể lỏng, các phân tử nằm sát nhau và <b>hút lẫn nhau</b>. Muốn chất lỏng sôi phải cung cấp đủ năng lượng để thắng lực hút đó. Lực hút càng mạnh → nhiệt độ sôi càng cao.');
    ui.p(P, 'Chọn chất rồi kéo thanh nhiệt độ trong khung phía dưới để tìm nhiệt độ sôi của chất đó.');
    P.append(h('div', { class: 'legend', html: '<span><i style="background:#ffe066"></i>Liên kết hydrogen (mạnh)</span><span><i style="background:#9fb0d8"></i>Tương tác van der Waals (yếu)</span>' }));
    ui.note(P, 'Mô hình chỉ vẽ một số ít phân tử và coi cả khối chất sôi đúng tại nhiệt độ sôi (áp suất 1 atm).');
    const bars = () => { const mn = -180, mx = 110; return '<div style="margin-top:6px">' + SUB.map(s => `<div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600"><span style="width:42px">${s.f}</span><span style="width:54px;color:#65709a">M = ${String(s.M).replace('.', ',')}</span><span style="flex:1;height:10px;background:#e8ecf7;border-radius:5px"><i style="display:block;height:10px;border-radius:5px;width:${(s.bp - mn) / (mx - mn) * 100}%;background:${s.hb ? '#e0a020' : '#8d99b8'}"></i></span><span style="width:58px;text-align:right">${String(s.bp).replace('-', '−')} °C</span></div>`).join('') + '</div>'; };
    const CC = 'Giữa các phân tử luôn có <b>tương tác van der Waals</b> (yếu; tăng khi khối lượng phân tử và độ phân cực tăng). Riêng H₂O, HF, NH₃ còn tạo được <b>liên kết hydrogen</b>: nguyên tử H (đã liên kết với F, O, N) hút cặp electron chưa liên kết của phân tử bên cạnh. Liên kết hydrogen mạnh hơn nhiều nên các chất này có <b>nhiệt độ sôi cao bất thường</b> (thanh màu vàng).';
    Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', CC + bars());
    function refresh() { R.t.textContent = String(Tc).replace('-', '−') + ' °C'; }
    function paint() {
      const s = SUB[si], sl = h('input', { type: 'range', min: -200, max: 150, step: 1, value: Tc, style: 'flex:1', oninput: () => { Tc = +sl.value; refresh(); } }); R.t = h('b', { style: 'min-width:70px;color:#c8202f;text-align:right' });
      const ex = h('div', { style: 'margin-top:6px' }, h('div', { style: 'display:flex;gap:10px;align-items:center' }, h('b', { style: 'color:#2f4a94', html: 'Nhiệt độ' }), sl, R.t)); if (showC) ex.append(h('div', { html: bars() }));
      Lab.hudBox(hud, paint, [...SUB.map((x, k) => [x.f, () => { si = k; fill(); }, k === si ? 'on' : '']), '|', [forces ? '🔗 Lực hút: đang hiện' : '🔗 Lực hút: đang ẩn', () => forces = !forces, forces ? 'on' : '']],
        showC ? 'Kết luận' : `${s.f} (M = ${String(s.M).replace('.', ',')})`, showC ? CC : 'Kéo thanh nhiệt độ để tìm nhiệt độ sôi của từng chất. <b>Vì sao H₂O (M = 18) sôi ở 100 °C, còn H₂S (M = 34) nặng hơn lại sôi ở −60 °C?</b>',
        [[showC ? '🙈 Ẩn kết luận' : '💡 Hiện kết luận và bảng so sánh', () => showC = !showC, showC ? '' : 'pri']], ex);
      refresh();
    }
    fill(); paint();
    return {
      hudOnly: true,
      update(dt) {
        tm += dt; const s = SUB[si], liq = Tc < s.bp, hot = (Tc + 200) / 350, sp = 2.5 + 5 * hot; let nl = 0;
        ms.forEach((m, k) => {
          if (m.gas === liq) { m.wait += dt; if (m.wait > (k * 37 % 27) / 27 * 2.4) { m.gas = !liq; m.wait = 0; if (m.gas) m.v.set(rnd(-0.6, 0.6), 1, rnd(-0.6, 0.6)).normalize(); } } else m.wait = 0;
          if (m.gas) { m.p.addScaledVector(m.v, sp * dt); if (Math.abs(m.p.x) > HX - 0.4) { m.p.x = Math.sign(m.p.x) * (HX - 0.4); m.v.x *= -1; } if (Math.abs(m.p.y) > HY - 0.4) { m.p.y = Math.sign(m.p.y) * (HY - 0.4); m.v.y *= -1; } if (Math.abs(m.p.z) > HZ - 0.4) { m.p.z = Math.sign(m.p.z) * (HZ - 0.4); m.v.z *= -1; }
            m.g.rotation.x += m.rs.x * dt * 3; m.g.rotation.y += m.rs.y * dt * 3; }
          else { const a = 0.04 + 0.1 * hot, sl = slots[k]; m.p.x += (sl.x + a * Math.sin(tm * 9 + m.ph) - m.p.x) * Math.min(1, dt * 5); m.p.y += (sl.y + a * Math.cos(tm * 8 + m.ph * 2) - m.p.y) * Math.min(1, dt * 5); m.p.z += (sl.z - m.p.z) * Math.min(1, dt * 5); m.g.rotation.z += m.rs.z * dt * 0.6; nl++; }
          m.g.position.copy(m.p);
        });
        let n = 0; if (forces) for (const [a, b] of pairs) { const A = ms[a], B = ms[b]; if (A.gas || B.gas || A.p.distanceTo(slots[a]) > 0.4 || B.p.distanceTo(slots[b]) > 0.4) continue; lpos.set([A.p.x, A.p.y, A.p.z, B.p.x, B.p.y, B.p.z], n * 6); n++; }
        lgeo.setDrawRange(0, n * 2); lgeo.attributes.position.needsUpdate = true; lines.material.color.set(s.hb ? 0xffe066 : 0x9fb0d8); lines.material.opacity = s.hb ? 0.95 : 0.4;
        lbT.el.textContent = `${s.f} ở ${String(Tc).replace('-', '−')} °C: ${nl === ms.length ? 'thể lỏng' : nl === 0 ? 'thể khí' : liq ? 'đang ngưng tụ…' : 'đang sôi…'}`;
      },
    };
  },
});
})();
