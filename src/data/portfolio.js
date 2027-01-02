export const profile = {
  name: 'Aaryan Kandiah',
  headline: 'Building AI people can trust.',
  introduction: 'I’m Aaryan Kandiah, an AI engineer in Singapore and a Master of Computing (AI) student at NUS.',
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
    year: '2026',
    role: 'AI workflow architecture and full-stack development',
    timeline: 'AI Workflow Competition · Echelon Singapore',
    outcome: '1st place · selected from 147 builders · $16,000 in prizes and credits',
    summary:
      'A customer-support assistant for BOLDR, a small online watch brand. It drafts replies from the brand’s own documents, blocks unsupported claims, and waits for a person to approve. I built it on the competition’s sample data, including 70 support tickets.',
    challenge:
      'BOLDR’s customers ask about things like strap materials and shipping, and a confident wrong answer about safety could do harm. SignalDesk needed to help teams draft useful answers without presenting unsupported claims as fact, and make every intervention easy to review.',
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
    video: 'https://www.youtube.com/watch?v=aS8YWm4iLyw&t=2s',
    linkLabel: 'View repository',
  },
  {
    slug: 'trace',
    title: 'Trace',
    kicker: 'Agentic AI · Decision memory',
    subtitle: 'Turning browser research into lasting decision memory',
    image: '/projects/trace.png',
    imagePosition: 'left top',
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
    tech: ['TypeScript', 'React', 'Node.js', 'SQLite', 'SwiftUI', 'Chrome Extension API', 'MCP', 'Alibaba Qoder'],
    link: 'https://github.com/Aaryan126/Trace',
    video: 'https://www.youtube.com/watch?v=PKBN_KdbL38&t=2s',
    linkLabel: 'View repository',
  },
  {
    slug: 'adapt',
    title: 'ADapt',
    kicker: 'Localization · Generative workflow',
    subtitle: 'Localizing advertisements without flattening culture',
    image: '/projects/adapt.webp',
    year: '2026',
    role: 'Multi-model orchestration and full-stack development',
    timeline: 'Agent Forge AI Hackathon by Z.ai and GMI Cloud',
    outcome: '1st place out of 20+ teams · six Asian markets',
    summary:
      'A multi-model pipeline that produces culturally adapted strategy, multilingual copy, and localized imagery for advertising in Singapore, Thailand, Malaysia, Indonesia, China and the Philippines.',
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
    tech: ['FastAPI', 'React', 'GPT-5.4', 'DeepSeek-V3.2', 'Gemini 3.1 Flash', 'Publer API'],
    link: 'https://github.com/Aaryan126/ADapt',
    linkLabel: 'View repository',
  },
  {
    slug: 'alphadrop',
    title: 'AlphaDrop',
    kicker: 'Browser product · Private AI',
    subtitle: 'Making background removal private and immediate',
    image: '/projects/alphadrop.webp',
    year: '2025',
    role: 'Frontend engineering and on-device ML integration',
    timeline: 'Independent shipped product',
    outcome: '400+ users · processing stays in the browser',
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
        title: 'Clean edges after the model',
        text: 'The model’s mask is only a starting point. A guided filter aligns it to the photo, trimap-based alpha matting resolves uncertain pixels, gradient-aware feathering softens edges only where needed, and defringing removes leftover background colour.',
      },
    ],
    reflection:
      'The extension has validated demand with more than 400 users. A next iteration would measure completion and repeat-use patterns, improve edge refinement controls, and test clearer before-and-after comparison states.',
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
    tech: ['Google ADK', 'Gemini', 'Elasticsearch', 'ES|QL', 'FastAPI', 'React', 'MCP'],
    link: 'https://github.com/Aaryan126/Research_Agent',
    video: 'https://www.youtube.com/watch?v=KatuxMUNVjU',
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
    link: 'https://github.com/Aaryan126/FYP-Interpretable-CXR-Classifier',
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

export const credentials = [
  'AWS Certified AI Practitioner',
  'Google Advanced Data Analytics Certificate',
  'AI For Everyone · DeepLearning.AI',
  'Machine Learning with Python · IBM',
  'SQL (Advanced) · HackerRank',
  'Object Oriented Programming in Java · UC San Diego',
  'Python for Everybody · University of Michigan',
]

