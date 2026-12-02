export type ExperienceRole = {
  title: string;
  period: string;
  highlights: string[];
};

export type Experience = {
  company: string;
  location?: string;
  workMode?: string;
  /** The present job: drawn with a filled volt dot on the timeline. */
  current?: boolean;
  roles: ExperienceRole[];
  technologies: string[];
  image?: string;
  link?: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  /** One line, used in the hero's product list. */
  tagline?: string;
  /** Other names people search for; used in structured data and llms.txt. */
  aka?: string[];
  /** Mono label at the top of the card, e.g. a domain or a version. */
  label?: string;
  description: string;
  tech: string[];
  /** Public repository. Leave empty for private work. */
  github?: string;
  /** Live site or preview. Leave empty when there is none. */
  demo?: string;
  /** npm package name; shows an install line and an npm link. */
  npm?: string;
  /** Any other public links, such as docs or a store listing. */
  links?: ProjectLink[];
};

export type HeroContent = {
  status: string;
  /** Rendered as: {lead} <strong>{focus}</strong> on <mark>{highlight}</mark>. */
  role: { lead: string; focus: string; highlight: string };
  location: string;
  bio: string;
};

export type SectionContent = {
  heading: string;
  description: string;
};

export type ContactContent = SectionContent;

export const heroContent: HeroContent = {
  status: 'Open to new opportunities',
  role: {
    lead: 'Senior Software Engineer building',
    focus: 'full-stack products',
    highlight: 'AWS serverless & AI agents',
  },
  location: 'Colombo, Sri Lanka',
  bio: 'Results-oriented Software Engineer with 4+ years of experience specializing in full-stack development, AWS serverless architecture, and AI agent integration.',
};

export const careerContent: SectionContent = {
  heading: 'Career & works',
  description: [
    'Proficient in JavaScript, TypeScript, and Python with deep expertise in Node.js, Next.js, React, and NestJS. Experienced in building production-grade AI-powered applications using Amazon Bedrock, LangChain, and Hugging Face models.',
    'Strong background in cloud-native development, WebRTC real-time communication, cross-platform desktop application development, and cost-effective serverless AWS deployments.',
  ].join(' '),
};

export const projectsContent: SectionContent = {
  heading: 'Projects & crafts',
  description:
    'Products I have built and shipped, platform work for clients, and open-source packages on npm.',
};

export const contactContent: ContactContent = {
  heading: 'Contact me',
  description:
    'Feel free to reach out to me for questions, inquiries, or collaborations. Open to new opportunities and challenges.',
};

export const experiences: Experience[] = [
  {
    company: 'Vega Innovations',
    location: 'Colombo, Sri Lanka',
    workMode: 'Hybrid',
    current: true,
    roles: [
      {
        title: 'Senior Software Engineer',
        period: 'Nov 2024 – Present',
        highlights: [
          'Leading architecture decisions for scalable, maintainable cloud-native solutions across AI and IoT product lines.',
          'Building remote device management software with secure terminal access, file management, and real-time system monitoring.',
          'Developing OCPP-compliant fast charger and home charger software on the device side using Node.js and TypeScript.',
          'Implementing a NestJS-based OCPP server to securely connect and manage EV chargers at scale.',
          'Cross-compiling a TypeScript codebase for Linux (Raspberry Pi, BuildRoot), Windows, and macOS deployments.',
        ],
      },
      {
        title: 'Software Engineer',
        period: 'Dec 2021 – Nov 2024',
        highlights: [
          'Built full-stack web applications using Next.js, React, Tailwind CSS, and AWS serverless services.',
          'Deployed AWS Amplify Gen2 apps with Cognito authentication, GraphQL APIs, Lambda functions, and CI/CD pipelines.',
          'Collaborated with a team of developers to build and test features for React-based web applications.',
          'Mentored junior developers and conducted code reviews to maintain code quality standards.',
        ],
      },
    ],
    technologies: [
      'Node.js',
      'TypeScript',
      'NestJS',
      'Next.js',
      'React',
      'AWS',
      'Bedrock',
      'WebRTC',
      'WebSocket',
      'OCPP 1.6',
      'Amplify Gen2',
      'GraphQL',
      'Cognito',
      'Tailwind CSS',
    ],
    link: 'https://github.com/LMJayasundara',
  },
  {
    company: 'Atlas Axillia Co. (Pvt) Ltd',
    location: 'Colombo, Sri Lanka',
    workMode: 'On-site',
    roles: [
      {
        title: 'IoT Developer Intern',
        period: 'Apr 2021 – Oct 2021',
        highlights: [
          'Developed an IoT interface to monitor and analyze production processes in real time.',
          'Built an AI-based system to detect and count damaged books, improving inventory accuracy.',
          'Integrated an AWS Cloud IoT platform with PLCs for centralized monitoring and control of industrial equipment.',
        ],
      },
    ],
    technologies: ['IoT', 'Python', 'Node.js', 'AWS IoT', 'PLC', 'Dashboards'],
    link: 'https://github.com/LMJayasundara',
  },
];

