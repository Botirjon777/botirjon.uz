/** A line with one word set in italic orange: before + <em>em</em> + after. */
export type Em = { before: string; em: string; after?: string };

const en = {
  common: {
    nav: {
      home: "Home",
      work: "Work",
      about: "About",
      experience: "Experience",
      education: "Education",
      services: "Services",
      skills: "Skills",
      blog: "Blog",
      contact: "Contact",
      privacy: "Privacy",
    },
    letsTalk: "Let's talk",
    toggleMenu: "Toggle menu",
    skipToContent: "Skip to content",
    language: "Language",
    backHome: "Back to home",
    name: "Botirjon Shokirov",
  },

  meta: {
    siteTitle: "Botirjon Shokirov | Founder of Bronit, full-stack engineer",
    siteDescription:
      "Botirjon Shokirov is the founder of Bronit and a full-stack software engineer based in Uzbekistan, working with TypeScript, React, Next.js and Python.",
    about: {
      title: "About | Botirjon Shokirov",
      description:
        "Botirjon Shokirov is a software engineer from Uzbekistan and the founder of Bronit, working across the full stack with React, Next.js, Node.js and Python.",
    },
    projects: {
      title: "Bronit & Zukkolar | Botirjon Shokirov",
      description:
        "Bronit, software for hotels and restaurants in Uzbekistan, and Zukkolar, a free IQ test and logic questions in Uzbek: projects Botirjon Shokirov built.",
    },
    experience: {
      title: "Experience | Botirjon Shokirov",
      description:
        "Botirjon Shokirov's experience: founder of Bronit, software engineer at AVADirect, Premium Soft and RadCode, and freelance work for 15+ active clients.",
    },
    education: {
      title: "Education | Botirjon Shokirov",
      description:
        "Botirjon Shokirov's B.Sc. in Computer Science at the University of Economics and Humanities in Warsaw: algorithms, machine learning, AI and cloud web apps.",
    },
    services: {
      title: "Services | Botirjon Shokirov",
      description:
        "Landing pages, React and Next.js web apps and full-stack systems with admin panels and Telegram integrations, built by Botirjon Shokirov. Priced by scope.",
    },
    skills: {
      title: "Skills | Botirjon Shokirov",
      description:
        "The tools Botirjon Shokirov works with: React, Next.js and TypeScript on the front end, Node.js and Python on the back end, PostgreSQL, MongoDB, AI and DevOps.",
    },
    blog: {
      title: "Blog | Botirjon Shokirov",
      description:
        "Notes from building Bronit, hotel and restaurant software in Uzbekistan: how the product works, why it is built the way it is, and lessons along the way.",
    },
    contact: {
      title: "Contact | Botirjon Shokirov",
      description:
        "Contact Botirjon Shokirov about a project, a role or just to say hi. He answers fastest on Telegram and Instagram; email, LinkedIn and GitHub work too.",
    },
  },

  home: {
    eyebrow: "Founder of Bronit · Software engineer",
    timeIn: "in Tashkent",
    // The headline is split so one word can be set in italic orange.
    headline: { before: "I build software\nthat ", em: "runs", after: " real\nbusinesses." },
    intro: {
      before: "I'm Botirjon Shokirov, a full-stack engineer. For {years}+ years I've shipped web apps, APIs and AI features, and I'm the founder of ",
      link: "Bronit",
      after: ", a system for hotels and restaurants in Uzbekistan.",
    },
    seeWork: "See the work",
    getInTouch: "Get in touch",
    companyEyebrow: "My company",
    openShowcase: "Open the showcase",
    visit: "Visit",
    whatIDo: "What I do",
    whatIDoTitle: { before: "The whole stack, ", em: "end to end." } as Em,
    disciplines: [
      {
        title: "Frontend",
        text: "Interfaces in React and Next.js that load fast, read clearly and hold up on a phone at a hotel reception desk.",
      },
      {
        title: "Backend",
        text: "APIs, data models and the boring parts that keep a product alive: auth, payments, queues, deploys.",
      },
      {
        title: "AI & automation",
        text: "Chat bots, face recognition and LLM features that do a real job for staff instead of sitting in a demo.",
      },
    ],
    stats: {
      years: "Years shipping",
      projects: "Projects delivered",
      clients: "Clients served",
      products: "Products inside Bronit",
    },
    technologies: "Technologies",
    followEyebrow: "Follow along",
    followTitle: { before: "I build ", em: "in public." } as Em,
    channels: {
      instagram: "Short videos about building software and the engineer's day to day.",
      youtube: "Longer walkthroughs: real projects, tools and how things are built.",
      channel: "A running log of what I'm shipping, learning and thinking about.",
    },
    latestPosts: "From the blog",
    allPosts: "All posts",
  },

  bronit: {
    tagline: "One system for the whole hotel.",
    summary:
      "Bronit is software for hotels and restaurants in Uzbekistan. Bookings and the calendar, a QR menu that takes room-service orders, the TVs in the rooms, the till and room bills: it connects reception, the kitchen and the guest in one window.",
    facts: [
      { label: "Role", value: "Founder & engineer" },
      { label: "Type", value: "SaaS platform" },
      { label: "For", value: "Hotels & restaurants" },
      { label: "Market", value: "Uzbekistan · EN / UZ / RU" },
    ],
    products: [
      {
        name: "Management",
        kind: "Web dashboard",
        text: "Bookings, services, client contracts and reports on one dashboard, with a capacity-aware calendar, payments and deposits, and staff roles per hotel.",
      },
      {
        name: "QR Menu",
        kind: "Guest web app",
        text: "Guests scan a code in the room and order. Staff get it in Telegram straight away, and the guest follows the order on their phone.",
      },
      {
        name: "POS",
        kind: "Touchscreen terminal",
        text: "Tables, orders and receipts for the restaurant and the kitchen, running on a Windows till in kiosk mode.",
      },
      {
        name: "TV",
        kind: "In-room Android TV",
        text: "The screen in every room: live TV, hotel information, room services, a city guide, weather and Wi-Fi by QR code.",
      },
      {
        name: "AI chat bot",
        kind: "Guest assistant",
        text: "Answers guests around the clock and passes real requests to the staff who can act on them.",
      },
      {
        name: "Telegram alerts",
        kind: "Staff notifications",
        text: "A new booking or a room-service order reaches the right team in seconds, with buttons to take it and mark it done.",
      },
    ],
    results: [
      { value: "15 min", label: "saved per booking at the front desk" },
      { value: "+30%", label: "more guest ordering through TV and QR menu" },
      { value: "70%", label: "of guest requests routed automatically" },
    ],
  },

  zukkolar: {
    eyebrow: "Also built by me",
    tagline: "A free IQ test in Uzbek, with a certificate.",
    summary:
      "Zukkolar is a free site about thinking skills for Uzbek speakers. You take a 20-question IQ test that is scored against your own age group and get a certificate with a QR code. Then an IQ map trains each type of question step by step, and teachers print its logic question collections for class.",
    facts: [
      { label: "Role", value: "Creator & engineer" },
      { label: "Type", value: "Free education site" },
      { label: "For", value: "Students, parents, teachers" },
      { label: "Languages", value: "UZ / RU" },
    ],
    features: [
      { name: "IQ test", kind: "20 questions · certificate", text: "Matrices, number and letter sequences, analogies. The score is compared with people of the same age, and the result comes with a QR-coded certificate." },
      { name: "IQ map", kind: "8 paths · 3 levels", text: "After the test, each type of question becomes a path: a short lesson, practice and a pass test, with an explanation for every answer." },
      { name: "Question collections", kind: "7 collections · printable", text: "Logic questions for kindergarten, primary and secondary school, with answers and explanations, ready to print for a lesson." },
      { name: "Rating", kind: "By age group", text: "The best IQ test results for each age group, so a 10-year-old is compared with other 10-year-olds." },
    ],
    numbers: [
      { value: "1,200", label: "questions in the IQ test bank" },
      { value: "255", label: "logic questions with explanations" },
      { value: "Free", label: "no paid plans, no ads" },
    ],
    open: "Open",
    more: "More about Zukkolar",
    altHome: "Zukkolar home page: a free IQ test in Uzbek with a certificate",
    altCollections: "Zukkolar logic question collection for grades 1–4, with answers",
  },

  projects: {
    eyebrow: "Founded by me",
    ideaEyebrow: "The idea",
    idea: {
      before: "Many hotels here still run on paper journals and Excel sheets. Bronit replaces them with ",
      em: "one system",
      after: " that reception, the kitchen and the guest all share.",
    },
    insideEyebrow: "Inside the platform",
    insideTitle: { before: "Six products, ", em: "one login." } as Em,
    ordersTitle: "Orders, live",
    ordersText:
      "A guest orders from the room on their phone. Staff get it in Telegram at once and move it along with one tap: accepted, ready, delivered. The guest's screen follows every step.",
    resultsEyebrow: "What it changes for a hotel",
    resultsSource: "Figures as published on",
    builtWith: "Built with",
    ctaTitle: { before: "See it ", em: "running." } as Em,
    ctaText: "Bronit is live and in use by hotels today. The best way to judge the work is to open it.",
    altHome: "The Bronit website: Your whole hotel in one system",
    altErp: "Bronit ERP order board next to the guest QR menu on a phone",
    altProducts: "Bronit products: ERP implementation, Management system and Custom solutions",
    altPlatform: "Bronit: hotel operations around one platform",
    openSite: "Open",
  },

  services: {
    eyebrow: "What I offer",
    title: { before: "Services for ", em: "your product." } as Em,
    intro:
      "From a single landing page to a full system with an admin panel, I build products that are fast, reliable and easy to use.",
    items: [
      {
        title: "Landing pages",
        description:
          "Fast, SEO-ready landing pages that explain what you sell and turn visitors into enquiries.",
        features: ["SEO setup", "Fast load times", "Works on every screen", "Custom animation"],
      },
      {
        title: "Web apps",
        description:
          "Interactive web applications in React and Next.js that feel quick and stay simple for the people using them.",
        features: ["React / Next.js", "State management", "Smooth transitions", "API integration"],
      },
      {
        title: "Full-stack systems",
        description:
          "End-to-end products: backend, database, auth and an admin panel your team can actually run the business from.",
        features: ["Database design", "Secure auth", "Admin panels", "Telegram integrations"],
      },
    ],
    discuss: "Discuss a project",
    pricingTitle: "Pricing",
    pricingText:
      "Every project is different, so I price by scope. Tell me what you need and I'll come back with a clear estimate.",
    discussTelegram: "Write on Telegram",
  },

  about: {
    eyebrow: "About",
    title: { before: "Building software that ", em: "matters." } as Em,
    paragraphs: [
      "I'm a software engineer from Uzbekistan and the founder of Bronit, a system that hotels and restaurants use to run bookings, room service, in-room TVs and the till from one place.",
      "I started in January 2023, helping university students and taking freelance work, and have since worked across the full stack: React and Next.js on the front, Node.js and Python on the back, PostgreSQL and MongoDB underneath.",
      "I studied computer science, with a focus on machine learning, cloud web applications and artificial intelligence. Outside of work I play chess and ping pong.",
    ],
    facts: {
      location: "Uzbekistan",
      experience: "{years} years of experience",
      role: "Founder & full-stack engineer",
    },
    available: "Open to new projects",
    techTitle: "Tech I use",
    nowEyebrow: "Now",
    nowTitle: { before: "What I'm ", em: "building." } as Em,
    moreAbout: "More about {name}",
    principlesEyebrow: "How I work",
    principlesTitle: { before: "A few things I ", em: "hold to." } as Em,
    principles: [
      {
        title: "One system, not five tools",
        text: "A hotel guest who books the spa is the same guest who orders dinner to the room and checks out tomorrow, so the bill should know all of it. I build one product with modules a business switches on when it needs them, not five tools glued together.",
        post: "why-i-built-bronit",
        postTitle: "Why I built Bronit",
      },
      {
        title: "Meet people where they already work",
        text: "Hotel staff in Uzbekistan have Telegram open all day. So Bronit sends bookings and room-service orders there, with buttons to move each one along, instead of asking staff to install one more app.",
        post: "telegram-as-a-staff-tool",
        postTitle: "Telegram as a staff tool",
      },
      {
        title: "Build for the person at the desk",
        text: "A lot of what Bronit does was shaped by watching hotel staff work. Screens have to read clearly and hold up on a phone at a reception desk, not only in a demo.",
        post: "qr-menu-to-kitchen",
        postTitle: "From a QR code to the kitchen",
      },
      {
        title: "Let the build enforce the rules",
        text: "Bronit is one large codebase, and its layers are lint rules set to error, so a wrong import fails the build instead of waiting for a review. A module a hotel has not bought is absent, not broken.",
        post: "one-codebase-six-products",
        postTitle: "One codebase, six products",
      },
    ],
    timelineEyebrow: "Timeline",
    timelineTitle: { before: "Where I've ", em: "been." } as Em,
    timelineMore: "Full experience",
    nextEyebrow: "Keep reading",
    next: {
      projects: "Bronit and Zukkolar: what they do, how they are built, and screenshots of both.",
      experience: "Every role since 2022, with what I built in each one.",
      blog: "Notes on building Bronit: the product, the architecture and the decisions behind it.",
      contact: "Telegram, Instagram or email. Write about a project, a role, or just to say hi.",
    },
  },

  experience: {
    eyebrow: "Experience",
    title: { before: "Where I've ", em: "worked." } as Em,
    current: "Current",
    items: [
      {
        role: "Founder",
        company: "Bronit",
        period: "Now",
        location: "Uzbekistan",
        current: true,
        highlights: [
          "Building Bronit, software for hotels and restaurants: management, QR menu, POS, in-room TV, AI chat bot and Telegram alerts.",
          "Responsible for product and engineering across the platform.",
        ],
      },
      {
        role: "Software Engineer",
        company: "AVADirect Custom Computers",
        period: "June 2025 – Present",
        location: "On site",
        current: true,
        highlights: [
          "Building custom computer configuration and e-commerce systems.",
          "Full-stack development with modern web technologies.",
        ],
      },
      {
        role: "Software Engineer",
        company: "Freelance",
        period: "Jan 2023 – Present",
        location: "Remote",
        current: true,
        highlights: [
          "Worked with 50+ university students on JavaScript, Python, machine learning and virtual machine projects, all delivered successfully.",
          "Look after 15+ active clients with software built for their needs.",
          "Clear communication with clients and turning requirements into working software.",
          "Debugging, optimisation and end-to-end implementation.",
        ],
      },
      {
        role: "Software Engineer · Backend Developer",
        company: "Premium Soft",
        period: "March 2025 – May 2025",
        location: "Remote",
        current: false,
        highlights: [
          "Developed and maintained backend services and REST APIs.",
          "Worked with cross-functional teams to deliver reliable backend solutions.",
        ],
      },
      {
        role: "Software Engineer",
        company: "RadCode",
        period: "Sep 2022 – Dec 2023",
        location: "Warsaw, Poland",
        current: false,
        highlights: [
          "Wrote clean, reusable code that was easier to maintain.",
          "Migrated legacy styles to MUI 5, improving app speed and appearance by 55%.",
          "Worked extensively with Prisma ORM and migrated parts of the codebase from TypeORM to Prisma.",
          "Optimised code performance under senior guidance, achieving a 30% improvement.",
        ],
      },
    ],
  },

  education: {
    eyebrow: "Education",
    title: { before: "Where I ", em: "studied." } as Em,
    university: "University of Economics and Humanities",
    degree: "B.Sc. Computer Science",
    period: "Mar 2022 – Feb 2026",
    location: "Warsaw, Poland",
    intro:
      "I studied computer science in Warsaw from 2022 to 2026. From the first year I was also working as a software engineer, first at RadCode in the same city, alongside freelance work, and later at Premium Soft and AVADirect. Below is where the courses turned up in real work.",
    coursesTitle: "Relevant courses",
    courses: [
      "Algorithms & Data Structures",
      "Computer Systems Architecture",
      "REST API Development",
      "Databases",
      "Machine Learning",
      "Deep Learning",
      "Cloud-Oriented Web Apps",
      "Operating Systems",
      "Network Technologies",
      "Object-Oriented Programming",
      "Software Engineering",
      "Artificial Intelligence",
    ],
    appliedEyebrow: "In practice",
    appliedTitle: { before: "Where the courses ", em: "showed up." } as Em,
    applied: [
      {
        course: "REST API Development",
        text: "Backend services and REST APIs at Premium Soft, built and maintained together with a cross-functional team.",
      },
      {
        course: "Databases",
        text: "PostgreSQL with Drizzle in Bronit, after a move from MongoDB; PostgreSQL with Prisma in Zukkolar; a TypeORM-to-Prisma migration at RadCode.",
      },
      {
        course: "Machine Learning · AI",
        text: "Machine learning projects with university students, and the AI chat bot that answers Bronit's hotel guests around the clock.",
      },
      {
        course: "Software Engineering",
        text: "Bronit is one codebase behind six products. Its layers are checked by the build, so each module stays independent of the others.",
      },
      {
        course: "Cloud-Oriented Web Apps",
        text: "Bronit runs as a SaaS platform: one web app for many hotels, where staff log in and see only their own hotel.",
      },
      {
        course: "Operating Systems",
        text: "Virtual machine projects with university students, and Bronit's POS, which runs on a Windows till in kiosk mode.",
      },
    ],
    teachingEyebrow: "Learning by teaching",
    teachingText:
      "Since January 2023 I have worked with more than 50 university students on JavaScript, Python, machine learning and virtual machine projects, and every one of them was delivered.",
    publicEyebrow: "On GitHub",
    repos: [
      {
        name: "software-engineer",
        text: "An open knowledge base in Uzbek for developers getting ready for interviews: frontend, backend, databases, networking, DevOps, system design and algorithms, with theory, questions, problems and projects.",
      },
      {
        name: "neetcode-submissions",
        text: "My NeetCode.io problem submissions: practice in algorithms and data structures.",
      },
    ],
    nextEyebrow: "Keep reading",
    next: {
      experience: "The roles where this was put to work, from RadCode to Bronit.",
      skills: "The tools I use, grouped by area, with where each was used.",
      projects: "Bronit and Zukkolar, the two products I build.",
    },
  },

  skills: {
    eyebrow: "Skills",
    title: { before: "Tools I ", em: "work with." } as Em,
    intro:
      "Most of these I use on Bronit and Zukkolar, the two products I build. The rest came from client work, earlier jobs and university. Under each group is where it was used, with links to the details.",
    categories: {
      frontend: "Frontend",
      backend: "Backend",
      database: "Databases",
      ai: "AI & ML",
      devops: "DevOps & tools",
      other: "Other",
    },
    usedTitle: "Where I've used it",
    used: {
      frontend:
        "Bronit's main app and Zukkolar are both written in Next.js, React and TypeScript, and so is this site. At RadCode I moved legacy styles to MUI 5, which improved the app's speed and appearance by 55%.",
      backend:
        "At Premium Soft I built and maintained backend services and REST APIs. In Bronit the server side lives inside the Next.js app as separate services: bookings, the calendar, contracts, the menu, TV, Telegram and fiscal receipts. Freelance work with students covered JavaScript and Python projects.",
      database:
        "Bronit keeps its data in PostgreSQL through Drizzle; it moved there from MongoDB with Mongoose. Zukkolar runs on PostgreSQL with Prisma. At RadCode I worked extensively with Prisma and moved parts of the codebase from TypeORM to Prisma.",
      ai: "Bronit has an AI chat bot that answers guests around the clock and passes real requests to the staff who can act on them. Machine learning projects were part of my work with university students, and machine learning, deep learning and AI were part of my degree.",
      devops:
        "Bronit and Zukkolar both run in Docker, and the code lives in Git on GitHub. In Bronit the layers of the codebase are ESLint rules set to error, so the build itself stops an import that crosses a boundary.",
      other:
        "The Telegram Bot API is behind Bronit's staff alerts: a new booking or order reaches the right team with buttons to take it and mark it done. Zukkolar uses it too. Bronit's in-room TV launcher is a Flutter app installed on the room TVs.",
    },
    githubTitle: "On GitHub",
    githubText:
      "My public repositories also include work in Dart, Kotlin, Java, Rust and C++, an open knowledge base for developers in Uzbek, and my NeetCode problem submissions.",
    nextEyebrow: "Keep reading",
    next: {
      projects: "See these tools at work in Bronit and Zukkolar.",
      experience: "The roles behind each group, and what I built there.",
      education: "The computer science degree, and where its courses turned up at work.",
    },
  },

  contact: {
    eyebrow: "Contact",
    title: { before: "Let's build\nsomething ", em: "real." } as Em,
    intro: "I answer fastest on Telegram and Instagram. Write about a project, a role, or just to say hi.",
    topicsEyebrow: "What to write about",
    topics: [
      {
        title: "A project",
        text: "A landing page, a web app, or a full system with a backend and an admin panel your team runs the business from. Tell me what it should do and who will use it. Bronit and Zukkolar show the kind of systems I build.",
      },
      {
        title: "A role",
        text: "If you are hiring an engineer, the experience page lists where I have worked and what I built there, from backend APIs to a whole hotel platform. I work across the stack: React and Next.js on the front, Node.js and Python on the back, PostgreSQL and MongoDB underneath.",
      },
      {
        title: "Just to say hi",
        text: "Questions about Bronit, Zukkolar, a blog post or one of my videos are welcome too.",
      },
    ],
    briefEyebrow: "A good first message",
    briefTitle: { before: "What helps me ", em: "answer well." } as Em,
    briefIntro: "You don't need a full specification. A few lines on these points are enough to start:",
    brief: [
      "What you want to build, and who will use it.",
      "What exists already: a design, a site, some code, or a process that runs on paper or in Excel.",
      "When you would like it ready, and whether that date is fixed.",
      "A budget range, if you have one in mind.",
    ],
    servicesEyebrow: "What I build",
    whereEyebrow: "Where I am",
    whereText:
      "I'm based in Tashkent, Uzbekistan (UTC+5). You can write in English, Russian or Uzbek, the three languages this site is written in.",
    labels: {
      telegram: "Telegram",
      instagram: "Instagram",
      email: "Email",
      channel: "Telegram channel",
      youtube: "YouTube",
      linkedin: "LinkedIn",
      github: "GitHub",
    },
  },

  footer: {
    title: { before: "Have a product\nto ", em: "build?" } as Em,
    cta: "Start a conversation",
    pages: "Pages",
    elsewhere: "Elsewhere",
  },

  blog: {
    eyebrow: "Blog",
    title: { before: "Notes from ", em: "building Bronit." } as Em,
    intro: "How the product works, why it is built the way it is, and what I learn along the way.",
    readPost: "Read",
    minRead: "min read",
    backToBlog: "All posts",
    morePosts: "More posts",
    empty: "No posts yet.",
    simplified: "Simplified",
  },
};

export default en;
export type Dictionary = typeof en;
