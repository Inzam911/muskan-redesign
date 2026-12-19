/* Student reviews: stacked cards. The active review sits in front, the others peek out behind it.
   Shared by the GitHub copy and the live plugin. mkReviews.mount(host) fills host. */
(function(){
  'use strict';
  var ITEMS = [
    {n:'আয়েশা রহমান', s:'বেসিক আরবি কথোপকথন', t:'আমি একদম শূন্য থেকে শুরু করেছিলাম, আরবি বর্ণও ঠিকমতো চিনতাম না। এই কোর্সে ধাপে ধাপে শেখানোয় এখন নিজের পরিচয়, দৈনন্দিন কথা আর ছোট ছোট বাক্য আরবিতে বলতে পারি। শিক্ষকের বোঝানোর ধরনটা খুব সহজ।'},
    {n:'আফতাবুজ্জামান', s:'ডিপ্লোমা ইন এরাবিক', t:'আলহামদুলিল্লাহ, ডিপ্লোমা কোর্সে ভর্তি হয়ে বুঝেছি আরবি শেখা মানে শুধু শব্দ মুখস্থ করা না। নাহু-সরফ থেকে শুরু করে পড়া, লেখা, কথা বলা — সবকিছু ধারাবাহিকভাবে শেখানো হয়। নিয়মিত ক্লাস আর হোমওয়ার্কের কারণে অগ্রগতিটা নিজেই টের পাই।'},
    {n:'সোহেল খান', s:'উন্মুক্ত লাইভ আরবি কথোপকথন · নিউ ইয়র্ক', t:'প্রবাসে থাকি, সময় মেলানো কঠিন। লাইভ ক্লাসে সরাসরি শিক্ষকের সঙ্গে আরবিতে কথা বলার অনুশীলনটাই আমার সবচেয়ে কাজে লেগেছে। আগে বাক্য গুছিয়ে বলতে আটকে যেতাম, এখন অনেকটা স্বাভাবিকভাবে কথা বলতে পারি।'},
    {n:'হেদায়াতুল্লাহ', s:'আরবি সাহিত্য বিভাগ', t:'আগে থেকে কিছু আরবি জানতাম, কিন্তু সাহিত্যের বই পড়তে গেলে আটকে যেতাম। এই বিভাগে মূল আরবি বই ধরে ধরে পড়ানো হয়, শব্দ আর বাক্যের বিশ্লেষণসহ। এখন কঠিন লেখাও ধীরে ধীরে নিজে পড়ে বুঝতে পারছি, আলহামদুলিল্লাহ।'},
    {n:'বিন ইয়ামিন', s:'স্পোকেন এন্ড রিডিং', t:'আমার সমস্যা ছিল পড়তে পারি, কিন্তু মুখে বলতে পারি না। এই কোর্সে পড়ার পাশাপাশি প্রতিদিন কথা বলার অনুশীলন করানো হয়। কয়েক মাসেই ভয়টা কেটে গেছে, এখন ক্লাসে নিজে থেকে আরবিতে প্রশ্ন-উত্তর করতে পারি।'},
    {n:'মোস্তাফিজুর রহমান', s:'রেকর্ডেড কোর্স', t:'চাকরির কারণে নির্দিষ্ট সময়ে ক্লাস করা সম্ভব হয় না, তাই রেকর্ডেড কোর্সটা আমার জন্য সুবিধাজনক হয়েছে। নিজের সময়মতো ভিডিও দেখি, পিডিএফ শিট দিয়ে অনুশীলন করি। বুঝতে সমস্যা হলে জিজ্ঞেস করার সুযোগও আছে।'}
  ];
  var CSS = '' +
  '.mkrv{position:relative;isolation:isolate;margin:0;padding:clamp(20px,3vw,34px) 0 14px;border-radius:var(--r-lg,24px);overflow:hidden;background:radial-gradient(60% 90% at 50% 0%,color-mix(in srgb,var(--c-teal) 16%,transparent),transparent 70%),radial-gradient(45% 60% at 100% 100%,color-mix(in srgb,var(--c-gold) 10%,transparent),transparent 70%)}' +
  '.mkrv__stage{position:relative;display:grid;justify-items:center;padding:14px 0 26px;touch-action:pan-y;user-select:none;cursor:grab}' +
  '.mkrv__card{grid-area:1/1;width:min(380px,80vw);display:flex;flex-direction:column;gap:14px;padding:28px 26px 22px;border-radius:22px;background:linear-gradient(160deg,var(--c-surface),var(--c-soft));border:1px solid var(--c-border);box-shadow:0 18px 40px -22px rgba(0,0,0,.35);text-align:justify;text-justify:inter-word;transition:transform .55s cubic-bezier(.2,.7,.2,1),opacity .55s ease,box-shadow .55s ease,border-color .55s ease;will-change:transform}' +
  '.mkrv__card.is-active{border-color:var(--c-teal);box-shadow:0 30px 60px -24px color-mix(in srgb,var(--c-teal) 55%,transparent)}' +
  '.mkrv__q{position:absolute;right:20px;top:4px;font:700 70px/1 Georgia,serif;color:var(--c-teal);opacity:.16;pointer-events:none}' +
  '.mkrv__t{margin:0;font-size:15px;line-height:1.85;color:var(--c-text);text-align:justify;text-justify:inter-word;hyphens:none}' +
  '.mkrv__who{display:flex;align-items:center;gap:12px;margin-top:auto;padding-top:14px;border-top:1px solid var(--c-border)}' +
  '.mkrv__av{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:17px;color:var(--c-on-teal,#fff);background:linear-gradient(135deg,var(--c-teal),var(--c-teal-ink))}' +
  '.mkrv__who b{display:block;font-size:15.5px;color:var(--c-text)}' +
  '.mkrv__who small{display:block;font-size:12.5px;color:var(--c-muted);line-height:1.5}' +
  '.mkrv__ctl{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:4px;flex-wrap:wrap}' +
  '.mkrv__btn{width:44px;height:44px;border-radius:50%;border:1px solid var(--c-border);background:var(--c-surface);color:var(--c-text);display:grid;place-items:center;cursor:pointer;font-size:20px;line-height:1;transition:border-color .2s,color .2s}' +
  '.mkrv__btn:hover{border-color:var(--c-teal);color:var(--c-teal-ink)}' +
  '.mkrv__btn:focus-visible{outline:2px solid var(--c-focus,var(--c-teal));outline-offset:2px}' +
  '.mkrv__dots{display:flex;gap:8px;align-items:center}' +
  '.mkrv__dot{width:8px;height:8px;border-radius:99px;border:0;padding:0;background:var(--c-border);cursor:pointer;transition:width .35s ease,background .35s ease}' +
  '.mkrv__dot.is-on{width:28px;background:linear-gradient(90deg,var(--c-teal),var(--c-gold))}' +
  '@media (max-width:640px){.mkrv__card{padding:24px 20px 18px}.mkrv__t{font-size:14.5px}}' +
  '@media (prefers-reduced-motion:reduce){.mkrv__card{transition:none}}';

  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function css(){ if (!document.getElementById('mk-rv-css')) { var st = document.createElement('style'); st.id = 'mk-rv-css'; st.textContent = CSS; document.head.appendChild(st); } }

  function mount(host){
    if (!host || host.querySelector('.mkrv')) return;
    css();
    var cards = ITEMS.map(function(r){
      return '<article class="mkrv__card"><span class="mkrv__q" aria-hidden="true">\u201D</span>' +
        '<p class="mkrv__t">' + esc(r.t) + '</p>' +
        '<div class="mkrv__who"><span class="mkrv__av" aria-hidden="true">' + esc(r.n.charAt(0)) + '</span>' +
        '<div><b>' + esc(r.n) + '</b><small>' + esc(r.s) + '</small></div></div></article>';
    }).join('');
    var dots = ITEMS.map(function(r, i){ return '<button class="mkrv__dot" type="button" data-i="' + i + '" aria-label="মতামত ' + (i + 1) + '"></button>'; }).join('');
    host.innerHTML = '<div class="mkrv" role="region" aria-roledescription="carousel" aria-label="শিক্ষার্থীদের মতামত">' +
      '<div class="mkrv__stage" tabindex="0">' + cards + '</div>' +
      '<div class="mkrv__ctl"><button class="mkrv__btn" type="button" data-dir="-1" aria-label="আগের মতামত">&#8249;</button>' +
      '<div class="mkrv__dots">' + dots + '</div>' +
      '<button class="mkrv__btn" type="button" data-dir="1" aria-label="পরের মতামত">&#8250;</button></div></div>';
    var root = host.querySelector('.mkrv'), stage = root.querySelector('.mkrv__stage');
    var list = [].slice.call(root.querySelectorAll('.mkrv__card')), dotEls = [].slice.call(root.querySelectorAll('.mkrv__dot'));
    var n = list.length, active = 0;

    function place(){
      list.forEach(function(c, i){
        var d = i - active;
        /* wrap around so every review can be reached from any side */
        if (d > n / 2) d -= n; if (d < -n / 2) d += n;
        var ad = Math.abs(d), hidden = ad > 2;
        c.style.transform = 'translateX(' + (d * 62) + '%) scale(' + (1 - 0.12 * ad) + ')';
        c.style.opacity = hidden ? '0' : String(1 - 0.32 * ad);
        c.style.zIndex = String(20 - ad);
        c.style.pointerEvents = d === 0 ? 'auto' : 'auto';
        c.style.visibility = hidden ? 'hidden' : 'visible';
        c.classList.toggle('is-active', d === 0);
        c.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
      });
      dotEls.forEach(function(dot, i){ dot.classList.toggle('is-on', i === active); });
    }
    function go(k){ active = ((k % n) + n) % n; place(); }

    root.querySelectorAll('.mkrv__btn').forEach(function(b){
      b.addEventListener('click', function(){ go(active + (+b.getAttribute('data-dir'))); });
    });
    dotEls.forEach(function(dot){ dot.addEventListener('click', function(){ go(+dot.getAttribute('data-i')); }); });
    list.forEach(function(c, i){ c.addEventListener('click', function(){ if (i !== active) go(i); }); });

    /* swipe with mouse or finger */
    var sx = null;
    stage.addEventListener('pointerdown', function(e){ sx = e.clientX; });
    stage.addEventListener('pointerup', function(e){
      if (sx === null) return; var dx = e.clientX - sx; sx = null;
      if (dx < -40) go(active + 1); else if (dx > 40) go(active - 1);
    });
    stage.addEventListener('pointerleave', function(){ sx = null; });
    stage.addEventListener('keydown', function(e){
      if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
    });
    place();
  }
  window.mkReviews = { mount: mount, items: ITEMS, css: CSS };
})();
