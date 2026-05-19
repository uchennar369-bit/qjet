const contactDetails = {
    phone: "40217777",
    tollFree: "800-3835"
};

const translations = {
    en: {
        investor: "Investor Relations",
        tollFree: "Toll Free Number",
        callCenter: "Call Center",
        about: "About Us",
        whatWeDo: "What We Do",
        whoWeAre: "Who We Are",
        strategy: "Our Strategy",
        customers: "Our Customers",
        visionMission: "QJET Vision, Mission & Values",
        csr: "Corporate Social Responsibility",
        employee: "Employee Wellbeing & Development",
        governance: "Ethical Governance & National Alignment",
        environment: "Environmental Responsibility",
        productsServices: "Products & Services",
        products: "Products",
        services: "Services",
        jetA1: "Jet A-1 Fuel",
        gasoline: "Gasoline & Diesel",
        intoplane: "Into-Plane Refueling Services",
        fuelFarm: "Fuel Farm Storage Facilities",
        aviationCompliance: "Aviation Compliance",
        sustainability: "Sustainability",
        environmentalManagement: "Environmental Management System",
        qualityManagement: "Quality Management System",
        securityManagement: "Security Management System",
        safetyManagement: "Safety Management System",
        technical: "Technical Data",
        productQuality: "Product Quality Control",
        maintenance: "Maintenance",
        certification: "Certification & Memberships",
        iata: "IATA Membership",
        jig: "Joint Inspection Group (JIG) Membership",
        integratedManagement: "Integrated Management System",
        media: "Media Center",
        contact: "Contact Us",
        faqs: "FAQs",
        searchTitle: "Search QJET",
        searchLabel: "What are you looking for?",
        noResults: "No matching pages found.",
        phoneAlert: "Call Center: ",
        tollFreeAlert: "Toll Free Number: ",
        readMore: "Read More",
        productsHeading: "Products and Services",
        providedBy: "Provided by: Qatar Jet Fuel Company (QJET)",
        suppliedBy: "Supplied by: Qatar Jet Fuel Company (QJET)",
        serviceCardIntoplane: "Safe aircraft refueling operations for commercial, cargo, private, VIP, charter, and emergency flights.",
        serviceCardFuelFarm: "Storage and handling facilities built for dependable aviation fuel operations.",
        aboutIntroTitle: "About Us",
        aboutIntroText: "Qatar Jet Fuel Company (QJET) is the leading provider of the Aviation Fuel at Qatar Airports",
        visionTitle: "Our Vision",
        missionTitle: "Our Mission",
        valuesTitle: "Our Values",
        visionText: "To be the region's most forward-thinking aviation fuel supplier-enabling the future of flight through digital leadership, sustainable growth, and seamless service at the heart of the world's most dynamic air corridors.",
        missionText: "To power Qatar's aviation ecosystem by delivering safe, efficient, and sustainable JET-A1 fueling services-driven by innovation, operational excellence, and a customer-first mindset.",
        valuesText: "QJET values integrity, safety, excellence, and sustainability in every drop of fuel we deliver.",
        newsTitle: "Press Release & News",
        viewAllNews: "View all News",
        newsOneTitle: "QJET Joins JIG (JITS) Inspection Program",
        newsOneText: "QJET Joins JIG (JITS) Inspection Program to Strengthen Global Standards in Aviation Fueling",
        newsTwoTitle: "QJET Launches Service Level 2 Refueling Operations for Qatar Airways at HIA",
        newsTwoText: "Effective August 2025, QJET commenced Service Level 2 (SL2) refueling operations for Qatar Airways, enhancing operational efficiency.",
        careers: "Careers",
        news: "News",
        events: "Events",
        mediaGallery: "Media Gallery",
        gasolineFueling: "Gasoline Fueling",
        jetA1Short: "Jet A1",
        home: "Home",
        privacy: "Privacy Policy",
        whistle: "Whistle Blowing",
        terms: "Terms & Conditions",
        footerRights: "All rights reserved",
        footerCopyright: "Copyright © 2026, QJET All rights reserved",
        share: "Share :",
        office: "Office",
        pageNotFound: "Page Not Found",
        pageNotFoundDesc: "The requested QJET page could not be found.",
        pageNotFoundBody: "Please choose another page from the navigation menu.",
        searchPlaceholder: "Search"
    },
    ar: {
        investor: "علاقات المستثمرين",
        tollFree: "الرقم المجاني",
        callCenter: "مركز الاتصال",
        about: "من نحن",
        whatWeDo: "ماذا نفعل",
        whoWeAre: "من نحن",
        strategy: "استراتيجيتنا",
        customers: "عملاؤنا",
        visionMission: "رؤية ورسالة وقيم كيوجت",
        csr: "المسؤولية الاجتماعية للشركات",
        employee: "رفاهية وتطوير الموظفين",
        governance: "الحوكمة الأخلاقية والمواءمة الوطنية",
        environment: "المسؤولية البيئية",
        productsServices: "المنتجات والخدمات",
        products: "المنتجات",
        services: "الخدمات",
        jetA1: "وقود Jet A-1",
        gasoline: "البنزين والديزل",
        intoplane: "خدمات تزويد الطائرات بالوقود",
        fuelFarm: "مرافق تخزين الوقود",
        aviationCompliance: "الامتثال في الطيران",
        sustainability: "الاستدامة",
        environmentalManagement: "نظام الإدارة البيئية",
        qualityManagement: "نظام إدارة الجودة",
        securityManagement: "نظام إدارة الأمن",
        safetyManagement: "نظام إدارة السلامة",
        technical: "البيانات الفنية",
        productQuality: "مراقبة جودة المنتج",
        maintenance: "الصيانة",
        certification: "الشهادات والعضويات",
        iata: "عضوية إياتا",
        jig: "عضوية مجموعة التفتيش المشتركة (JIG)",
        integratedManagement: "نظام الإدارة المتكامل",
        media: "المركز الإعلامي",
        contact: "اتصل بنا",
        faqs: "الأسئلة الشائعة",
        searchTitle: "البحث في كيوجت",
        searchLabel: "ما الذي تبحث عنه؟",
        noResults: "لا توجد صفحات مطابقة.",
        phoneAlert: "مركز الاتصال: ",
        tollFreeAlert: "الرقم المجاني: ",
        readMore: "اقرأ المزيد",
        productsHeading: "المنتجات والخدمات",
        suppliedBy: "المورّد: شركة قطر لوقود الطائرات (كيوجت)",
        serviceCardIntoplane: "عمليات آمنة لتزويد الطائرات بالوقود للرحلات التجارية والشحن والطائرات الخاصة وكبار الشخصيات والرحلات المستأجرة والطوارئ.",
        serviceCardFuelFarm: "مرافق تخزين ومناولة مصممة لعمليات وقود طيران موثوقة.",
        visionTitle: "رؤيتنا",
        missionTitle: "رسالتنا",
        valuesTitle: "قيمنا",
        visionText: "أن نكون موردا متقدما لوقود الطيران في المنطقة، ندعم مستقبل الطيران من خلال خدمة آمنة وتميز تشغيلي.",
        missionText: "دعم منظومة الطيران في قطر من خلال تقديم خدمات تزويد وقود JET-A1 آمنة وفعالة ومستدامة.",
        valuesText: "تلتزم كيوجت بالنزاهة والسلامة والتميز والاستدامة في كل قطرة وقود تقدمها.",
        home: "الرئيسية",
        privacy: "سياسة الخصوصية",
        whistle: "الإبلاغ عن المخالفات",
        terms: "الشروط والأحكام",
        footerRights: "جميع الحقوق محفوظة",
        footerCopyright: "حقوق النشر © 2026، كيوجت جميع الحقوق محفوظة",
        share: "مشاركة :",
        office: "المكتب",
        pageNotFound: "الصفحة غير موجودة",
        pageNotFoundDesc: "تعذر العثور على صفحة كيوجت المطلوبة.",
        pageNotFoundBody: "يرجى اختيار صفحة أخرى من قائمة التنقل.",
        searchPlaceholder: "بحث"
    }
};

const slideContent = {
    en: [
        "Qatar Jet Fuel Company",
        "QJET JET A1 Storage Facilities Inside HIA",
        "Aviation Compliance",
        "Aircraft Refueling Process"
    ],
    ar: [
        "عملية تزويد الطائرات بالوقود",
        "مرافق تخزين وقود JET A1 التابعة لكيوجت داخل مطار حمد الدولي",
        "الامتثال في الطيران",
        "تزويد الطائرات بالوقود"
    ]
};

const faqItems = [
    {
        question: { en: "What is Jet A-1 fuel?", ar: "ما هو وقود Jet A-1؟" },
        answer: {
            en: "Jet A-1 is a kerosene-based aviation fuel used in turbine engine aircraft. It is handled under strict quality standards and is one of the most widely used jet fuels worldwide.",
            ar: "وقود Jet A-1 هو وقود طيران قائم على الكيروسين يستخدم في الطائرات ذات المحركات التوربينية، ويتم التعامل معه وفق معايير صارمة للجودة."
        }
    },
    {
        question: { en: "How is Jet A-1 delivered to aircraft?", ar: "كيف يتم توصيل وقود Jet A-1 إلى الطائرات؟" },
        answer: {
            en: "Jet A-1 is delivered through hydrant systems and mobile fuel bowsers depending on the aircraft stand and the operation.",
            ar: "يتم توصيل وقود Jet A-1 عبر أنظمة الهيدرانت وصهاريج الوقود المتنقلة حسب موقف الطائرة وطبيعة العملية."
        }
    },
    {
        question: { en: "Which types of aircraft do you refuel?", ar: "ما أنواع الطائرات التي تزودونها بالوقود؟" },
        answer: {
            en: "QJET supports commercial airliners, cargo aircraft, private jets, VIP aircraft, charter flights, and emergency medical flights.",
            ar: "تدعم كيوجت الطائرات التجارية وطائرات الشحن والطائرات الخاصة وطائرات كبار الشخصيات والرحلات المستأجرة ورحلات الإسعاف الجوي."
        }
    },
    {
        question: { en: "How do you ensure fuel quality?", ar: "كيف تضمنون جودة الوقود؟" },
        answer: {
            en: "Fuel is checked through sampling, filtration, visual analysis, calibrated meters, inspections, and compliance-driven operating procedures.",
            ar: "يتم فحص الوقود من خلال أخذ العينات والترشيح والتحليل البصري والعدادات المعايرة والتفتيش وإجراءات التشغيل القائمة على الامتثال."
        }
    }
];

