/* Toán 10 – Chuyên đề học tập: phương pháp quy nạp toán học; hệ phương trình bậc nhất ba ẩn */
(function () {
'use strict';
const { tx } = Lab.k6, { C, fm, sg, rc } = Lab.km, { sim } = Lab.km10;
const LCD = 'Chuyên đề học tập';

/* ---------- Quy nạp toán học: tổng n số lẻ đầu tiên ---------- */
sim('quy-nap-tong-so-le', LCD, '🧱', 'Quy nạp: tổng các số lẻ', 'Xếp 1 + 3 + 5 + … viên gạch thành hình vuông: mỗi lần thêm một lớp hình chữ L gồm 2k + 1 viên thì hình vuông cạnh k lớn thành hình vuông cạnh k + 1. Đó chính là bước quy nạp', E => {
  const { S, x } = E; Object.assign(S, { n: 3, nx: 0 }); const CL = [C.y, C.b, C.g, C.p, C.o, C.r, C.w, C.d, C.y];
  return { tt: () => `1 + 3 + 5 + … + ${2 * S.n - 1} bằng bao nhiêu?`,
    q: () => `Tính tổng ${S.n} số lẻ đầu tiên: ${Array.from({ length: S.n }, (_, i) => 2 * i + 1).join(' + ')}. Thử với vài giá trị n rồi <b>dự đoán công thức tổng quát. Thử được với n = 1, 2, …, 8 đã đủ để khẳng định công thức đúng với mọi n chưa? Cần lập luận thêm điều gì?</b>`,
    c: () => { const k = S.n; return `Dự đoán: <b>1 + 3 + … + (2n − 1) = n²</b>. Thử vài trường hợp chưa phải là chứng minh. <b>Quy nạp toán học</b> gồm hai bước. Bước 1: kiểm tra với n = 1 (1 = 1², đúng). Bước 2: giả sử đúng với n = k, tức k viên mỗi cạnh có ${k}² = ${k * k} viên; thêm số lẻ tiếp theo 2k + 1 = ${2 * k + 1} viên xếp thành lớp chữ L thì được k² + 2k + 1 = <b>(k + 1)²</b> = ${(k + 1) * (k + 1)} viên, tức đúng với n = k + 1. Như quân domino: quân đầu đổ, và quân nào đổ cũng làm quân kế tiếp đổ, nên mọi quân đều đổ. Vậy công thức đúng với mọi số tự nhiên n ≥ 1.`; },
    btns: () => [[S.nx ? '↩ Bỏ lớp vừa thêm' : `➕ Thêm số lẻ tiếp theo (${2 * S.n + 1} viên)`, () => { S.nx = 1 - S.nx; }, 'pri']],
    extra: () => [E.sl('Số số hạng n = k', 1, 8, 1, 'n', v => String(v))],
    top: () => `n = ${S.n}` + (S.show || S.nx ? ` · tổng ${S.n} số lẻ đầu = ${S.n * S.n}` + (S.nx ? ` · thêm ${2 * S.n + 1} được ${(S.n + 1) ** 2}` : '') : ''),
    draw() { const n = S.n, m = n + (S.nx ? 1 : 0), U = 50, X0 = 110, Y0 = 520;
      for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) { const ly = Math.max(i, j), nw = ly === n; rc(x, X0 + i * U, Y0 - (j + 1) * U, U - 5, U - 5, nw ? 'rgba(255,122,106,.75)' : CL[ly] === C.w ? 'rgba(255,255,255,.55)' : CL[ly], nw ? C.w : null, 2); }
      tx(x, 'Mỗi màu là một số lẻ: 1, 3, 5, …', X0, 40, 22, C.d, 'left');
      const L = 720; tx(x, Array.from({ length: Math.min(n, 5) }, (_, i) => 2 * i + 1).join(' + ') + (n > 5 ? ' + … + ' + (2 * n - 1) : ''), L, 110, 30, C.w, 'left', 800); tx(x, '= ' + (S.show || S.nx ? `${n}² = ${n * n}` : '?'), L, 158, 38, C.g, 'left', 800);
      if (S.nx) { tx(x, `Thêm lớp chữ L: 2 · ${n} + 1 = ${2 * n + 1} viên`, L, 250, 26, C.r, 'left', 800); tx(x, `${n}² + ${2 * n + 1} = ${n + 1}² = ${(n + 1) ** 2}`, L, 296, 34, C.r, 'left', 800); tx(x, 'Đúng với k thì đúng với k + 1', L, 370, 26, C.y, 'left', 700); } },
    p: 'Để chứng minh mệnh đề P(n) đúng với mọi số tự nhiên n ≥ 1 bằng quy nạp: (1) kiểm tra P(1) đúng; (2) giả sử P(k) đúng với k ≥ 1 bất kì, chứng minh P(k + 1) đúng. Nội dung này thuộc chuyên đề học tập Toán 10.',
    ans: '1 + 3 + 5 + … + (2n − 1) = n². Bước quy nạp: k² + (2k + 1) = (k + 1)².' };
});

/* ---------- Hệ phương trình bậc nhất ba ẩn: phương pháp Gauss ---------- */
sim('he-ba-an-gauss', LCD, '🪜', 'Hệ ba ẩn: phương pháp Gauss', 'Khử dần ẩn x rồi ẩn y bằng cách cộng các phương trình với nhau để đưa hệ về dạng bậc thang, sau đó giải ngược từ dưới lên', E => {
  const { S, x } = E; Object.assign(S, { st: 0 });
  const ST = [{ m: [[1, 1, 1, 6], [2, -1, 1, 3], [1, 2, -1, 2]], t: 'Hệ ban đầu', h: [] },
    { m: [[1, 1, 1, 6], [0, -3, -1, -9], [1, 2, -1, 2]], t: '(2) − 2 · (1): khử x ở phương trình (2)', h: [1] },
    { m: [[1, 1, 1, 6], [0, -3, -1, -9], [0, 1, -2, -4]], t: '(3) − (1): khử x ở phương trình (3)', h: [2] },
    { m: [[1, 1, 1, 6], [0, -3, -1, -9], [0, 0, -7, -21]], t: '3 · (3) + (2): khử y ở phương trình (3)', h: [2] },
    { m: [[1, 1, 1, 6], [0, -3, -1, -9], [0, 0, -7, -21]], t: 'Giải ngược: z = 3 → y = 2 → x = 1', h: [0, 1, 2] }];
  const row = r => { const v = ['x', 'y', 'z']; let s = ''; r.slice(0, 3).forEach((c, i) => { if (!c) return; s += (s ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + (Math.abs(c) === 1 ? '' : Math.abs(c)) + v[i]; }); return s + ' = ' + fm(r[3]); };
  return { tt: 'Giải hệ ba phương trình ba ẩn',
    q: () => `Ba loại vở giá x, y, z (nghìn đồng) thoả: x + y + z = 6; 2x − y + z = 3; x + 2y − z = 2. <b>Dự đoán: làm thế nào để từ ba phương trình ba ẩn thu được một phương trình chỉ còn một ẩn? Nên khử ẩn nào trước?</b>`,
    c: () => `<b>Phương pháp Gauss</b>: dùng phương trình (1) để khử x ở (2) và (3); rồi dùng (2) mới để khử y ở (3). Hệ có <b>dạng bậc thang</b>: x + y + z = 6; −3y − z = −9; −7z = −21. Giải ngược từ dưới lên: z = 3; thay vào (2): −3y − 3 = −9 nên y = 2; thay vào (1): x + 2 + 3 = 6 nên x = 1. Nghiệm <b>(x; y; z) = (1; 2; 3)</b>. Thử lại: 2 · 1 − 2 + 3 = 3 và 1 + 4 − 3 = 2, đúng. Mỗi phép biến đổi (nhân một phương trình với số khác 0, cộng hai phương trình) cho hệ tương đương.`,
    btns: () => [[S.st < 4 ? '▶ Bước tiếp theo' : '✔ Đã giải xong', () => { if (S.st < 4) S.st++; }, 'pri'], ['↺ Làm lại từ đầu', () => { S.st = 0; }]],
    top: () => ST[S.show ? 4 : S.st].t,
    draw() { const st = S.show ? 4 : S.st, o = ST[st], X0 = 120, Y0 = 150; tx(x, `Bước ${st}/4: ${o.t}`, X0, 80, 30, C.y, 'left', 800);
      o.m.forEach((r, i) => { const y = Y0 + i * 110, hi = o.h.includes(i); rc(x, X0 - 20, y - 4, 700, 88, hi ? 'rgba(255,216,74,.14)' : 'rgba(255,255,255,.05)', hi ? C.y : C.d, hi ? 4 : 2); tx(x, `(${i + 1})`, X0 + 10, y + 40, 26, C.d, 'left');
        r.forEach((c, j) => { const px = X0 + 150 + j * 130 + (j === 3 ? 30 : 0); tx(x, fm(c), px, y + 40, 40, c === 0 && j < 3 ? C.g : C.w, 'center', 800); }); sg(x, [X0 + 495, y + 8], [X0 + 495, y + 72], C.d, 3); });
      ['x', 'y', 'z', ''].forEach((v, j) => tx(x, v, X0 + 150 + j * 130, Y0 - 26, 26, C.b, 'center', 800));
      const L = 880; o.m.forEach((r, i) => tx(x, row(r), L, Y0 + 40 + i * 110, 30, o.h.includes(i) ? C.y : C.w, 'left', 800)); if (st === 4) tx(x, '(x; y; z) = (1; 2; 3)', L, 500, 36, C.g, 'left', 800); else tx(x, 'Số 0 màu xanh: ẩn đã khử', X0, 510, 22, C.g, 'left'); },
    p: 'Phương pháp Gauss: biến đổi hệ về dạng bậc thang (phương trình cuối chỉ còn một ẩn, phương trình giữa còn hai ẩn) rồi giải ngược từ dưới lên. Hệ có thể có nghiệm duy nhất, vô nghiệm hoặc vô số nghiệm. Nội dung này thuộc chuyên đề học tập Toán 10.',
    note: 'Bài toán giá vở và các hệ số là giả định.',
    ans: 'x + y + z = 6; 2x − y + z = 3; x + 2y − z = 2 có nghiệm (1; 2; 3).' };
});
})();
