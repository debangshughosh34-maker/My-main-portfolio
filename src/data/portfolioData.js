export const PERSONAL_INFO = {
  name: "Debangshu Ghosh",
  title: "1st Year B.Tech CSE Student & System Architect",
  tagline: "Building High-Aura Systems, Resilient Architectures & Interactive Web Experiences",
  institution: "Future Institute of Engineering & Management",
  degree: "Bachelor of Technology in Computer Science & Engineering",
  year: "1st Year (2024 - 2028)",
  location: "Kolkata, West Bengal, India",
  email: "debangshughosh34@gmail.com",
  phone: "+91 7908370839",
  status: "OPEN FOR COLLABORATION / HACKATHONS",
  github: "https://github.com/debangshughosh34-maker",
  linkedin: "https://www.linkedin.com/in/debangshu-ghosh-7673ba34a/",
  instagram: "https://www.instagram.com/debangshu8294?igsi=MTI3OG9rYWY4NHdjZw==",
  twitter: "https://x.com/debangshu_dev",
  discord: "debangshu#0001",
  bio: "Passionate 1st-year CSE undergraduate combining hardcore system fundamentals (C/C++, Data Structures, Computer Architecture) with cutting-edge full-stack and creative technology (React, Three.js, Microservice concepts). Focused on building scalable, aesthetic, and high-performance digital products.",
  stats: [
    { label: "Core Foundations", value: "C / C++ & DSA", highlight: true },
    { label: "B.Tech Specialization", value: "Computer Science & Engg", highlight: false },
    { label: "Education Status", value: "1st Year Undergraduate", highlight: false },
    { label: "Current Focus", value: "System Architecture & 3D Web", highlight: true }
  ]
};

export const EDUCATION_ROADMAP = [
  {
    id: "mile-01",
    mileNumber: "MILE 01",
    stage: "Secondary Education",
    period: "2018 - 2024",
    institution: "Sarisha Ramakrishna Mission Sikshamandir",
    board: "West Bengal Board of Secondary Education (WBBSE)",
    type: "Residential Schooling & Value Education",
    signColor: "emerald",
    signAccent: "#10B981",
    icon: "GraduationCap",
    status: "Completed with Distinction",
    description: "Built rock-solid foundations in rigorous analytical mathematics, logical sciences, and personal discipline in the prestigious Ramakrishna Mission ethos.",
    achievements: [
      "Excellence in Mathematics & Physical Sciences",
      "Disciplined leadership and campus involvement",
      "Foundation in foundational algorithmic thinking and logic"
    ],
    coordinates: "22.2858° N, 88.1633° E",
    highwayRoute: "NH 117 / Diamond Harbour Highway"
  },
  {
    id: "mile-02",
    mileNumber: "MILE 02",
    stage: "Higher Secondary Education",
    period: "2024 - 2026",
    institution: "Moukhali Gopinathpur Gourabbala Vidyalaya",
    board: "West Bengal Council of Higher Secondary Education (WBCHSE)",
    type: "Higher Secondary (Class XI - XII)",
    signColor: "amber",
    signAccent: "#FFB800",
    icon: "Compass",
    status: "Advanced STEM Track",
    description: "Specialized in Pure Science with Computer Science & Mathematics. Deep dive into structured programming, discrete logic, calculus, and scientific computation.",
    achievements: [
      "Advanced coursework in Physics, Chemistry & Higher Mathematics",
      "First structured deep-dive into C programming and computational logic",
      "Pre-engineering competitive exam preparation (WBJEE / JEE Main)"
    ],
    coordinates: "22.3120° N, 88.3540° E",
    highwayRoute: "State Highway 1 / South Bengal Corridor"
  },
  {
    id: "mile-03",
    mileNumber: "MILE 03",
    stage: "Undergraduate Engineering",
    period: "2026 - Present (Current)",
    institution: "Future Institute of Engineering & Management",
    board: "MAKAUT Affiliated (AICTE Approved)",
    type: "B.Tech in Computer Science & Engineering (CSE)",
    signColor: "cyan",
    signAccent: "#00F0FF",
    icon: "Cpu",
    status: "Active 1st Year CSE",
    description: "Currently pursuing B.Tech in CSE. Focusing on low-level data structures, computer organization, modern web architectures, distributed systems, and creative technology.",
    achievements: [
      "Mastering C / C++ pointer mechanics, dynamic memory & DSA",
      "Building production-grade React, Tailwind & Three.js architectures",
      "Active participant in collegiate tech societies & hackathons"
    ],
    coordinates: "22.4285° N, 88.4068° E",
    highwayRoute: "EM Bypass / Kolkata Tech Corridor"
  }
];

