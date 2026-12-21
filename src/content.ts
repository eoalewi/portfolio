// All site text lives here. Edit this file to update the portfolio.

export const profile = {
  firstName: "Oluwatosin",
  lastName: "Alewi",
  role: "Backend Engineer",
  tagline:
    "Backend engineer building reliable APIs and distributed systems for fintech, HR, healthtech and retail.",
  current: "Automaark",
  email: "alewitosino208@gmail.com",
  photo: "/profile.png",
  resume: "/resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/eoalewi" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/alewioe" },
    { label: "X", href: "https://x.com/__alewi" },
  ],
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  tags: string[];
  repo?: string;
  live?: string;
  image: string;
  overview: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "payment-instruction-parser",
    image: "/projects/payment-instruction-parser.svg",
    title: "Payment Instruction Parser",
    category: "Fintech API",
    summary: "Parses, validates and executes plain-language debit and credit instructions.",
    tags: ["Node.js", "Express"],
    repo: "https://github.com/eoalewi/payment-instruction-parser",
    overview:
      "An API that turns a structured sentence into a money movement between accounts, with a clear status code for every outcome.",
    highlights: [
      "Parses instructions with string handling only, without regular expressions.",
      "Validates amounts, account existence, currency match (NGN, USD, GBP, GHS) and available funds.",
      "Runs a transaction immediately or marks it pending for a future date.",
    ],
  },
  {
    slug: "fintech-ledger",
    image: "/projects/fintech-ledger.svg",
    title: "Fintech Ledger",
    category: "Fintech",
    summary: "Wallet service with idempotent transfers and daily interest accrual.",
    tags: ["TypeScript", "Express", "PostgreSQL", "Sequelize"],
    repo: "https://github.com/eoalewi/fintech-ledger",
    overview:
      "A ledger backend focused on the parts that go wrong with money: retries, concurrent requests and rounding.",
    highlights: [
      "Idempotency keys so a retried request returns the original transaction.",
      "Row-level locks inside database transactions to guard balances under concurrency.",
      "Daily interest computed with decimal.js, aware of leap years, and logged once per wallet per day.",
    ],
  },
  {
    slug: "realtime-chat",
    image: "/projects/realtime-chat.svg",
    title: "Realtime Chat Backend",
    category: "Realtime",
    summary: "Rooms, typing, presence and delivery and read receipts over WebSockets.",
    tags: ["TypeScript", "Socket.IO", "Prisma", "MySQL"],
    repo: "https://github.com/eoalewi/chat-backend",
    overview: "A chat backend with authenticated sockets and persistent message history.",
    highlights: [
      "JWT authentication for both HTTP routes and socket connections.",
      "Per-message delivery and read receipts, online status and last seen.",
      "Sliding-window rate limit of 5 messages per 10 seconds per user.",
    ],
  },
  {
    slug: "inventory-management",
    image: "/projects/inventory-management.svg",
    title: "Inventory Management",
    category: "Operations",
    summary: "Multi-warehouse stock tracking with automated, capacity-aware reordering.",
    tags: ["NestJS", "TypeORM", "MySQL", "Cron"],
    repo: "https://github.com/eoalewi/inventory-backend",
    overview:
      "A modular NestJS API for products, suppliers, warehouses, stock levels and purchase orders.",
    highlights: [
      "An hourly job scans stock and raises purchase orders when it runs low.",
      "Skips products that already have a pending order for that warehouse.",
      "Caps ordered and received quantities at warehouse capacity.",
    ],
  },
  {
    slug: "authentication-api",
    image: "/projects/authentication-api.svg",
    title: "Authentication API",
    category: "Security",
    summary: "Registration and login with hashed passwords, JWT and guarded routes.",
    tags: ["NestJS", "Passport", "JWT", "TypeORM"],
    repo: "https://github.com/eoalewi/authentication-project",
    overview: "A NestJS authentication service built around Passport strategies and guards.",
    highlights: [
      "Local and JWT Passport strategies.",
      "Password hashing with bcrypt.",
      "Swagger documentation and Helmet security headers.",
    ],
  },
];

