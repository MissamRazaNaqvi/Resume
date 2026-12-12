/**
 * Centralized portfolio data for Missam Naqvi.
 * Edit dates, URLs, or project details here without touching UI components.
 */

export const portfolioData = {
  personal: {
    logo: 'MN.',
    name: 'Missam Naqvi',
    roleLine: 'Software Developer | React.js | Next.js | MERN Stack | AI',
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
      "I'm a Software Developer specializing in React.js, Next.js, and modern web technologies. I build scalable web applications, intuitive user experiences, and AI-powered solutions.",
    heroTags: [
      'React.js',
      'Next.js',
      'MERN Stack',
      'Gemini API',
      'Magento 2 / Hyvä',
    ],
    summary:
      'Software Developer with 3 years of experience building scalable, responsive, and performance-focused web applications. Experienced in React.js, Next.js, JavaScript, modern frontend architecture, REST API integration, reusable components, multilingual applications, and frontend optimization. Also experienced in Magento 2 and Hyvä frontend development, MERN stack applications, and AI-powered solutions using Gemini API.',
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
    // Place an actual PDF in /public (e.g., '/Missam_Naqvi_Resume.pdf') to enable direct PDF download.
    // While null, the button opens a structured print-to-PDF Resume Preview modal.
    resumePdfUrl: '/Missam_Naqvi_Resume.pdf',
    // Drop your photo as src/assets/profile.jpg (or .png/.webp) OR set a path like '/Missam_Naqvi.jpg' from public/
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
      "I'm a Software Developer with 3 years of experience creating modern, responsive, and user-focused web applications.",
      'My experience includes frontend development with React.js and Next.js, building reusable components, integrating REST APIs, optimizing performance, and developing multilingual interfaces.',
      "I've also worked with Magento 2 and Hyvä frontend development and built full-stack applications using the MERN stack.",
      "I'm particularly interested in AI-powered applications and combining modern web technologies with intelligent systems to solve real-world problems.",
    ],
    highlights: [
      {
        label: 'Experience',
        value: '3 Years',
        detail: 'Production web & frontend engineering',
      },
      {
        label: 'Core Stack',
        value: 'React & Next.js',
        detail: 'MERN architecture & REST APIs',
      },
      {
        label: 'E-Commerce',
        value: 'Magento 2 / Hyvä',
        detail: 'Storefronts, catalogs & responsive UI',
      },
      {
        label: 'AI Solutions',
        value: 'Gemini API',
        detail: 'PDF parsing & intelligent workflows',
      },
    ],
  },

  experience: [
    {
      id: 'krish-technolabs',
      role: 'Software Developer',
      company: 'Krish TechnoLabs',
      location: 'Ahmedabad, India',
      type: 'Full-Time Role',
      // Add employment dates here when ready (e.g. '2023 – Present')
      period: '',
      technologies: ['React.js', 'Next.js', 'JavaScript', 'Magento 2', 'REST APIs'],
      responsibilities: [
        'Developed modern web application interfaces.',
        'Worked with React.js, JavaScript, Next.js, and Magento 2.',
        'Built reusable frontend components.',
        'Integrated REST APIs.',
        'Developed responsive and multilingual interfaces.',
        'Improved frontend usability and performance.',
      ],
    },
    {
      id: 'geen-saudi-arabia',
      role: 'React.js Developer',
      company: 'GEEN – Saudi Arabia',
      location: 'Client Project',
      type: 'Project Engagement',
      // Add project dates here when ready
      period: '',
      technologies: [
        'React.js',
        'Next.js',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Bootstrap',
        'Redux Toolkit',
        'REST APIs',
      ],
      responsibilities: [
        'Developed responsive corporate website interfaces using React.js, Next.js, JavaScript, HTML5, CSS3, and Tailwind CSS.',
        'Built reusable and modular UI components.',
        'Implemented responsive layouts using Tailwind CSS and Bootstrap.',
        'Integrated REST APIs for dynamic content rendering.',
        'Implemented multilingual website support.',
        'Applied frontend performance optimization.',
        'Used Redux Toolkit for centralized state management.',
      ],
    },
    {
      id: 'pulsar-measurement',
      role: 'Frontend Developer',
      company: 'Pulsar Measurement',
      location: 'Client Project',
      type: 'Project Engagement',
      // Add project dates here when ready
      period: '',
      technologies: [
        'Magento 2',
        'Hyvä Theme',
        'PHP',
        'HTML5',
        'CSS3',
        'JavaScript',
        'Tailwind CSS',
      ],
      responsibilities: [
        'Developed website frontend using Magento 2 and Hyvä.',
        'Customized Hyvä templates, layouts, components, and styling.',
        'Implemented responsive pages based on UI designs.',
        'Worked on product catalogues, product detail pages, homepage, and industry-specific pages.',
        'Improved frontend presentation and rendering.',
      ],
    },
  ],

  skills: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      subtitle: 'Modern UI architecture, state management & responsive styling',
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
      title: 'Backend Development',
      subtitle: 'Server-side APIs, middleware & stateless authentication',
      items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
    },
    {
      id: 'database',
      title: 'Database',
      subtitle: 'Relational and document data modeling',
      items: ['MongoDB', 'MySQL'],
    },
    {
      id: 'ai',
      title: 'AI & Integration',
      subtitle: 'LLM workflows, document parsing & structured insights',
      items: [
        'Gemini API',
        'AI Application Integration',
        'Prompt Engineering',
        'PDF Processing',
        'AI-powered Analysis',
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      subtitle: 'Version control, API testing, cloud storage & delivery',
      items: ['Git', 'GitHub', 'Postman', 'JIRA', 'AWS S3'],
    },
    {
      id: 'additional',
      title: 'Additional Experience',
      subtitle: 'Enterprise e-commerce theming & progressive web capabilities',
      items: ['Magento 2', 'Hyvä Theme', 'PHP', 'PWA Development'],
    },
  ],

  projects: [
    {
      id: 'resume-ai',
      title: 'ResumeAI – AI-Powered Resume Analysis Platform',
      category: 'Full-Stack & AI Application',
      description:
        'An AI-powered platform that analyzes resumes against job descriptions and provides actionable career insights.',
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
      category: 'Corporate Web Application',
      description:
        'Corporate website frontend development for a Saudi Arabian client featuring modular UI components, multilingual support, Redux Toolkit state management, and dynamic REST API integration.',
      features: [
        'Responsive corporate interfaces across breakpoints',
        'Reusable and modular React.js & Next.js UI components',
        'Multilingual website support',
        'REST API integration for dynamic content rendering',
        'Centralized state management with Redux Toolkit',
        'Frontend performance optimization',
      ],
      technologies: [
        'React.js',
        'Next.js',
        'JavaScript',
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
      category: 'Magento 2 & Hyvä E-Commerce',
      description:
        'Frontend development and customization of an e-commerce website using Magento 2 and Hyvä across product catalogues, product detail pages, homepage, and industry-specific pages.',
      features: [
        'Custom Hyvä templates, layouts, and UI components',
        'Responsive implementation aligned to UI designs',
        'Product catalogue and product detail page (PDP) customization',
        'Homepage and industry-specific landing pages',
        'Improved frontend presentation and rendering speed',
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
      tags: ['React.js', 'Next.js', 'Tailwind CSS'],
    },
    {
      id: 'fullstack-dev',
      title: 'Full-Stack Development',
      description: 'Developing complete web applications using MERN technologies.',
      tags: ['MongoDB', 'Express.js', 'Node.js'],
    },
    {
      id: 'api-integration',
      title: 'API Integration',
      description: 'Connecting frontend applications with backend services and third-party APIs.',
      tags: ['REST APIs', 'JWT', 'Redux Toolkit'],
    },
    {
      id: 'ai-apps',
      title: 'AI-Powered Applications',
      description: 'Integrating AI APIs to build intelligent and useful applications.',
      tags: ['Gemini API', 'PDF Parsing', 'Prompting'],
    },
  ],

  contactSection: {
    headingLine1: 'Have a Project in Mind?',
    headingLine2: "Let's Build Something Great.",
    description:
      "I'm open to exciting opportunities, collaborations, and innovative projects.",
  },
};