export const PROJECTS_DATA = [
  {
    id: "proj-01",
    title: "MULTI-TENANT SAAS PLATFORM",
    category: "SYSTEM ARCHITECTURE",
    tagColor: "amber",
    tagText: "MULTI-TENANT SAAS PLATFORM",
    badge: "MICROSERVICES ARCHITECTURE",
    overview: "Enterprise-grade multi-tenant cloud orchestration platform with sub-tenant isolation, dynamic schema switching, and real-time event distribution.",
    architectureDetails: {
      type: "Event-Driven Distributed Microservices",
      messaging: "Apache Kafka + Redis Pub/Sub Cluster",
      database: "PostgreSQL with Dynamic Tenant Schema Partitioning",
      auth: "Zero-Trust RBAC with JWT token rotation & MFA",
      caching: "Multi-tier Redis Cache with Cache Stampede mitigation",
      latency: "< 15ms @ 5,000 req/sec"
    },
    microservicesList: [
      { name: "Auth & Identity Broker", tech: "Node.js / Go", port: ":8001" },
      { name: "Tenant Isolation Gateway", tech: "Rust / Nginx", port: ":8000" },
      { name: "Event Bus & Telemetry Hub", tech: "Kafka / Redis", port: ":9092" },
      { name: "Analytics Compute Engine", tech: "Python / FastAPI", port: ":8080" }
    ],
    stack: ["React", "Next.js", "Node.js", "PostgreSQL", "Redis", "Kafka", "Docker", "TailwindCSS"],
    links: {
      live: "https://demo.debangshu.dev/saas-core",
      github: "https://github.com/debangshughosh/multi-tenant-saas-platform"
    },
    specsHighlight: "99.99% Tenant Isolation Integrity • Sub-15ms Latency"
  },
  {
    id: "proj-02",
    title: "PAYMENT GATEWAY WITH HOSTED CHECKOUT",
    category: "FINTECH & CONCURRENCY",
    tagColor: "lime",
    tagText: "PAYMENT GATEWAY WITH HOSTED CHECKOUT",
    badge: "IDEMPOTENT TRANSACTION CORE",
    overview: "High-security payment ingestion engine built with double-entry ledger bookkeeping, optimistic locking, and distributed webhooks.",
    architectureDetails: {
      type: "Distributed Saga Orchestration",
      messaging: "RabbitMQ Dead-Letter Exchange",
      database: "CockroachDB / PostgreSQL with Serializable Isolation",
      auth: "HMAC SHA-256 Webhook Signatures & Encrypted Vault",
      security: "PCI-DSS Level 1 compliant tokenized card data pipeline",
      reliability: "Zero-Double-Charge Idempotency Engine"
    },
    microservicesList: [
      { name: "Transaction Dispatcher", tech: "Go / gRPC", port: ":8002" },
      { name: "Webhook Ingestion Router", tech: "FastAPI / Redis", port: ":8003" },
      { name: "Ledger Reconciliation", tech: "PostgreSQL / Prisma", port: ":5432" },
      { name: "Fraud Scoring Pipeline", tech: "Python / scikit", port: ":5000" }
    ],
    stack: ["TypeScript", "Next.js", "Node.js", "Stripe SDK", "Prisma", "PostgreSQL", "TailwindCSS"],
    links: {
      live: "https://demo.debangshu.dev/pay-gateway",
      github: "https://github.com/debangshughosh/hosted-checkout-gateway"
    },
    specsHighlight: "Instant Webhook Web Sockets • Zero Race-Condition Locks"
  },
  {
    id: "proj-03",
    title: "DISTRIBUTED CLOUD COMPUTE ORCHESTRATOR",
    category: "CLOUD INFRASTRUCTURE",
    tagColor: "cyan",
    tagText: "DISTRIBUTED CLOUD COMPUTE ORCHESTRATOR",
    badge: "RAFT CONSENSUS ENGINE",
    overview: "Fault-tolerant worker container scheduler featuring Raft consensus election, live node health telemetry, and automatic load redistribution.",
    architectureDetails: {
      type: "Consensus-Driven Master/Worker Topology",
      consensus: "Custom Raft Election & Log Replication Loop",
      runtime: "Docker Engine Daemon via Unix Domain Sockets",
      telemetry: "WebSockets 60Hz Telemetry Stream & Prometheus Exporter",
      failover: "Sub-800ms Automatic Leader Failover",
      networking: "mTLS encrypted inter-node mesh"
    },
    microservicesList: [
      { name: "Raft Leader Node", tech: "C++ / Asio", port: ":7000" },
      { name: "Worker Agent Daemon", tech: "Go / Docker SDK", port: ":7001" },
      { name: "Live Telemetry Mesh", tech: "WebSockets / Node", port: ":7002" },
      { name: "Cyber UI Dashboard", tech: "React / Canvas", port: ":3000" }
    ],
    stack: ["C++", "Go", "Docker", "WebSockets", "React", "Three.js", "TailwindCSS"],
    links: {
      live: "https://demo.debangshu.dev/cloud-orchestrator",
      github: "https://github.com/debangshughosh/distributed-compute-raft"
    },
    specsHighlight: "< 800ms Node Failover • 60Hz Telemetry Stream"
  },
  {
    id: "proj-04",
    title: "NEURAL CODE PARSER & AST VISUALIZER",
    category: "CREATIVE TECH & COMPILERS",
    tagColor: "amber",
    tagText: "AST VISUALIZATION & PARSER",
    badge: "GRAPH LEXICAL ANALYZER",
    overview: "Interactive 3D Abstract Syntax Tree (AST) visualizer and lexical compiler tokenizer for C/C++ and JavaScript source code.",
    architectureDetails: {
      type: "Recursive Descent Parser & Graph Renderer",
      graphEngine: "Three.js 3D Force-Directed Graph Layout",
      parser: "Tree-sitter WASM Engine + Clang AST Exporter",
      streaming: "Server-Sent Events for Real-Time Token Parsing",
      ui: "Cyberpunk System Diagnostic HUD with interactive inspect",
      memory: "Zero-copy WebAssembly memory buffer binding"
    },
    microservicesList: [
      { name: "WASM AST Tokenizer", tech: "C++ / Emscripten", port: "WASM" },
      { name: "3D Force Visualizer", tech: "Three.js / WebGL", port: "Canvas" },
      { name: "Code Diagnostic Engine", tech: "TypeScript / Monaco", port: ":3001" }
    ],
    stack: ["C++", "WebAssembly", "React", "Three.js", "TailwindCSS", "Monaco Editor"],
    links: {
      live: "https://demo.debangshu.dev/ast-neural-graph",
      github: "https://github.com/debangshughosh/neural-ast-visualizer"
    },
    specsHighlight: "Real-Time 3D Graph Node Inspection • Clang & JS Grammar"
  }
];

