/* Toán 7 – các yêu cầu cần đạt còn thiếu sau khi đối chiếu Chương trình 2018 (Thông tư 32/2018/TT-BGDĐT):
   nhân chia số hữu tỉ, quy tắc chuyển vế, số thập phân vô hạn tuần hoàn, cộng trừ đa thức một biến,
   chứng minh định lí, cạnh và góc đối diện, thu thập và phân loại dữ liệu */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, pg, sg, dot, rc, arc, len, ang, ease } = Lab.km, { sim } = Lab.km7, D2R = Math.PI / 180;
const gcd = (a, b) => b ? gcd(b, a % b) : a, fr = (a, b) => { const g = gcd(a, b); return b / g === 1 ? String(a / g) : a / g + '/' + b / g; };

/* ---------- Nhân, chia hai số hữu tỉ: mô hình diện tích ---------- */
sim('nhan-chia-so-huu-ti', 'Số hữu tỉ – Số thực', '✖️', 'Nhân, chia số hữu tỉ', 'Tô a/b của hình vuông đơn vị rồi lấy c/d của phần đã tô: phần tô hai lần chính là tích hai phân số, đếm ô để thấy tử nhân tử, mẫu nhân mẫu', E => {
  const { S, x } = E; Object.assign(S, { a: 2, b: 3, c: 3, m: 4, st: 0 }); const O = [110, 90], W = 400;
  const A = () => Math.min(S.a, S.b), Cc = () => Math.min(S.c, S.m);
  return { tt: () => `${A()}/${S.b} · ${Cc()}/${S.m} bằng bao nhiêu?`,
    q: () => `Một mảnh vườn hình vuông. Tô ${A()}/${S.b} mảnh vườn, rồi lấy ${Cc()}/${S.m} của phần vừa tô. <b>Dự đoán: phần lấy được bằng mấy phần của cả mảnh vườn? Tử và mẫu của kết quả được tính từ đâu?</b>`,
    c: () => { const a = A(), c = Cc(), b = S.b, m = S.m; return `Hình vuông được chia thành ${b} · ${m} = <b>${b * m} ô</b> bằng nhau; phần tô hai lần gồm ${a} · ${c} = <b>${a * c} ô</b>. Vậy ${a}/${b} · ${c}/${m} = ${a * c}/${b * m}${fr(a * c, b * m) !== a * c + '/' + b * m ? ' = <b>' + fr(a * c, b * m) + '</b>' : ''}: nhân tử với tử, mẫu với mẫu. Phép chia là phép nhân với số nghịch đảo: ${a}/${b} : ${c}/${m} = ${a}/${b} · ${m}/${c} = <b>${fr(a * m, b * c)}</b>. Với số hữu tỉ âm, tính như trên rồi đặt dấu: hai số cùng dấu cho kết quả dương, khác dấu cho kết quả âm.`; },
    btns: () => [[['▶ Tô phân số thứ nhất', '▶ Lấy phân số thứ hai của phần đã tô', '✔ Đã tô xong'][S.st], () => { if (S.st < 2) S.st++; }, 'pri'], ['↺ Tô lại từ đầu', () => { S.st = 0; }]],
    extra: () => [E.sl('Phân số thứ nhất: tử', 1, 5, 1, 'a', () => A() + '/' + S.b), E.sl('Phân số thứ nhất: mẫu', 2, 5, 1, 'b', () => ''), E.sl('Phân số thứ hai: tử', 1, 5, 1, 'c', () => Cc() + '/' + S.m), E.sl('Phân số thứ hai: mẫu', 2, 5, 1, 'm', () => '')],
    top: () => `${A()}/${S.b} · ${Cc()}/${S.m} = ` + (S.st >= 2 || S.show ? A() * Cc() + '/' + S.b * S.m : '?'),
    draw() { const a = A(), c = Cc(), b = S.b, m = S.m, s = S.show ? 2 : S.st, cw = W / b, rh = W / m;
      if (s >= 1) rc(x, O[0], O[1], a * cw, W, 'rgba(255,216,74,.45)', null); if (s >= 2) { rc(x, O[0], O[1], W, c * rh, 'rgba(111,182,255,.35)', null); rc(x, O[0], O[1], a * cw, c * rh, 'rgba(95,208,138,.75)', null); }
      for (let i = 1; i < b; i++) sg(x, [O[0] + i * cw, O[1]], [O[0] + i * cw, O[1] + W], C.w, 2); if (s >= 2) for (let j = 1; j < m; j++) sg(x, [O[0], O[1] + j * rh], [O[0] + W, O[1] + j * rh], C.w, 2);
      rc(x, O[0], O[1], W, W, null, C.w, 4); if (s >= 1) tx(x, `${a}/${b}`, O[0] + a * cw / 2, O[1] + W + 34, 30, C.y, 'center', 800); if (s >= 2) tx(x, `${c}/${m}`, O[0] - 44, O[1] + c * rh / 2, 30, C.b, 'center', 800);
      const L = 640; tx(x, `${a}/${b} · ${c}/${m} = ?`, L, 130, 40, C.w, 'left', 800);
      if (s >= 1) tx(x, `Vàng: ${a}/${b} hình vuông`, L, 210, 28, C.y, 'left', 700);
      if (s >= 2) { tx(x, `Xanh lá: ${c}/${m} của phần vàng`, L, 254, 28, C.g, 'left', 700); tx(x, `Cả hình: ${b} · ${m} = ${b * m} ô`, L, 320, 28, C.w, 'left'); tx(x, `Xanh lá: ${a} · ${c} = ${a * c} ô`, L, 362, 28, C.w, 'left'); tx(x, `Tích: ${a * c}/${b * m}`, L, 430, 40, C.g, 'left', 800); } },
    p: 'Muốn nhân hai số hữu tỉ, ta viết chúng dưới dạng phân số rồi nhân tử với tử, mẫu với mẫu. Muốn chia cho một số hữu tỉ khác 0, ta nhân với số nghịch đảo của số đó.',
    ans: '2/3 · 3/4 = 6/12 = 1/2.<br>2/3 : 3/4 = 2/3 · 4/3 = 8/9.' };
});

