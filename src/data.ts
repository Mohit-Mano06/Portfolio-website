// All the text on the site. Edit here to update the page.
const github = "https://github.com/Mohit-Mano06";

export const profile = {
  name: "Mohit Manoharan",
  lead: "AI developer at Broadridge, working on internal systems.",
  summary:
    "I studied Artificial Intelligence at SRM and have built projects in computer vision, retrieval-augmented generation and data pipelines, mostly with Python and SQL.",
  photo: "https://4c9yvyl0gsnv40ir.public.blob.vercel-storage.com/Profile%20Photo%20",
  email: "mohit7052015@gmail.com",
  phone: "+91 95151 02771",
  location: "Hyderabad, India",
  github,
  linkedin: "https://www.linkedin.com/in/mohit-manoharan-2ba16722a/",
};

type Entry = { title: string; when?: string; text?: string; points?: string[] };

export const experience: Entry[] = [
  {
    title: "Member Technical, Broadridge",
    when: "June 2026 to present",
    text: "AI developer on internal systems. Currently integrating AI agents and agentic infrastructure into development workflows.",
    points: ["Created three GitHub Copilot agents for code review, architecture design and code implementation."],
  },
  {
    title: "Packaged App Development Associate Intern, Accenture",
    when: "February to June 2025, Bangalore",
    points: [
      "Worked on an end-to-end SAP HANA data migration: extraction, transformation, validation and loading.",
      "Developed and optimised SQL procedures to improve analytical performance.",
      "Built calculation views, schemas and dynamic SQL procedures.",
      "Ran data validation checks to confirm accuracy.",
      "Learned SDI, SDA, Migration Cockpit and the use of control tables.",
    ],
  },
];

export type Project = {
  title: string;
  text: string;
  stack?: string;
  link: { label: string; href: string };
  latency?: { caption: string; before: number; after: number };
  metrics?: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    title: "RAG system with Ollama and LangChain",
    text: "Answers questions about PDF documents using local (Mistral) or OpenAI models, with FAISS vector search and LangChain tracing.",
    latency: {
      caption: "Average response time, cut by 63.5% after moving from local inference to the OpenAI API and optimising retrieval",
      before: 18.67,
      after: 6.81,
    },
    stack: "Python, LangChain, FAISS, Ollama, OpenAI API",
    link: { label: "RAG system code on GitHub", href: `${github}/RAG-using-OpenAI-Ollama-and-LangChain` },
  },
  {
    title: "Road sign detection and classification",
    text: "A real-time hybrid model: YOLO finds each sign, a CNN classifies it, and a buzzer alerts the user. Image preprocessing and augmentation improved performance.",
    metrics: [
      { label: "Detection mAP@0.5", value: "95.8%" },
      { label: "Precision", value: "89.8%" },
      { label: "Recall", value: "91.1%" },
    ],
    stack: "Python, YOLO, CNN, OpenCV, TensorFlow, PyTorch",
    link: { label: "Road sign detection code on GitHub", href: `${github}/road-sign-detection-yolo-cnn` },
  },
  {
    title: "Safe House",
    text: "A project management and Scrum platform I am building with a team, with sprint planning, backlog, Scrum boards and reporting. In development. My work includes the backend setup, Docker, and a CI pipeline with secret scanning.",
    stack: "React, TypeScript, FastAPI, PostgreSQL, Docker, GitHub Actions",
    link: { label: "Safe House code on GitHub", href: `${github}/safe-house` },
  },
  {
    title: "TaskForge Discord bot",
    text: "A private bot with role-based moderation commands, Mistral AI replies and AI-generated playlists, reminders, and live voice and text channel activity tracking.",
    stack: "Python, discord.py, Mistral AI",
    link: { label: "TaskForge code on GitHub", href: `${github}/TaskForge-Bot` },
  },
];

const icons = import.meta.glob<string>("./assets/skills/*.svg", { eager: true, query: "?url", import: "default" });
const skill = (name: string, file: string) => ({ name, icon: icons[`./assets/skills/${file}.svg`] });

// Two rows that scroll in opposite directions.
export const skillRows = [
  [
    skill("Python", "python"),
    skill("SQL", "sql"),
    skill("Pandas", "pandas"),
    skill("NumPy", "numpy"),
    skill("LangChain", "langchain"),
    skill("Ollama", "ollama"),
    skill("OpenAI APIs", "openai"),
    skill("RAG", "rag"),
    skill("FAISS", "faiss"),
  ],
  [
    skill("AWS (S3, IAM)", "aws"),
    skill("Snowflake", "snowflake"),
    skill("Power BI", "powerbi"),
    skill("Tableau", "tableau"),
    skill("Matplotlib", "matplotlib"),
    skill("Seaborn", "seaborn"),
    skill("Docker", "docker"),
    skill("Git", "git"),
    skill("GitHub", "github"),
    skill("Streamlit", "streamlit"),
  ],
];

export const education: Entry[] = [
  {
    title: "B.Tech in Artificial Intelligence",
    when: "September 2021 to May 2025",
    text: "SRM Institute of Science and Technology",
  },
  {
    title: "Higher secondary education",
    when: "April 2020 to March 2021",
    text: "FIITJEE Junior College",
  },
];

export const leadership: Entry[] = [
  {
    title: "Committee Head of Workshops, Aaruush, SRM",
    text: "Led a cross-functional team running large technical workshops, coordinating speakers, sponsors, student teams and logistics.",
  },
];