const pageData = {
    "/about-us": {
        title: { en: "About Us", ar: "من نحن" },
        description: {
            en: "Qatar Jet Fuel Company (QJET) is a leading provider of aviation fuel services at Qatar airports.",
            ar: "شركة قطر لوقود الطائرات (كيوجت) هي مزود رائد لخدمات وقود الطيران في مطارات قطر."
        },
        image: "img/qjet4.png",
        body: {
            en: `<img src="img/qjet1.png" alt="QJET aircraft refueling"><p>QJET supports Qatar's aviation ecosystem through safe, reliable, and efficient aviation fuel services.</p><h2>Who We Are</h2><p>We focus on operational excellence, safety, quality control, and customer-first service for airlines and airport operations.</p>`,
            ar: `<img src="img/qjet1.png" alt="تزويد الطائرات بالوقود"><p>تدعم كيوجت منظومة الطيران في قطر من خلال خدمات وقود طيران آمنة وموثوقة وفعالة.</p><h2>من نحن</h2><p>نركز على التميز التشغيلي والسلامة ومراقبة الجودة وخدمة العملاء في عمليات شركات الطيران والمطارات.</p>`
        }
    },
    "/what-we-do": {
        title: { en: "What We Do", ar: "ماذا نفعل" },
        description: { en: "Aviation fuel storage, handling, quality control, and into-plane refueling.", ar: "تخزين ومناولة وقود الطيران ومراقبة الجودة وتزويد الطائرات بالوقود." },
        image: "img/qjet1.png",
        body: { en: `<img src="img/qjet1.png" alt="Fueling vehicle"><p>QJET delivers aviation fuel from storage facilities to aircraft through controlled operating procedures and trained fueling teams.</p>`, ar: `<img src="img/qjet1.png" alt="مركبة تزويد بالوقود"><p>تنقل كيوجت وقود الطيران من مرافق التخزين إلى الطائرات من خلال إجراءات تشغيل محكمة وفرق تزويد مدربة.</p>` }
    },
    "/who-we-are": {
        title: { en: "Who We Are", ar: "من نحن" },
        description: { en: "A trusted aviation fueling partner for Qatar's airports.", ar: "شريك موثوق لتزويد وقود الطيران في مطارات قطر." },
        image: "img/qjet4.png",
        body: { en: `<p>QJET is built around safety, reliability, technical knowledge, and service discipline across every fueling operation.</p>`, ar: `<p>تقوم كيوجت على السلامة والموثوقية والمعرفة الفنية والانضباط في الخدمة عبر كل عملية تزويد بالوقود.</p>` }
    },
    "/our-strategy": {
        title: { en: "Our Strategy", ar: "استراتيجيتنا" },
        description: { en: "Safe growth, reliable supply, and excellent customer service.", ar: "نمو آمن وإمداد موثوق وخدمة عملاء متميزة." },
        image: "img/qjet2.png",
        body: { en: `<p>QJET's strategy focuses on operational resilience, high-quality fuel management, and efficient service delivery for airlines.</p>`, ar: `<p>تركز استراتيجية كيوجت على المرونة التشغيلية وإدارة الوقود عالية الجودة وتقديم خدمات فعالة لشركات الطيران.</p>` }
    },
    "/our-customers": {
        title: { en: "Our Customers", ar: "عملاؤنا" },
        description: { en: "Serving commercial, cargo, private, VIP, and emergency aircraft operators.", ar: "خدمة مشغلي الطائرات التجارية والشحن والخاصة وكبار الشخصيات والطوارئ." },
        image: "img/qjet3.png",
        body: { en: `<p>Our customers include airlines, cargo operators, business aviation, charter operators, and specialist flight services.</p>`, ar: `<p>يشمل عملاؤنا شركات الطيران ومشغلي الشحن والطيران الخاص ومشغلي الرحلات المستأجرة وخدمات الطيران المتخصصة.</p>` }
    },
    "/vision-mission-values": {
        title: { en: "QJET Vision, Mission & Values", ar: "رؤية ورسالة وقيم كيوجت" },
        description: { en: "Integrity, safety, excellence, and sustainability in every drop of fuel.", ar: "النزاهة والسلامة والتميز والاستدامة في كل قطرة وقود." },
        image: "img/qjet4.png",
        body: {
            en: `<h2>Our Vision</h2><p>${translations.en.visionText}</p><h2>Our Mission</h2><p>${translations.en.missionText}</p><h2>Our Values</h2><p>${translations.en.valuesText}</p>`,
            ar: `<h2>رؤيتنا</h2><p>${translations.ar.visionText}</p><h2>رسالتنا</h2><p>${translations.ar.missionText}</p><h2>قيمنا</h2><p>${translations.ar.valuesText}</p>`
        }
    },
    "/services": {
        title: { en: "Products & Services", ar: "المنتجات والخدمات" },
        description: { en: "Fuel products and aviation services supplied by Qatar Jet Fuel Company.", ar: "منتجات الوقود وخدمات الطيران التي تقدمها شركة قطر لوقود الطائرات." },
        image: "img/qjet2.png",
        listing: true
    },
    "/service-details/jeta1fuel": {
        title: { en: "Jet A-1 Fuel", ar: "وقود Jet A-1" },
        description: { en: "Supplied by: Qatar Jet Fuel Company (QJET)", ar: "المورّد: شركة قطر لوقود الطائرات (كيوجت)" },
        image: "img/banner-jet-a1-fuel.png",
        body: {
            en: `<img src="img/qjet-live-jet-a1-fuel.png" alt="Jet A-1 Fuel"><p>Jet A-1 is a high-performance aviation turbine fuel used globally in turbine-engine aircraft, including commercial airliners, cargo jets, business jets, and military aircraft. At Hamad International Airport (HIA) and Doha International Airport (DIA), Jet A-1 fuel is exclusively supplied and delivered by Qatar Jet Fuel Company (QJET).<br>The fuel is sourced directly from QatarEnergy&mdash;Qatar&rsquo;s national energy corporation and one of the world&rsquo;s leading LNG and petroleum producers. The integration of domestic refining with airport-based fueling infrastructure ensures exceptional supply reliability, product traceability, and fuel quality.</p><h2>Refining and Supply Chain</h2><p>&bull; &nbsp;&nbsp;<strong>Refining Source:</strong> Jet A-1 is produced at QatarEnergy&rsquo;s Ras Laffan and Mesaieed refineries, both operating under ISO standards and environmental compliance frameworks.<br>&bull; &nbsp;&nbsp;<strong>Pipeline Transfer:</strong> The refined fuel is transported via dedicated pipelines to QJET&rsquo;s main fuel depot located within Hamad International Airport.<br>&bull; &nbsp;&nbsp;<strong>Storage and Handling:</strong> QJET operates two fully operational fuel farm facilities, equipped with real-time monitoring, water detection systems, and multi-stage filtration.<br>The vertically integrated fuel supply chain&mdash;from QatarEnergy&rsquo;s refinery to aircraft wing&mdash;minimizes contamination risk and ensures full compliance with international aviation fuel handling protocols.</p><h2>Specifications and Certifications</h2><p>Jet A-1 fuel supplied by QJet complies with the following internationally recognized specifications:</p><table><tbody><tr><td>Standard</td><td>Description</td></tr><tr><td>DEF STAN 91-091</td><td>UK Ministry of Defence specification for Jet A-1</td></tr><tr><td>ASTM D1655</td><td>U.S. standard specification for aviation turbine fuels</td></tr><tr><td>IATA Guidance Material</td><td>Best practices for storage, handling, and quality control of aviation fuel</td></tr><tr><td>JIG Standards (JIG 1 &amp; 2)&nbsp;</td><td>Guidelines for into-plane operations, depot management, and hydrant fueling systems&nbsp;</td></tr></tbody></table><h2>Fuel Quality Assurance</h2><p>QJET follows rigorous quality assurance protocols throughout the fueling process:<br>&bull; &nbsp;&nbsp;Daily fuel sampling at depot and refueling points<br>&bull; &nbsp;&nbsp;On-site labratory analysis for density, temperature, water detection, and appearance<br>&bull; &nbsp;&nbsp;Coalescer filtration and water separation during both loading and dispensing operations&nbsp;<br>&bull; &nbsp;&nbsp;Filter monitor checks and differential pressure monitoring during into-plane fueling&nbsp;<br>&bull; &nbsp;&nbsp;Bonding and grounding procedures to prevent static discharge&nbsp;<br>&bull; &nbsp;&nbsp;Regular tank inspections and preventive maintenance to ensure system integrity&nbsp;<br>All procedures are audited in accordance with Joint Inspection Group (JIG) standards and the IATA Fuel Quality Pool (IFQP) program.</p>`,
            ar: `<img src="img/qjet2.png" alt="تخزين وقود Jet A-1"><p>وقود Jet A-1 هو وقود توربيني عالي الأداء يستخدم عالميا في الطائرات ذات المحركات التوربينية، بما في ذلك الطائرات التجارية وطائرات الشحن وطائرات الأعمال والطائرات العسكرية.</p><h2>التكرير وسلسلة الإمداد</h2><ul><li><strong>مصدر التكرير:</strong> ينتج وقود Jet A-1 وفق معايير صارمة للتكرير والبيئة.</li><li><strong>النقل عبر الأنابيب:</strong> ينقل الوقود عبر أنظمة مخصصة إلى مستودعات وقود المطارات.</li><li><strong>التخزين والمناولة:</strong> تشغل كيوجت مرافق تخزين وقود مزودة بالمراقبة والترشيح وضوابط الجودة.</li></ul><h2>المواصفات والشهادات</h2><table><tr><td>المعيار</td><td>الوصف</td></tr><tr><td>DEF STAN 91-091</td><td>مواصفة وزارة الدفاع البريطانية لوقود Jet A-1</td></tr><tr><td>ASTM D1655</td><td>المواصفة الأمريكية القياسية لوقود التوربينات الجوية</td></tr><tr><td>إرشادات IATA</td><td>أفضل الممارسات لتخزين ومناولة وقود الطيران</td></tr><tr><td>معايير JIG</td><td>إرشادات لإدارة المستودعات وتزويد الطائرات بالوقود</td></tr></table><h2>ضمان جودة الوقود</h2><p>تتبع كيوجت إجراءات أخذ العينات والترشيح والكشف عن الماء ومراقبة العدادات والربط والتأريض والتفتيش والصيانة.</p>`
        }
    },
    "/service-details/gasoline": {
        title: { en: "Gasoline & Diesel", ar: "البنزين والديزل" },
        description: { en: "Provided by: Qatar Jet Fuel Company (QJET)", ar: "المورّد: شركة قطر لوقود الطائرات (كيوجت)" },
        image: "img/banner-gasoline-diesel.png",
        body: { en: `<img src="img/qjet-live-gasoline-diesel.png" alt="Gasoline and Diesel"><p><strong>Provided by:</strong> Qatar Jet Fuel Company (QJET)<br><strong>Distributed at:</strong> Airside Service Stations &ndash; Hamad International Airport (HIA)</p><h2>Gasoline:</h2><p>QJET supplies Super Gasoline 95 Octane for approved airside vehicles and ground service equipment at Hamad International Airport (HIA). The fuel is directly procured from WOQOD, Qatar&rsquo;s sole fuel distribution company and QJET&rsquo;s parent organization.</p><h2>Diesel:</h2><p>QJET provides Diesel for a wide range of diesel-powered vehicles and heavy-duty ground service equipment at HIA and DIA. The diesel is supplied by WOQOD and handled by QJET through secure and compliant fueling infrastructure located on the airside.</p>`, ar: `<img src="img/qjet-live-gasoline-diesel.png" alt="عمليات البنزين والديزل"><p>يدعم البنزين والديزل العمليات الأرضية ومركبات خدمات المطار وأنشطة دعم الطيران التجاري.</p>` }
    },
    "/service-details/intoplane-refueling": {
        title: { en: "Into-Plane Refueling Services", ar: "خدمات تزويد الطائرات بالوقود" },
        description: { en: "Aviation Refuelling Solutions", ar: "توصيل آمن للوقود مباشرة إلى الطائرات." },
        image: "img/banner-intoplane-refueling.png",
        body: { en: `<img src="img/qjet-live-intoplane-refueling.png" alt="Into-Plane Refueling Services"><p>QJET provide world-class Into-Plane Refueling Services at both Hamad International Airport (HIA) and Doha International Airport (DIA), using a modern fleet of hydrant dispensers and Refueller trucks to deliver safe, accurate, and efficient aircraft fueling.<br>Whether servicing wide-body international flights or narrow-body regional operations, our refueling teams operate 24/7 to ensure every aircraft departs on time &mdash; fueled to specification and in full compliance with global aviation standards.</p><h2>Strategic Operations at Qatar&rsquo;s Key Airports</h2><p><strong>Hamad International Airport (HIA):</strong><br>&bull; &nbsp;&nbsp;High-capacity hydrant fueling system across all stands<br>&bull; &nbsp;&nbsp;Rapid turnaround for long-haul and transit flights<br>&bull; &nbsp;&nbsp;Coordinated fueling support for Qatar Airways and global carriers<br><strong>Doha International Airport (DIA):</strong><br>&bull; &nbsp;&nbsp;Refueller truck operations for parked and remote stand aircraft<br>&bull; &nbsp;&nbsp;Flexible support for charters, VIPs, and military movements<br>&bull; &nbsp;&nbsp;Seamless integration with airport ground handling teams</p><h2>Hydrant Dispensers &amp; Refuellers</h2><p>We operate a specialized fleet to match all operational environments:<br>Hydrant Dispensers:<br>&bull; &nbsp;&nbsp;Connected directly to the underground fuel hydrant system<br>&bull; &nbsp;&nbsp;Ideal for main terminals and contact gates at Hamad International Airport (HIA)<br>&bull; &nbsp;&nbsp;High flow rates for wide-body aircraft<br>&bull; &nbsp;&nbsp;Advanced metering and control systems</p><h2>Refueller Trucks</h2><p>&bull; &nbsp;&nbsp;Mobile fueling for remote and non-hydrant stands<br>&bull; &nbsp;&nbsp;Used extensively at Doha International Airport (DIA) and selected Hamad International Airport (HIA) locations<br>&bull; &nbsp;&nbsp;Ranging from 40,000L, including double-unit capacities<br>&bull; &nbsp;&nbsp;Equipped with filtration systems, pressure controls, and fail-safe mechanisms</p><h2>Safety, Quality &amp; Compliance</h2><p>Our refueling operations meet and exceed international aviation standards:<br>&bull; &nbsp;&nbsp;IATA JIG Guidelines<br>&bull; &nbsp;&nbsp;ICAO and QCAA Regulations<br>&bull; &nbsp;&nbsp;Routine fuel quality testing and inspections<br>&bull; &nbsp;&nbsp;Real-time monitoring and emergency response readiness<br>All fueling staff are JIG-trained and certified, with regular performance audits and safety drills conducted at both airports.</p><h2>Smart Fueling Operations</h2><p>We leverage advanced digital tools for operational efficiency:<br>&bull; &nbsp;&nbsp;Real-time fuel transaction data<br>&bull; &nbsp;&nbsp;E-signatures and digital Proof of Delivery (FDNs)<br>&bull; &nbsp;&nbsp;Integration with airport AODB and airline dispatch systems<br>&bull; &nbsp;&nbsp;KPI dashboards and SLA performance tracking for contract customers</p><h2>Service Options</h2><p>We offer Into-Plane services under both Service Level 1 (SL1) and Service Level 2 (SL2) arrangements:&nbsp;<br>&bull; &nbsp;&nbsp;SL1: Contracted by the Customer with Sales &amp; Marketing Team<br>&bull; &nbsp;&nbsp;SL2: Contracted by the Customer with Sales &amp; Marketing Team</p><h2>Trusted by Leading Airlines</h2><p>We proudly fuel:<br>&bull;&nbsp; &nbsp; Qatar Airways (primary customer)<br>&bull; &nbsp;&nbsp;Regional and international carriers<br>&bull; &nbsp;&nbsp;Private, VIP, and governmental aircraft</p>`, ar: `<img src="img/qjet-live-intoplane-refueling.png" alt="تزويد الطائرات بالوقود"><p>تقدم كيوجت خدمات تزويد الطائرات بالوقود للطائرات التجارية والشحن والخاصة وكبار الشخصيات والرحلات المستأجرة والإسعاف الجوي.</p><h2>السلامة التشغيلية</h2><p>تنفذ عمليات التزويد بالوقود فرق مدربة باستخدام إجراءات محكمة وفحوصات جودة ومعدات معايرة.</p>` }
    },
    "/service-details/fuel-farm-storage": {
        title: { en: "Fuel Farm Storage Facilities", ar: "مرافق تخزين الوقود" },
        description: { en: "Depot Operations serve as storage facilities for Jet A-1 fuel", ar: "مرافق تخزين ومناولة لوقود الطيران." },
        image: "img/qjet-live-fuel-farm-storage.png",
        body: { en: `<img src="img/qjet-live-fuel-farm-storage.png" alt="Fuel Farm Storage Facilities"><h2>Fuel Storage Facilities at Hamad International Airport</h2><p><strong>Midfield Fuel Farm &amp; Western Fuel Farm</strong><br>At Hamad International Airport (HIA), aviation fuel is stored, handled, and distributed through two modern, high-capacity fuel farms &mdash; the Midfield Fuel Farm and the Western Fuel Farm. Together, they form a critical infrastructure backbone that supports safe, efficient, and uninterrupted refueling operations at one of the world&rsquo;s busiest aviation hubs.</p><h2>Midfield Fuel Farm</h2><p><strong>Primary Storage &amp; Hydrant Supply Hub</strong><br>Strategically located near the central terminal area, the Midfield Fuel Farm serves as the main operational center for aviation fuel supply at Hamad International Airport (HIA). It is directly connected to the airport&rsquo;s underground hydrant fueling network, enabling rapid and efficient Jet A-1 fuel delivery to all contact gates and remote stands.</p><p><strong>Key Features:</strong><br>&bull; &nbsp;&nbsp;Large-Capacity Storage Tanks: Multiple above-ground vertical tanks to meet operational JET A1 demands.<br>&bull; &nbsp;&nbsp;Pipeline Integration: Connected to the QatarEnergy (QE) pipeline for continuous Jet A-1 supply<br>&bull; &nbsp;&nbsp;Pump and Filtration Skids: High-efficiency centrifugal pumps and filtration units ensuring outbound fuel quality assurance<br>&bull; &nbsp;&nbsp;Automated Tank Gauging (ATG): Real-time level monitoring, temperature control, and leak detection systems<br>&bull; &nbsp;&nbsp;Fire Safety Systems: Fully compliant with National Fire Protection Association (NFPA) standards, equipped with firewater tanks, foam systems, and automated emergency shutoffs<br>&bull; &nbsp;&nbsp;Operations Control Center: Monitors inbound/outbound fuel flows, stock levels, and hydrant pressure in real-time</p><h2>Western Fuel Farm</h2><p><strong>Secondary Storage &amp; Operational Redundancy</strong><br>The Western Fuel Farm functions as a Secondary Storage Facility, ensuring continued operations during peak demand periods, maintenance downtime, or supply disruptions. Its strategic location offers logistical separation to enhance business continuity and support disaster recovery planning.</p><p><strong>Key Features:</strong><br>&bull; &nbsp;&nbsp;Supplemental Storage Tanks: Designed for bulk fuel holding and overflow capacity<br>&bull; &nbsp;&nbsp;Dedicated Fuel Transfer Lines: Can feed the hydrant system or transfer fuel to Midfield via cross-connects<br>&bull; &nbsp;&nbsp;Tanker Loading/Unloading Bays: Facilitate fuel receipt via road tankers during contingency scenarios<br>&bull; &nbsp;&nbsp;Emergency Response Integration: Serves as a fallback control point with full HSSE compliance<br>&bull; &nbsp;&nbsp;Strategic Buffer: Ensures fuel supply resilience in case of upstream supply interruptions or airport-wide emergencies</p><h2>Safety, Compliance &amp; Monitoring</h2><p>Both fuel farms operate under stringent regulatory and technical standards, including:<br>&bull; &nbsp;&nbsp;IATA JIG 1 &amp; JIG 2 Guidelines<br>&bull; &nbsp;&nbsp;ICAO Annex 14 &amp; Qatar Civil Aviation Authority (QCAA) Regulations<br>&bull; &nbsp;&nbsp;Environmental Compliance: Spill containment, vapor recovery, and groundwater protection<br>&bull; &nbsp;&nbsp;24/7 HSSE Monitoring &amp; Security: CCTV, access control, and emergency response protocols<br>&bull; &nbsp;&nbsp;Digital Integration: SCADA-based control systems for precise management of storage and fueling operations</p><h2>Operational Integration</h2><p>The Midfield and Western Fuel Farms are fully integrated with:<br>&bull; &nbsp;&nbsp;HIA&rsquo;s Aircraft Hydrant Fueling System (AHFS)<br>&bull; &nbsp;&nbsp;Into-Plane fueling operations via hydrant dispensers and refueller trucks<br>&bull; &nbsp;&nbsp;Airport Operational Databases (AODB) and airline scheduling systems</p><h2>Commitment to Fueling Excellence</h2><p>Together, these facilities provide a robust, redundant, and safe fuel supply infrastructure capable of meeting the demands of:<br>&bull; &nbsp;&nbsp;Qatar Airways&rsquo; global fleet<br>&bull; &nbsp;&nbsp;International airlines operating into HIA<br>&bull; &nbsp;&nbsp;VIP, cargo, charter, and military aircraft<br>They are managed by certified personnel, audited regularly, and aligned with QatarEnergy, Qatar Civil Aviation Authority (QCAA), and international best practices.</p><h2>QJET Service Stations at Hamad International Airport</h2><p>QJET operates two dedicated service stations exclusively serving companies operating within the premises of Hamad International Airport (HIA). These stations provide essential fuel supply and support to HIA stakeholders, ensuring seamless operations within the airport environment.</p><p><strong>Available Fuels:</strong><br>&bull; &nbsp;&nbsp;Gasoline<br>&bull; &nbsp;&nbsp;Diesel</p>`, ar: `<img src="img/qjet-live-fuel-farm-storage.png" alt="مرافق تخزين الوقود"><p>تدعم مرافق تخزين الوقود التخزين الآمن والترشيح والمراقبة واستمرارية إمدادات وقود الطيران.</p>` }
    },
    "/aviation-compliance": {
        title: { en: "Aviation Compliance", ar: "الامتثال في الطيران" },
        description: { en: "Operational practices aligned with aviation fuel safety and quality standards.", ar: "ممارسات تشغيلية متوافقة مع معايير سلامة وجودة وقود الطيران." },
        image: "img/qjet4.png",
        body: { en: `<p>QJET maintains compliance-focused procedures for safety, quality control, inspections, fuel handling, and operator training.</p>`, ar: `<p>تحافظ كيوجت على إجراءات تركز على الامتثال في السلامة ومراقبة الجودة والتفتيش ومناولة الوقود وتدريب المشغلين.</p>` }
    },
    "/contact-us": {
        title: { en: "Contact Us", ar: "اتصل بنا" },
        description: { en: "Reach Qatar Jet Fuel Company.", ar: "تواصل مع شركة قطر لوقود الطائرات." },
        image: "img/qjet4.png",
        contact: true
    },
    "/faqs": {
        title: { en: "FAQs", ar: "الأسئلة الشائعة" },
        description: { en: "Frequently asked aviation fuel questions.", ar: "أسئلة شائعة حول وقود الطيران." },
        image: "img/qjet2.png",
        faq: true
    },
    "/media-center": {
        title: { en: "Media Center", ar: "المركز الإعلامي" },
        description: { en: "News, announcements, and media updates.", ar: "الأخبار والإعلانات والتحديثات الإعلامية." },
        image: "img/qjet3.png",
        body: { en: `<p>Media center content, news, announcements, and gallery items can be added here as the site grows.</p>`, ar: `<p>يمكن إضافة محتوى المركز الإعلامي والأخبار والإعلانات ومعرض الصور هنا مع تطور الموقع.</p>` }
    },
    "/technical-data": {
        title: { en: "Technical Data", ar: "البيانات الفنية" },
        description: { en: "Product quality control and maintenance information.", ar: "معلومات مراقبة جودة المنتج والصيانة." },
        image: "img/qjet2.png",
        body: { en: `<p>Technical data pages include product quality control, maintenance practices, and aviation fuel handling information.</p>`, ar: `<p>تشمل صفحات البيانات الفنية مراقبة جودة المنتج وممارسات الصيانة ومعلومات مناولة وقود الطيران.</p>` }
    },
    "/product-quality-control": {
        title: { en: "Product Quality Control", ar: "مراقبة جودة المنتج" },
        description: { en: "Fuel quality checks and assurance procedures.", ar: "فحوصات جودة الوقود وإجراءات الضمان." },
        image: "img/qjet2.png",
        body: { en: `<p>Fuel quality is managed through sampling, filtration, visual checks, density and water detection, calibrated meters, and regular inspections.</p>`, ar: `<p>تدار جودة الوقود من خلال أخذ العينات والترشيح والفحوصات البصرية وقياس الكثافة والكشف عن الماء والعدادات المعايرة والتفتيش المنتظم.</p>` }
    },
    "/maintenance": {
        title: { en: "Maintenance", ar: "الصيانة" },
        description: { en: "Preventive maintenance for reliable fueling operations.", ar: "صيانة وقائية لعمليات تزويد وقود موثوقة." },
        image: "img/qjet1.png",
        body: { en: `<p>Maintenance routines support safe, reliable, and continuous fuel storage and delivery operations.</p>`, ar: `<p>تدعم إجراءات الصيانة عمليات تخزين وتسليم الوقود بصورة آمنة وموثوقة ومستمرة.</p>` }
    }
};