/* ---------- Quy tắc chuyển vế: cái cân thăng bằng ---------- */
sim('quy-tac-chuyen-ve', 'Số hữu tỉ – Số thực', '⚖️', 'Quy tắc chuyển vế', 'Đẳng thức x + a = b như một cái cân thăng bằng: bớt a quả cân ở một đĩa thì cân lệch, bớt ở cả hai đĩa thì cân vẫn thăng bằng và tìm được x', E => {
  const { S, x } = E; Object.assign(S, { a: 3, b: 8, l: 0, r: 0 }); const A = { t: 0, to: 0 }, P = [420, 210], H = 250;
  const bb = () => Math.max(S.b, S.a + 1), tgt = () => { const d = (S.l ? S.a : 0) - (S.r ? S.a : 0); return Math.max(-1, Math.min(1, d / 4)) * 0.22; };
  return { tt: () => `Tìm x biết x + ${S.a} = ${bb()}`,
    q: () => `Đĩa trái có một hộp nặng x và ${S.a} quả cân; đĩa phải có ${bb()} quả cân; cân thăng bằng. <b>Dự đoán: nếu chỉ bớt ${S.a} quả cân ở đĩa trái thì cân thế nào? Phải làm gì để cân vẫn thăng bằng mà đĩa trái chỉ còn hộp x?</b>`,
    c: () => `Chỉ bớt ở một đĩa thì cân <b>lệch</b>. Bớt ${S.a} quả cân ở <b>cả hai đĩa</b> thì cân vẫn thăng bằng: x = ${bb()} − ${S.a} = <b>${bb() - S.a}</b>. Viết bằng đẳng thức: x + ${S.a} = ${bb()} ⟹ x = ${bb()} − ${S.a}. Số hạng +${S.a} ở vế trái đã “chuyển” sang vế phải và <b>đổi dấu</b> thành −${S.a}. Đó là <b>quy tắc chuyển vế</b>: khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải đổi dấu số hạng đó.`,
    btns: () => [[S.l ? `↩ Trả ${S.a} quả về đĩa trái` : `➖ Bớt ${S.a} quả ở đĩa trái`, () => { S.l = 1 - S.l; }, 'pri'], [S.r ? `↩ Trả ${S.a} quả về đĩa phải` : `➖ Bớt ${S.a} quả ở đĩa phải`, () => { S.r = 1 - S.r; }, 'pri'], ['↺ Đặt lại', () => { S.l = S.r = 0; }]],
    extra: () => [E.sl('Số a', 1, 5, 1, 'a', v => String(v)), E.sl('Số b', 6, 10, 1, 'b', v => String(v))],
    top: () => `x + ${S.a} = ${bb()}` + (S.l && S.r ? ` ⟹ x = ${bb()} − ${S.a}` + (S.show ? ' = ' + (bb() - S.a) : '') : S.l !== S.r ? ' · cân lệch' : ''),
    tick(dt) { A.to = tgt(); const m = ease(A, 't', A.to, dt, 0.5); if (!m && A._p !== A.t) { A._p = A.t; E.paint(); } return m; },
    draw() { const th = A.t, cs = Math.cos(th), sn = Math.sin(th), eL = [P[0] - H * cs, P[1] - H * sn], eR = [P[0] + H * cs, P[1] + H * sn];
      pg(x, [[P[0], P[1]], [P[0] - 60, 520], [P[0] + 60, 520]], 'rgba(255,255,255,.12)', C.w, 3); sg(x, eL, eR, C.w, 8); dot(x, P, 10, C.w);
      const pan = (e, n, box) => { const py = e[1] + 170; sg(x, e, [e[0] - 110, py], C.d, 2); sg(x, e, [e[0] + 110, py], C.d, 2); sg(x, [e[0] - 130, py], [e[0] + 130, py], C.w, 6);
        let k0 = 0; if (box) { rc(x, e[0] - 120, py - 64, 60, 60, 'rgba(111,182,255,.55)', C.w, 3); tx(x, 'x', e[0] - 90, py - 34, 30, C.w, 'center', 800); k0 = 1; }
        for (let i = 0; i < n; i++) { const col = i % 5, row = Math.floor(i / 5); dot(x, [e[0] - 120 + (box ? 84 : 18) + col * (box ? 32 : 46), py - 18 - row * 34], 14, C.y); } };
      pan(eL, S.l ? 0 : S.a, true); pan(eR, bb() - (S.r ? S.a : 0), false);
      const L = 880, ok = S.l === S.r; tx(x, `x + ${S.a} = ${bb()}`, L, 130, 40, C.w, 'left', 800);
      tx(x, 'Đĩa trái: x' + (S.l ? '' : ' + ' + S.a), L, 210, 28, C.b, 'left', 700); tx(x, 'Đĩa phải: ' + (S.r ? `${bb()} − ${S.a}` : bb()), L, 252, 28, C.y, 'left', 700);
      tx(x, ok ? '✔ Cân thăng bằng' : '✘ Cân lệch', L, 320, 30, ok ? C.g : C.r, 'left', 800); if (S.l && S.r) tx(x, `x = ${bb()} − ${S.a}` + (S.show ? ' = ' + (bb() - S.a) : ''), L, 400, 40, C.g, 'left', 800); },
    p: 'Khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải đổi dấu số hạng đó: dấu “+” thành dấu “−” và dấu “−” thành dấu “+”. Quy tắc dấu ngoặc: bỏ ngoặc có dấu “−” đằng trước thì đổi dấu mọi số hạng trong ngoặc.',
    ans: 'x + 3 = 8 ⟹ x = 8 − 3 = 5.' };
});

