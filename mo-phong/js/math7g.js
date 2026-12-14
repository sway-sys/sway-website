/* Toán 7 – tia phân giác của một góc, đường trung trực của đoạn thẳng, dãy tỉ số bằng nhau */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc, arc, len } = Lab.km, { sim } = Lab.km7, { rmark } = Lab.km9.geo, D2R = Math.PI / 180;
const FY = 'rgba(255,216,74,.35)', FB = 'rgba(111,182,255,.35)';

/* ---------- Tia phân giác của một góc ---------- */
sim('tia-phan-giac', 'Góc và đường thẳng song song', '✂️', 'Tia phân giác của một góc', 'Xoay tia Oz nằm trong góc xOy: khi hai góc xOz và zOy bằng nhau thì Oz là tia phân giác, mỗi góc bằng nửa góc xOy', E => {
  const { S, x } = E; Object.assign(S, { a: 110, z: 40, ms: 0 }); const O = [240, 460], P = (g, r) => [O[0] + r * Math.cos(g * D2R), O[1] - r * Math.sin(g * D2R)], zz = () => Math.min(S.z, S.a - 5);
  return { tt: 'Tia Oz ở đâu thì chia góc xOy thành hai góc bằng nhau?',
    q: () => `Cho góc xOy bằng ${S.a}°. Tia Oz nằm giữa hai tia Ox và Oy. <b>Dự đoán: phải đặt tia Oz ở đâu để hai góc xOz và zOy bằng nhau? Khi đó mỗi góc bằng bao nhiêu độ?</b>`,
    c: () => { const z = zz(), ok = z * 2 === S.a; return `Hiện góc xOz = ${z}°, góc zOy = ${S.a - z}°: ${ok ? 'hai góc <b>bằng nhau</b>, Oz là <b>tia phân giác</b> của góc xOy' : 'hai góc <b>chưa bằng nhau</b> nên Oz chưa phải là tia phân giác'}. Tia phân giác của một góc là tia nằm giữa hai cạnh của góc và tạo với hai cạnh ấy hai góc bằng nhau; khi đó góc xOz = góc zOy = ${S.a}° : 2 = <b>${fm(S.a / 2)}°</b>. Gấp tờ giấy sao cho cạnh Ox trùng lên cạnh Oy, nếp gấp chính là tia phân giác.`; },
    btns: () => [[S.ms ? '🙈 Ẩn số đo' : '📐 Đo hai góc', () => { S.ms = 1 - S.ms; }, 'pri'], ['✂ Đặt Oz chia đôi góc', () => { S.z = S.a / 2; }]],
    extra: () => [E.sl('Góc xOy', 40, 150, 10, 'a', v => v + '°'), E.sl('Xoay tia Oz', 5, 145, 5, 'z', () => '')],
    top: () => { const z = zz(), on = S.ms || S.show; return `Góc xOy = ${S.a}°` + (on ? ` · xOz = ${z}° · zOy = ${S.a - z}°` + (z * 2 === S.a ? ' · Oz là tia phân giác' : '') : ''); },
    draw() { const z = zz(), on = S.ms || S.show, ok = z * 2 === S.a; arc(x, O, P(0, 10), P(z, 10), 110, C.y, FY); arc(x, O, P(z, 10), P(S.a, 10), 90, C.b, FB);
      sg(x, O, P(0, 640), C.w, 5); sg(x, O, P(S.a, 420), C.w, 5); sg(x, O, P(z, 480), ok ? C.g : C.r, 5); dot(x, O, 8, C.w);
      tx(x, 'O', O[0] - 28, O[1] + 24, 30, C.w, 'center', 800); tx(x, 'x', P(0, 664)[0], O[1], 30, C.w, 'center', 700); const py = P(S.a, 446), pz = P(z, 506); tx(x, 'y', py[0], py[1], 30, C.w, 'center', 700); tx(x, 'z', pz[0], pz[1], 30, ok ? C.g : C.r, 'center', 700);
      const l1 = P(z / 2, 150), l2 = P((z + S.a) / 2, 132); tx(x, on ? z + '°' : '?', l1[0], l1[1], 28, C.y, 'center', 800); tx(x, on ? S.a - z + '°' : '?', l2[0], l2[1], 28, C.b, 'center', 800);
      const L = 960; tx(x, `Góc xOy = ${S.a}°`, L, 150, 32, C.w, 'left', 800); tx(x, 'Góc xOz = ' + (on ? z + '°' : '?'), L, 206, 32, C.y, 'left', 800); tx(x, 'Góc zOy = ' + (on ? S.a - z + '°' : '?'), L, 262, 32, C.b, 'left', 800); if (on) tx(x, ok ? '✔ Oz là tia phân giác' : '✘ Oz chưa là tia phân giác', L, 340, 30, ok ? C.g : C.r, 'left', 800); },
    p: 'Tia phân giác của một góc là tia xuất phát từ đỉnh, nằm giữa hai cạnh của góc và tạo với hai cạnh ấy hai góc bằng nhau. Mỗi góc chỉ có một tia phân giác.',
    ans: 'Góc xOy = 110° thì tia phân giác Oz tạo với mỗi cạnh một góc 55°.' };
});

