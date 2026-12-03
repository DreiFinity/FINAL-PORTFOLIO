export type ProjectCategory = 'Mobile' | 'Laptop & Desktop' | 'Cross-Platform';

export type ProjectStatus = 'Live' | 'In Development';

export interface ProjectHighlight {
  label: string;
  value: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectTechGroup {
  category: 'Frontend' | 'Backend' | 'Database' | 'Integrations' | 'AI / ML';
  items: string[];
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectMedia {
  src: string;
  caption: string;
  fit?: 'cover' | 'contain';
  bgClass?: string;
}

export interface ProjectVideo {
  src: string;
  title: string;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  role: string;
  timeline: string;
  projectType: string;
  shortDescription: string;
  overview: {
    problem: string;
    solution: string;
  };
  image: string;
  logo?: string;
  logoShape?: 'circle' | 'rounded' | 'wide';
  iconMark?: string;
  wordmark?: string;
  brandBgClass?: string;
  brandGlowStyle?: string;
  gallery: ProjectMedia[];
  videos?: ProjectVideo[];
  tags: string[];
  gradient: string;
  highlights: ProjectHighlight[];
  features: ProjectFeature[];
  techStack: ProjectTechGroup[];
  challenges: ProjectChallenge[];
  liveUrl?: string;
  githubUrl?: string;
}

export const featuredProjects: Project[] = [
  {
    id: 'honey-dolls-ecommerce',
    title: 'Honey Dolls E-Commerce & Salon Platform',
    subtitle: 'Unified Online Storefront, Booking & Queue Management System',
    category: 'Laptop & Desktop',
    status: 'Live',
    role: 'Full-Stack Developer',
    timeline: 'Deployed',
    projectType: 'Production Web App',
    shortDescription:
      'A full-featured e-commerce and salon management platform with real-time inventory, courier shipment tracking, PayMongo payments, appointment booking, queueing, and revenue analytics.',
    overview: {
      problem:
        'Salon and beauty businesses often juggle disconnected tools for product sales, walk-in queues, appointment scheduling, delivery tracking, and financial reporting—leading to stock mismatches and slow checkout.',
      solution:
        'Built an all-in-one full-stack web platform unifying online retail, salon booking, live queue management, automated payment processing via PayMongo, courier tracking via TrackingMore, and a centralized admin analytics dashboard.',
    },
    image: '/honeydolls-logo.jpg',
    logo: '/honeydolls-logo.jpg',
    logoShape: 'circle',
    brandBgClass: 'bg-[#1A1216]',
    brandGlowStyle: 'radial-gradient(circle at center, rgba(245, 158, 11, 0.22), transparent 68%)',
    gallery: [
      {
        src: '/honeydolls-logo.jpg',
        caption: 'Honey Dolls & Brilliant Beauty Hub Official Logo',
        fit: 'contain',
        bgClass: 'bg-[#1A1216]',
      },
    ],
    tags: [
      'React Vite',
      'Node.js',
      'Express.js',
      'Supabase',
      'PostgreSQL',
      'PayMongo',
      'TrackingMore',
    ],
    gradient: 'from-blue-500 to-cyan-500',
    highlights: [
      { label: 'Status', value: 'Live in Production' },
      { label: 'Core Modules', value: '6 Integrated' },
      { label: 'Third-Party APIs', value: 'PayMongo & TrackingMore' },
    ],
    features: [
      {
        title: 'Real-Time Inventory & Storefront',
        description:
          'Tracks stock levels live across product orders to prevent overselling and keep catalog availability accurate.',
      },
      {
        title: 'Secure PayMongo Payments',
        description:
          'Processes online payments securely with verified transaction states and order confirmation workflows.',
      },
      {
        title: 'Courier Shipment Tracking',
        description:
          'Integrates TrackingMore so customers and admins can monitor live parcel delivery progress from dispatch to arrival.',
      },
      {
        title: 'Appointment Booking & Queueing',
        description:
          'Manages scheduled salon appointments alongside a structured walk-in queueing system to minimize wait times.',
      },
      {
        title: 'Service & Product Revenue Analytics',
        description:
          'Breaks down earnings across salon services and retail products inside an interactive admin dashboard.',
      },
      {
        title: 'Centralized Admin Dashboard',
        description:
          'Gives staff a single control center for managing orders, inventory, bookings, queues, and business metrics.',
      },
    ],
    techStack: [
      { category: 'Frontend', items: ['React Vite', 'Tailwind CSS'] },
      { category: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
      { category: 'Database', items: ['Supabase', 'PostgreSQL'] },
      { category: 'Integrations', items: ['PayMongo', 'TrackingMore'] },
    ],
    challenges: [
      {
        challenge:
          'Keeping product stock, payment confirmations, and courier shipment statuses synchronized across multiple external APIs.',
        solution:
          'Structured backend order state transitions in Express.js with PostgreSQL transactions so inventory updates and payment verification stay consistent.',
      },
      {
        challenge:
          'Combining two distinct workflows—retail e-commerce and in-person salon booking/queueing—into one intuitive interface.',
        solution:
          'Separated customer shopping and appointment flows while unifying service and product reporting in the admin analytics dashboard.',
      },
    ],
    liveUrl: 'https://honey-dolls-salon-frontend-xiz6.vercel.app',
  },
  {
    id: 'marahuyo-hotel-booking',
    title: 'Marahuyo Hotel Booking System',
    subtitle: 'End-to-End Hospitality & Front-Desk Operations Platform',
    category: 'Laptop & Desktop',
    status: 'In Development',
    role: 'Full-Stack Developer',
    timeline: 'Ongoing',
    projectType: 'Management System',
    shortDescription:
      'A hotel management system handling room reservations, guest check-ins/check-outs, room service requests, payment processing, and detailed financial reporting.',
    overview: {
      problem:
        'Manual hotel reservation logs and fragmented front-desk spreadsheets make it hard to track room availability, coordinate guest requests, and reconcile daily revenue accurately.',
      solution:
        'Developing a Laravel-powered hotel management platform that automates room reservations, streamlines guest check-in/check-out workflows, tracks room service requests, and compiles structured financial reports.',
    },
    image: '/marahuyo-logo.svg',
    logo: '/marahuyo-logo.svg',
    logoShape: 'wide',
    brandBgClass: 'bg-[#082636]',
    brandGlowStyle: 'radial-gradient(circle at center, rgba(14, 165, 233, 0.24), transparent 68%)',
    gallery: [
      {
        src: '/marahuyo-logo.svg',
        caption: 'Marahuyo Hotel and Resort Official Logo',
        fit: 'contain',
        bgClass: 'bg-[#082636]',
      },
    ],
    tags: ['Laravel', 'PHP', 'MySQL'],
    gradient: 'from-purple-500 to-pink-500',
    highlights: [
      { label: 'Status', value: 'In Development' },
      { label: 'Core Modules', value: '5 Hospitality Flows' },
      { label: 'Architecture', value: 'Laravel MVC + MySQL' },
    ],
    features: [
      {
        title: 'Room Reservation Engine',
        description:
          'Manages room availability, date-range bookings, room types, and rate calculations to avoid scheduling conflicts.',
      },
      {
        title: 'Guest Check-In & Check-Out',
        description:
          'Tracks guest stay lifecycles, room occupancy status, and front-desk handovers in real time.',
      },
      {
        title: 'Room Service Requests',
        description:
          'Logs and tracks guest requests and add-on charges directly against active room folios.',
      },
      {
        title: 'Payment Processing & Billing',
        description:
          'Consolidates room charges, service extras, and payment records into clean guest invoices.',
      },
      {
        title: 'Financial Reporting',
        description:
          'Generates detailed revenue summaries and occupancy reports for management review.',
      },
    ],
    techStack: [
      { category: 'Backend', items: ['Laravel', 'PHP'] },
      { category: 'Database', items: ['MySQL'] },
    ],
    challenges: [
      {
        challenge:
          'Preventing overlapping room reservations and keeping occupancy states accurate across bookings, check-ins, and early check-outs.',
        solution:
          'Designed normalized MySQL schemas with date-range availability queries and clear booking status transitions inside Laravel.',
      },
      {
        challenge:
          'Tying room service charges and split payments cleanly into accurate financial reports.',
        solution:
          'Modeled line-item billing records per stay so invoices and financial summaries always stay reconciled.',
      },
    ],
    githubUrl: 'https://github.com/DreiFinity/MARAHUYO-WEB',
  },
  {
    id: 'fitsense',
    title: 'FitSense',
    subtitle: 'AI-Powered Gym Assistant for Real-Time Form Correction & Personalized Guidance',
    category: 'Mobile',
    status: 'Live',
    role: 'Full-Stack, Mobile & AI Developer',
    timeline: 'Thesis Capstone',
    projectType: 'Cross-Platform AI System',
    shortDescription:
      'An AI-powered gym assistant using a 4-tier Hybrid Neuro-Symbolic computer vision engine (MediaPipe Pose + Random Forest + kinematics) across 59 exercises, AI biometric somatotype scanning, and Gemini 2.5 workout planning.',
    overview: {
      problem:
        'Gym-goers training without a coach struggle with undetected form breakdowns, subjective guesswork around body type and posture asymmetries, and black-box fitness AI that flags errors without explaining which joint failed or how to fix it.',
      solution:
        'Engineered a 4-app monorepo combining a React Native (Expo) mobile app, NestJS + Prisma backend, Python FastAPI AI engine, and a React Dataset Studio. FitSense fuses 33-keypoint MediaPipe Pose tracking, Random Forest state classification, kinematic joint-angle rules, and Gemini 2.5 Flash planning into a closed-loop personal coach.',
    },
    image: '/fitsense-logo.png',
    logo: '/fitsense-logo.png',
    logoShape: 'rounded',
    iconMark: '/fitsense-icon.png',
    wordmark: '/fitsense-wordmark.png',
    brandBgClass: 'bg-[#0D1522]',
    brandGlowStyle: 'radial-gradient(circle at center, rgba(220, 38, 38, 0.22), transparent 68%)',
    gallery: [
      {
        src: '/fitsense-logo.png',
        caption: 'FitSense Official App Emblem & Brand Identity',
        fit: 'contain',
        bgClass: 'bg-[#0D1522]',
      },
    ],
    videos: [
      {
        src: '/fitsense-promo.mp4',
        title: 'Promotional Showcase (Voiceover)',
        caption:
          'Full product walkthrough highlighting real-time AI form correction, biometric somatotype scanning, and personalized workout generation.',
      },
      {
        src: '/fitsense-livehud.mp4',
        title: 'Live AI Pose HUD Preview',
        caption:
          'Real-time MediaPipe 33-keypoint pose tracking, joint-angle kinematic analysis, and live coaching HUD feedback during active exercise sets.',
      },
    ],
    tags: [
      'React Native',
      'Expo',
      'NestJS',
      'Python FastAPI',
      'MediaPipe Pose',
      'scikit-learn',
      'Gemini 2.5 Flash',
      'Prisma & PostgreSQL',
      'TypeScript',
    ],
    gradient: 'from-red-600 to-rose-500',
    highlights: [
      { label: 'AI Architecture', value: '4-Tier Neuro-Symbolic' },
      { label: 'Exercise Models', value: '59 Trained Exercises' },
      { label: 'Pose Inference', value: '<30ms · 33 3D Keypoints' },
    ],
    features: [
      {
        title: '4-Tier Hybrid Neuro-Symbolic Form Engine',
        description:
          'Pairs MediaPipe BlazePose (33 3D landmarks) and a 200-estimator Random Forest classifier with vector trigonometry kinematic rules to detect exact joint deviations like knee valgus, elbow flare, and spinal flexion across 59 exercises.',
      },
      {
        title: 'Explainable Real-Time HUD & Audio Coaching',
        description:
          'Streams live pose landmarks over WebSockets to deliver instantaneous on-screen HUD feedback and spoken coaching cues via Expo Speech during active repetitions.',
      },
      {
        title: 'AI Biometric & Somatotype Camera Scan',
        description:
          'Computes distance-invariant Heath-Carter skeletal ratios (Shoulder-to-Waist, Waist-to-Hip, V-taper) to classify Ectomorph, Mesomorph, or Endomorph builds and flag shoulder/pelvic tilts for corrective prehab.',
      },
      {
        title: 'Gemini 2.5 Flash Personalized Program Synthesis',
        description:
          'Combines onboarding intake (goals, training schedule, equipment, injury history) with biometric scan baselines to generate tailored weekly splits, sets, reps, rest intervals, and prehab warm-ups.',
      },
      {
        title: 'Smart Progressive Overload & Deload Recovery',
        description:
          'Tracks 28-day progress cycles, applies +reps to dynamic lifts and +time to isometric holds like planks, and manages plateau detection with 1-week deload and recovery reviews.',
      },
      {
        title: 'Dataset Studio & Cloud ML Pipeline',
        description:
          'Includes a dedicated React 19 + Vite web studio with webcam capture, Cloudinary dataset synchronization, training audits, and batch Random Forest model training.',
      },
    ],
    techStack: [
      {
        category: 'Frontend',
        items: [
          'React Native (Expo 56)',
          'Expo Router',
          'TypeScript',
          'NativeWind',
          'VisionCamera & Expo Speech',
          'React 19 + Vite (Dataset Studio)',
        ],
      },
      {
        category: 'Backend',
        items: [
          'NestJS 11',
          'Python FastAPI',
          'Uvicorn & WebSockets',
          'Prisma ORM',
          'JWT & Google Sign-In',
        ],
      },
      {
        category: 'Database',
        items: ['PostgreSQL', 'Supabase', 'Cloudinary'],
      },
      {
        category: 'AI / ML',
        items: [
          'MediaPipe Pose (BlazePose)',
          'scikit-learn (Random Forest)',
          'OpenCV & NumPy',
          'Vector Trigonometry Kinematics',
          'Google Gemini 2.5 Flash LLM',
        ],
      },
    ],
    challenges: [
      {
        challenge:
          'Solving the AI "Black-Box Problem" and infinite permutations of bad exercise form without risking participant injury during data collection.',
        solution:
          'Adopted Golden Reference modeling—training Random Forest models on verified proper form and pairing them with deterministic trigonometric joint-angle rules for Explainable AI (XAI) corrective coaching.',
      },
      {
        challenge:
          'Achieving real-time mobile coaching latency without heavy end-to-end 3D video neural networks (>150ms) that overfit to gym lighting and backgrounds.',
        solution:
          'Extracted 33 3D skeletal coordinates into a 132-dimensional spatial feature vector processed in under 30ms, decoupling pose perception from background clutter.',
      },
      {
        challenge:
          'Classifying somatotype reliably across varying camera distances and keeping progressive overload safe across both rep-based and timed exercises.',
        solution:
          'Used distance-invariant Heath-Carter skeletal ratios alongside user biometrics, and separated overload logic so isometric holds scale duration while dynamic lifts scale reps.',
      },
    ],
    liveUrl: 'https://fitsenseweb.vercel.app/',
    githubUrl: 'https://github.com/DreiFinity/FIT-SENSE-MOBILE-APP',
  },
  {
    id: 'idify-pro-studio',
    title: 'IDify Pro Studio',
    subtitle: 'AI-Powered ID Photo & 300 DPI Print Layout Studio (Web PWA & Desktop)',
    category: 'Cross-Platform',
    status: 'Live',
    role: 'Solo Full-Stack & Desktop Developer',
    timeline: 'Live Product',
    projectType: 'Web PWA & Electron App',
    shortDescription:
      'A free AI ID photo and print layout generator for 2x2, 1x1, Passport, and 2R–8R photos featuring 1-click browser background removal, formal suit & Barong Tagalog overlays, multi-person print queues, and exact 300 DPI PDF/PNG sheets.',
    overview: {
      problem:
        'Preparing compliant ID photos and print-ready sheets typically requires expensive studio visits or tedious manual Photoshop work to remove backgrounds, align formal attire, and calculate exact millimeter/inch layouts on A4, Letter, or Long paper.',
      solution:
        'Built a fast, client-first React + Electron studio that runs AI background removal and face detection directly on-device, overlays 10+ photorealistic formal suits and Barong Tagalog, arranges multi-person batches onto standard paper presets, and exports exact 300 DPI PDF and PNG sheets.',
    },
    image: '/idify-logo.png',
    logo: '/idify-logo.png',
    logoShape: 'rounded',
    brandBgClass: 'bg-[#091526]',
    brandGlowStyle: 'radial-gradient(circle at center, rgba(37, 99, 235, 0.28), transparent 68%)',
    gallery: [
      {
        src: '/idify-logo.png',
        caption: 'IDify Pro Studio Official Logo',
        fit: 'contain',
        bgClass: 'bg-[#091526]',
      },
    ],
    tags: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Electron',
      'PWA',
      'AI Background Removal',
      'face-api',
      'jsPDF',
      'Supabase',
    ],
    gradient: 'from-blue-600 to-sky-400',
    highlights: [
      { label: 'Platforms', value: 'Web PWA + Windows Desktop' },
      { label: 'Print Quality', value: 'Exact 300 DPI PDF & PNG' },
      { label: 'Photo Formats', value: '1x1, 2x2, Passport, 2R–8R' },
    ],
    features: [
      {
        title: '1-Click Client-Side AI Background Removal',
        description:
          'Removes busy photo backgrounds directly in the browser using @imgly/background-removal and @vladmandic/face-api with instant White, Blue, Red, or Transparent fills.',
      },
      {
        title: 'Formal Suits & Barong Tagalog Studio',
        description:
          'Overlays 10+ photorealistic formal suits, blouses, and Barong Tagalog with interactive drag, resize, and precision crop controls via react-rnd and react-easy-crop.',
      },
      {
        title: 'Multi-Person Batch Print Queue',
        description:
          'Lets print shops and users queue multiple different people and mixed photo sizes (1x1, 2x2, Passport, 2R–8R) onto a single optimized printable page.',
      },
      {
        title: 'Exact 300 DPI PDF & PNG Print Layouts',
        description:
          'Generates true-to-scale 300 DPI printable sheets with margin alignment and cut outlines across Short/Letter, A4, and Long (8.5×13) paper sizes using jsPDF and changedpi.',
      },
      {
        title: 'Cross-Platform PWA & Electron Desktop Build',
        description:
          'Deploys live on the web as an installable offline-ready PWA while also packaging as a standalone Windows desktop app via Electron and electron-builder (NSIS & Portable).',
      },
      {
        title: 'VIP License & Ad-Free Mode',
        description:
          'Integrates Supabase-backed license validation to unlock ad-free VIP workflows for print shops and power users.',
      },
    ],
    techStack: [
      {
        category: 'Frontend',
        items: ['React 19', 'Vite 8', 'Tailwind CSS 4', 'react-easy-crop', 'react-rnd', 'PWA'],
      },
      {
        category: 'Backend',
        items: ['Electron 44 (Desktop)', 'Supabase Auth & Licensing', 'PostgreSQL'],
      },
      {
        category: 'AI / ML',
        items: ['@imgly/background-removal', '@vladmandic/face-api'],
      },
      {
        category: 'Integrations',
        items: ['jsPDF', 'changedpi', 'html2canvas', 'Sharp', 'Jimp'],
      },
    ],
    challenges: [
      {
        challenge:
          'Guaranteeing exact physical print dimensions (inches/millimeters) across different browsers and printers without blurry scaling.',
        solution:
          'Rendered canvases at true 300 DPI pixel density and embedded physical DPI metadata via changedpi and jsPDF so printed cutouts match official ID standards.',
      },
      {
        challenge:
          'Delivering instant AI background removal for free without incurring heavy GPU server costs.',
        solution:
          'Shifted background segmentation and face detection entirely client-side using WebAssembly/ONNX models (@imgly/background-removal & face-api), keeping latency low and infrastructure cost minimal.',
      },
    ],
    liveUrl: 'https://idifyphotolayout.com/',
    githubUrl: 'https://github.com/DreiFinity/IDify',
  },
  {
    id: 'seacredentials',
    title: 'SeaCredentials',
    subtitle: 'STCW 2010 & MARINA Seafarer Certificate (COP) Management Registry',
    category: 'Cross-Platform',
    status: 'Live',
    role: 'Full-Stack Developer',
    timeline: 'Deployed PWA',
    projectType: 'Maritime Registry Web App',
    shortDescription:
      'A maritime crew certification and training registry for STCW compliance featuring real-time certificate expiry countdowns, push alerts, sea-service logging, printable Maritime CV matrices, and role-based crew administration.',
    overview: {
      problem:
        'Seafarers and crewing teams manage dozens of STCW training certificates, Certificates of Proficiency (COP), and sea-service records across scattered folders—risking missed renewals, deployment delays, and tedious manual CV preparation.',
      solution:
        'Built an installable full-stack PWA powered by Express 5, Turso LibSQL / SQLite, and Vercel Blob/Cloudinary storage that centralizes maritime credentials, computes exact expiry countdowns with push notifications, logs vessel sea service, and generates printable Maritime CV matrices.',
    },
    image: '/seacredentials-logo.svg',
    logo: '/seacredentials-logo.svg',
    logoShape: 'rounded',
    brandBgClass: 'bg-[#09111F]',
    brandGlowStyle: 'radial-gradient(circle at center, rgba(2, 132, 199, 0.28), transparent 68%)',
    gallery: [
      {
        src: '/seacredentials-logo.svg',
        caption: 'SeaCredentials Maritime Shield & Anchor Official Logo',
        fit: 'contain',
        bgClass: 'bg-[#09111F]',
      },
    ],
    tags: [
      'Node.js',
      'Express 5',
      'Turso (LibSQL)',
      'SQLite',
      'Vercel Blob',
      'Cloudinary',
      'JWT Auth',
      'PWA',
    ],
    gradient: 'from-sky-500 to-indigo-600',
    highlights: [
      { label: 'Compliance Focus', value: 'STCW 2010 · MARINA' },
      { label: 'Storage Pipeline', value: 'Vercel Blob & Cloudinary' },
      { label: 'Delivery', value: 'Installable PWA + Exports' },
    ],
    features: [
      {
        title: 'STCW & COP Certificate Registry',
        description:
          'Full CRUD credential management supporting scanned JPG, PNG, WEBP, and PDF attachments (up to 15MB) alongside lifetime/non-expiring certificate tracking.',
      },
      {
        title: 'Live Expiry Countdowns & Push Alerts',
        description:
          'Calculates exact remaining years, months, and days for every certificate with an in-app notification center, ≤1-year expiring filters, and desktop/mobile browser alerts.',
      },
      {
        title: 'Official Maritime CV Matrix & Sea Service',
        description:
          'Records vessel sea-based service history and personal particulars, compiling them into a clean, print-ready Maritime Curriculum Vitae (CV) matrix.',
      },
      {
        title: 'Role-Based Crew Admin & JWT Auth',
        description:
          'Separates Seafarer self-service dashboards from Master Admin crew registration and oversight using JWT authentication and bcryptjs password hashing.',
      },
      {
        title: 'CSV/JSON Exports & Theme Support',
        description:
          'Exports both certificates and sea-experience records to CSV or JSON in one click, paired with dark/light mode and an offline-capable PWA service worker.',
      },
      {
        title: 'Serverless Hybrid Database & Media Pipeline',
        description:
          'Runs seamlessly on Vercel Serverless using Turso LibSQL or local better-sqlite3, automatically routing uploaded documents to Vercel Blob, Cloudinary, or local storage.',
      },
    ],
    techStack: [
      {
        category: 'Frontend',
        items: ['HTML5 & CSS3', 'Vanilla JavaScript', 'PWA (Service Worker)', 'Web Push Alerts'],
      },
      {
        category: 'Backend',
        items: ['Node.js', 'Express 5', 'JWT & bcryptjs', 'Multer', 'Vercel Serverless'],
      },
      {
        category: 'Database',
        items: ['Turso (LibSQL)', 'SQLite (better-sqlite3)'],
      },
      {
        category: 'Integrations',
        items: ['Vercel Blob', 'Cloudinary', 'CSV & JSON Data Exports'],
      },
    ],
    challenges: [
      {
        challenge:
          'Running a SQLite-backed credential registry reliably on stateless Vercel serverless functions with cold starts.',
        solution:
          'Paired Turso distributed LibSQL with a singleton cold-start schema initializer (ensureDbReady) middleware so every API route stays consistent across deployments.',
      },
      {
        challenge:
          'Handling up to 15MB certificate image and PDF uploads inside read-only serverless environments.',
        solution:
          'Used memory-buffered Multer uploads that dynamically stream files to Vercel Blob or Cloudinary when configured, with safe local-disk fallback for offline dev.',
      },
    ],
    liveUrl: 'https://seamans-credential.vercel.app/',
    githubUrl: 'https://github.com/DreiFinity/SEAMANS-CREDENTIAL',
  },
  {
    id: 'isidore-animal-clinic',
    title: 'Isidore Animal Clinic',
    subtitle: 'Veterinary Clinic Payments, Appointments & Real-Time Inventory System',
    category: 'Laptop & Desktop',
    status: 'Live',
    role: 'Full-Stack Developer',
    timeline: 'Deployed on Render',
    projectType: 'Clinic Management System',
    shortDescription:
      'A full-stack veterinary clinic management platform built with Laravel 12, Inertia.js, and React 19 handling appointments, pet & owner records, real-time medicine inventory, stock movements, invoicing, and printable receipts.',
    overview: {
      problem:
        'Veterinary clinics often rely on separate paper logs or spreadsheets for pet histories, appointment schedules, medicine stock levels, and payment receipts—making stock shrinkage and billing errors hard to catch.',
      solution:
        'Built a unified Laravel 12 + Inertia.js + React 19 web application containerized with Docker and deployed on Render, connecting customer & pet profiles, appointment scheduling, real-time inventory movement tracking, and instant invoice/receipt generation.',
    },
    image: '/isidore-logo.svg',
    logo: '/isidore-logo.svg',
    logoShape: 'rounded',
    brandBgClass: 'bg-[#041B15]',
    brandGlowStyle: 'radial-gradient(circle at center, rgba(16, 185, 129, 0.28), transparent 68%)',
    gallery: [
      {
        src: '/isidore-logo.svg',
        caption: 'Isidore Animal Clinic Official Brand Emblem',
        fit: 'contain',
        bgClass: 'bg-[#041B15]',
      },
    ],
    tags: [
      'Laravel 12',
      'Inertia.js',
      'React 19',
      'PHP 8.2',
      'Tailwind CSS 4',
      'PostgreSQL',
      'Docker',
      'Render',
    ],
    gradient: 'from-emerald-600 to-teal-500',
    highlights: [
      { label: 'Core Modules', value: '6 Clinic Workflows' },
      { label: 'Architecture', value: 'Laravel 12 + Inertia React' },
      { label: 'Deployment', value: 'Docker · Render · Postgres' },
    ],
    features: [
      {
        title: 'Clinic Overview Dashboard',
        description:
          'Surfaces daily clinic activity, revenue summaries, low-stock alerts, and upcoming appointments in one responsive command center.',
      },
      {
        title: 'Customers & Pet Records Registry',
        description:
          'Maintains structured owner profiles linked to individual pet records including species, breed, age, and visit history.',
      },
      {
        title: 'Appointments & Schedule Management',
        description:
          'Tracks upcoming veterinary consultations, treatment slots, and scheduling updates directly inside the clinic workflow.',
      },
      {
        title: 'Real-Time Inventory & Medicine Stock',
        description:
          'Organizes clinic medicines and supplies by category with automated stock movement logs to track restocks and usage accurately.',
      },
      {
        title: 'Payments, Invoices & Printable Receipts',
        description:
          'Creates itemized client invoices linked to clinic services and medicines, complete with an instant printable ReceiptModal.',
      },
      {
        title: 'Dockerized Production Pipeline & Tests',
        description:
          'Packaged with Docker (Nginx + Supervisord + PHP-FPM), Render Blueprint config, PostgreSQL migrations, and PHPUnit feature tests.',
      },
    ],
    techStack: [
      {
        category: 'Frontend',
        items: ['React 19', 'Inertia.js 3', 'Tailwind CSS 4', 'Vite 7', 'Lucide Icons'],
      },
      {
        category: 'Backend',
        items: ['Laravel 12', 'PHP 8.2', 'PHPUnit Feature Tests'],
      },
      {
        category: 'Database',
        items: ['PostgreSQL (Production)', 'SQLite (Local Dev)'],
      },
      {
        category: 'Integrations',
        items: ['Docker', 'Nginx & Supervisord', 'Render Blueprint Deployment'],
      },
    ],
    challenges: [
      {
        challenge:
          'Keeping medicine inventory quantities accurate whenever itemized invoices are created or adjusted at the front desk.',
        solution:
          'Paired InvoiceItem records with explicit StockMovement entries inside Laravel controllers so every billed supply item updates real-time stock with an audit trail.',
      },
      {
        challenge:
          'Shipping a full Laravel + React SPA seamlessly to containerized cloud hosting without separate frontend/backend CORS overhead.',
        solution:
          'Used Inertia.js 3 to unify Laravel routing with React 19 views inside a single Docker image running Nginx and PHP-FPM via Supervisord on Render.',
      },
    ],
    liveUrl: 'https://isidore-clinic.onrender.com',
    githubUrl: 'https://github.com/Kir205/Isidore',
  },
];
