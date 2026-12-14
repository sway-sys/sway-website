/* KHTN 7 – Hóa: bảng tuần hoàn (20 nguyên tố đầu), phân tử – đơn chất – hợp chất, liên kết hóa học, hóa trị và công thức hóa học */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', UP = V(0, 1, 0), fm = (x, n = 1) => x.toFixed(n).replace('.', ','), num = x => Number.isInteger(x) ? String(x) : fm(x);
const stick = (g, a, b, r, mat) => { const d = b.clone().sub(a), m = new T.Mesh(new T.CylinderGeometry(r, r, Math.max(d.length(), 0.001), 8), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); g.add(m); return m; };
const SUB = s => String(s).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
const EL = [['H', 'Hydrogen', 1], ['He', 'Helium', 4], ['Li', 'Lithium', 7], ['Be', 'Beryllium', 9], ['B', 'Boron', 11], ['C', 'Carbon', 12], ['N', 'Nitrogen', 14], ['O', 'Oxygen', 16], ['F', 'Fluorine', 19], ['Ne', 'Neon', 20],
  ['Na', 'Sodium', 23], ['Mg', 'Magnesium', 24], ['Al', 'Aluminium', 27], ['Si', 'Silicon', 28], ['P', 'Phosphorus', 31], ['S', 'Sulfur', 32], ['Cl', 'Chlorine', 35.5], ['Ar', 'Argon', 40], ['K', 'Potassium', 39], ['Ca', 'Calcium', 40]];
const shellsOf = z => { const r = []; for (const c of [2, 8, 8, 2]) { if (z <= 0) break; r.push(Math.min(z, c)); z -= c; } return r; };