// The home page argues four claims. Each proof is one peak on the claim's signal;
// `figure` names a component in Figures.jsx and `project` links to that project.
export const claims = [
  {
    id: 'ship',
    nav: 'Shipping',
    tone: 'blue',
    title: 'I ship AI that real clients use',
    intro: 'I spent a year at Univers, from May 2025 to Apr 2026, as an AI Innovation Engineer Intern.',
    proofs: [
      {
        label: 'Detection',
        source: 'Univers',
        title: 'Wrong energy data caught in ~2 minutes, not ~30',
        text: 'Faults at a client’s site can send wrong readings to the Univers platform. Engineers used to check for them by hand, so I built a service that spots them in real time and emails an alert.',
        figure: 'detection',
      },
      {
        label: 'Clients',
        source: 'Univers',
        title: 'Live energy data, from site to screen',
        text: 'I built features in TypeScript and Java for the real-time web platform where clients see their cooling load, the energy they save and what that saves them in cost.',
        figure: 'platform',
        stats: [
          ['8', 'clients served at the same time'],
          ['2', 'AI systems with local LLMs, run on client hardware'],
          ['~25%', 'faster answers to technical HVAC questions'],
          ['20%', 'shorter load time'],
        ],
      },
      {
        label: 'Products',
        source: 'AlphaDrop, a Chrome extension with 400+ users',
        title: 'Background removal that never uploads your photo',
        text: 'The AI model runs on your own computer, so it’s free and private. Its raw cutout has rough edges, so I built the steps that clean them up: a guided filter, trimap-based alpha matting and colour defringing, which help keep hair and fur soft. Drag to compare.',
        figure: 'cutout',
        project: 'alphadrop',
      },
    ],
  },
  {
    id: 'trust',
    nav: 'Trust',
    tone: 'pale',
    title: 'I build agents that know when to stop',
    intro: 'An AI that says “I don’t know” is worth more than one that guesses. I keep returning to this problem.',
    proofs: [
      {
        label: 'SignalDesk',
        source: 'Customer support for a watch brand',
        title: 'It won’t answer without evidence',
        text: 'BOLDR sells watches and straps online, so its customers ask things like the two questions below. SignalDesk, my competition project, drafts a reply only when BOLDR’s own documents support it, then waits for a person. Try both.',
        figure: 'approval',
        project: 'boldr-signaldesk',
      },
      {
        label: 'Research agents',
        source: 'Research Orchestration',
        title: 'Three agents that check each other',
        text: 'AI-written literature reviews can make claims the papers don’t support. Here, one agent writes the review, one challenges the draft, and one checks claims against the papers. They search ~200 papers on agentic AI that I indexed in Elasticsearch, and I wrote ES|QL queries to find publication trends and the most cited work.',
        figure: 'papers',
        project: 'research-orchestration',
      },
    ],
  },
  {
    id: 'win',
    nav: 'Winning',
    tone: 'plain',
    title: 'I win when time is short',
    proofs: [
      {
        label: 'ADapt',
        source: '1st place, Agent Forge, a hackathon by Z.ai and GMI Cloud',
        title: 'Adverts that change with the culture',
        text: 'Give ADapt an advert and pick a country, such as Thailand or Indonesia. It plans around local languages, festivals and taboos, then writes new copy and makes a new image. It covers six Asian markets.',
        figure: 'adaptPipeline',
        project: 'adapt',
      },
      {
        label: 'SignalDesk',
        source: '1st place, Echelon Singapore',
        title: '$16,000 for AI that won’t guess',
        text: 'I presented SignalDesk, the watch brand’s support assistant, on stage at the Echelon AI Workflow Competition in June 2026, after being selected from 147 builders.',
        figure: 'echelonAward',
        project: 'boldr-signaldesk',
      },
      {
        label: 'Trace',
        source: '1st runner-up, Qoder x Alibaba Cloud',
        title: 'Git for your decisions',
        text: 'You read ten tabs, pick an option, and months later can’t remember why. Trace saves the answer, the reasons and the sources as you browse. This example is a team choosing a database. Select a point.',
        figure: 'decision',
        project: 'trace',
      },
      {
        label: 'More',
        title: 'More wins',
        awards: [
          {
            result: '1st place, Health & Wellness',
            event: 'Microsoft Copilot Buildathon 2026',
            text: 'Belonging Buddy, an AI assistant that helps students find low-pressure ways to connect and get support.',
          },
          {
            result: '2nd runner-up',
            event: 'Ship It Hack, with Replit',
            text: 'RehabLens AI, which plans physiotherapy and tracks each movement by camera. My team built it in under an hour.',
          },
          {
            result: 'Honorable mention',
            event: 'Alibaba x Wan video competition',
            text: 'The Bowl That Remembers, a short film about Singapore’s history made with Wan and kakis.ai.',
            video: 'https://www.youtube.com/watch?v=_IbUlOCyRg8',
          },
        ],
      },
    ],
  },
  {
    id: 'study',
    nav: 'Research',
    tone: 'deep',
    title: 'I study how AI goes wrong',
    intro: 'Research is how I learn what to build next. I’m now starting my master’s dissertation with the NUS WING group.',
    proofs: [
      {
        label: 'Dissertation',
        source: 'NUS WING, just starting',
        title: 'Can a user talk a fact-checker out of the truth?',
        text: 'I’m studying how a person’s beliefs change what a search agent looks for, which evidence it trusts and when it settles on a verdict. Supervised by Dr. Cheng Xu and Prof. Min-Yen Kan.',
      },
      {
        label: 'Chest X-ray',
        source: 'Final-year project, NTU',
        title: 'An X-ray model that shows its reasoning',
        text: 'It looks for 14 chest conditions, such as pneumonia and a collapsed lung, and highlights the area behind each prediction. I used a public set of ~112,000 X-rays and reached an average AUC of 0.845, where 1 is perfect. Drag to compare. Research use only.',
        figure: 'xray',
        project: 'chest-xray-classification',
      },
    ],
  },
]

