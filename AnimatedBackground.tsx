import { ResumeData } from "./types";

export const RESUME_DATA: ResumeData = {
  basics: {
    name: "Nitesh Gadilkar",
    title: "Python Backend Developer | AI & LLM Integration",
    summary: "Python Backend Developer with experience building scalable RESTful APIs, data-driven applications, and ERP customizations. Strong expertise in SQL, PostgreSQL, Power BI reporting, and workflow automation. Experienced in designing modular backend systems using microservices principles and containerized deployments. Good understanding of data modeling, analytics reporting, CI/CD workflows, and cloud-based architectures.",
    location: "Pune, Maharashtra",
    email: "niteshgadilkar.2014@gmail.com",
    phone: "+91-7057925925",
    links: [
      {
        "name": "LinkedIn",
        "url": "https://www.linkedin.com/in/nitesh-gadilkar-648654126"
      },
      {
        "name": "GitHub",
        "url": "https://github.com/niteshgadilkar"
      }
    ]
  },
  experience: [
    {
      "company": "STW Services LLP",
      "role": "Software Developer",
      "dates": "January 2024 - Present",
      "duration": "2 years 4 months",
      "location": "Pune, MH",
      "bullets": [
        "Developed ‘STWAI’, an AI-powered content generation platform using Python-Flask and React.js.",
        "Implemented custom Odoo models and views for automating business operations using Python and XML.",
        "Integrated AI models (GPT-4, Llama 3) to enhance automation.",
        "Enhanced internal chatbot with GPT-4 integration.",
        "Containerized backend services using Docker for streamlined deployment.",
        "Managed version control and collaborated using Git and GitHub-based workflows.",
        "Integrated PostgreSQL and ChromaDB (Vector Database), achieving 25% improvement in search accuracy.",
        "Deployed RESTful APIs ensuring seamless communication between front-end and back-end systems.",
        "Deployed and managed application environments using Azure Virtual Machines.",
        "Managed source code and collaboration workflows using Azure Repos.",
        "Created and configured applications on Azure App Services for deployment."
      ]
    }
  ],
  achievements: [
    {
      title: "Search Accuracy",
      value: "25% ↑",
      description: "Improvement in search accuracy through PostgreSQL and ChromaDB integration."
    },
    {
      title: "Efficiency Gain",
      value: "15% ↑",
      description: "Process efficiency gain through key performance metrics visualization in Power BI."
    },
    {
      title: "Manual Reduction",
      value: "40% ↓",
      description: "Reduction in manual operations through Odoo ERP automation modules."
    }
  ],
  projects: [
    {
      title: "STWAI – AI Powered Content Platform",
      source: "STW Services LLP",
      year: "2025",
      bullets: [
        "Designed RESTful APIs using Flask.",
        "Built modular backend services aligned with microservices architecture.",
        "Implemented PostgreSQL-based structured data workflows.",
        "Integrated GPT models for automation.",
        "Containerized services using Docker."
      ]
    },
    {
      title: "Odoo Custom Module Development",
      source: "STW Services LLP",
      year: "2024",
      bullets: [
        "Developed and deployed custom modules in Odoo ERP to automate HR and project management processes.",
        "Utilized Python and XML for backend logic and front-end view customization.",
        "Enhanced data flow efficiency and reduced manual operations by 40%."
      ]
    },
    {
      title: "Social Event Management Platform",
      source: "C-DAC Project",
      year: "2023",
      bullets: [
        "Built a Flask-React.js application for managing and discovering social events.",
        "Implemented location-based event recommendations using PostgreSQL.",
        "Designed responsive UI and optimized cross-device accessibility."
      ]
    }
  ],
  skills: [
    {
      "category": "Programming & Frameworks",
      "items": ["Python (Flask, Streamlit, Odoo)", "JavaScript (React.js)", "HTML", "CSS", "XML"]
    },
    {
      "category": "Backend & Architecture",
      "items": ["RESTful APIs", "Microservices Architecture", "API Integration"]
    },
    {
      "category": "Databases & Data",
      "items": ["PostgreSQL", "SQL Server", "ChromaDB (Vector DB)", "Data Modeling", "SQL Query Optimization"]
    },
    {
      "category": "Cloud & DevOps",
      "items": ["Microsoft Azure (Virtual Machines, App Services, Azure Repos)", "Docker", "Git", "CI/CD Basics"]
    },
    {
      "category": "Data & Analytics",
      "items": ["Power BI", "Data Visualization", "KPI Reporting"]
    },
    {
      "category": "AI Integration",
      "items": ["OpenAI GPT-4", "Llama 3 API Integration"]
    },
    {
      "category": "ERP Systems",
      "items": ["Odoo (Custom Modules, ORM, XML Views, Workflow Automation)"]
    }
  ],
  education: [
    {
      "institution": "C-DAC",
      "degree": "PG Diploma in Advanced Computing",
      "dates": "Jan 2023 – Jul 2023 | 67%"
    },
    {
      "institution": "SPPU",
      "degree": "Bachelor of Engineering",
      "dates": "2018 | 66%"
    }
  ],
  certifications: [
    "Academy Accreditation - Generative AI Fundamentals"
  ],
  extra: []
};
