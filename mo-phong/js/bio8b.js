/* KHTN 8 – Sinh học (2): hệ vận động, tiêu hóa, bài tiết, cung phản xạ, điều hòa đường huyết, giới hạn sinh thái, quần thể */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, h = Lab.h, lead = Lab.lead, hS = Lab.hSlider, M = Lab.mat.matte;
const ANS = '▸ Đáp án cho giáo viên (bấm để mở)', fm = (x, n = 1) => x.toFixed(n).replace('.', ','), tc = new T.Color(), UP = V(0, 1, 0);
const seg = (r, mat, n = 14) => { const m = new T.Mesh(new T.CylinderGeometry(r, r, 1, n), mat); m.put = (a, b) => { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, 0.5); m.scale.y = L; m.quaternion.setFromUnitVectors(UP, d.normalize()); return m; }; return m; };
const tm = (col, op) => new T.MeshStandardMaterial({ color: col, roughness: 0.5, transparent: true, opacity: op, depthWrite: false });
const chart = (H = 150) => { const cv = h('canvas', { width: 640, height: H, style: `display:block;width:100%;max-width:640px;height:${H}px;margin-top:6px;border-radius:8px;background:#f4f6fb` }); return { cv, g: cv.getContext('2d'), W: 640, H }; };

/* ---------- Hệ vận động: cơ và xương cánh tay ---------- */
Lab.register({
  id: 'co-xuong-canh-tay', subject: 'khtn', group: 'KHTN 8 · Hệ vận động', icon: '💪', title: 'Cơ, xương và khớp', desc: 'Cơ nhị đầu và cơ tam đầu phối hợp gập, duỗi cẳng tay; xương như một đòn bẩy',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tg: 0, m: 2, show: false }, A = { k: 0 };
    const bone = M(0xf1ede2, 0.6), mus = new T.MeshStandardMaterial({ color: 0xc8443a, roughness: 0.55 }), Sh = V(0, 7.4, 0), E = V(0, 3.4, 0);
    root.add(seg(0.26, bone).put(Sh, E)); const jt = [Sh, E].map(p => { const m = new T.Mesh(new T.SphereGeometry(0.4, 20, 14), bone); m.position.copy(p); root.add(m); return m; });
    const fore = seg(0.22, bone), bi = new T.Mesh(new T.SphereGeometry(1, 24, 16), mus), tri = new T.Mesh(new T.SphereGeometry(1, 24, 16), mus), bt = seg(0.06, M(0xf7f2ea, 0.5), 6), tt = seg(0.06, M(0xf7f2ea, 0.5), 6); root.add(fore, bi, tri, bt, tt);
    const db = new T.Group(); db.add(Lab.cyl(0.12, 1.8, Lab.mat.metal(0x8f98a8, 0.3), 0, 0, 0, 10)); db.children[0].rotation.x = Math.PI / 2; const wts = [-0.9, 0.9].map(z => { const m = new T.Mesh(new T.SphereGeometry(0.45, 18, 12), M(0x2b3350, 0.5)); m.position.z = z; db.add(m); return m; }); root.add(db);
    const lbB = ctx.label('Cơ nhị đầu', V(2.2, 6, 0)), lbT = ctx.label('Cơ tam đầu', V(-2.4, 5.4, 0)), lbE = ctx.label('Khớp khuỷu (điểm tựa)', V(-2.6, 3, 0)), lbR = ctx.label('', V(0, 8.8, 0), 'red'); lbR.pri = 4;
    const musc = (m, a, b, th0, L0) => { const d = b.clone().sub(a), L = d.length(), th = th0 * Math.sqrt(L0 / L); m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(th, L / 2, th * 0.85); m.quaternion.setFromUnitVectors(UP, d.normalize()); };
    function paint() {
      lead(hud, paint, S, [], 'Cánh tay cầm quả tạ',
        'Sờ vào bắp tay mình khi gập và duỗi cẳng tay. <b>Dự đoán: khi gập tay, cơ nào co lại (ngắn và phồng lên), cơ nào dãn ra? Cơ có "đẩy" được xương không?</b>',
        `Gập tay: <b>cơ nhị đầu co</b>, cơ tam đầu dãn. Duỗi tay: <b>cơ tam đầu co</b>, cơ nhị đầu dãn. Cơ chỉ <b>kéo</b> chứ không đẩy được xương nên các cơ hoạt động theo <b>cặp đối kháng</b>. Xương cẳng tay làm việc như một <b>đòn bẩy</b> có điểm tựa là khớp khuỷu: giữ quả tạ ${S.m} kg (nặng ${S.m * 10} N) nằm ngang, cơ nhị đầu phải kéo lực khoảng <b>${S.m * 80} N</b>.`,
        [['💪 Gập tay', () => S.tg = 1, 'pri'], ['✋ Duỗi tay', () => S.tg = 0]], hS('Khối lượng quả tạ', 1, 5, 1, S.m, v => S.m = v, v => v + ' kg'));
    }
    ctx.view([2, 5.5, 17], [1, 4.4, 0], { min: 5, max: 45 });
    ui.title(P, 'Cơ, xương và khớp', 'KHTN 8 · Hệ vận động');
    ui.p(P, 'Mô hình cánh tay gồm xương cánh tay, xương cẳng tay, khớp khuỷu và hai cơ đối kháng. Bấm <b>Gập tay</b>, <b>Duỗi tay</b> và quan sát hình dạng từng cơ.');
    ui.note(P, 'Lực cơ tính với tay đòn của cơ khoảng 4 cm và tay đòn của quả tạ khoảng 32 cm, cẳng tay nằm ngang; bỏ qua trọng lượng cẳng tay.');
    Lab.details(P, ANS, '<b>Vì sao lực cơ lớn gấp 8 lần trọng lượng vật?</b> Cơ bám rất gần khớp nên tay đòn ngắn; đổi lại bàn tay di chuyển được quãng đường dài và nhanh.<br><b>Thành phần hệ vận động:</b> xương, khớp (bất động, bán động, động), cơ và gân.<br><b>Liên hệ:</b> tập luyện vừa sức làm cơ to khỏe; ngồi sai tư thế gây cong vẹo cột sống; thiếu calcium và vitamin D gây còi xương, loãng xương.');
    paint();
    return { hudOnly: true, update(dt) {
      A.k += clamp(S.tg - A.k, -dt * 0.8, dt * 0.8); const k = smooth(A.k), a = lerp(0.35, 2.25, k), d = V(Math.sin(a), -Math.cos(a), 0), H = E.clone().addScaledVector(d, 3.6);
      fore.put(E, H); const Ib = E.clone().addScaledVector(d, 0.75), It = E.clone().addScaledVector(d, -0.5), b0 = V(0.4, 7.0, 0), t0 = V(-0.4, 7.0, 0), b1 = b0.clone().lerp(Ib, 0.82), t1 = t0.clone().lerp(It, 0.85);
      musc(bi, b0, b1, 0.5, 3.0); musc(tri, t0, t1, 0.42, 3.3); bt.put(b1, Ib); tt.put(t1, It);
      db.position.copy(H); wts.forEach(w => w.scale.setScalar(0.7 + S.m * 0.12));
      lbR.el.textContent = Math.abs(S.tg - A.k) < 0.02 ? (A.k > 0.5 ? 'Tay đang gập: cơ nhị đầu co' : 'Tay đang duỗi: cơ tam đầu co') : S.tg ? 'Cơ nhị đầu co – cơ tam đầu dãn' : 'Cơ tam đầu co – cơ nhị đầu dãn';
    } };
  },
});

