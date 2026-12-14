/* KHTN 9 – Ảnh tạo bởi thấu kính: dựng ảnh bằng ba tia đặc biệt (dựng ảnh – hiện ảnh để kiểm chứng) */
(function () {
'use strict';
const T = THREE, { V, clamp } = Lab.u, ui = Lab.ui, h = Lab.h;
const pipe = (a, b, r, mat) => { const m = new T.Mesh(new T.CylinderGeometry(r, r, a.distanceTo(b), 8), mat); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return m; };

const CASES = [
  { n: 'Hội tụ · d > 2f', conv: true, d: 30, cond: 'vật đặt <b>ngoài khoảng 2f</b> (d &gt; 2f)', ex: 'Vật ở ngoài khoảng 2f: ba tia ló <b>hội tụ</b> tại B′ sau thấu kính ⇒ ảnh <b>thật, ngược chiều, nhỏ hơn vật</b>. Ứng dụng: máy ảnh, mắt.' },
  { n: 'Hội tụ · f < d < 2f', conv: true, d: 15, cond: 'vật đặt <b>trong khoảng từ f đến 2f</b>', ex: 'Vật trong khoảng f đến 2f: các tia ló vẫn hội tụ nhưng ở xa thấu kính hơn ⇒ ảnh <b>thật, ngược chiều, lớn hơn vật</b>. Ứng dụng: máy chiếu.' },
  { n: 'Hội tụ · d < f', conv: true, d: 6, cond: 'vật đặt <b>trong khoảng tiêu cự</b> (d &lt; f)', ex: 'Vật trong khoảng tiêu cự: chùm tia ló <b>phân kì</b>, chỉ có <b>đường kéo dài</b> của chúng cắt nhau ở cùng phía với vật ⇒ ảnh <b>ảo, cùng chiều, lớn hơn vật</b>. Ứng dụng: kính lúp.' },
  { n: 'Phân kì', conv: false, d: 20, cond: 'vật đặt trước thấu kính', ex: 'Thấu kính phân kì luôn cho chùm tia ló phân kì ⇒ ảnh <b>ảo, cùng chiều, nhỏ hơn vật</b> và nằm trong khoảng tiêu cự, dù đặt vật ở đâu.' },
];
const NAT = ['Thật · ngược chiều · nhỏ hơn vật', 'Thật · ngược chiều · lớn hơn vật', 'Ảo · cùng chiều · lớn hơn vật', 'Ảo · cùng chiều · nhỏ hơn vật'];
const RC = [0xff6b6b, 0x4fd18b, 0xffd24a], RN = ['Tia 1', 'Tia 2', 'Tia 3'];

Lab.register({
  id: 'anh-thau-kinh', subject: 'khtn', group: 'KHTN 9 · Thấu kính', icon: '🔍', title: 'Ảnh tạo bởi thấu kính', desc: 'Dựng ảnh bằng ba tia đặc biệt',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const S = 0.25, AX = 3.9, XE = 14, RL = 3.4;                    // 1 cm = 0.25 đơn vị; trục chính ở độ cao AX
    let conv = true, f = 10, d = 30, hh = 5, cur = 0, dirty = true, drag = false;
    const show = { r: [false, false, false], img: false }, C = CASES.map(() => ({ pred: null, ok: false }));
    const dark = Lab.mat.matte(0x1f2740, 0.6), steel = Lab.mat.metal(0xc3cad6, 0.3);
    /* băng quang học + trục chính */
    root.add(Lab.box(XE * 2 + 1, 0.3, 1.1, dark, 0, 0.15, 0, 0.06), Lab.box(XE * 2 + 1, 0.08, 0.5, steel, 0, 0.34, 0, 0.02));
    for (let c = -50; c <= 50; c += 5) root.add(Lab.box(0.03, 0.02, c % 10 ? 0.25 : 0.5, Lab.mat.matte(0xffffff, 0.6), c * S, 0.385, 0.2, 0));
    const axis = pipe(V(-XE - 3, AX, 0), V(XE + 3, AX, 0), 0.018, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 })); root.add(axis);
    /* thấu kính */
    const lensG = new T.Group(); lensG.position.y = AX; root.add(lensG);
    root.add(Lab.cyl(0.07, AX - RL - 0.3, steel, 0, (AX - RL + 0.38) / 2, 0), Lab.box(0.9, 0.22, 1.2, dark, 0, 0.47, 0, 0.05));
    function mkLens() {
      Lab.clearGroup(lensG);
      const tk = r => conv ? 0.05 + 0.42 * (1 - (r / RL) ** 2) : 0.06 + 0.5 * (r / RL) ** 2, pr = [];
      for (let k = 0; k <= 16; k++) pr.push([RL * k / 16, tk(RL * k / 16)]); for (let k = 16; k >= 0; k--) pr.push([RL * k / 16, -tk(RL * k / 16)]);
      const m = new T.Mesh(Lab.lathe(pr, 56), Lab.mat.glass(0.2)); m.rotation.z = Math.PI / 2; m.renderOrder = 6; lensG.add(m);
      const ring = new T.Mesh(new T.TorusGeometry(RL + 0.06, 0.07, 10, 64), dark); ring.rotation.y = Math.PI / 2; lensG.add(ring);
      lensG.add(pipe(V(0, -RL, 0), V(0, RL, 0), 0.012, new T.MeshBasicMaterial({ color: 0xbfd4ff, transparent: true, opacity: 0.6 })));
    }
    /* mốc F, F′, 2F, 2F′, O */
    const mk = (txt, cls) => { const o = new T.Object3D(); root.add(o); const dot = new T.Mesh(new T.SphereGeometry(0.09, 12, 10), new T.MeshBasicMaterial({ color: 0xffffff })); o.add(dot); const l = ctx.label(txt, o, cls); return { o, l }; };
    const mF = mk('F', 'blue'), mF2 = mk('F′', 'blue'), m2F = mk('2F'), m2F2 = mk('2F′'), mO = mk('O'); mO.o.position.set(0, AX, 0); mF.l.pri = mF2.l.pri = 2;
    const aObj = new T.Object3D(), aImg = new T.Object3D(); root.add(aObj, aImg);
    const lbObj = ctx.label('Vật AB', aObj, 'red'), lbImg = ctx.label('', aImg); lbObj.pri = lbImg.pri = 3;
    const lbL = ctx.label('', V(0, AX + RL + 0.35, 0)); lbL.pri = 1;
    /* vùng nắm để kéo vật */
    const grip = new T.Mesh(new T.BoxGeometry(1.3, 4, 1.3), new T.MeshBasicMaterial({ visible: false })); root.add(grip);
    const dyn = new T.Group(); root.add(dyn);
    const arrow = (x, len, col, op) => {
      const g = new T.Group(), mat = new T.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, roughness: 0.4, transparent: op < 1, opacity: op }), L = Math.abs(len), hd = Math.min(0.45, L * 0.45);
      const sh = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, Math.max(0.01, L - hd), 12), mat); sh.position.y = (L - hd) / 2; const co = new T.Mesh(new T.ConeGeometry(0.22, hd, 16), mat); co.position.y = L - hd / 2; g.add(sh, co);
      g.position.set(x, AX, 0); if (len < 0) g.rotation.z = Math.PI; return g;
    };
    const mats = RC.map(c => new T.MeshBasicMaterial({ color: c })), dmats = RC.map(c => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.75 }));
    const P2 = (x, y) => V(x * S, AX + y * S, 0);                    // toạ độ cm → thế giới
    function solid(a, b, k, head) {
      if (a.distanceTo(b) < 0.05) return; dyn.add(pipe(a, b, 0.035, mats[k]));
      if (head && a.distanceTo(b) > 1.2) { const c = new T.Mesh(new T.ConeGeometry(0.11, 0.32, 10), mats[k]); c.position.copy(a).lerp(b, 0.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); dyn.add(c); }
    }
    function dashed(a, b, k) { const L = a.distanceTo(b), n = Math.floor(L / 0.42); for (let i = 0; i < n; i++) dyn.add(pipe(a.clone().lerp(b, i * 0.42 / L), a.clone().lerp(b, (i * 0.42 + 0.24) / L), 0.024, dmats[k])); }
    /* tính ảnh: f có dấu (hội tụ > 0, phân kì < 0); d′ > 0 là ảnh thật ở sau thấu kính */
    function calc() {
      const fs = conv ? f : -f, inf = Math.abs(d - fs) < 0.25, dp = inf ? Infinity : 1 / (1 / fs - 1 / d), hp = inf ? Infinity : -hh * dp / d;
      const real = dp > 0, nat = inf ? -1 : real ? (Math.abs(hp) < hh - 0.05 ? 0 : Math.abs(hp) > hh + 0.05 ? 1 : 4) : (Math.abs(hp) > hh ? 2 : 3);
      return { fs, inf, dp, hp, real, nat };
    }
    function rebuild() {
      dirty = false; Lab.clearGroup(dyn); const r = calc(), xe = XE / S, B = P2(-d, hh);
      mF.o.position.copy(P2(-f, 0)); mF2.o.position.copy(P2(f, 0)); m2F.o.position.copy(P2(-2 * f, 0)); m2F2.o.position.copy(P2(2 * f, 0));
      m2F.l.on = m2F2.l.on = conv; lbL.el.textContent = (conv ? 'Thấu kính hội tụ' : 'Thấu kính phân kì') + ` · f = ${f} cm`;
      dyn.add(arrow(-d * S, hh * S, 0xff5252, 1)); dyn.add(Lab.cyl(0.05, AX - 0.38, steel, -d * S, (AX + 0.38) / 2, 0), Lab.box(0.7, 0.2, 1.0, dark, -d * S, 0.47, 0, 0.05));
      aObj.position.copy(P2(-d, hh + 1.4)); grip.position.set(-d * S, AX + hh * S / 2, 0);
      const out = (y0, sl) => P2(xe, y0 + sl * xe), I = r.inf ? null : P2(r.dp, r.hp);
      const vis = I && Math.abs(r.dp) < 95;
      // tia 1: song song trục chính → qua F′ (hội tụ) hoặc có đường kéo dài qua F (phân kì)
      if (show.r[0]) { const L = P2(0, hh); solid(B, L, 0, true); solid(L, out(hh, -hh / r.fs), 0, true); if (!conv) dashed(P2(-f, 0), L, 0); else if (vis && !r.real) dashed(I, L, 0); }
      // tia 2: qua quang tâm O, truyền thẳng
      if (show.r[1]) { solid(B, P2(0, 0), 1, true); solid(P2(0, 0), out(0, -hh / d), 1, true); if (vis && !r.real && conv) dashed(I, B, 1); }
      // tia 3: qua F (hội tụ) hoặc hướng tới F′ (phân kì) → tia ló song song trục chính
      if (show.r[2] && !r.inf) {
        const y3 = r.hp;
        if (Math.abs(y3) * S <= RL) { const L = P2(0, y3); solid(B, L, 2, true); solid(L, P2(xe, y3), 2, true); if (!conv) dashed(L, P2(f, 0), 2); else if (d < f) { dashed(P2(-f, 0), B, 2); if (vis) dashed(I, L, 2); } }
      }
      lbImg.on = false;
      if (show.img && vis) { dyn.add(arrow(r.dp * S, r.hp * S, r.real ? 0xffa54a : 0x9fd0ff, r.real ? 1 : 0.55)); aImg.position.copy(P2(r.dp, r.hp + (r.hp > 0 ? 1.4 : -1.4))); lbImg.on = true; lbImg.el.textContent = r.real ? 'Ảnh thật A′B′' : 'Ảnh ảo A′B′'; }
      const cm = x => x.toFixed(1).replace('.', ',') + ' cm';
      kv.t.textContent = conv ? 'Hội tụ' : 'Phân kì'; kv.f.textContent = f + ' cm'; kv.d.textContent = cm(d); kv.h.textContent = cm(hh);
      kv.dp.textContent = !show.img ? '?' : r.inf ? 'ở vô cực' : cm(Math.abs(r.dp)) + (r.real ? ' (sau thấu kính)' : ' (cùng phía vật)');
      kv.hp.textContent = !show.img ? '?' : r.inf ? '–' : cm(Math.abs(r.hp)); kv.n.textContent = !show.img ? '?' : r.inf ? 'Không tạo ảnh rõ (d = f)' : r.nat === 4 ? 'Thật · ngược chiều · bằng vật' : NAT[r.nat];
      if (!drag) paintHud();   // tiêu đề khung dưới ghi d, f và tính chất ảnh hiện tại
    }
    /* bảng bên phải */
    ui.title(P, 'Ảnh tạo bởi thấu kính', 'KHTN 9 · Thấu kính');
    ui.p(P, 'Dựng ảnh A′B′ của vật AB bằng <b>ba tia đặc biệt</b> xuất phát từ B. <b>Nắm vật AB trong khung nhìn và kéo</b> lại gần hoặc ra xa thấu kính để xem ảnh thay đổi.');
    ui.h3(P, 'Thay đổi điều kiện');
    const selT = ui.select(P, 'Loại thấu kính', [['1', 'Thấu kính hội tụ'], ['0', 'Thấu kính phân kì']], '1', v => { conv = v === '1'; mkLens(); dirty = true; });
    const slF = ui.slider(P, 'Tiêu cự f', 5, 20, 1, f, v => { f = v; dirty = true; }, v => v + ' cm');
    const slD = ui.slider(P, 'Khoảng cách từ vật đến thấu kính d', 3, 52, 0.5, d, v => { d = v; dirty = true; }, v => String(v).replace('.', ',') + ' cm');
    ui.slider(P, 'Chiều cao vật AB', 2, 8, 0.5, hh, v => { hh = v; dirty = true; }, v => String(v).replace('.', ',') + ' cm');
    const setSl = (sl, v) => { sl.value = v; sl.parentNode.querySelector('em').textContent = String(v).replace('.', ',') + ' cm'; };
    ui.h3(P, 'Số liệu');
    const kv = ui.kv(P, [['Thấu kính', 't'], ['Tiêu cự f', 'f'], ['Vật cách thấu kính d', 'd'], ['Chiều cao vật', 'h'], ['Ảnh cách thấu kính d′', 'dp'], ['Chiều cao ảnh', 'hp'], ['Tính chất ảnh', 'n']]);
    ui.h3(P, 'Ba tia đặc biệt');
    ui.eq(P, '<b style="color:#d63b3b">Tia 1</b>: tia tới song song trục chính → tia ló đi qua tiêu điểm F′ (hội tụ) hoặc có đường kéo dài đi qua F (phân kì).');
    ui.eq(P, '<b style="color:#1e9e62">Tia 2</b>: tia tới qua quang tâm O → truyền thẳng.');
    ui.eq(P, '<b style="color:#b98a00">Tia 3</b>: tia tới qua tiêu điểm F (hội tụ) hoặc hướng tới F′ (phân kì) → tia ló song song trục chính.');
    ui.note(P, 'Nét liền là đường truyền thật của tia sáng. <b>Nét đứt</b> là đường kéo dài: ảnh tạo bởi các đường kéo dài là <b>ảnh ảo</b>, không hứng được trên màn.');
    /* khung dẫn dắt */
    function paintHud() {
      const c = CASES[cur], r = calc(), row = h('div', { class: 'row', style: 'margin:0' });
      const chips = h('div', { class: 'chips', style: 'align-items:center' });
      CASES.forEach((x, k) => chips.append(h('button', { class: k === cur ? 'on' : '', html: x.n, onclick: () => pick(k) })));
      const tg = (label, on, col, fn) => chips.append(h('button', { style: `font-weight:700;${on ? `background:${col};border-color:${col};color:#fff` : `color:${col};border-color:${col}`}`, html: label, onclick: () => { fn(); dirty = true; paintHud(); } }));
      chips.append(h('span', { style: 'margin-left:auto' }));
      ['#d63b3b', '#1e9e62', '#b98a00'].forEach((col, k) => tg(RN[k], show.r[k], col, () => show.r[k] = !show.r[k]));
      // giáo viên hỏi miệng, màn hình chỉ cần nút hiện ảnh để kiểm chứng
      row.append(h('button', { class: 'btn ' + (show.img ? '' : 'pri'), style: 'font-size:14px;padding:9px 16px', html: show.img ? '🙈 Ẩn ảnh' : '👁 Hiện ảnh', onclick: () => { show.img = !show.img; dirty = true; paintHud(); } }));
      const now = r.nat === 4 ? 'Thật · ngược chiều · bằng vật' : r.nat < 0 ? 'Không tạo ảnh rõ (d = f)' : NAT[r.nat];
      const tt = show.img ? 'Ảnh A′B′: ' + now : `Vật AB trước ${conv ? 'thấu kính hội tụ' : 'thấu kính phân kì'} · d = ${String(d).replace('.', ',')} cm, f = ${f} cm`;
      const html = show.img ? (r.nat >= 0 && r.nat < 4 ? CASES[r.nat].ex : r.nat === 4 ? 'Vật đặt đúng ở 2f: ảnh thật, ngược chiều, <b>bằng vật</b> và cũng cách thấu kính 2f.' : 'Vật đặt đúng tại tiêu điểm: các tia ló song song nhau nên không cắt nhau, không tạo ảnh rõ.') : 'Ảnh A′B′ của vật AB có tính chất gì? Bật các tia để dựng ảnh, rồi bấm <b>Hiện ảnh</b> để kiểm chứng. Kéo vật AB để đổi vị trí.';
      hud.classList.add('on'); hud.innerHTML = ''; hud.append(chips, h('div', { class: 'stepinfo' }, h('b', { html: tt }), h('p', { html })), row);
    }
    function pick(k, quiet) {
      cur = k; const c = CASES[k]; if (conv !== c.conv) { conv = c.conv; mkLens(); selT.value = conv ? '1' : '0'; }
      f = 10; d = c.d; setSl(slF, f); setSl(slD, d); show.r = [false, false, false]; show.img = false; dirty = true; if (!quiet) paintHud();
    }
    /* kéo vật dọc theo băng quang học */
    const ray = new T.Raycaster(), ndc = new T.Vector2(), plane = new T.Plane(V(0, 0, 1), 0), hit = V();
    const aim = e => { const r = ctx.dom.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, ctx.camera); };
    function down(e) { aim(e); if (!ray.intersectObject(grip, false).length) return; drag = true; ctx.controls.enabled = false; try { ctx.dom.setPointerCapture(e.pointerId); } catch (_) {} }
    function move(e) { if (!drag) return; aim(e); if (!ray.ray.intersectPlane(plane, hit)) return; d = clamp(Math.round(-hit.x / S * 2) / 2, 3, 52); setSl(slD, d); dirty = true; }
    function up() { if (drag) { drag = false; ctx.controls.enabled = true; paintHud(); } }
    ctx.dom.addEventListener('pointerdown', down, true); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    ctx.view([0, 5, 26], [0, 3.4, 0], { max: 80 });
    mkLens(); pick(0);
    return {
      hudOnly: true,
      update() { if (dirty) rebuild(); },
      dispose() { ctx.dom.removeEventListener('pointerdown', down, true); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); },
    };
  },
});
})();
