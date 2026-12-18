/* =========================================================
   AL MUJTABA TRAVELS — script.js
   Trilingual engine (EN / پښتو / دری + auto RTL), flight inquiry
   widget, visa checker, package filters, counters, reveals.
   No frameworks. Vanilla JS only.
   ========================================================= */
(function () {
  "use strict";

  var WA = "93786555593";                       // primary WhatsApp / phone
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =======================================================
     1. TRANSLATION DICTIONARY
  ======================================================= */
  var I18N = {
    en: {
      "top.address": "Office #3, Khost Tower, Jada-e-Maiwand, Kabul 100106, Afghanistan",
      "top.support": "24/7 WhatsApp Support",
      "brand.sub": "شرکت سیاحتی المجتبٰی — Kabul",
      "nav.home": "Home", "nav.services": "Services", "nav.visa": "Visa Checker",
      "nav.packages": "Hajj & Packages", "nav.about": "About Us", "nav.contact": "Contact",
      "nav.wa": "WhatsApp",

      "hero.eyebrow": "Kabul · Afghanistan · Established 2010",
      "hero.badge": "15+ Years of Trusted Excellence in Kabul",
      "hero.t1": "From Kabul", "hero.t2": "to the World.",
      "hero.sub": "Airline ticketing, visas, Hajj & Umrah and curated tours — handled end to end by a Kabul team that answers day and night.",
      "hero.cta1": "Search Flights", "hero.cta2": "View Packages",
      "stat.travelers": "Happy Travelers", "stat.years": "Years in Kabul", "stat.support": "Customer Support",

      "pass.kicker": "Flight Inquiry", "pass.title": "Plan your trip",
      "tab.round": "Round Trip", "tab.oneway": "One Way", "tab.multi": "Multi-City",
      "f.from": "Flying From", "f.to": "To", "f.dep": "Departure Date", "f.ret": "Return Date",
      "f.pax": "Passengers & Class", "f.leg2": "Second Flight",
      "f.submit": "Send Inquiry on WhatsApp",
      "f.note": "Opens WhatsApp with your trip details pre-filled — no typing needed.",
      "pax.1": "1 Adult · Economy", "pax.2": "2 Adults · Economy",
      "pax.3": "2 Adults + 1 Child · Economy", "pax.4": "1 Adult · Business",
      "pax.5": "Family (4) · Economy",
      "stub.kicker": "Passenger Copy", "stub.pax": "Passengers", "stub.trip": "Trip",

      "sec.services.kicker": "What we do",
      "sec.services.title": "Six desks, one trusted office",
      "sec.services.sub": "Everything a traveler needs in Kabul — from the first ticket to the last stamp in your passport.",
      "svc1.t": "Airline Ticketing",
      "svc1.d": "Confirmed seats on every major carrier flying in and out of Afghanistan, issued same-day with transparent fares.",
      "svc2.t": "Visa Processing",
      "svc2.d": "Document check, forms, appointment booking and follow-up until the visa is in your hand.",
      "svc3.t": "Hajj & Umrah Packages",
      "svc3.d": "Visa, direct and connecting flights, Haram-view hotels and guides who have made the journey many times.",
      "svc4.t": "Hotels & Airport Transfers",
      "svc4.d": "Worldwide hotel reservations with negotiated rates, plus pick-up and drop-off in every city we sell.",
      "svc5.t": "Domestic Afghanistan Tours",
      "svc5.d": "Guided road and air tours across the country with licensed drivers, permits and hand-picked lodging.",
      "svc6.t": "Insurance & Air Cargo",
      "svc6.d": "Travel medical cover for every itinerary, and coordinated air freight with tracking and customs handling.",
      "svc.ask": "Ask about this", "svc.check": "Check requirements", "svc.see": "See packages",

      "sec.visa.kicker": "Interactive checker",
      "sec.visa.title": "What do you need, and where?",
      "sec.visa.sub": "Pick a destination to see the documents, processing time and stay validity our Kabul office works with every week.",
      "visa.sa": "Saudi Arabia (Umrah)", "visa.in": "India (Medical / Visit)",
      "visa.kicker": "Required documents", "visa.time": "Processing time",
      "visa.stay": "Stay validity", "visa.type": "Visa type", "visa.apply": "Apply on WhatsApp",

      "sec.pkg.kicker": "Departures & deals",
      "sec.pkg.title": "Hajj, Umrah & tour packages",
      "sec.pkg.sub": "Fixed departures from Kabul, Herat and Mazar-i-Sharif. Prices are per person on a twin-share basis.",
      "flt.all": "All Packages", "flt.hajj": "Hajj & Umrah",
      "flt.intl": "International Deals", "flt.dom": "Afghanistan Tours",
      "pkg.vip": "VIP", "pkg.from": "From", "pkg.pp": "/ person",
      "pkg.book": "Book Now", "pkg.empty": "No packages in this category right now — message us and we will build one for you.",
      "pkg1.cat": "Hajj & Umrah", "pkg1.t": "Executive Umrah Package",
      "pkg1.i1": "Umrah visa + return air ticket", "pkg1.i2": "5★ hotel, 800m from the Haram",
      "pkg1.i3": "Ziyarat tours in Makkah & Madinah", "pkg1.i4": "Dedicated guide & ground transport",
      "pkg2.cat": "International Deal", "pkg2.t": "Dubai Tourist Getaway",
      "pkg2.i1": "30-day tourist visa processing", "pkg2.i2": "4★ hotel in Deira with breakfast",
      "pkg2.i3": "Desert safari + Burj Khalifa entry", "pkg2.i4": "Airport transfers both ways",
      "pkg3.cat": "International Deal", "pkg3.t": "Istanbul Cultural Tour",
      "pkg3.i1": "Türkiye e-visa included", "pkg3.i2": "Bosphorus cruise & old city walking tour",
      "pkg3.i3": "Central hotel, 6 nights", "pkg3.i4": "Daily breakfast + local guide",
      "pkg4.cat": "Afghanistan Tour", "pkg4.t": "Bamyan & Band-e-Amir Escape",
      "pkg4.i1": "4×4 transport from Kabul", "pkg4.i2": "Bamyan cliffs & Buddha niches",
      "pkg4.i3": "Boat ride on Band-e-Amir lakes", "pkg4.i4": "Guesthouse stays & all permits",

      "sec.about.kicker": "About us", "sec.about.title": "Fifteen years on the same street",
      "sec.about.p1": "Al Mujtaba Travels has operated from Jada-e-Maiwand in central Kabul since 2010 — long enough to have issued tickets for three generations of families, and to know exactly which airline flies which route on which day of the week.",
      "sec.about.p2": "We are a working office, not a call center: walk in with your passport and you walk out with a printed itinerary, a confirmed seat and a price you can hold us to.",
      "sec.about.b1": "IATA-standard ticketing & fare comparison",
      "sec.about.b2": "Document review before every visa submission",
      "sec.about.b3": "Hajj & Umrah licensed guides, season after season",
      "sec.rev.kicker": "Verified travelers", "sec.rev.title": "What our customers say",
      "rev1.t": "Ticket issued in under twenty minutes, and they re-checked my passport dates for free. I fly Dubai–Kabul every month and never once have I waited.",
      "rev1.c": "Kabul → Dubai · Business",
      "rev2.t": "Our whole family went for Umrah through Al Mujtaba. The hotel was genuinely within walking distance of the Haram and the guide never left our side.",
      "rev2.c": "Mazar-i-Sharif · Umrah",
      "rev3.t": "The staff are extremely cooperative. They answered on WhatsApp at two in the morning when my flight was cancelled and had me rebooked by dawn.",
      "rev3.c": "Herat → Istanbul · Family",
      "rev4.t": "Visa approved first try. They told me exactly which documents were missing before I paid anything — that honesty is rare in this business.",
      "rev4.c": "Kabul · UAE Visa",
      "rev5.t": "Bamyan and Band-e-Amir for three days, everything arranged down to the permits. Fair price, clean guesthouse, no surprises at all.",
      "rev5.c": "Kabul · Domestic Tour",

      "sec.contact.kicker": "Visit or write", "sec.contact.title": "Our Kabul office",
      "sec.contact.sub": "Walk in on Jada-e-Maiwand, call any of our four lines, or send the form below — it lands straight in our WhatsApp.",
      "c.address": "Head office", "c.phone": "Phone & WhatsApp", "c.email": "Email", "c.social": "Facebook",
      "c.formKicker": "Direct inquiry", "c.formTitle": "Send us your trip",
      "c.formSub": "We reply on WhatsApp, usually within a few minutes during Kabul hours.",
      "c.name": "Full name", "c.namePh": "e.g. Ahmad Wali",
      "c.phoneF": "Phone number", "c.phonePh": "+93 7XX XXX XXX",
      "c.service": "Service needed",
      "c.s1": "Airline Ticket", "c.s2": "Visa Processing", "c.s3": "Hajj / Umrah Package",
      "c.s4": "Hotel & Transfer", "c.s5": "Afghanistan Tour", "c.s6": "Insurance / Air Cargo",
      "c.msg": "Your message", "c.msgPh": "Dates, route, number of travelers…",
      "c.send": "Send on WhatsApp", "c.privacy": "Your details are only used to answer your inquiry.",

      "f.bio": "A Kabul travel office with 15+ years of ticketing, visa, Hajj & Umrah and tour experience. 25,000+ travelers have departed through our doors — and every one of them had our WhatsApp number.",
      "f.links": "Quick links", "f.office": "Kabul office",
      "f.hours": "Open 7 days · WhatsApp answered 24/7",
      "f.copy": "© 2026 Al Mujtaba Travels — شرکت سیاحتی المجتبٰی. All Rights Reserved.",
      "f.credit": "Developed by: M Khalid Zazai 2026 All Rights Reserved.",
      "fab.tip": "Chat with us · 24/7"
    },

    ps: {
      "top.address": "دفتر نمبر ۳، خوست ټاور، جاده میوند، کابل ۱۰۰۱۰۶، افغانستان",
      "top.support": "۲۴/۷ واتس اپ ملاتړ",
      "brand.sub": "شرکت سیاحتی المجتبٰی — کابل",
      "nav.home": "کور", "nav.services": "خدمتونه", "nav.visa": "ویزې چکر",
      "nav.packages": "حج او پکيجونه", "nav.about": "زموږ په اړه", "nav.contact": "اړیکه",
      "nav.wa": "واتس اپ",

      "hero.eyebrow": "کابل · افغانستان · له ۲۰۱۰ کاله رامنځته",
      "hero.badge": "په کابل کې ۱۵+ کالې باوره شوې بریالیت",
      "hero.t1": "له کابل", "hero.t2": "تر نړیواله پورې",
      "hero.sub": "هوایی ټکټونه، ویزې، حج او عمره او ټاکل شوي سیرګتونه — د کابل ټیم له لارې چې شپو او ورځ عملا جواب ورکوي.",
      "hero.cta1": "پروازه لټون", "hero.cta2": "پکيجونه وګورئ",
      "stat.travelers": "خوشحال مسافر", "stat.years": "کالې په کابل", "stat.support": "لومړنی ملاتړ",

      "pass.kicker": "د پرواز پوښتنه", "pass.title": "خپله سفر برنامه کړئ",
      "tab.round": "راځونکی او تللی", "tab.oneway": "یوازې تللی", "tab.multi": "څو سفرونه",
      "f.from": "له کومه څخه", "f.to": "تر چم", "f.dep": "د تلل نېټه", "f.ret": "د راتلل نېټه",
      "f.pax": "مسافران او کلاس", "f.leg2": "دویمه پرواز",
      "f.submit": "پوښتنه واتس اپ ته واستوئ",
      "f.note": "واتس اپ پرانیزي چې ستاسو سفر جزییات مکمل وي — هیڅ تایپ اړین نه دي.",
      "pax.1": "۱ مسافر · اکونومي", "pax.2": "۲ مسافران · اکونومي",
      "pax.3": "۲ مسافران + ۱ ماشوم · اکونومي", "pax.4": "۱ مسافر · بزنس",
      "pax.5": "کورنۍ (۴) · اکونومي",
      "stub.kicker": "مسافر نسخه", "stub.pax": "مسافران", "stub.trip": "سفر",

      "sec.services.kicker": "موږ څه کولو",
      "sec.services.title": "شپږ مېزونه، یو باوره شوی دفتر",
      "sec.services.sub": "په کابل کې هغه څه چې مسافر ته اړین دی — له لومړنۍ ټکټۍ تر چمپې پاچپورت کې آخرین مهر.",
      "svc1.t": "هوایی ټکټونه",
      "svc1.d": "د افغانستان له داخله او بهیر بهیر ټولو ګورنیز بشپړونکو کې تایید شوې ځایونه، په همانه ورځ د پاک نرخو سره صادرېږي.",
      "svc2.t": "ویزې پروسس",
      "svc2.d": "د اسنادو چک، فورمې، اپوینټمنٹ او تعقیب تر هغه پورې چې ویزا ستاسو لاس ته ورسي.",
      "svc3.t": "حج او عمره پکيجونه",
      "svc3.d": "ویزا، مستقیمه او اړیکه پروازونه، حرم لیدونکی هوټلونه او هغه لارښود چې د سفر څه ځل سره تللی.",
      "svc4.t": "هوټلونه او هوایی لږتونه",
      "svc4.d": "نړۍ پورې د هوټلونو امتناع ورکول په کم نرخو، د هغو ټولو شارونو لږتونه چې موږ ویلږو.",
      "svc5.t": "د افغانستان داخلي سیاحت",
      "svc5.d": "له سرېرشته او هوایي سیاحتونه، منظور شوي دریوالي، اجازې او ټاکل شوې استوګنه سره.",
      "svc6.t": "انشورنس او بار هوایي",
      "svc6.d": "د هغو ټولو سفرو لپاره طبي انشورنس، له دې سره بند کېدونکی بار او د ګمرک په ملاتړ.",
      "svc.ask": "دا په اړه پوښتنه کړئ", "svc.check": "اړین اسناد وګورئ", "svc.see": "پکيجونه وګورئ",

      "sec.visa.kicker": "تعاملی چکر",
      "sec.visa.title": "ته څه غواړئ، او کومه ځای؟",
      "sec.visa.sub": "هغه مقصد وټاکئ چې اسناد، د پروسې وخت او د پاتې کېدنه وګورئ چې زموږ کابل دفتر رابند په کار کوي.",
      "visa.sa": "سعودی عربستان (عمره)", "visa.in": "هند (طبي / سیر)",
      "visa.kicker": "اړین اسناد", "visa.time": "د پروسې وخت",
      "visa.stay": "د پاتې کېدنه", "visa.type": "ویزې ډول", "visa.apply": "په واتس اپ کې غوښتنه کړئ",

      "sec.pkg.kicker": "پروازونه او مناسبتونه",
      "sec.pkg.title": "حج، عمره او سیاحتي پکيجونه",
      "sec.pkg.sub": "له کابل، هرات او مزارشریف څخه ثابت پروازونه. نرخونه د دوو نفر شریکۍ له مخې د یو کس.",
      "flt.all": "ټول پکيجونه", "flt.hajj": "حج او عمره",
      "flt.intl": "نړۍ واټنونه", "flt.dom": "د افغانستان سیاحتونه",
      "pkg.vip": "وی آی پی", "pkg.from": "له", "pkg.pp": "/ د یو کس",
      "pkg.book": "اوس یوږل کړئ", "pkg.empty": "دا کټګورۍ اوس هیڅ پکیج نشته — موږ ته پیغام وروستئ او موږ یو جوړ کوو.",
      "pkg1.cat": "حج او عمره", "pkg1.t": "اجرتي عمره پکیج",
      "pkg1.i1": "عمره ویزا + بېرته د پرواز ټکټ", "pkg1.i2": "۵ ستوری هوټل، له حرم ۸۰۰ متر",
      "pkg1.i3": "په مکه او مدینه کې زیارت سیاحتونه", "pkg1.i4": "جعدي لارښود او ځميني لار",
      "pkg2.cat": "نړۍ مناسبت", "pkg2.t": "د دبی مسافرت",
      "pkg2.i1": "۳۰ ورځني ګردشگرۍ ویزا", "pkg2.i2": "۴ ستوری هوټل په دیره کې د ځنګله سره",
      "pkg2.i3": "د عبی زیب شکار + برج خلیفه تللونه", "pkg2.i4": "د هوایي ډګر لږتونه دواړه",
      "pkg3.cat": "نړۍ مناسبت", "pkg3.t": "استانبول کلتوری سیاحت",
      "pkg3.i1": "د ترکیه الکترونیکه ویزا شمل", "pkg3.i2": "د بسفر کروز او پخوانی شار پیاده ګردش",
      "pkg3.i3": "منځنی هوټل، ۶ شپې", "pkg3.i4": "ورځنۍ ځنګل + محلي لارښود",
      "pkg4.cat": "د افغانستان سیاحت", "pkg4.t": "بامیان او بند امیر ځله",
      "pkg4.i1": "له کابل څخه ۴×۴ لار", "pkg4.i2": "د بامیان سلسلې او بودا پریچ",
      "pkg4.i3": "په بند امیر اوبو کې بیړنۍ", "pkg4.i4": "مېمانخانه او ټول اجازې",

      "sec.about.kicker": "زموږ په اړه", "sec.about.title": "پانزه کاله پر هغه واحد سرک",
      "sec.about.p1": "المجتبی سیاحتی شرکت له ۲۰۱۰ کاله څخه د کابل منځنۍ جاده میوند څخه کار کوي — هغه مهال چې دریو نسلو کورنیو ته ټکټونه صادرې کړي، او بالکل په دقیقت وایي کومه هوایی شرکت کومه لار کومه ورځ تللی.",
      "sec.about.p2": "موږ کار کوونکی دفتر یو، نه چې کال سنټر: خپله پاچپاپورت پورې راغلئ او خپله چاپ شوې سفرو برنامه، تایید شوې ځای او هغه نرخ پرته وتلئ چې موږ سره ګډې کېږئ.",
      "sec.about.b1": "IATA معیاري ټکټونه او نرخونو پرتلونه",
      "sec.about.b2": "د هغو ټولو ویزو مخکې د اسنادو کتنه",
      "sec.about.b3": "حج او عمره منظور شوي لارښودونه، هر فصل",
      "sec.rev.kicker": "تصدیق شوي مسافران", "sec.rev.title": "زموږ مسافرانڅه کوي",
      "rev1.t": "ټکټ له بیسته کم دقیقو کې صادر شو، او خپله پاچپاپورت نېټه مفت بیا چک کړ. ما هر میاشت د دبی–کابل پرواز لرام او یو ځل هم نه پاتې شوې.",
      "rev1.c": "کابل ← دبی · بزنس",
      "rev2.t": "موږه سمې کورنۍ د المجتبی سره تللې عمره ته. هوټل حقیقتاً له حرم پیاده کېدو وړ لس که او لارښود هیڅکله موږ له مخې نه ودرېد.",
      "rev2.c": "مزارشریف · عمره",
      "rev3.t": "کارکوونکي بسیار ملاتړي دي. د لږه دوه بجې شپې کله چې زموږ پرواز لغوه شو، د واتس اپ پورې جواب ورکړ او سپاړ تر سپاړ د بیا نوي سره جوړ کړ.",
      "rev3.c": "هرات ← استانبول · کورنۍ",
      "rev4.t": "ویزا لومړنۍ ټاک ته منظوره شوه. موږ دقیق ووایل چې کوم اسناد له ختله ېد مخکې چې موږ نه ورکولو — دا اصالت په دې سوداګرۍ کې لږه ده.",
      "rev4.c": "کابل · د امارات ویزا",
      "rev5.t": "دریه ورځ بامیان او بند امیر، هڅه اجازې تر پورې انتظام شوې. منصف نرخ، پاک مېمانخانه، هیڅ ناوید.",
      "rev5.c": "کابل · داخلي سیاحت",

      "sec.contact.kicker": "راغلئ یا لیکئ", "sec.contact.title": "زموږ کابل دفتر",
      "sec.contact.sub": "په جاده میوند کې راغلئ، په څلورو کلکو کې تلیفون کړئ، یا لاندې فورم واستوئ — یمستې مستقیم زموږ واتس اپ ته ورسي.",
      "c.address": "مرکزي دفتر", "c.phone": "ټلیفون او واتس اپ", "c.email": "ایمیل", "c.social": "فیسبوک",
      "c.formKicker": "مستقیم پوښتنه", "c.formTitle": "خپله سفر موږ ته وروستئ",
      "c.formSub": "موږ په واتس اپ کې جواب ورکوو، عموماً د کابل وختو پورې په څو دقیقو کې.",
      "c.name": "بشپړ نوم", "c.namePh": "لکه: احمد ولی",
      "c.phoneF": "ټلیفون شمېره", "c.phonePh": "+93 7XX XXX XXX",
      "c.service": "اړینه خدمت",
      "c.s1": "هوایی ټکټ", "c.s2": "ویزې پروسس", "c.s3": "حج / عمره پکیج",
      "c.s4": "هوټل او لږتنه", "c.s5": "د افغانستان سیاحت", "c.s6": "انشورنس / بار",
      "c.msg": "ستاسو پیغام", "c.msgPh": "نېټې، لار، د مسافرو شمېره…",
      "c.send": "واتس اپ ته واستوئ", "c.privacy": "ستاسو معلومات یوازې دا لپاره کارېږي چې موږ ستاسو ته جواب ورکوو.",

      "f.bio": "د کابل سیاحتي دفتر له ۱۵+ کالو ټکټ، ویزا، حج او عمره او سیاحتي پکیجو تجربه سره. ۲۵,۰۰۰+ مسافر زموږ دروازې څخه وتلی — او هر یو زموږ واتس اپ شمېره پورې لرو.",
      "f.links": "چټکې نښې", "f.office": "کابل دفتر",
      "f.hours": "اورې ۷ ورځې · واتس اپ ۲۴/۷ جواب",
      "f.copy": "© ۲۰۲۶ المجتبی سیاحتی شرکت — شرکت سیاحتی المجتبٰی. ټول حقونه خوندي دي.",
      "f.credit": "Developed by: M Khalid Zazai 2026 All Rights Reserved.",
      "fab.tip": "موږ سره خبرې وکړئ · ۲۴/۷"
    },

    fa: {
      "top.address": "دفتر نمبر ۳، برج خوست، جاده میوند، کابل ۱۰۰۱۰۶، افغانستان",
      "top.support": "پشتیبانی واتس‌اپ ۲۴ ساعته",
      "brand.sub": "شرکت سیاحتی المجتبٰی — کابل",
      "nav.home": "خانه", "nav.services": "خدمات", "nav.visa": "بررسی ویزا",
      "nav.packages": "حج و پکیج‌ها", "nav.about": "درباره ما", "nav.contact": "تماس",
      "nav.wa": "واتس‌اپ",

      "hero.eyebrow": "کابل · افغانستان · تأسیس ۲۰۱۰",
      "hero.badge": "بیش از ۱۵ سال تجربه معتبر در کابل",
      "hero.t1": "از کابل", "hero.t2": "به سراسر جهان.",
      "hero.sub": "بلیط هواپیما، ویزا، حج و عمره و تورهای انتخابی — همه‌چیز توسط تیم کابلی که شب و روز پاسخگو است.",
      "hero.cta1": "جستجوی پرواز", "hero.cta2": "دیدن پکیج‌ها",
      "stat.travelers": "مسافر خوشحال", "stat.years": "سال در کابل", "stat.support": "پشتیبانی مشتری",

      "pass.kicker": "درخواست پرواز", "pass.title": "سفر خود را برنامه‌ریزی کنید",
      "tab.round": "رفت و برگشت", "tab.oneway": "یک‌طرفه", "tab.multi": "چند مقصد",
      "f.from": "مبدأ پرواز", "f.to": "مقصد", "f.dep": "تاریخ رفت", "f.ret": "تاریخ برگشت",
      "f.pax": "مسافران و کلاس", "f.leg2": "پرواز دوم",
      "f.submit": "ارسال درخواست در واتس‌اپ",
      "f.note": "واتس‌اپ با جزئیات سفر شما باز می‌شود — نیازی به تایپ نیست.",
      "pax.1": "۱ بزرگسال · اقتصادی", "pax.2": "۲ بزرگسال · اقتصادی",
      "pax.3": "۲ بزرگسال + ۱ کودک · اقتصادی", "pax.4": "۱ بزرگسال · بیزینس",
      "pax.5": "خانواده (۴) · اقتصادی",
      "stub.kicker": "نسخه مسافر", "stub.pax": "مسافران", "stub.trip": "نوع سفر",

      "sec.services.kicker": "کاری که می‌کنیم",
      "sec.services.title": "شش بخش، یک دفتر معتبر",
      "sec.services.sub": "هر آنچه مسافر در کابل نیاز دارد — از اولین بلیط تا آخرین مهر پاسپورت.",
      "svc1.t": "صدور بلیط هواپیما",
      "svc1.d": "صندلی تأییدشده در تمام شرکت‌های هواپیمایی که به افغانستان پرواز دارند، با نرخ شفاف و در همان روز.",
      "svc2.t": "پروسه ویزا",
      "svc2.d": "بررسی اسناد، فرم‌ها، رزرو وقت و پیگیری تا زمانی که ویزا به دست شما برسد.",
      "svc3.t": "پکیج‌های حج و عمره",
      "svc3.d": "ویزا، پروازهای مستقیم و اتصالی، هتل‌های رو به حرم و راهنمایانی که بارها این سفر را رفته‌اند.",
      "svc4.t": "هتل و ترانسفر فرودگاه",
      "svc4.d": "رزرو هتل در سراسر جهان با نرخ‌های توافقی، به‌همراه ترنسفر در تمام شهرهایی که می‌فروشیم.",
      "svc5.t": "تورهای داخلی افغانستان",
      "svc5.d": "تورهای زمینی و هوایی با رانندگان مجاز، مجوزها و اقامتگاه‌های دست‌چین‌شده.",
      "svc6.t": "بیمه و بار هوایی",
      "svc6.d": "پوشش پزشکی سفر برای همه برنامه‌ها، و حمل بار هوایی هماهنگ‌شده با پیگیری و ترخیص گمرک.",
      "svc.ask": "در این مورد بپرسید", "svc.check": "الزامات را ببینید", "svc.see": "دیدن پکیج‌ها",

      "sec.visa.kicker": "بررسی تعاملی",
      "sec.visa.title": "به چه چیزی نیاز دارید، و کجا؟",
      "sec.visa.sub": "یک مقصد را انتخاب کنید تا اسناد، زمان پروسه و اعتبار اقامتی را ببینید که دفتر کابل ما هر هفته با آن کار می‌کند.",
      "visa.sa": "عربستان سعودی (عمره)", "visa.in": "هند (پزشکی / سیاحتی)",
      "visa.kicker": "اسناد لازم", "visa.time": "زمان پروسه",
      "visa.stay": "اعتبار اقامت", "visa.type": "نوع ویزا", "visa.apply": "درخواست در واتس‌اپ",

      "sec.pkg.kicker": "پروازها و تخفیف‌ها",
      "sec.pkg.title": "پکیج‌های حج، عمره و تور",
      "sec.pkg.sub": "پروازهای ثابت از کابل، هرات و مزارشریف. قیمت‌ها برای هر نفر در اتاق دو تخته است.",
      "flt.all": "همه پکیج‌ها", "flt.hajj": "حج و عمره",
      "flt.intl": "پیشنهادهای بین‌المللی", "flt.dom": "تورهای افغانستان",
      "pkg.vip": "وی‌آی‌پی", "pkg.from": "از", "pkg.pp": "/ هر نفر",
      "pkg.book": "رزرو کنید", "pkg.empty": "فعلاً پکیجی در این دسته نیست — پیام بدهید تا برای شما بسازیم.",
      "pkg1.cat": "حج و عمره", "pkg1.t": "پکیج عمره اجرتی",
      "pkg1.i1": "ویزای عمره + بلیط رفت و برگشت", "pkg1.i2": "هتل ۵ ستاره، ۸۰۰ متر از حرم",
      "pkg1.i3": "تورهای زیارت در مکه و مدینه", "pkg1.i4": "راهنمای اختصاصی و ترانسفر زمینی",
      "pkg2.cat": "پیشنهاد بین‌المللی", "pkg2.t": "تعطیلات دبی",
      "pkg2.i1": "ویزای توریستی ۳۰ روزه", "pkg2.i2": "هتل ۴ ستاره در دیره با صبحانه",
      "pkg2.i3": "سافاری بیابانی + ورود برج خلیفه", "pkg2.i4": "ترنسفر فرودگاه در هر دو طرف",
      "pkg3.cat": "پیشنهاد بین‌المللی", "pkg3.t": "تور فرهنگی استانبول",
      "pkg3.i1": "ویزای الکترونیکی ترکیه شامل", "pkg3.i2": "کروز بسفر و پیاده‌گردی شهر قدیمی",
      "pkg3.i3": "هتل مرکزی، ۶ شب",
      "pkg3.i4": "صبحانه روزانه + راهنمای محلی",
      "pkg4.cat": "تور افغانستان", "pkg4.t": "سفر بامیان و بند امیر",
      "pkg4.i1": "ترانسفر ۴×۴ از کابل", "pkg4.i2": "صخره‌های بامیان و حجاری‌های بودا",
      "pkg4.i3": "قایق‌سواری در دریاچه‌های بند امیر", "pkg4.i4": "اقامتگاه و همه مجوزها",

      "sec.about.kicker": "درباره ما", "sec.about.title": "پانزده سال در همان خیابان",
      "sec.about.p1": "شرکت سیاحتی المجتبٰی از سال ۲۰۱۰ در جاده میوند مرکز کابل فعالیت می‌کند — آن‌قدر که برای سه نسل خانواده بلیط صادر کرده و دقیقاً می‌داند کدام شرکت هواپیمایی کدام مسیر را در کدام روز هفته پرواز می‌کند.",
      "sec.about.p2": "ما یک دفتر کاری هستیم، نه مرکز تماس: با پاسپورت خود وارد شوید و با یک برنامه سفر چاپ‌شده، صندلی تأییدشده و قیمتی که پای آن می‌ایستیم، خارج می‌شوید.",
      "sec.about.b1": "صدور بلیط استاندارد IATA و مقایسه نرخ",
      "sec.about.b2": "بررسی اسناد پیش از هر درخواست ویزا",
      "sec.about.b3": "راهنمایان مجاز حج و عمره، فصل به فصل",
      "sec.rev.kicker": "مسافران تأییدشده", "sec.rev.title": "مشتریان ما چه می‌گویند",
      "rev1.t": "بلیط در کمتر از بیست دقیقه صادر شد و تاریخ پاسپورتم را هم رایگان دوباره چک کردند. هر ماه دبی–کابل پرواز می‌کنم و هیچ‌وقت معطل نشده‌ام.",
      "rev1.c": "کابل ← دبی · بیزینس",
      "rev2.t": "کل خانواده‌مان با المجتبٰی برای عمره رفتیم. هتل واقعاً تا حرم پیاده راه بود و راهنما لحظه‌ای از ما جدا نشد.",
      "rev2.c": "مزارشریف · عمره",
      "rev3.t": "کارکنان بسیار همکارند. ساعت دو بامداد که پروازم لغو شد در واتس‌اپ جواب دادند و تا سحر دوباره برایم رزرو کردند.",
      "rev3.c": "هرات ← استانبول · خانواده",
      "rev4.t": "ویزا در همان بار اول تأیید شد. قبل از پرداخت هر پولی دقیق گفتند چه اسنادی کم است — این صداقت در این کار کمیاب است.",
      "rev4.c": "کابل · ویزای امارات",
      "rev5.t": "سه روز بامیان و بند امیر، همه‌چیز تا آخرین مجوز هماهنگ بود. قیمت منصفانه، اقامتگاه تمیز، هیچ سورپرایزی.",
      "rev5.c": "کابل · تور داخلی",

      "sec.contact.kicker": "مراجعه یا نوشتن", "sec.contact.title": "دفتر کابل ما",
      "sec.contact.sub": "در جاده میوند تشریف بیاورید، با هر کدام از چهار خط ما تماس بگیرید، یا فرم زیر را بفرستید — مستقیم در واتس‌اپ ما می‌رسد.",
      "c.address": "دفتر مرکزی", "c.phone": "تلفن و واتس‌اپ", "c.email": "ایمیل", "c.social": "فیس‌بوک",
      "c.formKicker": "درخواست مستقیم", "c.formTitle": "سفر خود را برای ما بفرستید",
      "c.formSub": "معمولاً در ساعات کابل ظرف چند دقیقه در واتس‌اپ پاسخ می‌دهیم.",
      "c.name": "نام کامل", "c.namePh": "مثلاً احمد ولی",
      "c.phoneF": "شماره تلفن", "c.phonePh": "+93 7XX XXX XXX",
      "c.service": "خدمت مورد نیاز",
      "c.s1": "بلیط هواپیما", "c.s2": "پروسه ویزا", "c.s3": "پکیج حج / عمره",
      "c.s4": "هتل و ترانسفر", "c.s5": "تور افغانستان", "c.s6": "بیمه / بار هوایی",
      "c.msg": "پیام شما", "c.msgPh": "تاریخ، مسیر، تعداد مسافران…",
      "c.send": "ارسال در واتس‌اپ", "c.privacy": "اطلاعات شما فقط برای پاسخ به درخواستتان استفاده می‌شود.",

      "f.bio": "دفتر مسافرتی در کابل با بیش از ۱۵ سال تجربه در بلیط، ویزا، حج و عمره و تور. بیش از ۲۵,۰۰۰ مسافر از دروازه ما رفته‌اند — و همه شماره واتس‌اپ ما را داشته‌اند.",
      "f.links": "لینک‌های سریع", "f.office": "دفتر کابل",
      "f.hours": "۷ روز هفته · واتس‌اپ ۲۴ ساعته پاسخ می‌دهد",
      "f.copy": "© ۲۰۲۶ شرکت سیاحتی المجتبٰی. تمام حقوق محفوظ است.",
      "f.credit": "Developed by: M Khalid Zazai 2026 All Rights Reserved.",
      "fab.tip": "با ما گفتگو کنید · ۲۴ ساعته"
    }
  };

  /* =======================================================
     2. VISA REQUIREMENTS DATA
  ======================================================= */
  var VISA = {
    uae: {
      code: "UAE",
      name: { en: "United Arab Emirates (Dubai)", ps: "متحدہ عرب امارات (دبی)", fa: "امارات متحده عربی (دبی)" },
      docs: {
        en: ["Valid passport with 6+ months validity", "Passport-size photo, white background", "Confirmed return ticket & hotel booking", "Proof of sufficient funds (bank statement)"],
        ps: [
          "پاسپورت چې له ۶ میاشتو او زیات اعتبار لري",
          "پاسپورتي انځور، سپین شالید",
          "تایید شوی بېرته د پرواز ټکټ او د هوټل رزرو",
          "د کافي پیسو ثبوت (د بانک اکاونٹ)"
        ],
        fa: ["پاسپورت معتبر با حداقل ۶ ماه اعتبار", "عکس پاسپورتی با پس‌زمینه سفید", "بلیط برگشت و رزرو هتل تأییدشده", "اثبات بودجه کافی (صورت حساب بانکی)"]
      },
      time: { en: "3 – 5 working days", ps: "۳ – ۵ کارۍ ورځې", fa: "۳ تا ۵ روز کاری" },
      stay: { en: "30 days, extendable", ps: "۳۰ ورځې، اوسمهال کېدونکی", fa: "۳۰ روز، قابل تمدید" },
      type: { en: "Tourist / Visit", ps: "ګردشگرۍ / سیر", fa: "توریستی / سیاحتی" }
    },
    pk: {
      code: "PAK",
      name: { en: "Pakistan", ps: "پاکستان", fa: "پاکستان" },
      docs: {
        en: ["Valid passport with 6+ months validity", "CNIC / national ID copy (if held)", "Invitation letter or hotel booking", "Two recent passport photographs"],
        ps: ["پاسپورت له ۶ میاشتو او زیات اعتبار لري", "د قومی شناخت نسخه (که لري)", "د بلندونکی لیک یا د هوټل رزرو", "دوه وړاندې پاسپورتي انځورونه"],
        fa: ["پاسپورت معتبر با حداقل ۶ ماه اعتبار", "رونوشت تذکره (در صورت وجود)", "دعوتنامه یا رزرو هتل", "دو قطعه عکس پاسپورتی اخیر"]
      },
      time: { en: "5 – 7 working days", ps: "۵ – ۷ کارۍ ورځې", fa: "۵ تا ۷ روز کاری" },
      stay: { en: "30 days, single / double entry", ps: "۳۰ ورځې، یو / دواړه داخله", fa: "۳۰ روز، یک‌بار / دوباره ورود" },
      type: { en: "Visit / Business", ps: "سیر / تاجری", fa: "سیاحتی / تجاری" }
    },
    ir: {
      code: "IRN",
      name: { en: "Iran", ps: "ایران", fa: "ایران" },
      docs: {
        en: ["Valid passport with 6+ months validity", "Completed visa application form", "Two passport-size photographs", "Confirmed hotel & return itinerary"],
        ps: ["پاسپورت له ۶ میاشتو او زیات اعتبار لري", "بشپړ شوی د ویزې فورم", "دوه پاسپورتي انځورونه", "د هوټل او بېرته راتلل برنامه تایید شوی"],
        fa: ["پاسپورت معتبر با حداقل ۶ ماه اعتبار", "فورم درخواست ویزا تکمیل‌شده", "دو قطعه عکس پاسپورتی", "رزرو هتل و برنامه برگشت تأییدشده"]
      },
      time: { en: "4 – 6 working days", ps: "۴ – ۶ کارۍ ورځې", fa: "۴ تا ۶ روز کاری" },
      stay: { en: "30 days", ps: "۳۰ ورځې", fa: "۳۰ روز" },
      type: { en: "Tourist", ps: "ګردشګری", fa: "توریستی" }
    },
    tr: {
      code: "TUR",
      name: { en: "Türkiye (Turkey)", ps: "ترکیه", fa: "ترکیه" },
      docs: {
        en: ["Valid passport (e-visa eligible)", "Return ticket & hotel reservation", "Proof of financial means", "Travel insurance for the stay"],
        ps: ["پاسپورت (الکترونیکه ویزا وړ)", "د راتلل ټکټ او د هوټل رزرو", "د پیسو ثبوت", "د پاتې کېدنه لپاره سفری انشرنس"],
        fa: ["پاسپورت معتبر (واجد شرایط ویزای الکترونیکی)", "بلیط برگشت و رزرو هتل", "اثبات تمکن مالی", "بیمه سفر برای مدت اقامت"]
      },
      time: { en: "1 – 3 working days", ps: "۱ – ۳ کارۍ ورځې", fa: "۱ تا ۳ روز کاری" },
      stay: { en: "30 days within 180 days", ps: "په ۱۸۰ ورځو کې ۳۰ ورځې", fa: "۳۰ روز در بازه ۱۸۰ روزه" },
      type: { en: "e-Visa / Tourist", ps: "الکترونیکه ویزا / ګردشګری", fa: "ویزای الکترونیکی / توریستی" }
    },
    sa: {
      code: "SAU",
      name: { en: "Saudi Arabia (Umrah)", ps: "سعودی عربستان (عمره)", fa: "عربستان سعودی (عمره)" },
      docs: {
        en: ["Passport valid for 6+ months", "Vaccination certificate (Meningitis / COVID)", "Confirmed Umrah package booking", "Mahram details for female travelers"],
        ps: ["پاسپورت له ۶ میاشتو اعتبار لري", "د واکسین شهادت‌نامه", "د عمره پکیج تایید شوی", "د ښوو مسافرو لپاره محرم معلومات"],
        fa: ["پاسپورت با حداقل ۶ ماه اعتبار", "گواهی واکسیناسیون (مننژیت / کووید)", "رزرو تأییدشده پکیج عمره", "مشخصات محرم برای مسافران زن"]
      },
      time: { en: "7 – 10 working days", ps: "۷ – ۱۰ کارۍ ورځې", fa: "۷ تا ۱۰ روز کاری" },
      stay: { en: "Up to 30 days (Umrah visa)", ps: "تر ۳۰ ورځو (عمره ویزا)", fa: "تا ۳۰ روز (ویزای عمره)" },
      type: { en: "Umrah", ps: "عمره", fa: "عمره" }
    },
    in: {
      code: "IND",
      name: { en: "India (Medical / Visit)", ps: "هند (طبي / سیر)", fa: "هند (پزشکی / سیاحتی)" },
      docs: {
        en: ["Passport valid for 6+ months", "Hospital invitation / appointment letter", "Passport-size photos & ID proof", "Sufficient funds / sponsor details"],
        ps: ["پاسپورت له ۶ میاشتو اعتبار لري", "د روغتیاخانې بلندونکی لیک", "پاسپورتي انځورونه او شناخت", "کافی پیسې / د ملګري معلومات"],
        fa: ["پاسپورت با حداقل ۶ ماه اعتبار", "دعوتنامه یا نوبت بیمارستان", "عکس پاسپورتی و مدرک شناسایی", "تمکن مالی کافی / مشخصات اسپانسر"]
      },
      time: { en: "5 – 10 working days", ps: "۵ – ۱۰ کارۍ ورځې", fa: "۵ تا ۱۰ روز کاری" },
      stay: { en: "60 days (medical)", ps: "۶۰ ورځې (طبی)", fa: "۶۰ روز (پزشکی)" },
      type: { en: "Medical / e-Visa", ps: "طبي / الکترونیکه ویزا", fa: "پزشکی / ویزای الکترونیکی" }
    }
  };

  /* =======================================================
     3. STATE + HELPERS
  ======================================================= */
  var lang = "en";
  var lastQuery = null;          // remembered flight query for re-stamping
  var lastCountry = "uae";
  var lastTrip = "round";

  function t(key) {
    var d = I18N[lang] || I18N.en;
    if (d[key] !== undefined) return d[key];
    if (I18N.en[key] !== undefined) return I18N.en[key];
    return key;
  }
  function pick(obj) { return obj[lang] || obj.en; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function waUrl(msg) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg); }

  var MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  function fmtDate(iso) {
    if (!iso) return "—";
    var p = iso.split("-");
    if (p.length !== 3) return iso;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    if (isNaN(d)) return iso;
    return DAYS[d.getDay()] + ", " + d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  }
  function isoOf(date) {
    var m = String(date.getMonth() + 1).padStart(2, "0");
    var d = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + m + "-" + d;
  }

  /* =======================================================
     4. LANGUAGE SWITCHING (auto RTL)
  ======================================================= */
  var TRIP_LABEL = {
    en: { round: "Round Trip", oneway: "One Way", multi: "Multi-City" },
    ps: { round: "راځونکی او تللی", oneway: "یوازې تللی", multi: "څو سفرونه" },
    fa: { round: "رفت و برگشت", oneway: "یک‌طرفه", multi: "چند مقصد" }
  };

  function applyLanguage(next, animate) {
    lang = next;
    var html = document.documentElement;
    var rtl = (lang === "ps" || lang === "fa");
    html.lang = lang;
    html.dir = rtl ? "rtl" : "ltr";

    var run = function () {
      $$("[data-i18n]").forEach(function (el) {
        var k = el.getAttribute("data-i18n");
        if (I18N[lang] && I18N[lang][k] !== undefined) el.textContent = I18N[lang][k];
        else if (I18N.en[k] !== undefined) el.textContent = I18N.en[k];
      });
      $$("[data-i18n-ph]").forEach(function (el) {
        var k = el.getAttribute("data-i18n-ph");
        var v = (I18N[lang] && I18N[lang][k]) || I18N.en[k];
        if (v) el.setAttribute("placeholder", v);
      });
      $$(".langsw-btn").forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-lang") === lang);
      });
      if (lastCountry) renderVisa(lastCountry, false);
      if (lastQuery) renderStub(lastQuery);
      try { localStorage.setItem("am_lang", lang); } catch (e) {}
    };

    if (animate && !reduceMotion) {
      var main = document.querySelector("main");
      if (main) {
        main.style.transition = "opacity .12s linear";
        main.style.opacity = "0.35";
        setTimeout(function () { run(); main.style.opacity = "1"; }, 120);
        return;
      }
    }
    run();
  }

  $$(".langsw-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { applyLanguage(btn.getAttribute("data-lang"), true); });
  });

  /* =======================================================
     5. NAV: mobile menu + active link
  ======================================================= */
  var burger = $("#burger"), navLinks = $("#navLinks");
  if (burger && navLinks) {
    burger.addEventListener("click", function () {
      var open = navLinks.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$(".nav-link, .nav-wa", navLinks).forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        burger.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  var sections = $$("main section[id]");
  if ("IntersectionObserver" in window && sections.length) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        $$(".nav-link").forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { navObs.observe(s); });
  }

  /* =======================================================
     6. FLIGHT INQUIRY WIDGET
  ======================================================= */
  var form = $("#flightForm");
  var fFrom = $("#fFrom"), fTo = $("#fTo"), fDep = $("#fDep"), fRet = $("#fRet"), fPax = $("#fPax");
  var retField = $("#retField"), leg2 = $("#leg2");

  // sensible defaults: departure tomorrow, return +7 days
  var today = new Date();
  var tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  var plus7 = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7);
  if (fDep) { fDep.value = isoOf(tomorrow); fDep.min = isoOf(today); }
  if (fRet) { fRet.value = isoOf(plus7); fRet.min = isoOf(tomorrow); }
  var fDep2 = $("#fDep2");
  if (fDep2) { fDep2.value = isoOf(plus7); fDep2.min = isoOf(today); }

  function setTrip(mode) {
    lastTrip = mode;
    $$(".tab").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-trip") === mode); });

    var showReturn = (mode === "round");
    if (retField) {
      retField.classList.toggle("is-disabled", !showReturn);
      var input = fRet;
      if (input) { input.disabled = !showReturn; if (!showReturn) input.value = ""; else input.value = isoOf(plus7); }
    }
    if (leg2) leg2.hidden = (mode !== "multi");
    if (mode === "multi" && fRet) fRet.disabled = true;
  }

  $$(".tab").forEach(function (b) {
    b.addEventListener("click", function () { setTrip(b.getAttribute("data-trip")); });
  });
  setTrip("round");

  // keep return date >= departure
  if (fDep && fRet) {
    fDep.addEventListener("change", function () {
      fRet.min = fDep.value || isoOf(tomorrow);
      if (fRet.value && fDep.value && fRet.value < fDep.value) fRet.value = fDep.value;
    });
  }

  function readQuery() {
    var q = {
      trip: lastTrip,
      from: fFrom.value, fromLabel: fFrom.options[fFrom.selectedIndex].text,
      to: fTo.value, toLabel: fTo.options[fTo.selectedIndex].text,
      dep: fDep.value,
      ret: (lastTrip === "round" && fRet) ? fRet.value : "",
      pax: fPax.value
    };
    if (lastTrip === "multi") {
      var a = $("#fFrom2"), b = $("#fTo2"), c = $("#fDep2");
      q.leg2 = {
        from: a.value, fromLabel: a.options[a.selectedIndex].text,
        to: b.value, toLabel: b.options[b.selectedIndex].text,
        dep: c.value
      };
    }
    return q;
  }

  function renderStub(q) {
    var stub = $("#passStub");
    if (!stub) return;
    var route = $("#stubRoute");
    if (route) {
      route.innerHTML = "";
      route.appendChild(document.createTextNode(q.from + " "));
      var i = document.createElement("i"); i.className = "fa-solid fa-plane"; route.appendChild(i);
      route.appendChild(document.createTextNode(" " + q.to));
      if (q.leg2) {
        route.appendChild(document.createTextNode("  ·  " + q.leg2.from + " → " + q.leg2.to));
      }
    }
    $("#stubDep").textContent = fmtDate(q.dep) + (q.ret ? "  →  " + fmtDate(q.ret) : "");
    $("#stubPax").textContent = q.pax;
    $("#stubTrip").textContent = (TRIP_LABEL[lang] || TRIP_LABEL.en)[q.trip];

    stub.classList.remove("is-stamped");
    void stub.offsetWidth;              // reflow so the animation restarts
    stub.classList.add("is-stamped");
  }

  function buildFlightMessage(q) {
    var L = TRIP_LABEL[lang] || TRIP_LABEL.en;
    var lines = [];
    lines.push(lang === "en" ? "Hello Al Mujtaba Travels, I would like a flight quote."
      : (lang === "ps" ? "سلام المجتبی سیاحتی شرکت، زه غواړم د پرواز نرخ." : "سلام شرکت سیاحتی المجتبٰی، می‌خواهم قیمت پرواز بگیرم."));
    lines.push("");
    lines.push((lang === "en" ? "Trip: " : (lang === "ps" ? "سفر: " : "نوع سفر: ")) + L[q.trip]);
    lines.push((lang === "en" ? "From: " : (lang === "ps" ? "له: " : "مبدأ: ")) + q.fromLabel);
    lines.push((lang === "en" ? "To: " : (lang === "ps" ? "تر: " : "مقصد: ")) + q.toLabel);
    lines.push((lang === "en" ? "Departure: " : (lang === "ps" ? "د تلل نېټه: " : "تاریخ رفت: ")) + fmtDate(q.dep));
    if (q.ret) lines.push((lang === "en" ? "Return: " : (lang === "ps" ? "د راتلل نېټه: " : "تاریخ برگشت: ")) + fmtDate(q.ret));
    if (q.leg2) lines.push((lang === "en" ? "Second flight: " : (lang === "ps" ? "دویمه پرواز: " : "پرواز دوم: ")) + q.leg2.fromLabel + " → " + q.leg2.toLabel + " · " + fmtDate(q.leg2.dep));
    lines.push((lang === "en" ? "Passengers: " : (lang === "ps" ? "مسافران: " : "مسافران: ")) + q.pax);
    lines.push("");
    lines.push("— Al Mujtaba Travels · +93 786 555 593");
    return lines.join("\n");
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!fFrom.value || !fTo.value || !fDep.value) return;
      if (fFrom.value === fTo.value && lastTrip !== "multi") {
        fTo.focus();
        fTo.closest(".field").querySelector(".control").style.borderColor = "#D99B26";
        return;
      }
      var q = readQuery();
      lastQuery = q;
      renderStub(q);
      window.open(waUrl(buildFlightMessage(q)), "_blank", "noopener");
    });
  }

  /* =======================================================
     7. VISA CHECKER
  ======================================================= */
  function renderVisa(key, animate) {
    var data = VISA[key];
    if (!data) return;
    lastCountry = key;

    $("#visaCountry").textContent = pick(data.name);
    $("#stampCode").textContent = data.code;
    $("#visaTime").textContent = pick(data.time);
    $("#visaStay").textContent = pick(data.stay);
    $("#visaType").textContent = pick(data.type);

    var ul = $("#visaDocs");
    ul.innerHTML = "";
    pick(data.docs).forEach(function (d) {
      var li = document.createElement("li");
      var ic = document.createElement("i"); ic.className = "fa-solid fa-circle-check";
      var sp = document.createElement("span"); sp.textContent = d;
      li.appendChild(ic); li.appendChild(sp); ul.appendChild(li);
    });

    var label = pick(data.name);
    var body = lang === "en" ? "Hello Al Mujtaba Travels, I would like to apply for a " + label + " visa. Please send me the requirements."
      : (lang === "ps" ? "سلام المجتبی سیاحتی شرکت، زه " + label + " ویزا غواړم. مهرباني وی اړین اسناد موږ ته وروستئ."
      : "سلام شرکت سیاحتی المجتبٰی، می‌خواهم برای ویزای " + label + " اقدام کنم. لطفاً شرایط را برایم بفرستید.");
    $("#visaApply").href = waUrl(body);

    $$(".pick").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-country") === key); });

    if (animate !== false) {
      var panel = $("#visaPanel");
      panel.classList.remove("is-in");
      void panel.offsetWidth;
      panel.classList.add("is-in");
    }
  }

  $$(".pick").forEach(function (b) {
    b.addEventListener("click", function () { renderVisa(b.getAttribute("data-country"), true); });
  });

  /* =======================================================
     8. PACKAGE FILTERS + BOOKING MESSAGES
  ======================================================= */
  var PKG_MSG = {
    pkg1: { en: "Executive Umrah Package", ps: "اجرتي عمره پکیج", fa: "پکیج عمره اجرتی", price: "$1,150", days: "10 Days" },
    pkg2: { en: "Dubai Tourist Getaway", ps: "د دبی مسافرت", fa: "تعطیلات دبی", price: "$540", days: "6 Days" },
    pkg3: { en: "Istanbul Cultural Tour", ps: "استانبول کلتوری سیاحت", fa: "تور فرهنگی استانبول", price: "$790", days: "7 Days" },
    pkg4: { en: "Bamyan & Band-e-Amir Escape", ps: "بامیان او بند امیر ځله", fa: "سفر بامیان و بند امیر", price: "$180", days: "3 Days" }
  };

  $$(".pill").forEach(function (p) {
    p.addEventListener("click", function () {
      var f = p.getAttribute("data-filter");
      $$(".pill").forEach(function (x) { x.classList.toggle("is-active", x === p); });
      var shown = 0;
      $$(".pkg").forEach(function (card) {
        var ok = (f === "all" || card.getAttribute("data-cat") === f);
        card.classList.toggle("is-hidden", !ok);
        if (ok) shown++;
      });
      var empty = $("#pkgEmpty");
      if (empty) empty.hidden = shown > 0;
    });
  });

  $$(".pkg-book").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-msg");
      var m = PKG_MSG[k]; if (!m) return;
      var title = m[lang] || m.en;
      var hello = lang === "en" ? "Hello Al Mujtaba Travels, I would like to book:"
        : (lang === "ps" ? "سلام المجتبی سیاحتی شرکت، زه دا بکنګ یوږل کوم:" : "سلام شرکت سیاحتی المجتبٰی، می‌خواهم رزرو کنم:");
      window.open(waUrl(hello + "\n• " + title + " (" + m.days + ")\n• " + (lang === "en" ? "Starting price" : (lang === "ps" ? "پیل نرخ" : "قیمت از")) + ": " + m.price + "\n\n— Al Mujtaba Travels · +93 786 555 593"), "_blank", "noopener");
    });
  });

  /* =======================================================
     9. INQUIRY FORM → WHATSAPP
  ======================================================= */
  var inq = $("#inquiryForm");
  if (inq) {
    inq.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!inq.reportValidity()) return;
      var name = $("#qName").value.trim();
      var phone = $("#qPhone").value.trim();
      var svc = $("#qService");
      var service = svc.options[svc.selectedIndex].text;
      var msg = $("#qMsg").value.trim();
      var head = lang === "en" ? "New inquiry from the website"
        : (lang === "ps" ? "له ویبپاڼې نوی پوښتنه" : "درخواست جدید از وب‌سایت");
      var body = [
        head, "",
        (lang === "en" ? "Name: " : (lang === "ps" ? "نوم: " : "نام: ")) + name,
        (lang === "en" ? "Phone: " : (lang === "ps" ? "ټلیفون: " : "تلفن: ")) + phone,
        (lang === "en" ? "Service: " : (lang === "ps" ? "خدمت: " : "خدمت: ")) + service,
        msg ? (lang === "en" ? "Message: " : (lang === "ps" ? "پیغام: " : "پیام: ")) + msg : "",
        "", "— Al Mujtaba Travels · +93 786 555 593"
      ].filter(Boolean).join("\n");
      window.open(waUrl(body), "_blank", "noopener");
    });
  }

  /* =======================================================
     10. REVEALS + STAT COUNTERS
  ======================================================= */
  if ("IntersectionObserver" in window && !reduceMotion) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e, i) {
        if (!e.isIntersecting) return;
        var el = e.target;
        setTimeout(function () { el.classList.add("is-visible"); }, (i % 4) * 60);
        revObs.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach(function (el) { revObs.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion) { el.textContent = target + suffix; return; }
    var start = null, dur = 1300;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    var cObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        animateCount(e.target);
        cObs.unobserve(e.target);
      });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach(function (el) { cObs.observe(el); });
  } else {
    $$("[data-count]").forEach(function (el) { el.textContent = el.getAttribute("data-count") + (el.getAttribute("data-suffix") || ""); });
  }

  /* =======================================================
     11. BOOT
  ======================================================= */
  var saved = null;
  try { saved = localStorage.getItem("am_lang"); } catch (e) {}
  if (saved && I18N[saved]) applyLanguage(saved, false);
  else applyLanguage("en", false);

  renderVisa("uae", false);
})();
