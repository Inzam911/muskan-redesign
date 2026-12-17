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
               (p.usd ? '<span class="price__sub">মাসিক $' + bnNum(p.usd) + '</span>' : '');
      case 'admission_monthly':
        if(!(p.admission > 0) || !(p.monthly > 0)) return null;
        return '<span class="price__main">' + tk(p.monthly) + ' <small>/ মাস</small></span>' +
               '<span class="price__sub">ভর্তি ফি ' + tk(p.admission) + (p.admissionNote ? ' · ' + esc(p.admissionNote) : '') + '</span>';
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
        '<a class="btn btn--secondary btn--sm" href="' + detail + '">বিস্তারিত</a>' +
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
        '<h3 class="bcard__title">' + esc(b.title) + '</h3>' +
        '<div class="bcard__foot">' +
          (p.amount > 0 ? '<div class="price"><span class="price__main">' + tk(p.amount) + old + '</span></div>' : '') +
          '<div class="bcard__acts">' +
            (b.sample ? '<a class="btn btn--secondary btn--sm" href="' + esc(b.sample) + '" target="_blank" rel="noopener">নমুনা পড়ুন</a>' : '') +
            '<a class="btn btn--primary btn--sm" href="' + esc(window.MK_SITE.routes.books) + '">কিনুন</a>' +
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
      '<a class="btn btn--primary btn--sm" href="' + esc(b.url) + '">সেটটি কিনুন</a></div></div>' +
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
      var items = list.filter(function(c){ return cat === 'all' ? (limit ? c.featured : true) : c.category === cat; });
      if(limit && cat === 'all') items = items.slice(0, limit);
      grid.innerHTML = items.length ? items.map(courseCard).join('') : '<p class="grid-empty">এই বিভাগে এখন কোনো কোর্স নেই।</p>';
    }
    if(filter){
      var cats = [{id:'all', label: limit ? 'জনপ্রিয়' : 'সব কোর্স'}].concat(window.MK_CATEGORIES);
      filter.innerHTML = cats.map(function(c, i){
        var n = c.id === 'all' ? (limit ? '' : list.length) : list.filter(function(x){ return x.category === c.id; }).length;
        if(c.id !== 'all' && !n) return '';
        return '<button type="button" data-cat="' + c.id + '" aria-pressed="' + (i === 0) + '">' + esc(c.label) + (n ? '<span class="n">' + bnNum(n) + '</span>' : '') + '</button>';
      }).join('');
      filter.addEventListener('click', function(e){
        var b = e.target.closest('button'); if(!b) return;
        $$('button', filter).forEach(function(x){ x.setAttribute('aria-pressed', x === b); });
        render(b.getAttribute('data-cat'));
      });
    }
    var start = (location.hash.match(/cat=(\w+)/) || [])[1];
    if(start && filter){ var sb = $('[data-cat="' + start + '"]', filter); if(sb){ sb.click(); return; } }
    render('all');
  }

  function initBooks(){
    var g = $('[data-books]'); if(g && window.MK_BOOKS){
      var lim = parseInt(g.getAttribute('data-limit') || '99', 10);
      g.innerHTML = window.MK_BOOKS.filter(function(b){ return lim < 99 ? b.featured : true; }).slice(0, lim).map(bookCard).join('');
    }
    var bd = $('[data-bundles]'); if(bd && window.MK_BUNDLES) bd.innerHTML = window.MK_BUNDLES.map(bundleCard).join('');
  }

  function initTeachers(){
    $$('[data-teacher]').forEach(function(el){
      var t = window.MK_TEACHERS && window.MK_TEACHERS[el.getAttribute('data-teacher')]; if(!t){ el.remove(); return; }
      el.innerHTML = '<img src="' + esc(t.photo) + '" alt="' + esc(t.name) + '" width="132" height="132" loading="lazy">' +
        '<div><h3>' + esc(t.name) + '</h3><p class="tcard__role">' + esc(t.role) + '</p><p>' + esc(t.bio) + '</p></div>';
    });
  }

  /* ---------- live links from one config ---------- */
  function initLinks(){
    var S = window.MK_SITE; if(!S) return;
    $$('[data-route]').forEach(function(a){ var r = S.routes[a.getAttribute('data-route')]; if(r) a.href = r; });
    $$('[data-wa]').forEach(function(a){ a.href = S.whatsapp; });
    $$('[data-community]').forEach(function(a){ a.href = S.community; });
    $$('[data-mail]').forEach(function(a){ a.href = 'mailto:' + S.email; });
    $$('[data-tel]').forEach(function(a){ a.href = S.tel; });
  }

  /* ---------- theme ---------- */
  function initTheme(){
    var root = document.documentElement;
    $$('[data-theme-toggle]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try{ localStorage.setItem('mk-theme-v2', next); }catch(e){}
        syncTheme();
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
        (c.enrol ? '<a class="btn btn--secondary" href="' + esc(c.enrol.url) + '" target="_blank" rel="noopener">ভর্তির তথ্য</a>' : '') + '</div>' +
      '</article>';
    }
    var rows = T.rows.map(function(r){
      return '<tr><th scope="row">' + esc(r[0]) + '</th><td data-label="' + esc(T.a.name) + '">' + esc(r[1]) + '</td><td data-label="' + esc(T.b.name) + '">' + esc(r[2]) + '</td></tr>';
    }).join('');
    host.innerHTML =
      '<div class="tracks">' + card(T.a, 'track--a') + card(T.b, 'track--b') + '</div>' +
      '<div class="decide"><b>এক প্রশ্নে সিদ্ধান্ত:</b> আপনি কি "এসো আরবি শিখি" বা সমমানের কিতাব (কওমি: হেদায়াতুন নাহু/কাফিয়া, আলিয়া: দাখিল) শেষ করেছেন?' +
        '<ul><li><span>হ্যাঁ</span> <a class="link" href="course.html?c=' + esc(T.a.slug) + '">' + esc(T.a.name) + '</a></li><li><span>না / নিশ্চিত নই</span> <a class="link" href="course.html?c=' + esc(T.b.slug) + '">' + esc(T.b.name) + '</a>, অথবা আগে <a class="link" href="#" data-route="level">ফ্রি লেভেল টেস্ট</a> দিন</li></ul></div>' +
      '<details class="diff-wrap" open><summary>বিস্তারিত পার্থক্য</summary>' +
        '<div class="diff-scroll"><table class="diff"><thead><tr><th scope="col">বিষয়</th><th scope="col">' + esc(T.a.name) + '</th><th scope="col">' + esc(T.b.name) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '</details>';
  }

  /* ---------- course detail template ---------- */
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
    var enrolLabel = (c.enrol && c.enrol.label) || 'ভর্তি হোন';
    var enrolNote = c.enrol && c.enrol.kind === 'cart'
      ? 'বোতামে চাপলে বিদ্যমান চেকআউট পেজে যাবেন; পেমেন্টের নিয়ম সেখানে ও পেমেন্ট পেজে আছে।'
      : 'বোতামে চাপলে হোয়াটসঅ্যাপে কোর্সের নামসহ বার্তা খুলবে; সেখানে ভর্তির নিয়ম জানানো হবে।';
    function sec(title, body){ return body ? '<section class="dsec dgrid"><h2>' + title + '</h2><div>' + body + '</div></section>' : ''; }
    function list(a){ return a && a.length ? '<ul class="checks">' + a.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; }
    var curriculum = c.curriculum && c.curriculum.length ? '<ol class="modules">' + c.curriculum.map(function(m){ return '<li><b>' + esc(m.h) + '</b>' +
      (m.ar ? '<ol class="arlist" lang="ar" dir="rtl">' + m.ar.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '') +
      (m.d ? '<span>' + esc(m.d) + '</span>' : '') +
      (m.chips ? '<ul class="archips" lang="ar" dir="rtl">' + m.chips.map(function(x){ return '<li>قِصَصٌ فِي ' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      '</li>'; }).join('') + '</ol>' : '';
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
              (c.enrol ? '<a class="btn btn--primary btn--block" href="' + esc(c.enrol.url) + '"' + (c.enrol.kind === 'whatsapp' ? ' target="_blank" rel="noopener"' : '') + '>' + esc(enrolLabel) + '</a>' : '') +
              '<p class="buybox__note">' + enrolNote + '</p>' +
            '</div>' +
          '</div>' +
          media +
        '</div>' +
        (info.length ? '<ul class="keyinfo">' + info.map(function(r){ return '<li><span>' + r[0] + '</span><b>' + esc(r[1]) + '</b></li>'; }).join('') + '</ul>' : '') +
        (window.MK_TRACKS && (c.slug === MK_TRACKS.a.slug || c.slug === MK_TRACKS.b.slug) ? trackHint(c.slug) : '') +
        sec('কোর্সে যা থাকছে', list(c.benefits)) +
        sec('কোর্স শেষে যা পারবেন', list(c.outcomes)) +
        sec('কোর্সের কাঠামো', curriculum) +
        sec('কার জন্য', c.audience ? list(c.audience) : (c.prerequisites ? '<p>' + esc(c.prerequisites) + '</p>' : '')) +
        sec('ভর্তি যোগ্যতা ও শর্ত', list(c.requirements)) +
        sec('ফি ও পরিশোধ', list(c.fees)) +
        sec('ঐচ্ছিক অতিরিক্ত শেখা', list(c.extras)) +
        sec('শিক্ষক', teacherHTML) +
        sec('গুরুত্বপূর্ণ তথ্য', list(c.notes)) +
        '<section class="dsec dgrid"><h2>প্রশ্ন আছে?</h2><div><p class="notice">ভর্তির আগে যেকোনো প্রশ্ন হোয়াটসঅ্যাপে করতে পারেন: <a class="link" data-wa href="#">' + esc(window.MK_SITE.whatsappDisplay) + '</a></p></div></section>' +
      '</div>';
  }

  /* ---------- boot ---------- */
  /* Hero slider: fade, autoplay 6s, pauses on hover/focus/touch, off with reduced motion */
  function initScrollFab(){
    var b = document.querySelector('[data-scroll-fab]'); if(!b) return;
    var lastY = window.scrollY, up = false;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function set(isUp){
      up = isUp; b.classList.toggle('is-up', up);
      var t = up ? 'সবার উপরে যান' : 'সবার নিচে যান';
      b.setAttribute('aria-label', t); b.title = t;
    }
    function update(){
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      b.classList.toggle('is-hidden', max < 400);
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

  /* Preview-only: switch between the teal palette and the "Clipio" palette */
  function initPalette(){
    var btns = $$('[data-palette-set]'); if(!btns.length) return;
    function mark(){ var cur = document.documentElement.getAttribute('data-palette') || 'teal';
      btns.forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-palette-set') === cur ? 'true' : 'false'); }); }
    btns.forEach(function(b){ b.addEventListener('click', function(){
      var v = b.getAttribute('data-palette-set');
      if(v === 'teal') document.documentElement.removeAttribute('data-palette'); else document.documentElement.setAttribute('data-palette', v);
      try{ localStorage.setItem('mk-palette-v2', v); }catch(e){}
      mark();
    }); });
    mark();
  }

  document.addEventListener('DOMContentLoaded', function(){
    initSlider(); initPalette(); initScrollFab(); initTracks();
    initDetail(); initCourses(); initBooks(); initTeachers(); initLinks(); initTheme(); initLang(); initDrawer();
    var y = $('[data-year]'); if(y) y.textContent = bnNum(new Date().getFullYear());
    /* screenshot helper: ?eager=1 loads every image immediately */
    if(/[?&]eager=1/.test(location.search)) $$('img[loading="lazy"]').forEach(function(i){ i.loading = 'eager'; });
  });
})();
