const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

let data;
let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar';
let activeFilter = 'all';
let activeReelFilter = 'all';
let activeVariant = 'A';
let lastZoomTrigger = null;
let lastVideoTrigger = null;

const escapeHtml = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const text = (value) =>
  typeof value === 'object' && value !== null ? (value[lang] || value.ar || '') : (value ?? '');

const formatNumber = (value, decimals = 0) =>
  new Intl.NumberFormat('en-US', {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals
  }).format(Number(value));

const formatMoney = (value, currency = 'EGP') =>
  `<bdi>${formatNumber(value, 2)} ${escapeHtml(currency)}</bdi>`;

function formatDate(iso) {
  if (!iso || typeof iso !== 'string') return '';
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3) return iso;
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(date);
}

function formatPeriod(period) {
  if (!period) return '';
  if (period.length === 4) {
    return `${formatDate(period[0])} – ${formatDate(period[1])} / ${formatDate(period[2])} – ${formatDate(period[3])}`;
  }
  return `${formatDate(period[0])} – ${formatDate(period[1])}`;
}

const copy = {
  ar: {
    skip: 'تخطّ إلى المحتوى',
    navResults: 'النتائج',
    navCases: 'الحالات',
    navCampaigns: 'الحملات',
    navPlans: 'الخطط',
    navWork: 'الريلز',
    navContact: 'التواصل',
    identityName: 'أحمد جابر',
    role: 'ميديا باير',
    brandAria: 'أحمد جابر - الرئيسية',
    mainNavAria: 'التنقل الرئيسي',
    filtersAria: 'تصفية الحالات',
    abAria: 'مقارنة نسختي العنوان',
    focusAria: 'توزيع التركيز المهني',
    allocationBarAria: '70% إدارة حملات وأداء، 20% إنتاج إعلاني، 10% صفحات هبوط وتتبع',
    mobileCtaAria: 'وصول سريع',
    lightboxAria: 'عرض الصورة بالحجم الكامل',
    heroBadge: 'مصر والخليج',
    heroTitle: 'إدارة الحملات الإعلانية<br>وتحليل الأداء',
    heroIntro: 'أدير حملات الإعلانات في مصر والخليج. أختبر الرسالة وصفحة الهبوط، وأتابع مع فريق المبيعات ما يحدث بعد أول تواصل.',
    viewResults: 'استعرض نتائج الحملات',
    discuss: 'ناقش حملتك معي',
    heroMetaExp: '+4 سنوات خبرة رقمية',
    portraitRole: 'ميديا باير · أسيوط، مصر',
    heroQuestionLabel: 'سؤال من الشغل',
    heroQuestion: 'الحملة الأولى أقل تكلفة، والثالثة جلبت 73% من المحادثات. أين أزيد الميزانية؟',
    heroQuestionCta: 'اقرأ الإجابة في دراسة الجيزاوي',
    resultsEyebrow: 'نتائج قابلة للفحص',
    resultsTitle: 'ماذا تغيّر بعد قرار الإعلان؟',
    resultsNote: 'ثلاث عينات موثّقة منفصلة — كل رقم يرتبط بدراسته ونطاقه الزمني دون دمج أو تحويل عملات.',
    qelaaResult: 'تسجيل اهتمام في نموذج ميتا',
    qelaaScope: 'قلاع، قطعة 45، 8 نوفمبر – 7 ديسمبر 2026',
    qelaaCost: 'متوسط <bdi>110.08 EGP</bdi> للتسجيل',
    gezawyResult: 'بداية محادثة',
    gezawyScope: 'الجيزاوي، أكتوبر 2026، ثلاث حملات',
    gezawyCost: 'متوسط <bdi>4.27 EGP</bdi> للمحادثة',
    ammarResult: 'بداية محادثة',
    ammarScope: 'العمار للرخام، حملة <bdi>Sales 2May</bdi>',
    ammarCost: 'متوسط <bdi>6.19 SAR</bdi> للمحادثة',
    dashPill: 'لوحة ملخص الإنفاق التعريفية',
    dashTitle: 'إجمالي الإنفاق المسجّل في أربعة حسابات <bdi>Meta</bdi>',
    dashAccountsTitle: 'توزيع الإنفاق حسب الحساب (<bdi>EGP</bdi>)',
    dashDisclaimer: 'هذا الرقم يخص أربعة حسابات Meta بالجنيه المصري فقط، وليس إجمالي المسيرة أو إنفاق جميع المنصات، ولا تُضاف إليه تكاليف دراسات الحالة أو العملات الأخرى.',
    dashSamplesTitle: 'عينات إنفاق دراسات الحالة (منفصلة)',
    dashSamplesHint: 'كل سطر يخص حملة وفترة مستقلة — لا تُجمع هذه الصفوف مع إجمالي الحسابات الأربعة.',
    dashSarTitle: 'عينة السوق السعودي',
    dashSarText: 'العمار للرخام: متوسط المحادثة <bdi>6.19 SAR</bdi> لحملة <bdi>Sales 2May</bdi> و<bdi>7.81 SAR</bdi> لحملة <bdi>Gun-10 Sales</bdi>، مفصول تمامًا عن أرقام الجنيه المصري.',
    dashPendingNote: 'إنفاق <bdi>Google Ads</bdi>، و<bdi>TikTok Ads</bdi>، و<bdi>Snapchat Ads</bdi> غير مدمج في رقم موحّد لاختلاف العملات ونطاقات التقارير، ويُضاف أي حساب فقط بعد التحقق من هويته وفترته.',
    casesEyebrow: 'من التقرير إلى القرار',
    casesTitle: 'دراسات الحالة',
    featuredBadge: 'دراسة الحالة المميزة',
    answerLabel: 'الإجابة على سؤال الغلاف',
    gezawyAnswer: 'الحملة الأولى حقّقت أقل تكلفة (<bdi>2.42 EGP</bdi>)، لكنها بإنفاق محدود (<bdi>541.91 EGP</bdi>). الحملة الثالثة جلبت <bdi>73%</bdi> من إجمالي المحادثات (<bdi>1,548</bdi> من <bdi>2,121</bdi>). القرار الصحيح هو التوسع التدريجي في رسالة الأولى مع مقارنة نسبة الاستفسارات الجادة بالحملة الثالثة قبل نقل الميزانية.',
    gezawyChartTitle: 'حصة المحادثات وتكلفة المحادثة لكل حملة',
    gezawyChartSub: 'الأرقام من تقرير أكتوبر 2026',
    read: 'اقرأ الدراسة',
    source: 'المرجع',
    prototype: 'نموذج تجريبي',
    viewCreative: 'شاهد الإعلان الأصلي ↗',
    openDemo: 'افتح التجربة في تبويب جديد ↗',
    zoomReport: '<span>تكبير اللقطة / التقرير</span><span aria-hidden="true">⊕</span>',
    question: 'السؤال',
    myRole: 'دوري',
    result: 'الحصيلة',
    recommendation: 'مقترحي',
    all: 'الكل',
    property: 'العقارات',
    consumer: 'المنتجات',
    materials: 'الخامات',
    services: 'الخدمات',
    education: 'التعليم',
    aboutEyebrow: 'نبذة',
    aboutTitle: 'أسعى إلى جودة النتيجة، لا حجمها فقط.',
    focusTitle: 'توزيع التركيز في المشاريع',
    focusPerf: '70% إدارة حملات وتحليل أداء',
    focusCreative: '20% إنتاج إعلاني واختبار أفكار',
    focusLp: '10% صفحات هبوط وتتبع',
    aboutBody: 'أعمل من أسيوط، مصر. لديّ أكثر من أربع سنوات في التسويق الرقمي. في العقارات أتابع المسار من أول رسالة إلى المعاينة. وفي المتاجر أبدأ بتكلفة الطلب المؤكد، وأراجع أين يتوقف المشتري قبل إتمامه.',
    markets: 'الأسواق المستهدفة: مصر والسعودية والإمارات والكويت.',
    aboutHl1Title: 'العقارات والخدمات',
    aboutHl1Body: 'تتبّع من الرسالة أو النموذج حتى المعاينة أو التأهيل مع المبيعات.',
    aboutHl2Title: 'المتاجر الإلكترونية',
    aboutHl2Body: 'التركيز على تكلفة الطلب المؤكد ونقاط توقف المشتري داخل الصفحة.',
    selectedEyebrow: 'عملاء وعينات',
    selectedProjects: 'مشاريع مختارة',
    processEyebrow: 'طريقة العمل',
    processTitle: 'من هدف تجاري إلى قرار ميزانية',
    processNote: 'ثماني مراحل واضحة، تنتهي كل مرحلة بمخرج محدد قابل للمراجعة قبل الانتقال للتالية.',
    testEyebrow: 'مثال اختبار إعلاني مقترح',
    testTitle: 'ماتش وهدايا؟ غيّر الافتتاحية فقط.',
    testDesc: 'جرّب التبديل بين النسختين أدناه لتوضيح طريقة عزل المتغيّر الواحد. هذا مثال لشرح التفكير الإعلاني ولا يعرض فائزًا أو نتائج رقمية.',
    abBadgeA: 'النسخة A — سؤال تفاعلي',
    abBadgeB: 'النسخة B — جملة مباشرة',
    abNoDataTag: 'مثال توضيحي فقط',
    variantA: '«الماتش هيخلص كام؟ اطلب وجبتك قبل البداية.»',
    variantB: '«الماتش قرب يبدأ. اطلب وجبتك قبل البداية.»',
    constOffer: 'السعر والعرض: <b>ثابت</b>',
    constImage: 'الصورة: <b>ثابتة</b>',
    constAudience: 'الجمهور: <b>تقسيم عشوائي</b>',
    constPeriod: 'المدة: <b>ثابتة</b>',
    testRule: 'معيار القرار: قارن تكلفة الطلب المؤكد. إذا زادت النقرات مع ثبات الطلبات، راجع صفحة الطلب قبل زيادة الصرف.',
    snapEyebrow: 'لقطات مدير إعلانات ميتا',
    snapTitle: 'عينات الحملات الإعلانية',
    snapNote: 'أربع لقطات مباشرة للحسابات الأربعة مع إخفاء معرّفات الحسابات الرقمية للخصوصية. اضغط على أي لقطة لتكبير الأرقام وقراءتها كاملة.',
    snapCampaignsLabel: 'حملة',
    snapSpendLabel: 'الإنفاق',
    snapImprLabel: 'الظهور',
    snapReachLabel: 'الوصول',
    zoomSnapshot: '<span>تكبير اللقطة بالحجم الكامل</span><span aria-hidden="true">⊕</span>',
    plansEyebrow: 'الوثائق والاستراتيجيات',
    plansTitle: 'الخطط واستراتيجيات المحتوى',
    plansNote: 'مختارات فعلية من استراتيجيات المحتوى، أدلة الهوية البصرية، وسكريبتات الريلز (بدون أي تسعير أو أتعاب داخلية).',
    openPlan: 'فتح / تحميل الملف ↗',
    pagesLabel: 'صفحة',
    reelFiltersAria: 'تصفية عينات الريلز',
    reelAll: 'الكل',
    reelRealestate: 'عقارات',
    reelHirs: 'حِرص',
    reelGezawy: 'الجيزاوي',
    reelServices: 'خدمات',
    reelAi: 'تجاري وAI',
    playReelLabel: 'تشغيل الفيديو ▶',
    externalReelsLabel: 'روابط الريلز المنشورة على فيسبوك',
    videoLightboxAria: 'مشغّل الفيديو',
    publishedEyebrow: 'منشورات موثّقة',
    publishedTitle: 'عينات المحتوى المنشور',
    publishedNote: 'مختارات من المنشورات والريلز المنشورة فعليًا مع روابطها المباشرة على صفحات العملاء.',
    openPost: 'شاهد المنشور ↗',
    downloadCv: 'تحميل السيرة الذاتية (CV)',
    creativeEyebrow: 'إنتاج الفيديو القصير',
    creativeTitle: 'عينات الريلز',
    creativeIntro: 'أكتب السيناريو وأجهز لقطات ذكاء اصطناعي أو تصوير الفريق، ثم أصنع نسخًا قابلة للاختبار بحسب المشروع والاعتراض الذي يحتاج الإعلان إلى الرد عليه.',
    watchReel: 'شاهد الريل الأصلي ↗',
    demoEyebrow: 'صفحات هبوط وتجربة',
    demoTitle: 'اختبر المسار قبل إضافة الميزانية',
    demoNote: 'أربع تجارب محلية تفاعلية توضح تدفق التحويل والأحداث المقترحة — بدون إرسال بيانات أو مدفوعات حقيقية.',
    demoLangNote: '',
    proposedEventsLabel: 'الأحداث المقترحة مستقبلًا:',
    contactEyebrow: 'تواصل مباشر',
    contactTitle: 'ما النتيجة التي تريدها من حملتك القادمة؟',
    contactBody: 'ابعت لي مجال مشروعك والسوق المستهدف والهدف من الإعلان، ونحدّد أول حاجة تستحق الاختبار.',
    emailBtn: 'أرسل بريدًا إلكترونيًا',
    copyEmail: 'نسخ البريد',
    copiedEmail: 'تم نسخ البريد ✓',
    downloadPdf: 'تحميل ملف الأعمال PDF',
    pdfNote: 'ملف الأعمال PDF محدّث ومطابق لبيانات ونتائج نسخة الموقع لعام 2026 (14 صفحة).',
    footerBase: 'أسيوط، مصر',
    mobileCases: 'الحالات',
    mobileWa: 'تواصل واتساب',
    scrollTopAria: 'الرجوع للأعلى',
    floatWaAria: 'تواصل عبر واتساب',
    closeLabel: 'إغلاق',
    prevClientLabel: 'السابق',
    nextClientLabel: 'التالي',
    openMenuLabel: 'فتح القائمة',
    closeMenuLabel: 'إغلاق القائمة',
    caseCountUnit: 'دراسة'
  },
  en: {
    skip: 'Skip to content',
    navResults: 'Results',
    navCases: 'Case studies',
    navCampaigns: 'Campaigns',
    navPlans: 'Plans',
    navWork: 'Reels',
    navContact: 'Contact',
    identityName: 'Ahmed Gaber',
    role: 'Media Buyer',
    brandAria: 'Ahmed Gaber - Home',
    mainNavAria: 'Main navigation',
    filtersAria: 'Filter case studies',
    abAria: 'Compare headline variants',
    focusAria: 'Project focus allocation',
    allocationBarAria: '70% paid media and performance, 20% creative production, 10% landing pages and tracking',
    mobileCtaAria: 'Quick navigation',
    lightboxAria: 'Full-size image viewer',
    heroBadge: 'Egypt & Gulf',
    heroTitle: 'Paid media and<br>performance marketing',
    heroIntro: 'I manage paid campaigns across Egypt and the Gulf. I test ad copy and landing pages, then work with sales teams to see what happens after the first enquiry.',
    viewResults: 'View campaign results',
    discuss: 'Discuss your campaign',
    heroMetaExp: '4+ years digital experience',
    portraitRole: 'Media Buyer · Assiut, Egypt',
    heroQuestionLabel: 'From a live report',
    heroQuestion: 'Campaign 1 cost less per chat. Campaign 3 brought in 73% of chats. Which one should scale?',
    heroQuestionCta: 'See the answer in El Gezawy',
    resultsEyebrow: 'Reported outcomes',
    resultsTitle: 'What changed after the ad decision?',
    resultsNote: 'Three separate reported samples — each linked to its case study and reporting window, without merging or converting currencies.',
    qelaaResult: 'Meta form leads',
    qelaaScope: 'Qelaa, Plot 45, 8 Nov – 7 Dec 2026',
    qelaaCost: 'Average <bdi>110.08 EGP</bdi> per lead',
    gezawyResult: 'conversation starts',
    gezawyScope: 'El Gezawy, Oct 2026, three campaigns',
    gezawyCost: 'Average <bdi>4.27 EGP</bdi> per chat',
    ammarResult: 'conversation starts',
    ammarScope: 'AL Ammar Marble, <bdi>Sales 2May</bdi>',
    ammarCost: 'Average <bdi>6.19 SAR</bdi> per chat',
    dashPill: 'Introductory spend overview',
    dashTitle: 'Reported spend across four <bdi>Meta</bdi> accounts',
    dashAccountsTitle: 'Spend breakdown by account (<bdi>EGP</bdi>)',
    dashDisclaimer: 'Covers four EGP-denominated Meta accounts only — not full career or all-platform spend, and not summed with case-study samples or other currencies.',
    dashSamplesTitle: 'Case-study spend samples (separate)',
    dashSamplesHint: 'Each line reflects an independent campaign and window — never added to the four-account total.',
    dashSarTitle: 'Saudi market sample',
    dashSarText: 'AL Ammar Marble: <bdi>6.19 SAR</bdi>/chat (<bdi>Sales 2May</bdi>) and <bdi>7.81 SAR</bdi>/chat (<bdi>Gun-10 Sales</bdi>), kept strictly separate from EGP figures.',
    dashPendingNote: 'Spend on <bdi>Google Ads</bdi>, <bdi>TikTok Ads</bdi>, and <bdi>Snapchat Ads</bdi> is excluded from any combined total due to differing currencies and reporting windows; accounts are added only once ownership and dates are verified.',
    casesEyebrow: 'Report to decision',
    casesTitle: 'Case studies',
    featuredBadge: 'Featured case study',
    answerLabel: 'Answer to the hero question',
    gezawyAnswer: 'Campaign 1 achieved the lowest cost (<bdi>2.42 EGP</bdi>) but on much smaller spend (<bdi>541.91 EGP</bdi>). Campaign 3 drove <bdi>73%</bdi> of chats (<bdi>1,548</bdi> of <bdi>2,121</bdi>). The right move is to gradually scale Campaign 1’s message while comparing its qualified enquiry rate against Campaign 3 before shifting budget.',
    gezawyChartTitle: 'Share of chats & cost per chat by campaign',
    gezawyChartSub: 'October 2026 report',
    read: 'Read case study',
    source: 'Source',
    prototype: 'Demo prototype',
    viewCreative: 'View original ad ↗',
    openDemo: 'Open demo in a new tab ↗',
    zoomReport: '<span>Zoom screenshot / report</span><span aria-hidden="true">⊕</span>',
    question: 'Question',
    myRole: 'My role',
    result: 'Result',
    recommendation: 'Recommendation',
    all: 'All',
    property: 'Real estate',
    consumer: 'Consumer',
    materials: 'Materials',
    services: 'Services',
    education: 'Education',
    aboutEyebrow: 'About',
    aboutTitle: 'I optimise for outcome quality, not volume alone.',
    focusTitle: 'Project focus allocation',
    focusPerf: '70% paid media & performance analysis',
    focusCreative: '20% ad creative & concept testing',
    focusLp: '10% landing pages & tracking',
    aboutBody: 'I’m based in Assiut, Egypt, with over four years of experience in digital marketing. In real estate, I follow enquiries through to viewings. For online stores, I focus on cost per confirmed order and where shoppers drop out.',
    markets: 'Target markets: Egypt, Saudi Arabia, the UAE and Kuwait.',
    aboutHl1Title: 'Real estate & services',
    aboutHl1Body: 'Following enquiries from first chat or form lead through to viewings or sales qualification.',
    aboutHl2Title: 'E-commerce stores',
    aboutHl2Body: 'Optimising for cost per confirmed order and removing friction before checkout.',
    selectedEyebrow: 'Clients & samples',
    selectedProjects: 'Selected projects',
    processEyebrow: 'Working process',
    processTitle: 'From a commercial goal to a budget decision',
    processNote: 'Eight clear stages, each ending with a tangible deliverable before moving to the next.',
    testEyebrow: 'Proposed ad test example',
    testTitle: 'Game night or special offer? Change one opening only.',
    testDesc: 'Switch between A and B below to see how one variable is isolated. This is a conceptual example with no winner or reported results.',
    abBadgeA: 'Variant A — Interactive question',
    abBadgeB: 'Variant B — Direct statement',
    abNoDataTag: 'Conceptual example only',
    variantA: '“What’s your score prediction? Order before kick-off.”',
    variantB: '“Kick-off is coming up. Order before the match.”',
    constOffer: 'Offer & price: <b>Fixed</b>',
    constImage: 'Visual: <b>Fixed</b>',
    constAudience: 'Audience: <b>Random split</b>',
    constPeriod: 'Timing: <b>Fixed</b>',
    testRule: 'Decision rule: compare cost per confirmed order. If clicks rise while orders stay flat, review the order page before scaling.',
    snapEyebrow: 'Meta Ads Manager snapshots',
    snapTitle: 'Campaign Snapshots',
    snapNote: 'Four direct account snapshots with numeric ad account IDs cropped for privacy. Click any snapshot to zoom and read every figure in full.',
    snapCampaignsLabel: 'campaigns',
    snapSpendLabel: 'Spend',
    snapImprLabel: 'Impressions',
    snapReachLabel: 'Reach',
    zoomSnapshot: '<span>Zoom full snapshot</span><span aria-hidden="true">⊕</span>',
    plansEyebrow: 'Documents & strategies',
    plansTitle: 'Plans & Content Strategies',
    plansNote: 'Real strategy PDFs, brand guides, and reel script decks (with all internal pricing/fees removed).',
    openPlan: 'Open / download file ↗',
    pagesLabel: 'pages',
    reelFiltersAria: 'Filter video reels',
    reelAll: 'All',
    reelRealestate: 'Real estate',
    reelHirs: 'HIRS',
    reelGezawy: 'El Gezawy',
    reelServices: 'Services',
    reelAi: 'Commercial & AI',
    playReelLabel: 'Play video ▶',
    externalReelsLabel: 'Published Facebook Reel links',
    videoLightboxAria: 'Video player',
    publishedEyebrow: 'Verified posts',
    publishedTitle: 'Published Content Samples',
    publishedNote: 'Selected published posts and reels linked directly to client pages.',
    openPost: 'View post ↗',
    downloadCv: 'Download CV (PDF)',
    creativeEyebrow: 'Short-form video',
    creativeTitle: 'Video Reel Samples',
    creativeIntro: 'I write scripts and use AI-generated shots or team footage, then prepare versions for testing based on the project and the objection the ad needs to address.',
    watchReel: 'Watch original reel ↗',
    demoEyebrow: 'Landing-page demos',
    demoTitle: 'Test the path before adding budget',
    demoNote: 'Four local interactive prototypes illustrating conversion flow and proposed events — no data is sent and no real payments occur.',
    demoLangNote: 'Note: The interactive demo page itself is in Arabic.',
    proposedEventsLabel: 'Proposed future events:',
    contactEyebrow: 'Direct contact',
    contactTitle: 'What should your next campaign achieve?',
    contactBody: 'Tell me about your business, target market and goal. We can decide what to test first.',
    emailBtn: 'Send an email',
    copyEmail: 'Copy email',
    copiedEmail: 'Email copied ✓',
    downloadPdf: 'Download portfolio PDF',
    pdfNote: 'Updated 2026 portfolio PDF matching the live website data and results (14 pages).',
    footerBase: 'Assiut, Egypt',
    mobileCases: 'Cases',
    mobileWa: 'WhatsApp',
    scrollTopAria: 'Back to top',
    floatWaAria: 'Chat on WhatsApp',
    closeLabel: 'Close',
    prevClientLabel: 'Previous',
    nextClientLabel: 'Next',
    openMenuLabel: 'Open menu',
    closeMenuLabel: 'Close menu',
    caseCountUnit: 'cases'
  }
};

