/* KHTN 8 – Khái quát về cơ thể người: giáo viên chỉ vào bộ phận hoặc hệ cơ quan, học sinh đoán tên */
(function () {
'use strict';
const T = THREE, { V, clamp } = Lab.u, ui = Lab.ui, h = Lab.h;

const ORG = {
  xuong: { n: 'Bộ xương', fn: 'Nâng đỡ cơ thể, tạo hình dáng, bảo vệ các nội quan; cùng với cơ giúp cơ thể vận động.' },
  co: { n: 'Cơ (bắp cơ)', fn: 'Co và dãn làm xương cử động, giúp cơ thể vận động.' },
  tim: { n: 'Tim', fn: 'Co bóp như một cái bơm, đẩy máu đi khắp cơ thể.' },
  mach: { n: 'Mạch máu', fn: 'Dẫn máu từ tim đến các cơ quan (động mạch) và từ các cơ quan về tim (tĩnh mạch).' },
  mui: { n: 'Mũi (khoang mũi)', fn: 'Dẫn khí, làm ấm, làm ẩm và làm sạch không khí hít vào.' },
  khiquan: { n: 'Khí quản và phế quản', fn: 'Đường dẫn khí từ họng vào hai lá phổi.' },
  phoi: { n: 'Phổi', fn: 'Nơi trao đổi khí: nhận O₂ vào máu, thải CO₂ ra ngoài.' },
  mieng: { n: 'Miệng (khoang miệng)', fn: 'Nghiền nhỏ, đảo trộn thức ăn với nước bọt; bắt đầu tiêu hóa tinh bột.' },
  thucquan: { n: 'Thực quản', fn: 'Đưa thức ăn từ họng xuống dạ dày.' },
  daday: { n: 'Dạ dày', fn: 'Co bóp nhào trộn thức ăn với dịch vị, tiêu hóa một phần protein.' },
  gan: { n: 'Gan', fn: 'Tiết dịch mật giúp tiêu hóa lipid; khử độc, dự trữ chất dinh dưỡng.' },
  tuimat: { n: 'Túi mật', fn: 'Dự trữ dịch mật do gan tiết ra, đổ vào ruột non khi tiêu hóa thức ăn có nhiều lipid.' },
  ruotnon: { n: 'Ruột non', fn: 'Tiêu hóa hoàn toàn thức ăn và hấp thụ chất dinh dưỡng vào máu.' },
  ruotgia: { n: 'Ruột già', fn: 'Hấp thụ lại nước, tạo phân và thải phân ra ngoài.' },
  than: { n: 'Thận', fn: 'Lọc máu, tạo nước tiểu để thải chất độc, chất dư thừa.' },
  nieuquan: { n: 'Ống dẫn nước tiểu', fn: 'Dẫn nước tiểu từ thận xuống bóng đái.' },
  bongdai: { n: 'Bóng đái', fn: 'Chứa nước tiểu trước khi thải ra ngoài.' },
  nao: { n: 'Não', fn: 'Trung tâm điều khiển mọi hoạt động của cơ thể: suy nghĩ, trí nhớ, cảm giác, vận động.' },
  tuysong: { n: 'Tủy sống', fn: 'Nằm trong cột sống; điều khiển các phản xạ và dẫn truyền xung thần kinh giữa não với cơ thể.' },
  daytk: { n: 'Dây thần kinh', fn: 'Dẫn truyền xung thần kinh giữa não, tủy sống và các cơ quan.' },
  tuyenyen: { n: 'Tuyến yên', fn: 'Tiết hormone điều hòa sinh trưởng và hoạt động của nhiều tuyến nội tiết khác.' },
  tuyengiap: { n: 'Tuyến giáp', fn: 'Tiết hormone điều hòa trao đổi chất và sự lớn lên của cơ thể.' },
  thuongthan: { n: 'Tuyến trên thận', fn: 'Tiết hormone giúp cơ thể phản ứng với căng thẳng, điều hòa huyết áp, đường huyết.' },
  tinhhoan: { n: 'Tinh hoàn', fn: 'Sản sinh tinh trùng và tiết hormone sinh dục nam (testosterone).' },
  ongdantinh: { n: 'Ống dẫn tinh', fn: 'Dẫn tinh trùng từ tinh hoàn đến túi tinh.' },
  tuitinh: { n: 'Túi tinh', fn: 'Dự trữ tinh trùng và tiết dịch nuôi tinh trùng.' },
  tuyentienliet: { n: 'Tuyến tiền liệt', fn: 'Tiết dịch hòa với tinh trùng tạo thành tinh dịch.' },
  duongvat: { n: 'Dương vật', fn: 'Có ống đái (niệu đạo) là đường dẫn chung của tinh dịch và nước tiểu ra ngoài.' },
  buongtrung: { n: 'Buồng trứng', fn: 'Sản sinh trứng và tiết hormone sinh dục nữ (estrogen, progesterone).' },
  ongdantrung: { n: 'Ống dẫn trứng (vòi trứng)', fn: 'Đón trứng, là nơi diễn ra sự thụ tinh; đưa trứng hoặc hợp tử về tử cung.' },
  tucung: { n: 'Tử cung', fn: 'Nơi phôi làm tổ và phát triển thành thai; nơi hình thành kinh nguyệt.' },
  amdao: { n: 'Âm đạo', fn: 'Tiếp nhận tinh trùng; là đường ra của kinh nguyệt và của em bé khi sinh.' },
  tuy: { n: 'Tuyến tụy', fn: 'Tiết insulin và glucagon điều hòa đường huyết; đồng thời tiết dịch tụy tiêu hóa thức ăn.' },
};
const SYS = [
  { n: 'Hệ vận động', col: '#b9ae8f', o: ['xuong', 'co'], fn: 'Nâng đỡ, tạo hình dáng, bảo vệ nội quan và giúp cơ thể vận động, di chuyển.' },
  { n: 'Hệ tuần hoàn', col: '#d9303d', o: ['tim', 'mach'], fn: 'Vận chuyển chất dinh dưỡng, O₂, hormone đến các tế bào và mang chất thải, CO₂ đi.' },
  { n: 'Hệ hô hấp', col: '#3f8fe0', o: ['mui', 'khiquan', 'phoi'], fn: 'Giúp cơ thể lấy khí O₂ từ môi trường và thải khí CO₂ ra ngoài.' },
  { n: 'Hệ tiêu hóa', col: '#e08a3c', o: ['mieng', 'thucquan', 'daday', 'gan', 'tuimat', 'ruotnon', 'ruotgia'], fn: 'Biến đổi thức ăn thành chất dinh dưỡng cơ thể hấp thụ được và thải chất bã.' },
  { n: 'Hệ bài tiết', col: '#9b5fd0', o: ['than', 'nieuquan', 'bongdai'], fn: 'Lọc máu, thải chất độc và chất dư thừa ra khỏi cơ thể qua nước tiểu.' },
  { n: 'Hệ thần kinh', col: '#d6a81e', o: ['nao', 'tuysong', 'daytk'], fn: 'Thu nhận, xử lí thông tin; điều khiển và điều hòa hoạt động của cả cơ thể.' },
  { n: 'Hệ nội tiết', col: '#2fa866', o: ['tuyenyen', 'tuyengiap', 'thuongthan', 'tuy'], fn: 'Tiết hormone vào máu để điều hòa các quá trình sinh lí của cơ thể.' },
  { n: 'Hệ sinh dục', col: '#d94f9a', o: ['tinhhoan', 'ongdantinh', 'tuitinh', 'tuyentienliet', 'duongvat', 'buongtrung', 'ongdantrung', 'tucung', 'amdao'], fn: 'Thực hiện chức năng sinh sản để duy trì nòi giống; tiết hormone sinh dục.' },
];
const SEX = { tinhhoan: 'm', ongdantinh: 'm', tuitinh: 'm', tuyentienliet: 'm', duongvat: 'm', buongtrung: 'f', ongdantrung: 'f', tucung: 'f', amdao: 'f' };   // bộ phận chỉ có ở nam / nữ
const SYSOF = {}; SYS.forEach((s, i) => s.o.forEach(k => SYSOF[k] = i));

Lab.register({
  id: 'he-co-quan', subject: 'khtn', group: 'KHTN 8 · Khái quát về cơ thể người', icon: '🧍', title: 'Các hệ cơ quan trong cơ thể', desc: 'Chỉ vào bộ phận hoặc hệ – học sinh đoán tên',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    let mode = 'organ', sel = null, shown = false, hover = null, tm = 0, sex = 'm'; const act = k => !SEX[k] || SEX[k] === sex;      // sel: { t: 'organ' | 'sys', id }
    root.add(new T.AmbientLight(0xffffff, 0.75)); const pl = new T.PointLight(0xffffff, 260); pl.position.set(6, 16, 18); root.add(pl);
    const parts = {}, base = {}, anchors = {}, pickable = [];
    const mat = c => new T.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.05, transparent: true });
    const add = (id, m, op = 1) => { m.userData.organ = id; (parts[id] = parts[id] || []).push(m); base[id] = op; root.add(m); pickable.push(m); return m; };
    const ell = (c, x, y, z, sx, sy, sz, rz = 0) => { const m = new T.Mesh(new T.SphereGeometry(1, 28, 20), mat(c)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.z = rz; return m; };
    const tube = (c, pts, r, n = 48) => new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V(p[0], p[1], p[2])), false, 'catmullrom', 0.5), n, r, 10), mat(c));
    const queue = []; let qTotal = 0;   // hình được dựng dần qua từng khung hình để không đứng máy khi mở
    const org = (id, name, op = 1, cb) => queue.push(() => { const m = add(id, Lab.organs.mesh(name, { transparent: true }), op); m.material.opacity = 0; if (cb) cb(m); });   // nội tạng vẽ kỹ, dùng chung (organs.js)
    const stick = (c, a, b, r) => { const A = V(...a), B = V(...b), m = new T.Mesh(new T.CapsuleGeometry(r, A.distanceTo(B), 4, 12), mat(c)); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize()); return m; };
    /* ---- da (hình dáng cơ thể, trong suốt) ---- */
    {   // da: trong suốt ở giữa, đậm dần về phía viền để thấy rõ dáng người
      for (const part of ['cothe', 'dau', 'bantay', 'banchan']) queue.push(() => {
      const m = Lab.organs.mesh(part, { vertexColors: false, color: 0xf6d2bc, transparent: true, opacity: part === 'dau' ? 0.2 : 0.1, roughness: 0.6, clearcoat: 0, depthWrite: false });
      m.material.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', 'float rimK = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.2); gl_FragColor.a = mix(gl_FragColor.a, 0.8, rimK * 0.85); #include <dithering_fragment>'.replace('; #inc', ';\n#inc')); };
      m.renderOrder = 10; root.add(m);
      });
    }
    /* ---- hệ vận động ---- */
    for (const n of ['so', 'cotsong', 'longnguc', 'xuonguc', 'daivai', 'xuongchau', 'xuongtay', 'xuongchan']) org('xuong', n, 0.3);   // bộ xương vẽ kỹ (organs.js)
    org('co', 'cotay', 0.6); org('co', 'cochan', 0.6);
    org('co', 'cothan', 0.6, m => { m.userData.base = 0; });   // cơ thân che nội tạng nên chỉ hiện khi chọn cơ / hệ vận động
    /* ---- hệ tuần hoàn ---- */
    org('tim', 'tim');
    org('mach', 'dongmach', 0.9); org('mach', 'tinhmach', 0.9);
    /* ---- hệ hô hấp ---- */
    org('mui', 'mui');
    org('khiquan', 'khiquan'); org('phoi', 'phoiP'); org('phoi', 'phoiT');
    /* ---- hệ tiêu hóa ---- */
    org('mieng', 'mieng'); org('thucquan', 'thucquan');
    org('daday', 'daday'); org('gan', 'gan'); org('tuimat', 'tuimat');
    org('ruotnon', 'ruotnon'); org('ruotgia', 'ruotgia');
    /* ---- hệ bài tiết ---- */
    org('than', 'thanP'); org('than', 'thanT');
    org('nieuquan', 'nieuquan'); org('thuongthan', 'thuongthan'); org('tuyengiap', 'tuyengiap');
    org('bongdai', 'bongdai');
    /* ---- hệ sinh dục (nam / nữ, đổi bằng nút trong khung dưới) ---- */
    for (const k of Object.keys(SEX)) org(k, k);
    /* ---- hệ thần kinh ---- */
    org('nao', 'nao');
    org('tuysong', 'tuysong'); org('daytk', 'daytk', 0.9);
    /* ---- hệ nội tiết (tuyến giáp, tuyến trên thận đã thêm ở trên) ---- */
    org('tuyenyen', 'tuyenyen');
    org('tuy', 'tuy');
    /* nhãn: chỉ hiện khi giáo viên bấm "Hiện tên" */
    const LPOS = { xuong: [-2.63, 10.8, 0], co: [1.0, 6.75, 0.5], tim: [0.3, 12.15, 0.6], mach: [2.55, 10.8, 0.3], mui: [0, 15.62, 0.95], khiquan: [0, 13.8, 0.4], phoi: [-1.05, 12.6, 0.4], mieng: [0, 15.14, 1.05], thucquan: [0.05, 13.2, 0],
      daday: [0.95, 10.8, 0.5], gan: [-0.9, 11.0, 0.6], tuimat: [-0.62, 10.34, 0.75], ruotnon: [0, 9.2, 0.6], ruotgia: [1.2, 9.5, 0.4], than: [-0.95, 10.45, -0.3], nieuquan: [0.55, 9.3, -0.2], bongdai: [0, 8.42, 0.6], nao: [0, 16.3, 0.3], tuysong: [0, 11.6, -0.6], daytk: [-2.62, 10.2, 0.1],
      tuyenyen: [0, 15.52, 0.1], tuyengiap: [0.22, 14.36, 0.5], thuongthan: [0.95, 11.05, -0.3], tuy: [0.3, 10.28, 0.2],
      tinhhoan: [0.2, 7.28, 0.7], ongdantinh: [0.6, 8.45, 0.55], tuitinh: [0.25, 8.28, 0.05], tuyentienliet: [0, 8.04, 0.45], duongvat: [0, 7.6, 0.95], buongtrung: [0.66, 8.88, 0.1], ongdantrung: [-0.5, 9.2, 0.1], tucung: [0, 9.0, 0.32], amdao: [0, 8.2, 0] };
    const LB = {}; Object.keys(ORG).forEach(k => { const l = ctx.label(ORG[k].n, V(...LPOS[k])); l.on = false; LB[k] = l; });
    ctx.view([0, 9.2, 27], [0, 8.3, 0], { bench: false, min: 5, max: 80 });

    const isOn = k => !sel || (sel.t === 'organ' ? sel.id === k : SYSOF[k] === sel.id);
    function pick(s) { sel = s; shown = false; paint(); }
    function paint() {
      Object.keys(LB).forEach(k => { LB[k].on = !!sel && shown && isOn(k) && act(k); LB[k].pri = sel && sel.t === 'organ' ? 3 : 0; });
      const row = h('div', { class: 'row', style: 'margin:0' }), big = 'font-size:14px;padding:9px 16px';
      const B = (label, fn, cls) => row.append(h('button', { class: 'btn ' + (cls || ''), style: big, html: label, onclick: fn }));
      const chips = h('div', { class: 'chips', style: 'align-items:center' });
      chips.append(h('button', { class: mode === 'organ' ? 'on' : '', html: '👆 Chỉ bộ phận', onclick: () => { mode = 'organ'; pick(null); } }), h('button', { class: mode === 'sys' ? 'on' : '', html: '🧩 Chỉ hệ cơ quan', onclick: () => { mode = 'sys'; pick(null); } }), h('span', { style: 'margin-left:auto' }));
      if (sel && (sel.t === 'sys' ? sel.id : SYSOF[sel.id]) === SYS.findIndex(s => s.col === '#d94f9a')) chips.insertBefore(h('button', { title: 'Đổi cơ thể nam / nữ (hệ sinh dục)', html: sex === 'm' ? '♂ Nam' : '♀ Nữ', onclick: () => { sex = sex === 'm' ? 'f' : 'm'; if (sel && sel.t === 'organ' && !act(sel.id)) sel = { t: 'sys', id: SYSOF[sel.id] }; shown = false; paint(); } }), chips.lastChild);
      SYS.forEach((s, i) => { const on = sel && sel.t === 'sys' && sel.id === i; chips.append(h('button', { title: 'Làm sáng cả hệ này', style: `font-weight:700;${on ? `background:${s.col};border-color:${s.col};color:#fff` : `color:${s.col};border-color:${s.col}`}`, html: 'Hệ ' + (i + 1), onclick: () => pick(on ? null : { t: 'sys', id: i }) })); });
      let tt, html;
      if (!sel) { tt = mode === 'organ' ? 'Chỉ vào một bộ phận' : 'Chỉ vào một hệ cơ quan'; html = mode === 'organ' ? 'Bấm vào một bộ phận trên cơ thể: bộ phận đó sáng lên, tên được giấu để học sinh đoán. Kéo để xoay cơ thể.' : 'Bấm vào một bộ phận bất kỳ hoặc chọn <b>Hệ 1 – 8</b>: cả hệ cơ quan sáng lên, tên được giấu để học sinh đoán.'; B('🎲 Chọn ngẫu nhiên', rand, 'pri'); }
      else if (sel.t === 'organ') {
        const o = ORG[sel.id], s = SYS[SYSOF[sel.id]];
        if (!shown) { tt = 'Đây là bộ phận nào?'; html = 'Bộ phận đang sáng tên là gì? Nó thuộc hệ cơ quan nào?'; }
        else { tt = `${o.n} · <span style="color:${s.col}">${s.n}</span>`; html = o.fn; }
      } else {
        const s = SYS[sel.id];
        if (!shown) { tt = 'Đây là hệ cơ quan nào?'; html = 'Các bộ phận đang sáng cùng thuộc một hệ cơ quan. Hệ đó tên là gì? Kể tên các bộ phận em nhận ra.'; }
        else { tt = `<span style="color:${s.col}">${s.n}</span>`; html = `Gồm: <b>${s.o.filter(act).map(k => ORG[k].n.toLowerCase()).join(', ')}</b>.<br>${s.fn}`; }
      }
      if (sel) { B(shown ? '🙈 Ẩn tên' : '👁 Hiện tên', () => { shown = !shown; paint(); }, shown ? '' : 'pri'); B('🎲 Câu khác', rand); B('Bỏ chọn', () => pick(null)); }
      hud.classList.add('on'); hud.innerHTML = ''; hud.append(h('div', { class: 'building', style: 'font-size:12px;font-weight:700;color:#2f4a94;margin:0 0 6px;' + (queue.length ? '' : 'display:none'), html: '⏳ Đang dựng mô hình…' }), chips, h('div', { class: 'stepinfo' }, h('b', { html: tt }), h('p', { html })), row);
    }
    function rand() {
      if (mode === 'organ') { const ks = Object.keys(ORG).filter(k => act(k) && (!sel || sel.id !== k)); pick({ t: 'organ', id: ks[Math.floor(Math.random() * ks.length)] }); }
      else { let i; do i = Math.floor(Math.random() * SYS.length); while (sel && sel.id === i); pick({ t: 'sys', id: i }); }
    }
    /* bảng bên phải */
    ui.title(P, 'Các hệ cơ quan trong cơ thể người', 'KHTN 8 · Khái quát về cơ thể người');
    ui.p(P, '<b>Chỉ bộ phận</b>: bấm vào một bộ phận, học sinh đoán tên và hệ cơ quan. <b>Chỉ hệ cơ quan</b>: bấm vào một bộ phận hoặc nút Hệ 1 – 8, cả hệ sáng lên để học sinh đoán tên hệ.');
    ui.p(P, 'Tên chỉ hiện khi bấm <b>👁 Hiện tên</b>. Nút <b>🎲</b> chọn ngẫu nhiên để hỏi nhanh cả lớp.');
    ui.note(P, 'Bộ xương, cơ, mạch máu và dây thần kinh phủ khắp cơ thể nên được vẽ mờ; bấm vào chúng hoặc chọn hệ tương ứng để làm rõ.');
    const dt = h('details', null, h('summary', { style: 'cursor:pointer;font-weight:700;color:#c8202f;font-size:12.5px;margin:12px 0 6px', html: 'Đáp án cho giáo viên (bấm để mở)' })); P.append(dt);
    SYS.forEach((s, i) => ui.eq(dt, `<b style="color:${s.col}">Hệ ${i + 1} · ${s.n}</b>: ${s.o.map(k => ORG[k].n.toLowerCase()).join(', ')}.<br>${s.fn}`));
    ui.p(dt, 'Hệ sinh dục: khi chọn hệ này, nút <b>♂ Nam / ♀ Nữ</b> hiện ra trong khung phía dưới để đổi giữa cơ quan sinh dục nam và nữ.');
    /* bấm chọn / rê chuột */
    const ray = new T.Raycaster(), ndc = new T.Vector2(); let dn = null;
    const hitAt = e => {
      const r = ctx.dom.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, ctx.camera);
      const hs = ray.intersectObjects(pickable, false).filter(x => x.object.visible); if (!hs.length) return null;
      const solid = hs.find(x => x.object.material.opacity > 0.7) || hs[0]; return solid.object.userData.organ;   // ưu tiên bộ phận đang rõ, bỏ qua lớp mờ phía trước
    };
    function down(e) { dn = { x: e.clientX, y: e.clientY }; }
    function up(e) {
      if (!dn || e.target !== ctx.dom) { dn = null; return; } const moved = Math.hypot(e.clientX - dn.x, e.clientY - dn.y) > 6; dn = null; if (moved) return;
      const k = hitAt(e); if (!k) return;
      pick(mode === 'organ' ? { t: 'organ', id: k } : { t: 'sys', id: SYSOF[k] });
    }
    function move(e) { if (e.buttons || e.target !== ctx.dom) { if (hover) { hover = null; ctx.dom.style.cursor = ''; } return; } hover = hitAt(e); ctx.dom.style.cursor = hover ? 'pointer' : ''; }
    ctx.dom.addEventListener('pointerdown', down); window.addEventListener('pointerup', up); ctx.dom.addEventListener('pointermove', move);
    paint();
    return {
      update(dt2) {
        if (queue.length) { if (!qTotal) qTotal = queue.length; const t0 = performance.now(); do queue.shift()(); while (queue.length && performance.now() - t0 < 14); const pe = hud.querySelector('.building'); if (pe) { pe.textContent = queue.length ? '⏳ Đang dựng mô hình… ' + Math.round(100 * (1 - queue.length / qTotal)) + '%' : ''; pe.style.display = queue.length ? '' : 'none'; } }
        tm += dt2; const pulse = 0.35 + 0.25 * Math.sin(tm * 4), k = Math.min(1, dt2 * 8);
        for (const id in parts) {
          if (!act(id)) { for (const m of parts[id]) { m.visible = false; m.material.opacity = 0; } continue; }
          const on = isOn(id), tg0 = !sel ? base[id] : on ? 1 : 0.06, hv = hover && (mode === 'organ' ? hover === id : SYSOF[hover] === SYSOF[id]);
          for (const m of parts[id]) {
            const mt = m.material, tg = m.userData.base === 0 && !(sel && on) ? 0 : tg0; mt.opacity += (tg - mt.opacity) * k; m.visible = mt.opacity > 0.02; mt.depthWrite = mt.opacity > 0.5; m.renderOrder = mt.opacity > 0.5 ? 1 : 5;
            mt.emissive.copy(mt.userData.glow || mt.color).multiplyScalar(sel && on ? pulse : hv ? 0.45 : 0);
          }
        }
      },
      dispose() { ctx.dom.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up); ctx.dom.removeEventListener('pointermove', move); ctx.dom.style.cursor = ''; },
    };
  },
});
})();