Object.assign(pageData, {
    "/about-us": {
        ...pageData["/about-us"],
        image: "img/banner-about-us.png",
        aboutLanding: true,
        body: {
            ...pageData["/about-us"].body,
            en: `<p>Qatar Jet Fuel Company (QJET) is the leading provider of the Aviation Fuel at Qatar Airports</p>`
        }
    },
    "/what-we-do": {
        ...pageData["/what-we-do"],
        image: "img/banner-what-we-do.png",
        body: {
            ...pageData["/what-we-do"].body,
            en: `<img src="img/qjet-original-what-we-do.png" alt="QJet Logo"><p>We specialize in the reliable supply and distribution of high-quality Jet A-1 aviation fuel at Hamad International (HIA) and Doha International Airport (DIA), ensuring safe, efficient, and on-time refueling services for commercial airlines, private jets, and cargo aircraft. Our operations prioritize stringent safety standards, environmental compliance, and seamless coordination with airport authorities to support uninterrupted flight operations. With a focus on quality assurance, logistics efficiency, and customer satisfaction, we are a trusted partner in powering aviation.</p>`
        }
    },
    "/who-we-are": {
        ...pageData["/who-we-are"],
        image: "img/banner-who-we-are.png",
        description: {
            ...pageData["/who-we-are"].description,
            en: "Qatar Jet Fuel Company (QJET), subsidiary of WOQOD"
        },
        body: {
            ...pageData["/who-we-are"].body,
            en: `<img src="img/qjet-original-who-we-are.png" alt="QJet Logo"><p>Established in 1990, Qatar Jet Fuel Company (QJET) is a leading provider of aviation fuel services in Qatar. Originally formed under the management of the National Oil Distribution Company (NODCO)-a subsidiary of Qatar Petroleum-QJET began operations with a 60% shareholding by Qatar Petroleum (via NODCO) and 40% by the Qatar Industrial Manufacturing Company (QIMCO). On July 1, 2003, NODCO's 60% stake was officially transferred to Qatar Fuel Company (WOQOD).</p><p>QJet plays a critical role in supporting Qatar's aviation infrastructure by delivering high-quality JET A-1 fuel supply services at both Doha International Airport (DIA) and Hamad International Airport (HIA). With decades of operational experience and a commitment to safety, efficiency, and sustainability, QJET is recognized as a cornerstone of Qatar's aviation fuel logistics sector.</p>`
        }
    },
    "/our-strategy": {
        ...pageData["/our-strategy"],
        image: "img/banner-our-strategy.png",
        description: {
            ...pageData["/our-strategy"].description,
            en: "Operational Excellence, Safety Leadership, and Sustainable Growth in Fueling Solutions."
        },
        body: {
            ...pageData["/our-strategy"].body,
            en: `<img src="img/qjet-original-our-strategy.png" alt="QJet Logo"><p>Our strategy is centered on delivering safe, efficient, and sustainable Jet A-1 fuel supply solutions by leveraging advanced logistics, strategic partnerships, and continuous innovation. We aim to enhance operational reliability and meet growing aviation demands by investing in modern infrastructure, adopting digital technologies, and maintaining strict quality and safety standards. By aligning with global environmental goals, we are also exploring cleaner energy alternatives and carbon reduction initiatives to support a more sustainable future in aviation.</p>`
        }
    },
    "/our-customers": {
        ...pageData["/our-customers"],
        image: "img/banner-our-customers.png",
        body: {
            ...pageData["/our-customers"].body,
            en: `<img src="img/qjet3.png" alt="QJET customer aircraft services"><p>QJET support our customers through an advanced hydrant fueling network, a modern fleet of refueling bowsers, and a team of highly trained professionals. Each refueling operation is conducted in strict accordance with international safety and environmental standards, ensuring seamless, on-time service for every aircraft.</p><p>As Qatar's premier aviation fuel service provider, QJET proudly serves a broad spectrum of local and international customers at Hamad International Airport (HIA)-a global hub that handled over 45 million passengers and approximately 252,000 aircraft movements in 2023.</p><h2>Major Airline Partnerships</h2><p>Our key client is Qatar Airways, the national flag carrier and one of the world's leading airlines, operating a fleet of over 200 aircraft. We provide daily refueling services to Qatar Airways' short-haul, long-haul, and cargo operations, including next-generation aircraft such as the Airbus A350, A380, and Boeing 787.</p><p>In addition, we serve more than 60 international and regional carriers-encompassing major alliances such as Oneworld, Star Alliance, and SkyTeam. These customers rely on our Jet A-1 fuel services for dependable turnaround times and global quality assurance.</p><p>By serving a diverse customer base-including the national airline, international carriers, VIP charters, and cargo operators-QJET demonstrates its capacity to meet sophisticated fueling demands across Hamad International Airport (HIA) and Doha International Airport (DIA).</p><h2>Key Customer Segments:</h2><h2>Cargo & Special Missions</h2><ul><li>Includes dedicated cargo airlines (e.g. Qatar Airways Cargo, Turkish Cargo) and humanitarian relief flights requiring efficient fueling and coordination.</li><li>QJET's 24/7 operations ensure availability during emergencies or charter missions.</li></ul><h2>Private & VIP Charters</h2><ul><li>QJET caters to the needs of private and VIP charter operators, including Qatar Airways' high-end subsidiary, Qatar Executive. QJET fuels business jets, diplomatic flights, and VIP charters at both Hamad International Airport (HIA) and Doha International Airport (DIA).</li></ul><h2>International & Regional Airlines</h2><ul><li>QJET Supports 60+ international carriers, including members of Oneworld, Star Alliance, SkyTeam, and other global operators at HIA and DIA.</li><li>QJET serves a mix of scheduled and unscheduled flights, ensuring consistent uplifts of Jet A1 fuel.</li></ul><h2>Flag Carrier - Qatar Airways</h2><ul><li>QJET has been the primary fuel supplier to Qatar Airways for over 25 years, covering both commercial and cargo operations at HIA and the former DIA.</li><li>Includes daily refueling for modern fleets such as the Airbus A350, A380, Boeing 787, and freighter aircraft.</li></ul>`
        }
    },
    "/vision-mission-values": {
        ...pageData["/vision-mission-values"],
        image: "img/banner-vision-mission-values.png",
        description: {
            ...pageData["/vision-mission-values"].description,
            en: "Empowering the Future of Aviation"
        },
        body: {
            ...pageData["/vision-mission-values"].body,
            en: `<img src="img/qjet4.png" alt="QJET vision mission and values"><h2>Our Vision</h2><p>To be the region's most forward-thinking aviation fuel supplier-enabling the future of flight through digital leadership, sustainable growth, and seamless service at the heart of the world's most dynamic air corridors.</p><h2>Our Mission</h2><p>To power Qatar's aviation ecosystem by delivering safe, efficient, and sustainable JET-A1 fueling services-driven by innovation, operational excellence, and a customer-first mindset.</p><h2>Power Qatar's Aviation Ecosystem:</h2><ul><li>Maintain seamless fuel availability at Hamad and Doha International Airports.</li><li>Coordinate closely with air traffic control (ATC), ground handlers, and airlines to avoid turnaround delays.</li><li>Support Qatar's role a global aviation hub, in alignment with its 2030 tourism and transport goals.</li></ul><h2>Safe Fuel Delivery:</h2><ul><li>Strictly adhere to JIG, International Air Transport Association (IATA) and ICAO fuel quality and handling standards.</li><li>Embed a "Safety First" culture through recurrent training, Emergency drills, and near-miss reporting systems.</li><li>Maintain State-of-the-art filtration systems, accredited testing laboratories, and calibrated hydrant infrastructure.</li></ul><h2>Efficient Operations:</h2><ul><li>Utilize real-time dispatch and route optimization through advanced digital platforms.</li><li>Apply continuous process improvement (CPI) methodologies to reduce aircraft turnaround times.</li><li>Implement predictive maintenance on hydrant carts, storage tanks, and pumps to minimize operational downtime.</li></ul><h2>Sustainable JET A1 Fueling:</h2><ul><li>Strict quality control protocols to enforce clean, contaminant-free fuel delivery.</li><li>Implement ISO 14001 environmental standards and quantify lifecycle emissions.</li><li>Operate separation and recycling systems to protect surrounding ecosystems.</li></ul><h2>Driven by Innovation:</h2><ul><li>Deploy sensors for tank gauging, hydrant pressure, and temperature monitoring.</li><li>Demand forecasting integrated with airline schedules and weather data.</li><li>Utilize blockchain-enabled digital bunkering records to ensure transparency and traceability.</li></ul><h2>Operational Excellence:</h2><ul><li>Operate under an Integrated Management System (IMS) that covers quality, environment, health & safety, and security.</li><li>Benchmark performance against top-quartile global fuelers and conduct annual third-party audits.</li><li>Empower decision-making through a cross-functional Operations Control Center for real-time responses.</li></ul><h2>Customer First Mindset:</h2><ul><li>Assign dedicated airline account managers and offer a 24/7 customer support hotline.</li><li>Provide communication during disruptions; real time fuel status dashboards for clients.</li><li>Conduct Customer Satisfaction Survey Program to gather feedback and improve service delivery.</li></ul><h2>Our Values</h2><p>Guiding Every Drop We Deliver.</p><h2>Safety Above All</h2><p>We place the highest priority on the safety of our people, partners, passengers, and environment. Every fueling operation is performed with precision and in full compliance with global aviation safety standards (JIG, IATA, and ICAO).</p><p>"If it's not safe, it's not done."</p><h2>Excellence in Every Operation</h2><p>We strive for operational perfection-from fueling accuracy and on-time delivery to responsive customer support. Our culture of continuous improvement ensures we stay ahead of the curve.</p><p>"Precision fuels performance."</p><h2>Innovation with Purpose</h2><p>We embrace new technologies to optimize fueling operations, reduce downtime, and improve transparency. From digital dispatch to predictive analytics, we innovate to deliver better and smarter service.</p><p>"Tomorrow's aviation needs today's innovation."</p><h2>Environmental Stewardship</h2><p>At QJET, we are committed to advancing Qatar's national sustainability goals by adopting cleaner energy practices, reducing carbon emissions through efficient fueling operations, and preparing our infrastructure for the future introduction of Sustainable Aviation Fuel (SAF). Every drop we deliver is handled with care, ensuring safer operations today while supporting a greener sky for tomorrow.</p><p>"Fueling flights, protecting futures."</p><h2>Customer-First Culture</h2><p>Our partners are at the heart of what we do. We anticipate their needs, listen closely, and adapt quickly-delivering not just fuel, but peace of mind and world-class service.</p><p>"Beyond fueling, we build trust."</p><h2>National Pride & Partnership</h2><p>As a Qatari company, we proudly contribute to Qatar's strategic vision and aviation leadership. We act with integrity, professionalism, and a deep respect for the nation's values and ambitions.</p><p>"Fueling Qatar's vision, flight by flight."</p>`
        }
    }
});

pageData["/vision-mission-values"] = {
    ...pageData["/vision-mission-values"],
    image: "img/banner-vision-mission-values.png",
    description: {
        ...pageData["/vision-mission-values"].description,
        en: "Empowering the Future of Aviation"
    },
    body: {
        ...pageData["/vision-mission-values"].body,
        en: `
            <div class="vmv-page">
                <section class="vmv-intro">
                    <h2>Our Vision</h2>
                    <p>To be the region's most forward-thinking aviation fuel supplier&mdash;enabling the future of flight through digital leadership, sustainable growth, and seamless service at the heart of the world's most dynamic air corridors.</p>
                    <h2>Our Mission</h2>
                    <p>To power Qatar's aviation ecosystem by delivering safe, efficient, and sustainable JET-A1 fueling services&mdash;driven by innovation, operational excellence, and a customer-first mindset.</p>
                </section>

                <section class="vmv-focus-grid" aria-label="QJET mission focus areas">
                    <article><span class="vmv-icon"><span class="chart-mark"></span></span><h2>Power Qatar's Aviation Ecosystem:</h2><ul><li>Maintain seamless fuel availability at Hamad and Doha International Airports.</li><li>Coordinate closely with air traffic control (ATC), ground handlers, and airlines to avoid turnaround delays.</li><li>Support Qatar's role as a global aviation hub, in alignment with its 2030 tourism and transport goals.</li></ul></article>
                    <article><span class="vmv-icon"><span class="chart-mark"></span></span><h2>Safe Fuel Delivery:</h2><ul><li>Strictly adhere to JIG, International Air Transport Association (IATA) and ICAO fuel quality and handling standards.</li><li>Embed a "Safety First" culture through recurrent training, emergency drills, and near-miss reporting systems.</li><li>Maintain state-of-the-art filtration systems, accredited testing laboratories, and calibrated hydrant infrastructure.</li></ul></article>
                    <article><span class="vmv-icon"><span class="chart-mark"></span></span><h2>Efficient Operations:</h2><ul><li>Utilize real-time dispatch and route optimization through advanced digital platforms.</li><li>Apply continuous process improvement (CPI) methodologies to reduce aircraft turnaround times.</li><li>Implement predictive maintenance on hydrant carts, storage tanks, and pumps to minimize operational downtime.</li></ul></article>
                    <article><span class="vmv-icon"><span class="chart-mark"></span></span><h2>Sustainable JET A1 Fueling:</h2><ul><li>Strict quality control protocols to enforce clean, contaminant-free fuel delivery.</li><li>Implement ISO 14001 environmental standards and quantify lifecycle emissions.</li><li>Operate separation and recycling systems to protect surrounding ecosystems.</li></ul></article>
                    <article><span class="vmv-icon"><span class="chart-mark"></span></span><h2>Driven by Innovation:</h2><ul><li>Deploy sensors for tank gauging, hydrant pressure, and temperature monitoring.</li><li>Demand forecasting integrated with airline schedules and weather data.</li><li>Utilize blockchain-enabled digital bunkering records to ensure transparency and traceability.</li></ul></article>
                    <article><span class="vmv-icon"><span class="chart-mark"></span></span><h2>Operational Excellence:</h2><ul><li>Operate under an Integrated Management System (IMS) that covers quality, environment, health & safety, and security.</li><li>Benchmark performance against top-quartile global fuelers and conduct annual third-party audits.</li><li>Empower decision-making through a cross-functional Operations Control Center for real-time responses.</li></ul></article>
                    <article><span class="vmv-icon"><span class="chart-mark"></span></span><h2>Customer First Mindset:</h2><ul><li>Assign dedicated airline account managers and offer a 24/7 customer support hotline.</li><li>Provide communication during disruptions; real time fuel status dashboards for clients.</li><li>Conduct Customer Satisfaction Survey Program to gather feedback and improve service delivery.</li></ul></article>
                </section>

                <section class="vmv-values">
                    <h2>Our Values</h2>
                    <p class="vmv-lead">Guiding Every Drop We Deliver.</p>
                    <div class="vmv-values-grid">
                        <article><h2>Safety Above All</h2><p>We place the highest priority on the safety of our people, partners, passengers, and environment. Every fueling operation is performed with precision and in full compliance with global aviation safety standards (JIG, IATA, and ICAO).</p><p class="vmv-quote">"If it's not safe, it's not done."</p></article>
                        <article><h2>Excellence in Every Operation</h2><p>We strive for operational perfection&mdash;from fueling accuracy and on-time delivery to responsive customer support. Our culture of continuous improvement ensures we stay ahead of the curve.</p><p class="vmv-quote">"Precision fuels performance."</p></article>
                        <article><h2>Innovation with Purpose</h2><p>We embrace new technologies to optimize fueling operations, reduce downtime, and improve transparency. From digital dispatch to predictive analytics, we innovate to deliver better and smarter service.</p><p class="vmv-quote">"Tomorrow's aviation needs today's innovation."</p></article>
                        <article><h2>Environmental Stewardship</h2><p>At QJET, we are committed to advancing Qatar's national sustainability goals by adopting cleaner energy practices, reducing carbon emissions through efficient fueling operations, and preparing our infrastructure for the future introduction of Sustainable Aviation Fuel (SAF). Every drop we deliver is handled with care, ensuring safer operations today while supporting a greener sky for tomorrow.</p><p class="vmv-quote">"Fueling flights, protecting futures."</p></article>
                        <article><h2>Customer-First Culture</h2><p>Our partners are at the heart of what we do. We anticipate their needs, listen closely, and adapt quickly&mdash;delivering not just fuel, but peace of mind and world-class service.</p><p class="vmv-quote">"Beyond fueling, we build trust."</p></article>
                        <article><h2>National Pride & Partnership</h2><p>As a Qatari company, we proudly contribute to Qatar's strategic vision and aviation leadership. We act with integrity, professionalism, and a deep respect for the nation's values and ambitions.</p><p class="vmv-quote">"Fueling Qatar's vision, flight by flight."</p></article>
                    </div>
                </section>
            </div>
        `
    }
};

const extraPageKeys = {
    "/corporate-social-responsibility": "csr",
    "/employee-wellbeing-development": "employee",
    "/ethical-governance": "governance",
    "/environmental-responsibility": "environment",
    "/sustainability": "sustainability",
    "/environmental-management-system": "environmentalManagement",
    "/quality-management-system": "qualityManagement",
    "/security-management-system": "securityManagement",
    "/safety-management-system": "safetyManagement",
    "/certification-memberships": "certification",
    "/iata-membership": "iata",
    "/jig-membership": "jig",
    "/integrated-management-system": "integratedManagement",
    "/investor-relations": "investor",
    "/careers": "careers",
    "/privacy-policy": "privacy",
    "/terms-conditions": "terms",
    "/whistle-blowing": "whistle"
};

Object.entries(extraPageKeys).forEach(([path, key]) => {
    pageData[path] = {
        title: { en: translations.en[key], ar: translations.ar[key] },
        description: { en: "QJET information page.", ar: "صفحة معلومات كيوجت." },
        image: "img/qjet4.png",
        body: {
            en: `<p>This page is ready for the full ${translations.en[key]} content.</p>`,
            ar: `<p>هذه الصفحة جاهزة لإضافة محتوى ${translations.ar[key]} بالكامل.</p>`
        }
    };
});

