export const TECH_STACK = [
  {
    id: 'react',
    name: 'React 19',
    category: 'Frontend',
    icon: 'Atom',
    color: '#00d8ff',
    bgGradient: 'from-cyan-500/20 to-blue-600/20',
    description: 'Ultra-fast Single Page Applications & dynamic dashboards with modern state management, motion animations, and responsive micro-interactions.',
    highlights: ['React Server & Client Components', 'Custom Hooks & Context Engine', 'Tailwind CSS & Framer Motion', '100/100 Lighthouse Performance'],
    proficiency: 98
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    icon: 'Server',
    color: '#68a063',
    bgGradient: 'from-emerald-500/20 to-green-700/20',
    description: 'High-throughput asynchronous JavaScript runtime capable of handling thousands of concurrent client requests with minimal latency.',
    highlights: ['Asynchronous Non-blocking I/O', 'Streaming & Microservices', 'Process Clustering & Scaling', 'Security & Env Configs'],
    proficiency: 95
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'Backend',
    icon: 'Cpu',
    color: '#ffffff',
    bgGradient: 'from-slate-500/20 to-slate-800/20',
    description: 'Robust RESTful API architecture with modular routing, JWT authentication, rate limiting, and seamless middleware integration.',
    highlights: ['RESTful Endpoint Architecture', 'Custom Middleware & Auth Guards', 'Rate Limiting & CORS Policies', 'Comprehensive OpenAPI Docs'],
    proficiency: 96
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Cloud',
    icon: 'Flame',
    color: '#ffca28',
    bgGradient: 'from-amber-500/20 to-orange-600/20',
    description: 'Serverless backend suite with Firestore real-time synchronization, Firebase Authentication, Storage, and Cloud Functions.',
    highlights: ['Firestore Document Database', 'Firebase Auth (OAuth, Email)', 'Real-time WebSocket Listeners', 'Security Rules & Cloud Functions'],
    proficiency: 92
  },
  {
    id: 'mssql',
    name: 'MS SQL Server',
    category: 'Database',
    icon: 'Database',
    color: '#cc292b',
    bgGradient: 'from-red-600/20 to-rose-700/20',
    description: 'Enterprise relational database design, Stored Procedures, complex ACID-compliant transactions, indexing optimization, and SQL analytics.',
    highlights: ['Relational Schema & Foreign Keys', 'High-Performance Stored Procedures', 'Indexing & Query Optimization', 'ACID Compliance & Multi-table Joins'],
    proficiency: 90
  }
];

export const SERVICE_PACKAGES = [
  {
    id: 'pkg-frontend',
    title: 'Modern React Frontend',
    tagline: 'High-converting, responsive 3D web applications',
    basePrice: 650,
    deliveryDays: 4,
    featuredStack: ['react'],
    features: [
      'Pixel-perfect responsive React UI',
      'Interactive 3D / WebGL motion background',
      'Tailwind CSS & dark/light theme options',
      'Mobile-optimized touch controls',
      'SEO & performance optimization',
      'Source code with full documentation'
    ],
    idealFor: 'Startups, portfolios, landing pages, & product showcases'
  },
  {
    id: 'pkg-fullstack',
    title: 'Fullstack Web Application',
    tagline: 'End-to-end React + Node.js + Express + Firebase',
    basePrice: 1450,
    deliveryDays: 9,
    featuredStack: ['react', 'nodejs', 'express', 'firebase'],
    popular: true,
    features: [
      'Complete React SPA + Express API Backend',
      'Firebase Firestore & Authentication',
      'User Auth (Login, Signup, Role permissions)',
      'Real-time data synchronization',
      'Admin control panel & analytics view',
      'API rate-limiting & security headers',
      '1 Month free post-launch support'
    ],
    idealFor: 'SaaS platforms, client portals, marketplaces, & web tools'
  },
  {
    id: 'pkg-enterprise',
    title: 'Enterprise SQL System',
    tagline: 'React + Node.js Express + MS SQL Database Architecture',
    basePrice: 2400,
    deliveryDays: 14,
    featuredStack: ['react', 'nodejs', 'express', 'mssql'],
    features: [
      'Complex Relational MS SQL Database Schema',
      'Optimized Stored Procedures & Multi-table Joins',
      'Express REST API with JWT Auth',
      'Enterprise React Dashboard with Data Tables',
      'Export to CSV/PDF & Report Generators',
      'Custom Order/Work Order Management Engine',
      'Database Backup & Migration Scripts'
    ],
    idealFor: 'Enterprise software, internal business tools, & SQL workflows'
  }
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Apex Analytics Dashboard',
    category: 'Enterprise SaaS',
    description: 'A real-time financial tracking platform built with React, Node.js, Express, and MS SQL for storing multi-million transaction records with sub-second queries.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    stack: ['react', 'nodejs', 'express', 'mssql'],
    metrics: {
      performance: 99,
      completionTime: '12 Days',
      database: 'MS SQL Server'
    }
  },
  {
    id: 'proj-2',
    title: 'Nexus Sync Collaboration Hub',
    category: 'Real-time Web App',
    description: 'Collaborative project workspace featuring Firestore real-time listeners, instant chat, task boards, and Firebase Authentication.',
    image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80',
    stack: ['react', 'firebase', 'nodejs'],
    metrics: {
      performance: 100,
      completionTime: '7 Days',
      database: 'Firebase Firestore'
    }
  },
  {
    id: 'proj-3',
    title: 'Veloce 3D E-Commerce Platform',
    category: '3D Web Experience',
    description: 'Interactive product visualizer with Three.js 3D model customizer, Express cart API, and custom ordering workflow.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    stack: ['react', 'express', 'nodejs'],
    metrics: {
      performance: 98,
      completionTime: '10 Days',
      database: 'Express REST'
    }
  }
];

export const FAQS = [
  {
    q: 'How do client orders and project details work?',
    a: 'You can submit your project specs directly through the "Place Order" button. You will receive an instant Order ID to track your order stage from review to deployment.'
  },
  {
    q: 'Can I choose between Firebase and MS SQL Server?',
    a: 'Yes! For fast real-time collaborative applications, Firebase is ideal. For structured enterprise relational databases, Stored Procedures, and complex reporting, MS SQL Server is the perfect choice.'
  },
  {
    q: 'Are the 3D graphics optimized for mobile devices?',
    a: 'Absolutely. The 3D WebGL background is rendered on a hardware-accelerated canvas with adaptive polygon counts, zero-lag frame throttling, and a 1-click Performance Mode option.'
  },
  {
    q: 'What is the standard turnaround time for custom web development?',
    a: 'Small React components take 2-4 days, fullstack Firebase/Express apps take 7-10 days, and complex MS SQL enterprise platforms take 12-16 days.'
  }
];
