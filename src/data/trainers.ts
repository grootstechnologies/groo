export type TrainerCategory =
  | "All"
  | "DevOps & Cloud"
  | "AI & Data"
  | "Testing & QA"
  | "Business & PM"
  | "DSA & Development";

export interface TrainerCourseLink {
  label: string;
  slug: string;
}

export interface Trainer {
  slug: string;
  name: string;
  role: string;
  organization: string;
  experience: string;
  highlightStat?: string;
  category: Exclude<TrainerCategory, "All">;
  image: string;
  bio: string;
  expertise: string[];
  coursesTaught: TrainerCourseLink[];
  featured?: boolean;
}

export const TRAINER_CATEGORIES: TrainerCategory[] = [
  "All",
  "DevOps & Cloud",
  "AI & Data",
  "Testing & QA",
  "Business & PM",
  "DSA & Development",
];

export const TRAINERS: Trainer[] = [
  {
    slug: "rushi-neerukondi-rushikesh",
    name: "Rushi (Neerukondi Rushikesh)",
    role: "DevOps Lead & Cloud Architect",
    organization: "Founder & Lead Trainer – RushiInfotech",
    experience: "11+ Years",
    highlightStat: "Enterprise & Banking DevOps",
    category: "DevOps & Cloud",
    image: "/images/trainers/rushi.jpeg",
    bio: "11+ years of IT industry experience in DevOps, Cloud Computing, and DevSecOps, with hands-on experience in enterprise-level implementations and real-time banking projects. Passionate about delivering industry-oriented training, mentoring aspiring IT professionals, and helping individuals build successful careers in the IT industry.",
    expertise: [
      "DevOps Engineering",
      "AWS & Google Cloud Platform (GCP)",
      "DevSecOps & CI/CD Automation",
      "Kubernetes & Docker",
      "Terraform & Infrastructure as Code (IaC)",
      "Jenkins & Ansible",
      "Prometheus & Grafana",
      "Cloud Architecture",
      "Banking & Enterprise DevOps Projects",
      "IT Training & Career Mentorship",
    ],
    coursesTaught: [{ label: "DevSecOps Mastery", slug: "devops" }],
    featured: true,
  },
  {
    slug: "divya-sundaraju",
    name: "Divya Sundaraju",
    role: "Business Analytics & Project Management Trainer",
    organization: "CEO & Founder, Alpha Cloud Technologies",
    experience: "18+ Years",
    highlightStat: "10,000+ Trained · 4.9/5 Rating",
    category: "Business & PM",
    image: "/images/trainers/divya-sundaraju.jpeg",
    bio: "18+ years of training experience and has trained 10,000+ professionals, with a 4.9/5 average rating across 30+ programs. Expert in Strategy & Compliance, Product & Project Management, Business Analysis, Data Science & AI, Sales & Growth, and Leadership & People.",
    expertise: [
      "Strategy & Compliance",
      "Product & Project Management",
      "Business Analysis",
      "Data Science & AI",
      "Sales & Growth",
      "Leadership & People",
    ],
    coursesTaught: [
      { label: "Business Analyst Job-Ready", slug: "business-analyst" },
      { label: "Data Analytics for Freshers", slug: "data-analytics" },
    ],
    featured: true,
  },
  {
    slug: "jashuva",
    name: "Jashuva",
    role: "AI Lead & Architect | Data Science & GenAI",
    organization: "Data Science · Generative AI · Data Analytics",
    experience: "10+ Years",
    highlightStat: "3+ Years Managerial Leadership",
    category: "AI & Data",
    image: "/images/trainers/jashuva.jpeg",
    bio: "Technology professional with 10+ years of experience, including 3 years in managerial roles, currently working as an AI Lead & Architect. Experienced in designing and delivering AI/ML, Generative AI, automation, analytics, and enterprise technology solutions across multiple business domains.",
    expertise: [
      "AI/ML, Generative AI & Data Science",
      "Data Analytics & Business Intelligence",
      "AI-Based Automation (AIB)",
      "System Analysis & Solution Architecture",
      "Retail, Microfinance & Credit Risk",
      "Supply Chain, Logistics & Geospatial Services",
      "API Development & Integration",
      "Web Application Development",
      "Agile Delivery & Business Support",
    ],
    coursesTaught: [
      { label: "Data Science & AI", slug: "data-science" },
      { label: "Generative AI & Azure AI", slug: "generative-ai-azure" },
      { label: "Data Analytics for Freshers", slug: "data-analytics" },
    ],
    featured: true,
  },
  {
    slug: "m-pavan-kalyan",
    name: "M. Pavan Kalyan",
    role: "Software Testing & Automation Trainer",
    organization: "Manual, Automation & AI Testing Specialist",
    experience: "6+ Years",
    highlightStat: "1,000+ Trained · 400+ Placed",
    category: "Testing & QA",
    image: "/images/trainers/pavan-kalyan.jpeg",
    bio: "6 years of training experience in Software Testing and Automation Testing, specializing in training freshers and experienced professionals. Trained 1,000+ students, with 400+ students successfully placed in IT companies.",
    expertise: [
      "Manual & Automation Testing",
      "Selenium with Java & TestNG",
      "Playwright with JavaScript & TypeScript",
      "API Testing & Automation",
      "Cucumber & BDD Framework",
      "Framework Design & Development",
      "Git, Jenkins & CI/CD",
      "Generative AI & Prompt Engineering",
      "LLM, RAG, Agentic AI & MCP Servers",
    ],
    coursesTaught: [
      { label: "Software Testing (Manual + Playwright + API)", slug: "software-testing" },
      { label: "ETL Testing", slug: "etl-testing" },
    ],
  },
  {
    slug: "kiran-tungal",
    name: "Kiran Tungal",
    role: "Technical Trainer & Placement Mentor",
    organization: "Equinox Tech Solution · AnySkill · Ex-TPO",
    experience: "3+ Years",
    highlightStat: "DSA, Full Stack & Power BI",
    category: "DSA & Development",
    image: "/images/trainers/kiran-tungal.jpeg",
    bio: "IT Trainer and Technical Educator with 3+ years of experience spanning technical training, academic teaching, and Training & Placement Officer (TPO) responsibilities. Dedicated to bridging the gap between classroom learning and industry hiring standards—mentoring students on real-world project building, technical interviews, and employability skills.",
    expertise: [
      "Data Structures & Algorithms (DSA)",
      "Python & Java Programming",
      "React JS Frontend Development",
      "Data Analytics & Power BI",
      "Real-World Project Building",
      "Technical Interviews & Placement Readiness",
    ],
    coursesTaught: [
      { label: "Power BI Developer", slug: "power-bi" },
      { label: "Data Analytics for Freshers", slug: "data-analytics" },
    ],
  },
  {
    slug: "karthikeya-grandhi",
    name: "Karthikeya Grandhi",
    role: "Trainer & Mentor | Ex-TCS",
    organization: "Interview Prep & Problem Solving Specialist",
    experience: "Ex-TCS",
    highlightStat: "4,000+ Students · 4.7/5 Rating",
    category: "DSA & Development",
    image: "/images/trainers/karthikeya-grandhi.jpeg",
    bio: "Trained 4,000+ students and 100+ professionals, with a 4.7/5 average rating across 10+ programs. Specializes in building strong computer science fundamentals, backend engineering with Spring Boot, SQL mastery, and structured technical interview preparation.",
    expertise: [
      "Data Structures & Algorithms (DSA)",
      "SQL & Database Problem Solving",
      "Spring Boot",
      "Technical Interview Preparation",
      "Problem Solving & Coding Rounds",
    ],
    coursesTaught: [{ label: "SQL in 30 Days", slug: "sql-in-30-days" }],
  },
];

