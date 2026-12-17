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
    whatsappDisplay: '+৮৮০ ১৮৪১-০৩২৫৯৭',
    tel: 'tel:+8801841032597',
    email: 'muskanarabicacademy@gmail.com',
    community: 'https://chat.whatsapp.com/D0OCv26yyzqDbWx1Qd7M64',
    newsletter: wa('আপডেট'),
    routes: {          /* existing live routes — preserved, never renamed */
      courses: LIVE + '/courses', books: LIVE + '/books', free: LIVE + '/free',
      faq: LIVE + '/faq', teacher: LIVE + '/teacher', reviews: LIVE + '/reviews',
      about: LIVE + '/about', contact: LIVE + '/contact', newsletter: LIVE + '/newsletter',
      gallery: LIVE + '/gallery', scholarship: LIVE + '/scholarship', payment: LIVE + '/payment',
      personal: LIVE + '/personal', policy: LIVE + '/policy', why: LIVE + '/why',
      features: LIVE + '/features', cart: LIVE + '/cart/', account: LIVE + '/my-account/',
      /* /level returns 404 on live (2026-12-17). The working level test is on staging.
         Owner decision needed — see audit report D-01. */
      level: 'https://staging.muskanarabic.com/level/'
    }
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
      short:'শূন্য থেকে আরবি শেখার সুসংগঠিত এক বছর মেয়াদী কোর্স। নিয়মিত ক্লাস, অনুশীলন ও হোমওয়ার্কে আরবির শক্ত ভিত্তি।',
      duration:'১ বছর (৩টি লেভেল)', classLength:'প্রতি ক্লাস ১ ঘণ্টা ১৫ মিনিট',
      schedule:'বৃহস্পতি, শনি ও মঙ্গলবার · রাত ৯:০০–১০:১৫ (বাংলাদেশ সময়)', platform:'Google Meet বা Zoom, প্রতিটি ক্লাসের রেকর্ডিং',
      price:{mode:'admission_monthly', admission:2000, monthly:1000},
      enrol:{url:waEnrol('ডিপ্লোমা ইন এরাবিক'), kind:'whatsapp'},
      liveUrl: LIVE + '/course-diploma-arabic.html',
      fallbackAr:'دِبْلُوم',
      outcomes:['আরবি ভাষার মৌলিক ভিত্তি, আরবি পড়া ও বোঝার দক্ষতা','শব্দগঠন ও সরফের প্রাথমিক জ্ঞান, আরবি লেখা','আরবিতে কথা বলার প্রাথমিক সক্ষমতা','কুরআন-হাদিস ও আরবি কিতাব বোঝার ভিত্তি এবং উচ্চতর আরবি ও দ্বীনি শিক্ষার প্রস্তুতি'],
      curriculum:[
        {h:'লেভেল ১', d:'এসো আরবি শিখি, ১ম খণ্ড · প্রায় ২ মাস'},
        {h:'লেভেল ২', d:'এসো আরবি শিখি, ২য় খণ্ড · প্রায় ৪ মাস'},
        {h:'লেভেল ৩', d:'এসো আরবি শিখি, ৩য় খণ্ড · প্রায় ৫–৬ মাস'},
        {h:'অন্যান্য কিতাব ও বিষয়', d:'আত-তামরীনুল কিতাবী · কাসাসুন নাবিয়্যীন (১ম খণ্ড) · প্রায়োগিক সরফ শিক্ষা · অনর্গল আরবি বলার প্র্যাকটিস (লেভেল ২ থেকে) · আরবি হাতের লেখা'}
      ],
      prerequisites:'পূর্ব থেকে আরবি জানা বাধ্যতামূলক নয়। জেনারেল শিক্ষিত ভাই-বোন, যাঁরা ছোটবেলায় মাদ্রাসায় পড়ার সুযোগ পাননি।',
      notes:['কোর্স শেষে সার্টিফিকেট দেওয়া হবে।','ভর্তির সময় ভর্তি ফি ও প্রথম মাসের বেতন একসঙ্গে পরিশোধ করতে হবে। কোনো অর্থ ফেরতযোগ্য নয়।']
    },
    {
      slug:'arabic-literature', status:'published', featured:false, order:7,
      title:'আরবি সাহিত্য বিভাগ', category:'long', delivery:'live',
      short:'উচ্চতর আরবি শেখার একটি পূর্ণাঙ্গ এক বছর মেয়াদী কোর্স।',
      duration:'১ বছর (২ পর্যায়, প্রতি পর্যায় ৬ মাস)', schedule:'সপ্তাহে ৪ দিন লাইভ', classLength:'প্রতি ক্লাস দেড় ঘণ্টা',
      price:{mode:'admission_monthly', admission:2000, monthly:1000},
      enrol:{url:waEnrol('আরবি সাহিত্য বিভাগ'), kind:'whatsapp'},
      liveUrl: LIVE + '/course-arabic-literature.html',
      fallbackAr:'الأَدَب',
      outcomes:['উচ্চতর আরবি: বলা, লেখা ও পাঠ-দক্ষতার উন্নতি','দক্ষ ও অভিজ্ঞ উস্তাযের নিবিড় তত্ত্বাবধানে ধাপে ধাপে ভাষাগত দুর্বলতা দূর করা'],
      notes:['প্রতিটি শিক্ষার্থীকে নিয়মিত ও নির্দিষ্ট টাস্ক দেওয়া হবে।','কোর্সটি পৃথিবীর যেকোনো প্রান্তের শিক্ষার্থীদের জন্য উন্মুক্ত।','উচ্চতর আরবি একদিনে বা স্বল্প সময়ে আয়ত্ত করা যায় না। এর জন্য দীর্ঘমেয়াদি পরিশ্রম ও নিয়মিত মেহনত দরকার।']
    },
    {
      slug:'reading-club', status:'published', featured:false, order:8,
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
    {slug:'basic-arabic-language', status:'published', order:9, title:'বেসিক আরবি ভাষা শিক্ষা কোর্স', category:'recorded', delivery:'recorded',
      short:'শুরু থেকে আরবি ভাষার মূল বিষয়গুলো ধাপে ধাপে শেখানো হবে।', lessons:'৪৮টি রেকর্ডেড ক্লাস',
      price:{mode:'fixed', amount:2500}, enrol:{url:waEnrol('বেসিক আরবি ভাষা শিক্ষা কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-basic-arabic-language.html', fallbackAr:'أَسَاسِيَّات'},
    {slug:'arabic-speaking', status:'published', order:10, title:'অ্যারাবিক স্পোকেন কোর্স', category:'recorded', delivery:'recorded',
      short:'আরবি কথা বলার অনুশীলনের জন্য ২০টি রেকর্ডেড ক্লাস, সাথে PDF শিট।', lessons:'২০টি রেকর্ডেড ক্লাস', resources:'PDF শিট',
      price:{mode:'fixed', amount:2000}, enrol:{url:waEnrol('অ্যারাবিক স্পোকেন কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-arabic-speaking.html', fallbackAr:'مُحَادَثَة'},
    {slug:'media-arabic', status:'published', order:11, title:'মিডিয়া আরবি শিক্ষা কোর্স', category:'recorded', delivery:'recorded',
      short:'মিডিয়ার আরবি ভাষা নিয়ে ২৫টি রেকর্ডেড ক্লাস।', lessons:'২৫টি রেকর্ডেড ক্লাস',
      price:{mode:'fixed', amount:3000}, enrol:{url:waEnrol('মিডিয়া আরবি শিক্ষা কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-media-arabic.html', fallbackAr:'الإِعْلَام'},
    {slug:'arabic-grammar-nahu', status:'published', order:12, title:'বেসিক আরবি ব্যাকরণ (নাহু)', category:'recorded', delivery:'recorded',
      short:'আরবি বাক্য গঠনের নিয়ম (নাহু) সহজভাবে শেখানো হয়।', lessons:'২২টি ক্লাস', videoTime:'মোট ১৫ ঘণ্টা', access:'এক বছর অ্যাক্সেস',
      price:{mode:'fixed', amount:299, regular:3000}, enrol:{url:waEnrol('বেসিক আরবি ব্যাকরণ (নাহু)'), kind:'whatsapp'}, liveUrl:LIVE+'/course-arabic-grammar-nahu.html', fallbackAr:'النَّحْو',
      notes:['কোর্সের কিতাব: «সহজে নাহব শিখব»।']},
    {slug:'sarf', status:'published', order:13, title:'প্রায়োগিক সরফ কোর্স', category:'recorded', delivery:'recorded',
      short:'আরবি শব্দের গঠন ও রূপান্তরের নিয়ম (সরফ) ধাপে ধাপে শেখানো হয়।', lessons:'২০টি ক্লাস', videoTime:'মোট ১৬ ঘণ্টা', access:'লাইফটাইম অ্যাক্সেস', resources:'নিজস্ব শিট',
      price:{mode:'fixed', amount:1500, regular:3000}, enrol:{url:waEnrol('প্রায়োগিক সরফ কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-sarf.html', fallbackAr:'الصَّرْف'},
    {slug:'balagha', status:'published', order:14, title:'সহজ বালাগাত শিক্ষা কোর্স', category:'recorded', delivery:'recorded',
      short:'আরবি বালাগাত অর্থাৎ কথার প্রকাশভঙ্গি ও সৌন্দর্যের নিয়ম সহজভাবে শেখানো হয়।', lessons:'৭২টি ভিডিও ক্লাস', access:'লাইফটাইম অ্যাক্সেস', resources:'নিজস্ব শিট',
      price:{mode:'fixed', amount:1500, regular:5000}, enrol:{url:waEnrol('সহজ বালাগাত শিক্ষা কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-balagha.html', fallbackAr:'البَلَاغَة'},
    {slug:'basic-writing', status:'published', order:15, title:'বেসিক আরবি লেখালেখি কোর্স', category:'recorded', delivery:'recorded',
      short:'আরবি বর্ণ ও লেখার প্রাথমিক অনুশীলনের জন্য ৩টি রেকর্ডেড ক্লাস।', lessons:'৩টি রেকর্ডেড ক্লাস',
      price:{mode:'fixed', amount:200}, enrol:{url:waEnrol('বেসিক আরবি লেখালেখি কোর্স'), kind:'whatsapp'}, liveUrl:LIVE+'/course-basic-writing.html', fallbackAr:'الكِتَابَة'},
    {slug:'arabic-handwriting', status:'published', order:16, title:'আরবি হাতের লেখা কোর্স', category:'recorded', delivery:'recorded',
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
    director:{name:'ইনজামুল হক', role:'পরিচালক · আরবি ভাষার শিক্ষক', photo:img('director-photo.webp'),
      bio:'হিফয আল-কুরআনের পর মাদানী নিসাব ও দাওরায়ে হাদীস সম্পন্ন করেছেন। ছয় বছর ধরে অনলাইন ও সরাসরি আরবি শিক্ষাদানে যুক্ত; আরবি আলাপন ও গল্পে গল্পে আরবি সিরিজসহ ২৮টি আরবি শেখার বই লিখেছেন।',
      url:LIVE + '/teacher'},
    enamul:{name:'ওস্তাদ এনামুল হাসান', role:'আরবি ভাষার শিক্ষক · ইমাম · খতিব', photo:img('mk-b30037691693.webp'),
      bio:'হিফয, দাওরায়ে হাদীস ও তাখাসসুস ফিল হাদীসের সনদধারী। ২০২৩ সাল থেকে আরবি ভাষা ও ইসলামী শিক্ষায় পাঠদান করছেন এবং মসজিদে ইমামতির দায়িত্ব পালন করছেন।',
      url:LIVE + '/teacher'}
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
      url:LIVE + '/books'}
  ];
  window.MK_BOOK_COUNT = 28; /* individual e-books in the live shop */
})();
