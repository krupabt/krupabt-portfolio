export const personalInfo = {
  name: "Krupa B T",
  brandName: "Krupa B T",
  field: "Information Science Engineering",
  educationLabel: "Information Science Engineering Student",
  education: "B.E. Information Science Engineering",
  institution: "Garden City University",
  period: "Oct 2023 – Present",
  gpa: "9.22 / 10 GPA",
  location: "Bengaluru, India",
  supportingStatement: "Building practical AI and software solutions while continuously improving my DSA and development skills.",
  aboutStatement: "I like turning ideas into things that actually work.",
  email: "krupabt83@gmail.com",
  github: "https://github.com/krupabt",
  linkedin: "https://linkedin.com/in/krupa-b-t-26a153331",
  leetcode: "https://leetcode.com/u/Krupa_B_T/",
  profilePhoto: "/profile.jpeg"
};

export const skillsData = [
  {
    category: "Programming Languages",
    skills: ["Python", "SQL", "JavaScript"]
  },
  {
    category: "Databases",
    skills: ["MySQL", "PostgreSQL", "SQLite"]
  },
  {
    category: "Web Technologies & Frameworks",
    skills: ["HTML5", "CSS3", "React.js", "Flask", "Django", "FastAPI"]
  },
  {
    category: "AI Technologies",
    skills: ["LLM APIs", "RAG", "LangChain", "FAISS"]
  },
  {
    category: "Python Libraries",
    skills: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn", "OpenCV"]
  },
  {
    category: "Cloud Computing",
    skills: ["AWS (Basic)"]
  },
  {
    category: "Core Concepts",
    skills: ["Data Structures and Algorithms", "Object-Oriented Programming (OOP)", "REST APIs"]
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Microsoft Excel", "Microsoft PowerPoint"]
  }
];

export const experienceData = [
  {
    role: "Data Analyst Intern",
    company: "Cynaris Solutions",
    period: "September 2026 – December 2026",
    type: "Internship",
    shortDesc: "Worked on TradeSight Export Analytics to analyze export business performance through data preprocessing, exploratory data analysis, KPI tracking, and interactive dashboards.",
    bullets: [
      "Worked on TradeSight Export Analytics to analyze export business performance.",
      "Performed data preprocessing, exploratory data analysis, and KPI analysis.",
      "Developed interactive dashboards to visualize shipment performance, inventory, revenue, and customer insights."
    ],
    technologies: ["Python", "SQL", "Pandas", "NumPy", "Data Visualization", "KPI Analysis", "EDA"]
  },
  {
    role: "Python Intern",
    company: "Infosys Springboard",
    period: "2026 – Present",
    location: "Virtual / Remote",
    type: "Internship",
    shortDesc: "Developing BugFlow, an intelligent software defect tracking system with resolution assistance and role-based access control.",
    bullets: [
      "Developing **BugFlow — Intelligent Software Defect Tracking System with Resolution Assistance**, a full-stack application using Python, Flask, React.js, and PostgreSQL to report, assign, manage, and track software defects.",
      "Implementing JWT authentication, role-based access control, REST APIs, and role-specific dashboards for secure access and efficient issue management.",
      "Developing resolution-assistance features to support software defect handling and improve issue-tracking workflows."
    ],
    technologies: ["Python", "Flask", "React.js", "PostgreSQL", "JWT", "REST APIs", "NumPy", "Pandas"]
  },
  {
    role: "Python Full Stack Development Intern",
    company: "Codtech IT Solutions Pvt. Ltd.",
    period: "Jan 2026 – Apr 2026",
    location: "Bengaluru, India",
    type: "Internship",
    shortDesc: "Engineered a Python-based Expense Tracker application featuring robust CRUD operations, MySQL data pipelines, and automated debugging.",
    bullets: [
      "Developed a Python-based Expense Tracker application with CRUD functionality and CSV-based data management.",
      "Implemented data handling and application logic using Python, SQL, and MySQL to organize and manage structured data.",
      "Performed testing, debugging, and issue resolution to improve application functionality, reliability, and code quality."
    ],
    technologies: ["Python", "SQL", "MySQL", "CRUD", "CSV Data Management", "Debugging"]
  }
];