/* ---------- Số thập phân hữu hạn và vô hạn tuần hoàn ---------- */
sim('so-thap-phan-tuan-hoan', 'Số hữu tỉ – Số thực', '🔁', 'Số thập phân vô hạn tuần hoàn', 'Chia tử cho mẫu từng chữ số một và theo dõi số dư: dư 0 thì phép chia dừng, số dư lặp lại thì các chữ số của thương lặp lại mãi', E => {
  const { S, x } = E; Object.assign(S, { a: 1, b: 7, st: 0, key: '' });
  const run = () => { const b = S.b, r0 = S.a % b, st = []; let r = r0, end = '', rep = -1; const seen = { [r0]: 0 };
    for (let i = 0; i < 12 && !end; i++) { const dg = Math.floor(r * 10 / b), r2 = r * 10 % b; st.push({ r, dg, r2 }); if (r2 === 0) end = 'huu'; else if (seen[r2] !== undefined) { end = 'th'; rep = seen[r2]; } else seen[r2] = i + 1; r = r2; }
    return { q0: Math.floor(S.a / b), st, end: r0 === 0 ? 'ng' : end, rep }; };
  const dec = (R, n) => R.q0 + (n ? ',' + R.st.slice(0, n).map(s => s.dg).join('') : '');
  return { tt: () => `Viết ${S.a}/${S.b} dưới dạng số thập phân`,
    q: () => `Đặt tính chia ${S.a} cho ${S.b}, mỗi lần bấm chia thêm một chữ số. <b>Dự đoán: phép chia này có dừng lại không? Nếu không dừng thì các chữ số của thương có quy luật gì? Vì sao?</b>`,
    c: () => { const R = run(), n = R.st.length; return R.end === 'ng' ? `${S.a} chia hết cho ${S.b}: thương là số nguyên <b>${R.q0}</b>.` : R.end === 'huu' ? `Sau ${n} chữ số thì số dư bằng <b>0</b>, phép chia dừng: ${S.a}/${S.b} = <b>${dec(R, n)}</b> là <b>số thập phân hữu hạn</b>. Điều này xảy ra khi mẫu của phân số tối giản chỉ có ước nguyên tố 2 và 5.` : `Số dư <b>${R.st[n - 1].r2}</b> xuất hiện lần thứ hai, nên từ đây mọi bước chia lặp lại y như trước: ${S.a}/${S.b} = ${R.q0},${R.st.slice(0, R.rep).map(s => s.dg).join('')}<b>(${R.st.slice(R.rep).map(s => s.dg).join('')})</b> là <b>số thập phân vô hạn tuần hoàn</b>, chu kì ${R.st.slice(R.rep).map(s => s.dg).join('')}. Số dư luôn nhỏ hơn ${S.b} nên chỉ có hữu hạn giá trị, sớm muộn cũng phải lặp lại. Mọi số hữu tỉ đều viết được thành số thập phân hữu hạn hoặc vô hạn tuần hoàn.`; },
    btns: () => { const R = run(), done = S.st >= R.st.length; return [[done ? '✔ Đã thấy quy luật' : '▶ Chia thêm một chữ số', () => { if (!done) S.st++; }, 'pri'], ['↺ Chia lại từ đầu', () => { S.st = 0; }]]; },
    extra: () => [E.sl('Tử số', 1, 12, 1, 'a', v => String(v)), E.sl('Mẫu số', 2, 13, 1, 'b', v => String(v))],
    top: () => { const R = run(), n = S.show ? R.st.length : Math.min(S.st, R.st.length); return `${S.a} : ${S.b} = ${dec(R, n)}` + (n >= R.st.length && R.end === 'th' ? '… (lặp lại)' : n < R.st.length ? '…' : ''); },
    draw() { const k = S.a + '/' + S.b; if (S.key !== k) { S.key = k; S.st = 0; } const R = run(), N = R.st.length, n = S.show ? N : Math.min(S.st, N), X0 = 100, CW = 100, fin = n >= N;
      tx(x, `${S.a} : ${S.b} = ${dec(R, n)}` + (fin && R.end !== 'th' ? '' : '…'), X0, 100, 44, C.w, 'left', 800);
      tx(x, `Phần nguyên ${R.q0}, dư ${S.a % S.b}`, X0, 160, 26, C.d, 'left');
      tx(x, 'Số dư', X0 - 10, 248, 22, C.d, 'right'); tx(x, 'Chữ số', X0 - 10, 338, 22, C.d, 'right'); tx(x, 'Dư mới', X0 - 10, 428, 22, C.d, 'right');
      for (let i = 0; i < n; i++) { const s = R.st[i], cx = X0 + 20 + i * CW, hitA = fin && R.end === 'th' && i === R.rep, hitB = fin && R.end === 'th' && i === N - 1, zero = s.r2 === 0;
        rc(x, cx, 220, CW - 14, 56, hitA ? 'rgba(255,110,110,.45)' : 'rgba(255,255,255,.08)', hitA ? C.r : C.d, 2); tx(x, String(s.r), cx + (CW - 14) / 2, 248, 28, C.w, 'center', 700);
        rc(x, cx, 310, CW - 14, 56, fin && R.end === 'th' && i >= R.rep ? 'rgba(255,216,74,.40)' : 'rgba(111,182,255,.30)', C.w, 3); tx(x, String(s.dg), cx + (CW - 14) / 2, 338, 34, C.w, 'center', 800);
        rc(x, cx, 400, CW - 14, 56, hitB ? 'rgba(255,110,110,.45)' : zero ? 'rgba(95,208,138,.45)' : 'rgba(255,255,255,.08)', hitB ? C.r : zero ? C.g : C.d, 2); tx(x, String(s.r2), cx + (CW - 14) / 2, 428, 28, C.w, 'center', 700); }
      if (fin && n) tx(x, R.end === 'huu' ? '✔ Dư 0: phép chia dừng, số thập phân hữu hạn' : R.end === 'th' ? `Số dư ${R.st[N - 1].r2} lặp lại: các chữ số ô vàng lặp mãi` : '', X0, 510, 28, R.end === 'huu' ? C.g : C.y, 'left', 800);
      if (R.end === 'ng') tx(x, 'Chia hết: thương là số nguyên', X0, 250, 30, C.g, 'left', 800); },
    p: 'Mỗi số hữu tỉ được biểu diễn bởi một số thập phân hữu hạn hoặc vô hạn tuần hoàn. Số thập phân vô hạn không tuần hoàn là số vô tỉ.',
    ans: '1/7 = 0,(142857); 1/8 = 0,125; 5/6 = 0,8(3).' };
});