/* ---------- Tiêu hóa: đường đi của thức ăn ---------- */
Lab.register({
  id: 'duong-di-thuc-an', subject: 'khtn', group: 'KHTN 8 · Dinh dưỡng và tiêu hóa', icon: '🍚', title: 'Đường đi của thức ăn', desc: 'Miệng, thực quản, dạ dày, ruột non, ruột già: biến đổi và hấp thụ',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { st: 0, show: false }, A = { f: 0 };
    const PT = [[-0.6, 9.2], [-0.2, 8.5], [0, 7.6], [0.1, 6.6], [0.9, 5.9], [1.0, 5.3], [0.2, 4.9], [-1.0, 4.0], [1.0, 3.7], [-1.0, 3.4], [1.0, 3.1], [-1.0, 2.8], [0.6, 2.5], [-1.5, 2.0], [-1.9, 2.6], [-1.9, 4.5], [0, 4.6], [1.9, 4.5], [1.9, 2.2], [0.3, 1.4], [0, 0.6]].map((p, k) => V(p[0], p[1], k >= 14 ? -0.5 : 0));
    const cur = new T.CatmullRomCurve3(PT), ST = [
      ['Miệng', 0.01, 'Răng cắn, nghiền nhỏ thức ăn; nước bọt làm ướt và enzyme <b>amylase</b> biến một phần tinh bột chín thành đường.'],
      ['Thực quản', 0.125, 'Không tiêu hóa gì thêm; thành thực quản co bóp đẩy viên thức ăn xuống dạ dày.'],
      ['Dạ dày', 0.24, 'Thành dạ dày co bóp, nhào trộn thức ăn với dịch vị; enzyme <b>pepsin</b> cắt một phần protein thành các đoạn ngắn.'],
      ['Ruột non', 0.48, 'Dịch tụy, dịch mật, dịch ruột biến đổi <b>hoàn toàn</b> thức ăn thành chất đơn giản (đường đơn, amino acid, acid béo và glycerol) rồi <b>hấp thụ vào máu</b>.'],
      ['Ruột già', 0.83, 'Hấp thụ lại <b>nước</b> và một số chất khoáng; phần còn lại tạo thành phân và được thải ra ngoài.'],
    ];
    root.add(Lab.tube(PT.slice(1, 5), 0.2, M(0xf0a8a0, 0.6), 24), Lab.tube(PT.slice(6, 14), 0.25, M(0xf2b79a, 0.6), 80), Lab.tube(PT.slice(13, 21), 0.4, M(0xd99a7a, 0.6), 70));
    const sto = new T.Mesh(new T.SphereGeometry(1, 28, 20), tm(0xf08a8a, 0.75)); sto.position.set(0.95, 5.55, 0); sto.scale.set(1.05, 0.9, 0.7); const liv = new T.Mesh(new T.SphereGeometry(1, 24, 16), M(0x8a4a3a, 0.6)); liv.position.set(-1.3, 5.9, -0.4); liv.scale.set(1.2, 0.6, 0.6); const mo = new T.Mesh(new T.SphereGeometry(0.5, 20, 14), tm(0xf0a8a0, 0.7)); mo.position.set(-0.7, 9.2, 0); root.add(sto, liv, mo);
    const bol = new T.Mesh(new T.SphereGeometry(0.3, 18, 12), new T.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.6 })); root.add(bol);
    const nut = Array.from({ length: 16 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.1, 8, 6), new T.MeshBasicMaterial({ color: 0x3fb85a, transparent: true })); m.ph = k / 16; m.sd = k % 2 ? 1 : -1; m.y0 = 2.6 + (k % 6) * 0.28; root.add(m); return m; });
    const wat = Array.from({ length: 10 }, (_, k) => { const m = new T.Mesh(new T.SphereGeometry(0.09, 8, 6), new T.MeshBasicMaterial({ color: 0x4aa3ff, transparent: true })); m.ph = k / 10; m.sd = k % 2 ? 1 : -1; m.y0 = 2.4 + (k % 5) * 0.45; root.add(m); return m; });
    const lb = ctx.label('', V(3.4, 5, 0), 'red'), lbL = ctx.label('Gan', V(-3, 6.4, 0)); lb.pri = 4;
    function paint() {
      const s = ST[S.st];
      lead(hud, paint, S, ST.map((x, k) => [(k + 1) + '. ' + x[0], () => S.st = k, k === S.st ? 'on' : '']), s[0],
        s[2] + ' <b>Dự đoán: chất dinh dưỡng đi vào máu chủ yếu ở đoạn nào của ống tiêu hóa?</b>',
        'Thức ăn được biến đổi <b>cơ học</b> (cắn, nghiền, co bóp) và <b>hóa học</b> (nhờ enzyme) dọc theo ống tiêu hóa. <b>Ruột non</b> là nơi tiêu hóa hoàn toàn và hấp thụ chất dinh dưỡng chủ yếu: ruột dài, niêm mạc có rất nhiều nếp gấp và lông ruột nên diện tích hấp thụ rất lớn.',
        [S.st < 4 && ['▶ Đi tiếp', () => S.st++, 'pri'], ['↺ Ăn miếng mới', () => { S.st = 0; A.f = 0; }]]);
    }
    ctx.view([0, 5, 17], [0.6, 4.2, 0], { min: 5, max: 45 });
    ui.title(P, 'Đường đi của thức ăn', 'KHTN 8 · Dinh dưỡng và tiêu hóa');
    ui.p(P, 'Theo một miếng cơm có thịt đi qua ống tiêu hóa. Chấm <b>xanh lá</b>: chất dinh dưỡng đi vào máu. Chấm <b>xanh dương</b>: nước được hấp thụ lại.');
    ui.note(P, 'Ống tiêu hóa được vẽ gọn lại; ruột non thật dài khoảng 6–7 m.');
    Lab.details(P, ANS, '<b>Tuyến tiêu hóa:</b> tuyến nước bọt, tuyến vị, gan (tiết mật), tụy, tuyến ruột.<br><b>Tinh bột</b> → đường đơn (bắt đầu ở miệng, xong ở ruột non). <b>Protein</b> → amino acid (bắt đầu ở dạ dày). <b>Lipid</b> → acid béo + glycerol (ở ruột non, nhờ mật và enzyme lipase).<br><b>Liên hệ:</b> ăn chậm nhai kĩ, ăn đúng giờ, ăn chín uống sôi; phòng sâu răng, viêm loét dạ dày.');
    paint();
    return { hudOnly: true, update(dt, time) {
      const tg = ST[S.st][1]; A.f += clamp(tg - A.f, -dt * 0.5, dt * 0.09); const at = Math.abs(tg - A.f) < 0.004, p = cur.getPoint(clamp(A.f + (at && S.st === 3 ? 0.05 * Math.sin(time * 1.2) : 0), 0, 1));
      bol.position.copy(p); bol.position.z += 0.05; bol.material.color.set(0xd9a441).lerp(tc.set(0x6b4a2a), clamp(A.f * 1.2)); bol.scale.setScalar(lerp(1, 0.6, clamp((A.f - 0.4) * 3)) * (S.st === 2 && at ? 1 + 0.12 * Math.sin(time * 6) : 1));
      sto.scale.set(1.05 * (S.st === 2 ? 1 + 0.04 * Math.sin(time * 6) : 1), 0.9, 0.7);
      nut.forEach(m => { m.visible = S.st === 3 && at; const f = (time * 0.35 + m.ph) % 1; m.position.set(m.sd * (1.2 + f * 1.8), m.y0, 0.3); m.material.opacity = 1 - f; });
      wat.forEach(m => { m.visible = S.st === 4 && at; const f = (time * 0.35 + m.ph) % 1; m.position.set(m.sd * (2.3 + f * 1.3), m.y0, -0.2); m.material.opacity = 1 - f; });
      lb.el.textContent = at ? ST[S.st][0] : 'Thức ăn đang di chuyển…'; lb.anchor = V(p.x + 2.6, p.y + 0.5, 0);
    } };
  },
});

