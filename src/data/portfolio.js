export const profile = {
  name: 'Aaryan Kandiah',
  eyebrow: 'AI engineer · software builder · Singapore',
  headline: 'I build AI systems and software for messy, real-world problems.',
  introduction:
    'I build agentic AI, backend services, and full-stack applications that turn complex workflows into reliable software. I like working close to users and solving the problems behind the requirements.',
  email: 'aaryan.kandiah@u.nus.edu',
  location: 'Singapore',
  github: 'https://github.com/Aaryan126',
  linkedin: 'https://www.linkedin.com/in/aaryan-kandiah/',
  resumePdf: '/Aaryan_Kandiah_Resume.pdf',
  resumeFileName: 'Aaryan_Kandiah_Resume.pdf',
  availability: 'Open to 2027 internships and full-time opportunities',
}

export const projects = [
  {
    slug: 'boldr-signaldesk',
    title: 'BOLDR SignalDesk',
    kicker: 'Applied AI · Workflow automation',
    subtitle: 'Building reliable AI-assisted customer support',
    image: '/projects/boldr-signaldesk-echelon.webp',
    imagePosition: 'center 42%',
    featured: true,
    year: '2026',
    role: 'AI workflow architecture and full-stack development',
    timeline: 'AI Workflow Competition · Echelon Singapore',
    outcome: '1st place · selected from 147 builders · $16,000 in prizes and credits',
    summary:
      'An approval-first customer-intelligence workflow that drafts replies, blocks unsupported claims, captures knowledge gaps, and turns recurring enquiries into useful business insight.',
    challenge:
      'Customer-facing AI can move quickly while quietly introducing risk. The experience needed to help teams draft useful answers without presenting unsupported claims as fact, and make every intervention easy to review.',
    constraints: [
      'Keep a human responsible for the final customer response.',
      'Ground generated claims in available evidence instead of model confidence.',
      'Turn unresolved questions into reusable knowledge rather than losing them in a queue.',
      'Deliver a working end-to-end workflow within a competition timeframe.',
    ],
    decisions: [
      {
        number: '01',
        title: 'Approval before automation',
        text: 'The workflow prepares a response but keeps publishing behind an explicit review step, making responsibility visible instead of hiding it inside the model.',
      },
      {
        number: '02',
        title: 'Ground generated claims in evidence',
        text: 'Unsupported claims are blocked and knowledge gaps are surfaced as actionable states, so trust comes from inspectable evidence rather than polished language.',
      },
      {
        number: '03',
        title: 'Make repetition useful',
        text: 'Recurring enquiries feed FAQ and marketing insights, connecting the immediate service task to longer-term improvements in the information system.',
      },
    ],
    reflection:
      'The strongest part of SignalDesk is not the generated reply; it is the set of boundaries around it. A next iteration would test the review states with support teams and measure whether evidence presentation reduces approval time without encouraging rubber-stamping.',
    tech: ['FastAPI', 'Next.js', 'React', 'TypeScript', 'GLM-5.1', 'Responsible AI'],
    link: 'https://github.com/Aaryan126/BOLDR_Aaryan',
    linkLabel: 'View repository',
  },
  {
    slug: 'trace',
    title: 'Trace',
    kicker: 'Agentic AI · Decision memory',
    subtitle: 'Turning browser research into lasting decision memory',
    image: '/projects/trace.png',
    imageNaturalSize: true,
    featured: true,
    year: '2026',
    role: 'AI evidence pipeline and full-stack development',
    timeline: 'Alibaba Cloud x Qoder Hackathon',
    outcome: '1st Runner Up · Alibaba Cloud x Qoder Hackathon 2026',
    summary:
      'A local-first AI decision-memory platform that automatically captures browser research and organizes evolving decisions into Git-inspired threads, branches, commits, diffs, and outcomes.',
    challenge:
      'Browser research leaves a trail of tabs, but the reasoning behind a decision is easily lost. Trace connects evidence to evolving conclusions so developers can recover what they decided, why they decided it, and what changed afterward.',
    constraints: [
      'Keep decision memory local-first and browser capture privacy-aware.',
      'Classify and route evidence automatically without interrupting research.',
      'Preserve branches, supporting evidence, and outcomes as conclusions evolve.',
      'Surface prior decisions inside Qoder through a read-only integration.',
    ],
    decisions: [
      {
        number: '01',
        title: 'Give research a version history',
        text: 'A React decision-history canvas presents research as Git-inspired threads, branches, commits, diffs, and outcomes, keeping the path to a conclusion visible alongside the current answer.',
      },
      {
        number: '02',
        title: 'Capture and reconcile evidence autonomously',
        text: 'The evidence pipeline classifies and routes research within 10–25 seconds, creates checkpoints after 25 seconds of inactivity, and reconciles compatible conclusions at 95%+ confidence.',
      },
      {
        number: '03',
        title: 'Bring decision memory into Qoder',
        text: 'A read-only MCP server exposes five decision-retrieval tools to Alibaba Qoder, allowing developers to surface prior conclusions, constraints, evidence, and regrets directly within their workflow.',
      },
    ],
    reflection:
      'Trace earned 1st Runner Up at the Alibaba Cloud x Qoder Hackathon in 2026. The delivered system combines a React decision-history canvas, a privacy-aware Chrome extension, and a native SwiftUI menu-bar app, validated with 235 automated tests across TypeScript/React and Swift.',
    tech: ['React', 'TypeScript', 'SwiftUI', 'Chrome Extension API', 'MCP', 'Alibaba Qoder'],
    link: 'https://github.com/Aaryan126/Trace',
    linkLabel: 'View repository',
  },
  {
    slug: 'adapt',
    title: 'ADapt',
    kicker: 'Localization · Generative workflow',
    subtitle: 'Localizing advertisements without flattening culture',
    image: '/projects/adapt.webp',
    featured: false,
    year: '2026',
    role: 'Multi-model orchestration and full-stack development',
    timeline: 'Agent Forge AI Hackathon',
    outcome: '1st place out of 20+ teams · six Southeast Asian markets',
    summary:
      'A multi-model pipeline that produces culturally adapted strategy, multilingual copy, and localized imagery for advertising across Southeast Asia.',
    challenge:
      'Localization is more than translation. The product had to coordinate several model outputs while keeping market context, copy, and imagery legible as one coherent workflow.',
    constraints: [
      'Support six markets without reducing them to a single regional treatment.',
      'Coordinate strategy, language, and image generation across different models.',
      'Present generated assets as a usable campaign package rather than disconnected outputs.',
      'Build and demonstrate the complete workflow within a hackathon.',
    ],
    decisions: [
      {
        number: '01',
        title: 'Context before generation',
        text: 'Market strategy is established before copy and imagery, giving downstream generation a shared cultural and campaign frame.',
      },
      {
        number: '02',
        title: 'One staged workflow',
        text: 'Multiple models are orchestrated behind a single progression so users follow the work rather than the underlying technical hand-offs.',
      },
      {
        number: '03',
        title: 'Connected pipeline outputs',
        text: 'Strategy, localized copy, and imagery are treated as related campaign artifacts, making comparison and publishing easier.',
      },
    ],
    reflection:
      'ADapt demonstrates the value of orchestration, but cultural quality still requires local judgment. The next iteration would add native-speaker review, explicit edit history, and comparison tools between source and adapted campaigns.',
    tech: ['FastAPI', 'React', 'GPT-5.4', 'GLM-5.1', 'Gemini 3.1 Flash', 'Publer API'],
    link: 'https://github.com/Aaryan126/ADapt',
    linkLabel: 'View repository',
  },
  {
    slug: 'alphadrop',
    title: 'AlphaDrop',
    kicker: 'Browser product · Private AI',
    subtitle: 'Making background removal private and immediate',
    image: '/projects/alphadrop.webp',
    featured: true,
    year: '2025',
    role: 'Frontend engineering and on-device ML integration',
    timeline: 'Independent shipped product',
    outcome: '200+ users · processing stays in the browser',
    summary:
      'A focused Chrome extension that removes image backgrounds locally with ONNX. Fast, private, and free, with no upload step or server dependency.',
    challenge:
      'Background-removal tools often add account creation, upload delays, and privacy uncertainty to a very small task. AlphaDrop needed to make the path from source image to usable cutout feel immediate.',
    constraints: [
      'Run inference locally within browser resource limits.',
      'Communicate privacy without interrupting the primary task.',
      'Keep the interaction understandable without setup or specialist controls.',
      'Package the experience within Chrome extension constraints.',
    ],
    decisions: [
      {
        number: '01',
        title: 'One job, one clear path',
        text: 'The product is organized around selecting an image, processing it, and retrieving the result instead of exposing model configuration.',
      },
      {
        number: '02',
        title: 'Privacy through architecture',
        text: 'ONNX inference runs in the browser, making the privacy promise a property of the product rather than a policy users must trust.',
      },
      {
        number: '03',
        title: 'Feedback during invisible work',
        text: 'Processing states make local inference understandable and prevent a fast utility from feeling unresponsive.',
      },
    ],
    reflection:
      'The extension has validated demand with more than 200 users. A next iteration would measure completion and repeat-use patterns, improve edge refinement controls, and test clearer before-and-after comparison states.',
    tech: ['JavaScript', 'ONNX Runtime', 'Canvas API', 'Chrome Extension API'],
    link: 'https://chromewebstore.google.com/detail/alphadrop/hbmfofpedlbllenmpnebikhadgkplobj',
    linkLabel: 'Open Chrome Web Store',
  },
  {
    slug: 'research-orchestration',
    title: 'Research Orchestration System',
    kicker: 'Multi-agent systems',
    subtitle: 'A research platform for search, synthesis, review, and verification',
    image: '/projects/research-orchestration.webp',
    year: '2026',
    summary:
      'Three specialized agents automate literature review and claim verification across ~200 papers, retrieving evidence from ~5,000 indexed chunks in Elasticsearch.',
    outcome: 'Search, synthesis, review, and verification in one workflow',
    tech: ['Elastic Agent Builder', 'Elasticsearch', 'ES|QL', 'FastAPI', 'React', 'MCP'],
    link: 'https://github.com/Aaryan126/Research_Agent',
    video: 'https://www.youtube.com/watch?v=KatuxMUNVjU',
  },
  {
    slug: 'spotify-visualizer',
    title: 'Spotify Streaming History Visualizer',
    kicker: 'Data visualization',
    subtitle: 'Turning listening history into an explorable personal story',
    image: '/projects/spotify_viz.webp',
    year: '2025',
    summary:
      'An interactive dashboard for exploring top tracks, artists, listening patterns, and yearly recaps through multiple visual forms.',
    outcome: 'Bubble charts, time series, radar charts, and yearly recaps',
    tech: ['React', 'Recharts', 'Tailwind CSS'],
    link: 'https://startling-marshmallow-c649ed.netlify.app/',
  },
  {
    slug: 'chest-xray-classification',
    title: 'Chest X-Ray Classification',
    kicker: 'Explainable AI',
    subtitle: 'Interpretable multi-label detection for chest X-rays',
    image: '/projects/CXR_Classification.webp',
    year: '2025',
    summary:
      'A modified DenseNet-121 that detects 14 thoracic abnormalities from ~112k X-ray images, with Grad-CAM showing which image regions drove each prediction.',
    outcome: '0.845 average AUC · 15% fewer false negatives',
    tech: ['PyTorch', 'DenseNet', 'Explainable AI', 'Grad-CAM'],
    link: 'https://github.com/Aaryan126/FYP_Website',
  },
  {
    slug: 'ship-navigation',
    title: 'Ship Navigation System',
    kicker: 'Algorithms · Path planning',
    subtitle: 'Global and local navigation with obstacle avoidance',
    image: '/projects/ship-navigation.webp',
    year: '2024',
    summary:
      'A PyQt5 navigation interface combining global and local path planning with obstacle avoidance.',
    outcome: 'A* and Dynamic Window Approach in an interactive interface',
    tech: ['Python', 'PyQt5', 'A*', 'Dynamic Window Approach'],
    link: 'https://github.com/Aaryan126/Ship-Navigation-System',
  },
  {
    slug: 'brain-tumor-detection',
    title: 'Brain Tumor Detection',
    kicker: 'Machine learning',
    subtitle: 'Classification through dimensionality reduction',
    image: '/projects/brain-tumor.webp',
    year: '2024',
    summary:
      'A computer-vision classification study comparing dimensionality reduction and learning approaches for brain-tumor detection.',
    outcome: '94.35% highest accuracy with Passive Aggressive Classifier and PCA',
    tech: ['Scikit-learn', 'TensorFlow', 'Pandas', 'Matplotlib'],
    link: 'https://github.com/Aaryan126/DimensionalityReduction-for-BrainTumorClassification',
  },
]

