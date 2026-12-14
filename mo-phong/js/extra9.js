/* KHTN 9 – bổ sung: mở đầu, kim loại và phi kim, di truyền học người, phát sinh và phát triển sự sống */
(function () {
'use strict';
const T = THREE, { V, clamp, smooth, lerp } = Lab.u, ui = Lab.ui, lead = Lab.lead, M = Lab.mat.matte, h = Lab.h;
const { tm, stick, cone, ray, dash, tabs, ball, basic, fm, nf, ANS } = Lab.k, { pot, bubbles, flame, mixc, bench } = Lab.k9, { wall, txt } = Lab.kb;
const BK = [[0, 0], [1.2, 0], [1.3, 0.1], [1.3, 2.6], [1.38, 2.7]];



/* ---------- Di truyền học người ---------- */
Lab.register({
  id: 'di-truyen-nguoi', subject: 'khtn', group: 'KHTN 9 · Di truyền học với con người', icon: '👪', title: 'Di truyền học người', desc: 'Đọc sơ đồ phả hệ bệnh bạch tạng; một số bệnh, tật di truyền; vì sao cấm kết hôn gần huyết thống',
  build(ctx) {
    const root = ctx.root, P = ctx.panel, hud = ctx.hud, S = { tab: 0, gt: false, k: 0, show: false }, A = { key: '' }, G = new T.Group(); wall(root); root.add(G); const lb = ctx.label('', V(0, 9.0, 0), 'red'); lb.pri = 4;
    const per = (x, y, male, aff, gt) => { const m = M(aff ? 0xe0463a : 0xf2f4fa, 0.6); G.add(male ? Lab.box(0.7, 0.7, 0.2, m, x, y, 0, 0.05) : ball(0.4, m, x, y, 0, 1, 1, 0.3)); if (gt && S.gt) txt(G, gt, x, y - 0.68, 0.36, '#ffd84a'); }, ln = (a, b) => stick(G, V(a[0], a[1], -0.1), V(b[0], b[1], -0.1), 0.025, basic(0xb8c0d8));
    const fam = (xf, xm, y, kids, yk) => { ln([xf, y], [xm, y]); const mx = (xf + xm) / 2; ln([mx, y], [mx, y - 0.85]); const xs = kids.map(k => k[0]); ln([Math.min(mx, ...xs), y - 0.85], [Math.max(mx, ...xs), y - 0.85]); kids.forEach(k => ln([k[0], y - 0.85], [k[0], yk + 0.4])); };
    const DS = [['Hội chứng Down', 'Thừa một NST số 21 (47 NST). Biểu hiện: cổ ngắn, mắt xếch, lưỡi dày, chậm phát triển trí tuệ.'], ['Hội chứng Turner', 'Nữ chỉ có một NST giới tính X (45 NST). Biểu hiện: lùn, cổ ngắn, tuyến vú không phát triển, thường vô sinh.'], ['Bệnh bạch tạng', 'Do đột biến gene lặn trên NST thường: cơ thể không tổng hợp được sắc tố melanin nên da, tóc trắng, mắt nhạt màu, dễ tổn thương vì ánh nắng.'], ['Câm điếc bẩm sinh', 'Thường do đột biến gene lặn; cũng có thể do tác nhân gây hại trong thai kì. Trẻ không nghe được nên không học nói được.'], ['Hở khe môi, hàm', 'Tật di truyền: môi trên hoặc vòm miệng không liền. Có thể phẫu thuật chỉnh hình sớm.'], ['Dính ngón tay', 'Tật di truyền: hai hay nhiều ngón tay (chân) dính nhau; tật thừa ngón cũng thuộc nhóm này.']];
    function scene() { Lab.clearGroup(G); G.position.y = S.tab === 2 ? 0.6 : 0;
      if (S.tab === 0) { per(-2, 7.0, 1, 0, 'Aa'); per(0, 7.0, 0, 0, 'Aa'); fam(-2, 0, 7.0, [[-4, 0], [-1, 0], [1.4, 0]], 5.0); per(-4, 5.0, 0, 0, 'A–'); per(-1, 5.0, 1, 1, 'aa'); per(1.4, 5.0, 0, 0, 'Aa'); per(3.4, 5.0, 1, 0, 'Aa'); fam(1.4, 3.4, 5.0, [[1.4, 0], [3.4, 0]], 3.0); per(1.4, 3.0, 1, 0, 'A–'); per(3.4, 3.0, 0, 1, 'aa'); ['I', 'II', 'III'].forEach((t, i) => txt(G, t, -6.4, 7.0 - i * 2, 0.5, '#ffd84a')); txt(G, '□ nam   ○ nữ   tô đỏ: mắc bệnh', 6.0, 7.6, 0.4, '#cfd6ea'); }
      else if (S.tab === 1) { txt(G, DS[S.k][0], 0, 6.4, 0.8, '#ffd84a'); const dn = S.k === 0, tn = S.k === 1; if (dn || tn) (dn ? [-0.6, 0, 0.6] : [0]).forEach((o, i) => G.add(Lab.box(0.26, dn ? 1.3 : 2.2, 0.26, M([0xe0564a, 0x4a8fe0, 0xffb040][i], 0.5), o, 4.4, 0, 0.12))); else txt(G, S.k < 4 ? 'aa' : 'tật bẩm sinh', 0, 4.6, 0.7); txt(G, dn ? 'ba NST số 21 (bình thường: hai)' : tn ? 'chỉ có một NST giới tính X' : S.k < 4 ? 'đồng hợp lặn' : 'khiếm khuyết hình thái', 0, dn || tn ? 3.0 : 3.6, 0.42, '#cfd6ea'); }
      else { per(-1, 7.4, 1, 0, 'Aa'); per(1, 7.4, 0, 0, 'AA'); fam(-1, 1, 7.4, [[-3, 0], [3, 0]], 5.8); per(-5, 5.8, 1, 0, 'AA'); per(-3, 5.8, 0, 0, 'Aa'); per(3, 5.8, 1, 0, 'Aa'); per(5, 5.8, 0, 0, 'AA'); fam(-5, -3, 5.8, [[-2, 0]], 4.2); fam(5, 3, 5.8, [[2, 0]], 4.2); per(-2, 4.2, 1, 0, 'Aa'); per(2, 4.2, 0, 0, 'Aa'); ln([-2, 4.26], [2, 4.26]); ln([-2, 4.14], [2, 4.14]); ln([0, 4.14], [0, 3.3]); per(0, 2.95, 1, 1, 'aa'); txt(G, 'anh em họ kết hôn', 0, 4.75, 0.32, '#cfd6ea'); }
    }
    function paint() {
      const tb = tabs(S, ['Phả hệ', 'Bệnh và tật di truyền', 'Kết hôn gần'], () => { S.gt = false; }), gb = [[S.gt ? 'Ẩn kiểu gene' : '🔍 Hiện kiểu gene', () => S.gt = !S.gt, 'pri']];
      if (S.tab === 0) lead(hud, paint, S, tb, 'Sơ đồ phả hệ một gia đình có người mắc bệnh bạch tạng', 'Ở người không thể làm thí nghiệm lai, nên người ta theo dõi tính trạng qua nhiều thế hệ bằng <b>phả hệ</b>. <b>Dự đoán: bệnh do allele trội hay lặn quy định? Dựa vào đâu? Kiểu gene của cặp vợ chồng thế hệ I là gì?</b>',
        'Bố mẹ (thế hệ I) đều bình thường nhưng sinh con mắc bệnh → bệnh do <b>allele lặn</b> (a); bố mẹ đều mang gene bệnh ở trạng thái dị hợp <b>Aa</b>, con mắc bệnh là <b>aa</b>. Bệnh gặp ở cả nam và nữ → gene nằm trên NST thường. Xác suất mỗi lần sinh con mắc bệnh của cặp Aa × Aa là 1/4. Một số <b>tính trạng ở người</b>: màu da, màu mắt, dạng tóc, nhóm máu, thuận tay phải/trái, dái tai rời/dính.', gb);
      else if (S.tab === 1) lead(hud, paint, S, tb.concat(['|'], DS.map((d, k) => [d[0].replace('Hội chứng ', '').replace('Bệnh ', ''), () => { S.k = k; S.show = false; }, S.k === k ? 'on' : ''])), DS[S.k][0], '<b>Dự đoán: nguyên nhân là đột biến gene hay đột biến nhiễm sắc thể? Biểu hiện thế nào?</b>',
        DS[S.k][1] + ' <b>Bệnh di truyền</b> là rối loạn sinh lí bẩm sinh, <b>tật di truyền</b> là khiếm khuyết về hình thái bẩm sinh; đều do đột biến gene hoặc đột biến NST. <b>Tác nhân</b>: chất phóng xạ (vụ nổ, thử vũ khí hạt nhân), hóa chất công nghiệp, thuốc trừ sâu, thuốc diệt cỏ, chất độc da cam/dioxin. Hạn chế: bảo vệ môi trường, dùng hóa chất đúng cách, tư vấn di truyền và sàng lọc trước sinh.', []);
      else lead(hud, paint, S, tb, 'Hai anh em họ cùng mang một allele bệnh từ ông bà', 'Ông (thế hệ I) mang một allele lặn gây bệnh (Aa) nhưng không biểu hiện. <b>Dự đoán: vì sao con của hai anh em họ có nguy cơ mắc bệnh di truyền cao hơn con của hai người không có họ hàng?</b>',
        'Những người cùng huyết thống dễ <b>cùng mang một allele lặn gây bệnh</b> nhận từ tổ tiên chung. Khi họ kết hôn (Aa × Aa), allele lặn có cơ hội gặp nhau ở trạng thái đồng hợp aa và biểu hiện thành bệnh (xác suất 1/4 mỗi lần sinh). Vì vậy Luật Hôn nhân và gia đình <b>cấm kết hôn giữa những người có họ trong phạm vi ba đời</b>. Luật cũng quy định tuổi kết hôn: nam từ đủ 20 tuổi, nữ từ đủ 18 tuổi; phụ nữ không nên sinh con khi quá trẻ hoặc ngoài 35 tuổi (nguy cơ Down tăng). Lựa chọn giới tính thai nhi bị pháp luật cấm vì gây mất cân bằng giới tính.', gb);
    }
    ctx.view([0, 5.6, 23], [0, 4.4, 0], { min: 6, max: 60 });
    ui.title(P, 'Di truyền học với con người', 'KHTN 9 · Di truyền học với con người');
    ui.p(P, 'Kí hiệu phả hệ: hình vuông là nam, hình tròn là nữ; tô đỏ là người mắc bệnh; đường ngang nối vợ chồng, đường dọc nối với các con.');
    Lab.details(P, ANS, 'Phả hệ: bệnh do allele lặn trên NST thường; I: Aa × Aa; người bệnh: aa.<br>Down: 3 NST số 21. Turner: XO. Bạch tạng, câm điếc bẩm sinh: thường do gene lặn.<br>Kết hôn gần làm tăng khả năng đồng hợp lặn aa.');
    paint();
    return { hudOnly: true, update() { const key = [S.tab, S.gt, S.k].join('|'); if (key !== A.key) { A.key = key; scene(); } lb.el.textContent = S.tab === 0 ? 'Bố mẹ bình thường sinh con mắc bệnh → allele bệnh là lặn' : S.tab === 1 ? DS[S.k][0] : 'Kết hôn gần huyết thống → tăng nguy cơ đồng hợp lặn aa'; } };
  },
});

})();