/* ---------- Cộng, trừ đa thức một biến: gộp các mảnh cùng loại ---------- */
sim('cong-tru-da-thuc', 'Biểu thức đại số và đa thức một biến', '🧩', 'Cộng, trừ đa thức một biến', 'Mỗi đa thức là một bộ mảnh x², x và 1: cộng là gộp các mảnh cùng loại, trừ là bớt đi các mảnh cùng loại; mảnh khác loại không gộp được với nhau', E => {
  const { S, x } = E; Object.assign(S, { k: 0, tr: 0, st: 0 }); const DE = [[[2, 3, 4], [1, 2, 1]], [[3, 1, 5], [1, 4, 2]], [[1, 5, 2], [2, 1, 6]]];
  const PS = c => { let s = ''; [['x²', c[0]], ['x', c[1]], ['', c[2]]].forEach(([v, k]) => { if (!k) return; const ab = Math.abs(k), t = (ab === 1 && v ? '' : ab) + v; s += s ? (k < 0 ? ' − ' : ' + ') + t : (k < 0 ? '−' : '') + t; }); return s || '0'; };
  const cur = () => { const [p, q] = DE[S.k]; return { p, q, r: p.map((v, i) => S.tr ? v - q[i] : v + q[i]) }; }, CX = [150, 380, 600];
  const tiles = (c, y, dash) => c.forEach((k, i) => { const neg = k < 0, n = Math.abs(k), fill = neg ? 'rgba(255,110,110,.55)' : ['rgba(111,182,255,.55)', 'rgba(255,216,74,.55)', 'rgba(95,208,138,.6)'][i];
    for (let j = 0; j < n; j++) { const w = i === 0 ? 46 : 16, h = i === 2 ? 16 : 46, px = CX[i] + j * (w + 8), py = y + (i === 2 ? 30 : 0); x.save(); if (dash) x.setLineDash([6, 5]); rc(x, px, py, w, h, fill, neg ? C.r : C.w, 2); x.restore(); } });
  return { tt: () => `(${PS(cur().p)}) ${S.tr ? '−' : '+'} (${PS(cur().q)})`,
    q: () => `P(x) = ${PS(cur().p)} và Q(x) = ${PS(cur().q)}. Ô vuông lớn là x², thanh dài là x, ô vuông nhỏ là 1. <b>Dự đoán: P ${S.tr ? '−' : '+'} Q bằng đa thức nào? Những mảnh nào gộp được với nhau, những mảnh nào không?</b>`,
    c: () => { const { p, q, r } = cur(), o = S.tr ? '−' : '+'; return `Chỉ các mảnh <b>cùng loại</b> (cùng bậc) mới gộp được: x² với x², x với x, số với số. Hệ số: ${p[0]} ${o} ${q[0]} = ${r[0]}; ${p[1]} ${o} ${q[1]} = ${r[1]}; ${p[2]} ${o} ${q[2]} = ${r[2]}. Vậy P ${o} Q = <b>${PS(r)}</b>.` + (S.tr ? ' Trừ Q là bớt đi từng mảnh của Q; khi bỏ ngoặc có dấu “−” đằng trước phải đổi dấu mọi hạng tử. Loại nào không đủ để bớt thì kết quả có hệ số âm (mảnh đỏ).' : ' Một thanh x không thể gộp với một ô x² hay một ô 1, nên kết quả vẫn có ba loại hạng tử.'); },
    btns: () => [[S.st ? '✔ Đã gộp' : (S.tr ? '▶ Bớt các mảnh cùng loại' : '▶ Gộp các mảnh cùng loại'), () => { S.st = 1; }, 'pri'], [S.tr ? '➕ Đổi sang phép cộng' : '➖ Đổi sang phép trừ', () => { S.tr = 1 - S.tr; S.st = 0; S.show = false; }], ['🔄 Đổi đề bài', () => { S.k = (S.k + 1) % DE.length; S.st = 0; S.show = false; }]],
    top: () => `P ${S.tr ? '−' : '+'} Q = ` + (S.st || S.show ? PS(cur().r) : '?'),
    draw() { const { p, q, r } = cur(), on = S.st || S.show, o = S.tr ? '−' : '+';
      ['x²', 'x', '1'].forEach((t, i) => tx(x, 'loại ' + t, CX[i], 70, 22, C.d, 'left')); tx(x, 'P', 90, 128, 34, C.w, 'center', 800); tiles(p, 105, false); tx(x, o, 50, 205, 40, C.y, 'center', 800); tx(x, 'Q', 90, 248, 34, C.w, 'center', 800); tiles(q, 225, S.tr);
      sg(x, [60, 320], [800, 320], C.w, 3); tx(x, '=', 90, 398, 34, C.g, 'center', 800); if (on) { tiles(r, 375, false); r.forEach((k, i) => tx(x, (k < 0 ? '−' : '') + Math.abs(k) + ' mảnh', CX[i], 460, 22, k < 0 ? C.r : C.g, 'left', 700)); } else tx(x, '?', CX[0], 398, 40, C.d, 'left', 800);
      const L = 880; tx(x, 'P = ' + PS(p), L, 128, 30, C.w, 'left', 800); tx(x, 'Q = ' + PS(q), L, 248, 30, C.w, 'left', 800); tx(x, `P ${o} Q = ` + (on ? '' : '?'), L, 380, 30, C.g, 'left', 800); if (on) tx(x, PS(r), L, 426, 34, C.g, 'left', 800); },
    p: 'Để cộng (hay trừ) hai đa thức một biến, ta cộng (hay trừ) các hạng tử cùng bậc với nhau. Có thể đặt tính theo cột dọc sao cho các hạng tử cùng bậc thẳng cột.',
    ans: '(2x² + 3x + 4) + (x² + 2x + 1) = 3x² + 5x + 5.<br>(2x² + 3x + 4) − (x² + 2x + 1) = x² + x + 3.' };
});