/* ---------- Bài tiết: lọc máu ở thận ---------- */
Lab.register({
  id: 'loc-mau-o-than', subject: 'khtn', group: 'KHTN 8 · Hệ bài tiết', icon: '💧', title: 'Lọc máu ở thận', desc: 'Một đơn vị chức năng của thận: lọc ở cầu thận, hấp thụ lại ở ống thận, tạo nước tiểu',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { run: true, show: false }, A = { t: 0 };
    const v3 = a => a.map(p => V(p[0], p[1], 0)), G0 = [-4, 6];
    const art = [[-9, 7.4], [-6.5, 6.9], G0], bld = [G0, [-2.4, 7.3], [0, 6.4], [2, 5], [3.6, 3.9], [8, 4.4]], tub = [G0, [-3.1, 4.6], [-1, 4.4], [0.6, 3.2], [2.2, 2.0], [3.8, 1.6], [4.8, 0.2]];
    const cA = new T.CatmullRomCurve3(v3(art.concat(bld.slice(1)))), cU = new T.CatmullRomCurve3(v3(art.concat(tub.slice(1)))), cG = new T.CatmullRomCurve3(v3(art.concat([[-3.1, 4.6], [-1, 4.4], [-0.2, 5.4]], bld.slice(2)))), cW = new T.CatmullRomCurve3(v3(art.concat([[-3.1, 4.6], [-1, 4.4], [0.6, 3.2], [1.6, 4.0]], bld.slice(3))));
    root.add(Lab.tube(v3(art.concat(bld.slice(1))), 0.42, tm(0xe05a5a, 0.3), 80), Lab.tube(v3(tub), 0.4, tm(0xf2d060, 0.32), 70));
    const gl = new T.Mesh(new T.SphereGeometry(0.85, 24, 16), M(0xd0342c, 0.5)), cp = new T.Mesh(new T.SphereGeometry(1.3, 28, 20), tm(0xf2d060, 0.3)); gl.position.set(-4, 6, 0); cp.position.set(-4, 5.8, 0); root.add(gl, cp);
    const mk = (n, lab, col, size, c, sp) => Array.from({ length: n }, (_, k) => { const s = Lab.ionSprite(lab, col, size); s.c = c; s.ph = k / n + sp * 0.1; s.sp = 0.045; s.z = ((k * 0.618) % 1 - 0.5) * 0.4; root.add(s); return s; });
    const parts = [].concat(mk(5, 'HC', '#c8202f', 0.46, cA, 0), mk(4, 'Pr', '#8a4fc8', 0.36, cA, 1), mk(5, 'G', '#2f9a4a', 0.32, cG, 2), mk(5, 'U', '#b07a1a', 0.32, cU, 3), mk(7, 'H₂O', '#3f8fe0', 0.3, cW, 4), mk(2, 'H₂O', '#3f8fe0', 0.3, cU, 5));
    ctx.label('Cầu thận: lọc máu', V(-4, 8, 0)); ctx.label('Ống thận: hấp thụ lại', V(-1.6, 3, 0)); ctx.label('Nước tiểu', V(6.4, 0.6, 0), 'red'); ctx.label('Máu đã lọc', V(7.6, 5.6, 0), 'red'); ctx.label('Máu đến', V(-8.6, 8.4, 0));
    function paint() {
      lead(hud, paint, S, [], 'Một đơn vị chức năng của thận (nephron)',
        'HC: hồng cầu · Pr: protein · G: glucose · U: urea · H₂O: nước. <b>Dự đoán: hạt nào bị giữ lại trong máu ngay từ cầu thận? Glucose và nước lọt qua rồi có bị thải ra ngoài không?</b>',
        '<b>Lọc ở cầu thận:</b> nước và các chất hòa tan nhỏ (glucose, urea, muối khoáng) đi qua tạo nước tiểu đầu; hồng cầu và protein kích thước lớn ở lại trong máu. <b>Hấp thụ lại ở ống thận:</b> glucose và phần lớn nước trở về máu. Urea, chất thừa và một ít nước đi tiếp tạo thành <b>nước tiểu chính thức</b>.',
        [[S.run ? '⏸ Dừng' : '▶ Chạy', () => S.run = !S.run, 'pri']]);
    }
    ctx.view([0, 4.5, 20], [-0.4, 3.4, 0], { min: 6, max: 50 });
    ui.title(P, 'Lọc máu và tạo nước tiểu', 'KHTN 8 · Hệ bài tiết');
    ui.p(P, 'Ống màu đỏ là <b>mạch máu</b>, ống màu vàng là <b>ống thận</b>. Theo dõi từng loại hạt xem nó đi theo đường nào.');
    ui.note(P, 'Hình vẽ sơ đồ hóa: ống thận thật uốn khúc và được mao mạch quấn quanh. Mỗi quả thận có khoảng một triệu đơn vị chức năng.');
    Lab.details(P, ANS, 'Mỗi ngày hai quả thận lọc khoảng 170–180 lít nước tiểu đầu nhưng chỉ tạo khoảng 1,5 lít nước tiểu chính thức.<br><b>Nước tiểu có glucose</b> là dấu hiệu lượng đường trong máu quá cao (đái tháo đường). <b>Nước tiểu có protein hoặc hồng cầu</b> là dấu hiệu cầu thận bị tổn thương.<br><b>Liên hệ:</b> uống đủ nước, không nhịn tiểu, ăn nhạt để phòng sỏi thận, suy thận.');
    paint();
    return { hudOnly: true, update(dt) { if (S.run) A.t += dt; parts.forEach(s => { const p = s.c.getPoint((A.t * s.sp + s.ph) % 1); s.position.set(p.x, p.y + s.z, 0.3 + s.z); }); gl.scale.setScalar(1 + 0.04 * Math.sin(A.t * 6)); } };
  },
});

