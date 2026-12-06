/* ══════════════════════════════════════════════════════════
   دربك للنقل — الجافاسكربت المشتركة (css/style.css واحد لكل الصفحات)
   1) ثوابت وأدوات · 2) البيانات · 3) عرض المحتوى (الرئيسية)
   4) الموجّه · 5) فلترة الأسطول · 6) الأسئلة الشائعة
   7) القائمة الجانبية · 8) اللغة · 9) صفحة الحجز
   ══════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════
   دربك للنقل — الجافاسكربت (منظّمة في أقسام)
   1) ثوابت وأدوات · 2) البيانات · 3) عرض المحتوى
   4) الموجّه بين الصفحات · 5) فلترة الأسطول · 6) الأسئلة الشائعة · 7) القائمة الجانبية · 8) اللغة
   ══════════════════════════════════════════════════════════ */

/* ── 1) ثوابت وأدوات ── */
var WA_NUMBER = "966546301944";
function waLink(msg){ return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg); }
var WA_ICON = '<svg viewBox="0 0 24 24" width="17" height="17" style="fill:currentColor;vertical-align:-3px"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.3.8-1.7 1.6-2.4 1.6-.6.1-1.4.2-4.6-1-3.9-1.6-6.4-5.5-6.6-5.8-.2-.3-1.6-2.1-1.6-4s.9-2.8 1.3-3.2c.4-.4.8-.5 1-.5h.8c.2 0 .6-.1.9.7l1.3 3.1c.1.3.1.6-.1.9l-.6.9-.6.6c.7 1.2 1.6 2 2.7 2.6l.9-.9c.3-.3.6-.2.9-.1l3 1.5c.3.2.5.3.6.5 0 .1 0 .7-.4 1.3z"/></svg>';
var ICONS = {
  plane: '<svg class="ic" viewBox="0 0 24 24"><path d="M3 11l18-6-6 16-2.5-6.5L6 12z"/></svg>',
  swap:  '<svg class="ic" viewBox="0 0 24 24"><path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/></svg>',
  pin:   '<svg class="ic" viewBox="0 0 24 24"><path d="M12 21s-7-5.3-7-11a7 7 0 0 1 14 0c0 5.7-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>'
};

/* ── 2) البيانات (نفس بيانات الموقع الأصلي) ── */
var ROUTES = [
  "من مطار جدة إلى مكة والعكس",
  "من جدة إلى مكة والعكس",
  "من مطار الطائف إلى مكة والعكس",
  "من مكة إلى محطة القطار والعكس",
  "من الطائف إلى مكة والعكس",
  "من مطار المدينة إلى مكة والعكس",
  "مسار مخصص"
];

var ROUTES_EN = [
  "From Jeddah Airport to Makkah and back",
  "From Jeddah to Makkah and back",
  "From Taif Airport to Makkah and back",
  "From Makkah to the train station and back",
  "From Taif to Makkah and back",
  "From Madinah Airport to Makkah and back",
  "Custom route"
];
function routeLabel(ar){
  var i = ROUTES.indexOf(ar);
  return i > -1 ? ROUTES_EN[i] : ar;
}

var FLEET = [
  {name:"Toyota Camry 2025",          ar:"تويوتا كامري",   desc:"سيارة فاخرة للأفراد",     cat:"sedan", tag:"سيدان",       img:"assets/camry.jpg"},
  {name:"Land Cruiser 2025",          ar:"لاند كروزر",     desc:"سيارة دفع رباعي فاخرة",   cat:"suv",   tag:"دفع رباعي",   img:"assets/land-cruiser.jpg"},
  {name:"Mercedes S-Class 2025",      ar:"مرسيدس S-Class", desc:"الفخامة القصوى",          cat:"sedan", tag:"سيدان فاخرة", img:"assets/mercedes-s-class.jpg"},
  {name:"Lexus LS 2025",              ar:"لكزس LS",        desc:"سيارة فاخرة مريحة",       cat:"sedan", tag:"سيدان",       img:"assets/lexus-ls.jpg"},
  {name:"Toyota Hiace 2025",          ar:"تويوتا هايس",    desc:"فان للعائلات والمجموعات", cat:"van",   tag:"فان",         img:"assets/hiace.jpg"},
  {name:"GMC Yukon 2025",             ar:"جي إم سي يوكن",  desc:"سيارة عائلية فاخرة",      cat:"suv",   tag:"عائلية",      img:"assets/gmc-yukon.jpg"},
  {name:"Hyundai Staria 2025",        ar:"هيونداي ستاريا", desc:"مساحة واسعة وراحة",       cat:"van",   tag:"فان",         img:"assets/hyundai-staria.jpg"},
  {name:"Ford Taurus 2025",           ar:"فورد توروس",     desc:"سيارة أنيقة ومريحة",      cat:"sedan", tag:"سيدان",       img:"assets/ford-taurus.jpg"},
  {name:"Lexus LX 570 2025",          ar:"لكزس LX 570",    desc:"قمة الفخامة والراحة",     cat:"suv",   tag:"دفع رباعي",   img:"assets/lexus-lx-570.jpg"},
  {name:"Mercedes-Benz V-Class 2025", ar:"مرسيدس V-Class", desc:"فان فاخر للإيجار",        cat:"van",   tag:"فان فاخر",    img:"assets/mercedes-v-class.jpg"},
  {name:"Toyota Crown 2025",          ar:"تويوتا كراون",   desc:"أناقة يابانية",           cat:"sedan", tag:"سيدان",       img:"assets/toyota-crown.jpg"}
];