const processSteps = {
  ar: [
    ['فهم السوق', 'شريحة أبدأ بها واعتراض يستحق أن يرد عليه الإعلان'],
    ['تحديد الهدف', 'تكلفة مستهدفة للطلب أو للاستفسار المؤهل حسب الهامش ونسبة الإغلاق'],
    ['اختيار القنوات', 'توزيع ميزانية الاختبار حسب دور كل قناة في رحلة الشراء'],
    ['إعداد الإعلان', 'افتتاحيتان وصفحة تستكمل وعد الإعلان'],
    ['التحقق والإطلاق', 'مراجعة الأحداث ووسوم الروابط على الهاتف قبل بدء الصرف'],
    ['تحسين الأداء', 'تكلفة النتيجة وجودتها وأسباب رفض الطلبات'],
    ['إعادة الاستهداف', 'رسالة مخصصة لمن بدأ الطلب مع استبعاد من أتمّه'],
    ['التوسع', 'قرار بزيادة الإنفاق أو تثبيته وفق الجودة مع تقرير يشرح السبب']
  ],
  en: [
    ['Understand the market', 'A buyer segment and the objection the ad needs to address'],
    ['Set the objective', 'A target cost per order or qualified enquiry based on margin and close rate'],
    ['Choose channels', 'A test budget for each channel and its role in the buying journey'],
    ['Prepare the creative', 'Two openings and a landing page that matches the offer'],
    ['Validate and launch', 'Mobile event and campaign tag checks before launch'],
    ['Improve performance', 'Cost, lead quality and rejection reasons'],
    ['Retarget', 'Follow-up ads for visitors who started an order, excluding buyers'],
    ['Scale', 'A decision to scale or hold spend with the evidence behind it']
  ]
};

