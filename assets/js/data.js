/* =========================================================
   PREVIEW DATA SNAPSHOT — read-only copy taken 2026-12-17 from
   muskanarabic.com (public pages, course pages, WooCommerce Store API).

   This file exists ONLY so the static GitHub preview can render.
   In WordPress these records come from:
     courses -> mk_course CPT (+ linked WooCommerce product where one exists)
     books   -> WooCommerce products (category ই-বুক / বান্ডেল)
   Never edit prices here as a source of truth. See docs/02-audit-report.md
   for every value whose sources disagree.
   ========================================================= */
(function(){
  var LIVE = 'https://muskanarabic.com';
  var WA_NUM = '8801841032597';
  function wa(text){ return 'https://wa.me/' + WA_NUM + (text ? '?text=' + encodeURIComponent(text) : ''); }
  /* Same message format the live course pages use */
  function waEnrol(title){ return wa('আসসালামু আলাইকুম, আমি "' + title + '"-এ ভর্তি হতে চাই।'); }
  function img(f){ return LIVE + '/' + f; }

  window.MK_SITE = {
    live: LIVE,
    whatsapp: wa(),
    whatsappDisplay: '+880 1841-032597',
    tel: 'tel:+8801841032597',
    email: 'muskanarabicacademy@gmail.com',
    community: 'https://chat.whatsapp.com/D0OCv26yyzqDbWx1Qd7M64',
    newsletter: wa('আপডেট'),
    routes: {          /* content pages now have new-design preview pages; live URLs stay unchanged on the live site */
      courses: 'courses.html', books: 'books.html', free: 'free.html',
      faq: 'faq.html', teacher: 'teacher.html', reviews: 'reviews.html',
      about: 'about.html', contact: '#contact', newsletter: 'about.html#newsletter',
      gallery: 'about.html#how', scholarship: 'support.html#scholarship', gift: 'support.html#gift', donate: 'support.html#donate', policy: 'policy.html',
      personal: 'course.html?c=personal-one-to-one', why: 'about.html', features: 'about.html',
      /* commerce and payment stay on the live site (real cart, checkout, account, payment numbers) */
      payment: 'payment.html', cart: 'book-checkout.html', account: 'account.html', /* demo; live: LIVE + '/my-account/' */
      checkout: LIVE + '/checkout/',
      /* /level returns 404 on live (2026-12-17). The working level test is on staging.
         Owner decision needed — see audit report D-01. */
      level: 'https://staging.muskanarabic.com/level/'
    }
  };

  /* ---------------------------------------------------------
     ONE-YEAR TRACKS — "which course is for me?" comparison.
     Source: academy syllabus booklet (owner, 2026-12-17).
     --------------------------------------------------------- */
  window.MK_TRACKS = {
    a: {slug:'arabic-literature', name:'আরবি সাহিত্য বিভাগ', tag:'আরবি জানা থাকলে', ar:'الأَدَب',
        lead:'যাঁরা আরবির প্রাথমিক জ্ঞান রাখেন এবং উচ্চতর আরবি, সাহিত্যসমৃদ্ধ ভাষা, সাবলীল কথোপকথন ও শুদ্ধ ভাষাচর্চা চান।',
        days:'রবি, মঙ্গল ও বৃহস্পতি'},
    b: {slug:'diploma-arabic', image:{src:LIVE + '/wp-content/plugins/muskan-shop-ui/assets/mk-diploma-arabic-poster.jpg', w:1200, h:675}, name:'ডিপ্লোমা ইন এরাবিক', tag:'শূন্য থেকে শুরু', ar:'دِبْلُوم',
        lead:'যাঁরা একেবারে শূন্য থেকে শুরু করবেন, অথবা আগে পড়েছেন কিন্তু ভিত্তি এখনো মজবুত নয়।',
        days:'শনি, সোম ও বুধ'},
    rows: [
      ['কার জন্য', 'আরবির প্রাথমিক জ্ঞান আছে; এখন উন্নত পর্যায়ে যেতে চান', 'জেনারেল শিক্ষিত, মাদ্রাসায় পড়েননি, হাফেজ, বা আগের ভিত্তি দুর্বল'],
      ['ভর্তি যোগ্যতা', '"এসো আরবি শিখি" বা সমমানের কিতাব শেষ; কওমি হলে অন্তত হেদায়াতুন নাহু বা কাফিয়া; আলিয়া হলে ন্যূনতম দাখিল; নিজে শিখলে ইন্টারভিউ', 'আগে আরবি জানা লাগবে না'],
      ['মূল লক্ষ্য', 'বলা, লেখা, পড়া ও অনুধাবনের দক্ষতা উচ্চতর মানে নেওয়া; সাহিত্যের ভাষা আয়ত্ত করা', 'আরবির মৌলিক ভিত্তি: পড়া, বোঝা, লেখা, সরফ ও কথা বলার প্রাথমিক সক্ষমতা'],
      ['যা পড়ানো হবে', 'আরবি গল্প, সিরাত, আত্মজীবনী ও ক্লাসিক সাহিত্য: আল-কিরাআতুর রাশিদা, কামিল কিলানি, নাজিব মাহফুজ, কালীলা ওয়া দিমনা প্রভৃতি', '"এসো আরবি শিখি" ১–৩ খণ্ড, আত-তামরীনুল কিতাবী, কাসাসুন নাবিয়্যীন, প্রায়োগিক সরফ, হাতের লেখা'],
      ['কাঠামো', 'দুই ভাগ, প্রতি ভাগ ৬ মাস; ক্লাসের পাঠের সঙ্গে উস্তাদের তত্ত্বাবধানে ব্যক্তিগত পাঠ', '৩টি লেভেল (প্রায় ২, ৪ ও ৫–৬ মাস); চাইলে নির্দিষ্ট লেভেল পর্যন্ত শেষ করা যায়'],
      ['অনুশীলন', 'নিয়মিত টাস্ক, টিম, প্র্যাকটিস পার্টনার ও এআই কথোপকথন টুল', 'নিয়মিত হোমওয়ার্ক; লেভেল ২ থেকে অনর্গল আরবি বলার প্র্যাকটিস'],
      ['ক্লাসের দিন', 'রবি, মঙ্গল ও বৃহস্পতিবার', 'শনি, সোম ও বুধবার'],
      ['সময়', 'এশার পর দেড় ঘণ্টা (বর্তমানে রাত ৮:৩০ থেকে)', 'এশার পর দেড় ঘণ্টা (বর্তমানে রাত ৮:৩০ থেকে)'],
      ['ফি', 'ভর্তি ৳১,০০০ (প্রথম ২০ জন) · মাসিক ৳১,০০০ · অথবা পুরো বছরের ফি একসঙ্গে ৳৯,০০০', 'ভর্তি ৳১,০০০ (প্রথম ২০ জন) · মাসিক ৳১,০০০ · অথবা পুরো বছরের ফি একসঙ্গে ৳৯,০০০'],
      ['শেষে যা পাবেন', 'সার্টিফিকেট + বিনামূল্যে স্কিল ট্রেনিং; ঐচ্ছিক উপস্থাপনা, AI ও কর্মমুখী পাঠ', 'সার্টিফিকেট; উচ্চতর আরবির (যেমন সাহিত্য বিভাগ) জন্য প্রস্তুতি']
    ]
  };

  /* ---------------------------------------------------------
     COURSES — schema: schema/course.schema.json
     price.mode: fixed | monthly | admission_monthly | free | custom
     Optional fields are simply omitted when the source has no value.
     --------------------------------------------------------- */
  window.MK_COURSES = [
    {
      slug:'basic-conversation', status:'published', featured:true, order:1,
      title:'বেসিক আরবি কথোপকথন', category:'short', delivery:'live',
      short:'যাঁরা আরবি কিছুই জানেন না, তাঁদের জন্য শূন্য থেকে দৈনন্দিন কথোপকথন পর্যন্ত একটি সাজানো লাইভ কোর্স।',
      image:{src:img('mk-basic-conversation-poster.webp'), w:1200, h:675},
      classes:'৩০টি লাইভ ক্লাস', duration:'২ মাস', platform:'অনলাইন লাইভ ক্লাস',
      price:{mode:'fixed', amount:3000},
      enrol:{url:waEnrol('বেসিক আরবি কথোপকথন'), kind:'whatsapp'},
      liveUrl: LIVE + '/course-basic-conversation.html',
      curriculum:[
        {h:'ধাপ ১ · ক্লাস ১–৫', d:'আরবি পরিচিতি: শুভেচ্ছা, নিজের পরিচয়, সহজ প্রশ্ন-উত্তর, সংখ্যা।'},
        {h:'ধাপ ২ · ক্লাস ৬–১১', d:'ভ্রমণের শুরু: বিমানবন্দর, হোটেল, ট্যাক্সি, দিক-নির্দেশনা, সময় ও দিন।'},
        {h:'ধাপ ৩ · ক্লাস ১২–১৮', d:'দৈনন্দিন জীবন: খাবার, বাজার ও কেনাকাটা, সৌজন্য, স্বাস্থ্য, জরুরি সাহায্য, আরবি লেখার ধারণা।'},
        {h:'ধাপ ৪ · ক্লাস ১৯–৩০', d:'কথোপকথন ও আত্মবিশ্বাস: ফোন, কাজ ও পরিবার, অনুরোধ ও অনুমতি, অতীত-ভবিষ্যৎ, পূর্ণাঙ্গ সংলাপ ও চূড়ান্ত পুনরালোচনা।'}
      ],
      notes:['প্রতি ক্লাসে আরবি শব্দ, তার উচ্চারণ ও বাংলা অর্থ শেখানো হয়।','ক্লাসের শেষে শেখা বিষয় যাচাই করার সুযোগ থাকে।','কোনো ক্লাস মিস হলে সেটি আবার অনুশীলন করা যায়।','আসন সীমিত। কোনো রিফান্ড নেই।'],
      prerequisites:'আগে কোনো আরবি জানা লাগে না।'
    },
    {
      slug:'open-conversation', status:'published', featured:true, order:2,
      title:'উন্মুক্ত লাইভ আরবি কথোপকথন কোর্স', category:'short', delivery:'live',
      short:'১৬টি লাইভ ক্লাসে আরবি কথোপকথনের একটি উন্মুক্ত কোর্স। লাইভ ক্লাসের সাথে রেকর্ডিং থাকে।',
      image:{src:img('ukto-course-poster.jpg'), w:1600, h:900},
      classes:'১৬টি লাইভ ক্লাস', schedule:'মাগরিবের পর থেকে এশা (আনুমানিক বাংলাদেশ সময় ৫:৪৫–৭:০০)', platform:'জুম অ্যাপে লাইভ, সাথে রেকর্ডিং',
      price:{mode:'fixed', amount:1500, regular:3000},
      enrol:{url:LIVE + '/checkout/?add-to-cart=2651', kind:'cart', wcId:2651},
      liveUrl: LIVE + '/course-open-conversation.html',
      benefits:['প্রয়োজনীয় PDF শিট','প্রতিটি ক্লাসের রেকর্ডিং','সার্বক্ষণিক লাইভ সাপোর্ট','নিয়মিত মূল্যায়ন','প্রশ্নোত্তর সেশন','উচ্চারণ সংশোধন','নারী শিক্ষার্থীদের জন্য পর্দাসহ আলাদা সাপোর্ট','কোর্স শেষে সার্টিফিকেট'],
      prerequisites:'যে কেউ এই কোর্সে ভর্তি হতে পারবেন।'
    },
    {
      slug:'one-to-one-group', status:'published', featured:true, order:3,
      title:'ওয়ান-টু-ওয়ান লাইভ আরবি কথোপকথন কোর্স (প্রাইভেট গ্রুপ)', category:'short', delivery:'live',
      short:'একজন দক্ষ উস্তাযের তত্ত্বাবধানে নিয়মিত Speaking ও Listening অনুশীলনের একটি নিবিড় লাইভ কোর্স।',
      image:{src:img('mk-one-to-one-group-cover.webp'), w:1200, h:675},
      classes:'২০টি লাইভ ক্লাস', duration:'১ মাস', batch:'প্রতি ব্যাচে ১০ জন',
      schedule:'সকাল ৬:১৫–৭:৩০ · সন্ধ্যা ৬:৪৫–৮:০০ · রাত ৯:১৫–১০:৩০ (যেকোনো একটি ব্যাচ)',
      price:{mode:'fixed', amount:3000},
      enrol:{url:waEnrol('ওয়ান-টু-ওয়ান লাইভ আরবি কথোপকথন কোর্স (প্রাইভেট গ্রুপ)'), kind:'whatsapp'},
      liveUrl: LIVE + '/course-one-to-one-group.html',
      instructor:'enamul',
      prerequisites:'যাঁরা আরবি শিখেছেন বা কিছুটা জানেন, কিন্তু কথা বলতে জড়তা আছে। একেবারে শূন্য থেকে শুরু করা শিক্ষার্থীদের জন্য নয়।',
      notes:['প্রতি ক্লাসে শিক্ষার্থীরা পর্যায়ক্রমে উস্তাযের সঙ্গে আরবিতে কথা বলেন, বাকিরা মনোযোগ দিয়ে শোনেন।','Speaking অনুশীলন বাধ্যতামূলক।','একেবারে নতুন কেউ এক মাসে আরবির সবকিছু শিখে সাবলীল হয়ে যাবেন, এমন দাবি করা হয় না।']
    },
    {
      slug:'spoken-reading', status:'published', featured:true, order:4,
      title:'এরাবিক স্পোকেন এন্ড রিডিং কোর্স', category:'short', delivery:'hybrid',
      short:'কথা বলা, পড়া আর শোনা, তিনটি দক্ষতা একসাথে।',
      image:{src:img('mk-spoken-reading-cover.webp'), w:800, h:450},
      classes:'৫০টি ক্লাস (২০টি লাইভ + ৩০টি রেকর্ডেড)', duration:'২ মাস',
      liveParts:'২০টি লাইভ ক্লাসে প্র্যাকটিক্যাল আরবি কথোপকথন', recordedParts:'৩০টি রেকর্ডেড ক্লাসে আরবি রিডিং দক্ষতা বৃদ্ধি',
      /* Card on live homepage: ৳৩,০০০. Course panel: ৳৩,০০০ for first 10 (regular ৳৬,০০০).
         WooCommerce product 2580: regular ৳৩,০০০. Old price NOT shown until owner confirms. */
      price:{mode:'fixed', amount:3000},
      enrol:{url:LIVE + '/checkout/?add-to-cart=2580', kind:'cart', wcId:2580},
      liveUrl: LIVE + '/course-spoken-reading.html',
      benefits:['প্রতিটি ক্লাসে শুদ্ধ আরবি, আঞ্চলিক আরবি, আঞ্চলিক আরবির বাংলা উচ্চারণ, বাংলা অর্থ ও শব্দভাণ্ডার।','লাইভ ক্লাসে প্র্যাকটিক্যাল আরবি কথোপকথন।','রেকর্ডেড ক্লাসে আরবি রিডিং দক্ষতা বৃদ্ধি।'],
      prerequisites:'বেসিক আরবি জানা থাকা আবশ্যক।'
    },
    {
      slug:'personal-one-to-one', status:'published', featured:true, order:5,
      title:'পার্সোনাল ওয়ান-টু-ওয়ান লাইভ কোর্স', category:'personal', delivery:'personal',
      short:'আপনার সময়, আপনার পছন্দের বিষয়, একান্ত আপনার শিক্ষক।',
      image:{src:img('mk-personal-one-to-one-poster.webp'), w:1200, h:675},
      schedule:'সপ্তাহে ৩ দিন, প্রতিদিন ১ থেকে সোয়া ১ ঘণ্টা · সময় আলোচনা সাপেক্ষে',
      platform:'অনলাইনে বিশ্বের যেকোনো প্রান্ত থেকে, অথবা ঢাকার নির্দিষ্ট এলাকায় অফলাইনে',
      price:{mode:'monthly', amount:12500, usd:100},
      enrol:{url:LIVE + '/checkout/?add-to-cart=2585', kind:'cart', wcId:2585},
      liveUrl: LIVE + '/course-personal-one-to-one.html',
      benefits:['কুরআন শিক্ষা, তিলাওয়াত শুদ্ধ করা','০ থেকে আরবি ভাষা শিক্ষা, আরবি কথোপকথন','তাফসির, হাদিস, আকীদা, নামাজ শিক্ষা','আপনার পছন্দের যেকোনো বিষয়'],
      notes:['অফলাইনে যে এলাকায় টিউটর আছেন: উত্তরা, বসুন্ধরা, নিকেতন, বারিধারা, বনানী, গুলশান, ধানমন্ডি, মতিঝিল।','এটি একান্তই ব্যক্তিগত কোর্স। পরিকল্পনা, বিষয় ও সময় শুধু আপনার জন্য সাজানো হবে।']
    },
    {
      slug:'diploma-arabic', status:'published', featured:true, order:6,
      title:'ডিপ্লোমা ইন এরাবিক', category:'long', delivery:'live',
      short:'শূন্য থেকে আরবি শেখার এক বছর মেয়াদী লেভেলভিত্তিক কোর্স। নিয়মিত ক্লাস, অনুশীলন ও হোমওয়ার্কে আরবির শক্ত ভিত্তি।',
      duration:'প্রায় ১ বছর (৩টি লেভেল)', classLength:'প্রতি ক্লাস দেড় ঘণ্টা',
      schedule:'শনি, সোম ও বুধবার · এশার পর (বর্তমানে রাত ৮:৩০ থেকে, বাংলাদেশ সময়; ঋতুভেদে সময় বদলায়)', platform:'Zoom-এ লাইভ ক্লাস, প্রতিটি ক্লাসের রেকর্ডিং',
      price:{mode:'admission_monthly', admission:1000, monthly:1000, admissionNote:'প্রথম ২০ জনের জন্য', yearly:9000},
      enrol:{url:waEnrol('ডিপ্লোমা ইন এরাবিক'), kind:'whatsapp'},
      liveUrl: LIVE + '/course-diploma-arabic.html',
      fallbackAr:'دِبْلُوم',
      outcomes:['আরবি পড়তে ও বুঝতে পারবেন','শব্দের গঠন ও সরফের প্রাথমিক জ্ঞান','আরবি লিখতে পারবেন','সহজ আরবি কিতাব পড়ার ভিত্তি','আরবিতে কথা বলার সক্ষমতা','কুরআন-হাদিস ও আরবি দ্বীনি কিতাব বোঝার ভিত্তি, উচ্চতর আরবি ও দ্বীনি শিক্ষার প্রস্তুতি'],
      curriculum:[
        {h:'লেভেল ১', d:'এসো আরবি শিখি, ১ম খণ্ড · প্রায় ২ মাস'},
        {h:'লেভেল ২', d:'এসো আরবি শিখি, ২য় খণ্ড · প্রায় ৪ মাস'},
        {h:'লেভেল ৩', d:'এসো আরবি শিখি, ৩য় খণ্ড · প্রায় ৫–৬ মাস'},
        {h:'অন্যান্য কিতাব ও বিষয়', d:'আত-তামরীনুল কিতাবী · কাসাসুন নাবিয়্যীন (১ম খণ্ড) · প্রায়োগিক সরফ শিক্ষা · অনর্গল আরবি বলার প্র্যাকটিস (লেভেল ২ থেকে) · আরবি হাতের লেখা'}
      ],
      audience:['জেনারেল শিক্ষায় শিক্ষিত, ছোটবেলায় মাদ্রাসায় পড়ার সুযোগ পাননি','আগে আরবি শেখেননি বা একেবারেই জানেন না','আগে পড়েছেন কিন্তু ভিত্তি মজবুত নয়, আবার শূন্য থেকে শুরু করতে চান','কুরআন-হাদিসের ভাষা বুঝতে ও আরবি কিতাব পড়ার যোগ্যতা অর্জন করতে চান','হাফেজ, যাঁরা শুধু হিফজ করেছেন'],
      requirements:['আগে আরবি জানা বাধ্যতামূলক নয়','নিয়মিত ক্লাস, পড়াশোনা ও অনুশীলনের মানসিকতা','হোমওয়ার্ক সম্পন্ন করা','নির্ধারিত ফি পরিশোধ করে ভর্তি নিশ্চিত করা'],
      feeTable:[['ভর্তি ফি','৳১,০০০','প্রথম ২০ জনের জন্য; এরপর ৳২,০০০'],['মাসিক বেতন','৳১,০০০','১২ মাসে মোট ৳১২,০০০'],['পুরো বছরের ফি একসঙ্গে','৳৯,০০০','চাইলে পুরো বছরের ফি একবারে দিতে পারেন। মাত্র ৳৯,০০০ দিলেই ভর্তি ফিসহ সারা বছরের সব ফি পরিশোধ হয়ে যাবে; আলাদা করে মাসিক বেতন দিতে হবে না।']], feeNote:'কোনো অর্থ ফেরতযোগ্য নয়। ভর্তির আগে সময়সূচি, ফি, সিলেবাস ও নীতিমালা জেনে নিন।',
      weekDays:['শনি','সোম','বুধ'], weekTime:'এশার পর · দেড় ঘণ্টা (বর্তমানে রাত ৮:৩০ থেকে, বাংলাদেশ সময়)',
      fees:['ভর্তি ফি ৳১,০০০ (প্রথম ২০ জন শিক্ষার্থীর জন্য; এরপর ৳২,০০০)','মাসিক বেতন ৳১,০০০ · ১২ মাসে মোট ৳১২,০০০','পুরো বছরের ফি একসঙ্গে দিতে চাইলে: মাত্র ৳৯,০০০ টাকায় ভর্তি ফিসহ সারা বছরের সব ফি পরিশোধ হয়ে যাবে','কোনো অর্থ ফেরতযোগ্য নয়। ভর্তির আগে সময়সূচি, ফি, সিলেবাস ও নীতিমালা জেনে নিন।'],
      notes:['কোর্সটি লেভেলভিত্তিক। পুরো এক বছর সময় দিতে না পারলে প্রয়োজন অনুযায়ী এক বা একাধিক লেভেল শেষ করে কোর্স শেষ করা যায়।','নির্ধারিত সময়ে উপস্থিত থাকতে না পারলে রেকর্ডিং দেখে ক্লাস সম্পন্ন করা যাবে।','এই কোর্স কুরআন-হাদিসের পূর্ণাঙ্গ ব্যাখ্যা বা উচ্চতর দ্বীনি শিক্ষার বিকল্প নয়; এটি সেই পথের ভিত্তি।','কোর্স শেষে সার্টিফিকেট দেওয়া হবে।','শিক্ষার্থীদের প্রয়োজনে সময়সূচিতে সামান্য পরিবর্তন হতে পারে।']
    },
    {
      slug:'arabic-literature', status:'published', featured:true, order:7,
      title:'আরবি সাহিত্য বিভাগ', category:'long', delivery:'live', typeLabel:'লাইভ কোর্স · আদব বিভাগ',
      short:'যাঁরা আগে থেকেই আরবির প্রাথমিক জ্ঞান রাখেন, তাঁদের জন্য উচ্চতর আরবি ও আরবি সাহিত্যের এক বছর মেয়াদী কোর্স: সাহিত্যসমৃদ্ধ ভাষা, সাবলীল কথোপকথন ও শুদ্ধ ভাষাচর্চা।',
      duration:'১ বছর (দুই ভাগ, প্রতি ভাগ ৬ মাস)', classLength:'প্রতি ক্লাস দেড় ঘণ্টা',
      schedule:'রবি, মঙ্গল ও বৃহস্পতিবার · এশার পর (বর্তমানে রাত ৮:৩০ থেকে, বাংলাদেশ সময়; ঋতুভেদে সময় বদলায়)', platform:'অনলাইন লাইভ ক্লাস, ছুটির দিনে রেকর্ডিং দেখে পাঠ আদায়ের সুযোগ',
      price:{mode:'admission_monthly', admission:2000, monthly:1000, yearly:9000},
      enrol:{url:waEnrol('আরবি সাহিত্য বিভাগ'), kind:'whatsapp'},
      liveUrl: LIVE + '/course-arabic-literature.html',
      fallbackAr:'الأَدَب',
      benefits:['প্রতিটি শিক্ষার্থীর জন্য নিয়মিত ও নির্দিষ্ট টাস্ক','অনুশীলনের জন্য শিক্ষার্থীদের নিয়ে টিম, ইতিবাচক প্রতিযোগিতার পরিবেশ','নিয়মিত আরবি কথোপকথনের জন্য প্র্যাকটিস পার্টনার','যেকোনো সময় আরবি কথোপকথন অনুশীলনের জন্য এআই-ভিত্তিক টুল','উস্তাদের তত্ত্বাবধানে ব্যক্তিগত পাঠ ও দুর্বলতা চিহ্নিত করে দূর করা'],
      outcomes:['আরবি বলা, লেখা, পড়া ও অনুধাবনের দক্ষতা উচ্চতর মানে উন্নীত করা','সাহিত্যসমৃদ্ধ ভাষা, সাবলীল কথোপকথন ও শুদ্ধ ভাষাচর্চা','আরবি গল্প, সিরাত, আত্মজীবনী ও ক্লাসিক সাহিত্য সরাসরি আরবিতে পড়া','নিজের ভাষাগত দুর্বলতা চিহ্নিত করে ধাপে ধাপে দূর করা'],
      syllabus:[
        {term:'প্রথম ভাগ', months:'১ম – ৬ষ্ঠ মাস',
         books:['قِصَصُ النَّبِيِّينَ لِلْأَطْفَالِ','الْقِرَاءَةُ الرَّاشِدَةُ – الْجُزْءُ الْأَوَّلُ وَالثَّانِي','٣٦٥ يَوْمًا مَعَ السِّيرَةِ النَّبَوِيَّةِ','صَفَحَاتُ الْيَوْمِيَّاتِ – لِلْأُسْتَاذِ إِنْجَامِ الْحَقِّ','الْقِصَصُ الْأَدَبِيَّةُ – مُحَمَّد عَطِيَّة الْأَبْرَاشِي','مِنْ أَخْبَارِ الْعَالَمِ – لِلْأُسْتَاذِ إِنْجَامِ الْحَقِّ'],
         extra:'সঙ্গে: আরবি আলাপন, ১ম ও ২য় খণ্ড',
         privateNote:'মূল্যবোধভিত্তিক ১৮টি গল্পের সিরিজ «قِصَصٌ فِي»', privateChips:['التَّوَاضُعِ','التَّعَاوُنِ','الْأَمَانَةِ','الْإِخْلَاصِ','الْإِيثَارِ','الْبِرِّ','التَّوَكُّلِ','الْحُبِّ','الْحَيَاءِ','الشَّجَاعَةِ','الشُّكْرِ','الشُّورَى','الصَّبْرِ','الصِّدْقِ','الطَّاعَةِ','الْعَدْلِ','الْعَفْوِ','الْكَرَمِ']},
        {term:'দ্বিতীয় ভাগ', months:'৭ম – ১২তম মাস',
         books:['الْقِصَصُ الْعَرَبِيَّةُ – الْجُزْءُ الْأَوَّلُ – كَامِل كِيلَانِي','صُوَرٌ مِنْ حَيَاةِ الصَّحَابَةِ – الْجُزْءُ الْأَوَّلُ','حَيَاتِي – لِأَحْمَدَ أَمِين','تَحْتَ الْمِظَلَّةِ – نَجِيب مَحْفُوظ','كَلِيلَةُ وَدِمْنَةُ','مَاذَا خَسِرَ الْعَالَمُ بِانْحِطَاطِ الْمُسْلِمِينَ – الْمُنْتَخَبَةُ'],
         privateNote:'কোর্স চলাকালে কোর্স পরিচালক নির্ধারণ করে দেবেন; শিক্ষার্থীদের প্রয়োজন অনুযায়ী রদবদল হতে পারে।'}
      ],
      weekDays:['রবি','মঙ্গল','বৃহস্পতি'], weekTime:'এশার পর · দেড় ঘণ্টা (বর্তমানে রাত ৮:৩০ থেকে, বাংলাদেশ সময়)',
      reqTable:[['"এসো আরবি শিখি" বা সমমানের কিতাব','শেষ করা থাকলে সরাসরি ভর্তি'],['কওমি মাদরাসার শিক্ষার্থী','অন্তত হেদায়াতুন নাহু বা কাফিয়া শেষ'],['আলিয়া মাদরাসার শিক্ষার্থী','ন্যূনতম দাখিল পাস'],['নিজ উদ্যোগে আরবি শিখেছেন','ইন্টারভিউতে উত্তীর্ণ হলে']],
      audience:['যাঁরা আগে থেকেই আরবির প্রাথমিক জ্ঞান রাখেন এবং দক্ষতা আরও উন্নত করতে চান','উন্নত পর্যায়ের আরবি, সাহিত্যসমৃদ্ধ ভাষা, সাবলীল কথোপকথন ও শুদ্ধ ভাষাচর্চায় আগ্রহী','নারী-পুরুষ নির্বিশেষে, পৃথিবীর যেকোনো দেশ থেকে'],
      requirements:['"এসো আরবি শিখি" বা সমমানের কোনো আরবি কিতাব শেষ করা','কওমি শিক্ষার্থী হলে অন্তত হেদায়াতুন নাহু বা কাফিয়া শেষ করা','আলিয়া মাদরাসা থেকে ন্যূনতম দাখিল পাস','নিজ উদ্যোগে আরবি শিখে থাকলে ইন্টারভিউতে উত্তীর্ণ হয়ে ভর্তি হওয়া যাবে'],
      feeTable:[['ভর্তি ফি','৳২,০০০','এককালীন'],['মাসিক বেতন','৳১,০০০','১২ মাসে মোট ৳১২,০০০'],['পুরো বছরের ফি একসঙ্গে','৳৯,০০০','চাইলে পুরো বছরের ফি একবারে দিতে পারেন। মাত্র ৳৯,০০০ দিলেই ভর্তি ফিসহ সারা বছরের সব ফি পরিশোধ হয়ে যাবে; আলাদা করে মাসিক বেতন দিতে হবে না।']], feeNote:'কোনো অর্থ ফেরতযোগ্য নয়। ভর্তির আগে সময়সূচি, ফি, সিলেবাস ও নীতিমালা জেনে নিন।',
      fees:['ভর্তি ফি ৳২,০০০ (এককালীন)','মাসিক বেতন ৳১,০০০ · ১২ মাসে মোট ৳১২,০০০','পুরো বছরের ফি একসঙ্গে দিতে চাইলে: মাত্র ৳৯,০০০ টাকায় ভর্তি ফিসহ সারা বছরের সব ফি পরিশোধ হয়ে যাবে','কোনো অর্থ ফেরতযোগ্য নয়। ভর্তির আগে সময়সূচি, ফি, সিলেবাস ও নীতিমালা জেনে নিন।'],
      extras:['ক্যামেরার সামনে ভয়ভীতি ছাড়া কথা বলার কৌশল','প্রেজেন্টেশন দক্ষতা: সাধারণ বিষয়কে অসাধারণভাবে উপস্থাপন','বক্তৃতা ও উপস্থাপনার কলাকৌশল','AI প্রযুক্তির ধারণা ও ব্যবহারিক প্রয়োগ','কর্মমুখী শিক্ষা: গ্রাফিক ডিজাইন, ভিডিও এডিটিং বা ওয়েব ডেভেলপমেন্টের প্রাথমিক পাঠ'],
      notes:['কোর্সটি কওমি মাদরাসার শিক্ষাবর্ষের সঙ্গে মিল রেখে চলে; পরীক্ষা ও ছুটি একই সময়ে হয়।','লাইভ ক্লাসের বাইরে প্রতিদিন নিজের সময়ে দৈনিক পাঠ আদায় করতে হবে।','পুরো কোর্স শেষ করে চূড়ান্ত পরীক্ষায় উত্তীর্ণ হলে সার্টিফিকেট, সঙ্গে বিনামূল্যে একটি স্কিল ট্রেনিং (যেমন গ্রাফিক ডিজাইন বা ভিডিও এডিটিংয়ের বেসিক)।','সর্বাবস্থায় আদব ও শালীনতা বজায় রাখা প্রধান শর্ত। কোনো উস্তাদের সঙ্গে বেয়াদবি বা অনৈতিক কাজে জড়ালে একাডেমি ভর্তি বাতিল করতে পারে।','সিলেবাস চূড়ান্ত নয়; প্রয়োজনে পরিবর্তন ও পরিমার্জন হতে পারে।']
    },
    {
      slug:'reading-club', image:{src:LIVE + '/wp-content/plugins/muskan-shop-ui/assets/mk-reading-club-poster.jpg', w:1200, h:675}, status:'published', featured:false, order:8,
      title:'এরাবিক রিডিং ক্লাব', category:'long', delivery:'recorded', typeLabel:'সাপ্তাহিক ক্লাব',
      short:'প্রতি সপ্তাহে একটি নির্বাচিত আরবি গল্পের বই, নিজের সুবিধামতো সময়ে পড়ার একটি সুশৃঙ্খল ক্লাব।',
      duration:'১ বছর', classes:'বছরে ৫২টি নির্বাচিত বই', resources:'সাপ্তাহিক PDF · ৩০টি অতিরিক্ত PDF জয়েনিং বোনাস',
      price:{mode:'fixed', amount:499, label:'এন্ট্রি ফি'},
      enrol:{url:waEnrol('এরাবিক রিডিং ক্লাব'), kind:'whatsapp', label:'যুক্ত হোন'},
      liveUrl: LIVE + '/course-reading-club.html',
      fallbackAr:'نَادِي القِرَاءَة',
      notes:['এটি কোনো কোর্স নয়। কোনো বই পড়িয়ে দেওয়া হবে না, পড়তে হবে আপনাকেই।','আমরা বই নির্বাচন করব, PDF সরবরাহ করব এবং প্রয়োজনীয় দিকনির্দেশনা দেব।']
    },
    /* ---- recorded ---- */
    {slug:'basic-arabic-language', image:{src:LIVE + '/wp-content/plugins/muskan-shop-ui/assets/mk-basic-arabic-language-poster.jpg', w:1200, h:675}, status:'published', order:9, title:'বেসিক আরবি ভাষা শিক্ষা কোর্স', category:'recorded', delivery:'recorded',
      short:'শুরু থেকে আরবি ভাষার মূল বিষয়গুলো ধাপে ধাপে শেখানো হবে।', lessons:'৪৮টি রেকর্ডেড ক্লাস',
      price:{mode:'fixed', amount:2500}, enrol:{url:waEnrol('বেসিক আরবি ভাষা শিক্ষা কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-basic-arabic-language.html', fallbackAr:'أَسَاسِيَّات'},
    {slug:'arabic-speaking', image:{src:LIVE + '/wp-content/plugins/muskan-shop-ui/assets/mk-arabic-speaking-poster.jpg', w:1200, h:675}, status:'published', order:10, title:'অ্যারাবিক স্পোকেন কোর্স', category:'recorded', delivery:'recorded',
      short:'আরবি কথা বলার অনুশীলনের জন্য ২০টি রেকর্ডেড ক্লাস, সাথে PDF শিট।', lessons:'২০টি রেকর্ডেড ক্লাস', resources:'PDF শিট',
      price:{mode:'fixed', amount:2000}, enrol:{url:waEnrol('অ্যারাবিক স্পোকেন কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-arabic-speaking.html', fallbackAr:'مُحَادَثَة'},
    {slug:'media-arabic', image:{src:LIVE + '/wp-content/plugins/muskan-shop-ui/assets/mk-media-arabic-poster.jpg', w:1200, h:675}, status:'published', order:11, title:'মিডিয়া আরবি শিক্ষা কোর্স', category:'recorded', delivery:'recorded',
      short:'মিডিয়ার আরবি ভাষা নিয়ে ২৫টি রেকর্ডেড ক্লাস।', lessons:'২৫টি রেকর্ডেড ক্লাস',
      price:{mode:'fixed', amount:3000}, enrol:{url:waEnrol('মিডিয়া আরবি শিক্ষা কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-media-arabic.html', fallbackAr:'الإِعْلَام'},
    {slug:'arabic-grammar-nahu', image:{src:LIVE + '/wp-content/plugins/muskan-shop-ui/assets/mk-arabic-grammar-nahu-poster.jpg', w:1200, h:675}, status:'published', order:12, title:'বেসিক আরবি ব্যাকরণ (নাহু)', category:'recorded', delivery:'recorded',
      short:'আরবি বাক্য গঠনের নিয়ম (নাহু) সহজভাবে শেখানো হয়।', lessons:'২২টি ক্লাস', videoTime:'মোট ১৫ ঘণ্টা', access:'এক বছর অ্যাক্সেস',
      price:{mode:'fixed', amount:299, regular:3000}, enrol:{url:waEnrol('বেসিক আরবি ব্যাকরণ (নাহু)'), kind:'whatsapp'}, liveUrl:LIVE+'/course-arabic-grammar-nahu.html', fallbackAr:'النَّحْو',
      notes:['কোর্সের কিতাব: «সহজে নাহব শিখব»।']},
    {slug:'sarf', image:{src:LIVE + '/wp-content/plugins/muskan-shop-ui/assets/mk-sarf-poster.jpg', w:1200, h:675}, status:'published', order:13, title:'প্রায়োগিক সরফ কোর্স', category:'recorded', delivery:'recorded',
      short:'আরবি শব্দের গঠন ও রূপান্তরের নিয়ম (সরফ) ধাপে ধাপে শেখানো হয়।', lessons:'২০টি ক্লাস', videoTime:'মোট ১৬ ঘণ্টা', access:'লাইফটাইম অ্যাক্সেস', resources:'নিজস্ব শিট',
      price:{mode:'fixed', amount:1500, regular:3000}, enrol:{url:waEnrol('প্রায়োগিক সরফ কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-sarf.html', fallbackAr:'الصَّرْف'},
    {slug:'balagha', image:{src:LIVE + '/wp-content/plugins/muskan-shop-ui/assets/mk-balagha-poster.jpg', w:1200, h:675}, status:'published', order:14, title:'সহজ বালাগাত শিক্ষা কোর্স', category:'recorded', delivery:'recorded',
      short:'আরবি বালাগাত অর্থাৎ কথার প্রকাশভঙ্গি ও সৌন্দর্যের নিয়ম সহজভাবে শেখানো হয়।', lessons:'৭২টি ভিডিও ক্লাস', access:'লাইফটাইম অ্যাক্সেস', resources:'নিজস্ব শিট',
      price:{mode:'fixed', amount:1500, regular:5000}, enrol:{url:waEnrol('সহজ বালাগাত শিক্ষা কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-balagha.html', fallbackAr:'البَلَاغَة'},
    {slug:'basic-writing', image:{src:LIVE + '/wp-content/plugins/muskan-shop-ui/assets/mk-basic-writing-poster.jpg', w:1200, h:675}, status:'published', order:15, title:'বেসিক আরবি লেখালেখি কোর্স', category:'recorded', delivery:'recorded',
      short:'আরবি বর্ণ ও লেখার প্রাথমিক অনুশীলনের জন্য ৩টি রেকর্ডেড ক্লাস।', lessons:'৩টি রেকর্ডেড ক্লাস',
      price:{mode:'fixed', amount:200}, enrol:{url:waEnrol('বেসিক আরবি লেখালেখি কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-basic-writing.html', fallbackAr:'الكِتَابَة'},
    {slug:'arabic-handwriting', image:{src:LIVE + '/wp-content/plugins/muskan-shop-ui/assets/mk-arabic-handwriting-poster.jpg', w:1200, h:675}, status:'published', order:16, title:'আরবি হাতের লেখা কোর্স', category:'recorded', delivery:'recorded',
      short:'আরবির বহুল ব্যবহৃত লিপি খাত্তে নাসখ সুন্দর ও পরিপাটি করে লেখার নিয়ম।', lessons:'১৩টি ক্লাস (প্রতিটি ৮–১২ মিনিট)', access:'৩ বছর অ্যাক্সেস', resources:'প্রতি ক্লাসের PDF নোট',
      price:{mode:'fixed', amount:499, regular:1500}, enrol:{url:waEnrol('আরবি হাতের লেখা কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-arabic-handwriting.html', fallbackAr:'خَطّ النَّسْخ'}
  ];

  window.MK_CATEGORIES = [
    {id:'short', label:'স্বল্পমেয়াদী লাইভ', en:'Short live'},
    {id:'long', label:'দীর্ঘমেয়াদী', en:'Long-term'},
    {id:'personal', label:'পার্সোনাল', en:'Personal'},
    {id:'recorded', label:'রেকর্ডেড', en:'Recorded'}
  ];

  window.MK_TEACHERS = {
    director:{name:'ইনজামুল হক', role:'পরিচালক · আরবি ভাষার শিক্ষক', photo:LIVE + '/wp-content/plugins/muskan-shop-ui/assets/mk-director-2.jpg',
      bio:'২০১৩ সালে হিফযুল কুরআনের পর উত্তরার প্রসিদ্ধ প্রতিষ্ঠান বাইতুস সালামে মাদানী নেসাবে পড়াশোনা করেছেন; এরপর দাওরায়ে হাদীস সম্পন্ন করেছেন। ছয় বছর ধরে অনলাইন ও সরাসরি আরবি শিক্ষাদানে যুক্ত; আরবি আলাপন ও গল্পে গল্পে আরবি সিরিজসহ ২৮টি আরবি শেখার বই লিখেছেন।',
      url:'teacher.html#director'},
    enamul:{name:'ওস্তাদ এনামুল হাসান', role:'আরবি ভাষার শিক্ষক · ইমাম · খতিব', photo:img('mk-b30037691693.webp'),
      bio:'হিফয, দাওরায়ে হাদীস ও তাখাসসুস ফিল হাদীসের সনদধারী। ২০২৩ সাল থেকে আরবি ভাষা ও ইসলামী শিক্ষায় পাঠদান করছেন এবং মসজিদে ইমামতির দায়িত্ব পালন করছেন।',
      url:'teacher.html#enamul'}
  };

  /* ---------------------------------------------------------
     BOOKS — price from WooCommerce Store API (regular / sale),
     pages + sample PDF from the live bookshop.
     --------------------------------------------------------- */
  window.MK_BOOKS = [
    {wcId:2435, title:'আরবি আলাপন ১ম খণ্ড', type:'ই-বুক (PDF)', pages:'১১৯ পৃষ্ঠা', price:{amount:250}, cover:img('mk-alapon-01-cover.webp'), sample:img('mk-alapon-sample-01.pdf'), featured:true},
    {wcId:2469, title:'গল্পে গল্পে আরবি ১ম খণ্ড', type:'ই-বুক (PDF)', pages:'১০৫ পৃষ্ঠা', price:{amount:99, regular:150}, cover:img('mk-golpo-cover-01.webp'), sample:img('mk-golpo-sample-01.pdf'), featured:true},
    {wcId:2593, title:'আরবি শত অনুচ্ছেদ (প্রথম খণ্ড)', type:'ই-বুক (PDF)', pages:'২২৪ পৃষ্ঠা', price:{amount:100, regular:224}, cover:img('mk-arabic-anucched-cover.webp'), sample:img('mk-shoto-anucched-sample.pdf'), featured:true},
    {wcId:2467, title:'সহজ আরবি কথোপকথন', type:'ই-বুক (PDF)', price:{amount:200}, cover:img('mk-44dea839fdad.webp'), sample:img('mk-sahaj-sample.pdf'), featured:true},
    {wcId:2455, title:'আরবি শত গল্প', type:'ই-বুক (PDF)', pages:'২২৪ পৃষ্ঠা', price:{amount:100}, cover:img('mk-arabic-100-stories-cover.webp'), sample:img('mk-shoto-golpo-sample.pdf')},
    {wcId:2465, title:'মিডিয়া আরবি চর্চা: আন্তর্জাতিক সংবাদ ১', type:'ই-বুক (PDF)', pages:'৫৬ পৃষ্ঠা', price:{amount:20, regular:100}, cover:img('mk-540b82c02463.webp'), sample:img('mk-media-01-sample.pdf')},
    {wcId:2463, title:'ডায়েরির পাতা থেকে ১', type:'ই-বুক (PDF)', pages:'১১০ পৃষ্ঠা', price:{amount:200}, cover:img('mk-83d6ff740865.webp'), sample:img('mk-diary-01-sample.pdf')},
    {wcId:2457, title:'হিকায়াতুম মিনাল হায়াত', type:'ই-বুক (PDF)', pages:'১২১ পৃষ্ঠা', price:{amount:100}, cover:img('mk-0ba778de9b40.webp'), sample:img('mk-hikayat-sample.pdf')}
  ];
  window.MK_BUNDLES = [
    {wcId:2488, title:'আরবি আলাপন · পূর্ণ সেট', sub:'১ম থেকে ১০ম খণ্ড', price:{amount:1790, regular:2500},
      covers:[img('mk-alapon-01-cover.webp'),img('mk-alapon-02-cover.webp'),img('mk-alapon-03-cover.webp')],
      url:LIVE + '/checkout/?add-to-cart=2488'},
    {wcId:2489, title:'গল্পে গল্পে আরবি · পূর্ণ সেট', sub:'১ম থেকে ১০ম খণ্ড', price:{amount:750, regular:1500},
      covers:[img('mk-golpo-cover-01.webp'),img('mk-golpo-cover-02.webp'),img('mk-golpo-cover-03.webp')],
      url:LIVE + '/checkout/?add-to-cart=2489'}
  ];
  window.MK_BOOK_COUNT = 28; /* individual e-books in the live shop */
})();

/* Payment methods shown on payment.html. Owner-provided public receiving details (same as the live /payment page).
   The old personal Premier Bank account (closing) was removed; the academy's Premier Bank account was added (owner, 2026-12-18).
   To add a method, add one object here; the page renders from this list. */
window.MK_PAYMENT = [
  {kind:'mobile', title:'বিকাশ / নগদ / রকেট', sub:'পার্সোনাল নম্বর', number:'01307032596', note:'Send Money করুন।',
   brands:['বিকাশ','নগদ','রকেট']},
  /* Owner-provided 2026-12-18: academy account (replaces the closed personal Premier Bank account). */
  {kind:'bank', title:'The Premier Bank PLC.', sub:'ব্যাংক একাউন্ট · একাডেমির নামে', number:'011611100008670',
   rows:[['একাউন্টের নাম','MUSKAN ARABIC ACADEMY'],['শাখা','Islami Banking Branch, Mohakhali'],['রাউটিং নম্বর','235263254']]},
  {kind:'bank', title:'Dutch-Bangla Bank Limited', sub:'ব্যাংক একাউন্ট', number:'2461580117637',
   rows:[['একাউন্টের নাম','MD. INZAMUL HAQUE'],['শাখা','Gulshan Avenue, Dhaka-1212'],['রাউটিং নম্বর','90261725']]},
  /* Bangla QR card supplied by the owner (2026-12-18), issued by Premier Bank, ID SR9025120. */
  {kind:'qr', title:'বাংলা কিউআর', sub:'Scan & Pay', qr:'assets/img/bangla-qr.jpg',
   rows:[['নাম','MD. INZAMUL HAQUE'],['কিউআর আইডি','SR9025120']],
   note:'বাংলা কিউআর সমর্থিত ব্যাংক বা মোবাইল ব্যাংকিং অ্যাপ দিয়ে কোডটি স্ক্যান করে পেমেন্ট করুন। মোবাইলে থাকলে ছবিটি সেভ করে অ্যাপ থেকে গ্যালারি দিয়ে স্ক্যান করতে পারেন।'}
];