/* ── 3) عرض المحتوى ── */
if (document.getElementById("routesGrid")) document.getElementById("routesGrid").innerHTML = ROUTES.map(function(r, i){
  var ic = (i === ROUTES.length - 1) ? ICONS.pin : (r.indexOf("مطار") > -1 ? ICONS.plane : ICONS.swap);
  return '<article class="card route">' +
    '<div class="r-top"><span class="icon-box">' + ic + '</span><h3>' + r + '</h3></div>' +
    '<p>سيارة VIP حديثة 2025 مع سائق محترف — السعر متفق عليه مسبقًا.</p>' +
    '<div class="r-actions">' +
      '<a class="r-book" href="book.html?route=' + encodeURIComponent(r) + '">احجز الآن</a>' +
      '<a class="r-wa" target="_blank" rel="noopener" href="' + waLink("مرحبًا، أرغب بحجز رحلة: " + r) + '">واتساب</a>' +
    '</div></article>';
}).join("");

if (document.getElementById("fleetGrid")) document.getElementById("fleetGrid").innerHTML = FLEET.map(function(c){
  return '<article class="card car" data-cat="' + c.cat + '">' +
    '<div class="photo"><img src="' + c.img + '" alt="' + c.ar + ' 2025 — ' + c.desc + '" loading="lazy" /></div>' +
    '<div class="c-body"><span class="c-tag">' + c.tag + '</span>' +
    '<h3>' + c.name + '</h3><p>' + c.desc + ' · مع سائق محترف</p>' +
    '<a class="book-link" href="book.html?car=' + encodeURIComponent(c.name) + '">احجز هذه السيارة ←</a>' +
    '</div></article>';
}).join("");

/* ── 4) الموجّه: الصفحة الرئيسية فقط (#/home) ──
   الحجز صفحة مستقلة حقيقية منفصلة (book.html) تُفتح برابط مباشر من كل أزرار الحجز،
   ورابط الفنادق #/hotels محفوظ لصفحتها المنفصلة القادمة */
var PAGES = {
  home:   {el:"page-home",   title:"دربك للنقل | نقل فاخر جدة مكة المدينة 2025 | سيارات VIP مع سائق",
           desc:"دربك للنقل — خدمة نقل فاخر وآمن بين جدة ومكة والمدينة والطائف والمطارات بسيارات VIP حديثة موديل 2025 وسائقين محترفين. حجز فوري عبر واتساب، خدمة 24/7."},
};
var pendingScroll = "";   /* قسم في الرئيسية مطلوب التمرير إليه بعد فتحها */
var firstRender   = true; /* أول عرض عند فتح الموقع: بدون نقل التركيز */