const platformDetails = {
  'Meta Ads': {
    ar: 'حملات الرسائل ونماذج العملاء والمبيعات',
    en: 'Messaging, lead forms & sales campaigns'
  },
  'Google Ads': {
    ar: 'استهداف نية البحث ومراجعة تكلفة النقرة',
    en: 'Search intent & cost-per-click analysis'
  },
  'Snapchat Ads': {
    ar: 'إعلانات رأسية لأسواق الخليج والموبايل',
    en: 'Vertical mobile ads across Gulf markets'
  },
  'TikTok Ads': {
    ar: 'اختبار افتتاحيات الفيديو القصير والتحويلات',
    en: 'Short-form video hooks & conversion testing'
  }
};

function updateMetaTags() {
  const title = lang === 'ar' ? 'أحمد جابر | ميديا باير' : 'Ahmed Gaber | Media Buyer';
  const desc = lang === 'ar'
    ? 'أحمد جابر يدير الحملات الإعلانية ويحلل أداء Meta وGoogle وTikTok وSnapchat في مصر والخليج.'
    : 'Ahmed Gaber manages paid media campaigns and performance analysis across Egypt and the Gulf.';
  document.title = title;
  const descEl = $('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', desc);
  const ogTitle = $('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
  const ogDesc = $('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', desc);
  const ogLocale = $('meta[property="og:locale"]');
  if (ogLocale) ogLocale.setAttribute('content', lang === 'ar' ? 'ar_EG' : 'en_US');
}

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  updateMetaTags();

  const toggle = $('#language-toggle');
  toggle.textContent = lang === 'ar' ? 'EN / عربي' : 'عربي / EN';
  toggle.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');

  $$('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(copy[lang], key)) {
      el.innerHTML = copy[lang][key];
    }
  });

  $('#portrait').alt = text(data.profile.portrait.alt);
  $('#markets').textContent = copy[lang].markets;
  $('#client-prev').setAttribute('aria-label', copy[lang].prevClientLabel);
  $('#client-next').setAttribute('aria-label', copy[lang].nextClientLabel);
  $('#lightbox-close').setAttribute('aria-label', copy[lang].closeLabel);
  $('.topbar .brand').setAttribute('aria-label', copy[lang].brandAria);
  $('#main-nav').setAttribute('aria-label', copy[lang].mainNavAria);
  $('#case-filters').setAttribute('aria-label', copy[lang].filtersAria);
  $('.ab-switcher').setAttribute('aria-label', copy[lang].abAria);
  $('.focus-allocation').setAttribute('aria-label', copy[lang].focusAria);
  $('.allocation-bar').setAttribute('aria-label', copy[lang].allocationBarAria);
  $('.mobile-cta-bar').setAttribute('aria-label', copy[lang].mobileCtaAria);
  $('#lightbox').setAttribute('aria-label', copy[lang].lightboxAria);
  $('#video-lightbox').setAttribute('aria-label', copy[lang].videoLightboxAria);
  $('#video-lightbox-close').setAttribute('aria-label', copy[lang].closeLabel);
  $('#reel-filters').setAttribute('aria-label', copy[lang].reelFiltersAria);

  const navOpen = $('#main-nav').classList.contains('open');
  $('.menu-toggle').setAttribute('aria-label', navOpen ? copy[lang].closeMenuLabel : copy[lang].openMenuLabel);

  const pdfPath = data.profile.downloads[lang];
  const pdfLink = $('#pdf-link');
  pdfLink.href = pdfPath;
  pdfLink.download = pdfPath.split('/').pop();
  if (data.profile.downloads.cv) {
    $('#cv-link').href = data.profile.downloads.cv;
  }

  const waMessage = lang === 'ar'
    ? 'أهلًا أحمد، حابب أتكلم معاك عن حملة لمشروعي'
    : 'Hi Ahmed, I would like to discuss a campaign for my business';
  const waHref = `${data.profile.contact.whatsapp}?text=${encodeURIComponent(waMessage)}`;
  $('#whatsapp-link').href = waHref;
  $('#mobile-whatsapp-link').href = waHref;
  const floatWa = $('#float-whatsapp-link');
  if (floatWa) {
    floatWa.href = waHref;
    floatWa.setAttribute('aria-label', copy[lang].floatWaAria);
    floatWa.setAttribute('title', copy[lang].floatWaAria);
  }
  const scrollTopBtn = $('#scroll-top-btn');
  if (scrollTopBtn) {
    scrollTopBtn.setAttribute('aria-label', copy[lang].scrollTopAria);
    scrollTopBtn.setAttribute('title', copy[lang].scrollTopAria);
  }

  renderDashboard();
  renderFilters();
  renderCases(false);
  renderAbout();
  renderProcess();
  renderAbVariant(activeVariant);
  renderCampaignSnapshots();
  renderPlans();
  renderReelFilters();
  renderVideoReels();
  renderCreative();
  renderPublished();
  renderDemos();

  const params = new URLSearchParams(location.search);
  params.set('lang', lang);
  history.replaceState(null, '', `${location.pathname}?${params.toString()}${location.hash}`);
}

