import type { Dictionary } from "./en";

const uz: Dictionary = {
  common: {
    nav: {
      home: "Bosh sahifa",
      work: "Ishlar",
      about: "Men haqimda",
      experience: "Tajriba",
      education: "Ta'lim",
      services: "Xizmatlar",
      skills: "Ko'nikmalar",
      blog: "Blog",
      contact: "Aloqa",
      privacy: "Maxfiylik",
    },
    letsTalk: "Bog'lanish",
    toggleMenu: "Menyuni ochish",
    skipToContent: "Asosiy qismga o'tish",
    language: "Til",
    backHome: "Bosh sahifaga",
    name: "Botirjon Shokirov",
  },

  meta: {
    siteTitle: "Botirjon Shokirov | Bronit asoschisi, full-stack muhandis",
    siteDescription:
      "Botirjon Shokirov — mehmonxona va restoranlar uchun Bronit tizimi asoschisi, O'zbekistonlik full-stack dasturiy muhandis. TypeScript, React, Next.js, Python.",
    about: {
      title: "Men haqimda | Botirjon Shokirov",
      description:
        "Botirjon Shokirov — O'zbekistonlik dasturiy muhandis va Bronit asoschisi. To'liq stekda ishlaydi: React va Next.js, Node.js va Python, PostgreSQL va MongoDB.",
    },
    projects: {
      title: "Bronit & Zukkolar | Botirjon Shokirov",
      description:
        "Bronit — mehmonxona va restoranlar uchun tizim, Zukkolar — o'zbek tilida bepul IQ test va mantiqiy savollar: Botirjon Shokirov asos solgan loyihalar.",
    },
    experience: {
      title: "Tajriba | Botirjon Shokirov",
      description:
        "Botirjon Shokirov tajribasi: Bronit asoschisi, AVADirect, Premium Soft va RadCode kompaniyalarida dasturiy muhandis, 15 dan ortiq faol mijoz bilan frilans.",
    },
    education: {
      title: "Ta'lim | Botirjon Shokirov",
      description:
        "Botirjon Shokirov: Varshavadagi University of Economics and Humanities, kompyuter fanlari bakalavri. Algoritmlar, mashinaviy o'qitish, sun'iy intellekt.",
    },
    services: {
      title: "Xizmatlar | Botirjon Shokirov",
      description:
        "Botirjon Shokirov yaratadigan landing sahifalar, React va Next.js veb-ilovalar, admin panel va Telegram integratsiyali full-stack tizimlar. Narx hajmga qarab.",
    },
    skills: {
      title: "Ko'nikmalar | Botirjon Shokirov",
      description:
        "Botirjon Shokirov ishlaydigan texnologiyalar: frontendda React, Next.js va TypeScript, backendda Node.js va Python, PostgreSQL, MongoDB, AI va DevOps.",
    },
    blog: {
      title: "Blog | Botirjon Shokirov",
      description:
        "Mehmonxona va restoranlar uchun Bronit tizimini yaratish haqida yozuvlar: mahsulot qanday ishlaydi, nega aynan shunday qurilgan va yo'lda olingan saboqlar.",
    },
    contact: {
      title: "Aloqa | Botirjon Shokirov",
      description:
        "Botirjon Shokirovga loyiha, ish taklifi yoki shunchaki salom uchun yozing. U Telegram va Instagramda eng tez javob beradi, email orqali ham bog'lanish mumkin.",
    },
  },

  home: {
    eyebrow: "Bronit asoschisi · Dasturiy muhandis",
    timeIn: "Toshkentda",
    headline: { before: "Men haqiqiy biznes\n", em: "ishlaydigan", after: "\ndasturlar yarataman." },
    intro: {
      before: "Men Botirjon Shokirov, full-stack muhandisman. {years} yildan ortiq veb-ilovalar, API va AI imkoniyatlarini yaratib kelaman. Shuningdek, O'zbekistondagi mehmonxona va restoranlar uchun tizim — ",
      link: "Bronit",
      after: " asoschisiman.",
    },
    seeWork: "Ishlarni ko'rish",
    getInTouch: "Bog'lanish",
    companyEyebrow: "Mening kompaniyam",
    openShowcase: "Loyiha haqida batafsil",
    visit: "Ochish",
    whatIDo: "Nima qilaman",
    whatIDoTitle: { before: "Butun stek, ", em: "boshidan oxirigacha." },
    disciplines: [
      {
        title: "Frontend",
        text: "React va Next.js'da tez yuklanadigan, oson o'qiladigan va mehmonxona resepshenidagi telefonda ham qulay interfeyslar.",
      },
      {
        title: "Backend",
        text: "API, ma'lumotlar modeli va mahsulotni tirik saqlaydigan zerikarli qismlar: avtorizatsiya, to'lovlar, navbatlar, deploy.",
      },
      {
        title: "AI va avtomatlashtirish",
        text: "Demoda qolib ketmaydigan, xodimlarga haqiqatan yordam beradigan chat-botlar, yuzni tanish va LLM imkoniyatlari.",
      },
    ],
    stats: {
      years: "Yillik tajriba",
      projects: "Bajarilgan loyihalar",
      clients: "Mijozlar",
      products: "Bronit ichidagi mahsulotlar",
    },
    technologies: "Texnologiyalar",
    followEyebrow: "Kuzatib boring",
    followTitle: { before: "Men ", em: "ochiq quraman." },
    channels: {
      instagram: "Dastur yaratish va muhandisning kundalik hayoti haqida qisqa videolar.",
      youtube: "Batafsil tahlillar: haqiqiy loyihalar, vositalar va hammasi qanday qurilgani.",
      channel: "Kundalik: nimani chiqaryapman, nimani o'rganyapman va nima haqida o'ylayapman.",
    },
    latestPosts: "Blogdan",
    allPosts: "Barcha maqolalar",
  },

  bronit: {
    tagline: "Butun mehmonxona uchun yagona tizim.",
    summary:
      "Bronit — O'zbekistondagi mehmonxona va restoranlar uchun dastur. Bronlar va kalendar, xonaga buyurtma qabul qiladigan QR menyu, xonalardagi televizorlar, kassa va mehmon hisoblari: Bronit resepshen, oshxona va mehmonni bitta oynada bog'laydi.",
    facts: [
      { label: "Rol", value: "Asoschi va muhandis" },
      { label: "Turi", value: "SaaS platforma" },
      { label: "Kim uchun", value: "Mehmonxona va restoranlar" },
      { label: "Bozor", value: "O'zbekiston · EN / UZ / RU" },
    ],
    products: [
      {
        name: "Boshqaruv",
        kind: "Veb-panel",
        text: "Bronlar, xizmatlar, mijozlar bilan shartnomalar va hisobotlar bitta panelda: sig'imni hisobga oladigan kalendar, to'lov va depozitlar, har bir mehmonxona uchun xodim rollari.",
      },
      {
        name: "QR menyu",
        kind: "Mehmon uchun ilova",
        text: "Mehmon xonadagi kodni skanerlab buyurtma beradi. Xodimlar uni darhol Telegram'da oladi, mehmon esa buyurtmani telefonida kuzatadi.",
      },
      {
        name: "POS",
        kind: "Sensorli terminal",
        text: "Restoran va oshxona uchun stollar, buyurtmalar va cheklar — kiosk rejimidagi Windows kassada.",
      },
      {
        name: "TV",
        kind: "Xonadagi Android TV",
        text: "Har bir xonadagi ekran: efir TV, mehmonxona haqida ma'lumot, xizmatlar, shahar bo'yicha qo'llanma, ob-havo va QR orqali Wi-Fi.",
      },
      {
        name: "AI chat-bot",
        kind: "Mehmon yordamchisi",
        text: "Mehmonlarga kecha-kunduz javob beradi va haqiqiy so'rovlarni ularni bajara oladigan xodimlarga uzatadi.",
      },
      {
        name: "Telegram bildirishnomalari",
        kind: "Xodimlar uchun",
        text: "Yangi bron yoki xonaga buyurtma soniyalar ichida kerakli jamoaga yetib boradi — ishga olish va yopish tugmalari bilan.",
      },
    ],
    results: [
      { value: "15 daq", label: "resepshenda har bir bronda tejaladi" },
      { value: "+30%", label: "TV va QR menyu orqali ko'proq buyurtma" },
      { value: "70%", label: "mehmon so'rovlari avtomatik yo'naltiriladi" },
    ],
  },

  zukkolar: {
    eyebrow: "Mening yana bir loyiham",
    tagline: "O'zbek tilida bepul IQ test, sertifikat bilan.",
    summary:
      "Zukkolar — fikrlashni rivojlantirish haqidagi bepul sayt. 20 savollik IQ test natijasi o'z yoshingizdagilar bilan solishtirib hisoblanadi va QR kodli sertifikat bilan beriladi. Keyin IQ xaritasi har bir savol turini bosqichma-bosqich mashq qildiradi, o'qituvchilar esa mantiqiy savollar to'plamini darsga chop etib oladi.",
    facts: [
      { label: "Rol", value: "Muallif va dasturchi" },
      { label: "Turi", value: "Bepul ta'lim sayti" },
      { label: "Kim uchun", value: "O'quvchilar, ota-onalar, o'qituvchilar" },
      { label: "Tillar", value: "UZ / RU" },
    ],
    features: [
      { name: "IQ test", kind: "20 savol · sertifikat", text: "Matritsalar, son va harf ketma-ketliklari, o'xshatishlar. Natija tengdoshlar bilan solishtiriladi va QR kodli sertifikat bilan beriladi." },
      { name: "IQ xaritasi", kind: "8 yo'l · 3 daraja", text: "Testdan keyin har bir savol turi alohida yo'l: qisqa dars, mashq va sinov testi, har bir javobga izoh bilan." },
      { name: "Savollar to'plami", kind: "7 to'plam · chop etish", text: "Bog'cha, boshlang'ich va o'rta maktab uchun mantiqiy savollar, javob va izohlari bilan, darsga chop etishga tayyor." },
      { name: "Reyting", kind: "Yosh guruhlari bo'yicha", text: "Har bir yosh guruhidagi eng yaxshi IQ test natijalari: 10 yoshli bola 10 yoshlilar bilan solishtiriladi." },
    ],
    numbers: [
      { value: "1 200", label: "IQ test bazasidagi savollar" },
      { value: "255", label: "izohli mantiqiy savollar" },
      { value: "Bepul", label: "pullik tarif va reklamasiz" },
    ],
    open: "Ochish",
    more: "Zukkolar haqida batafsil",
    altHome: "Zukkolar bosh sahifasi: o'zbek tilida bepul IQ test, sertifikat bilan",
    altCollections: "Zukkolar: 1–4 sinf uchun mantiqiy savollar to'plami, javoblari bilan",
  },

  projects: {
    eyebrow: "Men asos solgan loyiha",
    ideaEyebrow: "G'oya",
    idea: {
      before: "Bizdagi ko'plab mehmonxonalar hali ham qog'oz jurnallar va Excel jadvallarida ishlaydi. Bronit ularni resepshen, oshxona va mehmon uchun umumiy bo'lgan ",
      em: "yagona tizim",
      after: " bilan almashtiradi.",
    },
    insideEyebrow: "Platforma ichida",
    insideTitle: { before: "Oltita mahsulot, ", em: "bitta login." },
    ordersTitle: "Jonli buyurtmalar",
    ordersText:
      "Mehmon xonadan telefoni orqali buyurtma beradi. Xodimlar uni darhol Telegram'da ko'radi va bitta bosish bilan olib boradi: qabul qilindi, tayyor, yetkazildi. Mehmon ekrani har bir qadamni ko'rsatadi.",
    resultsEyebrow: "Mehmonxona uchun nima o'zgaradi",
    resultsSource: "Raqamlar quyidagi saytda e'lon qilingan:",
    builtWith: "Texnologiyalar",
    ctaTitle: { before: "Ishlayotganini ", em: "ko'ring." },
    ctaText: "Bronit ishlamoqda va bugun mehmonxonalar undan foydalanmoqda. Ishni baholashning eng yaxshi yo'li — uni ochib ko'rish.",
    altHome: "Bronit sayti: butun mehmonxona yagona tizimda",
    altErp: "Bronit ERP buyurtmalar paneli va telefondagi mehmon QR menyusi",
    altProducts: "Bronit mahsulotlari: ERP joriy etish, boshqaruv tizimi va maxsus yechimlar",
    altPlatform: "Bronit: mehmonxona ishi yagona platformada",
    openSite: "Ochish",
  },

  services: {
    eyebrow: "Nima taklif qilaman",
    title: { before: "Sizning ", em: "mahsulotingiz uchun." },
    intro:
      "Bitta landing sahifadan admin paneli bor to'liq tizimgacha — tez, ishonchli va qulay mahsulotlar yarataman.",
    items: [
      {
        title: "Landing sahifalar",
        description:
          "Nima sotayotganingizni aniq tushuntiradigan va tashrif buyuruvchilarni so'rovga aylantiradigan tez, SEO'ga tayyor sahifalar.",
        features: ["SEO sozlash", "Tez yuklanish", "Har qanday ekranda ishlaydi", "Maxsus animatsiyalar"],
      },
      {
        title: "Veb-ilovalar",
        description:
          "React va Next.js'dagi interaktiv ilovalar: ishlashda tez va foydalanuvchilar uchun sodda.",
        features: ["React / Next.js", "Holatni boshqarish", "Silliq o'tishlar", "API integratsiyasi"],
      },
      {
        title: "Full-stack tizimlar",
        description:
          "To'liq mahsulotlar: backend, ma'lumotlar bazasi, avtorizatsiya va jamoangiz biznesni haqiqatan boshqaradigan admin panel.",
        features: ["Ma'lumotlar bazasini loyihalash", "Xavfsiz avtorizatsiya", "Admin panellar", "Telegram integratsiyalari"],
      },
    ],
    discuss: "Loyihani muhokama qilish",
    pricingTitle: "Narx",
    pricingText:
      "Har bir loyiha har xil, shuning uchun narx hajmga qarab belgilanadi. Nima kerakligini yozing — aniq hisob-kitob yuboraman.",
    discussTelegram: "Telegram'da yozish",
  },

  about: {
    eyebrow: "Men haqimda",
    title: { before: "Muhim bo'lgan dasturlarni ", em: "yarataman." },
    paragraphs: [
      "Men O'zbekistonlik dasturiy muhandis va Bronit asoschisiman. Bronit — mehmonxona va restoranlar bronlar, xonaga buyurtmalar, xonalardagi televizorlar va kassani bir joydan boshqaradigan tizim.",
      "2023-yil yanvarida talabalarga yordam berish va frilans loyihalardan boshladim. O'shandan beri butun stek bo'ylab ishlayman: frontda React va Next.js, backendda Node.js va Python, ularning ostida PostgreSQL va MongoDB.",
      "Kompyuter fanlari bo'yicha o'qiganman, asosan mashinali o'qitish, bulutli veb-ilovalar va sun'iy intellekt yo'nalishida. Bo'sh vaqtimda shaxmat va stol tennisi o'ynayman.",
    ],
    facts: {
      location: "O'zbekiston",
      experience: "{years} yillik tajriba",
      role: "Asoschi va full-stack muhandis",
    },
    available: "Yangi loyihalarga ochiqman",
    techTitle: "Texnologiyalar",
    nowEyebrow: "Hozir",
    nowTitle: { before: "Nimani ", em: "yaratyapman." },
    moreAbout: "{name} haqida batafsil",
    principlesEyebrow: "Qanday ishlayman",
    principlesTitle: { before: "Amal qiladigan bir nechta ", em: "qoidam." },
    principles: [
      {
        title: "Beshta vosita emas, bitta tizim",
        text: "Spa'ni bron qilgan mehmon — xonaga kechki ovqat buyurtma qiladigan va ertaga chiqib ketadigan o'sha mehmon. Shuning uchun uning hisobi hammasidan xabardor bo'lishi kerak. Men beshta vositani bir-biriga yopishtirmayman, biznes kerak bo'lganda yoqadigan modullari bor bitta mahsulot yarataman.",
        post: "why-i-built-bronit",
        postTitle: "Nega Bronit'ni yaratdim",
      },
      {
        title: "Odamlar allaqachon ishlayotgan joyda ishlash",
        text: "O'zbekistondagi mehmonxona xodimlari kun bo'yi Telegramda. Shuning uchun Bronit bronlar va xonaga buyurtmalarni o'sha yerga, har birini oldinga suradigan tugmalar bilan yuboradi — xodimlardan yana bitta ilova o'rnatishni so'ramaydi.",
        post: "telegram-as-a-staff-tool",
        postTitle: "Telegram ish quroli sifatida",
      },
      {
        title: "Resepshendagi odam uchun yaratish",
        text: "Bronit'dagi ko'p narsalar mehmonxona xodimlari qanday ishlashini kuzatish natijasida paydo bo'lgan. Ekranlar faqat demoda emas, resepshendagi telefonda ham oson o'qilishi va qulay bo'lishi kerak.",
        post: "qr-menu-to-kitchen",
        postTitle: "QR-koddan oshxonagacha",
      },
      {
        title: "Qoidalarni build tekshirsin",
        text: "Bronit — bitta katta kod bazasi, uning qatlamlari error darajasidagi linter qoidalari bilan yozilgan: noto'g'ri import code review'ni kutmaydi, build'ni to'xtatadi. Mehmonxona sotib olmagan modul shunchaki yo'q, buzilgan emas.",
        post: "one-codebase-six-products",
        postTitle: "Bitta kod bazasi, oltita mahsulot",
      },
    ],
    timelineEyebrow: "Xronologiya",
    timelineTitle: { before: "Qayerlarda ", em: "bo'lganman." },
    timelineMore: "Butun tajriba",
    nextEyebrow: "Davomini o'qing",
    next: {
      projects: "Bronit va Zukkolar: nima qiladi, qanday tuzilgan va qanday ko'rinadi.",
      experience: "2022-yildan beri barcha ish joylarim va har birida nima qilganim.",
      blog: "Bronit'ni yaratish haqida yozuvlar: mahsulot, arxitektura va qarorlar.",
      contact: "Telegram, Instagram yoki email. Loyiha, ish taklifi yoki shunchaki salom yozing.",
    },
  },

  experience: {
    eyebrow: "Tajriba",
    title: { before: "Qayerda ", em: "ishlaganman." },
    current: "Hozir",
    items: [
      {
        role: "Asoschi",
        company: "Bronit",
        period: "Hozir",
        location: "O'zbekiston",
        current: true,
        highlights: [
          "Mehmonxona va restoranlar uchun Bronit dasturini yaratyapman: boshqaruv, QR menyu, POS, xonadagi TV, AI chat-bot va Telegram bildirishnomalari.",
          "Butun platforma bo'yicha mahsulot va ishlab chiqish uchun javobgarman.",
        ],
      },
      {
        role: "Dasturiy muhandis",
        company: "AVADirect Custom Computers",
        period: "2025-yil iyun — hozir",
        location: "Ofisda",
        current: true,
        highlights: [
          "Buyurtma asosidagi kompyuter konfiguratsiyasi va elektron tijorat tizimlarini yarataman.",
          "Zamonaviy veb-texnologiyalarda full-stack ishlab chiqish.",
        ],
      },
      {
        role: "Dasturiy muhandis",
        company: "Frilans",
        period: "2023-yil yanvar — hozir",
        location: "Masofaviy",
        current: true,
        highlights: [
          "50 dan ortiq talabaga JavaScript, Python, mashinali o'qitish va virtual mashinalar bo'yicha loyihalarda yordam berdim — barchasi muvaffaqiyatli topshirildi.",
          "15 dan ortiq faol mijozga ularning ehtiyojiga mos dasturlar bilan xizmat ko'rsataman.",
          "Mijozlar bilan aniq muloqot va talablarni ishlaydigan mahsulotga aylantirish.",
          "Xatolarni tuzatish, optimallashtirish va boshidan oxirigacha amalga oshirish.",
        ],
      },
      {
        role: "Dasturiy muhandis · Backend dasturchi",
        company: "Premium Soft",
        period: "2025-yil mart — may",
        location: "Masofaviy",
        current: false,
        highlights: [
          "Backend servislar va REST API'larni ishlab chiqdim va qo'llab-quvvatladim.",
          "Turli jamoalar bilan birga ishonchli backend yechimlarini yetkazib berdim.",
        ],
      },
      {
        role: "Dasturiy muhandis",
        company: "RadCode",
        period: "2022-yil sentyabr — 2023-yil dekabr",
        location: "Varshava, Polsha",
        current: false,
        highlights: [
          "Qo'llab-quvvatlash oson bo'lgan toza, qayta ishlatiladigan kod yozdim.",
          "Eski stillarni MUI 5 ga ko'chirdim — ilova tezligi va ko'rinishi 55% ga yaxshilandi.",
          "Prisma ORM bilan ko'p ishladim va kod bazasining bir qismini TypeORM'dan Prisma'ga ko'chirdim.",
          "Katta hamkasblar rahbarligida kod unumdorligini 30% ga oshirdim.",
        ],
      },
    ],
  },

  education: {
    eyebrow: "Ta'lim",
    title: { before: "Qayerda ", em: "o'qiganman." },
    university: "Iqtisodiyot va gumanitar fanlar universiteti",
    degree: "Kompyuter fanlari bakalavri",
    period: "2022-yil mart — 2026-yil fevral",
    location: "Varshava, Polsha",
    intro:
      "2022-yildan 2026-yilgacha Varshavada kompyuter fanlarini o'qidim. Birinchi kursdan dasturiy muhandis bo'lib ham ishladim: avval o'sha shahardagi RadCode'da, parallel ravishda frilansda, keyin Premium Soft va AVADirect'da. Quyida fanlar haqiqiy ishda qayerda kerak bo'lgani.",
    coursesTitle: "Asosiy fanlar",
    courses: [
      "Algoritmlar va ma'lumotlar tuzilmalari",
      "Hisoblash tizimlari arxitekturasi",
      "REST API ishlab chiqish",
      "Ma'lumotlar bazalari",
      "Mashinali o'qitish",
      "Chuqur o'qitish",
      "Bulutli veb-ilovalar",
      "Operatsion tizimlar",
      "Tarmoq texnologiyalari",
      "Obyektga yo'naltirilgan dasturlash",
      "Dasturiy injiniring",
      "Sun'iy intellekt",
    ],
    appliedEyebrow: "Amalda",
    appliedTitle: { before: "Fanlar qayerda ", em: "asqotdi." },
    applied: [
      {
        course: "REST API ishlab chiqish",
        text: "Premium Soft'da turli jamoalar bilan birga ishlab chiqqan va qo'llab-quvvatlagan backend servislar va REST API'lar.",
      },
      {
        course: "Ma'lumotlar bazalari",
        text: "Bronit'da MongoDB'dan ko'chgandan keyin Drizzle bilan PostgreSQL; Zukkolar'da Prisma bilan PostgreSQL; RadCode'da TypeORM'dan Prisma'ga ko'chirish.",
      },
      {
        course: "Mashinali o'qitish · AI",
        text: "Talabalar bilan mashinali o'qitish loyihalari va Bronit'da mehmonxona mehmonlariga kechayu kunduz javob beradigan AI chat-bot.",
      },
      {
        course: "Dasturiy injiniring",
        text: "Bronit — oltita mahsulot uchun bitta kod bazasi. Uning qatlamlarini build tekshiradi, shuning uchun modullar bir-biriga bog'lanib qolmaydi.",
      },
      {
        course: "Bulutli veb-ilovalar",
        text: "Bronit SaaS platforma sifatida ishlaydi: ko'p mehmonxona uchun bitta veb-ilova, unda har bir xodim faqat o'z mehmonxonasini ko'radi.",
      },
      {
        course: "Operatsion tizimlar",
        text: "Talabalar bilan virtual mashina loyihalari va Windows kassada kiosk rejimida ishlaydigan Bronit POS.",
      },
    ],
    teachingEyebrow: "O'rgatib o'rganish",
    teachingText:
      "2023-yil yanvaridan beri 50 dan ortiq talabaga JavaScript, Python, mashinali o'qitish va virtual mashinalar bo'yicha loyihalarda yordam berdim, barchasi topshirildi.",
    publicEyebrow: "GitHub'da",
    repos: [
      {
        name: "software-engineer",
        text: "Intervyuga tayyorlanayotgan dasturchilar uchun o'zbek tilidagi ochiq bilimlar bazasi: frontend, backend, ma'lumotlar bazalari, tarmoqlar, DevOps, system design va algoritmlar — nazariya, savol-javob, masalalar va loyihalar.",
      },
      {
        name: "neetcode-submissions",
        text: "NeetCode.io'dagi masalalarga yechimlarim: algoritmlar va ma'lumotlar tuzilmalari bo'yicha mashq.",
      },
    ],
    nextEyebrow: "Davomini o'qing",
    next: {
      experience: "Bu bilimlar ishga tushgan joylar, RadCode'dan Bronit'gacha.",
      skills: "Yo'nalishlar bo'yicha vositalar va har biri qayerda ishlatilgani.",
      projects: "Men yaratayotgan ikki mahsulot: Bronit va Zukkolar.",
    },
  },

  skills: {
    eyebrow: "Ko'nikmalar",
    title: { before: "Men ishlaydigan ", em: "vositalar." },
    intro:
      "Ularning ko'pini o'zim yaratayotgan ikki mahsulot — Bronit va Zukkolar'da ishlataman. Qolganlari mijozlar loyihalari, oldingi ish joylari va universitetdan kelgan. Har bir guruh ostida u qayerda ishlatilgani va batafsil sahifalarga havolalar bor.",
    categories: {
      frontend: "Frontend",
      backend: "Backend",
      database: "Ma'lumotlar bazalari",
      ai: "AI va ML",
      devops: "DevOps va vositalar",
      other: "Boshqalar",
    },
    usedTitle: "Qayerda ishlatganman",
    used: {
      frontend:
        "Bronit'ning asosiy ilovasi ham, Zukkolar ham Next.js, React va TypeScript'da yozilgan, bu sayt ham shunday. RadCode'da eski stillarni MUI 5 ga ko'chirdim, natijada ilova tezligi va ko'rinishi 55% ga yaxshilandi.",
      backend:
        "Premium Soft'da backend servislar va REST API'larni ishlab chiqdim va qo'llab-quvvatladim. Bronit'da server qismi Next.js ilovasi ichida alohida servislar sifatida yashaydi: bronlar, kalendar, shartnomalar, menyu, TV, Telegram va fiskal cheklar. Talabalar bilan frilans — JavaScript va Python loyihalari.",
      database:
        "Bronit ma'lumotlarni Drizzle orqali PostgreSQL'da saqlaydi; u yerga MongoDB va Mongoose'dan ko'chgan. Zukkolar Prisma bilan PostgreSQL'da ishlaydi. RadCode'da Prisma bilan ko'p ishladim va kod bazasining bir qismini TypeORM'dan Prisma'ga ko'chirdim.",
      ai: "Bronit'da mehmonlarga kechayu kunduz javob beradigan va haqiqiy so'rovlarni bajara oladigan xodimlarga uzatadigan AI chat-bot bor. Mashinali o'qitish loyihalari talabalar bilan ishimning bir qismi edi, mashinali o'qitish, chuqur o'qitish va AI esa o'qishimning bir qismi.",
      devops:
        "Bronit ham, Zukkolar ham Docker'da ishlaydi, kod esa GitHub'dagi Git'da saqlanadi. Bronit'da kod bazasi qatlamlari error darajasidagi ESLint qoidalari bilan yozilgan, shuning uchun modul chegarasini buzadigan importni build'ning o'zi to'xtatadi.",
      other:
        "Bronit xodimlariga bildirishnomalar ortida Telegram Bot API turadi: yangi bron yoki buyurtma kerakli jamoaga \"olish\" va \"tayyor\" tugmalari bilan keladi. Zukkolar ham undan foydalanadi. Bronit'ning xonadagi televizorlar uchun launcher'i — televizorlarga o'rnatilgan Flutter ilova.",
    },
    githubTitle: "GitHub'da",
    githubText:
      "Ochiq repozitoriylarimda Dart, Kotlin, Java, Rust va C++ dagi ishlar, dasturchilar uchun o'zbek tilidagi ochiq bilimlar bazasi va NeetCode masalalariga yechimlarim ham bor.",
    nextEyebrow: "Davomini o'qing",
    next: {
      projects: "Bu vositalar ishda: Bronit va Zukkolar.",
      experience: "Har bir guruh ortidagi ish joylari va u yerda nima qilganim.",
      education: "Kompyuter fanlari diplomi va fanlar ishda qayerda asqotgani.",
    },
  },

  contact: {
    eyebrow: "Aloqa",
    title: { before: "Keling, birga\n", em: "haqiqiy", after: " narsa quramiz." },
    intro: "Telegram va Instagram'da eng tez javob beraman. Loyiha, ish taklifi yoki shunchaki salom yozing.",
    topicsEyebrow: "Nima haqida yozish mumkin",
    topics: [
      {
        title: "Loyiha",
        text: "Landing sahifa, veb-ilova yoki jamoangiz biznesni boshqaradigan backend va admin paneli bor to'liq tizim. U nima qilishi va kim foydalanishini yozing. Bronit va Zukkolar qanday tizimlar yaratishimni ko'rsatadi.",
      },
      {
        title: "Ish taklifi",
        text: "Agar muhandis qidirayotgan bo'lsangiz, tajriba sahifasida qayerda ishlaganim va nima qilganim yozilgan — backend API'lardan butun mehmonxona platformasigacha. Butun stek bo'ylab ishlayman: frontda React va Next.js, backendda Node.js va Python, ularning ostida PostgreSQL va MongoDB.",
      },
      {
        title: "Shunchaki salom",
        text: "Bronit, Zukkolar, blogdagi maqola yoki videolarimdan biri haqidagi savollar ham marhamat.",
      },
    ],
    briefEyebrow: "Yaxshi birinchi xabar",
    briefTitle: { before: "Aniq javob berishimga ", em: "nima yordam beradi." },
    briefIntro: "To'liq texnik topshiriq shart emas. Boshlash uchun shu nuqtalar haqida bir necha qator yetarli:",
    brief: [
      "Nima qurmoqchisiz va undan kim foydalanadi.",
      "Hozir nima bor: dizayn, sayt, kod yoki qog'ozda yoki Excel'da yuritilayotgan jarayon.",
      "Qachon tayyor bo'lishini xohlaysiz va bu muddat qat'iymi.",
      "Taxminiy byudjet, agar o'ylab qo'ygan bo'lsangiz.",
    ],
    servicesEyebrow: "Nima yarataman",
    whereEyebrow: "Qayerdaman",
    whereText:
      "Toshkentda, O'zbekistonda yashayman (UTC+5). O'zbek, rus yoki ingliz tilida yozishingiz mumkin — bu sayt shu uch tilda yozilgan.",
    labels: {
      telegram: "Telegram",
      instagram: "Instagram",
      email: "Email",
      channel: "Telegram kanal",
      youtube: "YouTube",
      linkedin: "LinkedIn",
      github: "GitHub",
    },
  },

  footer: {
    title: { before: "Yaratiladigan\n", em: "mahsulotingiz", after: " bormi?" },
    cta: "Suhbatni boshlash",
    pages: "Sahifalar",
    elsewhere: "Ijtimoiy tarmoqlar",
  },

  blog: {
    eyebrow: "Blog",
    title: { before: "Bronitni ", em: "yaratish", after: " haqida yozuvlar." },
    intro: "Mahsulot qanday ishlaydi, nega aynan shunday qurilgan va yo'lda nimalarni o'rganyapman.",
    readPost: "O'qish",
    minRead: "daqiqa o'qish",
    backToBlog: "Barcha maqolalar",
    morePosts: "Boshqa maqolalar",
    empty: "Hozircha maqolalar yo'q.",
    simplified: "Soddalashtirilgan",
  },
};

export default uz;