// Live products, linked to their sites.
export const products: Project[] = [
  {
    title: 'Clavda',
    aka: ['clavda.com', 'Clavda remote device management'],
    tagline: 'Remote control for every device, with zero open ports.',
    label: 'clavda.com',
    description:
      'Remote device management with a browser terminal, remote file explorer, node-based connection flows (CFlow) and OTA file and firmware pushes. Devices dial out, so it works behind NAT and firewalls with no port forwarding or VPN. Runs on Linux, Raspberry Pi, ESP32, Windows and macOS, with 600+ devices connected.',
    tech: [
      'Next.js',
      'NestJS',
      'WebSocket',
      'WebRTC',
      'AWS Amplify Gen2',
      'Cognito',
      'ECS',
      'ESP32 OTA',
      'MCP',
    ],
    demo: 'https://clavda.com',
    links: [{ label: 'Docs', href: 'https://clavda.com/docs' }],
  },
  {
    title: 'Clavda Bot',
    aka: ['ClavdaBot', 'bot.clavda.com'],
    tagline: 'Your Clavda devices in Telegram and WhatsApp.',
    label: 'bot.clavda.com',
    description:
      'A chat interface for Clavda: check device status, grab screenshots and ESP32 dashboard values, read log summaries and request reboots from Telegram or WhatsApp. Reboots need a confirmation code and admin approval, and access is scoped per site and per person.',
    tech: ['Telegram Bot API', 'WhatsApp Cloud API', 'MCP', 'Signed webhooks', 'Secrets Manager'],
    demo: 'https://bot.clavda.com',
  },
  {
    title: 'OpenPrompt',
    aka: ['Open Prompt', 'openprompt.tech'],
    tagline: 'Every prompt, kept with the code it changed.',
    label: 'openprompt.tech',
    description:
      'A desktop app and web workspace that captures the prompts sent to AI coding tools together with the code they changed, so a whole team shares one context. Includes push and pull for teams, an MCP server that gives agents project context, and Enhance for rewriting draft prompts. Works with Claude Code, Cursor, Codex, GitHub Copilot and Antigravity.',
    tech: ['Desktop app', 'MCP server', 'Claude Code', 'Cursor', 'Codex', 'GitHub Copilot'],
    demo: 'https://openprompt.tech',
    links: [{ label: 'Docs', href: 'https://openprompt.tech/docs' }],
  },
  {
    title: 'AI Pub',
    aka: ['AIPub', 'AI-Pub', 'aipub.io'],
    tagline: 'Find the right AI tools for what you are building.',
    label: 'aipub.io',
    description:
      'An AI tool finder: describe a project or paste a website URL and get curated tool recommendations, comparisons and community insights. Ships with a free Chrome extension for one-click prompt enhancing in ChatGPT, Claude, Gemini and more.',
    tech: ['Next.js', 'Chrome Extension', 'LLM recommendations'],
    demo: 'https://www.aipub.io',
    links: [
      {
        label: 'Chrome extension',
        href: 'https://chromewebstore.google.com/detail/pkhnehcndkcmkjbmkkndphgphhcgpdom',
      },
    ],
  },
];