export const trainingProgrammesData = [
  {
    programme: "Infosys Pragati: Path to Future",
    organization: "Infosys",
    cohort: "Cohort 9",
    track: "Artificial Intelligence (AI)",
    period: "July 2026 – Sept 2026",
    status: "Completed",
    type: "Professional Development Programme",
    description: "Successfully participated and completed the mandatory assignment for the Infosys Pragati: Path to Future programme (Cohort 9) under the Artificial Intelligence learning track, earning an official Certificate of Completion.",
    certificateImage: "/certificates/infosys-pragati-cohort-9.png",
    highlights: [
      "Specialized learning track focused on Artificial Intelligence and machine learning principles.",
      "Structured professional development curriculum designed for industry preparation and technical problem-solving.",
      "Awarded Certificate of Completion issued on October 15, 2026 by Infosys Springboard."
    ],
    technologies: ["Artificial Intelligence (AI)", "Machine Learning", "Professional Development", "Cohort 9"]
  }
];

export const projectsData = [
  {
    id: "smart-support-ai",
    number: "01",
    title: "SmartSupport AI",
    subtitle: "Customer Support & Complaint Resolution System",
    description: "A Python-based customer support platform leveraging retrieval-augmented generation (RAG) to produce grounded, verified responses from an enterprise knowledge base.",
    details: [
      "Implemented complaint classification, sentiment analysis, and priority ranking workflows.",
      "Built vector-based document retrieval using FAISS and Sentence Transformers embeddings.",
      "Integrated secure user authentication, ticket escalation pipelines, source-cited AI responses via Gemini, and an administrative support dashboard."
    ],
    tech: ["Python", "Flask", "RAG", "Gemini", "Sentence Transformers", "FAISS", "SQLite", "NumPy", "Bootstrap"],
    accent: "from-[#A8875A]/25 via-[#C4A67B]/15 to-transparent",
    accentGlow: "rgba(168, 135, 90, 0.15)",
    githubUrl: "https://github.com/krupabt/SmartSupport-AI",
    github: "https://github.com/krupabt/SmartSupport-AI",
    demoUrl: "https://smartsupport-ai-gamma.vercel.app",
    demoVideo: "",
    images: [
      "/projects/smartsupport/home.png"
    ],
    schematicType: "rag-retrieval"
  },
  {
    id: "merchant-pilot-ai",
    number: "02",
    title: "MerchantPilot AI",
    subtitle: "AI-Powered E-Commerce & Revenue Intelligence Platform",
    description: "An intelligent e-commerce ecosystem built with Python and FastAPI designed for automated product discovery, personalized bundle recommendations, and revenue optimization.",
    details: [
      "Implemented Apriori-based market basket analysis algorithms to calculate frequent itemsets and generate association rules for product bundling.",
      "Integrated Razorpay payment gateway with discount validation, HMAC-SHA256 signature verification, and automated audit logging.",
      "Architected reactive client-side storefront connected to asynchronous FastAPI REST endpoints and SQLAlchemy persistence."
    ],
    tech: ["Python", "FastAPI", "React.js", "SQLite", "SQLAlchemy", "Pandas", "Scikit-learn", "Gemini", "Razorpay", "REST APIs"],
    accent: "from-[#A8875A]/25 via-[#C4A67B]/15 to-transparent",
    accentGlow: "rgba(168, 135, 90, 0.15)",
    githubUrl: "https://github.com/krupabt/MerchantPilot-AI",
    github: "https://github.com/krupabt/MerchantPilot-AI",
    demoUrl: "https://merchantpilot-ai.vercel.app",
    demoVideo: "",
    images: [
      "/projects/merchantpilot/home.png"
    ],
    schematicType: "market-basket"
  },
  {
    id: "deepfake-detection",
    number: "03",
    title: "Harnessing AI for Deepfake Detection in Images and Videos",
    subtitle: "Facial & Temporal Media Authentication in Images & Videos",
    description: "A full-stack media forensics web application engineered with Django following SDLC best practices to classify and verify synthetic vs authentic digital media.",
    details: [
      "Engineered CNN architectures (VGG16 and MobileNet) for spatial artifact and boundary analysis across individual facial frames.",
      "Incorporated Gated Recurrent Units (GRU) to analyze temporal inconsistencies and sequence transitions across multi-frame video playback.",
      "Integrated MySQL database for secure upload processing, media logging, and model output queues, achieving 70%+ detection accuracy."
    ],
    tech: ["Python", "Django", "VGG16", "MobileNet", "GRU", "MySQL", "NumPy", "Pandas", "JavaScript"],
    stat: "70%+ Detection Accuracy",
    accent: "from-[#A8875A]/25 via-[#C4A67B]/15 to-transparent",
    accentGlow: "rgba(168, 135, 90, 0.15)",
    githubUrl: "https://github.com/krupabt/Deepfake-Detection",
    github: "https://github.com/krupabt/Deepfake-Detection",
    demoUrl: "",
    demoVideo: "",
    images: [
      "/projects/deepfake/home.png",
      "/projects/deepfake/result.png"
    ],
    schematicType: "neural-frames"
  },
  {
    id: "resume-analyzer",
    number: "04",
    title: "Resume Analyzer",
    subtitle: "NLP Candidate & Job Description Matcher",
    description: "An automated natural language processing tool comparing technical resumes with job requirements to calculate alignment scores and pinpoint skill overlaps.",
    details: [
      "Constructed textual ingestion and linguistic preprocessing pipelines including tokenization and stopword normalization.",
      "Implemented TF-IDF vector space modeling and Cosine Similarity algorithms to compute mathematical alignment metrics between candidate profiles and job descriptions.",
      "Automated skill extraction workflows to streamline preliminary candidate screening efficiency."
    ],
    tech: ["Python", "NLP", "TF-IDF", "Cosine Similarity", "Text Processing"],
    accent: "from-[#A8875A]/25 via-[#C4A67B]/15 to-transparent",
    accentGlow: "rgba(168, 135, 90, 0.15)",
    githubUrl: "https://github.com/krupabt/Resume-Analyzer",
    github: "https://github.com/krupabt/Resume-Analyzer",
    demoUrl: "https://resume-analyzer-three-eta.vercel.app",
    demoVideo: "",
    images: [
      "/projects/resume-analyzer/home.png"
    ],
    schematicType: "nlp-vector"
  },
  {
    id: "classic-online-shop",
    number: "05",
    title: "Classic Online Shop",
    subtitle: "Responsive E-Commerce Web Application",
    description: "A responsive full-stack online shopping web application developed using React.js, Node.js, and Express.js with a clean interface, robust cart management, and secure order processing workflows.",
    details: [
      "Developed a responsive online shopping web application using React.js, Node.js, and Express.js with a clean and user-friendly interface.",
      "Implemented key e-commerce features including product browsing, shopping cart management, user authentication, and order processing.",
      "Integrated frontend and backend functionality using REST APIs for smooth data exchange and application workflow.",
      "Used Git for version control and maintained a structured, reusable, and maintainable codebase."
    ],
    tech: ["React.js", "Node.js", "Express.js", "JavaScript", "HTML", "CSS", "REST APIs", "Git"],
    accent: "from-[#A8875A]/25 via-[#C4A67B]/15 to-transparent",
    accentGlow: "rgba(168, 135, 90, 0.15)",
    githubUrl: "https://github.com/krupabt/Classic-Online-Shop",
    github: "https://github.com/krupabt/Classic-Online-Shop",
    demoUrl: "",
    demoVideo: "",
    images: [
      "/projects/classic-online-shop/home.png",
      "/projects/classic-online-shop/cart.png"
    ]
  }
];

