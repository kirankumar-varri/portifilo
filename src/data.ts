/** Portfolio content transcribed strictly from Kiran Kumar Varri's résumé and verified links. */
export const profile = {
  name: "Kiran Kumar Varri",
  first: "Kiran",
  role: "AI Engineer",
  phone: "+91 7780450528",
  stack: ["Python", "Go", "MCP", "Gemini", "Ollama"],
  location: "Vizianagaram, Andhra Pradesh, India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",
  intro:
    "I'm an AI Engineer and Computer Science undergraduate building LLM-powered and agentic AI applications with Model Context Protocol (MCP), local LLM inference, backend APIs, and databases.",
  links: {
    linkedin: "https://www.linkedin.com/in/kiran-kumar-varri-03aa4a455/",
    github: "https://github.com/kirankumar-varri",
    email: "kiranvarri96@gmail.com",
    resume: "/Kiran-Kumar-Varri-Resume.pdf",
  },
};

export const site = {
  url: "",
  title: "Kiran Kumar Varri · AI Engineer",
  description:
    "Portfolio of Kiran Kumar Varri, an AI Engineer and B.Tech CSE undergraduate focused on agentic AI, Model Context Protocol (MCP), local LLM inference, and backend engineering.",
  author: "Kiran Kumar Varri",
  keywords:
    "Kiran Kumar Varri, AI Engineer, Agentic AI, MCP, Model Context Protocol, LLM tool calling, Gemini, Ollama, Mistral, Python, Go, Flask, GraphQL, PostgreSQL, Portfolio",
};

export const signature = { text: "Kiran" };

export const copy = {
  status: "AI Engineer · Seeking Internships",
  headline: "Building reliable agentic AI systems.",
  work: {
    heading: "Selected case studies",
    intro: "Deep dives into my agentic AI ordering platform and offline local LLM assistant.",
  },
  projects: {
    heading: "Projects",
    moreTitle: "More on GitHub",
  },
  roadmapHeading: "My AI engineering journey.",
  skillsHeading: "Technical skills.",
  contactIntro:
    "Open to AI engineering and software engineering internships. Reach out to talk about agentic AI, MCP, local LLMs, or collaborations.",
  deskNote: "AI Engineer · Open to internships",
  deskNoteSmall: "Vizianagaram · India (IST)",
  photoCaption: "Kiran Kumar Varri",
  year: "2026",
};

export const about = {
  paragraphs: [
    "I'm an AI Engineer and B.Tech Computer Science and Engineering undergraduate at JNTUH University College of Engineering, Manthani (Nov 2024 – May 2028, CGPA: 7.43/10.0). My work focuses on agentic AI, Model Context Protocol (MCP), LLM tool calling, and local inference systems.",
    "I build end-to-end prototypes that connect language models to real backends, APIs, and databases with practical safety checks—from prompt-injection defenses and approval gates to offline response fusion. I'm seeking AI engineering or software engineering internships.",
  ],
  values: [
    "Agentic AI & MCP tooling",
    "Safety-first LLM integration",
    "Local & offline inference",
    "Clean backend & DB design",
  ],
  award: "",
};

export const screenCode = {
  shipped: [
    { key: "evals", value: "91/91 passing" },
    { key: "mcp_tools", value: "8 integrated" },
    { key: "role", value: "AI Engineer" },
  ],
};