pageData["/certification-memberships"] = {
    ...pageData["/certification-memberships"],
    description: {
        en: "QJET certifications and industry memberships.",
        ar: pageData["/certification-memberships"].description.ar
    },
    body: {
        ...pageData["/certification-memberships"].body,
        en: `<div class="cert-logo-grid">
            <a class="cert-logo-card" href="#/iata-membership" data-route="/iata-membership"><img src="img/iata-logo.png" alt="IATA Strategic Partner"><h2>IATA Membership</h2><p>QJET's active IATA partnership supports global aviation fueling standards, IFQP inspections, safety, and fuel quality assurance.</p></a>
            <a class="cert-logo-card" href="#/jig-membership" data-route="/jig-membership"><img src="img/jig-member-2026.png" alt="JIG Member 2026"><h2>Joint Inspection Group (JIG) Membership</h2><p>QJET's JIG membership aligns its fuel storage, quality assurance, and into-plane fueling practices with international standards.</p></a>
        </div>`
    }
};

pageData["/iata-membership"] = {
    ...pageData["/iata-membership"],
    title: { en: "IATA Membership & IFQP Inspections", ar: pageData["/iata-membership"].title.ar },
    description: {
        en: "QJET's membership with IATA and participation in IFQP inspections.",
        ar: pageData["/iata-membership"].description.ar
    },
    image: "img/qjet4.png",
    body: {
        ...pageData["/iata-membership"].body,
        en: `<img class="cert-logo cert-logo-iata" src="img/iata-logo.png" alt="IATA Strategic Partner"><h2>QJET's Membership with IATA and Participation in IFQP Inspections</h2><p>Qatar Jet Fuel Company (QJET) holds active membership in the International Air Transport Association (IATA), reflecting its strong commitment to global standards in aviation fueling safety, quality, and operational excellence.</p><h2>IATA Membership</h2><p>As an IATA Strategic Partner, QJET collaborates with international airlines, airport authorities, and aviation fuel experts to implement and uphold IATA Fuel Quality Pool (IFQP) standards, align fueling operations with the latest IATA Fuel Guidance Materials, and stay informed on evolving industry requirements.</p><h2>IATA Fuel Quality Pool (IFQP) Participation</h2><p>QJET's refueling operations at Hamad International Airport (HIA) and Doha International Airport (DIA) undergo regular independent audits and technical inspections as part of the IATA Fuel Quality Pool program.</p><h2>Benefits for QJET Customers</h2><ul><li>Confidence in fuel quality, safety, and standardized procedures.</li><li>Simplified approvals for new airline startups and fuel tenders.</li><li>Assurance of compliance with global JIG, ICAO, and IATA standards.</li><li>Eligibility to support IATA member airlines under Service Level Agreements.</li></ul>`
    }
};

pageData["/jig-membership"] = {
    ...pageData["/jig-membership"],
    title: { en: "Joint Inspection Group (JIG) Membership", ar: pageData["/jig-membership"].title.ar },
    description: {
        en: "QJET's membership in the Joint Inspection Group and participation in JITS inspections.",
        ar: pageData["/jig-membership"].description.ar
    },
    image: "img/qjet4.png",
    body: {
        ...pageData["/jig-membership"].body,
        en: `<img class="cert-logo cert-logo-jig" src="img/jig-member-2026.png" alt="JIG Member 2026"><h2>QJet's Membership in the Joint Inspection Group (JIG) & Participation in JITS Inspections</h2><p>Qatar Jet Fuel Company (QJet) is a recognized member of the Joint Inspection Group (JIG), the global body responsible for developing and maintaining aviation fuel handling standards.</p><h2>About JIG Membership</h2><p>The Joint Inspection Group represents major oil companies, airlines, and fuel service providers collaborating to uphold uniform global standards for aviation fuel storage, quality assurance, into-plane fueling operations, and HSSE practices.</p><p>QJet's membership ensures alignment with internationally accepted standards including JIG 1, JIG 2, the JIG HSSEMS Standard, and the JIG Governance & Assurance Manual.</p><h2>JIG Inspection Tracking System (JITS)</h2><p>QJet participates in the JIG Inspection Tracking System, a structured third-party audit framework that supports transparency, continuous improvement, and operational consistency across its refueling operations at Hamad International Airport and Doha International Airport.</p><h2>Trusted by Global Airlines</h2><p>As a JIG-compliant and JITS-audited facility, QJet strengthens confidence among international and regional carriers that require the highest fuel safety and quality standards.</p>`
    }
};

const csrSectionLinks = [
    {
        path: "/environmental-responsibility",
        image: "img/csr-environmental-responsibility.png",
        title: "Environmental Responsibility",
        text: "We take proactive steps to minimize the environmental impact of our fueling operations while maintaining the highest standards of safety and efficiency."
    },
    {
        path: "/employee-wellbeing-development",
        image: "img/csr-employee-wellbeing-development.png",
        title: "Employee Wellbeing & Development",
        text: "We are committed to fostering a workplace that prioritizes safety, equity, and opportunity."
    },
    {
        path: "/ethical-governance",
        image: "img/csr-ethical-governance.png",
        title: "Ethical Governance & National Alignment",
        text: "We uphold the highest ethical and professional standards in our operations while supporting the national agenda."
    }
];

function buildCsrCards() {
    return `<div class="csr-link-grid">${csrSectionLinks.map((item) => `<a class="csr-link-card" href="#${item.path}" data-route="${item.path}"><img src="${item.image}" alt="${item.title}"><div class="csr-link-card-body"><h2>${item.title}</h2><p>${item.text}</p><span class="csr-read-more">Read More ${item.title}</span></div></a>`).join("")}</div>`;
}

