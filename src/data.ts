// All the text on the site. Edit here to update the page.
const github = 'https://github.com/Mohit-Mano06'

export const profile = {
  name: 'Mohit Manoharan',
  lead: 'AI developer at Broadridge, working on internal systems.',
  email: 'mohit7052015@gmail.com',
  location: 'Hyderabad, India',
  github,
  linkedin: 'https://www.linkedin.com/in/mohit-manoharan-2ba16722a/',
}

// Work only, newest first. Education has its own section.
export const commits = [
  {
    hash: 'HEAD',
    title: 'Member Technical, Broadridge',
    when: 'June 2026 to present',
    points: [
      'AI developer on internal systems.',
      'Currently integrating AI agents and agentic infrastructure into development workflows.',
      'Created three GitHub Copilot agents for code review, architecture design and code implementation.',
    ],
  },
  {
    hash: 'intern',
    title: 'Packaged App Development Associate Intern, Accenture',
    when: 'February to June 2025, Bangalore',
    points: [
      'Worked on an end-to-end SAP HANA data migration: extraction, transformation, validation and loading.',
      'Developed and optimised SQL procedures to improve analytical performance.',
      'Built calculation views, schemas and dynamic SQL procedures.',
      'Ran data validation checks to confirm accuracy.',
      'Learned SDI, SDA, Migration Cockpit and the use of control tables.',
    ],
  },
]

export const projects = [
  {
    title: 'RAG system with OpenAI, Ollama and LangChain',
    text: 'Answers questions about PDF documents using local (Mistral) or OpenAI models, with FAISS vector search and LangChain tracing.',
    pipeline: ['PDF', 'LangChain', 'FAISS', 'LLM', 'answer'],
    stat: { value: '63.5%', label: 'faster responses' },
    result: 'Average response time 18.67s to 6.81s (63.5% faster) after moving to the OpenAI API and optimising retrieval.',
    stack: 'Python, LangChain, FAISS, Ollama, OpenAI API',
    href: `${github}/RAG-using-OpenAI-Ollama-and-LangChain`,
  },
  {
    title: 'TaskForge Discord bot',
    text: 'A private bot with role-based moderation commands, AI replies and playlists, reminders, and voice and text activity tracking.',
    pipeline: ['Discord', 'discord.py', 'Mistral AI', 'reply'],
    stack: 'Python, discord.py, Mistral AI, Discord',
    href: `${github}/TaskForge-Bot`,
  },
  {
    title: 'Road sign detection and classification',
    text: 'A real-time hybrid model: YOLO finds each sign, a CNN classifies it, and a buzzer alerts the user.',
    pipeline: ['camera', 'YOLO', 'CNN', 'buzzer'],
    stat: { value: '95.8%', label: 'detection mAP@0.5' },
    result: 'Detection mAP@0.5 95.8%, precision 89.8%, recall 91.1%.',
    stack: 'Python, YOLO, CNN, OpenCV, TensorFlow, PyTorch',
    href: `${github}/road-sign-detection-yolo-cnn`,
  },
  {
    title: 'Safe House',
    status: 'work in progress',
    text: 'A project management and Scrum platform I am building with a team, covering sprint planning, backlogs, Scrum boards and reporting. My work includes the backend setup, Docker, and a CI pipeline with secret scanning.',
    pipeline: ['React', 'FastAPI', 'SQLAlchemy', 'PostgreSQL'],
    stack: 'React 19, TypeScript, FastAPI, PostgreSQL, Docker, Python, SQLAlchemy, Alembic, Vite, Tailwind CSS, shadcn/ui, React Router, TanStack Query, Firebase Auth, Pytest, GitHub Actions, Gitleaks',
    href: `${github}/safe-house`,
  },
]

const icons = import.meta.glob<string>('./assets/skills/*.svg', { eager: true, query: '?url', import: 'default' })
const skill = (name: string, file: string, color: string) => ({ name, color, icon: icons[`./assets/skills/${file}.svg`] })

export const skillGroups = [
  {
    title: 'AI and data',
    skills: [
      skill('Python', 'python', '#4b8bbe'),
      skill('SQL', 'sql', '#00bcf2'),
      skill('LangChain', 'langchain', '#2fd4a7'),
    ],
  },
  {
    title: 'Cloud and tooling',
    skills: [
      skill('AWS (S3, IAM)', 'aws', '#ff9900'),
      skill('Docker', 'docker', '#2396ed'),
      skill('Git', 'git', '#de4c36'),
    ],
  },
]

export const education = [
  { title: 'B.Tech in Artificial Intelligence', when: 'September 2021 to May 2025', text: 'SRM Institute of Science and Technology' },
  { title: 'Higher secondary education', when: 'April 2020 to March 2021', text: 'FIITJEE Junior College' },
]

export const leadership = [
  {
    title: 'Committee Head of Workshops, Aaruush, SRM',
    text: 'Led a cross-functional team running large technical workshops, coordinating speakers, sponsors, student teams and logistics.',
  },
]
