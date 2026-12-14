/* Phòng thí nghiệm ảo: chuẩn độ acid – base (Hóa 11) và chuẩn độ Fe2+ bằng KMnO4 (Hóa 12). Học sinh tự lắp dụng cụ và tự làm. */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp, mix } = Lab.u, ui = Lab.ui, h = Lab.h;
const rnd = (a, b) => a + Math.random() * (b - a), W = 0xdcecff, fm = (x, n = 2) => x.toFixed(n).replace('.', ',').replace('-', '−');

function titration(cfg) {
  return function build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud;
    const Cx = Math.round(rnd(cfg.lo, cfg.hi) * 1000) / 1000, Ve = cfg.ve(Cx);
    const S = { mnt: false, fill: false, placed: false, sample: false, ind: false, lev: 0, levT: 0, v0: 0, vAdd: 0, tab: 0, calc: false, trials: [] };
    const A = { mnt: 0, fa: -1, wa: 0, pa: -1, ia: -1, pl: 0, wob: 0, flash: 0, tm: 0 };
    const steel = Lab.mat.metal(0xc3cad6, 0.3), dark = Lab.mat.matte(0x2b3350, 0.7), white = Lab.mat.matte(0xf6f6f2, 0.6);
    /* giá đỡ */
    root.add(Lab.box(3.6, 0.3, 3.0, dark, 0, 0.15, -0.6), Lab.cyl(0.1, 12.4, steel, 0, 6.4, -1.7), Lab.box(1.7, 0.04, 1.7, white, 0, 0.32, 0, 0.01));
    const clampG = new T.Group(); clampG.add(Lab.box(0.2, 0.2, 1.5, steel, 0, 8.6, -0.95), Lab.box(0.75, 0.32, 0.4, dark, 0, 8.6, -0.1), Lab.box(0.75, 0.32, 0.12, dark, 0, 8.6, 0.24)); root.add(clampG);
    /* burette: gốc tọa độ ở đầu vòi; vạch 0 ở trên, 25 ở dưới */
    const yv = v => 7.7 - 0.26 * v, bur = new T.Group(); root.add(bur);
    { const g = Lab.mat.glass(0.16); bur.add(new T.Mesh(Lab.lathe([[0.035, 0], [0.04, 0.6], [0.17, 1.0], [0.17, 8.3], [0.2, 8.36]], 24), g));
      const sc = Lab.box(0.62, 0.16, 0.16, Lab.mat.matte(0x2f6fd0, 0.5), 0, 0.72, 0.0, 0.04); bur.add(sc);
      for (let v = 0; v <= 25; v++) { const tk = Lab.box(v % 5 ? 0.14 : 0.24, 0.02, 0.02, dark, 0.06, yv(v), 0.17, 0.002); tk.castShadow = false; bur.add(tk); if (v % 5 === 0) { const s = Lab.textSprite(String(v), { size: 0.3 }); s.position.set(0.55, yv(v), 0.17); bur.add(s); } } }
    const colm = new T.Mesh(new T.CylinderGeometry(0.135, 0.135, 1, 14), Lab.mat.liquid(cfg.tit.col, cfg.tit.op)); colm.renderOrder = 2; bur.add(colm);
    const tipm = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 1, 8), colm.material); tipm.position.y = 0.5; tipm.scale.y = 1.0; bur.add(tipm);
    const funnel = Lab.vessel([[0.08, -0.5], [0.08, 0], [0.5, 0.55]], { rim: false, op: 0.2 }); funnel.position.y = 8.45; bur.add(funnel);
    /* bình tam giác, cốc mẫu, chai dung dịch chuẩn, lọ chỉ thị, cốc thải */
    const fk = Lab.erlenmeyer(1.15, 2.5); root.add(fk); const fl = new Lab.Liquid(fk.profile, cfg.sam.col, 0.5); fk.add(fl.mesh);
    const blob = new T.Mesh(new T.SphereGeometry(0.3, 16, 12), new T.MeshBasicMaterial({ color: cfg.flash, transparent: true, opacity: 0, depthWrite: false })); blob.renderOrder = 3; fk.add(blob);
    const sb = Lab.beaker(1.0, 1.9); sb.position.set(5.2, 0, -0.8); root.add(sb); const sl = new Lab.Liquid(sb.profile, cfg.sam.col, 0.55); sl.set(0.05, 1.3); sb.add(sl.mesh);
    const bot = new T.Group(), bv = Lab.vessel([[0, 0], [0.75, 0], [0.82, 0.1], [0.82, 1.9], [0.3, 2.5], [0.3, 2.9], [0.35, 2.96]]); bot.add(bv); const bl = new Lab.Liquid(bv.profile, cfg.tit.col, cfg.tit.op); bl.set(0.05, 1.7); bv.add(bl.mesh); root.add(bot);
    const ib = Lab.vessel([[0, 0], [0.42, 0], [0.46, 0.08], [0.46, 1.0], [0.2, 1.3], [0.2, 1.5]]); ib.position.set(5.4, 0, 1.7); root.add(ib); const il = new Lab.Liquid(ib.profile, cfg.ind.col, 0.6); il.set(0.04, 0.8); ib.add(il.mesh, Lab.cyl(0.14, 0.7, Lab.mat.matte(0x1b2336, 0.5), 0, 1.75, 0));
    const wb = Lab.beaker(0.95, 1.5); root.add(wb); const wl = new Lab.Liquid(wb.profile, cfg.tit.col, cfg.tit.op * 0.7); wb.add(wl.mesh);
    /* pipette bầu */
    const pip = new T.Group(); { const g = Lab.mat.glass(0.2); pip.add(new T.Mesh(Lab.lathe([[0.03, 0], [0.05, 1.3], [0.2, 1.7], [0.2, 2.3], [0.05, 2.7], [0.05, 4.0]], 20), g)); } root.add(pip);
    const pl = new T.Mesh(Lab.lathe([[0.001, 0.02], [0.025, 0.02], [0.04, 1.3], [0.17, 1.7], [0.17, 2.3], [0.04, 2.7], [0.001, 2.7]], 16), Lab.mat.liquid(cfg.sam.col, 0.6)); pl.renderOrder = 2; pip.add(pl);
    const dr = Lab.drops(root, cfg.tit.col, 3), dr2 = Lab.drops(root, cfg.ind.col, 3), strm = Lab.stream(root, cfg.tit.col, 0.8);
    /* nhãn */
    const lbV = ctx.label('', V(0, 0, 0), 'red'); lbV.pri = 3;
    ctx.label(cfg.sam.n, V(5.2, 2.5, -0.8)); const lbB = ctx.label(cfg.tit.n, V(0, 0, 0)); ctx.label(cfg.ind.n, V(5.4, 2.4, 1.7)); const lbP = ctx.label('Pipette 10 mL', V(3.6, 0.8, 3.2)), lbF = ctx.label('Bình tam giác', V(0, 0, 0)), lbU = ctx.label('Burette 25 mL', V(0, 0, 0));
    ctx.view([2, 6, 30], [0.6, 2.2, 0], { min: 6, max: 70 });
    /* bảng bên phải */
    ui.title(P, cfg.title, cfg.sub);
    ui.p(P, cfg.intro);
    ui.p(P, 'Đây là <b>phòng thí nghiệm ảo</b>: dụng cụ để sẵn trên bàn, học sinh tự quyết định làm gì trước, làm gì sau bằng các nút trong khung phía dưới (ba thẻ <b>Chuẩn bị</b>, <b>Chuẩn độ</b>, <b>Kết quả</b>). Làm sai thứ tự hoặc quên bước thì thí nghiệm sẽ cho kết quả sai, đúng như ngoài thực tế.');
    ui.note(P, 'Nồng độ của mẫu được chọn ngẫu nhiên mỗi lần mở mô phỏng. Nên chuẩn độ <b>3 lần</b> rồi lấy trung bình.');
    Lab.details(P, '▸ Đáp án cho giáo viên (bấm để mở)', cfg.answer);
    const tell = m => Lab.toast(m);
    const ACT = {
      mnt() { S.mnt = true; },
      fill(ok) { if (!S.mnt) return tell('Burette còn nằm trên bàn. Hãy lắp burette lên giá trước.'); if (!ok) return tell(cfg.wrongFill); if (A.fa >= 0) return; if (S.placed) return tell('Hãy lấy bình tam giác ra khỏi vòi burette trước khi nạp.'); A.fa = 0; },
      zero() { if (!S.fill) return tell('Burette chưa có dung dịch.'); if (S.placed) return tell('Bình tam giác đang ở dưới vòi burette. Hãy lấy bình ra rồi mới chỉnh vạch 0.'); if (S.lev >= 0 && S.levT >= 0) return tell('Mực dung dịch đã ở vạch ' + fm(S.lev) + ' mL. Có thể đọc thể tích từ vạch này.'); S.levT = 0; A.wa = 1; },
      pip() { if (A.pa >= 0) return; if (S.sample) return tell('Bình tam giác đã có 10,00 mL mẫu rồi.'); A.pa = 0; },
      ind() { if (!S.sample) return tell('Bình tam giác chưa có dung dịch mẫu.'); if (S.ind) return tell('Đã thêm rồi.'); A.ia = 0; },
      place() { if (A.wa > 0.02) return; S.placed = !S.placed; },
      add(dv) {
        if (!S.mnt || !S.fill) return tell('Burette chưa sẵn sàng (chưa lắp hoặc chưa nạp dung dịch chuẩn).'); if (S.lev < -0.001) return tell('Mực dung dịch đang nằm trên vạch 0 nên không đọc được thể tích. Hãy chỉnh về vạch 0.');
        if (!S.placed) return tell('Chưa có bình tam giác dưới vòi burette.'); if (!S.sample) return tell('Bình tam giác chưa có dung dịch mẫu.'); if (S.levT + dv > 25.001) return tell('Burette sắp hết dung dịch. Hãy nạp lại và chỉnh vạch.');
        if (S.vAdd === 0 && S.levT === S.lev) S.v0 = S.lev; S.levT += dv;
      },
      rec() { if (S.vAdd <= 0) return tell('Chưa nhỏ dung dịch chuẩn vào bình.'); if (S.trials.length >= 5) return tell('Đã ghi đủ 5 lần.'); S.trials.push({ v0: S.v0, v1: S.lev, V: S.lev - S.v0, ind: S.ind }); S.tab = 2; },
      next() { S.sample = S.ind = false; S.placed = false; S.vAdd = 0; S.v0 = S.lev; S.levT = S.lev; },
    };
    function paint() {
      const tabs = ['① Chuẩn bị', '② Chuẩn độ', '③ Kết quả'].map((n, k) => [n, () => S.tab = k, k === S.tab ? 'on' : '']); let tt, html, btns, ex = null;
      if (S.tab === 0) { tt = 'Chuẩn bị dụng cụ và dung dịch'; html = cfg.q0;
        btns = [!S.mnt && ['🔩 Lắp burette', ACT.mnt, 'pri'], [`⤵ Nạp ${cfg.tit.s}`, () => ACT.fill(true)], [`⤵ Nạp ${cfg.sam.s}`, () => ACT.fill(false)], ['⓪ Chỉnh vạch 0', ACT.zero], ['🧪 Hút 10,00 mL mẫu', ACT.pip], [cfg.ind.btn, ACT.ind], [S.placed ? '↩ Lấy bình ra' : '⤓ Đặt bình dưới burette', ACT.place]]; }
      else if (S.tab === 1) { tt = 'Chuẩn độ'; html = cfg.q1;
        btns = [['Nhanh +1 mL', () => ACT.add(1), 'pri'], ['Chậm +0,1 mL', () => ACT.add(0.1)], ['1 giọt +0,05 mL', () => ACT.add(0.05)], ['📝 Ghi kết quả', ACT.rec], ['↻ Lần tiếp theo', ACT.next]]; }
      else { tt = 'Kết quả'; const ok = S.trials, mean = ok.length ? ok.reduce((a, b) => a + b.V, 0) / ok.length : 0;
        html = ok.length ? 'Ghi các thể tích vào vở. <b>Tính thể tích trung bình và nồng độ của dung dịch mẫu.</b>' : 'Chưa có lần chuẩn độ nào được ghi. Sang thẻ <b>② Chuẩn độ</b>, khi đến điểm kết thúc thì bấm <b>Ghi kết quả</b>.';
        ex = h('div', { style: 'margin-top:6px' }); if (ok.length) ex.append(h('table', { class: 'kv', html: '<tr><td><b>Lần</b></td><td><b>V đầu (mL)</b></td><td><b>V cuối (mL)</b></td><td><b>V đã dùng (mL)</b></td></tr>' + ok.map((t, k) => `<tr><td>${k + 1}</td><td>${fm(t.v0)}</td><td>${fm(t.v1)}</td><td><b>${fm(t.V)}</b></td></tr>`).join('') }));
        if (S.calc && ok.length) ex.append(h('div', { class: 'note', style: 'margin-top:6px', html: `V trung bình = <b>${fm(mean)} mL</b>.<br>${cfg.calc(mean)}<br>Nồng độ đúng của mẫu lần này: <b>${fm(Cx, 3)} M</b> (thể tích tại điểm tương đương: ${fm(Ve)} mL).` }));
        btns = [ok.length && [S.calc ? '🙈 Ẩn cách tính' : '💡 Hiện cách tính và đáp số', () => S.calc = !S.calc, S.calc ? '' : 'pri'], ok.length && ['🗑 Xóa các lần đã ghi', () => { S.trials = []; S.calc = false; }]]; }
      Lab.hudBox(hud, paint, tabs, tt, html, btns, ex); hud.querySelectorAll('.row .btn').forEach(b => b.style.cssText = 'font-size:13px;padding:6px 11px');
    }
    paint();
    const pA = V(-5.6, 0.28, 2.4), pB = V(0, 3.6, 0), restF = V(3.0, 0, 1.6), tileF = V(0, 0.34, 0), restW = V(-2.8, 0, 1.8), restB = V(-3.8, 0, -1.2), pipR = V(3.6, 0.22, 3.2), q = new T.Quaternion(), q0 = new T.Quaternion().setFromEuler(new T.Euler(0, 0, Math.PI / 2)), q1 = new T.Quaternion(), tmp = V();
    return {
      hudOnly: true,
      update(dt, time) {
        A.tm += dt; const mv = (k, tg, sp) => A[k] += clamp(tg - A[k], -dt * sp, dt * sp);
        mv('mnt', S.mnt ? 1 : 0, 0.9); mv('pl', S.placed ? 1 : 0, 1.4);
        const m = smooth(A.mnt); bur.position.lerpVectors(pA, pB, m); bur.position.y += Math.sin(m * Math.PI) * 3; bur.quaternion.slerpQuaternions(q0, q1, m); clampG.visible = true;
        /* nạp burette */
        if (A.fa >= 0) { A.fa += dt / 4.2; const k = smooth(clamp((A.fa - 0.22) / 0.5)); if (A.fa > 0.22 && A.fa < 0.72) { S.fill = true; S.lev = S.levT = lerp(Math.max(S.lev, 24), -0.7, k); } if (A.fa >= 1) { A.fa = -1; S.lev = S.levT = -0.7; S.v0 = 0; } }
        const fa = A.fa < 0 ? 0 : smooth(clamp(A.fa / 0.2)) * (1 - smooth(clamp((A.fa - 0.78) / 0.2))); bot.position.lerpVectors(restB, tmp.set(-1.05, 12.6, 0), fa); bot.rotation.z = -1.95 * fa; funnel.visible = fa > 0.05;
        strm.put(0, 12.5, 12.2, 0, 0.05); strm.visible = A.fa > 0.22 && A.fa < 0.72;
        /* chỉnh vạch 0: cốc thải vào hứng */
        const zeroing = S.levT === 0 && S.lev < -0.001; if (!zeroing && A.wa > 0 && S.lev >= -0.001 && S.vAdd === 0 && !S.placed) A.wa = Math.max(0, A.wa - dt * 0.8);
        wb.position.lerpVectors(restW, tileF, smooth(A.wa)); wb.position.y += Math.sin(smooth(A.wa) * Math.PI) * 1.2;
        /* mực burette tiến về đích */
        const flowing = Math.abs(S.levT - S.lev) > 1e-4 && A.fa < 0 && (!zeroing || A.wa > 0.98);
        if (flowing) { const d = clamp(S.levT - S.lev, 0, dt * (zeroing ? 0.9 : 1.3)); S.lev += d; if (S.levT - S.lev < 1e-4) S.lev = S.levT; if (!zeroing) { S.vAdd += d; A.wob = 1; A.flash = 1; } else wl.set(0.05, 0.25); }
        const top = yv(S.lev); colm.visible = tipm.visible = S.fill; colm.position.y = (0.75 + top) / 2; colm.scale.y = Math.max(0.01, top - 0.75);
        dr.put(0, 3.6, zeroing ? 1.0 : 1.2, 0, time, flowing && A.mnt > 0.99, 2.4);
        /* pipette lấy mẫu */
        const fpos = tmp.lerpVectors(restF, tileF, smooth(A.pl)).clone();
        if (A.pa >= 0) { A.pa += dt / 5; if (A.pa >= 0.72 && !S.sample) { S.sample = true; S.vAdd = 0; S.v0 = S.lev; } if (A.pa >= 1) A.pa = -1; }
        { const a = A.pa < 0 ? 0 : A.pa, up = smooth(clamp(a / 0.1)) * (1 - smooth(clamp((a - 0.9) / 0.1))), over = smooth(clamp((a - 0.38) / 0.16)), dip = smooth(clamp((a - 0.12) / 0.08)) * (1 - smooth(clamp((a - 0.3) / 0.08))), dip2 = smooth(clamp((a - 0.56) / 0.06)) * (1 - smooth(clamp((a - 0.82) / 0.06)));
          const bx = lerp(5.2, fpos.x, over), bz = lerp(-0.8, fpos.z, over), by = lerp(3.4, fpos.y + 3.6, over) - dip * 2.6 - dip2 * 1.4;
          pip.position.set(lerp(pipR.x, bx, up), lerp(pipR.y, by, up), lerp(pipR.z, bz, up)); pip.rotation.z = (1 - up) * Math.PI / 2; pl.visible = a > 0.2 && a < 0.8; pl.scale.y = a < 0.58 ? clamp((a - 0.2) / 0.08) : 1 - clamp((a - 0.58) / 0.2); lbP.on = A.pa < 0; }
        /* thêm chỉ thị */
        if (A.ia >= 0) { A.ia += dt / 1.8; if (A.ia >= 1) { A.ia = -1; S.ind = true; } } dr2.put(fpos.x, fpos.y + 4.2, fpos.y + 0.6, fpos.z, time, A.ia >= 0, 2.2);
        /* bình tam giác */
        A.wob = Math.max(0, A.wob - dt * 1.2); A.flash = Math.max(0, A.flash - dt * 1.6);
        fk.position.copy(fpos); fk.position.y += Math.sin(smooth(A.pl) * Math.PI) * 1.4; fk.rotation.z = Math.sin(A.tm * 14) * 0.05 * A.wob; fk.position.x += Math.cos(A.tm * 14) * 0.05 * A.wob;
        const pf = A.pa >= 0 ? clamp((A.pa - 0.58) / 0.2) : 1, c = cfg.color(S.vAdd, Ve, S.ind);
        if (S.sample || (A.pa > 0.58)) { fl.set(0.05, 0.05 + 0.55 * pf + 0.035 * S.vAdd); fl.color(c.col); fl.mesh.material.opacity = c.op; } else fl.set(0, 0);
        const near = S.ind && S.vAdd < Ve && S.vAdd > Ve - cfg.flashRange; blob.material.opacity = near ? A.flash * 0.75 : 0; blob.position.set(0, 0.35 + 0.035 * S.vAdd + 0.4, 0); blob.scale.setScalar(0.6 + (1 - A.flash) * 1.2);
        /* nhãn */
        lbV.on = S.fill && A.mnt > 0.99; lbV.anchor = V(-0.9, 3.6 + top, 0); lbV.el.textContent = S.lev < -0.001 ? 'Trên vạch 0' : 'Vạch ' + fm(S.lev) + ' mL';
        lbB.anchor = V(bot.position.x, bot.position.y + 3.3, bot.position.z); lbB.on = fa < 0.05; lbF.anchor = V(fk.position.x + 1.5, fk.position.y + 1.6, fk.position.z); lbU.anchor = V(bur.position.x + 0.2, bur.position.y + (A.mnt > 0.5 ? 9 : 0.8), bur.position.z); lbU.on = !S.fill;
      },
    };
  };
}