export const metrics: { value: string; label: string }[] = [
  { value: "91/91", label: "Passing evaluation scenarios" },
  { value: "8", label: "MCP tools built in Twiggy Genie" },
  { value: "48", label: "Adversarial test cases passed" },
  { value: "0", label: "Unauthorized ops in documented tests" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  repo?: string;
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "twiggy-genie",
    tag: "Agentic AI · MCP",
    title: "Twiggy Genie",
    summary:
      "An agentic AI food ordering prototype powered by Gemini tool calling and eight MCP tools, backed by Go, GraphQL, PostgreSQL, and React Native.",
    problem:
      "Giving an LLM access to ordering workflows exposes applications to prompt injection, unauthorized tool execution, dietary/allergen errors, and duplicate orders.",
    approach: [
      "Built eight MCP tools covering restaurant search, cart management, order preview, simulated checkout, tracking, and cancellation.",
      "Integrated Gemini tool calling with a Go backend, GraphQL API, PostgreSQL persistence, and React Native client.",
      "Implemented backend approval checks, prompt-injection defenses, dietary/allergen filters, and duplicate-order prevention.",
      "Evaluated across 30 user intents, 48 adversarial cases, and 13 MCP scenarios.",
    ],
    result: [
      { value: "91/91", label: "Eval scenarios passed" },
      { value: "0", label: "Unauthorized operations" },
    ],
    stack: ["Go", "Gemini", "MCP", "GraphQL", "PostgreSQL", "React Native"],
    repo: "https://github.com/kirankumar-varri/twiggy",
    diagram: [
      { label: "React Native Client", kind: "in" },
      { label: "Gemini + 8 MCP Tools", kind: "ai" },
      { label: "Go Backend & Guards", kind: "aws" },
      { label: "GraphQL · PostgreSQL", kind: "db" },
      { label: "Verified Order Flow", kind: "out" },
    ],
  },
  {
    id: "offline-multi-llm",
    tag: "Local LLM · Offline AI",
    title: "Offline Multi-LLM Assistant",
    summary:
      "A local LLM chat application built with Python, Flask, Ollama, and Mistral for internet-free inference after model setup, featuring response fusion.",
    problem:
      "Cloud LLM assistants depend on internet connectivity and external APIs, while single raw model outputs provide no deduplication or agreement check.",
    approach: [
      "Integrated Ollama and Mistral to run local LLM inference without internet access after initial model setup.",
      "Developed a Flask REST endpoint and web chat interface with request validation and error handling.",
      "Created a response-fusion module to deduplicate model outputs and compute an agreement score.",
    ],
    result: [
      { value: "Offline", label: "Local post-setup inference" },
      { value: "Fusion", label: "Dedupe + agreement score" },
    ],
    stack: ["Python", "Flask", "Ollama", "Mistral", "JavaScript", "HTML/CSS"],
    repo: "https://github.com/kirankumar-varri/Multi-AI_Assistant_Offline",
    diagram: [
      { label: "Web Chat Interface", kind: "in" },
      { label: "Flask REST API", kind: "aws" },
      { label: "Ollama · Mistral", kind: "ai" },
      { label: "Response Fusion", kind: "db" },
      { label: "Agreed Output", kind: "out" },
    ],
  },
];

export const education = {
  role: "B.Tech in Computer Science and Engineering",
  company: "JNTUH University College of Engineering, Manthani",
  period: "Nov 2024 – May 2028",
  place: "Manthani, Telangana",
  points: [
    "CGPA: 7.43 / 10.0",
    "Relevant coursework: Data Structures, Algorithms, OOP, DBMS, Machine Learning, Generative AI",
  ],
};

// Kept empty intentionally because the résumé lists no formal employment/internships yet.
export const experience: {
  role: string;
  company: string;
  period: string;
  place: string;
  points: string[];
}[] = [];

export const certifications = [
  { title: "Prompt Engineering for Everyone", issuer: "IBM Skills Network" },
  { title: "Intro to Machine Learning", issuer: "Kaggle" },
  { title: "Introduction to Generative AI and AI Agents", issuer: "Microsoft Learn" },
  { title: "Introduction to Automation", issuer: "UiPath" },
];

export type Project = {
  title: string;
  tag: string;
  description: string;
  highlights: string[];
  stack: string[];
  repo: string;
  live: string;
  image: string;
};

export const projects: Project[] = [
  {
    title: "Twiggy Genie",
    tag: "Agentic AI Food Ordering Platform",
    description:
      "AI ordering prototype with eight MCP tools for restaurant search, cart management, order preview, simulated checkout, tracking, and cancellation. Integrated Gemini tool calling with Go, GraphQL, PostgreSQL, and React Native.",
    highlights: [
      "Backend approval checks & prompt-injection defenses",
      "Dietary/allergen filters & duplicate-order prevention",
      "91/91 passing evals (30 intents, 48 adversarial, 13 MCP)",
    ],
    stack: ["Go", "Gemini", "MCP", "GraphQL", "PostgreSQL", "React Native"],
    repo: "https://github.com/kirankumar-varri/twiggy",
    live: "",
    image: "",
  },
  {
    title: "Offline Multi-LLM Assistant",
    tag: "Local LLM Chat Application",
    description:
      "Local LLM chat application built with Ollama and Mistral for inference without internet access after model setup. Includes a Flask REST endpoint, web chat UI with validation and error handling, and a response-fusion module.",
    highlights: [
      "Runs locally via Ollama & Mistral after model setup",
      "Flask REST endpoint with request validation",
      "Response-fusion deduplication & agreement score",
    ],
    stack: ["Python", "Flask", "Ollama", "Mistral", "JavaScript", "HTML/CSS"],
    repo: "https://github.com/kirankumar-varri/Multi-AI_Assistant_Offline",
    live: "",
    image: "",
  },
];