/* ---------- Định lí và chứng minh định lí ---------- */
sim('chung-minh-dinh-li', 'Góc và đường thẳng song song', '📜', 'Định lí và chứng minh', 'Từ giả thiết đi đến kết luận bằng từng bước lập luận có căn cứ: chứng minh hai góc đối đỉnh thì bằng nhau, đúng với mọi độ mở của hai đường thẳng', E => {
  const { S, x } = E; Object.assign(S, { a: 50, st: 0 }); const O = [380, 300], P = (g, r) => [O[0] + r * Math.cos(g * D2R), O[1] - r * Math.sin(g * D2R)];
  return { tt: 'Vì sao hai góc đối đỉnh luôn bằng nhau?',
    q: () => 'Đo thì thấy hai góc đối đỉnh bằng nhau, nhưng đo chỉ kiểm tra được vài hình. <b>Dự đoán: dựa vào điều đã biết nào để khẳng định Ô₁ = Ô₃ với mọi cặp đường thẳng cắt nhau, không cần đo?</b>',
    c: () => `<b>Giả thiết:</b> Ô₁ và Ô₃ là hai góc đối đỉnh. <b>Kết luận:</b> Ô₁ = Ô₃. <b>Chứng minh:</b> Ô₁ + Ô₂ = 180° (hai góc kề bù); Ô₃ + Ô₂ = 180° (hai góc kề bù); suy ra Ô₁ = Ô₃ (cùng bằng 180° − Ô₂). Lập luận không dùng số đo cụ thể nào nên đúng với <b>mọi</b> hình: kéo thanh trượt, hai góc đổi nhưng luôn bằng nhau. <b>Định lí</b> là một khẳng định được suy ra từ những khẳng định đã biết là đúng; <b>chứng minh</b> là dùng lập luận để từ giả thiết suy ra kết luận.`,
    btns: () => [[S.st < 3 ? '▶ Bước lập luận tiếp theo' : '✔ Đã chứng minh xong', () => { if (S.st < 3) S.st++; }, 'pri'], ['↺ Lập luận lại từ đầu', () => { S.st = 0; }]],
    extra: () => [E.sl('Xoay một đường thẳng', 30, 150, 5, 'a', () => '')],
    top: () => 'Giả thiết: Ô₁, Ô₃ đối đỉnh · Kết luận: Ô₁ = Ô₃' + (S.st >= 3 || S.show ? ' · đã chứng minh' : ''),
    draw() { const a = S.a, s = S.show ? 3 : S.st, h1 = s === 1 || s === 3, h2 = s === 2 || s === 3;
      arc(x, O, P(0, 10), P(a, 10), 90, C.y, h1 || s === 0 ? 'rgba(255,216,74,.45)' : 'rgba(255,216,74,.15)'); arc(x, O, P(a, 10), P(180, 10), 64, C.b, s === 1 || s === 2 ? 'rgba(111,182,255,.50)' : 'rgba(111,182,255,.15)'); arc(x, O, P(180, 10), P(180 + a, 10), 90, C.g, h2 || s === 0 ? 'rgba(95,208,138,.50)' : 'rgba(95,208,138,.15)');
      sg(x, P(180, 330), P(0, 330), C.w, 5); sg(x, P(180 + a, 270), P(a, 270), C.w, 5); dot(x, O, 8, C.w); tx(x, 'O', O[0] + 6, O[1] + 40, 28, C.w, 'center', 800);
      const l1 = P(a / 2, 124), l2 = P((a + 180) / 2, 98), l3 = P(180 + a / 2, 124); tx(x, '1', l1[0], l1[1], 28, C.y, 'center', 800); tx(x, '2', l2[0], l2[1], 28, C.b, 'center', 800); tx(x, '3', l3[0], l3[1], 28, C.g, 'center', 800);
      const L = 800; tx(x, 'Giả thiết: Ô₁ và Ô₃ đối đỉnh', L, 90, 28, C.w, 'left', 700); tx(x, 'Kết luận: Ô₁ = Ô₃', L, 132, 28, C.w, 'left', 700); sg(x, [L, 164], [1340, 164], C.d, 2); tx(x, 'Chứng minh', L, 200, 24, C.d, 'left');
      if (s >= 1) { tx(x, 'Ô₁ + Ô₂ = 180°', L, 250, 32, C.y, 'left', 800); tx(x, '(hai góc kề bù)', L + 290, 250, 24, C.d, 'left'); }
      if (s >= 2) { tx(x, 'Ô₃ + Ô₂ = 180°', L, 310, 32, C.g, 'left', 800); tx(x, '(hai góc kề bù)', L + 290, 310, 24, C.d, 'left'); }
      if (s >= 3) { tx(x, '⟹ Ô₁ = Ô₃', L, 380, 36, C.w, 'left', 800); tx(x, '(cùng bằng 180° − Ô₂)', L, 424, 24, C.d, 'left'); tx(x, `Hình này: Ô₁ = Ô₃ = ${a}°`, L, 490, 26, C.g, 'left', 700); } },
    p: 'Định lí thường phát biểu dạng “Nếu … thì …”. Phần sau “nếu” là giả thiết, phần sau “thì” là kết luận. Chứng minh định lí là dùng lập luận để từ giả thiết và những khẳng định đúng đã biết suy ra kết luận.',
    ans: 'Ô₁ + Ô₂ = 180°, Ô₃ + Ô₂ = 180° (kề bù) nên Ô₁ = Ô₃.' };
});