export const experience = [
  {
    company: 'BuilderLab',
    role: 'Full-stack R&D Engineer',
    dates: 'Dec 2026 to present',
    pictures: [
      { shape: 'car', label: 'Toy car' },
      { shape: 'robot', label: 'Robot' },
      { shape: 'drone', label: 'Drone' },
      { shape: 'lamp', label: 'Desk lamp' },
    ],
    points: ['Working on “Cursor for hardware”.'],
  },
  {
    company: 'Univers',
    role: 'AI Innovation Engineer Intern',
    dates: 'May 2025 to Apr 2026',
    pictures: [{ shape: 'signal', label: 'Sensor signal with one spike' }],
    points: [
      'Built features for the real-time platform where clients track their cooling load, energy and cost savings, in TypeScript and Java Spring Boot.',
      'Built an AI assistant with the engineering and go-to-market teams that answers technical questions about heating, ventilation and air conditioning (HVAC).',
      'Set up AI systems with locally hosted language models, so client data never left their site.',
      'Built alerts for wrong data reaching the platform, tuned on past incidents to balance missed faults against false alarms.',
    ],
  },
  {
    company: 'Manulife Singapore',
    role: 'Technology Audit Services Intern',
    dates: 'May to Jul 2023',
    pictures: [{ shape: 'code', label: 'Lines of code being scanned' }],
    points: ['Worked on technology audits at the insurer, including checks on systems used for financial reporting (SOX).', 'Built a Python scanner that searches code repositories for potential privacy issues.'],
  },
]

export const background = [
  {
    title: 'Education',
    lines: [
      'Master of Computing in Artificial Intelligence, NUS. Aug 2026 to Dec 2027 (expected).',
      'Bachelor of Engineering in Electrical and Electronic Engineering, NTU. Honours (Distinction), Aug 2022 to Dec 2025.',
    ],
  },
  {
    title: 'Tools I use',
    lines: ['Python, Java, TypeScript, SQL, PyTorch, LangGraph, FastAPI, Docker, Kubernetes, AWS and Google Cloud.'],
  },
]

export const nextSteps = [
  { when: '2027', what: 'An internship alongside my master’s' },
  { when: 'Dec 2027', what: 'Expected to finish my Master of Computing (AI)' },
  { when: 'Full-time', what: 'AI, software or forward-deployed engineering' },
]