/* ---------- Bảng tuần hoàn: 20 nguyên tố đầu ---------- */
Lab.register({
  id: 'bang-tuan-hoan-7', subject: 'khtn', group: 'KHTN 7 · Sơ lược về bảng tuần hoàn', icon: '🔠', title: 'Bảng tuần hoàn', desc: '20 nguyên tố đầu tiên: ô, chu kì, nhóm; mô hình lớp electron; kim loại, phi kim, khí hiếm',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { z: 11, col: false, show: false };
    const METAL = [3, 4, 11, 12, 13, 19, 20], NOBLE = [2, 10, 18], GN = ['IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA'];
    const pos = z => { const p = z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : 4, g = z === 1 ? 1 : z === 2 ? 8 : z <= 10 ? z - 2 : z <= 18 ? z - 10 : z - 18; return { p, g, x: -8.2 + g * 1.42, y: 8.3 - p * 1.42 }; };
    root.add(Lab.box(20, 10, 0.1, M(0x1c274d, 0.9), 0, 4.4, -0.4, 0.05));
    const tiles = EL.map((e, i) => { const q = pos(i + 1), mat = new T.MeshStandardMaterial({ color: 0x7f8aa8, roughness: 0.6 }), b = Lab.box(1.3, 1.3, 0.3, mat, q.x, q.y, 0, 0.08), s = Lab.textSprite(e[0], { size: 0.55 }); s.position.set(q.x, q.y - 0.1, 0.3); const n = Lab.textSprite(String(i + 1), { size: 0.26 }); n.position.set(q.x - 0.4, q.y + 0.42, 0.3); root.add(b, s, n); b.mat = mat; return b; });
    GN.forEach((g, k) => { const s = Lab.textSprite(g, { size: 0.3, color: '#ffd84a' }); s.position.set(-8.2 + (k + 1) * 1.42, 8.3 - 0.42, 0); root.add(s); });
    [1, 2, 3, 4].forEach(p => { const s = Lab.textSprite('Chu kì ' + p, { size: 0.3, color: '#ffd84a' }); s.position.set(-8.4, 8.3 - p * 1.42, 0); root.add(s); });
    const AG = new T.Group(); AG.position.set(6.6, 4.6, 0); root.add(AG); let els = [];
    const lbE = ctx.label('', V(6.6, 8.0, 0), 'red'); lbE.pri = 4;
    function atom() {
      Lab.clearGroup(AG); els = []; const sh = shellsOf(S.z); AG.add(new T.Mesh(new T.SphereGeometry(0.42, 20, 14), M(0xd9534f, 0.5)));
      const t = Lab.textSprite('+' + S.z, { size: 0.34 }); t.position.z = 0.5; AG.add(t);
      sh.forEach((n, k) => { const r = 0.85 + 0.55 * k, ring = new T.Mesh(new T.TorusGeometry(r, 0.02, 6, 60), new T.MeshBasicMaterial({ color: 0x9fb4e8 })); AG.add(ring);
        for (let i = 0; i < n; i++) { const m = new T.Mesh(new T.SphereGeometry(0.11, 10, 8), new T.MeshBasicMaterial({ color: k === sh.length - 1 ? 0xffd84a : 0x8fd0ff })); m.r = r; m.a = i / n * Math.PI * 2; m.w = 0.5 - k * 0.1; AG.add(m); els.push(m); } });
    }
    function paint() {
      const e = EL[S.z - 1], q = pos(S.z), sh = shellsOf(S.z), kind = METAL.includes(S.z) ? 'kim loại' : NOBLE.includes(S.z) ? 'khí hiếm' : 'phi kim';
      tiles.forEach((b, i) => { const z = i + 1; b.mat.color.set(!S.col ? 0x6f7ba0 : METAL.includes(z) ? 0x3f8fe0 : NOBLE.includes(z) ? 0xd86aa8 : 0xd9a93a); b.mat.emissive.set(z === S.z ? 0x886600 : 0); b.scale.setScalar(z === S.z ? 1.12 : 1); });
      atom(); lbE.el.textContent = `${e[1]} (${e[0]}) · Z = ${S.z} · ${num(e[2])} amu`;
      lead(hud, paint, S, [['Chưa tô màu', () => S.col = false, S.col ? '' : 'on'], ['Kim loại · phi kim · khí hiếm', () => S.col = true, S.col ? 'on' : '']], `Ô số ${S.z}: ${e[1]} (${e[0]})`,
        `Nguyên tử ${e[1]} có ${S.z} electron, xếp thành các lớp ${sh.join(' – ')}. <b>Dự đoán: nguyên tố này nằm ở chu kì nào, nhóm nào? Số lớp electron và số electron lớp ngoài cùng cho biết điều gì?</b>`,
        `${e[1]} ở <b>chu kì ${q.p}</b> (vì có ${sh.length} lớp electron) và <b>nhóm ${GN[q.g - 1]}</b>` + (S.z === 2 ? ' (helium chỉ có 2 electron nhưng lớp vỏ đã bền vững nên xếp cùng các khí hiếm)' : ` (vì lớp ngoài cùng có ${sh[sh.length - 1]} electron)`) + `; là nguyên tố <b>${kind}</b>. Các nguyên tố được xếp theo chiều <b>tăng dần điện tích hạt nhân</b>; cùng hàng (chu kì) thì cùng số lớp electron, cùng cột (nhóm) thì có tính chất hóa học tương tự nhau.`,
        [], hS('Số hiệu nguyên tử Z', 1, 20, 1, S.z, v => { S.z = v; paint(); }, v => v + ' · ' + EL[v - 1][0]));
    }
    ctx.view([0, 4.6, 24], [0, 3.6, 0], { min: 8, max: 60 });
    ui.title(P, 'Sơ lược về bảng tuần hoàn', 'KHTN 7 · Sơ lược về bảng tuần hoàn');
    ui.p(P, 'Kéo thanh trượt để chọn một trong <b>20 nguyên tố đầu tiên</b>. Bên phải là mô hình nguyên tử: hạt nhân mang điện dương, electron (chấm) xếp thành từng lớp; chấm vàng là electron lớp ngoài cùng.');
    ui.note(P, 'Chỉ vẽ các nhóm A (cột chính) vì 20 nguyên tố đầu đều nằm ở đó. Khối lượng nguyên tử đã làm tròn.');
    Lab.details(P, ANS, 'Số thứ tự ô = số hiệu nguyên tử = số đơn vị điện tích hạt nhân = số electron.<br>Số thứ tự chu kì = số lớp electron.<br>Số thứ tự nhóm A = số electron lớp ngoài cùng (trừ He).<br>Kim loại: Li, Be, Na, Mg, Al, K, Ca. Khí hiếm: He, Ne, Ar. Còn lại là phi kim.');
    paint();
    return { hudOnly: true, update(dt, time) { els.forEach(m => m.position.set(m.r * Math.cos(m.a + time * m.w), m.r * Math.sin(m.a + time * m.w), 0)); } };
  },
});