export const openSourceData = [
  {
    id: "briefly-ai",
    project: "Text Summarizer Web Application — Briefly AI",
    repoName: "sharathgowdaur-jpg/Text-Summarizer-Web-Application",
    type: "Open-Source Contribution",
    status: "Merged",
    statusDetail: "Successfully merged Pull Request #1",
    repoUrl: "https://github.com/sharathgowdaur-jpg/Text-Summarizer-Web-Application",
    prUrl: "https://github.com/sharathgowdaur-jpg/Text-Summarizer-Web-Application/pull/1",
    branchUrl: "https://github.com/krupabt/Text-Summarizer-Web-Application/tree/feature/briefly-ai-redesign",
    branchName: "feature/briefly-ai-redesign",
    description: "Contributed to an open-source text summarization application by improving its user interface and summarization functionality. Enhanced the workspace with multiple summary styles, summary length controls, PDF/TXT file uploads, light and dark themes, and automated tests.",
    technologies: ["HTML", "CSS", "JavaScript", "Python", "FastAPI"],
    highlights: [
      "Enhanced workspace interface with multiple summary styles and granular length controls.",
      "Integrated document upload pipelines supporting both PDF and TXT file extraction.",
      "Engineered responsive user interface with seamless light and dark theme switching.",
      "Implemented automated test suites validating endpoint logic and summarization flows."
    ]
  }
];

