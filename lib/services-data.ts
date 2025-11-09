export type Service = {
  slug: string;
  title: string;
  tagline: string;
  overview: string;
  icon?: string;
  features: string[];
  developmentProcess: Array<{ step: number; title: string; description: string }>;
  technologies: Array<{ category: string; name: string }>;
  deliverables: string[];
  timeline: string;
};

export function getAllServices(): Service[] {
  return [
    {
      slug: 'web-development',
      title: 'Web Development',
      tagline: 'Fast, modern web apps',
      overview: 'Building amazing websites using modern technologies.',
      icon: 'Code2',
      features: ['Responsive design', 'SEO friendly', 'Performance optimised'],
      developmentProcess: [
        {
          step: 1,
          title: 'Discovery & Planning',
          description: 'We begin by understanding your business, goals, and target audience. Through collaborative discussions, we define project requirements, timelines, and resources to create a roadmap for success.'
        },
        {
          step: 2,
          title: 'Design & Prototyping',
          description: 'Our design team creates wireframes and prototypes that reflect the user journey and interface flow. We focus on ensuring intuitive navigation and visually appealing design to engage users from the first interaction.'
        },
        {
          step: 3,
          title: 'Development & Coding',
          description: 'Once designs are approved, we start building the website using the latest technologies and frameworks like React, Node.js, and Laravel to ensure the website is responsive, secure, and high-performance.'
        },
        {
          step: 4,
          title: 'Testing & Quality Assurance',
          description: 'Our team rigorously tests the website across multiple devices and browsers to ensure optimal functionality. We address any bugs and optimize performance before the final launch.'
        },
        {
          step: 5,
          title: 'Launch & Deployment',
          description: 'After final approvals, we deploy the website to the live environment. Our team ensures smooth migration and scaling for minimal downtime and a successful launch.'
        },
        {
          step: 6,
          title: 'Post-Launch Support & Maintenance',
          description: 'After launch, we offer ongoing maintenance and support services to keep your website updated, secure, and running efficiently. We regularly monitor performance and provide enhancements as needed.'
        },
      ],
      technologies: [
        { category: 'Frontend', name: 'React' },
        { category: 'Frontend', name: 'Next.js' },
        { category: 'Backend', name: 'Node.js' },
        { category: 'DevOps', name: 'Vercel' },
      ],
      deliverables: ['Design files', 'Production-ready code', 'Documentation'],
      timeline: '4-8 weeks',
    },
    {
      slug: 'cloud-solutions',
      title: 'Cloud Solutions',
      tagline: 'Scalable and secure cloud platforms',
      overview: 'Design, migrate, and manage cloud infrastructure to improve scalability, reliability, and cost-effectiveness.',
      icon: 'Cloud',
      features: ['Cloud migration', 'Scalable architecture', 'Cost optimization', 'Security & compliance'],
      developmentProcess: [
        { step: 1, title: 'Assessment', description: 'Evaluate existing infrastructure, applications, and workloads to determine cloud readiness and migration strategy.' },
        { step: 2, title: 'Architecture & Design', description: 'Design a secure, scalable cloud architecture tailored to your performance and cost requirements.' },
        { step: 3, title: 'Migration & Implementation', description: 'Execute migration plans with minimal downtime, using best practices for data transfer and cutover.' },
        { step: 4, title: 'Optimization & Automation', description: 'Implement autoscaling, IaC (Infrastructure as Code), and cost-optimization practices.' },
        { step: 5, title: 'Monitoring & Support', description: 'Set up monitoring, alerting, and managed support for ongoing reliability and security.' },
      ],
      technologies: [
        { category: 'Cloud', name: 'AWS' },
        { category: 'Cloud', name: 'Azure' },
        { category: 'Cloud', name: 'Google Cloud' },
        { category: 'DevOps', name: 'Terraform' },
        { category: 'Monitoring', name: 'Prometheus' },
      ],
      deliverables: ['Migration plan', 'IaC templates', 'Operational runbook', 'Monitoring dashboard'],
      timeline: '4-12 weeks',
    },
    {
      slug: 'ai-ml',
      title: 'AI/ML Solutions',
      tagline: 'Intelligent systems and predictive models',
      overview: 'Build and deploy machine learning models and AI-driven features to automate processes and deliver insights.',
      icon: 'Brain',
      features: ['Data modelling', 'Predictive analytics', 'Model deployment', 'MLOps'],
      developmentProcess: [
        { step: 1, title: 'Data Discovery', description: 'Collect and analyze data sources to determine model feasibility and quality.' },
        { step: 2, title: 'Modelling & Training', description: 'Experiment with algorithms, train models, and validate performance.' },
        { step: 3, title: 'Deployment', description: 'Containerize and deploy models with scalable inference endpoints.' },
        { step: 4, title: 'Monitoring & Retraining', description: 'Monitor model drift and retrain as needed to maintain accuracy.' },
      ],
      technologies: [
        { category: 'ML', name: 'TensorFlow' },
        { category: 'ML', name: 'PyTorch' },
        { category: 'Data', name: 'Pandas' },
        { category: 'Deployment', name: 'Docker' },
      ],
      deliverables: ['Trained models', 'API endpoints', 'Model evaluation reports', 'Deployment scripts'],
      timeline: '6-16 weeks',
    },
    {
      slug: 'devops',
      title: 'DevOps & CI/CD',
      tagline: 'Automated pipeline and reliable releases',
      overview: 'Implement CI/CD pipelines, automation, and infrastructure-as-code to accelerate delivery and improve stability.',
      icon: 'Settings',
      features: ['CI/CD pipelines', 'Infrastructure as Code', 'Automated testing', 'Release management'],
      developmentProcess: [
        { step: 1, title: 'Current State Review', description: 'Audit existing processes and tools to identify gaps and opportunities.' },
        { step: 2, title: 'Pipeline Design', description: 'Design CI/CD pipelines with testing, linting, and security checks.' },
        { step: 3, title: 'Implementation', description: 'Implement pipelines, IaC, and automated deployments.' },
        { step: 4, title: 'Training & Handover', description: 'Train your team and provide documentation for self-sufficient operations.' },
      ],
      technologies: [
        { category: 'CI/CD', name: 'GitHub Actions' },
        { category: 'IaC', name: 'Terraform' },
        { category: 'Containers', name: 'Docker' },
        { category: 'Orchestration', name: 'Kubernetes' },
      ],
      deliverables: ['CI/CD pipelines', 'IaC modules', 'Deployment playbooks', 'Runbooks & training'],
      timeline: '4-10 weeks',
    },
    {
      slug: 'ui-ux-design',
      title: 'UI/UX Design',
      tagline: 'Human-centered product design',
      overview: 'Create intuitive interfaces and delightful experiences through research-led design and prototyping.',
      icon: 'Palette',
      features: ['User research', 'Wireframes & prototypes', 'Design systems', 'Accessibility'],
      developmentProcess: [
        { step: 1, title: 'Research', description: 'User interviews, market research, and stakeholder workshops to uncover needs.' },
        { step: 2, title: 'Wireframing', description: 'Low-fidelity wireframes to explore layout and user flows.' },
        { step: 3, title: 'High-fidelity Design', description: 'Pixel-perfect mocks and interactive prototypes.' },
        { step: 4, title: 'Design System', description: 'Create reusable components, tokens, and documentation for consistent UIs.' },
      ],
      technologies: [
        { category: 'Design', name: 'Figma' },
        { category: 'Prototyping', name: 'Framer' },
        { category: 'Handoff', name: 'Zeplin' },
      ],
      deliverables: ['User research report', 'Wireframes', 'Design files (Figma)', 'Design system'],
      timeline: '3-8 weeks',
    },
    {
      slug: 'ecommerce',
      title: 'E-commerce Solutions',
      tagline: 'End-to-end online store platforms',
      overview: 'Build secure, high-converting e-commerce platforms with payment integrations, product catalogs, and inventory systems.',
      icon: 'ShoppingCart',
      features: ['Payment integration', 'Catalog management', 'Performance optimisation', 'Conversion tracking'],
      developmentProcess: [
        { step: 1, title: 'Requirements & Strategy', description: 'Define product catalog, checkout flow, integrations, and KPIs.' },
        { step: 2, title: 'Platform Setup', description: 'Configure platform (custom or SaaS), payment gateways, and product structures.' },
        { step: 3, title: 'Integration & QA', description: 'Connect third-party services, implement tracking, and perform testing.' },
        { step: 4, title: 'Launch & Optimisation', description: 'Deploy the store and run conversion optimisation and performance tuning.' },
      ],
      technologies: [
        { category: 'Platform', name: 'Shopify' },
        { category: 'Platform', name: 'Magento' },
        { category: 'Custom', name: 'Headless Commerce (Next.js)' },
      ],
      deliverables: ['Store setup', 'Payment and shipping integration', 'Admin documentation', 'Analytics setup'],
      timeline: '6-14 weeks',
    },
    {
      slug: 'custom-software',
      title: 'Custom Software Development',
      tagline: 'Business-specific software solutions',
      overview: 'Deliver bespoke software tailored to unique business processes, integrations, and scale requirements.',
      icon: 'Boxes',
      features: ['System integration', 'Scalable architecture', 'Custom workflows', 'Dedicated support'],
      developmentProcess: [
        { step: 1, title: 'Discovery', description: 'Deep-dive into business processes to define functional and non-functional requirements.' },
        { step: 2, title: 'Architecture & Planning', description: 'Design modular architecture and implementation roadmap.' },
        { step: 3, title: 'Development', description: 'Iterative delivery of features with regular demos and feedback loops.' },
        { step: 4, title: 'Maintenance & Evolution', description: 'Ongoing support, enhancements, and scaling as your business grows.' },
      ],
      technologies: [
        { category: 'Backend', name: 'Node.js' },
        { category: 'Database', name: 'PostgreSQL' },
        { category: 'Frontend', name: 'React' },
      ],
      deliverables: ['Spec docs', 'Source code', 'APIs & integrations', 'Support plan'],
      timeline: '12-24 weeks (varies widely)',
    },
    {
      slug: 'consulting',
      title: 'IT Consulting',
      tagline: 'Expert advisory for technology decisions',
      overview: 'Provide strategic guidance on technology selection, architecture, and digital transformation initiatives.',
      icon: 'Users',
      features: ['Technology strategy', 'Architecture reviews', 'Cost-benefit analysis', 'Roadmapping'],
      developmentProcess: [
        { step: 1, title: 'Assessment', description: 'Analyze current systems, risk, and business goals.' },
        { step: 2, title: 'Recommendations', description: 'Deliver prioritized recommendations and migration plans.' },
        { step: 3, title: 'Implementation Support', description: 'Help execute plans or support internal teams during rollouts.' },
      ],
      technologies: [
        { category: 'Advisory', name: 'Cloud Architecture' },
        { category: 'Advisory', name: 'Software Modernization' },
      ],
      deliverables: ['Assessment report', 'Roadmap', 'Implementation plan'],
      timeline: '2-6 weeks',
    },
    {
      slug: 'maintenance',
      title: 'Maintenance & Support',
      tagline: 'Reliable ongoing maintenance',
      overview: 'Offer SLAs, security patches, backups, and performance monitoring to keep systems healthy and secure.',
      icon: 'Wrench',
      features: ['24/7 monitoring', 'Security patches', 'Backup & restore', 'Performance tuning'],
      developmentProcess: [
        { step: 1, title: 'Onboarding', description: 'Audit existing systems and agree on SLAs and support processes.' },
        { step: 2, title: 'Monitoring & Alerting', description: 'Set up monitoring and incident response workflows.' },
        { step: 3, title: 'Regular Maintenance', description: 'Apply patches, run health checks, and perform optimizations.' },
      ],
      technologies: [
        { category: 'Monitoring', name: 'Datadog' },
        { category: 'Backup', name: 'AWS Backup' },
      ],
      deliverables: ['SLA agreement', 'Incident reports', 'Maintenance logs'],
      timeline: 'Ongoing (monthly retainer)',
    },
    {
      slug: 'mobile-development',
      title: 'Mobile App Development',
      tagline: 'iOS and Android apps',
      overview: 'Creating mobile apps for iOS and Android.',
      icon: 'Smartphone',
      features: ['Cross-platform', 'Native performance', 'Push notifications'],
      developmentProcess: [
        {
          step: 1,
          title: 'Discovery & Planning',
          description: 'We begin by understanding your business, goals, and target audience. Through collaborative discussions, we define project requirements, timelines, and resources to create a roadmap for success.'
        },
        {
          step: 2,
          title: 'Design & Prototyping',
          description: 'Our design team creates wireframes and prototypes that reflect the user journey and interface flow. We focus on ensuring intuitive navigation and visually appealing design to engage users from the first interaction.'
        },
        {
          step: 3,
          title: 'Development & Coding',
          description: 'Once designs are approved, we start building the mobile app using cross-platform frameworks to ensure the app is responsive, secure, and high-performance.'
        },
        {
          step: 4,
          title: 'Testing & Quality Assurance',
          description: 'Our team rigorously tests the app across multiple devices and operating systems to ensure optimal functionality. We address any bugs and optimize performance before the final launch.'
        },
        {
          step: 5,
          title: 'Launch & Deployment',
          description: 'After final approvals, we deploy the app to app stores. Our team ensures smooth submission and approval process for a successful launch.'
        },
        {
          step: 6,
          title: 'Post-Launch Support & Maintenance',
          description: 'After launch, we offer ongoing maintenance and support services to keep your app updated, secure, and running efficiently. We regularly monitor performance and provide enhancements as needed.'
        },
      ],
      technologies: [
        { category: 'Mobile', name: 'React Native' },
        { category: 'Mobile', name: 'Flutter' },
        { category: 'Backend', name: 'Firebase' },
      ],
      deliverables: ['App bundle', 'Source code', 'Store listings'],
      timeline: '8-16 weeks',
    },
  ];
}

export function getServiceBySlug(slug: string): Service | undefined {
  return getAllServices().find((s) => s.slug === slug);
}