function buildCsrArticle({ image, alt, lead, sections, quote }) {
    return `<div class="csr-article"><figure class="csr-feature"><img src="${image}" alt="${alt}"><figcaption>Qatar Jet Fuel Company (QJET)</figcaption></figure><div class="csr-copy"><p class="csr-lead">${lead}</p>${sections.map((section) => `<section class="csr-content-block"><h2>${section.title}</h2>${section.text ? `<p>${section.text}</p>` : ""}${section.items ? `<ul>${section.items.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}</section>`).join("")}${quote ? `<blockquote>${quote}</blockquote>` : ""}</div></div>`;
}

const sustainabilityCards = [
    {
        path: "/environmental-management-system",
        title: "Environmental Management System",
        text: "Sustainable Environmental Management System"
    },
    {
        path: "/quality-management-system",
        title: "Quality Management System",
        text: "Sustainable Quality Management System"
    },
    {
        path: "/security-management-system",
        title: "Security Management System",
        text: "QJET upholds sustainable security at Hamad International Airport by implementing strict access controls, continuous surveillance, staff vetting, and compliance with international aviation."
    },
    {
        path: "/safety-management-system",
        title: "Safety Management System",
        text: "Sustainable Safety Management system"
    }
];

const sustainabilityReports = [
    ["2024", "https://www.woqod.com/fo_api_website/api/images/imagefile?id=515148c8-7304-4f2d-abda-02122ee9ec5d"],
    ["2023", "https://www.woqod.com/fo_api_website/api/images/imagefile?id=e2ee8012-0639-4f69-895e-92db1b683624"],
    ["2022", "https://www.woqod.com/fo_api_website/api/images/imagefile?id=f09a5e2b-4375-4317-ade4-f89ae067dfa2"],
    ["2021", "https://www.woqod.com/fo_api_website/api/images/imagefile?id=ed804522-b1eb-4cb3-a1c8-ec52b0b9caba"],
    ["2020", "https://www.woqod.com/fo_api_website/api/images/imagefile?id=e2f8adde-d479-489f-8872-2aabdf98bbca"],
    ["2019", "https://www.woqod.com/fo_api_website/api/images/imagefile?id=02ea6052-ffdf-4645-a699-77f352eb661d"],
    ["2018", "https://www.woqod.com/fo_api_website/api/images/imagefile?id=191b6e21-1ea8-4629-ace4-70f7f16539d6"],
    ["2017", "https://www.woqod.com/fo_api_website/api/images/imagefile?id=1c473d9e-fad5-4317-bf0a-ecabe98363bd"],
    ["2016", "https://www.woqod.com/fo_api_website/api/images/imagefile?id=3ff54c8c-54e6-4ecd-9d05-c264ba8923b0"],
    ["2015", "https://www.woqod.com/fo_api_website/api/images/imagefile?id=84423025-ac5e-4cc2-89b8-5173116d66b0"],
    ["2014", "https://www.woqod.com/fo_api_website/api/images/imagefile?id=5d35df86-7e59-4c8e-8061-a46f43de0715"],
    ["2013", "https://www.woqod.com/fo_api_website/api/images/imagefile?id=02c7af0d-3623-480e-941b-fd7e9429a6b9"]
];

function buildSustainabilityLanding() {
    const cards = sustainabilityCards.map((item) => `<a class="sustainability-highlight-card" href="#${item.path}" data-route="${item.path}"><h3>${item.title}</h3><p>${item.text}</p><span>Read More ${item.title}</span></a>`).join("");
    const reports = sustainabilityReports.map(([year, href]) => `<a href="${href}" target="_blank" rel="noopener">Sustainability Report - Year ${year}</a>`).join("");

    return `<div class="sustainability-original-page">
        <section class="sustainability-overview">
            <img src="img/qjet-live-sustainability-overview.png" alt="WOQOD Sustainability">
            <div>
                <h2>WOQOD Sustainability Overview</h2>
                <p>WOQOD demonstrates a strong commitment to addressing the complexities of sustainable development. Within our organization, sustainability is an integral part of all operational facets, aiming to ensure the responsible, equitable, and secure delivery of energy required for an expanding population.</p>
                <p>Our commitment to environmental, social, and governance (ESG) goals aligns closely with Qatar's National Vision 2030. We fully recognize our duty to protect and conserve the environment. This involves a continuous process of identifying and assessing the environmental impacts stemming directly from our operations, along with developing strategies to mitigate these impacts.</p>
                <p>This approach concurrently promotes environmental preservation, social advancement, and economic prosperity, with the overarching goal of safeguarding the interests of future generations against potential compromises stemming from our present actions.</p>
            </div>
        </section>
        <section>
            <h2>Annual Sustainability Reports:</h2>
            <p>Since 2013, WOQOD has been annually publishing a Sustainability Report detailing its achievements in various areas, including environmental, social, and governance aspects. This report is prepared in alignment with the principles of materiality established by the Global Reporting Initiative (GRI), covering topics that reflect the organization's significant economic, environmental, and social impact.</p>
            <p>The information presented in the sustainability report is based on historical performance data and data from the reporting period. Data is calculated using standard guidelines, assumptions, and methodologies. Unless otherwise specified, the quantitative data highlighted in the annual sustainability report covers the entire reporting period from January 1 to December 31.</p>
            <p>The report includes information on critical strategic decisions and initiatives that were launched during the reporting period.</p>
        </section>
        <section>
            <h2>Sustainability Highlights:</h2>
            <p>Here at WOQOD, we're thrilled to release the tenth edition of our Sustainability Report, originally published in 2013. It follows the standards established by the GRI (Global Reporting Initiative).</p>
            <p>This report's scope was determined after thoroughly evaluating the nature and scale of WOQOD's business and its specific sustainability concerns. Considering stakeholder opinions, overall business risks, current sustainability trends, and industry best practices helped us identify the material factors most essential to our organization.</p>
            <div class="sustainability-highlight-grid">${cards}</div>
        </section>
        <section>
            <h2>Sustainability Report Link:</h2>
            <div class="sustainability-report-list">${reports}</div>
        </section>
        <section class="sustainability-2024">
            <h2>Highlighting Sustainability Report 2024:</h2>
            <p>We are delighted to announce the release of the Twelfth edition of our Sustainability Report, continuing a tradition that began in 2013. This report adheres to the standards set by the Global Reporting Initiative (GRI).</p>
            <article><h3>Operational Excellence and Financial Performance:</h3><p>WOQOD's fuel business experienced robust growth, with total sales volume increasing by 6% year-over-year, reaching a record high fuel volume of 11.3 billion liters compared to 10.7 billion liters in 2023. Jet fuel sales surged by 10% to 6.2 billion liters, while gasoline sales grew by 4%, totaling 3.0 billion liters. The net profit attributable to shareholders increased by 7% to QAR 1.05 billion in 2024 as compared to the previous year.</p><p>FAHES inspections rose by 6%, driven by newly registered vehicles reaching their 3-year inspection cycle. The program was also renewed for five more years under a new contract with the Ministry of Interior.</p></article>
            <article><h3>Renewable Energy Initiatives:</h3><p>WOQOD continued integrating clean energy solutions by expanding solar panel installations at three service stations and adding more electric vehicle (EV) charging points in collaboration with Kharama. The company also strengthened its partnership with Siraj Energy for Photovoltaic (PV) + EV infrastructure development, supporting Qatar's low-carbon transition.</p></article>
            <article><h3>HSE Targets:</h3><p>WOQOD has successfully met its Lost Time Injury Frequency (LTIF) and Total Recordable Case Frequency (TRCF) targets for the year 2024. The achieved LTIF stands at 0.092, significantly outperforming the target of 0.223. Similarly, the TRCF for 2024 has been recorded at 0.690, surpassing the set target of 0.857.</p></article>
            <article><h3>Environmental Commitment:</h3><p>In line with Qatar National Vision 2030, WOQOD reduced its diesel consumption through fleet optimization and implemented AdBlue systems to meet Euro 6 NOx emissions standards. WOQOD's newly established petrol stations with car wash facilities incorporate advanced water recycling systems that treat and reuse wash water.</p><p>These systems are expected to achieve a 90% reduction in freshwater consumption, significantly improving resource efficiency and minimizing the environmental impact, in alignment with GRI sustainability standards.</p></article>
            <article><h3>Health, Safety, and Environment (HSE) Achievements:</h3><p>The year 2024 was distinguished by significant achievements, including obtaining the prestigious Gold RoSPA Occupational Health &amp; Safety Award and Silver Fleet Safety Award from The Royal Society for the Prevention of Accidents (RoSPA). Additionally, WOQOD reinforced its commitment to a strong safety culture by conducting five major HSE campaigns and hosting the WOQOD Safety Day and Awarding Event on May 2, 2024, aligning with the World Day for Safety and Health at Work.</p><p>We invite you to explore our Sustainability Report 2024. If you have any questions or comments, please feel free to share them with us at <a href="mailto:sustainability@woqod.com.qa">sustainability@woqod.com.qa</a>.</p></article>
        </section>
    </div>`;
}

Object.assign(pageData, {
    "/corporate-social-responsibility": {
        title: { en: "Corporate Social Responsibility", ar: pageData["/corporate-social-responsibility"].title.ar },
        description: {
            en: "Fueling Progress with Responsibility",
            ar: pageData["/corporate-social-responsibility"].description.ar
        },
        image: "img/banner-corporate-social-responsibility.png",
        body: {
            ...pageData["/corporate-social-responsibility"].body,
            en: `<div class="csr-overview"><p class="csr-lead">QJET Corporate Social Responsibility focuses on environmental stewardship, community engagement, and supporting Qatar's sustainable development goals</p><p>At Qatar Jet Fuel Company, we recognize that our responsibility extends far beyond fueling aircraft. As a critical enabler of Qatar's aviation sector and a proud contributor to the national economy, we are committed to conducting our operations in a way that is safe, ethical, environmentally responsible, and socially impactful.</p><p>At Qatar Jet Fuel Company, CSR is not a separate initiative&mdash;it is embedded in how we fuel every flight, support every team member, and serve every stakeholder.</p>${buildCsrCards()}</div>`
        }
    },
    "/employee-wellbeing-development": {
        title: { en: "Employee Wellbeing & Development", ar: pageData["/employee-wellbeing-development"].title.ar },
        description: { en: "We are committed to fostering a workplace that prioritizes safety, equity, and opportunity.", ar: pageData["/employee-wellbeing-development"].description.ar },
        image: "img/banner-employee-wellbeing-development.png",
        body: {
            ...pageData["/employee-wellbeing-development"].body,
            en: `<div class="employee-original-page"><div class="employee-original-top"><img class="employee-wellbeing-chart" src="img/qjet-live-employee-wellbeing.png" alt="QJet Logo"><p>We are committed to fostering a workplace that prioritizes safety, equity, and opportunity.</p><p>&bull; &nbsp;&nbsp;Providing continuous technical training and development to ensure operational excellence.<br>&bull; &nbsp;&nbsp;Promoting employee health and wellness through internal safety campaigns, occupational health programs, and support services.<br>&bull; &nbsp;&nbsp;Advancing Qatari talent through mentorship, internships, and structured career pathways.</p><p class="employee-quote">&ldquo;Empowered people deliver better performance.&rdquo;</p></div></div>`
        }
    },
    "/ethical-governance": {
        title: { en: "Ethical Governance & National Alignment", ar: pageData["/ethical-governance"].title.ar },
        description: { en: "We uphold the highest ethical and professional standards in our operations while supporting the national agenda.", ar: pageData["/ethical-governance"].description.ar },
        image: "img/banner-ethical-governance-national-alignment.png",
        body: {
            ...pageData["/ethical-governance"].body,
            en: `<div class="employee-original-page"><div class="employee-original-top"><img class="employee-wellbeing-chart" src="img/qjet-live-ethical-governance.png" alt="QJet Logo"><p>We uphold the highest ethical and professional standards in our operations while supporting the national agenda.</p><p>&bull; &nbsp;&nbsp;Full compliance with Qatar&rsquo;s labor laws, environmental regulations, and international fueling quality and safety standards (JIG, ICAO, IATA).<br>&bull; &nbsp;&nbsp;Transparent procurement and zero-tolerance anti-corruption policies integrated across all business functions.<br>&bull; &nbsp;&nbsp;Strategic alignment with Qatar National Vision 2030&mdash;supporting national goals in infrastructure, sustainability, and knowledge-based economic growth.</p><p class="employee-quote">&ldquo;Our values reflect our national pride and professional integrity.&rdquo;</p></div></div>`
        }
    },
    "/environmental-responsibility": {
        title: { en: "Environmental Responsibility", ar: pageData["/environmental-responsibility"].title.ar },
        description: { en: "We take proactive steps to minimize the environmental impact of our fueling operations while maintaining the highest standards of safety and efficiency.", ar: pageData["/environmental-responsibility"].description.ar },
        image: "img/banner-environmental-responsibility.png",
        body: {
            ...pageData["/environmental-responsibility"].body,
            en: `<div class="employee-original-page"><div class="employee-original-top"><img class="employee-wellbeing-chart" src="img/qjet-live-environmental-responsibility.png" alt="QJet Logo"><p>We take proactive steps to minimize the environmental impact of our fueling operations while maintaining the highest standards of safety and efficiency.</p><p>&bull; &nbsp;&nbsp;Implementing fuel-efficient logistics and optimized routing to reduce emissions and and minimize vehicle idling.<br>&bull; &nbsp;&nbsp;Reducing water, energy, and waste usage Through lean operational practices and recycling.<br>&bull; &nbsp;&nbsp;Maintaining an ISO 14001-certified Environmental Management System.</p><p class="employee-quote">&ldquo;Responsible fueling means respecting our environment with every operation.&rdquo;</p></div></div>`
        }
    },
    "/sustainability": {
        title: { en: "Sustainability", ar: pageData["/sustainability"].title.ar },
        description: { en: "WOQOD Sustainability Overview", ar: pageData["/sustainability"].description.ar },
        image: "img/qjet-live-sustainability-banner.png",
        body: {
            ...pageData["/sustainability"].body,
            en: buildSustainabilityLanding()
        }
    },
    "/environmental-management-system": {
        title: { en: "Environmental Management System", ar: pageData["/environmental-management-system"].title.ar },
        description: { en: "Sustainable Environmental Management System", ar: pageData["/environmental-management-system"].description.ar },
        image: "img/qjet-live-environmental-management-banner.png",
        body: {
            ...pageData["/environmental-management-system"].body,
            en: `<div class="management-original-page">
                <div class="management-image-stack">
                    <img src="img/qjet-live-environmental-management-1.png" alt="QJet environmental management system image 1">
                    <img src="img/qjet-live-environmental-management-2.png" alt="QJet environmental management system image 2">
                </div>
                <h2>QJET&rsquo;s Sustainability and Environmental Management System (EMS)</h2>
                <p>QJET&rsquo;s approach to sustainability is underpinned by a structured Environmental Management System (EMS) that ensures its fuel operations at Hamad International Airport (HIA) are safe, efficient, and environmentally responsible. While QJET is not currently ISO 14001 certified, its EMS is aligned with global environmental management standards and best practices, supporting Qatar&rsquo;s commitment to sustainable development under Qatar National Vision 2030.</p>
                <h2>Purpose and Scope of the EMS</h2>
                <p>The EMS provides a formal framework to identify, manage, and reduce the environmental impact of QJET&rsquo;s activities, its EMS aligns:<br>&bull; &nbsp;&nbsp;Into-Plane Fueling Services<br>&bull; &nbsp;&nbsp;Fuel Storage and Distribution Facilities<br>&bull; &nbsp;&nbsp;Fleet Maintenance Operations within HIA<br>&bull; &nbsp;&nbsp;Emergency Spill Response and Waste Management</p>
                <p>This system is applied across all QJET activities at Hamad International Airport (HIA) and is fully integrated with the company&rsquo;s Quality and Safety Management Systems to ensure cohesive and responsible operations.</p>
                <h2>QJET&rsquo;s Environmental Management System (EMS):</h2>
                <h2>Core Commitments and Control Measures:</h2>
                <p>QJET&rsquo;s EMS is built on four fundamental environmental pillars that guide all operational practices:</p>
                <p>&bull; &nbsp;&nbsp;<strong>Pollution Prevention:</strong> All fueling and storage operations are engineered to minimize the risk of spills, soil or groundwater contamination, and harmful air emissions.<br>&bull; &nbsp;&nbsp;<strong>Resource Efficiency:</strong> Continuous efforts are made to reduce fuel losses, optimize equipment utilization, and minimize energy and water consumption across operations.<br>&bull; &nbsp;&nbsp;<strong>Legal and Regulatory Compliance:</strong> The EMS ensures full compliance with Qatari environmental laws, Qatar Civil Aviation Authority (QCAA) requirements, and Hamad International Airport&rsquo;s (HIA) environmental policies.<br>&bull; &nbsp;&nbsp;<strong>Environmental Awareness and Training:</strong> All employees receive targeted training in fuel safety, spill prevention, waste management, and environmentally safe operating procedures.</p>
                <p>To manage and reduce its environmental footprint, QJET enforces operational controls through its EMS:</p>
                <p>&bull; &nbsp;&nbsp;<strong>Fuel Spill Prevention Systems:</strong> All refueling vehicles and fuel storage tanks are equipped with automatic shut-off valves, containment systems, and leak detection sensors to mitigate spill risks.<br>&bull; &nbsp;&nbsp;<strong>Stormwater and Drainage Control:</strong> Oil-water separators and containment channels are installed at storage areas to prevent hydrocarbon runoff from entering the airport&rsquo;s drainage systems.<br>&bull; &nbsp;&nbsp;<strong>Waste Segregation and Disposal:</strong> Waste generated from operations, including used filters, fuel residues, and packaging, is properly segregated and disposed of through licensed environmental service providers, in accordance with applicable regulatory standards.</p>
                <h2>Emergency Preparedness and Response</h2>
                <p>As an integral part of the EMS, QJET maintains a robust Emergency Response Plan developed in coordination with HIA emergency services and regulatory authorities. Key components include:<br>&bull; &nbsp;&nbsp;<strong>Pre-positioned Spill Response Equipment:</strong> Spill kits and containment booms are readily available at all fueling zones and storage depots.<br>&bull; &nbsp;&nbsp;<strong>Staff Training and Drills:</strong> Regular emergency drills and scenario-based training sessions are conducted to ensure personnel can respond swiftly and effectively to any environmental incident.<br>&bull; &nbsp;&nbsp;Incident reporting and investigation procedures to identify root causes and prevent recurrence.</p>
                <h2>Monitoring, Review, and Improvement</h2>
                <p>The EMS incorporates a built-in system for ongoing performance evaluation and continuous improvement:<br>&bull; &nbsp;&nbsp;<strong>Environmental Performance Metrics:</strong> Key Performance Indicators (KPIs) such as number of spills, quantity of waste volume generated, and fuel loss percentages are monitored and reported quarterly.<br>&bull; &nbsp;&nbsp;<strong>Internal Audits and Management Reviews:</strong> Regular environmental audits are regularly conducted to evaluate the effectiveness of control measures and to identify opportunities for improvement.<br>&bull; &nbsp;&nbsp;<strong>Corrective and Preventive Action System:</strong> Any deviations or incidents are documented and addressed through a formal action plan focused on long-term sustainability.</p>
            </div>`
        }
    },
    "/quality-management-system": {
        title: { en: "Quality Management System", ar: pageData["/quality-management-system"].title.ar },
        description: { en: "Sustainable Quality Management System", ar: pageData["/quality-management-system"].description.ar },
        image: "img/qjet-live-quality-management-top.png",
        body: {
            ...pageData["/quality-management-system"].body,
            en: `<div class="management-original-page">
                <div class="management-image-stack">
                    <img src="img/qjet-live-quality-management-1.png" alt="QJet quality management system image 1">
                    <img src="img/qjet-live-quality-management-2.png" alt="QJet quality management system image 2">
                </div>
                <h2>QJET&rsquo;s Sustainability Integration within ISO 9001:2015 Quality Management System</h2>
                <p><strong>Overview</strong></p>
                <p>QJET (Qatar Jet Fuel Company) demonstrates its commitment to sustainable operations through the effective implementation of the ISO 9001:2015 Quality Management System (QMS). This framework supports not only the delivery of safe and reliable aviation fuel services but also aligns with QJET&rsquo;s broader sustainability objectives, such as environmental protection, stakeholder satisfaction, operational excellence, and continuous improvement.</p>
                <h2>QJET&rsquo;s Quality Management System (QMS):</h2>
                <h2>Context of the Organization and Sustainability Alignment</h2>
                <p>Under Clause 4 of ISO 9001:2015, QJET has identified internal and external issues that impact both its quality performance and sustainability. Key factors include:<br>&bull; &nbsp;&nbsp;Regulatory requirements from Qatar Civil Aviation Authority (QCAA) and HIA.<br>&bull; &nbsp;&nbsp;Stakeholder expectations, including airlines, airport authorities, and regulatory bodies.<br>&bull; &nbsp;&nbsp;Environmental concerns around fuel storage and handling.<br>&bull; &nbsp;&nbsp;Economic sustainability through efficient resource utilization and risk-based planning.</p>
                <p>By understanding this context, QJET aligns its QMS with strategic sustainability goals such as minimizing environmental risks, optimizing operational efficiency, and ensuring long-term business continuity.</p>
                <h2>Leadership and Commitment</h2>
                <p>QJET&rsquo;s top management is actively involved in promoting a quality culture that supports sustainability. Leadership demonstrates commitment through:<br>&bull; &nbsp;&nbsp;Establishing a Quality Policy that includes a commitment to continuous improvement and compliance.<br>&bull; &nbsp;&nbsp;Integrating sustainability considerations into quality objectives.<br>&bull; &nbsp;&nbsp;Encouraging employee involvement in sustainable practices and process improvements.</p>
                <p>This leadership ensures that quality and sustainability are embedded in the organizational culture and decision-making processes.</p>
                <h2>Risk-Based Thinking and Environmental Considerations</h2>
                <p>ISO 9001:2015 emphasizes risk-based thinking. QJET applies this approach to manage risks related to:<br>&bull; &nbsp;&nbsp;Fuel contamination or spillage.<br>&bull; &nbsp;&nbsp;Equipment failure or operational delays.<br>&bull; &nbsp;&nbsp;Environmental incidents during fuel handling and storage.<br>&bull; &nbsp;&nbsp;Supply chain disruptions.</p>
                <p>Preventive controls, inspections, and emergency preparedness measures are implemented to reduce environmental and operational risks, thereby contributing to sustainable aviation fuel services.</p>
                <h2>Operational Control and Sustainable Resource Use</h2>
                <p>QJET&rsquo;s QMS ensures that all aviation fuel handling operations are carried out under controlled conditions. These controls support sustainability by:<br>&bull; &nbsp;&nbsp;Reducing waste and fuel losses.<br>&bull; &nbsp;&nbsp;Ensuring efficient use of equipment and energy.<br>&bull; &nbsp;&nbsp;Maintaining high standards of fuel quality and safety.<br>&bull; &nbsp;&nbsp;Minimizing rework, delays, and customer complaints.</p>
                <p>Documented procedures, work instructions, and monitoring systems help maintain consistency and environmental responsibility in daily operations.</p>
                <h2>Performance Evaluation and Continuous Improvement</h2>
                <p>QJET monitors and measures the performance of its QMS through:<br>&bull; &nbsp;&nbsp;Internal audits.<br>&bull; &nbsp;&nbsp;Management reviews.<br>&bull; &nbsp;&nbsp;Customer satisfaction surveys.<br>&bull; &nbsp;&nbsp;Nonconformity and corrective action tracking.<br>&bull; &nbsp;&nbsp;Key performance indicators (KPIs) linked to operational efficiency and sustainability.</p>
                <p>The results of these evaluations drive continual improvement initiatives that enhance both quality performance and sustainability outcomes.</p>
                <h2>Stakeholder Satisfaction and Sustainable Value</h2>
                <p>QJET&rsquo;s ISO 9001:2015 QMS supports sustainable value creation by ensuring reliable, safe, and high-quality fuel services to its customers. By consistently meeting stakeholder requirements, QJET strengthens trust, supports airport operations, and contributes to Qatar&rsquo;s aviation sector sustainability.</p>
            </div>`
        }
    },
    "/security-management-system": {
        title: { en: "Security Management System", ar: pageData["/security-management-system"].title.ar },
        description: { en: "QJET upholds sustainable security at Hamad International Airport by implementing strict access controls, continuous surveillance, staff vetting, and compliance with international aviation.", ar: pageData["/security-management-system"].description.ar },
        image: "img/qjet-live-security-management-top.png",
        body: {
            ...pageData["/security-management-system"].body,
            en: `<div class="management-original-page">
                <div class="management-image-stack">
                    <img src="img/qjet-live-security-management-1.png" alt="QJet security management system image 1">
                    <img src="img/qjet-live-security-management-2.png" alt="QJet security management system image 2">
                </div>
                <h2>QJET Sustainable Security Requirements at Hamad International Airport</h2>
                <p>QJET implements sustainable security measures at Hamad International Airport in strict alignment with ISO 45001, ensuring that health and safety risks associated with fuel &mdash;as well as potential security threats&mdash;are systematically identified, controlled, and minimized to protect personnel, infrastructure, and the environment.</p>
                <h2>Secure Access and Operational Zones</h2>
                <p><strong>&bull;&nbsp; &nbsp;Controlled Access:</strong> Restricted access to fueling areas is enforced through physical barriers, surveillance systems, and security ID verification to prevent unauthorized entry and protect personnel from potential hazards.<br><strong>&bull;&nbsp; &nbsp;High-Risk Area Identification:</strong> Operational zones are assessed and designated according to risk level, with heightened controls in place for sensitive areas like hydrant pits, bulk fuel storage, and refueler vehicle routes.</p>
                <h2>Workforce Safety and Security Training</h2>
                <p><strong>&bull;&nbsp; &nbsp;Mandatory Safety Inductions:</strong> All employees and contractors receive security-focused health and safety training before working in operational zones.<br><strong>&bull;&nbsp; &nbsp;Emergency Preparedness Drills: </strong>Regular drills simulate fuel leaks, fire outbreaks, and security incidents to ensure staff readiness and coordination with HIA emergency response units.<br><strong>&bull;&nbsp; &nbsp;Behavior-Based Safety Programs:</strong> Employees are encouraged to report unsafe conditions and engage in proactive hazard identification to support a secure, safety-driven culture.</p>
                <h2>Risk Assessment and Preventive Controls</h2>
                <p><strong>&bull;&nbsp; &nbsp;Hazard Identification:</strong> All security-related safety risks&mdash;including unauthorized access, sabotage, and intrusion&mdash;are systematically assessed under QJET&rsquo;s ISO 45001 risk management framework.<br><strong>&bull;&nbsp; &nbsp;Preventive Maintenance:</strong> Security and safety systems (e.g.,gates, alarms, lighting) are included in the preventive maintenance schedule to avoid system failures that could compromise safety.<br><strong>&bull;&nbsp; &nbsp;Contractor Safety Assurance:</strong> All third-party personnel must meet QJET&rsquo;s ISO 45001 safety requirements, with verification of training and operational competence.</p>
                <h2>Continuous Improvement and Compliance</h2>
                <p><strong>&bull;&nbsp; &nbsp;Incident Reporting and Analysis:</strong> Any breach or safety-security event is logged, investigated, and analyzed to identify root causes and implement corrective actions.<br><strong>&bull;&nbsp; &nbsp;Internal Audits and Inspections:</strong> Routine audits are conducted to ensure security systems and safety protocols are fully compliant with ISO 45001 requirements.<br><strong>&bull;&nbsp; &nbsp;Leadership Commitment:</strong> QJET&rsquo;s top management actively supports a safe and secure workplace by investing in modern safety infrastructure and ensuring alignment with national and international safety legislation.</p>
                <p>QJET&rsquo;s sustainable security framework at HIA ensures that all security measures not only prevent threats but also protect employee health and safety&mdash;core principles under ISO 45001. This approach fosters a secure, resilient, and compliant fuel operation environment.</p>
            </div>`
        }
    },
    "/safety-management-system": {
        title: { en: "Safety Management System", ar: pageData["/safety-management-system"].title.ar },
        description: { en: "Sustainable Safety Management system", ar: pageData["/safety-management-system"].description.ar },
        image: "img/qjet-live-safety-management-top.png",
        body: {
            ...pageData["/safety-management-system"].body,
            en: `<div class="management-original-page">
                <div class="management-image-stack">
                    <img src="img/qjet-live-safety-management-1.png" alt="QJet safety management system image 1">
                    <img src="img/qjet-live-safety-management-2.png" alt="QJet safety management system image 2">
                </div>
                <h2>QJET&rsquo;s Sustainability in Safety: ISO 45001 &ndash; Occupational Health and Safety Management System</h2>
                <p>Qatar Jet Fuel Company (QJET) demonstrates a strong and sustainable commitment to health and safety by adopting the internationally recognized ISO 45001 Occupational Health and Safety Management System (OHSMS). This system is a core component of QJET&rsquo;s sustainability framework and is integrated across all operational areas at Hamad International Airport (HIA), including Into-Plane operations, fuel storage facilities, fleet and fixed asset maintenance, and administrative functions.</p>
                <h2>Leadership and Organizational Commitment</h2>
                <p>At QJET, top management plays a vital role in cultivating a proactive safety culture. The Leadership ensures that health and safety objectives are aligned with overall business sustainability goals, and that safety key performance indicators (KPIs) are regularly reviewed at the strategic level. This commitment includes:<br>&bull; &nbsp; &nbsp;Allocating resources for safety improvements.<br>&bull; &nbsp; &nbsp;Conducting regular reviews of safety performance indicators.<br>&bull; &nbsp; &nbsp;Visible involvement of leadership in safety campaigns and incident investigations.</p>
                <h2>Hazard Identification and Risk Assessment</h2>
                <p>QJET implements a robust hazard identification and risk management process across all fuel-handling activities, vehicle movements, confined space entries, and maintenance tasks. The process includes:<br>&bull; &nbsp; &nbsp;Pre-operational risk assessments for all critical tasks (e.g., hydrant pit servicing, fuel filter replacement).<br>&bull; &nbsp; &nbsp;Continuous workplace inspections and audits.<br>&bull; &nbsp; &nbsp;Job Safety Analysis (JSA) and Toolbox Talks tailored to high-risk operations.</p>
                <h2>Worker Participation and Consultation</h2>
                <p>QJET&rsquo;s OHSMS encourages active participation and engagement of workers at all levels, ensuring they have a voice in health and safety matters. This includes:<br>&bull; &nbsp; &nbsp;Regular safety committee meetings with employee representatives.<br>&bull; &nbsp; &nbsp;&ldquo;Stop Work&rdquo; authority granted to all employees in the event of unsafe practices.<br>&bull; &nbsp; &nbsp;Feedback mechanisms (e.g., surveys, suggestion systems) for identifying safety improvement opportunities.</p>
                <h2>Training and Competence Development</h2>
                <p>To maintain a high level of safety performance, QJET invests significantly in competency-based training programs:<br>&bull; &nbsp; &nbsp;Mandatory training in hazardous materials handling, fire safety, emergency response, and first aid.<br>&bull; &nbsp; &nbsp;Specialized training for Into-Plane fueling staff, including PPE use, vehicle maneuvering, and fueling safety procedures.<br>&bull; &nbsp; &nbsp;Refresher training and re-certification, aligned with IATA, JIG, and local regulatory standards.</p>
                <h2>Emergency Preparedness and Response</h2>
                <p>QJET maintains a well-coordinated emergency response system in alignment with ISO 45001 and HIA&rsquo;s airport-wide emergency plans. Preparedness measures include:<br>&bull; &nbsp; &nbsp;Emergency drills involving simulated fuel spills, fires, and medical emergencies.<br>&bull; &nbsp; &nbsp;Regular review and testing of fire suppression systems in fuel storage facilities.<br>&bull;&nbsp; &nbsp; Joint exercises with HIA&rsquo;s safety, fire, and security departments.</p>
                <h2>Incident Management and Continuous Improvement</h2>
                <p>A key sustainability principle under ISO 45001 is continuous improvement. QJET ensures that all incidents, near-misses, and unsafe conditions are thoroughly investigated to prevent recurrence:<br>&bull; &nbsp; &nbsp;Root cause analysis using tools such as the 5 Whys and Fishbone Diagram.<br>&bull; &nbsp; &nbsp;Corrective and preventive actions (CAPAs) tracked through centralized safety management software.<br>&bull; &nbsp; &nbsp;Learning bulletins and safety alerts issued company-wide to share lessons learned.</p>
                <h2>Legal and Regulatory Compliance</h2>
                <p>QJET ensures compliance with all Qatar Civil Aviation Authority (QCAA) regulations, Ministry of Labour requirements, and HIA-specific safety protocols. Compliance monitoring includes:<br>&bull; &nbsp; &nbsp;Regular third-party audits and inspections.<br>&bull; &nbsp; &nbsp;Documentation control of all safety procedures and risk registers.<br>&bull; &nbsp; &nbsp;Timely implementation of audit recommendations and legal updates.</p>
                <h2>Performance Monitoring and Sustainability Reporting</h2>
                <p>QJET tracks health and safety performance through defined metrics, including Lost Time Injury Rate (LTIR), Near-Miss Frequency Rate (NMFR), and audit closure rates. These metrics are integrated into QJET&rsquo;s sustainability reports and are used to:<br>&bull; &nbsp; &nbsp;Benchmark performance against global aviation fuel standards.<br>&bull; &nbsp; &nbsp;Set annual safety improvement targets.<br>&bull; &nbsp; &nbsp;Demonstrate accountability to stakeholders including HIA, QatarEnergy, and partner airlines.</p>
            </div>`
        }
    },
    "/technical-data": {
        ...pageData["/technical-data"],
        description: { en: "Technical controls for product quality and maintenance.", ar: pageData["/technical-data"].description.ar },
        image: "img/qjet2.png",
        body: { ...pageData["/technical-data"].body, en: `<div class="page-card-grid"><a class="page-link-card" href="#/product-quality-control" data-route="/product-quality-control"><h2>Product Quality Control</h2><p>Sampling, filtration, testing, meter checks, and documentation that protect the quality of Jet A-1 fuel.</p></a><a class="page-link-card" href="#/maintenance" data-route="/maintenance"><h2>Maintenance</h2><p>Preventive and corrective maintenance for storage facilities, refueling vehicles, hydrant systems, and support equipment.</p></a></div>` }
    },
    "/product-quality-control": {
        ...pageData["/product-quality-control"],
        description: { en: "", ar: pageData["/product-quality-control"].description.ar },
        image: "img/qjet-live-product-quality-control-top.png",
        body: {
            ...pageData["/product-quality-control"].body,
            en: `<div class="technical-original-page">
                <img src="img/qjet-live-product-quality-control.png" alt="QJET Product Quality Control">
                <p>At QJET, functional testing of all key refuelling components is performed in strict accordance with international aviation standards and guidelines, including JIG, IATA, IFQP, and other leading industry institutions. All results are meticulously recorded to ensure product integrity, safety, and compliance across our operations at HIA and DIA.</p>
                <p>QJET ensures the reliability and safety of all refuelling operations through comprehensive inspection and testing programs in line with international aviation standards. Key activities include:</p>
                <ul>
                    <li>Performing PCV, colorimetric, and gravimetric tests to verify fuel system integrity and performance.</li>
                    <li>Inspecting hoses during hydrostatic testing to confirm strength and serviceability.</li>
                    <li>Inspecting valve chambers, hydrant pits, LPDs, and HPV pit boxes for cleanliness and structural condition.</li>
                    <li>Conducting static and dynamic testing of hydrant pit valves to ensure proper operation.</li>
                    <li>Monitoring and recording wear on QRV seats for preventive maintenance.</li>
                    <li>Monitoring differential pressure (DP) across filter vessels to assess element condition.</li>
                    <li>Performing DBB (Double Block and Bleed) monitoring to detect valve leakage.</li>
                    <li>Carrying out venting and draining of LPDs and HPVs, including flushing of dormant pits.</li>
                    <li>Conducting flushing of dormant reel hoses and over-wing nozzles to maintain fuel cleanliness.</li>
                    <li>Executing in-house calibration of hydrometers, thermometers, and stopwatches against reference units.</li>
                    <li>Performing microbiological testing as specified, with all results recorded and trended.</li>
                    <li>Conducting brake interlock checks on all refuelling equipment to ensure operational safety and compliance.</li>
                </ul>
            </div>`
        }
    },
    "/maintenance": {
        ...pageData["/maintenance"],
        title: { en: "Maintenance", ar: pageData["/maintenance"].title.ar },
        description: { en: "QJET conducts comprehensive fleet and operational facility maintenance activities in full compliance with JIG Standards to ensure safe, reliable, and efficient fuel operations at Hamad International Airport.", ar: pageData["/maintenance"].description.ar },
        image: "img/qjet-live-maintenance-top.png",
        body: {
            ...pageData["/maintenance"].body,
            en: `<div class="maintenance-original-page">
                <p>QJET conducts comprehensive fleet and operational facility maintenance activities in full compliance with JIG Standards to ensure safe, reliable, and efficient fuel operations at Hamad International Airport.</p>
                <div class="listing-grid">
                    <a class="listing-card" href="#/qjet-operational-facilities-maintenance" data-route="/qjet-operational-facilities-maintenance"><img src="img/qjet-live-operational-facilities-maintenance-top.png" alt="QJET Operational Facilities Maintenance"><div><h2>QJET Operational Facilities Maintenance</h2><p>QJET ensures regular maintenance of its Midfield Fuel Farm and Western Fuel Farm operational facilities inside Hamad International Airport to uphold safety, reliability, and compliance with aviation industry standards.</p></div></a>
                    <a class="listing-card" href="#/qjet-fleet-maintenance-workshop" data-route="/qjet-fleet-maintenance-workshop"><img src="img/qjet-live-fleet-maintenance-top.png" alt="QJET Fleet Maintenance Workshop"><div><h2>QJET Fleet Maintenance Workshop</h2><p>QJET operates a dedicated Fleet Maintenance Workshop at Hamad International Airport to ensure optimal performance and safety of all refueling vehicles.</p></div></a>
                </div>
            </div>`
        }
    },
    "/qjet-operational-facilities-maintenance": {
        title: { en: "QJET Operational Facilities Maintenance", ar: "QJET Operational Facilities Maintenance" },
        description: { en: "QJET ensures regular maintenance of its Midfield Fuel Farm and Western Fuel Farm operational facilities inside Hamad International Airport to uphold safety, reliability, and compliance with aviation industry standards.", ar: "QJET Operational Facilities Maintenance" },
        image: "img/qjet-live-operational-facilities-maintenance-top.png",
        body: {
            en: `<div class="management-original-page">
                <div class="management-image-stack">
                    <img src="img/qjet-live-operational-facilities-maintenance-1.png" alt="QJET Operational Facilities Maintenance image 1">
                    <img src="img/qjet-live-operational-facilities-maintenance-2.png" alt="QJET Operational Facilities Maintenance image 2">
                </div>
                <h2>QJET Operational Facilities Maintenance &ndash; Hamad International Airport (HIA)</h2>
                <p>QJET operates a robust fixed asset maintenance program within the premises of Hamad International Airport, covering critical fueling infrastructure at its two main operational facilities: The Midfield Fuel Farm (MFF) and Western Fuel Farm (WFF). The program encompasses maintenance of hydrant pits, underground piping, fuel pumps, filtration systems, valves, and associated storage facilities. This comprehensive approach ensures maximum reliability, operational safety, and regulatory compliance with international aviation fueling standards, including those prescribed by the Joint Inspection Group (JIG).</p>
                <h2>Scope of Fixed Assets Covered</h2>
                <p>&bull; &nbsp; &nbsp;Hydrant pit assemblies, including valves, hoses, and couplings<br>&bull; &nbsp; &nbsp;Underground hydrant piping and control valves<br>&bull; &nbsp; &nbsp;Fuel filtration and water separation units<br>&bull; &nbsp; &nbsp;Pumps and pumping skids<br>&bull; &nbsp; &nbsp;Tank gauging and measurement Instruments<br>&bull; &nbsp; &nbsp;Safety systems, including emergency shut offs and alarms<br>&bull; &nbsp; &nbsp;Aboveground and underground storage tanks and associated equipment<br>&bull; &nbsp; &nbsp;Fire suppression and spill containment systems<br>&bull; &nbsp; &nbsp;Infrastructure and equipment at both Midfield Fuel Farm (MFF) and Western Fuel Farm (WFF) facilities</p>
                <h2>Maintenance Objectives</h2>
                <p>&bull; &nbsp; &nbsp;Prevent unplanned downtime and operational disruptions across both fueling farms<br>&bull; &nbsp; &nbsp;Ensure continuous fuel quality and flow integrity throughout all facilities<br>&bull; &nbsp; &nbsp;Maintain compliance with IATA, JIG, ICAO, and QCAA regulations<br>&bull; &nbsp; &nbsp;Protect personnel, aircraft, and the environment through reliable safety systems<br>&bull; &nbsp; &nbsp;Facilitate audit readiness and support airline quality assurance requirements</p>
                <h2>Additional Compliance Measures</h2>
                <p>&bull; &nbsp; &nbsp;Maintenance activities are meticulously logged, with digital records accessible for audits<br>&bull; &nbsp; &nbsp;Any deviations or faults trigger immediate corrective action and are reported to management<br>&bull; &nbsp; &nbsp;Regular training ensures that maintenance personnel remain current with JIG competency requirements<br>&bull; &nbsp; &nbsp;Close coordination with airport HSSE teams ensures safe maintenance practices within all operational zones</p>
                <h2>Benefits of QJET Fixed Asset Maintenance Program</h2>
                <p>&bull; &nbsp; &nbsp;Enhanced system reliability reduces fueling delays and improves aircraft turnaround times<br>&bull; &nbsp; &nbsp;Improved fuel quality assurance through well-maintained filtration and pumping systems<br>&bull; &nbsp; &nbsp;Compliance with global aviation fueling standards builds trust with airline customers and regulators<br>&bull; &nbsp; &nbsp;Proactive maintenance minimizes the risk of environmental incidents and operational hazards</p>
            </div>`,
            ar: `<p>QJET Operational Facilities Maintenance</p>`
        }
    },
    "/qjet-fleet-maintenance-workshop": {
        title: { en: "QJET Fleet Maintenance Workshop", ar: "QJET Fleet Maintenance Workshop" },
        description: { en: "QJET operates a dedicated Fleet Maintenance Workshop at Hamad International Airport to ensure optimal performance and safety of all refueling vehicles.", ar: "QJET Fleet Maintenance Workshop" },
        image: "img/qjet-live-fleet-maintenance-top.png",
        body: {
            en: `<div class="management-original-page">
                <div class="management-image-stack">
                    <img src="img/qjet-live-fleet-maintenance-1.png" alt="QJET Fleet Maintenance Workshop image 1">
                    <img src="img/qjet-live-fleet-maintenance-2.png" alt="QJET Fleet Maintenance Workshop image 2">
                </div>
                <h2>QJET Fleet Maintenance Workshop</h2>
                <p>Qatar Jet Fuel Company (QJET) operates a dedicated Fleet Maintenance Workshop within the secured premises of Hamad International Airport, ensuring optimal performance, safety, and regulatory compliance of all Fuel-handling and refueling vehicles.</p>
                <p><strong>1. Preventive Maintenance Schedule</strong><br>&bull; &nbsp; &nbsp;All fleet vehicles&mdash;including refuelers, hydrant dispensers, towable units, and support trucks&mdash;are maintained according to a structured preventive maintenance plan.<br>&bull; &nbsp; &nbsp;Scheduled inspections are carried out based on mileage, operational hours, and manufacturer guidelines, in line with Joint Inspection Group (JIG) recommendations.<br><strong>2. Routine Checks and Critical System Servicing</strong><br>Regular servicing includes:<br>&bull; &nbsp; &nbsp;Engine and transmission performance<br>&bull; &nbsp; &nbsp;Brake system inspections<br>&bull; &nbsp; &nbsp;Steering and suspension checks<br>&bull; &nbsp; &nbsp;Electrical system diagnostics<br>&bull; &nbsp; &nbsp;Fuel delivery systems (meters, pumps, hoses)<br>&bull; &nbsp; &nbsp;Regulare calibration and maintenance of fuel quality assurance equipment, including differential pressure gauges and sampling tools.<br><strong>3. Inspection Frequency and Standard</strong><br>&bull; &nbsp; &nbsp;<strong>Daily Pre-Use Inspections:</strong> Operators conduct walkaround checks before each use to detect fluid leaks, tire wear, brake light issues, or hose faults.<br>&bull; &nbsp; &nbsp;<strong>Weekly and Monthly Technical Inspections:</strong> Conducted by qualified mechanics for in-depth examination of safety-critical components.<br>&bull; &nbsp; &nbsp;<strong>Annual Compliance Audits:</strong> Comprehensive mechanical and safety inspections in accordance with JIG Standard 1 and IATA Fuel Quality Pool (IFQP) expectations.<br><strong>4. Breakdown and Emergency Repairs</strong><br>&bull; &nbsp; &nbsp;A 24/7 standby maintenance team ensures immediate response to breakdowns within the airside environment, preventing service interruptions.<br>&bull; &nbsp; &nbsp;Emergency repairs are logged and followed up with root cause analysis to prevent recurrence.<br><strong>5. Documentation and Compliance</strong><br>&bull; &nbsp; &nbsp;All maintenance activities are recorded in a centralized fleet management system &mdash;ensuring traceability, audit readiness, and predictive maintenance insights.<br>&bull; &nbsp; &nbsp;Maintenance logs are reviewed during internal audits and by third-party inspectors (JIG/IATA) to verify compliance.</p>
                <h2>Sustainability and Safety in Maintenance</h2>
                <p>&bull; &nbsp; &nbsp;Use of environmentally friendly lubricants, proper waste disposal in accordance with ISO 14001, and adherence to ISO 45001 standards for health and safety within the workshop.<br>&bull; &nbsp; &nbsp;Continuous staff training ensures technicians follow safe work practices and consistently use appropriate Personal Protective Equipment (PPE).</p>
                <h2>Summary</h2>
                <p>QJET&rsquo;s fleet maintenance program at HIA ensures:<br>&bull; &nbsp; &nbsp;High service reliability for fueling operations<br>&bull; &nbsp; &nbsp;Full compliance with international aviation fuel handling standards<br>&bull; &nbsp; &nbsp;Safe, efficient, and sustainable operations in support of Qatar&rsquo;s world-class airport infrastructure</p>
            </div>`,
            ar: `<p>QJET Fleet Maintenance Workshop</p>`
        }
    },
    "/integrated-management-system": {
        title: { en: "Integrated Management System", ar: pageData["/integrated-management-system"].title.ar },
        description: { en: "A unified framework for quality, environment, safety, health, and security.", ar: pageData["/integrated-management-system"].description.ar },
        image: "img/qjet4.png",
        body: { ...pageData["/integrated-management-system"].body, en: `<img src="img/qjet4.png" alt="Integrated management"><h2>Integrated Management System</h2><p>QJET's Integrated Management System brings together quality, environmental, occupational health and safety, and security practices into one disciplined operating framework.</p><ul><li>Common procedures and records across key operating areas.</li><li>Management review, internal audit, and continuous improvement activities.</li><li>Alignment with internationally recognized expectations for aviation fuel operations.</li></ul>` }
    },
    "/media-center": {
        ...pageData["/media-center"],
        body: { ...pageData["/media-center"].body, en: `<div class="media-list"><article class="media-item"><div class="news-date"><strong>23</strong><span>Apr</span></div><div><h2>QJET Joins JIG (JITS) Inspection Program</h2><p>QJET strengthens global aviation fueling standards through participation in the JIG Inspection Tracking System.</p><a href="#/media-center/news-and-announcements" data-route="/media-center/news-and-announcements">Read More</a></div></article><article class="media-item"><div class="news-date"><strong>01</strong><span>Aug</span></div><div><h2>QJET Launches Service Level 2 Refueling Operations for Qatar Airways at HIA</h2><p>QJET expands its refueling service capability for Qatar Airways operations at Hamad International Airport.</p><a href="#/media-center/news-and-announcements" data-route="/media-center/news-and-announcements">Read More</a></div></article><div class="page-card-grid"><a class="page-link-card" href="#/media-center/events" data-route="/media-center/events"><h2>Events</h2><p>Company participation, aviation fuel programs, stakeholder meetings, and operational milestones.</p></a><a class="page-link-card" href="#/media-center/media-gallery" data-route="/media-center/media-gallery"><h2>Media Gallery</h2><p>Operational images and media assets from QJET facilities, refueling teams, and aircraft services.</p></a></div></div>` }
    },
    "/media-center/news-and-announcements": {
        title: { en: "News & Announcements", ar: "News & Announcements" },
        description: { en: "Latest QJET news, announcements, and operational updates.", ar: "Latest QJET news, announcements, and operational updates." },
        image: "img/qjet3.png",
        body: { en: `<div class="media-list"><article class="media-item"><div class="news-date"><strong>23</strong><span>Apr</span></div><div><h2>QJET Joins JIG (JITS) Inspection Program</h2><p>QJET joins the JIG Inspection Tracking System program to strengthen global standards in aviation fueling, quality assurance, and operational transparency.</p></div></article><article class="media-item"><div class="news-date"><strong>01</strong><span>Aug</span></div><div><h2>QJET Launches Service Level 2 Refueling Operations for Qatar Airways at HIA</h2><p>QJET commenced Service Level 2 refueling operations for Qatar Airways, supporting improved efficiency and service continuity at Hamad International Airport.</p></div></article></div>`, ar: `<p>QJET news and announcements.</p>` }
    },
    "/media-center/events": {
        title: { en: "Events", ar: "Events" },
        description: { en: "QJET events, programs, and stakeholder activities.", ar: "QJET events, programs, and stakeholder activities." },
        image: "img/qjet4.png",
        body: { en: `<div class="page-card-grid"><article class="page-link-card"><h2>Operational Programs</h2><p>Training, inspection, and improvement programs that support safe aviation fuel handling.</p></article><article class="page-link-card"><h2>Industry Engagement</h2><p>QJET's participation with aviation fuel stakeholders, airlines, airport partners, and standards bodies.</p></article></div>`, ar: `<p>QJET events and programs.</p>` }
    },
    "/media-center/media-gallery": {
        title: { en: "Media Gallery", ar: "Media Gallery" },
        description: { en: "QJET operations, facilities, and aviation fueling images.", ar: "QJET operations, facilities, and aviation fueling images." },
        image: "img/qjet1.png",
        body: { en: `<div class="gallery-grid"><img src="img/qjet1.png" alt="Aircraft refueling"><img src="img/qjet2.png" alt="Fuel storage facilities"><img src="img/qjet3.png" alt="Airport fuel operations"><img src="img/qjet4.png" alt="QJET aviation services"></div>`, ar: `<div class="gallery-grid"><img src="img/qjet1.png" alt="Aircraft refueling"><img src="img/qjet2.png" alt="Fuel storage facilities"><img src="img/qjet3.png" alt="Airport fuel operations"><img src="img/qjet4.png" alt="QJET aviation services"></div>` }
    }
});