/* ---------- Thần kinh: cung phản xạ ---------- */
Lab.register({
  id: 'cung-phan-xa', subject: 'khtn', group: 'KHTN 8 · Hệ thần kinh và các giác quan', icon: '⚡', title: 'Cung phản xạ', desc: 'Tay chạm vật nóng rụt lại: đường đi của xung thần kinh qua năm thành phần',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { go: false, show: false }, A = { t: 0 };
    const skin = M(0xf0c8a8, 0.7), Sh = V(-1.2, 6.6, 0), E = V(0.6, 3.4, 0), up = seg(0.5, skin), fo = seg(0.42, skin), hand = new T.Mesh(new T.SphereGeometry(0.55, 20, 14), skin), mus = new T.Mesh(new T.SphereGeometry(1, 20, 14), M(0xc8443a, 0.55)); root.add(up.put(Sh, E), fo, hand, mus);
    root.add(Lab.cyl(0.9, 1.0, M(0x8f98a8, 0.5), 5.4, 0.5, 0, 28), Lab.cyl(1.2, 0.9, M(0x3a3f4a, 0.6), 5.4, 1.45, 0, 28)); const hot = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 0.1, 28), new T.MeshStandardMaterial({ color: 0xff5a2a, emissive: 0xff3a10, emissiveIntensity: 1.2 })); hot.position.set(5.4, 1.95, 0); root.add(hot);
    const cord = Lab.cyl(0.8, 6.4, M(0xe9e2d0, 0.7), -6, 4.6, 0, 28), gray = Lab.cyl(0.45, 6.44, M(0xb9b0a0, 0.7), -6, 4.6, 0, 20); root.add(cord, gray);
    const sPts = [V(4.4, 2.6, 0.5), V(2.4, 3.2, 0.5), V(0.4, 4.2, 0.5), V(-1.4, 6.6, 0.5), V(-3.6, 7.0, 0.5), V(-5.6, 5.6, 0.5)], mPts = [V(-5.6, 4.6, 0.5), V(-3.6, 5.6, 0.5), V(-1.6, 5.9, 0.5), V(-0.4, 5.2, 0.5)];
    const sT = Lab.tube(sPts, 0.07, M(0xe0b020, 0.5), 60), mT = Lab.tube(mPts, 0.07, M(0x2f7de0, 0.5), 40); root.add(sT, mT);
    const pulse = new T.Mesh(new T.SphereGeometry(0.24, 16, 12), new T.MeshBasicMaterial({ color: 0xfff27a })); root.add(pulse);
    const L = [ctx.label('1. Cơ quan thụ cảm (da tay)', V(4.2, 4, 0)), ctx.label('2. Nơron hướng tâm', V(-2.6, 8, 0)), ctx.label('3. Trung ương thần kinh (tủy sống)', V(-6, 8.4, 0)), ctx.label('4. Nơron li tâm', V(-3, 4.6, 0)), ctx.label('5. Cơ quan phản ứng (cơ tay)', V(1.4, 6.6, 0))], lbR = ctx.label('', V(0, 0.4, 2), 'red'); lbR.pri = 4;
    function paint() {
      lead(hud, paint, S, [], 'Tay chạm phải vật nóng',
        'Dây vàng dẫn tín hiệu từ da về tủy sống, dây xanh dẫn tín hiệu từ tủy sống tới cơ. <b>Dự đoán: tín hiệu có cần lên tới não rồi tay mới rụt lại không? Xung thần kinh đi qua những bộ phận nào, theo thứ tự nào?</b>',
        'Rụt tay là một <b>phản xạ</b>: phản ứng của cơ thể trả lời kích thích, thông qua hệ thần kinh. <b>Cung phản xạ</b> gồm 5 thành phần: cơ quan thụ cảm → nơron hướng tâm → trung ương thần kinh → nơron li tâm → cơ quan phản ứng. Ở đây trung ương là <b>tủy sống</b> nên tay rụt lại rất nhanh, trước cả khi não kịp nhận ra cảm giác bỏng.',
        [[S.go ? '↺ Làm lại' : '🔥 Chạm tay vào vật nóng', () => { S.go = !S.go; A.t = 0; }, 'pri']]);
    }
    ctx.view([0, 5, 20], [-0.4, 3.6, 0], { min: 6, max: 50 });
    ui.title(P, 'Cung phản xạ', 'KHTN 8 · Hệ thần kinh và các giác quan');
    ui.p(P, 'Quả cầu sáng là <b>xung thần kinh</b>. Theo dõi nó đi từ da tay về tủy sống rồi quay ra cơ.');
    ui.note(P, 'Xung thần kinh thật truyền nhanh tới hàng chục mét mỗi giây; ở đây đã làm chậm lại để dễ theo dõi.');
    Lab.details(P, ANS, '<b>Phản xạ không điều kiện:</b> bẩm sinh (rụt tay khi bỏng, tiết nước bọt khi ăn). <b>Phản xạ có điều kiện:</b> hình thành qua học tập, rèn luyện (dừng xe khi thấy đèn đỏ).<br>Hệ thần kinh gồm bộ phận trung ương (não, tủy sống) và bộ phận ngoại biên (dây thần kinh, hạch thần kinh).<br><b>Liên hệ:</b> ngủ đủ, không dùng chất kích thích, đội mũ bảo hiểm để bảo vệ não.');
    paint();
    return { hudOnly: true, update(dt, time) {
      if (S.go) A.t += dt; const t = A.t, reach = smooth(clamp(t / 0.8)), back = smooth(clamp((t - 4.1) / 0.5)), a = lerp(lerp(1.75, 1.33, reach), 2.5, back);
      const H = E.clone().add(V(Math.sin(a) * 3.9, -Math.cos(a) * 3.9, 0));
      fo.put(E, H); hand.position.copy(H); const b0 = V(-0.7, 6.0, 0.2), b1 = E.clone().lerp(H, 0.2).add(V(0, 0.2, 0.2)), dd = b1.clone().sub(b0), Lm = dd.length(); mus.position.copy(b0).addScaledVector(dd, 0.5); mus.scale.set(0.5 * Math.sqrt(3 / Lm), Lm / 2, 0.45); mus.quaternion.setFromUnitVectors(UP, dd.normalize());
      const fs = clamp((t - 0.9) / 1.6), fmo = clamp((t - 2.8) / 1.2); pulse.visible = S.go && t > 0.9 && t < 4.1;
      if (t < 2.5) pulse.position.copy(sT.curve.getPoint(fs)); else if (t < 2.8) pulse.position.set(-5.6, lerp(5.6, 4.6, (t - 2.5) / 0.3), 0.5); else pulse.position.copy(mT.curve.getPoint(fmo));
      hot.material.emissiveIntensity = 1.1 + 0.3 * Math.sin(time * 5);
      lbR.on = S.go; lbR.el.textContent = t < 0.9 ? 'Tay chạm vào vật nóng' : t < 2.5 ? 'Xung thần kinh theo nơron hướng tâm về tủy sống' : t < 2.8 ? 'Tủy sống xử lí và phát lệnh' : t < 4.1 ? 'Xung thần kinh theo nơron li tâm tới cơ' : 'Cơ co: tay rụt lại';
      L.forEach(l => l.on = true);
    } };
  },
});