Lab.register({
  id: 'chuan-do-acid-base', subject: 'hoa', group: 'Hóa 11 · Chuẩn độ acid – base', icon: '🧪', title: 'Chuẩn độ acid – base', desc: 'Phòng thí nghiệm ảo: tự lắp dụng cụ, tự chuẩn độ',
  build: titration({
    title: 'Chuẩn độ acid – base', sub: 'Hóa 11 · pH của dung dịch – Chuẩn độ acid – base', lo: 0.08, hi: 0.12, ve: c => c * 10 / 0.1, flash: 0xf06aa8, flashRange: 2.5,
    tit: { n: 'dd NaOH 0,100 M', s: 'dd NaOH vào burette', col: W, op: 0.5 }, sam: { n: 'dd HCl (chưa biết nồng độ)', s: 'dd HCl vào burette', col: W }, ind: { n: 'Phenolphthalein', btn: '💧 Thêm phenolphthalein', col: 0xf4f4f0 },
    intro: 'Xác định nồng độ của dung dịch <b>HCl</b> bằng dung dịch chuẩn <b>NaOH 0,100 M</b>, chất chỉ thị <b>phenolphthalein</b>.',
    wrongFill: 'Dung dịch chuẩn (đã biết chính xác nồng độ) mới được nạp vào burette. Dung dịch HCl cần xác định được lấy bằng pipette cho vào bình tam giác.',
    q0: 'Trên bàn có burette, giá, pipette, bình tam giác, dd HCl, dd NaOH chuẩn và phenolphthalein. <b>Cần chuẩn bị những gì, theo thứ tự nào, trước khi chuẩn độ?</b>',
    q1: 'Nhỏ dần dung dịch NaOH vào bình và lắc đều. <b>Dấu hiệu nào cho biết phải dừng lại? Gần đến điểm kết thúc nên nhỏ thế nào?</b>',
    color(v, Ve, ind) { const x = v - Ve; return !ind || x < -0.02 ? { col: W, op: 0.4 } : x < 0.08 ? { col: 0xf8c8de, op: 0.5 } : { col: mix(0xf3a0c8, 0xd82a86, clamp((x - 0.08) / 0.6)), op: lerp(0.6, 0.85, clamp(x / 0.6)) }; },
    calc: m => `HCl + NaOH → NaCl + H₂O<br>C(HCl) = C(NaOH) × V(NaOH) / V(HCl) = 0,100 × ${fm(m)} / 10,00 = <b>${fm(0.1 * m / 10, 4)} M</b>`,
    answer: '<b>Trình tự:</b> lắp burette → nạp dd NaOH chuẩn → chỉnh vạch 0 → hút 10,00 mL dd HCl vào bình tam giác → thêm 2 giọt phenolphthalein → đặt bình dưới burette → nhỏ NaOH, lắc đều.<br><b>Điểm kết thúc:</b> dung dịch chuyển từ không màu sang <b>hồng nhạt bền khoảng 20 giây</b>. Gần điểm kết thúc chỗ giọt rơi xuống lóe hồng rồi mất khi lắc → chuyển sang nhỏ từng giọt.<br><b>Lỗi thường gặp:</b> quên chỉ thị (không bao giờ đổi màu), nhỏ quá tay (hồng đậm → kết quả lớn hơn thực tế), không chỉnh vạch 0.<br>C(HCl) = 0,100 × V̄ / 10,00.',
  }),
});
Lab.register({
  id: 'chuan-do-kmno4', subject: 'hoa', group: 'Hóa 12 · Kim loại chuyển tiếp', icon: '🟣', title: 'Chuẩn độ bằng KMnO₄', desc: 'Phòng thí nghiệm ảo: chuẩn độ permanganate',
  build: titration({
    title: 'Chuẩn độ Fe²⁺ bằng KMnO₄', sub: 'Hóa 12 · Sơ lược về kim loại chuyển tiếp dãy thứ nhất', lo: 0.08, hi: 0.12, ve: c => c * 10 / (5 * 0.02), flash: 0x9a2aa8, flashRange: 30,
    tit: { n: 'dd KMnO₄ 0,0200 M', s: 'dd KMnO₄ vào burette', col: 0x6a1480, op: 0.92 }, sam: { n: 'dd FeSO₄ (chưa biết nồng độ)', s: 'dd FeSO₄ vào burette', col: 0xe1f0d4 }, ind: { n: 'dd H₂SO₄ loãng', btn: '💧 Thêm dd H₂SO₄ loãng', col: W },
    intro: 'Xác định nồng độ <b>Fe²⁺</b> trong dung dịch FeSO₄ bằng dung dịch chuẩn <b>KMnO₄ 0,0200 M</b> trong môi trường acid. Ion MnO₄⁻ (tím) bị khử thành <b>Mn²⁺</b> (gần như không màu) nên <b>không cần chất chỉ thị</b>.',
    wrongFill: 'Dung dịch chuẩn KMnO₄ (đã biết chính xác nồng độ) mới được nạp vào burette. Dung dịch FeSO₄ cần xác định được lấy bằng pipette cho vào bình tam giác.',
    q0: 'Trên bàn có burette, giá, pipette, bình tam giác, dd FeSO₄, dd KMnO₄ chuẩn và dd H₂SO₄ loãng. <b>Cần chuẩn bị những gì trước khi chuẩn độ? Vì sao phải thêm H₂SO₄?</b>',
    q1: 'Nhỏ dần dung dịch KMnO₄ vào bình và lắc đều. <b>Vì sao màu tím mất đi? Dấu hiệu nào cho biết phải dừng lại?</b>',
    color(v, Ve, acid) { const x = v - Ve; if (!acid) return { col: mix(0xe1f0d4, 0x7a4a1e, clamp(v / 4)), op: lerp(0.5, 0.92, clamp(v / 4)) };
      return x < -0.02 ? { col: mix(0xe1f0d4, 0xf3eec2, clamp(v / Ve)), op: 0.5 } : x < 0.08 ? { col: 0xf6bcd8, op: 0.55 } : { col: mix(0xe890c8, 0x8a2a9a, clamp((x - 0.08) / 0.8)), op: lerp(0.65, 0.9, clamp(x / 0.8)) }; },
    calc: m => `5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O<br>C(Fe²⁺) = 5 × C(KMnO₄) × V(KMnO₄) / V(FeSO₄) = 5 × 0,0200 × ${fm(m)} / 10,00 = <b>${fm(5 * 0.02 * m / 10, 4)} M</b>`,
    answer: '<b>Trình tự:</b> lắp burette → nạp dd KMnO₄ chuẩn → chỉnh vạch 0 → hút 10,00 mL dd FeSO₄ vào bình tam giác → thêm khoảng 5 mL dd H₂SO₄ loãng → đặt bình dưới burette → nhỏ KMnO₄, lắc đều.<br><b>Điểm kết thúc:</b> dung dịch xuất hiện màu <b>hồng nhạt bền khoảng 20 giây</b> (dư một giọt KMnO₄). Trước đó mỗi giọt tím rơi xuống đều mất màu vì MnO₄⁻ bị Fe²⁺ khử thành Mn²⁺.<br><b>Nếu quên H₂SO₄:</b> MnO₄⁻ bị khử thành MnO₂ màu nâu, dung dịch vẩn đục → không xác định được điểm kết thúc.<br>C(Fe²⁺) = 5 × 0,0200 × V̄ / 10,00.',
  }),
});
})();