export const SKILLS_DATA = {
  coreCS: [
    { name: "C / C++ (1st-Year Focus)", level: 92, note: "Pointers, Structs, Memory Alloc, OOP, STL", color: "amber" },
    { name: "Data Structures & Algorithms", level: 85, note: "Arrays, Linked Lists, Stacks, Trees, Sorting", color: "lime" },
    { name: "Computer Organization & Architecture", level: 80, note: "Logic Gates, CPU ALU, Memory Hierarchy", color: "cyan" },
    { name: "Discrete Math & Logic", level: 88, note: "Boolean Algebra, Combinatorics, Graph Theory", color: "amber" }
  ],
  modernWeb: [
    { name: "React.js & Next.js", level: 90, note: "Hooks, Server Components, State Management", color: "cyan" },
    { name: "Tailwind CSS & UI Systems", level: 95, note: "Cyberpunk Design, Glassmorphism, Micro-animations", color: "lime" },
    { name: "Three.js & Canvas 2D/3D", level: 82, note: "Particle Fields, Shaders, 3D Tilt, WebGL", color: "amber" },
    { name: "JavaScript (ES6+) & TypeScript", level: 88, note: "Async/Await, Types, Generics, Event Loop", color: "cyan" }
  ],
  toolsSystems: [
    { name: "Linux / UNIX Shell", level: 85, note: "Bash scripting, Vim, systemctl, permissions", color: "lime" },
    { name: "Git & GitHub Workflow", level: 90, note: "Branching, PRs, Merge conflicts, CI/CD Actions", color: "amber" },
    { name: "Docker & Containerization", level: 78, note: "Dockerfiles, Compose, Multi-stage builds", color: "cyan" },
    { name: "Postman & RESTful API Design", level: 86, note: "CRUD endpoints, Swagger, JWT Auth", color: "lime" }
  ]
};