/* ---------- Nội tiết: điều hòa đường huyết ---------- */
Lab.register({
  id: 'dieu-hoa-duong-huyet', subject: 'khtn', group: 'KHTN 8 · Hệ nội tiết', icon: '🩸', title: 'Điều hòa đường huyết', desc: 'Insulin và glucagon của tuyến tụy giữ lượng đường trong máu ổn định',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { run: true, sick: false, show: false }, A = { G: 5, I: 0, L: 0, C: 0, E: 0, hr: 0, acc: 0, hist: [], note: '' }, ch = chart(150);
    root.add(Lab.tube([V(-9, 3, 0), V(-3, 3.3, 0), V(3, 3.3, 0), V(9, 3, 0)], 0.9, tm(0xe05a5a, 0.28), 40));
    const pan = new T.Mesh(new T.SphereGeometry(1, 24, 16), M(0xe8c45a, 0.6)); pan.position.set(-3.4, 5.8, 0); pan.scale.set(2.2, 0.7, 0.8); const liv = new T.Mesh(new T.SphereGeometry(1, 24, 16), M(0x8a4a3a, 0.6)); liv.position.set(3.6, 0.4, 0); liv.scale.set(2.6, 1.0, 1.0); root.add(pan, liv);
    const glu = Array.from({ length: 36 }, (_, k) => { const s = Lab.ionSprite('G', '#2f9a4a', 0.34); s.ph = (k * 0.618) % 1; s.dy = ((k * 0.377) % 1 - 0.5) * 1.2; s.s = 0; root.add(s); return s; });
    const ins = Array.from({ length: 10 }, (_, k) => { const s = Lab.ionSprite('In', '#2f7de0', 0.32); s.ph = k / 10; root.add(s); return s; }), gcg = Array.from({ length: 8 }, (_, k) => { const s = Lab.ionSprite('Gl', '#e07a2a', 0.32); s.ph = k / 8; root.add(s); return s; });
    ctx.label('Tuyến tụy', V(-6.4, 6.2, 0)); ctx.label('Gan', V(7, 0.6, 0)); ctx.label('Mạch máu', V(-8.4, 4.6, 0)); const lbR = ctx.label('', V(2.5, 6.4, 0), 'red'); lbR.pri = 4;
    function reset() { Object.assign(A, { G: 5, I: 0, L: 0, C: 0, E: 0, hr: 0, hist: [], note: '' }); }
    function paint() {
      lead(hud, paint, S, [], S.sick ? 'Người có tuyến tụy tiết rất ít insulin' : 'Người khỏe mạnh',
        'G: glucose trong máu · In: insulin · Gl: glucagon. <b>Dự đoán: sau bữa ăn, đường huyết thay đổi thế nào và nhờ đâu trở về mức cũ? Nếu tụy không tiết đủ insulin thì sao?</b>',
        'Đường huyết tăng → tuyến tụy tiết <b>insulin</b> → gan và cơ nhận glucose, chuyển thành glycogen dự trữ → đường huyết <b>giảm</b>. Đường huyết giảm (khi đói, vận động) → tụy tiết <b>glucagon</b> → gan phân giải glycogen thành glucose → đường huyết <b>tăng</b>. Thiếu insulin, đường huyết cao kéo dài: bệnh <b>đái tháo đường</b>.',
        [['🍚 Ăn một bữa cơm', () => { A.C += 6; A.note = 'Vừa ăn cơm'; }, 'pri'], ['🏃 Vận động mạnh', () => { A.E += 2; A.note = 'Vừa vận động'; }], [S.sick ? '🙂 Tụy bình thường' : '🩺 Tụy thiếu insulin', () => { S.sick = !S.sick; reset(); }], ['↺ Làm lại', reset]], ch.cv);
    }
    function draw() {
      const { g, W, H } = ch, y = v => H - 8 - clamp(v / 14) * (H - 16); g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(63,184,90,.16)'; g.fillRect(0, y(6.4), W - 170, y(3.9) - y(6.4));
      [['G', '#2f9a4a', 'Đường huyết', 1, ' mmol/L'], ['I', '#2f7de0', 'Insulin', 3, ''], ['L', '#e07a2a', 'Glucagon', 3, '']].forEach((s, j) => { g.strokeStyle = s[1]; g.lineWidth = j ? 2 : 3.5; g.beginPath(); A.hist.forEach((p, k) => { const x = k / 159 * (W - 170); k ? g.lineTo(x, y(p[s[0]] * s[3])) : g.moveTo(x, y(p[s[0]] * s[3])); }); g.stroke(); g.fillStyle = s[1]; g.font = 'bold 15px system-ui,sans-serif'; g.fillText(s[2] + (j ? '' : ': ' + fm(A.G) + s[4]), W - 162, 26 + j * 24); });
      g.fillStyle = '#5a6478'; g.font = '13px system-ui,sans-serif'; g.fillText('Vùng xanh: mức bình thường', W - 162, 104); g.fillText('Giờ thứ ' + fm(A.hr) + (A.note ? ' · ' + A.note : ''), W - 162, 126, 158);
    }
    ctx.view([0, 5, 25], [0, -1.6, 0], { min: 6, max: 60 });
    ui.title(P, 'Điều hòa đường huyết', 'KHTN 8 · Hệ nội tiết');
    ui.p(P, 'Tuyến tụy tiết hai hormone có tác dụng ngược nhau. Đồ thị trong khung phía dưới ghi lại đường huyết theo thời gian.');
    ui.note(P, 'Đường cong sinh ra từ một mô hình toán đơn giản để thấy xu hướng, không dùng để chẩn đoán. Mức bình thường lúc đói khoảng 3,9–6,4 mmol/L.');
    Lab.details(P, ANS, '<b>Người khỏe:</b> sau ăn đường huyết lên khoảng 7–8 mmol/L rồi về mức cũ sau khoảng 2 giờ. <b>Thiếu insulin:</b> lên trên 10 mmol/L và giảm rất chậm, một phần glucose bị thải theo nước tiểu.<br><b>Tuyến nội tiết khác:</b> tuyến yên, tuyến giáp (thyroxine; thiếu iodine gây bướu cổ), tuyến trên thận (adrenaline), tuyến sinh dục.<br>Hormone theo máu tới cơ quan đích, lượng rất nhỏ nhưng tác dụng lớn.');
    paint();
    return { hudOnly: true, update(dt, time) {
      if (S.run) { const ds = Math.min(dt, 0.05) * 0.33;
        for (let k = 0; k < 4; k++) { const d = ds / 4, it = (S.sick ? 0.08 : 1) * Math.max(A.G - 5, 0), lt = Math.max(5 - A.G, 0) * 1.4; A.I += (it - A.I) * clamp(d / 0.25); A.L += (lt - A.L) * clamp(d / 0.25);
          A.G += d * (A.C * 1.5 - 1.5 * A.I - A.E * 1.2 + 1.6 * A.L - 0.25 * Math.max(A.G - 10, 0)); A.C -= A.C * 1.5 * d; A.E -= A.E * 1.2 * d; A.G = Math.max(A.G, 2); }
        A.hr += ds; A.acc += ds; if (A.acc > 0.05) { A.acc = 0; A.hist.push({ G: A.G, I: A.I, L: A.L }); if (A.hist.length > 160) A.hist.shift(); } }
      draw(); const n = A.G * 2.6;
      glu.forEach((s, k) => { s.s += clamp((k < n ? 1 : 0) - s.s, -dt * 2, dt * 2); s.visible = s.s > 0.03; const f = (time * 0.06 + s.ph) % 1; s.position.set(lerp(-8.6, 8.6, f), 3.2 + s.dy * 0.55, 0.3); s.scale.setScalar(0.34 * s.s); });
      ins.forEach((s, k) => { s.visible = k < A.I * 4; const f = (time * 0.4 + s.ph) % 1; s.position.set(-3.4 + f * 2.2, lerp(5.2, 3.6, f), 0.4); });
      gcg.forEach((s, k) => { s.visible = k < A.L * 5; const f = (time * 0.4 + s.ph) % 1; s.position.set(lerp(-2.6, 3.2, f), lerp(5.2, 1.4, f), 0.5); });
      lbR.on = A.I > 0.3 || A.L > 0.2; lbR.el.textContent = A.I > 0.3 ? 'Tụy tiết insulin → gan nhận glucose' : 'Tụy tiết glucagon → gan nhả glucose';
    } };
  },
});