/* ---------- Phân tử, đơn chất, hợp chất ---------- */
Lab.register({
  id: 'phan-tu-don-chat-hop-chat', subject: 'khtn', group: 'KHTN 7 · Phân tử – Đơn chất – Hợp chất', icon: '🧩', title: 'Phân tử', desc: 'Mô hình phân tử của đơn chất và hợp chất; tính khối lượng phân tử theo amu',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 2, show: false }, G = new T.Group(); G.position.set(0, 4.2, 0); root.add(G);
    const AT = { H: [0xf2f4f8, 0.42, 1, 'hydrogen'], O: [0xd9413a, 0.62, 16, 'oxygen'], N: [0x3f6fe0, 0.62, 14, 'nitrogen'], C: [0x3a3f4a, 0.66, 12, 'carbon'], Cl: [0x3fb04a, 0.78, 35.5, 'chlorine'] }, t = 0.9;
    const MOL = [
      { f: 'O2', n: 'khí oxygen', a: [['O', -0.62, 0, 0], ['O', 0.62, 0, 0]], b: [[0, 1]] }, { f: 'N2', n: 'khí nitrogen', a: [['N', -0.58, 0, 0], ['N', 0.58, 0, 0]], b: [[0, 1]] }, { f: 'Cl2', n: 'khí chlorine', a: [['Cl', -0.85, 0, 0], ['Cl', 0.85, 0, 0]], b: [[0, 1]] },
      { f: 'H2O', n: 'nước', a: [['O', 0, 0.2, 0], ['H', 0.82, -0.45, 0], ['H', -0.82, -0.45, 0]], b: [[0, 1], [0, 2]] }, { f: 'CO2', n: 'carbon dioxide', a: [['C', 0, 0, 0], ['O', 1.25, 0, 0], ['O', -1.25, 0, 0]], b: [[0, 1], [0, 2]] },
      { f: 'NH3', n: 'ammonia', a: [['N', 0, 0.25, 0], ['H', 0.95, -0.35, 0], ['H', -0.47, -0.35, 0.82], ['H', -0.47, -0.35, -0.82]], b: [[0, 1], [0, 2], [0, 3]] },
      { f: 'CH4', n: 'methane', a: [['C', 0, 0, 0], ['H', t, t, t], ['H', -t, -t, t], ['H', -t, t, -t], ['H', t, -t, -t]].map((x, i) => i ? [x[0], x[1] * 0.68, x[2] * 0.68, x[3] * 0.68] : x), b: [[0, 1], [0, 2], [0, 3], [0, 4]] },
      { f: 'HCl', n: 'hydrogen chloride', a: [['Cl', -0.3, 0, 0], ['H', 1.0, 0, 0]], b: [[0, 1]] },
    ];
    const lbR = ctx.label('', V(0, 6.7, 0), 'red'); lbR.pri = 4;
    function paint() {
      const m = MOL[S.k]; Lab.clearGroup(G); const sc = 1.7, cnt = {};
      m.a.forEach(a => { const d = AT[a[0]], s = new T.Mesh(new T.SphereGeometry(d[1] * sc * 0.75, 28, 20), new T.MeshStandardMaterial({ color: d[0], roughness: 0.35 })); s.position.set(a[1] * sc, a[2] * sc, a[3] * sc); G.add(s); cnt[a[0]] = (cnt[a[0]] || 0) + 1; });
      m.b.forEach(b => stick(G, V(m.a[b[0]][1], m.a[b[0]][2], m.a[b[0]][3]).multiplyScalar(sc), V(m.a[b[1]][1], m.a[b[1]][2], m.a[b[1]][3]).multiplyScalar(sc), 0.13, M(0xb8c0cc, 0.5)));
      const ks = Object.keys(cnt), single = ks.length === 1, mass = ks.reduce((s, k) => s + cnt[k] * AT[k][2], 0), calc = ks.map(k => (cnt[k] > 1 ? cnt[k] + ' × ' : '') + num(AT[k][2])).join(' + ');
      lbR.el.textContent = 'Phân tử ' + m.n + ' ' + SUB(m.f);
      lead(hud, paint, S, MOL.map((x, i) => [SUB(x.f), () => { S.k = i; S.show = false; }, S.k === i ? 'on' : '']), 'Phân tử ' + m.n + ' ' + SUB(m.f),
        `Phân tử gồm ${ks.map(k => cnt[k] + ' nguyên tử ' + AT[k][3]).join(' và ')}. <b>Dự đoán: đây là đơn chất hay hợp chất? Khối lượng phân tử bằng bao nhiêu amu?</b> (${ks.map(k => k + ' = ' + num(AT[k][2])).join('; ')})`,
        (single ? `Chỉ do <b>một nguyên tố</b> tạo nên → <b>đơn chất</b>.` : `Do <b>${ks.length} nguyên tố</b> tạo nên → <b>hợp chất</b>.`) + ` Khối lượng phân tử = tổng khối lượng các nguyên tử: ${calc} = <b>${num(mass)} amu</b>.`, []);
    }
    ctx.view([0, 5, 19], [0, 3.2, 0], { min: 5, max: 40 });
    ui.title(P, 'Phân tử – Đơn chất – Hợp chất', 'KHTN 7 · Phân tử – Đơn chất – Hợp chất');
    ui.p(P, '<b>Phân tử</b> là hạt đại diện cho chất, gồm một số nguyên tử liên kết với nhau. <b>Đơn chất</b> do một nguyên tố tạo nên; <b>hợp chất</b> do hai hay nhiều nguyên tố tạo nên.');
    ui.note(P, 'Màu quy ước: H trắng, O đỏ, N xanh dương, C xám đen, Cl xanh lá. Kéo chuột để xoay mô hình.');
    Lab.details(P, ANS, 'O₂ = 32; N₂ = 28; Cl₂ = 71; H₂O = 18; CO₂ = 44; NH₃ = 17; CH₄ = 16; HCl = 36,5 (amu).<br>Đơn chất: O₂, N₂, Cl₂. Hợp chất: H₂O, CO₂, NH₃, CH₄, HCl.');
    paint();
    return { hudOnly: true, update(dt) { G.rotation.y += dt * 0.35; } };
  },
});

