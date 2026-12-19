/**
 * All portfolio content lives in this one file.
 * Edit the values below; leave a link as "" to hide it.
 */

export const site = {
  name: "Guru Prasad M",
  role: "AI Engineer",
  summary:
    "AIML undergraduate building practical machine learning and computer vision systems, with a strong base in Python and data analysis.",

  // Add your links here
  github: "", // e.g. "https://github.com/your-username"
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-id"
  email: "", // e.g. "you@example.com"
  resume: "", // put your PDF at /public/resume.pdf, then set "/resume.pdf"
};

export const about = {
  paragraphs: [
    "I am an Artificial Intelligence and Machine Learning student who enjoys turning data into working systems. My focus is on machine learning, computer vision and data analysis, and I build projects end to end, from data preparation to a usable result.",
    "I am looking for AI Engineer roles, or related positions, where I can contribute to real products and keep learning from experienced teams.",
  ],
  education: {
    institution: "Acharya Institute of Technology",
    degree: "B.E. in Artificial Intelligence and Machine Learning",
    graduation: "2028",
    cgpa: "8.47",
    cgpaNote: "after 4 semesters",
  },
};

export type Project = {
  title: string;
  description: string;
  image?: string; // e.g. "/projects/my-project.png"
  tech?: string[];
  github?: string;
  live?: string;
};

// Add the newest project first. Upload thumbnails to /public/projects.
// Example:
// {
//   title: "Project name",
//   description: "What it does, and what you built.",
//   image: "/projects/project-name.png",
//   github: "https://github.com/...",
//   live: "https://...",
// },
export const projects: Project[] = [
  {
    title: "Autonomous AI Snake — A* Pathfinding & Explainable AI Engine",
    description:
      "Built a zero-input autonomous Snake engine powered by A* pathfinding and BFS flood-fill spatial risk analysis. It uses a six-tier decision hierarchy to prevent self-trapping, with real-time explainable AI decisions, survival analytics, CSV telemetry, and automated 24/7 cloud availability.",
    image: "/projects/AI-miniproject.png",
    tech: [
      "Python",
      "Streamlit",
      "A* Search",
      "BFS Flood-Fill",
      "GitHub Actions",
      "Playwright",
    ],
    github: "https://github.com/GuruPrasadM6364/AI_Miniproject",
    live: "https://aiminiproject.streamlit.app",
  },
  {
    title: "FinBot — Real-Time AI Trading & Technical Analysis Assistant",
    description:
      "Developed a domain-restricted financial analysis chatbot combining live market data with Groq-hosted LLMs. It calculates RSI, MACD, Bollinger Bands, moving averages, ATR, and stochastic indicators, extracts financial intent, and presents live market insights in Streamlit.",
    image: "/projects/AI-finbot.png",
    tech: [
      "Python",
      "Streamlit",
      "Groq API",
      "Llama 3.3 70B",
      "yfinance",
      "Pandas",
      "NumPy",
    ],
    github: "https://github.com/GuruPrasadM6364/AI_CHATBOT-Finance-Trading-and-stock-market-",
    live: "https://aitradingchatbot.streamlit.app",
  },
  {
    title: "AI Hangman — Bayesian Inference & Explainable AI Agent",
    description:
      "Created an interactive reverse-Hangman game where an AI agent deduces secret words using Bayesian probability updates and real-time LLM reasoning. It combines letter-frequency priors, dynamic candidate filtering, posterior probability charts, and turn-by-turn explanations.",
    image: "/projects/AI-Hangman.png",
    tech: [
      "Python",
      "Streamlit",
      "Bayesian Inference",
      "Groq API",
      "Llama 3.3 70B",
    ],
    github: "https://github.com/GuruPrasadM6364/AI_HANGMAN",
    live: "https://aihangman-project.streamlit.app",
  },
];

export const coreSkills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python"] },
  { group: "Machine Learning", items: ["Machine Learning"] },
  { group: "Computer Vision", items: ["Computer Vision"] },
  { group: "Data", items: ["Data Analysis"] },
];

export type Certificate = {
  title: string;
  issuer: string;
  image?: string; // e.g. "/certificates/python.png"
  link?: string; // verification link, if any
};

// Add certificates here, with the image saved in /public/certificates
export const certificates: Certificate[] = [];

export type Achievement = {
  title: string;
  detail?: string;
  year?: string;
};

export const achievements: Achievement[] = [
  {
    title: "Winner, 36-hour national-level hackathon",
  },
];