function renderDashboard() {
  const m = data.metaSpend;
  $('#meta-spend-amount').innerHTML = `<bdi>${formatNumber(m.amount, 2)}</bdi>`;
  $('#meta-spend-period').textContent = m.periodLabel ? text(m.periodLabel) : formatPeriod(m.period);
  $('#meta-spend').textContent = text(m.scope);

  const accounts = Array.isArray(m.accounts) ? m.accounts : [];
  $('#account-bars').innerHTML = accounts
    .map((acc) => {
      const pct = m.amount > 0 ? (acc.amount / m.amount) * 100 : 0;
      return `<div class="account-row">
        <div class="account-row-head">
          <span class="account-name"><bdi>${escapeHtml(acc.label)}</bdi></span>
          <span class="account-val"><bdi>${formatNumber(acc.amount, 2)} ${escapeHtml(m.currency)}</bdi><span>(<bdi>${pct.toFixed(1)}%</bdi>)</span></span>
        </div>
        <div class="bar-track" role="img" aria-label="${escapeHtml(acc.label)}: ${formatNumber(acc.amount, 2)} ${m.currency} (${pct.toFixed(1)}%)">
          <div class="bar-fill" style="width:${pct.toFixed(2)}%"></div>
        </div>
      </div>`;
    })
    .join('');

  const byId = (id) => data.cases.find((c) => c.id === id);
  const q45 = byId('qelaa-45').data;
  const gz = byId('el-gezawy').data;
  const q8 = byId('qelaa-8').data;
  const dp = byId('doctor-plus').data;

  const sampleRows = [
    {
      label: lang === 'ar' ? 'قلاع · قطعة 45 (نموذج ميتا)' : 'Qelaa · Plot 45 (Meta form)',
      sub: lang === 'ar' ? '96 تسجيل · 8 نوفمبر–7 ديسمبر 2026' : '96 leads · 8 Nov–7 Dec 2026',
      amount: q45.form.spend
    },
    {
      label: lang === 'ar' ? 'قلاع · قطعة 45 (واتساب)' : 'Qelaa · Plot 45 (WhatsApp)',
      sub: lang === 'ar' ? '34 محادثة · 8 نوفمبر–7 ديسمبر 2026' : '34 chats · 8 Nov–7 Dec 2026',
      amount: q45.whatsapp.spend
    },
    {
      label: lang === 'ar' ? 'الجيزاوي (3 حملات)' : 'El Gezawy (3 campaigns)',
      sub: lang === 'ar' ? '2,121 محادثة · أكتوبر 2026' : '2,121 chats · Oct 2026',
      amount: gz.totals.spend
    },
    {
      label: lang === 'ar' ? 'قلاع · قطعة 8 (نموذج ميتا)' : 'Qelaa · Plot 8 (Meta form)',
      sub: lang === 'ar' ? '24 تسجيل · 1–22 نوفمبر 2026' : '24 leads · 1–22 Nov 2026',
      amount: q8.spend
    },
    {
      label: lang === 'ar' ? 'دكتور بلس (3 حملات، السعودية)' : 'Doctor Plus (3 campaigns, SA)',
      sub: lang === 'ar' ? '19 محادثة · أكتوبر 2026' : '19 chats · Oct 2026',
      amount: dp.totals.spend
    }
  ];

  $('#sample-ledger').innerHTML = sampleRows
    .map(
      (row) => `<li>
        <span class="ledger-name"><strong>${row.label}</strong><small>${row.sub}</small></span>
        <span class="ledger-val"><bdi>${formatNumber(row.amount, 2)} EGP</bdi></span>
      </li>`
    )
    .join('');
}