export const educationData = [
  {
    degree: "Bachelor of Engineering (B.E.) — Information Science Engineering (Pursuing)",
    institution: "Garden City University",
    location: "Bengaluru, India",
    period: "October 2023 – Present",
    score: "GPA: 9.22 / 10",
    highlights: "Focus areas: Python Programming, Data Structures & Algorithms, Artificial Intelligence, Database Management Systems, Computer Networks, and Software Engineering."
  },
  {
    degree: "Pre-University Course (PUC) – PCMB",
    institution: "Govt PU College for Girls",
    location: "Thirthahalli, India",
    period: "May 2021 – May 2023",
    score: "87.6%",
    highlights: "Physics, Chemistry, Mathematics, and Biology foundations with analytical problem-solving and laboratory sciences."
  }
];

export const certificationsData = [
  {
    title: "Data Analyst Internship",
    issuer: "Cynaris Solutions Private Limited",
    issuerType: "Organization",
    date: "December 2026",
    icon: "TrendingUp",
    image: "/certificates/cynaris-data-analyst-internship.png"
  },
  {
    title: "Pragati: Path to Future – Cohort 9",
    issuer: "Infosys Springboard",
    issuerType: "Organization",
    date: "October 2026",
    icon: "Sparkles",
    image: "/certificates/infosys-pragati-cohort-9.png"
  },
  {
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    issuerType: "Platform",
    date: "February 2026",
    icon: "Layers",
    image: "/certificates/deep-learning-specialization.png"
  },
  {
    title: "AI Capstone Project with Deep Learning",
    issuer: "IBM",
    issuerType: "Organization",
    date: "February 2026",
    icon: "Cpu",
    image: "/certificates/ibm-ai-capstone-deep-learning.png"
  },
  {
    title: "Introduction to Deep Learning & Neural Networks with Keras",
    issuer: "IBM",
    issuerType: "Organization",
    date: "February 2026",
    icon: "Network",
    image: "/certificates/ibm-deep-learning-keras.png"
  },
  {
    title: "Structuring Machine Learning Projects",
    issuer: "DeepLearning.AI",
    issuerType: "Platform",
    date: "February 2026",
    icon: "Workflow",
    image: "/certificates/deeplearning-structuring-ml-projects.png"
  },
  {
    title: "Software Engineering Job Simulation",
    issuer: "JPMorgan Chase & Co.",
    issuerType: "Organization",
    date: "April 2026",
    icon: "Code2",
    image: "/certificates/jpmorgan-software-engineering.png"
  },
  {
    title: "Artificial Intelligence and Machine Learning",
    issuer: "Infosys Springboard",
    issuerType: "Platform",
    date: "August 2025",
    icon: "Brain",
    image: "/certificates/infosys-ai-ml.png"
  },
  {
    title: "Introduction to Python",
    issuer: "Infosys Springboard",
    issuerType: "Platform",
    date: "September 2024",
    icon: "Terminal"
  }
];

export const certifications = certificationsData;
export const projects = projectsData;
