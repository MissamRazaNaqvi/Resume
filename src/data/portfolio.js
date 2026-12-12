/**
 * Centralized portfolio data for Missam Naqvi.
 * Edit dates, URLs, or project details here without touching UI components.
 */

export const portfolioData = {
  personal: {
    logo: 'MN.',
    name: 'Missam Naqvi',
    roleLine: 'Software Developer · React.js · Next.js · MERN · AI',
    location: 'Ahmedabad, Gujarat, India',
    shortLocation: 'Ahmedabad, India',
    experienceSummary: '3 Years of Software Development Experience',
    experienceYearsLabel: '3 Years',
    availability: 'Open to immediate opportunities',
    heroAvailability: 'Open to opportunities',
    heroIntro: "HELLO, I'M MISSAM NAQVI",
    heroHeadingLine1: 'Building Digital Experiences',
    heroHeadingLine2: 'Through Code & Innovation.',
    heroDescription:
      'Software Developer specializing in React.js, Next.js, MERN stack, Magento 2 / Hyvä, and Gemini AI — crafting fast, scalable web products.',
    summary:
      'Software Developer with 3 years of experience building scalable, responsive, and performance-focused web applications across React.js, Next.js, MERN stack, Magento 2 / Hyvä, and Gemini API.',
    contact: {
      email: 'missamnaqvi.work@gmail.com',
      phone: '+91 9327142122',
      phoneHref: 'tel:+919327142122',
      location: 'Ahmedabad, Gujarat, India',
      portfolioLabel: 'missamnaqvi.tech',
      portfolioUrl: 'https://missamnaqvi.tech',
    },
    social: {
      github: 'https://github.com/MissamRazaNaqvi',
      linkedin: 'https://www.linkedin.com/in/missam-naqvi-32b2371b2/',
    },
    resumePdfUrl: '/Missam_Naqvi_Resume.pdf',
    // Drop your photo as src/assets/profile.jpg (or .png/.webp) OR set a path like '/missam.jpg' from public/
    profileImage: null,
    // Optional form submission endpoint (e.g., Formspree). While null, Contact uses a direct mailto fallback.
    contactFormEndpoint: null,
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],

  about: {
    heading: 'A Little About Me.',
    paragraphs: [
      'Over the past 3 years, I have focused on building clean, responsive, and maintainable web interfaces — from modular React.js and Next.js applications with REST APIs and multilingual support to Magento 2 and Hyvä e-commerce storefronts.',
      'Beyond frontend engineering, I build full-stack MERN applications and explore practical AI integrations with the Gemini API to turn complex workflows into intuitive products.',
    ],
    facts: [
      { label: 'Location', value: 'Ahmedabad, India' },
      { label: 'Availability', value: 'Open to immediate roles' },
      { label: 'Focus', value: 'Frontend, MERN & AI' },
    ],
  },

  experience: [
    {
      id: 'krish-technolabs',
      role: 'Software Developer',
      company: 'Krish TechnoLabs',
      location: 'Ahmedabad, India',
      type: 'Full-Time',
      // Add employment dates here when ready (e.g. '2023 – Present')
      period: '',
      responsibilities: [
        'Developed modern, responsive web interfaces using React.js, Next.js, JavaScript, and Magento 2.',
        'Built reusable UI component libraries and integrated REST APIs for dynamic content.',
        'Delivered multilingual web experiences with a focus on usability and frontend performance.',
      ],
    },
    {
      id: 'geen-saudi-arabia',
      role: 'React.js Developer',
      company: 'GEEN – Saudi Arabia',
      location: 'Client Project',
      type: 'Project',
      period: '',
      responsibilities: [
        'Built modular corporate interfaces in React.js, Next.js, Tailwind CSS, and Bootstrap.',
        'Implemented multilingual support, Redux Toolkit state management, and REST API rendering.',
      ],
    },
    {
      id: 'pulsar-measurement',
      role: 'Frontend Developer',
      company: 'Pulsar Measurement',
      location: 'Client Project',
      type: 'Project',
      period: '',
      responsibilities: [
        'Customized Magento 2 and Hyvä Theme templates, layouts, and Tailwind styling.',
        'Delivered responsive homepage, product catalogue, PDP, and industry-specific pages.',
      ],
    },
  ],

  skills: [
    {
      id: 'frontend',
      title: 'Frontend',
      items: [
        'React.js',
        'Next.js',
        'JavaScript ES6+',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Bootstrap',
        'Redux Toolkit',
      ],
    },
    {
      id: 'backend',
      title: 'Backend',
      items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
    },
    {
      id: 'database',
      title: 'Database',
      items: ['MongoDB', 'MySQL'],
    },
    {
      id: 'ai',
      title: 'AI & Integration',
      items: [
        'Gemini API',
        'AI Integration',
        'Prompt Engineering',
        'PDF Processing',
        'AI Analysis',
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Cloud',
      items: ['Git', 'GitHub', 'Postman', 'JIRA', 'AWS S3'],
    },
    {
      id: 'additional',
      title: 'E-Commerce & Web',
      items: ['Magento 2', 'Hyvä Theme', 'PHP', 'PWA Development'],
    },
  ],

  projects: [
    {
      id: 'resume-ai',
      title: 'ResumeAI – AI Resume Analysis Platform',
      category: 'Full-Stack & AI',
      description:
        'Analyzes uploaded PDF resumes against job descriptions using Gemini AI to deliver ATS scoring, skills gap analysis, personalized learning roadmaps, and interview preparation.',
      features: [
        'Resume PDF upload and parsing',
        'ATS score analysis',
        'Job description matching',
        'Skills gap analysis',
        'Personalized learning roadmap',
        'Project recommendations',
        'Interview preparation',
      ],
      technologies: [
        'React',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JWT',
        'Gemini API',
      ],
      liveDemoUrl: 'https://interview-ai-frontend-two-kohl.vercel.app/',
      backendUrl: 'https://interview-ai-backend-flax.vercel.app/',
      githubUrl: null,
      previewType: 'resume-ai',
      architectureNote:
        'React + Vite client communicating with a Node.js / Express REST API, JWT authentication, MongoDB persistence, PDF text extraction, and Gemini API analysis.',
    },
    {
      id: 'geen-corporate',
      title: 'GEEN Corporate Website',
      category: 'Corporate Web App',
      description:
        'Multilingual corporate web platform for a Saudi Arabian client featuring modular Next.js components, Redux Toolkit state, and dynamic REST API rendering.',
      features: [
        'Responsive corporate interfaces across breakpoints',
        'Reusable React.js & Next.js UI components',
        'Multilingual website support',
        'REST API integration for dynamic content',
        'Centralized Redux Toolkit state management',
        'Frontend performance optimization',
      ],
      technologies: [
        'React.js',
        'Next.js',
        'Tailwind CSS',
        'Bootstrap',
        'Redux Toolkit',
        'REST APIs',
      ],
      liveDemoUrl: 'https://geen.com.sa/ar',
      backendUrl: null,
      githubUrl: null,
      previewType: 'geen',
      architectureNote:
        'Built for a Saudi Arabian enterprise client with Next.js / React.js, Tailwind CSS, Bootstrap grid utilities, Redux Toolkit store, and multilingual content rendering.',
    },
    {
      id: 'pulsar-measurement',
      title: 'Pulsar Measurement',
      category: 'Magento 2 & Hyvä',
      description:
        'E-commerce storefront customization using Magento 2 and Hyvä Theme across product catalogues, product detail pages, homepage, and industry-specific landing pages.',
      features: [
        'Custom Hyvä templates, layouts, and components',
        'Responsive implementation aligned to UI designs',
        'Product catalogue and PDP customization',
        'Homepage and industry-specific pages',
        'Improved frontend presentation and rendering',
      ],
      technologies: [
        'Magento 2',
        'Hyvä',
        'PHP',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
      ],
      liveDemoUrl: 'https://pulsarmeasurement.com/',
      backendUrl: null,
      githubUrl: null,
      previewType: 'pulsar',
      architectureNote:
        'Magento 2 storefront built on the lightweight Hyvä Theme stack using PHP templates, Tailwind CSS utility styling, and modern JavaScript.',
    },
  ],

  services: [
    {
      id: 'frontend-dev',
      title: 'Frontend Development',
      description: 'Building responsive, scalable, and modern interfaces.',
    },
    {
      id: 'fullstack-dev',
      title: 'Full-Stack Development',
      description: 'Developing complete web applications using MERN technologies.',
    },
    {
      id: 'api-integration',
      title: 'API Integration',
      description: 'Connecting frontend applications with backend and third-party APIs.',
    },
    {
      id: 'ai-apps',
      title: 'AI-Powered Applications',
      description: 'Integrating AI APIs to build intelligent, practical products.',
    },
  ],

  contactSection: {
    headingLine1: 'Have a Project in Mind?',
    headingLine2: "Let's Build Something Great.",
    description:
      "I'm open to exciting opportunities, collaborations, and innovative projects.",
  },
};