// Client and platform work. These repositories are private, so there are no links.
export const projects: Project[] = [
  {
    title: 'AWS Amplify Gen2 Full-Stack Application Platform',
    description:
      'Architected and delivered scalable full-stack web applications on AWS Amplify Gen2 with Cognito-based authentication, Bedrock AI integration, S3 file management, and GraphQL APIs. Implemented serverless Lambda functions and configured CI/CD pipelines for isolated dev and prod environments.',
    tech: [
      'Next.js',
      'React',
      'Tailwind CSS',
      'shadcn/ui',
      'AWS Amplify Gen2',
      'Amazon Bedrock',
      'Cognito',
      'Lambda',
      'GraphQL',
      'S3',
      'Serverless',
    ],
  },
  {
    title: 'Multi-Modal AI Conversational Chatbot Suite',
    description:
      'Built a serverless AI chatbot platform supporting multi-regional model routing, voice interaction via LiveKit agents, and knowledge base–driven Q&A from uploaded PDF, DOCX, and text files. Enabled real-time voice conversations and document-grounded responses in a unified interface.',
    tech: [
      'Next.js',
      'React',
      'Python 3',
      'LangChain',
      'AWS Amplify Gen2',
      'Amazon Bedrock',
      'LiveKit',
      'Lambda',
      'S3',
      'Serverless',
    ],
  },
  {
    title: 'AWS Bedrock AgentCore Runtime & Memory Gateway',
    description:
      'Developed a custom serverless chatbot backend leveraging AWS Bedrock AgentCore runtime with persistent memory and gateway configuration, enabling stateful multi-turn AI conversations with low-latency serverless execution.',
    tech: ['Python 3', 'Amazon Bedrock', 'AWS AgentCore', 'AWS Lambda', 'Serverless'],
  },
  {
    title: 'Swagger-Integrated API-Aware AI Chatbot',
    description:
      'Created an AI chatbot capable of understanding custom Swagger/OpenAPI documentation and dynamically invoking defined API endpoints to answer user queries with live data. Deployed on a serverless AWS stack with Amplify Gen2 AI toolkit.',
    tech: [
      'Next.js',
      'React',
      'Python 3',
      'AWS Amplify Gen2 AI Toolkit',
      'Amazon Bedrock',
      'Lambda',
      'S3',
      'OpenAPI/Swagger',
      'Serverless',
    ],
  },
  {
    title: 'AI-Powered Interview Agent Platform',
    description:
      'Engineered an end-to-end interview automation platform that conducts real-time AI interviews via WebRTC and generates comprehensive structured candidate reports. Deployed on AWS with container-based and serverless services.',
    tech: [
      'Next.js',
      'Python 3',
      'WebRTC',
      'Amazon Bedrock',
      'AWS ECR',
      'ECS',
      'S3',
      'Lambda',
      'Serverless',
    ],
  },
  {
    title: 'Intelligent Automated Recruitment Platform',
    description:
      'Built a full-cycle recruitment automation system that parses uploaded CVs against job descriptions, generates AI-driven match scores, triggers automated candidate interviews, and populates a Kanban board to support manual hiring workflows.',
    tech: [
      'Next.js',
      'React',
      'Python 3',
      'LangChain',
      'Amazon Bedrock',
      'Lambda',
      'S3',
      'AWS Amplify Gen2',
      'Serverless',
    ],
  },
  {
    title: 'Custom Open-Source Text-to-Speech Engine for AI Agents',
    description:
      'Implemented a TTS pipeline integrating Hugging Face Supertone models with LiveKit for real-time voice synthesis, enabling AI agents to deliver natural-sounding speech responses via AWS Bedrock model orchestration.',
    tech: [
      'Python 3',
      'Hugging Face',
      'Supertone TTS',
      'LiveKit',
      'Amazon Bedrock',
      'AWS Lambda',
      'Serverless',
    ],
  },
  {
    title: 'Production-Grade Serverless Next.js Website with WAF & SEO',
    description:
      'Delivered a high-performance serverless website with AWS WAF security integration, domain configuration, Open Graph metadata, Google Search Console and Analytics instrumentation — ensuring enterprise-grade security and search visibility.',
    tech: [
      'Next.js',
      'React',
      'Tailwind CSS',
      'AWS Amplify Gen2',
      'AWS WAF',
      'CloudFront',
      'Google Analytics',
      'Open Graph',
      'Serverless',
    ],
  },
];

// Open-source packages published on npm (user: jayasundara).
export const packages: Project[] = [
  {
    title: 'cashcode-nodejs',
    label: 'v1.0.15',
    description:
      'Node.js driver for the CashCode MSM-3024 bill validator. An event-based API for device status, power, cassette and hold states, and the escrow, stack and return steps of accepting cash.',
    tech: ['Node.js', 'Serial', 'Hardware'],
    npm: 'cashcode-nodejs',
    github: 'https://github.com/LMJayasundara/cashcode_npm',
  },
  {
    title: 'random-nodejs',
    label: 'v1.0.9',
    description:
      'A small, flexible library for random numbers and strings: floats, booleans with a threshold, integers in a range, options, multiples, capitalised strings and words. Works in Node.js and the browser.',
    tech: ['JavaScript', 'Node.js', 'Browser'],
    npm: 'random-nodejs',
    github: 'https://github.com/LMJayasundara/random-nodejs',
  },
  {
    title: 'augment-nodejs',
    label: 'v1.0.1',
    description:
      'Image augmentation for machine learning in JavaScript, built on opencv4nodejs: blur, intensity, flip, grayscale, rotate, zoom, crop and padding for generating training data.',
    tech: ['Node.js', 'OpenCV', 'Machine learning'],
    npm: 'augment-nodejs',
    github: 'https://github.com/LMJayasundara/augment-nodejs',
  },
];
