export const SITE = {
	name: "Moeez Ahmad",
	title: "Software Engineer & AI Developer",
	tagline: "I craft intelligent, performant interfaces — to delightful web products.",
	email: "moeezch7860@gmail.com",
	socials: {
		github: "https://github.com/MoeezAhmad10",
		linkedin: "www.linkedin.com/in/moeezahmad30",
		twitter: "https://twitter.com",
	},
};

export const NAV: { id: string; label: string }[] = [
	{ id: "about", label: "About" },
	{ id: "education", label: "Education" },
	{ id: "skills", label: "Skills" },
	{ id: "projects", label: "Projects" },
	{ id: "experience", label: "Experience" },
	{ id: "contact", label: "Contact" },
];

export const EDUCATION: { degree: string; school: string; period: string; detail: string }[] = [
	{
		degree: "Fsc - Pre-Egingineering",
		school: "Punjab Group of Colleges",
		period: "2020 — 2022",
		detail: "",
	},
    {
		degree: "BS Artificial Intelligence",
		school: "National University of Technology",
		period: "2022 — 2026",
		detail: "",
	},
	
];

export const SKILLS = [
  {
    group: "Languages",
    items: ["Python", "C++", "JavaScript", "SQL"],
  },
  {
    group: "Frontend & Frameworks",
    items: [
      "React",
      "Next.js",
      "Flutter",
      "Tailwind CSS",
      "Context API",
      "FastAPI",
    ],
  },
  {
    group: "AI / ML",
    items: [
      "TensorFlow",
      "PyTorch",
      "Keras",
      "LangChain",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "NLTK",
      "OpenCV",
    ],
  },
  {
    group: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "Power BI",
      "Tableau",
      "VS Code",
      "Visual Studio",
      "Google Colab",
      "Jupyter Notebook",
      "Anaconda",
      "OpenAI API",
    ],
  },
];
export const PROJECTS = [
   {
  title: "QMindAI – AI Based Recruitment System",
  description:
    "Developed an end-to-end AI-powered recruitment platform using a microservice architecture with a Next.js frontend and FastAPI AI microservice for resume screening, candidate scoring, semantic matching, and automated shortlisting using LLMs, NLP, and vector embeddings.",
  stack: [
    "Next.js",
    "React",
    "FastAPI",
    "Python",
    "PostgreSQL",
    "pgvector",
    "OpenAI GPT-4",
    "LangChain",
    "NLP",
    "LLMs",
    "Tailwind CSS",
  ],
  highlights: [
    "Built a dedicated FastAPI AI microservice handling resume parsing, skill extraction, semantic matching, and LLM-based candidate scoring.",
    "Implemented a two-stage NLP classification pipeline for resume categorization and granular skill extraction.",
    "Integrated pgvector semantic search with GPT-4 evaluation to rank candidates based on contextual relevance instead of keyword overlap.",
    "Developed an automated quiz generation and grading module using GPT-4 for role-specific technical assessments.",
    "Achieved 90% classification accuracy on real-world CV datasets.",
  ],
  github: "https://github.com/AbdullahAssi/ai-recruitment-system-web",
  demo: "https://qmindai.app",
},
{
    title: "LaunchCraft",
    description:
      "Full-stack Next.js business platform with responsive Tailwind UI, portfolio and services pages, secure JWT authentication, REST APIs, and PostgreSQL integration using Prisma migrations.",
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "JWT",
    ],
    github: "https://github.com/MoeezAhmad10/next-app",
    demo: "https://example.com",
  },
  {
    title: "Health Chatbot Using LangChain",
    description:
      "Developed a health-focused AI chatbot using Streamlit, LangChain, OpenAI, and FAISS vector search to answer medical queries from verified healthcare documents with context-aware responses.",
    stack: [
      "Python",
      "LangChain",
      "OpenAI",
      "FAISS",
      "Streamlit",
      "NLP",
    ],
    github: "http://github.com/MoeezAhmad10/Health-Chatbot-Using-Langchain",
    demo: "https://example.com",
  },
  {
    title: "Diabetes Prediction Using Machine Learning",
    description:
      "Built an end-to-end machine learning pipeline using the Kaggle Diabetes dataset, including preprocessing, feature engineering, model training, and evaluation with Random Forest achieving high prediction accuracy.",
    stack: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
    ],
    github: "https://github.com/MoeezAhmad10/Diabetes-Prediction-Using-ML",
    demo: "https://example.com",
  },
  {
    title: "Clothing Classification Using CNN",
    description:
      "Developed a deep learning-based clothing classification system using CNNs on the Fashion-MNIST dataset to accurately classify apparel categories from images.",
    stack: ["Python", "TensorFlow", "Keras", "CNN", "Deep Learning"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "SmartSpeller",
    description:
      "Built a context-aware spelling correction tool using unigram and bigram language models, edit distance algorithms, and Streamlit to improve intelligent word correction suggestions.",
    stack: ["Python", "Streamlit", "NLP", "NLTK"],
    github: "https://github.com/MoeezAhmad10/Spelling-Corrector",
    demo: "https://example.com",
  },
  {
    title: "FACIA-TRACK",
    description:
      "Designed a real-time face recognition attendance system using Python, OpenCV, and Firebase for automated attendance tracking and cloud-based record management.",
    stack: ["Python", "OpenCV", "Firebase", "Computer Vision"],
    github: "https://github.com/AbdullahAssi/FacialTrack_Web",
    demo: "https://example.com",
  },
  {
    title: "EmotiSense Chatbot",
    description:
      "Developed an NLP-based emotion-aware conversational agent using BERT emotion classification and DialoGPT for empathetic and context-aware human-like conversations with secure chat history management.",
    stack: [
      "Python",
      "BERT",
      "DialoGPT",
      "Transformers",
      "NLP",
      "Streamlit",
    ],
    github: "https://github.com",
    demo: "https://example.com",
  },
];
export const EXPERIENCE = [
  {
    role: "Full Stack Development Intern",
    company: "Embrace Technologies",
    period: "July 2025 — September 2025",
    points: [
      "Contributed to the development of an AI-based HR Recruitment System as a Final Year Project.",
      "Developed modules for CV parsing, text extraction, and job description matching using LLMs.",
      "Implemented CV scoring based on semantic similarity to evaluate candidate-job fit.",
      "Leveraged large language models to improve contextual understanding and matching accuracy.",
      "Expanded web development skills by integrating AI functionalities into user-friendly interfaces.",
    ],
  },
  {
    role: "Software Trainee",
    company: "Redcoast Corporation",
    period: "October 2025 — Present",
    points: [
      "Working on cross-platform mobile application development using Flutter and Dart.",
      "Developing responsive UI components and integrating REST APIs.",
      "Collaborating with the development team on feature implementation and bug fixing.",
      "Learning industry-standard software development workflows and Git-based version control practices.",
    ],
  },
];