/* ---------- Đường trung trực của một đoạn thẳng ---------- */
sim('duong-trung-truc', 'Quan hệ giữa các yếu tố trong tam giác', '⚖️', 'Đường trung trực của đoạn thẳng', 'Di chuyển điểm M và đo MA, MB: M cách đều hai đầu đoạn thẳng AB đúng khi M nằm trên đường thẳng vuông góc với AB tại trung điểm', E => {
  const { S, x } = E; Object.assign(S, { mx: 350, my: 160, ms: 0 }); let tr = []; const A = [250, 420], B = [750, 420], I = [500, 420];
  return { tt: 'Những điểm nào cách đều hai đầu đoạn thẳng AB?',
    q: () => 'Hai ngôi nhà ở A và B cách nhau 10 đơn vị. Cần đặt một trạm M <b>cách đều</b> hai nhà. <b>Dự đoán: ngoài trung điểm của AB, còn những vị trí nào khác của M có MA = MB? Các vị trí đó nằm trên đường nào?</b>',
    c: () => { const Mp = [S.mx, 420 - S.my], a = len(Mp, A) / 50, b = len(Mp, B) / 50; return `Hiện MA ≈ ${fm(a, 1)}, MB ≈ ${fm(b, 1)}: ${S.mx === 500 ? '<b>MA = MB</b>, vì M nằm trên đường thẳng d' : 'M lệch về phía ' + (S.mx < 500 ? 'A nên MA &lt; MB' : 'B nên MB &lt; MA')}. Mọi điểm cách đều A và B đều nằm trên đường thẳng d <b>vuông góc với AB tại trung điểm I</b>; đó là <b>đường trung trực</b> của đoạn thẳng AB. Ngược lại, điểm nào nằm trên đường trung trực thì cách đều hai đầu đoạn thẳng (hai tam giác vuông MIA và MIB bằng nhau).`; },
    btns: () => [[S.ms ? '🙈 Ẩn số đo' : '📏 Đo MA và MB', () => { S.ms = 1 - S.ms; }, 'pri'], ['📍 Đưa M về vị trí cách đều', () => { S.mx = 500; }], ['↺ Xoá dấu vết', () => { tr = []; }]],
    extra: () => [E.sl('M sang trái, sang phải', 200, 800, 25, 'mx', () => ''), E.sl('M lên, xuống', 0, 320, 20, 'my', () => '')],
    top: () => { const Mp = [S.mx, 420 - S.my], on = S.ms || S.show; return on ? `MA ≈ ${fm(len(Mp, A) / 50, 1)} · MB ≈ ${fm(len(Mp, B) / 50, 1)}` + (S.mx === 500 ? ' · M cách đều A và B' : '') : 'MA = ? · MB = ?'; },
    draw() { const Mp = [S.mx, 420 - S.my], on = S.ms || S.show, eq = S.mx === 500; if (eq && !tr.some(p => p[1] === Mp[1])) tr.push(Mp.slice());
      if (S.show) { sg(x, [500, 60], [500, 540], C.g, 4, [12, 8]); tx(x, 'd', 524, 76, 30, C.g, 'center', 700); rmark(x, I, B, [500, 380], 20, C.g); }
      sg(x, A, B, C.w, 6); tr.forEach(p => dot(x, p, 7, C.g)); sg(x, Mp, A, C.y, 4); sg(x, Mp, B, C.b, 4); dot(x, A, 10, C.w); dot(x, B, 10, C.w); dot(x, I, 7, C.d); dot(x, Mp, 12, eq ? C.g : C.r);
      tx(x, 'A', A[0] - 28, A[1] + 28, 30, C.w, 'center', 800); tx(x, 'B', B[0] + 28, B[1] + 28, 30, C.w, 'center', 800); tx(x, 'I', I[0] + 22, I[1] + 28, 26, C.d, 'center', 700); tx(x, 'M', Mp[0] + 26, Mp[1] - 26, 30, eq ? C.g : C.r, 'center', 800);
      const L = 960; tx(x, 'AB = 10', L, 150, 30, C.w, 'left', 800); tx(x, 'MA = ' + (on ? '≈ ' + fm(len(Mp, A) / 50, 1) : '?'), L, 206, 32, C.y, 'left', 800); tx(x, 'MB = ' + (on ? '≈ ' + fm(len(Mp, B) / 50, 1) : '?'), L, 262, 32, C.b, 'left', 800); if (on) tx(x, eq ? '✔ MA = MB' : '✘ MA ≠ MB', L, 340, 32, eq ? C.g : C.r, 'left', 800); tx(x, 'Chấm xanh: các vị trí cách đều đã tìm được', L, 420, 20, C.d, 'left'); },
    p: 'Đường trung trực của một đoạn thẳng là đường thẳng vuông góc với đoạn thẳng ấy tại trung điểm của nó. Điểm nằm trên đường trung trực thì cách đều hai đầu đoạn thẳng, và ngược lại.',
    ans: 'Các điểm cách đều A và B nằm trên đường thẳng d vuông góc với AB tại trung điểm I.' };
});