export const moreRepos: { name: string; note: string; url?: string }[] = [
  {
    name: "twiggy",
    note: "Go · Gemini · MCP · GraphQL · PostgreSQL · React Native",
    url: "https://github.com/kirankumar-varri/twiggy",
  },
  {
    name: "Multi-AI_Assistant_Offline",
    note: "Python · Flask · Ollama · Mistral · Response Fusion",
    url: "https://github.com/kirankumar-varri/Multi-AI_Assistant_Offline",
  },
  {
    name: "github.com/kirankumar-varri",
    note: "Browse all public repositories and experiments",
    url: "https://github.com/kirankumar-varri",
  },
];

export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Kiran Kumar Varri", sub: "AI Engineer", color: "#1c2a5c" },
  about: { title: "About me", sub: "AI Engineer · CSE", color: "#22396e" },
  work: { title: "Case studies", sub: "Agentic AI & Local LLM", color: "#8a6420" },
  projects: { title: "Projects", sub: "Twiggy Genie & more", color: "#7a2a22" },
  journey: { title: "Journey", sub: "Education & builds", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "AI, Backend & Data", color: "#6b2433" },
  contact: { title: "Contact", sub: "Open to internships", color: "#8f5a1e" },
};

export const journey = [
  {
    year: "Nov 2024",
    title: "Started B.Tech in CSE",
    place: "JNTUH University College of Engineering, Manthani",
    text: "Began undergraduate studies in Computer Science and Engineering (expected May 2028, CGPA: 7.43/10.0).",
    tag: "Education",
  },
  {
    year: "Core CS",
    title: "CS & AI Foundations",
    place: "Relevant coursework",
    text: "Studied Data Structures, Algorithms, OOP, DBMS, Machine Learning, and Generative AI.",
    tag: "Coursework",
  },
  {
    year: "Certs",
    title: "AI & Automation Credentials",
    place: "IBM · Kaggle · Microsoft Learn · UiPath",
    text: "Completed Prompt Engineering for Everyone, Intro to Machine Learning, Introduction to Generative AI and AI Agents, and Introduction to Automation.",
    tag: "Certifications",
  },
  {
    year: "Local AI",
    title: "Offline Multi-LLM Assistant",
    place: "Python · Flask · Ollama · Mistral",
    text: "Built a local LLM chat application with offline post-setup inference, request validation, and response fusion with an agreement score.",
    tag: "Project",
  },
  {
    year: "Agentic AI",
    title: "Twiggy Genie",
    place: "Go · Gemini · MCP · GraphQL · PostgreSQL",
    text: "Engineered an agentic ordering prototype with 8 MCP tools, approval checks, and prompt-injection defenses — 91/91 evals passing.",
    tag: "Flagship",
  },
  {
    year: "May 2028",
    title: "Expected Graduation",
    place: "Seeking AI & SWE Internships",
    text: "Focused on building reliable AI engineering systems and eager to contribute as an AI engineering or software engineering intern.",
    tag: "Next step",
  },
];

export const skills = [
  {
    group: "Programming & Core CS",
    items: ["Python", "C", "SQL", "Go", "Data Structures & Algorithms", "OOP"],
  },
  {
    group: "AI & LLMs",
    items: ["MCP", "LLM tool calling", "Gemini", "Ollama", "Mistral", "Prompt Engineering", "RAG concepts"],
  },
  {
    group: "Backend & APIs",
    items: ["Flask", "GraphQL", "REST APIs"],
  },
  {
    group: "Frontend & Mobile",
    items: ["HTML", "CSS", "JavaScript", "React Native"],
  },
  {
    group: "Data & Tools",
    items: ["PostgreSQL", "MySQL", "Pandas", "NumPy", "Git/GitHub"],
  },
];