function currentPage(){
  var h = location.hash.replace(/^#\/?/, "").split("/")[0];
  return PAGES[h] ? h : "home";
}

function renderPage(){
  var name = currentPage();
  Object.keys(PAGES).forEach(function(k){
    var el = document.getElementById(PAGES[k].el);
    if (!el) return;
    var on = (k === name);
    el.classList.toggle("active", on);
    el.hidden = !on;
    el.setAttribute("aria-hidden", on ? "false" : "true");
  });
  document.querySelectorAll("[data-nav]").forEach(function(a){
    a.classList.toggle("on", a.getAttribute("data-nav") === name);
  });
  var en = (typeof currentLang !== "undefined" && currentLang === "en" && typeof PAGES_EN !== "undefined" && PAGES_EN[name]);
  document.title = en ? PAGES_EN[name].title : PAGES[name].title;
  document.getElementById("metaDesc").setAttribute("content", en ? PAGES_EN[name].desc : PAGES[name].desc);
  if (name === "home" && pendingScroll) {
    var target = document.getElementById(pendingScroll);
    pendingScroll = "";
    if (target) { target.scrollIntoView({behavior:"smooth"}); return; }
  }
  window.scrollTo(0, 0);
  if (!firstRender) {
    var pageEl = document.getElementById(PAGES[name].el);
    var title = pageEl.querySelector(".page-title");
    if (title) title.focus({preventScroll:true});
  }
  firstRender = false;
}

window.addEventListener("hashchange", renderPage);

/* روابط أقسام الرئيسية: تمرير داخل الصفحة إن وُجد القسم،
   وإلا الانتقال إلى index.html#القسم */
document.querySelectorAll("[data-scroll]").forEach(function(a){
  a.addEventListener("click", function(e){
    e.preventDefault();
    var id = a.getAttribute("data-scroll");
    var target = document.getElementById(id);
    if (target) { target.scrollIntoView({behavior:"smooth"}); return; }
    location.href = "index.html#" + id;
  });
});

/* ── 5) فلترة الأسطول ── */
var filterBtns = document.querySelectorAll(".filters button");
filterBtns.forEach(function(btn){
  btn.addEventListener("click", function(){
    filterBtns.forEach(function(b){ b.classList.remove("on"); });
    btn.classList.add("on");
    var f = btn.getAttribute("data-filter");
    document.querySelectorAll(".car").forEach(function(card){
      card.classList.toggle("hide", f !== "all" && card.getAttribute("data-cat") !== f);
    });
  });
});

/* ── 6) الأسئلة الشائعة: سؤال واحد مفتوح فقط في كل مرة ── */
var faqItems = document.querySelectorAll(".faq details");
faqItems.forEach(function(item){
  item.addEventListener("toggle", function(){
    if (!item.open) return;
    faqItems.forEach(function(other){
      if (other !== item) other.open = false;
    });
  });
});

/* ── 7) القائمة الجانبية: فتح وإغلاق ── */
var drawer    = document.getElementById("sideDrawer");
var overlay   = document.getElementById("drawerOverlay");
var menuBtn   = document.getElementById("menuBtn");
var drawerBtn = document.getElementById("drawerClose");
function setDrawer(open){
  drawer.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
  drawer.setAttribute("aria-hidden", open ? "false" : "true");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  document.body.style.overflow = open ? "hidden" : "";
  if (open) drawerBtn.focus(); else menuBtn.focus();
}
if (menuBtn) menuBtn.addEventListener("click", function(){ setDrawer(true); });
drawerBtn.addEventListener("click", function(){ setDrawer(false); });
overlay.addEventListener("click", function(){ setDrawer(false); });
document.addEventListener("keydown", function(e){ if (e.key === "Escape") setDrawer(false); });
drawer.querySelectorAll("a").forEach(function(a){
  a.addEventListener("click", function(){ setDrawer(false); });
});

/* ── 8) زر تغيير اللغة: عربي ⇄ English ──
   يبدّل اتجاه الصفحة (RTL/LTR) ونصوص الواجهة كلها عبر قاموس ترجمة،
   دون تغيير بيانات التواصل أو أسماء المسارات والسيارات. */
var currentLang = "ar";
var PAGES_EN = {
  home:   {title:"Darbak Transport | Luxury Transport Jeddah Makkah Madinah 2025 | VIP Cars with Driver",
           desc:"Darbak Transport — luxury, safe transport between Jeddah, Makkah, Madinah, Taif and the airports in modern 2025 VIP cars with professional drivers. Instant booking via WhatsApp, 24/7 service."},
};
var I18N = {
  "من 127 مراجعة":"from 127 reviews",
  "دربك للنقل":"Darbak Transport",
  "رحلتك معنا.. أمان وفخامة":"Your journey with us.. safety & luxury",
  "اختر وجهتك من القائمة":"Choose your destination",
  "الرئيسية":"Home","الحجوزات":"Bookings","من نحن":"About Us","لماذا نحن":"Why Us",
  "الأسطول":"Fleet","فنادق":"Hotels","خدمات الحج":"Hajj Services","الأسئلة":"FAQ",
  "احجز الآن":"Book Now","الحجز":"Booking",
  "أسطول حديث موديل 2025 · خدمة 24/7":"Modern 2025 fleet · 24/7 service",
  "دربك للنقل — النقل الفاخر بين":"Darbak — luxury transport between",
  "جدة ومكة والمدينة":"Jeddah, Makkah & Madinah",
  "الفاخرة":"Luxury","مكة والمدينة":"Makkah & Madinah",
  "رحلتك تبدأ بأمان تام ورفاهية لا مثيل لها":"Your journey begins in total safety and unmatched luxury",
  "جدة • مكة • المدينة • المطارات":"Jeddah • Makkah • Madinah • Airports",
  "واتساب مباشر":"Direct WhatsApp","واتساب":"WhatsApp","احجز":"Book",
  "تقييم العملاء":"Customer rating","مراجعة موثقة":"Verified reviews",
  "موديلات الأسطول":"Fleet models","خدمة على مدار الساعة":"Round-the-clock service",
  "احجز رحلتك الآن":"Book Your Trip Now","احجز رحلتك":"Book Your Trip",
  "مسارات يومية بين المدن والمطارات بأسعار متفق عليها مسبقًا وبدون أي رسوم مخفية.":"Daily routes between cities and airports at pre-agreed prices, with no hidden fees.",
  "لماذا تختار دربك؟":"Why Choose Darbak?",
  "اختر دربك لتجربة نقل لا مثيل لها تجمع بين الأمان التام، الفخامة، والالتزام بالمواعيد. مع أسطولنا الحديث 2025، سائقينا المحترفين، وخدمة العملاء 24/7.":"Choose Darbak for an unmatched transport experience combining total safety, luxury and punctuality — with our modern 2025 fleet, professional drivers and 24/7 customer service.",
  "أسطول سيارات فاخرة حديثة موديل 2025":"Modern luxury fleet — 2025 models",
  "أمان وخصوصية تامة مع ضمان السلامة":"Total safety and privacy, guaranteed",
  "واي فاي مجاني + مشروبات باردة":"Free Wi-Fi + cold drinks",
  "سائقون محترفون مع خبرة طويلة":"Professional, highly experienced drivers",
  "خدمة عملاء 24/7 متاحة دائمًا":"24/7 customer service, always available",
  "تعريف بخدمة دربك":"About the Darbak Service",
  "دربك هي شركة نقل بري فاخر سعودية 100%، مخصصة لتقديم خدمة استثنائية للحجاج والمعتمرين وزوار المملكة.":"Darbak is a 100% Saudi luxury ground-transport company dedicated to exceptional service for pilgrims, Umrah visitors and guests of the Kingdom.",
  "نغطي جميع المسارات الرئيسية بأسطول حديث ومريح مع سائقين محترفين:":"We cover all main routes with a modern, comfortable fleet and professional drivers:",
  "جدة ↔ مكة ↔ المدينة ↔ الطائف ↔ المطارات":"Jeddah ↔ Makkah ↔ Madinah ↔ Taif ↔ Airports",
  "أسطولنا الفاخر 2025":"Our Luxury 2025 Fleet",
  "إحدى عشرة سيارة حديثة، مكيفة بالكامل ونظيفة، مريحة للرحلات الطويلة والقصيرة — اختر ما يناسب رحلتك.":"Eleven modern cars — fully air-conditioned, spotless and comfortable for long and short trips. Pick what suits your journey.",
  "الكل":"All","سيدان":"Sedan","دفع رباعي":"SUV","فان وعائلية":"Vans & Family",
  "خدماتنا للحجاج والمعتمرين":"Our Services for Pilgrims & Umrah Visitors",
  "راحتكم وطمأنينتكم أولويتنا في كل رحلة بين الحرمين الشريفين.":"Your comfort and peace of mind are our priority on every trip between the Two Holy Mosques.",
  "واي فاي + مشروبات":"Wi-Fi + Drinks",
  "اتصال مجاني بالإنترنت ومشروبات باردة طوال الرحلة.":"Free internet and cold drinks throughout the trip.",
  "نقل من وإلى الحرمين":"Transfers to & from the Two Holy Mosques",
  "توصيل مباشر من باب الفندق إلى الحرم المكي والمسجد النبوي وبالعكس.":"Direct rides from your hotel door to the Grand Mosque and the Prophet's Mosque, and back.",
  "متابعة الرحلات الجوية":"Flight Tracking",
  "نتابع رحلتك لحظة بلحظة وننتظرك مهما طال التأخير بدون رسوم إضافية.":"We track your flight in real time and wait for you, however long the delay, at no extra charge.",
  "حجز فنادق مكة والمدينة":"Makkah & Madinah Hotel Booking",
  "فنادق مختارة بعناية قرب الحرمين، وحجز مباشر عبر واتساب.":"Carefully selected hotels near the Two Holy Mosques, booked directly via WhatsApp.",
  "عندك سؤال؟":"Have a Question?",
  "هل تنتظرون في حال تأخر الرحلة؟":"Do you wait if my flight is delayed?",
  "نعم، نتابع الرحلات الجوية لحظة بلحظة وننتظرك مهما طال التأخير بدون أي رسوم إضافية.":"Yes — we track flights in real time and wait for you, however long the delay, with no extra fees.",
  "هل الأسعار ثابتة؟":"Are prices fixed?",
  "نعم، السعر يتم الاتفاق عليه مسبقًا ولا توجد أي رسوم مخفية.":"Yes — the price is agreed in advance and there are no hidden fees.",
  "هل السيارات حديثة ومريحة؟":"Are the cars modern and comfortable?",
  "جميع سياراتنا حديثة موديل 2025، مكيفة بالكامل، نظيفة، ومريحة لرحلات طويلة وقصيرة.":"All our cars are modern 2025 models — fully air-conditioned, clean and comfortable for long and short trips.",
  "هل يمكن الحجز ذهاب وعودة؟":"Can I book a round trip?",
  "نعم، يمكن حجز ذهاب وعودة وبسعر أفضل.":"Yes — round trips can be booked at a better price.",
  "هل الخدمة متوفرة 24 ساعة؟":"Is the service available 24 hours?",
  "نعم، خدماتنا متوفرة على مدار 24 ساعة طوال أيام الأسبوع.":"Yes — our services are available 24 hours a day, 7 days a week.",
  "خدمة نقل آمنة ومريحة بين المدن والمطارات — عبّئ النموذج وسيصلك تأكيد الحجز عبر واتساب.":"Safe, comfortable transport between cities and airports — fill in the form and your booking confirmation will reach you on WhatsApp.",
  "عبّئ بيانات الرحلة":"Fill in the trip details",
  "الاسم والجوال ومدينتا الانطلاق والوصول والتاريخ والوقت.":"Name, mobile, departure and arrival cities, date and time.",
  "أرسل عبر واتساب":"Send via WhatsApp",
  "يُفتح واتساب برسالة جاهزة فيها كل تفاصيل حجزك.":"WhatsApp opens with a ready message containing all your booking details.",
  "استلم التأكيد والسعر":"Receive confirmation & price",
  "نرد عليك بالتأكيد والسعر المتفق عليه مسبقًا — بدون رسوم مخفية.":"We reply with confirmation and the pre-agreed price — no hidden fees.",
  "الاسم الكامل":"Full name","رقم الجوال":"Mobile number","من مدينة":"From city","إلى مدينة":"To city",
  "تاريخ الرحلة":"Trip date","وقت الرحلة":"Trip time","عدد المسافرين":"Passengers",
  "نوع السيارة":"Car type","نوع الرحلة":"Trip type",
  "بياناتك":"Your details","تفاصيل الرحلة":"Trip details",
  "ملخص رحلتك":"Your trip summary",
  "اختر المدينة":"Choose a city","الرياض":"Riyadh","جدة":"Jeddah","مكة المكرمة":"Makkah",
  "المدينة المنورة":"Madinah","الطائف":"Taif","مطار جدة":"Jeddah Airport",
  "مطار المدينة":"Madinah Airport","مطار الطائف":"Taif Airport","اختر السيارة":"Choose a car",
  "1 شخص":"1 person","2 شخص":"2 people","3 أشخاص":"3 people","4 أشخاص":"4 people",
  "5 أشخاص":"5 people","6+ أشخاص":"6+ people","رحلة فردية":"Private trip","رحلة جماعية":"Group trip",
  "فضلاً أكمل الحقول الأساسية: الاسم، رقم الجوال، مدينة الانطلاق والوصول، وتاريخ ووقت الرحلة.":"Please complete the required fields: name, mobile number, departure and arrival cities, and trip date and time.",
  "إرسال الحجز عبر واتساب":"Send booking via WhatsApp",
  "السعر يُتفق عليه مسبقًا قبل الرحلة — لا توجد أي رسوم مخفية. يمكن حجز ذهاب وعودة بسعر أفضل.":"The price is agreed before the trip — no hidden fees. Round trips can be booked at a better price.",
  "→ العودة إلى الرئيسية":"→ Back to Home",
  "فنادق مكة المكرمة":"Makkah Hotels","فنادق المدينة المنورة":"Madinah Hotels",
  "فنادق مختارة بعناية قرب الحرمين الشريفين — حجز مباشر عبر واتساب، راحة وطمأنينة.":"Carefully selected hotels near the Two Holy Mosques — direct booking via WhatsApp, comfort and peace of mind.",
  "تحتاج نقلًا من المطار إلى فندقك؟":"Need a ride from the airport to your hotel?",
  "نوفر توصيلًا مباشرًا من المطار إلى باب الفندق في مكة والمدينة بسيارات VIP حديثة 2025.":"We provide direct airport-to-hotel-door rides in Makkah and Madinah in modern 2025 VIP cars.",
  "احجز رحلة النقل":"Book a transfer","استفسر عبر واتساب":"Ask on WhatsApp",
  "صفحات الموقع":"Site Pages","صفحة الحجز":"Booking Page","صفحة الفنادق":"Hotels Page","تواصل معنا":"Contact Us",
  "خدمات النقل الفاخر والآمن في المملكة العربية السعودية — سيارات VIP حديثة 2025 مع سائقين محترفين.":"Luxury, safe transport services in Saudi Arabia — modern 2025 VIP cars with professional drivers.",
  "★ 4.8 من 127 مراجعة":"★ 4.8 from 127 reviews",
  "دعم 24 ساعة يوميًا":"24/7 support",
  "© 2025 دربك — جميع الحقوق محفوظة | رقم السجل التجاري: 4031312950":"© 2025 Darbak — All rights reserved | Commercial Registration: 4031312950",
  "سيارة VIP حديثة 2025 مع سائق محترف — السعر متفق عليه مسبقًا.":"Modern 2025 VIP car with a professional driver — price agreed in advance.",
  "أقسام الموقع":"Site sections",
  "تواصل معنا":"Contact us",
  "فنادق مكة والمدينة":"Makkah & Madinah Hotels",
  "حجز مباشر عبر واتساب – راحة وطمأنينة":"Direct WhatsApp booking — comfort and peace of mind",
  "فنادق مكة المكرمة":"Makkah Hotels",
  "فنادق المدينة المنورة":"Madinah Hotels",
  "فندق فيرمونت برج الساعة":"Fairmont Makkah Clock Royal Tower",
  "فندق بولمان زمزم مكة":"Pullman ZamZam Makkah",
  "غرفة إطلالة على الكعبة":"Kaaba-View Room",
  "فندق هيلتون المدينة":"Hilton Madinah",
  "سوفيتيل شهد المدينة":"Sofitel Shahd Al Madinah",
  "دار التقوى":"Dar Al Taqwa",
  "حجز واتساب":"WhatsApp Booking",
  "احجز النقل":"Book transfer",
  "إقامة فاخرة بجوار الحرم":"Luxury stay next to the Haram",
  "احجز هذا الفندق":"Book This Hotel",
  /* عناوين المسارات (تظهر في بطاقات الرئيسية) */
  "من مطار جدة إلى مكة والعكس":"From Jeddah Airport to Makkah and back",
  "من جدة إلى مكة والعكس":"From Jeddah to Makkah and back",
  "من مطار الطائف إلى مكة والعكس":"From Taif Airport to Makkah and back",
  "من مكة إلى محطة القطار والعكس":"From Makkah to the train station and back",
  "من الطائف إلى مكة والعكس":"From Taif to Makkah and back",
  "من مطار المدينة إلى مكة والعكس":"From Madinah Airport to Makkah and back",
  "مسار مخصص":"Custom route",
  /* أوصاف الأسطول + «مع سائق محترف» + زر «احجز هذه السيارة» + الوسوم */
  "سيارة فاخرة للأفراد · مع سائق محترف":"A luxury car for individuals · with a professional driver",
  "سيارة دفع رباعي فاخرة · مع سائق محترف":"A luxury SUV · with a professional driver",
  "الفخامة القصوى · مع سائق محترف":"Ultimate luxury · with a professional driver",
  "سيارة فاخرة مريحة · مع سائق محترف":"A comfortable luxury car · with a professional driver",
  "فان للعائلات والمجموعات · مع سائق محترف":"A van for families and groups · with a professional driver",
  "سيارة عائلية فاخرة · مع سائق محترف":"A luxury family car · with a professional driver",
  "مساحة واسعة وراحة · مع سائق محترف":"Spacious and comfortable · with a professional driver",
  "سيارة أنيقة ومريحة · مع سائق محترف":"An elegant, comfortable car · with a professional driver",
  "قمة الفخامة والراحة · مع سائق محترف":"The peak of luxury and comfort · with a professional driver",
  "فان فاخر للإيجار · مع سائق محترف":"A luxury van for hire · with a professional driver",
  "أناقة يابانية · مع سائق محترف":"Japanese elegance · with a professional driver",
  "فان":"Van","عائلية":"Family","سيدان فاخرة":"Luxury sedan","فان فاخر":"Luxury van",
  "احجز هذه السيارة ←":"Book this car →",
  /* كلمة الفنادق في القائمة الجانبية والتذييل ومسار التنقل */
  "الفنادق":"Hotels",
  /* أسماء الفنادق الستة الجديدة + أوصاف الفنادق الاثني عشر */
  "فندق سويس أوتيل مكة":"Swissôtel Makkah Hotel",
  "فندق خمس نجوم في أبراج البيت بإطلالة على الحرم وخدمة راقية.":"A five-star hotel in Abraj Al Bait with Haram views and refined service.",
  "فندق رافلز مكة بالاس":"Raffles Makkah Palace Hotel",
  "أجنحة فاخرة بإطلالة على الحرم في أبراج البيت.":"Luxury suites with Haram views in Abraj Al Bait.",
  "فندق حياة ريجنسي مكة جبل عمر":"Jabal Omar Hyatt Regency Makkah Hotel",
  "فندق عصري في مشروع جبل عمر قريب من الحرم المكي.":"A modern hotel in the Jabal Omar project, close to the Grand Mosque.",
  "فندق بولمان زمزم المدينة":"Pullman ZamZam Madinah Hotel",
  "فندق خمس نجوم بواجهة زجاجية أنيقة قرب المسجد النبوي.":"A five-star hotel with an elegant glass façade near the Prophet's Mosque.",
  "فندق دار الإيمان إنتركونتيننتال":"InterContinental Dar Al Iman Hotel",
  "فندق خمس نجوم أمام المسجد النبوي مباشرة.":"A five-star hotel directly in front of the Prophet's Mosque.",
  "فندق أنوار المدينة موفنبيك":"Anwar Al Madinah Mövenpick Hotel",
  "فندق فاخر في الساحة الشمالية للمسجد النبوي.":"A luxury hotel in the northern courtyard of the Prophet's Mosque.",
  "إقامة فاخرة في برج الساعة بجوار الحرم المكي مباشرة.":"A luxurious stay in the Clock Tower, right next to the Grand Mosque.",
  "فندق خمس نجوم بإطلالة على الحرم، خطوات من بوابة الملك عبدالعزيز.":"A five-star hotel overlooking the Haram, steps from King Abdulaziz Gate.",
  "غرفة بإطلالة مباشرة على الكعبة المشرفة في فندق فيرمونت مكة.":"A room with a direct view of the Holy Kaaba at Fairmont Makkah.",
  "إقامة راقية بجوار المسجد النبوي الشريف.":"An elegant stay next to the Prophet's Mosque.",
  "فندق فاخر على بعد خطوات من المسجد النبوي.":"A luxury hotel steps from the Prophet's Mosque.",
  "فندق مميز بإطلالة على الحرم النبوي وخدمة راقية.":"A distinctive hotel with views of the Prophet's Mosque and refined service.",
  /* مسافات الفنادق تحت أسمائها */
  "بجوار الحرم مباشرة":"Right next to the Haram",
  "خطوات من بوابة الملك عبدالعزيز":"Steps from King Abdulaziz Gate",
  "إطلالة مباشرة على الكعبة":"Direct view of the Kaaba",
  "إطلالة على الحرم":"Haram view",
  "دقائق من الحرم":"Minutes from the Haram",
  "بجوار المسجد النبوي":"Next to the Prophet's Mosque",
  "خطوات من المسجد النبوي":"Steps from the Prophet's Mosque",
  "إطلالة على الحرم النبوي":"View of the Prophet's Mosque",
  "أمام المسجد النبوي":"In front of the Prophet's Mosque",
};
var I18N_REV = {};
Object.keys(I18N).forEach(function(k){ I18N_REV[I18N[k]] = k; });

function swapTexts(dict){
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(function(n){
    var key = n.nodeValue.trim();
    if (dict[key]) n.nodeValue = dict[key];
  });
}
function applyLang(lang){
  if (lang === currentLang) return;
  swapTexts(lang === "en" ? I18N : I18N_REV);
  currentLang = lang;
  document.documentElement.lang = (lang === "en") ? "en" : "ar";
  document.documentElement.dir  = (lang === "en") ? "ltr" : "rtl";
  document.getElementById("langLabel").textContent = (lang === "en") ? "عربي" : "EN";
  document.getElementById("langToggle").setAttribute("aria-label",
    (lang === "en") ? "التبديل إلى العربية" : "Switch language to English");
  var fNameEl = document.getElementById("fName");
  if (fNameEl) fNameEl.setAttribute("placeholder",
    (lang === "en") ? "e.g. Mohammed Abdullah" : "مثال: محمد عبدالله");
  if (document.getElementById("page-home")) {
    var name = currentPage();
    document.title = (lang === "en") ? PAGES_EN[name].title : PAGES[name].title;
    document.getElementById("metaDesc").setAttribute("content",
      (lang === "en") ? PAGES_EN[name].desc : PAGES[name].desc);
  }
  /* صفحة الحجز: ترجمة شريط المسار المختار وملخص الرحلة مع اللغة */
  if (typeof window.setRouteChip === "function") window.setRouteChip();
  if (typeof window.updateBookSummary === "function") window.updateBookSummary();
}
var _lt = document.getElementById("langToggle");
if (_lt) _lt.addEventListener("click", function(){
  applyLang(currentLang === "ar" ? "en" : "ar");
});

/* تشغيل الموجّه عند فتح الصفحة */
renderPage();

/* يعمل هذا القسم فقط في book.html */
(function(){
  if (!document.getElementById("bookForm")) return;
/* ── 9) صفحة الحجز: قائمة السيارات · تعبئة الاختيار القادم من الرئيسية (route/car) · إرسال الحجز عبر واتساب ── */

var CARS = ["Toyota Camry 2025","Land Cruiser 2025","Mercedes S-Class 2025","Lexus LS 2025","Toyota Hiace 2025","GMC Yukon 2025","Hyundai Staria 2025","Ford Taurus 2025","Lexus LX 570 2025","Mercedes-Benz V-Class 2025","Toyota Crown 2025"];
var carSel = document.getElementById("fCar");
carSel.innerHTML = '<option value="">اختر السيارة</option>' + CARS.map(function(c){ return '<option>' + c + '</option>'; }).join("");

var params = new URLSearchParams(location.search);
var route = params.get("route") || "";
var car = params.get("car") || "";
function setRouteChip(){
  if (!route) return;
  var chip = document.getElementById("routeChip");
  chip.textContent = (currentLang === "en" ? "Selected route from the homepage: " : "المسار المختار من الرئيسية: ")
    + (currentLang === "en" ? routeLabel(route) : route);
  chip.classList.add("show");
}
if (route) setRouteChip();
window.setRouteChip = setRouteChip;
if (car) carSel.value = car;

/* صورة السيارة أعلى النموذج + ملخص الرحلة المباشر — صور الأسطول الموجودة فقط */
var bookImg = document.getElementById("bookCarImg");
function carImgFor(name){
  var found = null;
  FLEET.forEach(function(c){ if (c.name === name) found = c; });
  return found ? found.img : "assets/mercedes-s-class.jpg";
}
function updateBookPhoto(){
  if (!bookImg) return;
  var v = carSel.value;
  bookImg.src = carImgFor(v);
  bookImg.alt = (v || "مرسيدس S-Class 2025") + " — سيارة فاخرة للحجز مع دربك";
}
var sumIds = {sumFrom:"fFrom", sumTo:"fTo", sumDate:"fDate", sumTime:"fTime", sumCar:"fCar", sumPax:"fPax"};
function updateSummary(){
  Object.keys(sumIds).forEach(function(sumId){
    var el = document.getElementById(sumId);
    var src = document.getElementById(sumIds[sumId]);
    if (el && src) el.textContent = src.value ? (currentLang === "en" ? (I18N[src.value] || src.value) : src.value) : "—";
  });
}
window.updateBookSummary = updateSummary;
["fFrom","fTo","fDate","fTime","fCar","fPax"].forEach(function(id){
  var el = document.getElementById(id);
  if (el) el.addEventListener("change", function(){ updateSummary(); updateBookPhoto(); });
});
updateSummary();
updateBookPhoto();

document.getElementById("bookForm").addEventListener("submit", function(e){
  e.preventDefault();
  var v = function(id){ return document.getElementById(id).value.trim(); };
  var name = v("fName"), phone = v("fPhone"), from = v("fFrom"), to = v("fTo"),
      date = v("fDate"), time = v("fTime"), pax = v("fPax"), carVal = v("fCar"), type = v("fType");
  var err = document.getElementById("formErr");
  if (!name || !phone || !from || !to || !date || !time) {
    err.style.display = "block";
    err.scrollIntoView({behavior:"smooth", block:"center"});
    return;
  }
  err.style.display = "none";
  var lines = [
    "طلب حجز جديد — دربك للنقل",
    "——————————",
    "الاسم الكامل: " + name,
    "رقم الجوال: " + phone,
    "من مدينة: " + from,
    "إلى مدينة: " + to,
    "تاريخ الرحلة: " + date,
    "وقت الرحلة: " + time,
    "عدد المسافرين: " + pax,
    "نوع السيارة: " + (carVal || "غير محدد"),
    "نوع الرحلة: " + type
  ];
  if (route) lines.push("المسار المطلوب: " + route);
  window.open(waLink(lines.join("\n")), "_blank");
});
})();