Object.assign(pageData, {
    "/investor-relations": {
        title: { en: "Investor Relations", ar: pageData["/investor-relations"].title.ar },
        description: { en: "Investor information for Qatar Jet Fuel Company stakeholders.", ar: pageData["/investor-relations"].description.ar },
        image: "img/qjet4.png",
        body: {
            ...pageData["/investor-relations"].body,
            en: `<div class="info-panel"><h2>Investor Relations</h2><p>Qatar Jet Fuel Company (QJET) supports Qatar's aviation fuel infrastructure through reliable Jet A-1 supply, storage, quality assurance, and into-plane refueling services.</p><p>This section provides a clear investor-facing view of QJET's operational role, industry memberships, governance approach, and long-term focus on safety, reliability, customer service, and sustainable growth.</p></div><div class="page-card-grid"><article class="page-link-card"><h2>Operational Strength</h2><p>QJET serves Hamad International Airport and Doha International Airport with disciplined fuel handling and aviation service continuity.</p></article><article class="page-link-card"><h2>Industry Alignment</h2><p>IATA and JIG-aligned practices support global airline confidence in QJET's fuel quality and operational standards.</p></article><article class="page-link-card"><h2>Sustainable Growth</h2><p>The company focuses on resilient infrastructure, competent teams, and continuous improvement across the aviation fuel chain.</p></article></div>`
        }
    },
    "/careers": {
        title: { en: "Careers", ar: pageData["/careers"].title.ar },
        description: { en: "Join a safety-focused aviation fuel team powering Qatar's airports.", ar: pageData["/careers"].description.ar },
        image: "img/qjet1.png",
        body: {
            ...pageData["/careers"].body,
            en: `<img src="img/qjet1.png" alt="QJET careers"><h2>Careers at QJET</h2><p>QJET's work depends on skilled people who understand aviation safety, operational discipline, customer service, and technical precision.</p><p>Career opportunities may include refueling operations, maintenance, quality control, HSSE, logistics, customer coordination, administration, and management support.</p><h2>What We Value</h2><ul><li>Safety-first thinking in every task.</li><li>Respect for procedure, teamwork, and accountability.</li><li>Technical learning and continuous improvement.</li><li>Service excellence for airlines and airport partners.</li></ul>`
        }
    },
    "/privacy-policy": {
        title: { en: "Privacy Policy", ar: pageData["/privacy-policy"].title.ar },
        description: { en: "How QJET handles information shared through the website.", ar: pageData["/privacy-policy"].description.ar },
        image: "img/qjet4.png",
        body: {
            ...pageData["/privacy-policy"].body,
            en: `<div class="info-panel"><h2>Privacy Policy</h2><p>QJET respects the privacy of visitors and stakeholders who use this website or contact the company through its published communication channels.</p><p>Information submitted through contact forms or enquiries is used to respond to requests, support business communication, and improve service handling.</p><h2>Information Use</h2><ul><li>Responding to enquiries and service requests.</li><li>Managing stakeholder communication.</li><li>Supporting website administration and security.</li><li>Complying with applicable legal or regulatory requirements.</li></ul><p>QJET does not present this website as a platform for collecting unnecessary personal information. Visitors should avoid submitting sensitive information unless it is required for an official request.</p></div>`
        }
    },
    "/terms-conditions": {
        title: { en: "Terms & Conditions", ar: pageData["/terms-conditions"].title.ar },
        description: { en: "Terms for using the QJET website.", ar: pageData["/terms-conditions"].description.ar },
        image: "img/qjet3.png",
        body: {
            ...pageData["/terms-conditions"].body,
            en: `<div class="info-panel"><h2>Terms & Conditions</h2><p>By using this website, visitors agree to use the content for lawful informational purposes only. Website material is provided to describe QJET, its services, and related corporate information.</p><h2>Use of Content</h2><ul><li>Content may not be misused, altered, or presented in a misleading way.</li><li>Operational, technical, or commercial enquiries should be confirmed through official QJET communication channels.</li><li>QJET may update website content, page structure, or published information as needed.</li></ul><p>The website does not replace official contracts, service agreements, regulatory documents, or technical operating procedures.</p></div>`
        }
    },
    "/whistle-blowing": {
        title: { en: "Whistle Blowing", ar: pageData["/whistle-blowing"].title.ar },
        description: { en: "A responsible channel for raising concerns about conduct, compliance, or safety.", ar: pageData["/whistle-blowing"].description.ar },
        image: "img/qjet4.png",
        body: {
            ...pageData["/whistle-blowing"].body,
            en: `<div class="info-panel"><h2>Whistle Blowing</h2><p>QJET supports ethical conduct, compliance, safety, and accountability. Concerns about misconduct, unsafe behavior, fraud, conflicts of interest, harassment, or serious policy breaches should be raised through appropriate official channels.</p><h2>Reportable Concerns</h2><ul><li>Health, safety, security, or environmental risks.</li><li>Fraud, corruption, theft, or misuse of company resources.</li><li>Conflicts of interest or unethical business conduct.</li><li>Harassment, discrimination, or serious workplace misconduct.</li></ul><p>Reports should be made honestly and with enough detail to allow proper review. QJET expects whistle blowing channels to be used responsibly and in good faith.</p></div>`
        }
    },
    "/aviation-compliance": {
        ...pageData["/aviation-compliance"],
        description: { en: "In full accordance with IATA, JIG, ICAO and global fuel handling standards.", ar: pageData["/aviation-compliance"].description.ar },
        image: "img/banner-aviation-compliance.png",
        body: {
            ...pageData["/aviation-compliance"].body,
            en: `<img src="img/qjet-live-aviation-compliance.png" alt="Aviation compliance"><h2>Aviation Compliance &amp; Quality Control</h2><p>In full accordance with IATA, JIG, ICAO and global fuel handling standards, QJET's aviation fuel operations strictly comply with IATA, JIG, ICAO, and QCAA standards. From bulk storage to final Into-Plane delivery, QJET implements rigorous quality control and inspection protocols to guarantee fuel safety, cleanliness, and operational integrity.</p><h2>International Standards We Comply With:</h2><p>&bull; &nbsp;&nbsp;IATA Fuel Quality Pool (IFQP) Guidelines<br>&bull; &nbsp;&nbsp;Joint Inspection Group (JIG) Standards:<br>&nbsp;&nbsp;&nbsp;&nbsp;- JIG 1: Into-Plane Refuelling Operations<br>&nbsp;&nbsp;&nbsp;&nbsp;- JIG 2: Airport Storage &amp; Hydrant Operations<br>&nbsp;&nbsp;&nbsp;&nbsp;- JIG HSSEMS (Health, Safety, Security &amp; Environmental Management System)<br>&nbsp;&nbsp;&nbsp;&nbsp;- JIG Governance &amp; Assurance Manual<br>&bull; &nbsp;&nbsp;ICAO Annexes 6 &amp; 14<br>&bull; &nbsp;&nbsp;Qatar Civil Aviation Authority (QCAA) regulations<br>&bull; &nbsp;&nbsp;DEF STAN 91-091 and ASTM D1655 Jet A-1 specifications</p><img src="img/qjet-live-aviation-compliance-inline.png" alt="Aviation fuel inspection"><h2>Quality Control Testing &amp; JIG Inspection Frequencies</h2><p>QJET's inspection and testing regimen follows JIG standards meticulously, covering both fixed infrastructure and mobile refueling assets.</p><h2>Fixed Facilities (Fuel Farms &amp; Hydrant Systems):</h2><p>&bull; &nbsp;&nbsp;<strong>Daily:</strong> Visual fuel sampling, density and temperature checks, water detection<br>&bull; &nbsp;&nbsp;<strong>Weekly:</strong> Low point drain flushing, hydrant pit valve inspection, filter differential pressure monitoring<br>&bull; &nbsp;&nbsp;<strong>Monthly:</strong> Hydrant pit valve integrity test, Millipore test<br>&bull; &nbsp;&nbsp;<strong>Quarterly:</strong> Dormant pit flushing<br>&bull; &nbsp;&nbsp;<strong>Annually:</strong> Filter inspection and replacement, tank inspection, hydrant pit valve dynamic test<br>&bull; &nbsp;&nbsp;<strong>Every 5 years:</strong> Internal tank inspections and cleaning</p><h2>Mobile Fueling Equipment (Hydrant Dispensers &amp; Refuellers):</h2><p>&bull; &nbsp;&nbsp;<strong>Daily:</strong> Vehicle pre-use inspections, filter and water detection tests, brake interlock check<br>&bull; &nbsp;&nbsp;<strong>Weekly:</strong> Filter differential pressure monitoring<br>&bull; &nbsp;&nbsp;<strong>Monthly:</strong> Millipore test, safety system tests for deadman, fire extinguisher, and emergency fuel stop<br>&bull; &nbsp;&nbsp;<strong>Quarterly:</strong> Pressure control valve test, deadman performance check<br>&bull; &nbsp;&nbsp;<strong>Half Yearly:</strong> Differential pressure gauge free movement check, microbiological test, double membrane colorimetric test<br>&bull; &nbsp;&nbsp;<strong>Annually:</strong> Filter inspection and replacement</p><h2>Fuel Quality Laboratory Testing</h2><p>Samples are tested according to ASTM, DEF STAN, and IP methods for water content, flash point, density, freezing point, conductivity, and visual clarity.</p><h2>Personnel Competence &amp; Certification</h2><p>&bull; &nbsp;&nbsp;All fueling staff are trained under JIG and IATA requirements.<br>&bull; &nbsp;&nbsp;Mandatory regulatory training courses are provided by third-party certified training companies.<br>&bull; &nbsp;&nbsp;Regular refresher training and safety drills are carried out.</p><h2>Compliance Auditing &amp; Monitoring</h2><p>&bull; &nbsp;&nbsp;Internal audits ensure ongoing adherence to standards.<br>&bull; &nbsp;&nbsp;Annual external JIG inspections are conducted by certified auditors.<br>&bull; &nbsp;&nbsp;IATA/IFQP inspections ensure compliance with IATA standards.<br>&bull; &nbsp;&nbsp;Real-time digital logs are maintained for inspections, tests, and maintenance.</p><h2>Airlines Audits &amp; Collaboration</h2><p>QJET actively engages with airline customers through periodic fueling quality audits and joint inspections to maintain transparency and continuous improvement:<br>&bull; &nbsp;&nbsp;<strong>Scheduled Airline Audits:</strong> Airlines conduct regular audits on fueling facilities and processes, verifying compliance with contractual SLAs, fuel quality, and safety practices.<br>&bull; &nbsp;&nbsp;<strong>Joint Fuel Quality Reviews:</strong> Collaborative sessions review fuel test results, incident reports, and operational KPIs.<br>&bull; &nbsp;&nbsp;<strong>Audit Findings &amp; Corrective Actions:</strong> QJET promptly addresses audit findings, implements corrective measures, and provides documented evidence to airlines.<br>&bull; &nbsp;&nbsp;<strong>Audit Readiness:</strong> Facilities, mobile assets, and staff remain ready for quality assurance reviews and surprise audits.<br>This partnership approach fosters mutual confidence in fuel safety, quality, and operational excellence.</p><h2>Our Commitment</h2><p>QJET delivers aviation fuel that is:<br>&bull; &nbsp;&nbsp;<strong>On-spec</strong> &mdash; compliant with all quality standards<br>&bull; &nbsp;&nbsp;<strong>On-time</strong> &mdash; aligned with airline schedules<br>&bull; &nbsp;&nbsp;<strong>On-record</strong> &mdash; fully traceable and auditable<br>By integrating international standards, rigorous quality control, and close airline collaboration, QJET upholds the highest level of fueling safety and reliability.</p>`
        }
    }
});