function dataTable(rows, headers, hasTotalRow = false) {
  return `<div class="table-wrap">
    <table class="data-table">
      <thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>
        ${rows
          .map((row, idx) => {
            const isTotal = hasTotalRow && idx === rows.length - 1;
            return `<tr class="${isTotal ? 'total-row' : ''}">${row.map((v) => `<td>${v}</td>`).join('')}</tr>`;
          })
          .join('')}
      </tbody>
    </table>
  </div>`;
}

function caseKpiLine(c) {
  if (c.id === 'qelaa-45') {
    return lang === 'ar'
      ? `96 تسجيل (<bdi>110.08 EGP</bdi>) · 34 محادثة واتساب (<bdi>68.14 EGP</bdi>)`
      : `96 leads (<bdi>110.08 EGP</bdi>) · 34 WhatsApp chats (<bdi>68.14 EGP</bdi>)`;
  }
  if (c.id === 'al-ammar') {
    return lang === 'ar'
      ? `390 محادثة (<bdi>6.19 SAR</bdi>) مقابل 131 (<bdi>7.81 SAR</bdi>)`
      : `390 chats (<bdi>6.19 SAR</bdi>) vs 131 (<bdi>7.81 SAR</bdi>)`;
  }
  if (c.id === 'qelaa-8') {
    return lang === 'ar'
      ? `24 تسجيل · <bdi>178.30 EGP</bdi> للتسجيل`
      : `24 leads · <bdi>178.30 EGP</bdi> per lead`;
  }
  if (c.id === 'doctor-plus') {
    return lang === 'ar'
      ? `19 محادثة · 63.1% من الإنفاق في حملة واحدة`
      : `19 chats · 63.1% of spend in one campaign`;
  }
  if (c.id === 'qelaa-messages') {
    return lang === 'ar'
      ? `106 ← 341 جهة اتصال عبر الإعلانات (<bdi>+235</bdi>)`
      : `106 → 341 ad contacts (<bdi>+235</bdi>)`;
  }
  if (c.id === 'qudrati') {
    return lang === 'ar'
      ? `استراتيجية PDF (8 صفحات) · كتاب «نواة قدراتي» · 20 غلاف تجميعات`
      : `8-page PDF strategy · Qudrati Core book · 20 episode covers`;
  }
  return '';
}

function caseSpecificVisual(c) {
  if (c.id === 'qelaa-45') {
    const d = c.data;
    const headers = lang === 'ar'
      ? ['المسار', 'النتيجة', 'الإنفاق (<bdi>EGP</bdi>)', 'تكلفة النتيجة']
      : ['Route', 'Result', 'Spend (EGP)', 'Cost per result'];
    return dataTable(
      [
        [
          lang === 'ar' ? 'نموذج ميتا' : 'Meta form',
          lang === 'ar' ? `${d.form.leads} تسجيل` : `${d.form.leads} leads`,
          formatMoney(d.form.spend, 'EGP'),
          formatMoney(d.form.cpl, 'EGP')
        ],
        [
          'WhatsApp',
          lang === 'ar' ? `${d.whatsapp.chatStarts} محادثة` : `${d.whatsapp.chatStarts} chats`,
          formatMoney(d.whatsapp.spend, 'EGP'),
          formatMoney(d.whatsapp.costPerChat, 'EGP')
        ]
      ],
      headers
    );
  }
  if (c.id === 'el-gezawy') {
    const d = c.data;
    const bars = `<div class="gezawy-chart" role="group" aria-label="${copy[lang].gezawyChartTitle}">
      <div class="gezawy-chart-head">
        <span>${copy[lang].gezawyChartTitle}</span>
        <span>${copy[lang].gezawyChartSub}</span>
      </div>
      ${d.rows
        .map((r) => {
          const share = (r.chatStarts / d.totals.chatStarts) * 100;
          const isTop = r.campaign === 3;
          return `<div class="gezawy-bar-row">
            <div class="gezawy-bar-meta">
              <strong>${lang === 'ar' ? `الحملة ${r.campaign}` : `Campaign ${r.campaign}`}</strong>
              <span><bdi>${formatNumber(r.chatStarts)} (${share.toFixed(1)}%)</bdi> · <bdi>${formatNumber(r.costPerChat, 2)} EGP</bdi></span>
            </div>
            <div class="gezawy-track">
              <div class="gezawy-fill ${isTop ? 'winner-vol' : ''}" style="width:${share.toFixed(1)}%"></div>
            </div>
          </div>`;
        })
        .join('')}
    </div>`;

    const headers = lang === 'ar'
      ? ['الحملة', 'بدايات المحادثات', 'الإنفاق (<bdi>EGP</bdi>)', 'تكلفة المحادثة']
      : ['Campaign', 'Chat starts', 'Spend (EGP)', 'Cost per chat'];
    const rows = d.rows.map((r) => [
      lang === 'ar' ? `الحملة ${r.campaign}` : `Campaign ${r.campaign}`,
      `<bdi>${formatNumber(r.chatStarts)}</bdi>`,
      formatMoney(r.spend, 'EGP'),
      formatMoney(r.costPerChat, 'EGP')
    ]);
    rows.push([
      lang === 'ar' ? 'الإجمالي / المتوسط' : 'Total / Average',
      `<bdi>${formatNumber(d.totals.chatStarts)}</bdi>`,
      formatMoney(d.totals.spend, 'EGP'),
      formatMoney(d.totals.costPerChat, 'EGP')
    ]);
    return `${bars}${dataTable(rows, headers, true)}`;
  }
  if (c.id === 'al-ammar') {
    const headers = lang === 'ar'
      ? ['الحملة', 'بدايات المحادثات', 'تكلفة المحادثة (<bdi>SAR</bdi>)', 'مرات الظهور']
      : ['Campaign', 'Chat starts', 'Cost per chat (SAR)', 'Impressions'];
    return dataTable(
      c.data.rows.map((r) => [
        `<bdi>${escapeHtml(r.campaign)}</bdi>`,
        `<bdi>${formatNumber(r.chatStarts)}</bdi>`,
        formatMoney(r.costPerChat, 'SAR'),
        `<bdi>${formatNumber(r.impressions)}</bdi>`
      ]),
      headers
    );
  }
  if (c.id === 'qelaa-8') {
    const headers = lang === 'ar'
      ? ['التسجيلات', 'الإنفاق (<bdi>EGP</bdi>)', 'تكلفة التسجيل']
      : ['Form leads', 'Spend (EGP)', 'Cost per lead'];
    return dataTable(
      [[`<bdi>${c.data.leads}</bdi>`, formatMoney(c.data.spend, 'EGP'), formatMoney(c.data.cpl, 'EGP')]],
      headers
    );
  }
  if (c.id === 'doctor-plus') {
    const headers = lang === 'ar'
      ? ['الحملة', 'الهدف', 'بدايات المحادثات', 'الإنفاق (<bdi>EGP</bdi>)']
      : ['Campaign', 'Objective', 'Chat starts', 'Spend (EGP)'];
    const rows = c.data.rows.map((r) => [
      `<bdi>${escapeHtml(r.campaign)}</bdi>`,
      lang === 'ar' ? (r.objective === 'sales' ? 'مبيعات' : 'تفاعل') : (r.objective === 'sales' ? 'Sales' : 'Engagement'),
      `<bdi>${r.chatStarts}</bdi>`,
      formatMoney(r.spend, 'EGP')
    ]);
    rows.push([
      lang === 'ar' ? 'الإجمالي' : 'Total',
      lang === 'ar' ? 'أهداف مختلفة' : 'Mixed objectives',
      `<bdi>${c.data.totals.chatStarts}</bdi>`,
      formatMoney(c.data.totals.spend, 'EGP')
    ]);
    return dataTable(rows, headers, true);
  }
  if (c.id === 'qelaa-messages') {
    const d = c.data;
    const novH = (d.novemberPaidContacts / d.decemberPaidContacts) * 100;
    const shareDec = ((d.decemberPaidContacts / d.decemberTotalContacts) * 100).toFixed(1);
    return `<div class="metric-bars">
      <p class="metric-bars-title">${lang === 'ar' ? 'جهات الاتصال عبر الإعلانات — أول 27 يومًا (مقياس يبدأ من صفر)' : 'Messaging contacts from ads — first 27 days (zero-baseline scale)'}</p>
      <div class="comparison" role="img" aria-label="${lang === 'ar' ? '106 جهة اتصال في نوفمبر مقابل 341 في ديسمبر، بزيادة 235' : '106 contacts in November vs 341 in December, a net increase of 235'}">
        <div class="bar-col">
          <span class="bar-value"><bdi>${d.novemberPaidContacts}</bdi></span>
          <div class="bar" style="height:${novH.toFixed(1)}%"></div>
        </div>
        <div class="bar-col">
          <span class="bar-value"><bdi>${d.decemberPaidContacts}</bdi></span>
          <div class="bar accent" style="height:100%"></div>
        </div>
      </div>
      <div class="comparison-labels">
        <span>${lang === 'ar' ? 'نوفمبر 2026' : 'November 2026'}</span>
        <span>${lang === 'ar' ? 'ديسمبر 2026' : 'December 2026'}</span>
      </div>
      <p class="comparison-delta">${lang === 'ar' ? `صافي الزيادة: +${d.netIncrease} جهة اتصال · ${shareDec}% من إجمالي ${d.decemberTotalContacts} جهة اتصال في ديسمبر` : `Net increase: +${d.netIncrease} contacts · ${shareDec}% of December’s ${d.decemberTotalContacts} total contacts`}</p>
    </div>`;
  }
  if (c.id === 'qudrati') {
    const deliverables = lang === 'ar'
      ? [
          ['استراتيجية قدراتي', 'ملف PDF من 8 صفحات (منزوع الأتعاب)'],
          ['كتاب «نواة قدراتي»', 'اتجاهان للغلاف + قالب داخلي + غلاف ختامي'],
          ['تجميعات الورقي', 'سلسلة من 20 غلافًا موحّدًا للحلقات']
        ]
      : [
          ['Qudrati Strategy', '8-page sanitized PDF (fees removed)'],
          ['Qudrati Core Book', '2 cover concepts + interior + closing templates'],
          ['Paper-test Collection', '20 consistent episode covers']
        ];
    return dataTable(
      deliverables,
      lang === 'ar' ? ['المُخرج', 'التفاصيل'] : ['Deliverable', 'Details']
    );
  }
  return '';
}