export const experiences = [
  {
    period: 'May 2025 to Apr 2026',
    title: 'AI Innovation Engineer Intern',
    company: 'Univers',
    location: 'Singapore',
    summary:
      'Spent a year shipping AI agents, on-premises LLM deployments, and anomaly monitoring for clients.',
    highlights: [
      'Built a real-time anomaly monitoring service that cut detection time from ~30 to ~2 minutes, with alert thresholds calibrated on labelled historical incidents.',
      'Built a full-stack agentic AI platform with a RAG pipeline that answers technical HVAC queries, cutting turnaround time by ~25%.',
      'Developed backend APIs and data dashboards for 8 clients concurrently, reducing load time by 20%.',
      'Deployed 2 on-premises AI solutions with locally hosted LLMs, keeping client data fully on-site.',
    ],
    skills: ['Python', 'Java', 'TypeScript', 'RAG', 'Docker', 'Linux'],
  },
  {
    period: 'May to Jul 2023',
    title: 'Technology Audit Services Intern',
    company: 'Manulife Singapore',
    location: 'Singapore',
    summary:
      'Supported SOX and China-market audits, documented evidence and conclusions, and built a Python repository scanner for potential privacy issues.',
    skills: ['Audit', 'Evidence review', 'Python', 'Data analysis'],
  },
]