/* ---------- Dãy tỉ số bằng nhau: chia một số theo tỉ lệ ---------- */
sim('day-ti-so-bang-nhau', 'Tỉ lệ thuận – Tỉ lệ nghịch', '🍬', 'Chia theo tỉ lệ', 'Chia một số kẹo cho ba bạn theo tỉ lệ cho trước: gộp tất cả thành các phần bằng nhau, tìm giá trị một phần rồi suy ra phần của từng bạn', E => {
  const { S, x } = E; Object.assign(S, { a: 2, b: 3, c: 5, st: 0 }); const NM = ['An', 'Bình', 'Chi'], CL = [C.b, C.y, C.g], K = 6, X0 = 90, W = 880;
  const ps = () => [S.a, S.b, S.c], sum = () => S.a + S.b + S.c;
  return { tt: () => `Chia ${sum() * K} viên kẹo theo tỉ lệ ${ps().join(' : ')}`,
    q: () => `Ba bạn An, Bình, Chi chia nhau ${sum() * K} viên kẹo theo tỉ lệ ${ps().join(' : ')}. <b>Dự đoán: mỗi bạn được bao nhiêu viên? Làm thế nào để tìm được mà không phải thử từng số?</b>`,
    c: () => { const p = ps(), n = sum(); return `Coi số kẹo của An là ${p[0]} phần, Bình ${p[1]} phần, Chi ${p[2]} phần: tất cả ${n} phần bằng nhau. Một phần là ${n * K} : ${n} = <b>${K} viên</b>. Vậy An được ${p[0]} · ${K} = <b>${p[0] * K}</b>, Bình ${p[1] * K}, Chi ${p[2] * K} viên. Viết bằng <b>dãy tỉ số bằng nhau</b>: x/${p[0]} = y/${p[1]} = z/${p[2]} = (x + y + z)/(${p.join(' + ')}) = ${n * K}/${n} = ${K}.`; },
    btns: () => [[['▶ Gộp thành các phần bằng nhau', '▶ Tìm giá trị một phần', '▶ Tính phần của mỗi bạn', '✔ Đã chia xong'][S.st], () => { if (S.st < 3) S.st++; }, 'pri'], ['↺ Chia lại từ đầu', () => { S.st = 0; }]],
    extra: () => [E.sl('Phần của An', 1, 5, 1, 'a', v => v + ' phần'), E.sl('Phần của Bình', 1, 5, 1, 'b', v => v + ' phần'), E.sl('Phần của Chi', 1, 5, 1, 'c', v => v + ' phần')],
    top: () => `${sum() * K} viên · tỉ lệ ${ps().join(' : ')}` + (S.st >= 3 || S.show ? ` · An ${S.a * K}, Bình ${S.b * K}, Chi ${S.c * K}` : ''),
    draw() { const p = ps(), n = sum(), u = W / n, s = S.show ? 3 : S.st; let i0 = 0; tx(x, `Tổng: ${n * K} viên kẹo`, X0, 90, 32, C.w, 'left', 800);
      rc(x, X0, 140, W, 90, 'rgba(255,255,255,.08)', C.w, 4);
      p.forEach((v, j) => { if (s >= 1) { rc(x, X0 + i0 * u, 140, v * u, 90, CL[j], null); for (let i = 0; i < v; i++) { rc(x, X0 + (i0 + i) * u, 140, u, 90, null, C.k, 3); if (s >= 2) tx(x, String(K), X0 + (i0 + i + 0.5) * u, 185, 28, C.k, 'center', 800); } }
        const cx = X0 + (i0 + v / 2) * u; tx(x, NM[j], cx, 262, 28, CL[j], 'center', 800); tx(x, v + ' phần', cx, 298, 24, C.d, 'center'); tx(x, s >= 3 ? v * K + ' viên' : '? viên', cx, 350, 34, CL[j], 'center', 800); i0 += v; });
      const L = 1010; if (s >= 1) tx(x, `Tất cả: ${n} phần`, L, 150, 28, C.w, 'left', 700); if (s >= 2) { tx(x, `Một phần:`, L, 210, 28, C.w, 'left', 700); tx(x, `${n * K} : ${n} = ${K} viên`, L, 250, 30, C.y, 'left', 800); }
      if (S.show) tx(x, `x/${p[0]} = y/${p[1]} = z/${p[2]} = ${n * K}/${n} = ${K}`, X0, 450, 36, C.w, 'left', 800); },
    p: 'Tính chất của dãy tỉ số bằng nhau: nếu a/b = c/d = e/f thì mỗi tỉ số đó bằng (a + c + e)/(b + d + f). Bài toán chia một số thành các phần tỉ lệ với các số cho trước dùng tính chất này.',
    ans: 'Chia 60 viên theo tỉ lệ 2 : 3 : 5: một phần là 60 : 10 = 6 viên; An 12, Bình 18, Chi 30 viên.' };
});
})();