/* ---------- Quan hệ giữa cạnh và góc đối diện trong tam giác ---------- */
sim('canh-goc-doi-dien', 'Quan hệ giữa các yếu tố trong tam giác', '📐', 'Cạnh và góc đối diện', 'Kéo đỉnh A để đổi hình dạng tam giác và so sánh: cạnh dài nhất luôn nằm đối diện với góc lớn nhất, cạnh ngắn nhất đối diện với góc nhỏ nhất', E => {
  const { S, x } = E; Object.assign(S, { ax: 330, ay: 280, mc: 0, mg: 0 }); const B = [160, 470], Cp = [760, 470];
  const T = () => { const A = [S.ax, 470 - S.ay]; return { A, sd: [len(B, Cp) / 50, len(A, Cp) / 50, len(A, B) / 50], an: [ang(A, B, Cp), ang(B, A, Cp), ang(Cp, A, B)] }; };
  const NS = ['BC', 'AC', 'AB'], NA = ['A', 'B', 'C'], imax = v => v.indexOf(Math.max(...v)), imin = v => v.indexOf(Math.min(...v));
  return { tt: 'Trong tam giác, cạnh dài nhất đối diện với góc nào?',
    q: () => 'Tam giác ABC có cạnh BC cố định, đỉnh A di chuyển được. <b>Dự đoán: cạnh dài nhất của tam giác nằm đối diện với góc nào? Khi kéo A để một cạnh dài ra thì góc đối diện với nó thay đổi thế nào?</b>',
    c: () => { const t = T(), i = imax(t.sd), j = imin(t.sd); return `Hiện cạnh dài nhất là <b>${NS[i]}</b> ≈ ${fm(t.sd[i], 1)}, đối diện với góc <b>${NA[i]}</b> ≈ ${fm(t.an[i], 0)}°, cũng là góc lớn nhất. Cạnh ngắn nhất ${NS[j]} đối diện với góc nhỏ nhất ${NA[j]} ≈ ${fm(t.an[j], 0)}°. Trong một tam giác, <b>đối diện với cạnh lớn hơn là góc lớn hơn</b> và ngược lại. Hệ quả: trong tam giác vuông, cạnh huyền (đối diện góc vuông) là cạnh dài nhất, vì thế đường vuông góc luôn ngắn hơn đường xiên.`; },
    btns: () => [[S.mc ? '🙈 Ẩn độ dài cạnh' : '📏 Đo ba cạnh', () => { S.mc = 1 - S.mc; }, 'pri'], [S.mg ? '🙈 Ẩn số đo góc' : '📐 Đo ba góc', () => { S.mg = 1 - S.mg; }, 'pri']],
    extra: () => [E.sl('Kéo A sang trái, sang phải', 120, 800, 20, 'ax', () => ''), E.sl('Kéo A lên, xuống', 100, 360, 20, 'ay', () => '')],
    top: () => { const t = T(), i = imax(t.sd); return (S.mc && S.mg) || S.show ? `Cạnh dài nhất ${NS[i]} · góc lớn nhất ${NA[imax(t.an)]}` : 'So sánh ba cạnh và ba góc'; },
    draw() { const t = T(), A = t.A, mc = S.mc || S.show, mg = S.mg || S.show, i = imax(t.sd), cA = [C.r, C.y, C.b];
      const V = [A, B, Cp], opp = [[B, Cp], [A, Cp], [A, B]]; if (mg) V.forEach((p, k) => arc(x, p, V[(k + 1) % 3], V[(k + 2) % 3], k === imax(t.an) ? 62 : 50, C.w, k === imax(t.an) ? 'rgba(255,110,110,.55)' : 'rgba(255,255,255,.14)'));
      pg(x, V, 'rgba(255,255,255,.05)', C.w, 4); if (mc) sg(x, opp[i][0], opp[i][1], C.r, 8); V.forEach(p => dot(x, p, 8, C.w));
      tx(x, 'A', A[0], A[1] - 30, 30, C.w, 'center', 800); tx(x, 'B', B[0] - 28, B[1] + 20, 30, C.w, 'center', 800); tx(x, 'C', Cp[0] + 28, Cp[1] + 20, 30, C.w, 'center', 800);
      const L = 960; tx(x, 'Cạnh', L, 100, 24, C.d, 'left'); tx(x, 'Góc đối diện', L + 200, 100, 24, C.d, 'left');
      for (let k = 0; k < 3; k++) { const y = 156 + k * 56, big = k === i; tx(x, NS[k] + (mc ? ' ≈ ' + fm(t.sd[k], 1) : ' = ?'), L, y, 30, big && mc ? C.r : C.w, 'left', 800); tx(x, NA[k] + (mg ? ' ≈ ' + fm(t.an[k], 0) + '°' : ' = ?'), L + 200, y, 30, k === imax(t.an) && mg ? C.r : C.w, 'left', 800); }
      if (mc && mg) tx(x, 'Đỏ: cạnh dài nhất, góc lớn nhất', L, 350, 22, C.r, 'left', 700); },
    p: 'Trong một tam giác, góc đối diện với cạnh lớn hơn là góc lớn hơn; cạnh đối diện với góc lớn hơn là cạnh lớn hơn.',
    ans: 'Tam giác có AB = 5, AC = 7, BC = 9 thì góc A (đối diện BC) lớn nhất, góc C (đối diện AB) nhỏ nhất.' };
});