export const GALLERY_ITEMS = [
  {
    id: "gal-01",
    title: "System Architecture Blueprint",
    category: "Architecture",
    tag: "DISTRIBUTED SYSTEM",
    caption: "High-level topological schematic of multi-tenant microservices with Kafka message queue & Redis cluster.",
    specs: "Event Broker • Zero-Trust Auth • PostgreSQL Shard",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "gal-02",
    title: "Cyberpunk Developer Workstation",
    category: "Setup",
    tag: "ENGINEERING LAB",
    caption: "Dual-monitor setup configured with Arch Linux, Neovim, and real-time system performance telemetry.",
    specs: "Kolkata Tech Lab • JetBrains Mono • Terminal HUD",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "gal-03",
    title: "Payment Gateway Checkout Engine",
    category: "Projects",
    tag: "FINTECH UI",
    caption: "Hosted checkout interface featuring dynamic currency conversion, zero-double-charge safety, and instant webhooks.",
    specs: "Stripe Emulation • HMAC Verification • React",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "gal-04",
    title: "3D Neural AST Graph Visualizer",
    category: "Creative Tech",
    tag: "THREE.JS / WEBGL",
    caption: "Interactive 3D syntax graph displaying recursive tokens from C++ and JavaScript AST lexers.",
    specs: "WebGL Shaders • Particle Physics • Force Graph",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "gal-05",
    title: "Highway Milestones & Academic Journey",
    category: "Education",
    tag: "ACADEMIC MILESTONES",
    caption: "The structured journey from Sarisha Ramakrishna Mission to Future Institute of Engineering & Management.",
    specs: "Sarisha RKM -> Moukhali HS -> Future Institute CSE",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "gal-06",
    title: "Collegiate Hackathon Prototype",
    category: "Hackathons",
    tag: "RAPID PROTOTYPING",
    caption: "Built an autonomous real-time emergency dispatch coordination dashboard during a 24-hour hackathon.",
    specs: "1st Place Concept • WebSockets • GeoJSON",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80"
  }
];

export const TERMINAL_COMMANDS_HELP = [
  { cmd: "help", desc: "List all available interactive terminal commands" },
  { cmd: "about", desc: "Display Debangshu's background, education & mission" },
  { cmd: "education", desc: "Show Highway Milestone Signboard roadmap data" },
  { cmd: "skills", desc: "View 1st-year CSE skills & technical competencies" },
  { cmd: "projects", desc: "Inspect system architecture project portfolio" },
  { cmd: "contact", desc: "Get direct contact details & social channels" },
  { cmd: "stats", desc: "Fetch live system metrics & coding telemetry" },
  { cmd: "clear", desc: "Clear the terminal console screen" },
  { cmd: "sudo", desc: "Attempt superuser elevation" },
  { cmd: "matrix", desc: "Trigger the green cyberpunk matrix particle rain" }
];
