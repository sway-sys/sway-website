/* Dựng trang chủ từ nội dung trong noi-dung.js. Không cần sửa file này khi đổi nội dung. */
(function () {
  var D = window.SWAY || {};
  var T = D.trungTam || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };
  var show = function (a) { return (a || []).filter(function (x) { return x && !x.an; }); };
  var tel = function (s) { return 'tel:' + String(s).replace(/\D/g, ''); };
  var appUrl = function (a) { return a.nhung ? 'ung-dung.html?id=' + encodeURIComponent(a.id) : a.link; };
  var waygoImg = (D.waygo && D.waygo.hinh) || 'assets/wego-wave.png';

  var NAMES = {
    'dac-trung': 'Đặc trưng', 'khoa-hoc': 'Khóa học', 'goc-hoc-tap': 'Góc học tập', 'game': 'Game RPG',
    'lich-hoc': 'Lịch học', 'hoc-phi': 'Học phí', 'giam-doc': 'Giám đốc', 'lien-he': 'Liên hệ'
  };

  function head(eyebrow, title, desc) {
    return '<div class="head reveal"><div class="eyebrow">' + esc(eyebrow) + '</div><h2>' + esc(title) + '</h2>' +
      (desc ? '<p>' + esc(desc) + '</p>' : '') + '</div>';
  }

  /* ---------- mở đầu ---------- */
  function hero() {
    var h = D.moDau || {};
    var stats = show(h.soLieu).map(function (s) {
      return '<div class="stat reveal"><b>' + esc(s.so) + '</b><span>' + esc(s.nhan) + '</span></div>';
    }).join('');
    $('#mo-dau').innerHTML =
      '<div class="wrap"><div class="hero-in">' +
        '<div>' +
          '<span class="tag"><i></i>' + esc(h.nhan) + '</span>' +
          '<h1>' + (h.tieuDe || '') + '</h1>' +
          '<p class="lead">' + esc(h.moTa) + '</p>' +
          '<p class="slogan">' + esc(T.khauHieu) + '</p>' +
          '<div class="hero-btns">' +
            (h.nutChinh ? '<a class="btn btn-red" href="' + esc(h.nutChinh.link) + '">' + esc(h.nutChinh.chu) + '</a>' : '') +
            (h.nutPhu ? '<a class="btn btn-ghost" href="' + esc(h.nutPhu.link) + '">' + esc(h.nutPhu.chu) + '</a>' : '') +
          '</div>' +
        '</div>' +
        '<div class="hero-art" aria-hidden="false">' +
          '<svg class="road" viewBox="0 0 520 220" aria-hidden="true">' +
            '<path d="M-10 210 C120 210 150 150 260 150 C370 150 380 80 530 60" fill="none" stroke="#3d5593" stroke-width="46" stroke-linecap="round" opacity=".14"/>' +
            '<path d="M-10 210 C120 210 150 150 260 150 C370 150 380 80 530 60" fill="none" stroke="#3d5593" stroke-width="7" stroke-linecap="round"/>' +
            '<path d="M-10 198 C120 198 150 138 260 138 C370 138 380 68 530 48" fill="none" stroke="#b21622" stroke-width="7" stroke-linecap="round"/>' +
          '</svg>' +
          '<div class="bubble" id="bubble" role="status"></div>' +
          '<span class="chip c1">🧪 Mô phỏng 3D</span>' +
          '<span class="chip c2">🎮 Game RPG</span>' +
          '<span class="chip c3">💻 Luyện tập online</span>' +
          '<img class="waygo" src="' + esc(waygoImg) + '" alt="Wego – linh vật dẫn đường của S.way">' +
        '</div>' +
      '</div><div class="stats">' + stats + '</div></div>';

    var lines = (D.waygo && D.waygo.loiNoi) || [];
    var b = $('#bubble'), i = 0;
    if (!lines.length) { b.style.display = 'none'; return; }
    b.textContent = lines[0];
    if (lines.length > 1) setInterval(function () {
      b.style.opacity = 0;
      setTimeout(function () { i = (i + 1) % lines.length; b.textContent = lines[i]; b.style.opacity = 1; }, 300);
    }, 4200);
  }

  /* ---------- các phần ---------- */
  var S = {};

  S['dac-trung'] = function () {
    return '<section class="sec" id="dac-trung"><div class="wrap">' +
      head('Đặc trưng của S.way', 'Điều làm nên một lớp học ở S.way', D.waygo && D.waygo.gioiThieu) +
      '<div class="grid g4">' + show(D.dacTrung).map(function (f) {
        return '<article class="card feat reveal"><div class="ico">' + esc(f.bieuTuong) + '</div><h3>' + esc(f.ten) +
          '</h3><p>' + esc(f.moTa) + '</p></article>';
      }).join('') + '</div></div></section>';
  };

  S['khoa-hoc'] = function () {
    return '<section class="sec alt" id="khoa-hoc"><div class="wrap">' +
      head('Các khóa học', 'Chương trình từ lớp 6 đến lớp 12', 'Mỗi lớp học 2 buổi mỗi tuần, mỗi buổi 90 phút, bám sát chương trình giáo dục phổ thông 2018.') +
      '<div class="grid g3">' + show(D.khoaHoc).map(function (k) {
        return '<article class="card course reveal m-' + esc(k.mau || 'xanh') + '"><div class="ico">' + esc(k.bieuTuong) +
          '</div><h3>' + esc(k.ten) + '</h3><span class="khoi">' + esc(k.khoi) + '</span><p>' + esc(k.moTa) + '</p><ul>' +
          (k.diem || []).map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul></article>';
      }).join('') + '</div></div></section>';
  };

  S['goc-hoc-tap'] = function () {
    return '<section class="sec" id="goc-hoc-tap"><div class="wrap">' +
      head('Góc học tập', 'Học sinh và giáo viên truy cập tại đây', 'Các ứng dụng của S.way mở ngay bên trong website. Nếu ứng dụng không hiện, bấm “Mở tab mới”.') +
      '<div class="grid ' + (show(D.ungDung).length % 3 === 1 ? 'g2' : 'g3') + '">' + show(D.ungDung).map(function (a) {
        return '<article class="card app reveal m-' + esc(a.mau || 'xanh') + '"><div class="ico">' + esc(a.bieuTuong) +
          '</div><div class="who">' + esc(a.doiTuong) + '</div><h3>' + esc(a.ten) + '</h3><p>' + esc(a.moTa) + '</p>' +
          '<div class="row"><a class="btn btn-navy btn-sm" href="' + esc(appUrl(a)) + '"' + (a.nhung ? '' : ' target="_blank" rel="noopener"') + '>Mở ứng dụng</a>' +
          '<a class="btn btn-ghost btn-sm" href="' + esc(a.link) + '" target="_blank" rel="noopener">Mở tab mới ↗</a></div></article>';
      }).join('') + '</div></div></section>';
  };

  S['game'] = function () {
    var g = D.game || {};
    return '<section class="sec dark" id="game"><div class="wrap">' +
      head('S.way RPG Library', 'Game nhập vai: dùng kiến thức để vượt ải', g.gioiThieu) +
      '<div class="grid games">' + show(g.danhSach).map(function (x) {
        var url = x.link ? 'ung-dung.html?game=' + encodeURIComponent(x.ma) : '';
        return '<article class="game reveal"><div class="gi">' + esc(x.bieuTuong) + '</div><span class="mon">' + esc(x.mon) +
          '</span><h3>' + esc(x.ten) + '</h3><div class="cd">' + esc(x.chuDe) + '</div><p>' + esc(x.moTa) + '</p>' +
          (x.link ? '<a class="btn btn-sm" href="' + esc(url) + '">▶ Chơi ngay</a>' : '<div class="soon">Sắp ra mắt</div>') +
          '</article>';
      }).join('') + '</div></div></section>';
  };

  S['lich-hoc'] = function () {
    var L = D.lichHoc || {}, lop = show(L.lop);
    return '<section class="sec" id="lich-hoc"><div class="wrap">' +
      head('Lịch học', 'Lịch học năm học ' + (T.namHoc || ''), 'Chọn khối lớp để xem ngày và giờ học từng môn.') +
      '<div class="tabs reveal" role="tablist" aria-label="Chọn khối lớp">' + lop.map(function (l, i) {
        return '<button role="tab" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + esc(l.lop) + '</button>';
      }).join('') + '</div>' +
      '<div class="reveal"><table class="tbl"><thead><tr><th>Môn học</th><th>Ngày học</th><th>Giờ học</th></tr></thead><tbody id="lich-body"></tbody></table></div>' +
      (L.ghiChu ? '<p class="note">' + esc(L.ghiChu) + '</p>' : '') + '</div></section>';
  };

  S['hoc-phi'] = function () {
    var H = D.hocPhi || {};
    return '<section class="sec alt" id="hoc-phi"><div class="wrap">' +
      head('Học phí', 'Học phí rõ ràng, tính theo tháng', 'Một mức học phí chung cho các môn, đã gồm tài liệu và tài khoản luyện tập online.') +
      '<div class="grid g2">' + show(H.goi).map(function (p) {
        return '<article class="card price reveal' + (p.noiBat ? ' hot' : '') + '">' + (p.noiBat ? '<span class="badge">Phổ biến nhất</span>' : '') +
          '<h3>' + esc(p.ten) + '</h3><div class="gia">' + esc(p.gia) + '</div><div class="dv">' + esc(p.donVi) +
          '</div><p class="mt">' + esc(p.moTa) + '</p><ul>' + (p.gom || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') +
          '</ul></article>';
      }).join('') + '</div>' + (H.ghiChu || []).map(function (n) { return '<p class="note">• ' + esc(n) + '</p>'; }).join('') +
      '</div></section>';
  };

  S['giam-doc'] = function () {
    var G = D.giamDoc || {};
    var initials = String(G.ten || '').trim().split(/\s+/).slice(-2).map(function (w) { return w[0]; }).join('');
    return '<section class="sec alt" id="giam-doc"><div class="wrap"><div class="dir">' +
      '<div class="ph reveal' + (G.anh ? ' has' : '') + '">' + (G.anh ? '<img src="' + esc(G.anh) + '" alt="' + esc(G.ten) + '">' : esc(initials)) + '</div>' +
      '<div class="reveal"><div class="eyebrow">Giám đốc trung tâm</div>' +
      '<blockquote>' + esc(G.loiNgo) + '</blockquote>' +
      '<div class="nm">' + esc(G.ten) + '</div><div class="cd">' + esc(G.chucDanh) + '</div><ul>' +
      (G.tieuSu || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
      '</div></div></section>';
  };

  S['lien-he'] = function () {
    var C = D.lienHe || {};
    var phones = (T.dienThoai || []).map(function (p) { return '<a href="' + tel(p) + '">' + esc(p) + '</a>'; }).join(' · ');
    return '<section class="sec" id="lien-he"><div class="wrap"><div class="contact">' +
      '<div class="cbox reveal"><h2>' + esc(C.tieuDe) + '</h2><p>' + esc(C.moTa) + '</p>' +
        '<div class="ln"><i>📞</i><div><b>Điện thoại · Zalo</b>' + phones + '</div></div>' +
        '<div class="ln"><i>📍</i><div><b>Địa chỉ</b><span>' + esc(T.diaChi) + '</span></div></div>' +
        (T.gioLamViec ? '<div class="ln"><i>🕒</i><div><b>Giờ làm việc</b><span>' + esc(T.gioLamViec) + '</span></div></div>' : '') +
        '<div class="row">' +
          (T.zalo ? '<a class="btn btn-red" href="https://zalo.me/' + esc(T.zalo) + '" target="_blank" rel="noopener">Nhắn Zalo</a>' : '') +
          (T.fanpage ? '<a class="btn btn-ghost" href="' + esc(T.fanpage) + '" target="_blank" rel="noopener">Fanpage S.way</a>' : '') +
        '</div><img class="wg" src="' + esc((D.waygo && D.waygo.hinhLienHe) || waygoImg) + '" alt=""></div>' +
      '<div class="map reveal"><iframe loading="lazy" title="Bản đồ đến S.way" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' +
        encodeURIComponent(T.diaChi || '') + '&output=embed"></iframe></div>' +
      '</div></div></section>';
  };

  /* ---------- lắp trang ---------- */
  function build() {
    hero();
    // mỗi mục trên thanh tiêu đề gồm một hay nhiều phần (xem thuTuMuc trong noi-dung.js)
    var order = (D.thuTuMuc || Object.keys(S)).map(function (m) {
      if (typeof m === 'string') m = { ten: NAMES[m] || m, ma: m, gom: [m] };
      return { ten: m.ten, ma: m.ma, an: m.an, gom: (m.gom || []).filter(function (id) { return S[id]; }) };
    }).filter(function (m) { return !m.an && m.gom.length; });
    $('#sections').innerHTML = order.map(function (m) {
      return '<div class="muc" data-muc="' + esc(m.ma) + '">' + m.gom.map(function (id) { return S[id](); }).join('') + '</div>';
    }).join('');
    document.querySelectorAll('#sections > .muc').forEach(function (w) {
      var ma = w.dataset.muc, el = document.getElementById(ma);
      if (el && el !== w.firstElementChild) el.removeAttribute('id');
      if (!document.getElementById(ma)) w.id = ma;
    });
    $('#nav').innerHTML = order.map(function (m) { return '<a href="#' + esc(m.ma) + '">' + esc(m.ten) + '</a>'; }).join('');
    $('#foot').innerHTML = '<div class="wrap"><div><b style="color:#fff">' + esc(T.ten) + '</b><br>' + esc(T.diaChi) +
      '</div><div class="sl">' + esc(T.khauHieu) + '</div><div>© ' + new Date().getFullYear() + ' S.way · <a href="#top">Về đầu trang ↑</a></div></div>';

    // lịch học theo khối
    var lop = show((D.lichHoc || {}).lop), body = $('#lich-body');
    function fill(i) {
      body.innerHTML = (lop[i].mon || []).map(function (m) {
        // m = [môn, ngày, giờ, ngày, giờ, ...]: mỗi cặp ngày, giờ là một dòng
        var n = Math.max(1, Math.floor((m.length - 1) / 2)), h = '';
        for (var k = 0; k < n; k++) {
          h += '<tr' + (k ? ' class="tiep"' : '') + '>' + (k ? '' : '<td class="mon" rowspan="' + n + '">' + esc(m[0]) + '</td>') +
            '<td>' + esc(m[1 + 2 * k]) + '</td><td>' + esc(m[2 + 2 * k]) + '</td></tr>';
        }
        return h;
      }).join('');
    }
    if (body && lop.length) {
      fill(0);
      document.querySelectorAll('.tabs button').forEach(function (b) {
        b.addEventListener('click', function () {
          document.querySelectorAll('.tabs button').forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
          b.setAttribute('aria-selected', 'true'); fill(+b.dataset.i);
        });
      });
    }

    // menu điện thoại
    var burger = $('#burger'), nav = $('#nav');
    burger.addEventListener('click', function () {
      var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o);
    });
    nav.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); });

    // hiện dần khi cuộn + tô mục đang xem
    var els = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px' });
      els.forEach(function (e) { io.observe(e); });
      var spy = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) document.querySelectorAll('.nav a').forEach(function (a) {
            a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.dataset.muc);
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      document.querySelectorAll('#sections > .muc').forEach(function (s) { spy.observe(s); });
    } else els.forEach(function (e) { e.classList.add('in'); });

    // Wego dẫn đường: nút về góc học tập
    var g = document.createElement('button');
    g.className = 'guide'; g.title = 'Wego dẫn bạn tới Góc học tập'; g.setAttribute('aria-label', g.title);
    g.innerHTML = '<img src="' + esc((D.waygo && D.waygo.hinhNut) || waygoImg) + '" alt="">';
    g.addEventListener('click', function () {
      var t = $('#goc-hoc-tap') || $('#top'); t.scrollIntoView({ behavior: 'smooth' });
    });
    document.body.appendChild(g);
    window.addEventListener('scroll', function () { g.classList.toggle('show', window.scrollY > 500); }, { passive: true });
  }

  try { build(); } catch (err) {
    document.getElementById('sections').innerHTML = '<p style="padding:40px;text-align:center;color:#b21622">Có lỗi trong file noi-dung.js: ' +
      esc(err.message) + '. Hãy kiểm tra lại dấu nháy và dấu phẩy ở chỗ vừa sửa.</p>';
  }
})();
