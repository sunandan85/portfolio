export const SITE_URL = "https://sunandangupta.dev";

export const profile = {
  name: "Sunandan Gupta",
  title: "Software Engineer",
  company: "Qualys",
  tagline:
    "Software engineer who enjoys hard problems — from event-driven distributed systems to AI-powered developer tools. Strong CS fundamentals and a bias for learning whatever the problem demands.",
  email: "sunandangupta3785@gmail.com",
  location: "Pune, India",
  linkedin: "https://www.linkedin.com/in/sunandan-gupta-41403b205",
  github: "https://github.com/sunandan85",
};

export const skills = {
  Fundamentals: [
    "Data Structures & Algorithms",
    "System Design",
    "Object-Oriented Design",
  ],
  Languages: ["Java", "C++", "SQL"],
  Backend: ["Spring Boot", "REST APIs"],
  "Distributed Systems": ["Apache Kafka"],
  Databases: ["Oracle", "Cassandra", "Elasticsearch", "Redis"],
  "Cloud & DevOps": [
    "AWS EC2",
    "AWS S3",
    "AWS IAM",
    "AWS Lambda",
    "Kubernetes",
    "Helm",
  ],
  Tools: ["Git", "Maven", "AppDynamics"],
  Concepts: [
    "Microservices",
    "API Design",
    "Event-driven Architecture",
    "Caching Strategies",
  ],
};

export const allSkills: string[] = Object.values(skills).flat();

export const experience = [
  {
    role: "Software Engineer",
    company: "Qualys",
    period: "Jan 2024 – Present",
    highlights: [
      "Designed and built a high-throughput, event-driven data processing pipeline using Java, Spring Boot, Kafka, Cassandra, Elasticsearch, and Redis, improving scalability, resilience, and end-to-end processing efficiency.",
      "Migrated a critical cross-service workflow from synchronous REST communication to Kafka-based asynchronous messaging, improving throughput, fault tolerance, and system decoupling.",
      "Enhanced observability by integrating AppDynamics, structured logging, and detailed processing traces, enabling faster RCA and improved production debugging.",
      "Leveraged AI-assisted development workflows to accelerate feature development, code refactoring, debugging, and technical design while maintaining production-quality standards.",
      "Collaborated with cross-functional teams to design backend solutions, define technical requirements, and deliver scalable features across multiple microservices.",
      "Addressed security and platform stability by resolving Black Duck vulnerabilities, upgrading dependencies, and troubleshooting complex cross-service production issues.",
    ],
  },
];

export const education = [
  {
    degree: "BE in Computer Engineering",
    institution: "Pune Institute of Computer Technology",
    period: "2020 – 2024",
    detail: "GPA: 8.3",
  },
  {
    degree: "12th (HSC)",
    institution: "KV No 1, Udhampur",
    period: "2020",
    detail: "Percentage: 92.4%",
  },
];

export const projects = [
  {
    name: "Git Archaeologist",
    tech: ["Java", "Spring Boot", "PostgreSQL", "pgvector", "OpenAI API"],
    description:
      "An AI-powered repository assistant that enables developers to query Git repositories using natural language.",
    highlights: [
      "Built a scalable RAG pipeline using Spring Boot, PostgreSQL (pgvector), embeddings, and LLMs to retrieve and generate context-aware responses from repository data.",
    ],
    link: "https://github.com/sunandan85/git-archaeologist",
  },
];

export const achievements = [
  "Codeforces Rating: 1355",
  "CodeChef Rating: 1854",
  "Solved 500+ DSA problems across LeetCode, GeeksforGeeks, and Codeforces",
];