const header = document.getElementById("site-header");
const menuToggle = document.querySelector(".menu-toggle");
const app = document.getElementById("app");
const searchModal = document.getElementById("search-modal");
const searchInput = document.getElementById("site-search");
const searchResults = document.getElementById("search-results");
const pageLoader = document.getElementById("page-loader");
const homeTemplate = app.innerHTML;

let currentSlide = 0;
let slideTimer;
let currentLanguage = localStorage.getItem("qjet-language") || "en";
let loaderTimer;
let pendingRouteTimer;
let lastRenderedRoute;

function translate(key) {
    return translations[currentLanguage][key] || translations.en[key] || key;
}

function localized(value) {
    if (value && typeof value === "object" && ("en" in value || "ar" in value)) {
        return value[currentLanguage] || value.en || "";
    }

    return value || "";
}

const routeAliases = {
    "/about-us": "/about-us",
    "/qjet/pages/aboutus": "/about-us",
    "/qjet/pages/whatwedo": "/what-we-do",
    "/qjet/pages/whoweare": "/who-we-are",
    "/qjet/pages/ourstrategy": "/our-strategy",
    "/qjet/pages/ourcustomers": "/our-customers",
    "/qjet/pages/qjetvisionmissionvalues": "/vision-mission-values",
    "/qjet/pages/corporatesocialresponsibility": "/corporate-social-responsibility",
    "/qjet/pages/employeewellbeingdevelopment": "/employee-wellbeing-development",
    "/qjet/pages/ethicalgovernancenationalalignment": "/ethical-governance",
    "/qjet/pages/environmentalresponsibility": "/environmental-responsibility",
    "/qjet/pages/sustainability": "/sustainability",
    "/sustainablity": "/sustainability",
    "/qjet/pages/environmentalmanagementsystem": "/environmental-management-system",
    "/qjet/pages/qualitymanagementsystem": "/quality-management-system",
    "/qjet/pages/security": "/security-management-system",
    "/qjet/pages/securitymanagementsystem": "/security-management-system",
    "/qjet/pages/safety": "/safety-management-system",
    "/qjet/pages/safetymanagementsystem": "/safety-management-system",
    "/qjet/pages/technicaldata": "/technical-data",
    "/qjet/pages/productqualitycontrol": "/product-quality-control",
    "/qjet/pages/maintenance": "/maintenance",
    "/qjet/pages/qjetoperationalfacilitiesmaintenance": "/qjet-operational-facilities-maintenance",
    "/qjet/pages/qjetfleetmaintenanceworkshop": "/qjet-fleet-maintenance-workshop",
    "/qjet/pages/certificationmemberships": "/certification-memberships",
    "/qjet/pages/iatamembership": "/iata-membership",
    "/qjet/pages/jigmembership": "/jig-membership",
    "/qjet/pages/integratedmanagementsystem": "/integrated-management-system",
    "/services": "/services",
    "/service-details/jeta1fuel": "/service-details/jeta1fuel",
    "/service-details/gasoline": "/service-details/gasoline",
    "/service-details/intoplanerefuelingservices": "/service-details/intoplane-refueling",
    "/service-details/intoplane-refueling": "/service-details/intoplane-refueling",
    "/service-details/fuelfarmstoragefacilities": "/service-details/fuel-farm-storage",
    "/service-details/fuel-farm-storage": "/service-details/fuel-farm-storage",
    "/service-details/aviationcompliance": "/aviation-compliance",
    "/service-details/aviation-compliance": "/aviation-compliance",
    "/contact-us": "/contact-us",
    "/faqs": "/faqs",
    "/media-center": "/media-center"
};

function canonicalRoute(path) {
    const normalized = (path || "/").replace(/\/$/, "").toLowerCase() || "/";
    return routeAliases[normalized] || normalized;
}

function getLocalizedPage(path) {
    const page = pageData[canonicalRoute(path)] || {
        title: { en: translate("pageNotFound"), ar: translate("pageNotFound") },
        description: { en: translate("pageNotFoundDesc"), ar: translate("pageNotFoundDesc") },
        image: "img/qjet4.png",
        body: { en: `<p>${translate("pageNotFoundBody")}</p>`, ar: `<p>${translate("pageNotFoundBody")}</p>` }
    };

    return {
        ...page,
        title: localized(page.title),
        description: localized(page.description),
        body: localized(page.body)
    };
}

function applyContactDetails() {
    document.querySelectorAll("[data-contact]").forEach((element) => {
        element.textContent = contactDetails[element.dataset.contact] || "";
    });
}