function featuredCase(c) {
  const creativeImg = c.images[0];
  const proofImg = c.images[1];
  return `<article class="case-detail featured" id="case-${c.id}">
    <div class="featured-visuals">
      ${creativeImg ? `<div class="featured-primary-img">
        <img src="${creativeImg.src}" alt="${escapeHtml(text(creativeImg.alt))}" width="${creativeImg.width}" height="${creativeImg.height}" loading="lazy">
      </div>` : ''}
      ${proofImg ? `<div class="proof-thumb-card">
        <img src="${proofImg.src}" alt="${escapeHtml(text(proofImg.alt))}" width="${proofImg.width}" height="${proofImg.height}" loading="lazy">
        <button type="button" class="zoom-btn" data-zoom-src="${proofImg.src}" data-zoom-alt="${escapeHtml(text(proofImg.alt))}">${copy[lang].zoomReport}</button>
      </div>` : ''}
    </div>
    <div class="case-content">
      <div class="case-kicker">
        <span class="badge-featured">${copy[lang].featuredBadge}</span>
        <span class="badge-type"><bdi>${escapeHtml(c.platform || '')}</bdi> · ${escapeHtml(text(c.type))}</span>
      </div>
      <h2>${escapeHtml(text(c.title))}</h2>
      ${c.period ? `<p class="case-period">${formatPeriod(c.period)}</p>` : ''}
      <div class="answer-callout">
        <strong>${copy[lang].answerLabel}</strong>
        <span>${copy[lang].gezawyAnswer}</span>
      </div>
      <dl class="case-facts">
        <div><dt>${copy[lang].question}</dt><dd>${escapeHtml(text(c.question))}</dd></div>
        <div><dt>${copy[lang].myRole}</dt><dd>${escapeHtml(text(c.role))}</dd></div>
        <div><dt>${copy[lang].result}</dt><dd>${escapeHtml(text(c.result))}</dd></div>
        <div class="rec-box"><dt>${copy[lang].recommendation}</dt><dd>${escapeHtml(text(c.recommendation))}</dd></div>
      </dl>
      ${caseSpecificVisual(c)}
      <p class="source">${copy[lang].source}: ${escapeHtml(text(c.source))}</p>
      ${c.creativeUrl ? `<div class="case-actions"><a class="text-link" href="${escapeHtml(c.creativeUrl)}" target="_blank" rel="noopener noreferrer">${copy[lang].viewCreative}</a></div>` : ''}
    </div>
  </article>`;
}

function cardMediaHtml(c) {
  if (c.id === 'qelaa-8' || c.id === 'qelaa-messages') {
    return `<div class="case-card-media is-brand-qelaa">
      <img src="assets/images/qelaa-logo.webp" alt="${lang === 'ar' ? 'شعار قلاع للتطوير العقاري' : 'Qelaa Developments logo'}" width="1600" height="1131" loading="lazy">
    </div>`;
  }
  if (c.id === 'qudrati') {
    return `<div class="case-card-media is-brand-qudrati">
      <img src="assets/images/qudrati-logo.png" alt="${lang === 'ar' ? 'شعار قدراتي' : 'Qudrati logo'}" width="131" height="44" loading="lazy">
    </div>`;
  }
  const img = c.images[0];
  if (!img) {
    return `<div class="case-card-media"></div>`;
  }
  const isReport = c.id === 'al-ammar' || c.id === 'qelaa-8';
  const isVertical = c.id === 'doctor-plus' || c.id === 'qelaa-45' || c.id === 'dalil';
  const cls = isReport ? 'is-report' : (isVertical ? 'is-vertical' : '');
  return `<div class="case-card-media ${cls}">
    <img src="${img.src}" alt="${escapeHtml(text(img.alt))}" width="${img.width}" height="${img.height}" loading="lazy">
  </div>`;
}

