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
  tech: string[];
  github?: string;
  live?: string;
};

// Add projects here. Example:
// {
//   title: "Project name",
//   description: "What it does, and what you built.",
//   image: "/projects/project-name.png",
//   tech: ["Python", "PyTorch", "OpenCV"],
//   github: "https://github.com/...",
//   live: "https://...",
// },
export const projects: Project[] = [];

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