function applyLanguage() {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    localStorage.setItem("qjet-language", currentLanguage);

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = translate(element.dataset.i18n);
    });

    document.querySelectorAll("[data-lang]").forEach((button) => {
        button.classList.toggle("is-active", button.dataset.lang === currentLanguage);
    });

    if (searchInput) searchInput.placeholder = translate("searchPlaceholder");

    const heroTitle = document.getElementById("hero-title");
    if (heroTitle) heroTitle.textContent = slideContent[currentLanguage][currentSlide] || slideContent.en[currentSlide];
}

function setHeaderState() {
    header.classList.toggle("is-scrolled", window.scrollY > 32 || getRoute() !== "/");
}

function closeDropdowns(except = null) {
    document.querySelectorAll(".dropdown.is-open").forEach((dropdown) => {
        if (dropdown !== except) dropdown.classList.remove("is-open");
    });
}

let dropdownCloseTimer;

function isDesktopNav() {
    return !header.classList.contains("nav-open") && !window.matchMedia("(max-width: 1180px)").matches;
}

function openDropdown(dropdown) {
    window.clearTimeout(dropdownCloseTimer);
    closeDropdowns(dropdown);
    dropdown.classList.add("is-open");
}

function queueDropdownClose(dropdown) {
    window.clearTimeout(dropdownCloseTimer);
    dropdownCloseTimer = window.setTimeout(() => {
        dropdown.classList.remove("is-open");
    }, 120);
}

function getRoute() {
    return canonicalRoute(window.location.hash.replace(/^#/, "") || "/");
}

function routeTo(path) {
    window.location.hash = path;
}

function renderInnerHero(page) {
    return `<section class="inner-hero" style="background-image: url('${page.image}');"><div class="content-shell"><h1>${page.title}</h1><p>${page.description}</p></div></section>`;
}

const csrChildRoutes = new Set([
    "/employee-wellbeing-development",
    "/ethical-governance",
    "/environmental-responsibility"
]);

const productChildRoutes = new Set([
    "/service-details/gasoline",
    "/service-details/jeta1fuel"
]);

const serviceChildRoutes = new Set([
    "/service-details/intoplane-refueling",
    "/service-details/fuel-farm-storage",
    "/aviation-compliance"
]);

const sustainabilityChildRoutes = new Set([
    "/environmental-management-system",
    "/quality-management-system",
    "/security-management-system",
    "/safety-management-system"
]);

const technicalChildRoutes = new Set([
    "/product-quality-control",
    "/maintenance"
]);

const maintenanceDetailRoutes = new Set([
    "/qjet-operational-facilities-maintenance",
    "/qjet-fleet-maintenance-workshop"
]);

function renderBreadcrumb(page) {
    const route = getRoute();
    const parentCrumb = csrChildRoutes.has(route)
        ? `<li><a href="#/corporate-social-responsibility" data-route="/corporate-social-responsibility">${translate("csr")}</a></li>`
        : productChildRoutes.has(route)
            ? `<li><a href="#/services" data-route="/services">${translate("productsServices")}</a></li><li><a href="#/services" data-route="/services">${translate("products")}</a></li>`
            : serviceChildRoutes.has(route)
                ? `<li><a href="#/services" data-route="/services">${translate("productsServices")}</a></li><li><a href="#/services" data-route="/services">${translate("services")}</a></li>`
                : sustainabilityChildRoutes.has(route)
                    ? `<li><a href="#/sustainability" data-route="/sustainability">${translate("sustainability")}</a></li>`
                    : technicalChildRoutes.has(route)
                        ? `<li><a href="#/technical-data" data-route="/technical-data">${translate("technical")}</a></li>`
                        : maintenanceDetailRoutes.has(route)
                            ? `<li><a href="#/technical-data" data-route="/technical-data">${translate("technical")}</a></li><li><a href="#/maintenance" data-route="/maintenance">${translate("maintenance")}</a></li>`
        : "";

    return `<section class="breadcrumb-strip"><div class="content-shell"><ul class="breadcrumb"><li><a href="#/" data-route="/">${translate("home")}</a></li>${parentCrumb}<li><a href="#${route}">${page.title}</a></li></ul><div class="share-row"><span>${translate("share")}</span><a href="https://www.facebook.com/qatarfuelwoqod/" target="_blank" rel="noopener" aria-label="Share on Facebook"><img src="img/share-facebook.png" alt=""></a><a href="https://twitter.com/woqod?lang=en" target="_blank" rel="noopener" aria-label="Share on X"><img src="img/share-x.png" alt=""></a><a href="mailto:?subject=QJET&body=https://www.qjet.com.qa" aria-label="Share by email"><img src="img/share-gmail.png" alt=""></a><a href="https://www.linkedin.com/company/qatar-fuel/" target="_blank" rel="noopener" aria-label="Share on LinkedIn"><img src="img/share-linkedin.png" alt=""></a></div></div></section>`;
}

function renderListingPage(page) {
    const listings = [
        { path: "/service-details/gasoline", image: "img/qjet3.png", text: translate("suppliedBy") },
        { path: "/service-details/jeta1fuel", image: "img/qjet2.png", text: translate("suppliedBy") },
        { path: "/service-details/intoplane-refueling", image: "img/qjet1.png", text: currentLanguage === "ar" ? "عمليات آمنة لتزويد الطائرات بالوقود." : "Safe aircraft refueling operations." },
        { path: "/service-details/fuel-farm-storage", image: "img/qjet-live-fuel-farm-storage.png", text: currentLanguage === "ar" ? "مرافق تخزين ومناولة لوقود الطيران." : "Depot Operations serve as storage facilities for Jet A-1 fuel." },
        { path: "/aviation-compliance", image: "img/qjet-live-aviation-compliance.png", text: currentLanguage === "ar" ? "امتثال لمعايير سلامة وجودة وقود الطيران." : "Compliance with IATA, JIG, ICAO, QCAA, and global fuel handling standards." }
    ];

    const cards = listings.map((item) => {
        const itemPage = getLocalizedPage(item.path);
        return `<a class="listing-card" href="#${item.path}" data-route="${item.path}"><img src="${item.image}" alt="${itemPage.title}"><div><h2>${itemPage.title}</h2><p>${item.text}</p></div></a>`;
    }).join("");

    return `${renderInnerHero(page)}${renderBreadcrumb(page)}<section class="detail-section"><div class="content-shell"><div class="listing-grid">${cards}</div></div></section>`;
}

function renderAboutLandingPage(page) {
    return `${renderInnerHero(page)}${renderBreadcrumb(page)}<section class="detail-section"><div class="content-shell">
        <div class="detail-card about-original-page">
            <section class="about-original-block">
                <img src="img/qjet-original-who-we-are.png" alt="QJET fueling operations">
                <div>
                    <h2>Who we are</h2>
                    <p>Qatar Jet Fuel Company (QJET), subsidiary of WOQOD.</p>
                    <p>QJET: Qatar's Leading Aviation Fuel Provider Since 1990.</p>
                    <a class="about-original-button" href="#/who-we-are" data-route="/who-we-are">View More</a>
                </div>
            </section>

            <section class="about-original-block">
                <img src="img/qjet-original-what-we-do.png" alt="QJET aviation fuel service">
                <div>
                    <h2>What we do</h2>
                    <p>QJET provides expert aviation fueling and ground fuel services at Qatar's airports.</p>
                    <p>QJET delivers safe, efficient, and high-quality aviation fuel services at Qatar's international airports.</p>
                    <a class="about-original-button" href="#/what-we-do" data-route="/what-we-do">View More</a>
                </div>
            </section>

            <section class="about-original-block">
                <img src="img/qjet-original-our-strategy.png" alt="QJET fuel strategy">
                <div>
                    <h2>Our strategy</h2>
                    <p>Operational Excellence, Safety Leadership, and Sustainable Fueling Solutions.</p>
                    <p>Our strategy focuses on delivering world-class fueling services through operational excellence, safety, innovation, and sustainable growth.</p>
                    <a class="about-original-button" href="#/our-strategy" data-route="/our-strategy">View More</a>
                </div>
            </section>

            <section class="about-vmv-container">
                <img src="img/banner-vision-mission-values.png" alt="QJET Vision Mission and Values">
                <div class="about-vmv-items">
                    <article>
                        <h2>Vision</h2>
                        <p>To be the region's most forward-thinking aviation fuel supplier-empowering the future of flight through digital leadership, sustainable growth, and seamless service at the heart of the world's most dynamic air corridors.</p>
                    </article>
                    <article>
                        <h2>Mission</h2>
                        <p>To power Qatar's aviation ecosystem by delivering safe, efficient, and sustainable JET-A1 fueling services-driven by innovation, operational excellence, and a customer-first mindset.</p>
                    </article>
                    <article>
                        <h2>Values</h2>
                        <p>QJET values integrity, safety, excellence, and sustainability in every drop of fuel we deliver.</p>
                    </article>
                </div>
            </section>
        </div>
    </div></section>`;
}

function renderContactPage(page) {
    return `${renderInnerHero(page)}${renderBreadcrumb(page)}<section class="detail-section"><div class="content-shell contact-grid">
        <article class="contact-box"><h2>${translate("callCenter")}</h2><p data-contact="phone">${contactDetails.phone}</p></article>
        <article class="contact-box"><h2>${translate("tollFree")}</h2><p data-contact="tollFree">${contactDetails.tollFree}</p></article>
        <article class="contact-box"><h2>${translate("office")}</h2><p>Qatar Jet Fuel Company (QJET)</p><p>Hamad International Airport and Doha International Airport aviation fuel services.</p></article>
        <article class="contact-box contact-box-wide"><h2>Customer Support</h2><p>For operational coordination, aviation fuel service requests, supplier communication, and general enquiries, contact QJET through the call center or toll free number above.</p></article>
        <article class="contact-box"><h2>${translate("faqs")}</h2><p><a href="#/faqs" data-route="/faqs">${translate("faqs")}</a></p></article>
        <form class="contact-form" aria-label="Contact form">
            <h2>Get in Touch</h2>
            <label><span>Name</span><input type="text" name="name" autocomplete="name"></label>
            <label><span>Email</span><input type="email" name="email" autocomplete="email"></label>
            <label><span>Phone</span><input type="tel" name="phone" autocomplete="tel"></label>
            <label><span>Subject</span><input type="text" name="subject"></label>
            <label class="form-wide"><span>Message</span><textarea name="message" rows="5"></textarea></label>
            <button type="button">Submit</button>
        </form>
    </div></section>`;
}

function renderFaqItems() {
    return faqItems.map((item, index) => `<article class="faq-item${index === 0 ? " is-open" : ""}"><button type="button">${localized(item.question)}</button><div class="faq-answer"><p>${localized(item.answer)}</p></div></article>`).join("");
}

function renderFaqPage(page) {
    return `${renderInnerHero(page)}${renderBreadcrumb(page)}<section class="faq-section"><div class="content-shell"><h2>${translate("faqs")}</h2><div class="faq-grid">${renderFaqItems()}</div></div></section>`;
}

function renderDetailPage(page) {
    return `${renderInnerHero(page)}${renderBreadcrumb(page)}<section class="detail-section"><div class="content-shell"><div class="detail-card">${page.body}</div></div></section>`;
}

function renderRoute() {
    const route = getRoute();

    if (route === "/") {
        app.innerHTML = homeTemplate;
        const homeFaqGrid = app.querySelector(".faq-grid");
        if (homeFaqGrid) homeFaqGrid.innerHTML = renderFaqItems();
        bindHomeInteractions();
        applyLanguage();
        window.scrollTo({ top: 0, behavior: "instant" });
        setHeaderState();
        return;
    }

    const page = getLocalizedPage(route);
    app.innerHTML = page.aboutLanding ? renderAboutLandingPage(page) : page.listing ? renderListingPage(page) : page.contact ? renderContactPage(page) : page.faq ? renderFaqPage(page) : renderDetailPage(page);
    bindPageInteractions();
    applyContactDetails();
    applyLanguage();
    window.scrollTo({ top: 0, behavior: "instant" });
    setHeaderState();
}

function showPageLoader() {
    window.clearTimeout(loaderTimer);
    const loaderImage = pageLoader.querySelector("img");
    loaderImage.src = "img/qjet-logo-color.svg";
    document.body.classList.add("is-loading");
    pageLoader.classList.add("is-active");
    pageLoader.setAttribute("aria-hidden", "false");
}

function hidePageLoader() {
    loaderTimer = window.setTimeout(() => {
        pageLoader.classList.remove("is-active");
        pageLoader.setAttribute("aria-hidden", "true");
        document.body.classList.remove("is-loading");
    }, 180);
}

function renderRouteWithLoader() {
    const route = getRoute();
    window.clearTimeout(pendingRouteTimer);

    if (route === lastRenderedRoute) {
        renderRoute();
        return;
    }

    showPageLoader();
    pendingRouteTimer = window.setTimeout(() => {
        renderRoute();
        lastRenderedRoute = route;
        hidePageLoader();
    }, 1800);
}

function animateProgress() {
    const progress = document.querySelector(".progress-fill");
    if (!progress) return;
    progress.style.transition = "none";
    progress.style.width = "0%";
    window.setTimeout(() => {
        progress.style.transition = "width 5000ms linear";
        progress.style.width = "100%";
    }, 40);
}

function showSlide(index, immediate = false) {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".slide-dot");
    const title = document.getElementById("hero-title");
    if (!slides.length || !title) return;
    currentSlide = index;
    slides.forEach((slide, slideIndex) => slide.classList.toggle("is-active", slideIndex === index));
    dots.forEach((dot) => dot.classList.toggle("is-active", Number(dot.dataset.slide) === index));
    if (immediate) {
        title.textContent = slideContent[currentLanguage][index];
        animateProgress();
        return;
    }
    title.style.opacity = "0";
    title.style.transform = "translateY(8px)";
    window.setTimeout(() => {
        title.textContent = slideContent[currentLanguage][index];
        title.style.opacity = "1";
        title.style.transform = "translateY(0)";
    }, 170);
    animateProgress();
}

function queueNextSlide() {
    window.clearInterval(slideTimer);
    slideTimer = window.setInterval(() => {
        const slides = document.querySelectorAll(".slide");
        if (slides.length) showSlide((currentSlide + 1) % slides.length);
    }, 5000);
}

function openServiceTab(panelId) {
    document.querySelectorAll(".service-tab").forEach((tab) => {
        const isActive = tab.dataset.tab === panelId;
        tab.classList.toggle("is-active", isActive);
        tab.setAttribute("aria-selected", String(isActive));
    });
    document.querySelectorAll(".service-panel").forEach((panel) => panel.classList.toggle("is-active", panel.id === panelId));
}

function bindPageInteractions() {
    document.querySelectorAll(".faq-item button").forEach((button) => {
        button.addEventListener("click", () => button.closest(".faq-item").classList.toggle("is-open"));
    });
}

function bindHomeInteractions() {
    showSlide(0, true);
    queueNextSlide();
    document.querySelectorAll(".slide-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
            showSlide(Number(dot.dataset.slide));
            queueNextSlide();
        });
    });
    document.querySelectorAll(".service-tab").forEach((tab) => tab.addEventListener("click", () => openServiceTab(tab.dataset.tab)));
    document.querySelectorAll(".service-card[data-card-route]").forEach((card) => card.addEventListener("click", () => routeTo(card.dataset.cardRoute)));
    bindPageInteractions();
}

function openSearch() {
    closeDropdowns();
    searchModal.classList.add("is-open");
    searchModal.setAttribute("aria-hidden", "false");
    renderSearchResults("");
    window.setTimeout(() => searchInput.focus(), 30);
}

function closeSearch() {
    searchModal.classList.remove("is-open");
    searchModal.setAttribute("aria-hidden", "true");
    searchInput.value = "";
}

function renderSearchResults(query) {
    const normalized = query.trim().toLowerCase();
    const featured = ["/about-us", "/corporate-social-responsibility", "/services", "/sustainability", "/technical-data", "/certification-memberships", "/media-center", "/contact-us", "/faqs"];
    const items = Object.keys(pageData).map((path) => ({ path, ...getLocalizedPage(path) }))
        .filter((item) => normalized ? `${item.title} ${item.description}`.toLowerCase().includes(normalized) : featured.includes(item.path))
        .slice(0, 8);

    searchResults.innerHTML = items.length
        ? items.map((item) => `<a class="search-result" href="#${item.path}" data-route="${item.path}"><strong>${item.title}</strong><span>${item.description}</span></a>`).join("")
        : `<p class="search-empty">${translate("noResults")}</p>`;
}

document.querySelectorAll(".dropdown-toggle").forEach((toggle) => {
    const dropdown = toggle.closest(".dropdown");

    dropdown.addEventListener("mouseenter", () => {
        if (isDesktopNav()) openDropdown(dropdown);
    });

    dropdown.addEventListener("mouseleave", () => {
        if (isDesktopNav()) queueDropdownClose(dropdown);
    });

    toggle.addEventListener("click", (event) => {
        const mobileNavOpen = header.classList.contains("nav-open") || window.matchMedia("(max-width: 1180px)").matches;
        if (!mobileNavOpen) return;
        if (dropdown.classList.contains("parent-direct")) return;

        const isOpen = dropdown.classList.contains("is-open");
        if (isOpen) return;

        event.preventDefault();
        closeDropdowns(dropdown);
        dropdown.classList.add("is-open");
    });
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".dropdown")) closeDropdowns();
    const routeLink = event.target.closest("[data-route]");
    if (!routeLink) return;
    if (routeLink.classList.contains("dropdown-toggle") && (header.classList.contains("nav-open") || window.matchMedia("(max-width: 1180px)").matches)) return;
    closeDropdowns();
    closeSearch();
    header.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeDropdowns();
        closeSearch();
    }
});

document.querySelectorAll("[data-call-alert]").forEach((button) => {
    button.addEventListener("click", () => {
        const key = button.dataset.callAlert;
        const prefix = key === "tollFree" ? translate("tollFreeAlert") : translate("phoneAlert");
        window.alert(`${prefix}${contactDetails[key]}`);
    });
});

document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
        currentLanguage = button.dataset.lang;
        renderRoute();
    });
});

document.getElementById("open-search").addEventListener("click", openSearch);
document.querySelectorAll("[data-close-search]").forEach((element) => element.addEventListener("click", closeSearch));
searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));

menuToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("hashchange", renderRouteWithLoader);

lastRenderedRoute = getRoute();
applyContactDetails();
applyLanguage();
renderRoute();