/* ---------- Liên kết ion và liên kết cộng hóa trị ---------- */
Lab.register({
  id: 'lien-ket-hoa-hoc-7', subject: 'khtn', group: 'KHTN 7 · Giới thiệu về liên kết hóa học', icon: '🔗', title: 'Liên kết ion, cộng hóa trị', desc: 'Cho – nhận electron tạo liên kết ion (NaCl, MgO); góp chung electron tạo liên kết cộng hóa trị (H₂, H₂O)',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, go: false, show: false }, A = { p: 0 }, Y = 4.2, G = new T.Group(); root.add(G, Lab.box(20, 10, 0.1, M(0x1c274d, 0.9), 0, 4.4, -0.5, 0.05));
    const R = k => 0.6 + 0.55 * k, D2R = Math.PI / 180;
    const CASE = [
      { n: 'NaCl', ion: 1, at: [{ s: 'Na', sh: [2, 8, 1], x: -3.2, col: 0x3f8fe0, out: [0] }, { s: 'Cl', sh: [2, 8, 7], x: 3.2, col: 0x3fb04a, slots: 8, empty: [180] }], q: 'Nguyên tử Na có 1 electron lớp ngoài cùng, Cl có 7. <b>Dự đoán: để có lớp vỏ bền như khí hiếm (8 electron), mỗi nguyên tử sẽ cho hay nhận electron?</b>', c: 'Na <b>cho 1 electron</b> thành ion Na⁺ (vỏ giống Ne); Cl <b>nhận 1 electron</b> thành ion Cl⁻ (vỏ giống Ar). Hai ion trái dấu hút nhau: <b>liên kết ion</b>. Chất ion (NaCl) là chất rắn, khó nóng chảy, khó bay hơi; tan trong nước thì dẫn điện.', s: ['Na và Cl ở xa nhau', 'Na⁺ và Cl⁻ hút nhau: liên kết ion'], lab: ['Na⁺', 'Cl⁻'] },
      { n: 'MgO', ion: 2, at: [{ s: 'Mg', sh: [2, 8, 2], x: -3.2, col: 0x3f8fe0, out: [-22, 22] }, { s: 'O', sh: [2, 6], x: 3.2, col: 0xd9413a, slots: 8, empty: [157.5, 202.5] }], q: 'Nguyên tử Mg có 2 electron lớp ngoài cùng, O có 6. <b>Dự đoán: Mg cho mấy electron, O nhận mấy electron? Ion tạo thành mang điện tích gì?</b>', c: 'Mg <b>cho 2 electron</b> thành Mg²⁺; O <b>nhận 2 electron</b> thành O²⁻, cả hai đều có lớp vỏ như khí hiếm Ne. Hai ion trái dấu hút nhau tạo <b>liên kết ion</b> trong magnesium oxide.', s: ['Mg và O ở xa nhau', 'Mg²⁺ và O²⁻ hút nhau: liên kết ion'], lab: ['Mg²⁺', 'O²⁻'] },
      { n: 'H₂', at: [{ s: 'H', sh: [1], x: -2.4, col: 0xf2f4f8, face: 0 }, { s: 'H', sh: [1], x: 2.4, col: 0xf2f4f8, face: 180 }], d: 0.42, q: 'Mỗi nguyên tử H có 1 electron, cần 2 electron để bền như He. Hai nguyên tử đều là phi kim, không nguyên tử nào nhường hẳn electron. <b>Dự đoán: chúng liên kết bằng cách nào?</b>', c: 'Mỗi nguyên tử H <b>góp 1 electron</b> tạo thành <b>một cặp electron dùng chung</b>. Nhờ đó mỗi nguyên tử coi như có 2 electron giống He. Đây là <b>liên kết cộng hóa trị</b>. Chất cộng hóa trị thường dễ bay hơi, nhiệt độ nóng chảy thấp, nhiều chất không dẫn điện.', s: ['Hai nguyên tử H ở xa nhau', 'Một cặp electron dùng chung: liên kết cộng hóa trị'] },
      { n: 'H₂O', at: [{ s: 'H', sh: [1], x: -3.0, col: 0xf2f4f8, face: 0 }, { s: 'O', sh: [2, 6], x: 0, col: 0xd9413a, slots: 6, fix: true }, { s: 'H', sh: [1], x: 3.0, col: 0xf2f4f8, face: 180 }], d: 1.42, q: 'Nguyên tử O có 6 electron lớp ngoài cùng (cần thêm 2), mỗi nguyên tử H có 1 electron (cần thêm 1). <b>Dự đoán: một nguyên tử O liên kết được với mấy nguyên tử H? Có mấy cặp electron dùng chung?</b>', c: 'Nguyên tử O góp chung với <b>mỗi nguyên tử H một cặp electron</b>: có <b>2 cặp electron dùng chung</b>. Khi đó O có 8 electron lớp ngoài cùng (như Ne), mỗi H có 2 electron (như He). Phân tử nước H₂O được tạo bởi liên kết cộng hóa trị.', s: ['O và hai nguyên tử H ở xa nhau', 'Hai cặp electron dùng chung trong phân tử H₂O'] },
    ];
    let atoms = [], mov = []; const lbR = ctx.label('', V(0, 7.1, 0), 'red'), lbA = [ctx.label('', V()), ctx.label('', V()), ctx.label('', V())]; lbR.pri = 4;
    function build() {
      Lab.clearGroup(G); atoms = []; mov = []; const c = CASE[S.k];
      c.at.forEach((a, ai) => { const g = new T.Group(); g.x0 = a.x; g.position.set(a.x, Y, 0); g.add(new T.Mesh(new T.SphereGeometry(0.36, 18, 14), M(a.col, 0.5))); const t = Lab.textSprite(a.s, { size: 0.36, color: a.col === 0xf2f4f8 ? '#223' : '#fff' }); t.position.z = 0.45; g.add(t); g.es = [];
        a.sh.forEach((n, k) => { const outer = k === a.sh.length - 1, r = R(k); g.rOut = r; g.add(new T.Mesh(new T.TorusGeometry(r, 0.02, 6, 60), new T.MeshBasicMaterial({ color: 0x9fb4e8 })));
          let angs = []; if (outer && a.out) angs = a.out.map(x => x * D2R); else if (outer && a.slots) { for (let i = 0; i < a.slots; i++) { const d = a.slots === 8 ? i * 45 + (a.empty && a.empty.length === 2 ? 22.5 : 0) : i * 60; if (!(a.empty || []).some(e => Math.abs(e - d) < 1)) angs.push(d * D2R); } angs = angs.slice(0, n); }
          else if (outer && a.face !== undefined) angs = [a.face * D2R]; else for (let i = 0; i < n; i++) angs.push(i / n * Math.PI * 2 + 0.4);
          angs.forEach((an, i) => { const e = new T.Mesh(new T.SphereGeometry(0.12, 10, 8), new T.MeshBasicMaterial({ color: outer ? 0xffd84a : 0x8fd0ff })); e.position.set(r * Math.cos(an), r * Math.sin(an), 0.05);
            if (outer && a.out && c.ion) { e.from = V(r * Math.cos(an), r * Math.sin(an), 0.05); e.slot = c.at[1].empty[i] * D2R; mov.push(e); G.add(e); } else g.add(e); }); });
        G.add(g); atoms.push(g); });
    }
    function paint() {
      const c = CASE[S.k];
      lead(hud, paint, S, CASE.map((x, i) => [x.n, () => { S.k = i; S.go = false; A.p = 0; S.show = false; build(); }, S.k === i ? 'on' : '']), c.ion ? 'Liên kết ion trong ' + c.n : 'Liên kết cộng hóa trị trong ' + c.n, c.q, c.c, [[S.go ? '↺ Tách ra' : '▶ Hình thành liên kết', () => S.go = !S.go, 'pri']]);
    }
    ctx.view([0, 4.6, 21], [0, 3.2, 0], { min: 6, max: 50 });
    ui.title(P, 'Giới thiệu về liên kết hóa học', 'KHTN 7 · Giới thiệu về liên kết hóa học');
    ui.p(P, 'Nguyên tử khí hiếm có lớp electron ngoài cùng <b>bền vững</b> (8 electron, riêng He là 2). Nguyên tử các nguyên tố khác có xu hướng đạt lớp vỏ như vậy bằng cách <b>cho – nhận</b> hoặc <b>góp chung</b> electron.');
    ui.note(P, 'Chấm vàng: electron lớp ngoài cùng. Mô hình vẽ phẳng, kích thước các lớp không theo tỉ lệ.');
    Lab.details(P, ANS, 'Liên kết ion: giữa kim loại điển hình và phi kim điển hình, do lực hút giữa các ion trái dấu (NaCl, MgO).<br>Liên kết cộng hóa trị: giữa các nguyên tử phi kim, do một hay nhiều cặp electron dùng chung (H₂, Cl₂, H₂O, NH₃, CO₂).<br>Chất ion: rắn ở điều kiện thường, nhiệt độ nóng chảy và sôi cao. Chất cộng hóa trị: có thể rắn, lỏng, khí; thường dễ nóng chảy, dễ bay hơi.');
    build(); paint();
    const tA = V(), tB = V();
    return { hudOnly: true, update(dt) {
      A.p = clamp(A.p + (S.go ? dt : -dt * 2) * 0.45); const c = CASE[S.k], p = smooth(A.p);
      if (c.ion) { const near = smooth(clamp((A.p - 0.6) / 0.4)); atoms[0].position.x = atoms[0].x0 + near * 1.0; atoms[1].position.x = atoms[1].x0 - near * 1.0; const tr = smooth(clamp(A.p / 0.6));
        mov.forEach(e => { tA.copy(e.from).add(atoms[0].position); tB.set(atoms[1].rOut * Math.cos(e.slot), atoms[1].rOut * Math.sin(e.slot), 0.05).add(atoms[1].position); e.position.lerpVectors(tA, tB, tr); e.position.y += Math.sin(tr * Math.PI) * 1.2; }); }
      else atoms.forEach((g, i) => { const tx = c.at[i].fix ? 0 : Math.sign(g.x0) * c.d; g.position.x = lerp(g.x0, tx, p); });
      lbR.el.textContent = c.s[A.p > 0.95 ? 1 : 0];
      lbA.forEach((l, i) => { l.on = !!c.ion && i < 2 && A.p > 0.6; if (l.on) { l.anchor.set(atoms[i].position.x, Y + atoms[i].rOut + 0.7, 0); l.el.textContent = c.lab[i]; } });
    } };
  },
});