// Wrap a figure in **double asterisks** to highlight it.
export const experience = [
  {
    "period": "Sep 2026 – Present",
    "role": "Backend Engineer",
    "company": "Automaark",
    "summary": "I work on the backend of DirectStay, a stay booking platform. I built much of its new **Pricing microservice**: it prices each night, applies discounts and coupons, explains every line of a quote and **signs it** so it can't be altered later, with a shared event library carrying changes between services. I'm now building the **Booking service** that relies on those prices.\n\nIn the main platform I've built **passkeys** and Google and Apple sign-in, guest messaging and safety tools, reviews, arrival details for check-in, verifiable booking receipts and saved-stay collections with price-drop alerts.",
    "tags": ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "gRPC", "Redis", "BullMQ", "OpenTelemetry"]
  },
  {
    "period": "Dec 2024 – Aug 2026",
    "role": "Backend Lead Engineer",
    "company": "TimeSync",
    "summary": "I led the backend behind payroll, attendance and authentication for **20,000+ employees**. Redis caching and query profiling brought average API latency down by **45%**, while a new OAuth2 and JWT access model improved role enforcement accuracy by **98%**. I also automated payroll pipelines, removing **30%** of manual processing time, and connected biometric attendance devices through RabbitMQ workers.",
    "tags": [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "AWS S3",
      "Docker"
    ]
  },
  {
    "period": "Jul 2024 – Dec 2024",
    "role": "Backend Engineer (Contract)",
    "company": "Oneflare Tech Solution",
    "summary": "I built an offline-first point of sale backend that handles **1,200+ retail transactions a day** and syncs itself with **99.7% reliability**. It talks to terminals, barcode scanners and printers, streams stock and sales updates in real time, and has a replication and snapshot recovery plan that cut downtime risk by **60%**.",
    "tags": [
      "Node.js",
      "NestJS",
      "MySQL",
      "Redis",
      "AWS EC2",
      "Kubernetes",
      "WebSockets"
    ]
  },
  {
    "period": "May 2024 – Dec 2024",
    "role": "Backend Engineer (Contract)",
    "company": "Zap Technologies",
    "summary": "I developed a content API built for **150k+ monthly users** with responses under **150ms**, and a Redis layer that cut read latency by **40%**. Moving the monolith to microservices took deployments from **12 minutes to under 3**.",
    "tags": [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "AWS Lambda",
      "GitHub Actions"
    ]
  },
  {
    "period": "Nov 2022 – Apr 2024",
    "role": "Backend Engineer",
    "company": "PocketFood",
    "summary": "I built the backend that carried **5,000+ concurrent food orders** at peak. Partitioning and indexing made heavy queries **45%** better, and a real-time order pipeline on Redis pub/sub improved delivery accuracy by **32%**.",
    "tags": [
      "Node.js",
      "TypeScript",
      "MySQL",
      "Redis",
      "Docker",
      "AWS S3"
    ]
  },
  {
    "period": "Jan 2022 – Aug 2022",
    "role": "Database Administrator (Part-Time)",
    "company": "TechBeaver",
    "summary": "I looked after the ERP databases that **300+ businesses** depended on, designing backups, replication and clustering that reduced downtime risk by **70%**, and tuning slow queries with better structure and indexing.",
    "tags": [
      "SQL Server",
      "Replication",
      "Clustering",
      "Monitoring Tools"
    ]
  },
  {
    "period": "Jul 2020 – Sep 2022",
    "role": "Backend Engineer",
    "company": "MyItura",
    "summary": "I built a HIPAA-compliant patient management backend used by **40+ clinics**, with encryption at rest and audit logs that took compliance coverage to **100%**. Its multi-tenant design let a new clinic onboard in **under 10 minutes**.",
    "tags": [
      "NestJS",
      "MongoDB",
      "Redis",
      "JWT",
      "Docker"
    ]
  },
  {
    "period": "Mar 2019 – Jun 2020",
    "role": "Backend Engineer",
    "company": "Kandid8",
    "summary": "I split the platform into modular microservices that were easier to scale and change, and built the central authentication service handling **500k requests a month**.",
    "tags": [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Kafka"
    ]
  }
];

export const capabilities = [
  {
    title: "APIs & Distributed Systems",
    text: "Microservices and event-driven backends that stay up when parts of them fail.",
    skills: ["Node.js", "TypeScript", "NestJS", "Express", "RabbitMQ", "GraphQL", "Socket.IO", "BullMQ", "SQS", "Kafka"],
  },
  {
    title: "Data & Performance",
    text: "Schema design, query tuning and caching for databases that have to keep up.",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Redis", "Prisma", "TypeORM", "Load testing"],
  },
  {
    title: "Cloud & Security",
    text: "Shipping and protecting services, from the pipeline to the access rules.",
    skills: ["AWS", "Docker", "Kubernetes", "GitHub Actions", "OAuth2", "JWT", "OWASP"],
  },
];

export const about = [
  "I have 6+ years of experience designing backend systems with Node.js, TypeScript and NestJS. I like owning a feature end to end: the data model, the API, the queue behind it and how it behaves in production.",
  "My work has covered payroll, point of sale, food delivery, healthcare and authentication. I studied Mining Engineering at the Federal University of Technology, Akure, and hold the AWS Cloud Practitioner certification.",
];

export const stats = [
  { value: "6+", label: "Years of experience" },
  { value: "20k+", label: "Employees served by TimeSync services" },
  { value: "45%", label: "API latency cut at TimeSync" },
];

// Access key from https://web3forms.com (safe to publish). Leave empty to use the visitor's email app.
export const contactFormKey: string = "b7296bfa-0875-4c7b-b2c9-c339c5007c35";