/* ---------- Giới hạn sinh thái ---------- */
Lab.register({
  id: 'gioi-han-sinh-thai', subject: 'khtn', group: 'KHTN 8 · Môi trường và nhân tố sinh thái', icon: '🐟', title: 'Giới hạn sinh thái', desc: 'Cá rô phi và nhiệt độ nước: khoảng thuận lợi, điểm gây chết',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { T: 30, show: false }, A = { T: 30, dead: false }, ch = chart(130), LO = 5.6, HI = 42;
    const act = t => t <= LO || t >= HI ? 0 : t < 30 ? Math.pow((t - LO) / (30 - LO), 1.6) : Math.pow((HI - t) / (HI - 30), 1.3);
    root.add(Lab.box(12, 5, 5, Lab.mat.glass(0.16), 0, 2.8, 0, 0.06), Lab.box(12.4, 0.3, 5.4, M(0x39456b, 0.8), 0, 0.15, 0, 0.04)); const wm = Lab.mat.liquid(0x4aa3df, 0.35), water = Lab.box(11.8, 4.4, 4.8, wm, 0, 2.5, 0, 0.04); root.add(water);
    const fm_ = M(0x8fa0a8, 0.5), fish = Array.from({ length: 8 }, (_, k) => { const g = new T.Group(), b = new T.Mesh(new T.SphereGeometry(0.4, 16, 12), fm_); b.scale.set(1.9, 1, 0.5); const t = new T.Mesh(new T.ConeGeometry(0.34, 0.6, 4), fm_); t.rotation.z = -Math.PI / 2; t.position.x = -0.95; t.scale.z = 0.3; g.add(b, t); g.ph = k * 1.9; g.y0 = 1 + (k % 4) * 0.9; g.z0 = ((k * 0.618) % 1 - 0.5) * 3; g.r = 3 + (k % 3) * 0.8; g.a = g.ph; root.add(g); return g; });
    const lbT = ctx.label('', V(-4.6, 6.2, 0), 'red'), lbS = ctx.label('', V(3, 6.2, 0), 'red'); lbT.pri = lbS.pri = 4;
    function paint() {
      lead(hud, paint, S, [], 'Bể cá rô phi, thay đổi nhiệt độ nước',
        'Kéo thanh trượt để đổi nhiệt độ nước và quan sát đàn cá. <b>Dự đoán: cá bơi khỏe nhất ở khoảng nhiệt độ nào? Lạnh quá hoặc nóng quá thì sao?</b>',
        'Cá rô phi ở Việt Nam chỉ sống được trong khoảng <b>5,6 °C đến 42 °C</b>: đó là <b>giới hạn sinh thái</b> về nhiệt độ. Trong <b>khoảng thuận lợi</b> (20–35 °C, tốt nhất khoảng 30 °C) cá sinh trưởng mạnh; càng gần hai điểm giới hạn cá càng yếu; vượt ra ngoài thì cá chết.',
        [['↺ Thả đàn cá mới', () => { A.dead = false; }, 'pri']], h('div', {}, hS('Nhiệt độ nước', 0, 46, 1, S.T, v => S.T = v, v => v + ' °C'), ch.cv));
    }
    function draw() {
      const { g, W, H } = ch, x = t => 30 + t / 46 * (W - 60), y = a => H - 22 - a * (H - 38); g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(63,184,90,.18)'; g.fillRect(x(20), 8, x(35) - x(20), H - 30);
      g.strokeStyle = '#2f7de0'; g.lineWidth = 3; g.beginPath(); for (let t = 0; t <= 46; t += 0.5) t ? g.lineTo(x(t), y(act(t))) : g.moveTo(x(t), y(0)); g.stroke();
      g.fillStyle = '#5a6478'; g.font = '13px system-ui,sans-serif'; [[LO, '5,6'], [20, '20'], [30, '30'], [35, '35'], [HI, '42']].forEach(m => g.fillText(m[1] + ' °C', x(m[0]) - 14, H - 5)); g.fillText('Khoảng thuận lợi', x(21), 22);
      g.fillStyle = '#c8202f'; g.beginPath(); g.arc(x(A.T), y(act(A.T)), 7, 0, 7); g.fill();
    }
    ctx.view([0, 6, 19], [0, 1.4, 0], { min: 6, max: 50 });
    ui.title(P, 'Giới hạn sinh thái', 'KHTN 8 · Môi trường và nhân tố sinh thái');
    ui.p(P, 'Nhiệt độ là một <b>nhân tố sinh thái vô sinh</b>. Đồ thị trong khung phía dưới cho biết mức độ sinh trưởng của cá theo nhiệt độ; chấm đỏ là trạng thái hiện tại.');
    ui.note(P, 'Số liệu 5,6 °C – 30 °C – 42 °C lấy theo ví dụ quen thuộc về cá rô phi ở Việt Nam; hình dạng đường cong là minh họa.');
    Lab.details(P, ANS, '<b>Giới hạn dưới</b> 5,6 °C, <b>giới hạn trên</b> 42 °C, <b>điểm cực thuận</b> 30 °C.<br>Mỗi loài có giới hạn sinh thái riêng với từng nhân tố (nhiệt độ, ánh sáng, độ ẩm, độ mặn…). Loài có giới hạn rộng thường phân bố rộng.<br><b>Vận dụng:</b> miền Bắc mùa đông rét đậm phải che chắn ao nuôi hoặc thu hoạch cá rô phi trước mùa rét.');
    paint();
    return { hudOnly: true, update(dt, time) {
      A.T += clamp(S.T - A.T, -dt * 8, dt * 8); const a = act(A.T); if (a <= 0) A.dead = true; draw();
      wm.color.set(0x4aa3df).lerp(tc.set(A.T < 20 ? 0xbfe6ff : 0xe08a6a), clamp(Math.abs(A.T - 25) / 30));
      fish.forEach((f, k) => { if (A.dead) { f.position.y += (4.5 - f.position.y) * clamp(dt); f.rotation.x += (Math.PI - f.rotation.x) * clamp(dt * 2); return; }
        f.rotation.x = 0; f.a += dt * (0.15 + 1.1 * a) * (k % 2 ? 1 : -1); f.position.set(f.r * Math.cos(f.a) * 1.5, f.y0 + 0.2 * Math.sin(time * 2 + f.ph), f.z0 * 0.6 + 0.5 * Math.sin(f.a)); f.rotation.y = -f.a - (k % 2 ? 1 : -1) * Math.PI / 2; });
      lbT.el.textContent = 'Nước: ' + fm(A.T) + ' °C'; lbS.el.textContent = A.dead ? 'Ngoài giới hạn chịu đựng: cá chết' : a > 0.75 ? 'Khoảng thuận lợi: cá bơi khỏe' : a > 0.3 ? 'Cá hoạt động kém dần' : 'Gần điểm giới hạn: cá rất yếu';
    } };
  },
});