/* ---------- Thu thập và phân loại dữ liệu ---------- */
sim('thu-thap-phan-loai-du-lieu', 'Thu thập và phân loại dữ liệu', '🗂️', 'Thu thập, phân loại dữ liệu', 'Các phiếu trả lời lộn xộn được xếp thành từng nhóm theo một tiêu chí, loại phiếu không hợp lí rồi lập bảng thống kê: lúc đó mới nhìn ra thông tin', E => {
  const { S, x } = E; Object.assign(S, { tb: 0 }); const A = { t: 0, to: 0 }, NM = ['Bóng đá', 'Cầu lông', 'Bơi lội', 'Bóng rổ', 'Thứ Ba'], CL = [C.g, C.b, C.y, C.o || C.p, C.r], CNT = [8, 5, 4, 3];
  const ORD = [0, 2, 1, 0, 3, 0, 1, 4, 2, 0, 1, 3, 0, 2, 1, 0, 0, 3, 1, 2, 0], seen = [0, 0, 0, 0, 0];
  const CARDS = ORD.map((k, i) => { const n = seen[k]++; return { k, from: [90 + (i % 7) * 122, 100 + Math.floor(i / 7) * 62], to: k === 4 ? [830, 430] : [100 + k * 175, 430 - n * 48] }; });
  return { tt: 'Môn thể thao nào được lớp 7A yêu thích nhất?',
    q: () => 'Lớp 7A phát phiếu hỏi “Bạn thích môn thể thao nào nhất?” và thu về 21 phiếu. <b>Dự đoán: nhìn các phiếu để lộn xộn có trả lời ngay được không? Cần sắp xếp theo tiêu chí nào? Có phiếu nào không dùng được không?</b>',
    c: () => 'Xếp các phiếu <b>theo môn thể thao</b> (tiêu chí phân loại) thì thấy ngay: Bóng đá 8, Cầu lông 5, Bơi lội 4, Bóng rổ 3. Phiếu “Thứ Ba” <b>không hợp lí</b> vì không trả lời đúng câu hỏi nên bị loại; còn 20 phiếu hợp lệ. Tỉ lệ: 8/20 = 40%, 25%, 20%, 15%, tổng đúng 100%. Dữ liệu “môn thể thao” là dữ liệu <b>không phải số</b> (định tính); “số phiếu” của mỗi môn là dữ liệu <b>số</b> (định lượng). Bảng này dùng được để vẽ biểu đồ hình quạt tròn.',
    btns: () => [[A.to ? '🔀 Trộn lại các phiếu' : '🗂 Phân loại theo môn', () => { A.to = 1 - A.to; if (!A.to) S.tb = 0; }, 'pri'], [S.tb ? '🙈 Ẩn bảng thống kê' : '📋 Lập bảng thống kê', () => { S.tb = 1 - S.tb; }]],
    top: () => A.to ? 'Đã phân loại theo môn' + (S.tb || S.show ? ' · 20 phiếu hợp lệ, 1 phiếu bị loại' : '') : '21 phiếu trả lời chưa phân loại',
    tick(dt) { const m = ease(A, 't', A.to, dt, 0.7); if (!m && A._p !== A.t) { A._p = A.t; E.paint(); } return m; },
    draw() { const t = A.t, e = t * t * (3 - 2 * t), tb = S.tb || S.show;
      CARDS.forEach(c => { const px = c.from[0] + (c.to[0] - c.from[0]) * e, py = c.from[1] + (c.to[1] - c.from[1]) * e; rc(x, px, py, 112, 40, 'rgba(20,28,48,.92)', t > 0.9 ? CL[c.k] : C.w, t > 0.9 ? 3 : 2); tx(x, NM[c.k], px + 56, py + 20, 20, t > 0.9 ? CL[c.k] : C.w, 'center', 700); });
      if (t > 0.95) { CNT.forEach((n, k) => tx(x, tb ? n + ' phiếu' : '? phiếu', 156 + k * 175, 510, 26, CL[k], 'center', 800)); sg(x, [826, 426], [946, 474], C.r, 4); tx(x, 'loại', 886, 510, 24, C.r, 'center', 800); }
      const L = 1010; if (tb) { tx(x, 'Bảng thống kê', L, 100, 26, C.d, 'left'); CNT.forEach((n, k) => { tx(x, NM[k], L, 156 + k * 52, 28, CL[k], 'left', 800); tx(x, n + ' · ' + n * 5 + '%', L + 170, 156 + k * 52, 28, C.w, 'left', 700); }); sg(x, [L, 350], [1350, 350], C.d, 2); tx(x, 'Tổng', L, 384, 28, C.w, 'left', 800); tx(x, '20 · 100%', L + 170, 384, 28, C.w, 'left', 800); } },
    p: 'Thu thập dữ liệu có thể bằng quan sát, phỏng vấn, lập phiếu hỏi hoặc từ sách báo, Internet. Phân loại dữ liệu là sắp xếp dữ liệu thành các nhóm theo tiêu chí cho trước. Dữ liệu phải hợp lí: đúng định dạng, đúng phạm vi, tổng tỉ lệ phần trăm bằng 100%.',
    note: 'Số liệu khảo sát là giả định để minh hoạ.',
    ans: 'Bóng đá 8 (40%), Cầu lông 5 (25%), Bơi lội 4 (20%), Bóng rổ 3 (15%); loại 1 phiếu không hợp lí.' };
});
})();