function compactCase(c) {
  const sectorLabel = copy[lang][c.sector] || c.sector;
  return `<article class="case-card" id="case-${c.id}">
    ${cardMediaHtml(c)}
    <div class="case-card-body">
      <div class="card-sector-row">
        <span class="case-sector-chip">${sectorLabel}</span>
        ${c.period ? `<span class="card-period">${formatPeriod(c.period)}</span>` : ''}
      </div>
      <div class="card-head">
        <span><bdi>${escapeHtml(c.client)}</bdi> · ${escapeHtml(text(c.type))}</span>
      </div>
      <h3>${escapeHtml(text(c.title))}</h3>
      <p class="case-kpi-line">${caseKpiLine(c)}</p>
      <p class="case-question">${escapeHtml(text(c.question))}</p>

      <details class="case-details-wrap" id="case-${c.id}-details">
        <summary>
          <span>${copy[lang].read}</span>
          <span class="summary-icon" aria-hidden="true">+</span>
        </summary>
        <div class="case-inline-details">
          <dl class="case-facts">
            <div><dt>${copy[lang].myRole}</dt><dd>${escapeHtml(text(c.role))}</dd></div>
            <div><dt>${copy[lang].result}</dt><dd>${escapeHtml(text(c.result))}</dd></div>
            <div class="rec-box"><dt>${copy[lang].recommendation}</dt><dd>${escapeHtml(text(c.recommendation))}</dd></div>
          </dl>
          ${caseSpecificVisual(c)}
          ${c.images.length ? `<div class="case-gallery">
            ${c.images
              .map(
                (image) => `<div class="case-gallery-item">
                  <img src="${image.src}" alt="${escapeHtml(text(image.alt))}" width="${image.width}" height="${image.height}" loading="lazy">
                  <button type="button" class="zoom-btn" data-zoom-src="${image.src}" data-zoom-alt="${escapeHtml(text(image.alt))}">${copy[lang].zoomReport}</button>
                </div>`
              )
              .join('')}
          </div>` : ''}
          <p class="source">${copy[lang].source}: ${escapeHtml(text(c.source))}</p>
          ${c.creativeUrl ? `<div class="case-actions"><a class="text-link" href="${escapeHtml(c.creativeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.creativeLabel ? text(c.creativeLabel) : copy[lang].viewCreative)}</a></div>` : ''}
        </div>
      </details>
    </div>
  </article>`;
}

function getHashCaseId() {
  if (!location.hash.startsWith('#case-')) return null;
  return location.hash.slice(6).replace(/-details$/, '');
}

function renderFilters() {
  const values = ['all', 'property', 'consumer', 'materials', 'services', 'education'];
  const countFor = (v) => (v === 'all' ? data.cases.length : data.cases.filter((c) => c.sector === v).length);
  $('#case-filters').innerHTML = values
    .map(
      (v) => `<button type="button" class="filter-button ${activeFilter === v ? 'active' : ''}" data-filter="${v}" aria-pressed="${activeFilter === v}">
        <span>${copy[lang][v]}</span>
        <span class="filter-count">(${countFor(v)})</span>
      </button>`
    )
    .join('');
}

function renderCases(shouldScrollToHash = false) {
  const featured = data.cases.find((c) => c.id === 'el-gezawy');
  const hashId = shouldScrollToHash ? getHashCaseId() : null;

  if (hashId) {
    const targetCase = data.cases.find((c) => c.id === hashId);
    if (targetCase && activeFilter !== 'all' && targetCase.sector !== activeFilter) {
      activeFilter = 'all';
      renderFilters();
    }
  }

  const showFeatured = activeFilter === 'all' || activeFilter === 'consumer';
  $('#featured-case').innerHTML = showFeatured ? featuredCase(featured) : '';

  let cards = data.cases.filter((c) => c.id !== 'el-gezawy');
  if (activeFilter !== 'all') {
    cards = cards.filter((c) => c.sector === activeFilter);
  }
  $('#case-grid').innerHTML = cards.map(compactCase).join('');

  if (hashId) {
    requestAnimationFrame(() => {
      const target = document.getElementById(`case-${hashId}`);
      const details = document.getElementById(`case-${hashId}-details`);
      if (details) details.open = true;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.classList.add('highlight-pulse');
        setTimeout(() => target.classList.remove('highlight-pulse'), 1800);
      }
    });
  }
}

function renderAbout() {
  $('#platforms').innerHTML = data.profile.platforms
    .map((p) => {
      const detail = platformDetails[p] ? platformDetails[p][lang] : '';
      return `<div class="platform-card">
        <strong><bdi>${escapeHtml(p)}</bdi></strong>
        <span>${escapeHtml(detail)}</span>
      </div>`;
    })
    .join('');

  const uniqueClients = [];
  const seen = new Set();
  for (const c of data.cases) {
    if (!seen.has(c.client)) {
      seen.add(c.client);
      const count = data.cases.filter((x) => x.client === c.client).length;
      uniqueClients.push({ name: c.client, count, firstId: c.id });
    }
  }

  $('#client-track').innerHTML = uniqueClients
    .map(
      (item) => `<button type="button" class="client-chip" data-case-id="${item.firstId}">
        <strong><bdi>${escapeHtml(item.name)}</bdi></strong>
        <span>${item.count} ${lang === 'ar' ? (item.count === 1 ? 'دراسة حالة' : 'دراسات حالة') : (item.count === 1 ? 'case study' : 'case studies')}</span>
      </button>`
    )
    .join('');
}

function renderProcess() {
  $('#process-list').innerHTML = processSteps[lang]
    .map(([title, body]) => `<li><b>${escapeHtml(title)}</b><span>${escapeHtml(body)}</span></li>`)
    .join('');
}

function renderAbVariant(variant) {
  activeVariant = variant === 'B' ? 'B' : 'A';
  $$('.ab-tab').forEach((btn) => {
    const isActive = btn.dataset.variant === activeVariant;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
  $$('.ab-mini').forEach((box) => {
    box.classList.toggle('active', box.dataset.mini === activeVariant);
  });
  $('#ab-badge').textContent = activeVariant === 'A' ? copy[lang].abBadgeA : copy[lang].abBadgeB;
  $('#ab-headline').textContent = activeVariant === 'A' ? copy[lang].variantA : copy[lang].variantB;
}

function formatCampaignCount(count) {
  if (lang === 'en') return `<bdi>${count}</bdi> ${count === 1 ? 'campaign' : 'campaigns'}`;
  if (count >= 3 && count <= 10) return `<bdi>${count}</bdi> حملات`;
  return `<bdi>${count}</bdi> حملة`;
}

function renderCampaignSnapshots() {
  const snaps = Array.isArray(data.campaignSnapshots) ? data.campaignSnapshots : [];
  $('#snapshot-grid').innerHTML = snaps
    .map(
      (s) => `<article class="snapshot-card">
        <div class="snapshot-head">
          <div class="snapshot-title-group">
            <h3><bdi>${escapeHtml(s.account)}</bdi></h3>
            <span class="snapshot-sector-pill">${escapeHtml(text(s.sector))}</span>
          </div>
          <span class="snapshot-count-pill">${formatCampaignCount(s.campaigns)}</span>
        </div>
        <div class="snapshot-stats">
          <div class="snapshot-stat">
            <span>${copy[lang].snapSpendLabel}</span>
            <strong><bdi>${formatNumber(s.spend, 2)} ${escapeHtml(s.currency)}</bdi></strong>
          </div>
          <div class="snapshot-stat">
            <span>${copy[lang].snapImprLabel}</span>
            <strong><bdi>${formatNumber(s.impressions)}</bdi></strong>
          </div>
          <div class="snapshot-stat">
            <span>${copy[lang].snapReachLabel}</span>
            <strong><bdi>${formatNumber(s.reach)}</bdi></strong>
          </div>
        </div>
        <div class="snapshot-preview">
          <img src="${s.image.src}" alt="${escapeHtml(text(s.image.alt))}" width="${s.image.width}" height="${s.image.height}" loading="lazy">
        </div>
        <div class="snapshot-body">
          <p>${escapeHtml(text(s.summary))}</p>
          <button type="button" class="zoom-btn" data-zoom-src="${s.image.src}" data-zoom-alt="${escapeHtml(text(s.image.alt))}">${copy[lang].zoomSnapshot}</button>
        </div>
      </article>`
    )
    .join('');
}

function formatPageCount(pages) {
  if (lang === 'en') return `${pages} ${pages === 1 ? 'page' : 'pages'}`;
  if (pages >= 3 && pages <= 10) return `${pages} صفحات`;
  return `${pages} صفحة`;
}

function renderPlans() {
  const plans = Array.isArray(data.plans) ? data.plans : [];
  $('#plans-grid').innerHTML = plans
    .map(
      (p) => `<article class="plan-card">
        <div class="plan-preview">
          <img src="${p.preview.src}" alt="${escapeHtml(text(p.title))}" width="${p.preview.width}" height="${p.preview.height}" loading="lazy">
        </div>
        <div class="plan-body">
          <div class="plan-meta">
            <span class="plan-cat">${escapeHtml(text(p.category))}</span>
            <span class="plan-format"><bdi>${escapeHtml(p.format)} · ${formatPageCount(p.pages)}</bdi></span>
          </div>
          <h3>${escapeHtml(text(p.title))}</h3>
          <a class="plan-open" href="${escapeHtml(p.file)}" target="_blank" rel="noopener noreferrer">${copy[lang].openPlan}</a>
        </div>
      </article>`
    )
    .join('');

  const htmlPlans = Array.isArray(data.htmlPlans) ? data.htmlPlans : [];
  $('#html-plans-row').innerHTML = htmlPlans
    .map(
      (hp) => `<a class="html-plan-card" href="${escapeHtml(hp.file)}" target="_blank" rel="noopener noreferrer">
        <div>
          <strong>${escapeHtml(text(hp.title))}</strong>
          <small>${escapeHtml(text(hp.note))}</small>
        </div>
        <span class="html-plan-arrow" aria-hidden="true">↗</span>
      </a>`
    )
    .join('');
}

function renderReelFilters() {
  const list = Array.isArray(data.videoReels) ? data.videoReels : [];
  const cats = [
    ['all', copy[lang].reelAll],
    ['realestate', copy[lang].reelRealestate],
    ['hirs', copy[lang].reelHirs],
    ['gezawy', copy[lang].reelGezawy],
    ['services', copy[lang].reelServices],
    ['ai', copy[lang].reelAi]
  ];
  const count = (key) => (key === 'all' ? list.length : list.filter((r) => r.category === key).length);
  $('#reel-filters').innerHTML = cats
    .map(
      ([k, label]) => `<button type="button" class="filter-button ${activeReelFilter === k ? 'active' : ''}" data-reel-filter="${k}" aria-pressed="${activeReelFilter === k}">
        <span>${label}</span>
        <span class="filter-count">(${count(k)})</span>
      </button>`
    )
    .join('');
}

function renderVideoReels() {
  const list = Array.isArray(data.videoReels) ? data.videoReels : [];
  const items = activeReelFilter === 'all' ? list : list.filter((r) => r.category === activeReelFilter);
  $('#reels-player-grid').innerHTML = items
    .map(
      (r) => `<button type="button" class="reel-card-btn" data-video-src="${escapeHtml(r.src)}" data-video-title="${escapeHtml(text(r.title))}">
        <div class="reel-card-thumb ${r.orientation === 'landscape' ? 'is-landscape' : ''}">
          <img src="${r.poster}" alt="${escapeHtml(text(r.title))}" width="${r.width}" height="${r.height}" loading="lazy">
          <span class="reel-dur"><bdi>${escapeHtml(r.duration)}</bdi></span>
          <div class="reel-play" aria-hidden="true"><span>▶</span></div>
        </div>
        <div class="reel-card-meta">
          <strong>${escapeHtml(text(r.title))}</strong>
          <span>${copy[lang].playReelLabel}</span>
        </div>
      </button>`
    )
    .join('');
}

function renderPublished() {
  const list = Array.isArray(data.publishedPosts) ? data.publishedPosts : [];
  $('#published-grid').innerHTML = list
    .map(
      (p) => `<a class="published-card" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">
        <div class="published-media">
          <img src="${p.src}" alt="${escapeHtml(text(p.title))}" width="${p.width}" height="${p.height}" loading="lazy">
        </div>
        <div class="published-body">
          <div class="published-meta">
            <span>${escapeHtml(text(p.brand))}</span>
            <span>${formatDate(p.date)}</span>
          </div>
          <h3>${escapeHtml(text(p.title))}</h3>
          <span class="published-cta">${copy[lang].openPost}</span>
        </div>
      </a>`
    )
    .join('');
}

function openVideoLightbox(src, title, trigger) {
  const dlg = $('#video-lightbox');
  const player = $('#video-lightbox-player');
  lastVideoTrigger = trigger || null;
  $('#video-lightbox-title').textContent = title || '';
  player.src = src;
  if (typeof dlg.showModal === 'function') {
    dlg.showModal();
  } else {
    dlg.setAttribute('open', '');
  }
  player.play().catch(() => {});
}

function closeVideoLightbox() {
  const dlg = $('#video-lightbox');
  const player = $('#video-lightbox-player');
  player.pause();
  player.removeAttribute('src');
  player.load();
  if (typeof dlg.close === 'function' && dlg.open) {
    dlg.close();
  } else {
    dlg.removeAttribute('open');
  }
  if (lastVideoTrigger && typeof lastVideoTrigger.focus === 'function') {
    lastVideoTrigger.focus();
  }
}

function renderCreative() {
  $('#creative-grid').innerHTML = data.creatives
    .map(
      (v) => `<a class="creative-card" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">
        <div class="reel-media">
          <img src="${v.poster.src}" alt="${escapeHtml(text(v.poster.alt))}" width="${v.poster.width}" height="${v.poster.height}" loading="lazy">
          <div class="reel-play" aria-hidden="true"><span>▶</span></div>
        </div>
        <div class="creative-body">
          <h3>${escapeHtml(text(v.title))}</h3>
          <p>${escapeHtml(text(v.description))}</p>
          <span class="creative-cta">${copy[lang].watchReel}</span>
        </div>
      </a>`
    )
    .join('');
}

function renderDemos() {
  $('#demo-grid').innerHTML = data.demos
    .map(
      (d) => `<article class="demo-card">
        <div class="demo-media">
          <img src="${d.poster.src}" alt="${escapeHtml(text(d.poster.alt))}" width="${d.poster.width}" height="${d.poster.height}" loading="lazy">
        </div>
        <div class="demo-body">
          <span class="demo-badge">${copy[lang].prototype}</span>
          <h3>${escapeHtml(text(d.title))}</h3>
          <p>${escapeHtml(text(d.instruction))}</p>
          ${lang === 'en' && d.language === 'ar' ? `<p class="demo-lang-note">${copy.en.demoLangNote}</p>` : ''}
          <div class="event-flow" aria-label="${copy[lang].proposedEventsLabel}">
            ${d.proposedEvents.map((ev) => `<span class="event-chip">${escapeHtml(ev)}</span>`).join('<span aria-hidden="true">→</span>')}
          </div>
          <a class="demo-open-link" href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer">${copy[lang].openDemo}</a>
        </div>
      </article>`
    )
    .join('');
}

function openLightbox(src, alt, trigger) {
  const dlg = $('#lightbox');
  lastZoomTrigger = trigger || null;
  $('#lightbox-img').src = src;
  $('#lightbox-img').alt = alt || '';
  $('#lightbox-caption').textContent = alt || '';
  if (typeof dlg.showModal === 'function') {
    dlg.showModal();
  } else {
    dlg.setAttribute('open', '');
  }
}

function closeLightbox() {
  const dlg = $('#lightbox');
  if (typeof dlg.close === 'function' && dlg.open) {
    dlg.close();
  } else {
    dlg.removeAttribute('open');
  }
  if (lastZoomTrigger && typeof lastZoomTrigger.focus === 'function') {
    lastZoomTrigger.focus();
  }
}

function setupEvents() {
  $('#language-toggle').addEventListener('click', () => {
    const openIds = $$('details.case-details-wrap[open]').map((el) => el.id);
    setLanguage(lang === 'ar' ? 'en' : 'ar');
    openIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.open = true;
    });
  });

  const menuToggle = $('.menu-toggle');
  const nav = $('#main-nav');
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? copy[lang].closeMenuLabel : copy[lang].openMenuLabel);
  });

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', copy[lang].openMenuLabel);
    }
  });

  $('#case-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    renderFilters();
    renderCases(false);
  });

  $('#client-prev').addEventListener('click', () => {
    $('#client-track').scrollBy({ left: lang === 'ar' ? 240 : -240, behavior: 'smooth' });
  });

  $('#client-next').addEventListener('click', () => {
    $('#client-track').scrollBy({ left: lang === 'ar' ? -240 : 240, behavior: 'smooth' });
  });

  $('#client-track').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-case-id]');
    if (!chip) return;
    const id = chip.dataset.caseId;
    if (location.hash === `#case-${id}`) {
      renderCases(true);
    } else {
      location.hash = `case-${id}`;
    }
  });

  $('.ab-switcher').addEventListener('click', (e) => {
    const tab = e.target.closest('[data-variant]');
    if (!tab) return;
    renderAbVariant(tab.dataset.variant);
  });

  $('#copy-email').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const email = btn.dataset.email;
    const span = btn.querySelector('span');
    try {
      await navigator.clipboard.writeText(email);
      span.textContent = copy[lang].copiedEmail;
      setTimeout(() => { span.textContent = copy[lang].copyEmail; }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  document.addEventListener('click', (e) => {
    const zoomBtn = e.target.closest('[data-zoom-src]');
    if (zoomBtn) {
      openLightbox(zoomBtn.dataset.zoomSrc, zoomBtn.dataset.zoomAlt, zoomBtn);
      return;
    }
    const vidBtn = e.target.closest('[data-video-src]');
    if (vidBtn) {
      openVideoLightbox(vidBtn.dataset.videoSrc, vidBtn.dataset.videoTitle, vidBtn);
    }
  });

  $('#reel-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-reel-filter]');
    if (!btn) return;
    activeReelFilter = btn.dataset.reelFilter;
    renderReelFilters();
    renderVideoReels();
  });

  $('#lightbox-close').addEventListener('click', closeLightbox);
  $('#lightbox').addEventListener('click', (e) => {
    if (e.target === $('#lightbox')) closeLightbox();
  });
  $('#lightbox').addEventListener('close', () => {
    if (lastZoomTrigger && typeof lastZoomTrigger.focus === 'function') {
      lastZoomTrigger.focus();
    }
  });

  $('#video-lightbox-close').addEventListener('click', closeVideoLightbox);
  $('#video-lightbox').addEventListener('click', (e) => {
    if (e.target === $('#video-lightbox')) closeVideoLightbox();
  });
  $('#video-lightbox').addEventListener('close', () => {
    const player = $('#video-lightbox-player');
    player.pause();
    player.removeAttribute('src');
    player.load();
    if (lastVideoTrigger && typeof lastVideoTrigger.focus === 'function') {
      lastVideoTrigger.focus();
    }
  });

  window.addEventListener('hashchange', () => {
    if (getHashCaseId()) renderCases(true);
  });

  const scrollTopBtn = $('#scroll-top-btn');
  if (scrollTopBtn) {
    const toggleScrollTop = () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 360);
    };
    window.addEventListener('scroll', toggleScrollTop, { passive: true });
    toggleScrollTop();
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

async function init() {
  const response = await fetch('portfolio.json');
  if (!response.ok) throw new Error('portfolio.json could not be loaded');
  data = await response.json();
  $('#year').textContent = '2026';
  setupEvents();
  setLanguage(lang);
  if (getHashCaseId()) {
    renderCases(true);
  }
}

init().catch((error) => {
  console.error(error);
});
