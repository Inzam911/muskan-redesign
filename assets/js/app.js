/* =========================================================
   Muskan Arabic Academy — preview behaviour
   - CourseCard / BookCard renderers (one component each)
   - course filter, theme, language, drawer
   No payment logic lives here: enrol / buy buttons only link to the
   existing live checkout (?add-to-cart=ID) or WhatsApp flows.
   ========================================================= */
(function(){
  'use strict';
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var BN = '০১২৩৪৫৬৭৮৯';

  /* ---------- formatting ---------- */
  function bnNum(n){
    /* South-Asian grouping: 12,500 / 1,00,000 */
    var str = Math.round(n).toString(), last3 = str.slice(-3), rest = str.slice(0, -3);
    var s = rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3 : last3;
    return s.replace(/\d/g, function(d){ return BN[d]; });
  }
  function tk(n){ return '৳' + bnNum(n); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  /* Price rules (docs/04-course-schema.md §Pricing):
     never render ৳০ · old price only when a real higher regular exists ·
     amount / frequency / admission kept separate. Returns null when nothing valid. */
  function priceHTML(p){
    if(!p) return null;
    var old = (p.regular && p.amount && p.regular > p.amount) ? '<s class="price__old">' + tk(p.regular) + '</s>' : '';
    switch(p.mode){
      case 'free':
        return '<span class="price__main">ফ্রি</span>';
      case 'monthly':
        if(!(p.amount > 0)) return null;
        return '<span class="price__main">' + tk(p.amount) + ' <small>/ মাস</small></span>' +
               (p.usd ? '<span class="price__sub">মাসিক <span lang="en" dir="ltr">$' + p.usd + '</span></span>' : '');
      case 'admission_monthly':
        if(!(p.admission > 0) || !(p.monthly > 0)) return null;
        return '<span class="price__main">' + tk(p.monthly) + ' <small>/ মাস</small></span>' +
               '<span class="price__sub">ভর্তি ফি ' + tk(p.admission) + (p.admissionNote ? ' · ' + esc(p.admissionNote) : '') + '</span>' +
               (p.yearly ? '<span class="price__year">অথবা পুরো বছরের সব ফি একসঙ্গে <b>' + tk(p.yearly) + '</b> <small>(ভর্তি ফিসহ)</small></span>' : '');
      case 'custom':
        return p.label ? '<span class="price__main">' + esc(p.label) + '</span>' : null;
      default: /* fixed */
        if(!(p.amount > 0)) return null;
        return '<span class="price__main">' + tk(p.amount) + old + '</span>' +
               (p.label ? '<span class="price__sub">' + esc(p.label) + '</span>' : '');
    }
  }

  var ICON = {
    play:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5v5l4.5-2.5z"/></svg>',
    clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    cal:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    users:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/></svg>',
    key:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/></svg>'
  };
  var DELIVERY = {live:'লাইভ কোর্স', recorded:'রেকর্ডেড কোর্স', hybrid:'লাইভ + রেকর্ডেড', personal:'ব্যক্তিগত লাইভ'};

  /* ---------- CourseCard ---------- */
  function courseCard(c){
    var price = priceHTML(c.price);
    var meta = [];
    if(c.classes || c.lessons) meta.push(ICON.play + esc(c.classes || c.lessons));
    if(c.duration) meta.push(ICON.cal + esc(c.duration));
    if(c.videoTime) meta.push(ICON.clock + esc(c.videoTime));
    if(c.access) meta.push(ICON.key + esc(c.access));
    if(c.batch) meta.push(ICON.users + esc(c.batch));
    var media = c.image
      ? '<img src="' + esc(c.image.src) + '" alt="' + esc(c.title) + ' কোর্সের পোস্টার" width="' + c.image.w + '" height="' + c.image.h + '" loading="lazy" decoding="async">'
      : '<div class="fallback-cover" role="img" aria-label="' + esc(c.title) + '"><span class="ar" lang="ar">' + esc(c.fallbackAr || 'مُسْكَان') + '</span><span>' + esc(DELIVERY[c.delivery] || '') + '</span></div>';
    var detail = 'course.html?c=' + encodeURIComponent(c.slug);
    return '<article class="ccard" data-cat="' + esc(c.category) + '">' +
      '<a class="ccard__media" href="' + detail + '" tabindex="-1" aria-hidden="true">' + media + '</a>' +
      '<div class="ccard__body">' +
        '<span class="badge">' + esc(c.typeLabel || DELIVERY[c.delivery] || '') + '</span>' +
        '<h3 class="ccard__title"><a href="' + detail + '">' + esc(c.title) + '</a></h3>' +
        (c.short ? '<p class="ccard__desc">' + esc(c.short) + '</p>' : '') +
        (meta.length ? '<ul class="meta">' + meta.map(function(m){ return '<li>' + m + '</li>'; }).join('') + '</ul>' : '') +
      '</div>' +
      '<div class="ccard__foot">' +
        (price ? '<div class="price">' + price + '</div>' : '<span></span>') +
        (c.category === 'recorded' && c.price && c.price.amount > 0 ? '<span class="ccard__acts"><a class="btn btn--secondary btn--sm" href="' + detail + '">বিস্তারিত</a><button type="button" class="btn btn--primary btn--sm" data-add-cart="c-' + esc(c.slug) + '">কার্টে যোগ</button></span>' : '<a class="btn btn--secondary btn--sm" href="' + detail + '">বিস্তারিত</a>') +
      '</div>' +
    '</article>';
  }

  /* ---------- BookCard ---------- */
  function bookCard(b){
    var p = b.price || {}, old = (p.regular && p.regular > p.amount) ? '<s class="price__old">' + tk(p.regular) + '</s>' : '';
    return '<article class="bcard">' +
      '<div class="bcard__cover"><img src="' + esc(b.cover) + '" alt="' + esc(b.title) + ' বইয়ের প্রচ্ছদ" width="460" height="653" loading="lazy" decoding="async"></div>' +
      '<div class="bcard__body">' +
        '<span class="bcard__type">' + esc(b.type) + (b.pages ? ' · ' + esc(b.pages) : '') + '</span>' +
        '<h3 class="bcard__title" title="' + esc(b.title) + '">' + esc(b.title) + '</h3>' +
        '<div class="bcard__foot">' +
          (p.amount > 0 ? '<div class="price"><span class="price__main">' + tk(p.amount) + old + '</span></div>' : '') +
          '<div class="bcard__acts">' +
            (b.sample ? '<a class="btn btn--secondary btn--sm bcard__sample" href="' + esc(b.sample) + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>নমুনা পড়ুন</a>' : '') +
            '<a class="btn btn--primary btn--sm" href="' + esc(b.wcId ? 'book-checkout.html?b=' + b.wcId : window.MK_SITE.routes.books) + '">কিনুন</a>' +
            (b.wcId ? '<button type="button" class="btn btn--secondary btn--sm bcard__cart" data-add-cart="' + b.wcId + '"><span class="bcard__cl">কার্টে যোগ করুন</span><span class="bcard__cs">কার্টে যোগ</span></button>' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function bundleCard(b){
    var p = b.price;
    return '<article class="bundle">' +
      '<div class="bundle__stack" aria-hidden="true">' + b.covers.map(function(s){ return '<img src="' + esc(s) + '" alt="" width="74" height="105" loading="lazy">'; }).join('') + '</div>' +
      '<div><span class="badge badge--gold">পূর্ণ সেট</span><h3 style="margin-top:8px">' + esc(b.title) + '</h3>' +
      '<p>' + esc(b.sub) + (p.regular > p.amount ? ' · আলাদা কিনলে ' + tk(p.regular) : '') + '</p>' +
      '<div class="bundle__row"><span class="price__main">' + tk(p.amount) + (p.regular > p.amount ? '<s class="price__old">' + tk(p.regular) + '</s>' : '') + '</span>' +
      '<a class="btn btn--primary btn--sm" href="' + esc(b.wcId ? 'book-checkout.html?b=' + b.wcId : b.url) + '">সেটটি কিনুন</a></div></div>' +
    '</article>';
  }

  /* ---------- course grid + filter ---------- */
  function initCourses(){
    var grid = $('[data-courses]'); if(!grid || !window.MK_COURSES) return;
    var limit = parseInt(grid.getAttribute('data-limit') || '0', 10);
    var list = window.MK_COURSES.filter(function(c){ return c.status === 'published'; })
                                .sort(function(a, b){ return a.order - b.order; });
    var filter = $('[data-filter]');
    function render(cat){
      var items = list.filter(function(c){ return cat === 'all' ? (limit ? c.featured : true) : cat === 'live' ? c.category !== 'recorded' : c.category === cat; });
      if(limit && cat === 'all') items = items.slice(0, limit);
      grid.innerHTML = items.length ? items.map(courseCard).join('') : '<p class="grid-empty">এই বিভাগে এখন কোনো কোর্স নেই।</p>';
    }
    if(filter){
      var cats = [{id:'all', label: limit ? 'জনপ্রিয়' : 'সব কোর্স'}].concat(limit ? [] : [{id:'live', label:'সব লাইভ'}], window.MK_CATEGORIES);
      filter.innerHTML = cats.map(function(c, i){
        var n = c.id === 'all' ? (limit ? '' : list.length) : list.filter(function(x){ return c.id === 'live' ? x.category !== 'recorded' : x.category === c.id; }).length;
        if(c.id !== 'all' && !n) return '';
        return '<button type="button" data-cat="' + c.id + '" aria-pressed="' + (i === 0) + '">' + esc(c.label) + (n ? '<span class="n">' + bnNum(n) + '</span>' : '') + '</button>';
      }).join('');
      filter.addEventListener('click', function(e){
        var b = e.target.closest('button'); if(!b) return;
        $$('button', filter).forEach(function(x){ x.setAttribute('aria-pressed', x === b); });
        render(b.getAttribute('data-cat'));
      });
    }
    function fromHash(){
      var start = (location.hash.match(/cat=(\w+)/) || [])[1];
      $$('[data-nav-cat]').forEach(function(a){ if(a.getAttribute('data-nav-cat') === start) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      if(start && filter){ var sb = $('[data-cat="' + start + '"]', filter); if(sb){ sb.click(); var row = sb.parentElement; if(row) row.scrollLeft = sb.offsetLeft - (row.clientWidth - sb.offsetWidth) / 2; return true; } }
      return false;
    }
    /* menu links (courses.html#cat=live / #cat=recorded) also work when already on this page */
    window.addEventListener('hashchange', function(){ if(fromHash()) window.scrollTo({top:0}); });
    if(!fromHash()) render('all');
  }

  function initBooks(){
    var g = $('[data-books]'); if(g && window.MK_BOOKS){
      var lim = parseInt(g.getAttribute('data-limit') || '99', 10);
      g.innerHTML = window.MK_BOOKS.filter(function(b){ return lim < 99 ? b.featured : true; }).slice(0, lim).map(bookCard).join('');
    }
    var all = $('[data-books-all]');
    if(all && window.MK_BOOKS_ALL){
      var fl = $('[data-book-filter]');
      var draw = function(sr){
        all.innerHTML = window.MK_BOOKS_ALL.filter(function(b){ return sr === 'all' || b.series === sr; }).map(function(b){
          return bookCard({title:b.title, type:'ই-বুক (PDF)', cover:b.cover, sample:b.sample, wcId:b.id, price:{amount:b.price, regular:b.regular}});
        }).join('');
      };
      if(fl) fl.addEventListener('click', function(e){ var x = e.target.closest('button'); if(!x) return; $$('button', fl).forEach(function(y){ y.setAttribute('aria-pressed', y === x); }); draw(x.getAttribute('data-series')); });
      draw('all');
    }
    var bd = $('[data-bundles]'); if(bd && window.MK_BUNDLES) bd.innerHTML = window.MK_BUNDLES.map(bundleCard).join('');
  }

  function initTeachers(){
    $$('[data-teacher]').forEach(function(el){
      var t = window.MK_TEACHERS && window.MK_TEACHERS[el.getAttribute('data-teacher')]; if(!t){ el.remove(); return; }
      el.innerHTML = '<img src="' + esc(t.photo) + '" alt="' + esc(t.name) + '" width="132" height="132" loading="lazy">' +
        '<div><h3>' + esc(t.name) + '</h3><p class="tcard__role">' + esc(t.role) + '</p><p>' + esc(t.bio) + '</p>' + (t.url ? '<a class="link tcard__more" href="' + esc(t.url) + '">বিস্তারিত পরিচিতি →</a>' : '') + '</div>';
    });
  }

  /* ---------- live links from one config ---------- */
  function initLinks(){
    var S = window.MK_SITE; if(!S) return;
    $$('[data-route]').forEach(function(a){ var r = S.routes[a.getAttribute('data-route')]; if(r) a.href = r; });
    $$('[data-wa]').forEach(function(a){ a.href = S.whatsapp; });
    $$('[data-wa-text]').forEach(function(a){ a.href = S.whatsapp + (S.whatsapp.indexOf('?') < 0 ? '?' : '&') + 'text=' + encodeURIComponent(a.getAttribute('data-wa-text')); });
    $$('[data-community]').forEach(function(a){ a.href = S.community; });
    $$('[data-mail]').forEach(function(a){ a.href = 'mailto:' + S.email; });
    $$('[data-tel]').forEach(function(a){ a.href = S.tel; });
  }

  /* ---------- theme ---------- */
  function initTheme(){
    var root = document.documentElement, busy = false;
    $$('[data-theme-toggle]').forEach(function(btn){
      btn.addEventListener('click', function(){
        if (busy) return;
        function swap(){
          var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
          root.setAttribute('data-theme', next);
          root.setAttribute('data-palette', next === 'light' ? 'clipio' : 'gradient');
          try{ localStorage.setItem('mk-theme-v2', next); }catch(e){}
          syncTheme();
        }
        /* Circular reveal from the button, same effect as the live site (View Transitions API).
           Falls back to an instant switch in older browsers and under reduced motion. */
        var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!document.startViewTransition || reduce){ swap(); return; }
        var r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
        var R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        busy = true;
        var t = document.startViewTransition(swap);
        t.ready.then(function(){
          root.animate({clipPath:['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + R + 'px at ' + x + 'px ' + y + 'px)']},
            {duration:700, easing:'ease-in-out', pseudoElement:'::view-transition-new(root)'});
        }).catch(function(){});
        t.finished.then(function(){ busy = false; }, function(){ busy = false; });
      });
    });
    function syncTheme(){
      var dark = root.getAttribute('data-theme') === 'dark';
      $$('[data-theme-toggle]').forEach(function(b){ b.setAttribute('aria-pressed', dark); b.setAttribute('aria-label', dark ? 'লাইট মোড' : 'ডার্ক মোড'); });
    }
    syncTheme();
  }

  /* ---------- language (same data-en pattern the live site uses) ---------- */
  function initLang(){
    var root = document.documentElement;
    function apply(lang){
      $$('[data-en]').forEach(function(el){
        if(!el.hasAttribute('data-bn')) el.setAttribute('data-bn', el.textContent);
        el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-bn');
      });
      root.lang = lang === 'en' ? 'en' : 'bn';
      $$('[data-lang-toggle]').forEach(function(b){
        b.textContent = lang === 'en' ? 'বাং' : 'EN';
        b.setAttribute('aria-label', lang === 'en' ? 'বাংলায় দেখুন' : 'View in English');
      });
    }
    var cur = 'bn'; try{ cur = localStorage.getItem('mk-lang') || 'bn'; }catch(e){}
    if(cur === 'en') apply('en');
    $$('[data-lang-toggle]').forEach(function(b){
      b.addEventListener('click', function(){
        cur = cur === 'en' ? 'bn' : 'en';
        try{ localStorage.setItem('mk-lang', cur); }catch(e){}
        apply(cur);
      });
    });
  }

  /* ---------- drawer ---------- */
  function initDrawer(){
    var d = $('#drawer'), open = $('[data-menu-open]'); if(!d || !open) return;
    var lastFocus;
    function show(){ lastFocus = document.activeElement; d.classList.add('is-open'); d.removeAttribute('hidden'); open.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; var f = $('[data-menu-close]', d); f && f.focus(); }
    function hide(){ d.classList.remove('is-open'); d.setAttribute('hidden', ''); open.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); }
    open.addEventListener('click', show);
    $$('[data-menu-close]', d).forEach(function(b){ b.addEventListener('click', hide); });
    $$('nav a', d).forEach(function(a){ a.addEventListener('click', hide); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && d.classList.contains('is-open')) hide(); });
    window.addEventListener('resize', function(){ if(window.innerWidth >= 1220 && d.classList.contains('is-open')) hide(); });
  }

  /* ---------- one-year tracks: "which course is for me?" ---------- */
  function trackHint(slug){
    var T = window.MK_TRACKS, me = slug === T.a.slug ? T.a : T.b, other = me === T.a ? T.b : T.a;
    return '<div class="track-hint"><p><b>এই কোর্সটি ' + esc(me.tag === 'শূন্য থেকে শুরু' ? 'শূন্য থেকে শুরু করা শিক্ষার্থীদের' : 'আরবি জানা শিক্ষার্থীদের') + ' জন্য।</b> ' + esc(me.lead) + '</p>' +
      '<p>' + esc(other.tag) + '? তাহলে <a class="link" href="course.html?c=' + esc(other.slug) + '">' + esc(other.name) + '</a> দেখুন, অথবা <a class="link" href="index.html#which-course">দুই কোর্সের পার্থক্য</a> মিলিয়ে নিন।</p></div>';
  }
  function initTracks(){
    var host = $('[data-tracks]'); var T = window.MK_TRACKS; if(!host || !T) return;
    function card(t, cls){
      var c = (window.MK_COURSES || []).filter(function(x){ return x.slug === t.slug; })[0] || {};
      return '<article class="track ' + cls + '">' +
        '<div class="track__top"><span class="track__tag">' + esc(t.tag) + '</span><span class="track__ar" lang="ar" dir="rtl">' + esc(t.ar) + '</span></div>' +
        '<h3>' + esc(t.name) + '</h3><p>' + esc(t.lead) + '</p>' +
        '<ul class="track__facts"><li><span>মেয়াদ</span><b>১ বছর</b></li><li><span>ক্লাস</span><b>' + esc(t.days) + '</b></li><li><span>মাসিক</span><b>৳১,০০০</b></li></ul>' +
        '<div class="track__btns"><a class="btn btn--primary" href="course.html?c=' + esc(t.slug) + '">বিস্তারিত ও সিলেবাস</a>' +
        (c.enrol ? '<a class="btn btn--secondary" href="enrol.html?c=' + esc(t.slug) + '">ভর্তি হোন</a>' : '') + '</div>' +
      '</article>';
    }
    var rows = T.rows.map(function(r){
      return '<tr><th scope="row">' + esc(r[0]) + '</th><td data-label="' + esc(T.a.name) + '">' + esc(r[1]) + '</td><td data-label="' + esc(T.b.name) + '">' + esc(r[2]) + '</td></tr>';
    }).join('');
    host.innerHTML =
      '<div class="tracks">' + card(T.a, 'track--a') + card(T.b, 'track--b') + '</div>' +
      '<div class="decide"><b>এক প্রশ্নে সিদ্ধান্ত:</b> আপনি কি "এসো আরবি শিখি" বা সমমানের কিতাব (কওমি: হেদায়াতুন নাহু/কাফিয়া, আলিয়া: দাখিল) শেষ করেছেন?' +
        '<ul><li><span>হ্যাঁ</span><span class="decide__t"><a class="link" href="course.html?c=' + esc(T.a.slug) + '">' + esc(T.a.name) + '</a></span></li><li><span>না / নিশ্চিত নই</span><span class="decide__t"><a class="link" href="course.html?c=' + esc(T.b.slug) + '">' + esc(T.b.name) + '</a>, অথবা আগে <a class="link" href="#" data-route="level">ফ্রি লেভেল টেস্ট</a> দিন</span></li></ul></div>' +
      '<details class="diff-wrap"><summary>বিস্তারিত পার্থক্য</summary>' +
        '<div class="diff-scroll"><table class="diff"><thead><tr><th scope="col">বিষয়</th><th scope="col">' + esc(T.a.name) + '</th><th scope="col">' + esc(T.b.name) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '</details>';
  }

  /* ---------- course detail template ---------- */
  /* course key-info rows: small icon + label + value; a trailing "(…)" becomes a lighter note line */
  var KI_PATHS = {
    'ধরন':'<path d="M4 6.5h16v10H4z"/><path d="M9 20h6M12 16.5V20"/>',
    'ক্লাস':'<rect x="3.5" y="5" width="17" height="12" rx="2"/><path d="M10.5 9l4 2-4 2z"/>',
    'মেয়াদ':'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    'প্রতি ক্লাস':'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M10 3h4"/>',
    'সময়সূচি':'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    'প্ল্যাটফর্ম':'<rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 10.5l6-3.5v10l-6-3.5"/>',
    'মোট ভিডিও':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5l5 2.5-5 2.5z"/>',
    'অ্যাক্সেস':'<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0"/>',
    'ব্যাচ':'<circle cx="9" cy="9" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9.5" r="2.5"/><path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5"/>',
    'শিক্ষা উপকরণ':'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>'
  };
  function keyRow(r){
    var v = String(r[1]), note = '';
    var m = /^(.*?)\s*\(([^()]+)\)\s*$/.exec(v);
    if(m && m[1]){ v = m[1]; note = m[2]; }
    var ico = KI_PATHS[r[0]] || '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v5M12 16h.01"/>';
    return '<li' + (r[0] === 'সময়সূচি' ? ' class="keyinfo__wide"' : '') + '>' +
      '<div><span class="keyinfo__lab"><svg class="keyinfo__i" viewBox="0 0 24 24" aria-hidden="true">' + ico + '</svg>' + r[0] + '</span><b>' + esc(v) + '</b>' + (note ? '<small class="keyinfo__note">' + esc(note) + '</small>' : '') + '</div></li>';
  }

  function initDetail(){
    var host = $('[data-course-detail]'); if(!host || !window.MK_COURSES) return;
    var slug = new URLSearchParams(location.search).get('c') || 'basic-conversation';
    var c = window.MK_COURSES.filter(function(x){ return x.slug === slug; })[0];
    if(!c){ host.innerHTML = '<div class="wrap section"><h1 class="h2">কোর্সটি পাওয়া যায়নি</h1><p class="lead">লিংকটি পুরোনো হতে পারে। <a class="link" href="courses.html">সব কোর্স দেখুন</a></p></div>'; return; }
    document.title = c.title + ' | মুসকান এরাবিক একাডেমি';
    var price = priceHTML(c.price);
    var info = [
      ['ধরন', DELIVERY[c.delivery]], ['ক্লাস', c.classes || c.lessons], ['মেয়াদ', c.duration], ['প্রতি ক্লাস', c.classLength],
      ['সময়সূচি', c.schedule], ['প্ল্যাটফর্ম', c.platform], ['মোট ভিডিও', c.videoTime], ['অ্যাক্সেস', c.access],
      ['ব্যাচ', c.batch], ['শিক্ষা উপকরণ', c.resources]
    ].filter(function(r){ return r[1]; });
    var isRec = c.category === 'recorded' && c.price && c.price.amount > 0;
    var buyHref = isRec ? 'book-checkout.html?b=c-' + c.slug : 'enrol.html?c=' + c.slug;
    var enrolLabel = isRec ? 'কোর্সটি কিনুন' : ((c.enrol && c.enrol.label) || 'কোর্সে ভর্তি হোন');
    var enrolNote = 'চেকআউটে আপনার তথ্য দিন ও পেমেন্টের মাধ্যম বেছে নিন। পরে ফি পাঠিয়ে জানালেই ক্লাসে যুক্ত করা হবে।';
    function sec(title, body){ return body ? '<section class="dsec dgrid"><h2>' + title + '</h2><div>' + body + '</div></section>' : ''; }
    function list(a){ return a && a.length ? '<ul class="checks">' + a.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; }
    var curriculum = c.curriculum && c.curriculum.length ? '<ol class="modules">' + c.curriculum.map(function(m){ return '<li><b>' + esc(m.h) + '</b>' +
      (m.ar ? '<ol class="arlist" lang="ar" dir="rtl">' + m.ar.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '') +
      (m.d ? '<span>' + esc(m.d) + '</span>' : '') +
      (m.chips ? '<ul class="archips" lang="ar" dir="rtl">' + m.chips.map(function(x){ return '<li>قِصَصٌ فِي ' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      '</li>'; }).join('') + '</ol>' : '';
    function table(head, rows, cls){ return '<div class="tbl-wrap"><table class="tbl ' + (cls||'') + '"><thead><tr>' + head.map(function(h){ return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function(r){ return '<tr>' + r.map(function(x, n){ return (n ? '<td data-label="' + head[n] + '">' : '<th scope="row">') + esc(x) + (n ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
    var ICON = {
      num: null,
      check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg>',
      star: '<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
      plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
      info: '<svg viewBox="0 0 24 24"><path d="M12 11v6M12 7.5v.5"/><circle cx="12" cy="12" r="9"/></svg>'
    };
    function cards(a, kind){ return a && a.length ? '<ul class="fcards fcards--' + (kind || 'num') + '">' + a.map(function(x, n){ return '<li><span class="fcards__i" aria-hidden="true">' + (ICON[kind] || (n + 1).toLocaleString('bn-BD')) + '</span><span class="fcards__t">' + esc(x) + '</span></li>'; }).join('') + '</ul>' : ''; }
    var rich = !!(c.syllabus || c.weekDays);
    var syllabus = c.syllabus ? '<div class="terms">' + c.syllabus.map(function(t){
      return '<article class="term"><header class="term__head"><b>' + esc(t.term) + '</b><span>' + esc(t.months) + '</span></header>' +
        '<h3 class="term__sub">ক্লাসে যে কিতাবগুলো পড়ানো হবে</h3>' +
        '<ol class="books">' + t.books.map(function(x, n){ var p = x.split(' – '); return '<li><span class="books__n" lang="ar">' + (n + 1).toLocaleString('ar-EG') + '</span><span class="books__t" lang="ar" dir="rtl"><b>' + esc(p[0]) + '</b>' + (p.length > 1 ? '<small>' + esc(p.slice(1).join(' · ')) + '</small>' : '') + '</span></li>'; }).join('') + '</ol>' + (t.extra ? '<p class="term__note">' + esc(t.extra) + '</p>' : '') +
        '<h3 class="term__sub">উস্তাদের তত্ত্বাবধানে ব্যক্তিগত পাঠ</h3>' +
        (t.privateChips ? '<p class="term__note">' + esc(t.privateNote) + '</p><ul class="archips" lang="ar" dir="rtl">' + t.privateChips.map(function(x){ return '<li>قِصَصٌ فِي ' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p class="term__note">' + esc(t.privateNote) + '</p>') +
      '</article>'; }).join('') + '</div>' : '';
    var WEEK = ['শনি','রবি','সোম','মঙ্গল','বুধ','বৃহস্পতি','শুক্র'];
    var week = c.weekDays ? '<ul class="week">' + WEEK.map(function(d){ var on = c.weekDays.indexOf(d) > -1; return '<li class="' + (on ? 'is-on' : '') + '"><span>' + d + '</span><i>' + (on ? 'ক্লাস' : '—') + '</i></li>'; }).join('') + '</ul>' + (c.weekTime ? '<p class="week__time">' + esc(c.weekTime) + '</p>' : '') : '';
    var fees = c.feeTable ? table(['খাত','পরিমাণ','বিবরণ'], c.feeTable, 'tbl--fee') + (c.feeNote ? '<p class="term__note">' + esc(c.feeNote) + '</p>' : '') : list(c.fees);
    var reqs = c.reqTable ? table(['আপনার পটভূমি','ভর্তির ন্যূনতম যোগ্যতা'], c.reqTable) : list(c.requirements);
    var teacher = c.instructor && window.MK_TEACHERS[c.instructor];
    var teacherHTML = teacher ? '<div class="tcard"><img src="' + esc(teacher.photo) + '" alt="' + esc(teacher.name) + '" width="132" height="132" loading="lazy"><div><h3>' + esc(teacher.name) + '</h3><p class="tcard__role">' + esc(teacher.role) + '</p><p>' + esc(teacher.bio) + '</p></div></div>' : '';
    var media = c.image
      ? '<div class="dhero__media"><img src="' + esc(c.image.src) + '" alt="' + esc(c.title) + ' কোর্সের পোস্টার" width="' + c.image.w + '" height="' + c.image.h + '" fetchpriority="high"></div>'
      : '<div class="dhero__media"><div class="fallback-cover" role="img" aria-label="' + esc(c.title) + '"><span class="ar" lang="ar">' + esc(c.fallbackAr || 'مُسْكَان') + '</span><span>' + esc(DELIVERY[c.delivery]) + '</span></div></div>';

    host.innerHTML =
      '<div class="wrap">' +
        '<nav class="crumbs" aria-label="অবস্থান"><ol><li><a href="index.html">হোম</a></li><li><a href="courses.html">কোর্স</a></li><li aria-current="page">' + esc(c.title) + '</li></ol></nav>' +
        '<div class="dhero">' +
          '<div>' +
            '<span class="badge">' + esc(c.typeLabel || DELIVERY[c.delivery]) + '</span>' +
            '<h1>' + esc(c.title) + '</h1>' +
            (c.short ? '<p class="dhero__desc">' + esc(c.short) + '</p>' : '') +
            '<div class="buybox">' +
              (price ? '<div class="price">' + price + '</div>' : '') +
              (c.enrol ? '<a class="btn btn--primary btn--enrol" data-enrol-main href="' + esc(buyHref) + '">' + esc(enrolLabel) + ' <span aria-hidden="true">→</span></a>' : '') +
              (isRec ? '<button type="button" class="btn btn--secondary btn--enrol" data-add-cart="c-' + esc(c.slug) + '">কার্টে যোগ করুন</button>' : '') +
              '<p class="buybox__note">' + (isRec ? 'চাইলে বইয়ের সাথে একসঙ্গে কিনতে পারেন: কার্টে যোগ করে চেকআউটে একবারেই পেমেন্ট করুন।' : enrolNote) + '</p>' +
            '</div>' +
          '</div>' +
          media +
        '</div>' +
        (info.length ? '<ul class="keyinfo">' + info.map(keyRow).join('') + '</ul>' : '') +
        (window.MK_TRACKS && (c.slug === MK_TRACKS.a.slug || c.slug === MK_TRACKS.b.slug) ? trackHint(c.slug) : '') +
        sec('কার জন্য', c.audience ? (rich ? cards(c.audience, 'check') : list(c.audience)) : (c.prerequisites ? '<p>' + esc(c.prerequisites) + '</p>' : '')) +
        sec('ভর্তি যোগ্যতা', reqs) +
        sec('কোর্সে যা থাকছে', rich ? cards(c.benefits) : list(c.benefits)) +
        sec(c.syllabus ? 'সিলেবাস ও কিতাব' : 'কোর্সের কাঠামো', syllabus || curriculum) +
        sec('সাপ্তাহিক ক্লাস', week) +
        sec('ফি ও পরিশোধ', fees ? fees + (c.enrol ? '<p class="cta-inline"><a class="btn btn--primary btn--sm btn--enrol" href="' + esc(buyHref) + '">' + esc(enrolLabel) + ' <span aria-hidden="true">→</span></a><a class="link" href="payment.html">পেমেন্টের মাধ্যম দেখুন</a></p>' : '') : '') +
        sec('কোর্স শেষে যা পারবেন', rich ? cards(c.outcomes, 'star') : list(c.outcomes)) +
        sec('ঐচ্ছিক অতিরিক্ত শেখা', rich ? cards(c.extras, 'plus') : list(c.extras)) +
        sec('শিক্ষক', teacherHTML) +
        sec('গুরুত্বপূর্ণ তথ্য', rich ? cards(c.notes, 'info') : list(c.notes)) +
        '<section class="dsec dgrid"><h2>প্রশ্ন আছে?</h2><div>' + (c.enrol ? '<p class="cta-inline"><a class="btn btn--primary btn--sm btn--enrol" href="' + esc(buyHref) + '">' + esc(enrolLabel) + ' <span aria-hidden="true">→</span></a><span class="cta-inline__t">সব তথ্য জেনে প্রস্তুত? দুই মিনিটে ভর্তি সম্পন্ন করুন।</span></p>' : '') + '<p class="notice">ভর্তির আগে যেকোনো প্রশ্ন হোয়াটসঅ্যাপে করতে পারেন: <a class="link" data-wa href="#">' + esc(window.MK_SITE.whatsappDisplay) + '</a></p></div></section>' +
      '</div>';
  }

  /* course page: slim enrol bar that slides in under the header once the
     main enrol button has scrolled away, and steps aside near the page end */
  function initEnrolBar(){
    var main = $('[data-enrol-main]'); if(!main || !('IntersectionObserver' in window)) return;
    var slug = new URLSearchParams(location.search).get('c') || 'basic-conversation';
    var c = (window.MK_COURSES || []).filter(function(x){ return x.slug === slug; })[0]; if(!c) return;
    var p = priceHTML(c.price);
    var bar = document.createElement('div');
    bar.className = 'enrolbar'; bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<div class="wrap enrolbar__in"><div class="enrolbar__t"><b>' + esc(c.title) + '</b>' + (p ? '<span class="enrolbar__p">' + p + '</span>' : '') + '</div>' +
      '<a class="btn btn--primary btn--sm" tabindex="-1" href="' + esc(main.getAttribute('href')) + '">' + esc(main.textContent.replace('→', '').trim()) + '</a></div>';
    document.body.appendChild(bar);
    var hdr = $('.header');
    function place(){ bar.style.top = (hdr ? hdr.getBoundingClientRect().bottom : 0) + 'px'; }
    place(); addEventListener('resize', place);
    var mainOut = false, endIn = false;
    function sync(){ var on = mainOut && !endIn; bar.classList.toggle('is-on', on); bar.setAttribute('aria-hidden', on ? 'false' : 'true'); bar.querySelector('a').tabIndex = on ? 0 : -1; }
    function check(){ var hb = hdr ? hdr.getBoundingClientRect().bottom : 0; mainOut = main.getBoundingClientRect().bottom < hb; sync(); }
    addEventListener('scroll', check, {passive:true}); check();
    var end = $('.footer') || $('footer'); if(end) new IntersectionObserver(function(e){ endIn = e[0].isIntersecting; sync(); }).observe(end);
  }

  /* admission form page (enrol.html?c=slug). Front-end only for now:
     the online submit will be connected later. Until then the filled form
     opens a WhatsApp message (and, for checkout courses, the existing
     checkout link) so nothing is lost. No data is stored or sent anywhere. */
  /* custom dropdown in the site font: the phone's native picker can't be styled.
     The real <select> stays in the form (hidden) and keeps the value. */
  function enhanceSelect(sel){
    if(sel.getAttribute('data-csel')) return; sel.setAttribute('data-csel', '1');
    var wrap = document.createElement('div'); wrap.className = 'csel';
    sel.parentNode.insertBefore(wrap, sel); wrap.appendChild(sel);
    sel.classList.add('csel__native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    var id = sel.id; var lab = id && document.querySelector('label[for="' + id + '"]');
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'csel__btn';
    btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
    if(lab){ lab.id = lab.id || id + '-l'; btn.setAttribute('aria-labelledby', lab.id + ' ' + id + '-v'); lab.setAttribute('for', id + '-b'); btn.id = id + '-b'; }
    btn.innerHTML = '<span class="csel__v" id="' + id + '-v"></span><svg class="csel__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>';
    var list = document.createElement('ul'); list.className = 'csel__list'; list.setAttribute('role', 'listbox'); list.hidden = true; list.tabIndex = -1;
    wrap.appendChild(btn); wrap.appendChild(list);
    var items = [];
    [].forEach.call(sel.children, function(ch){
      if(ch.tagName === 'OPTGROUP'){
        var h = document.createElement('li'); h.className = 'csel__g'; h.setAttribute('role', 'presentation'); h.textContent = ch.label; list.appendChild(h);
        [].forEach.call(ch.children, add);
      } else add(ch);
    });
    function add(o){
      var li = document.createElement('li'); li.className = 'csel__o' + (o.value ? '' : ' csel__o--ph'); li.setAttribute('role', 'option'); li.setAttribute('data-v', o.value); li.textContent = o.textContent; li.id = id + '-o' + items.length;
      list.appendChild(li); items.push(li);
    }
    var act = -1;
    function sync(){
      var o = sel.options[sel.selectedIndex];
      btn.querySelector('.csel__v').textContent = o ? o.textContent : '';
      btn.classList.toggle('is-ph', !sel.value);
      items.forEach(function(li){ li.setAttribute('aria-selected', li.getAttribute('data-v') === sel.value ? 'true' : 'false'); });
    }
    function setAct(i){ act = Math.max(0, Math.min(items.length - 1, i)); items.forEach(function(li, n){ li.classList.toggle('is-act', n === act); }); list.setAttribute('aria-activedescendant', items[act].id); items[act].scrollIntoView({block:'nearest'}); }
    function open(){ list.hidden = false; wrap.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); var cur = items.map(function(li){ return li.getAttribute('data-v'); }).indexOf(sel.value); setAct(cur > -1 ? cur : 0); list.focus(); }
    function close(focus){ list.hidden = true; wrap.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); if(focus) btn.focus(); }
    function pick(li){ sel.value = li.getAttribute('data-v'); sync(); sel.dispatchEvent(new Event('change', {bubbles:true})); close(true); }
    btn.addEventListener('click', function(){ list.hidden ? open() : close(); });
    btn.addEventListener('keydown', function(e){ if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){ e.preventDefault(); open(); } });
    list.addEventListener('click', function(e){ var li = e.target.closest('.csel__o'); if(li) pick(li); });
    list.addEventListener('keydown', function(e){
      if(e.key === 'ArrowDown'){ e.preventDefault(); setAct(act + 1); }
      else if(e.key === 'ArrowUp'){ e.preventDefault(); setAct(act - 1); }
      else if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pick(items[act]); }
      else if(e.key === 'Escape' || e.key === 'Tab'){ close(e.key === 'Escape'); }
    });
    document.addEventListener('click', function(e){ if(!wrap.contains(e.target)) close(); });
    new MutationObserver(function(){ var inv = sel.getAttribute('aria-invalid'); if(inv) btn.setAttribute('aria-invalid', inv); else btn.removeAttribute('aria-invalid'); }).observe(sel, {attributes:true, attributeFilter:['aria-invalid']});
    sync();
  }

  /* book checkout (book-checkout.html?b=ID,ID). DEMO: to be wired to
     WooCommerce later. Until then the filled form becomes a WhatsApp message;
     nothing is stored or sent anywhere. */
  /* tiny local cart (demo, this browser only) — WooCommerce cart later */
  var CART_KEY = 'mk-cart';
  function cartGet(){ try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]').map(String); } catch(e){ return []; } }
  function cartSet(a){ try { localStorage.setItem(CART_KEY, JSON.stringify(a)); } catch(e){} cartBadge(); }
  function cartBadge(){
    var n = cartGet().length;
    $$('[data-route="cart"]').forEach(function(el){
      el.setAttribute('href', 'book-checkout.html');
      var s = el.querySelector('.cart-n'); if(!s){ s = document.createElement('span'); s.className = 'cart-n'; el.appendChild(s); el.style.position = 'relative'; }
      s.textContent = n ? bnNum(n) : ''; s.hidden = !n;
      el.setAttribute('aria-label', 'কার্ট' + (n ? ': ' + bnNum(n) + 'টি বই' : ''));
    });
  }
  function initCart(){
    cartBadge();
    document.addEventListener('click', function(e){
      var b = e.target.closest('[data-add-cart]'); if(!b) return;
      var id = b.getAttribute('data-add-cart'), c = cartGet();
      if(c.indexOf(id) < 0){ c.push(id); cartSet(c); }
      b.classList.add('is-added');
      b.innerHTML = b.querySelector('.bcard__cl') ? '<span class="bcard__cl">কার্টে আছে ✓</span><span class="bcard__cs">কার্টে আছে ✓</span>' : 'কার্টে আছে ✓';
      var t = $('.cart-toast'); if(!t){ t = document.createElement('div'); t.className = 'cart-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
      t.innerHTML = 'কার্টে যোগ হয়েছে (' + bnNum(cartGet().length) + 'টি) · <a href="book-checkout.html">চেকআউটে যান →</a>';
      t.classList.add('is-on'); clearTimeout(t._h); t._h = setTimeout(function(){ t.classList.remove('is-on'); }, 3200);
    });
    // mark books already in the cart
    var c = cartGet();
    $$('[data-add-cart]').forEach(function(b){ if(c.indexOf(b.getAttribute('data-add-cart')) > -1){ b.classList.add('is-added'); b.innerHTML = b.querySelector('.bcard__cl') ? '<span class="bcard__cl">কার্টে আছে ✓</span><span class="bcard__cs">কার্টে আছে ✓</span>' : 'কার্টে আছে ✓'; } });
  }

  /* ---------- shared catalog (books, sets, recorded courses) ---------- */
  function shopCatalog(){
    var cat = [];
    (window.MK_BUNDLES || []).forEach(function(b){ cat.push({id:String(b.wcId), kind:'set', title:b.title, sub:b.sub || 'পূর্ণ সেট', price:b.price.amount, cover:(b.covers || [])[0]}); });
    (window.MK_BOOKS_ALL || []).forEach(function(b){ cat.push({id:String(b.id), kind:'book', title:b.title, sub:'ই-বুক (PDF)', price:b.price, cover:b.cover, sample:b.sample}); });
    (window.MK_BOOKS || []).forEach(function(b){ if(!cat.some(function(x){ return x.id === String(b.wcId); })) cat.push({id:String(b.wcId), kind:'book', title:b.title, sub:b.type || 'ই-বুক (PDF)', price:b.price.amount, cover:b.cover, sample:b.sample}); });
    (window.MK_COURSES || []).forEach(function(c){ cat.push({id:'c-' + c.slug, slug:c.slug, kind:c.category === 'recorded' ? 'course' : 'live', title:c.title, sub:c.lessons || c.classes || '', price:c.price && c.price.amount, cover:c.image && c.image.src, ar:c.fallbackAr || 'مُسْكَان', c:c}); });
    return cat;
  }
  /* DEMO account store: this browser only. Never stores a password. */
  function demoGet(k, d){ try { return JSON.parse(localStorage.getItem(k)) || d; } catch(e){ return d; } }
  function demoPut(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  function demoSave(o){ var a = demoGet('mk-demo-orders', []); o.no = 1000 + a.length + 1; o.date = new Date().toISOString(); o.status = 'pending'; a.unshift(o); demoPut('mk-demo-orders', a); return o.no; }
  function demoOrders(){
    var a = demoGet('mk-demo-orders', []);
    if(a.length) return {list:a, sample:false};
    return {sample:true, list:[
      {no:1002, type:'enrol', course:'diploma-arabic', lines:[['ডিপ্লোমা ইন এরাবিক · ভর্তি ফি', 1000], ['ডিপ্লোমা ইন এরাবিক · প্রথম মাসের বেতন', 1000]], total:2000, name:'আব্দুল্লাহ', email:'student@example.com', phone:'01XXXXXXXXX', pay:'বিকাশ / নগদ / রকেট', trx:'DEMO12345', date:new Date().toISOString(), status:'done'},
      {no:1001, type:'shop', items:['2435','2469','c-basic-arabic-language'], lines:[['আরবি আলাপন ১ম খণ্ড', 250], ['গল্পে গল্পে আরবি ১ম খণ্ড', 99], ['বেসিক আরবি ভাষা শিক্ষা কোর্স', 2500]], total:2849, name:'আব্দুল্লাহ', email:'student@example.com', phone:'01XXXXXXXXX', pay:'Dutch-Bangla Bank Limited', trx:'', date:new Date(Date.now() - 864e5 * 6).toISOString(), status:'done'}]};
  }
  function bnDate(s){ var d = new Date(s); return bnNum(d.getDate()) + ' ' + ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'][d.getMonth()] + ' ' + String(d.getFullYear()).replace(/\d/g, function(n){ return '০১২৩৪৫৬৭৮৯'[n]; }); }
  /* congratulations card (checkout done panel + dashboard) */
  /* welcome letter: owner's card text, softened; notes differ for live / recorded / books */
  var MK_ADDRESS = 'অস্থায়ী কার্যালয়: ৩/৪, রোড-০২, ব্লক এল, বনানী, ঢাকা-১২১২';
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,1 14.6,6.6 20.5,3.5 17.4,9.4 23,12 17.4,14.6 20.5,20.5 14.6,17.4 12,23 9.4,17.4 3.5,20.5 6.6,14.6 1,12 6.6,9.4 3.5,3.5 9.4,6.6"/></svg>';
  var ORN = '<span class="orn" aria-hidden="true"><i></i>' + STAR + '<i></i></span>';
  function orderKinds(o){
    var k = {};
    if(o.type === 'enrol'){ var c = (window.MK_COURSES || []).filter(function(x){ return x.slug === o.course; })[0]; k[c && c.category === 'recorded' ? 'rec' : 'live'] = 1; }
    (o.items || []).forEach(function(i){ k[/^c-/.test(i) ? 'rec' : 'book'] = 1; });
    return k;
  }
  function welcomeHTML(k){
    var IC = {
      live:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="13" height="14" rx="2.5"/><path d="M16 10l5-3v10l-5-3"/></svg>',
      rec:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5z"/></svg>',
      book:'<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
      key:'<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>'
    };
    var practice = 'ভালো অগ্রগতি ও মূল্যায়নের জন্য নিয়মিত হোমওয়ার্ক ও অনুশীলন করবেন, এই আশা রাখি।';
    var G = [];
    if(k.live) G.push({t:'লাইভ ক্লাস', i:IC.live, n:['নির্ধারিত সময়ে লাইভ ক্লাসে সরাসরি উপস্থিত থাকার চেষ্টা করবেন, ইনশাআল্লাহ।', 'কোনো কারণে ক্লাসে থাকতে না পারলে আগে থেকে আমাদের জানিয়ে দেবেন।', practice]});
    if(k.rec) G.push({t:'রেকর্ডেড ক্লাস', i:IC.rec, n:['রেকর্ডেড ক্লাসগুলো নিজের সুবিধামতো সময়ে দেখতে পারবেন, ইনশাআল্লাহ।'].concat(k.live ? [] : [practice])});
    if(k.book) G.push({t:'বইয়ের PDF', i:IC.book, n:['বইগুলো শুধু নিজের পড়ার জন্য; অনুগ্রহ করে কপি বা অন্যকে বিতরণ করবেন না।', 'ড্যাশবোর্ড থেকে যতবার দরকার ডাউনলোড করতে পারবেন।']});
    G.push({t:'জরুরি নীতিমালা', i:IC.key, key:true, n:['পেমেন্ট সম্পন্ন হওয়ার পর ফি ফেরতযোগ্য নয়, ক্লাসে অংশ নেওয়া হোক বা না হোক।', 'প্রয়োজনে একাডেমির নিয়মনীতি পরিবর্তনের অধিকার কর্তৃপক্ষ সংরক্ষণ করে।']});
    return '<div class="wl">' +
      '<p class="wl__ar" lang="ar" dir="rtl">مَرْحَبًا بِكَ فِي أَكَادِيمِيَّةِ مُسْكَانَ الْعَرَبِيَّةِ<span>نَحْنُ سُعَدَاءُ بِانْضِمَامِكَ إِلَى عَائِلَتِنَا التَّعْلِيمِيَّةِ</span></p>' +
      '<p class="wl__bn">মুসকান এরাবিক একাডেমিতে আপনাকে আন্তরিক শুভেচ্ছা ও স্বাগতম! আপনি আমাদের পরিবারে যুক্ত হয়েছেন, এটা আমাদের জন্য আনন্দের।</p>' +
      ORN + '<h3 class="wl__h">কয়েকটি জরুরি কথা</h3>' +
      '<div class="wl__grid">' + G.map(function(g){
        return '<section class="wl__g' + (g.key ? ' wl__g--key' : '') + '"><h4><span>' + g.i + '</span>' + g.t + '</h4><ul>' + g.n.map(function(t){ return '<li>' + t + '</li>'; }).join('') + '</ul></section>';
      }).join('') + '</div></div>';
  }
  /* congratulations card (checkout done panel + dashboard) */
  function congrats(name, title, sub, no, paid, kinds){
    var chips = (sub ? String(sub).split(' · ') : []).map(function(c){ return '<span>' + esc(c) + '</span>'; }).join('') +
      '<span class="cg__st cg__st--' + (paid ? 'ok' : 'wait') + '"><i></i>' + (paid ? 'পরিশোধিত' : 'পেমেন্ট যাচাই চলছে') + '</span>';
    return '<div class="cg">' +
      '<div class="cg__head">' +
        '<span class="cg__seal" aria-hidden="true">' + STAR + '<svg class="cg__tick" viewBox="0 0 24 24"><path d="M6.5 12.5l3.8 3.8L17.5 9"/></svg></span>' +
        '<p class="cg__ar" lang="ar" dir="rtl">مَبْرُوكٌ</p>' +
        '<h2 class="cg__h">অভিনন্দন' + (name ? ', <span>' + esc(name) + '</span>' : '') + '!</h2>' +
        '<p class="cg__t">' + esc(title) + '</p>' +
        '<div class="cg__chips">' + chips + '</div>' +
      '</div>' +
      (kinds ? '<div class="cg__letter">' + welcomeHTML(kinds) + '</div>' : '') +
      (no ? '<a class="cg__ticket" href="receipt.html?o=' + no + '"><span class="cg__ticket-l"><small lang="en">' + (paid ? 'MONEY RECEIPT' : 'ORDER RECEIPT') + '</small><b>' + (paid ? 'মানি রিসিট' : 'অর্ডারের রসিদ') + '</b><em lang="en">MA-' + no + '</em></span>' +
        '<span class="cg__ticket-r"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>দেখুন ও PDF ডাউনলোড</span></a>' : '') +
      '<p class="cg__dua">আল্লাহ আপনার শেখাকে সহজ ও বরকতময় করুন।</p>' +
    '</div>';
  }

  /* amount in Bangla words, e.g. ২,৮৪৯ -> দুই হাজার আটশত ঊনপঞ্চাশ */
  var BN_W = 'শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চৌদ্দ পনেরো ষোলো সতেরো আঠারো উনিশ বিশ একুশ বাইশ তেইশ চব্বিশ পঁচিশ ছাব্বিশ সাতাশ আঠাশ ঊনত্রিশ ত্রিশ একত্রিশ বত্রিশ তেত্রিশ চৌত্রিশ পঁয়ত্রিশ ছত্রিশ সাঁইত্রিশ আটত্রিশ ঊনচল্লিশ চল্লিশ একচল্লিশ বিয়াল্লিশ তেতাল্লিশ চুয়াল্লিশ পঁয়তাল্লিশ ছেচল্লিশ সাতচল্লিশ আটচল্লিশ ঊনপঞ্চাশ পঞ্চাশ একান্ন বাহান্ন তিপ্পান্ন চুয়ান্ন পঞ্চান্ন ছাপ্পান্ন সাতান্ন আটান্ন ঊনষাট ষাট একষট্টি বাষট্টি তেষট্টি চৌষট্টি পঁয়ষট্টি ছেষট্টি সাতষট্টি আটষট্টি ঊনসত্তর সত্তর একাত্তর বাহাত্তর তিয়াত্তর চুয়াত্তর পঁচাত্তর ছিয়াত্তর সাতাত্তর আটাত্তর ঊনআশি আশি একাশি বিরাশি তিরাশি চুরাশি পঁচাশি ছিয়াশি সাতাশি আটাশি ঊননব্বই নব্বই একানব্বই বিরানব্বই তিরানব্বই চুরানব্বই পঁচানব্বই ছিয়ানব্বই সাতানব্বই আটানব্বই নিরানব্বই'.split(' ');
  function bnWords(n){
    n = Math.floor(n || 0); if(!n) return BN_W[0];
    var out = [], l = Math.floor(n / 100000), h = Math.floor(n % 100000 / 1000), s = Math.floor(n % 1000 / 100), r = n % 100;
    if(l) out.push(bnWords(l) + ' লক্ষ'); if(h) out.push(BN_W[h] + ' হাজার'); if(s) out.push(BN_W[s] + 'শত'); if(r) out.push(BN_W[r]);
    return out.join(' ');
  }

  /* receipt.html?o=NO (DEMO) */
  function initReceipt(){
    var host = $('[data-receipt]'); if(!host) return;
    var no = new URLSearchParams(location.search).get('o');
    var D = demoOrders(), o = D.list.filter(function(x){ return String(x.no) === String(no); })[0] || D.list[0];
    var paid = o.status === 'done', S = window.MK_SITE, lines = o.lines || [], amt = o.total || 0, isDon = o.type === 'donate';
    var seal = '<svg class="rc__seal" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="rcRing" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"/></defs>' +
      '<circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 3"/>' +
      '<text font-size="9.5" font-weight="700" letter-spacing="2.2" fill="currentColor"><textPath href="#rcRing">MUSKAN ARABIC ACADEMY • ' + (paid ? 'PAID' : 'PENDING') + ' • VERIFIED •</textPath></text>' +
      '<text x="60" y="58" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">' + (paid ? 'পরিশোধিত' : 'যাচাই চলছে') + '</text>' +
      '<text x="60" y="74" text-anchor="middle" font-size="8.5" fill="currentColor">' + bnDate(o.date) + '</text></svg>';
    var brand = '<div class="rc__brand"><span class="rc__logo"><img src="assets/img/logo.png" alt="" width="58" height="58"></span><div><b>মুসকান এরাবিক একাডেমি</b><small lang="en">MUSKAN ARABIC ACADEMY</small></div></div>';
    host.innerHTML = '<section class="section section--tight rc-page"><div class="wrap rc-wrap">' +
      '<div class="rc-bar no-print"><a class="link" href="account.html">← ড্যাশবোর্ডে ফিরুন</a><button type="button" class="btn btn--primary btn--sm" data-print><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>PDF ডাউনলোড</button></div>' +
      '<p class="acc-demo no-print"><b>ডেমো</b> ' + (D.sample ? 'নমুনা রসিদ। কেনা বা ভর্তি সম্পন্ন করলে আপনার দেওয়া তথ্য দিয়েই রসিদ তৈরি হবে।' : 'আসল সংস্করণে রসিদ স্বয়ংক্রিয়ভাবে তৈরি হয়ে ইমেইলেও যাবে।') + '</p>' +

      /* page 1: money receipt */
      '<article class="rc rc--paper">' +
        '<header class="rc__band">' + brand +
          '<div class="rc__title"><span lang="en">' + (isDon ? 'DONATION RECEIPT' : paid ? 'MONEY RECEIPT' : 'ORDER RECEIPT') + '</span><h1>' + (isDon ? 'দানের রসিদ' : paid ? 'মানি রিসিট' : 'অর্ডারের রসিদ') + '</h1></div></header>' +
        '<div class="rc__body">' +
          '<div class="rc__meta"><div><small>রসিদ নম্বর</small><b lang="en">MA-' + o.no + '</b></div><div><small>তারিখ</small><b>' + bnDate(o.date) + '</b></div><div><small>ধরন</small><b>' + ({enrol:'কোর্সে ভর্তি', gift:'কোর্স উপহার', donate:'ডোনেশন'}[o.type] || 'বই / রেকর্ডেড কোর্স') + '</b></div></div>' +
          '<p class="rc__ack">' + (paid ? 'কৃতজ্ঞতার সাথে প্রাপ্তি স্বীকার করা হচ্ছে যে, নিচের বিবরণ অনুযায়ী' : 'নিচের বিবরণ অনুযায়ী') + ' <b>' + esc(o.name || '') + '</b>-এর ' + (paid ? 'নিকট থেকে মোট <b>' + tk(amt) + '</b> গ্রহণ করা হয়েছে।' : 'অর্ডারে মোট <b>' + tk(amt) + '</b> পরিশোধযোগ্য।') + '</p>' +
          '<div class="rc__to"><div><small>প্রাপক</small><b>' + esc(o.name || '') + '</b></div><div><small>ইমেইল</small><span lang="en" dir="ltr">' + esc(o.email || '—') + '</span></div><div><small>ফোন</small><span lang="en" dir="ltr">' + esc(o.phone || '—') + '</span></div></div>' +
          '<table class="rc__tbl"><thead><tr><th>ক্রম</th><th>বিবরণ</th><th>টাকা</th></tr></thead><tbody>' +
            lines.map(function(r, i){ return '<tr><td>' + bnNum(i + 1) + '</td><td>' + esc(r[0]) + '</td><td>' + tk(r[1]) + '</td></tr>'; }).join('') +
          '</tbody></table>' +
          '<div class="rc__sum"><div class="rc__words"><small>কথায়</small><b>' + bnWords(amt) + ' টাকা মাত্র</b></div><div class="rc__total"><small>' + (paid ? 'মোট পরিশোধিত' : 'মোট পরিশোধযোগ্য') + '</small><b>' + tk(amt) + '</b></div></div>' +
          '<div class="rc__foot"><div class="rc__pay"><div><small>পেমেন্টের মাধ্যম</small><b>' + esc(o.pay || '—') + '</b></div><div><small>ট্রানজেকশন আইডি</small><b lang="en">' + esc(o.trx || '—') + '</b></div></div>' +
            '<div class="rc__stamp rc__stamp--' + (paid ? 'ok' : 'wait') + '">' + seal + '</div></div>' +
          '<p class="rc__thanks">' + ORN + (isDon ? 'জাযাকাল্লাহু খাইরান। আল্লাহ আপনার দান কবুল করুন।' : paid ? 'জাযাকাল্লাহু খাইরান। আপনার শেখা হোক বরকতময়।' : 'পেমেন্ট যাচাই হলে এই রসিদটি “মানি রিসিট” হয়ে যাবে।') + '</p>' +
        '</div>' +
        '<footer class="rc__base"><span>' + MK_ADDRESS + '</span><span lang="en">muskanarabic.com · ' + esc(S.whatsappDisplay) + '</span><span>কম্পিউটারে তৈরি রসিদ; স্বাক্ষরের প্রয়োজন নেই।</span></footer>' +
      '</article>' +

      /* page 2: welcome letter (not for donations / gifts) */
      (o.type === 'donate' || o.type === 'gift' ? '' : '<article class="rc rc--letter"><div class="lt__frame">' +
        '<span class="lt__corner lt__corner--tl"></span><span class="lt__corner lt__corner--tr"></span><span class="lt__corner lt__corner--bl"></span><span class="lt__corner lt__corner--br"></span>' +
        '<header class="lt__top"><span class="rc__logo"><img src="assets/img/logo.png" alt="" width="58" height="58"></span><b>মুসকান এরাবিক একাডেমি</b><small>' + MK_ADDRESS + '</small></header>' +
        '<p class="lt__bism" lang="ar" dir="rtl">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ</p>' +
        '<p class="lt__cong" lang="en">Congratulations</p>' +
        '<p class="lt__name">' + esc(o.name || '') + '</p>' +
        welcomeHTML(orderKinds(o)) +
        '<footer class="lt__sign"><span>শুভেচ্ছান্তে</span><b>মুসকান এরাবিক একাডেমি পরিবার</b><small lang="en">muskanarabic.com</small></footer>' +
      '</div></article>') +
      '</div></section>';
    $('[data-print]', host).addEventListener('click', function(){ window.print(); });
  }

  /* ---------- support.html: course gift, scholarship, donation (DEMO) ---------- */
  function initSupport(){
    var host = $('[data-support]'); if(!host) return;
    var WA = (window.MK_SITE.whatsapp || '').split('?')[0];
    var courses = (window.MK_COURSES || []).filter(function(c){ return c.status === 'published'; }).sort(function(a, b){ return a.order - b.order; });
    function fee(c){ var p = c.price || {}; if(p.mode === 'fixed') return p.amount; if(p.mode === 'admission_monthly') return (p.admission || 0) + (p.monthly || 0); return 0; }
    function feeTxt(c){ var p = c.price || {}; if(p.mode === 'fixed') return tk(p.amount); if(p.mode === 'admission_monthly') return 'ভর্তি ' + tk(p.admission) + ' + প্রথম মাস ' + tk(p.monthly); if(p.mode === 'free') return 'ফ্রি'; return 'ফি নিয়ে আমরা যোগাযোগ করব'; }
    var IC = {
      gift:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13M12 8S10.5 3 7.5 3.8C5 4.5 6.5 8 12 8zM12 8s1.5-5 4.5-4.2C19 4.5 17.5 8 12 8z"/></svg>',
      cap:'<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/></svg>',
      hand:'<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 8.2a4.3 4.3 0 0 1 7.5 2.6C19.5 16.4 12 21 12 21z"/></svg>',
      pay:'<svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/></svg>',
      user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20.5a8 8 0 0 1 16 0"/></svg>'
    };
    function field(id, label, input, hint){ return '<div class="ef-f"><label for="' + id + '">' + label + '</label>' + input + (hint ? '<small class="ef-hint">' + hint + '</small>' : '') + '</div>'; }
    function inp(id, name, type, ph, req, extra){ return '<input id="' + id + '" name="' + name + '" type="' + type + '"' + (req ? ' required' : '') + (ph ? ' placeholder="' + ph + '"' : '') + (extra || '') + '>'; }
    var EN = ' lang="en" dir="ltr"';
    function courseSel(id){ return '<select id="' + id + '" name="course"><option value="">কোর্স বেছে নিন</option>' +
      '<optgroup label="লাইভ কোর্স">' + courses.filter(function(c){ return c.category !== 'recorded'; }).map(function(c){ return '<option value="' + esc(c.slug) + '">' + esc(c.title) + '</option>'; }).join('') + '</optgroup>' +
      '<optgroup label="রেকর্ডেড কোর্স">' + courses.filter(function(c){ return c.category === 'recorded'; }).map(function(c){ return '<option value="' + esc(c.slug) + '">' + esc(c.title) + '</option>'; }).join('') + '</optgroup></select>'; }
    function payBlock(p){
      return '<fieldset class="ef-card"><legend><span class="ef-ico">' + IC.pay + '</span>পেমেন্টের মাধ্যম</legend>' +
        '<p class="ef-note">যে মাধ্যমে টাকা পাঠাবেন সেটি বেছে নিন। নিচেই তার নম্বর খুলে যাবে; কপি করে এই পেজ থেকেই পেমেন্ট করতে পারবেন।</p>' +
        '<div class="ef-pays">' + (window.MK_PAYMENT || []).map(function(m, i){ return '<label class="ef-pay"><input type="radio" name="pay" value="' + esc(m.title) + '"' + (i ? '' : ' checked') + '><span class="ef-pay__box"><b>' + esc(m.title) + '</b><small>' + esc(m.sub || '') + '</small></span></label>'; }).join('') + '</div>' +
        '<div class="ef-paydet" data-paydet aria-live="polite"></div>' +
        field(p + '-trx', 'ট্রানজেকশন আইডি / রেফারেন্স <span class="ef-opt">ঐচ্ছিক</span>', inp(p + '-trx', 'trx', 'text', 'টাকা পাঠানো হয়ে থাকলে লিখুন', false, EN), 'এখনো না পাঠিয়ে থাকলে খালি রাখুন, পরে জানালেও চলবে।') +
      '</fieldset>';
    }
    function submitCard(p, agree, btn){ return '<div class="ef-card ef-submit"><label class="ef-check"><input type="checkbox" name="agree"><span>' + agree + '</span></label><p class="ef-err" data-err hidden></p>' +
      '<button class="btn btn--primary btn--block ef-btn" type="submit">' + btn + ' <span aria-hidden="true">→</span></button></div><div class="ef-card ef-done" data-done hidden tabindex="-1"></div>'; }
    var AMTS = [100, 1000, 10000, 100000];

    host.innerHTML =
      '<section class="section page-head page-head--enrol"><div class="wrap">' +
        '<nav class="crumbs" aria-label="অবস্থান"><ol><li><a href="index.html">হোম</a></li><li aria-current="page">উপহার, স্কলারশিপ ও ডোনেশন</li></ol></nav>' +
        '<div class="qa-hero ef-hero"><span class="qa-hero__icon">' + IC.hand + '</span><span class="eyebrow qa-hero__eye">সবার জন্য আরবি</span>' +
          '<span class="qa-hero__ar" lang="ar" dir="rtl">مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ</span>' +
          '<h1 class="qa-hero__h">উপহার, স্কলারশিপ ও ডোনেশন</h1>' +
          '<p class="qa-hero__lead">প্রিয়জনকে একটি কোর্স উপহার দিন, আর্থিক সমস্যা থাকলে স্কলারশিপের আবেদন করুন, অথবা দান করে অসচ্ছল শিক্ষার্থীদের বিনামূল্যে পড়ার সুযোগ করে দিন।</p></div>' +
      '</div></section>' +
      '<section class="section section--tight"><div class="wrap">' +
        '<div class="sp-choose" role="tablist">' +
          '<button type="button" data-sp="gift" role="tab"><span>' + IC.gift + '</span><b>কোর্স উপহার দিন</b><small>প্রিয়জনের জন্য একটি কোর্স কিনে দিন</small></button>' +
          '<button type="button" data-sp="scholarship" role="tab"><span>' + IC.cap + '</span><b>স্কলারশিপের আবেদন</b><small>আগ্রহ আছে, সামর্থ্য নেই? আবেদন করুন</small></button>' +
          '<button type="button" data-sp="donate" role="tab"><span>' + IC.hand + '</span><b>ডোনেশন করুন</b><small>অসচ্ছল শিক্ষার্থীদের পড়ার সুযোগ দিন</small></button>' +
        '</div>' +

        /* GIFT */
        '<div class="ef-wrap sp-panel" data-panel="gift" hidden><form class="ef" data-form="gift" novalidate>' +
          '<fieldset class="ef-card"><legend><span class="ef-ico">' + IC.gift + '</span>কোন কোর্সটি উপহার দেবেন?</legend>' + field('g-course', 'কোর্স <em>*</em>', courseSel('g-course')) + '<p class="sp-fee" data-g-fee></p></fieldset>' +
          '<fieldset class="ef-card"><legend><span class="ef-ico">' + IC.user + '</span>যাকে উপহার দিচ্ছেন</legend><div class="ef-grid">' +
            field('g-to', 'প্রাপকের নাম <em>*</em>', inp('g-to', 'to', 'text', 'যেমন: আয়েশা', true)) +
            field('g-tophone', 'প্রাপকের হোয়াটসঅ্যাপ <em>*</em>', inp('g-tophone', 'tophone', 'tel', '01XXXXXXXXX', true, EN + ' inputmode="tel"')) + '</div>' +
            field('g-toemail', 'প্রাপকের ইমেইল <span class="ef-opt">ঐচ্ছিক</span>', inp('g-toemail', 'toemail', 'email', 'friend@example.com', false, EN), 'দিলে প্রাপকের নামেই অ্যাকাউন্ট খুলে কোর্সটি যুক্ত করা হবে।') +
            field('g-msg', 'শুভেচ্ছা বার্তা <span class="ef-opt">ঐচ্ছিক</span>', '<textarea id="g-msg" name="msg" maxlength="180" placeholder="যেমন: তোমার আরবি শেখার যাত্রা সহজ হোক।"></textarea>') +
          '</fieldset>' +
          '<fieldset class="ef-card"><legend><span class="ef-ico">' + IC.user + '</span>আপনার তথ্য</legend><div class="ef-grid">' +
            field('g-name', 'আপনার নাম <em>*</em>', inp('g-name', 'name', 'text', '', true, ' autocomplete="name"')) +
            field('g-phone', 'আপনার হোয়াটসঅ্যাপ <em>*</em>', inp('g-phone', 'phone', 'tel', '01XXXXXXXXX', true, EN + ' inputmode="tel" autocomplete="tel"')) + '</div>' +
            field('g-email', 'আপনার ইমেইল <em>*</em>', inp('g-email', 'email', 'email', 'you@example.com', true, EN + ' autocomplete="email"'), 'রসিদ এই ইমেইলে যাবে।') +
          '</fieldset>' + payBlock('g') + submitCard('g', 'প্রাপকের তথ্য সঠিক দিয়েছি। <a class="link" href="policy.html" target="_blank" rel="noopener">নীতিমালা</a>', 'উপহার পাঠান') +
        '</form><aside class="ef-side"><div class="gift-card" data-gift-card></div></aside></div>' +

        /* SCHOLARSHIP */
        '<div class="sp-panel sp-narrow" data-panel="scholarship" hidden><form class="ef" data-form="scholarship" novalidate>' +
          '<div class="ef-card sp-intro"><span class="ef-ico">' + IC.cap + '</span><div><b>আর্থিক সামর্থ্য নেই?</b><p>আরবি শেখার প্রবল আগ্রহ আছে, কিন্তু সামর্থ্য নেই? সংকোচ না করে বৃত্তির জন্য আবেদন করুন: আমরা আপনার পাশে আছি। আপনার দেওয়া তথ্য গোপন রাখা হবে।</p></div></div>' +
          '<fieldset class="ef-card"><legend><span class="ef-ico">' + IC.user + '</span>আপনার তথ্য</legend><div class="ef-grid">' +
            field('s-name', 'পূর্ণ নাম <em>*</em>', inp('s-name', 'name', 'text', '', true, ' autocomplete="name"')) +
            field('s-phone', 'হোয়াটসঅ্যাপ নম্বর <em>*</em>', inp('s-phone', 'phone', 'tel', '01XXXXXXXXX', true, EN + ' inputmode="tel"')) +
            field('s-email', 'ইমেইল <span class="ef-opt">ঐচ্ছিক</span>', inp('s-email', 'email', 'email', 'you@example.com', false, EN)) +
            field('s-place', 'বর্তমান শহর / দেশ <em>*</em>', inp('s-place', 'place', 'text', 'যেমন: সিলেট', true)) + '</div>' +
            field('s-occ', 'পড়াশোনা / পেশা <em>*</em>', inp('s-occ', 'occ', 'text', 'যেমন: মাদরাসার শিক্ষার্থী, দাওরায়ে হাদীস', true)) +
          '</fieldset>' +
          '<fieldset class="ef-card"><legend><span class="ef-ico">' + IC.cap + '</span>কোন কোর্সে পড়তে চান?</legend>' + field('s-course', 'কোর্স <em>*</em>', courseSel('s-course')) +
            field('s-can', 'কতটুকু ফি দিতে পারবেন? <em>*</em>', '<select id="s-can" name="can"><option value="">বেছে নিন</option><option>কিছুই দিতে পারব না</option><option>ফির অর্ধেক দিতে পারব</option><option>ফির কিছু অংশ দিতে পারব</option></select>') +
            field('s-why', 'আপনার অবস্থা ও আগ্রহের কথা সংক্ষেপে লিখুন <em>*</em>', '<textarea id="s-why" name="why" maxlength="800" placeholder="কেন আরবি শিখতে চান, আর কেন ফি দেওয়া এখন কঠিন, দুই-চার লাইনে লিখুন।"></textarea>') +
          '</fieldset>' + submitCard('s', 'আমার দেওয়া সব তথ্য সত্য।', 'আবেদন জমা দিন') +
        '</form></div>' +

        /* DONATION */
        '<div class="ef-wrap sp-panel" data-panel="donate" hidden><form class="ef" data-form="donate" novalidate>' +
          '<fieldset class="ef-card"><legend><span class="ef-ico">' + IC.hand + '</span>দানের পরিমাণ</legend>' +
            '<div class="dn-amts">' + AMTS.map(function(v, i){ return '<label class="dn-amt"><input type="radio" name="amt" value="' + v + '"' + (i === 1 ? ' checked' : '') + '><span>' + tk(v) + '</span></label>'; }).join('') +
              '<label class="dn-amt dn-amt--other"><input type="radio" name="amt" value="other"><span>অন্য পরিমাণ</span></label></div>' +
            '<div class="dn-custom" data-dn-custom hidden><span>৳</span><input name="custom" type="text" inputmode="numeric" placeholder="পরিমাণ লিখুন" aria-label="দানের পরিমাণ (টাকা)"></div>' +
            '<p class="ef-note dn-note">আপনার দান আর্থিক সমস্যায় থাকা শিক্ষার্থীদের বিনামূল্যে আরবি শেখার সুযোগ করে দেবে। যেকোনো পরিমাণই মূল্যবান।</p>' +
          '</fieldset>' +
          '<fieldset class="ef-card"><legend><span class="ef-ico">' + IC.user + '</span>আপনার তথ্য</legend><div class="ef-grid">' +
            field('d-name', 'নাম <em>*</em>', inp('d-name', 'name', 'text', '', true, ' autocomplete="name"')) +
            field('d-phone', 'হোয়াটসঅ্যাপ নম্বর <em>*</em>', inp('d-phone', 'phone', 'tel', '01XXXXXXXXX', true, EN + ' inputmode="tel"')) + '</div>' +
            field('d-email', 'ইমেইল <span class="ef-opt">ঐচ্ছিক</span>', inp('d-email', 'email', 'email', 'you@example.com', false, EN), 'দিলে দানের রসিদ এই ইমেইলে যাবে।') +
            '<label class="ef-check"><input type="checkbox" name="anon"><span>আমার নাম প্রকাশ করবেন না</span></label>' +
          '</fieldset>' + payBlock('d') + submitCard('d', 'আমি স্বেচ্ছায় এই দান করছি।', 'ডোনেশন সম্পন্ন করুন') +
        '</form><aside class="ef-side"><div class="dn-sum" data-dn-sum></div></aside></div>' +
      '</div></section>';

    /* tabs (#gift / #scholarship / #donate) */
    function show(k){
      $$('[data-panel]', host).forEach(function(p){ p.hidden = p.getAttribute('data-panel') !== k; });
      $$('[data-sp]', host).forEach(function(b){ b.setAttribute('aria-selected', b.getAttribute('data-sp') === k ? 'true' : 'false'); });
      if(history.replaceState) history.replaceState(null, '', '#' + k);
    }
    $('.sp-choose', host).addEventListener('click', function(e){ var b = e.target.closest('[data-sp]'); if(b) show(b.getAttribute('data-sp')); });
    var start = (location.hash || '').slice(1); show(['gift', 'scholarship', 'donate'].indexOf(start) > -1 ? start : 'gift');

    /* shared: payment details + selects */
    $$('form[data-form]', host).forEach(function(f){
      var det = $('[data-paydet]', f);
      function rp(){ if(!det) return; var v = (f.querySelector('[name=pay]:checked') || {}).value; var m = (window.MK_PAYMENT || []).filter(function(x){ return x.title === v; })[0]; if(m) initPayment(det, [m]); }
      f.addEventListener('change', function(e){ if(e.target.name === 'pay') rp(); }); rp();
      $$('select', f).forEach(enhanceSelect);
    });
    function check(f, rules){
      var miss = [], bad = [];
      rules.forEach(function(r){ var el = f[r[0]]; var ok = r[2] ? r[2](el ? el.value.trim() : '') : (el && el.value.trim()); if(!ok){ miss.push(r[1]); if(el && el.setAttribute) bad.push(el); } });
      [].forEach.call(f.querySelectorAll('[aria-invalid]'), function(x){ x.removeAttribute('aria-invalid'); });
      bad.forEach(function(x){ x.setAttribute('aria-invalid', 'true'); });
      var err = $('[data-err]', f);
      if(miss.length){ err.hidden = false; err.textContent = 'অনুগ্রহ করে দিন: ' + miss.join(', ') + '।'; return false; }
      err.hidden = true; return true;
    }
    var PH = function(v){ return /^\+?[0-9০-৯\s-]{8,}$/.test(v); }, EM = function(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); };
    function done(f, html){ var d = $('[data-done]', f); d.hidden = false; d.classList.add('ef-done--cong'); d.innerHTML = html; d.focus(); d.scrollIntoView({behavior:'smooth', block:'start'}); }
    function waBtn(text, label){ return '<div class="ef-done__btns sp-done-btns"><a class="btn btn--primary" href="' + esc(WA + '?text=' + encodeURIComponent(text)) + '" target="_blank" rel="noopener">' + label + '</a></div>'; }

    /* GIFT */
    var gf = $('[data-form="gift"]', host), gcard = $('[data-gift-card]', host);
    function gCourse(){ return courses.filter(function(c){ return c.slug === gf.course.value; })[0]; }
    function drawGift(){
      var c = gCourse();
      $('[data-g-fee]', gf).innerHTML = c ? 'ফি: <b>' + feeTxt(c) + '</b>' + (c.price && c.price.mode === 'admission_monthly' ? ' <small>(পরের মাসগুলোর বেতন প্রাপক নিজে দেবেন, অথবা আপনি চাইলে আমাদের জানাবেন)</small>' : '') : '';
      gcard.innerHTML = '<div class="gift-card__in"><span class="gift-card__ribbon" aria-hidden="true"></span>' +
        '<span class="gift-card__ar" lang="ar" dir="rtl">هَدِيَّةٌ</span><span class="gift-card__eye" lang="en">A GIFT OF KNOWLEDGE</span>' +
        '<p class="gift-card__to">প্রিয় <b>' + esc(gf.to.value.trim() || 'প্রাপক') + '</b>,</p>' +
        '<p class="gift-card__c">আপনার জন্য উপহার<br><b>' + esc(c ? c.title : 'একটি কোর্স') + '</b></p>' +
        (gf.msg.value.trim() ? '<p class="gift-card__msg">“' + esc(gf.msg.value.trim()) + '”</p>' : '') +
        '<p class="gift-card__from">শুভেচ্ছান্তে, <b>' + esc(gf.name.value.trim() || 'আপনার নাম') + '</b></p>' +
        '<span class="gift-card__brand"><img src="assets/img/logo.png" alt="" width="22" height="22">মুসকান এরাবিক একাডেমি</span></div>' +
        (c && fee(c) ? '<dl class="ef-order"><div class="ef-order__total"><dt>এখন পরিশোধযোগ্য</dt><dd>' + tk(fee(c)) + '</dd></div></dl>' : '') +
        '<p class="ef-hint gift-card__hint">এই কার্ডটিই প্রাপকের কাছে পাঠানো হবে।</p>';
    }
    gf.addEventListener('input', drawGift); gf.addEventListener('change', drawGift); drawGift();
    gf.addEventListener('submit', function(e){
      e.preventDefault();
      if(!check(gf, [['course', 'কোর্স'], ['to', 'প্রাপকের নাম'], ['tophone', 'প্রাপকের সঠিক নম্বর', PH], ['name', 'আপনার নাম'], ['phone', 'আপনার সঠিক নম্বর', PH], ['email', 'আপনার সঠিক ইমেইল', EM], ['agree', 'সম্মতি', function(){ return gf.agree.checked; }]])) return;
      var c = gCourse(), amt = fee(c), pay = (gf.querySelector('[name=pay]:checked') || {}).value || '';
      var no = demoSave({type:'gift', course:c.slug, lines:[[c.title + ' · উপহার (' + gf.to.value.trim() + '-এর জন্য)', amt]], total:amt, name:gf.name.value.trim(), email:gf.email.value.trim(), phone:gf.phone.value.trim(), pay:pay, trx:gf.trx.value.trim(), to:gf.to.value.trim()});
      var text = 'আসসালামু আলাইকুম, আমি একটি কোর্স উপহার দিতে চাই।\nকোর্স: ' + c.title + '\nপ্রাপক: ' + gf.to.value.trim() + ' (' + gf.tophone.value.trim() + (gf.toemail.value.trim() ? ', ' + gf.toemail.value.trim() : '') + ')' +
        (gf.msg.value.trim() ? '\nবার্তা: ' + gf.msg.value.trim() : '') + '\n\nআমার নাম: ' + gf.name.value.trim() + '\nহোয়াটসঅ্যাপ: ' + gf.phone.value.trim() + '\nইমেইল: ' + gf.email.value.trim() + '\nপেমেন্ট মাধ্যম: ' + pay + (gf.trx.value.trim() ? '\nট্রানজেকশন আইডি: ' + gf.trx.value.trim() : '');
      done(gf, congrats(gf.name.value.trim(), gf.to.value.trim() + '-এর জন্য আপনার উপহার প্রস্তুত', c.title + ' · অর্ডার নম্বর #' + no, no) +
        '<p class="sp-done-p">পেমেন্ট নিশ্চিত হলেই প্রাপকের হোয়াটসঅ্যাপে গিফট কার্ড আর কোর্সে যুক্ত হওয়ার লিংক পাঠানো হবে। আপাতত নিচের বোতামে চাপুন: সব তথ্যসহ বার্তা তৈরি হবে।</p>' + waBtn(text, 'হোয়াটসঅ্যাপে পাঠান'));
    });

    /* SCHOLARSHIP */
    var sf = $('[data-form="scholarship"]', host);
    sf.addEventListener('submit', function(e){
      e.preventDefault();
      if(!check(sf, [['name', 'নাম'], ['phone', 'সঠিক হোয়াটসঅ্যাপ নম্বর', PH], ['place', 'বর্তমান শহর / দেশ'], ['occ', 'পড়াশোনা / পেশা'], ['course', 'কোর্স'], ['can', 'কতটুকু ফি দিতে পারবেন'], ['why', 'আপনার অবস্থার কথা'], ['agree', 'তথ্য সত্য হওয়ার নিশ্চয়তা', function(){ return sf.agree.checked; }]])) return;
      var c = courses.filter(function(x){ return x.slug === sf.course.value; })[0];
      var text = 'আসসালামু আলাইকুম, আমি স্কলারশিপের জন্য আবেদন করছি।\nনাম: ' + sf.name.value.trim() + '\nহোয়াটসঅ্যাপ: ' + sf.phone.value.trim() + (sf.email.value.trim() ? '\nইমেইল: ' + sf.email.value.trim() : '') +
        '\nবর্তমান শহর/দেশ: ' + sf.place.value.trim() + '\nপড়াশোনা/পেশা: ' + sf.occ.value.trim() + '\nকোর্স: ' + (c ? c.title : '') + '\nফি দেওয়ার সামর্থ্য: ' + sf.can.value + '\n\nআমার কথা: ' + sf.why.value.trim();
      done(sf, '<div class="cg"><div class="cg__head"><span class="cg__seal" aria-hidden="true">' + STAR + '<svg class="cg__tick" viewBox="0 0 24 24"><path d="M6.5 12.5l3.8 3.8L17.5 9"/></svg></span>' +
        '<p class="cg__ar" lang="ar" dir="rtl">جَزَاكَ اللّٰهُ خَيْرًا</p><h2 class="cg__h">আপনার আবেদন প্রস্তুত, <span>' + esc(sf.name.value.trim()) + '</span></h2>' +
        '<p class="cg__t">' + esc(c ? c.title : '') + '</p></div>' +
        '<p class="sp-done-p">নিচের বোতামে চাপলে আবেদনের সব তথ্যসহ হোয়াটসঅ্যাপ বার্তা তৈরি হবে, শুধু পাঠিয়ে দিন। আবেদন দেখে আমরা আপনার সাথে যোগাযোগ করব, ইনশাআল্লাহ। আপনার তথ্য গোপন রাখা হবে।</p>' + waBtn(text, 'আবেদন পাঠান') + '<p class="cg__dua">আল্লাহ আপনার শেখার পথ সহজ করুন।</p></div>');
    });

    /* DONATION */
    var df = $('[data-form="donate"]', host), dsum = $('[data-dn-sum]', host), dcus = $('[data-dn-custom]', host);
    function toNum(s){ return parseInt(String(s).replace(/[০-৯]/g, function(d){ return '০১২৩৪৫৬৭৮৯'.indexOf(d); }).replace(/[^0-9]/g, ''), 10) || 0; }
    function dAmt(){ var v = (df.querySelector('[name=amt]:checked') || {}).value; return v === 'other' ? toNum(df.custom.value) : toNum(v); }
    function drawDon(){
      var v = (df.querySelector('[name=amt]:checked') || {}).value; dcus.hidden = v !== 'other';
      var n = dAmt();
      dsum.innerHTML = '<div class="dn-card"><span class="dn-card__ico">' + IC.hand + '</span><span class="dn-card__eye">স্কলারশিপ তহবিল</span>' +
        '<b class="dn-card__amt">' + (n ? tk(n) : '৳০') + '</b>' + (n ? '<small class="dn-card__w">' + bnWords(n) + ' টাকা</small>' : '') +
        '<p class="dn-card__p">আপনার এই দান অসচ্ছল শিক্ষার্থীদের বিনামূল্যে আরবি শেখার কাজে ব্যয় হবে।</p>' +
        '<p class="dn-card__ar" lang="ar" dir="rtl">مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ</p><small class="dn-card__src">যে ভালো কাজের পথ দেখায়, সে কাজটি সম্পাদনকারীর সমান সওয়াব পায়। (সহীহ মুসলিম)</small></div>';
    }
    df.addEventListener('change', function(e){ drawDon(); if(e.target.value === 'other') df.custom.focus(); });
    df.addEventListener('input', drawDon); drawDon();
    df.addEventListener('submit', function(e){
      e.preventDefault();
      if(!check(df, [['amt', 'দানের পরিমাণ', function(){ return dAmt() >= 10; }], ['name', 'নাম'], ['phone', 'সঠিক হোয়াটসঅ্যাপ নম্বর', PH], ['email', 'সঠিক ইমেইল', function(v){ return !v || EM(v); }], ['agree', 'সম্মতি', function(){ return df.agree.checked; }]])) return;
      var n = dAmt(), pay = (df.querySelector('[name=pay]:checked') || {}).value || '';
      var no = demoSave({type:'donate', lines:[['স্কলারশিপ তহবিলে দান', n]], total:n, name:df.name.value.trim(), email:df.email.value.trim(), phone:df.phone.value.trim(), pay:pay, trx:df.trx.value.trim(), anon:df.anon.checked});
      var text = 'আসসালামু আলাইকুম, আমি স্কলারশিপ তহবিলে দান করছি।\nপরিমাণ: ' + tk(n) + '\nনাম: ' + df.name.value.trim() + (df.anon.checked ? ' (নাম প্রকাশ করবেন না)' : '') + '\nহোয়াটসঅ্যাপ: ' + df.phone.value.trim() + (df.email.value.trim() ? '\nইমেইল: ' + df.email.value.trim() : '') + '\nপেমেন্ট মাধ্যম: ' + pay + (df.trx.value.trim() ? '\nট্রানজেকশন আইডি: ' + df.trx.value.trim() : '');
      done(df, '<div class="cg"><div class="cg__head"><span class="cg__seal" aria-hidden="true">' + STAR + '<svg class="cg__tick" viewBox="0 0 24 24"><path d="M6.5 12.5l3.8 3.8L17.5 9"/></svg></span>' +
        '<p class="cg__ar" lang="ar" dir="rtl">جَزَاكَ اللّٰهُ خَيْرًا</p><h2 class="cg__h">আল্লাহ আপনাকে উত্তম প্রতিদান দিন, <span>' + esc(df.name.value.trim()) + '</span></h2>' +
        '<p class="cg__t">স্কলারশিপ তহবিলে আপনার দান</p><div class="cg__chips"><span>' + tk(n) + '</span><span>অর্ডার #' + no + '</span><span class="cg__st cg__st--wait"><i></i>পেমেন্ট যাচাই চলছে</span></div></div>' +
        '<a class="cg__ticket" href="receipt.html?o=' + no + '"><span class="cg__ticket-l"><small lang="en">DONATION RECEIPT</small><b>দানের রসিদ</b><em lang="en">MA-' + no + '</em></span><span class="cg__ticket-r"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>দেখুন ও PDF ডাউনলোড</span></a>' +
        '<p class="sp-done-p">টাকা পাঠানো হয়ে থাকলে নিচের বোতামে চাপুন: সব তথ্যসহ বার্তা তৈরি হবে, শুধু পাঠিয়ে দিন। পেমেন্ট নিশ্চিত হলে রসিদটি “পরিশোধিত” হয়ে যাবে।</p>' + waBtn(text, 'হোয়াটসঅ্যাপে জানান') + '</div>');
    });
  }

  /* ---------- account.html: login + student dashboard (DEMO) ----------
     Real version: WooCommerce /my-account/ (account made at checkout,
     downloads unlocked when the order is "Completed"). */
  function initAccount(){
    var host = $('[data-account]'); if(!host) return;
    var cat = shopCatalog();
    function find(id){ return cat.filter(function(x){ return x.id === String(id); })[0]; }
    var I = {
      home:'<svg viewBox="0 0 24 24"><path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/></svg>',
      play:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10.5 9.5v5l4-2.5z"/></svg>',
      book:'<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
      bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
      user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20.5a8 8 0 0 1 16 0"/></svg>',
      dl:'<svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>',
      lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0"/></svg>',
      cal:'<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></svg>',
      out:'<svg viewBox="0 0 24 24"><path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14"/><path d="M10 8l-4 4 4 4M6 12h10"/></svg>'
    };
    var head = function(eye, ar, h, lead){
      return '<section class="section page-head page-head--enrol"><div class="wrap">' +
        '<nav class="crumbs" aria-label="অবস্থান"><ol><li><a href="index.html">হোম</a></li><li aria-current="page">আমার অ্যাকাউন্ট</li></ol></nav>' +
        '<div class="qa-hero ef-hero acc-hero"><span class="qa-hero__icon">' + I.user + '</span><span class="eyebrow qa-hero__eye">' + eye + '</span>' +
        '<span class="qa-hero__ar" lang="ar" dir="rtl">' + ar + '</span><h1 class="qa-hero__h">' + h + '</h1>' + (lead ? '<p class="qa-hero__lead">' + lead + '</p>' : '') + '</div></div></section>';
    };
    var demoNote = '<p class="acc-demo"><b>ডেমো</b> এটি শুধু দেখতে কেমন হবে তার নমুনা। আসল লগইন, অর্ডার ও ডাউনলোড WooCommerce যুক্ত হলে চালু হবে।</p>';

    function login(){
      var orders = demoGet('mk-demo-orders', []), em = orders[0] ? orders[0].email : '';
      host.innerHTML = head('শিক্ষার্থী অ্যাকাউন্ট', 'حِسَابُ الطَّالِبِ', 'লগইন', 'কোর্স দেখতে, বইয়ের PDF ডাউনলোড করতে ও অর্ডারের অবস্থা জানতে আপনার অ্যাকাউন্টে প্রবেশ করুন।') +
        '<section class="section section--tight"><div class="wrap acc-login">' + demoNote +
        '<div class="ef-card acc-card"><div class="filter acc-tabs" role="tablist"><button type="button" aria-pressed="true" data-m="in">লগইন</button><button type="button" aria-pressed="false" data-m="set">প্রথমবার? পাসওয়ার্ড সেট করুন</button></div>' +
        '<form class="ef acc-form" data-acc-form novalidate>' +
          '<p class="acc-hint" data-acc-hint hidden>কেনা বা ভর্তির সময় যে ইমেইল দিয়েছেন, সেটি লিখে নতুন পাসওয়ার্ড দিন। আসল সংস্করণে ইমেইলে পাঠানো লিংক থেকেই এটি খুলবে।</p>' +
          '<div class="ef-f"><label for="acc-email">ইমেইল</label><input id="acc-email" name="email" type="email" autocomplete="email" lang="en" dir="ltr" placeholder="you@example.com" value="' + esc(em) + '"></div>' +
          '<div class="ef-f"><label for="acc-pass">পাসওয়ার্ড</label><input id="acc-pass" name="pass" type="password" autocomplete="current-password" placeholder="••••••••"></div>' +
          '<div class="ef-f" data-acc-confirm hidden><label for="acc-pass2">পাসওয়ার্ড আবার লিখুন</label><input id="acc-pass2" name="pass2" type="password" autocomplete="new-password" placeholder="••••••••"></div>' +
          '<p class="ef-err" data-acc-err hidden></p>' +
          '<button class="btn btn--primary btn--block ef-btn" type="submit" data-acc-btn>লগইন করুন <span aria-hidden="true">→</span></button>' +
          '<p class="acc-forgot"><a class="link" href="#" data-acc-forgot>পাসওয়ার্ড ভুলে গেছেন?</a></p>' +
        '</form></div>' +
        '<ol class="acc-how"><li><i>১</i><span>কোর্স বা বই কিনুন / ভর্তি হোন</span></li><li><i>২</i><span>ইমেইলের লিংক থেকে পাসওয়ার্ড সেট করুন</span></li><li><i>৩</i><span>পেমেন্ট নিশ্চিত হলেই ড্যাশবোর্ডে সব খুলে যাবে</span></li></ol>' +
        '</div></section>';
      var form = $('[data-acc-form]', host), mode = 'in', err = $('[data-acc-err]', host);
      $('.acc-tabs', host).addEventListener('click', function(e){
        var b = e.target.closest('button'); if(!b) return; mode = b.getAttribute('data-m');
        $$('.acc-tabs button', host).forEach(function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $('[data-acc-confirm]', host).hidden = mode !== 'set'; $('[data-acc-hint]', host).hidden = mode !== 'set';
        $('[data-acc-btn]', host).innerHTML = (mode === 'set' ? 'পাসওয়ার্ড সেট করে প্রবেশ করুন' : 'লগইন করুন') + ' <span aria-hidden="true">→</span>';
        form.pass.setAttribute('autocomplete', mode === 'set' ? 'new-password' : 'current-password'); err.hidden = true;
      });
      $('[data-acc-forgot]', host).addEventListener('click', function(e){ e.preventDefault(); err.hidden = false; err.textContent = 'আসল সংস্করণে আপনার ইমেইলে পাসওয়ার্ড বদলানোর লিংক যাবে।'; });
      form.addEventListener('submit', function(e){
        e.preventDefault();
        var m = [];
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim())) m.push('সঠিক ইমেইল');
        if(form.pass.value.length < 6) m.push('অন্তত ৬ অক্ষরের পাসওয়ার্ড');
        if(mode === 'set' && form.pass2.value !== form.pass.value) m.push('দুই পাসওয়ার্ড একই');
        if(m.length){ err.hidden = false; err.textContent = 'অনুগ্রহ করে দিন: ' + m.join(', ') + '।'; return; }
        demoPut('mk-demo-user', {email:form.email.value.trim()}); /* password is never stored */
        form.pass.value = ''; if(form.pass2) form.pass2.value = '';
        dash();
      });
    }

    function dash(){
      var user = demoGet('mk-demo-user', {}), DO = demoOrders(), orders = DO.list, sample = DO.sample;
      var name = (orders.filter(function(o){ return o.name; })[0] || {}).name || 'শিক্ষার্থী';
      var phone = (orders.filter(function(o){ return o.phone; })[0] || {}).phone || '';
      var books = [], courses = [], lives = [];
      orders.forEach(function(o){
        var ok = o.status === 'done';
        if(o.type === 'enrol'){ var x = find('c-' + o.course); if(x) lives.push({x:x, ok:ok}); return; }
        (o.items || []).map(find).filter(Boolean).forEach(function(x){
          if(x.kind === 'course') courses.push({x:x, ok:ok});
          else if(x.kind === 'set'){ var ser = /আলাপন/.test(x.title) ? 'alapon' : 'golpo';
            (window.MK_BOOKS_ALL || []).filter(function(b){ return b.series === ser; }).forEach(function(b){ books.push({x:find(b.id), ok:ok, set:x.title}); }); }
          else books.push({x:x, ok:ok});
        });
      });
      var pending = orders.filter(function(o){ return o.status !== 'done'; }).length;
      var lastPaid = orders.filter(function(o){ return o.status === 'done'; })[0];
      function date(s){ var d = new Date(s); return bnNum(d.getDate()) + ' ' + ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'][d.getMonth()] + ' ' + String(d.getFullYear()).replace(/\d/g, function(n){ return '০১২৩৪৫৬৭৮৯'[n]; }); }
      function thumb(x){ return x.cover ? '<img src="' + esc(x.cover) + '" alt="" loading="lazy">' : '<span class="bk-fb" lang="ar">' + esc(x.ar || 'مُسْكَان') + '</span>'; }
      var lockTxt = '<span class="acc-lock">' + I.lock + 'পেমেন্ট যাচাইয়ের পর খুলবে</span>';
      function schedule(c){ return c.schedule || ''; }

      var courseCards = lives.map(function(l){
        var s = schedule(l.x.c);
        return '<article class="acc-course"><div class="acc-course__img">' + thumb(l.x) + '<span class="badge">লাইভ</span></div><div class="acc-course__b"><h3>' + esc(l.x.title) + '</h3>' +
          (s ? '<p class="acc-meta">' + I.cal + esc(s) + '</p>' : '') +
          (l.ok ? '<div class="acc-acts"><a class="btn btn--primary btn--sm" href="#" data-demo-link>ক্লাসে যুক্ত হোন</a><a class="btn btn--secondary btn--sm" href="course.html?c=' + esc(l.x.slug) + '">কোর্সের তথ্য</a></div>' : lockTxt) + '</div></article>';
      }).concat(courses.map(function(l){
        return '<article class="acc-course"><div class="acc-course__img">' + thumb(l.x) + '<span class="badge">রেকর্ডেড</span></div><div class="acc-course__b"><h3>' + esc(l.x.title) + '</h3>' +
          (l.x.sub ? '<p class="acc-meta">' + I.play + esc(l.x.sub) + '</p>' : '') +
          (l.ok ? '<div class="acc-acts"><a class="btn btn--primary btn--sm" href="#" data-demo-link>ক্লাস দেখুন</a></div>' : lockTxt) + '</div></article>';
      })).join('') || '<p class="acc-empty">এখনো কোনো কোর্স নেই। <a class="link" href="courses.html">কোর্সগুলো দেখুন →</a></p>';

      var bookRows = books.map(function(l){
        return '<li><span class="acc-book__img">' + thumb(l.x) + '</span><div class="acc-book__t"><b>' + esc(l.x.title) + '</b><small>PDF' + (l.set ? ' · ' + esc(l.set) : '') + '</small></div>' +
          (l.ok ? '<a class="btn btn--secondary btn--sm acc-dl" href="' + esc(l.x.sample || '#') + '" target="_blank" rel="noopener">' + I.dl + '<span>ডাউনলোড</span></a>' : lockTxt) + '</li>';
      }).join('');
      var orderRows = orders.map(function(o){
        var items = o.type === 'enrol' ? [(find('c-' + o.course) || {}).title + ' (ভর্তি)'] : (o.items || []).map(function(i){ return (find(i) || {}).title; });
        return '<tr><td data-l="অর্ডার" lang="en">#' + o.no + '</td><td data-l="তারিখ">' + date(o.date) + '</td><td data-l="বিষয়">' + esc(items.filter(Boolean).join(', ')) + '</td>' +
          '<td data-l="মোট">' + (o.total ? tk(o.total) : '—') + '</td><td data-l="অবস্থা"><span class="acc-st acc-st--' + (o.status === 'done' ? 'ok' : 'wait') + '">' + (o.status === 'done' ? 'সম্পন্ন' : 'পেমেন্ট যাচাই চলছে') + '</span></td>' +
          '<td data-l="রসিদ"><a class="link acc-rc" href="receipt.html?o=' + o.no + '">' + (o.status === 'done' ? 'মানি রিসিট' : 'রসিদ') + ' →</a></td></tr>';
      }).join('');

      host.innerHTML = '<section class="section section--tight acc"><div class="wrap">' + demoNote +
        (sample ? '' : '<div class="acc-switch"><span>পেমেন্ট নিশ্চিত হওয়ার পর কেমন দেখাবে?</span><button type="button" class="btn btn--secondary btn--sm" data-demo-approve>' + (pending ? 'যাচাই হয়েছে ধরে দেখুন' : 'আবার “যাচাই চলছে” দেখুন') + '</button></div>') +
        '<div class="acc-wrap"><aside class="acc-side"><div class="acc-me"><span class="acc-av">' + esc(name.trim().charAt(0) || 'শ') + '</span><div><b>' + esc(name) + '</b><small lang="en" dir="ltr">' + esc(user.email || '') + '</small></div></div>' +
          '<nav class="acc-nav" aria-label="ড্যাশবোর্ড">' +
            '<button type="button" data-t="home" aria-current="true">' + I.home + 'ড্যাশবোর্ড</button>' +
            '<button type="button" data-t="courses">' + I.play + 'আমার কোর্স</button>' +
            '<button type="button" data-t="books">' + I.book + 'আমার বই</button>' +
            '<button type="button" data-t="orders">' + I.bag + 'অর্ডার</button>' +
            '<button type="button" data-t="profile">' + I.user + 'প্রোফাইল</button>' +
            '<button type="button" data-out>' + I.out + 'লগআউট</button>' +
          '</nav></aside>' +
          '<div class="acc-main">' +
            '<section data-p="home"><h1 class="acc-h">আসসালামু আলাইকুম, ' + esc(name) + '</h1><p class="acc-sub">আপনার কোর্স, বই ও অর্ডার এক জায়গায়।</p>' +
              (pending ? '<p class="acc-alert">' + I.lock + bnNum(pending) + 'টি অর্ডারের পেমেন্ট যাচাই চলছে। নিশ্চিত হলেই কোর্স ও বই এখানে খুলে যাবে, আলাদা করে কিছু করতে হবে না।</p>' : '') +
              (lastPaid ? '<div class="ef-card ef-done ef-done--cong acc-cong">' + congrats(name, 'পেমেন্ট নিশ্চিত হয়েছে, ' + (lastPaid.type === 'enrol' ? 'আপনার ভর্তি সম্পন্ন' : 'বই ও কোর্স এখন আপনার'), 'অর্ডার #' + lastPaid.no + ' · ' + tk(lastPaid.total || 0), lastPaid.no, true, (lastPaid.type === 'donate' || lastPaid.type === 'gift') ? null : orderKinds(lastPaid)) + '</div>' : '') +
              '<div class="acc-stats"><button type="button" data-go="courses"><b>' + bnNum(lives.length + courses.length) + '</b><span>কোর্স</span></button><button type="button" data-go="books"><b>' + bnNum(books.length) + '</b><span>বই (PDF)</span></button><button type="button" data-go="orders"><b>' + bnNum(orders.length) + '</b><span>অর্ডার</span></button></div>' +
              '<h2 class="acc-h2">আমার কোর্স</h2><div class="acc-courses">' + courseCards + '</div></section>' +
            '<section data-p="courses" hidden><h1 class="acc-h">আমার কোর্স</h1><div class="acc-courses">' + courseCards + '</div></section>' +
            '<section data-p="books" hidden><h1 class="acc-h">আমার বই</h1><p class="acc-sub">যতবার দরকার ডাউনলোড করতে পারবেন। বইগুলো শুধু নিজের পড়ার জন্য।</p>' +
              (bookRows ? '<ul class="acc-books">' + bookRows + '</ul>' : '<p class="acc-empty">এখনো কোনো বই নেই। <a class="link" href="books.html">বইগুলো দেখুন →</a></p>') + '</section>' +
            '<section data-p="orders" hidden><h1 class="acc-h">অর্ডার</h1><table class="acc-table"><thead><tr><th>অর্ডার</th><th>তারিখ</th><th>বিষয়</th><th>মোট</th><th>অবস্থা</th><th>রসিদ</th></tr></thead><tbody>' + orderRows + '</tbody></table></section>' +
            '<section data-p="profile" hidden><h1 class="acc-h">প্রোফাইল</h1><div class="ef-card acc-prof">' +
              '<div class="ef-grid"><div class="ef-f"><label>নাম</label><input type="text" value="' + esc(name) + '"></div><div class="ef-f"><label>হোয়াটসঅ্যাপ</label><input type="tel" lang="en" dir="ltr" value="' + esc(phone) + '"></div></div>' +
              '<div class="ef-f"><label>ইমেইল</label><input type="email" lang="en" dir="ltr" value="' + esc(user.email || '') + '" readonly></div>' +
              '<div class="acc-acts"><button type="button" class="btn btn--primary btn--sm" data-demo-link>তথ্য সংরক্ষণ করুন</button><button type="button" class="btn btn--secondary btn--sm" data-demo-link>পাসওয়ার্ড বদলান</button></div></div></section>' +
          '</div></div></div></section>';

      function show(t){
        $$('[data-p]', host).forEach(function(s){ s.hidden = s.getAttribute('data-p') !== t; });
        $$('.acc-nav [data-t]', host).forEach(function(b){ if(b.getAttribute('data-t') === t) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      }
      host.addEventListener('click', function(e){
        var t = e.target.closest('[data-t],[data-go]'); if(t){ show(t.getAttribute('data-t') || t.getAttribute('data-go')); return; }
        if(e.target.closest('[data-out]')){ localStorage.removeItem('mk-demo-user'); login(); scrollTo(0, 0); return; }
        if(e.target.closest('[data-demo-approve]')){ var a = demoGet('mk-demo-orders', []); var p = a.some(function(o){ return o.status !== 'done'; }); a.forEach(function(o){ o.status = p ? 'done' : 'pending'; }); demoPut('mk-demo-orders', a); dash(); return; }
        var d = e.target.closest('[data-demo-link]'); if(d){ e.preventDefault(); d.classList.add('is-demo'); d.setAttribute('data-tip', 'ডেমো: আসল সংস্করণে কাজ করবে'); setTimeout(function(){ d.classList.remove('is-demo'); }, 1800); }
      });
    }
    if(demoGet('mk-demo-user', null)) dash(); else login();
  }

  function initBookCheckout(){
    var host = $('[data-book-checkout]'); if(!host) return;
    /* catalog: bundles, e-books, recorded courses (live courses use enrol.html) */
    var cat = [];
    (window.MK_BUNDLES || []).forEach(function(b){ cat.push({id:String(b.wcId), kind:'set', title:b.title, sub:b.sub || 'পূর্ণ সেট', price:b.price.amount, regular:b.price.regular, cover:(b.covers || [])[0], live:b.url}); });
    (window.MK_BOOKS_ALL || []).forEach(function(b){ cat.push({id:String(b.id), kind:'book', title:b.title, sub:'ই-বুক (PDF)', price:b.price, regular:b.regular, cover:b.cover}); });
    (window.MK_BOOKS || []).forEach(function(b){ if(!cat.some(function(x){ return x.id === String(b.wcId); })) cat.push({id:String(b.wcId), kind:'book', title:b.title, sub:b.type || 'ই-বুক (PDF)', price:b.price.amount, regular:b.price.regular, cover:b.cover}); });
    (window.MK_COURSES || []).filter(function(c){ return c.category === 'recorded' && c.status === 'published' && c.price && c.price.amount > 0; }).forEach(function(c){
      cat.push({id:'c-' + c.slug, kind:'course', title:c.title, sub:'রেকর্ডেড কোর্স' + (c.lessons ? ' · ' + c.lessons : ''), price:c.price.amount, regular:c.price.regular, cover:c.image && c.image.src, ar:c.fallbackAr || 'مُسْكَان'});
    });
    cat.forEach(function(x){ if(!x.live && x.kind !== 'course') x.live = window.MK_SITE.routes.checkout + '?add-to-cart=' + x.id; });
    function find(id){ return cat.filter(function(x){ return x.id === String(id); })[0]; }
    var ids = cartGet().concat((new URLSearchParams(location.search).get('b') || '').split(','));
    var cart = ids.map(find).filter(Boolean);
    cart = cart.filter(function(x, i){ return cart.indexOf(x) === i; });
    var WA = (window.MK_SITE.whatsapp || '').split('?')[0];
    var KIND = {set:'পূর্ণ সেট', book:'ই-বুক', course:'রেকর্ডেড কোর্স'};
    var I = {
      cart:'<svg viewBox="0 0 24 24"><path d="M3 4h2.2l2.2 11.2a1.8 1.8 0 0 0 1.8 1.4h8.6a1.8 1.8 0 0 0 1.7-1.3L21 8H6.2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>',
      plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
      user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20.5a8 8 0 0 1 16 0"/></svg>',
      pay:'<svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/></svg>',
      lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0"/></svg>',
      wa:'<svg viewBox="0 0 24 24"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c.3 1.8 1.9 3.6 4 4.3l1.2-1.1 1.8.8-.4 1.7c-3.6.3-7.4-3.3-7.4-7l1.7-.4.8 1.8z"/></svg>'
    };
    function field(id, label, input, hint){ return '<div class="ef-f"><label for="' + id + '">' + label + '</label>' + input + (hint ? '<small class="ef-hint">' + hint + '</small>' : '') + '</div>'; }
    function thumb(x, w, h){ return x.cover ? '<img src="' + esc(x.cover) + '" alt="" width="' + w + '" height="' + h + '" loading="lazy">' : '<span class="bk-fb" lang="ar">' + esc(x.ar || 'مُسْكَان') + '</span>'; }
    var pays = (window.MK_PAYMENT || []).map(function(m, i){
      return '<label class="ef-pay"><input type="radio" name="pay" value="' + esc(m.title) + '"' + (i ? '' : ' checked') + '><span class="ef-pay__box"><b>' + esc(m.title) + '</b><small>' + esc(m.sub || '') + '</small></span></label>';
    }).join('');

    host.innerHTML =
      '<section class="section page-head page-head--enrol"><div class="wrap">' +
        '<nav class="crumbs" aria-label="অবস্থান"><ol><li><a href="index.html">হোম</a></li><li><a href="books.html">বই</a></li><li aria-current="page">চেকআউট</li></ol></nav>' +
        '<div class="qa-hero ef-hero">' +
          '<span class="qa-hero__mark qa-hero__mark--a" aria-hidden="true">৳</span><span class="qa-hero__mark qa-hero__mark--b ef-hero__tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4.5 12.5l5 5L19.5 7"/></svg></span>' +
          '<span class="qa-hero__icon">' + I.cart + '</span>' +
          '<span class="eyebrow qa-hero__eye">বই ও রেকর্ডেড কোর্স</span>' +
          '<span class="qa-hero__ar" lang="ar" dir="rtl">سَلَّةُ الْمُشْتَرَيَاتِ</span>' +
          '<h1 class="qa-hero__h">চেকআউট</h1>' +
          '<p class="qa-hero__lead">কার্ট মিলিয়ে নিন, চাইলে আরও বই বা কোর্স যোগ করুন, তারপর তথ্য ও পেমেন্টের মাধ্যম দিন। পেমেন্ট নিশ্চিত হলেই সব পাঠিয়ে দেওয়া হবে।</p>' +
          '<ol class="ef-steps" aria-label="কেনার ধাপ"><li class="is-on"><i>১</i><span>বাছাই</span></li><li><i>২</i><span>পেমেন্ট</span></li><li><i>৩</i><span>ডেলিভারি</span></li></ol>' +
        '</div>' +
      '</div></section>' +
      '<section class="section section--tight"><div class="wrap ef-wrap">' +
        '<form class="ef" data-bk-form novalidate>' +
          '<fieldset class="ef-card bk-more"><legend><span class="ef-ico">' + I.plus + '</span>আরও কিছু যোগ করবেন?</legend>' +
            '<div class="filter bk-tabs" role="group" aria-label="ধরন"><button type="button" data-k="book" aria-pressed="true">ই-বুক</button><button type="button" data-k="set" aria-pressed="false">পূর্ণ সেট</button><button type="button" data-k="course" aria-pressed="false">রেকর্ডেড কোর্স</button></div>' +
            '<ul class="bk-strip" data-bk-strip></ul>' +
            '<p class="bk-more__links"><a class="link" href="books.html">সব বই দেখুন →</a><a class="link" href="courses.html#cat=recorded">রেকর্ডেড কোর্স দেখুন →</a></p>' +
          '</fieldset>' +
          '<fieldset class="ef-card"><legend><span class="ef-ico">' + I.user + '</span>আপনার তথ্য</legend>' +
            '<div class="ef-grid">' +
              field('bk-name', 'পূর্ণ নাম <em>*</em>', '<input id="bk-name" name="name" type="text" autocomplete="name" required placeholder="যেমন: মুহাম্মদ আব্দুল্লাহ">') +
              field('bk-phone', 'হোয়াটসঅ্যাপ নম্বর <em>*</em>', '<input id="bk-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="01XXXXXXXXX" lang="en" dir="ltr">', 'বই ও কোর্সের এক্সেস এই নম্বরে পাঠানো হবে।') +
            '</div>' +
            field('bk-email', 'ইমেইল <em>*</em>', '<input id="bk-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com" lang="en" dir="ltr">', 'কেনা বই ও কোর্সের তথ্য এই ইমেইলে সংরক্ষিত থাকবে।') +
          '</fieldset>' +
          '<fieldset class="ef-card"><legend><span class="ef-ico">' + I.pay + '</span>পেমেন্টের মাধ্যম</legend>' +
            '<p class="ef-note">যে মাধ্যমে টাকা পাঠাবেন সেটি বেছে নিন। নিচেই তার নম্বর খুলে যাবে; কপি করে এই পেজ থেকেই পেমেন্ট করতে পারবেন।</p>' +
            '<div class="ef-pays">' + pays + '</div>' +
            '<div class="ef-paydet" data-bk-paydet aria-live="polite"></div>' +
            field('bk-trx', 'ট্রানজেকশন আইডি / রেফারেন্স <span class="ef-opt">ঐচ্ছিক</span>', '<input id="bk-trx" name="trx" type="text" placeholder="টাকা পাঠানো হয়ে থাকলে লিখুন" lang="en" dir="ltr">', 'এখনো না পাঠিয়ে থাকলে খালি রাখুন, পরে জানালেও চলবে।') +
          '</fieldset>' +
          '<div class="ef-card ef-submit">' +
            '<label class="ef-check"><input type="checkbox" name="agree" required><span>বই ও কোর্সের ভিডিও শুধু নিজের শেখার জন্য; কপি বা বিতরণ করব না। <a class="link" href="policy.html" target="_blank" rel="noopener">নীতিমালা</a></span></label>' +
            '<p class="ef-err" data-bk-err hidden></p>' +
            '<button class="btn btn--primary btn--block ef-btn" type="submit">ক্রয় সম্পন্ন করুন <span aria-hidden="true">→</span></button>' +
            '<p class="ef-safe">' + I.lock + 'আপনার তথ্য শুধু বই ও কোর্স পাঠানোর কাজে ব্যবহার হবে।</p>' +
          '</div>' +
          '<div class="ef-card ef-done" data-bk-done hidden tabindex="-1"></div>' +
        '</form>' +
        '<aside class="ef-side"><div class="bk-sum" data-bk-sum></div>' +
          '<div class="ef-help"><span class="ef-ico">' + I.wa + '</span><div><b>কেনা নিয়ে প্রশ্ন?</b><a class="link" href="' + esc(WA) + '" target="_blank" rel="noopener">' + esc(window.MK_SITE.whatsappDisplay) + '</a></div></div>' +
        '</aside>' +
      '</div></section>';

    var sum = $('[data-bk-sum]', host), form = $('[data-bk-form]', host), strip = $('[data-bk-strip]', host), kind = 'book';
    if(cart.length && cart.every(function(x){ return x.kind === 'course'; })) kind = 'course';
    function total(){ return cart.reduce(function(s, x){ return s + (x.price || 0); }, 0); }
    function save(){ cartSet(cart.map(function(x){ return x.id; })); if(history.replaceState) history.replaceState(null, '', 'book-checkout.html' + (cart.length ? '?b=' + cart.map(function(x){ return x.id; }).join(',') : '')); }
    function row(x){
      return '<li><span class="bk-items__img">' + thumb(x, 46, 62) + '</span><div class="bk-items__t"><b>' + esc(x.title) + '</b><small>' + esc(x.sub) + '</small></div>' +
        '<div class="bk-items__p">' + (x.regular && x.regular > x.price ? '<s>' + tk(x.regular) + '</s>' : '') + '<b>' + tk(x.price) + '</b></div>' +
        '<button type="button" class="bk-items__x" data-rm="' + esc(x.id) + '" aria-label="' + esc(x.title) + ' বাদ দিন"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>';
    }
    function drawSum(){
      var books = cart.filter(function(x){ return x.kind !== 'course'; }), courses = cart.filter(function(x){ return x.kind === 'course'; });
      sum.innerHTML = '<h2 class="bk-sum__h"><span class="ef-ico">' + I.cart + '</span>আপনার কার্ট <small>' + bnNum(cart.length) + 'টি</small></h2>' +
        (cart.length ?
          (books.length ? '<h3 class="bk-sum__g">বই</h3><ul class="bk-items">' + books.map(row).join('') + '</ul>' : '') +
          (courses.length ? '<h3 class="bk-sum__g">রেকর্ডেড কোর্স</h3><ul class="bk-items">' + courses.map(row).join('') + '</ul>' : '')
          : '<p class="bk-empty">কার্ট খালি। বাম পাশের “আরও কিছু যোগ করবেন?” থেকে বই বা কোর্স যোগ করুন।</p>') +
        '<dl class="ef-order bk-total"><div class="ef-order__total"><dt>মোট পরিশোধযোগ্য</dt><dd>' + tk(total()) + '</dd></div></dl>';
    }
    function drawStrip(){
      var left = cat.filter(function(x){ return x.kind === kind && cart.indexOf(x) < 0; });
      strip.innerHTML = left.length ? left.map(function(x){
        return '<li><span class="bk-strip__img">' + thumb(x, 92, 124) + '</span><b title="' + esc(x.title) + '">' + esc(x.title) + '</b>' +
          '<span class="bk-strip__p">' + tk(x.price) + (x.regular && x.regular > x.price ? ' <s>' + tk(x.regular) + '</s>' : '') + '</span>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-add="' + esc(x.id) + '">' + I.plus + 'যোগ করুন</button></li>';
      }).join('') : '<li class="bk-strip__none">এই ভাগের সব কিছুই কার্টে আছে।</li>';
    }
    function refresh(){ save(); drawSum(); drawStrip(); }
    sum.addEventListener('click', function(e){ var b = e.target.closest('[data-rm]'); if(!b) return; cart = cart.filter(function(x){ return x.id !== b.getAttribute('data-rm'); }); refresh(); });
    strip.addEventListener('click', function(e){ var b = e.target.closest('[data-add]'); if(!b) return; var x = find(b.getAttribute('data-add')); if(x && cart.indexOf(x) < 0){ cart.push(x); refresh(); } });
    var tabs = $('.bk-tabs', host);
    $$('button', tabs).forEach(function(t){ t.setAttribute('aria-pressed', t.getAttribute('data-k') === kind ? 'true' : 'false'); });
    tabs.addEventListener('click', function(e){ var t = e.target.closest('button'); if(!t) return; kind = t.getAttribute('data-k'); $$('button', tabs).forEach(function(y){ y.setAttribute('aria-pressed', y === t ? 'true' : 'false'); }); drawStrip(); strip.scrollLeft = 0; });
    refresh();

    var det = $('[data-bk-paydet]', host);
    function renderPay(){
      var v = (form.querySelector('[name=pay]:checked') || {}).value;
      var m = (window.MK_PAYMENT || []).filter(function(x){ return x.title === v; })[0];
      if(!m){ det.innerHTML = ''; return; }
      initPayment(det, [m]); det.classList.remove('is-in'); void det.offsetWidth; det.classList.add('is-in');
    }
    form.addEventListener('change', function(e){ if(e.target.name === 'pay') renderPay(); });
    renderPay();

    var err = $('[data-bk-err]', host), done = $('[data-bk-done]', host);
    form.addEventListener('submit', function(ev){
      ev.preventDefault();
      var miss = [], bad = [];
      if(!cart.length) miss.push('অন্তত একটি বই বা কোর্স');
      if(!form.name.value.trim()){ miss.push('নাম'); bad.push(form.name); }
      if(!/^\+?[0-9০-৯\s-]{8,}$/.test(form.phone.value.trim())){ miss.push('সঠিক হোয়াটসঅ্যাপ নম্বর'); bad.push(form.phone); }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim())){ miss.push('সঠিক ইমেইল'); bad.push(form.email); }
      if(!form.agree.checked) miss.push('শর্তে সম্মতি');
      [].forEach.call(form.querySelectorAll('[aria-invalid]'), function(x){ x.removeAttribute('aria-invalid'); });
      bad.forEach(function(x){ x.setAttribute('aria-invalid', 'true'); });
      if(miss.length){ err.hidden = false; err.textContent = 'অনুগ্রহ করে দিন: ' + miss.join(', ') + '।'; return; }
      err.hidden = true;
      var pay = (form.querySelector('[name=pay]:checked') || {}).value || '';
      var text = 'আসসালামু আলাইকুম, আমি এগুলো কিনতে চাই:\n' + cart.map(function(x, i){ return (i + 1) + '. ' + x.title + ' [' + KIND[x.kind] + '] (' + tk(x.price) + ')'; }).join('\n') +
        '\nমোট: ' + tk(total()) + '\n\nনাম: ' + form.name.value.trim() + '\nহোয়াটসঅ্যাপ: ' + form.phone.value.trim() + '\nইমেইল: ' + form.email.value.trim() +
        '\nপেমেন্ট মাধ্যম: ' + pay + (form.trx.value.trim() ? '\nট্রানজেকশন আইডি: ' + form.trx.value.trim() : '');
      var ono = demoSave({type:'shop', items:cart.map(function(x){ return x.id; }), lines:cart.map(function(x){ return [x.title, x.price || 0]; }), total:total(), name:form.name.value.trim(), email:form.email.value.trim(), phone:form.phone.value.trim(), pay:pay, trx:form.trx.value.trim()});
      cartSet([]);
      [].forEach.call(host.querySelectorAll('.ef-steps li'), function(li, i){ li.classList.toggle('is-on', i < 2); });
      done.hidden = false;
      done.classList.add('ef-done--cong');
      done.innerHTML = congrats(form.name.value.trim(), 'আপনার অর্ডার গ্রহণ করা হয়েছে', 'অর্ডার নম্বর #' + ono + ' · মোট ' + tk(total()), ono, false, orderKinds({items:cart.map(function(x){ return x.id; })})) +
        '<p class="ef-acc"><b>আপনার অ্যাকাউন্ট:</b> ' + esc(form.email.value.trim()) + ' ঠিকানায় একটি লিংক যাবে। সেখান থেকে পাসওয়ার্ড সেট করলেই ড্যাশবোর্ডে কোর্স দেখতে ও PDF ডাউনলোড করতে পারবেন। <a class="link" href="account.html">ড্যাশবোর্ড কেমন হবে দেখুন →</a></p>' +
        '<p>অনলাইনে সরাসরি কেনা ও পেমেন্ট শিগগিরই এখানেই চালু হচ্ছে। আপাতত নিচের বোতামে চাপুন: কার্টের তালিকা ও আপনার তথ্যসহ একটি হোয়াটসঅ্যাপ বার্তা তৈরি হবে, শুধু পাঠিয়ে দিন। পেমেন্ট নিশ্চিত হলেই বইয়ের PDF ও কোর্সের এক্সেস পাঠানো হবে।</p>' +
        '<div class="ef-done__btns"><a class="btn btn--primary" href="' + esc(WA + '?text=' + encodeURIComponent(text)) + '" target="_blank" rel="noopener">হোয়াটসঅ্যাপে পাঠান</a>' +
        (cart.length === 1 && cart[0].live ? '<a class="btn btn--secondary" href="' + esc(cart[0].live) + '">বর্তমান চেকআউটে কিনুন</a>' : '') + '</div>';
      done.focus(); done.scrollIntoView({behavior:'smooth', block:'center'});
    });
  }

  function initEnrol(){ /* DEMO checkout: to be wired to WooCommerce later */
    var host = $('[data-enrol]'); if(!host || !window.MK_COURSES) return;
    var list = window.MK_COURSES.filter(function(x){ return x.enrol && x.status !== 'draft' && x.category !== 'recorded'; });
    var slug = new URLSearchParams(location.search).get('c');
    var c = list.filter(function(x){ return x.slug === slug; })[0] || null;
    var WA = (window.MK_SITE.whatsapp || '').split('?')[0];
    var ico = {
      user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20.5a8 8 0 0 1 16 0"/></svg>',
      book:'<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
      pay:'<svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/></svg>',
      lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0"/></svg>',
      wa:'<svg viewBox="0 0 24 24"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c.3 1.8 1.9 3.6 4 4.3l1.2-1.1 1.8.8-.4 1.7c-3.6.3-7.4-3.3-7.4-7l1.7-.4.8 1.8z"/></svg>'
    };
    var groups = [];
    list.forEach(function(x){ var g = x.delivery === 'recorded' ? 'রেকর্ডেড কোর্স' : 'লাইভ কোর্স'; var G = groups.filter(function(y){ return y.n === g; })[0]; if(!G){ G = {n:g, a:[]}; groups.push(G); } G.a.push(x); });
    var opts = groups.map(function(G){ return '<optgroup label="' + G.n + '">' + G.a.map(function(x){ return '<option value="' + esc(x.slug) + '"' + (c && x.slug === c.slug ? ' selected' : '') + '>' + esc(x.title) + '</option>'; }).join('') + '</optgroup>'; }).join('');
    var pays = (window.MK_PAYMENT || []).map(function(m, i){
      return '<label class="ef-pay"><input type="radio" name="pay" value="' + esc(m.title) + '"' + (i ? '' : ' checked') + '><span class="ef-pay__box"><b>' + esc(m.title) + '</b><small>' + esc(m.sub || '') + '</small></span></label>';
    }).join('');
    function field(id, label, input, hint){ return '<div class="ef-f"><label for="' + id + '">' + label + '</label>' + input + (hint ? '<small class="ef-hint">' + hint + '</small>' : '') + '</div>'; }

    host.innerHTML =
      '<section class="section page-head page-head--enrol"><div class="wrap">' +
        '<nav class="crumbs" aria-label="অবস্থান"><ol><li><a href="index.html">হোম</a></li><li><a href="courses.html">কোর্স</a></li>' +
          (c ? '<li><a href="course.html?c=' + esc(c.slug) + '">' + esc(c.title) + '</a></li>' : '') + '<li aria-current="page">ভর্তি</li></ol></nav>' +
        '<div class="qa-hero ef-hero">' +
          '<span class="qa-hero__mark qa-hero__mark--a" aria-hidden="true">৳</span><span class="qa-hero__mark qa-hero__mark--b ef-hero__tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4.5 12.5l5 5L19.5 7"/></svg></span>' +
          '<span class="qa-hero__icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/><path d="M7 15.2l1.6 1.6 3-3.2"/></svg></span>' +
          '<span class="eyebrow qa-hero__eye">কোর্সে ভর্তি</span>' +
          '<span class="qa-hero__ar" lang="ar" dir="rtl">التَّسْجِيلُ وَالدَّفْعُ</span>' +
          '<h1 class="qa-hero__h">চেকআউট</h1>' +
          '<p class="qa-hero__lead">আপনার তথ্য দিন, পরিশোধের ধরন ও মাধ্যম বেছে নিন, তারপর ভর্তি সম্পন্ন করুন।</p>' +
          '<ol class="ef-steps" aria-label="ভর্তির ধাপ"><li class="is-on"><i>১</i><span>তথ্য দিন</span></li><li><i>২</i><span>ফি পরিশোধ</span></li><li><i>৩</i><span>নিশ্চিতকরণ</span></li></ol>' +
        '</div>' +
      '</div></section>' +
      '<section class="section section--tight"><div class="wrap ef-wrap">' +
        '<form class="ef" data-enrol-form novalidate>' +
          '<fieldset class="ef-card"><legend><span class="ef-ico">' + ico.book + '</span>কোর্স</legend>' +
            field('ef-course', 'কোন কোর্সে ভর্তি হবেন <em>*</em>', '<select id="ef-course" name="course" required><option value="">কোর্স বেছে নিন</option>' + opts + '</select>') +
          '<div data-ef-plan></div>' +
          '</fieldset>' +
          '<fieldset class="ef-card"><legend><span class="ef-ico">' + ico.user + '</span>আপনার তথ্য</legend>' +
            '<div class="ef-grid">' +
              field('ef-name', 'পূর্ণ নাম <em>*</em>', '<input id="ef-name" name="name" type="text" autocomplete="name" required placeholder="যেমন: মুহাম্মদ আব্দুল্লাহ">') +
              field('ef-phone', 'হোয়াটসঅ্যাপ নম্বর <em>*</em>', '<input id="ef-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="01XXXXXXXXX" lang="en" dir="ltr">', 'দেশের বাইরে থাকলে কান্ট্রি কোডসহ লিখুন।') +
              field('ef-email', 'ইমেইল <em>*</em>', '<input id="ef-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com" lang="en" dir="ltr">', 'অ্যাকাউন্ট ও কোর্সের তথ্য এই ইমেইলে সংরক্ষিত থাকবে।') +
              field('ef-place', 'বর্তমান শহর / দেশ <em>*</em>', '<input id="ef-place" name="place" type="text" autocomplete="address-level2" required placeholder="যেমন: রিয়াদ, সৌদি আরব">') +
              field('ef-home', 'স্থায়ী ঠিকানা <span class="ef-opt">ঐচ্ছিক</span>', '<input id="ef-home" name="home" type="text" placeholder="যেমন: কুমিল্লা, বাংলাদেশ">', 'জেলা ও দেশ লিখলেই যথেষ্ট।') +
            '</div>' +
            field('ef-level', 'আরবিতে আপনার বর্তমান অবস্থা', '<select id="ef-level" name="level"><option>একেবারে শুরু থেকে</option><option>পড়তে পারি, অর্থ বুঝি না</option><option>প্রাথমিক জ্ঞান আছে</option><option>মাদরাসা/উচ্চতর পড়াশোনা আছে</option></select>') +
          '</fieldset>' +
          '<fieldset class="ef-card"><legend><span class="ef-ico">' + ico.pay + '</span>ফি পরিশোধের মাধ্যম</legend>' +
            '<p class="ef-note">যে মাধ্যমে ফি পাঠাবেন সেটি বেছে নিন। নিচেই তার নম্বর ও বিস্তারিত খুলে যাবে; সেখান থেকে কপি করে এই পেজ না ছেড়েই পেমেন্ট করতে পারবেন।</p>' +
            '<div class="ef-pays">' + pays + '</div>' +
            '<div class="ef-paydet" data-ef-paydet aria-live="polite"></div>' +
            field('ef-trx', 'ট্রানজেকশন আইডি / রেফারেন্স <span class="ef-opt">ঐচ্ছিক</span>', '<input id="ef-trx" name="trx" type="text" placeholder="ফি পাঠানো হয়ে থাকলে লিখুন" lang="en" dir="ltr">', 'এখনো না পাঠিয়ে থাকলে খালি রাখুন, পরে জানালেও চলবে।') +
            field('ef-msg', 'কিছু জানাতে চাইলে <span class="ef-opt">ঐচ্ছিক</span>', '<textarea id="ef-msg" name="msg" rows="3" placeholder="পছন্দের ব্যাচ, প্রশ্ন বা অন্য কিছু"></textarea>') +
          '</fieldset>' +
          '<div class="ef-card ef-submit">' +
            '<label class="ef-check"><input type="checkbox" name="agree" required><span>আমি <a class="link" href="policy.html" target="_blank" rel="noopener">নীতিমালা</a> পড়েছি এবং এতে সম্মত।</span></label>' +
            '<p class="ef-err" data-ef-err hidden></p>' +
            '<button class="btn btn--primary btn--block ef-btn" type="submit">ভর্তি সম্পন্ন করুন <span aria-hidden="true">→</span></button>' +
            '<p class="ef-safe">' + ico.lock + 'আপনার তথ্য শুধু ভর্তির কাজে ব্যবহার হবে।</p>' +
          '</div>' +
          '<div class="ef-card ef-done" data-ef-done hidden tabindex="-1"></div>' +
        '</form>' +
        '<aside class="ef-side" data-ef-side aria-live="polite"></aside>' +
      '</div></section>';

    var form = $('[data-enrol-form]', host), side = $('[data-ef-side]', host), sel = $('#ef-course', host);
    [].forEach.call(host.querySelectorAll('.ef select'), enhanceSelect);
    function course(){ return list.filter(function(x){ return x.slug === sel.value; })[0] || null; }
    var planHost = $('[data-ef-plan]', host);
    function plan(){ var r = form.querySelector('[name=plan]:checked'); return r ? r.value : 'month'; }
    function renderPlan(){
      var k = course(), p = k && k.price;
      planHost.innerHTML = (p && p.yearly) ? '<div class="ef-f ef-plan"><span class="ef-plan__l">পরিশোধের ধরন</span><div class="ef-pays">' +
        '<label class="ef-pay"><input type="radio" name="plan" value="month" checked><span class="ef-pay__box"><b>মাসে মাসে</b><small>ভর্তি ফি + প্রতি মাসে ' + tk(p.monthly) + '</small></span></label>' +
        '<label class="ef-pay"><input type="radio" name="plan" value="year"><span class="ef-pay__box"><b>পুরো বছর একসঙ্গে</b><small>ভর্তি ফিসহ সারা বছরের সব ফি ' + tk(p.yearly) + '</small></span></label>' +
        '</div></div>' : '';
    }
    function lines(k){
      var p = k.price || {};
      switch(p.mode){
        case 'admission_monthly': return plan() === 'year' && p.yearly ? [['পুরো বছরের সব ফি (ভর্তি ফিসহ)', p.yearly]] : [['ভর্তি ফি', p.admission], ['প্রথম মাসের বেতন', p.monthly]];
        case 'monthly': return [['প্রথম মাসের ফি', p.amount]];
        case 'free': return [['কোর্স ফি', 0]];
        case 'custom': return null;
        default: return p.amount ? [['কোর্স ফি', p.amount]] : null;
      }
    }
    function orderHTML(k){
      var L = lines(k);
      if(!L) return '<p class="ef-order__note">ফি জানতে হোয়াটসঅ্যাপে যোগাযোগ করুন।</p>';
      var total = L.reduce(function(s, r){ return s + (r[1] || 0); }, 0);
      return '<dl class="ef-order">' + L.map(function(r){ return '<div><dt>' + r[0] + '</dt><dd>' + (r[1] ? tk(r[1]) : 'ফ্রি') + '</dd></div>'; }).join('') +
        '<div class="ef-order__total"><dt>এখন পরিশোধযোগ্য</dt><dd>' + (total ? tk(total) : 'ফ্রি') + '</dd></div></dl>' +
        (k.price && k.price.mode === 'admission_monthly' && plan() !== 'year' ? '<p class="ef-order__note">এরপর প্রতি মাসে ' + tk(k.price.monthly) + '।</p>' : '');
    }
    function renderSide(){
      var k = course();
      if(!k){ side.innerHTML = '<div class="ef-sum ef-sum--empty"><span class="ef-ico">' + ico.book + '</span><b>কোর্স বেছে নিন</b><p>বাম পাশ থেকে কোর্স বেছে নিলে এখানে ফি ও সংক্ষিপ্ত তথ্য দেখাবে।</p><a class="link" href="courses.html">সব কোর্স দেখুন →</a></div>'; return; }
      var p = priceHTML(k.price);
      var rows = [['ধরন', DELIVERY[k.delivery]], ['মেয়াদ', k.duration], ['ক্লাস', k.classes || k.lessons], ['সময়সূচি', k.schedule]].filter(function(r){ return r[1]; });
      side.innerHTML = '<div class="ef-sum">' +
        (k.image ? '<img class="ef-sum__img" src="' + esc(k.image.src) + '" alt="" width="' + k.image.w + '" height="' + k.image.h + '" loading="lazy">' : '<div class="ef-sum__img ef-sum__img--fb"><span lang="ar">' + esc(k.fallbackAr || 'مُسْكَان') + '</span></div>') +
        '<div class="ef-sum__body"><span class="badge">' + esc(k.typeLabel || DELIVERY[k.delivery]) + '</span>' +
        '<h2 class="ef-sum__t">' + esc(k.title) + '</h2>' +
        '<h3 class="ef-sum__h">ভর্তির সারাংশ</h3>' + orderHTML(k) +
        '<ul class="keyinfo ef-sum__info">' + rows.map(keyRow).join('') + '</ul>' +
        '<a class="link" href="course.html?c=' + esc(k.slug) + '">কোর্সের বিস্তারিত দেখুন →</a></div></div>' +
        '<div class="ef-help"><span class="ef-ico">' + ico.wa + '</span><div><b>ভর্তি নিয়ে প্রশ্ন?</b><a class="link" data-wa href="' + esc(WA) + '" target="_blank" rel="noopener">' + esc(window.MK_SITE.whatsappDisplay) + '</a></div></div>';
      if(history.replaceState) history.replaceState(null, '', 'enrol.html?c=' + encodeURIComponent(k.slug));
    }
    sel.addEventListener('change', function(){ renderPlan(); renderSide(); });
    form.addEventListener('change', function(e){ if(e.target.name === 'plan') renderSide(); });
    renderPlan(); renderSide();
    var det = $('[data-ef-paydet]', host);
    function renderPay(){
      var v = (form.querySelector('[name=pay]:checked') || {}).value;
      var m = (window.MK_PAYMENT || []).filter(function(x){ return x.title === v; })[0];
      if(!m){ det.innerHTML = ''; return; }
      initPayment(det, [m]);
      det.classList.remove('is-in'); void det.offsetWidth; det.classList.add('is-in');
    }
    form.addEventListener('change', function(e){ if(e.target.name === 'pay') renderPay(); });
    renderPay();

    var err = $('[data-ef-err]', host), done = $('[data-ef-done]', host);
    form.addEventListener('submit', function(ev){
      ev.preventDefault();
      var miss = [];
      if(!sel.value) miss.push('কোর্স');
      if(!form.name.value.trim()) miss.push('নাম');
      if(!/^\+?[0-9০-৯\s-]{8,}$/.test(form.phone.value.trim())) miss.push('সঠিক হোয়াটসঅ্যাপ নম্বর');
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim()); if(!emailOk) miss.push('সঠিক ইমেইল');
      if(!form.place.value.trim()) miss.push('বর্তমান শহর / দেশ');
      if(!form.agree.checked) miss.push('নীতিমালায় সম্মতি');
      [].forEach.call(form.querySelectorAll('[aria-invalid]'), function(x){ x.removeAttribute('aria-invalid'); });
      if(miss.length){
        err.hidden = false; err.textContent = 'অনুগ্রহ করে দিন: ' + miss.join(', ') + '।';
        if(!sel.value) sel.setAttribute('aria-invalid', 'true');
        if(!form.name.value.trim()) form.name.setAttribute('aria-invalid', 'true');
        if(miss.indexOf('সঠিক হোয়াটসঅ্যাপ নম্বর') > -1) form.phone.setAttribute('aria-invalid', 'true');
        if(!emailOk) form.email.setAttribute('aria-invalid', 'true');
        if(!form.place.value.trim()) form.place.setAttribute('aria-invalid', 'true');
        return;
      }
      err.hidden = true;
      var k = course(), pay = (form.querySelector('[name=pay]:checked') || {}).value || '';
      var text = 'আসসালামু আলাইকুম, আমি "' + k.title + '"-এ ভর্তি হতে চাই।\n' +
        'নাম: ' + form.name.value.trim() + '\nহোয়াটসঅ্যাপ: ' + form.phone.value.trim() +
        '\nইমেইল: ' + form.email.value.trim() +
        '\nবর্তমান শহর/দেশ: ' + form.place.value.trim() +
        (form.home.value.trim() ? '\nস্থায়ী ঠিকানা: ' + form.home.value.trim() : '') +
        '\nআরবিতে বর্তমান অবস্থা: ' + form.level.value + (k.price && k.price.yearly ? '\nপরিশোধের ধরন: ' + (plan() === 'year' ? 'পুরো বছর একসঙ্গে' : 'মাসে মাসে') : '') + '\nপেমেন্ট মাধ্যম: ' + pay +
        (form.trx.value.trim() ? '\nট্রানজেকশন আইডি: ' + form.trx.value.trim() : '') +
        (form.msg.value.trim() ? '\nবার্তা: ' + form.msg.value.trim() : '');
      var waUrl = WA + '?text=' + encodeURIComponent(text);
      var cart = k.enrol && k.enrol.kind === 'cart';
      var EL = lines(k) || [], ET = EL.reduce(function(s, r){ return s + (r[1] || 0); }, 0);
      var ono = demoSave({type:'enrol', course:k.slug, lines:EL.map(function(r){ return [k.title + ' · ' + String(r[0]).replace(/<[^>]+>/g, ''), r[1] || 0]; }), total:ET, name:form.name.value.trim(), email:form.email.value.trim(), phone:form.phone.value.trim(), pay:(form.querySelector('[name=pay]:checked') || {}).value || '', trx:form.trx.value.trim()});
      [].forEach.call(host.querySelectorAll('.ef-steps li'), function(li, i){ li.classList.toggle('is-on', i < 2); });
      done.hidden = false;
      done.classList.add('ef-done--cong');
      done.innerHTML = congrats(form.name.value.trim(), 'আপনার ভর্তির আবেদন গ্রহণ করা হয়েছে', k.title + ' · অর্ডার নম্বর #' + ono, ono, false, orderKinds({type:'enrol', course:k.slug})) +
        '<p class="ef-acc"><b>আপনার অ্যাকাউন্ট:</b> ' + esc(form.email.value.trim()) + ' ঠিকানায় একটি লিংক যাবে। পাসওয়ার্ড সেট করলেই ড্যাশবোর্ডে ক্লাসের সময়সূচি ও লিংক পাবেন। <a class="link" href="account.html">ড্যাশবোর্ড কেমন হবে দেখুন →</a></p>' +
        '<p>অনলাইনে ভর্তি ও পেমেন্ট শিগগিরই এখানেই চালু হচ্ছে। আপাতত নিচের বোতামে চাপুন: আপনার দেওয়া সব তথ্যসহ একটি হোয়াটসঅ্যাপ বার্তা তৈরি হবে, শুধু পাঠিয়ে দিন। ফি পাঠানো হলে ক্লাসে যুক্ত করা হবে।</p>' +
        '<div class="ef-done__btns"><a class="btn btn--primary" href="' + esc(waUrl) + '" target="_blank" rel="noopener">হোয়াটসঅ্যাপে আবেদন পাঠান</a>' +
        (cart ? '<a class="btn btn--secondary" href="' + esc(k.enrol.url) + '">চেকআউটে ফি পরিশোধ করুন</a>' : '<a class="btn btn--secondary" href="payment.html">পেমেন্টের তথ্য দেখুন</a>') + '</div>';
      done.focus();
      done.scrollIntoView({behavior:'smooth', block:'center'});
    });
  }

  /* ---------- boot ---------- */
  /* Hero slider: fade, autoplay 6s, pauses on hover/focus/touch, off with reduced motion */
  function initScrollFab(){
    var b = document.querySelector('[data-scroll-fab]'); if(!b) return;
    var lastY = window.scrollY, up = false, prog = b.querySelector('[data-scroll-prog]');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function set(isUp){
      up = isUp; b.classList.toggle('is-up', up);
      var t = up ? 'সবার উপরে যান' : 'সবার নিচে যান';
      b.setAttribute('aria-label', t); b.title = t;
    }
    function update(){
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      b.classList.toggle('is-hidden', max < 400);
      if (prog) prog.style.strokeDashoffset = String(100 - Math.max(0, Math.min(1, max > 0 ? y / max : 0)) * 100);
      if (y < 80) set(false);
      else if (y > max - 80) set(true);
      else if (Math.abs(y - lastY) > 4) set(y < lastY);
      lastY = y;
    }
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
    if (window.ResizeObserver) new ResizeObserver(update).observe(document.body);
    b.addEventListener('click', function(){
      var top = up ? 0 : document.documentElement.scrollHeight;
      window.scrollTo({top: top, behavior: reduce ? 'auto' : 'smooth'});
    });
    update();
  }

  function initSlider(){
    var root = $('[data-slider]'); if(!root) return;
    var slides = $$('.slide', root), dotsWrap = $('[data-dots]', root), pp = $('[data-pause]', root);
    var i = 0, timer = null, userPaused = false, hold = false;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dots = slides.map(function(_, n){
      var d = document.createElement('button'); d.type = 'button'; d.className = 'slider__dot';
      d.setAttribute('aria-label', 'স্লাইড ' + bnNum(n + 1));
      d.addEventListener('click', function(){ go(n); start(); });
      dotsWrap.appendChild(d); return d;
    });
    function go(n){
      i = (n + slides.length) % slides.length;
      slides.forEach(function(s, k){
        var on = k === i; s.classList.toggle('is-active', on);
        if(on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
        $$('a,button', s).forEach(function(el){ if(on) el.removeAttribute('tabindex'); else el.setAttribute('tabindex', '-1'); });
        if(on) $$('img[loading="lazy"]', s).forEach(function(im){ im.loading = 'eager'; });
      });
      dots.forEach(function(d, k){ d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      var cnt = $('[data-count]', root); if(cnt) cnt.textContent = bnNum(i + 1);
      var nx = slides[(i + 1) % slides.length];
      $$('img[loading="lazy"]', nx).forEach(function(im){ im.loading = 'eager'; });
    }
    function stop(){ clearInterval(timer); timer = null; }
    function start(){ stop(); if(!userPaused && !hold && !reduce) timer = setInterval(function(){ go(i + 1); }, 6000); }
    function setPaused(v){ userPaused = v; root.classList.toggle('is-paused', v); pp.setAttribute('aria-label', v ? 'স্লাইড চালু করুন' : 'স্লাইড থামান'); start(); }
    $('[data-prev]', root).addEventListener('click', function(){ go(i - 1); start(); });
    $('[data-next]', root).addEventListener('click', function(){ go(i + 1); start(); });
    pp.addEventListener('click', function(){ setPaused(!userPaused); });
    root.addEventListener('mouseenter', function(){ hold = true; stop(); });
    root.addEventListener('mouseleave', function(){ hold = false; start(); });
    root.addEventListener('focusin', function(e){ if(e.target.matches(':focus-visible')){ hold = true; stop(); } });
    root.addEventListener('focusout', function(e){ if(!root.contains(e.relatedTarget)){ hold = false; start(); } });
    root.addEventListener('keydown', function(e){ if(e.key === 'ArrowLeft'){ go(i - 1); } else if(e.key === 'ArrowRight'){ go(i + 1); } });
    var x0 = null, y0 = null;
    root.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, {passive:true});
    root.addEventListener('touchend', function(e){
      if(x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if(Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)){ go(i + (dx < 0 ? 1 : -1)); start(); }
      x0 = null;
    }, {passive:true});
    document.addEventListener('visibilitychange', function(){ if(document.hidden) stop(); else start(); });
    var m = /[?&]slide=(\d)/.exec(location.search);
    go(m ? +m[1] - 1 : 0);
    if(reduce || m) setPaused(true); else start();
  }

  /* Colour palette picker: gradient (default), clipio, teal. Visitors choose; the choice is remembered.
     Same circular reveal as the theme switch. */
  function initPalette(){
    var root = document.documentElement, busy = false;
    var btns = $$('[data-palette-set]'); if(!btns.length) return;
    function cur(){ return root.getAttribute('data-palette') || 'teal'; }
    function mark(){ var c = cur();
      btns.forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-palette-set') === c ? 'true' : 'false'); }); }
    var open = $('[data-pal-open]'), pop = $('#pal-pop');
    function close(){ if(!pop || pop.hidden) return; pop.hidden = true; open.setAttribute('aria-expanded', 'false'); }
    if(open && pop){
      open.addEventListener('click', function(e){
        e.stopPropagation();
        var o = pop.hidden; pop.hidden = !o; open.setAttribute('aria-expanded', o ? 'true' : 'false');
        if(o){ var a = pop.querySelector('[aria-pressed="true"]'); if(a) a.focus(); }
      });
      document.addEventListener('click', function(e){ if(!pop.contains(e.target)) close(); });
      document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && !pop.hidden){ close(); open.focus(); } });
    }
    btns.forEach(function(b){ b.addEventListener('click', function(){
      var v = b.getAttribute('data-palette-set');
      if(v === cur() || busy){ close(); return; }
      function swap(){
        if(v === 'teal') root.removeAttribute('data-palette'); else root.setAttribute('data-palette', v);
        try{ localStorage.setItem('mk-palette-v2', v); }catch(e){}
        mark();
      }
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      var r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      close();
      if(!document.startViewTransition || reduce){ swap(); return; }
      var R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      busy = true;
      var t = document.startViewTransition(swap);
      t.ready.then(function(){
        root.animate({clipPath:['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + R + 'px at ' + x + 'px ' + y + 'px)']},
          {duration:700, easing:'ease-in-out', pseudoElement:'::view-transition-new(root)'});
      }).catch(function(){});
      t.finished.then(function(){ busy = false; }, function(){ busy = false; });
    }); });
    mark();
  }

  /* Home: short, data-driven list of recorded courses (title, lessons, price) */
  function initRecorded(){
    var ul = $('[data-recorded]'); if(!ul || !window.MK_COURSES) return;
    var n = parseInt(ul.getAttribute('data-limit') || '4', 10);
    var list = window.MK_COURSES.filter(function(c){ return c.status === 'published' && c.category === 'recorded'; })
                                .sort(function(a, b){ return a.order - b.order; }).slice(0, n);
    ul.innerHTML = list.map(function(c){
      var pr = priceHTML(c.price);
      return '<li><a href="course.html?c=' + encodeURIComponent(c.slug) + '"><span class="lp__t">' + esc(c.title) + '</span>' +
        (c.lessons ? '<small>' + esc(c.lessons) + '</small>' : '') + (pr ? '<span class="lp__p">' + pr + '</span>' : '') + '</a></li>';
    }).join('');
  }

  /* Scroll reveal (Clipio-style): section heads, cards and panels rise in once as they enter the screen.
     Added by JS so content stays visible without JS; skipped under reduced motion. */
  function initReveal(){
    if(!('IntersectionObserver' in window)) return;
    if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var sel = 'main .sec-head, main .lvl, main .learn3 > *, main .academy__text, main .teachers > *, main .review, main .faq details, main .cta-band, main .diff-wrap, main .track-hint';
    var groups = ['[data-courses]', '[data-books]', '.bundles', '[data-tracks] .tracks, [data-tracks]'];
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, {rootMargin:'0px 0px -8% 0px', threshold:0.08});
    function add(el, d){ if(el.classList.contains('rv')) return; el.classList.add('rv'); if(d) el.style.setProperty('--rv-d', d + 'ms'); io.observe(el); }
    $$(sel).forEach(function(el){ add(el, 0); });
    /* cards inside grids appear one after another */
    function stagger(){
      groups.forEach(function(g){ $$(g).forEach(function(grid){
        Array.prototype.forEach.call(grid.children, function(c, k){ if(!c.classList.contains('rv')) add(c, (k % 4) * 90); });
      }); });
    }
    stagger();
    /* course filter re-renders cards: reveal new ones too */
    var grid = $('[data-courses]');
    if(grid && 'MutationObserver' in window) new MutationObserver(stagger).observe(grid, {childList:true});
  }

  /* ---------- course guide (owner request 2026-12-18) ----------
     A small compass guide asks 3-4 questions. After each answer the page moves to the
     matching part (course filter, level test, books) and the final step highlights the
     suggested courses. Suggestions come only from MK_COURSES; nothing is sent anywhere. */
  function initGuide(){
    var C = window.MK_COURSES, S = window.MK_SITE || {routes:{}};
    if(!C || $('[data-guide]')) return;
    var bySlug = {}; C.forEach(function(c){ if(c.status === 'published') bySlug[c.slug] = c; });
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>';

    var STEPS = {
      goal: { q: 'আসসালামু আলাইকুম! কয়েকটি প্রশ্নের উত্তর দিন, আমি উপযুক্ত কোর্স খুঁজে দেব।<br><b>আরবি কেন শিখতে চান?</b>',
        opts: [['speak','আরবিতে কথা বলতে'],['understand','কুরআন-হাদীস ও কিতাব বুঝতে'],['lit','আরবি সাহিত্য পড়তে'],['books','আরবি বই খুঁজছি']] },
      exp:  { q: '<b>আরবি আগে কতটা জানেন?</b>',
        opts: [['new','একদম নতুন'],['some','অল্প কিছু পারি'],['good','ভালো জানি (মাদরাসা বা আগের কোর্স)'],['unsure','নিশ্চিত নই']] },
      mode: { q: '<b>কীভাবে শিখতে চান?</b>',
        opts: [['live','লাইভ ক্লাসে, ব্যাচের সাথে'],['personal','একা, নিজের শিক্ষকের সাথে'],['recorded','নিজের সময়ে, রেকর্ডেড ভিডিওতে']] },
      time: { q: '<b>কত দিন সময় দিতে পারবেন?</b>',
        opts: [['short','কয়েক মাস'],['long','পুরো এক বছর']] }
    };

    function pick(a){
      var adv = a.exp === 'some' || a.exp === 'good';
      if(a.mode === 'personal') return ['personal-one-to-one'];
      if(a.mode === 'recorded'){
        if(a.goal === 'speak') return adv ? ['arabic-speaking','media-arabic'] : ['arabic-speaking','basic-arabic-language'];
        if(a.goal === 'understand') return adv ? ['arabic-grammar-nahu','sarf','balagha'] : ['basic-arabic-language','arabic-grammar-nahu','sarf'];
        return adv ? ['balagha','media-arabic'] : ['basic-arabic-language','arabic-grammar-nahu'];
      }
      if(a.time === 'long'){
        if(a.goal === 'lit') return adv ? ['arabic-literature','reading-club'] : ['diploma-arabic'];
        return adv ? ['arabic-literature'] : ['diploma-arabic'];
      }
      if(a.goal === 'speak') return adv ? ['one-to-one-group','spoken-reading'] : ['basic-conversation','open-conversation'];
      if(a.goal === 'understand') return adv ? ['spoken-reading','one-to-one-group'] : ['basic-conversation','open-conversation'];
      return adv ? ['spoken-reading','reading-club'] : ['basic-conversation'];
    }

    /* ---- markup ---- */
    var wrap = document.createElement('div');
    wrap.setAttribute('data-guide', '');
    wrap.innerHTML =
      '<button type="button" class="gd-fab" data-guide-open aria-expanded="false" aria-controls="gd-panel" aria-label="কোন কোর্স আপনার জন্য? গাইড খুলুন">' + ICO + '<span class="gd-tip" aria-hidden="true">কোন কোর্স আপনার জন্য?</span></button>' +
      '<section class="gd" id="gd-panel" role="dialog" aria-label="কোর্স খোঁজার গাইড" hidden>' +
        '<header class="gd__head"><span class="gd__ava">' + ICO + '</span><span class="gd__t"><b>কোর্স গাইড</b><small>কয়েকটি প্রশ্নে উপযুক্ত কোর্স</small></span>' +
        '<button type="button" class="gd__x" data-guide-restart aria-label="আবার শুরু করুন" title="আবার শুরু"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg></button>' +
        '<button type="button" class="gd__x" data-guide-close aria-label="গাইড বন্ধ করুন"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>' +
        '<div class="gd__prog" aria-hidden="true"><i></i></div>' +
        '<div class="gd__log" aria-live="polite"></div>' +
      '</section>';
    document.body.appendChild(wrap);
    var fab = $('.gd-fab', wrap), panel = $('.gd', wrap), log = $('.gd__log', wrap), bar = $('.gd__prog i', wrap);
    var ans = {}, busy = false;

    /* ---- page movement ---- */
    function moveTo(el, hl){
      if(!el) return;
      var top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth'});
      if(hl){ (Array.isArray(hl) ? hl : [hl]).forEach(function(h){ h.classList.remove('gd-hl'); void h.offsetWidth; h.classList.add('gd-hl'); setTimeout(function(){ h.classList.remove('gd-hl'); }, 4200); }); }
    }
    function showCat(cat){
      var f = $('[data-filter]'); var b = f && $('[data-cat="' + cat + '"]', f);
      if(b && b.getAttribute('aria-pressed') !== 'true') b.click();
      return $('#courses') || $('[data-courses]');
    }
    function cardsFor(slugs){
      return slugs.map(function(s){ var a = $('[data-courses] a[href="course.html?c=' + s + '"]'); return a && a.closest('.ccard'); }).filter(Boolean);
    }

    /* ---- chat ---- */
    function say(html, then){
      var t = document.createElement('div'); t.className = 'gd__msg gd__msg--bot gd__typing'; t.innerHTML = '<i></i><i></i><i></i>';
      log.appendChild(t); log.scrollTop = log.scrollHeight;
      setTimeout(function(){ t.className = 'gd__msg gd__msg--bot'; t.innerHTML = html; log.scrollTop = log.scrollHeight; if(then) then(); }, reduce ? 0 : 550);
    }
    function me(text){ var m = document.createElement('div'); m.className = 'gd__msg gd__msg--me'; m.textContent = text; log.appendChild(m); }
    function progress(n){ bar.style.width = n + '%'; }
    function ask(key, pct){
      var st = STEPS[key]; progress(pct); busy = true;
      say(st.q, function(){
        var box = document.createElement('div'); box.className = 'gd__opts';
        box.innerHTML = st.opts.map(function(o){ return '<button type="button" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('');
        log.appendChild(box); log.scrollTop = log.scrollHeight; busy = false;
        var first = $('button', box); if(first) first.focus({preventScroll:true});
        box.addEventListener('click', function(e){
          var b = e.target.closest('button'); if(!b || busy) return;
          box.remove(); me(b.textContent); answer(key, b.getAttribute('data-v'));
        });
      });
    }
    function answer(key, v){
      ans[key] = v;
      if(key === 'goal'){
        if(v === 'books'){ progress(100); moveTo($('#books'), $('#books .sec-head') || $('#books'));
          return say('আমাদের নিজস্ব আরবি বইগুলো এখানে। প্রতিটি বইয়ের নমুনা পড়ে দেখতে পারেন।', function(){ end([['বইয়ের তালিকা দেখুন', '#books']]); }); }
        moveTo(showCat('all')); return ask('exp', 30);
      }
      if(key === 'exp'){
        if(v === 'unsure'){ var lv = $('#level .lvl') || $('#level'); moveTo($('#level'), lv);
          return say('কোনো সমস্যা নেই। ৫ মিনিটের <b>ফ্রি লেভেল টেস্ট</b> দিলে নিজের লেভেল জানতে পারবেন। আপাতত নতুন হিসেবে খুঁজে দিচ্ছি।', function(){ ans.exp = 'new'; ans.test = 1; ask('mode', 55); }); }
        return ask('mode', 55);
      }
      if(key === 'mode'){
        if(v === 'live'){ moveTo(showCat('short')); return ask('time', 80); }
        return result();
      }
      if(key === 'time') return result();
    }
    function result(){
      progress(100);
      var slugs = pick(ans).filter(function(s){ return bySlug[s]; });
      var cat = slugs.length ? bySlug[slugs[0]].category : 'all';
      var sec = showCat(cat);
      setTimeout(function(){ moveTo(sec, cardsFor(slugs)); }, 60);
      var html = '<b>আপনার জন্য উপযুক্ত ' + (slugs.length > 1 ? 'কোর্সগুলো' : 'কোর্স') + ':</b><ul class="gd__res">' + slugs.map(function(s){
        var c = bySlug[s];
        return '<li><a href="course.html?c=' + encodeURIComponent(s) + '"><span>' + esc(c.title) + '</span><small>' + esc(c.short || '') + '</small></a></li>';
      }).join('') + '</ul>';
      say(html, function(){
        var links = [];
        if(ans.test && S.routes.level) links.push(['ফ্রি লেভেল টেস্ট দিন', S.routes.level]);
        links.push(['সব কোর্স দেখুন', 'courses.html']);
        end(links);
      });
    }
    function end(links){
      var box = document.createElement('div'); box.className = 'gd__end';
      box.innerHTML = links.map(function(l){ return '<a class="gd__link" href="' + esc(l[1]) + '">' + esc(l[0]) + '</a>'; }).join('') +
        (S.whatsapp ? '<a class="gd__link gd__link--wa" href="' + esc(S.whatsapp) + '" target="_blank" rel="noopener">প্রশ্ন থাকলে হোয়াটসঅ্যাপ করুন</a>' : '') +
        '<button type="button" class="gd__link gd__link--ghost" data-guide-restart>আবার শুরু করুন</button>';
      log.appendChild(box); log.scrollTop = log.scrollHeight;
    }
    function start(){ ans = {}; log.innerHTML = ''; ask('goal', 8); }

    /* ---- open / close ---- */
    function open(){
      panel.hidden = false; document.body.classList.add('gd-open'); fab.setAttribute('aria-expanded', 'true');
      requestAnimationFrame(function(){ panel.classList.add('is-on'); });
      if(!log.children.length) start();
      try{ sessionStorage.setItem('mk-guide-seen', '1'); }catch(e){}
    }
    function close(){
      panel.classList.remove('is-on'); document.body.classList.remove('gd-open'); fab.setAttribute('aria-expanded', 'false');
      setTimeout(function(){ panel.hidden = true; }, reduce ? 0 : 220); fab.focus({preventScroll:true});
    }
    document.addEventListener('click', function(e){
      if(e.target.closest('[data-guide-open]')){ e.preventDefault(); panel.hidden ? open() : close(); return; }
      if(e.target.closest('[data-guide-close]')){ close(); return; }
      if(e.target.closest('[data-guide-restart]')){ start(); return; }
      var a = e.target.closest('.gd__link[href^="#"]'); if(a){ e.preventDefault(); moveTo($(a.getAttribute('href'))); }
    });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && !panel.hidden) close(); });

    /* a gentle hint bubble once per visit */
    var seen = false; try{ seen = !!sessionStorage.getItem('mk-guide-seen'); }catch(e){}
    if(!seen && !reduce){ setTimeout(function(){ if(panel.hidden) fab.classList.add('show-tip'); }, 2500); setTimeout(function(){ fab.classList.remove('show-tip'); }, 10000); }
  }

  /* FAQ category tabs (home + faq page): "all" shows every group, a category shows only its group */
  function initFaqTabs(){
    var row = $('.faq-tabs'); if(!row) return;
    row.addEventListener('click', function(ev){
      var b = ev.target.closest('[data-faq-tab]'); if(!b) return;
      var id = b.getAttribute('data-faq-tab');
      $$('[data-faq-tab]', row).forEach(function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      $$('[data-faq-panel]').forEach(function(p){ p.hidden = !(id === 'all' || p.getAttribute('data-faq-panel') === id); });
      row.scrollLeft = b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2;
      var sb = $('[data-faq-search]'); if(sb && sb.value){ sb.value = ''; $$('.faq-groups details').forEach(function(d){ d.hidden = false; }); var em = $('[data-faq-empty]'); if(em) em.hidden = true; }
    });
    /* search box in the heading card: filters questions in every category */
    var box = $('[data-faq-search]'), empty = $('[data-faq-empty]');
    if(box){
      var tabBefore = null;
      box.addEventListener('input', function(){
        var q = box.value.trim().toLowerCase();
        if(!q){
          $$('.faq-groups details').forEach(function(d){ d.hidden = false; });
          if(empty) empty.hidden = true;
          var back = tabBefore || $('[data-faq-tab]', row); tabBefore = null; back.click(); return;
        }
        if(!tabBefore) tabBefore = $('[data-faq-tab][aria-pressed="true"]', row);
        $$('[data-faq-tab]', row).forEach(function(x){ x.setAttribute('aria-pressed', x.getAttribute('data-faq-tab') === 'all' ? 'true' : 'false'); });
        var any = false;
        $$('[data-faq-panel]').forEach(function(p){
          var hit = 0;
          $$('details', p).forEach(function(d){ var ok = d.textContent.toLowerCase().indexOf(q) > -1; d.hidden = !ok; if(ok) hit++; });
          p.hidden = !hit; if(hit) any = true;
        });
        if(empty) empty.hidden = any;
      });
    }
  }

  /* payment page: cards from MK_PAYMENT, with copy buttons */
  function initPayment(g, only){
    g = g || $('[data-pay]'); if(!g || !window.MK_PAYMENT) return;
    var ICO = {qr:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M14 21h7v-4"/></svg>', mobile:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg>',
               bank:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.5L12 4l9 5.5"/><path d="M5 10v7M9.5 10v7M14.5 10v7M19 10v7"/><path d="M3 20h18"/></svg>'};
    g.innerHTML = (only || window.MK_PAYMENT).map(function(m){
      return '<article class="pay-card pay-card--' + esc(m.kind) + '">' +
        '<div class="pay-card__top"><span class="pay-card__ico">' + (ICO[m.kind] || ICO.bank) + '</span><div><h3>' + esc(m.title) + '</h3><p>' + esc(m.sub || '') + '</p></div></div>' +
        (m.brands ? '<ul class="pay-card__brands">' + m.brands.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
        (m.number ? '<div class="pay-num"><span class="pay-num__v" lang="en" dir="ltr">' + esc(m.number) + '</span><button type="button" class="pay-copy" data-copy="' + esc(m.number) + '"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"8.5\" y=\"8.5\" width=\"11\" height=\"11\" rx=\"2\"/><path d=\"M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5\"/></svg><span>নাম্বার কপি করুন</span></button></div>' : '') +
        (m.rows ? '<dl class="pay-rows">' + m.rows.map(function(r){ return '<div><dt>' + esc(r[0]) + '</dt><dd lang="en" dir="ltr">' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
        (m.note ? '<p class="pay-card__note">' + esc(m.note) + '</p>' : '') +
        (m.qr ? '<figure class="pay-qr"><img src="' + esc(m.qr) + '" alt="' + esc(m.title) + ' কোড, স্ক্যান করে পেমেন্ট করুন" width="551" height="900" loading="lazy"><figcaption><a class="btn btn--secondary btn--sm" href="' + esc(m.qr) + '" download="muskan-bangla-qr.jpg">কিউআর ছবি সেভ করুন</a></figcaption></figure>' : '') +
      '</article>';
    }).join('');
    if(g.getAttribute('data-copy-bound')) return; g.setAttribute('data-copy-bound', '1');
    g.addEventListener('click', function(e){
      var b = e.target.closest('[data-copy]'); if(!b) return;
      var v = b.getAttribute('data-copy');
      function done(){ var sp = b.querySelector('span'); sp.textContent = 'কপি হয়েছে ✓'; b.classList.add('is-done'); setTimeout(function(){ sp.textContent = 'নাম্বার কপি করুন'; b.classList.remove('is-done'); }, 1800); }
      if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, function(){ prompt('নম্বরটি কপি করুন:', v); });
      else { prompt('নম্বরটি কপি করুন:', v); }
    });
  }

  function initFooter3(){
    var g = document.querySelector('.footer__grid'); if (!g || g.dataset.mk3) return;
    var cols = [].slice.call(g.children); if (cols.length !== 5) return;
    var brand = cols[0], contact = cols[4], box = document.createElement('div'); box.className = 'footer__contact';
    var h = contact.querySelector('h2'), ul = contact.querySelector('ul'), pay = contact.querySelector('.footer__pay');
    if (h){ var hh = document.createElement('p'); hh.className = 'footer__contact-h'; hh.textContent = h.textContent; box.appendChild(hh); }
    if (ul) box.appendChild(ul); if (pay) box.appendChild(pay);
    brand.appendChild(box); brand.classList.add('footer__brandcol'); g.removeChild(contact);
    g.dataset.mk3 = '1'; g.classList.add('footer__grid--3');
  }
  document.addEventListener('DOMContentLoaded', function(){
    try { initFooter3(); } catch(e){}
    initSlider(); initRecorded(); initPalette(); initScrollFab(); initTracks();
    initDetail(); initCourses(); initBooks(); initTeachers(); initLinks(); initTheme(); initLang(); initDrawer(); initReveal(); initGuide(); initFaqTabs(); initPayment(); initEnrol(); initEnrolBar(); initBookCheckout(); initCart(); initAccount(); initReceipt(); initSupport();
    var y = $('[data-year]'); if(y) y.textContent = bnNum(new Date().getFullYear());
    /* screenshot helper: ?eager=1 loads every image immediately */
    if(/[?&]eager=1/.test(location.search)) $$('img[loading="lazy"]').forEach(function(i){ i.loading = 'eager'; });
  });
})();