/* ---------- Quần thể sinh vật ---------- */
Lab.register({
  id: 'quan-the-sinh-vat', subject: 'khtn', group: 'KHTN 8 · Quần thể sinh vật', icon: '🐠', title: 'Mật độ quần thể', desc: 'Đàn cá trong ao tăng trưởng và tự điều chỉnh theo nguồn sống',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { K: 80, run: true, show: false }, A = { N: 6, yr: 0, acc: 0, hist: [], note: '' }, ch = chart(140);
    root.add(Lab.cyl(9.6, 0.3, M(0x7fae5a, 0.95), 0, 0.15, 0, 64), Lab.cyl(8.2, 0.34, Lab.mat.liquid(0x3f8fd0, 0.85), 0, 0.17, 0, 64));
    const fm_ = M(0xf08a3a, 0.5), fish = Array.from({ length: 130 }, (_, k) => { const g = new T.Group(), b = new T.Mesh(new T.SphereGeometry(0.2, 10, 8), fm_); b.scale.set(1.9, 0.6, 0.8); const t = new T.Mesh(new T.ConeGeometry(0.16, 0.3, 4), fm_); t.rotation.z = -Math.PI / 2; t.position.x = -0.45; g.add(b, t); const a = k * 2.399, r = 7.2 * Math.sqrt((k + 0.5) / 130); g.cx = r * Math.cos(a); g.cz = r * Math.sin(a); g.ph = k * 1.3; g.sp = (0.5 + (k % 4) * 0.15) * (k % 2 ? 1 : -1); g.s = 0; root.add(g); return g; });
    function reset() { A.N = 6; A.yr = 0; A.hist = []; A.note = ''; }
    function paint() {
      lead(hud, paint, S, [['Thức ăn dồi dào', () => S.K = 120, S.K === 120 ? 'on' : ''], ['Thức ăn vừa đủ', () => S.K = 80, S.K === 80 ? 'on' : ''], ['Thức ăn khan hiếm', () => S.K = 35, S.K === 35 ? 'on' : '']], 'Thả 6 con cá vào một ao mới',
        'Ao có diện tích và lượng thức ăn nhất định. <b>Dự đoán: số cá có tăng mãi không? Khi đàn cá quá đông thì điều gì xảy ra?</b>',
        'Lúc đầu nguồn sống dồi dào, quần thể tăng nhanh. Khi <b>mật độ</b> tăng cao, các cá thể <b>cạnh tranh</b> thức ăn, nơi ở; sinh sản giảm, tử vong tăng nên số lượng chững lại quanh mức mà môi trường nuôi được. Quần thể <b>tự điều chỉnh</b> số lượng theo nguồn sống của môi trường.',
        [['🎣 Đánh bắt một nửa', () => { A.N *= 0.5; A.note = 'Vừa đánh bắt 50%'; }, 'pri'], [S.run ? '⏸ Dừng' : '▶ Chạy', () => S.run = !S.run], ['↺ Làm lại', reset]], ch.cv);
    }
    function draw() {
      const { g, W, H } = ch, y = v => H - 8 - clamp(v / 130) * (H - 16); g.clearRect(0, 0, W, H); g.strokeStyle = '#c8202f'; g.setLineDash([6, 5]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, y(S.K)); g.lineTo(W - 170, y(S.K)); g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#e07a2a'; g.lineWidth = 3.5; g.beginPath(); A.hist.forEach((p, k) => { const x = k / 159 * (W - 170); k ? g.lineTo(x, y(p)) : g.moveTo(x, y(p)); }); g.stroke();
      g.fillStyle = '#e07a2a'; g.font = 'bold 16px system-ui,sans-serif'; g.fillText('Số cá: ' + Math.round(A.N), W - 162, 28); g.fillStyle = '#c8202f'; g.font = '13px system-ui,sans-serif'; g.fillText('Nét đứt: mức ao nuôi được (' + S.K + ')', W - 162, 52, 158);
      g.fillStyle = '#5a6478'; g.fillText('Mật độ: ' + fm(A.N / 200, 2) + ' con/m²', W - 162, 76); g.fillText('Năm thứ ' + Math.floor(A.yr) + (A.note ? ' · ' + A.note : ''), W - 162, 100, 158);
    }
    ctx.view([0, 11, 21], [0, -3, 0], { min: 6, max: 60 });
    ui.title(P, 'Quần thể sinh vật', 'KHTN 8 · Quần thể sinh vật');
    ui.p(P, 'Quần thể cá chép trong một ao rộng 200 m². Chọn lượng thức ăn, theo dõi số lượng cá trên đồ thị ở khung phía dưới.');
    ui.note(P, 'Số liệu sinh ra từ mô hình tăng trưởng đơn giản, dùng để thấy xu hướng.');
    Lab.details(P, ANS, '<b>Đặc trưng cơ bản của quần thể:</b> kích thước, mật độ, tỉ lệ giới tính, nhóm tuổi, kiểu phân bố.<br><b>Đánh bắt một nửa:</b> quần thể hồi phục trở lại nếu còn đủ cá thể sinh sản; đánh bắt liên tục quá mức thì suy kiệt.<br><b>Vận dụng:</b> thả cá với mật độ hợp lí, đánh bắt cá lớn và giữ lại cá nhỏ, quy định mùa cấm đánh bắt.');
    paint();
    return { hudOnly: true, update(dt, time) {
      if (S.run) { const ds = Math.min(dt, 0.05) * 0.9; A.N = Math.max(A.N + ds * 0.9 * A.N * (1 - A.N / S.K), 1); A.yr += ds; A.acc += ds; if (A.acc > 0.12) { A.acc = 0; A.hist.push(A.N); if (A.hist.length > 160) A.hist.shift(); } }
      draw(); fish.forEach((f, k) => { f.s += clamp((k < A.N ? 1 : 0) - f.s, -dt * 2, dt * 2); f.visible = f.s > 0.03; f.scale.setScalar(f.s); const a = time * f.sp * (S.run ? 1 : 0) + f.ph; f.position.set(f.cx + 0.5 * Math.cos(a), 0.42, f.cz + 0.5 * Math.sin(a)); f.rotation.y = -a - Math.sign(f.sp) * Math.PI / 2; });
    } };
  },
});
})();