/* ---------- Hóa trị và công thức hóa học ---------- */
Lab.register({
  id: 'hoa-tri-cong-thuc', subject: 'khtn', group: 'KHTN 7 · Hóa trị và công thức hóa học', icon: '🧮', title: 'Hóa trị, công thức', desc: 'Quy tắc hóa trị: chọn chỉ số để tổng số "tay liên kết" hai bên bằng nhau; tính phần trăm khối lượng nguyên tố',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { k: 0, x: 1, y: 1, show: false }, G = new T.Group(); root.add(G, Lab.box(20, 10, 0.1, M(0x1c274d, 0.9), 0, 4.4, -0.5, 0.05));
    const PAIR = [['H', 1, 1, 0xf2f4f8, 'O', 2, 16, 0xd9413a], ['C', 4, 12, 0x5a606c, 'O', 2, 16, 0xd9413a], ['Al', 3, 27, 0x9aa7c0, 'O', 2, 16, 0xd9413a], ['N', 3, 14, 0x3f6fe0, 'H', 1, 1, 0xf2f4f8], ['Ca', 2, 40, 0x7fbf6a, 'Cl', 1, 35.5, 0x3fb04a], ['Fe', 3, 56, 0xb0703a, 'O', 2, 16, 0xd9413a]], RO = ['', 'I', 'II', 'III', 'IV'];
    const lbR = ctx.label('', V(0, 7.25, 0), 'red'), lbL = ctx.label('', V(-7.3, 4.6, 0)), lbT = ctx.label('', V(7.3, 4.6, 0)); lbR.pri = 4;
    const fml = (p, x, y) => p[0] + (x > 1 ? SUB(x) : '') + p[4] + (y > 1 ? SUB(y) : '');
    function paint() {
      const p = PAIR[S.k], LA = S.x * p[1], LB = S.y * p[5], ok = LA === LB, g = (a, b) => b ? g(b, a % b) : a, min = ok && g(S.x, S.y) === 1; Lab.clearGroup(G);
      const col = (n, x0, c, sym) => Array.from({ length: n }, (_, i) => { const y = 4.6 + (i - (n - 1) / 2) * (n > 3 ? 1.3 : 1.8), s = new T.Mesh(new T.SphereGeometry(0.62, 24, 18), new T.MeshStandardMaterial({ color: c, roughness: 0.4 })); s.position.set(x0, y, 0); const t = Lab.textSprite(sym, { size: 0.42, color: c === 0xf2f4f8 ? '#223' : '#fff' }); t.position.set(x0, y, 0.75); G.add(s, t); return V(x0, y, 0); });
      const ca = col(S.x, -5.2, p[3], p[0]), cb = col(S.y, 5.2, p[7], p[4]), n = Math.max(LA, LB), ys = k => 4.6 + (k - (n - 1) / 2) * Math.min(0.75, 5.6 / n);
      const good = M(0x3fd08a, 0.5), badm = M(0xff6a5a, 0.5);
      for (let k = 0; k < LA; k++) stick(G, ca[Math.floor(k / p[1])], V(-0.12, ys(k), 0), 0.06, k < LB ? good : badm);
      for (let k = 0; k < LB; k++) stick(G, cb[Math.floor(k / p[5])], V(0.12, ys(k), 0), 0.06, k < LA ? good : badm);
      lbL.el.textContent = `${S.x} × ${RO[p[1]]} = ${LA}`; lbT.el.textContent = `${S.y} × ${RO[p[5]]} = ${LB}`;
      lbR.el.textContent = fml(p, S.x, S.y) + (min ? ' — đúng quy tắc hóa trị' : ok ? ' — hai bên bằng nhau nhưng chưa tối giản' : ' — hai bên chưa bằng nhau');
      const mass = S.x * p[2] + S.y * p[6], pa = S.x * p[2] / mass * 100;
      lead(hud, paint, S, PAIR.map((q, i) => [q[0] + ' (' + RO[q[1]] + ') – ' + q[4] + ' (' + RO[q[5]] + ')', () => { S.k = i; S.x = S.y = 1; S.show = false; }, S.k === i ? 'on' : '']), `Lập công thức hóa học của hợp chất tạo bởi ${p[0]} (hóa trị ${RO[p[1]]}) và ${p[4]} (hóa trị ${RO[p[5]]})`,
        'Mỗi nguyên tử có số "tay liên kết" bằng hóa trị của nó. <b>Dự đoán rồi bấm nút: cần bao nhiêu nguyên tử mỗi loại để không còn tay nào thừa (que màu đỏ)?</b>',
        min ? `Quy tắc hóa trị: <b>x × a = y × b</b>, ở đây ${S.x} × ${RO[p[1]]} = ${S.y} × ${RO[p[5]]}. Công thức hóa học: <b>${fml(p, S.x, S.y)}</b>. Khối lượng phân tử = ${S.x > 1 ? S.x + ' × ' : ''}${num(p[2])} + ${S.y > 1 ? S.y + ' × ' : ''}${num(p[6])} = ${num(mass)} amu; phần trăm khối lượng ${p[0]} = ${num(S.x * p[2])} / ${num(mass)} × 100% ≈ <b>${fm(pa)}%</b>, ${p[4]} ≈ <b>${fm(100 - pa)}%</b>.` : 'Hãy chỉnh số nguyên tử cho đến khi tất cả các que đều màu xanh và chỉ số là những số nguyên nhỏ nhất, rồi xem lại kết luận.',
        [['− ' + p[0], () => S.x = Math.max(1, S.x - 1)], ['+ ' + p[0], () => S.x = Math.min(4, S.x + 1), 'pri'], ['− ' + p[4], () => S.y = Math.max(1, S.y - 1)], ['+ ' + p[4], () => S.y = Math.min(4, S.y + 1), 'pri']]);
    }
    ctx.view([0, 4.6, 21], [0, 3.2, 0], { min: 6, max: 50 });
    ui.title(P, 'Hóa trị và công thức hóa học', 'KHTN 7 · Hóa trị và công thức hóa học');
    ui.p(P, '<b>Hóa trị</b> là con số biểu thị khả năng liên kết của nguyên tử nguyên tố này với nguyên tử nguyên tố khác. Trong mô hình, mỗi đơn vị hóa trị là một que nối.');
    ui.eq(P, 'AₓBᵧ :  x · a = y · b');
    ui.note(P, 'Mô hình "tay liên kết" chỉ để hình dung quy tắc hóa trị, không phải hình dạng thật của phân tử. Với hợp chất ion (CaCl₂, Al₂O₃, Fe₂O₃) vẫn áp dụng quy tắc này để lập công thức.');
    Lab.details(P, ANS, 'H₂O · CO₂ · Al₂O₃ · NH₃ · CaCl₂ · Fe₂O₃.<br>Phần trăm khối lượng: H₂O: H ≈ 11,1%, O ≈ 88,9%. CO₂: C ≈ 27,3%. Al₂O₃: Al ≈ 52,9%. NH₃: N ≈ 82,4%. CaCl₂: Ca ≈ 36,0%. Fe₂O₃: Fe = 70%.');
    paint();
    return { hudOnly: true, update() {} };
  },
});

/* Lắp mô hình phân tử (đã có ở Hóa 10): dùng lại cho mạch liên kết cộng hóa trị lớp 7 */
(() => { const s = Lab.sims.find(x => x.id === 'lap-phan-tu'); if (s) Lab.register(Object.assign({}, s, { id: 'lap-phan-tu-7', subject: 'khtn', group: 'KHTN 7 · Giới thiệu về liên kết hóa học', title: 'Lắp mô hình phân tử' })); })();
})();