export const research = {
  period: 'Jan 2027 to Dec 2027 (expected)',
  title: 'Master’s Dissertation',
  company: 'NUS WING Research Group',
  location: 'Singapore',
  summary:
    'Just getting started: tracing and mitigating user influence in fact-checking search agents, supervised by Dr. Cheng Xu and Prof. Min-Yen Kan. I’m studying how a user’s beliefs sway what an agent searches for, which evidence it trusts, and when it commits to a verdict.',
  skills: ['Reinforcement learning', 'PyTorch', 'Python'],
}

export const credentials = [
  'AWS Certified AI Practitioner',
  'Google Advanced Data Analytics Certificate',
  'AI For Everyone · DeepLearning.AI',
  'Machine Learning with Python · IBM',
  'SQL (Advanced) · HackerRank',
  'Object Oriented Programming in Java · UC San Diego',
  'Python for Everybody · University of Michigan',
]

export const interests = [
  {
    number: '01',
    title: 'Agentic systems',
    text: 'I’m interested in agents that reason, use tools, and coordinate across multi-step tasks, especially how memory, retrieval, and orchestration help them work with real systems.',
  },
  {
    number: '02',
    title: 'Trustworthy and reliable AI',
    text: 'I’m drawn to grounding, evaluation, and interpretability: understanding when an AI system can be trusted, where it fails, and how human oversight can make it more dependable.',
  },
  {
    number: '03',
    title: 'Applied AI in the real world',
    text: 'I enjoy exploring how AI fits into existing software and everyday workflows, from private, on-device inference to systems that help people make better decisions.',
  },
]

export const tools = [
  'Agentic AI',
  'RAG',
  'API integration',
  'React',
  'TypeScript',
  'Python',
  'FastAPI',
  'PyTorch',
  'Responsible AI',
  'Data visualization',
  'Docker',
  'MySQL',
]
