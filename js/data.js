'use strict';

(function (global) {
  const PORTFOLIO_DATA = {
    profile: {
      name: 'Josphat Omondi',
      initials: 'JO',
      title: 'Software Engineering | AI & Machine Learning | Generative AI & LLM Evaluation',
      phone: '0786469801',
      phoneHref: 'tel:+254786469801',
      email: 'omondijosephat431@gmail.com',
      university: 'Kirinyaga University',
      degree: 'B.Sc. in Software Engineering (2024 – Present)',
    },

    projects: [
      {
        id: 'enterprise-finance',
        title: 'Enterprise Finance Management System',
        role: 'Lead Developer',
        category: 'full-stack',
        categoryLabel: 'Full-Stack System',
        featured: true,
        summary:
          'Full-stack finance platform built for multi-currency transaction logging, ledger reconciliation, and structured financial reporting.',
        architectureNotes: [
          'Designed relational schemas to record multi-currency entries cleanly alongside consistent reporting queries.',
          'Structured backend API endpoints and frontend workflows to keep transaction logging predictable and auditable.',
          'Deployed and verified as a live production web service on Render.',
        ],
        stack: ['JavaScript (ES6+)', 'Node.js', 'Express.js', 'SQL / PostgreSQL', 'REST APIs', 'Render'],
        liveUrl: 'https://finance-jtmt.onrender.com/',
        liveLabel: 'finance-jtmt.onrender.com',
      },
      {
        id: 'crime-hotspot',
        title: 'Crime Hotspot Detection System',
        role: 'Team Lead',
        category: 'ml',
        categoryLabel: 'Machine Learning & Geospatial',
        featured: true,
        summary:
          'Geospatial analysis and unsupervised ML clustering pipeline using K-Means and DBSCAN to identify and map high-density crime zones in Streamlit.',
        architectureNotes: [
          'Prepared and cleaned spatial datasets using Pandas and NumPy prior to clustering.',
          'Evaluated K-Means centroid partitioning alongside DBSCAN density-based clustering to surface irregular hotspot boundaries and noise points.',
          'Delivered an interactive Streamlit web interface allowing exploratory filtering of identified clusters.',
        ],
        stack: ['Python', 'Scikit-learn', 'K-Means', 'DBSCAN', 'Pandas', 'NumPy', 'Streamlit'],
        liveUrl: null,
        liveLabel: null,
      },
      {
        id: 'quantora-technologies',
        title: 'Quantora Technologies Corporate Website',
        role: 'Web Engineer',
        category: 'web',
        categoryLabel: 'Web Platform',
        featured: false,
        summary:
          'High-performance corporate web platform engineered with dynamic content delivery, clean responsive layouts, and fast page loads.',
        architectureNotes: [
          'Built structured, responsive layouts adaptable across desktop, tablet, and mobile viewports.',
          'Integrated dynamic content sections tailored to corporate service communication and client navigation.',
        ],
        stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Responsive UI', 'Dynamic Content'],
        liveUrl: 'https://dev.plankraftinternational.com/',
        liveLabel: 'dev.plankraftinternational.com',
      },
      {
        id: 'adah-foundation',
        title: 'Adah Foundation Web Application',
        role: 'Project Lead',
        category: 'web',
        categoryLabel: 'Web Platform',
        featured: false,
        summary:
          'Responsive organizational web application featuring accessible UI components and clear program navigation, hosted on Netlify.',
        architectureNotes: [
          'Coordinated component design and layout hierarchy to support clear mission storytelling on mobile and desktop.',
          'Configured continuous static deployment and production hosting via Netlify.',
        ],
        stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'UI Components', 'Netlify'],
        liveUrl: 'https://adahfoundation.netlify.app/',
        liveLabel: 'adahfoundation.netlify.app',
      },
      {
        id: 'iris-classification',
        title: 'Iris Flower Classification Platform',
        role: 'ML Developer',
        category: 'ml',
        categoryLabel: 'Supervised ML',
        featured: false,
        summary:
          'Supervised machine learning classifier built with Scikit-learn and paired with a real-time prediction interface for botanical feature inputs.',
        architectureNotes: [
          'Trained and evaluated supervised classification models using Scikit-learn.',
          'Connected the trained model to a real-time inference interface for immediate feature-based species prediction.',
        ],
        stack: ['Python', 'Scikit-learn', 'Classification', 'Model Evaluation', 'Web Interface'],
        liveUrl: null,
        liveLabel: null,
      },
    ],

    experiences: [
      {
        id: 'kemri',
        organization: 'Kenya Medical Research Institute (KEMRI) – CGHR',
        shortName: 'KEMRI CGHR',
        role: 'Software Engineering Intern & Team Lead',
        type: 'Industrial Attachment',
        period: 'May 2026 – August 2026',
        duration: '14 Weeks',
        location: 'Kisian, Kisumu County',
        summary:
          'Directed a cohort of junior engineering interns and student developers building research data portals, analytical Python pipelines, and ML prototypes.',
        responsibilities: [
          'Directed a cohort of junior engineering interns and student developers, coordinating daily stand-ups and task allocation for research data portals.',
          'Supported the development and enhancement of web-based solutions using front-end and back-end technologies.',
          'Built responsive user interfaces and structured page layouts for organizational and institutional applications.',
          'Utilized Python libraries including Pandas and NumPy for complex data preparation, cleaning, exploration, and statistical analysis.',
          'Applied machine-learning concepts to classification and clustering projects and optimized relational SQL database queries.',
        ],
        tools: ['Python', 'Pandas', 'NumPy', 'SQL Optimization', 'Classification & Clustering', 'Responsive Web UI'],
      },
      {
        id: 'safaricom',
        organization: 'Safaricom PLC',
        shortName: 'Safaricom PLC',
        role: 'Software & Cloud Solutions Engineering Intern / Squad Lead',
        type: 'Industrial Attachment',
        period: 'September 2025 – December 2025',
        duration: '14 Weeks',
        location: 'Nairobi, Kenya',
        summary:
          'Led a multidisciplinary feature team delivering internal developer tooling, telemetry data preparation scripts, and operational React dashboards.',
        responsibilities: [
          'Led a multidisciplinary feature team responsible for building internal developer tools and microservices integration modules.',
          'Assisted in implementing automated data preparation scripts using Python and Pandas for telemetry data processing.',
          'Built interactive dashboards for operational performance metrics using React.js and RESTful services.',
          'Managed sprint deliverables, code review protocols, and continuous integration pipelines leveraging Docker workflows.',
        ],
        tools: ['React.js', 'RESTful Services', 'Python', 'Pandas', 'Docker Workflows', 'Agile & Code Review'],
      },
      {
        id: 'cellulant',
        organization: 'Cellulant Kenya',
        shortName: 'Cellulant Kenya',
        role: 'Fintech Software Engineering Intern / Project Lead',
        type: 'Industrial Attachment',
        period: 'January 2025 – April 2025',
        duration: '14 Weeks',
        location: 'Nairobi, Kenya',
        summary:
          'Headed an engineering student pod building backend API modules, PostgreSQL transactional schemas, and merchant portal interfaces for payment gateways.',
        responsibilities: [
          'Headed the engineering student pod collaborating with cross-functional teams to build backend API components for digital payment gateways.',
          'Integrated transactional database schemas using PostgreSQL and optimized SQL queries for rapid transaction processing.',
          'Designed clean, accessible UI components for merchant management portals using modern HTML5, CSS3, and JavaScript frameworks.',
        ],
        tools: ['PostgreSQL', 'SQL Query Optimization', 'Backend REST APIs', 'HTML5', 'CSS3', 'JavaScript'],
      },
    ],

    capabilities: [
      {
        id: 'leadership',
        index: '01',
        category: 'Team Leadership',
        skills: [
          'Cross-functional leadership',
          'Agile sprint planning',
          'Technical mentoring',
          'Project scoping',
          'Code review governance',
          'Milestone tracking',
        ],
        context:
          'Applied across all three 14-week industrial attachments (KEMRI CGHR cohort lead, Safaricom PLC squad lead, Cellulant Kenya pod lead) as well as team lead on Kirinyaga University projects and the CSK Hackathon.',
      },
      {
        id: 'software',
        index: '02',
        category: 'Software Engineering',
        skills: [
          'Python',
          'JavaScript (ES6+)',
          'HTML5 & CSS3',
          'React.js',
          'Node.js & Express.js',
          'PHP',
          'REST APIs',
          'Responsive web development',
          'Debugging & testing',
        ],
        context:
          'Used to deliver production web applications including the Enterprise Finance Management System, Quantora Technologies corporate platform, Adah Foundation portal, and internal operational dashboards.',
      },
      {
        id: 'genai',
        index: '03',
        category: 'Generative AI & LLMs',
        skills: [
          'Generative AI concepts',
          'Large Language Models (LLMs)',
          'Prompt evaluation',
          'AI response review',
          'Instruction-following assessment',
          'Factuality checks',
        ],
        context:
          'Focused on structured assessment of model outputs against explicit rubrics, verifying factual accuracy, constraint adherence, and instruction-following reliability.',
      },
      {
        id: 'annotation',
        index: '04',
        category: 'AI Training & Annotation',
        skills: [
          'Data annotation',
          'Data labelling',
          'Text classification',
          'Content categorisation',
          'Guideline-based review',
          'Data quality checks',
        ],
        context:
          'Grounded in disciplined taxonomy application, inter-annotation consistency checks, and clean dataset curation for downstream supervised training and evaluation.',
      },
      {
        id: 'ml',
        index: '05',
        category: 'AI & Machine Learning',
        skills: [
          'Scikit-learn',
          'TensorFlow',
          'PyTorch',
          'Classification',
          'Clustering (K-Means, DBSCAN)',
          'Model evaluation concepts',
          'Streamlit dashboards',
        ],
        context:
          'Applied in the Crime Hotspot Detection System (K-Means & DBSCAN), Iris Flower Classification Platform (Scikit-learn), and research ML tasks at KEMRI CGHR.',
      },
      {
        id: 'datascience',
        index: '06',
        category: 'Data Science & Analysis',
        skills: [
          'Pandas',
          'NumPy',
          'Exploratory data analysis (EDA)',
          'Data cleaning',
          'Data visualisation',
          'Dataset preparation & interpretation',
        ],
        context:
          'Used extensively at KEMRI CGHR for research data preparation and statistical exploration, and at Safaricom PLC for automated telemetry data processing scripts.',
      },
      {
        id: 'databases',
        index: '07',
        category: 'Databases & Cloud',
        skills: [
          'PostgreSQL',
          'MySQL',
          'MongoDB',
          'SQLite',
          'Supabase',
          'Database design',
          'SQL query optimisation',
          'RESTful architecture',
        ],
        context:
          'Backed transactional payment schemas at Cellulant Kenya, research query tuning at KEMRI CGHR, and multi-currency ledger persistence in the Enterprise Finance Management System.',
      },
      {
        id: 'tools',
        index: '08',
        category: 'Tools & Platforms',
        skills: [
          'VS Code',
          'Jupyter Notebook',
          'Netlify',
          'Render',
          'Replit',
          'Docker (basic)',
        ],
        context:
          'Day-to-day engineering workflow covering local development, notebook-based data exploration, containerized CI workflows, and production deployments on Netlify and Render.',
      },
    ],
  };

  global.PORTFOLIO_DATA = PORTFOLIO_DATA;
})(window);
